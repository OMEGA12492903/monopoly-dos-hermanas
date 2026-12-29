var sW="188",V6={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},M6={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iW=0,a$=1,oW=2;var NJ=1,MQ=2,A7=3,P7=0,n8=1,J9=2,g6=0,GJ=1,p6=2,r$=3,t$=4,aW=5;var C7=100,rW=101,tW=102,eW=103,JX=104,QX=200,$X=201,KX=202,ZX=203,WX=204,XX=205,YX=206,UX=207,HX=208,NX=209,GX=210,qX=211,FX=212,DX=213,EX=214,OX=0,kX=1,RX=2,e$=3,VX=4,MX=5,LX=6,zX=7,BX=0,AX=1,PX=2,d9=0,JK=1,QK=2,$K=3,qJ=4,KK=5,ZK=6,WK=7;var m6=301,L6=302,FJ=303,DJ=304,EJ=1000,LQ=1001,CX=1002,E9=1003,zQ=1004;var XK=1005;var V9=1006,IX=1007;var I7=1008;var S9=1009,_X=1010,wX=1011,OJ=1012,YK=1013,z6=1014,l9=1015,c9=1016,UK=1017,HK=1018,u6=1020,TX=35902,SX=35899,jX=1021,fX=1022,X6=1023,d6=1026,Y6=1027,yX=1028,NK=1029,l6=1030,GK=1031;var qK=1033,BQ=33776,AQ=33777,PQ=33778,CQ=33779,FK=35840,DK=35841,EK=35842,OK=35843,kK=36196,RK=37492,VK=37496,MK=37488,LK=37489,IQ=37490,zK=37491,BK=37808,AK=37809,PK=37810,CK=37811,IK=37812,_K=37813,wK=37814,TK=37815,SK=37816,jK=37817,fK=37818,yK=37819,vK=37820,bK=37821,hK=36492,xK=36494,gK=36495,pK=36283,mK=36284,_Q=36285,uK=36286;var dK=0,vX=1,c6="",_7="srgb",lK="srgb-linear",cK="linear",z8="srgb";var bX=512,hX=513,xX=514,nK=515,gX=516,pX=517,sK=518,iK=519;var oK="300 es",aK=2000;function zY(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var BY={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")BY.Float16Array=Float16Array;function AY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function ZJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function mX(){let J=ZJ("canvas");return J.style.display="block",J}var WW={},M7=null;function WJ(...J){let Q="THREE."+J.shift();if(M7)M7("log",Q,...J);else console.log(Q,...J)}function uX(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function d0(...J){J=uX(J);let Q="THREE."+J.shift();if(M7)M7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function p0(...J){J=uX(J);let Q="THREE."+J.shift();if(M7)M7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function u9(...J){let Q=J.join(" ");if(Q in WW)return;WW[Q]=!0,d0(...J)}function dX(J,Q,$){return new Promise(function(K,Z){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:K()}}setTimeout(W,$)})}var lX={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class n9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,W=K.length;Z<W;Z++)K[Z].call(this,J);J.target=null}}}var t8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],XW=1234567,JJ=Math.PI/180,L7=180/Math.PI;function U6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(t8[J&255]+t8[J>>8&255]+t8[J>>16&255]+t8[J>>24&255]+"-"+t8[Q&255]+t8[Q>>8&255]+"-"+t8[Q>>16&15|64]+t8[Q>>24&255]+"-"+t8[$&63|128]+t8[$>>8&255]+"-"+t8[$>>16&255]+t8[$>>24&255]+t8[K&255]+t8[K>>8&255]+t8[K>>16&255]+t8[K>>24&255]).toLowerCase()}function r0(J,Q,$){return Math.max(Q,Math.min($,J))}function rK(J,Q){return(J%Q+Q)%Q}function PY(J,Q,$,K,Z){return K+(J-Q)*(Z-K)/($-Q)}function CY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function QJ(J,Q,$){return(1-$)*J+$*Q}function IY(J,Q,$,K){return QJ(J,Q,1-Math.exp(-$*K))}function _Y(J,Q=1){return Q-Math.abs(rK(J,Q*2)-Q)}function wY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function TY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function SY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function jY(J,Q){return J+Math.random()*(Q-J)}function fY(J){return J*(0.5-Math.random())}function yY(J){if(J!==void 0)XW=J;let Q=XW+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function vY(J){return J*JJ}function bY(J){return J*L7}function hY(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function xY(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function kJ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function gY(J,Q,$,K,Z){let{cos:W,sin:X}=Math,Y=W($/2),U=X($/2),H=W((Q+K)/2),N=X((Q+K)/2),q=W((Q-K)/2),G=X((Q-K)/2),E=W((K-Q)/2),k=X((K-Q)/2);switch(Z){case"XYX":J.set(Y*N,U*q,U*G,Y*H);break;case"YZY":J.set(U*G,Y*N,U*q,Y*H);break;case"ZXZ":J.set(U*q,U*G,Y*N,Y*H);break;case"XZX":J.set(Y*N,U*k,U*E,Y*H);break;case"YXY":J.set(U*E,Y*N,U*k,Y*H);break;case"ZYZ":J.set(U*k,U*E,Y*N,Y*H);break;default:d0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function wQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=wQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function eK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=wQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var B6={DEG2RAD:JJ,RAD2DEG:L7,generateUUID:U6,clamp:r0,euclideanModulo:rK,mapLinear:PY,inverseLerp:CY,lerp:QJ,damp:IY,pingpong:_Y,smoothstep:wY,smootherstep:TY,randInt:SY,randFloat:jY,randFloatSpread:fY,seededRandom:yY,degToRad:vY,radToDeg:bY,isPowerOfTwo:hY,ceilPowerOfTwo:xY,floorPowerOfTwo:kJ,setQuaternionFromProperEuler:gY,normalize:eK,denormalize:tK};class o{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(r0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(r0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,W=this.y-J.y;return this.x=Z*$-W*K+J.x,this.y=Z*K+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class M9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,W,X){let Y=$[K+0],U=$[K+1],H=$[K+2],N=$[K+3],q=Z[W+0],G=Z[W+1],E=Z[W+2],k=Z[W+3];if(N!==k||Y!==q||U!==G||H!==E){let z=Y*q+U*G+H*E+N*k;if(z<0)q=-q,G=-G,E=-E,k=-k,z=-z;let O=1-X;if(z<0.9995){let D=Math.acos(z),P=Math.sin(D);O=Math.sin(O*D)/P,X=Math.sin(X*D)/P,Y=Y*O+q*X,U=U*O+G*X,H=H*O+E*X,N=N*O+k*X}else{Y=Y*O+q*X,U=U*O+G*X,H=H*O+E*X,N=N*O+k*X;let D=1/Math.sqrt(Y*Y+U*U+H*H+N*N);Y*=D,U*=D,H*=D,N*=D}}J[Q]=Y,J[Q+1]=U,J[Q+2]=H,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,K,Z,W){let X=$[K],Y=$[K+1],U=$[K+2],H=$[K+3],N=Z[W],q=Z[W+1],G=Z[W+2],E=Z[W+3];return J[Q]=X*E+H*N+Y*G-U*q,J[Q+1]=Y*E+H*q+U*N-X*G,J[Q+2]=U*E+H*G+X*q-Y*N,J[Q+3]=H*E-X*N-Y*q-U*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:W}=J,X=Math.cos,Y=Math.sin,U=X($/2),H=X(K/2),N=X(Z/2),q=Y($/2),G=Y(K/2),E=Y(Z/2);switch(W){case"XYZ":this._x=q*H*N+U*G*E,this._y=U*G*N-q*H*E,this._z=U*H*E+q*G*N,this._w=U*H*N-q*G*E;break;case"YXZ":this._x=q*H*N+U*G*E,this._y=U*G*N-q*H*E,this._z=U*H*E-q*G*N,this._w=U*H*N+q*G*E;break;case"ZXY":this._x=q*H*N-U*G*E,this._y=U*G*N+q*H*E,this._z=U*H*E+q*G*N,this._w=U*H*N-q*G*E;break;case"ZYX":this._x=q*H*N-U*G*E,this._y=U*G*N+q*H*E,this._z=U*H*E-q*G*N,this._w=U*H*N+q*G*E;break;case"YZX":this._x=q*H*N+U*G*E,this._y=U*G*N+q*H*E,this._z=U*H*E-q*G*N,this._w=U*H*N-q*G*E;break;case"XZY":this._x=q*H*N-U*G*E,this._y=U*G*N-q*H*E,this._z=U*H*E+q*G*N,this._w=U*H*N+q*G*E;break;default:d0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],W=Q[1],X=Q[5],Y=Q[9],U=Q[2],H=Q[6],N=Q[10],q=$+X+N;if(q>0){let G=0.5/Math.sqrt(q+1);this._w=0.25/G,this._x=(H-Y)*G,this._y=(Z-U)*G,this._z=(W-K)*G}else if($>X&&$>N){let G=2*Math.sqrt(1+$-X-N);this._w=(H-Y)/G,this._x=0.25*G,this._y=(K+W)/G,this._z=(Z+U)/G}else if(X>N){let G=2*Math.sqrt(1+X-$-N);this._w=(Z-U)/G,this._x=(K+W)/G,this._y=0.25*G,this._z=(Y+H)/G}else{let G=2*Math.sqrt(1+N-$-X);this._w=(W-K)/G,this._x=(Z+U)/G,this._y=(Y+H)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(r0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:W}=J,X=Q._x,Y=Q._y,U=Q._z,H=Q._w;return this._x=$*H+W*X+K*U-Z*Y,this._y=K*H+W*Y+Z*X-$*U,this._z=Z*H+W*U+$*Y-K*X,this._w=W*H-$*X-K*Y-Z*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:W}=J,X=this.dot(J);if(X<0)$=-$,K=-K,Z=-Z,W=-W,X=-X;let Y=1-Q;if(X<0.9995){let U=Math.acos(X),H=Math.sin(U);Y=Math.sin(Y*U)/H,Q=Math.sin(Q*U)/H,this._x=this._x*Y+$*Q,this._y=this._y*Y+K*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+W*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+K*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(YW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(YW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,W=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*W,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*W,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,W=J.y,X=J.z,Y=J.w,U=2*(W*K-X*$),H=2*(X*Q-Z*K),N=2*(Z*$-W*Q);return this.x=Q+Y*U+W*N-X*H,this.y=$+Y*H+X*U-Z*N,this.z=K+Y*N+Z*H-W*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this.z=r0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this.z=r0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(r0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,W=Q.x,X=Q.y,Y=Q.z;return this.x=K*Y-Z*X,this.y=Z*W-$*Y,this.z=$*X-K*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return V$.copy(this).projectOnVector(J),this.sub(V$)}reflect(J){return this.sub(V$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(r0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var V$=new w,YW=new M9;class o0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,W,X,Y,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,W,X,Y,U)}set(J,Q,$,K,Z,W,X,Y,U){let H=this.elements;return H[0]=J,H[1]=K,H[2]=X,H[3]=Q,H[4]=Z,H[5]=Y,H[6]=$,H[7]=W,H[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,W=$[0],X=$[3],Y=$[6],U=$[1],H=$[4],N=$[7],q=$[2],G=$[5],E=$[8],k=K[0],z=K[3],O=K[6],D=K[1],P=K[4],B=K[7],A=K[2],_=K[5],V=K[8];return Z[0]=W*k+X*D+Y*A,Z[3]=W*z+X*P+Y*_,Z[6]=W*O+X*B+Y*V,Z[1]=U*k+H*D+N*A,Z[4]=U*z+H*P+N*_,Z[7]=U*O+H*B+N*V,Z[2]=q*k+G*D+E*A,Z[5]=q*z+G*P+E*_,Z[8]=q*O+G*B+E*V,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],H=J[8];return Q*W*H-Q*X*U-$*Z*H+$*X*Y+K*Z*U-K*W*Y}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],H=J[8],N=H*W-X*U,q=X*Y-H*Z,G=U*Z-W*Y,E=Q*N+$*q+K*G;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let k=1/E;return J[0]=N*k,J[1]=(K*U-H*$)*k,J[2]=(X*$-K*W)*k,J[3]=q*k,J[4]=(H*Q-K*Y)*k,J[5]=(K*Z-X*Q)*k,J[6]=G*k,J[7]=($*Y-U*Q)*k,J[8]=(W*Q-$*Z)*k,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,W,X){let Y=Math.cos(Z),U=Math.sin(Z);return this.set($*Y,$*U,-$*(Y*W+U*X)+W+J,-K*U,K*Y,-K*(-U*W+Y*X)+X+Q,0,0,1),this}scale(J,Q){return u9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(M$.makeScale(J,Q)),this}rotate(J){return u9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(M$.makeRotation(-J)),this}translate(J,Q){return u9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(M$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var M$=new o0,UW=new o0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),HW=new o0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function pY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,W,X){if(this.enabled===!1||W===X||!W||!X)return Z;if(this.spaces[W].transfer==="srgb")Z.r=W6(Z.r),Z.g=W6(Z.g),Z.b=W6(Z.b);if(this.spaces[W].primaries!==this.spaces[X].primaries)Z.applyMatrix3(this.spaces[W].toXYZ),Z.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")Z.r=V7(Z.r),Z.g=V7(Z.g),Z.b=V7(Z.b);return Z},workingToColorSpace:function(Z,W){return this.convert(Z,this.workingColorSpace,W)},colorSpaceToWorking:function(Z,W){return this.convert(Z,W,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,W=this.workingColorSpace){return Z.fromArray(this.spaces[W].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,W,X){return Z.copy(this.spaces[X].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:UW,fromXYZ:HW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:UW,fromXYZ:HW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var X8=pY();function W6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function V7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var Q7;class JZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(Q7===void 0)Q7=ZJ("canvas");Q7.width=J.width,Q7.height=J.height;let K=Q7.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=Q7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=ZJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let W=0;W<Z.length;W++)Z[W]=W6(Z[W]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(W6(Q[$]/255)*255);else Q[$]=W6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return d0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var mY=0;class RJ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mY++}),this.uuid=U6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let W=0,X=K.length;W<X;W++)if(K[W].isDataTexture)Z.push(L$(K[W].image));else Z.push(L$(K[W]))}else Z=L$(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function L$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return JZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return d0("Texture: Unable to serialize Texture."),{}}var uY=0,z$=new w;class i8 extends n9{constructor(J=i8.DEFAULT_IMAGE,Q=i8.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,W=1008,X=1023,Y=1009,U=i8.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:uY++}),this.uuid=U6(),this.name="",this.source=new RJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=W,this.anisotropy=U,this.format=X,this.internalFormat=null,this.type=Y,this.offset=new o(0,0),this.repeat=new o(1,1),this.center=new o(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new o0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(z$).x}get height(){return this.source.getSize(z$).y}get depth(){return this.source.getSize(z$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){d0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){d0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}i8.DEFAULT_IMAGE=null;i8.DEFAULT_MAPPING=300;i8.DEFAULT_ANISOTROPY=1;class C8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*K+W[12]*Z,this.y=W[1]*Q+W[5]*$+W[9]*K+W[13]*Z,this.z=W[2]*Q+W[6]*$+W[10]*K+W[14]*Z,this.w=W[3]*Q+W[7]*$+W[11]*K+W[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=r0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,W=0.01,X=0.1,Y=J.elements,U=Y[0],H=Y[4],N=Y[8],q=Y[1],G=Y[5],E=Y[9],k=Y[2],z=Y[6],O=Y[10];if(Math.abs(H-q)<0.01&&Math.abs(N-k)<0.01&&Math.abs(E-z)<0.01){if(Math.abs(H+q)<0.1&&Math.abs(N+k)<0.1&&Math.abs(E+z)<0.1&&Math.abs(U+G+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let P=(U+1)/2,B=(G+1)/2,A=(O+1)/2,_=(H+q)/4,V=(N+k)/4,F=(E+z)/4;if(P>B&&P>A)if(P<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(P),K=_/$,Z=V/$;else if(B>A)if(B<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(B),$=_/K,Z=F/K;else if(A<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(A),$=V/Z,K=F/Z;return this.set($,K,Z,Q),this}let D=Math.sqrt((z-E)*(z-E)+(N-k)*(N-k)+(q-H)*(q-H));if(Math.abs(D)<0.001)D=1;return this.x=(z-E)/D,this.y=(N-k)/D,this.z=(q-H)/D,this.w=Math.acos((U+G+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this.z=r0(this.z,J.z,Q.z),this.w=r0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this.z=r0(this.z,J,Q),this.w=r0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(r0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QZ extends n9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new C8(0,0,J,Q),this.scissorTest=!1,this.viewport=new C8(0,0,J,Q),this.textures=[];let K=$.count;for(let Z=0;Z<K;Z++)this.textures[Z]=new i8({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,W=this.textures.length;Z<W;Z++){let X=this.textures[Z],Y=X.images?X.images[0]:X.image;if(Y.width=J,Y.height=Q,Y.depth=$,X.isData3DTexture!==!0)X.isArrayTexture=Y.depth>1}let K=this._depthTexture;if(this.textures.length===0&&K!==null&&K.renderTarget===this)K.image.width=J,K.image.height=Q,K.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new RJ(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class L9 extends QZ{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class TQ extends i8{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class $Z extends i8{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class O8{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,W,X,Y,U,H,N,q,G,E,k,z){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,W,X,Y,U,H,N,q,G,E,k,z)}set(J,Q,$,K,Z,W,X,Y,U,H,N,q,G,E,k,z){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=K,O[1]=Z,O[5]=W,O[9]=X,O[13]=Y,O[2]=U,O[6]=H,O[10]=N,O[14]=q,O[3]=G,O[7]=E,O[11]=k,O[15]=z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new O8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/$7.setFromMatrixColumn(J,0).length(),Z=1/$7.setFromMatrixColumn(J,1).length(),W=1/$7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,W=Math.cos($),X=Math.sin($),Y=Math.cos(K),U=Math.sin(K),H=Math.cos(Z),N=Math.sin(Z);if(J.order==="XYZ"){let q=W*H,G=W*N,E=X*H,k=X*N;Q[0]=Y*H,Q[4]=-Y*N,Q[8]=U,Q[1]=G+E*U,Q[5]=q-k*U,Q[9]=-X*Y,Q[2]=k-q*U,Q[6]=E+G*U,Q[10]=W*Y}else if(J.order==="YXZ"){let q=Y*H,G=Y*N,E=U*H,k=U*N;Q[0]=q+k*X,Q[4]=E*X-G,Q[8]=W*U,Q[1]=W*N,Q[5]=W*H,Q[9]=-X,Q[2]=G*X-E,Q[6]=k+q*X,Q[10]=W*Y}else if(J.order==="ZXY"){let q=Y*H,G=Y*N,E=U*H,k=U*N;Q[0]=q-k*X,Q[4]=-W*N,Q[8]=E+G*X,Q[1]=G+E*X,Q[5]=W*H,Q[9]=k-q*X,Q[2]=-W*U,Q[6]=X,Q[10]=W*Y}else if(J.order==="ZYX"){let q=W*H,G=W*N,E=X*H,k=X*N;Q[0]=Y*H,Q[4]=E*U-G,Q[8]=q*U+k,Q[1]=Y*N,Q[5]=k*U+q,Q[9]=G*U-E,Q[2]=-U,Q[6]=X*Y,Q[10]=W*Y}else if(J.order==="YZX"){let q=W*Y,G=W*U,E=X*Y,k=X*U;Q[0]=Y*H,Q[4]=k-q*N,Q[8]=E*N+G,Q[1]=N,Q[5]=W*H,Q[9]=-X*H,Q[2]=-U*H,Q[6]=G*N+E,Q[10]=q-k*N}else if(J.order==="XZY"){let q=W*Y,G=W*U,E=X*Y,k=X*U;Q[0]=Y*H,Q[4]=-N,Q[8]=U*H,Q[1]=q*N+k,Q[5]=W*H,Q[9]=G*N-E,Q[2]=E*N-G,Q[6]=X*H,Q[10]=k*N+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(dY,J,lY)}lookAt(J,Q,$){let K=this.elements;if(F9.subVectors(J,Q),F9.lengthSq()===0)F9.z=1;if(F9.normalize(),E6.crossVectors($,F9),E6.lengthSq()===0){if(Math.abs($.z)===1)F9.x+=0.0001;else F9.z+=0.0001;F9.normalize(),E6.crossVectors($,F9)}return E6.normalize(),pJ.crossVectors(F9,E6),K[0]=E6.x,K[4]=pJ.x,K[8]=F9.x,K[1]=E6.y,K[5]=pJ.y,K[9]=F9.y,K[2]=E6.z,K[6]=pJ.z,K[10]=F9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,W=$[0],X=$[4],Y=$[8],U=$[12],H=$[1],N=$[5],q=$[9],G=$[13],E=$[2],k=$[6],z=$[10],O=$[14],D=$[3],P=$[7],B=$[11],A=$[15],_=K[0],V=K[4],F=K[8],R=K[12],I=K[1],j=K[5],T=K[9],y=K[13],h=K[2],f=K[6],g=K[10],n=K[14],x=K[3],s=K[7],l=K[11],a=K[15];return Z[0]=W*_+X*I+Y*h+U*x,Z[4]=W*V+X*j+Y*f+U*s,Z[8]=W*F+X*T+Y*g+U*l,Z[12]=W*R+X*y+Y*n+U*a,Z[1]=H*_+N*I+q*h+G*x,Z[5]=H*V+N*j+q*f+G*s,Z[9]=H*F+N*T+q*g+G*l,Z[13]=H*R+N*y+q*n+G*a,Z[2]=E*_+k*I+z*h+O*x,Z[6]=E*V+k*j+z*f+O*s,Z[10]=E*F+k*T+z*g+O*l,Z[14]=E*R+k*y+z*n+O*a,Z[3]=D*_+P*I+B*h+A*x,Z[7]=D*V+P*j+B*f+A*s,Z[11]=D*F+P*T+B*g+A*l,Z[15]=D*R+P*y+B*n+A*a,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],W=J[1],X=J[5],Y=J[9],U=J[13],H=J[2],N=J[6],q=J[10],G=J[14],E=J[3],k=J[7],z=J[11],O=J[15],D=Y*G-U*q,P=X*G-U*N,B=X*q-Y*N,A=W*G-U*H,_=W*q-Y*H,V=W*N-X*H;return Q*(k*D-z*P+O*B)-$*(E*D-z*A+O*_)+K*(E*P-k*A+O*V)-Z*(E*B-k*_+z*V)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],W=J[5],X=J[9],Y=J[2],U=J[6],H=J[10];return Q*(W*H-X*U)-$*(Z*H-X*Y)+K*(Z*U-W*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],H=J[8],N=J[9],q=J[10],G=J[11],E=J[12],k=J[13],z=J[14],O=J[15],D=Q*X-$*W,P=Q*Y-K*W,B=Q*U-Z*W,A=$*Y-K*X,_=$*U-Z*X,V=K*U-Z*Y,F=H*k-N*E,R=H*z-q*E,I=H*O-G*E,j=N*z-q*k,T=N*O-G*k,y=q*O-G*z,h=D*y-P*T+B*j+A*I-_*R+V*F;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let f=1/h;return J[0]=(X*y-Y*T+U*j)*f,J[1]=(K*T-$*y-Z*j)*f,J[2]=(k*V-z*_+O*A)*f,J[3]=(q*_-N*V-G*A)*f,J[4]=(Y*I-W*y-U*R)*f,J[5]=(Q*y-K*I+Z*R)*f,J[6]=(z*B-E*V-O*P)*f,J[7]=(H*V-q*B+G*P)*f,J[8]=(W*T-X*I+U*F)*f,J[9]=($*I-Q*T-Z*F)*f,J[10]=(E*_-k*B+O*D)*f,J[11]=(N*B-H*_-G*D)*f,J[12]=(X*R-W*j-Y*F)*f,J[13]=(Q*j-$*R+K*F)*f,J[14]=(k*P-E*A-z*D)*f,J[15]=(H*A-N*P+q*D)*f,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,W=J.x,X=J.y,Y=J.z,U=Z*W,H=Z*X;return this.set(U*W+$,U*X-K*Y,U*Y+K*X,0,U*X+K*Y,H*X+$,H*Y-K*W,0,U*Y-K*X,H*Y+K*W,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,W){return this.set(1,$,Z,0,J,1,W,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,W=Q._y,X=Q._z,Y=Q._w,U=Z+Z,H=W+W,N=X+X,q=Z*U,G=Z*H,E=Z*N,k=W*H,z=W*N,O=X*N,D=Y*U,P=Y*H,B=Y*N,A=$.x,_=$.y,V=$.z;return K[0]=(1-(k+O))*A,K[1]=(G+B)*A,K[2]=(E-P)*A,K[3]=0,K[4]=(G-B)*_,K[5]=(1-(q+O))*_,K[6]=(z+D)*_,K[7]=0,K[8]=(E+P)*V,K[9]=(z-D)*V,K[10]=(1-(q+k))*V,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let W=$7.set(K[0],K[1],K[2]).length(),X=$7.set(K[4],K[5],K[6]).length(),Y=$7.set(K[8],K[9],K[10]).length();if(Z<0)W=-W;I9.copy(this);let U=1/W,H=1/X,N=1/Y;return I9.elements[0]*=U,I9.elements[1]*=U,I9.elements[2]*=U,I9.elements[4]*=H,I9.elements[5]*=H,I9.elements[6]*=H,I9.elements[8]*=N,I9.elements[9]*=N,I9.elements[10]*=N,Q.setFromRotationMatrix(I9),$.x=W,$.y=X,$.z=Y,this}makePerspective(J,Q,$,K,Z,W,X=2000,Y=!1){let U=this.elements,H=2*Z/(Q-J),N=2*Z/($-K),q=(Q+J)/(Q-J),G=($+K)/($-K),E,k;if(Y)E=Z/(W-Z),k=W*Z/(W-Z);else if(X===2000)E=-(W+Z)/(W-Z),k=-2*W*Z/(W-Z);else if(X===2001)E=-W/(W-Z),k=-W*Z/(W-Z);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return U[0]=H,U[4]=0,U[8]=q,U[12]=0,U[1]=0,U[5]=N,U[9]=G,U[13]=0,U[2]=0,U[6]=0,U[10]=E,U[14]=k,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,K,Z,W,X=2000,Y=!1){let U=this.elements,H=2/(Q-J),N=2/($-K),q=-(Q+J)/(Q-J),G=-($+K)/($-K),E,k;if(Y)E=1/(W-Z),k=W/(W-Z);else if(X===2000)E=-2/(W-Z),k=-(W+Z)/(W-Z);else if(X===2001)E=-1/(W-Z),k=-Z/(W-Z);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return U[0]=H,U[4]=0,U[8]=0,U[12]=q,U[1]=0,U[5]=N,U[9]=0,U[13]=G,U[2]=0,U[6]=0,U[10]=E,U[14]=k,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var $7=new w,I9=new O8,dY=new w(0,0,0),lY=new w(1,1,1),E6=new w,pJ=new w,F9=new w,NW=new O8,GW=new M9;class l8{constructor(J=0,Q=0,$=0,K=l8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],W=K[4],X=K[8],Y=K[1],U=K[5],H=K[9],N=K[2],q=K[6],G=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(r0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-H,G),this._z=Math.atan2(-W,Z);else this._x=Math.atan2(q,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-r0(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(X,G),this._z=Math.atan2(Y,U);else this._y=Math.atan2(-N,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(r0(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-N,G),this._z=Math.atan2(-W,U);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-r0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(q,G),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-W,U);break;case"YZX":if(this._z=Math.asin(r0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-H,U),this._y=Math.atan2(-N,Z);else this._x=0,this._y=Math.atan2(X,G);break;case"XZY":if(this._z=Math.asin(-r0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(q,U),this._y=Math.atan2(X,Z);else this._x=Math.atan2(-H,G),this._y=0;break;default:d0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return NW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(NW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return GW.setFromEuler(this),this.setFromQuaternion(GW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}l8.DEFAULT_ORDER="XYZ";class VJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var cY=0,qW=new w,K7=new M9,J6=new O8,mJ=new w,l7=new w,nY=new w,sY=new M9,FW=new w(1,0,0),DW=new w(0,1,0),EW=new w(0,0,1),OW={type:"added"},iY={type:"removed"},Z7={type:"childadded",child:null},B$={type:"childremoved",child:null},A$=!0,P$=!0;class c8 extends n9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:cY++}),this.uuid=U6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c8.DEFAULT_UP.clone();let J=new w,Q=new l8,$=new M9,K=new w(1,1,1);function Z(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new O8},normalMatrix:{value:new o0}}),this.matrix=new O8,this.matrixWorld=new O8,this.matrixAutoUpdate=A$,this.matrixWorldAutoUpdate=P$,this.matrixWorldNeedsUpdate=!1,this.layers=new VJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return K7.setFromAxisAngle(J,Q),this.quaternion.multiply(K7),this}rotateOnWorldAxis(J,Q){return K7.setFromAxisAngle(J,Q),this.quaternion.premultiply(K7),this}rotateX(J){return this.rotateOnAxis(FW,J)}rotateY(J){return this.rotateOnAxis(DW,J)}rotateZ(J){return this.rotateOnAxis(EW,J)}translateOnAxis(J,Q){return qW.copy(J).applyQuaternion(this.quaternion),this.position.add(qW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(FW,J)}translateY(J){return this.translateOnAxis(DW,J)}translateZ(J){return this.translateOnAxis(EW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(J6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)mJ.copy(J);else mJ.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),l7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)J6.lookAt(l7,mJ,this.up);else J6.lookAt(mJ,l7,this.up);if(this.quaternion.setFromRotationMatrix(J6),K)J6.extractRotation(K.matrixWorld),K7.setFromRotationMatrix(J6),this.quaternion.premultiply(K7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return p0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(OW),Z7.child=J,this.dispatchEvent(Z7),Z7.child=null;else p0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(iY),B$.child=J,this.dispatchEvent(B$),B$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),J6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),J6.multiply(J.parent.matrixWorld);return J.applyMatrix4(J6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(OW),Z7.child=J,this.dispatchEvent(Z7),Z7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,W=K.length;Z<W;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(l7,J,nY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(l7,sY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null){if(K.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let W=0,X=Z.length;W<X;W++)Z[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,K.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)K.count=this.count;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)K.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((X)=>({...X})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(X,Y){if(X[Y.uuid]===void 0)X[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let Y=X.shapes;if(Array.isArray(Y))for(let U=0,H=Y.length;U<H;U++){let N=Y[U];Z(J.shapes,N)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let Y=0,U=this.material.length;Y<U;Y++)X.push(Z(J.materials,this.material[Y]));K.material=X}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let X=0;X<this.children.length;X++)K.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let X=0;X<this.animations.length;X++){let Y=this.animations[X];K.animations.push(Z(J.animations,Y))}}if(Q){let X=W(J.geometries),Y=W(J.materials),U=W(J.textures),H=W(J.images),N=W(J.shapes),q=W(J.skeletons),G=W(J.animations),E=W(J.nodes);if(X.length>0)$.geometries=X;if(Y.length>0)$.materials=Y;if(U.length>0)$.textures=U;if(H.length>0)$.images=H;if(N.length>0)$.shapes=N;if(q.length>0)$.skeletons=q;if(G.length>0)$.animations=G;if(E.length>0)$.nodes=E}return $.object=K,$;function W(X){let Y=[];for(let U in X){let H=X[U];delete H.metadata,Y.push(H)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return u9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),A$}static set DEFAULT_MATRIX_AUTO_UPDATE(J){u9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),A$=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return u9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),P$}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){u9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),P$=J}}c8.DEFAULT_UP=new w(0,1,0);class i0 extends c8{constructor(){super();this.isGroup=!0,this.type="Group"}}var oY={type:"move"};class MJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new i0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new i0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new i0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,W=null,X=this._targetRay,Y=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){W=!0;for(let k of J.hand.values()){let z=Q.getJointPose(k,$),O=this._getHandJoint(U,k);if(z!==null)O.matrix.fromArray(z.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=z.radius;O.visible=z!==null}let H=U.joints["index-finger-tip"],N=U.joints["thumb-tip"],q=H.position.distanceTo(N.position),G=0.02,E=0.005;if(U.inputState.pinching&&q>G+E)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&q<=G-E)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(oY)}}}if(X!==null)X.visible=K!==null;if(Y!==null)Y.visible=Z!==null;if(U!==null)U.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new i0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var cX={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_9={h:0,s:0,l:0},S6={h:0,s:0,l:0};function C$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class n0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,X8.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=X8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,X8.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=X8.workingColorSpace){if(J=rK(J,1),Q=r0(Q,0,1),$=r0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-Z;this.r=C$(W,Z,J+0.3333333333333333),this.g=C$(W,Z,J),this.b=C$(W,Z,J-0.3333333333333333)}return X8.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)d0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,W=K[1],X=K[2];switch(W){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:d0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],W=Z.length;if(W===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(Z,16),Q);else d0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=cX[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else d0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=W6(J.r),this.g=W6(J.g),this.b=W6(J.b),this}copyLinearToSRGB(J){return this.r=V7(J.r),this.g=V7(J.g),this.b=V7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return X8.workingToColorSpace(e8.copy(this),J),Math.round(r0(e8.r*255,0,255))*65536+Math.round(r0(e8.g*255,0,255))*256+Math.round(r0(e8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=X8.workingColorSpace){X8.workingToColorSpace(e8.copy(this),Q);let{r:$,g:K,b:Z}=e8,W=Math.max($,K,Z),X=Math.min($,K,Z),Y,U,H=(X+W)/2;if(X===W)Y=0,U=0;else{let N=W-X;switch(U=H<=0.5?N/(W+X):N/(2-W-X),W){case $:Y=(K-Z)/N+(K<Z?6:0);break;case K:Y=(Z-$)/N+2;break;case Z:Y=($-K)/N+4;break}Y/=6}return J.h=Y,J.s=U,J.l=H,J}getRGB(J,Q=X8.workingColorSpace){return X8.workingToColorSpace(e8.copy(this),Q),J.r=e8.r,J.g=e8.g,J.b=e8.b,J}getStyle(J="srgb"){X8.workingToColorSpace(e8.copy(this),J);let{r:Q,g:$,b:K}=e8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(_9),this.setHSL(_9.h+J,_9.s+Q,_9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(_9),J.getHSL(S6),_9.s===0)_9.h=S6.h;if(S6.s===0)S6.h=_9.h;let $=QJ(_9.h,S6.h,Q),K=QJ(_9.s,S6.s,Q),Z=QJ(_9.l,S6.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var e8=new n0;n0.NAMES=cX;class H6{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new n0(J),this.density=Q}clone(){return new H6(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class w7 extends c8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new l8,this.environmentIntensity=1,this.environmentRotation=new l8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var w9=new w,Q6=new w,I$=new w,$6=new w,W7=new w,X7=new w,kW=new w,_$=new w,w$=new w,T$=new w,S$=new C8,j$=new C8,f$=new C8;class m9{constructor(J=new w,Q=new w,$=new w){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),w9.subVectors(J,Q),K.cross(w9);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){w9.subVectors(K,Q),Q6.subVectors($,Q),I$.subVectors(J,Q);let W=w9.dot(w9),X=w9.dot(Q6),Y=w9.dot(I$),U=Q6.dot(Q6),H=Q6.dot(I$),N=W*U-X*X;if(N===0)return Z.set(0,0,0),null;let q=1/N,G=(U*Y-X*H)*q,E=(W*H-X*Y)*q;return Z.set(1-G-E,E,G)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,$6)===null)return!1;return $6.x>=0&&$6.y>=0&&$6.x+$6.y<=1}static getInterpolation(J,Q,$,K,Z,W,X,Y){if(this.getBarycoord(J,Q,$,K,$6)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,$6.x),Y.addScaledVector(W,$6.y),Y.addScaledVector(X,$6.z),Y}static getInterpolatedAttribute(J,Q,$,K,Z,W){return S$.setScalar(0),j$.setScalar(0),f$.setScalar(0),S$.fromBufferAttribute(J,Q),j$.fromBufferAttribute(J,$),f$.fromBufferAttribute(J,K),W.setScalar(0),W.addScaledVector(S$,Z.x),W.addScaledVector(j$,Z.y),W.addScaledVector(f$,Z.z),W}static isFrontFacing(J,Q,$,K){return w9.subVectors($,Q),Q6.subVectors(J,Q),w9.cross(Q6).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return w9.subVectors(this.c,this.b),Q6.subVectors(this.a,this.b),w9.cross(Q6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return m9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return m9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return m9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return m9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return m9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,W,X;W7.subVectors(K,$),X7.subVectors(Z,$),_$.subVectors(J,$);let Y=W7.dot(_$),U=X7.dot(_$);if(Y<=0&&U<=0)return Q.copy($);w$.subVectors(J,K);let H=W7.dot(w$),N=X7.dot(w$);if(H>=0&&N<=H)return Q.copy(K);let q=Y*N-H*U;if(q<=0&&Y>=0&&H<=0&&Y-H>0)return W=Y/(Y-H),Q.copy($).addScaledVector(W7,W);T$.subVectors(J,Z);let G=W7.dot(T$),E=X7.dot(T$);if(E>=0&&G<=E)return Q.copy(Z);let k=G*U-Y*E;if(k<=0&&U>=0&&E<=0)return X=U/(U-E),Q.copy($).addScaledVector(X7,X);let z=H*E-G*N;if(z<=0&&N-H>=0&&G-E>=0)return kW.subVectors(Z,K),X=(N-H)/(N-H+(G-E)),Q.copy(K).addScaledVector(kW,X);let O=1/(z+k+q);return W=k*O,X=q*O,Q.copy($).addScaledVector(W7,W).addScaledVector(X7,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class N6{constructor(J=new w(1/0,1/0,1/0),Q=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(T9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(T9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=T9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,X=Z.count;W<X;W++){if(J.isMesh===!0)J.getVertexPosition(W,T9);else T9.fromBufferAttribute(Z,W);T9.applyMatrix4(J.matrixWorld),this.expandByPoint(T9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();uJ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();uJ.copy($.boundingBox)}uJ.applyMatrix4(J.matrixWorld),this.union(uJ)}}let K=J.children;for(let Z=0,W=K.length;Z<W;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,T9),T9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(c7),dJ.subVectors(this.max,c7),Y7.subVectors(J.a,c7),U7.subVectors(J.b,c7),H7.subVectors(J.c,c7),!y$(aY,Y7,U7,H7,dJ))return!1;O6.subVectors(U7,Y7),k6.subVectors(H7,U7),j6.subVectors(Y7,H7);let Q=[0,-O6.z,O6.y,0,-k6.z,k6.y,0,-j6.z,j6.y,O6.z,0,-O6.x,k6.z,0,-k6.x,j6.z,0,-j6.x,-O6.y,O6.x,0,-k6.y,k6.x,0,-j6.y,j6.x,0];if(!y$(Q,Y7,U7,H7,dJ))return!1;return lJ.crossVectors(O6,k6),Q=[lJ.x,lJ.y,lJ.z],y$(Q,Y7,U7,H7,dJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,T9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(T9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return K6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),K6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),K6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),K6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),K6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),K6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),K6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),K6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(K6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var K6=[new w,new w,new w,new w,new w,new w,new w,new w],T9=new w,uJ=new N6,Y7=new w,U7=new w,H7=new w,O6=new w,k6=new w,j6=new w,c7=new w,dJ=new w,lJ=new w,f6=new w,aY=[1,0,0,0,1,0,0,0,1];function y$(J,Q,$,K,Z){for(let W=0,X=J.length-3;W<=X;W+=3){f6.fromArray(J,W);let Y=Z.x*Math.abs(f6.x)+Z.y*Math.abs(f6.y)+Z.z*Math.abs(f6.z),U=Q.dot(f6),H=$.dot(f6),N=K.dot(f6);if(Math.max(-Math.max(U,H,N),Math.min(U,H,N))>Y)return!1}return!0}var f8=new w,cJ=new o,rY=0;class H9 extends n9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rY++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?wQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)cJ.fromBufferAttribute(this,Q),cJ.applyMatrix3(J),this.setXY(Q,cJ.x,cJ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyMatrix3(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyMatrix4(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyNormalMatrix(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.transformDirection(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):tK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):eK(J,this.array)}}class SQ extends H9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class jQ extends H9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class H8 extends H9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var tY=new N6,n7=new w,v$=new w;class A6{constructor(J=new w,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else tY.setFromPoints(J).getCenter($);let K=0;for(let Z=0,W=J.length;Z<W;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;n7.subVectors(J,this.center);let Q=n7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(n7,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else v$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(n7.copy(J.center).add(v$)),this.expandByPoint(n7.copy(J.center).sub(v$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var eY=0,k9=new O8,b$=new c8,N7=new w,D9=new N6,s7=new N6,g9=new w,nJ=new w,sJ=new w;class y8 extends n9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eY++}),this.uuid=U6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((zY(J))?jQ:SQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new o0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return k9.makeRotationFromQuaternion(J),this.applyMatrix4(k9),this}rotateX(J){return k9.makeRotationX(J),this.applyMatrix4(k9),this}rotateY(J){return k9.makeRotationY(J),this.applyMatrix4(k9),this}rotateZ(J){return k9.makeRotationZ(J),this.applyMatrix4(k9),this}translate(J,Q,$){return k9.makeTranslation(J,Q,$),this.applyMatrix4(k9),this}scale(J,Q,$){return k9.makeScale(J,Q,$),this.applyMatrix4(k9),this}lookAt(J){return b$.lookAt(J),b$.updateMatrix(),this.applyMatrix4(b$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(N7).negate(),this.translate(N7.x,N7.y,N7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let W=J[K];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new H8($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)d0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new N6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){p0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(D9.setFromBufferAttribute(Z),this.morphTargetsRelative)nJ.addVectors(this.boundingBox.min,D9.min),sJ.addVectors(this.boundingBox.max,D9.max),this.boundingBox.expandByPoint(nJ),this.boundingBox.expandByPoint(sJ);else this.boundingBox.expandByPoint(D9.min),this.boundingBox.expandByPoint(D9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))p0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new A6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){p0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let $=this.boundingSphere.center;if(D9.setFromBufferAttribute(J),Q)for(let Z=0,W=Q.length;Z<W;Z++){let X=Q[Z];if(s7.setFromBufferAttribute(X),this.morphTargetsRelative)nJ.addVectors(D9.min,s7.min),sJ.addVectors(D9.max,s7.max),D9.expandByPoint(nJ),D9.expandByPoint(sJ);else D9.expandByPoint(s7.min),D9.expandByPoint(s7.max)}D9.getCenter($);let K=0;for(let Z=0,W=J.count;Z<W;Z++)g9.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(g9));if(Q)for(let Z=0,W=Q.length;Z<W;Z++){let X=Q[Z],Y=this.morphTargetsRelative;for(let U=0,H=X.count;U<H;U++){if(g9.fromBufferAttribute(X,U),Y)N7.fromBufferAttribute(J,U),g9.add(N7);K=Math.max(K,$.distanceToSquared(g9))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))p0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){p0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new H9(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let X=[],Y=[],U=new Uint8Array($.count);for(let R=0;R<$.count;R++)X[R]=new w,Y[R]=new w;let H=new w,N=new w,q=new w,G=new o,E=new o,k=new o,z=new w,O=new w;function D(R,I,j){U[R]=U[I]=U[j]=1,H.fromBufferAttribute($,R),N.fromBufferAttribute($,I),q.fromBufferAttribute($,j),G.fromBufferAttribute(Z,R),E.fromBufferAttribute(Z,I),k.fromBufferAttribute(Z,j),N.sub(H),q.sub(H),E.sub(G),k.sub(G);let T=1/(E.x*k.y-k.x*E.y);if(!isFinite(T))return;z.copy(N).multiplyScalar(k.y).addScaledVector(q,-E.y).multiplyScalar(T),O.copy(q).multiplyScalar(E.x).addScaledVector(N,-k.x).multiplyScalar(T),X[R].add(z),X[I].add(z),X[j].add(z),Y[R].add(O),Y[I].add(O),Y[j].add(O)}let P=this.groups;if(P.length===0)P=[{start:0,count:J.count}];for(let R=0,I=P.length;R<I;++R){let j=P[R],T=j.start,y=j.count;for(let h=T,f=Math.min(J.count,T+y);h<f;h+=3)D(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let B=new w,A=new w,_=new w,V=new w;function F(R){_.fromBufferAttribute(K,R),V.copy(_);let I=X[R];if(B.copy(I),B.sub(_.multiplyScalar(_.dot(I))).normalize(),B.lengthSq()===0){if(Math.abs(V.x)<0.9)B.set(1,0,0);else B.set(0,1,0);B.crossVectors(V,B).normalize()}A.crossVectors(V,I);let T=A.dot(Y[R])<0?-1:1;W.setXYZW(R,B.x,B.y,B.z,T)}for(let R=0,I=$.count;R<I;++R)if(U[R])F(R);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new H9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let q=0,G=$.count;q<G;q++)$.setXYZ(q,0,0,0);let K=new w,Z=new w,W=new w,X=new w,Y=new w,U=new w,H=new w,N=new w;if(J)for(let q=0,G=J.count;q<G;q+=3){let E=J.getX(q+0),k=J.getX(q+1),z=J.getX(q+2);K.fromBufferAttribute(Q,E),Z.fromBufferAttribute(Q,k),W.fromBufferAttribute(Q,z),H.subVectors(W,Z),N.subVectors(K,Z),H.cross(N),X.fromBufferAttribute($,E),Y.fromBufferAttribute($,k),U.fromBufferAttribute($,z),X.add(H),Y.add(H),U.add(H),$.setXYZ(E,X.x,X.y,X.z),$.setXYZ(k,Y.x,Y.y,Y.z),$.setXYZ(z,U.x,U.y,U.z)}else for(let q=0,G=Q.count;q<G;q+=3)K.fromBufferAttribute(Q,q+0),Z.fromBufferAttribute(Q,q+1),W.fromBufferAttribute(Q,q+2),H.subVectors(W,Z),N.subVectors(K,Z),H.cross(N),$.setXYZ(q+0,H.x,H.y,H.z),$.setXYZ(q+1,H.x,H.y,H.z),$.setXYZ(q+2,H.x,H.y,H.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)g9.fromBufferAttribute(J,Q),g9.normalize(),J.setXYZ(Q,g9.x,g9.y,g9.z)}toNonIndexed(){function J(X,Y){let{array:U,itemSize:H,normalized:N}=X,q=new U.constructor(Y.length*H),G=0,E=0;for(let k=0,z=Y.length;k<z;k++){if(X.isInterleavedBufferAttribute)G=Y[k]*X.data.stride+X.offset;else G=Y[k]*H;for(let O=0;O<H;O++)q[E++]=U[G++]}return new H9(q,H,N)}if(this.index===null)return d0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new y8,$=this.index.array,K=this.attributes;for(let X in K){let Y=K[X],U=J(Y,$);Q.setAttribute(X,U)}let Z=this.morphAttributes;for(let X in Z){let Y=[],U=Z[X];for(let H=0,N=U.length;H<N;H++){let q=U[H],G=J(q,$);Y.push(G)}Q.morphAttributes[X]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let X=0,Y=W.length;X<Y;X++){let U=W[X];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let U in Y)if(Y[U]!==void 0)J[U]=Y[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let U=$[Y];J.data.attributes[Y]=U.toJSON(J.data)}let K={},Z=!1;for(let Y in this.morphAttributes){let U=this.morphAttributes[Y],H=[];for(let N=0,q=U.length;N<q;N++){let G=U[N];H.push(G.toJSON(J.data))}if(H.length>0)K[Y]=H,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let U in K){let H=K[U];this.setAttribute(U,H.clone(Q))}let Z=J.morphAttributes;for(let U in Z){let H=[],N=Z[U];for(let q=0,G=N.length;q<G;q++)H.push(N[q].clone(Q));this.morphAttributes[U]=H}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let U=0,H=W.length;U<H;U++){let N=W[U];this.addGroup(N.start,N.count,N.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class KZ{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=U6()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=RW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor($,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=RW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function RW(J){if(J.buffer._uuid===void 0)J.buffer._uuid=U6();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var X9=new w;class XJ{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K,this._normalizationScale=J!==void 0?wQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)X9.fromBufferAttribute(this,Q),X9.applyMatrix4(J),this.setXYZ(Q,X9.x,X9.y,X9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)X9.fromBufferAttribute(this,Q),X9.applyNormalMatrix(J),this.setXYZ(Q,X9.x,X9.y,X9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)X9.fromBufferAttribute(this,Q),X9.transformDirection(J),this.setXYZ(Q,X9.x,X9.y,X9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){WJ("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new H9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new XJ(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){WJ("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):tK(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):eK(J,this.data.array)}}var h$=new w,JU=new w,QU=new o0;class R9{constructor(J=new w(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=h$.subVectors($,Q).cross(JU.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(h$),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(K,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||QU.getNormalMatrix(J),K=this.coplanarPoint(h$).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var $U=0;class s9 extends n9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:$U++}),this.uuid=U6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new n0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){d0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){d0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let W=[];for(let X in Z){let Y=Z[X];delete Y.metadata,W.push(Y)}return W}if(Q){let Z=K(J.textures),W=K(J.images);if(Z.length>0)$.textures=Z;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new n0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new R9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new o().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new o().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=new Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class LJ extends s9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new n0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var G7,i7=new w,q7=new w,F7=new w,D7=new o,o7=new o,nX=new O8,iJ=new w,a7=new w,oJ=new w,VW=new o,x$=new o,MW=new o;class fQ extends c8{constructor(J=new LJ){super();if(this.isSprite=!0,this.type="Sprite",G7===void 0){G7=new y8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new KZ(Q,5);G7.setIndex([0,1,2,0,2,3]),G7.setAttribute("position",new XJ($,3,0,!1)),G7.setAttribute("uv",new XJ($,2,3,!1))}this.geometry=G7,this.material=J,this.center=new o(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)p0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(q7.setFromMatrixScale(this.matrixWorld),nX.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),F7.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)q7.multiplyScalar(-F7.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let W=this.center;aJ(iJ.set(-0.5,-0.5,0),F7,W,q7,K,Z),aJ(a7.set(0.5,-0.5,0),F7,W,q7,K,Z),aJ(oJ.set(0.5,0.5,0),F7,W,q7,K,Z),VW.set(0,0),x$.set(1,0),MW.set(1,1);let X=J.ray.intersectTriangle(iJ,a7,oJ,!1,i7);if(X===null){if(aJ(a7.set(-0.5,0.5,0),F7,W,q7,K,Z),x$.set(0,1),X=J.ray.intersectTriangle(iJ,oJ,a7,!1,i7),X===null)return}let Y=J.ray.origin.distanceTo(i7);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:i7.clone(),uv:m9.getInterpolation(i7,iJ,a7,oJ,VW,x$,MW,new o),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function aJ(J,Q,$,K,Z,W){if(D7.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)o7.x=W*D7.x-Z*D7.y,o7.y=Z*D7.x+W*D7.y;else o7.copy(D7);J.copy(Q),J.x+=o7.x,J.y+=o7.y,J.applyMatrix4(nX)}var Z6=new w,g$=new w,rJ=new w,tJ=new w;class n6{constructor(J=new w,Q=new w(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,Z6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=Z6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return Z6.copy(this.origin).addScaledVector(this.direction,Q),Z6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){g$.copy(J).add(Q).multiplyScalar(0.5),rJ.copy(Q).sub(J).normalize(),tJ.copy(this.origin).sub(g$);let Z=J.distanceTo(Q)*0.5,W=-this.direction.dot(rJ),X=tJ.dot(this.direction),Y=-tJ.dot(rJ),U=tJ.lengthSq(),H=Math.abs(1-W*W),N,q,G,E;if(H>0)if(N=W*Y-X,q=W*X-Y,E=Z*H,N>=0)if(q>=-E)if(q<=E){let k=1/H;N*=k,q*=k,G=N*(N+W*q+2*X)+q*(W*N+q+2*Y)+U}else q=Z,N=Math.max(0,-(W*q+X)),G=-N*N+q*(q+2*Y)+U;else q=-Z,N=Math.max(0,-(W*q+X)),G=-N*N+q*(q+2*Y)+U;else if(q<=-E)N=Math.max(0,-(-W*Z+X)),q=N>0?-Z:Math.min(Math.max(-Z,-Y),Z),G=-N*N+q*(q+2*Y)+U;else if(q<=E)N=0,q=Math.min(Math.max(-Z,-Y),Z),G=q*(q+2*Y)+U;else N=Math.max(0,-(W*Z+X)),q=N>0?Z:Math.min(Math.max(-Z,-Y),Z),G=-N*N+q*(q+2*Y)+U;else q=W>0?-Z:Z,N=Math.max(0,-(W*q+X)),G=-N*N+q*(q+2*Y)+U;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(K)K.copy(g$).addScaledVector(rJ,q);return G}intersectSphere(J,Q){if(J.radius<0)return null;Z6.subVectors(J.center,this.origin);let $=Z6.dot(this.direction),K=Z6.dot(Z6)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let W=Math.sqrt(Z-K),X=$-W,Y=$+W;if(Y<0)return null;if(X<0)return this.at(Y,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,W,X,Y,U=1/this.direction.x,H=1/this.direction.y,N=1/this.direction.z,q=this.origin;if(U>=0)$=(J.min.x-q.x)*U,K=(J.max.x-q.x)*U;else $=(J.max.x-q.x)*U,K=(J.min.x-q.x)*U;if(H>=0)Z=(J.min.y-q.y)*H,W=(J.max.y-q.y)*H;else Z=(J.max.y-q.y)*H,W=(J.min.y-q.y)*H;if($>W||Z>K)return null;if(Z>$||isNaN($))$=Z;if(W<K||isNaN(K))K=W;if(N>=0)X=(J.min.z-q.z)*N,Y=(J.max.z-q.z)*N;else X=(J.max.z-q.z)*N,Y=(J.min.z-q.z)*N;if($>Y||X>K)return null;if(X>$||$!==$)$=X;if(Y<K||K!==K)K=Y;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,Z6)!==null}intersectTriangle(J,Q,$,K,Z){let W=this.origin,X=this.direction,Y=X.x,U=X.y,H=X.z,N=J.x-W.x,q=J.y-W.y,G=J.z-W.z,E=Q.x-W.x,k=Q.y-W.y,z=Q.z-W.z,O=$.x-W.x,D=$.y-W.y,P=$.z-W.z,B=Math.abs(Y),A=Math.abs(U),_=Math.abs(H),V,F,R,I,j,T,y,h,f,g,n,x;if(B>=A&&B>=_)if(R=Y,T=N,f=E,x=O,Y>=0)V=U,F=H,I=q,j=G,y=k,h=z,g=D,n=P;else V=H,F=U,I=G,j=q,y=z,h=k,g=P,n=D;else if(A>=_)if(R=U,T=q,f=k,x=D,U>=0)V=H,F=Y,I=G,j=N,y=z,h=E,g=P,n=O;else V=Y,F=H,I=N,j=G,y=E,h=z,g=O,n=P;else if(R=H,T=G,f=z,x=P,H>=0)V=Y,F=U,I=N,j=q,y=E,h=k,g=O,n=D;else V=U,F=Y,I=q,j=N,y=k,h=E,g=D,n=O;if(R===0)return null;let s=V/R,l=F/R,a=1/R,I0=I-s*T,z0=j-l*T,e=y-s*f,X0=h-l*f,w0=g-s*x,b0=n-l*x,v0=w0*X0-b0*e,B0=I0*b0-z0*w0,U8=e*z0-X0*I0;if(K){if(v0<0||B0<0||U8<0)return null}else if((v0<0||B0<0||U8<0)&&(v0>0||B0>0||U8>0))return null;let e0=v0+B0+U8;if(e0===0)return null;let u0=a*(v0*T+B0*f+U8*x);if(e0>0?u0<0:u0>0)return null;return this.at(u0/e0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class o8 extends s9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new n0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new l8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var LW=new O8,y6=new n6,eJ=new A6,zW=new w,JQ=new w,QQ=new w,$Q=new w,BW=new w,AW=new w,PW=new w,KQ=new o,ZQ=new o,WQ=new o,p$=new C8,XQ=new C8,CW=new w,YQ=new w;class Z0 extends c8{constructor(J=new y8,Q=new o8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let X=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=Z}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let K=this.geometry,Z=K.attributes[J],W=K.morphAttributes[J],X=K.morphTargetsRelative;$.fromBufferAttribute(Z,Q);let Y=this.morphTargetInfluences;if(W&&Y){XQ.setScalar(0);for(let U=0,H=W.length;U<H;U++){let N=Y[U];if(N===0)continue;if(p$.fromBufferAttribute(W[U],Q),X)XQ.addScaledVector(p$,N);else XQ.addScaledVector(p$.sub($),N)}$.add(XQ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(eJ.copy($.boundingSphere),eJ.applyMatrix4(Z),y6.copy(J.ray).recast(J.near),eJ.containsPoint(y6.origin)===!1){if(y6.intersectSphere(eJ,zW)===null)return;if(y6.origin.distanceToSquared(zW)>(J.far-J.near)**2)return}if(LW.copy(Z).invert(),y6.copy(J.ray).applyMatrix4(LW),$.boundingBox!==null){if(y6.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,y6)}_computeIntersections(J,Q,$){let K,Z=this.geometry,W=this.material,X=Z.index,Y=Z.attributes.position,U=Z.attributes.uv,H=Z.attributes.uv1,N=Z.attributes.normal,q=Z.groups,G=Z.drawRange;if(X!==null)if(Array.isArray(W))for(let E=0,k=q.length;E<k;E++){let z=q[E],O=W[z.materialIndex],D=Math.max(z.start,G.start),P=Math.min(X.count,Math.min(z.start+z.count,G.start+G.count));for(let B=D,A=P;B<A;B+=3){let _=X.getX(B),V=X.getX(B+1),F=X.getX(B+2);if(K=UQ(this,O,J,$,U,H,N,_,V,F),K)K.faceIndex=Math.floor(B/3),K.face.materialIndex=z.materialIndex,Q.push(K)}}else{let E=Math.max(0,G.start),k=Math.min(X.count,G.start+G.count);for(let z=E,O=k;z<O;z+=3){let D=X.getX(z),P=X.getX(z+1),B=X.getX(z+2);if(K=UQ(this,W,J,$,U,H,N,D,P,B),K)K.faceIndex=Math.floor(z/3),Q.push(K)}}else if(Y!==void 0)if(Array.isArray(W))for(let E=0,k=q.length;E<k;E++){let z=q[E],O=W[z.materialIndex],D=Math.max(z.start,G.start),P=Math.min(Y.count,Math.min(z.start+z.count,G.start+G.count));for(let B=D,A=P;B<A;B+=3){let _=B,V=B+1,F=B+2;if(K=UQ(this,O,J,$,U,H,N,_,V,F),K)K.faceIndex=Math.floor(B/3),K.face.materialIndex=z.materialIndex,Q.push(K)}}else{let E=Math.max(0,G.start),k=Math.min(Y.count,G.start+G.count);for(let z=E,O=k;z<O;z+=3){let D=z,P=z+1,B=z+2;if(K=UQ(this,W,J,$,U,H,N,D,P,B),K)K.faceIndex=Math.floor(z/3),Q.push(K)}}}}function KU(J,Q,$,K,Z,W,X,Y){let U;if(Q.side===1)U=K.intersectTriangle(X,W,Z,!0,Y);else U=K.intersectTriangle(Z,W,X,Q.side===0,Y);if(U===null)return null;YQ.copy(Y),YQ.applyMatrix4(J.matrixWorld);let H=$.ray.origin.distanceTo(YQ);if(H<$.near||H>$.far)return null;return{distance:H,point:YQ.clone(),object:J}}function UQ(J,Q,$,K,Z,W,X,Y,U,H){J.getVertexAttribute("position",Y,JQ),J.getVertexAttribute("position",U,QQ),J.getVertexAttribute("position",H,$Q);let N=KU(J,Q,$,K,JQ,QQ,$Q,CW);if(N){let q=new w;if(m9.getBarycoord(CW,JQ,QQ,$Q,q),Z)J.getVertexAttribute("uv",Y,KQ),J.getVertexAttribute("uv",U,ZQ),J.getVertexAttribute("uv",H,WQ),N.uv=new o().addScaledVector(KQ,q.x).addScaledVector(ZQ,q.y).addScaledVector(WQ,q.z);if(W)J.getVertexAttribute("uv1",Y,KQ),J.getVertexAttribute("uv1",U,ZQ),J.getVertexAttribute("uv1",H,WQ),N.uv1=new o().addScaledVector(KQ,q.x).addScaledVector(ZQ,q.y).addScaledVector(WQ,q.z);if(X){if(J.getVertexAttribute("normal",Y,BW),J.getVertexAttribute("normal",U,AW),J.getVertexAttribute("normal",H,PW),N.normal=new w().addScaledVector(BW,q.x).addScaledVector(AW,q.y).addScaledVector(PW,q.z),N.normal.dot(K.direction)>0)N.normal.multiplyScalar(-1)}let G={a:Y,b:U,c:H,normal:new w,materialIndex:0};m9.getNormal(JQ,QQ,$Q,G.normal),N.face=G,N.barycoord=q}return N}class yQ extends i8{constructor(J=null,Q=1,$=1,K,Z,W,X,Y,U=1003,H=1003,N,q){super(null,W,X,Y,U,H,K,Z,N,q);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class VQ extends H9{constructor(J,Q,$,K=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var E7=new O8,IW=new O8,HQ=[],_W=new N6,ZU=new O8,r7=new Z0,t7=new A6;class vQ extends Z0{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new VQ(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<$;K++)this.setMatrixAt(K,ZU)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new N6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,E7),_W.copy(J.boundingBox).applyMatrix4(E7),this.boundingBox.union(_W)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new A6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,E7),t7.copy(J.boundingSphere).applyMatrix4(E7),this.boundingSphere.union(t7)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,K=this.morphTexture.source.data.data,Z=$.length+1,W=J*Z+1;for(let X=0;X<$.length;X++)$[X]=K[W+X]}raycast(J,Q){let $=this.matrixWorld,K=this.count;if(r7.geometry=this.geometry,r7.material=this.material,r7.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(t7.copy(this.boundingSphere),t7.applyMatrix4($),J.ray.intersectsSphere(t7)===!1)return;for(let Z=0;Z<K;Z++){this.getMatrixAt(Z,E7),IW.multiplyMatrices($,E7),r7.matrixWorld=IW,r7.raycast(J,HQ);for(let W=0,X=HQ.length;W<X;W++){let Y=HQ[W];Y.instanceId=Z,Y.object=this,Q.push(Y)}HQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new VQ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,K=$.length+1;if(this.morphTexture===null)this.morphTexture=new yQ(new Float32Array(K*this.count),K,this.count,1028,1015);let Z=this.morphTexture.source.data.data,W=0;for(let U=0;U<$.length;U++)W+=$[U];let X=this.geometry.morphTargetsRelative?1:1-W,Y=K*J;return Z[Y]=X,Z.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var v6=new A6,WU=new o(0.5,0.5),NQ=new w;class h6{constructor(J=new R9,Q=new R9,$=new R9,K=new R9,Z=new R9,W=new R9){this.planes=[J,Q,$,K,Z,W]}set(J,Q,$,K,Z,W){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(K),X[4].copy(Z),X[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,W=Z[0],X=Z[1],Y=Z[2],U=Z[3],H=Z[4],N=Z[5],q=Z[6],G=Z[7],E=Z[8],k=Z[9],z=Z[10],O=Z[11],D=Z[12],P=Z[13],B=Z[14],A=Z[15];if(K[0].setComponents(U-W,G-H,O-E,A-D).normalize(),K[1].setComponents(U+W,G+H,O+E,A+D).normalize(),K[2].setComponents(U+X,G+N,O+k,A+P).normalize(),K[3].setComponents(U-X,G-N,O-k,A-P).normalize(),$)K[4].setComponents(Y,q,z,B).normalize(),K[5].setComponents(U-Y,G-q,O-z,A-B).normalize();else if(K[4].setComponents(U-Y,G-q,O-z,A-B).normalize(),Q===2000)K[5].setComponents(U+Y,G+q,O+z,A+B).normalize();else if(Q===2001)K[5].setComponents(Y,q,z,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();v6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();v6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(v6)}intersectsSprite(J){v6.center.set(0,0,0);let Q=WU.distanceTo(J.center);return v6.radius=0.7071067811865476+Q,v6.applyMatrix4(J.matrixWorld),this.intersectsSphere(v6)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(NQ.x=K.normal.x>0?J.max.x:J.min.x,NQ.y=K.normal.y>0?J.max.y:J.min.y,NQ.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(NQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var wW=new O8;class bQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let K=0;K<Q.length;K++){let Z=Q[K];if(wW.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[K]===void 0)$[K]=new h6;$[K].setFromProjectionMatrix(wW,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new h6;Q[K].copy($[K])}return this._count=J._count,this}clone(){return new bQ().copy(this)}}class zJ extends s9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new n0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var TW=new O8,c$=new n6,GQ=new A6,qQ=new w;class hQ extends c8{constructor(J=new y8,Q=new zJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(GQ.copy($.boundingSphere),GQ.applyMatrix4(K),GQ.radius+=Z,J.ray.intersectsSphere(GQ)===!1)return;TW.copy(K).invert(),c$.copy(J.ray).applyMatrix4(TW);let X=Z/K.getMaxScaleOnAxis(),Y=X*X,U=$.index,N=$.attributes.position;if(U!==null){let q=Math.max(0,W.start),G=Math.min(U.count,W.start+W.count);for(let E=q,k=G;E<k;E++){let z=U.getX(E);qQ.fromBufferAttribute(N,z),SW(qQ,z,Y,K,J,Q,this)}}else{let q=Math.max(0,W.start),G=Math.min(N.count,W.start+W.count);for(let E=q,k=G;E<k;E++)qQ.fromBufferAttribute(N,E),SW(qQ,E,Y,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let X=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=Z}}}}}function SW(J,Q,$,K,Z,W,X){let Y=c$.distanceSqToPoint(J);if(Y<$){let U=new w;c$.closestPointToPoint(J,U),U.applyMatrix4(K);let H=Z.ray.origin.distanceTo(U);if(H<Z.near||H>Z.far)return;W.push({distance:H,distanceToRay:Math.sqrt(Y),point:U,index:Q,face:null,faceIndex:null,barycoord:null,object:X})}}class xQ extends i8{constructor(J=[],Q=301,$,K,Z,W,X,Y,U,H){super(J,Q,$,K,Z,W,X,Y,U,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class T7 extends i8{constructor(J,Q,$,K,Z,W,X,Y,U){super(J,Q,$,K,Z,W,X,Y,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class P6 extends i8{constructor(J,Q,$=1014,K,Z,W,X=1003,Y=1003,U,H=1026,N=1){if(H!==1026&&H!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let q={width:J,height:Q,depth:N};super(q,K,Z,W,X,Y,H,$,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new RJ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class gQ extends P6{constructor(J,Q=1014,$=301,K,Z,W=1003,X=1003,Y,U=1026){let H={width:J,height:J,depth:1},N=[H,H,H,H,H,H];super(J,J,Q,$,K,Z,W,X,Y,U);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class pQ extends i8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class I8 extends y8{constructor(J=1,Q=1,$=1,K=1,Z=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:W};let X=this;K=Math.floor(K),Z=Math.floor(Z),W=Math.floor(W);let Y=[],U=[],H=[],N=[],q=0,G=0;E("z","y","x",-1,-1,$,Q,J,W,Z,0),E("z","y","x",1,-1,$,Q,-J,W,Z,1),E("x","z","y",1,1,J,$,Q,K,W,2),E("x","z","y",1,-1,J,$,-Q,K,W,3),E("x","y","z",1,-1,J,Q,$,K,Z,4),E("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(Y),this.setAttribute("position",new H8(U,3)),this.setAttribute("normal",new H8(H,3)),this.setAttribute("uv",new H8(N,2));function E(k,z,O,D,P,B,A,_,V,F,R){let I=B/V,j=A/F,T=B/2,y=A/2,h=_/2,f=V+1,g=F+1,n=0,x=0,s=new w;for(let l=0;l<g;l++){let a=l*j-y;for(let I0=0;I0<f;I0++){let z0=I0*I-T;s[k]=z0*D,s[z]=a*P,s[O]=h,U.push(s.x,s.y,s.z),s[k]=0,s[z]=0,s[O]=_>0?1:-1,H.push(s.x,s.y,s.z),N.push(I0/V),N.push(1-l/F),n+=1}}for(let l=0;l<F;l++)for(let a=0;a<V;a++){let I0=q+a+f*l,z0=q+a+f*(l+1),e=q+(a+1)+f*(l+1),X0=q+(a+1)+f*l;Y.push(I0,z0,X0),Y.push(z0,e,X0),x+=6}X.addGroup(G,x,R),G+=x,q+=n}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new I8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class BJ extends y8{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let Z=[],W=[],X=[],Y=[],U=new w,H=new o;W.push(0,0,0),X.push(0,0,1),Y.push(0.5,0.5);for(let N=0,q=3;N<=Q;N++,q+=3){let G=$+N/Q*K;U.x=J*Math.cos(G),U.y=J*Math.sin(G),W.push(U.x,U.y,U.z),X.push(0,0,1),H.x=(W[q]/J+1)/2,H.y=(W[q+1]/J+1)/2,Y.push(H.x,H.y)}for(let N=1;N<=Q;N++)Z.push(N,N+1,0);this.setIndex(Z),this.setAttribute("position",new H8(W,3)),this.setAttribute("normal",new H8(X,3)),this.setAttribute("uv",new H8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new BJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class s8 extends y8{constructor(J=1,Q=1,$=1,K=32,Z=1,W=!1,X=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:Z,openEnded:W,thetaStart:X,thetaLength:Y};let U=this;K=Math.floor(K),Z=Math.floor(Z);let H=[],N=[],q=[],G=[],E=0,k=[],z=$/2,O=0;if(D(),W===!1){if(J>0)P(!0);if(Q>0)P(!1)}this.setIndex(H),this.setAttribute("position",new H8(N,3)),this.setAttribute("normal",new H8(q,3)),this.setAttribute("uv",new H8(G,2));function D(){let B=new w,A=new w,_=0,V=(Q-J)/$;for(let F=0;F<=Z;F++){let R=[],I=F/Z,j=I*(Q-J)+J;for(let T=0;T<=K;T++){let y=T/K,h=y*Y+X,f=Math.sin(h),g=Math.cos(h);A.x=j*f,A.y=-I*$+z,A.z=j*g,N.push(A.x,A.y,A.z),B.set(f,V,g).normalize(),q.push(B.x,B.y,B.z),G.push(y,1-I),R.push(E++)}k.push(R)}for(let F=0;F<K;F++)for(let R=0;R<Z;R++){let I=k[R][F],j=k[R+1][F],T=k[R+1][F+1],y=k[R][F+1];if(J>0||R!==0)H.push(I,j,y),_+=3;if(Q>0||R!==Z-1)H.push(j,T,y),_+=3}U.addGroup(O,_,0),O+=_}function P(B){let A=E,_=new o,V=new w,F=0,R=B===!0?J:Q,I=B===!0?1:-1;for(let T=1;T<=K;T++)N.push(0,z*I,0),q.push(0,I,0),G.push(0.5,0.5),E++;let j=E;for(let T=0;T<=K;T++){let h=T/K*Y+X,f=Math.cos(h),g=Math.sin(h);V.x=R*g,V.y=z*I,V.z=R*f,N.push(V.x,V.y,V.z),q.push(0,I,0),_.x=f*0.5+0.5,_.y=g*0.5*I+0.5,G.push(_.x,_.y),E++}for(let T=0;T<K;T++){let y=A+T,h=j+T;if(B===!0)H.push(h,h+1,y);else H.push(h+1,h,y);F+=3}U.addGroup(O,F,B===!0?1:2),O+=F}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class N9 extends s8{constructor(J=1,Q=1,$=32,K=1,Z=!1,W=0,X=Math.PI*2){super(0,J,Q,$,K,Z,W,X);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:K,openEnded:Z,thetaStart:W,thetaLength:X}}static fromJSON(J){return new N9(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class AJ extends y8{constructor(J=[],Q=[],$=1,K=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:K};let Z=[],W=[];if(X(K),U($),H(),this.setAttribute("position",new H8(Z,3)),this.setAttribute("normal",new H8(Z.slice(),3)),this.setAttribute("uv",new H8(W,2)),K===0)this.computeVertexNormals();else this.normalizeNormals();function X(D){let P=new w,B=new w,A=new w;for(let _=0;_<Q.length;_+=3)G(Q[_+0],P),G(Q[_+1],B),G(Q[_+2],A),Y(P,B,A,D)}function Y(D,P,B,A){let _=A+1,V=[];for(let F=0;F<=_;F++){V[F]=[];let R=D.clone().lerp(B,F/_),I=P.clone().lerp(B,F/_),j=_-F;for(let T=0;T<=j;T++)if(T===0&&F===_)V[F][T]=R;else V[F][T]=R.clone().lerp(I,T/j)}for(let F=0;F<_;F++)for(let R=0;R<2*(_-F)-1;R++){let I=Math.floor(R/2);if(R%2===0)q(V[F][I+1]),q(V[F+1][I]),q(V[F][I]);else q(V[F][I+1]),q(V[F+1][I+1]),q(V[F+1][I])}}function U(D){let P=new w;for(let B=0;B<Z.length;B+=3)P.x=Z[B+0],P.y=Z[B+1],P.z=Z[B+2],P.normalize().multiplyScalar(D),Z[B+0]=P.x,Z[B+1]=P.y,Z[B+2]=P.z}function H(){let D=new w;for(let P=0;P<Z.length;P+=3){D.x=Z[P+0],D.y=Z[P+1],D.z=Z[P+2];let B=z(D)/2/Math.PI+0.5,A=O(D)/Math.PI+0.5;W.push(B,1-A)}E(),N()}function N(){for(let D=0;D<W.length;D+=6){let P=W[D+0],B=W[D+2],A=W[D+4],_=Math.max(P,B,A),V=Math.min(P,B,A);if(_>0.9&&V<0.1){if(P<0.2)W[D+0]+=1;if(B<0.2)W[D+2]+=1;if(A<0.2)W[D+4]+=1}}}function q(D){Z.push(D.x,D.y,D.z)}function G(D,P){let B=D*3;P.x=J[B+0],P.y=J[B+1],P.z=J[B+2]}function E(){let D=new w,P=new w,B=new w,A=new w,_=new o,V=new o,F=new o;for(let R=0,I=0;R<Z.length;R+=9,I+=6){D.set(Z[R+0],Z[R+1],Z[R+2]),P.set(Z[R+3],Z[R+4],Z[R+5]),B.set(Z[R+6],Z[R+7],Z[R+8]),_.set(W[I+0],W[I+1]),V.set(W[I+2],W[I+3]),F.set(W[I+4],W[I+5]),A.copy(D).add(P).add(B).divideScalar(3);let j=z(A);k(_,I+0,D,j),k(V,I+2,P,j),k(F,I+4,B,j)}}function k(D,P,B,A){if(A<0&&D.x===1)W[P]=D.x-1;if(B.x===0&&B.z===0)W[P]=A/2/Math.PI+0.5}function z(D){return Math.atan2(D.z,-D.x)}function O(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new AJ(J.vertices,J.indices,J.radius,J.detail)}}class z9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){d0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),Z=0;Q.push(0);for(let W=1;W<=J;W++)$=this.getPoint(W/J),Z+=$.distanceTo(K),Q.push(Z),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),K=0,Z=$.length,W;if(Q)W=Q;else W=J*$[Z-1];let X=0,Y=Z-1,U;while(X<=Y)if(K=Math.floor(X+(Y-X)/2),U=$[K]-W,U<0)X=K+1;else if(U>0)Y=K-1;else{Y=K;break}if(K=Y,$[K]===W)return K/(Z-1);let H=$[K],q=$[K+1]-H,G=(W-H)/q;return(K+G)/(Z-1)}getTangent(J,Q){let K=J-0.0001,Z=J+0.0001;if(K<0)K=0;if(Z>1)Z=1;let W=this.getPoint(K),X=this.getPoint(Z),Y=Q||(W.isVector2?new o:new w);return Y.copy(X).sub(W).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new w,K=[],Z=[],W=[],X=new w,Y=new O8;for(let G=0;G<=J;G++){let E=G/J;K[G]=this.getTangentAt(E,new w)}Z[0]=new w,W[0]=new w;let U=Number.MAX_VALUE,H=Math.abs(K[0].x),N=Math.abs(K[0].y),q=Math.abs(K[0].z);if(H<=U)U=H,$.set(1,0,0);if(N<=U)U=N,$.set(0,1,0);if(q<=U)$.set(0,0,1);X.crossVectors(K[0],$).normalize(),Z[0].crossVectors(K[0],X),W[0].crossVectors(K[0],Z[0]);for(let G=1;G<=J;G++){if(Z[G]=Z[G-1].clone(),W[G]=W[G-1].clone(),X.crossVectors(K[G-1],K[G]),X.length()>Number.EPSILON){X.normalize();let E=Math.acos(r0(K[G-1].dot(K[G]),-1,1));Z[G].applyMatrix4(Y.makeRotationAxis(X,E))}W[G].crossVectors(K[G],Z[G])}if(Q===!0){let G=Math.acos(r0(Z[0].dot(Z[J]),-1,1));if(G/=J,K[0].dot(X.crossVectors(Z[0],Z[J]))>0)G=-G;for(let E=1;E<=J;E++)Z[E].applyMatrix4(Y.makeRotationAxis(K[E],G*E)),W[E].crossVectors(K[E],Z[E])}return{tangents:K,normals:Z,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class PJ extends z9{constructor(J=0,Q=0,$=1,K=1,Z=0,W=Math.PI*2,X=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=Z,this.aEndAngle=W,this.aClockwise=X,this.aRotation=Y}getPoint(J,Q=new o){let $=Q,K=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,W=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=K;while(Z>K)Z-=K;if(Z<Number.EPSILON)if(W)Z=0;else Z=K;if(this.aClockwise===!0&&!W)if(Z===K)Z=-K;else Z=Z-K;let X=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(X),U=this.aY+this.yRadius*Math.sin(X);if(this.aRotation!==0){let H=Math.cos(this.aRotation),N=Math.sin(this.aRotation),q=Y-this.aX,G=U-this.aY;Y=q*H-G*N+this.aX,U=q*N+G*H+this.aY}return $.set(Y,U)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class ZZ extends PJ{constructor(J,Q,$,K,Z,W){super(J,Q,$,$,K,Z,W);this.isArcCurve=!0,this.type="ArcCurve"}}function WZ(){let J=0,Q=0,$=0,K=0;function Z(W,X,Y,U){J=W,Q=Y,$=-3*W+3*X-2*Y-U,K=2*W-2*X+Y+U}return{initCatmullRom:function(W,X,Y,U,H){Z(X,Y,H*(Y-W),H*(U-X))},initNonuniformCatmullRom:function(W,X,Y,U,H,N,q){let G=(X-W)/H-(Y-W)/(H+N)+(Y-X)/N,E=(Y-X)/N-(U-X)/(N+q)+(U-Y)/q;G*=N,E*=N,Z(X,Y,G,E)},calc:function(W){let X=W*W,Y=X*W;return J+Q*W+$*X+K*Y}}}var jW=new w,fW=new w,m$=new WZ,u$=new WZ,d$=new WZ;class XZ extends z9{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new w){let $=Q,K=this.points,Z=K.length,W=(Z-(this.closed?0:1))*J,X=Math.floor(W),Y=W-X;if(this.closed)X+=X>0?0:(Math.floor(Math.abs(X)/Z)+1)*Z;else if(Y===0&&X===Z-1)X=Z-2,Y=1;let U,H;if(this.closed||X>0)U=K[(X-1)%Z];else fW.subVectors(K[0],K[1]).add(K[0]),U=fW;let N=K[X%Z],q=K[(X+1)%Z];if(this.closed||X+2<Z)H=K[(X+2)%Z];else jW.subVectors(K[Z-1],K[Z-2]).add(K[Z-1]),H=jW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,E=Math.pow(U.distanceToSquared(N),G),k=Math.pow(N.distanceToSquared(q),G),z=Math.pow(q.distanceToSquared(H),G);if(k<0.0001)k=1;if(E<0.0001)E=k;if(z<0.0001)z=k;m$.initNonuniformCatmullRom(U.x,N.x,q.x,H.x,E,k,z),u$.initNonuniformCatmullRom(U.y,N.y,q.y,H.y,E,k,z),d$.initNonuniformCatmullRom(U.z,N.z,q.z,H.z,E,k,z)}else if(this.curveType==="catmullrom")m$.initCatmullRom(U.x,N.x,q.x,H.x,this.tension),u$.initCatmullRom(U.y,N.y,q.y,H.y,this.tension),d$.initCatmullRom(U.z,N.z,q.z,H.z,this.tension);return $.set(m$.calc(Y),u$.calc(Y),d$.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new w().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function yW(J,Q,$,K,Z){let W=(K-Q)*0.5,X=(Z-$)*0.5,Y=J*J,U=J*Y;return(2*$-2*K+W+X)*U+(-3*$+3*K-2*W-X)*Y+W*J+$}function XU(J,Q){let $=1-J;return $*$*Q}function YU(J,Q){return 2*(1-J)*J*Q}function UU(J,Q){return J*J*Q}function $J(J,Q,$,K){return XU(J,Q)+YU(J,$)+UU(J,K)}function HU(J,Q){let $=1-J;return $*$*$*Q}function NU(J,Q){let $=1-J;return 3*$*$*J*Q}function GU(J,Q){return 3*(1-J)*J*J*Q}function qU(J,Q){return J*J*J*Q}function KJ(J,Q,$,K,Z){return HU(J,Q)+NU(J,$)+GU(J,K)+qU(J,Z)}class mQ extends z9{constructor(J=new o,Q=new o,$=new o,K=new o){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new o){let $=Q,K=this.v0,Z=this.v1,W=this.v2,X=this.v3;return $.set(KJ(J,K.x,Z.x,W.x,X.x),KJ(J,K.y,Z.y,W.y,X.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class YZ extends z9{constructor(J=new w,Q=new w,$=new w,K=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new w){let $=Q,K=this.v0,Z=this.v1,W=this.v2,X=this.v3;return $.set(KJ(J,K.x,Z.x,W.x,X.x),KJ(J,K.y,Z.y,W.y,X.y),KJ(J,K.z,Z.z,W.z,X.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class uQ extends z9{constructor(J=new o,Q=new o){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new o){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new o){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class UZ extends z9{constructor(J=new w,Q=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new w){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new w){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class dQ extends z9{constructor(J=new o,Q=new o,$=new o){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new o){let $=Q,K=this.v0,Z=this.v1,W=this.v2;return $.set($J(J,K.x,Z.x,W.x),$J(J,K.y,Z.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class HZ extends z9{constructor(J=new w,Q=new w,$=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new w){let $=Q,K=this.v0,Z=this.v1,W=this.v2;return $.set($J(J,K.x,Z.x,W.x),$J(J,K.y,Z.y,W.y),$J(J,K.z,Z.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class lQ extends z9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new o){let $=Q,K=this.points,Z=(K.length-1)*J,W=Math.floor(Z),X=Z-W,Y=K[W===0?W:W-1],U=K[W],H=K[W>K.length-2?K.length-1:W+1],N=K[W>K.length-3?K.length-1:W+2];return $.set(yW(X,Y.x,U.x,H.x,N.x),yW(X,Y.y,U.y,H.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new o().fromArray(K))}return this}}var n$=Object.freeze({__proto__:null,ArcCurve:ZZ,CatmullRomCurve3:XZ,CubicBezierCurve:mQ,CubicBezierCurve3:YZ,EllipseCurve:PJ,LineCurve:uQ,LineCurve3:UZ,QuadraticBezierCurve:dQ,QuadraticBezierCurve3:HZ,SplineCurve:lQ});class NZ extends z9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new n$[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),K=this.getCurveLengths(),Z=0;while(Z<K.length){if(K[Z]>=$){let W=K[Z]-$,X=this.curves[Z],Y=X.getLength(),U=Y===0?0:1-W/Y;return X.getPointAt(U,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,K=this.curves.length;$<K;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let K=0,Z=this.curves;K<Z.length;K++){let W=Z[K],X=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,Y=W.getPoints(X);for(let U=0;U<Y.length;U++){let H=Y[U];if($&&$.equals(H))continue;Q.push(H),$=H}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let K=this.curves[Q];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(new n$[K.type]().fromJSON(K))}return this.cacheLengths=null,this}}class z7 extends NZ{constructor(J){super();if(this.type="Path",this.currentPoint=new o,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new uQ(this.currentPoint.clone(),new o(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,K){let Z=new dQ(this.currentPoint.clone(),new o(J,Q),new o($,K));return this.curves.push(Z),this.currentPoint.set($,K),this}bezierCurveTo(J,Q,$,K,Z,W){let X=new mQ(this.currentPoint.clone(),new o(J,Q),new o($,K),new o(Z,W));return this.curves.push(X),this.currentPoint.set(Z,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new lQ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,K,Z,W){let X=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+X,Q+Y,$,K,Z,W),this}absarc(J,Q,$,K,Z,W){return this.absellipse(J,Q,$,$,K,Z,W),this}ellipse(J,Q,$,K,Z,W,X,Y){let U=this.currentPoint.x,H=this.currentPoint.y;return this.absellipse(J+U,Q+H,$,K,Z,W,X,Y),this}absellipse(J,Q,$,K,Z,W,X,Y){let U=new PJ(J,Q,$,K,Z,W,X,Y);if(this.curves.length>0){let N=U.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(U);let H=U.getPoint(1);return this.currentPoint.copy(H),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class S7 extends z7{constructor(J){super(J);this.uuid=U6(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,K=this.holes.length;$<K;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let K=this.holes[Q];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(new z7().fromJSON(K))}return this}}function FU(J,Q,$=2){let K=Q&&Q.length,Z=K?Q[0]*$:J.length,W=sX(J,0,Z,$,!0),X=[];if(!W||W.next===W.prev)return X;let Y,U,H;if(K)W=RU(J,Q,W,$);if(J.length>80*$){Y=J[0],U=J[1];let N=Y,q=U;for(let G=$;G<Z;G+=$){let E=J[G],k=J[G+1];if(E<Y)Y=E;if(k<U)U=k;if(E>N)N=E;if(k>q)q=k}H=Math.max(N-Y,q-U),H=H!==0?32767/H:0}return YJ(W,X,$,Y,U,H,0),X}function sX(J,Q,$,K,Z){let W;if(Z===wU(J,Q,$,K)>0)for(let X=Q;X<$;X+=K)W=vW(X/K|0,J[X],J[X+1],W);else for(let X=$-K;X>=Q;X-=K)W=vW(X/K|0,J[X],J[X+1],W);if(W&&B7(W,W.next))HJ(W),W=W.next;return W}function x6(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,K;do if(K=!1,!$.steiner&&(B7($,$.next)||w8($.prev,$,$.next)===0)){if(HJ($),$=Q=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Q);return Q}function YJ(J,Q,$,K,Z,W,X){if(!J)return;if(!X&&W)BU(J,K,Z,W);let Y=J;while(J.prev!==J.next){let{prev:U,next:H}=J;if(W?EU(J,K,Z,W):DU(J)){Q.push(U.i,J.i,H.i),HJ(J),J=H.next,Y=H.next;continue}if(J=H,J===Y){if(!X)YJ(x6(J),Q,$,K,Z,W,1);else if(X===1)J=OU(x6(J),Q),YJ(J,Q,$,K,Z,W,2);else if(X===2)kU(J,Q,$,K,Z,W);break}}}function DU(J){let Q=J.prev,$=J,K=J.next;if(w8(Q,$,K)>=0)return!1;let Z=Q.x,W=$.x,X=K.x,Y=Q.y,U=$.y,H=K.y,N=Math.min(Z,W,X),q=Math.min(Y,U,H),G=Math.max(Z,W,X),E=Math.max(Y,U,H),k=K.next;while(k!==Q){if(k.x>=N&&k.x<=G&&k.y>=q&&k.y<=E&&e7(Z,Y,W,U,X,H,k.x,k.y)&&w8(k.prev,k,k.next)>=0)return!1;k=k.next}return!0}function EU(J,Q,$,K){let Z=J.prev,W=J,X=J.next;if(w8(Z,W,X)>=0)return!1;let Y=Z.x,U=W.x,H=X.x,N=Z.y,q=W.y,G=X.y,E=Math.min(Y,U,H),k=Math.min(N,q,G),z=Math.max(Y,U,H),O=Math.max(N,q,G),D=s$(E,k,Q,$,K),P=s$(z,O,Q,$,K),B=J.prevZ,A=J.nextZ;while(B&&B.z>=D&&A&&A.z<=P){if(B.x>=E&&B.x<=z&&B.y>=k&&B.y<=O&&B!==Z&&B!==X&&e7(Y,N,U,q,H,G,B.x,B.y)&&w8(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,A.x>=E&&A.x<=z&&A.y>=k&&A.y<=O&&A!==Z&&A!==X&&e7(Y,N,U,q,H,G,A.x,A.y)&&w8(A.prev,A,A.next)>=0)return!1;A=A.nextZ}while(B&&B.z>=D){if(B.x>=E&&B.x<=z&&B.y>=k&&B.y<=O&&B!==Z&&B!==X&&e7(Y,N,U,q,H,G,B.x,B.y)&&w8(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(A&&A.z<=P){if(A.x>=E&&A.x<=z&&A.y>=k&&A.y<=O&&A!==Z&&A!==X&&e7(Y,N,U,q,H,G,A.x,A.y)&&w8(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function OU(J,Q){let $=J;do{let K=$.prev,Z=$.next.next;if(!B7(K,Z)&&oX(K,$,$.next,Z)&&UJ(K,Z)&&UJ(Z,K))Q.push(K.i,$.i,Z.i),HJ($),HJ($.next),$=J=Z;$=$.next}while($!==J);return x6($)}function kU(J,Q,$,K,Z,W){let X=J;do{let Y=X.next.next;while(Y!==X.prev){if(X.i!==Y.i&&CU(X,Y)){let U=aX(X,Y);X=x6(X,X.next),U=x6(U,U.next),YJ(X,Q,$,K,Z,W,0),YJ(U,Q,$,K,Z,W,0);return}Y=Y.next}X=X.next}while(X!==J)}function RU(J,Q,$,K){let Z=[];for(let W=0,X=Q.length;W<X;W++){let Y=Q[W]*K,U=W<X-1?Q[W+1]*K:J.length,H=sX(J,Y,U,K,!1);if(H===H.next)H.steiner=!0;Z.push(PU(H))}Z.sort(VU);for(let W=0;W<Z.length;W++)$=MU(Z[W],$);return $}function VU(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let K=(J.next.y-J.y)/(J.next.x-J.x),Z=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=K-Z}}return $}function MU(J,Q){let $=LU(J,Q);if(!$)return Q;let K=aX($,J);return x6(K,K.next),x6($,$.next)}function LU(J,Q){let $=Q,K=J.x,Z=J.y,W=-1/0,X;if(B7(J,$))return $;do{if(B7(J,$.next))return $.next;else if(Z<=$.y&&Z>=$.next.y&&$.next.y!==$.y){let q=$.x+(Z-$.y)*($.next.x-$.x)/($.next.y-$.y);if(q<=K&&q>W){if(W=q,X=$.x<$.next.x?$:$.next,q===K)return X}}$=$.next}while($!==Q);if(!X)return null;let Y=X,U=X.x,H=X.y,N=1/0;$=X;do{if(K>=$.x&&$.x>=U&&K!==$.x&&iX(Z<H?K:W,Z,U,H,Z<H?W:K,Z,$.x,$.y)){let q=Math.abs(Z-$.y)/(K-$.x);if(UJ($,J)&&(q<N||q===N&&($.x>X.x||$.x===X.x&&zU(X,$))))X=$,N=q}$=$.next}while($!==Y);return X}function zU(J,Q){return w8(J.prev,J,Q.prev)<0&&w8(Q.next,J,J.next)<0}function BU(J,Q,$,K){let Z=J;do{if(Z.z===0)Z.z=s$(Z.x,Z.y,Q,$,K);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,AU(Z)}function AU(J){let Q,$=1;do{let K=J,Z;J=null;let W=null;Q=0;while(K){Q++;let X=K,Y=0;for(let H=0;H<$;H++)if(Y++,X=X.nextZ,!X)break;let U=$;while(Y>0||U>0&&X){if(Y!==0&&(U===0||!X||K.z<=X.z))Z=K,K=K.nextZ,Y--;else Z=X,X=X.nextZ,U--;if(W)W.nextZ=Z;else J=Z;Z.prevZ=W,W=Z}K=X}W.nextZ=null,$*=2}while(Q>1);return J}function s$(J,Q,$,K,Z){return J=(J-$)*Z|0,Q=(Q-K)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function PU(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function iX(J,Q,$,K,Z,W,X,Y){return(Z-X)*(Q-Y)>=(J-X)*(W-Y)&&(J-X)*(K-Y)>=($-X)*(Q-Y)&&($-X)*(W-Y)>=(Z-X)*(K-Y)}function e7(J,Q,$,K,Z,W,X,Y){return!(J===X&&Q===Y)&&iX(J,Q,$,K,Z,W,X,Y)}function CU(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!IU(J,Q)&&(UJ(J,Q)&&UJ(Q,J)&&_U(J,Q)&&(w8(J.prev,J,Q.prev)||w8(J,Q.prev,Q))||B7(J,Q)&&w8(J.prev,J,J.next)>0&&w8(Q.prev,Q,Q.next)>0)}function w8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function B7(J,Q){return J.x===Q.x&&J.y===Q.y}function oX(J,Q,$,K){let Z=DQ(w8(J,Q,$)),W=DQ(w8(J,Q,K)),X=DQ(w8($,K,J)),Y=DQ(w8($,K,Q));if(Z!==W&&X!==Y)return!0;if(Z===0&&FQ(J,$,Q))return!0;if(W===0&&FQ(J,K,Q))return!0;if(X===0&&FQ($,J,K))return!0;if(Y===0&&FQ($,Q,K))return!0;return!1}function FQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function DQ(J){return J>0?1:J<0?-1:0}function IU(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&oX($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function UJ(J,Q){return w8(J.prev,J,J.next)<0?w8(J,Q,J.next)>=0&&w8(J,J.prev,Q)>=0:w8(J,Q,J.prev)<0||w8(J,J.next,Q)<0}function _U(J,Q){let $=J,K=!1,Z=(J.x+Q.x)/2,W=(J.y+Q.y)/2;do{if($.y>W!==$.next.y>W&&$.next.y!==$.y&&Z<($.next.x-$.x)*(W-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function aX(J,Q){let $=i$(J.i,J.x,J.y),K=i$(Q.i,Q.x,Q.y),Z=J.next,W=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,K.next=$,$.prev=K,W.next=K,K.prev=W,K}function vW(J,Q,$,K){let Z=i$(J,Q,$);if(!K)Z.prev=Z,Z.next=Z;else Z.next=K.next,Z.prev=K,K.next.prev=Z,K.next=Z;return Z}function HJ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function i$(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wU(J,Q,$,K){let Z=0;for(let W=Q,X=$-K;W<$;W+=K)Z+=(J[X]-J[W])*(J[W+1]+J[X+1]),X=W;return Z}class rX{static triangulate(J,Q,$=2){return FU(J,Q,$)}}class b6{static area(J){let Q=J.length,$=0;for(let K=Q-1,Z=0;Z<Q;K=Z++)$+=J[K].x*J[Z].y-J[Z].x*J[K].y;return $*0.5}static isClockWise(J){return b6.area(J)<0}static triangulateShape(J,Q){let $=[],K=[],Z=[];bW(J),hW($,J);let W=J.length;Q.forEach(bW);for(let Y=0;Y<Q.length;Y++)K.push(W),W+=Q[Y].length,hW($,Q[Y]);let X=rX.triangulate($,K);for(let Y=0;Y<X.length;Y+=3)Z.push(X.slice(Y,Y+3));return Z}}function bW(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function hW(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class j7 extends y8{constructor(J=new S7([new o(0.5,0.5),new o(-0.5,0.5),new o(-0.5,-0.5),new o(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,K=[],Z=[];for(let X=0,Y=J.length;X<Y;X++){let U=J[X];W(U)}this.setAttribute("position",new H8(K,3)),this.setAttribute("uv",new H8(Z,2)),this.computeVertexNormals();function W(X){let Y=[],U=Q.curveSegments!==void 0?Q.curveSegments:12,H=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,q=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,G=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,E=Q.bevelSize!==void 0?Q.bevelSize:G-0.1,k=Q.bevelOffset!==void 0?Q.bevelOffset:0,z=Q.bevelSegments!==void 0?Q.bevelSegments:3,O=Q.extrudePath,D=Q.UVGenerator!==void 0?Q.UVGenerator:TU,P,B=!1,A,_,V,F;if(O){P=O.getSpacedPoints(H),B=!0,q=!1;let Q0=O.isCatmullRomCurve3?O.closed:!1;A=O.computeFrenetFrames(H,Q0),_=new w,V=new w,F=new w}if(!q)z=0,G=0,E=0,k=0;let R=X.extractPoints(U),I=R.shape,j=R.holes;if(!b6.isClockWise(I))I=I.reverse();for(let Q0=0,U0=j.length;Q0<U0;Q0++){let N0=j[Q0];if(b6.isClockWise(N0))j[Q0]=N0.reverse()}function y(Q0){let A0=Q0[0];for(let P0=1;P0<=Q0.length;P0++){let h0=P0%Q0.length,y0=Q0[h0],K8=y0.x-A0.x,Q8=y0.y-A0.y,D8=K8*K8+Q8*Q8,b=Math.max(Math.abs(y0.x),Math.abs(y0.y),Math.abs(A0.x),Math.abs(A0.y)),h8=0.000000000000000000010000000000000001*b*b;if(D8<=h8){Q0.splice(h0,1),P0--;continue}A0=y0}}y(I),j.forEach(y);let h=j.length,f=I;for(let Q0=0;Q0<h;Q0++){let U0=j[Q0];I=I.concat(U0)}function g(Q0,U0,N0){if(!U0)p0("ExtrudeGeometry: vec does not exist");return Q0.clone().addScaledVector(U0,N0)}let n=I.length;function x(Q0,U0,N0){let A0,P0,h0,y0=Q0.x-U0.x,K8=Q0.y-U0.y,Q8=N0.x-Q0.x,D8=N0.y-Q0.y,b=y0*y0+K8*K8,h8=y0*D8-K8*Q8;if(Math.abs(h8)>Number.EPSILON){let a0=Math.sqrt(b),S8=Math.sqrt(Q8*Q8+D8*D8),F0=U0.x-K8/a0,R8=U0.y+y0/a0,l0=N0.x-D8/S8,s0=N0.y+Q8/S8,x8=((l0-F0)*D8-(s0-R8)*Q8)/(y0*D8-K8*Q8);A0=F0+y0*x8-Q0.x,P0=R8+K8*x8-Q0.y;let C=A0*A0+P0*P0;if(C<=2)return new o(A0,P0);else h0=Math.sqrt(C/2)}else{let a0=!1;if(y0>Number.EPSILON){if(Q8>Number.EPSILON)a0=!0}else if(y0<-Number.EPSILON){if(Q8<-Number.EPSILON)a0=!0}else if(Math.sign(K8)===Math.sign(D8))a0=!0;if(a0)A0=-K8,P0=y0,h0=Math.sqrt(b);else A0=y0,P0=K8,h0=Math.sqrt(b/2)}return new o(A0/h0,P0/h0)}let s=[];for(let Q0=0,U0=f.length,N0=U0-1,A0=Q0+1;Q0<U0;Q0++,N0++,A0++){if(N0===U0)N0=0;if(A0===U0)A0=0;s[Q0]=x(f[Q0],f[N0],f[A0])}let l=[],a,I0=s.concat();for(let Q0=0,U0=h;Q0<U0;Q0++){let N0=j[Q0];a=[];for(let A0=0,P0=N0.length,h0=P0-1,y0=A0+1;A0<P0;A0++,h0++,y0++){if(h0===P0)h0=0;if(y0===P0)y0=0;a[A0]=x(N0[A0],N0[h0],N0[y0])}l.push(a),I0=I0.concat(a)}let z0;if(z===0)z0=b6.triangulateShape(f,j);else{let Q0=[],U0=[];for(let N0=0;N0<z;N0++){let A0=N0/z,P0=G*Math.cos(A0*Math.PI/2),h0=E*Math.sin(A0*Math.PI/2)+k;for(let y0=0,K8=f.length;y0<K8;y0++){let Q8=g(f[y0],s[y0],h0);if(B0(Q8.x,Q8.y,-P0),A0===0)Q0.push(Q8)}for(let y0=0,K8=h;y0<K8;y0++){let Q8=j[y0];a=l[y0];let D8=[];for(let b=0,h8=Q8.length;b<h8;b++){let a0=g(Q8[b],a[b],h0);if(B0(a0.x,a0.y,-P0),A0===0)D8.push(a0)}if(A0===0)U0.push(D8)}}z0=b6.triangulateShape(Q0,U0)}let e=z0.length,X0=E+k;for(let Q0=0;Q0<n;Q0++){let U0=q?g(I[Q0],I0[Q0],X0):I[Q0];if(!B)B0(U0.x,U0.y,0);else V.copy(A.normals[0]).multiplyScalar(U0.x),_.copy(A.binormals[0]).multiplyScalar(U0.y),F.copy(P[0]).add(V).add(_),B0(F.x,F.y,F.z)}for(let Q0=1;Q0<=H;Q0++)for(let U0=0;U0<n;U0++){let N0=q?g(I[U0],I0[U0],X0):I[U0];if(!B)B0(N0.x,N0.y,N/H*Q0);else V.copy(A.normals[Q0]).multiplyScalar(N0.x),_.copy(A.binormals[Q0]).multiplyScalar(N0.y),F.copy(P[Q0]).add(V).add(_),B0(F.x,F.y,F.z)}for(let Q0=z-1;Q0>=0;Q0--){let U0=Q0/z,N0=G*Math.cos(U0*Math.PI/2),A0=E*Math.sin(U0*Math.PI/2)+k;for(let P0=0,h0=f.length;P0<h0;P0++){let y0=g(f[P0],s[P0],A0);B0(y0.x,y0.y,N+N0)}for(let P0=0,h0=j.length;P0<h0;P0++){let y0=j[P0];a=l[P0];for(let K8=0,Q8=y0.length;K8<Q8;K8++){let D8=g(y0[K8],a[K8],A0);if(!B)B0(D8.x,D8.y,N+N0);else B0(D8.x,D8.y+P[H-1].y,P[H-1].x+N0)}}}w0(),b0();function w0(){let Q0=K.length/3;if(q){let U0=0,N0=n*U0;for(let A0=0;A0<e;A0++){let P0=z0[A0];U8(P0[2]+N0,P0[1]+N0,P0[0]+N0)}U0=H+z*2,N0=n*U0;for(let A0=0;A0<e;A0++){let P0=z0[A0];U8(P0[0]+N0,P0[1]+N0,P0[2]+N0)}}else{for(let U0=0;U0<e;U0++){let N0=z0[U0];U8(N0[2],N0[1],N0[0])}for(let U0=0;U0<e;U0++){let N0=z0[U0];U8(N0[0]+n*H,N0[1]+n*H,N0[2]+n*H)}}$.addGroup(Q0,K.length/3-Q0,0)}function b0(){let Q0=K.length/3,U0=0;v0(f,U0),U0+=f.length;for(let N0=0,A0=j.length;N0<A0;N0++){let P0=j[N0];v0(P0,U0),U0+=P0.length}$.addGroup(Q0,K.length/3-Q0,1)}function v0(Q0,U0){let N0=Q0.length;while(--N0>=0){let A0=N0,P0=N0-1;if(P0<0)P0=Q0.length-1;for(let h0=0,y0=H+z*2;h0<y0;h0++){let K8=n*h0,Q8=n*(h0+1),D8=U0+A0+K8,b=U0+P0+K8,h8=U0+P0+Q8,a0=U0+A0+Q8;e0(D8,b,h8,a0)}}}function B0(Q0,U0,N0){Y.push(Q0),Y.push(U0),Y.push(N0)}function U8(Q0,U0,N0){u0(Q0),u0(U0),u0(N0);let A0=K.length/3,P0=D.generateTopUV($,K,A0-3,A0-2,A0-1);Y8(P0[0]),Y8(P0[1]),Y8(P0[2])}function e0(Q0,U0,N0,A0){u0(Q0),u0(U0),u0(A0),u0(U0),u0(N0),u0(A0);let P0=K.length/3,h0=D.generateSideWallUV($,K,P0-6,P0-3,P0-2,P0-1);Y8(h0[0]),Y8(h0[1]),Y8(h0[3]),Y8(h0[1]),Y8(h0[2]),Y8(h0[3])}function u0(Q0){K.push(Y[Q0*3+0]),K.push(Y[Q0*3+1]),K.push(Y[Q0*3+2])}function Y8(Q0){Z.push(Q0.x),Z.push(Q0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return SU(Q,$,J)}static fromJSON(J,Q){let $=[];for(let Z=0,W=J.shapes.length;Z<W;Z++){let X=Q[J.shapes[Z]];$.push(X)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new n$[K.type]().fromJSON(K);return new j7($,J.options)}}var TU={generateTopUV:function(J,Q,$,K,Z){let W=Q[$*3],X=Q[$*3+1],Y=Q[K*3],U=Q[K*3+1],H=Q[Z*3],N=Q[Z*3+1];return[new o(W,X),new o(Y,U),new o(H,N)]},generateSideWallUV:function(J,Q,$,K,Z,W){let X=Q[$*3],Y=Q[$*3+1],U=Q[$*3+2],H=Q[K*3],N=Q[K*3+1],q=Q[K*3+2],G=Q[Z*3],E=Q[Z*3+1],k=Q[Z*3+2],z=Q[W*3],O=Q[W*3+1],D=Q[W*3+2];if(Math.abs(Y-N)<Math.abs(X-H))return[new o(X,1-U),new o(H,1-q),new o(G,1-k),new o(z,1-D)];else return[new o(Y,1-U),new o(N,1-q),new o(E,1-k),new o(O,1-D)]}};function SU(J,Q,$){if($.shapes=[],Array.isArray(J))for(let K=0,Z=J.length;K<Z;K++){let W=J[K];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class j9 extends AJ{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,K=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(K,Z,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new j9(J.radius,J.detail)}}class f7 extends y8{constructor(J=[new o(0,-0.5),new o(0.5,0),new o(0,0.5)],Q=12,$=0,K=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:K},Q=Math.floor(Q),K=r0(K,0,Math.PI*2);let Z=[],W=[],X=[],Y=[],U=[],H=1/Q,N=new w,q=new o,G=new w,E=new w,k=new w,z=0,O=0;for(let D=0;D<=J.length-1;D++)switch(D){case 0:z=J[D+1].x-J[D].x,O=J[D+1].y-J[D].y,G.x=O*1,G.y=-z,G.z=O*0,k.copy(G),G.normalize(),Y.push(G.x,G.y,G.z);break;case J.length-1:k.normalize(),Y.push(k.x,k.y,k.z);break;default:z=J[D+1].x-J[D].x,O=J[D+1].y-J[D].y,G.x=O*1,G.y=-z,G.z=O*0,E.copy(G),G.x+=k.x,G.y+=k.y,G.z+=k.z,G.normalize(),Y.push(G.x,G.y,G.z),k.copy(E)}for(let D=0;D<=Q;D++){let P=$+D*H*K,B=Math.sin(P),A=Math.cos(P);for(let _=0;_<=J.length-1;_++){N.x=J[_].x*B,N.y=J[_].y,N.z=J[_].x*A,W.push(N.x,N.y,N.z),q.x=D/Q,q.y=_/(J.length-1),X.push(q.x,q.y);let V=Y[3*_+0]*B,F=Y[3*_+1],R=Y[3*_+0]*A;U.push(V,F,R)}}for(let D=0;D<Q;D++)for(let P=0;P<J.length-1;P++){let B=P+D*J.length,A=B,_=B+J.length,V=B+J.length+1,F=B+1;Z.push(A,_,F),Z.push(V,F,_)}this.setIndex(Z),this.setAttribute("position",new H8(W,3)),this.setAttribute("uv",new H8(X,2)),this.setAttribute("normal",new H8(U,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f7(J.points,J.segments,J.phiStart,J.phiLength)}}class s6 extends AJ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],K=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,K,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new s6(J.radius,J.detail)}}class f9 extends y8{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,W=Q/2,X=Math.floor($),Y=Math.floor(K),U=X+1,H=Y+1,N=J/X,q=Q/Y,G=[],E=[],k=[],z=[];for(let O=0;O<H;O++){let D=O*q-W;for(let P=0;P<U;P++){let B=P*N-Z;E.push(B,-D,0),k.push(0,0,1),z.push(P/X),z.push(1-O/Y)}}for(let O=0;O<Y;O++)for(let D=0;D<X;D++){let P=D+U*O,B=D+U*(O+1),A=D+1+U*(O+1),_=D+1+U*O;G.push(P,B,_),G.push(B,A,_)}this.setIndex(G),this.setAttribute("position",new H8(E,3)),this.setAttribute("normal",new H8(k,3)),this.setAttribute("uv",new H8(z,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f9(J.width,J.height,J.widthSegments,J.heightSegments)}}class i6 extends y8{constructor(J=0.5,Q=1,$=32,K=1,Z=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:Z,thetaLength:W},$=Math.max(3,$),K=Math.max(1,K);let X=[],Y=[],U=[],H=[],N=J,q=(Q-J)/K,G=new w,E=new o;for(let k=0;k<=K;k++){for(let z=0;z<=$;z++){let O=Z+z/$*W;G.x=N*Math.cos(O),G.y=N*Math.sin(O),Y.push(G.x,G.y,G.z),U.push(0,0,1),E.x=(G.x/Q+1)/2,E.y=(G.y/Q+1)/2,H.push(E.x,E.y)}N+=q}for(let k=0;k<K;k++){let z=k*($+1);for(let O=0;O<$;O++){let D=O+z,P=D,B=D+$+1,A=D+$+2,_=D+1;X.push(P,B,_),X.push(B,A,_)}}this.setIndex(X),this.setAttribute("position",new H8(Y,3)),this.setAttribute("normal",new H8(U,3)),this.setAttribute("uv",new H8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i6(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class Q9 extends y8{constructor(J=1,Q=32,$=16,K=0,Z=Math.PI*2,W=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:Z,thetaStart:W,thetaLength:X},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(W+X,Math.PI),U=0,H=[],N=new w,q=new w,G=[],E=[],k=[],z=[];for(let O=0;O<=$;O++){let D=[],P=O/$,B=W+P*X,A=J*Math.cos(B),_=Math.sqrt(J*J-A*A),V=0;if(O===0&&W===0)V=0.5/Q;else if(O===$&&Y===Math.PI)V=-0.5/Q;for(let F=0;F<=Q;F++){let R=F/Q,I=K+R*Z;N.x=-_*Math.cos(I),N.y=A,N.z=_*Math.sin(I),E.push(N.x,N.y,N.z),q.copy(N).normalize(),k.push(q.x,q.y,q.z),z.push(R+V,1-P),D.push(U++)}H.push(D)}for(let O=0;O<$;O++)for(let D=0;D<Q;D++){let P=H[O][D+1],B=H[O][D],A=H[O+1][D],_=H[O+1][D+1];if(O!==0||W>0)G.push(P,B,_);if(O!==$-1||Y<Math.PI)G.push(B,A,_)}this.setIndex(G),this.setAttribute("position",new H8(E,3)),this.setAttribute("normal",new H8(k,3)),this.setAttribute("uv",new H8(z,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q9(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class y9 extends y8{constructor(J=1,Q=0.4,$=12,K=48,Z=Math.PI*2,W=0,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:Z,thetaStart:W,thetaLength:X},$=Math.floor($),K=Math.floor(K);let Y=[],U=[],H=[],N=[],q=new w,G=new w,E=new w;for(let k=0;k<=$;k++){let z=W+k/$*X;for(let O=0;O<=K;O++){let D=O/K*Z;G.x=(J+Q*Math.cos(z))*Math.cos(D),G.y=(J+Q*Math.cos(z))*Math.sin(D),G.z=Q*Math.sin(z),U.push(G.x,G.y,G.z),q.x=J*Math.cos(D),q.y=J*Math.sin(D),E.subVectors(G,q).normalize(),H.push(E.x,E.y,E.z),N.push(O/K),N.push(k/$)}}for(let k=1;k<=$;k++)for(let z=1;z<=K;z++){let O=(K+1)*k+z-1,D=(K+1)*(k-1)+z-1,P=(K+1)*(k-1)+z,B=(K+1)*k+z;Y.push(O,D,B),Y.push(D,P,B)}this.setIndex(Y),this.setAttribute("position",new H8(U,3)),this.setAttribute("normal",new H8(H,3)),this.setAttribute("uv",new H8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function o6(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(xW(Z))if(Z.isRenderTargetTexture)d0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if(xW(Z[0])){let W=[];for(let X=0,Y=Z.length;X<Y;X++)W[X]=Z[X].clone();Q[$][K]=W}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function $9(J){let Q={};for(let $=0;$<J.length;$++){let K=o6(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function xW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function jU(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function GZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return X8.workingColorSpace}var tX={clone:o6,merge:$9},fU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yU=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class G6 extends s9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fU,this.fragmentShader=yU,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=o6(J.uniforms),this.uniformsGroups=jU(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let W=this.uniforms[K].value;if(W&&W.isTexture)Q.uniforms[K]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[K]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[K]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[K]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[K]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[K]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[K]={type:"m4",value:W.toArray()};else Q.uniforms[K]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new n0().setHex(K.value);break;case"v2":this.uniforms[$].value=new o().fromArray(K.value);break;case"v3":this.uniforms[$].value=new w().fromArray(K.value);break;case"v4":this.uniforms[$].value=new C8().fromArray(K.value);break;case"m3":this.uniforms[$].value=new o0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new O8().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class qZ extends G6{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class W0 extends s9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new n0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new l8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class cQ extends s9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new n0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new l8,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class FZ extends s9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class DZ extends s9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function O7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function EQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class a6{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let W;Q:{K:if(!(J<K)){for(let X=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(Z=K,K=Q[++$],J<K)break J}W=Q.length;break Q}if(!(J>=Z)){let X=Q[1];if(J<X)$=2,Z=X;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}W=$,$=0;break Q}break $}while($<W){let X=$+W>>>1;if(J<Q[X])W=X;else $=X+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let W=0;W!==K;++W)Q[W]=$[Z+W];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class EZ extends a6{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,W=J+1,X=K[Z],Y=K[W];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,X=2*Q-$;break;case 2402:Z=K.length-2,X=Q+K[Z]-K[Z+1];break;default:Z=J,X=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,Y=2*$-Q;break;case 2402:W=1,Y=$+K[1]-K[0];break;default:W=J-1,Y=Q}let U=($-Q)*0.5,H=this.valueSize;this._weightPrev=U/(Q-X),this._weightNext=U/(Y-$),this._offsetPrev=Z*H,this._offsetNext=W*H}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,H=this._offsetPrev,N=this._offsetNext,q=this._weightPrev,G=this._weightNext,E=($-Q)/(K-Q),k=E*E,z=k*E,O=-q*z+2*q*k-q*E,D=(1+q)*z+(-1.5-2*q)*k+(-0.5+q)*E+1,P=(-1-G)*z+(1.5+G)*k+0.5*E,B=G*z-G*k;for(let A=0;A!==X;++A)Z[A]=O*W[H+A]+D*W[U+A]+P*W[Y+A]+B*W[N+A];return Z}}class OZ extends a6{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,H=($-Q)/(K-Q),N=1-H;for(let q=0;q!==X;++q)Z[q]=W[U+q]*N+W[Y+q]*H;return Z}}class kZ extends a6{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class RZ extends a6{interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,H=this.inTangents,N=this.outTangents;if(!H||!N){let E=($-Q)/(K-Q),k=1-E;for(let z=0;z!==X;++z)Z[z]=W[U+z]*k+W[Y+z]*E;return Z}let q=X*2,G=J-1;for(let E=0;E!==X;++E){let k=W[U+E],z=W[Y+E],O=G*q+E*2,D=N[O],P=N[O+1],B=J*q+E*2,A=H[B],_=H[B+1],V=bU($,Q,D,A,K);Z[E]=eX(V,k,P,_,z)}return Z}}function eX(J,Q,$,K,Z){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*K+J*J*J*Z}function vU(J,Q,$,K,Z){let W=1-J;return 3*W*W*($-Q)+6*W*J*(K-$)+3*J*J*(Z-K)}function bU(J,Q,$,K,Z){let W=(J-Q)/(Z-Q);for(let X=0;X<8;X++){let Y=eX(W,Q,$,K,Z)-J;if(Math.abs(Y)<0.0000000001)break;let U=vU(W,Q,$,K,Z);if(Math.abs(U)<0.0000000001)break;W=Math.max(0,Math.min(1,W-Y/U))}return W}class B9{constructor(J,Q,$,K){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=O7(Q,this.TimeBufferType),this.values=O7($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:O7(J.times,Array),values:O7(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(EQ(J.settings))$.settings={inTangents:O7(J.settings.inTangents,Array),outTangents:O7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new kZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new OZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new EZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new RZ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return d0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J;if(EQ(this.settings))gW(this.settings.inTangents,J),gW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(EQ(this.settings))pW(this.settings.inTangents,J),pW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,W=K-1;while(Z!==K&&$[Z]<J)++Z;while(W!==-1&&$[W]>Q)--W;if(++W,Z!==0||W!==K){if(Z>=W)W=Math.max(W,1),Z=W-1;let X=this.getValueSize();this.times=$.slice(Z,W),this.values=this.values.slice(Z*X,W*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)p0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)p0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let X=0;X!==Z;X++){let Y=$[X];if(typeof Y==="number"&&isNaN(Y)){p0("KeyframeTrack: Time is not a valid number.",this,X,Y),J=!1;break}if(W!==null&&W>Y){p0("KeyframeTrack: Out of order keys.",this,X,Y,W),J=!1;break}W=Y}if(K!==void 0){if(AY(K))for(let X=0,Y=K.length;X!==Y;++X){let U=K[X];if(isNaN(U)){p0("KeyframeTrack: Value is not a valid number.",this,X,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,W=1;for(let X=1;X<Z;++X){let Y=!1,U=J[X],H=J[X+1];if(U!==H&&(X!==1||U!==J[0]))if(!K){let N=X*$,q=N-$,G=N+$;for(let E=0;E!==$;++E){let k=Q[N+E];if(k!==Q[q+E]||k!==Q[G+E]){Y=!0;break}}}else Y=!0;if(Y){if(X!==W){J[W]=J[X];let N=X*$,q=W*$;for(let G=0;G!==$;++G)Q[q+G]=Q[N+G]}++W}}if(Z>0){J[W]=J[Z];for(let X=Z*$,Y=W*$,U=0;U!==$;++U)Q[Y+U]=Q[X+U];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,EQ(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function gW(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Q}function pW(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}B9.prototype.ValueTypeName="";B9.prototype.TimeBufferType=Float32Array;B9.prototype.ValueBufferType=Float32Array;B9.prototype.DefaultInterpolation=2301;class r6 extends B9{constructor(J,Q,$){super(J,Q,$)}}r6.prototype.ValueTypeName="bool";r6.prototype.ValueBufferType=Array;r6.prototype.DefaultInterpolation=2300;r6.prototype.InterpolantFactoryMethodLinear=void 0;r6.prototype.InterpolantFactoryMethodSmooth=void 0;class VZ extends B9{constructor(J,Q,$,K){super(J,Q,$,K)}}VZ.prototype.ValueTypeName="color";class MZ extends B9{constructor(J,Q,$,K){super(J,Q,$,K)}}MZ.prototype.ValueTypeName="number";class LZ extends a6{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=($-Q)/(K-Q),U=J*X;for(let H=U+X;U!==H;U+=4)M9.slerpFlat(Z,0,W,U-X,W,U,Y);return Z}}class nQ extends B9{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new LZ(this.times,this.values,this.getValueSize(),J)}}nQ.prototype.ValueTypeName="quaternion";nQ.prototype.InterpolantFactoryMethodSmooth=void 0;class t6 extends B9{constructor(J,Q,$){super(J,Q,$)}}t6.prototype.ValueTypeName="string";t6.prototype.ValueBufferType=Array;t6.prototype.DefaultInterpolation=2300;t6.prototype.InterpolantFactoryMethodLinear=void 0;t6.prototype.InterpolantFactoryMethodSmooth=void 0;class zZ extends B9{constructor(J,Q,$,K){super(J,Q,$,K)}}zZ.prototype.ValueTypeName="vector";class BZ{constructor(J,Q,$){let K=this,Z=!1,W=0,X=0,Y=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(H){if(X++,Z===!1){if(K.onStart!==void 0)K.onStart(H,W,X)}Z=!0},this.itemEnd=function(H){if(W++,K.onProgress!==void 0)K.onProgress(H,W,X);if(W===X){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(H){if(K.onError!==void 0)K.onError(H)},this.resolveURL=function(H){if(H=H.normalize("NFC"),Y)return Y(H);return H},this.setURLModifier=function(H){return Y=H,this},this.addHandler=function(H,N){return U.push(H,N),this},this.removeHandler=function(H){let N=U.indexOf(H);if(N!==-1)U.splice(N,2);return this},this.getHandler=function(H){for(let N=0,q=U.length;N<q;N+=2){let G=U[N],E=U[N+1];if(G.global)G.lastIndex=0;if(G.test(H))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var J5=new BZ;class AZ{constructor(J){if(this.manager=J!==void 0?J:J5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}AZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class CJ extends c8{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new n0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class sQ extends CJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(c8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new n0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var l$=new O8,mW=new w,uW=new w;class iQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new o(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new O8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new h6,this._frameExtents=new o(1,1),this._viewportCount=1,this._viewports=[new C8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;mW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(mW),uW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(uW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,K){l$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(l$,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,W=K?K.z/Z.x:1,X=K?K.w/Z.y:1,Y=K?K.x/Z.x:0,U=K?K.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+Y,0,0.5*X,0,0.5*X+U,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+Y,0,0.5*X,0,0.5*X+U,0,0,0.5,0.5,0,0,0,1);Q.multiply(l$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var OQ=new w,kQ=new M9,p9=new w;class oQ extends c8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new O8,this.projectionMatrix=new O8,this.projectionMatrixInverse=new O8,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(OQ,kQ,p9),p9.x===1&&p9.y===1&&p9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(OQ,kQ,p9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let K=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(OQ,kQ,p9),p9.x===1&&p9.y===1&&p9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(OQ,kQ,p9.set(1,1,1)).invert();return K}clone(){return new this.constructor().copy(this)}}var R6=new w,dW=new o,lW=new o;class Y9 extends oQ{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=L7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(JJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return L7*2*Math.atan(Math.tan(JJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){R6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(R6.x,R6.y).multiplyScalar(-J/R6.z),R6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(R6.x,R6.y).multiplyScalar(-J/R6.z)}getViewSize(J,Q){return this.getViewBounds(J,dW,lW),Q.subVectors(lW,dW)}setViewOffset(J,Q,$,K,Z,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(JJ*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:U}=W;Z+=W.offsetX*K/Y,Q-=W.offsetY*$/U,K*=W.width/Y,$*=W.height/U}let X=this.filmOffset;if(X!==0)Z+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class Q5 extends iQ{constructor(){super(new Y9(90,1,0.5,500));this.isPointLightShadow=!0}}class y7 extends CJ{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new Q5}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class aQ extends oQ{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,W=$+J,X=K+Q,Y=K-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=U*this.view.offsetX,W=Z+U*this.view.width,X-=H*this.view.offsetY,Y=X-H*this.view.height}this.projectionMatrix.makeOrthographic(Z,W,X,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class $5 extends iQ{constructor(){super(new aQ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class IJ extends CJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(c8.DEFAULT_UP),this.updateMatrix(),this.target=new c8,this.shadow=new $5}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var k7=-90,R7=1;class _J extends c8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new Y9(k7,R7,J,Q);K.layers=this.layers,this.add(K);let Z=new Y9(k7,R7,J,Q);Z.layers=this.layers,this.add(Z);let W=new Y9(k7,R7,J,Q);W.layers=this.layers,this.add(W);let X=new Y9(k7,R7,J,Q);X.layers=this.layers,this.add(X);let Y=new Y9(k7,R7,J,Q);Y.layers=this.layers,this.add(Y);let U=new Y9(k7,R7,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,W,X,Y]=Q;for(let U of Q)this.remove(U);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,W,X,Y,U,H]=this.children,N=J.getRenderTarget(),q=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),E=J.xr.enabled;J.xr.enabled=!1;let k=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let z=!1;if(J.isWebGLRenderer===!0)z=J.state.buffers.depth.getReversed();else z=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,3,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),$.texture.mipmapsAutoUpdate=k,J.setRenderTarget($,5,K),z&&J.autoClear===!1)J.clearDepth();J.render(Q,H),J.setRenderTarget(N,q,G),J.xr.enabled=E,$.texture.needsPMREMUpdate=!0}}class PZ extends Y9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var CZ="\\[\\]\\.:\\/",hU=new RegExp("["+CZ+"]","g"),IZ="[^"+CZ+"]",xU="[^"+CZ.replace("\\.","")+"]",gU=/((?:WC+[\/:])*)/.source.replace("WC",IZ),pU=/(WCOD+)?/.source.replace("WCOD",xU),mU=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",IZ),uU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",IZ),dU=new RegExp("^"+gU+pU+mU+uU+"$"),lU=["material","materials","bones","map"],RQ=["__proto__","constructor","prototype"];class K5{constructor(J,Q,$){let K=$||V8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class V8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||V8.parseTrackName(Q),this.node=V8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new V8(J,Q,$);else return new V8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(hU,"")}static parseTrackName(J){let Q=dU.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(lU.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let W=0;W<Z.length;W++){let X=Z[W];if(X.name===Q||X.uuid===Q)return X;let Y=$(X.children);if(Y)return Y}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=V8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){d0("PropertyBinding: No target node found for track: "+this.path+".");return}if(RQ.includes($)||RQ.includes(Q.objectIndex)||RQ.includes(K)||RQ.includes(Z)){p0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){p0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){p0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){p0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let H=0;H<J.length;H++)if(J[H].name===U){U=H;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){p0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){p0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){p0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){p0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let W=J[K];if(W===void 0){let U=Q.nodeName;p0("PropertyBinding: Trying to update property for track: "+U+"."+K+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){p0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){p0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}if(W[Z]===void 0){p0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=Z}else if(W.fromArray!==void 0&&W.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))Y=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=K;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}V8.Composite=K5;V8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};V8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};V8.prototype.GetterByBindingType=[V8.prototype._getValue_direct,V8.prototype._getValue_array,V8.prototype._getValue_arrayElement,V8.prototype._getValue_toArray];V8.prototype.SetterByBindingTypeAndVersioning=[[V8.prototype._setValue_direct,V8.prototype._setValue_direct_setNeedsUpdate,V8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[V8.prototype._setValue_array,V8.prototype._setValue_array_setNeedsUpdate,V8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[V8.prototype._setValue_arrayElement,V8.prototype._setValue_arrayElement_setNeedsUpdate,V8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[V8.prototype._setValue_fromArray,V8.prototype._setValue_fromArray_setNeedsUpdate,V8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _F=new Float32Array(1);var cW=new O8;class rQ{constructor(J,Q,$=0,K=1/0){this.ray=new n6(J,Q),this.near=$,this.far=K,this.camera=null,this.layers=new VJ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else p0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return cW.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cW),this}intersectObject(J,Q=!0,$=[]){return o$(J,this,$,Q),$.sort(nW),$}intersectObjects(J,Q=!0,$=[]){for(let K=0,Z=J.length;K<Z;K++)o$(J[K],this,$,Q);return $.sort(nW),$}}function nW(J,Q){return J.distance-Q.distance}function o$(J,Q,$,K){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)Z=!1}if(Z===!0&&K===!0){let W=J.children;for(let X=0,Y=W.length;X<Y;X++)o$(W[X],Q,$,!0)}}class tQ{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,d0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class wJ{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=r0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(r0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Z5{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}class eQ extends n9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function _Z(J,Q,$,K){let Z=cU(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function cU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)d0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function C5(){let J=null,Q=!1,$=null,K=null;function Z(W,X){K=J.requestAnimationFrame(Z),$(W,X)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function nU(J){let Q=new WeakMap;function $(U,H){let{array:N,usage:q}=U,G=N.byteLength,E=J.createBuffer();J.bindBuffer(H,E),J.bufferData(H,N,q),U.onUploadCallback();let k;if(N instanceof Float32Array)k=J.FLOAT;else if(typeof Float16Array!=="undefined"&&N instanceof Float16Array)k=J.HALF_FLOAT;else if(N instanceof Uint16Array)k=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)k=J.SHORT;else if(N instanceof Uint32Array)k=J.UNSIGNED_INT;else if(N instanceof Int32Array)k=J.INT;else if(N instanceof Int8Array)k=J.BYTE;else if(N instanceof Uint8Array)k=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)k=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:E,type:k,bytesPerElement:N.BYTES_PER_ELEMENT,version:U.version,size:G}}function K(U,H,N){let{array:q,updateRanges:G}=H;if(J.bindBuffer(N,U),G.length===0)J.bufferSubData(N,0,q);else{G.sort(Z);let E=0;for(let k=1;k<G.length;k++){let z=G[E],O=G[k];if(O.start<=z.start+z.count+1)z.count=Math.max(z.count,O.start+O.count-z.start);else++E,G[E]=O}G.length=E+1;for(let k=0,z=G.length;k<z;k++){let O=G[k];J.bufferSubData(N,O.start*q.BYTES_PER_ELEMENT,q,O.start,O.count)}H.clearUpdateRanges()}H.onUploadCallback()}function Z(U,H){return U.start-H.start}function W(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function X(U){if(U.isInterleavedBufferAttribute)U=U.data;let H=Q.get(U);if(H)J.deleteBuffer(H.buffer),Q.delete(U)}function Y(U,H){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let q=Q.get(U);if(!q||q.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let N=Q.get(U);if(N===void 0)Q.set(U,$(U,H));else if(N.version<U.version){if(N.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(N.buffer,U,H),N.version=U.version}}return{get:W,remove:X,update:Y}}var sU=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iU=`#ifdef USE_ALPHAHASH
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
#endif`,oU=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aU=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rU=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tU=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eU=`#ifdef USE_AOMAP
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
#endif`,JH=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QH=`#ifdef USE_BATCHING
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
#endif`,$H=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KH=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZH=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,WH=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XH=`#ifdef USE_IRIDESCENCE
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
#endif`,YH=`#ifdef USE_BUMPMAP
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
#endif`,UH=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,HH=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NH=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GH=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qH=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,FH=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,DH=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,EH=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,OH=`#define PI 3.141592653589793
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
} // validated`,kH=`vec3 transformedNormal = objectNormal;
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
#endif`,RH=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VH=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MH=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,LH=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zH="gl_FragColor = linearToOutputTexel( gl_FragColor );",BH=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AH=`#ifdef USE_ENVMAP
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
#endif`,PH=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,CH=`#ifdef USE_ENVMAP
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
#endif`,IH=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_H=`#ifdef USE_ENVMAP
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
#endif`,wH=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TH=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SH=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jH=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fH=`#ifdef USE_GRADIENTMAP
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
}`,yH=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vH=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hH=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xH=`#ifdef USE_ANISOTROPY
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
#endif`,gH=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mH=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dH=`PhysicalMaterial material;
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
#endif`,lH=`uniform sampler2D dfgLUT;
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
}`,cH=`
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
#endif`,nH=`#if defined( RE_IndirectDiffuse )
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
#endif`,sH=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iH=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,oH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eH=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$1=`#if defined( USE_POINTS_UV )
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
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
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
#endif`,H1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform float backgroundBlurriness;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,e1=`#if DEPTH_PACKING == 3200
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
}`,JN=`#define DISTANCE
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
}`,QN=`#define DISTANCE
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
}`,$N=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZN=`uniform float scale;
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
}`,WN=`uniform vec3 diffuse;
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
}`,XN=`#include <common>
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
}`,YN=`uniform vec3 diffuse;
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
}`,UN=`#define LAMBERT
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
}`,HN=`#define LAMBERT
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
}`,NN=`#define MATCAP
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
}`,GN=`#define MATCAP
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
}`,qN=`#define NORMAL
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
}`,FN=`#define NORMAL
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
}`,DN=`#define PHONG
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
}`,EN=`#define PHONG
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
}`,ON=`#define STANDARD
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
}`,kN=`#define STANDARD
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
}`,RN=`#define TOON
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
}`,VN=`#define TOON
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
}`,MN=`uniform float size;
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
}`,LN=`uniform vec3 diffuse;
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
}`,zN=`#include <common>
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
}`,BN=`uniform vec3 color;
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
}`,AN=`uniform float rotation;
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
}`,PN=`uniform vec3 diffuse;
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
}`,J8={alphahash_fragment:sU,alphahash_pars_fragment:iU,alphamap_fragment:oU,alphamap_pars_fragment:aU,alphatest_fragment:rU,alphatest_pars_fragment:tU,aomap_fragment:eU,aomap_pars_fragment:JH,batching_pars_vertex:QH,batching_vertex:$H,begin_vertex:KH,beginnormal_vertex:ZH,bsdfs:WH,iridescence_fragment:XH,bumpmap_pars_fragment:YH,clipping_planes_fragment:UH,clipping_planes_pars_fragment:HH,clipping_planes_pars_vertex:NH,clipping_planes_vertex:GH,color_fragment:qH,color_pars_fragment:FH,color_pars_vertex:DH,color_vertex:EH,common:OH,defaultnormal_vertex:kH,displacementmap_pars_vertex:RH,displacementmap_vertex:VH,emissivemap_fragment:MH,emissivemap_pars_fragment:LH,colorspace_fragment:zH,colorspace_pars_fragment:BH,envmap_fragment:AH,envmap_common_pars_fragment:PH,envmap_pars_fragment:CH,envmap_pars_vertex:IH,envmap_physical_pars_fragment:xH,envmap_vertex:_H,fog_vertex:wH,fog_pars_vertex:TH,fog_fragment:SH,fog_pars_fragment:jH,gradientmap_pars_fragment:fH,lightmap_pars_fragment:yH,lights_lambert_fragment:vH,lights_lambert_pars_fragment:bH,lights_pars_begin:hH,lights_toon_fragment:gH,lights_toon_pars_fragment:pH,lights_phong_fragment:mH,lights_phong_pars_fragment:uH,lights_physical_fragment:dH,lights_physical_pars_fragment:lH,lights_fragment_begin:cH,lights_fragment_maps:nH,lights_fragment_end:sH,lightprobes_pars_fragment:iH,logdepthbuf_fragment:oH,logdepthbuf_pars_fragment:aH,logdepthbuf_pars_vertex:rH,logdepthbuf_vertex:tH,map_fragment:eH,map_pars_fragment:J1,map_particle_fragment:Q1,map_particle_pars_fragment:$1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:Z1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:Y1,morphtarget_pars_vertex:U1,morphtarget_vertex:H1,normal_fragment_begin:N1,normal_fragment_maps:G1,normal_pars_fragment:q1,normal_pars_vertex:F1,normal_vertex:D1,normalmap_pars_fragment:E1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:k1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:V1,opaque_fragment:M1,packing:L1,premultiplied_alpha_fragment:z1,project_vertex:B1,dithering_fragment:A1,dithering_pars_fragment:P1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:w1,shadowmap_vertex:T1,shadowmask_pars_fragment:S1,skinbase_vertex:j1,skinning_pars_vertex:f1,skinning_vertex:y1,skinnormal_vertex:v1,specularmap_fragment:b1,specularmap_pars_fragment:h1,tonemapping_fragment:x1,tonemapping_pars_fragment:g1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:u1,uv_pars_vertex:d1,uv_vertex:l1,worldpos_vertex:c1,background_vert:n1,background_frag:s1,backgroundCube_vert:i1,backgroundCube_frag:o1,cube_vert:a1,cube_frag:r1,depth_vert:t1,depth_frag:e1,distance_vert:JN,distance_frag:QN,equirect_vert:$N,equirect_frag:KN,linedashed_vert:ZN,linedashed_frag:WN,meshbasic_vert:XN,meshbasic_frag:YN,meshlambert_vert:UN,meshlambert_frag:HN,meshmatcap_vert:NN,meshmatcap_frag:GN,meshnormal_vert:qN,meshnormal_frag:FN,meshphong_vert:DN,meshphong_frag:EN,meshphysical_vert:ON,meshphysical_frag:kN,meshtoon_vert:RN,meshtoon_frag:VN,points_vert:MN,points_frag:LN,shadow_vert:zN,shadow_frag:BN,sprite_vert:AN,sprite_frag:PN};class K$ extends L9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new xQ(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new I8(5,5,5),Z=new G6({name:"CubemapFromEquirect",uniforms:o6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:n8,blending:g6});Z.uniforms.tEquirect.value=Q;let W=new Z0(K,Z),X=Q.minFilter;if(Q.minFilter===I7)Q.minFilter=V9;return new _J(1,10,this).update(J,W),Q.minFilter=X,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,K);J.setRenderTarget(Z)}}class jZ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new _J(1,10,null),this._boxMesh=new Z0(new I8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===m6||J.mapping===L6){if(this._cubemapMaterial===null)this._cubemapMaterial=X5(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=W5(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let K=this._boxMesh,Z=this._cubeCamera;K.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),Z.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=X5(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=W5(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function $$(J,Q,$){return new K$(J,{minFilter:I7,generateMipmaps:Q,type:c9,colorSpace:lK,depthBuffer:$})}function b7(J,Q,$){return new G6({name:J,uniforms:Q,vertexShader:J8.cube_vert,fragmentShader:$,side:n8,blending:g6,depthTest:!1,depthWrite:!1})}function W5(J){return b7(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function X5(J){return b7(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var CN=256,Y5=256,IN=512;class I5{constructor(J){this._cubeMapGenerator=new jZ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let K=Q*9-1,Z=(K<0?Math.max(K+1,0):Math.pow(2,K))/64,W=Math.min(Math.max(kJ(6/Z),16),CN),X=Math.min(2*W,Y5),Y=2/X,U=2/W,H=Math.max(Math.sqrt(Math.max(Z*Z-U*U/3-Y*Y/6,0)),0.25*U);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=$$(W,!1,!1),$.texture.minFilter=V9;let N=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=_N();let q=this._blurMaterial.uniforms;return q.envMap.value=N.texture,q.falloff.value=-0.5/(H*H),q.level.value=Math.log2(N.width/X),q.sourceSize.value=X,q.radius.value=W>16?Math.ceil(4*H/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,K=J.mapping===m6||J.mapping===L6?Q[0].width||Q[0].image.width:Q.width/8,Z=Math.min(Math.max(kJ(K),Y5),IN);if(this._sourceTarget!==null&&this._sourceTarget.width!==Z)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=$$(Z,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function _N(){return b7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var V0={common:{diffuse:{value:new n0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new o0}},envmap:{envMap:{value:null},envMapRotation:{value:new o0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new o0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new o0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new o0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new o0},normalScale:{value:new o(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new o0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new o0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new o0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new o0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new n0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new n0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0},uvTransform:{value:new o0}},sprite:{diffuse:{value:new n0(16777215)},opacity:{value:1},center:{value:new o(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}}},o9={basic:{uniforms:$9([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.fog]),vertexShader:J8.meshbasic_vert,fragmentShader:J8.meshbasic_frag},lambert:{uniforms:$9([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new n0(0)},envMapIntensity:{value:1}}]),vertexShader:J8.meshlambert_vert,fragmentShader:J8.meshlambert_frag},phong:{uniforms:$9([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new n0(0)},specular:{value:new n0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J8.meshphong_vert,fragmentShader:J8.meshphong_frag},standard:{uniforms:$9([V0.common,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.roughnessmap,V0.metalnessmap,V0.fog,V0.lights,{emissive:{value:new n0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J8.meshphysical_vert,fragmentShader:J8.meshphysical_frag},toon:{uniforms:$9([V0.common,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.gradientmap,V0.fog,V0.lights,{emissive:{value:new n0(0)}}]),vertexShader:J8.meshtoon_vert,fragmentShader:J8.meshtoon_frag},matcap:{uniforms:$9([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,{matcap:{value:null}}]),vertexShader:J8.meshmatcap_vert,fragmentShader:J8.meshmatcap_frag},points:{uniforms:$9([V0.points,V0.fog]),vertexShader:J8.points_vert,fragmentShader:J8.points_frag},dashed:{uniforms:$9([V0.common,V0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J8.linedashed_vert,fragmentShader:J8.linedashed_frag},depth:{uniforms:$9([V0.common,V0.displacementmap]),vertexShader:J8.depth_vert,fragmentShader:J8.depth_frag},normal:{uniforms:$9([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,{opacity:{value:1}}]),vertexShader:J8.meshnormal_vert,fragmentShader:J8.meshnormal_frag},sprite:{uniforms:$9([V0.sprite,V0.fog]),vertexShader:J8.sprite_vert,fragmentShader:J8.sprite_frag},background:{uniforms:{uvTransform:{value:new o0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J8.background_vert,fragmentShader:J8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new o0}},vertexShader:J8.backgroundCube_vert,fragmentShader:J8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J8.cube_vert,fragmentShader:J8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J8.equirect_vert,fragmentShader:J8.equirect_frag},distance:{uniforms:$9([V0.common,V0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:J8.distance_vert,fragmentShader:J8.distance_frag},shadow:{uniforms:$9([V0.lights,V0.fog,{color:{value:new n0(0)},opacity:{value:1}}]),vertexShader:J8.shadow_vert,fragmentShader:J8.shadow_frag}};o9.physical={uniforms:$9([o9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new o0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new o0},clearcoatNormalScale:{value:new o(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new o0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new o0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new o0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new o0},sheen:{value:0},sheenColor:{value:new n0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new o0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new o0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new o0},transmissionSamplerSize:{value:new o},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new o0},attenuationDistance:{value:0},attenuationColor:{value:new n0(0)},specularColor:{value:new n0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new o0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new o0},anisotropyVector:{value:new o},anisotropyMap:{value:null},anisotropyMapTransform:{value:new o0}}]),vertexShader:J8.meshphysical_vert,fragmentShader:J8.meshphysical_frag};var J$={r:0,b:0,g:0},wN=new O8,_5=new o0;_5.set(-1,0,0,0,1,0,0,0,1);function TN(J,Q,$,K,Z,W){let X=new n0(0),Y=Z===!0?0:1,U,H,N=null,q=0,G=null,E=new WeakMap,k=null;function z(_){let V=_.isScene===!0?_.background:null;if(V&&V.isTexture){let F=V.mapping;if((F===m6||F===L6||F===FJ||F===DJ)&&_.backgroundBlurriness>0&&V.isPMREMTexture===!1)V=O(_);else V=Q.get(V)}return V}function O(_){let V=_.background,F=E.get(_);if(F===void 0)F={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){F.texture.removeEventListener("dispose",F.onTextureDispose),F.texture=null,F.renderTarget.dispose(),F.renderTarget=null}},E.set(_,F);let R=_.backgroundBlurriness;if(F.texture!==V||F.version!==V.pmremVersion||F.blurriness!==R){let I=V.image;if(!(I&&(V.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;if(k===null)k=new I5(J);if(F.renderTarget=k.fromTexture(V,R,F.renderTarget),F.texture!==V){if(F.texture!==null)F.texture.removeEventListener("dispose",F.onTextureDispose);V.addEventListener("dispose",F.onTextureDispose),F.texture=V}F.version=V.pmremVersion,F.blurriness=R}return F.renderTarget.texture}function D(_){let V=!1,F=z(_);if(F===null)B(X,Y);else if(F&&F.isColor)B(F,1),V=!0;let R=J.xr.getEnvironmentBlendMode();if(R==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(R==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||V)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function P(_,V){let F=z(V);if(F&&F.isCubeTexture){if(H===void 0)H=new Z0(new I8(1,1,1),new G6({name:"BackgroundCubeMaterial",uniforms:o6(o9.backgroundCube.uniforms),vertexShader:o9.backgroundCube.vertexShader,fragmentShader:o9.backgroundCube.fragmentShader,side:n8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),H.geometry.deleteAttribute("normal"),H.geometry.deleteAttribute("uv"),H.onBeforeRender=function(R,I,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(H.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(H);if(H.material.uniforms.envMap.value=F,H.material.uniforms.backgroundBlurriness.value=V.backgroundBlurriness,H.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,H.material.uniforms.backgroundRotation.value.setFromMatrix4(wN.makeRotationFromEuler(V.backgroundRotation)).transpose(),F.isRenderTargetTexture===!1)H.material.uniforms.backgroundRotation.value.premultiply(_5);if(H.material.toneMapped=X8.getTransfer(F.colorSpace)!==z8,N!==F||q!==F.version||G!==J.toneMapping)H.material.needsUpdate=!0,N=F,q=F.version,G=J.toneMapping;H.layers.enableAll(),_.unshift(H,H.geometry,H.material,0,0,null)}else if(F&&F.isTexture){if(U===void 0)U=new Z0(new f9(2,2),new G6({name:"BackgroundMaterial",uniforms:o6(o9.background.uniforms),vertexShader:o9.background.vertexShader,fragmentShader:o9.background.fragmentShader,side:P7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(U);if(U.material.uniforms.t2D.value=F,U.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,U.material.toneMapped=X8.getTransfer(F.colorSpace)!==z8,F.matrixAutoUpdate===!0)F.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(F.matrix),N!==F||q!==F.version||G!==J.toneMapping)U.material.needsUpdate=!0,N=F,q=F.version,G=J.toneMapping;U.layers.enableAll(),_.unshift(U,U.geometry,U.material,0,0,null)}}function B(_,V){_.getRGB(J$,GZ(J)),$.buffers.color.setClear(J$.r,J$.g,J$.b,V,W)}function A(){if(H!==void 0)H.geometry.dispose(),H.material.dispose(),H=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(E=new WeakMap,k!==null)k.dispose(),k=null}return{getClearColor:function(){return X},setClearColor:function(_,V=1){X.set(_),Y=V,B(X,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(_){Y=_,B(X,Y)},render:D,addToRenderList:P,dispose:A}}function SN(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=G(null),W=Z,X=!1;function Y(T,y,h,f,g){let n=!1,x=q(T,f,h,y);if(W!==x)W=x,H(W.object);if(n=E(T,f,h,g),n)k(T,f,h,g);if(g!==null)Q.update(g,J.ELEMENT_ARRAY_BUFFER);if(n||X){if(X=!1,A(T,y,h,f),g!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(g).buffer)}}function U(){return J.createVertexArray()}function H(T){return J.bindVertexArray(T)}function N(T){return J.deleteVertexArray(T)}function q(T,y,h,f){let g=f.wireframe===!0,n=K[y.id];if(n===void 0)n={},K[y.id]=n;let x=T.isInstancedMesh===!0?T.id:0,s=n[x];if(s===void 0)s={},n[x]=s;let l=s[h.id];if(l===void 0)l={},s[h.id]=l;let a=l[g];if(a===void 0)a=G(U()),l[g]=a;return a}function G(T){let y=[],h=[],f=[];for(let g=0;g<$;g++)y[g]=0,h[g]=0,f[g]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:h,attributeDivisors:f,object:T,attributes:{},index:null}}function E(T,y,h,f){let g=W.attributes,n=y.attributes,x=0,s=h.getAttributes();for(let l in s)if(s[l].location>=0){let I0=g[l],z0=n[l];if(z0===void 0){if(l==="instanceMatrix"&&T.instanceMatrix)z0=T.instanceMatrix;if(l==="instanceColor"&&T.instanceColor)z0=T.instanceColor}if(I0===void 0)return!0;if(I0.attribute!==z0)return!0;if(z0&&I0.data!==z0.data)return!0;x++}if(W.attributesNum!==x)return!0;if(W.index!==f)return!0;return!1}function k(T,y,h,f){let g={},n=y.attributes,x=0,s=h.getAttributes();for(let l in s)if(s[l].location>=0){let I0=n[l];if(I0===void 0){if(l==="instanceMatrix"&&T.instanceMatrix)I0=T.instanceMatrix;if(l==="instanceColor"&&T.instanceColor)I0=T.instanceColor}let z0={};if(z0.attribute=I0,I0&&I0.data)z0.data=I0.data;g[l]=z0,x++}W.attributes=g,W.attributesNum=x,W.index=f}function z(){let T=W.newAttributes;for(let y=0,h=T.length;y<h;y++)T[y]=0}function O(T){D(T,0)}function D(T,y){let{newAttributes:h,enabledAttributes:f,attributeDivisors:g}=W;if(h[T]=1,f[T]===0)J.enableVertexAttribArray(T),f[T]=1;if(g[T]!==y)J.vertexAttribDivisor(T,y),g[T]=y}function P(){let{newAttributes:T,enabledAttributes:y}=W;for(let h=0,f=y.length;h<f;h++)if(y[h]!==T[h])J.disableVertexAttribArray(h),y[h]=0}function B(T,y,h,f,g,n,x){if(x===!0)J.vertexAttribIPointer(T,y,h,g,n);else J.vertexAttribPointer(T,y,h,f,g,n)}function A(T,y,h,f){z();let g=f.attributes,n=h.getAttributes(),x=y.defaultAttributeValues;for(let s in n){let l=n[s];if(l.location>=0){let a=g[s];if(a===void 0){if(s==="instanceMatrix"&&T.instanceMatrix)a=T.instanceMatrix;if(s==="instanceColor"&&T.instanceColor)a=T.instanceColor}if(a!==void 0){let{normalized:I0,itemSize:z0}=a,e=Q.get(a);if(e===void 0)continue;let{buffer:X0,type:w0,bytesPerElement:b0}=e,v0=w0===J.INT||w0===J.UNSIGNED_INT||a.gpuType===YK;if(a.isInterleavedBufferAttribute){let B0=a.data,U8=B0.isInterleavedBuffer===!0?B0.stride:B0.itemSize,e0=a.offset;if(B0.isInstancedInterleavedBuffer||B0.isInstancedBufferAttribute){for(let u0=0;u0<l.locationSize;u0++)D(l.location+u0,B0.meshPerAttribute);if(T.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=B0.meshPerAttribute*B0.count}else for(let u0=0;u0<l.locationSize;u0++)O(l.location+u0);J.bindBuffer(J.ARRAY_BUFFER,X0);for(let u0=0;u0<l.locationSize;u0++)B(l.location+u0,z0/l.locationSize,w0,I0,U8*b0,(e0+z0/l.locationSize*u0)*b0,v0)}else{if(a.isInstancedBufferAttribute){for(let B0=0;B0<l.locationSize;B0++)D(l.location+B0,a.meshPerAttribute);if(T.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=a.meshPerAttribute*a.count}else for(let B0=0;B0<l.locationSize;B0++)O(l.location+B0);J.bindBuffer(J.ARRAY_BUFFER,X0);for(let B0=0;B0<l.locationSize;B0++)B(l.location+B0,z0/l.locationSize,w0,I0,z0*b0,z0/l.locationSize*B0*b0,v0)}}else if(x!==void 0){let I0=x[s];if(I0!==void 0)switch(I0.length){case 2:J.vertexAttrib2fv(l.location,I0);break;case 3:J.vertexAttrib3fv(l.location,I0);break;case 4:J.vertexAttrib4fv(l.location,I0);break;default:J.vertexAttrib1fv(l.location,I0)}}}}P()}function _(){I();for(let T in K){let y=K[T];for(let h in y){let f=y[h];for(let g in f){let n=f[g];for(let x in n)N(n[x].object),delete n[x];delete f[g]}}delete K[T]}}function V(T){if(K[T.id]===void 0)return;let y=K[T.id];for(let h in y){let f=y[h];for(let g in f){let n=f[g];for(let x in n)N(n[x].object),delete n[x];delete f[g]}}delete K[T.id]}function F(T){for(let y in K){let h=K[y];for(let f in h){let g=h[f];if(g[T.id]===void 0)continue;let n=g[T.id];for(let x in n)N(n[x].object),delete n[x];delete g[T.id]}}}function R(T){for(let y in K){let h=K[y],f=T.isInstancedMesh===!0?T.id:0,g=h[f];if(g===void 0)continue;for(let n in g){let x=g[n];for(let s in x)N(x[s].object),delete x[s];delete g[n]}if(delete h[f],Object.keys(h).length===0)delete K[y]}}function I(){if(j(),X=!0,W===Z)return;W=Z,H(W.object)}function j(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:I,resetDefaultState:j,dispose:_,releaseStatesOfGeometry:V,releaseStatesOfObject:R,releaseStatesOfProgram:F,initAttributes:z,enableAttribute:O,disableUnusedAttributes:P}}function jN(J,Q,$){let K;function Z(U){K=U}function W(U,H){J.drawArrays(K,U,H),$.update(H,K,1)}function X(U,H,N){if(N===0)return;J.drawArraysInstanced(K,U,H,N),$.update(H,K,N)}function Y(U,H,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,U,0,H,0,N);let G=0;for(let E=0;E<N;E++)G+=H[E];$.update(G,K,1)}this.setMode=Z,this.render=W,this.renderInstances=X,this.renderMultiDraw=Y}function fN(J,Q,$,K){let Z;function W(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let F=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function X(F){if(F!==X6&&K.convert(F)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(F){let R=F===c9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(F!==S9&&F!==l9&&!R&&K.convert(F)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(F){if(F==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";F="mediump"}if(F==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=$.precision!==void 0?$.precision:"highp",N=U(H);if(N!==H)d0("WebGLRenderer:",H,"not supported, using",N,"instead."),H=N;let q=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&q===!1;if($.reversedDepthBuffer===!0&&q===!1)d0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&q===!0)d0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let E=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),P=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),A=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),V=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:U,textureFormatReadable:X,textureTypeReadable:Y,precision:H,logarithmicDepthBuffer:G,reversedDepthBuffer:q,maxTextures:E,maxVertexTextures:k,maxTextureSize:z,maxCubemapSize:O,maxAttributes:D,maxVertexUniforms:P,maxVaryings:B,maxFragmentUniforms:A,maxSamples:_,samples:V}}function yN(J){let Q=this,$=null,K=0,Z=!1,W=!1,X=new R9,Y=new o0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(q,G){let E=q.length!==0||G||K!==0||Z;return Z=G,K=q.length,E},this.beginShadows=function(){W=!0,N(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(q,G){$=N(q,G,0)},this.setState=function(q,G,E){let{clippingPlanes:k,clipIntersection:z,clipShadows:O}=q,D=J.get(q);if(!Z||k===null||k.length===0||W&&!O)if(W)N(null);else H();else{let P=W?0:K,B=P*4,A=D.clippingState||null;U.value=A,A=N(k,G,B,E);for(let _=0;_!==B;++_)A[_]=$[_];D.clippingState=A,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=P}};function H(){if(U.value!==$)U.value=$,U.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function N(q,G,E,k){let z=q!==null?q.length:0,O=null;if(z!==0){if(O=U.value,k!==!0||O===null){let D=E+z*4,P=G.matrixWorldInverse;if(Y.getNormalMatrix(P),O===null||O.length<D)O=new Float32Array(D);for(let B=0,A=E;B!==z;++B,A+=4)X.copy(q[B]).applyMatrix4(P,Y),X.normal.toArray(O,A),O[A+3]=X.constant}U.value=O,U.needsUpdate=!0}return Q.numPlanes=z,Q.numIntersection=0,O}}var U5=256,vN=3,bN=20,w5=256,T5=16,hN=3,xN=new w,gN=new n0;class v7{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jZ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:W=256,position:X=xN}=Z,Y=this._renderer;this._setSize(W);let U=this._allocateTarget(),H=this._getSourceTarget(!0);if(Q>0)H.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:q,autoClearDepth:G,autoClearStencil:E}=Y,k=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,k===null)J.background=Y.getClearColor(gN);let z=new _J($,K,H);if(z.position.copy(X),z.update(Y,J),Y.autoClear=N,Y.autoClearColor=q,Y.autoClearDepth=G,Y.autoClearStencil=E,J.background=k,Q>0)H.texture.mipmapsAutoUpdate=!0,this._blur(U,Q);return this._applyPMREM(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(U5,kJ(J))}_fromTexture(J,Q){if(J.mapping===m6||J.mapping===L6)this._setSize(J.image.length===0?U5:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=$$(J,!1,!1),$=Math.log2(J)-vN;for(let K=0;K<=$;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=$$(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=pN(),this._integrationMaterial=mN();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/T5);for(let W=0;W<=$;W++){let X=v7.lodToRoughness(W,$);if(W>$-hN)Z.roughness.value=X,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let Y=X>0?Math.log2(Q)+0.5*Math.log2(6/(w5*Math.pow(X,4)))+0.5:0;K.roughness.value=X,K.lodBias.value=Y,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=uN();let $=this._blurMaterial,K=$.uniforms,Z=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=Z.texture,this._cubeMapGenerator.render(J,0,$),K.envMap.value=J.texture,this._cubeMapGenerator.render(Z,0,$)}}function pN(){return b7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${w5}u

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
	`)}function mN(){return b7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T5}},`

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
	`)}function uN(){return b7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bN}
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
	`)}function dN(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(G,E=!1){if(G===null||G===void 0)return null;if(E)return X(G);return W(G)}function W(G){if(G&&G.isTexture){let E=G.mapping;if(E===FJ||E===DJ)if(Q.has(G)){let k=Q.get(G).texture;return Y(k,G.mapping)}else{let k=G.image;if(k&&k.height>0){let z=new K$(k.height);return z.fromEquirectangularTexture(J,G),Q.set(G,z),G.addEventListener("dispose",H),Y(z.texture,G.mapping)}else return null}}return G}function X(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let E=G.mapping,k=E===FJ||E===DJ,z=E===m6||E===L6;if(k||z){let O=$.get(G),D=O!==void 0?O.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==D){if(K===null)K=new v7(J);return O=k?K.fromEquirectangular(G,O):K.fromCubemap(G,O),O.texture.pmremVersion=G.pmremVersion,$.set(G,O),O.texture}else if(O!==void 0)return O.texture;else{let P=G.image;if(k&&P&&P.height>0||z&&P&&U(P)){if(K===null)K=new v7(J);return O=k?K.fromEquirectangular(G):K.fromCubemap(G),O.texture.pmremVersion=G.pmremVersion,$.set(G,O),G.addEventListener("dispose",N),O.texture}else return null}}}return G}function Y(G,E){if(E===FJ)G.mapping=m6;else if(E===DJ)G.mapping=L6;return G}function U(G){let E=0,k=6;for(let z=0;z<k;z++)if(G[z]!==void 0)E++;return E===k}function H(G){let E=G.target;E.removeEventListener("dispose",H);let k=Q.get(E);if(k!==void 0)Q.delete(E),k.dispose()}function N(G){let E=G.target;E.removeEventListener("dispose",N);let k=$.get(E);if(k!==void 0)$.delete(E),k.dispose()}function q(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:q}}function lN(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)u9("WebGLRenderer: "+K+" extension not supported.");return Z}}}function cN(J,Q,$,K){let Z={},W=new WeakMap,X=new FinalizationRegistry((k)=>delete Z[k]);function Y(k){U(k.target)}function U(k){if(k.index!==null)Q.remove(k.index);for(let O in k.attributes)Q.remove(k.attributes[O]);k.removeEventListener("dispose",Y),delete Z[k.id],X.unregister(k);let z=W.get(k);if(z)Q.remove(z),W.delete(k);if(K.releaseStatesOfGeometry(k),k.isInstancedBufferGeometry===!0)delete k._maxInstanceCount;$.memory.geometries--}function H(k,z){if(Z[z.id]!==void 0)return z;return z.addEventListener("dispose",Y),Z[z.id]=new WeakRef(z),X.register(z,z.id,z),$.memory.geometries++,z}function N(k){let z=k.attributes;for(let O in z)Q.update(z[O],J.ARRAY_BUFFER)}function q(k){let z=k.index,O=k.attributes.position,D=0;if(O===void 0)return;let P=z!==null?z.count:O.count-1,A=new(O.count>=65535?jQ:SQ)(Math.ceil(P/3)*6,1),_=A.array;if(z!==null){let F=z.array;D=z.version;for(let R=0,I=0;R<P;R+=3){let j=F[R+0],T=F[R+1],y=F[R+2];_[I++]=j,_[I++]=T,_[I++]=T,_[I++]=y,_[I++]=y,_[I++]=j}}else{D=O.version;for(let F=0,R=0;F<P;F+=3){let I=F+0,j=F+1,T=F+2;_[R++]=I,_[R++]=j,_[R++]=j,_[R++]=T,_[R++]=T,_[R++]=I}}A.version=D;let V=W.get(k);if(V)Q.remove(V);W.set(k,A)}function G(k){let z=W.get(k);if(z){let O=k.index;if(O!==null){if(z.version<O.version)q(k)}}else q(k);return W.get(k)}function E(){for(let k in Z){let z=Z[k].deref();if(z!==void 0)U(z)}}return{get:H,update:N,getWireframeAttribute:G,dispose:E}}function nN(J,Q,$){let K;function Z(q){K=q}let W,X;function Y(q){W=q.type,X=q.bytesPerElement}function U(q,G){J.drawElements(K,G,W,q*X),$.update(G,K,1)}function H(q,G,E){if(E===0)return;J.drawElementsInstanced(K,G,W,q*X,E),$.update(G,K,E)}function N(q,G,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,G,0,W,q,0,E);let z=0;for(let O=0;O<E;O++)z+=G[O];$.update(z,K,1)}this.setMode=Z,this.setIndex=Y,this.render=U,this.renderInstances=H,this.renderMultiDraw=N}function sN(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(W,X,Y){switch($.calls++,X){case J.TRIANGLES:$.triangles+=Y*(W/3);break;case J.LINES:$.lines+=Y*(W/2);break;case J.LINE_STRIP:$.lines+=Y*(W-1);break;case J.LINE_LOOP:$.lines+=Y*W;break;case J.POINTS:$.points+=Y*W;break;default:p0("WebGLInfo: Unknown draw mode:",X);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function iN(J,Q,$){let K=new WeakMap,Z=new C8;function W(X,Y,U){let H=X.morphTargetInfluences,N=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,q=N!==void 0?N.length:0,G=K.get(Y);if(G===void 0||G.count!==q){let I=function(){F.dispose(),K.delete(Y),Y.removeEventListener("dispose",I)};if(G!==void 0)G.texture.dispose();let E=Y.morphAttributes.position!==void 0,k=Y.morphAttributes.normal!==void 0,z=Y.morphAttributes.color!==void 0,O=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],P=Y.morphAttributes.color||[],B=0;if(E===!0)B=1;if(k===!0)B=2;if(z===!0)B=3;let A=Y.attributes.position.count*B,_=1;if(A>Q.maxTextureSize)_=Math.ceil(A/Q.maxTextureSize),A=Q.maxTextureSize;let V=new Float32Array(A*_*4*q),F=new TQ(V,A,_,q);F.type=l9,F.needsUpdate=!0;let R=B*4;for(let j=0;j<q;j++){let T=O[j],y=D[j],h=P[j],f=A*_*4*j;for(let g=0;g<T.count;g++){let n=g*R;if(E===!0)Z.fromBufferAttribute(T,g),V[f+n+0]=Z.x,V[f+n+1]=Z.y,V[f+n+2]=Z.z,V[f+n+3]=0;if(k===!0)Z.fromBufferAttribute(y,g),V[f+n+4]=Z.x,V[f+n+5]=Z.y,V[f+n+6]=Z.z,V[f+n+7]=0;if(z===!0)Z.fromBufferAttribute(h,g),V[f+n+8]=Z.x,V[f+n+9]=Z.y,V[f+n+10]=Z.z,V[f+n+11]=h.itemSize===4?Z.w:1}}G={count:q,texture:F,size:new o(A,_)},K.set(Y,G),Y.addEventListener("dispose",I)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let E=0;for(let z=0;z<H.length;z++)E+=H[z];let k=Y.morphTargetsRelative?1:1-E;U.getUniforms().setValue(J,"morphTargetBaseInfluence",k),U.getUniforms().setValue(J,"morphTargetInfluences",H)}U.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),U.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:W}}function oN(J,Q,$,K,Z){let W=new WeakMap;function X(H){let N=Z.render.frame,q=H.geometry,G=Q.get(H,q);if(W.get(G)!==N)Q.update(G),W.set(G,N);if(H.isInstancedMesh){if(H.hasEventListener("dispose",U)===!1)H.addEventListener("dispose",U);if(W.get(H)!==N){if($.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)$.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,N)}}if(H.isSkinnedMesh){let E=H.skeleton;if(W.get(E)!==N)E.update(),W.set(E,N)}return G}function Y(){W=new WeakMap}function U(H){let N=H.target;if(N.removeEventListener("dispose",U),K.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:X,dispose:Y}}var aN={[JK]:"LINEAR_TONE_MAPPING",[QK]:"REINHARD_TONE_MAPPING",[$K]:"CINEON_TONE_MAPPING",[qJ]:"ACES_FILMIC_TONE_MAPPING",[ZK]:"AGX_TONE_MAPPING",[WK]:"NEUTRAL_TONE_MAPPING",[KK]:"CUSTOM_TONE_MAPPING"};function rN(J,Q,$,K,Z,W){let X=new L9(Q,$,{type:J,depthBuffer:Z,stencilBuffer:W,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,U=null,H=null,N=new y8;N.setAttribute("position",new H8([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new H8([0,2,0,0,2,0],2));let q=new qZ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new Z0(N,q),E=new aQ(-1,1,1,-1,0,1),k=null,z=null,O=!1,D,P=null,B=[],A=!1,_=performance.now();this.setSize=function(V,F){if(X.setSize(V,F),Y!==null)Y.setSize(V,F);if(U!==null)U.setSize(V,F);for(let R=0;R<B.length;R++){let I=B[R];if(I.setSize)I.setSize(V,F)}},this.setEffects=function(V){B=V,A=B.length>0&&B[0].isRenderPass===!0;let{width:F,height:R}=X;if(B.length>0&&Y===null)Y=new L9(F,R,{type:c9,depthBuffer:!1,stencilBuffer:!1}),U=new L9(F,R,{type:c9,depthBuffer:!1,stencilBuffer:!1});let I=Z===!0&&B.some((j)=>j.needsDepthTexture===!0);if(I!==(X.depthTexture!==null)){if(I===!0&&H===null){if(H=new P6(F,R),W===!0)H.format=Y6,H.type=u6}X.dispose(),X.depthTexture=I?H:null,X.resolveDepthBuffer=I,X.storeMultisampledDepthBuffer=I}for(let j=0;j<B.length;j++){let T=B[j];if(T.setSize)T.setSize(F,R);if(I&&T.needsDepthTexture===!0&&T.setDepthTexture)T.setDepthTexture(H)}},this.begin=function(V,F){if(O)return!1;if(V.toneMapping===d9&&B.length===0)return!1;if(P=F,F!==null){let{width:R,height:I}=F;if(X.width!==R||X.height!==I)this.setSize(R,I)}if(A===!1)V.setRenderTarget(X);return D=V.toneMapping,V.toneMapping=d9,!0},this.hasRenderPass=function(){return A},this.end=function(V){V.toneMapping=D,O=!0;let F=performance.now(),R=(F-_)/1000;_=F;let I=X,j=Y;for(let T=0;T<B.length;T++){let y=B[T];if(y.enabled===!1)continue;if(y.render(V,j,I,R),y.needsSwap!==!1)I=j,j=j===Y?U:Y}if(k!==V.outputColorSpace||z!==V.toneMapping){if(k=V.outputColorSpace,z=V.toneMapping,q.defines={},X8.getTransfer(k)===z8)q.defines.SRGB_TRANSFER="";let T=aN[z];if(T)q.defines[T]="";q.needsUpdate=!0}q.uniforms.tDiffuse.value=I.texture,V.setRenderTarget(P),V.render(G,E),P=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(X.dispose(),Y!==null)Y.dispose();if(U!==null)U.dispose();if(H!==null)H.dispose();N.dispose(),q.dispose()}}var S5=new i8,j5=new P6(1,1),f5=new gQ(1),y5=new TQ,v5=new $Z,b5=new xQ,H5=[],N5=[],G5=new Float32Array(16),q5=new Float32Array(9),F5=new Float32Array(4);function h7(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,W=H5[Z];if(W===void 0)W=new Float32Array(Z),H5[Z]=W;if(Q!==0){K.toArray(W,0);for(let X=1,Y=0;X!==Q;++X)Y+=$,J[X].toArray(W,Y)}return W}function p8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function m8(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function Z$(J,Q){let $=N5[Q];if($===void 0)$=new Int32Array(Q),N5[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function tN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function eN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(p8($,Q))return;J.uniform2fv(this.addr,Q),m8($,Q)}}function JG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(p8($,Q))return;J.uniform3fv(this.addr,Q),m8($,Q)}}function QG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(p8($,Q))return;J.uniform4fv(this.addr,Q),m8($,Q)}}function $G(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(p8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),m8($,Q)}else{if(p8($,K))return;F5.set(K),J.uniformMatrix2fv(this.addr,!1,F5),m8($,K)}}function KG(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(p8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),m8($,Q)}else{if(p8($,K))return;q5.set(K),J.uniformMatrix3fv(this.addr,!1,q5),m8($,K)}}function ZG(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(p8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),m8($,Q)}else{if(p8($,K))return;G5.set(K),J.uniformMatrix4fv(this.addr,!1,G5),m8($,K)}}function WG(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function XG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(p8($,Q))return;J.uniform2iv(this.addr,Q),m8($,Q)}}function YG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(p8($,Q))return;J.uniform3iv(this.addr,Q),m8($,Q)}}function UG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(p8($,Q))return;J.uniform4iv(this.addr,Q),m8($,Q)}}function HG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function NG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(p8($,Q))return;J.uniform2uiv(this.addr,Q),m8($,Q)}}function GG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(p8($,Q))return;J.uniform3uiv(this.addr,Q),m8($,Q)}}function qG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(p8($,Q))return;J.uniform4uiv(this.addr,Q),m8($,Q)}}function W$(J){if(J.version===0)J.compareFunction=iK,J.needsUpdate=!0;return J}function FG(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=W$(j5);else W=S5;$.setTexture2D(Q||W,Z)}function DG(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||v5,Z)}function EG(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=W$(f5);else W=b5;$.setTextureCube(Q||W,Z)}function OG(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||y5,Z)}function kG(J){switch(J){case 5126:return tN;case 35664:return eN;case 35665:return JG;case 35666:return QG;case 35674:return $G;case 35675:return KG;case 35676:return ZG;case 5124:case 35670:return WG;case 35667:case 35671:return XG;case 35668:case 35672:return YG;case 35669:case 35673:return UG;case 5125:return HG;case 36294:return NG;case 36295:return GG;case 36296:return qG;case 35678:case 36198:case 36298:case 36306:case 35682:return FG;case 35679:case 36299:case 36307:return DG;case 35680:case 36300:case 36308:case 36293:return EG;case 36289:case 36303:case 36311:case 36292:return OG}}function RG(J,Q){J.uniform1fv(this.addr,Q)}function VG(J,Q){let $=h7(Q,this.size,2);J.uniform2fv(this.addr,$)}function MG(J,Q){let $=h7(Q,this.size,3);J.uniform3fv(this.addr,$)}function LG(J,Q){let $=h7(Q,this.size,4);J.uniform4fv(this.addr,$)}function zG(J,Q){let $=h7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function BG(J,Q){let $=h7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function AG(J,Q){let $=h7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function PG(J,Q){J.uniform1iv(this.addr,Q)}function CG(J,Q){J.uniform2iv(this.addr,Q)}function IG(J,Q){J.uniform3iv(this.addr,Q)}function _G(J,Q){J.uniform4iv(this.addr,Q)}function wG(J,Q){J.uniform1uiv(this.addr,Q)}function TG(J,Q){J.uniform2uiv(this.addr,Q)}function SG(J,Q){J.uniform3uiv(this.addr,Q)}function jG(J,Q){J.uniform4uiv(this.addr,Q)}function fG(J,Q,$){let K=this.cache,Z=Q.length,W=Z$($,Z);if(!p8(K,W))J.uniform1iv(this.addr,W),m8(K,W);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=W$(j5);else X=S5;for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||X,W[Y])}function yG(J,Q,$){let K=this.cache,Z=Q.length,W=Z$($,Z);if(!p8(K,W))J.uniform1iv(this.addr,W),m8(K,W);for(let X=0;X!==Z;++X)$.setTexture3D(Q[X]||v5,W[X])}function vG(J,Q,$){let K=this.cache,Z=Q.length,W=Z$($,Z);if(!p8(K,W))J.uniform1iv(this.addr,W),m8(K,W);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=W$(f5);else X=b5;for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||X,W[Y])}function bG(J,Q,$){let K=this.cache,Z=Q.length,W=Z$($,Z);if(!p8(K,W))J.uniform1iv(this.addr,W),m8(K,W);for(let X=0;X!==Z;++X)$.setTexture2DArray(Q[X]||y5,W[X])}function hG(J){switch(J){case 5126:return RG;case 35664:return VG;case 35665:return MG;case 35666:return LG;case 35674:return zG;case 35675:return BG;case 35676:return AG;case 5124:case 35670:return PG;case 35667:case 35671:return CG;case 35668:case 35672:return IG;case 35669:case 35673:return _G;case 5125:return wG;case 36294:return TG;case 36295:return SG;case 36296:return jG;case 35678:case 36198:case 36298:case 36306:case 35682:return fG;case 35679:case 36299:case 36307:return yG;case 35680:case 36300:case 36308:case 36293:return vG;case 36289:case 36303:case 36311:case 36292:return bG}}class h5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=kG(Q.type)}}class x5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=hG(Q.type)}}class g5{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,W=K.length;Z!==W;++Z){let X=K[Z];X.setValue(J,Q[X.id],$)}}}var wZ=/(\w+)(\])?(\[|\.)?/g;function D5(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function xG(J,Q,$){let K=J.name,Z=K.length;wZ.lastIndex=0;while(!0){let W=wZ.exec(K),X=wZ.lastIndex,Y=W[1],U=W[2]==="]",H=W[3];if(U)Y=Y|0;if(H===void 0||H==="["&&X+2===Z){D5($,H===void 0?new h5(Y,J,Q):new x5(Y,J,Q));break}else{let q=$.map[Y];if(q===void 0)q=new g5(Y),D5($,q);$=q}}}class jJ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let X=J.getActiveUniform(Q,W),Y=J.getUniformLocation(Q,X.name);xG(X,Y,this)}let K=[],Z=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(W);else Z.push(W);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,W=Q.length;Z!==W;++Z){let X=Q[Z],Y=$[X.id];if(Y.needsUpdate!==!1)X.setValue(J,Y.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let W=J[K];if(W.id in Q)$.push(W)}return $}}function E5(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var gG=37297,pG=0;function mG(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let X=Z;X<W;X++){let Y=X+1;K.push(`${Y===Q?">":" "} ${Y}: ${$[X]}`)}return K.join(`
`)}var O5=new o0;function uG(J){X8._getMatrix(O5,X8.workingColorSpace,J);let Q=`mat3( ${O5.elements.map(($)=>$.toFixed(4))} )`;switch(X8.getTransfer(J)){case cK:return[Q,"LinearTransferOETF"];case z8:return[Q,"sRGBTransferOETF"];default:return d0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function k5(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(K&&W==="")return"";let X=/ERROR: 0:(\d+)/.exec(W);if(X){let Y=parseInt(X[1]);return $.toUpperCase()+`

`+W+`

`+mG(J.getShaderSource(Q),Y)}else return W}function dG(J,Q){let $=uG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lG={[JK]:"Linear",[QK]:"Reinhard",[$K]:"Cineon",[qJ]:"ACESFilmic",[ZK]:"AgX",[WK]:"Neutral",[KK]:"Custom"};function cG(J,Q){let $=lG[Q];if($===void 0)return d0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var Q$=new w;function nG(){X8.getLuminanceCoefficients(Q$);let J=Q$.x.toFixed(4),Q=Q$.y.toFixed(4),$=Q$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function sG(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(SJ).join(`
`)}function iG(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function oG(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let W=J.getActiveAttrib(Q,Z),X=W.name,Y=1;if(W.type===J.FLOAT_MAT2)Y=2;if(W.type===J.FLOAT_MAT3)Y=3;if(W.type===J.FLOAT_MAT4)Y=4;$[X]={type:W.type,location:J.getAttribLocation(Q,X),locationSize:Y}}return $}function SJ(J){return J!==""}function R5(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function V5(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var aG=/^[ \t]*#include +<([\w\d./]+)>/gm;function SZ(J){return J.replace(aG,rG)}function rG(J,Q){let $=J8[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return SZ($)}var tG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M5(J){return J.replace(tG,eG)}function eG(J,Q,$,K){let Z="";for(let W=parseInt(Q);W<parseInt($);W++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return Z}function L5(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var Jq={[NJ]:"SHADOWMAP_TYPE_PCF",[A7]:"SHADOWMAP_TYPE_VSM"};function Qq(J){return Jq[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $q={[L6]:"ENVMAP_MODE_REFRACTION"};function Kq(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return $q[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zq={[BX]:"ENVMAP_BLENDING_MULTIPLY",[AX]:"ENVMAP_BLENDING_MIX",[PX]:"ENVMAP_BLENDING_ADD"};function Wq(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return Zq[J.combine]||"ENVMAP_BLENDING_NONE"}function Xq(J,Q,$,K){let Z=J.getContext(),W=$.defines,X=$.vertexShader,Y=$.fragmentShader,U=Qq($),H=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=Kq($),q=Wq($),G=sG($),E=iG(W),k=Z.createProgram(),z,O,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(z=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,E].filter(SJ).join(`
`),z.length>0)z+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,E].filter(SJ).join(`
`),O.length>0)O+=`
`}else z=[L5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,E,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(SJ).join(`
`),O=[L5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,E,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+H:"",$.envMap?"#define "+N:"",$.envMap?"#define "+q:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==d9?"#define TONE_MAPPING":"",$.toneMapping!==d9?J8.tonemapping_pars_fragment:"",$.toneMapping!==d9?cG("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",J8.colorspace_pars_fragment,dG("linearToOutputTexel",$.outputColorSpace),nG(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(SJ).join(`
`);if(X=SZ(X),X=R5(X,$),X=V5(X,$),Y=SZ(Y),Y=R5(Y,$),Y=V5(Y,$),X=M5(X),Y=M5(Y),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,z=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+z,O=["#define varying in",$.glslVersion===oK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===oK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let P=D+z+X,B=D+O+Y,A=E5(Z,Z.VERTEX_SHADER,P),_=E5(Z,Z.FRAGMENT_SHADER,B);if(Z.attachShader(k,A),Z.attachShader(k,_),$.index0AttributeName!==void 0)Z.bindAttribLocation(k,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(k,0,"position");Z.linkProgram(k);function V(j){if(J.debug.checkShaderErrors){let T=Z.getProgramInfoLog(k)||"",y=Z.getShaderInfoLog(A)||"",h=Z.getShaderInfoLog(_)||"",f=T.trim(),g=y.trim(),n=h.trim(),x=!0,s=!0;if(Z.getProgramParameter(k,Z.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,k,A,_);else{let l=k5(Z,A,"vertex"),a=k5(Z,_,"fragment");p0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(k,Z.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+f+`
`+l+`
`+a)}else if(f!=="")d0("WebGLProgram: Program Info Log:",f);else if(g===""||n==="")s=!1;if(s)j.diagnostics={runnable:x,programLog:f,vertexShader:{log:g,prefix:z},fragmentShader:{log:n,prefix:O}}}Z.deleteShader(A),Z.deleteShader(_),F=new jJ(Z,k),R=oG(Z,k)}let F;this.getUniforms=function(){if(F===void 0)V(this);return F};let R;this.getAttributes=function(){if(R===void 0)V(this);return R};let I=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(I===!1)I=Z.getProgramParameter(k,gG);return I},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(k),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=pG++,this.cacheKey=Q,this.usedTimes=1,this.program=k,this.vertexShader=A,this.fragmentShader=_,this}var Yq=0;class p5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new m5(J),Q.set(J,$);return $}}class m5{constructor(J){this.id=Yq++,this.code=J,this.usedTimes=0}}function Uq(J){return J===l6||J===IQ||J===_Q}function Hq(J,Q,$,K,Z,W){let X=new VJ,Y=new p5,U=new Set,H=[],N=new Map,q=K.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(F){if(U.add(F),F===0)return"uv";return`uv${F}`}function k(F,R,I,j,T,y){let h=j.fog,f=T.geometry,g=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?j.environment:null,n=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,x=Q.get(F.envMap||g,n),s=G[F.type],l=K.precision;if(F.precision!==null){if(l=K.getMaxPrecision(F.precision),l!==F.precision)d0("WebGLProgram.getParameters:",F.precision,"not supported, using",l,"instead.")}let a=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,I0=a!==void 0?a.length:0,z0=0;if(f.morphAttributes.position!==void 0)z0=1;if(f.morphAttributes.normal!==void 0)z0=2;if(f.morphAttributes.color!==void 0)z0=3;let e,X0,w0,b0;if(s){let R0=o9[s];e=R0.vertexShader,X0=R0.fragmentShader}else{e=F.vertexShader,X0=F.fragmentShader;let R0=Y.getVertexShaderStage(F),$8=Y.getFragmentShaderStage(F);Y.update(F,R0,$8),w0=R0.id,b0=$8.id}let v0=J.getRenderTarget(),B0=J.state.buffers.depth.getReversed(),U8=T.isInstancedMesh===!0,e0=T.isBatchedMesh===!0,u0=!!F.map,Y8=!!F.matcap,Q0=!!x,U0=Q0&&x.isPMREMTexture===!0,N0=!!F.aoMap,A0=!!F.lightMap,P0=!!F.bumpMap&&F.wireframe===!1,h0=!!F.normalMap,y0=!!F.displacementMap,K8=!!F.emissiveMap,Q8=!!F.metalnessMap,D8=!!F.roughnessMap,b=F.anisotropy>0,h8=F.clearcoat>0,a0=F.diffuseRoughness>0,S8=F.dispersion>0,F0=F.retroreflectivity>0,R8=F.iridescence>0,l0=F.sheen>0,s0=F.transmission>0,x8=b&&!!F.anisotropyMap,C=h8&&!!F.clearcoatMap,M=h8&&!!F.clearcoatNormalMap,p=h8&&!!F.clearcoatRoughnessMap,K0=a0&&!!F.diffuseRoughnessMap,J0=R8&&!!F.iridescenceMap,H0=R8&&!!F.iridescenceThicknessMap,D0=l0&&!!F.sheenColorMap,i=l0&&!!F.sheenRoughnessMap,t=!!F.specularMap,q0=!!F.specularColorMap,x0=!!F.specularIntensityMap,S=s0&&!!F.transmissionMap,r=s0&&!!F.thicknessMap,$0=!!F.gradientMap,Y0=!!F.alphaMap,k0=F.alphaTest>0,M0=!!F.alphaHash,C0=!!F.extensions,G0=d9;if(F.toneMapped){if(v0===null||v0.isXRRenderTarget===!0)G0=J.toneMapping}let t0=U0?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,f0={shaderID:s,shaderType:F.type,shaderName:F.name,vertexShader:e,fragmentShader:X0,defines:F.defines,customVertexShaderID:w0,customFragmentShaderID:b0,isRawShaderMaterial:F.isRawShaderMaterial===!0,glslVersion:F.glslVersion,precision:l,batching:e0,batchingColor:e0&&T._colorsTexture!==null,instancing:U8,instancingColor:U8&&T.instanceColor!==null,instancingMorph:U8&&T.morphTexture!==null,outputColorSpace:v0===null?J.outputColorSpace:v0.isXRRenderTarget===!0?v0.texture.colorSpace:X8.workingColorSpace,alphaToCoverage:!!F.alphaToCoverage,map:u0,matcap:Y8,envMap:Q0,envMapMode:Q0&&x.mapping,envMapPMREM:U0,envMapMaxLod:U0?t0.length-1:null,envMapSize:U0?t0[0].width:null,aoMap:N0,lightMap:A0,bumpMap:P0,normalMap:h0,displacementMap:y0,emissiveMap:K8,normalMapObjectSpace:h0&&F.normalMapType===vX,normalMapTangentSpace:h0&&F.normalMapType===dK,packedNormalMap:h0&&F.normalMapType===dK&&Uq(F.normalMap.format),metalnessMap:Q8,roughnessMap:D8,anisotropy:b,anisotropyMap:x8,clearcoat:h8,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:p,diffuseRoughness:a0,diffuseRoughnessMap:K0,dispersion:S8,retroreflection:F0,iridescence:R8,iridescenceMap:J0,iridescenceThicknessMap:H0,sheen:l0,sheenColorMap:D0,sheenRoughnessMap:i,specularMap:t,specularColorMap:q0,specularIntensityMap:x0,transmission:s0,transmissionMap:S,thicknessMap:r,gradientMap:$0,opaque:F.transparent===!1&&F.blending===GJ&&F.alphaToCoverage===!1,alphaMap:Y0,alphaTest:k0,alphaHash:M0,combine:F.combine,mapUv:u0&&E(F.map.channel),aoMapUv:N0&&E(F.aoMap.channel),lightMapUv:A0&&E(F.lightMap.channel),bumpMapUv:P0&&E(F.bumpMap.channel),normalMapUv:h0&&E(F.normalMap.channel),displacementMapUv:y0&&E(F.displacementMap.channel),emissiveMapUv:K8&&E(F.emissiveMap.channel),metalnessMapUv:Q8&&E(F.metalnessMap.channel),roughnessMapUv:D8&&E(F.roughnessMap.channel),anisotropyMapUv:x8&&E(F.anisotropyMap.channel),clearcoatMapUv:C&&E(F.clearcoatMap.channel),clearcoatNormalMapUv:M&&E(F.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:p&&E(F.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K0&&E(F.diffuseRoughnessMap.channel),iridescenceMapUv:J0&&E(F.iridescenceMap.channel),iridescenceThicknessMapUv:H0&&E(F.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&E(F.sheenColorMap.channel),sheenRoughnessMapUv:i&&E(F.sheenRoughnessMap.channel),specularMapUv:t&&E(F.specularMap.channel),specularColorMapUv:q0&&E(F.specularColorMap.channel),specularIntensityMapUv:x0&&E(F.specularIntensityMap.channel),transmissionMapUv:S&&E(F.transmissionMap.channel),thicknessMapUv:r&&E(F.thicknessMap.channel),alphaMapUv:Y0&&E(F.alphaMap.channel),vertexTangents:!!f.attributes.tangent&&(h0||b),vertexNormals:!!f.attributes.normal,vertexColors:F.vertexColors,vertexAlphas:F.vertexColors===!0&&!!f.attributes.color&&f.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!f.attributes.uv&&(u0||Y0),fog:!!h,useFog:F.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:F.wireframe===!1&&(F.flatShading===!0||f.attributes.normal===void 0&&h0===!1&&(F.isMeshLambertMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isMeshPhysicalMaterial)),sizeAttenuation:F.sizeAttenuation===!0,logarithmicDepthBuffer:q,reversedDepthBuffer:B0,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:f.attributes.position!==void 0,morphTargets:f.morphAttributes.position!==void 0,morphNormals:f.morphAttributes.normal!==void 0,morphColors:f.morphAttributes.color!==void 0,morphTargetsCount:I0,morphTextureStride:z0,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:y.filter((R0)=>R0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:F.dithering,shadowMapEnabled:J.shadowMap.enabled&&I.length>0,shadowMapType:J.shadowMap.type,toneMapping:G0,decodeVideoTexture:u0&&F.map.isVideoTexture===!0&&X8.getTransfer(F.map.colorSpace)===z8,decodeVideoTextureEmissive:K8&&F.emissiveMap.isVideoTexture===!0&&X8.getTransfer(F.emissiveMap.colorSpace)===z8,premultipliedAlpha:F.premultipliedAlpha,doubleSided:F.side===J9,flipSided:F.side===n8,useDepthPacking:F.depthPacking>=0,depthPacking:F.depthPacking||0,index0AttributeName:F.index0AttributeName,extensionClipCullDistance:C0&&F.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(C0&&F.extensions.multiDraw===!0||e0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:F.customProgramCacheKey()};return f0.vertexUv1s=U.has(1),f0.vertexUv2s=U.has(2),f0.vertexUv3s=U.has(3),U.clear(),f0}function z(F){let R=[];if(F.shaderID)R.push(F.shaderID);else R.push(F.customVertexShaderID),R.push(F.customFragmentShaderID);if(F.defines!==void 0)for(let I in F.defines)R.push(I),R.push(F.defines[I]);if(F.isRawShaderMaterial===!1)O(R,F),D(R,F);return R.push(F.customProgramCacheKey),R.join()}function O(F,R){F.push(R.precision),F.push(R.outputColorSpace),F.push(R.envMapMode),F.push(R.envMapPMREM),F.push(R.envMapMaxLod),F.push(R.envMapSize),F.push(R.mapUv),F.push(R.alphaMapUv),F.push(R.lightMapUv),F.push(R.aoMapUv),F.push(R.bumpMapUv),F.push(R.normalMapUv),F.push(R.displacementMapUv),F.push(R.emissiveMapUv),F.push(R.metalnessMapUv),F.push(R.roughnessMapUv),F.push(R.anisotropyMapUv),F.push(R.clearcoatMapUv),F.push(R.clearcoatNormalMapUv),F.push(R.clearcoatRoughnessMapUv),F.push(R.diffuseRoughnessMapUv),F.push(R.iridescenceMapUv),F.push(R.iridescenceThicknessMapUv),F.push(R.sheenColorMapUv),F.push(R.sheenRoughnessMapUv),F.push(R.specularMapUv),F.push(R.specularColorMapUv),F.push(R.specularIntensityMapUv),F.push(R.transmissionMapUv),F.push(R.thicknessMapUv),F.push(R.combine),F.push(R.fogExp2),F.push(R.sizeAttenuation),F.push(R.morphTargetsCount),F.push(R.numSunLights),F.push(R.numDirLights),F.push(R.numPointLights),F.push(R.numSpotLights),F.push(R.numSpotLightMaps),F.push(R.numHemiLights),F.push(R.numRectAreaLights),F.push(R.numSunLightShadows),F.push(R.numDirLightShadows),F.push(R.numPointLightShadows),F.push(R.numSpotLightShadows),F.push(R.numSpotLightShadowsWithMaps),F.push(R.numLightProbeGrids),F.push(R.shadowMapType),F.push(R.toneMapping),F.push(R.numClippingPlanes),F.push(R.numClipIntersection),F.push(R.depthPacking)}function D(F,R){if(X.disableAll(),R.instancing)X.enable(0);if(R.instancingColor)X.enable(1);if(R.instancingMorph)X.enable(2);if(R.matcap)X.enable(3);if(R.envMap)X.enable(4);if(R.normalMapObjectSpace)X.enable(5);if(R.normalMapTangentSpace)X.enable(6);if(R.clearcoat)X.enable(7);if(R.iridescence)X.enable(8);if(R.alphaTest)X.enable(9);if(R.vertexColors)X.enable(10);if(R.vertexAlphas)X.enable(11);if(R.vertexUv1s)X.enable(12);if(R.vertexUv2s)X.enable(13);if(R.vertexUv3s)X.enable(14);if(R.vertexTangents)X.enable(15);if(R.anisotropy)X.enable(16);if(R.alphaHash)X.enable(17);if(R.batching)X.enable(18);if(R.dispersion)X.enable(19);if(R.retroreflection)X.enable(24);if(R.diffuseRoughness)X.enable(25);if(R.batchingColor)X.enable(20);if(R.gradientMap)X.enable(21);if(R.packedNormalMap)X.enable(22);if(R.vertexNormals)X.enable(23);if(F.push(X.mask),X.disableAll(),R.fog)X.enable(0);if(R.useFog)X.enable(1);if(R.flatShading)X.enable(2);if(R.logarithmicDepthBuffer)X.enable(3);if(R.reversedDepthBuffer)X.enable(4);if(R.skinning)X.enable(5);if(R.morphTargets)X.enable(6);if(R.morphNormals)X.enable(7);if(R.morphColors)X.enable(8);if(R.premultipliedAlpha)X.enable(9);if(R.shadowMapEnabled)X.enable(10);if(R.doubleSided)X.enable(11);if(R.flipSided)X.enable(12);if(R.useDepthPacking)X.enable(13);if(R.dithering)X.enable(14);if(R.transmission)X.enable(15);if(R.sheen)X.enable(16);if(R.opaque)X.enable(17);if(R.pointsUvs)X.enable(18);if(R.decodeVideoTexture)X.enable(19);if(R.decodeVideoTextureEmissive)X.enable(20);if(R.alphaToCoverage)X.enable(21);if(R.numLightProbeGrids>0)X.enable(22);if(R.hasPositionAttribute)X.enable(23);F.push(X.mask)}function P(F){let R=G[F.type],I;if(R){let j=o9[R];I=tX.clone(j.uniforms)}else I=F.uniforms;return I}function B(F,R){let I=N.get(R);if(I!==void 0)++I.usedTimes;else I=new Xq(J,R,F,Z),H.push(I),N.set(R,I);return I}function A(F){if(--F.usedTimes===0){let R=H.indexOf(F);H[R]=H[H.length-1],H.pop(),N.delete(F.cacheKey),F.destroy()}}function _(F){Y.remove(F)}function V(){Y.dispose()}return{getParameters:k,getProgramCacheKey:z,getUniforms:P,acquireProgram:B,releaseProgram:A,releaseShaderCache:_,programs:H,dispose:V}}function Nq(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let Y=J.get(X);if(Y===void 0)Y={},J.set(X,Y);return Y}function K(X){J.delete(X)}function Z(X,Y,U){J.get(X)[Y]=U}function W(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:W}}function Gq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function z5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function B5(){let J=[],Q=0,$=[],K=[],Z=[];function W(){Q=0,$.length=0,K.length=0,Z.length=0}function X(G){let E=0;if(G.isInstancedMesh)E+=2;if(G.isSkinnedMesh)E+=1;return E}function Y(G,E,k,z,O,D){let P=J[Q];if(P===void 0)P={id:G.id,object:G,geometry:E,material:k,materialVariant:X(G),groupOrder:z,renderOrder:G.renderOrder,z:O,group:D},J[Q]=P;else P.id=G.id,P.object=G,P.geometry=E,P.material=k,P.materialVariant=X(G),P.groupOrder=z,P.renderOrder=G.renderOrder,P.z=O,P.group=D;return Q++,P}function U(G,E,k,z,O,D,P){if(P.reversedDepth===!0)O=-O;let B=Y(G,E,k,z,O,D);if(k.transmission>0)K.push(B);else if(k.transparent===!0)Z.push(B);else $.push(B)}function H(G,E,k,z,O,D){let P=Y(G,E,k,z,O,D);if(k.transmission>0)K.unshift(P);else if(k.transparent===!0)Z.unshift(P);else $.unshift(P)}function N(G,E){if($.length>1)$.sort(G||Gq);if(K.length>1)K.sort(E||z5);if(Z.length>1)Z.sort(E||z5)}function q(){for(let G=Q,E=J.length;G<E;G++){let k=J[G];if(k.id===null)break;k.id=null,k.object=null,k.geometry=null,k.material=null,k.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:W,push:U,unshift:H,finish:q,sort:N}}function qq(){let J=new WeakMap;function Q(K,Z){let W=J.get(K),X;if(W===void 0)X=new B5,J.set(K,[X]);else if(Z>=W.length)X=new B5,W.push(X);else X=W[Z];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function Fq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new w,color:new n0};break;case"SpotLight":$={position:new w,direction:new w,color:new n0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new w,color:new n0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new w,skyColor:new n0,groundColor:new n0};break;case"RectAreaLight":$={color:new n0,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Q.id]=$,$}}}function Dq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var Eq=0;function Oq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function kq(J){let Q=new Fq,$=Dq(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Z=new w,W=new O8,X=new O8;function Y(H){let N=0,q=0,G=0,E=0,k=0,z=0,O=0,D=0,P=0,B=0,A=0,_=0,V=0,F=0,R=0,I=0;H.sort(Oq);for(let T=0,y=H.length;T<y;T++){let h=H[T],f=h.color,g=h.intensity,n=h.distance,x=null;if(h.shadow&&h.shadow.map)if(h.shadow.map.texture.format===l6)x=h.shadow.map.texture;else x=h.shadow.map.depthTexture||h.shadow.map.texture;if(h.isAmbientLight)N+=f.r*g,q+=f.g*g,G+=f.b*g;else if(h.isSunLight){let s=Q.get(h);if(s.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let l=h.shadow,a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize.copy(l.mapSize).multiply(l.getFrameExtents()),K.sunShadow[k]=a,K.sunShadowMap[k]=x;let I0=l.getViewportCount();for(let z0=0;z0<I0;z0++)K.sunShadowMatrix[z+z0]=l.getMatrix(z0),K.sunShadowCascade[z+z0]=l._cascadeData[z0];z+=I0,k++}K.sun[E]=s,E++}else if(h.isDirectionalLight){let s=Q.get(h);if(s.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let l=h.shadow,a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize=l.mapSize,K.directionalShadow[O]=a,K.directionalShadowMap[O]=x,K.directionalShadowMatrix[O]=h.shadow.matrix,_++}K.directional[O]=s,O++}else if(h.isSpotLight){let s=Q.get(h);s.position.setFromMatrixPosition(h.matrixWorld),s.color.copy(f).multiplyScalar(g),s.distance=n,s.coneCos=Math.cos(h.angle),s.penumbraCos=Math.cos(h.angle*(1-h.penumbra)),s.decay=h.decay,K.spot[P]=s;let l=h.shadow;if(h.map){if(K.spotLightMap[R]=h.map,R++,l.updateMatrices(h),h.castShadow)I++}if(K.spotLightMatrix[P]=l.matrix,h.castShadow){let a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize=l.mapSize,K.spotShadow[P]=a,K.spotShadowMap[P]=x,F++}P++}else if(h.isRectAreaLight){let s=Q.get(h);s.color.copy(f).multiplyScalar(g),s.halfWidth.set(h.width*0.5,0,0),s.halfHeight.set(0,h.height*0.5,0),K.rectArea[B]=s,B++}else if(h.isPointLight){let s=Q.get(h);if(s.color.copy(h.color).multiplyScalar(h.intensity),s.distance=h.distance,s.decay=h.decay,h.castShadow){let l=h.shadow,a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize=l.mapSize,a.shadowCameraNear=l.camera.near,a.shadowCameraFar=l.camera.far,K.pointShadow[D]=a,K.pointShadowMap[D]=x,K.pointShadowMatrix[D]=h.shadow.matrix,V++}K.point[D]=s,D++}else if(h.isHemisphereLight){let s=Q.get(h);s.skyColor.copy(h.color).multiplyScalar(g),s.groundColor.copy(h.groundColor).multiplyScalar(g),K.hemi[A]=s,A++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=V0.LTC_FLOAT_1,K.rectAreaLTC2=V0.LTC_FLOAT_2;else K.rectAreaLTC1=V0.LTC_HALF_1,K.rectAreaLTC2=V0.LTC_HALF_2;K.ambient[0]=N,K.ambient[1]=q,K.ambient[2]=G;let j=K.hash;if(j.sunLength!==E||j.directionalLength!==O||j.pointLength!==D||j.spotLength!==P||j.rectAreaLength!==B||j.hemiLength!==A||j.numSunShadows!==k||j.numDirectionalShadows!==_||j.numPointShadows!==V||j.numSpotShadows!==F||j.numSpotMaps!==R)K.sun.length=E,K.directional.length=O,K.spot.length=P,K.rectArea.length=B,K.point.length=D,K.hemi.length=A,K.sunShadow.length=k,K.sunShadowMap.length=k,K.sunShadowMatrix.length=z,K.sunShadowCascade.length=z,K.directionalShadow.length=_,K.directionalShadowMap.length=_,K.directionalShadowMatrix.length=_,K.pointShadow.length=V,K.pointShadowMap.length=V,K.pointShadowMatrix.length=V,K.spotShadow.length=F,K.spotShadowMap.length=F,K.spotLightMatrix.length=F+R-I,K.spotLightMap.length=R,K.numSpotLightShadowsWithMaps=I,j.sunLength=E,j.directionalLength=O,j.pointLength=D,j.spotLength=P,j.rectAreaLength=B,j.hemiLength=A,j.numSunShadows=k,j.numDirectionalShadows=_,j.numPointShadows=V,j.numSpotShadows=F,j.numSpotMaps=R,K.version=Eq++}function U(H,N){let q=0,G=0,E=0,k=0,z=0,O=0,D=N.matrixWorldInverse;for(let P=0,B=H.length;P<B;P++){let A=H[P];if(A.isSunLight){let _=K.sun[q];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(D),q++}else if(A.isDirectionalLight){let _=K.directional[G];_.direction.setFromMatrixPosition(A.matrixWorld),Z.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(D),G++}else if(A.isSpotLight){let _=K.spot[k];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(D),_.direction.setFromMatrixPosition(A.matrixWorld),Z.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(D),k++}else if(A.isRectAreaLight){let _=K.rectArea[z];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(D),X.identity(),W.copy(A.matrixWorld),W.premultiply(D),X.extractRotation(W),_.halfWidth.set(A.width*0.5,0,0),_.halfHeight.set(0,A.height*0.5,0),_.halfWidth.applyMatrix4(X),_.halfHeight.applyMatrix4(X),z++}else if(A.isPointLight){let _=K.point[E];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(D),E++}else if(A.isHemisphereLight){let _=K.hemi[O];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(D),O++}}}return{setup:Y,setupView:U,state:K}}function A5(J){let Q=new kq(J),$=[],K=[],Z=[];function W(q){N.camera=q,$.length=0,K.length=0,Z.length=0}function X(q){if(q.isLightProbeGrid)Z.push(q);else $.push(q)}function Y(q){K.push(q)}function U(){Q.setup($),Z.sort((q,G)=>q.priority-G.priority||q.id-G.id)}function H(q){Q.setupView($,q)}let N={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:N,setupLights:U,setupLightsView:H,pushLight:X,pushShadow:Y}}function Rq(J){let Q=new WeakMap;function $(Z,W=0){let X=Q.get(Z),Y;if(X===void 0)Y=new A5(J),Q.set(Z,[Y]);else if(W>=X.length)Y=new A5(J),X.push(Y);else Y=X[W];return Y}function K(){Q=new WeakMap}return{get:$,dispose:K}}var Vq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mq=`uniform sampler2D shadow_pass;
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
}`,Lq=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],zq=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],P5=new O8,TJ=new w,TZ=new w;function Bq(J,Q,$){let K=new h6,Z=new o,W=new o,X=new C8,Y=new FZ,U=new DZ,H={},N=$.maxTextureSize,q={[P7]:n8,[n8]:P7,[J9]:J9},G=new G6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new o},radius:{value:4}},vertexShader:Vq,fragmentShader:Mq}),E=G.clone();E.defines.HORIZONTAL_PASS=1;let k=new y8;k.setAttribute("position",new H9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let z=new Z0(k,G),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=NJ;let D=this.type;this.render=function(V,F,R){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(V.length===0)return;if(this.type===MQ)d0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=NJ;let I=J.getRenderTarget(),j=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),y=J.state;if(y.setBlending(g6),y.buffers.depth.getReversed()===!0)y.buffers.color.setClear(0,0,0,0);else y.buffers.color.setClear(1,1,1,1);y.buffers.depth.setTest(!0),y.setScissorTest(!1);let h=D!==this.type;if(h)F.traverse(function(f){if(f.material)if(Array.isArray(f.material))f.material.forEach((g)=>g.needsUpdate=!0);else f.material.needsUpdate=!0});for(let f=0,g=V.length;f<g;f++){let n=V[f],x=n.shadow;if(x===void 0){d0("WebGLShadowMap:",n,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;Z.copy(x.mapSize);let s=x.getFrameExtents();if(Z.multiply(s),W.copy(x.mapSize),Z.x>N||Z.y>N){if(Z.x>N)W.x=Math.floor(N/s.x),Z.x=W.x*s.x,x.mapSize.x=W.x;if(Z.y>N)W.y=Math.floor(N/s.y),Z.y=W.y*s.y,x.mapSize.y=W.y}let l=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=l,x.map===null||h===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===A7){if(n.isPointLight){d0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new L9(Z.x,Z.y,{format:l6,type:c9,minFilter:V9,magFilter:V9,generateMipmaps:!1}),x.map.texture.name=n.name+".shadowMap",x.map.depthTexture=new P6(Z.x,Z.y,l9),x.map.depthTexture.name=n.name+".shadowMapDepth",x.map.depthTexture.format=d6,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=E9,x.map.depthTexture.magFilter=E9}else{if(n.isPointLight)x.map=new K$(Z.x),x.map.depthTexture=new gQ(Z.x,z6);else x.map=new L9(Z.x,Z.y),x.map.depthTexture=new P6(Z.x,Z.y,z6);if(x.map.depthTexture.name=n.name+".shadowMap",x.map.depthTexture.format=d6,this.type===NJ)x.map.depthTexture.compareFunction=l?sK:nK,x.map.depthTexture.minFilter=V9,x.map.depthTexture.magFilter=V9;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=E9,x.map.depthTexture.magFilter=E9}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==Z.x||x.map.height!==Z.y))x.map.setSize(Z.x,Z.y);let a=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(n.isPointLight!==!0)x.updateMatrices(n,R);let I0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:R.layers;for(let z0=0;z0<a;z0++){let e=x.getCamera(z0);if(n.isPointLight){let{camera:X0,matrix:w0}=x,b0=n.distance||X0.far;if(b0!==X0.far)X0.far=b0,X0.updateProjectionMatrix();TJ.setFromMatrixPosition(n.matrixWorld),X0.position.copy(TJ),TZ.copy(X0.position),TZ.add(Lq[z0]),X0.up.copy(zq[z0]),X0.lookAt(TZ),X0.updateMatrixWorld(),w0.makeTranslation(-TJ.x,-TJ.y,-TJ.z),P5.multiplyMatrices(X0.projectionMatrix,X0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(P5,X0.coordinateSystem,X0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,z0),J.clear();else{if(z0===0)J.setRenderTarget(x.map),J.clear();let X0=x.getViewport(z0);X.set(W.x*X0.x,W.y*X0.y,W.x*X0.z,W.y*X0.w),y.viewport(X)}K=x.getFrustum(z0),A(F,R,e,n,I0,this.type)}if(x.isPointLightShadow!==!0&&this.type===A7)P(x,R);x.needsUpdate=!1}D=this.type,O.needsUpdate=!1,J.setRenderTarget(I,j,T)};function P(V,F){let R=Q.update(z);if(G.defines.VSM_SAMPLES!==V.blurSamples)G.defines.VSM_SAMPLES=V.blurSamples,E.defines.VSM_SAMPLES=V.blurSamples,G.needsUpdate=!0,E.needsUpdate=!0;if(V.mapPass===null)V.mapPass=new L9(Z.x,Z.y,{format:l6,type:c9});else if(V.mapPass.width!==V.map.width||V.mapPass.height!==V.map.height)V.mapPass.setSize(V.map.width,V.map.height);G.uniforms.shadow_pass.value=V.map.depthTexture,G.uniforms.resolution.value.set(V.map.width,V.map.height),G.uniforms.radius.value=V.radius,J.setRenderTarget(V.mapPass),J.clear(),J.renderBufferDirect(F,null,R,G,z,null),E.uniforms.shadow_pass.value=V.mapPass.texture,E.uniforms.resolution.value.set(V.map.width,V.map.height),E.uniforms.radius.value=V.radius,J.setRenderTarget(V.map),J.clear(),J.renderBufferDirect(F,null,R,E,z,null)}function B(V,F,R,I){let j=null,T=R.isPointLight===!0?V.customDistanceMaterial:V.customDepthMaterial;if(T!==void 0)j=T;else if(j=R.isPointLight===!0?U:Y,J.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let y=j.uuid,h=F.uuid,f=H[y];if(f===void 0)f={},H[y]=f;let g=f[h];if(g===void 0)g=j.clone(),f[h]=g,F.addEventListener("dispose",_);j=g}if(j.visible=F.visible,j.wireframe=F.wireframe,I===A7)j.side=F.shadowSide!==null?F.shadowSide:F.side;else j.side=F.shadowSide!==null?F.shadowSide:q[F.side];if(j.alphaMap=F.alphaMap,j.alphaTest=F.alphaToCoverage===!0?0.5:F.alphaTest,j.map=F.map,j.clipShadows=F.clipShadows,j.clippingPlanes=F.clippingPlanes,j.clipIntersection=F.clipIntersection,j.displacementMap=F.displacementMap,j.displacementScale=F.displacementScale,j.displacementBias=F.displacementBias,j.wireframeLinewidth=F.wireframeLinewidth,j.linewidth=F.linewidth,R.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let y=J.properties.get(j);y.light=R}return j}function A(V,F,R,I,j,T){if(V.visible===!1)return;if(V.layers.test(j)&&(V.isMesh||V.isLine||V.isPoints)){if((V.castShadow||V.receiveShadow&&T===A7)&&(!V.frustumCulled||V.intersectsFrustum(K))){V.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,V.matrixWorld);let f=Q.update(V),g=V.material;if(Array.isArray(g)){let n=f.groups;for(let x=0,s=n.length;x<s;x++){let l=n[x],a=g[l.materialIndex];if(a&&a.visible){let I0=B(V,a,I,T);V.onBeforeShadow(J,V,F,R,f,I0,l),J.renderBufferDirect(R,null,f,I0,V,l),V.onAfterShadow(J,V,F,R,f,I0,l)}}}else if(g.visible){let n=B(V,g,I,T);V.onBeforeShadow(J,V,F,R,f,n,null),J.renderBufferDirect(R,null,f,n,V,null),V.onAfterShadow(J,V,F,R,f,n,null)}}}let h=V.children;for(let f=0,g=h.length;f<g;f++)A(h[f],F,R,I,j,T)}function _(V){V.target.removeEventListener("dispose",_);for(let R in H){let I=H[R],j=V.target.uuid;if(j in I)I[j].dispose(),delete I[j]}}}function Aq(J,Q){function $(){let S=!1,r=new C8,$0=null,Y0=new C8(0,0,0,0);return{setMask:function(k0){if($0!==k0&&!S)J.colorMask(k0,k0,k0,k0),$0=k0},setLocked:function(k0){S=k0},setClear:function(k0,M0,C0,G0,t0){if(t0===!0)k0*=G0,M0*=G0,C0*=G0;if(r.set(k0,M0,C0,G0),Y0.equals(r)===!1)J.clearColor(k0,M0,C0,G0),Y0.copy(r)},reset:function(){S=!1,$0=null,Y0.set(-1,0,0,0)}}}function K(){let S=!1,r=!1,$0=null,Y0=null,k0=null;return{setReversed:function(M0){if(r!==M0){let C0=Q.get("EXT_clip_control");if(M0)C0.clipControlEXT(C0.LOWER_LEFT_EXT,C0.ZERO_TO_ONE_EXT);else C0.clipControlEXT(C0.LOWER_LEFT_EXT,C0.NEGATIVE_ONE_TO_ONE_EXT);r=M0;let G0=k0;k0=null,this.setClear(G0)}},getReversed:function(){return r},setTest:function(M0){if(M0)B0(J.DEPTH_TEST);else U8(J.DEPTH_TEST)},setMask:function(M0){if($0!==M0&&!S)J.depthMask(M0),$0=M0},setFunc:function(M0){if(r)M0=lX[M0];if(Y0!==M0){switch(M0){case OX:J.depthFunc(J.NEVER);break;case kX:J.depthFunc(J.ALWAYS);break;case RX:J.depthFunc(J.LESS);break;case e$:J.depthFunc(J.LEQUAL);break;case VX:J.depthFunc(J.EQUAL);break;case MX:J.depthFunc(J.GEQUAL);break;case LX:J.depthFunc(J.GREATER);break;case zX:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Y0=M0}},setLocked:function(M0){S=M0},setClear:function(M0){if(k0!==M0){if(k0=M0,r)M0=1-M0;J.clearDepth(M0)}},reset:function(){S=!1,$0=null,Y0=null,k0=null,r=!1}}}function Z(){let S=!1,r=null,$0=null,Y0=null,k0=null,M0=null,C0=null,G0=null,t0=null;return{setTest:function(f0){if(!S)if(f0)B0(J.STENCIL_TEST);else U8(J.STENCIL_TEST)},setMask:function(f0){if(r!==f0&&!S)J.stencilMask(f0),r=f0},setFunc:function(f0,R0,$8){if($0!==f0||Y0!==R0||k0!==$8)J.stencilFunc(f0,R0,$8),$0=f0,Y0=R0,k0=$8},setOp:function(f0,R0,$8){if(M0!==f0||C0!==R0||G0!==$8)J.stencilOp(f0,R0,$8),M0=f0,C0=R0,G0=$8},setLocked:function(f0){S=f0},setClear:function(f0){if(t0!==f0)J.clearStencil(f0),t0=f0},reset:function(){S=!1,r=null,$0=null,Y0=null,k0=null,M0=null,C0=null,G0=null,t0=null}}}let W=new $,X=new K,Y=new Z,U={},H=new WeakMap,N={},q={},G={},E=new WeakMap,k=[],z=null,O=!1,D=null,P=null,B=null,A=null,_=null,V=null,F=null,R=new n0(0,0,0),I=0,j=!1,T=null,y=null,h=null,f=null,g=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,s=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)s=parseFloat(/^WebGL (\d)/.exec(l)[1]),x=s>=1;else if(l.indexOf("OpenGL ES")!==-1)s=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),x=s>=2;let a=null,I0={},z0=J.getParameter(J.SCISSOR_BOX),e=J.getParameter(J.VIEWPORT),X0=new C8().fromArray(z0),w0=new C8().fromArray(e);function b0(S,r,$0,Y0){let k0=new Uint8Array(4),M0=J.createTexture();J.bindTexture(S,M0),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let C0=0;C0<$0;C0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(r,0,J.RGBA,1,1,Y0,0,J.RGBA,J.UNSIGNED_BYTE,k0);else J.texImage2D(r+C0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,k0);return M0}let v0={};v0[J.TEXTURE_2D]=b0(J.TEXTURE_2D,J.TEXTURE_2D,1),v0[J.TEXTURE_CUBE_MAP]=b0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),v0[J.TEXTURE_2D_ARRAY]=b0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),v0[J.TEXTURE_3D]=b0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),X.setClear(1),Y.setClear(0),B0(J.DEPTH_TEST),X.setFunc(e$),h0(!1),y0(a$),B0(J.CULL_FACE),A0(g6);function B0(S){if(N[S]!==!0)J.enable(S),N[S]=!0}function U8(S){if(N[S]!==!1)J.disable(S),N[S]=!1}function e0(S,r){if(S===J.FRAMEBUFFER){if(G[J.DRAW_FRAMEBUFFER]===r&&G[J.READ_FRAMEBUFFER]===r)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,r),G[J.DRAW_FRAMEBUFFER]=r,G[J.READ_FRAMEBUFFER]=r,!0}if(G[S]===r)return!1;return J.bindFramebuffer(S,r),G[S]=r,!0}function u0(S){if(S===J.FRAMEBUFFER)S=J.DRAW_FRAMEBUFFER;return G[S]||null}function Y8(S,r){let $0=k,Y0=!1;if(S){if($0=E.get(r),$0===void 0)$0=[],E.set(r,$0);let k0=S.textures;if($0.length!==k0.length||$0[0]!==J.COLOR_ATTACHMENT0){for(let M0=0,C0=k0.length;M0<C0;M0++)$0[M0]=J.COLOR_ATTACHMENT0+M0;$0.length=k0.length,Y0=!0}}else if($0[0]!==J.BACK)$0[0]=J.BACK,Y0=!0;if(Y0)J.drawBuffers($0)}function Q0(S){if(z!==S)return J.useProgram(S),z=S,!0;return!1}let U0={[C7]:J.FUNC_ADD,[rW]:J.FUNC_SUBTRACT,[tW]:J.FUNC_REVERSE_SUBTRACT};U0[eW]=J.MIN,U0[JX]=J.MAX;let N0={[QX]:J.ZERO,[$X]:J.ONE,[KX]:J.SRC_COLOR,[WX]:J.SRC_ALPHA,[GX]:J.SRC_ALPHA_SATURATE,[HX]:J.DST_COLOR,[YX]:J.DST_ALPHA,[ZX]:J.ONE_MINUS_SRC_COLOR,[XX]:J.ONE_MINUS_SRC_ALPHA,[NX]:J.ONE_MINUS_DST_COLOR,[UX]:J.ONE_MINUS_DST_ALPHA,[qX]:J.CONSTANT_COLOR,[FX]:J.ONE_MINUS_CONSTANT_COLOR,[DX]:J.CONSTANT_ALPHA,[EX]:J.ONE_MINUS_CONSTANT_ALPHA};function A0(S,r,$0,Y0,k0,M0,C0,G0,t0,f0){if(S===g6){if(O===!0)U8(J.BLEND),O=!1;return}if(O===!1)B0(J.BLEND),O=!0;if(S!==aW){if(S!==D||f0!==j){if(P!==C7||_!==C7)J.blendEquation(J.FUNC_ADD),P=C7,_=C7;if(f0)switch(S){case GJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case p6:J.blendFunc(J.ONE,J.ONE);break;case r$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case t$:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:p0("WebGLState: Invalid blending: ",S);break}else switch(S){case GJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case p6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case r$:p0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case t$:p0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:p0("WebGLState: Invalid blending: ",S);break}B=null,A=null,V=null,F=null,R.set(0,0,0),I=0,D=S,j=f0}return}if(k0=k0||r,M0=M0||$0,C0=C0||Y0,r!==P||k0!==_)J.blendEquationSeparate(U0[r],U0[k0]),P=r,_=k0;if($0!==B||Y0!==A||M0!==V||C0!==F)J.blendFuncSeparate(N0[$0],N0[Y0],N0[M0],N0[C0]),B=$0,A=Y0,V=M0,F=C0;if(G0.equals(R)===!1||t0!==I)J.blendColor(G0.r,G0.g,G0.b,t0),R.copy(G0),I=t0;D=S,j=!1}function P0(S,r){S.side===J9?U8(J.CULL_FACE):B0(J.CULL_FACE);let $0=S.side===n8;if(r)$0=!$0;h0($0),S.blending===GJ&&S.transparent===!1?A0(g6):A0(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),X.setFunc(S.depthFunc),X.setTest(S.depthTest),X.setMask(S.depthWrite),W.setMask(S.colorWrite);let Y0=S.stencilWrite;if(Y.setTest(Y0),Y0)Y.setMask(S.stencilWriteMask),Y.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),Y.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);Q8(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?B0(J.SAMPLE_ALPHA_TO_COVERAGE):U8(J.SAMPLE_ALPHA_TO_COVERAGE)}function h0(S){if(T!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);T=S}}function y0(S){if(S!==iW){if(B0(J.CULL_FACE),S!==y)if(S===a$)J.cullFace(J.BACK);else if(S===oW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else U8(J.CULL_FACE);y=S}function K8(S){if(S!==h){if(x)J.lineWidth(S);h=S}}function Q8(S,r,$0){if(S){if(B0(J.POLYGON_OFFSET_FILL),f!==r||g!==$0){if(f=r,g=$0,X.getReversed())r=-r,$0=-$0;J.polygonOffset(r,$0)}}else U8(J.POLYGON_OFFSET_FILL)}function D8(S){if(S)B0(J.SCISSOR_TEST);else U8(J.SCISSOR_TEST)}function b(S){if(S===void 0)S=J.TEXTURE0+n-1;if(a!==S)J.activeTexture(S),a=S}function h8(S,r,$0){if($0===void 0)if(a===null)$0=J.TEXTURE0+n-1;else $0=a;let Y0=I0[$0];if(Y0===void 0)Y0={type:void 0,texture:void 0},I0[$0]=Y0;if(Y0.type!==S||Y0.texture!==r){if(a!==$0)J.activeTexture($0),a=$0;J.bindTexture(S,r||v0[S]),Y0.type=S,Y0.texture=r}}function a0(){let S=I0[a];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function S8(){try{J.compressedTexImage2D(...arguments)}catch(S){p0("WebGLState:",S)}}function F0(){try{J.compressedTexImage3D(...arguments)}catch(S){p0("WebGLState:",S)}}function R8(){try{J.texSubImage2D(...arguments)}catch(S){p0("WebGLState:",S)}}function l0(){try{J.texSubImage3D(...arguments)}catch(S){p0("WebGLState:",S)}}function s0(){try{J.compressedTexSubImage2D(...arguments)}catch(S){p0("WebGLState:",S)}}function x8(){try{J.compressedTexSubImage3D(...arguments)}catch(S){p0("WebGLState:",S)}}function C(){try{J.texStorage2D(...arguments)}catch(S){p0("WebGLState:",S)}}function M(){try{J.texStorage3D(...arguments)}catch(S){p0("WebGLState:",S)}}function p(){try{J.texImage2D(...arguments)}catch(S){p0("WebGLState:",S)}}function K0(){try{J.texImage3D(...arguments)}catch(S){p0("WebGLState:",S)}}function J0(S){if(q[S]!==void 0)return q[S];else return J.getParameter(S)}function H0(S,r){if(q[S]!==r)J.pixelStorei(S,r),q[S]=r}function D0(S){if(X0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),X0.copy(S)}function i(S){if(w0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),w0.copy(S)}function t(S,r){let $0=H.get(r);if($0===void 0)$0=new WeakMap,H.set(r,$0);let Y0=$0.get(S);if(Y0===void 0)Y0=J.getUniformBlockIndex(r,S.name),J.uniformBlockBinding(r,Y0,Y0),$0.set(S,Y0)}function q0(S,r,$0){let k0=H.get(r).get(S);if(U[k0]!==$0)J.bindBufferBase(J.UNIFORM_BUFFER,k0,$0),U[k0]=$0}function x0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},q={},a=null,I0={},G={},U={},E=new WeakMap,k=[],z=null,O=!1,D=null,P=null,B=null,A=null,_=null,V=null,F=null,R=new n0(0,0,0),I=0,j=!1,T=null,y=null,h=null,f=null,g=null,X0.set(0,0,J.canvas.width,J.canvas.height),w0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),X.reset(),Y.reset()}return{buffers:{color:W,depth:X,stencil:Y},enable:B0,disable:U8,bindFramebuffer:e0,getBoundFramebuffer:u0,drawBuffers:Y8,useProgram:Q0,setBlending:A0,setMaterial:P0,setFlipSided:h0,setCullFace:y0,setLineWidth:K8,setPolygonOffset:Q8,setScissorTest:D8,activeTexture:b,bindTexture:h8,unbindTexture:a0,compressedTexImage2D:S8,compressedTexImage3D:F0,texImage2D:p,texImage3D:K0,pixelStorei:H0,getParameter:J0,updateUBOMapping:t,uniformBlockBinding:q0,texStorage2D:C,texStorage3D:M,texSubImage2D:R8,texSubImage3D:l0,compressedTexSubImage2D:s0,compressedTexSubImage3D:x8,scissor:D0,viewport:i,reset:x0}}function Pq(J,Q,$,K,Z,W,X){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new o,N=new WeakMap,q=new Set,G,E=new WeakMap,k=new Set,z=new FinalizationRegistry((C)=>k.delete(C)),O=!1;try{O=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function D(C,M){return O?new OffscreenCanvas(C,M):ZJ("canvas")}function P(C,M,p){let K0=1,J0=x8(C);if(J0.width>p||J0.height>p)K0=p/Math.max(J0.width,J0.height);if(K0<1)if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&C instanceof VideoFrame){let H0=Math.floor(K0*J0.width),D0=Math.floor(K0*J0.height);if(G===void 0)G=D(H0,D0);let i=M?D(H0,D0):G;return i.width=H0,i.height=D0,i.getContext("2d").drawImage(C,0,0,H0,D0),d0("WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+H0+"x"+D0+")."),i}else{if("data"in C)d0("WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return C}return C}function B(C){if(C.type===l9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function A(C){J.generateMipmap(C)}function _(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function V(C,M,p,K0,J0,H0=!1){if(C!==null){if(J[C]!==void 0)return J[C];d0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let D0;if(K0){if(D0=Q.get("EXT_texture_norm16"),!D0)d0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let i=M;if(M===J.RED){if(p===J.FLOAT)i=J.R32F;if(p===J.HALF_FLOAT)i=J.R16F;if(p===J.UNSIGNED_BYTE)i=J.R8;if(p===J.UNSIGNED_SHORT&&D0)i=D0.R16_EXT;if(p===J.SHORT&&D0)i=D0.R16_SNORM_EXT}if(M===J.RED_INTEGER){if(p===J.UNSIGNED_BYTE)i=J.R8UI;if(p===J.UNSIGNED_SHORT)i=J.R16UI;if(p===J.UNSIGNED_INT)i=J.R32UI;if(p===J.BYTE)i=J.R8I;if(p===J.SHORT)i=J.R16I;if(p===J.INT)i=J.R32I}if(M===J.RG){if(p===J.FLOAT)i=J.RG32F;if(p===J.HALF_FLOAT)i=J.RG16F;if(p===J.UNSIGNED_BYTE)i=J.RG8;if(p===J.UNSIGNED_SHORT&&D0)i=D0.RG16_EXT;if(p===J.SHORT&&D0)i=D0.RG16_SNORM_EXT}if(M===J.RG_INTEGER){if(p===J.UNSIGNED_BYTE)i=J.RG8UI;if(p===J.UNSIGNED_SHORT)i=J.RG16UI;if(p===J.UNSIGNED_INT)i=J.RG32UI;if(p===J.BYTE)i=J.RG8I;if(p===J.SHORT)i=J.RG16I;if(p===J.INT)i=J.RG32I}if(M===J.RGB_INTEGER){if(p===J.UNSIGNED_BYTE)i=J.RGB8UI;if(p===J.UNSIGNED_SHORT)i=J.RGB16UI;if(p===J.UNSIGNED_INT)i=J.RGB32UI;if(p===J.BYTE)i=J.RGB8I;if(p===J.SHORT)i=J.RGB16I;if(p===J.INT)i=J.RGB32I}if(M===J.RGBA_INTEGER){if(p===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(p===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(p===J.UNSIGNED_INT)i=J.RGBA32UI;if(p===J.BYTE)i=J.RGBA8I;if(p===J.SHORT)i=J.RGBA16I;if(p===J.INT)i=J.RGBA32I}if(M===J.RGB){if(p===J.UNSIGNED_SHORT&&D0)i=D0.RGB16_EXT;if(p===J.SHORT&&D0)i=D0.RGB16_SNORM_EXT;if(p===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5;if(p===J.UNSIGNED_INT_10F_11F_11F_REV)i=J.R11F_G11F_B10F}if(M===J.RGBA){let t=H0?cK:X8.getTransfer(J0);if(p===J.FLOAT)i=J.RGBA32F;if(p===J.HALF_FLOAT)i=J.RGBA16F;if(p===J.UNSIGNED_BYTE)i=t===z8?J.SRGB8_ALPHA8:J.RGBA8;if(p===J.UNSIGNED_SHORT&&D0)i=D0.RGBA16_EXT;if(p===J.SHORT&&D0)i=D0.RGBA16_SNORM_EXT;if(p===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(p===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function F(C,M){let p;if(C){if(M===null||M===z6||M===u6)p=J.DEPTH24_STENCIL8;else if(M===l9)p=J.DEPTH32F_STENCIL8;else if(M===OJ)p=J.DEPTH24_STENCIL8,d0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===z6||M===u6)p=J.DEPTH_COMPONENT24;else if(M===l9)p=J.DEPTH_COMPONENT32F;else if(M===OJ)p=J.DEPTH_COMPONENT16;return p}function R(C,M){if(B(C)===!0||C.isFramebufferTexture&&C.minFilter!==E9&&C.minFilter!==V9)return Math.log2(Math.max(M.width,M.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return M.mipmaps.length;else return 1}function I(C){let M=new WeakRef(C);K.get(C).__ref=M,k.add(M),z.register(C,M,M)}function j(C){let M=K.get(C).__ref;if(M===void 0)return;k.delete(M),z.unregister(M)}function T(C){h(C.target)}function y(C){f(C.target)}function h(C){if(C.removeEventListener("dispose",T),j(C),n(C),C.isVideoTexture)N.delete(C);if(C.isHTMLTexture)q.delete(C)}function f(C){C.removeEventListener("dispose",y),j(C),s(C)}function g(){for(let C of k){let M=C.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)f(M);else h(M)}k.clear(),q.clear()}function n(C){let M=K.get(C);if(M.__webglInit===void 0)return;let p=C.source,K0=E.get(p);if(K0){let J0=K0[M.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)x(C);if(Object.keys(K0).length===0)E.delete(p)}K.remove(C)}function x(C){let M=K.get(C);J.deleteTexture(M.__webglTexture);let p=C.source,K0=E.get(p);delete K0[M.__cacheKey],X.memory.textures--}function s(C){let M=K.get(C);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let p=C.depthTexture;if(p&&p.renderTarget===C)h(p);if(C.isWebGLCubeRenderTarget)for(let J0=0;J0<6;J0++){if(Array.isArray(M.__webglFramebuffer[J0]))for(let H0=0;H0<M.__webglFramebuffer[J0].length;H0++)J.deleteFramebuffer(M.__webglFramebuffer[J0][H0]);else J.deleteFramebuffer(M.__webglFramebuffer[J0]);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer[J0])}else{if(Array.isArray(M.__webglFramebuffer))for(let J0=0;J0<M.__webglFramebuffer.length;J0++)J.deleteFramebuffer(M.__webglFramebuffer[J0]);else J.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)J.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let J0=0;J0<M.__webglColorRenderbuffer.length;J0++)if(M.__webglColorRenderbuffer[J0])J.deleteRenderbuffer(M.__webglColorRenderbuffer[J0])}if(M.__webglDepthRenderbuffer)J.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let K0=C.textures;for(let J0=0,H0=K0.length;J0<H0;J0++){let D0=K.get(K0[J0]);if(D0.__webglTexture)J.deleteTexture(D0.__webglTexture),X.memory.textures--;K.remove(K0[J0])}K.remove(C)}let l=0;function a(){l=0}function I0(){return l}function z0(C){l=C}function e(){let C=l;if(C>=Z.maxTextures)d0("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+Z.maxTextures);return l+=1,C}function X0(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function w0(C,M){let p=K.get(C);if(C.isVideoTexture)l0(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&p.__version!==C.version){let K0=C.image;if(K0===null)d0("WebGLRenderer: Texture marked for update but no image data found.");else if(K0.complete===!1)d0("WebGLRenderer: Texture marked for update but image is incomplete");else{A0(p,C,M);return}}else if(C.isExternalTexture)p.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,p.__webglTexture,J.TEXTURE0+M)}function b0(C,M){let p=K.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&p.__version!==C.version){A0(p,C,M);return}else if(C.isExternalTexture)p.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,p.__webglTexture,J.TEXTURE0+M)}function v0(C,M){let p=K.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&p.__version!==C.version){A0(p,C,M);return}$.bindTexture(J.TEXTURE_3D,p.__webglTexture,J.TEXTURE0+M)}function B0(C,M){let p=K.get(C);if(C.version>0&&p.__version!==C.version){P0(p,C,M);return}$.bindTexture(J.TEXTURE_CUBE_MAP,p.__webglTexture,J.TEXTURE0+M)}let U8={[EJ]:J.REPEAT,[LQ]:J.CLAMP_TO_EDGE,[CX]:J.MIRRORED_REPEAT},e0={[E9]:J.NEAREST,[zQ]:J.NEAREST_MIPMAP_NEAREST,[XK]:J.NEAREST_MIPMAP_LINEAR,[V9]:J.LINEAR,[IX]:J.LINEAR_MIPMAP_NEAREST,[I7]:J.LINEAR_MIPMAP_LINEAR},u0={[bX]:J.NEVER,[iK]:J.ALWAYS,[hX]:J.LESS,[nK]:J.LEQUAL,[xX]:J.EQUAL,[sK]:J.GEQUAL,[gX]:J.GREATER,[pX]:J.NOTEQUAL};function Y8(C,M){let{magFilter:p,minFilter:K0}=M;if(M.type===l9&&M.format!==d6&&M.format!==Y6&&Q.has("OES_texture_float_linear")===!1){if(p!==E9||K0!==E9&&K0!==zQ)u9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");p=E9,K0=K0!==E9&&K0!==V9&&M.mipmaps.length>0?zQ:E9}if(J.texParameteri(C,J.TEXTURE_WRAP_S,U8[M.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,U8[M.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,U8[M.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,e0[p]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,e0[K0]),M.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,u0[M.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===E9)return;if(M.minFilter!==XK&&M.minFilter!==I7)return;if(M.type===l9&&Q.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||K.get(M).__currentAnisotropy){let J0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,J0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,Z.getMaxAnisotropy())),K.get(M).__currentAnisotropy=M.anisotropy}}}function Q0(C,M){let p=!1;if(C.__webglInit===void 0)C.__webglInit=!0,M.addEventListener("dispose",T),I(M);let K0=M.source,J0=E.get(K0);if(J0===void 0)J0={},E.set(K0,J0);let H0=X0(M);if(H0!==C.__cacheKey){if(J0[H0]===void 0)J0[H0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,p=!0;J0[H0].usedTimes++;let D0=J0[C.__cacheKey];if(D0!==void 0){if(J0[C.__cacheKey].usedTimes--,D0.usedTimes===0)x(M)}C.__cacheKey=H0,C.__webglTexture=J0[H0].texture}return p}function U0(C,M,p){return Math.floor(Math.floor(C/p)/M)}function N0(C,M,p,K0){let H0=C.updateRanges;if(H0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,M.width,M.height,p,K0,M.data);else{H0.sort((x0,S)=>x0.start-S.start);let D0=0;for(let x0=1;x0<H0.length;x0++){let S=H0[D0],r=H0[x0],$0=S.start+S.count,Y0=U0(r.start,M.width,4),k0=U0(S.start,M.width,4);if(r.start<=$0+1&&Y0===k0&&U0(r.start+r.count-1,M.width,4)===Y0)S.count=Math.max(S.count,r.start+r.count-S.start);else++D0,H0[D0]=r}H0.length=D0+1;let i=$.getParameter(J.UNPACK_ROW_LENGTH),t=$.getParameter(J.UNPACK_SKIP_PIXELS),q0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,M.width);for(let x0=0,S=H0.length;x0<S;x0++){let r=H0[x0],$0=Math.floor(r.start/4),Y0=Math.ceil(r.count/4),k0=$0%M.width,M0=Math.floor($0/M.width),C0=Y0,G0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,k0),$.pixelStorei(J.UNPACK_SKIP_ROWS,M0),$.texSubImage2D(J.TEXTURE_2D,0,k0,M0,C0,1,p,K0,M.data)}C.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,i),$.pixelStorei(J.UNPACK_SKIP_PIXELS,t),$.pixelStorei(J.UNPACK_SKIP_ROWS,q0)}}function A0(C,M,p){let K0=J.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)K0=J.TEXTURE_2D_ARRAY;if(M.isData3DTexture)K0=J.TEXTURE_3D;let J0=Q0(C,M),H0=M.source;$.bindTexture(K0,C.__webglTexture,J.TEXTURE0+p);let D0=K.get(H0);if(H0.version!==D0.__version||J0===!0){if($.activeTexture(J.TEXTURE0+p),(typeof ImageBitmap!=="undefined"&&M.image instanceof ImageBitmap)===!1){let G0=X8.getPrimaries(X8.workingColorSpace),t0=M.colorSpace===c6?null:X8.getPrimaries(M.colorSpace),f0=M.colorSpace===c6||G0===t0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,f0)}$.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment);let t=P(M.image,!1,Z.maxTextureSize);t=s0(M,t);let q0=W.convert(M.format,M.colorSpace),x0=W.convert(M.type),S=V(M.internalFormat,q0,x0,M.normalized,M.colorSpace,M.isVideoTexture);Y8(K0,M);let r,$0=M.mipmaps,Y0=M.isVideoTexture!==!0,k0=D0.__version===void 0||J0===!0,M0=H0.dataReady,C0=R(M,t);if(M.isDepthTexture){if(S=F(M.format===Y6,M.type),k0)if(Y0)$.texStorage2D(J.TEXTURE_2D,1,S,t.width,t.height);else $.texImage2D(J.TEXTURE_2D,0,S,t.width,t.height,0,q0,x0,null)}else if(M.isDataTexture)if($0.length>0){if(Y0&&k0)$.texStorage2D(J.TEXTURE_2D,C0,S,$0[0].width,$0[0].height);for(let G0=0,t0=$0.length;G0<t0;G0++)if(r=$0[G0],Y0){if(M0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,r.width,r.height,q0,x0,r.data)}else $.texImage2D(J.TEXTURE_2D,G0,S,r.width,r.height,0,q0,x0,r.data);M.generateMipmaps=!1}else if(Y0){if(k0)$.texStorage2D(J.TEXTURE_2D,C0,S,t.width,t.height);if(M0)N0(M,t,q0,x0)}else $.texImage2D(J.TEXTURE_2D,0,S,t.width,t.height,0,q0,x0,t.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(Y0&&k0)$.texStorage3D(J.TEXTURE_2D_ARRAY,C0,S,$0[0].width,$0[0].height,t.depth);for(let G0=0,t0=$0.length;G0<t0;G0++)if(r=$0[G0],M.format!==X6)if(q0!==null)if(Y0){if(M0)if(M.layerUpdates.size>0){let f0=_Z(r.width,r.height,M.format,M.type);for(let R0 of M.layerUpdates){let $8=r.data.subarray(R0*f0/r.data.BYTES_PER_ELEMENT,(R0+1)*f0/r.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,R0,r.width,r.height,1,q0,$8)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,r.width,r.height,t.depth,q0,r.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,G0,S,r.width,r.height,t.depth,0,r.data,0,0);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(M0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,r.width,r.height,t.depth,q0,x0,r.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,G0,S,r.width,r.height,t.depth,0,q0,x0,r.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(Y0&&k0)$.texStorage2D(J.TEXTURE_2D,C0,S,$0[0].width,$0[0].height);for(let G0=0,t0=$0.length;G0<t0;G0++)if(r=$0[G0],M.format!==X6)if(q0!==null)if(Y0){if(M0)$.compressedTexSubImage2D(J.TEXTURE_2D,G0,0,0,r.width,r.height,q0,r.data)}else $.compressedTexImage2D(J.TEXTURE_2D,G0,S,r.width,r.height,0,r.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(M0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,r.width,r.height,q0,x0,r.data)}else $.texImage2D(J.TEXTURE_2D,G0,S,r.width,r.height,0,q0,x0,r.data)}else if(M.isDataArrayTexture)if(Y0){if(k0)$.texStorage3D(J.TEXTURE_2D_ARRAY,C0,S,t.width,t.height,t.depth);if(M0)if(M.layerUpdates.size>0){let G0=_Z(t.width,t.height,M.format,M.type);for(let t0 of M.layerUpdates){let f0=t.data.subarray(t0*G0/t.data.BYTES_PER_ELEMENT,(t0+1)*G0/t.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,t0,t.width,t.height,1,q0,x0,f0)}M.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,q0,x0,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,S,t.width,t.height,t.depth,0,q0,x0,t.data);else if(M.isData3DTexture)if(Y0){if(k0)$.texStorage3D(J.TEXTURE_3D,C0,S,t.width,t.height,t.depth);if(M0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,q0,x0,t.data)}else $.texImage3D(J.TEXTURE_3D,0,S,t.width,t.height,t.depth,0,q0,x0,t.data);else if(M.isFramebufferTexture){if(k0)if(Y0)$.texStorage2D(J.TEXTURE_2D,C0,S,t.width,t.height);else{let{width:G0,height:t0}=t;for(let f0=0;f0<C0;f0++)$.texImage2D(J.TEXTURE_2D,f0,S,G0,t0,0,q0,x0,null),G0>>=1,t0>>=1}}else if(M.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let G0=J.canvas;if(G0.getAttribute("content")!=="drawable")G0.setAttribute("content","drawable");if(!t.hasAttribute("drawable"))t.setAttribute("drawable","");if(t.parentNode!==G0){G0.appendChild(t),q.add(M),G0.onpaint=($8)=>{let j8=$8.changedElements;for(let O9 of q)if(j8.includes(O9.image))O9.needsUpdate=!0},G0.requestPaint();return}let t0;try{t0=G0.getElementImageDefaultSize(t)}catch($8){if($8.name!=="InvalidStateError")throw $8;G0.requestPaint();return}let f0=Math.ceil(t0.width),R0=Math.ceil(t0.height);if(f0===0||R0===0)return;if(k0||C.__width!==f0||C.__height!==R0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,f0,R0,0,J.RGBA,J.UNSIGNED_BYTE,null),C.__width=f0,C.__height=R0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,t,{width:f0,height:R0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if($0.length>0){if(Y0&&k0){let G0=x8($0[0]);$.texStorage2D(J.TEXTURE_2D,C0,S,G0.width,G0.height)}for(let G0=0,t0=$0.length;G0<t0;G0++)if(r=$0[G0],Y0){if(M0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,q0,x0,r)}else $.texImage2D(J.TEXTURE_2D,G0,S,q0,x0,r);M.generateMipmaps=!1}else if(Y0){if(k0){let G0=x8(t);$.texStorage2D(J.TEXTURE_2D,C0,S,G0.width,G0.height)}if(M0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,q0,x0,t)}else $.texImage2D(J.TEXTURE_2D,0,S,q0,x0,t);if(B(M)&&M.mipmapsAutoUpdate===!0)A(K0);if(D0.__version=H0.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function P0(C,M,p){if(M.image.length!==6)return;let K0=Q0(C,M),J0=M.source;$.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+p);let H0=K.get(J0);if(J0.version!==H0.__version||K0===!0){$.activeTexture(J.TEXTURE0+p);let D0=X8.getPrimaries(X8.workingColorSpace),i=M.colorSpace===c6?null:X8.getPrimaries(M.colorSpace),t=M.colorSpace===c6||D0===i?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,t);let q0=M.isCompressedTexture||M.image[0].isCompressedTexture,x0=M.image[0]&&M.image[0].isDataTexture,S=[];for(let R0=0;R0<6;R0++){if(!q0&&!x0)S[R0]=P(M.image[R0],!0,Z.maxCubemapSize);else S[R0]=x0?M.image[R0].image:M.image[R0];S[R0]=s0(M,S[R0])}let r=S[0],$0=W.convert(M.format,M.colorSpace),Y0=W.convert(M.type),k0=V(M.internalFormat,$0,Y0,M.normalized,M.colorSpace),M0=M.isVideoTexture!==!0,C0=H0.__version===void 0||K0===!0,G0=J0.dataReady,t0=R(M,r);Y8(J.TEXTURE_CUBE_MAP,M);let f0;if(M.isDepthTexture){if(k0=F(M.format===Y6,M.type),C0)if(M0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,k0,r.width,r.height);else for(let R0=0;R0<6;R0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,k0,r.width,r.height,0,$0,Y0,null)}else if(q0){if(M0&&C0)$.texStorage2D(J.TEXTURE_CUBE_MAP,t0,k0,r.width,r.height);for(let R0=0;R0<6;R0++){f0=S[R0].mipmaps;for(let $8=0;$8<f0.length;$8++){let j8=f0[$8];if(M.format!==X6)if($0!==null)if(M0){if(G0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,$8,0,0,j8.width,j8.height,$0,j8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,$8,k0,j8.width,j8.height,0,j8.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(M0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,$8,0,0,j8.width,j8.height,$0,Y0,j8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,$8,k0,j8.width,j8.height,0,$0,Y0,j8.data)}}}else{if(f0=M.mipmaps,M0&&C0){if(f0.length>0)t0++;let R0=x8(S[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,t0,k0,R0.width,R0.height)}for(let R0=0;R0<6;R0++)if(x0){if(M0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,0,0,S[R0].width,S[R0].height,$0,Y0,S[R0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,k0,S[R0].width,S[R0].height,0,$0,Y0,S[R0].data);for(let $8=0;$8<f0.length;$8++){let O9=f0[$8].image[R0].image;if(M0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,$8+1,0,0,O9.width,O9.height,$0,Y0,O9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,$8+1,k0,O9.width,O9.height,0,$0,Y0,O9.data)}}else{if(M0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,0,0,$0,Y0,S[R0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,k0,$0,Y0,S[R0]);for(let $8=0;$8<f0.length;$8++){let j8=f0[$8];if(M0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,$8+1,0,0,$0,Y0,j8.image[R0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,$8+1,k0,$0,Y0,j8.image[R0])}}}if(B(M)&&M.mipmapsAutoUpdate===!0)A(J.TEXTURE_CUBE_MAP);if(H0.__version=J0.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function h0(C,M,p,K0,J0,H0){let D0=W.convert(p.format,p.colorSpace),i=W.convert(p.type),t=V(p.internalFormat,D0,i,p.normalized,p.colorSpace),q0=K.get(M),x0=K.get(p);if(x0.__renderTarget=M,!q0.__hasExternalTextures){let S=Math.max(1,M.width>>H0),r=Math.max(1,M.height>>H0);if(J0===J.TEXTURE_3D||J0===J.TEXTURE_2D_ARRAY)$.texImage3D(J0,H0,t,S,r,M.depth,0,D0,i,null);else $.texImage2D(J0,H0,t,S,r,0,D0,i,null)}if($.bindFramebuffer(J.FRAMEBUFFER,C),R8(M))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,K0,J0,x0.__webglTexture,0,F0(M));else if(J0===J.TEXTURE_2D||J0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,K0,J0,x0.__webglTexture,H0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function y0(C,M,p){if(J.bindRenderbuffer(J.RENDERBUFFER,C),M.depthBuffer){let K0=M.depthTexture,J0=K0&&K0.isDepthTexture?K0.type:null,H0=F(M.stencilBuffer,J0),D0=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R8(M))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,F0(M),H0,M.width,M.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,F0(M),H0,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,H0,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,C)}else{let K0=M.textures;for(let J0=0;J0<K0.length;J0++){let H0=K0[J0],D0=W.convert(H0.format,H0.colorSpace),i=W.convert(H0.type),t=V(H0.internalFormat,D0,i,H0.normalized,H0.colorSpace);if(R8(M))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,F0(M),t,M.width,M.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,F0(M),t,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,t,M.width,M.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function K8(C,M,p){let K0=M.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J0=K.get(M.depthTexture);J0.__renderTarget=M;let H0=K0?M.depthTexture.image[0]:M.depthTexture.image;if(!J0.__webglTexture||H0.width!==M.width||H0.height!==M.height)H0.width=M.width,H0.height=M.height,M.depthTexture.needsUpdate=!0;if(K0)B0(M.depthTexture,0);else w0(M.depthTexture,0);let D0=J0.__webglTexture,i=F0(M),t=K0?J.TEXTURE_CUBE_MAP_POSITIVE_X+p:J.TEXTURE_2D,q0=M.depthTexture.format===Y6?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(M.depthTexture.format===d6)if(R8(M))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,q0,t,D0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,q0,t,D0,0);else if(M.depthTexture.format===Y6)if(R8(M))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,q0,t,D0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,q0,t,D0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q8(C){let M=K.get(C),p=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let K0=C.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(K0){let J0=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K0.removeEventListener("dispose",J0)};K0.addEventListener("dispose",J0),M.__depthDisposeCallback=J0}M.__boundDepthTexture=K0}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(p)for(let K0=0;K0<6;K0++)K8(M.__webglFramebuffer[K0],C,K0);else if(C.texture.mipmaps.length>0)K8(M.__webglFramebuffer[0],C,0);else K8(M.__webglFramebuffer,C,0);else if(p){M.__webglDepthbuffer=[];for(let K0=0;K0<6;K0++)if($.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[K0]),M.__webglDepthbuffer[K0]===void 0)M.__webglDepthbuffer[K0]=J.createRenderbuffer(),y0(M.__webglDepthbuffer[K0],C,!1);else{let J0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=M.__webglDepthbuffer[K0];J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,H0)}}else{if(C.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=J.createRenderbuffer(),y0(M.__webglDepthbuffer,C,!1);else{let J0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=M.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,H0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function D8(C,M,p){let K0=K.get(C);if(M!==void 0)h0(K0.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(p!==void 0)Q8(C)}function b(C){let M=C.texture,p=K.get(C),K0=K.get(M);C.addEventListener("dispose",y),I(C);let J0=C.textures,H0=C.isWebGLCubeRenderTarget===!0,D0=J0.length>1;if(!D0){if(K0.__webglTexture===void 0)K0.__webglTexture=J.createTexture();K0.__version=M.version,X.memory.textures++}if(H0){p.__webglFramebuffer=[];for(let i=0;i<6;i++)if(M.mipmaps.length>0){p.__webglFramebuffer[i]=[];for(let t=0;t<M.mipmaps.length;t++)p.__webglFramebuffer[i][t]=J.createFramebuffer()}else p.__webglFramebuffer[i]=J.createFramebuffer()}else{if(M.mipmaps.length>0){p.__webglFramebuffer=[];for(let i=0;i<M.mipmaps.length;i++)p.__webglFramebuffer[i]=J.createFramebuffer()}else p.__webglFramebuffer=J.createFramebuffer();if(D0)for(let i=0,t=J0.length;i<t;i++){let q0=K.get(J0[i]);if(q0.__webglTexture===void 0)q0.__webglTexture=J.createTexture(),X.memory.textures++}if(C.samples>0&&R8(C)===!1){p.__webglMultisampledFramebuffer=J.createFramebuffer(),p.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let i=0;i<J0.length;i++){let t=J0[i];p.__webglColorRenderbuffer[i]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,p.__webglColorRenderbuffer[i]);let q0=W.convert(t.format,t.colorSpace),x0=W.convert(t.type),S=V(t.internalFormat,q0,x0,t.normalized,t.colorSpace,C.isXRRenderTarget===!0),r=F0(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,r,S,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+i,J.RENDERBUFFER,p.__webglColorRenderbuffer[i])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)p.__webglDepthRenderbuffer=J.createRenderbuffer(),y0(p.__webglDepthRenderbuffer,C,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(H0){$.bindTexture(J.TEXTURE_CUBE_MAP,K0.__webglTexture),Y8(J.TEXTURE_CUBE_MAP,M);for(let i=0;i<6;i++)if(M.mipmaps.length>0)for(let t=0;t<M.mipmaps.length;t++)h0(p.__webglFramebuffer[i][t],C,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,t);else h0(p.__webglFramebuffer[i],C,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);if(B(M))A(J.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);$.unbindTexture()}else if(D0){for(let i=0,t=J0.length;i<t;i++){let q0=J0[i],x0=K.get(q0),S=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)S=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(S,x0.__webglTexture),Y8(S,q0),h0(p.__webglFramebuffer,C,q0,J.COLOR_ATTACHMENT0+i,S,0),B(q0))A(S)}$.unbindTexture()}else{let i=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)i=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(i,K0.__webglTexture),Y8(i,M),M.mipmaps.length>0)for(let t=0;t<M.mipmaps.length;t++)h0(p.__webglFramebuffer[t],C,M,J.COLOR_ATTACHMENT0,i,t);else h0(p.__webglFramebuffer,C,M,J.COLOR_ATTACHMENT0,i,0);if(B(M))A(i);else if(M.mipmaps.length>0)J.texParameteri(i,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);$.unbindTexture()}if(C.depthBuffer)Q8(C)}function h8(C){let M=C.textures;for(let p=0,K0=M.length;p<K0;p++){let J0=M[p];if(B(J0)&&J0.mipmapsAutoUpdate===!0){let H0=_(C),D0=K.get(J0).__webglTexture;$.bindTexture(H0,D0),A(H0),$.unbindTexture()}}}let a0=[];function S8(C){if(C.samples>0){if(R8(C)===!1){let{textures:M,width:p,height:K0}=C,J0=J.COLOR_BUFFER_BIT,H0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=K.get(C),i=M.length>1;if(i)for(let q0=0;q0<M.length;q0++)$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,D0.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer);for(let q0=0;q0<M.length;q0++){if(C.resolveDepthBuffer){if(C.depthBuffer)J0|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)J0|=J.STENCIL_BUFFER_BIT}if(i){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[q0]);let x0=K.get(M[q0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,x0,0)}if(J.blitFramebuffer(0,0,p,K0,0,0,p,K0,J0,J.NEAREST),U===!0){if(a0.length=0,a0.push(J.COLOR_ATTACHMENT0+q0),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)a0.push(H0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,a0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),i)for(let q0=0;q0<M.length;q0++){$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[q0]);let x0=K.get(M[q0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.TEXTURE_2D,x0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&U){let M=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[M])}}}function F0(C){return Math.min(Z.maxSamples,C.samples)}function R8(C){let M=K.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function l0(C){let M=X.render.frame;if(N.get(C)!==M)N.set(C,M),C.update()}function s0(C,M){let{colorSpace:p,format:K0,type:J0}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return M;if(p!==lK&&p!==c6)if(X8.getTransfer(p)===z8){if(K0!==X6||J0!==S9)d0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else p0("WebGLTextures: Unsupported texture color space:",p);return M}function x8(C){if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement)H.width=C.naturalWidth||C.width,H.height=C.naturalHeight||C.height;else if(typeof VideoFrame!=="undefined"&&C instanceof VideoFrame)H.width=C.displayWidth,H.height=C.displayHeight;else H.width=C.width,H.height=C.height;return H}this.allocateTextureUnit=e,this.resetTextureUnits=a,this.getTextureUnits=I0,this.setTextureUnits=z0,this.setTexture2D=w0,this.setTexture2DArray=b0,this.setTexture3D=v0,this.setTextureCube=B0,this.rebindTextures=D8,this.setupRenderTarget=b,this.updateRenderTargetMipmap=h8,this.updateMultisampleRenderTarget=S8,this.setupDepthRenderbuffer=Q8,this.setupFrameBufferTexture=h0,this.useMultisampledRTT=R8,this.dispose=g}function Cq(J,Q){function $(K,Z=c6){let W,X=X8.getTransfer(Z);if(K===S9)return J.UNSIGNED_BYTE;if(K===UK)return J.UNSIGNED_SHORT_4_4_4_4;if(K===HK)return J.UNSIGNED_SHORT_5_5_5_1;if(K===TX)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===SX)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===_X)return J.BYTE;if(K===wX)return J.SHORT;if(K===OJ)return J.UNSIGNED_SHORT;if(K===YK)return J.INT;if(K===z6)return J.UNSIGNED_INT;if(K===l9)return J.FLOAT;if(K===c9)return J.HALF_FLOAT;if(K===jX)return J.ALPHA;if(K===fX)return J.RGB;if(K===X6)return J.RGBA;if(K===d6)return J.DEPTH_COMPONENT;if(K===Y6)return J.DEPTH_STENCIL;if(K===yX)return J.RED;if(K===NK)return J.RED_INTEGER;if(K===l6)return J.RG;if(K===GK)return J.RG_INTEGER;if(K===qK)return J.RGBA_INTEGER;if(K===BQ||K===AQ||K===PQ||K===CQ)if(X===z8)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(K===BQ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===AQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===PQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===CQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(K===BQ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===AQ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===PQ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===CQ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===FK||K===DK||K===EK||K===OK)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(K===FK)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===DK)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===EK)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===OK)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===kK||K===RK||K===VK||K===MK||K===LK||K===IQ||K===zK)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(K===kK||K===RK)return X===z8?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(K===VK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(K===MK)return W.COMPRESSED_R11_EAC;if(K===LK)return W.COMPRESSED_SIGNED_R11_EAC;if(K===IQ)return W.COMPRESSED_RG11_EAC;if(K===zK)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===BK||K===AK||K===PK||K===CK||K===IK||K===_K||K===wK||K===TK||K===SK||K===jK||K===fK||K===yK||K===vK||K===bK)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(K===BK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===AK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===PK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===CK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===IK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===_K)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===wK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===TK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===SK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===jK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===fK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===yK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===vK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===bK)return X===z8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===hK||K===xK||K===gK)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(K===hK)return X===z8?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===xK)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===gK)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===pK||K===mK||K===_Q||K===uK)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(K===pK)return W.COMPRESSED_RED_RGTC1_EXT;if(K===mK)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===_Q)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===uK)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===u6)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var Iq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_q=`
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

}`;class u5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new pQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new G6({vertexShader:Iq,fragmentShader:_q,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new Z0(new f9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d5 extends n9{constructor(J,Q){super();let $=this,K=null,Z=1,W=null,X="local-floor",Y=1,U=null,H=null,N=null,q=null,G=null,E=null,k=typeof XRWebGLBinding!=="undefined",z=new u5,O={},D=Q.getContextAttributes(),P=null,B=null,A=[],_=[],V=new o,F=null,R=null,I=new Y9;I.viewport=new C8;let j=new Y9;j.viewport=new C8;let T=[I,j],y=new PZ,h=null,f=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let X0=A[e];if(X0===void 0)X0=new MJ,A[e]=X0;return X0.getTargetRaySpace()},this.getControllerGrip=function(e){let X0=A[e];if(X0===void 0)X0=new MJ,A[e]=X0;return X0.getGripSpace()},this.getHand=function(e){let X0=A[e];if(X0===void 0)X0=new MJ,A[e]=X0;return X0.getHandSpace()};function g(e){let X0=_.indexOf(e.inputSource);if(X0===-1)return;let w0=A[X0];if(w0!==void 0)w0.update(e.inputSource,e.frame,U||W),w0.dispatchEvent({type:e.type,data:e.inputSource})}function n(){K.removeEventListener("select",g),K.removeEventListener("selectstart",g),K.removeEventListener("selectend",g),K.removeEventListener("squeeze",g),K.removeEventListener("squeezestart",g),K.removeEventListener("squeezeend",g),K.removeEventListener("end",n),K.removeEventListener("inputsourceschange",x);for(let e=0;e<A.length;e++){let X0=_[e];if(X0===null)continue;_[e]=null,A[e].disconnect(X0)}h=null,f=null,z.reset();for(let e in O)delete O[e];if(J.setRenderTarget(P),G=null,q=null,N=null,K=null,B=null,z0.stop(),$.isPresenting=!1,J.setPixelRatio(F),J.setSize(V.width,V.height,!1),R!==null){let e=R.camera;e.fov=R.fov,e.zoom=R.zoom,e.updateProjectionMatrix(),R=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(e){if(Z=e,$.isPresenting===!0)d0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(e){if(X=e,$.isPresenting===!0)d0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||W},this.setReferenceSpace=function(e){U=e},this.getBaseLayer=function(){return q!==null?q:G},this.getBinding=function(){if(N===null&&k)N=new XRWebGLBinding(K,Q);return N},this.getFrame=function(){return E},this.getSession=function(){return K},this.setSession=async function(e){if(K=e,K!==null){if(P=J.getRenderTarget(),K.addEventListener("select",g),K.addEventListener("selectstart",g),K.addEventListener("selectend",g),K.addEventListener("squeeze",g),K.addEventListener("squeezestart",g),K.addEventListener("squeezeend",g),K.addEventListener("end",n),K.addEventListener("inputsourceschange",x),D.xrCompatible!==!0)await Q.makeXRCompatible();if(F=J.getPixelRatio(),J.getSize(V),!(k&&("createProjectionLayer"in XRWebGLBinding.prototype))){let w0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:Z};G=new XRWebGLLayer(K,Q,w0),K.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),B=new L9(G.framebufferWidth,G.framebufferHeight,{format:X6,type:S9,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let w0=null,b0=null,v0=null;if(D.depth)v0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,w0=D.stencil?Y6:d6,b0=D.stencil?u6:z6;let B0={colorFormat:Q.RGBA8,depthFormat:v0,scaleFactor:Z};N=this.getBinding(),q=N.createProjectionLayer(B0),K.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),B=new L9(q.textureWidth,q.textureHeight,{format:X6,type:S9,depthTexture:new P6(q.textureWidth,q.textureHeight,b0,void 0,void 0,void 0,void 0,void 0,void 0,w0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(Y),U=null,W=await K.requestReferenceSpace(X),z0.setContext(K),z0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return z.getDepthTexture()};function x(e){for(let X0=0;X0<e.removed.length;X0++){let w0=e.removed[X0],b0=_.indexOf(w0);if(b0>=0)_[b0]=null,A[b0].disconnect(w0)}for(let X0=0;X0<e.added.length;X0++){let w0=e.added[X0],b0=_.indexOf(w0);if(b0===-1){for(let B0=0;B0<A.length;B0++)if(B0>=_.length){_.push(w0),b0=B0;break}else if(_[B0]===null){_[B0]=w0,b0=B0;break}if(b0===-1)break}let v0=A[b0];if(v0)v0.connect(w0)}}function s(e,X0){if(X0===null)e.matrixWorld.copy(e.matrix);else e.matrixWorld.multiplyMatrices(X0.matrixWorld,e.matrix);e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(K===null)return;let{near:X0,far:w0}=e;if(z.texture!==null){if(z.depthNear>0)X0=z.depthNear;if(z.depthFar>0)w0=z.depthFar}if(y.near=j.near=I.near=X0,y.far=j.far=I.far=w0,h!==y.near||f!==y.far)K.updateRenderState({depthNear:y.near,depthFar:y.far}),h=y.near,f=y.far;y.layers.mask=e.layers.mask|6,I.layers.mask=y.layers.mask&-5,j.layers.mask=y.layers.mask&-3;let b0=e.parent,v0=y.cameras;s(y,b0);for(let B0=0;B0<v0.length;B0++)s(v0[B0],b0);if(y.projectionMatrix.copy(I.projectionMatrix),y.projectionMatrixInverse.copy(I.projectionMatrixInverse),R===null&&e.isPerspectiveCamera)R={camera:e,fov:e.fov,zoom:e.zoom};l(e,y,b0)};function l(e,X0,w0){if(w0===null)e.matrix.copy(X0.matrixWorld);else e.matrix.copy(w0.matrixWorld),e.matrix.invert(),e.matrix.multiply(X0.matrixWorld);if(e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(X0.projectionMatrix),e.projectionMatrixInverse.copy(X0.projectionMatrixInverse),e.isPerspectiveCamera)e.fov=L7*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1}this.getCamera=function(){return y},this.getFoveation=function(){if(q===null&&G===null)return;return Y},this.setFoveation=function(e){if(Y=e,q!==null)q.fixedFoveation=e;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=e},this.hasDepthSensing=function(){return z.texture!==null},this.getDepthSensingMesh=function(){return z.getMesh(y)},this.getCameraTexture=function(e){return O[e]};let a=null;function I0(e,X0){if(H=X0.getViewerPose(U||W),E=X0,H!==null){let w0=H.views;if(G!==null)J.setRenderTargetFramebuffer(B,G.framebuffer),J.setRenderTarget(B);let b0=!1;if(w0.length!==y.cameras.length)y.cameras.length=0,b0=!0;for(let e0=0;e0<w0.length;e0++){let u0=w0[e0],Y8=null;if(G!==null)Y8=G.getViewport(u0);else{let U0=N.getViewSubImage(q,u0);if(Y8=U0.viewport,e0===0)J.setRenderTargetTextures(B,U0.colorTexture,U0.depthStencilTexture),J.setRenderTarget(B)}let Q0=T[e0];if(Q0===void 0)Q0=new Y9,Q0.layers.enable(e0),Q0.viewport=new C8,T[e0]=Q0;if(Q0.matrix.fromArray(u0.transform.matrix),Q0.matrix.decompose(Q0.position,Q0.quaternion,Q0.scale),Q0.projectionMatrix.fromArray(u0.projectionMatrix),Q0.projectionMatrixInverse.copy(Q0.projectionMatrix).invert(),Q0.viewport.set(Y8.x,Y8.y,Y8.width,Y8.height),e0===0)y.matrix.copy(Q0.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale);if(b0===!0)y.cameras.push(Q0)}let v0=K.enabledFeatures;if(v0&&v0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&k){N=$.getBinding();let e0=N.getDepthInformation(w0[0]);if(e0&&e0.isValid&&e0.texture)z.init(e0,K.renderState)}if(v0&&v0.includes("camera-access")&&k){J.state.unbindTexture(),N=$.getBinding();for(let e0=0;e0<w0.length;e0++){let u0=w0[e0].camera;if(u0){let Y8=O[u0];if(!Y8)Y8=new pQ,O[u0]=Y8;let Q0=N.getCameraImage(u0);Y8.sourceTexture=Q0}}}}for(let w0=0;w0<A.length;w0++){let b0=_[w0],v0=A[w0];if(b0!==null&&v0!==void 0)v0.update(b0,X0,U||W)}if(a)a(e,X0);if(X0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:X0});E=null}let z0=new C5;z0.setAnimationLoop(I0),this.setAnimationLoop=function(e){a=e},this.dispose=function(){}}}var wq=new O8,l5=new o0;l5.set(-1,0,0,0,1,0,0,0,1);function Tq(J,Q){function $(O,D){if(O.matrixAutoUpdate===!0)O.updateMatrix();D.value.copy(O.matrix)}function K(O,D){if(D.color.getRGB(O.fogColor.value,GZ(J)),D.isFog)O.fogNear.value=D.near,O.fogFar.value=D.far;else if(D.isFogExp2)O.fogDensity.value=D.density}function Z(O,D,P,B,A){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)W(O,D);else if(D.isMeshLambertMaterial){if(W(O,D),D.envMap)O.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)W(O,D),q(O,D);else if(D.isMeshPhongMaterial){if(W(O,D),N(O,D),D.envMap)O.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(W(O,D),G(O,D),D.isMeshPhysicalMaterial)E(O,D,A)}else if(D.isMeshMatcapMaterial)W(O,D),k(O,D);else if(D.isMeshDepthMaterial)W(O,D);else if(D.isMeshDistanceMaterial)W(O,D),z(O,D);else if(D.isMeshNormalMaterial)W(O,D);else if(D.isLineBasicMaterial){if(X(O,D),D.isLineDashedMaterial)Y(O,D)}else if(D.isPointsMaterial)U(O,D,P,B);else if(D.isSpriteMaterial)H(O,D);else if(D.isShadowMaterial)O.color.value.copy(D.color),O.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function W(O,D){if(O.opacity.value=D.opacity,D.color)O.diffuse.value.copy(D.color);if(D.emissive)O.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)O.map.value=D.map,$(D.map,O.mapTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,$(D.alphaMap,O.alphaMapTransform);if(D.bumpMap){if(O.bumpMap.value=D.bumpMap,$(D.bumpMap,O.bumpMapTransform),O.bumpScale.value=D.bumpScale,D.side===n8)O.bumpScale.value*=-1}if(D.normalMap){if(O.normalMap.value=D.normalMap,$(D.normalMap,O.normalMapTransform),O.normalScale.value.copy(D.normalScale),D.side===n8)O.normalScale.value.negate()}if(D.displacementMap)O.displacementMap.value=D.displacementMap,$(D.displacementMap,O.displacementMapTransform),O.displacementScale.value=D.displacementScale,O.displacementBias.value=D.displacementBias;if(D.emissiveMap)O.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,O.emissiveMapTransform);if(D.specularMap)O.specularMap.value=D.specularMap,$(D.specularMap,O.specularMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest;let P=Q.get(D),B=P.envMap,A=P.envMapRotation;if(B){if(O.envMap.value=B,O.envMapRotation.value.setFromMatrix4(wq.makeRotationFromEuler(A)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(l5);O.reflectivity.value=D.reflectivity,O.ior.value=D.ior,O.refractionRatio.value=D.refractionRatio}if(D.lightMap)O.lightMap.value=D.lightMap,O.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,O.lightMapTransform);if(D.aoMap)O.aoMap.value=D.aoMap,O.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,O.aoMapTransform)}function X(O,D){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,D.map)O.map.value=D.map,$(D.map,O.mapTransform)}function Y(O,D){O.dashSize.value=D.dashSize,O.totalSize.value=D.dashSize+D.gapSize,O.scale.value=D.scale}function U(O,D,P,B){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,O.size.value=D.size*P,O.scale.value=B*0.5,D.map)O.map.value=D.map,$(D.map,O.uvTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,$(D.alphaMap,O.alphaMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest}function H(O,D){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,O.rotation.value=D.rotation,D.map)O.map.value=D.map,$(D.map,O.mapTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,$(D.alphaMap,O.alphaMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest}function N(O,D){O.specular.value.copy(D.specular),O.shininess.value=Math.max(D.shininess,0.0001)}function q(O,D){if(D.gradientMap)O.gradientMap.value=D.gradientMap}function G(O,D){if(O.metalness.value=D.metalness,D.metalnessMap)O.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=D.roughness,D.roughnessMap)O.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,O.roughnessMapTransform);if(D.envMap)O.envMapIntensity.value=D.envMapIntensity}function E(O,D,P){if(O.ior.value=D.ior,D.diffuseRoughness>0){if(O.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)O.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(D.sheen>0){if(O.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),O.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)O.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,O.sheenColorMapTransform);if(D.sheenRoughnessMap)O.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(O.clearcoat.value=D.clearcoat,O.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)O.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,O.clearcoatMapTransform);if(D.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(O.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===n8)O.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)O.dispersion.value=D.dispersion;if(D.retroreflectivity>0)O.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(O.iridescence.value=D.iridescence,O.iridescenceIOR.value=D.iridescenceIOR,O.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)O.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,O.iridescenceMapTransform);if(D.iridescenceThicknessMap)O.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(D.transmission>0){if(O.transmission.value=D.transmission,O.transmissionSamplerMap.value=P.texture,O.transmissionSamplerSize.value.set(P.width,P.height),D.transmissionMap)O.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=D.thickness,D.thicknessMap)O.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=D.attenuationDistance,O.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(O.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)O.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=D.specularIntensity,O.specularColor.value.copy(D.specularColor),D.specularColorMap)O.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,O.specularColorMapTransform);if(D.specularIntensityMap)O.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,O.specularIntensityMapTransform)}function k(O,D){if(D.matcap)O.matcap.value=D.matcap}function z(O,D){let P=Q.get(D).light;O.referencePosition.value.setFromMatrixPosition(P.matrixWorld),O.nearDistance.value=P.shadow.camera.near,O.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function Sq(J,Q,$,K){let Z={},W={};function X(P,B){let A=B.program;K.uniformBlockBinding(P,A,Z[P.id])}function Y(P,B){let A=Z[P.id];if(A===void 0)k(P),A=U(P),Z[P.id]=A,P.addEventListener("dispose",O);let _=B.program;K.updateUBOMapping(P,_);let V=Q.render.frame;if(W[P.id]!==V)H(P),W[P.id]=V}function U(P){let B=J.createBuffer(),A=P.__size,_=P.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,A,_),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function H(P){let B=Z[P.id],A=P.uniforms,_=P.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let V=0,F=A.length;V<F;V++){let R=A[V];if(Array.isArray(R))for(let I=0,j=R.length;I<j;I++)N(R[I],V,I,_);else N(R,V,0,_)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(P,B,A,_){if(G(P,B,A,_)===!0){let{__offset:V,value:F}=P;if(Array.isArray(F)){let R=0;for(let I=0;I<F.length;I++){let j=F[I],T=z(j,!0);q(j,P.__data,R),R+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else q(F,P.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,V,P.__data)}}function q(P,B,A){if(typeof P==="number"||typeof P==="boolean")B[A]=P;else if(P.isMatrix3)B[A]=P.elements[0],B[A+1]=P.elements[1],B[A+2]=P.elements[2],B[A+3]=0,B[A+4]=P.elements[3],B[A+5]=P.elements[4],B[A+6]=P.elements[5],B[A+7]=0,B[A+8]=P.elements[6],B[A+9]=P.elements[7],B[A+10]=P.elements[8],B[A+11]=0;else if(ArrayBuffer.isView(P))B.set(P.subarray(0,B.length-A),A);else P.toArray(B,A)}function G(P,B,A,_){let V=P.value,F=B+"_"+A;if(Array.isArray(V)){if(_[F]===void 0)_[F]=[];let R=_[F],I=!1;for(let j=0;j<V.length;j++)if(E(V[j],R,j)===!0)I=!0;return I}return E(V,_,F)}function E(P,B,A){if(B[A]===void 0){if(typeof P==="number"||typeof P==="boolean")B[A]=P;else if(ArrayBuffer.isView(P))B[A]=P.slice();else B[A]=P.clone();return!0}else{let _=B[A];if(typeof P==="number"||typeof P==="boolean"){if(_!==P)return B[A]=P,!0}else if(ArrayBuffer.isView(P))return!0;else if(_.equals(P)===!1)return _.copy(P),!0}return!1}function k(P){let B=P.uniforms,A=0,_=16;for(let F=0,R=B.length;F<R;F++){let I=Array.isArray(B[F])?B[F]:[B[F]];for(let j=0,T=I.length;j<T;j++){let y=I[j],h=Array.isArray(y.value)?y.value:[y.value],f=Array.isArray(B[F])||Array.isArray(y.value),g=A;for(let x=0,s=h.length;x<s;x++){let l=h[x],a=z(l,f),I0=A%_,z0=I0%a.boundary,e=I0+z0;if(A+=z0,e!==0&&_-e<a.storage)A+=_-e;if(x===0)g=A;A+=a.storage}let n=y.type==="int"?Int32Array:y.type==="uint"?Uint32Array:Float32Array;y.__data=new n((A-g)/Float32Array.BYTES_PER_ELEMENT),y.__offset=g}}let V=A%_;if(V>0)A+=_-V;return P.__size=A,P.__cache={},this}function z(P,B){let A={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")A.boundary=4,A.storage=4;else if(P.isVector2)A.boundary=8,A.storage=8;else if(P.isVector3||P.isColor)A.boundary=16,A.storage=12;else if(P.isVector4)A.boundary=16,A.storage=16;else if(P.isMatrix3)A.boundary=16,A.storage=48;else if(P.isMatrix4)A.boundary=16,A.storage=64;else if(P.isTexture)d0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(P))A.boundary=16,A.storage=P.byteLength;else d0("WebGLRenderer: Unsupported uniform value type.",P);if(B===!0)A.boundary=16,A.storage=Math.ceil(A.storage/16)*16;return A}function O(P){let B=P.target;B.removeEventListener("dispose",O),J.deleteBuffer(Z[B.id]),delete Z[B.id],delete W[B.id]}function D(){for(let P in Z)J.deleteBuffer(Z[P]);Z={},W={}}return{bind:X,update:Y,dispose:D}}var jq=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i9=null;function fq(){if(i9===null)i9=new yQ(jq,16,16,l6,c9),i9.name="DFG_LUT",i9.minFilter=V9,i9.magFilter=V9,i9.wrapS=LQ,i9.wrapT=LQ,i9.generateMipmaps=!1,i9.needsUpdate=!0;return i9}class fZ{constructor(J={}){let{canvas:Q=mX(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:W=!1,antialias:X=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:U=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:q=!1,outputBufferType:G=S9}=J;this.isWebGLRenderer=!0;let E;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=$.getContextAttributes().alpha}else E=W;let k=G,z=new Set([qK,GK,NK]),O=new Set([S9,z6,OJ,u6,UK,HK]),D=new Uint32Array(4),P=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,_=null,V=[],F=[],R=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=d9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,j=!1,T=null,y=null,h=null,f=null;this._outputColorSpace=_7;let g=0,n=0,x=null,s=-1,l=null,a=new C8,I0=new C8,z0=null,e=new n0(0),X0=0,w0=Q.width,b0=Q.height,v0=1,B0=null,U8=null,e0=new C8(0,0,w0,b0),u0=new C8(0,0,w0,b0),Y8=!1,Q0=new h6,U0=new bQ,N0=!1,A0=!1,P0=new O8,h0=new w,y0=new C8,K8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q8=!1;function D8(){return x===null?v0:1}let b=$;function h8(L,v){return Q.getContext(L,v)}let a0,S8,F0,R8,l0,s0,x8,C,M,p,K0,J0,H0,D0,i,t,q0,x0,S,r,$0,Y0,k0;try{let L={alpha:!0,depth:K,stencil:Z,antialias:X,premultipliedAlpha:Y,preserveDrawingBuffer:U,powerPreference:H,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${sW}`);if(Q.addEventListener("webglcontextlost",G0,!1),Q.addEventListener("webglcontextrestored",t0,!1),Q.addEventListener("webglcontextcreationerror",f0,!1),b===null){if(b=h8("webgl2",L),b===null)if(h8("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}M0()}catch(L){throw Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",t0,!1),Q.removeEventListener("webglcontextcreationerror",f0,!1),p0("WebGLRenderer: "+L.message),L}function M0(){if(a0=new lN(b),a0.init(),$0=new Cq(b,a0),S8=new fN(b,a0,J,$0),F0=new Aq(b,a0),S8.reversedDepthBuffer&&q)F0.buffers.depth.setReversed(!0);y=b.createFramebuffer(),h=b.createFramebuffer(),f=b.createFramebuffer(),R8=new sN(b),l0=new Nq,s0=new Pq(b,a0,F0,l0,S8,$0,R8),x8=new dN(I),C=new nU(b),Y0=new SN(b,C),M=new cN(b,C,R8,Y0),p=new oN(b,M,C,Y0,R8),x0=new iN(b,S8,s0),i=new yN(l0),K0=new Hq(I,x8,a0,S8,Y0,i),J0=new Tq(I,l0),H0=new qq,D0=new Rq(a0),q0=new TN(I,x8,F0,p,E,Y),t=new Bq(I,p,S8),k0=new Sq(b,R8,S8,F0),S=new jN(b,a0,R8),r=new nN(b,a0,R8),R8.programs=K0.programs,I.capabilities=S8,I.extensions=a0,I.properties=l0,I.renderLists=H0,I.shadowMap=t,I.state=F0,I.info=R8}if(k!==S9)R=new rN(k,Q.width,Q.height,X,K,Z);let C0=new d5(I,b);this.xr=C0,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let L=a0.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=a0.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return v0},this.setPixelRatio=function(L){if(L===void 0||L===v0)return;v0=L,this.setSize(w0,b0,!1)},this.getSize=function(L){return L.set(w0,b0)},this.setSize=function(L,v,c=!0){if(C0.isPresenting){d0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(w0=L,b0=v,Q.width=Math.floor(L*v0),Q.height=Math.floor(v*v0),c===!0)Q.style.width=L+"px",Q.style.height=v+"px";if(R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,L,v)},this.getDrawingBufferSize=function(L){return L.set(w0*v0,b0*v0).floor()},this.setDrawingBufferSize=function(L,v,c){if(w0=L,b0=v,v0=c,Q.width=Math.floor(L*c),Q.height=Math.floor(v*c),R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,L,v)},this.setEffects=function(L){if(k===S9){p0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let v=0;v<L.length;v++)if(L[v].isOutputPass===!0){d0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(a)},this.getViewport=function(L){return L.copy(e0)},this.setViewport=function(L,v,c,m){if(L.isVector4)e0.set(L.x,L.y,L.z,L.w);else e0.set(L,v,c,m);F0.viewport(a.copy(e0).multiplyScalar(D8()).round())},this.getScissor=function(L){return L.copy(u0)},this.setScissor=function(L,v,c,m){if(L.isVector4)u0.set(L.x,L.y,L.z,L.w);else u0.set(L,v,c,m);F0.scissor(I0.copy(u0).multiplyScalar(D8()).round())},this.getScissorTest=function(){return Y8},this.setScissorTest=function(L){F0.setScissorTest(Y8=L)},this.setOpaqueSort=function(L){B0=L},this.setTransparentSort=function(L){U8=L},this.getClearColor=function(L){return L.copy(q0.getClearColor())},this.setClearColor=function(){q0.setClearColor(...arguments)},this.getClearAlpha=function(){return q0.getClearAlpha()},this.setClearAlpha=function(){q0.setClearAlpha(...arguments)},this.clear=function(L=!0,v=!0,c=!0){let m=0;if(L){let u=!1;if(x!==null){let E0=x.texture.format;u=z.has(E0)}if(u){let E0=x.texture.type,T0=O.has(E0),O0=q0.getClearColor(),L0=q0.getClearAlpha(),g0=O0.r,c0=O0.g,W8=O0.b;if(T0)D[0]=g0,D[1]=c0,D[2]=W8,D[3]=L0,b.clearBufferuiv(b.COLOR,0,D);else P[0]=g0,P[1]=c0,P[2]=W8,P[3]=L0,b.clearBufferiv(b.COLOR,0,P)}else m|=b.COLOR_BUFFER_BIT}if(v)m|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(c)m|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)b.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),T=L},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",t0,!1),Q.removeEventListener("webglcontextcreationerror",f0,!1),R!==null)R.dispose();q0.dispose(),H0.dispose(),D0.dispose(),s0.dispose(),l0.dispose(),x8.dispose(),p.dispose(),M.dispose(),Y0.dispose(),k0.dispose(),K0.dispose(),C0.dispose(),C0.removeEventListener("sessionstart",oZ),C0.removeEventListener("sessionend",aZ),_6.stop()};function G0(L){L.preventDefault(),WJ("WebGLRenderer: Context Lost."),j=!0}function t0(){WJ("WebGLRenderer: Context Restored."),j=!1;let L=R8.autoReset,v=t.enabled,c=t.autoUpdate,m=t.needsUpdate,u=t.type;M0(),R8.autoReset=L,t.enabled=v,t.autoUpdate=c,t.needsUpdate=m,t.type=u}function f0(L){p0("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function R0(L){let v=L.target;v.removeEventListener("dispose",R0),$8(v)}function $8(L){j8(L),l0.remove(L)}function j8(L){let v=l0.get(L).programs;if(v!==void 0){if(v.forEach(function(c){K0.releaseProgram(c)}),L.isShaderMaterial||L.isNodeMaterial)K0.releaseShaderCache(L)}}this.renderBufferDirect=function(L,v,c,m,u,E0){if(v===null)v=K8;let T0=u.isMesh&&u.matrixWorld.determinantAffine()<0,O0=VY(L,v,c,m,u);F0.setMaterial(m,T0);let L0=c.index,g0=1;if(m.wireframe===!0){if(L0=M.getWireframeAttribute(c),L0===void 0)return;g0=2}let c0=c.drawRange,W8=c.attributes.position,j0=c0.start*g0,Z8=(c0.start+c0.count)*g0;if(E0!==null)j0=Math.max(j0,E0.start*g0),Z8=Math.min(Z8,(E0.start+E0.count)*g0);if(L0!==null)j0=Math.max(j0,0),Z8=Math.min(Z8,L0.count);else if(W8!==void 0&&W8!==null)j0=Math.max(j0,0),Z8=Math.min(Z8,W8.count);let T8=Z8-j0;if(T8<0||T8===1/0)return;Y0.setup(u,m,O0,c,L0);let A8,L8=S;if(L0!==null)A8=C.get(L0),L8=r,L8.setIndex(A8);if(u.isMesh)if(m.wireframe===!0)F0.setLineWidth(m.wireframeLinewidth*D8()),L8.setMode(b.LINES);else L8.setMode(b.TRIANGLES);else if(u.isLine){let a8=m.linewidth;if(a8===void 0)a8=1;if(F0.setLineWidth(a8*D8()),u.isLineSegments)L8.setMode(b.LINES);else if(u.isLineLoop)L8.setMode(b.LINE_LOOP);else L8.setMode(b.LINE_STRIP)}else if(u.isPoints)L8.setMode(b.POINTS);else if(u.isSprite)L8.setMode(b.TRIANGLES);if(u.isBatchedMesh)if(!a0.get("WEBGL_multi_draw")){let{_multiDrawStarts:a8,_multiDrawCounts:S0,_multiDrawCount:W9}=u,E8=L0?C.get(L0).bytesPerElement:1,w6=l0.get(m).currentProgram.getUniforms();for(let r8=0;r8<W9;r8++)w6.setValue(b,"_gl_DrawID",r8),L8.render(a8[r8]/E8,S0[r8])}else L8.renderMultiDraw(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount);else if(u.isInstancedMesh)L8.renderInstances(j0,T8,u.count);else if(c.isInstancedBufferGeometry){let a8=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,S0=Math.min(c.instanceCount,a8);L8.renderInstances(j0,T8,S0)}else L8.render(j0,T8)};function O9(L,v,c,m){if(T!==null&&L.isNodeMaterial)T.setObject(m,L);if(N0===!0)i.setState(L,c,!1);if(L.transparent===!0&&L.side===J9&&L.forceSinglePass===!1)L.side=n8,L.needsUpdate=!0,d7(L,v,m),L.side=P7,L.needsUpdate=!0,d7(L,v,m),L.side=J9;else d7(L,v,m)}this.compile=function(L,v,c=null){if(c===null)c=L;if(T!==null)T.renderStart(L,v,c);if(_=D0.get(c),_.init(v),F.push(_),c.traverseVisible(function(u){if(u.isLight&&u.layers.test(v.layers)){if(_.pushLight(u),u.castShadow)_.pushShadow(u)}}),L!==c)L.traverseVisible(function(u){if(u.isLight&&u.layers.test(v.layers)){if(_.pushLight(u),u.castShadow)_.pushShadow(u)}});if(_.setupLights(),T!==null)T.updateLights(_.state.lightsArray);if(A0=this.localClippingEnabled,N0=i.init(this.clippingPlanes,A0),N0===!0)i.setGlobalState(this.clippingPlanes,v);if(T!==null)t.render(_.state.shadowsArray,c,v);let m=new Set;if(L.traverse(function(u){if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite))return;let E0=u.material;if(E0)if(Array.isArray(E0))for(let T0=0;T0<E0.length;T0++){let O0=E0[T0];O9(O0,c,v,u),m.add(O0)}else O9(E0,c,v,u),m.add(E0)}),_=F.pop(),T!==null)T.renderEnd();return m},this.compileAsync=function(L,v,c=null){let m=this.compile(L,v,c);return new Promise((u)=>{function E0(){if(m.forEach(function(T0){let L0=l0.get(T0).currentProgram;if(L0===void 0||L0.isReady())m.delete(T0)}),m.size===0){u(L);return}setTimeout(E0,10)}if(a0.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let k$=null;function kY(L){if(k$)k$(L)}function oZ(){_6.stop()}function aZ(){_6.start()}let _6=new C5;if(_6.setAnimationLoop(kY),typeof self!=="undefined")_6.setContext(self);this.setAnimationLoop=function(L){k$=L,C0.setAnimationLoop(L),L===null?_6.stop():_6.start()},C0.addEventListener("sessionstart",oZ),C0.addEventListener("sessionend",aZ),this.render=function(L,v){if(v!==void 0&&v.isCamera!==!0){p0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(T!==null)T.renderStart(L,v);let c=C0.enabled===!0&&C0.isPresenting===!0,m=R!==null&&(x===null||c)&&R.begin(I,x);if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(C0.enabled===!0&&C0.isPresenting===!0&&(R===null||R.isCompositing()===!1)){if(C0.cameraAutoUpdate===!0)C0.updateCamera(v);v=C0.getCamera()}if(L.isScene===!0)L.onBeforeRender(I,L,v,x);if(_=D0.get(L,F.length),_.init(v),_.state.textureUnits=s0.getTextureUnits(),F.push(_),P0.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera)U0.setFromArrayCamera(v);else Q0.setFromProjectionMatrix(P0,aK,v.reversedDepth);if(A0=this.localClippingEnabled,N0=i.init(this.clippingPlanes,A0),A=H0.get(L,V.length),A.init(),V.push(A),this.info.render.frame++,C0.enabled===!0&&C0.isPresenting===!0){let T0=I.xr.getDepthSensingMesh();if(T0!==null)R$(T0,v,-1/0,I.sortObjects)}if(R$(L,v,0,I.sortObjects),A.finish(),T!==null)T.updateLights(_.state.lightsArray);if(I.sortObjects===!0)A.sort(B0,U8);if(Q8=C0.enabled===!1||C0.isPresenting===!1||C0.hasDepthSensing()===!1,Q8)q0.addToRenderList(A,L);if(this.info.autoReset===!0)this.info.reset();if(N0===!0)i.beginShadows();let u=_.state.shadowsArray;if(t.render(u,L,v),N0===!0)i.endShadows();if((m&&R.hasRenderPass())===!1){let{opaque:T0,transmissive:O0}=A;if(_.setupLights(),v.isArrayCamera){let L0=v.cameras;if(O0.length>0)for(let g0=0,c0=L0.length;g0<c0;g0++){let W8=L0[g0];tZ(T0,O0,L,W8)}if(Q8)q0.render(L);for(let g0=0,c0=L0.length;g0<c0;g0++){let W8=L0[g0];rZ(A,L,W8,W8.viewport)}}else{if(O0.length>0)tZ(T0,O0,L,v);if(Q8)q0.render(L);rZ(A,L,v)}}if(x!==null&&n===0)s0.updateMultisampleRenderTarget(x),s0.updateRenderTargetMipmap(x);if(m)R.end(I);if(L.isScene===!0)L.onAfterRender(I,L,v);if(Y0.resetDefaultState(),s=-1,l=null,F.pop(),F.length>0){if(_=F[F.length-1],s0.setTextureUnits(_.state.textureUnits),N0===!0)i.setGlobalState(I.clippingPlanes,_.state.camera)}else _=null;if(V.pop(),V.length>0)A=V[V.length-1];else A=null;if(T!==null)T.renderEnd()};function R$(L,v,c,m){if(L.visible===!1)return;if(L.layers.test(v.layers)){if(L.isGroup)c=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(v)}else if(L.isLight){if(_.pushLight(L),L.castShadow)_.pushShadow(L)}else if(L.isSprite){let T0=v.isArrayCamera?U0:Q0;if(!L.frustumCulled||L.intersectsFrustum(T0)){if(m)y0.setFromMatrixPosition(L.matrixWorld).applyMatrix4(P0);let O0=p.update(L),L0=L.material;if(L0.visible)A.push(L,O0,L0,c,y0.z,null,v)}}else if(L.isMesh||L.isLine||L.isPoints){let T0=v.isArrayCamera?U0:Q0;if(!L.frustumCulled||L.intersectsFrustum(T0)){let O0=p.update(L),L0=L.material;if(m){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();y0.copy(L.boundingSphere.center)}else{if(O0.boundingSphere===null)O0.computeBoundingSphere();y0.copy(O0.boundingSphere.center)}y0.applyMatrix4(L.matrixWorld).applyMatrix4(P0)}if(Array.isArray(L0)){let g0=O0.groups;for(let c0=0,W8=g0.length;c0<W8;c0++){let j0=g0[c0],Z8=L0[j0.materialIndex];if(Z8&&Z8.visible)A.push(L,O0,Z8,c,y0.z,j0,v)}}else if(L0.visible)A.push(L,O0,L0,c,y0.z,null,v)}}}let E0=L.children;for(let T0=0,O0=E0.length;T0<O0;T0++)R$(E0[T0],v,c,m)}function rZ(L,v,c,m){let{opaque:u,transmissive:E0,transparent:T0}=L;if(_.setupLightsView(c),N0===!0)i.setGlobalState(I.clippingPlanes,c);if(m)F0.viewport(a.copy(m));if(u.length>0)xJ(u,v,c);if(E0.length>0)xJ(E0,v,c);if(T0.length>0)xJ(T0,v,c);F0.buffers.depth.setTest(!0),F0.buffers.depth.setMask(!0),F0.buffers.color.setMask(!0),F0.setPolygonOffset(!1)}function tZ(L,v,c,m){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[m.id]===void 0){let j0=a0.has("EXT_color_buffer_half_float")||a0.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[m.id]=new L9(1,1,{generateMipmaps:!0,type:j0?c9:S9,minFilter:I7,samples:Math.max(4,S8.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:X8.workingColorSpace})}let E0=_.state.transmissionRenderTarget[m.id],T0=m.viewport||a;E0.setSize(T0.z*I.transmissionResolutionScale,T0.w*I.transmissionResolutionScale);let O0=I.getRenderTarget(),L0=I.getActiveCubeFace(),g0=I.getActiveMipmapLevel();if(I.setRenderTarget(E0),I.getClearColor(e),X0=I.getClearAlpha(),X0<1)I.setClearColor(16777215,0.5);if(I.clear(),Q8)q0.render(c);let c0=I.toneMapping;I.toneMapping=d9;let W8=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(_.setupLightsView(m),N0===!0)i.setGlobalState(I.clippingPlanes,m);if(xJ(L,c,m),s0.updateMultisampleRenderTarget(E0),s0.updateRenderTargetMipmap(E0),a0.has("WEBGL_multisampled_render_to_texture")===!1){let j0=!1;for(let Z8=0,T8=v.length;Z8<T8;Z8++){let A8=v[Z8],{object:L8,geometry:a8,material:S0,group:W9}=A8;if(S0.side===J9&&L8.layers.test(m.layers)){let E8=S0.side;S0.side=n8,S0.needsUpdate=!0,eZ(L8,c,m,a8,S0,W9),S0.side=E8,S0.needsUpdate=!0,j0=!0}}if(j0===!0)s0.updateMultisampleRenderTarget(E0),s0.updateRenderTargetMipmap(E0)}if(I.setRenderTarget(O0,L0,g0),I.setClearColor(e,X0),W8!==void 0)m.viewport=W8;I.toneMapping=c0}function xJ(L,v,c){let m=v.isScene===!0?v.overrideMaterial:null;for(let u=0,E0=L.length;u<E0;u++){let T0=L[u],{object:O0,geometry:L0,group:g0}=T0,c0=T0.material;if(c0.allowOverride===!0&&m!==null)c0=m;if(O0.layers.test(c.layers))eZ(O0,v,c,L0,c0,g0)}}function eZ(L,v,c,m,u,E0){if(T!==null&&u.isNodeMaterial)T.setObject(L,u);if(L.onBeforeRender(I,v,c,m,u,E0),L.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),u.onBeforeRender(I,v,c,m,L,E0),u.transparent===!0&&u.side===J9&&u.forceSinglePass===!1)u.side=n8,u.needsUpdate=!0,I.renderBufferDirect(c,v,m,u,L,E0),u.side=P7,u.needsUpdate=!0,I.renderBufferDirect(c,v,m,u,L,E0),u.side=J9;else I.renderBufferDirect(c,v,m,u,L,E0);L.onAfterRender(I,v,c,m,u,E0)}function JW(L){let v=0;for(let c of L)if(c.texture!==null)v++;return v}function d7(L,v,c){if(v.isScene!==!0)v=K8;let m=l0.get(L),u=_.state.lights,E0=_.state.shadowsArray,T0=u.state.version,O0=K0.getParameters(L,u.state,E0,v,c,_.state.lightProbeGridArray),L0=K0.getProgramCacheKey(O0),g0=m.programs;m.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?v.environment:null,m.fog=v.fog;let c0=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;if(m.envMap=x8.get(L.envMap||m.environment,c0),m.envMapRotation=m.environment!==null&&L.envMap===null?v.environmentRotation:L.envMapRotation,g0===void 0)L.addEventListener("dispose",R0),g0=new Map,m.programs=g0,m.programVariants=new Map;let W8=g0.get(L0);if(W8!==void 0){if(m.currentProgram===W8&&m.lightsStateVersion===T0)return $W(L,O0),W8}else{if(O0.uniforms=K0.getUniforms(L),T!==null&&L.isNodeMaterial)T.build(L,c,O0);L.onBeforeCompile(O0,I),W8=K0.acquireProgram(O0,L0),g0.set(L0,W8),m.uniforms=O0.uniforms}let j0=m.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)j0.clippingPlanes=i.uniform;if($W(L,O0),m.needsLights=LY(L),m.lightsStateVersion=T0,m.needsLights)j0.ambientLightColor.value=u.state.ambient,j0.sunLights.value=u.state.sun,j0.sunLightShadows.value=u.state.sunShadow,j0.directionalLights.value=u.state.directional,j0.directionalLightShadows.value=u.state.directionalShadow,j0.spotLights.value=u.state.spot,j0.spotLightShadows.value=u.state.spotShadow,j0.rectAreaLights.value=u.state.rectArea,j0.ltc_1.value=u.state.rectAreaLTC1,j0.ltc_2.value=u.state.rectAreaLTC2,j0.pointLights.value=u.state.point,j0.pointLightShadows.value=u.state.pointShadow,j0.hemisphereLights.value=u.state.hemi,j0.sunShadowMatrix.value=u.state.sunShadowMatrix,j0.sunShadowCascade.value=u.state.sunShadowCascade,j0.directionalShadowMatrix.value=u.state.directionalShadowMatrix,j0.spotLightMatrix.value=u.state.spotLightMatrix,j0.spotLightMap.value=u.state.spotLightMap,j0.pointShadowMatrix.value=u.state.pointShadowMatrix;return m.numLightProbeGrids=JW(_.state.lightProbeGridArray),m.currentProgram=W8,m.uniformsList=null,W8}function RY(L,v,c,m,u){let E0=l0.get(L),T0=E0.currentProgram.id+","+m+","+u,O0=E0.programVariants.get(T0);if(O0===void 0)O0=d7(L,v,c),E0.programVariants.set(T0,O0);else E0.currentProgram=O0,E0.uniformsList=null,E0.outputColorSpace=m,E0.toneMapping=u;return O0}function QW(L){if(L.uniformsList===null){let v=L.currentProgram.getUniforms();L.uniformsList=jJ.seqWithValue(v.seq,L.uniforms)}return L.uniformsList}function $W(L,v){let c=l0.get(L);c.outputColorSpace=v.outputColorSpace,c.batching=v.batching,c.batchingColor=v.batchingColor,c.instancing=v.instancing,c.instancingColor=v.instancingColor,c.instancingMorph=v.instancingMorph,c.skinning=v.skinning,c.morphTargets=v.morphTargets,c.morphNormals=v.morphNormals,c.morphColors=v.morphColors,c.morphTargetsCount=v.morphTargetsCount,c.numClippingPlanes=v.numClippingPlanes,c.numIntersection=v.numClipIntersection,c.vertexAlphas=v.vertexAlphas,c.vertexTangents=v.vertexTangents,c.toneMapping=v.toneMapping}function VY(L,v,c,m,u){if(v.isScene!==!0)v=K8;s0.resetTextureUnits();let E0=v.fog,T0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?v.environment:null,O0=x===null?I.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:X8.workingColorSpace,L0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,g0=x8.get(m.envMap||T0,L0),c0=m.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,W8=!!c.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),j0=!!c.morphAttributes.position,Z8=!!c.morphAttributes.normal,T8=!!c.morphAttributes.color,A8=d9;if(m.toneMapped){if(x===null||x.isXRRenderTarget===!0)A8=I.toneMapping}let L8=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,a8=L8!==void 0?L8.length:0,S0=l0.get(m),W9=_.state.lights;if(N0===!0){if(A0===!0||L!==l){let P8=L===l&&m.id===s;i.setState(m,L,P8)}}let E8=!1,w6=!1;if(m.version===S0.__version){if(S0.needsLights&&S0.lightsStateVersion!==W9.state.version)E8=!0;else if(u.isBatchedMesh&&S0.batching===!1)E8=!0;else if(!u.isBatchedMesh&&S0.batching===!0)E8=!0;else if(u.isBatchedMesh&&S0.batchingColor===!0&&u._colorsTexture===null)E8=!0;else if(u.isBatchedMesh&&S0.batchingColor===!1&&u._colorsTexture!==null)E8=!0;else if(u.isInstancedMesh&&S0.instancing===!1)E8=!0;else if(!u.isInstancedMesh&&S0.instancing===!0)E8=!0;else if(u.isSkinnedMesh&&S0.skinning===!1)E8=!0;else if(!u.isSkinnedMesh&&S0.skinning===!0)E8=!0;else if(u.isInstancedMesh&&S0.instancingColor===!0&&u.instanceColor===null)E8=!0;else if(u.isInstancedMesh&&S0.instancingColor===!1&&u.instanceColor!==null)E8=!0;else if(u.isInstancedMesh&&S0.instancingMorph===!0&&u.morphTexture===null)E8=!0;else if(u.isInstancedMesh&&S0.instancingMorph===!1&&u.morphTexture!==null)E8=!0;else if(S0.envMap!==g0)E8=!0;else if(m.fog===!0&&S0.fog!==E0)E8=!0;else if(S0.numClippingPlanes!==void 0&&(S0.numClippingPlanes!==i.numPlanes||S0.numIntersection!==i.numIntersection))E8=!0;else if(S0.vertexAlphas!==c0)E8=!0;else if(S0.vertexTangents!==W8)E8=!0;else if(S0.morphTargets!==j0)E8=!0;else if(S0.morphNormals!==Z8)E8=!0;else if(S0.morphColors!==T8)E8=!0;else if(S0.morphTargetsCount!==a8)E8=!0;else if(S0.numLightProbeGrids!==JW(_.state.lightProbeGridArray))E8=!0;else if(S0.outputColorSpace!==O0||S0.toneMapping!==A8)w6=!0}else E8=!0,S0.__version=m.version;let r8=S0.currentProgram;if(E8===!0||w6===!0){if(r8=w6===!0?RY(m,v,u,O0,A8):d7(m,v,u),T&&m.isNodeMaterial)T.onUpdateProgram(m,r8,S0)}let gJ=!1,D6=!1,T6=!1,N8=r8.getUniforms(),d8=S0.uniforms;if(F0.useProgram(r8.program))gJ=!0,D6=!0,T6=!0;if(m.id!==s)s=m.id,D6=!0;if(gJ||l!==L){if(F0.buffers.depth.getReversed()&&L.reversedDepth!==!0)L._reversedDepth=!0,L.updateProjectionMatrix();N8.setValue(b,"projectionMatrix",L.projectionMatrix),N8.setValue(b,"viewMatrix",L.matrixWorldInverse);let g8=N8.map.cameraPosition;if(g8!==void 0)g8.setValue(b,h0.setFromMatrixPosition(L.matrixWorld));if(S8.logarithmicDepthBuffer)N8.setValue(b,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)N8.setValue(b,"isOrthographic",L.isOrthographicCamera===!0);if(l!==L)l=L,D6=!0,T6=!0}if(S0.needsLights){if(W9.state.sunShadowMap.length>0)N8.setValue(b,"sunShadowMap",W9.state.sunShadowMap,s0);if(W9.state.directionalShadowMap.length>0)N8.setValue(b,"directionalShadowMap",W9.state.directionalShadowMap,s0);if(W9.state.spotShadowMap.length>0)N8.setValue(b,"spotShadowMap",W9.state.spotShadowMap,s0);if(W9.state.pointShadowMap.length>0)N8.setValue(b,"pointShadowMap",W9.state.pointShadowMap,s0)}if(u.isSkinnedMesh){N8.setOptional(b,u,"bindMatrix"),N8.setOptional(b,u,"bindMatrixInverse");let P8=u.skeleton;if(P8){if(P8.boneTexture===null)P8.computeBoneTexture();N8.setValue(b,"boneTexture",P8.boneTexture,s0)}}if(u.isBatchedMesh){if(N8.setOptional(b,u,"batchingTexture"),N8.setValue(b,"batchingTexture",u._matricesTexture,s0),N8.setOptional(b,u,"batchingIdTexture"),N8.setValue(b,"batchingIdTexture",u._indirectTexture,s0),N8.setOptional(b,u,"batchingColorTexture"),u._colorsTexture!==null)N8.setValue(b,"batchingColorTexture",u._colorsTexture,s0)}let C9=c.morphAttributes;if(C9.position!==void 0||C9.normal!==void 0||C9.color!==void 0)x0.update(u,c,r8);if(D6||S0.receiveShadow!==u.receiveShadow)S0.receiveShadow=u.receiveShadow,N8.setValue(b,"receiveShadow",u.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&v.environment!==null)d8.envMapIntensity.value=v.environmentIntensity;if(d8.dfgLUT!==void 0)d8.dfgLUT.value=fq();if(D6){if(N8.setValue(b,"toneMappingExposure",I.toneMappingExposure),S0.needsLights)MY(d8,T6);if(E0&&m.fog===!0)J0.refreshFogUniforms(d8,E0);if(J0.refreshMaterialUniforms(d8,m,v0,b0,_.state.transmissionRenderTarget[L.id]),S0.needsLights&&S0.numLightProbeGrids>0){let P8=B,g8=0;for(let x9 of _.state.lightProbeGridArray){if(x9.texture===null)continue;P8.textures[g8]=x9.texture,P8.min[g8]=x9.boundingBox.min,P8.max[g8]=x9.boundingBox.max,P8.resolution[g8]=x9.resolution,P8.intensity[g8]=x9.intensity,g8++}for(let x9 in P8)P8[x9].length=g8;d8.probesSH.value=P8.textures,d8.probesMin.value=P8.min,d8.probesMax.value=P8.max,d8.probesResolution.value=P8.resolution,d8.probesIntensity.value=P8.intensity}jJ.upload(b,QW(S0),d8,s0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)jJ.upload(b,QW(S0),d8,s0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)N8.setValue(b,"center",u.center);if(N8.setValue(b,"modelViewMatrix",u.modelViewMatrix),N8.setValue(b,"normalMatrix",u.normalMatrix),N8.setValue(b,"modelMatrix",u.matrixWorld),m.uniformsGroups!==void 0){let P8=m.uniformsGroups;for(let g8=0,x9=P8.length;g8<x9;g8++){let ZW=P8[g8];k0.update(ZW,r8),k0.bind(ZW,r8)}}return r8}function MY(L,v){L.ambientLightColor.needsUpdate=v,L.sunLights.needsUpdate=v,L.sunLightShadows.needsUpdate=v,L.directionalLights.needsUpdate=v,L.directionalLightShadows.needsUpdate=v,L.pointLights.needsUpdate=v,L.pointLightShadows.needsUpdate=v,L.spotLights.needsUpdate=v,L.spotLightShadows.needsUpdate=v,L.rectAreaLights.needsUpdate=v,L.hemisphereLights.needsUpdate=v}function LY(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return n},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(L,v,c){let m=l0.get(L);if(m.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;l0.get(L.texture).__webglTexture=v,l0.get(L.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:c,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,v){let c=l0.get(L);c.__webglFramebuffer=v,c.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(L,v=0,c=0){x=L,g=v,n=c;let m=null,u=!1,E0=!1;if(L){let O0=l0.get(L);if(O0.__useDefaultFramebuffer!==void 0){F0.bindFramebuffer(b.FRAMEBUFFER,O0.__webglFramebuffer),a.copy(L.viewport),I0.copy(L.scissor),z0=L.scissorTest,F0.viewport(a),F0.scissor(I0),F0.setScissorTest(z0),s=-1;return}else if(O0.__webglFramebuffer===void 0)s0.setupRenderTarget(L);else if(O0.__hasExternalTextures)s0.rebindTextures(L,l0.get(L.texture).__webglTexture,l0.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let c0=L.depthTexture;if(O0.__boundDepthTexture!==c0){if(c0!==null&&l0.has(c0)&&(L.width!==c0.image.width||L.height!==c0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");s0.setupDepthRenderbuffer(L)}}let L0=L.texture;if(L0.isData3DTexture||L0.isDataArrayTexture||L0.isCompressedArrayTexture)E0=!0;let g0=l0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(g0[v]))m=g0[v][c];else m=g0[v];u=!0}else if(L.samples>0&&s0.useMultisampledRTT(L)===!1)m=l0.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(g0))m=g0[c];else m=g0;a.copy(L.viewport),I0.copy(L.scissor),z0=L.scissorTest}else a.copy(e0).multiplyScalar(v0).round(),I0.copy(u0).multiplyScalar(v0).round(),z0=Y8;if(c!==0)m=y;if(F0.bindFramebuffer(b.FRAMEBUFFER,m))F0.drawBuffers(L,m);if(F0.viewport(a),F0.scissor(I0),F0.setScissorTest(z0),u){let O0=l0.get(L.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+v,O0.__webglTexture,c)}else if(E0){let O0=v;for(let L0=0;L0<L.textures.length;L0++){let g0=l0.get(L.textures[L0]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+L0,g0.__webglTexture,c,O0)}}else if(L!==null&&c!==0){let O0=l0.get(L.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,O0.__webglTexture,c)}s=-1};function KW(L){let v=l0.get(L);if(v.__readFormat!==L.format||v.__readType!==L.type)v.__readFormat=L.format,v.__readType=L.type,v.__formatReadable=S8.textureFormatReadable(L.format),v.__typeReadable=S8.textureTypeReadable(L.type);return v}if(this.readRenderTargetPixels=function(L,v,c,m,u,E0,T0,O0=0){if(!(L&&L.isWebGLRenderTarget)){p0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L0=l0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&T0!==void 0)L0=L0[T0];if(Array.isArray(L0))L0=L0[0];if(L0){let g0=F0.getBoundFramebuffer(b.READ_FRAMEBUFFER);F0.bindFramebuffer(b.READ_FRAMEBUFFER,L0);try{let c0=L.textures[O0],W8=c0.format,j0=c0.type;if(L.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+O0);let Z8=KW(c0);if(Z8.__formatReadable===!1){p0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Z8.__typeReadable===!1){p0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=L.width-m&&(c>=0&&c<=L.height-u))b.readPixels(v,c,m,u,$0.convert(W8),$0.convert(j0),E0)}finally{F0.bindFramebuffer(b.READ_FRAMEBUFFER,g0)}}},this.readRenderTargetPixelsAsync=async function(L,v,c,m,u,E0,T0,O0=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L0=l0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&T0!==void 0)L0=L0[T0];if(Array.isArray(L0))L0=L0[0];if(L0)if(v>=0&&v<=L.width-m&&(c>=0&&c<=L.height-u)){let g0=F0.getBoundFramebuffer(b.READ_FRAMEBUFFER);F0.bindFramebuffer(b.READ_FRAMEBUFFER,L0);let c0=L.textures[O0],W8=c0.format,j0=c0.type;if(L.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+O0);let Z8=KW(c0);if(Z8.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Z8.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let T8=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,T8),b.bufferData(b.PIXEL_PACK_BUFFER,E0.byteLength,b.STREAM_READ),b.readPixels(v,c,m,u,$0.convert(W8),$0.convert(j0),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),F0.bindFramebuffer(b.READ_FRAMEBUFFER,g0);let A8=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await dX(b,A8,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,T8),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,E0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(T8),b.deleteSync(A8),E0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,v=null,c=0){let m=Math.pow(2,-c),u=Math.floor(L.image.width*m),E0=Math.floor(L.image.height*m),T0=v!==null?v.x:0,O0=v!==null?v.y:0;s0.setTexture2D(L,0),F0.activeTexture(b.TEXTURE0),b.copyTexSubImage2D(b.TEXTURE_2D,c,0,0,T0,O0,u,E0),F0.unbindTexture()},this.copyTextureToTexture=function(L,v,c=null,m=null,u=0,E0=0){let T0,O0,L0,g0,c0,W8,j0,Z8,T8,A8=L.isCompressedTexture?L.mipmaps[E0]:L.image;if(c!==null)T0=c.max.x-c.min.x,O0=c.max.y-c.min.y,L0=c.isBox3?c.max.z-c.min.z:1,g0=c.min.x,c0=c.min.y,W8=c.isBox3?c.min.z:0;else{let N8=Math.pow(2,-u);if(T0=Math.floor(L.width*N8),O0=Math.floor(L.height*N8),L.isDataArrayTexture)L0=A8.depth;else if(L.isData3DTexture)L0=Math.floor(A8.depth*N8);else L0=1;g0=0,c0=0,W8=0}if(m!==null)j0=m.x,Z8=m.y,T8=m.z;else j0=0,Z8=0,T8=0;let L8=$0.convert(v.format),a8=$0.convert(v.type),S0;if(v.isData3DTexture)s0.setTexture3D(v,0),S0=b.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)s0.setTexture2DArray(v,0),S0=b.TEXTURE_2D_ARRAY;else s0.setTexture2D(v,0),S0=b.TEXTURE_2D;F0.activeTexture(b.TEXTURE0),F0.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,v.flipY),F0.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),F0.pixelStorei(b.UNPACK_ALIGNMENT,v.unpackAlignment);let W9=F0.getParameter(b.UNPACK_ROW_LENGTH),E8=F0.getParameter(b.UNPACK_IMAGE_HEIGHT),w6=F0.getParameter(b.UNPACK_SKIP_PIXELS),r8=F0.getParameter(b.UNPACK_SKIP_ROWS),gJ=F0.getParameter(b.UNPACK_SKIP_IMAGES);F0.pixelStorei(b.UNPACK_ROW_LENGTH,A8.width),F0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,A8.height),F0.pixelStorei(b.UNPACK_SKIP_PIXELS,g0),F0.pixelStorei(b.UNPACK_SKIP_ROWS,c0),F0.pixelStorei(b.UNPACK_SKIP_IMAGES,W8);let D6=L.isDataArrayTexture||L.isData3DTexture,T6=v.isDataArrayTexture||v.isData3DTexture;if(L.isDepthTexture){let N8=l0.get(L),d8=l0.get(v),C9=l0.get(N8.__renderTarget),P8=l0.get(d8.__renderTarget);F0.bindFramebuffer(b.READ_FRAMEBUFFER,C9.__webglFramebuffer),F0.bindFramebuffer(b.DRAW_FRAMEBUFFER,P8.__webglFramebuffer);for(let g8=0;g8<L0;g8++){if(D6)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,l0.get(L).__webglTexture,u,W8+g8),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,l0.get(v).__webglTexture,E0,T8+g8);b.blitFramebuffer(g0,c0,g0+T0,c0+O0,j0,Z8,j0+T0,Z8+O0,b.DEPTH_BUFFER_BIT,b.NEAREST)}F0.bindFramebuffer(b.READ_FRAMEBUFFER,null),F0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(u!==0||L.isRenderTargetTexture||l0.has(L)){let N8=l0.get(L),d8=l0.get(v);F0.bindFramebuffer(b.READ_FRAMEBUFFER,h),F0.bindFramebuffer(b.DRAW_FRAMEBUFFER,f);for(let C9=0;C9<L0;C9++){if(D6)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,N8.__webglTexture,u,W8+C9);else b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,N8.__webglTexture,u);if(T6)b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,d8.__webglTexture,E0,T8+C9);else b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,d8.__webglTexture,E0);if(u!==0)b.blitFramebuffer(g0,c0,g0+T0,c0+O0,j0,Z8,j0+T0,Z8+O0,b.COLOR_BUFFER_BIT,b.NEAREST);else if(T6)b.copyTexSubImage3D(S0,E0,j0,Z8,T8+C9,g0,c0,T0,O0);else b.copyTexSubImage2D(S0,E0,j0,Z8,g0,c0,T0,O0)}F0.bindFramebuffer(b.READ_FRAMEBUFFER,null),F0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(T6)if(L.isDataTexture||L.isData3DTexture)b.texSubImage3D(S0,E0,j0,Z8,T8,T0,O0,L0,L8,a8,A8.data);else if(v.isCompressedArrayTexture)b.compressedTexSubImage3D(S0,E0,j0,Z8,T8,A8.width,A8.height,L0,L8,A8.data);else b.texSubImage3D(S0,E0,j0,Z8,T8,T0,O0,L0,L8,a8,A8);else if(L.isDataTexture)b.texSubImage2D(b.TEXTURE_2D,E0,j0,Z8,T0,O0,L8,a8,A8.data);else if(L.isCompressedTexture)b.compressedTexSubImage2D(b.TEXTURE_2D,E0,j0,Z8,A8.width,A8.height,L8,A8.data);else b.texSubImage2D(b.TEXTURE_2D,E0,j0,Z8,T0,O0,L8,a8,A8);if(F0.pixelStorei(b.UNPACK_ROW_LENGTH,W9),F0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,E8),F0.pixelStorei(b.UNPACK_SKIP_PIXELS,w6),F0.pixelStorei(b.UNPACK_SKIP_ROWS,r8),F0.pixelStorei(b.UNPACK_SKIP_IMAGES,gJ),E0===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0)b.generateMipmap(S0);F0.unbindTexture()},this.initRenderTarget=function(L){if(l0.get(L).__webglFramebuffer===void 0)s0.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)s0.setTextureCube(L,0);else if(L.isData3DTexture)s0.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)s0.setTexture2DArray(L,0);else s0.setTexture2D(L,0);F0.unbindTexture()},this.resetState=function(){g=0,n=0,x=null,F0.reset(),Y0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return aK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=X8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=X8._getUnpackColorSpace()}}var C6={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},q8=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +200€",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+100€ Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],c5=[0,50,100,200],yZ=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra 200€.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras 200€).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras 200€).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras 200€.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras 150€.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas 75€.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas 25€ por cada casa y 100€ por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das 25€ a cada jugador.",action:"payEach",amount:25}],vZ=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras 200€.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras 100€.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas 50€.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras 30€ de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras 50€.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas 100€.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras 100€.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas 50€.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: 40€ por casa y 115€ por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra 200€.",action:"moveTo",target:0}],I6=[{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna 3D",color:"#16a34a",hex:2278750},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco 3D",color:"#8b5cf6",hex:9133302},{id:"car",emoji:"\uD83C\uDFCE️",label:"Deportivo 3D",color:"#dc2626",hex:15680580},{id:"crown",emoji:"\uD83D\uDC51",label:"Corona Oro 3D",color:"#eab308",hex:16436245},{id:"guitar",emoji:"\uD83C\uDFB8",label:"Guitarra 3D",color:"#ea580c",hex:16347926},{id:"bag",emoji:"\uD83C\uDF92",label:"Mochila IES 3D",color:"#2563eb",hex:3900150}];var n5={type:"change"},hZ={type:"start"},i5={type:"end"},X$=new n6,s5=new R9,yq=Math.cos(70*B6.DEG2RAD),u8=new w,G9=2*Math.PI,k8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bZ=0.000001;class xZ extends eQ{constructor(J,Q=null){super(J,Q);if(this.state=k8.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:V6.ROTATE,MIDDLE:V6.DOLLY,RIGHT:V6.PAN},this.touches={ONE:M6.ROTATE,TWO:M6.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new M9,this._lastTargetPosition=new w,this._quat=new M9().setFromUnitVectors(J.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wJ,this._sphericalDelta=new wJ,this._scale=1,this._panOffset=new w,this._rotateStart=new o,this._rotateEnd=new o,this._rotateDelta=new o,this._panStart=new o,this._panEnd=new o,this._panDelta=new o,this._dollyStart=new o,this._dollyEnd=new o,this._dollyDelta=new o,this._dollyDirection=new w,this._mouse=new o,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bq.bind(this),this._onPointerDown=vq.bind(this),this._onPointerUp=hq.bind(this),this._onContextMenu=lq.bind(this),this._onMouseWheel=pq.bind(this),this._onKeyDown=mq.bind(this),this._onTouchStart=uq.bind(this),this._onTouchMove=dq.bind(this),this._onMouseDown=xq.bind(this),this._onMouseMove=gq.bind(this),this._interceptControlDown=cq.bind(this),this._interceptControlUp=nq.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=k8.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(n5),this.update(),this.state=k8.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if(u8.copy(Q).sub(this.target),u8.applyQuaternion(this._quat),this._spherical.setFromVector3(u8),this.autoRotate&&this.state===k8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,K=this.maxAzimuthAngle;if(isFinite($)&&isFinite(K)){if($<-Math.PI)$+=G9;else if($>Math.PI)$-=G9;if(K<-Math.PI)K+=G9;else if(K>Math.PI)K-=G9;if($<=K)this._spherical.theta=Math.max($,Math.min(K,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+K)/2?Math.max($,this._spherical.theta):Math.min(K,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let Z=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let W=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),Z=W!=this._spherical.radius}if(u8.setFromSpherical(this._spherical),u8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(u8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let W=null;if(this.object.isPerspectiveCamera){let X=u8.length();W=this._clampDistance(X*this._scale);let Y=X-W;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),Z=!!Y}else if(this.object.isOrthographicCamera){let X=new w(this._mouse.x,this._mouse.y,0);X.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),Z=Y!==this.object.zoom;let U=new w(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(X),this.object.updateMatrixWorld(),W=u8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(W!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(W).add(this.object.position);else if(X$.origin.copy(this.object.position),X$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(X$.direction))<yq)this.object.lookAt(this.target);else s5.setFromNormalAndCoplanarPoint(this.object.up,this.target),X$.intersectPlane(s5,this.target)}else if(this.object.isOrthographicCamera){let W=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),W!==this.object.zoom)this.object.updateProjectionMatrix(),Z=!0}if(this._scale=1,this._performCursorZoom=!1,Z||this._lastPosition.distanceToSquared(this.object.position)>bZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bZ||this._lastTargetPosition.distanceToSquared(this.target)>bZ)return this.dispatchEvent(n5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return G9/60*this.autoRotateSpeed*J;else return G9/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){u8.setFromMatrixColumn(Q,0),u8.multiplyScalar(-J),this._panOffset.add(u8)}_panUp(J,Q){if(this.screenSpacePanning===!0)u8.setFromMatrixColumn(Q,1);else u8.setFromMatrixColumn(Q,0),u8.crossVectors(this.object.up,u8);u8.multiplyScalar(J),this._panOffset.add(u8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let K=this.object.position;u8.copy(K).sub(this.target);let Z=u8.length();Z*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*Z/$.clientHeight,this.object.matrix),this._panUp(2*Q*Z/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),K=J-$.left,Z=Q-$.top,W=$.width,X=$.height;this._mouse.x=K/W*2-1,this._mouse.y=-(Z/X)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientY),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(G9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(G9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(G9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-G9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(G9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-G9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._rotateStart.set($,K)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panStart.set($,K)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyStart.set(0,Z)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),K=0.5*(J.pageX+$.x),Z=0.5*(J.pageY+$.y);this._rotateEnd.set(K,Z)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(G9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(G9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panEnd.set($,K)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyEnd.set(0,Z),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let W=(J.pageX+Q.x)*0.5,X=(J.pageY+Q.y)*0.5;this._updateZoomParameters(W,X)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new o,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function vq(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function bq(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function hq(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(i5),this.state=k8.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function xq(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case V6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=k8.DOLLY;break;case V6.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=k8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=k8.ROTATE}break;case V6.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=k8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=k8.PAN}break;default:this.state=k8.NONE}if(this.state!==k8.NONE)this.dispatchEvent(hZ)}function gq(J){switch(this.state){case k8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case k8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case k8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function pq(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==k8.NONE)return;J.preventDefault(),this.dispatchEvent(hZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(i5)}function mq(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function uq(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case M6.ROTATE:if(this.enableRotate===!1){this.state=k8.NONE;break}this._handleTouchStartRotate(J),this.state=k8.TOUCH_ROTATE;break;case M6.PAN:if(this.enablePan===!1){this.state=k8.NONE;break}this._handleTouchStartPan(J),this.state=k8.TOUCH_PAN;break;default:this.state=k8.NONE}break;case 2:switch(this.touches.TWO){case M6.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=k8.TOUCH_DOLLY_PAN;break;case M6.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=k8.TOUCH_DOLLY_ROTATE;break;default:this.state=k8.NONE}break;default:this.state=k8.NONE}if(this.state!==k8.NONE)this.dispatchEvent(hZ)}function dq(J){switch(this._trackPointer(J),this.state){case k8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case k8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case k8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case k8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=k8.NONE}}function lq(J){if(this.enabled===!1)return;J.preventDefault()}function cq(J){if(J.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function nq(J){if(J.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class gZ extends w7{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new I8;J.deleteAttribute("uv");let Q=new W0({side:n8}),$=new W0,K=new y7(16777215,900,28,2);K.position.set(0.418,16.199,0.3),this.add(K);let Z=new Z0(J,Q);Z.position.set(-0.757,13.219,0.717),Z.scale.set(31.713,28.305,28.591),this.add(Z);let W=new vQ(J,$,6),X=new c8;X.position.set(-10.906,2.009,1.846),X.rotation.set(0,-0.195,0),X.scale.set(2.328,7.905,4.651),X.updateMatrix(),W.setMatrixAt(0,X.matrix),X.position.set(-5.607,-0.754,-0.758),X.rotation.set(0,0.994,0),X.scale.set(1.97,1.534,3.955),X.updateMatrix(),W.setMatrixAt(1,X.matrix),X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),X.updateMatrix(),W.setMatrixAt(2,X.matrix),X.position.set(-2.017,0.018,6.124),X.rotation.set(0,0.333,0),X.scale.set(2.002,4.566,2.064),X.updateMatrix(),W.setMatrixAt(3,X.matrix),X.position.set(2.291,-0.756,-2.621),X.rotation.set(0,-0.286,0),X.scale.set(1.546,1.552,1.496),X.updateMatrix(),W.setMatrixAt(4,X.matrix),X.position.set(-2.193,-0.369,-5.547),X.rotation.set(0,0.516,0),X.scale.set(3.875,3.487,2.986),X.updateMatrix(),W.setMatrixAt(5,X.matrix),this.add(W);let Y=new Z0(J,x7(50));Y.position.set(-16.116,14.37,8.208),Y.scale.set(0.1,2.428,2.739),this.add(Y);let U=new Z0(J,x7(50));U.position.set(-16.109,18.021,-8.207),U.scale.set(0.1,2.425,2.751),this.add(U);let H=new Z0(J,x7(17));H.position.set(14.904,12.198,-1.832),H.scale.set(0.15,4.265,6.331),this.add(H);let N=new Z0(J,x7(43));N.position.set(-0.462,8.89,14.52),N.scale.set(4.38,5.441,0.088),this.add(N);let q=new Z0(J,x7(20));q.position.set(3.235,11.486,-12.541),q.scale.set(2.5,2,0.1),this.add(q);let G=new Z0(J,x7(100));G.position.set(0,20,0),G.scale.set(1,0.1,1),this.add(G)}dispose(){super.dispose();let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function x7(J){return new cQ({color:0,emissive:16777215,emissiveIntensity:J})}var yJ=new w;function A9(J,Q,$,K,Z,W){let X=2*Math.PI*Z/4,Y=Math.max(W-2*Z,0),U=Math.PI/4;yJ.copy(Q),yJ[K]=0,yJ.normalize();let H=0.5*X/(X+Y),N=1-yJ.angleTo(J)/U;if(Math.sign(yJ[$])===1)return N*H;else return Y/(X+Y)+H+H*(1-N)}class K9 extends I8{constructor(J=1,Q=1,$=1,K=2,Z=0.1){let W=K*2+1;Z=Math.min(J/2,Q/2,$/2,Z);super(1,1,1,W,W,W);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Q,depth:$,segments:K,radius:Z},W===1)return;let X=this.toNonIndexed();this.index=null,this.attributes.position=X.attributes.position,this.attributes.normal=X.attributes.normal,this.attributes.uv=X.attributes.uv;let Y=new w,U=new w,H=new w(J,Q,$).divideScalar(2).subScalar(Z),N=this.attributes.position.array,q=this.attributes.normal.array,G=this.attributes.uv.array,E=N.length/6,k=new w,z=0.5/W;for(let O=0,D=0;O<N.length;O+=3,D+=2)switch(Y.fromArray(N,O),U.copy(Y),U.x-=Math.sign(U.x)*z,U.y-=Math.sign(U.y)*z,U.z-=Math.sign(U.z)*z,U.normalize(),N[O+0]=H.x*Math.sign(Y.x)+U.x*Z,N[O+1]=H.y*Math.sign(Y.y)+U.y*Z,N[O+2]=H.z*Math.sign(Y.z)+U.z*Z,q[O+0]=U.x,q[O+1]=U.y,q[O+2]=U.z,Math.floor(O/E)){case 0:k.set(1,0,0),G[D+0]=A9(k,U,"z","y",Z,$),G[D+1]=1-A9(k,U,"y","z",Z,Q);break;case 1:k.set(-1,0,0),G[D+0]=1-A9(k,U,"z","y",Z,$),G[D+1]=1-A9(k,U,"y","z",Z,Q);break;case 2:k.set(0,1,0),G[D+0]=1-A9(k,U,"x","z",Z,J),G[D+1]=A9(k,U,"z","x",Z,$);break;case 3:k.set(0,-1,0),G[D+0]=1-A9(k,U,"x","z",Z,J),G[D+1]=1-A9(k,U,"z","x",Z,$);break;case 4:k.set(0,0,1),G[D+0]=1-A9(k,U,"x","y",Z,J),G[D+1]=1-A9(k,U,"y","x",Z,Q);break;case 5:k.set(0,0,-1),G[D+0]=A9(k,U,"x","y",Z,J),G[D+1]=1-A9(k,U,"y","x",Z,Q);break}}static fromJSON(J){return new K9(J.width,J.height,J.depth,J.segments,J.radius)}}function v9(J,Q){let $=document.createElement("canvas");return $.width=J,$.height=Q,$}function b9(J,Q=8,$=1,K=1){let Z=new T7(J);if(Z.colorSpace=_7,Z.anisotropy=Q,$!==1||K!==1)Z.wrapS=EJ,Z.wrapT=EJ,Z.repeat.set($,K);return Z.needsUpdate=!0,Z}function Y$(J,Q,$,K,Z,W,X=3){let Y=Q.split(" "),U=[],H="";for(let G of Y){let E=H?`${H} ${G}`:G;if(J.measureText(E).width>Z&&H)U.push(H),H=G;else H=E}if(H)U.push(H);let N=U.slice(0,X),q=(N.length-1)*W;N.forEach((G,E)=>J.fillText(G,$,K-q/2+E*W))}function o5(){let Q=v9(128,128),$=Q.getContext("2d"),K=$.createRadialGradient(64,64,10,64,64,61.44);return K.addColorStop(0,"rgba(10, 14, 12, 0.85)"),K.addColorStop(0.65,"rgba(10, 14, 12, 0.35)"),K.addColorStop(1,"rgba(10, 14, 12, 0.0)"),$.fillStyle=K,$.fillRect(0,0,128,128),b9(Q,2)}function a5(){let Q=v9(2048,2048),$=Q.getContext("2d"),K=$.createRadialGradient(1024,1024,120,1024,1024,1474.56);K.addColorStop(0,"#ebe3d0"),K.addColorStop(0.6,"#ddd3be"),K.addColorStop(1,"#cfc3aa"),$.fillStyle=K,$.fillRect(0,0,2048,2048),$.strokeStyle="rgba(100, 86, 65, 0.14)",$.lineWidth=2;for(let Y=0;Y<=2048;Y+=64)$.beginPath(),$.moveTo(Y,0),$.lineTo(Y,2048),$.stroke(),$.beginPath(),$.moveTo(0,Y),$.lineTo(2048,Y),$.stroke();$.save(),$.fillStyle="#4e8a38",$.beginPath(),$.roundRect(48,48,690,690,42),$.fill(),$.strokeStyle="#d6c7a7",$.lineWidth=14,$.stroke(),$.strokeStyle="#e5d8bc",$.lineWidth=54,$.lineCap="round",$.beginPath(),$.moveTo(96,690),$.quadraticCurveTo(390,410,690,120),$.stroke(),$.beginPath(),$.moveTo(140,150),$.quadraticCurveTo(380,390,670,660),$.stroke(),$.restore(),$.save(),$.fillStyle="#e8c474",$.beginPath(),$.roundRect(1310,48,690,690,42),$.fill(),$.strokeStyle="#c49844",$.lineWidth=10,$.stroke(),$.fillStyle="#2f7a38",$.beginPath(),$.roundRect(1558,770,442,490,36),$.fill(),$.restore(),$.save(),$.fillStyle="#cad2da",$.beginPath(),$.roundRect(48,1310,690,690,42),$.fill(),$.strokeStyle="#94a3b8",$.lineWidth=10,$.stroke(),$.fillStyle="#2d7052",$.fillRect(104,1683,450,265),$.strokeStyle="#ffffff",$.lineWidth=6,$.strokeRect(118,1697,422,237),$.beginPath(),$.moveTo(329,1697),$.lineTo(329,1934),$.stroke(),$.beginPath(),$.arc(329,1816,44,0,Math.PI*2),$.stroke(),$.fillStyle="#c25921",$.fillRect(118,1773,68,86),$.fillRect(472,1773,68,86),$.strokeRect(118,1773,68,86),$.strokeRect(472,1773,68,86),$.restore(),$.save(),$.fillStyle="#efe5cf",$.beginPath(),$.roundRect(1310,1310,690,690,42),$.fill(),$.strokeStyle="#1d4ed8",$.lineWidth=12,$.stroke(),$.strokeStyle="#d97706",$.lineWidth=5,$.beginPath(),$.roundRect(1330,1330,650,650,32),$.stroke(),$.restore();let Z=148;$.fillStyle="#333a45",$.fillRect(1024-Z/2,240,Z,1568),$.fillRect(240,1024-Z/2,1568,Z),$.beginPath(),$.arc(1024,1024,452,0,Math.PI*2),$.fillStyle="#333a45",$.fill(),$.strokeStyle="#f3ece0",$.lineWidth=10,$.beginPath(),$.arc(1024,1024,458,0,Math.PI*2),$.stroke(),$.save(),$.strokeStyle="rgba(255,255,255,0.68)",$.lineWidth=6,$.setLineDash([28,24]),$.beginPath(),$.arc(1024,1024,396,0,Math.PI*2),$.stroke(),$.restore(),$.fillStyle="rgba(255,255,255,0.82)";let W=(Y,U,H)=>{for(let N=-3;N<=3;N++)if(H)$.fillRect(Y+N*19-5,U-22,10,44);else $.fillRect(Y-22,U+N*19-5,44,10)};W(1024,532,!0),W(1024,1516,!0),W(532,1024,!1),W(1516,1024,!1),$.save(),$.beginPath(),$.arc(1024,1024,332,0,Math.PI*2);let X=$.createRadialGradient(1024,1024,30,1024,1024,332);return X.addColorStop(0,"#1e5b3f"),X.addColorStop(0.75,"#133d2a"),X.addColorStop(1,"#0b2619"),$.fillStyle=X,$.fill(),$.lineWidth=14,$.strokeStyle="#d97706",$.stroke(),$.strokeStyle="rgba(251, 191, 36, 0.22)",$.lineWidth=4,$.beginPath(),$.arc(1024,1024,278,0,Math.PI*2),$.stroke(),$.fillStyle="rgba(254, 243, 199, 0.28)",$.textAlign="center",$.textBaseline="middle",$.font="900 44px system-ui, sans-serif",$.fillText("DOS HERMANAS",1024,828),$.font="800 24px system-ui, sans-serif",$.fillText("EDICIÓN NAZARENA 3D",1024,1230),$.restore(),$.strokeStyle="#1e3a8a",$.lineWidth=16,$.strokeRect(12,12,2024,2024),$.strokeStyle="#d97706",$.lineWidth=6,$.strokeRect(28,28,1992,1992),b9(Q,8)}function r5(J=3,Q=2){let K=v9(256,256),Z=K.getContext("2d");Z.fillStyle="#9c3e23",Z.fillRect(0,0,256,256);let W=8,X=8,Y=256/W,U=256/X;for(let H=0;H<W;H++)for(let N=0;N<X;N++){let q=N*U+(H%2?U*0.5:0),G=H*Y,E=(H*7+N*13)%21-10,k=Z.createLinearGradient(q,G,q+U,G);k.addColorStop(0,`rgb(${148+E}, ${58+E*0.4}, ${33+E*0.3})`),k.addColorStop(0.5,`rgb(${214+E}, ${98+E*0.4}, ${58+E*0.3})`),k.addColorStop(1,`rgb(${132+E}, ${47+E*0.3}, ${26+E*0.2})`),Z.fillStyle=k,Z.beginPath(),Z.roundRect(q%256,G+1,U-1,Y-2,4),Z.fill(),Z.fillStyle="rgba(38, 12, 5, 0.36)",Z.fillRect(0,G+Y-3,256,3)}return b9(K,4,J,Q)}function U$(J="#f7f1e3",Q=2,$=2){let Z=v9(256,256),W=Z.getContext("2d");W.fillStyle=J,W.fillRect(0,0,256,256);for(let X=0;X<1600;X++){let Y=Math.random()*0.05;W.fillStyle=Math.random()>0.5?`rgba(255,255,255,${Y})`:`rgba(92,70,45,${Y})`,W.fillRect(Math.random()*256,Math.random()*256,3,3)}return b9(Z,4,Q,$)}function t5(J=3,Q=2){let K=v9(256,256),Z=K.getContext("2d");Z.fillStyle="#ddd0bc",Z.fillRect(0,0,256,256);let W=10,X=5,Y=256/W,U=256/X;for(let H=0;H<W;H++)for(let N=-1;N<=X;N++){let q=N*U+(H%2?U*0.5:0),G=H*Y,E=(H*17+N*29)%24-12;Z.fillStyle=`rgb(${178+E}, ${88+E*0.5}, ${58+E*0.4})`,Z.fillRect(q+2,G+2,U-4,Y-4)}return b9(K,4,J,Q)}function e5(){let Q=v9(256,256),$=Q.getContext("2d");$.fillStyle="#dce4ee",$.fillRect(0,0,256,256);for(let K=0;K<6;K++)for(let Z=0;Z<4;Z++){let W=10+Z*60,X=10+K*41,Y=$.createLinearGradient(W,X,W,X+30);Y.addColorStop(0,"#0f2942"),Y.addColorStop(0.5,"#38bdf8"),Y.addColorStop(1,"#0c4a6e"),$.fillStyle=Y,$.fillRect(W,X,48,30),$.strokeStyle="#334155",$.lineWidth=3,$.strokeRect(W,X,48,30)}return b9(Q,4)}function JY(){let J=v9(512,512),Q=J.getContext("2d");Q.fillStyle="#4a2b17",Q.fillRect(0,0,512,512);for(let $=0;$<512;$+=2){let K=Math.sin($*0.06)*16+Math.sin($*0.2)*5+(Math.random()-0.5)*7;Q.fillStyle=`rgb(${86+K}, ${50+K*0.55}, ${27+K*0.3})`,Q.fillRect(0,$,512,2)}return b9(J,4,3,3)}function vJ(J,Q,$,K="#ffffff",Z=""){let W=v9(512,160),X=W.getContext("2d"),Y=X.createLinearGradient(0,0,512,160);if(Y.addColorStop(0,Q),Y.addColorStop(1,"#090d16"),X.fillStyle=Y,X.fillRect(0,0,512,160),X.strokeStyle=K,X.lineWidth=10,X.strokeRect(8,8,496,144),X.fillStyle=$,X.textAlign="center",X.textBaseline="middle",X.font=Z?"900 46px system-ui, sans-serif":"900 54px system-ui, sans-serif",X.fillText(J,256,Z?66:84,456),Z)X.fillStyle=K,X.font="800 24px system-ui, sans-serif",X.fillText(Z,256,118,440);return b9(W,4)}function bJ(J="day"){let Q=v9(1024,512),$=Q.getContext("2d"),K=$.createLinearGradient(0,0,0,512);if(J==="night"){K.addColorStop(0,"#040818"),K.addColorStop(0.45,"#0b1538"),K.addColorStop(0.72,"#132252"),K.addColorStop(1,"#070d24"),$.fillStyle=K,$.fillRect(0,0,1024,512);for(let Z=0;Z<1000;Z++){let W=Math.random()<0.14?1.9:0.95;$.fillStyle=`rgba(255,255,255,${0.35+Math.random()*0.65})`,$.beginPath(),$.arc(Math.random()*1024,Math.random()*512,W,0,Math.PI*2),$.fill()}}else if(J==="sunset"){K.addColorStop(0,"#1e2756"),K.addColorStop(0.28,"#5f376e"),K.addColorStop(0.52,"#c85850"),K.addColorStop(0.72,"#f2954e"),K.addColorStop(0.88,"#f8be6c"),K.addColorStop(1,"#9c433e"),$.fillStyle=K,$.fillRect(0,0,1024,512);let Z=[[280,320,260,"rgba(255, 240, 185, 0.55)"],[720,360,240,"rgba(255, 165, 100, 0.35)"],[512,410,280,"rgba(236, 98, 92, 0.32)"]];for(let[W,X,Y,U]of Z){let H=$.createRadialGradient(W,X,10,W,X,Y);H.addColorStop(0,U),H.addColorStop(1,"rgba(0,0,0,0)"),$.fillStyle=H,$.fillRect(0,0,1024,512)}for(let W=0;W<160;W++)$.fillStyle=`rgba(255,248,220,${0.18+Math.random()*0.4})`,$.beginPath(),$.arc(Math.random()*1024,Math.random()*240,1.1,0,Math.PI*2),$.fill()}else if(J==="galaxy"){K.addColorStop(0,"#040212"),K.addColorStop(0.35,"#0b082b"),K.addColorStop(0.68,"#120d3d"),K.addColorStop(1,"#050316"),$.fillStyle=K,$.fillRect(0,0,1024,512);let Z=[[180,220,250,"rgba(99, 102, 241, 0.38)"],[360,350,260,"rgba(56, 189, 248, 0.34)"],[560,260,280,"rgba(168, 85, 247, 0.40)"],[740,380,250,"rgba(236, 72, 153, 0.32)"],[880,240,240,"rgba(34, 211, 238, 0.30)"],[220,410,240,"rgba(192, 132, 252, 0.34)"],[512,420,220,"rgba(59, 130, 246, 0.32)"],[680,160,200,"rgba(251, 191, 36, 0.16)"]];for(let[Y,U,H,N]of Z){let q=$.createRadialGradient(Y,U,10,Y,U,H);q.addColorStop(0,N),q.addColorStop(1,"rgba(0,0,0,0)"),$.fillStyle=q,$.fillRect(0,0,1024,512)}$.save(),$.translate(512,310),$.rotate(-0.18);let W=$.createLinearGradient(0,-130,0,130);W.addColorStop(0,"rgba(0,0,0,0)"),W.addColorStop(0.5,"rgba(186, 230, 253, 0.28)"),W.addColorStop(1,"rgba(0,0,0,0)"),$.fillStyle=W,$.fillRect(-640,-130,1280,260),$.restore();let X=["#ffffff","#dbeafe","#fef08a","#f5d0fe","#bae6fd"];for(let Y=0;Y<1800;Y++){let U=Math.random(),H=U>0.96?2.3:U>0.84?1.4:0.85;$.fillStyle=X[Y%X.length],$.globalAlpha=0.4+U*0.6,$.beginPath(),$.arc(Math.random()*1024,Math.random()*512,H,0,Math.PI*2),$.fill()}$.globalAlpha=1}else{K.addColorStop(0,"#1e6eb8"),K.addColorStop(0.4,"#54a6e2"),K.addColorStop(0.68,"#9fd3f5"),K.addColorStop(0.86,"#dff0fb"),K.addColorStop(1,"#c3e0f4"),$.fillStyle=K,$.fillRect(0,0,1024,512);for(let Z=0;Z<14;Z++){let W=(Z*97+40)%1024,X=220+Z%4*58,Y=$.createRadialGradient(W,X,8,W,X,110+Z%3*35);Y.addColorStop(0,"rgba(255,255,255,0.42)"),Y.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=Y,$.fillRect(0,0,1024,512)}}return b9(Q,2)}function QY(J){let $=J.id%10===0?384:256,K=384,Z=v9($,384),W=Z.getContext("2d");if(J.type==="station"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#131029"),X.addColorStop(1,"#2b1c54"),W.fillStyle=X}else if(J.type==="festivity"){let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#fff7ed"),X.addColorStop(1,"#fed7aa"),W.fillStyle=X}else if(J.type==="go"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#dcfce7"),X.addColorStop(1,"#bbf7d0"),W.fillStyle=X}else if(J.type==="jail")W.fillStyle="#ebedf0";else if(J.type==="parking"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#ecfccb"),X.addColorStop(1,"#fef08a"),W.fillStyle=X}else if(J.type==="gojail"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#fee2e2"),X.addColorStop(1,"#fecaca"),W.fillStyle=X}else{let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#faf8f2"),X.addColorStop(1,"#ede8dc"),W.fillStyle=X}if(W.fillRect(0,0,$,384),W.strokeStyle="#1e2c23",W.lineWidth=8,W.strokeRect(4,4,$-8,376),W.strokeStyle="rgba(217, 119, 6, 0.28)",W.lineWidth=2,W.strokeRect(12,12,$-24,360),W.textAlign="center",W.textBaseline="middle",J.type==="property"){let X=C6[J.group];W.fillStyle=X.bg,W.fillRect(8,8,$-16,86),W.strokeStyle="#1e2c23",W.lineWidth=6,W.beginPath(),W.moveTo(8,94),W.lineTo($-8,94),W.stroke(),W.fillStyle="rgba(255,255,255,0.2)",W.fillRect(8,8,$-16,26),W.fillStyle="#122017",W.font="800 30px system-ui, -apple-system, sans-serif",Y$(W,J.name.toUpperCase(),$/2,198,$-28,34,3),W.strokeStyle="rgba(27,43,33,0.18)",W.lineWidth=3,W.beginPath(),W.moveTo(42,290),W.lineTo($-42,290),W.stroke(),W.fillStyle="#163020",W.font="900 38px system-ui, -apple-system, sans-serif",W.fillText(`${J.price}€`,$/2,336)}else if(J.type==="station"){let X=J.id===5?"#f59e0b":J.id===15?"#22d3ee":"#c084fc";W.strokeStyle=X,W.lineWidth=8,W.strokeRect(14,14,$-28,356),W.fillStyle=X,W.font="800 20px system-ui, sans-serif",W.fillText(J.sub.toUpperCase(),$/2,54),W.font="68px serif",W.fillText(J.icon,$/2,142),W.fillStyle="#ffffff",W.font="900 34px system-ui, sans-serif",Y$(W,J.name,$/2,240,$-32,38,2),W.fillStyle="#fde047",W.font="900 38px system-ui, sans-serif",W.fillText(`${J.price}€`,$/2,332)}else if(J.type==="jail"){W.fillStyle="#ffedd5",W.fillRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="#c2410c";for(let X=$*0.3;X<$-16;X+=26)W.fillRect(X,8,7,276.48);W.strokeStyle="#1e2c23",W.lineWidth=7,W.strokeRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="rgba(255,247,237,0.96)",W.fillRect($*0.31,76.80000000000001,$*0.62,128),W.strokeStyle="#9a3412",W.lineWidth=5,W.strokeRect($*0.31,76.80000000000001,$*0.62,128),W.fillStyle="#7c2d12",W.font="900 28px system-ui, sans-serif",W.fillText("IES GONZALO",$*0.62,111.35999999999999),W.fillText("NAZARENO",$*0.62,145.92000000000002),W.fillStyle="#b91c1c",W.font="800 20px system-ui, sans-serif",W.fillText("CÁRCEL / JEFATURA",$*0.62,180.48),W.fillStyle="#334155",W.font="900 24px system-ui, sans-serif",W.fillText("SOLO DE VISITA",$*0.54,334.08)}else if(J.type==="go")W.fillStyle="#14532d",W.font="900 48px system-ui, sans-serif",W.fillText("SALIDA",$/2,118),W.fillStyle="#166534",W.font="700 24px system-ui, sans-serif",W.fillText("Pza. Constitución",$/2,174),W.fillStyle="#dc2626",W.font="900 44px system-ui, sans-serif",W.fillText("COBRA 200€",$/2,245),W.font="900 54px system-ui, sans-serif",W.fillText("←",$/2,322);else if(J.type==="parking")W.fillStyle="#365314",W.font="74px serif",W.fillText("\uD83C\uDF33",$/2,110),W.font="900 36px system-ui, sans-serif",W.fillText("LA ALQUERÍA",$/2,215),W.fillStyle="#4d7c0f",W.font="800 26px system-ui, sans-serif",W.fillText("PARKING GRATIS",$/2,278);else if(J.type==="gojail")W.font="74px serif",W.fillText("\uD83D\uDEA8",$/2,98),W.fillStyle="#991b1b",W.font="900 32px system-ui, sans-serif",Y$(W,"¡AL GONZALO NAZARENO!",$/2,216,$-38,38,3),W.fillStyle="#b91c1c",W.font="800 22px system-ui, sans-serif",W.fillText("SIN COBRAR 200€",$/2,326);else{W.font="76px serif",W.fillText(J.icon||"\uD83D\uDCCD",$/2,108),W.fillStyle=J.type==="festivity"?"#7c2d12":"#14261c",W.font="900 30px system-ui, sans-serif",Y$(W,J.name.toUpperCase(),$/2,224,$-26,35,3);let X=J.type==="tax"?`PAGA ${J.amount}€`:J.type==="utility"?`${J.price}€`:J.type==="festivity"?`+${J.bonus}€`:J.type==="chance"?"ROBA CARTA":"COMUNIDAD";W.fillStyle=J.type==="tax"?"#b91c1c":J.type==="festivity"?"#c2410c":"#1e3a29",W.font="900 30px system-ui, sans-serif",W.fillText(X,$/2,330)}return b9(Z,8)}function $Y(J){let $=v9(256,256),K=$.getContext("2d"),Z=K.createRadialGradient(89.6,81.92,16,128,128,184.32);Z.addColorStop(0,"#ffffff"),Z.addColorStop(1,"#eae3d3"),K.fillStyle=Z,K.fillRect(0,0,256,256);let W={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[X,Y]of W[J])K.beginPath(),K.arc(X*256+2,Y*256+3,24,0,Math.PI*2),K.fillStyle="rgba(0,0,0,0.2)",K.fill(),K.beginPath(),K.arc(X*256,Y*256,23,0,Math.PI*2),K.fillStyle=J===1?"#b91c1c":"#111827",K.fill();return b9($,4)}function q9(J,Q=!0,$=!0){return J.castShadow=Q,J.receiveShadow=$,J}function _0(J,Q,$,K,Z,W=0,X=0,Y=0){let U=Math.min(K,J*0.45,Q*0.45,$*0.45),H=new K9(J,Q,$,1,U),N=q9(new Z0(H,Z));return N.position.set(W,X,Y),N}function v8(J,Q,$,K,Z,W=0,X=0,Y=0){let U=q9(new Z0(new s8(J,Q,$,K),Z));return U.position.set(W,X,Y),U}function g7(J,Q,$,K,Z,W=0.68){let X=new S7;X.moveTo(-J/2,0),X.lineTo(J/2,0),X.lineTo(J/2,Q),X.lineTo(-J/2,Q),X.closePath();let Y=J/K,H=Y*0.62/2,N=Q*W,q=Math.max(0.04,N-H);for(let E=0;E<K;E++){let k=-J/2+Y*(E+0.5),z=new z7;z.moveTo(k-H,0.01),z.lineTo(k-H,q),z.absarc(k,q,H,Math.PI,0,!0),z.lineTo(k+H,0.01),z.closePath(),X.holes.push(z)}let G=new j7(X,{depth:$,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.01,bevelSegments:1,curveSegments:8});return G.translate(0,0,-$/2),q9(new Z0(G,Z))}function e6(J,Q,$,K,Z=null){let W=new i0,X=new S7;X.moveTo(-J/2,0),X.lineTo(J/2,0),X.lineTo(0,$),X.closePath();let Y=new j7(X,{depth:Q,bevelEnabled:!0,bevelThickness:0.014,bevelSize:0.012,bevelSegments:1});Y.translate(0,0,-Q/2);let U=q9(new Z0(Y,K));if(W.add(U),Z){let H=v8(0.025,0.025,Q+0.05,8,Z,0,$+0.01,0);H.rotation.x=Math.PI/2,W.add(H)}return W}function KY(J,Q,$=1){let K=new i0,Z=[new o(0,0),new o(0.46,0),new o(0.5,0.07),new o(0.48,0.16),new o(0.52,0.21),new o(0.43,0.21),new o(0.4,0.08),new o(0.14,0.08),new o(0.1,0.3),new o(0.24,0.36),new o(0.26,0.42),new o(0.19,0.42),new o(0.06,0.37),new o(0.05,0.56),new o(0,0.6)].map((U)=>U.multiplyScalar($)),W=q9(new Z0(new f7(Z,24),J));K.add(W);let X=new Z0(new s8(0.42*$,0.42*$,0.03*$,24),Q);X.position.y=0.17*$,K.add(X);let Y=new Z0(new s8(0.2*$,0.2*$,0.025*$,18),Q);return Y.position.y=0.4*$,K.add(Y),K}function h9(J=1,Q="orange"){let $=new i0,K=new W0({color:6110500,roughness:0.92});if(Q==="cypress"){$.add(v8(0.03*J,0.05*J,0.22*J,8,K,0,0.11*J,0));let Y=new W0({color:1595186,roughness:0.85}),U=[new o(0,0.18),new o(0.14,0.24),new o(0.17,0.44),new o(0.13,0.72),new o(0.06,0.94),new o(0,1.06)].map((H)=>H.multiplyScalar(J));return $.add(q9(new Z0(new f7(U,12),Y))),$}if(Q==="palm"){for(let U=0;U<5;U++){let H=v8(0.042*J,0.055*J,0.2*J,8,K,Math.sin(U*0.24)*0.04*J,(0.1+U*0.18)*J,0);$.add(H)}let Y=new W0({color:2980406,roughness:0.72,side:J9});for(let U=0;U<7;U++){let H=U/7*Math.PI*2,N=new i0;N.position.set(0.02*J,0.96*J,0),N.rotation.y=H;let q=q9(new Z0(new I8(0.1*J,0.02*J,0.32*J),Y));q.position.set(0,0.04*J,0.15*J),q.rotation.x=-0.22;let G=q9(new Z0(new I8(0.08*J,0.018*J,0.28*J),Y));G.position.set(0,-0.02*J,0.38*J),G.rotation.x=0.55,N.add(q,G),$.add(N)}return $}$.add(v8(0.042*J,0.068*J,0.42*J,8,K,0,0.21*J,0));let Z=new W0({color:1993524,roughness:0.8}),W=new W0({color:2984517,roughness:0.76}),X=[[0,0.54,0,0.24,Z],[0.14,0.48,0.08,0.17,W],[-0.13,0.51,-0.07,0.18,W],[0.03,0.65,-0.08,0.15,Z],[-0.08,0.47,0.12,0.15,Z]];for(let[Y,U,H,N,q]of X){let G=q9(new Z0(new j9(N*J,1),q));G.position.set(Y*J,U*J,H*J),$.add(G)}if(Q==="orange"){let Y=new W0({color:16347926,roughness:0.35});[[0.18,0.5,0.14],[-0.18,0.54,0.1],[0.05,0.68,-0.14],[-0.1,0.45,-0.17],[0.14,0.59,-0.12]].forEach(([U,H,N])=>{$.add(new Z0(new Q9(0.036*J,7,7),Y).translateX(U*J).translateY(H*J).translateZ(N*J))})}return $}function q6(J,Q,$){let K=new Z0(new f9(J,Q),new o8({map:$,transparent:!0,opacity:0.42,depthWrite:!1}));return K.rotation.x=-Math.PI/2,K.position.y=0.006,K}function hJ(J,Q,$,K,Z){let W=new i0;W.add(v8(0.012,0.015,0.56,6,new W0({color:14870768,metalness:0.85,roughness:0.2}),0,0.28,0));let X=new Z0(new I8(0.19,0.11,0.012),new W0({color:J,roughness:0.68}));return X.position.set(0.1,0.49,0),W.add(X),W.position.set(Q,$,K),Z.push((Y)=>{X.rotation.y=Math.sin(Y*3.8+Q*4+K)*0.24}),W}function pZ(J,Q=1){let $=new i0,K=new W0({color:1579035,metalness:0.78,roughness:0.28});return $.add(v8(0.032*Q,0.055*Q,0.1*Q,8,K,0,0.05*Q,0)),$.add(v8(0.018*Q,0.028*Q,0.56*Q,8,K,0,0.36*Q,0)),$.add(new Z0(new s6(0.068*Q,0),J).translateY(0.68*Q)),$.add(new Z0(new N9(0.082*Q,0.055*Q,6),K).translateY(0.75*Q)),$}function sq(J,Q){let $=new i0,K=new W0({color:J,metalness:0.52,roughness:0.24}),Z=new W0({color:1976635,metalness:0.8,roughness:0.12}),W=new W0({color:1120295,roughness:0.85});$.add(_0(0.2,0.085,0.38,0.03,K,0,0.075,0)),$.add(_0(0.17,0.07,0.2,0.025,Z,0,0.145,-0.01)),[[-0.1,0.11],[0.1,0.11],[-0.1,-0.11],[0.1,-0.11]].forEach(([U,H])=>{let N=new Z0(new s8(0.042,0.042,0.032,10),W);N.rotation.z=Math.PI/2,N.position.set(U,0.042,H),$.add(N)});let X=new W0({color:16776171,emissive:16707722,emissiveIntensity:0.3}),Y=new W0({color:15680580,emissive:14427686,emissiveIntensity:0.3});return Q.push({mat:X,day:0.15,night:2.6}),Q.push({mat:Y,day:0.15,night:2.2}),$.add(_0(0.04,0.03,0.015,0.005,X,-0.06,0.082,0.195)),$.add(_0(0.04,0.03,0.015,0.005,X,0.06,0.082,0.195)),$.add(_0(0.04,0.028,0.015,0.005,Y,-0.06,0.082,-0.195)),$.add(_0(0.04,0.028,0.015,0.005,Y,0.06,0.082,-0.195)),$}function ZY(J,Q,$,K,Z){let W=new i0,X=new W0({color:14251782,metalness:0.85,roughness:0.22}),Y=new W0({color:J,roughness:0.45}),U=new W0({color:16710888,roughness:0.7});W.add(_0(0.76,0.04,0.52,0.015,X,0,0.02,0));for(let H=0;H<4;H++){let N=_0(0.66,0.024,0.42,0.008,H===3?Y:U,0,0.05+H*0.025,0);N.rotation.y=(H-1.5)*0.03,W.add(N)}return W.position.set(Q,$,K),W.rotation.y=Z,W}function WY(J,Q,$,K){let Z=new i0;Z.position.y=Q,J.add(Z);let W=o5(),X=new W0({map:U$("#faf4e6",2,2),roughness:0.78}),Y=new W0({map:U$("#ebe0c9",2,2),roughness:0.74}),U=new W0({map:U$("#e6a242",2,2),roughness:0.74}),H=new W0({map:t5(3,2),roughness:0.82}),N=new W0({map:r5(3,2),roughness:0.72}),q=new W0({color:1976635,metalness:0.72,roughness:0.28}),G=new W0({color:14870768,metalness:0.94,roughness:0.1}),E=new W0({map:e5(),metalness:0.65,roughness:0.12}),k=new W0({color:2372679,emissive:16765286,emissiveIntensity:0.15,roughness:0.18,metalness:0.45}),z=new W0({color:3718648,emissive:165063,emissiveIntensity:0.22,roughness:0.06,metalness:0.45}),O=new W0({color:16776171,emissive:16498468,emissiveIntensity:0.4});$.push({mat:k,day:0.12,night:1.65}),$.push({mat:O,day:0.28,night:2.8}),$.push({mat:z,day:0.2,night:0.95});{let V=new i0;V.position.set(-3.18,0,2.52),V.add(q6(2.8,1.5,W)),V.add(_0(2.36,0.88,0.82,0.03,X,0,0.44,0)),V.add(_0(2.42,0.18,0.88,0.02,H,0,0.09,0)),V.add(_0(0.56,0.78,0.58,0.025,X,-0.9,0.39,0.52)),V.add(_0(0.56,0.78,0.58,0.025,X,0.9,0.39,0.52));let F=e6(0.96,2.48,0.34,N,U);F.rotation.y=Math.PI/2,F.position.set(0,0.87,0),V.add(F),[-0.9,0.9].forEach((T)=>{let y=e6(0.68,0.66,0.24,N,U);y.position.set(T,0.77,0.52),V.add(y)});let R=g7(0.86,0.42,0.16,3,U,0.72);R.position.set(0,0.02,0.46),V.add(R),V.add(_0(0.92,0.05,0.22,0.015,Y,0,0.45,0.44));for(let T=-3;T<=3;T++){let y=T*0.29;V.add(_0(0.18,0.2,0.03,0.006,k,y,0.66,0.415)),V.add(_0(0.22,0.03,0.06,0.006,U,y,0.55,0.425)),V.add(_0(0.016,0.2,0.045,0.004,q,y-0.04,0.66,0.428)),V.add(_0(0.016,0.2,0.045,0.004,q,y+0.04,0.66,0.428))}[-0.9,0.9].forEach((T)=>{V.add(_0(0.32,0.22,0.03,0.006,k,T,0.52,0.815));for(let y=-0.1;y<=0.1;y+=0.065)V.add(_0(0.016,0.23,0.045,0.004,q,T+y,0.52,0.825))});let I=vJ("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c","CÁRCEL · JEFATURA"),j=new W0({map:I,emissive:16772565,emissiveMap:I,emissiveIntensity:0.35});$.push({mat:j,day:0.28,night:1.7}),V.add(_0(1.88,0.38,0.07,0.015,j,0,1.32,0.08)),V.add(v8(0.02,0.02,0.25,6,q,-0.7,1.05,0.08)),V.add(v8(0.02,0.02,0.25,6,q,0.7,1.05,0.08)),[-0.98,0.68].forEach((T)=>{V.add(v8(0.018,0.022,0.42,6,q,T,0.21,1.32)),V.add(_0(0.025,0.16,0.22,0.006,Y,T+(T<0?0.05:-0.05),0.38,1.32));let y=new Z0(new y9(0.045,0.01,6,12),new W0({color:15357964}));y.rotation.x=Math.PI/2,y.position.set(T+(T<0?0.1:-0.1),0.34,1.32),V.add(y)}),V.add(hJ(14427686,-0.32,0,0.72,K)),V.add(hJ(1483594,-0.14,0,0.72,K)),V.add(hJ(1920728,0.04,0,0.72,K)),V.add(h9(0.58,"cypress").translateX(-1.35).translateZ(0.8)),V.add(h9(0.52,"orange").translateX(1.32).translateZ(1.15)),Z.add(V)}{let V=new i0;V.position.set(0,0,3.74),V.add(q6(2.45,1.65,W));let F=new W0({color:1249564,metalness:0.52,roughness:0.22}),R=new W0({color:16096779,metalness:0.92,roughness:0.14,emissive:7877903,emissiveIntensity:0.22}),I=new W0({color:16708551,emissive:16096779,emissiveIntensity:0.75});$.push({mat:R,day:0.18,night:1}),$.push({mat:I,day:0.45,night:2.3}),V.add(_0(2.15,0.1,1.48,0.03,F,0,0.05,0.04)),V.add(_0(1.92,0.78,1,0.04,F,0,0.48,-0.14));let j=g7(1.2,0.66,0.12,3,R,0.72);j.position.set(0,0.1,0.42),V.add(j),V.add(_0(0.86,0.56,0.05,0.015,I,0,0.38,0.36)),V.add(_0(2.04,0.09,1.24,0.03,R,0,0.89,-0.02)),V.add(_0(0.56,0.025,0.62,0.008,new W0({color:10033947,roughness:0.88}),0,0.11,0.6)),[-0.31,0.31].forEach((x)=>{[0.52,0.78].forEach((s)=>{V.add(v8(0.015,0.02,0.18,8,R,x,0.19,s))})});let T=new W0({color:16317180,roughness:0.65});V.add(_0(0.46,0.12,0.2,0.03,T,-0.58,0.99,0.06)),V.add(_0(0.46,0.12,0.2,0.03,T,0.58,0.99,0.06)),V.add(_0(0.36,0.16,0.18,0.025,I,0,1.01,-0.32)),V.add(h9(0.38,"palm").translateX(-0.82).translateY(0.93).translateZ(-0.4)),V.add(h9(0.38,"palm").translateX(0.82).translateY(0.93).translateZ(-0.4));let y=vJ("★ PRIVÉ ★","#130e20","#fde047","#f59e0b","ESTACIÓN 1/3"),h=new W0({map:y,emissive:16638023,emissiveMap:y,emissiveIntensity:0.55});$.push({mat:h,day:0.45,night:2.1}),V.add(_0(1.48,0.36,0.07,0.015,h,0,1.24,0.46));let f=new o8({color:16638023,transparent:!0,opacity:0.1,depthWrite:!1,blending:p6}),g=new Z0(new N9(0.34,2.2,14,1,!0),f);g.position.set(-0.65,2,-0.1);let n=new Z0(new N9(0.34,2.2,14,1,!0),f);n.position.set(0.65,2,-0.1),V.add(g,n),K.push((x,s)=>{f.opacity=s?0.24:0.05,g.rotation.z=Math.sin(x*1.5)*0.42,n.rotation.z=-Math.sin(x*1.5+1.1)*0.42}),Z.add(V)}{let V=new i0;V.position.set(-3.76,0,0),V.rotation.y=Math.PI/2,V.add(q6(2.4,1.55,W));let F=new W0({color:988970,metalness:0.55,roughness:0.34}),R=new W0({color:2282478,emissive:440020,emissiveIntensity:0.85}),I=new W0({color:16020150,emissive:15485081,emissiveIntensity:0.85}),j=new W0({color:12616956,emissive:9647082,emissiveIntensity:0.85});$.push({mat:R,day:0.65,night:2.5}),$.push({mat:I,day:0.65,night:2.5}),$.push({mat:j,day:0.65,night:2.4}),V.add(_0(2.1,0.82,1.06,0.04,F,0,0.41,-0.08)),V.add(_0(0.95,1.12,0.78,0.04,F,-0.5,0.56,-0.14)),V.add(_0(2.16,0.05,1.12,0.015,I,0,0.82,-0.08)),V.add(_0(2.16,0.045,1.12,0.015,R,0,0.16,-0.08)),V.add(_0(1.05,0.07,0.44,0.02,F,0.32,0.56,0.54)),V.add(_0(1.08,0.03,0.47,0.01,R,0.32,0.6,0.54));let T=[];for(let g=0;g<6;g++){let n=g%3===0?R:g%3===1?I:j,x=_0(0.07,0.42,0.04,0.01,n,-0.82+g*0.16,0.46,0.47);V.add(x),T.push(x)}V.add(v8(0.025,0.025,0.55,6,G,-0.78,1.14,-0.08)),V.add(v8(0.025,0.025,0.55,6,G,0.78,1.14,-0.08)),V.add(_0(1.64,0.05,0.05,0.01,G,0,1.4,-0.08));let y=vJ("LA B3 CLUB","#070b18","#22d3ee","#ec4899","ESTACIÓN 2/3"),h=new W0({map:y,emissive:6809849,emissiveMap:y,emissiveIntensity:0.65});$.push({mat:h,day:0.5,night:2.3}),V.add(_0(1.56,0.4,0.08,0.015,h,0.12,1.24,0.36));let f=[2282478,15485081,11032055].map((g,n)=>{let x=new o8({color:g,transparent:!0,opacity:0.14,depthWrite:!1,blending:p6}),s=new Z0(new N9(0.32,2.4,12,1,!0),x);return s.position.set(-0.52+n*0.52,2.18,-0.08),V.add(s),{cone:s,lm:x,idx:n}});K.push((g,n)=>{let x=0.78+Math.abs(Math.sin(g*6.5))*0.3;T.forEach((s,l)=>{s.scale.y=0.38+Math.abs(Math.sin(g*7+l*0.9))*0.9}),f.forEach(({cone:s,lm:l,idx:a})=>{l.opacity=(n?0.27:0.06)*x,s.rotation.z=Math.sin(g*2.1+a*1.6)*0.48,s.rotation.x=Math.cos(g*1.5+a)*0.24})}),Z.add(V)}{let V=new i0;V.position.set(0,0,-3.76),V.add(q6(2.2,2.2,W));let F=new W0({color:1973067,metalness:0.65,roughness:0.2}),R=new W0({color:12251903,emissive:6514417,emissiveIntensity:0.38,metalness:0.82,roughness:0.05,transparent:!0,opacity:0.68}),I=new W0({color:12616956,emissive:11032055,emissiveIntensity:1,roughness:0.12});$.push({mat:R,day:0.3,night:1.45}),$.push({mat:I,day:0.55,night:2.5}),V.add(v8(1.04,1.12,0.14,8,F,0,0.07,0)),V.add(v8(0.92,0.96,0.16,8,G,0,0.21,0)),V.add(v8(0.76,0.76,0.04,16,I,0,0.31,0));for(let g=0;g<8;g++){let n=g/8*Math.PI*2,x=q9(new Z0(new I8(0.08,0.68,0.16),R));x.position.set(Math.cos(n)*0.84,0.62,Math.sin(n)*0.84),x.rotation.y=-n,V.add(x)}let j=q9(new Z0(new j9(0.72,1),R));j.scale.set(1.06,0.84,1),j.position.set(0,0.84,0),V.add(j);let T=new Z0(new y9(0.42,0.035,8,28,Math.PI),G);T.position.set(0,1.38,0),V.add(T);let y=new Z0(new j9(0.22,1),new W0({color:16777215,metalness:1,roughness:0.04,emissive:14202110,emissiveIntensity:0.45}));y.position.set(0,1.58,0),V.add(y);let h=vJ("CLUB KRISTAL","#1e1b4b","#e0e7ff","#c084fc","ESTACIÓN 3/3"),f=new W0({map:h,emissive:12616956,emissiveMap:h,emissiveIntensity:0.6});$.push({mat:f,day:0.45,night:2.1}),V.add(_0(1.48,0.36,0.07,0.015,f,0,0.56,0.92)),K.push((g)=>{y.rotation.y=g*2.4,j.rotation.y=g*0.2}),Z.add(V)}{let V=new i0;V.position.set(-3.15,0,-3.15);let F=new i0;F.position.set(-0.48,0,-0.52),F.rotation.y=Math.PI*0.25,F.add(q6(1.65,1.15,W)),F.add(_0(1.38,0.68,0.78,0.03,U,0,0.34,-0.06));let R=g7(1.32,0.34,0.1,3,Y,0.72);R.position.set(0,0.02,0.36),F.add(R),F.add(_0(1.42,0.06,0.88,0.02,Y,0,0.7,-0.02));let I=e6(0.92,1.48,0.3,N,U);I.rotation.y=Math.PI/2,I.position.set(0,0.72,-0.04),F.add(I),[-0.4,0,0.4].forEach((y)=>F.add(_0(0.16,0.2,0.03,0.005,k,y,0.52,0.34))),V.add(F);let j=KY(Y,z,0.95);j.position.set(0.55,0,0.52),V.add(j);let T=new Z0(new N9(0.08,0.4,10),new W0({color:14742270,transparent:!0,opacity:0.78}));T.position.set(0.55,0.7,0.52),V.add(T),K.push((y)=>{T.scale.y=0.82+Math.sin(y*7.5)*0.22}),V.add(h9(0.85,"orange").translateX(-1.12).translateZ(0.82)),V.add(h9(0.88,"cypress").translateX(0.95).translateZ(-0.98)),V.add(h9(0.75,"cypress").translateX(0.68).translateZ(-1.12)),V.add(h9(0.78,"palm").translateX(-0.28).translateZ(0.95)),V.add(h9(0.72,"orange").translateX(1.05).translateZ(-0.12)),V.add(pZ(O,0.92).translateX(1.12).translateZ(0.92)),Z.add(V)}{let V=new i0;V.position.set(3.15,0,-3.15);let F=new W0({color:12131356,roughness:0.52}),R=new W0({color:16707722,emissive:16096779,emissiveIntensity:0.65});$.push({mat:R,day:0.42,night:2.2});let I=new i0;I.position.set(-0.42,0,0.52),I.rotation.y=-Math.PI*0.25;let j=g7(1.48,0.86,0.16,3,F,0.66);I.add(j),I.add(_0(1.56,0.14,0.2,0.02,R,0,0.92,0)),I.add(_0(0.68,0.24,0.18,0.02,Y,0,1.1,0)),I.add(new Z0(new N9(0.22,0.26,6),R).translateY(1.34)),V.add(I);let T=new W0({color:1409085,roughness:0.68}),y=(x,s,l)=>{let a=new i0;a.position.set(x,0,s),a.add(q6(0.66,0.66,W)),a.add(_0(0.54,0.42,0.54,0.02,X,0,0.21,0)),a.add(e6(0.6,0.6,0.22,l,R).translateY(0.41)),V.add(a)};y(-0.98,-0.78,T),y(0.85,0.72,F);let h=new i0;h.position.set(0.42,0,-0.38),h.rotation.y=-Math.PI*0.25;let f=new i0;f.position.set(0,1.2,0),f.add(new Z0(new y9(0.78,0.03,8,32),R).translateZ(0.07)),f.add(new Z0(new y9(0.78,0.03,8,32),R).translateZ(-0.07)),f.add(v8(0.12,0.12,0.22,12,F,0,0,0).rotateX(Math.PI/2));let g=[],n=[15680580,2278750,3900150,16096779,15485081,440020,11032055,8702998,16347926,16436245];for(let x=0;x<10;x++){let s=x/10*Math.PI*2,l=new Z0(new s8(0.01,0.01,1.56,6),G);l.rotation.z=s,f.add(l);let a=new i0;a.position.set(Math.cos(s)*0.78,Math.sin(s)*0.78,0),a.add(_0(0.13,0.14,0.14,0.02,new W0({color:n[x],emissive:n[x],emissiveIntensity:0.35}),0,-0.05,0)),f.add(a),g.push(a)}h.add(f),[-0.25,0.25].forEach((x)=>{let s=v8(0.025,0.04,1.28,6,q,x,0.62,0);s.rotation.z=x<0?-0.18:0.18,h.add(s)}),V.add(h),K.push((x)=>{let s=x*0.55;f.rotation.z=s,g.forEach((l)=>{l.rotation.z=-s})}),Z.add(V)}{let V=new i0;V.position.set(3.75,0,-0.05),V.rotation.y=-Math.PI/2;let F=new i0;F.position.set(-0.42,0,0);let R=new Z0(new y9(0.36,0.018,6,24),Y);R.rotation.x=Math.PI/2,R.scale.set(1.55,0.85,1),R.position.set(0,0.07,0.12),F.add(R),F.add(_0(1.1,0.42,0.38,0.025,X,0,0.21,-0.38));let I=_0(1.22,0.05,0.56,0.02,new W0({color:16317180,roughness:0.3}),0,0.64,-0.22);I.rotation.x=-0.2,F.add(I),[-0.45,0,0.45].forEach((y)=>F.add(v8(0.02,0.025,0.62,6,G,y,0.38,-0.46)));let j=[7877903,1841431,11817737].map((y,h)=>{let f=new i0,g=new W0({color:y,roughness:0.65});return f.add(_0(0.055,0.055,0.13,0.015,g,0,0.07,0)),f.add(_0(0.045,0.05,0.045,0.01,new W0({color:h===0?15680580:h===1?3718648:16436245}),0,0.12,-0.01)),F.add(f),{h:f,phase:h*2.1,r:0.34+h*0.05}});K.push((y)=>{j.forEach(({h,phase:f,r:g})=>{let n=y*1.5+f;h.position.set(Math.cos(n)*g*1.48,0.03+Math.abs(Math.sin(y*12+f))*0.035,0.12+Math.sin(n)*g*0.78),h.rotation.y=-n})}),V.add(F);let T=new i0;T.position.set(0.74,0,0),T.add(q6(1.05,0.9,W)),T.add(_0(0.54,1.42,0.54,0.025,E,-0.18,0.71,-0.08)),[0.36,0.68,1,1.32,1.46].forEach((y)=>T.add(_0(0.64,0.055,0.64,0.015,X,-0.18,y,-0.08))),T.add(_0(0.46,1.02,0.46,0.025,E,0.34,0.51,0.12)),[0.34,0.64,0.94,1.06].forEach((y)=>T.add(_0(0.54,0.05,0.54,0.015,X,0.34,y,0.12))),V.add(T),Z.add(V)}{let V=new i0;V.position.set(3.15,0,3.15);let F=new i0;F.position.set(0.28,0,0.32),F.rotation.y=-Math.PI*0.75,F.add(q6(2.25,1.25,W)),F.add(_0(1.92,0.84,0.82,0.03,X,0,0.42,-0.06));let R=g7(1.86,0.38,0.12,5,U,0.72);R.position.set(0,0.02,0.36),F.add(R),F.add(_0(1.98,0.07,0.92,0.02,Y,0,0.86,-0.02));let I=e6(0.96,2.02,0.32,N,U);I.rotation.y=Math.PI/2,I.position.set(0,0.89,-0.04),F.add(I);for(let s=-2;s<=2;s++){let l=s*0.36;F.add(_0(0.18,0.24,0.03,0.005,k,l,0.64,0.36)),F.add(_0(0.25,0.03,0.1,0.008,Y,l,0.5,0.4)),F.add(_0(0.24,0.08,0.015,0.004,q,l,0.56,0.44))}F.add(_0(0.56,0.76,0.56,0.025,X,0,1.32,-0.06)),F.add(_0(0.64,0.07,0.64,0.02,U,0,1.72,-0.06));let j=q9(new Z0(new N9(0.42,0.38,4),N));j.rotation.y=Math.PI/4,j.position.set(0,1.94,-0.06),F.add(j);let T=new W0({color:16776171,emissive:16707722,emissiveIntensity:0.48});$.push({mat:T,day:0.28,night:1.9}),F.add(new Z0(new BJ(0.17,18),T).translateY(1.4).translateZ(0.23)),F.add(hJ(14427686,-0.78,0,0.54,K)),F.add(hJ(1483594,0.78,0,0.54,K)),V.add(F);let y=new i0;y.position.set(-0.92,0,0.72),y.rotation.y=0.22;let h=new W0({color:7877903,roughness:0.8}),f=new W0({color:16774645,roughness:0.6}),g=new W0({color:16007006,emissive:12456508,emissiveIntensity:0.22});$.push({mat:g,day:0.15,night:1}),y.add(_0(0.82,0.1,0.48,0.02,h,0,0.19,0));let n=q9(new Z0(new s8(0.26,0.26,0.78,14,1,!1,0,Math.PI),f));n.rotation.z=Math.PI/2,n.position.set(0,0.48,0),y.add(n);for(let s=-0.32;s<=0.32;s+=0.16)y.add(new Z0(new j9(0.065,0),g).translateX(s).translateY(0.76));V.add(y);let x=new i0;x.position.set(0.88,0,-0.92),x.add(_0(0.86,0.48,0.52,0.025,X,-0.06,0.24,-0.1)),x.add(e6(0.6,0.92,0.2,N,U).rotateY(Math.PI/2).translateY(0.47).translateZ(-0.1)),x.add(_0(0.56,0.04,0.44,0.015,z,0.04,0.025,0.34)),V.add(x),V.add(h9(0.72,"orange").translateX(-1.05).translateZ(-0.95)),V.add(pZ(O,0.9).translateX(-0.75).translateZ(-0.65)),Z.add(V)}Z.add(ZY(14251782,-1.78,0,1.78,0.78)),Z.add(ZY(1483594,1.78,0,-1.78,0.78));let D=(V)=>{let F=document.createElement("canvas");F.width=128,F.height=128;let R=F.getContext("2d"),I=R.createRadialGradient(64,64,4,64,64,62);I.addColorStop(0,V),I.addColorStop(0.35,V+"88"),I.addColorStop(1,V+"00"),R.fillStyle=I,R.fillRect(0,0,128,128);let j=new T7(F);return j.colorSpace=_7,j},P=[],B=(V,F,R,I,j,T=0,y=0.72)=>{let h=new LJ({map:D(V),transparent:!0,opacity:T,depthWrite:!1,blending:p6}),f=new fQ(h);f.position.set(F,R,I),f.scale.set(j,j,1),Z.add(f),P.push({mat:h,dayOp:T,nightOp:y})};[Math.PI*0.25,Math.PI*0.75,Math.PI*1.25,Math.PI*1.75].forEach((V)=>{let F=Math.cos(V)*1.62,R=Math.sin(V)*1.62,I=pZ(O,0.92);I.position.set(F,0,R),Z.add(I),B("#fbbf24",F,0.65,R,0.85,0,0.7)}),B("#f59e0b",0,1.3,4.15,2.2,0.08,0.75),B("#22d3ee",-3.4,1.3,0,2.4,0.08,0.78),B("#ec4899",-3.6,1.1,0.4,1.9,0.06,0.68),B("#c084fc",0,1.45,-3.55,2.3,0.08,0.78),B("#fb923c",-3.18,1.35,2.6,1.8,0,0.55),B("#facc15",3.45,1.25,-3.45,2.1,0,0.62),K.push((V,F)=>{P.forEach((R,I)=>{let j=F?R.nightOp*(0.9+Math.sin(V*3+I)*0.1):R.dayOp;R.mat.opacity+=(j-R.mat.opacity)*0.12})});let _=[14427686,2450411,16096779,1096065].map((V,F)=>{let R=sq(V,$);return Z.add(R),{car:R,offset:F/4*Math.PI*2}});K.push((V)=>{_.forEach(({car:R,offset:I})=>{let j=V*0.52+I;R.position.set(Math.cos(j)*1.92,0.005,Math.sin(j)*1.92),R.rotation.y=-j})})}var a9=1.1,r9=1.65,H$=1.65,J7=2*r9+9*a9,iq=J7/2,P9=iq-r9/2,B8=0.22;class mZ{constructor(J,Q){this.container=J,this.onTileClick=Q,this.isNight=!1,this.cameraMode="overview",this.userInteracting=!1,this.lastUserDragTime=0,this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.diceAnim=null,this.camGoalPos=new w(0,14.8,13),this.camGoalTarget=new w(0,0.3,0.1),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),WY(this.scene,B8,this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.initInteraction(),this.clock=new tQ,this.animate()}initRenderer(){this.scene=new w7,this.scene.fog=new H6(14215413,0.0055);let J=this.container.clientWidth||window.innerWidth,Q=this.container.clientHeight||window.innerHeight;this.camera=new Y9(40,J/Q,0.2,160),this.camera.position.set(0,15.2,13.4),this.renderer=new fZ({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(J,Q),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=MQ,this.renderer.toneMapping=qJ,this.renderer.toneMappingExposure=1.04,this.container.appendChild(this.renderer.domElement);let $=new v7(this.renderer);this.scene.environment=$.fromScene(new gZ,0.04).texture,this.scene.environmentIntensity=0.58,$.dispose(),this.controls=new xZ(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=3.6,this.controls.maxDistance=28,this.controls.maxPolarAngle=Math.PI*0.45,this.controls.minPolarAngle=0.14,this.controls.target.set(0,0.3,0.1),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let K=this.container.clientWidth||window.innerWidth,Z=this.container.clientHeight||window.innerHeight;this.camera.aspect=K/Z,this.camera.updateProjectionMatrix(),this.renderer.setSize(K,Z)})}initLightsAndEnvironment(){this.theme="day",this.skyTextures={day:bJ("day"),sunset:bJ("sunset"),night:bJ("night"),galaxy:bJ("galaxy")},this.skyMat=new o8({map:this.skyTextures.day,side:n8,fog:!1}),this.skyDome=new Z0(new Q9(78,28,18),this.skyMat),this.scene.add(this.skyDome),this.moonMesh=new Z0(new Q9(2.5,18,18),new o8({color:16710083,fog:!1})),this.moonMesh.position.set(-28,30,-34),this.moonMesh.visible=!1,this.scene.add(this.moonMesh),this.sunsetSunMesh=new Z0(new Q9(4.2,20,20),new o8({color:16766340,fog:!1})),this.sunsetSunMesh.position.set(-34,11,-44),this.sunsetSunMesh.visible=!1,this.scene.add(this.sunsetSunMesh),this.galaxyGroup=new i0,this.galaxyGroup.visible=!1;let J=800,Q=new Float32Array(J*3),$=new Float32Array(J*3),K=[new n0(16777215),new n0(9684477),new n0(16707722),new n0(15235577),new n0(6809849)];for(let G=0;G<J;G++){let E=13+Math.random()*34,k=Math.random()*Math.PI*2,z=Math.acos(2*Math.random()-1);Q[G*3]=E*Math.sin(z)*Math.cos(k),Q[G*3+1]=E*Math.cos(z)*0.6-2,Q[G*3+2]=E*Math.sin(z)*Math.sin(k);let O=K[G%K.length];$[G*3]=O.r,$[G*3+1]=O.g,$[G*3+2]=O.b}let Z=new y8;Z.setAttribute("position",new H9(Q,3)),Z.setAttribute("color",new H9($,3));let W=new zJ({size:0.36,vertexColors:!0,transparent:!0,opacity:0.95,fog:!1});this.starPoints=new hQ(Z,W),this.galaxyGroup.add(this.starPoints);let X=new i0;X.position.set(-13.5,-1.5,-12.5),X.add(new Z0(new Q9(2.1,24,20),new W0({color:15186300,roughness:0.5,metalness:0.12,emissive:6044184,emissiveIntensity:0.45})));let Y=new Z0(new i6(2.8,4.6,40),new o8({color:16639626,side:J9,transparent:!0,opacity:0.55,fog:!1}));Y.rotation.x=Math.PI*0.4,Y.rotation.y=0.32,X.add(Y),this.saturnMesh=X,this.galaxyGroup.add(X);let U=new Z0(new Q9(1.4,20,16),new W0({color:3718648,roughness:0.4,emissive:223649,emissiveIntensity:0.65}));U.position.set(14.5,-2,-11.5),this.galaxyGroup.add(U);let H=new Z0(new i6(9.2,12.2,64),new o8({color:8490232,side:J9,transparent:!0,opacity:0.18,fog:!1}));H.rotation.x=-Math.PI/2,H.position.y=-0.45,this.galaxyGroup.add(H),this.scene.add(this.galaxyGroup),this.clouds=[],this.cloudMat=new W0({color:16777215,roughness:0.92,transparent:!0,opacity:0.88});for(let G=0;G<10;G++){let E=new i0,k=0.9+G%3*0.32;E.add(new Z0(new Q9(1.05*k,10,8),this.cloudMat)),E.add(new Z0(new Q9(0.8*k,10,8),this.cloudMat).translateX(0.95*k).translateY(-0.12)),E.add(new Z0(new Q9(0.76*k,10,8),this.cloudMat).translateX(-0.88*k).translateY(-0.14)),E.scale.set(1.3,0.5,0.92);let z=G/10*Math.PI*2,O=12.8+G%3*3.8;E.position.set(Math.cos(z)*O,-2.8+G%3*1.4,Math.sin(z)*O),this.scene.add(E),this.clouds.push({mesh:E,speed:0.014+G%3*0.005,ang:z,dist:O})}this.hemiLight=new sQ(16120575,9138515,0.82),this.scene.add(this.hemiLight),this.sunLight=new IJ(16773590,2.05),this.sunLight.position.set(12,22,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=48;let N=8.5;this.sunLight.shadow.camera.left=-N,this.sunLight.shadow.camera.right=N,this.sunLight.shadow.camera.top=N,this.sunLight.shadow.camera.bottom=-N,this.sunLight.shadow.bias=-0.0004,this.scene.add(this.sunLight),this.fillLight=new IJ(9684477,0.42),this.fillLight.position.set(-14,10,-10),this.scene.add(this.fillLight),this.nightLights=[];let q=(G,E,k,z,O=6.5)=>{let D=new y7(G,0,O,1.5);D.position.set(E,k,z),this.scene.add(D),this.nightLights.push(D)};q(16096779,0,1.8,3.8),q(2282478,-3.8,1.8,0),q(11032055,0,1.8,-3.8),q(16498468,0,2.4,0,9),q(16486972,-3.2,1.8,2.6),q(16707722,3.2,2,-3.2),q(3718648,-3,1.6,-3),this.tableMat=new W0({color:2891027,roughness:0.72,metalness:0.12}),this.tableMesh=new Z0(new s8(8.2,7.6,0.25,48),this.tableMat),this.tableMesh.position.y=-0.5,this.tableMesh.visible=!1,this.scene.add(this.tableMesh)}getTileTransform(J){if(J===0)return{x:P9,y:B8,z:P9,rotY:0,outX:0.7,outZ:0.7,w:r9,d:r9};if(J<10)return{x:(4-(J-1))*a9,y:B8,z:P9,rotY:0,outX:0,outZ:1,w:a9,d:H$};if(J===10)return{x:-P9,y:B8,z:P9,rotY:0,outX:-0.7,outZ:0.7,w:r9,d:r9};if(J<20){let $=J-11;return{x:-P9,y:B8,z:(4-$)*a9,rotY:-Math.PI/2,outX:-1,outZ:0,w:a9,d:H$}}if(J===20)return{x:-P9,y:B8,z:-P9,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:r9,d:r9};if(J<30)return{x:(J-21-4)*a9,y:B8,z:-P9,rotY:Math.PI,outX:0,outZ:-1,w:a9,d:H$};if(J===30)return{x:P9,y:B8,z:-P9,rotY:Math.PI,outX:0.7,outZ:-0.7,w:r9,d:r9};let Q=J-31;return{x:P9,y:B8,z:(Q-4)*a9,rotY:Math.PI/2,outX:1,outZ:0,w:a9,d:H$}}buildBoard(){let J=new W0({map:JY(),roughness:0.42,metalness:0.12}),Q=new W0({color:14251782,metalness:0.88,roughness:0.22}),$=new Z0(new K9(J7+1.15,0.54,J7+1.15,4,0.14),J);$.position.y=-0.07,$.castShadow=!0,$.receiveShadow=!0,this.scene.add($);let K=new Z0(new K9(J7+0.34,0.24,J7+0.34,3,0.05),Q);K.position.y=0.09,K.receiveShadow=!0,this.scene.add(K);let Z=new Z0(new I8(J7+0.08,0.16,J7+0.08),new W0({color:1450523,roughness:0.5}));Z.position.y=0.138,Z.receiveShadow=!0,this.scene.add(Z);let W=9*a9,X=new Z0(new f9(W,W),new W0({map:a5(),roughness:0.72,metalness:0.04}));X.rotation.x=-Math.PI/2,X.position.y=B8,X.receiveShadow=!0,this.scene.add(X);let Y=new Z0(new y9(1.58,0.055,14,56),Q);Y.rotation.x=Math.PI/2,Y.position.set(0,B8+0.03,0),Y.castShadow=!0,this.scene.add(Y),q8.forEach((U)=>{let H=this.getTileTransform(U.id),N=QY(U),q=new W0({map:N,roughness:0.48,metalness:0.06}),G=new Z0(new f9(H.w-0.015,H.d-0.015),q);if(G.rotation.order="YXZ",G.rotation.x=-Math.PI/2,G.rotation.y=H.rotY,G.position.set(H.x,B8+0.004,H.z),G.receiveShadow=!0,G.userData.tileId=U.id,this.scene.add(G),this.tileMeshes.push(G),U.type==="property"||U.type==="station"||U.type==="utility"){let E=new Z0(new K9(H.w*0.76,0.075,0.14,2,0.025),new W0({color:16777215,roughness:0.25,metalness:0.35}));E.position.set(H.x+H.outX*(H.d*0.46),B8+0.04,H.z+H.outZ*(H.d*0.46)),E.rotation.y=H.rotY,E.visible=!1,E.castShadow=!0,this.scene.add(E),this.tileOwnerBars[U.id]=E;let k=new Z0(new f9(H.w-0.05,H.d-0.05),new o8({color:8330525,transparent:!0,opacity:0.38}));k.rotation.order="YXZ",k.rotation.x=-Math.PI/2,k.rotation.y=H.rotY,k.position.set(H.x,B8+0.01,H.z),k.visible=!1,this.scene.add(k),this.tileMortgageOverlays[U.id]=k;let z=new i0;z.position.set(H.x,B8,H.z),z.rotation.y=H.rotY,this.scene.add(z),this.houseGroups[U.id]=z}})}buildDice(){let Q=[3,4,1,6,2,5].map((K)=>new W0({map:$Y(K),roughness:0.18,metalness:0.08})),$=new I8(0.58,0.58,0.58);this.diceMeshes=[0,1].map((K)=>{let Z=new Z0($,Q);return Z.rotation.order="YXZ",Z.castShadow=!0,Z.receiveShadow=!0,Z.position.set(K===0?-0.52:0.52,B8+0.29,0),this.scene.add(Z),Z}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(J,Q=0){switch(J){case 1:return new l8(0,Q,0,"YXZ");case 6:return new l8(Math.PI,Q,0,"YXZ");case 2:return new l8(-Math.PI/2,Q,0,"YXZ");case 5:return new l8(Math.PI/2,Q,0,"YXZ");case 3:return new l8(0,Q,Math.PI/2,"YXZ");case 4:return new l8(0,Q,-Math.PI/2,"YXZ");default:return new l8(0,Q,0,"YXZ")}}setDieImmediate(J,Q){this.diceMeshes[J].rotation.copy(this.getEulerForDieFace(Q,J===0?0.22:-0.3))}rollDice3D(J,Q,$){if(this.cameraMode==="auto")this.setAutoCameraGoal(new w(0,8.6,7.6),new w(0,0.3,0));let K=[{pos:new w(-0.52,B8+0.29,0.12),num:J,yaw:(Math.random()-0.5)*0.9},{pos:new w(0.52,B8+0.29,-0.1),num:Q,yaw:(Math.random()-0.5)*0.9}],Z=[new w(-1.8,3.6,1.5),new w(1.8,3.8,1.4)],W=[new w(Math.random()*6,Math.random()*6,Math.random()*6),new w(Math.random()*6,Math.random()*6,Math.random()*6)];this.diceAnim={elapsed:0,duration:0.9,starts:Z,targets:K,startRots:W,onComplete:$}}buildActiveHalo(){this.activeHalo=new Z0(new i6(0.28,0.42,24),new o8({color:16436245,side:J9,transparent:!0,opacity:0.9})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=B8+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}createTokenMesh(J,Q){let $=I6[J]||I6[0],K=new i0,Z=new W0({color:Q,metalness:0.55,roughness:0.2}),W=new W0({color:16498468,metalness:0.92,roughness:0.14}),X=new Z0(new s8(0.24,0.28,0.09,20),Z);if(X.position.y=0.045,X.castShadow=!0,K.add(X),$.id==="olive"){let Y=new Z0(new Q9(0.18,18,14),new W0({color:5078031,roughness:0.16,metalness:0.15}));Y.scale.set(0.88,1.25,0.88),Y.position.y=0.29,Y.castShadow=!0,K.add(Y),K.add(new Z0(new Q9(0.06,10,10),new W0({color:14427686,roughness:0.28})).translateY(0.48).translateZ(0.05))}else if($.id==="disco"){let Y=new Z0(new j9(0.2,1),new W0({color:16777215,metalness:1,roughness:0.04,emissive:8141549,emissiveIntensity:0.35}));Y.position.y=0.31,Y.castShadow=!0,Y.userData.spin=!0,K.add(Y)}else if($.id==="car"){let Y=new Z0(new K9(0.24,0.12,0.44,3,0.03),Z);Y.position.y=0.16,Y.castShadow=!0,K.add(Y);let U=new Z0(new K9(0.2,0.1,0.22,2,0.025),new W0({color:12248829,metalness:0.75,roughness:0.1}));U.position.set(0,0.25,-0.02),K.add(U);let H=new W0({color:1120295,roughness:0.85});[[-0.12,0.14],[0.12,0.14],[-0.12,-0.14],[0.12,-0.14]].forEach(([N,q])=>{let G=new Z0(new s8(0.06,0.06,0.05,10),H);G.rotation.z=Math.PI/2,G.position.set(N,0.11,q),K.add(G)})}else if($.id==="crown"){let Y=new Z0(new s8(0.18,0.15,0.16,12),W);Y.position.y=0.19,Y.castShadow=!0,K.add(Y);for(let U=0;U<5;U++){let H=U/5*Math.PI*2;K.add(new Z0(new N9(0.05,0.16,6),W).translateX(Math.cos(H)*0.13).translateY(0.34).translateZ(Math.sin(H)*0.13))}K.add(new Z0(new s6(0.07),new W0({color:15680580,emissive:10033947,emissiveIntensity:0.5})).translateY(0.29))}else if($.id==="guitar"){let Y=new W0({color:12730636,roughness:0.4}),U=new Z0(new s8(0.14,0.14,0.07,16),Y);U.rotation.x=Math.PI/2,U.position.y=0.21,U.castShadow=!0,K.add(U),K.add(new Z0(new I8(0.05,0.32,0.04),new W0({color:4528643})).translateY(0.42))}else{let Y=new Z0(new K9(0.24,0.3,0.16,3,0.04),Z);Y.position.y=0.24,Y.castShadow=!0,K.add(Y),K.add(new Z0(new K9(0.18,0.12,0.06,2,0.02),W).translateY(0.19).translateZ(0.1))}return K}syncPlayers(J,Q){let $=new Set(J.map((W)=>W.id));Object.keys(this.tokenMeshes).forEach((W)=>{if(!$.has(Number(W)))this.scene.remove(this.tokenMeshes[W]),delete this.tokenMeshes[W]});let K={};J.forEach((W)=>{if(W.bankrupt){if(this.tokenMeshes[W.id])this.tokenMeshes[W.id].visible=!1;return}if(!this.tokenMeshes[W.id]){let Y=this.createTokenMesh(W.tokenIdx,W.hex);Y.position.copy(this.getSlotPosition(W.pos,W.inJail,0)),this.scene.add(Y),this.tokenMeshes[W.id]=Y}this.tokenMeshes[W.id].visible=!0;let X=`${W.pos}_${W.inJail?"J":"N"}`;if(!K[X])K[X]=[];K[X].push(W)}),Object.values(K).forEach((W)=>{W.forEach((X,Y)=>{let U=this.tokenMeshes[X.id];if(!this.isPlayerHopping(X.id)){let H=this.getSlotPosition(X.pos,X.inJail,Y);if(U.position.lerp(H,0.35),U.position.distanceTo(H)<0.02)U.position.copy(H)}})});let Z=J.find((W)=>W.id===Q&&!W.bankrupt);if(Z&&this.tokenMeshes[Z.id]){this.activeHalo.visible=!0;let W=this.tokenMeshes[Z.id].position;this.activeHalo.position.set(W.x,B8+0.025,W.z)}else this.activeHalo.visible=!1}getSlotPosition(J,Q,$){let K=this.getTileTransform(J),Z=[[-0.22,-0.16],[0.22,-0.16],[-0.22,0.22],[0.22,0.22]],[W,X]=Z[$%4];if(J===10){if(Q)W=0.22+$%2*0.26,X=-0.26+Math.floor($/2)*0.26;else W=-0.46+$%2*0.24,X=0.48;return new w(K.x+W,B8,K.z+X)}let Y=new w(W,0,X);return Y.applyAxisAngle(new w(0,1,0),K.rotY),new w(K.x+Y.x,B8,K.z+Y.z)}isPlayerHopping(J){return this.hopAnims.some((Q)=>Q.playerId===J)}animateTokenStep(J,Q,$,K,Z){let W=this.tokenMeshes[J];if(!W){if(Z)Z();return}let X=W.position.clone(),Y=this.getSlotPosition(Q,$,K);if(this.cameraMode==="auto")this.focusCameraOnTile(Q);this.hopAnims.push({playerId:J,mesh:W,start:X,end:Y,elapsed:0,duration:0.21,peak:$?1.85:0.72,onDone:Z})}focusCameraOnTile(J){let Q=this.getTileTransform(J),$=new w(Q.x*0.52,0.45,Q.z*0.52),K=Math.hypot(Q.x,Q.z)||1;this.setAutoCameraGoal(new w(Q.x*0.35+Q.x/K*9.2,8.8,Q.z*0.35+Q.z/K*9.2),$)}setAutoCameraGoal(J,Q){this.camGoalPos.copy(J),this.camGoalTarget.copy(Q)}setCameraPreset(J,Q=0){if(this.cameraMode=J,this.lastUserDragTime=0,J==="overview")this.setAutoCameraGoal(new w(0,14.8,13),new w(0,0.3,0.1));else if(J==="street")this.setAutoCameraGoal(new w(-4.8,4.4,8.8),new w(0.4,0.9,-0.6));else this.focusCameraOnTile(Q)}setTheme(J){this.theme=J;let Q=J==="night"||J==="galaxy",$=J==="sunset";if(this.isNight=Q,this.skyMat.map=this.skyTextures[J]||this.skyTextures.day,this.skyMat.needsUpdate=!0,this.moonMesh.visible=J==="night",this.sunsetSunMesh.visible=$,this.galaxyGroup.visible=J==="galaxy",this.tableMesh.visible=!1,this.clouds.forEach((K)=>{K.mesh.visible=J!=="galaxy"}),$)this.cloudMat.color.setHex(16764067),this.cloudMat.opacity=0.82;else if(J==="night")this.cloudMat.color.setHex(6583435),this.cloudMat.opacity=0.16;else this.cloudMat.color.setHex(16777215),this.cloudMat.opacity=0.85;if(J==="galaxy")this.scene.fog=new H6(394264,0.005),this.scene.environmentIntensity=0.34,this.hemiLight.color.setHex(8490232),this.hemiLight.groundColor.setHex(1973067),this.hemiLight.intensity=0.72,this.sunLight.color.setHex(12891645),this.sunLight.intensity=0.82,this.sunLight.position.set(12,22,11),this.nightLights.forEach((K)=>K.intensity=2.9),this.nightEmissives.forEach((K)=>K.mat.emissiveIntensity=K.night);else if(J==="night")this.tableMat.color.setHex(1120034),this.scene.fog=new H6(725028,0.011),this.scene.environmentIntensity=0.25,this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.55,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.58,this.sunLight.position.set(12,22,11),this.nightLights.forEach((K)=>K.intensity=2.6),this.nightEmissives.forEach((K)=>K.mat.emissiveIntensity=K.night);else if($)this.tableMat.color.setHex(4006423),this.scene.fog=new H6(15112300,0.006),this.scene.environmentIntensity=0.52,this.hemiLight.color.setHex(16765597),this.hemiLight.groundColor.setHex(7027246),this.hemiLight.intensity=0.85,this.sunLight.color.setHex(16755026),this.sunLight.intensity=1.9,this.sunLight.position.set(-15,13,-14),this.nightLights.forEach((K)=>K.intensity=1),this.nightEmissives.forEach((K)=>K.mat.emissiveIntensity=(K.day+K.night)*0.48);else this.tableMat.color.setHex(2891027),this.scene.fog=new H6(14215413,0.0055),this.scene.environmentIntensity=0.58,this.hemiLight.color.setHex(16120575),this.hemiLight.groundColor.setHex(9138515),this.hemiLight.intensity=0.82,this.sunLight.color.setHex(16773590),this.sunLight.intensity=2.05,this.sunLight.position.set(12,22,11),this.nightLights.forEach((K)=>K.intensity=0),this.nightEmissives.forEach((K)=>K.mat.emissiveIntensity=K.day)}setTimeOfDay(J){this.setTheme(J?"night":"day")}syncProperties(J,Q){q8.forEach(($)=>{let K=J[$.id];if(!K)return;let Z=this.tileOwnerBars[$.id];if(Z)if(K.owner!==null)Z.visible=!0,Z.material.color.setHex(Q[K.owner].hex);else Z.visible=!1;let W=this.tileMortgageOverlays[$.id];if(W)W.visible=!!K.mortgaged;let X=this.houseGroups[$.id];if(X&&$.type==="property"){let Y=X.userData.count||0;if(Y!==K.houses){X.clear(),X.userData.count=K.houses;let U=this.getTileTransform($.id),H=-U.d*0.37;if(K.houses===5){let N=this.createHotelMesh();N.position.set(0,0,H),X.add(N),this.triggerDropAnim(N,0),this.spawnBurst(new w(U.x,B8+0.5,U.z),14427686,18)}else for(let N=0;N<K.houses;N++){let q=this.createHouseMesh();if(q.position.set(-0.34+N*0.225,0,H),X.add(q),N>=Y)this.triggerDropAnim(q,0),this.spawnBurst(new w(U.x,B8+0.35,U.z),2278750,10)}}}})}createHouseMesh(){let J=new i0,Q=new Z0(new K9(0.18,0.17,0.18,2,0.015),new W0({color:16710127,roughness:0.68}));Q.position.y=0.085,Q.castShadow=!0,J.add(Q);let $=new Z0(new N9(0.16,0.12,4),new W0({color:1409085,roughness:0.48}));return $.rotation.y=Math.PI/4,$.position.y=0.23,$.castShadow=!0,J.add($),J.add(new Z0(new I8(0.04,0.08,0.04),new W0({color:12143148})).translateX(0.05).translateY(0.26).translateZ(-0.03)),J.add(new Z0(new I8(0.05,0.08,0.02),new W0({color:7877903})).translateX(-0.035).translateY(0.045).translateZ(0.09)),J.add(new Z0(new I8(0.05,0.05,0.02),new W0({color:16707722,emissive:16096779,emissiveIntensity:0.9})).translateX(0.045).translateY(0.1).translateZ(0.09)),J}createHotelMesh(){let J=new i0,Q=new Z0(new K9(0.46,0.44,0.26,2,0.02),new W0({color:12131356,roughness:0.38}));Q.position.y=0.22,Q.castShadow=!0,J.add(Q);let $=new W0({color:16436245,metalness:0.88,roughness:0.18}),K=new W0({color:16707722,emissive:16096779,emissiveIntensity:1});J.add(new Z0(new K9(0.5,0.06,0.3,2,0.015),$).translateY(0.46)),J.add(new Z0(new K9(0.18,0.05,0.1,2,0.01),$).translateY(0.12).translateZ(0.15));for(let Z=0;Z<2;Z++)for(let W=-1;W<=1;W++)J.add(new Z0(new I8(0.08,0.07,0.02),K).translateX(W*0.13).translateY(0.24+Z*0.12).translateZ(0.135));return J}triggerDropAnim(J,Q){J.position.y=Q+1.8,this.dropAnims.push({obj:J,startY:Q+1.8,endY:Q,elapsed:0,duration:0.42})}spawnBurst(J,Q=16436245,$=20){let K=new I8(0.09,0.09,0.09);for(let Z=0;Z<$;Z++){let W=new o8({color:Q}),X=new Z0(K,W);X.position.copy(J),this.scene.add(X);let Y=Math.random()*Math.PI*2,U=1.4+Math.random()*2.8;this.particles.push({mesh:X,vel:new w(Math.cos(Y)*U,2.5+Math.random()*3.5,Math.sin(Y)*U),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let J=[16436245,15680580,2278750,3718648,12616956];for(let Q=0;Q<6;Q++)setTimeout(()=>{this.spawnBurst(new w((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),J[Q%J.length],26)},Q*240)}initInteraction(){let J=new rQ,Q=new o,$=0,K=0;this.renderer.domElement.addEventListener("pointerdown",(Z)=>{$=Z.clientX,K=Z.clientY}),this.renderer.domElement.addEventListener("pointerup",(Z)=>{if(Math.hypot(Z.clientX-$,Z.clientY-K)>7)return;let W=this.renderer.domElement.getBoundingClientRect();Q.x=(Z.clientX-W.left)/W.width*2-1,Q.y=-((Z.clientY-W.top)/W.height)*2+1,J.setFromCamera(Q,this.camera);let X=J.intersectObjects(this.tileMeshes,!1);if(X.length>0&&this.onTileClick)this.onTileClick(X[0].object.userData.tileId)})}animate(){requestAnimationFrame(()=>this.animate());let J=Math.min(this.clock.getDelta(),0.05),Q=this.clock.elapsedTime;for(let K of this.animatedCallbacks)K(Q,this.isNight);if(this.clouds.forEach((K)=>{if(!K.mesh.visible)return;let Z=K.ang+Q*K.speed;K.mesh.position.x=Math.cos(Z)*K.dist,K.mesh.position.z=Math.sin(Z)*K.dist}),this.galaxyGroup.visible)this.starPoints.rotation.y=Q*0.018,this.skyDome.rotation.y=Q*0.008,this.saturnMesh.rotation.y=Q*0.14;if(Object.values(this.tokenMeshes).forEach((K)=>{K.children.forEach((Z)=>{if(Z.userData.spin)Z.rotation.y=Q*2.2})}),this.activeHalo.visible){let K=1+Math.sin(Q*5)*0.1;this.activeHalo.scale.set(K,K,1)}if(this.diceAnim){let K=this.diceAnim;K.elapsed+=J;let Z=Math.min(1,K.elapsed/K.duration),W=1-Math.pow(1-Z,3),X=Z<0.55?Math.sin(Z/0.55*Math.PI)*2.6:Z<0.82?Math.sin((Z-0.55)/0.27*Math.PI)*0.85:Math.sin((Z-0.82)/0.18*Math.PI)*0.22;if([0,1].forEach((Y)=>{let U=this.diceMeshes[Y];U.position.lerpVectors(K.starts[Y],K.targets[Y].pos,W),U.position.y=K.targets[Y].pos.y+X;let H=this.getEulerForDieFace(K.targets[Y].num,K.targets[Y].yaw);if(Z<0.78){let N=(1-Z)*14;U.rotation.set(K.startRots[Y].x+N,K.startRots[Y].y+N*1.3,K.startRots[Y].z+N*0.8,"YXZ")}else{let N=(Z-0.78)/0.22;U.rotation.x=B6.lerp(U.rotation.x,H.x,N),U.rotation.y=B6.lerp(U.rotation.y,H.y,N),U.rotation.z=B6.lerp(U.rotation.z,H.z,N)}}),Z>=1){[0,1].forEach((U)=>{this.diceMeshes[U].position.copy(K.targets[U].pos),this.diceMeshes[U].rotation.copy(this.getEulerForDieFace(K.targets[U].num,K.targets[U].yaw))});let Y=K.onComplete;if(this.diceAnim=null,Y)Y()}}for(let K=this.hopAnims.length-1;K>=0;K--){let Z=this.hopAnims[K];Z.elapsed+=J;let W=Math.min(1,Z.elapsed/Z.duration);Z.mesh.position.lerpVectors(Z.start,Z.end,W),Z.mesh.position.y=B8+Math.sin(W*Math.PI)*Z.peak;let X=1+Math.sin(W*Math.PI)*0.16;if(Z.mesh.scale.set(1/Math.sqrt(X),X,1/Math.sqrt(X)),W>=1){if(Z.mesh.position.copy(Z.end),Z.mesh.scale.set(1,1,1),this.hopAnims.splice(K,1),Z.onDone)Z.onDone()}}for(let K=this.dropAnims.length-1;K>=0;K--){let Z=this.dropAnims[K];Z.elapsed+=J;let W=Math.min(1,Z.elapsed/Z.duration),X=1-Math.abs(Math.cos(W*Math.PI*1.5))*(1-W);if(Z.obj.position.y=B6.lerp(Z.startY,Z.endY,X),W>=1)Z.obj.position.y=Z.endY,this.dropAnims.splice(K,1)}for(let K=this.particles.length-1;K>=0;K--){let Z=this.particles[K];if(Z.life+=J,Z.vel.y-=9.5*J,Z.mesh.position.addScaledVector(Z.vel,J),Z.mesh.rotation.x+=5*J,Z.mesh.rotation.y+=4*J,Z.mesh.position.y<B8)Z.mesh.position.y=B8,Z.vel.y*=-0.35;if(Z.life>=Z.maxLife)this.scene.remove(Z.mesh),Z.mesh.material.dispose(),this.particles.splice(K,1)}let $=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&($>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var N$=!0,p7=null;function oq(){if(!N$)return null;if(!p7){let J=window.AudioContext||window.webkitAudioContext;if(J)p7=new J}if(p7&&p7.state==="suspended")p7.resume();return p7}function t9(J,Q=0.08,$="sine",K=0.07,Z=0){let W=oq();if(!W)return;try{let X=W.currentTime+Z,Y=W.createOscillator(),U=W.createGain();Y.type=$,Y.frequency.setValueAtTime(J,X),U.gain.setValueAtTime(K,X),U.gain.exponentialRampToValueAtTime(0.0008,X+Q),Y.connect(U),U.connect(W.destination),Y.start(X),Y.stop(X+Q)}catch(X){}}function aq(){[0,0.14,0.28,0.45,0.62].forEach((J,Q)=>{t9(220+Q*45+Math.random()*60,0.055,"triangle",0.09,J)})}function rq(){t9(520,0.045,"triangle",0.055)}function U9(){t9(660,0.09,"sine",0.08,0),t9(990,0.14,"sine",0.08,0.08)}function q$(){t9(280,0.1,"sawtooth",0.05,0),t9(210,0.15,"sawtooth",0.05,0.09)}function tq(){t9(95,0.18,"sine",0.14,0),t9(110,0.16,"sine",0.12,0.18),t9(440,0.12,"triangle",0.06,0.18)}function eq(){for(let J=0;J<6;J++)t9(J%2===0?1180:1040,0.07,"square",0.045,J*0.07)}var M8=null,d=null,uZ=!1,F6={count:3,players:[{name:"Tú",isBot:!1,tokenIdx:0},{name:"Carmen (Bot)",isBot:!0,tokenIdx:1},{name:"Manolo (Bot)",isBot:!0,tokenIdx:2},{name:"Lucía (Bot)",isBot:!0,tokenIdx:3}]};function G$(J){for(let Q=J.length-1;Q>0;Q--){let $=Math.floor(Math.random()*(Q+1));[J[Q],J[$]]=[J[$],J[Q]]}return J}function m0(J){return String(J).replace(/[&<>"']/g,(Q)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q])}function JF(J,Q,$){let K={};return q8.forEach((W)=>{if(W.type==="property"||W.type==="station"||W.type==="utility")K[W.id]={owner:null,houses:0,mortgaged:!1}}),{players:J.map((W,X)=>{let Y=I6[W.tokenIdx]||I6[X%I6.length];return{id:X,name:W.name.trim()||`Jugador ${X+1}`,isBot:W.isBot,tokenIdx:W.tokenIdx,emoji:Y.emoji,color:Y.color,hex:Y.hex,money:Q,pos:0,inJail:!1,jailTurns:0,jailCards:0,bankrupt:!1}}),props:K,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:$,pot:0,chanceDeck:G$([...yZ]),chestDeck:G$([...vZ]),pendingDebt:null,log:[]}}function _8(){return d.players[d.turnIndex]}function e9(J){return Object.keys(d.props).map(Number).filter((Q)=>d.props[Q].owner===J)}function u7(J){return q8.filter((Q)=>Q.group===J)}function YY(J,Q){let $=u7(Q);return $.length>0&&$.every((K)=>d.props[K.id].owner===J)}function UY(J){return u7(J).some((Q)=>d.props[Q.id].mortgaged)}function HY(J){return q8.filter((Q)=>Q.type==="station"&&d.props[Q.id].owner===J&&!d.props[Q.id].mortgaged).length}function QF(J){return q8.filter((Q)=>Q.type==="utility"&&d.props[Q.id].owner===J&&!d.props[Q.id].mortgaged).length}function $F(J,Q){let $=d.props[J.id];if(!$||$.owner===null||$.mortgaged)return 0;if(J.type==="station")return c5[HY($.owner)]||50;if(J.type==="utility")return Q*(QF($.owner)>=2?10:4);if(J.type==="property"){if($.houses>0)return J.rents[$.houses];let K=J.rents[0];return YY($.owner,J.group)&&!UY(J.group)?K*2:K}return 0}function F$(J,Q){let $=q8[Q];if($.type!=="property")return!1;let K=d.props[Q];if(K.owner!==J||K.mortgaged||K.houses>=5)return!1;if(!YY(J,$.group)||UY($.group))return!1;if(d.players[J].money<$.houseCost)return!1;let Z=Math.min(...u7($.group).map((W)=>d.props[W.id].houses));return K.houses===Z}function D$(J,Q){let $=q8[Q];if($.type!=="property")return!1;let K=d.props[Q];if(K.owner!==J||K.houses<=0)return!1;let Z=Math.max(...u7($.group).map((W)=>d.props[W.id].houses));return K.houses===Z}function E$(J,Q){let $=q8[Q],K=d.props[Q];if(!K||K.owner!==J||K.mortgaged)return!1;if($.type==="property"&&u7($.group).some((Z)=>d.props[Z.id].houses>0))return!1;return!0}function G8(J,Q){if(d.log.unshift({icon:J,html:Q}),d.log.length>70)d.log.pop()}function Z9(J){document.getElementById("hud-banner").innerHTML=J}function F8(){if(!d)return;let J=_8();if(M8)M8.syncPlayers(d.players,J.id),M8.syncProperties(d.props,d.players);let Q=document.getElementById("hud-pot");if(d.freeParkingPot)Q.classList.remove("hidden"),Q.textContent=`\uD83C\uDF33 Bote Alquería: ${d.pot}€`;else Q.classList.add("hidden");document.getElementById("hud-dice").textContent=`\uD83C\uDFB2 ${d.dice[0]} + ${d.dice[1]}`;let $=d.players.map((q)=>{let G=q.id===d.turnIndex&&!q.bankrupt,E=e9(q.id),k=E.filter((z)=>q8[z].type==="station").length;return`
      <div class="p-2.5 rounded-xl border transition ${G?"border-amber-400 bg-white/15 shadow-lg":"border-white/10 bg-black/35"} ${q.bankrupt?"opacity-40":""}">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-7 h-7 rounded-full flex items-center justify-center text-sm shadow shrink-0" style="background:${q.color}">${q.emoji}</span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-white truncate flex items-center gap-1">
                <span>${m0(q.name)}</span>
                ${q.inJail?'<span class="px-1.5 rounded bg-orange-500/80 text-[10px]">\uD83C\uDFEB IES</span>':""}
                ${q.bankrupt?'<span class="px-1.5 rounded bg-red-600 text-[10px]">KO</span>':""}
              </div>
              <div class="text-[11px] text-slate-300 truncate">
                \uD83D\uDCCD ${q8[q.pos].name} · ${E.length} prop. ${k?`· \uD83E\uDEA9${k}/3`:""}
              </div>
            </div>
          </div>
          <div class="text-sm font-black text-amber-300 tabular-nums shrink-0">${q.money}€</div>
        </div>
      </div>
    `}).join("");document.getElementById("players-list-desktop").innerHTML=$,document.getElementById("players-list-mobile").innerHTML=$,document.getElementById("active-player-chip").innerHTML=`
    <span class="w-6 h-6 rounded-full inline-flex items-center justify-center text-xs" style="background:${J.color}">${J.emoji}</span>
    <span class="font-extrabold text-white truncate max-w-[115px] sm:max-w-[160px]">${m0(J.name)}</span>
    <span class="font-black text-amber-300 tabular-nums">${J.money}€</span>
  `;let K=!J.isBot&&!J.bankrupt&&d.phase!=="GAME_OVER",Z=document.getElementById("btn-roll"),W=document.getElementById("btn-end-turn");Z.classList.toggle("hidden",!(K&&d.phase==="PRE_ROLL")),Z.textContent=J.inJail?"\uD83C\uDFB2 Dobles (Salir)":"\uD83C\uDFB2 Tirar dados",W.classList.toggle("hidden",!(K&&d.phase==="POST_ROLL"));let X=document.getElementById("jail-bar"),Y=K&&d.phase==="PRE_ROLL"&&J.inJail;if(X.classList.toggle("hidden",!Y),Y){document.getElementById("jail-status-txt").textContent=`\uD83C\uDFEB IES Gonzalo Nazareno (Intento ${J.jailTurns+1}/3)`;let q=document.getElementById("btn-jail-pay");q.disabled=J.money<50,q.classList.toggle("opacity-45",J.money<50),document.getElementById("btn-jail-card").classList.toggle("hidden",J.jailCards<=0)}let U=document.getElementById("debt-bar"),H=K&&d.phase==="DEBT"&&d.pendingDebt;if(U.classList.toggle("hidden",!H),H){document.getElementById("debt-txt").textContent=`⚠️ Debes ${d.pendingDebt.amount}€ (${d.pendingDebt.reason})`;let q=document.getElementById("btn-pay-debt");q.disabled=J.money<d.pendingDebt.amount,q.classList.toggle("opacity-45",J.money<d.pendingDebt.amount)}let N=d.log.slice(0,40).map((q)=>`
    <div class="px-2.5 py-1.5 rounded-lg bg-black/35 border border-white/10 text-slate-200 text-xs">
      <span class="mr-1">${q.icon}</span><span>${q.html}</span>
    </div>
  `).join("");document.getElementById("event-log-desktop").innerHTML=N,document.getElementById("event-log-mobile").innerHTML=N}function KF(){if(!d||d.phase!=="PRE_ROLL")return;let J=_8();if(J.isBot||J.bankrupt)return;NY()}function NY(){let J=_8();d.phase="MOVING";let Q=1+Math.floor(Math.random()*6),$=1+Math.floor(Math.random()*6);d.dice=[Q,$],F8(),Z9(`${J.emoji} <b>${m0(J.name)}</b> lanza los dados 3D...`),aq(),M8.rollDice3D(Q,$,()=>{ZF(Q,$)})}function ZF(J,Q){let $=_8(),K=J+Q,Z=J===Q;if($.inJail)if(Z){$.inJail=!1,$.jailTurns=0,d.doublesCount=0,G8("\uD83C\uDF93",`<b>${m0($.name)}</b> saca dobles (${J}+${Q}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),Z9(`\uD83C\uDF93 ¡Dobles (${J}+${Q})! Sales libre del Gonzalo Nazareno.`),dZ($,K,!1);return}else if($.jailTurns++,$.jailTurns>=3){$.inJail=!1,$.jailTurns=0,G8("\uD83C\uDFEB",`<b>${m0($.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga 50€ y sale (${J}+${Q}).`),m7($,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!$.bankrupt)dZ($,K,!1)});return}else{G8("\uD83C\uDFEB",`<b>${m0($.name)}</b> saca ${J}+${Q} y sigue castigado en el <b>Gonzalo Nazareno</b> (${$.jailTurns}/3).`),Z9(`\uD83C\uDFEB ${J}+${Q}: sigues en el Gonzalo Nazareno.`),d.phase="POST_ROLL",F8(),lZ();return}if(Z){if(d.doublesCount++,d.doublesCount>=3){G8("\uD83D\uDEA8",`<b>${m0($.name)}</b> saca 3 dobles seguidos. ¡Directo al <b>IES Gonzalo Nazareno</b>!`),nZ($),d.phase="POST_ROLL",F8(),lZ();return}}else d.doublesCount=0;G8("\uD83C\uDFB2",`<b>${m0($.name)}</b> saca <b>${J} + ${Q} = ${K}</b>${Z?" (¡Dobles!)":""}.`),Z9(`${$.emoji} <b>${m0($.name)}</b> avanza ${K} casillas...`),dZ($,K,Z)}function dZ(J,Q,$){let K=Q,Z=()=>{if(K<=0){sZ(J,$);return}if(K--,J.pos=(J.pos+1)%40,rq(),J.pos===0){J.money+=200,U9();let X=M8.getTileTransform(0);M8.spawnBurst(new w(X.x,0.7,X.z),16436245,22),G8("\uD83C\uDFDB️",`<b>${m0(J.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+200€</b>.`)}let W=d.players.filter((X)=>!X.bankrupt&&X.id!==J.id&&X.pos===J.pos&&!X.inJail).length;M8.animateTokenStep(J.id,J.pos,!1,W,()=>{F8(),Z()})};Z()}function WF(J,Q,$=!0,K=!1){if($&&Q<J.pos)J.money+=200,U9(),G8("\uD83C\uDFDB️",`<b>${m0(J.name)}</b> pasa por la Salida y cobra <b>+200€</b>.`);J.pos=Q,M8.animateTokenStep(J.id,Q,!1,0,()=>{F8(),sZ(J,K)})}function nZ(J){eq(),J.pos=10,J.inJail=!0,J.jailTurns=0,d.doublesCount=0,Z9(`\uD83C\uDFEB ¡Suena el timbre! <b>${m0(J.name)}</b> va directo al IES Gonzalo Nazareno.`),M8.animateTokenStep(J.id,10,!0,0,()=>{let Q=M8.getTileTransform(10);M8.spawnBurst(new w(Q.x,0.9,Q.z),16347926,18),F8()})}function b8(J){let Q=_8();if(d.phase==="GAME_OVER")return;if(Q.bankrupt){O$();return}if(J&&!Q.inJail){if(d.phase="PRE_ROLL",Z9(`\uD83C\uDFB2 ¡Dobles! <b>${m0(Q.name)}</b> vuelve a tirar.`),F8(),Q.isBot)setTimeout(()=>iZ(),700)}else d.phase="POST_ROLL",F8(),lZ()}function sZ(J,Q){let $=q8[J.pos],K=d.dice[0]+d.dice[1];if(d.phase="ACTION",Z9(`${J.emoji} <b>${m0(J.name)}</b> llega a <b>${$.name}</b>.`),M8.cameraMode==="auto")M8.focusCameraOnTile($.id);if(F8(),$.type==="station")tq();if($.type==="go"){b8(Q);return}if($.type==="jail"){G8("\uD83C\uDFEB",`<b>${m0(J.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),b8(Q);return}if($.type==="gojail"){G8("\uD83D\uDEA8",`<b>${m0(J.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),nZ(J),b8(!1);return}if($.type==="parking"){if(d.freeParkingPot&&d.pot>0){let W=d.pot;d.pot=0,J.money+=W,U9();let X=M8.getTileTransform(20);M8.spawnBurst(new w(X.x,0.9,X.z),8702998,26),G8("\uD83C\uDF33",`<b>${m0(J.name)}</b> se lleva el bote del Parque de la Alquería: <b>+${W}€</b>.`),Z9(`\uD83C\uDF33 ¡Bote del Parque de la Alquería! +${W}€`)}else G8("\uD83C\uDF33",`<b>${m0(J.name)}</b> pasea por el Parque de la Alquería.`);b8(Q);return}if($.type==="festivity"){J.money+=$.bonus,U9();let W=M8.getTileTransform(35);M8.spawnBurst(new w(W.x,0.9,W.z),16007006,24),G8("\uD83C\uDF38",`<b>${m0(J.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${$.bonus}€</b>.`),Z9(`\uD83C\uDF38 ¡Viva la Romería de Valme! +${$.bonus}€`),b8(Q);return}if($.type==="tax"){G8("\uD83D\uDCB8",`<b>${m0(J.name)}</b> paga <b>${$.amount}€</b> por ${$.name}.`),m7(J,$.amount,null,$.name,()=>b8(Q));return}if($.type==="chance"||$.type==="chest"){NF(J,$.type,Q);return}let Z=d.props[$.id];if(Z.owner===null)if(J.isBot)qF(J,$,Q);else GF(J,$,Q);else if(Z.owner===J.id)G8("\uD83C\uDFE0",`<b>${m0(J.name)}</b> pasa por su propiedad (${$.name}).`),b8(Q);else if(Z.mortgaged)G8("\uD83D\uDCC4",`${$.name} está hipotecada. <b>${m0(J.name)}</b> no paga.`),b8(Q);else{let W=d.players[Z.owner],X=$F($,K),Y=$.type==="station"?` (${HY(W.id)}/3 estaciones)`:"";G8("\uD83D\uDCB6",`<b>${m0(J.name)}</b> paga <b>${X}€</b> a <b>${m0(W.name)}</b> por ${$.name}${Y}.`),Z9(`\uD83D\uDCB6 Alquiler en ${$.name}: <b>${X}€</b> para ${m0(W.name)}`),m7(J,X,W.id,`Alquiler de ${$.name}`,()=>b8(Q))}}function m7(J,Q,$,K,Z){if(J.money>=Q){if(J.money-=Q,q$(),$!==null)d.players[$].money+=Q;else if(d.freeParkingPot)d.pot+=Q;if(F8(),Z)Z();return}if(J.isBot){if(DF(J,Q),J.money>=Q){if(J.money-=Q,$!==null)d.players[$].money+=Q;else if(d.freeParkingPot)d.pot+=Q;if(F8(),Z)Z()}else if(GY(J,$),F8(),qY(),d.phase!=="GAME_OVER"&&Z)Z()}else d.phase="DEBT",d.pendingDebt={amount:Q,creditorId:$,reason:K,onResolved:Z},Z9(`⚠️ Te faltan ${Q-J.money}€ para pagar <b>${K}</b>.`),F8()}function XF(){if(!d||d.phase!=="DEBT"||!d.pendingDebt)return;let J=_8(),Q=d.pendingDebt;if(J.money<Q.amount)return;if(J.money-=Q.amount,q$(),Q.creditorId!==null)d.players[Q.creditorId].money+=Q.amount;else if(d.freeParkingPot)d.pot+=Q.amount;let $=Q.onResolved;if(d.pendingDebt=null,G8("✅",`<b>${m0(J.name)}</b> salda su deuda de ${Q.amount}€.`),F8(),$)$()}function YF(){if(!d||d.phase!=="DEBT"||!d.pendingDebt)return;let J=_8(),Q=d.pendingDebt.creditorId;if(d.pendingDebt=null,GY(J,Q),F8(),!qY())O$()}function GY(J,Q){J.bankrupt=!0;let $=Math.max(0,J.money);if(J.money=0,Q!==null&&!d.players[Q].bankrupt){let K=d.players[Q];K.money+=$,K.jailCards+=J.jailCards,e9(J.id).forEach((Z)=>{d.props[Z].owner=Q,d.props[Z].houses=0}),G8("\uD83D\uDC80",`<b>${m0(J.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${m0(K.name)}</b>.`)}else e9(J.id).forEach((K)=>{d.props[K]={owner:null,houses:0,mortgaged:!1}}),G8("\uD83D\uDC80",`<b>${m0(J.name)}</b> cae en <b>bancarrota</b>.`);J.jailCards=0}function qY(){let J=d.players.filter((Q)=>!Q.bankrupt);if(J.length===1){d.phase="GAME_OVER";let Q=J[0];return U9(),M8.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="text-5xl">${Q.emoji}</div>
      <div class="text-xs font-black uppercase tracking-widest text-amber-400">¡Victoria Nazarena!</div>
      <h2 class="text-2xl font-black text-white">${m0(Q.name)} domina Dos Hermanas</h2>
      <p class="text-xs text-slate-300">Termina con <b>${Q.money}€</b> y <b>${e9(Q.id).length} propiedades</b> en ${d.turnNumber} rondas.</p>
      <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm cursor-pointer">
        Jugar otra partida 3D
      </button>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function UF(){let J=_8();if(!J.inJail||J.money<50||d.phase!=="PRE_ROLL")return;if(J.money-=50,d.freeParkingPot)d.pot+=50;J.inJail=!1,J.jailTurns=0,q$(),G8("\uD83C\uDFEB",`<b>${m0(J.name)}</b> paga 50€ y sale del <b>IES Gonzalo Nazareno</b>.`),Z9("\uD83C\uDFEB Saliste del Gonzalo Nazareno. ¡Tira los dados!"),F8()}function HF(){let J=_8();if(!J.inJail||J.jailCards<=0||d.phase!=="PRE_ROLL")return;J.jailCards--,J.inJail=!1,J.jailTurns=0,U9(),G8("\uD83D\uDCC4",`<b>${m0(J.name)}</b> usa su justificante para salir del <b>IES Gonzalo Nazareno</b>.`),Z9("\uD83D\uDCC4 Justificante aceptado. ¡Tira los dados!"),F8()}function NF(J,Q,$){let K=Q==="chance";if((K?d.chanceDeck:d.chestDeck).length===0)if(K)d.chanceDeck=G$([...yZ]);else d.chestDeck=G$([...vZ]);let W=(K?d.chanceDeck:d.chestDeck).shift(),X=()=>{switch(document.getElementById("card-modal").classList.add("hidden"),G8(K?"\uD83C\uDF40":"\uD83C\uDFDB️",`<b>${m0(J.name)}</b>: ${W.text}`),W.action){case"gain":J.money+=W.amount,U9(),F8(),b8($);break;case"pay":m7(J,W.amount,null,K?"Suerte":"Caja Nazarena",()=>b8($));break;case"jail":nZ(J),b8(!1);break;case"jailCard":J.jailCards++,U9(),F8(),b8($);break;case"moveTo":WF(J,W.target,!0,$);break;case"moveBack":J.pos=(J.pos-W.steps+40)%40,M8.animateTokenStep(J.id,J.pos,!1,0,()=>{F8(),sZ(J,$)});break;case"repairs":{let Y=0;if(e9(J.id).forEach((U)=>{let H=d.props[U].houses;if(H===5)Y+=W.hotel;else if(H>0)Y+=H*W.house}),Y>0)m7(J,Y,null,"Reformas",()=>b8($));else b8($);break}case"payEach":{let Y=d.players.filter((H)=>!H.bankrupt&&H.id!==J.id),U=Y.length*W.amount;m7(J,U,null,"Ronda de tapas",()=>{if(!J.bankrupt){if(d.freeParkingPot)d.pot=Math.max(0,d.pot-U);Y.forEach((H)=>H.money+=W.amount),F8()}b8($)});break}case"collectEach":{let Y=d.players.filter((H)=>!H.bankrupt&&H.id!==J.id),U=0;Y.forEach((H)=>{let N=Math.min(H.money,W.amount);H.money-=N,U+=N}),J.money+=U,U9(),F8(),b8($);break}}};if(J.isBot)Z9(`${K?"\uD83C\uDF40":"\uD83C\uDFDB️"} ${W.text}`),setTimeout(X,950);else document.getElementById("card-content").innerHTML=`
      <div class="${K?"bg-emerald-700":"bg-amber-600"} text-white px-5 py-3.5 flex items-center justify-between">
        <span class="font-black text-sm uppercase tracking-wider">${K?"\uD83C\uDF40 Suerte":"\uD83C\uDFDB️ Caja Nazarena"}</span>
        <span class="text-lg">${K?"\uD83C\uDFB2":"\uD83D\uDCDC"}</span>
      </div>
      <div class="p-5 space-y-4 text-center">
        <p class="text-sm font-semibold text-white leading-relaxed">${W.text}</p>
        <button id="card-ok-btn" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer">Aceptar</button>
      </div>
    `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=X}function GF(J,Q,$){let K=C6[Q.group],Z=J.money>=Q.price,W="";if(Q.type==="station")W=`
      <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
        <div class="font-extrabold text-amber-300">\uD83E\uDEA9 Red Nocturna (Solo 3 Estaciones)</div>
        <div class="flex justify-between"><span>1 estación:</span><b>50€</b></div>
        <div class="flex justify-between"><span>2 estaciones:</span><b>100€</b></div>
        <div class="flex justify-between"><span>Las 3 (Privé + La B3 + Club Kristal):</span><b>200€</b></div>
      </div>`;else if(Q.type==="utility")W=`
      <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
        <div class="flex justify-between"><span>1 servicio:</span><b>4 × tirada</b></div>
        <div class="flex justify-between"><span>Luz + Agua:</span><b>10 × tirada</b></div>
      </div>`;else W=`
      <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
        <div class="flex justify-between"><span>Alquiler base:</span><b>${Q.rents[0]}€</b></div>
        <div class="flex justify-between"><span>Grupo completo:</span><b>${Q.rents[0]*2}€</b></div>
        <div class="flex justify-between"><span>1 casa / 4 casas:</span><b>${Q.rents[1]}€ / ${Q.rents[4]}€</b></div>
        <div class="flex justify-between"><span>\uD83C\uDFE8 Hotel:</span><b>${Q.rents[5]}€</b></div>
        <div class="flex justify-between pt-1 border-t border-white/10"><span>Precio casa:</span><b>${Q.houseCost}€</b></div>
      </div>`;document.getElementById("decision-content").innerHTML=`
    <div style="background:${K.bg};color:${K.text};" class="px-5 py-4 text-center">
      <div class="text-[11px] uppercase tracking-widest opacity-85 font-bold">${K.name}</div>
      <div class="text-lg font-black mt-0.5">${Q.icon?Q.icon+" ":""}${Q.name}</div>
    </div>
    <div class="p-5 space-y-4">
      <div class="flex items-center justify-between text-sm text-white">
        <span class="text-slate-300 font-semibold">Precio</span>
        <span class="text-2xl font-black text-amber-300">${Q.price}€</span>
      </div>
      ${W}
      <div class="flex justify-between text-xs text-slate-300">
        <span>Tu saldo:</span>
        <b class="${Z?"text-emerald-400":"text-red-400"}">${J.money}€</b>
      </div>
      <div class="grid grid-cols-2 gap-2.5">
        <button id="btn-decline-buy" class="py-2.5 rounded-xl border border-white/20 bg-white/5 text-white font-bold text-xs cursor-pointer">Pasar</button>
        <button id="btn-confirm-buy" ${Z?"":"disabled"} class="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer ${Z?"":"opacity-40 cursor-not-allowed"}">Comprar (${Q.price}€)</button>
      </div>
    </div>
  `;let X=document.getElementById("decision-modal");X.classList.remove("hidden"),document.getElementById("btn-confirm-buy").onclick=()=>{J.money-=Q.price,d.props[Q.id].owner=J.id,U9();let Y=M8.getTileTransform(Q.id);M8.spawnBurst(new w(Y.x,0.5,Y.z),J.hex,16),G8("\uD83C\uDFF7️",`<b>${m0(J.name)}</b> compra <b>${Q.name}</b> por <b>${Q.price}€</b>.`),X.classList.add("hidden"),F8(),b8($)},document.getElementById("btn-decline-buy").onclick=()=>{G8("⏭️",`<b>${m0(J.name)}</b> pasa de comprar ${Q.name}.`),X.classList.add("hidden"),b8($)}}function O$(){if(!d||d.phase==="GAME_OVER")return;let J=(d.turnIndex+1)%d.players.length,Q=0;while(d.players[J].bankrupt&&Q<d.players.length)J=(J+1)%d.players.length,Q++;if(J<=d.turnIndex)d.turnNumber++;d.turnIndex=J,d.doublesCount=0,d.phase="PRE_ROLL";let $=_8();if(Z9(`Turno de ${$.emoji} <b>${m0($.name)}</b>`),M8.cameraMode==="auto")M8.focusCameraOnTile($.pos);if(F8(),$.isBot&&!$.bankrupt)setTimeout(()=>iZ(),650)}function lZ(){let J=_8();if(!J.isBot||J.bankrupt||d.phase==="GAME_OVER")return;setTimeout(()=>{FY(J),F8(),setTimeout(()=>O$(),600)},600)}function iZ(){if(!d||d.phase!=="PRE_ROLL")return;let J=_8();if(!J.isBot||J.bankrupt)return;if(J.inJail){if(J.jailCards>0)J.jailCards--,J.inJail=!1,J.jailTurns=0,G8("\uD83D\uDCC4",`<b>${m0(J.name)}</b> usa justificante en el Gonzalo Nazareno.`);else if(J.money>=320&&J.jailTurns>=1){if(J.money-=50,d.freeParkingPot)d.pot+=50;J.inJail=!1,J.jailTurns=0,G8("\uD83C\uDFEB",`<b>${m0(J.name)}</b> paga 50€ y sale del Gonzalo Nazareno.`)}}FF(J),FY(J),NY()}function qF(J,Q,$){let K=J.money>=Q.price+(Q.type==="station"?40:120);setTimeout(()=>{if(K){J.money-=Q.price,d.props[Q.id].owner=J.id,U9();let Z=M8.getTileTransform(Q.id);M8.spawnBurst(new w(Z.x,0.5,Z.z),J.hex,12),G8("\uD83C\uDFF7️",`<b>${m0(J.name)}</b> compra <b>${Q.name}</b> por <b>${Q.price}€</b>.`)}else G8("⏭️",`<b>${m0(J.name)}</b> pasa de comprar ${Q.name}.`);F8(),b8($)},550)}function FY(J){let Q=!0;while(Q){Q=!1;for(let $ of q8)if($.type==="property"&&F$(J.id,$.id)&&J.money-$.houseCost>=220){J.money-=$.houseCost,d.props[$.id].houses++,G8("\uD83C\uDFD7️",`<b>${m0(J.name)}</b> construye en <b>${$.name}</b>.`),Q=!0;break}}}function FF(J){for(let Q of e9(J.id)){let $=d.props[Q],K=Math.ceil(q8[Q].price/2*1.1);if($.mortgaged&&J.money-K>=260)J.money-=K,$.mortgaged=!1,G8("\uD83D\uDD13",`<b>${m0(J.name)}</b> deshipoteca <b>${q8[Q].name}</b>.`)}}function DF(J,Q){let $=!0;while(J.money<Q&&$){$=!1;for(let K of e9(J.id))if(D$(J.id,K)){if(d.props[K].houses--,J.money+=Math.floor(q8[K].houseCost/2),$=!0,J.money>=Q)break}}for(let K of e9(J.id)){if(J.money>=Q)break;if(E$(J.id,K))d.props[K].mortgaged=!0,J.money+=Math.floor(q8[K].price/2)}}function EF(J){let Q=_8();if(!F$(Q.id,J))return;let $=q8[J];Q.money-=$.houseCost,d.props[J].houses++,U9(),G8("\uD83C\uDFD7️",`<b>${m0(Q.name)}</b> construye en <b>${$.name}</b> (-${$.houseCost}€).`),F8()}function OF(J){let Q=_8();if(!D$(Q.id,J))return;let $=q8[J];d.props[J].houses--,Q.money+=Math.floor($.houseCost/2),U9(),F8()}function kF(J){let Q=_8();if(!E$(Q.id,J))return;d.props[J].mortgaged=!0,Q.money+=Math.floor(q8[J].price/2),U9(),F8()}function RF(J){let Q=_8(),$=d.props[J],K=Math.ceil(q8[J].price/2*1.1);if(!$||$.owner!==Q.id||!$.mortgaged||Q.money<K)return;Q.money-=K,$.mortgaged=!1,q$(),F8()}function DY(J){if(!d)return;let Q=q8[J],$=document.getElementById("tile-modal-content");if(Q.type==="property"||Q.type==="station"||Q.type==="utility"){let K=C6[Q.group],Z=d.props[Q.id],W=Z.owner!==null?d.players[Z.owner]:null,X=_8(),Y=W&&W.id===X.id&&!X.isBot,U="";if(Q.type==="property")U=`
        <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
          <div class="flex justify-between"><span>Base / Monopolio</span><b>${Q.rents[0]}€ / ${Q.rents[0]*2}€</b></div>
          <div class="flex justify-between"><span>1 / 2 / 3 / 4 Casas</span><b>${Q.rents[1]} / ${Q.rents[2]} / ${Q.rents[3]} / ${Q.rents[4]}€</b></div>
          <div class="flex justify-between"><span>\uD83C\uDFE8 Hotel</span><b>${Q.rents[5]}€</b></div>
          <div class="flex justify-between pt-1 border-t border-white/10"><span>Casa: ${Q.houseCost}€</span><b>Hipoteca: ${Q.price/2}€</b></div>
        </div>`;else if(Q.type==="station")U=`
        <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
          <div class="font-bold text-amber-300">\uD83E\uDEA9 Privé · La B3 · Club Kristal (3 Estaciones)</div>
          <div class="flex justify-between"><span>1 estación:</span><b>50€</b></div>
          <div class="flex justify-between"><span>2 estaciones:</span><b>100€</b></div>
          <div class="flex justify-between"><span>Las 3 estaciones:</span><b>200€</b></div>
        </div>`;else U=`
        <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
          <div class="flex justify-between"><span>1 servicio:</span><b>4 × tirada</b></div>
          <div class="flex justify-between"><span>Luz + Agua:</span><b>10 × tirada</b></div>
        </div>`;let H="";if(Y){let N=F$(X.id,Q.id),q=D$(X.id,Q.id),G=E$(X.id,Q.id),E=Math.ceil(Q.price/2*1.1),k=Z.mortgaged&&X.money>=E;H=`
        <div class="flex flex-wrap gap-2">
          ${Q.type==="property"?`
            <button onclick="window.app.buildHouse(${Q.id}); window.app.inspect(${Q.id});" ${N?"":"disabled"} class="flex-1 py-2 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs cursor-pointer ${N?"":"opacity-35"}">+ Casa (${Q.houseCost}€)</button>
            <button onclick="window.app.sellHouse(${Q.id}); window.app.inspect(${Q.id});" ${q?"":"disabled"} class="flex-1 py-2 rounded-lg bg-amber-500 text-slate-950 font-black text-xs cursor-pointer ${q?"":"opacity-35"}">- Casa</button>
          `:""}
          ${!Z.mortgaged?`
            <button onclick="window.app.mortgage(${Q.id}); window.app.inspect(${Q.id});" ${G?"":"disabled"} class="w-full py-2 rounded-lg border border-white/20 text-white font-bold text-xs cursor-pointer ${G?"":"opacity-35"}">\uD83C\uDFE6 Hipotecar (+${Q.price/2}€)</button>
          `:`
            <button onclick="window.app.unmortgage(${Q.id}); window.app.inspect(${Q.id});" ${k?"":"disabled"} class="w-full py-2 rounded-lg bg-sky-500 text-slate-950 font-black text-xs cursor-pointer ${k?"":"opacity-35"}">\uD83D\uDD13 Deshipotecar (-${E}€)</button>
          `}
        </div>`}$.innerHTML=`
      <div style="background:${K.bg};color:${K.text};" class="px-5 py-4 text-center">
        <div class="text-[11px] uppercase tracking-widest opacity-85 font-bold">${K.name} · ${Q.price}€</div>
        <div class="text-lg font-black">${Q.icon?Q.icon+" ":""}${Q.name}</div>
      </div>
      <div class="p-5 space-y-3 text-white">
        <div class="flex justify-between text-xs"><span class="text-slate-300">Propietario</span><b>${W?`${W.emoji} ${m0(W.name)}`:"Libre"}</b></div>
        ${U}
        ${H}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="w-full py-2 rounded-xl border border-white/20 text-xs font-bold cursor-pointer">Cerrar</button>
      </div>
    `}else{let K={go:"Plaza de la Constitución (Ayuntamiento). Cobra 200€ al pasar.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura (sal con dobles, 50€ o justificante).",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos.",gojail:"¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",chance:"Casilla de Suerte nazarena.",chest:"Casilla de Caja Nazarena.",tax:`Impuesto municipal: ${Q.amount}€.`,festivity:`¡Romería de Valme! Cobras +${Q.bonus}€ de celebración.`};$.innerHTML=`
      <div class="p-5 space-y-3 text-center text-white">
        <div class="text-4xl">${Q.icon||"\uD83D\uDCCD"}</div>
        <h3 class="text-lg font-black">${Q.name}</h3>
        <p class="text-xs text-slate-300 leading-relaxed">${K[Q.type]||""}</p>
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs cursor-pointer">Cerrar</button>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function VF(){if(!d)return;if(_8().isBot)return;EY(),document.getElementById("props-modal").classList.remove("hidden")}function EY(){let J=_8(),Q=e9(J.id),$=document.getElementById("props-modal-body");if(Q.length===0){$.innerHTML='<div class="text-center py-8 text-xs text-slate-300">Todavía no tienes propiedades. ¡Compra calles o estaciones (Privé, La B3, Club Kristal)!</div>';return}$.innerHTML=`
    <div class="flex justify-between text-xs text-white pb-2 border-b border-white/15">
      <span>${J.emoji} <b>${m0(J.name)}</b></span>
      <span class="font-black text-amber-300">Saldo: ${J.money}€</span>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      ${Q.map((K)=>{let Z=q8[K],W=d.props[K],X=C6[Z.group],Y=F$(J.id,K),U=D$(J.id,K),H=E$(J.id,K),N=Math.ceil(Z.price/2*1.1),q=W.mortgaged&&J.money>=N;return`
          <div class="rounded-xl border border-white/15 bg-black/35 overflow-hidden">
            <div style="background:${X.bg};color:${X.text};" class="px-3 py-2 flex justify-between text-xs font-black">
              <span>${Z.icon?Z.icon+" ":""}${Z.name}</span>
              <span>${W.houses===5?"\uD83C\uDFE8":W.houses>0?"\uD83C\uDFE0×"+W.houses:""}</span>
            </div>
            <div class="p-3 space-y-2 text-xs">
              <div class="flex flex-wrap gap-1.5">
                ${Z.type==="property"?`
                  <button onclick="window.app.buildHouse(${K}); window.app.renderProps();" ${Y?"":"disabled"} class="flex-1 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black cursor-pointer ${Y?"":"opacity-30"}">+Casa (${Z.houseCost}€)</button>
                  <button onclick="window.app.sellHouse(${K}); window.app.renderProps();" ${U?"":"disabled"} class="flex-1 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-black cursor-pointer ${U?"":"opacity-30"}">-Casa</button>
                `:""}
                ${!W.mortgaged?`
                  <button onclick="window.app.mortgage(${K}); window.app.renderProps();" ${H?"":"disabled"} class="w-full py-1.5 rounded-lg border border-white/20 text-white font-bold cursor-pointer ${H?"":"opacity-30"}">Hipotecar (+${Z.price/2}€)</button>
                `:`
                  <button onclick="window.app.unmortgage(${K}); window.app.renderProps();" ${q?"":"disabled"} class="w-full py-1.5 rounded-lg bg-sky-500 text-slate-950 font-black cursor-pointer ${q?"":"opacity-30"}">Deshipotecar (-${N}€)</button>
                `}
              </div>
            </div>
          </div>`}).join("")}
    </div>`}function XY(J){return e9(J).filter((Q)=>{let $=q8[Q];return $.type!=="property"||!u7($.group).some((K)=>d.props[K.id].houses>0)})}function MF(){if(!d)return;let J=_8();if(J.isBot||d.phase==="MOVING"||d.phase==="GAME_OVER")return;let Q=d.players.filter(($)=>!$.bankrupt&&$.id!==J.id);if(!Q.length)return;OY(Q[0].id),document.getElementById("trade-modal").classList.remove("hidden")}function OY(J){let Q=_8(),$=d.players.filter((X)=>!X.bankrupt&&X.id!==Q.id),K=d.players[J],Z=XY(Q.id),W=XY(K.id);document.getElementById("trade-modal-body").innerHTML=`
    <div class="flex items-center justify-between gap-2 text-xs text-white">
      <span class="font-bold">Negociar con:</span>
      <select onchange="window.app.renderTrade(Number(this.value))" class="px-3 py-1.5 rounded-lg bg-slate-800 border border-white/20 text-white font-bold">
        ${$.map((X)=>`<option value="${X.id}" ${X.id===K.id?"selected":""}>${X.emoji} ${m0(X.name)} (${X.money}€)</option>`).join("")}
      </select>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white">
      <div class="p-3 rounded-xl bg-black/35 border border-white/10 space-y-2">
        <div class="font-extrabold">Ofreces (${Q.emoji} ${m0(Q.name)})</div>
        <label class="flex justify-between items-center"><span>Dinero €</span><input id="t-off-m" type="number" min="0" max="${Q.money}" value="0" class="w-20 px-2 py-1 rounded bg-slate-800 border border-white/20 text-right font-bold" /></label>
        <div class="space-y-1 max-h-36 overflow-y-auto">${Z.length?Z.map((X)=>`<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="t-off-p" value="${X}" /><span class="w-2.5 h-2.5 rounded-sm" style="background:${C6[q8[X].group].bg}"></span><span>${q8[X].name}</span></label>`).join(""):'<span class="text-slate-400">Sin propiedades</span>'}</div>
      </div>
      <div class="p-3 rounded-xl bg-black/35 border border-white/10 space-y-2">
        <div class="font-extrabold">Pides (${K.emoji} ${m0(K.name)})</div>
        <label class="flex justify-between items-center"><span>Dinero €</span><input id="t-req-m" type="number" min="0" max="${K.money}" value="0" class="w-20 px-2 py-1 rounded bg-slate-800 border border-white/20 text-right font-bold" /></label>
        <div class="space-y-1 max-h-36 overflow-y-auto">${W.length?W.map((X)=>`<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="t-req-p" value="${X}" /><span class="w-2.5 h-2.5 rounded-sm" style="background:${C6[q8[X].group].bg}"></span><span>${q8[X].name}</span></label>`).join(""):'<span class="text-slate-400">Sin propiedades</span>'}</div>
      </div>
    </div>
    <div id="t-fb" class="text-xs font-bold text-center text-red-400 hidden"></div>
    <button onclick="window.app.execTrade(${K.id})" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs cursor-pointer">Proponer trato</button>
  `}function LF(J){let Q=_8(),$=d.players[J],K=Math.max(0,Math.min(Q.money,parseInt(document.getElementById("t-off-m").value,10)||0)),Z=Math.max(0,Math.min($.money,parseInt(document.getElementById("t-req-m").value,10)||0)),W=[...document.querySelectorAll(".t-off-p:checked")].map((U)=>Number(U.value)),X=[...document.querySelectorAll(".t-req-p:checked")].map((U)=>Number(U.value)),Y=document.getElementById("t-fb");if(!K&&!Z&&!W.length&&!X.length){Y.textContent="Selecciona dinero o alguna propiedad.",Y.classList.remove("hidden");return}if($.isBot){let U=(H)=>H.reduce((N,q)=>N+(d.props[q].mortgaged?q8[q].price*0.6:q8[q].price*1.15),0);if(K+U(W)<(Z+U(X))*0.95){Y.textContent=`${$.name} rechaza el trato: considera que pierde valor.`,Y.classList.remove("hidden");return}}Q.money=Q.money-K+Z,$.money=$.money+K-Z,W.forEach((U)=>d.props[U].owner=$.id),X.forEach((U)=>d.props[U].owner=Q.id),U9(),G8("\uD83E\uDD1D",`Trato cerrado entre <b>${m0(Q.name)}</b> y <b>${m0($.name)}</b>.`),document.getElementById("trade-modal").classList.add("hidden"),F8()}function cZ(){[2,3,4].forEach((Q)=>{let $=document.getElementById(`cnt-${Q}`);$.className=`px-3.5 py-1.5 rounded-lg text-xs font-black cursor-pointer border ${F6.count===Q?"bg-red-600 text-white border-red-500":"bg-white/5 text-slate-200 border-white/15"}`});let J=document.getElementById("setup-players");J.innerHTML="";for(let Q=0;Q<F6.count;Q++){let $=F6.players[Q],K=document.createElement("div");K.className="p-2.5 rounded-xl bg-black/35 border border-white/10 flex flex-wrap items-center gap-2",K.innerHTML=`
      <select onchange="window.app.setToken(${Q}, Number(this.value))" class="px-2 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold">
        ${I6.map((Z,W)=>`<option value="${W}" ${$.tokenIdx===W?"selected":""}>${Z.emoji} ${Z.label}</option>`).join("")}
      </select>
      <input type="text" value="${m0($.name)}" oninput="window.app.setName(${Q}, this.value)" class="flex-1 min-w-[100px] px-2.5 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold" />
      <select onchange="window.app.setBot(${Q}, this.value === 'bot')" class="px-2 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold">
        <option value="human" ${!$.isBot?"selected":""}>\uD83D\uDC64 Humano</option>
        <option value="bot" ${$.isBot?"selected":""}>\uD83E\uDD16 Bot IA</option>
      </select>
    `,J.appendChild(K)}}function zF(){let J=parseInt(document.getElementById("opt-start-money").value,10)||1500,Q=document.getElementById("opt-free-parking").checked;d=JF(F6.players.slice(0,F6.count),J,Q),G8("\uD83C\uDF89","¡Arranca <b>Monopoly Dos Hermanas 3D</b>! 3 estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden");let $=_8();if(Z9(`Turno de ${$.emoji} <b>${m0($.name)}</b> — Arrastra para rotar el tablero 3D`),F8(),M8.setCameraPreset("overview",0),$.isBot)setTimeout(()=>iZ(),800)}var BF={day:"☀️ Tarde",sunset:"\uD83C\uDF05 Atardecer",night:"\uD83C\uDF19 Noche",galaxy:"\uD83C\uDF0C Galaxia"};function AF(J){M8.setTheme(J);let Q=document.getElementById("theme-btn-label");if(Q)Q.textContent=BF[J]||"☀️ Fondo";["day","sunset","night","galaxy"].forEach((K)=>{let Z=K===J,W=document.getElementById(`th-${K}`);if(W)W.className=`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-white/15 cursor-pointer ${Z?"bg-amber-500 text-slate-950":"text-white"}`;let X=document.getElementById(`setup-th-${K}`);if(X)X.className=`py-1.5 px-2 rounded-lg text-xs font-bold border cursor-pointer ${Z?"border-amber-400 bg-amber-500 text-slate-950":"border-white/15 bg-white/5 text-white"}`});let $=document.getElementById("theme-popover");if($)$.classList.add("hidden")}function PF(){let J=document.getElementById("theme-popover");if(J)J.classList.toggle("hidden")}function CF(J){let Q=d?_8().pos:0;M8.setCameraPreset(J,Q),["auto","overview","street"].forEach(($)=>{let K=document.getElementById(`cam-${$}`);if(K)K.classList.toggle("bg-amber-500",$===J);if(K)K.classList.toggle("text-slate-950",$===J)})}function IF(){uZ=!uZ,document.getElementById("mobile-drawer").classList.toggle("hidden",!uZ)}window.app={roll:KF,endTurn:O$,payJailFine:UF,useJailCard:HF,retryPayDebt:XF,bankruptcy:YF,openProps:VF,renderProps:EY,openTrade:MF,renderTrade:OY,execTrade:LF,inspect:DY,buildHouse:EF,sellHouse:OF,mortgage:kF,unmortgage:RF,openSetup:()=>{cZ(),document.getElementById("setup-modal").classList.remove("hidden")},setCount:(J)=>{F6.count=J,cZ()},setToken:(J,Q)=>{F6.players[J].tokenIdx=Q},setName:(J,Q)=>{F6.players[J].name=Q},setBot:(J,Q)=>{F6.players[J].isBot=Q},startNewGame:zF,setTheme:AF,toggleThemeMenu:PF,setCam:CF,toggleDrawer:IF,toggleSound:()=>{N$=!N$,document.getElementById("btn-sound").textContent=N$?"\uD83D\uDD0A":"\uD83D\uDD07"}};M8=new mZ(document.getElementById("canvas-root"),(J)=>DY(J));cZ();
