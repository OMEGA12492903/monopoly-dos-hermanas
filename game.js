var lX="188",u9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},d9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cX=0,yZ=1,nX=2;var F7=1,sX=2,JJ=3,QJ=0,k8=1,W8=2,H7=0,gJ=1,I8=2,hZ=3,bZ=4,iX=5;var $J=100,oX=101,aX=102,rX=103,tX=104,eX=200,JU=201,QU=202,$U=203,ZU=204,KU=205,XU=206,UU=207,WU=208,YU=209,qU=210,NU=211,FU=212,HU=213,GU=214,VU=0,DU=1,kU=2,xZ=3,EU=4,zU=5,LU=6,OU=7,RU=0,BU=1,MU=2,q9=0,gZ=1,pZ=2,mZ=3,pJ=4,uZ=5,dZ=6,lZ=7;var G7=301,l9=302,mJ=303,uJ=304,dJ=1000,rQ=1001,PU=1002,_8=1003,tQ=1004;var cZ=1005;var f8=1006,CU=1007;var ZJ=1008;var t8=1009,wU=1010,IU=1011,lJ=1012,nZ=1013,c9=1014,y8=1015,N9=1016,sZ=1017,iZ=1018,V7=1020,_U=35902,AU=35899,TU=1021,SU=1022,_9=1023,D7=1026,A9=1027,jU=1028,oZ=1029,k7=1030,aZ=1031;var rZ=1033,eQ=33776,J$=33777,Q$=33778,$$=33779,tZ=35840,eZ=35841,JK=35842,QK=35843,$K=36196,ZK=37492,KK=37496,XK=37488,UK=37489,Z$=37490,WK=37491,YK=37808,qK=37809,NK=37810,FK=37811,HK=37812,GK=37813,VK=37814,DK=37815,kK=37816,EK=37817,zK=37818,LK=37819,OK=37820,RK=37821,BK=36492,MK=36494,PK=36495,CK=36283,wK=36284,K$=36285,IK=36286;var _K=0,vU=1,E7="",n9="srgb",AK="srgb-linear",TK="linear",f6="srgb";var fU=512,yU=513,hU=514,SK=515,bU=516,xU=517,jK=518,vK=519;var fK="300 es",yK=2000;function e1(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var JY={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")JY.Float16Array=Float16Array;function QY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function vJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function gU(){let J=vJ("canvas");return J.style.display="block",J}var $X={},o7=null;function fJ(...J){let Q="THREE."+J.shift();if(o7)o7("log",Q,...J);else console.log(Q,...J)}function pU(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function i0(...J){J=pU(J);let Q="THREE."+J.shift();if(o7)o7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function n0(...J){J=pU(J);let Q="THREE."+J.shift();if(o7)o7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function Y9(...J){let Q=J.join(" ");if(Q in $X)return;$X[Q]=!0,i0(...J)}function mU(J,Q,$){return new Promise(function(Z,K){function X(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(X,$);break;default:Z()}}setTimeout(X,$)})}var uU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class F9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,X=Z.length;K<X;K++)Z[K].call(this,J);J.target=null}}}var V8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ZX=1234567,AJ=Math.PI/180,a7=180/Math.PI;function T9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(V8[J&255]+V8[J>>8&255]+V8[J>>16&255]+V8[J>>24&255]+"-"+V8[Q&255]+V8[Q>>8&255]+"-"+V8[Q>>16&15|64]+V8[Q>>24&255]+"-"+V8[$&63|128]+V8[$>>8&255]+"-"+V8[$>>16&255]+V8[$>>24&255]+V8[Z&255]+V8[Z>>8&255]+V8[Z>>16&255]+V8[Z>>24&255]).toLowerCase()}function X6(J,Q,$){return Math.max(Q,Math.min($,J))}function hK(J,Q){return(J%Q+Q)%Q}function $Y(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function ZY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function TJ(J,Q,$){return(1-$)*J+$*Q}function KY(J,Q,$,Z){return TJ(J,Q,1-Math.exp(-$*Z))}function XY(J,Q=1){return Q-Math.abs(hK(J,Q*2)-Q)}function UY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function WY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function YY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function qY(J,Q){return J+Math.random()*(Q-J)}function NY(J){return J*(0.5-Math.random())}function FY(J){if(J!==void 0)ZX=J;let Q=ZX+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function HY(J){return J*AJ}function GY(J){return J*a7}function VY(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function DY(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function cJ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function kY(J,Q,$,Z,K){let{cos:X,sin:U}=Math,Y=X($/2),W=U($/2),q=X((Q+Z)/2),N=U((Q+Z)/2),H=X((Q-Z)/2),F=U((Q-Z)/2),G=X((Z-Q)/2),V=U((Z-Q)/2);switch(K){case"XYX":J.set(Y*N,W*H,W*F,Y*q);break;case"YZY":J.set(W*F,Y*N,W*H,Y*q);break;case"ZXZ":J.set(W*H,W*F,Y*N,Y*q);break;case"XZX":J.set(Y*N,W*V,W*G,Y*q);break;case"YXY":J.set(W*G,Y*N,W*V,Y*q);break;case"ZYZ":J.set(W*V,W*G,Y*N,Y*q);break;default:i0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function X$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=X$(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function xK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=X$(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var h8={DEG2RAD:AJ,RAD2DEG:a7,generateUUID:T9,clamp:X6,euclideanModulo:hK,mapLinear:$Y,inverseLerp:ZY,lerp:TJ,damp:KY,pingpong:XY,smoothstep:UY,smootherstep:WY,randInt:YY,randFloat:qY,randFloatSpread:NY,seededRandom:FY,degToRad:HY,radToDeg:GY,isPowerOfTwo:VY,ceilPowerOfTwo:DY,floorPowerOfTwo:cJ,setQuaternionFromProperEuler:kY,normalize:xK,denormalize:bK};class r{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=X6(this.x,J.x,Q.x),this.y=X6(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=X6(this.x,J,Q),this.y=X6(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(X6($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(X6($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,X=this.y-J.y;return this.x=K*$-X*Z+J.x,this.y=K*Z+X*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class b8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,X,U){let Y=$[Z+0],W=$[Z+1],q=$[Z+2],N=$[Z+3],H=K[X+0],F=K[X+1],G=K[X+2],V=K[X+3];if(N!==V||Y!==H||W!==F||q!==G){let z=Y*H+W*F+q*G+N*V;if(z<0)H=-H,F=-F,G=-G,V=-V,z=-z;let k=1-U;if(z<0.9995){let D=Math.acos(z),B=Math.sin(D);k=Math.sin(k*D)/B,U=Math.sin(U*D)/B,Y=Y*k+H*U,W=W*k+F*U,q=q*k+G*U,N=N*k+V*U}else{Y=Y*k+H*U,W=W*k+F*U,q=q*k+G*U,N=N*k+V*U;let D=1/Math.sqrt(Y*Y+W*W+q*q+N*N);Y*=D,W*=D,q*=D,N*=D}}J[Q]=Y,J[Q+1]=W,J[Q+2]=q,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,Z,K,X){let U=$[Z],Y=$[Z+1],W=$[Z+2],q=$[Z+3],N=K[X],H=K[X+1],F=K[X+2],G=K[X+3];return J[Q]=U*G+q*N+Y*F-W*H,J[Q+1]=Y*G+q*H+W*N-U*F,J[Q+2]=W*G+q*F+U*H-Y*N,J[Q+3]=q*G-U*N-Y*H-W*F,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:X}=J,U=Math.cos,Y=Math.sin,W=U($/2),q=U(Z/2),N=U(K/2),H=Y($/2),F=Y(Z/2),G=Y(K/2);switch(X){case"XYZ":this._x=H*q*N+W*F*G,this._y=W*F*N-H*q*G,this._z=W*q*G+H*F*N,this._w=W*q*N-H*F*G;break;case"YXZ":this._x=H*q*N+W*F*G,this._y=W*F*N-H*q*G,this._z=W*q*G-H*F*N,this._w=W*q*N+H*F*G;break;case"ZXY":this._x=H*q*N-W*F*G,this._y=W*F*N+H*q*G,this._z=W*q*G+H*F*N,this._w=W*q*N-H*F*G;break;case"ZYX":this._x=H*q*N-W*F*G,this._y=W*F*N+H*q*G,this._z=W*q*G-H*F*N,this._w=W*q*N+H*F*G;break;case"YZX":this._x=H*q*N+W*F*G,this._y=W*F*N+H*q*G,this._z=W*q*G-H*F*N,this._w=W*q*N-H*F*G;break;case"XZY":this._x=H*q*N-W*F*G,this._y=W*F*N-H*q*G,this._z=W*q*G+H*F*N,this._w=W*q*N+H*F*G;break;default:i0("Quaternion: .setFromEuler() encountered an unknown order: "+X)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],X=Q[1],U=Q[5],Y=Q[9],W=Q[2],q=Q[6],N=Q[10],H=$+U+N;if(H>0){let F=0.5/Math.sqrt(H+1);this._w=0.25/F,this._x=(q-Y)*F,this._y=(K-W)*F,this._z=(X-Z)*F}else if($>U&&$>N){let F=2*Math.sqrt(1+$-U-N);this._w=(q-Y)/F,this._x=0.25*F,this._y=(Z+X)/F,this._z=(K+W)/F}else if(U>N){let F=2*Math.sqrt(1+U-$-N);this._w=(K-W)/F,this._x=(Z+X)/F,this._y=0.25*F,this._z=(Y+q)/F}else{let F=2*Math.sqrt(1+N-$-U);this._w=(X-Z)/F,this._x=(K+W)/F,this._y=(Y+q)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(X6(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:X}=J,U=Q._x,Y=Q._y,W=Q._z,q=Q._w;return this._x=$*q+X*U+Z*W-K*Y,this._y=Z*q+X*Y+K*U-$*W,this._z=K*q+X*W+$*Y-Z*U,this._w=X*q-$*U-Z*Y-K*W,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:X}=J,U=this.dot(J);if(U<0)$=-$,Z=-Z,K=-K,X=-X,U=-U;let Y=1-Q;if(U<0.9995){let W=Math.acos(U),q=Math.sin(W);Y=Math.sin(Y*W)/q,Q=Math.sin(Q*W)/q,this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+K*Q,this._w=this._w*Y+X*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+K*Q,this._w=this._w*Y+X*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(KX.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(KX.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,X=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*X,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*X,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*X,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,X=J.y,U=J.z,Y=J.w,W=2*(X*Z-U*$),q=2*(U*Q-K*Z),N=2*(K*$-X*Q);return this.x=Q+Y*W+X*N-U*q,this.y=$+Y*q+U*W-K*N,this.z=Z+Y*N+K*q-X*W,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=X6(this.x,J.x,Q.x),this.y=X6(this.y,J.y,Q.y),this.z=X6(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=X6(this.x,J,Q),this.y=X6(this.y,J,Q),this.z=X6(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(X6($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,X=Q.x,U=Q.y,Y=Q.z;return this.x=Z*Y-K*U,this.y=K*X-$*Y,this.z=$*U-Z*X,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return KZ.copy(this).projectOnVector(J),this.sub(KZ)}reflect(J){return this.sub(KZ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(X6($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var KZ=new w,KX=new b8;class $6{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,X,U,Y,W){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,X,U,Y,W)}set(J,Q,$,Z,K,X,U,Y,W){let q=this.elements;return q[0]=J,q[1]=Z,q[2]=U,q[3]=Q,q[4]=K,q[5]=Y,q[6]=$,q[7]=X,q[8]=W,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,X=$[0],U=$[3],Y=$[6],W=$[1],q=$[4],N=$[7],H=$[2],F=$[5],G=$[8],V=Z[0],z=Z[3],k=Z[6],D=Z[1],B=Z[4],M=Z[7],C=Z[2],_=Z[5],A=Z[8];return K[0]=X*V+U*D+Y*C,K[3]=X*z+U*B+Y*_,K[6]=X*k+U*M+Y*A,K[1]=W*V+q*D+N*C,K[4]=W*z+q*B+N*_,K[7]=W*k+q*M+N*A,K[2]=H*V+F*D+G*C,K[5]=H*z+F*B+G*_,K[8]=H*k+F*M+G*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],X=J[4],U=J[5],Y=J[6],W=J[7],q=J[8];return Q*X*q-Q*U*W-$*K*q+$*U*Y+Z*K*W-Z*X*Y}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],X=J[4],U=J[5],Y=J[6],W=J[7],q=J[8],N=q*X-U*W,H=U*Y-q*K,F=W*K-X*Y,G=Q*N+$*H+Z*F;if(G===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/G;return J[0]=N*V,J[1]=(Z*W-q*$)*V,J[2]=(U*$-Z*X)*V,J[3]=H*V,J[4]=(q*Q-Z*Y)*V,J[5]=(Z*K-U*Q)*V,J[6]=F*V,J[7]=($*Y-W*Q)*V,J[8]=(X*Q-$*K)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,X,U){let Y=Math.cos(K),W=Math.sin(K);return this.set($*Y,$*W,-$*(Y*X+W*U)+X+J,-Z*W,Z*Y,-Z*(-W*X+Y*U)+U+Q,0,0,1),this}scale(J,Q){return Y9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(XZ.makeScale(J,Q)),this}rotate(J){return Y9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(XZ.makeRotation(-J)),this}translate(J,Q){return Y9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(XZ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var XZ=new $6,XX=new $6().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),UX=new $6().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function EY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,X,U){if(this.enabled===!1||X===U||!X||!U)return K;if(this.spaces[X].transfer==="srgb")K.r=I9(K.r),K.g=I9(K.g),K.b=I9(K.b);if(this.spaces[X].primaries!==this.spaces[U].primaries)K.applyMatrix3(this.spaces[X].toXYZ),K.applyMatrix3(this.spaces[U].fromXYZ);if(this.spaces[U].transfer==="srgb")K.r=i7(K.r),K.g=i7(K.g),K.b=i7(K.b);return K},workingToColorSpace:function(K,X){return this.convert(K,this.workingColorSpace,X)},colorSpaceToWorking:function(K,X){return this.convert(K,X,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,X=this.workingColorSpace){return K.fromArray(this.spaces[X].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,X,U){return K.copy(this.spaces[U].fromXYZ).multiply(this.spaces[X].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:XX,fromXYZ:UX,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:XX,fromXYZ:UX,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var z6=EY();function I9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function i7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var T7;class gK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(T7===void 0)T7=vJ("canvas");T7.width=J.width,T7.height=J.height;let Z=T7.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=T7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=vJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let X=0;X<K.length;X++)K[X]=I9(K[X]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(I9(Q[$]/255)*255);else Q[$]=I9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return i0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var zY=0;class nJ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zY++}),this.uuid=T9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let X=0,U=Z.length;X<U;X++)if(Z[X].isDataTexture)K.push(UZ(Z[X].image));else K.push(UZ(Z[X]))}else K=UZ(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function UZ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return gK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return i0("Texture: Unable to serialize Texture."),{}}var LY=0,WZ=new w;class Y8 extends F9{constructor(J=Y8.DEFAULT_IMAGE,Q=Y8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,X=1008,U=1023,Y=1009,W=Y8.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:LY++}),this.uuid=T9(),this.name="",this.source=new nJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=X,this.anisotropy=W,this.format=U,this.internalFormat=null,this.type=Y,this.offset=new r(0,0),this.repeat=new r(1,1),this.center=new r(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $6,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(WZ).x}get height(){return this.source.getSize(WZ).y}get depth(){return this.source.getSize(WZ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){i0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){i0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}Y8.DEFAULT_IMAGE=null;Y8.DEFAULT_MAPPING=300;Y8.DEFAULT_ANISOTROPY=1;class h6{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,X=J.elements;return this.x=X[0]*Q+X[4]*$+X[8]*Z+X[12]*K,this.y=X[1]*Q+X[5]*$+X[9]*Z+X[13]*K,this.z=X[2]*Q+X[6]*$+X[10]*Z+X[14]*K,this.w=X[3]*Q+X[7]*$+X[11]*Z+X[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=X6(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,X=0.01,U=0.1,Y=J.elements,W=Y[0],q=Y[4],N=Y[8],H=Y[1],F=Y[5],G=Y[9],V=Y[2],z=Y[6],k=Y[10];if(Math.abs(q-H)<0.01&&Math.abs(N-V)<0.01&&Math.abs(G-z)<0.01){if(Math.abs(q+H)<0.1&&Math.abs(N+V)<0.1&&Math.abs(G+z)<0.1&&Math.abs(W+F+k-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(W+1)/2,M=(F+1)/2,C=(k+1)/2,_=(q+H)/4,A=(N+V)/4,E=(G+z)/4;if(B>M&&B>C)if(B<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(B),Z=_/$,K=A/$;else if(M>C)if(M<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(M),$=_/Z,K=E/Z;else if(C<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(C),$=A/K,Z=E/K;return this.set($,Z,K,Q),this}let D=Math.sqrt((z-G)*(z-G)+(N-V)*(N-V)+(H-q)*(H-q));if(Math.abs(D)<0.001)D=1;return this.x=(z-G)/D,this.y=(N-V)/D,this.z=(H-q)/D,this.w=Math.acos((W+F+k-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=X6(this.x,J.x,Q.x),this.y=X6(this.y,J.y,Q.y),this.z=X6(this.z,J.z,Q.z),this.w=X6(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=X6(this.x,J,Q),this.y=X6(this.y,J,Q),this.z=X6(this.z,J,Q),this.w=X6(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(X6($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pK extends F9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new h6(0,0,J,Q),this.scissorTest=!1,this.viewport=new h6(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new Y8({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,X=this.textures.length;K<X;K++){let U=this.textures[K],Y=U.images?U.images[0]:U.image;if(Y.width=J,Y.height=Q,Y.depth=$,U.isData3DTexture!==!0)U.isArrayTexture=Y.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new nJ(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class x8 extends pK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class U$ extends Y8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class mK extends Y8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class M6{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,X,U,Y,W,q,N,H,F,G,V,z){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,X,U,Y,W,q,N,H,F,G,V,z)}set(J,Q,$,Z,K,X,U,Y,W,q,N,H,F,G,V,z){let k=this.elements;return k[0]=J,k[4]=Q,k[8]=$,k[12]=Z,k[1]=K,k[5]=X,k[9]=U,k[13]=Y,k[2]=W,k[6]=q,k[10]=N,k[14]=H,k[3]=F,k[7]=G,k[11]=V,k[15]=z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new M6().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/S7.setFromMatrixColumn(J,0).length(),K=1/S7.setFromMatrixColumn(J,1).length(),X=1/S7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*X,Q[9]=$[9]*X,Q[10]=$[10]*X,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,X=Math.cos($),U=Math.sin($),Y=Math.cos(Z),W=Math.sin(Z),q=Math.cos(K),N=Math.sin(K);if(J.order==="XYZ"){let H=X*q,F=X*N,G=U*q,V=U*N;Q[0]=Y*q,Q[4]=-Y*N,Q[8]=W,Q[1]=F+G*W,Q[5]=H-V*W,Q[9]=-U*Y,Q[2]=V-H*W,Q[6]=G+F*W,Q[10]=X*Y}else if(J.order==="YXZ"){let H=Y*q,F=Y*N,G=W*q,V=W*N;Q[0]=H+V*U,Q[4]=G*U-F,Q[8]=X*W,Q[1]=X*N,Q[5]=X*q,Q[9]=-U,Q[2]=F*U-G,Q[6]=V+H*U,Q[10]=X*Y}else if(J.order==="ZXY"){let H=Y*q,F=Y*N,G=W*q,V=W*N;Q[0]=H-V*U,Q[4]=-X*N,Q[8]=G+F*U,Q[1]=F+G*U,Q[5]=X*q,Q[9]=V-H*U,Q[2]=-X*W,Q[6]=U,Q[10]=X*Y}else if(J.order==="ZYX"){let H=X*q,F=X*N,G=U*q,V=U*N;Q[0]=Y*q,Q[4]=G*W-F,Q[8]=H*W+V,Q[1]=Y*N,Q[5]=V*W+H,Q[9]=F*W-G,Q[2]=-W,Q[6]=U*Y,Q[10]=X*Y}else if(J.order==="YZX"){let H=X*Y,F=X*W,G=U*Y,V=U*W;Q[0]=Y*q,Q[4]=V-H*N,Q[8]=G*N+F,Q[1]=N,Q[5]=X*q,Q[9]=-U*q,Q[2]=-W*q,Q[6]=F*N+G,Q[10]=H-V*N}else if(J.order==="XZY"){let H=X*Y,F=X*W,G=U*Y,V=U*W;Q[0]=Y*q,Q[4]=-N,Q[8]=W*q,Q[1]=H*N+V,Q[5]=X*q,Q[9]=F*N-G,Q[2]=G*N-F,Q[6]=U*q,Q[10]=V*N+H}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(OY,J,RY)}lookAt(J,Q,$){let Z=this.elements;if(C8.subVectors(J,Q),C8.lengthSq()===0)C8.z=1;if(C8.normalize(),x9.crossVectors($,C8),x9.lengthSq()===0){if(Math.abs($.z)===1)C8.x+=0.0001;else C8.z+=0.0001;C8.normalize(),x9.crossVectors($,C8)}return x9.normalize(),zQ.crossVectors(C8,x9),Z[0]=x9.x,Z[4]=zQ.x,Z[8]=C8.x,Z[1]=x9.y,Z[5]=zQ.y,Z[9]=C8.y,Z[2]=x9.z,Z[6]=zQ.z,Z[10]=C8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,X=$[0],U=$[4],Y=$[8],W=$[12],q=$[1],N=$[5],H=$[9],F=$[13],G=$[2],V=$[6],z=$[10],k=$[14],D=$[3],B=$[7],M=$[11],C=$[15],_=Z[0],A=Z[4],E=Z[8],R=Z[12],S=Z[1],g=Z[5],P=Z[9],y=Z[13],j=Z[2],f=Z[6],p=Z[10],u=Z[14],h=Z[3],i=Z[7],m=Z[11],n=Z[15];return K[0]=X*_+U*S+Y*j+W*h,K[4]=X*A+U*g+Y*f+W*i,K[8]=X*E+U*P+Y*p+W*m,K[12]=X*R+U*y+Y*u+W*n,K[1]=q*_+N*S+H*j+F*h,K[5]=q*A+N*g+H*f+F*i,K[9]=q*E+N*P+H*p+F*m,K[13]=q*R+N*y+H*u+F*n,K[2]=G*_+V*S+z*j+k*h,K[6]=G*A+V*g+z*f+k*i,K[10]=G*E+V*P+z*p+k*m,K[14]=G*R+V*y+z*u+k*n,K[3]=D*_+B*S+M*j+C*h,K[7]=D*A+B*g+M*f+C*i,K[11]=D*E+B*P+M*p+C*m,K[15]=D*R+B*y+M*u+C*n,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],X=J[1],U=J[5],Y=J[9],W=J[13],q=J[2],N=J[6],H=J[10],F=J[14],G=J[3],V=J[7],z=J[11],k=J[15],D=Y*F-W*H,B=U*F-W*N,M=U*H-Y*N,C=X*F-W*q,_=X*H-Y*q,A=X*N-U*q;return Q*(V*D-z*B+k*M)-$*(G*D-z*C+k*_)+Z*(G*B-V*C+k*A)-K*(G*M-V*_+z*A)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],X=J[5],U=J[9],Y=J[2],W=J[6],q=J[10];return Q*(X*q-U*W)-$*(K*q-U*Y)+Z*(K*W-X*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],X=J[4],U=J[5],Y=J[6],W=J[7],q=J[8],N=J[9],H=J[10],F=J[11],G=J[12],V=J[13],z=J[14],k=J[15],D=Q*U-$*X,B=Q*Y-Z*X,M=Q*W-K*X,C=$*Y-Z*U,_=$*W-K*U,A=Z*W-K*Y,E=q*V-N*G,R=q*z-H*G,S=q*k-F*G,g=N*z-H*V,P=N*k-F*V,y=H*k-F*z,j=D*y-B*P+M*g+C*S-_*R+A*E;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let f=1/j;return J[0]=(U*y-Y*P+W*g)*f,J[1]=(Z*P-$*y-K*g)*f,J[2]=(V*A-z*_+k*C)*f,J[3]=(H*_-N*A-F*C)*f,J[4]=(Y*S-X*y-W*R)*f,J[5]=(Q*y-Z*S+K*R)*f,J[6]=(z*M-G*A-k*B)*f,J[7]=(q*A-H*M+F*B)*f,J[8]=(X*P-U*S+W*E)*f,J[9]=($*S-Q*P-K*E)*f,J[10]=(G*_-V*M+k*D)*f,J[11]=(N*M-q*_-F*D)*f,J[12]=(U*R-X*g-Y*E)*f,J[13]=(Q*g-$*R+Z*E)*f,J[14]=(V*B-G*C-z*D)*f,J[15]=(q*C-N*B+H*D)*f,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,X=J.x,U=J.y,Y=J.z,W=K*X,q=K*U;return this.set(W*X+$,W*U-Z*Y,W*Y+Z*U,0,W*U+Z*Y,q*U+$,q*Y-Z*X,0,W*Y-Z*U,q*Y+Z*X,K*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,X){return this.set(1,$,K,0,J,1,X,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,X=Q._y,U=Q._z,Y=Q._w,W=K+K,q=X+X,N=U+U,H=K*W,F=K*q,G=K*N,V=X*q,z=X*N,k=U*N,D=Y*W,B=Y*q,M=Y*N,C=$.x,_=$.y,A=$.z;return Z[0]=(1-(V+k))*C,Z[1]=(F+M)*C,Z[2]=(G-B)*C,Z[3]=0,Z[4]=(F-M)*_,Z[5]=(1-(H+k))*_,Z[6]=(z+D)*_,Z[7]=0,Z[8]=(G+B)*A,Z[9]=(z-D)*A,Z[10]=(1-(H+V))*A,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let X=S7.set(Z[0],Z[1],Z[2]).length(),U=S7.set(Z[4],Z[5],Z[6]).length(),Y=S7.set(Z[8],Z[9],Z[10]).length();if(K<0)X=-X;i8.copy(this);let W=1/X,q=1/U,N=1/Y;return i8.elements[0]*=W,i8.elements[1]*=W,i8.elements[2]*=W,i8.elements[4]*=q,i8.elements[5]*=q,i8.elements[6]*=q,i8.elements[8]*=N,i8.elements[9]*=N,i8.elements[10]*=N,Q.setFromRotationMatrix(i8),$.x=X,$.y=U,$.z=Y,this}makePerspective(J,Q,$,Z,K,X,U=2000,Y=!1){let W=this.elements,q=2*K/(Q-J),N=2*K/($-Z),H=(Q+J)/(Q-J),F=($+Z)/($-Z),G,V;if(Y)G=K/(X-K),V=X*K/(X-K);else if(U===2000)G=-(X+K)/(X-K),V=-2*X*K/(X-K);else if(U===2001)G=-X/(X-K),V=-X*K/(X-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+U);return W[0]=q,W[4]=0,W[8]=H,W[12]=0,W[1]=0,W[5]=N,W[9]=F,W[13]=0,W[2]=0,W[6]=0,W[10]=G,W[14]=V,W[3]=0,W[7]=0,W[11]=-1,W[15]=0,this}makeOrthographic(J,Q,$,Z,K,X,U=2000,Y=!1){let W=this.elements,q=2/(Q-J),N=2/($-Z),H=-(Q+J)/(Q-J),F=-($+Z)/($-Z),G,V;if(Y)G=1/(X-K),V=X/(X-K);else if(U===2000)G=-2/(X-K),V=-(X+K)/(X-K);else if(U===2001)G=-1/(X-K),V=-K/(X-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+U);return W[0]=q,W[4]=0,W[8]=0,W[12]=H,W[1]=0,W[5]=N,W[9]=0,W[13]=F,W[2]=0,W[6]=0,W[10]=G,W[14]=V,W[3]=0,W[7]=0,W[11]=0,W[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var S7=new w,i8=new M6,OY=new w(0,0,0),RY=new w(1,1,1),x9=new w,zQ=new w,C8=new w,WX=new M6,YX=new b8;class X8{constructor(J=0,Q=0,$=0,Z=X8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],X=Z[4],U=Z[8],Y=Z[1],W=Z[5],q=Z[9],N=Z[2],H=Z[6],F=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(X6(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-q,F),this._z=Math.atan2(-X,K);else this._x=Math.atan2(H,W),this._z=0;break;case"YXZ":if(this._x=Math.asin(-X6(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(U,F),this._z=Math.atan2(Y,W);else this._y=Math.atan2(-N,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(X6(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(-N,F),this._z=Math.atan2(-X,W);else this._y=0,this._z=Math.atan2(Y,K);break;case"ZYX":if(this._y=Math.asin(-X6(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(H,F),this._z=Math.atan2(Y,K);else this._x=0,this._z=Math.atan2(-X,W);break;case"YZX":if(this._z=Math.asin(X6(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-q,W),this._y=Math.atan2(-N,K);else this._x=0,this._y=Math.atan2(U,F);break;case"XZY":if(this._z=Math.asin(-X6(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(H,W),this._y=Math.atan2(U,K);else this._x=Math.atan2(-q,F),this._y=0;break;default:i0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return WX.makeRotationFromQuaternion(J),this.setFromRotationMatrix(WX,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return YX.setFromEuler(this),this.setFromQuaternion(YX,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}X8.DEFAULT_ORDER="XYZ";class sJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var BY=0,qX=new w,j7=new b8,B9=new M6,LQ=new w,LJ=new w,MY=new w,PY=new b8,NX=new w(1,0,0),FX=new w(0,1,0),HX=new w(0,0,1),GX={type:"added"},CY={type:"removed"},v7={type:"childadded",child:null},YZ={type:"childremoved",child:null},qZ=!0,NZ=!0;class U8 extends F9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:BY++}),this.uuid=T9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=U8.DEFAULT_UP.clone();let J=new w,Q=new X8,$=new b8,Z=new w(1,1,1);function K(){$.setFromEuler(Q,!1)}function X(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(X),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new M6},normalMatrix:{value:new $6}}),this.matrix=new M6,this.matrixWorld=new M6,this.matrixAutoUpdate=qZ,this.matrixWorldAutoUpdate=NZ,this.matrixWorldNeedsUpdate=!1,this.layers=new sJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return j7.setFromAxisAngle(J,Q),this.quaternion.multiply(j7),this}rotateOnWorldAxis(J,Q){return j7.setFromAxisAngle(J,Q),this.quaternion.premultiply(j7),this}rotateX(J){return this.rotateOnAxis(NX,J)}rotateY(J){return this.rotateOnAxis(FX,J)}rotateZ(J){return this.rotateOnAxis(HX,J)}translateOnAxis(J,Q){return qX.copy(J).applyQuaternion(this.quaternion),this.position.add(qX.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(NX,J)}translateY(J){return this.translateOnAxis(FX,J)}translateZ(J){return this.translateOnAxis(HX,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(B9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)LQ.copy(J);else LQ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),LJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)B9.lookAt(LJ,LQ,this.up);else B9.lookAt(LQ,LJ,this.up);if(this.quaternion.setFromRotationMatrix(B9),Z)B9.extractRotation(Z.matrixWorld),j7.setFromRotationMatrix(B9),this.quaternion.premultiply(j7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return n0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(GX),v7.child=J,this.dispatchEvent(v7),v7.child=null;else n0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(CY),YZ.child=J,this.dispatchEvent(YZ),YZ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),B9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),B9.multiply(J.parent.matrixWorld);return J.applyMatrix4(B9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(GX),v7.child=J,this.dispatchEvent(v7),v7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let X=this.children[$].getObjectByProperty(J,Q);if(X!==void 0)return X}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,X=Z.length;K<X;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(LJ,J,MY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(LJ,PY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let X=0,U=K.length;X<U;X++)K[X].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((U)=>({...U,boundingBox:U.boundingBox?U.boundingBox.toJSON():void 0,boundingSphere:U.boundingSphere?U.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((U)=>({...U})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(U,Y){if(U[Y.uuid]===void 0)U[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let U=this.geometry.parameters;if(U!==void 0&&U.shapes!==void 0){let Y=U.shapes;if(Array.isArray(Y))for(let W=0,q=Y.length;W<q;W++){let N=Y[W];K(J.shapes,N)}else K(J.shapes,Y)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let U=[];for(let Y=0,W=this.material.length;Y<W;Y++)U.push(K(J.materials,this.material[Y]));Z.material=U}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let U=0;U<this.children.length;U++)Z.children.push(this.children[U].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let U=0;U<this.animations.length;U++){let Y=this.animations[U];Z.animations.push(K(J.animations,Y))}}if(Q){let U=X(J.geometries),Y=X(J.materials),W=X(J.textures),q=X(J.images),N=X(J.shapes),H=X(J.skeletons),F=X(J.animations),G=X(J.nodes);if(U.length>0)$.geometries=U;if(Y.length>0)$.materials=Y;if(W.length>0)$.textures=W;if(q.length>0)$.images=q;if(N.length>0)$.shapes=N;if(H.length>0)$.skeletons=H;if(F.length>0)$.animations=F;if(G.length>0)$.nodes=G}return $.object=Z,$;function X(U){let Y=[];for(let W in U){let q=U[W];delete q.metadata,Y.push(q)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Y9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qZ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){Y9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qZ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Y9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),NZ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){Y9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),NZ=J}}U8.DEFAULT_UP=new w(0,1,0);class e0 extends U8{constructor(){super();this.isGroup=!0,this.type="Group"}}var wY={type:"move"};class iJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new e0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new e0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new e0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,X=null,U=this._targetRay,Y=this._grip,W=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(W&&J.hand){X=!0;for(let V of J.hand.values()){let z=Q.getJointPose(V,$),k=this._getHandJoint(W,V);if(z!==null)k.matrix.fromArray(z.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.matrixWorldNeedsUpdate=!0,k.jointRadius=z.radius;k.visible=z!==null}let q=W.joints["index-finger-tip"],N=W.joints["thumb-tip"],H=q.position.distanceTo(N.position),F=0.02,G=0.005;if(W.inputState.pinching&&H>F+G)W.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!W.inputState.pinching&&H<=F-G)W.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(U!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(U.matrix.fromArray(Z.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,Z.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(Z.linearVelocity);else U.hasLinearVelocity=!1;if(Z.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(Z.angularVelocity);else U.hasAngularVelocity=!1;this.dispatchEvent(wY)}}}if(U!==null)U.visible=Z!==null;if(Y!==null)Y.visible=K!==null;if(W!==null)W.visible=X!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new e0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var dU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},o8={h:0,s:0,l:0},Z7={h:0,s:0,l:0};function FZ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class Q6{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,z6.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=z6.workingColorSpace){return this.r=J,this.g=Q,this.b=$,z6.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=z6.workingColorSpace){if(J=hK(J,1),Q=X6(Q,0,1),$=X6($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,X=2*$-K;this.r=FZ(X,K,J+0.3333333333333333),this.g=FZ(X,K,J),this.b=FZ(X,K,J-0.3333333333333333)}return z6.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)i0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,X=Z[1],U=Z[2];switch(X){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(U))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(U))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(U))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:i0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],X=K.length;if(X===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(X===6)return this.setHex(parseInt(K,16),Q);else i0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=dU[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else i0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=I9(J.r),this.g=I9(J.g),this.b=I9(J.b),this}copyLinearToSRGB(J){return this.r=i7(J.r),this.g=i7(J.g),this.b=i7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return z6.workingToColorSpace(D8.copy(this),J),Math.round(X6(D8.r*255,0,255))*65536+Math.round(X6(D8.g*255,0,255))*256+Math.round(X6(D8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=z6.workingColorSpace){z6.workingToColorSpace(D8.copy(this),Q);let{r:$,g:Z,b:K}=D8,X=Math.max($,Z,K),U=Math.min($,Z,K),Y,W,q=(U+X)/2;if(U===X)Y=0,W=0;else{let N=X-U;switch(W=q<=0.5?N/(X+U):N/(2-X-U),X){case $:Y=(Z-K)/N+(Z<K?6:0);break;case Z:Y=(K-$)/N+2;break;case K:Y=($-Z)/N+4;break}Y/=6}return J.h=Y,J.s=W,J.l=q,J}getRGB(J,Q=z6.workingColorSpace){return z6.workingToColorSpace(D8.copy(this),Q),J.r=D8.r,J.g=D8.g,J.b=D8.b,J}getStyle(J="srgb"){z6.workingToColorSpace(D8.copy(this),J);let{r:Q,g:$,b:Z}=D8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(o8),this.setHSL(o8.h+J,o8.s+Q,o8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(o8),J.getHSL(Z7),o8.s===0)o8.h=Z7.h;if(Z7.s===0)Z7.h=o8.h;let $=TJ(o8.h,Z7.h,Q),Z=TJ(o8.s,Z7.s,Q),K=TJ(o8.l,Z7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var D8=new Q6;Q6.NAMES=dU;class KJ extends U8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new X8,this.environmentIntensity=1,this.environmentRotation=new X8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var a8=new w,M9=new w,HZ=new w,P9=new w,f7=new w,y7=new w,VX=new w,GZ=new w,VZ=new w,DZ=new w,kZ=new h6,EZ=new h6,zZ=new h6;class W9{constructor(J=new w,Q=new w,$=new w){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),a8.subVectors(J,Q),Z.cross(a8);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){a8.subVectors(Z,Q),M9.subVectors($,Q),HZ.subVectors(J,Q);let X=a8.dot(a8),U=a8.dot(M9),Y=a8.dot(HZ),W=M9.dot(M9),q=M9.dot(HZ),N=X*W-U*U;if(N===0)return K.set(0,0,0),null;let H=1/N,F=(W*Y-U*q)*H,G=(X*q-U*Y)*H;return K.set(1-F-G,G,F)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,P9)===null)return!1;return P9.x>=0&&P9.y>=0&&P9.x+P9.y<=1}static getInterpolation(J,Q,$,Z,K,X,U,Y){if(this.getBarycoord(J,Q,$,Z,P9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(K,P9.x),Y.addScaledVector(X,P9.y),Y.addScaledVector(U,P9.z),Y}static getInterpolatedAttribute(J,Q,$,Z,K,X){return kZ.setScalar(0),EZ.setScalar(0),zZ.setScalar(0),kZ.fromBufferAttribute(J,Q),EZ.fromBufferAttribute(J,$),zZ.fromBufferAttribute(J,Z),X.setScalar(0),X.addScaledVector(kZ,K.x),X.addScaledVector(EZ,K.y),X.addScaledVector(zZ,K.z),X}static isFrontFacing(J,Q,$,Z){return a8.subVectors($,Q),M9.subVectors(J,Q),a8.cross(M9).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return a8.subVectors(this.c,this.b),M9.subVectors(this.a,this.b),a8.cross(M9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return W9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return W9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return W9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return W9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return W9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,X,U;f7.subVectors(Z,$),y7.subVectors(K,$),GZ.subVectors(J,$);let Y=f7.dot(GZ),W=y7.dot(GZ);if(Y<=0&&W<=0)return Q.copy($);VZ.subVectors(J,Z);let q=f7.dot(VZ),N=y7.dot(VZ);if(q>=0&&N<=q)return Q.copy(Z);let H=Y*N-q*W;if(H<=0&&Y>=0&&q<=0&&Y-q>0)return X=Y/(Y-q),Q.copy($).addScaledVector(f7,X);DZ.subVectors(J,K);let F=f7.dot(DZ),G=y7.dot(DZ);if(G>=0&&F<=G)return Q.copy(K);let V=F*W-Y*G;if(V<=0&&W>=0&&G<=0)return U=W/(W-G),Q.copy($).addScaledVector(y7,U);let z=q*G-F*N;if(z<=0&&N-q>=0&&F-G>=0)return VX.subVectors(K,Z),U=(N-q)/(N-q+(F-G)),Q.copy(Z).addScaledVector(VX,U);let k=1/(z+V+H);return X=V*k,U=H*k,Q.copy($).addScaledVector(f7,X).addScaledVector(y7,U)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class S9{constructor(J=new w(1/0,1/0,1/0),Q=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(r8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(r8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=r8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let X=0,U=K.count;X<U;X++){if(J.isMesh===!0)J.getVertexPosition(X,r8);else r8.fromBufferAttribute(K,X);r8.applyMatrix4(J.matrixWorld),this.expandByPoint(r8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();OQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();OQ.copy($.boundingBox)}OQ.applyMatrix4(J.matrixWorld),this.union(OQ)}}let Z=J.children;for(let K=0,X=Z.length;K<X;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,r8),r8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(OJ),RQ.subVectors(this.max,OJ),h7.subVectors(J.a,OJ),b7.subVectors(J.b,OJ),x7.subVectors(J.c,OJ),!LZ(IY,h7,b7,x7,RQ))return!1;g9.subVectors(b7,h7),p9.subVectors(x7,b7),K7.subVectors(h7,x7);let Q=[0,-g9.z,g9.y,0,-p9.z,p9.y,0,-K7.z,K7.y,g9.z,0,-g9.x,p9.z,0,-p9.x,K7.z,0,-K7.x,-g9.y,g9.x,0,-p9.y,p9.x,0,-K7.y,K7.x,0];if(!LZ(Q,h7,b7,x7,RQ))return!1;return BQ.crossVectors(g9,p9),Q=[BQ.x,BQ.y,BQ.z],LZ(Q,h7,b7,x7,RQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,r8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(r8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return C9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),C9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),C9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),C9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),C9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),C9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),C9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),C9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(C9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var C9=[new w,new w,new w,new w,new w,new w,new w,new w],r8=new w,OQ=new S9,h7=new w,b7=new w,x7=new w,g9=new w,p9=new w,K7=new w,OJ=new w,RQ=new w,BQ=new w,X7=new w,IY=[1,0,0,0,1,0,0,0,1];function LZ(J,Q,$,Z,K){for(let X=0,U=J.length-3;X<=U;X+=3){X7.fromArray(J,X);let Y=K.x*Math.abs(X7.x)+K.y*Math.abs(X7.y)+K.z*Math.abs(X7.z),W=Q.dot(X7),q=$.dot(X7),N=Z.dot(X7);if(Math.max(-Math.max(W,q,N),Math.min(W,q,N))>Y)return!1}return!0}var i6=new w,MQ=new r,_Y=0;class K8 extends F9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_Y++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?X$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)MQ.fromBufferAttribute(this,Q),MQ.applyMatrix3(J),this.setXY(Q,MQ.x,MQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)i6.fromBufferAttribute(this,Q),i6.applyMatrix3(J),this.setXYZ(Q,i6.x,i6.y,i6.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)i6.fromBufferAttribute(this,Q),i6.applyMatrix4(J),this.setXYZ(Q,i6.x,i6.y,i6.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)i6.fromBufferAttribute(this,Q),i6.applyNormalMatrix(J),this.setXYZ(Q,i6.x,i6.y,i6.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)i6.fromBufferAttribute(this,Q),i6.transformDirection(J),this.setXYZ(Q,i6.x,i6.y,i6.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):bK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):xK(J,this.array)}}class oJ extends K8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class aJ extends K8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class R6 extends K8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var AY=new S9,RJ=new w,OZ=new w;class s9{constructor(J=new w,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else AY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,X=J.length;K<X;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;RJ.subVectors(J,this.center);let Q=RJ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(RJ,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else OZ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(RJ.copy(J.center).add(OZ)),this.expandByPoint(RJ.copy(J.center).sub(OZ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var TY=0,j8=new M6,RZ=new U8,g7=new w,w8=new S9,BJ=new S9,X9=new w,PQ=new w,CQ=new w;class d6 extends F9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TY++}),this.uuid=T9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((e1(J))?aJ:oJ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new $6().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return j8.makeRotationFromQuaternion(J),this.applyMatrix4(j8),this}rotateX(J){return j8.makeRotationX(J),this.applyMatrix4(j8),this}rotateY(J){return j8.makeRotationY(J),this.applyMatrix4(j8),this}rotateZ(J){return j8.makeRotationZ(J),this.applyMatrix4(j8),this}translate(J,Q,$){return j8.makeTranslation(J,Q,$),this.applyMatrix4(j8),this}scale(J,Q,$){return j8.makeScale(J,Q,$),this.applyMatrix4(j8),this}lookAt(J){return RZ.lookAt(J),RZ.updateMatrix(),this.applyMatrix4(RZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(g7).negate(),this.translate(g7.x,g7.y,g7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let X=J[Z];$.push(X.x,X.y,X.z||0)}this.setAttribute("position",new R6($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)i0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new S9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){n0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(w8.setFromBufferAttribute(K),this.morphTargetsRelative)PQ.addVectors(this.boundingBox.min,w8.min),CQ.addVectors(this.boundingBox.max,w8.max),this.boundingBox.expandByPoint(PQ),this.boundingBox.expandByPoint(CQ);else this.boundingBox.expandByPoint(w8.min),this.boundingBox.expandByPoint(w8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))n0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new s9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){n0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let $=this.boundingSphere.center;if(w8.setFromBufferAttribute(J),Q)for(let K=0,X=Q.length;K<X;K++){let U=Q[K];if(BJ.setFromBufferAttribute(U),this.morphTargetsRelative)PQ.addVectors(w8.min,BJ.min),CQ.addVectors(w8.max,BJ.max),w8.expandByPoint(PQ),w8.expandByPoint(CQ);else w8.expandByPoint(BJ.min),w8.expandByPoint(BJ.max)}w8.getCenter($);let Z=0;for(let K=0,X=J.count;K<X;K++)X9.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(X9));if(Q)for(let K=0,X=Q.length;K<X;K++){let U=Q[K],Y=this.morphTargetsRelative;for(let W=0,q=U.count;W<q;W++){if(X9.fromBufferAttribute(U,W),Y)g7.fromBufferAttribute(J,W),X9.add(g7);Z=Math.max(Z,$.distanceToSquared(X9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))n0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){n0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,X=this.getAttribute("tangent");if(X===void 0||X.count!==$.count)X=new K8(new Float32Array(4*$.count),4),this.setAttribute("tangent",X);let U=[],Y=[],W=new Uint8Array($.count);for(let R=0;R<$.count;R++)U[R]=new w,Y[R]=new w;let q=new w,N=new w,H=new w,F=new r,G=new r,V=new r,z=new w,k=new w;function D(R,S,g){W[R]=W[S]=W[g]=1,q.fromBufferAttribute($,R),N.fromBufferAttribute($,S),H.fromBufferAttribute($,g),F.fromBufferAttribute(K,R),G.fromBufferAttribute(K,S),V.fromBufferAttribute(K,g),N.sub(q),H.sub(q),G.sub(F),V.sub(F);let P=1/(G.x*V.y-V.x*G.y);if(!isFinite(P))return;z.copy(N).multiplyScalar(V.y).addScaledVector(H,-G.y).multiplyScalar(P),k.copy(H).multiplyScalar(G.x).addScaledVector(N,-V.x).multiplyScalar(P),U[R].add(z),U[S].add(z),U[g].add(z),Y[R].add(k),Y[S].add(k),Y[g].add(k)}let B=this.groups;if(B.length===0)B=[{start:0,count:J.count}];for(let R=0,S=B.length;R<S;++R){let g=B[R],P=g.start,y=g.count;for(let j=P,f=Math.min(J.count,P+y);j<f;j+=3)D(J.getX(j+0),J.getX(j+1),J.getX(j+2))}let M=new w,C=new w,_=new w,A=new w;function E(R){_.fromBufferAttribute(Z,R),A.copy(_);let S=U[R];if(M.copy(S),M.sub(_.multiplyScalar(_.dot(S))).normalize(),M.lengthSq()===0){if(Math.abs(A.x)<0.9)M.set(1,0,0);else M.set(0,1,0);M.crossVectors(A,M).normalize()}C.crossVectors(A,S);let P=C.dot(Y[R])<0?-1:1;X.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,S=$.count;R<S;++R)if(W[R])E(R);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new K8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let H=0,F=$.count;H<F;H++)$.setXYZ(H,0,0,0);let Z=new w,K=new w,X=new w,U=new w,Y=new w,W=new w,q=new w,N=new w;if(J)for(let H=0,F=J.count;H<F;H+=3){let G=J.getX(H+0),V=J.getX(H+1),z=J.getX(H+2);Z.fromBufferAttribute(Q,G),K.fromBufferAttribute(Q,V),X.fromBufferAttribute(Q,z),q.subVectors(X,K),N.subVectors(Z,K),q.cross(N),U.fromBufferAttribute($,G),Y.fromBufferAttribute($,V),W.fromBufferAttribute($,z),U.add(q),Y.add(q),W.add(q),$.setXYZ(G,U.x,U.y,U.z),$.setXYZ(V,Y.x,Y.y,Y.z),$.setXYZ(z,W.x,W.y,W.z)}else for(let H=0,F=Q.count;H<F;H+=3)Z.fromBufferAttribute(Q,H+0),K.fromBufferAttribute(Q,H+1),X.fromBufferAttribute(Q,H+2),q.subVectors(X,K),N.subVectors(Z,K),q.cross(N),$.setXYZ(H+0,q.x,q.y,q.z),$.setXYZ(H+1,q.x,q.y,q.z),$.setXYZ(H+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)X9.fromBufferAttribute(J,Q),X9.normalize(),J.setXYZ(Q,X9.x,X9.y,X9.z)}toNonIndexed(){function J(U,Y){let{array:W,itemSize:q,normalized:N}=U,H=new W.constructor(Y.length*q),F=0,G=0;for(let V=0,z=Y.length;V<z;V++){if(U.isInterleavedBufferAttribute)F=Y[V]*U.data.stride+U.offset;else F=Y[V]*q;for(let k=0;k<q;k++)H[G++]=W[F++]}return new K8(H,q,N)}if(this.index===null)return i0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new d6,$=this.index.array,Z=this.attributes;for(let U in Z){let Y=Z[U],W=J(Y,$);Q.setAttribute(U,W)}let K=this.morphAttributes;for(let U in K){let Y=[],W=K[U];for(let q=0,N=W.length;q<N;q++){let H=W[q],F=J(H,$);Y.push(F)}Q.morphAttributes[U]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;for(let U=0,Y=X.length;U<Y;U++){let W=X[U];Q.addGroup(W.start,W.count,W.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let W in Y)if(Y[W]!==void 0)J[W]=Y[W];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let W=$[Y];J.data.attributes[Y]=W.toJSON(J.data)}let Z={},K=!1;for(let Y in this.morphAttributes){let W=this.morphAttributes[Y],q=[];for(let N=0,H=W.length;N<H;N++){let F=W[N];q.push(F.toJSON(J.data))}if(q.length>0)Z[Y]=q,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;if(X.length>0)J.data.groups=JSON.parse(JSON.stringify(X));let U=this.boundingSphere;if(U!==null)J.data.boundingSphere=U.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let W in Z){let q=Z[W];this.setAttribute(W,q.clone(Q))}let K=J.morphAttributes;for(let W in K){let q=[],N=K[W];for(let H=0,F=N.length;H<F;H++)q.push(N[H].clone(Q));this.morphAttributes[W]=q}this.morphTargetsRelative=J.morphTargetsRelative;let X=J.groups;for(let W=0,q=X.length;W<q;W++){let N=X[W];this.addGroup(N.start,N.count,N.materialIndex)}let U=J.boundingBox;if(U!==null)this.boundingBox=U.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class W${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=T9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,K=this.stride;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=DX(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=DX(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function DX(J){if(J.buffer._uuid===void 0)J.buffer._uuid=T9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var O8=new w;class r7{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?X$(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)O8.fromBufferAttribute(this,Q),O8.applyMatrix4(J),this.setXYZ(Q,O8.x,O8.y,O8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)O8.fromBufferAttribute(this,Q),O8.applyNormalMatrix(J),this.setXYZ(Q,O8.x,O8.y,O8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)O8.fromBufferAttribute(this,Q),O8.transformDirection(J),this.setXYZ(Q,O8.x,O8.y,O8.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=K,this}clone(J){if(J===void 0){fJ("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return new K8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new r7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){fJ("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):bK(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):xK(J,this.data.array)}}var BZ=new w,SY=new w,jY=new $6;class v8{constructor(J=new w(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=BZ.subVectors($,Q).cross(SY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(BZ),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let X=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(X<0||X>1))return null;return Q.copy(J.start).addScaledVector(Z,X)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||jY.getNormalMatrix(J),Z=this.coplanarPoint(BZ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var vY=0;class H9 extends F9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:vY++}),this.uuid=T9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q6(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){i0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){i0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let X=[];for(let U in K){let Y=K[U];delete Y.metadata,X.push(Y)}return X}if(Q){let K=Z(J.textures),X=Z(J.images);if(K.length>0)$.textures=K;if(X.length>0)$.images=X}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new Q6().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new v8().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new r().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new r().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class rJ extends H9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q6(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var p7,MJ=new w,m7=new w,u7=new w,d7=new r,PJ=new r,lU=new M6,wQ=new w,CJ=new w,IQ=new w,kX=new r,MZ=new r,EX=new r;class Y$ extends U8{constructor(J=new rJ){super();if(this.isSprite=!0,this.type="Sprite",p7===void 0){p7=new d6;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new W$(Q,5);p7.setIndex([0,1,2,0,2,3]),p7.setAttribute("position",new r7($,3,0,!1)),p7.setAttribute("uv",new r7($,2,3,!1))}this.geometry=p7,this.material=J,this.center=new r(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)n0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(m7.setFromMatrixScale(this.matrixWorld),lU.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),u7.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)m7.multiplyScalar(-u7.z);let $=this.material.rotation,Z,K;if($!==0)K=Math.cos($),Z=Math.sin($);let X=this.center;_Q(wQ.set(-0.5,-0.5,0),u7,X,m7,Z,K),_Q(CJ.set(0.5,-0.5,0),u7,X,m7,Z,K),_Q(IQ.set(0.5,0.5,0),u7,X,m7,Z,K),kX.set(0,0),MZ.set(1,0),EX.set(1,1);let U=J.ray.intersectTriangle(wQ,CJ,IQ,!1,MJ);if(U===null){if(_Q(CJ.set(-0.5,0.5,0),u7,X,m7,Z,K),MZ.set(0,1),U=J.ray.intersectTriangle(wQ,IQ,CJ,!1,MJ),U===null)return}let Y=J.ray.origin.distanceTo(MJ);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:MJ.clone(),uv:W9.getInterpolation(MJ,wQ,CJ,IQ,kX,MZ,EX,new r),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function _Q(J,Q,$,Z,K,X){if(d7.subVectors(J,$).addScalar(0.5).multiply(Z),K!==void 0)PJ.x=X*d7.x-K*d7.y,PJ.y=K*d7.x+X*d7.y;else PJ.copy(d7);J.copy(Q),J.x+=PJ.x,J.y+=PJ.y,J.applyMatrix4(lU)}var w9=new w,PZ=new w,AQ=new w,TQ=new w;class z7{constructor(J=new w,Q=new w(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,w9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=w9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return w9.copy(this.origin).addScaledVector(this.direction,Q),w9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){PZ.copy(J).add(Q).multiplyScalar(0.5),AQ.copy(Q).sub(J).normalize(),TQ.copy(this.origin).sub(PZ);let K=J.distanceTo(Q)*0.5,X=-this.direction.dot(AQ),U=TQ.dot(this.direction),Y=-TQ.dot(AQ),W=TQ.lengthSq(),q=Math.abs(1-X*X),N,H,F,G;if(q>0)if(N=X*Y-U,H=X*U-Y,G=K*q,N>=0)if(H>=-G)if(H<=G){let V=1/q;N*=V,H*=V,F=N*(N+X*H+2*U)+H*(X*N+H+2*Y)+W}else H=K,N=Math.max(0,-(X*H+U)),F=-N*N+H*(H+2*Y)+W;else H=-K,N=Math.max(0,-(X*H+U)),F=-N*N+H*(H+2*Y)+W;else if(H<=-G)N=Math.max(0,-(-X*K+U)),H=N>0?-K:Math.min(Math.max(-K,-Y),K),F=-N*N+H*(H+2*Y)+W;else if(H<=G)N=0,H=Math.min(Math.max(-K,-Y),K),F=H*(H+2*Y)+W;else N=Math.max(0,-(X*K+U)),H=N>0?K:Math.min(Math.max(-K,-Y),K),F=-N*N+H*(H+2*Y)+W;else H=X>0?-K:K,N=Math.max(0,-(X*H+U)),F=-N*N+H*(H+2*Y)+W;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(PZ).addScaledVector(AQ,H);return F}intersectSphere(J,Q){if(J.radius<0)return null;w9.subVectors(J.center,this.origin);let $=w9.dot(this.direction),Z=w9.dot(w9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let X=Math.sqrt(K-Z),U=$-X,Y=$+X;if(Y<0)return null;if(U<0)return this.at(Y,Q);return this.at(U,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,X,U,Y,W=1/this.direction.x,q=1/this.direction.y,N=1/this.direction.z,H=this.origin;if(W>=0)$=(J.min.x-H.x)*W,Z=(J.max.x-H.x)*W;else $=(J.max.x-H.x)*W,Z=(J.min.x-H.x)*W;if(q>=0)K=(J.min.y-H.y)*q,X=(J.max.y-H.y)*q;else K=(J.max.y-H.y)*q,X=(J.min.y-H.y)*q;if($>X||K>Z)return null;if(K>$||isNaN($))$=K;if(X<Z||isNaN(Z))Z=X;if(N>=0)U=(J.min.z-H.z)*N,Y=(J.max.z-H.z)*N;else U=(J.max.z-H.z)*N,Y=(J.min.z-H.z)*N;if($>Y||U>Z)return null;if(U>$||$!==$)$=U;if(Y<Z||Z!==Z)Z=Y;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,w9)!==null}intersectTriangle(J,Q,$,Z,K){let X=this.origin,U=this.direction,Y=U.x,W=U.y,q=U.z,N=J.x-X.x,H=J.y-X.y,F=J.z-X.z,G=Q.x-X.x,V=Q.y-X.y,z=Q.z-X.z,k=$.x-X.x,D=$.y-X.y,B=$.z-X.z,M=Math.abs(Y),C=Math.abs(W),_=Math.abs(q),A,E,R,S,g,P,y,j,f,p,u,h;if(M>=C&&M>=_)if(R=Y,P=N,f=G,h=k,Y>=0)A=W,E=q,S=H,g=F,y=V,j=z,p=D,u=B;else A=q,E=W,S=F,g=H,y=z,j=V,p=B,u=D;else if(C>=_)if(R=W,P=H,f=V,h=D,W>=0)A=q,E=Y,S=F,g=N,y=z,j=G,p=B,u=k;else A=Y,E=q,S=N,g=F,y=G,j=z,p=k,u=B;else if(R=q,P=F,f=z,h=B,q>=0)A=Y,E=W,S=N,g=H,y=G,j=V,p=k,u=D;else A=W,E=Y,S=H,g=N,y=V,j=G,p=D,u=k;if(R===0)return null;let i=A/R,m=E/R,n=1/R,F0=S-i*P,N0=g-m*P,s=y-i*f,Q0=j-m*f,w0=p-i*h,f0=u-m*h,m0=w0*Q0-f0*s,A0=F0*f0-N0*w0,B6=s*N0-Q0*F0;if(Z){if(m0<0||A0<0||B6<0)return null}else if((m0<0||A0<0||B6<0)&&(m0>0||A0>0||B6>0))return null;let W6=m0+A0+B6;if(W6===0)return null;let s0=n*(m0*P+A0*f+B6*h);if(W6>0?s0<0:s0>0)return null;return this.at(s0/W6,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class q8 extends H9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q6(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var zX=new M6,U7=new z7,SQ=new s9,LX=new w,jQ=new w,vQ=new w,fQ=new w,OX=new w,RX=new w,BX=new w,yQ=new r,hQ=new r,bQ=new r,CZ=new h6,xQ=new h6,MX=new w,gQ=new w;class q0 extends U8{constructor(J=new d6,Q=new q8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let U=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],X=Z.morphAttributes[J],U=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let Y=this.morphTargetInfluences;if(X&&Y){xQ.setScalar(0);for(let W=0,q=X.length;W<q;W++){let N=Y[W];if(N===0)continue;if(CZ.fromBufferAttribute(X[W],Q),U)xQ.addScaledVector(CZ,N);else xQ.addScaledVector(CZ.sub($),N)}$.add(xQ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(SQ.copy($.boundingSphere),SQ.applyMatrix4(K),U7.copy(J.ray).recast(J.near),SQ.containsPoint(U7.origin)===!1){if(U7.intersectSphere(SQ,LX)===null)return;if(U7.origin.distanceToSquared(LX)>(J.far-J.near)**2)return}if(zX.copy(K).invert(),U7.copy(J.ray).applyMatrix4(zX),$.boundingBox!==null){if(U7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,U7)}_computeIntersections(J,Q,$){let Z,K=this.geometry,X=this.material,U=K.index,Y=K.attributes.position,W=K.attributes.uv,q=K.attributes.uv1,N=K.attributes.normal,H=K.groups,F=K.drawRange;if(U!==null)if(Array.isArray(X))for(let G=0,V=H.length;G<V;G++){let z=H[G],k=X[z.materialIndex],D=Math.max(z.start,F.start),B=Math.min(U.count,Math.min(z.start+z.count,F.start+F.count));for(let M=D,C=B;M<C;M+=3){let _=U.getX(M),A=U.getX(M+1),E=U.getX(M+2);if(Z=pQ(this,k,J,$,W,q,N,_,A,E),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=z.materialIndex,Q.push(Z)}}else{let G=Math.max(0,F.start),V=Math.min(U.count,F.start+F.count);for(let z=G,k=V;z<k;z+=3){let D=U.getX(z),B=U.getX(z+1),M=U.getX(z+2);if(Z=pQ(this,X,J,$,W,q,N,D,B,M),Z)Z.faceIndex=Math.floor(z/3),Q.push(Z)}}else if(Y!==void 0)if(Array.isArray(X))for(let G=0,V=H.length;G<V;G++){let z=H[G],k=X[z.materialIndex],D=Math.max(z.start,F.start),B=Math.min(Y.count,Math.min(z.start+z.count,F.start+F.count));for(let M=D,C=B;M<C;M+=3){let _=M,A=M+1,E=M+2;if(Z=pQ(this,k,J,$,W,q,N,_,A,E),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=z.materialIndex,Q.push(Z)}}else{let G=Math.max(0,F.start),V=Math.min(Y.count,F.start+F.count);for(let z=G,k=V;z<k;z+=3){let D=z,B=z+1,M=z+2;if(Z=pQ(this,X,J,$,W,q,N,D,B,M),Z)Z.faceIndex=Math.floor(z/3),Q.push(Z)}}}}function fY(J,Q,$,Z,K,X,U,Y){let W;if(Q.side===1)W=Z.intersectTriangle(U,X,K,!0,Y);else W=Z.intersectTriangle(K,X,U,Q.side===0,Y);if(W===null)return null;gQ.copy(Y),gQ.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(gQ);if(q<$.near||q>$.far)return null;return{distance:q,point:gQ.clone(),object:J}}function pQ(J,Q,$,Z,K,X,U,Y,W,q){J.getVertexAttribute("position",Y,jQ),J.getVertexAttribute("position",W,vQ),J.getVertexAttribute("position",q,fQ);let N=fY(J,Q,$,Z,jQ,vQ,fQ,MX);if(N){let H=new w;if(W9.getBarycoord(MX,jQ,vQ,fQ,H),K)J.getVertexAttribute("uv",Y,yQ),J.getVertexAttribute("uv",W,hQ),J.getVertexAttribute("uv",q,bQ),N.uv=new r().addScaledVector(yQ,H.x).addScaledVector(hQ,H.y).addScaledVector(bQ,H.z);if(X)J.getVertexAttribute("uv1",Y,yQ),J.getVertexAttribute("uv1",W,hQ),J.getVertexAttribute("uv1",q,bQ),N.uv1=new r().addScaledVector(yQ,H.x).addScaledVector(hQ,H.y).addScaledVector(bQ,H.z);if(U){if(J.getVertexAttribute("normal",Y,OX),J.getVertexAttribute("normal",W,RX),J.getVertexAttribute("normal",q,BX),N.normal=new w().addScaledVector(OX,H.x).addScaledVector(RX,H.y).addScaledVector(BX,H.z),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let F={a:Y,b:W,c:q,normal:new w,materialIndex:0};W9.getNormal(jQ,vQ,fQ,F.normal),N.face=F,N.barycoord=H}return N}class q$ extends Y8{constructor(J=null,Q=1,$=1,Z,K,X,U,Y,W=1003,q=1003,N,H){super(null,X,U,Y,W,q,Z,K,N,H);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yJ extends K8{constructor(J,Q,$,Z=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var l7=new M6,PX=new M6,mQ=[],CX=new S9,yY=new M6,wJ=new q0,IJ=new s9;class N$ extends q0{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new yJ(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<$;Z++)this.setMatrixAt(Z,yY)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new S9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,l7),CX.copy(J.boundingBox).applyMatrix4(l7),this.boundingBox.union(CX)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new s9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,l7),IJ.copy(J.boundingSphere).applyMatrix4(l7),this.boundingSphere.union(IJ)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,K=$.length+1,X=J*K+1;for(let U=0;U<$.length;U++)$[U]=Z[X+U]}raycast(J,Q){let $=this.matrixWorld,Z=this.count;if(wJ.geometry=this.geometry,wJ.material=this.material,wJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(IJ.copy(this.boundingSphere),IJ.applyMatrix4($),J.ray.intersectsSphere(IJ)===!1)return;for(let K=0;K<Z;K++){this.getMatrixAt(K,l7),PX.multiplyMatrices($,l7),wJ.matrixWorld=PX,wJ.raycast(J,mQ);for(let X=0,U=mQ.length;X<U;X++){let Y=mQ[X];Y.instanceId=K,Y.object=this,Q.push(Y)}mQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new yJ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=$.length+1;if(this.morphTexture===null)this.morphTexture=new q$(new Float32Array(Z*this.count),Z,this.count,1028,1015);let K=this.morphTexture.source.data.data,X=0;for(let W=0;W<$.length;W++)X+=$[W];let U=this.geometry.morphTargetsRelative?1:1-X,Y=Z*J;return K[Y]=U,K.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var W7=new s9,hY=new r(0.5,0.5),uQ=new w;class q7{constructor(J=new v8,Q=new v8,$=new v8,Z=new v8,K=new v8,X=new v8){this.planes=[J,Q,$,Z,K,X]}set(J,Q,$,Z,K,X){let U=this.planes;return U[0].copy(J),U[1].copy(Q),U[2].copy($),U[3].copy(Z),U[4].copy(K),U[5].copy(X),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,X=K[0],U=K[1],Y=K[2],W=K[3],q=K[4],N=K[5],H=K[6],F=K[7],G=K[8],V=K[9],z=K[10],k=K[11],D=K[12],B=K[13],M=K[14],C=K[15];if(Z[0].setComponents(W-X,F-q,k-G,C-D).normalize(),Z[1].setComponents(W+X,F+q,k+G,C+D).normalize(),Z[2].setComponents(W+U,F+N,k+V,C+B).normalize(),Z[3].setComponents(W-U,F-N,k-V,C-B).normalize(),$)Z[4].setComponents(Y,H,z,M).normalize(),Z[5].setComponents(W-Y,F-H,k-z,C-M).normalize();else if(Z[4].setComponents(W-Y,F-H,k-z,C-M).normalize(),Q===2000)Z[5].setComponents(W+Y,F+H,k+z,C+M).normalize();else if(Q===2001)Z[5].setComponents(Y,H,z,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();W7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();W7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(W7)}intersectsSprite(J){W7.center.set(0,0,0);let Q=hY.distanceTo(J.center);return W7.radius=0.7071067811865476+Q,W7.applyMatrix4(J.matrixWorld),this.intersectsSphere(W7)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(uQ.x=Z.normal.x>0?J.max.x:J.min.x,uQ.y=Z.normal.y>0?J.max.y:J.min.y,uQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(uQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var wX=new M6;class F${constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(wX.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new q7;$[Z].setFromProjectionMatrix(wX,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new q7;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new F$().copy(this)}}class tJ extends H9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q6(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var IX=new M6,TZ=new z7,dQ=new s9,lQ=new w;class H$ extends U8{constructor(J=new d6,Q=new tJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,K=J.params.Points.threshold,X=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(dQ.copy($.boundingSphere),dQ.applyMatrix4(Z),dQ.radius+=K,J.ray.intersectsSphere(dQ)===!1)return;IX.copy(Z).invert(),TZ.copy(J.ray).applyMatrix4(IX);let U=K/Z.getMaxScaleOnAxis(),Y=U*U,W=$.index,N=$.attributes.position;if(W!==null){let H=Math.max(0,X.start),F=Math.min(W.count,X.start+X.count);for(let G=H,V=F;G<V;G++){let z=W.getX(G);lQ.fromBufferAttribute(N,z),_X(lQ,z,Y,Z,J,Q,this)}}else{let H=Math.max(0,X.start),F=Math.min(N.count,X.start+X.count);for(let G=H,V=F;G<V;G++)lQ.fromBufferAttribute(N,G),_X(lQ,G,Y,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let U=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=K}}}}}function _X(J,Q,$,Z,K,X,U){let Y=TZ.distanceSqToPoint(J);if(Y<$){let W=new w;TZ.closestPointToPoint(J,W),W.applyMatrix4(Z);let q=K.ray.origin.distanceTo(W);if(q<K.near||q>K.far)return;X.push({distance:q,distanceToRay:Math.sqrt(Y),point:W,index:Q,face:null,faceIndex:null,barycoord:null,object:U})}}class G$ extends Y8{constructor(J=[],Q=301,$,Z,K,X,U,Y,W,q){super(J,Q,$,Z,K,X,U,Y,W,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class i9 extends Y8{constructor(J,Q,$,Z,K,X,U,Y,W){super(J,Q,$,Z,K,X,U,Y,W);this.isCanvasTexture=!0,this.needsUpdate=!0}}class o9 extends Y8{constructor(J,Q,$=1014,Z,K,X,U=1003,Y=1003,W,q=1026,N=1){if(q!==1026&&q!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let H={width:J,height:Q,depth:N};super(H,Z,K,X,U,Y,q,$,W);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new nJ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class V$ extends o9{constructor(J,Q=1014,$=301,Z,K,X=1003,U=1003,Y,W=1026){let q={width:J,height:J,depth:1},N=[q,q,q,q,q,q];super(J,J,Q,$,Z,K,X,U,Y,W);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class D$ extends Y8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class r0 extends d6{constructor(J=1,Q=1,$=1,Z=1,K=1,X=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:X};let U=this;Z=Math.floor(Z),K=Math.floor(K),X=Math.floor(X);let Y=[],W=[],q=[],N=[],H=0,F=0;G("z","y","x",-1,-1,$,Q,J,X,K,0),G("z","y","x",1,-1,$,Q,-J,X,K,1),G("x","z","y",1,1,J,$,Q,Z,X,2),G("x","z","y",1,-1,J,$,-Q,Z,X,3),G("x","y","z",1,-1,J,Q,$,Z,K,4),G("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(Y),this.setAttribute("position",new R6(W,3)),this.setAttribute("normal",new R6(q,3)),this.setAttribute("uv",new R6(N,2));function G(V,z,k,D,B,M,C,_,A,E,R){let S=M/A,g=C/E,P=M/2,y=C/2,j=_/2,f=A+1,p=E+1,u=0,h=0,i=new w;for(let m=0;m<p;m++){let n=m*g-y;for(let F0=0;F0<f;F0++){let N0=F0*S-P;i[V]=N0*D,i[z]=n*B,i[k]=j,W.push(i.x,i.y,i.z),i[V]=0,i[z]=0,i[k]=_>0?1:-1,q.push(i.x,i.y,i.z),N.push(F0/A),N.push(1-m/E),u+=1}}for(let m=0;m<E;m++)for(let n=0;n<A;n++){let F0=H+n+f*m,N0=H+n+f*(m+1),s=H+(n+1)+f*(m+1),Q0=H+(n+1)+f*m;Y.push(F0,N0,Q0),Y.push(N0,s,Q0),h+=6}U.addGroup(F,h,R),F+=h,H+=u}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class eJ extends d6{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],X=[],U=[],Y=[],W=new w,q=new r;X.push(0,0,0),U.push(0,0,1),Y.push(0.5,0.5);for(let N=0,H=3;N<=Q;N++,H+=3){let F=$+N/Q*Z;W.x=J*Math.cos(F),W.y=J*Math.sin(F),X.push(W.x,W.y,W.z),U.push(0,0,1),q.x=(X[H]/J+1)/2,q.y=(X[H+1]/J+1)/2,Y.push(q.x,q.y)}for(let N=1;N<=Q;N++)K.push(N,N+1,0);this.setIndex(K),this.setAttribute("position",new R6(X,3)),this.setAttribute("normal",new R6(U,3)),this.setAttribute("uv",new R6(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new eJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class V6 extends d6{constructor(J=1,Q=1,$=1,Z=32,K=1,X=!1,U=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:X,thetaStart:U,thetaLength:Y};let W=this;Z=Math.floor(Z),K=Math.floor(K);let q=[],N=[],H=[],F=[],G=0,V=[],z=$/2,k=0;if(D(),X===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(q),this.setAttribute("position",new R6(N,3)),this.setAttribute("normal",new R6(H,3)),this.setAttribute("uv",new R6(F,2));function D(){let M=new w,C=new w,_=0,A=(Q-J)/$;for(let E=0;E<=K;E++){let R=[],S=E/K,g=S*(Q-J)+J;for(let P=0;P<=Z;P++){let y=P/Z,j=y*Y+U,f=Math.sin(j),p=Math.cos(j);C.x=g*f,C.y=-S*$+z,C.z=g*p,N.push(C.x,C.y,C.z),M.set(f,A,p).normalize(),H.push(M.x,M.y,M.z),F.push(y,1-S),R.push(G++)}V.push(R)}for(let E=0;E<Z;E++)for(let R=0;R<K;R++){let S=V[R][E],g=V[R+1][E],P=V[R+1][E+1],y=V[R][E+1];if(J>0||R!==0)q.push(S,g,y),_+=3;if(Q>0||R!==K-1)q.push(g,P,y),_+=3}W.addGroup(k,_,0),k+=_}function B(M){let C=G,_=new r,A=new w,E=0,R=M===!0?J:Q,S=M===!0?1:-1;for(let P=1;P<=Z;P++)N.push(0,z*S,0),H.push(0,S,0),F.push(0.5,0.5),G++;let g=G;for(let P=0;P<=Z;P++){let j=P/Z*Y+U,f=Math.cos(j),p=Math.sin(j);A.x=R*p,A.y=z*S,A.z=R*f,N.push(A.x,A.y,A.z),H.push(0,S,0),_.x=f*0.5+0.5,_.y=p*0.5*S+0.5,F.push(_.x,_.y),G++}for(let P=0;P<Z;P++){let y=C+P,j=g+P;if(M===!0)q.push(j,j+1,y);else q.push(j+1,j,y);E+=3}W.addGroup(k,E,M===!0?1:2),k+=E}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new V6(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class n6 extends V6{constructor(J=1,Q=1,$=32,Z=1,K=!1,X=0,U=Math.PI*2){super(0,J,Q,$,Z,K,X,U);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:X,thetaLength:U}}static fromJSON(J){return new n6(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class JQ extends d6{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],X=[];if(U(Z),W($),q(),this.setAttribute("position",new R6(K,3)),this.setAttribute("normal",new R6(K.slice(),3)),this.setAttribute("uv",new R6(X,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function U(D){let B=new w,M=new w,C=new w;for(let _=0;_<Q.length;_+=3)F(Q[_+0],B),F(Q[_+1],M),F(Q[_+2],C),Y(B,M,C,D)}function Y(D,B,M,C){let _=C+1,A=[];for(let E=0;E<=_;E++){A[E]=[];let R=D.clone().lerp(M,E/_),S=B.clone().lerp(M,E/_),g=_-E;for(let P=0;P<=g;P++)if(P===0&&E===_)A[E][P]=R;else A[E][P]=R.clone().lerp(S,P/g)}for(let E=0;E<_;E++)for(let R=0;R<2*(_-E)-1;R++){let S=Math.floor(R/2);if(R%2===0)H(A[E][S+1]),H(A[E+1][S]),H(A[E][S]);else H(A[E][S+1]),H(A[E+1][S+1]),H(A[E+1][S])}}function W(D){let B=new w;for(let M=0;M<K.length;M+=3)B.x=K[M+0],B.y=K[M+1],B.z=K[M+2],B.normalize().multiplyScalar(D),K[M+0]=B.x,K[M+1]=B.y,K[M+2]=B.z}function q(){let D=new w;for(let B=0;B<K.length;B+=3){D.x=K[B+0],D.y=K[B+1],D.z=K[B+2];let M=z(D)/2/Math.PI+0.5,C=k(D)/Math.PI+0.5;X.push(M,1-C)}G(),N()}function N(){for(let D=0;D<X.length;D+=6){let B=X[D+0],M=X[D+2],C=X[D+4],_=Math.max(B,M,C),A=Math.min(B,M,C);if(_>0.9&&A<0.1){if(B<0.2)X[D+0]+=1;if(M<0.2)X[D+2]+=1;if(C<0.2)X[D+4]+=1}}}function H(D){K.push(D.x,D.y,D.z)}function F(D,B){let M=D*3;B.x=J[M+0],B.y=J[M+1],B.z=J[M+2]}function G(){let D=new w,B=new w,M=new w,C=new w,_=new r,A=new r,E=new r;for(let R=0,S=0;R<K.length;R+=9,S+=6){D.set(K[R+0],K[R+1],K[R+2]),B.set(K[R+3],K[R+4],K[R+5]),M.set(K[R+6],K[R+7],K[R+8]),_.set(X[S+0],X[S+1]),A.set(X[S+2],X[S+3]),E.set(X[S+4],X[S+5]),C.copy(D).add(B).add(M).divideScalar(3);let g=z(C);V(_,S+0,D,g),V(A,S+2,B,g),V(E,S+4,M,g)}}function V(D,B,M,C){if(C<0&&D.x===1)X[B]=D.x-1;if(M.x===0&&M.z===0)X[B]=C/2/Math.PI+0.5}function z(D){return Math.atan2(D.z,-D.x)}function k(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new JQ(J.vertices,J.indices,J.radius,J.detail)}}class g8{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){i0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let X=1;X<=J;X++)$=this.getPoint(X/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,K=$.length,X;if(Q)X=Q;else X=J*$[K-1];let U=0,Y=K-1,W;while(U<=Y)if(Z=Math.floor(U+(Y-U)/2),W=$[Z]-X,W<0)U=Z+1;else if(W>0)Y=Z-1;else{Y=Z;break}if(Z=Y,$[Z]===X)return Z/(K-1);let q=$[Z],H=$[Z+1]-q,F=(X-q)/H;return(Z+F)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let X=this.getPoint(Z),U=this.getPoint(K),Y=Q||(X.isVector2?new r:new w);return Y.copy(U).sub(X).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new w,Z=[],K=[],X=[],U=new w,Y=new M6;for(let F=0;F<=J;F++){let G=F/J;Z[F]=this.getTangentAt(G,new w)}K[0]=new w,X[0]=new w;let W=Number.MAX_VALUE,q=Math.abs(Z[0].x),N=Math.abs(Z[0].y),H=Math.abs(Z[0].z);if(q<=W)W=q,$.set(1,0,0);if(N<=W)W=N,$.set(0,1,0);if(H<=W)$.set(0,0,1);U.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],U),X[0].crossVectors(Z[0],K[0]);for(let F=1;F<=J;F++){if(K[F]=K[F-1].clone(),X[F]=X[F-1].clone(),U.crossVectors(Z[F-1],Z[F]),U.length()>Number.EPSILON){U.normalize();let G=Math.acos(X6(Z[F-1].dot(Z[F]),-1,1));K[F].applyMatrix4(Y.makeRotationAxis(U,G))}X[F].crossVectors(Z[F],K[F])}if(Q===!0){let F=Math.acos(X6(K[0].dot(K[J]),-1,1));if(F/=J,Z[0].dot(U.crossVectors(K[0],K[J]))>0)F=-F;for(let G=1;G<=J;G++)K[G].applyMatrix4(Y.makeRotationAxis(Z[G],F*G)),X[G].crossVectors(Z[G],K[G])}return{tangents:Z,normals:K,binormals:X}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class QQ extends g8{constructor(J=0,Q=0,$=1,Z=1,K=0,X=Math.PI*2,U=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=X,this.aClockwise=U,this.aRotation=Y}getPoint(J,Q=new r){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,X=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(X)K=0;else K=Z;if(this.aClockwise===!0&&!X)if(K===Z)K=-Z;else K=K-Z;let U=this.aStartAngle+J*K,Y=this.aX+this.xRadius*Math.cos(U),W=this.aY+this.yRadius*Math.sin(U);if(this.aRotation!==0){let q=Math.cos(this.aRotation),N=Math.sin(this.aRotation),H=Y-this.aX,F=W-this.aY;Y=H*q-F*N+this.aX,W=H*N+F*q+this.aY}return $.set(Y,W)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class uK extends QQ{constructor(J,Q,$,Z,K,X){super(J,Q,$,$,Z,K,X);this.isArcCurve=!0,this.type="ArcCurve"}}function dK(){let J=0,Q=0,$=0,Z=0;function K(X,U,Y,W){J=X,Q=Y,$=-3*X+3*U-2*Y-W,Z=2*X-2*U+Y+W}return{initCatmullRom:function(X,U,Y,W,q){K(U,Y,q*(Y-X),q*(W-U))},initNonuniformCatmullRom:function(X,U,Y,W,q,N,H){let F=(U-X)/q-(Y-X)/(q+N)+(Y-U)/N,G=(Y-U)/N-(W-U)/(N+H)+(W-Y)/H;F*=N,G*=N,K(U,Y,F,G)},calc:function(X){let U=X*X,Y=U*X;return J+Q*X+$*U+Z*Y}}}var AX=new w,TX=new w,wZ=new dK,IZ=new dK,_Z=new dK;class lK extends g8{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new w){let $=Q,Z=this.points,K=Z.length,X=(K-(this.closed?0:1))*J,U=Math.floor(X),Y=X-U;if(this.closed)U+=U>0?0:(Math.floor(Math.abs(U)/K)+1)*K;else if(Y===0&&U===K-1)U=K-2,Y=1;let W,q;if(this.closed||U>0)W=Z[(U-1)%K];else TX.subVectors(Z[0],Z[1]).add(Z[0]),W=TX;let N=Z[U%K],H=Z[(U+1)%K];if(this.closed||U+2<K)q=Z[(U+2)%K];else AX.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),q=AX;if(this.curveType==="centripetal"||this.curveType==="chordal"){let F=this.curveType==="chordal"?0.5:0.25,G=Math.pow(W.distanceToSquared(N),F),V=Math.pow(N.distanceToSquared(H),F),z=Math.pow(H.distanceToSquared(q),F);if(V<0.0001)V=1;if(G<0.0001)G=V;if(z<0.0001)z=V;wZ.initNonuniformCatmullRom(W.x,N.x,H.x,q.x,G,V,z),IZ.initNonuniformCatmullRom(W.y,N.y,H.y,q.y,G,V,z),_Z.initNonuniformCatmullRom(W.z,N.z,H.z,q.z,G,V,z)}else if(this.curveType==="catmullrom")wZ.initCatmullRom(W.x,N.x,H.x,q.x,this.tension),IZ.initCatmullRom(W.y,N.y,H.y,q.y,this.tension),_Z.initCatmullRom(W.z,N.z,H.z,q.z,this.tension);return $.set(wZ.calc(Y),IZ.calc(Y),_Z.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new w().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function SX(J,Q,$,Z,K){let X=(Z-Q)*0.5,U=(K-$)*0.5,Y=J*J,W=J*Y;return(2*$-2*Z+X+U)*W+(-3*$+3*Z-2*X-U)*Y+X*J+$}function bY(J,Q){let $=1-J;return $*$*Q}function xY(J,Q){return 2*(1-J)*J*Q}function gY(J,Q){return J*J*Q}function SJ(J,Q,$,Z){return bY(J,Q)+xY(J,$)+gY(J,Z)}function pY(J,Q){let $=1-J;return $*$*$*Q}function mY(J,Q){let $=1-J;return 3*$*$*J*Q}function uY(J,Q){return 3*(1-J)*J*J*Q}function dY(J,Q){return J*J*J*Q}function jJ(J,Q,$,Z,K){return pY(J,Q)+mY(J,$)+uY(J,Z)+dY(J,K)}class k$ extends g8{constructor(J=new r,Q=new r,$=new r,Z=new r){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new r){let $=Q,Z=this.v0,K=this.v1,X=this.v2,U=this.v3;return $.set(jJ(J,Z.x,K.x,X.x,U.x),jJ(J,Z.y,K.y,X.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class cK extends g8{constructor(J=new w,Q=new w,$=new w,Z=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,X=this.v2,U=this.v3;return $.set(jJ(J,Z.x,K.x,X.x,U.x),jJ(J,Z.y,K.y,X.y,U.y),jJ(J,Z.z,K.z,X.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class E$ extends g8{constructor(J=new r,Q=new r){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new r){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new r){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class nK extends g8{constructor(J=new w,Q=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new w){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new w){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class z$ extends g8{constructor(J=new r,Q=new r,$=new r){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new r){let $=Q,Z=this.v0,K=this.v1,X=this.v2;return $.set(SJ(J,Z.x,K.x,X.x),SJ(J,Z.y,K.y,X.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class sK extends g8{constructor(J=new w,Q=new w,$=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,X=this.v2;return $.set(SJ(J,Z.x,K.x,X.x),SJ(J,Z.y,K.y,X.y),SJ(J,Z.z,K.z,X.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class L$ extends g8{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new r){let $=Q,Z=this.points,K=(Z.length-1)*J,X=Math.floor(K),U=K-X,Y=Z[X===0?X:X-1],W=Z[X],q=Z[X>Z.length-2?Z.length-1:X+1],N=Z[X>Z.length-3?Z.length-1:X+2];return $.set(SX(U,Y.x,W.x,q.x,N.x),SX(U,Y.y,W.y,q.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new r().fromArray(Z))}return this}}var SZ=Object.freeze({__proto__:null,ArcCurve:uK,CatmullRomCurve3:lK,CubicBezierCurve:k$,CubicBezierCurve3:cK,EllipseCurve:QQ,LineCurve:E$,LineCurve3:nK,QuadraticBezierCurve:z$,QuadraticBezierCurve3:sK,SplineCurve:L$});class iK extends g8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new SZ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let X=Z[K]-$,U=this.curves[K],Y=U.getLength(),W=Y===0?0:1-X/Y;return U.getPointAt(W,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let X=K[Z],U=X.isEllipseCurve?J*2:X.isLineCurve||X.isLineCurve3?1:X.isSplineCurve?J*X.points.length:J,Y=X.getPoints(U);for(let W=0;W<Y.length;W++){let q=Y[W];if($&&$.equals(q))continue;Q.push(q),$=q}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new SZ[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class t7 extends iK{constructor(J){super();if(this.type="Path",this.currentPoint=new r,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new E$(this.currentPoint.clone(),new r(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new z$(this.currentPoint.clone(),new r(J,Q),new r($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,X){let U=new k$(this.currentPoint.clone(),new r(J,Q),new r($,Z),new r(K,X));return this.curves.push(U),this.currentPoint.set(K,X),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new L$(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,X){let U=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+U,Q+Y,$,Z,K,X),this}absarc(J,Q,$,Z,K,X){return this.absellipse(J,Q,$,$,Z,K,X),this}ellipse(J,Q,$,Z,K,X,U,Y){let W=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+W,Q+q,$,Z,K,X,U,Y),this}absellipse(J,Q,$,Z,K,X,U,Y){let W=new QQ(J,Q,$,Z,K,X,U,Y);if(this.curves.length>0){let N=W.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(W);let q=W.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class a9 extends t7{constructor(J){super(J);this.uuid=T9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new t7().fromJSON(Z))}return this}}function lY(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,X=cU(J,0,K,$,!0),U=[];if(!X||X.next===X.prev)return U;let Y,W,q;if(Z)X=oY(J,Q,X,$);if(J.length>80*$){Y=J[0],W=J[1];let N=Y,H=W;for(let F=$;F<K;F+=$){let G=J[F],V=J[F+1];if(G<Y)Y=G;if(V<W)W=V;if(G>N)N=G;if(V>H)H=V}q=Math.max(N-Y,H-W),q=q!==0?32767/q:0}return hJ(X,U,$,Y,W,q,0),U}function cU(J,Q,$,Z,K){let X;if(K===Uq(J,Q,$,Z)>0)for(let U=Q;U<$;U+=Z)X=jX(U/Z|0,J[U],J[U+1],X);else for(let U=$-Z;U>=Q;U-=Z)X=jX(U/Z|0,J[U],J[U+1],X);if(X&&e7(X,X.next))xJ(X),X=X.next;return X}function N7(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(e7($,$.next)||g6($.prev,$,$.next)===0)){if(xJ($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function hJ(J,Q,$,Z,K,X,U){if(!J)return;if(!U&&X)Jq(J,Z,K,X);let Y=J;while(J.prev!==J.next){let{prev:W,next:q}=J;if(X?nY(J,Z,K,X):cY(J)){Q.push(W.i,J.i,q.i),xJ(J),J=q.next,Y=q.next;continue}if(J=q,J===Y){if(!U)hJ(N7(J),Q,$,Z,K,X,1);else if(U===1)J=sY(N7(J),Q),hJ(J,Q,$,Z,K,X,2);else if(U===2)iY(J,Q,$,Z,K,X);break}}}function cY(J){let Q=J.prev,$=J,Z=J.next;if(g6(Q,$,Z)>=0)return!1;let K=Q.x,X=$.x,U=Z.x,Y=Q.y,W=$.y,q=Z.y,N=Math.min(K,X,U),H=Math.min(Y,W,q),F=Math.max(K,X,U),G=Math.max(Y,W,q),V=Z.next;while(V!==Q){if(V.x>=N&&V.x<=F&&V.y>=H&&V.y<=G&&_J(K,Y,X,W,U,q,V.x,V.y)&&g6(V.prev,V,V.next)>=0)return!1;V=V.next}return!0}function nY(J,Q,$,Z){let K=J.prev,X=J,U=J.next;if(g6(K,X,U)>=0)return!1;let Y=K.x,W=X.x,q=U.x,N=K.y,H=X.y,F=U.y,G=Math.min(Y,W,q),V=Math.min(N,H,F),z=Math.max(Y,W,q),k=Math.max(N,H,F),D=jZ(G,V,Q,$,Z),B=jZ(z,k,Q,$,Z),M=J.prevZ,C=J.nextZ;while(M&&M.z>=D&&C&&C.z<=B){if(M.x>=G&&M.x<=z&&M.y>=V&&M.y<=k&&M!==K&&M!==U&&_J(Y,N,W,H,q,F,M.x,M.y)&&g6(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,C.x>=G&&C.x<=z&&C.y>=V&&C.y<=k&&C!==K&&C!==U&&_J(Y,N,W,H,q,F,C.x,C.y)&&g6(C.prev,C,C.next)>=0)return!1;C=C.nextZ}while(M&&M.z>=D){if(M.x>=G&&M.x<=z&&M.y>=V&&M.y<=k&&M!==K&&M!==U&&_J(Y,N,W,H,q,F,M.x,M.y)&&g6(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(C&&C.z<=B){if(C.x>=G&&C.x<=z&&C.y>=V&&C.y<=k&&C!==K&&C!==U&&_J(Y,N,W,H,q,F,C.x,C.y)&&g6(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function sY(J,Q){let $=J;do{let Z=$.prev,K=$.next.next;if(!e7(Z,K)&&sU(Z,$,$.next,K)&&bJ(Z,K)&&bJ(K,Z))Q.push(Z.i,$.i,K.i),xJ($),xJ($.next),$=J=K;$=$.next}while($!==J);return N7($)}function iY(J,Q,$,Z,K,X){let U=J;do{let Y=U.next.next;while(Y!==U.prev){if(U.i!==Y.i&&Zq(U,Y)){let W=iU(U,Y);U=N7(U,U.next),W=N7(W,W.next),hJ(U,Q,$,Z,K,X,0),hJ(W,Q,$,Z,K,X,0);return}Y=Y.next}U=U.next}while(U!==J)}function oY(J,Q,$,Z){let K=[];for(let X=0,U=Q.length;X<U;X++){let Y=Q[X]*Z,W=X<U-1?Q[X+1]*Z:J.length,q=cU(J,Y,W,Z,!1);if(q===q.next)q.steiner=!0;K.push($q(q))}K.sort(aY);for(let X=0;X<K.length;X++)$=rY(K[X],$);return $}function aY(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-K}}return $}function rY(J,Q){let $=tY(J,Q);if(!$)return Q;let Z=iU($,J);return N7(Z,Z.next),N7($,$.next)}function tY(J,Q){let $=Q,Z=J.x,K=J.y,X=-1/0,U;if(e7(J,$))return $;do{if(e7(J,$.next))return $.next;else if(K<=$.y&&K>=$.next.y&&$.next.y!==$.y){let H=$.x+(K-$.y)*($.next.x-$.x)/($.next.y-$.y);if(H<=Z&&H>X){if(X=H,U=$.x<$.next.x?$:$.next,H===Z)return U}}$=$.next}while($!==Q);if(!U)return null;let Y=U,W=U.x,q=U.y,N=1/0;$=U;do{if(Z>=$.x&&$.x>=W&&Z!==$.x&&nU(K<q?Z:X,K,W,q,K<q?X:Z,K,$.x,$.y)){let H=Math.abs(K-$.y)/(Z-$.x);if(bJ($,J)&&(H<N||H===N&&($.x>U.x||$.x===U.x&&eY(U,$))))U=$,N=H}$=$.next}while($!==Y);return U}function eY(J,Q){return g6(J.prev,J,Q.prev)<0&&g6(Q.next,J,J.next)<0}function Jq(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=jZ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,Qq(K)}function Qq(J){let Q,$=1;do{let Z=J,K;J=null;let X=null;Q=0;while(Z){Q++;let U=Z,Y=0;for(let q=0;q<$;q++)if(Y++,U=U.nextZ,!U)break;let W=$;while(Y>0||W>0&&U){if(Y!==0&&(W===0||!U||Z.z<=U.z))K=Z,Z=Z.nextZ,Y--;else K=U,U=U.nextZ,W--;if(X)X.nextZ=K;else J=K;K.prevZ=X,X=K}Z=U}X.nextZ=null,$*=2}while(Q>1);return J}function jZ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function $q(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function nU(J,Q,$,Z,K,X,U,Y){return(K-U)*(Q-Y)>=(J-U)*(X-Y)&&(J-U)*(Z-Y)>=($-U)*(Q-Y)&&($-U)*(X-Y)>=(K-U)*(Z-Y)}function _J(J,Q,$,Z,K,X,U,Y){return!(J===U&&Q===Y)&&nU(J,Q,$,Z,K,X,U,Y)}function Zq(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!Kq(J,Q)&&(bJ(J,Q)&&bJ(Q,J)&&Xq(J,Q)&&(g6(J.prev,J,Q.prev)||g6(J,Q.prev,Q))||e7(J,Q)&&g6(J.prev,J,J.next)>0&&g6(Q.prev,Q,Q.next)>0)}function g6(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function e7(J,Q){return J.x===Q.x&&J.y===Q.y}function sU(J,Q,$,Z){let K=nQ(g6(J,Q,$)),X=nQ(g6(J,Q,Z)),U=nQ(g6($,Z,J)),Y=nQ(g6($,Z,Q));if(K!==X&&U!==Y)return!0;if(K===0&&cQ(J,$,Q))return!0;if(X===0&&cQ(J,Z,Q))return!0;if(U===0&&cQ($,J,Z))return!0;if(Y===0&&cQ($,Q,Z))return!0;return!1}function cQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function nQ(J){return J>0?1:J<0?-1:0}function Kq(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&sU($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function bJ(J,Q){return g6(J.prev,J,J.next)<0?g6(J,Q,J.next)>=0&&g6(J,J.prev,Q)>=0:g6(J,Q,J.prev)<0||g6(J,J.next,Q)<0}function Xq(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,X=(J.y+Q.y)/2;do{if($.y>X!==$.next.y>X&&$.next.y!==$.y&&K<($.next.x-$.x)*(X-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function iU(J,Q){let $=vZ(J.i,J.x,J.y),Z=vZ(Q.i,Q.x,Q.y),K=J.next,X=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,X.next=Z,Z.prev=X,Z}function jX(J,Q,$,Z){let K=vZ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function xJ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function vZ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uq(J,Q,$,Z){let K=0;for(let X=Q,U=$-Z;X<$;X+=Z)K+=(J[U]-J[X])*(J[X+1]+J[U+1]),U=X;return K}class oU{static triangulate(J,Q,$=2){return lY(J,Q,$)}}class Y7{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return Y7.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];vX(J),fX($,J);let X=J.length;Q.forEach(vX);for(let Y=0;Y<Q.length;Y++)Z.push(X),X+=Q[Y].length,fX($,Q[Y]);let U=oU.triangulate($,Z);for(let Y=0;Y<U.length;Y+=3)K.push(U.slice(Y,Y+3));return K}}function vX(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function fX(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class r9 extends d6{constructor(J=new a9([new r(0.5,0.5),new r(-0.5,0.5),new r(-0.5,-0.5),new r(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let U=0,Y=J.length;U<Y;U++){let W=J[U];X(W)}this.setAttribute("position",new R6(Z,3)),this.setAttribute("uv",new R6(K,2)),this.computeVertexNormals();function X(U){let Y=[],W=Q.curveSegments!==void 0?Q.curveSegments:12,q=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,H=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,F=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,G=Q.bevelSize!==void 0?Q.bevelSize:F-0.1,V=Q.bevelOffset!==void 0?Q.bevelOffset:0,z=Q.bevelSegments!==void 0?Q.bevelSegments:3,k=Q.extrudePath,D=Q.UVGenerator!==void 0?Q.UVGenerator:Wq,B,M=!1,C,_,A,E;if(k){B=k.getSpacedPoints(q),M=!0,H=!1;let K0=k.isCatmullRomCurve3?k.closed:!1;C=k.computeFrenetFrames(q,K0),_=new w,A=new w,E=new w}if(!H)z=0,F=0,G=0,V=0;let R=U.extractPoints(W),S=R.shape,g=R.holes;if(!Y7.isClockWise(S))S=S.reverse();for(let K0=0,G0=g.length;K0<G0;K0++){let D0=g[K0];if(Y7.isClockWise(D0))g[K0]=D0.reverse()}function y(K0){let T0=K0[0];for(let S0=1;S0<=K0.length;S0++){let u0=S0%K0.length,p0=K0[u0],H6=p0.x-T0.x,N6=p0.y-T0.y,C6=H6*H6+N6*N6,x=Math.max(Math.abs(p0.x),Math.abs(p0.y),Math.abs(T0.x),Math.abs(T0.y)),r6=0.000000000000000000010000000000000001*x*x;if(C6<=r6){K0.splice(u0,1),S0--;continue}T0=p0}}y(S),g.forEach(y);let j=g.length,f=S;for(let K0=0;K0<j;K0++){let G0=g[K0];S=S.concat(G0)}function p(K0,G0,D0){if(!G0)n0("ExtrudeGeometry: vec does not exist");return K0.clone().addScaledVector(G0,D0)}let u=S.length;function h(K0,G0,D0){let T0,S0,u0,p0=K0.x-G0.x,H6=K0.y-G0.y,N6=D0.x-K0.x,C6=D0.y-K0.y,x=p0*p0+H6*H6,r6=p0*C6-H6*N6;if(Math.abs(r6)>Number.EPSILON){let K6=Math.sqrt(x),c6=Math.sqrt(N6*N6+C6*C6),z0=G0.x-H6/K6,T6=G0.y+p0/K6,o0=D0.x-C6/c6,J6=D0.y+N6/c6,t6=((o0-z0)*C6-(J6-T6)*N6)/(p0*C6-H6*N6);T0=z0+p0*t6-K0.x,S0=T6+H6*t6-K0.y;let I=T0*T0+S0*S0;if(I<=2)return new r(T0,S0);else u0=Math.sqrt(I/2)}else{let K6=!1;if(p0>Number.EPSILON){if(N6>Number.EPSILON)K6=!0}else if(p0<-Number.EPSILON){if(N6<-Number.EPSILON)K6=!0}else if(Math.sign(H6)===Math.sign(C6))K6=!0;if(K6)T0=-H6,S0=p0,u0=Math.sqrt(x);else T0=p0,S0=H6,u0=Math.sqrt(x/2)}return new r(T0/u0,S0/u0)}let i=[];for(let K0=0,G0=f.length,D0=G0-1,T0=K0+1;K0<G0;K0++,D0++,T0++){if(D0===G0)D0=0;if(T0===G0)T0=0;i[K0]=h(f[K0],f[D0],f[T0])}let m=[],n,F0=i.concat();for(let K0=0,G0=j;K0<G0;K0++){let D0=g[K0];n=[];for(let T0=0,S0=D0.length,u0=S0-1,p0=T0+1;T0<S0;T0++,u0++,p0++){if(u0===S0)u0=0;if(p0===S0)p0=0;n[T0]=h(D0[T0],D0[u0],D0[p0])}m.push(n),F0=F0.concat(n)}let N0;if(z===0)N0=Y7.triangulateShape(f,g);else{let K0=[],G0=[];for(let D0=0;D0<z;D0++){let T0=D0/z,S0=F*Math.cos(T0*Math.PI/2),u0=G*Math.sin(T0*Math.PI/2)+V;for(let p0=0,H6=f.length;p0<H6;p0++){let N6=p(f[p0],i[p0],u0);if(A0(N6.x,N6.y,-S0),T0===0)K0.push(N6)}for(let p0=0,H6=j;p0<H6;p0++){let N6=g[p0];n=m[p0];let C6=[];for(let x=0,r6=N6.length;x<r6;x++){let K6=p(N6[x],n[x],u0);if(A0(K6.x,K6.y,-S0),T0===0)C6.push(K6)}if(T0===0)G0.push(C6)}}N0=Y7.triangulateShape(K0,G0)}let s=N0.length,Q0=G+V;for(let K0=0;K0<u;K0++){let G0=H?p(S[K0],F0[K0],Q0):S[K0];if(!M)A0(G0.x,G0.y,0);else A.copy(C.normals[0]).multiplyScalar(G0.x),_.copy(C.binormals[0]).multiplyScalar(G0.y),E.copy(B[0]).add(A).add(_),A0(E.x,E.y,E.z)}for(let K0=1;K0<=q;K0++)for(let G0=0;G0<u;G0++){let D0=H?p(S[G0],F0[G0],Q0):S[G0];if(!M)A0(D0.x,D0.y,N/q*K0);else A.copy(C.normals[K0]).multiplyScalar(D0.x),_.copy(C.binormals[K0]).multiplyScalar(D0.y),E.copy(B[K0]).add(A).add(_),A0(E.x,E.y,E.z)}for(let K0=z-1;K0>=0;K0--){let G0=K0/z,D0=F*Math.cos(G0*Math.PI/2),T0=G*Math.sin(G0*Math.PI/2)+V;for(let S0=0,u0=f.length;S0<u0;S0++){let p0=p(f[S0],i[S0],T0);A0(p0.x,p0.y,N+D0)}for(let S0=0,u0=g.length;S0<u0;S0++){let p0=g[S0];n=m[S0];for(let H6=0,N6=p0.length;H6<N6;H6++){let C6=p(p0[H6],n[H6],T0);if(!M)A0(C6.x,C6.y,N+D0);else A0(C6.x,C6.y+B[q-1].y,B[q-1].x+D0)}}}w0(),f0();function w0(){let K0=Z.length/3;if(H){let G0=0,D0=u*G0;for(let T0=0;T0<s;T0++){let S0=N0[T0];B6(S0[2]+D0,S0[1]+D0,S0[0]+D0)}G0=q+z*2,D0=u*G0;for(let T0=0;T0<s;T0++){let S0=N0[T0];B6(S0[0]+D0,S0[1]+D0,S0[2]+D0)}}else{for(let G0=0;G0<s;G0++){let D0=N0[G0];B6(D0[2],D0[1],D0[0])}for(let G0=0;G0<s;G0++){let D0=N0[G0];B6(D0[0]+u*q,D0[1]+u*q,D0[2]+u*q)}}$.addGroup(K0,Z.length/3-K0,0)}function f0(){let K0=Z.length/3,G0=0;m0(f,G0),G0+=f.length;for(let D0=0,T0=g.length;D0<T0;D0++){let S0=g[D0];m0(S0,G0),G0+=S0.length}$.addGroup(K0,Z.length/3-K0,1)}function m0(K0,G0){let D0=K0.length;while(--D0>=0){let T0=D0,S0=D0-1;if(S0<0)S0=K0.length-1;for(let u0=0,p0=q+z*2;u0<p0;u0++){let H6=u*u0,N6=u*(u0+1),C6=G0+T0+H6,x=G0+S0+H6,r6=G0+S0+N6,K6=G0+T0+N6;W6(C6,x,r6,K6)}}}function A0(K0,G0,D0){Y.push(K0),Y.push(G0),Y.push(D0)}function B6(K0,G0,D0){s0(K0),s0(G0),s0(D0);let T0=Z.length/3,S0=D.generateTopUV($,Z,T0-3,T0-2,T0-1);O6(S0[0]),O6(S0[1]),O6(S0[2])}function W6(K0,G0,D0,T0){s0(K0),s0(G0),s0(T0),s0(G0),s0(D0),s0(T0);let S0=Z.length/3,u0=D.generateSideWallUV($,Z,S0-6,S0-3,S0-2,S0-1);O6(u0[0]),O6(u0[1]),O6(u0[3]),O6(u0[1]),O6(u0[2]),O6(u0[3])}function s0(K0){Z.push(Y[K0*3+0]),Z.push(Y[K0*3+1]),Z.push(Y[K0*3+2])}function O6(K0){K.push(K0.x),K.push(K0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return Yq(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,X=J.shapes.length;K<X;K++){let U=Q[J.shapes[K]];$.push(U)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new SZ[Z.type]().fromJSON(Z);return new r9($,J.options)}}var Wq={generateTopUV:function(J,Q,$,Z,K){let X=Q[$*3],U=Q[$*3+1],Y=Q[Z*3],W=Q[Z*3+1],q=Q[K*3],N=Q[K*3+1];return[new r(X,U),new r(Y,W),new r(q,N)]},generateSideWallUV:function(J,Q,$,Z,K,X){let U=Q[$*3],Y=Q[$*3+1],W=Q[$*3+2],q=Q[Z*3],N=Q[Z*3+1],H=Q[Z*3+2],F=Q[K*3],G=Q[K*3+1],V=Q[K*3+2],z=Q[X*3],k=Q[X*3+1],D=Q[X*3+2];if(Math.abs(Y-N)<Math.abs(U-q))return[new r(U,1-W),new r(q,1-H),new r(F,1-V),new r(z,1-D)];else return[new r(Y,1-W),new r(N,1-H),new r(G,1-V),new r(k,1-D)]}};function Yq(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let X=J[Z];$.shapes.push(X.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class e8 extends JQ{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,K,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new e8(J.radius,J.detail)}}class XJ extends d6{constructor(J=[new r(0,-0.5),new r(0.5,0),new r(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=X6(Z,0,Math.PI*2);let K=[],X=[],U=[],Y=[],W=[],q=1/Q,N=new w,H=new r,F=new w,G=new w,V=new w,z=0,k=0;for(let D=0;D<=J.length-1;D++)switch(D){case 0:z=J[D+1].x-J[D].x,k=J[D+1].y-J[D].y,F.x=k*1,F.y=-z,F.z=k*0,V.copy(F),F.normalize(),Y.push(F.x,F.y,F.z);break;case J.length-1:V.normalize(),Y.push(V.x,V.y,V.z);break;default:z=J[D+1].x-J[D].x,k=J[D+1].y-J[D].y,F.x=k*1,F.y=-z,F.z=k*0,G.copy(F),F.x+=V.x,F.y+=V.y,F.z+=V.z,F.normalize(),Y.push(F.x,F.y,F.z),V.copy(G)}for(let D=0;D<=Q;D++){let B=$+D*q*Z,M=Math.sin(B),C=Math.cos(B);for(let _=0;_<=J.length-1;_++){N.x=J[_].x*M,N.y=J[_].y,N.z=J[_].x*C,X.push(N.x,N.y,N.z),H.x=D/Q,H.y=_/(J.length-1),U.push(H.x,H.y);let A=Y[3*_+0]*M,E=Y[3*_+1],R=Y[3*_+0]*C;W.push(A,E,R)}}for(let D=0;D<Q;D++)for(let B=0;B<J.length-1;B++){let M=B+D*J.length,C=M,_=M+J.length,A=M+J.length+1,E=M+1;K.push(C,_,E),K.push(A,E,_)}this.setIndex(K),this.setAttribute("position",new R6(X,3)),this.setAttribute("uv",new R6(U,2)),this.setAttribute("normal",new R6(W,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new XJ(J.points,J.segments,J.phiStart,J.phiLength)}}class L7 extends JQ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new L7(J.radius,J.detail)}}class J9 extends d6{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,X=Q/2,U=Math.floor($),Y=Math.floor(Z),W=U+1,q=Y+1,N=J/U,H=Q/Y,F=[],G=[],V=[],z=[];for(let k=0;k<q;k++){let D=k*H-X;for(let B=0;B<W;B++){let M=B*N-K;G.push(M,-D,0),V.push(0,0,1),z.push(B/U),z.push(1-k/Y)}}for(let k=0;k<Y;k++)for(let D=0;D<U;D++){let B=D+W*k,M=D+W*(k+1),C=D+1+W*(k+1),_=D+1+W*k;F.push(B,M,_),F.push(M,C,_)}this.setIndex(F),this.setAttribute("position",new R6(G,3)),this.setAttribute("normal",new R6(V,3)),this.setAttribute("uv",new R6(z,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new J9(J.width,J.height,J.widthSegments,J.heightSegments)}}class O7 extends d6{constructor(J=0.5,Q=1,$=32,Z=1,K=0,X=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:X},$=Math.max(3,$),Z=Math.max(1,Z);let U=[],Y=[],W=[],q=[],N=J,H=(Q-J)/Z,F=new w,G=new r;for(let V=0;V<=Z;V++){for(let z=0;z<=$;z++){let k=K+z/$*X;F.x=N*Math.cos(k),F.y=N*Math.sin(k),Y.push(F.x,F.y,F.z),W.push(0,0,1),G.x=(F.x/Q+1)/2,G.y=(F.y/Q+1)/2,q.push(G.x,G.y)}N+=H}for(let V=0;V<Z;V++){let z=V*($+1);for(let k=0;k<$;k++){let D=k+z,B=D,M=D+$+1,C=D+$+2,_=D+1;U.push(B,M,_),U.push(M,C,_)}}this.setIndex(U),this.setAttribute("position",new R6(Y,3)),this.setAttribute("normal",new R6(W,3)),this.setAttribute("uv",new R6(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new O7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class L6 extends d6{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,X=0,U=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:X,thetaLength:U},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(X+U,Math.PI),W=0,q=[],N=new w,H=new w,F=[],G=[],V=[],z=[];for(let k=0;k<=$;k++){let D=[],B=k/$,M=X+B*U,C=J*Math.cos(M),_=Math.sqrt(J*J-C*C),A=0;if(k===0&&X===0)A=0.5/Q;else if(k===$&&Y===Math.PI)A=-0.5/Q;for(let E=0;E<=Q;E++){let R=E/Q,S=Z+R*K;N.x=-_*Math.cos(S),N.y=C,N.z=_*Math.sin(S),G.push(N.x,N.y,N.z),H.copy(N).normalize(),V.push(H.x,H.y,H.z),z.push(R+A,1-B),D.push(W++)}q.push(D)}for(let k=0;k<$;k++)for(let D=0;D<Q;D++){let B=q[k][D+1],M=q[k][D],C=q[k+1][D],_=q[k+1][D+1];if(k!==0||X>0)F.push(B,M,_);if(k!==$-1||Y<Math.PI)F.push(M,C,_)}this.setIndex(F),this.setAttribute("position",new R6(G,3)),this.setAttribute("normal",new R6(V,3)),this.setAttribute("uv",new R6(z,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new L6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class p6 extends d6{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,X=0,U=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:X,thetaLength:U},$=Math.floor($),Z=Math.floor(Z);let Y=[],W=[],q=[],N=[],H=new w,F=new w,G=new w;for(let V=0;V<=$;V++){let z=X+V/$*U;for(let k=0;k<=Z;k++){let D=k/Z*K;F.x=(J+Q*Math.cos(z))*Math.cos(D),F.y=(J+Q*Math.cos(z))*Math.sin(D),F.z=Q*Math.sin(z),W.push(F.x,F.y,F.z),H.x=J*Math.cos(D),H.y=J*Math.sin(D),G.subVectors(F,H).normalize(),q.push(G.x,G.y,G.z),N.push(k/Z),N.push(V/$)}}for(let V=1;V<=$;V++)for(let z=1;z<=Z;z++){let k=(Z+1)*V+z-1,D=(Z+1)*(V-1)+z-1,B=(Z+1)*(V-1)+z,M=(Z+1)*V+z;Y.push(k,D,M),Y.push(D,B,M)}this.setIndex(Y),this.setAttribute("position",new R6(W,3)),this.setAttribute("normal",new R6(q,3)),this.setAttribute("uv",new R6(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function R7(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(yX(K))if(K.isRenderTargetTexture)i0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(yX(K[0])){let X=[];for(let U=0,Y=K.length;U<Y;U++)X[U]=K[U].clone();Q[$][Z]=X}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function E8(J){let Q={};for(let $=0;$<J.length;$++){let Z=R7(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function yX(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function qq(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function oK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return z6.workingColorSpace}var aU={clone:R7,merge:E8},Nq=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fq=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class j9 extends H9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nq,this.fragmentShader=Fq,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=R7(J.uniforms),this.uniformsGroups=qq(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let X=this.uniforms[Z].value;if(X&&X.isTexture)Q.uniforms[Z]={type:"t",value:X.toJSON(J).uuid};else if(X&&X.isColor)Q.uniforms[Z]={type:"c",value:X.getHex()};else if(X&&X.isVector2)Q.uniforms[Z]={type:"v2",value:X.toArray()};else if(X&&X.isVector3)Q.uniforms[Z]={type:"v3",value:X.toArray()};else if(X&&X.isVector4)Q.uniforms[Z]={type:"v4",value:X.toArray()};else if(X&&X.isMatrix3)Q.uniforms[Z]={type:"m3",value:X.toArray()};else if(X&&X.isMatrix4)Q.uniforms[Z]={type:"m4",value:X.toArray()};else Q.uniforms[Z]={value:X}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new Q6().setHex(Z.value);break;case"v2":this.uniforms[$].value=new r().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new w().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new h6().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new $6().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new M6().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class aK extends j9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Y0 extends H9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q6(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q6(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new r(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class O$ extends H9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Q6(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q6(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new r(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X8,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class rK extends H9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class tK extends H9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function c7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function sQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class B7{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let X;Q:{Z:if(!(J<Z)){for(let U=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===U)break;if(K=Z,Z=Q[++$],J<Z)break J}X=Q.length;break Q}if(!(J>=K)){let U=Q[1];if(J<U)$=2,K=U;for(let Y=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(Z=K,K=Q[--$-1],J>=K)break J}X=$,$=0;break Q}break $}while($<X){let U=$+X>>>1;if(J<Q[U])X=U;else $=U+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let X=0;X!==Z;++X)Q[X]=$[K+X];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class eK extends B7{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,X=J+1,U=Z[K],Y=Z[X];if(U===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,U=2*Q-$;break;case 2402:K=Z.length-2,U=Q+Z[K]-Z[K+1];break;default:K=J,U=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:X=J,Y=2*$-Q;break;case 2402:X=1,Y=$+Z[1]-Z[0];break;default:X=J-1,Y=Q}let W=($-Q)*0.5,q=this.valueSize;this._weightPrev=W/(Q-U),this._weightNext=W/(Y-$),this._offsetPrev=K*q,this._offsetNext=X*q}interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,U=this.valueSize,Y=J*U,W=Y-U,q=this._offsetPrev,N=this._offsetNext,H=this._weightPrev,F=this._weightNext,G=($-Q)/(Z-Q),V=G*G,z=V*G,k=-H*z+2*H*V-H*G,D=(1+H)*z+(-1.5-2*H)*V+(-0.5+H)*G+1,B=(-1-F)*z+(1.5+F)*V+0.5*G,M=F*z-F*V;for(let C=0;C!==U;++C)K[C]=k*X[q+C]+D*X[W+C]+B*X[Y+C]+M*X[N+C];return K}}class J5 extends B7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,U=this.valueSize,Y=J*U,W=Y-U,q=($-Q)/(Z-Q),N=1-q;for(let H=0;H!==U;++H)K[H]=X[W+H]*N+X[Y+H]*q;return K}}class Q5 extends B7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class $5 extends B7{interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,U=this.valueSize,Y=J*U,W=Y-U,q=this.inTangents,N=this.outTangents;if(!q||!N){let G=($-Q)/(Z-Q),V=1-G;for(let z=0;z!==U;++z)K[z]=X[W+z]*V+X[Y+z]*G;return K}let H=U*2,F=J-1;for(let G=0;G!==U;++G){let V=X[W+G],z=X[Y+G],k=F*H+G*2,D=N[k],B=N[k+1],M=J*H+G*2,C=q[M],_=q[M+1],A=Gq($,Q,D,C,Z);K[G]=rU(A,V,B,_,z)}return K}}function rU(J,Q,$,Z,K){let X=1-J;return X*X*X*Q+3*X*X*J*$+3*X*J*J*Z+J*J*J*K}function Hq(J,Q,$,Z,K){let X=1-J;return 3*X*X*($-Q)+6*X*J*(Z-$)+3*J*J*(K-Z)}function Gq(J,Q,$,Z,K){let X=(J-Q)/(K-Q);for(let U=0;U<8;U++){let Y=rU(X,Q,$,Z,K)-J;if(Math.abs(Y)<0.0000000001)break;let W=Hq(X,Q,$,Z,K);if(Math.abs(W)<0.0000000001)break;X=Math.max(0,Math.min(1,X-Y/W))}return X}class p8{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=c7(Q,this.TimeBufferType),this.values=c7($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:c7(J.times,Array),values:c7(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(sQ(J.settings))$.settings={inTangents:c7(J.settings.inTangents,Array),outTangents:c7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new Q5(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new J5(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new eK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new $5(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return i0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(sQ(this.settings))hX(this.settings.inTangents,J),hX(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(sQ(this.settings))bX(this.settings.inTangents,J),bX(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,X=Z-1;while(K!==Z&&$[K]<J)++K;while(X!==-1&&$[X]>Q)--X;if(++X,K!==0||X!==Z){if(K>=X)X=Math.max(X,1),K=X-1;let U=this.getValueSize();this.times=$.slice(K,X),this.values=this.values.slice(K*U,X*U)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)n0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)n0("KeyframeTrack: Track is empty.",this),J=!1;let X=null;for(let U=0;U!==K;U++){let Y=$[U];if(typeof Y==="number"&&isNaN(Y)){n0("KeyframeTrack: Time is not a valid number.",this,U,Y),J=!1;break}if(X!==null&&X>Y){n0("KeyframeTrack: Out of order keys.",this,U,Y,X),J=!1;break}X=Y}if(Z!==void 0){if(QY(Z))for(let U=0,Y=Z.length;U!==Y;++U){let W=Z[U];if(isNaN(W)){n0("KeyframeTrack: Value is not a valid number.",this,U,W),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,X=1;for(let U=1;U<K;++U){let Y=!1,W=J[U],q=J[U+1];if(W!==q&&(U!==1||W!==J[0]))if(!Z){let N=U*$,H=N-$,F=N+$;for(let G=0;G!==$;++G){let V=Q[N+G];if(V!==Q[H+G]||V!==Q[F+G]){Y=!0;break}}}else Y=!0;if(Y){if(U!==X){J[X]=J[U];let N=U*$,H=X*$;for(let F=0;F!==$;++F)Q[H+F]=Q[N+F]}++X}}if(K>0){J[X]=J[K];for(let U=K*$,Y=X*$,W=0;W!==$;++W)Q[Y+W]=Q[U+W];++X}if(X!==J.length)this.times=J.slice(0,X),this.values=Q.slice(0,X*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,sQ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function hX(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function bX(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}p8.prototype.ValueTypeName="";p8.prototype.TimeBufferType=Float32Array;p8.prototype.ValueBufferType=Float32Array;p8.prototype.DefaultInterpolation=2301;class M7 extends p8{constructor(J,Q,$){super(J,Q,$)}}M7.prototype.ValueTypeName="bool";M7.prototype.ValueBufferType=Array;M7.prototype.DefaultInterpolation=2300;M7.prototype.InterpolantFactoryMethodLinear=void 0;M7.prototype.InterpolantFactoryMethodSmooth=void 0;class Z5 extends p8{constructor(J,Q,$,Z){super(J,Q,$,Z)}}Z5.prototype.ValueTypeName="color";class K5 extends p8{constructor(J,Q,$,Z){super(J,Q,$,Z)}}K5.prototype.ValueTypeName="number";class X5 extends B7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,U=this.valueSize,Y=($-Q)/(Z-Q),W=J*U;for(let q=W+U;W!==q;W+=4)b8.slerpFlat(K,0,X,W-U,X,W,Y);return K}}class R$ extends p8{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new X5(this.times,this.values,this.getValueSize(),J)}}R$.prototype.ValueTypeName="quaternion";R$.prototype.InterpolantFactoryMethodSmooth=void 0;class P7 extends p8{constructor(J,Q,$){super(J,Q,$)}}P7.prototype.ValueTypeName="string";P7.prototype.ValueBufferType=Array;P7.prototype.DefaultInterpolation=2300;P7.prototype.InterpolantFactoryMethodLinear=void 0;P7.prototype.InterpolantFactoryMethodSmooth=void 0;class U5 extends p8{constructor(J,Q,$,Z){super(J,Q,$,Z)}}U5.prototype.ValueTypeName="vector";class W5{constructor(J,Q,$){let Z=this,K=!1,X=0,U=0,Y=void 0,W=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(q){if(U++,K===!1){if(Z.onStart!==void 0)Z.onStart(q,X,U)}K=!0},this.itemEnd=function(q){if(X++,Z.onProgress!==void 0)Z.onProgress(q,X,U);if(X===U){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(q){if(Z.onError!==void 0)Z.onError(q)},this.resolveURL=function(q){if(q=q.normalize("NFC"),Y)return Y(q);return q},this.setURLModifier=function(q){return Y=q,this},this.addHandler=function(q,N){return W.push(q,N),this},this.removeHandler=function(q){let N=W.indexOf(q);if(N!==-1)W.splice(N,2);return this},this.getHandler=function(q){for(let N=0,H=W.length;N<H;N+=2){let F=W[N],G=W[N+1];if(F.global)F.lastIndex=0;if(F.test(q))return G}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var tU=new W5;class Y5{constructor(J){if(this.manager=J!==void 0?J:tU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}Y5.DEFAULT_MATERIAL_NAME="__DEFAULT";class $Q extends U8{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new Q6(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class B$ extends $Q{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(U8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q6(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var AZ=new M6,xX=new w,gX=new w;class M${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new r(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new M6,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new q7,this._frameExtents=new r(1,1),this._viewportCount=1,this._viewports=[new h6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;xX.setFromMatrixPosition(J.matrixWorld),Q.position.copy(xX),gX.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(gX),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){AZ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(AZ,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,X=Z?Z.z/K.x:1,U=Z?Z.w/K.y:1,Y=Z?Z.x/K.x:0,W=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*X,0,0,0.5*X+Y,0,0.5*U,0,0.5*U+W,0,0,1,0,0,0,0,1);else Q.set(0.5*X,0,0,0.5*X+Y,0,0.5*U,0,0.5*U+W,0,0,0.5,0.5,0,0,0,1);Q.multiply(AZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var iQ=new w,oQ=new b8,U9=new w;class P$ extends U8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new M6,this.projectionMatrix=new M6,this.projectionMatrixInverse=new M6,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(iQ,oQ,U9),U9.x===1&&U9.y===1&&U9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(iQ,oQ,U9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(iQ,oQ,U9),U9.x===1&&U9.y===1&&U9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(iQ,oQ,U9.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var m9=new w,pX=new r,mX=new r;class R8 extends P${constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=a7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(AJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return a7*2*Math.atan(Math.tan(AJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){m9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(m9.x,m9.y).multiplyScalar(-J/m9.z),m9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(m9.x,m9.y).multiplyScalar(-J/m9.z)}getViewSize(J,Q){return this.getViewBounds(J,pX,mX),Q.subVectors(mX,pX)}setViewOffset(J,Q,$,Z,K,X){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(AJ*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,X=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:W}=X;K+=X.offsetX*Z/Y,Q-=X.offsetY*$/W,Z*=X.width/Y,$*=X.height/W}let U=this.filmOffset;if(U!==0)K+=J*U/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class eU extends M${constructor(){super(new R8(90,1,0.5,500));this.isPointLightShadow=!0}}class UJ extends $Q{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new eU}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class C$ extends P${constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,X=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=X,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,X){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,X=$+J,U=Z+Q,Y=Z-Q;if(this.view!==null&&this.view.enabled){let W=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=W*this.view.offsetX,X=K+W*this.view.width,U-=q*this.view.offsetY,Y=U-q*this.view.height}this.projectionMatrix.makeOrthographic(K,X,U,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class JW extends M${constructor(){super(new C$(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ZQ extends $Q{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(U8.DEFAULT_UP),this.updateMatrix(),this.target=new U8,this.shadow=new JW}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var n7=-90,s7=1;class KQ extends U8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new R8(n7,s7,J,Q);Z.layers=this.layers,this.add(Z);let K=new R8(n7,s7,J,Q);K.layers=this.layers,this.add(K);let X=new R8(n7,s7,J,Q);X.layers=this.layers,this.add(X);let U=new R8(n7,s7,J,Q);U.layers=this.layers,this.add(U);let Y=new R8(n7,s7,J,Q);Y.layers=this.layers,this.add(Y);let W=new R8(n7,s7,J,Q);W.layers=this.layers,this.add(W)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,X,U,Y]=Q;for(let W of Q)this.remove(W);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),X.up.set(0,0,1),X.lookAt(0,-1,0),U.up.set(0,1,0),U.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),X.up.set(0,0,-1),X.lookAt(0,-1,0),U.up.set(0,-1,0),U.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let W of Q)this.add(W),W.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,X,U,Y,W,q]=this.children,N=J.getRenderTarget(),H=J.getActiveCubeFace(),F=J.getActiveMipmapLevel(),G=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let z=!1;if(J.isWebGLRenderer===!0)z=J.state.buffers.depth.getReversed();else z=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,2,Z),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,3,Z),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,Z),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,Z),z&&J.autoClear===!1)J.clearDepth();J.render(Q,q),J.setRenderTarget(N,H,F),J.xr.enabled=G,$.texture.needsPMREMUpdate=!0}}class q5 extends R8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var N5="\\[\\]\\.:\\/",Vq=new RegExp("["+N5+"]","g"),F5="[^"+N5+"]",Dq="[^"+N5.replace("\\.","")+"]",kq=/((?:WC+[\/:])*)/.source.replace("WC",F5),Eq=/(WCOD+)?/.source.replace("WCOD",Dq),zq=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",F5),Lq=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",F5),Oq=new RegExp("^"+kq+Eq+zq+Lq+"$"),Rq=["material","materials","bones","map"],aQ=["__proto__","constructor","prototype"];class QW{constructor(J,Q,$){let Z=$||S6.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class S6{constructor(J,Q,$){this.path=Q,this.parsedPath=$||S6.parseTrackName(Q),this.node=S6.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new S6(J,Q,$);else return new S6.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(Vq,"")}static parseTrackName(J){let Q=Oq.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(Rq.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let X=0;X<K.length;X++){let U=K[X];if(U.name===Q||U.uuid===Q)return U;let Y=$(U.children);if(Y)return Y}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=S6.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){i0("PropertyBinding: No target node found for track: "+this.path+".");return}if(aQ.includes($)||aQ.includes(Q.objectIndex)||aQ.includes(Z)||aQ.includes(K)){n0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let W=Q.objectIndex;switch($){case"materials":if(!J.material){n0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){n0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){n0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===W){W=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){n0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){n0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){n0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(W!==void 0){if(J[W]===void 0){n0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[W]}}let X=J[Z];if(X===void 0){let W=Q.nodeName;n0("PropertyBinding: Trying to update property for track: "+W+"."+Z+" but it wasn't found.",J);return}let U=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)U=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)U=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){n0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){n0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(X[K]===void 0){n0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=X,this.propertyIndex=K}else if(X.fromArray!==void 0&&X.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=X;else if(Array.isArray(X))Y=this.BindingType.EntireArray,this.resolvedProperty=X;else this.propertyName=Z;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][U]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}S6.Composite=QW;S6.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};S6.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};S6.prototype.GetterByBindingType=[S6.prototype._getValue_direct,S6.prototype._getValue_array,S6.prototype._getValue_arrayElement,S6.prototype._getValue_toArray];S6.prototype.SetterByBindingTypeAndVersioning=[[S6.prototype._setValue_direct,S6.prototype._setValue_direct_setNeedsUpdate,S6.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[S6.prototype._setValue_array,S6.prototype._setValue_array_setNeedsUpdate,S6.prototype._setValue_array_setMatrixWorldNeedsUpdate],[S6.prototype._setValue_arrayElement,S6.prototype._setValue_arrayElement_setNeedsUpdate,S6.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[S6.prototype._setValue_fromArray,S6.prototype._setValue_fromArray_setNeedsUpdate,S6.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gD=new Float32Array(1);var uX=new M6;class w${constructor(J,Q,$=0,Z=1/0){this.ray=new z7(J,Q),this.near=$,this.far=Z,this.camera=null,this.layers=new sJ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else n0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return uX.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uX),this}intersectObject(J,Q=!0,$=[]){return fZ(J,this,$,Q),$.sort(dX),$}intersectObjects(J,Q=!0,$=[]){for(let Z=0,K=J.length;Z<K;Z++)fZ(J[Z],this,$,Q);return $.sort(dX),$}}function dX(J,Q){return J.distance-Q.distance}function fZ(J,Q,$,Z){let K=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)K=!1}if(K===!0&&Z===!0){let X=J.children;for(let U=0,Y=X.length;U<Y;U++)fZ(X[U],Q,$,!0)}}class I${constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,i0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class XQ{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=X6(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(X6(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class $W{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}class _$ extends F9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function H5(J,Q,$,Z){let K=Bq(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function Bq(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)i0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function PW(){let J=null,Q=!1,$=null,Z=null;function K(X,U){Z=J.requestAnimationFrame(K),$(X,U)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(X){$=X},setContext:function(X){J=X}}}function wq(J){let Q=new WeakMap;function $(W,q){let{array:N,usage:H}=W,F=N.byteLength,G=J.createBuffer();J.bindBuffer(q,G),J.bufferData(q,N,H),W.onUploadCallback();let V;if(N instanceof Float32Array)V=J.FLOAT;else if(typeof Float16Array!=="undefined"&&N instanceof Float16Array)V=J.HALF_FLOAT;else if(N instanceof Uint16Array)V=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)V=J.SHORT;else if(N instanceof Uint32Array)V=J.UNSIGNED_INT;else if(N instanceof Int32Array)V=J.INT;else if(N instanceof Int8Array)V=J.BYTE;else if(N instanceof Uint8Array)V=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)V=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:G,type:V,bytesPerElement:N.BYTES_PER_ELEMENT,version:W.version,size:F}}function Z(W,q,N){let{array:H,updateRanges:F}=q;if(J.bindBuffer(N,W),F.length===0)J.bufferSubData(N,0,H);else{F.sort(K);let G=0;for(let V=1;V<F.length;V++){let z=F[G],k=F[V];if(k.start<=z.start+z.count+1)z.count=Math.max(z.count,k.start+k.count-z.start);else++G,F[G]=k}F.length=G+1;for(let V=0,z=F.length;V<z;V++){let k=F[V];J.bufferSubData(N,k.start*H.BYTES_PER_ELEMENT,H,k.start,k.count)}q.clearUpdateRanges()}q.onUploadCallback()}function K(W,q){return W.start-q.start}function X(W){if(W.isInterleavedBufferAttribute)W=W.data;return Q.get(W)}function U(W){if(W.isInterleavedBufferAttribute)W=W.data;let q=Q.get(W);if(q)J.deleteBuffer(q.buffer),Q.delete(W)}function Y(W,q){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let H=Q.get(W);if(!H||H.version<W.version)Q.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let N=Q.get(W);if(N===void 0)Q.set(W,$(W,q));else if(N.version<W.version){if(N.size!==W.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(N.buffer,W,q),N.version=W.version}}return{get:X,remove:U,update:Y}}var Iq=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_q=`#ifdef USE_ALPHAHASH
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
#endif`,Aq=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tq=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sq=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jq=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vq=`#ifdef USE_AOMAP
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
#endif`,fq=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yq=`#ifdef USE_BATCHING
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
#endif`,hq=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bq=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xq=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gq=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pq=`#ifdef USE_IRIDESCENCE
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
#endif`,mq=`#ifdef USE_BUMPMAP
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
#endif`,uq=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cq=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,oq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,aq=`#define PI 3.141592653589793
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
} // validated`,rq=`vec3 transformedNormal = objectNormal;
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
#endif`,tq=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eq=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JN=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,QN=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$N="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KN=`#ifdef USE_ENVMAP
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
#endif`,XN=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,UN=`#ifdef USE_ENVMAP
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
#endif`,WN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,YN=`#ifdef USE_ENVMAP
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
#endif`,qN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,GN=`#ifdef USE_GRADIENTMAP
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
}`,VN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,DN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,EN=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zN=`#ifdef USE_ANISOTROPY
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
#endif`,LN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ON=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,RN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,BN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,MN=`PhysicalMaterial material;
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
#endif`,PN=`uniform sampler2D dfgLUT;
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
}`,CN=`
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
#endif`,wN=`#if defined( RE_IndirectDiffuse )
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
#endif`,IN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_N=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,AN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hN=`#if defined( USE_POINTS_UV )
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
#endif`,bN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pN=`#if defined( USE_MORPHCOLORS )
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
#endif`,mN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uN=`#ifdef USE_MORPHTARGETS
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
#endif`,dN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oN=`#ifdef USE_NORMALMAP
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
#endif`,aN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JF=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QF=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$F=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZF=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KF=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XF=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UF=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WF=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YF=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qF=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NF=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FF=`float getShadowMask() {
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
}`,HF=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GF=`#ifdef USE_SKINNING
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
#endif`,VF=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DF=`#ifdef USE_SKINNING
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
#endif`,kF=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EF=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zF=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LF=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OF=`#ifdef USE_TRANSMISSION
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
#endif`,RF=`#ifdef USE_TRANSMISSION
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
#endif`,BF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CF=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wF=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IF=`uniform sampler2D t2D;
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
}`,_F=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AF=`uniform float backgroundBlurriness;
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
}`,TF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SF=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jF=`#include <common>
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
}`,vF=`#if DEPTH_PACKING == 3200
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
}`,fF=`#define DISTANCE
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
}`,yF=`#define DISTANCE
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
}`,hF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bF=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xF=`uniform float scale;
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
}`,gF=`uniform vec3 diffuse;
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
}`,pF=`#include <common>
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
}`,mF=`uniform vec3 diffuse;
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
}`,uF=`#define LAMBERT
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
}`,dF=`#define LAMBERT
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
}`,lF=`#define MATCAP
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
}`,cF=`#define MATCAP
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
}`,nF=`#define NORMAL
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
}`,sF=`#define NORMAL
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
}`,iF=`#define PHONG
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
}`,oF=`#define PHONG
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
}`,aF=`#define STANDARD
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
}`,rF=`#define STANDARD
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
}`,tF=`#define TOON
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
}`,eF=`#define TOON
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
}`,JH=`uniform float size;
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
}`,QH=`uniform vec3 diffuse;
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
}`,$H=`#include <common>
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
}`,ZH=`uniform vec3 color;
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
}`,KH=`uniform float rotation;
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
}`,XH=`uniform vec3 diffuse;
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
}`,Y6={alphahash_fragment:Iq,alphahash_pars_fragment:_q,alphamap_fragment:Aq,alphamap_pars_fragment:Tq,alphatest_fragment:Sq,alphatest_pars_fragment:jq,aomap_fragment:vq,aomap_pars_fragment:fq,batching_pars_vertex:yq,batching_vertex:hq,begin_vertex:bq,beginnormal_vertex:xq,bsdfs:gq,iridescence_fragment:pq,bumpmap_pars_fragment:mq,clipping_planes_fragment:uq,clipping_planes_pars_fragment:dq,clipping_planes_pars_vertex:lq,clipping_planes_vertex:cq,color_fragment:nq,color_pars_fragment:sq,color_pars_vertex:iq,color_vertex:oq,common:aq,defaultnormal_vertex:rq,displacementmap_pars_vertex:tq,displacementmap_vertex:eq,emissivemap_fragment:JN,emissivemap_pars_fragment:QN,colorspace_fragment:$N,colorspace_pars_fragment:ZN,envmap_fragment:KN,envmap_common_pars_fragment:XN,envmap_pars_fragment:UN,envmap_pars_vertex:WN,envmap_physical_pars_fragment:zN,envmap_vertex:YN,fog_vertex:qN,fog_pars_vertex:NN,fog_fragment:FN,fog_pars_fragment:HN,gradientmap_pars_fragment:GN,lightmap_pars_fragment:VN,lights_lambert_fragment:DN,lights_lambert_pars_fragment:kN,lights_pars_begin:EN,lights_toon_fragment:LN,lights_toon_pars_fragment:ON,lights_phong_fragment:RN,lights_phong_pars_fragment:BN,lights_physical_fragment:MN,lights_physical_pars_fragment:PN,lights_fragment_begin:CN,lights_fragment_maps:wN,lights_fragment_end:IN,lightprobes_pars_fragment:_N,logdepthbuf_fragment:AN,logdepthbuf_pars_fragment:TN,logdepthbuf_pars_vertex:SN,logdepthbuf_vertex:jN,map_fragment:vN,map_pars_fragment:fN,map_particle_fragment:yN,map_particle_pars_fragment:hN,metalnessmap_fragment:bN,metalnessmap_pars_fragment:xN,morphinstance_vertex:gN,morphcolor_vertex:pN,morphnormal_vertex:mN,morphtarget_pars_vertex:uN,morphtarget_vertex:dN,normal_fragment_begin:lN,normal_fragment_maps:cN,normal_pars_fragment:nN,normal_pars_vertex:sN,normal_vertex:iN,normalmap_pars_fragment:oN,clearcoat_normal_fragment_begin:aN,clearcoat_normal_fragment_maps:rN,clearcoat_pars_fragment:tN,iridescence_pars_fragment:eN,opaque_fragment:JF,packing:QF,premultiplied_alpha_fragment:$F,project_vertex:ZF,dithering_fragment:KF,dithering_pars_fragment:XF,roughnessmap_fragment:UF,roughnessmap_pars_fragment:WF,shadowmap_pars_fragment:YF,shadowmap_pars_vertex:qF,shadowmap_vertex:NF,shadowmask_pars_fragment:FF,skinbase_vertex:HF,skinning_pars_vertex:GF,skinning_vertex:VF,skinnormal_vertex:DF,specularmap_fragment:kF,specularmap_pars_fragment:EF,tonemapping_fragment:zF,tonemapping_pars_fragment:LF,transmission_fragment:OF,transmission_pars_fragment:RF,uv_pars_fragment:BF,uv_pars_vertex:MF,uv_vertex:PF,worldpos_vertex:CF,background_vert:wF,background_frag:IF,backgroundCube_vert:_F,backgroundCube_frag:AF,cube_vert:TF,cube_frag:SF,depth_vert:jF,depth_frag:vF,distance_vert:fF,distance_frag:yF,equirect_vert:hF,equirect_frag:bF,linedashed_vert:xF,linedashed_frag:gF,meshbasic_vert:pF,meshbasic_frag:mF,meshlambert_vert:uF,meshlambert_frag:dF,meshmatcap_vert:lF,meshmatcap_frag:cF,meshnormal_vert:nF,meshnormal_frag:sF,meshphong_vert:iF,meshphong_frag:oF,meshphysical_vert:aF,meshphysical_frag:rF,meshtoon_vert:tF,meshtoon_frag:eF,points_vert:JH,points_frag:QH,shadow_vert:$H,shadow_frag:ZH,sprite_vert:KH,sprite_frag:XH};class j$ extends x8{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new G$(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new r0(5,5,5),K=new j9({name:"CubemapFromEquirect",uniforms:R7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:k8,blending:H7});K.uniforms.tEquirect.value=Q;let X=new q0(Z,K),U=Q.minFilter;if(Q.minFilter===ZJ)Q.minFilter=f8;return new KQ(1,10,this).update(J,X),Q.minFilter=U,X.geometry.dispose(),X.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let X=0;X<6;X++)J.setRenderTarget(this,X),J.clear(Q,$,Z);J.setRenderTarget(K)}}class k5{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new KQ(1,10,null),this._boxMesh=new q0(new r0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===G7||J.mapping===l9){if(this._cubemapMaterial===null)this._cubemapMaterial=KW(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ZW(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let X=J.width>>Q;J.viewport.set(0,0,X,X),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=KW(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ZW(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function S$(J,Q,$){return new j$(J,{minFilter:ZJ,generateMipmaps:Q,type:N9,colorSpace:AK,depthBuffer:$})}function YJ(J,Q,$){return new j9({name:J,uniforms:Q,vertexShader:Y6.cube_vert,fragmentShader:$,side:k8,blending:H7,depthTest:!1,depthWrite:!1})}function ZW(J){return YJ(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function KW(J){return YJ(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var UH=256,XW=256,WH=512;class CW{constructor(J){this._cubeMapGenerator=new k5(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,X=Math.min(Math.max(cJ(6/K),16),UH),U=Math.min(2*X,XW),Y=2/U,W=2/X,q=Math.max(Math.sqrt(Math.max(K*K-W*W/3-Y*Y/6,0)),0.25*W);if($!==null&&$.width!==X)$.dispose(),$=null;if($===null)$=S$(X,!1,!1),$.texture.minFilter=f8;let N=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=YH();let H=this._blurMaterial.uniforms;return H.envMap.value=N.texture,H.falloff.value=-0.5/(q*q),H.level.value=Math.log2(N.width/U),H.sourceSize.value=U,H.radius.value=X>16?Math.ceil(4*q/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===G7||J.mapping===l9?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(cJ(Z),XW),WH);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=S$(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function YH(){return YJ("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var C0={common:{diffuse:{value:new Q6(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $6},alphaMap:{value:null},alphaMapTransform:{value:new $6},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $6}},envmap:{envMap:{value:null},envMapRotation:{value:new $6},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $6}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $6}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $6},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $6},normalScale:{value:new r(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $6},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $6}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $6}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $6}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Q6(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Q6(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $6},alphaTest:{value:0},uvTransform:{value:new $6}},sprite:{diffuse:{value:new Q6(16777215)},opacity:{value:1},center:{value:new r(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $6},alphaMap:{value:null},alphaMapTransform:{value:new $6},alphaTest:{value:0}}},V9={basic:{uniforms:E8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.fog]),vertexShader:Y6.meshbasic_vert,fragmentShader:Y6.meshbasic_frag},lambert:{uniforms:E8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new Q6(0)},envMapIntensity:{value:1}}]),vertexShader:Y6.meshlambert_vert,fragmentShader:Y6.meshlambert_frag},phong:{uniforms:E8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new Q6(0)},specular:{value:new Q6(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y6.meshphong_vert,fragmentShader:Y6.meshphong_frag},standard:{uniforms:E8([C0.common,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.roughnessmap,C0.metalnessmap,C0.fog,C0.lights,{emissive:{value:new Q6(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y6.meshphysical_vert,fragmentShader:Y6.meshphysical_frag},toon:{uniforms:E8([C0.common,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.gradientmap,C0.fog,C0.lights,{emissive:{value:new Q6(0)}}]),vertexShader:Y6.meshtoon_vert,fragmentShader:Y6.meshtoon_frag},matcap:{uniforms:E8([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,{matcap:{value:null}}]),vertexShader:Y6.meshmatcap_vert,fragmentShader:Y6.meshmatcap_frag},points:{uniforms:E8([C0.points,C0.fog]),vertexShader:Y6.points_vert,fragmentShader:Y6.points_frag},dashed:{uniforms:E8([C0.common,C0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y6.linedashed_vert,fragmentShader:Y6.linedashed_frag},depth:{uniforms:E8([C0.common,C0.displacementmap]),vertexShader:Y6.depth_vert,fragmentShader:Y6.depth_frag},normal:{uniforms:E8([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,{opacity:{value:1}}]),vertexShader:Y6.meshnormal_vert,fragmentShader:Y6.meshnormal_frag},sprite:{uniforms:E8([C0.sprite,C0.fog]),vertexShader:Y6.sprite_vert,fragmentShader:Y6.sprite_frag},background:{uniforms:{uvTransform:{value:new $6},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y6.background_vert,fragmentShader:Y6.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $6}},vertexShader:Y6.backgroundCube_vert,fragmentShader:Y6.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y6.cube_vert,fragmentShader:Y6.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y6.equirect_vert,fragmentShader:Y6.equirect_frag},distance:{uniforms:E8([C0.common,C0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Y6.distance_vert,fragmentShader:Y6.distance_frag},shadow:{uniforms:E8([C0.lights,C0.fog,{color:{value:new Q6(0)},opacity:{value:1}}]),vertexShader:Y6.shadow_vert,fragmentShader:Y6.shadow_frag}};V9.physical={uniforms:E8([V9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $6},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $6},clearcoatNormalScale:{value:new r(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $6},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $6},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $6},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $6},sheen:{value:0},sheenColor:{value:new Q6(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $6},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $6},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $6},transmissionSamplerSize:{value:new r},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $6},attenuationDistance:{value:0},attenuationColor:{value:new Q6(0)},specularColor:{value:new Q6(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $6},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $6},anisotropyVector:{value:new r},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $6}}]),vertexShader:Y6.meshphysical_vert,fragmentShader:Y6.meshphysical_frag};var A$={r:0,b:0,g:0},qH=new M6,wW=new $6;wW.set(-1,0,0,0,1,0,0,0,1);function NH(J,Q,$,Z,K,X){let U=new Q6(0),Y=K===!0?0:1,W,q,N=null,H=0,F=null,G=new WeakMap,V=null;function z(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let E=A.mapping;if((E===G7||E===l9||E===mJ||E===uJ)&&_.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=k(_);else A=Q.get(A)}return A}function k(_){let A=_.background,E=G.get(_);if(E===void 0)E={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){E.texture.removeEventListener("dispose",E.onTextureDispose),E.texture=null,E.renderTarget.dispose(),E.renderTarget=null}},G.set(_,E);let R=_.backgroundBlurriness;if(E.texture!==A||E.version!==A.pmremVersion||E.blurriness!==R){let S=A.image;if(!(S&&(A.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;if(V===null)V=new CW(J);if(E.renderTarget=V.fromTexture(A,R,E.renderTarget),E.texture!==A){if(E.texture!==null)E.texture.removeEventListener("dispose",E.onTextureDispose);A.addEventListener("dispose",E.onTextureDispose),E.texture=A}E.version=A.pmremVersion,E.blurriness=R}return E.renderTarget.texture}function D(_){let A=!1,E=z(_);if(E===null)M(U,Y);else if(E&&E.isColor)M(E,1),A=!0;let R=J.xr.getEnvironmentBlendMode();if(R==="additive")$.buffers.color.setClear(0,0,0,1,X);else if(R==="alpha-blend")$.buffers.color.setClear(0,0,0,0,X);if(J.autoClear||A)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function B(_,A){let E=z(A);if(E&&E.isCubeTexture){if(q===void 0)q=new q0(new r0(1,1,1),new j9({name:"BackgroundCubeMaterial",uniforms:R7(V9.backgroundCube.uniforms),vertexShader:V9.backgroundCube.vertexShader,fragmentShader:V9.backgroundCube.fragmentShader,side:k8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(R,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(q);if(q.material.uniforms.envMap.value=E,q.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(qH.makeRotationFromEuler(A.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1)q.material.uniforms.backgroundRotation.value.premultiply(wW);if(q.material.toneMapped=z6.getTransfer(E.colorSpace)!==f6,N!==E||H!==E.version||F!==J.toneMapping)q.material.needsUpdate=!0,N=E,H=E.version,F=J.toneMapping;q.layers.enableAll(),_.unshift(q,q.geometry,q.material,0,0,null)}else if(E&&E.isTexture){if(W===void 0)W=new q0(new J9(2,2),new j9({name:"BackgroundMaterial",uniforms:R7(V9.background.uniforms),vertexShader:V9.background.vertexShader,fragmentShader:V9.background.fragmentShader,side:QJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),W.geometry.deleteAttribute("normal"),Object.defineProperty(W.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(W);if(W.material.uniforms.t2D.value=E,W.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,W.material.toneMapped=z6.getTransfer(E.colorSpace)!==f6,E.matrixAutoUpdate===!0)E.updateMatrix();if(W.material.uniforms.uvTransform.value.copy(E.matrix),N!==E||H!==E.version||F!==J.toneMapping)W.material.needsUpdate=!0,N=E,H=E.version,F=J.toneMapping;W.layers.enableAll(),_.unshift(W,W.geometry,W.material,0,0,null)}}function M(_,A){_.getRGB(A$,oK(J)),$.buffers.color.setClear(A$.r,A$.g,A$.b,A,X)}function C(){if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0;if(W!==void 0)W.geometry.dispose(),W.material.dispose(),W=void 0;if(G=new WeakMap,V!==null)V.dispose(),V=null}return{getClearColor:function(){return U},setClearColor:function(_,A=1){U.set(_),Y=A,M(U,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(_){Y=_,M(U,Y)},render:D,addToRenderList:B,dispose:C}}function FH(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=F(null),X=K,U=!1;function Y(P,y,j,f,p){let u=!1,h=H(P,f,j,y);if(X!==h)X=h,q(X.object);if(u=G(P,f,j,p),u)V(P,f,j,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(u||U){if(U=!1,C(P,y,j,f),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function W(){return J.createVertexArray()}function q(P){return J.bindVertexArray(P)}function N(P){return J.deleteVertexArray(P)}function H(P,y,j,f){let p=f.wireframe===!0,u=Z[y.id];if(u===void 0)u={},Z[y.id]=u;let h=P.isInstancedMesh===!0?P.id:0,i=u[h];if(i===void 0)i={},u[h]=i;let m=i[j.id];if(m===void 0)m={},i[j.id]=m;let n=m[p];if(n===void 0)n=F(W()),m[p]=n;return n}function F(P){let y=[],j=[],f=[];for(let p=0;p<$;p++)y[p]=0,j[p]=0,f[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:j,attributeDivisors:f,object:P,attributes:{},index:null}}function G(P,y,j,f){let p=X.attributes,u=y.attributes,h=0,i=j.getAttributes();for(let m in i)if(i[m].location>=0){let F0=p[m],N0=u[m];if(N0===void 0){if(m==="instanceMatrix"&&P.instanceMatrix)N0=P.instanceMatrix;if(m==="instanceColor"&&P.instanceColor)N0=P.instanceColor}if(F0===void 0)return!0;if(F0.attribute!==N0)return!0;if(N0&&F0.data!==N0.data)return!0;h++}if(X.attributesNum!==h)return!0;if(X.index!==f)return!0;return!1}function V(P,y,j,f){let p={},u=y.attributes,h=0,i=j.getAttributes();for(let m in i)if(i[m].location>=0){let F0=u[m];if(F0===void 0){if(m==="instanceMatrix"&&P.instanceMatrix)F0=P.instanceMatrix;if(m==="instanceColor"&&P.instanceColor)F0=P.instanceColor}let N0={};if(N0.attribute=F0,F0&&F0.data)N0.data=F0.data;p[m]=N0,h++}X.attributes=p,X.attributesNum=h,X.index=f}function z(){let P=X.newAttributes;for(let y=0,j=P.length;y<j;y++)P[y]=0}function k(P){D(P,0)}function D(P,y){let{newAttributes:j,enabledAttributes:f,attributeDivisors:p}=X;if(j[P]=1,f[P]===0)J.enableVertexAttribArray(P),f[P]=1;if(p[P]!==y)J.vertexAttribDivisor(P,y),p[P]=y}function B(){let{newAttributes:P,enabledAttributes:y}=X;for(let j=0,f=y.length;j<f;j++)if(y[j]!==P[j])J.disableVertexAttribArray(j),y[j]=0}function M(P,y,j,f,p,u,h){if(h===!0)J.vertexAttribIPointer(P,y,j,p,u);else J.vertexAttribPointer(P,y,j,f,p,u)}function C(P,y,j,f){z();let p=f.attributes,u=j.getAttributes(),h=y.defaultAttributeValues;for(let i in u){let m=u[i];if(m.location>=0){let n=p[i];if(n===void 0){if(i==="instanceMatrix"&&P.instanceMatrix)n=P.instanceMatrix;if(i==="instanceColor"&&P.instanceColor)n=P.instanceColor}if(n!==void 0){let{normalized:F0,itemSize:N0}=n,s=Q.get(n);if(s===void 0)continue;let{buffer:Q0,type:w0,bytesPerElement:f0}=s,m0=w0===J.INT||w0===J.UNSIGNED_INT||n.gpuType===nZ;if(n.isInterleavedBufferAttribute){let A0=n.data,B6=A0.isInterleavedBuffer===!0?A0.stride:A0.itemSize,W6=n.offset;if(A0.isInstancedInterleavedBuffer||A0.isInstancedBufferAttribute){for(let s0=0;s0<m.locationSize;s0++)D(m.location+s0,A0.meshPerAttribute);if(P.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=A0.meshPerAttribute*A0.count}else for(let s0=0;s0<m.locationSize;s0++)k(m.location+s0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let s0=0;s0<m.locationSize;s0++)M(m.location+s0,N0/m.locationSize,w0,F0,B6*f0,(W6+N0/m.locationSize*s0)*f0,m0)}else{if(n.isInstancedBufferAttribute){for(let A0=0;A0<m.locationSize;A0++)D(m.location+A0,n.meshPerAttribute);if(P.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=n.meshPerAttribute*n.count}else for(let A0=0;A0<m.locationSize;A0++)k(m.location+A0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let A0=0;A0<m.locationSize;A0++)M(m.location+A0,N0/m.locationSize,w0,F0,N0*f0,N0/m.locationSize*A0*f0,m0)}}else if(h!==void 0){let F0=h[i];if(F0!==void 0)switch(F0.length){case 2:J.vertexAttrib2fv(m.location,F0);break;case 3:J.vertexAttrib3fv(m.location,F0);break;case 4:J.vertexAttrib4fv(m.location,F0);break;default:J.vertexAttrib1fv(m.location,F0)}}}}B()}function _(){S();for(let P in Z){let y=Z[P];for(let j in y){let f=y[j];for(let p in f){let u=f[p];for(let h in u)N(u[h].object),delete u[h];delete f[p]}}delete Z[P]}}function A(P){if(Z[P.id]===void 0)return;let y=Z[P.id];for(let j in y){let f=y[j];for(let p in f){let u=f[p];for(let h in u)N(u[h].object),delete u[h];delete f[p]}}delete Z[P.id]}function E(P){for(let y in Z){let j=Z[y];for(let f in j){let p=j[f];if(p[P.id]===void 0)continue;let u=p[P.id];for(let h in u)N(u[h].object),delete u[h];delete p[P.id]}}}function R(P){for(let y in Z){let j=Z[y],f=P.isInstancedMesh===!0?P.id:0,p=j[f];if(p===void 0)continue;for(let u in p){let h=p[u];for(let i in h)N(h[i].object),delete h[i];delete p[u]}if(delete j[f],Object.keys(j).length===0)delete Z[y]}}function S(){if(g(),U=!0,X===K)return;X=K,q(X.object)}function g(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:Y,reset:S,resetDefaultState:g,dispose:_,releaseStatesOfGeometry:A,releaseStatesOfObject:R,releaseStatesOfProgram:E,initAttributes:z,enableAttribute:k,disableUnusedAttributes:B}}function HH(J,Q,$){let Z;function K(W){Z=W}function X(W,q){J.drawArrays(Z,W,q),$.update(q,Z,1)}function U(W,q,N){if(N===0)return;J.drawArraysInstanced(Z,W,q,N),$.update(q,Z,N)}function Y(W,q,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,W,0,q,0,N);let F=0;for(let G=0;G<N;G++)F+=q[G];$.update(F,Z,1)}this.setMode=K,this.render=X,this.renderInstances=U,this.renderMultiDraw=Y}function GH(J,Q,$,Z){let K;function X(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let E=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function U(E){if(E!==_9&&Z.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(E){let R=E===N9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(E!==t8&&E!==y8&&!R&&Z.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function W(E){if(E==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";E="mediump"}if(E==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",N=W(q);if(N!==q)i0("WebGLRenderer:",q,"not supported, using",N,"instead."),q=N;let H=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),F=$.logarithmicDepthBuffer===!0&&H===!1;if($.reversedDepthBuffer===!0&&H===!1)i0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&H===!0)i0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let G=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=J.getParameter(J.MAX_TEXTURE_SIZE),k=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),M=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:X,getMaxPrecision:W,textureFormatReadable:U,textureTypeReadable:Y,precision:q,logarithmicDepthBuffer:F,reversedDepthBuffer:H,maxTextures:G,maxVertexTextures:V,maxTextureSize:z,maxCubemapSize:k,maxAttributes:D,maxVertexUniforms:B,maxVaryings:M,maxFragmentUniforms:C,maxSamples:_,samples:A}}function VH(J){let Q=this,$=null,Z=0,K=!1,X=!1,U=new v8,Y=new $6,W={value:null,needsUpdate:!1};this.uniform=W,this.numPlanes=0,this.numIntersection=0,this.init=function(H,F){let G=H.length!==0||F||Z!==0||K;return K=F,Z=H.length,G},this.beginShadows=function(){X=!0,N(null)},this.endShadows=function(){X=!1},this.setGlobalState=function(H,F){$=N(H,F,0)},this.setState=function(H,F,G){let{clippingPlanes:V,clipIntersection:z,clipShadows:k}=H,D=J.get(H);if(!K||V===null||V.length===0||X&&!k)if(X)N(null);else q();else{let B=X?0:Z,M=B*4,C=D.clippingState||null;W.value=C,C=N(V,F,M,G);for(let _=0;_!==M;++_)C[_]=$[_];D.clippingState=C,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=B}};function q(){if(W.value!==$)W.value=$,W.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(H,F,G,V){let z=H!==null?H.length:0,k=null;if(z!==0){if(k=W.value,V!==!0||k===null){let D=G+z*4,B=F.matrixWorldInverse;if(Y.getNormalMatrix(B),k===null||k.length<D)k=new Float32Array(D);for(let M=0,C=G;M!==z;++M,C+=4)U.copy(H[M]).applyMatrix4(B,Y),U.normal.toArray(k,C),k[C+3]=U.constant}W.value=k,W.needsUpdate=!0}return Q.numPlanes=z,Q.numIntersection=0,k}}var UW=256,DH=3,kH=20,IW=256,_W=16,EH=3,zH=new w,LH=new Q6;class WJ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new k5(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:X=256,position:U=zH}=K,Y=this._renderer;this._setSize(X);let W=this._allocateTarget(),q=this._getSourceTarget(!0);if(Q>0)q.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:H,autoClearDepth:F,autoClearStencil:G}=Y,V=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,V===null)J.background=Y.getClearColor(LH);let z=new KQ($,Z,q);if(z.position.copy(U),z.update(Y,J),Y.autoClear=N,Y.autoClearColor=H,Y.autoClearDepth=F,Y.autoClearStencil=G,J.background=V,Q>0)q.texture.mipmapsAutoUpdate=!0,this._blur(W,Q);return this._applyPMREM(W),W}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(UW,cJ(J))}_fromTexture(J,Q){if(J.mapping===G7||J.mapping===l9)this._setSize(J.image.length===0?UW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=S$(J,!1,!1),$=Math.log2(J)-DH;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=S$(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=OH(),this._integrationMaterial=RH();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/_W);for(let X=0;X<=$;X++){let U=WJ.lodToRoughness(X,$);if(X>$-EH)K.roughness.value=U,this._cubeMapGenerator.render(J,X,this._integrationMaterial);else{let Y=U>0?Math.log2(Q)+0.5*Math.log2(6/(IW*Math.pow(U,4)))+0.5:0;Z.roughness.value=U,Z.lodBias.value=Y,this._cubeMapGenerator.render(J,X,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=BH();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function OH(){return YJ("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${IW}u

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
	`)}function RH(){return YJ("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_W}},`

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
	`)}function BH(){return YJ("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kH}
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
	`)}function MH(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(F,G=!1){if(F===null||F===void 0)return null;if(G)return U(F);return X(F)}function X(F){if(F&&F.isTexture){let G=F.mapping;if(G===mJ||G===uJ)if(Q.has(F)){let V=Q.get(F).texture;return Y(V,F.mapping)}else{let V=F.image;if(V&&V.height>0){let z=new j$(V.height);return z.fromEquirectangularTexture(J,F),Q.set(F,z),F.addEventListener("dispose",q),Y(z.texture,F.mapping)}else return null}}return F}function U(F){if(F&&F.isTexture&&F.isPMREMTexture!==!0){let G=F.mapping,V=G===mJ||G===uJ,z=G===G7||G===l9;if(V||z){let k=$.get(F),D=k!==void 0?k.texture.pmremVersion:0;if(F.isRenderTargetTexture&&F.pmremVersion!==D){if(Z===null)Z=new WJ(J);return k=V?Z.fromEquirectangular(F,k):Z.fromCubemap(F,k),k.texture.pmremVersion=F.pmremVersion,$.set(F,k),k.texture}else if(k!==void 0)return k.texture;else{let B=F.image;if(V&&B&&B.height>0||z&&B&&W(B)){if(Z===null)Z=new WJ(J);return k=V?Z.fromEquirectangular(F):Z.fromCubemap(F),k.texture.pmremVersion=F.pmremVersion,$.set(F,k),F.addEventListener("dispose",N),k.texture}else return null}}}return F}function Y(F,G){if(G===mJ)F.mapping=G7;else if(G===uJ)F.mapping=l9;return F}function W(F){let G=0,V=6;for(let z=0;z<V;z++)if(F[z]!==void 0)G++;return G===V}function q(F){let G=F.target;G.removeEventListener("dispose",q);let V=Q.get(G);if(V!==void 0)Q.delete(G),V.dispose()}function N(F){let G=F.target;G.removeEventListener("dispose",N);let V=$.get(G);if(V!==void 0)$.delete(G),V.dispose()}function H(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:H}}function PH(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)Y9("WebGLRenderer: "+Z+" extension not supported.");return K}}}function CH(J,Q,$,Z){let K={},X=new WeakMap,U=new FinalizationRegistry((V)=>delete K[V]);function Y(V){W(V.target)}function W(V){if(V.index!==null)Q.remove(V.index);for(let k in V.attributes)Q.remove(V.attributes[k]);V.removeEventListener("dispose",Y),delete K[V.id],U.unregister(V);let z=X.get(V);if(z)Q.remove(z),X.delete(V);if(Z.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function q(V,z){if(K[z.id]!==void 0)return z;return z.addEventListener("dispose",Y),K[z.id]=new WeakRef(z),U.register(z,z.id,z),$.memory.geometries++,z}function N(V){let z=V.attributes;for(let k in z)Q.update(z[k],J.ARRAY_BUFFER)}function H(V){let z=V.index,k=V.attributes.position,D=0;if(k===void 0)return;let B=z!==null?z.count:k.count-1,C=new(k.count>=65535?aJ:oJ)(Math.ceil(B/3)*6,1),_=C.array;if(z!==null){let E=z.array;D=z.version;for(let R=0,S=0;R<B;R+=3){let g=E[R+0],P=E[R+1],y=E[R+2];_[S++]=g,_[S++]=P,_[S++]=P,_[S++]=y,_[S++]=y,_[S++]=g}}else{D=k.version;for(let E=0,R=0;E<B;E+=3){let S=E+0,g=E+1,P=E+2;_[R++]=S,_[R++]=g,_[R++]=g,_[R++]=P,_[R++]=P,_[R++]=S}}C.version=D;let A=X.get(V);if(A)Q.remove(A);X.set(V,C)}function F(V){let z=X.get(V);if(z){let k=V.index;if(k!==null){if(z.version<k.version)H(V)}}else H(V);return X.get(V)}function G(){for(let V in K){let z=K[V].deref();if(z!==void 0)W(z)}}return{get:q,update:N,getWireframeAttribute:F,dispose:G}}function wH(J,Q,$){let Z;function K(H){Z=H}let X,U;function Y(H){X=H.type,U=H.bytesPerElement}function W(H,F){J.drawElements(Z,F,X,H*U),$.update(F,Z,1)}function q(H,F,G){if(G===0)return;J.drawElementsInstanced(Z,F,X,H*U,G),$.update(F,Z,G)}function N(H,F,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,F,0,X,H,0,G);let z=0;for(let k=0;k<G;k++)z+=F[k];$.update(z,Z,1)}this.setMode=K,this.setIndex=Y,this.render=W,this.renderInstances=q,this.renderMultiDraw=N}function IH(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(X,U,Y){switch($.calls++,U){case J.TRIANGLES:$.triangles+=Y*(X/3);break;case J.LINES:$.lines+=Y*(X/2);break;case J.LINE_STRIP:$.lines+=Y*(X-1);break;case J.LINE_LOOP:$.lines+=Y*X;break;case J.POINTS:$.points+=Y*X;break;default:n0("WebGLInfo: Unknown draw mode:",U);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function _H(J,Q,$){let Z=new WeakMap,K=new h6;function X(U,Y,W){let q=U.morphTargetInfluences,N=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,H=N!==void 0?N.length:0,F=Z.get(Y);if(F===void 0||F.count!==H){let S=function(){E.dispose(),Z.delete(Y),Y.removeEventListener("dispose",S)};if(F!==void 0)F.texture.dispose();let G=Y.morphAttributes.position!==void 0,V=Y.morphAttributes.normal!==void 0,z=Y.morphAttributes.color!==void 0,k=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],B=Y.morphAttributes.color||[],M=0;if(G===!0)M=1;if(V===!0)M=2;if(z===!0)M=3;let C=Y.attributes.position.count*M,_=1;if(C>Q.maxTextureSize)_=Math.ceil(C/Q.maxTextureSize),C=Q.maxTextureSize;let A=new Float32Array(C*_*4*H),E=new U$(A,C,_,H);E.type=y8,E.needsUpdate=!0;let R=M*4;for(let g=0;g<H;g++){let P=k[g],y=D[g],j=B[g],f=C*_*4*g;for(let p=0;p<P.count;p++){let u=p*R;if(G===!0)K.fromBufferAttribute(P,p),A[f+u+0]=K.x,A[f+u+1]=K.y,A[f+u+2]=K.z,A[f+u+3]=0;if(V===!0)K.fromBufferAttribute(y,p),A[f+u+4]=K.x,A[f+u+5]=K.y,A[f+u+6]=K.z,A[f+u+7]=0;if(z===!0)K.fromBufferAttribute(j,p),A[f+u+8]=K.x,A[f+u+9]=K.y,A[f+u+10]=K.z,A[f+u+11]=j.itemSize===4?K.w:1}}F={count:H,texture:E,size:new r(C,_)},Z.set(Y,F),Y.addEventListener("dispose",S)}if(U.isInstancedMesh===!0&&U.morphTexture!==null)W.getUniforms().setValue(J,"morphTexture",U.morphTexture,$);else{let G=0;for(let z=0;z<q.length;z++)G+=q[z];let V=Y.morphTargetsRelative?1:1-G;W.getUniforms().setValue(J,"morphTargetBaseInfluence",V),W.getUniforms().setValue(J,"morphTargetInfluences",q)}W.getUniforms().setValue(J,"morphTargetsTexture",F.texture,$),W.getUniforms().setValue(J,"morphTargetsTextureSize",F.size)}return{update:X}}function AH(J,Q,$,Z,K){let X=new WeakMap;function U(q){let N=K.render.frame,H=q.geometry,F=Q.get(q,H);if(X.get(F)!==N)Q.update(F),X.set(F,N);if(q.isInstancedMesh){if(q.hasEventListener("dispose",W)===!1)q.addEventListener("dispose",W);if(X.get(q)!==N){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);X.set(q,N)}}if(q.isSkinnedMesh){let G=q.skeleton;if(X.get(G)!==N)G.update(),X.set(G,N)}return F}function Y(){X=new WeakMap}function W(q){let N=q.target;if(N.removeEventListener("dispose",W),Z.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:U,dispose:Y}}var TH={[gZ]:"LINEAR_TONE_MAPPING",[pZ]:"REINHARD_TONE_MAPPING",[mZ]:"CINEON_TONE_MAPPING",[pJ]:"ACES_FILMIC_TONE_MAPPING",[dZ]:"AGX_TONE_MAPPING",[lZ]:"NEUTRAL_TONE_MAPPING",[uZ]:"CUSTOM_TONE_MAPPING"};function SH(J,Q,$,Z,K,X){let U=new x8(Q,$,{type:J,depthBuffer:K,stencilBuffer:X,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,W=null,q=null,N=new d6;N.setAttribute("position",new R6([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new R6([0,2,0,0,2,0],2));let H=new aK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),F=new q0(N,H),G=new C$(-1,1,1,-1,0,1),V=null,z=null,k=!1,D,B=null,M=[],C=!1,_=performance.now();this.setSize=function(A,E){if(U.setSize(A,E),Y!==null)Y.setSize(A,E);if(W!==null)W.setSize(A,E);for(let R=0;R<M.length;R++){let S=M[R];if(S.setSize)S.setSize(A,E)}},this.setEffects=function(A){M=A,C=M.length>0&&M[0].isRenderPass===!0;let{width:E,height:R}=U;if(M.length>0&&Y===null)Y=new x8(E,R,{type:N9,depthBuffer:!1,stencilBuffer:!1}),W=new x8(E,R,{type:N9,depthBuffer:!1,stencilBuffer:!1});let S=K===!0&&M.some((g)=>g.needsDepthTexture===!0);if(S!==(U.depthTexture!==null)){if(S===!0&&q===null){if(q=new o9(E,R),X===!0)q.format=A9,q.type=V7}U.dispose(),U.depthTexture=S?q:null,U.resolveDepthBuffer=S,U.storeMultisampledDepthBuffer=S}for(let g=0;g<M.length;g++){let P=M[g];if(P.setSize)P.setSize(E,R);if(S&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(q)}},this.begin=function(A,E){if(k)return!1;if(A.toneMapping===q9&&M.length===0)return!1;if(B=E,E!==null){let{width:R,height:S}=E;if(U.width!==R||U.height!==S)this.setSize(R,S)}if(C===!1)A.setRenderTarget(U);return D=A.toneMapping,A.toneMapping=q9,!0},this.hasRenderPass=function(){return C},this.end=function(A){A.toneMapping=D,k=!0;let E=performance.now(),R=(E-_)/1000;_=E;let S=U,g=Y;for(let P=0;P<M.length;P++){let y=M[P];if(y.enabled===!1)continue;if(y.render(A,g,S,R),y.needsSwap!==!1)S=g,g=g===Y?W:Y}if(V!==A.outputColorSpace||z!==A.toneMapping){if(V=A.outputColorSpace,z=A.toneMapping,H.defines={},z6.getTransfer(V)===f6)H.defines.SRGB_TRANSFER="";let P=TH[z];if(P)H.defines[P]="";H.needsUpdate=!0}H.uniforms.tDiffuse.value=S.texture,A.setRenderTarget(B),A.render(F,G),B=null,k=!1},this.isCompositing=function(){return k},this.dispose=function(){if(U.dispose(),Y!==null)Y.dispose();if(W!==null)W.dispose();if(q!==null)q.dispose();N.dispose(),H.dispose()}}var AW=new Y8,TW=new o9(1,1),SW=new V$(1),jW=new U$,vW=new mK,fW=new G$,WW=[],YW=[],qW=new Float32Array(16),NW=new Float32Array(9),FW=new Float32Array(4);function qJ(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,X=WW[K];if(X===void 0)X=new Float32Array(K),WW[K]=X;if(Q!==0){Z.toArray(X,0);for(let U=1,Y=0;U!==Q;++U)Y+=$,J[U].toArray(X,Y)}return X}function J8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function Q8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function v$(J,Q){let $=YW[Q];if($===void 0)$=new Int32Array(Q),YW[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function jH(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function vH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(J8($,Q))return;J.uniform2fv(this.addr,Q),Q8($,Q)}}function fH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(J8($,Q))return;J.uniform3fv(this.addr,Q),Q8($,Q)}}function yH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(J8($,Q))return;J.uniform4fv(this.addr,Q),Q8($,Q)}}function hH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(J8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),Q8($,Q)}else{if(J8($,Z))return;FW.set(Z),J.uniformMatrix2fv(this.addr,!1,FW),Q8($,Z)}}function bH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(J8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),Q8($,Q)}else{if(J8($,Z))return;NW.set(Z),J.uniformMatrix3fv(this.addr,!1,NW),Q8($,Z)}}function xH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(J8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),Q8($,Q)}else{if(J8($,Z))return;qW.set(Z),J.uniformMatrix4fv(this.addr,!1,qW),Q8($,Z)}}function gH(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function pH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(J8($,Q))return;J.uniform2iv(this.addr,Q),Q8($,Q)}}function mH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(J8($,Q))return;J.uniform3iv(this.addr,Q),Q8($,Q)}}function uH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(J8($,Q))return;J.uniform4iv(this.addr,Q),Q8($,Q)}}function dH(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function lH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(J8($,Q))return;J.uniform2uiv(this.addr,Q),Q8($,Q)}}function cH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(J8($,Q))return;J.uniform3uiv(this.addr,Q),Q8($,Q)}}function nH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(J8($,Q))return;J.uniform4uiv(this.addr,Q),Q8($,Q)}}function f$(J){if(J.version===0)J.compareFunction=vK,J.needsUpdate=!0;return J}function sH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===J.SAMPLER_2D_SHADOW)X=f$(TW);else X=AW;$.setTexture2D(Q||X,K)}function iH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||vW,K)}function oH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=f$(SW);else X=fW;$.setTextureCube(Q||X,K)}function aH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||jW,K)}function rH(J){switch(J){case 5126:return jH;case 35664:return vH;case 35665:return fH;case 35666:return yH;case 35674:return hH;case 35675:return bH;case 35676:return xH;case 5124:case 35670:return gH;case 35667:case 35671:return pH;case 35668:case 35672:return mH;case 35669:case 35673:return uH;case 5125:return dH;case 36294:return lH;case 36295:return cH;case 36296:return nH;case 35678:case 36198:case 36298:case 36306:case 35682:return sH;case 35679:case 36299:case 36307:return iH;case 35680:case 36300:case 36308:case 36293:return oH;case 36289:case 36303:case 36311:case 36292:return aH}}function tH(J,Q){J.uniform1fv(this.addr,Q)}function eH(J,Q){let $=qJ(Q,this.size,2);J.uniform2fv(this.addr,$)}function JG(J,Q){let $=qJ(Q,this.size,3);J.uniform3fv(this.addr,$)}function QG(J,Q){let $=qJ(Q,this.size,4);J.uniform4fv(this.addr,$)}function $G(J,Q){let $=qJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function ZG(J,Q){let $=qJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function KG(J,Q){let $=qJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function XG(J,Q){J.uniform1iv(this.addr,Q)}function UG(J,Q){J.uniform2iv(this.addr,Q)}function WG(J,Q){J.uniform3iv(this.addr,Q)}function YG(J,Q){J.uniform4iv(this.addr,Q)}function qG(J,Q){J.uniform1uiv(this.addr,Q)}function NG(J,Q){J.uniform2uiv(this.addr,Q)}function FG(J,Q){J.uniform3uiv(this.addr,Q)}function HG(J,Q){J.uniform4uiv(this.addr,Q)}function GG(J,Q,$){let Z=this.cache,K=Q.length,X=v$($,K);if(!J8(Z,X))J.uniform1iv(this.addr,X),Q8(Z,X);let U;if(this.type===J.SAMPLER_2D_SHADOW)U=f$(TW);else U=AW;for(let Y=0;Y!==K;++Y)$.setTexture2D(Q[Y]||U,X[Y])}function VG(J,Q,$){let Z=this.cache,K=Q.length,X=v$($,K);if(!J8(Z,X))J.uniform1iv(this.addr,X),Q8(Z,X);for(let U=0;U!==K;++U)$.setTexture3D(Q[U]||vW,X[U])}function DG(J,Q,$){let Z=this.cache,K=Q.length,X=v$($,K);if(!J8(Z,X))J.uniform1iv(this.addr,X),Q8(Z,X);let U;if(this.type===J.SAMPLER_CUBE_SHADOW)U=f$(SW);else U=fW;for(let Y=0;Y!==K;++Y)$.setTextureCube(Q[Y]||U,X[Y])}function kG(J,Q,$){let Z=this.cache,K=Q.length,X=v$($,K);if(!J8(Z,X))J.uniform1iv(this.addr,X),Q8(Z,X);for(let U=0;U!==K;++U)$.setTexture2DArray(Q[U]||jW,X[U])}function EG(J){switch(J){case 5126:return tH;case 35664:return eH;case 35665:return JG;case 35666:return QG;case 35674:return $G;case 35675:return ZG;case 35676:return KG;case 5124:case 35670:return XG;case 35667:case 35671:return UG;case 35668:case 35672:return WG;case 35669:case 35673:return YG;case 5125:return qG;case 36294:return NG;case 36295:return FG;case 36296:return HG;case 35678:case 36198:case 36298:case 36306:case 35682:return GG;case 35679:case 36299:case 36307:return VG;case 35680:case 36300:case 36308:case 36293:return DG;case 36289:case 36303:case 36311:case 36292:return kG}}class yW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=rH(Q.type)}}class hW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=EG(Q.type)}}class bW{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,X=Z.length;K!==X;++K){let U=Z[K];U.setValue(J,Q[U.id],$)}}}var G5=/(\w+)(\])?(\[|\.)?/g;function HW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function zG(J,Q,$){let Z=J.name,K=Z.length;G5.lastIndex=0;while(!0){let X=G5.exec(Z),U=G5.lastIndex,Y=X[1],W=X[2]==="]",q=X[3];if(W)Y=Y|0;if(q===void 0||q==="["&&U+2===K){HW($,q===void 0?new yW(Y,J,Q):new hW(Y,J,Q));break}else{let H=$.map[Y];if(H===void 0)H=new bW(Y),HW($,H);$=H}}}class YQ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let X=0;X<$;++X){let U=J.getActiveUniform(Q,X),Y=J.getUniformLocation(Q,U.name);zG(U,Y,this)}let Z=[],K=[];for(let X of this.seq)if(X.type===J.SAMPLER_2D_SHADOW||X.type===J.SAMPLER_CUBE_SHADOW||X.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(X);else K.push(X);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,X=Q.length;K!==X;++K){let U=Q[K],Y=$[U.id];if(Y.needsUpdate!==!1)U.setValue(J,Y.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let X=J[Z];if(X.id in Q)$.push(X)}return $}}function GW(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var LG=37297,OG=0;function RG(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),X=Math.min(Q+6,$.length);for(let U=K;U<X;U++){let Y=U+1;Z.push(`${Y===Q?">":" "} ${Y}: ${$[U]}`)}return Z.join(`
`)}var VW=new $6;function BG(J){z6._getMatrix(VW,z6.workingColorSpace,J);let Q=`mat3( ${VW.elements.map(($)=>$.toFixed(4))} )`;switch(z6.getTransfer(J)){case TK:return[Q,"LinearTransferOETF"];case f6:return[Q,"sRGBTransferOETF"];default:return i0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function DW(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),X=(J.getShaderInfoLog(Q)||"").trim();if(Z&&X==="")return"";let U=/ERROR: 0:(\d+)/.exec(X);if(U){let Y=parseInt(U[1]);return $.toUpperCase()+`

`+X+`

`+RG(J.getShaderSource(Q),Y)}else return X}function MG(J,Q){let $=BG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var PG={[gZ]:"Linear",[pZ]:"Reinhard",[mZ]:"Cineon",[pJ]:"ACESFilmic",[dZ]:"AgX",[lZ]:"Neutral",[uZ]:"Custom"};function CG(J,Q){let $=PG[Q];if($===void 0)return i0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var T$=new w;function wG(){z6.getLuminanceCoefficients(T$);let J=T$.x.toFixed(4),Q=T$.y.toFixed(4),$=T$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function IG(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(WQ).join(`
`)}function _G(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function AG(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let X=J.getActiveAttrib(Q,K),U=X.name,Y=1;if(X.type===J.FLOAT_MAT2)Y=2;if(X.type===J.FLOAT_MAT3)Y=3;if(X.type===J.FLOAT_MAT4)Y=4;$[U]={type:X.type,location:J.getAttribLocation(Q,U),locationSize:Y}}return $}function WQ(J){return J!==""}function kW(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function EW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var TG=/^[ \t]*#include +<([\w\d./]+)>/gm;function D5(J){return J.replace(TG,SG)}function SG(J,Q){let $=Y6[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return D5($)}var jG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zW(J){return J.replace(jG,vG)}function vG(J,Q,$,Z){let K="";for(let X=parseInt(Q);X<parseInt($);X++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+X+" ]").replace(/UNROLLED_LOOP_INDEX/g,X);return K}function LW(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var fG={[F7]:"SHADOWMAP_TYPE_PCF",[JJ]:"SHADOWMAP_TYPE_VSM"};function yG(J){return fG[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hG={[l9]:"ENVMAP_MODE_REFRACTION"};function bG(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return hG[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xG={[RU]:"ENVMAP_BLENDING_MULTIPLY",[BU]:"ENVMAP_BLENDING_MIX",[MU]:"ENVMAP_BLENDING_ADD"};function gG(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return xG[J.combine]||"ENVMAP_BLENDING_NONE"}function pG(J,Q,$,Z){let K=J.getContext(),X=$.defines,U=$.vertexShader,Y=$.fragmentShader,W=yG($),q=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=bG($),H=gG($),F=IG($),G=_G(X),V=K.createProgram(),z,k,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(z=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(WQ).join(`
`),z.length>0)z+=`
`;if(k=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(WQ).join(`
`),k.length>0)k+=`
`}else z=[LW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+W:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(WQ).join(`
`),k=[LW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+N:"",$.envMap?"#define "+H:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+W:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==q9?"#define TONE_MAPPING":"",$.toneMapping!==q9?Y6.tonemapping_pars_fragment:"",$.toneMapping!==q9?CG("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",Y6.colorspace_pars_fragment,MG("linearToOutputTexel",$.outputColorSpace),wG(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(WQ).join(`
`);if(U=D5(U),U=kW(U,$),U=EW(U,$),Y=D5(Y),Y=kW(Y,$),Y=EW(Y,$),U=zW(U),Y=zW(Y),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,z=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+z,k=["#define varying in",$.glslVersion===fK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===fK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+k;let B=D+z+U,M=D+k+Y,C=GW(K,K.VERTEX_SHADER,B),_=GW(K,K.FRAGMENT_SHADER,M);if(K.attachShader(V,C),K.attachShader(V,_),$.index0AttributeName!==void 0)K.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function A(g){if(J.debug.checkShaderErrors){let P=K.getProgramInfoLog(V)||"",y=K.getShaderInfoLog(C)||"",j=K.getShaderInfoLog(_)||"",f=P.trim(),p=y.trim(),u=j.trim(),h=!0,i=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(h=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,V,C,_);else{let m=DW(K,C,"vertex"),n=DW(K,_,"fragment");n0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+f+`
`+m+`
`+n)}else if(f!=="")i0("WebGLProgram: Program Info Log:",f);else if(p===""||u==="")i=!1;if(i)g.diagnostics={runnable:h,programLog:f,vertexShader:{log:p,prefix:z},fragmentShader:{log:u,prefix:k}}}K.deleteShader(C),K.deleteShader(_),E=new YQ(K,V),R=AG(K,V)}let E;this.getUniforms=function(){if(E===void 0)A(this);return E};let R;this.getAttributes=function(){if(R===void 0)A(this);return R};let S=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=K.getProgramParameter(V,LG);return S},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=OG++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=C,this.fragmentShader=_,this}var mG=0;class xW{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new gW(J),Q.set(J,$);return $}}class gW{constructor(J){this.id=mG++,this.code=J,this.usedTimes=0}}function uG(J){return J===k7||J===Z$||J===K$}function dG(J,Q,$,Z,K,X){let U=new sJ,Y=new xW,W=new Set,q=[],N=new Map,H=Z.logarithmicDepthBuffer,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function G(E){if(W.add(E),E===0)return"uv";return`uv${E}`}function V(E,R,S,g,P,y){let j=g.fog,f=P.geometry,p=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?g.environment:null,u=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,h=Q.get(E.envMap||p,u),i=F[E.type],m=Z.precision;if(E.precision!==null){if(m=Z.getMaxPrecision(E.precision),m!==E.precision)i0("WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead.")}let n=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,F0=n!==void 0?n.length:0,N0=0;if(f.morphAttributes.position!==void 0)N0=1;if(f.morphAttributes.normal!==void 0)N0=2;if(f.morphAttributes.color!==void 0)N0=3;let s,Q0,w0,f0;if(i){let P0=V9[i];s=P0.vertexShader,Q0=P0.fragmentShader}else{s=E.vertexShader,Q0=E.fragmentShader;let P0=Y.getVertexShaderStage(E),F6=Y.getFragmentShaderStage(E);Y.update(E,P0,F6),w0=P0.id,f0=F6.id}let m0=J.getRenderTarget(),A0=J.state.buffers.depth.getReversed(),B6=P.isInstancedMesh===!0,W6=P.isBatchedMesh===!0,s0=!!E.map,O6=!!E.matcap,K0=!!h,G0=K0&&h.isPMREMTexture===!0,D0=!!E.aoMap,T0=!!E.lightMap,S0=!!E.bumpMap&&E.wireframe===!1,u0=!!E.normalMap,p0=!!E.displacementMap,H6=!!E.emissiveMap,N6=!!E.metalnessMap,C6=!!E.roughnessMap,x=E.anisotropy>0,r6=E.clearcoat>0,K6=E.diffuseRoughness>0,c6=E.dispersion>0,z0=E.retroreflectivity>0,T6=E.iridescence>0,o0=E.sheen>0,J6=E.transmission>0,t6=x&&!!E.anisotropyMap,I=r6&&!!E.clearcoatMap,L=r6&&!!E.clearcoatNormalMap,d=r6&&!!E.clearcoatRoughnessMap,W0=K6&&!!E.diffuseRoughnessMap,J0=T6&&!!E.iridescenceMap,V0=T6&&!!E.iridescenceThicknessMap,L0=o0&&!!E.sheenColorMap,a=o0&&!!E.sheenRoughnessMap,e=!!E.specularMap,E0=!!E.specularColorMap,d0=!!E.specularIntensityMap,v=J6&&!!E.transmissionMap,t=J6&&!!E.thicknessMap,X0=!!E.gradientMap,H0=!!E.alphaMap,M0=E.alphaTest>0,I0=!!E.alphaHash,j0=!!E.extensions,k0=q9;if(E.toneMapped){if(m0===null||m0.isXRRenderTarget===!0)k0=J.toneMapping}let U6=G0?h.isCompressedCubeTexture?h.image[0].mipmaps:h.mipmaps:null,g0={shaderID:i,shaderType:E.type,shaderName:E.name,vertexShader:s,fragmentShader:Q0,defines:E.defines,customVertexShaderID:w0,customFragmentShaderID:f0,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:W6,batchingColor:W6&&P._colorsTexture!==null,instancing:B6,instancingColor:B6&&P.instanceColor!==null,instancingMorph:B6&&P.morphTexture!==null,outputColorSpace:m0===null?J.outputColorSpace:m0.isXRRenderTarget===!0?m0.texture.colorSpace:z6.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:s0,matcap:O6,envMap:K0,envMapMode:K0&&h.mapping,envMapPMREM:G0,envMapMaxLod:G0?U6.length-1:null,envMapSize:G0?U6[0].width:null,aoMap:D0,lightMap:T0,bumpMap:S0,normalMap:u0,displacementMap:p0,emissiveMap:H6,normalMapObjectSpace:u0&&E.normalMapType===vU,normalMapTangentSpace:u0&&E.normalMapType===_K,packedNormalMap:u0&&E.normalMapType===_K&&uG(E.normalMap.format),metalnessMap:N6,roughnessMap:C6,anisotropy:x,anisotropyMap:t6,clearcoat:r6,clearcoatMap:I,clearcoatNormalMap:L,clearcoatRoughnessMap:d,diffuseRoughness:K6,diffuseRoughnessMap:W0,dispersion:c6,retroreflection:z0,iridescence:T6,iridescenceMap:J0,iridescenceThicknessMap:V0,sheen:o0,sheenColorMap:L0,sheenRoughnessMap:a,specularMap:e,specularColorMap:E0,specularIntensityMap:d0,transmission:J6,transmissionMap:v,thicknessMap:t,gradientMap:X0,opaque:E.transparent===!1&&E.blending===gJ&&E.alphaToCoverage===!1,alphaMap:H0,alphaTest:M0,alphaHash:I0,combine:E.combine,mapUv:s0&&G(E.map.channel),aoMapUv:D0&&G(E.aoMap.channel),lightMapUv:T0&&G(E.lightMap.channel),bumpMapUv:S0&&G(E.bumpMap.channel),normalMapUv:u0&&G(E.normalMap.channel),displacementMapUv:p0&&G(E.displacementMap.channel),emissiveMapUv:H6&&G(E.emissiveMap.channel),metalnessMapUv:N6&&G(E.metalnessMap.channel),roughnessMapUv:C6&&G(E.roughnessMap.channel),anisotropyMapUv:t6&&G(E.anisotropyMap.channel),clearcoatMapUv:I&&G(E.clearcoatMap.channel),clearcoatNormalMapUv:L&&G(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:d&&G(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W0&&G(E.diffuseRoughnessMap.channel),iridescenceMapUv:J0&&G(E.iridescenceMap.channel),iridescenceThicknessMapUv:V0&&G(E.iridescenceThicknessMap.channel),sheenColorMapUv:L0&&G(E.sheenColorMap.channel),sheenRoughnessMapUv:a&&G(E.sheenRoughnessMap.channel),specularMapUv:e&&G(E.specularMap.channel),specularColorMapUv:E0&&G(E.specularColorMap.channel),specularIntensityMapUv:d0&&G(E.specularIntensityMap.channel),transmissionMapUv:v&&G(E.transmissionMap.channel),thicknessMapUv:t&&G(E.thicknessMap.channel),alphaMapUv:H0&&G(E.alphaMap.channel),vertexTangents:!!f.attributes.tangent&&(u0||x),vertexNormals:!!f.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!f.attributes.color&&f.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!f.attributes.uv&&(s0||H0),fog:!!j,useFog:E.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||f.attributes.normal===void 0&&u0===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:H,reversedDepthBuffer:A0,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:f.attributes.position!==void 0,morphTargets:f.morphAttributes.position!==void 0,morphNormals:f.morphAttributes.normal!==void 0,morphColors:f.morphAttributes.color!==void 0,morphTargetsCount:F0,morphTextureStride:N0,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:y.filter((P0)=>P0.texture!==null).length,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:E.dithering,shadowMapEnabled:J.shadowMap.enabled&&S.length>0,shadowMapType:J.shadowMap.type,toneMapping:k0,decodeVideoTexture:s0&&E.map.isVideoTexture===!0&&z6.getTransfer(E.map.colorSpace)===f6,decodeVideoTextureEmissive:H6&&E.emissiveMap.isVideoTexture===!0&&z6.getTransfer(E.emissiveMap.colorSpace)===f6,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===W8,flipSided:E.side===k8,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:j0&&E.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j0&&E.extensions.multiDraw===!0||W6)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return g0.vertexUv1s=W.has(1),g0.vertexUv2s=W.has(2),g0.vertexUv3s=W.has(3),W.clear(),g0}function z(E){let R=[];if(E.shaderID)R.push(E.shaderID);else R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID);if(E.defines!==void 0)for(let S in E.defines)R.push(S),R.push(E.defines[S]);if(E.isRawShaderMaterial===!1)k(R,E),D(R,E);return R.push(E.customProgramCacheKey),R.join()}function k(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapPMREM),E.push(R.envMapMaxLod),E.push(R.envMapSize),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.diffuseRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.numSunLights),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numSunLightShadows),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbeGrids),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function D(E,R){if(U.disableAll(),R.instancing)U.enable(0);if(R.instancingColor)U.enable(1);if(R.instancingMorph)U.enable(2);if(R.matcap)U.enable(3);if(R.envMap)U.enable(4);if(R.normalMapObjectSpace)U.enable(5);if(R.normalMapTangentSpace)U.enable(6);if(R.clearcoat)U.enable(7);if(R.iridescence)U.enable(8);if(R.alphaTest)U.enable(9);if(R.vertexColors)U.enable(10);if(R.vertexAlphas)U.enable(11);if(R.vertexUv1s)U.enable(12);if(R.vertexUv2s)U.enable(13);if(R.vertexUv3s)U.enable(14);if(R.vertexTangents)U.enable(15);if(R.anisotropy)U.enable(16);if(R.alphaHash)U.enable(17);if(R.batching)U.enable(18);if(R.dispersion)U.enable(19);if(R.retroreflection)U.enable(24);if(R.diffuseRoughness)U.enable(25);if(R.batchingColor)U.enable(20);if(R.gradientMap)U.enable(21);if(R.packedNormalMap)U.enable(22);if(R.vertexNormals)U.enable(23);if(E.push(U.mask),U.disableAll(),R.fog)U.enable(0);if(R.useFog)U.enable(1);if(R.flatShading)U.enable(2);if(R.logarithmicDepthBuffer)U.enable(3);if(R.reversedDepthBuffer)U.enable(4);if(R.skinning)U.enable(5);if(R.morphTargets)U.enable(6);if(R.morphNormals)U.enable(7);if(R.morphColors)U.enable(8);if(R.premultipliedAlpha)U.enable(9);if(R.shadowMapEnabled)U.enable(10);if(R.doubleSided)U.enable(11);if(R.flipSided)U.enable(12);if(R.useDepthPacking)U.enable(13);if(R.dithering)U.enable(14);if(R.transmission)U.enable(15);if(R.sheen)U.enable(16);if(R.opaque)U.enable(17);if(R.pointsUvs)U.enable(18);if(R.decodeVideoTexture)U.enable(19);if(R.decodeVideoTextureEmissive)U.enable(20);if(R.alphaToCoverage)U.enable(21);if(R.numLightProbeGrids>0)U.enable(22);if(R.hasPositionAttribute)U.enable(23);E.push(U.mask)}function B(E){let R=F[E.type],S;if(R){let g=V9[R];S=aU.clone(g.uniforms)}else S=E.uniforms;return S}function M(E,R){let S=N.get(R);if(S!==void 0)++S.usedTimes;else S=new pG(J,R,E,K),q.push(S),N.set(R,S);return S}function C(E){if(--E.usedTimes===0){let R=q.indexOf(E);q[R]=q[q.length-1],q.pop(),N.delete(E.cacheKey),E.destroy()}}function _(E){Y.remove(E)}function A(){Y.dispose()}return{getParameters:V,getProgramCacheKey:z,getUniforms:B,acquireProgram:M,releaseProgram:C,releaseShaderCache:_,programs:q,dispose:A}}function lG(){let J=new WeakMap;function Q(U){return J.has(U)}function $(U){let Y=J.get(U);if(Y===void 0)Y={},J.set(U,Y);return Y}function Z(U){J.delete(U)}function K(U,Y,W){J.get(U)[Y]=W}function X(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:X}}function cG(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function OW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function RW(){let J=[],Q=0,$=[],Z=[],K=[];function X(){Q=0,$.length=0,Z.length=0,K.length=0}function U(F){let G=0;if(F.isInstancedMesh)G+=2;if(F.isSkinnedMesh)G+=1;return G}function Y(F,G,V,z,k,D){let B=J[Q];if(B===void 0)B={id:F.id,object:F,geometry:G,material:V,materialVariant:U(F),groupOrder:z,renderOrder:F.renderOrder,z:k,group:D},J[Q]=B;else B.id=F.id,B.object=F,B.geometry=G,B.material=V,B.materialVariant=U(F),B.groupOrder=z,B.renderOrder=F.renderOrder,B.z=k,B.group=D;return Q++,B}function W(F,G,V,z,k,D,B){if(B.reversedDepth===!0)k=-k;let M=Y(F,G,V,z,k,D);if(V.transmission>0)Z.push(M);else if(V.transparent===!0)K.push(M);else $.push(M)}function q(F,G,V,z,k,D){let B=Y(F,G,V,z,k,D);if(V.transmission>0)Z.unshift(B);else if(V.transparent===!0)K.unshift(B);else $.unshift(B)}function N(F,G){if($.length>1)$.sort(F||cG);if(Z.length>1)Z.sort(G||OW);if(K.length>1)K.sort(G||OW)}function H(){for(let F=Q,G=J.length;F<G;F++){let V=J[F];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:X,push:W,unshift:q,finish:H,sort:N}}function nG(){let J=new WeakMap;function Q(Z,K){let X=J.get(Z),U;if(X===void 0)U=new RW,J.set(Z,[U]);else if(K>=X.length)U=new RW,X.push(U);else U=X[K];return U}function $(){J=new WeakMap}return{get:Q,dispose:$}}function sG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new w,color:new Q6};break;case"SpotLight":$={position:new w,direction:new w,color:new Q6,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new w,color:new Q6,distance:0,decay:0};break;case"HemisphereLight":$={direction:new w,skyColor:new Q6,groundColor:new Q6};break;case"RectAreaLight":$={color:new Q6,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Q.id]=$,$}}}function iG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var oG=0;function aG(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function rG(J){let Q=new sG,$=iG(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new w,X=new M6,U=new M6;function Y(q){let N=0,H=0,F=0,G=0,V=0,z=0,k=0,D=0,B=0,M=0,C=0,_=0,A=0,E=0,R=0,S=0;q.sort(aG);for(let P=0,y=q.length;P<y;P++){let j=q[P],f=j.color,p=j.intensity,u=j.distance,h=null;if(j.shadow&&j.shadow.map)if(j.shadow.map.texture.format===k7)h=j.shadow.map.texture;else h=j.shadow.map.depthTexture||j.shadow.map.texture;if(j.isAmbientLight)N+=f.r*p,H+=f.g*p,F+=f.b*p;else if(j.isSunLight){let i=Q.get(j);if(i.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let m=j.shadow,n=$.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize.copy(m.mapSize).multiply(m.getFrameExtents()),Z.sunShadow[V]=n,Z.sunShadowMap[V]=h;let F0=m.getViewportCount();for(let N0=0;N0<F0;N0++)Z.sunShadowMatrix[z+N0]=m.getMatrix(N0),Z.sunShadowCascade[z+N0]=m._cascadeData[N0];z+=F0,V++}Z.sun[G]=i,G++}else if(j.isDirectionalLight){let i=Q.get(j);if(i.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let m=j.shadow,n=$.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,Z.directionalShadow[k]=n,Z.directionalShadowMap[k]=h,Z.directionalShadowMatrix[k]=j.shadow.matrix,_++}Z.directional[k]=i,k++}else if(j.isSpotLight){let i=Q.get(j);i.position.setFromMatrixPosition(j.matrixWorld),i.color.copy(f).multiplyScalar(p),i.distance=u,i.coneCos=Math.cos(j.angle),i.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),i.decay=j.decay,Z.spot[B]=i;let m=j.shadow;if(j.map){if(Z.spotLightMap[R]=j.map,R++,m.updateMatrices(j),j.castShadow)S++}if(Z.spotLightMatrix[B]=m.matrix,j.castShadow){let n=$.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,Z.spotShadow[B]=n,Z.spotShadowMap[B]=h,E++}B++}else if(j.isRectAreaLight){let i=Q.get(j);i.color.copy(f).multiplyScalar(p),i.halfWidth.set(j.width*0.5,0,0),i.halfHeight.set(0,j.height*0.5,0),Z.rectArea[M]=i,M++}else if(j.isPointLight){let i=Q.get(j);if(i.color.copy(j.color).multiplyScalar(j.intensity),i.distance=j.distance,i.decay=j.decay,j.castShadow){let m=j.shadow,n=$.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,n.shadowCameraNear=m.camera.near,n.shadowCameraFar=m.camera.far,Z.pointShadow[D]=n,Z.pointShadowMap[D]=h,Z.pointShadowMatrix[D]=j.shadow.matrix,A++}Z.point[D]=i,D++}else if(j.isHemisphereLight){let i=Q.get(j);i.skyColor.copy(j.color).multiplyScalar(p),i.groundColor.copy(j.groundColor).multiplyScalar(p),Z.hemi[C]=i,C++}}if(M>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=C0.LTC_FLOAT_1,Z.rectAreaLTC2=C0.LTC_FLOAT_2;else Z.rectAreaLTC1=C0.LTC_HALF_1,Z.rectAreaLTC2=C0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=H,Z.ambient[2]=F;let g=Z.hash;if(g.sunLength!==G||g.directionalLength!==k||g.pointLength!==D||g.spotLength!==B||g.rectAreaLength!==M||g.hemiLength!==C||g.numSunShadows!==V||g.numDirectionalShadows!==_||g.numPointShadows!==A||g.numSpotShadows!==E||g.numSpotMaps!==R)Z.sun.length=G,Z.directional.length=k,Z.spot.length=B,Z.rectArea.length=M,Z.point.length=D,Z.hemi.length=C,Z.sunShadow.length=V,Z.sunShadowMap.length=V,Z.sunShadowMatrix.length=z,Z.sunShadowCascade.length=z,Z.directionalShadow.length=_,Z.directionalShadowMap.length=_,Z.directionalShadowMatrix.length=_,Z.pointShadow.length=A,Z.pointShadowMap.length=A,Z.pointShadowMatrix.length=A,Z.spotShadow.length=E,Z.spotShadowMap.length=E,Z.spotLightMatrix.length=E+R-S,Z.spotLightMap.length=R,Z.numSpotLightShadowsWithMaps=S,g.sunLength=G,g.directionalLength=k,g.pointLength=D,g.spotLength=B,g.rectAreaLength=M,g.hemiLength=C,g.numSunShadows=V,g.numDirectionalShadows=_,g.numPointShadows=A,g.numSpotShadows=E,g.numSpotMaps=R,Z.version=oG++}function W(q,N){let H=0,F=0,G=0,V=0,z=0,k=0,D=N.matrixWorldInverse;for(let B=0,M=q.length;B<M;B++){let C=q[B];if(C.isSunLight){let _=Z.sun[H];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(D),H++}else if(C.isDirectionalLight){let _=Z.directional[F];_.direction.setFromMatrixPosition(C.matrixWorld),K.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(K),_.direction.transformDirection(D),F++}else if(C.isSpotLight){let _=Z.spot[V];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(D),_.direction.setFromMatrixPosition(C.matrixWorld),K.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(K),_.direction.transformDirection(D),V++}else if(C.isRectAreaLight){let _=Z.rectArea[z];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(D),U.identity(),X.copy(C.matrixWorld),X.premultiply(D),U.extractRotation(X),_.halfWidth.set(C.width*0.5,0,0),_.halfHeight.set(0,C.height*0.5,0),_.halfWidth.applyMatrix4(U),_.halfHeight.applyMatrix4(U),z++}else if(C.isPointLight){let _=Z.point[G];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(D),G++}else if(C.isHemisphereLight){let _=Z.hemi[k];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(D),k++}}}return{setup:Y,setupView:W,state:Z}}function BW(J){let Q=new rG(J),$=[],Z=[],K=[];function X(H){N.camera=H,$.length=0,Z.length=0,K.length=0}function U(H){if(H.isLightProbeGrid)K.push(H);else $.push(H)}function Y(H){Z.push(H)}function W(){Q.setup($),K.sort((H,F)=>H.priority-F.priority||H.id-F.id)}function q(H){Q.setupView($,H)}let N={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:X,state:N,setupLights:W,setupLightsView:q,pushLight:U,pushShadow:Y}}function tG(J){let Q=new WeakMap;function $(K,X=0){let U=Q.get(K),Y;if(U===void 0)Y=new BW(J),Q.set(K,[Y]);else if(X>=U.length)Y=new BW(J),U.push(Y);else Y=U[X];return Y}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var eG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JV=`uniform sampler2D shadow_pass;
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
}`,QV=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],$V=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],MW=new M6,UQ=new w,V5=new w;function ZV(J,Q,$){let Z=new q7,K=new r,X=new r,U=new h6,Y=new rK,W=new tK,q={},N=$.maxTextureSize,H={[QJ]:k8,[k8]:QJ,[W8]:W8},F=new j9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new r},radius:{value:4}},vertexShader:eG,fragmentShader:JV}),G=F.clone();G.defines.HORIZONTAL_PASS=1;let V=new d6;V.setAttribute("position",new K8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let z=new q0(V,F),k=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F7;let D=this.type;this.render=function(A,E,R){if(k.enabled===!1)return;if(k.autoUpdate===!1&&k.needsUpdate===!1)return;if(A.length===0)return;if(this.type===sX)i0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=F7;let S=J.getRenderTarget(),g=J.getActiveCubeFace(),P=J.getActiveMipmapLevel(),y=J.state;if(y.setBlending(H7),y.buffers.depth.getReversed()===!0)y.buffers.color.setClear(0,0,0,0);else y.buffers.color.setClear(1,1,1,1);y.buffers.depth.setTest(!0),y.setScissorTest(!1);let j=D!==this.type;if(j)E.traverse(function(f){if(f.material)if(Array.isArray(f.material))f.material.forEach((p)=>p.needsUpdate=!0);else f.material.needsUpdate=!0});for(let f=0,p=A.length;f<p;f++){let u=A[f],h=u.shadow;if(h===void 0){i0("WebGLShadowMap:",u,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;K.copy(h.mapSize);let i=h.getFrameExtents();if(K.multiply(i),X.copy(h.mapSize),K.x>N||K.y>N){if(K.x>N)X.x=Math.floor(N/i.x),K.x=X.x*i.x,h.mapSize.x=X.x;if(K.y>N)X.y=Math.floor(N/i.y),K.y=X.y*i.y,h.mapSize.y=X.y}let m=J.state.buffers.depth.getReversed();if(h.camera._reversedDepth=m,h.map===null||j===!0){if(h.map!==null){if(h.map.depthTexture!==null)h.map.depthTexture.dispose(),h.map.depthTexture=null;h.map.dispose()}if(this.type===JJ){if(u.isPointLight){i0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}h.map=new x8(K.x,K.y,{format:k7,type:N9,minFilter:f8,magFilter:f8,generateMipmaps:!1}),h.map.texture.name=u.name+".shadowMap",h.map.depthTexture=new o9(K.x,K.y,y8),h.map.depthTexture.name=u.name+".shadowMapDepth",h.map.depthTexture.format=D7,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=_8,h.map.depthTexture.magFilter=_8}else{if(u.isPointLight)h.map=new j$(K.x),h.map.depthTexture=new V$(K.x,c9);else h.map=new x8(K.x,K.y),h.map.depthTexture=new o9(K.x,K.y,c9);if(h.map.depthTexture.name=u.name+".shadowMap",h.map.depthTexture.format=D7,this.type===F7)h.map.depthTexture.compareFunction=m?jK:SK,h.map.depthTexture.minFilter=f8,h.map.depthTexture.magFilter=f8;else h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=_8,h.map.depthTexture.magFilter=_8}h.camera.updateProjectionMatrix()}if(h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==K.x||h.map.height!==K.y))h.map.setSize(K.x,K.y);let n=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();if(u.isPointLight!==!0)h.updateMatrices(u,R);let F0=(h.camera.layers.mask&4294967294)!==0?h.camera.layers:R.layers;for(let N0=0;N0<n;N0++){let s=h.getCamera(N0);if(u.isPointLight){let{camera:Q0,matrix:w0}=h,f0=u.distance||Q0.far;if(f0!==Q0.far)Q0.far=f0,Q0.updateProjectionMatrix();UQ.setFromMatrixPosition(u.matrixWorld),Q0.position.copy(UQ),V5.copy(Q0.position),V5.add(QV[N0]),Q0.up.copy($V[N0]),Q0.lookAt(V5),Q0.updateMatrixWorld(),w0.makeTranslation(-UQ.x,-UQ.y,-UQ.z),MW.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),h._frustum.setFromProjectionMatrix(MW,Q0.coordinateSystem,Q0.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)J.setRenderTarget(h.map,N0),J.clear();else{if(N0===0)J.setRenderTarget(h.map),J.clear();let Q0=h.getViewport(N0);U.set(X.x*Q0.x,X.y*Q0.y,X.x*Q0.z,X.y*Q0.w),y.viewport(U)}Z=h.getFrustum(N0),C(E,R,s,u,F0,this.type)}if(h.isPointLightShadow!==!0&&this.type===JJ)B(h,R);h.needsUpdate=!1}D=this.type,k.needsUpdate=!1,J.setRenderTarget(S,g,P)};function B(A,E){let R=Q.update(z);if(F.defines.VSM_SAMPLES!==A.blurSamples)F.defines.VSM_SAMPLES=A.blurSamples,G.defines.VSM_SAMPLES=A.blurSamples,F.needsUpdate=!0,G.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new x8(K.x,K.y,{format:k7,type:N9});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);F.uniforms.shadow_pass.value=A.map.depthTexture,F.uniforms.resolution.value.set(A.map.width,A.map.height),F.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(E,null,R,F,z,null),G.uniforms.shadow_pass.value=A.mapPass.texture,G.uniforms.resolution.value.set(A.map.width,A.map.height),G.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(E,null,R,G,z,null)}function M(A,E,R,S){let g=null,P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)g=P;else if(g=R.isPointLight===!0?W:Y,J.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let y=g.uuid,j=E.uuid,f=q[y];if(f===void 0)f={},q[y]=f;let p=f[j];if(p===void 0)p=g.clone(),f[j]=p,E.addEventListener("dispose",_);g=p}if(g.visible=E.visible,g.wireframe=E.wireframe,S===JJ)g.side=E.shadowSide!==null?E.shadowSide:E.side;else g.side=E.shadowSide!==null?E.shadowSide:H[E.side];if(g.alphaMap=E.alphaMap,g.alphaTest=E.alphaToCoverage===!0?0.5:E.alphaTest,g.map=E.map,g.clipShadows=E.clipShadows,g.clippingPlanes=E.clippingPlanes,g.clipIntersection=E.clipIntersection,g.displacementMap=E.displacementMap,g.displacementScale=E.displacementScale,g.displacementBias=E.displacementBias,g.wireframeLinewidth=E.wireframeLinewidth,g.linewidth=E.linewidth,R.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let y=J.properties.get(g);y.light=R}return g}function C(A,E,R,S,g,P){if(A.visible===!1)return;if(A.layers.test(g)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&P===JJ)&&(!A.frustumCulled||A.intersectsFrustum(Z))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let f=Q.update(A),p=A.material;if(Array.isArray(p)){let u=f.groups;for(let h=0,i=u.length;h<i;h++){let m=u[h],n=p[m.materialIndex];if(n&&n.visible){let F0=M(A,n,S,P);A.onBeforeShadow(J,A,E,R,f,F0,m),J.renderBufferDirect(R,null,f,F0,A,m),A.onAfterShadow(J,A,E,R,f,F0,m)}}}else if(p.visible){let u=M(A,p,S,P);A.onBeforeShadow(J,A,E,R,f,u,null),J.renderBufferDirect(R,null,f,u,A,null),A.onAfterShadow(J,A,E,R,f,u,null)}}}let j=A.children;for(let f=0,p=j.length;f<p;f++)C(j[f],E,R,S,g,P)}function _(A){A.target.removeEventListener("dispose",_);for(let R in q){let S=q[R],g=A.target.uuid;if(g in S)S[g].dispose(),delete S[g]}}}function KV(J,Q){function $(){let v=!1,t=new h6,X0=null,H0=new h6(0,0,0,0);return{setMask:function(M0){if(X0!==M0&&!v)J.colorMask(M0,M0,M0,M0),X0=M0},setLocked:function(M0){v=M0},setClear:function(M0,I0,j0,k0,U6){if(U6===!0)M0*=k0,I0*=k0,j0*=k0;if(t.set(M0,I0,j0,k0),H0.equals(t)===!1)J.clearColor(M0,I0,j0,k0),H0.copy(t)},reset:function(){v=!1,X0=null,H0.set(-1,0,0,0)}}}function Z(){let v=!1,t=!1,X0=null,H0=null,M0=null;return{setReversed:function(I0){if(t!==I0){let j0=Q.get("EXT_clip_control");if(I0)j0.clipControlEXT(j0.LOWER_LEFT_EXT,j0.ZERO_TO_ONE_EXT);else j0.clipControlEXT(j0.LOWER_LEFT_EXT,j0.NEGATIVE_ONE_TO_ONE_EXT);t=I0;let k0=M0;M0=null,this.setClear(k0)}},getReversed:function(){return t},setTest:function(I0){if(I0)A0(J.DEPTH_TEST);else B6(J.DEPTH_TEST)},setMask:function(I0){if(X0!==I0&&!v)J.depthMask(I0),X0=I0},setFunc:function(I0){if(t)I0=uU[I0];if(H0!==I0){switch(I0){case VU:J.depthFunc(J.NEVER);break;case DU:J.depthFunc(J.ALWAYS);break;case kU:J.depthFunc(J.LESS);break;case xZ:J.depthFunc(J.LEQUAL);break;case EU:J.depthFunc(J.EQUAL);break;case zU:J.depthFunc(J.GEQUAL);break;case LU:J.depthFunc(J.GREATER);break;case OU:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}H0=I0}},setLocked:function(I0){v=I0},setClear:function(I0){if(M0!==I0){if(M0=I0,t)I0=1-I0;J.clearDepth(I0)}},reset:function(){v=!1,X0=null,H0=null,M0=null,t=!1}}}function K(){let v=!1,t=null,X0=null,H0=null,M0=null,I0=null,j0=null,k0=null,U6=null;return{setTest:function(g0){if(!v)if(g0)A0(J.STENCIL_TEST);else B6(J.STENCIL_TEST)},setMask:function(g0){if(t!==g0&&!v)J.stencilMask(g0),t=g0},setFunc:function(g0,P0,F6){if(X0!==g0||H0!==P0||M0!==F6)J.stencilFunc(g0,P0,F6),X0=g0,H0=P0,M0=F6},setOp:function(g0,P0,F6){if(I0!==g0||j0!==P0||k0!==F6)J.stencilOp(g0,P0,F6),I0=g0,j0=P0,k0=F6},setLocked:function(g0){v=g0},setClear:function(g0){if(U6!==g0)J.clearStencil(g0),U6=g0},reset:function(){v=!1,t=null,X0=null,H0=null,M0=null,I0=null,j0=null,k0=null,U6=null}}}let X=new $,U=new Z,Y=new K,W={},q=new WeakMap,N={},H={},F={},G=new WeakMap,V=[],z=null,k=!1,D=null,B=null,M=null,C=null,_=null,A=null,E=null,R=new Q6(0,0,0),S=0,g=!1,P=null,y=null,j=null,f=null,p=null,u=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,i=0,m=J.getParameter(J.VERSION);if(m.indexOf("WebGL")!==-1)i=parseFloat(/^WebGL (\d)/.exec(m)[1]),h=i>=1;else if(m.indexOf("OpenGL ES")!==-1)i=parseFloat(/^OpenGL ES (\d)/.exec(m)[1]),h=i>=2;let n=null,F0={},N0=J.getParameter(J.SCISSOR_BOX),s=J.getParameter(J.VIEWPORT),Q0=new h6().fromArray(N0),w0=new h6().fromArray(s);function f0(v,t,X0,H0){let M0=new Uint8Array(4),I0=J.createTexture();J.bindTexture(v,I0),J.texParameteri(v,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(v,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let j0=0;j0<X0;j0++)if(v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texImage3D(t,0,J.RGBA,1,1,H0,0,J.RGBA,J.UNSIGNED_BYTE,M0);else J.texImage2D(t+j0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,M0);return I0}let m0={};m0[J.TEXTURE_2D]=f0(J.TEXTURE_2D,J.TEXTURE_2D,1),m0[J.TEXTURE_CUBE_MAP]=f0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),m0[J.TEXTURE_2D_ARRAY]=f0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),m0[J.TEXTURE_3D]=f0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),X.setClear(0,0,0,1),U.setClear(1),Y.setClear(0),A0(J.DEPTH_TEST),U.setFunc(xZ),u0(!1),p0(yZ),A0(J.CULL_FACE),T0(H7);function A0(v){if(N[v]!==!0)J.enable(v),N[v]=!0}function B6(v){if(N[v]!==!1)J.disable(v),N[v]=!1}function W6(v,t){if(v===J.FRAMEBUFFER){if(F[J.DRAW_FRAMEBUFFER]===t&&F[J.READ_FRAMEBUFFER]===t)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,t),F[J.DRAW_FRAMEBUFFER]=t,F[J.READ_FRAMEBUFFER]=t,!0}if(F[v]===t)return!1;return J.bindFramebuffer(v,t),F[v]=t,!0}function s0(v){if(v===J.FRAMEBUFFER)v=J.DRAW_FRAMEBUFFER;return F[v]||null}function O6(v,t){let X0=V,H0=!1;if(v){if(X0=G.get(t),X0===void 0)X0=[],G.set(t,X0);let M0=v.textures;if(X0.length!==M0.length||X0[0]!==J.COLOR_ATTACHMENT0){for(let I0=0,j0=M0.length;I0<j0;I0++)X0[I0]=J.COLOR_ATTACHMENT0+I0;X0.length=M0.length,H0=!0}}else if(X0[0]!==J.BACK)X0[0]=J.BACK,H0=!0;if(H0)J.drawBuffers(X0)}function K0(v){if(z!==v)return J.useProgram(v),z=v,!0;return!1}let G0={[$J]:J.FUNC_ADD,[oX]:J.FUNC_SUBTRACT,[aX]:J.FUNC_REVERSE_SUBTRACT};G0[rX]=J.MIN,G0[tX]=J.MAX;let D0={[eX]:J.ZERO,[JU]:J.ONE,[QU]:J.SRC_COLOR,[ZU]:J.SRC_ALPHA,[qU]:J.SRC_ALPHA_SATURATE,[WU]:J.DST_COLOR,[XU]:J.DST_ALPHA,[$U]:J.ONE_MINUS_SRC_COLOR,[KU]:J.ONE_MINUS_SRC_ALPHA,[YU]:J.ONE_MINUS_DST_COLOR,[UU]:J.ONE_MINUS_DST_ALPHA,[NU]:J.CONSTANT_COLOR,[FU]:J.ONE_MINUS_CONSTANT_COLOR,[HU]:J.CONSTANT_ALPHA,[GU]:J.ONE_MINUS_CONSTANT_ALPHA};function T0(v,t,X0,H0,M0,I0,j0,k0,U6,g0){if(v===H7){if(k===!0)B6(J.BLEND),k=!1;return}if(k===!1)A0(J.BLEND),k=!0;if(v!==iX){if(v!==D||g0!==g){if(B!==$J||_!==$J)J.blendEquation(J.FUNC_ADD),B=$J,_=$J;if(g0)switch(v){case gJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case I8:J.blendFunc(J.ONE,J.ONE);break;case hZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case bZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:n0("WebGLState: Invalid blending: ",v);break}else switch(v){case gJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case I8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case hZ:n0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bZ:n0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:n0("WebGLState: Invalid blending: ",v);break}M=null,C=null,A=null,E=null,R.set(0,0,0),S=0,D=v,g=g0}return}if(M0=M0||t,I0=I0||X0,j0=j0||H0,t!==B||M0!==_)J.blendEquationSeparate(G0[t],G0[M0]),B=t,_=M0;if(X0!==M||H0!==C||I0!==A||j0!==E)J.blendFuncSeparate(D0[X0],D0[H0],D0[I0],D0[j0]),M=X0,C=H0,A=I0,E=j0;if(k0.equals(R)===!1||U6!==S)J.blendColor(k0.r,k0.g,k0.b,U6),R.copy(k0),S=U6;D=v,g=!1}function S0(v,t){v.side===W8?B6(J.CULL_FACE):A0(J.CULL_FACE);let X0=v.side===k8;if(t)X0=!X0;u0(X0),v.blending===gJ&&v.transparent===!1?T0(H7):T0(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),U.setFunc(v.depthFunc),U.setTest(v.depthTest),U.setMask(v.depthWrite),X.setMask(v.colorWrite);let H0=v.stencilWrite;if(Y.setTest(H0),H0)Y.setMask(v.stencilWriteMask),Y.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),Y.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);N6(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?A0(J.SAMPLE_ALPHA_TO_COVERAGE):B6(J.SAMPLE_ALPHA_TO_COVERAGE)}function u0(v){if(P!==v){if(v)J.frontFace(J.CW);else J.frontFace(J.CCW);P=v}}function p0(v){if(v!==cX){if(A0(J.CULL_FACE),v!==y)if(v===yZ)J.cullFace(J.BACK);else if(v===nX)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else B6(J.CULL_FACE);y=v}function H6(v){if(v!==j){if(h)J.lineWidth(v);j=v}}function N6(v,t,X0){if(v){if(A0(J.POLYGON_OFFSET_FILL),f!==t||p!==X0){if(f=t,p=X0,U.getReversed())t=-t,X0=-X0;J.polygonOffset(t,X0)}}else B6(J.POLYGON_OFFSET_FILL)}function C6(v){if(v)A0(J.SCISSOR_TEST);else B6(J.SCISSOR_TEST)}function x(v){if(v===void 0)v=J.TEXTURE0+u-1;if(n!==v)J.activeTexture(v),n=v}function r6(v,t,X0){if(X0===void 0)if(n===null)X0=J.TEXTURE0+u-1;else X0=n;let H0=F0[X0];if(H0===void 0)H0={type:void 0,texture:void 0},F0[X0]=H0;if(H0.type!==v||H0.texture!==t){if(n!==X0)J.activeTexture(X0),n=X0;J.bindTexture(v,t||m0[v]),H0.type=v,H0.texture=t}}function K6(){let v=F0[n];if(v!==void 0&&v.type!==void 0)J.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function c6(){try{J.compressedTexImage2D(...arguments)}catch(v){n0("WebGLState:",v)}}function z0(){try{J.compressedTexImage3D(...arguments)}catch(v){n0("WebGLState:",v)}}function T6(){try{J.texSubImage2D(...arguments)}catch(v){n0("WebGLState:",v)}}function o0(){try{J.texSubImage3D(...arguments)}catch(v){n0("WebGLState:",v)}}function J6(){try{J.compressedTexSubImage2D(...arguments)}catch(v){n0("WebGLState:",v)}}function t6(){try{J.compressedTexSubImage3D(...arguments)}catch(v){n0("WebGLState:",v)}}function I(){try{J.texStorage2D(...arguments)}catch(v){n0("WebGLState:",v)}}function L(){try{J.texStorage3D(...arguments)}catch(v){n0("WebGLState:",v)}}function d(){try{J.texImage2D(...arguments)}catch(v){n0("WebGLState:",v)}}function W0(){try{J.texImage3D(...arguments)}catch(v){n0("WebGLState:",v)}}function J0(v){if(H[v]!==void 0)return H[v];else return J.getParameter(v)}function V0(v,t){if(H[v]!==t)J.pixelStorei(v,t),H[v]=t}function L0(v){if(Q0.equals(v)===!1)J.scissor(v.x,v.y,v.z,v.w),Q0.copy(v)}function a(v){if(w0.equals(v)===!1)J.viewport(v.x,v.y,v.z,v.w),w0.copy(v)}function e(v,t){let X0=q.get(t);if(X0===void 0)X0=new WeakMap,q.set(t,X0);let H0=X0.get(v);if(H0===void 0)H0=J.getUniformBlockIndex(t,v.name),J.uniformBlockBinding(t,H0,H0),X0.set(v,H0)}function E0(v,t,X0){let M0=q.get(t).get(v);if(W[M0]!==X0)J.bindBufferBase(J.UNIFORM_BUFFER,M0,X0),W[M0]=X0}function d0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),U.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},H={},n=null,F0={},F={},W={},G=new WeakMap,V=[],z=null,k=!1,D=null,B=null,M=null,C=null,_=null,A=null,E=null,R=new Q6(0,0,0),S=0,g=!1,P=null,y=null,j=null,f=null,p=null,Q0.set(0,0,J.canvas.width,J.canvas.height),w0.set(0,0,J.canvas.width,J.canvas.height),X.reset(),U.reset(),Y.reset()}return{buffers:{color:X,depth:U,stencil:Y},enable:A0,disable:B6,bindFramebuffer:W6,getBoundFramebuffer:s0,drawBuffers:O6,useProgram:K0,setBlending:T0,setMaterial:S0,setFlipSided:u0,setCullFace:p0,setLineWidth:H6,setPolygonOffset:N6,setScissorTest:C6,activeTexture:x,bindTexture:r6,unbindTexture:K6,compressedTexImage2D:c6,compressedTexImage3D:z0,texImage2D:d,texImage3D:W0,pixelStorei:V0,getParameter:J0,updateUBOMapping:e,uniformBlockBinding:E0,texStorage2D:I,texStorage3D:L,texSubImage2D:T6,texSubImage3D:o0,compressedTexSubImage2D:J6,compressedTexSubImage3D:t6,scissor:L0,viewport:a,reset:d0}}function XV(J,Q,$,Z,K,X,U){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,W=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new r,N=new WeakMap,H=new Set,F,G=new WeakMap,V=new Set,z=new FinalizationRegistry((I)=>V.delete(I)),k=!1;try{k=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function D(I,L){return k?new OffscreenCanvas(I,L):vJ("canvas")}function B(I,L,d){let W0=1,J0=t6(I);if(J0.width>d||J0.height>d)W0=d/Math.max(J0.width,J0.height);if(W0<1)if(typeof HTMLImageElement!=="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&I instanceof VideoFrame){let V0=Math.floor(W0*J0.width),L0=Math.floor(W0*J0.height);if(F===void 0)F=D(V0,L0);let a=L?D(V0,L0):F;return a.width=V0,a.height=L0,a.getContext("2d").drawImage(I,0,0,V0,L0),i0("WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+V0+"x"+L0+")."),a}else{if("data"in I)i0("WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return I}return I}function M(I){if(I.type===y8&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return I.generateMipmaps}function C(I){J.generateMipmap(I)}function _(I){if(I.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(I,L,d,W0,J0,V0=!1){if(I!==null){if(J[I]!==void 0)return J[I];i0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let L0;if(W0){if(L0=Q.get("EXT_texture_norm16"),!L0)i0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let a=L;if(L===J.RED){if(d===J.FLOAT)a=J.R32F;if(d===J.HALF_FLOAT)a=J.R16F;if(d===J.UNSIGNED_BYTE)a=J.R8;if(d===J.UNSIGNED_SHORT&&L0)a=L0.R16_EXT;if(d===J.SHORT&&L0)a=L0.R16_SNORM_EXT}if(L===J.RED_INTEGER){if(d===J.UNSIGNED_BYTE)a=J.R8UI;if(d===J.UNSIGNED_SHORT)a=J.R16UI;if(d===J.UNSIGNED_INT)a=J.R32UI;if(d===J.BYTE)a=J.R8I;if(d===J.SHORT)a=J.R16I;if(d===J.INT)a=J.R32I}if(L===J.RG){if(d===J.FLOAT)a=J.RG32F;if(d===J.HALF_FLOAT)a=J.RG16F;if(d===J.UNSIGNED_BYTE)a=J.RG8;if(d===J.UNSIGNED_SHORT&&L0)a=L0.RG16_EXT;if(d===J.SHORT&&L0)a=L0.RG16_SNORM_EXT}if(L===J.RG_INTEGER){if(d===J.UNSIGNED_BYTE)a=J.RG8UI;if(d===J.UNSIGNED_SHORT)a=J.RG16UI;if(d===J.UNSIGNED_INT)a=J.RG32UI;if(d===J.BYTE)a=J.RG8I;if(d===J.SHORT)a=J.RG16I;if(d===J.INT)a=J.RG32I}if(L===J.RGB_INTEGER){if(d===J.UNSIGNED_BYTE)a=J.RGB8UI;if(d===J.UNSIGNED_SHORT)a=J.RGB16UI;if(d===J.UNSIGNED_INT)a=J.RGB32UI;if(d===J.BYTE)a=J.RGB8I;if(d===J.SHORT)a=J.RGB16I;if(d===J.INT)a=J.RGB32I}if(L===J.RGBA_INTEGER){if(d===J.UNSIGNED_BYTE)a=J.RGBA8UI;if(d===J.UNSIGNED_SHORT)a=J.RGBA16UI;if(d===J.UNSIGNED_INT)a=J.RGBA32UI;if(d===J.BYTE)a=J.RGBA8I;if(d===J.SHORT)a=J.RGBA16I;if(d===J.INT)a=J.RGBA32I}if(L===J.RGB){if(d===J.UNSIGNED_SHORT&&L0)a=L0.RGB16_EXT;if(d===J.SHORT&&L0)a=L0.RGB16_SNORM_EXT;if(d===J.UNSIGNED_INT_5_9_9_9_REV)a=J.RGB9_E5;if(d===J.UNSIGNED_INT_10F_11F_11F_REV)a=J.R11F_G11F_B10F}if(L===J.RGBA){let e=V0?TK:z6.getTransfer(J0);if(d===J.FLOAT)a=J.RGBA32F;if(d===J.HALF_FLOAT)a=J.RGBA16F;if(d===J.UNSIGNED_BYTE)a=e===f6?J.SRGB8_ALPHA8:J.RGBA8;if(d===J.UNSIGNED_SHORT&&L0)a=L0.RGBA16_EXT;if(d===J.SHORT&&L0)a=L0.RGBA16_SNORM_EXT;if(d===J.UNSIGNED_SHORT_4_4_4_4)a=J.RGBA4;if(d===J.UNSIGNED_SHORT_5_5_5_1)a=J.RGB5_A1}if(a===J.R16F||a===J.R32F||a===J.RG16F||a===J.RG32F||a===J.RGBA16F||a===J.RGBA32F)Q.get("EXT_color_buffer_float");return a}function E(I,L){let d;if(I){if(L===null||L===c9||L===V7)d=J.DEPTH24_STENCIL8;else if(L===y8)d=J.DEPTH32F_STENCIL8;else if(L===lJ)d=J.DEPTH24_STENCIL8,i0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(L===null||L===c9||L===V7)d=J.DEPTH_COMPONENT24;else if(L===y8)d=J.DEPTH_COMPONENT32F;else if(L===lJ)d=J.DEPTH_COMPONENT16;return d}function R(I,L){if(M(I)===!0||I.isFramebufferTexture&&I.minFilter!==_8&&I.minFilter!==f8)return Math.log2(Math.max(L.width,L.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return L.mipmaps.length;else return 1}function S(I){let L=new WeakRef(I);Z.get(I).__ref=L,V.add(L),z.register(I,L,L)}function g(I){let L=Z.get(I).__ref;if(L===void 0)return;V.delete(L),z.unregister(L)}function P(I){j(I.target)}function y(I){f(I.target)}function j(I){if(I.removeEventListener("dispose",P),g(I),u(I),I.isVideoTexture)N.delete(I);if(I.isHTMLTexture)H.delete(I)}function f(I){I.removeEventListener("dispose",y),g(I),i(I)}function p(){for(let I of V){let L=I.deref();if(L===void 0)continue;if(L.isRenderTarget===!0)f(L);else j(L)}V.clear(),H.clear()}function u(I){let L=Z.get(I);if(L.__webglInit===void 0)return;let d=I.source,W0=G.get(d);if(W0){let J0=W0[L.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)h(I);if(Object.keys(W0).length===0)G.delete(d)}Z.remove(I)}function h(I){let L=Z.get(I);J.deleteTexture(L.__webglTexture);let d=I.source,W0=G.get(d);delete W0[L.__cacheKey],U.memory.textures--}function i(I){let L=Z.get(I);if(L.__depthDisposeCallback)L.__depthDisposeCallback();let d=I.depthTexture;if(d&&d.renderTarget===I)j(d);if(I.isWebGLCubeRenderTarget)for(let J0=0;J0<6;J0++){if(Array.isArray(L.__webglFramebuffer[J0]))for(let V0=0;V0<L.__webglFramebuffer[J0].length;V0++)J.deleteFramebuffer(L.__webglFramebuffer[J0][V0]);else J.deleteFramebuffer(L.__webglFramebuffer[J0]);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer[J0])}else{if(Array.isArray(L.__webglFramebuffer))for(let J0=0;J0<L.__webglFramebuffer.length;J0++)J.deleteFramebuffer(L.__webglFramebuffer[J0]);else J.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer);if(L.__webglMultisampledFramebuffer)J.deleteFramebuffer(L.__webglMultisampledFramebuffer);if(L.__webglColorRenderbuffer){for(let J0=0;J0<L.__webglColorRenderbuffer.length;J0++)if(L.__webglColorRenderbuffer[J0])J.deleteRenderbuffer(L.__webglColorRenderbuffer[J0])}if(L.__webglDepthRenderbuffer)J.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let W0=I.textures;for(let J0=0,V0=W0.length;J0<V0;J0++){let L0=Z.get(W0[J0]);if(L0.__webglTexture)J.deleteTexture(L0.__webglTexture),U.memory.textures--;Z.remove(W0[J0])}Z.remove(I)}let m=0;function n(){m=0}function F0(){return m}function N0(I){m=I}function s(){let I=m;if(I>=K.maxTextures)i0("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+K.maxTextures);return m+=1,I}function Q0(I){let L=[];return L.push(I.wrapS),L.push(I.wrapT),L.push(I.wrapR||0),L.push(I.magFilter),L.push(I.minFilter),L.push(I.anisotropy),L.push(I.internalFormat),L.push(I.format),L.push(I.type),L.push(I.generateMipmaps),L.push(I.mipmapsAutoUpdate),L.push(I.premultiplyAlpha),L.push(I.flipY),L.push(I.unpackAlignment),L.push(I.colorSpace),L.join()}function w0(I,L){let d=Z.get(I);if(I.isVideoTexture)o0(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&d.__version!==I.version){let W0=I.image;if(W0===null)i0("WebGLRenderer: Texture marked for update but no image data found.");else if(W0.complete===!1)i0("WebGLRenderer: Texture marked for update but image is incomplete");else{T0(d,I,L);return}}else if(I.isExternalTexture)d.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,d.__webglTexture,J.TEXTURE0+L)}function f0(I,L){let d=Z.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&d.__version!==I.version){T0(d,I,L);return}else if(I.isExternalTexture)d.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,d.__webglTexture,J.TEXTURE0+L)}function m0(I,L){let d=Z.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&d.__version!==I.version){T0(d,I,L);return}$.bindTexture(J.TEXTURE_3D,d.__webglTexture,J.TEXTURE0+L)}function A0(I,L){let d=Z.get(I);if(I.version>0&&d.__version!==I.version){S0(d,I,L);return}$.bindTexture(J.TEXTURE_CUBE_MAP,d.__webglTexture,J.TEXTURE0+L)}let B6={[dJ]:J.REPEAT,[rQ]:J.CLAMP_TO_EDGE,[PU]:J.MIRRORED_REPEAT},W6={[_8]:J.NEAREST,[tQ]:J.NEAREST_MIPMAP_NEAREST,[cZ]:J.NEAREST_MIPMAP_LINEAR,[f8]:J.LINEAR,[CU]:J.LINEAR_MIPMAP_NEAREST,[ZJ]:J.LINEAR_MIPMAP_LINEAR},s0={[fU]:J.NEVER,[vK]:J.ALWAYS,[yU]:J.LESS,[SK]:J.LEQUAL,[hU]:J.EQUAL,[jK]:J.GEQUAL,[bU]:J.GREATER,[xU]:J.NOTEQUAL};function O6(I,L){let{magFilter:d,minFilter:W0}=L;if(L.type===y8&&L.format!==D7&&L.format!==A9&&Q.has("OES_texture_float_linear")===!1){if(d!==_8||W0!==_8&&W0!==tQ)Y9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");d=_8,W0=W0!==_8&&W0!==f8&&L.mipmaps.length>0?tQ:_8}if(J.texParameteri(I,J.TEXTURE_WRAP_S,B6[L.wrapS]),J.texParameteri(I,J.TEXTURE_WRAP_T,B6[L.wrapT]),I===J.TEXTURE_3D||I===J.TEXTURE_2D_ARRAY)J.texParameteri(I,J.TEXTURE_WRAP_R,B6[L.wrapR]);if(J.texParameteri(I,J.TEXTURE_MAG_FILTER,W6[d]),J.texParameteri(I,J.TEXTURE_MIN_FILTER,W6[W0]),L.compareFunction)J.texParameteri(I,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(I,J.TEXTURE_COMPARE_FUNC,s0[L.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===_8)return;if(L.minFilter!==cZ&&L.minFilter!==ZJ)return;if(L.type===y8&&Q.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||Z.get(L).__currentAnisotropy){let J0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(I,J0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,K.getMaxAnisotropy())),Z.get(L).__currentAnisotropy=L.anisotropy}}}function K0(I,L){let d=!1;if(I.__webglInit===void 0)I.__webglInit=!0,L.addEventListener("dispose",P),S(L);let W0=L.source,J0=G.get(W0);if(J0===void 0)J0={},G.set(W0,J0);let V0=Q0(L);if(V0!==I.__cacheKey){if(J0[V0]===void 0)J0[V0]={texture:J.createTexture(),usedTimes:0},U.memory.textures++,d=!0;J0[V0].usedTimes++;let L0=J0[I.__cacheKey];if(L0!==void 0){if(J0[I.__cacheKey].usedTimes--,L0.usedTimes===0)h(L)}I.__cacheKey=V0,I.__webglTexture=J0[V0].texture}return d}function G0(I,L,d){return Math.floor(Math.floor(I/d)/L)}function D0(I,L,d,W0){let V0=I.updateRanges;if(V0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,L.width,L.height,d,W0,L.data);else{V0.sort((d0,v)=>d0.start-v.start);let L0=0;for(let d0=1;d0<V0.length;d0++){let v=V0[L0],t=V0[d0],X0=v.start+v.count,H0=G0(t.start,L.width,4),M0=G0(v.start,L.width,4);if(t.start<=X0+1&&H0===M0&&G0(t.start+t.count-1,L.width,4)===H0)v.count=Math.max(v.count,t.start+t.count-v.start);else++L0,V0[L0]=t}V0.length=L0+1;let a=$.getParameter(J.UNPACK_ROW_LENGTH),e=$.getParameter(J.UNPACK_SKIP_PIXELS),E0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,L.width);for(let d0=0,v=V0.length;d0<v;d0++){let t=V0[d0],X0=Math.floor(t.start/4),H0=Math.ceil(t.count/4),M0=X0%L.width,I0=Math.floor(X0/L.width),j0=H0,k0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,M0),$.pixelStorei(J.UNPACK_SKIP_ROWS,I0),$.texSubImage2D(J.TEXTURE_2D,0,M0,I0,j0,1,d,W0,L.data)}I.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,a),$.pixelStorei(J.UNPACK_SKIP_PIXELS,e),$.pixelStorei(J.UNPACK_SKIP_ROWS,E0)}}function T0(I,L,d){let W0=J.TEXTURE_2D;if(L.isDataArrayTexture||L.isCompressedArrayTexture)W0=J.TEXTURE_2D_ARRAY;if(L.isData3DTexture)W0=J.TEXTURE_3D;let J0=K0(I,L),V0=L.source;$.bindTexture(W0,I.__webglTexture,J.TEXTURE0+d);let L0=Z.get(V0);if(V0.version!==L0.__version||J0===!0){if($.activeTexture(J.TEXTURE0+d),(typeof ImageBitmap!=="undefined"&&L.image instanceof ImageBitmap)===!1){let k0=z6.getPrimaries(z6.workingColorSpace),U6=L.colorSpace===E7?null:z6.getPrimaries(L.colorSpace),g0=L.colorSpace===E7||k0===U6?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,g0)}$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment);let e=B(L.image,!1,K.maxTextureSize);e=J6(L,e);let E0=X.convert(L.format,L.colorSpace),d0=X.convert(L.type),v=A(L.internalFormat,E0,d0,L.normalized,L.colorSpace,L.isVideoTexture);O6(W0,L);let t,X0=L.mipmaps,H0=L.isVideoTexture!==!0,M0=L0.__version===void 0||J0===!0,I0=V0.dataReady,j0=R(L,e);if(L.isDepthTexture){if(v=E(L.format===A9,L.type),M0)if(H0)$.texStorage2D(J.TEXTURE_2D,1,v,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,v,e.width,e.height,0,E0,d0,null)}else if(L.isDataTexture)if(X0.length>0){if(H0&&M0)$.texStorage2D(J.TEXTURE_2D,j0,v,X0[0].width,X0[0].height);for(let k0=0,U6=X0.length;k0<U6;k0++)if(t=X0[k0],H0){if(I0)$.texSubImage2D(J.TEXTURE_2D,k0,0,0,t.width,t.height,E0,d0,t.data)}else $.texImage2D(J.TEXTURE_2D,k0,v,t.width,t.height,0,E0,d0,t.data);L.generateMipmaps=!1}else if(H0){if(M0)$.texStorage2D(J.TEXTURE_2D,j0,v,e.width,e.height);if(I0)D0(L,e,E0,d0)}else $.texImage2D(J.TEXTURE_2D,0,v,e.width,e.height,0,E0,d0,e.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){if(H0&&M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,j0,v,X0[0].width,X0[0].height,e.depth);for(let k0=0,U6=X0.length;k0<U6;k0++)if(t=X0[k0],L.format!==_9)if(E0!==null)if(H0){if(I0)if(L.layerUpdates.size>0){let g0=H5(t.width,t.height,L.format,L.type);for(let P0 of L.layerUpdates){let F6=t.data.subarray(P0*g0/t.data.BYTES_PER_ELEMENT,(P0+1)*g0/t.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,k0,0,0,P0,t.width,t.height,1,E0,F6)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,k0,0,0,0,t.width,t.height,e.depth,E0,t.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,k0,v,t.width,t.height,e.depth,0,t.data,0,0);else i0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(I0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,k0,0,0,0,t.width,t.height,e.depth,E0,d0,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,k0,v,t.width,t.height,e.depth,0,E0,d0,t.data);if(L.layerUpdates.size>0)L.clearLayerUpdates()}else{if(H0&&M0)$.texStorage2D(J.TEXTURE_2D,j0,v,X0[0].width,X0[0].height);for(let k0=0,U6=X0.length;k0<U6;k0++)if(t=X0[k0],L.format!==_9)if(E0!==null)if(H0){if(I0)$.compressedTexSubImage2D(J.TEXTURE_2D,k0,0,0,t.width,t.height,E0,t.data)}else $.compressedTexImage2D(J.TEXTURE_2D,k0,v,t.width,t.height,0,t.data);else i0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(I0)$.texSubImage2D(J.TEXTURE_2D,k0,0,0,t.width,t.height,E0,d0,t.data)}else $.texImage2D(J.TEXTURE_2D,k0,v,t.width,t.height,0,E0,d0,t.data)}else if(L.isDataArrayTexture)if(H0){if(M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,j0,v,e.width,e.height,e.depth);if(I0)if(L.layerUpdates.size>0){let k0=H5(e.width,e.height,L.format,L.type);for(let U6 of L.layerUpdates){let g0=e.data.subarray(U6*k0/e.data.BYTES_PER_ELEMENT,(U6+1)*k0/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,U6,e.width,e.height,1,E0,d0,g0)}L.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,E0,d0,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,v,e.width,e.height,e.depth,0,E0,d0,e.data);else if(L.isData3DTexture)if(H0){if(M0)$.texStorage3D(J.TEXTURE_3D,j0,v,e.width,e.height,e.depth);if(I0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,E0,d0,e.data)}else $.texImage3D(J.TEXTURE_3D,0,v,e.width,e.height,e.depth,0,E0,d0,e.data);else if(L.isFramebufferTexture){if(M0)if(H0)$.texStorage2D(J.TEXTURE_2D,j0,v,e.width,e.height);else{let{width:k0,height:U6}=e;for(let g0=0;g0<j0;g0++)$.texImage2D(J.TEXTURE_2D,g0,v,k0,U6,0,E0,d0,null),k0>>=1,U6>>=1}}else if(L.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let k0=J.canvas;if(k0.getAttribute("content")!=="drawable")k0.setAttribute("content","drawable");if(!e.hasAttribute("drawable"))e.setAttribute("drawable","");if(e.parentNode!==k0){k0.appendChild(e),H.add(L),k0.onpaint=(F6)=>{let s6=F6.changedElements;for(let S8 of H)if(s6.includes(S8.image))S8.needsUpdate=!0},k0.requestPaint();return}let U6;try{U6=k0.getElementImageDefaultSize(e)}catch(F6){if(F6.name!=="InvalidStateError")throw F6;k0.requestPaint();return}let g0=Math.ceil(U6.width),P0=Math.ceil(U6.height);if(g0===0||P0===0)return;if(M0||I.__width!==g0||I.__height!==P0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,g0,P0,0,J.RGBA,J.UNSIGNED_BYTE,null),I.__width=g0,I.__height=P0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,e,{width:g0,height:P0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(X0.length>0){if(H0&&M0){let k0=t6(X0[0]);$.texStorage2D(J.TEXTURE_2D,j0,v,k0.width,k0.height)}for(let k0=0,U6=X0.length;k0<U6;k0++)if(t=X0[k0],H0){if(I0)$.texSubImage2D(J.TEXTURE_2D,k0,0,0,E0,d0,t)}else $.texImage2D(J.TEXTURE_2D,k0,v,E0,d0,t);L.generateMipmaps=!1}else if(H0){if(M0){let k0=t6(e);$.texStorage2D(J.TEXTURE_2D,j0,v,k0.width,k0.height)}if(I0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,E0,d0,e)}else $.texImage2D(J.TEXTURE_2D,0,v,E0,d0,e);if(M(L)&&L.mipmapsAutoUpdate===!0)C(W0);if(L0.__version=V0.version,L.onUpdate)L.onUpdate(L)}I.__version=L.version}function S0(I,L,d){if(L.image.length!==6)return;let W0=K0(I,L),J0=L.source;$.bindTexture(J.TEXTURE_CUBE_MAP,I.__webglTexture,J.TEXTURE0+d);let V0=Z.get(J0);if(J0.version!==V0.__version||W0===!0){$.activeTexture(J.TEXTURE0+d);let L0=z6.getPrimaries(z6.workingColorSpace),a=L.colorSpace===E7?null:z6.getPrimaries(L.colorSpace),e=L.colorSpace===E7||L0===a?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let E0=L.isCompressedTexture||L.image[0].isCompressedTexture,d0=L.image[0]&&L.image[0].isDataTexture,v=[];for(let P0=0;P0<6;P0++){if(!E0&&!d0)v[P0]=B(L.image[P0],!0,K.maxCubemapSize);else v[P0]=d0?L.image[P0].image:L.image[P0];v[P0]=J6(L,v[P0])}let t=v[0],X0=X.convert(L.format,L.colorSpace),H0=X.convert(L.type),M0=A(L.internalFormat,X0,H0,L.normalized,L.colorSpace),I0=L.isVideoTexture!==!0,j0=V0.__version===void 0||W0===!0,k0=J0.dataReady,U6=R(L,t);O6(J.TEXTURE_CUBE_MAP,L);let g0;if(L.isDepthTexture){if(M0=E(L.format===A9,L.type),j0)if(I0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,M0,t.width,t.height);else for(let P0=0;P0<6;P0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,M0,t.width,t.height,0,X0,H0,null)}else if(E0){if(I0&&j0)$.texStorage2D(J.TEXTURE_CUBE_MAP,U6,M0,t.width,t.height);for(let P0=0;P0<6;P0++){g0=v[P0].mipmaps;for(let F6=0;F6<g0.length;F6++){let s6=g0[F6];if(L.format!==_9)if(X0!==null)if(I0){if(k0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,F6,0,0,s6.width,s6.height,X0,s6.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,F6,M0,s6.width,s6.height,0,s6.data);else i0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(I0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,F6,0,0,s6.width,s6.height,X0,H0,s6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,F6,M0,s6.width,s6.height,0,X0,H0,s6.data)}}}else{if(g0=L.mipmaps,I0&&j0){if(g0.length>0)U6++;let P0=t6(v[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,U6,M0,P0.width,P0.height)}for(let P0=0;P0<6;P0++)if(d0){if(I0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,0,0,v[P0].width,v[P0].height,X0,H0,v[P0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,M0,v[P0].width,v[P0].height,0,X0,H0,v[P0].data);for(let F6=0;F6<g0.length;F6++){let S8=g0[F6].image[P0].image;if(I0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,F6+1,0,0,S8.width,S8.height,X0,H0,S8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,F6+1,M0,S8.width,S8.height,0,X0,H0,S8.data)}}else{if(I0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,0,0,X0,H0,v[P0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,M0,X0,H0,v[P0]);for(let F6=0;F6<g0.length;F6++){let s6=g0[F6];if(I0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,F6+1,0,0,X0,H0,s6.image[P0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,F6+1,M0,X0,H0,s6.image[P0])}}}if(M(L)&&L.mipmapsAutoUpdate===!0)C(J.TEXTURE_CUBE_MAP);if(V0.__version=J0.version,L.onUpdate)L.onUpdate(L)}I.__version=L.version}function u0(I,L,d,W0,J0,V0){let L0=X.convert(d.format,d.colorSpace),a=X.convert(d.type),e=A(d.internalFormat,L0,a,d.normalized,d.colorSpace),E0=Z.get(L),d0=Z.get(d);if(d0.__renderTarget=L,!E0.__hasExternalTextures){let v=Math.max(1,L.width>>V0),t=Math.max(1,L.height>>V0);if(J0===J.TEXTURE_3D||J0===J.TEXTURE_2D_ARRAY)$.texImage3D(J0,V0,e,v,t,L.depth,0,L0,a,null);else $.texImage2D(J0,V0,e,v,t,0,L0,a,null)}if($.bindFramebuffer(J.FRAMEBUFFER,I),T6(L))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,W0,J0,d0.__webglTexture,0,z0(L));else if(J0===J.TEXTURE_2D||J0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,W0,J0,d0.__webglTexture,V0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function p0(I,L,d){if(J.bindRenderbuffer(J.RENDERBUFFER,I),L.depthBuffer){let W0=L.depthTexture,J0=W0&&W0.isDepthTexture?W0.type:null,V0=E(L.stencilBuffer,J0),L0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(T6(L))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,z0(L),V0,L.width,L.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,z0(L),V0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,V0,L.width,L.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,L0,J.RENDERBUFFER,I)}else{let W0=L.textures;for(let J0=0;J0<W0.length;J0++){let V0=W0[J0],L0=X.convert(V0.format,V0.colorSpace),a=X.convert(V0.type),e=A(V0.internalFormat,L0,a,V0.normalized,V0.colorSpace);if(T6(L))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,z0(L),e,L.width,L.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,z0(L),e,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,e,L.width,L.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function H6(I,L,d){let W0=L.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,I),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J0=Z.get(L.depthTexture);J0.__renderTarget=L;let V0=W0?L.depthTexture.image[0]:L.depthTexture.image;if(!J0.__webglTexture||V0.width!==L.width||V0.height!==L.height)V0.width=L.width,V0.height=L.height,L.depthTexture.needsUpdate=!0;if(W0)A0(L.depthTexture,0);else w0(L.depthTexture,0);let L0=J0.__webglTexture,a=z0(L),e=W0?J.TEXTURE_CUBE_MAP_POSITIVE_X+d:J.TEXTURE_2D,E0=L.depthTexture.format===A9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(L.depthTexture.format===D7)if(T6(L))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,E0,e,L0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,E0,e,L0,0);else if(L.depthTexture.format===A9)if(T6(L))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,E0,e,L0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,E0,e,L0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function N6(I){let L=Z.get(I),d=I.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==I.depthTexture){let W0=I.depthTexture;if(L.__depthDisposeCallback)L.__depthDisposeCallback();if(W0){let J0=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,W0.removeEventListener("dispose",J0)};W0.addEventListener("dispose",J0),L.__depthDisposeCallback=J0}L.__boundDepthTexture=W0}if(I.depthTexture&&!L.__autoAllocateDepthBuffer)if(d)for(let W0=0;W0<6;W0++)H6(L.__webglFramebuffer[W0],I,W0);else if(I.texture.mipmaps.length>0)H6(L.__webglFramebuffer[0],I,0);else H6(L.__webglFramebuffer,I,0);else if(d){L.__webglDepthbuffer=[];for(let W0=0;W0<6;W0++)if($.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[W0]),L.__webglDepthbuffer[W0]===void 0)L.__webglDepthbuffer[W0]=J.createRenderbuffer(),p0(L.__webglDepthbuffer[W0],I,!1);else{let J0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,V0=L.__webglDepthbuffer[W0];J.bindRenderbuffer(J.RENDERBUFFER,V0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,V0)}}else{if(I.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer);if(L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=J.createRenderbuffer(),p0(L.__webglDepthbuffer,I,!1);else{let J0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,V0=L.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,V0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,V0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function C6(I,L,d){let W0=Z.get(I);if(L!==void 0)u0(W0.__webglFramebuffer,I,I.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(d!==void 0)N6(I)}function x(I){let L=I.texture,d=Z.get(I),W0=Z.get(L);I.addEventListener("dispose",y),S(I);let J0=I.textures,V0=I.isWebGLCubeRenderTarget===!0,L0=J0.length>1;if(!L0){if(W0.__webglTexture===void 0)W0.__webglTexture=J.createTexture();W0.__version=L.version,U.memory.textures++}if(V0){d.__webglFramebuffer=[];for(let a=0;a<6;a++)if(L.mipmaps.length>0){d.__webglFramebuffer[a]=[];for(let e=0;e<L.mipmaps.length;e++)d.__webglFramebuffer[a][e]=J.createFramebuffer()}else d.__webglFramebuffer[a]=J.createFramebuffer()}else{if(L.mipmaps.length>0){d.__webglFramebuffer=[];for(let a=0;a<L.mipmaps.length;a++)d.__webglFramebuffer[a]=J.createFramebuffer()}else d.__webglFramebuffer=J.createFramebuffer();if(L0)for(let a=0,e=J0.length;a<e;a++){let E0=Z.get(J0[a]);if(E0.__webglTexture===void 0)E0.__webglTexture=J.createTexture(),U.memory.textures++}if(I.samples>0&&T6(I)===!1){d.__webglMultisampledFramebuffer=J.createFramebuffer(),d.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,d.__webglMultisampledFramebuffer);for(let a=0;a<J0.length;a++){let e=J0[a];d.__webglColorRenderbuffer[a]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,d.__webglColorRenderbuffer[a]);let E0=X.convert(e.format,e.colorSpace),d0=X.convert(e.type),v=A(e.internalFormat,E0,d0,e.normalized,e.colorSpace,I.isXRRenderTarget===!0),t=z0(I);J.renderbufferStorageMultisample(J.RENDERBUFFER,t,v,I.width,I.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+a,J.RENDERBUFFER,d.__webglColorRenderbuffer[a])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),I.depthBuffer)d.__webglDepthRenderbuffer=J.createRenderbuffer(),p0(d.__webglDepthRenderbuffer,I,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(V0){$.bindTexture(J.TEXTURE_CUBE_MAP,W0.__webglTexture),O6(J.TEXTURE_CUBE_MAP,L);for(let a=0;a<6;a++)if(L.mipmaps.length>0)for(let e=0;e<L.mipmaps.length;e++)u0(d.__webglFramebuffer[a][e],I,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+a,e);else u0(d.__webglFramebuffer[a],I,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0);if(M(L))C(J.TEXTURE_CUBE_MAP);else if(L.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}else if(L0){for(let a=0,e=J0.length;a<e;a++){let E0=J0[a],d0=Z.get(E0),v=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)v=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(v,d0.__webglTexture),O6(v,E0),u0(d.__webglFramebuffer,I,E0,J.COLOR_ATTACHMENT0+a,v,0),M(E0))C(v)}$.unbindTexture()}else{let a=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)a=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(a,W0.__webglTexture),O6(a,L),L.mipmaps.length>0)for(let e=0;e<L.mipmaps.length;e++)u0(d.__webglFramebuffer[e],I,L,J.COLOR_ATTACHMENT0,a,e);else u0(d.__webglFramebuffer,I,L,J.COLOR_ATTACHMENT0,a,0);if(M(L))C(a);else if(L.mipmaps.length>0)J.texParameteri(a,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}if(I.depthBuffer)N6(I)}function r6(I){let L=I.textures;for(let d=0,W0=L.length;d<W0;d++){let J0=L[d];if(M(J0)&&J0.mipmapsAutoUpdate===!0){let V0=_(I),L0=Z.get(J0).__webglTexture;$.bindTexture(V0,L0),C(V0),$.unbindTexture()}}}let K6=[];function c6(I){if(I.samples>0){if(T6(I)===!1){let{textures:L,width:d,height:W0}=I,J0=J.COLOR_BUFFER_BIT,V0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,L0=Z.get(I),a=L.length>1;if(a)for(let E0=0;E0<L.length;E0++)$.bindFramebuffer(J.FRAMEBUFFER,L0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,L0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,L0.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,L0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,L0.__webglFramebuffer);for(let E0=0;E0<L.length;E0++){if(I.resolveDepthBuffer){if(I.depthBuffer)J0|=J.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)J0|=J.STENCIL_BUFFER_BIT}if(a){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,L0.__webglColorRenderbuffer[E0]);let d0=Z.get(L[E0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,d0,0)}if(J.blitFramebuffer(0,0,d,W0,0,0,d,W0,J0,J.NEAREST),W===!0){if(K6.length=0,K6.push(J.COLOR_ATTACHMENT0+E0),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)K6.push(V0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,K6)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),a)for(let E0=0;E0<L.length;E0++){$.bindFramebuffer(J.FRAMEBUFFER,L0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.RENDERBUFFER,L0.__webglColorRenderbuffer[E0]);let d0=Z.get(L[E0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,L0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.TEXTURE_2D,d0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,L0.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&W){let L=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[L])}}}function z0(I){return Math.min(K.maxSamples,I.samples)}function T6(I){let L=Z.get(I);return I.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function o0(I){let L=U.render.frame;if(N.get(I)!==L)N.set(I,L),I.update()}function J6(I,L){let{colorSpace:d,format:W0,type:J0}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return L;if(d!==AK&&d!==E7)if(z6.getTransfer(d)===f6){if(W0!==_9||J0!==t8)i0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else n0("WebGLTextures: Unsupported texture color space:",d);return L}function t6(I){if(typeof HTMLImageElement!=="undefined"&&I instanceof HTMLImageElement)q.width=I.naturalWidth||I.width,q.height=I.naturalHeight||I.height;else if(typeof VideoFrame!=="undefined"&&I instanceof VideoFrame)q.width=I.displayWidth,q.height=I.displayHeight;else q.width=I.width,q.height=I.height;return q}this.allocateTextureUnit=s,this.resetTextureUnits=n,this.getTextureUnits=F0,this.setTextureUnits=N0,this.setTexture2D=w0,this.setTexture2DArray=f0,this.setTexture3D=m0,this.setTextureCube=A0,this.rebindTextures=C6,this.setupRenderTarget=x,this.updateRenderTargetMipmap=r6,this.updateMultisampleRenderTarget=c6,this.setupDepthRenderbuffer=N6,this.setupFrameBufferTexture=u0,this.useMultisampledRTT=T6,this.dispose=p}function UV(J,Q){function $(Z,K=E7){let X,U=z6.getTransfer(K);if(Z===t8)return J.UNSIGNED_BYTE;if(Z===sZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===iZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===_U)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===AU)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===wU)return J.BYTE;if(Z===IU)return J.SHORT;if(Z===lJ)return J.UNSIGNED_SHORT;if(Z===nZ)return J.INT;if(Z===c9)return J.UNSIGNED_INT;if(Z===y8)return J.FLOAT;if(Z===N9)return J.HALF_FLOAT;if(Z===TU)return J.ALPHA;if(Z===SU)return J.RGB;if(Z===_9)return J.RGBA;if(Z===D7)return J.DEPTH_COMPONENT;if(Z===A9)return J.DEPTH_STENCIL;if(Z===jU)return J.RED;if(Z===oZ)return J.RED_INTEGER;if(Z===k7)return J.RG;if(Z===aZ)return J.RG_INTEGER;if(Z===rZ)return J.RGBA_INTEGER;if(Z===eQ||Z===J$||Z===Q$||Z===$$)if(U===f6)if(X=Q.get("WEBGL_compressed_texture_s3tc_srgb"),X!==null){if(Z===eQ)return X.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===J$)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===Q$)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===$$)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(X=Q.get("WEBGL_compressed_texture_s3tc"),X!==null){if(Z===eQ)return X.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===J$)return X.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===Q$)return X.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===$$)return X.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===tZ||Z===eZ||Z===JK||Z===QK)if(X=Q.get("WEBGL_compressed_texture_pvrtc"),X!==null){if(Z===tZ)return X.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===eZ)return X.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===JK)return X.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===QK)return X.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===$K||Z===ZK||Z===KK||Z===XK||Z===UK||Z===Z$||Z===WK)if(X=Q.get("WEBGL_compressed_texture_etc"),X!==null){if(Z===$K||Z===ZK)return U===f6?X.COMPRESSED_SRGB8_ETC2:X.COMPRESSED_RGB8_ETC2;if(Z===KK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:X.COMPRESSED_RGBA8_ETC2_EAC;if(Z===XK)return X.COMPRESSED_R11_EAC;if(Z===UK)return X.COMPRESSED_SIGNED_R11_EAC;if(Z===Z$)return X.COMPRESSED_RG11_EAC;if(Z===WK)return X.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===YK||Z===qK||Z===NK||Z===FK||Z===HK||Z===GK||Z===VK||Z===DK||Z===kK||Z===EK||Z===zK||Z===LK||Z===OK||Z===RK)if(X=Q.get("WEBGL_compressed_texture_astc"),X!==null){if(Z===YK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:X.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===qK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:X.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===NK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:X.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===FK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:X.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===HK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:X.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===GK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:X.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===VK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:X.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===DK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:X.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===kK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:X.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===EK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:X.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===zK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:X.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===LK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:X.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===OK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:X.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===RK)return U===f6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:X.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===BK||Z===MK||Z===PK)if(X=Q.get("EXT_texture_compression_bptc"),X!==null){if(Z===BK)return U===f6?X.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:X.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===MK)return X.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===PK)return X.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===CK||Z===wK||Z===K$||Z===IK)if(X=Q.get("EXT_texture_compression_rgtc"),X!==null){if(Z===CK)return X.COMPRESSED_RED_RGTC1_EXT;if(Z===wK)return X.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===K$)return X.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===IK)return X.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===V7)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var WV=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YV=`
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

}`;class pW{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new D$(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new j9({vertexShader:WV,fragmentShader:YV,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new q0(new J9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mW extends F9{constructor(J,Q){super();let $=this,Z=null,K=1,X=null,U="local-floor",Y=1,W=null,q=null,N=null,H=null,F=null,G=null,V=typeof XRWebGLBinding!=="undefined",z=new pW,k={},D=Q.getContextAttributes(),B=null,M=null,C=[],_=[],A=new r,E=null,R=null,S=new R8;S.viewport=new h6;let g=new R8;g.viewport=new h6;let P=[S,g],y=new q5,j=null,f=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let Q0=C[s];if(Q0===void 0)Q0=new iJ,C[s]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(s){let Q0=C[s];if(Q0===void 0)Q0=new iJ,C[s]=Q0;return Q0.getGripSpace()},this.getHand=function(s){let Q0=C[s];if(Q0===void 0)Q0=new iJ,C[s]=Q0;return Q0.getHandSpace()};function p(s){let Q0=_.indexOf(s.inputSource);if(Q0===-1)return;let w0=C[Q0];if(w0!==void 0)w0.update(s.inputSource,s.frame,W||X),w0.dispatchEvent({type:s.type,data:s.inputSource})}function u(){Z.removeEventListener("select",p),Z.removeEventListener("selectstart",p),Z.removeEventListener("selectend",p),Z.removeEventListener("squeeze",p),Z.removeEventListener("squeezestart",p),Z.removeEventListener("squeezeend",p),Z.removeEventListener("end",u),Z.removeEventListener("inputsourceschange",h);for(let s=0;s<C.length;s++){let Q0=_[s];if(Q0===null)continue;_[s]=null,C[s].disconnect(Q0)}j=null,f=null,z.reset();for(let s in k)delete k[s];if(J.setRenderTarget(B),F=null,H=null,N=null,Z=null,M=null,N0.stop(),$.isPresenting=!1,J.setPixelRatio(E),J.setSize(A.width,A.height,!1),R!==null){let s=R.camera;s.fov=R.fov,s.zoom=R.zoom,s.updateProjectionMatrix(),R=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(K=s,$.isPresenting===!0)i0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(U=s,$.isPresenting===!0)i0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return W||X},this.setReferenceSpace=function(s){W=s},this.getBaseLayer=function(){return H!==null?H:F},this.getBinding=function(){if(N===null&&V)N=new XRWebGLBinding(Z,Q);return N},this.getFrame=function(){return G},this.getSession=function(){return Z},this.setSession=async function(s){if(Z=s,Z!==null){if(B=J.getRenderTarget(),Z.addEventListener("select",p),Z.addEventListener("selectstart",p),Z.addEventListener("selectend",p),Z.addEventListener("squeeze",p),Z.addEventListener("squeezestart",p),Z.addEventListener("squeezeend",p),Z.addEventListener("end",u),Z.addEventListener("inputsourceschange",h),D.xrCompatible!==!0)await Q.makeXRCompatible();if(E=J.getPixelRatio(),J.getSize(A),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let w0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:K};F=new XRWebGLLayer(Z,Q,w0),Z.updateRenderState({baseLayer:F}),J.setPixelRatio(1),J.setSize(F.framebufferWidth,F.framebufferHeight,!1),M=new x8(F.framebufferWidth,F.framebufferHeight,{format:_9,type:t8,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}else{let w0=null,f0=null,m0=null;if(D.depth)m0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,w0=D.stencil?A9:D7,f0=D.stencil?V7:c9;let A0={colorFormat:Q.RGBA8,depthFormat:m0,scaleFactor:K};N=this.getBinding(),H=N.createProjectionLayer(A0),Z.updateRenderState({layers:[H]}),J.setPixelRatio(1),J.setSize(H.textureWidth,H.textureHeight,!1),M=new x8(H.textureWidth,H.textureHeight,{format:_9,type:t8,depthTexture:new o9(H.textureWidth,H.textureHeight,f0,void 0,void 0,void 0,void 0,void 0,void 0,w0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:H.ignoreDepthValues===!1,resolveStencilBuffer:H.ignoreDepthValues===!1,storeMultisampledDepthBuffer:H.ignoreDepthValues===!1,storeMultisampledStencilBuffer:H.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(Y),W=null,X=await Z.requestReferenceSpace(U),N0.setContext(Z),N0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return z.getDepthTexture()};function h(s){for(let Q0=0;Q0<s.removed.length;Q0++){let w0=s.removed[Q0],f0=_.indexOf(w0);if(f0>=0)_[f0]=null,C[f0].disconnect(w0)}for(let Q0=0;Q0<s.added.length;Q0++){let w0=s.added[Q0],f0=_.indexOf(w0);if(f0===-1){for(let A0=0;A0<C.length;A0++)if(A0>=_.length){_.push(w0),f0=A0;break}else if(_[A0]===null){_[A0]=w0,f0=A0;break}if(f0===-1)break}let m0=C[f0];if(m0)m0.connect(w0)}}function i(s,Q0){if(Q0===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(Q0.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(Z===null)return;let{near:Q0,far:w0}=s;if(z.texture!==null){if(z.depthNear>0)Q0=z.depthNear;if(z.depthFar>0)w0=z.depthFar}if(y.near=g.near=S.near=Q0,y.far=g.far=S.far=w0,j!==y.near||f!==y.far)Z.updateRenderState({depthNear:y.near,depthFar:y.far}),j=y.near,f=y.far;y.layers.mask=s.layers.mask|6,S.layers.mask=y.layers.mask&-5,g.layers.mask=y.layers.mask&-3;let f0=s.parent,m0=y.cameras;i(y,f0);for(let A0=0;A0<m0.length;A0++)i(m0[A0],f0);if(y.projectionMatrix.copy(S.projectionMatrix),y.projectionMatrixInverse.copy(S.projectionMatrixInverse),R===null&&s.isPerspectiveCamera)R={camera:s,fov:s.fov,zoom:s.zoom};m(s,y,f0)};function m(s,Q0,w0){if(w0===null)s.matrix.copy(Q0.matrixWorld);else s.matrix.copy(w0.matrixWorld),s.matrix.invert(),s.matrix.multiply(Q0.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(Q0.projectionMatrix),s.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=a7*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return y},this.getFoveation=function(){if(H===null&&F===null)return;return Y},this.setFoveation=function(s){if(Y=s,H!==null)H.fixedFoveation=s;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=s},this.hasDepthSensing=function(){return z.texture!==null},this.getDepthSensingMesh=function(){return z.getMesh(y)},this.getCameraTexture=function(s){return k[s]};let n=null;function F0(s,Q0){if(q=Q0.getViewerPose(W||X),G=Q0,q!==null){let w0=q.views;if(F!==null)J.setRenderTargetFramebuffer(M,F.framebuffer),J.setRenderTarget(M);let f0=!1;if(w0.length!==y.cameras.length)y.cameras.length=0,f0=!0;for(let W6=0;W6<w0.length;W6++){let s0=w0[W6],O6=null;if(F!==null)O6=F.getViewport(s0);else{let G0=N.getViewSubImage(H,s0);if(O6=G0.viewport,W6===0)J.setRenderTargetTextures(M,G0.colorTexture,G0.depthStencilTexture),J.setRenderTarget(M)}let K0=P[W6];if(K0===void 0)K0=new R8,K0.layers.enable(W6),K0.viewport=new h6,P[W6]=K0;if(K0.matrix.fromArray(s0.transform.matrix),K0.matrix.decompose(K0.position,K0.quaternion,K0.scale),K0.projectionMatrix.fromArray(s0.projectionMatrix),K0.projectionMatrixInverse.copy(K0.projectionMatrix).invert(),K0.viewport.set(O6.x,O6.y,O6.width,O6.height),W6===0)y.matrix.copy(K0.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale);if(f0===!0)y.cameras.push(K0)}let m0=Z.enabledFeatures;if(m0&&m0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&V){N=$.getBinding();let W6=N.getDepthInformation(w0[0]);if(W6&&W6.isValid&&W6.texture)z.init(W6,Z.renderState)}if(m0&&m0.includes("camera-access")&&V){J.state.unbindTexture(),N=$.getBinding();for(let W6=0;W6<w0.length;W6++){let s0=w0[W6].camera;if(s0){let O6=k[s0];if(!O6)O6=new D$,k[s0]=O6;let K0=N.getCameraImage(s0);O6.sourceTexture=K0}}}}for(let w0=0;w0<C.length;w0++){let f0=_[w0],m0=C[w0];if(f0!==null&&m0!==void 0)m0.update(f0,Q0,W||X)}if(n)n(s,Q0);if(Q0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Q0});G=null}let N0=new PW;N0.setAnimationLoop(F0),this.setAnimationLoop=function(s){n=s},this.dispose=function(){}}}var qV=new M6,uW=new $6;uW.set(-1,0,0,0,1,0,0,0,1);function NV(J,Q){function $(k,D){if(k.matrixAutoUpdate===!0)k.updateMatrix();D.value.copy(k.matrix)}function Z(k,D){if(D.color.getRGB(k.fogColor.value,oK(J)),D.isFog)k.fogNear.value=D.near,k.fogFar.value=D.far;else if(D.isFogExp2)k.fogDensity.value=D.density}function K(k,D,B,M,C){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)X(k,D);else if(D.isMeshLambertMaterial){if(X(k,D),D.envMap)k.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)X(k,D),H(k,D);else if(D.isMeshPhongMaterial){if(X(k,D),N(k,D),D.envMap)k.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(X(k,D),F(k,D),D.isMeshPhysicalMaterial)G(k,D,C)}else if(D.isMeshMatcapMaterial)X(k,D),V(k,D);else if(D.isMeshDepthMaterial)X(k,D);else if(D.isMeshDistanceMaterial)X(k,D),z(k,D);else if(D.isMeshNormalMaterial)X(k,D);else if(D.isLineBasicMaterial){if(U(k,D),D.isLineDashedMaterial)Y(k,D)}else if(D.isPointsMaterial)W(k,D,B,M);else if(D.isSpriteMaterial)q(k,D);else if(D.isShadowMaterial)k.color.value.copy(D.color),k.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function X(k,D){if(k.opacity.value=D.opacity,D.color)k.diffuse.value.copy(D.color);if(D.emissive)k.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)k.map.value=D.map,$(D.map,k.mapTransform);if(D.alphaMap)k.alphaMap.value=D.alphaMap,$(D.alphaMap,k.alphaMapTransform);if(D.bumpMap){if(k.bumpMap.value=D.bumpMap,$(D.bumpMap,k.bumpMapTransform),k.bumpScale.value=D.bumpScale,D.side===k8)k.bumpScale.value*=-1}if(D.normalMap){if(k.normalMap.value=D.normalMap,$(D.normalMap,k.normalMapTransform),k.normalScale.value.copy(D.normalScale),D.side===k8)k.normalScale.value.negate()}if(D.displacementMap)k.displacementMap.value=D.displacementMap,$(D.displacementMap,k.displacementMapTransform),k.displacementScale.value=D.displacementScale,k.displacementBias.value=D.displacementBias;if(D.emissiveMap)k.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,k.emissiveMapTransform);if(D.specularMap)k.specularMap.value=D.specularMap,$(D.specularMap,k.specularMapTransform);if(D.alphaTest>0)k.alphaTest.value=D.alphaTest;let B=Q.get(D),M=B.envMap,C=B.envMapRotation;if(M){if(k.envMap.value=M,k.envMapRotation.value.setFromMatrix4(qV.makeRotationFromEuler(C)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)k.envMapRotation.value.premultiply(uW);k.reflectivity.value=D.reflectivity,k.ior.value=D.ior,k.refractionRatio.value=D.refractionRatio}if(D.lightMap)k.lightMap.value=D.lightMap,k.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,k.lightMapTransform);if(D.aoMap)k.aoMap.value=D.aoMap,k.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,k.aoMapTransform)}function U(k,D){if(k.diffuse.value.copy(D.color),k.opacity.value=D.opacity,D.map)k.map.value=D.map,$(D.map,k.mapTransform)}function Y(k,D){k.dashSize.value=D.dashSize,k.totalSize.value=D.dashSize+D.gapSize,k.scale.value=D.scale}function W(k,D,B,M){if(k.diffuse.value.copy(D.color),k.opacity.value=D.opacity,k.size.value=D.size*B,k.scale.value=M*0.5,D.map)k.map.value=D.map,$(D.map,k.uvTransform);if(D.alphaMap)k.alphaMap.value=D.alphaMap,$(D.alphaMap,k.alphaMapTransform);if(D.alphaTest>0)k.alphaTest.value=D.alphaTest}function q(k,D){if(k.diffuse.value.copy(D.color),k.opacity.value=D.opacity,k.rotation.value=D.rotation,D.map)k.map.value=D.map,$(D.map,k.mapTransform);if(D.alphaMap)k.alphaMap.value=D.alphaMap,$(D.alphaMap,k.alphaMapTransform);if(D.alphaTest>0)k.alphaTest.value=D.alphaTest}function N(k,D){k.specular.value.copy(D.specular),k.shininess.value=Math.max(D.shininess,0.0001)}function H(k,D){if(D.gradientMap)k.gradientMap.value=D.gradientMap}function F(k,D){if(k.metalness.value=D.metalness,D.metalnessMap)k.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,k.metalnessMapTransform);if(k.roughness.value=D.roughness,D.roughnessMap)k.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,k.roughnessMapTransform);if(D.envMap)k.envMapIntensity.value=D.envMapIntensity}function G(k,D,B){if(k.ior.value=D.ior,D.diffuseRoughness>0){if(k.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)k.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,k.diffuseRoughnessMapTransform)}if(D.sheen>0){if(k.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),k.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)k.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,k.sheenColorMapTransform);if(D.sheenRoughnessMap)k.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,k.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(k.clearcoat.value=D.clearcoat,k.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)k.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,k.clearcoatMapTransform);if(D.clearcoatRoughnessMap)k.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,k.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(k.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,k.clearcoatNormalMapTransform),k.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===k8)k.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)k.dispersion.value=D.dispersion;if(D.retroreflectivity>0)k.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(k.iridescence.value=D.iridescence,k.iridescenceIOR.value=D.iridescenceIOR,k.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,k.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)k.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,k.iridescenceMapTransform);if(D.iridescenceThicknessMap)k.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,k.iridescenceThicknessMapTransform)}if(D.transmission>0){if(k.transmission.value=D.transmission,k.transmissionSamplerMap.value=B.texture,k.transmissionSamplerSize.value.set(B.width,B.height),D.transmissionMap)k.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,k.transmissionMapTransform);if(k.thickness.value=D.thickness,D.thicknessMap)k.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,k.thicknessMapTransform);k.attenuationDistance.value=D.attenuationDistance,k.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(k.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)k.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,k.anisotropyMapTransform)}if(k.specularIntensity.value=D.specularIntensity,k.specularColor.value.copy(D.specularColor),D.specularColorMap)k.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,k.specularColorMapTransform);if(D.specularIntensityMap)k.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,k.specularIntensityMapTransform)}function V(k,D){if(D.matcap)k.matcap.value=D.matcap}function z(k,D){let B=Q.get(D).light;k.referencePosition.value.setFromMatrixPosition(B.matrixWorld),k.nearDistance.value=B.shadow.camera.near,k.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function FV(J,Q,$,Z){let K={},X={};function U(B,M){let C=M.program;Z.uniformBlockBinding(B,C,K[B.id])}function Y(B,M){let C=K[B.id];if(C===void 0)V(B),C=W(B),K[B.id]=C,B.addEventListener("dispose",k);let _=M.program;Z.updateUBOMapping(B,_);let A=Q.render.frame;if(X[B.id]!==A)q(B),X[B.id]=A}function W(B){let M=J.createBuffer(),C=B.__size,_=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,M),J.bufferData(J.UNIFORM_BUFFER,C,_),J.bindBuffer(J.UNIFORM_BUFFER,null),M}function q(B){let M=K[B.id],C=B.uniforms,_=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,M);for(let A=0,E=C.length;A<E;A++){let R=C[A];if(Array.isArray(R))for(let S=0,g=R.length;S<g;S++)N(R[S],A,S,_);else N(R,A,0,_)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(B,M,C,_){if(F(B,M,C,_)===!0){let{__offset:A,value:E}=B;if(Array.isArray(E)){let R=0;for(let S=0;S<E.length;S++){let g=E[S],P=z(g,!0);H(g,B.__data,R),R+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else H(E,B.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,B.__data)}}function H(B,M,C){if(typeof B==="number"||typeof B==="boolean")M[C]=B;else if(B.isMatrix3)M[C]=B.elements[0],M[C+1]=B.elements[1],M[C+2]=B.elements[2],M[C+3]=0,M[C+4]=B.elements[3],M[C+5]=B.elements[4],M[C+6]=B.elements[5],M[C+7]=0,M[C+8]=B.elements[6],M[C+9]=B.elements[7],M[C+10]=B.elements[8],M[C+11]=0;else if(ArrayBuffer.isView(B))M.set(B.subarray(0,M.length-C),C);else B.toArray(M,C)}function F(B,M,C,_){let A=B.value,E=M+"_"+C;if(Array.isArray(A)){if(_[E]===void 0)_[E]=[];let R=_[E],S=!1;for(let g=0;g<A.length;g++)if(G(A[g],R,g)===!0)S=!0;return S}return G(A,_,E)}function G(B,M,C){if(M[C]===void 0){if(typeof B==="number"||typeof B==="boolean")M[C]=B;else if(ArrayBuffer.isView(B))M[C]=B.slice();else M[C]=B.clone();return!0}else{let _=M[C];if(typeof B==="number"||typeof B==="boolean"){if(_!==B)return M[C]=B,!0}else if(ArrayBuffer.isView(B))return!0;else if(_.equals(B)===!1)return _.copy(B),!0}return!1}function V(B){let M=B.uniforms,C=0,_=16;for(let E=0,R=M.length;E<R;E++){let S=Array.isArray(M[E])?M[E]:[M[E]];for(let g=0,P=S.length;g<P;g++){let y=S[g],j=Array.isArray(y.value)?y.value:[y.value],f=Array.isArray(M[E])||Array.isArray(y.value),p=C;for(let h=0,i=j.length;h<i;h++){let m=j[h],n=z(m,f),F0=C%_,N0=F0%n.boundary,s=F0+N0;if(C+=N0,s!==0&&_-s<n.storage)C+=_-s;if(h===0)p=C;C+=n.storage}let u=y.type==="int"?Int32Array:y.type==="uint"?Uint32Array:Float32Array;y.__data=new u((C-p)/Float32Array.BYTES_PER_ELEMENT),y.__offset=p}}let A=C%_;if(A>0)C+=_-A;return B.__size=C,B.__cache={},this}function z(B,M){let C={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")C.boundary=4,C.storage=4;else if(B.isVector2)C.boundary=8,C.storage=8;else if(B.isVector3||B.isColor)C.boundary=16,C.storage=12;else if(B.isVector4)C.boundary=16,C.storage=16;else if(B.isMatrix3)C.boundary=16,C.storage=48;else if(B.isMatrix4)C.boundary=16,C.storage=64;else if(B.isTexture)i0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(B))C.boundary=16,C.storage=B.byteLength;else i0("WebGLRenderer: Unsupported uniform value type.",B);if(M===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function k(B){let M=B.target;M.removeEventListener("dispose",k),J.deleteBuffer(K[M.id]),delete K[M.id],delete X[M.id]}function D(){for(let B in K)J.deleteBuffer(K[B]);K={},X={}}return{bind:U,update:Y,dispose:D}}var HV=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),G9=null;function GV(){if(G9===null)G9=new q$(HV,16,16,k7,N9),G9.name="DFG_LUT",G9.minFilter=f8,G9.magFilter=f8,G9.wrapS=rQ,G9.wrapT=rQ,G9.generateMipmaps=!1,G9.needsUpdate=!0;return G9}class E5{constructor(J={}){let{canvas:Q=gU(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:X=!1,antialias:U=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:W=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:H=!1,outputBufferType:F=t8}=J;this.isWebGLRenderer=!0;let G;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");G=$.getContextAttributes().alpha}else G=X;let V=F,z=new Set([rZ,aZ,oZ]),k=new Set([t8,c9,lJ,V7,sZ,iZ]),D=new Uint32Array(4),B=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,_=null,A=[],E=[],R=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=q9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,g=!1,P=null,y=null,j=null,f=null;this._outputColorSpace=n9;let p=0,u=0,h=null,i=-1,m=null,n=new h6,F0=new h6,N0=null,s=new Q6(0),Q0=0,w0=Q.width,f0=Q.height,m0=1,A0=null,B6=null,W6=new h6(0,0,w0,f0),s0=new h6(0,0,w0,f0),O6=!1,K0=new q7,G0=new F$,D0=!1,T0=!1,S0=new M6,u0=new w,p0=new h6,H6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N6=!1;function C6(){return h===null?m0:1}let x=$;function r6(O,b){return Q.getContext(O,b)}let K6,c6,z0,T6,o0,J6,t6,I,L,d,W0,J0,V0,L0,a,e,E0,d0,v,t,X0,H0,M0;try{let O={alpha:!0,depth:Z,stencil:K,antialias:U,premultipliedAlpha:Y,preserveDrawingBuffer:W,powerPreference:q,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${lX}`);if(Q.addEventListener("webglcontextlost",k0,!1),Q.addEventListener("webglcontextrestored",U6,!1),Q.addEventListener("webglcontextcreationerror",g0,!1),x===null){if(x=r6("webgl2",O),x===null)if(r6("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}I0()}catch(O){throw Q.removeEventListener("webglcontextlost",k0,!1),Q.removeEventListener("webglcontextrestored",U6,!1),Q.removeEventListener("webglcontextcreationerror",g0,!1),n0("WebGLRenderer: "+O.message),O}function I0(){if(K6=new PH(x),K6.init(),X0=new UV(x,K6),c6=new GH(x,K6,J,X0),z0=new KV(x,K6),c6.reversedDepthBuffer&&H)z0.buffers.depth.setReversed(!0);y=x.createFramebuffer(),j=x.createFramebuffer(),f=x.createFramebuffer(),T6=new IH(x),o0=new lG,J6=new XV(x,K6,z0,o0,c6,X0,T6),t6=new MH(S),I=new wq(x),H0=new FH(x,I),L=new CH(x,I,T6,H0),d=new AH(x,L,I,H0,T6),d0=new _H(x,c6,J6),a=new VH(o0),W0=new dG(S,t6,K6,c6,H0,a),J0=new NV(S,o0),V0=new nG,L0=new tG(K6),E0=new NH(S,t6,z0,d,G,Y),e=new ZV(S,d,c6),M0=new FV(x,T6,c6,z0),v=new HH(x,K6,T6),t=new wH(x,K6,T6),T6.programs=W0.programs,S.capabilities=c6,S.extensions=K6,S.properties=o0,S.renderLists=V0,S.shadowMap=e,S.state=z0,S.info=T6}if(V!==t8)R=new SH(V,Q.width,Q.height,U,Z,K);let j0=new mW(S,x);this.xr=j0,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let O=K6.get("WEBGL_lose_context");if(O)O.loseContext()},this.forceContextRestore=function(){let O=K6.get("WEBGL_lose_context");if(O)O.restoreContext()},this.getPixelRatio=function(){return m0},this.setPixelRatio=function(O){if(O===void 0||O===m0)return;m0=O,this.setSize(w0,f0,!1)},this.getSize=function(O){return O.set(w0,f0)},this.setSize=function(O,b,o=!0){if(j0.isPresenting){i0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(w0=O,f0=b,Q.width=Math.floor(O*m0),Q.height=Math.floor(b*m0),o===!0)Q.style.width=O+"px",Q.style.height=b+"px";if(R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,O,b)},this.getDrawingBufferSize=function(O){return O.set(w0*m0,f0*m0).floor()},this.setDrawingBufferSize=function(O,b,o){if(w0=O,f0=b,m0=o,Q.width=Math.floor(O*o),Q.height=Math.floor(b*o),R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,O,b)},this.setEffects=function(O){if(V===t8){n0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let b=0;b<O.length;b++)if(O[b].isOutputPass===!0){i0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(n)},this.getViewport=function(O){return O.copy(W6)},this.setViewport=function(O,b,o,l){if(O.isVector4)W6.set(O.x,O.y,O.z,O.w);else W6.set(O,b,o,l);z0.viewport(n.copy(W6).multiplyScalar(C6()).round())},this.getScissor=function(O){return O.copy(s0)},this.setScissor=function(O,b,o,l){if(O.isVector4)s0.set(O.x,O.y,O.z,O.w);else s0.set(O,b,o,l);z0.scissor(F0.copy(s0).multiplyScalar(C6()).round())},this.getScissorTest=function(){return O6},this.setScissorTest=function(O){z0.setScissorTest(O6=O)},this.setOpaqueSort=function(O){A0=O},this.setTransparentSort=function(O){B6=O},this.getClearColor=function(O){return O.copy(E0.getClearColor())},this.setClearColor=function(){E0.setClearColor(...arguments)},this.getClearAlpha=function(){return E0.getClearAlpha()},this.setClearAlpha=function(){E0.setClearAlpha(...arguments)},this.clear=function(O=!0,b=!0,o=!0){let l=0;if(O){let c=!1;if(h!==null){let O0=h.texture.format;c=z.has(O0)}if(c){let O0=h.texture.type,h0=k.has(O0),R0=E0.getClearColor(),_0=E0.getClearAlpha(),l0=R0.r,t0=R0.g,E6=R0.b;if(h0)D[0]=l0,D[1]=t0,D[2]=E6,D[3]=_0,x.clearBufferuiv(x.COLOR,0,D);else B[0]=l0,B[1]=t0,B[2]=E6,B[3]=_0,x.clearBufferiv(x.COLOR,0,B)}else l|=x.COLOR_BUFFER_BIT}if(b)l|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(o)l|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(l!==0)x.clear(l)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),P=O},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",k0,!1),Q.removeEventListener("webglcontextrestored",U6,!1),Q.removeEventListener("webglcontextcreationerror",g0,!1),R!==null)R.dispose();E0.dispose(),V0.dispose(),L0.dispose(),J6.dispose(),o0.dispose(),t6.dispose(),d.dispose(),L.dispose(),H0.dispose(),M0.dispose(),W0.dispose(),j0.dispose(),j0.removeEventListener("sessionstart",n5),j0.removeEventListener("sessionend",s5),J7.stop()};function k0(O){O.preventDefault(),fJ("WebGLRenderer: Context Lost."),g=!0}function U6(){fJ("WebGLRenderer: Context Restored."),g=!1;let O=T6.autoReset,b=e.enabled,o=e.autoUpdate,l=e.needsUpdate,c=e.type;I0(),T6.autoReset=O,e.enabled=b,e.autoUpdate=o,e.needsUpdate=l,e.type=c}function g0(O){n0("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function P0(O){let b=O.target;b.removeEventListener("dispose",P0),F6(b)}function F6(O){s6(O),o0.remove(O)}function s6(O){let b=o0.get(O).programs;if(b!==void 0){if(b.forEach(function(o){W0.releaseProgram(o)}),O.isShaderMaterial||O.isNodeMaterial)W0.releaseShaderCache(O)}}this.renderBufferDirect=function(O,b,o,l,c,O0){if(b===null)b=H6;let h0=c.isMesh&&c.matrixWorld.determinantAffine()<0,R0=a1(O,b,o,l,c);z0.setMaterial(l,h0);let _0=o.index,l0=1;if(l.wireframe===!0){if(_0=L.getWireframeAttribute(o),_0===void 0)return;l0=2}let t0=o.drawRange,E6=o.attributes.position,x0=t0.start*l0,G6=(t0.start+t0.count)*l0;if(O0!==null)x0=Math.max(x0,O0.start*l0),G6=Math.min(G6,(O0.start+O0.count)*l0);if(_0!==null)x0=Math.max(x0,0),G6=Math.min(G6,_0.count);else if(E6!==void 0&&E6!==null)x0=Math.max(x0,0),G6=Math.min(G6,E6.count);let u6=G6-x0;if(u6<0||u6===1/0)return;H0.setup(c,l,R0,o,_0);let y6,v6=v;if(_0!==null)y6=I.get(_0),v6=t,v6.setIndex(y6);if(c.isMesh)if(l.wireframe===!0)z0.setLineWidth(l.wireframeLinewidth*C6()),v6.setMode(x.LINES);else v6.setMode(x.TRIANGLES);else if(c.isLine){let H8=l.linewidth;if(H8===void 0)H8=1;if(z0.setLineWidth(H8*C6()),c.isLineSegments)v6.setMode(x.LINES);else if(c.isLineLoop)v6.setMode(x.LINE_LOOP);else v6.setMode(x.LINE_STRIP)}else if(c.isPoints)v6.setMode(x.POINTS);else if(c.isSprite)v6.setMode(x.TRIANGLES);if(c.isBatchedMesh)if(!K6.get("WEBGL_multi_draw")){let{_multiDrawStarts:H8,_multiDrawCounts:b0,_multiDrawCount:L8}=c,w6=_0?I.get(_0).bytesPerElement:1,Q7=o0.get(l).currentProgram.getUniforms();for(let G8=0;G8<L8;G8++)Q7.setValue(x,"_gl_DrawID",G8),v6.render(H8[G8]/w6,b0[G8])}else v6.renderMultiDraw(c._multiDrawStarts,c._multiDrawCounts,c._multiDrawCount);else if(c.isInstancedMesh)v6.renderInstances(x0,u6,c.count);else if(o.isInstancedBufferGeometry){let H8=o._maxInstanceCount!==void 0?o._maxInstanceCount:1/0,b0=Math.min(o.instanceCount,H8);v6.renderInstances(x0,u6,b0)}else v6.render(x0,u6)};function S8(O,b,o,l){if(P!==null&&O.isNodeMaterial)P.setObject(l,O);if(D0===!0)a.setState(O,o,!1);if(O.transparent===!0&&O.side===W8&&O.forceSinglePass===!1)O.side=k8,O.needsUpdate=!0,zJ(O,b,l),O.side=QJ,O.needsUpdate=!0,zJ(O,b,l),O.side=W8;else zJ(O,b,l)}this.compile=function(O,b,o=null){if(o===null)o=O;if(P!==null)P.renderStart(O,b,o);if(_=L0.get(o),_.init(b),E.push(_),o.traverseVisible(function(c){if(c.isLight&&c.layers.test(b.layers)){if(_.pushLight(c),c.castShadow)_.pushShadow(c)}}),O!==o)O.traverseVisible(function(c){if(c.isLight&&c.layers.test(b.layers)){if(_.pushLight(c),c.castShadow)_.pushShadow(c)}});if(_.setupLights(),P!==null)P.updateLights(_.state.lightsArray);if(T0=this.localClippingEnabled,D0=a.init(this.clippingPlanes,T0),D0===!0)a.setGlobalState(this.clippingPlanes,b);if(P!==null)e.render(_.state.shadowsArray,o,b);let l=new Set;if(O.traverse(function(c){if(!(c.isMesh||c.isPoints||c.isLine||c.isSprite))return;let O0=c.material;if(O0)if(Array.isArray(O0))for(let h0=0;h0<O0.length;h0++){let R0=O0[h0];S8(R0,o,b,c),l.add(R0)}else S8(O0,o,b,c),l.add(O0)}),_=E.pop(),P!==null)P.renderEnd();return l},this.compileAsync=function(O,b,o=null){let l=this.compile(O,b,o);return new Promise((c)=>{function O0(){if(l.forEach(function(h0){let _0=o0.get(h0).currentProgram;if(_0===void 0||_0.isReady())l.delete(h0)}),l.size===0){c(O);return}setTimeout(O0,10)}if(K6.get("KHR_parallel_shader_compile")!==null)O0();else setTimeout(O0,10)})};let $Z=null;function i1(O){if($Z)$Z(O)}function n5(){J7.stop()}function s5(){J7.start()}let J7=new PW;if(J7.setAnimationLoop(i1),typeof self!=="undefined")J7.setContext(self);this.setAnimationLoop=function(O){$Z=O,j0.setAnimationLoop(O),O===null?J7.stop():J7.start()},j0.addEventListener("sessionstart",n5),j0.addEventListener("sessionend",s5),this.render=function(O,b){if(b!==void 0&&b.isCamera!==!0){n0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(P!==null)P.renderStart(O,b);let o=j0.enabled===!0&&j0.isPresenting===!0,l=R!==null&&(h===null||o)&&R.begin(S,h);if(O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(b.parent===null&&b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(j0.enabled===!0&&j0.isPresenting===!0&&(R===null||R.isCompositing()===!1)){if(j0.cameraAutoUpdate===!0)j0.updateCamera(b);b=j0.getCamera()}if(O.isScene===!0)O.onBeforeRender(S,O,b,h);if(_=L0.get(O,E.length),_.init(b),_.state.textureUnits=J6.getTextureUnits(),E.push(_),S0.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera)G0.setFromArrayCamera(b);else K0.setFromProjectionMatrix(S0,yK,b.reversedDepth);if(T0=this.localClippingEnabled,D0=a.init(this.clippingPlanes,T0),C=V0.get(O,A.length),C.init(),A.push(C),this.info.render.frame++,j0.enabled===!0&&j0.isPresenting===!0){let h0=S.xr.getDepthSensingMesh();if(h0!==null)ZZ(h0,b,-1/0,S.sortObjects)}if(ZZ(O,b,0,S.sortObjects),C.finish(),P!==null)P.updateLights(_.state.lightsArray);if(S.sortObjects===!0)C.sort(A0,B6);if(N6=j0.enabled===!1||j0.isPresenting===!1||j0.hasDepthSensing()===!1,N6)E0.addToRenderList(C,O);if(this.info.autoReset===!0)this.info.reset();if(D0===!0)a.beginShadows();let c=_.state.shadowsArray;if(e.render(c,O,b),D0===!0)a.endShadows();if((l&&R.hasRenderPass())===!1){let{opaque:h0,transmissive:R0}=C;if(_.setupLights(),b.isArrayCamera){let _0=b.cameras;if(R0.length>0)for(let l0=0,t0=_0.length;l0<t0;l0++){let E6=_0[l0];o5(h0,R0,O,E6)}if(N6)E0.render(O);for(let l0=0,t0=_0.length;l0<t0;l0++){let E6=_0[l0];i5(C,O,E6,E6.viewport)}}else{if(R0.length>0)o5(h0,R0,O,b);if(N6)E0.render(O);i5(C,O,b)}}if(h!==null&&u===0)J6.updateMultisampleRenderTarget(h),J6.updateRenderTargetMipmap(h);if(l)R.end(S);if(O.isScene===!0)O.onAfterRender(S,O,b);if(H0.resetDefaultState(),i=-1,m=null,E.pop(),E.length>0){if(_=E[E.length-1],J6.setTextureUnits(_.state.textureUnits),D0===!0)a.setGlobalState(S.clippingPlanes,_.state.camera)}else _=null;if(A.pop(),A.length>0)C=A[A.length-1];else C=null;if(P!==null)P.renderEnd()};function ZZ(O,b,o,l){if(O.visible===!1)return;if(O.layers.test(b.layers)){if(O.isGroup)o=O.renderOrder;else if(O.isLOD){if(O.autoUpdate===!0)O.update(b)}else if(O.isLight){if(_.pushLight(O),O.castShadow)_.pushShadow(O)}else if(O.isSprite){let h0=b.isArrayCamera?G0:K0;if(!O.frustumCulled||O.intersectsFrustum(h0)){if(l)p0.setFromMatrixPosition(O.matrixWorld).applyMatrix4(S0);let R0=d.update(O),_0=O.material;if(_0.visible)C.push(O,R0,_0,o,p0.z,null,b)}}else if(O.isMesh||O.isLine||O.isPoints){let h0=b.isArrayCamera?G0:K0;if(!O.frustumCulled||O.intersectsFrustum(h0)){let R0=d.update(O),_0=O.material;if(l){if(O.boundingSphere!==void 0){if(O.boundingSphere===null)O.computeBoundingSphere();p0.copy(O.boundingSphere.center)}else{if(R0.boundingSphere===null)R0.computeBoundingSphere();p0.copy(R0.boundingSphere.center)}p0.applyMatrix4(O.matrixWorld).applyMatrix4(S0)}if(Array.isArray(_0)){let l0=R0.groups;for(let t0=0,E6=l0.length;t0<E6;t0++){let x0=l0[t0],G6=_0[x0.materialIndex];if(G6&&G6.visible)C.push(O,R0,G6,o,p0.z,x0,b)}}else if(_0.visible)C.push(O,R0,_0,o,p0.z,null,b)}}}let O0=O.children;for(let h0=0,R0=O0.length;h0<R0;h0++)ZZ(O0[h0],b,o,l)}function i5(O,b,o,l){let{opaque:c,transmissive:O0,transparent:h0}=O;if(_.setupLightsView(o),D0===!0)a.setGlobalState(S.clippingPlanes,o);if(l)z0.viewport(n.copy(l));if(c.length>0)kQ(c,b,o);if(O0.length>0)kQ(O0,b,o);if(h0.length>0)kQ(h0,b,o);z0.buffers.depth.setTest(!0),z0.buffers.depth.setMask(!0),z0.buffers.color.setMask(!0),z0.setPolygonOffset(!1)}function o5(O,b,o,l){if((o.isScene===!0?o.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[l.id]===void 0){let x0=K6.has("EXT_color_buffer_half_float")||K6.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[l.id]=new x8(1,1,{generateMipmaps:!0,type:x0?N9:t8,minFilter:ZJ,samples:Math.max(4,c6.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:z6.workingColorSpace})}let O0=_.state.transmissionRenderTarget[l.id],h0=l.viewport||n;O0.setSize(h0.z*S.transmissionResolutionScale,h0.w*S.transmissionResolutionScale);let R0=S.getRenderTarget(),_0=S.getActiveCubeFace(),l0=S.getActiveMipmapLevel();if(S.setRenderTarget(O0),S.getClearColor(s),Q0=S.getClearAlpha(),Q0<1)S.setClearColor(16777215,0.5);if(S.clear(),N6)E0.render(o);let t0=S.toneMapping;S.toneMapping=q9;let E6=l.viewport;if(l.viewport!==void 0)l.viewport=void 0;if(_.setupLightsView(l),D0===!0)a.setGlobalState(S.clippingPlanes,l);if(kQ(O,o,l),J6.updateMultisampleRenderTarget(O0),J6.updateRenderTargetMipmap(O0),K6.has("WEBGL_multisampled_render_to_texture")===!1){let x0=!1;for(let G6=0,u6=b.length;G6<u6;G6++){let y6=b[G6],{object:v6,geometry:H8,material:b0,group:L8}=y6;if(b0.side===W8&&v6.layers.test(l.layers)){let w6=b0.side;b0.side=k8,b0.needsUpdate=!0,a5(v6,o,l,H8,b0,L8),b0.side=w6,b0.needsUpdate=!0,x0=!0}}if(x0===!0)J6.updateMultisampleRenderTarget(O0),J6.updateRenderTargetMipmap(O0)}if(S.setRenderTarget(R0,_0,l0),S.setClearColor(s,Q0),E6!==void 0)l.viewport=E6;S.toneMapping=t0}function kQ(O,b,o){let l=b.isScene===!0?b.overrideMaterial:null;for(let c=0,O0=O.length;c<O0;c++){let h0=O[c],{object:R0,geometry:_0,group:l0}=h0,t0=h0.material;if(t0.allowOverride===!0&&l!==null)t0=l;if(R0.layers.test(o.layers))a5(R0,b,o,_0,t0,l0)}}function a5(O,b,o,l,c,O0){if(P!==null&&c.isNodeMaterial)P.setObject(O,c);if(O.onBeforeRender(S,b,o,l,c,O0),O.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),c.onBeforeRender(S,b,o,l,O,O0),c.transparent===!0&&c.side===W8&&c.forceSinglePass===!1)c.side=k8,c.needsUpdate=!0,S.renderBufferDirect(o,b,l,c,O,O0),c.side=QJ,c.needsUpdate=!0,S.renderBufferDirect(o,b,l,c,O,O0),c.side=W8;else S.renderBufferDirect(o,b,l,c,O,O0);O.onAfterRender(S,b,o,l,c,O0)}function r5(O){let b=0;for(let o of O)if(o.texture!==null)b++;return b}function zJ(O,b,o){if(b.isScene!==!0)b=H6;let l=o0.get(O),c=_.state.lights,O0=_.state.shadowsArray,h0=c.state.version,R0=W0.getParameters(O,c.state,O0,b,o,_.state.lightProbeGridArray),_0=W0.getProgramCacheKey(R0),l0=l.programs;l.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?b.environment:null,l.fog=b.fog;let t0=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;if(l.envMap=t6.get(O.envMap||l.environment,t0),l.envMapRotation=l.environment!==null&&O.envMap===null?b.environmentRotation:O.envMapRotation,l0===void 0)O.addEventListener("dispose",P0),l0=new Map,l.programs=l0,l.programVariants=new Map;let E6=l0.get(_0);if(E6!==void 0){if(l.currentProgram===E6&&l.lightsStateVersion===h0)return e5(O,R0),E6}else{if(R0.uniforms=W0.getUniforms(O),P!==null&&O.isNodeMaterial)P.build(O,o,R0);O.onBeforeCompile(R0,S),E6=W0.acquireProgram(R0,_0),l0.set(_0,E6),l.uniforms=R0.uniforms}let x0=l.uniforms;if(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)x0.clippingPlanes=a.uniform;if(e5(O,R0),l.needsLights=t1(O),l.lightsStateVersion=h0,l.needsLights)x0.ambientLightColor.value=c.state.ambient,x0.sunLights.value=c.state.sun,x0.sunLightShadows.value=c.state.sunShadow,x0.directionalLights.value=c.state.directional,x0.directionalLightShadows.value=c.state.directionalShadow,x0.spotLights.value=c.state.spot,x0.spotLightShadows.value=c.state.spotShadow,x0.rectAreaLights.value=c.state.rectArea,x0.ltc_1.value=c.state.rectAreaLTC1,x0.ltc_2.value=c.state.rectAreaLTC2,x0.pointLights.value=c.state.point,x0.pointLightShadows.value=c.state.pointShadow,x0.hemisphereLights.value=c.state.hemi,x0.sunShadowMatrix.value=c.state.sunShadowMatrix,x0.sunShadowCascade.value=c.state.sunShadowCascade,x0.directionalShadowMatrix.value=c.state.directionalShadowMatrix,x0.spotLightMatrix.value=c.state.spotLightMatrix,x0.spotLightMap.value=c.state.spotLightMap,x0.pointShadowMatrix.value=c.state.pointShadowMatrix;return l.numLightProbeGrids=r5(_.state.lightProbeGridArray),l.currentProgram=E6,l.uniformsList=null,E6}function o1(O,b,o,l,c){let O0=o0.get(O),h0=O0.currentProgram.id+","+l+","+c,R0=O0.programVariants.get(h0);if(R0===void 0)R0=zJ(O,b,o),O0.programVariants.set(h0,R0);else O0.currentProgram=R0,O0.uniformsList=null,O0.outputColorSpace=l,O0.toneMapping=c;return R0}function t5(O){if(O.uniformsList===null){let b=O.currentProgram.getUniforms();O.uniformsList=YQ.seqWithValue(b.seq,O.uniforms)}return O.uniformsList}function e5(O,b){let o=o0.get(O);o.outputColorSpace=b.outputColorSpace,o.batching=b.batching,o.batchingColor=b.batchingColor,o.instancing=b.instancing,o.instancingColor=b.instancingColor,o.instancingMorph=b.instancingMorph,o.skinning=b.skinning,o.morphTargets=b.morphTargets,o.morphNormals=b.morphNormals,o.morphColors=b.morphColors,o.morphTargetsCount=b.morphTargetsCount,o.numClippingPlanes=b.numClippingPlanes,o.numIntersection=b.numClipIntersection,o.vertexAlphas=b.vertexAlphas,o.vertexTangents=b.vertexTangents,o.toneMapping=b.toneMapping}function a1(O,b,o,l,c){if(b.isScene!==!0)b=H6;J6.resetTextureUnits();let O0=b.fog,h0=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?b.environment:null,R0=h===null?S.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:z6.workingColorSpace,_0=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,l0=t6.get(l.envMap||h0,_0),t0=l.vertexColors===!0&&!!o.attributes.color&&o.attributes.color.itemSize===4,E6=!!o.attributes.tangent&&(!!l.normalMap||l.anisotropy>0),x0=!!o.morphAttributes.position,G6=!!o.morphAttributes.normal,u6=!!o.morphAttributes.color,y6=q9;if(l.toneMapped){if(h===null||h.isXRRenderTarget===!0)y6=S.toneMapping}let v6=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,H8=v6!==void 0?v6.length:0,b0=o0.get(l),L8=_.state.lights;if(D0===!0){if(T0===!0||O!==m){let b6=O===m&&l.id===i;a.setState(l,O,b6)}}let w6=!1,Q7=!1;if(l.version===b0.__version){if(b0.needsLights&&b0.lightsStateVersion!==L8.state.version)w6=!0;else if(c.isBatchedMesh&&b0.batching===!1)w6=!0;else if(!c.isBatchedMesh&&b0.batching===!0)w6=!0;else if(c.isBatchedMesh&&b0.batchingColor===!0&&c._colorsTexture===null)w6=!0;else if(c.isBatchedMesh&&b0.batchingColor===!1&&c._colorsTexture!==null)w6=!0;else if(c.isInstancedMesh&&b0.instancing===!1)w6=!0;else if(!c.isInstancedMesh&&b0.instancing===!0)w6=!0;else if(c.isSkinnedMesh&&b0.skinning===!1)w6=!0;else if(!c.isSkinnedMesh&&b0.skinning===!0)w6=!0;else if(c.isInstancedMesh&&b0.instancingColor===!0&&c.instanceColor===null)w6=!0;else if(c.isInstancedMesh&&b0.instancingColor===!1&&c.instanceColor!==null)w6=!0;else if(c.isInstancedMesh&&b0.instancingMorph===!0&&c.morphTexture===null)w6=!0;else if(c.isInstancedMesh&&b0.instancingMorph===!1&&c.morphTexture!==null)w6=!0;else if(b0.envMap!==l0)w6=!0;else if(l.fog===!0&&b0.fog!==O0)w6=!0;else if(b0.numClippingPlanes!==void 0&&(b0.numClippingPlanes!==a.numPlanes||b0.numIntersection!==a.numIntersection))w6=!0;else if(b0.vertexAlphas!==t0)w6=!0;else if(b0.vertexTangents!==E6)w6=!0;else if(b0.morphTargets!==x0)w6=!0;else if(b0.morphNormals!==G6)w6=!0;else if(b0.morphColors!==u6)w6=!0;else if(b0.morphTargetsCount!==H8)w6=!0;else if(b0.numLightProbeGrids!==r5(_.state.lightProbeGridArray))w6=!0;else if(b0.outputColorSpace!==R0||b0.toneMapping!==y6)Q7=!0}else w6=!0,b0.__version=l.version;let G8=b0.currentProgram;if(w6===!0||Q7===!0){if(G8=Q7===!0?o1(l,b,c,R0,y6):zJ(l,b,c),P&&l.isNodeMaterial)P.onUpdateProgram(l,G8,b0)}let EQ=!1,b9=!1,$7=!1,P6=G8.getUniforms(),Z8=b0.uniforms;if(z0.useProgram(G8.program))EQ=!0,b9=!0,$7=!0;if(l.id!==i)i=l.id,b9=!0;if(EQ||m!==O){if(z0.buffers.depth.getReversed()&&O.reversedDepth!==!0)O._reversedDepth=!0,O.updateProjectionMatrix();P6.setValue(x,"projectionMatrix",O.projectionMatrix),P6.setValue(x,"viewMatrix",O.matrixWorldInverse);let e6=P6.map.cameraPosition;if(e6!==void 0)e6.setValue(x,u0.setFromMatrixPosition(O.matrixWorld));if(c6.logarithmicDepthBuffer)P6.setValue(x,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2));if(l.isMeshPhongMaterial||l.isMeshToonMaterial||l.isMeshLambertMaterial||l.isMeshBasicMaterial||l.isMeshStandardMaterial||l.isShaderMaterial)P6.setValue(x,"isOrthographic",O.isOrthographicCamera===!0);if(m!==O)m=O,b9=!0,$7=!0}if(b0.needsLights){if(L8.state.sunShadowMap.length>0)P6.setValue(x,"sunShadowMap",L8.state.sunShadowMap,J6);if(L8.state.directionalShadowMap.length>0)P6.setValue(x,"directionalShadowMap",L8.state.directionalShadowMap,J6);if(L8.state.spotShadowMap.length>0)P6.setValue(x,"spotShadowMap",L8.state.spotShadowMap,J6);if(L8.state.pointShadowMap.length>0)P6.setValue(x,"pointShadowMap",L8.state.pointShadowMap,J6)}if(c.isSkinnedMesh){P6.setOptional(x,c,"bindMatrix"),P6.setOptional(x,c,"bindMatrixInverse");let b6=c.skeleton;if(b6){if(b6.boneTexture===null)b6.computeBoneTexture();P6.setValue(x,"boneTexture",b6.boneTexture,J6)}}if(c.isBatchedMesh){if(P6.setOptional(x,c,"batchingTexture"),P6.setValue(x,"batchingTexture",c._matricesTexture,J6),P6.setOptional(x,c,"batchingIdTexture"),P6.setValue(x,"batchingIdTexture",c._indirectTexture,J6),P6.setOptional(x,c,"batchingColorTexture"),c._colorsTexture!==null)P6.setValue(x,"batchingColorTexture",c._colorsTexture,J6)}let s8=o.morphAttributes;if(s8.position!==void 0||s8.normal!==void 0||s8.color!==void 0)d0.update(c,o,G8);if(b9||b0.receiveShadow!==c.receiveShadow)b0.receiveShadow=c.receiveShadow,P6.setValue(x,"receiveShadow",c.receiveShadow);if((l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial)&&l.envMap===null&&b.environment!==null)Z8.envMapIntensity.value=b.environmentIntensity;if(Z8.dfgLUT!==void 0)Z8.dfgLUT.value=GV();if(b9){if(P6.setValue(x,"toneMappingExposure",S.toneMappingExposure),b0.needsLights)r1(Z8,$7);if(O0&&l.fog===!0)J0.refreshFogUniforms(Z8,O0);if(J0.refreshMaterialUniforms(Z8,l,m0,f0,_.state.transmissionRenderTarget[O.id]),b0.needsLights&&b0.numLightProbeGrids>0){let b6=M,e6=0;for(let K9 of _.state.lightProbeGridArray){if(K9.texture===null)continue;b6.textures[e6]=K9.texture,b6.min[e6]=K9.boundingBox.min,b6.max[e6]=K9.boundingBox.max,b6.resolution[e6]=K9.resolution,b6.intensity[e6]=K9.intensity,e6++}for(let K9 in b6)b6[K9].length=e6;Z8.probesSH.value=b6.textures,Z8.probesMin.value=b6.min,Z8.probesMax.value=b6.max,Z8.probesResolution.value=b6.resolution,Z8.probesIntensity.value=b6.intensity}YQ.upload(x,t5(b0),Z8,J6)}if(l.isShaderMaterial&&l.uniformsNeedUpdate===!0)YQ.upload(x,t5(b0),Z8,J6),l.uniformsNeedUpdate=!1;if(l.isSpriteMaterial)P6.setValue(x,"center",c.center);if(P6.setValue(x,"modelViewMatrix",c.modelViewMatrix),P6.setValue(x,"normalMatrix",c.normalMatrix),P6.setValue(x,"modelMatrix",c.matrixWorld),l.uniformsGroups!==void 0){let b6=l.uniformsGroups;for(let e6=0,K9=b6.length;e6<K9;e6++){let QX=b6[e6];M0.update(QX,G8),M0.bind(QX,G8)}}return G8}function r1(O,b){O.ambientLightColor.needsUpdate=b,O.sunLights.needsUpdate=b,O.sunLightShadows.needsUpdate=b,O.directionalLights.needsUpdate=b,O.directionalLightShadows.needsUpdate=b,O.pointLights.needsUpdate=b,O.pointLightShadows.needsUpdate=b,O.spotLights.needsUpdate=b,O.spotLightShadows.needsUpdate=b,O.rectAreaLights.needsUpdate=b,O.hemisphereLights.needsUpdate=b}function t1(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return p},this.getActiveMipmapLevel=function(){return u},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(O,b,o){let l=o0.get(O);if(l.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,l.__autoAllocateDepthBuffer===!1)l.__useRenderToTexture=!1;o0.get(O.texture).__webglTexture=b,o0.get(O.depthTexture).__webglTexture=l.__autoAllocateDepthBuffer?void 0:o,l.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,b){let o=o0.get(O);o.__webglFramebuffer=b,o.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(O,b=0,o=0){h=O,p=b,u=o;let l=null,c=!1,O0=!1;if(O){let R0=o0.get(O);if(R0.__useDefaultFramebuffer!==void 0){z0.bindFramebuffer(x.FRAMEBUFFER,R0.__webglFramebuffer),n.copy(O.viewport),F0.copy(O.scissor),N0=O.scissorTest,z0.viewport(n),z0.scissor(F0),z0.setScissorTest(N0),i=-1;return}else if(R0.__webglFramebuffer===void 0)J6.setupRenderTarget(O);else if(R0.__hasExternalTextures)J6.rebindTextures(O,o0.get(O.texture).__webglTexture,o0.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let t0=O.depthTexture;if(R0.__boundDepthTexture!==t0){if(t0!==null&&o0.has(t0)&&(O.width!==t0.image.width||O.height!==t0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J6.setupDepthRenderbuffer(O)}}let _0=O.texture;if(_0.isData3DTexture||_0.isDataArrayTexture||_0.isCompressedArrayTexture)O0=!0;let l0=o0.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget){if(Array.isArray(l0[b]))l=l0[b][o];else l=l0[b];c=!0}else if(O.samples>0&&J6.useMultisampledRTT(O)===!1)l=o0.get(O).__webglMultisampledFramebuffer;else if(Array.isArray(l0))l=l0[o];else l=l0;n.copy(O.viewport),F0.copy(O.scissor),N0=O.scissorTest}else n.copy(W6).multiplyScalar(m0).round(),F0.copy(s0).multiplyScalar(m0).round(),N0=O6;if(o!==0)l=y;if(z0.bindFramebuffer(x.FRAMEBUFFER,l))z0.drawBuffers(O,l);if(z0.viewport(n),z0.scissor(F0),z0.setScissorTest(N0),c){let R0=o0.get(O.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+b,R0.__webglTexture,o)}else if(O0){let R0=b;for(let _0=0;_0<O.textures.length;_0++){let l0=o0.get(O.textures[_0]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+_0,l0.__webglTexture,o,R0)}}else if(O!==null&&o!==0){let R0=o0.get(O.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,R0.__webglTexture,o)}i=-1};function JX(O){let b=o0.get(O);if(b.__readFormat!==O.format||b.__readType!==O.type)b.__readFormat=O.format,b.__readType=O.type,b.__formatReadable=c6.textureFormatReadable(O.format),b.__typeReadable=c6.textureTypeReadable(O.type);return b}if(this.readRenderTargetPixels=function(O,b,o,l,c,O0,h0,R0=0){if(!(O&&O.isWebGLRenderTarget)){n0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _0=o0.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&h0!==void 0)_0=_0[h0];if(Array.isArray(_0))_0=_0[0];if(_0){let l0=z0.getBoundFramebuffer(x.READ_FRAMEBUFFER);z0.bindFramebuffer(x.READ_FRAMEBUFFER,_0);try{let t0=O.textures[R0],E6=t0.format,x0=t0.type;if(O.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+R0);let G6=JX(t0);if(G6.__formatReadable===!1){n0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(G6.__typeReadable===!1){n0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(b>=0&&b<=O.width-l&&(o>=0&&o<=O.height-c))x.readPixels(b,o,l,c,X0.convert(E6),X0.convert(x0),O0)}finally{z0.bindFramebuffer(x.READ_FRAMEBUFFER,l0)}}},this.readRenderTargetPixelsAsync=async function(O,b,o,l,c,O0,h0,R0=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _0=o0.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&h0!==void 0)_0=_0[h0];if(Array.isArray(_0))_0=_0[0];if(_0)if(b>=0&&b<=O.width-l&&(o>=0&&o<=O.height-c)){let l0=z0.getBoundFramebuffer(x.READ_FRAMEBUFFER);z0.bindFramebuffer(x.READ_FRAMEBUFFER,_0);let t0=O.textures[R0],E6=t0.format,x0=t0.type;if(O.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+R0);let G6=JX(t0);if(G6.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(G6.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let u6=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,u6),x.bufferData(x.PIXEL_PACK_BUFFER,O0.byteLength,x.STREAM_READ),x.readPixels(b,o,l,c,X0.convert(E6),X0.convert(x0),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),z0.bindFramebuffer(x.READ_FRAMEBUFFER,l0);let y6=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await mU(x,y6,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,u6),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,O0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(u6),x.deleteSync(y6),O0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,b=null,o=0){let l=Math.pow(2,-o),c=Math.floor(O.image.width*l),O0=Math.floor(O.image.height*l),h0=b!==null?b.x:0,R0=b!==null?b.y:0;J6.setTexture2D(O,0),z0.activeTexture(x.TEXTURE0),x.copyTexSubImage2D(x.TEXTURE_2D,o,0,0,h0,R0,c,O0),z0.unbindTexture()},this.copyTextureToTexture=function(O,b,o=null,l=null,c=0,O0=0){let h0,R0,_0,l0,t0,E6,x0,G6,u6,y6=O.isCompressedTexture?O.mipmaps[O0]:O.image;if(o!==null)h0=o.max.x-o.min.x,R0=o.max.y-o.min.y,_0=o.isBox3?o.max.z-o.min.z:1,l0=o.min.x,t0=o.min.y,E6=o.isBox3?o.min.z:0;else{let P6=Math.pow(2,-c);if(h0=Math.floor(O.width*P6),R0=Math.floor(O.height*P6),O.isDataArrayTexture)_0=y6.depth;else if(O.isData3DTexture)_0=Math.floor(y6.depth*P6);else _0=1;l0=0,t0=0,E6=0}if(l!==null)x0=l.x,G6=l.y,u6=l.z;else x0=0,G6=0,u6=0;let v6=X0.convert(b.format),H8=X0.convert(b.type),b0;if(b.isData3DTexture)J6.setTexture3D(b,0),b0=x.TEXTURE_3D;else if(b.isDataArrayTexture||b.isCompressedArrayTexture)J6.setTexture2DArray(b,0),b0=x.TEXTURE_2D_ARRAY;else J6.setTexture2D(b,0),b0=x.TEXTURE_2D;z0.activeTexture(x.TEXTURE0),z0.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,b.flipY),z0.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),z0.pixelStorei(x.UNPACK_ALIGNMENT,b.unpackAlignment);let L8=z0.getParameter(x.UNPACK_ROW_LENGTH),w6=z0.getParameter(x.UNPACK_IMAGE_HEIGHT),Q7=z0.getParameter(x.UNPACK_SKIP_PIXELS),G8=z0.getParameter(x.UNPACK_SKIP_ROWS),EQ=z0.getParameter(x.UNPACK_SKIP_IMAGES);z0.pixelStorei(x.UNPACK_ROW_LENGTH,y6.width),z0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,y6.height),z0.pixelStorei(x.UNPACK_SKIP_PIXELS,l0),z0.pixelStorei(x.UNPACK_SKIP_ROWS,t0),z0.pixelStorei(x.UNPACK_SKIP_IMAGES,E6);let b9=O.isDataArrayTexture||O.isData3DTexture,$7=b.isDataArrayTexture||b.isData3DTexture;if(O.isDepthTexture){let P6=o0.get(O),Z8=o0.get(b),s8=o0.get(P6.__renderTarget),b6=o0.get(Z8.__renderTarget);z0.bindFramebuffer(x.READ_FRAMEBUFFER,s8.__webglFramebuffer),z0.bindFramebuffer(x.DRAW_FRAMEBUFFER,b6.__webglFramebuffer);for(let e6=0;e6<_0;e6++){if(b9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,o0.get(O).__webglTexture,c,E6+e6),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,o0.get(b).__webglTexture,O0,u6+e6);x.blitFramebuffer(l0,t0,l0+h0,t0+R0,x0,G6,x0+h0,G6+R0,x.DEPTH_BUFFER_BIT,x.NEAREST)}z0.bindFramebuffer(x.READ_FRAMEBUFFER,null),z0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(c!==0||O.isRenderTargetTexture||o0.has(O)){let P6=o0.get(O),Z8=o0.get(b);z0.bindFramebuffer(x.READ_FRAMEBUFFER,j),z0.bindFramebuffer(x.DRAW_FRAMEBUFFER,f);for(let s8=0;s8<_0;s8++){if(b9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,P6.__webglTexture,c,E6+s8);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,P6.__webglTexture,c);if($7)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Z8.__webglTexture,O0,u6+s8);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Z8.__webglTexture,O0);if(c!==0)x.blitFramebuffer(l0,t0,l0+h0,t0+R0,x0,G6,x0+h0,G6+R0,x.COLOR_BUFFER_BIT,x.NEAREST);else if($7)x.copyTexSubImage3D(b0,O0,x0,G6,u6+s8,l0,t0,h0,R0);else x.copyTexSubImage2D(b0,O0,x0,G6,l0,t0,h0,R0)}z0.bindFramebuffer(x.READ_FRAMEBUFFER,null),z0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if($7)if(O.isDataTexture||O.isData3DTexture)x.texSubImage3D(b0,O0,x0,G6,u6,h0,R0,_0,v6,H8,y6.data);else if(b.isCompressedArrayTexture)x.compressedTexSubImage3D(b0,O0,x0,G6,u6,y6.width,y6.height,_0,v6,y6.data);else x.texSubImage3D(b0,O0,x0,G6,u6,h0,R0,_0,v6,H8,y6);else if(O.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,O0,x0,G6,h0,R0,v6,H8,y6.data);else if(O.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,O0,x0,G6,y6.width,y6.height,v6,y6.data);else x.texSubImage2D(x.TEXTURE_2D,O0,x0,G6,h0,R0,v6,H8,y6);if(z0.pixelStorei(x.UNPACK_ROW_LENGTH,L8),z0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,w6),z0.pixelStorei(x.UNPACK_SKIP_PIXELS,Q7),z0.pixelStorei(x.UNPACK_SKIP_ROWS,G8),z0.pixelStorei(x.UNPACK_SKIP_IMAGES,EQ),O0===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0)x.generateMipmap(b0);z0.unbindTexture()},this.initRenderTarget=function(O){if(o0.get(O).__webglFramebuffer===void 0)J6.setupRenderTarget(O)},this.initTexture=function(O){if(O.isCubeTexture)J6.setTextureCube(O,0);else if(O.isData3DTexture)J6.setTexture3D(O,0);else if(O.isDataArrayTexture||O.isCompressedArrayTexture)J6.setTexture2DArray(O,0);else J6.setTexture2D(O,0);z0.unbindTexture()},this.resetState=function(){p=0,u=0,h=null,z0.reset(),H0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=z6._getDrawingBufferColorSpace(J),Q.unpackColorSpace=z6._getUnpackColorSpace()}}var B8={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},Z6=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +200€",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+100€ Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],dW=[0,50,100,200],z5=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra ℳ 200.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras ℳ 200.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras ℳ 150.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas ℳ 75.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas ℳ 25 por cada casa y ℳ 100 por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das ℳ 25 a cada jugador.",action:"payEach",amount:25}],L5=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras ℳ 200.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras ℳ 100.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas ℳ 50.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras ℳ 30 de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras ℳ 50.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas ℳ 100.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras ℳ 100.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas ℳ 50.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: ℳ 40 por casa y ℳ 115 por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra ℳ 200.",action:"moveTo",target:0}],v9=[{id:"green",label:"Verde",color:"#2ca657",hex:2926167},{id:"blue",label:"Azul",color:"#4c8ed1",hex:5017297},{id:"purple",label:"Morado",color:"#7564b3",hex:7693491},{id:"pink",label:"Rosa",color:"#cc6690",hex:13395600},{id:"orange",label:"Naranja",color:"#df8330",hex:14648112},{id:"teal",label:"Turquesa",color:"#2ba0a3",hex:2859171}],Q9=[{id:"tophat",emoji:"\uD83C\uDFA9",label:"Sombrero de Copa",color:"#2ca657",hex:2926167},{id:"dog",emoji:"\uD83D\uDC15",label:"Perrito Scottie",color:"#4c8ed1",hex:5017297},{id:"car",emoji:"\uD83C\uDFCE️",label:"Coche Clásico",color:"#7564b3",hex:7693491},{id:"ship",emoji:"\uD83D\uDEA2",label:"Barco Acorazado",color:"#cc6690",hex:13395600},{id:"boot",emoji:"\uD83E\uDD7E",label:"Bota Clásica",color:"#df8330",hex:14648112},{id:"thimble",emoji:"\uD83E\uDEA1",label:"Dedal de Plata",color:"#2ba0a3",hex:2859171},{id:"cat",emoji:"\uD83D\uDC08",label:"Gato",color:"#2ca657",hex:2926167},{id:"penguin",emoji:"\uD83D\uDC27",label:"Pingüino",color:"#4c8ed1",hex:5017297},{id:"duck",emoji:"\uD83E\uDD86",label:"Patito",color:"#7564b3",hex:7693491},{id:"dino",emoji:"\uD83E\uDD96",label:"T-Rex",color:"#cc6690",hex:13395600},{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna Nazarena",color:"#df8330",hex:14648112},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco",color:"#2ba0a3",hex:2859171}];var lW={type:"change"},R5={type:"start"},nW={type:"end"},y$=new z7,cW=new v8,VV=Math.cos(70*h8.DEG2RAD),$8=new w,M8=2*Math.PI,I6={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},O5=0.000001;class B5 extends _${constructor(J,Q=null){super(J,Q);if(this.state=I6.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:u9.ROTATE,MIDDLE:u9.DOLLY,RIGHT:u9.PAN},this.touches={ONE:d9.ROTATE,TWO:d9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new b8,this._lastTargetPosition=new w,this._quat=new b8().setFromUnitVectors(J.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new XQ,this._sphericalDelta=new XQ,this._scale=1,this._panOffset=new w,this._rotateStart=new r,this._rotateEnd=new r,this._rotateDelta=new r,this._panStart=new r,this._panEnd=new r,this._panDelta=new r,this._dollyStart=new r,this._dollyEnd=new r,this._dollyDelta=new r,this._dollyDirection=new w,this._mouse=new r,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kV.bind(this),this._onPointerDown=DV.bind(this),this._onPointerUp=EV.bind(this),this._onContextMenu=PV.bind(this),this._onMouseWheel=OV.bind(this),this._onKeyDown=RV.bind(this),this._onTouchStart=BV.bind(this),this._onTouchMove=MV.bind(this),this._onMouseDown=zV.bind(this),this._onMouseMove=LV.bind(this),this._interceptControlDown=CV.bind(this),this._interceptControlUp=wV.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=I6.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(lW),this.update(),this.state=I6.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if($8.copy(Q).sub(this.target),$8.applyQuaternion(this._quat),this._spherical.setFromVector3($8),this.autoRotate&&this.state===I6.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=M8;else if($>Math.PI)$-=M8;if(Z<-Math.PI)Z+=M8;else if(Z>Math.PI)Z-=M8;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=X!=this._spherical.radius}if($8.setFromSpherical(this._spherical),$8.applyQuaternion(this._quatInverse),Q.copy(this.target).add($8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let U=$8.length();X=this._clampDistance(U*this._scale);let Y=U-X;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),K=!!Y}else if(this.object.isOrthographicCamera){let U=new w(this._mouse.x,this._mouse.y,0);U.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=Y!==this.object.zoom;let W=new w(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(U),this.object.updateMatrixWorld(),X=$8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(y$.origin.copy(this.object.position),y$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(y$.direction))<VV)this.object.lookAt(this.target);else cW.setFromNormalAndCoplanarPoint(this.object.up,this.target),y$.intersectPlane(cW,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>O5||8*(1-this._lastQuaternion.dot(this.object.quaternion))>O5||this._lastTargetPosition.distanceToSquared(this.target)>O5)return this.dispatchEvent(lW),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return M8/60*this.autoRotateSpeed*J;else return M8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){$8.setFromMatrixColumn(Q,0),$8.multiplyScalar(-J),this._panOffset.add($8)}_panUp(J,Q){if(this.screenSpacePanning===!0)$8.setFromMatrixColumn(Q,1);else $8.setFromMatrixColumn(Q,0),$8.crossVectors(this.object.up,$8);$8.multiplyScalar(J),this._panOffset.add($8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;$8.copy(Z).sub(this.target);let K=$8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,X=$.width,U=$.height;this._mouse.x=Z/X*2-1,this._mouse.y=-(K/U)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientY),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(M8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(M8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(M8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-M8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(M8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-M8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(M8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(M8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=(J.pageX+Q.x)*0.5,U=(J.pageY+Q.y)*0.5;this._updateZoomParameters(X,U)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new r,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function DV(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function kV(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function EV(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nW),this.state=I6.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function zV(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case u9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=I6.DOLLY;break;case u9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=I6.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=I6.ROTATE}break;case u9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=I6.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=I6.PAN}break;default:this.state=I6.NONE}if(this.state!==I6.NONE)this.dispatchEvent(R5)}function LV(J){switch(this.state){case I6.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case I6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case I6.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function OV(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==I6.NONE)return;J.preventDefault(),this.dispatchEvent(R5),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(nW)}function RV(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function BV(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case d9.ROTATE:if(this.enableRotate===!1){this.state=I6.NONE;break}this._handleTouchStartRotate(J),this.state=I6.TOUCH_ROTATE;break;case d9.PAN:if(this.enablePan===!1){this.state=I6.NONE;break}this._handleTouchStartPan(J),this.state=I6.TOUCH_PAN;break;default:this.state=I6.NONE}break;case 2:switch(this.touches.TWO){case d9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=I6.TOUCH_DOLLY_PAN;break;case d9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=I6.TOUCH_DOLLY_ROTATE;break;default:this.state=I6.NONE}break;default:this.state=I6.NONE}if(this.state!==I6.NONE)this.dispatchEvent(R5)}function MV(J){switch(this._trackPointer(J),this.state){case I6.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case I6.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case I6.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case I6.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=I6.NONE}}function PV(J){if(this.enabled===!1)return;J.preventDefault()}function CV(J){if(J.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function wV(J){if(J.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class M5 extends KJ{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new r0;J.deleteAttribute("uv");let Q=new Y0({side:k8}),$=new Y0,Z=new UJ(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new q0(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let X=new N$(J,$,6),U=new U8;U.position.set(-10.906,2.009,1.846),U.rotation.set(0,-0.195,0),U.scale.set(2.328,7.905,4.651),U.updateMatrix(),X.setMatrixAt(0,U.matrix),U.position.set(-5.607,-0.754,-0.758),U.rotation.set(0,0.994,0),U.scale.set(1.97,1.534,3.955),U.updateMatrix(),X.setMatrixAt(1,U.matrix),U.position.set(6.167,0.857,7.803),U.rotation.set(0,0.561,0),U.scale.set(3.927,6.285,3.687),U.updateMatrix(),X.setMatrixAt(2,U.matrix),U.position.set(-2.017,0.018,6.124),U.rotation.set(0,0.333,0),U.scale.set(2.002,4.566,2.064),U.updateMatrix(),X.setMatrixAt(3,U.matrix),U.position.set(2.291,-0.756,-2.621),U.rotation.set(0,-0.286,0),U.scale.set(1.546,1.552,1.496),U.updateMatrix(),X.setMatrixAt(4,U.matrix),U.position.set(-2.193,-0.369,-5.547),U.rotation.set(0,0.516,0),U.scale.set(3.875,3.487,2.986),U.updateMatrix(),X.setMatrixAt(5,U.matrix),this.add(X);let Y=new q0(J,FJ(50));Y.position.set(-16.116,14.37,8.208),Y.scale.set(0.1,2.428,2.739),this.add(Y);let W=new q0(J,FJ(50));W.position.set(-16.109,18.021,-8.207),W.scale.set(0.1,2.425,2.751),this.add(W);let q=new q0(J,FJ(17));q.position.set(14.904,12.198,-1.832),q.scale.set(0.15,4.265,6.331),this.add(q);let N=new q0(J,FJ(43));N.position.set(-0.462,8.89,14.52),N.scale.set(4.38,5.441,0.088),this.add(N);let H=new q0(J,FJ(20));H.position.set(3.235,11.486,-12.541),H.scale.set(2.5,2,0.1),this.add(H);let F=new q0(J,FJ(100));F.position.set(0,20,0),F.scale.set(1,0.1,1),this.add(F)}dispose(){super.dispose();let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function FJ(J){return new O$({color:0,emissive:16777215,emissiveIntensity:J})}var qQ=new w;function m8(J,Q,$,Z,K,X){let U=2*Math.PI*K/4,Y=Math.max(X-2*K,0),W=Math.PI/4;qQ.copy(Q),qQ[Z]=0,qQ.normalize();let q=0.5*U/(U+Y),N=1-qQ.angleTo(J)/W;if(Math.sign(qQ[$])===1)return N*q;else return Y/(U+Y)+q+q*(1-N)}class l6 extends r0{constructor(J=1,Q=1,$=1,Z=2,K=0.1){let X=Z*2+1;K=Math.min(J/2,Q/2,$/2,K);super(1,1,1,X,X,X);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Q,depth:$,segments:Z,radius:K},X===1)return;let U=this.toNonIndexed();this.index=null,this.attributes.position=U.attributes.position,this.attributes.normal=U.attributes.normal,this.attributes.uv=U.attributes.uv;let Y=new w,W=new w,q=new w(J,Q,$).divideScalar(2).subScalar(K),N=this.attributes.position.array,H=this.attributes.normal.array,F=this.attributes.uv.array,G=N.length/6,V=new w,z=0.5/X;for(let k=0,D=0;k<N.length;k+=3,D+=2)switch(Y.fromArray(N,k),W.copy(Y),W.x-=Math.sign(W.x)*z,W.y-=Math.sign(W.y)*z,W.z-=Math.sign(W.z)*z,W.normalize(),N[k+0]=q.x*Math.sign(Y.x)+W.x*K,N[k+1]=q.y*Math.sign(Y.y)+W.y*K,N[k+2]=q.z*Math.sign(Y.z)+W.z*K,H[k+0]=W.x,H[k+1]=W.y,H[k+2]=W.z,Math.floor(k/G)){case 0:V.set(1,0,0),F[D+0]=m8(V,W,"z","y",K,$),F[D+1]=1-m8(V,W,"y","z",K,Q);break;case 1:V.set(-1,0,0),F[D+0]=1-m8(V,W,"z","y",K,$),F[D+1]=1-m8(V,W,"y","z",K,Q);break;case 2:V.set(0,1,0),F[D+0]=1-m8(V,W,"x","z",K,J),F[D+1]=m8(V,W,"z","x",K,$);break;case 3:V.set(0,-1,0),F[D+0]=1-m8(V,W,"x","z",K,J),F[D+1]=1-m8(V,W,"z","x",K,$);break;case 4:V.set(0,0,1),F[D+0]=1-m8(V,W,"x","y",K,J),F[D+1]=1-m8(V,W,"y","x",K,Q);break;case 5:V.set(0,0,-1),F[D+0]=m8(V,W,"x","y",K,J),F[D+1]=1-m8(V,W,"y","x",K,Q);break}}static fromJSON(J){return new l6(J.width,J.height,J.depth,J.segments,J.radius)}}function D9(J,Q){let $=document.createElement("canvas");return $.width=J,$.height=Q,$}function k9(J,Q=4,$=1,Z=1){let K=new i9(J);if(K.colorSpace=n9,K.anisotropy=Q,$!==1||Z!==1)K.wrapS=dJ,K.wrapT=dJ,K.repeat.set($,Z);return K.needsUpdate=!0,K}function h$(J,Q,$,Z,K,X,U=3){let Y=Q.split(" "),W=[],q="";for(let F of Y){let G=q?`${q} ${F}`:F;if(J.measureText(G).width>K&&q)W.push(q),q=F;else q=G}if(q)W.push(q);let N=W.slice(0,U),H=(N.length-1)*X;N.forEach((F,G)=>J.fillText(F,$,Z-H/2+G*X))}function sW(){let Q=D9(128,128),$=Q.getContext("2d"),Z=$.createRadialGradient(64,64,10,64,64,61.44);return Z.addColorStop(0,"rgba(10, 14, 12, 0.85)"),Z.addColorStop(0.65,"rgba(10, 14, 12, 0.35)"),Z.addColorStop(1,"rgba(10, 14, 12, 0.0)"),$.fillStyle=Z,$.fillRect(0,0,128,128),k9(Q,2)}function iW(){let Q=D9(1024,1024),$=Q.getContext("2d");$.scale(0.5,0.5);let Z=$.createRadialGradient(1024,1024,120,1024,1024,1474.56);Z.addColorStop(0,"#ebe3d0"),Z.addColorStop(0.6,"#ddd3be"),Z.addColorStop(1,"#cfc3aa"),$.fillStyle=Z,$.fillRect(0,0,2048,2048),$.strokeStyle="rgba(100, 86, 65, 0.14)",$.lineWidth=2;for(let Y=0;Y<=2048;Y+=64)$.beginPath(),$.moveTo(Y,0),$.lineTo(Y,2048),$.stroke(),$.beginPath(),$.moveTo(0,Y),$.lineTo(2048,Y),$.stroke();$.save(),$.fillStyle="#4e8a38",$.beginPath(),$.roundRect(48,48,690,690,42),$.fill(),$.strokeStyle="#d6c7a7",$.lineWidth=14,$.stroke(),$.strokeStyle="#e5d8bc",$.lineWidth=54,$.lineCap="round",$.beginPath(),$.moveTo(96,690),$.quadraticCurveTo(390,410,690,120),$.stroke(),$.beginPath(),$.moveTo(140,150),$.quadraticCurveTo(380,390,670,660),$.stroke(),$.restore(),$.save(),$.fillStyle="#e8c474",$.beginPath(),$.roundRect(1310,48,690,690,42),$.fill(),$.strokeStyle="#c49844",$.lineWidth=10,$.stroke(),$.fillStyle="#2f7a38",$.beginPath(),$.roundRect(1558,770,442,490,36),$.fill(),$.restore(),$.save(),$.fillStyle="#cad2da",$.beginPath(),$.roundRect(48,1310,690,690,42),$.fill(),$.strokeStyle="#94a3b8",$.lineWidth=10,$.stroke(),$.fillStyle="#2d7052",$.fillRect(104,1683,450,265),$.strokeStyle="#ffffff",$.lineWidth=6,$.strokeRect(118,1697,422,237),$.beginPath(),$.moveTo(329,1697),$.lineTo(329,1934),$.stroke(),$.beginPath(),$.arc(329,1816,44,0,Math.PI*2),$.stroke(),$.fillStyle="#c25921",$.fillRect(118,1773,68,86),$.fillRect(472,1773,68,86),$.strokeRect(118,1773,68,86),$.strokeRect(472,1773,68,86),$.restore(),$.save(),$.fillStyle="#efe5cf",$.beginPath(),$.roundRect(1310,1310,690,690,42),$.fill(),$.strokeStyle="#1d4ed8",$.lineWidth=12,$.stroke(),$.strokeStyle="#d97706",$.lineWidth=5,$.beginPath(),$.roundRect(1330,1330,650,650,32),$.stroke(),$.restore();let K=148;$.fillStyle="#333a45",$.fillRect(1024-K/2,240,K,1568),$.fillRect(240,1024-K/2,1568,K),$.beginPath(),$.arc(1024,1024,452,0,Math.PI*2),$.fillStyle="#333a45",$.fill(),$.strokeStyle="#f3ece0",$.lineWidth=10,$.beginPath(),$.arc(1024,1024,458,0,Math.PI*2),$.stroke(),$.save(),$.strokeStyle="rgba(255,255,255,0.68)",$.lineWidth=6,$.setLineDash([28,24]),$.beginPath(),$.arc(1024,1024,396,0,Math.PI*2),$.stroke(),$.restore(),$.fillStyle="rgba(255,255,255,0.82)";let X=(Y,W,q)=>{for(let N=-3;N<=3;N++)if(q)$.fillRect(Y+N*19-5,W-22,10,44);else $.fillRect(Y-22,W+N*19-5,44,10)};X(1024,532,!0),X(1024,1516,!0),X(532,1024,!1),X(1516,1024,!1),$.save(),$.beginPath(),$.arc(1024,1024,332,0,Math.PI*2);let U=$.createRadialGradient(1024,1024,30,1024,1024,332);return U.addColorStop(0,"#1e5b3f"),U.addColorStop(0.75,"#133d2a"),U.addColorStop(1,"#0b2619"),$.fillStyle=U,$.fill(),$.lineWidth=14,$.strokeStyle="#d97706",$.stroke(),$.strokeStyle="rgba(251, 191, 36, 0.22)",$.lineWidth=4,$.beginPath(),$.arc(1024,1024,278,0,Math.PI*2),$.stroke(),$.fillStyle="rgba(254, 243, 199, 0.28)",$.textAlign="center",$.textBaseline="middle",$.font="900 44px system-ui, sans-serif",$.fillText("DOS HERMANAS",1024,828),$.font="800 24px system-ui, sans-serif",$.fillText("EDICIÓN NAZARENA 3D",1024,1230),$.restore(),$.strokeStyle="#1e3a8a",$.lineWidth=16,$.strokeRect(12,12,2024,2024),$.strokeStyle="#d97706",$.lineWidth=6,$.strokeRect(28,28,1992,1992),k9(Q,8)}function oW(J=3,Q=2){let Z=D9(256,256),K=Z.getContext("2d");K.fillStyle="#9c3e23",K.fillRect(0,0,256,256);let X=8,U=8,Y=256/X,W=256/U;for(let q=0;q<X;q++)for(let N=0;N<U;N++){let H=N*W+(q%2?W*0.5:0),F=q*Y,G=(q*7+N*13)%21-10,V=K.createLinearGradient(H,F,H+W,F);V.addColorStop(0,`rgb(${148+G}, ${58+G*0.4}, ${33+G*0.3})`),V.addColorStop(0.5,`rgb(${214+G}, ${98+G*0.4}, ${58+G*0.3})`),V.addColorStop(1,`rgb(${132+G}, ${47+G*0.3}, ${26+G*0.2})`),K.fillStyle=V,K.beginPath(),K.roundRect(H%256,F+1,W-1,Y-2,4),K.fill(),K.fillStyle="rgba(38, 12, 5, 0.36)",K.fillRect(0,F+Y-3,256,3)}return k9(Z,4,J,Q)}function b$(J="#f7f1e3",Q=2,$=2){let K=D9(256,256),X=K.getContext("2d");X.fillStyle=J,X.fillRect(0,0,256,256);for(let U=0;U<1600;U++){let Y=Math.random()*0.05;X.fillStyle=Math.random()>0.5?`rgba(255,255,255,${Y})`:`rgba(92,70,45,${Y})`,X.fillRect(Math.random()*256,Math.random()*256,3,3)}return k9(K,4,Q,$)}function aW(J=3,Q=2){let Z=D9(256,256),K=Z.getContext("2d");K.fillStyle="#ddd0bc",K.fillRect(0,0,256,256);let X=10,U=5,Y=256/X,W=256/U;for(let q=0;q<X;q++)for(let N=-1;N<=U;N++){let H=N*W+(q%2?W*0.5:0),F=q*Y,G=(q*17+N*29)%24-12;K.fillStyle=`rgb(${178+G}, ${88+G*0.5}, ${58+G*0.4})`,K.fillRect(H+2,F+2,W-4,Y-4)}return k9(Z,4,J,Q)}function rW(){let Q=D9(256,256),$=Q.getContext("2d");$.fillStyle="#dce4ee",$.fillRect(0,0,256,256);for(let Z=0;Z<6;Z++)for(let K=0;K<4;K++){let X=10+K*60,U=10+Z*41,Y=$.createLinearGradient(X,U,X,U+30);Y.addColorStop(0,"#0f2942"),Y.addColorStop(0.5,"#38bdf8"),Y.addColorStop(1,"#0c4a6e"),$.fillStyle=Y,$.fillRect(X,U,48,30),$.strokeStyle="#334155",$.lineWidth=3,$.strokeRect(X,U,48,30)}return k9(Q,4)}function tW(){let J=D9(512,512),Q=J.getContext("2d");Q.fillStyle="#4a2b17",Q.fillRect(0,0,512,512);for(let $=0;$<512;$+=2){let Z=Math.sin($*0.06)*16+Math.sin($*0.2)*5+(Math.random()-0.5)*7;Q.fillStyle=`rgb(${86+Z}, ${50+Z*0.55}, ${27+Z*0.3})`,Q.fillRect(0,$,512,2)}return k9(J,4,3,3)}function NQ(J,Q,$,Z="#ffffff",K=""){let X=D9(512,160),U=X.getContext("2d"),Y=U.createLinearGradient(0,0,512,160);if(Y.addColorStop(0,Q),Y.addColorStop(1,"#090d16"),U.fillStyle=Y,U.fillRect(0,0,512,160),U.strokeStyle=Z,U.lineWidth=10,U.strokeRect(8,8,496,144),U.fillStyle=$,U.textAlign="center",U.textBaseline="middle",U.font=K?"900 46px system-ui, sans-serif":"900 54px system-ui, sans-serif",U.fillText(J,256,K?66:84,456),K)U.fillStyle=Z,U.font="800 24px system-ui, sans-serif",U.fillText(K,256,118,440);return k9(X,4)}function eW(J){let $=J.id%10===0?384:256,Z=384,K=D9($,384),X=K.getContext("2d");if(J.type==="station"){let U=X.createLinearGradient(0,0,$,384);U.addColorStop(0,"#131029"),U.addColorStop(1,"#2b1c54"),X.fillStyle=U}else if(J.type==="festivity"){let U=X.createLinearGradient(0,0,0,384);U.addColorStop(0,"#fff7ed"),U.addColorStop(1,"#fed7aa"),X.fillStyle=U}else if(J.type==="go"){let U=X.createLinearGradient(0,0,$,384);U.addColorStop(0,"#dcfce7"),U.addColorStop(1,"#bbf7d0"),X.fillStyle=U}else if(J.type==="jail")X.fillStyle="#ebedf0";else if(J.type==="parking"){let U=X.createLinearGradient(0,0,$,384);U.addColorStop(0,"#ecfccb"),U.addColorStop(1,"#fef08a"),X.fillStyle=U}else if(J.type==="gojail"){let U=X.createLinearGradient(0,0,$,384);U.addColorStop(0,"#fee2e2"),U.addColorStop(1,"#fecaca"),X.fillStyle=U}else{let U=X.createLinearGradient(0,0,0,384);U.addColorStop(0,"#faf8f2"),U.addColorStop(1,"#ede8dc"),X.fillStyle=U}if(X.fillRect(0,0,$,384),X.strokeStyle="#1e2c23",X.lineWidth=8,X.strokeRect(4,4,$-8,376),X.strokeStyle="rgba(217, 119, 6, 0.28)",X.lineWidth=2,X.strokeRect(12,12,$-24,360),X.textAlign="center",X.textBaseline="middle",J.type==="property"){let U=B8[J.group];X.fillStyle=U.bg,X.fillRect(8,8,$-16,86),X.strokeStyle="#1e2c23",X.lineWidth=6,X.beginPath(),X.moveTo(8,94),X.lineTo($-8,94),X.stroke(),X.fillStyle="rgba(255,255,255,0.2)",X.fillRect(8,8,$-16,26),X.fillStyle="#122017",X.font="800 30px system-ui, -apple-system, sans-serif",h$(X,J.name.toUpperCase(),$/2,198,$-28,34,3),X.strokeStyle="rgba(27,43,33,0.18)",X.lineWidth=3,X.beginPath(),X.moveTo(42,290),X.lineTo($-42,290),X.stroke(),X.fillStyle="#163020",X.font="900 38px system-ui, -apple-system, sans-serif",X.fillText(`ℳ ${J.price}`,$/2,336)}else if(J.type==="station"){let U=J.id===5?"#f59e0b":J.id===15?"#22d3ee":"#c084fc";X.strokeStyle=U,X.lineWidth=8,X.strokeRect(14,14,$-28,356),X.fillStyle=U,X.font="800 20px system-ui, sans-serif",X.fillText(J.sub.toUpperCase(),$/2,54),X.font="68px serif",X.fillText(J.icon,$/2,142),X.fillStyle="#ffffff",X.font="900 34px system-ui, sans-serif",h$(X,J.name,$/2,240,$-32,38,2),X.fillStyle="#fde047",X.font="900 38px system-ui, sans-serif",X.fillText(`ℳ ${J.price}`,$/2,332)}else if(J.type==="jail"){X.fillStyle="#ffedd5",X.fillRect($*0.26,8,$*0.74-8,276.48),X.fillStyle="#c2410c";for(let U=$*0.3;U<$-16;U+=26)X.fillRect(U,8,7,276.48);X.strokeStyle="#1e2c23",X.lineWidth=7,X.strokeRect($*0.26,8,$*0.74-8,276.48),X.fillStyle="rgba(255,247,237,0.96)",X.fillRect($*0.31,76.80000000000001,$*0.62,128),X.strokeStyle="#9a3412",X.lineWidth=5,X.strokeRect($*0.31,76.80000000000001,$*0.62,128),X.fillStyle="#7c2d12",X.font="900 28px system-ui, sans-serif",X.fillText("IES GONZALO",$*0.62,111.35999999999999),X.fillText("NAZARENO",$*0.62,145.92000000000002),X.fillStyle="#b91c1c",X.font="800 20px system-ui, sans-serif",X.fillText("CÁRCEL / JEFATURA",$*0.62,180.48),X.fillStyle="#334155",X.font="900 24px system-ui, sans-serif",X.fillText("SOLO DE VISITA",$*0.54,334.08)}else if(J.type==="go")X.fillStyle="#14532d",X.font="900 48px system-ui, sans-serif",X.fillText("SALIDA",$/2,118),X.fillStyle="#166534",X.font="700 24px system-ui, sans-serif",X.fillText("Pza. Constitución",$/2,174),X.fillStyle="#dc2626",X.font="900 44px system-ui, sans-serif",X.fillText("COBRA ℳ 200",$/2,245),X.font="900 54px system-ui, sans-serif",X.fillText("←",$/2,322);else if(J.type==="parking")X.fillStyle="#365314",X.font="74px serif",X.fillText("\uD83C\uDF33",$/2,110),X.font="900 36px system-ui, sans-serif",X.fillText("LA ALQUERÍA",$/2,215),X.fillStyle="#4d7c0f",X.font="800 26px system-ui, sans-serif",X.fillText("PARKING GRATIS",$/2,278);else if(J.type==="gojail")X.font="74px serif",X.fillText("\uD83D\uDEA8",$/2,98),X.fillStyle="#991b1b",X.font="900 32px system-ui, sans-serif",h$(X,"¡AL GONZALO NAZARENO!",$/2,216,$-38,38,3),X.fillStyle="#b91c1c",X.font="800 22px system-ui, sans-serif",X.fillText("SIN COBRAR ℳ 200",$/2,326);else{X.font="76px serif",X.fillText(J.icon||"\uD83D\uDCCD",$/2,108),X.fillStyle=J.type==="festivity"?"#7c2d12":"#14261c",X.font="900 30px system-ui, sans-serif",h$(X,J.name.toUpperCase(),$/2,224,$-26,35,3);let U=J.type==="tax"?`PAGA ℳ ${J.amount}`:J.type==="utility"?`ℳ ${J.price}`:J.type==="festivity"?`+ℳ ${J.bonus}`:J.type==="chance"?"ROBA CARTA":"COMUNIDAD";X.fillStyle=J.type==="tax"?"#b91c1c":J.type==="festivity"?"#c2410c":"#1e3a29",X.font="900 30px system-ui, sans-serif",X.fillText(U,$/2,330)}return k9(K,4)}function J1(J){let $=D9(256,256),Z=$.getContext("2d"),K=Z.createRadialGradient(89.6,81.92,16,128,128,184.32);K.addColorStop(0,"#ffffff"),K.addColorStop(1,"#eae3d3"),Z.fillStyle=K,Z.fillRect(0,0,256,256);let X={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[U,Y]of X[J])Z.beginPath(),Z.arc(U*256+2,Y*256+3,24,0,Math.PI*2),Z.fillStyle="rgba(0,0,0,0.2)",Z.fill(),Z.beginPath(),Z.arc(U*256,Y*256,23,0,Math.PI*2),Z.fillStyle=J===1?"#b91c1c":"#111827",Z.fill();return k9($,4)}function $1(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),X={},U={},Y=J[0].morphTargetsRelative,W=new d6;W.morphTargetsRelative=Y;let q=0;for(let N=0;N<J.length;++N){let H=J[N],F=0,G=0;if($!==(H.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let V in H.attributes){if(!Z.has(V))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have compatible attributes; make sure "'+V+'" attribute exists among all geometries, or in none of them.'),null;if(X[V]===void 0)X[V]=[];X[V].push(H.attributes[V]),F++}if(F!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of attributes."),null;if(Y!==H.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let V in H.morphAttributes){if(!K.has(V))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+".  .morphAttributes must be consistent throughout all geometries."),null;if(H.morphAttributes[V].length!==J[0].morphAttributes[V].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have the same number of morph targets for the "'+V+'" morph attribute.'),null;if(U[V]===void 0)U[V]=[];U[V].push(H.morphAttributes[V]),G++}if(G!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let V;if($)V=H.index.count;else if(H.attributes.position!==void 0)V=H.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". The geometry must have either an index or a position attribute"),null;W.addGroup(q,V,N),q+=V}}if($){let N=0,H=[];for(let F=0;F<J.length;++F){let G=J[F].index;for(let V=0;V<G.count;++V)H.push(G.getX(V)+N);N+=J[F].attributes.position.count}W.setIndex(H)}for(let N in X){let H=Q1(X[N]);if(!H)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" attribute."),null;W.setAttribute(N,H)}for(let N in U){let H=U[N][0].length;if(H===0)continue;W.morphAttributes=W.morphAttributes||{},W.morphAttributes[N]=[];for(let F=0;F<H;++F){let G=[];for(let z=0;z<U[N].length;++z)G.push(U[N][z][F]);let V=Q1(G);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" morphAttribute."),null;W.morphAttributes[N].push(V)}}return W}function Q1(J){let Q,$,Z,K=-1,X=0;for(let q=0;q<J.length;++q){let N=J[q];if(Q===void 0)Q=N.array.constructor;if(Q!==N.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=N.itemSize;if($!==N.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=N.normalized;if(Z!==N.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let H=N.isInterleavedBufferAttribute?y8:N.gpuType;if(K===-1)K=H;if(K!==H)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;X+=N.count*$}let U=new Q(X),Y=new K8(U,$,Z),W=0;for(let q=0;q<J.length;++q){let N=J[q];if(N.isInterleavedBufferAttribute){let H=W/$;for(let F=0,G=N.count;F<G;F++)for(let V=0;V<$;V++){let z=N.getComponent(F,V);Y.setComponent(F+H,V,z)}}else U.set(N.array,W);W+=N.count*$}if(K!==void 0)Y.gpuType=K;return Y}var IV=new Float64Array(1),JL=new Int32Array(IV.buffer);function u8(J,Q=!0,$=!0){return J.castShadow=Q,J.receiveShadow=$,J}function v0(J,Q,$,Z,K,X=0,U=0,Y=0){let W=Math.max(J,Q,$),q=Math.min(J,Q,$),N=W>=0.42&&q>=0.045,H=Math.min(Z,J*0.45,Q*0.45,$*0.45),F=N?new l6(J,Q,$,1,H):new r0(J,Q,$),G=W>=0.38&&Q>=0.08,V=u8(new q0(F,K),G,W>=0.3);return V.position.set(X,U,Y),V}function o6(J,Q,$,Z,K,X=0,U=0,Y=0){let W=Math.max(J,Q)>=0.06&&$>=0.16,q=u8(new q0(new V6(J,Q,$,Z),K),W,W);return q.position.set(X,U,Y),q}function HJ(J,Q,$,Z,K,X=0.68){let U=new a9;U.moveTo(-J/2,0),U.lineTo(J/2,0),U.lineTo(J/2,Q),U.lineTo(-J/2,Q),U.closePath();let Y=J/Z,q=Y*0.62/2,N=Q*X,H=Math.max(0.04,N-q);for(let G=0;G<Z;G++){let V=-J/2+Y*(G+0.5),z=new t7;z.moveTo(V-q,0.01),z.lineTo(V-q,H),z.absarc(V,H,q,Math.PI,0,!0),z.lineTo(V+q,0.01),z.closePath(),U.holes.push(z)}let F=new r9(U,{depth:$,bevelEnabled:!1,curveSegments:6});return F.translate(0,0,-$/2),u8(new q0(F,K),!0,!0)}function C7(J,Q,$,Z,K=null){let X=new e0,U=new a9;U.moveTo(-J/2,0),U.lineTo(J/2,0),U.lineTo(0,$),U.closePath();let Y=new r9(U,{depth:Q,bevelEnabled:!1});Y.translate(0,0,-Q/2);let W=u8(new q0(Y,Z),!0,!0);if(X.add(W),K){let q=o6(0.025,0.025,Q+0.05,6,K,0,$+0.01,0);q.rotation.x=Math.PI/2,X.add(q)}return X}function Z1(J,Q,$=1){let Z=new e0,K=[new r(0,0),new r(0.46,0),new r(0.5,0.07),new r(0.48,0.16),new r(0.52,0.21),new r(0.43,0.21),new r(0.4,0.08),new r(0.14,0.08),new r(0.1,0.3),new r(0.24,0.36),new r(0.26,0.42),new r(0.19,0.42),new r(0.06,0.37),new r(0.05,0.56),new r(0,0.6)].map((W)=>W.multiplyScalar($)),X=u8(new q0(new XJ(K,16),J),!0,!0);Z.add(X);let U=new q0(new V6(0.42*$,0.42*$,0.03*$,16),Q);U.position.y=0.17*$,Z.add(U);let Y=new q0(new V6(0.2*$,0.2*$,0.025*$,14),Q);return Y.position.y=0.4*$,Z.add(Y),Z}var E9={trunk:new Y0({color:6110500,roughness:0.92}),cypress:new Y0({color:1595186,roughness:0.85}),frond:new Y0({color:2980406,roughness:0.72,side:W8}),foliage1:new Y0({color:1993524,roughness:0.8}),foliage2:new Y0({color:2984517,roughness:0.76}),orange:new Y0({color:16347926,roughness:0.35})};function $9(J=1,Q="orange"){let $=new e0,Z=E9.trunk;if(Q==="cypress"){$.add(o6(0.03*J,0.05*J,0.22*J,6,Z,0,0.11*J,0));let X=[new r(0,0.18),new r(0.14,0.24),new r(0.17,0.44),new r(0.13,0.72),new r(0.06,0.94),new r(0,1.06)].map((U)=>U.multiplyScalar(J));return $.add(u8(new q0(new XJ(X,10),E9.cypress),!0,!1)),$}if(Q==="palm"){for(let X=0;X<4;X++){let U=o6(0.042*J,0.055*J,0.24*J,6,Z,Math.sin(X*0.28)*0.04*J,(0.12+X*0.22)*J,0);$.add(U)}for(let X=0;X<6;X++){let U=X/6*Math.PI*2,Y=new e0;Y.position.set(0.02*J,0.96*J,0),Y.rotation.y=U;let W=new q0(new r0(0.1*J,0.02*J,0.32*J),E9.frond);W.position.set(0,0.04*J,0.15*J),W.rotation.x=-0.22;let q=new q0(new r0(0.08*J,0.018*J,0.28*J),E9.frond);q.position.set(0,-0.02*J,0.38*J),q.rotation.x=0.55,Y.add(W,q),$.add(Y)}return $}$.add(o6(0.042*J,0.068*J,0.42*J,6,Z,0,0.21*J,0));let K=[[0,0.54,0,0.24,E9.foliage1,!0],[0.14,0.48,0.08,0.17,E9.foliage2,!1],[-0.13,0.51,-0.07,0.18,E9.foliage2,!1],[0.03,0.65,-0.08,0.15,E9.foliage1,!1],[-0.08,0.47,0.12,0.15,E9.foliage1,!1]];for(let[X,U,Y,W,q,N]of K){let H=u8(new q0(new e8(W*J,1),q),N,!1);H.position.set(X*J,U*J,Y*J),$.add(H)}if(Q==="orange")[[0.18,0.5,0.14],[-0.18,0.54,0.1],[0.05,0.68,-0.14],[-0.1,0.45,-0.17],[0.14,0.59,-0.12]].forEach(([X,U,Y])=>{$.add(new q0(new L7(0.036*J,0),E9.orange).translateX(X*J).translateY(U*J).translateZ(Y*J))});return $}var P5=null;function f9(J,Q,$){if(!P5)P5=new q8({map:$,transparent:!0,opacity:0.42,depthWrite:!1});let Z=new q0(new J9(J,Q),P5);return Z.rotation.x=-Math.PI/2,Z.position.y=0.006,Z}function K1(J){J.updateMatrixWorld(!0);let Q=new M6().copy(J.matrixWorld).invert(),$=(Y)=>{let W=Y;while(W&&W!==J){if(W.userData&&W.userData.animated)return!0;W=W.parent}return!1},Z=new Map,K=[];J.traverse((Y)=>{if(!Y.isMesh||Y.isSprite||!Y.geometry||!Y.material||Array.isArray(Y.material))return;if($(Y))return;let W=`${Y.material.uuid}_${Y.castShadow?1:0}_${Y.receiveShadow?1:0}`;if(!Z.has(W))Z.set(W,{material:Y.material,castShadow:Y.castShadow,receiveShadow:Y.receiveShadow,geos:[]});let q=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry.clone(),N=new M6().multiplyMatrices(Q,Y.matrixWorld);if(q.applyMatrix4(N),!q.attributes.normal)q.computeVertexNormals();if(!q.attributes.uv){let H=q.attributes.position.count;q.setAttribute("uv",new K8(new Float32Array(H*2),2))}for(let H of Object.keys(q.attributes))if(H!=="position"&&H!=="normal"&&H!=="uv")q.deleteAttribute(H);Z.get(W).geos.push(q),K.push(Y)});let X=[],U=new Set;for(let Y of Z.values()){if(Y.geos.length<2){Y.geos.forEach((N)=>N.dispose());continue}let W=$1(Y.geos,!1);if(Y.geos.forEach((N)=>N.dispose()),!W)continue;let q=new q0(W,Y.material);q.castShadow=Y.castShadow,q.receiveShadow=Y.receiveShadow,q.matrixAutoUpdate=!1,q.updateMatrix(),X.push(q),U.add(`${Y.material.uuid}_${Y.castShadow?1:0}_${Y.receiveShadow?1:0}`)}for(let Y of K){let W=`${Y.material.uuid}_${Y.castShadow?1:0}_${Y.receiveShadow?1:0}`;if(!U.has(W))continue;if(Y.parent)Y.parent.remove(Y);Y.geometry.dispose()}for(let Y of X)J.add(Y)}var _V=new Y0({color:14870768,metalness:0.85,roughness:0.2}),AV=new Y0({color:1579035,metalness:0.78,roughness:0.28}),TV=new Y0({color:1976635,metalness:0.8,roughness:0.12}),SV=new Y0({color:1120295,roughness:0.85});function FQ(J,Q,$,Z,K){let X=new e0;X.add(o6(0.012,0.015,0.56,6,_V,0,0.28,0));let U=new q0(new r0(0.19,0.11,0.012),new Y0({color:J,roughness:0.68}));return U.position.set(0.1,0.49,0),U.userData.animated=!0,X.add(U),X.position.set(Q,$,Z),K.push((Y)=>{U.rotation.y=Math.sin(Y*3.8+Q*4+Z)*0.24}),X}function C5(J,Q=1){let $=new e0,Z=AV;return $.add(o6(0.032*Q,0.055*Q,0.1*Q,6,Z,0,0.05*Q,0)),$.add(o6(0.018*Q,0.028*Q,0.56*Q,6,Z,0,0.36*Q,0)),$.add(new q0(new L7(0.068*Q,0),J).translateY(0.68*Q)),$.add(new q0(new n6(0.082*Q,0.055*Q,6),Z).translateY(0.75*Q)),$}function jV(J,Q){let $=new e0;$.userData.animated=!0;let Z=new Y0({color:J,metalness:0.52,roughness:0.24});$.add(v0(0.2,0.085,0.38,0.03,Z,0,0.075,0)),$.add(v0(0.17,0.07,0.2,0.025,TV,0,0.145,-0.01)),[[-0.1,0.11],[0.1,0.11],[-0.1,-0.11],[0.1,-0.11]].forEach(([U,Y])=>{let W=new q0(new V6(0.042,0.042,0.032,8),SV);W.rotation.z=Math.PI/2,W.position.set(U,0.042,Y),$.add(W)});let K=new Y0({color:16776171,emissive:16707722,emissiveIntensity:0.3}),X=new Y0({color:15680580,emissive:14427686,emissiveIntensity:0.3});return Q.push({mat:K,day:0.15,night:2.6}),Q.push({mat:X,day:0.15,night:2.2}),$.add(v0(0.04,0.03,0.015,0.005,K,-0.06,0.082,0.195)),$.add(v0(0.04,0.03,0.015,0.005,K,0.06,0.082,0.195)),$.add(v0(0.04,0.028,0.015,0.005,X,-0.06,0.082,-0.195)),$.add(v0(0.04,0.028,0.015,0.005,X,0.06,0.082,-0.195)),$}var vV=new Y0({color:14251782,metalness:0.85,roughness:0.22}),fV=new Y0({color:16710888,roughness:0.7});function X1(J,Q,$,Z,K){let X=new e0,U=new Y0({color:J,roughness:0.45});X.add(v0(0.76,0.04,0.52,0.015,vV,0,0.02,0));for(let Y=0;Y<4;Y++){let W=v0(0.66,0.024,0.42,0.008,Y===3?U:fV,0,0.05+Y*0.025,0);W.rotation.y=(Y-1.5)*0.03,X.add(W)}return X.position.set(Q,$,Z),X.rotation.y=K,X}function U1(J,Q,$,Z){let K=new e0;K.position.y=Q,J.add(K);let X=sW(),U=new Y0({map:b$("#faf4e6",2,2),roughness:0.78}),Y=new Y0({map:b$("#ebe0c9",2,2),roughness:0.74}),W=new Y0({map:b$("#e6a242",2,2),roughness:0.74}),q=new Y0({map:aW(3,2),roughness:0.82}),N=new Y0({map:oW(3,2),roughness:0.72}),H=new Y0({color:1976635,metalness:0.72,roughness:0.28}),F=new Y0({color:14870768,metalness:0.94,roughness:0.1}),G=new Y0({map:rW(),metalness:0.65,roughness:0.12}),V=new Y0({color:2372679,emissive:16765286,emissiveIntensity:0.15,roughness:0.18,metalness:0.45}),z=new Y0({color:3718648,emissive:165063,emissiveIntensity:0.22,roughness:0.06,metalness:0.45}),k=new Y0({color:16776171,emissive:16498468,emissiveIntensity:0.4});$.push({mat:V,day:0.12,night:1.65}),$.push({mat:k,day:0.28,night:2.8}),$.push({mat:z,day:0.2,night:0.95});{let P=new e0;P.position.set(-3.18,0,2.52),P.add(f9(2.8,1.5,X)),P.add(v0(2.36,0.88,0.82,0.03,U,0,0.44,0)),P.add(v0(2.42,0.18,0.88,0.02,q,0,0.09,0)),P.add(v0(0.56,0.78,0.58,0.025,U,-0.9,0.39,0.52)),P.add(v0(0.56,0.78,0.58,0.025,U,0.9,0.39,0.52));let y=C7(0.96,2.48,0.34,N,W);y.rotation.y=Math.PI/2,y.position.set(0,0.87,0),P.add(y),[-0.9,0.9].forEach((u)=>{let h=C7(0.68,0.66,0.24,N,W);h.position.set(u,0.77,0.52),P.add(h)});let j=HJ(0.86,0.42,0.16,3,W,0.72);j.position.set(0,0.02,0.46),P.add(j),P.add(v0(0.92,0.05,0.22,0.015,Y,0,0.45,0.44));for(let u=-3;u<=3;u++){let h=u*0.29;P.add(v0(0.18,0.2,0.03,0.006,V,h,0.66,0.415)),P.add(v0(0.22,0.03,0.06,0.006,W,h,0.55,0.425)),P.add(v0(0.016,0.2,0.045,0.004,H,h-0.04,0.66,0.428)),P.add(v0(0.016,0.2,0.045,0.004,H,h+0.04,0.66,0.428))}[-0.9,0.9].forEach((u)=>{P.add(v0(0.32,0.22,0.03,0.006,V,u,0.52,0.815));for(let h=-0.1;h<=0.1;h+=0.065)P.add(v0(0.016,0.23,0.045,0.004,H,u+h,0.52,0.825))});let f=NQ("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c","CÁRCEL · JEFATURA"),p=new Y0({map:f,emissive:16772565,emissiveMap:f,emissiveIntensity:0.35});$.push({mat:p,day:0.28,night:1.7}),P.add(v0(1.88,0.38,0.07,0.015,p,0,1.32,0.08)),P.add(o6(0.02,0.02,0.25,6,H,-0.7,1.05,0.08)),P.add(o6(0.02,0.02,0.25,6,H,0.7,1.05,0.08)),[-0.98,0.68].forEach((u)=>{P.add(o6(0.018,0.022,0.42,6,H,u,0.21,1.32)),P.add(v0(0.025,0.16,0.22,0.006,Y,u+(u<0?0.05:-0.05),0.38,1.32));let h=new q0(new p6(0.045,0.01,6,12),new Y0({color:15357964}));h.rotation.x=Math.PI/2,h.position.set(u+(u<0?0.1:-0.1),0.34,1.32),P.add(h)}),P.add(FQ(14427686,-0.32,0,0.72,Z)),P.add(FQ(1483594,-0.14,0,0.72,Z)),P.add(FQ(1920728,0.04,0,0.72,Z)),P.add($9(0.58,"cypress").translateX(-1.35).translateZ(0.8)),P.add($9(0.52,"orange").translateX(1.32).translateZ(1.15)),K.add(P)}{let P=new e0;P.position.set(0,0,3.74),P.add(f9(2.45,1.65,X));let y=new Y0({color:1249564,metalness:0.52,roughness:0.22}),j=new Y0({color:16096779,metalness:0.92,roughness:0.14,emissive:7877903,emissiveIntensity:0.22}),f=new Y0({color:16708551,emissive:16096779,emissiveIntensity:0.75});$.push({mat:j,day:0.18,night:1}),$.push({mat:f,day:0.45,night:2.3}),P.add(v0(2.15,0.1,1.48,0.03,y,0,0.05,0.04)),P.add(v0(1.92,0.78,1,0.04,y,0,0.48,-0.14));let p=HJ(1.2,0.66,0.12,3,j,0.72);p.position.set(0,0.1,0.42),P.add(p),P.add(v0(0.86,0.56,0.05,0.015,f,0,0.38,0.36)),P.add(v0(2.04,0.09,1.24,0.03,j,0,0.89,-0.02)),P.add(v0(0.56,0.025,0.62,0.008,new Y0({color:10033947,roughness:0.88}),0,0.11,0.6)),[-0.31,0.31].forEach((N0)=>{[0.52,0.78].forEach((s)=>{P.add(o6(0.015,0.02,0.18,8,j,N0,0.19,s))})});let u=new Y0({color:16317180,roughness:0.65});P.add(v0(0.46,0.12,0.2,0.03,u,-0.58,0.99,0.06)),P.add(v0(0.46,0.12,0.2,0.03,u,0.58,0.99,0.06)),P.add(v0(0.36,0.16,0.18,0.025,f,0,1.01,-0.32)),P.add($9(0.38,"palm").translateX(-0.82).translateY(0.93).translateZ(-0.4)),P.add($9(0.38,"palm").translateX(0.82).translateY(0.93).translateZ(-0.4));let h=NQ("★ PRIVÉ ★","#130e20","#fde047","#f59e0b","ESTACIÓN 1/3"),i=new Y0({map:h,emissive:16638023,emissiveMap:h,emissiveIntensity:0.55});$.push({mat:i,day:0.45,night:2.1}),P.add(v0(1.48,0.36,0.07,0.015,i,0,1.24,0.46));let m=new q8({color:16638023,transparent:!0,opacity:0.1,depthWrite:!1,blending:I8}),n=new q0(new n6(0.34,2.2,10,1,!0),m);n.position.set(-0.65,2,-0.1),n.userData.animated=!0;let F0=new q0(new n6(0.34,2.2,10,1,!0),m);F0.position.set(0.65,2,-0.1),F0.userData.animated=!0,P.add(n,F0),Z.push((N0,s)=>{m.opacity=s?0.24:0.05,n.rotation.z=Math.sin(N0*1.5)*0.42,F0.rotation.z=-Math.sin(N0*1.5+1.1)*0.42}),K.add(P)}{let P=new e0;P.position.set(-3.76,0,0),P.rotation.y=Math.PI/2,P.add(f9(2.4,1.55,X));let y=new Y0({color:988970,metalness:0.55,roughness:0.34}),j=new Y0({color:2282478,emissive:440020,emissiveIntensity:0.85}),f=new Y0({color:16020150,emissive:15485081,emissiveIntensity:0.85}),p=new Y0({color:12616956,emissive:9647082,emissiveIntensity:0.85});$.push({mat:j,day:0.65,night:2.5}),$.push({mat:f,day:0.65,night:2.5}),$.push({mat:p,day:0.65,night:2.4}),P.add(v0(2.1,0.82,1.06,0.04,y,0,0.41,-0.08)),P.add(v0(0.95,1.12,0.78,0.04,y,-0.5,0.56,-0.14)),P.add(v0(2.16,0.05,1.12,0.015,f,0,0.82,-0.08)),P.add(v0(2.16,0.045,1.12,0.015,j,0,0.16,-0.08)),P.add(v0(1.05,0.07,0.44,0.02,y,0.32,0.56,0.54)),P.add(v0(1.08,0.03,0.47,0.01,j,0.32,0.6,0.54));let u=[];for(let n=0;n<6;n++){let F0=n%3===0?j:n%3===1?f:p,N0=v0(0.07,0.42,0.04,0.01,F0,-0.82+n*0.16,0.46,0.47);N0.userData.animated=!0,P.add(N0),u.push(N0)}P.add(o6(0.025,0.025,0.55,6,F,-0.78,1.14,-0.08)),P.add(o6(0.025,0.025,0.55,6,F,0.78,1.14,-0.08)),P.add(v0(1.64,0.05,0.05,0.01,F,0,1.4,-0.08));let h=NQ("LA B3 CLUB","#070b18","#22d3ee","#ec4899","ESTACIÓN 2/3"),i=new Y0({map:h,emissive:6809849,emissiveMap:h,emissiveIntensity:0.65});$.push({mat:i,day:0.5,night:2.3}),P.add(v0(1.56,0.4,0.08,0.015,i,0.12,1.24,0.36));let m=[2282478,15485081,11032055].map((n,F0)=>{let N0=new q8({color:n,transparent:!0,opacity:0.14,depthWrite:!1,blending:I8}),s=new q0(new n6(0.32,2.4,10,1,!0),N0);return s.position.set(-0.52+F0*0.52,2.18,-0.08),s.userData.animated=!0,P.add(s),{cone:s,lm:N0,idx:F0}});Z.push((n,F0)=>{let N0=0.78+Math.abs(Math.sin(n*6.5))*0.3;u.forEach((s,Q0)=>{s.scale.y=0.38+Math.abs(Math.sin(n*7+Q0*0.9))*0.9}),m.forEach(({cone:s,lm:Q0,idx:w0})=>{Q0.opacity=(F0?0.27:0.06)*N0,s.rotation.z=Math.sin(n*2.1+w0*1.6)*0.48,s.rotation.x=Math.cos(n*1.5+w0)*0.24})}),K.add(P)}{let P=new e0;P.position.set(0,0,-3.76),P.add(f9(2.2,2.2,X));let y=new Y0({color:1973067,metalness:0.65,roughness:0.2}),j=new Y0({color:12251903,emissive:6514417,emissiveIntensity:0.38,metalness:0.82,roughness:0.05,transparent:!0,opacity:0.68}),f=new Y0({color:12616956,emissive:11032055,emissiveIntensity:1,roughness:0.12});$.push({mat:j,day:0.3,night:1.45}),$.push({mat:f,day:0.55,night:2.5}),P.add(o6(1.04,1.12,0.14,8,y,0,0.07,0)),P.add(o6(0.92,0.96,0.16,8,F,0,0.21,0)),P.add(o6(0.76,0.76,0.04,14,f,0,0.31,0));for(let n=0;n<8;n++){let F0=n/8*Math.PI*2,N0=u8(new q0(new r0(0.08,0.68,0.16),j),!1,!1);N0.position.set(Math.cos(F0)*0.84,0.62,Math.sin(F0)*0.84),N0.rotation.y=-F0,P.add(N0)}let p=u8(new q0(new e8(0.72,1),j),!0,!1);p.scale.set(1.06,0.84,1),p.position.set(0,0.84,0),p.userData.animated=!0,P.add(p);let u=new q0(new p6(0.42,0.035,6,20,Math.PI),F);u.position.set(0,1.38,0),P.add(u);let h=new q0(new e8(0.22,1),new Y0({color:16777215,metalness:1,roughness:0.04,emissive:14202110,emissiveIntensity:0.45}));h.position.set(0,1.58,0),h.userData.animated=!0,P.add(h);let i=NQ("CLUB KRISTAL","#1e1b4b","#e0e7ff","#c084fc","ESTACIÓN 3/3"),m=new Y0({map:i,emissive:12616956,emissiveMap:i,emissiveIntensity:0.6});$.push({mat:m,day:0.45,night:2.1}),P.add(v0(1.48,0.36,0.07,0.015,m,0,0.56,0.92)),Z.push((n)=>{h.rotation.y=n*2.4,p.rotation.y=n*0.2}),K.add(P)}{let P=new e0;P.position.set(-3.15,0,-3.15);let y=new e0;y.position.set(-0.48,0,-0.52),y.rotation.y=Math.PI*0.25,y.add(f9(1.65,1.15,X)),y.add(v0(1.38,0.68,0.78,0.03,W,0,0.34,-0.06));let j=HJ(1.32,0.34,0.1,3,Y,0.72);j.position.set(0,0.02,0.36),y.add(j),y.add(v0(1.42,0.06,0.88,0.02,Y,0,0.7,-0.02));let f=C7(0.92,1.48,0.3,N,W);f.rotation.y=Math.PI/2,f.position.set(0,0.72,-0.04),y.add(f),[-0.4,0,0.4].forEach((h)=>y.add(v0(0.16,0.2,0.03,0.005,V,h,0.52,0.34))),P.add(y);let p=Z1(Y,z,0.95);p.position.set(0.55,0,0.52),P.add(p);let u=new q0(new n6(0.08,0.4,8),new Y0({color:14742270,transparent:!0,opacity:0.78}));u.position.set(0.55,0.7,0.52),u.userData.animated=!0,P.add(u),Z.push((h)=>{u.scale.y=0.82+Math.sin(h*7.5)*0.22}),P.add($9(0.85,"orange").translateX(-1.12).translateZ(0.82)),P.add($9(0.88,"cypress").translateX(0.95).translateZ(-0.98)),P.add($9(0.75,"cypress").translateX(0.68).translateZ(-1.12)),P.add($9(0.78,"palm").translateX(-0.28).translateZ(0.95)),P.add($9(0.72,"orange").translateX(1.05).translateZ(-0.12)),P.add(C5(k,0.92).translateX(1.12).translateZ(0.92)),K.add(P)}{let P=new e0;P.position.set(3.15,0,-3.15);let y=new Y0({color:12131356,roughness:0.52}),j=new Y0({color:16707722,emissive:16096779,emissiveIntensity:0.65});$.push({mat:j,day:0.42,night:2.2});let f=new e0;f.position.set(-0.42,0,0.52),f.rotation.y=-Math.PI*0.25;let p=HJ(1.48,0.86,0.16,3,y,0.66);f.add(p),f.add(v0(1.56,0.14,0.2,0.02,j,0,0.92,0)),f.add(v0(0.68,0.24,0.18,0.02,Y,0,1.1,0)),f.add(new q0(new n6(0.22,0.26,6),j).translateY(1.34)),P.add(f);let u=new Y0({color:1409085,roughness:0.68}),h=(s,Q0,w0)=>{let f0=new e0;f0.position.set(s,0,Q0),f0.add(f9(0.66,0.66,X)),f0.add(v0(0.54,0.42,0.54,0.02,U,0,0.21,0)),f0.add(C7(0.6,0.6,0.22,w0,j).translateY(0.41)),P.add(f0)};h(-0.98,-0.78,u),h(0.85,0.72,y);let i=new e0;i.position.set(0.42,0,-0.38),i.rotation.y=-Math.PI*0.25;let m=new e0;m.position.set(0,1.2,0),m.userData.animated=!0,m.add(new q0(new p6(0.78,0.03,6,24),j).translateZ(0.07)),m.add(new q0(new p6(0.78,0.03,6,24),j).translateZ(-0.07)),m.add(o6(0.12,0.12,0.22,10,y,0,0,0).rotateX(Math.PI/2));let n=[],F0=[15680580,2278750,3900150,16096779,15485081,440020,11032055,8702998,16347926,16436245],N0=new V6(0.01,0.01,1.56,5);for(let s=0;s<10;s++){let Q0=s/10*Math.PI*2,w0=new q0(N0,F);w0.rotation.z=Q0,m.add(w0);let f0=new e0;f0.position.set(Math.cos(Q0)*0.78,Math.sin(Q0)*0.78,0),f0.add(v0(0.13,0.14,0.14,0.02,new Y0({color:F0[s],emissive:F0[s],emissiveIntensity:0.35}),0,-0.05,0)),m.add(f0),n.push(f0)}i.add(m),[-0.25,0.25].forEach((s)=>{let Q0=o6(0.025,0.04,1.28,6,H,s,0.62,0);Q0.rotation.z=s<0?-0.18:0.18,i.add(Q0)}),P.add(i),Z.push((s)=>{let Q0=s*0.55;m.rotation.z=Q0,n.forEach((w0)=>{w0.rotation.z=-Q0})}),K.add(P)}{let P=new e0;P.position.set(3.75,0,-0.05),P.rotation.y=-Math.PI/2;let y=new e0;y.position.set(-0.42,0,0);let j=new q0(new p6(0.36,0.018,5,18),Y);j.rotation.x=Math.PI/2,j.scale.set(1.55,0.85,1),j.position.set(0,0.07,0.12),y.add(j),y.add(v0(1.1,0.42,0.38,0.025,U,0,0.21,-0.38));let f=v0(1.22,0.05,0.56,0.02,new Y0({color:16317180,roughness:0.3}),0,0.64,-0.22);f.rotation.x=-0.2,y.add(f),[-0.45,0,0.45].forEach((h)=>y.add(o6(0.02,0.025,0.62,6,F,h,0.38,-0.46)));let p=[7877903,1841431,11817737].map((h,i)=>{let m=new e0;m.userData.animated=!0;let n=new Y0({color:h,roughness:0.65});return m.add(v0(0.055,0.055,0.13,0.015,n,0,0.07,0)),m.add(v0(0.045,0.05,0.045,0.01,new Y0({color:i===0?15680580:i===1?3718648:16436245}),0,0.12,-0.01)),y.add(m),{h:m,phase:i*2.1,r:0.34+i*0.05}});Z.push((h)=>{p.forEach(({h:i,phase:m,r:n})=>{let F0=h*1.5+m;i.position.set(Math.cos(F0)*n*1.48,0.03+Math.abs(Math.sin(h*12+m))*0.035,0.12+Math.sin(F0)*n*0.78),i.rotation.y=-F0})}),P.add(y);let u=new e0;u.position.set(0.74,0,0),u.add(f9(1.05,0.9,X)),u.add(v0(0.54,1.42,0.54,0.025,G,-0.18,0.71,-0.08)),[0.36,0.68,1,1.32,1.46].forEach((h)=>u.add(v0(0.64,0.055,0.64,0.015,U,-0.18,h,-0.08))),u.add(v0(0.46,1.02,0.46,0.025,G,0.34,0.51,0.12)),[0.34,0.64,0.94,1.06].forEach((h)=>u.add(v0(0.54,0.05,0.54,0.015,U,0.34,h,0.12))),P.add(u),K.add(P)}{let P=new e0;P.position.set(3.15,0,3.15);let y=new e0;y.position.set(0.28,0,0.32),y.rotation.y=-Math.PI*0.75,y.add(f9(2.25,1.25,X)),y.add(v0(1.92,0.84,0.82,0.03,U,0,0.42,-0.06));let j=HJ(1.86,0.38,0.12,5,W,0.72);j.position.set(0,0.02,0.36),y.add(j),y.add(v0(1.98,0.07,0.92,0.02,Y,0,0.86,-0.02));let f=C7(0.96,2.02,0.32,N,W);f.rotation.y=Math.PI/2,f.position.set(0,0.89,-0.04),y.add(f);for(let s=-2;s<=2;s++){let Q0=s*0.36;y.add(v0(0.18,0.24,0.03,0.005,V,Q0,0.64,0.36)),y.add(v0(0.25,0.03,0.1,0.008,Y,Q0,0.5,0.4)),y.add(v0(0.24,0.08,0.015,0.004,H,Q0,0.56,0.44))}y.add(v0(0.56,0.76,0.56,0.025,U,0,1.32,-0.06)),y.add(v0(0.64,0.07,0.64,0.02,W,0,1.72,-0.06));let p=u8(new q0(new n6(0.42,0.38,4),N));p.rotation.y=Math.PI/4,p.position.set(0,1.94,-0.06),y.add(p);let u=new Y0({color:16776171,emissive:16707722,emissiveIntensity:0.48});$.push({mat:u,day:0.28,night:1.9}),y.add(new q0(new eJ(0.17,18),u).translateY(1.4).translateZ(0.23)),y.add(FQ(14427686,-0.78,0,0.54,Z)),y.add(FQ(1483594,0.78,0,0.54,Z)),P.add(y);let h=new e0;h.position.set(-0.92,0,0.72),h.rotation.y=0.22;let i=new Y0({color:7877903,roughness:0.8}),m=new Y0({color:16774645,roughness:0.6}),n=new Y0({color:16007006,emissive:12456508,emissiveIntensity:0.22});$.push({mat:n,day:0.15,night:1}),h.add(v0(0.82,0.1,0.48,0.02,i,0,0.19,0));let F0=u8(new q0(new V6(0.26,0.26,0.78,14,1,!1,0,Math.PI),m));F0.rotation.z=Math.PI/2,F0.position.set(0,0.48,0),h.add(F0);for(let s=-0.32;s<=0.32;s+=0.16)h.add(new q0(new e8(0.065,0),n).translateX(s).translateY(0.76));P.add(h);let N0=new e0;N0.position.set(0.88,0,-0.92),N0.add(v0(0.86,0.48,0.52,0.025,U,-0.06,0.24,-0.1)),N0.add(C7(0.6,0.92,0.2,N,W).rotateY(Math.PI/2).translateY(0.47).translateZ(-0.1)),N0.add(v0(0.56,0.04,0.44,0.015,z,0.04,0.025,0.34)),P.add(N0),P.add($9(0.72,"orange").translateX(-1.05).translateZ(-0.95)),P.add(C5(k,0.9).translateX(-0.75).translateZ(-0.65)),K.add(P)}K.add(X1(14251782,-1.78,0,1.78,0.78)),K.add(X1(1483594,1.78,0,-1.78,0.78));let D=(P)=>{let y=document.createElement("canvas");y.width=128,y.height=128;let j=y.getContext("2d"),f=j.createRadialGradient(64,64,4,64,64,62);f.addColorStop(0,P),f.addColorStop(0.35,P+"88"),f.addColorStop(1,P+"00"),j.fillStyle=f,j.fillRect(0,0,128,128);let p=new i9(y);return p.colorSpace=n9,p},B=[],M=(P,y,j,f,p,u=0,h=0.72)=>{let i=new rJ({map:D(P),transparent:!0,opacity:u,depthWrite:!1,blending:I8}),m=new Y$(i);m.position.set(y,j,f),m.scale.set(p,p,1),K.add(m),B.push({mat:i,dayOp:u,nightOp:h})};[Math.PI*0.25,Math.PI*0.75,Math.PI*1.25,Math.PI*1.75].forEach((P)=>{let y=Math.cos(P)*1.62,j=Math.sin(P)*1.62,f=C5(k,0.92);f.position.set(y,0,j),K.add(f),M("#fbbf24",y,0.65,j,0.85,0,0.7)}),M("#f59e0b",0,1.3,4.15,2.2,0.08,0.75),M("#22d3ee",-3.4,1.3,0,2.4,0.08,0.78),M("#ec4899",-3.6,1.1,0.4,1.9,0.06,0.68),M("#c084fc",0,1.45,-3.55,2.3,0.08,0.78),M("#fb923c",-3.18,1.35,2.6,1.8,0,0.55),M("#facc15",3.45,1.25,-3.45,2.1,0,0.62),Z.push((P,y)=>{B.forEach((j,f)=>{let p=y?j.nightOp*(0.9+Math.sin(P*3+f)*0.1):j.dayOp;j.mat.opacity+=(p-j.mat.opacity)*0.12})});let _=[14427686,2450411,16096779,1096065].map((P,y)=>{let j=jV(P,$);return K.add(j),{car:j,offset:y/4*Math.PI*2}});Z.push((P)=>{_.forEach(({car:j,offset:f})=>{let p=P*0.52+f;j.position.set(Math.cos(p)*1.92,0.005,Math.sin(p)*1.92),j.rotation.y=-p})});let A=new q0(new L6(0.058,10,8),new Y0({color:15357964,roughness:0.45,emissive:10105874,emissiveIntensity:0.15}));A.castShadow=!1,A.userData.animated=!0,K.add(A);let E=new Y0({color:16317180,roughness:0.5}),R=new r0(0.045,0.032,0.09),S=new r0(0.11,0.012,0.045),g=Array.from({length:5},(P,y)=>{let j=new e0;j.userData.animated=!0;let f=new q0(R,E),p=new q0(S,E);p.position.set(-0.055,0.01,0);let u=new q0(S,E);return u.position.set(0.055,0.01,0),j.add(f,p,u),K.add(j),{group:j,wingL:p,wingR:u,angleOff:y/5*Math.PI*2,radius:0.85+y%3*0.28,baseY:2.05+y%3*0.22,speed:0.55+y%2*0.14}});Z.push((P)=>{let y=P*0.72%2,j=y<1?y:2-y,f=-3.72+j*1.08,p=3.84+Math.sin(j*Math.PI*2)*0.18,u=Math.abs(Math.sin(P*5.2))*0.34,h=Math.sin(j*Math.PI)*0.42;A.position.set(f,0.075+Math.max(u,h),p),A.rotation.z=-P*6,g.forEach((i,m)=>{let n=P*i.speed+i.angleOff;i.group.position.set(-2.45+Math.cos(n)*i.radius,i.baseY+Math.sin(P*2.2+m)*0.14,-2.35+Math.sin(n)*i.radius),i.group.rotation.y=-n;let F0=Math.sin(P*9.5+m*1.4)*0.58;i.wingL.rotation.z=F0,i.wingR.rotation.z=-F0})}),K1(K)}var N8=new Y0({color:14870768,metalness:0.86,roughness:0.2}),_6=new Y0({color:15857145,metalness:0.9,roughness:0.16}),d8=new Y0({color:6583435,metalness:0.78,roughness:0.34}),z8=new Y0({color:1976635,metalness:0.35,roughness:0.62}),GJ=new Y0({color:16498468,metalness:0.9,roughness:0.16}),x$=new Y0({color:16347926,metalness:0.22,roughness:0.34}),w5=new Y0({color:16317180,metalness:0.12,roughness:0.3}),yV=new Y0({color:9684477,metalness:0.78,roughness:0.12}),hV=new Y0({color:5078031,metalness:0.15,roughness:0.18}),bV=new Y0({color:14427686,metalness:0.08,roughness:0.28}),xV=new Y0({color:2278750,metalness:0.08,roughness:0.38}),gV=new Y0({color:16777215,metalness:1,roughness:0.05,emissive:8141549,emissiveIntensity:0.35}),pV=new V6(0.23,0.27,0.075,18),mV=new p6(0.232,0.015,6,18);function U0(J,Q,$,Z=0,K=0,X=0,U={}){let Y=new q0(Q,$);if(Y.position.set(Z,K,X),U.rx)Y.rotation.x=U.rx;if(U.ry)Y.rotation.y=U.ry;if(U.rz)Y.rotation.z=U.rz;if(U.sx||U.sy||U.sz)Y.scale.set(U.sx||1,U.sy||1,U.sz||1);if(U.shadow)Y.castShadow=!0;if(U.spin)Y.userData.spin=!0;return J.add(Y),Y}var I5=null;function uV(){if(I5)return I5;let J=new a9;J.moveTo(0,0.27),J.lineTo(0.085,0.11),J.lineTo(0.095,-0.14),J.lineTo(0.065,-0.24),J.lineTo(-0.065,-0.24),J.lineTo(-0.095,-0.14),J.lineTo(-0.085,0.11),J.closePath();let Q=new r9(J,{depth:0.095,bevelEnabled:!1});return Q.rotateX(Math.PI/2),I5=Q,Q}function W1(J,Q){let $=Q9[J]||Q9[0],Z=new e0,K=new Y0({color:Q,metalness:0.45,roughness:0.24});U0(Z,pV,K,0,0.038,0,{shadow:!0}),U0(Z,mV,_6,0,0.075,0,{rx:Math.PI/2});let X=$.id;if(X==="tophat")U0(Z,new V6(0.255,0.265,0.028,18),N8,0,0.095,0,{sx:0.96,sz:1.08,shadow:!0}),U0(Z,new p6(0.248,0.018,6,18),_6,0,0.108,0,{rx:Math.PI/2,sx:0.96,sy:1.08}),U0(Z,new V6(0.162,0.158,0.068,16),K,0,0.142,0),U0(Z,new r0(0.055,0.042,0.022),GJ,0,0.142,0.162),U0(Z,new V6(0.195,0.154,0.28,16),N8,0,0.305,0,{shadow:!0}),U0(Z,new p6(0.19,0.013,6,16),_6,0,0.445,0,{rx:Math.PI/2}),U0(Z,new V6(0.17,0.17,0.012,16),d8,0,0.446,0);else if(X==="dog"){U0(Z,new l6(0.165,0.145,0.28,2,0.038),N8,0,0.225,-0.02,{shadow:!0});let U=new V6(0.034,0.03,0.115,8);[[-0.054,0.08],[0.054,0.08],[-0.054,-0.11],[0.054,-0.11]].forEach(([W,q])=>{U0(Z,U,N8,W,0.132,q)}),U0(Z,new V6(0.058,0.068,0.09,10),N8,0,0.3,0.095,{rx:0.25}),U0(Z,new p6(0.066,0.018,6,12),K,0,0.295,0.1,{rx:Math.PI/2+0.22}),U0(Z,new L6(0.022,8,6),GJ,0,0.27,0.165),U0(Z,new l6(0.13,0.125,0.135,2,0.028),N8,0,0.375,0.12,{shadow:!0}),U0(Z,new l6(0.088,0.088,0.135,2,0.024),_6,0,0.352,0.215),U0(Z,new r0(0.075,0.042,0.085),d8,0,0.302,0.205),U0(Z,new L6(0.022,8,6),z8,0,0.376,0.285);let Y=new n6(0.036,0.095,4);U0(Z,Y,_6,-0.046,0.468,0.105,{rz:0.14}),U0(Z,Y,_6,0.046,0.468,0.105,{rz:-0.14}),U0(Z,new n6(0.032,0.13,6),_6,0,0.325,-0.165,{rx:-0.28})}else if(X==="car"){U0(Z,new l6(0.195,0.09,0.43,2,0.024),N8,0,0.165,0,{shadow:!0}),U0(Z,new l6(0.148,0.085,0.205,2,0.022),_6,0,0.215,0.1),U0(Z,new r0(0.11,0.078,0.022),d8,0,0.195,0.212),U0(Z,new r0(0.046,0.014,0.39),K,0,0.26,0.01),U0(Z,new L6(0.092,10,8),N8,0,0.205,-0.135,{sx:1,sy:0.85,sz:1.25}),U0(Z,new r0(0.135,0.048,0.125),z8,0,0.212,-0.025),U0(Z,new r0(0.148,0.075,0.016),yV,0,0.275,0.032,{rx:-0.45});let U=new V6(0.022,0.022,0.032,8);U0(Z,U,GJ,-0.068,0.205,0.205,{rx:Math.PI/2}),U0(Z,U,GJ,0.068,0.205,0.205,{rx:Math.PI/2});let Y=new V6(0.062,0.062,0.046,12),W=new V6(0.034,0.034,0.052,10);[[-0.12,0.135],[0.12,0.135],[-0.12,-0.135],[0.12,-0.135]].forEach(([q,N])=>{U0(Z,Y,z8,q,0.136,N,{rz:Math.PI/2}),U0(Z,W,_6,q,0.136,N,{rz:Math.PI/2})})}else if(X==="ship"){U0(Z,uV(),N8,0,0.185,0,{shadow:!0}),U0(Z,new r0(0.194,0.024,0.28),K,0,0.115,-0.02),U0(Z,new r0(0.118,0.078,0.19),_6,0,0.222,-0.015,{shadow:!0}),U0(Z,new r0(0.085,0.072,0.095),N8,0,0.292,0.02),U0(Z,new V6(0.008,0.012,0.15,6),d8,0,0.39,0.03),U0(Z,new r0(0.085,0.01,0.01),d8,0,0.425,0.03);let U=new V6(0.024,0.028,0.12,10),Y=new V6(0.026,0.026,0.026,10);[-0.035,-0.105].forEach((N)=>{U0(Z,U,d8,0,0.315,N,{rx:-0.16}),U0(Z,Y,K,0,0.355,N-0.007,{rx:-0.16})});let W=new V6(0.036,0.042,0.036,8),q=new V6(0.007,0.007,0.095,6);U0(Z,W,d8,0,0.205,0.135),U0(Z,q,z8,-0.012,0.215,0.185,{rx:Math.PI/2-0.15}),U0(Z,q,z8,0.012,0.215,0.185,{rx:Math.PI/2-0.15}),U0(Z,W,d8,0,0.205,-0.16),U0(Z,q,z8,0,0.215,-0.205,{rx:Math.PI/2+0.15})}else if(X==="boot"){U0(Z,new l6(0.165,0.042,0.35,2,0.014),d8,0,0.1,0.015),U0(Z,new r0(0.152,0.048,0.12),z8,0,0.102,-0.1),U0(Z,new L6(0.092,10,8),_6,0,0.162,0.088,{sx:0.94,sy:0.82,sz:1.32,shadow:!0}),U0(Z,new l6(0.145,0.115,0.18,2,0.032),N8,0,0.175,-0.025),U0(Z,new V6(0.082,0.074,0.245,12),N8,0,0.312,-0.062,{rx:-0.08,shadow:!0}),U0(Z,new p6(0.082,0.022,6,12),K,0,0.428,-0.072,{rx:Math.PI/2-0.08});let U=new r0(0.062,0.014,0.018);[0.23,0.28,0.33].forEach((Y,W)=>{U0(Z,U,GJ,0,Y,0.028-W*0.008)})}else if(X==="thimble"){U0(Z,new p6(0.152,0.022,6,18),_6,0,0.098,0,{rx:Math.PI/2}),U0(Z,new V6(0.145,0.154,0.048,16),K,0,0.132,0),U0(Z,new V6(0.112,0.145,0.245,16),N8,0,0.275,0,{shadow:!0}),U0(Z,new L6(0.112,14,10,0,Math.PI*2,0,Math.PI/2),_6,0,0.395,0);let U=new L6(0.014,6,6);[[0.22,0.138,10],[0.3,0.126,9],[0.37,0.114,8]].forEach(([Y,W,q],N)=>{for(let H=0;H<q;H++){let F=H/q*Math.PI*2+N*0.3;U0(Z,U,d8,Math.cos(F)*W,Y,Math.sin(F)*W)}})}else if(X==="cat"){U0(Z,new L6(0.122,12,10),N8,0,0.225,-0.02,{sx:0.94,sy:1.32,sz:0.98,shadow:!0});let U=new L6(0.042,8,6);U0(Z,U,_6,-0.048,0.105,0.088,{sz:1.25}),U0(Z,U,_6,0.048,0.105,0.088,{sz:1.25}),U0(Z,new p6(0.072,0.018,6,12),K,0,0.352,0.01,{rx:Math.PI/2}),U0(Z,new L6(0.024,8,6),GJ,0,0.338,0.088),U0(Z,new L6(0.095,12,10),_6,0,0.432,0.025,{shadow:!0}),U0(Z,new L6(0.024,6,6),z8,0,0.422,0.118,{sx:1.1,sy:0.8});let Y=new n6(0.038,0.095,4);U0(Z,Y,_6,-0.056,0.525,0.018,{rz:0.22}),U0(Z,Y,_6,0.056,0.525,0.018,{rz:-0.22}),U0(Z,new p6(0.125,0.022,6,14,Math.PI*1.15),_6,0.01,0.135,-0.025,{rx:Math.PI/2-0.18,rz:-0.4})}else if(X==="penguin"){U0(Z,new L6(0.132,12,10),z8,0,0.265,0,{sx:0.94,sy:1.42,sz:0.94,shadow:!0}),U0(Z,new L6(0.108,10,8),w5,0,0.245,0.058,{sx:0.84,sy:1.24,sz:0.62}),U0(Z,new p6(0.084,0.02,6,12),K,0,0.392,0.005,{rx:Math.PI/2}),U0(Z,new L6(0.092,12,10),z8,0,0.455,0.01,{shadow:!0}),U0(Z,new n6(0.035,0.095,6),x$,0,0.445,0.125,{rx:Math.PI/2});let U=new L6(0.016,6,6);U0(Z,U,w5,-0.042,0.478,0.078),U0(Z,U,w5,0.042,0.478,0.078);let Y=new L6(0.068,8,6);U0(Z,Y,z8,-0.132,0.275,0.01,{sx:0.32,sy:1.5,sz:0.65,rz:0.32}),U0(Z,Y,z8,0.132,0.275,0.01,{sx:0.32,sy:1.5,sz:0.65,rz:-0.32});let W=new r0(0.068,0.025,0.105);U0(Z,W,x$,-0.056,0.092,0.055,{ry:0.18}),U0(Z,W,x$,0.056,0.092,0.055,{ry:-0.18})}else if(X==="duck"){U0(Z,new L6(0.142,12,10),N8,0,0.205,-0.015,{sx:0.94,sy:0.84,sz:1.3,shadow:!0}),U0(Z,new n6(0.054,0.115,6),_6,0,0.265,-0.185,{rx:-0.78});let U=new L6(0.078,8,6);U0(Z,U,_6,-0.132,0.225,-0.01,{sx:0.34,sy:0.72,sz:1.28,rz:-0.15}),U0(Z,U,_6,0.132,0.225,-0.01,{sx:0.34,sy:0.72,sz:1.28,rz:0.15}),U0(Z,new p6(0.066,0.018,6,12),K,0,0.312,0.078,{rx:Math.PI/2}),U0(Z,new L6(0.094,12,10),_6,0,0.392,0.095,{shadow:!0}),U0(Z,new L6(0.054,10,8),x$,0,0.374,0.202,{sx:1.16,sy:0.44,sz:1.32});let Y=new L6(0.015,6,6);U0(Z,Y,z8,-0.052,0.418,0.162),U0(Z,Y,z8,0.052,0.418,0.162)}else if(X==="dino"){U0(Z,new L6(0.112,10,8),N8,0,0.265,-0.01,{sx:0.86,sy:1.25,sz:1.15,rx:0.32,shadow:!0}),U0(Z,new r0(0.032,0.038,0.12),K,0,0.365,-0.04,{rx:0.55}),U0(Z,new n6(0.072,0.29,8),_6,0,0.215,-0.195,{rx:-1.28});let U=new L6(0.062,8,6),Y=new V6(0.028,0.032,0.11,8),W=new r0(0.062,0.024,0.095);[-0.075,0.075].forEach((H)=>{U0(Z,U,_6,H,0.2,-0.02,{sx:0.72,sy:1.22,sz:1.05}),U0(Z,Y,d8,H,0.135,-0.015),U0(Z,W,_6,H,0.092,0.018)}),U0(Z,new V6(0.056,0.072,0.12,8),N8,0,0.375,0.055,{rx:0.35}),U0(Z,new l6(0.125,0.108,0.205,2,0.024),_6,0,0.455,0.125,{shadow:!0}),U0(Z,new r0(0.096,0.038,0.155),d8,0,0.388,0.132,{rx:0.14});let q=new L6(0.015,6,6);U0(Z,q,z8,-0.062,0.478,0.145),U0(Z,q,z8,0.062,0.478,0.145);let N=new r0(0.026,0.026,0.082);U0(Z,N,_6,-0.065,0.305,0.105,{rx:0.35}),U0(Z,N,_6,0.065,0.305,0.105,{rx:0.35})}else if(X==="olive")U0(Z,new L6(0.175,16,12),hV,0,0.295,0,{sx:0.88,sy:1.24,sz:0.88,shadow:!0}),U0(Z,new L6(0.062,10,8),bV,0,0.475,0.045),U0(Z,new L6(0.072,8,6),xV,0.075,0.495,-0.02,{sx:1.15,sy:0.24,sz:0.56,rz:-0.35});else U0(Z,new V6(0.022,0.032,0.08,8),_6,0,0.115,0),U0(Z,new e8(0.195,1),gV,0,0.325,0,{shadow:!0,spin:!0}),U0(Z,new p6(0.228,0.014,6,20,Math.PI*1.2),_6,0,0.325,0,{rz:-Math.PI*0.6});return Z}var z9=1.1,L9=1.65,g$=1.65,w7=2*L9+9*z9,dV=w7/2,l8=dV-L9/2,y0=0.22;class _5{constructor(J,Q,$=null){this.container=J,this.onTileClick=Q,this.isNight=!1,this.cameraMode="auto",this.userInteracting=!1,this.lastUserDragTime=0,this.isTabHidden=document.hidden,this.lastRenderTime=0,this.lastBgAz=null,this.lastBgPol=null;let Z=window.innerWidth<820||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4;this.quality=$||(Z?"eco":"normal"),this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileById={},this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.shockwaves=[],this.flyingBills=[],this.flyingCoins=[],this.tileBounces=[],this.tileFlips=[],this.bankruptAnims=[],this.diceAnim=null,this.cardAnim=null,this.clubPartyAnim=null,this.jailAnim=null,this.jailSirenTimer=0,this.activePlayerId=null,this.sharedFxGeos={particle:new r0(0.09,0.09,0.09),bill:new r0(0.32,0.014,0.16),coin:new V6(0.11,0.11,0.032,10),ring:new O7(0.22,0.34,22)},this.camGoalPos=new w(0,16.2,14.8),this.camGoalTarget=new w(0,0.25,1.55),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),U1(this.scene,y0,this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.buildJailEffects(),this.buildClubSpotlights(),this.initInteraction(),this.setQuality(this.quality),document.addEventListener("visibilitychange",()=>{if(this.isTabHidden=document.hidden,!this.isTabHidden)this.clock.getDelta(),this.lastRenderTime=0}),this.clock=new I$,this.animate(0)}initRenderer(){this.scene=new KJ;let J=this.container.clientWidth||window.innerWidth,Q=this.container.clientHeight||window.innerHeight;this.camera=new R8(40,J/Q,0.2,140),this.camera.position.set(0,15.2,13.4),this.renderer=new E5({antialias:!0,alpha:!0,stencil:!1,powerPreference:"default"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.setSize(J,Q),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=F7,this.renderer.toneMapping=pJ,this.renderer.toneMappingExposure=1.04,this.container.appendChild(this.renderer.domElement);let $=new WJ(this.renderer);this.scene.environment=$.fromScene(new M5,0.04).texture,this.scene.environmentIntensity=0.58,$.dispose(),this.controls=new B5(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=3.6,this.controls.maxDistance=28,this.controls.maxPolarAngle=Math.PI*0.45,this.controls.minPolarAngle=0.14,this.controls.target.set(0,0.3,0.1),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let Z=this.container.clientWidth||window.innerWidth,K=this.container.clientHeight||window.innerHeight;this.camera.aspect=Z/K,this.camera.updateProjectionMatrix(),this.renderer.setSize(Z,K)})}setQuality(J){this.quality=J==="eco"||J==="high"?J:"normal";let Q=window.devicePixelRatio||1;if(this.quality==="eco"){if(this.renderer.setPixelRatio(Math.min(Q,1)),this.renderer.shadowMap.enabled=!1,this.sunLight)this.sunLight.castShadow=!1}else if(this.quality==="high"){if(this.renderer.setPixelRatio(Math.min(Q,1.75)),this.renderer.shadowMap.enabled=!0,this.sunLight){if(this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.x!==1024){if(this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.map)this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null}}}else if(this.renderer.setPixelRatio(Math.min(Q,1.35)),this.renderer.shadowMap.enabled=!0,this.sunLight){if(this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.x!==512){if(this.sunLight.shadow.mapSize.set(512,512),this.sunLight.shadow.map)this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null}}if(this.ambientSparkles)this.ambientSparkles.visible=this.quality!=="eco"||this.theme==="galaxy"||this.theme==="night";this.renderer.shadowMap.needsUpdate=!0}createSparkleTexture(){let Q=document.createElement("canvas");Q.width=64,Q.height=64;let $=Q.getContext("2d"),Z=$.createRadialGradient(32,32,1,32,32,29.44);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.25,"rgba(255,255,255,0.85)"),Z.addColorStop(0.55,"rgba(200,230,255,0.22)"),Z.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=Z,$.fillRect(0,0,64,64),$.strokeStyle="rgba(255,255,255,0.65)",$.lineWidth=2,$.beginPath(),$.moveTo(32,6),$.lineTo(32,58),$.moveTo(6,32),$.lineTo(58,32),$.stroke();let K=new i9(Q);return K.colorSpace=n9,K}initLightsAndEnvironment(){this.theme="day",this.bgLayerEls={day:document.getElementById("bg-img-day"),sunset:document.getElementById("bg-img-sunset"),night:document.getElementById("bg-img-night"),galaxy:document.getElementById("bg-img-galaxy")};let J=this.createSparkleTexture(),Q=130,$=new Float32Array(Q*3),Z=new Float32Array(Q*3),K=[new Q6(16777215),new Q6(12248829),new Q6(16707722),new Q6(15235577),new Q6(9684477)];for(let q=0;q<Q;q++){let N=13.5+Math.random()*28,H=Math.random()*Math.PI*2,F=(Math.random()-0.35)*20;$[q*3]=Math.cos(H)*N,$[q*3+1]=F,$[q*3+2]=Math.sin(H)*N;let G=K[q%K.length];Z[q*3]=G.r,Z[q*3+1]=G.g,Z[q*3+2]=G.b}let X=new d6;X.setAttribute("position",new K8($,3)),X.setAttribute("color",new K8(Z,3)),this.ambientSparklesMat=new tJ({size:0.55,map:J,vertexColors:!0,transparent:!0,opacity:0.32,depthWrite:!1,blending:I8,fog:!1}),this.ambientSparkles=new H$(X,this.ambientSparklesMat),this.scene.add(this.ambientSparkles),this.shootingStars=[];let U=new V6(0.004,0.045,2.8,5);U.rotateZ(Math.PI/2);for(let q=0;q<2;q++){let N=new q8({color:q===1?12248829:16776171,transparent:!0,opacity:0,depthWrite:!1,blending:I8,fog:!1}),H=new q0(U,N);this.scene.add(H),this.shootingStars.push({mesh:H,mat:N,timer:1.5+q*3.8,duration:1.1,start:new w,dir:new w})}this.cosmicAura=new q0(new O7(8.8,12.2,48),new q8({color:8490232,side:W8,transparent:!0,opacity:0.16,depthWrite:!1,blending:I8,fog:!1})),this.cosmicAura.rotation.x=-Math.PI/2,this.cosmicAura.position.y=-0.38,this.cosmicAura.visible=!1,this.scene.add(this.cosmicAura),this.hemiLight=new B$(16120575,9138515,0.85),this.scene.add(this.hemiLight),this.sunLight=new ZQ(16773590,2.05),this.sunLight.position.set(12,22,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(512,512),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=48;let Y=8.5;this.sunLight.shadow.camera.left=-Y,this.sunLight.shadow.camera.right=Y,this.sunLight.shadow.camera.top=Y,this.sunLight.shadow.camera.bottom=-Y,this.sunLight.shadow.bias=-0.0005,this.scene.add(this.sunLight),this.fillLight=new ZQ(9684477,0.42),this.fillLight.position.set(-14,10,-10),this.scene.add(this.fillLight),this.nightLights=[];let W=(q,N,H,F,G=12)=>{let V=new UJ(q,0,G,1.4);V.position.set(N,H,F),this.scene.add(V),this.nightLights.push(V)};W(16498468,0.5,2.8,1.2,13),W(11032055,-2,2.6,-2.2,12.5)}getTileTransform(J){if(J===0)return{x:l8,y:y0,z:l8,rotY:0,outX:0.7,outZ:0.7,w:L9,d:L9};if(J<10)return{x:(4-(J-1))*z9,y:y0,z:l8,rotY:0,outX:0,outZ:1,w:z9,d:g$};if(J===10)return{x:-l8,y:y0,z:l8,rotY:0,outX:-0.7,outZ:0.7,w:L9,d:L9};if(J<20){let $=J-11;return{x:-l8,y:y0,z:(4-$)*z9,rotY:-Math.PI/2,outX:-1,outZ:0,w:z9,d:g$}}if(J===20)return{x:-l8,y:y0,z:-l8,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:L9,d:L9};if(J<30)return{x:(J-21-4)*z9,y:y0,z:-l8,rotY:Math.PI,outX:0,outZ:-1,w:z9,d:g$};if(J===30)return{x:l8,y:y0,z:-l8,rotY:Math.PI,outX:0.7,outZ:-0.7,w:L9,d:L9};let Q=J-31;return{x:l8,y:y0,z:(Q-4)*z9,rotY:Math.PI/2,outX:1,outZ:0,w:z9,d:g$}}buildBoard(){let J=new Y0({map:tW(),roughness:0.42,metalness:0.12}),Q=new Y0({color:14251782,metalness:0.88,roughness:0.22}),$=new q0(new l6(w7+1.15,0.54,w7+1.15,4,0.14),J);$.position.y=-0.07,$.castShadow=!0,$.receiveShadow=!0,this.scene.add($);let Z=new q0(new l6(w7+0.34,0.24,w7+0.34,3,0.05),Q);Z.position.y=0.09,Z.receiveShadow=!0,this.scene.add(Z);let K=new q0(new r0(w7+0.08,0.16,w7+0.08),new Y0({color:1450523,roughness:0.5}));K.position.y=0.138,K.receiveShadow=!0,this.scene.add(K);let X=9*z9,U=new q0(new J9(X,X),new Y0({map:iW(),roughness:0.72,metalness:0.04}));U.rotation.x=-Math.PI/2,U.position.y=y0,U.receiveShadow=!0,this.scene.add(U);let Y=new q0(new p6(1.58,0.055,14,56),Q);Y.rotation.x=Math.PI/2,Y.position.set(0,y0+0.03,0),Y.castShadow=!0,this.scene.add(Y),Z6.forEach((W)=>{let q=this.getTileTransform(W.id),N=eW(W),H=new Y0({map:N,roughness:0.48,metalness:0.06}),F=new q0(new J9(q.w-0.015,q.d-0.015),H);if(F.rotation.order="YXZ",F.rotation.x=-Math.PI/2,F.rotation.y=q.rotY,F.position.set(q.x,y0+0.004,q.z),F.receiveShadow=!0,F.userData.tileId=W.id,this.scene.add(F),this.tileMeshes.push(F),this.tileById[W.id]=F,W.type==="property"||W.type==="station"||W.type==="utility"){let G=new q0(new l6(q.w*0.76,0.075,0.14,2,0.025),new Y0({color:16777215,roughness:0.25,metalness:0.35}));G.position.set(q.x+q.outX*(q.d*0.46),y0+0.04,q.z+q.outZ*(q.d*0.46)),G.rotation.y=q.rotY,G.visible=!1,G.castShadow=!0,this.scene.add(G),this.tileOwnerBars[W.id]=G;let V=new q0(new J9(q.w-0.05,q.d-0.05),new q8({color:8330525,transparent:!0,opacity:0.38}));V.rotation.order="YXZ",V.rotation.x=-Math.PI/2,V.rotation.y=q.rotY,V.position.set(q.x,y0+0.01,q.z),V.visible=!1,this.scene.add(V),this.tileMortgageOverlays[W.id]=V;let z=new e0;z.position.set(q.x,y0,q.z),z.rotation.y=q.rotY,this.scene.add(z),this.houseGroups[W.id]=z}})}buildDice(){let Q=[3,4,1,6,2,5].map((Z)=>new Y0({map:J1(Z),roughness:0.18,metalness:0.08})),$=new r0(0.58,0.58,0.58);this.diceMeshes=[0,1].map((Z)=>{let K=new q0($,Q);return K.rotation.order="YXZ",K.castShadow=!0,K.receiveShadow=!0,K.position.set(Z===0?-0.52:0.52,y0+0.29,0),this.scene.add(K),K}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(J,Q=0){switch(J){case 1:return new X8(0,Q,0,"YXZ");case 6:return new X8(Math.PI,Q,0,"YXZ");case 2:return new X8(-Math.PI/2,Q,0,"YXZ");case 5:return new X8(Math.PI/2,Q,0,"YXZ");case 3:return new X8(0,Q,Math.PI/2,"YXZ");case 4:return new X8(0,Q,-Math.PI/2,"YXZ");default:return new X8(0,Q,0,"YXZ")}}setDieImmediate(J,Q){this.diceMeshes[J].rotation.copy(this.getEulerForDieFace(Q,J===0?0.22:-0.3))}rollDice3D(J,Q,$,Z=0,K=1){if(this.cameraMode==="auto")this.setAutoCameraGoal(new w(0,8.6,7.6),new w(0,0.3,0));let X=[{pos:new w(-0.52,y0+0.29,0.12),num:J,yaw:(Math.random()-0.5)*0.9},{pos:new w(0.52,y0+0.29,-0.1),num:Q,yaw:(Math.random()-0.5)*0.9}],U=(Z%4+4)%4,Y;if(U===1)Y=[new w(-3.8,3.6,-1.1),new w(-3.6,3.8,1.1)];else if(U===2)Y=[new w(-1.4,3.6,-3.7),new w(1.4,3.8,-3.5)];else if(U===3)Y=[new w(3.8,3.6,-1.1),new w(3.6,3.8,1.1)];else Y=[new w(-1.8,3.6,3.2),new w(1.8,3.8,3.1)];let W=[new w(Math.random()*6,Math.random()*6,Math.random()*6),new w(Math.random()*6,Math.random()*6,Math.random()*6)],q=Math.max(0.5,K||1);this.diceAnim={elapsed:0,duration:1.55/q,starts:Y,targets:X,startRots:W,onComplete:$}}buildActiveHalo(){this.activeHalo=new q0(new O7(0.28,0.42,24),new q8({color:16436245,side:W8,transparent:!0,opacity:0.9})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=y0+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}buildJailEffects(){let J=this.getTileTransform(10);this.jailBasePos=new w(J.x+0.35,y0,J.z-0.13);let Q=new e0,$=new Y0({color:3359061,metalness:0.86,roughness:0.28}),Z=new Y0({color:16347926,emissive:15357964,emissiveIntensity:0.45,roughness:0.35}),K=0.92,X=0.92,U=new V6(0.018,0.018,X,8),Y=new r0(K+0.06,0.055,0.055),W=new r0(0.055,0.055,K+0.06);[0.03,X].forEach((G)=>{[-K/2,K/2].forEach((V)=>{let z=new q0(Y,$);z.position.set(0,G,V),z.castShadow=!0,Q.add(z)}),[-K/2,K/2].forEach((V)=>{let z=new q0(W,$);z.position.set(V,G,0),z.castShadow=!0,Q.add(z)})}),[-K/2,-K/4,0,K/4,K/2].forEach((G)=>{[-K/2,K/2].forEach((V)=>{let z=new q0(U,$);if(z.position.set(G,X/2,V),z.castShadow=!0,Q.add(z),Math.abs(G)<K/2-0.01){let k=new q0(U,$);k.position.set(V,X/2,G),k.castShadow=!0,Q.add(k)}})});let N=new q0(new r0(0.54,0.07,0.14),Z);N.position.set(0,X+0.06,K/2),Q.add(N),this.jailSirenGroup=new e0,this.jailSirenGroup.position.set(0,X+0.16,0),this.jailDomeMatR=new Y0({color:15680580,emissive:16720418,emissiveIntensity:3}),this.jailDomeMatB=new Y0({color:3718648,emissive:959977,emissiveIntensity:3});let H=new q0(new L6(0.095,10,8),this.jailDomeMatR);H.position.x=-0.18;let F=new q0(new L6(0.095,10,8),this.jailDomeMatB);F.position.x=0.18,this.jailSirenGroup.add(H,F),this.jailSirenGroup.visible=!1,Q.add(this.jailSirenGroup),Q.position.copy(this.jailBasePos),Q.visible=!1,this.scene.add(Q),this.jailCage=Q}buildClubSpotlights(){let J=new e0,Q=new n6(1.15,4.4,20,1,!0);Q.translate(0,-2.2,0),this.clubBeamMat1=new q8({color:16436245,transparent:!0,opacity:0,side:W8,blending:I8,depthWrite:!1}),this.clubBeamMat2=new q8({color:15485081,transparent:!0,opacity:0,side:W8,blending:I8,depthWrite:!1}),this.clubBeam1=new q0(Q,this.clubBeamMat1),this.clubBeam1.position.set(-0.55,4.4,0),this.clubBeam2=new q0(Q,this.clubBeamMat2),this.clubBeam2.position.set(0.55,4.4,0),J.add(this.clubBeam1,this.clubBeam2),J.visible=!1,this.scene.add(J),this.clubSpotlightGroup=J}triggerJailSlam(){if(this.jailCage.visible=!0,this.jailCage.position.set(this.jailBasePos.x,y0+4.4,this.jailBasePos.z),this.jailCage.rotation.set(0,0,0),this.jailAnim={mode:"slam",elapsed:0,duration:0.62},this.jailSirenTimer=2.8,this.jailSirenGroup.visible=!0,this.cameraMode==="auto")this.focusCameraOnTile(10)}triggerJailShake(){this.jailCage.visible=!0,this.jailAnim={mode:"shake",elapsed:0,duration:0.65},this.jailSirenTimer=Math.max(this.jailSirenTimer,1.1),this.jailSirenGroup.visible=!0}triggerJailEscape(J=!1){if(this.spawnShockwave(this.jailBasePos,2278750,3),this.spawnBurst(new w(this.jailBasePos.x,y0+0.85,this.jailBasePos.z),16436245,26),!J)this.jailAnim={mode:"lift",elapsed:0,duration:0.7}}triggerClubParty(J){let Q=this.getTileTransform(J),$={5:[16436245,16096779],15:[2282478,15485081],25:[12616956,3718648]},[Z,K]=$[J]||[16436245,15485081];this.clubBeamMat1.color.setHex(Z),this.clubBeamMat2.color.setHex(K),this.clubSpotlightGroup.position.set(Q.x,y0,Q.z),this.clubSpotlightGroup.visible=!0,this.clubPartyAnim={elapsed:0,duration:2.8},this.spawnShockwave(new w(Q.x,y0,Q.z),Z,2.8),setTimeout(()=>this.spawnShockwave(new w(Q.x,y0,Q.z),K,3.2),220),this.spawnBurst(new w(Q.x,y0+0.7,Q.z),Z,20),this.spawnBurst(new w(Q.x,y0+0.9,Q.z),K,16)}triggerCardDraw3D(J,Q){if(this.cardAnim&&this.cardAnim.mesh)this.scene.remove(this.cardAnim.mesh);let $=J?16347926:16436245,Z=new q0(new l6(0.95,0.04,0.62,1,0.01),new Y0({color:$,emissive:$,emissiveIntensity:0.45,roughness:0.25})),K=new w(J?2.2:-2.2,y0+0.28,J?-2.2:2.2);Z.position.copy(K),this.scene.add(Z),this.spawnBurst(K.clone().add(new w(0,0.2,0)),$,16),this.cardAnim={mesh:Z,start:K,elapsed:0,duration:0.68,onDone:Q}}spawnShockwave(J,Q=16436245,$=2.4){let Z=new q0(this.sharedFxGeos.ring,new q8({color:Q,side:W8,transparent:!0,opacity:0.9}));Z.rotation.x=-Math.PI/2,Z.position.set(J.x,y0+0.03,J.z),this.scene.add(Z),this.shockwaves.push({mesh:Z,elapsed:0,duration:0.62,maxScale:$})}bounceTile(J,Q=0){let $=this.tileById[J];if(!$)return;this.tileBounces.push({mesh:$,baseY:y0+0.004,elapsed:-Q,duration:0.46})}celebratePurchase(J,Q){let $=this.getTileTransform(J),Z=new w($.x,y0,$.z);this.bounceTile(J,0),this.spawnShockwave(Z,Q,2.5),this.spawnBurst(new w($.x,y0+0.55,$.z),Q,16)}celebrateMonopoly(J,Q){J.forEach(($,Z)=>{this.bounceTile($,Z*0.12),setTimeout(()=>{let K=this.getTileTransform($);this.spawnShockwave(new w(K.x,y0,K.z),Q,2.9),this.spawnBurst(new w(K.x,y0+0.65,K.z),16436245,16)},Z*140)})}triggerMortgageFlip(J,Q){let $=this.tileById[J];if(!$)return;let Z=this.getTileTransform(J),K=Q?15680580:3718648;this.tileFlips.push({mesh:$,baseY:y0+0.004,baseRotX:-Math.PI/2,elapsed:0,duration:0.56}),this.spawnShockwave(new w(Z.x,y0,Z.z),K,2.4),this.spawnBurst(new w(Z.x,y0+0.35,Z.z),K,12)}triggerHouseDemolish(J){let Q=this.getTileTransform(J);this.bounceTile(J,0),this.spawnShockwave(new w(Q.x,y0,Q.z),9741240,2.1),this.spawnBurst(new w(Q.x,y0+0.35,Q.z),13358561,12),this.spawnBurst(new w(Q.x,y0+0.25,Q.z),9584654,6)}triggerBankruptcy(J){let Q=this.tokenMeshes[J];if(!Q)return;let $=Q.position.clone();if(this.cameraMode==="auto"){let Z=Math.hypot($.x,$.z)||1;this.setAutoCameraGoal(new w($.x*0.4+$.x/Z*8.2,7.6,$.z*0.4+$.z/Z*8.2),new w($.x*0.6,0.5,$.z*0.6))}this.spawnShockwave($,14427686,3.2),this.spawnBurst($.clone().add(new w(0,0.45,0)),4674921,18),this.spawnBurst($.clone().add(new w(0,0.55,0)),14427686,12),Q.visible=!0,this.bankruptAnims.push({mesh:Q,playerId:J,startY:$.y,elapsed:0,duration:1.05})}spawnMoneyTransfer(J,Q,$=7,Z=2278750){let K=this.quality==="eco"?Math.max(3,Math.ceil($*0.6)):$,X=this.sharedFxGeos.bill;for(let U=0;U<K;U++){let Y=new Y0({color:U%3===0?16436245:Z,emissive:Z,emissiveIntensity:0.25,roughness:0.35}),W=new q0(X,Y);W.position.copy(J),W.visible=!1,this.scene.add(W),this.flyingBills.push({mesh:W,start:J.clone().add(new w((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),end:Q.clone().add(new w((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),peak:1.9+Math.random()*1.1,elapsed:-U*0.065,duration:0.72+Math.random()*0.16,spinX:(Math.random()-0.5)*10,spinY:(Math.random()-0.5)*9,spinZ:(Math.random()-0.5)*10})}}spawnCoinFountain(J,Q=16){let $=this.quality==="eco"?Math.max(6,Math.ceil(Q*0.5)):Q,Z=this.getTileTransform(J),K=this.sharedFxGeos.coin,X=new w(Z.x,y0+0.35,Z.z);for(let U=0;U<$;U++){let Y=new Y0({color:16436245,metalness:0.88,roughness:0.18,emissive:13273604,emissiveIntensity:0.25}),W=new q0(K,Y);W.position.copy(X),this.scene.add(W);let q=Math.random()*Math.PI*2,N=0.9+Math.random()*1.7;this.flyingCoins.push({mesh:W,vel:new w(Math.cos(q)*N,3.2+Math.random()*2.2,Math.sin(q)*N),life:0,maxLife:1.15+Math.random()*0.35})}this.spawnShockwave(new w(Z.x,y0,Z.z),16436245,2.7)}getPlayerWorldPos(J){let Q=this.tokenMeshes[J];return Q?Q.position.clone():new w(0,y0+0.4,0)}getTileWorldPos(J){let Q=this.getTileTransform(J);return new w(Q.x,y0+0.55,Q.z)}projectToScreen(J){let Q=J.clone().project(this.camera),$=this.renderer.domElement.getBoundingClientRect();return{x:$.left+(Q.x*0.5+0.5)*$.width,y:$.top+(-Q.y*0.5+0.5)*$.height}}createTokenMesh(J,Q){return W1(J,Q)}syncPlayers(J,Q){this.activePlayerId=Q;let $=new Set(J.map((U)=>U.id));Object.keys(this.tokenMeshes).forEach((U)=>{if(!$.has(Number(U)))this.scene.remove(this.tokenMeshes[U]),delete this.tokenMeshes[U]});let Z={},K=!1;if(J.forEach((U)=>{if(U.bankrupt){let W=this.bankruptAnims.some((q)=>q.playerId===U.id);if(this.tokenMeshes[U.id]&&!W)this.tokenMeshes[U.id].visible=!1;return}if(U.inJail)K=!0;if(!this.tokenMeshes[U.id]){let W=this.createTokenMesh(U.tokenIdx,U.hex),q=this.getSlotPosition(U.pos,U.inJail,0);W.position.copy(q),W.userData.basePos=q.clone(),this.scene.add(W),this.tokenMeshes[U.id]=W}this.tokenMeshes[U.id].visible=!0,this.tokenMeshes[U.id].userData.inJail=!!U.inJail,this.tokenMeshes[U.id].userData.playerId=U.id;let Y=`${U.pos}_${U.inJail?"J":"N"}`;if(!Z[Y])Z[Y]=[];Z[Y].push(U)}),Object.values(Z).forEach((U)=>{U.forEach((Y,W)=>{let q=this.tokenMeshes[Y.id];if(!this.isPlayerHopping(Y.id)){let N=this.getSlotPosition(Y.pos,Y.inJail,W);if(q.userData.basePos=N.clone(),!Y.inJail){if(q.position.lerp(N,0.35),q.position.distanceTo(N)<0.02)q.position.copy(N)}else q.position.x=N.x,q.position.z=N.z}})}),this.jailCage&&!this.jailAnim){if(this.jailCage.visible=K,K)this.jailCage.position.copy(this.jailBasePos)}let X=J.find((U)=>U.id===Q&&!U.bankrupt);if(X&&this.tokenMeshes[X.id]){this.activeHalo.visible=!0,this.activeHalo.material.color.setHex(X.hex);let U=this.tokenMeshes[X.id].position;this.activeHalo.position.set(U.x,y0+0.028,U.z)}else this.activeHalo.visible=!1}getSlotPosition(J,Q,$){let Z=this.getTileTransform(J),X=J===0||J===20||J===30?[[-0.36,-0.32],[0.36,-0.32],[-0.36,0.34],[0.36,0.34]]:[[-0.24,-0.18],[0.24,-0.18],[-0.24,0.24],[0.24,0.24]],[U,Y]=X[$%4];if(J===10){if(Q)U=0.22+$%2*0.26,Y=-0.26+Math.floor($/2)*0.26;else U=-0.46+$%2*0.24,Y=0.48;return new w(Z.x+U,y0,Z.z+Y)}let W=new w(U,0,Y);return W.applyAxisAngle(new w(0,1,0),Z.rotY),new w(Z.x+W.x,y0,Z.z+W.z)}isPlayerHopping(J){return this.hopAnims.some((Q)=>Q.playerId===J)}animateTokenStep(J,Q,$,Z,K,X=!1,U=1){let Y=this.tokenMeshes[J];if(!Y){if(K)K();return}let W=Y.position.clone(),q=this.getSlotPosition(Q,$,Z);if(this.cameraMode==="auto")this.focusCameraOnTile(Q);let N=W.distanceTo(q),H=X||$||N>2.6,F=Math.max(0.5,U||1),G=(H?0.85:0.36)/F,V=H?1.85:0.56,z=Math.atan2(q.x-W.x,q.z-W.z);this.hopAnims.push({playerId:J,mesh:Y,start:W,end:q,dirYaw:z,elapsed:0,duration:G,peak:V,onDone:K})}focusCameraOnTile(J){let Q=this.getTileTransform(J),$=new w(Q.x*0.52,0.45,Q.z*0.52),Z=Math.hypot(Q.x,Q.z)||1;this.setAutoCameraGoal(new w(Q.x*0.35+Q.x/Z*9.2,8.8,Q.z*0.35+Q.z/Z*9.2),$)}setAutoCameraGoal(J,Q){this.camGoalPos.copy(J),this.camGoalTarget.copy(Q)}setCameraPreset(J,Q=0){if(this.cameraMode=J,this.lastUserDragTime=0,J==="overview")this.setAutoCameraGoal(new w(0,16.2,14.8),new w(0,0.25,1.55));else if(J==="street")this.setAutoCameraGoal(new w(-4.8,4.4,8.8),new w(0.4,0.9,-0.6));else this.focusCameraOnTile(Q)}setTheme(J){this.theme=J,this.lastBgAz=null,this.lastBgPol=null;let Q=J==="night"||J==="galaxy",$=J==="sunset";if(this.isNight=Q,this.bgLayerEls)Object.entries(this.bgLayerEls).forEach(([Z,K])=>{if(K)K.classList.toggle("active",Z===J)});if(this.cosmicAura.visible=J==="galaxy",this.ambientSparkles)this.ambientSparkles.visible=this.quality!=="eco"||Q;if(J==="galaxy")this.scene.environmentIntensity=0.35,this.ambientSparklesMat.opacity=0.85,this.ambientSparklesMat.size=0.55,this.hemiLight.color.setHex(8490232),this.hemiLight.groundColor.setHex(1973067),this.hemiLight.intensity=0.75,this.sunLight.color.setHex(12891645),this.sunLight.intensity=0.88,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.9),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if(J==="night")this.scene.environmentIntensity=0.28,this.ambientSparklesMat.opacity=0.68,this.ambientSparklesMat.size=0.44,this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.6,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.64,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.7),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if($)this.scene.environmentIntensity=0.54,this.ambientSparklesMat.opacity=0.38,this.ambientSparklesMat.size=0.4,this.hemiLight.color.setHex(16765597),this.hemiLight.groundColor.setHex(7027246),this.hemiLight.intensity=0.88,this.sunLight.color.setHex(16755026),this.sunLight.intensity=1.92,this.sunLight.position.set(-14,13,-14),this.nightLights.forEach((Z)=>Z.intensity=1),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=(Z.day+Z.night)*0.48);else this.scene.environmentIntensity=0.6,this.ambientSparklesMat.opacity=0.22,this.ambientSparklesMat.size=0.34,this.hemiLight.color.setHex(16120575),this.hemiLight.groundColor.setHex(9138515),this.hemiLight.intensity=0.85,this.sunLight.color.setHex(16773590),this.sunLight.intensity=2.05,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=0),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.day)}setTimeOfDay(J){this.setTheme(J?"night":"day")}syncProperties(J,Q){Z6.forEach(($)=>{let Z=J[$.id];if(!Z)return;let K=this.tileOwnerBars[$.id];if(K)if(Z.owner!==null)K.visible=!0,K.material.color.setHex(Q[Z.owner].hex);else K.visible=!1;let X=this.tileMortgageOverlays[$.id];if(X)X.visible=!!Z.mortgaged;let U=this.houseGroups[$.id];if(U&&$.type==="property"){let Y=U.userData.count||0;if(Y!==Z.houses){U.clear(),U.userData.count=Z.houses;let W=this.getTileTransform($.id),q=-W.d*0.37;if(Z.houses===5){let N=this.createHotelMesh();N.position.set(0,0,q),U.add(N),this.triggerDropAnim(N,0),this.bounceTile($.id,0),this.spawnShockwave(new w(W.x,y0,W.z),16436245,3),this.spawnBurst(new w(W.x,y0+0.55,W.z),14427686,20),this.spawnBurst(new w(W.x,y0+0.45,W.z),16436245,16)}else for(let N=0;N<Z.houses;N++){let H=this.createHouseMesh();if(H.position.set(-0.34+N*0.225,0,q),U.add(H),N>=Y)this.triggerDropAnim(H,0),this.spawnBurst(new w(W.x,y0+0.35,W.z),2278750,10)}}}})}createHouseMesh(){let J=new e0,Q=new q0(new l6(0.18,0.17,0.18,2,0.015),new Y0({color:16710127,roughness:0.68}));Q.position.y=0.085,Q.castShadow=!0,J.add(Q);let $=new q0(new n6(0.16,0.12,4),new Y0({color:1409085,roughness:0.48}));return $.rotation.y=Math.PI/4,$.position.y=0.23,$.castShadow=!0,J.add($),J.add(new q0(new r0(0.04,0.08,0.04),new Y0({color:12143148})).translateX(0.05).translateY(0.26).translateZ(-0.03)),J.add(new q0(new r0(0.05,0.08,0.02),new Y0({color:7877903})).translateX(-0.035).translateY(0.045).translateZ(0.09)),J.add(new q0(new r0(0.05,0.05,0.02),new Y0({color:16707722,emissive:16096779,emissiveIntensity:0.9})).translateX(0.045).translateY(0.1).translateZ(0.09)),J}createHotelMesh(){let J=new e0,Q=new q0(new l6(0.46,0.44,0.26,2,0.02),new Y0({color:12131356,roughness:0.38}));Q.position.y=0.22,Q.castShadow=!0,J.add(Q);let $=new Y0({color:16436245,metalness:0.88,roughness:0.18}),Z=new Y0({color:16707722,emissive:16096779,emissiveIntensity:1});J.add(new q0(new l6(0.5,0.06,0.3,2,0.015),$).translateY(0.46)),J.add(new q0(new l6(0.18,0.05,0.1,2,0.01),$).translateY(0.12).translateZ(0.15));for(let K=0;K<2;K++)for(let X=-1;X<=1;X++)J.add(new q0(new r0(0.08,0.07,0.02),Z).translateX(X*0.13).translateY(0.24+K*0.12).translateZ(0.135));return J}triggerDropAnim(J,Q){J.position.y=Q+1.8,this.dropAnims.push({obj:J,startY:Q+1.8,endY:Q,elapsed:0,duration:0.42})}spawnBurst(J,Q=16436245,$=20){let Z=this.quality==="eco"?Math.max(5,Math.ceil($*0.45)):Math.ceil($*0.75),K=this.sharedFxGeos.particle;for(let X=0;X<Z;X++){let U=new q8({color:Q}),Y=new q0(K,U);Y.position.copy(J),this.scene.add(Y);let W=Math.random()*Math.PI*2,q=1.4+Math.random()*2.8;this.particles.push({mesh:Y,vel:new w(Math.cos(W)*q,2.5+Math.random()*3.5,Math.sin(W)*q),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let J=[16436245,15680580,2278750,3718648,12616956];for(let Q=0;Q<6;Q++)setTimeout(()=>{this.spawnBurst(new w((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),J[Q%J.length],20)},Q*240)}initInteraction(){let J=new w$,Q=new r,$=0,Z=0;this.renderer.domElement.addEventListener("pointerdown",(K)=>{$=K.clientX,Z=K.clientY}),this.renderer.domElement.addEventListener("pointerup",(K)=>{if(Math.hypot(K.clientX-$,K.clientY-Z)>7)return;let X=this.renderer.domElement.getBoundingClientRect();Q.x=(K.clientX-X.left)/X.width*2-1,Q.y=-((K.clientY-X.top)/X.height)*2+1,J.setFromCamera(Q,this.camera);let U=J.intersectObjects(this.tileMeshes,!1);if(U.length>0&&this.onTileClick)this.onTileClick(U[0].object.userData.tileId)})}isBusyAnimating(){return!!(this.userInteracting||this.diceAnim||this.cardAnim||this.jailAnim||this.clubPartyAnim||this.hopAnims.length>0||this.dropAnims.length>0||this.particles.length>0||this.flyingBills.length>0||this.flyingCoins.length>0||this.shockwaves.length>0||this.tileBounces.length>0||this.tileFlips.length>0||this.bankruptAnims.length>0||this.camera.position.distanceToSquared(this.camGoalPos)>0.04)}animate(J=0){if(requestAnimationFrame((W)=>this.animate(W)),this.isTabHidden)return;let Q=this.isBusyAnimating(),$=0;if(this.quality==="eco")$=Q?32:42;else if(this.quality==="normal")$=Q?0:35;if($>0&&this.lastRenderTime>0&&J-this.lastRenderTime<$)return;this.lastRenderTime=J;let Z=Math.min(this.clock.getDelta(),0.065),K=this.clock.elapsedTime;for(let W of this.animatedCallbacks)W(K,this.isNight);let X=this.bgLayerEls&&this.bgLayerEls[this.theme];if(X){let W=this.controls.getAzimuthalAngle(),q=this.controls.getPolarAngle();if(this.lastBgAz===null||Math.abs(W-this.lastBgAz)>0.0008||Math.abs(q-this.lastBgPol)>0.0008){this.lastBgAz=W,this.lastBgPol=q;let N=Math.sin(W)*2.6,H=(q-0.72)*3.8;X.style.transform=`translate3d(${N.toFixed(2)}%, ${H.toFixed(2)}%, 0)`}}if(this.ambientSparkles.visible)this.ambientSparkles.rotation.y=K*0.016;let U=this.theme==="galaxy"||this.theme==="night";if(this.shootingStars.forEach((W)=>{if(!U){W.mat.opacity=0;return}if(W.timer-=Z,W.timer<=0){let q=(Math.random()-0.5)*1.8;W.start.set(Math.sin(q)*26,6+Math.random()*14,-22-Math.random()*16),W.dir.set(14+Math.random()*8,-4-Math.random()*4,(Math.random()-0.5)*4),W.mesh.position.copy(W.start),W.mesh.lookAt(W.start.clone().add(W.dir)),W.mesh.rotateY(Math.PI/2),W.timer=4.5+Math.random()*5.5,W.age=0}if(W.age!==void 0&&W.age<W.duration){W.age+=Z;let q=W.age/W.duration;W.mesh.position.copy(W.start).addScaledVector(W.dir,q),W.mat.opacity=Math.sin(q*Math.PI)*0.92}else W.mat.opacity=0}),Object.values(this.tokenMeshes).forEach((W)=>{if(W.children.forEach((N)=>{if(N.userData.spin)N.rotation.y=K*2.2}),!W.visible||this.isPlayerHopping(W.userData.playerId))return;let q=W.userData.basePos;if(W.userData.inJail&&q){let N=K*3.4+(W.userData.playerId||0)*1.7;W.position.x=q.x+Math.sin(N)*0.06,W.position.z=q.z+Math.cos(N*0.7)*0.04,W.position.y=y0+Math.max(0,Math.sin(N*2.2))*0.075,W.rotation.z=Math.sin(N*2.2)*0.14,W.rotation.y=Math.sin(N*0.8)*0.55}else if(W.userData.playerId===this.activePlayerId&&q)W.position.y=y0+(Math.sin(K*3.8)*0.5+0.5)*0.07,W.rotation.z=Math.sin(K*2.1)*0.045;else if(q)W.position.y=y0,W.rotation.z*=0.85}),this.activeHalo.visible){let W=1+Math.sin(K*5)*0.12;if(this.activeHalo.scale.set(W,W,1),this.activePlayerId!==null&&this.tokenMeshes[this.activePlayerId]){let q=this.tokenMeshes[this.activePlayerId].position;this.activeHalo.position.set(q.x,y0+0.028,q.z)}}if(this.jailAnim&&this.jailCage){let W=this.jailAnim;W.elapsed+=Z;let q=Math.min(1,W.elapsed/W.duration);if(W.mode==="slam"){let N=q<0.72?Math.pow(q/0.72,2.2):1-Math.sin((q-0.72)/0.28*Math.PI)*0.08;if(this.jailCage.position.set(this.jailBasePos.x,h8.lerp(y0+4.4,y0,N),this.jailBasePos.z),q>=0.72&&!W.impacted)W.impacted=!0,this.spawnShockwave(this.jailBasePos,16347926,2.8),this.spawnBurst(new w(this.jailBasePos.x,y0+0.2,this.jailBasePos.z),16347926,14);if(q>=1)this.jailCage.position.copy(this.jailBasePos),this.jailAnim=null}else if(W.mode==="shake"){let N=1-q;if(this.jailCage.position.x=this.jailBasePos.x+Math.sin(q*Math.PI*12)*0.09*N,this.jailCage.rotation.z=Math.sin(q*Math.PI*12)*0.08*N,q>=1)this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}else if(W.mode==="lift"){let N=q*q;if(this.jailCage.position.y=y0+N*5.2,this.jailCage.rotation.y=N*1.4,q>=1)this.jailCage.visible=!1,this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}}if(this.jailSirenTimer>0&&this.jailSirenGroup){this.jailSirenTimer=Math.max(0,this.jailSirenTimer-Z),this.jailSirenGroup.rotation.y=K*9;let W=Math.sin(K*22)>0;if(this.jailDomeMatR)this.jailDomeMatR.emissiveIntensity=W?4.2:0.4;if(this.jailDomeMatB)this.jailDomeMatB.emissiveIntensity=W?0.4:4.2;if(this.jailSirenTimer<=0)this.jailSirenGroup.visible=!1}if(this.clubPartyAnim&&this.clubSpotlightGroup){this.clubPartyAnim.elapsed+=Z;let W=Math.min(1,this.clubPartyAnim.elapsed/this.clubPartyAnim.duration),q=W<0.15?W/0.15:W>0.8?(1-W)/0.2:1;if(this.clubBeamMat1.opacity=q*0.34,this.clubBeamMat2.opacity=q*0.34,this.clubBeam1.rotation.z=Math.sin(K*5.2)*0.42,this.clubBeam1.rotation.x=Math.cos(K*3.8)*0.28,this.clubBeam2.rotation.z=-Math.sin(K*5.2+0.8)*0.42,this.clubBeam2.rotation.x=-Math.cos(K*3.8+0.8)*0.28,W>=1)this.clubSpotlightGroup.visible=!1,this.clubPartyAnim=null}if(this.cardAnim){let W=this.cardAnim;W.elapsed+=Z;let q=Math.min(1,W.elapsed/W.duration),N=1-Math.pow(1-q,3);W.mesh.position.set(h8.lerp(W.start.x,0,N),y0+0.3+Math.sin(q*Math.PI*0.82)*3.8,h8.lerp(W.start.z,1.4,N)),W.mesh.rotation.y=N*Math.PI*3,W.mesh.rotation.x=N*Math.PI*0.45;let H=1+N*0.9;if(W.mesh.scale.set(H,H,H),q>=1){this.scene.remove(W.mesh),W.mesh.geometry.dispose(),W.mesh.material.dispose();let F=W.onDone;if(this.cardAnim=null,F)F()}}for(let W=this.shockwaves.length-1;W>=0;W--){let q=this.shockwaves[W];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration),F=0.7+(1-Math.pow(1-N,2.5))*q.maxScale;if(q.mesh.scale.set(F,F,1),q.mesh.material.opacity=(1-N)*0.85,N>=1)this.scene.remove(q.mesh),q.mesh.material.dispose(),this.shockwaves.splice(W,1)}for(let W=this.tileBounces.length-1;W>=0;W--){let q=this.tileBounces[W];if(q.elapsed+=Z,q.elapsed<0)continue;let N=Math.min(1,q.elapsed/q.duration);if(q.mesh.position.y=q.baseY+Math.sin(N*Math.PI)*0.24,N>=1)q.mesh.position.y=q.baseY,this.tileBounces.splice(W,1)}for(let W=this.tileFlips.length-1;W>=0;W--){let q=this.tileFlips[W];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration);if(q.mesh.position.y=q.baseY+Math.sin(N*Math.PI)*0.42,q.mesh.rotation.x=q.baseRotX+Math.sin(N*Math.PI)*0.55,N>=1)q.mesh.position.y=q.baseY,q.mesh.rotation.x=q.baseRotX,this.tileFlips.splice(W,1)}for(let W=this.bankruptAnims.length-1;W>=0;W--){let q=this.bankruptAnims[W];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration);q.mesh.position.y=q.startY+Math.sin(N*Math.PI*0.6)*0.9-N*0.25,q.mesh.rotation.y+=Z*16;let H=Math.max(0.01,1-N*N);if(q.mesh.scale.set(H,H,H),N>=1)q.mesh.visible=!1,q.mesh.scale.set(1,1,1),this.bankruptAnims.splice(W,1)}for(let W=this.flyingBills.length-1;W>=0;W--){let q=this.flyingBills[W];if(q.elapsed+=Z,q.elapsed<0)continue;q.mesh.visible=!0;let N=Math.min(1,q.elapsed/q.duration),H=N<0.5?2*N*N:1-Math.pow(-2*N+2,2)/2;if(q.mesh.position.lerpVectors(q.start,q.end,H),q.mesh.position.y+=Math.sin(N*Math.PI)*q.peak,q.mesh.rotation.x+=q.spinX*Z,q.mesh.rotation.y+=q.spinY*Z,q.mesh.rotation.z+=q.spinZ*Z,N>=1)this.scene.remove(q.mesh),q.mesh.material.dispose(),this.flyingBills.splice(W,1)}for(let W=this.flyingCoins.length-1;W>=0;W--){let q=this.flyingCoins[W];if(q.life+=Z,q.vel.y-=10.5*Z,q.mesh.position.addScaledVector(q.vel,Z),q.mesh.rotation.x+=12*Z,q.mesh.rotation.z+=7*Z,q.mesh.position.y<y0+0.04)q.mesh.position.y=y0+0.04,q.vel.y*=-0.45,q.vel.x*=0.72,q.vel.z*=0.72;if(q.life>=q.maxLife)this.scene.remove(q.mesh),q.mesh.material.dispose(),this.flyingCoins.splice(W,1)}if(this.diceAnim){let W=this.diceAnim;W.elapsed+=Z;let q=Math.min(1,W.elapsed/W.duration),N=1-Math.pow(1-q,2.6),H=q<0.52?Math.sin(q/0.52*Math.PI)*2.15:q<0.8?Math.sin((q-0.52)/0.28*Math.PI)*0.68:Math.sin((q-0.8)/0.2*Math.PI)*0.16;if([0,1].forEach((F)=>{let G=this.diceMeshes[F];G.position.lerpVectors(W.starts[F],W.targets[F].pos,N),G.position.y=W.targets[F].pos.y+H;let V=this.getEulerForDieFace(W.targets[F].num,W.targets[F].yaw);if(q<0.74){let z=(1-q)*9.5;G.rotation.set(W.startRots[F].x+z,W.startRots[F].y+z*1.2,W.startRots[F].z+z*0.75,"YXZ")}else{let z=(q-0.74)/0.26;G.rotation.x=h8.lerp(G.rotation.x,V.x,z),G.rotation.y=h8.lerp(G.rotation.y,V.y,z),G.rotation.z=h8.lerp(G.rotation.z,V.z,z)}}),q>=1){[0,1].forEach((G)=>{this.diceMeshes[G].position.copy(W.targets[G].pos),this.diceMeshes[G].rotation.copy(this.getEulerForDieFace(W.targets[G].num,W.targets[G].yaw))});let F=W.onComplete;if(this.diceAnim=null,F)F()}}for(let W=this.hopAnims.length-1;W>=0;W--){let q=this.hopAnims[W];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration),H=N<0.5?2*N*N:1-Math.pow(-2*N+2,2)/2;if(q.mesh.position.lerpVectors(q.start,q.end,H),q.mesh.position.y=y0+Math.sin(N*Math.PI)*q.peak,q.dirYaw!==void 0)q.mesh.rotation.y=q.dirYaw;q.mesh.rotation.x=Math.sin(N*Math.PI)*0.16;let F=1+Math.sin(N*Math.PI)*0.11;if(q.mesh.scale.set(1/Math.sqrt(F),F,1/Math.sqrt(F)),N>=1){if(q.mesh.position.copy(q.end),q.mesh.rotation.x=0,q.mesh.scale.set(1,1,1),this.spawnShockwave(q.end,16777215,1.05),this.hopAnims.splice(W,1),q.onDone)q.onDone()}}for(let W=this.dropAnims.length-1;W>=0;W--){let q=this.dropAnims[W];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration),H=1-Math.abs(Math.cos(N*Math.PI*1.5))*(1-N);if(q.obj.position.y=h8.lerp(q.startY,q.endY,H),N>=1)q.obj.position.y=q.endY,this.dropAnims.splice(W,1)}for(let W=this.particles.length-1;W>=0;W--){let q=this.particles[W];if(q.life+=Z,q.vel.y-=9.5*Z,q.mesh.position.addScaledVector(q.vel,Z),q.mesh.rotation.x+=5*Z,q.mesh.rotation.y+=4*Z,q.mesh.position.y<y0)q.mesh.position.y=y0,q.vel.y*=-0.35;if(q.life>=q.maxLife)this.scene.remove(q.mesh),q.mesh.material.dispose(),this.particles.splice(W,1)}let Y=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&(Y>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var k6={dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/></svg>',deeds:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="4" y="5" width="12" height="16" rx="2"/><path d="M8 5V3.5A1.5 1.5 0 0 1 9.5 2h9A1.5 1.5 0 0 1 20 3.5v13a1.5 1.5 0 0 1-1.5 1.5H16"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="14" x2="13" y2="14"/></svg>',trade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M7 10H20l-3.5-3.5"/><path d="M17 14H4l3.5 3.5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polyline points="20 6 9 17 4 12"/></svg>',arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',board:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',soundOn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',soundOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',house:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M12 3L2 11h3v9h14v-9h3L12 3z"/></svg>',hotel:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M3 21V7l9-4 9 4v14H3zm5-9v2h2v-2H8zm6 0v2h2v-2h-2zm-6 4v2h2v-2H8zm6 0v2h2v-2h-2z"/></svg>',jail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="1.5"/><line x1="8" y1="4" x2="8" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="16" y1="4" x2="16" y2="20"/></svg>',bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="12 2 2 7 22 7 12 2"/><line x1="5" y1="11" x2="5" y2="18"/><line x1="10" y1="11" x2="10" y2="18"/><line x1="14" y1="11" x2="14" y2="18"/><line x1="19" y1="11" x2="19" y2="18"/><line x1="2" y1="21" x2="22" y2="21"/></svg>',station:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="8"/><path d="M12 4a12 12 0 0 0 0 16"/><path d="M12 4a12 12 0 0 1 0 16"/><line x1="4" y1="12" x2="20" y2="12"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z"/></svg>',park:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M12 22v-7"/><path d="M12 3L6 11h4l-3 5h10l-3-5h4L12 3z"/></svg>',star:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',question:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="18.5" r="0.8" fill="currentColor"/></svg>',chest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12h18"/><path d="M7 8V6a5 5 0 0 1 10 0v2"/><rect x="10.5" y="10.5" width="3" height="3.5" rx="0.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>',ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z"/><line x1="9" y1="5" x2="9" y2="19" stroke-dasharray="2 2"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/></svg>',backdrop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="M21 15l-5-4.5L7 20"/></svg>',chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mp-ico-sm"><polyline points="6 9 12 15 18 9"/></svg>',warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M10.3 3.6L1.8 18.4A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.6L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13.5"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>',monopolyM:'<svg viewBox="0 0 26 20" fill="none" class="mp-m-ico"><path d="M4.5 17.5V3.5L13 13.5L21.5 3.5V17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="2" y1="9.2" x2="24" y2="9.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="2" y1="13" x2="24" y2="13" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',dualDice:'<svg viewBox="0 0 46 24" fill="none" class="mp-dual-dice"><g transform="translate(2,2)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="5.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/><circle cx="5.5" cy="14.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="14.5" r="1.4" fill="#334155"/></g><g transform="translate(23,1) rotate(10 10 10)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="6" cy="7" r="1.4" fill="#334155"/><circle cx="13" cy="14" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/></g></svg>',miniJailCard:'<svg viewBox="0 0 18 12" fill="none" class="mp-jail-slot-svg"><rect x="1" y="1" width="16" height="10" rx="1.8" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.16"/><line x1="4.5" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><polyline points="9 3.6 11.6 6 9 8.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Y1={tophat:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.2 4.5h9.6l-.9 9.7H8.1L7.2 4.5zm.5 11h8.6v1.6H7.7v-1.6zm-4.7 2.2c0-.9.9-1.5 2.4-1.5h13.2c1.5 0 2.4.6 2.4 1.5s-.9 1.6-2.4 1.6H5.4c-1.5 0-2.4-.7-2.4-1.6z"/></svg>',dog:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 4.2l1.6 3.1 2.9 1.1c.6.2.8.9.5 1.5l-.8 1.5c-.3.5-.9.8-1.5.6l-1.9-.5v6.8h-2.5v-3.2H9.2v3.2H6.7v-6.1l-2.4-2.1 1.4-1.5 2.1 1.3h6.4l1.1-2.5-.8-2.6 2-.6z"/></svg>',car:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.2 14.2l1.8-3.8c.5-1 1.5-1.6 2.6-1.6h6.8c1.4 0 2.7.7 3.4 1.9l1.3 2.1 1.4.5c.6.2 1 .8 1 1.4V16c0 .6-.4 1-1 1h-1.6a2.3 2.3 0 0 1-4.6 0H9.7a2.3 2.3 0 0 1-4.6 0H3.8c-.6 0-1-.4-1-1v-1.1c0-.3.1-.5.4-.7zm4.3-3.6l-.8 2.2h6.8l-1-2.2H7.5z"/></svg>',ship:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 5h2.2v3h1.6V6.2h2V8h2.2v2.7h1.8l1.6 3.1-2.6 4.7H4.9L2.2 14l2.1-3.3h2.4V8h3.8V5zm-6 14.8c2 .7 4 .7 6 0 2 .7 4 .7 6 0 1.4.5 2.8.6 4.2.2v1.6c-1.5.4-3 .3-4.2-.2-2 .7-4 .7-6 0-2 .7-4 .7-6 0-1.1.4-2.3.5-3.5.3v-1.6c1.2.2 2.4.1 3.5-.3z"/></svg>',boot:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4h6.8v7.6l4.6 2.2c1.2.6 2 1.8 2 3.1V18H5.5V4h1zm-1.5 15h15.5v1.8H5V19z"/></svg>',thimble:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.6 5.2C8.4 4 10 3.3 12 3.3s3.6.7 4.4 1.9l2.1 11.9h-13L7.6 5.2zM4 18.2c0-.7.6-1.2 1.4-1.2h13.2c.8 0 1.4.5 1.4 1.2s-.6 1.3-1.4 1.3H5.4c-.8 0-1.4-.6-1.4-1.3z" fill-opacity="0.92"/><circle cx="10" cy="8.5" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="14" cy="8.5" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="12" cy="11.5" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="9.2" cy="14" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="14.8" cy="14" r="0.9" fill="#0f172a" fill-opacity="0.55"/></svg>',cat:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 4l2.2 2.4c.9-.3 1.9-.3 2.8 0L14.7 4l.8 3.6c1 1 1.5 2.4 1.3 4l.8 4.4c.8-.2 1.6-.9 1.6-2 0-.6-.2-1.1-.6-1.5l1.3-1.1c.7.7 1.1 1.7 1.1 2.7 0 2.3-1.8 4.1-4.2 4.1h-.4l-.2 1.8H6.8l-.6-5.2c-.3-2.5.4-4.7 1.7-6.3L7.5 4z"/></svg>',penguin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2c2.5 0 4.3 1.8 4.5 4.2l2.1.9-2.1 1.1c1 1.7 1.6 3.8 1.5 6.2-.1 1.5-.9 2.8-2 3.5l1.3 1.1h-3.8l-.5-1.1h-2l-.5 1.1H6.7L8 19.1c-1.1-.7-1.9-2-2-3.5-.1-2.4.5-4.5 1.5-6.2-.1-3.5 1.8-6.2 4.5-6.2zm0 7.1c-1.6 0-2.7 2.1-2.7 4.4 0 1.8 1.1 3.1 2.7 3.1s2.7-1.3 2.7-3.1c0-2.3-1.1-4.4-2.7-4.4z"/></svg>',duck:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.3 4.8a3.2 3.2 0 0 1 3.2 3.1l2.8.8-2.6 1.5c-.2.9-.7 1.7-1.5 2.2 1.5.9 2.4 2.2 2.4 3.7 0 2.5-2.6 4.1-6.5 4.1-4.2 0-7.5-1.9-8.1-5.2l-.8-2.5 3.1 1.3c.7-1.2 2-2 3.7-2.2-.3-.6-.4-1.3-.4-2 0-2.7 2-4.8 4.7-4.8z"/></svg>',dino:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.2 4h6.1c.9 0 1.7.7 1.7 1.6v2.1c0 .9-.7 1.6-1.6 1.6H16v1.3l2.2.8-.6 1.4-2.1-.6c-.1 1.7-.7 3.2-1.8 4.3v3.5h-2.5v-2.6H9.4V20H6.9v-3.8c-1.7-.4-3.1-1.4-4.1-2.9l1.4-1.1c.8.8 1.9 1.2 3 1.1 1.3-.1 2.3-1 3-2.5L11.5 7c.3-1.7 1-3 1.7-3z"/></svg>',olive:'<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="13.2" rx="6.2" ry="7.6" transform="rotate(-18 12 13.2)"/><circle cx="14.2" cy="7.3" r="2.2" fill="#dc2626"/><path d="M12 4.5c2-2 5-2 6.5-.5-1.5 1.8-4 2.2-6.5.5z" fill="#bbf7d0"/></svg>',disco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.22"/><line x1="4.5" y1="12" x2="19.5" y2="12"/><line x1="5.8" y1="8.2" x2="18.2" y2="8.2"/><line x1="5.8" y1="15.8" x2="18.2" y2="15.8"/><ellipse cx="12" cy="12" rx="3.8" ry="8"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18l1.2-10-5.4 4.2L12 5l-4.8 7.2L1.8 8 3 18zm1 2.5h16v-1.5H4v1.5z"/></svg>',guitar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.8 3.2l2 2-1.8 1.8-1-1-3.9 3.9c.9 1.6.7 3.7-.7 5.1-1.3 1.3-3.1 1.6-4.6 1l-1.5 1.5c.8 1.6.5 3.6-.9 5-1.7 1.7-4.5 1.7-6.2 0s-1.7-4.5 0-6.2c1.4-1.4 3.4-1.7 5-.9l1.5-1.5c-.6-1.5-.3-3.3 1-4.6 1.4-1.4 3.5-1.6 5.1-.7l3.9-3.9-1-1 1.8-1.8z"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 5a3 3 0 0 1 6 0v1h1.5A3.5 3.5 0 0 1 20 9.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9.5A3.5 3.5 0 0 1 7.5 6H9V5zm2 1h2V5a1 1 0 1 0-2 0v1zm-3.5 7v4h9v-4h-9z"/></svg>'};function O9(J){return Y1[J]||Y1.tophat}function A5(J){return`<svg viewBox="0 0 24 24" class="mp-die-svg"><rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>${({1:[[12,12]],2:[[7,7],[17,17]],3:[[7,7],[12,12],[17,17]],4:[[7,7],[17,7],[7,17],[17,17]],5:[[7,7],[17,7],[12,12],[7,17],[17,17]],6:[[7,6.5],[17,6.5],[7,12],[17,12],[7,17.5],[17,17.5]]}[J]||[[12,12]]).map(([Z,K])=>`<circle cx="${Z}" cy="${K}" r="2.1" fill="${J===1?"#dc2626":"#17202e"}"/>`).join("")}</svg>`}var A7=!0,c8=!1,VJ=null,u$=null,p$=0;function k1(J=!1){if(!A7&&!J)return null;if(!VJ){let Q=window.AudioContext||window.webkitAudioContext;if(Q)VJ=new Q}if(VJ&&VJ.state==="suspended")VJ.resume();return VJ}function A6(J,Q=0.08,$="sine",Z=0.07,K=0){let X=k1();if(!X)return;try{let U=X.currentTime+K,Y=X.createOscillator(),W=X.createGain();Y.type=$,Y.frequency.setValueAtTime(J,U),W.gain.setValueAtTime(Z,U),W.gain.exponentialRampToValueAtTime(0.0008,U+Q),Y.connect(W),W.connect(X.destination),Y.start(U),Y.stop(U+Q)}catch(U){}}var q1=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[293.66,349.23,440,523.25],[196,246.94,293.66,349.23]],N1=[523.25,659.25,587.33,493.88,440,523.25,587.33,659.25];function y5(){if(i$(),!c8)return;let J=()=>{if(!c8)return;if(A7){if(k1(!0)){let $=q1[Math.floor(p$/4)%q1.length];if(p$%4===0)$.forEach((K,X)=>A6(K*0.5,1.65,"sine",0.015,X*0.03));let Z=N1[p$%N1.length];A6(Z,0.34,"triangle",0.018,0.04)}}p$++};J(),u$=setInterval(J,680)}function i$(){if(u$)clearInterval(u$),u$=null}function lV(){[0.14,0.42,0.8,1.12,1.34].forEach((J,Q)=>{A6(210+Q*42+Math.random()*50,0.06,"triangle",0.085-Q*0.01,J)})}function cV(){A6(520,0.045,"triangle",0.055)}function y9(){A6(660,0.09,"sine",0.08,0),A6(990,0.14,"sine",0.08,0.08)}function E1(){A6(280,0.1,"sawtooth",0.05,0),A6(210,0.15,"sawtooth",0.05,0.09)}function nV(){A6(95,0.18,"sine",0.14,0),A6(110,0.16,"sine",0.12,0.18),A6(440,0.12,"triangle",0.06,0.18)}function sV(){for(let J=0;J<6;J++)A6(J%2===0?1180:1040,0.07,"square",0.045,J*0.07)}function iV(){sV(),A6(95,0.28,"sawtooth",0.14,0.36),A6(145,0.22,"square",0.08,0.38),A6(68,0.34,"triangle",0.16,0.4)}function oV(){[0,0.08,0.17,0.26,0.36].forEach((J,Q)=>{A6(320+Q%2*90,0.055,"square",0.05,J)})}function h9(){[523,659,784,1046].forEach((J,Q)=>A6(J,0.14,"triangle",0.085,Q*0.08))}function z1(){[523,659,784,1046,1318].forEach((J,Q)=>A6(J,0.18,"triangle",0.09,Q*0.075))}function L1(){A6(420,0.07,"sine",0.05,0),A6(680,0.11,"triangle",0.06,0.06)}function O1(){A6(340,0.07,"triangle",0.09,0),A6(510,0.12,"triangle",0.09,0.09)}function R1(){A6(150,0.11,"triangle",0.12,0),A6(110,0.14,"sine",0.1,0.05)}function aV(){A6(210,0.09,"sawtooth",0.07,0),A6(140,0.14,"sawtooth",0.07,0.07)}function B1(){A6(240,0.07,"triangle",0.12,0),A6(220,0.08,"triangle",0.12,0.14)}function rV(){[330,311,293,246].forEach((J,Q)=>A6(J,0.24,"sawtooth",0.07,Q*0.18))}var kJ={},_7={},t9={};function F8(J,Q,$="",Z=null,K=!1){let X=document.getElementById("mp-fx-layer");if(!X)return;let U=X.querySelector(".mp-splash-banner");if(U)U.remove();let Y=document.createElement("div");if(Y.className=`mp-splash-banner ${K?"jail":""}`,Z)Y.style.setProperty("--splash-col",Z);Y.innerHTML=`
    <div class="mp-splash-inner">
      ${K?'<div class="mp-splash-bars"></div>':""}
      <div class="mp-splash-kicker">${$0(J)}</div>
      <div class="mp-splash-title">${$0(Q)}</div>
      ${$?`<div class="mp-splash-sub">${$0($)}</div>`:""}
    </div>
  `,X.appendChild(Y),setTimeout(()=>Y.remove(),K?2550:2250)}function x6(J,Q,$="info"){let Z=document.getElementById("mp-fx-layer");if(!Z||!Z0)return;let K=Z0.projectToScreen(Z0.getTileWorldPos(J)),X=document.createElement("div");X.className=`mp-float-pop ${$}`,X.textContent=Q,X.style.left=`${Math.max(80,Math.min(window.innerWidth-80,K.x))}px`,X.style.top=`${Math.max(90,Math.min(window.innerHeight-160,K.y))}px`,Z.appendChild(X),setTimeout(()=>X.remove(),1600)}function tV(J,Q){if(!Q)return;let $=document.querySelector(`.mp-plus-card[data-pid="${J}"]`);if(!$)return;let Z=document.createElement("div");Z.className=`mp-card-delta ${Q>0?"gain":"loss"}`,Z.textContent=`${Q>0?"+":"-"}ℳ ${Math.abs(Math.round(Q))}`,$.appendChild(Z),setTimeout(()=>Z.remove(),1400)}function o$(J,Q){if(Q.type!=="property")return;if(GQ(J.id,Q.group)){let $=B8[Q.group],Z=T8(Q.group).map((K)=>K.id);z1(),Z0.celebrateMonopoly(Z,$.hex),F8("¡Monopolio completo!",$.name,`${J.name} ya puede construir casas 3D`,$.bg)}}var h5="monopoly_dh_save_v1",Z0=null,T=null,m$=!1,T5=!1,B0=null,a0=null,Z9=null,d$="auto",M1="day",b5=["brown","skyblue","pink","orange","red","yellow","green","darkblue","station","utility"],P8={count:3,startMoney:1500,players:[{name:"Tú",isBot:!1,tokenIdx:0,colorIdx:0},{name:"Carmen",isBot:!0,tokenIdx:1,colorIdx:1},{name:"Manolo",isBot:!0,tokenIdx:2,colorIdx:2},{name:"Lucía",isBot:!0,tokenIdx:3,colorIdx:3}]};function l$(J){for(let Q=J.length-1;Q>0;Q--){let $=Math.floor(Math.random()*(Q+1));[J[Q],J[$]]=[J[$],J[Q]]}return J}function $0(J){return String(J).replace(/[&<>"']/g,(Q)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q])}function c0(J){return`ℳ ${Math.round(J).toLocaleString("es-ES")}`}function HQ(J){return J&&J.isBot&&T&&T.options&&T.options.fastBots?2:1}function n8(J){return T&&T.options&&T.options.fastBots?Math.max(160,Math.round(J*0.48)):J}function eV(J,Q,$){let Z={};return Z6.forEach((X)=>{if(X.type==="property"||X.type==="station"||X.type==="utility")Z[X.id]={owner:null,houses:0,mortgaged:!1}}),{players:J.map((X,U)=>{let Y=Q9[X.tokenIdx]||Q9[U%Q9.length],W=v9[X.colorIdx!==void 0?X.colorIdx:U%v9.length]||v9[0];return{id:U,name:X.name.trim()||`Jugador ${U+1}`,isBot:X.isBot,tokenIdx:X.tokenIdx,tokenId:Y.id,tokenLabel:Y.label,colorIdx:X.colorIdx!==void 0?X.colorIdx:U%v9.length,color:W.color,hex:W.hex,money:Q,pos:0,inJail:!1,jailTurns:0,jailCards:0,bankrupt:!1}}),props:Z,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:!!$.freeParkingPot,options:{freeParkingPot:!!$.freeParkingPot,auctions:!!$.auctions,botTrades:!!$.botTrades,autosave:!!$.autosave,fastBots:!!$.fastBots,music:!!$.music},lastBotTradeTurn:{},pot:0,chanceDeck:l$([...z5]),chestDeck:l$([...L5]),pendingDebt:null,log:[]}}function j6(){return T.players[T.turnIndex]}function A8(J){return Object.keys(T.props).map(Number).filter((Q)=>T.props[Q].owner===J).sort((Q,$)=>Q-$)}function T8(J){return Z6.filter((Q)=>Q.group===J)}function GQ(J,Q){let $=T8(Q);return $.length>0&&$.every((Z)=>T.props[Z.id].owner===J)}function x5(J){return T8(J).some((Q)=>T.props[Q.id].mortgaged)}function VQ(J){return Z6.filter((Q)=>Q.type==="station"&&T.props[Q.id].owner===J&&!T.props[Q.id].mortgaged).length}function g5(J){return Z6.filter((Q)=>Q.type==="utility"&&T.props[Q.id].owner===J&&!T.props[Q.id].mortgaged).length}function P1(J,Q){let $=T.props[J.id];if(!$||$.owner===null||$.mortgaged)return 0;if(J.type==="station")return dW[VQ($.owner)]||50;if(J.type==="utility")return Q*(g5($.owner)>=2?10:4);if(J.type==="property"){if($.houses>0)return J.rents[$.houses];let Z=J.rents[0];return GQ($.owner,J.group)&&!x5(J.group)?Z*2:Z}return 0}function a$(J,Q){let $=Z6[Q];if($.type!=="property")return!1;let Z=T.props[Q];if(Z.owner!==J||Z.mortgaged||Z.houses>=5)return!1;if(!GQ(J,$.group)||x5($.group))return!1;if(T.players[J].money<$.houseCost)return!1;let K=Math.min(...T8($.group).map((X)=>T.props[X.id].houses));return Z.houses===K}function r$(J,Q){let $=Z6[Q];if($.type!=="property")return!1;let Z=T.props[Q];if(Z.owner!==J||Z.houses<=0)return!1;let K=Math.max(...T8($.group).map((X)=>T.props[X.id].houses));return Z.houses===K}function t$(J,Q){let $=Z6[Q],Z=T.props[Q];if(!Z||Z.owner!==J||Z.mortgaged)return!1;if($.type==="property"&&T8($.group).some((K)=>T.props[K.id].houses>0))return!1;return!0}function q6(J,Q){if(T.log.unshift({tag:J,html:Q}),T.log.length>70)T.log.pop()}function a6(J){document.getElementById("hud-banner").innerHTML=J}function JD(J){return b5.map((Q)=>{let $=B8[Q],Z=Q==="station"?"#111827":Q==="utility"?"#475569":$.bg;return`<div class="mp-plus-col">${T8(Q).map((U)=>{let Y=T.props[U.id],W=Y.owner===J.id,q=["mp-plus-deed",W?"owned":"",W&&Y.mortgaged?"mortgaged":"",W&&Y.houses===5?"has-hotel":W&&Y.houses>0?"has-houses":""].filter(Boolean).join(" "),N=W&&Y.houses>0?` data-build="${Y.houses===5?"H":Y.houses}"`:"";if(W)return`<button type="button" class="${q}"${N} style="--g-color:${Z}" title="${$0(U.name)} (${c0(U.price)})" onclick="event.stopPropagation(); window.app.inspect(${U.id});"></button>`;return`<span class="${q}" title="${$0(U.name)}"></span>`}).join("")}</div>`}).join("")}function QD(J,Q,$){let Z=_7[J]!==void 0?_7[J]:$;if(t9[J])cancelAnimationFrame(t9[J]),delete t9[J];if(Math.round(Z)===Math.round($)){_7[J]=$,Q.textContent=String(Math.round($));return}let K=performance.now(),X=420,U=(Y)=>{let W=Math.min(1,(Y-K)/X),q=1-Math.pow(1-W,3),N=Z+($-Z)*q;if(_7[J]=N,Q.textContent=String(Math.round(N)),W<1)t9[J]=requestAnimationFrame(U);else _7[J]=$,Q.textContent=String(Math.round($)),delete t9[J]};t9[J]=requestAnimationFrame(U)}function p5(){let J=document.getElementById("players-list-desktop");if(!J||!T)return;_7={},Object.values(t9).forEach((Q)=>cancelAnimationFrame(Q)),t9={},J.innerHTML=T.players.map((Q)=>`
    <div class="mp-plus-card" data-pid="${Q.id}" style="--p-color:${Q.color}">
      <div class="mp-plus-turn-bar"></div>
      <div class="mp-plus-name-bar">
        <span class="mp-plus-token">${O9(Q.tokenId)}</span>
        <span class="mp-plus-name">${$0(Q.name)}</span>
        <span class="mp-plus-mini-tag jail hidden" data-role="jail-tag">IES</span>
        <span class="mp-plus-mini-tag hidden" data-role="ko-tag">KO</span>
      </div>
      <div class="mp-plus-cash-bar">
        <span class="mp-plus-money">${k6.monopolyM}<span data-role="cash-num">${Math.round(Q.money)}</span></span>
        <span class="mp-plus-jail-slots" data-role="jail-slots"></span>
      </div>
      <div class="mp-plus-grid" data-role="prop-grid"></div>
    </div>
  `).join(""),T.players.forEach((Q)=>{_7[Q.id]=Q.money;let $=J.querySelector(`.mp-plus-card[data-pid="${Q.id}"]`);if(!$)return;$.addEventListener("click",()=>{if(!T)return;let K=j6(),X=T.players[Q.id],U=!K.isBot&&!X.bankrupt&&X.id!==K.id&&T.phase!=="MOVING"&&T.phase!=="GAME_OVER";if(X.id===K.id&&!K.isBot)h1();else if(U)x1(X.id);else c1(!0)});let Z=$.querySelector(".mp-plus-turn-bar");if(Z)Z.addEventListener("click",(K)=>{if(!T)return;let X=j6();if(X.id===Q.id&&!X.isBot&&T.phase==="PRE_ROLL")K.stopPropagation(),C1()})})}function $D(){let J=document.getElementById("players-list-desktop");if(!J||!T)return;if(J.children.length!==T.players.length)p5();let Q=j6();T.players.forEach(($)=>{let Z=J.querySelector(`.mp-plus-card[data-pid="${$.id}"]`);if(!Z)return;let K=$.id===T.turnIndex&&!$.bankrupt,X=K&&!$.isBot&&T.phase==="PRE_ROLL",U=!Q.isBot&&!$.bankrupt&&$.id!==Q.id&&T.phase!=="MOVING"&&T.phase!=="GAME_OVER";Z.classList.toggle("is-active",K),Z.classList.toggle("is-bankrupt",!!$.bankrupt),Z.style.setProperty("--p-color",$.color),Z.title=$.id===Q.id&&!Q.isBot?"Abrir tus propiedades":U?`Negociar con ${$.name}`:`Ver estado de ${$.name}`;let Y=Z.querySelector(".mp-plus-turn-bar");if(Y){let G=$.inJail?"jail":"dice";if(Y.dataset.mode!==G)Y.dataset.mode=G,Y.innerHTML=$.inJail?`<span class="mp-plus-turn-jail">${k6.jail}<span>IES</span></span>`:k6.dualDice;Y.title=X?"Tirar dados":""}let W=Z.querySelector('[data-role="jail-tag"]');if(W)W.classList.toggle("hidden",!($.inJail&&!K));let q=Z.querySelector('[data-role="ko-tag"]');if(q)q.classList.toggle("hidden",!$.bankrupt);let N=Z.querySelector('[data-role="cash-num"]');if(N)QD($.id,N,$.money);let H=Z.querySelector('[data-role="jail-slots"]');if(H&&H.dataset.cards!==String($.jailCards)){H.dataset.cards=String($.jailCards),H.title=`Justificantes IES Gonzalo Nazareno: ${$.jailCards}`;let G=k6.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${$.jailCards>=1?"owned":""}`),V=k6.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${$.jailCards>=2?"owned":""}`);H.innerHTML=G+V}let F=Z.querySelector('[data-role="prop-grid"]');if(F){let G=JD($);if(F.dataset.hash!==G)F.dataset.hash=G,F.innerHTML=G}})}var ZD={brown:"Marrón",skyblue:"Celeste",pink:"Rosa",orange:"Naranja",red:"Rojo",yellow:"Amarillo",green:"Verde",darkblue:"Azul",station:"VIP (3)",utility:"Serv."},KD={COMPRA:"#169847",ALQUILER:"#d97706",DADOS:"#334155",SUERTE:"#ea580c",CAJA:"#1d4ed8",IES:"#dc2626",TRATO:"#7c3aed",SALIDA:"#ca8a04",BOTE:"#15803d",VALME:"#db2777",OBRA:"#0f766e",TASA:"#b91c1c",BANCA:"#0369a1",KO:"#991b1b",INICIO:"#dc1f26"};function f5(J){let Q=T.players[J];if(!Q||Q.bankrupt)return 0;let $=Q.money;return A8(J).forEach((Z)=>{let K=Z6[Z],X=T.props[Z];if($+=X.mortgaged?Math.floor(K.price/2):K.price,K.type==="property"&&X.houses>0)$+=X.houses*K.houseCost}),$}function XD(J,Q){let $=J.id===T.turnIndex&&!J.bankrupt,Z=j6(),K=A8(J.id),X=f5(J.id),U=K.filter((N)=>Z6[N].type==="station").length,Y=!Z.isBot&&!Z.bankrupt&&T.phase!=="MOVING"&&T.phase!=="GAME_OVER",W=b5.map((N)=>{let H=B8[N],F=T8(N),V=F.filter((k)=>T.props[k.id].owner===J.id).length===F.length&&N!=="utility",z=F.map((k)=>{let D=T.props[k.id],B=D.owner===J.id,M=["mp-matrix-slot",B?"owned":"",B&&D.mortgaged?"mortgaged":"",B&&D.houses===5?"has-hotel":B&&D.houses>0?"has-houses":""].filter(Boolean).join(" ");if(B)return`<button type="button" class="${M}" style="background:${H.bg}" title="${$0(k.name)} (${c0(k.price)})" onclick="event.stopPropagation(); window.app.inspect(${k.id});"></button>`;return`<span class="${M}" title="${$0(k.name)}"></span>`}).join("");return`
      <div class="mp-matrix-group ${V?"complete":""}" style="border-top:3px solid ${H.bg};">
        <div class="mp-matrix-slots">${z}</div>
        <div class="mp-matrix-lbl">${ZD[N]}</div>
      </div>
    `}).join(""),q="";if(!J.bankrupt)if(J.id===Z.id&&!Z.isBot)q=`
        <button type="button" ${Y?"":"disabled"} onclick="window.app.toggleDrawer(false); window.app.openProps();" class="mp-btn mp-btn-green mp-btn-sm">
          ${k6.deeds} <span>Mis propiedades (${K.length})</span>
        </button>
      `;else if(Y&&J.id!==Z.id)q=`
        <button type="button" onclick="window.app.toggleDrawer(false); window.app.openTrade(${J.id});" class="mp-btn mp-btn-ivory mp-btn-sm">
          ${k6.trade} <span>Negociar con ${$0(J.name)}</span>
        </button>
      `;else q=`
        <div style="font-size:11px;font-weight:700;color:#64748b;text-align:center;width:100%;padding:4px 0;">
          ${J.isBot?"Controlado por la CPU":"Esperando su turno"}
        </div>
      `;else q='<div style="font-size:11px;font-weight:900;color:#dc2626;text-align:center;width:100%;padding:4px 0;text-transform:uppercase;">En bancarrota</div>';return`
    <div class="mp-hero-card ${$?"is-active":""} ${J.bankrupt?"is-bankrupt":""}">
      <div class="mp-hero-banner" style="background:${J.color}">
        <div class="mp-hero-coin">${O9(J.tokenId)}</div>
        <div class="mp-hero-id">
          <div class="mp-hero-name">${$0(J.name)}</div>
          <div class="mp-hero-tags">
            ${$?'<span class="mp-hero-tag turn">Turno</span>':""}
            <span class="mp-hero-tag">${J.isBot?"CPU":"Humano"}</span>
            ${J.inJail?'<span class="mp-hero-tag jail">IES</span>':""}
            ${J.jailCards>0?`<span class="mp-hero-tag">Justif. ×${J.jailCards}</span>`:""}
          </div>
        </div>
        <div class="mp-hero-rank" title="Posición por patrimonio">#${Q}</div>
      </div>

      <div class="mp-hero-finances">
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Efectivo</span>
          <span class="mp-fin-val cash">${c0(J.money)}</span>
        </div>
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Patrimonio</span>
          <span class="mp-fin-val worth">${c0(X)}</span>
        </div>
      </div>

      <div class="mp-hero-status">
        <span class="mp-hero-status-loc">Casilla: <b>${$0(Z6[J.pos].name)}</b></span>
        <span style="white-space:nowrap;">${U>0?`VIP ${U}/3 · `:""}${K.length} prop.</span>
      </div>

      <div class="mp-matrix-wrap">
        <div class="mp-matrix-head">
          <span>Mapa de Escrituras</span>
          <span>Toca para ver</span>
        </div>
        <div class="mp-matrix-grid">${W}</div>
      </div>

      <div class="mp-hero-actions">${q}</div>
    </div>
  `}function D6(){if(!T)return;let J=j6();if(document.documentElement.style.setProperty("--turn-color",J.color),Z0)Z0.syncPlayers(T.players,J.id),Z0.syncProperties(T.props,T.players);let Q=document.getElementById("hud-pot");if(T.freeParkingPot)Q.classList.remove("hidden"),Q.innerHTML=`${k6.park} <span>Alquería · ${c0(T.pot)}</span>`;else Q.classList.add("hidden");document.getElementById("hud-dice").innerHTML=`
    ${A5(T.dice[0])}
    ${A5(T.dice[1])}
    <span style="margin-left:2px;">= ${T.dice[0]+T.dice[1]}</span>
  `,$D(),T.players.forEach((B)=>{let M=kJ[B.id];if(M!==void 0&&M!==B.money)tV(B.id,B.money-M);kJ[B.id]=B.money});let $=[...T.players].sort((B,M)=>f5(M.id)-f5(B.id)),Z={};$.forEach((B,M)=>{Z[B.id]=M+1}),document.getElementById("players-list-mobile").innerHTML=T.players.map((B)=>XD(B,Z[B.id])).join("");let K=document.getElementById("active-player-chip");if(K)K.innerHTML=`
      <div class="mp-token-medallion" style="background:${J.color}">
        ${O9(J.tokenId)}
      </div>
      <span class="mp-active-chip-name">${$0(J.name)}</span>
      <span class="mp-active-chip-cash">${c0(J.money)}</span>
    `;let X=A8(J.id).length,U=document.getElementById("btn-props-count");if(U)U.textContent=String(X);let Y=!J.isBot&&!J.bankrupt&&T.phase!=="GAME_OVER",W=document.getElementById("btn-roll"),q=document.getElementById("btn-roll-label"),N=document.getElementById("btn-end-turn");W.classList.toggle("hidden",!(Y&&T.phase==="PRE_ROLL")),q.textContent=J.inJail?"Tirar dobles":"Tirar dados",N.classList.toggle("hidden",!(Y&&T.phase==="POST_ROLL"));let H=Y&&T.phase!=="MOVING";document.getElementById("btn-props").disabled=!H,document.getElementById("btn-trade").disabled=!H;let F=document.getElementById("jail-bar"),G=Y&&T.phase==="PRE_ROLL"&&J.inJail;if(F.classList.toggle("hidden",!G),G)document.getElementById("jail-status-txt").innerHTML=`${k6.jail} <span>IES Gonzalo Nazareno · Intento ${J.jailTurns+1} de 3</span>`,document.getElementById("btn-jail-pay").disabled=J.money<50,document.getElementById("btn-jail-card").classList.toggle("hidden",J.jailCards<=0);let V=document.getElementById("debt-bar"),z=Y&&T.phase==="DEBT"&&T.pendingDebt;if(V.classList.toggle("hidden",!z),z)document.getElementById("debt-txt").innerHTML=`${k6.warning} <span>Deuda pendiente: ${c0(T.pendingDebt.amount)} (${$0(T.pendingDebt.reason)})</span>`,document.getElementById("btn-pay-debt").disabled=J.money<T.pendingDebt.amount;let k=document.getElementById("ov-log-count");if(k)k.textContent=String(T.log.length);let D=T.log.slice(0,50).map((B)=>{return`
      <div class="mp-chron-item">
        <span class="mp-chron-badge" style="background:${KD[B.tag]||"#334155"}">${$0(B.tag)}</span>
        <span class="mp-chron-text">${B.html}</span>
      </div>
    `}).join("");document.getElementById("event-log-desktop").innerHTML=D,document.getElementById("event-log-mobile").innerHTML=D}function C1(){if(!T||T.phase!=="PRE_ROLL")return;let J=j6();if(J.isBot||J.bankrupt)return;w1()}function w1(){let J=j6();T.phase="MOVING";let Q=1+Math.floor(Math.random()*6),$=1+Math.floor(Math.random()*6),Z=HQ(J);D6(),a6(`<b>${$0(J.name)}</b> lanza los dados...`),lV(),Z0.rollDice3D(Q,$,()=>{T.dice=[Q,$],D6(),a6(`<b>${$0(J.name)}</b> saca <b>${Q} + ${$} = ${Q+$}</b>${Q===$?" (¡Dobles!)":""}`),setTimeout(()=>UD(Q,$),J.isBot?n8(450):450)},Math.floor(J.pos/10),Z)}function UD(J,Q){let $=j6(),Z=J+Q,K=J===Q;if($.inJail)if(K){$.inJail=!1,$.jailTurns=0,T.doublesCount=0;let X=T.players.some((U)=>!U.bankrupt&&U.inJail);h9(),Z0.triggerJailEscape(X),F8("IES Gonzalo Nazareno","¡LIBRE CON DOBLES!",`${$.name} saca ${J}+${Q} y sale de Jefatura`,$.color),x6(10,"¡LIBRE!","gain"),q6("IES",`<b>${$0($.name)}</b> saca dobles (${J}+${Q}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),a6(`¡Dobles (${J}+${Q})! <b>${$0($.name)}</b> sale del Gonzalo Nazareno.`),S5($,Z,!1);return}else if($.jailTurns++,$.jailTurns>=3){$.inJail=!1,$.jailTurns=0;let X=T.players.some((U)=>!U.bankrupt&&U.inJail);h9(),Z0.triggerJailEscape(X),F8("IES Gonzalo Nazareno","FIANZA PAGADA",`${$.name} paga ℳ 50 y sale libre`,$.color),q6("IES",`<b>${$0($.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga ℳ 50 y sale (${J}+${Q}).`),DJ($,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!$.bankrupt)S5($,Z,!1)});return}else{oV(),Z0.triggerJailShake(),x6(10,`¡CASTIGADO! (${$.jailTurns}/3)`,"loss"),q6("IES",`<b>${$0($.name)}</b> saca ${J}+${Q} y continúa en el <b>Gonzalo Nazareno</b> (${$.jailTurns}/3).`),a6(`${J}+${Q}: <b>${$0($.name)}</b> sigue en Jefatura.`),T.phase="POST_ROLL",D6(),n$();return}if(K){if(T.doublesCount++,T.doublesCount>=3){q6("IES",`<b>${$0($.name)}</b> saca 3 dobles seguidos. Directo al <b>IES Gonzalo Nazareno</b>.`),m5($),T.phase="POST_ROLL",D6(),n$();return}F8("¡DOBLES!",`${J} + ${Q} = ${Z}`,`${$.name} tira otra vez al terminar`,$.color),x6($.pos,"¡DOBLES!","info")}else T.doublesCount=0;q6("DADOS",`<b>${$0($.name)}</b> saca <b>${J} + ${Q} = ${Z}</b>${K?" (Dobles)":""}.`),a6(`<b>${$0($.name)}</b> avanza ${Z} casillas...`),S5($,Z,K)}function S5(J,Q,$){let Z=Q,K=HQ(J),X=()=>{if(Z<=0){setTimeout(()=>u5(J,$),J.isBot?n8(260):260);return}if(Z--,J.pos=(J.pos+1)%40,cV(),J.pos===0)J.money+=200,y9(),Z0.spawnCoinFountain(0,16),Z0.spawnMoneyTransfer(new w(0,0.5,0),Z0.getTileWorldPos(0),6,2278750),x6(0,"+ℳ 200","gain"),q6("SALIDA",`<b>${$0(J.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+ℳ 200</b>.`);let U=T.players.filter((Y)=>!Y.bankrupt&&Y.id!==J.id&&Y.pos===J.pos&&!Y.inJail).length;Z0.animateTokenStep(J.id,J.pos,!1,U,()=>{if(D6(),Z>0)setTimeout(X,Math.round(75/K));else X()},!1,K)};X()}function WD(J,Q,$=!0,Z=!1){let K=HQ(J);if($&&Q<J.pos)J.money+=200,y9(),Z0.spawnCoinFountain(0,14),x6(0,"+ℳ 200","gain"),q6("SALIDA",`<b>${$0(J.name)}</b> pasa por la Salida y cobra <b>+ℳ 200</b>.`);J.pos=Q,Z0.animateTokenStep(J.id,Q,!1,0,()=>{D6(),setTimeout(()=>u5(J,Z),J.isBot?n8(260):260)},!0,K)}function m5(J){iV(),J.pos=10,J.inJail=!0,J.jailTurns=0,T.doublesCount=0,F8("IES Gonzalo Nazareno","¡A JEFATURA!",`${J.name} va directo a la cárcel`,"#dc2626",!0),a6(`Suena el timbre: <b>${$0(J.name)}</b> va directo al IES Gonzalo Nazareno.`),Z0.animateTokenStep(J.id,10,!0,0,()=>{Z0.triggerJailSlam(),x6(10,"¡A JEFATURA!","loss"),D6()},!0,HQ(J))}function m6(J){let Q=j6();if(T.phase==="GAME_OVER")return;if(Q.bankrupt){e$();return}if(J&&!Q.inJail){if(T.phase="PRE_ROLL",a6(`¡Dobles! <b>${$0(Q.name)}</b> tira de nuevo.`),D6(),EJ(),Q.isBot)setTimeout(()=>JZ(),n8(750))}else T.phase="POST_ROLL",D6(),EJ(),n$()}function u5(J,Q){let $=Z6[J.pos],Z=T.dice[0]+T.dice[1];if(T.phase="ACTION",a6(`<b>${$0(J.name)}</b> cae en <b>${$0($.name)}</b>`),Z0.cameraMode==="auto")Z0.focusCameraOnTile($.id);if(D6(),$.type==="station"){nV(),Z0.triggerClubParty($.id);let X=$.id===5?"#d97706":$.id===15?"#db2777":"#7c3aed";F8("Estación Nocturna VIP",$.name,"Noche de fiesta en Dos Hermanas",X)}if($.type==="go"){m6(Q);return}if($.type==="jail"){x6(10,"De visita","info"),q6("VISITA",`<b>${$0(J.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),m6(Q);return}if($.type==="gojail"){q6("IES",`<b>${$0(J.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),m5(J),m6(!1);return}if($.type==="parking"){if(T.freeParkingPot&&T.pot>0){let X=T.pot;T.pot=0,J.money+=X,z1(),Z0.spawnCoinFountain(20,22),Z0.spawnMoneyTransfer(new w(0,0.6,0),Z0.getTileWorldPos(20),10,2278750),F8("Parque de la Alquería",`¡BOTE +${c0(X)}!`,`${J.name} recoge el bote acumulado`,"#16a34a"),x6(20,`+ℳ ${X}`,"gain"),q6("BOTE",`<b>${$0(J.name)}</b> recoge el bote del Parque de la Alquería: <b>+${c0(X)}</b>.`),a6(`Bote del Parque de la Alquería: <b>+${c0(X)}</b> para ${$0(J.name)}`)}else q6("PARQUE",`<b>${$0(J.name)}</b> descansa en el Parque de la Alquería.`);m6(Q);return}if($.type==="festivity"){J.money+=$.bonus,y9(),Z0.spawnCoinFountain(35,16),Z0.spawnMoneyTransfer(new w(0,0.5,0),Z0.getTileWorldPos(35),6,16007006),F8("Romería de Valme",`+${c0($.bonus)}`,`¡Fiesta nazarena para ${J.name}!`,"#db2777"),x6(35,`+ℳ ${$.bonus}`,"gain"),q6("VALME",`<b>${$0(J.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${c0($.bonus)}</b>.`),a6(`Romería de Valme: <b>+${c0($.bonus)}</b> para ${$0(J.name)}`),m6(Q);return}if($.type==="tax"){q6("TASA",`<b>${$0(J.name)}</b> paga <b>${c0($.amount)}</b> por ${$.name}.`),DJ(J,$.amount,null,$.name,()=>m6(Q));return}if($.type==="chance"||$.type==="chest"){HD(J,$.type,Q);return}let K=T.props[$.id];if(K.owner===null)if(J.isBot)LD(J,$,Q);else GD(J,$,Q);else if(K.owner===J.id)q6("PROPIA",`<b>${$0(J.name)}</b> pasa por su propiedad (${$.name}).`),m6(Q);else if(K.mortgaged)q6("HIPOT.",`${$.name} está hipotecada. <b>${$0(J.name)}</b> no paga alquiler.`),m6(Q);else{let X=T.players[K.owner],U=P1($,Z),Y=$.type==="station"?` (${VQ(X.id)}/3 estaciones)`:"";q6("ALQUILER",`<b>${$0(J.name)}</b> paga <b>${c0(U)}</b> a <b>${$0(X.name)}</b> por ${$.name}${Y}.`),a6(`Alquiler en ${$.name}: <b>${c0(U)}</b> para ${$0(X.name)}`),DJ(J,U,X.id,`Alquiler de ${$.name}`,()=>m6(Q))}}function F1(J,Q,$){let Z=Z0.getPlayerWorldPos(J.id),K=$!==null?Z0.getPlayerWorldPos($):T.freeParkingPot?Z0.getTileWorldPos(20):new w(0,0.5,0);if(Z0.spawnMoneyTransfer(Z,K,Math.min(10,Math.max(4,Math.ceil(Q/45))),2278750),x6(J.pos,`-ℳ ${Q}`,"loss"),$!==null)x6(T.players[$].pos,`+ℳ ${Q}`,"gain")}function DJ(J,Q,$,Z,K){if(J.money>=Q){if(J.money-=Q,E1(),F1(J,Q,$),$!==null)T.players[$].money+=Q;else if(T.freeParkingPot)T.pot+=Q;if(D6(),K)K();return}if(J.isBot){if(RD(J,Q),J.money>=Q){if(J.money-=Q,F1(J,Q,$),$!==null)T.players[$].money+=Q;else if(T.freeParkingPot)T.pot+=Q;if(D6(),K)K()}else if(I1(J,$),D6(),_1(),T.phase!=="GAME_OVER"&&K)K()}else T.phase="DEBT",T.pendingDebt={amount:Q,creditorId:$,reason:Z,onResolved:K},a6(`Faltan ${c0(Q-J.money)} para pagar <b>${$0(Z)}</b>.`),D6()}function YD(){if(!T||T.phase!=="DEBT"||!T.pendingDebt)return;let J=j6(),Q=T.pendingDebt;if(J.money<Q.amount)return;if(J.money-=Q.amount,E1(),Q.creditorId!==null)T.players[Q.creditorId].money+=Q.amount;else if(T.freeParkingPot)T.pot+=Q.amount;let $=Q.onResolved;if(T.pendingDebt=null,q6("PAGO",`<b>${$0(J.name)}</b> salda su deuda de ${c0(Q.amount)}.`),D6(),$)$()}function qD(){if(!T||T.phase!=="DEBT"||!T.pendingDebt)return;let J=j6(),Q=T.pendingDebt.creditorId;if(T.pendingDebt=null,I1(J,Q),D6(),!_1())e$()}function I1(J,Q){if(J.bankrupt=!0,rV(),Z0)Z0.triggerBankruptcy(J.id);F8("BANCARROTA",J.name,"Queda eliminado de Dos Hermanas","#dc2626");let $=Math.max(0,J.money);if(J.money=0,Q!==null&&!T.players[Q].bankrupt){let Z=T.players[Q];Z.money+=$,Z.jailCards+=J.jailCards,A8(J.id).forEach((K)=>{T.props[K].owner=Q,T.props[K].houses=0}),q6("KO",`<b>${$0(J.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${$0(Z.name)}</b>.`)}else A8(J.id).forEach((Z)=>{T.props[Z]={owner:null,houses:0,mortgaged:!1}}),q6("KO",`<b>${$0(J.name)}</b> cae en <b>bancarrota</b>.`);J.jailCards=0}function _1(){let J=T.players.filter((Q)=>!Q.bankrupt);if(J.length===1){T.phase="GAME_OVER",_D();let Q=J[0];return y9(),Z0.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
        <h2 class="mp-modal-title">${k6.trophy} <span>¡Victoria Nazarena!</span></h2>
      </div>
      <div class="mp-victory-box">
        <div class="mp-victory-crown" style="background:${Q.color}">
          ${O9(Q.tokenId)}
        </div>
        <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">
          ${$0(Q.name)} domina Dos Hermanas
        </div>
        <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">
          Termina con <b style="color:#fde047;">${c0(Q.money)}</b> y <b style="color:#ffffff;">${A8(Q.id).length} propiedades</b> en ${T.turnNumber} rondas.
        </div>
        <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">
          Jugar otra partida
        </button>
      </div>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function ND(){let J=j6();if(!J.inJail||J.money<50||T.phase!=="PRE_ROLL")return;if(J.money-=50,T.freeParkingPot)T.pot+=50;J.inJail=!1,J.jailTurns=0;let Q=T.players.some(($)=>!$.bankrupt&&$.inJail);h9(),Z0.triggerJailEscape(Q),Z0.spawnMoneyTransfer(Z0.getTileWorldPos(10),T.freeParkingPot?Z0.getTileWorldPos(20):new w(0,0.5,0),5,2278750),F8("IES Gonzalo Nazareno","¡LIBRE!",`${J.name} paga ℳ 50 de fianza`,J.color),x6(10,"¡LIBRE!","gain"),q6("IES",`<b>${$0(J.name)}</b> paga ℳ 50 y sale del <b>IES Gonzalo Nazareno</b>.`),a6("Saliste del Gonzalo Nazareno. ¡Tira los dados!"),D6()}function FD(){let J=j6();if(!J.inJail||J.jailCards<=0||T.phase!=="PRE_ROLL")return;J.jailCards--,J.inJail=!1,J.jailTurns=0;let Q=T.players.some(($)=>!$.bankrupt&&$.inJail);h9(),Z0.triggerJailEscape(Q),F8("IES Gonzalo Nazareno","¡JUSTIFICANTE ACEPTADO!",`${J.name} sale gratis de Jefatura`,J.color),x6(10,"¡LIBRE!","gain"),q6("IES",`<b>${$0(J.name)}</b> presenta su justificante y sale del <b>IES Gonzalo Nazareno</b>.`),a6("Justificante aceptado. ¡Tira los dados!"),D6()}function HD(J,Q,$){let Z=Q==="chance";if((Z?T.chanceDeck:T.chestDeck).length===0)if(Z)T.chanceDeck=l$([...z5]);else T.chestDeck=l$([...L5]);let X=(Z?T.chanceDeck:T.chestDeck).shift(),U=()=>{switch(document.getElementById("card-modal").classList.add("hidden"),q6(Z?"SUERTE":"CAJA",`<b>${$0(J.name)}</b>: ${X.text}`),X.action){case"gain":J.money+=X.amount,y9(),Z0.spawnMoneyTransfer(new w(0,0.5,0),Z0.getPlayerWorldPos(J.id),6,2278750),x6(J.pos,`+ℳ ${X.amount}`,"gain"),D6(),m6($);break;case"pay":DJ(J,X.amount,null,Z?"Suerte":"Caja Nazarena",()=>m6($));break;case"jail":m5(J),m6(!1);break;case"jailCard":J.jailCards++,h9(),x6(J.pos,"+Justificante","gain"),D6(),m6($);break;case"moveTo":WD(J,X.target,!0,$);break;case"moveBack":J.pos=(J.pos-X.steps+40)%40,Z0.animateTokenStep(J.id,J.pos,!1,0,()=>{D6(),u5(J,$)},!1,HQ(J));break;case"repairs":{let Y=0;if(A8(J.id).forEach((W)=>{let q=T.props[W].houses;if(q===5)Y+=X.hotel;else if(q>0)Y+=q*X.house}),Y>0)DJ(J,Y,null,"Reformas",()=>m6($));else m6($);break}case"payEach":{let Y=T.players.filter((q)=>!q.bankrupt&&q.id!==J.id),W=Y.length*X.amount;DJ(J,W,null,"Ronda de tapas",()=>{if(!J.bankrupt){if(T.freeParkingPot)T.pot=Math.max(0,T.pot-W);Y.forEach((q)=>{q.money+=X.amount,Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(J.id),Z0.getPlayerWorldPos(q.id),3,2278750)}),D6()}m6($)});break}case"collectEach":{let Y=T.players.filter((q)=>!q.bankrupt&&q.id!==J.id),W=0;Y.forEach((q)=>{let N=Math.min(q.money,X.amount);if(q.money-=N,W+=N,N>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(q.id),Z0.getPlayerWorldPos(J.id),3,2278750)}),J.money+=W,y9(),x6(J.pos,`+ℳ ${W}`,"gain"),D6(),m6($);break}}};L1(),Z0.triggerCardDraw3D(Z,()=>{if(J.isBot)a6(`${Z?"Suerte":"Caja Nazarena"}: ${X.text}`),F8(Z?"Suerte":"Caja Nazarena",J.name,X.text,Z?"#ea580c":"#ca8a04"),setTimeout(U,n8(1100));else document.getElementById("card-content").innerHTML=`
        <div class="mp-event-card ${Z?"chance":"chest"}">
          <div class="mp-event-card-inner">
            <div class="mp-event-emblem">${Z?k6.question:k6.chest}</div>
            <div class="mp-event-kicker">${Z?"Suerte":"Caja Nazarena"}</div>
            <div class="mp-event-text">${$0(X.text)}</div>
            <button id="card-ok-btn" class="mp-btn ${Z?"mp-btn-ivory":"mp-btn-green"}" style="width:100%;">Continuar</button>
          </div>
        </div>
      `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=U})}function A1(J,Q,$){let Z=B8[J.group],K=Q?Q.houses:0,X=Q?Q.mortgaged:!1,U=$&&J.type==="property"&&GQ($.id,J.group)&&!x5(J.group),Y=$&&J.type==="station"?VQ($.id):0,W=$&&J.type==="utility"?g5($.id):0,q="",N="";if(J.type==="station")q=`
      <div style="font-size:11px;font-weight:800;text-align:center;color:#312e81;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.04em;">
        Red Nocturna · Privé · La B3 · Club Kristal
      </div>
      <div class="mp-deed-row ${Y===1?"highlight":""}"><span>Alquiler (1 estación)</span><b>ℳ 50</b></div>
      <div class="mp-deed-row ${Y===2?"highlight":""}"><span>Con 2 estaciones</span><b>ℳ 100</b></div>
      <div class="mp-deed-row ${Y===3?"highlight":""}"><span>Con las 3 estaciones</span><b>ℳ 200</b></div>
    `,N=`<span>Valor escritura: ${c0(J.price)}</span><span>Hipoteca: ${c0(J.price/2)}</span>`;else if(J.type==="utility")q=`
      <div class="mp-deed-row ${W===1?"highlight":""}"><span>Si posees 1 servicio</span><b>4 × dados</b></div>
      <div class="mp-deed-row ${W===2?"highlight":""}"><span>Si posees Luz y Agua</span><b>10 × dados</b></div>
    `,N=`<span>Valor escritura: ${c0(J.price)}</span><span>Hipoteca: ${c0(J.price/2)}</span>`;else q=`
      <div class="mp-deed-row ${$&&K===0&&!U?"highlight":""}"><span>Alquiler base</span><b>ℳ ${J.rents[0]}</b></div>
      <div class="mp-deed-row ${$&&K===0&&U?"highlight":""}"><span>Con grupo completo</span><b>ℳ ${J.rents[0]*2}</b></div>
      <div class="mp-deed-row ${K===1?"highlight":""}"><span>Con 1 casa</span><b>ℳ ${J.rents[1]}</b></div>
      <div class="mp-deed-row ${K===2?"highlight":""}"><span>Con 2 casas</span><b>ℳ ${J.rents[2]}</b></div>
      <div class="mp-deed-row ${K===3?"highlight":""}"><span>Con 3 casas</span><b>ℳ ${J.rents[3]}</b></div>
      <div class="mp-deed-row ${K===4?"highlight":""}"><span>Con 4 casas</span><b>ℳ ${J.rents[4]}</b></div>
      <div class="mp-deed-row ${K===5?"highlight":""}"><span>Con HOTEL</span><b>ℳ ${J.rents[5]}</b></div>
    `,N=`<span>Casa / Hotel: ${c0(J.houseCost)}</span><span>Hipoteca: ${c0(J.price/2)}</span>`;let H=$!==void 0?`
    <div class="mp-deed-owner-row">
      <span style="color:#5a6878;">Propietario</span>
      <span style="display:inline-flex;align-items:center;gap:6px;">
        ${$?`<span style="width:10px;height:10px;border-radius:99px;background:${$.color};display:inline-block;"></span><b>${$0($.name)}</b>`:'<b style="color:#169847;">Disponible en Banca</b>'}
        ${X?'<span class="mp-mort-stamp">Hipotecada</span>':""}
      </span>
    </div>
  `:"";return`
    <div class="mp-title-deed">
      <div class="mp-deed-frame">
        <div class="mp-deed-header" style="background:${Z.bg};color:${Z.text};">
          <div class="mp-deed-kicker">Escritura de Propiedad · ${Z.name}</div>
          <div class="mp-deed-name">${$0(J.name)}</div>
        </div>
        <div class="mp-deed-body">
          ${H}
          <div class="mp-deed-table">${q}</div>
          <hr class="mp-deed-divider" />
          <div class="mp-deed-foot-meta">${N}</div>
        </div>
      </div>
    </div>
  `}function GD(J,Q,$){let Z=J.money>=Q.price,K=J.money-Q.price,X=!!(T.options&&T.options.auctions);document.getElementById("decision-content").innerHTML=`
    ${A1(Q,null,null)}
    <div class="mp-buy-tray">
      <div class="mp-buy-price-row">
        <div>
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Precio de compra</div>
          <div class="mp-buy-price-big">${c0(Q.price)}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Tu saldo</div>
          <div style="font-size:13px;font-weight:800;color:${Z?"#4ade80":"#f87171"};">
            ${c0(J.money)} ${Z?`→ ${c0(K)}`:"(Insuficiente)"}
          </div>
        </div>
      </div>
      <div class="mp-buy-actions">
        <button id="btn-decline-buy" class="mp-btn mp-btn-ivory">${X?"Subastar":"Pasar"}</button>
        <button id="btn-confirm-buy" ${Z?"":"disabled"} class="mp-btn mp-btn-green">Comprar</button>
      </div>
    </div>
  `;let U=document.getElementById("decision-modal");U.classList.remove("hidden"),document.getElementById("btn-confirm-buy").onclick=()=>{J.money-=Q.price,T.props[Q.id].owner=J.id,y9(),Z0.celebratePurchase(Q.id,J.hex),Z0.spawnMoneyTransfer(Z0.getTileWorldPos(Q.id),new w(0,0.5,0),5,2278750),x6(Q.id,`-ℳ ${Q.price}`,"loss"),q6("COMPRA",`<b>${$0(J.name)}</b> compra <b>${Q.name}</b> por <b>${c0(Q.price)}</b>.`),U.classList.add("hidden"),D6(),o$(J,Q),m6($)},document.getElementById("btn-decline-buy").onclick=()=>{if(q6("PASAR",`<b>${$0(J.name)}</b> decide no comprar ${Q.name}.`),U.classList.add("hidden"),X)T1(Q,$);else m6($)}}function H1(J,Q){let $=0.92;if(Q.type==="property"){let K=T8(Q.group),X=K.filter((U)=>T.props[U.id].owner===J.id).length;if(X===K.length-1)$=1.3;else if(X>0)$=1.1}else if(Q.type==="station"){let K=VQ(J.id);$=K>=2?1.35:K===1?1.12:0.95}let Z=Math.round(Q.price*$/10)*10;return Math.max(10,Math.min(Z,J.money-60))}function T1(J,Q){let $=T.players.filter((Z)=>!Z.bankrupt).map((Z)=>Z.id);if($.length<2){m6(Q);return}a0={tile:J,grantExtraRoll:Q,currentBid:0,highestBidder:null,folded:new Set,timeLeft:8,maxTime:8,intervalId:null,botTimer:null,selectedHumanId:$.find((Z)=>!T.players[Z].isBot)??null},B1(),a6(`¡Subasta en vivo por <b>${$0(J.name)}</b>!`),DQ(),document.getElementById("auction-modal").classList.remove("hidden"),a0.intervalId=setInterval(()=>{if(!a0)return;if(a0.timeLeft=Math.max(0,+(a0.timeLeft-0.25).toFixed(2)),S1(),a0.timeLeft<=0)v1()},250),d5()}function S1(){if(!a0)return;let J=document.getElementById("auction-timer-txt");if(J)J.textContent=`${Math.ceil(a0.timeLeft)}s`;let Q=document.getElementById("auction-timer-fill");if(Q)Q.style.width=`${Math.max(0,a0.timeLeft/a0.maxTime*100)}%`}function DQ(){if(!a0)return;let J=a0,Q=B8[J.tile.group],$=J.highestBidder!==null?T.players[J.highestBidder]:null,Z=T.players.filter((W)=>!W.bankrupt&&!W.isBot&&!J.folded.has(W.id));if(J.selectedHumanId===null||J.folded.has(J.selectedHumanId))J.selectedHumanId=Z.length?Z[0].id:null;let K=J.selectedHumanId!==null?T.players[J.selectedHumanId]:null,X=J.currentBid===0?10:J.currentBid+10,U=T.players.filter((W)=>!W.bankrupt).map((W)=>{let q=J.folded.has(W.id),N=J.highestBidder===W.id,H=!W.isBot&&!q&&Z.length>1;return`
      <div class="mp-auction-bidder ${N?"leading":""} ${q?"folded":""}"
        ${H?`style="cursor:pointer;${J.selectedHumanId===W.id?"border-color:#ffffff;":""}" onclick="window.app.auctionSelectHuman(${W.id})"`:""}>
        <div class="mp-token-medallion" style="background:${W.color};width:24px;height:24px;">${O9(W.tokenId)}</div>
        <div style="min-width:0;flex:1;">
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${$0(W.name)}</div>
          <div style="font-size:10px;color:${N?"#fde047":"rgba(226,236,245,0.72)"};">
            ${q?"Retirado":N?"En cabeza":c0(W.money)}
          </div>
        </div>
      </div>
    `}).join(""),Y="";if(K){let W=K.money>=X&&J.highestBidder!==K.id,q=K.money>=J.currentBid+50&&J.highestBidder!==K.id,N=K.money>=J.currentBid+100&&J.highestBidder!==K.id;Y=`
      ${Z.length>1?`<div style="font-size:11px;font-weight:800;text-align:center;color:#fde047;">Pujando como: ${$0(K.name)} (toca otra tarjeta para cambiar)</div>`:""}
      <div class="mp-auction-controls">
        <button type="button" ${W?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${X})" class="mp-btn mp-btn-green">+ℳ ${J.currentBid===0?10:10} (${c0(X)})</button>
        <button type="button" ${q?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${J.currentBid+50})" class="mp-btn mp-btn-gold">+ℳ 50</button>
        <button type="button" ${N?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${J.currentBid+100})" class="mp-btn mp-btn-gold">+ℳ 100</button>
        <button type="button" onclick="window.app.auctionFold(${K.id})" class="mp-btn mp-btn-danger">Retirarse</button>
      </div>
    `}else Y='<div style="text-align:center;font-size:12px;font-weight:700;color:rgba(226,236,245,0.8);">Resolviendo pujas de la CPU...</div>';document.getElementById("auction-body").innerHTML=`
    <div class="mp-auction-prop">
      <div style="display:flex;align-items:center;gap:11px;">
        <div class="mp-auction-swatch" style="background:${Q.bg}"></div>
        <div>
          <div style="font-size:10px;font-weight:900;text-transform:uppercase;color:rgba(226,236,245,0.75);">${Q.name}</div>
          <div style="font-family:var(--font-cond);font-size:21px;font-weight:700;text-transform:uppercase;">${$0(J.tile.name)}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:10px;font-weight:800;color:rgba(226,236,245,0.72);">Valor oficial</div>
        <div style="font-family:var(--font-cond);font-size:18px;font-weight:700;">${c0(J.tile.price)}</div>
      </div>
    </div>

    <div class="mp-auction-bid-box">
      <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:rgba(226,236,245,0.78);">Puja más alta</div>
      <div class="mp-auction-bid-big">${J.currentBid>0?c0(J.currentBid):"Sin pujas"}</div>
      <div style="font-size:12px;font-weight:800;color:#ffffff;">
        ${$?`Lidera: <span style="color:${$.color};">${$0($.name)}</span>`:"Salida desde ℳ 10"}
      </div>
      <div class="mp-auction-timer-track"><div id="auction-timer-fill" class="mp-auction-timer-fill" style="width:${J.timeLeft/J.maxTime*100}%"></div></div>
    </div>

    <div class="mp-auction-bidders">${U}</div>
    ${Y}
  `,S1()}function j1(J,Q){if(!a0)return;let $=T.players[J];if(!$||$.bankrupt||a0.folded.has(J))return;if(Q<=a0.currentBid||$.money<Q)return;a0.currentBid=Q,a0.highestBidder=J,a0.timeLeft=5,a0.maxTime=5,A6(620,0.08,"triangle",0.08),DQ(),c$(),d5()}function VD(J){if(!a0)return;if(a0.folded.add(J),DQ(),!c$())d5()}function c$(){if(!a0)return!1;let J=T.players.filter((Q)=>!Q.bankrupt&&!a0.folded.has(Q.id));if(J.length===0||J.length===1&&a0.highestBidder===J[0].id)return v1(),!0;return!1}function d5(){if(!a0)return;if(a0.botTimer)clearTimeout(a0.botTimer);a0.botTimer=setTimeout(()=>{if(!a0)return;let J=T.players.filter((Z)=>!Z.bankrupt&&Z.isBot&&!a0.folded.has(Z.id)&&a0.highestBidder!==Z.id);if(!J.length){c$();return}let Q=a0.currentBid===0?10:a0.currentBid+10,$=J.filter((Z)=>H1(Z,a0.tile)>=Q&&Z.money>=Q);if($.length>0){let Z=$[Math.floor(Math.random()*$.length)],K=H1(Z,a0.tile),X=K-a0.currentBid>=60&&Math.random()<0.35?20:10;j1(Z.id,Math.min(K,a0.currentBid===0?10:a0.currentBid+X))}else J.forEach((Z)=>a0.folded.add(Z.id)),DQ(),c$()},n8(850))}function v1(){if(!a0)return;let J=a0;if(J.intervalId)clearInterval(J.intervalId);if(J.botTimer)clearTimeout(J.botTimer);if(a0=null,document.getElementById("auction-modal").classList.add("hidden"),B1(),J.highestBidder!==null&&J.currentBid>0){let Q=T.players[J.highestBidder];Q.money-=J.currentBid,T.props[J.tile.id].owner=Q.id,y9(),Z0.celebratePurchase(J.tile.id,Q.hex),Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(Q.id),Z0.getTileWorldPos(J.tile.id),5,2278750),x6(J.tile.id,`¡SUBASTA ${c0(J.currentBid)}!`,"gain"),F8("¡Adjudicado!",J.tile.name,`${Q.name} gana la subasta por ${c0(J.currentBid)}`,Q.color),q6("SUBASTA",`<b>${$0(Q.name)}</b> gana la subasta de <b>${J.tile.name}</b> por <b>${c0(J.currentBid)}</b>.`),D6(),o$(Q,J.tile)}else q6("SUBASTA",`Nadie pujó por <b>${J.tile.name}</b>; vuelve a la Banca.`),D6();m6(J.grantExtraRoll)}function DD(J,Q){if(!T.options||!T.options.botTrades){Q();return}if(T.turnNumber<2){Q();return}let $=T.lastBotTradeTurn[J.id]||0;if(T.turnNumber-$<3){Q();return}let Z=T.players.filter((H)=>!H.bankrupt&&!H.isBot);if(!Z.length){Q();return}let K=null;for(let H of Z){let F=s$(H.id);for(let G of F){let V=Z6[G];if(V.type==="property"){let z=T8(V.group),k=z.filter((D)=>T.props[D.id].owner===J.id).length;if(k>=1&&!GQ(H.id,V.group)){let D=k===z.length-1?3:2;if(!K||D>K.priority)K={human:H,tile:V,priority:D}}}else if(V.type==="station"&&VQ(J.id)>=1){if(!K||2>K.priority)K={human:H,tile:V,priority:2}}}}if(!K){Q();return}let X=Math.round(K.tile.price*(K.priority>=3?1.3:1.15)/10)*10,U=null,Y=X;if(J.money-Y<180){let H=s$(J.id).find((F)=>{let G=Z6[F];return G.type==="property"&&T8(G.group).filter((V)=>T.props[V.id].owner===J.id).length===1});if(H!==void 0)U=H,Y=Math.max(0,Math.round((X-Z6[H].price)/10)*10)}if(J.money-Y<150){Q();return}T.lastBotTradeTurn[J.id]=T.turnNumber,Z9={botId:J.id,humanId:K.human.id,reqPropId:K.tile.id,offPropId:U,offCash:Y,onDone:Q};let W=B8[K.tile.group],q=U!==null?Z6[U]:null,N=q?B8[q.group]:null;document.getElementById("bot-offer-body").innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;">
      <div class="mp-token-medallion" style="background:${J.color};width:36px;height:36px;">${O9(J.tokenId)}</div>
      <div>
        <div style="font-size:15px;font-weight:900;">${$0(J.name)} quiere negociar con ${$0(K.human.name)}</div>
        <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Propuesta directa de intercambio</div>
      </div>
    </div>
    <div class="mp-offer-grid">
      <div class="mp-offer-box">
        <div class="mp-section-label">${$0(J.name)} te ofrece</div>
        ${Y>0?`<div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${c0(Y)}</div>`:""}
        ${q?`<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${N.bg};"></span>${$0(q.name)}</span>`:""}
      </div>
      <div class="mp-offer-box">
        <div class="mp-section-label">A cambio de</div>
        <span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${W.bg};"></span>${$0(K.tile.name)} (${c0(K.tile.price)})</span>
      </div>
    </div>
    <div class="mp-auction-controls">
      <button type="button" onclick="window.app.declineBotOffer()" class="mp-btn mp-btn-danger">Rechazar</button>
      <button type="button" onclick="window.app.counterBotOffer()" class="mp-btn mp-btn-ivory">Contraofertar</button>
      <button type="button" onclick="window.app.acceptBotOffer()" class="mp-btn mp-btn-green">${k6.check} Aceptar</button>
    </div>
  `,L1(),document.getElementById("bot-offer-modal").classList.remove("hidden")}function kD(){if(!Z9)return;let J=Z9;Z9=null,document.getElementById("bot-offer-modal").classList.add("hidden");let Q=T.players[J.botId],$=T.players[J.humanId];if(Q.money-=J.offCash,$.money+=J.offCash,T.props[J.reqPropId].owner=Q.id,J.offPropId!==null)T.props[J.offPropId].owner=$.id;if(h9(),J.offCash>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(Q.id),Z0.getPlayerWorldPos($.id),6,2278750);if(Z0.bounceTile(J.reqPropId,0),J.offPropId!==null)Z0.bounceTile(J.offPropId,0.12);if(F8("Negociación","¡TRATO ACEPTADO!",`${Q.name} y ${$.name} cierran el acuerdo`,Q.color),q6("TRATO",`<b>${$0($.name)}</b> acepta el trato de <b>${$0(Q.name)}</b> por <b>${Z6[J.reqPropId].name}</b>.`),D6(),o$(Q,Z6[J.reqPropId]),J.onDone)J.onDone()}function ED(){if(!Z9)return;let J=Z9;if(Z9=null,document.getElementById("bot-offer-modal").classList.add("hidden"),q6("TRATO",`<b>${$0(T.players[J.humanId].name)}</b> rechaza la oferta de <b>${$0(T.players[J.botId].name)}</b>.`),J.onDone)J.onDone()}function zD(){if(!Z9)return;let J=Z9;Z9=null,document.getElementById("bot-offer-modal").classList.add("hidden"),B0={partnerId:J.botId,initiatorId:J.humanId,offMoney:0,reqMoney:J.offCash,offProps:new Set([J.reqPropId]),reqProps:J.offPropId!==null?new Set([J.offPropId]):new Set,offJail:!1,reqJail:!1,confirmMode:!1,error:"",onCloseCallback:J.onDone},R9(),document.getElementById("trade-modal").classList.remove("hidden")}function e$(){if(!T||T.phase==="GAME_OVER")return;let J=(T.turnIndex+1)%T.players.length,Q=0;while(T.players[J].bankrupt&&Q<T.players.length)J=(J+1)%T.players.length,Q++;if(J<=T.turnIndex)T.turnNumber++;T.turnIndex=J,T.doublesCount=0,T.phase="PRE_ROLL";let $=j6();if(a6(`Turno de <b>${$0($.name)}</b>`),Z0.cameraMode==="auto")Z0.focusCameraOnTile($.pos);if(D6(),EJ(),$.isBot&&!$.bankrupt)setTimeout(()=>JZ(),n8(750))}function n$(){let J=j6();if(!J.isBot||J.bankrupt||T.phase==="GAME_OVER")return;setTimeout(()=>{f1(J),D6(),setTimeout(()=>e$(),n8(650))},n8(650))}function JZ(){if(!T||T.phase!=="PRE_ROLL")return;let J=j6();if(!J.isBot||J.bankrupt)return;if(J.inJail){if(J.jailCards>0){J.jailCards--,J.inJail=!1,J.jailTurns=0;let Q=T.players.some(($)=>!$.bankrupt&&$.inJail);h9(),Z0.triggerJailEscape(Q),F8("IES Gonzalo Nazareno","¡JUSTIFICANTE!",`${J.name} sale gratis de Jefatura`,J.color),q6("IES",`<b>${$0(J.name)}</b> usa justificante en el Gonzalo Nazareno.`)}else if(J.money>=320&&J.jailTurns>=1){if(J.money-=50,T.freeParkingPot)T.pot+=50;J.inJail=!1,J.jailTurns=0;let Q=T.players.some(($)=>!$.bankrupt&&$.inJail);h9(),Z0.triggerJailEscape(Q),F8("IES Gonzalo Nazareno","FIANZA PAGADA",`${J.name} paga ℳ 50 y sale`,J.color),q6("IES",`<b>${$0(J.name)}</b> paga ℳ 50 y sale del Gonzalo Nazareno.`)}}OD(J),f1(J),DD(J,()=>w1())}function LD(J,Q,$){let Z=J.money>=Q.price+(Q.type==="station"?40:120);setTimeout(()=>{if(Z)J.money-=Q.price,T.props[Q.id].owner=J.id,y9(),Z0.celebratePurchase(Q.id,J.hex),Z0.spawnMoneyTransfer(Z0.getTileWorldPos(Q.id),new w(0,0.5,0),5,2278750),x6(Q.id,`-ℳ ${Q.price}`,"loss"),q6("COMPRA",`<b>${$0(J.name)}</b> compra <b>${Q.name}</b> por <b>${c0(Q.price)}</b>.`),o$(J,Q),D6(),m6($);else if(q6("PASAR",`<b>${$0(J.name)}</b> pasa de comprar ${Q.name}.`),D6(),T.options&&T.options.auctions)T1(Q,$);else m6($)},n8(550))}function f1(J){let Q=!0;while(Q){Q=!1;for(let $ of Z6)if($.type==="property"&&a$(J.id,$.id)&&J.money-$.houseCost>=220){J.money-=$.houseCost,T.props[$.id].houses++,O1(),Z0.spawnShockwave(Z0.getTileWorldPos($.id),T.props[$.id].houses===5?14427686:2278750,2.2),x6($.id,T.props[$.id].houses===5?"¡HOTEL!":"+CASA","info"),q6("OBRA",`<b>${$0(J.name)}</b> construye en <b>${$.name}</b>.`),Q=!0;break}}}function OD(J){for(let Q of A8(J.id)){let $=T.props[Q],Z=Math.ceil(Z6[Q].price/2*1.1);if($.mortgaged&&J.money-Z>=260){if(J.money-=Z,$.mortgaged=!1,Z0)Z0.triggerMortgageFlip(Q,!1);q6("BANCA",`<b>${$0(J.name)}</b> deshipoteca <b>${Z6[Q].name}</b>.`)}}}function RD(J,Q){let $=!0;while(J.money<Q&&$){$=!1;for(let Z of A8(J.id))if(r$(J.id,Z)){if(T.props[Z].houses--,J.money+=Math.floor(Z6[Z].houseCost/2),$=!0,J.money>=Q)break}}for(let Z of A8(J.id)){if(J.money>=Q)break;if(t$(J.id,Z))T.props[Z].mortgaged=!0,J.money+=Math.floor(Z6[Z].price/2)}}function BD(J){let Q=j6();if(!a$(Q.id,J))return;let $=Z6[J];Q.money-=$.houseCost,T.props[J].houses++,O1(),Z0.spawnShockwave(Z0.getTileWorldPos(J),T.props[J].houses===5?14427686:2278750,2.3),x6(J,T.props[J].houses===5?"¡HOTEL!":"+CASA","info"),q6("OBRA",`<b>${$0(Q.name)}</b> construye en <b>${$.name}</b> (-${c0($.houseCost)}).`),D6()}function MD(J){let Q=j6();if(!r$(Q.id,J))return;let $=Z6[J];T.props[J].houses--;let Z=Math.floor($.houseCost/2);if(Q.money+=Z,aV(),Z0)Z0.triggerHouseDemolish(J);x6(J,`+ℳ ${Z}`,"gain"),q6("OBRA",`<b>${$0(Q.name)}</b> vende una casa en <b>${$.name}</b> (+${c0(Z)}).`),D6()}function PD(J){let Q=j6();if(!t$(Q.id,J))return;T.props[J].mortgaged=!0;let $=Math.floor(Z6[J].price/2);if(Q.money+=$,R1(),Z0)Z0.triggerMortgageFlip(J,!0);x6(J,`HIPOTECADA +ℳ ${$}`,"info"),q6("BANCA",`<b>${$0(Q.name)}</b> hipoteca <b>${Z6[J].name}</b> (+${c0($)}).`),D6()}function CD(J){let Q=j6(),$=T.props[J],Z=Math.ceil(Z6[J].price/2*1.1);if(!$||$.owner!==Q.id||!$.mortgaged||Q.money<Z)return;if(Q.money-=Z,$.mortgaged=!1,R1(),Z0)Z0.triggerMortgageFlip(J,!1);x6(J,`LIBRE -ℳ ${Z}`,"loss"),q6("BANCA",`<b>${$0(Q.name)}</b> deshipoteca <b>${Z6[J].name}</b> (-${c0(Z)}).`),D6()}function y1(J){if(!T)return;let Q=Z6[J],$=document.getElementById("tile-modal-content");if(Q.type==="property"||Q.type==="station"||Q.type==="utility"){let Z=T.props[Q.id],K=Z.owner!==null?T.players[Z.owner]:null,X=j6(),U=K&&K.id===X.id&&!X.isBot,Y="";if(U){let W=a$(X.id,Q.id),q=r$(X.id,Q.id),N=t$(X.id,Q.id),H=Math.ceil(Q.price/2*1.1),F=Z.mortgaged&&X.money>=H;Y=`
        <div class="mp-prop-actions">
          ${Q.type==="property"?`
            <button onclick="window.app.buildHouse(${Q.id}); window.app.inspect(${Q.id});" ${W?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${k6.plus} Casa (ℳ ${Q.houseCost})</button>
            <button onclick="window.app.sellHouse(${Q.id}); window.app.inspect(${Q.id});" ${q?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${k6.minus} Vender</button>
          `:""}
          ${!Z.mortgaged?`
            <button onclick="window.app.mortgage(${Q.id}); window.app.inspect(${Q.id});" ${N?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${Q.price/2})</button>
          `:`
            <button onclick="window.app.unmortgage(${Q.id}); window.app.inspect(${Q.id});" ${F?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${H})</button>
          `}
        </div>
      `}$.innerHTML=`
      ${A1(Q,Z,K)}
      <div class="mp-buy-tray">
        ${Y}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
      </div>
    `}else{let Z={go:"Plaza de la Constitución (Ayuntamiento). Cobra ℳ 200 cada vez que pases o caigas aquí.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura: sal sacando dobles, pagando ℳ 50 o con un justificante.",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos y multas.",gojail:"Te mandan directo a Jefatura del IES Gonzalo Nazareno sin cobrar la Salida.",chance:"Roba una carta de Suerte nazarena.",chest:"Roba una carta de Caja Nazarena.",tax:`Impuesto municipal de Dos Hermanas: ${c0(Q.amount)}.`,festivity:`¡Romería de Valme! Cobras +${c0(Q.bonus)} de celebración.`},K={go:k6.bank,jail:k6.jail,parking:k6.park,gojail:k6.warning,chance:k6.question,chest:k6.chest,tax:k6.bank,festivity:k6.star}[Q.type]||k6.star;$.innerHTML=`
      <div class="mp-modal-shell">
        <div class="mp-modal-head">
          <h3 class="mp-modal-title">${K} <span>${$0(Q.name)}</span></h3>
        </div>
        <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
          <p style="margin:0;font-size:13px;font-weight:600;line-height:1.5;color:#f1f5f9;">${Z[Q.type]||""}</p>
          <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
        </div>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function h1(){if(!T)return;if(j6().isBot)return;b1(),document.getElementById("props-modal").classList.remove("hidden")}function b1(){let J=j6(),Q=A8(J.id),$=document.getElementById("props-modal-body"),Z=`
    <div class="mp-props-bar">
      <div style="display:flex;align-items:center;gap:9px;">
        <div class="mp-token-medallion" style="background:${J.color};width:30px;height:30px;">${O9(J.tokenId)}</div>
        <div>
          <div style="font-size:13px;font-weight:900;color:#ffffff;">${$0(J.name)}</div>
          <div style="font-size:11px;font-weight:700;color:rgba(226,236,245,0.74);">${Q.length} escrituras en cartera</div>
        </div>
      </div>
      <div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${c0(J.money)}</div>
    </div>
  `;if(Q.length===0){$.innerHTML=`
      ${Z}
      <div style="padding:36px 20px;text-align:center;color:rgba(226,236,245,0.78);font-size:13px;font-weight:700;">
        Todavía no tienes escrituras. Compra calles de Dos Hermanas o estaciones nocturnas (Privé, La B3, Club Kristal) al caer en ellas.
      </div>
    `;return}let K=b5.map((X)=>{let U=Q.filter((H)=>Z6[H].group===X);if(!U.length)return"";let Y=T8(X),W=B8[X],q=U.length===Y.length&&X!=="utility"&&X!=="station",N=U.map((H)=>{let F=Z6[H],G=T.props[H],V=a$(J.id,H),z=r$(J.id,H),k=t$(J.id,H),D=Math.ceil(F.price/2*1.1),B=G.mortgaged&&J.money>=D,M=F.type==="utility"?`${g5(J.id)>=2?10:4} × dados`:c0(P1(F,7)),C=G.houses===5?`<span class="mp-hotel-chip" title="Hotel">${k6.hotel}</span>`:G.houses>0?Array(G.houses).fill(`<span class="mp-house-chip" title="Casa">${k6.house}</span>`).join(""):"";return`
        <div class="mp-prop-card ${G.mortgaged?"is-mortgaged":""}">
          <div class="mp-prop-card-top" style="background:${W.bg};color:${W.text};">
            <span class="mp-prop-card-name">${$0(F.name)}</span>
            <span class="mp-houses-pips">${C}</span>
          </div>
          <div class="mp-prop-card-body">
            <div class="mp-prop-rent-line">
              <span>${G.mortgaged?'<span class="mp-mort-stamp">Hipotecada</span>':"Alquiler actual"}</span>
              <b>${G.mortgaged?"ℳ 0":M}</b>
            </div>
            <div class="mp-prop-actions">
              ${F.type==="property"?`
                <button onclick="window.app.buildHouse(${H}); window.app.renderProps();" ${V?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${k6.plus} Casa (ℳ ${F.houseCost})</button>
                <button onclick="window.app.sellHouse(${H}); window.app.renderProps();" ${z?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${k6.minus} Vender</button>
              `:""}
              ${!G.mortgaged?`
                <button onclick="window.app.mortgage(${H}); window.app.renderProps();" ${k?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${F.price/2})</button>
              `:`
                <button onclick="window.app.unmortgage(${H}); window.app.renderProps();" ${B?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${D})</button>
              `}
            </div>
          </div>
        </div>
      `}).join("");return`
      <div>
        <div class="mp-prop-group-head">
          <div class="mp-prop-group-title">
            <span class="mp-prop-group-swatch" style="background:${W.bg}"></span>
            <span>${W.name} (${U.length}/${Y.length})</span>
          </div>
          ${q?'<span class="mp-monopoly-tag">Monopolio completo</span>':""}
        </div>
        <div class="mp-props-grid">${N}</div>
      </div>
    `}).join("");$.innerHTML=`${Z}<div class="mp-props-body mp-scroll">${K}</div>`}function s$(J){return A8(J).filter((Q)=>{let $=Z6[Q];return $.type!=="property"||!T8($.group).some((Z)=>T.props[Z.id].houses>0)})}function l5(){if(B0&&B0.initiatorId!==void 0)return T.players[B0.initiatorId];return j6()}function x1(J=null){if(!T)return;let Q=j6();if(Q.isBot||T.phase==="MOVING"||T.phase==="GAME_OVER")return;let $=T.players.filter((K)=>!K.bankrupt&&K.id!==Q.id);if(!$.length)return;let Z=$.find((K)=>K.id===J)||$[0];g1(Z.id,Q.id),R9(),document.getElementById("trade-modal").classList.remove("hidden")}function wD(){document.getElementById("trade-modal").classList.add("hidden");let J=B0&&B0.onCloseCallback;if(B0=null,J)J()}function g1(J,Q=void 0){let $=B0?B0.onCloseCallback:null,Z=Q!==void 0?Q:B0&&B0.initiatorId!==void 0?B0.initiatorId:j6().id;B0={partnerId:J,initiatorId:Z,offMoney:0,reqMoney:0,offProps:new Set,reqProps:new Set,offJail:!1,reqJail:!1,confirmMode:!1,error:"",onCloseCallback:$}}function p1(){let J=(Z)=>[...Z].reduce((K,X)=>K+(T.props[X].mortgaged?Math.round(Z6[X].price*0.6):Math.round(Z6[X].price*1.1)),0),Q=B0.offMoney+J(B0.offProps)+(B0.offJail?50:0),$=B0.reqMoney+J(B0.reqProps)+(B0.reqJail?50:0);return{offTotal:Q,reqTotal:$}}function G1(J,Q,$,Z,K,X){let U=J==="off",Y=X.length?X.map((q)=>{let N=Z6[q],H=T.props[q],F=B8[N.group],G=Z.has(q);return`
          <button type="button" onclick="window.app.tradeToggleProp('${J}', ${q})" class="mp-mini-deed ${G?"selected":""}">
            <div class="mp-mini-deed-bar" style="background:${F.bg};color:${F.text};">
              <span>${N.type==="station"?"VIP":N.type==="utility"?"SERV.":F.name.slice(0,6)}</span>
            </div>
            <div class="mp-mini-deed-check">${k6.check}</div>
            <div class="mp-mini-deed-body">
              <div class="mp-mini-deed-name">${$0(N.name)}</div>
              <div class="mp-mini-deed-price">
                <span>${c0(N.price)}</span>
                ${H.mortgaged?'<span class="mp-mort-stamp">Hip.</span>':""}
              </div>
            </div>
          </button>
        `}).join(""):'<div style="grid-column:1/-1;padding:18px 8px;text-align:center;font-size:11.5px;font-weight:700;color:#8c9aab;">Sin escrituras negociables</div>',W=Q.jailCards>0?`
    <button type="button" onclick="window.app.tradeToggleJail('${J}')" class="mp-jail-toggle ${K?"selected":""}">
      <span style="display:inline-flex;align-items:center;gap:6px;">${k6.ticket} Justificante IES Gonzalo Nazareno</span>
      <span>${K?"Incluido":"Añadir"}</span>
    </button>
  `:"";return`
    <div class="mp-trade-side">
      <div class="mp-trade-side-head" style="background:${Q.color}">
        <div>
          <div class="mp-trade-side-title">${U?"Tú ofreces":"Pides a"}</div>
          <div class="mp-trade-side-player">${$0(Q.name)}</div>
        </div>
        <div class="mp-trade-side-cash">${c0(Q.money)}</div>
      </div>
      <div class="mp-trade-side-body">
        <div class="mp-cash-box">
          <div class="mp-cash-top">
            <span class="mp-cash-label">Efectivo</span>
            <div class="mp-cash-input-wrap">
              <span class="mp-cash-euro" style="margin-left:0;margin-right:3px;">ℳ</span>
              <input type="number" min="0" max="${Q.money}" value="${$}"
                onchange="window.app.tradeSetMoney('${J}', Number(this.value))"
                class="mp-cash-input" />
            </div>
          </div>
          <input type="range" min="0" max="${Q.money}" step="10" value="${$}"
            oninput="window.app.tradeSetMoney('${J}', Number(this.value))"
            class="mp-cash-slider" />
          <div class="mp-bills-row">
            <button type="button" onclick="window.app.tradeAddMoney('${J}', 10)" class="mp-bill-btn mp-bill-10">+10</button>
            <button type="button" onclick="window.app.tradeAddMoney('${J}', 50)" class="mp-bill-btn mp-bill-50">+50</button>
            <button type="button" onclick="window.app.tradeAddMoney('${J}', 100)" class="mp-bill-btn mp-bill-100">+100</button>
            <button type="button" onclick="window.app.tradeAddMoney('${J}', 500)" class="mp-bill-btn mp-bill-500">+500</button>
            <button type="button" onclick="window.app.tradeSetMoney('${J}', 0)" class="mp-bill-btn mp-bill-clear">ℳ 0</button>
          </div>
        </div>
        ${W}
        <div>
          <div class="mp-section-label" style="margin-bottom:6px;">Escrituras (${Z.size} selec.)</div>
          <div class="mp-trade-deeds-grid mp-scroll">${Y}</div>
        </div>
      </div>
    </div>
  `}function R9(){if(!B0)return;let J=l5(),Q=T.players.filter((F)=>!F.bankrupt&&F.id!==J.id),$=T.players[B0.partnerId]||Q[0];B0.partnerId=$.id;let Z=document.getElementById("trade-modal-body");if(B0.confirmMode){let F=[...B0.offProps].map((V)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${B8[Z6[V].group].bg};"></span>${$0(Z6[V].name)}</span>`).join(""),G=[...B0.reqProps].map((V)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${B8[Z6[V].group].bg};"></span>${$0(Z6[V].name)}</span>`).join("");Z.innerHTML=`
      <div style="padding:20px 18px;display:flex;flex-direction:column;gap:14px;">
        <div style="text-align:center;">
          <div style="font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:#fde047;">Decisión de ${$0($.name)}</div>
          <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#ffffff;margin-top:2px;">
            ${$0(J.name)} te propone este intercambio
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
          <div class="mp-rules-box">
            <div class="mp-section-label">${$0(J.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${c0(B0.offMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${F||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${B0.offJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
          </div>
          <div class="mp-rules-box">
            <div class="mp-section-label">${$0($.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${c0(B0.reqMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${G||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${B0.reqJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
          </div>
        </div>
      </div>
      <div class="mp-trade-footer">
        <button type="button" onclick="window.app.tradeBack()" class="mp-btn mp-btn-ivory">Modificar oferta</button>
        <div style="display:flex;gap:8px;">
          <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-danger">Rechazar</button>
          <button type="button" onclick="window.app.commitTrade()" class="mp-btn mp-btn-green">${k6.check} Aceptar trato</button>
        </div>
      </div>
    `;return}let K=s$(J.id),X=s$($.id),{offTotal:U,reqTotal:Y}=p1(),W=B0.offMoney>0||B0.reqMoney>0||B0.offProps.size>0||B0.reqProps.size>0||B0.offJail||B0.reqJail,q="neutral",N="Añade efectivo o escrituras";if(W)if($.isBot)if(Y===0&&U>0)q="good",N=`${$0($.name)} acepta el trato`;else if(U>=Y*0.95)q="good",N=`Trato justo · ${$0($.name)} aceptará`;else if(U>=Y*0.78)q="warn",N="Un poco corto · Añade algo más";else q="bad",N=`${$0($.name)} lo rechazará`;else q="good",N=`Listo para enviar a ${$0($.name)}`;let H=Q.map((F)=>`
    <button type="button" onclick="window.app.tradeSelectPartner(${F.id})" class="mp-partner-tab ${F.id===$.id?"active":""}">
      <div class="mp-token-medallion" style="background:${F.color}">${O9(F.tokenId)}</div>
      <div class="mp-partner-tab-info">
        <div class="mp-partner-tab-name">${$0(F.name)}</div>
        <div class="mp-partner-tab-sub">${c0(F.money)} · ${A8(F.id).length} prop.</div>
      </div>
    </button>
  `).join("");Z.innerHTML=`
    <div class="mp-trade-partners mp-scroll">
      <span class="mp-trade-partner-label">Negociar con</span>
      ${H}
    </div>

    <div class="mp-trade-grid mp-scroll">
      ${G1("off",J,B0.offMoney,B0.offProps,B0.offJail,K)}

      <div class="mp-trade-center">
        <div class="mp-trade-arrows">${k6.trade}</div>
        <div class="mp-trade-val-card">
          <div class="mp-trade-val-row"><span>Ofreces</span><b>${c0(U)}</b></div>
          <div class="mp-trade-val-row"><span>Pides</span><b>${c0(Y)}</b></div>
          <div class="mp-trade-mood ${q}">${N}</div>
        </div>
      </div>

      ${G1("req",$,B0.reqMoney,B0.reqProps,B0.reqJail,X)}
    </div>

    <div class="mp-trade-footer">
      <div class="mp-trade-error">${$0(B0.error||"")}</div>
      <div style="display:flex;gap:8px;margin-left:auto;">
        <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-ivory">Cancelar</button>
        <button type="button" onclick="window.app.proposeTrade()" ${W?"":"disabled"} class="mp-btn mp-btn-green">${k6.trade} Proponer trato</button>
      </div>
    </div>
  `}function ID(){if(!B0)return;let J=T.players[B0.partnerId],{offTotal:Q,reqTotal:$}=p1();if(Q===0&&$===0){B0.error="Selecciona dinero o alguna escritura para negociar.",R9();return}if(J.isBot){if(Q<$*0.95){B0.error=`${J.name} rechaza el trato: considera que pierde valor.`,R9();return}m1()}else B0.error="",B0.confirmMode=!0,R9()}function m1(){if(!B0)return;let J=l5(),Q=T.players[B0.partnerId],$=Math.max(0,Math.min(J.money,B0.offMoney)),Z=Math.max(0,Math.min(Q.money,B0.reqMoney));J.money=J.money-$+Z,Q.money=Q.money+$-Z;let K=[...B0.offProps,...B0.reqProps];if(B0.offProps.forEach((U)=>{T.props[U].owner=Q.id}),B0.reqProps.forEach((U)=>{T.props[U].owner=J.id}),B0.offJail&&J.jailCards>0)J.jailCards--,Q.jailCards++;if(B0.reqJail&&Q.jailCards>0)Q.jailCards--,J.jailCards++;if(h9(),$>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(J.id),Z0.getPlayerWorldPos(Q.id),7,2278750);if(Z>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(Q.id),Z0.getPlayerWorldPos(J.id),7,2278750);K.forEach((U,Y)=>Z0.bounceTile(U,Y*0.1)),F8("Negociación","¡TRATO CERRADO!",`${J.name} y ${Q.name} sellan el acuerdo`,J.color),q6("TRATO",`Acuerdo cerrado entre <b>${$0(J.name)}</b> y <b>${$0(Q.name)}</b>.`),a6(`Trato cerrado entre <b>${$0(J.name)}</b> y <b>${$0(Q.name)}</b>`);let X=B0.onCloseCallback;if(document.getElementById("trade-modal").classList.add("hidden"),B0=null,D6(),EJ(),X)X()}function EJ(){if(!T||!T.options||!T.options.autosave)return;if(T.phase==="GAME_OVER"||T.phase==="MOVING"||T.phase==="DEBT")return;try{let J={version:1,savedAt:Date.now(),theme:M1,state:{...T,pendingDebt:null}};localStorage.setItem(h5,JSON.stringify(J))}catch(J){}}function u1(){try{let J=localStorage.getItem(h5);if(!J)return null;let Q=JSON.parse(J);if(!Q||!Q.state||!Array.isArray(Q.state.players))return null;return Q}catch(J){return null}}function _D(){try{localStorage.removeItem(h5)}catch(J){}}function AD(){let J=u1();if(!J)return;if(kJ={},T=J.state,T.pendingDebt=null,T.phase==="MOVING"||T.phase==="ACTION")T.phase="POST_ROLL";if(!T.options)T.options={freeParkingPot:!!T.freeParkingPot,auctions:!1,botTrades:!1,autosave:!0,fastBots:!1,music:!1};if(!T.lastBotTradeTurn)T.lastBotTradeTurn={};if(c8=!!T.options.music,c8)y5();else i$();if(J.theme)d1(J.theme);if(Z0)Object.values(Z0.tokenMeshes).forEach(($)=>Z0.scene.remove($)),Z0.tokenMeshes={},Z0.jailAnim=null,Z0.jailSirenTimer=0;document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden"),p5(),T.players.forEach(($)=>{kJ[$.id]=$.money}),e9();let Q=j6();if(a6(`Partida recuperada · Turno de <b>${$0(Q.name)}</b>`),D6(),QZ("auto"),Q.isBot&&!Q.bankrupt)if(T.phase==="PRE_ROLL")setTimeout(()=>JZ(),n8(750));else n$()}function I7(){[2,3,4].forEach((X)=>{let U=document.getElementById(`cnt-${X}`);if(U)U.classList.toggle("active",P8.count===X)}),[1000,1500,2000].forEach((X)=>{let U=document.getElementById(`money-${X}`);if(U)U.classList.toggle("active",P8.startMoney===X)});let J=document.getElementById("setup-close-btn");if(J)J.classList.toggle("hidden",!T);let Q=u1(),$=document.getElementById("btn-continue-save"),Z=document.getElementById("btn-continue-label");if($){if($.classList.toggle("hidden",!Q),Q&&Z){let X=Q.state.players[Q.state.turnIndex];Z.textContent=`Continuar partida (Ronda ${Q.state.turnNumber} · ${X?X.name:""})`}}let K=document.getElementById("setup-players");K.innerHTML="";for(let X=0;X<P8.count;X++){let U=P8.players[X],Y=v9[U.colorIdx!==void 0?U.colorIdx:X%v9.length]||v9[0],W=document.createElement("div");W.className="mp-lobby-slot",W.style.borderColor=Y.color;let q=Q9[U.tokenIdx]||Q9[0],N=Q9.map((F,G)=>`
      <button type="button" onclick="window.app.setToken(${X}, ${G})"
        class="mp-token-opt ${U.tokenIdx===G?"active":""}"
        style="background:${Y.color}" title="${$0(F.label)}" aria-label="${$0(F.label)}">
        ${O9(F.id)}
      </button>
    `).join(""),H=v9.map((F,G)=>`
      <button type="button" onclick="window.app.setColor(${X}, ${G})"
        class="mp-color-swatch ${U.colorIdx===G?"active":""}"
        style="background:${F.color}" title="${$0(F.label)}" aria-label="${$0(F.label)}"></button>
    `).join("");W.innerHTML=`
      <div class="mp-lobby-slot-top">
        <input type="text" value="${$0(U.name)}" oninput="window.app.setName(${X}, this.value)"
          placeholder="Jugador ${X+1}" class="mp-lobby-name" />
        <button type="button" onclick="window.app.toggleBot(${X})" class="mp-role-pill ${U.isBot?"":"human"}">
          ${U.isBot?"CPU":"Humano"}
        </button>
      </div>
      <div class="mp-token-head">
        <span class="mp-token-head-k">Peón</span>
        <span class="mp-token-head-v">${$0(q.label)}</span>
      </div>
      <div class="mp-token-picker">${N}</div>
      <div class="mp-color-picker">
        <span class="mp-color-label">Color</span>
        <div class="mp-color-dots">${H}</div>
      </div>
    `,K.appendChild(W)}}function TD(){if(kJ={},a0){if(a0.intervalId)clearInterval(a0.intervalId);if(a0.botTimer)clearTimeout(a0.botTimer);a0=null,document.getElementById("auction-modal").classList.add("hidden")}Z9=null,document.getElementById("bot-offer-modal").classList.add("hidden");let J={freeParkingPot:!!document.getElementById("opt-free-parking")?.checked,auctions:!!document.getElementById("opt-auctions")?.checked,botTrades:!!document.getElementById("opt-bot-trades")?.checked,autosave:!!document.getElementById("opt-autosave")?.checked,fastBots:!!document.getElementById("opt-fast-bots")?.checked,music:!!document.getElementById("opt-music")?.checked};if(T=eV(P8.players.slice(0,P8.count),P8.startMoney,J),c8=J.music,c8)y5();else i$();if(Z0){if(Object.values(Z0.tokenMeshes).forEach(($)=>Z0.scene.remove($)),Z0.tokenMeshes={},Z0.jailCage)Z0.jailCage.visible=!1,Z0.jailAnim=null,Z0.jailSirenTimer=0}q6("INICIO","Arranca <b>Monopoly Dos Hermanas 3D</b>. Estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden"),p5(),T.players.forEach(($)=>{kJ[$.id]=$.money}),e9();let Q=j6();if(a6(`Turno de <b>${$0(Q.name)}</b> — Arrastra para rotar el tablero 3D`),D6(),QZ("auto"),EJ(),Q.isBot)setTimeout(()=>JZ(),n8(800))}var V1={day:{label:"Tarde",dot:"#38bdf8"},sunset:{label:"Atardecer",dot:"#fb923c"},night:{label:"Noche",dot:"#1e3a8a"},galaxy:{label:"Galaxia",dot:"#7c3aed"}};function d1(J){M1=J,Z0.setTheme(J);let Q=V1[J]||V1.day,$=document.getElementById("theme-btn-label"),Z=document.getElementById("theme-dot");if($)$.textContent=Q.label;if(Z)Z.style.background=Q.dot;["day","sunset","night","galaxy"].forEach((K)=>{let X=K===J,U=document.getElementById(`th-${K}`);if(U)U.classList.toggle("active",X);let Y=document.getElementById(`setup-th-${K}`);if(Y)Y.classList.toggle("active",X)}),c5()}function c5(){let J=document.getElementById("theme-popover"),Q=document.getElementById("menu-popover");if(J)J.classList.add("hidden");if(Q)Q.classList.add("hidden")}function SD(){let J=document.getElementById("theme-popover"),Q=document.getElementById("menu-popover");if(Q)Q.classList.add("hidden");if(J)J.classList.toggle("hidden")}function jD(){let J=document.getElementById("menu-popover"),Q=document.getElementById("theme-popover");if(Q)Q.classList.add("hidden");if(J)J.classList.toggle("hidden");e9()}var D1={auto:"Auto",overview:"Tablero",street:"Calle"},j5=["auto","overview","street"];function QZ(J){d$=D1[J]?J:"auto";let Q=T?j6().pos:0;if(Z0)Z0.setCameraPreset(d$,Q);let $=document.getElementById("cam-btn-label");if($)$.textContent=D1[d$]}function vD(){let J=(j5.indexOf(d$)+1)%j5.length;QZ(j5[J])}function l1(J){let Q=J!=="log",$=document.getElementById("ov-pane-players"),Z=document.getElementById("ov-pane-log"),K=document.getElementById("ov-tab-players"),X=document.getElementById("ov-tab-log");if($)$.classList.toggle("hidden",!Q);if(Z)Z.classList.toggle("hidden",Q);if(K)K.classList.toggle("active",Q);if(X)X.classList.toggle("active",!Q)}function c1(J){if(m$=typeof J==="boolean"?J:!m$,m$)l1("players");document.getElementById("mobile-drawer").classList.toggle("hidden",!m$)}function fD(){T5=!T5,document.getElementById("history-drawer").classList.toggle("hidden",!T5)}var n1="monopoly_dh_quality_v1",v5=["eco","normal","high"],yD={eco:"Eco",normal:"Normal",high:"Alto"};function e9(){let J=document.getElementById("menu-quality-badge");if(J&&Z0){let U=Z0.quality||"normal";J.textContent=yD[U]||"Normal",J.classList.toggle("on",U!=="high")}let Q=document.getElementById("menu-sound-ico"),$=document.getElementById("menu-sound-badge");if(Q)Q.innerHTML=A7?k6.soundOn:k6.soundOff;if($)$.textContent=A7?"ON":"OFF",$.classList.toggle("on",A7);let Z=document.getElementById("menu-music-badge");if(Z)Z.textContent=c8?"ON":"OFF",Z.classList.toggle("on",c8);let K=!!(T&&T.options&&T.options.fastBots),X=document.getElementById("menu-fastbots-badge");if(X)X.textContent=K?"x2":"x1",X.classList.toggle("on",K)}function hD(){if(!Z0)return;let J=(v5.indexOf(Z0.quality)+1)%v5.length,Q=v5[J];Z0.setQuality(Q);try{localStorage.setItem(n1,Q)}catch($){}e9()}function bD(){if(c8=!c8,T&&T.options)T.options.music=c8;if(c8)y5();else i$();e9()}function xD(){if(!T||!T.options)return;T.options.fastBots=!T.options.fastBots,e9(),EJ()}document.addEventListener("click",(J)=>{if(!J.target.closest(".mp-theme-wrap"))c5()});window.app={roll:C1,endTurn:e$,payJailFine:ND,useJailCard:FD,retryPayDebt:YD,bankruptcy:qD,openProps:h1,renderProps:b1,openTrade:x1,closeTrade:wD,tradeSelectPartner:(J)=>{g1(J),R9()},tradeSetMoney:(J,Q)=>{if(!B0)return;let $=J==="off"?l5():T.players[B0.partnerId],Z=Math.max(0,Math.min($.money,Math.round(Q||0)));if(J==="off")B0.offMoney=Z;else B0.reqMoney=Z;B0.error="",R9()},tradeAddMoney:(J,Q)=>{if(!B0)return;let $=J==="off"?B0.offMoney:B0.reqMoney;window.app.tradeSetMoney(J,$+Q)},tradeToggleProp:(J,Q)=>{if(!B0)return;let $=J==="off"?B0.offProps:B0.reqProps;if($.has(Q))$.delete(Q);else $.add(Q);B0.error="",R9()},tradeToggleJail:(J)=>{if(!B0)return;if(J==="off")B0.offJail=!B0.offJail;else B0.reqJail=!B0.reqJail;B0.error="",R9()},tradeBack:()=>{if(B0)B0.confirmMode=!1,R9()},proposeTrade:ID,commitTrade:m1,auctionBid:j1,auctionFold:VD,auctionSelectHuman:(J)=>{if(a0)a0.selectedHumanId=J,DQ()},acceptBotOffer:kD,declineBotOffer:ED,counterBotOffer:zD,inspect:y1,buildHouse:BD,sellHouse:MD,mortgage:PD,unmortgage:CD,openSetup:()=>{I7(),document.getElementById("setup-modal").classList.remove("hidden")},setCount:(J)=>{P8.count=J,I7()},setStartMoney:(J)=>{P8.startMoney=J,I7()},setToken:(J,Q)=>{P8.players[J].tokenIdx=Q,I7()},setColor:(J,Q)=>{P8.players[J].colorIdx=Q,I7()},setName:(J,Q)=>{P8.players[J].name=Q},toggleBot:(J)=>{P8.players[J].isBot=!P8.players[J].isBot,I7()},startNewGame:TD,continueSavedGame:AD,setTheme:d1,toggleThemeMenu:SD,toggleMainMenu:jD,closeMenus:c5,setCam:QZ,cycleCam:vD,cycleQuality:hD,toggleDrawer:c1,setOverviewTab:l1,toggleHistory:fD,toggleMusic:bD,toggleFastBots:xD,toggleSound:()=>{A7=!A7,e9()}};var s1=null;try{s1=localStorage.getItem(n1)}catch(J){}Z0=new _5(document.getElementById("canvas-root"),(J)=>y1(J),s1);e9();I7();
