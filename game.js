var qK="188",W9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},X9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},FK=0,hQ=1,DK=2;var L7=1,VJ=2,J7=3,Q7=0,r8=1,Y6=2,z9=0,z7=1,B9=2,xQ=3,gQ=4,EK=5;var $7=100,OK=101,RK=102,kK=103,MK=104,VK=200,LK=201,zK=202,BK=203,AK=204,CK=205,PK=206,IK=207,wK=208,_K=209,TK=210,SK=211,jK=212,fK=213,yK=214,vK=0,bK=1,hK=2,pQ=3,xK=4,gK=5,pK=6,mK=7,uK=0,dK=1,lK=2,_6=0,mQ=1,uQ=2,dQ=3,B7=4,lQ=5,cQ=6,nQ=7;var A9=301,U9=302,A7=303,C7=304,P7=1000,LJ=1001,cK=1002,Z6=1003,zJ=1004;var sQ=1005;var H6=1006,nK=1007;var Z7=1008;var z6=1009,sK=1010,iK=1011,I7=1012,iQ=1013,Y9=1014,T6=1015,S6=1016,oQ=1017,aQ=1018,C9=1020,oK=35902,aK=35899,rK=1021,tK=1022,i6=1023,P9=1026,o6=1027,eK=1028,rQ=1029,I9=1030,tQ=1031;var eQ=1033,BJ=33776,AJ=33777,CJ=33778,PJ=33779,J$=35840,Q$=35841,$$=35842,Z$=35843,K$=36196,W$=37492,X$=37496,U$=37488,Y$=37489,IJ=37490,H$=37491,G$=37808,N$=37809,q$=37810,F$=37811,D$=37812,E$=37813,O$=37814,R$=37815,k$=37816,M$=37817,V$=37818,L$=37819,z$=37820,B$=37821,A$=36492,C$=36494,P$=36495,I$=36283,w$=36284,wJ=36285,_$=36286;var T$=0,JW=1,w9="",_J="srgb",S$="srgb-linear",j$="linear",G8="srgb";var QW=512,$W=513,ZW=514,f$=515,KW=516,WW=517,y$=518,v$=519;var b$="300 es",h$=2000;function SX(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var jX={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")jX.Float16Array=Float16Array;function fX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function V7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function XW(){let J=V7("canvas");return J.style.display="block",J}var hZ={},t9=null;function x$(...J){let Q="THREE."+J.shift();if(t9)t9("log",Q,...J);else console.log(Q,...J)}function UW(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function v0(...J){J=UW(J);let Q="THREE."+J.shift();if(t9)t9("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function y0(...J){J=UW(J);let Q="THREE."+J.shift();if(t9)t9("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function w6(...J){let Q=J.join(" ");if(Q in hZ)return;hZ[Q]=!0,v0(...J)}function YW(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var HW={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class j6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var m8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xZ=1234567,k7=Math.PI/180,e9=180/Math.PI;function K7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(m8[J&255]+m8[J>>8&255]+m8[J>>16&255]+m8[J>>24&255]+"-"+m8[Q&255]+m8[Q>>8&255]+"-"+m8[Q>>16&15|64]+m8[Q>>24&255]+"-"+m8[$&63|128]+m8[$>>8&255]+"-"+m8[$>>16&255]+m8[$>>24&255]+m8[Z&255]+m8[Z>>8&255]+m8[Z>>16&255]+m8[Z>>24&255]).toLowerCase()}function c0(J,Q,$){return Math.max(Q,Math.min($,J))}function g$(J,Q){return(J%Q+Q)%Q}function yX(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function vX(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function M7(J,Q,$){return(1-$)*J+$*Q}function bX(J,Q,$,Z){return M7(J,Q,1-Math.exp(-$*Z))}function hX(J,Q=1){return Q-Math.abs(g$(J,Q*2)-Q)}function xX(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function gX(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function pX(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function mX(J,Q){return J+Math.random()*(Q-J)}function uX(J){return J*(0.5-Math.random())}function dX(J){if(J!==void 0)xZ=J;let Q=xZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function lX(J){return J*k7}function cX(J){return J*e9}function nX(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function sX(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function w7(J){return Math.pow(2,Math.floor(Math.log2(J)))}function iX(J,Q,$,Z,K){let{cos:W,sin:X}=Math,U=W($/2),Y=X($/2),H=W((Q+Z)/2),N=X((Q+Z)/2),F=W((Q-Z)/2),D=X((Q-Z)/2),O=W((Z-Q)/2),k=X((Z-Q)/2);switch(K){case"XYX":J.set(U*N,Y*F,Y*D,U*H);break;case"YZY":J.set(Y*D,U*N,Y*F,U*H);break;case"ZXZ":J.set(Y*F,Y*D,U*N,U*H);break;case"XZX":J.set(U*N,Y*k,Y*O,U*H);break;case"YXY":J.set(Y*O,U*N,Y*k,U*H);break;case"ZYZ":J.set(Y*k,Y*O,U*N,U*H);break;default:v0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function p$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function GW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=p$(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function NW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=p$(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var H9={DEG2RAD:k7,RAD2DEG:e9,generateUUID:K7,clamp:c0,euclideanModulo:g$,mapLinear:yX,inverseLerp:vX,lerp:M7,damp:bX,pingpong:hX,smoothstep:xX,smootherstep:gX,randInt:pX,randFloat:mX,randFloatSpread:uX,seededRandom:dX,degToRad:lX,radToDeg:cX,isPowerOfTwo:nX,ceilPowerOfTwo:sX,floorPowerOfTwo:w7,setQuaternionFromProperEuler:iX,normalize:NW,denormalize:GW};class w0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(c0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class G6{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,X){let U=$[Z+0],Y=$[Z+1],H=$[Z+2],N=$[Z+3],F=K[W+0],D=K[W+1],O=K[W+2],k=K[W+3];if(N!==k||U!==F||Y!==D||H!==O){let P=U*F+Y*D+H*O+N*k;if(P<0)F=-F,D=-D,O=-O,k=-k,P=-P;let E=1-X;if(P<0.9995){let G=Math.acos(P),L=Math.sin(G);E=Math.sin(E*G)/L,X=Math.sin(X*G)/L,U=U*E+F*X,Y=Y*E+D*X,H=H*E+O*X,N=N*E+k*X}else{U=U*E+F*X,Y=Y*E+D*X,H=H*E+O*X,N=N*E+k*X;let G=1/Math.sqrt(U*U+Y*Y+H*H+N*N);U*=G,Y*=G,H*=G,N*=G}}J[Q]=U,J[Q+1]=Y,J[Q+2]=H,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let X=$[Z],U=$[Z+1],Y=$[Z+2],H=$[Z+3],N=K[W],F=K[W+1],D=K[W+2],O=K[W+3];return J[Q]=X*O+H*N+U*D-Y*F,J[Q+1]=U*O+H*F+Y*N-X*D,J[Q+2]=Y*O+H*D+X*F-U*N,J[Q+3]=H*O-X*N-U*F-Y*D,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,X=Math.cos,U=Math.sin,Y=X($/2),H=X(Z/2),N=X(K/2),F=U($/2),D=U(Z/2),O=U(K/2);switch(W){case"XYZ":this._x=F*H*N+Y*D*O,this._y=Y*D*N-F*H*O,this._z=Y*H*O+F*D*N,this._w=Y*H*N-F*D*O;break;case"YXZ":this._x=F*H*N+Y*D*O,this._y=Y*D*N-F*H*O,this._z=Y*H*O-F*D*N,this._w=Y*H*N+F*D*O;break;case"ZXY":this._x=F*H*N-Y*D*O,this._y=Y*D*N+F*H*O,this._z=Y*H*O+F*D*N,this._w=Y*H*N-F*D*O;break;case"ZYX":this._x=F*H*N-Y*D*O,this._y=Y*D*N+F*H*O,this._z=Y*H*O-F*D*N,this._w=Y*H*N+F*D*O;break;case"YZX":this._x=F*H*N+Y*D*O,this._y=Y*D*N+F*H*O,this._z=Y*H*O-F*D*N,this._w=Y*H*N-F*D*O;break;case"XZY":this._x=F*H*N-Y*D*O,this._y=Y*D*N-F*H*O,this._z=Y*H*O+F*D*N,this._w=Y*H*N+F*D*O;break;default:v0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],X=Q[5],U=Q[9],Y=Q[2],H=Q[6],N=Q[10],F=$+X+N;if(F>0){let D=0.5/Math.sqrt(F+1);this._w=0.25/D,this._x=(H-U)*D,this._y=(K-Y)*D,this._z=(W-Z)*D}else if($>X&&$>N){let D=2*Math.sqrt(1+$-X-N);this._w=(H-U)/D,this._x=0.25*D,this._y=(Z+W)/D,this._z=(K+Y)/D}else if(X>N){let D=2*Math.sqrt(1+X-$-N);this._w=(K-Y)/D,this._x=(Z+W)/D,this._y=0.25*D,this._z=(U+H)/D}else{let D=2*Math.sqrt(1+N-$-X);this._w=(W-Z)/D,this._x=(K+Y)/D,this._y=(U+H)/D,this._z=0.25*D}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(c0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=Q._x,U=Q._y,Y=Q._z,H=Q._w;return this._x=$*H+W*X+Z*Y-K*U,this._y=Z*H+W*U+K*X-$*Y,this._z=K*H+W*Y+$*U-Z*X,this._w=W*H-$*X-Z*U-K*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=this.dot(J);if(X<0)$=-$,Z=-Z,K=-K,W=-W,X=-X;let U=1-Q;if(X<0.9995){let Y=Math.acos(X),H=Math.sin(Y);U=Math.sin(U*Y)/H,Q=Math.sin(Q*Y)/H,this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this._onChangeCallback()}else this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(gZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(gZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,X=J.z,U=J.w,Y=2*(W*Z-X*$),H=2*(X*Q-K*Z),N=2*(K*$-W*Q);return this.x=Q+U*Y+W*N-X*H,this.y=$+U*H+X*Y-K*N,this.z=Z+U*N+K*H-W*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this.z=c0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this.z=c0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,X=Q.y,U=Q.z;return this.x=Z*U-K*X,this.y=K*W-$*U,this.z=$*X-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return DQ.copy(this).projectOnVector(J),this.sub(DQ)}reflect(J){return this.sub(DQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(c0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var DQ=new S,gZ=new G6;class x0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,X,U,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,U,Y)}set(J,Q,$,Z,K,W,X,U,Y){let H=this.elements;return H[0]=J,H[1]=Z,H[2]=X,H[3]=Q,H[4]=K,H[5]=U,H[6]=$,H[7]=W,H[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[3],U=$[6],Y=$[1],H=$[4],N=$[7],F=$[2],D=$[5],O=$[8],k=Z[0],P=Z[3],E=Z[6],G=Z[1],L=Z[4],B=Z[7],z=Z[2],C=Z[5],A=Z[8];return K[0]=W*k+X*G+U*z,K[3]=W*P+X*L+U*C,K[6]=W*E+X*B+U*A,K[1]=Y*k+H*G+N*z,K[4]=Y*P+H*L+N*C,K[7]=Y*E+H*B+N*A,K[2]=F*k+D*G+O*z,K[5]=F*P+D*L+O*C,K[8]=F*E+D*B+O*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],U=J[6],Y=J[7],H=J[8];return Q*W*H-Q*X*Y-$*K*H+$*X*U+Z*K*Y-Z*W*U}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],U=J[6],Y=J[7],H=J[8],N=H*W-X*Y,F=X*U-H*K,D=Y*K-W*U,O=Q*N+$*F+Z*D;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let k=1/O;return J[0]=N*k,J[1]=(Z*Y-H*$)*k,J[2]=(X*$-Z*W)*k,J[3]=F*k,J[4]=(H*Q-Z*U)*k,J[5]=(Z*K-X*Q)*k,J[6]=D*k,J[7]=($*U-Y*Q)*k,J[8]=(W*Q-$*K)*k,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,X){let U=Math.cos(K),Y=Math.sin(K);return this.set($*U,$*Y,-$*(U*W+Y*X)+W+J,-Z*Y,Z*U,-Z*(-Y*W+U*X)+X+Q,0,0,1),this}scale(J,Q){return w6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(EQ.makeScale(J,Q)),this}rotate(J){return w6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(EQ.makeRotation(-J)),this}translate(J,Q){return w6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(EQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var EQ=new x0,pZ=new x0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),mZ=new x0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function oX(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,X){if(this.enabled===!1||W===X||!W||!X)return K;if(this.spaces[W].transfer==="srgb")K.r=n6(K.r),K.g=n6(K.g),K.b=n6(K.b);if(this.spaces[W].primaries!==this.spaces[X].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")K.r=r9(K.r),K.g=r9(K.g),K.b=r9(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,X){return K.copy(this.spaces[X].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:pZ,fromXYZ:mZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:pZ,fromXYZ:mZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var a0=oX();function n6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function r9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var x9;class m${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(x9===void 0)x9=V7("canvas");x9.width=J.width,x9.height=J.height;let Z=x9.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=x9}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=V7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=n6(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(n6(Q[$]/255)*255);else Q[$]=n6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return v0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var aX=0;class _7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:aX++}),this.uuid=K7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,X=Z.length;W<X;W++)if(Z[W].isDataTexture)K.push(OQ(Z[W].image));else K.push(OQ(Z[W]))}else K=OQ(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function OQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return m$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return v0("Texture: Unable to serialize Texture."),{}}var rX=0,RQ=new S;class v8 extends j6{constructor(J=v8.DEFAULT_IMAGE,Q=v8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,X=1023,U=1009,Y=v8.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:rX++}),this.uuid=K7(),this.name="",this.source=new _7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=Y,this.format=X,this.internalFormat=null,this.type=U,this.offset=new w0(0,0),this.repeat=new w0(1,1),this.center=new w0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new x0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(RQ).x}get height(){return this.source.getSize(RQ).y}get depth(){return this.source.getSize(RQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){v0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){v0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}v8.DEFAULT_IMAGE=null;v8.DEFAULT_MAPPING=300;v8.DEFAULT_ANISOTROPY=1;class R8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=c0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,X=0.1,U=J.elements,Y=U[0],H=U[4],N=U[8],F=U[1],D=U[5],O=U[9],k=U[2],P=U[6],E=U[10];if(Math.abs(H-F)<0.01&&Math.abs(N-k)<0.01&&Math.abs(O-P)<0.01){if(Math.abs(H+F)<0.1&&Math.abs(N+k)<0.1&&Math.abs(O+P)<0.1&&Math.abs(Y+D+E-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let L=(Y+1)/2,B=(D+1)/2,z=(E+1)/2,C=(H+F)/4,A=(N+k)/4,q=(O+P)/4;if(L>B&&L>z)if(L<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(L),Z=C/$,K=A/$;else if(B>z)if(B<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(B),$=C/Z,K=q/Z;else if(z<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(z),$=A/K,Z=q/K;return this.set($,Z,K,Q),this}let G=Math.sqrt((P-O)*(P-O)+(N-k)*(N-k)+(F-H)*(F-H));if(Math.abs(G)<0.001)G=1;return this.x=(P-O)/G,this.y=(N-k)/G,this.z=(F-H)/G,this.w=Math.acos((Y+D+E-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this.z=c0(this.z,J.z,Q.z),this.w=c0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this.z=c0(this.z,J,Q),this.w=c0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class u$ extends j6{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new R8(0,0,J,Q),this.scissorTest=!1,this.viewport=new R8(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new v8({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,W=this.textures.length;K<W;K++){let X=this.textures[K],U=X.images?X.images[0]:X.image;if(U.width=J,U.height=Q,U.depth=$,X.isData3DTexture!==!0)X.isArrayTexture=U.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new _7(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class N6 extends u${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class TJ extends v8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class d$ extends v8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class O8{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,X,U,Y,H,N,F,D,O,k,P){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,U,Y,H,N,F,D,O,k,P)}set(J,Q,$,Z,K,W,X,U,Y,H,N,F,D,O,k,P){let E=this.elements;return E[0]=J,E[4]=Q,E[8]=$,E[12]=Z,E[1]=K,E[5]=W,E[9]=X,E[13]=U,E[2]=Y,E[6]=H,E[10]=N,E[14]=F,E[3]=D,E[7]=O,E[11]=k,E[15]=P,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new O8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/g9.setFromMatrixColumn(J,0).length(),K=1/g9.setFromMatrixColumn(J,1).length(),W=1/g9.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),X=Math.sin($),U=Math.cos(Z),Y=Math.sin(Z),H=Math.cos(K),N=Math.sin(K);if(J.order==="XYZ"){let F=W*H,D=W*N,O=X*H,k=X*N;Q[0]=U*H,Q[4]=-U*N,Q[8]=Y,Q[1]=D+O*Y,Q[5]=F-k*Y,Q[9]=-X*U,Q[2]=k-F*Y,Q[6]=O+D*Y,Q[10]=W*U}else if(J.order==="YXZ"){let F=U*H,D=U*N,O=Y*H,k=Y*N;Q[0]=F+k*X,Q[4]=O*X-D,Q[8]=W*Y,Q[1]=W*N,Q[5]=W*H,Q[9]=-X,Q[2]=D*X-O,Q[6]=k+F*X,Q[10]=W*U}else if(J.order==="ZXY"){let F=U*H,D=U*N,O=Y*H,k=Y*N;Q[0]=F-k*X,Q[4]=-W*N,Q[8]=O+D*X,Q[1]=D+O*X,Q[5]=W*H,Q[9]=k-F*X,Q[2]=-W*Y,Q[6]=X,Q[10]=W*U}else if(J.order==="ZYX"){let F=W*H,D=W*N,O=X*H,k=X*N;Q[0]=U*H,Q[4]=O*Y-D,Q[8]=F*Y+k,Q[1]=U*N,Q[5]=k*Y+F,Q[9]=D*Y-O,Q[2]=-Y,Q[6]=X*U,Q[10]=W*U}else if(J.order==="YZX"){let F=W*U,D=W*Y,O=X*U,k=X*Y;Q[0]=U*H,Q[4]=k-F*N,Q[8]=O*N+D,Q[1]=N,Q[5]=W*H,Q[9]=-X*H,Q[2]=-Y*H,Q[6]=D*N+O,Q[10]=F-k*N}else if(J.order==="XZY"){let F=W*U,D=W*Y,O=X*U,k=X*Y;Q[0]=U*H,Q[4]=-N,Q[8]=Y*H,Q[1]=F*N+k,Q[5]=W*H,Q[9]=D*N-O,Q[2]=O*N-D,Q[6]=X*H,Q[10]=k*N+F}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(tX,J,eX)}lookAt(J,Q,$){let Z=this.elements;if(Q6.subVectors(J,Q),Q6.lengthSq()===0)Q6.z=1;if(Q6.normalize(),Q9.crossVectors($,Q6),Q9.lengthSq()===0){if(Math.abs($.z)===1)Q6.x+=0.0001;else Q6.z+=0.0001;Q6.normalize(),Q9.crossVectors($,Q6)}return Q9.normalize(),o7.crossVectors(Q6,Q9),Z[0]=Q9.x,Z[4]=o7.x,Z[8]=Q6.x,Z[1]=Q9.y,Z[5]=o7.y,Z[9]=Q6.y,Z[2]=Q9.z,Z[6]=o7.z,Z[10]=Q6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[4],U=$[8],Y=$[12],H=$[1],N=$[5],F=$[9],D=$[13],O=$[2],k=$[6],P=$[10],E=$[14],G=$[3],L=$[7],B=$[11],z=$[15],C=Z[0],A=Z[4],q=Z[8],V=Z[12],w=Z[1],y=Z[5],T=Z[9],u=Z[13],v=Z[2],b=Z[6],s=Z[10],e=Z[14],g=Z[3],Q0=Z[7],n=Z[11],t=Z[15];return K[0]=W*C+X*w+U*v+Y*g,K[4]=W*A+X*y+U*b+Y*Q0,K[8]=W*q+X*T+U*s+Y*n,K[12]=W*V+X*u+U*e+Y*t,K[1]=H*C+N*w+F*v+D*g,K[5]=H*A+N*y+F*b+D*Q0,K[9]=H*q+N*T+F*s+D*n,K[13]=H*V+N*u+F*e+D*t,K[2]=O*C+k*w+P*v+E*g,K[6]=O*A+k*y+P*b+E*Q0,K[10]=O*q+k*T+P*s+E*n,K[14]=O*V+k*u+P*e+E*t,K[3]=G*C+L*w+B*v+z*g,K[7]=G*A+L*y+B*b+z*Q0,K[11]=G*q+L*T+B*s+z*n,K[15]=G*V+L*u+B*e+z*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],X=J[5],U=J[9],Y=J[13],H=J[2],N=J[6],F=J[10],D=J[14],O=J[3],k=J[7],P=J[11],E=J[15],G=U*D-Y*F,L=X*D-Y*N,B=X*F-U*N,z=W*D-Y*H,C=W*F-U*H,A=W*N-X*H;return Q*(k*G-P*L+E*B)-$*(O*G-P*z+E*C)+Z*(O*L-k*z+E*A)-K*(O*B-k*C+P*A)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],X=J[9],U=J[2],Y=J[6],H=J[10];return Q*(W*H-X*Y)-$*(K*H-X*U)+Z*(K*Y-W*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],U=J[6],Y=J[7],H=J[8],N=J[9],F=J[10],D=J[11],O=J[12],k=J[13],P=J[14],E=J[15],G=Q*X-$*W,L=Q*U-Z*W,B=Q*Y-K*W,z=$*U-Z*X,C=$*Y-K*X,A=Z*Y-K*U,q=H*k-N*O,V=H*P-F*O,w=H*E-D*O,y=N*P-F*k,T=N*E-D*k,u=F*E-D*P,v=G*u-L*T+B*y+z*w-C*V+A*q;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/v;return J[0]=(X*u-U*T+Y*y)*b,J[1]=(Z*T-$*u-K*y)*b,J[2]=(k*A-P*C+E*z)*b,J[3]=(F*C-N*A-D*z)*b,J[4]=(U*w-W*u-Y*V)*b,J[5]=(Q*u-Z*w+K*V)*b,J[6]=(P*B-O*A-E*L)*b,J[7]=(H*A-F*B+D*L)*b,J[8]=(W*T-X*w+Y*q)*b,J[9]=($*w-Q*T-K*q)*b,J[10]=(O*C-k*B+E*G)*b,J[11]=(N*B-H*C-D*G)*b,J[12]=(X*V-W*y-U*q)*b,J[13]=(Q*y-$*V+Z*q)*b,J[14]=(k*L-O*z-P*G)*b,J[15]=(H*z-N*L+F*G)*b,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,X=J.y,U=J.z,Y=K*W,H=K*X;return this.set(Y*W+$,Y*X-Z*U,Y*U+Z*X,0,Y*X+Z*U,H*X+$,H*U-Z*W,0,Y*U-Z*X,H*U+Z*W,K*U*U+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,X=Q._z,U=Q._w,Y=K+K,H=W+W,N=X+X,F=K*Y,D=K*H,O=K*N,k=W*H,P=W*N,E=X*N,G=U*Y,L=U*H,B=U*N,z=$.x,C=$.y,A=$.z;return Z[0]=(1-(k+E))*z,Z[1]=(D+B)*z,Z[2]=(O-L)*z,Z[3]=0,Z[4]=(D-B)*C,Z[5]=(1-(F+E))*C,Z[6]=(P+G)*C,Z[7]=0,Z[8]=(O+L)*A,Z[9]=(P-G)*A,Z[10]=(1-(F+k))*A,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=g9.set(Z[0],Z[1],Z[2]).length(),X=g9.set(Z[4],Z[5],Z[6]).length(),U=g9.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;k6.copy(this);let Y=1/W,H=1/X,N=1/U;return k6.elements[0]*=Y,k6.elements[1]*=Y,k6.elements[2]*=Y,k6.elements[4]*=H,k6.elements[5]*=H,k6.elements[6]*=H,k6.elements[8]*=N,k6.elements[9]*=N,k6.elements[10]*=N,Q.setFromRotationMatrix(k6),$.x=W,$.y=X,$.z=U,this}makePerspective(J,Q,$,Z,K,W,X=2000,U=!1){let Y=this.elements,H=2*K/(Q-J),N=2*K/($-Z),F=(Q+J)/(Q-J),D=($+Z)/($-Z),O,k;if(U)O=K/(W-K),k=W*K/(W-K);else if(X===2000)O=-(W+K)/(W-K),k=-2*W*K/(W-K);else if(X===2001)O=-W/(W-K),k=-W*K/(W-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return Y[0]=H,Y[4]=0,Y[8]=F,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=D,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=O,Y[14]=k,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,X=2000,U=!1){let Y=this.elements,H=2/(Q-J),N=2/($-Z),F=-(Q+J)/(Q-J),D=-($+Z)/($-Z),O,k;if(U)O=1/(W-K),k=W/(W-K);else if(X===2000)O=-2/(W-K),k=-(W+K)/(W-K);else if(X===2001)O=-1/(W-K),k=-K/(W-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return Y[0]=H,Y[4]=0,Y[8]=0,Y[12]=F,Y[1]=0,Y[5]=N,Y[9]=0,Y[13]=D,Y[2]=0,Y[6]=0,Y[10]=O,Y[14]=k,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var g9=new S,k6=new O8,tX=new S(0,0,0),eX=new S(1,1,1),Q9=new S,o7=new S,Q6=new S,uZ=new O8,dZ=new G6;class b8{constructor(J=0,Q=0,$=0,Z=b8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],X=Z[8],U=Z[1],Y=Z[5],H=Z[9],N=Z[2],F=Z[6],D=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(c0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-H,D),this._z=Math.atan2(-W,K);else this._x=Math.atan2(F,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-c0(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(X,D),this._z=Math.atan2(U,Y);else this._y=Math.atan2(-N,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(c0(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-N,D),this._z=Math.atan2(-W,Y);else this._y=0,this._z=Math.atan2(U,K);break;case"ZYX":if(this._y=Math.asin(-c0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(F,D),this._z=Math.atan2(U,K);else this._x=0,this._z=Math.atan2(-W,Y);break;case"YZX":if(this._z=Math.asin(c0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-H,Y),this._y=Math.atan2(-N,K);else this._x=0,this._y=Math.atan2(X,D);break;case"XZY":if(this._z=Math.asin(-c0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(F,Y),this._y=Math.atan2(X,K);else this._x=Math.atan2(-H,D),this._y=0;break;default:v0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return uZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(uZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return dZ.setFromEuler(this),this.setFromQuaternion(dZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}b8.DEFAULT_ORDER="XYZ";class T7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var J5=0,lZ=new S,p9=new G6,p6=new O8,a7=new S,D7=new S,Q5=new S,$5=new G6,cZ=new S(1,0,0),nZ=new S(0,1,0),sZ=new S(0,0,1),iZ={type:"added"},Z5={type:"removed"},m9={type:"childadded",child:null},kQ={type:"childremoved",child:null},MQ=!0,VQ=!0;class a8 extends j6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:J5++}),this.uuid=K7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a8.DEFAULT_UP.clone();let J=new S,Q=new b8,$=new G6,Z=new S(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new O8},normalMatrix:{value:new x0}}),this.matrix=new O8,this.matrixWorld=new O8,this.matrixAutoUpdate=MQ,this.matrixWorldAutoUpdate=VQ,this.matrixWorldNeedsUpdate=!1,this.layers=new T7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return p9.setFromAxisAngle(J,Q),this.quaternion.multiply(p9),this}rotateOnWorldAxis(J,Q){return p9.setFromAxisAngle(J,Q),this.quaternion.premultiply(p9),this}rotateX(J){return this.rotateOnAxis(cZ,J)}rotateY(J){return this.rotateOnAxis(nZ,J)}rotateZ(J){return this.rotateOnAxis(sZ,J)}translateOnAxis(J,Q){return lZ.copy(J).applyQuaternion(this.quaternion),this.position.add(lZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(cZ,J)}translateY(J){return this.translateOnAxis(nZ,J)}translateZ(J){return this.translateOnAxis(sZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(p6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)a7.copy(J);else a7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),D7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)p6.lookAt(D7,a7,this.up);else p6.lookAt(a7,D7,this.up);if(this.quaternion.setFromRotationMatrix(p6),Z)p6.extractRotation(Z.matrixWorld),p9.setFromRotationMatrix(p6),this.quaternion.premultiply(p9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return y0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(iZ),m9.child=J,this.dispatchEvent(m9),m9.child=null;else y0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(Z5),kQ.child=J,this.dispatchEvent(kQ),kQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),p6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),p6.multiply(J.parent.matrixWorld);return J.applyMatrix4(p6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(iZ),m9.child=J,this.dispatchEvent(m9),m9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(D7,J,Q5),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(D7,$5,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,X=K.length;W<X;W++)K[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((X)=>({...X})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(X,U){if(X[U.uuid]===void 0)X[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let U=X.shapes;if(Array.isArray(U))for(let Y=0,H=U.length;Y<H;Y++){let N=U[Y];K(J.shapes,N)}else K(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let U=0,Y=this.material.length;U<Y;U++)X.push(K(J.materials,this.material[U]));Z.material=X}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let X=0;X<this.children.length;X++)Z.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let X=0;X<this.animations.length;X++){let U=this.animations[X];Z.animations.push(K(J.animations,U))}}if(Q){let X=W(J.geometries),U=W(J.materials),Y=W(J.textures),H=W(J.images),N=W(J.shapes),F=W(J.skeletons),D=W(J.animations),O=W(J.nodes);if(X.length>0)$.geometries=X;if(U.length>0)$.materials=U;if(Y.length>0)$.textures=Y;if(H.length>0)$.images=H;if(N.length>0)$.shapes=N;if(F.length>0)$.skeletons=F;if(D.length>0)$.animations=D;if(O.length>0)$.nodes=O}return $.object=Z,$;function W(X){let U=[];for(let Y in X){let H=X[Y];delete H.metadata,U.push(H)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return w6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),MQ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){w6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),MQ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return w6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),VQ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){w6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),VQ=J}}a8.DEFAULT_UP=new S(0,1,0);class i0 extends a8{constructor(){super();this.isGroup=!0,this.type="Group"}}var K5={type:"move"};class S7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new i0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new i0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new i0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,X=this._targetRay,U=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){W=!0;for(let k of J.hand.values()){let P=Q.getJointPose(k,$),E=this._getHandJoint(Y,k);if(P!==null)E.matrix.fromArray(P.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=P.radius;E.visible=P!==null}let H=Y.joints["index-finger-tip"],N=Y.joints["thumb-tip"],F=H.position.distanceTo(N.position),D=0.02,O=0.005;if(Y.inputState.pinching&&F>D+O)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&F<=D-O)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,K.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(K.linearVelocity);else U.hasLinearVelocity=!1;if(K.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(K.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(K5)}}}if(X!==null)X.visible=Z!==null;if(U!==null)U.visible=K!==null;if(Y!==null)Y.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new i0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var qW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},M6={h:0,s:0,l:0},O9={h:0,s:0,l:0};function LQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class u0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,a0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=a0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,a0.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=a0.workingColorSpace){if(J=g$(J,1),Q=c0(Q,0,1),$=c0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=LQ(W,K,J+0.3333333333333333),this.g=LQ(W,K,J),this.b=LQ(W,K,J-0.3333333333333333)}return a0.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)v0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],X=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:v0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else v0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=qW[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else v0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=n6(J.r),this.g=n6(J.g),this.b=n6(J.b),this}copyLinearToSRGB(J){return this.r=r9(J.r),this.g=r9(J.g),this.b=r9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return a0.workingToColorSpace(u8.copy(this),J),Math.round(c0(u8.r*255,0,255))*65536+Math.round(c0(u8.g*255,0,255))*256+Math.round(c0(u8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=a0.workingColorSpace){a0.workingToColorSpace(u8.copy(this),Q);let{r:$,g:Z,b:K}=u8,W=Math.max($,Z,K),X=Math.min($,Z,K),U,Y,H=(X+W)/2;if(X===W)U=0,Y=0;else{let N=W-X;switch(Y=H<=0.5?N/(W+X):N/(2-W-X),W){case $:U=(Z-K)/N+(Z<K?6:0);break;case Z:U=(K-$)/N+2;break;case K:U=($-Z)/N+4;break}U/=6}return J.h=U,J.s=Y,J.l=H,J}getRGB(J,Q=a0.workingColorSpace){return a0.workingToColorSpace(u8.copy(this),Q),J.r=u8.r,J.g=u8.g,J.b=u8.b,J}getStyle(J="srgb"){a0.workingToColorSpace(u8.copy(this),J);let{r:Q,g:$,b:Z}=u8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(M6),this.setHSL(M6.h+J,M6.s+Q,M6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(M6),J.getHSL(O9),M6.s===0)M6.h=O9.h;if(O9.s===0)O9.h=M6.h;let $=M7(M6.h,O9.h,Q),Z=M7(M6.s,O9.s,Q),K=M7(M6.l,O9.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var u8=new u0;u0.NAMES=qW;class _9{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new u0(J),this.density=Q}clone(){return new _9(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class SJ extends a8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new b8,this.environmentIntensity=1,this.environmentRotation=new b8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var V6=new S,m6=new S,zQ=new S,u6=new S,u9=new S,d9=new S,oZ=new S,BQ=new S,AQ=new S,CQ=new S,PQ=new R8,IQ=new R8,wQ=new R8;class c6{constructor(J=new S,Q=new S,$=new S){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),V6.subVectors(J,Q),Z.cross(V6);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){V6.subVectors(Z,Q),m6.subVectors($,Q),zQ.subVectors(J,Q);let W=V6.dot(V6),X=V6.dot(m6),U=V6.dot(zQ),Y=m6.dot(m6),H=m6.dot(zQ),N=W*Y-X*X;if(N===0)return K.set(0,0,0),null;let F=1/N,D=(Y*U-X*H)*F,O=(W*H-X*U)*F;return K.set(1-D-O,O,D)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,u6)===null)return!1;return u6.x>=0&&u6.y>=0&&u6.x+u6.y<=1}static getInterpolation(J,Q,$,Z,K,W,X,U){if(this.getBarycoord(J,Q,$,Z,u6)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(K,u6.x),U.addScaledVector(W,u6.y),U.addScaledVector(X,u6.z),U}static getInterpolatedAttribute(J,Q,$,Z,K,W){return PQ.setScalar(0),IQ.setScalar(0),wQ.setScalar(0),PQ.fromBufferAttribute(J,Q),IQ.fromBufferAttribute(J,$),wQ.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(PQ,K.x),W.addScaledVector(IQ,K.y),W.addScaledVector(wQ,K.z),W}static isFrontFacing(J,Q,$,Z){return V6.subVectors($,Q),m6.subVectors(J,Q),V6.cross(m6).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return V6.subVectors(this.c,this.b),m6.subVectors(this.a,this.b),V6.cross(m6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return c6.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return c6.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return c6.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return c6.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return c6.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,X;u9.subVectors(Z,$),d9.subVectors(K,$),BQ.subVectors(J,$);let U=u9.dot(BQ),Y=d9.dot(BQ);if(U<=0&&Y<=0)return Q.copy($);AQ.subVectors(J,Z);let H=u9.dot(AQ),N=d9.dot(AQ);if(H>=0&&N<=H)return Q.copy(Z);let F=U*N-H*Y;if(F<=0&&U>=0&&H<=0&&U-H>0)return W=U/(U-H),Q.copy($).addScaledVector(u9,W);CQ.subVectors(J,K);let D=u9.dot(CQ),O=d9.dot(CQ);if(O>=0&&D<=O)return Q.copy(K);let k=D*Y-U*O;if(k<=0&&Y>=0&&O<=0)return X=Y/(Y-O),Q.copy($).addScaledVector(d9,X);let P=H*O-D*N;if(P<=0&&N-H>=0&&D-O>=0)return oZ.subVectors(K,Z),X=(N-H)/(N-H+(D-O)),Q.copy(Z).addScaledVector(oZ,X);let E=1/(P+k+F);return W=k*E,X=F*E,Q.copy($).addScaledVector(u9,W).addScaledVector(d9,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class T9{constructor(J=new S(1/0,1/0,1/0),Q=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(L6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(L6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=L6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,X=K.count;W<X;W++){if(J.isMesh===!0)J.getVertexPosition(W,L6);else L6.fromBufferAttribute(K,W);L6.applyMatrix4(J.matrixWorld),this.expandByPoint(L6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();r7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();r7.copy($.boundingBox)}r7.applyMatrix4(J.matrixWorld),this.union(r7)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,L6),L6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(E7),t7.subVectors(this.max,E7),l9.subVectors(J.a,E7),c9.subVectors(J.b,E7),n9.subVectors(J.c,E7),!_Q(W5,l9,c9,n9,t7))return!1;$9.subVectors(c9,l9),Z9.subVectors(n9,c9),R9.subVectors(l9,n9);let Q=[0,-$9.z,$9.y,0,-Z9.z,Z9.y,0,-R9.z,R9.y,$9.z,0,-$9.x,Z9.z,0,-Z9.x,R9.z,0,-R9.x,-$9.y,$9.x,0,-Z9.y,Z9.x,0,-R9.y,R9.x,0];if(!_Q(Q,l9,c9,n9,t7))return!1;return e7.crossVectors($9,Z9),Q=[e7.x,e7.y,e7.z],_Q(Q,l9,c9,n9,t7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,L6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(L6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return d6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),d6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),d6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),d6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),d6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),d6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),d6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),d6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(d6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var d6=[new S,new S,new S,new S,new S,new S,new S,new S],L6=new S,r7=new T9,l9=new S,c9=new S,n9=new S,$9=new S,Z9=new S,R9=new S,E7=new S,t7=new S,e7=new S,k9=new S,W5=[1,0,0,0,1,0,0,0,1];function _Q(J,Q,$,Z,K){for(let W=0,X=J.length-3;W<=X;W+=3){k9.fromArray(J,W);let U=K.x*Math.abs(k9.x)+K.y*Math.abs(k9.y)+K.z*Math.abs(k9.z),Y=Q.dot(k9),H=$.dot(k9),N=Z.dot(k9);if(Math.max(-Math.max(Y,H,N),Math.min(Y,H,N))>U)return!1}return!0}var C8=new S,JJ=new w0,X5=0;class s6 extends j6{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X5++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?p$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)JJ.fromBufferAttribute(this,Q),JJ.applyMatrix3(J),this.setXY(Q,JJ.x,JJ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)C8.fromBufferAttribute(this,Q),C8.applyMatrix3(J),this.setXYZ(Q,C8.x,C8.y,C8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)C8.fromBufferAttribute(this,Q),C8.applyMatrix4(J),this.setXYZ(Q,C8.x,C8.y,C8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)C8.fromBufferAttribute(this,Q),C8.applyNormalMatrix(J),this.setXYZ(Q,C8.x,C8.y,C8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)C8.fromBufferAttribute(this,Q),C8.transformDirection(J),this.setXYZ(Q,C8.x,C8.y,C8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):GW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):NW(J,this.array)}}class jJ extends s6{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class fJ extends s6{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class U8 extends s6{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var U5=new T9,O7=new S,TQ=new S;class j7{constructor(J=new S,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else U5.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;O7.subVectors(J,this.center);let Q=O7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(O7,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else TQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(O7.copy(J.center).add(TQ)),this.expandByPoint(O7.copy(J.center).sub(TQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var Y5=0,X6=new O8,SQ=new a8,s9=new S,$6=new T9,R7=new T9,P6=new S,QJ=new S,$J=new S;class t8 extends j6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y5++}),this.uuid=K7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((SX(J))?fJ:jJ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new x0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return X6.makeRotationFromQuaternion(J),this.applyMatrix4(X6),this}rotateX(J){return X6.makeRotationX(J),this.applyMatrix4(X6),this}rotateY(J){return X6.makeRotationY(J),this.applyMatrix4(X6),this}rotateZ(J){return X6.makeRotationZ(J),this.applyMatrix4(X6),this}translate(J,Q,$){return X6.makeTranslation(J,Q,$),this.applyMatrix4(X6),this}scale(J,Q,$){return X6.makeScale(J,Q,$),this.applyMatrix4(X6),this}lookAt(J){return SQ.lookAt(J),SQ.updateMatrix(),this.applyMatrix4(SQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(s9).negate(),this.translate(s9.x,s9.y,s9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new U8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)v0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new T9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){y0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if($6.setFromBufferAttribute(K),this.morphTargetsRelative)QJ.addVectors(this.boundingBox.min,$6.min),$J.addVectors(this.boundingBox.max,$6.max),this.boundingBox.expandByPoint(QJ),this.boundingBox.expandByPoint($J);else this.boundingBox.expandByPoint($6.min),this.boundingBox.expandByPoint($6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))y0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new j7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){y0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(J){let $=this.boundingSphere.center;if($6.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K];if(R7.setFromBufferAttribute(X),this.morphTargetsRelative)QJ.addVectors($6.min,R7.min),$J.addVectors($6.max,R7.max),$6.expandByPoint(QJ),$6.expandByPoint($J);else $6.expandByPoint(R7.min),$6.expandByPoint(R7.max)}$6.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)P6.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(P6));if(Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K],U=this.morphTargetsRelative;for(let Y=0,H=X.count;Y<H;Y++){if(P6.fromBufferAttribute(X,Y),U)s9.fromBufferAttribute(J,Y),P6.add(s9);Z=Math.max(Z,$.distanceToSquared(P6))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))y0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){y0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new s6(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let X=[],U=[],Y=new Uint8Array($.count);for(let V=0;V<$.count;V++)X[V]=new S,U[V]=new S;let H=new S,N=new S,F=new S,D=new w0,O=new w0,k=new w0,P=new S,E=new S;function G(V,w,y){Y[V]=Y[w]=Y[y]=1,H.fromBufferAttribute($,V),N.fromBufferAttribute($,w),F.fromBufferAttribute($,y),D.fromBufferAttribute(K,V),O.fromBufferAttribute(K,w),k.fromBufferAttribute(K,y),N.sub(H),F.sub(H),O.sub(D),k.sub(D);let T=1/(O.x*k.y-k.x*O.y);if(!isFinite(T))return;P.copy(N).multiplyScalar(k.y).addScaledVector(F,-O.y).multiplyScalar(T),E.copy(F).multiplyScalar(O.x).addScaledVector(N,-k.x).multiplyScalar(T),X[V].add(P),X[w].add(P),X[y].add(P),U[V].add(E),U[w].add(E),U[y].add(E)}let L=this.groups;if(L.length===0)L=[{start:0,count:J.count}];for(let V=0,w=L.length;V<w;++V){let y=L[V],T=y.start,u=y.count;for(let v=T,b=Math.min(J.count,T+u);v<b;v+=3)G(J.getX(v+0),J.getX(v+1),J.getX(v+2))}let B=new S,z=new S,C=new S,A=new S;function q(V){C.fromBufferAttribute(Z,V),A.copy(C);let w=X[V];if(B.copy(w),B.sub(C.multiplyScalar(C.dot(w))).normalize(),B.lengthSq()===0){if(Math.abs(A.x)<0.9)B.set(1,0,0);else B.set(0,1,0);B.crossVectors(A,B).normalize()}z.crossVectors(A,w);let T=z.dot(U[V])<0?-1:1;W.setXYZW(V,B.x,B.y,B.z,T)}for(let V=0,w=$.count;V<w;++V)if(Y[V])q(V);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new s6(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let F=0,D=$.count;F<D;F++)$.setXYZ(F,0,0,0);let Z=new S,K=new S,W=new S,X=new S,U=new S,Y=new S,H=new S,N=new S;if(J)for(let F=0,D=J.count;F<D;F+=3){let O=J.getX(F+0),k=J.getX(F+1),P=J.getX(F+2);Z.fromBufferAttribute(Q,O),K.fromBufferAttribute(Q,k),W.fromBufferAttribute(Q,P),H.subVectors(W,K),N.subVectors(Z,K),H.cross(N),X.fromBufferAttribute($,O),U.fromBufferAttribute($,k),Y.fromBufferAttribute($,P),X.add(H),U.add(H),Y.add(H),$.setXYZ(O,X.x,X.y,X.z),$.setXYZ(k,U.x,U.y,U.z),$.setXYZ(P,Y.x,Y.y,Y.z)}else for(let F=0,D=Q.count;F<D;F+=3)Z.fromBufferAttribute(Q,F+0),K.fromBufferAttribute(Q,F+1),W.fromBufferAttribute(Q,F+2),H.subVectors(W,K),N.subVectors(Z,K),H.cross(N),$.setXYZ(F+0,H.x,H.y,H.z),$.setXYZ(F+1,H.x,H.y,H.z),$.setXYZ(F+2,H.x,H.y,H.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)P6.fromBufferAttribute(J,Q),P6.normalize(),J.setXYZ(Q,P6.x,P6.y,P6.z)}toNonIndexed(){function J(X,U){let{array:Y,itemSize:H,normalized:N}=X,F=new Y.constructor(U.length*H),D=0,O=0;for(let k=0,P=U.length;k<P;k++){if(X.isInterleavedBufferAttribute)D=U[k]*X.data.stride+X.offset;else D=U[k]*H;for(let E=0;E<H;E++)F[O++]=Y[D++]}return new s6(F,H,N)}if(this.index===null)return v0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new t8,$=this.index.array,Z=this.attributes;for(let X in Z){let U=Z[X],Y=J(U,$);Q.setAttribute(X,Y)}let K=this.morphAttributes;for(let X in K){let U=[],Y=K[X];for(let H=0,N=Y.length;H<N;H++){let F=Y[H],D=J(F,$);U.push(D)}Q.morphAttributes[X]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let X=0,U=W.length;X<U;X++){let Y=W[X];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let Y in U)if(U[Y]!==void 0)J[Y]=U[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let U in $){let Y=$[U];J.data.attributes[U]=Y.toJSON(J.data)}let Z={},K=!1;for(let U in this.morphAttributes){let Y=this.morphAttributes[U],H=[];for(let N=0,F=Y.length;N<F;N++){let D=Y[N];H.push(D.toJSON(J.data))}if(H.length>0)Z[U]=H,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let Y in Z){let H=Z[Y];this.setAttribute(Y,H.clone(Q))}let K=J.morphAttributes;for(let Y in K){let H=[],N=K[Y];for(let F=0,D=N.length;F<D;F++)H.push(N[F].clone(Q));this.morphAttributes[Y]=H}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let Y=0,H=W.length;Y<H;Y++){let N=W[Y];this.addGroup(N.start,N.count,N.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var jQ=new S,H5=new S,G5=new x0;class U6{constructor(J=new S(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=jQ.subVectors($,Q).cross(H5.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(jQ),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||G5.getNormalMatrix(J),Z=this.coplanarPoint(jQ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var N5=0;class S9 extends j6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:N5++}),this.uuid=K7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new u0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){v0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){v0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let X in K){let U=K[X];delete U.metadata,W.push(U)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new u0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new U6().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new w0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new w0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var l6=new S,fQ=new S,ZJ=new S,KJ=new S;class W7{constructor(J=new S,Q=new S(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,l6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=l6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return l6.copy(this.origin).addScaledVector(this.direction,Q),l6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){fQ.copy(J).add(Q).multiplyScalar(0.5),ZJ.copy(Q).sub(J).normalize(),KJ.copy(this.origin).sub(fQ);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(ZJ),X=KJ.dot(this.direction),U=-KJ.dot(ZJ),Y=KJ.lengthSq(),H=Math.abs(1-W*W),N,F,D,O;if(H>0)if(N=W*U-X,F=W*X-U,O=K*H,N>=0)if(F>=-O)if(F<=O){let k=1/H;N*=k,F*=k,D=N*(N+W*F+2*X)+F*(W*N+F+2*U)+Y}else F=K,N=Math.max(0,-(W*F+X)),D=-N*N+F*(F+2*U)+Y;else F=-K,N=Math.max(0,-(W*F+X)),D=-N*N+F*(F+2*U)+Y;else if(F<=-O)N=Math.max(0,-(-W*K+X)),F=N>0?-K:Math.min(Math.max(-K,-U),K),D=-N*N+F*(F+2*U)+Y;else if(F<=O)N=0,F=Math.min(Math.max(-K,-U),K),D=F*(F+2*U)+Y;else N=Math.max(0,-(W*K+X)),F=N>0?K:Math.min(Math.max(-K,-U),K),D=-N*N+F*(F+2*U)+Y;else F=W>0?-K:K,N=Math.max(0,-(W*F+X)),D=-N*N+F*(F+2*U)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(fQ).addScaledVector(ZJ,F);return D}intersectSphere(J,Q){if(J.radius<0)return null;l6.subVectors(J.center,this.origin);let $=l6.dot(this.direction),Z=l6.dot(l6)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),X=$-W,U=$+W;if(U<0)return null;if(X<0)return this.at(U,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,X,U,Y=1/this.direction.x,H=1/this.direction.y,N=1/this.direction.z,F=this.origin;if(Y>=0)$=(J.min.x-F.x)*Y,Z=(J.max.x-F.x)*Y;else $=(J.max.x-F.x)*Y,Z=(J.min.x-F.x)*Y;if(H>=0)K=(J.min.y-F.y)*H,W=(J.max.y-F.y)*H;else K=(J.max.y-F.y)*H,W=(J.min.y-F.y)*H;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(N>=0)X=(J.min.z-F.z)*N,U=(J.max.z-F.z)*N;else X=(J.max.z-F.z)*N,U=(J.min.z-F.z)*N;if($>U||X>Z)return null;if(X>$||$!==$)$=X;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,l6)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,X=this.direction,U=X.x,Y=X.y,H=X.z,N=J.x-W.x,F=J.y-W.y,D=J.z-W.z,O=Q.x-W.x,k=Q.y-W.y,P=Q.z-W.z,E=$.x-W.x,G=$.y-W.y,L=$.z-W.z,B=Math.abs(U),z=Math.abs(Y),C=Math.abs(H),A,q,V,w,y,T,u,v,b,s,e,g;if(B>=z&&B>=C)if(V=U,T=N,b=O,g=E,U>=0)A=Y,q=H,w=F,y=D,u=k,v=P,s=G,e=L;else A=H,q=Y,w=D,y=F,u=P,v=k,s=L,e=G;else if(z>=C)if(V=Y,T=F,b=k,g=G,Y>=0)A=H,q=U,w=D,y=N,u=P,v=O,s=L,e=E;else A=U,q=H,w=N,y=D,u=O,v=P,s=E,e=L;else if(V=H,T=D,b=P,g=L,H>=0)A=U,q=Y,w=N,y=F,u=O,v=k,s=E,e=G;else A=Y,q=U,w=F,y=N,u=k,v=O,s=G,e=E;if(V===0)return null;let Q0=A/V,n=q/V,t=1/V,A0=w-Q0*T,M0=y-n*T,a=u-Q0*b,$0=v-n*b,z0=s-Q0*g,S0=e-n*g,j0=z0*$0-S0*a,B0=A0*S0-M0*z0,W8=a*M0-$0*A0;if(Z){if(j0<0||B0<0||W8<0)return null}else if((j0<0||B0<0||W8<0)&&(j0>0||B0>0||W8>0))return null;let n0=j0+B0+W8;if(n0===0)return null;let p0=t*(j0*T+B0*b+W8*g);if(n0>0?p0<0:p0>0)return null;return this.at(p0/n0,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class B6 extends S9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new u0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new b8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var aZ=new O8,M9=new W7,WJ=new j7,rZ=new S,XJ=new S,UJ=new S,YJ=new S,tZ=new S,eZ=new S,JK=new S,HJ=new w0,GJ=new w0,NJ=new w0,yQ=new R8,qJ=new R8,QK=new S,FJ=new S;class R0 extends a8{constructor(J=new t8,Q=new B6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],W=Z.morphAttributes[J],X=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let U=this.morphTargetInfluences;if(W&&U){qJ.setScalar(0);for(let Y=0,H=W.length;Y<H;Y++){let N=U[Y];if(N===0)continue;if(yQ.fromBufferAttribute(W[Y],Q),X)qJ.addScaledVector(yQ,N);else qJ.addScaledVector(yQ.sub($),N)}$.add(qJ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(WJ.copy($.boundingSphere),WJ.applyMatrix4(K),M9.copy(J.ray).recast(J.near),WJ.containsPoint(M9.origin)===!1){if(M9.intersectSphere(WJ,rZ)===null)return;if(M9.origin.distanceToSquared(rZ)>(J.far-J.near)**2)return}if(aZ.copy(K).invert(),M9.copy(J.ray).applyMatrix4(aZ),$.boundingBox!==null){if(M9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,M9)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,X=K.index,U=K.attributes.position,Y=K.attributes.uv,H=K.attributes.uv1,N=K.attributes.normal,F=K.groups,D=K.drawRange;if(X!==null)if(Array.isArray(W))for(let O=0,k=F.length;O<k;O++){let P=F[O],E=W[P.materialIndex],G=Math.max(P.start,D.start),L=Math.min(X.count,Math.min(P.start+P.count,D.start+D.count));for(let B=G,z=L;B<z;B+=3){let C=X.getX(B),A=X.getX(B+1),q=X.getX(B+2);if(Z=DJ(this,E,J,$,Y,H,N,C,A,q),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=P.materialIndex,Q.push(Z)}}else{let O=Math.max(0,D.start),k=Math.min(X.count,D.start+D.count);for(let P=O,E=k;P<E;P+=3){let G=X.getX(P),L=X.getX(P+1),B=X.getX(P+2);if(Z=DJ(this,W,J,$,Y,H,N,G,L,B),Z)Z.faceIndex=Math.floor(P/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(W))for(let O=0,k=F.length;O<k;O++){let P=F[O],E=W[P.materialIndex],G=Math.max(P.start,D.start),L=Math.min(U.count,Math.min(P.start+P.count,D.start+D.count));for(let B=G,z=L;B<z;B+=3){let C=B,A=B+1,q=B+2;if(Z=DJ(this,E,J,$,Y,H,N,C,A,q),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=P.materialIndex,Q.push(Z)}}else{let O=Math.max(0,D.start),k=Math.min(U.count,D.start+D.count);for(let P=O,E=k;P<E;P+=3){let G=P,L=P+1,B=P+2;if(Z=DJ(this,W,J,$,Y,H,N,G,L,B),Z)Z.faceIndex=Math.floor(P/3),Q.push(Z)}}}}function q5(J,Q,$,Z,K,W,X,U){let Y;if(Q.side===1)Y=Z.intersectTriangle(X,W,K,!0,U);else Y=Z.intersectTriangle(K,W,X,Q.side===0,U);if(Y===null)return null;FJ.copy(U),FJ.applyMatrix4(J.matrixWorld);let H=$.ray.origin.distanceTo(FJ);if(H<$.near||H>$.far)return null;return{distance:H,point:FJ.clone(),object:J}}function DJ(J,Q,$,Z,K,W,X,U,Y,H){J.getVertexAttribute("position",U,XJ),J.getVertexAttribute("position",Y,UJ),J.getVertexAttribute("position",H,YJ);let N=q5(J,Q,$,Z,XJ,UJ,YJ,QK);if(N){let F=new S;if(c6.getBarycoord(QK,XJ,UJ,YJ,F),K)J.getVertexAttribute("uv",U,HJ),J.getVertexAttribute("uv",Y,GJ),J.getVertexAttribute("uv",H,NJ),N.uv=new w0().addScaledVector(HJ,F.x).addScaledVector(GJ,F.y).addScaledVector(NJ,F.z);if(W)J.getVertexAttribute("uv1",U,HJ),J.getVertexAttribute("uv1",Y,GJ),J.getVertexAttribute("uv1",H,NJ),N.uv1=new w0().addScaledVector(HJ,F.x).addScaledVector(GJ,F.y).addScaledVector(NJ,F.z);if(X){if(J.getVertexAttribute("normal",U,tZ),J.getVertexAttribute("normal",Y,eZ),J.getVertexAttribute("normal",H,JK),N.normal=new S().addScaledVector(tZ,F.x).addScaledVector(eZ,F.y).addScaledVector(JK,F.z),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let D={a:U,b:Y,c:H,normal:new S,materialIndex:0};c6.getNormal(XJ,UJ,YJ,D.normal),N.face=D,N.barycoord=F}return N}class l$ extends v8{constructor(J=null,Q=1,$=1,Z,K,W,X,U,Y=1003,H=1003,N,F){super(null,W,X,U,Y,H,Z,K,N,F);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var V9=new j7,F5=new w0(0.5,0.5),EJ=new S;class L9{constructor(J=new U6,Q=new U6,$=new U6,Z=new U6,K=new U6,W=new U6){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(Z),X[4].copy(K),X[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],X=K[1],U=K[2],Y=K[3],H=K[4],N=K[5],F=K[6],D=K[7],O=K[8],k=K[9],P=K[10],E=K[11],G=K[12],L=K[13],B=K[14],z=K[15];if(Z[0].setComponents(Y-W,D-H,E-O,z-G).normalize(),Z[1].setComponents(Y+W,D+H,E+O,z+G).normalize(),Z[2].setComponents(Y+X,D+N,E+k,z+L).normalize(),Z[3].setComponents(Y-X,D-N,E-k,z-L).normalize(),$)Z[4].setComponents(U,F,P,B).normalize(),Z[5].setComponents(Y-U,D-F,E-P,z-B).normalize();else if(Z[4].setComponents(Y-U,D-F,E-P,z-B).normalize(),Q===2000)Z[5].setComponents(Y+U,D+F,E+P,z+B).normalize();else if(Q===2001)Z[5].setComponents(U,F,P,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();V9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();V9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(V9)}intersectsSprite(J){V9.center.set(0,0,0);let Q=F5.distanceTo(J.center);return V9.radius=0.7071067811865476+Q,V9.applyMatrix4(J.matrixWorld),this.intersectsSphere(V9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(EJ.x=Z.normal.x>0?J.max.x:J.min.x,EJ.y=Z.normal.y>0?J.max.y:J.min.y,EJ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(EJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var $K=new O8;class yJ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if($K.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new L9;$[Z].setFromProjectionMatrix($K,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new L9;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new yJ().copy(this)}}class vJ extends v8{constructor(J=[],Q=301,$,Z,K,W,X,U,Y,H){super(J,Q,$,Z,K,W,X,U,Y,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class bJ extends v8{constructor(J,Q,$,Z,K,W,X,U,Y){super(J,Q,$,Z,K,W,X,U,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class G9 extends v8{constructor(J,Q,$=1014,Z,K,W,X=1003,U=1003,Y,H=1026,N=1){if(H!==1026&&H!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let F={width:J,height:Q,depth:N};super(F,Z,K,W,X,U,H,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new _7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class hJ extends G9{constructor(J,Q=1014,$=301,Z,K,W=1003,X=1003,U,Y=1026){let H={width:J,height:J,depth:1},N=[H,H,H,H,H,H];super(J,J,Q,$,Z,K,W,X,U,Y);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class xJ extends v8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class k8 extends t8{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let X=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let U=[],Y=[],H=[],N=[],F=0,D=0;O("z","y","x",-1,-1,$,Q,J,W,K,0),O("z","y","x",1,-1,$,Q,-J,W,K,1),O("x","z","y",1,1,J,$,Q,Z,W,2),O("x","z","y",1,-1,J,$,-Q,Z,W,3),O("x","y","z",1,-1,J,Q,$,Z,K,4),O("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(U),this.setAttribute("position",new U8(Y,3)),this.setAttribute("normal",new U8(H,3)),this.setAttribute("uv",new U8(N,2));function O(k,P,E,G,L,B,z,C,A,q,V){let w=B/A,y=z/q,T=B/2,u=z/2,v=C/2,b=A+1,s=q+1,e=0,g=0,Q0=new S;for(let n=0;n<s;n++){let t=n*y-u;for(let A0=0;A0<b;A0++){let M0=A0*w-T;Q0[k]=M0*G,Q0[P]=t*L,Q0[E]=v,Y.push(Q0.x,Q0.y,Q0.z),Q0[k]=0,Q0[P]=0,Q0[E]=C>0?1:-1,H.push(Q0.x,Q0.y,Q0.z),N.push(A0/A),N.push(1-n/q),e+=1}}for(let n=0;n<q;n++)for(let t=0;t<A;t++){let A0=F+t+b*n,M0=F+t+b*(n+1),a=F+(t+1)+b*(n+1),$0=F+(t+1)+b*n;U.push(A0,M0,$0),U.push(M0,a,$0),g+=6}X.addGroup(D,g,V),D+=g,F+=e}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new k8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class f7 extends t8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],W=[],X=[],U=[],Y=new S,H=new w0;W.push(0,0,0),X.push(0,0,1),U.push(0.5,0.5);for(let N=0,F=3;N<=Q;N++,F+=3){let D=$+N/Q*Z;Y.x=J*Math.cos(D),Y.y=J*Math.sin(D),W.push(Y.x,Y.y,Y.z),X.push(0,0,1),H.x=(W[F]/J+1)/2,H.y=(W[F+1]/J+1)/2,U.push(H.x,H.y)}for(let N=1;N<=Q;N++)K.push(N,N+1,0);this.setIndex(K),this.setAttribute("position",new U8(W,3)),this.setAttribute("normal",new U8(X,3)),this.setAttribute("uv",new U8(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f7(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class d8 extends t8{constructor(J=1,Q=1,$=1,Z=32,K=1,W=!1,X=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:W,thetaStart:X,thetaLength:U};let Y=this;Z=Math.floor(Z),K=Math.floor(K);let H=[],N=[],F=[],D=[],O=0,k=[],P=$/2,E=0;if(G(),W===!1){if(J>0)L(!0);if(Q>0)L(!1)}this.setIndex(H),this.setAttribute("position",new U8(N,3)),this.setAttribute("normal",new U8(F,3)),this.setAttribute("uv",new U8(D,2));function G(){let B=new S,z=new S,C=0,A=(Q-J)/$;for(let q=0;q<=K;q++){let V=[],w=q/K,y=w*(Q-J)+J;for(let T=0;T<=Z;T++){let u=T/Z,v=u*U+X,b=Math.sin(v),s=Math.cos(v);z.x=y*b,z.y=-w*$+P,z.z=y*s,N.push(z.x,z.y,z.z),B.set(b,A,s).normalize(),F.push(B.x,B.y,B.z),D.push(u,1-w),V.push(O++)}k.push(V)}for(let q=0;q<Z;q++)for(let V=0;V<K;V++){let w=k[V][q],y=k[V+1][q],T=k[V+1][q+1],u=k[V][q+1];if(J>0||V!==0)H.push(w,y,u),C+=3;if(Q>0||V!==K-1)H.push(y,T,u),C+=3}Y.addGroup(E,C,0),E+=C}function L(B){let z=O,C=new w0,A=new S,q=0,V=B===!0?J:Q,w=B===!0?1:-1;for(let T=1;T<=Z;T++)N.push(0,P*w,0),F.push(0,w,0),D.push(0.5,0.5),O++;let y=O;for(let T=0;T<=Z;T++){let v=T/Z*U+X,b=Math.cos(v),s=Math.sin(v);A.x=V*s,A.y=P*w,A.z=V*b,N.push(A.x,A.y,A.z),F.push(0,w,0),C.x=b*0.5+0.5,C.y=s*0.5*w+0.5,D.push(C.x,C.y),O++}for(let T=0;T<Z;T++){let u=z+T,v=y+T;if(B===!0)H.push(v,v+1,u);else H.push(v+1,v,u);q+=3}Y.addGroup(E,q,B===!0?1:2),E+=q}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class h8 extends d8{constructor(J=1,Q=1,$=32,Z=1,K=!1,W=0,X=Math.PI*2){super(0,J,Q,$,Z,K,W,X);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:W,thetaLength:X}}static fromJSON(J){return new h8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class X7 extends t8{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],W=[];if(X(Z),Y($),H(),this.setAttribute("position",new U8(K,3)),this.setAttribute("normal",new U8(K.slice(),3)),this.setAttribute("uv",new U8(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function X(G){let L=new S,B=new S,z=new S;for(let C=0;C<Q.length;C+=3)D(Q[C+0],L),D(Q[C+1],B),D(Q[C+2],z),U(L,B,z,G)}function U(G,L,B,z){let C=z+1,A=[];for(let q=0;q<=C;q++){A[q]=[];let V=G.clone().lerp(B,q/C),w=L.clone().lerp(B,q/C),y=C-q;for(let T=0;T<=y;T++)if(T===0&&q===C)A[q][T]=V;else A[q][T]=V.clone().lerp(w,T/y)}for(let q=0;q<C;q++)for(let V=0;V<2*(C-q)-1;V++){let w=Math.floor(V/2);if(V%2===0)F(A[q][w+1]),F(A[q+1][w]),F(A[q][w]);else F(A[q][w+1]),F(A[q+1][w+1]),F(A[q+1][w])}}function Y(G){let L=new S;for(let B=0;B<K.length;B+=3)L.x=K[B+0],L.y=K[B+1],L.z=K[B+2],L.normalize().multiplyScalar(G),K[B+0]=L.x,K[B+1]=L.y,K[B+2]=L.z}function H(){let G=new S;for(let L=0;L<K.length;L+=3){G.x=K[L+0],G.y=K[L+1],G.z=K[L+2];let B=P(G)/2/Math.PI+0.5,z=E(G)/Math.PI+0.5;W.push(B,1-z)}O(),N()}function N(){for(let G=0;G<W.length;G+=6){let L=W[G+0],B=W[G+2],z=W[G+4],C=Math.max(L,B,z),A=Math.min(L,B,z);if(C>0.9&&A<0.1){if(L<0.2)W[G+0]+=1;if(B<0.2)W[G+2]+=1;if(z<0.2)W[G+4]+=1}}}function F(G){K.push(G.x,G.y,G.z)}function D(G,L){let B=G*3;L.x=J[B+0],L.y=J[B+1],L.z=J[B+2]}function O(){let G=new S,L=new S,B=new S,z=new S,C=new w0,A=new w0,q=new w0;for(let V=0,w=0;V<K.length;V+=9,w+=6){G.set(K[V+0],K[V+1],K[V+2]),L.set(K[V+3],K[V+4],K[V+5]),B.set(K[V+6],K[V+7],K[V+8]),C.set(W[w+0],W[w+1]),A.set(W[w+2],W[w+3]),q.set(W[w+4],W[w+5]),z.copy(G).add(L).add(B).divideScalar(3);let y=P(z);k(C,w+0,G,y),k(A,w+2,L,y),k(q,w+4,B,y)}}function k(G,L,B,z){if(z<0&&G.x===1)W[L]=G.x-1;if(B.x===0&&B.z===0)W[L]=z/2/Math.PI+0.5}function P(G){return Math.atan2(G.z,-G.x)}function E(G){return Math.atan2(-G.y,Math.sqrt(G.x*G.x+G.z*G.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X7(J.vertices,J.indices,J.radius,J.detail)}}class y7 extends X7{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=1/$,K=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Z,-$,0,-Z,$,0,Z,-$,0,Z,$,-Z,-$,0,-Z,$,0,Z,-$,0,Z,$,0,-$,0,-Z,$,0,-Z,-$,0,Z,$,0,Z],W=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(K,W,J,Q);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new y7(J.radius,J.detail)}}class N9 extends X7{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,K,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new N9(J.radius,J.detail)}}class v7 extends X7{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new v7(J.radius,J.detail)}}class a6 extends t8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,X=Math.floor($),U=Math.floor(Z),Y=X+1,H=U+1,N=J/X,F=Q/U,D=[],O=[],k=[],P=[];for(let E=0;E<H;E++){let G=E*F-W;for(let L=0;L<Y;L++){let B=L*N-K;O.push(B,-G,0),k.push(0,0,1),P.push(L/X),P.push(1-E/U)}}for(let E=0;E<U;E++)for(let G=0;G<X;G++){let L=G+Y*E,B=G+Y*(E+1),z=G+1+Y*(E+1),C=G+1+Y*E;D.push(L,B,C),D.push(B,z,C)}this.setIndex(D),this.setAttribute("position",new U8(O,3)),this.setAttribute("normal",new U8(k,3)),this.setAttribute("uv",new U8(P,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a6(J.width,J.height,J.widthSegments,J.heightSegments)}}class b7 extends t8{constructor(J=0.5,Q=1,$=32,Z=1,K=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:W},$=Math.max(3,$),Z=Math.max(1,Z);let X=[],U=[],Y=[],H=[],N=J,F=(Q-J)/Z,D=new S,O=new w0;for(let k=0;k<=Z;k++){for(let P=0;P<=$;P++){let E=K+P/$*W;D.x=N*Math.cos(E),D.y=N*Math.sin(E),U.push(D.x,D.y,D.z),Y.push(0,0,1),O.x=(D.x/Q+1)/2,O.y=(D.y/Q+1)/2,H.push(O.x,O.y)}N+=F}for(let k=0;k<Z;k++){let P=k*($+1);for(let E=0;E<$;E++){let G=E+P,L=G,B=G+$+1,z=G+$+2,C=G+1;X.push(L,B,C),X.push(B,z,C)}}this.setIndex(X),this.setAttribute("position",new U8(U,3)),this.setAttribute("normal",new U8(Y,3)),this.setAttribute("uv",new U8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new b7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class K6 extends t8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,W=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:W,thetaLength:X},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let U=Math.min(W+X,Math.PI),Y=0,H=[],N=new S,F=new S,D=[],O=[],k=[],P=[];for(let E=0;E<=$;E++){let G=[],L=E/$,B=W+L*X,z=J*Math.cos(B),C=Math.sqrt(J*J-z*z),A=0;if(E===0&&W===0)A=0.5/Q;else if(E===$&&U===Math.PI)A=-0.5/Q;for(let q=0;q<=Q;q++){let V=q/Q,w=Z+V*K;N.x=-C*Math.cos(w),N.y=z,N.z=C*Math.sin(w),O.push(N.x,N.y,N.z),F.copy(N).normalize(),k.push(F.x,F.y,F.z),P.push(V+A,1-L),G.push(Y++)}H.push(G)}for(let E=0;E<$;E++)for(let G=0;G<Q;G++){let L=H[E][G+1],B=H[E][G],z=H[E+1][G],C=H[E+1][G+1];if(E!==0||W>0)D.push(L,B,C);if(E!==$-1||U<Math.PI)D.push(B,z,C)}this.setIndex(D),this.setAttribute("position",new U8(O,3)),this.setAttribute("normal",new U8(k,3)),this.setAttribute("uv",new U8(P,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new K6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class j9 extends t8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,W=0,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:W,thetaLength:X},$=Math.floor($),Z=Math.floor(Z);let U=[],Y=[],H=[],N=[],F=new S,D=new S,O=new S;for(let k=0;k<=$;k++){let P=W+k/$*X;for(let E=0;E<=Z;E++){let G=E/Z*K;D.x=(J+Q*Math.cos(P))*Math.cos(G),D.y=(J+Q*Math.cos(P))*Math.sin(G),D.z=Q*Math.sin(P),Y.push(D.x,D.y,D.z),F.x=J*Math.cos(G),F.y=J*Math.sin(G),O.subVectors(D,F).normalize(),H.push(O.x,O.y,O.z),N.push(E/Z),N.push(k/$)}}for(let k=1;k<=$;k++)for(let P=1;P<=Z;P++){let E=(Z+1)*k+P-1,G=(Z+1)*(k-1)+P-1,L=(Z+1)*(k-1)+P,B=(Z+1)*k+P;U.push(E,G,B),U.push(G,L,B)}this.setIndex(U),this.setAttribute("position",new U8(Y,3)),this.setAttribute("normal",new U8(H,3)),this.setAttribute("uv",new U8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new j9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function f9(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(ZK(K))if(K.isRenderTargetTexture)v0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(ZK(K[0])){let W=[];for(let X=0,U=K.length;X<U;X++)W[X]=K[X].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function l8(J){let Q={};for(let $=0;$<J.length;$++){let Z=f9(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function ZK(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function D5(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function c$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return a0.workingColorSpace}var FW={clone:f9,merge:l8},E5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class r6 extends S9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E5,this.fragmentShader=O5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=f9(J.uniforms),this.uniformsGroups=D5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new u0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new w0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new S().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new R8().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new x0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new O8().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class n$ extends r6{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class N0 extends S9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new u0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new u0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new w0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new b8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class s$ extends S9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class i$ extends S9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function i9(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function OJ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class y9{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let X=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let X=Q[1];if(J<X)$=2,K=X;for(let U=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===U)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let X=$+W>>>1;if(J<Q[X])W=X;else $=X+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class o$ extends y9{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,X=Z[K],U=Z[W];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,X=2*Q-$;break;case 2402:K=Z.length-2,X=Q+Z[K]-Z[K+1];break;default:K=J,X=$}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,U=2*$-Q;break;case 2402:W=1,U=$+Z[1]-Z[0];break;default:W=J-1,U=Q}let Y=($-Q)*0.5,H=this.valueSize;this._weightPrev=Y/(Q-X),this._weightNext=Y/(U-$),this._offsetPrev=K*H,this._offsetNext=W*H}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,U=J*X,Y=U-X,H=this._offsetPrev,N=this._offsetNext,F=this._weightPrev,D=this._weightNext,O=($-Q)/(Z-Q),k=O*O,P=k*O,E=-F*P+2*F*k-F*O,G=(1+F)*P+(-1.5-2*F)*k+(-0.5+F)*O+1,L=(-1-D)*P+(1.5+D)*k+0.5*O,B=D*P-D*k;for(let z=0;z!==X;++z)K[z]=E*W[H+z]+G*W[Y+z]+L*W[U+z]+B*W[N+z];return K}}class a$ extends y9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,U=J*X,Y=U-X,H=($-Q)/(Z-Q),N=1-H;for(let F=0;F!==X;++F)K[F]=W[Y+F]*N+W[U+F]*H;return K}}class r$ extends y9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class t$ extends y9{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,U=J*X,Y=U-X,H=this.inTangents,N=this.outTangents;if(!H||!N){let O=($-Q)/(Z-Q),k=1-O;for(let P=0;P!==X;++P)K[P]=W[Y+P]*k+W[U+P]*O;return K}let F=X*2,D=J-1;for(let O=0;O!==X;++O){let k=W[Y+O],P=W[U+O],E=D*F+O*2,G=N[E],L=N[E+1],B=J*F+O*2,z=H[B],C=H[B+1],A=k5($,Q,G,z,Z);K[O]=DW(A,k,L,C,P)}return K}}function DW(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function R5(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function k5(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let X=0;X<8;X++){let U=DW(W,Q,$,Z,K)-J;if(Math.abs(U)<0.0000000001)break;let Y=R5(W,Q,$,Z,K);if(Math.abs(Y)<0.0000000001)break;W=Math.max(0,Math.min(1,W-U/Y))}return W}class q6{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=i9(Q,this.TimeBufferType),this.values=i9($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:i9(J.times,Array),values:i9(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(OJ(J.settings))$.settings={inTangents:i9(J.settings.inTangents,Array),outTangents:i9(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new r$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new a$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new o$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new t$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return v0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(OJ(this.settings))KK(this.settings.inTangents,J),KK(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(OJ(this.settings))WK(this.settings.inTangents,J),WK(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let X=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*X,W*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)y0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)y0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let X=0;X!==K;X++){let U=$[X];if(typeof U==="number"&&isNaN(U)){y0("KeyframeTrack: Time is not a valid number.",this,X,U),J=!1;break}if(W!==null&&W>U){y0("KeyframeTrack: Out of order keys.",this,X,U,W),J=!1;break}W=U}if(Z!==void 0){if(fX(Z))for(let X=0,U=Z.length;X!==U;++X){let Y=Z[X];if(isNaN(Y)){y0("KeyframeTrack: Value is not a valid number.",this,X,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let X=1;X<K;++X){let U=!1,Y=J[X],H=J[X+1];if(Y!==H&&(X!==1||Y!==J[0]))if(!Z){let N=X*$,F=N-$,D=N+$;for(let O=0;O!==$;++O){let k=Q[N+O];if(k!==Q[F+O]||k!==Q[D+O]){U=!0;break}}}else U=!0;if(U){if(X!==W){J[W]=J[X];let N=X*$,F=W*$;for(let D=0;D!==$;++D)Q[F+D]=Q[N+D]}++W}}if(K>0){J[W]=J[K];for(let X=K*$,U=W*$,Y=0;Y!==$;++Y)Q[U+Y]=Q[X+Y];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,OJ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function KK(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function WK(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}q6.prototype.ValueTypeName="";q6.prototype.TimeBufferType=Float32Array;q6.prototype.ValueBufferType=Float32Array;q6.prototype.DefaultInterpolation=2301;class v9 extends q6{constructor(J,Q,$){super(J,Q,$)}}v9.prototype.ValueTypeName="bool";v9.prototype.ValueBufferType=Array;v9.prototype.DefaultInterpolation=2300;v9.prototype.InterpolantFactoryMethodLinear=void 0;v9.prototype.InterpolantFactoryMethodSmooth=void 0;class e$ extends q6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}e$.prototype.ValueTypeName="color";class JZ extends q6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}JZ.prototype.ValueTypeName="number";class QZ extends y9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,U=($-Q)/(Z-Q),Y=J*X;for(let H=Y+X;Y!==H;Y+=4)G6.slerpFlat(K,0,W,Y-X,W,Y,U);return K}}class gJ extends q6{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new QZ(this.times,this.values,this.getValueSize(),J)}}gJ.prototype.ValueTypeName="quaternion";gJ.prototype.InterpolantFactoryMethodSmooth=void 0;class b9 extends q6{constructor(J,Q,$){super(J,Q,$)}}b9.prototype.ValueTypeName="string";b9.prototype.ValueBufferType=Array;b9.prototype.DefaultInterpolation=2300;b9.prototype.InterpolantFactoryMethodLinear=void 0;b9.prototype.InterpolantFactoryMethodSmooth=void 0;class $Z extends q6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}$Z.prototype.ValueTypeName="vector";class ZZ{constructor(J,Q,$){let Z=this,K=!1,W=0,X=0,U=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(H){if(X++,K===!1){if(Z.onStart!==void 0)Z.onStart(H,W,X)}K=!0},this.itemEnd=function(H){if(W++,Z.onProgress!==void 0)Z.onProgress(H,W,X);if(W===X){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(H){if(Z.onError!==void 0)Z.onError(H)},this.resolveURL=function(H){if(H=H.normalize("NFC"),U)return U(H);return H},this.setURLModifier=function(H){return U=H,this},this.addHandler=function(H,N){return Y.push(H,N),this},this.removeHandler=function(H){let N=Y.indexOf(H);if(N!==-1)Y.splice(N,2);return this},this.getHandler=function(H){for(let N=0,F=Y.length;N<F;N+=2){let D=Y[N],O=Y[N+1];if(D.global)D.lastIndex=0;if(D.test(H))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var EW=new ZZ;class KZ{constructor(J){if(this.manager=J!==void 0?J:EW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}KZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class h7 extends a8{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new u0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class pJ extends h7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(a8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new u0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var vQ=new O8,XK=new S,UK=new S;class mJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new w0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new O8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new L9,this._frameExtents=new w0(1,1),this._viewportCount=1,this._viewports=[new R8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;XK.setFromMatrixPosition(J.matrixWorld),Q.position.copy(XK),UK.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(UK),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){vQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(vQ,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=Z?Z.z/K.x:1,X=Z?Z.w/K.y:1,U=Z?Z.x/K.x:0,Y=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+U,0,0.5*X,0,0.5*X+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+U,0,0.5*X,0,0.5*X+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(vQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var RJ=new S,kJ=new G6,I6=new S;class uJ extends a8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new O8,this.projectionMatrix=new O8,this.projectionMatrixInverse=new O8,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(RJ,kJ,I6),I6.x===1&&I6.y===1&&I6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(RJ,kJ,I6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(RJ,kJ,I6),I6.x===1&&I6.y===1&&I6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(RJ,kJ,I6.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var K9=new S,YK=new w0,HK=new w0;class i8 extends uJ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=e9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(k7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return e9*2*Math.atan(Math.tan(k7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){K9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(K9.x,K9.y).multiplyScalar(-J/K9.z),K9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(K9.x,K9.y).multiplyScalar(-J/K9.z)}getViewSize(J,Q){return this.getViewBounds(J,YK,HK),Q.subVectors(HK,YK)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(k7*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:Y}=W;K+=W.offsetX*Z/U,Q-=W.offsetY*$/Y,Z*=W.width/U,$*=W.height/Y}let X=this.filmOffset;if(X!==0)K+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class OW extends mJ{constructor(){super(new i8(90,1,0.5,500));this.isPointLightShadow=!0}}class dJ extends h7{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new OW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class lJ extends uJ{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,X=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=Y*this.view.offsetX,W=K+Y*this.view.width,X-=H*this.view.offsetY,U=X-H*this.view.height}this.projectionMatrix.makeOrthographic(K,W,X,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class RW extends mJ{constructor(){super(new lJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class x7 extends h7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(a8.DEFAULT_UP),this.updateMatrix(),this.target=new a8,this.shadow=new RW}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var o9=-90,a9=1;class g7 extends a8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new i8(o9,a9,J,Q);Z.layers=this.layers,this.add(Z);let K=new i8(o9,a9,J,Q);K.layers=this.layers,this.add(K);let W=new i8(o9,a9,J,Q);W.layers=this.layers,this.add(W);let X=new i8(o9,a9,J,Q);X.layers=this.layers,this.add(X);let U=new i8(o9,a9,J,Q);U.layers=this.layers,this.add(U);let Y=new i8(o9,a9,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,X,U]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,X,U,Y,H]=this.children,N=J.getRenderTarget(),F=J.getActiveCubeFace(),D=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let k=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let P=!1;if(J.isWebGLRenderer===!0)P=J.state.buffers.depth.getReversed();else P=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),P&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),P&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),P&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,3,Z),P&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,4,Z),P&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=k,J.setRenderTarget($,5,Z),P&&J.autoClear===!1)J.clearDepth();J.render(Q,H),J.setRenderTarget(N,F,D),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class WZ extends i8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var XZ="\\[\\]\\.:\\/",M5=new RegExp("["+XZ+"]","g"),UZ="[^"+XZ+"]",V5="[^"+XZ.replace("\\.","")+"]",L5=/((?:WC+[\/:])*)/.source.replace("WC",UZ),z5=/(WCOD+)?/.source.replace("WCOD",V5),B5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",UZ),A5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",UZ),C5=new RegExp("^"+L5+z5+B5+A5+"$"),P5=["material","materials","bones","map"],MJ=["__proto__","constructor","prototype"];class kW{constructor(J,Q,$){let Z=$||X8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class X8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||X8.parseTrackName(Q),this.node=X8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new X8(J,Q,$);else return new X8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(M5,"")}static parseTrackName(J){let Q=C5.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(P5.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let X=K[W];if(X.name===Q||X.uuid===Q)return X;let U=$(X.children);if(U)return U}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=X8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){v0("PropertyBinding: No target node found for track: "+this.path+".");return}if(MJ.includes($)||MJ.includes(Q.objectIndex)||MJ.includes(Z)||MJ.includes(K)){y0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){y0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){y0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){y0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let H=0;H<J.length;H++)if(J[H].name===Y){Y=H;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){y0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){y0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){y0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){y0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let W=J[Z];if(W===void 0){let Y=Q.nodeName;y0("PropertyBinding: Trying to update property for track: "+Y+"."+Z+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){y0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){y0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(W[K]===void 0){y0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}U=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))U=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}X8.Composite=kW;X8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};X8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};X8.prototype.GetterByBindingType=[X8.prototype._getValue_direct,X8.prototype._getValue_array,X8.prototype._getValue_arrayElement,X8.prototype._getValue_toArray];X8.prototype.SetterByBindingTypeAndVersioning=[[X8.prototype._setValue_direct,X8.prototype._setValue_direct_setNeedsUpdate,X8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[X8.prototype._setValue_array,X8.prototype._setValue_array_setNeedsUpdate,X8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[X8.prototype._setValue_arrayElement,X8.prototype._setValue_arrayElement_setNeedsUpdate,X8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[X8.prototype._setValue_fromArray,X8.prototype._setValue_fromArray_setNeedsUpdate,X8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UN=new Float32Array(1);var GK=new O8;class cJ{constructor(J,Q,$=0,Z=1/0){this.ray=new W7(J,Q),this.near=$,this.far=Z,this.camera=null,this.layers=new T7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else y0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return GK.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(GK),this}intersectObject(J,Q=!0,$=[]){return bQ(J,this,$,Q),$.sort(NK),$}intersectObjects(J,Q=!0,$=[]){for(let Z=0,K=J.length;Z<K;Z++)bQ(J[Z],this,$,Q);return $.sort(NK),$}}function NK(J,Q){return J.distance-Q.distance}function bQ(J,Q,$,Z){let K=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)K=!1}if(K===!0&&Z===!0){let W=J.children;for(let X=0,U=W.length;X<U;X++)bQ(W[X],Q,$,!0)}}class nJ{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,v0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class p7{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=c0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(c0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class MW{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}class sJ extends j6{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function YZ(J,Q,$,Z){let K=I5(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function I5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)v0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function mW(){let J=null,Q=!1,$=null,Z=null;function K(W,X){Z=J.requestAnimationFrame(K),$(W,X)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function w5(J){let Q=new WeakMap;function $(Y,H){let{array:N,usage:F}=Y,D=N.byteLength,O=J.createBuffer();J.bindBuffer(H,O),J.bufferData(H,N,F),Y.onUploadCallback();let k;if(N instanceof Float32Array)k=J.FLOAT;else if(typeof Float16Array!=="undefined"&&N instanceof Float16Array)k=J.HALF_FLOAT;else if(N instanceof Uint16Array)k=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)k=J.SHORT;else if(N instanceof Uint32Array)k=J.UNSIGNED_INT;else if(N instanceof Int32Array)k=J.INT;else if(N instanceof Int8Array)k=J.BYTE;else if(N instanceof Uint8Array)k=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)k=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:O,type:k,bytesPerElement:N.BYTES_PER_ELEMENT,version:Y.version,size:D}}function Z(Y,H,N){let{array:F,updateRanges:D}=H;if(J.bindBuffer(N,Y),D.length===0)J.bufferSubData(N,0,F);else{D.sort(K);let O=0;for(let k=1;k<D.length;k++){let P=D[O],E=D[k];if(E.start<=P.start+P.count+1)P.count=Math.max(P.count,E.start+E.count-P.start);else++O,D[O]=E}D.length=O+1;for(let k=0,P=D.length;k<P;k++){let E=D[k];J.bufferSubData(N,E.start*F.BYTES_PER_ELEMENT,F,E.start,E.count)}H.clearUpdateRanges()}H.onUploadCallback()}function K(Y,H){return Y.start-H.start}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function X(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let H=Q.get(Y);if(H)J.deleteBuffer(H.buffer),Q.delete(Y)}function U(Y,H){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let F=Q.get(Y);if(!F||F.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let N=Q.get(Y);if(N===void 0)Q.set(Y,$(Y,H));else if(N.version<Y.version){if(N.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(N.buffer,Y,H),N.version=Y.version}}return{get:W,remove:X,update:U}}var _5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T5=`#ifdef USE_ALPHAHASH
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
#endif`,S5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v5=`#ifdef USE_AOMAP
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
#endif`,b5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h5=`#ifdef USE_BATCHING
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
#endif`,x5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u5=`#ifdef USE_IRIDESCENCE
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
#endif`,d5=`#ifdef USE_BUMPMAP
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
#endif`,l5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t5=`#define PI 3.141592653589793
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
} // validated`,e5=`vec3 transformedNormal = objectNormal;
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
#endif`,JU=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QU=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$U=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZU=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KU="gl_FragColor = linearToOutputTexel( gl_FragColor );",WU=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XU=`#ifdef USE_ENVMAP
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
#endif`,UU=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,YU=`#ifdef USE_ENVMAP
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
#endif`,HU=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,GU=`#ifdef USE_ENVMAP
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
#endif`,NU=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qU=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FU=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DU=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EU=`#ifdef USE_GRADIENTMAP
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
}`,OU=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,RU=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MU=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,VU=`#ifdef USE_ANISOTROPY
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
#endif`,LU=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,BU=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CU=`PhysicalMaterial material;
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
#endif`,PU=`uniform sampler2D dfgLUT;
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
}`,IU=`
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
#endif`,wU=`#if defined( RE_IndirectDiffuse )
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
#endif`,_U=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TU=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,SU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xU=`#if defined( USE_POINTS_UV )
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
#endif`,gU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uU=`#if defined( USE_MORPHCOLORS )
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
#endif`,dU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lU=`#ifdef USE_MORPHTARGETS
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
#endif`,cU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rU=`#ifdef USE_NORMALMAP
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
#endif`,tU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$Y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FY=`float getShadowMask() {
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
}`,DY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EY=`#ifdef USE_SKINNING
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
#endif`,OY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RY=`#ifdef USE_SKINNING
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
#endif`,kY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zY=`#ifdef USE_TRANSMISSION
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
#endif`,BY=`#ifdef USE_TRANSMISSION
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
#endif`,AY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wY=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_Y=`uniform sampler2D t2D;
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
}`,TY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SY=`uniform float backgroundBlurriness;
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
}`,jY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yY=`#include <common>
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
}`,vY=`#if DEPTH_PACKING == 3200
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
}`,bY=`#define DISTANCE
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
}`,hY=`#define DISTANCE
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
}`,xY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gY=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pY=`uniform float scale;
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
}`,mY=`uniform vec3 diffuse;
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
}`,uY=`#include <common>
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
}`,dY=`uniform vec3 diffuse;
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
}`,lY=`#define LAMBERT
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
}`,cY=`#define LAMBERT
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
}`,nY=`#define MATCAP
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
}`,sY=`#define MATCAP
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
}`,iY=`#define NORMAL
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
}`,oY=`#define NORMAL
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
}`,aY=`#define PHONG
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
}`,rY=`#define PHONG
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
}`,tY=`#define STANDARD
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
}`,eY=`#define STANDARD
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
}`,JH=`#define TOON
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
}`,QH=`#define TOON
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
}`,$H=`uniform float size;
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
}`,ZH=`uniform vec3 diffuse;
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
}`,KH=`#include <common>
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
}`,WH=`uniform vec3 color;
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
}`,XH=`uniform float rotation;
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
}`,UH=`uniform vec3 diffuse;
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
}`,d0={alphahash_fragment:_5,alphahash_pars_fragment:T5,alphamap_fragment:S5,alphamap_pars_fragment:j5,alphatest_fragment:f5,alphatest_pars_fragment:y5,aomap_fragment:v5,aomap_pars_fragment:b5,batching_pars_vertex:h5,batching_vertex:x5,begin_vertex:g5,beginnormal_vertex:p5,bsdfs:m5,iridescence_fragment:u5,bumpmap_pars_fragment:d5,clipping_planes_fragment:l5,clipping_planes_pars_fragment:c5,clipping_planes_pars_vertex:n5,clipping_planes_vertex:s5,color_fragment:i5,color_pars_fragment:o5,color_pars_vertex:a5,color_vertex:r5,common:t5,defaultnormal_vertex:e5,displacementmap_pars_vertex:JU,displacementmap_vertex:QU,emissivemap_fragment:$U,emissivemap_pars_fragment:ZU,colorspace_fragment:KU,colorspace_pars_fragment:WU,envmap_fragment:XU,envmap_common_pars_fragment:UU,envmap_pars_fragment:YU,envmap_pars_vertex:HU,envmap_physical_pars_fragment:VU,envmap_vertex:GU,fog_vertex:NU,fog_pars_vertex:qU,fog_fragment:FU,fog_pars_fragment:DU,gradientmap_pars_fragment:EU,lightmap_pars_fragment:OU,lights_lambert_fragment:RU,lights_lambert_pars_fragment:kU,lights_pars_begin:MU,lights_toon_fragment:LU,lights_toon_pars_fragment:zU,lights_phong_fragment:BU,lights_phong_pars_fragment:AU,lights_physical_fragment:CU,lights_physical_pars_fragment:PU,lights_fragment_begin:IU,lights_fragment_maps:wU,lights_fragment_end:_U,lightprobes_pars_fragment:TU,logdepthbuf_fragment:SU,logdepthbuf_pars_fragment:jU,logdepthbuf_pars_vertex:fU,logdepthbuf_vertex:yU,map_fragment:vU,map_pars_fragment:bU,map_particle_fragment:hU,map_particle_pars_fragment:xU,metalnessmap_fragment:gU,metalnessmap_pars_fragment:pU,morphinstance_vertex:mU,morphcolor_vertex:uU,morphnormal_vertex:dU,morphtarget_pars_vertex:lU,morphtarget_vertex:cU,normal_fragment_begin:nU,normal_fragment_maps:sU,normal_pars_fragment:iU,normal_pars_vertex:oU,normal_vertex:aU,normalmap_pars_fragment:rU,clearcoat_normal_fragment_begin:tU,clearcoat_normal_fragment_maps:eU,clearcoat_pars_fragment:JY,iridescence_pars_fragment:QY,opaque_fragment:$Y,packing:ZY,premultiplied_alpha_fragment:KY,project_vertex:WY,dithering_fragment:XY,dithering_pars_fragment:UY,roughnessmap_fragment:YY,roughnessmap_pars_fragment:HY,shadowmap_pars_fragment:GY,shadowmap_pars_vertex:NY,shadowmap_vertex:qY,shadowmask_pars_fragment:FY,skinbase_vertex:DY,skinning_pars_vertex:EY,skinning_vertex:OY,skinnormal_vertex:RY,specularmap_fragment:kY,specularmap_pars_fragment:MY,tonemapping_fragment:VY,tonemapping_pars_fragment:LY,transmission_fragment:zY,transmission_pars_fragment:BY,uv_pars_fragment:AY,uv_pars_vertex:CY,uv_vertex:PY,worldpos_vertex:IY,background_vert:wY,background_frag:_Y,backgroundCube_vert:TY,backgroundCube_frag:SY,cube_vert:jY,cube_frag:fY,depth_vert:yY,depth_frag:vY,distance_vert:bY,distance_frag:hY,equirect_vert:xY,equirect_frag:gY,linedashed_vert:pY,linedashed_frag:mY,meshbasic_vert:uY,meshbasic_frag:dY,meshlambert_vert:lY,meshlambert_frag:cY,meshmatcap_vert:nY,meshmatcap_frag:sY,meshnormal_vert:iY,meshnormal_frag:oY,meshphong_vert:aY,meshphong_frag:rY,meshphysical_vert:tY,meshphysical_frag:eY,meshtoon_vert:JH,meshtoon_frag:QH,points_vert:$H,points_frag:ZH,shadow_vert:KH,shadow_frag:WH,sprite_vert:XH,sprite_frag:UH};class tJ extends N6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new vJ(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new k8(5,5,5),K=new r6({name:"CubemapFromEquirect",uniforms:f9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:r8,blending:z9});K.uniforms.tEquirect.value=Q;let W=new R0(Z,K),X=Q.minFilter;if(Q.minFilter===Z7)Q.minFilter=H6;return new g7(1,10,this).update(J,W),Q.minFilter=X,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}class qZ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new g7(1,10,null),this._boxMesh=new R0(new k8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===A9||J.mapping===U9){if(this._cubemapMaterial===null)this._cubemapMaterial=LW(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=VW(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=LW(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=VW(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function aJ(J,Q,$){return new tJ(J,{minFilter:Z7,generateMipmaps:Q,type:S6,colorSpace:S$,depthBuffer:$})}function U7(J,Q,$){return new r6({name:J,uniforms:Q,vertexShader:d0.cube_vert,fragmentShader:$,side:r8,blending:z9,depthTest:!1,depthWrite:!1})}function VW(J){return U7(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function LW(J){return U7(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var YH=256,zW=256,HH=512;class uW{constructor(J){this._cubeMapGenerator=new qZ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,W=Math.min(Math.max(w7(6/K),16),YH),X=Math.min(2*W,zW),U=2/X,Y=2/W,H=Math.max(Math.sqrt(Math.max(K*K-Y*Y/3-U*U/6,0)),0.25*Y);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=aJ(W,!1,!1),$.texture.minFilter=H6;let N=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=GH();let F=this._blurMaterial.uniforms;return F.envMap.value=N.texture,F.falloff.value=-0.5/(H*H),F.level.value=Math.log2(N.width/X),F.sourceSize.value=X,F.radius.value=W>16?Math.ceil(4*H/U):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===A9||J.mapping===U9?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(w7(Z),zW),HH);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=aJ(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function GH(){return U7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var D0={common:{diffuse:{value:new u0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new x0},alphaMap:{value:null},alphaMapTransform:{value:new x0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new x0}},envmap:{envMap:{value:null},envMapRotation:{value:new x0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new x0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new x0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new x0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new x0},normalScale:{value:new w0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new x0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new x0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new x0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new x0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new u0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new u0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new x0},alphaTest:{value:0},uvTransform:{value:new x0}},sprite:{diffuse:{value:new u0(16777215)},opacity:{value:1},center:{value:new w0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new x0},alphaMap:{value:null},alphaMapTransform:{value:new x0},alphaTest:{value:0}}},y6={basic:{uniforms:l8([D0.common,D0.specularmap,D0.envmap,D0.aomap,D0.lightmap,D0.fog]),vertexShader:d0.meshbasic_vert,fragmentShader:d0.meshbasic_frag},lambert:{uniforms:l8([D0.common,D0.specularmap,D0.envmap,D0.aomap,D0.lightmap,D0.emissivemap,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.fog,D0.lights,{emissive:{value:new u0(0)},envMapIntensity:{value:1}}]),vertexShader:d0.meshlambert_vert,fragmentShader:d0.meshlambert_frag},phong:{uniforms:l8([D0.common,D0.specularmap,D0.envmap,D0.aomap,D0.lightmap,D0.emissivemap,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.fog,D0.lights,{emissive:{value:new u0(0)},specular:{value:new u0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:d0.meshphong_vert,fragmentShader:d0.meshphong_frag},standard:{uniforms:l8([D0.common,D0.envmap,D0.aomap,D0.lightmap,D0.emissivemap,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.roughnessmap,D0.metalnessmap,D0.fog,D0.lights,{emissive:{value:new u0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:d0.meshphysical_vert,fragmentShader:d0.meshphysical_frag},toon:{uniforms:l8([D0.common,D0.aomap,D0.lightmap,D0.emissivemap,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.gradientmap,D0.fog,D0.lights,{emissive:{value:new u0(0)}}]),vertexShader:d0.meshtoon_vert,fragmentShader:d0.meshtoon_frag},matcap:{uniforms:l8([D0.common,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.fog,{matcap:{value:null}}]),vertexShader:d0.meshmatcap_vert,fragmentShader:d0.meshmatcap_frag},points:{uniforms:l8([D0.points,D0.fog]),vertexShader:d0.points_vert,fragmentShader:d0.points_frag},dashed:{uniforms:l8([D0.common,D0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:d0.linedashed_vert,fragmentShader:d0.linedashed_frag},depth:{uniforms:l8([D0.common,D0.displacementmap]),vertexShader:d0.depth_vert,fragmentShader:d0.depth_frag},normal:{uniforms:l8([D0.common,D0.bumpmap,D0.normalmap,D0.displacementmap,{opacity:{value:1}}]),vertexShader:d0.meshnormal_vert,fragmentShader:d0.meshnormal_frag},sprite:{uniforms:l8([D0.sprite,D0.fog]),vertexShader:d0.sprite_vert,fragmentShader:d0.sprite_frag},background:{uniforms:{uvTransform:{value:new x0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:d0.background_vert,fragmentShader:d0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new x0}},vertexShader:d0.backgroundCube_vert,fragmentShader:d0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:d0.cube_vert,fragmentShader:d0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:d0.equirect_vert,fragmentShader:d0.equirect_frag},distance:{uniforms:l8([D0.common,D0.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:d0.distance_vert,fragmentShader:d0.distance_frag},shadow:{uniforms:l8([D0.lights,D0.fog,{color:{value:new u0(0)},opacity:{value:1}}]),vertexShader:d0.shadow_vert,fragmentShader:d0.shadow_frag}};y6.physical={uniforms:l8([y6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new x0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new x0},clearcoatNormalScale:{value:new w0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new x0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new x0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new x0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new x0},sheen:{value:0},sheenColor:{value:new u0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new x0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new x0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new x0},transmissionSamplerSize:{value:new w0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new x0},attenuationDistance:{value:0},attenuationColor:{value:new u0(0)},specularColor:{value:new u0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new x0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new x0},anisotropyVector:{value:new w0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new x0}}]),vertexShader:d0.meshphysical_vert,fragmentShader:d0.meshphysical_frag};var iJ={r:0,b:0,g:0},NH=new O8,dW=new x0;dW.set(-1,0,0,0,1,0,0,0,1);function qH(J,Q,$,Z,K,W){let X=new u0(0),U=K===!0?0:1,Y,H,N=null,F=0,D=null,O=new WeakMap,k=null;function P(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let q=A.mapping;if((q===A9||q===U9||q===A7||q===C7)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=E(C);else A=Q.get(A)}return A}function E(C){let A=C.background,q=O.get(C);if(q===void 0)q={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){q.texture.removeEventListener("dispose",q.onTextureDispose),q.texture=null,q.renderTarget.dispose(),q.renderTarget=null}},O.set(C,q);let V=C.backgroundBlurriness;if(q.texture!==A||q.version!==A.pmremVersion||q.blurriness!==V){let w=A.image;if(!(w&&(A.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;if(k===null)k=new uW(J);if(q.renderTarget=k.fromTexture(A,V,q.renderTarget),q.texture!==A){if(q.texture!==null)q.texture.removeEventListener("dispose",q.onTextureDispose);A.addEventListener("dispose",q.onTextureDispose),q.texture=A}q.version=A.pmremVersion,q.blurriness=V}return q.renderTarget.texture}function G(C){let A=!1,q=P(C);if(q===null)B(X,U);else if(q&&q.isColor)B(q,1),A=!0;let V=J.xr.getEnvironmentBlendMode();if(V==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(V==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||A)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function L(C,A){let q=P(A);if(q&&q.isCubeTexture){if(H===void 0)H=new R0(new k8(1,1,1),new r6({name:"BackgroundCubeMaterial",uniforms:f9(y6.backgroundCube.uniforms),vertexShader:y6.backgroundCube.vertexShader,fragmentShader:y6.backgroundCube.fragmentShader,side:r8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),H.geometry.deleteAttribute("normal"),H.geometry.deleteAttribute("uv"),H.onBeforeRender=function(V,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(H.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(H);if(H.material.uniforms.envMap.value=q,H.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,H.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,H.material.uniforms.backgroundRotation.value.setFromMatrix4(NH.makeRotationFromEuler(A.backgroundRotation)).transpose(),q.isRenderTargetTexture===!1)H.material.uniforms.backgroundRotation.value.premultiply(dW);if(H.material.toneMapped=a0.getTransfer(q.colorSpace)!==G8,N!==q||F!==q.version||D!==J.toneMapping)H.material.needsUpdate=!0,N=q,F=q.version,D=J.toneMapping;H.layers.enableAll(),C.unshift(H,H.geometry,H.material,0,0,null)}else if(q&&q.isTexture){if(Y===void 0)Y=new R0(new a6(2,2),new r6({name:"BackgroundMaterial",uniforms:f9(y6.background.uniforms),vertexShader:y6.background.vertexShader,fragmentShader:y6.background.fragmentShader,side:Q7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(Y);if(Y.material.uniforms.t2D.value=q,Y.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,Y.material.toneMapped=a0.getTransfer(q.colorSpace)!==G8,q.matrixAutoUpdate===!0)q.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(q.matrix),N!==q||F!==q.version||D!==J.toneMapping)Y.material.needsUpdate=!0,N=q,F=q.version,D=J.toneMapping;Y.layers.enableAll(),C.unshift(Y,Y.geometry,Y.material,0,0,null)}}function B(C,A){C.getRGB(iJ,c$(J)),$.buffers.color.setClear(iJ.r,iJ.g,iJ.b,A,W)}function z(){if(H!==void 0)H.geometry.dispose(),H.material.dispose(),H=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(O=new WeakMap,k!==null)k.dispose(),k=null}return{getClearColor:function(){return X},setClearColor:function(C,A=1){X.set(C),U=A,B(X,U)},getClearAlpha:function(){return U},setClearAlpha:function(C){U=C,B(X,U)},render:G,addToRenderList:L,dispose:z}}function FH(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=D(null),W=K,X=!1;function U(T,u,v,b,s){let e=!1,g=F(T,b,v,u);if(W!==g)W=g,H(W.object);if(e=O(T,b,v,s),e)k(T,b,v,s);if(s!==null)Q.update(s,J.ELEMENT_ARRAY_BUFFER);if(e||X){if(X=!1,z(T,u,v,b),s!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(s).buffer)}}function Y(){return J.createVertexArray()}function H(T){return J.bindVertexArray(T)}function N(T){return J.deleteVertexArray(T)}function F(T,u,v,b){let s=b.wireframe===!0,e=Z[u.id];if(e===void 0)e={},Z[u.id]=e;let g=T.isInstancedMesh===!0?T.id:0,Q0=e[g];if(Q0===void 0)Q0={},e[g]=Q0;let n=Q0[v.id];if(n===void 0)n={},Q0[v.id]=n;let t=n[s];if(t===void 0)t=D(Y()),n[s]=t;return t}function D(T){let u=[],v=[],b=[];for(let s=0;s<$;s++)u[s]=0,v[s]=0,b[s]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:u,enabledAttributes:v,attributeDivisors:b,object:T,attributes:{},index:null}}function O(T,u,v,b){let s=W.attributes,e=u.attributes,g=0,Q0=v.getAttributes();for(let n in Q0)if(Q0[n].location>=0){let A0=s[n],M0=e[n];if(M0===void 0){if(n==="instanceMatrix"&&T.instanceMatrix)M0=T.instanceMatrix;if(n==="instanceColor"&&T.instanceColor)M0=T.instanceColor}if(A0===void 0)return!0;if(A0.attribute!==M0)return!0;if(M0&&A0.data!==M0.data)return!0;g++}if(W.attributesNum!==g)return!0;if(W.index!==b)return!0;return!1}function k(T,u,v,b){let s={},e=u.attributes,g=0,Q0=v.getAttributes();for(let n in Q0)if(Q0[n].location>=0){let A0=e[n];if(A0===void 0){if(n==="instanceMatrix"&&T.instanceMatrix)A0=T.instanceMatrix;if(n==="instanceColor"&&T.instanceColor)A0=T.instanceColor}let M0={};if(M0.attribute=A0,A0&&A0.data)M0.data=A0.data;s[n]=M0,g++}W.attributes=s,W.attributesNum=g,W.index=b}function P(){let T=W.newAttributes;for(let u=0,v=T.length;u<v;u++)T[u]=0}function E(T){G(T,0)}function G(T,u){let{newAttributes:v,enabledAttributes:b,attributeDivisors:s}=W;if(v[T]=1,b[T]===0)J.enableVertexAttribArray(T),b[T]=1;if(s[T]!==u)J.vertexAttribDivisor(T,u),s[T]=u}function L(){let{newAttributes:T,enabledAttributes:u}=W;for(let v=0,b=u.length;v<b;v++)if(u[v]!==T[v])J.disableVertexAttribArray(v),u[v]=0}function B(T,u,v,b,s,e,g){if(g===!0)J.vertexAttribIPointer(T,u,v,s,e);else J.vertexAttribPointer(T,u,v,b,s,e)}function z(T,u,v,b){P();let s=b.attributes,e=v.getAttributes(),g=u.defaultAttributeValues;for(let Q0 in e){let n=e[Q0];if(n.location>=0){let t=s[Q0];if(t===void 0){if(Q0==="instanceMatrix"&&T.instanceMatrix)t=T.instanceMatrix;if(Q0==="instanceColor"&&T.instanceColor)t=T.instanceColor}if(t!==void 0){let{normalized:A0,itemSize:M0}=t,a=Q.get(t);if(a===void 0)continue;let{buffer:$0,type:z0,bytesPerElement:S0}=a,j0=z0===J.INT||z0===J.UNSIGNED_INT||t.gpuType===iQ;if(t.isInterleavedBufferAttribute){let B0=t.data,W8=B0.isInterleavedBuffer===!0?B0.stride:B0.itemSize,n0=t.offset;if(B0.isInstancedInterleavedBuffer||B0.isInstancedBufferAttribute){for(let p0=0;p0<n.locationSize;p0++)G(n.location+p0,B0.meshPerAttribute);if(T.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=B0.meshPerAttribute*B0.count}else for(let p0=0;p0<n.locationSize;p0++)E(n.location+p0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let p0=0;p0<n.locationSize;p0++)B(n.location+p0,M0/n.locationSize,z0,A0,W8*S0,(n0+M0/n.locationSize*p0)*S0,j0)}else{if(t.isInstancedBufferAttribute){for(let B0=0;B0<n.locationSize;B0++)G(n.location+B0,t.meshPerAttribute);if(T.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=t.meshPerAttribute*t.count}else for(let B0=0;B0<n.locationSize;B0++)E(n.location+B0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let B0=0;B0<n.locationSize;B0++)B(n.location+B0,M0/n.locationSize,z0,A0,M0*S0,M0/n.locationSize*B0*S0,j0)}}else if(g!==void 0){let A0=g[Q0];if(A0!==void 0)switch(A0.length){case 2:J.vertexAttrib2fv(n.location,A0);break;case 3:J.vertexAttrib3fv(n.location,A0);break;case 4:J.vertexAttrib4fv(n.location,A0);break;default:J.vertexAttrib1fv(n.location,A0)}}}}L()}function C(){w();for(let T in Z){let u=Z[T];for(let v in u){let b=u[v];for(let s in b){let e=b[s];for(let g in e)N(e[g].object),delete e[g];delete b[s]}}delete Z[T]}}function A(T){if(Z[T.id]===void 0)return;let u=Z[T.id];for(let v in u){let b=u[v];for(let s in b){let e=b[s];for(let g in e)N(e[g].object),delete e[g];delete b[s]}}delete Z[T.id]}function q(T){for(let u in Z){let v=Z[u];for(let b in v){let s=v[b];if(s[T.id]===void 0)continue;let e=s[T.id];for(let g in e)N(e[g].object),delete e[g];delete s[T.id]}}}function V(T){for(let u in Z){let v=Z[u],b=T.isInstancedMesh===!0?T.id:0,s=v[b];if(s===void 0)continue;for(let e in s){let g=s[e];for(let Q0 in g)N(g[Q0].object),delete g[Q0];delete s[e]}if(delete v[b],Object.keys(v).length===0)delete Z[u]}}function w(){if(y(),X=!0,W===K)return;W=K,H(W.object)}function y(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:U,reset:w,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:V,releaseStatesOfProgram:q,initAttributes:P,enableAttribute:E,disableUnusedAttributes:L}}function DH(J,Q,$){let Z;function K(Y){Z=Y}function W(Y,H){J.drawArrays(Z,Y,H),$.update(H,Z,1)}function X(Y,H,N){if(N===0)return;J.drawArraysInstanced(Z,Y,H,N),$.update(H,Z,N)}function U(Y,H,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,Y,0,H,0,N);let D=0;for(let O=0;O<N;O++)D+=H[O];$.update(D,Z,1)}this.setMode=K,this.render=W,this.renderInstances=X,this.renderMultiDraw=U}function EH(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let q=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function X(q){if(q!==i6&&Z.convert(q)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(q){let V=q===S6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(q!==z6&&q!==T6&&!V&&Z.convert(q)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(q){if(q==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";q="mediump"}if(q==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=$.precision!==void 0?$.precision:"highp",N=Y(H);if(N!==H)v0("WebGLRenderer:",H,"not supported, using",N,"instead."),H=N;let F=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),D=$.logarithmicDepthBuffer===!0&&F===!1;if($.reversedDepthBuffer===!0&&F===!1)v0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&F===!0)v0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),G=J.getParameter(J.MAX_VERTEX_ATTRIBS),L=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),z=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),C=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:Y,textureFormatReadable:X,textureTypeReadable:U,precision:H,logarithmicDepthBuffer:D,reversedDepthBuffer:F,maxTextures:O,maxVertexTextures:k,maxTextureSize:P,maxCubemapSize:E,maxAttributes:G,maxVertexUniforms:L,maxVaryings:B,maxFragmentUniforms:z,maxSamples:C,samples:A}}function OH(J){let Q=this,$=null,Z=0,K=!1,W=!1,X=new U6,U=new x0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(F,D){let O=F.length!==0||D||Z!==0||K;return K=D,Z=F.length,O},this.beginShadows=function(){W=!0,N(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(F,D){$=N(F,D,0)},this.setState=function(F,D,O){let{clippingPlanes:k,clipIntersection:P,clipShadows:E}=F,G=J.get(F);if(!K||k===null||k.length===0||W&&!E)if(W)N(null);else H();else{let L=W?0:Z,B=L*4,z=G.clippingState||null;Y.value=z,z=N(k,D,B,O);for(let C=0;C!==B;++C)z[C]=$[C];G.clippingState=z,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=L}};function H(){if(Y.value!==$)Y.value=$,Y.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(F,D,O,k){let P=F!==null?F.length:0,E=null;if(P!==0){if(E=Y.value,k!==!0||E===null){let G=O+P*4,L=D.matrixWorldInverse;if(U.getNormalMatrix(L),E===null||E.length<G)E=new Float32Array(G);for(let B=0,z=O;B!==P;++B,z+=4)X.copy(F[B]).applyMatrix4(L,U),X.normal.toArray(E,z),E[z+3]=X.constant}Y.value=E,Y.needsUpdate=!0}return Q.numPlanes=P,Q.numIntersection=0,E}}var BW=256,RH=3,kH=20,lW=256,cW=16,MH=3,VH=new S,LH=new u0;class rJ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qZ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:X=VH}=K,U=this._renderer;this._setSize(W);let Y=this._allocateTarget(),H=this._getSourceTarget(!0);if(Q>0)H.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:F,autoClearDepth:D,autoClearStencil:O}=U,k=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,k===null)J.background=U.getClearColor(LH);let P=new g7($,Z,H);if(P.position.copy(X),P.update(U,J),U.autoClear=N,U.autoClearColor=F,U.autoClearDepth=D,U.autoClearStencil=O,J.background=k,Q>0)H.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(BW,w7(J))}_fromTexture(J,Q){if(J.mapping===A9||J.mapping===U9)this._setSize(J.image.length===0?BW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=aJ(J,!1,!1),$=Math.log2(J)-RH;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=aJ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=zH(),this._integrationMaterial=BH();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/cW);for(let W=0;W<=$;W++){let X=rJ.lodToRoughness(W,$);if(W>$-MH)K.roughness.value=X,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let U=X>0?Math.log2(Q)+0.5*Math.log2(6/(lW*Math.pow(X,4)))+0.5:0;Z.roughness.value=X,Z.lodBias.value=U,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=AH();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function zH(){return U7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lW}u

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
	`)}function BH(){return U7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cW}},`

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
	`)}function AH(){return U7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function CH(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(D,O=!1){if(D===null||D===void 0)return null;if(O)return X(D);return W(D)}function W(D){if(D&&D.isTexture){let O=D.mapping;if(O===A7||O===C7)if(Q.has(D)){let k=Q.get(D).texture;return U(k,D.mapping)}else{let k=D.image;if(k&&k.height>0){let P=new tJ(k.height);return P.fromEquirectangularTexture(J,D),Q.set(D,P),D.addEventListener("dispose",H),U(P.texture,D.mapping)}else return null}}return D}function X(D){if(D&&D.isTexture&&D.isPMREMTexture!==!0){let O=D.mapping,k=O===A7||O===C7,P=O===A9||O===U9;if(k||P){let E=$.get(D),G=E!==void 0?E.texture.pmremVersion:0;if(D.isRenderTargetTexture&&D.pmremVersion!==G){if(Z===null)Z=new rJ(J);return E=k?Z.fromEquirectangular(D,E):Z.fromCubemap(D,E),E.texture.pmremVersion=D.pmremVersion,$.set(D,E),E.texture}else if(E!==void 0)return E.texture;else{let L=D.image;if(k&&L&&L.height>0||P&&L&&Y(L)){if(Z===null)Z=new rJ(J);return E=k?Z.fromEquirectangular(D):Z.fromCubemap(D),E.texture.pmremVersion=D.pmremVersion,$.set(D,E),D.addEventListener("dispose",N),E.texture}else return null}}}return D}function U(D,O){if(O===A7)D.mapping=A9;else if(O===C7)D.mapping=U9;return D}function Y(D){let O=0,k=6;for(let P=0;P<k;P++)if(D[P]!==void 0)O++;return O===k}function H(D){let O=D.target;O.removeEventListener("dispose",H);let k=Q.get(O);if(k!==void 0)Q.delete(O),k.dispose()}function N(D){let O=D.target;O.removeEventListener("dispose",N);let k=$.get(O);if(k!==void 0)$.delete(O),k.dispose()}function F(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:F}}function PH(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)w6("WebGLRenderer: "+Z+" extension not supported.");return K}}}function IH(J,Q,$,Z){let K={},W=new WeakMap,X=new FinalizationRegistry((k)=>delete K[k]);function U(k){Y(k.target)}function Y(k){if(k.index!==null)Q.remove(k.index);for(let E in k.attributes)Q.remove(k.attributes[E]);k.removeEventListener("dispose",U),delete K[k.id],X.unregister(k);let P=W.get(k);if(P)Q.remove(P),W.delete(k);if(Z.releaseStatesOfGeometry(k),k.isInstancedBufferGeometry===!0)delete k._maxInstanceCount;$.memory.geometries--}function H(k,P){if(K[P.id]!==void 0)return P;return P.addEventListener("dispose",U),K[P.id]=new WeakRef(P),X.register(P,P.id,P),$.memory.geometries++,P}function N(k){let P=k.attributes;for(let E in P)Q.update(P[E],J.ARRAY_BUFFER)}function F(k){let P=k.index,E=k.attributes.position,G=0;if(E===void 0)return;let L=P!==null?P.count:E.count-1,z=new(E.count>=65535?fJ:jJ)(Math.ceil(L/3)*6,1),C=z.array;if(P!==null){let q=P.array;G=P.version;for(let V=0,w=0;V<L;V+=3){let y=q[V+0],T=q[V+1],u=q[V+2];C[w++]=y,C[w++]=T,C[w++]=T,C[w++]=u,C[w++]=u,C[w++]=y}}else{G=E.version;for(let q=0,V=0;q<L;q+=3){let w=q+0,y=q+1,T=q+2;C[V++]=w,C[V++]=y,C[V++]=y,C[V++]=T,C[V++]=T,C[V++]=w}}z.version=G;let A=W.get(k);if(A)Q.remove(A);W.set(k,z)}function D(k){let P=W.get(k);if(P){let E=k.index;if(E!==null){if(P.version<E.version)F(k)}}else F(k);return W.get(k)}function O(){for(let k in K){let P=K[k].deref();if(P!==void 0)Y(P)}}return{get:H,update:N,getWireframeAttribute:D,dispose:O}}function wH(J,Q,$){let Z;function K(F){Z=F}let W,X;function U(F){W=F.type,X=F.bytesPerElement}function Y(F,D){J.drawElements(Z,D,W,F*X),$.update(D,Z,1)}function H(F,D,O){if(O===0)return;J.drawElementsInstanced(Z,D,W,F*X,O),$.update(D,Z,O)}function N(F,D,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,D,0,W,F,0,O);let P=0;for(let E=0;E<O;E++)P+=D[E];$.update(P,Z,1)}this.setMode=K,this.setIndex=U,this.render=Y,this.renderInstances=H,this.renderMultiDraw=N}function _H(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,X,U){switch($.calls++,X){case J.TRIANGLES:$.triangles+=U*(W/3);break;case J.LINES:$.lines+=U*(W/2);break;case J.LINE_STRIP:$.lines+=U*(W-1);break;case J.LINE_LOOP:$.lines+=U*W;break;case J.POINTS:$.points+=U*W;break;default:y0("WebGLInfo: Unknown draw mode:",X);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function TH(J,Q,$){let Z=new WeakMap,K=new R8;function W(X,U,Y){let H=X.morphTargetInfluences,N=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,F=N!==void 0?N.length:0,D=Z.get(U);if(D===void 0||D.count!==F){let w=function(){q.dispose(),Z.delete(U),U.removeEventListener("dispose",w)};if(D!==void 0)D.texture.dispose();let O=U.morphAttributes.position!==void 0,k=U.morphAttributes.normal!==void 0,P=U.morphAttributes.color!==void 0,E=U.morphAttributes.position||[],G=U.morphAttributes.normal||[],L=U.morphAttributes.color||[],B=0;if(O===!0)B=1;if(k===!0)B=2;if(P===!0)B=3;let z=U.attributes.position.count*B,C=1;if(z>Q.maxTextureSize)C=Math.ceil(z/Q.maxTextureSize),z=Q.maxTextureSize;let A=new Float32Array(z*C*4*F),q=new TJ(A,z,C,F);q.type=T6,q.needsUpdate=!0;let V=B*4;for(let y=0;y<F;y++){let T=E[y],u=G[y],v=L[y],b=z*C*4*y;for(let s=0;s<T.count;s++){let e=s*V;if(O===!0)K.fromBufferAttribute(T,s),A[b+e+0]=K.x,A[b+e+1]=K.y,A[b+e+2]=K.z,A[b+e+3]=0;if(k===!0)K.fromBufferAttribute(u,s),A[b+e+4]=K.x,A[b+e+5]=K.y,A[b+e+6]=K.z,A[b+e+7]=0;if(P===!0)K.fromBufferAttribute(v,s),A[b+e+8]=K.x,A[b+e+9]=K.y,A[b+e+10]=K.z,A[b+e+11]=v.itemSize===4?K.w:1}}D={count:F,texture:q,size:new w0(z,C)},Z.set(U,D),U.addEventListener("dispose",w)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let O=0;for(let P=0;P<H.length;P++)O+=H[P];let k=U.morphTargetsRelative?1:1-O;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",k),Y.getUniforms().setValue(J,"morphTargetInfluences",H)}Y.getUniforms().setValue(J,"morphTargetsTexture",D.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",D.size)}return{update:W}}function SH(J,Q,$,Z,K){let W=new WeakMap;function X(H){let N=K.render.frame,F=H.geometry,D=Q.get(H,F);if(W.get(D)!==N)Q.update(D),W.set(D,N);if(H.isInstancedMesh){if(H.hasEventListener("dispose",Y)===!1)H.addEventListener("dispose",Y);if(W.get(H)!==N){if($.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)$.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,N)}}if(H.isSkinnedMesh){let O=H.skeleton;if(W.get(O)!==N)O.update(),W.set(O,N)}return D}function U(){W=new WeakMap}function Y(H){let N=H.target;if(N.removeEventListener("dispose",Y),Z.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:X,dispose:U}}var jH={[mQ]:"LINEAR_TONE_MAPPING",[uQ]:"REINHARD_TONE_MAPPING",[dQ]:"CINEON_TONE_MAPPING",[B7]:"ACES_FILMIC_TONE_MAPPING",[cQ]:"AGX_TONE_MAPPING",[nQ]:"NEUTRAL_TONE_MAPPING",[lQ]:"CUSTOM_TONE_MAPPING"};function fH(J,Q,$,Z,K,W){let X=new N6(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,Y=null,H=null,N=new t8;N.setAttribute("position",new U8([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new U8([0,2,0,0,2,0],2));let F=new n$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),D=new R0(N,F),O=new lJ(-1,1,1,-1,0,1),k=null,P=null,E=!1,G,L=null,B=[],z=!1,C=performance.now();this.setSize=function(A,q){if(X.setSize(A,q),U!==null)U.setSize(A,q);if(Y!==null)Y.setSize(A,q);for(let V=0;V<B.length;V++){let w=B[V];if(w.setSize)w.setSize(A,q)}},this.setEffects=function(A){B=A,z=B.length>0&&B[0].isRenderPass===!0;let{width:q,height:V}=X;if(B.length>0&&U===null)U=new N6(q,V,{type:S6,depthBuffer:!1,stencilBuffer:!1}),Y=new N6(q,V,{type:S6,depthBuffer:!1,stencilBuffer:!1});let w=K===!0&&B.some((y)=>y.needsDepthTexture===!0);if(w!==(X.depthTexture!==null)){if(w===!0&&H===null){if(H=new G9(q,V),W===!0)H.format=o6,H.type=C9}X.dispose(),X.depthTexture=w?H:null,X.resolveDepthBuffer=w,X.storeMultisampledDepthBuffer=w}for(let y=0;y<B.length;y++){let T=B[y];if(T.setSize)T.setSize(q,V);if(w&&T.needsDepthTexture===!0&&T.setDepthTexture)T.setDepthTexture(H)}},this.begin=function(A,q){if(E)return!1;if(A.toneMapping===_6&&B.length===0)return!1;if(L=q,q!==null){let{width:V,height:w}=q;if(X.width!==V||X.height!==w)this.setSize(V,w)}if(z===!1)A.setRenderTarget(X);return G=A.toneMapping,A.toneMapping=_6,!0},this.hasRenderPass=function(){return z},this.end=function(A){A.toneMapping=G,E=!0;let q=performance.now(),V=(q-C)/1000;C=q;let w=X,y=U;for(let T=0;T<B.length;T++){let u=B[T];if(u.enabled===!1)continue;if(u.render(A,y,w,V),u.needsSwap!==!1)w=y,y=y===U?Y:U}if(k!==A.outputColorSpace||P!==A.toneMapping){if(k=A.outputColorSpace,P=A.toneMapping,F.defines={},a0.getTransfer(k)===G8)F.defines.SRGB_TRANSFER="";let T=jH[P];if(T)F.defines[T]="";F.needsUpdate=!0}F.uniforms.tDiffuse.value=w.texture,A.setRenderTarget(L),A.render(D,O),L=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){if(X.dispose(),U!==null)U.dispose();if(Y!==null)Y.dispose();if(H!==null)H.dispose();N.dispose(),F.dispose()}}var nW=new v8,sW=new G9(1,1),iW=new hJ(1),oW=new TJ,aW=new d$,rW=new vJ,AW=[],CW=[],PW=new Float32Array(16),IW=new Float32Array(9),wW=new Float32Array(4);function Y7(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=AW[K];if(W===void 0)W=new Float32Array(K),AW[K]=W;if(Q!==0){Z.toArray(W,0);for(let X=1,U=0;X!==Q;++X)U+=$,J[X].toArray(W,U)}return W}function w8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function _8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function eJ(J,Q){let $=CW[Q];if($===void 0)$=new Int32Array(Q),CW[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function yH(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function vH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(w8($,Q))return;J.uniform2fv(this.addr,Q),_8($,Q)}}function bH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(w8($,Q))return;J.uniform3fv(this.addr,Q),_8($,Q)}}function hH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(w8($,Q))return;J.uniform4fv(this.addr,Q),_8($,Q)}}function xH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(w8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),_8($,Q)}else{if(w8($,Z))return;wW.set(Z),J.uniformMatrix2fv(this.addr,!1,wW),_8($,Z)}}function gH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(w8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),_8($,Q)}else{if(w8($,Z))return;IW.set(Z),J.uniformMatrix3fv(this.addr,!1,IW),_8($,Z)}}function pH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(w8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),_8($,Q)}else{if(w8($,Z))return;PW.set(Z),J.uniformMatrix4fv(this.addr,!1,PW),_8($,Z)}}function mH(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function uH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(w8($,Q))return;J.uniform2iv(this.addr,Q),_8($,Q)}}function dH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(w8($,Q))return;J.uniform3iv(this.addr,Q),_8($,Q)}}function lH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(w8($,Q))return;J.uniform4iv(this.addr,Q),_8($,Q)}}function cH(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function nH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(w8($,Q))return;J.uniform2uiv(this.addr,Q),_8($,Q)}}function sH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(w8($,Q))return;J.uniform3uiv(this.addr,Q),_8($,Q)}}function iH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(w8($,Q))return;J.uniform4uiv(this.addr,Q),_8($,Q)}}function JQ(J){if(J.version===0)J.compareFunction=v$,J.needsUpdate=!0;return J}function oH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=JQ(sW);else W=nW;$.setTexture2D(Q||W,K)}function aH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||aW,K)}function rH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=JQ(iW);else W=rW;$.setTextureCube(Q||W,K)}function tH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||oW,K)}function eH(J){switch(J){case 5126:return yH;case 35664:return vH;case 35665:return bH;case 35666:return hH;case 35674:return xH;case 35675:return gH;case 35676:return pH;case 5124:case 35670:return mH;case 35667:case 35671:return uH;case 35668:case 35672:return dH;case 35669:case 35673:return lH;case 5125:return cH;case 36294:return nH;case 36295:return sH;case 36296:return iH;case 35678:case 36198:case 36298:case 36306:case 35682:return oH;case 35679:case 36299:case 36307:return aH;case 35680:case 36300:case 36308:case 36293:return rH;case 36289:case 36303:case 36311:case 36292:return tH}}function J1(J,Q){J.uniform1fv(this.addr,Q)}function Q1(J,Q){let $=Y7(Q,this.size,2);J.uniform2fv(this.addr,$)}function $1(J,Q){let $=Y7(Q,this.size,3);J.uniform3fv(this.addr,$)}function Z1(J,Q){let $=Y7(Q,this.size,4);J.uniform4fv(this.addr,$)}function K1(J,Q){let $=Y7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function W1(J,Q){let $=Y7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function X1(J,Q){let $=Y7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function U1(J,Q){J.uniform1iv(this.addr,Q)}function Y1(J,Q){J.uniform2iv(this.addr,Q)}function H1(J,Q){J.uniform3iv(this.addr,Q)}function G1(J,Q){J.uniform4iv(this.addr,Q)}function N1(J,Q){J.uniform1uiv(this.addr,Q)}function q1(J,Q){J.uniform2uiv(this.addr,Q)}function F1(J,Q){J.uniform3uiv(this.addr,Q)}function D1(J,Q){J.uniform4uiv(this.addr,Q)}function E1(J,Q,$){let Z=this.cache,K=Q.length,W=eJ($,K);if(!w8(Z,W))J.uniform1iv(this.addr,W),_8(Z,W);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=JQ(sW);else X=nW;for(let U=0;U!==K;++U)$.setTexture2D(Q[U]||X,W[U])}function O1(J,Q,$){let Z=this.cache,K=Q.length,W=eJ($,K);if(!w8(Z,W))J.uniform1iv(this.addr,W),_8(Z,W);for(let X=0;X!==K;++X)$.setTexture3D(Q[X]||aW,W[X])}function R1(J,Q,$){let Z=this.cache,K=Q.length,W=eJ($,K);if(!w8(Z,W))J.uniform1iv(this.addr,W),_8(Z,W);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=JQ(iW);else X=rW;for(let U=0;U!==K;++U)$.setTextureCube(Q[U]||X,W[U])}function k1(J,Q,$){let Z=this.cache,K=Q.length,W=eJ($,K);if(!w8(Z,W))J.uniform1iv(this.addr,W),_8(Z,W);for(let X=0;X!==K;++X)$.setTexture2DArray(Q[X]||oW,W[X])}function M1(J){switch(J){case 5126:return J1;case 35664:return Q1;case 35665:return $1;case 35666:return Z1;case 35674:return K1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return U1;case 35667:case 35671:return Y1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return N1;case 36294:return q1;case 36295:return F1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return k1}}class tW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=eH(Q.type)}}class eW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=M1(Q.type)}}class JX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let X=Z[K];X.setValue(J,Q[X.id],$)}}}var HZ=/(\w+)(\])?(\[|\.)?/g;function _W(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function V1(J,Q,$){let Z=J.name,K=Z.length;HZ.lastIndex=0;while(!0){let W=HZ.exec(Z),X=HZ.lastIndex,U=W[1],Y=W[2]==="]",H=W[3];if(Y)U=U|0;if(H===void 0||H==="["&&X+2===K){_W($,H===void 0?new tW(U,J,Q):new eW(U,J,Q));break}else{let F=$.map[U];if(F===void 0)F=new JX(U),_W($,F);$=F}}}class d7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let X=J.getActiveUniform(Q,W),U=J.getUniformLocation(Q,X.name);V1(X,U,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let X=Q[K],U=$[X.id];if(U.needsUpdate!==!1)X.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function TW(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var L1=37297,z1=0;function B1(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let X=K;X<W;X++){let U=X+1;Z.push(`${U===Q?">":" "} ${U}: ${$[X]}`)}return Z.join(`
`)}var SW=new x0;function A1(J){a0._getMatrix(SW,a0.workingColorSpace,J);let Q=`mat3( ${SW.elements.map(($)=>$.toFixed(4))} )`;switch(a0.getTransfer(J)){case j$:return[Q,"LinearTransferOETF"];case G8:return[Q,"sRGBTransferOETF"];default:return v0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function jW(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let X=/ERROR: 0:(\d+)/.exec(W);if(X){let U=parseInt(X[1]);return $.toUpperCase()+`

`+W+`

`+B1(J.getShaderSource(Q),U)}else return W}function C1(J,Q){let $=A1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P1={[mQ]:"Linear",[uQ]:"Reinhard",[dQ]:"Cineon",[B7]:"ACESFilmic",[cQ]:"AgX",[nQ]:"Neutral",[lQ]:"Custom"};function I1(J,Q){let $=P1[Q];if($===void 0)return v0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var oJ=new S;function w1(){a0.getLuminanceCoefficients(oJ);let J=oJ.x.toFixed(4),Q=oJ.y.toFixed(4),$=oJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function _1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(u7).join(`
`)}function T1(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function S1(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),X=W.name,U=1;if(W.type===J.FLOAT_MAT2)U=2;if(W.type===J.FLOAT_MAT3)U=3;if(W.type===J.FLOAT_MAT4)U=4;$[X]={type:W.type,location:J.getAttribLocation(Q,X),locationSize:U}}return $}function u7(J){return J!==""}function fW(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function yW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function NZ(J){return J.replace(j1,f1)}function f1(J,Q){let $=d0[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return NZ($)}var y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vW(J){return J.replace(y1,v1)}function v1(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function bW(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var b1={[L7]:"SHADOWMAP_TYPE_PCF",[J7]:"SHADOWMAP_TYPE_VSM"};function h1(J){return b1[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x1={[U9]:"ENVMAP_MODE_REFRACTION"};function g1(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return x1[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p1={[uK]:"ENVMAP_BLENDING_MULTIPLY",[dK]:"ENVMAP_BLENDING_MIX",[lK]:"ENVMAP_BLENDING_ADD"};function m1(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return p1[J.combine]||"ENVMAP_BLENDING_NONE"}function u1(J,Q,$,Z){let K=J.getContext(),W=$.defines,X=$.vertexShader,U=$.fragmentShader,Y=h1($),H=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=g1($),F=m1($),D=_1($),O=T1(W),k=K.createProgram(),P,E,G=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(P=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(u7).join(`
`),P.length>0)P+=`
`;if(E=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(u7).join(`
`),E.length>0)E+=`
`}else P=[bW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(u7).join(`
`),E=[bW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+H:"",$.envMap?"#define "+N:"",$.envMap?"#define "+F:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==_6?"#define TONE_MAPPING":"",$.toneMapping!==_6?d0.tonemapping_pars_fragment:"",$.toneMapping!==_6?I1("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",d0.colorspace_pars_fragment,C1("linearToOutputTexel",$.outputColorSpace),w1(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(u7).join(`
`);if(X=NZ(X),X=fW(X,$),X=yW(X,$),U=NZ(U),U=fW(U,$),U=yW(U,$),X=vW(X),U=vW(U),$.isRawShaderMaterial!==!0)G=`#version 300 es
`,P=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,E=["#define varying in",$.glslVersion===b$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===b$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let L=G+P+X,B=G+E+U,z=TW(K,K.VERTEX_SHADER,L),C=TW(K,K.FRAGMENT_SHADER,B);if(K.attachShader(k,z),K.attachShader(k,C),$.index0AttributeName!==void 0)K.bindAttribLocation(k,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(k,0,"position");K.linkProgram(k);function A(y){if(J.debug.checkShaderErrors){let T=K.getProgramInfoLog(k)||"",u=K.getShaderInfoLog(z)||"",v=K.getShaderInfoLog(C)||"",b=T.trim(),s=u.trim(),e=v.trim(),g=!0,Q0=!0;if(K.getProgramParameter(k,K.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,k,z,C);else{let n=jW(K,z,"vertex"),t=jW(K,C,"fragment");y0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(k,K.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+b+`
`+n+`
`+t)}else if(b!=="")v0("WebGLProgram: Program Info Log:",b);else if(s===""||e==="")Q0=!1;if(Q0)y.diagnostics={runnable:g,programLog:b,vertexShader:{log:s,prefix:P},fragmentShader:{log:e,prefix:E}}}K.deleteShader(z),K.deleteShader(C),q=new d7(K,k),V=S1(K,k)}let q;this.getUniforms=function(){if(q===void 0)A(this);return q};let V;this.getAttributes=function(){if(V===void 0)A(this);return V};let w=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=K.getProgramParameter(k,L1);return w},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(k),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=z1++,this.cacheKey=Q,this.usedTimes=1,this.program=k,this.vertexShader=z,this.fragmentShader=C,this}var d1=0;class QX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new $X(J),Q.set(J,$);return $}}class $X{constructor(J){this.id=d1++,this.code=J,this.usedTimes=0}}function l1(J){return J===I9||J===IJ||J===wJ}function c1(J,Q,$,Z,K,W){let X=new T7,U=new QX,Y=new Set,H=[],N=new Map,F=Z.logarithmicDepthBuffer,D={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(q){if(Y.add(q),q===0)return"uv";return`uv${q}`}function k(q,V,w,y,T,u){let v=y.fog,b=T.geometry,s=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?y.environment:null,e=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,g=Q.get(q.envMap||s,e),Q0=D[q.type],n=Z.precision;if(q.precision!==null){if(n=Z.getMaxPrecision(q.precision),n!==q.precision)v0("WebGLProgram.getParameters:",q.precision,"not supported, using",n,"instead.")}let t=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,A0=t!==void 0?t.length:0,M0=0;if(b.morphAttributes.position!==void 0)M0=1;if(b.morphAttributes.normal!==void 0)M0=2;if(b.morphAttributes.color!==void 0)M0=3;let a,$0,z0,S0;if(Q0){let F0=y6[Q0];a=F0.vertexShader,$0=F0.fragmentShader}else{a=q.vertexShader,$0=q.fragmentShader;let F0=U.getVertexShaderStage(q),l0=U.getFragmentShaderStage(q);U.update(q,F0,l0),z0=F0.id,S0=l0.id}let j0=J.getRenderTarget(),B0=J.state.buffers.depth.getReversed(),W8=T.isInstancedMesh===!0,n0=T.isBatchedMesh===!0,p0=!!q.map,D8=!!q.matcap,Q8=!!g,L8=Q8&&g.isPMREMTexture===!0,B8=!!q.aoMap,f8=!!q.lightMap,D6=!!q.bumpMap&&q.wireframe===!1,z8=!!q.normalMap,y8=!!q.displacementMap,J6=!!q.emissiveMap,n8=!!q.metalnessMap,E6=!!q.roughnessMap,f=q.anisotropy>0,O6=q.clearcoat>0,Y8=q.diffuseRoughness>0,S8=q.dispersion>0,G0=q.retroreflectivity>0,N8=q.iridescence>0,b0=q.sheen>0,g0=q.transmission>0,x8=f&&!!q.anisotropyMap,I=O6&&!!q.clearcoatMap,R=O6&&!!q.clearcoatNormalMap,h=O6&&!!q.clearcoatRoughnessMap,J0=Y8&&!!q.diffuseRoughnessMap,o=N8&&!!q.iridescenceMap,K0=N8&&!!q.iridescenceThicknessMap,U0=b0&&!!q.sheenColorMap,l=b0&&!!q.sheenRoughnessMap,i=!!q.specularMap,X0=!!q.specularColorMap,_0=!!q.specularIntensityMap,_=g0&&!!q.transmissionMap,c=g0&&!!q.thicknessMap,r=!!q.gradientMap,Z0=!!q.alphaMap,q0=q.alphaTest>0,E0=!!q.alphaHash,k0=!!q.extensions,W0=_6;if(q.toneMapped){if(j0===null||j0.isXRRenderTarget===!0)W0=J.toneMapping}let m0=L8?g.isCompressedCubeTexture?g.image[0].mipmaps:g.mipmaps:null,P0={shaderID:Q0,shaderType:q.type,shaderName:q.name,vertexShader:a,fragmentShader:$0,defines:q.defines,customVertexShaderID:z0,customFragmentShaderID:S0,isRawShaderMaterial:q.isRawShaderMaterial===!0,glslVersion:q.glslVersion,precision:n,batching:n0,batchingColor:n0&&T._colorsTexture!==null,instancing:W8,instancingColor:W8&&T.instanceColor!==null,instancingMorph:W8&&T.morphTexture!==null,outputColorSpace:j0===null?J.outputColorSpace:j0.isXRRenderTarget===!0?j0.texture.colorSpace:a0.workingColorSpace,alphaToCoverage:!!q.alphaToCoverage,map:p0,matcap:D8,envMap:Q8,envMapMode:Q8&&g.mapping,envMapPMREM:L8,envMapMaxLod:L8?m0.length-1:null,envMapSize:L8?m0[0].width:null,aoMap:B8,lightMap:f8,bumpMap:D6,normalMap:z8,displacementMap:y8,emissiveMap:J6,normalMapObjectSpace:z8&&q.normalMapType===JW,normalMapTangentSpace:z8&&q.normalMapType===T$,packedNormalMap:z8&&q.normalMapType===T$&&l1(q.normalMap.format),metalnessMap:n8,roughnessMap:E6,anisotropy:f,anisotropyMap:x8,clearcoat:O6,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:h,diffuseRoughness:Y8,diffuseRoughnessMap:J0,dispersion:S8,retroreflection:G0,iridescence:N8,iridescenceMap:o,iridescenceThicknessMap:K0,sheen:b0,sheenColorMap:U0,sheenRoughnessMap:l,specularMap:i,specularColorMap:X0,specularIntensityMap:_0,transmission:g0,transmissionMap:_,thicknessMap:c,gradientMap:r,opaque:q.transparent===!1&&q.blending===z7&&q.alphaToCoverage===!1,alphaMap:Z0,alphaTest:q0,alphaHash:E0,combine:q.combine,mapUv:p0&&O(q.map.channel),aoMapUv:B8&&O(q.aoMap.channel),lightMapUv:f8&&O(q.lightMap.channel),bumpMapUv:D6&&O(q.bumpMap.channel),normalMapUv:z8&&O(q.normalMap.channel),displacementMapUv:y8&&O(q.displacementMap.channel),emissiveMapUv:J6&&O(q.emissiveMap.channel),metalnessMapUv:n8&&O(q.metalnessMap.channel),roughnessMapUv:E6&&O(q.roughnessMap.channel),anisotropyMapUv:x8&&O(q.anisotropyMap.channel),clearcoatMapUv:I&&O(q.clearcoatMap.channel),clearcoatNormalMapUv:R&&O(q.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:h&&O(q.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J0&&O(q.diffuseRoughnessMap.channel),iridescenceMapUv:o&&O(q.iridescenceMap.channel),iridescenceThicknessMapUv:K0&&O(q.iridescenceThicknessMap.channel),sheenColorMapUv:U0&&O(q.sheenColorMap.channel),sheenRoughnessMapUv:l&&O(q.sheenRoughnessMap.channel),specularMapUv:i&&O(q.specularMap.channel),specularColorMapUv:X0&&O(q.specularColorMap.channel),specularIntensityMapUv:_0&&O(q.specularIntensityMap.channel),transmissionMapUv:_&&O(q.transmissionMap.channel),thicknessMapUv:c&&O(q.thicknessMap.channel),alphaMapUv:Z0&&O(q.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(z8||f),vertexNormals:!!b.attributes.normal,vertexColors:q.vertexColors,vertexAlphas:q.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!b.attributes.uv&&(p0||Z0),fog:!!v,useFog:q.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:q.wireframe===!1&&(q.flatShading===!0||b.attributes.normal===void 0&&z8===!1&&(q.isMeshLambertMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isMeshPhysicalMaterial)),sizeAttenuation:q.sizeAttenuation===!0,logarithmicDepthBuffer:F,reversedDepthBuffer:B0,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:A0,morphTextureStride:M0,numSunLights:V.sun.length,numDirLights:V.directional.length,numPointLights:V.point.length,numSpotLights:V.spot.length,numSpotLightMaps:V.spotLightMap.length,numRectAreaLights:V.rectArea.length,numHemiLights:V.hemi.length,numSunLightShadows:V.sunShadowMap.length,numDirLightShadows:V.directionalShadowMap.length,numPointLightShadows:V.pointShadowMap.length,numSpotLightShadows:V.spotShadowMap.length,numSpotLightShadowsWithMaps:V.numSpotLightShadowsWithMaps,numLightProbeGrids:u.filter((F0)=>F0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:q.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:W0,decodeVideoTexture:p0&&q.map.isVideoTexture===!0&&a0.getTransfer(q.map.colorSpace)===G8,decodeVideoTextureEmissive:J6&&q.emissiveMap.isVideoTexture===!0&&a0.getTransfer(q.emissiveMap.colorSpace)===G8,premultipliedAlpha:q.premultipliedAlpha,doubleSided:q.side===Y6,flipSided:q.side===r8,useDepthPacking:q.depthPacking>=0,depthPacking:q.depthPacking||0,index0AttributeName:q.index0AttributeName,extensionClipCullDistance:k0&&q.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k0&&q.extensions.multiDraw===!0||n0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:q.customProgramCacheKey()};return P0.vertexUv1s=Y.has(1),P0.vertexUv2s=Y.has(2),P0.vertexUv3s=Y.has(3),Y.clear(),P0}function P(q){let V=[];if(q.shaderID)V.push(q.shaderID);else V.push(q.customVertexShaderID),V.push(q.customFragmentShaderID);if(q.defines!==void 0)for(let w in q.defines)V.push(w),V.push(q.defines[w]);if(q.isRawShaderMaterial===!1)E(V,q),G(V,q);return V.push(q.customProgramCacheKey),V.join()}function E(q,V){q.push(V.precision),q.push(V.outputColorSpace),q.push(V.envMapMode),q.push(V.envMapPMREM),q.push(V.envMapMaxLod),q.push(V.envMapSize),q.push(V.mapUv),q.push(V.alphaMapUv),q.push(V.lightMapUv),q.push(V.aoMapUv),q.push(V.bumpMapUv),q.push(V.normalMapUv),q.push(V.displacementMapUv),q.push(V.emissiveMapUv),q.push(V.metalnessMapUv),q.push(V.roughnessMapUv),q.push(V.anisotropyMapUv),q.push(V.clearcoatMapUv),q.push(V.clearcoatNormalMapUv),q.push(V.clearcoatRoughnessMapUv),q.push(V.diffuseRoughnessMapUv),q.push(V.iridescenceMapUv),q.push(V.iridescenceThicknessMapUv),q.push(V.sheenColorMapUv),q.push(V.sheenRoughnessMapUv),q.push(V.specularMapUv),q.push(V.specularColorMapUv),q.push(V.specularIntensityMapUv),q.push(V.transmissionMapUv),q.push(V.thicknessMapUv),q.push(V.combine),q.push(V.fogExp2),q.push(V.sizeAttenuation),q.push(V.morphTargetsCount),q.push(V.numSunLights),q.push(V.numDirLights),q.push(V.numPointLights),q.push(V.numSpotLights),q.push(V.numSpotLightMaps),q.push(V.numHemiLights),q.push(V.numRectAreaLights),q.push(V.numSunLightShadows),q.push(V.numDirLightShadows),q.push(V.numPointLightShadows),q.push(V.numSpotLightShadows),q.push(V.numSpotLightShadowsWithMaps),q.push(V.numLightProbeGrids),q.push(V.shadowMapType),q.push(V.toneMapping),q.push(V.numClippingPlanes),q.push(V.numClipIntersection),q.push(V.depthPacking)}function G(q,V){if(X.disableAll(),V.instancing)X.enable(0);if(V.instancingColor)X.enable(1);if(V.instancingMorph)X.enable(2);if(V.matcap)X.enable(3);if(V.envMap)X.enable(4);if(V.normalMapObjectSpace)X.enable(5);if(V.normalMapTangentSpace)X.enable(6);if(V.clearcoat)X.enable(7);if(V.iridescence)X.enable(8);if(V.alphaTest)X.enable(9);if(V.vertexColors)X.enable(10);if(V.vertexAlphas)X.enable(11);if(V.vertexUv1s)X.enable(12);if(V.vertexUv2s)X.enable(13);if(V.vertexUv3s)X.enable(14);if(V.vertexTangents)X.enable(15);if(V.anisotropy)X.enable(16);if(V.alphaHash)X.enable(17);if(V.batching)X.enable(18);if(V.dispersion)X.enable(19);if(V.retroreflection)X.enable(24);if(V.diffuseRoughness)X.enable(25);if(V.batchingColor)X.enable(20);if(V.gradientMap)X.enable(21);if(V.packedNormalMap)X.enable(22);if(V.vertexNormals)X.enable(23);if(q.push(X.mask),X.disableAll(),V.fog)X.enable(0);if(V.useFog)X.enable(1);if(V.flatShading)X.enable(2);if(V.logarithmicDepthBuffer)X.enable(3);if(V.reversedDepthBuffer)X.enable(4);if(V.skinning)X.enable(5);if(V.morphTargets)X.enable(6);if(V.morphNormals)X.enable(7);if(V.morphColors)X.enable(8);if(V.premultipliedAlpha)X.enable(9);if(V.shadowMapEnabled)X.enable(10);if(V.doubleSided)X.enable(11);if(V.flipSided)X.enable(12);if(V.useDepthPacking)X.enable(13);if(V.dithering)X.enable(14);if(V.transmission)X.enable(15);if(V.sheen)X.enable(16);if(V.opaque)X.enable(17);if(V.pointsUvs)X.enable(18);if(V.decodeVideoTexture)X.enable(19);if(V.decodeVideoTextureEmissive)X.enable(20);if(V.alphaToCoverage)X.enable(21);if(V.numLightProbeGrids>0)X.enable(22);if(V.hasPositionAttribute)X.enable(23);q.push(X.mask)}function L(q){let V=D[q.type],w;if(V){let y=y6[V];w=FW.clone(y.uniforms)}else w=q.uniforms;return w}function B(q,V){let w=N.get(V);if(w!==void 0)++w.usedTimes;else w=new u1(J,V,q,K),H.push(w),N.set(V,w);return w}function z(q){if(--q.usedTimes===0){let V=H.indexOf(q);H[V]=H[H.length-1],H.pop(),N.delete(q.cacheKey),q.destroy()}}function C(q){U.remove(q)}function A(){U.dispose()}return{getParameters:k,getProgramCacheKey:P,getUniforms:L,acquireProgram:B,releaseProgram:z,releaseShaderCache:C,programs:H,dispose:A}}function n1(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let U=J.get(X);if(U===void 0)U={},J.set(X,U);return U}function Z(X){J.delete(X)}function K(X,U,Y){J.get(X)[U]=Y}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function s1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function hW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function xW(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function X(D){let O=0;if(D.isInstancedMesh)O+=2;if(D.isSkinnedMesh)O+=1;return O}function U(D,O,k,P,E,G){let L=J[Q];if(L===void 0)L={id:D.id,object:D,geometry:O,material:k,materialVariant:X(D),groupOrder:P,renderOrder:D.renderOrder,z:E,group:G},J[Q]=L;else L.id=D.id,L.object=D,L.geometry=O,L.material=k,L.materialVariant=X(D),L.groupOrder=P,L.renderOrder=D.renderOrder,L.z=E,L.group=G;return Q++,L}function Y(D,O,k,P,E,G,L){if(L.reversedDepth===!0)E=-E;let B=U(D,O,k,P,E,G);if(k.transmission>0)Z.push(B);else if(k.transparent===!0)K.push(B);else $.push(B)}function H(D,O,k,P,E,G){let L=U(D,O,k,P,E,G);if(k.transmission>0)Z.unshift(L);else if(k.transparent===!0)K.unshift(L);else $.unshift(L)}function N(D,O){if($.length>1)$.sort(D||s1);if(Z.length>1)Z.sort(O||hW);if(K.length>1)K.sort(O||hW)}function F(){for(let D=Q,O=J.length;D<O;D++){let k=J[D];if(k.id===null)break;k.id=null,k.object=null,k.geometry=null,k.material=null,k.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:Y,unshift:H,finish:F,sort:N}}function i1(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),X;if(W===void 0)X=new xW,J.set(Z,[X]);else if(K>=W.length)X=new xW,W.push(X);else X=W[K];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function o1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new S,color:new u0};break;case"SpotLight":$={position:new S,direction:new S,color:new u0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new S,color:new u0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new S,skyColor:new u0,groundColor:new u0};break;case"RectAreaLight":$={color:new u0,position:new S,halfWidth:new S,halfHeight:new S};break}return J[Q.id]=$,$}}}function a1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new w0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new w0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new w0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var r1=0;function t1(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function e1(J){let Q=new o1,$=a1(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new S,W=new O8,X=new O8;function U(H){let N=0,F=0,D=0,O=0,k=0,P=0,E=0,G=0,L=0,B=0,z=0,C=0,A=0,q=0,V=0,w=0;H.sort(t1);for(let T=0,u=H.length;T<u;T++){let v=H[T],b=v.color,s=v.intensity,e=v.distance,g=null;if(v.shadow&&v.shadow.map)if(v.shadow.map.texture.format===I9)g=v.shadow.map.texture;else g=v.shadow.map.depthTexture||v.shadow.map.texture;if(v.isAmbientLight)N+=b.r*s,F+=b.g*s,D+=b.b*s;else if(v.isSunLight){let Q0=Q.get(v);if(Q0.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let n=v.shadow,t=$.get(v);t.shadowIntensity=n.intensity,t.shadowBias=n.bias,t.shadowNormalBias=n.normalBias,t.shadowRadius=n.radius,t.shadowMapSize.copy(n.mapSize).multiply(n.getFrameExtents()),Z.sunShadow[k]=t,Z.sunShadowMap[k]=g;let A0=n.getViewportCount();for(let M0=0;M0<A0;M0++)Z.sunShadowMatrix[P+M0]=n.getMatrix(M0),Z.sunShadowCascade[P+M0]=n._cascadeData[M0];P+=A0,k++}Z.sun[O]=Q0,O++}else if(v.isDirectionalLight){let Q0=Q.get(v);if(Q0.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let n=v.shadow,t=$.get(v);t.shadowIntensity=n.intensity,t.shadowBias=n.bias,t.shadowNormalBias=n.normalBias,t.shadowRadius=n.radius,t.shadowMapSize=n.mapSize,Z.directionalShadow[E]=t,Z.directionalShadowMap[E]=g,Z.directionalShadowMatrix[E]=v.shadow.matrix,C++}Z.directional[E]=Q0,E++}else if(v.isSpotLight){let Q0=Q.get(v);Q0.position.setFromMatrixPosition(v.matrixWorld),Q0.color.copy(b).multiplyScalar(s),Q0.distance=e,Q0.coneCos=Math.cos(v.angle),Q0.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),Q0.decay=v.decay,Z.spot[L]=Q0;let n=v.shadow;if(v.map){if(Z.spotLightMap[V]=v.map,V++,n.updateMatrices(v),v.castShadow)w++}if(Z.spotLightMatrix[L]=n.matrix,v.castShadow){let t=$.get(v);t.shadowIntensity=n.intensity,t.shadowBias=n.bias,t.shadowNormalBias=n.normalBias,t.shadowRadius=n.radius,t.shadowMapSize=n.mapSize,Z.spotShadow[L]=t,Z.spotShadowMap[L]=g,q++}L++}else if(v.isRectAreaLight){let Q0=Q.get(v);Q0.color.copy(b).multiplyScalar(s),Q0.halfWidth.set(v.width*0.5,0,0),Q0.halfHeight.set(0,v.height*0.5,0),Z.rectArea[B]=Q0,B++}else if(v.isPointLight){let Q0=Q.get(v);if(Q0.color.copy(v.color).multiplyScalar(v.intensity),Q0.distance=v.distance,Q0.decay=v.decay,v.castShadow){let n=v.shadow,t=$.get(v);t.shadowIntensity=n.intensity,t.shadowBias=n.bias,t.shadowNormalBias=n.normalBias,t.shadowRadius=n.radius,t.shadowMapSize=n.mapSize,t.shadowCameraNear=n.camera.near,t.shadowCameraFar=n.camera.far,Z.pointShadow[G]=t,Z.pointShadowMap[G]=g,Z.pointShadowMatrix[G]=v.shadow.matrix,A++}Z.point[G]=Q0,G++}else if(v.isHemisphereLight){let Q0=Q.get(v);Q0.skyColor.copy(v.color).multiplyScalar(s),Q0.groundColor.copy(v.groundColor).multiplyScalar(s),Z.hemi[z]=Q0,z++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=D0.LTC_FLOAT_1,Z.rectAreaLTC2=D0.LTC_FLOAT_2;else Z.rectAreaLTC1=D0.LTC_HALF_1,Z.rectAreaLTC2=D0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=F,Z.ambient[2]=D;let y=Z.hash;if(y.sunLength!==O||y.directionalLength!==E||y.pointLength!==G||y.spotLength!==L||y.rectAreaLength!==B||y.hemiLength!==z||y.numSunShadows!==k||y.numDirectionalShadows!==C||y.numPointShadows!==A||y.numSpotShadows!==q||y.numSpotMaps!==V)Z.sun.length=O,Z.directional.length=E,Z.spot.length=L,Z.rectArea.length=B,Z.point.length=G,Z.hemi.length=z,Z.sunShadow.length=k,Z.sunShadowMap.length=k,Z.sunShadowMatrix.length=P,Z.sunShadowCascade.length=P,Z.directionalShadow.length=C,Z.directionalShadowMap.length=C,Z.directionalShadowMatrix.length=C,Z.pointShadow.length=A,Z.pointShadowMap.length=A,Z.pointShadowMatrix.length=A,Z.spotShadow.length=q,Z.spotShadowMap.length=q,Z.spotLightMatrix.length=q+V-w,Z.spotLightMap.length=V,Z.numSpotLightShadowsWithMaps=w,y.sunLength=O,y.directionalLength=E,y.pointLength=G,y.spotLength=L,y.rectAreaLength=B,y.hemiLength=z,y.numSunShadows=k,y.numDirectionalShadows=C,y.numPointShadows=A,y.numSpotShadows=q,y.numSpotMaps=V,Z.version=r1++}function Y(H,N){let F=0,D=0,O=0,k=0,P=0,E=0,G=N.matrixWorldInverse;for(let L=0,B=H.length;L<B;L++){let z=H[L];if(z.isSunLight){let C=Z.sun[F];C.direction.setFromMatrixPosition(z.matrixWorld),C.direction.transformDirection(G),F++}else if(z.isDirectionalLight){let C=Z.directional[D];C.direction.setFromMatrixPosition(z.matrixWorld),K.setFromMatrixPosition(z.target.matrixWorld),C.direction.sub(K),C.direction.transformDirection(G),D++}else if(z.isSpotLight){let C=Z.spot[k];C.position.setFromMatrixPosition(z.matrixWorld),C.position.applyMatrix4(G),C.direction.setFromMatrixPosition(z.matrixWorld),K.setFromMatrixPosition(z.target.matrixWorld),C.direction.sub(K),C.direction.transformDirection(G),k++}else if(z.isRectAreaLight){let C=Z.rectArea[P];C.position.setFromMatrixPosition(z.matrixWorld),C.position.applyMatrix4(G),X.identity(),W.copy(z.matrixWorld),W.premultiply(G),X.extractRotation(W),C.halfWidth.set(z.width*0.5,0,0),C.halfHeight.set(0,z.height*0.5,0),C.halfWidth.applyMatrix4(X),C.halfHeight.applyMatrix4(X),P++}else if(z.isPointLight){let C=Z.point[O];C.position.setFromMatrixPosition(z.matrixWorld),C.position.applyMatrix4(G),O++}else if(z.isHemisphereLight){let C=Z.hemi[E];C.direction.setFromMatrixPosition(z.matrixWorld),C.direction.transformDirection(G),E++}}}return{setup:U,setupView:Y,state:Z}}function gW(J){let Q=new e1(J),$=[],Z=[],K=[];function W(F){N.camera=F,$.length=0,Z.length=0,K.length=0}function X(F){if(F.isLightProbeGrid)K.push(F);else $.push(F)}function U(F){Z.push(F)}function Y(){Q.setup($),K.sort((F,D)=>F.priority-D.priority||F.id-D.id)}function H(F){Q.setupView($,F)}let N={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:N,setupLights:Y,setupLightsView:H,pushLight:X,pushShadow:U}}function JG(J){let Q=new WeakMap;function $(K,W=0){let X=Q.get(K),U;if(X===void 0)U=new gW(J),Q.set(K,[U]);else if(W>=X.length)U=new gW(J),X.push(U);else U=X[W];return U}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var QG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$G=`uniform sampler2D shadow_pass;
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
}`,ZG=[new S(1,0,0),new S(-1,0,0),new S(0,1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1)],KG=[new S(0,-1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1),new S(0,-1,0),new S(0,-1,0)],pW=new O8,m7=new S,GZ=new S;function WG(J,Q,$){let Z=new L9,K=new w0,W=new w0,X=new R8,U=new s$,Y=new i$,H={},N=$.maxTextureSize,F={[Q7]:r8,[r8]:Q7,[Y6]:Y6},D=new r6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new w0},radius:{value:4}},vertexShader:QG,fragmentShader:$G}),O=D.clone();O.defines.HORIZONTAL_PASS=1;let k=new t8;k.setAttribute("position",new s6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let P=new R0(k,D),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L7;let G=this.type;this.render=function(A,q,V){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(A.length===0)return;if(this.type===VJ)v0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=L7;let w=J.getRenderTarget(),y=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),u=J.state;if(u.setBlending(z9),u.buffers.depth.getReversed()===!0)u.buffers.color.setClear(0,0,0,0);else u.buffers.color.setClear(1,1,1,1);u.buffers.depth.setTest(!0),u.setScissorTest(!1);let v=G!==this.type;if(v)q.traverse(function(b){if(b.material)if(Array.isArray(b.material))b.material.forEach((s)=>s.needsUpdate=!0);else b.material.needsUpdate=!0});for(let b=0,s=A.length;b<s;b++){let e=A[b],g=e.shadow;if(g===void 0){v0("WebGLShadowMap:",e,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;K.copy(g.mapSize);let Q0=g.getFrameExtents();if(K.multiply(Q0),W.copy(g.mapSize),K.x>N||K.y>N){if(K.x>N)W.x=Math.floor(N/Q0.x),K.x=W.x*Q0.x,g.mapSize.x=W.x;if(K.y>N)W.y=Math.floor(N/Q0.y),K.y=W.y*Q0.y,g.mapSize.y=W.y}let n=J.state.buffers.depth.getReversed();if(g.camera._reversedDepth=n,g.map===null||v===!0){if(g.map!==null){if(g.map.depthTexture!==null)g.map.depthTexture.dispose(),g.map.depthTexture=null;g.map.dispose()}if(this.type===J7){if(e.isPointLight){v0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}g.map=new N6(K.x,K.y,{format:I9,type:S6,minFilter:H6,magFilter:H6,generateMipmaps:!1}),g.map.texture.name=e.name+".shadowMap",g.map.depthTexture=new G9(K.x,K.y,T6),g.map.depthTexture.name=e.name+".shadowMapDepth",g.map.depthTexture.format=P9,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=Z6,g.map.depthTexture.magFilter=Z6}else{if(e.isPointLight)g.map=new tJ(K.x),g.map.depthTexture=new hJ(K.x,Y9);else g.map=new N6(K.x,K.y),g.map.depthTexture=new G9(K.x,K.y,Y9);if(g.map.depthTexture.name=e.name+".shadowMap",g.map.depthTexture.format=P9,this.type===L7)g.map.depthTexture.compareFunction=n?y$:f$,g.map.depthTexture.minFilter=H6,g.map.depthTexture.magFilter=H6;else g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=Z6,g.map.depthTexture.magFilter=Z6}g.camera.updateProjectionMatrix()}if(g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==K.x||g.map.height!==K.y))g.map.setSize(K.x,K.y);let t=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();if(e.isPointLight!==!0)g.updateMatrices(e,V);let A0=(g.camera.layers.mask&4294967294)!==0?g.camera.layers:V.layers;for(let M0=0;M0<t;M0++){let a=g.getCamera(M0);if(e.isPointLight){let{camera:$0,matrix:z0}=g,S0=e.distance||$0.far;if(S0!==$0.far)$0.far=S0,$0.updateProjectionMatrix();m7.setFromMatrixPosition(e.matrixWorld),$0.position.copy(m7),GZ.copy($0.position),GZ.add(ZG[M0]),$0.up.copy(KG[M0]),$0.lookAt(GZ),$0.updateMatrixWorld(),z0.makeTranslation(-m7.x,-m7.y,-m7.z),pW.multiplyMatrices($0.projectionMatrix,$0.matrixWorldInverse),g._frustum.setFromProjectionMatrix(pW,$0.coordinateSystem,$0.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)J.setRenderTarget(g.map,M0),J.clear();else{if(M0===0)J.setRenderTarget(g.map),J.clear();let $0=g.getViewport(M0);X.set(W.x*$0.x,W.y*$0.y,W.x*$0.z,W.y*$0.w),u.viewport(X)}Z=g.getFrustum(M0),z(q,V,a,e,A0,this.type)}if(g.isPointLightShadow!==!0&&this.type===J7)L(g,V);g.needsUpdate=!1}G=this.type,E.needsUpdate=!1,J.setRenderTarget(w,y,T)};function L(A,q){let V=Q.update(P);if(D.defines.VSM_SAMPLES!==A.blurSamples)D.defines.VSM_SAMPLES=A.blurSamples,O.defines.VSM_SAMPLES=A.blurSamples,D.needsUpdate=!0,O.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new N6(K.x,K.y,{format:I9,type:S6});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);D.uniforms.shadow_pass.value=A.map.depthTexture,D.uniforms.resolution.value.set(A.map.width,A.map.height),D.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(q,null,V,D,P,null),O.uniforms.shadow_pass.value=A.mapPass.texture,O.uniforms.resolution.value.set(A.map.width,A.map.height),O.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(q,null,V,O,P,null)}function B(A,q,V,w){let y=null,T=V.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)y=T;else if(y=V.isPointLight===!0?Y:U,J.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){let u=y.uuid,v=q.uuid,b=H[u];if(b===void 0)b={},H[u]=b;let s=b[v];if(s===void 0)s=y.clone(),b[v]=s,q.addEventListener("dispose",C);y=s}if(y.visible=q.visible,y.wireframe=q.wireframe,w===J7)y.side=q.shadowSide!==null?q.shadowSide:q.side;else y.side=q.shadowSide!==null?q.shadowSide:F[q.side];if(y.alphaMap=q.alphaMap,y.alphaTest=q.alphaToCoverage===!0?0.5:q.alphaTest,y.map=q.map,y.clipShadows=q.clipShadows,y.clippingPlanes=q.clippingPlanes,y.clipIntersection=q.clipIntersection,y.displacementMap=q.displacementMap,y.displacementScale=q.displacementScale,y.displacementBias=q.displacementBias,y.wireframeLinewidth=q.wireframeLinewidth,y.linewidth=q.linewidth,V.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let u=J.properties.get(y);u.light=V}return y}function z(A,q,V,w,y,T){if(A.visible===!1)return;if(A.layers.test(y)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&T===J7)&&(!A.frustumCulled||A.intersectsFrustum(Z))){A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld);let b=Q.update(A),s=A.material;if(Array.isArray(s)){let e=b.groups;for(let g=0,Q0=e.length;g<Q0;g++){let n=e[g],t=s[n.materialIndex];if(t&&t.visible){let A0=B(A,t,w,T);A.onBeforeShadow(J,A,q,V,b,A0,n),J.renderBufferDirect(V,null,b,A0,A,n),A.onAfterShadow(J,A,q,V,b,A0,n)}}}else if(s.visible){let e=B(A,s,w,T);A.onBeforeShadow(J,A,q,V,b,e,null),J.renderBufferDirect(V,null,b,e,A,null),A.onAfterShadow(J,A,q,V,b,e,null)}}}let v=A.children;for(let b=0,s=v.length;b<s;b++)z(v[b],q,V,w,y,T)}function C(A){A.target.removeEventListener("dispose",C);for(let V in H){let w=H[V],y=A.target.uuid;if(y in w)w[y].dispose(),delete w[y]}}}function XG(J,Q){function $(){let _=!1,c=new R8,r=null,Z0=new R8(0,0,0,0);return{setMask:function(q0){if(r!==q0&&!_)J.colorMask(q0,q0,q0,q0),r=q0},setLocked:function(q0){_=q0},setClear:function(q0,E0,k0,W0,m0){if(m0===!0)q0*=W0,E0*=W0,k0*=W0;if(c.set(q0,E0,k0,W0),Z0.equals(c)===!1)J.clearColor(q0,E0,k0,W0),Z0.copy(c)},reset:function(){_=!1,r=null,Z0.set(-1,0,0,0)}}}function Z(){let _=!1,c=!1,r=null,Z0=null,q0=null;return{setReversed:function(E0){if(c!==E0){let k0=Q.get("EXT_clip_control");if(E0)k0.clipControlEXT(k0.LOWER_LEFT_EXT,k0.ZERO_TO_ONE_EXT);else k0.clipControlEXT(k0.LOWER_LEFT_EXT,k0.NEGATIVE_ONE_TO_ONE_EXT);c=E0;let W0=q0;q0=null,this.setClear(W0)}},getReversed:function(){return c},setTest:function(E0){if(E0)B0(J.DEPTH_TEST);else W8(J.DEPTH_TEST)},setMask:function(E0){if(r!==E0&&!_)J.depthMask(E0),r=E0},setFunc:function(E0){if(c)E0=HW[E0];if(Z0!==E0){switch(E0){case vK:J.depthFunc(J.NEVER);break;case bK:J.depthFunc(J.ALWAYS);break;case hK:J.depthFunc(J.LESS);break;case pQ:J.depthFunc(J.LEQUAL);break;case xK:J.depthFunc(J.EQUAL);break;case gK:J.depthFunc(J.GEQUAL);break;case pK:J.depthFunc(J.GREATER);break;case mK:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Z0=E0}},setLocked:function(E0){_=E0},setClear:function(E0){if(q0!==E0){if(q0=E0,c)E0=1-E0;J.clearDepth(E0)}},reset:function(){_=!1,r=null,Z0=null,q0=null,c=!1}}}function K(){let _=!1,c=null,r=null,Z0=null,q0=null,E0=null,k0=null,W0=null,m0=null;return{setTest:function(P0){if(!_)if(P0)B0(J.STENCIL_TEST);else W8(J.STENCIL_TEST)},setMask:function(P0){if(c!==P0&&!_)J.stencilMask(P0),c=P0},setFunc:function(P0,F0,l0){if(r!==P0||Z0!==F0||q0!==l0)J.stencilFunc(P0,F0,l0),r=P0,Z0=F0,q0=l0},setOp:function(P0,F0,l0){if(E0!==P0||k0!==F0||W0!==l0)J.stencilOp(P0,F0,l0),E0=P0,k0=F0,W0=l0},setLocked:function(P0){_=P0},setClear:function(P0){if(m0!==P0)J.clearStencil(P0),m0=P0},reset:function(){_=!1,c=null,r=null,Z0=null,q0=null,E0=null,k0=null,W0=null,m0=null}}}let W=new $,X=new Z,U=new K,Y={},H=new WeakMap,N={},F={},D={},O=new WeakMap,k=[],P=null,E=!1,G=null,L=null,B=null,z=null,C=null,A=null,q=null,V=new u0(0,0,0),w=0,y=!1,T=null,u=null,v=null,b=null,s=null,e=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),g=!1,Q0=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)Q0=parseFloat(/^WebGL (\d)/.exec(n)[1]),g=Q0>=1;else if(n.indexOf("OpenGL ES")!==-1)Q0=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),g=Q0>=2;let t=null,A0={},M0=J.getParameter(J.SCISSOR_BOX),a=J.getParameter(J.VIEWPORT),$0=new R8().fromArray(M0),z0=new R8().fromArray(a);function S0(_,c,r,Z0){let q0=new Uint8Array(4),E0=J.createTexture();J.bindTexture(_,E0),J.texParameteri(_,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(_,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let k0=0;k0<r;k0++)if(_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texImage3D(c,0,J.RGBA,1,1,Z0,0,J.RGBA,J.UNSIGNED_BYTE,q0);else J.texImage2D(c+k0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,q0);return E0}let j0={};j0[J.TEXTURE_2D]=S0(J.TEXTURE_2D,J.TEXTURE_2D,1),j0[J.TEXTURE_CUBE_MAP]=S0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),j0[J.TEXTURE_2D_ARRAY]=S0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),j0[J.TEXTURE_3D]=S0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),X.setClear(1),U.setClear(0),B0(J.DEPTH_TEST),X.setFunc(pQ),z8(!1),y8(hQ),B0(J.CULL_FACE),f8(z9);function B0(_){if(N[_]!==!0)J.enable(_),N[_]=!0}function W8(_){if(N[_]!==!1)J.disable(_),N[_]=!1}function n0(_,c){if(_===J.FRAMEBUFFER){if(D[J.DRAW_FRAMEBUFFER]===c&&D[J.READ_FRAMEBUFFER]===c)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,c),D[J.DRAW_FRAMEBUFFER]=c,D[J.READ_FRAMEBUFFER]=c,!0}if(D[_]===c)return!1;return J.bindFramebuffer(_,c),D[_]=c,!0}function p0(_){if(_===J.FRAMEBUFFER)_=J.DRAW_FRAMEBUFFER;return D[_]||null}function D8(_,c){let r=k,Z0=!1;if(_){if(r=O.get(c),r===void 0)r=[],O.set(c,r);let q0=_.textures;if(r.length!==q0.length||r[0]!==J.COLOR_ATTACHMENT0){for(let E0=0,k0=q0.length;E0<k0;E0++)r[E0]=J.COLOR_ATTACHMENT0+E0;r.length=q0.length,Z0=!0}}else if(r[0]!==J.BACK)r[0]=J.BACK,Z0=!0;if(Z0)J.drawBuffers(r)}function Q8(_){if(P!==_)return J.useProgram(_),P=_,!0;return!1}let L8={[$7]:J.FUNC_ADD,[OK]:J.FUNC_SUBTRACT,[RK]:J.FUNC_REVERSE_SUBTRACT};L8[kK]=J.MIN,L8[MK]=J.MAX;let B8={[VK]:J.ZERO,[LK]:J.ONE,[zK]:J.SRC_COLOR,[AK]:J.SRC_ALPHA,[TK]:J.SRC_ALPHA_SATURATE,[wK]:J.DST_COLOR,[PK]:J.DST_ALPHA,[BK]:J.ONE_MINUS_SRC_COLOR,[CK]:J.ONE_MINUS_SRC_ALPHA,[_K]:J.ONE_MINUS_DST_COLOR,[IK]:J.ONE_MINUS_DST_ALPHA,[SK]:J.CONSTANT_COLOR,[jK]:J.ONE_MINUS_CONSTANT_COLOR,[fK]:J.CONSTANT_ALPHA,[yK]:J.ONE_MINUS_CONSTANT_ALPHA};function f8(_,c,r,Z0,q0,E0,k0,W0,m0,P0){if(_===z9){if(E===!0)W8(J.BLEND),E=!1;return}if(E===!1)B0(J.BLEND),E=!0;if(_!==EK){if(_!==G||P0!==y){if(L!==$7||C!==$7)J.blendEquation(J.FUNC_ADD),L=$7,C=$7;if(P0)switch(_){case z7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case B9:J.blendFunc(J.ONE,J.ONE);break;case xQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case gQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:y0("WebGLState: Invalid blending: ",_);break}else switch(_){case z7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case B9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case xQ:y0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gQ:y0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:y0("WebGLState: Invalid blending: ",_);break}B=null,z=null,A=null,q=null,V.set(0,0,0),w=0,G=_,y=P0}return}if(q0=q0||c,E0=E0||r,k0=k0||Z0,c!==L||q0!==C)J.blendEquationSeparate(L8[c],L8[q0]),L=c,C=q0;if(r!==B||Z0!==z||E0!==A||k0!==q)J.blendFuncSeparate(B8[r],B8[Z0],B8[E0],B8[k0]),B=r,z=Z0,A=E0,q=k0;if(W0.equals(V)===!1||m0!==w)J.blendColor(W0.r,W0.g,W0.b,m0),V.copy(W0),w=m0;G=_,y=!1}function D6(_,c){_.side===Y6?W8(J.CULL_FACE):B0(J.CULL_FACE);let r=_.side===r8;if(c)r=!r;z8(r),_.blending===z7&&_.transparent===!1?f8(z9):f8(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),X.setFunc(_.depthFunc),X.setTest(_.depthTest),X.setMask(_.depthWrite),W.setMask(_.colorWrite);let Z0=_.stencilWrite;if(U.setTest(Z0),Z0)U.setMask(_.stencilWriteMask),U.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),U.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass);n8(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?B0(J.SAMPLE_ALPHA_TO_COVERAGE):W8(J.SAMPLE_ALPHA_TO_COVERAGE)}function z8(_){if(T!==_){if(_)J.frontFace(J.CW);else J.frontFace(J.CCW);T=_}}function y8(_){if(_!==FK){if(B0(J.CULL_FACE),_!==u)if(_===hQ)J.cullFace(J.BACK);else if(_===DK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else W8(J.CULL_FACE);u=_}function J6(_){if(_!==v){if(g)J.lineWidth(_);v=_}}function n8(_,c,r){if(_){if(B0(J.POLYGON_OFFSET_FILL),b!==c||s!==r){if(b=c,s=r,X.getReversed())c=-c,r=-r;J.polygonOffset(c,r)}}else W8(J.POLYGON_OFFSET_FILL)}function E6(_){if(_)B0(J.SCISSOR_TEST);else W8(J.SCISSOR_TEST)}function f(_){if(_===void 0)_=J.TEXTURE0+e-1;if(t!==_)J.activeTexture(_),t=_}function O6(_,c,r){if(r===void 0)if(t===null)r=J.TEXTURE0+e-1;else r=t;let Z0=A0[r];if(Z0===void 0)Z0={type:void 0,texture:void 0},A0[r]=Z0;if(Z0.type!==_||Z0.texture!==c){if(t!==r)J.activeTexture(r),t=r;J.bindTexture(_,c||j0[_]),Z0.type=_,Z0.texture=c}}function Y8(){let _=A0[t];if(_!==void 0&&_.type!==void 0)J.bindTexture(_.type,null),_.type=void 0,_.texture=void 0}function S8(){try{J.compressedTexImage2D(...arguments)}catch(_){y0("WebGLState:",_)}}function G0(){try{J.compressedTexImage3D(...arguments)}catch(_){y0("WebGLState:",_)}}function N8(){try{J.texSubImage2D(...arguments)}catch(_){y0("WebGLState:",_)}}function b0(){try{J.texSubImage3D(...arguments)}catch(_){y0("WebGLState:",_)}}function g0(){try{J.compressedTexSubImage2D(...arguments)}catch(_){y0("WebGLState:",_)}}function x8(){try{J.compressedTexSubImage3D(...arguments)}catch(_){y0("WebGLState:",_)}}function I(){try{J.texStorage2D(...arguments)}catch(_){y0("WebGLState:",_)}}function R(){try{J.texStorage3D(...arguments)}catch(_){y0("WebGLState:",_)}}function h(){try{J.texImage2D(...arguments)}catch(_){y0("WebGLState:",_)}}function J0(){try{J.texImage3D(...arguments)}catch(_){y0("WebGLState:",_)}}function o(_){if(F[_]!==void 0)return F[_];else return J.getParameter(_)}function K0(_,c){if(F[_]!==c)J.pixelStorei(_,c),F[_]=c}function U0(_){if($0.equals(_)===!1)J.scissor(_.x,_.y,_.z,_.w),$0.copy(_)}function l(_){if(z0.equals(_)===!1)J.viewport(_.x,_.y,_.z,_.w),z0.copy(_)}function i(_,c){let r=H.get(c);if(r===void 0)r=new WeakMap,H.set(c,r);let Z0=r.get(_);if(Z0===void 0)Z0=J.getUniformBlockIndex(c,_.name),J.uniformBlockBinding(c,Z0,Z0),r.set(_,Z0)}function X0(_,c,r){let q0=H.get(c).get(_);if(Y[q0]!==r)J.bindBufferBase(J.UNIFORM_BUFFER,q0,r),Y[q0]=r}function _0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},F={},t=null,A0={},D={},Y={},O=new WeakMap,k=[],P=null,E=!1,G=null,L=null,B=null,z=null,C=null,A=null,q=null,V=new u0(0,0,0),w=0,y=!1,T=null,u=null,v=null,b=null,s=null,$0.set(0,0,J.canvas.width,J.canvas.height),z0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),X.reset(),U.reset()}return{buffers:{color:W,depth:X,stencil:U},enable:B0,disable:W8,bindFramebuffer:n0,getBoundFramebuffer:p0,drawBuffers:D8,useProgram:Q8,setBlending:f8,setMaterial:D6,setFlipSided:z8,setCullFace:y8,setLineWidth:J6,setPolygonOffset:n8,setScissorTest:E6,activeTexture:f,bindTexture:O6,unbindTexture:Y8,compressedTexImage2D:S8,compressedTexImage3D:G0,texImage2D:h,texImage3D:J0,pixelStorei:K0,getParameter:o,updateUBOMapping:i,uniformBlockBinding:X0,texStorage2D:I,texStorage3D:R,texSubImage2D:N8,texSubImage3D:b0,compressedTexSubImage2D:g0,compressedTexSubImage3D:x8,scissor:U0,viewport:l,reset:_0}}function UG(J,Q,$,Z,K,W,X){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new w0,N=new WeakMap,F=new Set,D,O=new WeakMap,k=new Set,P=new FinalizationRegistry((I)=>k.delete(I)),E=!1;try{E=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function G(I,R){return E?new OffscreenCanvas(I,R):V7("canvas")}function L(I,R,h){let J0=1,o=x8(I);if(o.width>h||o.height>h)J0=h/Math.max(o.width,o.height);if(J0<1)if(typeof HTMLImageElement!=="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&I instanceof VideoFrame){let K0=Math.floor(J0*o.width),U0=Math.floor(J0*o.height);if(D===void 0)D=G(K0,U0);let l=R?G(K0,U0):D;return l.width=K0,l.height=U0,l.getContext("2d").drawImage(I,0,0,K0,U0),v0("WebGLRenderer: Texture has been resized from ("+o.width+"x"+o.height+") to ("+K0+"x"+U0+")."),l}else{if("data"in I)v0("WebGLRenderer: Image in DataTexture is too big ("+o.width+"x"+o.height+").");return I}return I}function B(I){if(I.type===T6&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return I.generateMipmaps}function z(I){J.generateMipmap(I)}function C(I){if(I.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(I,R,h,J0,o,K0=!1){if(I!==null){if(J[I]!==void 0)return J[I];v0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let U0;if(J0){if(U0=Q.get("EXT_texture_norm16"),!U0)v0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let l=R;if(R===J.RED){if(h===J.FLOAT)l=J.R32F;if(h===J.HALF_FLOAT)l=J.R16F;if(h===J.UNSIGNED_BYTE)l=J.R8;if(h===J.UNSIGNED_SHORT&&U0)l=U0.R16_EXT;if(h===J.SHORT&&U0)l=U0.R16_SNORM_EXT}if(R===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)l=J.R8UI;if(h===J.UNSIGNED_SHORT)l=J.R16UI;if(h===J.UNSIGNED_INT)l=J.R32UI;if(h===J.BYTE)l=J.R8I;if(h===J.SHORT)l=J.R16I;if(h===J.INT)l=J.R32I}if(R===J.RG){if(h===J.FLOAT)l=J.RG32F;if(h===J.HALF_FLOAT)l=J.RG16F;if(h===J.UNSIGNED_BYTE)l=J.RG8;if(h===J.UNSIGNED_SHORT&&U0)l=U0.RG16_EXT;if(h===J.SHORT&&U0)l=U0.RG16_SNORM_EXT}if(R===J.RG_INTEGER){if(h===J.UNSIGNED_BYTE)l=J.RG8UI;if(h===J.UNSIGNED_SHORT)l=J.RG16UI;if(h===J.UNSIGNED_INT)l=J.RG32UI;if(h===J.BYTE)l=J.RG8I;if(h===J.SHORT)l=J.RG16I;if(h===J.INT)l=J.RG32I}if(R===J.RGB_INTEGER){if(h===J.UNSIGNED_BYTE)l=J.RGB8UI;if(h===J.UNSIGNED_SHORT)l=J.RGB16UI;if(h===J.UNSIGNED_INT)l=J.RGB32UI;if(h===J.BYTE)l=J.RGB8I;if(h===J.SHORT)l=J.RGB16I;if(h===J.INT)l=J.RGB32I}if(R===J.RGBA_INTEGER){if(h===J.UNSIGNED_BYTE)l=J.RGBA8UI;if(h===J.UNSIGNED_SHORT)l=J.RGBA16UI;if(h===J.UNSIGNED_INT)l=J.RGBA32UI;if(h===J.BYTE)l=J.RGBA8I;if(h===J.SHORT)l=J.RGBA16I;if(h===J.INT)l=J.RGBA32I}if(R===J.RGB){if(h===J.UNSIGNED_SHORT&&U0)l=U0.RGB16_EXT;if(h===J.SHORT&&U0)l=U0.RGB16_SNORM_EXT;if(h===J.UNSIGNED_INT_5_9_9_9_REV)l=J.RGB9_E5;if(h===J.UNSIGNED_INT_10F_11F_11F_REV)l=J.R11F_G11F_B10F}if(R===J.RGBA){let i=K0?j$:a0.getTransfer(o);if(h===J.FLOAT)l=J.RGBA32F;if(h===J.HALF_FLOAT)l=J.RGBA16F;if(h===J.UNSIGNED_BYTE)l=i===G8?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT&&U0)l=U0.RGBA16_EXT;if(h===J.SHORT&&U0)l=U0.RGBA16_SNORM_EXT;if(h===J.UNSIGNED_SHORT_4_4_4_4)l=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)l=J.RGB5_A1}if(l===J.R16F||l===J.R32F||l===J.RG16F||l===J.RG32F||l===J.RGBA16F||l===J.RGBA32F)Q.get("EXT_color_buffer_float");return l}function q(I,R){let h;if(I){if(R===null||R===Y9||R===C9)h=J.DEPTH24_STENCIL8;else if(R===T6)h=J.DEPTH32F_STENCIL8;else if(R===I7)h=J.DEPTH24_STENCIL8,v0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===Y9||R===C9)h=J.DEPTH_COMPONENT24;else if(R===T6)h=J.DEPTH_COMPONENT32F;else if(R===I7)h=J.DEPTH_COMPONENT16;return h}function V(I,R){if(B(I)===!0||I.isFramebufferTexture&&I.minFilter!==Z6&&I.minFilter!==H6)return Math.log2(Math.max(R.width,R.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return R.mipmaps.length;else return 1}function w(I){let R=new WeakRef(I);Z.get(I).__ref=R,k.add(R),P.register(I,R,R)}function y(I){let R=Z.get(I).__ref;if(R===void 0)return;k.delete(R),P.unregister(R)}function T(I){v(I.target)}function u(I){b(I.target)}function v(I){if(I.removeEventListener("dispose",T),y(I),e(I),I.isVideoTexture)N.delete(I);if(I.isHTMLTexture)F.delete(I)}function b(I){I.removeEventListener("dispose",u),y(I),Q0(I)}function s(){for(let I of k){let R=I.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)b(R);else v(R)}k.clear(),F.clear()}function e(I){let R=Z.get(I);if(R.__webglInit===void 0)return;let h=I.source,J0=O.get(h);if(J0){let o=J0[R.__cacheKey];if(o.usedTimes--,o.usedTimes===0)g(I);if(Object.keys(J0).length===0)O.delete(h)}Z.remove(I)}function g(I){let R=Z.get(I);J.deleteTexture(R.__webglTexture);let h=I.source,J0=O.get(h);delete J0[R.__cacheKey],X.memory.textures--}function Q0(I){let R=Z.get(I);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let h=I.depthTexture;if(h&&h.renderTarget===I)v(h);if(I.isWebGLCubeRenderTarget)for(let o=0;o<6;o++){if(Array.isArray(R.__webglFramebuffer[o]))for(let K0=0;K0<R.__webglFramebuffer[o].length;K0++)J.deleteFramebuffer(R.__webglFramebuffer[o][K0]);else J.deleteFramebuffer(R.__webglFramebuffer[o]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[o])}else{if(Array.isArray(R.__webglFramebuffer))for(let o=0;o<R.__webglFramebuffer.length;o++)J.deleteFramebuffer(R.__webglFramebuffer[o]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let o=0;o<R.__webglColorRenderbuffer.length;o++)if(R.__webglColorRenderbuffer[o])J.deleteRenderbuffer(R.__webglColorRenderbuffer[o])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let J0=I.textures;for(let o=0,K0=J0.length;o<K0;o++){let U0=Z.get(J0[o]);if(U0.__webglTexture)J.deleteTexture(U0.__webglTexture),X.memory.textures--;Z.remove(J0[o])}Z.remove(I)}let n=0;function t(){n=0}function A0(){return n}function M0(I){n=I}function a(){let I=n;if(I>=K.maxTextures)v0("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+K.maxTextures);return n+=1,I}function $0(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function z0(I,R){let h=Z.get(I);if(I.isVideoTexture)b0(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&h.__version!==I.version){let J0=I.image;if(J0===null)v0("WebGLRenderer: Texture marked for update but no image data found.");else if(J0.complete===!1)v0("WebGLRenderer: Texture marked for update but image is incomplete");else{f8(h,I,R);return}}else if(I.isExternalTexture)h.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+R)}function S0(I,R){let h=Z.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&h.__version!==I.version){f8(h,I,R);return}else if(I.isExternalTexture)h.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+R)}function j0(I,R){let h=Z.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&h.__version!==I.version){f8(h,I,R);return}$.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+R)}function B0(I,R){let h=Z.get(I);if(I.version>0&&h.__version!==I.version){D6(h,I,R);return}$.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+R)}let W8={[P7]:J.REPEAT,[LJ]:J.CLAMP_TO_EDGE,[cK]:J.MIRRORED_REPEAT},n0={[Z6]:J.NEAREST,[zJ]:J.NEAREST_MIPMAP_NEAREST,[sQ]:J.NEAREST_MIPMAP_LINEAR,[H6]:J.LINEAR,[nK]:J.LINEAR_MIPMAP_NEAREST,[Z7]:J.LINEAR_MIPMAP_LINEAR},p0={[QW]:J.NEVER,[v$]:J.ALWAYS,[$W]:J.LESS,[f$]:J.LEQUAL,[ZW]:J.EQUAL,[y$]:J.GEQUAL,[KW]:J.GREATER,[WW]:J.NOTEQUAL};function D8(I,R){let{magFilter:h,minFilter:J0}=R;if(R.type===T6&&R.format!==P9&&R.format!==o6&&Q.has("OES_texture_float_linear")===!1){if(h!==Z6||J0!==Z6&&J0!==zJ)w6("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");h=Z6,J0=J0!==Z6&&J0!==H6&&R.mipmaps.length>0?zJ:Z6}if(J.texParameteri(I,J.TEXTURE_WRAP_S,W8[R.wrapS]),J.texParameteri(I,J.TEXTURE_WRAP_T,W8[R.wrapT]),I===J.TEXTURE_3D||I===J.TEXTURE_2D_ARRAY)J.texParameteri(I,J.TEXTURE_WRAP_R,W8[R.wrapR]);if(J.texParameteri(I,J.TEXTURE_MAG_FILTER,n0[h]),J.texParameteri(I,J.TEXTURE_MIN_FILTER,n0[J0]),R.compareFunction)J.texParameteri(I,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(I,J.TEXTURE_COMPARE_FUNC,p0[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Z6)return;if(R.minFilter!==sQ&&R.minFilter!==Z7)return;if(R.type===T6&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||Z.get(R).__currentAnisotropy){let o=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(I,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,K.getMaxAnisotropy())),Z.get(R).__currentAnisotropy=R.anisotropy}}}function Q8(I,R){let h=!1;if(I.__webglInit===void 0)I.__webglInit=!0,R.addEventListener("dispose",T),w(R);let J0=R.source,o=O.get(J0);if(o===void 0)o={},O.set(J0,o);let K0=$0(R);if(K0!==I.__cacheKey){if(o[K0]===void 0)o[K0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,h=!0;o[K0].usedTimes++;let U0=o[I.__cacheKey];if(U0!==void 0){if(o[I.__cacheKey].usedTimes--,U0.usedTimes===0)g(R)}I.__cacheKey=K0,I.__webglTexture=o[K0].texture}return h}function L8(I,R,h){return Math.floor(Math.floor(I/h)/R)}function B8(I,R,h,J0){let K0=I.updateRanges;if(K0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,h,J0,R.data);else{K0.sort((_0,_)=>_0.start-_.start);let U0=0;for(let _0=1;_0<K0.length;_0++){let _=K0[U0],c=K0[_0],r=_.start+_.count,Z0=L8(c.start,R.width,4),q0=L8(_.start,R.width,4);if(c.start<=r+1&&Z0===q0&&L8(c.start+c.count-1,R.width,4)===Z0)_.count=Math.max(_.count,c.start+c.count-_.start);else++U0,K0[U0]=c}K0.length=U0+1;let l=$.getParameter(J.UNPACK_ROW_LENGTH),i=$.getParameter(J.UNPACK_SKIP_PIXELS),X0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let _0=0,_=K0.length;_0<_;_0++){let c=K0[_0],r=Math.floor(c.start/4),Z0=Math.ceil(c.count/4),q0=r%R.width,E0=Math.floor(r/R.width),k0=Z0,W0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,q0),$.pixelStorei(J.UNPACK_SKIP_ROWS,E0),$.texSubImage2D(J.TEXTURE_2D,0,q0,E0,k0,1,h,J0,R.data)}I.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,l),$.pixelStorei(J.UNPACK_SKIP_PIXELS,i),$.pixelStorei(J.UNPACK_SKIP_ROWS,X0)}}function f8(I,R,h){let J0=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)J0=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)J0=J.TEXTURE_3D;let o=Q8(I,R),K0=R.source;$.bindTexture(J0,I.__webglTexture,J.TEXTURE0+h);let U0=Z.get(K0);if(K0.version!==U0.__version||o===!0){if($.activeTexture(J.TEXTURE0+h),(typeof ImageBitmap!=="undefined"&&R.image instanceof ImageBitmap)===!1){let W0=a0.getPrimaries(a0.workingColorSpace),m0=R.colorSpace===w9?null:a0.getPrimaries(R.colorSpace),P0=R.colorSpace===w9||W0===m0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,P0)}$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment);let i=L(R.image,!1,K.maxTextureSize);i=g0(R,i);let X0=W.convert(R.format,R.colorSpace),_0=W.convert(R.type),_=A(R.internalFormat,X0,_0,R.normalized,R.colorSpace,R.isVideoTexture);D8(J0,R);let c,r=R.mipmaps,Z0=R.isVideoTexture!==!0,q0=U0.__version===void 0||o===!0,E0=K0.dataReady,k0=V(R,i);if(R.isDepthTexture){if(_=q(R.format===o6,R.type),q0)if(Z0)$.texStorage2D(J.TEXTURE_2D,1,_,i.width,i.height);else $.texImage2D(J.TEXTURE_2D,0,_,i.width,i.height,0,X0,_0,null)}else if(R.isDataTexture)if(r.length>0){if(Z0&&q0)$.texStorage2D(J.TEXTURE_2D,k0,_,r[0].width,r[0].height);for(let W0=0,m0=r.length;W0<m0;W0++)if(c=r[W0],Z0){if(E0)$.texSubImage2D(J.TEXTURE_2D,W0,0,0,c.width,c.height,X0,_0,c.data)}else $.texImage2D(J.TEXTURE_2D,W0,_,c.width,c.height,0,X0,_0,c.data);R.generateMipmaps=!1}else if(Z0){if(q0)$.texStorage2D(J.TEXTURE_2D,k0,_,i.width,i.height);if(E0)B8(R,i,X0,_0)}else $.texImage2D(J.TEXTURE_2D,0,_,i.width,i.height,0,X0,_0,i.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(Z0&&q0)$.texStorage3D(J.TEXTURE_2D_ARRAY,k0,_,r[0].width,r[0].height,i.depth);for(let W0=0,m0=r.length;W0<m0;W0++)if(c=r[W0],R.format!==i6)if(X0!==null)if(Z0){if(E0)if(R.layerUpdates.size>0){let P0=YZ(c.width,c.height,R.format,R.type);for(let F0 of R.layerUpdates){let l0=c.data.subarray(F0*P0/c.data.BYTES_PER_ELEMENT,(F0+1)*P0/c.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,W0,0,0,F0,c.width,c.height,1,X0,l0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,W0,0,0,0,c.width,c.height,i.depth,X0,c.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,W0,_,c.width,c.height,i.depth,0,c.data,0,0);else v0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z0){if(E0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,W0,0,0,0,c.width,c.height,i.depth,X0,_0,c.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,W0,_,c.width,c.height,i.depth,0,X0,_0,c.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(Z0&&q0)$.texStorage2D(J.TEXTURE_2D,k0,_,r[0].width,r[0].height);for(let W0=0,m0=r.length;W0<m0;W0++)if(c=r[W0],R.format!==i6)if(X0!==null)if(Z0){if(E0)$.compressedTexSubImage2D(J.TEXTURE_2D,W0,0,0,c.width,c.height,X0,c.data)}else $.compressedTexImage2D(J.TEXTURE_2D,W0,_,c.width,c.height,0,c.data);else v0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z0){if(E0)$.texSubImage2D(J.TEXTURE_2D,W0,0,0,c.width,c.height,X0,_0,c.data)}else $.texImage2D(J.TEXTURE_2D,W0,_,c.width,c.height,0,X0,_0,c.data)}else if(R.isDataArrayTexture)if(Z0){if(q0)$.texStorage3D(J.TEXTURE_2D_ARRAY,k0,_,i.width,i.height,i.depth);if(E0)if(R.layerUpdates.size>0){let W0=YZ(i.width,i.height,R.format,R.type);for(let m0 of R.layerUpdates){let P0=i.data.subarray(m0*W0/i.data.BYTES_PER_ELEMENT,(m0+1)*W0/i.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,m0,i.width,i.height,1,X0,_0,P0)}R.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,i.width,i.height,i.depth,X0,_0,i.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,_,i.width,i.height,i.depth,0,X0,_0,i.data);else if(R.isData3DTexture)if(Z0){if(q0)$.texStorage3D(J.TEXTURE_3D,k0,_,i.width,i.height,i.depth);if(E0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,i.width,i.height,i.depth,X0,_0,i.data)}else $.texImage3D(J.TEXTURE_3D,0,_,i.width,i.height,i.depth,0,X0,_0,i.data);else if(R.isFramebufferTexture){if(q0)if(Z0)$.texStorage2D(J.TEXTURE_2D,k0,_,i.width,i.height);else{let{width:W0,height:m0}=i;for(let P0=0;P0<k0;P0++)$.texImage2D(J.TEXTURE_2D,P0,_,W0,m0,0,X0,_0,null),W0>>=1,m0>>=1}}else if(R.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let W0=J.canvas;if(W0.getAttribute("content")!=="drawable")W0.setAttribute("content","drawable");if(!i.hasAttribute("drawable"))i.setAttribute("drawable","");if(i.parentNode!==W0){W0.appendChild(i),F.add(R),W0.onpaint=(l0)=>{let A8=l0.changedElements;for(let W6 of F)if(A8.includes(W6.image))W6.needsUpdate=!0},W0.requestPaint();return}let m0;try{m0=W0.getElementImageDefaultSize(i)}catch(l0){if(l0.name!=="InvalidStateError")throw l0;W0.requestPaint();return}let P0=Math.ceil(m0.width),F0=Math.ceil(m0.height);if(P0===0||F0===0)return;if(q0||I.__width!==P0||I.__height!==F0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,P0,F0,0,J.RGBA,J.UNSIGNED_BYTE,null),I.__width=P0,I.__height=F0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,i,{width:P0,height:F0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(r.length>0){if(Z0&&q0){let W0=x8(r[0]);$.texStorage2D(J.TEXTURE_2D,k0,_,W0.width,W0.height)}for(let W0=0,m0=r.length;W0<m0;W0++)if(c=r[W0],Z0){if(E0)$.texSubImage2D(J.TEXTURE_2D,W0,0,0,X0,_0,c)}else $.texImage2D(J.TEXTURE_2D,W0,_,X0,_0,c);R.generateMipmaps=!1}else if(Z0){if(q0){let W0=x8(i);$.texStorage2D(J.TEXTURE_2D,k0,_,W0.width,W0.height)}if(E0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,X0,_0,i)}else $.texImage2D(J.TEXTURE_2D,0,_,X0,_0,i);if(B(R)&&R.mipmapsAutoUpdate===!0)z(J0);if(U0.__version=K0.version,R.onUpdate)R.onUpdate(R)}I.__version=R.version}function D6(I,R,h){if(R.image.length!==6)return;let J0=Q8(I,R),o=R.source;$.bindTexture(J.TEXTURE_CUBE_MAP,I.__webglTexture,J.TEXTURE0+h);let K0=Z.get(o);if(o.version!==K0.__version||J0===!0){$.activeTexture(J.TEXTURE0+h);let U0=a0.getPrimaries(a0.workingColorSpace),l=R.colorSpace===w9?null:a0.getPrimaries(R.colorSpace),i=R.colorSpace===w9||U0===l?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,i);let X0=R.isCompressedTexture||R.image[0].isCompressedTexture,_0=R.image[0]&&R.image[0].isDataTexture,_=[];for(let F0=0;F0<6;F0++){if(!X0&&!_0)_[F0]=L(R.image[F0],!0,K.maxCubemapSize);else _[F0]=_0?R.image[F0].image:R.image[F0];_[F0]=g0(R,_[F0])}let c=_[0],r=W.convert(R.format,R.colorSpace),Z0=W.convert(R.type),q0=A(R.internalFormat,r,Z0,R.normalized,R.colorSpace),E0=R.isVideoTexture!==!0,k0=K0.__version===void 0||J0===!0,W0=o.dataReady,m0=V(R,c);D8(J.TEXTURE_CUBE_MAP,R);let P0;if(R.isDepthTexture){if(q0=q(R.format===o6,R.type),k0)if(E0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,q0,c.width,c.height);else for(let F0=0;F0<6;F0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,q0,c.width,c.height,0,r,Z0,null)}else if(X0){if(E0&&k0)$.texStorage2D(J.TEXTURE_CUBE_MAP,m0,q0,c.width,c.height);for(let F0=0;F0<6;F0++){P0=_[F0].mipmaps;for(let l0=0;l0<P0.length;l0++){let A8=P0[l0];if(R.format!==i6)if(r!==null)if(E0){if(W0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,l0,0,0,A8.width,A8.height,r,A8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,l0,q0,A8.width,A8.height,0,A8.data);else v0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(E0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,l0,0,0,A8.width,A8.height,r,Z0,A8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,l0,q0,A8.width,A8.height,0,r,Z0,A8.data)}}}else{if(P0=R.mipmaps,E0&&k0){if(P0.length>0)m0++;let F0=x8(_[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,m0,q0,F0.width,F0.height)}for(let F0=0;F0<6;F0++)if(_0){if(E0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,0,0,_[F0].width,_[F0].height,r,Z0,_[F0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,q0,_[F0].width,_[F0].height,0,r,Z0,_[F0].data);for(let l0=0;l0<P0.length;l0++){let W6=P0[l0].image[F0].image;if(E0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,l0+1,0,0,W6.width,W6.height,r,Z0,W6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,l0+1,q0,W6.width,W6.height,0,r,Z0,W6.data)}}else{if(E0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,0,0,r,Z0,_[F0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,q0,r,Z0,_[F0]);for(let l0=0;l0<P0.length;l0++){let A8=P0[l0];if(E0){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,l0+1,0,0,r,Z0,A8.image[F0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,l0+1,q0,r,Z0,A8.image[F0])}}}if(B(R)&&R.mipmapsAutoUpdate===!0)z(J.TEXTURE_CUBE_MAP);if(K0.__version=o.version,R.onUpdate)R.onUpdate(R)}I.__version=R.version}function z8(I,R,h,J0,o,K0){let U0=W.convert(h.format,h.colorSpace),l=W.convert(h.type),i=A(h.internalFormat,U0,l,h.normalized,h.colorSpace),X0=Z.get(R),_0=Z.get(h);if(_0.__renderTarget=R,!X0.__hasExternalTextures){let _=Math.max(1,R.width>>K0),c=Math.max(1,R.height>>K0);if(o===J.TEXTURE_3D||o===J.TEXTURE_2D_ARRAY)$.texImage3D(o,K0,i,_,c,R.depth,0,U0,l,null);else $.texImage2D(o,K0,i,_,c,0,U0,l,null)}if($.bindFramebuffer(J.FRAMEBUFFER,I),N8(R))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J0,o,_0.__webglTexture,0,G0(R));else if(o===J.TEXTURE_2D||o>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,J0,o,_0.__webglTexture,K0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function y8(I,R,h){if(J.bindRenderbuffer(J.RENDERBUFFER,I),R.depthBuffer){let J0=R.depthTexture,o=J0&&J0.isDepthTexture?J0.type:null,K0=q(R.stencilBuffer,o),U0=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(N8(R))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(R),K0,R.width,R.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(R),K0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,K0,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,U0,J.RENDERBUFFER,I)}else{let J0=R.textures;for(let o=0;o<J0.length;o++){let K0=J0[o],U0=W.convert(K0.format,K0.colorSpace),l=W.convert(K0.type),i=A(K0.internalFormat,U0,l,K0.normalized,K0.colorSpace);if(N8(R))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(R),i,R.width,R.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(R),i,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,i,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function J6(I,R,h){let J0=R.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let o=Z.get(R.depthTexture);o.__renderTarget=R;let K0=J0?R.depthTexture.image[0]:R.depthTexture.image;if(!o.__webglTexture||K0.width!==R.width||K0.height!==R.height)K0.width=R.width,K0.height=R.height,R.depthTexture.needsUpdate=!0;if(J0)B0(R.depthTexture,0);else z0(R.depthTexture,0);let U0=o.__webglTexture,l=G0(R),i=J0?J.TEXTURE_CUBE_MAP_POSITIVE_X+h:J.TEXTURE_2D,X0=R.depthTexture.format===o6?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R.depthTexture.format===P9)if(N8(R))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,i,U0,0,l);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,i,U0,0);else if(R.depthTexture.format===o6)if(N8(R))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,i,U0,0,l);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,i,U0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function n8(I){let R=Z.get(I),h=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let J0=I.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(J0){let o=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J0.removeEventListener("dispose",o)};J0.addEventListener("dispose",o),R.__depthDisposeCallback=o}R.__boundDepthTexture=J0}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(h)for(let J0=0;J0<6;J0++)J6(R.__webglFramebuffer[J0],I,J0);else if(I.texture.mipmaps.length>0)J6(R.__webglFramebuffer[0],I,0);else J6(R.__webglFramebuffer,I,0);else if(h){R.__webglDepthbuffer=[];for(let J0=0;J0<6;J0++)if($.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[J0]),R.__webglDepthbuffer[J0]===void 0)R.__webglDepthbuffer[J0]=J.createRenderbuffer(),y8(R.__webglDepthbuffer[J0],I,!1);else{let o=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=R.__webglDepthbuffer[J0];J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,o,J.RENDERBUFFER,K0)}}else{if(I.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),y8(R.__webglDepthbuffer,I,!1);else{let o=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,o,J.RENDERBUFFER,K0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function E6(I,R,h){let J0=Z.get(I);if(R!==void 0)z8(J0.__webglFramebuffer,I,I.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)n8(I)}function f(I){let R=I.texture,h=Z.get(I),J0=Z.get(R);I.addEventListener("dispose",u),w(I);let o=I.textures,K0=I.isWebGLCubeRenderTarget===!0,U0=o.length>1;if(!U0){if(J0.__webglTexture===void 0)J0.__webglTexture=J.createTexture();J0.__version=R.version,X.memory.textures++}if(K0){h.__webglFramebuffer=[];for(let l=0;l<6;l++)if(R.mipmaps.length>0){h.__webglFramebuffer[l]=[];for(let i=0;i<R.mipmaps.length;i++)h.__webglFramebuffer[l][i]=J.createFramebuffer()}else h.__webglFramebuffer[l]=J.createFramebuffer()}else{if(R.mipmaps.length>0){h.__webglFramebuffer=[];for(let l=0;l<R.mipmaps.length;l++)h.__webglFramebuffer[l]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(U0)for(let l=0,i=o.length;l<i;l++){let X0=Z.get(o[l]);if(X0.__webglTexture===void 0)X0.__webglTexture=J.createTexture(),X.memory.textures++}if(I.samples>0&&N8(I)===!1){h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let l=0;l<o.length;l++){let i=o[l];h.__webglColorRenderbuffer[l]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[l]);let X0=W.convert(i.format,i.colorSpace),_0=W.convert(i.type),_=A(i.internalFormat,X0,_0,i.normalized,i.colorSpace,I.isXRRenderTarget===!0),c=G0(I);J.renderbufferStorageMultisample(J.RENDERBUFFER,c,_,I.width,I.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+l,J.RENDERBUFFER,h.__webglColorRenderbuffer[l])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),I.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),y8(h.__webglDepthRenderbuffer,I,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(K0){$.bindTexture(J.TEXTURE_CUBE_MAP,J0.__webglTexture),D8(J.TEXTURE_CUBE_MAP,R);for(let l=0;l<6;l++)if(R.mipmaps.length>0)for(let i=0;i<R.mipmaps.length;i++)z8(h.__webglFramebuffer[l][i],I,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+l,i);else z8(h.__webglFramebuffer[l],I,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+l,0);if(B(R))z(J.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}else if(U0){for(let l=0,i=o.length;l<i;l++){let X0=o[l],_0=Z.get(X0),_=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)_=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(_,_0.__webglTexture),D8(_,X0),z8(h.__webglFramebuffer,I,X0,J.COLOR_ATTACHMENT0+l,_,0),B(X0))z(_)}$.unbindTexture()}else{let l=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)l=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(l,J0.__webglTexture),D8(l,R),R.mipmaps.length>0)for(let i=0;i<R.mipmaps.length;i++)z8(h.__webglFramebuffer[i],I,R,J.COLOR_ATTACHMENT0,l,i);else z8(h.__webglFramebuffer,I,R,J.COLOR_ATTACHMENT0,l,0);if(B(R))z(l);else if(R.mipmaps.length>0)J.texParameteri(l,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}if(I.depthBuffer)n8(I)}function O6(I){let R=I.textures;for(let h=0,J0=R.length;h<J0;h++){let o=R[h];if(B(o)&&o.mipmapsAutoUpdate===!0){let K0=C(I),U0=Z.get(o).__webglTexture;$.bindTexture(K0,U0),z(K0),$.unbindTexture()}}}let Y8=[];function S8(I){if(I.samples>0){if(N8(I)===!1){let{textures:R,width:h,height:J0}=I,o=J.COLOR_BUFFER_BIT,K0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=Z.get(I),l=R.length>1;if(l)for(let X0=0;X0<R.length;X0++)$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,U0.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglFramebuffer);for(let X0=0;X0<R.length;X0++){if(I.resolveDepthBuffer){if(I.depthBuffer)o|=J.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)o|=J.STENCIL_BUFFER_BIT}if(l){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,U0.__webglColorRenderbuffer[X0]);let _0=Z.get(R[X0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,_0,0)}if(J.blitFramebuffer(0,0,h,J0,0,0,h,J0,o,J.NEAREST),Y===!0){if(Y8.length=0,Y8.push(J.COLOR_ATTACHMENT0+X0),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)Y8.push(K0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,Y8)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),l)for(let X0=0;X0<R.length;X0++){$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,U0.__webglColorRenderbuffer[X0]);let _0=Z.get(R[X0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,_0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Y){let R=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function G0(I){return Math.min(K.maxSamples,I.samples)}function N8(I){let R=Z.get(I);return I.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function b0(I){let R=X.render.frame;if(N.get(I)!==R)N.set(I,R),I.update()}function g0(I,R){let{colorSpace:h,format:J0,type:o}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return R;if(h!==S$&&h!==w9)if(a0.getTransfer(h)===G8){if(J0!==i6||o!==z6)v0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else y0("WebGLTextures: Unsupported texture color space:",h);return R}function x8(I){if(typeof HTMLImageElement!=="undefined"&&I instanceof HTMLImageElement)H.width=I.naturalWidth||I.width,H.height=I.naturalHeight||I.height;else if(typeof VideoFrame!=="undefined"&&I instanceof VideoFrame)H.width=I.displayWidth,H.height=I.displayHeight;else H.width=I.width,H.height=I.height;return H}this.allocateTextureUnit=a,this.resetTextureUnits=t,this.getTextureUnits=A0,this.setTextureUnits=M0,this.setTexture2D=z0,this.setTexture2DArray=S0,this.setTexture3D=j0,this.setTextureCube=B0,this.rebindTextures=E6,this.setupRenderTarget=f,this.updateRenderTargetMipmap=O6,this.updateMultisampleRenderTarget=S8,this.setupDepthRenderbuffer=n8,this.setupFrameBufferTexture=z8,this.useMultisampledRTT=N8,this.dispose=s}function YG(J,Q){function $(Z,K=w9){let W,X=a0.getTransfer(K);if(Z===z6)return J.UNSIGNED_BYTE;if(Z===oQ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===aQ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===oK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===aK)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===sK)return J.BYTE;if(Z===iK)return J.SHORT;if(Z===I7)return J.UNSIGNED_SHORT;if(Z===iQ)return J.INT;if(Z===Y9)return J.UNSIGNED_INT;if(Z===T6)return J.FLOAT;if(Z===S6)return J.HALF_FLOAT;if(Z===rK)return J.ALPHA;if(Z===tK)return J.RGB;if(Z===i6)return J.RGBA;if(Z===P9)return J.DEPTH_COMPONENT;if(Z===o6)return J.DEPTH_STENCIL;if(Z===eK)return J.RED;if(Z===rQ)return J.RED_INTEGER;if(Z===I9)return J.RG;if(Z===tQ)return J.RG_INTEGER;if(Z===eQ)return J.RGBA_INTEGER;if(Z===BJ||Z===AJ||Z===CJ||Z===PJ)if(X===G8)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===BJ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===AJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===CJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===PJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===BJ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===AJ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===CJ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===PJ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===J$||Z===Q$||Z===$$||Z===Z$)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===J$)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===Q$)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===$$)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===Z$)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===K$||Z===W$||Z===X$||Z===U$||Z===Y$||Z===IJ||Z===H$)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===K$||Z===W$)return X===G8?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===X$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===U$)return W.COMPRESSED_R11_EAC;if(Z===Y$)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===IJ)return W.COMPRESSED_RG11_EAC;if(Z===H$)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===G$||Z===N$||Z===q$||Z===F$||Z===D$||Z===E$||Z===O$||Z===R$||Z===k$||Z===M$||Z===V$||Z===L$||Z===z$||Z===B$)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===G$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===N$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===q$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===F$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===D$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===E$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===O$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===R$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===k$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===M$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===V$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===L$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===z$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===B$)return X===G8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===A$||Z===C$||Z===P$)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===A$)return X===G8?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===C$)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===P$)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===I$||Z===w$||Z===wJ||Z===_$)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===I$)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===w$)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===wJ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===_$)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===C9)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var HG=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GG=`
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

}`;class ZX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new xJ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new r6({vertexShader:HG,fragmentShader:GG,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new R0(new a6(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KX extends j6{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,X="local-floor",U=1,Y=null,H=null,N=null,F=null,D=null,O=null,k=typeof XRWebGLBinding!=="undefined",P=new ZX,E={},G=Q.getContextAttributes(),L=null,B=null,z=[],C=[],A=new w0,q=null,V=null,w=new i8;w.viewport=new R8;let y=new i8;y.viewport=new R8;let T=[w,y],u=new WZ,v=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let $0=z[a];if($0===void 0)$0=new S7,z[a]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(a){let $0=z[a];if($0===void 0)$0=new S7,z[a]=$0;return $0.getGripSpace()},this.getHand=function(a){let $0=z[a];if($0===void 0)$0=new S7,z[a]=$0;return $0.getHandSpace()};function s(a){let $0=C.indexOf(a.inputSource);if($0===-1)return;let z0=z[$0];if(z0!==void 0)z0.update(a.inputSource,a.frame,Y||W),z0.dispatchEvent({type:a.type,data:a.inputSource})}function e(){Z.removeEventListener("select",s),Z.removeEventListener("selectstart",s),Z.removeEventListener("selectend",s),Z.removeEventListener("squeeze",s),Z.removeEventListener("squeezestart",s),Z.removeEventListener("squeezeend",s),Z.removeEventListener("end",e),Z.removeEventListener("inputsourceschange",g);for(let a=0;a<z.length;a++){let $0=C[a];if($0===null)continue;C[a]=null,z[a].disconnect($0)}v=null,b=null,P.reset();for(let a in E)delete E[a];if(J.setRenderTarget(L),D=null,F=null,N=null,Z=null,B=null,M0.stop(),$.isPresenting=!1,J.setPixelRatio(q),J.setSize(A.width,A.height,!1),V!==null){let a=V.camera;a.fov=V.fov,a.zoom=V.zoom,a.updateProjectionMatrix(),V=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(K=a,$.isPresenting===!0)v0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(X=a,$.isPresenting===!0)v0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||W},this.setReferenceSpace=function(a){Y=a},this.getBaseLayer=function(){return F!==null?F:D},this.getBinding=function(){if(N===null&&k)N=new XRWebGLBinding(Z,Q);return N},this.getFrame=function(){return O},this.getSession=function(){return Z},this.setSession=async function(a){if(Z=a,Z!==null){if(L=J.getRenderTarget(),Z.addEventListener("select",s),Z.addEventListener("selectstart",s),Z.addEventListener("selectend",s),Z.addEventListener("squeeze",s),Z.addEventListener("squeezestart",s),Z.addEventListener("squeezeend",s),Z.addEventListener("end",e),Z.addEventListener("inputsourceschange",g),G.xrCompatible!==!0)await Q.makeXRCompatible();if(q=J.getPixelRatio(),J.getSize(A),!(k&&("createProjectionLayer"in XRWebGLBinding.prototype))){let z0={antialias:G.antialias,alpha:!0,depth:G.depth,stencil:G.stencil,framebufferScaleFactor:K};D=new XRWebGLLayer(Z,Q,z0),Z.updateRenderState({baseLayer:D}),J.setPixelRatio(1),J.setSize(D.framebufferWidth,D.framebufferHeight,!1),B=new N6(D.framebufferWidth,D.framebufferHeight,{format:i6,type:z6,colorSpace:J.outputColorSpace,stencilBuffer:G.stencil,resolveDepthBuffer:D.ignoreDepthValues===!1,resolveStencilBuffer:D.ignoreDepthValues===!1,storeMultisampledDepthBuffer:D.ignoreDepthValues===!1,storeMultisampledStencilBuffer:D.ignoreDepthValues===!1})}else{let z0=null,S0=null,j0=null;if(G.depth)j0=G.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,z0=G.stencil?o6:P9,S0=G.stencil?C9:Y9;let B0={colorFormat:Q.RGBA8,depthFormat:j0,scaleFactor:K};N=this.getBinding(),F=N.createProjectionLayer(B0),Z.updateRenderState({layers:[F]}),J.setPixelRatio(1),J.setSize(F.textureWidth,F.textureHeight,!1),B=new N6(F.textureWidth,F.textureHeight,{format:i6,type:z6,depthTexture:new G9(F.textureWidth,F.textureHeight,S0,void 0,void 0,void 0,void 0,void 0,void 0,z0),stencilBuffer:G.stencil,colorSpace:J.outputColorSpace,samples:G.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(U),Y=null,W=await Z.requestReferenceSpace(X),M0.setContext(Z),M0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return P.getDepthTexture()};function g(a){for(let $0=0;$0<a.removed.length;$0++){let z0=a.removed[$0],S0=C.indexOf(z0);if(S0>=0)C[S0]=null,z[S0].disconnect(z0)}for(let $0=0;$0<a.added.length;$0++){let z0=a.added[$0],S0=C.indexOf(z0);if(S0===-1){for(let B0=0;B0<z.length;B0++)if(B0>=C.length){C.push(z0),S0=B0;break}else if(C[B0]===null){C[B0]=z0,S0=B0;break}if(S0===-1)break}let j0=z[S0];if(j0)j0.connect(z0)}}function Q0(a,$0){if($0===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices($0.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(Z===null)return;let{near:$0,far:z0}=a;if(P.texture!==null){if(P.depthNear>0)$0=P.depthNear;if(P.depthFar>0)z0=P.depthFar}if(u.near=y.near=w.near=$0,u.far=y.far=w.far=z0,v!==u.near||b!==u.far)Z.updateRenderState({depthNear:u.near,depthFar:u.far}),v=u.near,b=u.far;u.layers.mask=a.layers.mask|6,w.layers.mask=u.layers.mask&-5,y.layers.mask=u.layers.mask&-3;let S0=a.parent,j0=u.cameras;Q0(u,S0);for(let B0=0;B0<j0.length;B0++)Q0(j0[B0],S0);if(u.projectionMatrix.copy(w.projectionMatrix),u.projectionMatrixInverse.copy(w.projectionMatrixInverse),V===null&&a.isPerspectiveCamera)V={camera:a,fov:a.fov,zoom:a.zoom};n(a,u,S0)};function n(a,$0,z0){if(z0===null)a.matrix.copy($0.matrixWorld);else a.matrix.copy(z0.matrixWorld),a.matrix.invert(),a.matrix.multiply($0.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy($0.projectionMatrix),a.projectionMatrixInverse.copy($0.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=e9*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return u},this.getFoveation=function(){if(F===null&&D===null)return;return U},this.setFoveation=function(a){if(U=a,F!==null)F.fixedFoveation=a;if(D!==null&&D.fixedFoveation!==void 0)D.fixedFoveation=a},this.hasDepthSensing=function(){return P.texture!==null},this.getDepthSensingMesh=function(){return P.getMesh(u)},this.getCameraTexture=function(a){return E[a]};let t=null;function A0(a,$0){if(H=$0.getViewerPose(Y||W),O=$0,H!==null){let z0=H.views;if(D!==null)J.setRenderTargetFramebuffer(B,D.framebuffer),J.setRenderTarget(B);let S0=!1;if(z0.length!==u.cameras.length)u.cameras.length=0,S0=!0;for(let n0=0;n0<z0.length;n0++){let p0=z0[n0],D8=null;if(D!==null)D8=D.getViewport(p0);else{let L8=N.getViewSubImage(F,p0);if(D8=L8.viewport,n0===0)J.setRenderTargetTextures(B,L8.colorTexture,L8.depthStencilTexture),J.setRenderTarget(B)}let Q8=T[n0];if(Q8===void 0)Q8=new i8,Q8.layers.enable(n0),Q8.viewport=new R8,T[n0]=Q8;if(Q8.matrix.fromArray(p0.transform.matrix),Q8.matrix.decompose(Q8.position,Q8.quaternion,Q8.scale),Q8.projectionMatrix.fromArray(p0.projectionMatrix),Q8.projectionMatrixInverse.copy(Q8.projectionMatrix).invert(),Q8.viewport.set(D8.x,D8.y,D8.width,D8.height),n0===0)u.matrix.copy(Q8.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale);if(S0===!0)u.cameras.push(Q8)}let j0=Z.enabledFeatures;if(j0&&j0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&k){N=$.getBinding();let n0=N.getDepthInformation(z0[0]);if(n0&&n0.isValid&&n0.texture)P.init(n0,Z.renderState)}if(j0&&j0.includes("camera-access")&&k){J.state.unbindTexture(),N=$.getBinding();for(let n0=0;n0<z0.length;n0++){let p0=z0[n0].camera;if(p0){let D8=E[p0];if(!D8)D8=new xJ,E[p0]=D8;let Q8=N.getCameraImage(p0);D8.sourceTexture=Q8}}}}for(let z0=0;z0<z.length;z0++){let S0=C[z0],j0=z[z0];if(S0!==null&&j0!==void 0)j0.update(S0,$0,Y||W)}if(t)t(a,$0);if($0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:$0});O=null}let M0=new mW;M0.setAnimationLoop(A0),this.setAnimationLoop=function(a){t=a},this.dispose=function(){}}}var NG=new O8,WX=new x0;WX.set(-1,0,0,0,1,0,0,0,1);function qG(J,Q){function $(E,G){if(E.matrixAutoUpdate===!0)E.updateMatrix();G.value.copy(E.matrix)}function Z(E,G){if(G.color.getRGB(E.fogColor.value,c$(J)),G.isFog)E.fogNear.value=G.near,E.fogFar.value=G.far;else if(G.isFogExp2)E.fogDensity.value=G.density}function K(E,G,L,B,z){if(G.isNodeMaterial)G.uniformsNeedUpdate=!1;else if(G.isMeshBasicMaterial)W(E,G);else if(G.isMeshLambertMaterial){if(W(E,G),G.envMap)E.envMapIntensity.value=G.envMapIntensity}else if(G.isMeshToonMaterial)W(E,G),F(E,G);else if(G.isMeshPhongMaterial){if(W(E,G),N(E,G),G.envMap)E.envMapIntensity.value=G.envMapIntensity}else if(G.isMeshStandardMaterial){if(W(E,G),D(E,G),G.isMeshPhysicalMaterial)O(E,G,z)}else if(G.isMeshMatcapMaterial)W(E,G),k(E,G);else if(G.isMeshDepthMaterial)W(E,G);else if(G.isMeshDistanceMaterial)W(E,G),P(E,G);else if(G.isMeshNormalMaterial)W(E,G);else if(G.isLineBasicMaterial){if(X(E,G),G.isLineDashedMaterial)U(E,G)}else if(G.isPointsMaterial)Y(E,G,L,B);else if(G.isSpriteMaterial)H(E,G);else if(G.isShadowMaterial)E.color.value.copy(G.color),E.opacity.value=G.opacity;else if(G.isShaderMaterial)G.uniformsNeedUpdate=!1}function W(E,G){if(E.opacity.value=G.opacity,G.color)E.diffuse.value.copy(G.color);if(G.emissive)E.emissive.value.copy(G.emissive).multiplyScalar(G.emissiveIntensity);if(G.map)E.map.value=G.map,$(G.map,E.mapTransform);if(G.alphaMap)E.alphaMap.value=G.alphaMap,$(G.alphaMap,E.alphaMapTransform);if(G.bumpMap){if(E.bumpMap.value=G.bumpMap,$(G.bumpMap,E.bumpMapTransform),E.bumpScale.value=G.bumpScale,G.side===r8)E.bumpScale.value*=-1}if(G.normalMap){if(E.normalMap.value=G.normalMap,$(G.normalMap,E.normalMapTransform),E.normalScale.value.copy(G.normalScale),G.side===r8)E.normalScale.value.negate()}if(G.displacementMap)E.displacementMap.value=G.displacementMap,$(G.displacementMap,E.displacementMapTransform),E.displacementScale.value=G.displacementScale,E.displacementBias.value=G.displacementBias;if(G.emissiveMap)E.emissiveMap.value=G.emissiveMap,$(G.emissiveMap,E.emissiveMapTransform);if(G.specularMap)E.specularMap.value=G.specularMap,$(G.specularMap,E.specularMapTransform);if(G.alphaTest>0)E.alphaTest.value=G.alphaTest;let L=Q.get(G),B=L.envMap,z=L.envMapRotation;if(B){if(E.envMap.value=B,E.envMapRotation.value.setFromMatrix4(NG.makeRotationFromEuler(z)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)E.envMapRotation.value.premultiply(WX);E.reflectivity.value=G.reflectivity,E.ior.value=G.ior,E.refractionRatio.value=G.refractionRatio}if(G.lightMap)E.lightMap.value=G.lightMap,E.lightMapIntensity.value=G.lightMapIntensity,$(G.lightMap,E.lightMapTransform);if(G.aoMap)E.aoMap.value=G.aoMap,E.aoMapIntensity.value=G.aoMapIntensity,$(G.aoMap,E.aoMapTransform)}function X(E,G){if(E.diffuse.value.copy(G.color),E.opacity.value=G.opacity,G.map)E.map.value=G.map,$(G.map,E.mapTransform)}function U(E,G){E.dashSize.value=G.dashSize,E.totalSize.value=G.dashSize+G.gapSize,E.scale.value=G.scale}function Y(E,G,L,B){if(E.diffuse.value.copy(G.color),E.opacity.value=G.opacity,E.size.value=G.size*L,E.scale.value=B*0.5,G.map)E.map.value=G.map,$(G.map,E.uvTransform);if(G.alphaMap)E.alphaMap.value=G.alphaMap,$(G.alphaMap,E.alphaMapTransform);if(G.alphaTest>0)E.alphaTest.value=G.alphaTest}function H(E,G){if(E.diffuse.value.copy(G.color),E.opacity.value=G.opacity,E.rotation.value=G.rotation,G.map)E.map.value=G.map,$(G.map,E.mapTransform);if(G.alphaMap)E.alphaMap.value=G.alphaMap,$(G.alphaMap,E.alphaMapTransform);if(G.alphaTest>0)E.alphaTest.value=G.alphaTest}function N(E,G){E.specular.value.copy(G.specular),E.shininess.value=Math.max(G.shininess,0.0001)}function F(E,G){if(G.gradientMap)E.gradientMap.value=G.gradientMap}function D(E,G){if(E.metalness.value=G.metalness,G.metalnessMap)E.metalnessMap.value=G.metalnessMap,$(G.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=G.roughness,G.roughnessMap)E.roughnessMap.value=G.roughnessMap,$(G.roughnessMap,E.roughnessMapTransform);if(G.envMap)E.envMapIntensity.value=G.envMapIntensity}function O(E,G,L){if(E.ior.value=G.ior,G.diffuseRoughness>0){if(E.diffuseRoughness.value=G.diffuseRoughness,G.diffuseRoughnessMap)E.diffuseRoughnessMap.value=G.diffuseRoughnessMap,$(G.diffuseRoughnessMap,E.diffuseRoughnessMapTransform)}if(G.sheen>0){if(E.sheenColor.value.copy(G.sheenColor).multiplyScalar(G.sheen),E.sheenRoughness.value=G.sheenRoughness,G.sheenColorMap)E.sheenColorMap.value=G.sheenColorMap,$(G.sheenColorMap,E.sheenColorMapTransform);if(G.sheenRoughnessMap)E.sheenRoughnessMap.value=G.sheenRoughnessMap,$(G.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(G.clearcoat>0){if(E.clearcoat.value=G.clearcoat,E.clearcoatRoughness.value=G.clearcoatRoughness,G.clearcoatMap)E.clearcoatMap.value=G.clearcoatMap,$(G.clearcoatMap,E.clearcoatMapTransform);if(G.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=G.clearcoatRoughnessMap,$(G.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(G.clearcoatNormalMap){if(E.clearcoatNormalMap.value=G.clearcoatNormalMap,$(G.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(G.clearcoatNormalScale),G.side===r8)E.clearcoatNormalScale.value.negate()}}if(G.dispersion>0)E.dispersion.value=G.dispersion;if(G.retroreflectivity>0)E.retroreflectivity.value=G.retroreflectivity;if(G.iridescence>0){if(E.iridescence.value=G.iridescence,E.iridescenceIOR.value=G.iridescenceIOR,E.iridescenceThicknessMinimum.value=G.iridescenceThicknessMinimum,E.iridescenceThicknessMaximum.value=G.iridescenceThicknessMaximum,G.iridescenceMap)E.iridescenceMap.value=G.iridescenceMap,$(G.iridescenceMap,E.iridescenceMapTransform);if(G.iridescenceThicknessMap)E.iridescenceThicknessMap.value=G.iridescenceThicknessMap,$(G.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(G.transmission>0){if(E.transmission.value=G.transmission,E.transmissionSamplerMap.value=L.texture,E.transmissionSamplerSize.value.set(L.width,L.height),G.transmissionMap)E.transmissionMap.value=G.transmissionMap,$(G.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=G.thickness,G.thicknessMap)E.thicknessMap.value=G.thicknessMap,$(G.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=G.attenuationDistance,E.attenuationColor.value.copy(G.attenuationColor)}if(G.anisotropy>0){if(E.anisotropyVector.value.set(G.anisotropy*Math.cos(G.anisotropyRotation),G.anisotropy*Math.sin(G.anisotropyRotation)),G.anisotropyMap)E.anisotropyMap.value=G.anisotropyMap,$(G.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=G.specularIntensity,E.specularColor.value.copy(G.specularColor),G.specularColorMap)E.specularColorMap.value=G.specularColorMap,$(G.specularColorMap,E.specularColorMapTransform);if(G.specularIntensityMap)E.specularIntensityMap.value=G.specularIntensityMap,$(G.specularIntensityMap,E.specularIntensityMapTransform)}function k(E,G){if(G.matcap)E.matcap.value=G.matcap}function P(E,G){let L=Q.get(G).light;E.referencePosition.value.setFromMatrixPosition(L.matrixWorld),E.nearDistance.value=L.shadow.camera.near,E.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function FG(J,Q,$,Z){let K={},W={};function X(L,B){let z=B.program;Z.uniformBlockBinding(L,z,K[L.id])}function U(L,B){let z=K[L.id];if(z===void 0)k(L),z=Y(L),K[L.id]=z,L.addEventListener("dispose",E);let C=B.program;Z.updateUBOMapping(L,C);let A=Q.render.frame;if(W[L.id]!==A)H(L),W[L.id]=A}function Y(L){let B=J.createBuffer(),z=L.__size,C=L.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,z,C),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function H(L){let B=K[L.id],z=L.uniforms,C=L.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let A=0,q=z.length;A<q;A++){let V=z[A];if(Array.isArray(V))for(let w=0,y=V.length;w<y;w++)N(V[w],A,w,C);else N(V,A,0,C)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(L,B,z,C){if(D(L,B,z,C)===!0){let{__offset:A,value:q}=L;if(Array.isArray(q)){let V=0;for(let w=0;w<q.length;w++){let y=q[w],T=P(y,!0);F(y,L.__data,V),V+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else F(q,L.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,L.__data)}}function F(L,B,z){if(typeof L==="number"||typeof L==="boolean")B[z]=L;else if(L.isMatrix3)B[z]=L.elements[0],B[z+1]=L.elements[1],B[z+2]=L.elements[2],B[z+3]=0,B[z+4]=L.elements[3],B[z+5]=L.elements[4],B[z+6]=L.elements[5],B[z+7]=0,B[z+8]=L.elements[6],B[z+9]=L.elements[7],B[z+10]=L.elements[8],B[z+11]=0;else if(ArrayBuffer.isView(L))B.set(L.subarray(0,B.length-z),z);else L.toArray(B,z)}function D(L,B,z,C){let A=L.value,q=B+"_"+z;if(Array.isArray(A)){if(C[q]===void 0)C[q]=[];let V=C[q],w=!1;for(let y=0;y<A.length;y++)if(O(A[y],V,y)===!0)w=!0;return w}return O(A,C,q)}function O(L,B,z){if(B[z]===void 0){if(typeof L==="number"||typeof L==="boolean")B[z]=L;else if(ArrayBuffer.isView(L))B[z]=L.slice();else B[z]=L.clone();return!0}else{let C=B[z];if(typeof L==="number"||typeof L==="boolean"){if(C!==L)return B[z]=L,!0}else if(ArrayBuffer.isView(L))return!0;else if(C.equals(L)===!1)return C.copy(L),!0}return!1}function k(L){let B=L.uniforms,z=0,C=16;for(let q=0,V=B.length;q<V;q++){let w=Array.isArray(B[q])?B[q]:[B[q]];for(let y=0,T=w.length;y<T;y++){let u=w[y],v=Array.isArray(u.value)?u.value:[u.value],b=Array.isArray(B[q])||Array.isArray(u.value),s=z;for(let g=0,Q0=v.length;g<Q0;g++){let n=v[g],t=P(n,b),A0=z%C,M0=A0%t.boundary,a=A0+M0;if(z+=M0,a!==0&&C-a<t.storage)z+=C-a;if(g===0)s=z;z+=t.storage}let e=u.type==="int"?Int32Array:u.type==="uint"?Uint32Array:Float32Array;u.__data=new e((z-s)/Float32Array.BYTES_PER_ELEMENT),u.__offset=s}}let A=z%C;if(A>0)z+=C-A;return L.__size=z,L.__cache={},this}function P(L,B){let z={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")z.boundary=4,z.storage=4;else if(L.isVector2)z.boundary=8,z.storage=8;else if(L.isVector3||L.isColor)z.boundary=16,z.storage=12;else if(L.isVector4)z.boundary=16,z.storage=16;else if(L.isMatrix3)z.boundary=16,z.storage=48;else if(L.isMatrix4)z.boundary=16,z.storage=64;else if(L.isTexture)v0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(L))z.boundary=16,z.storage=L.byteLength;else v0("WebGLRenderer: Unsupported uniform value type.",L);if(B===!0)z.boundary=16,z.storage=Math.ceil(z.storage/16)*16;return z}function E(L){let B=L.target;B.removeEventListener("dispose",E),J.deleteBuffer(K[B.id]),delete K[B.id],delete W[B.id]}function G(){for(let L in K)J.deleteBuffer(K[L]);K={},W={}}return{bind:X,update:U,dispose:G}}var DG=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f6=null;function EG(){if(f6===null)f6=new l$(DG,16,16,I9,S6),f6.name="DFG_LUT",f6.minFilter=H6,f6.magFilter=H6,f6.wrapS=LJ,f6.wrapT=LJ,f6.generateMipmaps=!1,f6.needsUpdate=!0;return f6}class FZ{constructor(J={}){let{canvas:Q=XW(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:X=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:Y=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:F=!1,outputBufferType:D=z6}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=W;let k=D,P=new Set([eQ,tQ,rQ]),E=new Set([z6,Y9,I7,C9,oQ,aQ]),G=new Uint32Array(4),L=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},z=null,C=null,A=[],q=[],V=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,y=!1,T=null,u=null,v=null,b=null;this._outputColorSpace=_J;let s=0,e=0,g=null,Q0=-1,n=null,t=new R8,A0=new R8,M0=null,a=new u0(0),$0=0,z0=Q.width,S0=Q.height,j0=1,B0=null,W8=null,n0=new R8(0,0,z0,S0),p0=new R8(0,0,z0,S0),D8=!1,Q8=new L9,L8=new yJ,B8=!1,f8=!1,D6=new O8,z8=new S,y8=new R8,J6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},n8=!1;function E6(){return g===null?j0:1}let f=$;function O6(M,j){return Q.getContext(M,j)}let Y8,S8,G0,N8,b0,g0,x8,I,R,h,J0,o,K0,U0,l,i,X0,_0,_,c,r,Z0,q0;try{let M={alpha:!0,depth:Z,stencil:K,antialias:X,premultipliedAlpha:U,preserveDrawingBuffer:Y,powerPreference:H,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${qK}`);if(Q.addEventListener("webglcontextlost",W0,!1),Q.addEventListener("webglcontextrestored",m0,!1),Q.addEventListener("webglcontextcreationerror",P0,!1),f===null){if(f=O6("webgl2",M),f===null)if(O6("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}E0()}catch(M){throw Q.removeEventListener("webglcontextlost",W0,!1),Q.removeEventListener("webglcontextrestored",m0,!1),Q.removeEventListener("webglcontextcreationerror",P0,!1),y0("WebGLRenderer: "+M.message),M}function E0(){if(Y8=new PH(f),Y8.init(),r=new YG(f,Y8),S8=new EH(f,Y8,J,r),G0=new XG(f,Y8),S8.reversedDepthBuffer&&F)G0.buffers.depth.setReversed(!0);u=f.createFramebuffer(),v=f.createFramebuffer(),b=f.createFramebuffer(),N8=new _H(f),b0=new n1,g0=new UG(f,Y8,G0,b0,S8,r,N8),x8=new CH(w),I=new w5(f),Z0=new FH(f,I),R=new IH(f,I,N8,Z0),h=new SH(f,R,I,Z0,N8),_0=new TH(f,S8,g0),l=new OH(b0),J0=new c1(w,x8,Y8,S8,Z0,l),o=new qG(w,b0),K0=new i1,U0=new JG(Y8),X0=new qH(w,x8,G0,h,O,U),i=new WG(w,h,S8),q0=new FG(f,N8,S8,G0),_=new DH(f,Y8,N8),c=new wH(f,Y8,N8),N8.programs=J0.programs,w.capabilities=S8,w.extensions=Y8,w.properties=b0,w.renderLists=K0,w.shadowMap=i,w.state=G0,w.info=N8}if(k!==z6)V=new fH(k,Q.width,Q.height,X,Z,K);let k0=new KX(w,f);this.xr=k0,this.getContext=function(){return f},this.getContextAttributes=function(){return f.getContextAttributes()},this.forceContextLoss=function(){let M=Y8.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=Y8.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return j0},this.setPixelRatio=function(M){if(M===void 0||M===j0)return;j0=M,this.setSize(z0,S0,!1)},this.getSize=function(M){return M.set(z0,S0)},this.setSize=function(M,j,d=!0){if(k0.isPresenting){v0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(z0=M,S0=j,Q.width=Math.floor(M*j0),Q.height=Math.floor(j*j0),d===!0)Q.style.width=M+"px",Q.style.height=j+"px";if(V!==null)V.setSize(Q.width,Q.height);this.setViewport(0,0,M,j)},this.getDrawingBufferSize=function(M){return M.set(z0*j0,S0*j0).floor()},this.setDrawingBufferSize=function(M,j,d){if(z0=M,S0=j,j0=d,Q.width=Math.floor(M*d),Q.height=Math.floor(j*d),V!==null)V.setSize(Q.width,Q.height);this.setViewport(0,0,M,j)},this.setEffects=function(M){if(k===z6){y0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let j=0;j<M.length;j++)if(M[j].isOutputPass===!0){v0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(t)},this.getViewport=function(M){return M.copy(n0)},this.setViewport=function(M,j,d,x){if(M.isVector4)n0.set(M.x,M.y,M.z,M.w);else n0.set(M,j,d,x);G0.viewport(t.copy(n0).multiplyScalar(E6()).round())},this.getScissor=function(M){return M.copy(p0)},this.setScissor=function(M,j,d,x){if(M.isVector4)p0.set(M.x,M.y,M.z,M.w);else p0.set(M,j,d,x);G0.scissor(A0.copy(p0).multiplyScalar(E6()).round())},this.getScissorTest=function(){return D8},this.setScissorTest=function(M){G0.setScissorTest(D8=M)},this.setOpaqueSort=function(M){B0=M},this.setTransparentSort=function(M){W8=M},this.getClearColor=function(M){return M.copy(X0.getClearColor())},this.setClearColor=function(){X0.setClearColor(...arguments)},this.getClearAlpha=function(){return X0.getClearAlpha()},this.setClearAlpha=function(){X0.setClearAlpha(...arguments)},this.clear=function(M=!0,j=!0,d=!0){let x=0;if(M){let p=!1;if(g!==null){let Y0=g.texture.format;p=P.has(Y0)}if(p){let Y0=g.texture.type,V0=E.has(Y0),H0=X0.getClearColor(),O0=X0.getClearAlpha(),T0=H0.r,h0=H0.g,o0=H0.b;if(V0)G[0]=T0,G[1]=h0,G[2]=o0,G[3]=O0,f.clearBufferuiv(f.COLOR,0,G);else L[0]=T0,L[1]=h0,L[2]=o0,L[3]=O0,f.clearBufferiv(f.COLOR,0,L)}else x|=f.COLOR_BUFFER_BIT}if(j)x|=f.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(d)x|=f.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(x!==0)f.clear(x)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),T=M},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",W0,!1),Q.removeEventListener("webglcontextrestored",m0,!1),Q.removeEventListener("webglcontextcreationerror",P0,!1),V!==null)V.dispose();X0.dispose(),K0.dispose(),U0.dispose(),g0.dispose(),b0.dispose(),x8.dispose(),h.dispose(),R.dispose(),Z0.dispose(),q0.dispose(),J0.dispose(),k0.dispose(),k0.removeEventListener("sessionstart",IZ),k0.removeEventListener("sessionend",wZ),F9.stop()};function W0(M){M.preventDefault(),x$("WebGLRenderer: Context Lost."),y=!0}function m0(){x$("WebGLRenderer: Context Restored."),y=!1;let M=N8.autoReset,j=i.enabled,d=i.autoUpdate,x=i.needsUpdate,p=i.type;E0(),N8.autoReset=M,i.enabled=j,i.autoUpdate=d,i.needsUpdate=x,i.type=p}function P0(M){y0("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function F0(M){let j=M.target;j.removeEventListener("dispose",F0),l0(j)}function l0(M){A8(M),b0.remove(M)}function A8(M){let j=b0.get(M).programs;if(j!==void 0){if(j.forEach(function(d){J0.releaseProgram(d)}),M.isShaderMaterial||M.isNodeMaterial)J0.releaseShaderCache(M)}}this.renderBufferDirect=function(M,j,d,x,p,Y0){if(j===null)j=J6;let V0=p.isMesh&&p.matrixWorld.determinantAffine()<0,H0=wX(M,j,d,x,p);G0.setMaterial(x,V0);let O0=d.index,T0=1;if(x.wireframe===!0){if(O0=R.getWireframeAttribute(d),O0===void 0)return;T0=2}let h0=d.drawRange,o0=d.attributes.position,C0=h0.start*T0,s0=(h0.start+h0.count)*T0;if(Y0!==null)C0=Math.max(C0,Y0.start*T0),s0=Math.min(s0,(Y0.start+Y0.count)*T0);if(O0!==null)C0=Math.max(C0,0),s0=Math.min(s0,O0.count);else if(o0!==void 0&&o0!==null)C0=Math.max(C0,0),s0=Math.min(s0,o0.count);let V8=s0-C0;if(V8<0||V8===1/0)return;Z0.setup(p,x,H0,d,O0);let q8,H8=_;if(O0!==null)q8=I.get(O0),H8=c,H8.setIndex(q8);if(p.isMesh)if(x.wireframe===!0)G0.setLineWidth(x.wireframeLinewidth*E6()),H8.setMode(f.LINES);else H8.setMode(f.TRIANGLES);else if(p.isLine){let g8=x.linewidth;if(g8===void 0)g8=1;if(G0.setLineWidth(g8*E6()),p.isLineSegments)H8.setMode(f.LINES);else if(p.isLineLoop)H8.setMode(f.LINE_LOOP);else H8.setMode(f.LINE_STRIP)}else if(p.isPoints)H8.setMode(f.POINTS);else if(p.isSprite)H8.setMode(f.TRIANGLES);if(p.isBatchedMesh)if(!Y8.get("WEBGL_multi_draw")){let{_multiDrawStarts:g8,_multiDrawCounts:L0,_multiDrawCount:s8}=p,$8=O0?I.get(O0).bytesPerElement:1,D9=b0.get(x).currentProgram.getUniforms();for(let p8=0;p8<s8;p8++)D9.setValue(f,"_gl_DrawID",p8),H8.render(g8[p8]/$8,L0[p8])}else H8.renderMultiDraw(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount);else if(p.isInstancedMesh)H8.renderInstances(C0,V8,p.count);else if(d.isInstancedBufferGeometry){let g8=d._maxInstanceCount!==void 0?d._maxInstanceCount:1/0,L0=Math.min(d.instanceCount,g8);H8.renderInstances(C0,V8,L0)}else H8.render(C0,V8)};function W6(M,j,d,x){if(T!==null&&M.isNodeMaterial)T.setObject(x,M);if(B8===!0)l.setState(M,d,!1);if(M.transparent===!0&&M.side===Y6&&M.forceSinglePass===!1)M.side=r8,M.needsUpdate=!0,F7(M,j,x),M.side=Q7,M.needsUpdate=!0,F7(M,j,x),M.side=Y6;else F7(M,j,x)}this.compile=function(M,j,d=null){if(d===null)d=M;if(T!==null)T.renderStart(M,j,d);if(C=U0.get(d),C.init(j),q.push(C),d.traverseVisible(function(p){if(p.isLight&&p.layers.test(j.layers)){if(C.pushLight(p),p.castShadow)C.pushShadow(p)}}),M!==d)M.traverseVisible(function(p){if(p.isLight&&p.layers.test(j.layers)){if(C.pushLight(p),p.castShadow)C.pushShadow(p)}});if(C.setupLights(),T!==null)T.updateLights(C.state.lightsArray);if(f8=this.localClippingEnabled,B8=l.init(this.clippingPlanes,f8),B8===!0)l.setGlobalState(this.clippingPlanes,j);if(T!==null)i.render(C.state.shadowsArray,d,j);let x=new Set;if(M.traverse(function(p){if(!(p.isMesh||p.isPoints||p.isLine||p.isSprite))return;let Y0=p.material;if(Y0)if(Array.isArray(Y0))for(let V0=0;V0<Y0.length;V0++){let H0=Y0[V0];W6(H0,d,j,p),x.add(H0)}else W6(Y0,d,j,p),x.add(Y0)}),C=q.pop(),T!==null)T.renderEnd();return x},this.compileAsync=function(M,j,d=null){let x=this.compile(M,j,d);return new Promise((p)=>{function Y0(){if(x.forEach(function(V0){let O0=b0.get(V0).currentProgram;if(O0===void 0||O0.isReady())x.delete(V0)}),x.size===0){p(M);return}setTimeout(Y0,10)}if(Y8.get("KHR_parallel_shader_compile")!==null)Y0();else setTimeout(Y0,10)})};let qQ=null;function PX(M){if(qQ)qQ(M)}function IZ(){F9.stop()}function wZ(){F9.start()}let F9=new mW;if(F9.setAnimationLoop(PX),typeof self!=="undefined")F9.setContext(self);this.setAnimationLoop=function(M){qQ=M,k0.setAnimationLoop(M),M===null?F9.stop():F9.start()},k0.addEventListener("sessionstart",IZ),k0.addEventListener("sessionend",wZ),this.render=function(M,j){if(j!==void 0&&j.isCamera!==!0){y0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(T!==null)T.renderStart(M,j);let d=k0.enabled===!0&&k0.isPresenting===!0,x=V!==null&&(g===null||d)&&V.begin(w,g);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(j.parent===null&&j.matrixWorldAutoUpdate===!0)j.updateMatrixWorld();if(k0.enabled===!0&&k0.isPresenting===!0&&(V===null||V.isCompositing()===!1)){if(k0.cameraAutoUpdate===!0)k0.updateCamera(j);j=k0.getCamera()}if(M.isScene===!0)M.onBeforeRender(w,M,j,g);if(C=U0.get(M,q.length),C.init(j),C.state.textureUnits=g0.getTextureUnits(),q.push(C),D6.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera)L8.setFromArrayCamera(j);else Q8.setFromProjectionMatrix(D6,h$,j.reversedDepth);if(f8=this.localClippingEnabled,B8=l.init(this.clippingPlanes,f8),z=K0.get(M,A.length),z.init(),A.push(z),this.info.render.frame++,k0.enabled===!0&&k0.isPresenting===!0){let V0=w.xr.getDepthSensingMesh();if(V0!==null)FQ(V0,j,-1/0,w.sortObjects)}if(FQ(M,j,0,w.sortObjects),z.finish(),T!==null)T.updateLights(C.state.lightsArray);if(w.sortObjects===!0)z.sort(B0,W8);if(n8=k0.enabled===!1||k0.isPresenting===!1||k0.hasDepthSensing()===!1,n8)X0.addToRenderList(z,M);if(this.info.autoReset===!0)this.info.reset();if(B8===!0)l.beginShadows();let p=C.state.shadowsArray;if(i.render(p,M,j),B8===!0)l.endShadows();if((x&&V.hasRenderPass())===!1){let{opaque:V0,transmissive:H0}=z;if(C.setupLights(),j.isArrayCamera){let O0=j.cameras;if(H0.length>0)for(let T0=0,h0=O0.length;T0<h0;T0++){let o0=O0[T0];TZ(V0,H0,M,o0)}if(n8)X0.render(M);for(let T0=0,h0=O0.length;T0<h0;T0++){let o0=O0[T0];_Z(z,M,o0,o0.viewport)}}else{if(H0.length>0)TZ(V0,H0,M,j);if(n8)X0.render(M);_Z(z,M,j)}}if(g!==null&&e===0)g0.updateMultisampleRenderTarget(g),g0.updateRenderTargetMipmap(g);if(x)V.end(w);if(M.isScene===!0)M.onAfterRender(w,M,j);if(Z0.resetDefaultState(),Q0=-1,n=null,q.pop(),q.length>0){if(C=q[q.length-1],g0.setTextureUnits(C.state.textureUnits),B8===!0)l.setGlobalState(w.clippingPlanes,C.state.camera)}else C=null;if(A.pop(),A.length>0)z=A[A.length-1];else z=null;if(T!==null)T.renderEnd()};function FQ(M,j,d,x){if(M.visible===!1)return;if(M.layers.test(j.layers)){if(M.isGroup)d=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(j)}else if(M.isLight){if(C.pushLight(M),M.castShadow)C.pushShadow(M)}else if(M.isSprite){let V0=j.isArrayCamera?L8:Q8;if(!M.frustumCulled||M.intersectsFrustum(V0)){if(x)y8.setFromMatrixPosition(M.matrixWorld).applyMatrix4(D6);let H0=h.update(M),O0=M.material;if(O0.visible)z.push(M,H0,O0,d,y8.z,null,j)}}else if(M.isMesh||M.isLine||M.isPoints){let V0=j.isArrayCamera?L8:Q8;if(!M.frustumCulled||M.intersectsFrustum(V0)){let H0=h.update(M),O0=M.material;if(x){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();y8.copy(M.boundingSphere.center)}else{if(H0.boundingSphere===null)H0.computeBoundingSphere();y8.copy(H0.boundingSphere.center)}y8.applyMatrix4(M.matrixWorld).applyMatrix4(D6)}if(Array.isArray(O0)){let T0=H0.groups;for(let h0=0,o0=T0.length;h0<o0;h0++){let C0=T0[h0],s0=O0[C0.materialIndex];if(s0&&s0.visible)z.push(M,H0,s0,d,y8.z,C0,j)}}else if(O0.visible)z.push(M,H0,O0,d,y8.z,null,j)}}}let Y0=M.children;for(let V0=0,H0=Y0.length;V0<H0;V0++)FQ(Y0[V0],j,d,x)}function _Z(M,j,d,x){let{opaque:p,transmissive:Y0,transparent:V0}=M;if(C.setupLightsView(d),B8===!0)l.setGlobalState(w.clippingPlanes,d);if(x)G0.viewport(t.copy(x));if(p.length>0)s7(p,j,d);if(Y0.length>0)s7(Y0,j,d);if(V0.length>0)s7(V0,j,d);G0.buffers.depth.setTest(!0),G0.buffers.depth.setMask(!0),G0.buffers.color.setMask(!0),G0.setPolygonOffset(!1)}function TZ(M,j,d,x){if((d.isScene===!0?d.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[x.id]===void 0){let C0=Y8.has("EXT_color_buffer_half_float")||Y8.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[x.id]=new N6(1,1,{generateMipmaps:!0,type:C0?S6:z6,minFilter:Z7,samples:Math.max(4,S8.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a0.workingColorSpace})}let Y0=C.state.transmissionRenderTarget[x.id],V0=x.viewport||t;Y0.setSize(V0.z*w.transmissionResolutionScale,V0.w*w.transmissionResolutionScale);let H0=w.getRenderTarget(),O0=w.getActiveCubeFace(),T0=w.getActiveMipmapLevel();if(w.setRenderTarget(Y0),w.getClearColor(a),$0=w.getClearAlpha(),$0<1)w.setClearColor(16777215,0.5);if(w.clear(),n8)X0.render(d);let h0=w.toneMapping;w.toneMapping=_6;let o0=x.viewport;if(x.viewport!==void 0)x.viewport=void 0;if(C.setupLightsView(x),B8===!0)l.setGlobalState(w.clippingPlanes,x);if(s7(M,d,x),g0.updateMultisampleRenderTarget(Y0),g0.updateRenderTargetMipmap(Y0),Y8.has("WEBGL_multisampled_render_to_texture")===!1){let C0=!1;for(let s0=0,V8=j.length;s0<V8;s0++){let q8=j[s0],{object:H8,geometry:g8,material:L0,group:s8}=q8;if(L0.side===Y6&&H8.layers.test(x.layers)){let $8=L0.side;L0.side=r8,L0.needsUpdate=!0,SZ(H8,d,x,g8,L0,s8),L0.side=$8,L0.needsUpdate=!0,C0=!0}}if(C0===!0)g0.updateMultisampleRenderTarget(Y0),g0.updateRenderTargetMipmap(Y0)}if(w.setRenderTarget(H0,O0,T0),w.setClearColor(a,$0),o0!==void 0)x.viewport=o0;w.toneMapping=h0}function s7(M,j,d){let x=j.isScene===!0?j.overrideMaterial:null;for(let p=0,Y0=M.length;p<Y0;p++){let V0=M[p],{object:H0,geometry:O0,group:T0}=V0,h0=V0.material;if(h0.allowOverride===!0&&x!==null)h0=x;if(H0.layers.test(d.layers))SZ(H0,j,d,O0,h0,T0)}}function SZ(M,j,d,x,p,Y0){if(T!==null&&p.isNodeMaterial)T.setObject(M,p);if(M.onBeforeRender(w,j,d,x,p,Y0),M.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),p.onBeforeRender(w,j,d,x,M,Y0),p.transparent===!0&&p.side===Y6&&p.forceSinglePass===!1)p.side=r8,p.needsUpdate=!0,w.renderBufferDirect(d,j,x,p,M,Y0),p.side=Q7,p.needsUpdate=!0,w.renderBufferDirect(d,j,x,p,M,Y0),p.side=Y6;else w.renderBufferDirect(d,j,x,p,M,Y0);M.onAfterRender(w,j,d,x,p,Y0)}function jZ(M){let j=0;for(let d of M)if(d.texture!==null)j++;return j}function F7(M,j,d){if(j.isScene!==!0)j=J6;let x=b0.get(M),p=C.state.lights,Y0=C.state.shadowsArray,V0=p.state.version,H0=J0.getParameters(M,p.state,Y0,j,d,C.state.lightProbeGridArray),O0=J0.getProgramCacheKey(H0),T0=x.programs;x.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?j.environment:null,x.fog=j.fog;let h0=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(x.envMap=x8.get(M.envMap||x.environment,h0),x.envMapRotation=x.environment!==null&&M.envMap===null?j.environmentRotation:M.envMapRotation,T0===void 0)M.addEventListener("dispose",F0),T0=new Map,x.programs=T0,x.programVariants=new Map;let o0=T0.get(O0);if(o0!==void 0){if(x.currentProgram===o0&&x.lightsStateVersion===V0)return yZ(M,H0),o0}else{if(H0.uniforms=J0.getUniforms(M),T!==null&&M.isNodeMaterial)T.build(M,d,H0);M.onBeforeCompile(H0,w),o0=J0.acquireProgram(H0,O0),T0.set(O0,o0),x.uniforms=H0.uniforms}let C0=x.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)C0.clippingPlanes=l.uniform;if(yZ(M,H0),x.needsLights=TX(M),x.lightsStateVersion=V0,x.needsLights)C0.ambientLightColor.value=p.state.ambient,C0.sunLights.value=p.state.sun,C0.sunLightShadows.value=p.state.sunShadow,C0.directionalLights.value=p.state.directional,C0.directionalLightShadows.value=p.state.directionalShadow,C0.spotLights.value=p.state.spot,C0.spotLightShadows.value=p.state.spotShadow,C0.rectAreaLights.value=p.state.rectArea,C0.ltc_1.value=p.state.rectAreaLTC1,C0.ltc_2.value=p.state.rectAreaLTC2,C0.pointLights.value=p.state.point,C0.pointLightShadows.value=p.state.pointShadow,C0.hemisphereLights.value=p.state.hemi,C0.sunShadowMatrix.value=p.state.sunShadowMatrix,C0.sunShadowCascade.value=p.state.sunShadowCascade,C0.directionalShadowMatrix.value=p.state.directionalShadowMatrix,C0.spotLightMatrix.value=p.state.spotLightMatrix,C0.spotLightMap.value=p.state.spotLightMap,C0.pointShadowMatrix.value=p.state.pointShadowMatrix;return x.numLightProbeGrids=jZ(C.state.lightProbeGridArray),x.currentProgram=o0,x.uniformsList=null,o0}function IX(M,j,d,x,p){let Y0=b0.get(M),V0=Y0.currentProgram.id+","+x+","+p,H0=Y0.programVariants.get(V0);if(H0===void 0)H0=F7(M,j,d),Y0.programVariants.set(V0,H0);else Y0.currentProgram=H0,Y0.uniformsList=null,Y0.outputColorSpace=x,Y0.toneMapping=p;return H0}function fZ(M){if(M.uniformsList===null){let j=M.currentProgram.getUniforms();M.uniformsList=d7.seqWithValue(j.seq,M.uniforms)}return M.uniformsList}function yZ(M,j){let d=b0.get(M);d.outputColorSpace=j.outputColorSpace,d.batching=j.batching,d.batchingColor=j.batchingColor,d.instancing=j.instancing,d.instancingColor=j.instancingColor,d.instancingMorph=j.instancingMorph,d.skinning=j.skinning,d.morphTargets=j.morphTargets,d.morphNormals=j.morphNormals,d.morphColors=j.morphColors,d.morphTargetsCount=j.morphTargetsCount,d.numClippingPlanes=j.numClippingPlanes,d.numIntersection=j.numClipIntersection,d.vertexAlphas=j.vertexAlphas,d.vertexTangents=j.vertexTangents,d.toneMapping=j.toneMapping}function wX(M,j,d,x,p){if(j.isScene!==!0)j=J6;g0.resetTextureUnits();let Y0=j.fog,V0=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?j.environment:null,H0=g===null?w.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:a0.workingColorSpace,O0=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,T0=x8.get(x.envMap||V0,O0),h0=x.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,o0=!!d.attributes.tangent&&(!!x.normalMap||x.anisotropy>0),C0=!!d.morphAttributes.position,s0=!!d.morphAttributes.normal,V8=!!d.morphAttributes.color,q8=_6;if(x.toneMapped){if(g===null||g.isXRRenderTarget===!0)q8=w.toneMapping}let H8=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g8=H8!==void 0?H8.length:0,L0=b0.get(x),s8=C.state.lights;if(B8===!0){if(f8===!0||M!==n){let E8=M===n&&x.id===Q0;l.setState(x,M,E8)}}let $8=!1,D9=!1;if(x.version===L0.__version){if(L0.needsLights&&L0.lightsStateVersion!==s8.state.version)$8=!0;else if(p.isBatchedMesh&&L0.batching===!1)$8=!0;else if(!p.isBatchedMesh&&L0.batching===!0)$8=!0;else if(p.isBatchedMesh&&L0.batchingColor===!0&&p._colorsTexture===null)$8=!0;else if(p.isBatchedMesh&&L0.batchingColor===!1&&p._colorsTexture!==null)$8=!0;else if(p.isInstancedMesh&&L0.instancing===!1)$8=!0;else if(!p.isInstancedMesh&&L0.instancing===!0)$8=!0;else if(p.isSkinnedMesh&&L0.skinning===!1)$8=!0;else if(!p.isSkinnedMesh&&L0.skinning===!0)$8=!0;else if(p.isInstancedMesh&&L0.instancingColor===!0&&p.instanceColor===null)$8=!0;else if(p.isInstancedMesh&&L0.instancingColor===!1&&p.instanceColor!==null)$8=!0;else if(p.isInstancedMesh&&L0.instancingMorph===!0&&p.morphTexture===null)$8=!0;else if(p.isInstancedMesh&&L0.instancingMorph===!1&&p.morphTexture!==null)$8=!0;else if(L0.envMap!==T0)$8=!0;else if(x.fog===!0&&L0.fog!==Y0)$8=!0;else if(L0.numClippingPlanes!==void 0&&(L0.numClippingPlanes!==l.numPlanes||L0.numIntersection!==l.numIntersection))$8=!0;else if(L0.vertexAlphas!==h0)$8=!0;else if(L0.vertexTangents!==o0)$8=!0;else if(L0.morphTargets!==C0)$8=!0;else if(L0.morphNormals!==s0)$8=!0;else if(L0.morphColors!==V8)$8=!0;else if(L0.morphTargetsCount!==g8)$8=!0;else if(L0.numLightProbeGrids!==jZ(C.state.lightProbeGridArray))$8=!0;else if(L0.outputColorSpace!==H0||L0.toneMapping!==q8)D9=!0}else $8=!0,L0.__version=x.version;let p8=L0.currentProgram;if($8===!0||D9===!0){if(p8=D9===!0?IX(x,j,p,H0,q8):F7(x,j,p),T&&x.isNodeMaterial)T.onUpdateProgram(x,p8,L0)}let i7=!1,J9=!1,E9=!1,r0=p8.getUniforms(),j8=L0.uniforms;if(G0.useProgram(p8.program))i7=!0,J9=!0,E9=!0;if(x.id!==Q0)Q0=x.id,J9=!0;if(i7||n!==M){if(G0.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();r0.setValue(f,"projectionMatrix",M.projectionMatrix),r0.setValue(f,"viewMatrix",M.matrixWorldInverse);let I8=r0.map.cameraPosition;if(I8!==void 0)I8.setValue(f,z8.setFromMatrixPosition(M.matrixWorld));if(S8.logarithmicDepthBuffer)r0.setValue(f,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(x.isMeshPhongMaterial||x.isMeshToonMaterial||x.isMeshLambertMaterial||x.isMeshBasicMaterial||x.isMeshStandardMaterial||x.isShaderMaterial)r0.setValue(f,"isOrthographic",M.isOrthographicCamera===!0);if(n!==M)n=M,J9=!0,E9=!0}if(L0.needsLights){if(s8.state.sunShadowMap.length>0)r0.setValue(f,"sunShadowMap",s8.state.sunShadowMap,g0);if(s8.state.directionalShadowMap.length>0)r0.setValue(f,"directionalShadowMap",s8.state.directionalShadowMap,g0);if(s8.state.spotShadowMap.length>0)r0.setValue(f,"spotShadowMap",s8.state.spotShadowMap,g0);if(s8.state.pointShadowMap.length>0)r0.setValue(f,"pointShadowMap",s8.state.pointShadowMap,g0)}if(p.isSkinnedMesh){r0.setOptional(f,p,"bindMatrix"),r0.setOptional(f,p,"bindMatrixInverse");let E8=p.skeleton;if(E8){if(E8.boneTexture===null)E8.computeBoneTexture();r0.setValue(f,"boneTexture",E8.boneTexture,g0)}}if(p.isBatchedMesh){if(r0.setOptional(f,p,"batchingTexture"),r0.setValue(f,"batchingTexture",p._matricesTexture,g0),r0.setOptional(f,p,"batchingIdTexture"),r0.setValue(f,"batchingIdTexture",p._indirectTexture,g0),r0.setOptional(f,p,"batchingColorTexture"),p._colorsTexture!==null)r0.setValue(f,"batchingColorTexture",p._colorsTexture,g0)}let R6=d.morphAttributes;if(R6.position!==void 0||R6.normal!==void 0||R6.color!==void 0)_0.update(p,d,p8);if(J9||L0.receiveShadow!==p.receiveShadow)L0.receiveShadow=p.receiveShadow,r0.setValue(f,"receiveShadow",p.receiveShadow);if((x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial)&&x.envMap===null&&j.environment!==null)j8.envMapIntensity.value=j.environmentIntensity;if(j8.dfgLUT!==void 0)j8.dfgLUT.value=EG();if(J9){if(r0.setValue(f,"toneMappingExposure",w.toneMappingExposure),L0.needsLights)_X(j8,E9);if(Y0&&x.fog===!0)o.refreshFogUniforms(j8,Y0);if(o.refreshMaterialUniforms(j8,x,j0,S0,C.state.transmissionRenderTarget[M.id]),L0.needsLights&&L0.numLightProbeGrids>0){let E8=B,I8=0;for(let C6 of C.state.lightProbeGridArray){if(C6.texture===null)continue;E8.textures[I8]=C6.texture,E8.min[I8]=C6.boundingBox.min,E8.max[I8]=C6.boundingBox.max,E8.resolution[I8]=C6.resolution,E8.intensity[I8]=C6.intensity,I8++}for(let C6 in E8)E8[C6].length=I8;j8.probesSH.value=E8.textures,j8.probesMin.value=E8.min,j8.probesMax.value=E8.max,j8.probesResolution.value=E8.resolution,j8.probesIntensity.value=E8.intensity}d7.upload(f,fZ(L0),j8,g0)}if(x.isShaderMaterial&&x.uniformsNeedUpdate===!0)d7.upload(f,fZ(L0),j8,g0),x.uniformsNeedUpdate=!1;if(x.isSpriteMaterial)r0.setValue(f,"center",p.center);if(r0.setValue(f,"modelViewMatrix",p.modelViewMatrix),r0.setValue(f,"normalMatrix",p.normalMatrix),r0.setValue(f,"modelMatrix",p.matrixWorld),x.uniformsGroups!==void 0){let E8=x.uniformsGroups;for(let I8=0,C6=E8.length;I8<C6;I8++){let bZ=E8[I8];q0.update(bZ,p8),q0.bind(bZ,p8)}}return p8}function _X(M,j){M.ambientLightColor.needsUpdate=j,M.sunLights.needsUpdate=j,M.sunLightShadows.needsUpdate=j,M.directionalLights.needsUpdate=j,M.directionalLightShadows.needsUpdate=j,M.pointLights.needsUpdate=j,M.pointLightShadows.needsUpdate=j,M.spotLights.needsUpdate=j,M.spotLightShadows.needsUpdate=j,M.rectAreaLights.needsUpdate=j,M.hemisphereLights.needsUpdate=j}function TX(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return s},this.getActiveMipmapLevel=function(){return e},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(M,j,d){let x=b0.get(M);if(x.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,x.__autoAllocateDepthBuffer===!1)x.__useRenderToTexture=!1;b0.get(M.texture).__webglTexture=j,b0.get(M.depthTexture).__webglTexture=x.__autoAllocateDepthBuffer?void 0:d,x.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,j){let d=b0.get(M);d.__webglFramebuffer=j,d.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(M,j=0,d=0){g=M,s=j,e=d;let x=null,p=!1,Y0=!1;if(M){let H0=b0.get(M);if(H0.__useDefaultFramebuffer!==void 0){G0.bindFramebuffer(f.FRAMEBUFFER,H0.__webglFramebuffer),t.copy(M.viewport),A0.copy(M.scissor),M0=M.scissorTest,G0.viewport(t),G0.scissor(A0),G0.setScissorTest(M0),Q0=-1;return}else if(H0.__webglFramebuffer===void 0)g0.setupRenderTarget(M);else if(H0.__hasExternalTextures)g0.rebindTextures(M,b0.get(M.texture).__webglTexture,b0.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let h0=M.depthTexture;if(H0.__boundDepthTexture!==h0){if(h0!==null&&b0.has(h0)&&(M.width!==h0.image.width||M.height!==h0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");g0.setupDepthRenderbuffer(M)}}let O0=M.texture;if(O0.isData3DTexture||O0.isDataArrayTexture||O0.isCompressedArrayTexture)Y0=!0;let T0=b0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(T0[j]))x=T0[j][d];else x=T0[j];p=!0}else if(M.samples>0&&g0.useMultisampledRTT(M)===!1)x=b0.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(T0))x=T0[d];else x=T0;t.copy(M.viewport),A0.copy(M.scissor),M0=M.scissorTest}else t.copy(n0).multiplyScalar(j0).round(),A0.copy(p0).multiplyScalar(j0).round(),M0=D8;if(d!==0)x=u;if(G0.bindFramebuffer(f.FRAMEBUFFER,x))G0.drawBuffers(M,x);if(G0.viewport(t),G0.scissor(A0),G0.setScissorTest(M0),p){let H0=b0.get(M.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_CUBE_MAP_POSITIVE_X+j,H0.__webglTexture,d)}else if(Y0){let H0=j;for(let O0=0;O0<M.textures.length;O0++){let T0=b0.get(M.textures[O0]);f.framebufferTextureLayer(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0+O0,T0.__webglTexture,d,H0)}}else if(M!==null&&d!==0){let H0=b0.get(M.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,H0.__webglTexture,d)}Q0=-1};function vZ(M){let j=b0.get(M);if(j.__readFormat!==M.format||j.__readType!==M.type)j.__readFormat=M.format,j.__readType=M.type,j.__formatReadable=S8.textureFormatReadable(M.format),j.__typeReadable=S8.textureTypeReadable(M.type);return j}if(this.readRenderTargetPixels=function(M,j,d,x,p,Y0,V0,H0=0){if(!(M&&M.isWebGLRenderTarget)){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O0=b0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&V0!==void 0)O0=O0[V0];if(Array.isArray(O0))O0=O0[0];if(O0){let T0=G0.getBoundFramebuffer(f.READ_FRAMEBUFFER);G0.bindFramebuffer(f.READ_FRAMEBUFFER,O0);try{let h0=M.textures[H0],o0=h0.format,C0=h0.type;if(M.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+H0);let s0=vZ(h0);if(s0.__formatReadable===!1){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(s0.__typeReadable===!1){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(j>=0&&j<=M.width-x&&(d>=0&&d<=M.height-p))f.readPixels(j,d,x,p,r.convert(o0),r.convert(C0),Y0)}finally{G0.bindFramebuffer(f.READ_FRAMEBUFFER,T0)}}},this.readRenderTargetPixelsAsync=async function(M,j,d,x,p,Y0,V0,H0=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O0=b0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&V0!==void 0)O0=O0[V0];if(Array.isArray(O0))O0=O0[0];if(O0)if(j>=0&&j<=M.width-x&&(d>=0&&d<=M.height-p)){let T0=G0.getBoundFramebuffer(f.READ_FRAMEBUFFER);G0.bindFramebuffer(f.READ_FRAMEBUFFER,O0);let h0=M.textures[H0],o0=h0.format,C0=h0.type;if(M.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+H0);let s0=vZ(h0);if(s0.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(s0.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let V8=f.createBuffer();f.bindBuffer(f.PIXEL_PACK_BUFFER,V8),f.bufferData(f.PIXEL_PACK_BUFFER,Y0.byteLength,f.STREAM_READ),f.readPixels(j,d,x,p,r.convert(o0),r.convert(C0),0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),G0.bindFramebuffer(f.READ_FRAMEBUFFER,T0);let q8=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),await YW(f,q8,4),f.bindBuffer(f.PIXEL_PACK_BUFFER,V8),f.getBufferSubData(f.PIXEL_PACK_BUFFER,0,Y0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),f.deleteBuffer(V8),f.deleteSync(q8),Y0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,j=null,d=0){let x=Math.pow(2,-d),p=Math.floor(M.image.width*x),Y0=Math.floor(M.image.height*x),V0=j!==null?j.x:0,H0=j!==null?j.y:0;g0.setTexture2D(M,0),G0.activeTexture(f.TEXTURE0),f.copyTexSubImage2D(f.TEXTURE_2D,d,0,0,V0,H0,p,Y0),G0.unbindTexture()},this.copyTextureToTexture=function(M,j,d=null,x=null,p=0,Y0=0){let V0,H0,O0,T0,h0,o0,C0,s0,V8,q8=M.isCompressedTexture?M.mipmaps[Y0]:M.image;if(d!==null)V0=d.max.x-d.min.x,H0=d.max.y-d.min.y,O0=d.isBox3?d.max.z-d.min.z:1,T0=d.min.x,h0=d.min.y,o0=d.isBox3?d.min.z:0;else{let r0=Math.pow(2,-p);if(V0=Math.floor(M.width*r0),H0=Math.floor(M.height*r0),M.isDataArrayTexture)O0=q8.depth;else if(M.isData3DTexture)O0=Math.floor(q8.depth*r0);else O0=1;T0=0,h0=0,o0=0}if(x!==null)C0=x.x,s0=x.y,V8=x.z;else C0=0,s0=0,V8=0;let H8=r.convert(j.format),g8=r.convert(j.type),L0;if(j.isData3DTexture)g0.setTexture3D(j,0),L0=f.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)g0.setTexture2DArray(j,0),L0=f.TEXTURE_2D_ARRAY;else g0.setTexture2D(j,0),L0=f.TEXTURE_2D;G0.activeTexture(f.TEXTURE0),G0.pixelStorei(f.UNPACK_FLIP_Y_WEBGL,j.flipY),G0.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),G0.pixelStorei(f.UNPACK_ALIGNMENT,j.unpackAlignment);let s8=G0.getParameter(f.UNPACK_ROW_LENGTH),$8=G0.getParameter(f.UNPACK_IMAGE_HEIGHT),D9=G0.getParameter(f.UNPACK_SKIP_PIXELS),p8=G0.getParameter(f.UNPACK_SKIP_ROWS),i7=G0.getParameter(f.UNPACK_SKIP_IMAGES);G0.pixelStorei(f.UNPACK_ROW_LENGTH,q8.width),G0.pixelStorei(f.UNPACK_IMAGE_HEIGHT,q8.height),G0.pixelStorei(f.UNPACK_SKIP_PIXELS,T0),G0.pixelStorei(f.UNPACK_SKIP_ROWS,h0),G0.pixelStorei(f.UNPACK_SKIP_IMAGES,o0);let J9=M.isDataArrayTexture||M.isData3DTexture,E9=j.isDataArrayTexture||j.isData3DTexture;if(M.isDepthTexture){let r0=b0.get(M),j8=b0.get(j),R6=b0.get(r0.__renderTarget),E8=b0.get(j8.__renderTarget);G0.bindFramebuffer(f.READ_FRAMEBUFFER,R6.__webglFramebuffer),G0.bindFramebuffer(f.DRAW_FRAMEBUFFER,E8.__webglFramebuffer);for(let I8=0;I8<O0;I8++){if(J9)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,b0.get(M).__webglTexture,p,o0+I8),f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,b0.get(j).__webglTexture,Y0,V8+I8);f.blitFramebuffer(T0,h0,T0+V0,h0+H0,C0,s0,C0+V0,s0+H0,f.DEPTH_BUFFER_BIT,f.NEAREST)}G0.bindFramebuffer(f.READ_FRAMEBUFFER,null),G0.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(p!==0||M.isRenderTargetTexture||b0.has(M)){let r0=b0.get(M),j8=b0.get(j);G0.bindFramebuffer(f.READ_FRAMEBUFFER,v),G0.bindFramebuffer(f.DRAW_FRAMEBUFFER,b);for(let R6=0;R6<O0;R6++){if(J9)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,r0.__webglTexture,p,o0+R6);else f.framebufferTexture2D(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,r0.__webglTexture,p);if(E9)f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,j8.__webglTexture,Y0,V8+R6);else f.framebufferTexture2D(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,j8.__webglTexture,Y0);if(p!==0)f.blitFramebuffer(T0,h0,T0+V0,h0+H0,C0,s0,C0+V0,s0+H0,f.COLOR_BUFFER_BIT,f.NEAREST);else if(E9)f.copyTexSubImage3D(L0,Y0,C0,s0,V8+R6,T0,h0,V0,H0);else f.copyTexSubImage2D(L0,Y0,C0,s0,T0,h0,V0,H0)}G0.bindFramebuffer(f.READ_FRAMEBUFFER,null),G0.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(E9)if(M.isDataTexture||M.isData3DTexture)f.texSubImage3D(L0,Y0,C0,s0,V8,V0,H0,O0,H8,g8,q8.data);else if(j.isCompressedArrayTexture)f.compressedTexSubImage3D(L0,Y0,C0,s0,V8,q8.width,q8.height,O0,H8,q8.data);else f.texSubImage3D(L0,Y0,C0,s0,V8,V0,H0,O0,H8,g8,q8);else if(M.isDataTexture)f.texSubImage2D(f.TEXTURE_2D,Y0,C0,s0,V0,H0,H8,g8,q8.data);else if(M.isCompressedTexture)f.compressedTexSubImage2D(f.TEXTURE_2D,Y0,C0,s0,q8.width,q8.height,H8,q8.data);else f.texSubImage2D(f.TEXTURE_2D,Y0,C0,s0,V0,H0,H8,g8,q8);if(G0.pixelStorei(f.UNPACK_ROW_LENGTH,s8),G0.pixelStorei(f.UNPACK_IMAGE_HEIGHT,$8),G0.pixelStorei(f.UNPACK_SKIP_PIXELS,D9),G0.pixelStorei(f.UNPACK_SKIP_ROWS,p8),G0.pixelStorei(f.UNPACK_SKIP_IMAGES,i7),Y0===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0)f.generateMipmap(L0);G0.unbindTexture()},this.initRenderTarget=function(M){if(b0.get(M).__webglFramebuffer===void 0)g0.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)g0.setTextureCube(M,0);else if(M.isData3DTexture)g0.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)g0.setTexture2DArray(M,0);else g0.setTexture2D(M,0);G0.unbindTexture()},this.resetState=function(){s=0,e=0,g=null,G0.reset(),Z0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return h$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=a0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=a0._getUnpackColorSpace()}}var t6={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},e0=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +200€",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+100€ Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],XX=[0,50,100,200],DZ=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra 200€.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras 200€).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras 200€).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras 200€.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras 150€.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas 75€.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas 25€ por cada casa y 100€ por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das 25€ a cada jugador.",action:"payEach",amount:25}],EZ=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras 200€.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras 100€.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas 50€.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras 30€ de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras 50€.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas 100€.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras 100€.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas 50€.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: 40€ por casa y 115€ por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra 200€.",action:"moveTo",target:0}],q9=[{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna 3D",color:"#16a34a",hex:2278750},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco 3D",color:"#8b5cf6",hex:9133302},{id:"car",emoji:"\uD83C\uDFCE️",label:"Deportivo 3D",color:"#dc2626",hex:15680580},{id:"crown",emoji:"\uD83D\uDC51",label:"Corona Oro 3D",color:"#eab308",hex:16436245},{id:"guitar",emoji:"\uD83C\uDFB8",label:"Guitarra 3D",color:"#ea580c",hex:16347926},{id:"bag",emoji:"\uD83C\uDF92",label:"Mochila IES 3D",color:"#2563eb",hex:3900150}];var UX={type:"change"},RZ={type:"start"},HX={type:"end"},$Q=new W7,YX=new U6,OG=Math.cos(70*H9.DEG2RAD),T8=new S,e8=2*Math.PI,Z8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},OZ=0.000001;class kZ extends sJ{constructor(J,Q=null){super(J,Q);if(this.state=Z8.NONE,this.target=new S,this.cursor=new S,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:W9.ROTATE,MIDDLE:W9.DOLLY,RIGHT:W9.PAN},this.touches={ONE:X9.ROTATE,TWO:X9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new S,this._lastQuaternion=new G6,this._lastTargetPosition=new S,this._quat=new G6().setFromUnitVectors(J.up,new S(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new p7,this._sphericalDelta=new p7,this._scale=1,this._panOffset=new S,this._rotateStart=new w0,this._rotateEnd=new w0,this._rotateDelta=new w0,this._panStart=new w0,this._panEnd=new w0,this._panDelta=new w0,this._dollyStart=new w0,this._dollyEnd=new w0,this._dollyDelta=new w0,this._dollyDirection=new S,this._mouse=new w0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kG.bind(this),this._onPointerDown=RG.bind(this),this._onPointerUp=MG.bind(this),this._onContextMenu=PG.bind(this),this._onMouseWheel=zG.bind(this),this._onKeyDown=BG.bind(this),this._onTouchStart=AG.bind(this),this._onTouchMove=CG.bind(this),this._onMouseDown=VG.bind(this),this._onMouseMove=LG.bind(this),this._interceptControlDown=IG.bind(this),this._interceptControlUp=wG.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Z8.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(UX),this.update(),this.state=Z8.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if(T8.copy(Q).sub(this.target),T8.applyQuaternion(this._quat),this._spherical.setFromVector3(T8),this.autoRotate&&this.state===Z8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=e8;else if($>Math.PI)$-=e8;if(Z<-Math.PI)Z+=e8;else if(Z>Math.PI)Z-=e8;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let W=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=W!=this._spherical.radius}if(T8.setFromSpherical(this._spherical),T8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(T8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let W=null;if(this.object.isPerspectiveCamera){let X=T8.length();W=this._clampDistance(X*this._scale);let U=X-W;this.object.position.addScaledVector(this._dollyDirection,U),this.object.updateMatrixWorld(),K=!!U}else if(this.object.isOrthographicCamera){let X=new S(this._mouse.x,this._mouse.y,0);X.unproject(this.object);let U=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=U!==this.object.zoom;let Y=new S(this._mouse.x,this._mouse.y,0);Y.unproject(this.object),this.object.position.sub(Y).add(X),this.object.updateMatrixWorld(),W=T8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(W!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(W).add(this.object.position);else if($Q.origin.copy(this.object.position),$Q.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($Q.direction))<OG)this.object.lookAt(this.target);else YX.setFromNormalAndCoplanarPoint(this.object.up,this.target),$Q.intersectPlane(YX,this.target)}else if(this.object.isOrthographicCamera){let W=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),W!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>OZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>OZ||this._lastTargetPosition.distanceToSquared(this.target)>OZ)return this.dispatchEvent(UX),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return e8/60*this.autoRotateSpeed*J;else return e8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){T8.setFromMatrixColumn(Q,0),T8.multiplyScalar(-J),this._panOffset.add(T8)}_panUp(J,Q){if(this.screenSpacePanning===!0)T8.setFromMatrixColumn(Q,1);else T8.setFromMatrixColumn(Q,0),T8.crossVectors(this.object.up,T8);T8.multiplyScalar(J),this._panOffset.add(T8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;T8.copy(Z).sub(this.target);let K=T8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,W=$.width,X=$.height;this._mouse.x=Z/W*2-1,this._mouse.y=-(K/X)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientY),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(e8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(e8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(e8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-e8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(e8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-e8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(e8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(e8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let W=(J.pageX+Q.x)*0.5,X=(J.pageY+Q.y)*0.5;this._updateZoomParameters(W,X)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new w0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function RG(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function kG(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function MG(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(HX),this.state=Z8.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function VG(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case W9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=Z8.DOLLY;break;case W9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=Z8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=Z8.ROTATE}break;case W9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=Z8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=Z8.PAN}break;default:this.state=Z8.NONE}if(this.state!==Z8.NONE)this.dispatchEvent(RZ)}function LG(J){switch(this.state){case Z8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case Z8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case Z8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function zG(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==Z8.NONE)return;J.preventDefault(),this.dispatchEvent(RZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(HX)}function BG(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function AG(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case X9.ROTATE:if(this.enableRotate===!1){this.state=Z8.NONE;break}this._handleTouchStartRotate(J),this.state=Z8.TOUCH_ROTATE;break;case X9.PAN:if(this.enablePan===!1){this.state=Z8.NONE;break}this._handleTouchStartPan(J),this.state=Z8.TOUCH_PAN;break;default:this.state=Z8.NONE}break;case 2:switch(this.touches.TWO){case X9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=Z8.TOUCH_DOLLY_PAN;break;case X9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=Z8.TOUCH_DOLLY_ROTATE;break;default:this.state=Z8.NONE}break;default:this.state=Z8.NONE}if(this.state!==Z8.NONE)this.dispatchEvent(RZ)}function CG(J){switch(this._trackPointer(J),this.state){case Z8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case Z8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case Z8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case Z8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=Z8.NONE}}function PG(J){if(this.enabled===!1)return;J.preventDefault()}function IG(J){if(J.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function wG(J){if(J.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function l7(J,Q){let $=document.createElement("canvas");return $.width=J,$.height=Q,$}function c7(J,Q=8){let $=new bJ(J);return $.colorSpace=_J,$.anisotropy=Q,$.needsUpdate=!0,$}function ZQ(J,Q,$,Z,K,W,X=3){let U=Q.split(" "),Y=[],H="";for(let D of U){let O=H?`${H} ${D}`:D;if(J.measureText(O).width>K&&H)Y.push(H),H=D;else H=O}if(H)Y.push(H);let N=Y.slice(0,X),F=(N.length-1)*W;N.forEach((D,O)=>{J.fillText(D,$,Z-F/2+O*W)})}function GX(J){let $=J.id%10===0?384:256,Z=384,K=l7($,384),W=K.getContext("2d");if(J.type==="station"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#16132b"),X.addColorStop(1,"#2a1f4d"),W.fillStyle=X}else if(J.type==="festivity"){let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#fff7ed"),X.addColorStop(1,"#fed7aa"),W.fillStyle=X}else if(J.type==="go"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#dcfce7"),X.addColorStop(1,"#bbf7d0"),W.fillStyle=X}else if(J.type==="jail")W.fillStyle="#e5e7eb";else if(J.type==="parking"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#ecfccb"),X.addColorStop(1,"#fef08a"),W.fillStyle=X}else if(J.type==="gojail"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#fee2e2"),X.addColorStop(1,"#fecaca"),W.fillStyle=X}else{let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#f4f8ef"),X.addColorStop(1,"#e6efe0"),W.fillStyle=X}W.fillRect(0,0,$,384),W.fillStyle="rgba(0,0,0,0.025)";for(let X=0;X<160;X++)W.fillRect(Math.random()*$,Math.random()*384,2,2);if(W.strokeStyle="#1b2b21",W.lineWidth=8,W.strokeRect(4,4,$-8,376),W.textAlign="center",W.textBaseline="middle",J.type==="property"){let X=t6[J.group];W.fillStyle=X.bg,W.fillRect(8,8,$-16,86),W.strokeStyle="#1b2b21",W.lineWidth=6,W.beginPath(),W.moveTo(8,94),W.lineTo($-8,94),W.stroke(),W.fillStyle="rgba(255,255,255,0.16)",W.fillRect(8,8,$-16,28),W.fillStyle="#122017",W.font="800 30px system-ui, -apple-system, sans-serif",ZQ(W,J.name.toUpperCase(),$/2,198,$-28,34,3),W.strokeStyle="rgba(27,43,33,0.18)",W.lineWidth=3,W.beginPath(),W.moveTo(42,290),W.lineTo($-42,290),W.stroke(),W.fillStyle="#163020",W.font="900 38px system-ui, -apple-system, sans-serif",W.fillText(`${J.price}€`,$/2,336)}else if(J.type==="station"){let X=J.id===5?"#f59e0b":J.id===15?"#22d3ee":"#c084fc";W.strokeStyle=X,W.lineWidth=8,W.strokeRect(14,14,$-28,356),W.fillStyle=X,W.font="800 20px system-ui, sans-serif",W.fillText(J.sub.toUpperCase(),$/2,54),W.font="68px serif",W.fillText(J.icon,$/2,142),W.fillStyle="#ffffff",W.font="900 34px system-ui, sans-serif",ZQ(W,J.name,$/2,240,$-32,38,2),W.fillStyle="#fde047",W.font="900 38px system-ui, sans-serif",W.fillText(`${J.price}€`,$/2,332)}else if(J.type==="jail"){W.fillStyle="#ffedd5",W.fillRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="#c2410c";for(let X=$*0.3;X<$-16;X+=26)W.fillRect(X,8,7,276.48);W.strokeStyle="#1b2b21",W.lineWidth=7,W.strokeRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="rgba(255,247,237,0.95)",W.fillRect($*0.31,76.80000000000001,$*0.62,128),W.strokeStyle="#9a3412",W.lineWidth=5,W.strokeRect($*0.31,76.80000000000001,$*0.62,128),W.fillStyle="#7c2d12",W.font="900 28px system-ui, sans-serif",W.fillText("IES GONZALO",$*0.62,111.35999999999999),W.fillText("NAZARENO",$*0.62,145.92000000000002),W.fillStyle="#b91c1c",W.font="800 20px system-ui, sans-serif",W.fillText("CÁRCEL / JEFATURA",$*0.62,180.48),W.fillStyle="#334155",W.font="900 24px system-ui, sans-serif",W.fillText("SOLO DE VISITA",$*0.54,334.08)}else if(J.type==="go")W.fillStyle="#14532d",W.font="900 48px system-ui, sans-serif",W.fillText("SALIDA",$/2,118),W.fillStyle="#166534",W.font="700 24px system-ui, sans-serif",W.fillText("Pza. Constitución",$/2,174),W.fillStyle="#dc2626",W.font="900 44px system-ui, sans-serif",W.fillText("COBRA 200€",$/2,245),W.font="900 54px system-ui, sans-serif",W.fillText("←",$/2,322);else if(J.type==="parking")W.fillStyle="#365314",W.font="74px serif",W.fillText("\uD83C\uDF33",$/2,110),W.font="900 36px system-ui, sans-serif",W.fillText("LA ALQUERÍA",$/2,215),W.fillStyle="#4d7c0f",W.font="800 26px system-ui, sans-serif",W.fillText("PARKING GRATIS",$/2,278);else if(J.type==="gojail")W.font="74px serif",W.fillText("\uD83D\uDEA8",$/2,98),W.fillStyle="#991b1b",W.font="900 32px system-ui, sans-serif",ZQ(W,"¡AL GONZALO NAZARENO!",$/2,216,$-38,38,3),W.fillStyle="#b91c1c",W.font="800 22px system-ui, sans-serif",W.fillText("SIN COBRAR 200€",$/2,326);else{W.font="76px serif",W.fillText(J.icon||"\uD83D\uDCCD",$/2,108),W.fillStyle=J.type==="festivity"?"#7c2d12":"#14261c",W.font="900 30px system-ui, sans-serif",ZQ(W,J.name.toUpperCase(),$/2,224,$-26,35,3);let X=J.type==="tax"?`PAGA ${J.amount}€`:J.type==="utility"?`${J.price}€`:J.type==="festivity"?`+${J.bonus}€`:J.type==="chance"?"ROBA CARTA":"COMUNIDAD";W.fillStyle=J.type==="tax"?"#b91c1c":J.type==="festivity"?"#c2410c":"#1e3a29",W.font="900 30px system-ui, sans-serif",W.fillText(X,$/2,330)}return c7(K,8)}function NX(){let Q=l7(1024,1024),$=Q.getContext("2d"),Z=$.createRadialGradient(512,512,60,512,512,737.28);Z.addColorStop(0,"#eef5e7"),Z.addColorStop(0.65,"#d7e7ce"),Z.addColorStop(1,"#bdd6b4"),$.fillStyle=Z,$.fillRect(0,0,1024,1024),$.strokeStyle="#2d4f39",$.lineWidth=10,$.strokeRect(26,26,972,972),$.strokeStyle="#b45309",$.lineWidth=4,$.strokeRect(42,42,940,940),$.strokeStyle="rgba(45, 79, 57, 0.14)",$.lineWidth=2;for(let X=60;X<964;X+=48)$.beginPath(),$.moveTo(X,60),$.lineTo(X,964),$.stroke(),$.beginPath(),$.moveTo(60,X),$.lineTo(964,X),$.stroke();$.save(),$.beginPath(),$.arc(512,536,210,0,Math.PI*2);let K=$.createRadialGradient(512,536,20,512,536,210);K.addColorStop(0,"#1e4d36"),K.addColorStop(1,"#123324"),$.fillStyle=K,$.fill(),$.lineWidth=10,$.strokeStyle="#d97706",$.stroke(),$.restore(),$.save(),$.translate(512,206),$.fillStyle="#991b1b",$.fillRect(-310,-56,620,112),$.fillStyle="#dc2626",$.fillRect(-302,-48,604,96),$.strokeStyle="#fef3c7",$.lineWidth=6,$.strokeRect(-294,-40,588,80),$.fillStyle="#fffbeb",$.textAlign="center",$.textBaseline="middle",$.font="900 58px system-ui, -apple-system, sans-serif",$.fillText("DOS HERMANAS",0,2),$.restore(),$.fillStyle="#1b3826",$.textAlign="center",$.font="800 24px system-ui, sans-serif",$.fillText("MONOPOLY 3D · EDICIÓN NAZARENA",512,294),$.fillStyle="#334e3c",$.font="700 20px system-ui, sans-serif",$.fillText("PRIVÉ · LA B3 · CLUB KRISTAL  |  IES GONZALO NAZARENO",512,932);let W=(X,U,Y,H,N)=>{$.save(),$.translate(X,U),$.rotate(Y),$.fillStyle="rgba(255,255,255,0.65)",$.fillRect(-95,-58,190,116),$.strokeStyle=N,$.lineWidth=5,$.setLineDash([12,8]),$.strokeRect(-95,-58,190,116),$.setLineDash([]),$.fillStyle=N,$.font="900 22px system-ui, sans-serif",$.fillText(H,0,0),$.restore()};return W(186,816,-0.42,"CAJA NAZARENA","#b45309"),W(838,816,0.42,"SUERTE","#15803d"),c7(Q,8)}function qX(){let J=l7(512,512),Q=J.getContext("2d");Q.fillStyle="#4a2c18",Q.fillRect(0,0,512,512);for(let Z=0;Z<512;Z+=2){let K=Math.sin(Z*0.08)*14+(Math.random()-0.5)*10;Q.fillStyle=`rgb(${78+K}, ${46+K*0.6}, ${25+K*0.35})`,Q.fillRect(0,Z,512,2)}let $=c7(J,4);return $.wrapS=P7,$.wrapT=P7,$.repeat.set(3,3),$}function h9(J,Q,$,Z="#ffffff"){let K=l7(512,160),W=K.getContext("2d");return W.fillStyle=Q,W.fillRect(0,0,512,160),W.strokeStyle=Z,W.lineWidth=10,W.strokeRect(8,8,496,144),W.fillStyle=$,W.textAlign="center",W.textBaseline="middle",W.font="900 54px system-ui, sans-serif",W.fillText(J,256,84,460),c7(K,4)}function FX(J){let $=l7(256,256),Z=$.getContext("2d"),K=Z.createRadialGradient(97.28,89.6,16,128,128,179.2);K.addColorStop(0,"#ffffff"),K.addColorStop(1,"#ebe6d8"),Z.fillStyle=K,Z.fillRect(0,0,256,256),Z.strokeStyle="#d4ccb8",Z.lineWidth=12,Z.strokeRect(6,6,244,244);let W={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[X,U]of W[J])Z.beginPath(),Z.arc(X*256,U*256,24,0,Math.PI*2),Z.fillStyle=J===1?"#b91c1c":"#111827",Z.fill();return c7($,4)}function v6(J){return J.castShadow=!0,J.receiveShadow=!0,J}function I0(J,Q,$,Z,K=0,W=0,X=0){let U=v6(new R0(new k8(J,Q,$),Z));return U.position.set(K,W,X),U}function A6(J,Q,$,Z,K,W=0,X=0,U=0){let Y=v6(new R0(new d8(J,Q,$,Z),K));return Y.position.set(W,X,U),Y}function H7(J=1,Q=!1){let $=new i0,Z=A6(0.06*J,0.09*J,0.45*J,7,new N0({color:7029795,roughness:0.9}),0,0.22*J,0);$.add(Z);let K=new N0({color:Q?1994545:1467700,roughness:0.8}),W=v6(new R0(new y7(0.32*J,1),K));if(W.position.set(0,0.58*J,0),$.add(W),Q){let X=new N0({color:16347926,roughness:0.4}),U=[[0.2,0.55,0.14],[-0.18,0.62,0.12],[0.05,0.72,-0.18],[-0.12,0.48,-0.16]];for(let[Y,H,N]of U){let F=new R0(new K6(0.055*J,8,8),X);F.position.set(Y*J,H*J,N*J),$.add(F)}}return $}function DX(J,Q,$,Z){let K=new i0;J.add(K);let W=new N0({color:16249575,roughness:0.85}),X=new N0({color:15114558,roughness:0.78}),U=new N0({color:12143148,roughness:0.82}),Y=new N0({color:1976635,metalness:0.65,roughness:0.35}),H=new N0({color:8246268,metalness:0.4,roughness:0.15}),N=new N0({color:3359061,emissive:16765286,emissiveIntensity:0.15,roughness:0.25});$.push({mat:N,day:0.1,night:1.4});function F(G,L,B=1.15,z=0){let C=Q(G),A=new i0;return A.position.set(C.x+C.outX*B,C.y+z,C.z+C.outZ*B),A.rotation.y=C.rotY+Math.PI,A.add(L),K.add(A),A}{let G=new i0;G.add(I0(2.8,0.12,2.2,new N0({color:13358561,roughness:0.9}),0,0.06,0)),G.add(I0(2.3,0.95,1.05,W,0,0.58,-0.35)),G.add(I0(2.36,0.18,1.1,X,0,0.19,-0.35));let L=v6(new R0(new h8(1.72,0.48,4),U));L.rotation.y=Math.PI/4,L.scale.set(1.1,1,0.65),L.position.set(0,1.28,-0.35),G.add(L);for(let A=-3;A<=3;A++)G.add(I0(0.22,0.22,0.04,N,A*0.3,0.78,0.18)),G.add(I0(0.22,0.22,0.04,N,A*0.3,0.44,0.18)),G.add(I0(0.025,0.24,0.06,Y,A*0.3-0.05,0.78,0.19)),G.add(I0(0.025,0.24,0.06,Y,A*0.3+0.05,0.78,0.19));for(let A=-1.25;A<=1.25;A+=0.2)G.add(I0(0.035,0.48,0.035,Y,A,0.34,0.92));G.add(I0(2.55,0.04,0.05,Y,0,0.54,0.92)),G.add(I0(0.16,0.62,0.16,X,-0.36,0.41,0.92)),G.add(I0(0.16,0.62,0.16,X,0.36,0.41,0.92)),G.add(A6(0.03,0.03,0.55,6,Y,0.95,0.38,0.55)),G.add(I0(0.28,0.2,0.03,W,0.95,0.64,0.52));let B=new N0({map:h9("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c"),emissive:16772565,emissiveMap:h9("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c"),emissiveIntensity:0.35});$.push({mat:B,day:0.25,night:1.3}),G.add(I0(1.9,0.42,0.08,B,0,1.56,0.15));let z=Q(10),C=new i0;C.position.set(z.x-1.9,z.y,z.z+1.9),C.rotation.y=Math.PI*0.25,C.add(G),K.add(C)}{let G=new i0,L=new N0({color:1512735,metalness:0.35,roughness:0.35}),B=new N0({color:16096779,metalness:0.85,roughness:0.2,emissive:7877903,emissiveIntensity:0.25});$.push({mat:B,day:0.2,night:1.1}),G.add(I0(2.1,0.92,1.25,L,0,0.46,0)),G.add(I0(2.2,0.1,1.35,B,0,0.96,0)),G.add(A6(0.06,0.06,0.82,10,B,-0.62,0.42,0.66)),G.add(A6(0.06,0.06,0.82,10,B,0.62,0.42,0.66)),G.add(I0(0.75,0.03,0.65,new N0({color:10033947,roughness:0.9}),0,0.02,0.88));let z=h9("★ PRIVÉ ★","#14101f","#fde047","#f59e0b"),C=new N0({map:z,emissive:16638023,emissiveMap:z,emissiveIntensity:0.55});$.push({mat:C,day:0.45,night:1.8}),G.add(I0(1.55,0.42,0.08,C,0,1.24,0.55));let A=new B6({color:16638023,transparent:!0,opacity:0.14,depthWrite:!1,blending:B9}),q=new R0(new h8(0.45,2.4,12,1,!0),A);q.position.set(-0.7,2.1,0);let V=new R0(new h8(0.45,2.4,12,1,!0),A);V.position.set(0.7,2.1,0),G.add(q,V),Z.push((w,y)=>{A.opacity=y?0.24:0.06,q.rotation.z=Math.sin(w*1.6)*0.42,V.rotation.z=-Math.sin(w*1.6+1)*0.42}),F(5,G,1.72)}{let G=new i0,L=new N0({color:1120295,metalness:0.4,roughness:0.45}),B=new N0({color:2282478,emissive:440020,emissiveIntensity:0.7}),z=new N0({color:16020150,emissive:15485081,emissiveIntensity:0.7});$.push({mat:B,day:0.6,night:2.2}),$.push({mat:z,day:0.6,night:2.2}),G.add(I0(2.3,0.88,1.35,L,0,0.44,0)),G.add(I0(1.1,1.22,0.9,L,-0.5,0.61,-0.1)),G.add(I0(2.34,0.06,1.38,B,0,0.86,0)),G.add(I0(2.34,0.05,1.38,z,0,0.28,0));let C=h9("LA B3 CLUB","#0b1020","#22d3ee","#ec4899"),A=new N0({map:C,emissive:6809849,emissiveMap:C,emissiveIntensity:0.6});$.push({mat:A,day:0.5,night:2}),G.add(I0(1.7,0.46,0.1,A,0.2,1.32,0.45));let q=new B6({color:2282478,transparent:!0,opacity:0.15,depthWrite:!1,blending:B9}),V=new B6({color:15485081,transparent:!0,opacity:0.15,depthWrite:!1,blending:B9}),w=new R0(new h8(0.48,2.7,12,1,!0),q);w.position.set(-0.6,2.25,0);let y=new R0(new h8(0.48,2.7,12,1,!0),V);y.position.set(0.6,2.25,0),G.add(w,y),Z.push((T,u)=>{let v=0.85+Math.sin(T*5.2)*0.15;q.opacity=(u?0.28:0.07)*v,V.opacity=(u?0.28:0.07)*v,w.rotation.z=Math.cos(T*2.1)*0.48,w.rotation.x=Math.sin(T*1.4)*0.25,y.rotation.z=-Math.cos(T*2.1+0.8)*0.48,y.rotation.x=-Math.sin(T*1.4)*0.25}),F(15,G,1.4)}{let G=new i0,L=new N0({color:1973067,metalness:0.5,roughness:0.25}),B=new N0({color:10875900,emissive:6514417,emissiveIntensity:0.35,metalness:0.7,roughness:0.08,transparent:!0,opacity:0.82});$.push({mat:B,day:0.3,night:1.4}),G.add(I0(2.15,0.55,1.3,L,0,0.28,0));let z=v6(new R0(new N9(0.76,0),B));z.scale.set(1.2,0.82,0.85),z.position.set(0,0.92,0),G.add(z);let C=new R0(new N9(0.24,1),new N0({color:16317180,metalness:0.95,roughness:0.1,emissive:12616956,emissiveIntensity:0.4}));C.position.set(0,1.72,0),G.add(C);let A=h9("CLUB KRISTAL","#1e1b4b","#e0e7ff","#a855f7"),q=new N0({map:A,emissive:12616956,emissiveMap:A,emissiveIntensity:0.55});$.push({mat:q,day:0.45,night:1.8}),G.add(I0(1.65,0.4,0.08,q,0,0.65,0.72)),Z.push((V)=>{C.rotation.y=V*1.9,z.rotation.y=Math.sin(V*0.6)*0.12}),F(25,G,1.35)}{let G=new i0;G.add(I0(2.5,0.95,1.15,W,0,0.48,0)),G.add(I0(2.58,0.12,1.22,X,0,0.98,0)),G.add(I0(0.68,0.85,0.68,W,0,1.4,0));let L=v6(new R0(new h8(0.54,0.45,4),U));L.rotation.y=Math.PI/4,L.position.set(0,2.04,0),G.add(L);let B=new R0(new f7(0.2,16),new N0({color:16776171,emissive:16708551,emissiveIntensity:0.4}));B.position.set(0,1.5,0.35),G.add(B);for(let A=-0.8;A<=0.8;A+=0.4)G.add(I0(0.22,0.42,0.06,N,A,0.32,0.58)),G.add(I0(0.2,0.24,0.06,N,A,0.72,0.58));let z=Q(0),C=new i0;C.position.set(z.x+1.55,z.y,z.z+1.55),C.rotation.y=-Math.PI*0.75,C.add(G),K.add(C)}{let G=new i0;G.add(I0(2.7,0.1,2.1,new N0({color:5078031,roughness:0.95}),0,0.05,0)),G.add(I0(1.3,0.72,0.85,new N0({color:16639626,roughness:0.8}),-0.45,0.42,-0.35));let L=v6(new R0(new h8(0.95,0.36,4),U));L.rotation.y=Math.PI/4,L.scale.set(1.15,1,0.8),L.position.set(-0.45,0.95,-0.35),G.add(L),G.add(A6(0.46,0.52,0.2,16,new N0({color:14078929,roughness:0.8}),0.65,0.15,0.25));let B=new R0(new d8(0.38,0.38,0.06,16),new N0({color:3718648,roughness:0.1,metalness:0.3,emissive:165063,emissiveIntensity:0.2}));B.position.set(0.65,0.24,0.25),G.add(B);let z=new R0(new h8(0.08,0.45,8),new N0({color:14742270,transparent:!0,opacity:0.75}));z.position.set(0.65,0.46,0.25),G.add(z),G.add(H7(0.95,!1).translateX(-1).translateZ(0.55)),G.add(H7(0.85,!0).translateX(0.95).translateZ(-0.55)),G.add(H7(0.75,!1).translateX(0.15).translateZ(-0.68)),Z.push((q)=>{z.scale.y=0.8+Math.sin(q*7)*0.22,B.position.y=0.23+Math.sin(q*4)*0.015});let C=Q(20),A=new i0;A.position.set(C.x-1.55,C.y,C.z-1.55),A.rotation.y=Math.PI*0.25,A.add(G),K.add(A)}{let G=new i0;G.add(I0(1.5,0.12,1.3,new N0({color:4674921,roughness:0.85}),0,0.06,0)),G.add(I0(0.85,0.65,0.65,W,0,0.44,-0.15)),G.add(I0(0.92,0.1,0.72,new N0({color:1981066}),0,0.8,-0.15));let L=new R0(new K6(0.11,10,10),new N0({color:15680580,emissive:15680580,emissiveIntensity:1.5}));L.position.set(-0.22,0.94,-0.15);let B=new R0(new K6(0.11,10,10),new N0({color:3900150,emissive:3900150,emissiveIntensity:1.5}));B.position.set(0.22,0.94,-0.15),G.add(L,B),Z.push((A)=>{let q=Math.sin(A*9)>0;L.material.emissiveIntensity=q?2.6:0.2,B.material.emissiveIntensity=q?0.2:2.6});let z=Q(30),C=new i0;C.position.set(z.x+1.45,z.y,z.z-1.45),C.rotation.y=-Math.PI*0.25,C.add(G),K.add(C)}{let G=new i0,L=new N0({color:14427686,roughness:0.6}),B=new N0({color:16436245,emissive:15381256,emissiveIntensity:0.45});$.push({mat:B,day:0.35,night:1.6}),G.add(I0(0.24,1.05,0.24,L,-0.58,0.52,0.2)),G.add(I0(0.24,1.05,0.24,L,0.58,0.52,0.2)),G.add(I0(1.45,0.26,0.28,B,0,1.08,0.2));let z=new i0;z.position.set(0,1.15,-0.45);let C=new R0(new j9(0.68,0.04,8,24),B);z.add(C);let A=[15680580,2278750,3900150,16096779,15485081,440020];for(let q=0;q<6;q++){let V=q/6*Math.PI*2,w=new R0(new d8(0.015,0.015,1.36,6),Y);w.rotation.z=V,z.add(w);let y=new R0(new k8(0.14,0.14,0.14),new N0({color:A[q],emissive:A[q],emissiveIntensity:0.3}));y.position.set(Math.cos(V)*0.68,Math.sin(V)*0.68,0),z.add(y)}G.add(z),G.add(A6(0.03,0.04,1.25,6,Y,-0.25,0.6,-0.45)),G.add(A6(0.03,0.04,1.25,6,Y,0.25,0.6,-0.45)),Z.push((q)=>{z.rotation.z=q*0.65}),F(24,G,1.32)}{let G=new i0,L=new N0({color:7877903,roughness:0.85}),B=new N0({color:16773618,roughness:0.65}),z=new N0({color:16007006,emissive:12456508,emissiveIntensity:0.2});$.push({mat:z,day:0.15,night:0.9}),G.add(I0(1.1,0.16,0.65,L,0,0.28,0));let C=new d8(0.22,0.22,0.07,14);[[-0.38,0.36],[0.38,0.36],[-0.38,-0.36],[0.38,-0.36]].forEach(([q,V])=>{let w=v6(new R0(C,L));w.rotation.x=Math.PI/2,w.position.set(q,0.22,V),G.add(w)});let A=v6(new R0(new d8(0.36,0.36,1.08,12,1,!1,0,Math.PI),B));A.rotation.z=Math.PI/2,A.position.set(0,0.72,0),G.add(A);for(let q=-0.45;q<=0.45;q+=0.22)G.add(new R0(new K6(0.08,8,8),z).translateX(q).translateY(1.06));F(35,G,1.25)}{let G=new i0;G.add(I0(1.5,0.62,0.9,new N0({color:14870768,roughness:0.5}),0,0.31,0)),G.add(I0(1.2,0.35,0.06,H,0,0.26,0.46));let L=new N0({map:h9("WAY DOS HERMANAS","#0f172a","#38bdf8","#f59e0b"),emissive:3718648,emissiveIntensity:0.35});$.push({mat:L,day:0.3,night:1.4}),G.add(I0(1.3,0.28,0.07,L,0,0.76,0.38)),F(27,G,1.25)}{let G=new i0;G.add(I0(1.5,0.1,1,new N0({color:1409085,roughness:0.9}),0,0.05,0)),G.add(I0(1.3,0.52,0.45,W,0,0.35,-0.22));let L=I0(1.42,0.08,0.65,new N0({color:16317180,roughness:0.4}),0,0.74,-0.05);L.rotation.x=-0.18,G.add(L),F(29,G,1.22)}{let G=new i0,L=new N0({color:15857145,roughness:0.45});G.add(I0(0.65,1.55,0.65,L,-0.35,0.78,0)),G.add(I0(0.58,1.15,0.58,L,0.38,0.58,0.08)),G.add(I0(0.68,0.18,0.68,N,-0.35,1.25,0)),G.add(I0(0.68,0.18,0.68,N,-0.35,0.85,0)),G.add(I0(0.6,0.16,0.6,N,0.38,0.85,0.08)),F(34,G,1.25)}{let G=new i0;G.add(I0(1.7,0.08,1.2,new N0({color:4906624,roughness:0.9}),0,0.04,0)),G.add(I0(1.05,0.65,0.72,W,-0.22,0.38,-0.15)),G.add(I0(1.12,0.12,0.78,U,-0.22,0.74,-0.15)),G.add(I0(0.45,0.25,0.05,N,-0.22,0.38,0.22));let L=new R0(new k8(0.52,0.06,0.72),new N0({color:440020,emissive:561586,emissiveIntensity:0.35,roughness:0.1}));L.position.set(0.52,0.08,0.1),G.add(L),G.add(H7(0.65,!0).translateX(-0.72).translateZ(0.35)),F(39,G,1.28)}{let G=new i0;G.add(A6(0.05,0.12,1.35,6,Y,0,0.68,0)),G.add(I0(0.7,0.06,0.06,Y,0,1.15,0));let L=new R0(new K6(0.14,12,12),new N0({color:16707722,emissive:16436245,emissiveIntensity:1.2}));L.position.set(0,1.44,0),G.add(L),$.push({mat:L.material,day:0.6,night:2.5}),F(12,G,1.15);let B=new i0;B.add(A6(0.08,0.14,0.7,8,Y,0,0.35,0)),B.add(A6(0.42,0.38,0.52,14,new N0({color:3718648,roughness:0.35}),0,0.92,0)),B.add(new R0(new h8(0.46,0.24,14),Y).translateY(1.3)),F(28,B,1.15)}[1,3,6,9,11,14,16,18,21,23,31,32,37].forEach((G,L)=>{let B=new i0;if(L%2===0)B.add(H7(0.75+L%3*0.12,L%4===0));else{let z=0.45+L%3*0.14;B.add(I0(0.65,z,0.52,W,0,z/2,0));let C=v6(new R0(new h8(0.48,0.24,4),U));C.rotation.y=Math.PI/4,C.position.set(0,z+0.12,0),B.add(C),B.add(I0(0.18,0.18,0.04,N,0,z*0.55,0.27))}F(G,B,1.18)});let O=new N0({color:16776171,emissive:16498468,emissiveIntensity:0.4});$.push({mat:O,day:0.2,night:2.8}),[[-3.8,-3.8],[3.8,-3.8],[-3.8,3.8],[3.8,3.8]].forEach(([G,L])=>{let B=H7(0.88,!0);B.position.set(G,0.15,L),K.add(B);let z=new i0;z.position.set(G*0.78,0.15,L*0.78),z.add(A6(0.035,0.055,1.05,8,Y,0,0.52,0)),z.add(new R0(new K6(0.11,10,10),O).translateY(1.08)),K.add(z)});let P=I0(1.2,0.22,0.76,new N0({color:14251782,roughness:0.55}),-3.15,0.27,2.95);P.rotation.y=0.42,K.add(P);let E=I0(1.2,0.22,0.76,new N0({color:1483594,roughness:0.55}),3.15,0.27,2.95);E.rotation.y=-0.42,K.add(E)}var b6=1.1,h6=1.65,KQ=1.65,n7=2*h6+9*b6,_G=n7/2,F6=_G-h6/2,F8=0.16;class MZ{constructor(J,Q){this.container=J,this.onTileClick=Q,this.isNight=!1,this.cameraMode="auto",this.userInteracting=!1,this.lastUserDragTime=0,this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.diceAnim=null,this.camGoalPos=new S(0,14.5,13.5),this.camGoalTarget=new S(0,0.2,0.4),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),DX(this.scene,($)=>this.getTileTransform($),this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.initInteraction(),this.clock=new nJ,this.animate()}initRenderer(){this.scene=new SJ,this.scene.background=new u0(13493495),this.scene.fog=new _9(14215413,0.014);let J=this.container.clientWidth||window.innerWidth,Q=this.container.clientHeight||window.innerHeight;this.camera=new i8(42,J/Q,0.2,120),this.camera.position.set(0,15.5,14.5),this.renderer=new FZ({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(J,Q),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=VJ,this.renderer.toneMapping=B7,this.renderer.toneMappingExposure=1.08,this.container.appendChild(this.renderer.domElement),this.controls=new kZ(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=4.2,this.controls.maxDistance=28,this.controls.maxPolarAngle=Math.PI*0.44,this.controls.minPolarAngle=0.16,this.controls.target.set(0,0.2,0.3),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let $=this.container.clientWidth||window.innerWidth,Z=this.container.clientHeight||window.innerHeight;this.camera.aspect=$/Z,this.camera.updateProjectionMatrix(),this.renderer.setSize($,Z)})}initLightsAndEnvironment(){this.hemiLight=new pJ(15792383,8153682,0.9),this.scene.add(this.hemiLight),this.sunLight=new x7(16774624,1.85),this.sunLight.position.set(12,22,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=52;let J=13.5;this.sunLight.shadow.camera.left=-J,this.sunLight.shadow.camera.right=J,this.sunLight.shadow.camera.top=J,this.sunLight.shadow.camera.bottom=-J,this.sunLight.shadow.bias=-0.0005,this.scene.add(this.sunLight),this.fillLight=new x7(9684477,0.45),this.fillLight.position.set(-14,10,-10),this.scene.add(this.fillLight),this.nightLights=[];let Q=(K,W,X,U,Y=6.5)=>{let H=new dJ(K,0,Y,1.6);H.position.set(W,X,U),this.scene.add(H),this.nightLights.push(H)};Q(16096779,0,2.2,6.8),Q(2282478,-6.8,2.2,0),Q(11032055,0,2.2,-6.8),Q(16498468,0,2.8,0,10),Q(16486972,-6.4,2.2,6.4);let $=new d8(24,24,0.6,48),Z=new N0({color:3876892,roughness:0.72,metalness:0.08});this.tableMesh=new R0($,Z),this.tableMesh.position.y=-0.58,this.tableMesh.receiveShadow=!0,this.scene.add(this.tableMesh)}getTileTransform(J){if(J===0)return{x:F6,y:F8,z:F6,rotY:0,outX:0.7,outZ:0.7,w:h6,d:h6};if(J<10)return{x:(4-(J-1))*b6,y:F8,z:F6,rotY:0,outX:0,outZ:1,w:b6,d:KQ};if(J===10)return{x:-F6,y:F8,z:F6,rotY:0,outX:-0.7,outZ:0.7,w:h6,d:h6};if(J<20){let $=J-11;return{x:-F6,y:F8,z:(4-$)*b6,rotY:-Math.PI/2,outX:-1,outZ:0,w:b6,d:KQ}}if(J===20)return{x:-F6,y:F8,z:-F6,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:h6,d:h6};if(J<30)return{x:(J-21-4)*b6,y:F8,z:-F6,rotY:Math.PI,outX:0,outZ:-1,w:b6,d:KQ};if(J===30)return{x:F6,y:F8,z:-F6,rotY:Math.PI,outX:0.7,outZ:-0.7,w:h6,d:h6};let Q=J-31;return{x:F6,y:F8,z:(Q-4)*b6,rotY:Math.PI/2,outX:1,outZ:0,w:b6,d:KQ}}buildBoard(){let J=qX(),Q=new N0({map:J,roughness:0.55,metalness:0.1}),$=new R0(new k8(n7+4.4,0.34,n7+4.4),Q);$.position.y=-0.17,$.receiveShadow=!0,$.castShadow=!0,this.scene.add($);let Z=new R0(new k8(n7+0.28,0.18,n7+0.28),new N0({color:1714208,roughness:0.5,metalness:0.15}));Z.position.y=0.06,Z.receiveShadow=!0,Z.castShadow=!0,this.scene.add(Z);let K=9*b6,W=new N0({map:NX(),roughness:0.65}),X=new R0(new a6(K,K),W);X.rotation.x=-Math.PI/2,X.position.y=F8,X.receiveShadow=!0,this.scene.add(X);let U=new R0(new j9(2.05,0.06,10,48),new N0({color:14251782,metalness:0.78,roughness:0.28}));U.rotation.x=Math.PI/2,U.position.set(0,F8+0.03,0.24),U.castShadow=!0,this.scene.add(U),e0.forEach((Y)=>{let H=this.getTileTransform(Y.id),N=GX(Y),F=new N0({map:N,roughness:0.58,metalness:0.04}),D=new R0(new a6(H.w-0.015,H.d-0.015),F);if(D.rotation.order="YXZ",D.rotation.x=-Math.PI/2,D.rotation.y=H.rotY,D.position.set(H.x,F8+0.004,H.z),D.receiveShadow=!0,D.userData.tileId=Y.id,this.scene.add(D),this.tileMeshes.push(D),Y.type==="property"||Y.type==="station"||Y.type==="utility"){let O=new R0(new k8(H.w*0.76,0.06,0.14),new N0({color:16777215,roughness:0.35,metalness:0.2}));O.position.set(H.x+H.outX*(H.d*0.45),F8+0.035,H.z+H.outZ*(H.d*0.45)),O.rotation.y=H.rotY,O.visible=!1,O.castShadow=!0,this.scene.add(O),this.tileOwnerBars[Y.id]=O;let k=new R0(new a6(H.w-0.05,H.d-0.05),new B6({color:8330525,transparent:!0,opacity:0.36}));k.rotation.order="YXZ",k.rotation.x=-Math.PI/2,k.rotation.y=H.rotY,k.position.set(H.x,F8+0.01,H.z),k.visible=!1,this.scene.add(k),this.tileMortgageOverlays[Y.id]=k;let P=new i0;P.position.set(H.x,F8,H.z),P.rotation.y=H.rotY,this.scene.add(P),this.houseGroups[Y.id]=P}})}buildDice(){let Q=[3,4,1,6,2,5].map((Z)=>new N0({map:FX(Z),roughness:0.25,metalness:0.05})),$=new k8(0.62,0.62,0.62);this.diceMeshes=[0,1].map((Z)=>{let K=new R0($,Q);return K.rotation.order="YXZ",K.castShadow=!0,K.receiveShadow=!0,K.position.set(Z===0?-0.58:0.58,F8+0.31,0.24),this.scene.add(K),K}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(J,Q=0){switch(J){case 1:return new b8(0,Q,0,"YXZ");case 6:return new b8(Math.PI,Q,0,"YXZ");case 2:return new b8(-Math.PI/2,Q,0,"YXZ");case 5:return new b8(Math.PI/2,Q,0,"YXZ");case 3:return new b8(0,Q,Math.PI/2,"YXZ");case 4:return new b8(0,Q,-Math.PI/2,"YXZ");default:return new b8(0,Q,0,"YXZ")}}setDieImmediate(J,Q){let $=this.getEulerForDieFace(Q,J===0?0.22:-0.3);this.diceMeshes[J].rotation.copy($)}rollDice3D(J,Q,$){if(this.cameraMode==="auto")this.setAutoCameraGoal(new S(0,9.2,8.2),new S(0,0.3,0.24));let Z=[{pos:new S(-0.62,F8+0.31,0.32),num:J,yaw:(Math.random()-0.5)*0.9},{pos:new S(0.62,F8+0.31,0.16),num:Q,yaw:(Math.random()-0.5)*0.9}],K=[new S(-2.6,3.8,2.2),new S(2.6,4.1,2)],W=[new S(Math.random()*6,Math.random()*6,Math.random()*6),new S(Math.random()*6,Math.random()*6,Math.random()*6)];this.diceAnim={elapsed:0,duration:0.92,starts:K,targets:Z,startRots:W,onComplete:$}}buildActiveHalo(){this.activeHalo=new R0(new b7(0.28,0.42,24),new B6({color:16436245,side:Y6,transparent:!0,opacity:0.85})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=F8+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}createTokenMesh(J,Q){let $=q9[J]||q9[0],Z=new i0,K=new N0({color:Q,metalness:0.45,roughness:0.25}),W=new N0({color:16498468,metalness:0.85,roughness:0.2}),X=new R0(new d8(0.24,0.28,0.09,18),K);if(X.position.y=0.045,X.castShadow=!0,Z.add(X),$.id==="olive"){let U=new R0(new K6(0.18,16,14),new N0({color:5078031,roughness:0.2,metalness:0.1}));U.scale.set(0.88,1.25,0.88),U.position.y=0.29,U.castShadow=!0,Z.add(U);let Y=new R0(new K6(0.06,10,10),new N0({color:14427686,roughness:0.35}));Y.position.set(0,0.48,0.05),Z.add(Y)}else if($.id==="disco"){let U=new R0(new N9(0.2,1),new N0({color:16317180,metalness:0.95,roughness:0.08,emissive:8141549,emissiveIntensity:0.25}));U.position.y=0.31,U.castShadow=!0,U.userData.spin=!0,Z.add(U)}else if($.id==="car"){let U=new R0(new k8(0.24,0.12,0.42),K);U.position.y=0.16,U.castShadow=!0,Z.add(U);let Y=new R0(new k8(0.2,0.1,0.2),new N0({color:12248829,metalness:0.6,roughness:0.15}));Y.position.set(0,0.25,-0.02),Z.add(Y);let H=new N0({color:1120295,roughness:0.8});[[-0.12,0.13],[0.12,0.13],[-0.12,-0.13],[0.12,-0.13]].forEach(([N,F])=>{let D=new R0(new d8(0.06,0.06,0.05,10),H);D.rotation.z=Math.PI/2,D.position.set(N,0.11,F),Z.add(D)})}else if($.id==="crown"){let U=new R0(new d8(0.18,0.15,0.16,8),W);U.position.y=0.19,U.castShadow=!0,Z.add(U);for(let H=0;H<5;H++){let N=H/5*Math.PI*2,F=new R0(new h8(0.05,0.16,5),W);F.position.set(Math.cos(N)*0.13,0.34,Math.sin(N)*0.13),Z.add(F)}let Y=new R0(new v7(0.07),new N0({color:15680580,emissive:10033947,emissiveIntensity:0.4}));Y.position.y=0.29,Z.add(Y)}else if($.id==="guitar"){let U=new N0({color:12730636,roughness:0.45}),Y=new R0(new d8(0.14,0.14,0.07,14),U);Y.rotation.x=Math.PI/2,Y.position.y=0.21,Y.castShadow=!0,Z.add(Y);let H=new R0(new k8(0.05,0.32,0.04),new N0({color:4528643}));H.position.y=0.42,Z.add(H)}else{let U=new R0(new k8(0.24,0.3,0.16),K);U.position.y=0.24,U.castShadow=!0,Z.add(U);let Y=new R0(new k8(0.18,0.12,0.06),W);Y.position.set(0,0.19,0.1),Z.add(Y)}return Z}syncPlayers(J,Q){let $=new Set(J.map((W)=>W.id));Object.keys(this.tokenMeshes).forEach((W)=>{if(!$.has(Number(W)))this.scene.remove(this.tokenMeshes[W]),delete this.tokenMeshes[W]});let Z={};J.forEach((W)=>{if(W.bankrupt){if(this.tokenMeshes[W.id])this.tokenMeshes[W.id].visible=!1;return}if(!this.tokenMeshes[W.id]){let U=this.createTokenMesh(W.tokenIdx,W.hex),Y=this.getSlotPosition(W.pos,W.inJail,0);U.position.copy(Y),this.scene.add(U),this.tokenMeshes[W.id]=U}this.tokenMeshes[W.id].visible=!0;let X=`${W.pos}_${W.inJail?"J":"N"}`;if(!Z[X])Z[X]=[];Z[X].push(W)}),Object.values(Z).forEach((W)=>{W.forEach((X,U)=>{let Y=this.tokenMeshes[X.id];if(!this.isPlayerHopping(X.id)){let H=this.getSlotPosition(X.pos,X.inJail,U);if(Y.position.lerp(H,0.35),Y.position.distanceTo(H)<0.02)Y.position.copy(H)}})});let K=J.find((W)=>W.id===Q&&!W.bankrupt);if(K&&this.tokenMeshes[K.id]){this.activeHalo.visible=!0;let W=this.tokenMeshes[K.id].position;this.activeHalo.position.set(W.x,F8+0.025,W.z)}else this.activeHalo.visible=!1}getSlotPosition(J,Q,$){let Z=this.getTileTransform(J),K=[[-0.22,-0.16],[0.22,-0.16],[-0.22,0.22],[0.22,0.22]],[W,X]=K[$%4];if(J===10){if(Q)W=0.22+$%2*0.26,X=-0.26+Math.floor($/2)*0.26;else W=-0.46+$%2*0.24,X=0.48;return new S(Z.x+W,F8,Z.z+X)}let U=new S(W,0,X);return U.applyAxisAngle(new S(0,1,0),Z.rotY),new S(Z.x+U.x,F8,Z.z+U.z)}isPlayerHopping(J){return this.hopAnims.some((Q)=>Q.playerId===J)}animateTokenStep(J,Q,$,Z,K){let W=this.tokenMeshes[J];if(!W){if(K)K();return}let X=W.position.clone(),U=this.getSlotPosition(Q,$,Z);if(this.cameraMode==="auto")this.focusCameraOnTile(Q);this.hopAnims.push({playerId:J,mesh:W,start:X,end:U,elapsed:0,duration:0.21,peak:$?1.85:0.72,onDone:K})}focusCameraOnTile(J){let Q=this.getTileTransform(J),$=new S(Q.x*0.68,0.35,Q.z*0.68),Z=Math.hypot(Q.x,Q.z)||1,K=Q.x/Z,W=Q.z/Z,X=new S(Q.x*0.45+K*8.6,9.4,Q.z*0.45+W*8.6);this.setAutoCameraGoal(X,$)}setAutoCameraGoal(J,Q){this.camGoalPos.copy(J),this.camGoalTarget.copy(Q)}setCameraPreset(J,Q=0){if(this.cameraMode=J,this.lastUserDragTime=0,J==="overview")this.setAutoCameraGoal(new S(0,17.5,11.5),new S(0,0.1,0.2));else if(J==="street"){let $=this.getTileTransform(Q),Z=Math.hypot($.x,$.z)||1;this.setAutoCameraGoal(new S($.x+$.x/Z*5.2,4.3,$.z+$.z/Z*5.2),new S($.x*0.85,0.65,$.z*0.85))}else this.focusCameraOnTile(Q)}setTimeOfDay(J){if(this.isNight=J,J)this.scene.background=new u0(725028),this.scene.fog=new _9(725028,0.018),this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.55,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.55,this.nightLights.forEach((Q)=>Q.intensity=2.6),this.nightEmissives.forEach((Q)=>Q.mat.emissiveIntensity=Q.night);else this.scene.background=new u0(13493495),this.scene.fog=new _9(14215413,0.014),this.hemiLight.color.setHex(15792383),this.hemiLight.groundColor.setHex(8153682),this.hemiLight.intensity=0.9,this.sunLight.color.setHex(16774624),this.sunLight.intensity=1.85,this.nightLights.forEach((Q)=>Q.intensity=0),this.nightEmissives.forEach((Q)=>Q.mat.emissiveIntensity=Q.day)}syncProperties(J,Q){e0.forEach(($)=>{let Z=J[$.id];if(!Z)return;let K=this.tileOwnerBars[$.id];if(K)if(Z.owner!==null)K.visible=!0,K.material.color.setHex(Q[Z.owner].hex);else K.visible=!1;let W=this.tileMortgageOverlays[$.id];if(W)W.visible=!!Z.mortgaged;let X=this.houseGroups[$.id];if(X&&$.type==="property"){let U=X.userData.count||0;if(U!==Z.houses){X.clear(),X.userData.count=Z.houses;let Y=this.getTileTransform($.id),H=-Y.d*0.37;if(Z.houses===5){let N=this.createHotelMesh();N.position.set(0,0,H),X.add(N),this.triggerDropAnim(N,0),this.spawnBurst(new S(Y.x,F8+0.5,Y.z),14427686,16)}else for(let N=0;N<Z.houses;N++){let F=this.createHouseMesh(),D=-0.34+N*0.225;if(F.position.set(D,0,H),X.add(F),N>=U)this.triggerDropAnim(F,0),this.spawnBurst(new S(Y.x,F8+0.35,Y.z),2278750,10)}}}})}createHouseMesh(){let J=new i0,Q=new R0(new k8(0.18,0.16,0.18),new N0({color:16710888,roughness:0.7}));Q.position.y=0.08,Q.castShadow=!0,J.add(Q);let $=new R0(new h8(0.15,0.12,4),new N0({color:1483594,roughness:0.5}));return $.rotation.y=Math.PI/4,$.position.y=0.22,$.castShadow=!0,J.add($),J}createHotelMesh(){let J=new i0,Q=new R0(new k8(0.42,0.38,0.24),new N0({color:14427686,roughness:0.4}));Q.position.y=0.19,Q.castShadow=!0,J.add(Q);let $=new R0(new k8(0.46,0.06,0.28),new N0({color:16436245,metalness:0.75,roughness:0.25}));return $.position.y=0.41,$.castShadow=!0,J.add($),J}triggerDropAnim(J,Q){J.position.y=Q+1.8,this.dropAnims.push({obj:J,startY:Q+1.8,endY:Q,elapsed:0,duration:0.42})}spawnBurst(J,Q=16436245,$=20){let Z=new k8(0.09,0.09,0.09);for(let K=0;K<$;K++){let W=new B6({color:Q}),X=new R0(Z,W);X.position.copy(J),this.scene.add(X);let U=Math.random()*Math.PI*2,Y=1.4+Math.random()*2.8;this.particles.push({mesh:X,vel:new S(Math.cos(U)*Y,2.5+Math.random()*3.5,Math.sin(U)*Y),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let J=[16436245,15680580,2278750,3718648,12616956];for(let Q=0;Q<6;Q++)setTimeout(()=>{this.spawnBurst(new S((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),J[Q%J.length],26)},Q*240)}initInteraction(){let J=new cJ,Q=new w0,$=0,Z=0;this.renderer.domElement.addEventListener("pointerdown",(K)=>{$=K.clientX,Z=K.clientY}),this.renderer.domElement.addEventListener("pointerup",(K)=>{if(Math.hypot(K.clientX-$,K.clientY-Z)>7)return;let W=this.renderer.domElement.getBoundingClientRect();Q.x=(K.clientX-W.left)/W.width*2-1,Q.y=-((K.clientY-W.top)/W.height)*2+1,J.setFromCamera(Q,this.camera);let X=J.intersectObjects(this.tileMeshes,!1);if(X.length>0&&this.onTileClick)this.onTileClick(X[0].object.userData.tileId)})}animate(){requestAnimationFrame(()=>this.animate());let J=Math.min(this.clock.getDelta(),0.05),Q=this.clock.elapsedTime;for(let Z of this.animatedCallbacks)Z(Q,this.isNight);if(Object.values(this.tokenMeshes).forEach((Z)=>{Z.children.forEach((K)=>{if(K.userData.spin)K.rotation.y=Q*2.2})}),this.activeHalo.visible){let Z=1+Math.sin(Q*5)*0.1;this.activeHalo.scale.set(Z,Z,1)}if(this.diceAnim){let Z=this.diceAnim;Z.elapsed+=J;let K=Math.min(1,Z.elapsed/Z.duration),W=1-Math.pow(1-K,3),X=K<0.55?Math.sin(K/0.55*Math.PI)*2.8:K<0.82?Math.sin((K-0.55)/0.27*Math.PI)*0.9:Math.sin((K-0.82)/0.18*Math.PI)*0.25;if([0,1].forEach((U)=>{let Y=this.diceMeshes[U];Y.position.lerpVectors(Z.starts[U],Z.targets[U].pos,W),Y.position.y=Z.targets[U].pos.y+X;let H=this.getEulerForDieFace(Z.targets[U].num,Z.targets[U].yaw);if(K<0.78){let N=(1-K)*14;Y.rotation.set(Z.startRots[U].x+N,Z.startRots[U].y+N*1.3,Z.startRots[U].z+N*0.8,"YXZ")}else{let N=(K-0.78)/0.22;Y.rotation.x=H9.lerp(Y.rotation.x,H.x,N),Y.rotation.y=H9.lerp(Y.rotation.y,H.y,N),Y.rotation.z=H9.lerp(Y.rotation.z,H.z,N)}}),K>=1){[0,1].forEach((Y)=>{this.diceMeshes[Y].position.copy(Z.targets[Y].pos),this.diceMeshes[Y].rotation.copy(this.getEulerForDieFace(Z.targets[Y].num,Z.targets[Y].yaw))});let U=Z.onComplete;if(this.diceAnim=null,U)U()}}for(let Z=this.hopAnims.length-1;Z>=0;Z--){let K=this.hopAnims[Z];K.elapsed+=J;let W=Math.min(1,K.elapsed/K.duration);K.mesh.position.lerpVectors(K.start,K.end,W),K.mesh.position.y=F8+Math.sin(W*Math.PI)*K.peak;let X=1+Math.sin(W*Math.PI)*0.16;if(K.mesh.scale.set(1/Math.sqrt(X),X,1/Math.sqrt(X)),W>=1){if(K.mesh.position.copy(K.end),K.mesh.scale.set(1,1,1),this.hopAnims.splice(Z,1),K.onDone)K.onDone()}}for(let Z=this.dropAnims.length-1;Z>=0;Z--){let K=this.dropAnims[Z];K.elapsed+=J;let W=Math.min(1,K.elapsed/K.duration),X=1-Math.abs(Math.cos(W*Math.PI*1.5))*(1-W);if(K.obj.position.y=H9.lerp(K.startY,K.endY,X),W>=1)K.obj.position.y=K.endY,this.dropAnims.splice(Z,1)}for(let Z=this.particles.length-1;Z>=0;Z--){let K=this.particles[Z];if(K.life+=J,K.vel.y-=9.5*J,K.mesh.position.addScaledVector(K.vel,J),K.mesh.rotation.x+=5*J,K.mesh.rotation.y+=4*J,K.mesh.position.y<F8)K.mesh.position.y=F8,K.vel.y*=-0.35;if(K.life>=K.maxLife)this.scene.remove(K.mesh),K.mesh.material.dispose(),this.particles.splice(Z,1)}let $=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&($>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var WQ=!0,G7=null;function TG(){if(!WQ)return null;if(!G7){let J=window.AudioContext||window.webkitAudioContext;if(J)G7=new J}if(G7&&G7.state==="suspended")G7.resume();return G7}function x6(J,Q=0.08,$="sine",Z=0.07,K=0){let W=TG();if(!W)return;try{let X=W.currentTime+K,U=W.createOscillator(),Y=W.createGain();U.type=$,U.frequency.setValueAtTime(J,X),Y.gain.setValueAtTime(Z,X),Y.gain.exponentialRampToValueAtTime(0.0008,X+Q),U.connect(Y),Y.connect(W.destination),U.start(X),U.stop(X+Q)}catch(X){}}function SG(){[0,0.14,0.28,0.45,0.62].forEach((J,Q)=>{x6(220+Q*45+Math.random()*60,0.055,"triangle",0.09,J)})}function jG(){x6(520,0.045,"triangle",0.055)}function o8(){x6(660,0.09,"sine",0.08,0),x6(990,0.14,"sine",0.08,0.08)}function UQ(){x6(280,0.1,"sawtooth",0.05,0),x6(210,0.15,"sawtooth",0.05,0.09)}function fG(){x6(95,0.18,"sine",0.14,0),x6(110,0.16,"sine",0.12,0.18),x6(440,0.12,"triangle",0.06,0.18)}function yG(){for(let J=0;J<6;J++)x6(J%2===0?1180:1040,0.07,"square",0.045,J*0.07)}var K8=null,m=null,VZ=!1,e6={count:3,players:[{name:"Tú",isBot:!1,tokenIdx:0},{name:"Carmen (Bot)",isBot:!0,tokenIdx:1},{name:"Manolo (Bot)",isBot:!0,tokenIdx:2},{name:"Lucía (Bot)",isBot:!0,tokenIdx:3}]};function XQ(J){for(let Q=J.length-1;Q>0;Q--){let $=Math.floor(Math.random()*(Q+1));[J[Q],J[$]]=[J[$],J[Q]]}return J}function f0(J){return String(J).replace(/[&<>"']/g,(Q)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q])}function vG(J,Q,$){let Z={};return e0.forEach((W)=>{if(W.type==="property"||W.type==="station"||W.type==="utility")Z[W.id]={owner:null,houses:0,mortgaged:!1}}),{players:J.map((W,X)=>{let U=q9[W.tokenIdx]||q9[X%q9.length];return{id:X,name:W.name.trim()||`Jugador ${X+1}`,isBot:W.isBot,tokenIdx:W.tokenIdx,emoji:U.emoji,color:U.color,hex:U.hex,money:Q,pos:0,inJail:!1,jailTurns:0,jailCards:0,bankrupt:!1}}),props:Z,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:$,pot:0,chanceDeck:XQ([...DZ]),chestDeck:XQ([...EZ]),pendingDebt:null,log:[]}}function M8(){return m.players[m.turnIndex]}function g6(J){return Object.keys(m.props).map(Number).filter((Q)=>m.props[Q].owner===J)}function q7(J){return e0.filter((Q)=>Q.group===J)}function OX(J,Q){let $=q7(Q);return $.length>0&&$.every((Z)=>m.props[Z.id].owner===J)}function RX(J){return q7(J).some((Q)=>m.props[Q.id].mortgaged)}function kX(J){return e0.filter((Q)=>Q.type==="station"&&m.props[Q.id].owner===J&&!m.props[Q.id].mortgaged).length}function bG(J){return e0.filter((Q)=>Q.type==="utility"&&m.props[Q.id].owner===J&&!m.props[Q.id].mortgaged).length}function hG(J,Q){let $=m.props[J.id];if(!$||$.owner===null||$.mortgaged)return 0;if(J.type==="station")return XX[kX($.owner)]||50;if(J.type==="utility")return Q*(bG($.owner)>=2?10:4);if(J.type==="property"){if($.houses>0)return J.rents[$.houses];let Z=J.rents[0];return OX($.owner,J.group)&&!RX(J.group)?Z*2:Z}return 0}function YQ(J,Q){let $=e0[Q];if($.type!=="property")return!1;let Z=m.props[Q];if(Z.owner!==J||Z.mortgaged||Z.houses>=5)return!1;if(!OX(J,$.group)||RX($.group))return!1;if(m.players[J].money<$.houseCost)return!1;let K=Math.min(...q7($.group).map((W)=>m.props[W.id].houses));return Z.houses===K}function HQ(J,Q){let $=e0[Q];if($.type!=="property")return!1;let Z=m.props[Q];if(Z.owner!==J||Z.houses<=0)return!1;let K=Math.max(...q7($.group).map((W)=>m.props[W.id].houses));return Z.houses===K}function GQ(J,Q){let $=e0[Q],Z=m.props[Q];if(!Z||Z.owner!==J||Z.mortgaged)return!1;if($.type==="property"&&q7($.group).some((K)=>m.props[K.id].houses>0))return!1;return!0}function t0(J,Q){if(m.log.unshift({icon:J,html:Q}),m.log.length>70)m.log.pop()}function c8(J){document.getElementById("hud-banner").innerHTML=J}function J8(){if(!m)return;let J=M8();if(K8)K8.syncPlayers(m.players,J.id),K8.syncProperties(m.props,m.players);let Q=document.getElementById("hud-pot");if(m.freeParkingPot)Q.classList.remove("hidden"),Q.textContent=`\uD83C\uDF33 Bote Alquería: ${m.pot}€`;else Q.classList.add("hidden");document.getElementById("hud-dice").textContent=`\uD83C\uDFB2 ${m.dice[0]} + ${m.dice[1]}`;let $=m.players.map((F)=>{let D=F.id===m.turnIndex&&!F.bankrupt,O=g6(F.id),k=O.filter((P)=>e0[P].type==="station").length;return`
      <div class="p-2.5 rounded-xl border transition ${D?"border-amber-400 bg-white/15 shadow-lg":"border-white/10 bg-black/35"} ${F.bankrupt?"opacity-40":""}">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-7 h-7 rounded-full flex items-center justify-center text-sm shadow shrink-0" style="background:${F.color}">${F.emoji}</span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-white truncate flex items-center gap-1">
                <span>${f0(F.name)}</span>
                ${F.inJail?'<span class="px-1.5 rounded bg-orange-500/80 text-[10px]">\uD83C\uDFEB IES</span>':""}
                ${F.bankrupt?'<span class="px-1.5 rounded bg-red-600 text-[10px]">KO</span>':""}
              </div>
              <div class="text-[11px] text-slate-300 truncate">
                \uD83D\uDCCD ${e0[F.pos].name} · ${O.length} prop. ${k?`· \uD83E\uDEA9${k}/3`:""}
              </div>
            </div>
          </div>
          <div class="text-sm font-black text-amber-300 tabular-nums shrink-0">${F.money}€</div>
        </div>
      </div>
    `}).join("");document.getElementById("players-list-desktop").innerHTML=$,document.getElementById("players-list-mobile").innerHTML=$,document.getElementById("active-player-chip").innerHTML=`
    <span class="w-6 h-6 rounded-full inline-flex items-center justify-center text-xs" style="background:${J.color}">${J.emoji}</span>
    <span class="font-extrabold text-white truncate max-w-[115px] sm:max-w-[160px]">${f0(J.name)}</span>
    <span class="font-black text-amber-300 tabular-nums">${J.money}€</span>
  `;let Z=!J.isBot&&!J.bankrupt&&m.phase!=="GAME_OVER",K=document.getElementById("btn-roll"),W=document.getElementById("btn-end-turn");K.classList.toggle("hidden",!(Z&&m.phase==="PRE_ROLL")),K.textContent=J.inJail?"\uD83C\uDFB2 Dobles (Salir)":"\uD83C\uDFB2 Tirar dados",W.classList.toggle("hidden",!(Z&&m.phase==="POST_ROLL"));let X=document.getElementById("jail-bar"),U=Z&&m.phase==="PRE_ROLL"&&J.inJail;if(X.classList.toggle("hidden",!U),U){document.getElementById("jail-status-txt").textContent=`\uD83C\uDFEB IES Gonzalo Nazareno (Intento ${J.jailTurns+1}/3)`;let F=document.getElementById("btn-jail-pay");F.disabled=J.money<50,F.classList.toggle("opacity-45",J.money<50),document.getElementById("btn-jail-card").classList.toggle("hidden",J.jailCards<=0)}let Y=document.getElementById("debt-bar"),H=Z&&m.phase==="DEBT"&&m.pendingDebt;if(Y.classList.toggle("hidden",!H),H){document.getElementById("debt-txt").textContent=`⚠️ Debes ${m.pendingDebt.amount}€ (${m.pendingDebt.reason})`;let F=document.getElementById("btn-pay-debt");F.disabled=J.money<m.pendingDebt.amount,F.classList.toggle("opacity-45",J.money<m.pendingDebt.amount)}let N=m.log.slice(0,40).map((F)=>`
    <div class="px-2.5 py-1.5 rounded-lg bg-black/35 border border-white/10 text-slate-200 text-xs">
      <span class="mr-1">${F.icon}</span><span>${F.html}</span>
    </div>
  `).join("");document.getElementById("event-log-desktop").innerHTML=N,document.getElementById("event-log-mobile").innerHTML=N}function xG(){if(!m||m.phase!=="PRE_ROLL")return;let J=M8();if(J.isBot||J.bankrupt)return;MX()}function MX(){let J=M8();m.phase="MOVING";let Q=1+Math.floor(Math.random()*6),$=1+Math.floor(Math.random()*6);m.dice=[Q,$],J8(),c8(`${J.emoji} <b>${f0(J.name)}</b> lanza los dados 3D...`),SG(),K8.rollDice3D(Q,$,()=>{gG(Q,$)})}function gG(J,Q){let $=M8(),Z=J+Q,K=J===Q;if($.inJail)if(K){$.inJail=!1,$.jailTurns=0,m.doublesCount=0,t0("\uD83C\uDF93",`<b>${f0($.name)}</b> saca dobles (${J}+${Q}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),c8(`\uD83C\uDF93 ¡Dobles (${J}+${Q})! Sales libre del Gonzalo Nazareno.`),LZ($,Z,!1);return}else if($.jailTurns++,$.jailTurns>=3){$.inJail=!1,$.jailTurns=0,t0("\uD83C\uDFEB",`<b>${f0($.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga 50€ y sale (${J}+${Q}).`),N7($,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!$.bankrupt)LZ($,Z,!1)});return}else{t0("\uD83C\uDFEB",`<b>${f0($.name)}</b> saca ${J}+${Q} y sigue castigado en el <b>Gonzalo Nazareno</b> (${$.jailTurns}/3).`),c8(`\uD83C\uDFEB ${J}+${Q}: sigues en el Gonzalo Nazareno.`),m.phase="POST_ROLL",J8(),zZ();return}if(K){if(m.doublesCount++,m.doublesCount>=3){t0("\uD83D\uDEA8",`<b>${f0($.name)}</b> saca 3 dobles seguidos. ¡Directo al <b>IES Gonzalo Nazareno</b>!`),AZ($),m.phase="POST_ROLL",J8(),zZ();return}}else m.doublesCount=0;t0("\uD83C\uDFB2",`<b>${f0($.name)}</b> saca <b>${J} + ${Q} = ${Z}</b>${K?" (¡Dobles!)":""}.`),c8(`${$.emoji} <b>${f0($.name)}</b> avanza ${Z} casillas...`),LZ($,Z,K)}function LZ(J,Q,$){let Z=Q,K=()=>{if(Z<=0){CZ(J,$);return}if(Z--,J.pos=(J.pos+1)%40,jG(),J.pos===0){J.money+=200,o8();let X=K8.getTileTransform(0);K8.spawnBurst(new S(X.x,0.7,X.z),16436245,22),t0("\uD83C\uDFDB️",`<b>${f0(J.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+200€</b>.`)}let W=m.players.filter((X)=>!X.bankrupt&&X.id!==J.id&&X.pos===J.pos&&!X.inJail).length;K8.animateTokenStep(J.id,J.pos,!1,W,()=>{J8(),K()})};K()}function pG(J,Q,$=!0,Z=!1){if($&&Q<J.pos)J.money+=200,o8(),t0("\uD83C\uDFDB️",`<b>${f0(J.name)}</b> pasa por la Salida y cobra <b>+200€</b>.`);J.pos=Q,K8.animateTokenStep(J.id,Q,!1,0,()=>{J8(),CZ(J,Z)})}function AZ(J){yG(),J.pos=10,J.inJail=!0,J.jailTurns=0,m.doublesCount=0,c8(`\uD83C\uDFEB ¡Suena el timbre! <b>${f0(J.name)}</b> va directo al IES Gonzalo Nazareno.`),K8.animateTokenStep(J.id,10,!0,0,()=>{let Q=K8.getTileTransform(10);K8.spawnBurst(new S(Q.x,0.9,Q.z),16347926,18),J8()})}function P8(J){let Q=M8();if(m.phase==="GAME_OVER")return;if(Q.bankrupt){NQ();return}if(J&&!Q.inJail){if(m.phase="PRE_ROLL",c8(`\uD83C\uDFB2 ¡Dobles! <b>${f0(Q.name)}</b> vuelve a tirar.`),J8(),Q.isBot)setTimeout(()=>PZ(),700)}else m.phase="POST_ROLL",J8(),zZ()}function CZ(J,Q){let $=e0[J.pos],Z=m.dice[0]+m.dice[1];if(m.phase="ACTION",c8(`${J.emoji} <b>${f0(J.name)}</b> llega a <b>${$.name}</b>.`),K8.cameraMode==="auto")K8.focusCameraOnTile($.id);if(J8(),$.type==="station")fG();if($.type==="go"){P8(Q);return}if($.type==="jail"){t0("\uD83C\uDFEB",`<b>${f0(J.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),P8(Q);return}if($.type==="gojail"){t0("\uD83D\uDEA8",`<b>${f0(J.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),AZ(J),P8(!1);return}if($.type==="parking"){if(m.freeParkingPot&&m.pot>0){let W=m.pot;m.pot=0,J.money+=W,o8();let X=K8.getTileTransform(20);K8.spawnBurst(new S(X.x,0.9,X.z),8702998,26),t0("\uD83C\uDF33",`<b>${f0(J.name)}</b> se lleva el bote del Parque de la Alquería: <b>+${W}€</b>.`),c8(`\uD83C\uDF33 ¡Bote del Parque de la Alquería! +${W}€`)}else t0("\uD83C\uDF33",`<b>${f0(J.name)}</b> pasea por el Parque de la Alquería.`);P8(Q);return}if($.type==="festivity"){J.money+=$.bonus,o8();let W=K8.getTileTransform(35);K8.spawnBurst(new S(W.x,0.9,W.z),16007006,24),t0("\uD83C\uDF38",`<b>${f0(J.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${$.bonus}€</b>.`),c8(`\uD83C\uDF38 ¡Viva la Romería de Valme! +${$.bonus}€`),P8(Q);return}if($.type==="tax"){t0("\uD83D\uDCB8",`<b>${f0(J.name)}</b> paga <b>${$.amount}€</b> por ${$.name}.`),N7(J,$.amount,null,$.name,()=>P8(Q));return}if($.type==="chance"||$.type==="chest"){cG(J,$.type,Q);return}let K=m.props[$.id];if(K.owner===null)if(J.isBot)sG(J,$,Q);else nG(J,$,Q);else if(K.owner===J.id)t0("\uD83C\uDFE0",`<b>${f0(J.name)}</b> pasa por su propiedad (${$.name}).`),P8(Q);else if(K.mortgaged)t0("\uD83D\uDCC4",`${$.name} está hipotecada. <b>${f0(J.name)}</b> no paga.`),P8(Q);else{let W=m.players[K.owner],X=hG($,Z),U=$.type==="station"?` (${kX(W.id)}/3 estaciones)`:"";t0("\uD83D\uDCB6",`<b>${f0(J.name)}</b> paga <b>${X}€</b> a <b>${f0(W.name)}</b> por ${$.name}${U}.`),c8(`\uD83D\uDCB6 Alquiler en ${$.name}: <b>${X}€</b> para ${f0(W.name)}`),N7(J,X,W.id,`Alquiler de ${$.name}`,()=>P8(Q))}}function N7(J,Q,$,Z,K){if(J.money>=Q){if(J.money-=Q,UQ(),$!==null)m.players[$].money+=Q;else if(m.freeParkingPot)m.pot+=Q;if(J8(),K)K();return}if(J.isBot){if(oG(J,Q),J.money>=Q){if(J.money-=Q,$!==null)m.players[$].money+=Q;else if(m.freeParkingPot)m.pot+=Q;if(J8(),K)K()}else if(VX(J,$),J8(),LX(),m.phase!=="GAME_OVER"&&K)K()}else m.phase="DEBT",m.pendingDebt={amount:Q,creditorId:$,reason:Z,onResolved:K},c8(`⚠️ Te faltan ${Q-J.money}€ para pagar <b>${Z}</b>.`),J8()}function mG(){if(!m||m.phase!=="DEBT"||!m.pendingDebt)return;let J=M8(),Q=m.pendingDebt;if(J.money<Q.amount)return;if(J.money-=Q.amount,UQ(),Q.creditorId!==null)m.players[Q.creditorId].money+=Q.amount;else if(m.freeParkingPot)m.pot+=Q.amount;let $=Q.onResolved;if(m.pendingDebt=null,t0("✅",`<b>${f0(J.name)}</b> salda su deuda de ${Q.amount}€.`),J8(),$)$()}function uG(){if(!m||m.phase!=="DEBT"||!m.pendingDebt)return;let J=M8(),Q=m.pendingDebt.creditorId;if(m.pendingDebt=null,VX(J,Q),J8(),!LX())NQ()}function VX(J,Q){J.bankrupt=!0;let $=Math.max(0,J.money);if(J.money=0,Q!==null&&!m.players[Q].bankrupt){let Z=m.players[Q];Z.money+=$,Z.jailCards+=J.jailCards,g6(J.id).forEach((K)=>{m.props[K].owner=Q,m.props[K].houses=0}),t0("\uD83D\uDC80",`<b>${f0(J.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${f0(Z.name)}</b>.`)}else g6(J.id).forEach((Z)=>{m.props[Z]={owner:null,houses:0,mortgaged:!1}}),t0("\uD83D\uDC80",`<b>${f0(J.name)}</b> cae en <b>bancarrota</b>.`);J.jailCards=0}function LX(){let J=m.players.filter((Q)=>!Q.bankrupt);if(J.length===1){m.phase="GAME_OVER";let Q=J[0];return o8(),K8.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="text-5xl">${Q.emoji}</div>
      <div class="text-xs font-black uppercase tracking-widest text-amber-400">¡Victoria Nazarena!</div>
      <h2 class="text-2xl font-black text-white">${f0(Q.name)} domina Dos Hermanas</h2>
      <p class="text-xs text-slate-300">Termina con <b>${Q.money}€</b> y <b>${g6(Q.id).length} propiedades</b> en ${m.turnNumber} rondas.</p>
      <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm cursor-pointer">
        Jugar otra partida 3D
      </button>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function dG(){let J=M8();if(!J.inJail||J.money<50||m.phase!=="PRE_ROLL")return;if(J.money-=50,m.freeParkingPot)m.pot+=50;J.inJail=!1,J.jailTurns=0,UQ(),t0("\uD83C\uDFEB",`<b>${f0(J.name)}</b> paga 50€ y sale del <b>IES Gonzalo Nazareno</b>.`),c8("\uD83C\uDFEB Saliste del Gonzalo Nazareno. ¡Tira los dados!"),J8()}function lG(){let J=M8();if(!J.inJail||J.jailCards<=0||m.phase!=="PRE_ROLL")return;J.jailCards--,J.inJail=!1,J.jailTurns=0,o8(),t0("\uD83D\uDCC4",`<b>${f0(J.name)}</b> usa su justificante para salir del <b>IES Gonzalo Nazareno</b>.`),c8("\uD83D\uDCC4 Justificante aceptado. ¡Tira los dados!"),J8()}function cG(J,Q,$){let Z=Q==="chance";if((Z?m.chanceDeck:m.chestDeck).length===0)if(Z)m.chanceDeck=XQ([...DZ]);else m.chestDeck=XQ([...EZ]);let W=(Z?m.chanceDeck:m.chestDeck).shift(),X=()=>{switch(document.getElementById("card-modal").classList.add("hidden"),t0(Z?"\uD83C\uDF40":"\uD83C\uDFDB️",`<b>${f0(J.name)}</b>: ${W.text}`),W.action){case"gain":J.money+=W.amount,o8(),J8(),P8($);break;case"pay":N7(J,W.amount,null,Z?"Suerte":"Caja Nazarena",()=>P8($));break;case"jail":AZ(J),P8(!1);break;case"jailCard":J.jailCards++,o8(),J8(),P8($);break;case"moveTo":pG(J,W.target,!0,$);break;case"moveBack":J.pos=(J.pos-W.steps+40)%40,K8.animateTokenStep(J.id,J.pos,!1,0,()=>{J8(),CZ(J,$)});break;case"repairs":{let U=0;if(g6(J.id).forEach((Y)=>{let H=m.props[Y].houses;if(H===5)U+=W.hotel;else if(H>0)U+=H*W.house}),U>0)N7(J,U,null,"Reformas",()=>P8($));else P8($);break}case"payEach":{let U=m.players.filter((H)=>!H.bankrupt&&H.id!==J.id),Y=U.length*W.amount;N7(J,Y,null,"Ronda de tapas",()=>{if(!J.bankrupt){if(m.freeParkingPot)m.pot=Math.max(0,m.pot-Y);U.forEach((H)=>H.money+=W.amount),J8()}P8($)});break}case"collectEach":{let U=m.players.filter((H)=>!H.bankrupt&&H.id!==J.id),Y=0;U.forEach((H)=>{let N=Math.min(H.money,W.amount);H.money-=N,Y+=N}),J.money+=Y,o8(),J8(),P8($);break}}};if(J.isBot)c8(`${Z?"\uD83C\uDF40":"\uD83C\uDFDB️"} ${W.text}`),setTimeout(X,950);else document.getElementById("card-content").innerHTML=`
      <div class="${Z?"bg-emerald-700":"bg-amber-600"} text-white px-5 py-3.5 flex items-center justify-between">
        <span class="font-black text-sm uppercase tracking-wider">${Z?"\uD83C\uDF40 Suerte":"\uD83C\uDFDB️ Caja Nazarena"}</span>
        <span class="text-lg">${Z?"\uD83C\uDFB2":"\uD83D\uDCDC"}</span>
      </div>
      <div class="p-5 space-y-4 text-center">
        <p class="text-sm font-semibold text-white leading-relaxed">${W.text}</p>
        <button id="card-ok-btn" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer">Aceptar</button>
      </div>
    `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=X}function nG(J,Q,$){let Z=t6[Q.group],K=J.money>=Q.price,W="";if(Q.type==="station")W=`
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
    <div style="background:${Z.bg};color:${Z.text};" class="px-5 py-4 text-center">
      <div class="text-[11px] uppercase tracking-widest opacity-85 font-bold">${Z.name}</div>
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
        <b class="${K?"text-emerald-400":"text-red-400"}">${J.money}€</b>
      </div>
      <div class="grid grid-cols-2 gap-2.5">
        <button id="btn-decline-buy" class="py-2.5 rounded-xl border border-white/20 bg-white/5 text-white font-bold text-xs cursor-pointer">Pasar</button>
        <button id="btn-confirm-buy" ${K?"":"disabled"} class="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer ${K?"":"opacity-40 cursor-not-allowed"}">Comprar (${Q.price}€)</button>
      </div>
    </div>
  `;let X=document.getElementById("decision-modal");X.classList.remove("hidden"),document.getElementById("btn-confirm-buy").onclick=()=>{J.money-=Q.price,m.props[Q.id].owner=J.id,o8();let U=K8.getTileTransform(Q.id);K8.spawnBurst(new S(U.x,0.5,U.z),J.hex,16),t0("\uD83C\uDFF7️",`<b>${f0(J.name)}</b> compra <b>${Q.name}</b> por <b>${Q.price}€</b>.`),X.classList.add("hidden"),J8(),P8($)},document.getElementById("btn-decline-buy").onclick=()=>{t0("⏭️",`<b>${f0(J.name)}</b> pasa de comprar ${Q.name}.`),X.classList.add("hidden"),P8($)}}function NQ(){if(!m||m.phase==="GAME_OVER")return;let J=(m.turnIndex+1)%m.players.length,Q=0;while(m.players[J].bankrupt&&Q<m.players.length)J=(J+1)%m.players.length,Q++;if(J<=m.turnIndex)m.turnNumber++;m.turnIndex=J,m.doublesCount=0,m.phase="PRE_ROLL";let $=M8();if(c8(`Turno de ${$.emoji} <b>${f0($.name)}</b>`),K8.cameraMode==="auto")K8.focusCameraOnTile($.pos);if(J8(),$.isBot&&!$.bankrupt)setTimeout(()=>PZ(),650)}function zZ(){let J=M8();if(!J.isBot||J.bankrupt||m.phase==="GAME_OVER")return;setTimeout(()=>{zX(J),J8(),setTimeout(()=>NQ(),600)},600)}function PZ(){if(!m||m.phase!=="PRE_ROLL")return;let J=M8();if(!J.isBot||J.bankrupt)return;if(J.inJail){if(J.jailCards>0)J.jailCards--,J.inJail=!1,J.jailTurns=0,t0("\uD83D\uDCC4",`<b>${f0(J.name)}</b> usa justificante en el Gonzalo Nazareno.`);else if(J.money>=320&&J.jailTurns>=1){if(J.money-=50,m.freeParkingPot)m.pot+=50;J.inJail=!1,J.jailTurns=0,t0("\uD83C\uDFEB",`<b>${f0(J.name)}</b> paga 50€ y sale del Gonzalo Nazareno.`)}}iG(J),zX(J),MX()}function sG(J,Q,$){let Z=J.money>=Q.price+(Q.type==="station"?40:120);setTimeout(()=>{if(Z){J.money-=Q.price,m.props[Q.id].owner=J.id,o8();let K=K8.getTileTransform(Q.id);K8.spawnBurst(new S(K.x,0.5,K.z),J.hex,12),t0("\uD83C\uDFF7️",`<b>${f0(J.name)}</b> compra <b>${Q.name}</b> por <b>${Q.price}€</b>.`)}else t0("⏭️",`<b>${f0(J.name)}</b> pasa de comprar ${Q.name}.`);J8(),P8($)},550)}function zX(J){let Q=!0;while(Q){Q=!1;for(let $ of e0)if($.type==="property"&&YQ(J.id,$.id)&&J.money-$.houseCost>=220){J.money-=$.houseCost,m.props[$.id].houses++,t0("\uD83C\uDFD7️",`<b>${f0(J.name)}</b> construye en <b>${$.name}</b>.`),Q=!0;break}}}function iG(J){for(let Q of g6(J.id)){let $=m.props[Q],Z=Math.ceil(e0[Q].price/2*1.1);if($.mortgaged&&J.money-Z>=260)J.money-=Z,$.mortgaged=!1,t0("\uD83D\uDD13",`<b>${f0(J.name)}</b> deshipoteca <b>${e0[Q].name}</b>.`)}}function oG(J,Q){let $=!0;while(J.money<Q&&$){$=!1;for(let Z of g6(J.id))if(HQ(J.id,Z)){if(m.props[Z].houses--,J.money+=Math.floor(e0[Z].houseCost/2),$=!0,J.money>=Q)break}}for(let Z of g6(J.id)){if(J.money>=Q)break;if(GQ(J.id,Z))m.props[Z].mortgaged=!0,J.money+=Math.floor(e0[Z].price/2)}}function aG(J){let Q=M8();if(!YQ(Q.id,J))return;let $=e0[J];Q.money-=$.houseCost,m.props[J].houses++,o8(),t0("\uD83C\uDFD7️",`<b>${f0(Q.name)}</b> construye en <b>${$.name}</b> (-${$.houseCost}€).`),J8()}function rG(J){let Q=M8();if(!HQ(Q.id,J))return;let $=e0[J];m.props[J].houses--,Q.money+=Math.floor($.houseCost/2),o8(),J8()}function tG(J){let Q=M8();if(!GQ(Q.id,J))return;m.props[J].mortgaged=!0,Q.money+=Math.floor(e0[J].price/2),o8(),J8()}function eG(J){let Q=M8(),$=m.props[J],Z=Math.ceil(e0[J].price/2*1.1);if(!$||$.owner!==Q.id||!$.mortgaged||Q.money<Z)return;Q.money-=Z,$.mortgaged=!1,UQ(),J8()}function BX(J){if(!m)return;let Q=e0[J],$=document.getElementById("tile-modal-content");if(Q.type==="property"||Q.type==="station"||Q.type==="utility"){let Z=t6[Q.group],K=m.props[Q.id],W=K.owner!==null?m.players[K.owner]:null,X=M8(),U=W&&W.id===X.id&&!X.isBot,Y="";if(Q.type==="property")Y=`
        <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
          <div class="flex justify-between"><span>Base / Monopolio</span><b>${Q.rents[0]}€ / ${Q.rents[0]*2}€</b></div>
          <div class="flex justify-between"><span>1 / 2 / 3 / 4 Casas</span><b>${Q.rents[1]} / ${Q.rents[2]} / ${Q.rents[3]} / ${Q.rents[4]}€</b></div>
          <div class="flex justify-between"><span>\uD83C\uDFE8 Hotel</span><b>${Q.rents[5]}€</b></div>
          <div class="flex justify-between pt-1 border-t border-white/10"><span>Casa: ${Q.houseCost}€</span><b>Hipoteca: ${Q.price/2}€</b></div>
        </div>`;else if(Q.type==="station")Y=`
        <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
          <div class="font-bold text-amber-300">\uD83E\uDEA9 Privé · La B3 · Club Kristal (3 Estaciones)</div>
          <div class="flex justify-between"><span>1 estación:</span><b>50€</b></div>
          <div class="flex justify-between"><span>2 estaciones:</span><b>100€</b></div>
          <div class="flex justify-between"><span>Las 3 estaciones:</span><b>200€</b></div>
        </div>`;else Y=`
        <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
          <div class="flex justify-between"><span>1 servicio:</span><b>4 × tirada</b></div>
          <div class="flex justify-between"><span>Luz + Agua:</span><b>10 × tirada</b></div>
        </div>`;let H="";if(U){let N=YQ(X.id,Q.id),F=HQ(X.id,Q.id),D=GQ(X.id,Q.id),O=Math.ceil(Q.price/2*1.1),k=K.mortgaged&&X.money>=O;H=`
        <div class="flex flex-wrap gap-2">
          ${Q.type==="property"?`
            <button onclick="window.app.buildHouse(${Q.id}); window.app.inspect(${Q.id});" ${N?"":"disabled"} class="flex-1 py-2 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs cursor-pointer ${N?"":"opacity-35"}">+ Casa (${Q.houseCost}€)</button>
            <button onclick="window.app.sellHouse(${Q.id}); window.app.inspect(${Q.id});" ${F?"":"disabled"} class="flex-1 py-2 rounded-lg bg-amber-500 text-slate-950 font-black text-xs cursor-pointer ${F?"":"opacity-35"}">- Casa</button>
          `:""}
          ${!K.mortgaged?`
            <button onclick="window.app.mortgage(${Q.id}); window.app.inspect(${Q.id});" ${D?"":"disabled"} class="w-full py-2 rounded-lg border border-white/20 text-white font-bold text-xs cursor-pointer ${D?"":"opacity-35"}">\uD83C\uDFE6 Hipotecar (+${Q.price/2}€)</button>
          `:`
            <button onclick="window.app.unmortgage(${Q.id}); window.app.inspect(${Q.id});" ${k?"":"disabled"} class="w-full py-2 rounded-lg bg-sky-500 text-slate-950 font-black text-xs cursor-pointer ${k?"":"opacity-35"}">\uD83D\uDD13 Deshipotecar (-${O}€)</button>
          `}
        </div>`}$.innerHTML=`
      <div style="background:${Z.bg};color:${Z.text};" class="px-5 py-4 text-center">
        <div class="text-[11px] uppercase tracking-widest opacity-85 font-bold">${Z.name} · ${Q.price}€</div>
        <div class="text-lg font-black">${Q.icon?Q.icon+" ":""}${Q.name}</div>
      </div>
      <div class="p-5 space-y-3 text-white">
        <div class="flex justify-between text-xs"><span class="text-slate-300">Propietario</span><b>${W?`${W.emoji} ${f0(W.name)}`:"Libre"}</b></div>
        ${Y}
        ${H}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="w-full py-2 rounded-xl border border-white/20 text-xs font-bold cursor-pointer">Cerrar</button>
      </div>
    `}else{let Z={go:"Plaza de la Constitución (Ayuntamiento). Cobra 200€ al pasar.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura (sal con dobles, 50€ o justificante).",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos.",gojail:"¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",chance:"Casilla de Suerte nazarena.",chest:"Casilla de Caja Nazarena.",tax:`Impuesto municipal: ${Q.amount}€.`,festivity:`¡Romería de Valme! Cobras +${Q.bonus}€ de celebración.`};$.innerHTML=`
      <div class="p-5 space-y-3 text-center text-white">
        <div class="text-4xl">${Q.icon||"\uD83D\uDCCD"}</div>
        <h3 class="text-lg font-black">${Q.name}</h3>
        <p class="text-xs text-slate-300 leading-relaxed">${Z[Q.type]||""}</p>
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs cursor-pointer">Cerrar</button>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function JN(){if(!m)return;if(M8().isBot)return;AX(),document.getElementById("props-modal").classList.remove("hidden")}function AX(){let J=M8(),Q=g6(J.id),$=document.getElementById("props-modal-body");if(Q.length===0){$.innerHTML='<div class="text-center py-8 text-xs text-slate-300">Todavía no tienes propiedades. ¡Compra calles o estaciones (Privé, La B3, Club Kristal)!</div>';return}$.innerHTML=`
    <div class="flex justify-between text-xs text-white pb-2 border-b border-white/15">
      <span>${J.emoji} <b>${f0(J.name)}</b></span>
      <span class="font-black text-amber-300">Saldo: ${J.money}€</span>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      ${Q.map((Z)=>{let K=e0[Z],W=m.props[Z],X=t6[K.group],U=YQ(J.id,Z),Y=HQ(J.id,Z),H=GQ(J.id,Z),N=Math.ceil(K.price/2*1.1),F=W.mortgaged&&J.money>=N;return`
          <div class="rounded-xl border border-white/15 bg-black/35 overflow-hidden">
            <div style="background:${X.bg};color:${X.text};" class="px-3 py-2 flex justify-between text-xs font-black">
              <span>${K.icon?K.icon+" ":""}${K.name}</span>
              <span>${W.houses===5?"\uD83C\uDFE8":W.houses>0?"\uD83C\uDFE0×"+W.houses:""}</span>
            </div>
            <div class="p-3 space-y-2 text-xs">
              <div class="flex flex-wrap gap-1.5">
                ${K.type==="property"?`
                  <button onclick="window.app.buildHouse(${Z}); window.app.renderProps();" ${U?"":"disabled"} class="flex-1 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black cursor-pointer ${U?"":"opacity-30"}">+Casa (${K.houseCost}€)</button>
                  <button onclick="window.app.sellHouse(${Z}); window.app.renderProps();" ${Y?"":"disabled"} class="flex-1 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-black cursor-pointer ${Y?"":"opacity-30"}">-Casa</button>
                `:""}
                ${!W.mortgaged?`
                  <button onclick="window.app.mortgage(${Z}); window.app.renderProps();" ${H?"":"disabled"} class="w-full py-1.5 rounded-lg border border-white/20 text-white font-bold cursor-pointer ${H?"":"opacity-30"}">Hipotecar (+${K.price/2}€)</button>
                `:`
                  <button onclick="window.app.unmortgage(${Z}); window.app.renderProps();" ${F?"":"disabled"} class="w-full py-1.5 rounded-lg bg-sky-500 text-slate-950 font-black cursor-pointer ${F?"":"opacity-30"}">Deshipotecar (-${N}€)</button>
                `}
              </div>
            </div>
          </div>`}).join("")}
    </div>`}function EX(J){return g6(J).filter((Q)=>{let $=e0[Q];return $.type!=="property"||!q7($.group).some((Z)=>m.props[Z.id].houses>0)})}function QN(){if(!m)return;let J=M8();if(J.isBot||m.phase==="MOVING"||m.phase==="GAME_OVER")return;let Q=m.players.filter(($)=>!$.bankrupt&&$.id!==J.id);if(!Q.length)return;CX(Q[0].id),document.getElementById("trade-modal").classList.remove("hidden")}function CX(J){let Q=M8(),$=m.players.filter((X)=>!X.bankrupt&&X.id!==Q.id),Z=m.players[J],K=EX(Q.id),W=EX(Z.id);document.getElementById("trade-modal-body").innerHTML=`
    <div class="flex items-center justify-between gap-2 text-xs text-white">
      <span class="font-bold">Negociar con:</span>
      <select onchange="window.app.renderTrade(Number(this.value))" class="px-3 py-1.5 rounded-lg bg-slate-800 border border-white/20 text-white font-bold">
        ${$.map((X)=>`<option value="${X.id}" ${X.id===Z.id?"selected":""}>${X.emoji} ${f0(X.name)} (${X.money}€)</option>`).join("")}
      </select>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white">
      <div class="p-3 rounded-xl bg-black/35 border border-white/10 space-y-2">
        <div class="font-extrabold">Ofreces (${Q.emoji} ${f0(Q.name)})</div>
        <label class="flex justify-between items-center"><span>Dinero €</span><input id="t-off-m" type="number" min="0" max="${Q.money}" value="0" class="w-20 px-2 py-1 rounded bg-slate-800 border border-white/20 text-right font-bold" /></label>
        <div class="space-y-1 max-h-36 overflow-y-auto">${K.length?K.map((X)=>`<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="t-off-p" value="${X}" /><span class="w-2.5 h-2.5 rounded-sm" style="background:${t6[e0[X].group].bg}"></span><span>${e0[X].name}</span></label>`).join(""):'<span class="text-slate-400">Sin propiedades</span>'}</div>
      </div>
      <div class="p-3 rounded-xl bg-black/35 border border-white/10 space-y-2">
        <div class="font-extrabold">Pides (${Z.emoji} ${f0(Z.name)})</div>
        <label class="flex justify-between items-center"><span>Dinero €</span><input id="t-req-m" type="number" min="0" max="${Z.money}" value="0" class="w-20 px-2 py-1 rounded bg-slate-800 border border-white/20 text-right font-bold" /></label>
        <div class="space-y-1 max-h-36 overflow-y-auto">${W.length?W.map((X)=>`<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="t-req-p" value="${X}" /><span class="w-2.5 h-2.5 rounded-sm" style="background:${t6[e0[X].group].bg}"></span><span>${e0[X].name}</span></label>`).join(""):'<span class="text-slate-400">Sin propiedades</span>'}</div>
      </div>
    </div>
    <div id="t-fb" class="text-xs font-bold text-center text-red-400 hidden"></div>
    <button onclick="window.app.execTrade(${Z.id})" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs cursor-pointer">Proponer trato</button>
  `}function $N(J){let Q=M8(),$=m.players[J],Z=Math.max(0,Math.min(Q.money,parseInt(document.getElementById("t-off-m").value,10)||0)),K=Math.max(0,Math.min($.money,parseInt(document.getElementById("t-req-m").value,10)||0)),W=[...document.querySelectorAll(".t-off-p:checked")].map((Y)=>Number(Y.value)),X=[...document.querySelectorAll(".t-req-p:checked")].map((Y)=>Number(Y.value)),U=document.getElementById("t-fb");if(!Z&&!K&&!W.length&&!X.length){U.textContent="Selecciona dinero o alguna propiedad.",U.classList.remove("hidden");return}if($.isBot){let Y=(H)=>H.reduce((N,F)=>N+(m.props[F].mortgaged?e0[F].price*0.6:e0[F].price*1.15),0);if(Z+Y(W)<(K+Y(X))*0.95){U.textContent=`${$.name} rechaza el trato: considera que pierde valor.`,U.classList.remove("hidden");return}}Q.money=Q.money-Z+K,$.money=$.money+Z-K,W.forEach((Y)=>m.props[Y].owner=$.id),X.forEach((Y)=>m.props[Y].owner=Q.id),o8(),t0("\uD83E\uDD1D",`Trato cerrado entre <b>${f0(Q.name)}</b> y <b>${f0($.name)}</b>.`),document.getElementById("trade-modal").classList.add("hidden"),J8()}function BZ(){[2,3,4].forEach((Q)=>{let $=document.getElementById(`cnt-${Q}`);$.className=`px-3.5 py-1.5 rounded-lg text-xs font-black cursor-pointer border ${e6.count===Q?"bg-red-600 text-white border-red-500":"bg-white/5 text-slate-200 border-white/15"}`});let J=document.getElementById("setup-players");J.innerHTML="";for(let Q=0;Q<e6.count;Q++){let $=e6.players[Q],Z=document.createElement("div");Z.className="p-2.5 rounded-xl bg-black/35 border border-white/10 flex flex-wrap items-center gap-2",Z.innerHTML=`
      <select onchange="window.app.setToken(${Q}, Number(this.value))" class="px-2 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold">
        ${q9.map((K,W)=>`<option value="${W}" ${$.tokenIdx===W?"selected":""}>${K.emoji} ${K.label}</option>`).join("")}
      </select>
      <input type="text" value="${f0($.name)}" oninput="window.app.setName(${Q}, this.value)" class="flex-1 min-w-[100px] px-2.5 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold" />
      <select onchange="window.app.setBot(${Q}, this.value === 'bot')" class="px-2 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold">
        <option value="human" ${!$.isBot?"selected":""}>\uD83D\uDC64 Humano</option>
        <option value="bot" ${$.isBot?"selected":""}>\uD83E\uDD16 Bot IA</option>
      </select>
    `,J.appendChild(Z)}}function ZN(){let J=parseInt(document.getElementById("opt-start-money").value,10)||1500,Q=document.getElementById("opt-free-parking").checked;m=vG(e6.players.slice(0,e6.count),J,Q),t0("\uD83C\uDF89","¡Arranca <b>Monopoly Dos Hermanas 3D</b>! 3 estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden");let $=M8();if(c8(`Turno de ${$.emoji} <b>${f0($.name)}</b> — Arrastra para rotar el tablero 3D`),J8(),K8.setCameraPreset("overview",0),$.isBot)setTimeout(()=>PZ(),800)}function KN(){let J=!K8.isNight;K8.setTimeOfDay(J),document.getElementById("btn-time").textContent=J?"☀️ Día":"\uD83C\uDF19 Noche"}function WN(J){let Q=m?M8().pos:0;K8.setCameraPreset(J,Q),["auto","overview","street"].forEach(($)=>{let Z=document.getElementById(`cam-${$}`);if(Z)Z.classList.toggle("bg-amber-500",$===J);if(Z)Z.classList.toggle("text-slate-950",$===J)})}function XN(){VZ=!VZ,document.getElementById("mobile-drawer").classList.toggle("hidden",!VZ)}window.app={roll:xG,endTurn:NQ,payJailFine:dG,useJailCard:lG,retryPayDebt:mG,bankruptcy:uG,openProps:JN,renderProps:AX,openTrade:QN,renderTrade:CX,execTrade:$N,inspect:BX,buildHouse:aG,sellHouse:rG,mortgage:tG,unmortgage:eG,openSetup:()=>{BZ(),document.getElementById("setup-modal").classList.remove("hidden")},setCount:(J)=>{e6.count=J,BZ()},setToken:(J,Q)=>{e6.players[J].tokenIdx=Q},setName:(J,Q)=>{e6.players[J].name=Q},setBot:(J,Q)=>{e6.players[J].isBot=Q},startNewGame:ZN,toggleDayNight:KN,setCam:WN,toggleDrawer:XN,toggleSound:()=>{WQ=!WQ,document.getElementById("btn-sound").textContent=WQ?"\uD83D\uDD0A":"\uD83D\uDD07"}};K8=new MZ(document.getElementById("canvas-root"),(J)=>BX(J));BZ();
