var yX="188",b9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},x9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hX=0,wZ=1,bX=2;var W7=1,xX=2,s7=3,i7=0,N6=1,Q6=2,X7=0,jJ=1,R6=2,AZ=3,TZ=4,gX=5;var o7=100,pX=101,mX=102,uX=103,dX=104,lX=200,cX=201,nX=202,sX=203,iX=204,oX=205,aX=206,rX=207,tX=208,eX=209,J5=210,Q5=211,$5=212,Z5=213,K5=214,W5=0,X5=1,U5=2,SZ=3,Y5=4,q5=5,N5=6,H5=7,G5=0,F5=1,E5=2,$9=0,jZ=1,vZ=2,fZ=3,vJ=4,yZ=5,hZ=6,bZ=7;var U7=301,g9=302,fJ=303,yJ=304,hJ=1000,cQ=1001,D5=1002,M6=1003,nQ=1004;var xZ=1005;var w6=1006,V5=1007;var a7=1008;var c6=1009,k5=1010,L5=1011,bJ=1012,gZ=1013,p9=1014,A6=1015,Z9=1016,pZ=1017,mZ=1018,Y7=1020,z5=35902,O5=35899,R5=1021,M5=1022,M9=1023,q7=1026,B9=1027,B5=1028,uZ=1029,N7=1030,dZ=1031;var lZ=1033,sQ=33776,iQ=33777,oQ=33778,aQ=33779,cZ=35840,nZ=35841,sZ=35842,iZ=35843,oZ=36196,aZ=37492,rZ=37496,tZ=37488,eZ=37489,rQ=37490,JK=37491,QK=37808,$K=37809,ZK=37810,KK=37811,WK=37812,XK=37813,UK=37814,YK=37815,qK=37816,NK=37817,HK=37818,GK=37819,FK=37820,EK=37821,DK=36492,VK=36494,kK=36495,LK=36283,zK=36284,tQ=36285,OK=36286;var RK=0,P5=1,H7="",m9="srgb",MK="srgb-linear",BK="linear",T8="srgb";var C5=512,I5=513,_5=514,PK=515,w5=516,A5=517,CK=518,IK=519;var _K="300 es",wK=2000;function d1(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var l1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")l1.Float16Array=Float16Array;function c1(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function IJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function T5(){let J=IJ("canvas");return J.style.display="block",J}var sW={},u7=null;function _J(...J){let Q="THREE."+J.shift();if(u7)u7("log",Q,...J);else console.log(Q,...J)}function S5(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function s0(...J){J=S5(J);let Q="THREE."+J.shift();if(u7)u7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function c0(...J){J=S5(J);let Q="THREE."+J.shift();if(u7)u7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function Q9(...J){let Q=J.join(" ");if(Q in sW)return;sW[Q]=!0,s0(...J)}function j5(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var v5={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class K9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var Y6=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iW=1234567,MJ=Math.PI/180,d7=180/Math.PI;function P9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(Y6[J&255]+Y6[J>>8&255]+Y6[J>>16&255]+Y6[J>>24&255]+"-"+Y6[Q&255]+Y6[Q>>8&255]+"-"+Y6[Q>>16&15|64]+Y6[Q>>24&255]+"-"+Y6[$&63|128]+Y6[$>>8&255]+"-"+Y6[$>>16&255]+Y6[$>>24&255]+Y6[Z&255]+Y6[Z>>8&255]+Y6[Z>>16&255]+Y6[Z>>24&255]).toLowerCase()}function Z8(J,Q,$){return Math.max(Q,Math.min($,J))}function AK(J,Q){return(J%Q+Q)%Q}function n1(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function s1(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function BJ(J,Q,$){return(1-$)*J+$*Q}function i1(J,Q,$,Z){return BJ(J,Q,1-Math.exp(-$*Z))}function o1(J,Q=1){return Q-Math.abs(AK(J,Q*2)-Q)}function a1(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function r1(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function t1(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function e1(J,Q){return J+Math.random()*(Q-J)}function JY(J){return J*(0.5-Math.random())}function QY(J){if(J!==void 0)iW=J;let Q=iW+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function $Y(J){return J*MJ}function ZY(J){return J*d7}function KY(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function WY(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function xJ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function XY(J,Q,$,Z,K){let{cos:W,sin:X}=Math,Y=W($/2),U=X($/2),q=W((Q+Z)/2),N=X((Q+Z)/2),G=W((Q-Z)/2),H=X((Q-Z)/2),F=W((Z-Q)/2),E=X((Z-Q)/2);switch(K){case"XYX":J.set(Y*N,U*G,U*H,Y*q);break;case"YZY":J.set(U*H,Y*N,U*G,Y*q);break;case"ZXZ":J.set(U*G,U*H,Y*N,Y*q);break;case"XZX":J.set(Y*N,U*E,U*F,Y*q);break;case"YXY":J.set(U*F,Y*N,U*E,Y*q);break;case"ZYZ":J.set(U*E,U*F,Y*N,Y*q);break;default:s0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function eQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function TK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=eQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function SK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=eQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var T6={DEG2RAD:MJ,RAD2DEG:d7,generateUUID:P9,clamp:Z8,euclideanModulo:AK,mapLinear:n1,inverseLerp:s1,lerp:BJ,damp:i1,pingpong:o1,smoothstep:a1,smootherstep:r1,randInt:t1,randFloat:e1,randFloatSpread:JY,seededRandom:QY,degToRad:$Y,radToDeg:ZY,isPowerOfTwo:KY,ceilPowerOfTwo:WY,floorPowerOfTwo:xJ,setQuaternionFromProperEuler:XY,normalize:SK,denormalize:TK};class r{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=Z8(this.x,J.x,Q.x),this.y=Z8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=Z8(this.x,J,Q),this.y=Z8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(Z8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(Z8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class S6{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,X){let Y=$[Z+0],U=$[Z+1],q=$[Z+2],N=$[Z+3],G=K[W+0],H=K[W+1],F=K[W+2],E=K[W+3];if(N!==E||Y!==G||U!==H||q!==F){let L=Y*G+U*H+q*F+N*E;if(L<0)G=-G,H=-H,F=-F,E=-E,L=-L;let V=1-X;if(L<0.9995){let D=Math.acos(L),M=Math.sin(D);V=Math.sin(V*D)/M,X=Math.sin(X*D)/M,Y=Y*V+G*X,U=U*V+H*X,q=q*V+F*X,N=N*V+E*X}else{Y=Y*V+G*X,U=U*V+H*X,q=q*V+F*X,N=N*V+E*X;let D=1/Math.sqrt(Y*Y+U*U+q*q+N*N);Y*=D,U*=D,q*=D,N*=D}}J[Q]=Y,J[Q+1]=U,J[Q+2]=q,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let X=$[Z],Y=$[Z+1],U=$[Z+2],q=$[Z+3],N=K[W],G=K[W+1],H=K[W+2],F=K[W+3];return J[Q]=X*F+q*N+Y*H-U*G,J[Q+1]=Y*F+q*G+U*N-X*H,J[Q+2]=U*F+q*H+X*G-Y*N,J[Q+3]=q*F-X*N-Y*G-U*H,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,X=Math.cos,Y=Math.sin,U=X($/2),q=X(Z/2),N=X(K/2),G=Y($/2),H=Y(Z/2),F=Y(K/2);switch(W){case"XYZ":this._x=G*q*N+U*H*F,this._y=U*H*N-G*q*F,this._z=U*q*F+G*H*N,this._w=U*q*N-G*H*F;break;case"YXZ":this._x=G*q*N+U*H*F,this._y=U*H*N-G*q*F,this._z=U*q*F-G*H*N,this._w=U*q*N+G*H*F;break;case"ZXY":this._x=G*q*N-U*H*F,this._y=U*H*N+G*q*F,this._z=U*q*F+G*H*N,this._w=U*q*N-G*H*F;break;case"ZYX":this._x=G*q*N-U*H*F,this._y=U*H*N+G*q*F,this._z=U*q*F-G*H*N,this._w=U*q*N+G*H*F;break;case"YZX":this._x=G*q*N+U*H*F,this._y=U*H*N+G*q*F,this._z=U*q*F-G*H*N,this._w=U*q*N-G*H*F;break;case"XZY":this._x=G*q*N-U*H*F,this._y=U*H*N-G*q*F,this._z=U*q*F+G*H*N,this._w=U*q*N+G*H*F;break;default:s0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],X=Q[5],Y=Q[9],U=Q[2],q=Q[6],N=Q[10],G=$+X+N;if(G>0){let H=0.5/Math.sqrt(G+1);this._w=0.25/H,this._x=(q-Y)*H,this._y=(K-U)*H,this._z=(W-Z)*H}else if($>X&&$>N){let H=2*Math.sqrt(1+$-X-N);this._w=(q-Y)/H,this._x=0.25*H,this._y=(Z+W)/H,this._z=(K+U)/H}else if(X>N){let H=2*Math.sqrt(1+X-$-N);this._w=(K-U)/H,this._x=(Z+W)/H,this._y=0.25*H,this._z=(Y+q)/H}else{let H=2*Math.sqrt(1+N-$-X);this._w=(W-Z)/H,this._x=(K+U)/H,this._y=(Y+q)/H,this._z=0.25*H}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(Z8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=Q._x,Y=Q._y,U=Q._z,q=Q._w;return this._x=$*q+W*X+Z*U-K*Y,this._y=Z*q+W*Y+K*X-$*U,this._z=K*q+W*U+$*Y-Z*X,this._w=W*q-$*X-Z*Y-K*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=this.dot(J);if(X<0)$=-$,Z=-Z,K=-K,W=-W,X=-X;let Y=1-Q;if(X<0.9995){let U=Math.acos(X),q=Math.sin(U);Y=Math.sin(Y*U)/q,Q=Math.sin(Q*U)/q,this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+K*Q,this._w=this._w*Y+W*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+K*Q,this._w=this._w*Y+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(oW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(oW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,X=J.z,Y=J.w,U=2*(W*Z-X*$),q=2*(X*Q-K*Z),N=2*(K*$-W*Q);return this.x=Q+Y*U+W*N-X*q,this.y=$+Y*q+X*U-K*N,this.z=Z+Y*N+K*q-W*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=Z8(this.x,J.x,Q.x),this.y=Z8(this.y,J.y,Q.y),this.z=Z8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=Z8(this.x,J,Q),this.y=Z8(this.y,J,Q),this.z=Z8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(Z8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,X=Q.y,Y=Q.z;return this.x=Z*Y-K*X,this.y=K*W-$*Y,this.z=$*X-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return r$.copy(this).projectOnVector(J),this.sub(r$)}reflect(J){return this.sub(r$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(Z8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var r$=new I,oW=new S6;class J8{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,X,Y,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,Y,U)}set(J,Q,$,Z,K,W,X,Y,U){let q=this.elements;return q[0]=J,q[1]=Z,q[2]=X,q[3]=Q,q[4]=K,q[5]=Y,q[6]=$,q[7]=W,q[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[3],Y=$[6],U=$[1],q=$[4],N=$[7],G=$[2],H=$[5],F=$[8],E=Z[0],L=Z[3],V=Z[6],D=Z[1],M=Z[4],B=Z[7],C=Z[2],w=Z[5],A=Z[8];return K[0]=W*E+X*D+Y*C,K[3]=W*L+X*M+Y*w,K[6]=W*V+X*B+Y*A,K[1]=U*E+q*D+N*C,K[4]=U*L+q*M+N*w,K[7]=U*V+q*B+N*A,K[2]=G*E+H*D+F*C,K[5]=G*L+H*M+F*w,K[8]=G*V+H*B+F*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],q=J[8];return Q*W*q-Q*X*U-$*K*q+$*X*Y+Z*K*U-Z*W*Y}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],q=J[8],N=q*W-X*U,G=X*Y-q*K,H=U*K-W*Y,F=Q*N+$*G+Z*H;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/F;return J[0]=N*E,J[1]=(Z*U-q*$)*E,J[2]=(X*$-Z*W)*E,J[3]=G*E,J[4]=(q*Q-Z*Y)*E,J[5]=(Z*K-X*Q)*E,J[6]=H*E,J[7]=($*Y-U*Q)*E,J[8]=(W*Q-$*K)*E,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,X){let Y=Math.cos(K),U=Math.sin(K);return this.set($*Y,$*U,-$*(Y*W+U*X)+W+J,-Z*U,Z*Y,-Z*(-U*W+Y*X)+X+Q,0,0,1),this}scale(J,Q){return Q9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(t$.makeScale(J,Q)),this}rotate(J){return Q9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(t$.makeRotation(-J)),this}translate(J,Q){return Q9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(t$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var t$=new J8,aW=new J8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),rW=new J8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function UY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,X){if(this.enabled===!1||W===X||!W||!X)return K;if(this.spaces[W].transfer==="srgb")K.r=R9(K.r),K.g=R9(K.g),K.b=R9(K.b);if(this.spaces[W].primaries!==this.spaces[X].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")K.r=m7(K.r),K.g=m7(K.g),K.b=m7(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,X){return K.copy(this.spaces[X].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:aW,fromXYZ:rW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:aW,fromXYZ:rW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var D8=UY();function R9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function m7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var B7;class jK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(B7===void 0)B7=IJ("canvas");B7.width=J.width,B7.height=J.height;let Z=B7.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=B7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=IJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=R9(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(R9(Q[$]/255)*255);else Q[$]=R9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return s0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var YY=0;class gJ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:YY++}),this.uuid=P9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,X=Z.length;W<X;W++)if(Z[W].isDataTexture)K.push(e$(Z[W].image));else K.push(e$(Z[W]))}else K=e$(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function e$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return jK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return s0("Texture: Unable to serialize Texture."),{}}var qY=0,JZ=new I;class $6 extends K9{constructor(J=$6.DEFAULT_IMAGE,Q=$6.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,X=1023,Y=1009,U=$6.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:qY++}),this.uuid=P9(),this.name="",this.source=new gJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=U,this.format=X,this.internalFormat=null,this.type=Y,this.offset=new r(0,0),this.repeat=new r(1,1),this.center=new r(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J8,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(JZ).x}get height(){return this.source.getSize(JZ).y}get depth(){return this.source.getSize(JZ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){s0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){s0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}$6.DEFAULT_IMAGE=null;$6.DEFAULT_MAPPING=300;$6.DEFAULT_ANISOTROPY=1;class j8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=Z8(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,X=0.1,Y=J.elements,U=Y[0],q=Y[4],N=Y[8],G=Y[1],H=Y[5],F=Y[9],E=Y[2],L=Y[6],V=Y[10];if(Math.abs(q-G)<0.01&&Math.abs(N-E)<0.01&&Math.abs(F-L)<0.01){if(Math.abs(q+G)<0.1&&Math.abs(N+E)<0.1&&Math.abs(F+L)<0.1&&Math.abs(U+H+V-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let M=(U+1)/2,B=(H+1)/2,C=(V+1)/2,w=(q+G)/4,A=(N+E)/4,k=(F+L)/4;if(M>B&&M>C)if(M<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(M),Z=w/$,K=A/$;else if(B>C)if(B<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(B),$=w/Z,K=k/Z;else if(C<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(C),$=A/K,Z=k/K;return this.set($,Z,K,Q),this}let D=Math.sqrt((L-F)*(L-F)+(N-E)*(N-E)+(G-q)*(G-q));if(Math.abs(D)<0.001)D=1;return this.x=(L-F)/D,this.y=(N-E)/D,this.z=(G-q)/D,this.w=Math.acos((U+H+V-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=Z8(this.x,J.x,Q.x),this.y=Z8(this.y,J.y,Q.y),this.z=Z8(this.z,J.z,Q.z),this.w=Z8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=Z8(this.x,J,Q),this.y=Z8(this.y,J,Q),this.z=Z8(this.z,J,Q),this.w=Z8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(Z8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vK extends K9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new j8(0,0,J,Q),this.scissorTest=!1,this.viewport=new j8(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new $6({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,W=this.textures.length;K<W;K++){let X=this.textures[K],Y=X.images?X.images[0]:X.image;if(Y.width=J,Y.height=Q,Y.depth=$,X.isData3DTexture!==!0)X.isArrayTexture=Y.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new gJ(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class j6 extends vK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class J$ extends $6{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class fK extends $6{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class z8{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,X,Y,U,q,N,G,H,F,E,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,Y,U,q,N,G,H,F,E,L)}set(J,Q,$,Z,K,W,X,Y,U,q,N,G,H,F,E,L){let V=this.elements;return V[0]=J,V[4]=Q,V[8]=$,V[12]=Z,V[1]=K,V[5]=W,V[9]=X,V[13]=Y,V[2]=U,V[6]=q,V[10]=N,V[14]=G,V[3]=H,V[7]=F,V[11]=E,V[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new z8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/P7.setFromMatrixColumn(J,0).length(),K=1/P7.setFromMatrixColumn(J,1).length(),W=1/P7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),X=Math.sin($),Y=Math.cos(Z),U=Math.sin(Z),q=Math.cos(K),N=Math.sin(K);if(J.order==="XYZ"){let G=W*q,H=W*N,F=X*q,E=X*N;Q[0]=Y*q,Q[4]=-Y*N,Q[8]=U,Q[1]=H+F*U,Q[5]=G-E*U,Q[9]=-X*Y,Q[2]=E-G*U,Q[6]=F+H*U,Q[10]=W*Y}else if(J.order==="YXZ"){let G=Y*q,H=Y*N,F=U*q,E=U*N;Q[0]=G+E*X,Q[4]=F*X-H,Q[8]=W*U,Q[1]=W*N,Q[5]=W*q,Q[9]=-X,Q[2]=H*X-F,Q[6]=E+G*X,Q[10]=W*Y}else if(J.order==="ZXY"){let G=Y*q,H=Y*N,F=U*q,E=U*N;Q[0]=G-E*X,Q[4]=-W*N,Q[8]=F+H*X,Q[1]=H+F*X,Q[5]=W*q,Q[9]=E-G*X,Q[2]=-W*U,Q[6]=X,Q[10]=W*Y}else if(J.order==="ZYX"){let G=W*q,H=W*N,F=X*q,E=X*N;Q[0]=Y*q,Q[4]=F*U-H,Q[8]=G*U+E,Q[1]=Y*N,Q[5]=E*U+G,Q[9]=H*U-F,Q[2]=-U,Q[6]=X*Y,Q[10]=W*Y}else if(J.order==="YZX"){let G=W*Y,H=W*U,F=X*Y,E=X*U;Q[0]=Y*q,Q[4]=E-G*N,Q[8]=F*N+H,Q[1]=N,Q[5]=W*q,Q[9]=-X*q,Q[2]=-U*q,Q[6]=H*N+F,Q[10]=G-E*N}else if(J.order==="XZY"){let G=W*Y,H=W*U,F=X*Y,E=X*U;Q[0]=Y*q,Q[4]=-N,Q[8]=U*q,Q[1]=G*N+E,Q[5]=W*q,Q[9]=H*N-F,Q[2]=F*N-H,Q[6]=X*q,Q[10]=E*N+G}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(NY,J,HY)}lookAt(J,Q,$){let Z=this.elements;if(z6.subVectors(J,Q),z6.lengthSq()===0)z6.z=1;if(z6.normalize(),v9.crossVectors($,z6),v9.lengthSq()===0){if(Math.abs($.z)===1)z6.x+=0.0001;else z6.z+=0.0001;z6.normalize(),v9.crossVectors($,z6)}return v9.normalize(),GQ.crossVectors(z6,v9),Z[0]=v9.x,Z[4]=GQ.x,Z[8]=z6.x,Z[1]=v9.y,Z[5]=GQ.y,Z[9]=z6.y,Z[2]=v9.z,Z[6]=GQ.z,Z[10]=z6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[4],Y=$[8],U=$[12],q=$[1],N=$[5],G=$[9],H=$[13],F=$[2],E=$[6],L=$[10],V=$[14],D=$[3],M=$[7],B=$[11],C=$[15],w=Z[0],A=Z[4],k=Z[8],R=Z[12],S=Z[1],g=Z[5],P=Z[9],y=Z[13],j=Z[2],f=Z[6],p=Z[10],u=Z[14],h=Z[3],i=Z[7],m=Z[11],n=Z[15];return K[0]=W*w+X*S+Y*j+U*h,K[4]=W*A+X*g+Y*f+U*i,K[8]=W*k+X*P+Y*p+U*m,K[12]=W*R+X*y+Y*u+U*n,K[1]=q*w+N*S+G*j+H*h,K[5]=q*A+N*g+G*f+H*i,K[9]=q*k+N*P+G*p+H*m,K[13]=q*R+N*y+G*u+H*n,K[2]=F*w+E*S+L*j+V*h,K[6]=F*A+E*g+L*f+V*i,K[10]=F*k+E*P+L*p+V*m,K[14]=F*R+E*y+L*u+V*n,K[3]=D*w+M*S+B*j+C*h,K[7]=D*A+M*g+B*f+C*i,K[11]=D*k+M*P+B*p+C*m,K[15]=D*R+M*y+B*u+C*n,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],X=J[5],Y=J[9],U=J[13],q=J[2],N=J[6],G=J[10],H=J[14],F=J[3],E=J[7],L=J[11],V=J[15],D=Y*H-U*G,M=X*H-U*N,B=X*G-Y*N,C=W*H-U*q,w=W*G-Y*q,A=W*N-X*q;return Q*(E*D-L*M+V*B)-$*(F*D-L*C+V*w)+Z*(F*M-E*C+V*A)-K*(F*B-E*w+L*A)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],X=J[9],Y=J[2],U=J[6],q=J[10];return Q*(W*q-X*U)-$*(K*q-X*Y)+Z*(K*U-W*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],q=J[8],N=J[9],G=J[10],H=J[11],F=J[12],E=J[13],L=J[14],V=J[15],D=Q*X-$*W,M=Q*Y-Z*W,B=Q*U-K*W,C=$*Y-Z*X,w=$*U-K*X,A=Z*U-K*Y,k=q*E-N*F,R=q*L-G*F,S=q*V-H*F,g=N*L-G*E,P=N*V-H*E,y=G*V-H*L,j=D*y-M*P+B*g+C*S-w*R+A*k;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let f=1/j;return J[0]=(X*y-Y*P+U*g)*f,J[1]=(Z*P-$*y-K*g)*f,J[2]=(E*A-L*w+V*C)*f,J[3]=(G*w-N*A-H*C)*f,J[4]=(Y*S-W*y-U*R)*f,J[5]=(Q*y-Z*S+K*R)*f,J[6]=(L*B-F*A-V*M)*f,J[7]=(q*A-G*B+H*M)*f,J[8]=(W*P-X*S+U*k)*f,J[9]=($*S-Q*P-K*k)*f,J[10]=(F*w-E*B+V*D)*f,J[11]=(N*B-q*w-H*D)*f,J[12]=(X*R-W*g-Y*k)*f,J[13]=(Q*g-$*R+Z*k)*f,J[14]=(E*M-F*C-L*D)*f,J[15]=(q*C-N*M+G*D)*f,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,X=J.y,Y=J.z,U=K*W,q=K*X;return this.set(U*W+$,U*X-Z*Y,U*Y+Z*X,0,U*X+Z*Y,q*X+$,q*Y-Z*W,0,U*Y-Z*X,q*Y+Z*W,K*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,X=Q._z,Y=Q._w,U=K+K,q=W+W,N=X+X,G=K*U,H=K*q,F=K*N,E=W*q,L=W*N,V=X*N,D=Y*U,M=Y*q,B=Y*N,C=$.x,w=$.y,A=$.z;return Z[0]=(1-(E+V))*C,Z[1]=(H+B)*C,Z[2]=(F-M)*C,Z[3]=0,Z[4]=(H-B)*w,Z[5]=(1-(G+V))*w,Z[6]=(L+D)*w,Z[7]=0,Z[8]=(F+M)*A,Z[9]=(L-D)*A,Z[10]=(1-(G+E))*A,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=P7.set(Z[0],Z[1],Z[2]).length(),X=P7.set(Z[4],Z[5],Z[6]).length(),Y=P7.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;m6.copy(this);let U=1/W,q=1/X,N=1/Y;return m6.elements[0]*=U,m6.elements[1]*=U,m6.elements[2]*=U,m6.elements[4]*=q,m6.elements[5]*=q,m6.elements[6]*=q,m6.elements[8]*=N,m6.elements[9]*=N,m6.elements[10]*=N,Q.setFromRotationMatrix(m6),$.x=W,$.y=X,$.z=Y,this}makePerspective(J,Q,$,Z,K,W,X=2000,Y=!1){let U=this.elements,q=2*K/(Q-J),N=2*K/($-Z),G=(Q+J)/(Q-J),H=($+Z)/($-Z),F,E;if(Y)F=K/(W-K),E=W*K/(W-K);else if(X===2000)F=-(W+K)/(W-K),E=-2*W*K/(W-K);else if(X===2001)F=-W/(W-K),E=-W*K/(W-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return U[0]=q,U[4]=0,U[8]=G,U[12]=0,U[1]=0,U[5]=N,U[9]=H,U[13]=0,U[2]=0,U[6]=0,U[10]=F,U[14]=E,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,X=2000,Y=!1){let U=this.elements,q=2/(Q-J),N=2/($-Z),G=-(Q+J)/(Q-J),H=-($+Z)/($-Z),F,E;if(Y)F=1/(W-K),E=W/(W-K);else if(X===2000)F=-2/(W-K),E=-(W+K)/(W-K);else if(X===2001)F=-1/(W-K),E=-K/(W-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return U[0]=q,U[4]=0,U[8]=0,U[12]=G,U[1]=0,U[5]=N,U[9]=0,U[13]=H,U[2]=0,U[6]=0,U[10]=F,U[14]=E,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var P7=new I,m6=new z8,NY=new I(0,0,0),HY=new I(1,1,1),v9=new I,GQ=new I,z6=new I,tW=new z8,eW=new S6;class e8{constructor(J=0,Q=0,$=0,Z=e8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],X=Z[8],Y=Z[1],U=Z[5],q=Z[9],N=Z[2],G=Z[6],H=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(Z8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-q,H),this._z=Math.atan2(-W,K);else this._x=Math.atan2(G,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Z8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(X,H),this._z=Math.atan2(Y,U);else this._y=Math.atan2(-N,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(Z8(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-N,H),this._z=Math.atan2(-W,U);else this._y=0,this._z=Math.atan2(Y,K);break;case"ZYX":if(this._y=Math.asin(-Z8(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(G,H),this._z=Math.atan2(Y,K);else this._x=0,this._z=Math.atan2(-W,U);break;case"YZX":if(this._z=Math.asin(Z8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-q,U),this._y=Math.atan2(-N,K);else this._x=0,this._y=Math.atan2(X,H);break;case"XZY":if(this._z=Math.asin(-Z8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(G,U),this._y=Math.atan2(X,K);else this._x=Math.atan2(-q,H),this._y=0;break;default:s0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return tW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(tW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return eW.setFromEuler(this),this.setFromQuaternion(eW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}e8.DEFAULT_ORDER="XYZ";class pJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var GY=0,JX=new I,C7=new S6,V9=new z8,FQ=new I,GJ=new I,FY=new I,EY=new S6,QX=new I(1,0,0),$X=new I(0,1,0),ZX=new I(0,0,1),KX={type:"added"},DY={type:"removed"},I7={type:"childadded",child:null},QZ={type:"childremoved",child:null},$Z=!0,ZZ=!0;class J6 extends K9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:GY++}),this.uuid=P9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=J6.DEFAULT_UP.clone();let J=new I,Q=new e8,$=new S6,Z=new I(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new z8},normalMatrix:{value:new J8}}),this.matrix=new z8,this.matrixWorld=new z8,this.matrixAutoUpdate=$Z,this.matrixWorldAutoUpdate=ZZ,this.matrixWorldNeedsUpdate=!1,this.layers=new pJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return C7.setFromAxisAngle(J,Q),this.quaternion.multiply(C7),this}rotateOnWorldAxis(J,Q){return C7.setFromAxisAngle(J,Q),this.quaternion.premultiply(C7),this}rotateX(J){return this.rotateOnAxis(QX,J)}rotateY(J){return this.rotateOnAxis($X,J)}rotateZ(J){return this.rotateOnAxis(ZX,J)}translateOnAxis(J,Q){return JX.copy(J).applyQuaternion(this.quaternion),this.position.add(JX.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(QX,J)}translateY(J){return this.translateOnAxis($X,J)}translateZ(J){return this.translateOnAxis(ZX,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(V9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)FQ.copy(J);else FQ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),GJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)V9.lookAt(GJ,FQ,this.up);else V9.lookAt(FQ,GJ,this.up);if(this.quaternion.setFromRotationMatrix(V9),Z)V9.extractRotation(Z.matrixWorld),C7.setFromRotationMatrix(V9),this.quaternion.premultiply(C7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return c0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(KX),I7.child=J,this.dispatchEvent(I7),I7.child=null;else c0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(DY),QZ.child=J,this.dispatchEvent(QZ),QZ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),V9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),V9.multiply(J.parent.matrixWorld);return J.applyMatrix4(V9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(KX),I7.child=J,this.dispatchEvent(I7),I7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(GJ,J,FY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(GJ,EY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,X=K.length;W<X;W++)K[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((X)=>({...X})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(X,Y){if(X[Y.uuid]===void 0)X[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let Y=X.shapes;if(Array.isArray(Y))for(let U=0,q=Y.length;U<q;U++){let N=Y[U];K(J.shapes,N)}else K(J.shapes,Y)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let Y=0,U=this.material.length;Y<U;Y++)X.push(K(J.materials,this.material[Y]));Z.material=X}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let X=0;X<this.children.length;X++)Z.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let X=0;X<this.animations.length;X++){let Y=this.animations[X];Z.animations.push(K(J.animations,Y))}}if(Q){let X=W(J.geometries),Y=W(J.materials),U=W(J.textures),q=W(J.images),N=W(J.shapes),G=W(J.skeletons),H=W(J.animations),F=W(J.nodes);if(X.length>0)$.geometries=X;if(Y.length>0)$.materials=Y;if(U.length>0)$.textures=U;if(q.length>0)$.images=q;if(N.length>0)$.shapes=N;if(G.length>0)$.skeletons=G;if(H.length>0)$.animations=H;if(F.length>0)$.nodes=F}return $.object=Z,$;function W(X){let Y=[];for(let U in X){let q=X[U];delete q.metadata,Y.push(q)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Q9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$Z}static set DEFAULT_MATRIX_AUTO_UPDATE(J){Q9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$Z=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Q9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ZZ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){Q9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ZZ=J}}J6.DEFAULT_UP=new I(0,1,0);class t0 extends J6{constructor(){super();this.isGroup=!0,this.type="Group"}}var VY={type:"move"};class mJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new t0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new t0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new t0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,X=this._targetRay,Y=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){W=!0;for(let E of J.hand.values()){let L=Q.getJointPose(E,$),V=this._getHandJoint(U,E);if(L!==null)V.matrix.fromArray(L.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.matrixWorldNeedsUpdate=!0,V.jointRadius=L.radius;V.visible=L!==null}let q=U.joints["index-finger-tip"],N=U.joints["thumb-tip"],G=q.position.distanceTo(N.position),H=0.02,F=0.005;if(U.inputState.pinching&&G>H+F)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&G<=H-F)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(VY)}}}if(X!==null)X.visible=Z!==null;if(Y!==null)Y.visible=K!==null;if(U!==null)U.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new t0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var f5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},u6={h:0,s:0,l:0},r9={h:0,s:0,l:0};function KZ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class e0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,D8.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=D8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,D8.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=D8.workingColorSpace){if(J=AK(J,1),Q=Z8(Q,0,1),$=Z8($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=KZ(W,K,J+0.3333333333333333),this.g=KZ(W,K,J),this.b=KZ(W,K,J-0.3333333333333333)}return D8.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)s0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],X=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:s0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else s0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=f5[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else s0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=R9(J.r),this.g=R9(J.g),this.b=R9(J.b),this}copyLinearToSRGB(J){return this.r=m7(J.r),this.g=m7(J.g),this.b=m7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return D8.workingToColorSpace(q6.copy(this),J),Math.round(Z8(q6.r*255,0,255))*65536+Math.round(Z8(q6.g*255,0,255))*256+Math.round(Z8(q6.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=D8.workingColorSpace){D8.workingToColorSpace(q6.copy(this),Q);let{r:$,g:Z,b:K}=q6,W=Math.max($,Z,K),X=Math.min($,Z,K),Y,U,q=(X+W)/2;if(X===W)Y=0,U=0;else{let N=W-X;switch(U=q<=0.5?N/(W+X):N/(2-W-X),W){case $:Y=(Z-K)/N+(Z<K?6:0);break;case Z:Y=(K-$)/N+2;break;case K:Y=($-Z)/N+4;break}Y/=6}return J.h=Y,J.s=U,J.l=q,J}getRGB(J,Q=D8.workingColorSpace){return D8.workingToColorSpace(q6.copy(this),Q),J.r=q6.r,J.g=q6.g,J.b=q6.b,J}getStyle(J="srgb"){D8.workingToColorSpace(q6.copy(this),J);let{r:Q,g:$,b:Z}=q6;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(u6),this.setHSL(u6.h+J,u6.s+Q,u6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(u6),J.getHSL(r9),u6.s===0)u6.h=r9.h;if(r9.s===0)r9.h=u6.h;let $=BJ(u6.h,r9.h,Q),Z=BJ(u6.s,r9.s,Q),K=BJ(u6.l,r9.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var q6=new e0;e0.NAMES=f5;class r7 extends J6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new e8,this.environmentIntensity=1,this.environmentRotation=new e8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var d6=new I,k9=new I,WZ=new I,L9=new I,_7=new I,w7=new I,WX=new I,XZ=new I,UZ=new I,YZ=new I,qZ=new j8,NZ=new j8,HZ=new j8;class J9{constructor(J=new I,Q=new I,$=new I){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),d6.subVectors(J,Q),Z.cross(d6);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){d6.subVectors(Z,Q),k9.subVectors($,Q),WZ.subVectors(J,Q);let W=d6.dot(d6),X=d6.dot(k9),Y=d6.dot(WZ),U=k9.dot(k9),q=k9.dot(WZ),N=W*U-X*X;if(N===0)return K.set(0,0,0),null;let G=1/N,H=(U*Y-X*q)*G,F=(W*q-X*Y)*G;return K.set(1-H-F,F,H)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,L9)===null)return!1;return L9.x>=0&&L9.y>=0&&L9.x+L9.y<=1}static getInterpolation(J,Q,$,Z,K,W,X,Y){if(this.getBarycoord(J,Q,$,Z,L9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(K,L9.x),Y.addScaledVector(W,L9.y),Y.addScaledVector(X,L9.z),Y}static getInterpolatedAttribute(J,Q,$,Z,K,W){return qZ.setScalar(0),NZ.setScalar(0),HZ.setScalar(0),qZ.fromBufferAttribute(J,Q),NZ.fromBufferAttribute(J,$),HZ.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(qZ,K.x),W.addScaledVector(NZ,K.y),W.addScaledVector(HZ,K.z),W}static isFrontFacing(J,Q,$,Z){return d6.subVectors($,Q),k9.subVectors(J,Q),d6.cross(k9).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return d6.subVectors(this.c,this.b),k9.subVectors(this.a,this.b),d6.cross(k9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return J9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return J9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return J9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return J9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return J9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,X;_7.subVectors(Z,$),w7.subVectors(K,$),XZ.subVectors(J,$);let Y=_7.dot(XZ),U=w7.dot(XZ);if(Y<=0&&U<=0)return Q.copy($);UZ.subVectors(J,Z);let q=_7.dot(UZ),N=w7.dot(UZ);if(q>=0&&N<=q)return Q.copy(Z);let G=Y*N-q*U;if(G<=0&&Y>=0&&q<=0&&Y-q>0)return W=Y/(Y-q),Q.copy($).addScaledVector(_7,W);YZ.subVectors(J,K);let H=_7.dot(YZ),F=w7.dot(YZ);if(F>=0&&H<=F)return Q.copy(K);let E=H*U-Y*F;if(E<=0&&U>=0&&F<=0)return X=U/(U-F),Q.copy($).addScaledVector(w7,X);let L=q*F-H*N;if(L<=0&&N-q>=0&&H-F>=0)return WX.subVectors(K,Z),X=(N-q)/(N-q+(H-F)),Q.copy(Z).addScaledVector(WX,X);let V=1/(L+E+G);return W=E*V,X=G*V,Q.copy($).addScaledVector(_7,W).addScaledVector(w7,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class C9{constructor(J=new I(1/0,1/0,1/0),Q=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(l6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(l6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=l6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,X=K.count;W<X;W++){if(J.isMesh===!0)J.getVertexPosition(W,l6);else l6.fromBufferAttribute(K,W);l6.applyMatrix4(J.matrixWorld),this.expandByPoint(l6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();EQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();EQ.copy($.boundingBox)}EQ.applyMatrix4(J.matrixWorld),this.union(EQ)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,l6),l6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(FJ),DQ.subVectors(this.max,FJ),A7.subVectors(J.a,FJ),T7.subVectors(J.b,FJ),S7.subVectors(J.c,FJ),!GZ(kY,A7,T7,S7,DQ))return!1;f9.subVectors(T7,A7),y9.subVectors(S7,T7),t9.subVectors(A7,S7);let Q=[0,-f9.z,f9.y,0,-y9.z,y9.y,0,-t9.z,t9.y,f9.z,0,-f9.x,y9.z,0,-y9.x,t9.z,0,-t9.x,-f9.y,f9.x,0,-y9.y,y9.x,0,-t9.y,t9.x,0];if(!GZ(Q,A7,T7,S7,DQ))return!1;return VQ.crossVectors(f9,y9),Q=[VQ.x,VQ.y,VQ.z],GZ(Q,A7,T7,S7,DQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,l6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(l6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return z9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),z9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),z9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),z9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),z9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),z9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),z9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),z9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(z9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var z9=[new I,new I,new I,new I,new I,new I,new I,new I],l6=new I,EQ=new C9,A7=new I,T7=new I,S7=new I,f9=new I,y9=new I,t9=new I,FJ=new I,DQ=new I,VQ=new I,e9=new I,kY=[1,0,0,0,1,0,0,0,1];function GZ(J,Q,$,Z,K){for(let W=0,X=J.length-3;W<=X;W+=3){e9.fromArray(J,W);let Y=K.x*Math.abs(e9.x)+K.y*Math.abs(e9.y)+K.z*Math.abs(e9.z),U=Q.dot(e9),q=$.dot(e9),N=Z.dot(e9);if(Math.max(-Math.max(U,q,N),Math.min(U,q,N))>Y)return!1}return!0}var m8=new I,kQ=new r,LY=0;class t8 extends K9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LY++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?eQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)kQ.fromBufferAttribute(this,Q),kQ.applyMatrix3(J),this.setXY(Q,kQ.x,kQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)m8.fromBufferAttribute(this,Q),m8.applyMatrix3(J),this.setXYZ(Q,m8.x,m8.y,m8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)m8.fromBufferAttribute(this,Q),m8.applyMatrix4(J),this.setXYZ(Q,m8.x,m8.y,m8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)m8.fromBufferAttribute(this,Q),m8.applyNormalMatrix(J),this.setXYZ(Q,m8.x,m8.y,m8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)m8.fromBufferAttribute(this,Q),m8.transformDirection(J),this.setXYZ(Q,m8.x,m8.y,m8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):TK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):SK(J,this.array)}}class uJ extends t8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class dJ extends t8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class k8 extends t8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var zY=new C9,EJ=new I,FZ=new I;class u9{constructor(J=new I,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else zY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;EJ.subVectors(J,this.center);let Q=EJ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(EJ,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else FZ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(EJ.copy(J.center).add(FZ)),this.expandByPoint(EJ.copy(J.center).sub(FZ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var OY=0,I6=new z8,EZ=new J6,j7=new I,O6=new C9,DJ=new C9,t6=new I,LQ=new I,zQ=new I;class x8 extends K9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OY++}),this.uuid=P9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((d1(J))?dJ:uJ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new J8().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return I6.makeRotationFromQuaternion(J),this.applyMatrix4(I6),this}rotateX(J){return I6.makeRotationX(J),this.applyMatrix4(I6),this}rotateY(J){return I6.makeRotationY(J),this.applyMatrix4(I6),this}rotateZ(J){return I6.makeRotationZ(J),this.applyMatrix4(I6),this}translate(J,Q,$){return I6.makeTranslation(J,Q,$),this.applyMatrix4(I6),this}scale(J,Q,$){return I6.makeScale(J,Q,$),this.applyMatrix4(I6),this}lookAt(J){return EZ.lookAt(J),EZ.updateMatrix(),this.applyMatrix4(EZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(j7).negate(),this.translate(j7.x,j7.y,j7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new k8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)s0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new C9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){c0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(O6.setFromBufferAttribute(K),this.morphTargetsRelative)LQ.addVectors(this.boundingBox.min,O6.min),zQ.addVectors(this.boundingBox.max,O6.max),this.boundingBox.expandByPoint(LQ),this.boundingBox.expandByPoint(zQ);else this.boundingBox.expandByPoint(O6.min),this.boundingBox.expandByPoint(O6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))c0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new u9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){c0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(J){let $=this.boundingSphere.center;if(O6.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K];if(DJ.setFromBufferAttribute(X),this.morphTargetsRelative)LQ.addVectors(O6.min,DJ.min),zQ.addVectors(O6.max,DJ.max),O6.expandByPoint(LQ),O6.expandByPoint(zQ);else O6.expandByPoint(DJ.min),O6.expandByPoint(DJ.max)}O6.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)t6.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(t6));if(Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K],Y=this.morphTargetsRelative;for(let U=0,q=X.count;U<q;U++){if(t6.fromBufferAttribute(X,U),Y)j7.fromBufferAttribute(J,U),t6.add(j7);Z=Math.max(Z,$.distanceToSquared(t6))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))c0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){c0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new t8(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let X=[],Y=[],U=new Uint8Array($.count);for(let R=0;R<$.count;R++)X[R]=new I,Y[R]=new I;let q=new I,N=new I,G=new I,H=new r,F=new r,E=new r,L=new I,V=new I;function D(R,S,g){U[R]=U[S]=U[g]=1,q.fromBufferAttribute($,R),N.fromBufferAttribute($,S),G.fromBufferAttribute($,g),H.fromBufferAttribute(K,R),F.fromBufferAttribute(K,S),E.fromBufferAttribute(K,g),N.sub(q),G.sub(q),F.sub(H),E.sub(H);let P=1/(F.x*E.y-E.x*F.y);if(!isFinite(P))return;L.copy(N).multiplyScalar(E.y).addScaledVector(G,-F.y).multiplyScalar(P),V.copy(G).multiplyScalar(F.x).addScaledVector(N,-E.x).multiplyScalar(P),X[R].add(L),X[S].add(L),X[g].add(L),Y[R].add(V),Y[S].add(V),Y[g].add(V)}let M=this.groups;if(M.length===0)M=[{start:0,count:J.count}];for(let R=0,S=M.length;R<S;++R){let g=M[R],P=g.start,y=g.count;for(let j=P,f=Math.min(J.count,P+y);j<f;j+=3)D(J.getX(j+0),J.getX(j+1),J.getX(j+2))}let B=new I,C=new I,w=new I,A=new I;function k(R){w.fromBufferAttribute(Z,R),A.copy(w);let S=X[R];if(B.copy(S),B.sub(w.multiplyScalar(w.dot(S))).normalize(),B.lengthSq()===0){if(Math.abs(A.x)<0.9)B.set(1,0,0);else B.set(0,1,0);B.crossVectors(A,B).normalize()}C.crossVectors(A,S);let P=C.dot(Y[R])<0?-1:1;W.setXYZW(R,B.x,B.y,B.z,P)}for(let R=0,S=$.count;R<S;++R)if(U[R])k(R);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new t8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let G=0,H=$.count;G<H;G++)$.setXYZ(G,0,0,0);let Z=new I,K=new I,W=new I,X=new I,Y=new I,U=new I,q=new I,N=new I;if(J)for(let G=0,H=J.count;G<H;G+=3){let F=J.getX(G+0),E=J.getX(G+1),L=J.getX(G+2);Z.fromBufferAttribute(Q,F),K.fromBufferAttribute(Q,E),W.fromBufferAttribute(Q,L),q.subVectors(W,K),N.subVectors(Z,K),q.cross(N),X.fromBufferAttribute($,F),Y.fromBufferAttribute($,E),U.fromBufferAttribute($,L),X.add(q),Y.add(q),U.add(q),$.setXYZ(F,X.x,X.y,X.z),$.setXYZ(E,Y.x,Y.y,Y.z),$.setXYZ(L,U.x,U.y,U.z)}else for(let G=0,H=Q.count;G<H;G+=3)Z.fromBufferAttribute(Q,G+0),K.fromBufferAttribute(Q,G+1),W.fromBufferAttribute(Q,G+2),q.subVectors(W,K),N.subVectors(Z,K),q.cross(N),$.setXYZ(G+0,q.x,q.y,q.z),$.setXYZ(G+1,q.x,q.y,q.z),$.setXYZ(G+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)t6.fromBufferAttribute(J,Q),t6.normalize(),J.setXYZ(Q,t6.x,t6.y,t6.z)}toNonIndexed(){function J(X,Y){let{array:U,itemSize:q,normalized:N}=X,G=new U.constructor(Y.length*q),H=0,F=0;for(let E=0,L=Y.length;E<L;E++){if(X.isInterleavedBufferAttribute)H=Y[E]*X.data.stride+X.offset;else H=Y[E]*q;for(let V=0;V<q;V++)G[F++]=U[H++]}return new t8(G,q,N)}if(this.index===null)return s0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new x8,$=this.index.array,Z=this.attributes;for(let X in Z){let Y=Z[X],U=J(Y,$);Q.setAttribute(X,U)}let K=this.morphAttributes;for(let X in K){let Y=[],U=K[X];for(let q=0,N=U.length;q<N;q++){let G=U[q],H=J(G,$);Y.push(H)}Q.morphAttributes[X]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let X=0,Y=W.length;X<Y;X++){let U=W[X];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let U in Y)if(Y[U]!==void 0)J[U]=Y[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let U=$[Y];J.data.attributes[Y]=U.toJSON(J.data)}let Z={},K=!1;for(let Y in this.morphAttributes){let U=this.morphAttributes[Y],q=[];for(let N=0,G=U.length;N<G;N++){let H=U[N];q.push(H.toJSON(J.data))}if(q.length>0)Z[Y]=q,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let U in Z){let q=Z[U];this.setAttribute(U,q.clone(Q))}let K=J.morphAttributes;for(let U in K){let q=[],N=K[U];for(let G=0,H=N.length;G<H;G++)q.push(N[G].clone(Q));this.morphAttributes[U]=q}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let U=0,q=W.length;U<q;U++){let N=W[U];this.addGroup(N.start,N.count,N.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Q${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=P9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,K=this.stride;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=XX(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=XX(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function XX(J){if(J.buffer._uuid===void 0)J.buffer._uuid=P9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var F6=new I;class l7{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?eQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)F6.fromBufferAttribute(this,Q),F6.applyMatrix4(J),this.setXYZ(Q,F6.x,F6.y,F6.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)F6.fromBufferAttribute(this,Q),F6.applyNormalMatrix(J),this.setXYZ(Q,F6.x,F6.y,F6.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)F6.fromBufferAttribute(this,Q),F6.transformDirection(J),this.setXYZ(Q,F6.x,F6.y,F6.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=K,this}clone(J){if(J===void 0){_J("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return new t8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new l7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){_J("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):TK(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):SK(J,this.data.array)}}var DZ=new I,RY=new I,MY=new J8;class _6{constructor(J=new I(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=DZ.subVectors($,Q).cross(RY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(DZ),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||MY.getNormalMatrix(J),Z=this.coplanarPoint(DZ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var BY=0;class W9 extends K9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:BY++}),this.uuid=P9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new e0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){s0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){s0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let X in K){let Y=K[X];delete Y.metadata,W.push(Y)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new e0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new _6().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new r().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new r().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class lJ extends W9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new e0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var v7,VJ=new I,f7=new I,y7=new I,h7=new r,kJ=new r,y5=new z8,OQ=new I,LJ=new I,RQ=new I,UX=new r,VZ=new r,YX=new r;class $$ extends J6{constructor(J=new lJ){super();if(this.isSprite=!0,this.type="Sprite",v7===void 0){v7=new x8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new Q$(Q,5);v7.setIndex([0,1,2,0,2,3]),v7.setAttribute("position",new l7($,3,0,!1)),v7.setAttribute("uv",new l7($,2,3,!1))}this.geometry=v7,this.material=J,this.center=new r(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)c0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(f7.setFromMatrixScale(this.matrixWorld),y5.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),y7.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)f7.multiplyScalar(-y7.z);let $=this.material.rotation,Z,K;if($!==0)K=Math.cos($),Z=Math.sin($);let W=this.center;MQ(OQ.set(-0.5,-0.5,0),y7,W,f7,Z,K),MQ(LJ.set(0.5,-0.5,0),y7,W,f7,Z,K),MQ(RQ.set(0.5,0.5,0),y7,W,f7,Z,K),UX.set(0,0),VZ.set(1,0),YX.set(1,1);let X=J.ray.intersectTriangle(OQ,LJ,RQ,!1,VJ);if(X===null){if(MQ(LJ.set(-0.5,0.5,0),y7,W,f7,Z,K),VZ.set(0,1),X=J.ray.intersectTriangle(OQ,RQ,LJ,!1,VJ),X===null)return}let Y=J.ray.origin.distanceTo(VJ);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:VJ.clone(),uv:J9.getInterpolation(VJ,OQ,LJ,RQ,UX,VZ,YX,new r),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function MQ(J,Q,$,Z,K,W){if(h7.subVectors(J,$).addScalar(0.5).multiply(Z),K!==void 0)kJ.x=W*h7.x-K*h7.y,kJ.y=K*h7.x+W*h7.y;else kJ.copy(h7);J.copy(Q),J.x+=kJ.x,J.y+=kJ.y,J.applyMatrix4(y5)}var O9=new I,kZ=new I,BQ=new I,PQ=new I;class G7{constructor(J=new I,Q=new I(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,O9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=O9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return O9.copy(this.origin).addScaledVector(this.direction,Q),O9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){kZ.copy(J).add(Q).multiplyScalar(0.5),BQ.copy(Q).sub(J).normalize(),PQ.copy(this.origin).sub(kZ);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(BQ),X=PQ.dot(this.direction),Y=-PQ.dot(BQ),U=PQ.lengthSq(),q=Math.abs(1-W*W),N,G,H,F;if(q>0)if(N=W*Y-X,G=W*X-Y,F=K*q,N>=0)if(G>=-F)if(G<=F){let E=1/q;N*=E,G*=E,H=N*(N+W*G+2*X)+G*(W*N+G+2*Y)+U}else G=K,N=Math.max(0,-(W*G+X)),H=-N*N+G*(G+2*Y)+U;else G=-K,N=Math.max(0,-(W*G+X)),H=-N*N+G*(G+2*Y)+U;else if(G<=-F)N=Math.max(0,-(-W*K+X)),G=N>0?-K:Math.min(Math.max(-K,-Y),K),H=-N*N+G*(G+2*Y)+U;else if(G<=F)N=0,G=Math.min(Math.max(-K,-Y),K),H=G*(G+2*Y)+U;else N=Math.max(0,-(W*K+X)),G=N>0?K:Math.min(Math.max(-K,-Y),K),H=-N*N+G*(G+2*Y)+U;else G=W>0?-K:K,N=Math.max(0,-(W*G+X)),H=-N*N+G*(G+2*Y)+U;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(kZ).addScaledVector(BQ,G);return H}intersectSphere(J,Q){if(J.radius<0)return null;O9.subVectors(J.center,this.origin);let $=O9.dot(this.direction),Z=O9.dot(O9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),X=$-W,Y=$+W;if(Y<0)return null;if(X<0)return this.at(Y,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,X,Y,U=1/this.direction.x,q=1/this.direction.y,N=1/this.direction.z,G=this.origin;if(U>=0)$=(J.min.x-G.x)*U,Z=(J.max.x-G.x)*U;else $=(J.max.x-G.x)*U,Z=(J.min.x-G.x)*U;if(q>=0)K=(J.min.y-G.y)*q,W=(J.max.y-G.y)*q;else K=(J.max.y-G.y)*q,W=(J.min.y-G.y)*q;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(N>=0)X=(J.min.z-G.z)*N,Y=(J.max.z-G.z)*N;else X=(J.max.z-G.z)*N,Y=(J.min.z-G.z)*N;if($>Y||X>Z)return null;if(X>$||$!==$)$=X;if(Y<Z||Z!==Z)Z=Y;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,O9)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,X=this.direction,Y=X.x,U=X.y,q=X.z,N=J.x-W.x,G=J.y-W.y,H=J.z-W.z,F=Q.x-W.x,E=Q.y-W.y,L=Q.z-W.z,V=$.x-W.x,D=$.y-W.y,M=$.z-W.z,B=Math.abs(Y),C=Math.abs(U),w=Math.abs(q),A,k,R,S,g,P,y,j,f,p,u,h;if(B>=C&&B>=w)if(R=Y,P=N,f=F,h=V,Y>=0)A=U,k=q,S=G,g=H,y=E,j=L,p=D,u=M;else A=q,k=U,S=H,g=G,y=L,j=E,p=M,u=D;else if(C>=w)if(R=U,P=G,f=E,h=D,U>=0)A=q,k=Y,S=H,g=N,y=L,j=F,p=M,u=V;else A=Y,k=q,S=N,g=H,y=F,j=L,p=V,u=M;else if(R=q,P=H,f=L,h=M,q>=0)A=Y,k=U,S=N,g=G,y=F,j=E,p=V,u=D;else A=U,k=Y,S=G,g=N,y=E,j=F,p=D,u=V;if(R===0)return null;let i=A/R,m=k/R,n=1/R,N0=S-i*P,q0=g-m*P,s=y-i*f,Q0=j-m*f,C0=p-i*h,v0=u-m*h,p0=C0*Q0-v0*s,w0=N0*v0-q0*C0,L8=s*q0-Q0*N0;if(Z){if(p0<0||w0<0||L8<0)return null}else if((p0<0||w0<0||L8<0)&&(p0>0||w0>0||L8>0))return null;let W8=p0+w0+L8;if(W8===0)return null;let n0=n*(p0*P+w0*f+L8*h);if(W8>0?n0<0:n0>0)return null;return this.at(n0/W8,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Z6 extends W9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new e0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new e8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var qX=new z8,J7=new G7,CQ=new u9,NX=new I,IQ=new I,_Q=new I,wQ=new I,HX=new I,GX=new I,FX=new I,AQ=new r,TQ=new r,SQ=new r,LZ=new j8,jQ=new j8,EX=new I,vQ=new I;class $0 extends J6{constructor(J=new x8,Q=new Z6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],W=Z.morphAttributes[J],X=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let Y=this.morphTargetInfluences;if(W&&Y){jQ.setScalar(0);for(let U=0,q=W.length;U<q;U++){let N=Y[U];if(N===0)continue;if(LZ.fromBufferAttribute(W[U],Q),X)jQ.addScaledVector(LZ,N);else jQ.addScaledVector(LZ.sub($),N)}$.add(jQ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(CQ.copy($.boundingSphere),CQ.applyMatrix4(K),J7.copy(J.ray).recast(J.near),CQ.containsPoint(J7.origin)===!1){if(J7.intersectSphere(CQ,NX)===null)return;if(J7.origin.distanceToSquared(NX)>(J.far-J.near)**2)return}if(qX.copy(K).invert(),J7.copy(J.ray).applyMatrix4(qX),$.boundingBox!==null){if(J7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,J7)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,X=K.index,Y=K.attributes.position,U=K.attributes.uv,q=K.attributes.uv1,N=K.attributes.normal,G=K.groups,H=K.drawRange;if(X!==null)if(Array.isArray(W))for(let F=0,E=G.length;F<E;F++){let L=G[F],V=W[L.materialIndex],D=Math.max(L.start,H.start),M=Math.min(X.count,Math.min(L.start+L.count,H.start+H.count));for(let B=D,C=M;B<C;B+=3){let w=X.getX(B),A=X.getX(B+1),k=X.getX(B+2);if(Z=fQ(this,V,J,$,U,q,N,w,A,k),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=L.materialIndex,Q.push(Z)}}else{let F=Math.max(0,H.start),E=Math.min(X.count,H.start+H.count);for(let L=F,V=E;L<V;L+=3){let D=X.getX(L),M=X.getX(L+1),B=X.getX(L+2);if(Z=fQ(this,W,J,$,U,q,N,D,M,B),Z)Z.faceIndex=Math.floor(L/3),Q.push(Z)}}else if(Y!==void 0)if(Array.isArray(W))for(let F=0,E=G.length;F<E;F++){let L=G[F],V=W[L.materialIndex],D=Math.max(L.start,H.start),M=Math.min(Y.count,Math.min(L.start+L.count,H.start+H.count));for(let B=D,C=M;B<C;B+=3){let w=B,A=B+1,k=B+2;if(Z=fQ(this,V,J,$,U,q,N,w,A,k),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=L.materialIndex,Q.push(Z)}}else{let F=Math.max(0,H.start),E=Math.min(Y.count,H.start+H.count);for(let L=F,V=E;L<V;L+=3){let D=L,M=L+1,B=L+2;if(Z=fQ(this,W,J,$,U,q,N,D,M,B),Z)Z.faceIndex=Math.floor(L/3),Q.push(Z)}}}}function PY(J,Q,$,Z,K,W,X,Y){let U;if(Q.side===1)U=Z.intersectTriangle(X,W,K,!0,Y);else U=Z.intersectTriangle(K,W,X,Q.side===0,Y);if(U===null)return null;vQ.copy(Y),vQ.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(vQ);if(q<$.near||q>$.far)return null;return{distance:q,point:vQ.clone(),object:J}}function fQ(J,Q,$,Z,K,W,X,Y,U,q){J.getVertexAttribute("position",Y,IQ),J.getVertexAttribute("position",U,_Q),J.getVertexAttribute("position",q,wQ);let N=PY(J,Q,$,Z,IQ,_Q,wQ,EX);if(N){let G=new I;if(J9.getBarycoord(EX,IQ,_Q,wQ,G),K)J.getVertexAttribute("uv",Y,AQ),J.getVertexAttribute("uv",U,TQ),J.getVertexAttribute("uv",q,SQ),N.uv=new r().addScaledVector(AQ,G.x).addScaledVector(TQ,G.y).addScaledVector(SQ,G.z);if(W)J.getVertexAttribute("uv1",Y,AQ),J.getVertexAttribute("uv1",U,TQ),J.getVertexAttribute("uv1",q,SQ),N.uv1=new r().addScaledVector(AQ,G.x).addScaledVector(TQ,G.y).addScaledVector(SQ,G.z);if(X){if(J.getVertexAttribute("normal",Y,HX),J.getVertexAttribute("normal",U,GX),J.getVertexAttribute("normal",q,FX),N.normal=new I().addScaledVector(HX,G.x).addScaledVector(GX,G.y).addScaledVector(FX,G.z),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let H={a:Y,b:U,c:q,normal:new I,materialIndex:0};J9.getNormal(IQ,_Q,wQ,H.normal),N.face=H,N.barycoord=G}return N}class Z$ extends $6{constructor(J=null,Q=1,$=1,Z,K,W,X,Y,U=1003,q=1003,N,G){super(null,W,X,Y,U,q,Z,K,N,G);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wJ extends t8{constructor(J,Q,$,Z=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var b7=new z8,DX=new z8,yQ=[],VX=new C9,CY=new z8,zJ=new $0,OJ=new u9;class K$ extends $0{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new wJ(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<$;Z++)this.setMatrixAt(Z,CY)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new C9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,b7),VX.copy(J.boundingBox).applyMatrix4(b7),this.boundingBox.union(VX)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new u9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,b7),OJ.copy(J.boundingSphere).applyMatrix4(b7),this.boundingSphere.union(OJ)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,K=$.length+1,W=J*K+1;for(let X=0;X<$.length;X++)$[X]=Z[W+X]}raycast(J,Q){let $=this.matrixWorld,Z=this.count;if(zJ.geometry=this.geometry,zJ.material=this.material,zJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(OJ.copy(this.boundingSphere),OJ.applyMatrix4($),J.ray.intersectsSphere(OJ)===!1)return;for(let K=0;K<Z;K++){this.getMatrixAt(K,b7),DX.multiplyMatrices($,b7),zJ.matrixWorld=DX,zJ.raycast(J,yQ);for(let W=0,X=yQ.length;W<X;W++){let Y=yQ[W];Y.instanceId=K,Y.object=this,Q.push(Y)}yQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new wJ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=$.length+1;if(this.morphTexture===null)this.morphTexture=new Z$(new Float32Array(Z*this.count),Z,this.count,1028,1015);let K=this.morphTexture.source.data.data,W=0;for(let U=0;U<$.length;U++)W+=$[U];let X=this.geometry.morphTargetsRelative?1:1-W,Y=Z*J;return K[Y]=X,K.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Q7=new u9,IY=new r(0.5,0.5),hQ=new I;class Z7{constructor(J=new _6,Q=new _6,$=new _6,Z=new _6,K=new _6,W=new _6){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(Z),X[4].copy(K),X[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],X=K[1],Y=K[2],U=K[3],q=K[4],N=K[5],G=K[6],H=K[7],F=K[8],E=K[9],L=K[10],V=K[11],D=K[12],M=K[13],B=K[14],C=K[15];if(Z[0].setComponents(U-W,H-q,V-F,C-D).normalize(),Z[1].setComponents(U+W,H+q,V+F,C+D).normalize(),Z[2].setComponents(U+X,H+N,V+E,C+M).normalize(),Z[3].setComponents(U-X,H-N,V-E,C-M).normalize(),$)Z[4].setComponents(Y,G,L,B).normalize(),Z[5].setComponents(U-Y,H-G,V-L,C-B).normalize();else if(Z[4].setComponents(U-Y,H-G,V-L,C-B).normalize(),Q===2000)Z[5].setComponents(U+Y,H+G,V+L,C+B).normalize();else if(Q===2001)Z[5].setComponents(Y,G,L,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();Q7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();Q7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(Q7)}intersectsSprite(J){Q7.center.set(0,0,0);let Q=IY.distanceTo(J.center);return Q7.radius=0.7071067811865476+Q,Q7.applyMatrix4(J.matrixWorld),this.intersectsSphere(Q7)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(hQ.x=Z.normal.x>0?J.max.x:J.min.x,hQ.y=Z.normal.y>0?J.max.y:J.min.y,hQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(hQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var kX=new z8;class W${constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(kX.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new Z7;$[Z].setFromProjectionMatrix(kX,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new Z7;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new W$().copy(this)}}class cJ extends W9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new e0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var LX=new z8,BZ=new G7,bQ=new u9,xQ=new I;class X$ extends J6{constructor(J=new x8,Q=new cJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,K=J.params.Points.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(bQ.copy($.boundingSphere),bQ.applyMatrix4(Z),bQ.radius+=K,J.ray.intersectsSphere(bQ)===!1)return;LX.copy(Z).invert(),BZ.copy(J.ray).applyMatrix4(LX);let X=K/Z.getMaxScaleOnAxis(),Y=X*X,U=$.index,N=$.attributes.position;if(U!==null){let G=Math.max(0,W.start),H=Math.min(U.count,W.start+W.count);for(let F=G,E=H;F<E;F++){let L=U.getX(F);xQ.fromBufferAttribute(N,L),zX(xQ,L,Y,Z,J,Q,this)}}else{let G=Math.max(0,W.start),H=Math.min(N.count,W.start+W.count);for(let F=G,E=H;F<E;F++)xQ.fromBufferAttribute(N,F),zX(xQ,F,Y,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}}function zX(J,Q,$,Z,K,W,X){let Y=BZ.distanceSqToPoint(J);if(Y<$){let U=new I;BZ.closestPointToPoint(J,U),U.applyMatrix4(Z);let q=K.ray.origin.distanceTo(U);if(q<K.near||q>K.far)return;W.push({distance:q,distanceToRay:Math.sqrt(Y),point:U,index:Q,face:null,faceIndex:null,barycoord:null,object:X})}}class U$ extends $6{constructor(J=[],Q=301,$,Z,K,W,X,Y,U,q){super(J,Q,$,Z,K,W,X,Y,U,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class d9 extends $6{constructor(J,Q,$,Z,K,W,X,Y,U){super(J,Q,$,Z,K,W,X,Y,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class l9 extends $6{constructor(J,Q,$=1014,Z,K,W,X=1003,Y=1003,U,q=1026,N=1){if(q!==1026&&q!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let G={width:J,height:Q,depth:N};super(G,Z,K,W,X,Y,q,$,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new gJ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class Y$ extends l9{constructor(J,Q=1014,$=301,Z,K,W=1003,X=1003,Y,U=1026){let q={width:J,height:J,depth:1},N=[q,q,q,q,q,q];super(J,J,Q,$,Z,K,W,X,Y,U);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class q$ extends $6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class R8 extends x8{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let X=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let Y=[],U=[],q=[],N=[],G=0,H=0;F("z","y","x",-1,-1,$,Q,J,W,K,0),F("z","y","x",1,-1,$,Q,-J,W,K,1),F("x","z","y",1,1,J,$,Q,Z,W,2),F("x","z","y",1,-1,J,$,-Q,Z,W,3),F("x","y","z",1,-1,J,Q,$,Z,K,4),F("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(Y),this.setAttribute("position",new k8(U,3)),this.setAttribute("normal",new k8(q,3)),this.setAttribute("uv",new k8(N,2));function F(E,L,V,D,M,B,C,w,A,k,R){let S=B/A,g=C/k,P=B/2,y=C/2,j=w/2,f=A+1,p=k+1,u=0,h=0,i=new I;for(let m=0;m<p;m++){let n=m*g-y;for(let N0=0;N0<f;N0++){let q0=N0*S-P;i[E]=q0*D,i[L]=n*M,i[V]=j,U.push(i.x,i.y,i.z),i[E]=0,i[L]=0,i[V]=w>0?1:-1,q.push(i.x,i.y,i.z),N.push(N0/A),N.push(1-m/k),u+=1}}for(let m=0;m<k;m++)for(let n=0;n<A;n++){let N0=G+n+f*m,q0=G+n+f*(m+1),s=G+(n+1)+f*(m+1),Q0=G+(n+1)+f*m;Y.push(N0,q0,Q0),Y.push(q0,s,Q0),h+=6}X.addGroup(H,h,R),H+=h,G+=u}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class nJ extends x8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],W=[],X=[],Y=[],U=new I,q=new r;W.push(0,0,0),X.push(0,0,1),Y.push(0.5,0.5);for(let N=0,G=3;N<=Q;N++,G+=3){let H=$+N/Q*Z;U.x=J*Math.cos(H),U.y=J*Math.sin(H),W.push(U.x,U.y,U.z),X.push(0,0,1),q.x=(W[G]/J+1)/2,q.y=(W[G+1]/J+1)/2,Y.push(q.x,q.y)}for(let N=1;N<=Q;N++)K.push(N,N+1,0);this.setIndex(K),this.setAttribute("position",new k8(W,3)),this.setAttribute("normal",new k8(X,3)),this.setAttribute("uv",new k8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new nJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class u8 extends x8{constructor(J=1,Q=1,$=1,Z=32,K=1,W=!1,X=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:W,thetaStart:X,thetaLength:Y};let U=this;Z=Math.floor(Z),K=Math.floor(K);let q=[],N=[],G=[],H=[],F=0,E=[],L=$/2,V=0;if(D(),W===!1){if(J>0)M(!0);if(Q>0)M(!1)}this.setIndex(q),this.setAttribute("position",new k8(N,3)),this.setAttribute("normal",new k8(G,3)),this.setAttribute("uv",new k8(H,2));function D(){let B=new I,C=new I,w=0,A=(Q-J)/$;for(let k=0;k<=K;k++){let R=[],S=k/K,g=S*(Q-J)+J;for(let P=0;P<=Z;P++){let y=P/Z,j=y*Y+X,f=Math.sin(j),p=Math.cos(j);C.x=g*f,C.y=-S*$+L,C.z=g*p,N.push(C.x,C.y,C.z),B.set(f,A,p).normalize(),G.push(B.x,B.y,B.z),H.push(y,1-S),R.push(F++)}E.push(R)}for(let k=0;k<Z;k++)for(let R=0;R<K;R++){let S=E[R][k],g=E[R+1][k],P=E[R+1][k+1],y=E[R][k+1];if(J>0||R!==0)q.push(S,g,y),w+=3;if(Q>0||R!==K-1)q.push(g,P,y),w+=3}U.addGroup(V,w,0),V+=w}function M(B){let C=F,w=new r,A=new I,k=0,R=B===!0?J:Q,S=B===!0?1:-1;for(let P=1;P<=Z;P++)N.push(0,L*S,0),G.push(0,S,0),H.push(0.5,0.5),F++;let g=F;for(let P=0;P<=Z;P++){let j=P/Z*Y+X,f=Math.cos(j),p=Math.sin(j);A.x=R*p,A.y=L*S,A.z=R*f,N.push(A.x,A.y,A.z),G.push(0,S,0),w.x=f*0.5+0.5,w.y=p*0.5*S+0.5,H.push(w.x,w.y),F++}for(let P=0;P<Z;P++){let y=C+P,j=g+P;if(B===!0)q.push(j,j+1,y);else q.push(j+1,j,y);k+=3}U.addGroup(V,k,B===!0?1:2),V+=k}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class D6 extends u8{constructor(J=1,Q=1,$=32,Z=1,K=!1,W=0,X=Math.PI*2){super(0,J,Q,$,Z,K,W,X);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:W,thetaLength:X}}static fromJSON(J){return new D6(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class sJ extends x8{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],W=[];if(X(Z),U($),q(),this.setAttribute("position",new k8(K,3)),this.setAttribute("normal",new k8(K.slice(),3)),this.setAttribute("uv",new k8(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function X(D){let M=new I,B=new I,C=new I;for(let w=0;w<Q.length;w+=3)H(Q[w+0],M),H(Q[w+1],B),H(Q[w+2],C),Y(M,B,C,D)}function Y(D,M,B,C){let w=C+1,A=[];for(let k=0;k<=w;k++){A[k]=[];let R=D.clone().lerp(B,k/w),S=M.clone().lerp(B,k/w),g=w-k;for(let P=0;P<=g;P++)if(P===0&&k===w)A[k][P]=R;else A[k][P]=R.clone().lerp(S,P/g)}for(let k=0;k<w;k++)for(let R=0;R<2*(w-k)-1;R++){let S=Math.floor(R/2);if(R%2===0)G(A[k][S+1]),G(A[k+1][S]),G(A[k][S]);else G(A[k][S+1]),G(A[k+1][S+1]),G(A[k+1][S])}}function U(D){let M=new I;for(let B=0;B<K.length;B+=3)M.x=K[B+0],M.y=K[B+1],M.z=K[B+2],M.normalize().multiplyScalar(D),K[B+0]=M.x,K[B+1]=M.y,K[B+2]=M.z}function q(){let D=new I;for(let M=0;M<K.length;M+=3){D.x=K[M+0],D.y=K[M+1],D.z=K[M+2];let B=L(D)/2/Math.PI+0.5,C=V(D)/Math.PI+0.5;W.push(B,1-C)}F(),N()}function N(){for(let D=0;D<W.length;D+=6){let M=W[D+0],B=W[D+2],C=W[D+4],w=Math.max(M,B,C),A=Math.min(M,B,C);if(w>0.9&&A<0.1){if(M<0.2)W[D+0]+=1;if(B<0.2)W[D+2]+=1;if(C<0.2)W[D+4]+=1}}}function G(D){K.push(D.x,D.y,D.z)}function H(D,M){let B=D*3;M.x=J[B+0],M.y=J[B+1],M.z=J[B+2]}function F(){let D=new I,M=new I,B=new I,C=new I,w=new r,A=new r,k=new r;for(let R=0,S=0;R<K.length;R+=9,S+=6){D.set(K[R+0],K[R+1],K[R+2]),M.set(K[R+3],K[R+4],K[R+5]),B.set(K[R+6],K[R+7],K[R+8]),w.set(W[S+0],W[S+1]),A.set(W[S+2],W[S+3]),k.set(W[S+4],W[S+5]),C.copy(D).add(M).add(B).divideScalar(3);let g=L(C);E(w,S+0,D,g),E(A,S+2,M,g),E(k,S+4,B,g)}}function E(D,M,B,C){if(C<0&&D.x===1)W[M]=D.x-1;if(B.x===0&&B.z===0)W[M]=C/2/Math.PI+0.5}function L(D){return Math.atan2(D.z,-D.x)}function V(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new sJ(J.vertices,J.indices,J.radius,J.detail)}}class v6{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){s0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let W=1;W<=J;W++)$=this.getPoint(W/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,K=$.length,W;if(Q)W=Q;else W=J*$[K-1];let X=0,Y=K-1,U;while(X<=Y)if(Z=Math.floor(X+(Y-X)/2),U=$[Z]-W,U<0)X=Z+1;else if(U>0)Y=Z-1;else{Y=Z;break}if(Z=Y,$[Z]===W)return Z/(K-1);let q=$[Z],G=$[Z+1]-q,H=(W-q)/G;return(Z+H)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let W=this.getPoint(Z),X=this.getPoint(K),Y=Q||(W.isVector2?new r:new I);return Y.copy(X).sub(W).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new I,Z=[],K=[],W=[],X=new I,Y=new z8;for(let H=0;H<=J;H++){let F=H/J;Z[H]=this.getTangentAt(F,new I)}K[0]=new I,W[0]=new I;let U=Number.MAX_VALUE,q=Math.abs(Z[0].x),N=Math.abs(Z[0].y),G=Math.abs(Z[0].z);if(q<=U)U=q,$.set(1,0,0);if(N<=U)U=N,$.set(0,1,0);if(G<=U)$.set(0,0,1);X.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],X),W[0].crossVectors(Z[0],K[0]);for(let H=1;H<=J;H++){if(K[H]=K[H-1].clone(),W[H]=W[H-1].clone(),X.crossVectors(Z[H-1],Z[H]),X.length()>Number.EPSILON){X.normalize();let F=Math.acos(Z8(Z[H-1].dot(Z[H]),-1,1));K[H].applyMatrix4(Y.makeRotationAxis(X,F))}W[H].crossVectors(Z[H],K[H])}if(Q===!0){let H=Math.acos(Z8(K[0].dot(K[J]),-1,1));if(H/=J,Z[0].dot(X.crossVectors(K[0],K[J]))>0)H=-H;for(let F=1;F<=J;F++)K[F].applyMatrix4(Y.makeRotationAxis(Z[F],H*F)),W[F].crossVectors(Z[F],K[F])}return{tangents:Z,normals:K,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class iJ extends v6{constructor(J=0,Q=0,$=1,Z=1,K=0,W=Math.PI*2,X=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=W,this.aClockwise=X,this.aRotation=Y}getPoint(J,Q=new r){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,W=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(W)K=0;else K=Z;if(this.aClockwise===!0&&!W)if(K===Z)K=-Z;else K=K-Z;let X=this.aStartAngle+J*K,Y=this.aX+this.xRadius*Math.cos(X),U=this.aY+this.yRadius*Math.sin(X);if(this.aRotation!==0){let q=Math.cos(this.aRotation),N=Math.sin(this.aRotation),G=Y-this.aX,H=U-this.aY;Y=G*q-H*N+this.aX,U=G*N+H*q+this.aY}return $.set(Y,U)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class yK extends iJ{constructor(J,Q,$,Z,K,W){super(J,Q,$,$,Z,K,W);this.isArcCurve=!0,this.type="ArcCurve"}}function hK(){let J=0,Q=0,$=0,Z=0;function K(W,X,Y,U){J=W,Q=Y,$=-3*W+3*X-2*Y-U,Z=2*W-2*X+Y+U}return{initCatmullRom:function(W,X,Y,U,q){K(X,Y,q*(Y-W),q*(U-X))},initNonuniformCatmullRom:function(W,X,Y,U,q,N,G){let H=(X-W)/q-(Y-W)/(q+N)+(Y-X)/N,F=(Y-X)/N-(U-X)/(N+G)+(U-Y)/G;H*=N,F*=N,K(X,Y,H,F)},calc:function(W){let X=W*W,Y=X*W;return J+Q*W+$*X+Z*Y}}}var OX=new I,RX=new I,zZ=new hK,OZ=new hK,RZ=new hK;class bK extends v6{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new I){let $=Q,Z=this.points,K=Z.length,W=(K-(this.closed?0:1))*J,X=Math.floor(W),Y=W-X;if(this.closed)X+=X>0?0:(Math.floor(Math.abs(X)/K)+1)*K;else if(Y===0&&X===K-1)X=K-2,Y=1;let U,q;if(this.closed||X>0)U=Z[(X-1)%K];else RX.subVectors(Z[0],Z[1]).add(Z[0]),U=RX;let N=Z[X%K],G=Z[(X+1)%K];if(this.closed||X+2<K)q=Z[(X+2)%K];else OX.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),q=OX;if(this.curveType==="centripetal"||this.curveType==="chordal"){let H=this.curveType==="chordal"?0.5:0.25,F=Math.pow(U.distanceToSquared(N),H),E=Math.pow(N.distanceToSquared(G),H),L=Math.pow(G.distanceToSquared(q),H);if(E<0.0001)E=1;if(F<0.0001)F=E;if(L<0.0001)L=E;zZ.initNonuniformCatmullRom(U.x,N.x,G.x,q.x,F,E,L),OZ.initNonuniformCatmullRom(U.y,N.y,G.y,q.y,F,E,L),RZ.initNonuniformCatmullRom(U.z,N.z,G.z,q.z,F,E,L)}else if(this.curveType==="catmullrom")zZ.initCatmullRom(U.x,N.x,G.x,q.x,this.tension),OZ.initCatmullRom(U.y,N.y,G.y,q.y,this.tension),RZ.initCatmullRom(U.z,N.z,G.z,q.z,this.tension);return $.set(zZ.calc(Y),OZ.calc(Y),RZ.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new I().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function MX(J,Q,$,Z,K){let W=(Z-Q)*0.5,X=(K-$)*0.5,Y=J*J,U=J*Y;return(2*$-2*Z+W+X)*U+(-3*$+3*Z-2*W-X)*Y+W*J+$}function _Y(J,Q){let $=1-J;return $*$*Q}function wY(J,Q){return 2*(1-J)*J*Q}function AY(J,Q){return J*J*Q}function PJ(J,Q,$,Z){return _Y(J,Q)+wY(J,$)+AY(J,Z)}function TY(J,Q){let $=1-J;return $*$*$*Q}function SY(J,Q){let $=1-J;return 3*$*$*J*Q}function jY(J,Q){return 3*(1-J)*J*J*Q}function vY(J,Q){return J*J*J*Q}function CJ(J,Q,$,Z,K){return TY(J,Q)+SY(J,$)+jY(J,Z)+vY(J,K)}class N$ extends v6{constructor(J=new r,Q=new r,$=new r,Z=new r){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new r){let $=Q,Z=this.v0,K=this.v1,W=this.v2,X=this.v3;return $.set(CJ(J,Z.x,K.x,W.x,X.x),CJ(J,Z.y,K.y,W.y,X.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class xK extends v6{constructor(J=new I,Q=new I,$=new I,Z=new I){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new I){let $=Q,Z=this.v0,K=this.v1,W=this.v2,X=this.v3;return $.set(CJ(J,Z.x,K.x,W.x,X.x),CJ(J,Z.y,K.y,W.y,X.y),CJ(J,Z.z,K.z,W.z,X.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class H$ extends v6{constructor(J=new r,Q=new r){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new r){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new r){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class gK extends v6{constructor(J=new I,Q=new I){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new I){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new I){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class G$ extends v6{constructor(J=new r,Q=new r,$=new r){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new r){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(PJ(J,Z.x,K.x,W.x),PJ(J,Z.y,K.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class pK extends v6{constructor(J=new I,Q=new I,$=new I){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new I){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(PJ(J,Z.x,K.x,W.x),PJ(J,Z.y,K.y,W.y),PJ(J,Z.z,K.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class F$ extends v6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new r){let $=Q,Z=this.points,K=(Z.length-1)*J,W=Math.floor(K),X=K-W,Y=Z[W===0?W:W-1],U=Z[W],q=Z[W>Z.length-2?Z.length-1:W+1],N=Z[W>Z.length-3?Z.length-1:W+2];return $.set(MX(X,Y.x,U.x,q.x,N.x),MX(X,Y.y,U.y,q.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new r().fromArray(Z))}return this}}var PZ=Object.freeze({__proto__:null,ArcCurve:yK,CatmullRomCurve3:bK,CubicBezierCurve:N$,CubicBezierCurve3:xK,EllipseCurve:iJ,LineCurve:H$,LineCurve3:gK,QuadraticBezierCurve:G$,QuadraticBezierCurve3:pK,SplineCurve:F$});class mK extends v6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new PZ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let W=Z[K]-$,X=this.curves[K],Y=X.getLength(),U=Y===0?0:1-W/Y;return X.getPointAt(U,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let W=K[Z],X=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,Y=W.getPoints(X);for(let U=0;U<Y.length;U++){let q=Y[U];if($&&$.equals(q))continue;Q.push(q),$=q}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new PZ[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class c7 extends mK{constructor(J){super();if(this.type="Path",this.currentPoint=new r,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new H$(this.currentPoint.clone(),new r(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new G$(this.currentPoint.clone(),new r(J,Q),new r($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,W){let X=new N$(this.currentPoint.clone(),new r(J,Q),new r($,Z),new r(K,W));return this.curves.push(X),this.currentPoint.set(K,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new F$(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,W){let X=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+X,Q+Y,$,Z,K,W),this}absarc(J,Q,$,Z,K,W){return this.absellipse(J,Q,$,$,Z,K,W),this}ellipse(J,Q,$,Z,K,W,X,Y){let U=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+U,Q+q,$,Z,K,W,X,Y),this}absellipse(J,Q,$,Z,K,W,X,Y){let U=new iJ(J,Q,$,Z,K,W,X,Y);if(this.curves.length>0){let N=U.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(U);let q=U.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class t7 extends c7{constructor(J){super(J);this.uuid=P9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new c7().fromJSON(Z))}return this}}function fY(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,W=h5(J,0,K,$,!0),X=[];if(!W||W.next===W.prev)return X;let Y,U,q;if(Z)W=gY(J,Q,W,$);if(J.length>80*$){Y=J[0],U=J[1];let N=Y,G=U;for(let H=$;H<K;H+=$){let F=J[H],E=J[H+1];if(F<Y)Y=F;if(E<U)U=E;if(F>N)N=F;if(E>G)G=E}q=Math.max(N-Y,G-U),q=q!==0?32767/q:0}return AJ(W,X,$,Y,U,q,0),X}function h5(J,Q,$,Z,K){let W;if(K===aY(J,Q,$,Z)>0)for(let X=Q;X<$;X+=Z)W=BX(X/Z|0,J[X],J[X+1],W);else for(let X=$-Z;X>=Q;X-=Z)W=BX(X/Z|0,J[X],J[X+1],W);if(W&&n7(W,W.next))SJ(W),W=W.next;return W}function K7(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(n7($,$.next)||y8($.prev,$,$.next)===0)){if(SJ($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function AJ(J,Q,$,Z,K,W,X){if(!J)return;if(!X&&W)lY(J,Z,K,W);let Y=J;while(J.prev!==J.next){let{prev:U,next:q}=J;if(W?hY(J,Z,K,W):yY(J)){Q.push(U.i,J.i,q.i),SJ(J),J=q.next,Y=q.next;continue}if(J=q,J===Y){if(!X)AJ(K7(J),Q,$,Z,K,W,1);else if(X===1)J=bY(K7(J),Q),AJ(J,Q,$,Z,K,W,2);else if(X===2)xY(J,Q,$,Z,K,W);break}}}function yY(J){let Q=J.prev,$=J,Z=J.next;if(y8(Q,$,Z)>=0)return!1;let K=Q.x,W=$.x,X=Z.x,Y=Q.y,U=$.y,q=Z.y,N=Math.min(K,W,X),G=Math.min(Y,U,q),H=Math.max(K,W,X),F=Math.max(Y,U,q),E=Z.next;while(E!==Q){if(E.x>=N&&E.x<=H&&E.y>=G&&E.y<=F&&RJ(K,Y,W,U,X,q,E.x,E.y)&&y8(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function hY(J,Q,$,Z){let K=J.prev,W=J,X=J.next;if(y8(K,W,X)>=0)return!1;let Y=K.x,U=W.x,q=X.x,N=K.y,G=W.y,H=X.y,F=Math.min(Y,U,q),E=Math.min(N,G,H),L=Math.max(Y,U,q),V=Math.max(N,G,H),D=CZ(F,E,Q,$,Z),M=CZ(L,V,Q,$,Z),B=J.prevZ,C=J.nextZ;while(B&&B.z>=D&&C&&C.z<=M){if(B.x>=F&&B.x<=L&&B.y>=E&&B.y<=V&&B!==K&&B!==X&&RJ(Y,N,U,G,q,H,B.x,B.y)&&y8(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,C.x>=F&&C.x<=L&&C.y>=E&&C.y<=V&&C!==K&&C!==X&&RJ(Y,N,U,G,q,H,C.x,C.y)&&y8(C.prev,C,C.next)>=0)return!1;C=C.nextZ}while(B&&B.z>=D){if(B.x>=F&&B.x<=L&&B.y>=E&&B.y<=V&&B!==K&&B!==X&&RJ(Y,N,U,G,q,H,B.x,B.y)&&y8(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(C&&C.z<=M){if(C.x>=F&&C.x<=L&&C.y>=E&&C.y<=V&&C!==K&&C!==X&&RJ(Y,N,U,G,q,H,C.x,C.y)&&y8(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function bY(J,Q){let $=J;do{let Z=$.prev,K=$.next.next;if(!n7(Z,K)&&x5(Z,$,$.next,K)&&TJ(Z,K)&&TJ(K,Z))Q.push(Z.i,$.i,K.i),SJ($),SJ($.next),$=J=K;$=$.next}while($!==J);return K7($)}function xY(J,Q,$,Z,K,W){let X=J;do{let Y=X.next.next;while(Y!==X.prev){if(X.i!==Y.i&&sY(X,Y)){let U=g5(X,Y);X=K7(X,X.next),U=K7(U,U.next),AJ(X,Q,$,Z,K,W,0),AJ(U,Q,$,Z,K,W,0);return}Y=Y.next}X=X.next}while(X!==J)}function gY(J,Q,$,Z){let K=[];for(let W=0,X=Q.length;W<X;W++){let Y=Q[W]*Z,U=W<X-1?Q[W+1]*Z:J.length,q=h5(J,Y,U,Z,!1);if(q===q.next)q.steiner=!0;K.push(nY(q))}K.sort(pY);for(let W=0;W<K.length;W++)$=mY(K[W],$);return $}function pY(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-K}}return $}function mY(J,Q){let $=uY(J,Q);if(!$)return Q;let Z=g5($,J);return K7(Z,Z.next),K7($,$.next)}function uY(J,Q){let $=Q,Z=J.x,K=J.y,W=-1/0,X;if(n7(J,$))return $;do{if(n7(J,$.next))return $.next;else if(K<=$.y&&K>=$.next.y&&$.next.y!==$.y){let G=$.x+(K-$.y)*($.next.x-$.x)/($.next.y-$.y);if(G<=Z&&G>W){if(W=G,X=$.x<$.next.x?$:$.next,G===Z)return X}}$=$.next}while($!==Q);if(!X)return null;let Y=X,U=X.x,q=X.y,N=1/0;$=X;do{if(Z>=$.x&&$.x>=U&&Z!==$.x&&b5(K<q?Z:W,K,U,q,K<q?W:Z,K,$.x,$.y)){let G=Math.abs(K-$.y)/(Z-$.x);if(TJ($,J)&&(G<N||G===N&&($.x>X.x||$.x===X.x&&dY(X,$))))X=$,N=G}$=$.next}while($!==Y);return X}function dY(J,Q){return y8(J.prev,J,Q.prev)<0&&y8(Q.next,J,J.next)<0}function lY(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=CZ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,cY(K)}function cY(J){let Q,$=1;do{let Z=J,K;J=null;let W=null;Q=0;while(Z){Q++;let X=Z,Y=0;for(let q=0;q<$;q++)if(Y++,X=X.nextZ,!X)break;let U=$;while(Y>0||U>0&&X){if(Y!==0&&(U===0||!X||Z.z<=X.z))K=Z,Z=Z.nextZ,Y--;else K=X,X=X.nextZ,U--;if(W)W.nextZ=K;else J=K;K.prevZ=W,W=K}Z=X}W.nextZ=null,$*=2}while(Q>1);return J}function CZ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function nY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function b5(J,Q,$,Z,K,W,X,Y){return(K-X)*(Q-Y)>=(J-X)*(W-Y)&&(J-X)*(Z-Y)>=($-X)*(Q-Y)&&($-X)*(W-Y)>=(K-X)*(Z-Y)}function RJ(J,Q,$,Z,K,W,X,Y){return!(J===X&&Q===Y)&&b5(J,Q,$,Z,K,W,X,Y)}function sY(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!iY(J,Q)&&(TJ(J,Q)&&TJ(Q,J)&&oY(J,Q)&&(y8(J.prev,J,Q.prev)||y8(J,Q.prev,Q))||n7(J,Q)&&y8(J.prev,J,J.next)>0&&y8(Q.prev,Q,Q.next)>0)}function y8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function n7(J,Q){return J.x===Q.x&&J.y===Q.y}function x5(J,Q,$,Z){let K=pQ(y8(J,Q,$)),W=pQ(y8(J,Q,Z)),X=pQ(y8($,Z,J)),Y=pQ(y8($,Z,Q));if(K!==W&&X!==Y)return!0;if(K===0&&gQ(J,$,Q))return!0;if(W===0&&gQ(J,Z,Q))return!0;if(X===0&&gQ($,J,Z))return!0;if(Y===0&&gQ($,Q,Z))return!0;return!1}function gQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function pQ(J){return J>0?1:J<0?-1:0}function iY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&x5($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function TJ(J,Q){return y8(J.prev,J,J.next)<0?y8(J,Q,J.next)>=0&&y8(J,J.prev,Q)>=0:y8(J,Q,J.prev)<0||y8(J,J.next,Q)<0}function oY(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,W=(J.y+Q.y)/2;do{if($.y>W!==$.next.y>W&&$.next.y!==$.y&&K<($.next.x-$.x)*(W-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function g5(J,Q){let $=IZ(J.i,J.x,J.y),Z=IZ(Q.i,Q.x,Q.y),K=J.next,W=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,W.next=Z,Z.prev=W,Z}function BX(J,Q,$,Z){let K=IZ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function SJ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function IZ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function aY(J,Q,$,Z){let K=0;for(let W=Q,X=$-Z;W<$;W+=Z)K+=(J[X]-J[W])*(J[W+1]+J[X+1]),X=W;return K}class p5{static triangulate(J,Q,$=2){return fY(J,Q,$)}}class $7{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return $7.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];PX(J),CX($,J);let W=J.length;Q.forEach(PX);for(let Y=0;Y<Q.length;Y++)Z.push(W),W+=Q[Y].length,CX($,Q[Y]);let X=p5.triangulate($,Z);for(let Y=0;Y<X.length;Y+=3)K.push(X.slice(Y,Y+3));return K}}function PX(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function CX(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class e7 extends x8{constructor(J=new t7([new r(0.5,0.5),new r(-0.5,0.5),new r(-0.5,-0.5),new r(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let X=0,Y=J.length;X<Y;X++){let U=J[X];W(U)}this.setAttribute("position",new k8(Z,3)),this.setAttribute("uv",new k8(K,2)),this.computeVertexNormals();function W(X){let Y=[],U=Q.curveSegments!==void 0?Q.curveSegments:12,q=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,G=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,H=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,F=Q.bevelSize!==void 0?Q.bevelSize:H-0.1,E=Q.bevelOffset!==void 0?Q.bevelOffset:0,L=Q.bevelSegments!==void 0?Q.bevelSegments:3,V=Q.extrudePath,D=Q.UVGenerator!==void 0?Q.UVGenerator:rY,M,B=!1,C,w,A,k;if(V){M=V.getSpacedPoints(q),B=!0,G=!1;let W0=V.isCatmullRomCurve3?V.closed:!1;C=V.computeFrenetFrames(q,W0),w=new I,A=new I,k=new I}if(!G)L=0,H=0,F=0,E=0;let R=X.extractPoints(U),S=R.shape,g=R.holes;if(!$7.isClockWise(S))S=S.reverse();for(let W0=0,G0=g.length;W0<G0;W0++){let E0=g[W0];if($7.isClockWise(E0))g[W0]=E0.reverse()}function y(W0){let A0=W0[0];for(let T0=1;T0<=W0.length;T0++){let m0=T0%W0.length,g0=W0[m0],N8=g0.x-A0.x,Y8=g0.y-A0.y,M8=N8*N8+Y8*Y8,x=Math.max(Math.abs(g0.x),Math.abs(g0.y),Math.abs(A0.x),Math.abs(A0.y)),c8=0.000000000000000000010000000000000001*x*x;if(M8<=c8){W0.splice(m0,1),T0--;continue}A0=g0}}y(S),g.forEach(y);let j=g.length,f=S;for(let W0=0;W0<j;W0++){let G0=g[W0];S=S.concat(G0)}function p(W0,G0,E0){if(!G0)c0("ExtrudeGeometry: vec does not exist");return W0.clone().addScaledVector(G0,E0)}let u=S.length;function h(W0,G0,E0){let A0,T0,m0,g0=W0.x-G0.x,N8=W0.y-G0.y,Y8=E0.x-W0.x,M8=E0.y-W0.y,x=g0*g0+N8*N8,c8=g0*M8-N8*Y8;if(Math.abs(c8)>Number.EPSILON){let $8=Math.sqrt(x),g8=Math.sqrt(Y8*Y8+M8*M8),k0=G0.x-N8/$8,I8=G0.y+g0/$8,i0=E0.x-M8/g8,r0=E0.y+Y8/g8,n8=((i0-k0)*M8-(r0-I8)*Y8)/(g0*M8-N8*Y8);A0=k0+g0*n8-W0.x,T0=I8+N8*n8-W0.y;let _=A0*A0+T0*T0;if(_<=2)return new r(A0,T0);else m0=Math.sqrt(_/2)}else{let $8=!1;if(g0>Number.EPSILON){if(Y8>Number.EPSILON)$8=!0}else if(g0<-Number.EPSILON){if(Y8<-Number.EPSILON)$8=!0}else if(Math.sign(N8)===Math.sign(M8))$8=!0;if($8)A0=-N8,T0=g0,m0=Math.sqrt(x);else A0=g0,T0=N8,m0=Math.sqrt(x/2)}return new r(A0/m0,T0/m0)}let i=[];for(let W0=0,G0=f.length,E0=G0-1,A0=W0+1;W0<G0;W0++,E0++,A0++){if(E0===G0)E0=0;if(A0===G0)A0=0;i[W0]=h(f[W0],f[E0],f[A0])}let m=[],n,N0=i.concat();for(let W0=0,G0=j;W0<G0;W0++){let E0=g[W0];n=[];for(let A0=0,T0=E0.length,m0=T0-1,g0=A0+1;A0<T0;A0++,m0++,g0++){if(m0===T0)m0=0;if(g0===T0)g0=0;n[A0]=h(E0[A0],E0[m0],E0[g0])}m.push(n),N0=N0.concat(n)}let q0;if(L===0)q0=$7.triangulateShape(f,g);else{let W0=[],G0=[];for(let E0=0;E0<L;E0++){let A0=E0/L,T0=H*Math.cos(A0*Math.PI/2),m0=F*Math.sin(A0*Math.PI/2)+E;for(let g0=0,N8=f.length;g0<N8;g0++){let Y8=p(f[g0],i[g0],m0);if(w0(Y8.x,Y8.y,-T0),A0===0)W0.push(Y8)}for(let g0=0,N8=j;g0<N8;g0++){let Y8=g[g0];n=m[g0];let M8=[];for(let x=0,c8=Y8.length;x<c8;x++){let $8=p(Y8[x],n[x],m0);if(w0($8.x,$8.y,-T0),A0===0)M8.push($8)}if(A0===0)G0.push(M8)}}q0=$7.triangulateShape(W0,G0)}let s=q0.length,Q0=F+E;for(let W0=0;W0<u;W0++){let G0=G?p(S[W0],N0[W0],Q0):S[W0];if(!B)w0(G0.x,G0.y,0);else A.copy(C.normals[0]).multiplyScalar(G0.x),w.copy(C.binormals[0]).multiplyScalar(G0.y),k.copy(M[0]).add(A).add(w),w0(k.x,k.y,k.z)}for(let W0=1;W0<=q;W0++)for(let G0=0;G0<u;G0++){let E0=G?p(S[G0],N0[G0],Q0):S[G0];if(!B)w0(E0.x,E0.y,N/q*W0);else A.copy(C.normals[W0]).multiplyScalar(E0.x),w.copy(C.binormals[W0]).multiplyScalar(E0.y),k.copy(M[W0]).add(A).add(w),w0(k.x,k.y,k.z)}for(let W0=L-1;W0>=0;W0--){let G0=W0/L,E0=H*Math.cos(G0*Math.PI/2),A0=F*Math.sin(G0*Math.PI/2)+E;for(let T0=0,m0=f.length;T0<m0;T0++){let g0=p(f[T0],i[T0],A0);w0(g0.x,g0.y,N+E0)}for(let T0=0,m0=g.length;T0<m0;T0++){let g0=g[T0];n=m[T0];for(let N8=0,Y8=g0.length;N8<Y8;N8++){let M8=p(g0[N8],n[N8],A0);if(!B)w0(M8.x,M8.y,N+E0);else w0(M8.x,M8.y+M[q-1].y,M[q-1].x+E0)}}}C0(),v0();function C0(){let W0=Z.length/3;if(G){let G0=0,E0=u*G0;for(let A0=0;A0<s;A0++){let T0=q0[A0];L8(T0[2]+E0,T0[1]+E0,T0[0]+E0)}G0=q+L*2,E0=u*G0;for(let A0=0;A0<s;A0++){let T0=q0[A0];L8(T0[0]+E0,T0[1]+E0,T0[2]+E0)}}else{for(let G0=0;G0<s;G0++){let E0=q0[G0];L8(E0[2],E0[1],E0[0])}for(let G0=0;G0<s;G0++){let E0=q0[G0];L8(E0[0]+u*q,E0[1]+u*q,E0[2]+u*q)}}$.addGroup(W0,Z.length/3-W0,0)}function v0(){let W0=Z.length/3,G0=0;p0(f,G0),G0+=f.length;for(let E0=0,A0=g.length;E0<A0;E0++){let T0=g[E0];p0(T0,G0),G0+=T0.length}$.addGroup(W0,Z.length/3-W0,1)}function p0(W0,G0){let E0=W0.length;while(--E0>=0){let A0=E0,T0=E0-1;if(T0<0)T0=W0.length-1;for(let m0=0,g0=q+L*2;m0<g0;m0++){let N8=u*m0,Y8=u*(m0+1),M8=G0+A0+N8,x=G0+T0+N8,c8=G0+T0+Y8,$8=G0+A0+Y8;W8(M8,x,c8,$8)}}}function w0(W0,G0,E0){Y.push(W0),Y.push(G0),Y.push(E0)}function L8(W0,G0,E0){n0(W0),n0(G0),n0(E0);let A0=Z.length/3,T0=D.generateTopUV($,Z,A0-3,A0-2,A0-1);V8(T0[0]),V8(T0[1]),V8(T0[2])}function W8(W0,G0,E0,A0){n0(W0),n0(G0),n0(A0),n0(G0),n0(E0),n0(A0);let T0=Z.length/3,m0=D.generateSideWallUV($,Z,T0-6,T0-3,T0-2,T0-1);V8(m0[0]),V8(m0[1]),V8(m0[3]),V8(m0[1]),V8(m0[2]),V8(m0[3])}function n0(W0){Z.push(Y[W0*3+0]),Z.push(Y[W0*3+1]),Z.push(Y[W0*3+2])}function V8(W0){K.push(W0.x),K.push(W0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return tY(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,W=J.shapes.length;K<W;K++){let X=Q[J.shapes[K]];$.push(X)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new PZ[Z.type]().fromJSON(Z);return new e7($,J.options)}}var rY={generateTopUV:function(J,Q,$,Z,K){let W=Q[$*3],X=Q[$*3+1],Y=Q[Z*3],U=Q[Z*3+1],q=Q[K*3],N=Q[K*3+1];return[new r(W,X),new r(Y,U),new r(q,N)]},generateSideWallUV:function(J,Q,$,Z,K,W){let X=Q[$*3],Y=Q[$*3+1],U=Q[$*3+2],q=Q[Z*3],N=Q[Z*3+1],G=Q[Z*3+2],H=Q[K*3],F=Q[K*3+1],E=Q[K*3+2],L=Q[W*3],V=Q[W*3+1],D=Q[W*3+2];if(Math.abs(Y-N)<Math.abs(X-q))return[new r(X,1-U),new r(q,1-G),new r(H,1-E),new r(L,1-D)];else return[new r(Y,1-U),new r(N,1-G),new r(F,1-E),new r(V,1-D)]}};function tY(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class n6 extends sJ{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,K,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new n6(J.radius,J.detail)}}class JJ extends x8{constructor(J=[new r(0,-0.5),new r(0.5,0),new r(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=Z8(Z,0,Math.PI*2);let K=[],W=[],X=[],Y=[],U=[],q=1/Q,N=new I,G=new r,H=new I,F=new I,E=new I,L=0,V=0;for(let D=0;D<=J.length-1;D++)switch(D){case 0:L=J[D+1].x-J[D].x,V=J[D+1].y-J[D].y,H.x=V*1,H.y=-L,H.z=V*0,E.copy(H),H.normalize(),Y.push(H.x,H.y,H.z);break;case J.length-1:E.normalize(),Y.push(E.x,E.y,E.z);break;default:L=J[D+1].x-J[D].x,V=J[D+1].y-J[D].y,H.x=V*1,H.y=-L,H.z=V*0,F.copy(H),H.x+=E.x,H.y+=E.y,H.z+=E.z,H.normalize(),Y.push(H.x,H.y,H.z),E.copy(F)}for(let D=0;D<=Q;D++){let M=$+D*q*Z,B=Math.sin(M),C=Math.cos(M);for(let w=0;w<=J.length-1;w++){N.x=J[w].x*B,N.y=J[w].y,N.z=J[w].x*C,W.push(N.x,N.y,N.z),G.x=D/Q,G.y=w/(J.length-1),X.push(G.x,G.y);let A=Y[3*w+0]*B,k=Y[3*w+1],R=Y[3*w+0]*C;U.push(A,k,R)}}for(let D=0;D<Q;D++)for(let M=0;M<J.length-1;M++){let B=M+D*J.length,C=B,w=B+J.length,A=B+J.length+1,k=B+1;K.push(C,w,k),K.push(A,k,w)}this.setIndex(K),this.setAttribute("position",new k8(W,3)),this.setAttribute("uv",new k8(X,2)),this.setAttribute("normal",new k8(U,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new JJ(J.points,J.segments,J.phiStart,J.phiLength)}}class I9 extends sJ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new I9(J.radius,J.detail)}}class s6 extends x8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,X=Math.floor($),Y=Math.floor(Z),U=X+1,q=Y+1,N=J/X,G=Q/Y,H=[],F=[],E=[],L=[];for(let V=0;V<q;V++){let D=V*G-W;for(let M=0;M<U;M++){let B=M*N-K;F.push(B,-D,0),E.push(0,0,1),L.push(M/X),L.push(1-V/Y)}}for(let V=0;V<Y;V++)for(let D=0;D<X;D++){let M=D+U*V,B=D+U*(V+1),C=D+1+U*(V+1),w=D+1+U*V;H.push(M,B,w),H.push(B,C,w)}this.setIndex(H),this.setAttribute("position",new k8(F,3)),this.setAttribute("normal",new k8(E,3)),this.setAttribute("uv",new k8(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s6(J.width,J.height,J.widthSegments,J.heightSegments)}}class F7 extends x8{constructor(J=0.5,Q=1,$=32,Z=1,K=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:W},$=Math.max(3,$),Z=Math.max(1,Z);let X=[],Y=[],U=[],q=[],N=J,G=(Q-J)/Z,H=new I,F=new r;for(let E=0;E<=Z;E++){for(let L=0;L<=$;L++){let V=K+L/$*W;H.x=N*Math.cos(V),H.y=N*Math.sin(V),Y.push(H.x,H.y,H.z),U.push(0,0,1),F.x=(H.x/Q+1)/2,F.y=(H.y/Q+1)/2,q.push(F.x,F.y)}N+=G}for(let E=0;E<Z;E++){let L=E*($+1);for(let V=0;V<$;V++){let D=V+L,M=D,B=D+$+1,C=D+$+2,w=D+1;X.push(M,B,w),X.push(B,C,w)}}this.setIndex(X),this.setAttribute("position",new k8(Y,3)),this.setAttribute("normal",new k8(U,3)),this.setAttribute("uv",new k8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new F7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class X9 extends x8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,W=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:W,thetaLength:X},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(W+X,Math.PI),U=0,q=[],N=new I,G=new I,H=[],F=[],E=[],L=[];for(let V=0;V<=$;V++){let D=[],M=V/$,B=W+M*X,C=J*Math.cos(B),w=Math.sqrt(J*J-C*C),A=0;if(V===0&&W===0)A=0.5/Q;else if(V===$&&Y===Math.PI)A=-0.5/Q;for(let k=0;k<=Q;k++){let R=k/Q,S=Z+R*K;N.x=-w*Math.cos(S),N.y=C,N.z=w*Math.sin(S),F.push(N.x,N.y,N.z),G.copy(N).normalize(),E.push(G.x,G.y,G.z),L.push(R+A,1-M),D.push(U++)}q.push(D)}for(let V=0;V<$;V++)for(let D=0;D<Q;D++){let M=q[V][D+1],B=q[V][D],C=q[V+1][D],w=q[V+1][D+1];if(V!==0||W>0)H.push(M,B,w);if(V!==$-1||Y<Math.PI)H.push(B,C,w)}this.setIndex(H),this.setAttribute("position",new k8(F,3)),this.setAttribute("normal",new k8(E,3)),this.setAttribute("uv",new k8(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X9(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class i6 extends x8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,W=0,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:W,thetaLength:X},$=Math.floor($),Z=Math.floor(Z);let Y=[],U=[],q=[],N=[],G=new I,H=new I,F=new I;for(let E=0;E<=$;E++){let L=W+E/$*X;for(let V=0;V<=Z;V++){let D=V/Z*K;H.x=(J+Q*Math.cos(L))*Math.cos(D),H.y=(J+Q*Math.cos(L))*Math.sin(D),H.z=Q*Math.sin(L),U.push(H.x,H.y,H.z),G.x=J*Math.cos(D),G.y=J*Math.sin(D),F.subVectors(H,G).normalize(),q.push(F.x,F.y,F.z),N.push(V/Z),N.push(E/$)}}for(let E=1;E<=$;E++)for(let L=1;L<=Z;L++){let V=(Z+1)*E+L-1,D=(Z+1)*(E-1)+L-1,M=(Z+1)*(E-1)+L,B=(Z+1)*E+L;Y.push(V,D,B),Y.push(D,M,B)}this.setIndex(Y),this.setAttribute("position",new k8(U,3)),this.setAttribute("normal",new k8(q,3)),this.setAttribute("uv",new k8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function E7(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(IX(K))if(K.isRenderTargetTexture)s0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(IX(K[0])){let W=[];for(let X=0,Y=K.length;X<Y;X++)W[X]=K[X].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function H6(J){let Q={};for(let $=0;$<J.length;$++){let Z=E7(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function IX(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function eY(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function uK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return D8.workingColorSpace}var m5={clone:E7,merge:H6},Jq=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qq=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _9 extends W9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jq,this.fragmentShader=Qq,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=E7(J.uniforms),this.uniformsGroups=eY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new e0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new r().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new I().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new j8().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new J8().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new z8().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class dK extends _9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Y0 extends W9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new e0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new e0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new r(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new e8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class E$ extends W9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new e0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new e0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new r(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new e8,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class lK extends W9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class cK extends W9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function x7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function mQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class D7{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let X=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let X=Q[1];if(J<X)$=2,K=X;for(let Y=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let X=$+W>>>1;if(J<Q[X])W=X;else $=X+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class nK extends D7{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,X=Z[K],Y=Z[W];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,X=2*Q-$;break;case 2402:K=Z.length-2,X=Q+Z[K]-Z[K+1];break;default:K=J,X=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,Y=2*$-Q;break;case 2402:W=1,Y=$+Z[1]-Z[0];break;default:W=J-1,Y=Q}let U=($-Q)*0.5,q=this.valueSize;this._weightPrev=U/(Q-X),this._weightNext=U/(Y-$),this._offsetPrev=K*q,this._offsetNext=W*q}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,q=this._offsetPrev,N=this._offsetNext,G=this._weightPrev,H=this._weightNext,F=($-Q)/(Z-Q),E=F*F,L=E*F,V=-G*L+2*G*E-G*F,D=(1+G)*L+(-1.5-2*G)*E+(-0.5+G)*F+1,M=(-1-H)*L+(1.5+H)*E+0.5*F,B=H*L-H*E;for(let C=0;C!==X;++C)K[C]=V*W[q+C]+D*W[U+C]+M*W[Y+C]+B*W[N+C];return K}}class sK extends D7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,q=($-Q)/(Z-Q),N=1-q;for(let G=0;G!==X;++G)K[G]=W[U+G]*N+W[Y+G]*q;return K}}class iK extends D7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class oK extends D7{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,q=this.inTangents,N=this.outTangents;if(!q||!N){let F=($-Q)/(Z-Q),E=1-F;for(let L=0;L!==X;++L)K[L]=W[U+L]*E+W[Y+L]*F;return K}let G=X*2,H=J-1;for(let F=0;F!==X;++F){let E=W[U+F],L=W[Y+F],V=H*G+F*2,D=N[V],M=N[V+1],B=J*G+F*2,C=q[B],w=q[B+1],A=Zq($,Q,D,C,Z);K[F]=u5(A,E,M,w,L)}return K}}function u5(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function $q(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function Zq(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let X=0;X<8;X++){let Y=u5(W,Q,$,Z,K)-J;if(Math.abs(Y)<0.0000000001)break;let U=$q(W,Q,$,Z,K);if(Math.abs(U)<0.0000000001)break;W=Math.max(0,Math.min(1,W-Y/U))}return W}class f6{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=x7(Q,this.TimeBufferType),this.values=x7($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:x7(J.times,Array),values:x7(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(mQ(J.settings))$.settings={inTangents:x7(J.settings.inTangents,Array),outTangents:x7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new iK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new sK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new nK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new oK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return s0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(mQ(this.settings))_X(this.settings.inTangents,J),_X(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(mQ(this.settings))wX(this.settings.inTangents,J),wX(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let X=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*X,W*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)c0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)c0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let X=0;X!==K;X++){let Y=$[X];if(typeof Y==="number"&&isNaN(Y)){c0("KeyframeTrack: Time is not a valid number.",this,X,Y),J=!1;break}if(W!==null&&W>Y){c0("KeyframeTrack: Out of order keys.",this,X,Y,W),J=!1;break}W=Y}if(Z!==void 0){if(c1(Z))for(let X=0,Y=Z.length;X!==Y;++X){let U=Z[X];if(isNaN(U)){c0("KeyframeTrack: Value is not a valid number.",this,X,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let X=1;X<K;++X){let Y=!1,U=J[X],q=J[X+1];if(U!==q&&(X!==1||U!==J[0]))if(!Z){let N=X*$,G=N-$,H=N+$;for(let F=0;F!==$;++F){let E=Q[N+F];if(E!==Q[G+F]||E!==Q[H+F]){Y=!0;break}}}else Y=!0;if(Y){if(X!==W){J[W]=J[X];let N=X*$,G=W*$;for(let H=0;H!==$;++H)Q[G+H]=Q[N+H]}++W}}if(K>0){J[W]=J[K];for(let X=K*$,Y=W*$,U=0;U!==$;++U)Q[Y+U]=Q[X+U];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,mQ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function _X(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function wX(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}f6.prototype.ValueTypeName="";f6.prototype.TimeBufferType=Float32Array;f6.prototype.ValueBufferType=Float32Array;f6.prototype.DefaultInterpolation=2301;class V7 extends f6{constructor(J,Q,$){super(J,Q,$)}}V7.prototype.ValueTypeName="bool";V7.prototype.ValueBufferType=Array;V7.prototype.DefaultInterpolation=2300;V7.prototype.InterpolantFactoryMethodLinear=void 0;V7.prototype.InterpolantFactoryMethodSmooth=void 0;class aK extends f6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}aK.prototype.ValueTypeName="color";class rK extends f6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}rK.prototype.ValueTypeName="number";class tK extends D7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=($-Q)/(Z-Q),U=J*X;for(let q=U+X;U!==q;U+=4)S6.slerpFlat(K,0,W,U-X,W,U,Y);return K}}class D$ extends f6{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new tK(this.times,this.values,this.getValueSize(),J)}}D$.prototype.ValueTypeName="quaternion";D$.prototype.InterpolantFactoryMethodSmooth=void 0;class k7 extends f6{constructor(J,Q,$){super(J,Q,$)}}k7.prototype.ValueTypeName="string";k7.prototype.ValueBufferType=Array;k7.prototype.DefaultInterpolation=2300;k7.prototype.InterpolantFactoryMethodLinear=void 0;k7.prototype.InterpolantFactoryMethodSmooth=void 0;class eK extends f6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}eK.prototype.ValueTypeName="vector";class JW{constructor(J,Q,$){let Z=this,K=!1,W=0,X=0,Y=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(q){if(X++,K===!1){if(Z.onStart!==void 0)Z.onStart(q,W,X)}K=!0},this.itemEnd=function(q){if(W++,Z.onProgress!==void 0)Z.onProgress(q,W,X);if(W===X){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(q){if(Z.onError!==void 0)Z.onError(q)},this.resolveURL=function(q){if(q=q.normalize("NFC"),Y)return Y(q);return q},this.setURLModifier=function(q){return Y=q,this},this.addHandler=function(q,N){return U.push(q,N),this},this.removeHandler=function(q){let N=U.indexOf(q);if(N!==-1)U.splice(N,2);return this},this.getHandler=function(q){for(let N=0,G=U.length;N<G;N+=2){let H=U[N],F=U[N+1];if(H.global)H.lastIndex=0;if(H.test(q))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var d5=new JW;class QW{constructor(J){if(this.manager=J!==void 0?J:d5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}QW.DEFAULT_MATERIAL_NAME="__DEFAULT";class oJ extends J6{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new e0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class V$ extends oJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(J6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new e0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var MZ=new z8,AX=new I,TX=new I;class k${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new r(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new z8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Z7,this._frameExtents=new r(1,1),this._viewportCount=1,this._viewports=[new j8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;AX.setFromMatrixPosition(J.matrixWorld),Q.position.copy(AX),TX.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(TX),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){MZ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(MZ,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=Z?Z.z/K.x:1,X=Z?Z.w/K.y:1,Y=Z?Z.x/K.x:0,U=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+Y,0,0.5*X,0,0.5*X+U,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+Y,0,0.5*X,0,0.5*X+U,0,0,0.5,0.5,0,0,0,1);Q.multiply(MZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var uQ=new I,dQ=new S6,e6=new I;class L$ extends J6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new z8,this.projectionMatrix=new z8,this.projectionMatrixInverse=new z8,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(uQ,dQ,e6),e6.x===1&&e6.y===1&&e6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(uQ,dQ,e6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(uQ,dQ,e6),e6.x===1&&e6.y===1&&e6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(uQ,dQ,e6.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var h9=new I,SX=new r,jX=new r;class E6 extends L${constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=d7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(MJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return d7*2*Math.atan(Math.tan(MJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){h9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(h9.x,h9.y).multiplyScalar(-J/h9.z),h9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(h9.x,h9.y).multiplyScalar(-J/h9.z)}getViewSize(J,Q){return this.getViewBounds(J,SX,jX),Q.subVectors(jX,SX)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(MJ*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:U}=W;K+=W.offsetX*Z/Y,Q-=W.offsetY*$/U,Z*=W.width/Y,$*=W.height/U}let X=this.filmOffset;if(X!==0)K+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class l5 extends k${constructor(){super(new E6(90,1,0.5,500));this.isPointLightShadow=!0}}class QJ extends oJ{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new l5}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class z$ extends L${constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,X=Z+Q,Y=Z-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=U*this.view.offsetX,W=K+U*this.view.width,X-=q*this.view.offsetY,Y=X-q*this.view.height}this.projectionMatrix.makeOrthographic(K,W,X,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class c5 extends k${constructor(){super(new z$(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class aJ extends oJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(J6.DEFAULT_UP),this.updateMatrix(),this.target=new J6,this.shadow=new c5}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var g7=-90,p7=1;class rJ extends J6{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new E6(g7,p7,J,Q);Z.layers=this.layers,this.add(Z);let K=new E6(g7,p7,J,Q);K.layers=this.layers,this.add(K);let W=new E6(g7,p7,J,Q);W.layers=this.layers,this.add(W);let X=new E6(g7,p7,J,Q);X.layers=this.layers,this.add(X);let Y=new E6(g7,p7,J,Q);Y.layers=this.layers,this.add(Y);let U=new E6(g7,p7,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,X,Y]=Q;for(let U of Q)this.remove(U);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,X,Y,U,q]=this.children,N=J.getRenderTarget(),G=J.getActiveCubeFace(),H=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let E=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let L=!1;if(J.isWebGLRenderer===!0)L=J.state.buffers.depth.getReversed();else L=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,3,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),$.texture.mipmapsAutoUpdate=E,J.setRenderTarget($,5,Z),L&&J.autoClear===!1)J.clearDepth();J.render(Q,q),J.setRenderTarget(N,G,H),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class $W extends E6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var ZW="\\[\\]\\.:\\/",Kq=new RegExp("["+ZW+"]","g"),KW="[^"+ZW+"]",Wq="[^"+ZW.replace("\\.","")+"]",Xq=/((?:WC+[\/:])*)/.source.replace("WC",KW),Uq=/(WCOD+)?/.source.replace("WCOD",Wq),Yq=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",KW),qq=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",KW),Nq=new RegExp("^"+Xq+Uq+Yq+qq+"$"),Hq=["material","materials","bones","map"],lQ=["__proto__","constructor","prototype"];class n5{constructor(J,Q,$){let Z=$||_8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class _8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||_8.parseTrackName(Q),this.node=_8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new _8(J,Q,$);else return new _8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(Kq,"")}static parseTrackName(J){let Q=Nq.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(Hq.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let X=K[W];if(X.name===Q||X.uuid===Q)return X;let Y=$(X.children);if(Y)return Y}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=_8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){s0("PropertyBinding: No target node found for track: "+this.path+".");return}if(lQ.includes($)||lQ.includes(Q.objectIndex)||lQ.includes(Z)||lQ.includes(K)){c0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){c0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){c0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){c0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===U){U=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){c0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){c0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){c0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){c0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let W=J[Z];if(W===void 0){let U=Q.nodeName;c0("PropertyBinding: Trying to update property for track: "+U+"."+Z+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){c0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){c0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(W[K]===void 0){c0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))Y=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_8.Composite=n5;_8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_8.prototype.GetterByBindingType=[_8.prototype._getValue_direct,_8.prototype._getValue_array,_8.prototype._getValue_arrayElement,_8.prototype._getValue_toArray];_8.prototype.SetterByBindingTypeAndVersioning=[[_8.prototype._setValue_direct,_8.prototype._setValue_direct_setNeedsUpdate,_8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_8.prototype._setValue_array,_8.prototype._setValue_array_setNeedsUpdate,_8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_8.prototype._setValue_arrayElement,_8.prototype._setValue_arrayElement_setNeedsUpdate,_8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_8.prototype._setValue_fromArray,_8.prototype._setValue_fromArray_setNeedsUpdate,_8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RD=new Float32Array(1);var vX=new z8;class O${constructor(J,Q,$=0,Z=1/0){this.ray=new G7(J,Q),this.near=$,this.far=Z,this.camera=null,this.layers=new pJ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else c0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return vX.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vX),this}intersectObject(J,Q=!0,$=[]){return _Z(J,this,$,Q),$.sort(fX),$}intersectObjects(J,Q=!0,$=[]){for(let Z=0,K=J.length;Z<K;Z++)_Z(J[Z],this,$,Q);return $.sort(fX),$}}function fX(J,Q){return J.distance-Q.distance}function _Z(J,Q,$,Z){let K=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)K=!1}if(K===!0&&Z===!0){let W=J.children;for(let X=0,Y=W.length;X<Y;X++)_Z(W[X],Q,$,!0)}}class R${constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,s0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class tJ{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=Z8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(Z8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class s5{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}class M$ extends K9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function WW(J,Q,$,Z){let K=Gq(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function Gq(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)s0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function DU(){let J=null,Q=!1,$=null,Z=null;function K(W,X){Z=J.requestAnimationFrame(K),$(W,X)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function Vq(J){let Q=new WeakMap;function $(U,q){let{array:N,usage:G}=U,H=N.byteLength,F=J.createBuffer();J.bindBuffer(q,F),J.bufferData(q,N,G),U.onUploadCallback();let E;if(N instanceof Float32Array)E=J.FLOAT;else if(typeof Float16Array!=="undefined"&&N instanceof Float16Array)E=J.HALF_FLOAT;else if(N instanceof Uint16Array)E=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)E=J.SHORT;else if(N instanceof Uint32Array)E=J.UNSIGNED_INT;else if(N instanceof Int32Array)E=J.INT;else if(N instanceof Int8Array)E=J.BYTE;else if(N instanceof Uint8Array)E=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)E=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:F,type:E,bytesPerElement:N.BYTES_PER_ELEMENT,version:U.version,size:H}}function Z(U,q,N){let{array:G,updateRanges:H}=q;if(J.bindBuffer(N,U),H.length===0)J.bufferSubData(N,0,G);else{H.sort(K);let F=0;for(let E=1;E<H.length;E++){let L=H[F],V=H[E];if(V.start<=L.start+L.count+1)L.count=Math.max(L.count,V.start+V.count-L.start);else++F,H[F]=V}H.length=F+1;for(let E=0,L=H.length;E<L;E++){let V=H[E];J.bufferSubData(N,V.start*G.BYTES_PER_ELEMENT,G,V.start,V.count)}q.clearUpdateRanges()}q.onUploadCallback()}function K(U,q){return U.start-q.start}function W(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function X(U){if(U.isInterleavedBufferAttribute)U=U.data;let q=Q.get(U);if(q)J.deleteBuffer(q.buffer),Q.delete(U)}function Y(U,q){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let G=Q.get(U);if(!G||G.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let N=Q.get(U);if(N===void 0)Q.set(U,$(U,q));else if(N.version<U.version){if(N.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(N.buffer,U,q),N.version=U.version}}return{get:W,remove:X,update:Y}}var kq=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lq=`#ifdef USE_ALPHAHASH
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
#endif`,zq=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oq=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rq=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mq=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bq=`#ifdef USE_AOMAP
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
#endif`,Pq=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cq=`#ifdef USE_BATCHING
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
#endif`,Iq=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_q=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wq=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Aq=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tq=`#ifdef USE_IRIDESCENCE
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
#endif`,Sq=`#ifdef USE_BUMPMAP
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
#endif`,jq=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yq=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pq=`#define PI 3.141592653589793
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
} // validated`,mq=`vec3 transformedNormal = objectNormal;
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
#endif`,uq=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dq=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lq=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cq=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nq="gl_FragColor = linearToOutputTexel( gl_FragColor );",sq=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iq=`#ifdef USE_ENVMAP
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
#endif`,oq=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,aq=`#ifdef USE_ENVMAP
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
#endif`,rq=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tq=`#ifdef USE_ENVMAP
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
#endif`,eq=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,JN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$N=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ZN=`#ifdef USE_GRADIENTMAP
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
}`,KN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,WN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,UN=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,YN=`#ifdef USE_ANISOTROPY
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
#endif`,qN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FN=`PhysicalMaterial material;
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
#endif`,EN=`uniform sampler2D dfgLUT;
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
}`,DN=`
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
#endif`,VN=`#if defined( RE_IndirectDiffuse )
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
#endif`,kN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LN=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ON=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,IN=`#if defined( USE_POINTS_UV )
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
#endif`,_N=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,TN=`#if defined( USE_MORPHCOLORS )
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
#endif`,SN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jN=`#ifdef USE_MORPHTARGETS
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
#endif`,vN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gN=`#ifdef USE_NORMALMAP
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
#endif`,pN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QH=`float getShadowMask() {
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
}`,$H=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZH=`#ifdef USE_SKINNING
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
#endif`,KH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WH=`#ifdef USE_SKINNING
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
#endif`,XH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,NH=`#ifdef USE_TRANSMISSION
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
#endif`,HH=`#ifdef USE_TRANSMISSION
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
#endif`,GH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,VH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kH=`uniform sampler2D t2D;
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
}`,LH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zH=`uniform float backgroundBlurriness;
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
}`,OH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MH=`#include <common>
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
}`,BH=`#if DEPTH_PACKING == 3200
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
}`,PH=`#define DISTANCE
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
}`,CH=`#define DISTANCE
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
}`,IH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_H=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wH=`uniform float scale;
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
}`,AH=`uniform vec3 diffuse;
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
}`,TH=`#include <common>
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
}`,SH=`uniform vec3 diffuse;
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
}`,jH=`#define LAMBERT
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
}`,vH=`#define LAMBERT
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
}`,fH=`#define MATCAP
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
}`,yH=`#define MATCAP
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
}`,hH=`#define NORMAL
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
}`,bH=`#define NORMAL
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
}`,xH=`#define PHONG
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
}`,gH=`#define PHONG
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
}`,pH=`#define STANDARD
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
}`,mH=`#define STANDARD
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
}`,uH=`#define TOON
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
}`,dH=`#define TOON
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
}`,lH=`uniform float size;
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
}`,cH=`uniform vec3 diffuse;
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
}`,nH=`#include <common>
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
}`,sH=`uniform vec3 color;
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
}`,iH=`uniform float rotation;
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
}`,oH=`uniform vec3 diffuse;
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
}`,X8={alphahash_fragment:kq,alphahash_pars_fragment:Lq,alphamap_fragment:zq,alphamap_pars_fragment:Oq,alphatest_fragment:Rq,alphatest_pars_fragment:Mq,aomap_fragment:Bq,aomap_pars_fragment:Pq,batching_pars_vertex:Cq,batching_vertex:Iq,begin_vertex:_q,beginnormal_vertex:wq,bsdfs:Aq,iridescence_fragment:Tq,bumpmap_pars_fragment:Sq,clipping_planes_fragment:jq,clipping_planes_pars_fragment:vq,clipping_planes_pars_vertex:fq,clipping_planes_vertex:yq,color_fragment:hq,color_pars_fragment:bq,color_pars_vertex:xq,color_vertex:gq,common:pq,defaultnormal_vertex:mq,displacementmap_pars_vertex:uq,displacementmap_vertex:dq,emissivemap_fragment:lq,emissivemap_pars_fragment:cq,colorspace_fragment:nq,colorspace_pars_fragment:sq,envmap_fragment:iq,envmap_common_pars_fragment:oq,envmap_pars_fragment:aq,envmap_pars_vertex:rq,envmap_physical_pars_fragment:YN,envmap_vertex:tq,fog_vertex:eq,fog_pars_vertex:JN,fog_fragment:QN,fog_pars_fragment:$N,gradientmap_pars_fragment:ZN,lightmap_pars_fragment:KN,lights_lambert_fragment:WN,lights_lambert_pars_fragment:XN,lights_pars_begin:UN,lights_toon_fragment:qN,lights_toon_pars_fragment:NN,lights_phong_fragment:HN,lights_phong_pars_fragment:GN,lights_physical_fragment:FN,lights_physical_pars_fragment:EN,lights_fragment_begin:DN,lights_fragment_maps:VN,lights_fragment_end:kN,lightprobes_pars_fragment:LN,logdepthbuf_fragment:zN,logdepthbuf_pars_fragment:ON,logdepthbuf_pars_vertex:RN,logdepthbuf_vertex:MN,map_fragment:BN,map_pars_fragment:PN,map_particle_fragment:CN,map_particle_pars_fragment:IN,metalnessmap_fragment:_N,metalnessmap_pars_fragment:wN,morphinstance_vertex:AN,morphcolor_vertex:TN,morphnormal_vertex:SN,morphtarget_pars_vertex:jN,morphtarget_vertex:vN,normal_fragment_begin:fN,normal_fragment_maps:yN,normal_pars_fragment:hN,normal_pars_vertex:bN,normal_vertex:xN,normalmap_pars_fragment:gN,clearcoat_normal_fragment_begin:pN,clearcoat_normal_fragment_maps:mN,clearcoat_pars_fragment:uN,iridescence_pars_fragment:dN,opaque_fragment:lN,packing:cN,premultiplied_alpha_fragment:nN,project_vertex:sN,dithering_fragment:iN,dithering_pars_fragment:oN,roughnessmap_fragment:aN,roughnessmap_pars_fragment:rN,shadowmap_pars_fragment:tN,shadowmap_pars_vertex:eN,shadowmap_vertex:JH,shadowmask_pars_fragment:QH,skinbase_vertex:$H,skinning_pars_vertex:ZH,skinning_vertex:KH,skinnormal_vertex:WH,specularmap_fragment:XH,specularmap_pars_fragment:UH,tonemapping_fragment:YH,tonemapping_pars_fragment:qH,transmission_fragment:NH,transmission_pars_fragment:HH,uv_pars_fragment:GH,uv_pars_vertex:FH,uv_vertex:EH,worldpos_vertex:DH,background_vert:VH,background_frag:kH,backgroundCube_vert:LH,backgroundCube_frag:zH,cube_vert:OH,cube_frag:RH,depth_vert:MH,depth_frag:BH,distance_vert:PH,distance_frag:CH,equirect_vert:IH,equirect_frag:_H,linedashed_vert:wH,linedashed_frag:AH,meshbasic_vert:TH,meshbasic_frag:SH,meshlambert_vert:jH,meshlambert_frag:vH,meshmatcap_vert:fH,meshmatcap_frag:yH,meshnormal_vert:hH,meshnormal_frag:bH,meshphong_vert:xH,meshphong_frag:gH,meshphysical_vert:pH,meshphysical_frag:mH,meshtoon_vert:uH,meshtoon_frag:dH,points_vert:lH,points_frag:cH,shadow_vert:nH,shadow_frag:sH,sprite_vert:iH,sprite_frag:oH};class I$ extends j6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new U$(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new R8(5,5,5),K=new _9({name:"CubemapFromEquirect",uniforms:E7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:N6,blending:X7});K.uniforms.tEquirect.value=Q;let W=new $0(Z,K),X=Q.minFilter;if(Q.minFilter===a7)Q.minFilter=w6;return new rJ(1,10,this).update(J,W),Q.minFilter=X,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}class qW{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new rJ(1,10,null),this._boxMesh=new $0(new R8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===U7||J.mapping===g9){if(this._cubemapMaterial===null)this._cubemapMaterial=o5(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=i5(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=o5(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=i5(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function C$(J,Q,$){return new I$(J,{minFilter:a7,generateMipmaps:Q,type:Z9,colorSpace:MK,depthBuffer:$})}function ZJ(J,Q,$){return new _9({name:J,uniforms:Q,vertexShader:X8.cube_vert,fragmentShader:$,side:N6,blending:X7,depthTest:!1,depthWrite:!1})}function i5(J){return ZJ(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function o5(J){return ZJ(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var aH=256,a5=256,rH=512;class VU{constructor(J){this._cubeMapGenerator=new qW(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,W=Math.min(Math.max(xJ(6/K),16),aH),X=Math.min(2*W,a5),Y=2/X,U=2/W,q=Math.max(Math.sqrt(Math.max(K*K-U*U/3-Y*Y/6,0)),0.25*U);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=C$(W,!1,!1),$.texture.minFilter=w6;let N=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=tH();let G=this._blurMaterial.uniforms;return G.envMap.value=N.texture,G.falloff.value=-0.5/(q*q),G.level.value=Math.log2(N.width/X),G.sourceSize.value=X,G.radius.value=W>16?Math.ceil(4*q/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===U7||J.mapping===g9?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(xJ(Z),a5),rH);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=C$(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function tH(){return ZJ("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var P0={common:{diffuse:{value:new e0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new J8},alphaMap:{value:null},alphaMapTransform:{value:new J8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J8}},envmap:{envMap:{value:null},envMapRotation:{value:new J8},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J8},normalScale:{value:new r(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new e0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new e0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J8},alphaTest:{value:0},uvTransform:{value:new J8}},sprite:{diffuse:{value:new e0(16777215)},opacity:{value:1},center:{value:new r(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J8},alphaMap:{value:null},alphaMapTransform:{value:new J8},alphaTest:{value:0}}},Y9={basic:{uniforms:H6([P0.common,P0.specularmap,P0.envmap,P0.aomap,P0.lightmap,P0.fog]),vertexShader:X8.meshbasic_vert,fragmentShader:X8.meshbasic_frag},lambert:{uniforms:H6([P0.common,P0.specularmap,P0.envmap,P0.aomap,P0.lightmap,P0.emissivemap,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.fog,P0.lights,{emissive:{value:new e0(0)},envMapIntensity:{value:1}}]),vertexShader:X8.meshlambert_vert,fragmentShader:X8.meshlambert_frag},phong:{uniforms:H6([P0.common,P0.specularmap,P0.envmap,P0.aomap,P0.lightmap,P0.emissivemap,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.fog,P0.lights,{emissive:{value:new e0(0)},specular:{value:new e0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X8.meshphong_vert,fragmentShader:X8.meshphong_frag},standard:{uniforms:H6([P0.common,P0.envmap,P0.aomap,P0.lightmap,P0.emissivemap,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.roughnessmap,P0.metalnessmap,P0.fog,P0.lights,{emissive:{value:new e0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X8.meshphysical_vert,fragmentShader:X8.meshphysical_frag},toon:{uniforms:H6([P0.common,P0.aomap,P0.lightmap,P0.emissivemap,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.gradientmap,P0.fog,P0.lights,{emissive:{value:new e0(0)}}]),vertexShader:X8.meshtoon_vert,fragmentShader:X8.meshtoon_frag},matcap:{uniforms:H6([P0.common,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.fog,{matcap:{value:null}}]),vertexShader:X8.meshmatcap_vert,fragmentShader:X8.meshmatcap_frag},points:{uniforms:H6([P0.points,P0.fog]),vertexShader:X8.points_vert,fragmentShader:X8.points_frag},dashed:{uniforms:H6([P0.common,P0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X8.linedashed_vert,fragmentShader:X8.linedashed_frag},depth:{uniforms:H6([P0.common,P0.displacementmap]),vertexShader:X8.depth_vert,fragmentShader:X8.depth_frag},normal:{uniforms:H6([P0.common,P0.bumpmap,P0.normalmap,P0.displacementmap,{opacity:{value:1}}]),vertexShader:X8.meshnormal_vert,fragmentShader:X8.meshnormal_frag},sprite:{uniforms:H6([P0.sprite,P0.fog]),vertexShader:X8.sprite_vert,fragmentShader:X8.sprite_frag},background:{uniforms:{uvTransform:{value:new J8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X8.background_vert,fragmentShader:X8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J8}},vertexShader:X8.backgroundCube_vert,fragmentShader:X8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X8.cube_vert,fragmentShader:X8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X8.equirect_vert,fragmentShader:X8.equirect_frag},distance:{uniforms:H6([P0.common,P0.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:X8.distance_vert,fragmentShader:X8.distance_frag},shadow:{uniforms:H6([P0.lights,P0.fog,{color:{value:new e0(0)},opacity:{value:1}}]),vertexShader:X8.shadow_vert,fragmentShader:X8.shadow_frag}};Y9.physical={uniforms:H6([Y9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J8},clearcoatNormalScale:{value:new r(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J8},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J8},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J8},sheen:{value:0},sheenColor:{value:new e0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J8},transmissionSamplerSize:{value:new r},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J8},attenuationDistance:{value:0},attenuationColor:{value:new e0(0)},specularColor:{value:new e0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J8},anisotropyVector:{value:new r},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J8}}]),vertexShader:X8.meshphysical_vert,fragmentShader:X8.meshphysical_frag};var B$={r:0,b:0,g:0},eH=new z8,kU=new J8;kU.set(-1,0,0,0,1,0,0,0,1);function JG(J,Q,$,Z,K,W){let X=new e0(0),Y=K===!0?0:1,U,q,N=null,G=0,H=null,F=new WeakMap,E=null;function L(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){let k=A.mapping;if((k===U7||k===g9||k===fJ||k===yJ)&&w.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=V(w);else A=Q.get(A)}return A}function V(w){let A=w.background,k=F.get(w);if(k===void 0)k={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){k.texture.removeEventListener("dispose",k.onTextureDispose),k.texture=null,k.renderTarget.dispose(),k.renderTarget=null}},F.set(w,k);let R=w.backgroundBlurriness;if(k.texture!==A||k.version!==A.pmremVersion||k.blurriness!==R){let S=A.image;if(!(S&&(A.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;if(E===null)E=new VU(J);if(k.renderTarget=E.fromTexture(A,R,k.renderTarget),k.texture!==A){if(k.texture!==null)k.texture.removeEventListener("dispose",k.onTextureDispose);A.addEventListener("dispose",k.onTextureDispose),k.texture=A}k.version=A.pmremVersion,k.blurriness=R}return k.renderTarget.texture}function D(w){let A=!1,k=L(w);if(k===null)B(X,Y);else if(k&&k.isColor)B(k,1),A=!0;let R=J.xr.getEnvironmentBlendMode();if(R==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(R==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||A)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(w,A){let k=L(A);if(k&&k.isCubeTexture){if(q===void 0)q=new $0(new R8(1,1,1),new _9({name:"BackgroundCubeMaterial",uniforms:E7(Y9.backgroundCube.uniforms),vertexShader:Y9.backgroundCube.vertexShader,fragmentShader:Y9.backgroundCube.fragmentShader,side:N6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(R,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(q);if(q.material.uniforms.envMap.value=k,q.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(eH.makeRotationFromEuler(A.backgroundRotation)).transpose(),k.isRenderTargetTexture===!1)q.material.uniforms.backgroundRotation.value.premultiply(kU);if(q.material.toneMapped=D8.getTransfer(k.colorSpace)!==T8,N!==k||G!==k.version||H!==J.toneMapping)q.material.needsUpdate=!0,N=k,G=k.version,H=J.toneMapping;q.layers.enableAll(),w.unshift(q,q.geometry,q.material,0,0,null)}else if(k&&k.isTexture){if(U===void 0)U=new $0(new s6(2,2),new _9({name:"BackgroundMaterial",uniforms:E7(Y9.background.uniforms),vertexShader:Y9.background.vertexShader,fragmentShader:Y9.background.fragmentShader,side:i7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(U);if(U.material.uniforms.t2D.value=k,U.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,U.material.toneMapped=D8.getTransfer(k.colorSpace)!==T8,k.matrixAutoUpdate===!0)k.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(k.matrix),N!==k||G!==k.version||H!==J.toneMapping)U.material.needsUpdate=!0,N=k,G=k.version,H=J.toneMapping;U.layers.enableAll(),w.unshift(U,U.geometry,U.material,0,0,null)}}function B(w,A){w.getRGB(B$,uK(J)),$.buffers.color.setClear(B$.r,B$.g,B$.b,A,W)}function C(){if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(F=new WeakMap,E!==null)E.dispose(),E=null}return{getClearColor:function(){return X},setClearColor:function(w,A=1){X.set(w),Y=A,B(X,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(w){Y=w,B(X,Y)},render:D,addToRenderList:M,dispose:C}}function QG(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=H(null),W=K,X=!1;function Y(P,y,j,f,p){let u=!1,h=G(P,f,j,y);if(W!==h)W=h,q(W.object);if(u=F(P,f,j,p),u)E(P,f,j,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(u||X){if(X=!1,C(P,y,j,f),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function U(){return J.createVertexArray()}function q(P){return J.bindVertexArray(P)}function N(P){return J.deleteVertexArray(P)}function G(P,y,j,f){let p=f.wireframe===!0,u=Z[y.id];if(u===void 0)u={},Z[y.id]=u;let h=P.isInstancedMesh===!0?P.id:0,i=u[h];if(i===void 0)i={},u[h]=i;let m=i[j.id];if(m===void 0)m={},i[j.id]=m;let n=m[p];if(n===void 0)n=H(U()),m[p]=n;return n}function H(P){let y=[],j=[],f=[];for(let p=0;p<$;p++)y[p]=0,j[p]=0,f[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:j,attributeDivisors:f,object:P,attributes:{},index:null}}function F(P,y,j,f){let p=W.attributes,u=y.attributes,h=0,i=j.getAttributes();for(let m in i)if(i[m].location>=0){let N0=p[m],q0=u[m];if(q0===void 0){if(m==="instanceMatrix"&&P.instanceMatrix)q0=P.instanceMatrix;if(m==="instanceColor"&&P.instanceColor)q0=P.instanceColor}if(N0===void 0)return!0;if(N0.attribute!==q0)return!0;if(q0&&N0.data!==q0.data)return!0;h++}if(W.attributesNum!==h)return!0;if(W.index!==f)return!0;return!1}function E(P,y,j,f){let p={},u=y.attributes,h=0,i=j.getAttributes();for(let m in i)if(i[m].location>=0){let N0=u[m];if(N0===void 0){if(m==="instanceMatrix"&&P.instanceMatrix)N0=P.instanceMatrix;if(m==="instanceColor"&&P.instanceColor)N0=P.instanceColor}let q0={};if(q0.attribute=N0,N0&&N0.data)q0.data=N0.data;p[m]=q0,h++}W.attributes=p,W.attributesNum=h,W.index=f}function L(){let P=W.newAttributes;for(let y=0,j=P.length;y<j;y++)P[y]=0}function V(P){D(P,0)}function D(P,y){let{newAttributes:j,enabledAttributes:f,attributeDivisors:p}=W;if(j[P]=1,f[P]===0)J.enableVertexAttribArray(P),f[P]=1;if(p[P]!==y)J.vertexAttribDivisor(P,y),p[P]=y}function M(){let{newAttributes:P,enabledAttributes:y}=W;for(let j=0,f=y.length;j<f;j++)if(y[j]!==P[j])J.disableVertexAttribArray(j),y[j]=0}function B(P,y,j,f,p,u,h){if(h===!0)J.vertexAttribIPointer(P,y,j,p,u);else J.vertexAttribPointer(P,y,j,f,p,u)}function C(P,y,j,f){L();let p=f.attributes,u=j.getAttributes(),h=y.defaultAttributeValues;for(let i in u){let m=u[i];if(m.location>=0){let n=p[i];if(n===void 0){if(i==="instanceMatrix"&&P.instanceMatrix)n=P.instanceMatrix;if(i==="instanceColor"&&P.instanceColor)n=P.instanceColor}if(n!==void 0){let{normalized:N0,itemSize:q0}=n,s=Q.get(n);if(s===void 0)continue;let{buffer:Q0,type:C0,bytesPerElement:v0}=s,p0=C0===J.INT||C0===J.UNSIGNED_INT||n.gpuType===gZ;if(n.isInterleavedBufferAttribute){let w0=n.data,L8=w0.isInterleavedBuffer===!0?w0.stride:w0.itemSize,W8=n.offset;if(w0.isInstancedInterleavedBuffer||w0.isInstancedBufferAttribute){for(let n0=0;n0<m.locationSize;n0++)D(m.location+n0,w0.meshPerAttribute);if(P.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=w0.meshPerAttribute*w0.count}else for(let n0=0;n0<m.locationSize;n0++)V(m.location+n0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let n0=0;n0<m.locationSize;n0++)B(m.location+n0,q0/m.locationSize,C0,N0,L8*v0,(W8+q0/m.locationSize*n0)*v0,p0)}else{if(n.isInstancedBufferAttribute){for(let w0=0;w0<m.locationSize;w0++)D(m.location+w0,n.meshPerAttribute);if(P.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=n.meshPerAttribute*n.count}else for(let w0=0;w0<m.locationSize;w0++)V(m.location+w0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let w0=0;w0<m.locationSize;w0++)B(m.location+w0,q0/m.locationSize,C0,N0,q0*v0,q0/m.locationSize*w0*v0,p0)}}else if(h!==void 0){let N0=h[i];if(N0!==void 0)switch(N0.length){case 2:J.vertexAttrib2fv(m.location,N0);break;case 3:J.vertexAttrib3fv(m.location,N0);break;case 4:J.vertexAttrib4fv(m.location,N0);break;default:J.vertexAttrib1fv(m.location,N0)}}}}M()}function w(){S();for(let P in Z){let y=Z[P];for(let j in y){let f=y[j];for(let p in f){let u=f[p];for(let h in u)N(u[h].object),delete u[h];delete f[p]}}delete Z[P]}}function A(P){if(Z[P.id]===void 0)return;let y=Z[P.id];for(let j in y){let f=y[j];for(let p in f){let u=f[p];for(let h in u)N(u[h].object),delete u[h];delete f[p]}}delete Z[P.id]}function k(P){for(let y in Z){let j=Z[y];for(let f in j){let p=j[f];if(p[P.id]===void 0)continue;let u=p[P.id];for(let h in u)N(u[h].object),delete u[h];delete p[P.id]}}}function R(P){for(let y in Z){let j=Z[y],f=P.isInstancedMesh===!0?P.id:0,p=j[f];if(p===void 0)continue;for(let u in p){let h=p[u];for(let i in h)N(h[i].object),delete h[i];delete p[u]}if(delete j[f],Object.keys(j).length===0)delete Z[y]}}function S(){if(g(),X=!0,W===K)return;W=K,q(W.object)}function g(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:Y,reset:S,resetDefaultState:g,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:R,releaseStatesOfProgram:k,initAttributes:L,enableAttribute:V,disableUnusedAttributes:M}}function $G(J,Q,$){let Z;function K(U){Z=U}function W(U,q){J.drawArrays(Z,U,q),$.update(q,Z,1)}function X(U,q,N){if(N===0)return;J.drawArraysInstanced(Z,U,q,N),$.update(q,Z,N)}function Y(U,q,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,U,0,q,0,N);let H=0;for(let F=0;F<N;F++)H+=q[F];$.update(H,Z,1)}this.setMode=K,this.render=W,this.renderInstances=X,this.renderMultiDraw=Y}function ZG(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let k=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function X(k){if(k!==M9&&Z.convert(k)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(k){let R=k===Z9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(k!==c6&&k!==A6&&!R&&Z.convert(k)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(k){if(k==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";k="mediump"}if(k==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",N=U(q);if(N!==q)s0("WebGLRenderer:",q,"not supported, using",N,"instead."),q=N;let G=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),H=$.logarithmicDepthBuffer===!0&&G===!1;if($.reversedDepthBuffer===!0&&G===!1)s0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&G===!0)s0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),E=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),V=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),w=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:U,textureFormatReadable:X,textureTypeReadable:Y,precision:q,logarithmicDepthBuffer:H,reversedDepthBuffer:G,maxTextures:F,maxVertexTextures:E,maxTextureSize:L,maxCubemapSize:V,maxAttributes:D,maxVertexUniforms:M,maxVaryings:B,maxFragmentUniforms:C,maxSamples:w,samples:A}}function KG(J){let Q=this,$=null,Z=0,K=!1,W=!1,X=new _6,Y=new J8,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(G,H){let F=G.length!==0||H||Z!==0||K;return K=H,Z=G.length,F},this.beginShadows=function(){W=!0,N(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(G,H){$=N(G,H,0)},this.setState=function(G,H,F){let{clippingPlanes:E,clipIntersection:L,clipShadows:V}=G,D=J.get(G);if(!K||E===null||E.length===0||W&&!V)if(W)N(null);else q();else{let M=W?0:Z,B=M*4,C=D.clippingState||null;U.value=C,C=N(E,H,B,F);for(let w=0;w!==B;++w)C[w]=$[w];D.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=M}};function q(){if(U.value!==$)U.value=$,U.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(G,H,F,E){let L=G!==null?G.length:0,V=null;if(L!==0){if(V=U.value,E!==!0||V===null){let D=F+L*4,M=H.matrixWorldInverse;if(Y.getNormalMatrix(M),V===null||V.length<D)V=new Float32Array(D);for(let B=0,C=F;B!==L;++B,C+=4)X.copy(G[B]).applyMatrix4(M,Y),X.normal.toArray(V,C),V[C+3]=X.constant}U.value=V,U.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,V}}var r5=256,WG=3,XG=20,LU=256,zU=16,UG=3,YG=new I,qG=new e0;class $J{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qW(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:X=YG}=K,Y=this._renderer;this._setSize(W);let U=this._allocateTarget(),q=this._getSourceTarget(!0);if(Q>0)q.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:G,autoClearDepth:H,autoClearStencil:F}=Y,E=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,E===null)J.background=Y.getClearColor(qG);let L=new rJ($,Z,q);if(L.position.copy(X),L.update(Y,J),Y.autoClear=N,Y.autoClearColor=G,Y.autoClearDepth=H,Y.autoClearStencil=F,J.background=E,Q>0)q.texture.mipmapsAutoUpdate=!0,this._blur(U,Q);return this._applyPMREM(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(r5,xJ(J))}_fromTexture(J,Q){if(J.mapping===U7||J.mapping===g9)this._setSize(J.image.length===0?r5:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=C$(J,!1,!1),$=Math.log2(J)-WG;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=C$(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=NG(),this._integrationMaterial=HG();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/zU);for(let W=0;W<=$;W++){let X=$J.lodToRoughness(W,$);if(W>$-UG)K.roughness.value=X,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let Y=X>0?Math.log2(Q)+0.5*Math.log2(6/(LU*Math.pow(X,4)))+0.5:0;Z.roughness.value=X,Z.lodBias.value=Y,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=GG();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function NG(){return ZJ("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${LU}u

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
	`)}function HG(){return ZJ("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zU}},`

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
	`)}function GG(){return ZJ("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${XG}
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
	`)}function FG(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(H,F=!1){if(H===null||H===void 0)return null;if(F)return X(H);return W(H)}function W(H){if(H&&H.isTexture){let F=H.mapping;if(F===fJ||F===yJ)if(Q.has(H)){let E=Q.get(H).texture;return Y(E,H.mapping)}else{let E=H.image;if(E&&E.height>0){let L=new I$(E.height);return L.fromEquirectangularTexture(J,H),Q.set(H,L),H.addEventListener("dispose",q),Y(L.texture,H.mapping)}else return null}}return H}function X(H){if(H&&H.isTexture&&H.isPMREMTexture!==!0){let F=H.mapping,E=F===fJ||F===yJ,L=F===U7||F===g9;if(E||L){let V=$.get(H),D=V!==void 0?V.texture.pmremVersion:0;if(H.isRenderTargetTexture&&H.pmremVersion!==D){if(Z===null)Z=new $J(J);return V=E?Z.fromEquirectangular(H,V):Z.fromCubemap(H,V),V.texture.pmremVersion=H.pmremVersion,$.set(H,V),V.texture}else if(V!==void 0)return V.texture;else{let M=H.image;if(E&&M&&M.height>0||L&&M&&U(M)){if(Z===null)Z=new $J(J);return V=E?Z.fromEquirectangular(H):Z.fromCubemap(H),V.texture.pmremVersion=H.pmremVersion,$.set(H,V),H.addEventListener("dispose",N),V.texture}else return null}}}return H}function Y(H,F){if(F===fJ)H.mapping=U7;else if(F===yJ)H.mapping=g9;return H}function U(H){let F=0,E=6;for(let L=0;L<E;L++)if(H[L]!==void 0)F++;return F===E}function q(H){let F=H.target;F.removeEventListener("dispose",q);let E=Q.get(F);if(E!==void 0)Q.delete(F),E.dispose()}function N(H){let F=H.target;F.removeEventListener("dispose",N);let E=$.get(F);if(E!==void 0)$.delete(F),E.dispose()}function G(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:G}}function EG(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)Q9("WebGLRenderer: "+Z+" extension not supported.");return K}}}function DG(J,Q,$,Z){let K={},W=new WeakMap,X=new FinalizationRegistry((E)=>delete K[E]);function Y(E){U(E.target)}function U(E){if(E.index!==null)Q.remove(E.index);for(let V in E.attributes)Q.remove(E.attributes[V]);E.removeEventListener("dispose",Y),delete K[E.id],X.unregister(E);let L=W.get(E);if(L)Q.remove(L),W.delete(E);if(Z.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;$.memory.geometries--}function q(E,L){if(K[L.id]!==void 0)return L;return L.addEventListener("dispose",Y),K[L.id]=new WeakRef(L),X.register(L,L.id,L),$.memory.geometries++,L}function N(E){let L=E.attributes;for(let V in L)Q.update(L[V],J.ARRAY_BUFFER)}function G(E){let L=E.index,V=E.attributes.position,D=0;if(V===void 0)return;let M=L!==null?L.count:V.count-1,C=new(V.count>=65535?dJ:uJ)(Math.ceil(M/3)*6,1),w=C.array;if(L!==null){let k=L.array;D=L.version;for(let R=0,S=0;R<M;R+=3){let g=k[R+0],P=k[R+1],y=k[R+2];w[S++]=g,w[S++]=P,w[S++]=P,w[S++]=y,w[S++]=y,w[S++]=g}}else{D=V.version;for(let k=0,R=0;k<M;k+=3){let S=k+0,g=k+1,P=k+2;w[R++]=S,w[R++]=g,w[R++]=g,w[R++]=P,w[R++]=P,w[R++]=S}}C.version=D;let A=W.get(E);if(A)Q.remove(A);W.set(E,C)}function H(E){let L=W.get(E);if(L){let V=E.index;if(V!==null){if(L.version<V.version)G(E)}}else G(E);return W.get(E)}function F(){for(let E in K){let L=K[E].deref();if(L!==void 0)U(L)}}return{get:q,update:N,getWireframeAttribute:H,dispose:F}}function VG(J,Q,$){let Z;function K(G){Z=G}let W,X;function Y(G){W=G.type,X=G.bytesPerElement}function U(G,H){J.drawElements(Z,H,W,G*X),$.update(H,Z,1)}function q(G,H,F){if(F===0)return;J.drawElementsInstanced(Z,H,W,G*X,F),$.update(H,Z,F)}function N(G,H,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,H,0,W,G,0,F);let L=0;for(let V=0;V<F;V++)L+=H[V];$.update(L,Z,1)}this.setMode=K,this.setIndex=Y,this.render=U,this.renderInstances=q,this.renderMultiDraw=N}function kG(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,X,Y){switch($.calls++,X){case J.TRIANGLES:$.triangles+=Y*(W/3);break;case J.LINES:$.lines+=Y*(W/2);break;case J.LINE_STRIP:$.lines+=Y*(W-1);break;case J.LINE_LOOP:$.lines+=Y*W;break;case J.POINTS:$.points+=Y*W;break;default:c0("WebGLInfo: Unknown draw mode:",X);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function LG(J,Q,$){let Z=new WeakMap,K=new j8;function W(X,Y,U){let q=X.morphTargetInfluences,N=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,G=N!==void 0?N.length:0,H=Z.get(Y);if(H===void 0||H.count!==G){let S=function(){k.dispose(),Z.delete(Y),Y.removeEventListener("dispose",S)};if(H!==void 0)H.texture.dispose();let F=Y.morphAttributes.position!==void 0,E=Y.morphAttributes.normal!==void 0,L=Y.morphAttributes.color!==void 0,V=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],M=Y.morphAttributes.color||[],B=0;if(F===!0)B=1;if(E===!0)B=2;if(L===!0)B=3;let C=Y.attributes.position.count*B,w=1;if(C>Q.maxTextureSize)w=Math.ceil(C/Q.maxTextureSize),C=Q.maxTextureSize;let A=new Float32Array(C*w*4*G),k=new J$(A,C,w,G);k.type=A6,k.needsUpdate=!0;let R=B*4;for(let g=0;g<G;g++){let P=V[g],y=D[g],j=M[g],f=C*w*4*g;for(let p=0;p<P.count;p++){let u=p*R;if(F===!0)K.fromBufferAttribute(P,p),A[f+u+0]=K.x,A[f+u+1]=K.y,A[f+u+2]=K.z,A[f+u+3]=0;if(E===!0)K.fromBufferAttribute(y,p),A[f+u+4]=K.x,A[f+u+5]=K.y,A[f+u+6]=K.z,A[f+u+7]=0;if(L===!0)K.fromBufferAttribute(j,p),A[f+u+8]=K.x,A[f+u+9]=K.y,A[f+u+10]=K.z,A[f+u+11]=j.itemSize===4?K.w:1}}H={count:G,texture:k,size:new r(C,w)},Z.set(Y,H),Y.addEventListener("dispose",S)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let F=0;for(let L=0;L<q.length;L++)F+=q[L];let E=Y.morphTargetsRelative?1:1-F;U.getUniforms().setValue(J,"morphTargetBaseInfluence",E),U.getUniforms().setValue(J,"morphTargetInfluences",q)}U.getUniforms().setValue(J,"morphTargetsTexture",H.texture,$),U.getUniforms().setValue(J,"morphTargetsTextureSize",H.size)}return{update:W}}function zG(J,Q,$,Z,K){let W=new WeakMap;function X(q){let N=K.render.frame,G=q.geometry,H=Q.get(q,G);if(W.get(H)!==N)Q.update(H),W.set(H,N);if(q.isInstancedMesh){if(q.hasEventListener("dispose",U)===!1)q.addEventListener("dispose",U);if(W.get(q)!==N){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);W.set(q,N)}}if(q.isSkinnedMesh){let F=q.skeleton;if(W.get(F)!==N)F.update(),W.set(F,N)}return H}function Y(){W=new WeakMap}function U(q){let N=q.target;if(N.removeEventListener("dispose",U),Z.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:X,dispose:Y}}var OG={[jZ]:"LINEAR_TONE_MAPPING",[vZ]:"REINHARD_TONE_MAPPING",[fZ]:"CINEON_TONE_MAPPING",[vJ]:"ACES_FILMIC_TONE_MAPPING",[hZ]:"AGX_TONE_MAPPING",[bZ]:"NEUTRAL_TONE_MAPPING",[yZ]:"CUSTOM_TONE_MAPPING"};function RG(J,Q,$,Z,K,W){let X=new j6(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,U=null,q=null,N=new x8;N.setAttribute("position",new k8([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new k8([0,2,0,0,2,0],2));let G=new dK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),H=new $0(N,G),F=new z$(-1,1,1,-1,0,1),E=null,L=null,V=!1,D,M=null,B=[],C=!1,w=performance.now();this.setSize=function(A,k){if(X.setSize(A,k),Y!==null)Y.setSize(A,k);if(U!==null)U.setSize(A,k);for(let R=0;R<B.length;R++){let S=B[R];if(S.setSize)S.setSize(A,k)}},this.setEffects=function(A){B=A,C=B.length>0&&B[0].isRenderPass===!0;let{width:k,height:R}=X;if(B.length>0&&Y===null)Y=new j6(k,R,{type:Z9,depthBuffer:!1,stencilBuffer:!1}),U=new j6(k,R,{type:Z9,depthBuffer:!1,stencilBuffer:!1});let S=K===!0&&B.some((g)=>g.needsDepthTexture===!0);if(S!==(X.depthTexture!==null)){if(S===!0&&q===null){if(q=new l9(k,R),W===!0)q.format=B9,q.type=Y7}X.dispose(),X.depthTexture=S?q:null,X.resolveDepthBuffer=S,X.storeMultisampledDepthBuffer=S}for(let g=0;g<B.length;g++){let P=B[g];if(P.setSize)P.setSize(k,R);if(S&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(q)}},this.begin=function(A,k){if(V)return!1;if(A.toneMapping===$9&&B.length===0)return!1;if(M=k,k!==null){let{width:R,height:S}=k;if(X.width!==R||X.height!==S)this.setSize(R,S)}if(C===!1)A.setRenderTarget(X);return D=A.toneMapping,A.toneMapping=$9,!0},this.hasRenderPass=function(){return C},this.end=function(A){A.toneMapping=D,V=!0;let k=performance.now(),R=(k-w)/1000;w=k;let S=X,g=Y;for(let P=0;P<B.length;P++){let y=B[P];if(y.enabled===!1)continue;if(y.render(A,g,S,R),y.needsSwap!==!1)S=g,g=g===Y?U:Y}if(E!==A.outputColorSpace||L!==A.toneMapping){if(E=A.outputColorSpace,L=A.toneMapping,G.defines={},D8.getTransfer(E)===T8)G.defines.SRGB_TRANSFER="";let P=OG[L];if(P)G.defines[P]="";G.needsUpdate=!0}G.uniforms.tDiffuse.value=S.texture,A.setRenderTarget(M),A.render(H,F),M=null,V=!1},this.isCompositing=function(){return V},this.dispose=function(){if(X.dispose(),Y!==null)Y.dispose();if(U!==null)U.dispose();if(q!==null)q.dispose();N.dispose(),G.dispose()}}var OU=new $6,RU=new l9(1,1),MU=new Y$(1),BU=new J$,PU=new fK,CU=new U$,t5=[],e5=[],JU=new Float32Array(16),QU=new Float32Array(9),$U=new Float32Array(4);function KJ(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=t5[K];if(W===void 0)W=new Float32Array(K),t5[K]=W;if(Q!==0){Z.toArray(W,0);for(let X=1,Y=0;X!==Q;++X)Y+=$,J[X].toArray(W,Y)}return W}function i8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function o8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function _$(J,Q){let $=e5[Q];if($===void 0)$=new Int32Array(Q),e5[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function MG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function BG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(i8($,Q))return;J.uniform2fv(this.addr,Q),o8($,Q)}}function PG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(i8($,Q))return;J.uniform3fv(this.addr,Q),o8($,Q)}}function CG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(i8($,Q))return;J.uniform4fv(this.addr,Q),o8($,Q)}}function IG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(i8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),o8($,Q)}else{if(i8($,Z))return;$U.set(Z),J.uniformMatrix2fv(this.addr,!1,$U),o8($,Z)}}function _G(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(i8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),o8($,Q)}else{if(i8($,Z))return;QU.set(Z),J.uniformMatrix3fv(this.addr,!1,QU),o8($,Z)}}function wG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(i8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),o8($,Q)}else{if(i8($,Z))return;JU.set(Z),J.uniformMatrix4fv(this.addr,!1,JU),o8($,Z)}}function AG(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function TG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(i8($,Q))return;J.uniform2iv(this.addr,Q),o8($,Q)}}function SG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(i8($,Q))return;J.uniform3iv(this.addr,Q),o8($,Q)}}function jG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(i8($,Q))return;J.uniform4iv(this.addr,Q),o8($,Q)}}function vG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function fG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(i8($,Q))return;J.uniform2uiv(this.addr,Q),o8($,Q)}}function yG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(i8($,Q))return;J.uniform3uiv(this.addr,Q),o8($,Q)}}function hG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(i8($,Q))return;J.uniform4uiv(this.addr,Q),o8($,Q)}}function w$(J){if(J.version===0)J.compareFunction=IK,J.needsUpdate=!0;return J}function bG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=w$(RU);else W=OU;$.setTexture2D(Q||W,K)}function xG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||PU,K)}function gG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=w$(MU);else W=CU;$.setTextureCube(Q||W,K)}function pG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||BU,K)}function mG(J){switch(J){case 5126:return MG;case 35664:return BG;case 35665:return PG;case 35666:return CG;case 35674:return IG;case 35675:return _G;case 35676:return wG;case 5124:case 35670:return AG;case 35667:case 35671:return TG;case 35668:case 35672:return SG;case 35669:case 35673:return jG;case 5125:return vG;case 36294:return fG;case 36295:return yG;case 36296:return hG;case 35678:case 36198:case 36298:case 36306:case 35682:return bG;case 35679:case 36299:case 36307:return xG;case 35680:case 36300:case 36308:case 36293:return gG;case 36289:case 36303:case 36311:case 36292:return pG}}function uG(J,Q){J.uniform1fv(this.addr,Q)}function dG(J,Q){let $=KJ(Q,this.size,2);J.uniform2fv(this.addr,$)}function lG(J,Q){let $=KJ(Q,this.size,3);J.uniform3fv(this.addr,$)}function cG(J,Q){let $=KJ(Q,this.size,4);J.uniform4fv(this.addr,$)}function nG(J,Q){let $=KJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function sG(J,Q){let $=KJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function iG(J,Q){let $=KJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function oG(J,Q){J.uniform1iv(this.addr,Q)}function aG(J,Q){J.uniform2iv(this.addr,Q)}function rG(J,Q){J.uniform3iv(this.addr,Q)}function tG(J,Q){J.uniform4iv(this.addr,Q)}function eG(J,Q){J.uniform1uiv(this.addr,Q)}function JF(J,Q){J.uniform2uiv(this.addr,Q)}function QF(J,Q){J.uniform3uiv(this.addr,Q)}function $F(J,Q){J.uniform4uiv(this.addr,Q)}function ZF(J,Q,$){let Z=this.cache,K=Q.length,W=_$($,K);if(!i8(Z,W))J.uniform1iv(this.addr,W),o8(Z,W);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=w$(RU);else X=OU;for(let Y=0;Y!==K;++Y)$.setTexture2D(Q[Y]||X,W[Y])}function KF(J,Q,$){let Z=this.cache,K=Q.length,W=_$($,K);if(!i8(Z,W))J.uniform1iv(this.addr,W),o8(Z,W);for(let X=0;X!==K;++X)$.setTexture3D(Q[X]||PU,W[X])}function WF(J,Q,$){let Z=this.cache,K=Q.length,W=_$($,K);if(!i8(Z,W))J.uniform1iv(this.addr,W),o8(Z,W);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=w$(MU);else X=CU;for(let Y=0;Y!==K;++Y)$.setTextureCube(Q[Y]||X,W[Y])}function XF(J,Q,$){let Z=this.cache,K=Q.length,W=_$($,K);if(!i8(Z,W))J.uniform1iv(this.addr,W),o8(Z,W);for(let X=0;X!==K;++X)$.setTexture2DArray(Q[X]||BU,W[X])}function UF(J){switch(J){case 5126:return uG;case 35664:return dG;case 35665:return lG;case 35666:return cG;case 35674:return nG;case 35675:return sG;case 35676:return iG;case 5124:case 35670:return oG;case 35667:case 35671:return aG;case 35668:case 35672:return rG;case 35669:case 35673:return tG;case 5125:return eG;case 36294:return JF;case 36295:return QF;case 36296:return $F;case 35678:case 36198:case 36298:case 36306:case 35682:return ZF;case 35679:case 36299:case 36307:return KF;case 35680:case 36300:case 36308:case 36293:return WF;case 36289:case 36303:case 36311:case 36292:return XF}}class IU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=mG(Q.type)}}class _U{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=UF(Q.type)}}class wU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let X=Z[K];X.setValue(J,Q[X.id],$)}}}var XW=/(\w+)(\])?(\[|\.)?/g;function ZU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function YF(J,Q,$){let Z=J.name,K=Z.length;XW.lastIndex=0;while(!0){let W=XW.exec(Z),X=XW.lastIndex,Y=W[1],U=W[2]==="]",q=W[3];if(U)Y=Y|0;if(q===void 0||q==="["&&X+2===K){ZU($,q===void 0?new IU(Y,J,Q):new _U(Y,J,Q));break}else{let G=$.map[Y];if(G===void 0)G=new wU(Y),ZU($,G);$=G}}}class QQ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let X=J.getActiveUniform(Q,W),Y=J.getUniformLocation(Q,X.name);YF(X,Y,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let X=Q[K],Y=$[X.id];if(Y.needsUpdate!==!1)X.setValue(J,Y.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function KU(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var qF=37297,NF=0;function HF(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let X=K;X<W;X++){let Y=X+1;Z.push(`${Y===Q?">":" "} ${Y}: ${$[X]}`)}return Z.join(`
`)}var WU=new J8;function GF(J){D8._getMatrix(WU,D8.workingColorSpace,J);let Q=`mat3( ${WU.elements.map(($)=>$.toFixed(4))} )`;switch(D8.getTransfer(J)){case BK:return[Q,"LinearTransferOETF"];case T8:return[Q,"sRGBTransferOETF"];default:return s0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function XU(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let X=/ERROR: 0:(\d+)/.exec(W);if(X){let Y=parseInt(X[1]);return $.toUpperCase()+`

`+W+`

`+HF(J.getShaderSource(Q),Y)}else return W}function FF(J,Q){let $=GF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var EF={[jZ]:"Linear",[vZ]:"Reinhard",[fZ]:"Cineon",[vJ]:"ACESFilmic",[hZ]:"AgX",[bZ]:"Neutral",[yZ]:"Custom"};function DF(J,Q){let $=EF[Q];if($===void 0)return s0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var P$=new I;function VF(){D8.getLuminanceCoefficients(P$);let J=P$.x.toFixed(4),Q=P$.y.toFixed(4),$=P$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function kF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(JQ).join(`
`)}function LF(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function zF(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),X=W.name,Y=1;if(W.type===J.FLOAT_MAT2)Y=2;if(W.type===J.FLOAT_MAT3)Y=3;if(W.type===J.FLOAT_MAT4)Y=4;$[X]={type:W.type,location:J.getAttribLocation(Q,X),locationSize:Y}}return $}function JQ(J){return J!==""}function UU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function YU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var OF=/^[ \t]*#include +<([\w\d./]+)>/gm;function YW(J){return J.replace(OF,RF)}function RF(J,Q){let $=X8[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return YW($)}var MF=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qU(J){return J.replace(MF,BF)}function BF(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function NU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var PF={[W7]:"SHADOWMAP_TYPE_PCF",[s7]:"SHADOWMAP_TYPE_VSM"};function CF(J){return PF[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IF={[g9]:"ENVMAP_MODE_REFRACTION"};function _F(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return IF[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wF={[G5]:"ENVMAP_BLENDING_MULTIPLY",[F5]:"ENVMAP_BLENDING_MIX",[E5]:"ENVMAP_BLENDING_ADD"};function AF(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return wF[J.combine]||"ENVMAP_BLENDING_NONE"}function TF(J,Q,$,Z){let K=J.getContext(),W=$.defines,X=$.vertexShader,Y=$.fragmentShader,U=CF($),q=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=_F($),G=AF($),H=kF($),F=LF(W),E=K.createProgram(),L,V,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(JQ).join(`
`),L.length>0)L+=`
`;if(V=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(JQ).join(`
`),V.length>0)V+=`
`}else L=[NU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(JQ).join(`
`),V=[NU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+N:"",$.envMap?"#define "+G:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==$9?"#define TONE_MAPPING":"",$.toneMapping!==$9?X8.tonemapping_pars_fragment:"",$.toneMapping!==$9?DF("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",X8.colorspace_pars_fragment,FF("linearToOutputTexel",$.outputColorSpace),VF(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(JQ).join(`
`);if(X=YW(X),X=UU(X,$),X=YU(X,$),Y=YW(Y),Y=UU(Y,$),Y=YU(Y,$),X=qU(X),Y=qU(Y),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,L=[H,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,V=["#define varying in",$.glslVersion===_K?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===_K?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+V;let M=D+L+X,B=D+V+Y,C=KU(K,K.VERTEX_SHADER,M),w=KU(K,K.FRAGMENT_SHADER,B);if(K.attachShader(E,C),K.attachShader(E,w),$.index0AttributeName!==void 0)K.bindAttribLocation(E,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(E,0,"position");K.linkProgram(E);function A(g){if(J.debug.checkShaderErrors){let P=K.getProgramInfoLog(E)||"",y=K.getShaderInfoLog(C)||"",j=K.getShaderInfoLog(w)||"",f=P.trim(),p=y.trim(),u=j.trim(),h=!0,i=!0;if(K.getProgramParameter(E,K.LINK_STATUS)===!1)if(h=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,E,C,w);else{let m=XU(K,C,"vertex"),n=XU(K,w,"fragment");c0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(E,K.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+f+`
`+m+`
`+n)}else if(f!=="")s0("WebGLProgram: Program Info Log:",f);else if(p===""||u==="")i=!1;if(i)g.diagnostics={runnable:h,programLog:f,vertexShader:{log:p,prefix:L},fragmentShader:{log:u,prefix:V}}}K.deleteShader(C),K.deleteShader(w),k=new QQ(K,E),R=zF(K,E)}let k;this.getUniforms=function(){if(k===void 0)A(this);return k};let R;this.getAttributes=function(){if(R===void 0)A(this);return R};let S=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=K.getProgramParameter(E,qF);return S},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(E),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=NF++,this.cacheKey=Q,this.usedTimes=1,this.program=E,this.vertexShader=C,this.fragmentShader=w,this}var SF=0;class AU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new TU(J),Q.set(J,$);return $}}class TU{constructor(J){this.id=SF++,this.code=J,this.usedTimes=0}}function jF(J){return J===N7||J===rQ||J===tQ}function vF(J,Q,$,Z,K,W){let X=new pJ,Y=new AU,U=new Set,q=[],N=new Map,G=Z.logarithmicDepthBuffer,H={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(k){if(U.add(k),k===0)return"uv";return`uv${k}`}function E(k,R,S,g,P,y){let j=g.fog,f=P.geometry,p=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?g.environment:null,u=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,h=Q.get(k.envMap||p,u),i=H[k.type],m=Z.precision;if(k.precision!==null){if(m=Z.getMaxPrecision(k.precision),m!==k.precision)s0("WebGLProgram.getParameters:",k.precision,"not supported, using",m,"instead.")}let n=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,N0=n!==void 0?n.length:0,q0=0;if(f.morphAttributes.position!==void 0)q0=1;if(f.morphAttributes.normal!==void 0)q0=2;if(f.morphAttributes.color!==void 0)q0=3;let s,Q0,C0,v0;if(i){let B0=Y9[i];s=B0.vertexShader,Q0=B0.fragmentShader}else{s=k.vertexShader,Q0=k.fragmentShader;let B0=Y.getVertexShaderStage(k),q8=Y.getFragmentShaderStage(k);Y.update(k,B0,q8),C0=B0.id,v0=q8.id}let p0=J.getRenderTarget(),w0=J.state.buffers.depth.getReversed(),L8=P.isInstancedMesh===!0,W8=P.isBatchedMesh===!0,n0=!!k.map,V8=!!k.matcap,W0=!!h,G0=W0&&h.isPMREMTexture===!0,E0=!!k.aoMap,A0=!!k.lightMap,T0=!!k.bumpMap&&k.wireframe===!1,m0=!!k.normalMap,g0=!!k.displacementMap,N8=!!k.emissiveMap,Y8=!!k.metalnessMap,M8=!!k.roughnessMap,x=k.anisotropy>0,c8=k.clearcoat>0,$8=k.diffuseRoughness>0,g8=k.dispersion>0,k0=k.retroreflectivity>0,I8=k.iridescence>0,i0=k.sheen>0,r0=k.transmission>0,n8=x&&!!k.anisotropyMap,_=c8&&!!k.clearcoatMap,z=c8&&!!k.clearcoatNormalMap,d=c8&&!!k.clearcoatRoughnessMap,U0=$8&&!!k.diffuseRoughnessMap,J0=I8&&!!k.iridescenceMap,F0=I8&&!!k.iridescenceThicknessMap,L0=i0&&!!k.sheenColorMap,a=i0&&!!k.sheenRoughnessMap,e=!!k.specularMap,V0=!!k.specularColorMap,u0=!!k.specularIntensityMap,v=r0&&!!k.transmissionMap,t=r0&&!!k.thicknessMap,X0=!!k.gradientMap,H0=!!k.alphaMap,M0=k.alphaTest>0,I0=!!k.alphaHash,S0=!!k.extensions,D0=$9;if(k.toneMapped){if(p0===null||p0.isXRRenderTarget===!0)D0=J.toneMapping}let K8=G0?h.isCompressedCubeTexture?h.image[0].mipmaps:h.mipmaps:null,x0={shaderID:i,shaderType:k.type,shaderName:k.name,vertexShader:s,fragmentShader:Q0,defines:k.defines,customVertexShaderID:C0,customFragmentShaderID:v0,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:m,batching:W8,batchingColor:W8&&P._colorsTexture!==null,instancing:L8,instancingColor:L8&&P.instanceColor!==null,instancingMorph:L8&&P.morphTexture!==null,outputColorSpace:p0===null?J.outputColorSpace:p0.isXRRenderTarget===!0?p0.texture.colorSpace:D8.workingColorSpace,alphaToCoverage:!!k.alphaToCoverage,map:n0,matcap:V8,envMap:W0,envMapMode:W0&&h.mapping,envMapPMREM:G0,envMapMaxLod:G0?K8.length-1:null,envMapSize:G0?K8[0].width:null,aoMap:E0,lightMap:A0,bumpMap:T0,normalMap:m0,displacementMap:g0,emissiveMap:N8,normalMapObjectSpace:m0&&k.normalMapType===P5,normalMapTangentSpace:m0&&k.normalMapType===RK,packedNormalMap:m0&&k.normalMapType===RK&&jF(k.normalMap.format),metalnessMap:Y8,roughnessMap:M8,anisotropy:x,anisotropyMap:n8,clearcoat:c8,clearcoatMap:_,clearcoatNormalMap:z,clearcoatRoughnessMap:d,diffuseRoughness:$8,diffuseRoughnessMap:U0,dispersion:g8,retroreflection:k0,iridescence:I8,iridescenceMap:J0,iridescenceThicknessMap:F0,sheen:i0,sheenColorMap:L0,sheenRoughnessMap:a,specularMap:e,specularColorMap:V0,specularIntensityMap:u0,transmission:r0,transmissionMap:v,thicknessMap:t,gradientMap:X0,opaque:k.transparent===!1&&k.blending===jJ&&k.alphaToCoverage===!1,alphaMap:H0,alphaTest:M0,alphaHash:I0,combine:k.combine,mapUv:n0&&F(k.map.channel),aoMapUv:E0&&F(k.aoMap.channel),lightMapUv:A0&&F(k.lightMap.channel),bumpMapUv:T0&&F(k.bumpMap.channel),normalMapUv:m0&&F(k.normalMap.channel),displacementMapUv:g0&&F(k.displacementMap.channel),emissiveMapUv:N8&&F(k.emissiveMap.channel),metalnessMapUv:Y8&&F(k.metalnessMap.channel),roughnessMapUv:M8&&F(k.roughnessMap.channel),anisotropyMapUv:n8&&F(k.anisotropyMap.channel),clearcoatMapUv:_&&F(k.clearcoatMap.channel),clearcoatNormalMapUv:z&&F(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:d&&F(k.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U0&&F(k.diffuseRoughnessMap.channel),iridescenceMapUv:J0&&F(k.iridescenceMap.channel),iridescenceThicknessMapUv:F0&&F(k.iridescenceThicknessMap.channel),sheenColorMapUv:L0&&F(k.sheenColorMap.channel),sheenRoughnessMapUv:a&&F(k.sheenRoughnessMap.channel),specularMapUv:e&&F(k.specularMap.channel),specularColorMapUv:V0&&F(k.specularColorMap.channel),specularIntensityMapUv:u0&&F(k.specularIntensityMap.channel),transmissionMapUv:v&&F(k.transmissionMap.channel),thicknessMapUv:t&&F(k.thicknessMap.channel),alphaMapUv:H0&&F(k.alphaMap.channel),vertexTangents:!!f.attributes.tangent&&(m0||x),vertexNormals:!!f.attributes.normal,vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!f.attributes.color&&f.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!f.attributes.uv&&(n0||H0),fog:!!j,useFog:k.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:k.wireframe===!1&&(k.flatShading===!0||f.attributes.normal===void 0&&m0===!1&&(k.isMeshLambertMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isMeshPhysicalMaterial)),sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:G,reversedDepthBuffer:w0,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:f.attributes.position!==void 0,morphTargets:f.morphAttributes.position!==void 0,morphNormals:f.morphAttributes.normal!==void 0,morphColors:f.morphAttributes.color!==void 0,morphTargetsCount:N0,morphTextureStride:q0,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:y.filter((B0)=>B0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:k.dithering,shadowMapEnabled:J.shadowMap.enabled&&S.length>0,shadowMapType:J.shadowMap.type,toneMapping:D0,decodeVideoTexture:n0&&k.map.isVideoTexture===!0&&D8.getTransfer(k.map.colorSpace)===T8,decodeVideoTextureEmissive:N8&&k.emissiveMap.isVideoTexture===!0&&D8.getTransfer(k.emissiveMap.colorSpace)===T8,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===Q6,flipSided:k.side===N6,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:S0&&k.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(S0&&k.extensions.multiDraw===!0||W8)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return x0.vertexUv1s=U.has(1),x0.vertexUv2s=U.has(2),x0.vertexUv3s=U.has(3),U.clear(),x0}function L(k){let R=[];if(k.shaderID)R.push(k.shaderID);else R.push(k.customVertexShaderID),R.push(k.customFragmentShaderID);if(k.defines!==void 0)for(let S in k.defines)R.push(S),R.push(k.defines[S]);if(k.isRawShaderMaterial===!1)V(R,k),D(R,k);return R.push(k.customProgramCacheKey),R.join()}function V(k,R){k.push(R.precision),k.push(R.outputColorSpace),k.push(R.envMapMode),k.push(R.envMapPMREM),k.push(R.envMapMaxLod),k.push(R.envMapSize),k.push(R.mapUv),k.push(R.alphaMapUv),k.push(R.lightMapUv),k.push(R.aoMapUv),k.push(R.bumpMapUv),k.push(R.normalMapUv),k.push(R.displacementMapUv),k.push(R.emissiveMapUv),k.push(R.metalnessMapUv),k.push(R.roughnessMapUv),k.push(R.anisotropyMapUv),k.push(R.clearcoatMapUv),k.push(R.clearcoatNormalMapUv),k.push(R.clearcoatRoughnessMapUv),k.push(R.diffuseRoughnessMapUv),k.push(R.iridescenceMapUv),k.push(R.iridescenceThicknessMapUv),k.push(R.sheenColorMapUv),k.push(R.sheenRoughnessMapUv),k.push(R.specularMapUv),k.push(R.specularColorMapUv),k.push(R.specularIntensityMapUv),k.push(R.transmissionMapUv),k.push(R.thicknessMapUv),k.push(R.combine),k.push(R.fogExp2),k.push(R.sizeAttenuation),k.push(R.morphTargetsCount),k.push(R.numSunLights),k.push(R.numDirLights),k.push(R.numPointLights),k.push(R.numSpotLights),k.push(R.numSpotLightMaps),k.push(R.numHemiLights),k.push(R.numRectAreaLights),k.push(R.numSunLightShadows),k.push(R.numDirLightShadows),k.push(R.numPointLightShadows),k.push(R.numSpotLightShadows),k.push(R.numSpotLightShadowsWithMaps),k.push(R.numLightProbeGrids),k.push(R.shadowMapType),k.push(R.toneMapping),k.push(R.numClippingPlanes),k.push(R.numClipIntersection),k.push(R.depthPacking)}function D(k,R){if(X.disableAll(),R.instancing)X.enable(0);if(R.instancingColor)X.enable(1);if(R.instancingMorph)X.enable(2);if(R.matcap)X.enable(3);if(R.envMap)X.enable(4);if(R.normalMapObjectSpace)X.enable(5);if(R.normalMapTangentSpace)X.enable(6);if(R.clearcoat)X.enable(7);if(R.iridescence)X.enable(8);if(R.alphaTest)X.enable(9);if(R.vertexColors)X.enable(10);if(R.vertexAlphas)X.enable(11);if(R.vertexUv1s)X.enable(12);if(R.vertexUv2s)X.enable(13);if(R.vertexUv3s)X.enable(14);if(R.vertexTangents)X.enable(15);if(R.anisotropy)X.enable(16);if(R.alphaHash)X.enable(17);if(R.batching)X.enable(18);if(R.dispersion)X.enable(19);if(R.retroreflection)X.enable(24);if(R.diffuseRoughness)X.enable(25);if(R.batchingColor)X.enable(20);if(R.gradientMap)X.enable(21);if(R.packedNormalMap)X.enable(22);if(R.vertexNormals)X.enable(23);if(k.push(X.mask),X.disableAll(),R.fog)X.enable(0);if(R.useFog)X.enable(1);if(R.flatShading)X.enable(2);if(R.logarithmicDepthBuffer)X.enable(3);if(R.reversedDepthBuffer)X.enable(4);if(R.skinning)X.enable(5);if(R.morphTargets)X.enable(6);if(R.morphNormals)X.enable(7);if(R.morphColors)X.enable(8);if(R.premultipliedAlpha)X.enable(9);if(R.shadowMapEnabled)X.enable(10);if(R.doubleSided)X.enable(11);if(R.flipSided)X.enable(12);if(R.useDepthPacking)X.enable(13);if(R.dithering)X.enable(14);if(R.transmission)X.enable(15);if(R.sheen)X.enable(16);if(R.opaque)X.enable(17);if(R.pointsUvs)X.enable(18);if(R.decodeVideoTexture)X.enable(19);if(R.decodeVideoTextureEmissive)X.enable(20);if(R.alphaToCoverage)X.enable(21);if(R.numLightProbeGrids>0)X.enable(22);if(R.hasPositionAttribute)X.enable(23);k.push(X.mask)}function M(k){let R=H[k.type],S;if(R){let g=Y9[R];S=m5.clone(g.uniforms)}else S=k.uniforms;return S}function B(k,R){let S=N.get(R);if(S!==void 0)++S.usedTimes;else S=new TF(J,R,k,K),q.push(S),N.set(R,S);return S}function C(k){if(--k.usedTimes===0){let R=q.indexOf(k);q[R]=q[q.length-1],q.pop(),N.delete(k.cacheKey),k.destroy()}}function w(k){Y.remove(k)}function A(){Y.dispose()}return{getParameters:E,getProgramCacheKey:L,getUniforms:M,acquireProgram:B,releaseProgram:C,releaseShaderCache:w,programs:q,dispose:A}}function fF(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let Y=J.get(X);if(Y===void 0)Y={},J.set(X,Y);return Y}function Z(X){J.delete(X)}function K(X,Y,U){J.get(X)[Y]=U}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function yF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function HU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function GU(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function X(H){let F=0;if(H.isInstancedMesh)F+=2;if(H.isSkinnedMesh)F+=1;return F}function Y(H,F,E,L,V,D){let M=J[Q];if(M===void 0)M={id:H.id,object:H,geometry:F,material:E,materialVariant:X(H),groupOrder:L,renderOrder:H.renderOrder,z:V,group:D},J[Q]=M;else M.id=H.id,M.object=H,M.geometry=F,M.material=E,M.materialVariant=X(H),M.groupOrder=L,M.renderOrder=H.renderOrder,M.z=V,M.group=D;return Q++,M}function U(H,F,E,L,V,D,M){if(M.reversedDepth===!0)V=-V;let B=Y(H,F,E,L,V,D);if(E.transmission>0)Z.push(B);else if(E.transparent===!0)K.push(B);else $.push(B)}function q(H,F,E,L,V,D){let M=Y(H,F,E,L,V,D);if(E.transmission>0)Z.unshift(M);else if(E.transparent===!0)K.unshift(M);else $.unshift(M)}function N(H,F){if($.length>1)$.sort(H||yF);if(Z.length>1)Z.sort(F||HU);if(K.length>1)K.sort(F||HU)}function G(){for(let H=Q,F=J.length;H<F;H++){let E=J[H];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:U,unshift:q,finish:G,sort:N}}function hF(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),X;if(W===void 0)X=new GU,J.set(Z,[X]);else if(K>=W.length)X=new GU,W.push(X);else X=W[K];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function bF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new I,color:new e0};break;case"SpotLight":$={position:new I,direction:new I,color:new e0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new I,color:new e0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new I,skyColor:new e0,groundColor:new e0};break;case"RectAreaLight":$={color:new e0,position:new I,halfWidth:new I,halfHeight:new I};break}return J[Q.id]=$,$}}}function xF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var gF=0;function pF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function mF(J){let Q=new bF,$=xF(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new I,W=new z8,X=new z8;function Y(q){let N=0,G=0,H=0,F=0,E=0,L=0,V=0,D=0,M=0,B=0,C=0,w=0,A=0,k=0,R=0,S=0;q.sort(pF);for(let P=0,y=q.length;P<y;P++){let j=q[P],f=j.color,p=j.intensity,u=j.distance,h=null;if(j.shadow&&j.shadow.map)if(j.shadow.map.texture.format===N7)h=j.shadow.map.texture;else h=j.shadow.map.depthTexture||j.shadow.map.texture;if(j.isAmbientLight)N+=f.r*p,G+=f.g*p,H+=f.b*p;else if(j.isSunLight){let i=Q.get(j);if(i.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let m=j.shadow,n=$.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize.copy(m.mapSize).multiply(m.getFrameExtents()),Z.sunShadow[E]=n,Z.sunShadowMap[E]=h;let N0=m.getViewportCount();for(let q0=0;q0<N0;q0++)Z.sunShadowMatrix[L+q0]=m.getMatrix(q0),Z.sunShadowCascade[L+q0]=m._cascadeData[q0];L+=N0,E++}Z.sun[F]=i,F++}else if(j.isDirectionalLight){let i=Q.get(j);if(i.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let m=j.shadow,n=$.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,Z.directionalShadow[V]=n,Z.directionalShadowMap[V]=h,Z.directionalShadowMatrix[V]=j.shadow.matrix,w++}Z.directional[V]=i,V++}else if(j.isSpotLight){let i=Q.get(j);i.position.setFromMatrixPosition(j.matrixWorld),i.color.copy(f).multiplyScalar(p),i.distance=u,i.coneCos=Math.cos(j.angle),i.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),i.decay=j.decay,Z.spot[M]=i;let m=j.shadow;if(j.map){if(Z.spotLightMap[R]=j.map,R++,m.updateMatrices(j),j.castShadow)S++}if(Z.spotLightMatrix[M]=m.matrix,j.castShadow){let n=$.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,Z.spotShadow[M]=n,Z.spotShadowMap[M]=h,k++}M++}else if(j.isRectAreaLight){let i=Q.get(j);i.color.copy(f).multiplyScalar(p),i.halfWidth.set(j.width*0.5,0,0),i.halfHeight.set(0,j.height*0.5,0),Z.rectArea[B]=i,B++}else if(j.isPointLight){let i=Q.get(j);if(i.color.copy(j.color).multiplyScalar(j.intensity),i.distance=j.distance,i.decay=j.decay,j.castShadow){let m=j.shadow,n=$.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,n.shadowCameraNear=m.camera.near,n.shadowCameraFar=m.camera.far,Z.pointShadow[D]=n,Z.pointShadowMap[D]=h,Z.pointShadowMatrix[D]=j.shadow.matrix,A++}Z.point[D]=i,D++}else if(j.isHemisphereLight){let i=Q.get(j);i.skyColor.copy(j.color).multiplyScalar(p),i.groundColor.copy(j.groundColor).multiplyScalar(p),Z.hemi[C]=i,C++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=P0.LTC_FLOAT_1,Z.rectAreaLTC2=P0.LTC_FLOAT_2;else Z.rectAreaLTC1=P0.LTC_HALF_1,Z.rectAreaLTC2=P0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=G,Z.ambient[2]=H;let g=Z.hash;if(g.sunLength!==F||g.directionalLength!==V||g.pointLength!==D||g.spotLength!==M||g.rectAreaLength!==B||g.hemiLength!==C||g.numSunShadows!==E||g.numDirectionalShadows!==w||g.numPointShadows!==A||g.numSpotShadows!==k||g.numSpotMaps!==R)Z.sun.length=F,Z.directional.length=V,Z.spot.length=M,Z.rectArea.length=B,Z.point.length=D,Z.hemi.length=C,Z.sunShadow.length=E,Z.sunShadowMap.length=E,Z.sunShadowMatrix.length=L,Z.sunShadowCascade.length=L,Z.directionalShadow.length=w,Z.directionalShadowMap.length=w,Z.directionalShadowMatrix.length=w,Z.pointShadow.length=A,Z.pointShadowMap.length=A,Z.pointShadowMatrix.length=A,Z.spotShadow.length=k,Z.spotShadowMap.length=k,Z.spotLightMatrix.length=k+R-S,Z.spotLightMap.length=R,Z.numSpotLightShadowsWithMaps=S,g.sunLength=F,g.directionalLength=V,g.pointLength=D,g.spotLength=M,g.rectAreaLength=B,g.hemiLength=C,g.numSunShadows=E,g.numDirectionalShadows=w,g.numPointShadows=A,g.numSpotShadows=k,g.numSpotMaps=R,Z.version=gF++}function U(q,N){let G=0,H=0,F=0,E=0,L=0,V=0,D=N.matrixWorldInverse;for(let M=0,B=q.length;M<B;M++){let C=q[M];if(C.isSunLight){let w=Z.sun[G];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(D),G++}else if(C.isDirectionalLight){let w=Z.directional[H];w.direction.setFromMatrixPosition(C.matrixWorld),K.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(K),w.direction.transformDirection(D),H++}else if(C.isSpotLight){let w=Z.spot[E];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(D),w.direction.setFromMatrixPosition(C.matrixWorld),K.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(K),w.direction.transformDirection(D),E++}else if(C.isRectAreaLight){let w=Z.rectArea[L];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(D),X.identity(),W.copy(C.matrixWorld),W.premultiply(D),X.extractRotation(W),w.halfWidth.set(C.width*0.5,0,0),w.halfHeight.set(0,C.height*0.5,0),w.halfWidth.applyMatrix4(X),w.halfHeight.applyMatrix4(X),L++}else if(C.isPointLight){let w=Z.point[F];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(D),F++}else if(C.isHemisphereLight){let w=Z.hemi[V];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(D),V++}}}return{setup:Y,setupView:U,state:Z}}function FU(J){let Q=new mF(J),$=[],Z=[],K=[];function W(G){N.camera=G,$.length=0,Z.length=0,K.length=0}function X(G){if(G.isLightProbeGrid)K.push(G);else $.push(G)}function Y(G){Z.push(G)}function U(){Q.setup($),K.sort((G,H)=>G.priority-H.priority||G.id-H.id)}function q(G){Q.setupView($,G)}let N={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:N,setupLights:U,setupLightsView:q,pushLight:X,pushShadow:Y}}function uF(J){let Q=new WeakMap;function $(K,W=0){let X=Q.get(K),Y;if(X===void 0)Y=new FU(J),Q.set(K,[Y]);else if(W>=X.length)Y=new FU(J),X.push(Y);else Y=X[W];return Y}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var dF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lF=`uniform sampler2D shadow_pass;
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
}`,cF=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],nF=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],EU=new z8,eJ=new I,UW=new I;function sF(J,Q,$){let Z=new Z7,K=new r,W=new r,X=new j8,Y=new lK,U=new cK,q={},N=$.maxTextureSize,G={[i7]:N6,[N6]:i7,[Q6]:Q6},H=new _9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new r},radius:{value:4}},vertexShader:dF,fragmentShader:lF}),F=H.clone();F.defines.HORIZONTAL_PASS=1;let E=new x8;E.setAttribute("position",new t8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new $0(E,H),V=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=W7;let D=this.type;this.render=function(A,k,R){if(V.enabled===!1)return;if(V.autoUpdate===!1&&V.needsUpdate===!1)return;if(A.length===0)return;if(this.type===xX)s0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=W7;let S=J.getRenderTarget(),g=J.getActiveCubeFace(),P=J.getActiveMipmapLevel(),y=J.state;if(y.setBlending(X7),y.buffers.depth.getReversed()===!0)y.buffers.color.setClear(0,0,0,0);else y.buffers.color.setClear(1,1,1,1);y.buffers.depth.setTest(!0),y.setScissorTest(!1);let j=D!==this.type;if(j)k.traverse(function(f){if(f.material)if(Array.isArray(f.material))f.material.forEach((p)=>p.needsUpdate=!0);else f.material.needsUpdate=!0});for(let f=0,p=A.length;f<p;f++){let u=A[f],h=u.shadow;if(h===void 0){s0("WebGLShadowMap:",u,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;K.copy(h.mapSize);let i=h.getFrameExtents();if(K.multiply(i),W.copy(h.mapSize),K.x>N||K.y>N){if(K.x>N)W.x=Math.floor(N/i.x),K.x=W.x*i.x,h.mapSize.x=W.x;if(K.y>N)W.y=Math.floor(N/i.y),K.y=W.y*i.y,h.mapSize.y=W.y}let m=J.state.buffers.depth.getReversed();if(h.camera._reversedDepth=m,h.map===null||j===!0){if(h.map!==null){if(h.map.depthTexture!==null)h.map.depthTexture.dispose(),h.map.depthTexture=null;h.map.dispose()}if(this.type===s7){if(u.isPointLight){s0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}h.map=new j6(K.x,K.y,{format:N7,type:Z9,minFilter:w6,magFilter:w6,generateMipmaps:!1}),h.map.texture.name=u.name+".shadowMap",h.map.depthTexture=new l9(K.x,K.y,A6),h.map.depthTexture.name=u.name+".shadowMapDepth",h.map.depthTexture.format=q7,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=M6,h.map.depthTexture.magFilter=M6}else{if(u.isPointLight)h.map=new I$(K.x),h.map.depthTexture=new Y$(K.x,p9);else h.map=new j6(K.x,K.y),h.map.depthTexture=new l9(K.x,K.y,p9);if(h.map.depthTexture.name=u.name+".shadowMap",h.map.depthTexture.format=q7,this.type===W7)h.map.depthTexture.compareFunction=m?CK:PK,h.map.depthTexture.minFilter=w6,h.map.depthTexture.magFilter=w6;else h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=M6,h.map.depthTexture.magFilter=M6}h.camera.updateProjectionMatrix()}if(h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==K.x||h.map.height!==K.y))h.map.setSize(K.x,K.y);let n=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();if(u.isPointLight!==!0)h.updateMatrices(u,R);let N0=(h.camera.layers.mask&4294967294)!==0?h.camera.layers:R.layers;for(let q0=0;q0<n;q0++){let s=h.getCamera(q0);if(u.isPointLight){let{camera:Q0,matrix:C0}=h,v0=u.distance||Q0.far;if(v0!==Q0.far)Q0.far=v0,Q0.updateProjectionMatrix();eJ.setFromMatrixPosition(u.matrixWorld),Q0.position.copy(eJ),UW.copy(Q0.position),UW.add(cF[q0]),Q0.up.copy(nF[q0]),Q0.lookAt(UW),Q0.updateMatrixWorld(),C0.makeTranslation(-eJ.x,-eJ.y,-eJ.z),EU.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),h._frustum.setFromProjectionMatrix(EU,Q0.coordinateSystem,Q0.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)J.setRenderTarget(h.map,q0),J.clear();else{if(q0===0)J.setRenderTarget(h.map),J.clear();let Q0=h.getViewport(q0);X.set(W.x*Q0.x,W.y*Q0.y,W.x*Q0.z,W.y*Q0.w),y.viewport(X)}Z=h.getFrustum(q0),C(k,R,s,u,N0,this.type)}if(h.isPointLightShadow!==!0&&this.type===s7)M(h,R);h.needsUpdate=!1}D=this.type,V.needsUpdate=!1,J.setRenderTarget(S,g,P)};function M(A,k){let R=Q.update(L);if(H.defines.VSM_SAMPLES!==A.blurSamples)H.defines.VSM_SAMPLES=A.blurSamples,F.defines.VSM_SAMPLES=A.blurSamples,H.needsUpdate=!0,F.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new j6(K.x,K.y,{format:N7,type:Z9});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);H.uniforms.shadow_pass.value=A.map.depthTexture,H.uniforms.resolution.value.set(A.map.width,A.map.height),H.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(k,null,R,H,L,null),F.uniforms.shadow_pass.value=A.mapPass.texture,F.uniforms.resolution.value.set(A.map.width,A.map.height),F.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(k,null,R,F,L,null)}function B(A,k,R,S){let g=null,P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)g=P;else if(g=R.isPointLight===!0?U:Y,J.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let y=g.uuid,j=k.uuid,f=q[y];if(f===void 0)f={},q[y]=f;let p=f[j];if(p===void 0)p=g.clone(),f[j]=p,k.addEventListener("dispose",w);g=p}if(g.visible=k.visible,g.wireframe=k.wireframe,S===s7)g.side=k.shadowSide!==null?k.shadowSide:k.side;else g.side=k.shadowSide!==null?k.shadowSide:G[k.side];if(g.alphaMap=k.alphaMap,g.alphaTest=k.alphaToCoverage===!0?0.5:k.alphaTest,g.map=k.map,g.clipShadows=k.clipShadows,g.clippingPlanes=k.clippingPlanes,g.clipIntersection=k.clipIntersection,g.displacementMap=k.displacementMap,g.displacementScale=k.displacementScale,g.displacementBias=k.displacementBias,g.wireframeLinewidth=k.wireframeLinewidth,g.linewidth=k.linewidth,R.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let y=J.properties.get(g);y.light=R}return g}function C(A,k,R,S,g,P){if(A.visible===!1)return;if(A.layers.test(g)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&P===s7)&&(!A.frustumCulled||A.intersectsFrustum(Z))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let f=Q.update(A),p=A.material;if(Array.isArray(p)){let u=f.groups;for(let h=0,i=u.length;h<i;h++){let m=u[h],n=p[m.materialIndex];if(n&&n.visible){let N0=B(A,n,S,P);A.onBeforeShadow(J,A,k,R,f,N0,m),J.renderBufferDirect(R,null,f,N0,A,m),A.onAfterShadow(J,A,k,R,f,N0,m)}}}else if(p.visible){let u=B(A,p,S,P);A.onBeforeShadow(J,A,k,R,f,u,null),J.renderBufferDirect(R,null,f,u,A,null),A.onAfterShadow(J,A,k,R,f,u,null)}}}let j=A.children;for(let f=0,p=j.length;f<p;f++)C(j[f],k,R,S,g,P)}function w(A){A.target.removeEventListener("dispose",w);for(let R in q){let S=q[R],g=A.target.uuid;if(g in S)S[g].dispose(),delete S[g]}}}function iF(J,Q){function $(){let v=!1,t=new j8,X0=null,H0=new j8(0,0,0,0);return{setMask:function(M0){if(X0!==M0&&!v)J.colorMask(M0,M0,M0,M0),X0=M0},setLocked:function(M0){v=M0},setClear:function(M0,I0,S0,D0,K8){if(K8===!0)M0*=D0,I0*=D0,S0*=D0;if(t.set(M0,I0,S0,D0),H0.equals(t)===!1)J.clearColor(M0,I0,S0,D0),H0.copy(t)},reset:function(){v=!1,X0=null,H0.set(-1,0,0,0)}}}function Z(){let v=!1,t=!1,X0=null,H0=null,M0=null;return{setReversed:function(I0){if(t!==I0){let S0=Q.get("EXT_clip_control");if(I0)S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.ZERO_TO_ONE_EXT);else S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.NEGATIVE_ONE_TO_ONE_EXT);t=I0;let D0=M0;M0=null,this.setClear(D0)}},getReversed:function(){return t},setTest:function(I0){if(I0)w0(J.DEPTH_TEST);else L8(J.DEPTH_TEST)},setMask:function(I0){if(X0!==I0&&!v)J.depthMask(I0),X0=I0},setFunc:function(I0){if(t)I0=v5[I0];if(H0!==I0){switch(I0){case W5:J.depthFunc(J.NEVER);break;case X5:J.depthFunc(J.ALWAYS);break;case U5:J.depthFunc(J.LESS);break;case SZ:J.depthFunc(J.LEQUAL);break;case Y5:J.depthFunc(J.EQUAL);break;case q5:J.depthFunc(J.GEQUAL);break;case N5:J.depthFunc(J.GREATER);break;case H5:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}H0=I0}},setLocked:function(I0){v=I0},setClear:function(I0){if(M0!==I0){if(M0=I0,t)I0=1-I0;J.clearDepth(I0)}},reset:function(){v=!1,X0=null,H0=null,M0=null,t=!1}}}function K(){let v=!1,t=null,X0=null,H0=null,M0=null,I0=null,S0=null,D0=null,K8=null;return{setTest:function(x0){if(!v)if(x0)w0(J.STENCIL_TEST);else L8(J.STENCIL_TEST)},setMask:function(x0){if(t!==x0&&!v)J.stencilMask(x0),t=x0},setFunc:function(x0,B0,q8){if(X0!==x0||H0!==B0||M0!==q8)J.stencilFunc(x0,B0,q8),X0=x0,H0=B0,M0=q8},setOp:function(x0,B0,q8){if(I0!==x0||S0!==B0||D0!==q8)J.stencilOp(x0,B0,q8),I0=x0,S0=B0,D0=q8},setLocked:function(x0){v=x0},setClear:function(x0){if(K8!==x0)J.clearStencil(x0),K8=x0},reset:function(){v=!1,t=null,X0=null,H0=null,M0=null,I0=null,S0=null,D0=null,K8=null}}}let W=new $,X=new Z,Y=new K,U={},q=new WeakMap,N={},G={},H={},F=new WeakMap,E=[],L=null,V=!1,D=null,M=null,B=null,C=null,w=null,A=null,k=null,R=new e0(0,0,0),S=0,g=!1,P=null,y=null,j=null,f=null,p=null,u=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,i=0,m=J.getParameter(J.VERSION);if(m.indexOf("WebGL")!==-1)i=parseFloat(/^WebGL (\d)/.exec(m)[1]),h=i>=1;else if(m.indexOf("OpenGL ES")!==-1)i=parseFloat(/^OpenGL ES (\d)/.exec(m)[1]),h=i>=2;let n=null,N0={},q0=J.getParameter(J.SCISSOR_BOX),s=J.getParameter(J.VIEWPORT),Q0=new j8().fromArray(q0),C0=new j8().fromArray(s);function v0(v,t,X0,H0){let M0=new Uint8Array(4),I0=J.createTexture();J.bindTexture(v,I0),J.texParameteri(v,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(v,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let S0=0;S0<X0;S0++)if(v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texImage3D(t,0,J.RGBA,1,1,H0,0,J.RGBA,J.UNSIGNED_BYTE,M0);else J.texImage2D(t+S0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,M0);return I0}let p0={};p0[J.TEXTURE_2D]=v0(J.TEXTURE_2D,J.TEXTURE_2D,1),p0[J.TEXTURE_CUBE_MAP]=v0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),p0[J.TEXTURE_2D_ARRAY]=v0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),p0[J.TEXTURE_3D]=v0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),X.setClear(1),Y.setClear(0),w0(J.DEPTH_TEST),X.setFunc(SZ),m0(!1),g0(wZ),w0(J.CULL_FACE),A0(X7);function w0(v){if(N[v]!==!0)J.enable(v),N[v]=!0}function L8(v){if(N[v]!==!1)J.disable(v),N[v]=!1}function W8(v,t){if(v===J.FRAMEBUFFER){if(H[J.DRAW_FRAMEBUFFER]===t&&H[J.READ_FRAMEBUFFER]===t)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,t),H[J.DRAW_FRAMEBUFFER]=t,H[J.READ_FRAMEBUFFER]=t,!0}if(H[v]===t)return!1;return J.bindFramebuffer(v,t),H[v]=t,!0}function n0(v){if(v===J.FRAMEBUFFER)v=J.DRAW_FRAMEBUFFER;return H[v]||null}function V8(v,t){let X0=E,H0=!1;if(v){if(X0=F.get(t),X0===void 0)X0=[],F.set(t,X0);let M0=v.textures;if(X0.length!==M0.length||X0[0]!==J.COLOR_ATTACHMENT0){for(let I0=0,S0=M0.length;I0<S0;I0++)X0[I0]=J.COLOR_ATTACHMENT0+I0;X0.length=M0.length,H0=!0}}else if(X0[0]!==J.BACK)X0[0]=J.BACK,H0=!0;if(H0)J.drawBuffers(X0)}function W0(v){if(L!==v)return J.useProgram(v),L=v,!0;return!1}let G0={[o7]:J.FUNC_ADD,[pX]:J.FUNC_SUBTRACT,[mX]:J.FUNC_REVERSE_SUBTRACT};G0[uX]=J.MIN,G0[dX]=J.MAX;let E0={[lX]:J.ZERO,[cX]:J.ONE,[nX]:J.SRC_COLOR,[iX]:J.SRC_ALPHA,[J5]:J.SRC_ALPHA_SATURATE,[tX]:J.DST_COLOR,[aX]:J.DST_ALPHA,[sX]:J.ONE_MINUS_SRC_COLOR,[oX]:J.ONE_MINUS_SRC_ALPHA,[eX]:J.ONE_MINUS_DST_COLOR,[rX]:J.ONE_MINUS_DST_ALPHA,[Q5]:J.CONSTANT_COLOR,[$5]:J.ONE_MINUS_CONSTANT_COLOR,[Z5]:J.CONSTANT_ALPHA,[K5]:J.ONE_MINUS_CONSTANT_ALPHA};function A0(v,t,X0,H0,M0,I0,S0,D0,K8,x0){if(v===X7){if(V===!0)L8(J.BLEND),V=!1;return}if(V===!1)w0(J.BLEND),V=!0;if(v!==gX){if(v!==D||x0!==g){if(M!==o7||w!==o7)J.blendEquation(J.FUNC_ADD),M=o7,w=o7;if(x0)switch(v){case jJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case R6:J.blendFunc(J.ONE,J.ONE);break;case AZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case TZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:c0("WebGLState: Invalid blending: ",v);break}else switch(v){case jJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case R6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case AZ:c0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case TZ:c0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:c0("WebGLState: Invalid blending: ",v);break}B=null,C=null,A=null,k=null,R.set(0,0,0),S=0,D=v,g=x0}return}if(M0=M0||t,I0=I0||X0,S0=S0||H0,t!==M||M0!==w)J.blendEquationSeparate(G0[t],G0[M0]),M=t,w=M0;if(X0!==B||H0!==C||I0!==A||S0!==k)J.blendFuncSeparate(E0[X0],E0[H0],E0[I0],E0[S0]),B=X0,C=H0,A=I0,k=S0;if(D0.equals(R)===!1||K8!==S)J.blendColor(D0.r,D0.g,D0.b,K8),R.copy(D0),S=K8;D=v,g=!1}function T0(v,t){v.side===Q6?L8(J.CULL_FACE):w0(J.CULL_FACE);let X0=v.side===N6;if(t)X0=!X0;m0(X0),v.blending===jJ&&v.transparent===!1?A0(X7):A0(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),X.setFunc(v.depthFunc),X.setTest(v.depthTest),X.setMask(v.depthWrite),W.setMask(v.colorWrite);let H0=v.stencilWrite;if(Y.setTest(H0),H0)Y.setMask(v.stencilWriteMask),Y.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),Y.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);Y8(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?w0(J.SAMPLE_ALPHA_TO_COVERAGE):L8(J.SAMPLE_ALPHA_TO_COVERAGE)}function m0(v){if(P!==v){if(v)J.frontFace(J.CW);else J.frontFace(J.CCW);P=v}}function g0(v){if(v!==hX){if(w0(J.CULL_FACE),v!==y)if(v===wZ)J.cullFace(J.BACK);else if(v===bX)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else L8(J.CULL_FACE);y=v}function N8(v){if(v!==j){if(h)J.lineWidth(v);j=v}}function Y8(v,t,X0){if(v){if(w0(J.POLYGON_OFFSET_FILL),f!==t||p!==X0){if(f=t,p=X0,X.getReversed())t=-t,X0=-X0;J.polygonOffset(t,X0)}}else L8(J.POLYGON_OFFSET_FILL)}function M8(v){if(v)w0(J.SCISSOR_TEST);else L8(J.SCISSOR_TEST)}function x(v){if(v===void 0)v=J.TEXTURE0+u-1;if(n!==v)J.activeTexture(v),n=v}function c8(v,t,X0){if(X0===void 0)if(n===null)X0=J.TEXTURE0+u-1;else X0=n;let H0=N0[X0];if(H0===void 0)H0={type:void 0,texture:void 0},N0[X0]=H0;if(H0.type!==v||H0.texture!==t){if(n!==X0)J.activeTexture(X0),n=X0;J.bindTexture(v,t||p0[v]),H0.type=v,H0.texture=t}}function $8(){let v=N0[n];if(v!==void 0&&v.type!==void 0)J.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function g8(){try{J.compressedTexImage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function k0(){try{J.compressedTexImage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function I8(){try{J.texSubImage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function i0(){try{J.texSubImage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function r0(){try{J.compressedTexSubImage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function n8(){try{J.compressedTexSubImage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function _(){try{J.texStorage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function z(){try{J.texStorage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function d(){try{J.texImage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function U0(){try{J.texImage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function J0(v){if(G[v]!==void 0)return G[v];else return J.getParameter(v)}function F0(v,t){if(G[v]!==t)J.pixelStorei(v,t),G[v]=t}function L0(v){if(Q0.equals(v)===!1)J.scissor(v.x,v.y,v.z,v.w),Q0.copy(v)}function a(v){if(C0.equals(v)===!1)J.viewport(v.x,v.y,v.z,v.w),C0.copy(v)}function e(v,t){let X0=q.get(t);if(X0===void 0)X0=new WeakMap,q.set(t,X0);let H0=X0.get(v);if(H0===void 0)H0=J.getUniformBlockIndex(t,v.name),J.uniformBlockBinding(t,H0,H0),X0.set(v,H0)}function V0(v,t,X0){let M0=q.get(t).get(v);if(U[M0]!==X0)J.bindBufferBase(J.UNIFORM_BUFFER,M0,X0),U[M0]=X0}function u0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},G={},n=null,N0={},H={},U={},F=new WeakMap,E=[],L=null,V=!1,D=null,M=null,B=null,C=null,w=null,A=null,k=null,R=new e0(0,0,0),S=0,g=!1,P=null,y=null,j=null,f=null,p=null,Q0.set(0,0,J.canvas.width,J.canvas.height),C0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),X.reset(),Y.reset()}return{buffers:{color:W,depth:X,stencil:Y},enable:w0,disable:L8,bindFramebuffer:W8,getBoundFramebuffer:n0,drawBuffers:V8,useProgram:W0,setBlending:A0,setMaterial:T0,setFlipSided:m0,setCullFace:g0,setLineWidth:N8,setPolygonOffset:Y8,setScissorTest:M8,activeTexture:x,bindTexture:c8,unbindTexture:$8,compressedTexImage2D:g8,compressedTexImage3D:k0,texImage2D:d,texImage3D:U0,pixelStorei:F0,getParameter:J0,updateUBOMapping:e,uniformBlockBinding:V0,texStorage2D:_,texStorage3D:z,texSubImage2D:I8,texSubImage3D:i0,compressedTexSubImage2D:r0,compressedTexSubImage3D:n8,scissor:L0,viewport:a,reset:u0}}function oF(J,Q,$,Z,K,W,X){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new r,N=new WeakMap,G=new Set,H,F=new WeakMap,E=new Set,L=new FinalizationRegistry((_)=>E.delete(_)),V=!1;try{V=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(_){}function D(_,z){return V?new OffscreenCanvas(_,z):IJ("canvas")}function M(_,z,d){let U0=1,J0=n8(_);if(J0.width>d||J0.height>d)U0=d/Math.max(J0.width,J0.height);if(U0<1)if(typeof HTMLImageElement!=="undefined"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&_ instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&_ instanceof VideoFrame){let F0=Math.floor(U0*J0.width),L0=Math.floor(U0*J0.height);if(H===void 0)H=D(F0,L0);let a=z?D(F0,L0):H;return a.width=F0,a.height=L0,a.getContext("2d").drawImage(_,0,0,F0,L0),s0("WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+F0+"x"+L0+")."),a}else{if("data"in _)s0("WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return _}return _}function B(_){if(_.type===A6&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return _.generateMipmaps}function C(_){J.generateMipmap(_)}function w(_){if(_.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(_.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(_,z,d,U0,J0,F0=!1){if(_!==null){if(J[_]!==void 0)return J[_];s0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let L0;if(U0){if(L0=Q.get("EXT_texture_norm16"),!L0)s0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let a=z;if(z===J.RED){if(d===J.FLOAT)a=J.R32F;if(d===J.HALF_FLOAT)a=J.R16F;if(d===J.UNSIGNED_BYTE)a=J.R8;if(d===J.UNSIGNED_SHORT&&L0)a=L0.R16_EXT;if(d===J.SHORT&&L0)a=L0.R16_SNORM_EXT}if(z===J.RED_INTEGER){if(d===J.UNSIGNED_BYTE)a=J.R8UI;if(d===J.UNSIGNED_SHORT)a=J.R16UI;if(d===J.UNSIGNED_INT)a=J.R32UI;if(d===J.BYTE)a=J.R8I;if(d===J.SHORT)a=J.R16I;if(d===J.INT)a=J.R32I}if(z===J.RG){if(d===J.FLOAT)a=J.RG32F;if(d===J.HALF_FLOAT)a=J.RG16F;if(d===J.UNSIGNED_BYTE)a=J.RG8;if(d===J.UNSIGNED_SHORT&&L0)a=L0.RG16_EXT;if(d===J.SHORT&&L0)a=L0.RG16_SNORM_EXT}if(z===J.RG_INTEGER){if(d===J.UNSIGNED_BYTE)a=J.RG8UI;if(d===J.UNSIGNED_SHORT)a=J.RG16UI;if(d===J.UNSIGNED_INT)a=J.RG32UI;if(d===J.BYTE)a=J.RG8I;if(d===J.SHORT)a=J.RG16I;if(d===J.INT)a=J.RG32I}if(z===J.RGB_INTEGER){if(d===J.UNSIGNED_BYTE)a=J.RGB8UI;if(d===J.UNSIGNED_SHORT)a=J.RGB16UI;if(d===J.UNSIGNED_INT)a=J.RGB32UI;if(d===J.BYTE)a=J.RGB8I;if(d===J.SHORT)a=J.RGB16I;if(d===J.INT)a=J.RGB32I}if(z===J.RGBA_INTEGER){if(d===J.UNSIGNED_BYTE)a=J.RGBA8UI;if(d===J.UNSIGNED_SHORT)a=J.RGBA16UI;if(d===J.UNSIGNED_INT)a=J.RGBA32UI;if(d===J.BYTE)a=J.RGBA8I;if(d===J.SHORT)a=J.RGBA16I;if(d===J.INT)a=J.RGBA32I}if(z===J.RGB){if(d===J.UNSIGNED_SHORT&&L0)a=L0.RGB16_EXT;if(d===J.SHORT&&L0)a=L0.RGB16_SNORM_EXT;if(d===J.UNSIGNED_INT_5_9_9_9_REV)a=J.RGB9_E5;if(d===J.UNSIGNED_INT_10F_11F_11F_REV)a=J.R11F_G11F_B10F}if(z===J.RGBA){let e=F0?BK:D8.getTransfer(J0);if(d===J.FLOAT)a=J.RGBA32F;if(d===J.HALF_FLOAT)a=J.RGBA16F;if(d===J.UNSIGNED_BYTE)a=e===T8?J.SRGB8_ALPHA8:J.RGBA8;if(d===J.UNSIGNED_SHORT&&L0)a=L0.RGBA16_EXT;if(d===J.SHORT&&L0)a=L0.RGBA16_SNORM_EXT;if(d===J.UNSIGNED_SHORT_4_4_4_4)a=J.RGBA4;if(d===J.UNSIGNED_SHORT_5_5_5_1)a=J.RGB5_A1}if(a===J.R16F||a===J.R32F||a===J.RG16F||a===J.RG32F||a===J.RGBA16F||a===J.RGBA32F)Q.get("EXT_color_buffer_float");return a}function k(_,z){let d;if(_){if(z===null||z===p9||z===Y7)d=J.DEPTH24_STENCIL8;else if(z===A6)d=J.DEPTH32F_STENCIL8;else if(z===bJ)d=J.DEPTH24_STENCIL8,s0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(z===null||z===p9||z===Y7)d=J.DEPTH_COMPONENT24;else if(z===A6)d=J.DEPTH_COMPONENT32F;else if(z===bJ)d=J.DEPTH_COMPONENT16;return d}function R(_,z){if(B(_)===!0||_.isFramebufferTexture&&_.minFilter!==M6&&_.minFilter!==w6)return Math.log2(Math.max(z.width,z.height))+1;else if(_.mipmaps.length>0)return _.mipmaps.length;else if(_.isCompressedTexture&&Array.isArray(_.image))return z.mipmaps.length;else return 1}function S(_){let z=new WeakRef(_);Z.get(_).__ref=z,E.add(z),L.register(_,z,z)}function g(_){let z=Z.get(_).__ref;if(z===void 0)return;E.delete(z),L.unregister(z)}function P(_){j(_.target)}function y(_){f(_.target)}function j(_){if(_.removeEventListener("dispose",P),g(_),u(_),_.isVideoTexture)N.delete(_);if(_.isHTMLTexture)G.delete(_)}function f(_){_.removeEventListener("dispose",y),g(_),i(_)}function p(){for(let _ of E){let z=_.deref();if(z===void 0)continue;if(z.isRenderTarget===!0)f(z);else j(z)}E.clear(),G.clear()}function u(_){let z=Z.get(_);if(z.__webglInit===void 0)return;let d=_.source,U0=F.get(d);if(U0){let J0=U0[z.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)h(_);if(Object.keys(U0).length===0)F.delete(d)}Z.remove(_)}function h(_){let z=Z.get(_);J.deleteTexture(z.__webglTexture);let d=_.source,U0=F.get(d);delete U0[z.__cacheKey],X.memory.textures--}function i(_){let z=Z.get(_);if(z.__depthDisposeCallback)z.__depthDisposeCallback();let d=_.depthTexture;if(d&&d.renderTarget===_)j(d);if(_.isWebGLCubeRenderTarget)for(let J0=0;J0<6;J0++){if(Array.isArray(z.__webglFramebuffer[J0]))for(let F0=0;F0<z.__webglFramebuffer[J0].length;F0++)J.deleteFramebuffer(z.__webglFramebuffer[J0][F0]);else J.deleteFramebuffer(z.__webglFramebuffer[J0]);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer[J0])}else{if(Array.isArray(z.__webglFramebuffer))for(let J0=0;J0<z.__webglFramebuffer.length;J0++)J.deleteFramebuffer(z.__webglFramebuffer[J0]);else J.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer);if(z.__webglMultisampledFramebuffer)J.deleteFramebuffer(z.__webglMultisampledFramebuffer);if(z.__webglColorRenderbuffer){for(let J0=0;J0<z.__webglColorRenderbuffer.length;J0++)if(z.__webglColorRenderbuffer[J0])J.deleteRenderbuffer(z.__webglColorRenderbuffer[J0])}if(z.__webglDepthRenderbuffer)J.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let U0=_.textures;for(let J0=0,F0=U0.length;J0<F0;J0++){let L0=Z.get(U0[J0]);if(L0.__webglTexture)J.deleteTexture(L0.__webglTexture),X.memory.textures--;Z.remove(U0[J0])}Z.remove(_)}let m=0;function n(){m=0}function N0(){return m}function q0(_){m=_}function s(){let _=m;if(_>=K.maxTextures)s0("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+K.maxTextures);return m+=1,_}function Q0(_){let z=[];return z.push(_.wrapS),z.push(_.wrapT),z.push(_.wrapR||0),z.push(_.magFilter),z.push(_.minFilter),z.push(_.anisotropy),z.push(_.internalFormat),z.push(_.format),z.push(_.type),z.push(_.generateMipmaps),z.push(_.mipmapsAutoUpdate),z.push(_.premultiplyAlpha),z.push(_.flipY),z.push(_.unpackAlignment),z.push(_.colorSpace),z.join()}function C0(_,z){let d=Z.get(_);if(_.isVideoTexture)i0(_);if(_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&d.__version!==_.version){let U0=_.image;if(U0===null)s0("WebGLRenderer: Texture marked for update but no image data found.");else if(U0.complete===!1)s0("WebGLRenderer: Texture marked for update but image is incomplete");else{A0(d,_,z);return}}else if(_.isExternalTexture)d.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,d.__webglTexture,J.TEXTURE0+z)}function v0(_,z){let d=Z.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&d.__version!==_.version){A0(d,_,z);return}else if(_.isExternalTexture)d.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,d.__webglTexture,J.TEXTURE0+z)}function p0(_,z){let d=Z.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&d.__version!==_.version){A0(d,_,z);return}$.bindTexture(J.TEXTURE_3D,d.__webglTexture,J.TEXTURE0+z)}function w0(_,z){let d=Z.get(_);if(_.version>0&&d.__version!==_.version){T0(d,_,z);return}$.bindTexture(J.TEXTURE_CUBE_MAP,d.__webglTexture,J.TEXTURE0+z)}let L8={[hJ]:J.REPEAT,[cQ]:J.CLAMP_TO_EDGE,[D5]:J.MIRRORED_REPEAT},W8={[M6]:J.NEAREST,[nQ]:J.NEAREST_MIPMAP_NEAREST,[xZ]:J.NEAREST_MIPMAP_LINEAR,[w6]:J.LINEAR,[V5]:J.LINEAR_MIPMAP_NEAREST,[a7]:J.LINEAR_MIPMAP_LINEAR},n0={[C5]:J.NEVER,[IK]:J.ALWAYS,[I5]:J.LESS,[PK]:J.LEQUAL,[_5]:J.EQUAL,[CK]:J.GEQUAL,[w5]:J.GREATER,[A5]:J.NOTEQUAL};function V8(_,z){let{magFilter:d,minFilter:U0}=z;if(z.type===A6&&z.format!==q7&&z.format!==B9&&Q.has("OES_texture_float_linear")===!1){if(d!==M6||U0!==M6&&U0!==nQ)Q9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");d=M6,U0=U0!==M6&&U0!==w6&&z.mipmaps.length>0?nQ:M6}if(J.texParameteri(_,J.TEXTURE_WRAP_S,L8[z.wrapS]),J.texParameteri(_,J.TEXTURE_WRAP_T,L8[z.wrapT]),_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texParameteri(_,J.TEXTURE_WRAP_R,L8[z.wrapR]);if(J.texParameteri(_,J.TEXTURE_MAG_FILTER,W8[d]),J.texParameteri(_,J.TEXTURE_MIN_FILTER,W8[U0]),z.compareFunction)J.texParameteri(_,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(_,J.TEXTURE_COMPARE_FUNC,n0[z.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===M6)return;if(z.minFilter!==xZ&&z.minFilter!==a7)return;if(z.type===A6&&Q.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||Z.get(z).__currentAnisotropy){let J0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(_,J0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,K.getMaxAnisotropy())),Z.get(z).__currentAnisotropy=z.anisotropy}}}function W0(_,z){let d=!1;if(_.__webglInit===void 0)_.__webglInit=!0,z.addEventListener("dispose",P),S(z);let U0=z.source,J0=F.get(U0);if(J0===void 0)J0={},F.set(U0,J0);let F0=Q0(z);if(F0!==_.__cacheKey){if(J0[F0]===void 0)J0[F0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,d=!0;J0[F0].usedTimes++;let L0=J0[_.__cacheKey];if(L0!==void 0){if(J0[_.__cacheKey].usedTimes--,L0.usedTimes===0)h(z)}_.__cacheKey=F0,_.__webglTexture=J0[F0].texture}return d}function G0(_,z,d){return Math.floor(Math.floor(_/d)/z)}function E0(_,z,d,U0){let F0=_.updateRanges;if(F0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,z.width,z.height,d,U0,z.data);else{F0.sort((u0,v)=>u0.start-v.start);let L0=0;for(let u0=1;u0<F0.length;u0++){let v=F0[L0],t=F0[u0],X0=v.start+v.count,H0=G0(t.start,z.width,4),M0=G0(v.start,z.width,4);if(t.start<=X0+1&&H0===M0&&G0(t.start+t.count-1,z.width,4)===H0)v.count=Math.max(v.count,t.start+t.count-v.start);else++L0,F0[L0]=t}F0.length=L0+1;let a=$.getParameter(J.UNPACK_ROW_LENGTH),e=$.getParameter(J.UNPACK_SKIP_PIXELS),V0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,z.width);for(let u0=0,v=F0.length;u0<v;u0++){let t=F0[u0],X0=Math.floor(t.start/4),H0=Math.ceil(t.count/4),M0=X0%z.width,I0=Math.floor(X0/z.width),S0=H0,D0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,M0),$.pixelStorei(J.UNPACK_SKIP_ROWS,I0),$.texSubImage2D(J.TEXTURE_2D,0,M0,I0,S0,1,d,U0,z.data)}_.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,a),$.pixelStorei(J.UNPACK_SKIP_PIXELS,e),$.pixelStorei(J.UNPACK_SKIP_ROWS,V0)}}function A0(_,z,d){let U0=J.TEXTURE_2D;if(z.isDataArrayTexture||z.isCompressedArrayTexture)U0=J.TEXTURE_2D_ARRAY;if(z.isData3DTexture)U0=J.TEXTURE_3D;let J0=W0(_,z),F0=z.source;$.bindTexture(U0,_.__webglTexture,J.TEXTURE0+d);let L0=Z.get(F0);if(F0.version!==L0.__version||J0===!0){if($.activeTexture(J.TEXTURE0+d),(typeof ImageBitmap!=="undefined"&&z.image instanceof ImageBitmap)===!1){let D0=D8.getPrimaries(D8.workingColorSpace),K8=z.colorSpace===H7?null:D8.getPrimaries(z.colorSpace),x0=z.colorSpace===H7||D0===K8?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,x0)}$.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment);let e=M(z.image,!1,K.maxTextureSize);e=r0(z,e);let V0=W.convert(z.format,z.colorSpace),u0=W.convert(z.type),v=A(z.internalFormat,V0,u0,z.normalized,z.colorSpace,z.isVideoTexture);V8(U0,z);let t,X0=z.mipmaps,H0=z.isVideoTexture!==!0,M0=L0.__version===void 0||J0===!0,I0=F0.dataReady,S0=R(z,e);if(z.isDepthTexture){if(v=k(z.format===B9,z.type),M0)if(H0)$.texStorage2D(J.TEXTURE_2D,1,v,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,v,e.width,e.height,0,V0,u0,null)}else if(z.isDataTexture)if(X0.length>0){if(H0&&M0)$.texStorage2D(J.TEXTURE_2D,S0,v,X0[0].width,X0[0].height);for(let D0=0,K8=X0.length;D0<K8;D0++)if(t=X0[D0],H0){if(I0)$.texSubImage2D(J.TEXTURE_2D,D0,0,0,t.width,t.height,V0,u0,t.data)}else $.texImage2D(J.TEXTURE_2D,D0,v,t.width,t.height,0,V0,u0,t.data);z.generateMipmaps=!1}else if(H0){if(M0)$.texStorage2D(J.TEXTURE_2D,S0,v,e.width,e.height);if(I0)E0(z,e,V0,u0)}else $.texImage2D(J.TEXTURE_2D,0,v,e.width,e.height,0,V0,u0,e.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){if(H0&&M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,S0,v,X0[0].width,X0[0].height,e.depth);for(let D0=0,K8=X0.length;D0<K8;D0++)if(t=X0[D0],z.format!==M9)if(V0!==null)if(H0){if(I0)if(z.layerUpdates.size>0){let x0=WW(t.width,t.height,z.format,z.type);for(let B0 of z.layerUpdates){let q8=t.data.subarray(B0*x0/t.data.BYTES_PER_ELEMENT,(B0+1)*x0/t.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,D0,0,0,B0,t.width,t.height,1,V0,q8)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,D0,0,0,0,t.width,t.height,e.depth,V0,t.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,D0,v,t.width,t.height,e.depth,0,t.data,0,0);else s0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(I0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,D0,0,0,0,t.width,t.height,e.depth,V0,u0,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,D0,v,t.width,t.height,e.depth,0,V0,u0,t.data);if(z.layerUpdates.size>0)z.clearLayerUpdates()}else{if(H0&&M0)$.texStorage2D(J.TEXTURE_2D,S0,v,X0[0].width,X0[0].height);for(let D0=0,K8=X0.length;D0<K8;D0++)if(t=X0[D0],z.format!==M9)if(V0!==null)if(H0){if(I0)$.compressedTexSubImage2D(J.TEXTURE_2D,D0,0,0,t.width,t.height,V0,t.data)}else $.compressedTexImage2D(J.TEXTURE_2D,D0,v,t.width,t.height,0,t.data);else s0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(I0)$.texSubImage2D(J.TEXTURE_2D,D0,0,0,t.width,t.height,V0,u0,t.data)}else $.texImage2D(J.TEXTURE_2D,D0,v,t.width,t.height,0,V0,u0,t.data)}else if(z.isDataArrayTexture)if(H0){if(M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,S0,v,e.width,e.height,e.depth);if(I0)if(z.layerUpdates.size>0){let D0=WW(e.width,e.height,z.format,z.type);for(let K8 of z.layerUpdates){let x0=e.data.subarray(K8*D0/e.data.BYTES_PER_ELEMENT,(K8+1)*D0/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,K8,e.width,e.height,1,V0,u0,x0)}z.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,V0,u0,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,v,e.width,e.height,e.depth,0,V0,u0,e.data);else if(z.isData3DTexture)if(H0){if(M0)$.texStorage3D(J.TEXTURE_3D,S0,v,e.width,e.height,e.depth);if(I0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,V0,u0,e.data)}else $.texImage3D(J.TEXTURE_3D,0,v,e.width,e.height,e.depth,0,V0,u0,e.data);else if(z.isFramebufferTexture){if(M0)if(H0)$.texStorage2D(J.TEXTURE_2D,S0,v,e.width,e.height);else{let{width:D0,height:K8}=e;for(let x0=0;x0<S0;x0++)$.texImage2D(J.TEXTURE_2D,x0,v,D0,K8,0,V0,u0,null),D0>>=1,K8>>=1}}else if(z.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let D0=J.canvas;if(D0.getAttribute("content")!=="drawable")D0.setAttribute("content","drawable");if(!e.hasAttribute("drawable"))e.setAttribute("drawable","");if(e.parentNode!==D0){D0.appendChild(e),G.add(z),D0.onpaint=(q8)=>{let p8=q8.changedElements;for(let C6 of G)if(p8.includes(C6.image))C6.needsUpdate=!0},D0.requestPaint();return}let K8;try{K8=D0.getElementImageDefaultSize(e)}catch(q8){if(q8.name!=="InvalidStateError")throw q8;D0.requestPaint();return}let x0=Math.ceil(K8.width),B0=Math.ceil(K8.height);if(x0===0||B0===0)return;if(M0||_.__width!==x0||_.__height!==B0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,x0,B0,0,J.RGBA,J.UNSIGNED_BYTE,null),_.__width=x0,_.__height=B0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,e,{width:x0,height:B0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(X0.length>0){if(H0&&M0){let D0=n8(X0[0]);$.texStorage2D(J.TEXTURE_2D,S0,v,D0.width,D0.height)}for(let D0=0,K8=X0.length;D0<K8;D0++)if(t=X0[D0],H0){if(I0)$.texSubImage2D(J.TEXTURE_2D,D0,0,0,V0,u0,t)}else $.texImage2D(J.TEXTURE_2D,D0,v,V0,u0,t);z.generateMipmaps=!1}else if(H0){if(M0){let D0=n8(e);$.texStorage2D(J.TEXTURE_2D,S0,v,D0.width,D0.height)}if(I0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,V0,u0,e)}else $.texImage2D(J.TEXTURE_2D,0,v,V0,u0,e);if(B(z)&&z.mipmapsAutoUpdate===!0)C(U0);if(L0.__version=F0.version,z.onUpdate)z.onUpdate(z)}_.__version=z.version}function T0(_,z,d){if(z.image.length!==6)return;let U0=W0(_,z),J0=z.source;$.bindTexture(J.TEXTURE_CUBE_MAP,_.__webglTexture,J.TEXTURE0+d);let F0=Z.get(J0);if(J0.version!==F0.__version||U0===!0){$.activeTexture(J.TEXTURE0+d);let L0=D8.getPrimaries(D8.workingColorSpace),a=z.colorSpace===H7?null:D8.getPrimaries(z.colorSpace),e=z.colorSpace===H7||L0===a?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let V0=z.isCompressedTexture||z.image[0].isCompressedTexture,u0=z.image[0]&&z.image[0].isDataTexture,v=[];for(let B0=0;B0<6;B0++){if(!V0&&!u0)v[B0]=M(z.image[B0],!0,K.maxCubemapSize);else v[B0]=u0?z.image[B0].image:z.image[B0];v[B0]=r0(z,v[B0])}let t=v[0],X0=W.convert(z.format,z.colorSpace),H0=W.convert(z.type),M0=A(z.internalFormat,X0,H0,z.normalized,z.colorSpace),I0=z.isVideoTexture!==!0,S0=F0.__version===void 0||U0===!0,D0=J0.dataReady,K8=R(z,t);V8(J.TEXTURE_CUBE_MAP,z);let x0;if(z.isDepthTexture){if(M0=k(z.format===B9,z.type),S0)if(I0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,M0,t.width,t.height);else for(let B0=0;B0<6;B0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,M0,t.width,t.height,0,X0,H0,null)}else if(V0){if(I0&&S0)$.texStorage2D(J.TEXTURE_CUBE_MAP,K8,M0,t.width,t.height);for(let B0=0;B0<6;B0++){x0=v[B0].mipmaps;for(let q8=0;q8<x0.length;q8++){let p8=x0[q8];if(z.format!==M9)if(X0!==null)if(I0){if(D0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8,0,0,p8.width,p8.height,X0,p8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8,M0,p8.width,p8.height,0,p8.data);else s0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(I0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8,0,0,p8.width,p8.height,X0,H0,p8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8,M0,p8.width,p8.height,0,X0,H0,p8.data)}}}else{if(x0=z.mipmaps,I0&&S0){if(x0.length>0)K8++;let B0=n8(v[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,K8,M0,B0.width,B0.height)}for(let B0=0;B0<6;B0++)if(u0){if(I0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,0,0,v[B0].width,v[B0].height,X0,H0,v[B0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,M0,v[B0].width,v[B0].height,0,X0,H0,v[B0].data);for(let q8=0;q8<x0.length;q8++){let C6=x0[q8].image[B0].image;if(I0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8+1,0,0,C6.width,C6.height,X0,H0,C6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8+1,M0,C6.width,C6.height,0,X0,H0,C6.data)}}else{if(I0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,0,0,X0,H0,v[B0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,M0,X0,H0,v[B0]);for(let q8=0;q8<x0.length;q8++){let p8=x0[q8];if(I0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8+1,0,0,X0,H0,p8.image[B0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8+1,M0,X0,H0,p8.image[B0])}}}if(B(z)&&z.mipmapsAutoUpdate===!0)C(J.TEXTURE_CUBE_MAP);if(F0.__version=J0.version,z.onUpdate)z.onUpdate(z)}_.__version=z.version}function m0(_,z,d,U0,J0,F0){let L0=W.convert(d.format,d.colorSpace),a=W.convert(d.type),e=A(d.internalFormat,L0,a,d.normalized,d.colorSpace),V0=Z.get(z),u0=Z.get(d);if(u0.__renderTarget=z,!V0.__hasExternalTextures){let v=Math.max(1,z.width>>F0),t=Math.max(1,z.height>>F0);if(J0===J.TEXTURE_3D||J0===J.TEXTURE_2D_ARRAY)$.texImage3D(J0,F0,e,v,t,z.depth,0,L0,a,null);else $.texImage2D(J0,F0,e,v,t,0,L0,a,null)}if($.bindFramebuffer(J.FRAMEBUFFER,_),I8(z))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,J0,u0.__webglTexture,0,k0(z));else if(J0===J.TEXTURE_2D||J0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,U0,J0,u0.__webglTexture,F0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function g0(_,z,d){if(J.bindRenderbuffer(J.RENDERBUFFER,_),z.depthBuffer){let U0=z.depthTexture,J0=U0&&U0.isDepthTexture?U0.type:null,F0=k(z.stencilBuffer,J0),L0=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I8(z))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,k0(z),F0,z.width,z.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,k0(z),F0,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,F0,z.width,z.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,L0,J.RENDERBUFFER,_)}else{let U0=z.textures;for(let J0=0;J0<U0.length;J0++){let F0=U0[J0],L0=W.convert(F0.format,F0.colorSpace),a=W.convert(F0.type),e=A(F0.internalFormat,L0,a,F0.normalized,F0.colorSpace);if(I8(z))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,k0(z),e,z.width,z.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,k0(z),e,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,e,z.width,z.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function N8(_,z,d){let U0=z.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,_),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J0=Z.get(z.depthTexture);J0.__renderTarget=z;let F0=U0?z.depthTexture.image[0]:z.depthTexture.image;if(!J0.__webglTexture||F0.width!==z.width||F0.height!==z.height)F0.width=z.width,F0.height=z.height,z.depthTexture.needsUpdate=!0;if(U0)w0(z.depthTexture,0);else C0(z.depthTexture,0);let L0=J0.__webglTexture,a=k0(z),e=U0?J.TEXTURE_CUBE_MAP_POSITIVE_X+d:J.TEXTURE_2D,V0=z.depthTexture.format===B9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(z.depthTexture.format===q7)if(I8(z))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,V0,e,L0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,V0,e,L0,0);else if(z.depthTexture.format===B9)if(I8(z))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,V0,e,L0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,V0,e,L0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y8(_){let z=Z.get(_),d=_.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==_.depthTexture){let U0=_.depthTexture;if(z.__depthDisposeCallback)z.__depthDisposeCallback();if(U0){let J0=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,U0.removeEventListener("dispose",J0)};U0.addEventListener("dispose",J0),z.__depthDisposeCallback=J0}z.__boundDepthTexture=U0}if(_.depthTexture&&!z.__autoAllocateDepthBuffer)if(d)for(let U0=0;U0<6;U0++)N8(z.__webglFramebuffer[U0],_,U0);else if(_.texture.mipmaps.length>0)N8(z.__webglFramebuffer[0],_,0);else N8(z.__webglFramebuffer,_,0);else if(d){z.__webglDepthbuffer=[];for(let U0=0;U0<6;U0++)if($.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[U0]),z.__webglDepthbuffer[U0]===void 0)z.__webglDepthbuffer[U0]=J.createRenderbuffer(),g0(z.__webglDepthbuffer[U0],_,!1);else{let J0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=z.__webglDepthbuffer[U0];J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,F0)}}else{if(_.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer);if(z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=J.createRenderbuffer(),g0(z.__webglDepthbuffer,_,!1);else{let J0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=z.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,F0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function M8(_,z,d){let U0=Z.get(_);if(z!==void 0)m0(U0.__webglFramebuffer,_,_.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(d!==void 0)Y8(_)}function x(_){let z=_.texture,d=Z.get(_),U0=Z.get(z);_.addEventListener("dispose",y),S(_);let J0=_.textures,F0=_.isWebGLCubeRenderTarget===!0,L0=J0.length>1;if(!L0){if(U0.__webglTexture===void 0)U0.__webglTexture=J.createTexture();U0.__version=z.version,X.memory.textures++}if(F0){d.__webglFramebuffer=[];for(let a=0;a<6;a++)if(z.mipmaps.length>0){d.__webglFramebuffer[a]=[];for(let e=0;e<z.mipmaps.length;e++)d.__webglFramebuffer[a][e]=J.createFramebuffer()}else d.__webglFramebuffer[a]=J.createFramebuffer()}else{if(z.mipmaps.length>0){d.__webglFramebuffer=[];for(let a=0;a<z.mipmaps.length;a++)d.__webglFramebuffer[a]=J.createFramebuffer()}else d.__webglFramebuffer=J.createFramebuffer();if(L0)for(let a=0,e=J0.length;a<e;a++){let V0=Z.get(J0[a]);if(V0.__webglTexture===void 0)V0.__webglTexture=J.createTexture(),X.memory.textures++}if(_.samples>0&&I8(_)===!1){d.__webglMultisampledFramebuffer=J.createFramebuffer(),d.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,d.__webglMultisampledFramebuffer);for(let a=0;a<J0.length;a++){let e=J0[a];d.__webglColorRenderbuffer[a]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,d.__webglColorRenderbuffer[a]);let V0=W.convert(e.format,e.colorSpace),u0=W.convert(e.type),v=A(e.internalFormat,V0,u0,e.normalized,e.colorSpace,_.isXRRenderTarget===!0),t=k0(_);J.renderbufferStorageMultisample(J.RENDERBUFFER,t,v,_.width,_.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+a,J.RENDERBUFFER,d.__webglColorRenderbuffer[a])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),_.depthBuffer)d.__webglDepthRenderbuffer=J.createRenderbuffer(),g0(d.__webglDepthRenderbuffer,_,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(F0){$.bindTexture(J.TEXTURE_CUBE_MAP,U0.__webglTexture),V8(J.TEXTURE_CUBE_MAP,z);for(let a=0;a<6;a++)if(z.mipmaps.length>0)for(let e=0;e<z.mipmaps.length;e++)m0(d.__webglFramebuffer[a][e],_,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+a,e);else m0(d.__webglFramebuffer[a],_,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0);if(B(z))C(J.TEXTURE_CUBE_MAP);else if(z.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,z.mipmaps.length-1);$.unbindTexture()}else if(L0){for(let a=0,e=J0.length;a<e;a++){let V0=J0[a],u0=Z.get(V0),v=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)v=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(v,u0.__webglTexture),V8(v,V0),m0(d.__webglFramebuffer,_,V0,J.COLOR_ATTACHMENT0+a,v,0),B(V0))C(v)}$.unbindTexture()}else{let a=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)a=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(a,U0.__webglTexture),V8(a,z),z.mipmaps.length>0)for(let e=0;e<z.mipmaps.length;e++)m0(d.__webglFramebuffer[e],_,z,J.COLOR_ATTACHMENT0,a,e);else m0(d.__webglFramebuffer,_,z,J.COLOR_ATTACHMENT0,a,0);if(B(z))C(a);else if(z.mipmaps.length>0)J.texParameteri(a,J.TEXTURE_MAX_LEVEL,z.mipmaps.length-1);$.unbindTexture()}if(_.depthBuffer)Y8(_)}function c8(_){let z=_.textures;for(let d=0,U0=z.length;d<U0;d++){let J0=z[d];if(B(J0)&&J0.mipmapsAutoUpdate===!0){let F0=w(_),L0=Z.get(J0).__webglTexture;$.bindTexture(F0,L0),C(F0),$.unbindTexture()}}}let $8=[];function g8(_){if(_.samples>0){if(I8(_)===!1){let{textures:z,width:d,height:U0}=_,J0=J.COLOR_BUFFER_BIT,F0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,L0=Z.get(_),a=z.length>1;if(a)for(let V0=0;V0<z.length;V0++)$.bindFramebuffer(J.FRAMEBUFFER,L0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+V0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,L0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+V0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,L0.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,L0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,L0.__webglFramebuffer);for(let V0=0;V0<z.length;V0++){if(_.resolveDepthBuffer){if(_.depthBuffer)J0|=J.DEPTH_BUFFER_BIT;if(_.stencilBuffer&&_.resolveStencilBuffer)J0|=J.STENCIL_BUFFER_BIT}if(a){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,L0.__webglColorRenderbuffer[V0]);let u0=Z.get(z[V0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,u0,0)}if(J.blitFramebuffer(0,0,d,U0,0,0,d,U0,J0,J.NEAREST),U===!0){if($8.length=0,$8.push(J.COLOR_ATTACHMENT0+V0),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1)$8.push(F0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,$8)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),a)for(let V0=0;V0<z.length;V0++){$.bindFramebuffer(J.FRAMEBUFFER,L0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+V0,J.RENDERBUFFER,L0.__webglColorRenderbuffer[V0]);let u0=Z.get(z[V0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,L0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+V0,J.TEXTURE_2D,u0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,L0.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&U){let z=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[z])}}}function k0(_){return Math.min(K.maxSamples,_.samples)}function I8(_){let z=Z.get(_);return _.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function i0(_){let z=X.render.frame;if(N.get(_)!==z)N.set(_,z),_.update()}function r0(_,z){let{colorSpace:d,format:U0,type:J0}=_;if(_.isCompressedTexture===!0||_.isVideoTexture===!0)return z;if(d!==MK&&d!==H7)if(D8.getTransfer(d)===T8){if(U0!==M9||J0!==c6)s0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else c0("WebGLTextures: Unsupported texture color space:",d);return z}function n8(_){if(typeof HTMLImageElement!=="undefined"&&_ instanceof HTMLImageElement)q.width=_.naturalWidth||_.width,q.height=_.naturalHeight||_.height;else if(typeof VideoFrame!=="undefined"&&_ instanceof VideoFrame)q.width=_.displayWidth,q.height=_.displayHeight;else q.width=_.width,q.height=_.height;return q}this.allocateTextureUnit=s,this.resetTextureUnits=n,this.getTextureUnits=N0,this.setTextureUnits=q0,this.setTexture2D=C0,this.setTexture2DArray=v0,this.setTexture3D=p0,this.setTextureCube=w0,this.rebindTextures=M8,this.setupRenderTarget=x,this.updateRenderTargetMipmap=c8,this.updateMultisampleRenderTarget=g8,this.setupDepthRenderbuffer=Y8,this.setupFrameBufferTexture=m0,this.useMultisampledRTT=I8,this.dispose=p}function aF(J,Q){function $(Z,K=H7){let W,X=D8.getTransfer(K);if(Z===c6)return J.UNSIGNED_BYTE;if(Z===pZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===mZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===z5)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===O5)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===k5)return J.BYTE;if(Z===L5)return J.SHORT;if(Z===bJ)return J.UNSIGNED_SHORT;if(Z===gZ)return J.INT;if(Z===p9)return J.UNSIGNED_INT;if(Z===A6)return J.FLOAT;if(Z===Z9)return J.HALF_FLOAT;if(Z===R5)return J.ALPHA;if(Z===M5)return J.RGB;if(Z===M9)return J.RGBA;if(Z===q7)return J.DEPTH_COMPONENT;if(Z===B9)return J.DEPTH_STENCIL;if(Z===B5)return J.RED;if(Z===uZ)return J.RED_INTEGER;if(Z===N7)return J.RG;if(Z===dZ)return J.RG_INTEGER;if(Z===lZ)return J.RGBA_INTEGER;if(Z===sQ||Z===iQ||Z===oQ||Z===aQ)if(X===T8)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===sQ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===iQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===oQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===aQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===sQ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===iQ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===oQ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===aQ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===cZ||Z===nZ||Z===sZ||Z===iZ)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===cZ)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===nZ)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===sZ)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===iZ)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===oZ||Z===aZ||Z===rZ||Z===tZ||Z===eZ||Z===rQ||Z===JK)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===oZ||Z===aZ)return X===T8?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===rZ)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===tZ)return W.COMPRESSED_R11_EAC;if(Z===eZ)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===rQ)return W.COMPRESSED_RG11_EAC;if(Z===JK)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===QK||Z===$K||Z===ZK||Z===KK||Z===WK||Z===XK||Z===UK||Z===YK||Z===qK||Z===NK||Z===HK||Z===GK||Z===FK||Z===EK)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===QK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===$K)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===ZK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===KK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===WK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===XK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===UK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===YK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===qK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===NK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===HK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===GK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===FK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===EK)return X===T8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===DK||Z===VK||Z===kK)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===DK)return X===T8?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===VK)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===kK)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===LK||Z===zK||Z===tQ||Z===OK)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===LK)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===zK)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===tQ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===OK)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===Y7)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var rF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tF=`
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

}`;class SU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new q$(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new _9({vertexShader:rF,fragmentShader:tF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new $0(new s6(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jU extends K9{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,X="local-floor",Y=1,U=null,q=null,N=null,G=null,H=null,F=null,E=typeof XRWebGLBinding!=="undefined",L=new SU,V={},D=Q.getContextAttributes(),M=null,B=null,C=[],w=[],A=new r,k=null,R=null,S=new E6;S.viewport=new j8;let g=new E6;g.viewport=new j8;let P=[S,g],y=new $W,j=null,f=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let Q0=C[s];if(Q0===void 0)Q0=new mJ,C[s]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(s){let Q0=C[s];if(Q0===void 0)Q0=new mJ,C[s]=Q0;return Q0.getGripSpace()},this.getHand=function(s){let Q0=C[s];if(Q0===void 0)Q0=new mJ,C[s]=Q0;return Q0.getHandSpace()};function p(s){let Q0=w.indexOf(s.inputSource);if(Q0===-1)return;let C0=C[Q0];if(C0!==void 0)C0.update(s.inputSource,s.frame,U||W),C0.dispatchEvent({type:s.type,data:s.inputSource})}function u(){Z.removeEventListener("select",p),Z.removeEventListener("selectstart",p),Z.removeEventListener("selectend",p),Z.removeEventListener("squeeze",p),Z.removeEventListener("squeezestart",p),Z.removeEventListener("squeezeend",p),Z.removeEventListener("end",u),Z.removeEventListener("inputsourceschange",h);for(let s=0;s<C.length;s++){let Q0=w[s];if(Q0===null)continue;w[s]=null,C[s].disconnect(Q0)}j=null,f=null,L.reset();for(let s in V)delete V[s];if(J.setRenderTarget(M),H=null,G=null,N=null,Z=null,B=null,q0.stop(),$.isPresenting=!1,J.setPixelRatio(k),J.setSize(A.width,A.height,!1),R!==null){let s=R.camera;s.fov=R.fov,s.zoom=R.zoom,s.updateProjectionMatrix(),R=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(K=s,$.isPresenting===!0)s0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(X=s,$.isPresenting===!0)s0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||W},this.setReferenceSpace=function(s){U=s},this.getBaseLayer=function(){return G!==null?G:H},this.getBinding=function(){if(N===null&&E)N=new XRWebGLBinding(Z,Q);return N},this.getFrame=function(){return F},this.getSession=function(){return Z},this.setSession=async function(s){if(Z=s,Z!==null){if(M=J.getRenderTarget(),Z.addEventListener("select",p),Z.addEventListener("selectstart",p),Z.addEventListener("selectend",p),Z.addEventListener("squeeze",p),Z.addEventListener("squeezestart",p),Z.addEventListener("squeezeend",p),Z.addEventListener("end",u),Z.addEventListener("inputsourceschange",h),D.xrCompatible!==!0)await Q.makeXRCompatible();if(k=J.getPixelRatio(),J.getSize(A),!(E&&("createProjectionLayer"in XRWebGLBinding.prototype))){let C0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:K};H=new XRWebGLLayer(Z,Q,C0),Z.updateRenderState({baseLayer:H}),J.setPixelRatio(1),J.setSize(H.framebufferWidth,H.framebufferHeight,!1),B=new j6(H.framebufferWidth,H.framebufferHeight,{format:M9,type:c6,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:H.ignoreDepthValues===!1,resolveStencilBuffer:H.ignoreDepthValues===!1,storeMultisampledDepthBuffer:H.ignoreDepthValues===!1,storeMultisampledStencilBuffer:H.ignoreDepthValues===!1})}else{let C0=null,v0=null,p0=null;if(D.depth)p0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,C0=D.stencil?B9:q7,v0=D.stencil?Y7:p9;let w0={colorFormat:Q.RGBA8,depthFormat:p0,scaleFactor:K};N=this.getBinding(),G=N.createProjectionLayer(w0),Z.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),B=new j6(G.textureWidth,G.textureHeight,{format:M9,type:c6,depthTexture:new l9(G.textureWidth,G.textureHeight,v0,void 0,void 0,void 0,void 0,void 0,void 0,C0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(Y),U=null,W=await Z.requestReferenceSpace(X),q0.setContext(Z),q0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function h(s){for(let Q0=0;Q0<s.removed.length;Q0++){let C0=s.removed[Q0],v0=w.indexOf(C0);if(v0>=0)w[v0]=null,C[v0].disconnect(C0)}for(let Q0=0;Q0<s.added.length;Q0++){let C0=s.added[Q0],v0=w.indexOf(C0);if(v0===-1){for(let w0=0;w0<C.length;w0++)if(w0>=w.length){w.push(C0),v0=w0;break}else if(w[w0]===null){w[w0]=C0,v0=w0;break}if(v0===-1)break}let p0=C[v0];if(p0)p0.connect(C0)}}function i(s,Q0){if(Q0===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(Q0.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(Z===null)return;let{near:Q0,far:C0}=s;if(L.texture!==null){if(L.depthNear>0)Q0=L.depthNear;if(L.depthFar>0)C0=L.depthFar}if(y.near=g.near=S.near=Q0,y.far=g.far=S.far=C0,j!==y.near||f!==y.far)Z.updateRenderState({depthNear:y.near,depthFar:y.far}),j=y.near,f=y.far;y.layers.mask=s.layers.mask|6,S.layers.mask=y.layers.mask&-5,g.layers.mask=y.layers.mask&-3;let v0=s.parent,p0=y.cameras;i(y,v0);for(let w0=0;w0<p0.length;w0++)i(p0[w0],v0);if(y.projectionMatrix.copy(S.projectionMatrix),y.projectionMatrixInverse.copy(S.projectionMatrixInverse),R===null&&s.isPerspectiveCamera)R={camera:s,fov:s.fov,zoom:s.zoom};m(s,y,v0)};function m(s,Q0,C0){if(C0===null)s.matrix.copy(Q0.matrixWorld);else s.matrix.copy(C0.matrixWorld),s.matrix.invert(),s.matrix.multiply(Q0.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(Q0.projectionMatrix),s.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=d7*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return y},this.getFoveation=function(){if(G===null&&H===null)return;return Y},this.setFoveation=function(s){if(Y=s,G!==null)G.fixedFoveation=s;if(H!==null&&H.fixedFoveation!==void 0)H.fixedFoveation=s},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(y)},this.getCameraTexture=function(s){return V[s]};let n=null;function N0(s,Q0){if(q=Q0.getViewerPose(U||W),F=Q0,q!==null){let C0=q.views;if(H!==null)J.setRenderTargetFramebuffer(B,H.framebuffer),J.setRenderTarget(B);let v0=!1;if(C0.length!==y.cameras.length)y.cameras.length=0,v0=!0;for(let W8=0;W8<C0.length;W8++){let n0=C0[W8],V8=null;if(H!==null)V8=H.getViewport(n0);else{let G0=N.getViewSubImage(G,n0);if(V8=G0.viewport,W8===0)J.setRenderTargetTextures(B,G0.colorTexture,G0.depthStencilTexture),J.setRenderTarget(B)}let W0=P[W8];if(W0===void 0)W0=new E6,W0.layers.enable(W8),W0.viewport=new j8,P[W8]=W0;if(W0.matrix.fromArray(n0.transform.matrix),W0.matrix.decompose(W0.position,W0.quaternion,W0.scale),W0.projectionMatrix.fromArray(n0.projectionMatrix),W0.projectionMatrixInverse.copy(W0.projectionMatrix).invert(),W0.viewport.set(V8.x,V8.y,V8.width,V8.height),W8===0)y.matrix.copy(W0.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale);if(v0===!0)y.cameras.push(W0)}let p0=Z.enabledFeatures;if(p0&&p0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&E){N=$.getBinding();let W8=N.getDepthInformation(C0[0]);if(W8&&W8.isValid&&W8.texture)L.init(W8,Z.renderState)}if(p0&&p0.includes("camera-access")&&E){J.state.unbindTexture(),N=$.getBinding();for(let W8=0;W8<C0.length;W8++){let n0=C0[W8].camera;if(n0){let V8=V[n0];if(!V8)V8=new q$,V[n0]=V8;let W0=N.getCameraImage(n0);V8.sourceTexture=W0}}}}for(let C0=0;C0<C.length;C0++){let v0=w[C0],p0=C[C0];if(v0!==null&&p0!==void 0)p0.update(v0,Q0,U||W)}if(n)n(s,Q0);if(Q0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Q0});F=null}let q0=new DU;q0.setAnimationLoop(N0),this.setAnimationLoop=function(s){n=s},this.dispose=function(){}}}var eF=new z8,vU=new J8;vU.set(-1,0,0,0,1,0,0,0,1);function JE(J,Q){function $(V,D){if(V.matrixAutoUpdate===!0)V.updateMatrix();D.value.copy(V.matrix)}function Z(V,D){if(D.color.getRGB(V.fogColor.value,uK(J)),D.isFog)V.fogNear.value=D.near,V.fogFar.value=D.far;else if(D.isFogExp2)V.fogDensity.value=D.density}function K(V,D,M,B,C){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)W(V,D);else if(D.isMeshLambertMaterial){if(W(V,D),D.envMap)V.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)W(V,D),G(V,D);else if(D.isMeshPhongMaterial){if(W(V,D),N(V,D),D.envMap)V.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(W(V,D),H(V,D),D.isMeshPhysicalMaterial)F(V,D,C)}else if(D.isMeshMatcapMaterial)W(V,D),E(V,D);else if(D.isMeshDepthMaterial)W(V,D);else if(D.isMeshDistanceMaterial)W(V,D),L(V,D);else if(D.isMeshNormalMaterial)W(V,D);else if(D.isLineBasicMaterial){if(X(V,D),D.isLineDashedMaterial)Y(V,D)}else if(D.isPointsMaterial)U(V,D,M,B);else if(D.isSpriteMaterial)q(V,D);else if(D.isShadowMaterial)V.color.value.copy(D.color),V.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function W(V,D){if(V.opacity.value=D.opacity,D.color)V.diffuse.value.copy(D.color);if(D.emissive)V.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)V.map.value=D.map,$(D.map,V.mapTransform);if(D.alphaMap)V.alphaMap.value=D.alphaMap,$(D.alphaMap,V.alphaMapTransform);if(D.bumpMap){if(V.bumpMap.value=D.bumpMap,$(D.bumpMap,V.bumpMapTransform),V.bumpScale.value=D.bumpScale,D.side===N6)V.bumpScale.value*=-1}if(D.normalMap){if(V.normalMap.value=D.normalMap,$(D.normalMap,V.normalMapTransform),V.normalScale.value.copy(D.normalScale),D.side===N6)V.normalScale.value.negate()}if(D.displacementMap)V.displacementMap.value=D.displacementMap,$(D.displacementMap,V.displacementMapTransform),V.displacementScale.value=D.displacementScale,V.displacementBias.value=D.displacementBias;if(D.emissiveMap)V.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,V.emissiveMapTransform);if(D.specularMap)V.specularMap.value=D.specularMap,$(D.specularMap,V.specularMapTransform);if(D.alphaTest>0)V.alphaTest.value=D.alphaTest;let M=Q.get(D),B=M.envMap,C=M.envMapRotation;if(B){if(V.envMap.value=B,V.envMapRotation.value.setFromMatrix4(eF.makeRotationFromEuler(C)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)V.envMapRotation.value.premultiply(vU);V.reflectivity.value=D.reflectivity,V.ior.value=D.ior,V.refractionRatio.value=D.refractionRatio}if(D.lightMap)V.lightMap.value=D.lightMap,V.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,V.lightMapTransform);if(D.aoMap)V.aoMap.value=D.aoMap,V.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,V.aoMapTransform)}function X(V,D){if(V.diffuse.value.copy(D.color),V.opacity.value=D.opacity,D.map)V.map.value=D.map,$(D.map,V.mapTransform)}function Y(V,D){V.dashSize.value=D.dashSize,V.totalSize.value=D.dashSize+D.gapSize,V.scale.value=D.scale}function U(V,D,M,B){if(V.diffuse.value.copy(D.color),V.opacity.value=D.opacity,V.size.value=D.size*M,V.scale.value=B*0.5,D.map)V.map.value=D.map,$(D.map,V.uvTransform);if(D.alphaMap)V.alphaMap.value=D.alphaMap,$(D.alphaMap,V.alphaMapTransform);if(D.alphaTest>0)V.alphaTest.value=D.alphaTest}function q(V,D){if(V.diffuse.value.copy(D.color),V.opacity.value=D.opacity,V.rotation.value=D.rotation,D.map)V.map.value=D.map,$(D.map,V.mapTransform);if(D.alphaMap)V.alphaMap.value=D.alphaMap,$(D.alphaMap,V.alphaMapTransform);if(D.alphaTest>0)V.alphaTest.value=D.alphaTest}function N(V,D){V.specular.value.copy(D.specular),V.shininess.value=Math.max(D.shininess,0.0001)}function G(V,D){if(D.gradientMap)V.gradientMap.value=D.gradientMap}function H(V,D){if(V.metalness.value=D.metalness,D.metalnessMap)V.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,V.metalnessMapTransform);if(V.roughness.value=D.roughness,D.roughnessMap)V.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,V.roughnessMapTransform);if(D.envMap)V.envMapIntensity.value=D.envMapIntensity}function F(V,D,M){if(V.ior.value=D.ior,D.diffuseRoughness>0){if(V.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)V.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,V.diffuseRoughnessMapTransform)}if(D.sheen>0){if(V.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),V.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)V.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,V.sheenColorMapTransform);if(D.sheenRoughnessMap)V.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,V.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(V.clearcoat.value=D.clearcoat,V.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)V.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,V.clearcoatMapTransform);if(D.clearcoatRoughnessMap)V.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,V.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(V.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,V.clearcoatNormalMapTransform),V.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===N6)V.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)V.dispersion.value=D.dispersion;if(D.retroreflectivity>0)V.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(V.iridescence.value=D.iridescence,V.iridescenceIOR.value=D.iridescenceIOR,V.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,V.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)V.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,V.iridescenceMapTransform);if(D.iridescenceThicknessMap)V.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,V.iridescenceThicknessMapTransform)}if(D.transmission>0){if(V.transmission.value=D.transmission,V.transmissionSamplerMap.value=M.texture,V.transmissionSamplerSize.value.set(M.width,M.height),D.transmissionMap)V.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,V.transmissionMapTransform);if(V.thickness.value=D.thickness,D.thicknessMap)V.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,V.thicknessMapTransform);V.attenuationDistance.value=D.attenuationDistance,V.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(V.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)V.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,V.anisotropyMapTransform)}if(V.specularIntensity.value=D.specularIntensity,V.specularColor.value.copy(D.specularColor),D.specularColorMap)V.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,V.specularColorMapTransform);if(D.specularIntensityMap)V.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,V.specularIntensityMapTransform)}function E(V,D){if(D.matcap)V.matcap.value=D.matcap}function L(V,D){let M=Q.get(D).light;V.referencePosition.value.setFromMatrixPosition(M.matrixWorld),V.nearDistance.value=M.shadow.camera.near,V.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function QE(J,Q,$,Z){let K={},W={};function X(M,B){let C=B.program;Z.uniformBlockBinding(M,C,K[M.id])}function Y(M,B){let C=K[M.id];if(C===void 0)E(M),C=U(M),K[M.id]=C,M.addEventListener("dispose",V);let w=B.program;Z.updateUBOMapping(M,w);let A=Q.render.frame;if(W[M.id]!==A)q(M),W[M.id]=A}function U(M){let B=J.createBuffer(),C=M.__size,w=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,C,w),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function q(M){let B=K[M.id],C=M.uniforms,w=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let A=0,k=C.length;A<k;A++){let R=C[A];if(Array.isArray(R))for(let S=0,g=R.length;S<g;S++)N(R[S],A,S,w);else N(R,A,0,w)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(M,B,C,w){if(H(M,B,C,w)===!0){let{__offset:A,value:k}=M;if(Array.isArray(k)){let R=0;for(let S=0;S<k.length;S++){let g=k[S],P=L(g,!0);G(g,M.__data,R),R+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else G(k,M.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,M.__data)}}function G(M,B,C){if(typeof M==="number"||typeof M==="boolean")B[C]=M;else if(M.isMatrix3)B[C]=M.elements[0],B[C+1]=M.elements[1],B[C+2]=M.elements[2],B[C+3]=0,B[C+4]=M.elements[3],B[C+5]=M.elements[4],B[C+6]=M.elements[5],B[C+7]=0,B[C+8]=M.elements[6],B[C+9]=M.elements[7],B[C+10]=M.elements[8],B[C+11]=0;else if(ArrayBuffer.isView(M))B.set(M.subarray(0,B.length-C),C);else M.toArray(B,C)}function H(M,B,C,w){let A=M.value,k=B+"_"+C;if(Array.isArray(A)){if(w[k]===void 0)w[k]=[];let R=w[k],S=!1;for(let g=0;g<A.length;g++)if(F(A[g],R,g)===!0)S=!0;return S}return F(A,w,k)}function F(M,B,C){if(B[C]===void 0){if(typeof M==="number"||typeof M==="boolean")B[C]=M;else if(ArrayBuffer.isView(M))B[C]=M.slice();else B[C]=M.clone();return!0}else{let w=B[C];if(typeof M==="number"||typeof M==="boolean"){if(w!==M)return B[C]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function E(M){let B=M.uniforms,C=0,w=16;for(let k=0,R=B.length;k<R;k++){let S=Array.isArray(B[k])?B[k]:[B[k]];for(let g=0,P=S.length;g<P;g++){let y=S[g],j=Array.isArray(y.value)?y.value:[y.value],f=Array.isArray(B[k])||Array.isArray(y.value),p=C;for(let h=0,i=j.length;h<i;h++){let m=j[h],n=L(m,f),N0=C%w,q0=N0%n.boundary,s=N0+q0;if(C+=q0,s!==0&&w-s<n.storage)C+=w-s;if(h===0)p=C;C+=n.storage}let u=y.type==="int"?Int32Array:y.type==="uint"?Uint32Array:Float32Array;y.__data=new u((C-p)/Float32Array.BYTES_PER_ELEMENT),y.__offset=p}}let A=C%w;if(A>0)C+=w-A;return M.__size=C,M.__cache={},this}function L(M,B){let C={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")C.boundary=4,C.storage=4;else if(M.isVector2)C.boundary=8,C.storage=8;else if(M.isVector3||M.isColor)C.boundary=16,C.storage=12;else if(M.isVector4)C.boundary=16,C.storage=16;else if(M.isMatrix3)C.boundary=16,C.storage=48;else if(M.isMatrix4)C.boundary=16,C.storage=64;else if(M.isTexture)s0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))C.boundary=16,C.storage=M.byteLength;else s0("WebGLRenderer: Unsupported uniform value type.",M);if(B===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function V(M){let B=M.target;B.removeEventListener("dispose",V),J.deleteBuffer(K[B.id]),delete K[B.id],delete W[B.id]}function D(){for(let M in K)J.deleteBuffer(K[M]);K={},W={}}return{bind:X,update:Y,dispose:D}}var $E=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),U9=null;function ZE(){if(U9===null)U9=new Z$($E,16,16,N7,Z9),U9.name="DFG_LUT",U9.minFilter=w6,U9.magFilter=w6,U9.wrapS=cQ,U9.wrapT=cQ,U9.generateMipmaps=!1,U9.needsUpdate=!0;return U9}class NW{constructor(J={}){let{canvas:Q=T5(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:X=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:U=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:G=!1,outputBufferType:H=c6}=J;this.isWebGLRenderer=!0;let F;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=$.getContextAttributes().alpha}else F=W;let E=H,L=new Set([lZ,dZ,uZ]),V=new Set([c6,p9,bJ,Y7,pZ,mZ]),D=new Uint32Array(4),M=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,A=[],k=[],R=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,g=!1,P=null,y=null,j=null,f=null;this._outputColorSpace=m9;let p=0,u=0,h=null,i=-1,m=null,n=new j8,N0=new j8,q0=null,s=new e0(0),Q0=0,C0=Q.width,v0=Q.height,p0=1,w0=null,L8=null,W8=new j8(0,0,C0,v0),n0=new j8(0,0,C0,v0),V8=!1,W0=new Z7,G0=new W$,E0=!1,A0=!1,T0=new z8,m0=new I,g0=new j8,N8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y8=!1;function M8(){return h===null?p0:1}let x=$;function c8(O,b){return Q.getContext(O,b)}let $8,g8,k0,I8,i0,r0,n8,_,z,d,U0,J0,F0,L0,a,e,V0,u0,v,t,X0,H0,M0;try{let O={alpha:!0,depth:Z,stencil:K,antialias:X,premultipliedAlpha:Y,preserveDrawingBuffer:U,powerPreference:q,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${yX}`);if(Q.addEventListener("webglcontextlost",D0,!1),Q.addEventListener("webglcontextrestored",K8,!1),Q.addEventListener("webglcontextcreationerror",x0,!1),x===null){if(x=c8("webgl2",O),x===null)if(c8("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}I0()}catch(O){throw Q.removeEventListener("webglcontextlost",D0,!1),Q.removeEventListener("webglcontextrestored",K8,!1),Q.removeEventListener("webglcontextcreationerror",x0,!1),c0("WebGLRenderer: "+O.message),O}function I0(){if($8=new EG(x),$8.init(),X0=new aF(x,$8),g8=new ZG(x,$8,J,X0),k0=new iF(x,$8),g8.reversedDepthBuffer&&G)k0.buffers.depth.setReversed(!0);y=x.createFramebuffer(),j=x.createFramebuffer(),f=x.createFramebuffer(),I8=new kG(x),i0=new fF,r0=new oF(x,$8,k0,i0,g8,X0,I8),n8=new FG(S),_=new Vq(x),H0=new QG(x,_),z=new DG(x,_,I8,H0),d=new zG(x,z,_,H0,I8),u0=new LG(x,g8,r0),a=new KG(i0),U0=new vF(S,n8,$8,g8,H0,a),J0=new JE(S,i0),F0=new hF,L0=new uF($8),V0=new JG(S,n8,k0,d,F,Y),e=new sF(S,d,g8),M0=new QE(x,I8,g8,k0),v=new $G(x,$8,I8),t=new VG(x,$8,I8),I8.programs=U0.programs,S.capabilities=g8,S.extensions=$8,S.properties=i0,S.renderLists=F0,S.shadowMap=e,S.state=k0,S.info=I8}if(E!==c6)R=new RG(E,Q.width,Q.height,X,Z,K);let S0=new jU(S,x);this.xr=S0,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let O=$8.get("WEBGL_lose_context");if(O)O.loseContext()},this.forceContextRestore=function(){let O=$8.get("WEBGL_lose_context");if(O)O.restoreContext()},this.getPixelRatio=function(){return p0},this.setPixelRatio=function(O){if(O===void 0||O===p0)return;p0=O,this.setSize(C0,v0,!1)},this.getSize=function(O){return O.set(C0,v0)},this.setSize=function(O,b,o=!0){if(S0.isPresenting){s0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(C0=O,v0=b,Q.width=Math.floor(O*p0),Q.height=Math.floor(b*p0),o===!0)Q.style.width=O+"px",Q.style.height=b+"px";if(R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,O,b)},this.getDrawingBufferSize=function(O){return O.set(C0*p0,v0*p0).floor()},this.setDrawingBufferSize=function(O,b,o){if(C0=O,v0=b,p0=o,Q.width=Math.floor(O*o),Q.height=Math.floor(b*o),R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,O,b)},this.setEffects=function(O){if(E===c6){c0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let b=0;b<O.length;b++)if(O[b].isOutputPass===!0){s0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(n)},this.getViewport=function(O){return O.copy(W8)},this.setViewport=function(O,b,o,l){if(O.isVector4)W8.set(O.x,O.y,O.z,O.w);else W8.set(O,b,o,l);k0.viewport(n.copy(W8).multiplyScalar(M8()).round())},this.getScissor=function(O){return O.copy(n0)},this.setScissor=function(O,b,o,l){if(O.isVector4)n0.set(O.x,O.y,O.z,O.w);else n0.set(O,b,o,l);k0.scissor(N0.copy(n0).multiplyScalar(M8()).round())},this.getScissorTest=function(){return V8},this.setScissorTest=function(O){k0.setScissorTest(V8=O)},this.setOpaqueSort=function(O){w0=O},this.setTransparentSort=function(O){L8=O},this.getClearColor=function(O){return O.copy(V0.getClearColor())},this.setClearColor=function(){V0.setClearColor(...arguments)},this.getClearAlpha=function(){return V0.getClearAlpha()},this.setClearAlpha=function(){V0.setClearAlpha(...arguments)},this.clear=function(O=!0,b=!0,o=!0){let l=0;if(O){let c=!1;if(h!==null){let z0=h.texture.format;c=L.has(z0)}if(c){let z0=h.texture.type,y0=V.has(z0),O0=V0.getClearColor(),_0=V0.getClearAlpha(),d0=O0.r,a0=O0.g,E8=O0.b;if(y0)D[0]=d0,D[1]=a0,D[2]=E8,D[3]=_0,x.clearBufferuiv(x.COLOR,0,D);else M[0]=d0,M[1]=a0,M[2]=E8,M[3]=_0,x.clearBufferiv(x.COLOR,0,M)}else l|=x.COLOR_BUFFER_BIT}if(b)l|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(o)l|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(l!==0)x.clear(l)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),P=O},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",D0,!1),Q.removeEventListener("webglcontextrestored",K8,!1),Q.removeEventListener("webglcontextcreationerror",x0,!1),R!==null)R.dispose();V0.dispose(),F0.dispose(),L0.dispose(),r0.dispose(),i0.dispose(),n8.dispose(),d.dispose(),z.dispose(),H0.dispose(),M0.dispose(),U0.dispose(),S0.dispose(),S0.removeEventListener("sessionstart",bW),S0.removeEventListener("sessionend",xW),i9.stop()};function D0(O){O.preventDefault(),_J("WebGLRenderer: Context Lost."),g=!0}function K8(){_J("WebGLRenderer: Context Restored."),g=!1;let O=I8.autoReset,b=e.enabled,o=e.autoUpdate,l=e.needsUpdate,c=e.type;I0(),I8.autoReset=O,e.enabled=b,e.autoUpdate=o,e.needsUpdate=l,e.type=c}function x0(O){c0("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function B0(O){let b=O.target;b.removeEventListener("dispose",B0),q8(b)}function q8(O){p8(O),i0.remove(O)}function p8(O){let b=i0.get(O).programs;if(b!==void 0){if(b.forEach(function(o){U0.releaseProgram(o)}),O.isShaderMaterial||O.isNodeMaterial)U0.releaseShaderCache(O)}}this.renderBufferDirect=function(O,b,o,l,c,z0){if(b===null)b=N8;let y0=c.isMesh&&c.matrixWorld.determinantAffine()<0,O0=p1(O,b,o,l,c);k0.setMaterial(l,y0);let _0=o.index,d0=1;if(l.wireframe===!0){if(_0=z.getWireframeAttribute(o),_0===void 0)return;d0=2}let a0=o.drawRange,E8=o.attributes.position,b0=a0.start*d0,H8=(a0.start+a0.count)*d0;if(z0!==null)b0=Math.max(b0,z0.start*d0),H8=Math.min(H8,(z0.start+z0.count)*d0);if(_0!==null)b0=Math.max(b0,0),H8=Math.min(H8,_0.count);else if(E8!==void 0&&E8!==null)b0=Math.max(b0,0),H8=Math.min(H8,E8.count);let b8=H8-b0;if(b8<0||b8===1/0)return;H0.setup(c,l,O0,o,_0);let S8,A8=v;if(_0!==null)S8=_.get(_0),A8=t,A8.setIndex(S8);if(c.isMesh)if(l.wireframe===!0)k0.setLineWidth(l.wireframeLinewidth*M8()),A8.setMode(x.LINES);else A8.setMode(x.TRIANGLES);else if(c.isLine){let X6=l.linewidth;if(X6===void 0)X6=1;if(k0.setLineWidth(X6*M8()),c.isLineSegments)A8.setMode(x.LINES);else if(c.isLineLoop)A8.setMode(x.LINE_LOOP);else A8.setMode(x.LINE_STRIP)}else if(c.isPoints)A8.setMode(x.POINTS);else if(c.isSprite)A8.setMode(x.TRIANGLES);if(c.isBatchedMesh)if(!$8.get("WEBGL_multi_draw")){let{_multiDrawStarts:X6,_multiDrawCounts:h0,_multiDrawCount:G6}=c,B8=_0?_.get(_0).bytesPerElement:1,o9=i0.get(l).currentProgram.getUniforms();for(let U6=0;U6<G6;U6++)o9.setValue(x,"_gl_DrawID",U6),A8.render(X6[U6]/B8,h0[U6])}else A8.renderMultiDraw(c._multiDrawStarts,c._multiDrawCounts,c._multiDrawCount);else if(c.isInstancedMesh)A8.renderInstances(b0,b8,c.count);else if(o.isInstancedBufferGeometry){let X6=o._maxInstanceCount!==void 0?o._maxInstanceCount:1/0,h0=Math.min(o.instanceCount,X6);A8.renderInstances(b0,b8,h0)}else A8.render(b0,b8)};function C6(O,b,o,l){if(P!==null&&O.isNodeMaterial)P.setObject(l,O);if(E0===!0)a.setState(O,o,!1);if(O.transparent===!0&&O.side===Q6&&O.forceSinglePass===!1)O.side=N6,O.needsUpdate=!0,HJ(O,b,l),O.side=i7,O.needsUpdate=!0,HJ(O,b,l),O.side=Q6;else HJ(O,b,l)}this.compile=function(O,b,o=null){if(o===null)o=O;if(P!==null)P.renderStart(O,b,o);if(w=L0.get(o),w.init(b),k.push(w),o.traverseVisible(function(c){if(c.isLight&&c.layers.test(b.layers)){if(w.pushLight(c),c.castShadow)w.pushShadow(c)}}),O!==o)O.traverseVisible(function(c){if(c.isLight&&c.layers.test(b.layers)){if(w.pushLight(c),c.castShadow)w.pushShadow(c)}});if(w.setupLights(),P!==null)P.updateLights(w.state.lightsArray);if(A0=this.localClippingEnabled,E0=a.init(this.clippingPlanes,A0),E0===!0)a.setGlobalState(this.clippingPlanes,b);if(P!==null)e.render(w.state.shadowsArray,o,b);let l=new Set;if(O.traverse(function(c){if(!(c.isMesh||c.isPoints||c.isLine||c.isSprite))return;let z0=c.material;if(z0)if(Array.isArray(z0))for(let y0=0;y0<z0.length;y0++){let O0=z0[y0];C6(O0,o,b,c),l.add(O0)}else C6(z0,o,b,c),l.add(z0)}),w=k.pop(),P!==null)P.renderEnd();return l},this.compileAsync=function(O,b,o=null){let l=this.compile(O,b,o);return new Promise((c)=>{function z0(){if(l.forEach(function(y0){let _0=i0.get(y0).currentProgram;if(_0===void 0||_0.isReady())l.delete(y0)}),l.size===0){c(O);return}setTimeout(z0,10)}if($8.get("KHR_parallel_shader_compile")!==null)z0();else setTimeout(z0,10)})};let o$=null;function x1(O){if(o$)o$(O)}function bW(){i9.stop()}function xW(){i9.start()}let i9=new DU;if(i9.setAnimationLoop(x1),typeof self!=="undefined")i9.setContext(self);this.setAnimationLoop=function(O){o$=O,S0.setAnimationLoop(O),O===null?i9.stop():i9.start()},S0.addEventListener("sessionstart",bW),S0.addEventListener("sessionend",xW),this.render=function(O,b){if(b!==void 0&&b.isCamera!==!0){c0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(P!==null)P.renderStart(O,b);let o=S0.enabled===!0&&S0.isPresenting===!0,l=R!==null&&(h===null||o)&&R.begin(S,h);if(O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(b.parent===null&&b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(S0.enabled===!0&&S0.isPresenting===!0&&(R===null||R.isCompositing()===!1)){if(S0.cameraAutoUpdate===!0)S0.updateCamera(b);b=S0.getCamera()}if(O.isScene===!0)O.onBeforeRender(S,O,b,h);if(w=L0.get(O,k.length),w.init(b),w.state.textureUnits=r0.getTextureUnits(),k.push(w),T0.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera)G0.setFromArrayCamera(b);else W0.setFromProjectionMatrix(T0,wK,b.reversedDepth);if(A0=this.localClippingEnabled,E0=a.init(this.clippingPlanes,A0),C=F0.get(O,A.length),C.init(),A.push(C),this.info.render.frame++,S0.enabled===!0&&S0.isPresenting===!0){let y0=S.xr.getDepthSensingMesh();if(y0!==null)a$(y0,b,-1/0,S.sortObjects)}if(a$(O,b,0,S.sortObjects),C.finish(),P!==null)P.updateLights(w.state.lightsArray);if(S.sortObjects===!0)C.sort(w0,L8);if(Y8=S0.enabled===!1||S0.isPresenting===!1||S0.hasDepthSensing()===!1,Y8)V0.addToRenderList(C,O);if(this.info.autoReset===!0)this.info.reset();if(E0===!0)a.beginShadows();let c=w.state.shadowsArray;if(e.render(c,O,b),E0===!0)a.endShadows();if((l&&R.hasRenderPass())===!1){let{opaque:y0,transmissive:O0}=C;if(w.setupLights(),b.isArrayCamera){let _0=b.cameras;if(O0.length>0)for(let d0=0,a0=_0.length;d0<a0;d0++){let E8=_0[d0];pW(y0,O0,O,E8)}if(Y8)V0.render(O);for(let d0=0,a0=_0.length;d0<a0;d0++){let E8=_0[d0];gW(C,O,E8,E8.viewport)}}else{if(O0.length>0)pW(y0,O0,O,b);if(Y8)V0.render(O);gW(C,O,b)}}if(h!==null&&u===0)r0.updateMultisampleRenderTarget(h),r0.updateRenderTargetMipmap(h);if(l)R.end(S);if(O.isScene===!0)O.onAfterRender(S,O,b);if(H0.resetDefaultState(),i=-1,m=null,k.pop(),k.length>0){if(w=k[k.length-1],r0.setTextureUnits(w.state.textureUnits),E0===!0)a.setGlobalState(S.clippingPlanes,w.state.camera)}else w=null;if(A.pop(),A.length>0)C=A[A.length-1];else C=null;if(P!==null)P.renderEnd()};function a$(O,b,o,l){if(O.visible===!1)return;if(O.layers.test(b.layers)){if(O.isGroup)o=O.renderOrder;else if(O.isLOD){if(O.autoUpdate===!0)O.update(b)}else if(O.isLight){if(w.pushLight(O),O.castShadow)w.pushShadow(O)}else if(O.isSprite){let y0=b.isArrayCamera?G0:W0;if(!O.frustumCulled||O.intersectsFrustum(y0)){if(l)g0.setFromMatrixPosition(O.matrixWorld).applyMatrix4(T0);let O0=d.update(O),_0=O.material;if(_0.visible)C.push(O,O0,_0,o,g0.z,null,b)}}else if(O.isMesh||O.isLine||O.isPoints){let y0=b.isArrayCamera?G0:W0;if(!O.frustumCulled||O.intersectsFrustum(y0)){let O0=d.update(O),_0=O.material;if(l){if(O.boundingSphere!==void 0){if(O.boundingSphere===null)O.computeBoundingSphere();g0.copy(O.boundingSphere.center)}else{if(O0.boundingSphere===null)O0.computeBoundingSphere();g0.copy(O0.boundingSphere.center)}g0.applyMatrix4(O.matrixWorld).applyMatrix4(T0)}if(Array.isArray(_0)){let d0=O0.groups;for(let a0=0,E8=d0.length;a0<E8;a0++){let b0=d0[a0],H8=_0[b0.materialIndex];if(H8&&H8.visible)C.push(O,O0,H8,o,g0.z,b0,b)}}else if(_0.visible)C.push(O,O0,_0,o,g0.z,null,b)}}}let z0=O.children;for(let y0=0,O0=z0.length;y0<O0;y0++)a$(z0[y0],b,o,l)}function gW(O,b,o,l){let{opaque:c,transmissive:z0,transparent:y0}=O;if(w.setupLightsView(o),E0===!0)a.setGlobalState(S.clippingPlanes,o);if(l)k0.viewport(n.copy(l));if(c.length>0)NQ(c,b,o);if(z0.length>0)NQ(z0,b,o);if(y0.length>0)NQ(y0,b,o);k0.buffers.depth.setTest(!0),k0.buffers.depth.setMask(!0),k0.buffers.color.setMask(!0),k0.setPolygonOffset(!1)}function pW(O,b,o,l){if((o.isScene===!0?o.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[l.id]===void 0){let b0=$8.has("EXT_color_buffer_half_float")||$8.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[l.id]=new j6(1,1,{generateMipmaps:!0,type:b0?Z9:c6,minFilter:a7,samples:Math.max(4,g8.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:D8.workingColorSpace})}let z0=w.state.transmissionRenderTarget[l.id],y0=l.viewport||n;z0.setSize(y0.z*S.transmissionResolutionScale,y0.w*S.transmissionResolutionScale);let O0=S.getRenderTarget(),_0=S.getActiveCubeFace(),d0=S.getActiveMipmapLevel();if(S.setRenderTarget(z0),S.getClearColor(s),Q0=S.getClearAlpha(),Q0<1)S.setClearColor(16777215,0.5);if(S.clear(),Y8)V0.render(o);let a0=S.toneMapping;S.toneMapping=$9;let E8=l.viewport;if(l.viewport!==void 0)l.viewport=void 0;if(w.setupLightsView(l),E0===!0)a.setGlobalState(S.clippingPlanes,l);if(NQ(O,o,l),r0.updateMultisampleRenderTarget(z0),r0.updateRenderTargetMipmap(z0),$8.has("WEBGL_multisampled_render_to_texture")===!1){let b0=!1;for(let H8=0,b8=b.length;H8<b8;H8++){let S8=b[H8],{object:A8,geometry:X6,material:h0,group:G6}=S8;if(h0.side===Q6&&A8.layers.test(l.layers)){let B8=h0.side;h0.side=N6,h0.needsUpdate=!0,mW(A8,o,l,X6,h0,G6),h0.side=B8,h0.needsUpdate=!0,b0=!0}}if(b0===!0)r0.updateMultisampleRenderTarget(z0),r0.updateRenderTargetMipmap(z0)}if(S.setRenderTarget(O0,_0,d0),S.setClearColor(s,Q0),E8!==void 0)l.viewport=E8;S.toneMapping=a0}function NQ(O,b,o){let l=b.isScene===!0?b.overrideMaterial:null;for(let c=0,z0=O.length;c<z0;c++){let y0=O[c],{object:O0,geometry:_0,group:d0}=y0,a0=y0.material;if(a0.allowOverride===!0&&l!==null)a0=l;if(O0.layers.test(o.layers))mW(O0,b,o,_0,a0,d0)}}function mW(O,b,o,l,c,z0){if(P!==null&&c.isNodeMaterial)P.setObject(O,c);if(O.onBeforeRender(S,b,o,l,c,z0),O.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),c.onBeforeRender(S,b,o,l,O,z0),c.transparent===!0&&c.side===Q6&&c.forceSinglePass===!1)c.side=N6,c.needsUpdate=!0,S.renderBufferDirect(o,b,l,c,O,z0),c.side=i7,c.needsUpdate=!0,S.renderBufferDirect(o,b,l,c,O,z0),c.side=Q6;else S.renderBufferDirect(o,b,l,c,O,z0);O.onAfterRender(S,b,o,l,c,z0)}function uW(O){let b=0;for(let o of O)if(o.texture!==null)b++;return b}function HJ(O,b,o){if(b.isScene!==!0)b=N8;let l=i0.get(O),c=w.state.lights,z0=w.state.shadowsArray,y0=c.state.version,O0=U0.getParameters(O,c.state,z0,b,o,w.state.lightProbeGridArray),_0=U0.getProgramCacheKey(O0),d0=l.programs;l.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?b.environment:null,l.fog=b.fog;let a0=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;if(l.envMap=n8.get(O.envMap||l.environment,a0),l.envMapRotation=l.environment!==null&&O.envMap===null?b.environmentRotation:O.envMapRotation,d0===void 0)O.addEventListener("dispose",B0),d0=new Map,l.programs=d0,l.programVariants=new Map;let E8=d0.get(_0);if(E8!==void 0){if(l.currentProgram===E8&&l.lightsStateVersion===y0)return lW(O,O0),E8}else{if(O0.uniforms=U0.getUniforms(O),P!==null&&O.isNodeMaterial)P.build(O,o,O0);O.onBeforeCompile(O0,S),E8=U0.acquireProgram(O0,_0),d0.set(_0,E8),l.uniforms=O0.uniforms}let b0=l.uniforms;if(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)b0.clippingPlanes=a.uniform;if(lW(O,O0),l.needsLights=u1(O),l.lightsStateVersion=y0,l.needsLights)b0.ambientLightColor.value=c.state.ambient,b0.sunLights.value=c.state.sun,b0.sunLightShadows.value=c.state.sunShadow,b0.directionalLights.value=c.state.directional,b0.directionalLightShadows.value=c.state.directionalShadow,b0.spotLights.value=c.state.spot,b0.spotLightShadows.value=c.state.spotShadow,b0.rectAreaLights.value=c.state.rectArea,b0.ltc_1.value=c.state.rectAreaLTC1,b0.ltc_2.value=c.state.rectAreaLTC2,b0.pointLights.value=c.state.point,b0.pointLightShadows.value=c.state.pointShadow,b0.hemisphereLights.value=c.state.hemi,b0.sunShadowMatrix.value=c.state.sunShadowMatrix,b0.sunShadowCascade.value=c.state.sunShadowCascade,b0.directionalShadowMatrix.value=c.state.directionalShadowMatrix,b0.spotLightMatrix.value=c.state.spotLightMatrix,b0.spotLightMap.value=c.state.spotLightMap,b0.pointShadowMatrix.value=c.state.pointShadowMatrix;return l.numLightProbeGrids=uW(w.state.lightProbeGridArray),l.currentProgram=E8,l.uniformsList=null,E8}function g1(O,b,o,l,c){let z0=i0.get(O),y0=z0.currentProgram.id+","+l+","+c,O0=z0.programVariants.get(y0);if(O0===void 0)O0=HJ(O,b,o),z0.programVariants.set(y0,O0);else z0.currentProgram=O0,z0.uniformsList=null,z0.outputColorSpace=l,z0.toneMapping=c;return O0}function dW(O){if(O.uniformsList===null){let b=O.currentProgram.getUniforms();O.uniformsList=QQ.seqWithValue(b.seq,O.uniforms)}return O.uniformsList}function lW(O,b){let o=i0.get(O);o.outputColorSpace=b.outputColorSpace,o.batching=b.batching,o.batchingColor=b.batchingColor,o.instancing=b.instancing,o.instancingColor=b.instancingColor,o.instancingMorph=b.instancingMorph,o.skinning=b.skinning,o.morphTargets=b.morphTargets,o.morphNormals=b.morphNormals,o.morphColors=b.morphColors,o.morphTargetsCount=b.morphTargetsCount,o.numClippingPlanes=b.numClippingPlanes,o.numIntersection=b.numClipIntersection,o.vertexAlphas=b.vertexAlphas,o.vertexTangents=b.vertexTangents,o.toneMapping=b.toneMapping}function p1(O,b,o,l,c){if(b.isScene!==!0)b=N8;r0.resetTextureUnits();let z0=b.fog,y0=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?b.environment:null,O0=h===null?S.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:D8.workingColorSpace,_0=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,d0=n8.get(l.envMap||y0,_0),a0=l.vertexColors===!0&&!!o.attributes.color&&o.attributes.color.itemSize===4,E8=!!o.attributes.tangent&&(!!l.normalMap||l.anisotropy>0),b0=!!o.morphAttributes.position,H8=!!o.morphAttributes.normal,b8=!!o.morphAttributes.color,S8=$9;if(l.toneMapped){if(h===null||h.isXRRenderTarget===!0)S8=S.toneMapping}let A8=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,X6=A8!==void 0?A8.length:0,h0=i0.get(l),G6=w.state.lights;if(E0===!0){if(A0===!0||O!==m){let v8=O===m&&l.id===i;a.setState(l,O,v8)}}let B8=!1,o9=!1;if(l.version===h0.__version){if(h0.needsLights&&h0.lightsStateVersion!==G6.state.version)B8=!0;else if(c.isBatchedMesh&&h0.batching===!1)B8=!0;else if(!c.isBatchedMesh&&h0.batching===!0)B8=!0;else if(c.isBatchedMesh&&h0.batchingColor===!0&&c._colorsTexture===null)B8=!0;else if(c.isBatchedMesh&&h0.batchingColor===!1&&c._colorsTexture!==null)B8=!0;else if(c.isInstancedMesh&&h0.instancing===!1)B8=!0;else if(!c.isInstancedMesh&&h0.instancing===!0)B8=!0;else if(c.isSkinnedMesh&&h0.skinning===!1)B8=!0;else if(!c.isSkinnedMesh&&h0.skinning===!0)B8=!0;else if(c.isInstancedMesh&&h0.instancingColor===!0&&c.instanceColor===null)B8=!0;else if(c.isInstancedMesh&&h0.instancingColor===!1&&c.instanceColor!==null)B8=!0;else if(c.isInstancedMesh&&h0.instancingMorph===!0&&c.morphTexture===null)B8=!0;else if(c.isInstancedMesh&&h0.instancingMorph===!1&&c.morphTexture!==null)B8=!0;else if(h0.envMap!==d0)B8=!0;else if(l.fog===!0&&h0.fog!==z0)B8=!0;else if(h0.numClippingPlanes!==void 0&&(h0.numClippingPlanes!==a.numPlanes||h0.numIntersection!==a.numIntersection))B8=!0;else if(h0.vertexAlphas!==a0)B8=!0;else if(h0.vertexTangents!==E8)B8=!0;else if(h0.morphTargets!==b0)B8=!0;else if(h0.morphNormals!==H8)B8=!0;else if(h0.morphColors!==b8)B8=!0;else if(h0.morphTargetsCount!==X6)B8=!0;else if(h0.numLightProbeGrids!==uW(w.state.lightProbeGridArray))B8=!0;else if(h0.outputColorSpace!==O0||h0.toneMapping!==S8)o9=!0}else B8=!0,h0.__version=l.version;let U6=h0.currentProgram;if(B8===!0||o9===!0){if(U6=o9===!0?g1(l,b,c,O0,S8):HJ(l,b,c),P&&l.isNodeMaterial)P.onUpdateProgram(l,U6,h0)}let HQ=!1,j9=!1,a9=!1,O8=U6.getUniforms(),r8=h0.uniforms;if(k0.useProgram(U6.program))HQ=!0,j9=!0,a9=!0;if(l.id!==i)i=l.id,j9=!0;if(HQ||m!==O){if(k0.buffers.depth.getReversed()&&O.reversedDepth!==!0)O._reversedDepth=!0,O.updateProjectionMatrix();O8.setValue(x,"projectionMatrix",O.projectionMatrix),O8.setValue(x,"viewMatrix",O.matrixWorldInverse);let s8=O8.map.cameraPosition;if(s8!==void 0)s8.setValue(x,m0.setFromMatrixPosition(O.matrixWorld));if(g8.logarithmicDepthBuffer)O8.setValue(x,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2));if(l.isMeshPhongMaterial||l.isMeshToonMaterial||l.isMeshLambertMaterial||l.isMeshBasicMaterial||l.isMeshStandardMaterial||l.isShaderMaterial)O8.setValue(x,"isOrthographic",O.isOrthographicCamera===!0);if(m!==O)m=O,j9=!0,a9=!0}if(h0.needsLights){if(G6.state.sunShadowMap.length>0)O8.setValue(x,"sunShadowMap",G6.state.sunShadowMap,r0);if(G6.state.directionalShadowMap.length>0)O8.setValue(x,"directionalShadowMap",G6.state.directionalShadowMap,r0);if(G6.state.spotShadowMap.length>0)O8.setValue(x,"spotShadowMap",G6.state.spotShadowMap,r0);if(G6.state.pointShadowMap.length>0)O8.setValue(x,"pointShadowMap",G6.state.pointShadowMap,r0)}if(c.isSkinnedMesh){O8.setOptional(x,c,"bindMatrix"),O8.setOptional(x,c,"bindMatrixInverse");let v8=c.skeleton;if(v8){if(v8.boneTexture===null)v8.computeBoneTexture();O8.setValue(x,"boneTexture",v8.boneTexture,r0)}}if(c.isBatchedMesh){if(O8.setOptional(x,c,"batchingTexture"),O8.setValue(x,"batchingTexture",c._matricesTexture,r0),O8.setOptional(x,c,"batchingIdTexture"),O8.setValue(x,"batchingIdTexture",c._indirectTexture,r0),O8.setOptional(x,c,"batchingColorTexture"),c._colorsTexture!==null)O8.setValue(x,"batchingColorTexture",c._colorsTexture,r0)}let p6=o.morphAttributes;if(p6.position!==void 0||p6.normal!==void 0||p6.color!==void 0)u0.update(c,o,U6);if(j9||h0.receiveShadow!==c.receiveShadow)h0.receiveShadow=c.receiveShadow,O8.setValue(x,"receiveShadow",c.receiveShadow);if((l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial)&&l.envMap===null&&b.environment!==null)r8.envMapIntensity.value=b.environmentIntensity;if(r8.dfgLUT!==void 0)r8.dfgLUT.value=ZE();if(j9){if(O8.setValue(x,"toneMappingExposure",S.toneMappingExposure),h0.needsLights)m1(r8,a9);if(z0&&l.fog===!0)J0.refreshFogUniforms(r8,z0);if(J0.refreshMaterialUniforms(r8,l,p0,v0,w.state.transmissionRenderTarget[O.id]),h0.needsLights&&h0.numLightProbeGrids>0){let v8=B,s8=0;for(let r6 of w.state.lightProbeGridArray){if(r6.texture===null)continue;v8.textures[s8]=r6.texture,v8.min[s8]=r6.boundingBox.min,v8.max[s8]=r6.boundingBox.max,v8.resolution[s8]=r6.resolution,v8.intensity[s8]=r6.intensity,s8++}for(let r6 in v8)v8[r6].length=s8;r8.probesSH.value=v8.textures,r8.probesMin.value=v8.min,r8.probesMax.value=v8.max,r8.probesResolution.value=v8.resolution,r8.probesIntensity.value=v8.intensity}QQ.upload(x,dW(h0),r8,r0)}if(l.isShaderMaterial&&l.uniformsNeedUpdate===!0)QQ.upload(x,dW(h0),r8,r0),l.uniformsNeedUpdate=!1;if(l.isSpriteMaterial)O8.setValue(x,"center",c.center);if(O8.setValue(x,"modelViewMatrix",c.modelViewMatrix),O8.setValue(x,"normalMatrix",c.normalMatrix),O8.setValue(x,"modelMatrix",c.matrixWorld),l.uniformsGroups!==void 0){let v8=l.uniformsGroups;for(let s8=0,r6=v8.length;s8<r6;s8++){let nW=v8[s8];M0.update(nW,U6),M0.bind(nW,U6)}}return U6}function m1(O,b){O.ambientLightColor.needsUpdate=b,O.sunLights.needsUpdate=b,O.sunLightShadows.needsUpdate=b,O.directionalLights.needsUpdate=b,O.directionalLightShadows.needsUpdate=b,O.pointLights.needsUpdate=b,O.pointLightShadows.needsUpdate=b,O.spotLights.needsUpdate=b,O.spotLightShadows.needsUpdate=b,O.rectAreaLights.needsUpdate=b,O.hemisphereLights.needsUpdate=b}function u1(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return p},this.getActiveMipmapLevel=function(){return u},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(O,b,o){let l=i0.get(O);if(l.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,l.__autoAllocateDepthBuffer===!1)l.__useRenderToTexture=!1;i0.get(O.texture).__webglTexture=b,i0.get(O.depthTexture).__webglTexture=l.__autoAllocateDepthBuffer?void 0:o,l.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,b){let o=i0.get(O);o.__webglFramebuffer=b,o.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(O,b=0,o=0){h=O,p=b,u=o;let l=null,c=!1,z0=!1;if(O){let O0=i0.get(O);if(O0.__useDefaultFramebuffer!==void 0){k0.bindFramebuffer(x.FRAMEBUFFER,O0.__webglFramebuffer),n.copy(O.viewport),N0.copy(O.scissor),q0=O.scissorTest,k0.viewport(n),k0.scissor(N0),k0.setScissorTest(q0),i=-1;return}else if(O0.__webglFramebuffer===void 0)r0.setupRenderTarget(O);else if(O0.__hasExternalTextures)r0.rebindTextures(O,i0.get(O.texture).__webglTexture,i0.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let a0=O.depthTexture;if(O0.__boundDepthTexture!==a0){if(a0!==null&&i0.has(a0)&&(O.width!==a0.image.width||O.height!==a0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");r0.setupDepthRenderbuffer(O)}}let _0=O.texture;if(_0.isData3DTexture||_0.isDataArrayTexture||_0.isCompressedArrayTexture)z0=!0;let d0=i0.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget){if(Array.isArray(d0[b]))l=d0[b][o];else l=d0[b];c=!0}else if(O.samples>0&&r0.useMultisampledRTT(O)===!1)l=i0.get(O).__webglMultisampledFramebuffer;else if(Array.isArray(d0))l=d0[o];else l=d0;n.copy(O.viewport),N0.copy(O.scissor),q0=O.scissorTest}else n.copy(W8).multiplyScalar(p0).round(),N0.copy(n0).multiplyScalar(p0).round(),q0=V8;if(o!==0)l=y;if(k0.bindFramebuffer(x.FRAMEBUFFER,l))k0.drawBuffers(O,l);if(k0.viewport(n),k0.scissor(N0),k0.setScissorTest(q0),c){let O0=i0.get(O.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+b,O0.__webglTexture,o)}else if(z0){let O0=b;for(let _0=0;_0<O.textures.length;_0++){let d0=i0.get(O.textures[_0]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+_0,d0.__webglTexture,o,O0)}}else if(O!==null&&o!==0){let O0=i0.get(O.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,O0.__webglTexture,o)}i=-1};function cW(O){let b=i0.get(O);if(b.__readFormat!==O.format||b.__readType!==O.type)b.__readFormat=O.format,b.__readType=O.type,b.__formatReadable=g8.textureFormatReadable(O.format),b.__typeReadable=g8.textureTypeReadable(O.type);return b}if(this.readRenderTargetPixels=function(O,b,o,l,c,z0,y0,O0=0){if(!(O&&O.isWebGLRenderTarget)){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _0=i0.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&y0!==void 0)_0=_0[y0];if(Array.isArray(_0))_0=_0[0];if(_0){let d0=k0.getBoundFramebuffer(x.READ_FRAMEBUFFER);k0.bindFramebuffer(x.READ_FRAMEBUFFER,_0);try{let a0=O.textures[O0],E8=a0.format,b0=a0.type;if(O.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+O0);let H8=cW(a0);if(H8.__formatReadable===!1){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(H8.__typeReadable===!1){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(b>=0&&b<=O.width-l&&(o>=0&&o<=O.height-c))x.readPixels(b,o,l,c,X0.convert(E8),X0.convert(b0),z0)}finally{k0.bindFramebuffer(x.READ_FRAMEBUFFER,d0)}}},this.readRenderTargetPixelsAsync=async function(O,b,o,l,c,z0,y0,O0=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _0=i0.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&y0!==void 0)_0=_0[y0];if(Array.isArray(_0))_0=_0[0];if(_0)if(b>=0&&b<=O.width-l&&(o>=0&&o<=O.height-c)){let d0=k0.getBoundFramebuffer(x.READ_FRAMEBUFFER);k0.bindFramebuffer(x.READ_FRAMEBUFFER,_0);let a0=O.textures[O0],E8=a0.format,b0=a0.type;if(O.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+O0);let H8=cW(a0);if(H8.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(H8.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let b8=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,b8),x.bufferData(x.PIXEL_PACK_BUFFER,z0.byteLength,x.STREAM_READ),x.readPixels(b,o,l,c,X0.convert(E8),X0.convert(b0),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),k0.bindFramebuffer(x.READ_FRAMEBUFFER,d0);let S8=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await j5(x,S8,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,b8),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,z0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(b8),x.deleteSync(S8),z0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,b=null,o=0){let l=Math.pow(2,-o),c=Math.floor(O.image.width*l),z0=Math.floor(O.image.height*l),y0=b!==null?b.x:0,O0=b!==null?b.y:0;r0.setTexture2D(O,0),k0.activeTexture(x.TEXTURE0),x.copyTexSubImage2D(x.TEXTURE_2D,o,0,0,y0,O0,c,z0),k0.unbindTexture()},this.copyTextureToTexture=function(O,b,o=null,l=null,c=0,z0=0){let y0,O0,_0,d0,a0,E8,b0,H8,b8,S8=O.isCompressedTexture?O.mipmaps[z0]:O.image;if(o!==null)y0=o.max.x-o.min.x,O0=o.max.y-o.min.y,_0=o.isBox3?o.max.z-o.min.z:1,d0=o.min.x,a0=o.min.y,E8=o.isBox3?o.min.z:0;else{let O8=Math.pow(2,-c);if(y0=Math.floor(O.width*O8),O0=Math.floor(O.height*O8),O.isDataArrayTexture)_0=S8.depth;else if(O.isData3DTexture)_0=Math.floor(S8.depth*O8);else _0=1;d0=0,a0=0,E8=0}if(l!==null)b0=l.x,H8=l.y,b8=l.z;else b0=0,H8=0,b8=0;let A8=X0.convert(b.format),X6=X0.convert(b.type),h0;if(b.isData3DTexture)r0.setTexture3D(b,0),h0=x.TEXTURE_3D;else if(b.isDataArrayTexture||b.isCompressedArrayTexture)r0.setTexture2DArray(b,0),h0=x.TEXTURE_2D_ARRAY;else r0.setTexture2D(b,0),h0=x.TEXTURE_2D;k0.activeTexture(x.TEXTURE0),k0.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,b.flipY),k0.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),k0.pixelStorei(x.UNPACK_ALIGNMENT,b.unpackAlignment);let G6=k0.getParameter(x.UNPACK_ROW_LENGTH),B8=k0.getParameter(x.UNPACK_IMAGE_HEIGHT),o9=k0.getParameter(x.UNPACK_SKIP_PIXELS),U6=k0.getParameter(x.UNPACK_SKIP_ROWS),HQ=k0.getParameter(x.UNPACK_SKIP_IMAGES);k0.pixelStorei(x.UNPACK_ROW_LENGTH,S8.width),k0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,S8.height),k0.pixelStorei(x.UNPACK_SKIP_PIXELS,d0),k0.pixelStorei(x.UNPACK_SKIP_ROWS,a0),k0.pixelStorei(x.UNPACK_SKIP_IMAGES,E8);let j9=O.isDataArrayTexture||O.isData3DTexture,a9=b.isDataArrayTexture||b.isData3DTexture;if(O.isDepthTexture){let O8=i0.get(O),r8=i0.get(b),p6=i0.get(O8.__renderTarget),v8=i0.get(r8.__renderTarget);k0.bindFramebuffer(x.READ_FRAMEBUFFER,p6.__webglFramebuffer),k0.bindFramebuffer(x.DRAW_FRAMEBUFFER,v8.__webglFramebuffer);for(let s8=0;s8<_0;s8++){if(j9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,i0.get(O).__webglTexture,c,E8+s8),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,i0.get(b).__webglTexture,z0,b8+s8);x.blitFramebuffer(d0,a0,d0+y0,a0+O0,b0,H8,b0+y0,H8+O0,x.DEPTH_BUFFER_BIT,x.NEAREST)}k0.bindFramebuffer(x.READ_FRAMEBUFFER,null),k0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(c!==0||O.isRenderTargetTexture||i0.has(O)){let O8=i0.get(O),r8=i0.get(b);k0.bindFramebuffer(x.READ_FRAMEBUFFER,j),k0.bindFramebuffer(x.DRAW_FRAMEBUFFER,f);for(let p6=0;p6<_0;p6++){if(j9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,O8.__webglTexture,c,E8+p6);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,O8.__webglTexture,c);if(a9)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,r8.__webglTexture,z0,b8+p6);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,r8.__webglTexture,z0);if(c!==0)x.blitFramebuffer(d0,a0,d0+y0,a0+O0,b0,H8,b0+y0,H8+O0,x.COLOR_BUFFER_BIT,x.NEAREST);else if(a9)x.copyTexSubImage3D(h0,z0,b0,H8,b8+p6,d0,a0,y0,O0);else x.copyTexSubImage2D(h0,z0,b0,H8,d0,a0,y0,O0)}k0.bindFramebuffer(x.READ_FRAMEBUFFER,null),k0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(a9)if(O.isDataTexture||O.isData3DTexture)x.texSubImage3D(h0,z0,b0,H8,b8,y0,O0,_0,A8,X6,S8.data);else if(b.isCompressedArrayTexture)x.compressedTexSubImage3D(h0,z0,b0,H8,b8,S8.width,S8.height,_0,A8,S8.data);else x.texSubImage3D(h0,z0,b0,H8,b8,y0,O0,_0,A8,X6,S8);else if(O.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,z0,b0,H8,y0,O0,A8,X6,S8.data);else if(O.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,z0,b0,H8,S8.width,S8.height,A8,S8.data);else x.texSubImage2D(x.TEXTURE_2D,z0,b0,H8,y0,O0,A8,X6,S8);if(k0.pixelStorei(x.UNPACK_ROW_LENGTH,G6),k0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,B8),k0.pixelStorei(x.UNPACK_SKIP_PIXELS,o9),k0.pixelStorei(x.UNPACK_SKIP_ROWS,U6),k0.pixelStorei(x.UNPACK_SKIP_IMAGES,HQ),z0===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0)x.generateMipmap(h0);k0.unbindTexture()},this.initRenderTarget=function(O){if(i0.get(O).__webglFramebuffer===void 0)r0.setupRenderTarget(O)},this.initTexture=function(O){if(O.isCubeTexture)r0.setTextureCube(O,0);else if(O.isData3DTexture)r0.setTexture3D(O,0);else if(O.isDataArrayTexture||O.isCompressedArrayTexture)r0.setTexture2DArray(O,0);else r0.setTexture2D(O,0);k0.unbindTexture()},this.resetState=function(){p=0,u=0,h=null,k0.reset(),H0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=D8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=D8._getUnpackColorSpace()}}var V6={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},Q8=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +200€",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+100€ Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],fU=[0,50,100,200],HW=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra ℳ 200.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras ℳ 200.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras ℳ 150.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas ℳ 75.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas ℳ 25 por cada casa y ℳ 100 por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das ℳ 25 a cada jugador.",action:"payEach",amount:25}],GW=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras ℳ 200.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras ℳ 100.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas ℳ 50.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras ℳ 30 de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras ℳ 50.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas ℳ 100.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras ℳ 100.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas ℳ 50.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: ℳ 40 por casa y ℳ 115 por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra ℳ 200.",action:"moveTo",target:0}],w9=[{id:"green",label:"Verde",color:"#2ca657",hex:2926167},{id:"blue",label:"Azul",color:"#4c8ed1",hex:5017297},{id:"purple",label:"Morado",color:"#7564b3",hex:7693491},{id:"pink",label:"Rosa",color:"#cc6690",hex:13395600},{id:"orange",label:"Naranja",color:"#df8330",hex:14648112},{id:"teal",label:"Turquesa",color:"#2ba0a3",hex:2859171}],c9=[{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna 3D",color:"#2ca657",hex:2926167},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco 3D",color:"#4c8ed1",hex:5017297},{id:"car",emoji:"\uD83C\uDFCE️",label:"Deportivo 3D",color:"#7564b3",hex:7693491},{id:"crown",emoji:"\uD83D\uDC51",label:"Corona Oro 3D",color:"#cc6690",hex:13395600},{id:"guitar",emoji:"\uD83C\uDFB8",label:"Guitarra 3D",color:"#df8330",hex:14648112},{id:"bag",emoji:"\uD83C\uDF92",label:"Mochila IES 3D",color:"#2ba0a3",hex:2859171}];var yU={type:"change"},EW={type:"start"},bU={type:"end"},A$=new G7,hU=new _6,KE=Math.cos(70*T6.DEG2RAD),a8=new I,k6=2*Math.PI,P8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},FW=0.000001;class DW extends M${constructor(J,Q=null){super(J,Q);if(this.state=P8.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:b9.ROTATE,MIDDLE:b9.DOLLY,RIGHT:b9.PAN},this.touches={ONE:x9.ROTATE,TWO:x9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new S6,this._lastTargetPosition=new I,this._quat=new S6().setFromUnitVectors(J.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tJ,this._sphericalDelta=new tJ,this._scale=1,this._panOffset=new I,this._rotateStart=new r,this._rotateEnd=new r,this._rotateDelta=new r,this._panStart=new r,this._panEnd=new r,this._panDelta=new r,this._dollyStart=new r,this._dollyEnd=new r,this._dollyDelta=new r,this._dollyDirection=new I,this._mouse=new r,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=XE.bind(this),this._onPointerDown=WE.bind(this),this._onPointerUp=UE.bind(this),this._onContextMenu=EE.bind(this),this._onMouseWheel=NE.bind(this),this._onKeyDown=HE.bind(this),this._onTouchStart=GE.bind(this),this._onTouchMove=FE.bind(this),this._onMouseDown=YE.bind(this),this._onMouseMove=qE.bind(this),this._interceptControlDown=DE.bind(this),this._interceptControlUp=VE.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=P8.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(yU),this.update(),this.state=P8.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if(a8.copy(Q).sub(this.target),a8.applyQuaternion(this._quat),this._spherical.setFromVector3(a8),this.autoRotate&&this.state===P8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=k6;else if($>Math.PI)$-=k6;if(Z<-Math.PI)Z+=k6;else if(Z>Math.PI)Z-=k6;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let W=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=W!=this._spherical.radius}if(a8.setFromSpherical(this._spherical),a8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(a8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let W=null;if(this.object.isPerspectiveCamera){let X=a8.length();W=this._clampDistance(X*this._scale);let Y=X-W;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),K=!!Y}else if(this.object.isOrthographicCamera){let X=new I(this._mouse.x,this._mouse.y,0);X.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=Y!==this.object.zoom;let U=new I(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(X),this.object.updateMatrixWorld(),W=a8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(W!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(W).add(this.object.position);else if(A$.origin.copy(this.object.position),A$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(A$.direction))<KE)this.object.lookAt(this.target);else hU.setFromNormalAndCoplanarPoint(this.object.up,this.target),A$.intersectPlane(hU,this.target)}else if(this.object.isOrthographicCamera){let W=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),W!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>FW||8*(1-this._lastQuaternion.dot(this.object.quaternion))>FW||this._lastTargetPosition.distanceToSquared(this.target)>FW)return this.dispatchEvent(yU),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return k6/60*this.autoRotateSpeed*J;else return k6/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){a8.setFromMatrixColumn(Q,0),a8.multiplyScalar(-J),this._panOffset.add(a8)}_panUp(J,Q){if(this.screenSpacePanning===!0)a8.setFromMatrixColumn(Q,1);else a8.setFromMatrixColumn(Q,0),a8.crossVectors(this.object.up,a8);a8.multiplyScalar(J),this._panOffset.add(a8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;a8.copy(Z).sub(this.target);let K=a8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,W=$.width,X=$.height;this._mouse.x=Z/W*2-1,this._mouse.y=-(K/X)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientY),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(k6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(k6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(k6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-k6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(k6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-k6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(k6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(k6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let W=(J.pageX+Q.x)*0.5,X=(J.pageY+Q.y)*0.5;this._updateZoomParameters(W,X)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new r,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function WE(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function XE(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function UE(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bU),this.state=P8.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function YE(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case b9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=P8.DOLLY;break;case b9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=P8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=P8.ROTATE}break;case b9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=P8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=P8.PAN}break;default:this.state=P8.NONE}if(this.state!==P8.NONE)this.dispatchEvent(EW)}function qE(J){switch(this.state){case P8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case P8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case P8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function NE(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==P8.NONE)return;J.preventDefault(),this.dispatchEvent(EW),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(bU)}function HE(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function GE(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case x9.ROTATE:if(this.enableRotate===!1){this.state=P8.NONE;break}this._handleTouchStartRotate(J),this.state=P8.TOUCH_ROTATE;break;case x9.PAN:if(this.enablePan===!1){this.state=P8.NONE;break}this._handleTouchStartPan(J),this.state=P8.TOUCH_PAN;break;default:this.state=P8.NONE}break;case 2:switch(this.touches.TWO){case x9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=P8.TOUCH_DOLLY_PAN;break;case x9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=P8.TOUCH_DOLLY_ROTATE;break;default:this.state=P8.NONE}break;default:this.state=P8.NONE}if(this.state!==P8.NONE)this.dispatchEvent(EW)}function FE(J){switch(this._trackPointer(J),this.state){case P8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case P8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case P8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case P8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=P8.NONE}}function EE(J){if(this.enabled===!1)return;J.preventDefault()}function DE(J){if(J.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function VE(J){if(J.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class VW extends r7{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new R8;J.deleteAttribute("uv");let Q=new Y0({side:N6}),$=new Y0,Z=new QJ(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new $0(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let W=new K$(J,$,6),X=new J6;X.position.set(-10.906,2.009,1.846),X.rotation.set(0,-0.195,0),X.scale.set(2.328,7.905,4.651),X.updateMatrix(),W.setMatrixAt(0,X.matrix),X.position.set(-5.607,-0.754,-0.758),X.rotation.set(0,0.994,0),X.scale.set(1.97,1.534,3.955),X.updateMatrix(),W.setMatrixAt(1,X.matrix),X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),X.updateMatrix(),W.setMatrixAt(2,X.matrix),X.position.set(-2.017,0.018,6.124),X.rotation.set(0,0.333,0),X.scale.set(2.002,4.566,2.064),X.updateMatrix(),W.setMatrixAt(3,X.matrix),X.position.set(2.291,-0.756,-2.621),X.rotation.set(0,-0.286,0),X.scale.set(1.546,1.552,1.496),X.updateMatrix(),W.setMatrixAt(4,X.matrix),X.position.set(-2.193,-0.369,-5.547),X.rotation.set(0,0.516,0),X.scale.set(3.875,3.487,2.986),X.updateMatrix(),W.setMatrixAt(5,X.matrix),this.add(W);let Y=new $0(J,WJ(50));Y.position.set(-16.116,14.37,8.208),Y.scale.set(0.1,2.428,2.739),this.add(Y);let U=new $0(J,WJ(50));U.position.set(-16.109,18.021,-8.207),U.scale.set(0.1,2.425,2.751),this.add(U);let q=new $0(J,WJ(17));q.position.set(14.904,12.198,-1.832),q.scale.set(0.15,4.265,6.331),this.add(q);let N=new $0(J,WJ(43));N.position.set(-0.462,8.89,14.52),N.scale.set(4.38,5.441,0.088),this.add(N);let G=new $0(J,WJ(20));G.position.set(3.235,11.486,-12.541),G.scale.set(2.5,2,0.1),this.add(G);let H=new $0(J,WJ(100));H.position.set(0,20,0),H.scale.set(1,0.1,1),this.add(H)}dispose(){super.dispose();let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function WJ(J){return new E$({color:0,emissive:16777215,emissiveIntensity:J})}var ZQ=new I;function y6(J,Q,$,Z,K,W){let X=2*Math.PI*K/4,Y=Math.max(W-2*K,0),U=Math.PI/4;ZQ.copy(Q),ZQ[Z]=0,ZQ.normalize();let q=0.5*X/(X+Y),N=1-ZQ.angleTo(J)/U;if(Math.sign(ZQ[$])===1)return N*q;else return Y/(X+Y)+q+q*(1-N)}class K6 extends R8{constructor(J=1,Q=1,$=1,Z=2,K=0.1){let W=Z*2+1;K=Math.min(J/2,Q/2,$/2,K);super(1,1,1,W,W,W);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Q,depth:$,segments:Z,radius:K},W===1)return;let X=this.toNonIndexed();this.index=null,this.attributes.position=X.attributes.position,this.attributes.normal=X.attributes.normal,this.attributes.uv=X.attributes.uv;let Y=new I,U=new I,q=new I(J,Q,$).divideScalar(2).subScalar(K),N=this.attributes.position.array,G=this.attributes.normal.array,H=this.attributes.uv.array,F=N.length/6,E=new I,L=0.5/W;for(let V=0,D=0;V<N.length;V+=3,D+=2)switch(Y.fromArray(N,V),U.copy(Y),U.x-=Math.sign(U.x)*L,U.y-=Math.sign(U.y)*L,U.z-=Math.sign(U.z)*L,U.normalize(),N[V+0]=q.x*Math.sign(Y.x)+U.x*K,N[V+1]=q.y*Math.sign(Y.y)+U.y*K,N[V+2]=q.z*Math.sign(Y.z)+U.z*K,G[V+0]=U.x,G[V+1]=U.y,G[V+2]=U.z,Math.floor(V/F)){case 0:E.set(1,0,0),H[D+0]=y6(E,U,"z","y",K,$),H[D+1]=1-y6(E,U,"y","z",K,Q);break;case 1:E.set(-1,0,0),H[D+0]=1-y6(E,U,"z","y",K,$),H[D+1]=1-y6(E,U,"y","z",K,Q);break;case 2:E.set(0,1,0),H[D+0]=1-y6(E,U,"x","z",K,J),H[D+1]=y6(E,U,"z","x",K,$);break;case 3:E.set(0,-1,0),H[D+0]=1-y6(E,U,"x","z",K,J),H[D+1]=1-y6(E,U,"z","x",K,$);break;case 4:E.set(0,0,1),H[D+0]=1-y6(E,U,"x","y",K,J),H[D+1]=1-y6(E,U,"y","x",K,Q);break;case 5:E.set(0,0,-1),H[D+0]=y6(E,U,"x","y",K,J),H[D+1]=1-y6(E,U,"y","x",K,Q);break}}static fromJSON(J){return new K6(J.width,J.height,J.depth,J.segments,J.radius)}}function q9(J,Q){let $=document.createElement("canvas");return $.width=J,$.height=Q,$}function N9(J,Q=4,$=1,Z=1){let K=new d9(J);if(K.colorSpace=m9,K.anisotropy=Q,$!==1||Z!==1)K.wrapS=hJ,K.wrapT=hJ,K.repeat.set($,Z);return K.needsUpdate=!0,K}function T$(J,Q,$,Z,K,W,X=3){let Y=Q.split(" "),U=[],q="";for(let H of Y){let F=q?`${q} ${H}`:H;if(J.measureText(F).width>K&&q)U.push(q),q=H;else q=F}if(q)U.push(q);let N=U.slice(0,X),G=(N.length-1)*W;N.forEach((H,F)=>J.fillText(H,$,Z-G/2+F*W))}function xU(){let Q=q9(128,128),$=Q.getContext("2d"),Z=$.createRadialGradient(64,64,10,64,64,61.44);return Z.addColorStop(0,"rgba(10, 14, 12, 0.85)"),Z.addColorStop(0.65,"rgba(10, 14, 12, 0.35)"),Z.addColorStop(1,"rgba(10, 14, 12, 0.0)"),$.fillStyle=Z,$.fillRect(0,0,128,128),N9(Q,2)}function gU(){let Q=q9(1024,1024),$=Q.getContext("2d");$.scale(0.5,0.5);let Z=$.createRadialGradient(1024,1024,120,1024,1024,1474.56);Z.addColorStop(0,"#ebe3d0"),Z.addColorStop(0.6,"#ddd3be"),Z.addColorStop(1,"#cfc3aa"),$.fillStyle=Z,$.fillRect(0,0,2048,2048),$.strokeStyle="rgba(100, 86, 65, 0.14)",$.lineWidth=2;for(let Y=0;Y<=2048;Y+=64)$.beginPath(),$.moveTo(Y,0),$.lineTo(Y,2048),$.stroke(),$.beginPath(),$.moveTo(0,Y),$.lineTo(2048,Y),$.stroke();$.save(),$.fillStyle="#4e8a38",$.beginPath(),$.roundRect(48,48,690,690,42),$.fill(),$.strokeStyle="#d6c7a7",$.lineWidth=14,$.stroke(),$.strokeStyle="#e5d8bc",$.lineWidth=54,$.lineCap="round",$.beginPath(),$.moveTo(96,690),$.quadraticCurveTo(390,410,690,120),$.stroke(),$.beginPath(),$.moveTo(140,150),$.quadraticCurveTo(380,390,670,660),$.stroke(),$.restore(),$.save(),$.fillStyle="#e8c474",$.beginPath(),$.roundRect(1310,48,690,690,42),$.fill(),$.strokeStyle="#c49844",$.lineWidth=10,$.stroke(),$.fillStyle="#2f7a38",$.beginPath(),$.roundRect(1558,770,442,490,36),$.fill(),$.restore(),$.save(),$.fillStyle="#cad2da",$.beginPath(),$.roundRect(48,1310,690,690,42),$.fill(),$.strokeStyle="#94a3b8",$.lineWidth=10,$.stroke(),$.fillStyle="#2d7052",$.fillRect(104,1683,450,265),$.strokeStyle="#ffffff",$.lineWidth=6,$.strokeRect(118,1697,422,237),$.beginPath(),$.moveTo(329,1697),$.lineTo(329,1934),$.stroke(),$.beginPath(),$.arc(329,1816,44,0,Math.PI*2),$.stroke(),$.fillStyle="#c25921",$.fillRect(118,1773,68,86),$.fillRect(472,1773,68,86),$.strokeRect(118,1773,68,86),$.strokeRect(472,1773,68,86),$.restore(),$.save(),$.fillStyle="#efe5cf",$.beginPath(),$.roundRect(1310,1310,690,690,42),$.fill(),$.strokeStyle="#1d4ed8",$.lineWidth=12,$.stroke(),$.strokeStyle="#d97706",$.lineWidth=5,$.beginPath(),$.roundRect(1330,1330,650,650,32),$.stroke(),$.restore();let K=148;$.fillStyle="#333a45",$.fillRect(1024-K/2,240,K,1568),$.fillRect(240,1024-K/2,1568,K),$.beginPath(),$.arc(1024,1024,452,0,Math.PI*2),$.fillStyle="#333a45",$.fill(),$.strokeStyle="#f3ece0",$.lineWidth=10,$.beginPath(),$.arc(1024,1024,458,0,Math.PI*2),$.stroke(),$.save(),$.strokeStyle="rgba(255,255,255,0.68)",$.lineWidth=6,$.setLineDash([28,24]),$.beginPath(),$.arc(1024,1024,396,0,Math.PI*2),$.stroke(),$.restore(),$.fillStyle="rgba(255,255,255,0.82)";let W=(Y,U,q)=>{for(let N=-3;N<=3;N++)if(q)$.fillRect(Y+N*19-5,U-22,10,44);else $.fillRect(Y-22,U+N*19-5,44,10)};W(1024,532,!0),W(1024,1516,!0),W(532,1024,!1),W(1516,1024,!1),$.save(),$.beginPath(),$.arc(1024,1024,332,0,Math.PI*2);let X=$.createRadialGradient(1024,1024,30,1024,1024,332);return X.addColorStop(0,"#1e5b3f"),X.addColorStop(0.75,"#133d2a"),X.addColorStop(1,"#0b2619"),$.fillStyle=X,$.fill(),$.lineWidth=14,$.strokeStyle="#d97706",$.stroke(),$.strokeStyle="rgba(251, 191, 36, 0.22)",$.lineWidth=4,$.beginPath(),$.arc(1024,1024,278,0,Math.PI*2),$.stroke(),$.fillStyle="rgba(254, 243, 199, 0.28)",$.textAlign="center",$.textBaseline="middle",$.font="900 44px system-ui, sans-serif",$.fillText("DOS HERMANAS",1024,828),$.font="800 24px system-ui, sans-serif",$.fillText("EDICIÓN NAZARENA 3D",1024,1230),$.restore(),$.strokeStyle="#1e3a8a",$.lineWidth=16,$.strokeRect(12,12,2024,2024),$.strokeStyle="#d97706",$.lineWidth=6,$.strokeRect(28,28,1992,1992),N9(Q,8)}function pU(J=3,Q=2){let Z=q9(256,256),K=Z.getContext("2d");K.fillStyle="#9c3e23",K.fillRect(0,0,256,256);let W=8,X=8,Y=256/W,U=256/X;for(let q=0;q<W;q++)for(let N=0;N<X;N++){let G=N*U+(q%2?U*0.5:0),H=q*Y,F=(q*7+N*13)%21-10,E=K.createLinearGradient(G,H,G+U,H);E.addColorStop(0,`rgb(${148+F}, ${58+F*0.4}, ${33+F*0.3})`),E.addColorStop(0.5,`rgb(${214+F}, ${98+F*0.4}, ${58+F*0.3})`),E.addColorStop(1,`rgb(${132+F}, ${47+F*0.3}, ${26+F*0.2})`),K.fillStyle=E,K.beginPath(),K.roundRect(G%256,H+1,U-1,Y-2,4),K.fill(),K.fillStyle="rgba(38, 12, 5, 0.36)",K.fillRect(0,H+Y-3,256,3)}return N9(Z,4,J,Q)}function S$(J="#f7f1e3",Q=2,$=2){let K=q9(256,256),W=K.getContext("2d");W.fillStyle=J,W.fillRect(0,0,256,256);for(let X=0;X<1600;X++){let Y=Math.random()*0.05;W.fillStyle=Math.random()>0.5?`rgba(255,255,255,${Y})`:`rgba(92,70,45,${Y})`,W.fillRect(Math.random()*256,Math.random()*256,3,3)}return N9(K,4,Q,$)}function mU(J=3,Q=2){let Z=q9(256,256),K=Z.getContext("2d");K.fillStyle="#ddd0bc",K.fillRect(0,0,256,256);let W=10,X=5,Y=256/W,U=256/X;for(let q=0;q<W;q++)for(let N=-1;N<=X;N++){let G=N*U+(q%2?U*0.5:0),H=q*Y,F=(q*17+N*29)%24-12;K.fillStyle=`rgb(${178+F}, ${88+F*0.5}, ${58+F*0.4})`,K.fillRect(G+2,H+2,U-4,Y-4)}return N9(Z,4,J,Q)}function uU(){let Q=q9(256,256),$=Q.getContext("2d");$.fillStyle="#dce4ee",$.fillRect(0,0,256,256);for(let Z=0;Z<6;Z++)for(let K=0;K<4;K++){let W=10+K*60,X=10+Z*41,Y=$.createLinearGradient(W,X,W,X+30);Y.addColorStop(0,"#0f2942"),Y.addColorStop(0.5,"#38bdf8"),Y.addColorStop(1,"#0c4a6e"),$.fillStyle=Y,$.fillRect(W,X,48,30),$.strokeStyle="#334155",$.lineWidth=3,$.strokeRect(W,X,48,30)}return N9(Q,4)}function dU(){let J=q9(512,512),Q=J.getContext("2d");Q.fillStyle="#4a2b17",Q.fillRect(0,0,512,512);for(let $=0;$<512;$+=2){let Z=Math.sin($*0.06)*16+Math.sin($*0.2)*5+(Math.random()-0.5)*7;Q.fillStyle=`rgb(${86+Z}, ${50+Z*0.55}, ${27+Z*0.3})`,Q.fillRect(0,$,512,2)}return N9(J,4,3,3)}function KQ(J,Q,$,Z="#ffffff",K=""){let W=q9(512,160),X=W.getContext("2d"),Y=X.createLinearGradient(0,0,512,160);if(Y.addColorStop(0,Q),Y.addColorStop(1,"#090d16"),X.fillStyle=Y,X.fillRect(0,0,512,160),X.strokeStyle=Z,X.lineWidth=10,X.strokeRect(8,8,496,144),X.fillStyle=$,X.textAlign="center",X.textBaseline="middle",X.font=K?"900 46px system-ui, sans-serif":"900 54px system-ui, sans-serif",X.fillText(J,256,K?66:84,456),K)X.fillStyle=Z,X.font="800 24px system-ui, sans-serif",X.fillText(K,256,118,440);return N9(W,4)}function lU(J){let $=J.id%10===0?384:256,Z=384,K=q9($,384),W=K.getContext("2d");if(J.type==="station"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#131029"),X.addColorStop(1,"#2b1c54"),W.fillStyle=X}else if(J.type==="festivity"){let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#fff7ed"),X.addColorStop(1,"#fed7aa"),W.fillStyle=X}else if(J.type==="go"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#dcfce7"),X.addColorStop(1,"#bbf7d0"),W.fillStyle=X}else if(J.type==="jail")W.fillStyle="#ebedf0";else if(J.type==="parking"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#ecfccb"),X.addColorStop(1,"#fef08a"),W.fillStyle=X}else if(J.type==="gojail"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#fee2e2"),X.addColorStop(1,"#fecaca"),W.fillStyle=X}else{let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#faf8f2"),X.addColorStop(1,"#ede8dc"),W.fillStyle=X}if(W.fillRect(0,0,$,384),W.strokeStyle="#1e2c23",W.lineWidth=8,W.strokeRect(4,4,$-8,376),W.strokeStyle="rgba(217, 119, 6, 0.28)",W.lineWidth=2,W.strokeRect(12,12,$-24,360),W.textAlign="center",W.textBaseline="middle",J.type==="property"){let X=V6[J.group];W.fillStyle=X.bg,W.fillRect(8,8,$-16,86),W.strokeStyle="#1e2c23",W.lineWidth=6,W.beginPath(),W.moveTo(8,94),W.lineTo($-8,94),W.stroke(),W.fillStyle="rgba(255,255,255,0.2)",W.fillRect(8,8,$-16,26),W.fillStyle="#122017",W.font="800 30px system-ui, -apple-system, sans-serif",T$(W,J.name.toUpperCase(),$/2,198,$-28,34,3),W.strokeStyle="rgba(27,43,33,0.18)",W.lineWidth=3,W.beginPath(),W.moveTo(42,290),W.lineTo($-42,290),W.stroke(),W.fillStyle="#163020",W.font="900 38px system-ui, -apple-system, sans-serif",W.fillText(`ℳ ${J.price}`,$/2,336)}else if(J.type==="station"){let X=J.id===5?"#f59e0b":J.id===15?"#22d3ee":"#c084fc";W.strokeStyle=X,W.lineWidth=8,W.strokeRect(14,14,$-28,356),W.fillStyle=X,W.font="800 20px system-ui, sans-serif",W.fillText(J.sub.toUpperCase(),$/2,54),W.font="68px serif",W.fillText(J.icon,$/2,142),W.fillStyle="#ffffff",W.font="900 34px system-ui, sans-serif",T$(W,J.name,$/2,240,$-32,38,2),W.fillStyle="#fde047",W.font="900 38px system-ui, sans-serif",W.fillText(`ℳ ${J.price}`,$/2,332)}else if(J.type==="jail"){W.fillStyle="#ffedd5",W.fillRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="#c2410c";for(let X=$*0.3;X<$-16;X+=26)W.fillRect(X,8,7,276.48);W.strokeStyle="#1e2c23",W.lineWidth=7,W.strokeRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="rgba(255,247,237,0.96)",W.fillRect($*0.31,76.80000000000001,$*0.62,128),W.strokeStyle="#9a3412",W.lineWidth=5,W.strokeRect($*0.31,76.80000000000001,$*0.62,128),W.fillStyle="#7c2d12",W.font="900 28px system-ui, sans-serif",W.fillText("IES GONZALO",$*0.62,111.35999999999999),W.fillText("NAZARENO",$*0.62,145.92000000000002),W.fillStyle="#b91c1c",W.font="800 20px system-ui, sans-serif",W.fillText("CÁRCEL / JEFATURA",$*0.62,180.48),W.fillStyle="#334155",W.font="900 24px system-ui, sans-serif",W.fillText("SOLO DE VISITA",$*0.54,334.08)}else if(J.type==="go")W.fillStyle="#14532d",W.font="900 48px system-ui, sans-serif",W.fillText("SALIDA",$/2,118),W.fillStyle="#166534",W.font="700 24px system-ui, sans-serif",W.fillText("Pza. Constitución",$/2,174),W.fillStyle="#dc2626",W.font="900 44px system-ui, sans-serif",W.fillText("COBRA ℳ 200",$/2,245),W.font="900 54px system-ui, sans-serif",W.fillText("←",$/2,322);else if(J.type==="parking")W.fillStyle="#365314",W.font="74px serif",W.fillText("\uD83C\uDF33",$/2,110),W.font="900 36px system-ui, sans-serif",W.fillText("LA ALQUERÍA",$/2,215),W.fillStyle="#4d7c0f",W.font="800 26px system-ui, sans-serif",W.fillText("PARKING GRATIS",$/2,278);else if(J.type==="gojail")W.font="74px serif",W.fillText("\uD83D\uDEA8",$/2,98),W.fillStyle="#991b1b",W.font="900 32px system-ui, sans-serif",T$(W,"¡AL GONZALO NAZARENO!",$/2,216,$-38,38,3),W.fillStyle="#b91c1c",W.font="800 22px system-ui, sans-serif",W.fillText("SIN COBRAR ℳ 200",$/2,326);else{W.font="76px serif",W.fillText(J.icon||"\uD83D\uDCCD",$/2,108),W.fillStyle=J.type==="festivity"?"#7c2d12":"#14261c",W.font="900 30px system-ui, sans-serif",T$(W,J.name.toUpperCase(),$/2,224,$-26,35,3);let X=J.type==="tax"?`PAGA ℳ ${J.amount}`:J.type==="utility"?`ℳ ${J.price}`:J.type==="festivity"?`+ℳ ${J.bonus}`:J.type==="chance"?"ROBA CARTA":"COMUNIDAD";W.fillStyle=J.type==="tax"?"#b91c1c":J.type==="festivity"?"#c2410c":"#1e3a29",W.font="900 30px system-ui, sans-serif",W.fillText(X,$/2,330)}return N9(K,4)}function cU(J){let $=q9(256,256),Z=$.getContext("2d"),K=Z.createRadialGradient(89.6,81.92,16,128,128,184.32);K.addColorStop(0,"#ffffff"),K.addColorStop(1,"#eae3d3"),Z.fillStyle=K,Z.fillRect(0,0,256,256);let W={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[X,Y]of W[J])Z.beginPath(),Z.arc(X*256+2,Y*256+3,24,0,Math.PI*2),Z.fillStyle="rgba(0,0,0,0.2)",Z.fill(),Z.beginPath(),Z.arc(X*256,Y*256,23,0,Math.PI*2),Z.fillStyle=J===1?"#b91c1c":"#111827",Z.fill();return N9($,4)}function sU(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),W={},X={},Y=J[0].morphTargetsRelative,U=new x8;U.morphTargetsRelative=Y;let q=0;for(let N=0;N<J.length;++N){let G=J[N],H=0,F=0;if($!==(G.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let E in G.attributes){if(!Z.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have compatible attributes; make sure "'+E+'" attribute exists among all geometries, or in none of them.'),null;if(W[E]===void 0)W[E]=[];W[E].push(G.attributes[E]),H++}if(H!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of attributes."),null;if(Y!==G.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let E in G.morphAttributes){if(!K.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+".  .morphAttributes must be consistent throughout all geometries."),null;if(G.morphAttributes[E].length!==J[0].morphAttributes[E].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have the same number of morph targets for the "'+E+'" morph attribute.'),null;if(X[E]===void 0)X[E]=[];X[E].push(G.morphAttributes[E]),F++}if(F!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let E;if($)E=G.index.count;else if(G.attributes.position!==void 0)E=G.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". The geometry must have either an index or a position attribute"),null;U.addGroup(q,E,N),q+=E}}if($){let N=0,G=[];for(let H=0;H<J.length;++H){let F=J[H].index;for(let E=0;E<F.count;++E)G.push(F.getX(E)+N);N+=J[H].attributes.position.count}U.setIndex(G)}for(let N in W){let G=nU(W[N]);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" attribute."),null;U.setAttribute(N,G)}for(let N in X){let G=X[N][0].length;if(G===0)continue;U.morphAttributes=U.morphAttributes||{},U.morphAttributes[N]=[];for(let H=0;H<G;++H){let F=[];for(let L=0;L<X[N].length;++L)F.push(X[N][L][H]);let E=nU(F);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" morphAttribute."),null;U.morphAttributes[N].push(E)}}return U}function nU(J){let Q,$,Z,K=-1,W=0;for(let q=0;q<J.length;++q){let N=J[q];if(Q===void 0)Q=N.array.constructor;if(Q!==N.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=N.itemSize;if($!==N.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=N.normalized;if(Z!==N.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let G=N.isInterleavedBufferAttribute?A6:N.gpuType;if(K===-1)K=G;if(K!==G)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;W+=N.count*$}let X=new Q(W),Y=new t8(X,$,Z),U=0;for(let q=0;q<J.length;++q){let N=J[q];if(N.isInterleavedBufferAttribute){let G=U/$;for(let H=0,F=N.count;H<F;H++)for(let E=0;E<$;E++){let L=N.getComponent(H,E);Y.setComponent(H+G,E,L)}}else X.set(N.array,U);U+=N.count*$}if(K!==void 0)Y.gpuType=K;return Y}var kE=new Float64Array(1),hL=new Int32Array(kE.buffer);function h6(J,Q=!0,$=!0){return J.castShadow=Q,J.receiveShadow=$,J}function j0(J,Q,$,Z,K,W=0,X=0,Y=0){let U=Math.max(J,Q,$),q=Math.min(J,Q,$),N=U>=0.42&&q>=0.045,G=Math.min(Z,J*0.45,Q*0.45,$*0.45),H=N?new K6(J,Q,$,1,G):new R8(J,Q,$),F=U>=0.38&&Q>=0.08,E=h6(new $0(H,K),F,U>=0.3);return E.position.set(W,X,Y),E}function d8(J,Q,$,Z,K,W=0,X=0,Y=0){let U=Math.max(J,Q)>=0.06&&$>=0.16,q=h6(new $0(new u8(J,Q,$,Z),K),U,U);return q.position.set(W,X,Y),q}function XJ(J,Q,$,Z,K,W=0.68){let X=new t7;X.moveTo(-J/2,0),X.lineTo(J/2,0),X.lineTo(J/2,Q),X.lineTo(-J/2,Q),X.closePath();let Y=J/Z,q=Y*0.62/2,N=Q*W,G=Math.max(0.04,N-q);for(let F=0;F<Z;F++){let E=-J/2+Y*(F+0.5),L=new c7;L.moveTo(E-q,0.01),L.lineTo(E-q,G),L.absarc(E,G,q,Math.PI,0,!0),L.lineTo(E+q,0.01),L.closePath(),X.holes.push(L)}let H=new e7(X,{depth:$,bevelEnabled:!1,curveSegments:6});return H.translate(0,0,-$/2),h6(new $0(H,K),!0,!0)}function L7(J,Q,$,Z,K=null){let W=new t0,X=new t7;X.moveTo(-J/2,0),X.lineTo(J/2,0),X.lineTo(0,$),X.closePath();let Y=new e7(X,{depth:Q,bevelEnabled:!1});Y.translate(0,0,-Q/2);let U=h6(new $0(Y,Z),!0,!0);if(W.add(U),K){let q=d8(0.025,0.025,Q+0.05,6,K,0,$+0.01,0);q.rotation.x=Math.PI/2,W.add(q)}return W}function iU(J,Q,$=1){let Z=new t0,K=[new r(0,0),new r(0.46,0),new r(0.5,0.07),new r(0.48,0.16),new r(0.52,0.21),new r(0.43,0.21),new r(0.4,0.08),new r(0.14,0.08),new r(0.1,0.3),new r(0.24,0.36),new r(0.26,0.42),new r(0.19,0.42),new r(0.06,0.37),new r(0.05,0.56),new r(0,0.6)].map((U)=>U.multiplyScalar($)),W=h6(new $0(new JJ(K,16),J),!0,!0);Z.add(W);let X=new $0(new u8(0.42*$,0.42*$,0.03*$,16),Q);X.position.y=0.17*$,Z.add(X);let Y=new $0(new u8(0.2*$,0.2*$,0.025*$,14),Q);return Y.position.y=0.4*$,Z.add(Y),Z}var H9={trunk:new Y0({color:6110500,roughness:0.92}),cypress:new Y0({color:1595186,roughness:0.85}),frond:new Y0({color:2980406,roughness:0.72,side:Q6}),foliage1:new Y0({color:1993524,roughness:0.8}),foliage2:new Y0({color:2984517,roughness:0.76}),orange:new Y0({color:16347926,roughness:0.35})};function o6(J=1,Q="orange"){let $=new t0,Z=H9.trunk;if(Q==="cypress"){$.add(d8(0.03*J,0.05*J,0.22*J,6,Z,0,0.11*J,0));let W=[new r(0,0.18),new r(0.14,0.24),new r(0.17,0.44),new r(0.13,0.72),new r(0.06,0.94),new r(0,1.06)].map((X)=>X.multiplyScalar(J));return $.add(h6(new $0(new JJ(W,10),H9.cypress),!0,!1)),$}if(Q==="palm"){for(let W=0;W<4;W++){let X=d8(0.042*J,0.055*J,0.24*J,6,Z,Math.sin(W*0.28)*0.04*J,(0.12+W*0.22)*J,0);$.add(X)}for(let W=0;W<6;W++){let X=W/6*Math.PI*2,Y=new t0;Y.position.set(0.02*J,0.96*J,0),Y.rotation.y=X;let U=new $0(new R8(0.1*J,0.02*J,0.32*J),H9.frond);U.position.set(0,0.04*J,0.15*J),U.rotation.x=-0.22;let q=new $0(new R8(0.08*J,0.018*J,0.28*J),H9.frond);q.position.set(0,-0.02*J,0.38*J),q.rotation.x=0.55,Y.add(U,q),$.add(Y)}return $}$.add(d8(0.042*J,0.068*J,0.42*J,6,Z,0,0.21*J,0));let K=[[0,0.54,0,0.24,H9.foliage1,!0],[0.14,0.48,0.08,0.17,H9.foliage2,!1],[-0.13,0.51,-0.07,0.18,H9.foliage2,!1],[0.03,0.65,-0.08,0.15,H9.foliage1,!1],[-0.08,0.47,0.12,0.15,H9.foliage1,!1]];for(let[W,X,Y,U,q,N]of K){let G=h6(new $0(new n6(U*J,1),q),N,!1);G.position.set(W*J,X*J,Y*J),$.add(G)}if(Q==="orange")[[0.18,0.5,0.14],[-0.18,0.54,0.1],[0.05,0.68,-0.14],[-0.1,0.45,-0.17],[0.14,0.59,-0.12]].forEach(([W,X,Y])=>{$.add(new $0(new I9(0.036*J,0),H9.orange).translateX(W*J).translateY(X*J).translateZ(Y*J))});return $}var kW=null;function A9(J,Q,$){if(!kW)kW=new Z6({map:$,transparent:!0,opacity:0.42,depthWrite:!1});let Z=new $0(new s6(J,Q),kW);return Z.rotation.x=-Math.PI/2,Z.position.y=0.006,Z}function oU(J){J.updateMatrixWorld(!0);let Q=new z8().copy(J.matrixWorld).invert(),$=(Y)=>{let U=Y;while(U&&U!==J){if(U.userData&&U.userData.animated)return!0;U=U.parent}return!1},Z=new Map,K=[];J.traverse((Y)=>{if(!Y.isMesh||Y.isSprite||!Y.geometry||!Y.material||Array.isArray(Y.material))return;if($(Y))return;let U=`${Y.material.uuid}_${Y.castShadow?1:0}_${Y.receiveShadow?1:0}`;if(!Z.has(U))Z.set(U,{material:Y.material,castShadow:Y.castShadow,receiveShadow:Y.receiveShadow,geos:[]});let q=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry.clone(),N=new z8().multiplyMatrices(Q,Y.matrixWorld);if(q.applyMatrix4(N),!q.attributes.normal)q.computeVertexNormals();if(!q.attributes.uv){let G=q.attributes.position.count;q.setAttribute("uv",new t8(new Float32Array(G*2),2))}for(let G of Object.keys(q.attributes))if(G!=="position"&&G!=="normal"&&G!=="uv")q.deleteAttribute(G);Z.get(U).geos.push(q),K.push(Y)});let W=[],X=new Set;for(let Y of Z.values()){if(Y.geos.length<2){Y.geos.forEach((N)=>N.dispose());continue}let U=sU(Y.geos,!1);if(Y.geos.forEach((N)=>N.dispose()),!U)continue;let q=new $0(U,Y.material);q.castShadow=Y.castShadow,q.receiveShadow=Y.receiveShadow,q.matrixAutoUpdate=!1,q.updateMatrix(),W.push(q),X.add(`${Y.material.uuid}_${Y.castShadow?1:0}_${Y.receiveShadow?1:0}`)}for(let Y of K){let U=`${Y.material.uuid}_${Y.castShadow?1:0}_${Y.receiveShadow?1:0}`;if(!X.has(U))continue;if(Y.parent)Y.parent.remove(Y);Y.geometry.dispose()}for(let Y of W)J.add(Y)}var LE=new Y0({color:14870768,metalness:0.85,roughness:0.2}),zE=new Y0({color:1579035,metalness:0.78,roughness:0.28}),OE=new Y0({color:1976635,metalness:0.8,roughness:0.12}),RE=new Y0({color:1120295,roughness:0.85});function WQ(J,Q,$,Z,K){let W=new t0;W.add(d8(0.012,0.015,0.56,6,LE,0,0.28,0));let X=new $0(new R8(0.19,0.11,0.012),new Y0({color:J,roughness:0.68}));return X.position.set(0.1,0.49,0),X.userData.animated=!0,W.add(X),W.position.set(Q,$,Z),K.push((Y)=>{X.rotation.y=Math.sin(Y*3.8+Q*4+Z)*0.24}),W}function LW(J,Q=1){let $=new t0,Z=zE;return $.add(d8(0.032*Q,0.055*Q,0.1*Q,6,Z,0,0.05*Q,0)),$.add(d8(0.018*Q,0.028*Q,0.56*Q,6,Z,0,0.36*Q,0)),$.add(new $0(new I9(0.068*Q,0),J).translateY(0.68*Q)),$.add(new $0(new D6(0.082*Q,0.055*Q,6),Z).translateY(0.75*Q)),$}function ME(J,Q){let $=new t0;$.userData.animated=!0;let Z=new Y0({color:J,metalness:0.52,roughness:0.24});$.add(j0(0.2,0.085,0.38,0.03,Z,0,0.075,0)),$.add(j0(0.17,0.07,0.2,0.025,OE,0,0.145,-0.01)),[[-0.1,0.11],[0.1,0.11],[-0.1,-0.11],[0.1,-0.11]].forEach(([X,Y])=>{let U=new $0(new u8(0.042,0.042,0.032,8),RE);U.rotation.z=Math.PI/2,U.position.set(X,0.042,Y),$.add(U)});let K=new Y0({color:16776171,emissive:16707722,emissiveIntensity:0.3}),W=new Y0({color:15680580,emissive:14427686,emissiveIntensity:0.3});return Q.push({mat:K,day:0.15,night:2.6}),Q.push({mat:W,day:0.15,night:2.2}),$.add(j0(0.04,0.03,0.015,0.005,K,-0.06,0.082,0.195)),$.add(j0(0.04,0.03,0.015,0.005,K,0.06,0.082,0.195)),$.add(j0(0.04,0.028,0.015,0.005,W,-0.06,0.082,-0.195)),$.add(j0(0.04,0.028,0.015,0.005,W,0.06,0.082,-0.195)),$}var BE=new Y0({color:14251782,metalness:0.85,roughness:0.22}),PE=new Y0({color:16710888,roughness:0.7});function aU(J,Q,$,Z,K){let W=new t0,X=new Y0({color:J,roughness:0.45});W.add(j0(0.76,0.04,0.52,0.015,BE,0,0.02,0));for(let Y=0;Y<4;Y++){let U=j0(0.66,0.024,0.42,0.008,Y===3?X:PE,0,0.05+Y*0.025,0);U.rotation.y=(Y-1.5)*0.03,W.add(U)}return W.position.set(Q,$,Z),W.rotation.y=K,W}function rU(J,Q,$,Z){let K=new t0;K.position.y=Q,J.add(K);let W=xU(),X=new Y0({map:S$("#faf4e6",2,2),roughness:0.78}),Y=new Y0({map:S$("#ebe0c9",2,2),roughness:0.74}),U=new Y0({map:S$("#e6a242",2,2),roughness:0.74}),q=new Y0({map:mU(3,2),roughness:0.82}),N=new Y0({map:pU(3,2),roughness:0.72}),G=new Y0({color:1976635,metalness:0.72,roughness:0.28}),H=new Y0({color:14870768,metalness:0.94,roughness:0.1}),F=new Y0({map:uU(),metalness:0.65,roughness:0.12}),E=new Y0({color:2372679,emissive:16765286,emissiveIntensity:0.15,roughness:0.18,metalness:0.45}),L=new Y0({color:3718648,emissive:165063,emissiveIntensity:0.22,roughness:0.06,metalness:0.45}),V=new Y0({color:16776171,emissive:16498468,emissiveIntensity:0.4});$.push({mat:E,day:0.12,night:1.65}),$.push({mat:V,day:0.28,night:2.8}),$.push({mat:L,day:0.2,night:0.95});{let P=new t0;P.position.set(-3.18,0,2.52),P.add(A9(2.8,1.5,W)),P.add(j0(2.36,0.88,0.82,0.03,X,0,0.44,0)),P.add(j0(2.42,0.18,0.88,0.02,q,0,0.09,0)),P.add(j0(0.56,0.78,0.58,0.025,X,-0.9,0.39,0.52)),P.add(j0(0.56,0.78,0.58,0.025,X,0.9,0.39,0.52));let y=L7(0.96,2.48,0.34,N,U);y.rotation.y=Math.PI/2,y.position.set(0,0.87,0),P.add(y),[-0.9,0.9].forEach((u)=>{let h=L7(0.68,0.66,0.24,N,U);h.position.set(u,0.77,0.52),P.add(h)});let j=XJ(0.86,0.42,0.16,3,U,0.72);j.position.set(0,0.02,0.46),P.add(j),P.add(j0(0.92,0.05,0.22,0.015,Y,0,0.45,0.44));for(let u=-3;u<=3;u++){let h=u*0.29;P.add(j0(0.18,0.2,0.03,0.006,E,h,0.66,0.415)),P.add(j0(0.22,0.03,0.06,0.006,U,h,0.55,0.425)),P.add(j0(0.016,0.2,0.045,0.004,G,h-0.04,0.66,0.428)),P.add(j0(0.016,0.2,0.045,0.004,G,h+0.04,0.66,0.428))}[-0.9,0.9].forEach((u)=>{P.add(j0(0.32,0.22,0.03,0.006,E,u,0.52,0.815));for(let h=-0.1;h<=0.1;h+=0.065)P.add(j0(0.016,0.23,0.045,0.004,G,u+h,0.52,0.825))});let f=KQ("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c","CÁRCEL · JEFATURA"),p=new Y0({map:f,emissive:16772565,emissiveMap:f,emissiveIntensity:0.35});$.push({mat:p,day:0.28,night:1.7}),P.add(j0(1.88,0.38,0.07,0.015,p,0,1.32,0.08)),P.add(d8(0.02,0.02,0.25,6,G,-0.7,1.05,0.08)),P.add(d8(0.02,0.02,0.25,6,G,0.7,1.05,0.08)),[-0.98,0.68].forEach((u)=>{P.add(d8(0.018,0.022,0.42,6,G,u,0.21,1.32)),P.add(j0(0.025,0.16,0.22,0.006,Y,u+(u<0?0.05:-0.05),0.38,1.32));let h=new $0(new i6(0.045,0.01,6,12),new Y0({color:15357964}));h.rotation.x=Math.PI/2,h.position.set(u+(u<0?0.1:-0.1),0.34,1.32),P.add(h)}),P.add(WQ(14427686,-0.32,0,0.72,Z)),P.add(WQ(1483594,-0.14,0,0.72,Z)),P.add(WQ(1920728,0.04,0,0.72,Z)),P.add(o6(0.58,"cypress").translateX(-1.35).translateZ(0.8)),P.add(o6(0.52,"orange").translateX(1.32).translateZ(1.15)),K.add(P)}{let P=new t0;P.position.set(0,0,3.74),P.add(A9(2.45,1.65,W));let y=new Y0({color:1249564,metalness:0.52,roughness:0.22}),j=new Y0({color:16096779,metalness:0.92,roughness:0.14,emissive:7877903,emissiveIntensity:0.22}),f=new Y0({color:16708551,emissive:16096779,emissiveIntensity:0.75});$.push({mat:j,day:0.18,night:1}),$.push({mat:f,day:0.45,night:2.3}),P.add(j0(2.15,0.1,1.48,0.03,y,0,0.05,0.04)),P.add(j0(1.92,0.78,1,0.04,y,0,0.48,-0.14));let p=XJ(1.2,0.66,0.12,3,j,0.72);p.position.set(0,0.1,0.42),P.add(p),P.add(j0(0.86,0.56,0.05,0.015,f,0,0.38,0.36)),P.add(j0(2.04,0.09,1.24,0.03,j,0,0.89,-0.02)),P.add(j0(0.56,0.025,0.62,0.008,new Y0({color:10033947,roughness:0.88}),0,0.11,0.6)),[-0.31,0.31].forEach((q0)=>{[0.52,0.78].forEach((s)=>{P.add(d8(0.015,0.02,0.18,8,j,q0,0.19,s))})});let u=new Y0({color:16317180,roughness:0.65});P.add(j0(0.46,0.12,0.2,0.03,u,-0.58,0.99,0.06)),P.add(j0(0.46,0.12,0.2,0.03,u,0.58,0.99,0.06)),P.add(j0(0.36,0.16,0.18,0.025,f,0,1.01,-0.32)),P.add(o6(0.38,"palm").translateX(-0.82).translateY(0.93).translateZ(-0.4)),P.add(o6(0.38,"palm").translateX(0.82).translateY(0.93).translateZ(-0.4));let h=KQ("★ PRIVÉ ★","#130e20","#fde047","#f59e0b","ESTACIÓN 1/3"),i=new Y0({map:h,emissive:16638023,emissiveMap:h,emissiveIntensity:0.55});$.push({mat:i,day:0.45,night:2.1}),P.add(j0(1.48,0.36,0.07,0.015,i,0,1.24,0.46));let m=new Z6({color:16638023,transparent:!0,opacity:0.1,depthWrite:!1,blending:R6}),n=new $0(new D6(0.34,2.2,10,1,!0),m);n.position.set(-0.65,2,-0.1),n.userData.animated=!0;let N0=new $0(new D6(0.34,2.2,10,1,!0),m);N0.position.set(0.65,2,-0.1),N0.userData.animated=!0,P.add(n,N0),Z.push((q0,s)=>{m.opacity=s?0.24:0.05,n.rotation.z=Math.sin(q0*1.5)*0.42,N0.rotation.z=-Math.sin(q0*1.5+1.1)*0.42}),K.add(P)}{let P=new t0;P.position.set(-3.76,0,0),P.rotation.y=Math.PI/2,P.add(A9(2.4,1.55,W));let y=new Y0({color:988970,metalness:0.55,roughness:0.34}),j=new Y0({color:2282478,emissive:440020,emissiveIntensity:0.85}),f=new Y0({color:16020150,emissive:15485081,emissiveIntensity:0.85}),p=new Y0({color:12616956,emissive:9647082,emissiveIntensity:0.85});$.push({mat:j,day:0.65,night:2.5}),$.push({mat:f,day:0.65,night:2.5}),$.push({mat:p,day:0.65,night:2.4}),P.add(j0(2.1,0.82,1.06,0.04,y,0,0.41,-0.08)),P.add(j0(0.95,1.12,0.78,0.04,y,-0.5,0.56,-0.14)),P.add(j0(2.16,0.05,1.12,0.015,f,0,0.82,-0.08)),P.add(j0(2.16,0.045,1.12,0.015,j,0,0.16,-0.08)),P.add(j0(1.05,0.07,0.44,0.02,y,0.32,0.56,0.54)),P.add(j0(1.08,0.03,0.47,0.01,j,0.32,0.6,0.54));let u=[];for(let n=0;n<6;n++){let N0=n%3===0?j:n%3===1?f:p,q0=j0(0.07,0.42,0.04,0.01,N0,-0.82+n*0.16,0.46,0.47);q0.userData.animated=!0,P.add(q0),u.push(q0)}P.add(d8(0.025,0.025,0.55,6,H,-0.78,1.14,-0.08)),P.add(d8(0.025,0.025,0.55,6,H,0.78,1.14,-0.08)),P.add(j0(1.64,0.05,0.05,0.01,H,0,1.4,-0.08));let h=KQ("LA B3 CLUB","#070b18","#22d3ee","#ec4899","ESTACIÓN 2/3"),i=new Y0({map:h,emissive:6809849,emissiveMap:h,emissiveIntensity:0.65});$.push({mat:i,day:0.5,night:2.3}),P.add(j0(1.56,0.4,0.08,0.015,i,0.12,1.24,0.36));let m=[2282478,15485081,11032055].map((n,N0)=>{let q0=new Z6({color:n,transparent:!0,opacity:0.14,depthWrite:!1,blending:R6}),s=new $0(new D6(0.32,2.4,10,1,!0),q0);return s.position.set(-0.52+N0*0.52,2.18,-0.08),s.userData.animated=!0,P.add(s),{cone:s,lm:q0,idx:N0}});Z.push((n,N0)=>{let q0=0.78+Math.abs(Math.sin(n*6.5))*0.3;u.forEach((s,Q0)=>{s.scale.y=0.38+Math.abs(Math.sin(n*7+Q0*0.9))*0.9}),m.forEach(({cone:s,lm:Q0,idx:C0})=>{Q0.opacity=(N0?0.27:0.06)*q0,s.rotation.z=Math.sin(n*2.1+C0*1.6)*0.48,s.rotation.x=Math.cos(n*1.5+C0)*0.24})}),K.add(P)}{let P=new t0;P.position.set(0,0,-3.76),P.add(A9(2.2,2.2,W));let y=new Y0({color:1973067,metalness:0.65,roughness:0.2}),j=new Y0({color:12251903,emissive:6514417,emissiveIntensity:0.38,metalness:0.82,roughness:0.05,transparent:!0,opacity:0.68}),f=new Y0({color:12616956,emissive:11032055,emissiveIntensity:1,roughness:0.12});$.push({mat:j,day:0.3,night:1.45}),$.push({mat:f,day:0.55,night:2.5}),P.add(d8(1.04,1.12,0.14,8,y,0,0.07,0)),P.add(d8(0.92,0.96,0.16,8,H,0,0.21,0)),P.add(d8(0.76,0.76,0.04,14,f,0,0.31,0));for(let n=0;n<8;n++){let N0=n/8*Math.PI*2,q0=h6(new $0(new R8(0.08,0.68,0.16),j),!1,!1);q0.position.set(Math.cos(N0)*0.84,0.62,Math.sin(N0)*0.84),q0.rotation.y=-N0,P.add(q0)}let p=h6(new $0(new n6(0.72,1),j),!0,!1);p.scale.set(1.06,0.84,1),p.position.set(0,0.84,0),p.userData.animated=!0,P.add(p);let u=new $0(new i6(0.42,0.035,6,20,Math.PI),H);u.position.set(0,1.38,0),P.add(u);let h=new $0(new n6(0.22,1),new Y0({color:16777215,metalness:1,roughness:0.04,emissive:14202110,emissiveIntensity:0.45}));h.position.set(0,1.58,0),h.userData.animated=!0,P.add(h);let i=KQ("CLUB KRISTAL","#1e1b4b","#e0e7ff","#c084fc","ESTACIÓN 3/3"),m=new Y0({map:i,emissive:12616956,emissiveMap:i,emissiveIntensity:0.6});$.push({mat:m,day:0.45,night:2.1}),P.add(j0(1.48,0.36,0.07,0.015,m,0,0.56,0.92)),Z.push((n)=>{h.rotation.y=n*2.4,p.rotation.y=n*0.2}),K.add(P)}{let P=new t0;P.position.set(-3.15,0,-3.15);let y=new t0;y.position.set(-0.48,0,-0.52),y.rotation.y=Math.PI*0.25,y.add(A9(1.65,1.15,W)),y.add(j0(1.38,0.68,0.78,0.03,U,0,0.34,-0.06));let j=XJ(1.32,0.34,0.1,3,Y,0.72);j.position.set(0,0.02,0.36),y.add(j),y.add(j0(1.42,0.06,0.88,0.02,Y,0,0.7,-0.02));let f=L7(0.92,1.48,0.3,N,U);f.rotation.y=Math.PI/2,f.position.set(0,0.72,-0.04),y.add(f),[-0.4,0,0.4].forEach((h)=>y.add(j0(0.16,0.2,0.03,0.005,E,h,0.52,0.34))),P.add(y);let p=iU(Y,L,0.95);p.position.set(0.55,0,0.52),P.add(p);let u=new $0(new D6(0.08,0.4,8),new Y0({color:14742270,transparent:!0,opacity:0.78}));u.position.set(0.55,0.7,0.52),u.userData.animated=!0,P.add(u),Z.push((h)=>{u.scale.y=0.82+Math.sin(h*7.5)*0.22}),P.add(o6(0.85,"orange").translateX(-1.12).translateZ(0.82)),P.add(o6(0.88,"cypress").translateX(0.95).translateZ(-0.98)),P.add(o6(0.75,"cypress").translateX(0.68).translateZ(-1.12)),P.add(o6(0.78,"palm").translateX(-0.28).translateZ(0.95)),P.add(o6(0.72,"orange").translateX(1.05).translateZ(-0.12)),P.add(LW(V,0.92).translateX(1.12).translateZ(0.92)),K.add(P)}{let P=new t0;P.position.set(3.15,0,-3.15);let y=new Y0({color:12131356,roughness:0.52}),j=new Y0({color:16707722,emissive:16096779,emissiveIntensity:0.65});$.push({mat:j,day:0.42,night:2.2});let f=new t0;f.position.set(-0.42,0,0.52),f.rotation.y=-Math.PI*0.25;let p=XJ(1.48,0.86,0.16,3,y,0.66);f.add(p),f.add(j0(1.56,0.14,0.2,0.02,j,0,0.92,0)),f.add(j0(0.68,0.24,0.18,0.02,Y,0,1.1,0)),f.add(new $0(new D6(0.22,0.26,6),j).translateY(1.34)),P.add(f);let u=new Y0({color:1409085,roughness:0.68}),h=(s,Q0,C0)=>{let v0=new t0;v0.position.set(s,0,Q0),v0.add(A9(0.66,0.66,W)),v0.add(j0(0.54,0.42,0.54,0.02,X,0,0.21,0)),v0.add(L7(0.6,0.6,0.22,C0,j).translateY(0.41)),P.add(v0)};h(-0.98,-0.78,u),h(0.85,0.72,y);let i=new t0;i.position.set(0.42,0,-0.38),i.rotation.y=-Math.PI*0.25;let m=new t0;m.position.set(0,1.2,0),m.userData.animated=!0,m.add(new $0(new i6(0.78,0.03,6,24),j).translateZ(0.07)),m.add(new $0(new i6(0.78,0.03,6,24),j).translateZ(-0.07)),m.add(d8(0.12,0.12,0.22,10,y,0,0,0).rotateX(Math.PI/2));let n=[],N0=[15680580,2278750,3900150,16096779,15485081,440020,11032055,8702998,16347926,16436245],q0=new u8(0.01,0.01,1.56,5);for(let s=0;s<10;s++){let Q0=s/10*Math.PI*2,C0=new $0(q0,H);C0.rotation.z=Q0,m.add(C0);let v0=new t0;v0.position.set(Math.cos(Q0)*0.78,Math.sin(Q0)*0.78,0),v0.add(j0(0.13,0.14,0.14,0.02,new Y0({color:N0[s],emissive:N0[s],emissiveIntensity:0.35}),0,-0.05,0)),m.add(v0),n.push(v0)}i.add(m),[-0.25,0.25].forEach((s)=>{let Q0=d8(0.025,0.04,1.28,6,G,s,0.62,0);Q0.rotation.z=s<0?-0.18:0.18,i.add(Q0)}),P.add(i),Z.push((s)=>{let Q0=s*0.55;m.rotation.z=Q0,n.forEach((C0)=>{C0.rotation.z=-Q0})}),K.add(P)}{let P=new t0;P.position.set(3.75,0,-0.05),P.rotation.y=-Math.PI/2;let y=new t0;y.position.set(-0.42,0,0);let j=new $0(new i6(0.36,0.018,5,18),Y);j.rotation.x=Math.PI/2,j.scale.set(1.55,0.85,1),j.position.set(0,0.07,0.12),y.add(j),y.add(j0(1.1,0.42,0.38,0.025,X,0,0.21,-0.38));let f=j0(1.22,0.05,0.56,0.02,new Y0({color:16317180,roughness:0.3}),0,0.64,-0.22);f.rotation.x=-0.2,y.add(f),[-0.45,0,0.45].forEach((h)=>y.add(d8(0.02,0.025,0.62,6,H,h,0.38,-0.46)));let p=[7877903,1841431,11817737].map((h,i)=>{let m=new t0;m.userData.animated=!0;let n=new Y0({color:h,roughness:0.65});return m.add(j0(0.055,0.055,0.13,0.015,n,0,0.07,0)),m.add(j0(0.045,0.05,0.045,0.01,new Y0({color:i===0?15680580:i===1?3718648:16436245}),0,0.12,-0.01)),y.add(m),{h:m,phase:i*2.1,r:0.34+i*0.05}});Z.push((h)=>{p.forEach(({h:i,phase:m,r:n})=>{let N0=h*1.5+m;i.position.set(Math.cos(N0)*n*1.48,0.03+Math.abs(Math.sin(h*12+m))*0.035,0.12+Math.sin(N0)*n*0.78),i.rotation.y=-N0})}),P.add(y);let u=new t0;u.position.set(0.74,0,0),u.add(A9(1.05,0.9,W)),u.add(j0(0.54,1.42,0.54,0.025,F,-0.18,0.71,-0.08)),[0.36,0.68,1,1.32,1.46].forEach((h)=>u.add(j0(0.64,0.055,0.64,0.015,X,-0.18,h,-0.08))),u.add(j0(0.46,1.02,0.46,0.025,F,0.34,0.51,0.12)),[0.34,0.64,0.94,1.06].forEach((h)=>u.add(j0(0.54,0.05,0.54,0.015,X,0.34,h,0.12))),P.add(u),K.add(P)}{let P=new t0;P.position.set(3.15,0,3.15);let y=new t0;y.position.set(0.28,0,0.32),y.rotation.y=-Math.PI*0.75,y.add(A9(2.25,1.25,W)),y.add(j0(1.92,0.84,0.82,0.03,X,0,0.42,-0.06));let j=XJ(1.86,0.38,0.12,5,U,0.72);j.position.set(0,0.02,0.36),y.add(j),y.add(j0(1.98,0.07,0.92,0.02,Y,0,0.86,-0.02));let f=L7(0.96,2.02,0.32,N,U);f.rotation.y=Math.PI/2,f.position.set(0,0.89,-0.04),y.add(f);for(let s=-2;s<=2;s++){let Q0=s*0.36;y.add(j0(0.18,0.24,0.03,0.005,E,Q0,0.64,0.36)),y.add(j0(0.25,0.03,0.1,0.008,Y,Q0,0.5,0.4)),y.add(j0(0.24,0.08,0.015,0.004,G,Q0,0.56,0.44))}y.add(j0(0.56,0.76,0.56,0.025,X,0,1.32,-0.06)),y.add(j0(0.64,0.07,0.64,0.02,U,0,1.72,-0.06));let p=h6(new $0(new D6(0.42,0.38,4),N));p.rotation.y=Math.PI/4,p.position.set(0,1.94,-0.06),y.add(p);let u=new Y0({color:16776171,emissive:16707722,emissiveIntensity:0.48});$.push({mat:u,day:0.28,night:1.9}),y.add(new $0(new nJ(0.17,18),u).translateY(1.4).translateZ(0.23)),y.add(WQ(14427686,-0.78,0,0.54,Z)),y.add(WQ(1483594,0.78,0,0.54,Z)),P.add(y);let h=new t0;h.position.set(-0.92,0,0.72),h.rotation.y=0.22;let i=new Y0({color:7877903,roughness:0.8}),m=new Y0({color:16774645,roughness:0.6}),n=new Y0({color:16007006,emissive:12456508,emissiveIntensity:0.22});$.push({mat:n,day:0.15,night:1}),h.add(j0(0.82,0.1,0.48,0.02,i,0,0.19,0));let N0=h6(new $0(new u8(0.26,0.26,0.78,14,1,!1,0,Math.PI),m));N0.rotation.z=Math.PI/2,N0.position.set(0,0.48,0),h.add(N0);for(let s=-0.32;s<=0.32;s+=0.16)h.add(new $0(new n6(0.065,0),n).translateX(s).translateY(0.76));P.add(h);let q0=new t0;q0.position.set(0.88,0,-0.92),q0.add(j0(0.86,0.48,0.52,0.025,X,-0.06,0.24,-0.1)),q0.add(L7(0.6,0.92,0.2,N,U).rotateY(Math.PI/2).translateY(0.47).translateZ(-0.1)),q0.add(j0(0.56,0.04,0.44,0.015,L,0.04,0.025,0.34)),P.add(q0),P.add(o6(0.72,"orange").translateX(-1.05).translateZ(-0.95)),P.add(LW(V,0.9).translateX(-0.75).translateZ(-0.65)),K.add(P)}K.add(aU(14251782,-1.78,0,1.78,0.78)),K.add(aU(1483594,1.78,0,-1.78,0.78));let D=(P)=>{let y=document.createElement("canvas");y.width=128,y.height=128;let j=y.getContext("2d"),f=j.createRadialGradient(64,64,4,64,64,62);f.addColorStop(0,P),f.addColorStop(0.35,P+"88"),f.addColorStop(1,P+"00"),j.fillStyle=f,j.fillRect(0,0,128,128);let p=new d9(y);return p.colorSpace=m9,p},M=[],B=(P,y,j,f,p,u=0,h=0.72)=>{let i=new lJ({map:D(P),transparent:!0,opacity:u,depthWrite:!1,blending:R6}),m=new $$(i);m.position.set(y,j,f),m.scale.set(p,p,1),K.add(m),M.push({mat:i,dayOp:u,nightOp:h})};[Math.PI*0.25,Math.PI*0.75,Math.PI*1.25,Math.PI*1.75].forEach((P)=>{let y=Math.cos(P)*1.62,j=Math.sin(P)*1.62,f=LW(V,0.92);f.position.set(y,0,j),K.add(f),B("#fbbf24",y,0.65,j,0.85,0,0.7)}),B("#f59e0b",0,1.3,4.15,2.2,0.08,0.75),B("#22d3ee",-3.4,1.3,0,2.4,0.08,0.78),B("#ec4899",-3.6,1.1,0.4,1.9,0.06,0.68),B("#c084fc",0,1.45,-3.55,2.3,0.08,0.78),B("#fb923c",-3.18,1.35,2.6,1.8,0,0.55),B("#facc15",3.45,1.25,-3.45,2.1,0,0.62),Z.push((P,y)=>{M.forEach((j,f)=>{let p=y?j.nightOp*(0.9+Math.sin(P*3+f)*0.1):j.dayOp;j.mat.opacity+=(p-j.mat.opacity)*0.12})});let w=[14427686,2450411,16096779,1096065].map((P,y)=>{let j=ME(P,$);return K.add(j),{car:j,offset:y/4*Math.PI*2}});Z.push((P)=>{w.forEach(({car:j,offset:f})=>{let p=P*0.52+f;j.position.set(Math.cos(p)*1.92,0.005,Math.sin(p)*1.92),j.rotation.y=-p})});let A=new $0(new X9(0.058,10,8),new Y0({color:15357964,roughness:0.45,emissive:10105874,emissiveIntensity:0.15}));A.castShadow=!1,A.userData.animated=!0,K.add(A);let k=new Y0({color:16317180,roughness:0.5}),R=new R8(0.045,0.032,0.09),S=new R8(0.11,0.012,0.045),g=Array.from({length:5},(P,y)=>{let j=new t0;j.userData.animated=!0;let f=new $0(R,k),p=new $0(S,k);p.position.set(-0.055,0.01,0);let u=new $0(S,k);return u.position.set(0.055,0.01,0),j.add(f,p,u),K.add(j),{group:j,wingL:p,wingR:u,angleOff:y/5*Math.PI*2,radius:0.85+y%3*0.28,baseY:2.05+y%3*0.22,speed:0.55+y%2*0.14}});Z.push((P)=>{let y=P*0.72%2,j=y<1?y:2-y,f=-3.72+j*1.08,p=3.84+Math.sin(j*Math.PI*2)*0.18,u=Math.abs(Math.sin(P*5.2))*0.34,h=Math.sin(j*Math.PI)*0.42;A.position.set(f,0.075+Math.max(u,h),p),A.rotation.z=-P*6,g.forEach((i,m)=>{let n=P*i.speed+i.angleOff;i.group.position.set(-2.45+Math.cos(n)*i.radius,i.baseY+Math.sin(P*2.2+m)*0.14,-2.35+Math.sin(n)*i.radius),i.group.rotation.y=-n;let N0=Math.sin(P*9.5+m*1.4)*0.58;i.wingL.rotation.z=N0,i.wingR.rotation.z=-N0})}),oU(K)}var G9=1.1,F9=1.65,j$=1.65,z7=2*F9+9*G9,CE=z7/2,b6=CE-F9/2,f0=0.22;class zW{constructor(J,Q,$=null){this.container=J,this.onTileClick=Q,this.isNight=!1,this.cameraMode="auto",this.userInteracting=!1,this.lastUserDragTime=0,this.isTabHidden=document.hidden,this.lastRenderTime=0,this.lastBgAz=null,this.lastBgPol=null;let Z=window.innerWidth<820||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4;this.quality=$||(Z?"eco":"normal"),this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileById={},this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.shockwaves=[],this.flyingBills=[],this.flyingCoins=[],this.tileBounces=[],this.tileFlips=[],this.bankruptAnims=[],this.diceAnim=null,this.cardAnim=null,this.clubPartyAnim=null,this.jailAnim=null,this.jailSirenTimer=0,this.activePlayerId=null,this.sharedFxGeos={particle:new R8(0.09,0.09,0.09),bill:new R8(0.32,0.014,0.16),coin:new u8(0.11,0.11,0.032,10),ring:new F7(0.22,0.34,22)},this.camGoalPos=new I(0,16.2,14.8),this.camGoalTarget=new I(0,0.25,1.55),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),rU(this.scene,f0,this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.buildJailEffects(),this.buildClubSpotlights(),this.initInteraction(),this.setQuality(this.quality),document.addEventListener("visibilitychange",()=>{if(this.isTabHidden=document.hidden,!this.isTabHidden)this.clock.getDelta(),this.lastRenderTime=0}),this.clock=new R$,this.animate(0)}initRenderer(){this.scene=new r7;let J=this.container.clientWidth||window.innerWidth,Q=this.container.clientHeight||window.innerHeight;this.camera=new E6(40,J/Q,0.2,140),this.camera.position.set(0,15.2,13.4),this.renderer=new NW({antialias:!0,alpha:!0,stencil:!1,powerPreference:"default"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.setSize(J,Q),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=W7,this.renderer.toneMapping=vJ,this.renderer.toneMappingExposure=1.04,this.container.appendChild(this.renderer.domElement);let $=new $J(this.renderer);this.scene.environment=$.fromScene(new VW,0.04).texture,this.scene.environmentIntensity=0.58,$.dispose(),this.controls=new DW(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=3.6,this.controls.maxDistance=28,this.controls.maxPolarAngle=Math.PI*0.45,this.controls.minPolarAngle=0.14,this.controls.target.set(0,0.3,0.1),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let Z=this.container.clientWidth||window.innerWidth,K=this.container.clientHeight||window.innerHeight;this.camera.aspect=Z/K,this.camera.updateProjectionMatrix(),this.renderer.setSize(Z,K)})}setQuality(J){this.quality=J==="eco"||J==="high"?J:"normal";let Q=window.devicePixelRatio||1;if(this.quality==="eco"){if(this.renderer.setPixelRatio(Math.min(Q,1)),this.renderer.shadowMap.enabled=!1,this.sunLight)this.sunLight.castShadow=!1}else if(this.quality==="high"){if(this.renderer.setPixelRatio(Math.min(Q,1.75)),this.renderer.shadowMap.enabled=!0,this.sunLight){if(this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.x!==1024){if(this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.map)this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null}}}else if(this.renderer.setPixelRatio(Math.min(Q,1.35)),this.renderer.shadowMap.enabled=!0,this.sunLight){if(this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.x!==512){if(this.sunLight.shadow.mapSize.set(512,512),this.sunLight.shadow.map)this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null}}if(this.ambientSparkles)this.ambientSparkles.visible=this.quality!=="eco"||this.theme==="galaxy"||this.theme==="night";this.renderer.shadowMap.needsUpdate=!0}createSparkleTexture(){let Q=document.createElement("canvas");Q.width=64,Q.height=64;let $=Q.getContext("2d"),Z=$.createRadialGradient(32,32,1,32,32,29.44);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.25,"rgba(255,255,255,0.85)"),Z.addColorStop(0.55,"rgba(200,230,255,0.22)"),Z.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=Z,$.fillRect(0,0,64,64),$.strokeStyle="rgba(255,255,255,0.65)",$.lineWidth=2,$.beginPath(),$.moveTo(32,6),$.lineTo(32,58),$.moveTo(6,32),$.lineTo(58,32),$.stroke();let K=new d9(Q);return K.colorSpace=m9,K}initLightsAndEnvironment(){this.theme="day",this.bgLayerEls={day:document.getElementById("bg-img-day"),sunset:document.getElementById("bg-img-sunset"),night:document.getElementById("bg-img-night"),galaxy:document.getElementById("bg-img-galaxy")};let J=this.createSparkleTexture(),Q=130,$=new Float32Array(Q*3),Z=new Float32Array(Q*3),K=[new e0(16777215),new e0(12248829),new e0(16707722),new e0(15235577),new e0(9684477)];for(let q=0;q<Q;q++){let N=13.5+Math.random()*28,G=Math.random()*Math.PI*2,H=(Math.random()-0.35)*20;$[q*3]=Math.cos(G)*N,$[q*3+1]=H,$[q*3+2]=Math.sin(G)*N;let F=K[q%K.length];Z[q*3]=F.r,Z[q*3+1]=F.g,Z[q*3+2]=F.b}let W=new x8;W.setAttribute("position",new t8($,3)),W.setAttribute("color",new t8(Z,3)),this.ambientSparklesMat=new cJ({size:0.55,map:J,vertexColors:!0,transparent:!0,opacity:0.32,depthWrite:!1,blending:R6,fog:!1}),this.ambientSparkles=new X$(W,this.ambientSparklesMat),this.scene.add(this.ambientSparkles),this.shootingStars=[];let X=new u8(0.004,0.045,2.8,5);X.rotateZ(Math.PI/2);for(let q=0;q<2;q++){let N=new Z6({color:q===1?12248829:16776171,transparent:!0,opacity:0,depthWrite:!1,blending:R6,fog:!1}),G=new $0(X,N);this.scene.add(G),this.shootingStars.push({mesh:G,mat:N,timer:1.5+q*3.8,duration:1.1,start:new I,dir:new I})}this.cosmicAura=new $0(new F7(8.8,12.2,48),new Z6({color:8490232,side:Q6,transparent:!0,opacity:0.16,depthWrite:!1,blending:R6,fog:!1})),this.cosmicAura.rotation.x=-Math.PI/2,this.cosmicAura.position.y=-0.38,this.cosmicAura.visible=!1,this.scene.add(this.cosmicAura),this.hemiLight=new V$(16120575,9138515,0.85),this.scene.add(this.hemiLight),this.sunLight=new aJ(16773590,2.05),this.sunLight.position.set(12,22,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(512,512),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=48;let Y=8.5;this.sunLight.shadow.camera.left=-Y,this.sunLight.shadow.camera.right=Y,this.sunLight.shadow.camera.top=Y,this.sunLight.shadow.camera.bottom=-Y,this.sunLight.shadow.bias=-0.0005,this.scene.add(this.sunLight),this.fillLight=new aJ(9684477,0.42),this.fillLight.position.set(-14,10,-10),this.scene.add(this.fillLight),this.nightLights=[];let U=(q,N,G,H,F=12)=>{let E=new QJ(q,0,F,1.4);E.position.set(N,G,H),this.scene.add(E),this.nightLights.push(E)};U(16498468,0.5,2.8,1.2,13),U(11032055,-2,2.6,-2.2,12.5)}getTileTransform(J){if(J===0)return{x:b6,y:f0,z:b6,rotY:0,outX:0.7,outZ:0.7,w:F9,d:F9};if(J<10)return{x:(4-(J-1))*G9,y:f0,z:b6,rotY:0,outX:0,outZ:1,w:G9,d:j$};if(J===10)return{x:-b6,y:f0,z:b6,rotY:0,outX:-0.7,outZ:0.7,w:F9,d:F9};if(J<20){let $=J-11;return{x:-b6,y:f0,z:(4-$)*G9,rotY:-Math.PI/2,outX:-1,outZ:0,w:G9,d:j$}}if(J===20)return{x:-b6,y:f0,z:-b6,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:F9,d:F9};if(J<30)return{x:(J-21-4)*G9,y:f0,z:-b6,rotY:Math.PI,outX:0,outZ:-1,w:G9,d:j$};if(J===30)return{x:b6,y:f0,z:-b6,rotY:Math.PI,outX:0.7,outZ:-0.7,w:F9,d:F9};let Q=J-31;return{x:b6,y:f0,z:(Q-4)*G9,rotY:Math.PI/2,outX:1,outZ:0,w:G9,d:j$}}buildBoard(){let J=new Y0({map:dU(),roughness:0.42,metalness:0.12}),Q=new Y0({color:14251782,metalness:0.88,roughness:0.22}),$=new $0(new K6(z7+1.15,0.54,z7+1.15,4,0.14),J);$.position.y=-0.07,$.castShadow=!0,$.receiveShadow=!0,this.scene.add($);let Z=new $0(new K6(z7+0.34,0.24,z7+0.34,3,0.05),Q);Z.position.y=0.09,Z.receiveShadow=!0,this.scene.add(Z);let K=new $0(new R8(z7+0.08,0.16,z7+0.08),new Y0({color:1450523,roughness:0.5}));K.position.y=0.138,K.receiveShadow=!0,this.scene.add(K);let W=9*G9,X=new $0(new s6(W,W),new Y0({map:gU(),roughness:0.72,metalness:0.04}));X.rotation.x=-Math.PI/2,X.position.y=f0,X.receiveShadow=!0,this.scene.add(X);let Y=new $0(new i6(1.58,0.055,14,56),Q);Y.rotation.x=Math.PI/2,Y.position.set(0,f0+0.03,0),Y.castShadow=!0,this.scene.add(Y),Q8.forEach((U)=>{let q=this.getTileTransform(U.id),N=lU(U),G=new Y0({map:N,roughness:0.48,metalness:0.06}),H=new $0(new s6(q.w-0.015,q.d-0.015),G);if(H.rotation.order="YXZ",H.rotation.x=-Math.PI/2,H.rotation.y=q.rotY,H.position.set(q.x,f0+0.004,q.z),H.receiveShadow=!0,H.userData.tileId=U.id,this.scene.add(H),this.tileMeshes.push(H),this.tileById[U.id]=H,U.type==="property"||U.type==="station"||U.type==="utility"){let F=new $0(new K6(q.w*0.76,0.075,0.14,2,0.025),new Y0({color:16777215,roughness:0.25,metalness:0.35}));F.position.set(q.x+q.outX*(q.d*0.46),f0+0.04,q.z+q.outZ*(q.d*0.46)),F.rotation.y=q.rotY,F.visible=!1,F.castShadow=!0,this.scene.add(F),this.tileOwnerBars[U.id]=F;let E=new $0(new s6(q.w-0.05,q.d-0.05),new Z6({color:8330525,transparent:!0,opacity:0.38}));E.rotation.order="YXZ",E.rotation.x=-Math.PI/2,E.rotation.y=q.rotY,E.position.set(q.x,f0+0.01,q.z),E.visible=!1,this.scene.add(E),this.tileMortgageOverlays[U.id]=E;let L=new t0;L.position.set(q.x,f0,q.z),L.rotation.y=q.rotY,this.scene.add(L),this.houseGroups[U.id]=L}})}buildDice(){let Q=[3,4,1,6,2,5].map((Z)=>new Y0({map:cU(Z),roughness:0.18,metalness:0.08})),$=new R8(0.58,0.58,0.58);this.diceMeshes=[0,1].map((Z)=>{let K=new $0($,Q);return K.rotation.order="YXZ",K.castShadow=!0,K.receiveShadow=!0,K.position.set(Z===0?-0.52:0.52,f0+0.29,0),this.scene.add(K),K}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(J,Q=0){switch(J){case 1:return new e8(0,Q,0,"YXZ");case 6:return new e8(Math.PI,Q,0,"YXZ");case 2:return new e8(-Math.PI/2,Q,0,"YXZ");case 5:return new e8(Math.PI/2,Q,0,"YXZ");case 3:return new e8(0,Q,Math.PI/2,"YXZ");case 4:return new e8(0,Q,-Math.PI/2,"YXZ");default:return new e8(0,Q,0,"YXZ")}}setDieImmediate(J,Q){this.diceMeshes[J].rotation.copy(this.getEulerForDieFace(Q,J===0?0.22:-0.3))}rollDice3D(J,Q,$,Z=0,K=1){if(this.cameraMode==="auto")this.setAutoCameraGoal(new I(0,8.6,7.6),new I(0,0.3,0));let W=[{pos:new I(-0.52,f0+0.29,0.12),num:J,yaw:(Math.random()-0.5)*0.9},{pos:new I(0.52,f0+0.29,-0.1),num:Q,yaw:(Math.random()-0.5)*0.9}],X=(Z%4+4)%4,Y;if(X===1)Y=[new I(-3.8,3.6,-1.1),new I(-3.6,3.8,1.1)];else if(X===2)Y=[new I(-1.4,3.6,-3.7),new I(1.4,3.8,-3.5)];else if(X===3)Y=[new I(3.8,3.6,-1.1),new I(3.6,3.8,1.1)];else Y=[new I(-1.8,3.6,3.2),new I(1.8,3.8,3.1)];let U=[new I(Math.random()*6,Math.random()*6,Math.random()*6),new I(Math.random()*6,Math.random()*6,Math.random()*6)],q=Math.max(0.5,K||1);this.diceAnim={elapsed:0,duration:1.55/q,starts:Y,targets:W,startRots:U,onComplete:$}}buildActiveHalo(){this.activeHalo=new $0(new F7(0.28,0.42,24),new Z6({color:16436245,side:Q6,transparent:!0,opacity:0.9})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=f0+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}buildJailEffects(){let J=this.getTileTransform(10);this.jailBasePos=new I(J.x+0.35,f0,J.z-0.13);let Q=new t0,$=new Y0({color:3359061,metalness:0.86,roughness:0.28}),Z=new Y0({color:16347926,emissive:15357964,emissiveIntensity:0.45,roughness:0.35}),K=0.92,W=0.92,X=new u8(0.018,0.018,W,8),Y=new R8(K+0.06,0.055,0.055),U=new R8(0.055,0.055,K+0.06);[0.03,W].forEach((F)=>{[-K/2,K/2].forEach((E)=>{let L=new $0(Y,$);L.position.set(0,F,E),L.castShadow=!0,Q.add(L)}),[-K/2,K/2].forEach((E)=>{let L=new $0(U,$);L.position.set(E,F,0),L.castShadow=!0,Q.add(L)})}),[-K/2,-K/4,0,K/4,K/2].forEach((F)=>{[-K/2,K/2].forEach((E)=>{let L=new $0(X,$);if(L.position.set(F,W/2,E),L.castShadow=!0,Q.add(L),Math.abs(F)<K/2-0.01){let V=new $0(X,$);V.position.set(E,W/2,F),V.castShadow=!0,Q.add(V)}})});let N=new $0(new R8(0.54,0.07,0.14),Z);N.position.set(0,W+0.06,K/2),Q.add(N),this.jailSirenGroup=new t0,this.jailSirenGroup.position.set(0,W+0.16,0),this.jailDomeMatR=new Y0({color:15680580,emissive:16720418,emissiveIntensity:3}),this.jailDomeMatB=new Y0({color:3718648,emissive:959977,emissiveIntensity:3});let G=new $0(new X9(0.095,10,8),this.jailDomeMatR);G.position.x=-0.18;let H=new $0(new X9(0.095,10,8),this.jailDomeMatB);H.position.x=0.18,this.jailSirenGroup.add(G,H),this.jailSirenGroup.visible=!1,Q.add(this.jailSirenGroup),Q.position.copy(this.jailBasePos),Q.visible=!1,this.scene.add(Q),this.jailCage=Q}buildClubSpotlights(){let J=new t0,Q=new D6(1.15,4.4,20,1,!0);Q.translate(0,-2.2,0),this.clubBeamMat1=new Z6({color:16436245,transparent:!0,opacity:0,side:Q6,blending:R6,depthWrite:!1}),this.clubBeamMat2=new Z6({color:15485081,transparent:!0,opacity:0,side:Q6,blending:R6,depthWrite:!1}),this.clubBeam1=new $0(Q,this.clubBeamMat1),this.clubBeam1.position.set(-0.55,4.4,0),this.clubBeam2=new $0(Q,this.clubBeamMat2),this.clubBeam2.position.set(0.55,4.4,0),J.add(this.clubBeam1,this.clubBeam2),J.visible=!1,this.scene.add(J),this.clubSpotlightGroup=J}triggerJailSlam(){if(this.jailCage.visible=!0,this.jailCage.position.set(this.jailBasePos.x,f0+4.4,this.jailBasePos.z),this.jailCage.rotation.set(0,0,0),this.jailAnim={mode:"slam",elapsed:0,duration:0.62},this.jailSirenTimer=2.8,this.jailSirenGroup.visible=!0,this.cameraMode==="auto")this.focusCameraOnTile(10)}triggerJailShake(){this.jailCage.visible=!0,this.jailAnim={mode:"shake",elapsed:0,duration:0.65},this.jailSirenTimer=Math.max(this.jailSirenTimer,1.1),this.jailSirenGroup.visible=!0}triggerJailEscape(J=!1){if(this.spawnShockwave(this.jailBasePos,2278750,3),this.spawnBurst(new I(this.jailBasePos.x,f0+0.85,this.jailBasePos.z),16436245,26),!J)this.jailAnim={mode:"lift",elapsed:0,duration:0.7}}triggerClubParty(J){let Q=this.getTileTransform(J),$={5:[16436245,16096779],15:[2282478,15485081],25:[12616956,3718648]},[Z,K]=$[J]||[16436245,15485081];this.clubBeamMat1.color.setHex(Z),this.clubBeamMat2.color.setHex(K),this.clubSpotlightGroup.position.set(Q.x,f0,Q.z),this.clubSpotlightGroup.visible=!0,this.clubPartyAnim={elapsed:0,duration:2.8},this.spawnShockwave(new I(Q.x,f0,Q.z),Z,2.8),setTimeout(()=>this.spawnShockwave(new I(Q.x,f0,Q.z),K,3.2),220),this.spawnBurst(new I(Q.x,f0+0.7,Q.z),Z,20),this.spawnBurst(new I(Q.x,f0+0.9,Q.z),K,16)}triggerCardDraw3D(J,Q){if(this.cardAnim&&this.cardAnim.mesh)this.scene.remove(this.cardAnim.mesh);let $=J?16347926:16436245,Z=new $0(new K6(0.95,0.04,0.62,1,0.01),new Y0({color:$,emissive:$,emissiveIntensity:0.45,roughness:0.25})),K=new I(J?2.2:-2.2,f0+0.28,J?-2.2:2.2);Z.position.copy(K),this.scene.add(Z),this.spawnBurst(K.clone().add(new I(0,0.2,0)),$,16),this.cardAnim={mesh:Z,start:K,elapsed:0,duration:0.68,onDone:Q}}spawnShockwave(J,Q=16436245,$=2.4){let Z=new $0(this.sharedFxGeos.ring,new Z6({color:Q,side:Q6,transparent:!0,opacity:0.9}));Z.rotation.x=-Math.PI/2,Z.position.set(J.x,f0+0.03,J.z),this.scene.add(Z),this.shockwaves.push({mesh:Z,elapsed:0,duration:0.62,maxScale:$})}bounceTile(J,Q=0){let $=this.tileById[J];if(!$)return;this.tileBounces.push({mesh:$,baseY:f0+0.004,elapsed:-Q,duration:0.46})}celebratePurchase(J,Q){let $=this.getTileTransform(J),Z=new I($.x,f0,$.z);this.bounceTile(J,0),this.spawnShockwave(Z,Q,2.5),this.spawnBurst(new I($.x,f0+0.55,$.z),Q,16)}celebrateMonopoly(J,Q){J.forEach(($,Z)=>{this.bounceTile($,Z*0.12),setTimeout(()=>{let K=this.getTileTransform($);this.spawnShockwave(new I(K.x,f0,K.z),Q,2.9),this.spawnBurst(new I(K.x,f0+0.65,K.z),16436245,16)},Z*140)})}triggerMortgageFlip(J,Q){let $=this.tileById[J];if(!$)return;let Z=this.getTileTransform(J),K=Q?15680580:3718648;this.tileFlips.push({mesh:$,baseY:f0+0.004,baseRotX:-Math.PI/2,elapsed:0,duration:0.56}),this.spawnShockwave(new I(Z.x,f0,Z.z),K,2.4),this.spawnBurst(new I(Z.x,f0+0.35,Z.z),K,12)}triggerHouseDemolish(J){let Q=this.getTileTransform(J);this.bounceTile(J,0),this.spawnShockwave(new I(Q.x,f0,Q.z),9741240,2.1),this.spawnBurst(new I(Q.x,f0+0.35,Q.z),13358561,12),this.spawnBurst(new I(Q.x,f0+0.25,Q.z),9584654,6)}triggerBankruptcy(J){let Q=this.tokenMeshes[J];if(!Q)return;let $=Q.position.clone();if(this.cameraMode==="auto"){let Z=Math.hypot($.x,$.z)||1;this.setAutoCameraGoal(new I($.x*0.4+$.x/Z*8.2,7.6,$.z*0.4+$.z/Z*8.2),new I($.x*0.6,0.5,$.z*0.6))}this.spawnShockwave($,14427686,3.2),this.spawnBurst($.clone().add(new I(0,0.45,0)),4674921,18),this.spawnBurst($.clone().add(new I(0,0.55,0)),14427686,12),Q.visible=!0,this.bankruptAnims.push({mesh:Q,playerId:J,startY:$.y,elapsed:0,duration:1.05})}spawnMoneyTransfer(J,Q,$=7,Z=2278750){let K=this.quality==="eco"?Math.max(3,Math.ceil($*0.6)):$,W=this.sharedFxGeos.bill;for(let X=0;X<K;X++){let Y=new Y0({color:X%3===0?16436245:Z,emissive:Z,emissiveIntensity:0.25,roughness:0.35}),U=new $0(W,Y);U.position.copy(J),U.visible=!1,this.scene.add(U),this.flyingBills.push({mesh:U,start:J.clone().add(new I((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),end:Q.clone().add(new I((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),peak:1.9+Math.random()*1.1,elapsed:-X*0.065,duration:0.72+Math.random()*0.16,spinX:(Math.random()-0.5)*10,spinY:(Math.random()-0.5)*9,spinZ:(Math.random()-0.5)*10})}}spawnCoinFountain(J,Q=16){let $=this.quality==="eco"?Math.max(6,Math.ceil(Q*0.5)):Q,Z=this.getTileTransform(J),K=this.sharedFxGeos.coin,W=new I(Z.x,f0+0.35,Z.z);for(let X=0;X<$;X++){let Y=new Y0({color:16436245,metalness:0.88,roughness:0.18,emissive:13273604,emissiveIntensity:0.25}),U=new $0(K,Y);U.position.copy(W),this.scene.add(U);let q=Math.random()*Math.PI*2,N=0.9+Math.random()*1.7;this.flyingCoins.push({mesh:U,vel:new I(Math.cos(q)*N,3.2+Math.random()*2.2,Math.sin(q)*N),life:0,maxLife:1.15+Math.random()*0.35})}this.spawnShockwave(new I(Z.x,f0,Z.z),16436245,2.7)}getPlayerWorldPos(J){let Q=this.tokenMeshes[J];return Q?Q.position.clone():new I(0,f0+0.4,0)}getTileWorldPos(J){let Q=this.getTileTransform(J);return new I(Q.x,f0+0.55,Q.z)}projectToScreen(J){let Q=J.clone().project(this.camera),$=this.renderer.domElement.getBoundingClientRect();return{x:$.left+(Q.x*0.5+0.5)*$.width,y:$.top+(-Q.y*0.5+0.5)*$.height}}createTokenMesh(J,Q){let $=c9[J]||c9[0],Z=new t0,K=new Y0({color:Q,metalness:0.55,roughness:0.2}),W=new Y0({color:16498468,metalness:0.92,roughness:0.14}),X=new $0(new u8(0.24,0.28,0.09,20),K);if(X.position.y=0.045,X.castShadow=!0,Z.add(X),$.id==="olive"){let Y=new $0(new X9(0.18,18,14),new Y0({color:5078031,roughness:0.16,metalness:0.15}));Y.scale.set(0.88,1.25,0.88),Y.position.y=0.29,Y.castShadow=!0,Z.add(Y),Z.add(new $0(new X9(0.06,10,10),new Y0({color:14427686,roughness:0.28})).translateY(0.48).translateZ(0.05))}else if($.id==="disco"){let Y=new $0(new n6(0.2,1),new Y0({color:16777215,metalness:1,roughness:0.04,emissive:8141549,emissiveIntensity:0.35}));Y.position.y=0.31,Y.castShadow=!0,Y.userData.spin=!0,Z.add(Y)}else if($.id==="car"){let Y=new $0(new K6(0.24,0.12,0.44,3,0.03),K);Y.position.y=0.16,Y.castShadow=!0,Z.add(Y);let U=new $0(new K6(0.2,0.1,0.22,2,0.025),new Y0({color:12248829,metalness:0.75,roughness:0.1}));U.position.set(0,0.25,-0.02),Z.add(U);let q=new Y0({color:1120295,roughness:0.85});[[-0.12,0.14],[0.12,0.14],[-0.12,-0.14],[0.12,-0.14]].forEach(([N,G])=>{let H=new $0(new u8(0.06,0.06,0.05,10),q);H.rotation.z=Math.PI/2,H.position.set(N,0.11,G),Z.add(H)})}else if($.id==="crown"){let Y=new $0(new u8(0.18,0.15,0.16,12),W);Y.position.y=0.19,Y.castShadow=!0,Z.add(Y);for(let U=0;U<5;U++){let q=U/5*Math.PI*2;Z.add(new $0(new D6(0.05,0.16,6),W).translateX(Math.cos(q)*0.13).translateY(0.34).translateZ(Math.sin(q)*0.13))}Z.add(new $0(new I9(0.07),new Y0({color:15680580,emissive:10033947,emissiveIntensity:0.5})).translateY(0.29))}else if($.id==="guitar"){let Y=new Y0({color:12730636,roughness:0.4}),U=new $0(new u8(0.14,0.14,0.07,16),Y);U.rotation.x=Math.PI/2,U.position.y=0.21,U.castShadow=!0,Z.add(U),Z.add(new $0(new R8(0.05,0.32,0.04),new Y0({color:4528643})).translateY(0.42))}else{let Y=new $0(new K6(0.24,0.3,0.16,3,0.04),K);Y.position.y=0.24,Y.castShadow=!0,Z.add(Y),Z.add(new $0(new K6(0.18,0.12,0.06,2,0.02),W).translateY(0.19).translateZ(0.1))}return Z}syncPlayers(J,Q){this.activePlayerId=Q;let $=new Set(J.map((X)=>X.id));Object.keys(this.tokenMeshes).forEach((X)=>{if(!$.has(Number(X)))this.scene.remove(this.tokenMeshes[X]),delete this.tokenMeshes[X]});let Z={},K=!1;if(J.forEach((X)=>{if(X.bankrupt){let U=this.bankruptAnims.some((q)=>q.playerId===X.id);if(this.tokenMeshes[X.id]&&!U)this.tokenMeshes[X.id].visible=!1;return}if(X.inJail)K=!0;if(!this.tokenMeshes[X.id]){let U=this.createTokenMesh(X.tokenIdx,X.hex),q=this.getSlotPosition(X.pos,X.inJail,0);U.position.copy(q),U.userData.basePos=q.clone(),this.scene.add(U),this.tokenMeshes[X.id]=U}this.tokenMeshes[X.id].visible=!0,this.tokenMeshes[X.id].userData.inJail=!!X.inJail,this.tokenMeshes[X.id].userData.playerId=X.id;let Y=`${X.pos}_${X.inJail?"J":"N"}`;if(!Z[Y])Z[Y]=[];Z[Y].push(X)}),Object.values(Z).forEach((X)=>{X.forEach((Y,U)=>{let q=this.tokenMeshes[Y.id];if(!this.isPlayerHopping(Y.id)){let N=this.getSlotPosition(Y.pos,Y.inJail,U);if(q.userData.basePos=N.clone(),!Y.inJail){if(q.position.lerp(N,0.35),q.position.distanceTo(N)<0.02)q.position.copy(N)}else q.position.x=N.x,q.position.z=N.z}})}),this.jailCage&&!this.jailAnim){if(this.jailCage.visible=K,K)this.jailCage.position.copy(this.jailBasePos)}let W=J.find((X)=>X.id===Q&&!X.bankrupt);if(W&&this.tokenMeshes[W.id]){this.activeHalo.visible=!0,this.activeHalo.material.color.setHex(W.hex);let X=this.tokenMeshes[W.id].position;this.activeHalo.position.set(X.x,f0+0.028,X.z)}else this.activeHalo.visible=!1}getSlotPosition(J,Q,$){let Z=this.getTileTransform(J),K=[[-0.22,-0.16],[0.22,-0.16],[-0.22,0.22],[0.22,0.22]],[W,X]=K[$%4];if(J===10){if(Q)W=0.22+$%2*0.26,X=-0.26+Math.floor($/2)*0.26;else W=-0.46+$%2*0.24,X=0.48;return new I(Z.x+W,f0,Z.z+X)}let Y=new I(W,0,X);return Y.applyAxisAngle(new I(0,1,0),Z.rotY),new I(Z.x+Y.x,f0,Z.z+Y.z)}isPlayerHopping(J){return this.hopAnims.some((Q)=>Q.playerId===J)}animateTokenStep(J,Q,$,Z,K,W=!1,X=1){let Y=this.tokenMeshes[J];if(!Y){if(K)K();return}let U=Y.position.clone(),q=this.getSlotPosition(Q,$,Z);if(this.cameraMode==="auto")this.focusCameraOnTile(Q);let N=U.distanceTo(q),G=W||$||N>2.6,H=Math.max(0.5,X||1),F=(G?0.85:0.36)/H,E=G?1.85:0.56,L=Math.atan2(q.x-U.x,q.z-U.z);this.hopAnims.push({playerId:J,mesh:Y,start:U,end:q,dirYaw:L,elapsed:0,duration:F,peak:E,onDone:K})}focusCameraOnTile(J){let Q=this.getTileTransform(J),$=new I(Q.x*0.52,0.45,Q.z*0.52),Z=Math.hypot(Q.x,Q.z)||1;this.setAutoCameraGoal(new I(Q.x*0.35+Q.x/Z*9.2,8.8,Q.z*0.35+Q.z/Z*9.2),$)}setAutoCameraGoal(J,Q){this.camGoalPos.copy(J),this.camGoalTarget.copy(Q)}setCameraPreset(J,Q=0){if(this.cameraMode=J,this.lastUserDragTime=0,J==="overview")this.setAutoCameraGoal(new I(0,16.2,14.8),new I(0,0.25,1.55));else if(J==="street")this.setAutoCameraGoal(new I(-4.8,4.4,8.8),new I(0.4,0.9,-0.6));else this.focusCameraOnTile(Q)}setTheme(J){this.theme=J,this.lastBgAz=null,this.lastBgPol=null;let Q=J==="night"||J==="galaxy",$=J==="sunset";if(this.isNight=Q,this.bgLayerEls)Object.entries(this.bgLayerEls).forEach(([Z,K])=>{if(K)K.classList.toggle("active",Z===J)});if(this.cosmicAura.visible=J==="galaxy",this.ambientSparkles)this.ambientSparkles.visible=this.quality!=="eco"||Q;if(J==="galaxy")this.scene.environmentIntensity=0.35,this.ambientSparklesMat.opacity=0.85,this.ambientSparklesMat.size=0.55,this.hemiLight.color.setHex(8490232),this.hemiLight.groundColor.setHex(1973067),this.hemiLight.intensity=0.75,this.sunLight.color.setHex(12891645),this.sunLight.intensity=0.88,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.9),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if(J==="night")this.scene.environmentIntensity=0.28,this.ambientSparklesMat.opacity=0.68,this.ambientSparklesMat.size=0.44,this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.6,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.64,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.7),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if($)this.scene.environmentIntensity=0.54,this.ambientSparklesMat.opacity=0.38,this.ambientSparklesMat.size=0.4,this.hemiLight.color.setHex(16765597),this.hemiLight.groundColor.setHex(7027246),this.hemiLight.intensity=0.88,this.sunLight.color.setHex(16755026),this.sunLight.intensity=1.92,this.sunLight.position.set(-14,13,-14),this.nightLights.forEach((Z)=>Z.intensity=1),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=(Z.day+Z.night)*0.48);else this.scene.environmentIntensity=0.6,this.ambientSparklesMat.opacity=0.22,this.ambientSparklesMat.size=0.34,this.hemiLight.color.setHex(16120575),this.hemiLight.groundColor.setHex(9138515),this.hemiLight.intensity=0.85,this.sunLight.color.setHex(16773590),this.sunLight.intensity=2.05,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=0),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.day)}setTimeOfDay(J){this.setTheme(J?"night":"day")}syncProperties(J,Q){Q8.forEach(($)=>{let Z=J[$.id];if(!Z)return;let K=this.tileOwnerBars[$.id];if(K)if(Z.owner!==null)K.visible=!0,K.material.color.setHex(Q[Z.owner].hex);else K.visible=!1;let W=this.tileMortgageOverlays[$.id];if(W)W.visible=!!Z.mortgaged;let X=this.houseGroups[$.id];if(X&&$.type==="property"){let Y=X.userData.count||0;if(Y!==Z.houses){X.clear(),X.userData.count=Z.houses;let U=this.getTileTransform($.id),q=-U.d*0.37;if(Z.houses===5){let N=this.createHotelMesh();N.position.set(0,0,q),X.add(N),this.triggerDropAnim(N,0),this.bounceTile($.id,0),this.spawnShockwave(new I(U.x,f0,U.z),16436245,3),this.spawnBurst(new I(U.x,f0+0.55,U.z),14427686,20),this.spawnBurst(new I(U.x,f0+0.45,U.z),16436245,16)}else for(let N=0;N<Z.houses;N++){let G=this.createHouseMesh();if(G.position.set(-0.34+N*0.225,0,q),X.add(G),N>=Y)this.triggerDropAnim(G,0),this.spawnBurst(new I(U.x,f0+0.35,U.z),2278750,10)}}}})}createHouseMesh(){let J=new t0,Q=new $0(new K6(0.18,0.17,0.18,2,0.015),new Y0({color:16710127,roughness:0.68}));Q.position.y=0.085,Q.castShadow=!0,J.add(Q);let $=new $0(new D6(0.16,0.12,4),new Y0({color:1409085,roughness:0.48}));return $.rotation.y=Math.PI/4,$.position.y=0.23,$.castShadow=!0,J.add($),J.add(new $0(new R8(0.04,0.08,0.04),new Y0({color:12143148})).translateX(0.05).translateY(0.26).translateZ(-0.03)),J.add(new $0(new R8(0.05,0.08,0.02),new Y0({color:7877903})).translateX(-0.035).translateY(0.045).translateZ(0.09)),J.add(new $0(new R8(0.05,0.05,0.02),new Y0({color:16707722,emissive:16096779,emissiveIntensity:0.9})).translateX(0.045).translateY(0.1).translateZ(0.09)),J}createHotelMesh(){let J=new t0,Q=new $0(new K6(0.46,0.44,0.26,2,0.02),new Y0({color:12131356,roughness:0.38}));Q.position.y=0.22,Q.castShadow=!0,J.add(Q);let $=new Y0({color:16436245,metalness:0.88,roughness:0.18}),Z=new Y0({color:16707722,emissive:16096779,emissiveIntensity:1});J.add(new $0(new K6(0.5,0.06,0.3,2,0.015),$).translateY(0.46)),J.add(new $0(new K6(0.18,0.05,0.1,2,0.01),$).translateY(0.12).translateZ(0.15));for(let K=0;K<2;K++)for(let W=-1;W<=1;W++)J.add(new $0(new R8(0.08,0.07,0.02),Z).translateX(W*0.13).translateY(0.24+K*0.12).translateZ(0.135));return J}triggerDropAnim(J,Q){J.position.y=Q+1.8,this.dropAnims.push({obj:J,startY:Q+1.8,endY:Q,elapsed:0,duration:0.42})}spawnBurst(J,Q=16436245,$=20){let Z=this.quality==="eco"?Math.max(5,Math.ceil($*0.45)):Math.ceil($*0.75),K=this.sharedFxGeos.particle;for(let W=0;W<Z;W++){let X=new Z6({color:Q}),Y=new $0(K,X);Y.position.copy(J),this.scene.add(Y);let U=Math.random()*Math.PI*2,q=1.4+Math.random()*2.8;this.particles.push({mesh:Y,vel:new I(Math.cos(U)*q,2.5+Math.random()*3.5,Math.sin(U)*q),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let J=[16436245,15680580,2278750,3718648,12616956];for(let Q=0;Q<6;Q++)setTimeout(()=>{this.spawnBurst(new I((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),J[Q%J.length],20)},Q*240)}initInteraction(){let J=new O$,Q=new r,$=0,Z=0;this.renderer.domElement.addEventListener("pointerdown",(K)=>{$=K.clientX,Z=K.clientY}),this.renderer.domElement.addEventListener("pointerup",(K)=>{if(Math.hypot(K.clientX-$,K.clientY-Z)>7)return;let W=this.renderer.domElement.getBoundingClientRect();Q.x=(K.clientX-W.left)/W.width*2-1,Q.y=-((K.clientY-W.top)/W.height)*2+1,J.setFromCamera(Q,this.camera);let X=J.intersectObjects(this.tileMeshes,!1);if(X.length>0&&this.onTileClick)this.onTileClick(X[0].object.userData.tileId)})}isBusyAnimating(){return!!(this.userInteracting||this.diceAnim||this.cardAnim||this.jailAnim||this.clubPartyAnim||this.hopAnims.length>0||this.dropAnims.length>0||this.particles.length>0||this.flyingBills.length>0||this.flyingCoins.length>0||this.shockwaves.length>0||this.tileBounces.length>0||this.tileFlips.length>0||this.bankruptAnims.length>0||this.camera.position.distanceToSquared(this.camGoalPos)>0.04)}animate(J=0){if(requestAnimationFrame((U)=>this.animate(U)),this.isTabHidden)return;let Q=this.isBusyAnimating(),$=0;if(this.quality==="eco")$=Q?32:42;else if(this.quality==="normal")$=Q?0:35;if($>0&&this.lastRenderTime>0&&J-this.lastRenderTime<$)return;this.lastRenderTime=J;let Z=Math.min(this.clock.getDelta(),0.065),K=this.clock.elapsedTime;for(let U of this.animatedCallbacks)U(K,this.isNight);let W=this.bgLayerEls&&this.bgLayerEls[this.theme];if(W){let U=this.controls.getAzimuthalAngle(),q=this.controls.getPolarAngle();if(this.lastBgAz===null||Math.abs(U-this.lastBgAz)>0.0008||Math.abs(q-this.lastBgPol)>0.0008){this.lastBgAz=U,this.lastBgPol=q;let N=Math.sin(U)*2.6,G=(q-0.72)*3.8;W.style.transform=`translate3d(${N.toFixed(2)}%, ${G.toFixed(2)}%, 0)`}}if(this.ambientSparkles.visible)this.ambientSparkles.rotation.y=K*0.016;let X=this.theme==="galaxy"||this.theme==="night";if(this.shootingStars.forEach((U)=>{if(!X){U.mat.opacity=0;return}if(U.timer-=Z,U.timer<=0){let q=(Math.random()-0.5)*1.8;U.start.set(Math.sin(q)*26,6+Math.random()*14,-22-Math.random()*16),U.dir.set(14+Math.random()*8,-4-Math.random()*4,(Math.random()-0.5)*4),U.mesh.position.copy(U.start),U.mesh.lookAt(U.start.clone().add(U.dir)),U.mesh.rotateY(Math.PI/2),U.timer=4.5+Math.random()*5.5,U.age=0}if(U.age!==void 0&&U.age<U.duration){U.age+=Z;let q=U.age/U.duration;U.mesh.position.copy(U.start).addScaledVector(U.dir,q),U.mat.opacity=Math.sin(q*Math.PI)*0.92}else U.mat.opacity=0}),Object.values(this.tokenMeshes).forEach((U)=>{if(U.children.forEach((N)=>{if(N.userData.spin)N.rotation.y=K*2.2}),!U.visible||this.isPlayerHopping(U.userData.playerId))return;let q=U.userData.basePos;if(U.userData.inJail&&q){let N=K*3.4+(U.userData.playerId||0)*1.7;U.position.x=q.x+Math.sin(N)*0.06,U.position.z=q.z+Math.cos(N*0.7)*0.04,U.position.y=f0+Math.max(0,Math.sin(N*2.2))*0.075,U.rotation.z=Math.sin(N*2.2)*0.14,U.rotation.y=Math.sin(N*0.8)*0.55}else if(U.userData.playerId===this.activePlayerId&&q)U.position.y=f0+(Math.sin(K*3.8)*0.5+0.5)*0.07,U.rotation.z=Math.sin(K*2.1)*0.045;else if(q)U.position.y=f0,U.rotation.z*=0.85}),this.activeHalo.visible){let U=1+Math.sin(K*5)*0.12;if(this.activeHalo.scale.set(U,U,1),this.activePlayerId!==null&&this.tokenMeshes[this.activePlayerId]){let q=this.tokenMeshes[this.activePlayerId].position;this.activeHalo.position.set(q.x,f0+0.028,q.z)}}if(this.jailAnim&&this.jailCage){let U=this.jailAnim;U.elapsed+=Z;let q=Math.min(1,U.elapsed/U.duration);if(U.mode==="slam"){let N=q<0.72?Math.pow(q/0.72,2.2):1-Math.sin((q-0.72)/0.28*Math.PI)*0.08;if(this.jailCage.position.set(this.jailBasePos.x,T6.lerp(f0+4.4,f0,N),this.jailBasePos.z),q>=0.72&&!U.impacted)U.impacted=!0,this.spawnShockwave(this.jailBasePos,16347926,2.8),this.spawnBurst(new I(this.jailBasePos.x,f0+0.2,this.jailBasePos.z),16347926,14);if(q>=1)this.jailCage.position.copy(this.jailBasePos),this.jailAnim=null}else if(U.mode==="shake"){let N=1-q;if(this.jailCage.position.x=this.jailBasePos.x+Math.sin(q*Math.PI*12)*0.09*N,this.jailCage.rotation.z=Math.sin(q*Math.PI*12)*0.08*N,q>=1)this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}else if(U.mode==="lift"){let N=q*q;if(this.jailCage.position.y=f0+N*5.2,this.jailCage.rotation.y=N*1.4,q>=1)this.jailCage.visible=!1,this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}}if(this.jailSirenTimer>0&&this.jailSirenGroup){this.jailSirenTimer=Math.max(0,this.jailSirenTimer-Z),this.jailSirenGroup.rotation.y=K*9;let U=Math.sin(K*22)>0;if(this.jailDomeMatR)this.jailDomeMatR.emissiveIntensity=U?4.2:0.4;if(this.jailDomeMatB)this.jailDomeMatB.emissiveIntensity=U?0.4:4.2;if(this.jailSirenTimer<=0)this.jailSirenGroup.visible=!1}if(this.clubPartyAnim&&this.clubSpotlightGroup){this.clubPartyAnim.elapsed+=Z;let U=Math.min(1,this.clubPartyAnim.elapsed/this.clubPartyAnim.duration),q=U<0.15?U/0.15:U>0.8?(1-U)/0.2:1;if(this.clubBeamMat1.opacity=q*0.34,this.clubBeamMat2.opacity=q*0.34,this.clubBeam1.rotation.z=Math.sin(K*5.2)*0.42,this.clubBeam1.rotation.x=Math.cos(K*3.8)*0.28,this.clubBeam2.rotation.z=-Math.sin(K*5.2+0.8)*0.42,this.clubBeam2.rotation.x=-Math.cos(K*3.8+0.8)*0.28,U>=1)this.clubSpotlightGroup.visible=!1,this.clubPartyAnim=null}if(this.cardAnim){let U=this.cardAnim;U.elapsed+=Z;let q=Math.min(1,U.elapsed/U.duration),N=1-Math.pow(1-q,3);U.mesh.position.set(T6.lerp(U.start.x,0,N),f0+0.3+Math.sin(q*Math.PI*0.82)*3.8,T6.lerp(U.start.z,1.4,N)),U.mesh.rotation.y=N*Math.PI*3,U.mesh.rotation.x=N*Math.PI*0.45;let G=1+N*0.9;if(U.mesh.scale.set(G,G,G),q>=1){this.scene.remove(U.mesh),U.mesh.geometry.dispose(),U.mesh.material.dispose();let H=U.onDone;if(this.cardAnim=null,H)H()}}for(let U=this.shockwaves.length-1;U>=0;U--){let q=this.shockwaves[U];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration),H=0.7+(1-Math.pow(1-N,2.5))*q.maxScale;if(q.mesh.scale.set(H,H,1),q.mesh.material.opacity=(1-N)*0.85,N>=1)this.scene.remove(q.mesh),q.mesh.material.dispose(),this.shockwaves.splice(U,1)}for(let U=this.tileBounces.length-1;U>=0;U--){let q=this.tileBounces[U];if(q.elapsed+=Z,q.elapsed<0)continue;let N=Math.min(1,q.elapsed/q.duration);if(q.mesh.position.y=q.baseY+Math.sin(N*Math.PI)*0.24,N>=1)q.mesh.position.y=q.baseY,this.tileBounces.splice(U,1)}for(let U=this.tileFlips.length-1;U>=0;U--){let q=this.tileFlips[U];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration);if(q.mesh.position.y=q.baseY+Math.sin(N*Math.PI)*0.42,q.mesh.rotation.x=q.baseRotX+Math.sin(N*Math.PI)*0.55,N>=1)q.mesh.position.y=q.baseY,q.mesh.rotation.x=q.baseRotX,this.tileFlips.splice(U,1)}for(let U=this.bankruptAnims.length-1;U>=0;U--){let q=this.bankruptAnims[U];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration);q.mesh.position.y=q.startY+Math.sin(N*Math.PI*0.6)*0.9-N*0.25,q.mesh.rotation.y+=Z*16;let G=Math.max(0.01,1-N*N);if(q.mesh.scale.set(G,G,G),N>=1)q.mesh.visible=!1,q.mesh.scale.set(1,1,1),this.bankruptAnims.splice(U,1)}for(let U=this.flyingBills.length-1;U>=0;U--){let q=this.flyingBills[U];if(q.elapsed+=Z,q.elapsed<0)continue;q.mesh.visible=!0;let N=Math.min(1,q.elapsed/q.duration),G=N<0.5?2*N*N:1-Math.pow(-2*N+2,2)/2;if(q.mesh.position.lerpVectors(q.start,q.end,G),q.mesh.position.y+=Math.sin(N*Math.PI)*q.peak,q.mesh.rotation.x+=q.spinX*Z,q.mesh.rotation.y+=q.spinY*Z,q.mesh.rotation.z+=q.spinZ*Z,N>=1)this.scene.remove(q.mesh),q.mesh.material.dispose(),this.flyingBills.splice(U,1)}for(let U=this.flyingCoins.length-1;U>=0;U--){let q=this.flyingCoins[U];if(q.life+=Z,q.vel.y-=10.5*Z,q.mesh.position.addScaledVector(q.vel,Z),q.mesh.rotation.x+=12*Z,q.mesh.rotation.z+=7*Z,q.mesh.position.y<f0+0.04)q.mesh.position.y=f0+0.04,q.vel.y*=-0.45,q.vel.x*=0.72,q.vel.z*=0.72;if(q.life>=q.maxLife)this.scene.remove(q.mesh),q.mesh.material.dispose(),this.flyingCoins.splice(U,1)}if(this.diceAnim){let U=this.diceAnim;U.elapsed+=Z;let q=Math.min(1,U.elapsed/U.duration),N=1-Math.pow(1-q,2.6),G=q<0.52?Math.sin(q/0.52*Math.PI)*2.15:q<0.8?Math.sin((q-0.52)/0.28*Math.PI)*0.68:Math.sin((q-0.8)/0.2*Math.PI)*0.16;if([0,1].forEach((H)=>{let F=this.diceMeshes[H];F.position.lerpVectors(U.starts[H],U.targets[H].pos,N),F.position.y=U.targets[H].pos.y+G;let E=this.getEulerForDieFace(U.targets[H].num,U.targets[H].yaw);if(q<0.74){let L=(1-q)*9.5;F.rotation.set(U.startRots[H].x+L,U.startRots[H].y+L*1.2,U.startRots[H].z+L*0.75,"YXZ")}else{let L=(q-0.74)/0.26;F.rotation.x=T6.lerp(F.rotation.x,E.x,L),F.rotation.y=T6.lerp(F.rotation.y,E.y,L),F.rotation.z=T6.lerp(F.rotation.z,E.z,L)}}),q>=1){[0,1].forEach((F)=>{this.diceMeshes[F].position.copy(U.targets[F].pos),this.diceMeshes[F].rotation.copy(this.getEulerForDieFace(U.targets[F].num,U.targets[F].yaw))});let H=U.onComplete;if(this.diceAnim=null,H)H()}}for(let U=this.hopAnims.length-1;U>=0;U--){let q=this.hopAnims[U];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration),G=N<0.5?2*N*N:1-Math.pow(-2*N+2,2)/2;if(q.mesh.position.lerpVectors(q.start,q.end,G),q.mesh.position.y=f0+Math.sin(N*Math.PI)*q.peak,q.dirYaw!==void 0)q.mesh.rotation.y=q.dirYaw;q.mesh.rotation.x=Math.sin(N*Math.PI)*0.16;let H=1+Math.sin(N*Math.PI)*0.11;if(q.mesh.scale.set(1/Math.sqrt(H),H,1/Math.sqrt(H)),N>=1){if(q.mesh.position.copy(q.end),q.mesh.rotation.x=0,q.mesh.scale.set(1,1,1),this.spawnShockwave(q.end,16777215,1.05),this.hopAnims.splice(U,1),q.onDone)q.onDone()}}for(let U=this.dropAnims.length-1;U>=0;U--){let q=this.dropAnims[U];q.elapsed+=Z;let N=Math.min(1,q.elapsed/q.duration),G=1-Math.abs(Math.cos(N*Math.PI*1.5))*(1-N);if(q.obj.position.y=T6.lerp(q.startY,q.endY,G),N>=1)q.obj.position.y=q.endY,this.dropAnims.splice(U,1)}for(let U=this.particles.length-1;U>=0;U--){let q=this.particles[U];if(q.life+=Z,q.vel.y-=9.5*Z,q.mesh.position.addScaledVector(q.vel,Z),q.mesh.rotation.x+=5*Z,q.mesh.rotation.y+=4*Z,q.mesh.position.y<f0)q.mesh.position.y=f0,q.vel.y*=-0.35;if(q.life>=q.maxLife)this.scene.remove(q.mesh),q.mesh.material.dispose(),this.particles.splice(U,1)}let Y=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&(Y>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var F8={dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/></svg>',deeds:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="4" y="5" width="12" height="16" rx="2"/><path d="M8 5V3.5A1.5 1.5 0 0 1 9.5 2h9A1.5 1.5 0 0 1 20 3.5v13a1.5 1.5 0 0 1-1.5 1.5H16"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="14" x2="13" y2="14"/></svg>',trade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M7 10H20l-3.5-3.5"/><path d="M17 14H4l3.5 3.5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polyline points="20 6 9 17 4 12"/></svg>',arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',board:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',soundOn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',soundOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',house:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M12 3L2 11h3v9h14v-9h3L12 3z"/></svg>',hotel:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M3 21V7l9-4 9 4v14H3zm5-9v2h2v-2H8zm6 0v2h2v-2h-2zm-6 4v2h2v-2H8zm6 0v2h2v-2h-2z"/></svg>',jail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="1.5"/><line x1="8" y1="4" x2="8" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="16" y1="4" x2="16" y2="20"/></svg>',bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="12 2 2 7 22 7 12 2"/><line x1="5" y1="11" x2="5" y2="18"/><line x1="10" y1="11" x2="10" y2="18"/><line x1="14" y1="11" x2="14" y2="18"/><line x1="19" y1="11" x2="19" y2="18"/><line x1="2" y1="21" x2="22" y2="21"/></svg>',station:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="8"/><path d="M12 4a12 12 0 0 0 0 16"/><path d="M12 4a12 12 0 0 1 0 16"/><line x1="4" y1="12" x2="20" y2="12"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z"/></svg>',park:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M12 22v-7"/><path d="M12 3L6 11h4l-3 5h10l-3-5h4L12 3z"/></svg>',star:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',question:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="18.5" r="0.8" fill="currentColor"/></svg>',chest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12h18"/><path d="M7 8V6a5 5 0 0 1 10 0v2"/><rect x="10.5" y="10.5" width="3" height="3.5" rx="0.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>',ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z"/><line x1="9" y1="5" x2="9" y2="19" stroke-dasharray="2 2"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/></svg>',backdrop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="M21 15l-5-4.5L7 20"/></svg>',chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mp-ico-sm"><polyline points="6 9 12 15 18 9"/></svg>',warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M10.3 3.6L1.8 18.4A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.6L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13.5"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>',monopolyM:'<svg viewBox="0 0 26 20" fill="none" class="mp-m-ico"><path d="M4.5 17.5V3.5L13 13.5L21.5 3.5V17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="2" y1="9.2" x2="24" y2="9.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="2" y1="13" x2="24" y2="13" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',dualDice:'<svg viewBox="0 0 46 24" fill="none" class="mp-dual-dice"><g transform="translate(2,2)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="5.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/><circle cx="5.5" cy="14.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="14.5" r="1.4" fill="#334155"/></g><g transform="translate(23,1) rotate(10 10 10)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="6" cy="7" r="1.4" fill="#334155"/><circle cx="13" cy="14" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/></g></svg>',miniJailCard:'<svg viewBox="0 0 18 12" fill="none" class="mp-jail-slot-svg"><rect x="1" y="1" width="16" height="10" rx="1.8" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.16"/><line x1="4.5" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><polyline points="9 3.6 11.6 6 9 8.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'},tU={olive:'<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="13.2" rx="6.2" ry="7.6" transform="rotate(-18 12 13.2)"/><circle cx="14.2" cy="7.3" r="2.2" fill="#dc2626"/><path d="M12 4.5c2-2 5-2 6.5-.5-1.5 1.8-4 2.2-6.5.5z" fill="#bbf7d0"/></svg>',disco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.22"/><line x1="4.5" y1="12" x2="19.5" y2="12"/><line x1="5.8" y1="8.2" x2="18.2" y2="8.2"/><line x1="5.8" y1="15.8" x2="18.2" y2="15.8"/><ellipse cx="12" cy="12" rx="3.8" ry="8"/></svg>',car:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 14.5l1.6-4.4A2.2 2.2 0 0 1 7.7 8.7h8.6a2.2 2.2 0 0 1 2.1 1.4l1.6 4.4V18a1 1 0 0 1-1 1h-1.6a1.5 1.5 0 0 1-3 0H9.6a1.5 1.5 0 0 1-3 0H5a1 1 0 0 1-1-1v-3.5zm3.4-3.7l-.9 2.7h11l-.9-2.7H7.4z"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18l1.2-10-5.4 4.2L12 5l-4.8 7.2L1.8 8 3 18zm1 2.5h16v-1.5H4v1.5z"/></svg>',guitar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.8 3.2l2 2-1.8 1.8-1-1-3.9 3.9c.9 1.6.7 3.7-.7 5.1-1.3 1.3-3.1 1.6-4.6 1l-1.5 1.5c.8 1.6.5 3.6-.9 5-1.7 1.7-4.5 1.7-6.2 0s-1.7-4.5 0-6.2c1.4-1.4 3.4-1.7 5-.9l1.5-1.5c-.6-1.5-.3-3.3 1-4.6 1.4-1.4 3.5-1.6 5.1-.7l3.9-3.9-1-1 1.8-1.8z"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 5a3 3 0 0 1 6 0v1h1.5A3.5 3.5 0 0 1 20 9.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9.5A3.5 3.5 0 0 1 7.5 6H9V5zm2 1h2V5a1 1 0 1 0-2 0v1zm-3.5 7v4h9v-4h-9z"/></svg>'};function E9(J){return tU[J]||tU.olive}function OW(J){return`<svg viewBox="0 0 24 24" class="mp-die-svg"><rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>${({1:[[12,12]],2:[[7,7],[17,17]],3:[[7,7],[12,12],[17,17]],4:[[7,7],[17,7],[7,17],[17,17]],5:[[7,7],[17,7],[12,12],[7,17],[17,17]],6:[[7,6.5],[17,6.5],[7,12],[17,12],[7,17.5],[17,17.5]]}[J]||[[12,12]]).map(([Z,K])=>`<circle cx="${Z}" cy="${K}" r="2.1" fill="${J===1?"#dc2626":"#17202e"}"/>`).join("")}</svg>`}var M7=!0,x6=!1,UJ=null,y$=null,v$=0;function X1(J=!1){if(!M7&&!J)return null;if(!UJ){let Q=window.AudioContext||window.webkitAudioContext;if(Q)UJ=new Q}if(UJ&&UJ.state==="suspended")UJ.resume();return UJ}function C8(J,Q=0.08,$="sine",Z=0.07,K=0){let W=X1();if(!W)return;try{let X=W.currentTime+K,Y=W.createOscillator(),U=W.createGain();Y.type=$,Y.frequency.setValueAtTime(J,X),U.gain.setValueAtTime(Z,X),U.gain.exponentialRampToValueAtTime(0.0008,X+Q),Y.connect(U),U.connect(W.destination),Y.start(X),Y.stop(X+Q)}catch(X){}}var eU=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[293.66,349.23,440,523.25],[196,246.94,293.66,349.23]],J1=[523.25,659.25,587.33,493.88,440,523.25,587.33,659.25];function IW(){if(m$(),!x6)return;let J=()=>{if(!x6)return;if(M7){if(X1(!0)){let $=eU[Math.floor(v$/4)%eU.length];if(v$%4===0)$.forEach((K,W)=>C8(K*0.5,1.65,"sine",0.015,W*0.03));let Z=J1[v$%J1.length];C8(Z,0.34,"triangle",0.018,0.04)}}v$++};J(),y$=setInterval(J,680)}function m$(){if(y$)clearInterval(y$),y$=null}function IE(){[0.14,0.42,0.8,1.12,1.34].forEach((J,Q)=>{C8(210+Q*42+Math.random()*50,0.06,"triangle",0.085-Q*0.01,J)})}function _E(){C8(520,0.045,"triangle",0.055)}function T9(){C8(660,0.09,"sine",0.08,0),C8(990,0.14,"sine",0.08,0.08)}function U1(){C8(280,0.1,"sawtooth",0.05,0),C8(210,0.15,"sawtooth",0.05,0.09)}function wE(){C8(95,0.18,"sine",0.14,0),C8(110,0.16,"sine",0.12,0.18),C8(440,0.12,"triangle",0.06,0.18)}function AE(){for(let J=0;J<6;J++)C8(J%2===0?1180:1040,0.07,"square",0.045,J*0.07)}function TE(){AE(),C8(95,0.28,"sawtooth",0.14,0.36),C8(145,0.22,"square",0.08,0.38),C8(68,0.34,"triangle",0.16,0.4)}function SE(){[0,0.08,0.17,0.26,0.36].forEach((J,Q)=>{C8(320+Q%2*90,0.055,"square",0.05,J)})}function S9(){[523,659,784,1046].forEach((J,Q)=>C8(J,0.14,"triangle",0.085,Q*0.08))}function Y1(){[523,659,784,1046,1318].forEach((J,Q)=>C8(J,0.18,"triangle",0.09,Q*0.075))}function q1(){C8(420,0.07,"sine",0.05,0),C8(680,0.11,"triangle",0.06,0.06)}function N1(){C8(340,0.07,"triangle",0.09,0),C8(510,0.12,"triangle",0.09,0.09)}function H1(){C8(150,0.11,"triangle",0.12,0),C8(110,0.14,"sine",0.1,0.05)}function jE(){C8(210,0.09,"sawtooth",0.07,0),C8(140,0.14,"sawtooth",0.07,0.07)}function G1(){C8(240,0.07,"triangle",0.12,0),C8(220,0.08,"triangle",0.12,0.14)}function vE(){[330,311,293,246].forEach((J,Q)=>C8(J,0.24,"sawtooth",0.07,Q*0.18))}var qJ={},R7={},n9={};function W6(J,Q,$="",Z=null,K=!1){let W=document.getElementById("mp-fx-layer");if(!W)return;let X=W.querySelector(".mp-splash-banner");if(X)X.remove();let Y=document.createElement("div");if(Y.className=`mp-splash-banner ${K?"jail":""}`,Z)Y.style.setProperty("--splash-col",Z);Y.innerHTML=`
    <div class="mp-splash-inner">
      ${K?'<div class="mp-splash-bars"></div>':""}
      <div class="mp-splash-kicker">${K0(J)}</div>
      <div class="mp-splash-title">${K0(Q)}</div>
      ${$?`<div class="mp-splash-sub">${K0($)}</div>`:""}
    </div>
  `,W.appendChild(Y),setTimeout(()=>Y.remove(),K?2550:2250)}function f8(J,Q,$="info"){let Z=document.getElementById("mp-fx-layer");if(!Z||!Z0)return;let K=Z0.projectToScreen(Z0.getTileWorldPos(J)),W=document.createElement("div");W.className=`mp-float-pop ${$}`,W.textContent=Q,W.style.left=`${Math.max(80,Math.min(window.innerWidth-80,K.x))}px`,W.style.top=`${Math.max(90,Math.min(window.innerHeight-160,K.y))}px`,Z.appendChild(W),setTimeout(()=>W.remove(),1600)}function fE(J,Q){if(!Q)return;let $=document.querySelector(`.mp-plus-card[data-pid="${J}"]`);if(!$)return;let Z=document.createElement("div");Z.className=`mp-card-delta ${Q>0?"gain":"loss"}`,Z.textContent=`${Q>0?"+":"-"}ℳ ${Math.abs(Math.round(Q))}`,$.appendChild(Z),setTimeout(()=>Z.remove(),1400)}function u$(J,Q){if(Q.type!=="property")return;if(UQ(J.id,Q.group)){let $=V6[Q.group],Z=P6(Q.group).map((K)=>K.id);Y1(),Z0.celebrateMonopoly(Z,$.hex),W6("¡Monopolio completo!",$.name,`${J.name} ya puede construir casas 3D`,$.bg)}}var _W="monopoly_dh_save_v1",Z0=null,T=null,f$=!1,RW=!1,R0=null,o0=null,a6=null,h$="auto",F1="day",wW=["brown","skyblue","pink","orange","red","yellow","green","darkblue","station","utility"],L6={count:3,startMoney:1500,players:[{name:"Tú",isBot:!1,tokenIdx:0,colorIdx:0},{name:"Carmen",isBot:!0,tokenIdx:1,colorIdx:1},{name:"Manolo",isBot:!0,tokenIdx:2,colorIdx:2},{name:"Lucía",isBot:!0,tokenIdx:3,colorIdx:3}]};function b$(J){for(let Q=J.length-1;Q>0;Q--){let $=Math.floor(Math.random()*(Q+1));[J[Q],J[$]]=[J[$],J[Q]]}return J}function K0(J){return String(J).replace(/[&<>"']/g,(Q)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q])}function l0(J){return`ℳ ${Math.round(J).toLocaleString("es-ES")}`}function XQ(J){return J&&J.isBot&&T&&T.options&&T.options.fastBots?2:1}function g6(J){return T&&T.options&&T.options.fastBots?Math.max(160,Math.round(J*0.48)):J}function yE(J,Q,$){let Z={};return Q8.forEach((W)=>{if(W.type==="property"||W.type==="station"||W.type==="utility")Z[W.id]={owner:null,houses:0,mortgaged:!1}}),{players:J.map((W,X)=>{let Y=c9[W.tokenIdx]||c9[X%c9.length],U=w9[W.colorIdx!==void 0?W.colorIdx:X%w9.length]||w9[0];return{id:X,name:W.name.trim()||`Jugador ${X+1}`,isBot:W.isBot,tokenIdx:W.tokenIdx,tokenId:Y.id,tokenLabel:Y.label,colorIdx:W.colorIdx!==void 0?W.colorIdx:X%w9.length,color:U.color,hex:U.hex,money:Q,pos:0,inJail:!1,jailTurns:0,jailCards:0,bankrupt:!1}}),props:Z,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:!!$.freeParkingPot,options:{freeParkingPot:!!$.freeParkingPot,auctions:!!$.auctions,botTrades:!!$.botTrades,autosave:!!$.autosave,fastBots:!!$.fastBots,music:!!$.music},lastBotTradeTurn:{},pot:0,chanceDeck:b$([...HW]),chestDeck:b$([...GW]),pendingDebt:null,log:[]}}function w8(){return T.players[T.turnIndex]}function B6(J){return Object.keys(T.props).map(Number).filter((Q)=>T.props[Q].owner===J).sort((Q,$)=>Q-$)}function P6(J){return Q8.filter((Q)=>Q.group===J)}function UQ(J,Q){let $=P6(Q);return $.length>0&&$.every((Z)=>T.props[Z.id].owner===J)}function AW(J){return P6(J).some((Q)=>T.props[Q.id].mortgaged)}function YQ(J){return Q8.filter((Q)=>Q.type==="station"&&T.props[Q.id].owner===J&&!T.props[Q.id].mortgaged).length}function TW(J){return Q8.filter((Q)=>Q.type==="utility"&&T.props[Q.id].owner===J&&!T.props[Q.id].mortgaged).length}function E1(J,Q){let $=T.props[J.id];if(!$||$.owner===null||$.mortgaged)return 0;if(J.type==="station")return fU[YQ($.owner)]||50;if(J.type==="utility")return Q*(TW($.owner)>=2?10:4);if(J.type==="property"){if($.houses>0)return J.rents[$.houses];let Z=J.rents[0];return UQ($.owner,J.group)&&!AW(J.group)?Z*2:Z}return 0}function d$(J,Q){let $=Q8[Q];if($.type!=="property")return!1;let Z=T.props[Q];if(Z.owner!==J||Z.mortgaged||Z.houses>=5)return!1;if(!UQ(J,$.group)||AW($.group))return!1;if(T.players[J].money<$.houseCost)return!1;let K=Math.min(...P6($.group).map((W)=>T.props[W.id].houses));return Z.houses===K}function l$(J,Q){let $=Q8[Q];if($.type!=="property")return!1;let Z=T.props[Q];if(Z.owner!==J||Z.houses<=0)return!1;let K=Math.max(...P6($.group).map((W)=>T.props[W.id].houses));return Z.houses===K}function c$(J,Q){let $=Q8[Q],Z=T.props[Q];if(!Z||Z.owner!==J||Z.mortgaged)return!1;if($.type==="property"&&P6($.group).some((K)=>T.props[K.id].houses>0))return!1;return!0}function U8(J,Q){if(T.log.unshift({tag:J,html:Q}),T.log.length>70)T.log.pop()}function l8(J){document.getElementById("hud-banner").innerHTML=J}function hE(J){return wW.map((Q)=>{let $=V6[Q],Z=Q==="station"?"#111827":Q==="utility"?"#475569":$.bg;return`<div class="mp-plus-col">${P6(Q).map((X)=>{let Y=T.props[X.id],U=Y.owner===J.id,q=["mp-plus-deed",U?"owned":"",U&&Y.mortgaged?"mortgaged":"",U&&Y.houses===5?"has-hotel":U&&Y.houses>0?"has-houses":""].filter(Boolean).join(" "),N=U&&Y.houses>0?` data-build="${Y.houses===5?"H":Y.houses}"`:"";if(U)return`<button type="button" class="${q}"${N} style="--g-color:${Z}" title="${K0(X.name)} (${l0(X.price)})" onclick="event.stopPropagation(); window.app.inspect(${X.id});"></button>`;return`<span class="${q}" title="${K0(X.name)}"></span>`}).join("")}</div>`}).join("")}function bE(J,Q,$){let Z=R7[J]!==void 0?R7[J]:$;if(n9[J])cancelAnimationFrame(n9[J]),delete n9[J];if(Math.round(Z)===Math.round($)){R7[J]=$,Q.textContent=String(Math.round($));return}let K=performance.now(),W=420,X=(Y)=>{let U=Math.min(1,(Y-K)/W),q=1-Math.pow(1-U,3),N=Z+($-Z)*q;if(R7[J]=N,Q.textContent=String(Math.round(N)),U<1)n9[J]=requestAnimationFrame(X);else R7[J]=$,Q.textContent=String(Math.round($)),delete n9[J]};n9[J]=requestAnimationFrame(X)}function SW(){let J=document.getElementById("players-list-desktop");if(!J||!T)return;R7={},Object.values(n9).forEach((Q)=>cancelAnimationFrame(Q)),n9={},J.innerHTML=T.players.map((Q)=>`
    <div class="mp-plus-card" data-pid="${Q.id}" style="--p-color:${Q.color}">
      <div class="mp-plus-turn-bar"></div>
      <div class="mp-plus-name-bar">
        <span class="mp-plus-token">${E9(Q.tokenId)}</span>
        <span class="mp-plus-name">${K0(Q.name)}</span>
        <span class="mp-plus-mini-tag jail hidden" data-role="jail-tag">IES</span>
        <span class="mp-plus-mini-tag hidden" data-role="ko-tag">KO</span>
      </div>
      <div class="mp-plus-cash-bar">
        <span class="mp-plus-money">${F8.monopolyM}<span data-role="cash-num">${Math.round(Q.money)}</span></span>
        <span class="mp-plus-jail-slots" data-role="jail-slots"></span>
      </div>
      <div class="mp-plus-grid" data-role="prop-grid"></div>
    </div>
  `).join(""),T.players.forEach((Q)=>{R7[Q.id]=Q.money;let $=J.querySelector(`.mp-plus-card[data-pid="${Q.id}"]`);if(!$)return;$.addEventListener("click",()=>{if(!T)return;let K=w8(),W=T.players[Q.id],X=!K.isBot&&!W.bankrupt&&W.id!==K.id&&T.phase!=="MOVING"&&T.phase!=="GAME_OVER";if(W.id===K.id&&!K.isBot)I1();else if(X)w1(W.id);else y1(!0)});let Z=$.querySelector(".mp-plus-turn-bar");if(Z)Z.addEventListener("click",(K)=>{if(!T)return;let W=w8();if(W.id===Q.id&&!W.isBot&&T.phase==="PRE_ROLL")K.stopPropagation(),D1()})})}function xE(){let J=document.getElementById("players-list-desktop");if(!J||!T)return;if(J.children.length!==T.players.length)SW();let Q=w8();T.players.forEach(($)=>{let Z=J.querySelector(`.mp-plus-card[data-pid="${$.id}"]`);if(!Z)return;let K=$.id===T.turnIndex&&!$.bankrupt,W=K&&!$.isBot&&T.phase==="PRE_ROLL",X=!Q.isBot&&!$.bankrupt&&$.id!==Q.id&&T.phase!=="MOVING"&&T.phase!=="GAME_OVER";Z.classList.toggle("is-active",K),Z.classList.toggle("is-bankrupt",!!$.bankrupt),Z.style.setProperty("--p-color",$.color),Z.title=$.id===Q.id&&!Q.isBot?"Abrir tus propiedades":X?`Negociar con ${$.name}`:`Ver estado de ${$.name}`;let Y=Z.querySelector(".mp-plus-turn-bar");if(Y){let F=$.inJail?"jail":"dice";if(Y.dataset.mode!==F)Y.dataset.mode=F,Y.innerHTML=$.inJail?`<span class="mp-plus-turn-jail">${F8.jail}<span>IES</span></span>`:F8.dualDice;Y.title=W?"Tirar dados":""}let U=Z.querySelector('[data-role="jail-tag"]');if(U)U.classList.toggle("hidden",!($.inJail&&!K));let q=Z.querySelector('[data-role="ko-tag"]');if(q)q.classList.toggle("hidden",!$.bankrupt);let N=Z.querySelector('[data-role="cash-num"]');if(N)bE($.id,N,$.money);let G=Z.querySelector('[data-role="jail-slots"]');if(G&&G.dataset.cards!==String($.jailCards)){G.dataset.cards=String($.jailCards),G.title=`Justificantes IES Gonzalo Nazareno: ${$.jailCards}`;let F=F8.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${$.jailCards>=1?"owned":""}`),E=F8.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${$.jailCards>=2?"owned":""}`);G.innerHTML=F+E}let H=Z.querySelector('[data-role="prop-grid"]');if(H){let F=hE($);if(H.dataset.hash!==F)H.dataset.hash=F,H.innerHTML=F}})}var gE={brown:"Marrón",skyblue:"Celeste",pink:"Rosa",orange:"Naranja",red:"Rojo",yellow:"Amarillo",green:"Verde",darkblue:"Azul",station:"VIP (3)",utility:"Serv."},pE={COMPRA:"#169847",ALQUILER:"#d97706",DADOS:"#334155",SUERTE:"#ea580c",CAJA:"#1d4ed8",IES:"#dc2626",TRATO:"#7c3aed",SALIDA:"#ca8a04",BOTE:"#15803d",VALME:"#db2777",OBRA:"#0f766e",TASA:"#b91c1c",BANCA:"#0369a1",KO:"#991b1b",INICIO:"#dc1f26"};function CW(J){let Q=T.players[J];if(!Q||Q.bankrupt)return 0;let $=Q.money;return B6(J).forEach((Z)=>{let K=Q8[Z],W=T.props[Z];if($+=W.mortgaged?Math.floor(K.price/2):K.price,K.type==="property"&&W.houses>0)$+=W.houses*K.houseCost}),$}function mE(J,Q){let $=J.id===T.turnIndex&&!J.bankrupt,Z=w8(),K=B6(J.id),W=CW(J.id),X=K.filter((N)=>Q8[N].type==="station").length,Y=!Z.isBot&&!Z.bankrupt&&T.phase!=="MOVING"&&T.phase!=="GAME_OVER",U=wW.map((N)=>{let G=V6[N],H=P6(N),E=H.filter((V)=>T.props[V.id].owner===J.id).length===H.length&&N!=="utility",L=H.map((V)=>{let D=T.props[V.id],M=D.owner===J.id,B=["mp-matrix-slot",M?"owned":"",M&&D.mortgaged?"mortgaged":"",M&&D.houses===5?"has-hotel":M&&D.houses>0?"has-houses":""].filter(Boolean).join(" ");if(M)return`<button type="button" class="${B}" style="background:${G.bg}" title="${K0(V.name)} (${l0(V.price)})" onclick="event.stopPropagation(); window.app.inspect(${V.id});"></button>`;return`<span class="${B}" title="${K0(V.name)}"></span>`}).join("");return`
      <div class="mp-matrix-group ${E?"complete":""}" style="border-top:3px solid ${G.bg};">
        <div class="mp-matrix-slots">${L}</div>
        <div class="mp-matrix-lbl">${gE[N]}</div>
      </div>
    `}).join(""),q="";if(!J.bankrupt)if(J.id===Z.id&&!Z.isBot)q=`
        <button type="button" ${Y?"":"disabled"} onclick="window.app.toggleDrawer(false); window.app.openProps();" class="mp-btn mp-btn-green mp-btn-sm">
          ${F8.deeds} <span>Mis propiedades (${K.length})</span>
        </button>
      `;else if(Y&&J.id!==Z.id)q=`
        <button type="button" onclick="window.app.toggleDrawer(false); window.app.openTrade(${J.id});" class="mp-btn mp-btn-ivory mp-btn-sm">
          ${F8.trade} <span>Negociar con ${K0(J.name)}</span>
        </button>
      `;else q=`
        <div style="font-size:11px;font-weight:700;color:#64748b;text-align:center;width:100%;padding:4px 0;">
          ${J.isBot?"Controlado por la CPU":"Esperando su turno"}
        </div>
      `;else q='<div style="font-size:11px;font-weight:900;color:#dc2626;text-align:center;width:100%;padding:4px 0;text-transform:uppercase;">En bancarrota</div>';return`
    <div class="mp-hero-card ${$?"is-active":""} ${J.bankrupt?"is-bankrupt":""}">
      <div class="mp-hero-banner" style="background:${J.color}">
        <div class="mp-hero-coin">${E9(J.tokenId)}</div>
        <div class="mp-hero-id">
          <div class="mp-hero-name">${K0(J.name)}</div>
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
          <span class="mp-fin-val cash">${l0(J.money)}</span>
        </div>
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Patrimonio</span>
          <span class="mp-fin-val worth">${l0(W)}</span>
        </div>
      </div>

      <div class="mp-hero-status">
        <span class="mp-hero-status-loc">Casilla: <b>${K0(Q8[J.pos].name)}</b></span>
        <span style="white-space:nowrap;">${X>0?`VIP ${X}/3 · `:""}${K.length} prop.</span>
      </div>

      <div class="mp-matrix-wrap">
        <div class="mp-matrix-head">
          <span>Mapa de Escrituras</span>
          <span>Toca para ver</span>
        </div>
        <div class="mp-matrix-grid">${U}</div>
      </div>

      <div class="mp-hero-actions">${q}</div>
    </div>
  `}function G8(){if(!T)return;let J=w8();if(document.documentElement.style.setProperty("--turn-color",J.color),Z0)Z0.syncPlayers(T.players,J.id),Z0.syncProperties(T.props,T.players);let Q=document.getElementById("hud-pot");if(T.freeParkingPot)Q.classList.remove("hidden"),Q.innerHTML=`${F8.park} <span>Alquería · ${l0(T.pot)}</span>`;else Q.classList.add("hidden");document.getElementById("hud-dice").innerHTML=`
    ${OW(T.dice[0])}
    ${OW(T.dice[1])}
    <span style="margin-left:2px;">= ${T.dice[0]+T.dice[1]}</span>
  `,xE(),T.players.forEach((M)=>{let B=qJ[M.id];if(B!==void 0&&B!==M.money)fE(M.id,M.money-B);qJ[M.id]=M.money});let $=[...T.players].sort((M,B)=>CW(B.id)-CW(M.id)),Z={};$.forEach((M,B)=>{Z[M.id]=B+1}),document.getElementById("players-list-mobile").innerHTML=T.players.map((M)=>mE(M,Z[M.id])).join("");let K=document.getElementById("active-player-chip");if(K)K.innerHTML=`
      <div class="mp-token-medallion" style="background:${J.color}">
        ${E9(J.tokenId)}
      </div>
      <span class="mp-active-chip-name">${K0(J.name)}</span>
      <span class="mp-active-chip-cash">${l0(J.money)}</span>
    `;let W=B6(J.id).length,X=document.getElementById("btn-props-count");if(X)X.textContent=String(W);let Y=!J.isBot&&!J.bankrupt&&T.phase!=="GAME_OVER",U=document.getElementById("btn-roll"),q=document.getElementById("btn-roll-label"),N=document.getElementById("btn-end-turn");U.classList.toggle("hidden",!(Y&&T.phase==="PRE_ROLL")),q.textContent=J.inJail?"Tirar dobles":"Tirar dados",N.classList.toggle("hidden",!(Y&&T.phase==="POST_ROLL"));let G=Y&&T.phase!=="MOVING";document.getElementById("btn-props").disabled=!G,document.getElementById("btn-trade").disabled=!G;let H=document.getElementById("jail-bar"),F=Y&&T.phase==="PRE_ROLL"&&J.inJail;if(H.classList.toggle("hidden",!F),F)document.getElementById("jail-status-txt").innerHTML=`${F8.jail} <span>IES Gonzalo Nazareno · Intento ${J.jailTurns+1} de 3</span>`,document.getElementById("btn-jail-pay").disabled=J.money<50,document.getElementById("btn-jail-card").classList.toggle("hidden",J.jailCards<=0);let E=document.getElementById("debt-bar"),L=Y&&T.phase==="DEBT"&&T.pendingDebt;if(E.classList.toggle("hidden",!L),L)document.getElementById("debt-txt").innerHTML=`${F8.warning} <span>Deuda pendiente: ${l0(T.pendingDebt.amount)} (${K0(T.pendingDebt.reason)})</span>`,document.getElementById("btn-pay-debt").disabled=J.money<T.pendingDebt.amount;let V=document.getElementById("ov-log-count");if(V)V.textContent=String(T.log.length);let D=T.log.slice(0,50).map((M)=>{return`
      <div class="mp-chron-item">
        <span class="mp-chron-badge" style="background:${pE[M.tag]||"#334155"}">${K0(M.tag)}</span>
        <span class="mp-chron-text">${M.html}</span>
      </div>
    `}).join("");document.getElementById("event-log-desktop").innerHTML=D,document.getElementById("event-log-mobile").innerHTML=D}function D1(){if(!T||T.phase!=="PRE_ROLL")return;let J=w8();if(J.isBot||J.bankrupt)return;V1()}function V1(){let J=w8();T.phase="MOVING";let Q=1+Math.floor(Math.random()*6),$=1+Math.floor(Math.random()*6),Z=XQ(J);G8(),l8(`<b>${K0(J.name)}</b> lanza los dados...`),IE(),Z0.rollDice3D(Q,$,()=>{T.dice=[Q,$],G8(),l8(`<b>${K0(J.name)}</b> saca <b>${Q} + ${$} = ${Q+$}</b>${Q===$?" (¡Dobles!)":""}`),setTimeout(()=>uE(Q,$),J.isBot?g6(450):450)},Math.floor(J.pos/10),Z)}function uE(J,Q){let $=w8(),Z=J+Q,K=J===Q;if($.inJail)if(K){$.inJail=!1,$.jailTurns=0,T.doublesCount=0;let W=T.players.some((X)=>!X.bankrupt&&X.inJail);S9(),Z0.triggerJailEscape(W),W6("IES Gonzalo Nazareno","¡LIBRE CON DOBLES!",`${$.name} saca ${J}+${Q} y sale de Jefatura`,$.color),f8(10,"¡LIBRE!","gain"),U8("IES",`<b>${K0($.name)}</b> saca dobles (${J}+${Q}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),l8(`¡Dobles (${J}+${Q})! <b>${K0($.name)}</b> sale del Gonzalo Nazareno.`),MW($,Z,!1);return}else if($.jailTurns++,$.jailTurns>=3){$.inJail=!1,$.jailTurns=0;let W=T.players.some((X)=>!X.bankrupt&&X.inJail);S9(),Z0.triggerJailEscape(W),W6("IES Gonzalo Nazareno","FIANZA PAGADA",`${$.name} paga ℳ 50 y sale libre`,$.color),U8("IES",`<b>${K0($.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga ℳ 50 y sale (${J}+${Q}).`),YJ($,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!$.bankrupt)MW($,Z,!1)});return}else{SE(),Z0.triggerJailShake(),f8(10,`¡CASTIGADO! (${$.jailTurns}/3)`,"loss"),U8("IES",`<b>${K0($.name)}</b> saca ${J}+${Q} y continúa en el <b>Gonzalo Nazareno</b> (${$.jailTurns}/3).`),l8(`${J}+${Q}: <b>${K0($.name)}</b> sigue en Jefatura.`),T.phase="POST_ROLL",G8(),g$();return}if(K){if(T.doublesCount++,T.doublesCount>=3){U8("IES",`<b>${K0($.name)}</b> saca 3 dobles seguidos. Directo al <b>IES Gonzalo Nazareno</b>.`),jW($),T.phase="POST_ROLL",G8(),g$();return}W6("¡DOBLES!",`${J} + ${Q} = ${Z}`,`${$.name} tira otra vez al terminar`,$.color),f8($.pos,"¡DOBLES!","info")}else T.doublesCount=0;U8("DADOS",`<b>${K0($.name)}</b> saca <b>${J} + ${Q} = ${Z}</b>${K?" (Dobles)":""}.`),l8(`<b>${K0($.name)}</b> avanza ${Z} casillas...`),MW($,Z,K)}function MW(J,Q,$){let Z=Q,K=XQ(J),W=()=>{if(Z<=0){setTimeout(()=>vW(J,$),J.isBot?g6(260):260);return}if(Z--,J.pos=(J.pos+1)%40,_E(),J.pos===0)J.money+=200,T9(),Z0.spawnCoinFountain(0,16),Z0.spawnMoneyTransfer(new I(0,0.5,0),Z0.getTileWorldPos(0),6,2278750),f8(0,"+ℳ 200","gain"),U8("SALIDA",`<b>${K0(J.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+ℳ 200</b>.`);let X=T.players.filter((Y)=>!Y.bankrupt&&Y.id!==J.id&&Y.pos===J.pos&&!Y.inJail).length;Z0.animateTokenStep(J.id,J.pos,!1,X,()=>{if(G8(),Z>0)setTimeout(W,Math.round(75/K));else W()},!1,K)};W()}function dE(J,Q,$=!0,Z=!1){let K=XQ(J);if($&&Q<J.pos)J.money+=200,T9(),Z0.spawnCoinFountain(0,14),f8(0,"+ℳ 200","gain"),U8("SALIDA",`<b>${K0(J.name)}</b> pasa por la Salida y cobra <b>+ℳ 200</b>.`);J.pos=Q,Z0.animateTokenStep(J.id,Q,!1,0,()=>{G8(),setTimeout(()=>vW(J,Z),J.isBot?g6(260):260)},!0,K)}function jW(J){TE(),J.pos=10,J.inJail=!0,J.jailTurns=0,T.doublesCount=0,W6("IES Gonzalo Nazareno","¡A JEFATURA!",`${J.name} va directo a la cárcel`,"#dc2626",!0),l8(`Suena el timbre: <b>${K0(J.name)}</b> va directo al IES Gonzalo Nazareno.`),Z0.animateTokenStep(J.id,10,!0,0,()=>{Z0.triggerJailSlam(),f8(10,"¡A JEFATURA!","loss"),G8()},!0,XQ(J))}function h8(J){let Q=w8();if(T.phase==="GAME_OVER")return;if(Q.bankrupt){n$();return}if(J&&!Q.inJail){if(T.phase="PRE_ROLL",l8(`¡Dobles! <b>${K0(Q.name)}</b> tira de nuevo.`),G8(),NJ(),Q.isBot)setTimeout(()=>s$(),g6(750))}else T.phase="POST_ROLL",G8(),NJ(),g$()}function vW(J,Q){let $=Q8[J.pos],Z=T.dice[0]+T.dice[1];if(T.phase="ACTION",l8(`<b>${K0(J.name)}</b> cae en <b>${K0($.name)}</b>`),Z0.cameraMode==="auto")Z0.focusCameraOnTile($.id);if(G8(),$.type==="station"){wE(),Z0.triggerClubParty($.id);let W=$.id===5?"#d97706":$.id===15?"#db2777":"#7c3aed";W6("Estación Nocturna VIP",$.name,"Noche de fiesta en Dos Hermanas",W)}if($.type==="go"){h8(Q);return}if($.type==="jail"){f8(10,"De visita","info"),U8("VISITA",`<b>${K0(J.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),h8(Q);return}if($.type==="gojail"){U8("IES",`<b>${K0(J.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),jW(J),h8(!1);return}if($.type==="parking"){if(T.freeParkingPot&&T.pot>0){let W=T.pot;T.pot=0,J.money+=W,Y1(),Z0.spawnCoinFountain(20,22),Z0.spawnMoneyTransfer(new I(0,0.6,0),Z0.getTileWorldPos(20),10,2278750),W6("Parque de la Alquería",`¡BOTE +${l0(W)}!`,`${J.name} recoge el bote acumulado`,"#16a34a"),f8(20,`+ℳ ${W}`,"gain"),U8("BOTE",`<b>${K0(J.name)}</b> recoge el bote del Parque de la Alquería: <b>+${l0(W)}</b>.`),l8(`Bote del Parque de la Alquería: <b>+${l0(W)}</b> para ${K0(J.name)}`)}else U8("PARQUE",`<b>${K0(J.name)}</b> descansa en el Parque de la Alquería.`);h8(Q);return}if($.type==="festivity"){J.money+=$.bonus,T9(),Z0.spawnCoinFountain(35,16),Z0.spawnMoneyTransfer(new I(0,0.5,0),Z0.getTileWorldPos(35),6,16007006),W6("Romería de Valme",`+${l0($.bonus)}`,`¡Fiesta nazarena para ${J.name}!`,"#db2777"),f8(35,`+ℳ ${$.bonus}`,"gain"),U8("VALME",`<b>${K0(J.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${l0($.bonus)}</b>.`),l8(`Romería de Valme: <b>+${l0($.bonus)}</b> para ${K0(J.name)}`),h8(Q);return}if($.type==="tax"){U8("TASA",`<b>${K0(J.name)}</b> paga <b>${l0($.amount)}</b> por ${$.name}.`),YJ(J,$.amount,null,$.name,()=>h8(Q));return}if($.type==="chance"||$.type==="chest"){iE(J,$.type,Q);return}let K=T.props[$.id];if(K.owner===null)if(J.isBot)QD(J,$,Q);else oE(J,$,Q);else if(K.owner===J.id)U8("PROPIA",`<b>${K0(J.name)}</b> pasa por su propiedad (${$.name}).`),h8(Q);else if(K.mortgaged)U8("HIPOT.",`${$.name} está hipotecada. <b>${K0(J.name)}</b> no paga alquiler.`),h8(Q);else{let W=T.players[K.owner],X=E1($,Z),Y=$.type==="station"?` (${YQ(W.id)}/3 estaciones)`:"";U8("ALQUILER",`<b>${K0(J.name)}</b> paga <b>${l0(X)}</b> a <b>${K0(W.name)}</b> por ${$.name}${Y}.`),l8(`Alquiler en ${$.name}: <b>${l0(X)}</b> para ${K0(W.name)}`),YJ(J,X,W.id,`Alquiler de ${$.name}`,()=>h8(Q))}}function Q1(J,Q,$){let Z=Z0.getPlayerWorldPos(J.id),K=$!==null?Z0.getPlayerWorldPos($):T.freeParkingPot?Z0.getTileWorldPos(20):new I(0,0.5,0);if(Z0.spawnMoneyTransfer(Z,K,Math.min(10,Math.max(4,Math.ceil(Q/45))),2278750),f8(J.pos,`-ℳ ${Q}`,"loss"),$!==null)f8(T.players[$].pos,`+ℳ ${Q}`,"gain")}function YJ(J,Q,$,Z,K){if(J.money>=Q){if(J.money-=Q,U1(),Q1(J,Q,$),$!==null)T.players[$].money+=Q;else if(T.freeParkingPot)T.pot+=Q;if(G8(),K)K();return}if(J.isBot){if(ZD(J,Q),J.money>=Q){if(J.money-=Q,Q1(J,Q,$),$!==null)T.players[$].money+=Q;else if(T.freeParkingPot)T.pot+=Q;if(G8(),K)K()}else if(k1(J,$),G8(),L1(),T.phase!=="GAME_OVER"&&K)K()}else T.phase="DEBT",T.pendingDebt={amount:Q,creditorId:$,reason:Z,onResolved:K},l8(`Faltan ${l0(Q-J.money)} para pagar <b>${K0(Z)}</b>.`),G8()}function lE(){if(!T||T.phase!=="DEBT"||!T.pendingDebt)return;let J=w8(),Q=T.pendingDebt;if(J.money<Q.amount)return;if(J.money-=Q.amount,U1(),Q.creditorId!==null)T.players[Q.creditorId].money+=Q.amount;else if(T.freeParkingPot)T.pot+=Q.amount;let $=Q.onResolved;if(T.pendingDebt=null,U8("PAGO",`<b>${K0(J.name)}</b> salda su deuda de ${l0(Q.amount)}.`),G8(),$)$()}function cE(){if(!T||T.phase!=="DEBT"||!T.pendingDebt)return;let J=w8(),Q=T.pendingDebt.creditorId;if(T.pendingDebt=null,k1(J,Q),G8(),!L1())n$()}function k1(J,Q){if(J.bankrupt=!0,vE(),Z0)Z0.triggerBankruptcy(J.id);W6("BANCARROTA",J.name,"Queda eliminado de Dos Hermanas","#dc2626");let $=Math.max(0,J.money);if(J.money=0,Q!==null&&!T.players[Q].bankrupt){let Z=T.players[Q];Z.money+=$,Z.jailCards+=J.jailCards,B6(J.id).forEach((K)=>{T.props[K].owner=Q,T.props[K].houses=0}),U8("KO",`<b>${K0(J.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${K0(Z.name)}</b>.`)}else B6(J.id).forEach((Z)=>{T.props[Z]={owner:null,houses:0,mortgaged:!1}}),U8("KO",`<b>${K0(J.name)}</b> cae en <b>bancarrota</b>.`);J.jailCards=0}function L1(){let J=T.players.filter((Q)=>!Q.bankrupt);if(J.length===1){T.phase="GAME_OVER",ND();let Q=J[0];return T9(),Z0.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
        <h2 class="mp-modal-title">${F8.trophy} <span>¡Victoria Nazarena!</span></h2>
      </div>
      <div class="mp-victory-box">
        <div class="mp-victory-crown" style="background:${Q.color}">
          ${E9(Q.tokenId)}
        </div>
        <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">
          ${K0(Q.name)} domina Dos Hermanas
        </div>
        <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">
          Termina con <b style="color:#fde047;">${l0(Q.money)}</b> y <b style="color:#ffffff;">${B6(Q.id).length} propiedades</b> en ${T.turnNumber} rondas.
        </div>
        <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">
          Jugar otra partida
        </button>
      </div>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function nE(){let J=w8();if(!J.inJail||J.money<50||T.phase!=="PRE_ROLL")return;if(J.money-=50,T.freeParkingPot)T.pot+=50;J.inJail=!1,J.jailTurns=0;let Q=T.players.some(($)=>!$.bankrupt&&$.inJail);S9(),Z0.triggerJailEscape(Q),Z0.spawnMoneyTransfer(Z0.getTileWorldPos(10),T.freeParkingPot?Z0.getTileWorldPos(20):new I(0,0.5,0),5,2278750),W6("IES Gonzalo Nazareno","¡LIBRE!",`${J.name} paga ℳ 50 de fianza`,J.color),f8(10,"¡LIBRE!","gain"),U8("IES",`<b>${K0(J.name)}</b> paga ℳ 50 y sale del <b>IES Gonzalo Nazareno</b>.`),l8("Saliste del Gonzalo Nazareno. ¡Tira los dados!"),G8()}function sE(){let J=w8();if(!J.inJail||J.jailCards<=0||T.phase!=="PRE_ROLL")return;J.jailCards--,J.inJail=!1,J.jailTurns=0;let Q=T.players.some(($)=>!$.bankrupt&&$.inJail);S9(),Z0.triggerJailEscape(Q),W6("IES Gonzalo Nazareno","¡JUSTIFICANTE ACEPTADO!",`${J.name} sale gratis de Jefatura`,J.color),f8(10,"¡LIBRE!","gain"),U8("IES",`<b>${K0(J.name)}</b> presenta su justificante y sale del <b>IES Gonzalo Nazareno</b>.`),l8("Justificante aceptado. ¡Tira los dados!"),G8()}function iE(J,Q,$){let Z=Q==="chance";if((Z?T.chanceDeck:T.chestDeck).length===0)if(Z)T.chanceDeck=b$([...HW]);else T.chestDeck=b$([...GW]);let W=(Z?T.chanceDeck:T.chestDeck).shift(),X=()=>{switch(document.getElementById("card-modal").classList.add("hidden"),U8(Z?"SUERTE":"CAJA",`<b>${K0(J.name)}</b>: ${W.text}`),W.action){case"gain":J.money+=W.amount,T9(),Z0.spawnMoneyTransfer(new I(0,0.5,0),Z0.getPlayerWorldPos(J.id),6,2278750),f8(J.pos,`+ℳ ${W.amount}`,"gain"),G8(),h8($);break;case"pay":YJ(J,W.amount,null,Z?"Suerte":"Caja Nazarena",()=>h8($));break;case"jail":jW(J),h8(!1);break;case"jailCard":J.jailCards++,S9(),f8(J.pos,"+Justificante","gain"),G8(),h8($);break;case"moveTo":dE(J,W.target,!0,$);break;case"moveBack":J.pos=(J.pos-W.steps+40)%40,Z0.animateTokenStep(J.id,J.pos,!1,0,()=>{G8(),vW(J,$)},!1,XQ(J));break;case"repairs":{let Y=0;if(B6(J.id).forEach((U)=>{let q=T.props[U].houses;if(q===5)Y+=W.hotel;else if(q>0)Y+=q*W.house}),Y>0)YJ(J,Y,null,"Reformas",()=>h8($));else h8($);break}case"payEach":{let Y=T.players.filter((q)=>!q.bankrupt&&q.id!==J.id),U=Y.length*W.amount;YJ(J,U,null,"Ronda de tapas",()=>{if(!J.bankrupt){if(T.freeParkingPot)T.pot=Math.max(0,T.pot-U);Y.forEach((q)=>{q.money+=W.amount,Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(J.id),Z0.getPlayerWorldPos(q.id),3,2278750)}),G8()}h8($)});break}case"collectEach":{let Y=T.players.filter((q)=>!q.bankrupt&&q.id!==J.id),U=0;Y.forEach((q)=>{let N=Math.min(q.money,W.amount);if(q.money-=N,U+=N,N>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(q.id),Z0.getPlayerWorldPos(J.id),3,2278750)}),J.money+=U,T9(),f8(J.pos,`+ℳ ${U}`,"gain"),G8(),h8($);break}}};q1(),Z0.triggerCardDraw3D(Z,()=>{if(J.isBot)l8(`${Z?"Suerte":"Caja Nazarena"}: ${W.text}`),W6(Z?"Suerte":"Caja Nazarena",J.name,W.text,Z?"#ea580c":"#ca8a04"),setTimeout(X,g6(1100));else document.getElementById("card-content").innerHTML=`
        <div class="mp-event-card ${Z?"chance":"chest"}">
          <div class="mp-event-card-inner">
            <div class="mp-event-emblem">${Z?F8.question:F8.chest}</div>
            <div class="mp-event-kicker">${Z?"Suerte":"Caja Nazarena"}</div>
            <div class="mp-event-text">${K0(W.text)}</div>
            <button id="card-ok-btn" class="mp-btn ${Z?"mp-btn-ivory":"mp-btn-green"}" style="width:100%;">Continuar</button>
          </div>
        </div>
      `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=X})}function z1(J,Q,$){let Z=V6[J.group],K=Q?Q.houses:0,W=Q?Q.mortgaged:!1,X=$&&J.type==="property"&&UQ($.id,J.group)&&!AW(J.group),Y=$&&J.type==="station"?YQ($.id):0,U=$&&J.type==="utility"?TW($.id):0,q="",N="";if(J.type==="station")q=`
      <div style="font-size:11px;font-weight:800;text-align:center;color:#312e81;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.04em;">
        Red Nocturna · Privé · La B3 · Club Kristal
      </div>
      <div class="mp-deed-row ${Y===1?"highlight":""}"><span>Alquiler (1 estación)</span><b>ℳ 50</b></div>
      <div class="mp-deed-row ${Y===2?"highlight":""}"><span>Con 2 estaciones</span><b>ℳ 100</b></div>
      <div class="mp-deed-row ${Y===3?"highlight":""}"><span>Con las 3 estaciones</span><b>ℳ 200</b></div>
    `,N=`<span>Valor escritura: ${l0(J.price)}</span><span>Hipoteca: ${l0(J.price/2)}</span>`;else if(J.type==="utility")q=`
      <div class="mp-deed-row ${U===1?"highlight":""}"><span>Si posees 1 servicio</span><b>4 × dados</b></div>
      <div class="mp-deed-row ${U===2?"highlight":""}"><span>Si posees Luz y Agua</span><b>10 × dados</b></div>
    `,N=`<span>Valor escritura: ${l0(J.price)}</span><span>Hipoteca: ${l0(J.price/2)}</span>`;else q=`
      <div class="mp-deed-row ${$&&K===0&&!X?"highlight":""}"><span>Alquiler base</span><b>ℳ ${J.rents[0]}</b></div>
      <div class="mp-deed-row ${$&&K===0&&X?"highlight":""}"><span>Con grupo completo</span><b>ℳ ${J.rents[0]*2}</b></div>
      <div class="mp-deed-row ${K===1?"highlight":""}"><span>Con 1 casa</span><b>ℳ ${J.rents[1]}</b></div>
      <div class="mp-deed-row ${K===2?"highlight":""}"><span>Con 2 casas</span><b>ℳ ${J.rents[2]}</b></div>
      <div class="mp-deed-row ${K===3?"highlight":""}"><span>Con 3 casas</span><b>ℳ ${J.rents[3]}</b></div>
      <div class="mp-deed-row ${K===4?"highlight":""}"><span>Con 4 casas</span><b>ℳ ${J.rents[4]}</b></div>
      <div class="mp-deed-row ${K===5?"highlight":""}"><span>Con HOTEL</span><b>ℳ ${J.rents[5]}</b></div>
    `,N=`<span>Casa / Hotel: ${l0(J.houseCost)}</span><span>Hipoteca: ${l0(J.price/2)}</span>`;let G=$!==void 0?`
    <div class="mp-deed-owner-row">
      <span style="color:#5a6878;">Propietario</span>
      <span style="display:inline-flex;align-items:center;gap:6px;">
        ${$?`<span style="width:10px;height:10px;border-radius:99px;background:${$.color};display:inline-block;"></span><b>${K0($.name)}</b>`:'<b style="color:#169847;">Disponible en Banca</b>'}
        ${W?'<span class="mp-mort-stamp">Hipotecada</span>':""}
      </span>
    </div>
  `:"";return`
    <div class="mp-title-deed">
      <div class="mp-deed-frame">
        <div class="mp-deed-header" style="background:${Z.bg};color:${Z.text};">
          <div class="mp-deed-kicker">Escritura de Propiedad · ${Z.name}</div>
          <div class="mp-deed-name">${K0(J.name)}</div>
        </div>
        <div class="mp-deed-body">
          ${G}
          <div class="mp-deed-table">${q}</div>
          <hr class="mp-deed-divider" />
          <div class="mp-deed-foot-meta">${N}</div>
        </div>
      </div>
    </div>
  `}function oE(J,Q,$){let Z=J.money>=Q.price,K=J.money-Q.price,W=!!(T.options&&T.options.auctions);document.getElementById("decision-content").innerHTML=`
    ${z1(Q,null,null)}
    <div class="mp-buy-tray">
      <div class="mp-buy-price-row">
        <div>
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Precio de compra</div>
          <div class="mp-buy-price-big">${l0(Q.price)}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Tu saldo</div>
          <div style="font-size:13px;font-weight:800;color:${Z?"#4ade80":"#f87171"};">
            ${l0(J.money)} ${Z?`→ ${l0(K)}`:"(Insuficiente)"}
          </div>
        </div>
      </div>
      <div class="mp-buy-actions">
        <button id="btn-decline-buy" class="mp-btn mp-btn-ivory">${W?"Subastar":"Pasar"}</button>
        <button id="btn-confirm-buy" ${Z?"":"disabled"} class="mp-btn mp-btn-green">Comprar</button>
      </div>
    </div>
  `;let X=document.getElementById("decision-modal");X.classList.remove("hidden"),document.getElementById("btn-confirm-buy").onclick=()=>{J.money-=Q.price,T.props[Q.id].owner=J.id,T9(),Z0.celebratePurchase(Q.id,J.hex),Z0.spawnMoneyTransfer(Z0.getTileWorldPos(Q.id),new I(0,0.5,0),5,2278750),f8(Q.id,`-ℳ ${Q.price}`,"loss"),U8("COMPRA",`<b>${K0(J.name)}</b> compra <b>${Q.name}</b> por <b>${l0(Q.price)}</b>.`),X.classList.add("hidden"),G8(),u$(J,Q),h8($)},document.getElementById("btn-decline-buy").onclick=()=>{if(U8("PASAR",`<b>${K0(J.name)}</b> decide no comprar ${Q.name}.`),X.classList.add("hidden"),W)O1(Q,$);else h8($)}}function $1(J,Q){let $=0.92;if(Q.type==="property"){let K=P6(Q.group),W=K.filter((X)=>T.props[X.id].owner===J.id).length;if(W===K.length-1)$=1.3;else if(W>0)$=1.1}else if(Q.type==="station"){let K=YQ(J.id);$=K>=2?1.35:K===1?1.12:0.95}let Z=Math.round(Q.price*$/10)*10;return Math.max(10,Math.min(Z,J.money-60))}function O1(J,Q){let $=T.players.filter((Z)=>!Z.bankrupt).map((Z)=>Z.id);if($.length<2){h8(Q);return}o0={tile:J,grantExtraRoll:Q,currentBid:0,highestBidder:null,folded:new Set,timeLeft:8,maxTime:8,intervalId:null,botTimer:null,selectedHumanId:$.find((Z)=>!T.players[Z].isBot)??null},G1(),l8(`¡Subasta en vivo por <b>${K0(J.name)}</b>!`),qQ(),document.getElementById("auction-modal").classList.remove("hidden"),o0.intervalId=setInterval(()=>{if(!o0)return;if(o0.timeLeft=Math.max(0,+(o0.timeLeft-0.25).toFixed(2)),R1(),o0.timeLeft<=0)B1()},250),fW()}function R1(){if(!o0)return;let J=document.getElementById("auction-timer-txt");if(J)J.textContent=`${Math.ceil(o0.timeLeft)}s`;let Q=document.getElementById("auction-timer-fill");if(Q)Q.style.width=`${Math.max(0,o0.timeLeft/o0.maxTime*100)}%`}function qQ(){if(!o0)return;let J=o0,Q=V6[J.tile.group],$=J.highestBidder!==null?T.players[J.highestBidder]:null,Z=T.players.filter((U)=>!U.bankrupt&&!U.isBot&&!J.folded.has(U.id));if(J.selectedHumanId===null||J.folded.has(J.selectedHumanId))J.selectedHumanId=Z.length?Z[0].id:null;let K=J.selectedHumanId!==null?T.players[J.selectedHumanId]:null,W=J.currentBid===0?10:J.currentBid+10,X=T.players.filter((U)=>!U.bankrupt).map((U)=>{let q=J.folded.has(U.id),N=J.highestBidder===U.id,G=!U.isBot&&!q&&Z.length>1;return`
      <div class="mp-auction-bidder ${N?"leading":""} ${q?"folded":""}"
        ${G?`style="cursor:pointer;${J.selectedHumanId===U.id?"border-color:#ffffff;":""}" onclick="window.app.auctionSelectHuman(${U.id})"`:""}>
        <div class="mp-token-medallion" style="background:${U.color};width:24px;height:24px;">${E9(U.tokenId)}</div>
        <div style="min-width:0;flex:1;">
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${K0(U.name)}</div>
          <div style="font-size:10px;color:${N?"#fde047":"rgba(226,236,245,0.72)"};">
            ${q?"Retirado":N?"En cabeza":l0(U.money)}
          </div>
        </div>
      </div>
    `}).join(""),Y="";if(K){let U=K.money>=W&&J.highestBidder!==K.id,q=K.money>=J.currentBid+50&&J.highestBidder!==K.id,N=K.money>=J.currentBid+100&&J.highestBidder!==K.id;Y=`
      ${Z.length>1?`<div style="font-size:11px;font-weight:800;text-align:center;color:#fde047;">Pujando como: ${K0(K.name)} (toca otra tarjeta para cambiar)</div>`:""}
      <div class="mp-auction-controls">
        <button type="button" ${U?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${W})" class="mp-btn mp-btn-green">+ℳ ${J.currentBid===0?10:10} (${l0(W)})</button>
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
          <div style="font-family:var(--font-cond);font-size:21px;font-weight:700;text-transform:uppercase;">${K0(J.tile.name)}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:10px;font-weight:800;color:rgba(226,236,245,0.72);">Valor oficial</div>
        <div style="font-family:var(--font-cond);font-size:18px;font-weight:700;">${l0(J.tile.price)}</div>
      </div>
    </div>

    <div class="mp-auction-bid-box">
      <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:rgba(226,236,245,0.78);">Puja más alta</div>
      <div class="mp-auction-bid-big">${J.currentBid>0?l0(J.currentBid):"Sin pujas"}</div>
      <div style="font-size:12px;font-weight:800;color:#ffffff;">
        ${$?`Lidera: <span style="color:${$.color};">${K0($.name)}</span>`:"Salida desde ℳ 10"}
      </div>
      <div class="mp-auction-timer-track"><div id="auction-timer-fill" class="mp-auction-timer-fill" style="width:${J.timeLeft/J.maxTime*100}%"></div></div>
    </div>

    <div class="mp-auction-bidders">${X}</div>
    ${Y}
  `,R1()}function M1(J,Q){if(!o0)return;let $=T.players[J];if(!$||$.bankrupt||o0.folded.has(J))return;if(Q<=o0.currentBid||$.money<Q)return;o0.currentBid=Q,o0.highestBidder=J,o0.timeLeft=5,o0.maxTime=5,C8(620,0.08,"triangle",0.08),qQ(),x$(),fW()}function aE(J){if(!o0)return;if(o0.folded.add(J),qQ(),!x$())fW()}function x$(){if(!o0)return!1;let J=T.players.filter((Q)=>!Q.bankrupt&&!o0.folded.has(Q.id));if(J.length===0||J.length===1&&o0.highestBidder===J[0].id)return B1(),!0;return!1}function fW(){if(!o0)return;if(o0.botTimer)clearTimeout(o0.botTimer);o0.botTimer=setTimeout(()=>{if(!o0)return;let J=T.players.filter((Z)=>!Z.bankrupt&&Z.isBot&&!o0.folded.has(Z.id)&&o0.highestBidder!==Z.id);if(!J.length){x$();return}let Q=o0.currentBid===0?10:o0.currentBid+10,$=J.filter((Z)=>$1(Z,o0.tile)>=Q&&Z.money>=Q);if($.length>0){let Z=$[Math.floor(Math.random()*$.length)],K=$1(Z,o0.tile),W=K-o0.currentBid>=60&&Math.random()<0.35?20:10;M1(Z.id,Math.min(K,o0.currentBid===0?10:o0.currentBid+W))}else J.forEach((Z)=>o0.folded.add(Z.id)),qQ(),x$()},g6(850))}function B1(){if(!o0)return;let J=o0;if(J.intervalId)clearInterval(J.intervalId);if(J.botTimer)clearTimeout(J.botTimer);if(o0=null,document.getElementById("auction-modal").classList.add("hidden"),G1(),J.highestBidder!==null&&J.currentBid>0){let Q=T.players[J.highestBidder];Q.money-=J.currentBid,T.props[J.tile.id].owner=Q.id,T9(),Z0.celebratePurchase(J.tile.id,Q.hex),Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(Q.id),Z0.getTileWorldPos(J.tile.id),5,2278750),f8(J.tile.id,`¡SUBASTA ${l0(J.currentBid)}!`,"gain"),W6("¡Adjudicado!",J.tile.name,`${Q.name} gana la subasta por ${l0(J.currentBid)}`,Q.color),U8("SUBASTA",`<b>${K0(Q.name)}</b> gana la subasta de <b>${J.tile.name}</b> por <b>${l0(J.currentBid)}</b>.`),G8(),u$(Q,J.tile)}else U8("SUBASTA",`Nadie pujó por <b>${J.tile.name}</b>; vuelve a la Banca.`),G8();h8(J.grantExtraRoll)}function rE(J,Q){if(!T.options||!T.options.botTrades){Q();return}if(T.turnNumber<2){Q();return}let $=T.lastBotTradeTurn[J.id]||0;if(T.turnNumber-$<3){Q();return}let Z=T.players.filter((G)=>!G.bankrupt&&!G.isBot);if(!Z.length){Q();return}let K=null;for(let G of Z){let H=p$(G.id);for(let F of H){let E=Q8[F];if(E.type==="property"){let L=P6(E.group),V=L.filter((D)=>T.props[D.id].owner===J.id).length;if(V>=1&&!UQ(G.id,E.group)){let D=V===L.length-1?3:2;if(!K||D>K.priority)K={human:G,tile:E,priority:D}}}else if(E.type==="station"&&YQ(J.id)>=1){if(!K||2>K.priority)K={human:G,tile:E,priority:2}}}}if(!K){Q();return}let W=Math.round(K.tile.price*(K.priority>=3?1.3:1.15)/10)*10,X=null,Y=W;if(J.money-Y<180){let G=p$(J.id).find((H)=>{let F=Q8[H];return F.type==="property"&&P6(F.group).filter((E)=>T.props[E.id].owner===J.id).length===1});if(G!==void 0)X=G,Y=Math.max(0,Math.round((W-Q8[G].price)/10)*10)}if(J.money-Y<150){Q();return}T.lastBotTradeTurn[J.id]=T.turnNumber,a6={botId:J.id,humanId:K.human.id,reqPropId:K.tile.id,offPropId:X,offCash:Y,onDone:Q};let U=V6[K.tile.group],q=X!==null?Q8[X]:null,N=q?V6[q.group]:null;document.getElementById("bot-offer-body").innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;">
      <div class="mp-token-medallion" style="background:${J.color};width:36px;height:36px;">${E9(J.tokenId)}</div>
      <div>
        <div style="font-size:15px;font-weight:900;">${K0(J.name)} quiere negociar con ${K0(K.human.name)}</div>
        <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Propuesta directa de intercambio</div>
      </div>
    </div>
    <div class="mp-offer-grid">
      <div class="mp-offer-box">
        <div class="mp-section-label">${K0(J.name)} te ofrece</div>
        ${Y>0?`<div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${l0(Y)}</div>`:""}
        ${q?`<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${N.bg};"></span>${K0(q.name)}</span>`:""}
      </div>
      <div class="mp-offer-box">
        <div class="mp-section-label">A cambio de</div>
        <span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${U.bg};"></span>${K0(K.tile.name)} (${l0(K.tile.price)})</span>
      </div>
    </div>
    <div class="mp-auction-controls">
      <button type="button" onclick="window.app.declineBotOffer()" class="mp-btn mp-btn-danger">Rechazar</button>
      <button type="button" onclick="window.app.counterBotOffer()" class="mp-btn mp-btn-ivory">Contraofertar</button>
      <button type="button" onclick="window.app.acceptBotOffer()" class="mp-btn mp-btn-green">${F8.check} Aceptar</button>
    </div>
  `,q1(),document.getElementById("bot-offer-modal").classList.remove("hidden")}function tE(){if(!a6)return;let J=a6;a6=null,document.getElementById("bot-offer-modal").classList.add("hidden");let Q=T.players[J.botId],$=T.players[J.humanId];if(Q.money-=J.offCash,$.money+=J.offCash,T.props[J.reqPropId].owner=Q.id,J.offPropId!==null)T.props[J.offPropId].owner=$.id;if(S9(),J.offCash>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(Q.id),Z0.getPlayerWorldPos($.id),6,2278750);if(Z0.bounceTile(J.reqPropId,0),J.offPropId!==null)Z0.bounceTile(J.offPropId,0.12);if(W6("Negociación","¡TRATO ACEPTADO!",`${Q.name} y ${$.name} cierran el acuerdo`,Q.color),U8("TRATO",`<b>${K0($.name)}</b> acepta el trato de <b>${K0(Q.name)}</b> por <b>${Q8[J.reqPropId].name}</b>.`),G8(),u$(Q,Q8[J.reqPropId]),J.onDone)J.onDone()}function eE(){if(!a6)return;let J=a6;if(a6=null,document.getElementById("bot-offer-modal").classList.add("hidden"),U8("TRATO",`<b>${K0(T.players[J.humanId].name)}</b> rechaza la oferta de <b>${K0(T.players[J.botId].name)}</b>.`),J.onDone)J.onDone()}function JD(){if(!a6)return;let J=a6;a6=null,document.getElementById("bot-offer-modal").classList.add("hidden"),R0={partnerId:J.botId,initiatorId:J.humanId,offMoney:0,reqMoney:J.offCash,offProps:new Set([J.reqPropId]),reqProps:J.offPropId!==null?new Set([J.offPropId]):new Set,offJail:!1,reqJail:!1,confirmMode:!1,error:"",onCloseCallback:J.onDone},D9(),document.getElementById("trade-modal").classList.remove("hidden")}function n$(){if(!T||T.phase==="GAME_OVER")return;let J=(T.turnIndex+1)%T.players.length,Q=0;while(T.players[J].bankrupt&&Q<T.players.length)J=(J+1)%T.players.length,Q++;if(J<=T.turnIndex)T.turnNumber++;T.turnIndex=J,T.doublesCount=0,T.phase="PRE_ROLL";let $=w8();if(l8(`Turno de <b>${K0($.name)}</b>`),Z0.cameraMode==="auto")Z0.focusCameraOnTile($.pos);if(G8(),NJ(),$.isBot&&!$.bankrupt)setTimeout(()=>s$(),g6(750))}function g$(){let J=w8();if(!J.isBot||J.bankrupt||T.phase==="GAME_OVER")return;setTimeout(()=>{P1(J),G8(),setTimeout(()=>n$(),g6(650))},g6(650))}function s$(){if(!T||T.phase!=="PRE_ROLL")return;let J=w8();if(!J.isBot||J.bankrupt)return;if(J.inJail){if(J.jailCards>0){J.jailCards--,J.inJail=!1,J.jailTurns=0;let Q=T.players.some(($)=>!$.bankrupt&&$.inJail);S9(),Z0.triggerJailEscape(Q),W6("IES Gonzalo Nazareno","¡JUSTIFICANTE!",`${J.name} sale gratis de Jefatura`,J.color),U8("IES",`<b>${K0(J.name)}</b> usa justificante en el Gonzalo Nazareno.`)}else if(J.money>=320&&J.jailTurns>=1){if(J.money-=50,T.freeParkingPot)T.pot+=50;J.inJail=!1,J.jailTurns=0;let Q=T.players.some(($)=>!$.bankrupt&&$.inJail);S9(),Z0.triggerJailEscape(Q),W6("IES Gonzalo Nazareno","FIANZA PAGADA",`${J.name} paga ℳ 50 y sale`,J.color),U8("IES",`<b>${K0(J.name)}</b> paga ℳ 50 y sale del Gonzalo Nazareno.`)}}$D(J),P1(J),rE(J,()=>V1())}function QD(J,Q,$){let Z=J.money>=Q.price+(Q.type==="station"?40:120);setTimeout(()=>{if(Z)J.money-=Q.price,T.props[Q.id].owner=J.id,T9(),Z0.celebratePurchase(Q.id,J.hex),Z0.spawnMoneyTransfer(Z0.getTileWorldPos(Q.id),new I(0,0.5,0),5,2278750),f8(Q.id,`-ℳ ${Q.price}`,"loss"),U8("COMPRA",`<b>${K0(J.name)}</b> compra <b>${Q.name}</b> por <b>${l0(Q.price)}</b>.`),u$(J,Q),G8(),h8($);else if(U8("PASAR",`<b>${K0(J.name)}</b> pasa de comprar ${Q.name}.`),G8(),T.options&&T.options.auctions)O1(Q,$);else h8($)},g6(550))}function P1(J){let Q=!0;while(Q){Q=!1;for(let $ of Q8)if($.type==="property"&&d$(J.id,$.id)&&J.money-$.houseCost>=220){J.money-=$.houseCost,T.props[$.id].houses++,N1(),Z0.spawnShockwave(Z0.getTileWorldPos($.id),T.props[$.id].houses===5?14427686:2278750,2.2),f8($.id,T.props[$.id].houses===5?"¡HOTEL!":"+CASA","info"),U8("OBRA",`<b>${K0(J.name)}</b> construye en <b>${$.name}</b>.`),Q=!0;break}}}function $D(J){for(let Q of B6(J.id)){let $=T.props[Q],Z=Math.ceil(Q8[Q].price/2*1.1);if($.mortgaged&&J.money-Z>=260){if(J.money-=Z,$.mortgaged=!1,Z0)Z0.triggerMortgageFlip(Q,!1);U8("BANCA",`<b>${K0(J.name)}</b> deshipoteca <b>${Q8[Q].name}</b>.`)}}}function ZD(J,Q){let $=!0;while(J.money<Q&&$){$=!1;for(let Z of B6(J.id))if(l$(J.id,Z)){if(T.props[Z].houses--,J.money+=Math.floor(Q8[Z].houseCost/2),$=!0,J.money>=Q)break}}for(let Z of B6(J.id)){if(J.money>=Q)break;if(c$(J.id,Z))T.props[Z].mortgaged=!0,J.money+=Math.floor(Q8[Z].price/2)}}function KD(J){let Q=w8();if(!d$(Q.id,J))return;let $=Q8[J];Q.money-=$.houseCost,T.props[J].houses++,N1(),Z0.spawnShockwave(Z0.getTileWorldPos(J),T.props[J].houses===5?14427686:2278750,2.3),f8(J,T.props[J].houses===5?"¡HOTEL!":"+CASA","info"),U8("OBRA",`<b>${K0(Q.name)}</b> construye en <b>${$.name}</b> (-${l0($.houseCost)}).`),G8()}function WD(J){let Q=w8();if(!l$(Q.id,J))return;let $=Q8[J];T.props[J].houses--;let Z=Math.floor($.houseCost/2);if(Q.money+=Z,jE(),Z0)Z0.triggerHouseDemolish(J);f8(J,`+ℳ ${Z}`,"gain"),U8("OBRA",`<b>${K0(Q.name)}</b> vende una casa en <b>${$.name}</b> (+${l0(Z)}).`),G8()}function XD(J){let Q=w8();if(!c$(Q.id,J))return;T.props[J].mortgaged=!0;let $=Math.floor(Q8[J].price/2);if(Q.money+=$,H1(),Z0)Z0.triggerMortgageFlip(J,!0);f8(J,`HIPOTECADA +ℳ ${$}`,"info"),U8("BANCA",`<b>${K0(Q.name)}</b> hipoteca <b>${Q8[J].name}</b> (+${l0($)}).`),G8()}function UD(J){let Q=w8(),$=T.props[J],Z=Math.ceil(Q8[J].price/2*1.1);if(!$||$.owner!==Q.id||!$.mortgaged||Q.money<Z)return;if(Q.money-=Z,$.mortgaged=!1,H1(),Z0)Z0.triggerMortgageFlip(J,!1);f8(J,`LIBRE -ℳ ${Z}`,"loss"),U8("BANCA",`<b>${K0(Q.name)}</b> deshipoteca <b>${Q8[J].name}</b> (-${l0(Z)}).`),G8()}function C1(J){if(!T)return;let Q=Q8[J],$=document.getElementById("tile-modal-content");if(Q.type==="property"||Q.type==="station"||Q.type==="utility"){let Z=T.props[Q.id],K=Z.owner!==null?T.players[Z.owner]:null,W=w8(),X=K&&K.id===W.id&&!W.isBot,Y="";if(X){let U=d$(W.id,Q.id),q=l$(W.id,Q.id),N=c$(W.id,Q.id),G=Math.ceil(Q.price/2*1.1),H=Z.mortgaged&&W.money>=G;Y=`
        <div class="mp-prop-actions">
          ${Q.type==="property"?`
            <button onclick="window.app.buildHouse(${Q.id}); window.app.inspect(${Q.id});" ${U?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${F8.plus} Casa (ℳ ${Q.houseCost})</button>
            <button onclick="window.app.sellHouse(${Q.id}); window.app.inspect(${Q.id});" ${q?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${F8.minus} Vender</button>
          `:""}
          ${!Z.mortgaged?`
            <button onclick="window.app.mortgage(${Q.id}); window.app.inspect(${Q.id});" ${N?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${Q.price/2})</button>
          `:`
            <button onclick="window.app.unmortgage(${Q.id}); window.app.inspect(${Q.id});" ${H?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${G})</button>
          `}
        </div>
      `}$.innerHTML=`
      ${z1(Q,Z,K)}
      <div class="mp-buy-tray">
        ${Y}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
      </div>
    `}else{let Z={go:"Plaza de la Constitución (Ayuntamiento). Cobra ℳ 200 cada vez que pases o caigas aquí.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura: sal sacando dobles, pagando ℳ 50 o con un justificante.",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos y multas.",gojail:"Te mandan directo a Jefatura del IES Gonzalo Nazareno sin cobrar la Salida.",chance:"Roba una carta de Suerte nazarena.",chest:"Roba una carta de Caja Nazarena.",tax:`Impuesto municipal de Dos Hermanas: ${l0(Q.amount)}.`,festivity:`¡Romería de Valme! Cobras +${l0(Q.bonus)} de celebración.`},K={go:F8.bank,jail:F8.jail,parking:F8.park,gojail:F8.warning,chance:F8.question,chest:F8.chest,tax:F8.bank,festivity:F8.star}[Q.type]||F8.star;$.innerHTML=`
      <div class="mp-modal-shell">
        <div class="mp-modal-head">
          <h3 class="mp-modal-title">${K} <span>${K0(Q.name)}</span></h3>
        </div>
        <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
          <p style="margin:0;font-size:13px;font-weight:600;line-height:1.5;color:#f1f5f9;">${Z[Q.type]||""}</p>
          <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
        </div>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function I1(){if(!T)return;if(w8().isBot)return;_1(),document.getElementById("props-modal").classList.remove("hidden")}function _1(){let J=w8(),Q=B6(J.id),$=document.getElementById("props-modal-body"),Z=`
    <div class="mp-props-bar">
      <div style="display:flex;align-items:center;gap:9px;">
        <div class="mp-token-medallion" style="background:${J.color};width:30px;height:30px;">${E9(J.tokenId)}</div>
        <div>
          <div style="font-size:13px;font-weight:900;color:#ffffff;">${K0(J.name)}</div>
          <div style="font-size:11px;font-weight:700;color:rgba(226,236,245,0.74);">${Q.length} escrituras en cartera</div>
        </div>
      </div>
      <div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${l0(J.money)}</div>
    </div>
  `;if(Q.length===0){$.innerHTML=`
      ${Z}
      <div style="padding:36px 20px;text-align:center;color:rgba(226,236,245,0.78);font-size:13px;font-weight:700;">
        Todavía no tienes escrituras. Compra calles de Dos Hermanas o estaciones nocturnas (Privé, La B3, Club Kristal) al caer en ellas.
      </div>
    `;return}let K=wW.map((W)=>{let X=Q.filter((G)=>Q8[G].group===W);if(!X.length)return"";let Y=P6(W),U=V6[W],q=X.length===Y.length&&W!=="utility"&&W!=="station",N=X.map((G)=>{let H=Q8[G],F=T.props[G],E=d$(J.id,G),L=l$(J.id,G),V=c$(J.id,G),D=Math.ceil(H.price/2*1.1),M=F.mortgaged&&J.money>=D,B=H.type==="utility"?`${TW(J.id)>=2?10:4} × dados`:l0(E1(H,7)),C=F.houses===5?`<span class="mp-hotel-chip" title="Hotel">${F8.hotel}</span>`:F.houses>0?Array(F.houses).fill(`<span class="mp-house-chip" title="Casa">${F8.house}</span>`).join(""):"";return`
        <div class="mp-prop-card ${F.mortgaged?"is-mortgaged":""}">
          <div class="mp-prop-card-top" style="background:${U.bg};color:${U.text};">
            <span class="mp-prop-card-name">${K0(H.name)}</span>
            <span class="mp-houses-pips">${C}</span>
          </div>
          <div class="mp-prop-card-body">
            <div class="mp-prop-rent-line">
              <span>${F.mortgaged?'<span class="mp-mort-stamp">Hipotecada</span>':"Alquiler actual"}</span>
              <b>${F.mortgaged?"ℳ 0":B}</b>
            </div>
            <div class="mp-prop-actions">
              ${H.type==="property"?`
                <button onclick="window.app.buildHouse(${G}); window.app.renderProps();" ${E?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${F8.plus} Casa (ℳ ${H.houseCost})</button>
                <button onclick="window.app.sellHouse(${G}); window.app.renderProps();" ${L?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${F8.minus} Vender</button>
              `:""}
              ${!F.mortgaged?`
                <button onclick="window.app.mortgage(${G}); window.app.renderProps();" ${V?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${H.price/2})</button>
              `:`
                <button onclick="window.app.unmortgage(${G}); window.app.renderProps();" ${M?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${D})</button>
              `}
            </div>
          </div>
        </div>
      `}).join("");return`
      <div>
        <div class="mp-prop-group-head">
          <div class="mp-prop-group-title">
            <span class="mp-prop-group-swatch" style="background:${U.bg}"></span>
            <span>${U.name} (${X.length}/${Y.length})</span>
          </div>
          ${q?'<span class="mp-monopoly-tag">Monopolio completo</span>':""}
        </div>
        <div class="mp-props-grid">${N}</div>
      </div>
    `}).join("");$.innerHTML=`${Z}<div class="mp-props-body mp-scroll">${K}</div>`}function p$(J){return B6(J).filter((Q)=>{let $=Q8[Q];return $.type!=="property"||!P6($.group).some((Z)=>T.props[Z.id].houses>0)})}function yW(){if(R0&&R0.initiatorId!==void 0)return T.players[R0.initiatorId];return w8()}function w1(J=null){if(!T)return;let Q=w8();if(Q.isBot||T.phase==="MOVING"||T.phase==="GAME_OVER")return;let $=T.players.filter((K)=>!K.bankrupt&&K.id!==Q.id);if(!$.length)return;let Z=$.find((K)=>K.id===J)||$[0];A1(Z.id,Q.id),D9(),document.getElementById("trade-modal").classList.remove("hidden")}function YD(){document.getElementById("trade-modal").classList.add("hidden");let J=R0&&R0.onCloseCallback;if(R0=null,J)J()}function A1(J,Q=void 0){let $=R0?R0.onCloseCallback:null,Z=Q!==void 0?Q:R0&&R0.initiatorId!==void 0?R0.initiatorId:w8().id;R0={partnerId:J,initiatorId:Z,offMoney:0,reqMoney:0,offProps:new Set,reqProps:new Set,offJail:!1,reqJail:!1,confirmMode:!1,error:"",onCloseCallback:$}}function T1(){let J=(Z)=>[...Z].reduce((K,W)=>K+(T.props[W].mortgaged?Math.round(Q8[W].price*0.6):Math.round(Q8[W].price*1.1)),0),Q=R0.offMoney+J(R0.offProps)+(R0.offJail?50:0),$=R0.reqMoney+J(R0.reqProps)+(R0.reqJail?50:0);return{offTotal:Q,reqTotal:$}}function Z1(J,Q,$,Z,K,W){let X=J==="off",Y=W.length?W.map((q)=>{let N=Q8[q],G=T.props[q],H=V6[N.group],F=Z.has(q);return`
          <button type="button" onclick="window.app.tradeToggleProp('${J}', ${q})" class="mp-mini-deed ${F?"selected":""}">
            <div class="mp-mini-deed-bar" style="background:${H.bg};color:${H.text};">
              <span>${N.type==="station"?"VIP":N.type==="utility"?"SERV.":H.name.slice(0,6)}</span>
            </div>
            <div class="mp-mini-deed-check">${F8.check}</div>
            <div class="mp-mini-deed-body">
              <div class="mp-mini-deed-name">${K0(N.name)}</div>
              <div class="mp-mini-deed-price">
                <span>${l0(N.price)}</span>
                ${G.mortgaged?'<span class="mp-mort-stamp">Hip.</span>':""}
              </div>
            </div>
          </button>
        `}).join(""):'<div style="grid-column:1/-1;padding:18px 8px;text-align:center;font-size:11.5px;font-weight:700;color:#8c9aab;">Sin escrituras negociables</div>',U=Q.jailCards>0?`
    <button type="button" onclick="window.app.tradeToggleJail('${J}')" class="mp-jail-toggle ${K?"selected":""}">
      <span style="display:inline-flex;align-items:center;gap:6px;">${F8.ticket} Justificante IES Gonzalo Nazareno</span>
      <span>${K?"Incluido":"Añadir"}</span>
    </button>
  `:"";return`
    <div class="mp-trade-side">
      <div class="mp-trade-side-head" style="background:${Q.color}">
        <div>
          <div class="mp-trade-side-title">${X?"Tú ofreces":"Pides a"}</div>
          <div class="mp-trade-side-player">${K0(Q.name)}</div>
        </div>
        <div class="mp-trade-side-cash">${l0(Q.money)}</div>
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
        ${U}
        <div>
          <div class="mp-section-label" style="margin-bottom:6px;">Escrituras (${Z.size} selec.)</div>
          <div class="mp-trade-deeds-grid mp-scroll">${Y}</div>
        </div>
      </div>
    </div>
  `}function D9(){if(!R0)return;let J=yW(),Q=T.players.filter((H)=>!H.bankrupt&&H.id!==J.id),$=T.players[R0.partnerId]||Q[0];R0.partnerId=$.id;let Z=document.getElementById("trade-modal-body");if(R0.confirmMode){let H=[...R0.offProps].map((E)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${V6[Q8[E].group].bg};"></span>${K0(Q8[E].name)}</span>`).join(""),F=[...R0.reqProps].map((E)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${V6[Q8[E].group].bg};"></span>${K0(Q8[E].name)}</span>`).join("");Z.innerHTML=`
      <div style="padding:20px 18px;display:flex;flex-direction:column;gap:14px;">
        <div style="text-align:center;">
          <div style="font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:#fde047;">Decisión de ${K0($.name)}</div>
          <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#ffffff;margin-top:2px;">
            ${K0(J.name)} te propone este intercambio
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
          <div class="mp-rules-box">
            <div class="mp-section-label">${K0(J.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${l0(R0.offMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${H||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${R0.offJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
          </div>
          <div class="mp-rules-box">
            <div class="mp-section-label">${K0($.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${l0(R0.reqMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${F||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${R0.reqJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
          </div>
        </div>
      </div>
      <div class="mp-trade-footer">
        <button type="button" onclick="window.app.tradeBack()" class="mp-btn mp-btn-ivory">Modificar oferta</button>
        <div style="display:flex;gap:8px;">
          <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-danger">Rechazar</button>
          <button type="button" onclick="window.app.commitTrade()" class="mp-btn mp-btn-green">${F8.check} Aceptar trato</button>
        </div>
      </div>
    `;return}let K=p$(J.id),W=p$($.id),{offTotal:X,reqTotal:Y}=T1(),U=R0.offMoney>0||R0.reqMoney>0||R0.offProps.size>0||R0.reqProps.size>0||R0.offJail||R0.reqJail,q="neutral",N="Añade efectivo o escrituras";if(U)if($.isBot)if(Y===0&&X>0)q="good",N=`${K0($.name)} acepta el trato`;else if(X>=Y*0.95)q="good",N=`Trato justo · ${K0($.name)} aceptará`;else if(X>=Y*0.78)q="warn",N="Un poco corto · Añade algo más";else q="bad",N=`${K0($.name)} lo rechazará`;else q="good",N=`Listo para enviar a ${K0($.name)}`;let G=Q.map((H)=>`
    <button type="button" onclick="window.app.tradeSelectPartner(${H.id})" class="mp-partner-tab ${H.id===$.id?"active":""}">
      <div class="mp-token-medallion" style="background:${H.color}">${E9(H.tokenId)}</div>
      <div class="mp-partner-tab-info">
        <div class="mp-partner-tab-name">${K0(H.name)}</div>
        <div class="mp-partner-tab-sub">${l0(H.money)} · ${B6(H.id).length} prop.</div>
      </div>
    </button>
  `).join("");Z.innerHTML=`
    <div class="mp-trade-partners mp-scroll">
      <span class="mp-trade-partner-label">Negociar con</span>
      ${G}
    </div>

    <div class="mp-trade-grid mp-scroll">
      ${Z1("off",J,R0.offMoney,R0.offProps,R0.offJail,K)}

      <div class="mp-trade-center">
        <div class="mp-trade-arrows">${F8.trade}</div>
        <div class="mp-trade-val-card">
          <div class="mp-trade-val-row"><span>Ofreces</span><b>${l0(X)}</b></div>
          <div class="mp-trade-val-row"><span>Pides</span><b>${l0(Y)}</b></div>
          <div class="mp-trade-mood ${q}">${N}</div>
        </div>
      </div>

      ${Z1("req",$,R0.reqMoney,R0.reqProps,R0.reqJail,W)}
    </div>

    <div class="mp-trade-footer">
      <div class="mp-trade-error">${K0(R0.error||"")}</div>
      <div style="display:flex;gap:8px;margin-left:auto;">
        <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-ivory">Cancelar</button>
        <button type="button" onclick="window.app.proposeTrade()" ${U?"":"disabled"} class="mp-btn mp-btn-green">${F8.trade} Proponer trato</button>
      </div>
    </div>
  `}function qD(){if(!R0)return;let J=T.players[R0.partnerId],{offTotal:Q,reqTotal:$}=T1();if(Q===0&&$===0){R0.error="Selecciona dinero o alguna escritura para negociar.",D9();return}if(J.isBot){if(Q<$*0.95){R0.error=`${J.name} rechaza el trato: considera que pierde valor.`,D9();return}S1()}else R0.error="",R0.confirmMode=!0,D9()}function S1(){if(!R0)return;let J=yW(),Q=T.players[R0.partnerId],$=Math.max(0,Math.min(J.money,R0.offMoney)),Z=Math.max(0,Math.min(Q.money,R0.reqMoney));J.money=J.money-$+Z,Q.money=Q.money+$-Z;let K=[...R0.offProps,...R0.reqProps];if(R0.offProps.forEach((X)=>{T.props[X].owner=Q.id}),R0.reqProps.forEach((X)=>{T.props[X].owner=J.id}),R0.offJail&&J.jailCards>0)J.jailCards--,Q.jailCards++;if(R0.reqJail&&Q.jailCards>0)Q.jailCards--,J.jailCards++;if(S9(),$>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(J.id),Z0.getPlayerWorldPos(Q.id),7,2278750);if(Z>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(Q.id),Z0.getPlayerWorldPos(J.id),7,2278750);K.forEach((X,Y)=>Z0.bounceTile(X,Y*0.1)),W6("Negociación","¡TRATO CERRADO!",`${J.name} y ${Q.name} sellan el acuerdo`,J.color),U8("TRATO",`Acuerdo cerrado entre <b>${K0(J.name)}</b> y <b>${K0(Q.name)}</b>.`),l8(`Trato cerrado entre <b>${K0(J.name)}</b> y <b>${K0(Q.name)}</b>`);let W=R0.onCloseCallback;if(document.getElementById("trade-modal").classList.add("hidden"),R0=null,G8(),NJ(),W)W()}function NJ(){if(!T||!T.options||!T.options.autosave)return;if(T.phase==="GAME_OVER"||T.phase==="MOVING"||T.phase==="DEBT")return;try{let J={version:1,savedAt:Date.now(),theme:F1,state:{...T,pendingDebt:null}};localStorage.setItem(_W,JSON.stringify(J))}catch(J){}}function j1(){try{let J=localStorage.getItem(_W);if(!J)return null;let Q=JSON.parse(J);if(!Q||!Q.state||!Array.isArray(Q.state.players))return null;return Q}catch(J){return null}}function ND(){try{localStorage.removeItem(_W)}catch(J){}}function HD(){let J=j1();if(!J)return;if(qJ={},T=J.state,T.pendingDebt=null,T.phase==="MOVING"||T.phase==="ACTION")T.phase="POST_ROLL";if(!T.options)T.options={freeParkingPot:!!T.freeParkingPot,auctions:!1,botTrades:!1,autosave:!0,fastBots:!1,music:!1};if(!T.lastBotTradeTurn)T.lastBotTradeTurn={};if(x6=!!T.options.music,x6)IW();else m$();if(J.theme)v1(J.theme);if(Z0)Object.values(Z0.tokenMeshes).forEach(($)=>Z0.scene.remove($)),Z0.tokenMeshes={},Z0.jailAnim=null,Z0.jailSirenTimer=0;document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden"),SW(),T.players.forEach(($)=>{qJ[$.id]=$.money}),s9();let Q=w8();if(l8(`Partida recuperada · Turno de <b>${K0(Q.name)}</b>`),G8(),i$("auto"),Q.isBot&&!Q.bankrupt)if(T.phase==="PRE_ROLL")setTimeout(()=>s$(),g6(750));else g$()}function O7(){[2,3,4].forEach((W)=>{let X=document.getElementById(`cnt-${W}`);if(X)X.classList.toggle("active",L6.count===W)}),[1000,1500,2000].forEach((W)=>{let X=document.getElementById(`money-${W}`);if(X)X.classList.toggle("active",L6.startMoney===W)});let J=document.getElementById("setup-close-btn");if(J)J.classList.toggle("hidden",!T);let Q=j1(),$=document.getElementById("btn-continue-save"),Z=document.getElementById("btn-continue-label");if($){if($.classList.toggle("hidden",!Q),Q&&Z){let W=Q.state.players[Q.state.turnIndex];Z.textContent=`Continuar partida (Ronda ${Q.state.turnNumber} · ${W?W.name:""})`}}let K=document.getElementById("setup-players");K.innerHTML="";for(let W=0;W<L6.count;W++){let X=L6.players[W],Y=w9[X.colorIdx!==void 0?X.colorIdx:W%w9.length]||w9[0],U=document.createElement("div");U.className="mp-lobby-slot",U.style.borderColor=Y.color;let q=c9.map((G,H)=>`
      <button type="button" onclick="window.app.setToken(${W}, ${H})"
        class="mp-token-opt ${X.tokenIdx===H?"active":""}"
        style="background:${Y.color}" title="${K0(G.label)}">
        ${E9(G.id)}
      </button>
    `).join(""),N=w9.map((G,H)=>`
      <button type="button" onclick="window.app.setColor(${W}, ${H})"
        class="mp-color-swatch ${X.colorIdx===H?"active":""}"
        style="background:${G.color}" title="${K0(G.label)}" aria-label="${K0(G.label)}"></button>
    `).join("");U.innerHTML=`
      <div class="mp-lobby-slot-top">
        <input type="text" value="${K0(X.name)}" oninput="window.app.setName(${W}, this.value)"
          placeholder="Jugador ${W+1}" class="mp-lobby-name" />
        <button type="button" onclick="window.app.toggleBot(${W})" class="mp-role-pill ${X.isBot?"":"human"}">
          ${X.isBot?"CPU":"Humano"}
        </button>
      </div>
      <div class="mp-token-picker">${q}</div>
      <div class="mp-color-picker">
        <span class="mp-color-label">Color</span>
        <div class="mp-color-dots">${N}</div>
      </div>
    `,K.appendChild(U)}}function GD(){if(qJ={},o0){if(o0.intervalId)clearInterval(o0.intervalId);if(o0.botTimer)clearTimeout(o0.botTimer);o0=null,document.getElementById("auction-modal").classList.add("hidden")}a6=null,document.getElementById("bot-offer-modal").classList.add("hidden");let J={freeParkingPot:!!document.getElementById("opt-free-parking")?.checked,auctions:!!document.getElementById("opt-auctions")?.checked,botTrades:!!document.getElementById("opt-bot-trades")?.checked,autosave:!!document.getElementById("opt-autosave")?.checked,fastBots:!!document.getElementById("opt-fast-bots")?.checked,music:!!document.getElementById("opt-music")?.checked};if(T=yE(L6.players.slice(0,L6.count),L6.startMoney,J),x6=J.music,x6)IW();else m$();if(Z0){if(Object.values(Z0.tokenMeshes).forEach(($)=>Z0.scene.remove($)),Z0.tokenMeshes={},Z0.jailCage)Z0.jailCage.visible=!1,Z0.jailAnim=null,Z0.jailSirenTimer=0}U8("INICIO","Arranca <b>Monopoly Dos Hermanas 3D</b>. Estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden"),SW(),T.players.forEach(($)=>{qJ[$.id]=$.money}),s9();let Q=w8();if(l8(`Turno de <b>${K0(Q.name)}</b> — Arrastra para rotar el tablero 3D`),G8(),i$("auto"),NJ(),Q.isBot)setTimeout(()=>s$(),g6(800))}var K1={day:{label:"Tarde",dot:"#38bdf8"},sunset:{label:"Atardecer",dot:"#fb923c"},night:{label:"Noche",dot:"#1e3a8a"},galaxy:{label:"Galaxia",dot:"#7c3aed"}};function v1(J){F1=J,Z0.setTheme(J);let Q=K1[J]||K1.day,$=document.getElementById("theme-btn-label"),Z=document.getElementById("theme-dot");if($)$.textContent=Q.label;if(Z)Z.style.background=Q.dot;["day","sunset","night","galaxy"].forEach((K)=>{let W=K===J,X=document.getElementById(`th-${K}`);if(X)X.classList.toggle("active",W);let Y=document.getElementById(`setup-th-${K}`);if(Y)Y.classList.toggle("active",W)}),hW()}function hW(){let J=document.getElementById("theme-popover"),Q=document.getElementById("menu-popover");if(J)J.classList.add("hidden");if(Q)Q.classList.add("hidden")}function FD(){let J=document.getElementById("theme-popover"),Q=document.getElementById("menu-popover");if(Q)Q.classList.add("hidden");if(J)J.classList.toggle("hidden")}function ED(){let J=document.getElementById("menu-popover"),Q=document.getElementById("theme-popover");if(Q)Q.classList.add("hidden");if(J)J.classList.toggle("hidden");s9()}var W1={auto:"Auto",overview:"Tablero",street:"Calle"},BW=["auto","overview","street"];function i$(J){h$=W1[J]?J:"auto";let Q=T?w8().pos:0;if(Z0)Z0.setCameraPreset(h$,Q);let $=document.getElementById("cam-btn-label");if($)$.textContent=W1[h$]}function DD(){let J=(BW.indexOf(h$)+1)%BW.length;i$(BW[J])}function f1(J){let Q=J!=="log",$=document.getElementById("ov-pane-players"),Z=document.getElementById("ov-pane-log"),K=document.getElementById("ov-tab-players"),W=document.getElementById("ov-tab-log");if($)$.classList.toggle("hidden",!Q);if(Z)Z.classList.toggle("hidden",Q);if(K)K.classList.toggle("active",Q);if(W)W.classList.toggle("active",!Q)}function y1(J){if(f$=typeof J==="boolean"?J:!f$,f$)f1("players");document.getElementById("mobile-drawer").classList.toggle("hidden",!f$)}function VD(){RW=!RW,document.getElementById("history-drawer").classList.toggle("hidden",!RW)}var h1="monopoly_dh_quality_v1",PW=["eco","normal","high"],kD={eco:"Eco",normal:"Normal",high:"Alto"};function s9(){let J=document.getElementById("menu-quality-badge");if(J&&Z0){let X=Z0.quality||"normal";J.textContent=kD[X]||"Normal",J.classList.toggle("on",X!=="high")}let Q=document.getElementById("menu-sound-ico"),$=document.getElementById("menu-sound-badge");if(Q)Q.innerHTML=M7?F8.soundOn:F8.soundOff;if($)$.textContent=M7?"ON":"OFF",$.classList.toggle("on",M7);let Z=document.getElementById("menu-music-badge");if(Z)Z.textContent=x6?"ON":"OFF",Z.classList.toggle("on",x6);let K=!!(T&&T.options&&T.options.fastBots),W=document.getElementById("menu-fastbots-badge");if(W)W.textContent=K?"x2":"x1",W.classList.toggle("on",K)}function LD(){if(!Z0)return;let J=(PW.indexOf(Z0.quality)+1)%PW.length,Q=PW[J];Z0.setQuality(Q);try{localStorage.setItem(h1,Q)}catch($){}s9()}function zD(){if(x6=!x6,T&&T.options)T.options.music=x6;if(x6)IW();else m$();s9()}function OD(){if(!T||!T.options)return;T.options.fastBots=!T.options.fastBots,s9(),NJ()}document.addEventListener("click",(J)=>{if(!J.target.closest(".mp-theme-wrap"))hW()});window.app={roll:D1,endTurn:n$,payJailFine:nE,useJailCard:sE,retryPayDebt:lE,bankruptcy:cE,openProps:I1,renderProps:_1,openTrade:w1,closeTrade:YD,tradeSelectPartner:(J)=>{A1(J),D9()},tradeSetMoney:(J,Q)=>{if(!R0)return;let $=J==="off"?yW():T.players[R0.partnerId],Z=Math.max(0,Math.min($.money,Math.round(Q||0)));if(J==="off")R0.offMoney=Z;else R0.reqMoney=Z;R0.error="",D9()},tradeAddMoney:(J,Q)=>{if(!R0)return;let $=J==="off"?R0.offMoney:R0.reqMoney;window.app.tradeSetMoney(J,$+Q)},tradeToggleProp:(J,Q)=>{if(!R0)return;let $=J==="off"?R0.offProps:R0.reqProps;if($.has(Q))$.delete(Q);else $.add(Q);R0.error="",D9()},tradeToggleJail:(J)=>{if(!R0)return;if(J==="off")R0.offJail=!R0.offJail;else R0.reqJail=!R0.reqJail;R0.error="",D9()},tradeBack:()=>{if(R0)R0.confirmMode=!1,D9()},proposeTrade:qD,commitTrade:S1,auctionBid:M1,auctionFold:aE,auctionSelectHuman:(J)=>{if(o0)o0.selectedHumanId=J,qQ()},acceptBotOffer:tE,declineBotOffer:eE,counterBotOffer:JD,inspect:C1,buildHouse:KD,sellHouse:WD,mortgage:XD,unmortgage:UD,openSetup:()=>{O7(),document.getElementById("setup-modal").classList.remove("hidden")},setCount:(J)=>{L6.count=J,O7()},setStartMoney:(J)=>{L6.startMoney=J,O7()},setToken:(J,Q)=>{L6.players[J].tokenIdx=Q,O7()},setColor:(J,Q)=>{L6.players[J].colorIdx=Q,O7()},setName:(J,Q)=>{L6.players[J].name=Q},toggleBot:(J)=>{L6.players[J].isBot=!L6.players[J].isBot,O7()},startNewGame:GD,continueSavedGame:HD,setTheme:v1,toggleThemeMenu:FD,toggleMainMenu:ED,closeMenus:hW,setCam:i$,cycleCam:DD,cycleQuality:LD,toggleDrawer:y1,setOverviewTab:f1,toggleHistory:VD,toggleMusic:zD,toggleFastBots:OD,toggleSound:()=>{M7=!M7,s9()}};var b1=null;try{b1=localStorage.getItem(h1)}catch(J){}Z0=new zW(document.getElementById("canvas-root"),(J)=>C1(J),b1);s9();O7();
