var vW="188",y9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},b9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fW=0,_Z=1,yW=2;var wJ=1,uQ=2,c7=3,n7=0,q6=1,J6=2,Z7=0,TJ=1,M6=2,IZ=3,wZ=4,bW=5;var s7=100,hW=101,xW=102,gW=103,pW=104,mW=200,uW=201,dW=202,lW=203,cW=204,nW=205,sW=206,iW=207,oW=208,aW=209,rW=210,tW=211,eW=212,J5=213,Q5=214,$5=0,Z5=1,K5=2,TZ=3,X5=4,W5=5,U5=6,Y5=7,q5=0,N5=1,G5=2,$9=0,SZ=1,jZ=2,vZ=3,SJ=4,fZ=5,yZ=6,bZ=7;var K7=301,h9=302,jJ=303,vJ=304,fJ=1000,dQ=1001,H5=1002,B6=1003,lQ=1004;var hZ=1005;var w6=1006,F5=1007;var i7=1008;var l6=1009,E5=1010,D5=1011,yJ=1012,xZ=1013,x9=1014,Z9=1015,K9=1016,gZ=1017,pZ=1018,X7=1020,k5=35902,V5=35899,z5=1021,R5=1022,O9=1023,W7=1026,M9=1027,L5=1028,mZ=1029,U7=1030,uZ=1031;var dZ=1033,cQ=33776,nQ=33777,sQ=33778,iQ=33779,lZ=35840,cZ=35841,nZ=35842,sZ=35843,iZ=36196,oZ=37492,aZ=37496,rZ=37488,tZ=37489,oQ=37490,eZ=37491,JK=37808,QK=37809,$K=37810,ZK=37811,KK=37812,XK=37813,WK=37814,UK=37815,YK=37816,qK=37817,NK=37818,GK=37819,HK=37820,FK=37821,EK=36492,DK=36494,kK=36495,VK=36283,zK=36284,aQ=36285,RK=36286;var LK=0,O5=1,Y7="",g9="srgb",OK="srgb-linear",MK="linear",T8="srgb";var M5=512,B5=513,P5=514,BK=515,A5=516,C5=517,PK=518,AK=519;var CK="300 es",_K=2000;function yY(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var bY={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")bY.Float16Array=Float16Array;function hY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function BJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function _5(){let J=BJ("canvas");return J.style.display="block",J}var cX={},m7=null;function PJ(...J){let Q="THREE."+J.shift();if(m7)m7("log",Q,...J);else console.log(Q,...J)}function I5(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function s0(...J){J=I5(J);let Q="THREE."+J.shift();if(m7)m7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function c0(...J){J=I5(J);let Q="THREE."+J.shift();if(m7)m7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function Q9(...J){let Q=J.join(" ");if(Q in cX)return;cX[Q]=!0,s0(...J)}function w5(J,Q,$){return new Promise(function(Z,K){function X(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(X,$);break;default:Z()}}setTimeout(X,$)})}var T5={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class X9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,X=Z.length;K<X;K++)Z[K].call(this,J);J.target=null}}}var U6=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nX=1234567,RJ=Math.PI/180,u7=180/Math.PI;function B9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(U6[J&255]+U6[J>>8&255]+U6[J>>16&255]+U6[J>>24&255]+"-"+U6[Q&255]+U6[Q>>8&255]+"-"+U6[Q>>16&15|64]+U6[Q>>24&255]+"-"+U6[$&63|128]+U6[$>>8&255]+"-"+U6[$>>16&255]+U6[$>>24&255]+U6[Z&255]+U6[Z>>8&255]+U6[Z>>16&255]+U6[Z>>24&255]).toLowerCase()}function Z8(J,Q,$){return Math.max(Q,Math.min($,J))}function IK(J,Q){return(J%Q+Q)%Q}function xY(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function gY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function LJ(J,Q,$){return(1-$)*J+$*Q}function pY(J,Q,$,Z){return LJ(J,Q,1-Math.exp(-$*Z))}function mY(J,Q=1){return Q-Math.abs(IK(J,Q*2)-Q)}function uY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function dY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function lY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function cY(J,Q){return J+Math.random()*(Q-J)}function nY(J){return J*(0.5-Math.random())}function sY(J){if(J!==void 0)nX=J;let Q=nX+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function iY(J){return J*RJ}function oY(J){return J*u7}function aY(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function rY(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function bJ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function tY(J,Q,$,Z,K){let{cos:X,sin:W}=Math,U=X($/2),Y=W($/2),q=X((Q+Z)/2),N=W((Q+Z)/2),H=X((Q-Z)/2),G=W((Q-Z)/2),F=X((Z-Q)/2),V=W((Z-Q)/2);switch(K){case"XYX":J.set(U*N,Y*H,Y*G,U*q);break;case"YZY":J.set(Y*G,U*N,Y*H,U*q);break;case"ZXZ":J.set(Y*H,Y*G,U*N,U*q);break;case"XZX":J.set(U*N,Y*V,Y*F,U*q);break;case"YXY":J.set(Y*F,U*N,Y*V,U*q);break;case"ZYZ":J.set(Y*V,Y*F,U*N,U*q);break;default:s0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function rQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=rQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function TK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=rQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var c6={DEG2RAD:RJ,RAD2DEG:u7,generateUUID:B9,clamp:Z8,euclideanModulo:IK,mapLinear:xY,inverseLerp:gY,lerp:LJ,damp:pY,pingpong:mY,smoothstep:uY,smootherstep:dY,randInt:lY,randFloat:cY,randFloatSpread:nY,seededRandom:sY,degToRad:iY,radToDeg:oY,isPowerOfTwo:aY,ceilPowerOfTwo:rY,floorPowerOfTwo:bJ,setQuaternionFromProperEuler:tY,normalize:TK,denormalize:wK};class a{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=Z8(this.x,J.x,Q.x),this.y=Z8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=Z8(this.x,J,Q),this.y=Z8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(Z8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(Z8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,X=this.y-J.y;return this.x=K*$-X*Z+J.x,this.y=K*Z+X*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class T6{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,X,W){let U=$[Z+0],Y=$[Z+1],q=$[Z+2],N=$[Z+3],H=K[X+0],G=K[X+1],F=K[X+2],V=K[X+3];if(N!==V||U!==H||Y!==G||q!==F){let L=U*H+Y*G+q*F+N*V;if(L<0)H=-H,G=-G,F=-F,V=-V,L=-L;let D=1-W;if(L<0.9995){let E=Math.acos(L),M=Math.sin(E);D=Math.sin(D*E)/M,W=Math.sin(W*E)/M,U=U*D+H*W,Y=Y*D+G*W,q=q*D+F*W,N=N*D+V*W}else{U=U*D+H*W,Y=Y*D+G*W,q=q*D+F*W,N=N*D+V*W;let E=1/Math.sqrt(U*U+Y*Y+q*q+N*N);U*=E,Y*=E,q*=E,N*=E}}J[Q]=U,J[Q+1]=Y,J[Q+2]=q,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,Z,K,X){let W=$[Z],U=$[Z+1],Y=$[Z+2],q=$[Z+3],N=K[X],H=K[X+1],G=K[X+2],F=K[X+3];return J[Q]=W*F+q*N+U*G-Y*H,J[Q+1]=U*F+q*H+Y*N-W*G,J[Q+2]=Y*F+q*G+W*H-U*N,J[Q+3]=q*F-W*N-U*H-Y*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:X}=J,W=Math.cos,U=Math.sin,Y=W($/2),q=W(Z/2),N=W(K/2),H=U($/2),G=U(Z/2),F=U(K/2);switch(X){case"XYZ":this._x=H*q*N+Y*G*F,this._y=Y*G*N-H*q*F,this._z=Y*q*F+H*G*N,this._w=Y*q*N-H*G*F;break;case"YXZ":this._x=H*q*N+Y*G*F,this._y=Y*G*N-H*q*F,this._z=Y*q*F-H*G*N,this._w=Y*q*N+H*G*F;break;case"ZXY":this._x=H*q*N-Y*G*F,this._y=Y*G*N+H*q*F,this._z=Y*q*F+H*G*N,this._w=Y*q*N-H*G*F;break;case"ZYX":this._x=H*q*N-Y*G*F,this._y=Y*G*N+H*q*F,this._z=Y*q*F-H*G*N,this._w=Y*q*N+H*G*F;break;case"YZX":this._x=H*q*N+Y*G*F,this._y=Y*G*N+H*q*F,this._z=Y*q*F-H*G*N,this._w=Y*q*N-H*G*F;break;case"XZY":this._x=H*q*N-Y*G*F,this._y=Y*G*N-H*q*F,this._z=Y*q*F+H*G*N,this._w=Y*q*N+H*G*F;break;default:s0("Quaternion: .setFromEuler() encountered an unknown order: "+X)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],X=Q[1],W=Q[5],U=Q[9],Y=Q[2],q=Q[6],N=Q[10],H=$+W+N;if(H>0){let G=0.5/Math.sqrt(H+1);this._w=0.25/G,this._x=(q-U)*G,this._y=(K-Y)*G,this._z=(X-Z)*G}else if($>W&&$>N){let G=2*Math.sqrt(1+$-W-N);this._w=(q-U)/G,this._x=0.25*G,this._y=(Z+X)/G,this._z=(K+Y)/G}else if(W>N){let G=2*Math.sqrt(1+W-$-N);this._w=(K-Y)/G,this._x=(Z+X)/G,this._y=0.25*G,this._z=(U+q)/G}else{let G=2*Math.sqrt(1+N-$-W);this._w=(X-Z)/G,this._x=(K+Y)/G,this._y=(U+q)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(Z8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:X}=J,W=Q._x,U=Q._y,Y=Q._z,q=Q._w;return this._x=$*q+X*W+Z*Y-K*U,this._y=Z*q+X*U+K*W-$*Y,this._z=K*q+X*Y+$*U-Z*W,this._w=X*q-$*W-Z*U-K*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:X}=J,W=this.dot(J);if(W<0)$=-$,Z=-Z,K=-K,X=-X,W=-W;let U=1-Q;if(W<0.9995){let Y=Math.acos(W),q=Math.sin(Y);U=Math.sin(U*Y)/q,Q=Math.sin(Q*Y)/q,this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+X*Q,this._onChangeCallback()}else this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+X*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(sX.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(sX.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,X=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*X,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*X,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*X,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,X=J.y,W=J.z,U=J.w,Y=2*(X*Z-W*$),q=2*(W*Q-K*Z),N=2*(K*$-X*Q);return this.x=Q+U*Y+X*N-W*q,this.y=$+U*q+W*Y-K*N,this.z=Z+U*N+K*q-X*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=Z8(this.x,J.x,Q.x),this.y=Z8(this.y,J.y,Q.y),this.z=Z8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=Z8(this.x,J,Q),this.y=Z8(this.y,J,Q),this.z=Z8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(Z8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,X=Q.x,W=Q.y,U=Q.z;return this.x=Z*U-K*W,this.y=K*X-$*U,this.z=$*W-Z*X,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return a$.copy(this).projectOnVector(J),this.sub(a$)}reflect(J){return this.sub(a$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(Z8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var a$=new C,sX=new T6;class J8{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,X,W,U,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,X,W,U,Y)}set(J,Q,$,Z,K,X,W,U,Y){let q=this.elements;return q[0]=J,q[1]=Z,q[2]=W,q[3]=Q,q[4]=K,q[5]=U,q[6]=$,q[7]=X,q[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,X=$[0],W=$[3],U=$[6],Y=$[1],q=$[4],N=$[7],H=$[2],G=$[5],F=$[8],V=Z[0],L=Z[3],D=Z[6],E=Z[1],M=Z[4],B=Z[7],P=Z[2],I=Z[5],T=Z[8];return K[0]=X*V+W*E+U*P,K[3]=X*L+W*M+U*I,K[6]=X*D+W*B+U*T,K[1]=Y*V+q*E+N*P,K[4]=Y*L+q*M+N*I,K[7]=Y*D+q*B+N*T,K[2]=H*V+G*E+F*P,K[5]=H*L+G*M+F*I,K[8]=H*D+G*B+F*T,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],X=J[4],W=J[5],U=J[6],Y=J[7],q=J[8];return Q*X*q-Q*W*Y-$*K*q+$*W*U+Z*K*Y-Z*X*U}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],X=J[4],W=J[5],U=J[6],Y=J[7],q=J[8],N=q*X-W*Y,H=W*U-q*K,G=Y*K-X*U,F=Q*N+$*H+Z*G;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/F;return J[0]=N*V,J[1]=(Z*Y-q*$)*V,J[2]=(W*$-Z*X)*V,J[3]=H*V,J[4]=(q*Q-Z*U)*V,J[5]=(Z*K-W*Q)*V,J[6]=G*V,J[7]=($*U-Y*Q)*V,J[8]=(X*Q-$*K)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,X,W){let U=Math.cos(K),Y=Math.sin(K);return this.set($*U,$*Y,-$*(U*X+Y*W)+X+J,-Z*Y,Z*U,-Z*(-Y*X+U*W)+W+Q,0,0,1),this}scale(J,Q){return Q9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(r$.makeScale(J,Q)),this}rotate(J){return Q9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(r$.makeRotation(-J)),this}translate(J,Q){return Q9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(r$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var r$=new J8,iX=new J8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),oX=new J8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function eY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,X,W){if(this.enabled===!1||X===W||!X||!W)return K;if(this.spaces[X].transfer==="srgb")K.r=L9(K.r),K.g=L9(K.g),K.b=L9(K.b);if(this.spaces[X].primaries!==this.spaces[W].primaries)K.applyMatrix3(this.spaces[X].toXYZ),K.applyMatrix3(this.spaces[W].fromXYZ);if(this.spaces[W].transfer==="srgb")K.r=p7(K.r),K.g=p7(K.g),K.b=p7(K.b);return K},workingToColorSpace:function(K,X){return this.convert(K,this.workingColorSpace,X)},colorSpaceToWorking:function(K,X){return this.convert(K,X,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,X=this.workingColorSpace){return K.fromArray(this.spaces[X].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,X,W){return K.copy(this.spaces[W].fromXYZ).multiply(this.spaces[X].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:iX,fromXYZ:oX,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:iX,fromXYZ:oX,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var D8=eY();function L9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function p7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var M7;class SK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(M7===void 0)M7=BJ("canvas");M7.width=J.width,M7.height=J.height;let Z=M7.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=M7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=BJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let X=0;X<K.length;X++)K[X]=L9(K[X]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(L9(Q[$]/255)*255);else Q[$]=L9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return s0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var J1=0;class hJ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=B9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let X=0,W=Z.length;X<W;X++)if(Z[X].isDataTexture)K.push(t$(Z[X].image));else K.push(t$(Z[X]))}else K=t$(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function t$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return SK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return s0("Texture: Unable to serialize Texture."),{}}var Q1=0,e$=new C;class Q6 extends X9{constructor(J=Q6.DEFAULT_IMAGE,Q=Q6.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,X=1008,W=1023,U=1009,Y=Q6.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=B9(),this.name="",this.source=new hJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=X,this.anisotropy=Y,this.format=W,this.internalFormat=null,this.type=U,this.offset=new a(0,0),this.repeat=new a(1,1),this.center=new a(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J8,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(e$).x}get height(){return this.source.getSize(e$).y}get depth(){return this.source.getSize(e$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){s0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){s0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}Q6.DEFAULT_IMAGE=null;Q6.DEFAULT_MAPPING=300;Q6.DEFAULT_ANISOTROPY=1;class v8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,X=J.elements;return this.x=X[0]*Q+X[4]*$+X[8]*Z+X[12]*K,this.y=X[1]*Q+X[5]*$+X[9]*Z+X[13]*K,this.z=X[2]*Q+X[6]*$+X[10]*Z+X[14]*K,this.w=X[3]*Q+X[7]*$+X[11]*Z+X[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=Z8(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,X=0.01,W=0.1,U=J.elements,Y=U[0],q=U[4],N=U[8],H=U[1],G=U[5],F=U[9],V=U[2],L=U[6],D=U[10];if(Math.abs(q-H)<0.01&&Math.abs(N-V)<0.01&&Math.abs(F-L)<0.01){if(Math.abs(q+H)<0.1&&Math.abs(N+V)<0.1&&Math.abs(F+L)<0.1&&Math.abs(Y+G+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let M=(Y+1)/2,B=(G+1)/2,P=(D+1)/2,I=(q+H)/4,T=(N+V)/4,k=(F+L)/4;if(M>B&&M>P)if(M<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(M),Z=I/$,K=T/$;else if(B>P)if(B<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(B),$=I/Z,K=k/Z;else if(P<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(P),$=T/K,Z=k/K;return this.set($,Z,K,Q),this}let E=Math.sqrt((L-F)*(L-F)+(N-V)*(N-V)+(H-q)*(H-q));if(Math.abs(E)<0.001)E=1;return this.x=(L-F)/E,this.y=(N-V)/E,this.z=(H-q)/E,this.w=Math.acos((Y+G+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=Z8(this.x,J.x,Q.x),this.y=Z8(this.y,J.y,Q.y),this.z=Z8(this.z,J.z,Q.z),this.w=Z8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=Z8(this.x,J,Q),this.y=Z8(this.y,J,Q),this.z=Z8(this.z,J,Q),this.w=Z8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(Z8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jK extends X9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new v8(0,0,J,Q),this.scissorTest=!1,this.viewport=new v8(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new Q6({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,X=this.textures.length;K<X;K++){let W=this.textures[K],U=W.images?W.images[0]:W.image;if(U.width=J,U.height=Q,U.depth=$,W.isData3DTexture!==!0)W.isArrayTexture=U.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new hJ(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class S6 extends jK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class tQ extends Q6{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class vK extends Q6{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class M8{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,X,W,U,Y,q,N,H,G,F,V,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,X,W,U,Y,q,N,H,G,F,V,L)}set(J,Q,$,Z,K,X,W,U,Y,q,N,H,G,F,V,L){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=Z,D[1]=K,D[5]=X,D[9]=W,D[13]=U,D[2]=Y,D[6]=q,D[10]=N,D[14]=H,D[3]=G,D[7]=F,D[11]=V,D[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new M8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/B7.setFromMatrixColumn(J,0).length(),K=1/B7.setFromMatrixColumn(J,1).length(),X=1/B7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*X,Q[9]=$[9]*X,Q[10]=$[10]*X,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,X=Math.cos($),W=Math.sin($),U=Math.cos(Z),Y=Math.sin(Z),q=Math.cos(K),N=Math.sin(K);if(J.order==="XYZ"){let H=X*q,G=X*N,F=W*q,V=W*N;Q[0]=U*q,Q[4]=-U*N,Q[8]=Y,Q[1]=G+F*Y,Q[5]=H-V*Y,Q[9]=-W*U,Q[2]=V-H*Y,Q[6]=F+G*Y,Q[10]=X*U}else if(J.order==="YXZ"){let H=U*q,G=U*N,F=Y*q,V=Y*N;Q[0]=H+V*W,Q[4]=F*W-G,Q[8]=X*Y,Q[1]=X*N,Q[5]=X*q,Q[9]=-W,Q[2]=G*W-F,Q[6]=V+H*W,Q[10]=X*U}else if(J.order==="ZXY"){let H=U*q,G=U*N,F=Y*q,V=Y*N;Q[0]=H-V*W,Q[4]=-X*N,Q[8]=F+G*W,Q[1]=G+F*W,Q[5]=X*q,Q[9]=V-H*W,Q[2]=-X*Y,Q[6]=W,Q[10]=X*U}else if(J.order==="ZYX"){let H=X*q,G=X*N,F=W*q,V=W*N;Q[0]=U*q,Q[4]=F*Y-G,Q[8]=H*Y+V,Q[1]=U*N,Q[5]=V*Y+H,Q[9]=G*Y-F,Q[2]=-Y,Q[6]=W*U,Q[10]=X*U}else if(J.order==="YZX"){let H=X*U,G=X*Y,F=W*U,V=W*Y;Q[0]=U*q,Q[4]=V-H*N,Q[8]=F*N+G,Q[1]=N,Q[5]=X*q,Q[9]=-W*q,Q[2]=-Y*q,Q[6]=G*N+F,Q[10]=H-V*N}else if(J.order==="XZY"){let H=X*U,G=X*Y,F=W*U,V=W*Y;Q[0]=U*q,Q[4]=-N,Q[8]=Y*q,Q[1]=H*N+V,Q[5]=X*q,Q[9]=G*N-F,Q[2]=F*N-G,Q[6]=W*q,Q[10]=V*N+H}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose($1,J,Z1)}lookAt(J,Q,$){let Z=this.elements;if(L6.subVectors(J,Q),L6.lengthSq()===0)L6.z=1;if(L6.normalize(),S9.crossVectors($,L6),S9.lengthSq()===0){if(Math.abs($.z)===1)L6.x+=0.0001;else L6.z+=0.0001;L6.normalize(),S9.crossVectors($,L6)}return S9.normalize(),YQ.crossVectors(L6,S9),Z[0]=S9.x,Z[4]=YQ.x,Z[8]=L6.x,Z[1]=S9.y,Z[5]=YQ.y,Z[9]=L6.y,Z[2]=S9.z,Z[6]=YQ.z,Z[10]=L6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,X=$[0],W=$[4],U=$[8],Y=$[12],q=$[1],N=$[5],H=$[9],G=$[13],F=$[2],V=$[6],L=$[10],D=$[14],E=$[3],M=$[7],B=$[11],P=$[15],I=Z[0],T=Z[4],k=Z[8],O=Z[12],j=Z[1],A=Z[5],w=Z[9],b=Z[13],f=Z[2],y=Z[6],p=Z[10],u=Z[14],g=Z[3],i=Z[7],m=Z[11],n=Z[15];return K[0]=X*I+W*j+U*f+Y*g,K[4]=X*T+W*A+U*y+Y*i,K[8]=X*k+W*w+U*p+Y*m,K[12]=X*O+W*b+U*u+Y*n,K[1]=q*I+N*j+H*f+G*g,K[5]=q*T+N*A+H*y+G*i,K[9]=q*k+N*w+H*p+G*m,K[13]=q*O+N*b+H*u+G*n,K[2]=F*I+V*j+L*f+D*g,K[6]=F*T+V*A+L*y+D*i,K[10]=F*k+V*w+L*p+D*m,K[14]=F*O+V*b+L*u+D*n,K[3]=E*I+M*j+B*f+P*g,K[7]=E*T+M*A+B*y+P*i,K[11]=E*k+M*w+B*p+P*m,K[15]=E*O+M*b+B*u+P*n,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],X=J[1],W=J[5],U=J[9],Y=J[13],q=J[2],N=J[6],H=J[10],G=J[14],F=J[3],V=J[7],L=J[11],D=J[15],E=U*G-Y*H,M=W*G-Y*N,B=W*H-U*N,P=X*G-Y*q,I=X*H-U*q,T=X*N-W*q;return Q*(V*E-L*M+D*B)-$*(F*E-L*P+D*I)+Z*(F*M-V*P+D*T)-K*(F*B-V*I+L*T)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],X=J[5],W=J[9],U=J[2],Y=J[6],q=J[10];return Q*(X*q-W*Y)-$*(K*q-W*U)+Z*(K*Y-X*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],X=J[4],W=J[5],U=J[6],Y=J[7],q=J[8],N=J[9],H=J[10],G=J[11],F=J[12],V=J[13],L=J[14],D=J[15],E=Q*W-$*X,M=Q*U-Z*X,B=Q*Y-K*X,P=$*U-Z*W,I=$*Y-K*W,T=Z*Y-K*U,k=q*V-N*F,O=q*L-H*F,j=q*D-G*F,A=N*L-H*V,w=N*D-G*V,b=H*D-G*L,f=E*b-M*w+B*A+P*j-I*O+T*k;if(f===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/f;return J[0]=(W*b-U*w+Y*A)*y,J[1]=(Z*w-$*b-K*A)*y,J[2]=(V*T-L*I+D*P)*y,J[3]=(H*I-N*T-G*P)*y,J[4]=(U*j-X*b-Y*O)*y,J[5]=(Q*b-Z*j+K*O)*y,J[6]=(L*B-F*T-D*M)*y,J[7]=(q*T-H*B+G*M)*y,J[8]=(X*w-W*j+Y*k)*y,J[9]=($*j-Q*w-K*k)*y,J[10]=(F*I-V*B+D*E)*y,J[11]=(N*B-q*I-G*E)*y,J[12]=(W*O-X*A-U*k)*y,J[13]=(Q*A-$*O+Z*k)*y,J[14]=(V*M-F*P-L*E)*y,J[15]=(q*P-N*M+H*E)*y,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,X=J.x,W=J.y,U=J.z,Y=K*X,q=K*W;return this.set(Y*X+$,Y*W-Z*U,Y*U+Z*W,0,Y*W+Z*U,q*W+$,q*U-Z*X,0,Y*U-Z*W,q*U+Z*X,K*U*U+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,X){return this.set(1,$,K,0,J,1,X,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,X=Q._y,W=Q._z,U=Q._w,Y=K+K,q=X+X,N=W+W,H=K*Y,G=K*q,F=K*N,V=X*q,L=X*N,D=W*N,E=U*Y,M=U*q,B=U*N,P=$.x,I=$.y,T=$.z;return Z[0]=(1-(V+D))*P,Z[1]=(G+B)*P,Z[2]=(F-M)*P,Z[3]=0,Z[4]=(G-B)*I,Z[5]=(1-(H+D))*I,Z[6]=(L+E)*I,Z[7]=0,Z[8]=(F+M)*T,Z[9]=(L-E)*T,Z[10]=(1-(H+V))*T,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let X=B7.set(Z[0],Z[1],Z[2]).length(),W=B7.set(Z[4],Z[5],Z[6]).length(),U=B7.set(Z[8],Z[9],Z[10]).length();if(K<0)X=-X;p6.copy(this);let Y=1/X,q=1/W,N=1/U;return p6.elements[0]*=Y,p6.elements[1]*=Y,p6.elements[2]*=Y,p6.elements[4]*=q,p6.elements[5]*=q,p6.elements[6]*=q,p6.elements[8]*=N,p6.elements[9]*=N,p6.elements[10]*=N,Q.setFromRotationMatrix(p6),$.x=X,$.y=W,$.z=U,this}makePerspective(J,Q,$,Z,K,X,W=2000,U=!1){let Y=this.elements,q=2*K/(Q-J),N=2*K/($-Z),H=(Q+J)/(Q-J),G=($+Z)/($-Z),F,V;if(U)F=K/(X-K),V=X*K/(X-K);else if(W===2000)F=-(X+K)/(X-K),V=-2*X*K/(X-K);else if(W===2001)F=-X/(X-K),V=-X*K/(X-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return Y[0]=q,Y[4]=0,Y[8]=H,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=G,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=V,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,Z,K,X,W=2000,U=!1){let Y=this.elements,q=2/(Q-J),N=2/($-Z),H=-(Q+J)/(Q-J),G=-($+Z)/($-Z),F,V;if(U)F=1/(X-K),V=X/(X-K);else if(W===2000)F=-2/(X-K),V=-(X+K)/(X-K);else if(W===2001)F=-1/(X-K),V=-K/(X-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return Y[0]=q,Y[4]=0,Y[8]=0,Y[12]=H,Y[1]=0,Y[5]=N,Y[9]=0,Y[13]=G,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=V,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var B7=new C,p6=new M8,$1=new C(0,0,0),Z1=new C(1,1,1),S9=new C,YQ=new C,L6=new C,aX=new M8,rX=new T6;class t8{constructor(J=0,Q=0,$=0,Z=t8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],X=Z[4],W=Z[8],U=Z[1],Y=Z[5],q=Z[9],N=Z[2],H=Z[6],G=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(Z8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-q,G),this._z=Math.atan2(-X,K);else this._x=Math.atan2(H,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Z8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(W,G),this._z=Math.atan2(U,Y);else this._y=Math.atan2(-N,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(Z8(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(-N,G),this._z=Math.atan2(-X,Y);else this._y=0,this._z=Math.atan2(U,K);break;case"ZYX":if(this._y=Math.asin(-Z8(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(H,G),this._z=Math.atan2(U,K);else this._x=0,this._z=Math.atan2(-X,Y);break;case"YZX":if(this._z=Math.asin(Z8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-q,Y),this._y=Math.atan2(-N,K);else this._x=0,this._y=Math.atan2(W,G);break;case"XZY":if(this._z=Math.asin(-Z8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(H,Y),this._y=Math.atan2(W,K);else this._x=Math.atan2(-q,G),this._y=0;break;default:s0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return aX.makeRotationFromQuaternion(J),this.setFromRotationMatrix(aX,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return rX.setFromEuler(this),this.setFromQuaternion(rX,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}t8.DEFAULT_ORDER="XYZ";class xJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var K1=0,tX=new C,P7=new T6,D9=new M8,qQ=new C,qJ=new C,X1=new C,W1=new T6,eX=new C(1,0,0),JW=new C(0,1,0),QW=new C(0,0,1),$W={type:"added"},U1={type:"removed"},A7={type:"childadded",child:null},JZ={type:"childremoved",child:null},QZ=!0,$Z=!0;class e8 extends X9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=B9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e8.DEFAULT_UP.clone();let J=new C,Q=new t8,$=new T6,Z=new C(1,1,1);function K(){$.setFromEuler(Q,!1)}function X(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(X),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new M8},normalMatrix:{value:new J8}}),this.matrix=new M8,this.matrixWorld=new M8,this.matrixAutoUpdate=QZ,this.matrixWorldAutoUpdate=$Z,this.matrixWorldNeedsUpdate=!1,this.layers=new xJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return P7.setFromAxisAngle(J,Q),this.quaternion.multiply(P7),this}rotateOnWorldAxis(J,Q){return P7.setFromAxisAngle(J,Q),this.quaternion.premultiply(P7),this}rotateX(J){return this.rotateOnAxis(eX,J)}rotateY(J){return this.rotateOnAxis(JW,J)}rotateZ(J){return this.rotateOnAxis(QW,J)}translateOnAxis(J,Q){return tX.copy(J).applyQuaternion(this.quaternion),this.position.add(tX.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(eX,J)}translateY(J){return this.translateOnAxis(JW,J)}translateZ(J){return this.translateOnAxis(QW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(D9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)qQ.copy(J);else qQ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),qJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)D9.lookAt(qJ,qQ,this.up);else D9.lookAt(qQ,qJ,this.up);if(this.quaternion.setFromRotationMatrix(D9),Z)D9.extractRotation(Z.matrixWorld),P7.setFromRotationMatrix(D9),this.quaternion.premultiply(P7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return c0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent($W),A7.child=J,this.dispatchEvent(A7),A7.child=null;else c0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(U1),JZ.child=J,this.dispatchEvent(JZ),JZ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),D9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),D9.multiply(J.parent.matrixWorld);return J.applyMatrix4(D9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent($W),A7.child=J,this.dispatchEvent(A7),A7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let X=this.children[$].getObjectByProperty(J,Q);if(X!==void 0)return X}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,X=Z.length;K<X;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qJ,J,X1),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qJ,W1,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let X=0,W=K.length;X<W;X++)K[X].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((W)=>({...W,boundingBox:W.boundingBox?W.boundingBox.toJSON():void 0,boundingSphere:W.boundingSphere?W.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((W)=>({...W})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(W,U){if(W[U.uuid]===void 0)W[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let U=W.shapes;if(Array.isArray(U))for(let Y=0,q=U.length;Y<q;Y++){let N=U[Y];K(J.shapes,N)}else K(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let U=0,Y=this.material.length;U<Y;U++)W.push(K(J.materials,this.material[U]));Z.material=W}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let W=0;W<this.children.length;W++)Z.children.push(this.children[W].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let W=0;W<this.animations.length;W++){let U=this.animations[W];Z.animations.push(K(J.animations,U))}}if(Q){let W=X(J.geometries),U=X(J.materials),Y=X(J.textures),q=X(J.images),N=X(J.shapes),H=X(J.skeletons),G=X(J.animations),F=X(J.nodes);if(W.length>0)$.geometries=W;if(U.length>0)$.materials=U;if(Y.length>0)$.textures=Y;if(q.length>0)$.images=q;if(N.length>0)$.shapes=N;if(H.length>0)$.skeletons=H;if(G.length>0)$.animations=G;if(F.length>0)$.nodes=F}return $.object=Z,$;function X(W){let U=[];for(let Y in W){let q=W[Y];delete q.metadata,U.push(q)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Q9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),QZ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){Q9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),QZ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Q9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$Z}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){Q9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$Z=J}}e8.DEFAULT_UP=new C(0,1,0);class t0 extends e8{constructor(){super();this.isGroup=!0,this.type="Group"}}var Y1={type:"move"};class gJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new t0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new t0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new t0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,X=null,W=this._targetRay,U=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){X=!0;for(let V of J.hand.values()){let L=Q.getJointPose(V,$),D=this._getHandJoint(Y,V);if(L!==null)D.matrix.fromArray(L.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=L.radius;D.visible=L!==null}let q=Y.joints["index-finger-tip"],N=Y.joints["thumb-tip"],H=q.position.distanceTo(N.position),G=0.02,F=0.005;if(Y.inputState.pinching&&H>G+F)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&H<=G-F)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,K.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(K.linearVelocity);else U.hasLinearVelocity=!1;if(K.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(K.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(W!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(Y1)}}}if(W!==null)W.visible=Z!==null;if(U!==null)U.visible=K!==null;if(Y!==null)Y.visible=X!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new t0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var S5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},m6={h:0,s:0,l:0},o9={h:0,s:0,l:0};function ZZ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class e0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,D8.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=D8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,D8.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=D8.workingColorSpace){if(J=IK(J,1),Q=Z8(Q,0,1),$=Z8($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,X=2*$-K;this.r=ZZ(X,K,J+0.3333333333333333),this.g=ZZ(X,K,J),this.b=ZZ(X,K,J-0.3333333333333333)}return D8.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)s0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,X=Z[1],W=Z[2];switch(X){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:s0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],X=K.length;if(X===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(X===6)return this.setHex(parseInt(K,16),Q);else s0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=S5[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else s0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=L9(J.r),this.g=L9(J.g),this.b=L9(J.b),this}copyLinearToSRGB(J){return this.r=p7(J.r),this.g=p7(J.g),this.b=p7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return D8.workingToColorSpace(Y6.copy(this),J),Math.round(Z8(Y6.r*255,0,255))*65536+Math.round(Z8(Y6.g*255,0,255))*256+Math.round(Z8(Y6.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=D8.workingColorSpace){D8.workingToColorSpace(Y6.copy(this),Q);let{r:$,g:Z,b:K}=Y6,X=Math.max($,Z,K),W=Math.min($,Z,K),U,Y,q=(W+X)/2;if(W===X)U=0,Y=0;else{let N=X-W;switch(Y=q<=0.5?N/(X+W):N/(2-X-W),X){case $:U=(Z-K)/N+(Z<K?6:0);break;case Z:U=(K-$)/N+2;break;case K:U=($-Z)/N+4;break}U/=6}return J.h=U,J.s=Y,J.l=q,J}getRGB(J,Q=D8.workingColorSpace){return D8.workingToColorSpace(Y6.copy(this),Q),J.r=Y6.r,J.g=Y6.g,J.b=Y6.b,J}getStyle(J="srgb"){D8.workingToColorSpace(Y6.copy(this),J);let{r:Q,g:$,b:Z}=Y6;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(m6),this.setHSL(m6.h+J,m6.s+Q,m6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(m6),J.getHSL(o9),m6.s===0)m6.h=o9.h;if(o9.s===0)o9.h=m6.h;let $=LJ(m6.h,o9.h,Q),Z=LJ(m6.s,o9.s,Q),K=LJ(m6.l,o9.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Y6=new e0;e0.NAMES=S5;class o7 extends e8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new t8,this.environmentIntensity=1,this.environmentRotation=new t8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var u6=new C,k9=new C,KZ=new C,V9=new C,C7=new C,_7=new C,ZW=new C,XZ=new C,WZ=new C,UZ=new C,YZ=new v8,qZ=new v8,NZ=new v8;class J9{constructor(J=new C,Q=new C,$=new C){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),u6.subVectors(J,Q),Z.cross(u6);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){u6.subVectors(Z,Q),k9.subVectors($,Q),KZ.subVectors(J,Q);let X=u6.dot(u6),W=u6.dot(k9),U=u6.dot(KZ),Y=k9.dot(k9),q=k9.dot(KZ),N=X*Y-W*W;if(N===0)return K.set(0,0,0),null;let H=1/N,G=(Y*U-W*q)*H,F=(X*q-W*U)*H;return K.set(1-G-F,F,G)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,V9)===null)return!1;return V9.x>=0&&V9.y>=0&&V9.x+V9.y<=1}static getInterpolation(J,Q,$,Z,K,X,W,U){if(this.getBarycoord(J,Q,$,Z,V9)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(K,V9.x),U.addScaledVector(X,V9.y),U.addScaledVector(W,V9.z),U}static getInterpolatedAttribute(J,Q,$,Z,K,X){return YZ.setScalar(0),qZ.setScalar(0),NZ.setScalar(0),YZ.fromBufferAttribute(J,Q),qZ.fromBufferAttribute(J,$),NZ.fromBufferAttribute(J,Z),X.setScalar(0),X.addScaledVector(YZ,K.x),X.addScaledVector(qZ,K.y),X.addScaledVector(NZ,K.z),X}static isFrontFacing(J,Q,$,Z){return u6.subVectors($,Q),k9.subVectors(J,Q),u6.cross(k9).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return u6.subVectors(this.c,this.b),k9.subVectors(this.a,this.b),u6.cross(k9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return J9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return J9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return J9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return J9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return J9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,X,W;C7.subVectors(Z,$),_7.subVectors(K,$),XZ.subVectors(J,$);let U=C7.dot(XZ),Y=_7.dot(XZ);if(U<=0&&Y<=0)return Q.copy($);WZ.subVectors(J,Z);let q=C7.dot(WZ),N=_7.dot(WZ);if(q>=0&&N<=q)return Q.copy(Z);let H=U*N-q*Y;if(H<=0&&U>=0&&q<=0&&U-q>0)return X=U/(U-q),Q.copy($).addScaledVector(C7,X);UZ.subVectors(J,K);let G=C7.dot(UZ),F=_7.dot(UZ);if(F>=0&&G<=F)return Q.copy(K);let V=G*Y-U*F;if(V<=0&&Y>=0&&F<=0)return W=Y/(Y-F),Q.copy($).addScaledVector(_7,W);let L=q*F-G*N;if(L<=0&&N-q>=0&&G-F>=0)return ZW.subVectors(K,Z),W=(N-q)/(N-q+(G-F)),Q.copy(Z).addScaledVector(ZW,W);let D=1/(L+V+H);return X=V*D,W=H*D,Q.copy($).addScaledVector(C7,X).addScaledVector(_7,W)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class P9{constructor(J=new C(1/0,1/0,1/0),Q=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(d6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(d6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=d6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let X=0,W=K.count;X<W;X++){if(J.isMesh===!0)J.getVertexPosition(X,d6);else d6.fromBufferAttribute(K,X);d6.applyMatrix4(J.matrixWorld),this.expandByPoint(d6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();NQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();NQ.copy($.boundingBox)}NQ.applyMatrix4(J.matrixWorld),this.union(NQ)}}let Z=J.children;for(let K=0,X=Z.length;K<X;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,d6),d6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(NJ),GQ.subVectors(this.max,NJ),I7.subVectors(J.a,NJ),w7.subVectors(J.b,NJ),T7.subVectors(J.c,NJ),!GZ(q1,I7,w7,T7,GQ))return!1;j9.subVectors(w7,I7),v9.subVectors(T7,w7),a9.subVectors(I7,T7);let Q=[0,-j9.z,j9.y,0,-v9.z,v9.y,0,-a9.z,a9.y,j9.z,0,-j9.x,v9.z,0,-v9.x,a9.z,0,-a9.x,-j9.y,j9.x,0,-v9.y,v9.x,0,-a9.y,a9.x,0];if(!GZ(Q,I7,w7,T7,GQ))return!1;return HQ.crossVectors(j9,v9),Q=[HQ.x,HQ.y,HQ.z],GZ(Q,I7,w7,T7,GQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,d6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(d6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return z9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),z9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),z9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),z9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),z9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),z9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),z9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),z9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(z9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var z9=[new C,new C,new C,new C,new C,new C,new C,new C],d6=new C,NQ=new P9,I7=new C,w7=new C,T7=new C,j9=new C,v9=new C,a9=new C,NJ=new C,GQ=new C,HQ=new C,r9=new C,q1=[1,0,0,0,1,0,0,0,1];function GZ(J,Q,$,Z,K){for(let X=0,W=J.length-3;X<=W;X+=3){r9.fromArray(J,X);let U=K.x*Math.abs(r9.x)+K.y*Math.abs(r9.y)+K.z*Math.abs(r9.z),Y=Q.dot(r9),q=$.dot(r9),N=Z.dot(r9);if(Math.max(-Math.max(Y,q,N),Math.min(Y,q,N))>U)return!1}return!0}var p8=new C,FQ=new a,N1=0;class D6 extends X9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N1++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?rQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)FQ.fromBufferAttribute(this,Q),FQ.applyMatrix3(J),this.setXY(Q,FQ.x,FQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)p8.fromBufferAttribute(this,Q),p8.applyMatrix3(J),this.setXYZ(Q,p8.x,p8.y,p8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)p8.fromBufferAttribute(this,Q),p8.applyMatrix4(J),this.setXYZ(Q,p8.x,p8.y,p8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)p8.fromBufferAttribute(this,Q),p8.applyNormalMatrix(J),this.setXYZ(Q,p8.x,p8.y,p8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)p8.fromBufferAttribute(this,Q),p8.transformDirection(J),this.setXYZ(Q,p8.x,p8.y,p8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):wK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):TK(J,this.array)}}class eQ extends D6{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class J$ extends D6{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class z8 extends D6{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var G1=new P9,GJ=new C,HZ=new C;class p9{constructor(J=new C,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else G1.setFromPoints(J).getCenter($);let Z=0;for(let K=0,X=J.length;K<X;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;GJ.subVectors(J,this.center);let Q=GJ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(GJ,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else HZ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(GJ.copy(J.center).add(HZ)),this.expandByPoint(GJ.copy(J.center).sub(HZ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var H1=0,_6=new M8,FZ=new e8,S7=new C,O6=new P9,HJ=new P9,t6=new C,EQ=new C,DQ=new C;class m8 extends X9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=B9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((yY(J))?J$:eQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new J8().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return _6.makeRotationFromQuaternion(J),this.applyMatrix4(_6),this}rotateX(J){return _6.makeRotationX(J),this.applyMatrix4(_6),this}rotateY(J){return _6.makeRotationY(J),this.applyMatrix4(_6),this}rotateZ(J){return _6.makeRotationZ(J),this.applyMatrix4(_6),this}translate(J,Q,$){return _6.makeTranslation(J,Q,$),this.applyMatrix4(_6),this}scale(J,Q,$){return _6.makeScale(J,Q,$),this.applyMatrix4(_6),this}lookAt(J){return FZ.lookAt(J),FZ.updateMatrix(),this.applyMatrix4(FZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(S7).negate(),this.translate(S7.x,S7.y,S7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let X=J[Z];$.push(X.x,X.y,X.z||0)}this.setAttribute("position",new z8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)s0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new P9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){c0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(O6.setFromBufferAttribute(K),this.morphTargetsRelative)EQ.addVectors(this.boundingBox.min,O6.min),DQ.addVectors(this.boundingBox.max,O6.max),this.boundingBox.expandByPoint(EQ),this.boundingBox.expandByPoint(DQ);else this.boundingBox.expandByPoint(O6.min),this.boundingBox.expandByPoint(O6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))c0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new p9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){c0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(J){let $=this.boundingSphere.center;if(O6.setFromBufferAttribute(J),Q)for(let K=0,X=Q.length;K<X;K++){let W=Q[K];if(HJ.setFromBufferAttribute(W),this.morphTargetsRelative)EQ.addVectors(O6.min,HJ.min),DQ.addVectors(O6.max,HJ.max),O6.expandByPoint(EQ),O6.expandByPoint(DQ);else O6.expandByPoint(HJ.min),O6.expandByPoint(HJ.max)}O6.getCenter($);let Z=0;for(let K=0,X=J.count;K<X;K++)t6.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(t6));if(Q)for(let K=0,X=Q.length;K<X;K++){let W=Q[K],U=this.morphTargetsRelative;for(let Y=0,q=W.count;Y<q;Y++){if(t6.fromBufferAttribute(W,Y),U)S7.fromBufferAttribute(J,Y),t6.add(S7);Z=Math.max(Z,$.distanceToSquared(t6))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))c0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){c0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,X=this.getAttribute("tangent");if(X===void 0||X.count!==$.count)X=new D6(new Float32Array(4*$.count),4),this.setAttribute("tangent",X);let W=[],U=[],Y=new Uint8Array($.count);for(let O=0;O<$.count;O++)W[O]=new C,U[O]=new C;let q=new C,N=new C,H=new C,G=new a,F=new a,V=new a,L=new C,D=new C;function E(O,j,A){Y[O]=Y[j]=Y[A]=1,q.fromBufferAttribute($,O),N.fromBufferAttribute($,j),H.fromBufferAttribute($,A),G.fromBufferAttribute(K,O),F.fromBufferAttribute(K,j),V.fromBufferAttribute(K,A),N.sub(q),H.sub(q),F.sub(G),V.sub(G);let w=1/(F.x*V.y-V.x*F.y);if(!isFinite(w))return;L.copy(N).multiplyScalar(V.y).addScaledVector(H,-F.y).multiplyScalar(w),D.copy(H).multiplyScalar(F.x).addScaledVector(N,-V.x).multiplyScalar(w),W[O].add(L),W[j].add(L),W[A].add(L),U[O].add(D),U[j].add(D),U[A].add(D)}let M=this.groups;if(M.length===0)M=[{start:0,count:J.count}];for(let O=0,j=M.length;O<j;++O){let A=M[O],w=A.start,b=A.count;for(let f=w,y=Math.min(J.count,w+b);f<y;f+=3)E(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let B=new C,P=new C,I=new C,T=new C;function k(O){I.fromBufferAttribute(Z,O),T.copy(I);let j=W[O];if(B.copy(j),B.sub(I.multiplyScalar(I.dot(j))).normalize(),B.lengthSq()===0){if(Math.abs(T.x)<0.9)B.set(1,0,0);else B.set(0,1,0);B.crossVectors(T,B).normalize()}P.crossVectors(T,j);let w=P.dot(U[O])<0?-1:1;X.setXYZW(O,B.x,B.y,B.z,w)}for(let O=0,j=$.count;O<j;++O)if(Y[O])k(O);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new D6(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let H=0,G=$.count;H<G;H++)$.setXYZ(H,0,0,0);let Z=new C,K=new C,X=new C,W=new C,U=new C,Y=new C,q=new C,N=new C;if(J)for(let H=0,G=J.count;H<G;H+=3){let F=J.getX(H+0),V=J.getX(H+1),L=J.getX(H+2);Z.fromBufferAttribute(Q,F),K.fromBufferAttribute(Q,V),X.fromBufferAttribute(Q,L),q.subVectors(X,K),N.subVectors(Z,K),q.cross(N),W.fromBufferAttribute($,F),U.fromBufferAttribute($,V),Y.fromBufferAttribute($,L),W.add(q),U.add(q),Y.add(q),$.setXYZ(F,W.x,W.y,W.z),$.setXYZ(V,U.x,U.y,U.z),$.setXYZ(L,Y.x,Y.y,Y.z)}else for(let H=0,G=Q.count;H<G;H+=3)Z.fromBufferAttribute(Q,H+0),K.fromBufferAttribute(Q,H+1),X.fromBufferAttribute(Q,H+2),q.subVectors(X,K),N.subVectors(Z,K),q.cross(N),$.setXYZ(H+0,q.x,q.y,q.z),$.setXYZ(H+1,q.x,q.y,q.z),$.setXYZ(H+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)t6.fromBufferAttribute(J,Q),t6.normalize(),J.setXYZ(Q,t6.x,t6.y,t6.z)}toNonIndexed(){function J(W,U){let{array:Y,itemSize:q,normalized:N}=W,H=new Y.constructor(U.length*q),G=0,F=0;for(let V=0,L=U.length;V<L;V++){if(W.isInterleavedBufferAttribute)G=U[V]*W.data.stride+W.offset;else G=U[V]*q;for(let D=0;D<q;D++)H[F++]=Y[G++]}return new D6(H,q,N)}if(this.index===null)return s0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new m8,$=this.index.array,Z=this.attributes;for(let W in Z){let U=Z[W],Y=J(U,$);Q.setAttribute(W,Y)}let K=this.morphAttributes;for(let W in K){let U=[],Y=K[W];for(let q=0,N=Y.length;q<N;q++){let H=Y[q],G=J(H,$);U.push(G)}Q.morphAttributes[W]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;for(let W=0,U=X.length;W<U;W++){let Y=X[W];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let Y in U)if(U[Y]!==void 0)J[Y]=U[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let U in $){let Y=$[U];J.data.attributes[U]=Y.toJSON(J.data)}let Z={},K=!1;for(let U in this.morphAttributes){let Y=this.morphAttributes[U],q=[];for(let N=0,H=Y.length;N<H;N++){let G=Y[N];q.push(G.toJSON(J.data))}if(q.length>0)Z[U]=q,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;if(X.length>0)J.data.groups=JSON.parse(JSON.stringify(X));let W=this.boundingSphere;if(W!==null)J.data.boundingSphere=W.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let Y in Z){let q=Z[Y];this.setAttribute(Y,q.clone(Q))}let K=J.morphAttributes;for(let Y in K){let q=[],N=K[Y];for(let H=0,G=N.length;H<G;H++)q.push(N[H].clone(Q));this.morphAttributes[Y]=q}this.morphTargetsRelative=J.morphTargetsRelative;let X=J.groups;for(let Y=0,q=X.length;Y<q;Y++){let N=X[Y];this.addGroup(N.start,N.count,N.materialIndex)}let W=J.boundingBox;if(W!==null)this.boundingBox=W.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fK{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=B9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,K=this.stride;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=KW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=KW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function KW(J){if(J.buffer._uuid===void 0)J.buffer._uuid=B9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var H6=new C;class AJ{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?rQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)H6.fromBufferAttribute(this,Q),H6.applyMatrix4(J),this.setXYZ(Q,H6.x,H6.y,H6.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)H6.fromBufferAttribute(this,Q),H6.applyNormalMatrix(J),this.setXYZ(Q,H6.x,H6.y,H6.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)H6.fromBufferAttribute(this,Q),H6.transformDirection(J),this.setXYZ(Q,H6.x,H6.y,H6.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=K,this}clone(J){if(J===void 0){PJ("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return new D6(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new AJ(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){PJ("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):wK(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):TK(J,this.data.array)}}var EZ=new C,F1=new C,E1=new J8;class I6{constructor(J=new C(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=EZ.subVectors($,Q).cross(F1.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(EZ),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let X=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(X<0||X>1))return null;return Q.copy(J.start).addScaledVector(Z,X)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||E1.getNormalMatrix(J),Z=this.coplanarPoint(EZ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var D1=0;class W9 extends X9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=B9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new e0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){s0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){s0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let X=[];for(let W in K){let U=K[W];delete U.metadata,X.push(U)}return X}if(Q){let K=Z(J.textures),X=Z(J.images);if(K.length>0)$.textures=K;if(X.length>0)$.images=X}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new e0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new I6().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new a().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new a().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class pJ extends W9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new e0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var j7,FJ=new C,v7=new C,f7=new C,y7=new a,EJ=new a,j5=new M8,kQ=new C,DJ=new C,VQ=new C,XW=new a,DZ=new a,WW=new a;class Q$ extends e8{constructor(J=new pJ){super();if(this.isSprite=!0,this.type="Sprite",j7===void 0){j7=new m8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new fK(Q,5);j7.setIndex([0,1,2,0,2,3]),j7.setAttribute("position",new AJ($,3,0,!1)),j7.setAttribute("uv",new AJ($,2,3,!1))}this.geometry=j7,this.material=J,this.center=new a(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)c0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(v7.setFromMatrixScale(this.matrixWorld),j5.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),f7.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)v7.multiplyScalar(-f7.z);let $=this.material.rotation,Z,K;if($!==0)K=Math.cos($),Z=Math.sin($);let X=this.center;zQ(kQ.set(-0.5,-0.5,0),f7,X,v7,Z,K),zQ(DJ.set(0.5,-0.5,0),f7,X,v7,Z,K),zQ(VQ.set(0.5,0.5,0),f7,X,v7,Z,K),XW.set(0,0),DZ.set(1,0),WW.set(1,1);let W=J.ray.intersectTriangle(kQ,DJ,VQ,!1,FJ);if(W===null){if(zQ(DJ.set(-0.5,0.5,0),f7,X,v7,Z,K),DZ.set(0,1),W=J.ray.intersectTriangle(kQ,VQ,DJ,!1,FJ),W===null)return}let U=J.ray.origin.distanceTo(FJ);if(U<J.near||U>J.far)return;Q.push({distance:U,point:FJ.clone(),uv:J9.getInterpolation(FJ,kQ,DJ,VQ,XW,DZ,WW,new a),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function zQ(J,Q,$,Z,K,X){if(y7.subVectors(J,$).addScalar(0.5).multiply(Z),K!==void 0)EJ.x=X*y7.x-K*y7.y,EJ.y=K*y7.x+X*y7.y;else EJ.copy(y7);J.copy(Q),J.x+=EJ.x,J.y+=EJ.y,J.applyMatrix4(j5)}var R9=new C,kZ=new C,RQ=new C,LQ=new C;class q7{constructor(J=new C,Q=new C(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,R9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=R9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return R9.copy(this.origin).addScaledVector(this.direction,Q),R9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){kZ.copy(J).add(Q).multiplyScalar(0.5),RQ.copy(Q).sub(J).normalize(),LQ.copy(this.origin).sub(kZ);let K=J.distanceTo(Q)*0.5,X=-this.direction.dot(RQ),W=LQ.dot(this.direction),U=-LQ.dot(RQ),Y=LQ.lengthSq(),q=Math.abs(1-X*X),N,H,G,F;if(q>0)if(N=X*U-W,H=X*W-U,F=K*q,N>=0)if(H>=-F)if(H<=F){let V=1/q;N*=V,H*=V,G=N*(N+X*H+2*W)+H*(X*N+H+2*U)+Y}else H=K,N=Math.max(0,-(X*H+W)),G=-N*N+H*(H+2*U)+Y;else H=-K,N=Math.max(0,-(X*H+W)),G=-N*N+H*(H+2*U)+Y;else if(H<=-F)N=Math.max(0,-(-X*K+W)),H=N>0?-K:Math.min(Math.max(-K,-U),K),G=-N*N+H*(H+2*U)+Y;else if(H<=F)N=0,H=Math.min(Math.max(-K,-U),K),G=H*(H+2*U)+Y;else N=Math.max(0,-(X*K+W)),H=N>0?K:Math.min(Math.max(-K,-U),K),G=-N*N+H*(H+2*U)+Y;else H=X>0?-K:K,N=Math.max(0,-(X*H+W)),G=-N*N+H*(H+2*U)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(kZ).addScaledVector(RQ,H);return G}intersectSphere(J,Q){if(J.radius<0)return null;R9.subVectors(J.center,this.origin);let $=R9.dot(this.direction),Z=R9.dot(R9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let X=Math.sqrt(K-Z),W=$-X,U=$+X;if(U<0)return null;if(W<0)return this.at(U,Q);return this.at(W,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,X,W,U,Y=1/this.direction.x,q=1/this.direction.y,N=1/this.direction.z,H=this.origin;if(Y>=0)$=(J.min.x-H.x)*Y,Z=(J.max.x-H.x)*Y;else $=(J.max.x-H.x)*Y,Z=(J.min.x-H.x)*Y;if(q>=0)K=(J.min.y-H.y)*q,X=(J.max.y-H.y)*q;else K=(J.max.y-H.y)*q,X=(J.min.y-H.y)*q;if($>X||K>Z)return null;if(K>$||isNaN($))$=K;if(X<Z||isNaN(Z))Z=X;if(N>=0)W=(J.min.z-H.z)*N,U=(J.max.z-H.z)*N;else W=(J.max.z-H.z)*N,U=(J.min.z-H.z)*N;if($>U||W>Z)return null;if(W>$||$!==$)$=W;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,R9)!==null}intersectTriangle(J,Q,$,Z,K){let X=this.origin,W=this.direction,U=W.x,Y=W.y,q=W.z,N=J.x-X.x,H=J.y-X.y,G=J.z-X.z,F=Q.x-X.x,V=Q.y-X.y,L=Q.z-X.z,D=$.x-X.x,E=$.y-X.y,M=$.z-X.z,B=Math.abs(U),P=Math.abs(Y),I=Math.abs(q),T,k,O,j,A,w,b,f,y,p,u,g;if(B>=P&&B>=I)if(O=U,w=N,y=F,g=D,U>=0)T=Y,k=q,j=H,A=G,b=V,f=L,p=E,u=M;else T=q,k=Y,j=G,A=H,b=L,f=V,p=M,u=E;else if(P>=I)if(O=Y,w=H,y=V,g=E,Y>=0)T=q,k=U,j=G,A=N,b=L,f=F,p=M,u=D;else T=U,k=q,j=N,A=G,b=F,f=L,p=D,u=M;else if(O=q,w=G,y=L,g=M,q>=0)T=U,k=Y,j=N,A=H,b=F,f=V,p=D,u=E;else T=Y,k=U,j=H,A=N,b=V,f=F,p=E,u=D;if(O===0)return null;let i=T/O,m=k/O,n=1/O,q0=j-i*w,U0=A-m*w,t=b-i*y,X0=f-m*y,v0=p-i*g,p0=u-m*g,g0=v0*X0-p0*t,_0=q0*p0-U0*v0,V8=t*U0-X0*q0;if(Z){if(g0<0||_0<0||V8<0)return null}else if((g0<0||_0<0||V8<0)&&(g0>0||_0>0||V8>0))return null;let X8=g0+_0+V8;if(X8===0)return null;let n0=n*(g0*w+_0*y+V8*g);if(X8>0?n0<0:n0>0)return null;return this.at(n0/X8,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $6 extends W9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new e0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var UW=new M8,t9=new q7,OQ=new p9,YW=new C,MQ=new C,BQ=new C,PQ=new C,qW=new C,NW=new C,GW=new C,AQ=new a,CQ=new a,_Q=new a,VZ=new v8,IQ=new v8,HW=new C,wQ=new C;class Q0 extends e8{constructor(J=new m8,Q=new $6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],X=Z.morphAttributes[J],W=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let U=this.morphTargetInfluences;if(X&&U){IQ.setScalar(0);for(let Y=0,q=X.length;Y<q;Y++){let N=U[Y];if(N===0)continue;if(VZ.fromBufferAttribute(X[Y],Q),W)IQ.addScaledVector(VZ,N);else IQ.addScaledVector(VZ.sub($),N)}$.add(IQ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(OQ.copy($.boundingSphere),OQ.applyMatrix4(K),t9.copy(J.ray).recast(J.near),OQ.containsPoint(t9.origin)===!1){if(t9.intersectSphere(OQ,YW)===null)return;if(t9.origin.distanceToSquared(YW)>(J.far-J.near)**2)return}if(UW.copy(K).invert(),t9.copy(J.ray).applyMatrix4(UW),$.boundingBox!==null){if(t9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,t9)}_computeIntersections(J,Q,$){let Z,K=this.geometry,X=this.material,W=K.index,U=K.attributes.position,Y=K.attributes.uv,q=K.attributes.uv1,N=K.attributes.normal,H=K.groups,G=K.drawRange;if(W!==null)if(Array.isArray(X))for(let F=0,V=H.length;F<V;F++){let L=H[F],D=X[L.materialIndex],E=Math.max(L.start,G.start),M=Math.min(W.count,Math.min(L.start+L.count,G.start+G.count));for(let B=E,P=M;B<P;B+=3){let I=W.getX(B),T=W.getX(B+1),k=W.getX(B+2);if(Z=TQ(this,D,J,$,Y,q,N,I,T,k),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=L.materialIndex,Q.push(Z)}}else{let F=Math.max(0,G.start),V=Math.min(W.count,G.start+G.count);for(let L=F,D=V;L<D;L+=3){let E=W.getX(L),M=W.getX(L+1),B=W.getX(L+2);if(Z=TQ(this,X,J,$,Y,q,N,E,M,B),Z)Z.faceIndex=Math.floor(L/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(X))for(let F=0,V=H.length;F<V;F++){let L=H[F],D=X[L.materialIndex],E=Math.max(L.start,G.start),M=Math.min(U.count,Math.min(L.start+L.count,G.start+G.count));for(let B=E,P=M;B<P;B+=3){let I=B,T=B+1,k=B+2;if(Z=TQ(this,D,J,$,Y,q,N,I,T,k),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=L.materialIndex,Q.push(Z)}}else{let F=Math.max(0,G.start),V=Math.min(U.count,G.start+G.count);for(let L=F,D=V;L<D;L+=3){let E=L,M=L+1,B=L+2;if(Z=TQ(this,X,J,$,Y,q,N,E,M,B),Z)Z.faceIndex=Math.floor(L/3),Q.push(Z)}}}}function k1(J,Q,$,Z,K,X,W,U){let Y;if(Q.side===1)Y=Z.intersectTriangle(W,X,K,!0,U);else Y=Z.intersectTriangle(K,X,W,Q.side===0,U);if(Y===null)return null;wQ.copy(U),wQ.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(wQ);if(q<$.near||q>$.far)return null;return{distance:q,point:wQ.clone(),object:J}}function TQ(J,Q,$,Z,K,X,W,U,Y,q){J.getVertexAttribute("position",U,MQ),J.getVertexAttribute("position",Y,BQ),J.getVertexAttribute("position",q,PQ);let N=k1(J,Q,$,Z,MQ,BQ,PQ,HW);if(N){let H=new C;if(J9.getBarycoord(HW,MQ,BQ,PQ,H),K)J.getVertexAttribute("uv",U,AQ),J.getVertexAttribute("uv",Y,CQ),J.getVertexAttribute("uv",q,_Q),N.uv=new a().addScaledVector(AQ,H.x).addScaledVector(CQ,H.y).addScaledVector(_Q,H.z);if(X)J.getVertexAttribute("uv1",U,AQ),J.getVertexAttribute("uv1",Y,CQ),J.getVertexAttribute("uv1",q,_Q),N.uv1=new a().addScaledVector(AQ,H.x).addScaledVector(CQ,H.y).addScaledVector(_Q,H.z);if(W){if(J.getVertexAttribute("normal",U,qW),J.getVertexAttribute("normal",Y,NW),J.getVertexAttribute("normal",q,GW),N.normal=new C().addScaledVector(qW,H.x).addScaledVector(NW,H.y).addScaledVector(GW,H.z),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let G={a:U,b:Y,c:q,normal:new C,materialIndex:0};J9.getNormal(MQ,BQ,PQ,G.normal),N.face=G,N.barycoord=H}return N}class $$ extends Q6{constructor(J=null,Q=1,$=1,Z,K,X,W,U,Y=1003,q=1003,N,H){super(null,X,W,U,Y,q,Z,K,N,H);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mQ extends D6{constructor(J,Q,$,Z=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var b7=new M8,FW=new M8,SQ=[],EW=new P9,V1=new M8,kJ=new Q0,VJ=new p9;class Z$ extends Q0{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new mQ(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<$;Z++)this.setMatrixAt(Z,V1)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new P9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,b7),EW.copy(J.boundingBox).applyMatrix4(b7),this.boundingBox.union(EW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new p9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,b7),VJ.copy(J.boundingSphere).applyMatrix4(b7),this.boundingSphere.union(VJ)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,K=$.length+1,X=J*K+1;for(let W=0;W<$.length;W++)$[W]=Z[X+W]}raycast(J,Q){let $=this.matrixWorld,Z=this.count;if(kJ.geometry=this.geometry,kJ.material=this.material,kJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(VJ.copy(this.boundingSphere),VJ.applyMatrix4($),J.ray.intersectsSphere(VJ)===!1)return;for(let K=0;K<Z;K++){this.getMatrixAt(K,b7),FW.multiplyMatrices($,b7),kJ.matrixWorld=FW,kJ.raycast(J,SQ);for(let X=0,W=SQ.length;X<W;X++){let U=SQ[X];U.instanceId=K,U.object=this,Q.push(U)}SQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new mQ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=$.length+1;if(this.morphTexture===null)this.morphTexture=new $$(new Float32Array(Z*this.count),Z,this.count,1028,1015);let K=this.morphTexture.source.data.data,X=0;for(let Y=0;Y<$.length;Y++)X+=$[Y];let W=this.geometry.morphTargetsRelative?1:1-X,U=Z*J;return K[U]=W,K.set($,U+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var e9=new p9,z1=new a(0.5,0.5),jQ=new C;class Q7{constructor(J=new I6,Q=new I6,$=new I6,Z=new I6,K=new I6,X=new I6){this.planes=[J,Q,$,Z,K,X]}set(J,Q,$,Z,K,X){let W=this.planes;return W[0].copy(J),W[1].copy(Q),W[2].copy($),W[3].copy(Z),W[4].copy(K),W[5].copy(X),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,X=K[0],W=K[1],U=K[2],Y=K[3],q=K[4],N=K[5],H=K[6],G=K[7],F=K[8],V=K[9],L=K[10],D=K[11],E=K[12],M=K[13],B=K[14],P=K[15];if(Z[0].setComponents(Y-X,G-q,D-F,P-E).normalize(),Z[1].setComponents(Y+X,G+q,D+F,P+E).normalize(),Z[2].setComponents(Y+W,G+N,D+V,P+M).normalize(),Z[3].setComponents(Y-W,G-N,D-V,P-M).normalize(),$)Z[4].setComponents(U,H,L,B).normalize(),Z[5].setComponents(Y-U,G-H,D-L,P-B).normalize();else if(Z[4].setComponents(Y-U,G-H,D-L,P-B).normalize(),Q===2000)Z[5].setComponents(Y+U,G+H,D+L,P+B).normalize();else if(Q===2001)Z[5].setComponents(U,H,L,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();e9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();e9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(e9)}intersectsSprite(J){e9.center.set(0,0,0);let Q=z1.distanceTo(J.center);return e9.radius=0.7071067811865476+Q,e9.applyMatrix4(J.matrixWorld),this.intersectsSphere(e9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(jQ.x=Z.normal.x>0?J.max.x:J.min.x,jQ.y=Z.normal.y>0?J.max.y:J.min.y,jQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(jQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var DW=new M8;class K${constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(DW.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new Q7;$[Z].setFromProjectionMatrix(DW,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new Q7;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new K$().copy(this)}}class mJ extends W9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new e0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var kW=new M8,MZ=new q7,vQ=new p9,fQ=new C;class X$ extends e8{constructor(J=new m8,Q=new mJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,K=J.params.Points.threshold,X=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(vQ.copy($.boundingSphere),vQ.applyMatrix4(Z),vQ.radius+=K,J.ray.intersectsSphere(vQ)===!1)return;kW.copy(Z).invert(),MZ.copy(J.ray).applyMatrix4(kW);let W=K/Z.getMaxScaleOnAxis(),U=W*W,Y=$.index,N=$.attributes.position;if(Y!==null){let H=Math.max(0,X.start),G=Math.min(Y.count,X.start+X.count);for(let F=H,V=G;F<V;F++){let L=Y.getX(F);fQ.fromBufferAttribute(N,L),VW(fQ,L,U,Z,J,Q,this)}}else{let H=Math.max(0,X.start),G=Math.min(N.count,X.start+X.count);for(let F=H,V=G;F<V;F++)fQ.fromBufferAttribute(N,F),VW(fQ,F,U,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}}function VW(J,Q,$,Z,K,X,W){let U=MZ.distanceSqToPoint(J);if(U<$){let Y=new C;MZ.closestPointToPoint(J,Y),Y.applyMatrix4(Z);let q=K.ray.origin.distanceTo(Y);if(q<K.near||q>K.far)return;X.push({distance:q,distanceToRay:Math.sqrt(U),point:Y,index:Q,face:null,faceIndex:null,barycoord:null,object:W})}}class W$ extends Q6{constructor(J=[],Q=301,$,Z,K,X,W,U,Y,q){super(J,Q,$,Z,K,X,W,U,Y,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class m9 extends Q6{constructor(J,Q,$,Z,K,X,W,U,Y){super(J,Q,$,Z,K,X,W,U,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class u9 extends Q6{constructor(J,Q,$=1014,Z,K,X,W=1003,U=1003,Y,q=1026,N=1){if(q!==1026&&q!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let H={width:J,height:Q,depth:N};super(H,Z,K,X,W,U,q,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new hJ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class U$ extends u9{constructor(J,Q=1014,$=301,Z,K,X=1003,W=1003,U,Y=1026){let q={width:J,height:J,depth:1},N=[q,q,q,q,q,q];super(J,J,Q,$,Z,K,X,W,U,Y);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class Y$ extends Q6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class B8 extends m8{constructor(J=1,Q=1,$=1,Z=1,K=1,X=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:X};let W=this;Z=Math.floor(Z),K=Math.floor(K),X=Math.floor(X);let U=[],Y=[],q=[],N=[],H=0,G=0;F("z","y","x",-1,-1,$,Q,J,X,K,0),F("z","y","x",1,-1,$,Q,-J,X,K,1),F("x","z","y",1,1,J,$,Q,Z,X,2),F("x","z","y",1,-1,J,$,-Q,Z,X,3),F("x","y","z",1,-1,J,Q,$,Z,K,4),F("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(U),this.setAttribute("position",new z8(Y,3)),this.setAttribute("normal",new z8(q,3)),this.setAttribute("uv",new z8(N,2));function F(V,L,D,E,M,B,P,I,T,k,O){let j=B/T,A=P/k,w=B/2,b=P/2,f=I/2,y=T+1,p=k+1,u=0,g=0,i=new C;for(let m=0;m<p;m++){let n=m*A-b;for(let q0=0;q0<y;q0++){let U0=q0*j-w;i[V]=U0*E,i[L]=n*M,i[D]=f,Y.push(i.x,i.y,i.z),i[V]=0,i[L]=0,i[D]=I>0?1:-1,q.push(i.x,i.y,i.z),N.push(q0/T),N.push(1-m/k),u+=1}}for(let m=0;m<k;m++)for(let n=0;n<T;n++){let q0=H+n+y*m,U0=H+n+y*(m+1),t=H+(n+1)+y*(m+1),X0=H+(n+1)+y*m;U.push(q0,U0,X0),U.push(U0,t,X0),g+=6}W.addGroup(G,g,O),G+=g,H+=u}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new B8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class uJ extends m8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],X=[],W=[],U=[],Y=new C,q=new a;X.push(0,0,0),W.push(0,0,1),U.push(0.5,0.5);for(let N=0,H=3;N<=Q;N++,H+=3){let G=$+N/Q*Z;Y.x=J*Math.cos(G),Y.y=J*Math.sin(G),X.push(Y.x,Y.y,Y.z),W.push(0,0,1),q.x=(X[H]/J+1)/2,q.y=(X[H+1]/J+1)/2,U.push(q.x,q.y)}for(let N=1;N<=Q;N++)K.push(N,N+1,0);this.setIndex(K),this.setAttribute("position",new z8(X,3)),this.setAttribute("normal",new z8(W,3)),this.setAttribute("uv",new z8(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new uJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class u8 extends m8{constructor(J=1,Q=1,$=1,Z=32,K=1,X=!1,W=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:X,thetaStart:W,thetaLength:U};let Y=this;Z=Math.floor(Z),K=Math.floor(K);let q=[],N=[],H=[],G=[],F=0,V=[],L=$/2,D=0;if(E(),X===!1){if(J>0)M(!0);if(Q>0)M(!1)}this.setIndex(q),this.setAttribute("position",new z8(N,3)),this.setAttribute("normal",new z8(H,3)),this.setAttribute("uv",new z8(G,2));function E(){let B=new C,P=new C,I=0,T=(Q-J)/$;for(let k=0;k<=K;k++){let O=[],j=k/K,A=j*(Q-J)+J;for(let w=0;w<=Z;w++){let b=w/Z,f=b*U+W,y=Math.sin(f),p=Math.cos(f);P.x=A*y,P.y=-j*$+L,P.z=A*p,N.push(P.x,P.y,P.z),B.set(y,T,p).normalize(),H.push(B.x,B.y,B.z),G.push(b,1-j),O.push(F++)}V.push(O)}for(let k=0;k<Z;k++)for(let O=0;O<K;O++){let j=V[O][k],A=V[O+1][k],w=V[O+1][k+1],b=V[O][k+1];if(J>0||O!==0)q.push(j,A,b),I+=3;if(Q>0||O!==K-1)q.push(A,w,b),I+=3}Y.addGroup(D,I,0),D+=I}function M(B){let P=F,I=new a,T=new C,k=0,O=B===!0?J:Q,j=B===!0?1:-1;for(let w=1;w<=Z;w++)N.push(0,L*j,0),H.push(0,j,0),G.push(0.5,0.5),F++;let A=F;for(let w=0;w<=Z;w++){let f=w/Z*U+W,y=Math.cos(f),p=Math.sin(f);T.x=O*p,T.y=L*j,T.z=O*y,N.push(T.x,T.y,T.z),H.push(0,j,0),I.x=y*0.5+0.5,I.y=p*0.5*j+0.5,G.push(I.x,I.y),F++}for(let w=0;w<Z;w++){let b=P+w,f=A+w;if(B===!0)q.push(f,f+1,b);else q.push(f+1,f,b);k+=3}Y.addGroup(D,k,B===!0?1:2),D+=k}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class E6 extends u8{constructor(J=1,Q=1,$=32,Z=1,K=!1,X=0,W=Math.PI*2){super(0,J,Q,$,Z,K,X,W);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:X,thetaLength:W}}static fromJSON(J){return new E6(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class dJ extends m8{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],X=[];if(W(Z),Y($),q(),this.setAttribute("position",new z8(K,3)),this.setAttribute("normal",new z8(K.slice(),3)),this.setAttribute("uv",new z8(X,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function W(E){let M=new C,B=new C,P=new C;for(let I=0;I<Q.length;I+=3)G(Q[I+0],M),G(Q[I+1],B),G(Q[I+2],P),U(M,B,P,E)}function U(E,M,B,P){let I=P+1,T=[];for(let k=0;k<=I;k++){T[k]=[];let O=E.clone().lerp(B,k/I),j=M.clone().lerp(B,k/I),A=I-k;for(let w=0;w<=A;w++)if(w===0&&k===I)T[k][w]=O;else T[k][w]=O.clone().lerp(j,w/A)}for(let k=0;k<I;k++)for(let O=0;O<2*(I-k)-1;O++){let j=Math.floor(O/2);if(O%2===0)H(T[k][j+1]),H(T[k+1][j]),H(T[k][j]);else H(T[k][j+1]),H(T[k+1][j+1]),H(T[k+1][j])}}function Y(E){let M=new C;for(let B=0;B<K.length;B+=3)M.x=K[B+0],M.y=K[B+1],M.z=K[B+2],M.normalize().multiplyScalar(E),K[B+0]=M.x,K[B+1]=M.y,K[B+2]=M.z}function q(){let E=new C;for(let M=0;M<K.length;M+=3){E.x=K[M+0],E.y=K[M+1],E.z=K[M+2];let B=L(E)/2/Math.PI+0.5,P=D(E)/Math.PI+0.5;X.push(B,1-P)}F(),N()}function N(){for(let E=0;E<X.length;E+=6){let M=X[E+0],B=X[E+2],P=X[E+4],I=Math.max(M,B,P),T=Math.min(M,B,P);if(I>0.9&&T<0.1){if(M<0.2)X[E+0]+=1;if(B<0.2)X[E+2]+=1;if(P<0.2)X[E+4]+=1}}}function H(E){K.push(E.x,E.y,E.z)}function G(E,M){let B=E*3;M.x=J[B+0],M.y=J[B+1],M.z=J[B+2]}function F(){let E=new C,M=new C,B=new C,P=new C,I=new a,T=new a,k=new a;for(let O=0,j=0;O<K.length;O+=9,j+=6){E.set(K[O+0],K[O+1],K[O+2]),M.set(K[O+3],K[O+4],K[O+5]),B.set(K[O+6],K[O+7],K[O+8]),I.set(X[j+0],X[j+1]),T.set(X[j+2],X[j+3]),k.set(X[j+4],X[j+5]),P.copy(E).add(M).add(B).divideScalar(3);let A=L(P);V(I,j+0,E,A),V(T,j+2,M,A),V(k,j+4,B,A)}}function V(E,M,B,P){if(P<0&&E.x===1)X[M]=E.x-1;if(B.x===0&&B.z===0)X[M]=P/2/Math.PI+0.5}function L(E){return Math.atan2(E.z,-E.x)}function D(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new dJ(J.vertices,J.indices,J.radius,J.detail)}}class j6{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){s0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let X=1;X<=J;X++)$=this.getPoint(X/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,K=$.length,X;if(Q)X=Q;else X=J*$[K-1];let W=0,U=K-1,Y;while(W<=U)if(Z=Math.floor(W+(U-W)/2),Y=$[Z]-X,Y<0)W=Z+1;else if(Y>0)U=Z-1;else{U=Z;break}if(Z=U,$[Z]===X)return Z/(K-1);let q=$[Z],H=$[Z+1]-q,G=(X-q)/H;return(Z+G)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let X=this.getPoint(Z),W=this.getPoint(K),U=Q||(X.isVector2?new a:new C);return U.copy(W).sub(X).normalize(),U}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new C,Z=[],K=[],X=[],W=new C,U=new M8;for(let G=0;G<=J;G++){let F=G/J;Z[G]=this.getTangentAt(F,new C)}K[0]=new C,X[0]=new C;let Y=Number.MAX_VALUE,q=Math.abs(Z[0].x),N=Math.abs(Z[0].y),H=Math.abs(Z[0].z);if(q<=Y)Y=q,$.set(1,0,0);if(N<=Y)Y=N,$.set(0,1,0);if(H<=Y)$.set(0,0,1);W.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],W),X[0].crossVectors(Z[0],K[0]);for(let G=1;G<=J;G++){if(K[G]=K[G-1].clone(),X[G]=X[G-1].clone(),W.crossVectors(Z[G-1],Z[G]),W.length()>Number.EPSILON){W.normalize();let F=Math.acos(Z8(Z[G-1].dot(Z[G]),-1,1));K[G].applyMatrix4(U.makeRotationAxis(W,F))}X[G].crossVectors(Z[G],K[G])}if(Q===!0){let G=Math.acos(Z8(K[0].dot(K[J]),-1,1));if(G/=J,Z[0].dot(W.crossVectors(K[0],K[J]))>0)G=-G;for(let F=1;F<=J;F++)K[F].applyMatrix4(U.makeRotationAxis(Z[F],G*F)),X[F].crossVectors(Z[F],K[F])}return{tangents:Z,normals:K,binormals:X}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class lJ extends j6{constructor(J=0,Q=0,$=1,Z=1,K=0,X=Math.PI*2,W=!1,U=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=X,this.aClockwise=W,this.aRotation=U}getPoint(J,Q=new a){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,X=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(X)K=0;else K=Z;if(this.aClockwise===!0&&!X)if(K===Z)K=-Z;else K=K-Z;let W=this.aStartAngle+J*K,U=this.aX+this.xRadius*Math.cos(W),Y=this.aY+this.yRadius*Math.sin(W);if(this.aRotation!==0){let q=Math.cos(this.aRotation),N=Math.sin(this.aRotation),H=U-this.aX,G=Y-this.aY;U=H*q-G*N+this.aX,Y=H*N+G*q+this.aY}return $.set(U,Y)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class yK extends lJ{constructor(J,Q,$,Z,K,X){super(J,Q,$,$,Z,K,X);this.isArcCurve=!0,this.type="ArcCurve"}}function bK(){let J=0,Q=0,$=0,Z=0;function K(X,W,U,Y){J=X,Q=U,$=-3*X+3*W-2*U-Y,Z=2*X-2*W+U+Y}return{initCatmullRom:function(X,W,U,Y,q){K(W,U,q*(U-X),q*(Y-W))},initNonuniformCatmullRom:function(X,W,U,Y,q,N,H){let G=(W-X)/q-(U-X)/(q+N)+(U-W)/N,F=(U-W)/N-(Y-W)/(N+H)+(Y-U)/H;G*=N,F*=N,K(W,U,G,F)},calc:function(X){let W=X*X,U=W*X;return J+Q*X+$*W+Z*U}}}var zW=new C,RW=new C,zZ=new bK,RZ=new bK,LZ=new bK;class hK extends j6{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new C){let $=Q,Z=this.points,K=Z.length,X=(K-(this.closed?0:1))*J,W=Math.floor(X),U=X-W;if(this.closed)W+=W>0?0:(Math.floor(Math.abs(W)/K)+1)*K;else if(U===0&&W===K-1)W=K-2,U=1;let Y,q;if(this.closed||W>0)Y=Z[(W-1)%K];else RW.subVectors(Z[0],Z[1]).add(Z[0]),Y=RW;let N=Z[W%K],H=Z[(W+1)%K];if(this.closed||W+2<K)q=Z[(W+2)%K];else zW.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),q=zW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,F=Math.pow(Y.distanceToSquared(N),G),V=Math.pow(N.distanceToSquared(H),G),L=Math.pow(H.distanceToSquared(q),G);if(V<0.0001)V=1;if(F<0.0001)F=V;if(L<0.0001)L=V;zZ.initNonuniformCatmullRom(Y.x,N.x,H.x,q.x,F,V,L),RZ.initNonuniformCatmullRom(Y.y,N.y,H.y,q.y,F,V,L),LZ.initNonuniformCatmullRom(Y.z,N.z,H.z,q.z,F,V,L)}else if(this.curveType==="catmullrom")zZ.initCatmullRom(Y.x,N.x,H.x,q.x,this.tension),RZ.initCatmullRom(Y.y,N.y,H.y,q.y,this.tension),LZ.initCatmullRom(Y.z,N.z,H.z,q.z,this.tension);return $.set(zZ.calc(U),RZ.calc(U),LZ.calc(U)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new C().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function LW(J,Q,$,Z,K){let X=(Z-Q)*0.5,W=(K-$)*0.5,U=J*J,Y=J*U;return(2*$-2*Z+X+W)*Y+(-3*$+3*Z-2*X-W)*U+X*J+$}function R1(J,Q){let $=1-J;return $*$*Q}function L1(J,Q){return 2*(1-J)*J*Q}function O1(J,Q){return J*J*Q}function OJ(J,Q,$,Z){return R1(J,Q)+L1(J,$)+O1(J,Z)}function M1(J,Q){let $=1-J;return $*$*$*Q}function B1(J,Q){let $=1-J;return 3*$*$*J*Q}function P1(J,Q){return 3*(1-J)*J*J*Q}function A1(J,Q){return J*J*J*Q}function MJ(J,Q,$,Z,K){return M1(J,Q)+B1(J,$)+P1(J,Z)+A1(J,K)}class q$ extends j6{constructor(J=new a,Q=new a,$=new a,Z=new a){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new a){let $=Q,Z=this.v0,K=this.v1,X=this.v2,W=this.v3;return $.set(MJ(J,Z.x,K.x,X.x,W.x),MJ(J,Z.y,K.y,X.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class xK extends j6{constructor(J=new C,Q=new C,$=new C,Z=new C){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new C){let $=Q,Z=this.v0,K=this.v1,X=this.v2,W=this.v3;return $.set(MJ(J,Z.x,K.x,X.x,W.x),MJ(J,Z.y,K.y,X.y,W.y),MJ(J,Z.z,K.z,X.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class N$ extends j6{constructor(J=new a,Q=new a){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new a){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new a){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class gK extends j6{constructor(J=new C,Q=new C){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new C){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new C){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class G$ extends j6{constructor(J=new a,Q=new a,$=new a){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new a){let $=Q,Z=this.v0,K=this.v1,X=this.v2;return $.set(OJ(J,Z.x,K.x,X.x),OJ(J,Z.y,K.y,X.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class pK extends j6{constructor(J=new C,Q=new C,$=new C){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new C){let $=Q,Z=this.v0,K=this.v1,X=this.v2;return $.set(OJ(J,Z.x,K.x,X.x),OJ(J,Z.y,K.y,X.y),OJ(J,Z.z,K.z,X.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class H$ extends j6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new a){let $=Q,Z=this.points,K=(Z.length-1)*J,X=Math.floor(K),W=K-X,U=Z[X===0?X:X-1],Y=Z[X],q=Z[X>Z.length-2?Z.length-1:X+1],N=Z[X>Z.length-3?Z.length-1:X+2];return $.set(LW(W,U.x,Y.x,q.x,N.x),LW(W,U.y,Y.y,q.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new a().fromArray(Z))}return this}}var BZ=Object.freeze({__proto__:null,ArcCurve:yK,CatmullRomCurve3:hK,CubicBezierCurve:q$,CubicBezierCurve3:xK,EllipseCurve:lJ,LineCurve:N$,LineCurve3:gK,QuadraticBezierCurve:G$,QuadraticBezierCurve3:pK,SplineCurve:H$});class mK extends j6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new BZ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let X=Z[K]-$,W=this.curves[K],U=W.getLength(),Y=U===0?0:1-X/U;return W.getPointAt(Y,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let X=K[Z],W=X.isEllipseCurve?J*2:X.isLineCurve||X.isLineCurve3?1:X.isSplineCurve?J*X.points.length:J,U=X.getPoints(W);for(let Y=0;Y<U.length;Y++){let q=U[Y];if($&&$.equals(q))continue;Q.push(q),$=q}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new BZ[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class d7 extends mK{constructor(J){super();if(this.type="Path",this.currentPoint=new a,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new N$(this.currentPoint.clone(),new a(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new G$(this.currentPoint.clone(),new a(J,Q),new a($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,X){let W=new q$(this.currentPoint.clone(),new a(J,Q),new a($,Z),new a(K,X));return this.curves.push(W),this.currentPoint.set(K,X),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new H$(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,X){let W=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(J+W,Q+U,$,Z,K,X),this}absarc(J,Q,$,Z,K,X){return this.absellipse(J,Q,$,$,Z,K,X),this}ellipse(J,Q,$,Z,K,X,W,U){let Y=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+Y,Q+q,$,Z,K,X,W,U),this}absellipse(J,Q,$,Z,K,X,W,U){let Y=new lJ(J,Q,$,Z,K,X,W,U);if(this.curves.length>0){let N=Y.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(Y);let q=Y.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class a7 extends d7{constructor(J){super(J);this.uuid=B9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new d7().fromJSON(Z))}return this}}function C1(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,X=v5(J,0,K,$,!0),W=[];if(!X||X.next===X.prev)return W;let U,Y,q;if(Z)X=S1(J,Q,X,$);if(J.length>80*$){U=J[0],Y=J[1];let N=U,H=Y;for(let G=$;G<K;G+=$){let F=J[G],V=J[G+1];if(F<U)U=F;if(V<Y)Y=V;if(F>N)N=F;if(V>H)H=V}q=Math.max(N-U,H-Y),q=q!==0?32767/q:0}return CJ(X,W,$,U,Y,q,0),W}function v5(J,Q,$,Z,K){let X;if(K===u1(J,Q,$,Z)>0)for(let W=Q;W<$;W+=Z)X=OW(W/Z|0,J[W],J[W+1],X);else for(let W=$-Z;W>=Q;W-=Z)X=OW(W/Z|0,J[W],J[W+1],X);if(X&&l7(X,X.next))IJ(X),X=X.next;return X}function $7(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(l7($,$.next)||y8($.prev,$,$.next)===0)){if(IJ($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function CJ(J,Q,$,Z,K,X,W){if(!J)return;if(!W&&X)b1(J,Z,K,X);let U=J;while(J.prev!==J.next){let{prev:Y,next:q}=J;if(X?I1(J,Z,K,X):_1(J)){Q.push(Y.i,J.i,q.i),IJ(J),J=q.next,U=q.next;continue}if(J=q,J===U){if(!W)CJ($7(J),Q,$,Z,K,X,1);else if(W===1)J=w1($7(J),Q),CJ(J,Q,$,Z,K,X,2);else if(W===2)T1(J,Q,$,Z,K,X);break}}}function _1(J){let Q=J.prev,$=J,Z=J.next;if(y8(Q,$,Z)>=0)return!1;let K=Q.x,X=$.x,W=Z.x,U=Q.y,Y=$.y,q=Z.y,N=Math.min(K,X,W),H=Math.min(U,Y,q),G=Math.max(K,X,W),F=Math.max(U,Y,q),V=Z.next;while(V!==Q){if(V.x>=N&&V.x<=G&&V.y>=H&&V.y<=F&&zJ(K,U,X,Y,W,q,V.x,V.y)&&y8(V.prev,V,V.next)>=0)return!1;V=V.next}return!0}function I1(J,Q,$,Z){let K=J.prev,X=J,W=J.next;if(y8(K,X,W)>=0)return!1;let U=K.x,Y=X.x,q=W.x,N=K.y,H=X.y,G=W.y,F=Math.min(U,Y,q),V=Math.min(N,H,G),L=Math.max(U,Y,q),D=Math.max(N,H,G),E=PZ(F,V,Q,$,Z),M=PZ(L,D,Q,$,Z),B=J.prevZ,P=J.nextZ;while(B&&B.z>=E&&P&&P.z<=M){if(B.x>=F&&B.x<=L&&B.y>=V&&B.y<=D&&B!==K&&B!==W&&zJ(U,N,Y,H,q,G,B.x,B.y)&&y8(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,P.x>=F&&P.x<=L&&P.y>=V&&P.y<=D&&P!==K&&P!==W&&zJ(U,N,Y,H,q,G,P.x,P.y)&&y8(P.prev,P,P.next)>=0)return!1;P=P.nextZ}while(B&&B.z>=E){if(B.x>=F&&B.x<=L&&B.y>=V&&B.y<=D&&B!==K&&B!==W&&zJ(U,N,Y,H,q,G,B.x,B.y)&&y8(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(P&&P.z<=M){if(P.x>=F&&P.x<=L&&P.y>=V&&P.y<=D&&P!==K&&P!==W&&zJ(U,N,Y,H,q,G,P.x,P.y)&&y8(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function w1(J,Q){let $=J;do{let Z=$.prev,K=$.next.next;if(!l7(Z,K)&&y5(Z,$,$.next,K)&&_J(Z,K)&&_J(K,Z))Q.push(Z.i,$.i,K.i),IJ($),IJ($.next),$=J=K;$=$.next}while($!==J);return $7($)}function T1(J,Q,$,Z,K,X){let W=J;do{let U=W.next.next;while(U!==W.prev){if(W.i!==U.i&&g1(W,U)){let Y=b5(W,U);W=$7(W,W.next),Y=$7(Y,Y.next),CJ(W,Q,$,Z,K,X,0),CJ(Y,Q,$,Z,K,X,0);return}U=U.next}W=W.next}while(W!==J)}function S1(J,Q,$,Z){let K=[];for(let X=0,W=Q.length;X<W;X++){let U=Q[X]*Z,Y=X<W-1?Q[X+1]*Z:J.length,q=v5(J,U,Y,Z,!1);if(q===q.next)q.steiner=!0;K.push(x1(q))}K.sort(j1);for(let X=0;X<K.length;X++)$=v1(K[X],$);return $}function j1(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-K}}return $}function v1(J,Q){let $=f1(J,Q);if(!$)return Q;let Z=b5($,J);return $7(Z,Z.next),$7($,$.next)}function f1(J,Q){let $=Q,Z=J.x,K=J.y,X=-1/0,W;if(l7(J,$))return $;do{if(l7(J,$.next))return $.next;else if(K<=$.y&&K>=$.next.y&&$.next.y!==$.y){let H=$.x+(K-$.y)*($.next.x-$.x)/($.next.y-$.y);if(H<=Z&&H>X){if(X=H,W=$.x<$.next.x?$:$.next,H===Z)return W}}$=$.next}while($!==Q);if(!W)return null;let U=W,Y=W.x,q=W.y,N=1/0;$=W;do{if(Z>=$.x&&$.x>=Y&&Z!==$.x&&f5(K<q?Z:X,K,Y,q,K<q?X:Z,K,$.x,$.y)){let H=Math.abs(K-$.y)/(Z-$.x);if(_J($,J)&&(H<N||H===N&&($.x>W.x||$.x===W.x&&y1(W,$))))W=$,N=H}$=$.next}while($!==U);return W}function y1(J,Q){return y8(J.prev,J,Q.prev)<0&&y8(Q.next,J,J.next)<0}function b1(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=PZ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,h1(K)}function h1(J){let Q,$=1;do{let Z=J,K;J=null;let X=null;Q=0;while(Z){Q++;let W=Z,U=0;for(let q=0;q<$;q++)if(U++,W=W.nextZ,!W)break;let Y=$;while(U>0||Y>0&&W){if(U!==0&&(Y===0||!W||Z.z<=W.z))K=Z,Z=Z.nextZ,U--;else K=W,W=W.nextZ,Y--;if(X)X.nextZ=K;else J=K;K.prevZ=X,X=K}Z=W}X.nextZ=null,$*=2}while(Q>1);return J}function PZ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function x1(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function f5(J,Q,$,Z,K,X,W,U){return(K-W)*(Q-U)>=(J-W)*(X-U)&&(J-W)*(Z-U)>=($-W)*(Q-U)&&($-W)*(X-U)>=(K-W)*(Z-U)}function zJ(J,Q,$,Z,K,X,W,U){return!(J===W&&Q===U)&&f5(J,Q,$,Z,K,X,W,U)}function g1(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!p1(J,Q)&&(_J(J,Q)&&_J(Q,J)&&m1(J,Q)&&(y8(J.prev,J,Q.prev)||y8(J,Q.prev,Q))||l7(J,Q)&&y8(J.prev,J,J.next)>0&&y8(Q.prev,Q,Q.next)>0)}function y8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function l7(J,Q){return J.x===Q.x&&J.y===Q.y}function y5(J,Q,$,Z){let K=bQ(y8(J,Q,$)),X=bQ(y8(J,Q,Z)),W=bQ(y8($,Z,J)),U=bQ(y8($,Z,Q));if(K!==X&&W!==U)return!0;if(K===0&&yQ(J,$,Q))return!0;if(X===0&&yQ(J,Z,Q))return!0;if(W===0&&yQ($,J,Z))return!0;if(U===0&&yQ($,Q,Z))return!0;return!1}function yQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function bQ(J){return J>0?1:J<0?-1:0}function p1(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&y5($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function _J(J,Q){return y8(J.prev,J,J.next)<0?y8(J,Q,J.next)>=0&&y8(J,J.prev,Q)>=0:y8(J,Q,J.prev)<0||y8(J,J.next,Q)<0}function m1(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,X=(J.y+Q.y)/2;do{if($.y>X!==$.next.y>X&&$.next.y!==$.y&&K<($.next.x-$.x)*(X-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function b5(J,Q){let $=AZ(J.i,J.x,J.y),Z=AZ(Q.i,Q.x,Q.y),K=J.next,X=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,X.next=Z,Z.prev=X,Z}function OW(J,Q,$,Z){let K=AZ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function IJ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function AZ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u1(J,Q,$,Z){let K=0;for(let X=Q,W=$-Z;X<$;X+=Z)K+=(J[W]-J[X])*(J[X+1]+J[W+1]),W=X;return K}class h5{static triangulate(J,Q,$=2){return C1(J,Q,$)}}class J7{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return J7.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];MW(J),BW($,J);let X=J.length;Q.forEach(MW);for(let U=0;U<Q.length;U++)Z.push(X),X+=Q[U].length,BW($,Q[U]);let W=h5.triangulate($,Z);for(let U=0;U<W.length;U+=3)K.push(W.slice(U,U+3));return K}}function MW(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function BW(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class r7 extends m8{constructor(J=new a7([new a(0.5,0.5),new a(-0.5,0.5),new a(-0.5,-0.5),new a(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let W=0,U=J.length;W<U;W++){let Y=J[W];X(Y)}this.setAttribute("position",new z8(Z,3)),this.setAttribute("uv",new z8(K,2)),this.computeVertexNormals();function X(W){let U=[],Y=Q.curveSegments!==void 0?Q.curveSegments:12,q=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,H=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,G=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,F=Q.bevelSize!==void 0?Q.bevelSize:G-0.1,V=Q.bevelOffset!==void 0?Q.bevelOffset:0,L=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,E=Q.UVGenerator!==void 0?Q.UVGenerator:d1,M,B=!1,P,I,T,k;if(D){M=D.getSpacedPoints(q),B=!0,H=!1;let Z0=D.isCatmullRomCurve3?D.closed:!1;P=D.computeFrenetFrames(q,Z0),I=new C,T=new C,k=new C}if(!H)L=0,G=0,F=0,V=0;let O=W.extractPoints(Y),j=O.shape,A=O.holes;if(!J7.isClockWise(j))j=j.reverse();for(let Z0=0,H0=A.length;Z0<H0;Z0++){let E0=A[Z0];if(J7.isClockWise(E0))A[Z0]=E0.reverse()}function b(Z0){let I0=Z0[0];for(let w0=1;w0<=Z0.length;w0++){let m0=w0%Z0.length,x0=Z0[m0],N8=x0.x-I0.x,Y8=x0.y-I0.y,L8=N8*N8+Y8*Y8,x=Math.max(Math.abs(x0.x),Math.abs(x0.y),Math.abs(I0.x),Math.abs(I0.y)),c8=0.000000000000000000010000000000000001*x*x;if(L8<=c8){Z0.splice(m0,1),w0--;continue}I0=x0}}b(j),A.forEach(b);let f=A.length,y=j;for(let Z0=0;Z0<f;Z0++){let H0=A[Z0];j=j.concat(H0)}function p(Z0,H0,E0){if(!H0)c0("ExtrudeGeometry: vec does not exist");return Z0.clone().addScaledVector(H0,E0)}let u=j.length;function g(Z0,H0,E0){let I0,w0,m0,x0=Z0.x-H0.x,N8=Z0.y-H0.y,Y8=E0.x-Z0.x,L8=E0.y-Z0.y,x=x0*x0+N8*N8,c8=x0*L8-N8*Y8;if(Math.abs(c8)>Number.EPSILON){let $8=Math.sqrt(x),x8=Math.sqrt(Y8*Y8+L8*L8),V0=H0.x-N8/$8,C8=H0.y+x0/$8,i0=E0.x-L8/x8,r0=E0.y+Y8/x8,n8=((i0-V0)*L8-(r0-C8)*Y8)/(x0*L8-N8*Y8);I0=V0+x0*n8-Z0.x,w0=C8+N8*n8-Z0.y;let _=I0*I0+w0*w0;if(_<=2)return new a(I0,w0);else m0=Math.sqrt(_/2)}else{let $8=!1;if(x0>Number.EPSILON){if(Y8>Number.EPSILON)$8=!0}else if(x0<-Number.EPSILON){if(Y8<-Number.EPSILON)$8=!0}else if(Math.sign(N8)===Math.sign(L8))$8=!0;if($8)I0=-N8,w0=x0,m0=Math.sqrt(x);else I0=x0,w0=N8,m0=Math.sqrt(x/2)}return new a(I0/m0,w0/m0)}let i=[];for(let Z0=0,H0=y.length,E0=H0-1,I0=Z0+1;Z0<H0;Z0++,E0++,I0++){if(E0===H0)E0=0;if(I0===H0)I0=0;i[Z0]=g(y[Z0],y[E0],y[I0])}let m=[],n,q0=i.concat();for(let Z0=0,H0=f;Z0<H0;Z0++){let E0=A[Z0];n=[];for(let I0=0,w0=E0.length,m0=w0-1,x0=I0+1;I0<w0;I0++,m0++,x0++){if(m0===w0)m0=0;if(x0===w0)x0=0;n[I0]=g(E0[I0],E0[m0],E0[x0])}m.push(n),q0=q0.concat(n)}let U0;if(L===0)U0=J7.triangulateShape(y,A);else{let Z0=[],H0=[];for(let E0=0;E0<L;E0++){let I0=E0/L,w0=G*Math.cos(I0*Math.PI/2),m0=F*Math.sin(I0*Math.PI/2)+V;for(let x0=0,N8=y.length;x0<N8;x0++){let Y8=p(y[x0],i[x0],m0);if(_0(Y8.x,Y8.y,-w0),I0===0)Z0.push(Y8)}for(let x0=0,N8=f;x0<N8;x0++){let Y8=A[x0];n=m[x0];let L8=[];for(let x=0,c8=Y8.length;x<c8;x++){let $8=p(Y8[x],n[x],m0);if(_0($8.x,$8.y,-w0),I0===0)L8.push($8)}if(I0===0)H0.push(L8)}}U0=J7.triangulateShape(Z0,H0)}let t=U0.length,X0=F+V;for(let Z0=0;Z0<u;Z0++){let H0=H?p(j[Z0],q0[Z0],X0):j[Z0];if(!B)_0(H0.x,H0.y,0);else T.copy(P.normals[0]).multiplyScalar(H0.x),I.copy(P.binormals[0]).multiplyScalar(H0.y),k.copy(M[0]).add(T).add(I),_0(k.x,k.y,k.z)}for(let Z0=1;Z0<=q;Z0++)for(let H0=0;H0<u;H0++){let E0=H?p(j[H0],q0[H0],X0):j[H0];if(!B)_0(E0.x,E0.y,N/q*Z0);else T.copy(P.normals[Z0]).multiplyScalar(E0.x),I.copy(P.binormals[Z0]).multiplyScalar(E0.y),k.copy(M[Z0]).add(T).add(I),_0(k.x,k.y,k.z)}for(let Z0=L-1;Z0>=0;Z0--){let H0=Z0/L,E0=G*Math.cos(H0*Math.PI/2),I0=F*Math.sin(H0*Math.PI/2)+V;for(let w0=0,m0=y.length;w0<m0;w0++){let x0=p(y[w0],i[w0],I0);_0(x0.x,x0.y,N+E0)}for(let w0=0,m0=A.length;w0<m0;w0++){let x0=A[w0];n=m[w0];for(let N8=0,Y8=x0.length;N8<Y8;N8++){let L8=p(x0[N8],n[N8],I0);if(!B)_0(L8.x,L8.y,N+E0);else _0(L8.x,L8.y+M[q-1].y,M[q-1].x+E0)}}}v0(),p0();function v0(){let Z0=Z.length/3;if(H){let H0=0,E0=u*H0;for(let I0=0;I0<t;I0++){let w0=U0[I0];V8(w0[2]+E0,w0[1]+E0,w0[0]+E0)}H0=q+L*2,E0=u*H0;for(let I0=0;I0<t;I0++){let w0=U0[I0];V8(w0[0]+E0,w0[1]+E0,w0[2]+E0)}}else{for(let H0=0;H0<t;H0++){let E0=U0[H0];V8(E0[2],E0[1],E0[0])}for(let H0=0;H0<t;H0++){let E0=U0[H0];V8(E0[0]+u*q,E0[1]+u*q,E0[2]+u*q)}}$.addGroup(Z0,Z.length/3-Z0,0)}function p0(){let Z0=Z.length/3,H0=0;g0(y,H0),H0+=y.length;for(let E0=0,I0=A.length;E0<I0;E0++){let w0=A[E0];g0(w0,H0),H0+=w0.length}$.addGroup(Z0,Z.length/3-Z0,1)}function g0(Z0,H0){let E0=Z0.length;while(--E0>=0){let I0=E0,w0=E0-1;if(w0<0)w0=Z0.length-1;for(let m0=0,x0=q+L*2;m0<x0;m0++){let N8=u*m0,Y8=u*(m0+1),L8=H0+I0+N8,x=H0+w0+N8,c8=H0+w0+Y8,$8=H0+I0+Y8;X8(L8,x,c8,$8)}}}function _0(Z0,H0,E0){U.push(Z0),U.push(H0),U.push(E0)}function V8(Z0,H0,E0){n0(Z0),n0(H0),n0(E0);let I0=Z.length/3,w0=E.generateTopUV($,Z,I0-3,I0-2,I0-1);k8(w0[0]),k8(w0[1]),k8(w0[2])}function X8(Z0,H0,E0,I0){n0(Z0),n0(H0),n0(I0),n0(H0),n0(E0),n0(I0);let w0=Z.length/3,m0=E.generateSideWallUV($,Z,w0-6,w0-3,w0-2,w0-1);k8(m0[0]),k8(m0[1]),k8(m0[3]),k8(m0[1]),k8(m0[2]),k8(m0[3])}function n0(Z0){Z.push(U[Z0*3+0]),Z.push(U[Z0*3+1]),Z.push(U[Z0*3+2])}function k8(Z0){K.push(Z0.x),K.push(Z0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return l1(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,X=J.shapes.length;K<X;K++){let W=Q[J.shapes[K]];$.push(W)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new BZ[Z.type]().fromJSON(Z);return new r7($,J.options)}}var d1={generateTopUV:function(J,Q,$,Z,K){let X=Q[$*3],W=Q[$*3+1],U=Q[Z*3],Y=Q[Z*3+1],q=Q[K*3],N=Q[K*3+1];return[new a(X,W),new a(U,Y),new a(q,N)]},generateSideWallUV:function(J,Q,$,Z,K,X){let W=Q[$*3],U=Q[$*3+1],Y=Q[$*3+2],q=Q[Z*3],N=Q[Z*3+1],H=Q[Z*3+2],G=Q[K*3],F=Q[K*3+1],V=Q[K*3+2],L=Q[X*3],D=Q[X*3+1],E=Q[X*3+2];if(Math.abs(U-N)<Math.abs(W-q))return[new a(W,1-Y),new a(q,1-H),new a(G,1-V),new a(L,1-E)];else return[new a(U,1-Y),new a(N,1-H),new a(F,1-V),new a(D,1-E)]}};function l1(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let X=J[Z];$.shapes.push(X.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class n6 extends dJ{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,K,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new n6(J.radius,J.detail)}}class t7 extends m8{constructor(J=[new a(0,-0.5),new a(0.5,0),new a(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=Z8(Z,0,Math.PI*2);let K=[],X=[],W=[],U=[],Y=[],q=1/Q,N=new C,H=new a,G=new C,F=new C,V=new C,L=0,D=0;for(let E=0;E<=J.length-1;E++)switch(E){case 0:L=J[E+1].x-J[E].x,D=J[E+1].y-J[E].y,G.x=D*1,G.y=-L,G.z=D*0,V.copy(G),G.normalize(),U.push(G.x,G.y,G.z);break;case J.length-1:V.normalize(),U.push(V.x,V.y,V.z);break;default:L=J[E+1].x-J[E].x,D=J[E+1].y-J[E].y,G.x=D*1,G.y=-L,G.z=D*0,F.copy(G),G.x+=V.x,G.y+=V.y,G.z+=V.z,G.normalize(),U.push(G.x,G.y,G.z),V.copy(F)}for(let E=0;E<=Q;E++){let M=$+E*q*Z,B=Math.sin(M),P=Math.cos(M);for(let I=0;I<=J.length-1;I++){N.x=J[I].x*B,N.y=J[I].y,N.z=J[I].x*P,X.push(N.x,N.y,N.z),H.x=E/Q,H.y=I/(J.length-1),W.push(H.x,H.y);let T=U[3*I+0]*B,k=U[3*I+1],O=U[3*I+0]*P;Y.push(T,k,O)}}for(let E=0;E<Q;E++)for(let M=0;M<J.length-1;M++){let B=M+E*J.length,P=B,I=B+J.length,T=B+J.length+1,k=B+1;K.push(P,I,k),K.push(T,k,I)}this.setIndex(K),this.setAttribute("position",new z8(X,3)),this.setAttribute("uv",new z8(W,2)),this.setAttribute("normal",new z8(Y,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new t7(J.points,J.segments,J.phiStart,J.phiLength)}}class N7 extends dJ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new N7(J.radius,J.detail)}}class s6 extends m8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,X=Q/2,W=Math.floor($),U=Math.floor(Z),Y=W+1,q=U+1,N=J/W,H=Q/U,G=[],F=[],V=[],L=[];for(let D=0;D<q;D++){let E=D*H-X;for(let M=0;M<Y;M++){let B=M*N-K;F.push(B,-E,0),V.push(0,0,1),L.push(M/W),L.push(1-D/U)}}for(let D=0;D<U;D++)for(let E=0;E<W;E++){let M=E+Y*D,B=E+Y*(D+1),P=E+1+Y*(D+1),I=E+1+Y*D;G.push(M,B,I),G.push(B,P,I)}this.setIndex(G),this.setAttribute("position",new z8(F,3)),this.setAttribute("normal",new z8(V,3)),this.setAttribute("uv",new z8(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s6(J.width,J.height,J.widthSegments,J.heightSegments)}}class G7 extends m8{constructor(J=0.5,Q=1,$=32,Z=1,K=0,X=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:X},$=Math.max(3,$),Z=Math.max(1,Z);let W=[],U=[],Y=[],q=[],N=J,H=(Q-J)/Z,G=new C,F=new a;for(let V=0;V<=Z;V++){for(let L=0;L<=$;L++){let D=K+L/$*X;G.x=N*Math.cos(D),G.y=N*Math.sin(D),U.push(G.x,G.y,G.z),Y.push(0,0,1),F.x=(G.x/Q+1)/2,F.y=(G.y/Q+1)/2,q.push(F.x,F.y)}N+=H}for(let V=0;V<Z;V++){let L=V*($+1);for(let D=0;D<$;D++){let E=D+L,M=E,B=E+$+1,P=E+$+2,I=E+1;W.push(M,B,I),W.push(B,P,I)}}this.setIndex(W),this.setAttribute("position",new z8(U,3)),this.setAttribute("normal",new z8(Y,3)),this.setAttribute("uv",new z8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class v6 extends m8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,X=0,W=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:X,thetaLength:W},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let U=Math.min(X+W,Math.PI),Y=0,q=[],N=new C,H=new C,G=[],F=[],V=[],L=[];for(let D=0;D<=$;D++){let E=[],M=D/$,B=X+M*W,P=J*Math.cos(B),I=Math.sqrt(J*J-P*P),T=0;if(D===0&&X===0)T=0.5/Q;else if(D===$&&U===Math.PI)T=-0.5/Q;for(let k=0;k<=Q;k++){let O=k/Q,j=Z+O*K;N.x=-I*Math.cos(j),N.y=P,N.z=I*Math.sin(j),F.push(N.x,N.y,N.z),H.copy(N).normalize(),V.push(H.x,H.y,H.z),L.push(O+T,1-M),E.push(Y++)}q.push(E)}for(let D=0;D<$;D++)for(let E=0;E<Q;E++){let M=q[D][E+1],B=q[D][E],P=q[D+1][E],I=q[D+1][E+1];if(D!==0||X>0)G.push(M,B,I);if(D!==$-1||U<Math.PI)G.push(B,P,I)}this.setIndex(G),this.setAttribute("position",new z8(F,3)),this.setAttribute("normal",new z8(V,3)),this.setAttribute("uv",new z8(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new v6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class i6 extends m8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,X=0,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:X,thetaLength:W},$=Math.floor($),Z=Math.floor(Z);let U=[],Y=[],q=[],N=[],H=new C,G=new C,F=new C;for(let V=0;V<=$;V++){let L=X+V/$*W;for(let D=0;D<=Z;D++){let E=D/Z*K;G.x=(J+Q*Math.cos(L))*Math.cos(E),G.y=(J+Q*Math.cos(L))*Math.sin(E),G.z=Q*Math.sin(L),Y.push(G.x,G.y,G.z),H.x=J*Math.cos(E),H.y=J*Math.sin(E),F.subVectors(G,H).normalize(),q.push(F.x,F.y,F.z),N.push(D/Z),N.push(V/$)}}for(let V=1;V<=$;V++)for(let L=1;L<=Z;L++){let D=(Z+1)*V+L-1,E=(Z+1)*(V-1)+L-1,M=(Z+1)*(V-1)+L,B=(Z+1)*V+L;U.push(D,E,B),U.push(E,M,B)}this.setIndex(U),this.setAttribute("position",new z8(Y,3)),this.setAttribute("normal",new z8(q,3)),this.setAttribute("uv",new z8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function H7(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(PW(K))if(K.isRenderTargetTexture)s0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(PW(K[0])){let X=[];for(let W=0,U=K.length;W<U;W++)X[W]=K[W].clone();Q[$][Z]=X}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function N6(J){let Q={};for(let $=0;$<J.length;$++){let Z=H7(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function PW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function c1(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function uK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return D8.workingColorSpace}var x5={clone:H7,merge:N6},n1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class A9 extends W9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n1,this.fragmentShader=s1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=H7(J.uniforms),this.uniformsGroups=c1(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let X=this.uniforms[Z].value;if(X&&X.isTexture)Q.uniforms[Z]={type:"t",value:X.toJSON(J).uuid};else if(X&&X.isColor)Q.uniforms[Z]={type:"c",value:X.getHex()};else if(X&&X.isVector2)Q.uniforms[Z]={type:"v2",value:X.toArray()};else if(X&&X.isVector3)Q.uniforms[Z]={type:"v3",value:X.toArray()};else if(X&&X.isVector4)Q.uniforms[Z]={type:"v4",value:X.toArray()};else if(X&&X.isMatrix3)Q.uniforms[Z]={type:"m3",value:X.toArray()};else if(X&&X.isMatrix4)Q.uniforms[Z]={type:"m4",value:X.toArray()};else Q.uniforms[Z]={value:X}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new e0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new a().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new C().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new v8().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new J8().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new M8().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class dK extends A9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class N0 extends W9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new e0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new e0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new a(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class F$ extends W9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new e0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new e0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new a(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class lK extends W9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class cK extends W9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function h7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function hQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class F7{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let X;Q:{Z:if(!(J<Z)){for(let W=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===W)break;if(K=Z,Z=Q[++$],J<Z)break J}X=Q.length;break Q}if(!(J>=K)){let W=Q[1];if(J<W)$=2,K=W;for(let U=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===U)break;if(Z=K,K=Q[--$-1],J>=K)break J}X=$,$=0;break Q}break $}while($<X){let W=$+X>>>1;if(J<Q[W])X=W;else $=W+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let X=0;X!==Z;++X)Q[X]=$[K+X];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class nK extends F7{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,X=J+1,W=Z[K],U=Z[X];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,W=2*Q-$;break;case 2402:K=Z.length-2,W=Q+Z[K]-Z[K+1];break;default:K=J,W=$}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:X=J,U=2*$-Q;break;case 2402:X=1,U=$+Z[1]-Z[0];break;default:X=J-1,U=Q}let Y=($-Q)*0.5,q=this.valueSize;this._weightPrev=Y/(Q-W),this._weightNext=Y/(U-$),this._offsetPrev=K*q,this._offsetNext=X*q}interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,U=J*W,Y=U-W,q=this._offsetPrev,N=this._offsetNext,H=this._weightPrev,G=this._weightNext,F=($-Q)/(Z-Q),V=F*F,L=V*F,D=-H*L+2*H*V-H*F,E=(1+H)*L+(-1.5-2*H)*V+(-0.5+H)*F+1,M=(-1-G)*L+(1.5+G)*V+0.5*F,B=G*L-G*V;for(let P=0;P!==W;++P)K[P]=D*X[q+P]+E*X[Y+P]+M*X[U+P]+B*X[N+P];return K}}class sK extends F7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,U=J*W,Y=U-W,q=($-Q)/(Z-Q),N=1-q;for(let H=0;H!==W;++H)K[H]=X[Y+H]*N+X[U+H]*q;return K}}class iK extends F7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class oK extends F7{interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,U=J*W,Y=U-W,q=this.inTangents,N=this.outTangents;if(!q||!N){let F=($-Q)/(Z-Q),V=1-F;for(let L=0;L!==W;++L)K[L]=X[Y+L]*V+X[U+L]*F;return K}let H=W*2,G=J-1;for(let F=0;F!==W;++F){let V=X[Y+F],L=X[U+F],D=G*H+F*2,E=N[D],M=N[D+1],B=J*H+F*2,P=q[B],I=q[B+1],T=o1($,Q,E,P,Z);K[F]=g5(T,V,M,I,L)}return K}}function g5(J,Q,$,Z,K){let X=1-J;return X*X*X*Q+3*X*X*J*$+3*X*J*J*Z+J*J*J*K}function i1(J,Q,$,Z,K){let X=1-J;return 3*X*X*($-Q)+6*X*J*(Z-$)+3*J*J*(K-Z)}function o1(J,Q,$,Z,K){let X=(J-Q)/(K-Q);for(let W=0;W<8;W++){let U=g5(X,Q,$,Z,K)-J;if(Math.abs(U)<0.0000000001)break;let Y=i1(X,Q,$,Z,K);if(Math.abs(Y)<0.0000000001)break;X=Math.max(0,Math.min(1,X-U/Y))}return X}class f6{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=h7(Q,this.TimeBufferType),this.values=h7($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:h7(J.times,Array),values:h7(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(hQ(J.settings))$.settings={inTangents:h7(J.settings.inTangents,Array),outTangents:h7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new iK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new sK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new nK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new oK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return s0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(hQ(this.settings))AW(this.settings.inTangents,J),AW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(hQ(this.settings))CW(this.settings.inTangents,J),CW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,X=Z-1;while(K!==Z&&$[K]<J)++K;while(X!==-1&&$[X]>Q)--X;if(++X,K!==0||X!==Z){if(K>=X)X=Math.max(X,1),K=X-1;let W=this.getValueSize();this.times=$.slice(K,X),this.values=this.values.slice(K*W,X*W)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)c0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)c0("KeyframeTrack: Track is empty.",this),J=!1;let X=null;for(let W=0;W!==K;W++){let U=$[W];if(typeof U==="number"&&isNaN(U)){c0("KeyframeTrack: Time is not a valid number.",this,W,U),J=!1;break}if(X!==null&&X>U){c0("KeyframeTrack: Out of order keys.",this,W,U,X),J=!1;break}X=U}if(Z!==void 0){if(hY(Z))for(let W=0,U=Z.length;W!==U;++W){let Y=Z[W];if(isNaN(Y)){c0("KeyframeTrack: Value is not a valid number.",this,W,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,X=1;for(let W=1;W<K;++W){let U=!1,Y=J[W],q=J[W+1];if(Y!==q&&(W!==1||Y!==J[0]))if(!Z){let N=W*$,H=N-$,G=N+$;for(let F=0;F!==$;++F){let V=Q[N+F];if(V!==Q[H+F]||V!==Q[G+F]){U=!0;break}}}else U=!0;if(U){if(W!==X){J[X]=J[W];let N=W*$,H=X*$;for(let G=0;G!==$;++G)Q[H+G]=Q[N+G]}++X}}if(K>0){J[X]=J[K];for(let W=K*$,U=X*$,Y=0;Y!==$;++Y)Q[U+Y]=Q[W+Y];++X}if(X!==J.length)this.times=J.slice(0,X),this.values=Q.slice(0,X*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,hQ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function AW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function CW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}f6.prototype.ValueTypeName="";f6.prototype.TimeBufferType=Float32Array;f6.prototype.ValueBufferType=Float32Array;f6.prototype.DefaultInterpolation=2301;class E7 extends f6{constructor(J,Q,$){super(J,Q,$)}}E7.prototype.ValueTypeName="bool";E7.prototype.ValueBufferType=Array;E7.prototype.DefaultInterpolation=2300;E7.prototype.InterpolantFactoryMethodLinear=void 0;E7.prototype.InterpolantFactoryMethodSmooth=void 0;class aK extends f6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}aK.prototype.ValueTypeName="color";class rK extends f6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}rK.prototype.ValueTypeName="number";class tK extends F7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,U=($-Q)/(Z-Q),Y=J*W;for(let q=Y+W;Y!==q;Y+=4)T6.slerpFlat(K,0,X,Y-W,X,Y,U);return K}}class E$ extends f6{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new tK(this.times,this.values,this.getValueSize(),J)}}E$.prototype.ValueTypeName="quaternion";E$.prototype.InterpolantFactoryMethodSmooth=void 0;class D7 extends f6{constructor(J,Q,$){super(J,Q,$)}}D7.prototype.ValueTypeName="string";D7.prototype.ValueBufferType=Array;D7.prototype.DefaultInterpolation=2300;D7.prototype.InterpolantFactoryMethodLinear=void 0;D7.prototype.InterpolantFactoryMethodSmooth=void 0;class eK extends f6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}eK.prototype.ValueTypeName="vector";class JX{constructor(J,Q,$){let Z=this,K=!1,X=0,W=0,U=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(q){if(W++,K===!1){if(Z.onStart!==void 0)Z.onStart(q,X,W)}K=!0},this.itemEnd=function(q){if(X++,Z.onProgress!==void 0)Z.onProgress(q,X,W);if(X===W){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(q){if(Z.onError!==void 0)Z.onError(q)},this.resolveURL=function(q){if(q=q.normalize("NFC"),U)return U(q);return q},this.setURLModifier=function(q){return U=q,this},this.addHandler=function(q,N){return Y.push(q,N),this},this.removeHandler=function(q){let N=Y.indexOf(q);if(N!==-1)Y.splice(N,2);return this},this.getHandler=function(q){for(let N=0,H=Y.length;N<H;N+=2){let G=Y[N],F=Y[N+1];if(G.global)G.lastIndex=0;if(G.test(q))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var p5=new JX;class QX{constructor(J){if(this.manager=J!==void 0?J:p5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}QX.DEFAULT_MATERIAL_NAME="__DEFAULT";class cJ extends e8{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new e0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class D$ extends cJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(e8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new e0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var OZ=new M8,_W=new C,IW=new C;class k${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new a(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new M8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Q7,this._frameExtents=new a(1,1),this._viewportCount=1,this._viewports=[new v8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;_W.setFromMatrixPosition(J.matrixWorld),Q.position.copy(_W),IW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(IW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){OZ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(OZ,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,X=Z?Z.z/K.x:1,W=Z?Z.w/K.y:1,U=Z?Z.x/K.x:0,Y=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*X,0,0,0.5*X+U,0,0.5*W,0,0.5*W+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*X,0,0,0.5*X+U,0,0.5*W,0,0.5*W+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(OZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var xQ=new C,gQ=new T6,e6=new C;class V$ extends e8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new M8,this.projectionMatrix=new M8,this.projectionMatrixInverse=new M8,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(xQ,gQ,e6),e6.x===1&&e6.y===1&&e6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(xQ,gQ,e6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(xQ,gQ,e6),e6.x===1&&e6.y===1&&e6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(xQ,gQ,e6.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var f9=new C,wW=new a,TW=new a;class F6 extends V${constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=u7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(RJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return u7*2*Math.atan(Math.tan(RJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){f9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(f9.x,f9.y).multiplyScalar(-J/f9.z),f9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(f9.x,f9.y).multiplyScalar(-J/f9.z)}getViewSize(J,Q){return this.getViewBounds(J,wW,TW),Q.subVectors(TW,wW)}setViewOffset(J,Q,$,Z,K,X){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(RJ*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,X=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:Y}=X;K+=X.offsetX*Z/U,Q-=X.offsetY*$/Y,Z*=X.width/U,$*=X.height/Y}let W=this.filmOffset;if(W!==0)K+=J*W/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class m5 extends k${constructor(){super(new F6(90,1,0.5,500));this.isPointLightShadow=!0}}class d9 extends cJ{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new m5}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class z$ extends V${constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,X=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=X,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,X){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,X=$+J,W=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=Y*this.view.offsetX,X=K+Y*this.view.width,W-=q*this.view.offsetY,U=W-q*this.view.height}this.projectionMatrix.makeOrthographic(K,X,W,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class u5 extends k${constructor(){super(new z$(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class nJ extends cJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(e8.DEFAULT_UP),this.updateMatrix(),this.target=new e8,this.shadow=new u5}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var x7=-90,g7=1;class sJ extends e8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new F6(x7,g7,J,Q);Z.layers=this.layers,this.add(Z);let K=new F6(x7,g7,J,Q);K.layers=this.layers,this.add(K);let X=new F6(x7,g7,J,Q);X.layers=this.layers,this.add(X);let W=new F6(x7,g7,J,Q);W.layers=this.layers,this.add(W);let U=new F6(x7,g7,J,Q);U.layers=this.layers,this.add(U);let Y=new F6(x7,g7,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,X,W,U]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),X.up.set(0,0,1),X.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),X.up.set(0,0,-1),X.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,X,W,U,Y,q]=this.children,N=J.getRenderTarget(),H=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let L=!1;if(J.isWebGLRenderer===!0)L=J.state.buffers.depth.getReversed();else L=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,2,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,3,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,4,Z),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,Z),L&&J.autoClear===!1)J.clearDepth();J.render(Q,q),J.setRenderTarget(N,H,G),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class $X extends F6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var ZX="\\[\\]\\.:\\/",a1=new RegExp("["+ZX+"]","g"),KX="[^"+ZX+"]",r1="[^"+ZX.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",KX),e1=/(WCOD+)?/.source.replace("WCOD",r1),Jq=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",KX),Qq=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",KX),$q=new RegExp("^"+t1+e1+Jq+Qq+"$"),Zq=["material","materials","bones","map"],pQ=["__proto__","constructor","prototype"];class d5{constructor(J,Q,$){let Z=$||_8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class _8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||_8.parseTrackName(Q),this.node=_8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new _8(J,Q,$);else return new _8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(a1,"")}static parseTrackName(J){let Q=$q.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(Zq.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let X=0;X<K.length;X++){let W=K[X];if(W.name===Q||W.uuid===Q)return W;let U=$(W.children);if(U)return U}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=_8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){s0("PropertyBinding: No target node found for track: "+this.path+".");return}if(pQ.includes($)||pQ.includes(Q.objectIndex)||pQ.includes(Z)||pQ.includes(K)){c0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){c0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){c0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){c0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===Y){Y=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){c0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){c0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){c0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){c0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let X=J[Z];if(X===void 0){let Y=Q.nodeName;c0("PropertyBinding: Trying to update property for track: "+Y+"."+Z+" but it wasn't found.",J);return}let W=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)W=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)W=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){c0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){c0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(X[K]===void 0){c0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}U=this.BindingType.ArrayElement,this.resolvedProperty=X,this.propertyIndex=K}else if(X.fromArray!==void 0&&X.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=X;else if(Array.isArray(X))U=this.BindingType.EntireArray,this.resolvedProperty=X;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_8.Composite=d5;_8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_8.prototype.GetterByBindingType=[_8.prototype._getValue_direct,_8.prototype._getValue_array,_8.prototype._getValue_arrayElement,_8.prototype._getValue_toArray];_8.prototype.SetterByBindingTypeAndVersioning=[[_8.prototype._setValue_direct,_8.prototype._setValue_direct_setNeedsUpdate,_8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_8.prototype._setValue_array,_8.prototype._setValue_array_setNeedsUpdate,_8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_8.prototype._setValue_arrayElement,_8.prototype._setValue_arrayElement_setNeedsUpdate,_8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_8.prototype._setValue_fromArray,_8.prototype._setValue_fromArray_setNeedsUpdate,_8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QD=new Float32Array(1);var SW=new M8;class R${constructor(J,Q,$=0,Z=1/0){this.ray=new q7(J,Q),this.near=$,this.far=Z,this.camera=null,this.layers=new xJ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else c0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return SW.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(SW),this}intersectObject(J,Q=!0,$=[]){return CZ(J,this,$,Q),$.sort(jW),$}intersectObjects(J,Q=!0,$=[]){for(let Z=0,K=J.length;Z<K;Z++)CZ(J[Z],this,$,Q);return $.sort(jW),$}}function jW(J,Q){return J.distance-Q.distance}function CZ(J,Q,$,Z){let K=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)K=!1}if(K===!0&&Z===!0){let X=J.children;for(let W=0,U=X.length;W<U;W++)CZ(X[W],Q,$,!0)}}class L${constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,s0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class iJ{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=Z8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(Z8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class l5{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}class O$ extends X9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function XX(J,Q,$,Z){let K=Kq(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function Kq(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)s0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function HU(){let J=null,Q=!1,$=null,Z=null;function K(X,W){Z=J.requestAnimationFrame(K),$(X,W)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(X){$=X},setContext:function(X){J=X}}}function Xq(J){let Q=new WeakMap;function $(Y,q){let{array:N,usage:H}=Y,G=N.byteLength,F=J.createBuffer();J.bindBuffer(q,F),J.bufferData(q,N,H),Y.onUploadCallback();let V;if(N instanceof Float32Array)V=J.FLOAT;else if(typeof Float16Array!=="undefined"&&N instanceof Float16Array)V=J.HALF_FLOAT;else if(N instanceof Uint16Array)V=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)V=J.SHORT;else if(N instanceof Uint32Array)V=J.UNSIGNED_INT;else if(N instanceof Int32Array)V=J.INT;else if(N instanceof Int8Array)V=J.BYTE;else if(N instanceof Uint8Array)V=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)V=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:F,type:V,bytesPerElement:N.BYTES_PER_ELEMENT,version:Y.version,size:G}}function Z(Y,q,N){let{array:H,updateRanges:G}=q;if(J.bindBuffer(N,Y),G.length===0)J.bufferSubData(N,0,H);else{G.sort(K);let F=0;for(let V=1;V<G.length;V++){let L=G[F],D=G[V];if(D.start<=L.start+L.count+1)L.count=Math.max(L.count,D.start+D.count-L.start);else++F,G[F]=D}G.length=F+1;for(let V=0,L=G.length;V<L;V++){let D=G[V];J.bufferSubData(N,D.start*H.BYTES_PER_ELEMENT,H,D.start,D.count)}q.clearUpdateRanges()}q.onUploadCallback()}function K(Y,q){return Y.start-q.start}function X(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let q=Q.get(Y);if(q)J.deleteBuffer(q.buffer),Q.delete(Y)}function U(Y,q){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let H=Q.get(Y);if(!H||H.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let N=Q.get(Y);if(N===void 0)Q.set(Y,$(Y,q));else if(N.version<Y.version){if(N.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(N.buffer,Y,q),N.version=Y.version}}return{get:X,remove:W,update:U}}var Wq=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uq=`#ifdef USE_ALPHAHASH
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
#endif`,Yq=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qq=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nq=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gq=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hq=`#ifdef USE_AOMAP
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
#endif`,Fq=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eq=`#ifdef USE_BATCHING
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
#endif`,Dq=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kq=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vq=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zq=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rq=`#ifdef USE_IRIDESCENCE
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
#endif`,Lq=`#ifdef USE_BUMPMAP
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
#endif`,Oq=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pq=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Aq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_q=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wq=`#define PI 3.141592653589793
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
} // validated`,Tq=`vec3 transformedNormal = objectNormal;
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
#endif`,Sq=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jq=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vq=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fq=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yq="gl_FragColor = linearToOutputTexel( gl_FragColor );",bq=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hq=`#ifdef USE_ENVMAP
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
#endif`,xq=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gq=`#ifdef USE_ENVMAP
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
#endif`,pq=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mq=`#ifdef USE_ENVMAP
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
#endif`,uq=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dq=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lq=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cq=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nq=`#ifdef USE_GRADIENTMAP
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
}`,sq=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iq=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aq=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rq=`#ifdef USE_ANISOTROPY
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
#endif`,tq=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$N=`PhysicalMaterial material;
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
#endif`,ZN=`uniform sampler2D dfgLUT;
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
}`,KN=`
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
#endif`,XN=`#if defined( RE_IndirectDiffuse )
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
#endif`,WN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,UN=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,YN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,EN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,DN=`#if defined( USE_POINTS_UV )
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
#endif`,kN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RN=`#if defined( USE_MORPHCOLORS )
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
#endif`,LN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ON=`#ifdef USE_MORPHTARGETS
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
#endif`,MN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,AN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_N=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IN=`#ifdef USE_NORMALMAP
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
#endif`,wN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lN=`float getShadowMask() {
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
}`,cN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nN=`#ifdef USE_SKINNING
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
#endif`,sN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iN=`#ifdef USE_SKINNING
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
#endif`,oN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eN=`#ifdef USE_TRANSMISSION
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
#endif`,JG=`#ifdef USE_TRANSMISSION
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
#endif`,QG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$G=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KG=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XG=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WG=`uniform sampler2D t2D;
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
}`,UG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YG=`uniform float backgroundBlurriness;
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
}`,qG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NG=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GG=`#include <common>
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
}`,HG=`#if DEPTH_PACKING == 3200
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
}`,FG=`#define DISTANCE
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
}`,EG=`#define DISTANCE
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
}`,DG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kG=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VG=`uniform float scale;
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
}`,zG=`uniform vec3 diffuse;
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
}`,RG=`#include <common>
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
}`,LG=`uniform vec3 diffuse;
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
}`,OG=`#define LAMBERT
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
}`,MG=`#define LAMBERT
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
}`,BG=`#define MATCAP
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
}`,PG=`#define MATCAP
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
}`,AG=`#define NORMAL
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
}`,CG=`#define NORMAL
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
}`,_G=`#define PHONG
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
}`,IG=`#define PHONG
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
}`,wG=`#define STANDARD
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
}`,TG=`#define STANDARD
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
}`,SG=`#define TOON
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
}`,jG=`#define TOON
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
}`,vG=`uniform float size;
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
}`,fG=`uniform vec3 diffuse;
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
}`,yG=`#include <common>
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
}`,bG=`uniform vec3 color;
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
}`,hG=`uniform float rotation;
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
}`,xG=`uniform vec3 diffuse;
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
}`,W8={alphahash_fragment:Wq,alphahash_pars_fragment:Uq,alphamap_fragment:Yq,alphamap_pars_fragment:qq,alphatest_fragment:Nq,alphatest_pars_fragment:Gq,aomap_fragment:Hq,aomap_pars_fragment:Fq,batching_pars_vertex:Eq,batching_vertex:Dq,begin_vertex:kq,beginnormal_vertex:Vq,bsdfs:zq,iridescence_fragment:Rq,bumpmap_pars_fragment:Lq,clipping_planes_fragment:Oq,clipping_planes_pars_fragment:Mq,clipping_planes_pars_vertex:Bq,clipping_planes_vertex:Pq,color_fragment:Aq,color_pars_fragment:Cq,color_pars_vertex:_q,color_vertex:Iq,common:wq,defaultnormal_vertex:Tq,displacementmap_pars_vertex:Sq,displacementmap_vertex:jq,emissivemap_fragment:vq,emissivemap_pars_fragment:fq,colorspace_fragment:yq,colorspace_pars_fragment:bq,envmap_fragment:hq,envmap_common_pars_fragment:xq,envmap_pars_fragment:gq,envmap_pars_vertex:pq,envmap_physical_pars_fragment:rq,envmap_vertex:mq,fog_vertex:uq,fog_pars_vertex:dq,fog_fragment:lq,fog_pars_fragment:cq,gradientmap_pars_fragment:nq,lightmap_pars_fragment:sq,lights_lambert_fragment:iq,lights_lambert_pars_fragment:oq,lights_pars_begin:aq,lights_toon_fragment:tq,lights_toon_pars_fragment:eq,lights_phong_fragment:JN,lights_phong_pars_fragment:QN,lights_physical_fragment:$N,lights_physical_pars_fragment:ZN,lights_fragment_begin:KN,lights_fragment_maps:XN,lights_fragment_end:WN,lightprobes_pars_fragment:UN,logdepthbuf_fragment:YN,logdepthbuf_pars_fragment:qN,logdepthbuf_pars_vertex:NN,logdepthbuf_vertex:GN,map_fragment:HN,map_pars_fragment:FN,map_particle_fragment:EN,map_particle_pars_fragment:DN,metalnessmap_fragment:kN,metalnessmap_pars_fragment:VN,morphinstance_vertex:zN,morphcolor_vertex:RN,morphnormal_vertex:LN,morphtarget_pars_vertex:ON,morphtarget_vertex:MN,normal_fragment_begin:BN,normal_fragment_maps:PN,normal_pars_fragment:AN,normal_pars_vertex:CN,normal_vertex:_N,normalmap_pars_fragment:IN,clearcoat_normal_fragment_begin:wN,clearcoat_normal_fragment_maps:TN,clearcoat_pars_fragment:SN,iridescence_pars_fragment:jN,opaque_fragment:vN,packing:fN,premultiplied_alpha_fragment:yN,project_vertex:bN,dithering_fragment:hN,dithering_pars_fragment:xN,roughnessmap_fragment:gN,roughnessmap_pars_fragment:pN,shadowmap_pars_fragment:mN,shadowmap_pars_vertex:uN,shadowmap_vertex:dN,shadowmask_pars_fragment:lN,skinbase_vertex:cN,skinning_pars_vertex:nN,skinning_vertex:sN,skinnormal_vertex:iN,specularmap_fragment:oN,specularmap_pars_fragment:aN,tonemapping_fragment:rN,tonemapping_pars_fragment:tN,transmission_fragment:eN,transmission_pars_fragment:JG,uv_pars_fragment:QG,uv_pars_vertex:$G,uv_vertex:ZG,worldpos_vertex:KG,background_vert:XG,background_frag:WG,backgroundCube_vert:UG,backgroundCube_frag:YG,cube_vert:qG,cube_frag:NG,depth_vert:GG,depth_frag:HG,distance_vert:FG,distance_frag:EG,equirect_vert:DG,equirect_frag:kG,linedashed_vert:VG,linedashed_frag:zG,meshbasic_vert:RG,meshbasic_frag:LG,meshlambert_vert:OG,meshlambert_frag:MG,meshmatcap_vert:BG,meshmatcap_frag:PG,meshnormal_vert:AG,meshnormal_frag:CG,meshphong_vert:_G,meshphong_frag:IG,meshphysical_vert:wG,meshphysical_frag:TG,meshtoon_vert:SG,meshtoon_frag:jG,points_vert:vG,points_frag:fG,shadow_vert:yG,shadow_frag:bG,sprite_vert:hG,sprite_frag:xG};class A$ extends S6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new W$(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new B8(5,5,5),K=new A9({name:"CubemapFromEquirect",uniforms:H7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:q6,blending:Z7});K.uniforms.tEquirect.value=Q;let X=new Q0(Z,K),W=Q.minFilter;if(Q.minFilter===i7)Q.minFilter=w6;return new sJ(1,10,this).update(J,X),Q.minFilter=W,X.geometry.dispose(),X.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let X=0;X<6;X++)J.setRenderTarget(this,X),J.clear(Q,$,Z);J.setRenderTarget(K)}}class qX{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new sJ(1,10,null),this._boxMesh=new Q0(new B8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===K7||J.mapping===h9){if(this._cubemapMaterial===null)this._cubemapMaterial=n5(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=c5(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let X=J.width>>Q;J.viewport.set(0,0,X,X),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=n5(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=c5(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function P$(J,Q,$){return new A$(J,{minFilter:i7,generateMipmaps:Q,type:K9,colorSpace:OK,depthBuffer:$})}function JJ(J,Q,$){return new A9({name:J,uniforms:Q,vertexShader:W8.cube_vert,fragmentShader:$,side:q6,blending:Z7,depthTest:!1,depthWrite:!1})}function c5(J){return JJ(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function n5(J){return JJ(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gG=256,s5=256,pG=512;class FU{constructor(J){this._cubeMapGenerator=new qX(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,X=Math.min(Math.max(bJ(6/K),16),gG),W=Math.min(2*X,s5),U=2/W,Y=2/X,q=Math.max(Math.sqrt(Math.max(K*K-Y*Y/3-U*U/6,0)),0.25*Y);if($!==null&&$.width!==X)$.dispose(),$=null;if($===null)$=P$(X,!1,!1),$.texture.minFilter=w6;let N=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=mG();let H=this._blurMaterial.uniforms;return H.envMap.value=N.texture,H.falloff.value=-0.5/(q*q),H.level.value=Math.log2(N.width/W),H.sourceSize.value=W,H.radius.value=X>16?Math.ceil(4*q/U):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===K7||J.mapping===h9?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(bJ(Z),s5),pG);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=P$(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function mG(){return JJ("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var P0={common:{diffuse:{value:new e0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new J8},alphaMap:{value:null},alphaMapTransform:{value:new J8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J8}},envmap:{envMap:{value:null},envMapRotation:{value:new J8},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J8},normalScale:{value:new a(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new e0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new e0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J8},alphaTest:{value:0},uvTransform:{value:new J8}},sprite:{diffuse:{value:new e0(16777215)},opacity:{value:1},center:{value:new a(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J8},alphaMap:{value:null},alphaMapTransform:{value:new J8},alphaTest:{value:0}}},Y9={basic:{uniforms:N6([P0.common,P0.specularmap,P0.envmap,P0.aomap,P0.lightmap,P0.fog]),vertexShader:W8.meshbasic_vert,fragmentShader:W8.meshbasic_frag},lambert:{uniforms:N6([P0.common,P0.specularmap,P0.envmap,P0.aomap,P0.lightmap,P0.emissivemap,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.fog,P0.lights,{emissive:{value:new e0(0)},envMapIntensity:{value:1}}]),vertexShader:W8.meshlambert_vert,fragmentShader:W8.meshlambert_frag},phong:{uniforms:N6([P0.common,P0.specularmap,P0.envmap,P0.aomap,P0.lightmap,P0.emissivemap,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.fog,P0.lights,{emissive:{value:new e0(0)},specular:{value:new e0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W8.meshphong_vert,fragmentShader:W8.meshphong_frag},standard:{uniforms:N6([P0.common,P0.envmap,P0.aomap,P0.lightmap,P0.emissivemap,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.roughnessmap,P0.metalnessmap,P0.fog,P0.lights,{emissive:{value:new e0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W8.meshphysical_vert,fragmentShader:W8.meshphysical_frag},toon:{uniforms:N6([P0.common,P0.aomap,P0.lightmap,P0.emissivemap,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.gradientmap,P0.fog,P0.lights,{emissive:{value:new e0(0)}}]),vertexShader:W8.meshtoon_vert,fragmentShader:W8.meshtoon_frag},matcap:{uniforms:N6([P0.common,P0.bumpmap,P0.normalmap,P0.displacementmap,P0.fog,{matcap:{value:null}}]),vertexShader:W8.meshmatcap_vert,fragmentShader:W8.meshmatcap_frag},points:{uniforms:N6([P0.points,P0.fog]),vertexShader:W8.points_vert,fragmentShader:W8.points_frag},dashed:{uniforms:N6([P0.common,P0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W8.linedashed_vert,fragmentShader:W8.linedashed_frag},depth:{uniforms:N6([P0.common,P0.displacementmap]),vertexShader:W8.depth_vert,fragmentShader:W8.depth_frag},normal:{uniforms:N6([P0.common,P0.bumpmap,P0.normalmap,P0.displacementmap,{opacity:{value:1}}]),vertexShader:W8.meshnormal_vert,fragmentShader:W8.meshnormal_frag},sprite:{uniforms:N6([P0.sprite,P0.fog]),vertexShader:W8.sprite_vert,fragmentShader:W8.sprite_frag},background:{uniforms:{uvTransform:{value:new J8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W8.background_vert,fragmentShader:W8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J8}},vertexShader:W8.backgroundCube_vert,fragmentShader:W8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W8.cube_vert,fragmentShader:W8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W8.equirect_vert,fragmentShader:W8.equirect_frag},distance:{uniforms:N6([P0.common,P0.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:W8.distance_vert,fragmentShader:W8.distance_frag},shadow:{uniforms:N6([P0.lights,P0.fog,{color:{value:new e0(0)},opacity:{value:1}}]),vertexShader:W8.shadow_vert,fragmentShader:W8.shadow_frag}};Y9.physical={uniforms:N6([Y9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J8},clearcoatNormalScale:{value:new a(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J8},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J8},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J8},sheen:{value:0},sheenColor:{value:new e0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J8},transmissionSamplerSize:{value:new a},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J8},attenuationDistance:{value:0},attenuationColor:{value:new e0(0)},specularColor:{value:new e0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J8},anisotropyVector:{value:new a},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J8}}]),vertexShader:W8.meshphysical_vert,fragmentShader:W8.meshphysical_frag};var M$={r:0,b:0,g:0},uG=new M8,EU=new J8;EU.set(-1,0,0,0,1,0,0,0,1);function dG(J,Q,$,Z,K,X){let W=new e0(0),U=K===!0?0:1,Y,q,N=null,H=0,G=null,F=new WeakMap,V=null;function L(I){let T=I.isScene===!0?I.background:null;if(T&&T.isTexture){let k=T.mapping;if((k===K7||k===h9||k===jJ||k===vJ)&&I.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=D(I);else T=Q.get(T)}return T}function D(I){let T=I.background,k=F.get(I);if(k===void 0)k={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){k.texture.removeEventListener("dispose",k.onTextureDispose),k.texture=null,k.renderTarget.dispose(),k.renderTarget=null}},F.set(I,k);let O=I.backgroundBlurriness;if(k.texture!==T||k.version!==T.pmremVersion||k.blurriness!==O){let j=T.image;if(!(j&&(T.isCubeTexture===!0?j.length===6&&j.includes(void 0)===!1:j.height>0)))return null;if(V===null)V=new FU(J);if(k.renderTarget=V.fromTexture(T,O,k.renderTarget),k.texture!==T){if(k.texture!==null)k.texture.removeEventListener("dispose",k.onTextureDispose);T.addEventListener("dispose",k.onTextureDispose),k.texture=T}k.version=T.pmremVersion,k.blurriness=O}return k.renderTarget.texture}function E(I){let T=!1,k=L(I);if(k===null)B(W,U);else if(k&&k.isColor)B(k,1),T=!0;let O=J.xr.getEnvironmentBlendMode();if(O==="additive")$.buffers.color.setClear(0,0,0,1,X);else if(O==="alpha-blend")$.buffers.color.setClear(0,0,0,0,X);if(J.autoClear||T)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(I,T){let k=L(T);if(k&&k.isCubeTexture){if(q===void 0)q=new Q0(new B8(1,1,1),new A9({name:"BackgroundCubeMaterial",uniforms:H7(Y9.backgroundCube.uniforms),vertexShader:Y9.backgroundCube.vertexShader,fragmentShader:Y9.backgroundCube.fragmentShader,side:q6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(O,j,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(q);if(q.material.uniforms.envMap.value=k,q.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(uG.makeRotationFromEuler(T.backgroundRotation)).transpose(),k.isRenderTargetTexture===!1)q.material.uniforms.backgroundRotation.value.premultiply(EU);if(q.material.toneMapped=D8.getTransfer(k.colorSpace)!==T8,N!==k||H!==k.version||G!==J.toneMapping)q.material.needsUpdate=!0,N=k,H=k.version,G=J.toneMapping;q.layers.enableAll(),I.unshift(q,q.geometry,q.material,0,0,null)}else if(k&&k.isTexture){if(Y===void 0)Y=new Q0(new s6(2,2),new A9({name:"BackgroundMaterial",uniforms:H7(Y9.background.uniforms),vertexShader:Y9.background.vertexShader,fragmentShader:Y9.background.fragmentShader,side:n7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(Y);if(Y.material.uniforms.t2D.value=k,Y.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,Y.material.toneMapped=D8.getTransfer(k.colorSpace)!==T8,k.matrixAutoUpdate===!0)k.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(k.matrix),N!==k||H!==k.version||G!==J.toneMapping)Y.material.needsUpdate=!0,N=k,H=k.version,G=J.toneMapping;Y.layers.enableAll(),I.unshift(Y,Y.geometry,Y.material,0,0,null)}}function B(I,T){I.getRGB(M$,uK(J)),$.buffers.color.setClear(M$.r,M$.g,M$.b,T,X)}function P(){if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(F=new WeakMap,V!==null)V.dispose(),V=null}return{getClearColor:function(){return W},setClearColor:function(I,T=1){W.set(I),U=T,B(W,U)},getClearAlpha:function(){return U},setClearAlpha:function(I){U=I,B(W,U)},render:E,addToRenderList:M,dispose:P}}function lG(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=G(null),X=K,W=!1;function U(w,b,f,y,p){let u=!1,g=H(w,y,f,b);if(X!==g)X=g,q(X.object);if(u=F(w,y,f,p),u)V(w,y,f,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(u||W){if(W=!1,P(w,b,f,y),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function Y(){return J.createVertexArray()}function q(w){return J.bindVertexArray(w)}function N(w){return J.deleteVertexArray(w)}function H(w,b,f,y){let p=y.wireframe===!0,u=Z[b.id];if(u===void 0)u={},Z[b.id]=u;let g=w.isInstancedMesh===!0?w.id:0,i=u[g];if(i===void 0)i={},u[g]=i;let m=i[f.id];if(m===void 0)m={},i[f.id]=m;let n=m[p];if(n===void 0)n=G(Y()),m[p]=n;return n}function G(w){let b=[],f=[],y=[];for(let p=0;p<$;p++)b[p]=0,f[p]=0,y[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:f,attributeDivisors:y,object:w,attributes:{},index:null}}function F(w,b,f,y){let p=X.attributes,u=b.attributes,g=0,i=f.getAttributes();for(let m in i)if(i[m].location>=0){let q0=p[m],U0=u[m];if(U0===void 0){if(m==="instanceMatrix"&&w.instanceMatrix)U0=w.instanceMatrix;if(m==="instanceColor"&&w.instanceColor)U0=w.instanceColor}if(q0===void 0)return!0;if(q0.attribute!==U0)return!0;if(U0&&q0.data!==U0.data)return!0;g++}if(X.attributesNum!==g)return!0;if(X.index!==y)return!0;return!1}function V(w,b,f,y){let p={},u=b.attributes,g=0,i=f.getAttributes();for(let m in i)if(i[m].location>=0){let q0=u[m];if(q0===void 0){if(m==="instanceMatrix"&&w.instanceMatrix)q0=w.instanceMatrix;if(m==="instanceColor"&&w.instanceColor)q0=w.instanceColor}let U0={};if(U0.attribute=q0,q0&&q0.data)U0.data=q0.data;p[m]=U0,g++}X.attributes=p,X.attributesNum=g,X.index=y}function L(){let w=X.newAttributes;for(let b=0,f=w.length;b<f;b++)w[b]=0}function D(w){E(w,0)}function E(w,b){let{newAttributes:f,enabledAttributes:y,attributeDivisors:p}=X;if(f[w]=1,y[w]===0)J.enableVertexAttribArray(w),y[w]=1;if(p[w]!==b)J.vertexAttribDivisor(w,b),p[w]=b}function M(){let{newAttributes:w,enabledAttributes:b}=X;for(let f=0,y=b.length;f<y;f++)if(b[f]!==w[f])J.disableVertexAttribArray(f),b[f]=0}function B(w,b,f,y,p,u,g){if(g===!0)J.vertexAttribIPointer(w,b,f,p,u);else J.vertexAttribPointer(w,b,f,y,p,u)}function P(w,b,f,y){L();let p=y.attributes,u=f.getAttributes(),g=b.defaultAttributeValues;for(let i in u){let m=u[i];if(m.location>=0){let n=p[i];if(n===void 0){if(i==="instanceMatrix"&&w.instanceMatrix)n=w.instanceMatrix;if(i==="instanceColor"&&w.instanceColor)n=w.instanceColor}if(n!==void 0){let{normalized:q0,itemSize:U0}=n,t=Q.get(n);if(t===void 0)continue;let{buffer:X0,type:v0,bytesPerElement:p0}=t,g0=v0===J.INT||v0===J.UNSIGNED_INT||n.gpuType===xZ;if(n.isInterleavedBufferAttribute){let _0=n.data,V8=_0.isInterleavedBuffer===!0?_0.stride:_0.itemSize,X8=n.offset;if(_0.isInstancedInterleavedBuffer||_0.isInstancedBufferAttribute){for(let n0=0;n0<m.locationSize;n0++)E(m.location+n0,_0.meshPerAttribute);if(w.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=_0.meshPerAttribute*_0.count}else for(let n0=0;n0<m.locationSize;n0++)D(m.location+n0);J.bindBuffer(J.ARRAY_BUFFER,X0);for(let n0=0;n0<m.locationSize;n0++)B(m.location+n0,U0/m.locationSize,v0,q0,V8*p0,(X8+U0/m.locationSize*n0)*p0,g0)}else{if(n.isInstancedBufferAttribute){for(let _0=0;_0<m.locationSize;_0++)E(m.location+_0,n.meshPerAttribute);if(w.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=n.meshPerAttribute*n.count}else for(let _0=0;_0<m.locationSize;_0++)D(m.location+_0);J.bindBuffer(J.ARRAY_BUFFER,X0);for(let _0=0;_0<m.locationSize;_0++)B(m.location+_0,U0/m.locationSize,v0,q0,U0*p0,U0/m.locationSize*_0*p0,g0)}}else if(g!==void 0){let q0=g[i];if(q0!==void 0)switch(q0.length){case 2:J.vertexAttrib2fv(m.location,q0);break;case 3:J.vertexAttrib3fv(m.location,q0);break;case 4:J.vertexAttrib4fv(m.location,q0);break;default:J.vertexAttrib1fv(m.location,q0)}}}}M()}function I(){j();for(let w in Z){let b=Z[w];for(let f in b){let y=b[f];for(let p in y){let u=y[p];for(let g in u)N(u[g].object),delete u[g];delete y[p]}}delete Z[w]}}function T(w){if(Z[w.id]===void 0)return;let b=Z[w.id];for(let f in b){let y=b[f];for(let p in y){let u=y[p];for(let g in u)N(u[g].object),delete u[g];delete y[p]}}delete Z[w.id]}function k(w){for(let b in Z){let f=Z[b];for(let y in f){let p=f[y];if(p[w.id]===void 0)continue;let u=p[w.id];for(let g in u)N(u[g].object),delete u[g];delete p[w.id]}}}function O(w){for(let b in Z){let f=Z[b],y=w.isInstancedMesh===!0?w.id:0,p=f[y];if(p===void 0)continue;for(let u in p){let g=p[u];for(let i in g)N(g[i].object),delete g[i];delete p[u]}if(delete f[y],Object.keys(f).length===0)delete Z[b]}}function j(){if(A(),W=!0,X===K)return;X=K,q(X.object)}function A(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:U,reset:j,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:O,releaseStatesOfProgram:k,initAttributes:L,enableAttribute:D,disableUnusedAttributes:M}}function cG(J,Q,$){let Z;function K(Y){Z=Y}function X(Y,q){J.drawArrays(Z,Y,q),$.update(q,Z,1)}function W(Y,q,N){if(N===0)return;J.drawArraysInstanced(Z,Y,q,N),$.update(q,Z,N)}function U(Y,q,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,Y,0,q,0,N);let G=0;for(let F=0;F<N;F++)G+=q[F];$.update(G,Z,1)}this.setMode=K,this.render=X,this.renderInstances=W,this.renderMultiDraw=U}function nG(J,Q,$,Z){let K;function X(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let k=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function W(k){if(k!==O9&&Z.convert(k)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(k){let O=k===K9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(k!==l6&&k!==Z9&&!O&&Z.convert(k)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(k){if(k==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";k="mediump"}if(k==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",N=Y(q);if(N!==q)s0("WebGLRenderer:",q,"not supported, using",N,"instead."),q=N;let H=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&H===!1;if($.reversedDepthBuffer===!0&&H===!1)s0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&H===!0)s0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),P=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),I=J.getParameter(J.MAX_SAMPLES),T=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:X,getMaxPrecision:Y,textureFormatReadable:W,textureTypeReadable:U,precision:q,logarithmicDepthBuffer:G,reversedDepthBuffer:H,maxTextures:F,maxVertexTextures:V,maxTextureSize:L,maxCubemapSize:D,maxAttributes:E,maxVertexUniforms:M,maxVaryings:B,maxFragmentUniforms:P,maxSamples:I,samples:T}}function sG(J){let Q=this,$=null,Z=0,K=!1,X=!1,W=new I6,U=new J8,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(H,G){let F=H.length!==0||G||Z!==0||K;return K=G,Z=H.length,F},this.beginShadows=function(){X=!0,N(null)},this.endShadows=function(){X=!1},this.setGlobalState=function(H,G){$=N(H,G,0)},this.setState=function(H,G,F){let{clippingPlanes:V,clipIntersection:L,clipShadows:D}=H,E=J.get(H);if(!K||V===null||V.length===0||X&&!D)if(X)N(null);else q();else{let M=X?0:Z,B=M*4,P=E.clippingState||null;Y.value=P,P=N(V,G,B,F);for(let I=0;I!==B;++I)P[I]=$[I];E.clippingState=P,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=M}};function q(){if(Y.value!==$)Y.value=$,Y.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(H,G,F,V){let L=H!==null?H.length:0,D=null;if(L!==0){if(D=Y.value,V!==!0||D===null){let E=F+L*4,M=G.matrixWorldInverse;if(U.getNormalMatrix(M),D===null||D.length<E)D=new Float32Array(E);for(let B=0,P=F;B!==L;++B,P+=4)W.copy(H[B]).applyMatrix4(M,U),W.normal.toArray(D,P),D[P+3]=W.constant}Y.value=D,Y.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,D}}var i5=256,iG=3,oG=20,DU=256,kU=16,aG=3,rG=new C,tG=new e0;class e7{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qX(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:X=256,position:W=rG}=K,U=this._renderer;this._setSize(X);let Y=this._allocateTarget(),q=this._getSourceTarget(!0);if(Q>0)q.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:H,autoClearDepth:G,autoClearStencil:F}=U,V=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,V===null)J.background=U.getClearColor(tG);let L=new sJ($,Z,q);if(L.position.copy(W),L.update(U,J),U.autoClear=N,U.autoClearColor=H,U.autoClearDepth=G,U.autoClearStencil=F,J.background=V,Q>0)q.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(i5,bJ(J))}_fromTexture(J,Q){if(J.mapping===K7||J.mapping===h9)this._setSize(J.image.length===0?i5:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=P$(J,!1,!1),$=Math.log2(J)-iG;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=P$(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=eG(),this._integrationMaterial=JH();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/kU);for(let X=0;X<=$;X++){let W=e7.lodToRoughness(X,$);if(X>$-aG)K.roughness.value=W,this._cubeMapGenerator.render(J,X,this._integrationMaterial);else{let U=W>0?Math.log2(Q)+0.5*Math.log2(6/(DU*Math.pow(W,4)))+0.5:0;Z.roughness.value=W,Z.lodBias.value=U,this._cubeMapGenerator.render(J,X,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=QH();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function eG(){return JJ("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${DU}u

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
	`)}function JH(){return JJ("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kU}},`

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
	`)}function QH(){return JJ("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oG}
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
	`)}function $H(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(G,F=!1){if(G===null||G===void 0)return null;if(F)return W(G);return X(G)}function X(G){if(G&&G.isTexture){let F=G.mapping;if(F===jJ||F===vJ)if(Q.has(G)){let V=Q.get(G).texture;return U(V,G.mapping)}else{let V=G.image;if(V&&V.height>0){let L=new A$(V.height);return L.fromEquirectangularTexture(J,G),Q.set(G,L),G.addEventListener("dispose",q),U(L.texture,G.mapping)}else return null}}return G}function W(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let F=G.mapping,V=F===jJ||F===vJ,L=F===K7||F===h9;if(V||L){let D=$.get(G),E=D!==void 0?D.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==E){if(Z===null)Z=new e7(J);return D=V?Z.fromEquirectangular(G,D):Z.fromCubemap(G,D),D.texture.pmremVersion=G.pmremVersion,$.set(G,D),D.texture}else if(D!==void 0)return D.texture;else{let M=G.image;if(V&&M&&M.height>0||L&&M&&Y(M)){if(Z===null)Z=new e7(J);return D=V?Z.fromEquirectangular(G):Z.fromCubemap(G),D.texture.pmremVersion=G.pmremVersion,$.set(G,D),G.addEventListener("dispose",N),D.texture}else return null}}}return G}function U(G,F){if(F===jJ)G.mapping=K7;else if(F===vJ)G.mapping=h9;return G}function Y(G){let F=0,V=6;for(let L=0;L<V;L++)if(G[L]!==void 0)F++;return F===V}function q(G){let F=G.target;F.removeEventListener("dispose",q);let V=Q.get(F);if(V!==void 0)Q.delete(F),V.dispose()}function N(G){let F=G.target;F.removeEventListener("dispose",N);let V=$.get(F);if(V!==void 0)$.delete(F),V.dispose()}function H(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:H}}function ZH(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)Q9("WebGLRenderer: "+Z+" extension not supported.");return K}}}function KH(J,Q,$,Z){let K={},X=new WeakMap,W=new FinalizationRegistry((V)=>delete K[V]);function U(V){Y(V.target)}function Y(V){if(V.index!==null)Q.remove(V.index);for(let D in V.attributes)Q.remove(V.attributes[D]);V.removeEventListener("dispose",U),delete K[V.id],W.unregister(V);let L=X.get(V);if(L)Q.remove(L),X.delete(V);if(Z.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function q(V,L){if(K[L.id]!==void 0)return L;return L.addEventListener("dispose",U),K[L.id]=new WeakRef(L),W.register(L,L.id,L),$.memory.geometries++,L}function N(V){let L=V.attributes;for(let D in L)Q.update(L[D],J.ARRAY_BUFFER)}function H(V){let L=V.index,D=V.attributes.position,E=0;if(D===void 0)return;let M=L!==null?L.count:D.count-1,P=new(D.count>=65535?J$:eQ)(Math.ceil(M/3)*6,1),I=P.array;if(L!==null){let k=L.array;E=L.version;for(let O=0,j=0;O<M;O+=3){let A=k[O+0],w=k[O+1],b=k[O+2];I[j++]=A,I[j++]=w,I[j++]=w,I[j++]=b,I[j++]=b,I[j++]=A}}else{E=D.version;for(let k=0,O=0;k<M;k+=3){let j=k+0,A=k+1,w=k+2;I[O++]=j,I[O++]=A,I[O++]=A,I[O++]=w,I[O++]=w,I[O++]=j}}P.version=E;let T=X.get(V);if(T)Q.remove(T);X.set(V,P)}function G(V){let L=X.get(V);if(L){let D=V.index;if(D!==null){if(L.version<D.version)H(V)}}else H(V);return X.get(V)}function F(){for(let V in K){let L=K[V].deref();if(L!==void 0)Y(L)}}return{get:q,update:N,getWireframeAttribute:G,dispose:F}}function XH(J,Q,$){let Z;function K(H){Z=H}let X,W;function U(H){X=H.type,W=H.bytesPerElement}function Y(H,G){J.drawElements(Z,G,X,H*W),$.update(G,Z,1)}function q(H,G,F){if(F===0)return;J.drawElementsInstanced(Z,G,X,H*W,F),$.update(G,Z,F)}function N(H,G,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,G,0,X,H,0,F);let L=0;for(let D=0;D<F;D++)L+=G[D];$.update(L,Z,1)}this.setMode=K,this.setIndex=U,this.render=Y,this.renderInstances=q,this.renderMultiDraw=N}function WH(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(X,W,U){switch($.calls++,W){case J.TRIANGLES:$.triangles+=U*(X/3);break;case J.LINES:$.lines+=U*(X/2);break;case J.LINE_STRIP:$.lines+=U*(X-1);break;case J.LINE_LOOP:$.lines+=U*X;break;case J.POINTS:$.points+=U*X;break;default:c0("WebGLInfo: Unknown draw mode:",W);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function UH(J,Q,$){let Z=new WeakMap,K=new v8;function X(W,U,Y){let q=W.morphTargetInfluences,N=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,H=N!==void 0?N.length:0,G=Z.get(U);if(G===void 0||G.count!==H){let j=function(){k.dispose(),Z.delete(U),U.removeEventListener("dispose",j)};if(G!==void 0)G.texture.dispose();let F=U.morphAttributes.position!==void 0,V=U.morphAttributes.normal!==void 0,L=U.morphAttributes.color!==void 0,D=U.morphAttributes.position||[],E=U.morphAttributes.normal||[],M=U.morphAttributes.color||[],B=0;if(F===!0)B=1;if(V===!0)B=2;if(L===!0)B=3;let P=U.attributes.position.count*B,I=1;if(P>Q.maxTextureSize)I=Math.ceil(P/Q.maxTextureSize),P=Q.maxTextureSize;let T=new Float32Array(P*I*4*H),k=new tQ(T,P,I,H);k.type=Z9,k.needsUpdate=!0;let O=B*4;for(let A=0;A<H;A++){let w=D[A],b=E[A],f=M[A],y=P*I*4*A;for(let p=0;p<w.count;p++){let u=p*O;if(F===!0)K.fromBufferAttribute(w,p),T[y+u+0]=K.x,T[y+u+1]=K.y,T[y+u+2]=K.z,T[y+u+3]=0;if(V===!0)K.fromBufferAttribute(b,p),T[y+u+4]=K.x,T[y+u+5]=K.y,T[y+u+6]=K.z,T[y+u+7]=0;if(L===!0)K.fromBufferAttribute(f,p),T[y+u+8]=K.x,T[y+u+9]=K.y,T[y+u+10]=K.z,T[y+u+11]=f.itemSize===4?K.w:1}}G={count:H,texture:k,size:new a(P,I)},Z.set(U,G),U.addEventListener("dispose",j)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",W.morphTexture,$);else{let F=0;for(let L=0;L<q.length;L++)F+=q[L];let V=U.morphTargetsRelative?1:1-F;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",V),Y.getUniforms().setValue(J,"morphTargetInfluences",q)}Y.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:X}}function YH(J,Q,$,Z,K){let X=new WeakMap;function W(q){let N=K.render.frame,H=q.geometry,G=Q.get(q,H);if(X.get(G)!==N)Q.update(G),X.set(G,N);if(q.isInstancedMesh){if(q.hasEventListener("dispose",Y)===!1)q.addEventListener("dispose",Y);if(X.get(q)!==N){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);X.set(q,N)}}if(q.isSkinnedMesh){let F=q.skeleton;if(X.get(F)!==N)F.update(),X.set(F,N)}return G}function U(){X=new WeakMap}function Y(q){let N=q.target;if(N.removeEventListener("dispose",Y),Z.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:W,dispose:U}}var qH={[SZ]:"LINEAR_TONE_MAPPING",[jZ]:"REINHARD_TONE_MAPPING",[vZ]:"CINEON_TONE_MAPPING",[SJ]:"ACES_FILMIC_TONE_MAPPING",[yZ]:"AGX_TONE_MAPPING",[bZ]:"NEUTRAL_TONE_MAPPING",[fZ]:"CUSTOM_TONE_MAPPING"};function NH(J,Q,$,Z,K,X){let W=new S6(Q,$,{type:J,depthBuffer:K,stencilBuffer:X,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,Y=null,q=null,N=new m8;N.setAttribute("position",new z8([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new z8([0,2,0,0,2,0],2));let H=new dK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new Q0(N,H),F=new z$(-1,1,1,-1,0,1),V=null,L=null,D=!1,E,M=null,B=[],P=!1,I=performance.now();this.setSize=function(T,k){if(W.setSize(T,k),U!==null)U.setSize(T,k);if(Y!==null)Y.setSize(T,k);for(let O=0;O<B.length;O++){let j=B[O];if(j.setSize)j.setSize(T,k)}},this.setEffects=function(T){B=T,P=B.length>0&&B[0].isRenderPass===!0;let{width:k,height:O}=W;if(B.length>0&&U===null)U=new S6(k,O,{type:K9,depthBuffer:!1,stencilBuffer:!1}),Y=new S6(k,O,{type:K9,depthBuffer:!1,stencilBuffer:!1});let j=K===!0&&B.some((A)=>A.needsDepthTexture===!0);if(j!==(W.depthTexture!==null)){if(j===!0&&q===null){if(q=new u9(k,O),X===!0)q.format=M9,q.type=X7}W.dispose(),W.depthTexture=j?q:null,W.resolveDepthBuffer=j,W.storeMultisampledDepthBuffer=j}for(let A=0;A<B.length;A++){let w=B[A];if(w.setSize)w.setSize(k,O);if(j&&w.needsDepthTexture===!0&&w.setDepthTexture)w.setDepthTexture(q)}},this.begin=function(T,k){if(D)return!1;if(T.toneMapping===$9&&B.length===0)return!1;if(M=k,k!==null){let{width:O,height:j}=k;if(W.width!==O||W.height!==j)this.setSize(O,j)}if(P===!1)T.setRenderTarget(W);return E=T.toneMapping,T.toneMapping=$9,!0},this.hasRenderPass=function(){return P},this.end=function(T){T.toneMapping=E,D=!0;let k=performance.now(),O=(k-I)/1000;I=k;let j=W,A=U;for(let w=0;w<B.length;w++){let b=B[w];if(b.enabled===!1)continue;if(b.render(T,A,j,O),b.needsSwap!==!1)j=A,A=A===U?Y:U}if(V!==T.outputColorSpace||L!==T.toneMapping){if(V=T.outputColorSpace,L=T.toneMapping,H.defines={},D8.getTransfer(V)===T8)H.defines.SRGB_TRANSFER="";let w=qH[L];if(w)H.defines[w]="";H.needsUpdate=!0}H.uniforms.tDiffuse.value=j.texture,T.setRenderTarget(M),T.render(G,F),M=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(W.dispose(),U!==null)U.dispose();if(Y!==null)Y.dispose();if(q!==null)q.dispose();N.dispose(),H.dispose()}}var VU=new Q6,zU=new u9(1,1),RU=new U$(1),LU=new tQ,OU=new vK,MU=new W$,o5=[],a5=[],r5=new Float32Array(16),t5=new Float32Array(9),e5=new Float32Array(4);function QJ(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,X=o5[K];if(X===void 0)X=new Float32Array(K),o5[K]=X;if(Q!==0){Z.toArray(X,0);for(let W=1,U=0;W!==Q;++W)U+=$,J[W].toArray(X,U)}return X}function i8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function o8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function C$(J,Q){let $=a5[Q];if($===void 0)$=new Int32Array(Q),a5[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function GH(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function HH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(i8($,Q))return;J.uniform2fv(this.addr,Q),o8($,Q)}}function FH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(i8($,Q))return;J.uniform3fv(this.addr,Q),o8($,Q)}}function EH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(i8($,Q))return;J.uniform4fv(this.addr,Q),o8($,Q)}}function DH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(i8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),o8($,Q)}else{if(i8($,Z))return;e5.set(Z),J.uniformMatrix2fv(this.addr,!1,e5),o8($,Z)}}function kH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(i8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),o8($,Q)}else{if(i8($,Z))return;t5.set(Z),J.uniformMatrix3fv(this.addr,!1,t5),o8($,Z)}}function VH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(i8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),o8($,Q)}else{if(i8($,Z))return;r5.set(Z),J.uniformMatrix4fv(this.addr,!1,r5),o8($,Z)}}function zH(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function RH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(i8($,Q))return;J.uniform2iv(this.addr,Q),o8($,Q)}}function LH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(i8($,Q))return;J.uniform3iv(this.addr,Q),o8($,Q)}}function OH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(i8($,Q))return;J.uniform4iv(this.addr,Q),o8($,Q)}}function MH(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function BH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(i8($,Q))return;J.uniform2uiv(this.addr,Q),o8($,Q)}}function PH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(i8($,Q))return;J.uniform3uiv(this.addr,Q),o8($,Q)}}function AH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(i8($,Q))return;J.uniform4uiv(this.addr,Q),o8($,Q)}}function _$(J){if(J.version===0)J.compareFunction=AK,J.needsUpdate=!0;return J}function CH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===J.SAMPLER_2D_SHADOW)X=_$(zU);else X=VU;$.setTexture2D(Q||X,K)}function _H(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||OU,K)}function IH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=_$(RU);else X=MU;$.setTextureCube(Q||X,K)}function wH(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||LU,K)}function TH(J){switch(J){case 5126:return GH;case 35664:return HH;case 35665:return FH;case 35666:return EH;case 35674:return DH;case 35675:return kH;case 35676:return VH;case 5124:case 35670:return zH;case 35667:case 35671:return RH;case 35668:case 35672:return LH;case 35669:case 35673:return OH;case 5125:return MH;case 36294:return BH;case 36295:return PH;case 36296:return AH;case 35678:case 36198:case 36298:case 36306:case 35682:return CH;case 35679:case 36299:case 36307:return _H;case 35680:case 36300:case 36308:case 36293:return IH;case 36289:case 36303:case 36311:case 36292:return wH}}function SH(J,Q){J.uniform1fv(this.addr,Q)}function jH(J,Q){let $=QJ(Q,this.size,2);J.uniform2fv(this.addr,$)}function vH(J,Q){let $=QJ(Q,this.size,3);J.uniform3fv(this.addr,$)}function fH(J,Q){let $=QJ(Q,this.size,4);J.uniform4fv(this.addr,$)}function yH(J,Q){let $=QJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function bH(J,Q){let $=QJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function hH(J,Q){let $=QJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function xH(J,Q){J.uniform1iv(this.addr,Q)}function gH(J,Q){J.uniform2iv(this.addr,Q)}function pH(J,Q){J.uniform3iv(this.addr,Q)}function mH(J,Q){J.uniform4iv(this.addr,Q)}function uH(J,Q){J.uniform1uiv(this.addr,Q)}function dH(J,Q){J.uniform2uiv(this.addr,Q)}function lH(J,Q){J.uniform3uiv(this.addr,Q)}function cH(J,Q){J.uniform4uiv(this.addr,Q)}function nH(J,Q,$){let Z=this.cache,K=Q.length,X=C$($,K);if(!i8(Z,X))J.uniform1iv(this.addr,X),o8(Z,X);let W;if(this.type===J.SAMPLER_2D_SHADOW)W=_$(zU);else W=VU;for(let U=0;U!==K;++U)$.setTexture2D(Q[U]||W,X[U])}function sH(J,Q,$){let Z=this.cache,K=Q.length,X=C$($,K);if(!i8(Z,X))J.uniform1iv(this.addr,X),o8(Z,X);for(let W=0;W!==K;++W)$.setTexture3D(Q[W]||OU,X[W])}function iH(J,Q,$){let Z=this.cache,K=Q.length,X=C$($,K);if(!i8(Z,X))J.uniform1iv(this.addr,X),o8(Z,X);let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=_$(RU);else W=MU;for(let U=0;U!==K;++U)$.setTextureCube(Q[U]||W,X[U])}function oH(J,Q,$){let Z=this.cache,K=Q.length,X=C$($,K);if(!i8(Z,X))J.uniform1iv(this.addr,X),o8(Z,X);for(let W=0;W!==K;++W)$.setTexture2DArray(Q[W]||LU,X[W])}function aH(J){switch(J){case 5126:return SH;case 35664:return jH;case 35665:return vH;case 35666:return fH;case 35674:return yH;case 35675:return bH;case 35676:return hH;case 5124:case 35670:return xH;case 35667:case 35671:return gH;case 35668:case 35672:return pH;case 35669:case 35673:return mH;case 5125:return uH;case 36294:return dH;case 36295:return lH;case 36296:return cH;case 35678:case 36198:case 36298:case 36306:case 35682:return nH;case 35679:case 36299:case 36307:return sH;case 35680:case 36300:case 36308:case 36293:return iH;case 36289:case 36303:case 36311:case 36292:return oH}}class BU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=TH(Q.type)}}class PU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=aH(Q.type)}}class AU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,X=Z.length;K!==X;++K){let W=Z[K];W.setValue(J,Q[W.id],$)}}}var WX=/(\w+)(\])?(\[|\.)?/g;function JU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function rH(J,Q,$){let Z=J.name,K=Z.length;WX.lastIndex=0;while(!0){let X=WX.exec(Z),W=WX.lastIndex,U=X[1],Y=X[2]==="]",q=X[3];if(Y)U=U|0;if(q===void 0||q==="["&&W+2===K){JU($,q===void 0?new BU(U,J,Q):new PU(U,J,Q));break}else{let H=$.map[U];if(H===void 0)H=new AU(U),JU($,H);$=H}}}class rJ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let X=0;X<$;++X){let W=J.getActiveUniform(Q,X),U=J.getUniformLocation(Q,W.name);rH(W,U,this)}let Z=[],K=[];for(let X of this.seq)if(X.type===J.SAMPLER_2D_SHADOW||X.type===J.SAMPLER_CUBE_SHADOW||X.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(X);else K.push(X);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,X=Q.length;K!==X;++K){let W=Q[K],U=$[W.id];if(U.needsUpdate!==!1)W.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let X=J[Z];if(X.id in Q)$.push(X)}return $}}function QU(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var tH=37297,eH=0;function JF(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),X=Math.min(Q+6,$.length);for(let W=K;W<X;W++){let U=W+1;Z.push(`${U===Q?">":" "} ${U}: ${$[W]}`)}return Z.join(`
`)}var $U=new J8;function QF(J){D8._getMatrix($U,D8.workingColorSpace,J);let Q=`mat3( ${$U.elements.map(($)=>$.toFixed(4))} )`;switch(D8.getTransfer(J)){case MK:return[Q,"LinearTransferOETF"];case T8:return[Q,"sRGBTransferOETF"];default:return s0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function ZU(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),X=(J.getShaderInfoLog(Q)||"").trim();if(Z&&X==="")return"";let W=/ERROR: 0:(\d+)/.exec(X);if(W){let U=parseInt(W[1]);return $.toUpperCase()+`

`+X+`

`+JF(J.getShaderSource(Q),U)}else return X}function $F(J,Q){let $=QF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ZF={[SZ]:"Linear",[jZ]:"Reinhard",[vZ]:"Cineon",[SJ]:"ACESFilmic",[yZ]:"AgX",[bZ]:"Neutral",[fZ]:"Custom"};function KF(J,Q){let $=ZF[Q];if($===void 0)return s0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var B$=new C;function XF(){D8.getLuminanceCoefficients(B$);let J=B$.x.toFixed(4),Q=B$.y.toFixed(4),$=B$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function WF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aJ).join(`
`)}function UF(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function YF(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let X=J.getActiveAttrib(Q,K),W=X.name,U=1;if(X.type===J.FLOAT_MAT2)U=2;if(X.type===J.FLOAT_MAT3)U=3;if(X.type===J.FLOAT_MAT4)U=4;$[W]={type:X.type,location:J.getAttribLocation(Q,W),locationSize:U}}return $}function aJ(J){return J!==""}function KU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function XU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var qF=/^[ \t]*#include +<([\w\d./]+)>/gm;function YX(J){return J.replace(qF,NF)}function NF(J,Q){let $=W8[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return YX($)}var GF=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function WU(J){return J.replace(GF,HF)}function HF(J,Q,$,Z){let K="";for(let X=parseInt(Q);X<parseInt($);X++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+X+" ]").replace(/UNROLLED_LOOP_INDEX/g,X);return K}function UU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var FF={[wJ]:"SHADOWMAP_TYPE_PCF",[c7]:"SHADOWMAP_TYPE_VSM"};function EF(J){return FF[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var DF={[h9]:"ENVMAP_MODE_REFRACTION"};function kF(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return DF[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VF={[q5]:"ENVMAP_BLENDING_MULTIPLY",[N5]:"ENVMAP_BLENDING_MIX",[G5]:"ENVMAP_BLENDING_ADD"};function zF(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return VF[J.combine]||"ENVMAP_BLENDING_NONE"}function RF(J,Q,$,Z){let K=J.getContext(),X=$.defines,W=$.vertexShader,U=$.fragmentShader,Y=EF($),q=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=kF($),H=zF($),G=WF($),F=UF(X),V=K.createProgram(),L,D,E=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(aJ).join(`
`),L.length>0)L+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(aJ).join(`
`),D.length>0)D+=`
`}else L=[UU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(aJ).join(`
`),D=[UU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+N:"",$.envMap?"#define "+H:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==$9?"#define TONE_MAPPING":"",$.toneMapping!==$9?W8.tonemapping_pars_fragment:"",$.toneMapping!==$9?KF("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",W8.colorspace_pars_fragment,$F("linearToOutputTexel",$.outputColorSpace),XF(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(aJ).join(`
`);if(W=YX(W),W=KU(W,$),W=XU(W,$),U=YX(U),U=KU(U,$),U=XU(U,$),W=WU(W),U=WU(U),$.isRawShaderMaterial!==!0)E=`#version 300 es
`,L=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,D=["#define varying in",$.glslVersion===CK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===CK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let M=E+L+W,B=E+D+U,P=QU(K,K.VERTEX_SHADER,M),I=QU(K,K.FRAGMENT_SHADER,B);if(K.attachShader(V,P),K.attachShader(V,I),$.index0AttributeName!==void 0)K.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function T(A){if(J.debug.checkShaderErrors){let w=K.getProgramInfoLog(V)||"",b=K.getShaderInfoLog(P)||"",f=K.getShaderInfoLog(I)||"",y=w.trim(),p=b.trim(),u=f.trim(),g=!0,i=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,V,P,I);else{let m=ZU(K,P,"vertex"),n=ZU(K,I,"fragment");c0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+y+`
`+m+`
`+n)}else if(y!=="")s0("WebGLProgram: Program Info Log:",y);else if(p===""||u==="")i=!1;if(i)A.diagnostics={runnable:g,programLog:y,vertexShader:{log:p,prefix:L},fragmentShader:{log:u,prefix:D}}}K.deleteShader(P),K.deleteShader(I),k=new rJ(K,V),O=YF(K,V)}let k;this.getUniforms=function(){if(k===void 0)T(this);return k};let O;this.getAttributes=function(){if(O===void 0)T(this);return O};let j=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(j===!1)j=K.getProgramParameter(V,tH);return j},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=eH++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=P,this.fragmentShader=I,this}var LF=0;class CU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new _U(J),Q.set(J,$);return $}}class _U{constructor(J){this.id=LF++,this.code=J,this.usedTimes=0}}function OF(J){return J===U7||J===oQ||J===aQ}function MF(J,Q,$,Z,K,X){let W=new xJ,U=new CU,Y=new Set,q=[],N=new Map,H=Z.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(k){if(Y.add(k),k===0)return"uv";return`uv${k}`}function V(k,O,j,A,w,b){let f=A.fog,y=w.geometry,p=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?A.environment:null,u=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,g=Q.get(k.envMap||p,u),i=G[k.type],m=Z.precision;if(k.precision!==null){if(m=Z.getMaxPrecision(k.precision),m!==k.precision)s0("WebGLProgram.getParameters:",k.precision,"not supported, using",m,"instead.")}let n=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,q0=n!==void 0?n.length:0,U0=0;if(y.morphAttributes.position!==void 0)U0=1;if(y.morphAttributes.normal!==void 0)U0=2;if(y.morphAttributes.color!==void 0)U0=3;let t,X0,v0,p0;if(i){let B0=Y9[i];t=B0.vertexShader,X0=B0.fragmentShader}else{t=k.vertexShader,X0=k.fragmentShader;let B0=U.getVertexShaderStage(k),q8=U.getFragmentShaderStage(k);U.update(k,B0,q8),v0=B0.id,p0=q8.id}let g0=J.getRenderTarget(),_0=J.state.buffers.depth.getReversed(),V8=w.isInstancedMesh===!0,X8=w.isBatchedMesh===!0,n0=!!k.map,k8=!!k.matcap,Z0=!!g,H0=Z0&&g.isPMREMTexture===!0,E0=!!k.aoMap,I0=!!k.lightMap,w0=!!k.bumpMap&&k.wireframe===!1,m0=!!k.normalMap,x0=!!k.displacementMap,N8=!!k.emissiveMap,Y8=!!k.metalnessMap,L8=!!k.roughnessMap,x=k.anisotropy>0,c8=k.clearcoat>0,$8=k.diffuseRoughness>0,x8=k.dispersion>0,V0=k.retroreflectivity>0,C8=k.iridescence>0,i0=k.sheen>0,r0=k.transmission>0,n8=x&&!!k.anisotropyMap,_=c8&&!!k.clearcoatMap,z=c8&&!!k.clearcoatNormalMap,d=c8&&!!k.clearcoatRoughnessMap,Y0=$8&&!!k.diffuseRoughnessMap,J0=C8&&!!k.iridescenceMap,F0=C8&&!!k.iridescenceThicknessMap,z0=i0&&!!k.sheenColorMap,o=i0&&!!k.sheenRoughnessMap,e=!!k.specularMap,k0=!!k.specularColorMap,u0=!!k.specularIntensityMap,v=r0&&!!k.transmissionMap,r=r0&&!!k.thicknessMap,K0=!!k.gradientMap,G0=!!k.alphaMap,M0=k.alphaTest>0,A0=!!k.alphaHash,T0=!!k.extensions,D0=$9;if(k.toneMapped){if(g0===null||g0.isXRRenderTarget===!0)D0=J.toneMapping}let K8=H0?g.isCompressedCubeTexture?g.image[0].mipmaps:g.mipmaps:null,h0={shaderID:i,shaderType:k.type,shaderName:k.name,vertexShader:t,fragmentShader:X0,defines:k.defines,customVertexShaderID:v0,customFragmentShaderID:p0,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:m,batching:X8,batchingColor:X8&&w._colorsTexture!==null,instancing:V8,instancingColor:V8&&w.instanceColor!==null,instancingMorph:V8&&w.morphTexture!==null,outputColorSpace:g0===null?J.outputColorSpace:g0.isXRRenderTarget===!0?g0.texture.colorSpace:D8.workingColorSpace,alphaToCoverage:!!k.alphaToCoverage,map:n0,matcap:k8,envMap:Z0,envMapMode:Z0&&g.mapping,envMapPMREM:H0,envMapMaxLod:H0?K8.length-1:null,envMapSize:H0?K8[0].width:null,aoMap:E0,lightMap:I0,bumpMap:w0,normalMap:m0,displacementMap:x0,emissiveMap:N8,normalMapObjectSpace:m0&&k.normalMapType===O5,normalMapTangentSpace:m0&&k.normalMapType===LK,packedNormalMap:m0&&k.normalMapType===LK&&OF(k.normalMap.format),metalnessMap:Y8,roughnessMap:L8,anisotropy:x,anisotropyMap:n8,clearcoat:c8,clearcoatMap:_,clearcoatNormalMap:z,clearcoatRoughnessMap:d,diffuseRoughness:$8,diffuseRoughnessMap:Y0,dispersion:x8,retroreflection:V0,iridescence:C8,iridescenceMap:J0,iridescenceThicknessMap:F0,sheen:i0,sheenColorMap:z0,sheenRoughnessMap:o,specularMap:e,specularColorMap:k0,specularIntensityMap:u0,transmission:r0,transmissionMap:v,thicknessMap:r,gradientMap:K0,opaque:k.transparent===!1&&k.blending===TJ&&k.alphaToCoverage===!1,alphaMap:G0,alphaTest:M0,alphaHash:A0,combine:k.combine,mapUv:n0&&F(k.map.channel),aoMapUv:E0&&F(k.aoMap.channel),lightMapUv:I0&&F(k.lightMap.channel),bumpMapUv:w0&&F(k.bumpMap.channel),normalMapUv:m0&&F(k.normalMap.channel),displacementMapUv:x0&&F(k.displacementMap.channel),emissiveMapUv:N8&&F(k.emissiveMap.channel),metalnessMapUv:Y8&&F(k.metalnessMap.channel),roughnessMapUv:L8&&F(k.roughnessMap.channel),anisotropyMapUv:n8&&F(k.anisotropyMap.channel),clearcoatMapUv:_&&F(k.clearcoatMap.channel),clearcoatNormalMapUv:z&&F(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:d&&F(k.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y0&&F(k.diffuseRoughnessMap.channel),iridescenceMapUv:J0&&F(k.iridescenceMap.channel),iridescenceThicknessMapUv:F0&&F(k.iridescenceThicknessMap.channel),sheenColorMapUv:z0&&F(k.sheenColorMap.channel),sheenRoughnessMapUv:o&&F(k.sheenRoughnessMap.channel),specularMapUv:e&&F(k.specularMap.channel),specularColorMapUv:k0&&F(k.specularColorMap.channel),specularIntensityMapUv:u0&&F(k.specularIntensityMap.channel),transmissionMapUv:v&&F(k.transmissionMap.channel),thicknessMapUv:r&&F(k.thicknessMap.channel),alphaMapUv:G0&&F(k.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(m0||x),vertexNormals:!!y.attributes.normal,vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!y.attributes.uv&&(n0||G0),fog:!!f,useFog:k.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:k.wireframe===!1&&(k.flatShading===!0||y.attributes.normal===void 0&&m0===!1&&(k.isMeshLambertMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isMeshPhysicalMaterial)),sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:H,reversedDepthBuffer:_0,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:q0,morphTextureStride:U0,numSunLights:O.sun.length,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numSunLightShadows:O.sunShadowMap.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter((B0)=>B0.texture!==null).length,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:k.dithering,shadowMapEnabled:J.shadowMap.enabled&&j.length>0,shadowMapType:J.shadowMap.type,toneMapping:D0,decodeVideoTexture:n0&&k.map.isVideoTexture===!0&&D8.getTransfer(k.map.colorSpace)===T8,decodeVideoTextureEmissive:N8&&k.emissiveMap.isVideoTexture===!0&&D8.getTransfer(k.emissiveMap.colorSpace)===T8,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===J6,flipSided:k.side===q6,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:T0&&k.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(T0&&k.extensions.multiDraw===!0||X8)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return h0.vertexUv1s=Y.has(1),h0.vertexUv2s=Y.has(2),h0.vertexUv3s=Y.has(3),Y.clear(),h0}function L(k){let O=[];if(k.shaderID)O.push(k.shaderID);else O.push(k.customVertexShaderID),O.push(k.customFragmentShaderID);if(k.defines!==void 0)for(let j in k.defines)O.push(j),O.push(k.defines[j]);if(k.isRawShaderMaterial===!1)D(O,k),E(O,k);return O.push(k.customProgramCacheKey),O.join()}function D(k,O){k.push(O.precision),k.push(O.outputColorSpace),k.push(O.envMapMode),k.push(O.envMapPMREM),k.push(O.envMapMaxLod),k.push(O.envMapSize),k.push(O.mapUv),k.push(O.alphaMapUv),k.push(O.lightMapUv),k.push(O.aoMapUv),k.push(O.bumpMapUv),k.push(O.normalMapUv),k.push(O.displacementMapUv),k.push(O.emissiveMapUv),k.push(O.metalnessMapUv),k.push(O.roughnessMapUv),k.push(O.anisotropyMapUv),k.push(O.clearcoatMapUv),k.push(O.clearcoatNormalMapUv),k.push(O.clearcoatRoughnessMapUv),k.push(O.diffuseRoughnessMapUv),k.push(O.iridescenceMapUv),k.push(O.iridescenceThicknessMapUv),k.push(O.sheenColorMapUv),k.push(O.sheenRoughnessMapUv),k.push(O.specularMapUv),k.push(O.specularColorMapUv),k.push(O.specularIntensityMapUv),k.push(O.transmissionMapUv),k.push(O.thicknessMapUv),k.push(O.combine),k.push(O.fogExp2),k.push(O.sizeAttenuation),k.push(O.morphTargetsCount),k.push(O.numSunLights),k.push(O.numDirLights),k.push(O.numPointLights),k.push(O.numSpotLights),k.push(O.numSpotLightMaps),k.push(O.numHemiLights),k.push(O.numRectAreaLights),k.push(O.numSunLightShadows),k.push(O.numDirLightShadows),k.push(O.numPointLightShadows),k.push(O.numSpotLightShadows),k.push(O.numSpotLightShadowsWithMaps),k.push(O.numLightProbeGrids),k.push(O.shadowMapType),k.push(O.toneMapping),k.push(O.numClippingPlanes),k.push(O.numClipIntersection),k.push(O.depthPacking)}function E(k,O){if(W.disableAll(),O.instancing)W.enable(0);if(O.instancingColor)W.enable(1);if(O.instancingMorph)W.enable(2);if(O.matcap)W.enable(3);if(O.envMap)W.enable(4);if(O.normalMapObjectSpace)W.enable(5);if(O.normalMapTangentSpace)W.enable(6);if(O.clearcoat)W.enable(7);if(O.iridescence)W.enable(8);if(O.alphaTest)W.enable(9);if(O.vertexColors)W.enable(10);if(O.vertexAlphas)W.enable(11);if(O.vertexUv1s)W.enable(12);if(O.vertexUv2s)W.enable(13);if(O.vertexUv3s)W.enable(14);if(O.vertexTangents)W.enable(15);if(O.anisotropy)W.enable(16);if(O.alphaHash)W.enable(17);if(O.batching)W.enable(18);if(O.dispersion)W.enable(19);if(O.retroreflection)W.enable(24);if(O.diffuseRoughness)W.enable(25);if(O.batchingColor)W.enable(20);if(O.gradientMap)W.enable(21);if(O.packedNormalMap)W.enable(22);if(O.vertexNormals)W.enable(23);if(k.push(W.mask),W.disableAll(),O.fog)W.enable(0);if(O.useFog)W.enable(1);if(O.flatShading)W.enable(2);if(O.logarithmicDepthBuffer)W.enable(3);if(O.reversedDepthBuffer)W.enable(4);if(O.skinning)W.enable(5);if(O.morphTargets)W.enable(6);if(O.morphNormals)W.enable(7);if(O.morphColors)W.enable(8);if(O.premultipliedAlpha)W.enable(9);if(O.shadowMapEnabled)W.enable(10);if(O.doubleSided)W.enable(11);if(O.flipSided)W.enable(12);if(O.useDepthPacking)W.enable(13);if(O.dithering)W.enable(14);if(O.transmission)W.enable(15);if(O.sheen)W.enable(16);if(O.opaque)W.enable(17);if(O.pointsUvs)W.enable(18);if(O.decodeVideoTexture)W.enable(19);if(O.decodeVideoTextureEmissive)W.enable(20);if(O.alphaToCoverage)W.enable(21);if(O.numLightProbeGrids>0)W.enable(22);if(O.hasPositionAttribute)W.enable(23);k.push(W.mask)}function M(k){let O=G[k.type],j;if(O){let A=Y9[O];j=x5.clone(A.uniforms)}else j=k.uniforms;return j}function B(k,O){let j=N.get(O);if(j!==void 0)++j.usedTimes;else j=new RF(J,O,k,K),q.push(j),N.set(O,j);return j}function P(k){if(--k.usedTimes===0){let O=q.indexOf(k);q[O]=q[q.length-1],q.pop(),N.delete(k.cacheKey),k.destroy()}}function I(k){U.remove(k)}function T(){U.dispose()}return{getParameters:V,getProgramCacheKey:L,getUniforms:M,acquireProgram:B,releaseProgram:P,releaseShaderCache:I,programs:q,dispose:T}}function BF(){let J=new WeakMap;function Q(W){return J.has(W)}function $(W){let U=J.get(W);if(U===void 0)U={},J.set(W,U);return U}function Z(W){J.delete(W)}function K(W,U,Y){J.get(W)[U]=Y}function X(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:X}}function PF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function YU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function qU(){let J=[],Q=0,$=[],Z=[],K=[];function X(){Q=0,$.length=0,Z.length=0,K.length=0}function W(G){let F=0;if(G.isInstancedMesh)F+=2;if(G.isSkinnedMesh)F+=1;return F}function U(G,F,V,L,D,E){let M=J[Q];if(M===void 0)M={id:G.id,object:G,geometry:F,material:V,materialVariant:W(G),groupOrder:L,renderOrder:G.renderOrder,z:D,group:E},J[Q]=M;else M.id=G.id,M.object=G,M.geometry=F,M.material=V,M.materialVariant=W(G),M.groupOrder=L,M.renderOrder=G.renderOrder,M.z=D,M.group=E;return Q++,M}function Y(G,F,V,L,D,E,M){if(M.reversedDepth===!0)D=-D;let B=U(G,F,V,L,D,E);if(V.transmission>0)Z.push(B);else if(V.transparent===!0)K.push(B);else $.push(B)}function q(G,F,V,L,D,E){let M=U(G,F,V,L,D,E);if(V.transmission>0)Z.unshift(M);else if(V.transparent===!0)K.unshift(M);else $.unshift(M)}function N(G,F){if($.length>1)$.sort(G||PF);if(Z.length>1)Z.sort(F||YU);if(K.length>1)K.sort(F||YU)}function H(){for(let G=Q,F=J.length;G<F;G++){let V=J[G];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:X,push:Y,unshift:q,finish:H,sort:N}}function AF(){let J=new WeakMap;function Q(Z,K){let X=J.get(Z),W;if(X===void 0)W=new qU,J.set(Z,[W]);else if(K>=X.length)W=new qU,X.push(W);else W=X[K];return W}function $(){J=new WeakMap}return{get:Q,dispose:$}}function CF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new C,color:new e0};break;case"SpotLight":$={position:new C,direction:new C,color:new e0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new C,color:new e0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new C,skyColor:new e0,groundColor:new e0};break;case"RectAreaLight":$={color:new e0,position:new C,halfWidth:new C,halfHeight:new C};break}return J[Q.id]=$,$}}}function _F(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var IF=0;function wF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function TF(J){let Q=new CF,$=_F(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new C,X=new M8,W=new M8;function U(q){let N=0,H=0,G=0,F=0,V=0,L=0,D=0,E=0,M=0,B=0,P=0,I=0,T=0,k=0,O=0,j=0;q.sort(wF);for(let w=0,b=q.length;w<b;w++){let f=q[w],y=f.color,p=f.intensity,u=f.distance,g=null;if(f.shadow&&f.shadow.map)if(f.shadow.map.texture.format===U7)g=f.shadow.map.texture;else g=f.shadow.map.depthTexture||f.shadow.map.texture;if(f.isAmbientLight)N+=y.r*p,H+=y.g*p,G+=y.b*p;else if(f.isSunLight){let i=Q.get(f);if(i.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let m=f.shadow,n=$.get(f);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize.copy(m.mapSize).multiply(m.getFrameExtents()),Z.sunShadow[V]=n,Z.sunShadowMap[V]=g;let q0=m.getViewportCount();for(let U0=0;U0<q0;U0++)Z.sunShadowMatrix[L+U0]=m.getMatrix(U0),Z.sunShadowCascade[L+U0]=m._cascadeData[U0];L+=q0,V++}Z.sun[F]=i,F++}else if(f.isDirectionalLight){let i=Q.get(f);if(i.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let m=f.shadow,n=$.get(f);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,Z.directionalShadow[D]=n,Z.directionalShadowMap[D]=g,Z.directionalShadowMatrix[D]=f.shadow.matrix,I++}Z.directional[D]=i,D++}else if(f.isSpotLight){let i=Q.get(f);i.position.setFromMatrixPosition(f.matrixWorld),i.color.copy(y).multiplyScalar(p),i.distance=u,i.coneCos=Math.cos(f.angle),i.penumbraCos=Math.cos(f.angle*(1-f.penumbra)),i.decay=f.decay,Z.spot[M]=i;let m=f.shadow;if(f.map){if(Z.spotLightMap[O]=f.map,O++,m.updateMatrices(f),f.castShadow)j++}if(Z.spotLightMatrix[M]=m.matrix,f.castShadow){let n=$.get(f);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,Z.spotShadow[M]=n,Z.spotShadowMap[M]=g,k++}M++}else if(f.isRectAreaLight){let i=Q.get(f);i.color.copy(y).multiplyScalar(p),i.halfWidth.set(f.width*0.5,0,0),i.halfHeight.set(0,f.height*0.5,0),Z.rectArea[B]=i,B++}else if(f.isPointLight){let i=Q.get(f);if(i.color.copy(f.color).multiplyScalar(f.intensity),i.distance=f.distance,i.decay=f.decay,f.castShadow){let m=f.shadow,n=$.get(f);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,n.shadowCameraNear=m.camera.near,n.shadowCameraFar=m.camera.far,Z.pointShadow[E]=n,Z.pointShadowMap[E]=g,Z.pointShadowMatrix[E]=f.shadow.matrix,T++}Z.point[E]=i,E++}else if(f.isHemisphereLight){let i=Q.get(f);i.skyColor.copy(f.color).multiplyScalar(p),i.groundColor.copy(f.groundColor).multiplyScalar(p),Z.hemi[P]=i,P++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=P0.LTC_FLOAT_1,Z.rectAreaLTC2=P0.LTC_FLOAT_2;else Z.rectAreaLTC1=P0.LTC_HALF_1,Z.rectAreaLTC2=P0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=H,Z.ambient[2]=G;let A=Z.hash;if(A.sunLength!==F||A.directionalLength!==D||A.pointLength!==E||A.spotLength!==M||A.rectAreaLength!==B||A.hemiLength!==P||A.numSunShadows!==V||A.numDirectionalShadows!==I||A.numPointShadows!==T||A.numSpotShadows!==k||A.numSpotMaps!==O)Z.sun.length=F,Z.directional.length=D,Z.spot.length=M,Z.rectArea.length=B,Z.point.length=E,Z.hemi.length=P,Z.sunShadow.length=V,Z.sunShadowMap.length=V,Z.sunShadowMatrix.length=L,Z.sunShadowCascade.length=L,Z.directionalShadow.length=I,Z.directionalShadowMap.length=I,Z.directionalShadowMatrix.length=I,Z.pointShadow.length=T,Z.pointShadowMap.length=T,Z.pointShadowMatrix.length=T,Z.spotShadow.length=k,Z.spotShadowMap.length=k,Z.spotLightMatrix.length=k+O-j,Z.spotLightMap.length=O,Z.numSpotLightShadowsWithMaps=j,A.sunLength=F,A.directionalLength=D,A.pointLength=E,A.spotLength=M,A.rectAreaLength=B,A.hemiLength=P,A.numSunShadows=V,A.numDirectionalShadows=I,A.numPointShadows=T,A.numSpotShadows=k,A.numSpotMaps=O,Z.version=IF++}function Y(q,N){let H=0,G=0,F=0,V=0,L=0,D=0,E=N.matrixWorldInverse;for(let M=0,B=q.length;M<B;M++){let P=q[M];if(P.isSunLight){let I=Z.sun[H];I.direction.setFromMatrixPosition(P.matrixWorld),I.direction.transformDirection(E),H++}else if(P.isDirectionalLight){let I=Z.directional[G];I.direction.setFromMatrixPosition(P.matrixWorld),K.setFromMatrixPosition(P.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(E),G++}else if(P.isSpotLight){let I=Z.spot[V];I.position.setFromMatrixPosition(P.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(P.matrixWorld),K.setFromMatrixPosition(P.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(E),V++}else if(P.isRectAreaLight){let I=Z.rectArea[L];I.position.setFromMatrixPosition(P.matrixWorld),I.position.applyMatrix4(E),W.identity(),X.copy(P.matrixWorld),X.premultiply(E),W.extractRotation(X),I.halfWidth.set(P.width*0.5,0,0),I.halfHeight.set(0,P.height*0.5,0),I.halfWidth.applyMatrix4(W),I.halfHeight.applyMatrix4(W),L++}else if(P.isPointLight){let I=Z.point[F];I.position.setFromMatrixPosition(P.matrixWorld),I.position.applyMatrix4(E),F++}else if(P.isHemisphereLight){let I=Z.hemi[D];I.direction.setFromMatrixPosition(P.matrixWorld),I.direction.transformDirection(E),D++}}}return{setup:U,setupView:Y,state:Z}}function NU(J){let Q=new TF(J),$=[],Z=[],K=[];function X(H){N.camera=H,$.length=0,Z.length=0,K.length=0}function W(H){if(H.isLightProbeGrid)K.push(H);else $.push(H)}function U(H){Z.push(H)}function Y(){Q.setup($),K.sort((H,G)=>H.priority-G.priority||H.id-G.id)}function q(H){Q.setupView($,H)}let N={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:X,state:N,setupLights:Y,setupLightsView:q,pushLight:W,pushShadow:U}}function SF(J){let Q=new WeakMap;function $(K,X=0){let W=Q.get(K),U;if(W===void 0)U=new NU(J),Q.set(K,[U]);else if(X>=W.length)U=new NU(J),W.push(U);else U=W[X];return U}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var jF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vF=`uniform sampler2D shadow_pass;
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
}`,fF=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],yF=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],GU=new M8,oJ=new C,UX=new C;function bF(J,Q,$){let Z=new Q7,K=new a,X=new a,W=new v8,U=new lK,Y=new cK,q={},N=$.maxTextureSize,H={[n7]:q6,[q6]:n7,[J6]:J6},G=new A9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new a},radius:{value:4}},vertexShader:jF,fragmentShader:vF}),F=G.clone();F.defines.HORIZONTAL_PASS=1;let V=new m8;V.setAttribute("position",new D6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new Q0(V,G),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wJ;let E=this.type;this.render=function(T,k,O){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(T.length===0)return;if(this.type===uQ)s0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wJ;let j=J.getRenderTarget(),A=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),b=J.state;if(b.setBlending(Z7),b.buffers.depth.getReversed()===!0)b.buffers.color.setClear(0,0,0,0);else b.buffers.color.setClear(1,1,1,1);b.buffers.depth.setTest(!0),b.setScissorTest(!1);let f=E!==this.type;if(f)k.traverse(function(y){if(y.material)if(Array.isArray(y.material))y.material.forEach((p)=>p.needsUpdate=!0);else y.material.needsUpdate=!0});for(let y=0,p=T.length;y<p;y++){let u=T[y],g=u.shadow;if(g===void 0){s0("WebGLShadowMap:",u,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;K.copy(g.mapSize);let i=g.getFrameExtents();if(K.multiply(i),X.copy(g.mapSize),K.x>N||K.y>N){if(K.x>N)X.x=Math.floor(N/i.x),K.x=X.x*i.x,g.mapSize.x=X.x;if(K.y>N)X.y=Math.floor(N/i.y),K.y=X.y*i.y,g.mapSize.y=X.y}let m=J.state.buffers.depth.getReversed();if(g.camera._reversedDepth=m,g.map===null||f===!0){if(g.map!==null){if(g.map.depthTexture!==null)g.map.depthTexture.dispose(),g.map.depthTexture=null;g.map.dispose()}if(this.type===c7){if(u.isPointLight){s0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}g.map=new S6(K.x,K.y,{format:U7,type:K9,minFilter:w6,magFilter:w6,generateMipmaps:!1}),g.map.texture.name=u.name+".shadowMap",g.map.depthTexture=new u9(K.x,K.y,Z9),g.map.depthTexture.name=u.name+".shadowMapDepth",g.map.depthTexture.format=W7,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=B6,g.map.depthTexture.magFilter=B6}else{if(u.isPointLight)g.map=new A$(K.x),g.map.depthTexture=new U$(K.x,x9);else g.map=new S6(K.x,K.y),g.map.depthTexture=new u9(K.x,K.y,x9);if(g.map.depthTexture.name=u.name+".shadowMap",g.map.depthTexture.format=W7,this.type===wJ)g.map.depthTexture.compareFunction=m?PK:BK,g.map.depthTexture.minFilter=w6,g.map.depthTexture.magFilter=w6;else g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=B6,g.map.depthTexture.magFilter=B6}g.camera.updateProjectionMatrix()}if(g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==K.x||g.map.height!==K.y))g.map.setSize(K.x,K.y);let n=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();if(u.isPointLight!==!0)g.updateMatrices(u,O);let q0=(g.camera.layers.mask&4294967294)!==0?g.camera.layers:O.layers;for(let U0=0;U0<n;U0++){let t=g.getCamera(U0);if(u.isPointLight){let{camera:X0,matrix:v0}=g,p0=u.distance||X0.far;if(p0!==X0.far)X0.far=p0,X0.updateProjectionMatrix();oJ.setFromMatrixPosition(u.matrixWorld),X0.position.copy(oJ),UX.copy(X0.position),UX.add(fF[U0]),X0.up.copy(yF[U0]),X0.lookAt(UX),X0.updateMatrixWorld(),v0.makeTranslation(-oJ.x,-oJ.y,-oJ.z),GU.multiplyMatrices(X0.projectionMatrix,X0.matrixWorldInverse),g._frustum.setFromProjectionMatrix(GU,X0.coordinateSystem,X0.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)J.setRenderTarget(g.map,U0),J.clear();else{if(U0===0)J.setRenderTarget(g.map),J.clear();let X0=g.getViewport(U0);W.set(X.x*X0.x,X.y*X0.y,X.x*X0.z,X.y*X0.w),b.viewport(W)}Z=g.getFrustum(U0),P(k,O,t,u,q0,this.type)}if(g.isPointLightShadow!==!0&&this.type===c7)M(g,O);g.needsUpdate=!1}E=this.type,D.needsUpdate=!1,J.setRenderTarget(j,A,w)};function M(T,k){let O=Q.update(L);if(G.defines.VSM_SAMPLES!==T.blurSamples)G.defines.VSM_SAMPLES=T.blurSamples,F.defines.VSM_SAMPLES=T.blurSamples,G.needsUpdate=!0,F.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new S6(K.x,K.y,{format:U7,type:K9});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);G.uniforms.shadow_pass.value=T.map.depthTexture,G.uniforms.resolution.value.set(T.map.width,T.map.height),G.uniforms.radius.value=T.radius,J.setRenderTarget(T.mapPass),J.clear(),J.renderBufferDirect(k,null,O,G,L,null),F.uniforms.shadow_pass.value=T.mapPass.texture,F.uniforms.resolution.value.set(T.map.width,T.map.height),F.uniforms.radius.value=T.radius,J.setRenderTarget(T.map),J.clear(),J.renderBufferDirect(k,null,O,F,L,null)}function B(T,k,O,j){let A=null,w=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)A=w;else if(A=O.isPointLight===!0?Y:U,J.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let b=A.uuid,f=k.uuid,y=q[b];if(y===void 0)y={},q[b]=y;let p=y[f];if(p===void 0)p=A.clone(),y[f]=p,k.addEventListener("dispose",I);A=p}if(A.visible=k.visible,A.wireframe=k.wireframe,j===c7)A.side=k.shadowSide!==null?k.shadowSide:k.side;else A.side=k.shadowSide!==null?k.shadowSide:H[k.side];if(A.alphaMap=k.alphaMap,A.alphaTest=k.alphaToCoverage===!0?0.5:k.alphaTest,A.map=k.map,A.clipShadows=k.clipShadows,A.clippingPlanes=k.clippingPlanes,A.clipIntersection=k.clipIntersection,A.displacementMap=k.displacementMap,A.displacementScale=k.displacementScale,A.displacementBias=k.displacementBias,A.wireframeLinewidth=k.wireframeLinewidth,A.linewidth=k.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let b=J.properties.get(A);b.light=O}return A}function P(T,k,O,j,A,w){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&w===c7)&&(!T.frustumCulled||T.intersectsFrustum(Z))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);let y=Q.update(T),p=T.material;if(Array.isArray(p)){let u=y.groups;for(let g=0,i=u.length;g<i;g++){let m=u[g],n=p[m.materialIndex];if(n&&n.visible){let q0=B(T,n,j,w);T.onBeforeShadow(J,T,k,O,y,q0,m),J.renderBufferDirect(O,null,y,q0,T,m),T.onAfterShadow(J,T,k,O,y,q0,m)}}}else if(p.visible){let u=B(T,p,j,w);T.onBeforeShadow(J,T,k,O,y,u,null),J.renderBufferDirect(O,null,y,u,T,null),T.onAfterShadow(J,T,k,O,y,u,null)}}}let f=T.children;for(let y=0,p=f.length;y<p;y++)P(f[y],k,O,j,A,w)}function I(T){T.target.removeEventListener("dispose",I);for(let O in q){let j=q[O],A=T.target.uuid;if(A in j)j[A].dispose(),delete j[A]}}}function hF(J,Q){function $(){let v=!1,r=new v8,K0=null,G0=new v8(0,0,0,0);return{setMask:function(M0){if(K0!==M0&&!v)J.colorMask(M0,M0,M0,M0),K0=M0},setLocked:function(M0){v=M0},setClear:function(M0,A0,T0,D0,K8){if(K8===!0)M0*=D0,A0*=D0,T0*=D0;if(r.set(M0,A0,T0,D0),G0.equals(r)===!1)J.clearColor(M0,A0,T0,D0),G0.copy(r)},reset:function(){v=!1,K0=null,G0.set(-1,0,0,0)}}}function Z(){let v=!1,r=!1,K0=null,G0=null,M0=null;return{setReversed:function(A0){if(r!==A0){let T0=Q.get("EXT_clip_control");if(A0)T0.clipControlEXT(T0.LOWER_LEFT_EXT,T0.ZERO_TO_ONE_EXT);else T0.clipControlEXT(T0.LOWER_LEFT_EXT,T0.NEGATIVE_ONE_TO_ONE_EXT);r=A0;let D0=M0;M0=null,this.setClear(D0)}},getReversed:function(){return r},setTest:function(A0){if(A0)_0(J.DEPTH_TEST);else V8(J.DEPTH_TEST)},setMask:function(A0){if(K0!==A0&&!v)J.depthMask(A0),K0=A0},setFunc:function(A0){if(r)A0=T5[A0];if(G0!==A0){switch(A0){case $5:J.depthFunc(J.NEVER);break;case Z5:J.depthFunc(J.ALWAYS);break;case K5:J.depthFunc(J.LESS);break;case TZ:J.depthFunc(J.LEQUAL);break;case X5:J.depthFunc(J.EQUAL);break;case W5:J.depthFunc(J.GEQUAL);break;case U5:J.depthFunc(J.GREATER);break;case Y5:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}G0=A0}},setLocked:function(A0){v=A0},setClear:function(A0){if(M0!==A0){if(M0=A0,r)A0=1-A0;J.clearDepth(A0)}},reset:function(){v=!1,K0=null,G0=null,M0=null,r=!1}}}function K(){let v=!1,r=null,K0=null,G0=null,M0=null,A0=null,T0=null,D0=null,K8=null;return{setTest:function(h0){if(!v)if(h0)_0(J.STENCIL_TEST);else V8(J.STENCIL_TEST)},setMask:function(h0){if(r!==h0&&!v)J.stencilMask(h0),r=h0},setFunc:function(h0,B0,q8){if(K0!==h0||G0!==B0||M0!==q8)J.stencilFunc(h0,B0,q8),K0=h0,G0=B0,M0=q8},setOp:function(h0,B0,q8){if(A0!==h0||T0!==B0||D0!==q8)J.stencilOp(h0,B0,q8),A0=h0,T0=B0,D0=q8},setLocked:function(h0){v=h0},setClear:function(h0){if(K8!==h0)J.clearStencil(h0),K8=h0},reset:function(){v=!1,r=null,K0=null,G0=null,M0=null,A0=null,T0=null,D0=null,K8=null}}}let X=new $,W=new Z,U=new K,Y={},q=new WeakMap,N={},H={},G={},F=new WeakMap,V=[],L=null,D=!1,E=null,M=null,B=null,P=null,I=null,T=null,k=null,O=new e0(0,0,0),j=0,A=!1,w=null,b=null,f=null,y=null,p=null,u=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),g=!1,i=0,m=J.getParameter(J.VERSION);if(m.indexOf("WebGL")!==-1)i=parseFloat(/^WebGL (\d)/.exec(m)[1]),g=i>=1;else if(m.indexOf("OpenGL ES")!==-1)i=parseFloat(/^OpenGL ES (\d)/.exec(m)[1]),g=i>=2;let n=null,q0={},U0=J.getParameter(J.SCISSOR_BOX),t=J.getParameter(J.VIEWPORT),X0=new v8().fromArray(U0),v0=new v8().fromArray(t);function p0(v,r,K0,G0){let M0=new Uint8Array(4),A0=J.createTexture();J.bindTexture(v,A0),J.texParameteri(v,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(v,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let T0=0;T0<K0;T0++)if(v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texImage3D(r,0,J.RGBA,1,1,G0,0,J.RGBA,J.UNSIGNED_BYTE,M0);else J.texImage2D(r+T0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,M0);return A0}let g0={};g0[J.TEXTURE_2D]=p0(J.TEXTURE_2D,J.TEXTURE_2D,1),g0[J.TEXTURE_CUBE_MAP]=p0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),g0[J.TEXTURE_2D_ARRAY]=p0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),g0[J.TEXTURE_3D]=p0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),X.setClear(0,0,0,1),W.setClear(1),U.setClear(0),_0(J.DEPTH_TEST),W.setFunc(TZ),m0(!1),x0(_Z),_0(J.CULL_FACE),I0(Z7);function _0(v){if(N[v]!==!0)J.enable(v),N[v]=!0}function V8(v){if(N[v]!==!1)J.disable(v),N[v]=!1}function X8(v,r){if(v===J.FRAMEBUFFER){if(G[J.DRAW_FRAMEBUFFER]===r&&G[J.READ_FRAMEBUFFER]===r)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,r),G[J.DRAW_FRAMEBUFFER]=r,G[J.READ_FRAMEBUFFER]=r,!0}if(G[v]===r)return!1;return J.bindFramebuffer(v,r),G[v]=r,!0}function n0(v){if(v===J.FRAMEBUFFER)v=J.DRAW_FRAMEBUFFER;return G[v]||null}function k8(v,r){let K0=V,G0=!1;if(v){if(K0=F.get(r),K0===void 0)K0=[],F.set(r,K0);let M0=v.textures;if(K0.length!==M0.length||K0[0]!==J.COLOR_ATTACHMENT0){for(let A0=0,T0=M0.length;A0<T0;A0++)K0[A0]=J.COLOR_ATTACHMENT0+A0;K0.length=M0.length,G0=!0}}else if(K0[0]!==J.BACK)K0[0]=J.BACK,G0=!0;if(G0)J.drawBuffers(K0)}function Z0(v){if(L!==v)return J.useProgram(v),L=v,!0;return!1}let H0={[s7]:J.FUNC_ADD,[hW]:J.FUNC_SUBTRACT,[xW]:J.FUNC_REVERSE_SUBTRACT};H0[gW]=J.MIN,H0[pW]=J.MAX;let E0={[mW]:J.ZERO,[uW]:J.ONE,[dW]:J.SRC_COLOR,[cW]:J.SRC_ALPHA,[rW]:J.SRC_ALPHA_SATURATE,[oW]:J.DST_COLOR,[sW]:J.DST_ALPHA,[lW]:J.ONE_MINUS_SRC_COLOR,[nW]:J.ONE_MINUS_SRC_ALPHA,[aW]:J.ONE_MINUS_DST_COLOR,[iW]:J.ONE_MINUS_DST_ALPHA,[tW]:J.CONSTANT_COLOR,[eW]:J.ONE_MINUS_CONSTANT_COLOR,[J5]:J.CONSTANT_ALPHA,[Q5]:J.ONE_MINUS_CONSTANT_ALPHA};function I0(v,r,K0,G0,M0,A0,T0,D0,K8,h0){if(v===Z7){if(D===!0)V8(J.BLEND),D=!1;return}if(D===!1)_0(J.BLEND),D=!0;if(v!==bW){if(v!==E||h0!==A){if(M!==s7||I!==s7)J.blendEquation(J.FUNC_ADD),M=s7,I=s7;if(h0)switch(v){case TJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case M6:J.blendFunc(J.ONE,J.ONE);break;case IZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case wZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:c0("WebGLState: Invalid blending: ",v);break}else switch(v){case TJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case M6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case IZ:c0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wZ:c0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:c0("WebGLState: Invalid blending: ",v);break}B=null,P=null,T=null,k=null,O.set(0,0,0),j=0,E=v,A=h0}return}if(M0=M0||r,A0=A0||K0,T0=T0||G0,r!==M||M0!==I)J.blendEquationSeparate(H0[r],H0[M0]),M=r,I=M0;if(K0!==B||G0!==P||A0!==T||T0!==k)J.blendFuncSeparate(E0[K0],E0[G0],E0[A0],E0[T0]),B=K0,P=G0,T=A0,k=T0;if(D0.equals(O)===!1||K8!==j)J.blendColor(D0.r,D0.g,D0.b,K8),O.copy(D0),j=K8;E=v,A=!1}function w0(v,r){v.side===J6?V8(J.CULL_FACE):_0(J.CULL_FACE);let K0=v.side===q6;if(r)K0=!K0;m0(K0),v.blending===TJ&&v.transparent===!1?I0(Z7):I0(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),W.setFunc(v.depthFunc),W.setTest(v.depthTest),W.setMask(v.depthWrite),X.setMask(v.colorWrite);let G0=v.stencilWrite;if(U.setTest(G0),G0)U.setMask(v.stencilWriteMask),U.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),U.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);Y8(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?_0(J.SAMPLE_ALPHA_TO_COVERAGE):V8(J.SAMPLE_ALPHA_TO_COVERAGE)}function m0(v){if(w!==v){if(v)J.frontFace(J.CW);else J.frontFace(J.CCW);w=v}}function x0(v){if(v!==fW){if(_0(J.CULL_FACE),v!==b)if(v===_Z)J.cullFace(J.BACK);else if(v===yW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else V8(J.CULL_FACE);b=v}function N8(v){if(v!==f){if(g)J.lineWidth(v);f=v}}function Y8(v,r,K0){if(v){if(_0(J.POLYGON_OFFSET_FILL),y!==r||p!==K0){if(y=r,p=K0,W.getReversed())r=-r,K0=-K0;J.polygonOffset(r,K0)}}else V8(J.POLYGON_OFFSET_FILL)}function L8(v){if(v)_0(J.SCISSOR_TEST);else V8(J.SCISSOR_TEST)}function x(v){if(v===void 0)v=J.TEXTURE0+u-1;if(n!==v)J.activeTexture(v),n=v}function c8(v,r,K0){if(K0===void 0)if(n===null)K0=J.TEXTURE0+u-1;else K0=n;let G0=q0[K0];if(G0===void 0)G0={type:void 0,texture:void 0},q0[K0]=G0;if(G0.type!==v||G0.texture!==r){if(n!==K0)J.activeTexture(K0),n=K0;J.bindTexture(v,r||g0[v]),G0.type=v,G0.texture=r}}function $8(){let v=q0[n];if(v!==void 0&&v.type!==void 0)J.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function x8(){try{J.compressedTexImage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function V0(){try{J.compressedTexImage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function C8(){try{J.texSubImage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function i0(){try{J.texSubImage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function r0(){try{J.compressedTexSubImage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function n8(){try{J.compressedTexSubImage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function _(){try{J.texStorage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function z(){try{J.texStorage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function d(){try{J.texImage2D(...arguments)}catch(v){c0("WebGLState:",v)}}function Y0(){try{J.texImage3D(...arguments)}catch(v){c0("WebGLState:",v)}}function J0(v){if(H[v]!==void 0)return H[v];else return J.getParameter(v)}function F0(v,r){if(H[v]!==r)J.pixelStorei(v,r),H[v]=r}function z0(v){if(X0.equals(v)===!1)J.scissor(v.x,v.y,v.z,v.w),X0.copy(v)}function o(v){if(v0.equals(v)===!1)J.viewport(v.x,v.y,v.z,v.w),v0.copy(v)}function e(v,r){let K0=q.get(r);if(K0===void 0)K0=new WeakMap,q.set(r,K0);let G0=K0.get(v);if(G0===void 0)G0=J.getUniformBlockIndex(r,v.name),J.uniformBlockBinding(r,G0,G0),K0.set(v,G0)}function k0(v,r,K0){let M0=q.get(r).get(v);if(Y[M0]!==K0)J.bindBufferBase(J.UNIFORM_BUFFER,M0,K0),Y[M0]=K0}function u0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),W.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},H={},n=null,q0={},G={},Y={},F=new WeakMap,V=[],L=null,D=!1,E=null,M=null,B=null,P=null,I=null,T=null,k=null,O=new e0(0,0,0),j=0,A=!1,w=null,b=null,f=null,y=null,p=null,X0.set(0,0,J.canvas.width,J.canvas.height),v0.set(0,0,J.canvas.width,J.canvas.height),X.reset(),W.reset(),U.reset()}return{buffers:{color:X,depth:W,stencil:U},enable:_0,disable:V8,bindFramebuffer:X8,getBoundFramebuffer:n0,drawBuffers:k8,useProgram:Z0,setBlending:I0,setMaterial:w0,setFlipSided:m0,setCullFace:x0,setLineWidth:N8,setPolygonOffset:Y8,setScissorTest:L8,activeTexture:x,bindTexture:c8,unbindTexture:$8,compressedTexImage2D:x8,compressedTexImage3D:V0,texImage2D:d,texImage3D:Y0,pixelStorei:F0,getParameter:J0,updateUBOMapping:e,uniformBlockBinding:k0,texStorage2D:_,texStorage3D:z,texSubImage2D:C8,texSubImage3D:i0,compressedTexSubImage2D:r0,compressedTexSubImage3D:n8,scissor:z0,viewport:o,reset:u0}}function xF(J,Q,$,Z,K,X,W){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new a,N=new WeakMap,H=new Set,G,F=new WeakMap,V=new Set,L=new FinalizationRegistry((_)=>V.delete(_)),D=!1;try{D=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(_){}function E(_,z){return D?new OffscreenCanvas(_,z):BJ("canvas")}function M(_,z,d){let Y0=1,J0=n8(_);if(J0.width>d||J0.height>d)Y0=d/Math.max(J0.width,J0.height);if(Y0<1)if(typeof HTMLImageElement!=="undefined"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&_ instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&_ instanceof VideoFrame){let F0=Math.floor(Y0*J0.width),z0=Math.floor(Y0*J0.height);if(G===void 0)G=E(F0,z0);let o=z?E(F0,z0):G;return o.width=F0,o.height=z0,o.getContext("2d").drawImage(_,0,0,F0,z0),s0("WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+F0+"x"+z0+")."),o}else{if("data"in _)s0("WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return _}return _}function B(_){if(_.type===Z9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return _.generateMipmaps}function P(_){J.generateMipmap(_)}function I(_){if(_.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(_.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function T(_,z,d,Y0,J0,F0=!1){if(_!==null){if(J[_]!==void 0)return J[_];s0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let z0;if(Y0){if(z0=Q.get("EXT_texture_norm16"),!z0)s0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let o=z;if(z===J.RED){if(d===J.FLOAT)o=J.R32F;if(d===J.HALF_FLOAT)o=J.R16F;if(d===J.UNSIGNED_BYTE)o=J.R8;if(d===J.UNSIGNED_SHORT&&z0)o=z0.R16_EXT;if(d===J.SHORT&&z0)o=z0.R16_SNORM_EXT}if(z===J.RED_INTEGER){if(d===J.UNSIGNED_BYTE)o=J.R8UI;if(d===J.UNSIGNED_SHORT)o=J.R16UI;if(d===J.UNSIGNED_INT)o=J.R32UI;if(d===J.BYTE)o=J.R8I;if(d===J.SHORT)o=J.R16I;if(d===J.INT)o=J.R32I}if(z===J.RG){if(d===J.FLOAT)o=J.RG32F;if(d===J.HALF_FLOAT)o=J.RG16F;if(d===J.UNSIGNED_BYTE)o=J.RG8;if(d===J.UNSIGNED_SHORT&&z0)o=z0.RG16_EXT;if(d===J.SHORT&&z0)o=z0.RG16_SNORM_EXT}if(z===J.RG_INTEGER){if(d===J.UNSIGNED_BYTE)o=J.RG8UI;if(d===J.UNSIGNED_SHORT)o=J.RG16UI;if(d===J.UNSIGNED_INT)o=J.RG32UI;if(d===J.BYTE)o=J.RG8I;if(d===J.SHORT)o=J.RG16I;if(d===J.INT)o=J.RG32I}if(z===J.RGB_INTEGER){if(d===J.UNSIGNED_BYTE)o=J.RGB8UI;if(d===J.UNSIGNED_SHORT)o=J.RGB16UI;if(d===J.UNSIGNED_INT)o=J.RGB32UI;if(d===J.BYTE)o=J.RGB8I;if(d===J.SHORT)o=J.RGB16I;if(d===J.INT)o=J.RGB32I}if(z===J.RGBA_INTEGER){if(d===J.UNSIGNED_BYTE)o=J.RGBA8UI;if(d===J.UNSIGNED_SHORT)o=J.RGBA16UI;if(d===J.UNSIGNED_INT)o=J.RGBA32UI;if(d===J.BYTE)o=J.RGBA8I;if(d===J.SHORT)o=J.RGBA16I;if(d===J.INT)o=J.RGBA32I}if(z===J.RGB){if(d===J.UNSIGNED_SHORT&&z0)o=z0.RGB16_EXT;if(d===J.SHORT&&z0)o=z0.RGB16_SNORM_EXT;if(d===J.UNSIGNED_INT_5_9_9_9_REV)o=J.RGB9_E5;if(d===J.UNSIGNED_INT_10F_11F_11F_REV)o=J.R11F_G11F_B10F}if(z===J.RGBA){let e=F0?MK:D8.getTransfer(J0);if(d===J.FLOAT)o=J.RGBA32F;if(d===J.HALF_FLOAT)o=J.RGBA16F;if(d===J.UNSIGNED_BYTE)o=e===T8?J.SRGB8_ALPHA8:J.RGBA8;if(d===J.UNSIGNED_SHORT&&z0)o=z0.RGBA16_EXT;if(d===J.SHORT&&z0)o=z0.RGBA16_SNORM_EXT;if(d===J.UNSIGNED_SHORT_4_4_4_4)o=J.RGBA4;if(d===J.UNSIGNED_SHORT_5_5_5_1)o=J.RGB5_A1}if(o===J.R16F||o===J.R32F||o===J.RG16F||o===J.RG32F||o===J.RGBA16F||o===J.RGBA32F)Q.get("EXT_color_buffer_float");return o}function k(_,z){let d;if(_){if(z===null||z===x9||z===X7)d=J.DEPTH24_STENCIL8;else if(z===Z9)d=J.DEPTH32F_STENCIL8;else if(z===yJ)d=J.DEPTH24_STENCIL8,s0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(z===null||z===x9||z===X7)d=J.DEPTH_COMPONENT24;else if(z===Z9)d=J.DEPTH_COMPONENT32F;else if(z===yJ)d=J.DEPTH_COMPONENT16;return d}function O(_,z){if(B(_)===!0||_.isFramebufferTexture&&_.minFilter!==B6&&_.minFilter!==w6)return Math.log2(Math.max(z.width,z.height))+1;else if(_.mipmaps.length>0)return _.mipmaps.length;else if(_.isCompressedTexture&&Array.isArray(_.image))return z.mipmaps.length;else return 1}function j(_){let z=new WeakRef(_);Z.get(_).__ref=z,V.add(z),L.register(_,z,z)}function A(_){let z=Z.get(_).__ref;if(z===void 0)return;V.delete(z),L.unregister(z)}function w(_){f(_.target)}function b(_){y(_.target)}function f(_){if(_.removeEventListener("dispose",w),A(_),u(_),_.isVideoTexture)N.delete(_);if(_.isHTMLTexture)H.delete(_)}function y(_){_.removeEventListener("dispose",b),A(_),i(_)}function p(){for(let _ of V){let z=_.deref();if(z===void 0)continue;if(z.isRenderTarget===!0)y(z);else f(z)}V.clear(),H.clear()}function u(_){let z=Z.get(_);if(z.__webglInit===void 0)return;let d=_.source,Y0=F.get(d);if(Y0){let J0=Y0[z.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)g(_);if(Object.keys(Y0).length===0)F.delete(d)}Z.remove(_)}function g(_){let z=Z.get(_);J.deleteTexture(z.__webglTexture);let d=_.source,Y0=F.get(d);delete Y0[z.__cacheKey],W.memory.textures--}function i(_){let z=Z.get(_);if(z.__depthDisposeCallback)z.__depthDisposeCallback();let d=_.depthTexture;if(d&&d.renderTarget===_)f(d);if(_.isWebGLCubeRenderTarget)for(let J0=0;J0<6;J0++){if(Array.isArray(z.__webglFramebuffer[J0]))for(let F0=0;F0<z.__webglFramebuffer[J0].length;F0++)J.deleteFramebuffer(z.__webglFramebuffer[J0][F0]);else J.deleteFramebuffer(z.__webglFramebuffer[J0]);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer[J0])}else{if(Array.isArray(z.__webglFramebuffer))for(let J0=0;J0<z.__webglFramebuffer.length;J0++)J.deleteFramebuffer(z.__webglFramebuffer[J0]);else J.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer);if(z.__webglMultisampledFramebuffer)J.deleteFramebuffer(z.__webglMultisampledFramebuffer);if(z.__webglColorRenderbuffer){for(let J0=0;J0<z.__webglColorRenderbuffer.length;J0++)if(z.__webglColorRenderbuffer[J0])J.deleteRenderbuffer(z.__webglColorRenderbuffer[J0])}if(z.__webglDepthRenderbuffer)J.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let Y0=_.textures;for(let J0=0,F0=Y0.length;J0<F0;J0++){let z0=Z.get(Y0[J0]);if(z0.__webglTexture)J.deleteTexture(z0.__webglTexture),W.memory.textures--;Z.remove(Y0[J0])}Z.remove(_)}let m=0;function n(){m=0}function q0(){return m}function U0(_){m=_}function t(){let _=m;if(_>=K.maxTextures)s0("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+K.maxTextures);return m+=1,_}function X0(_){let z=[];return z.push(_.wrapS),z.push(_.wrapT),z.push(_.wrapR||0),z.push(_.magFilter),z.push(_.minFilter),z.push(_.anisotropy),z.push(_.internalFormat),z.push(_.format),z.push(_.type),z.push(_.generateMipmaps),z.push(_.mipmapsAutoUpdate),z.push(_.premultiplyAlpha),z.push(_.flipY),z.push(_.unpackAlignment),z.push(_.colorSpace),z.join()}function v0(_,z){let d=Z.get(_);if(_.isVideoTexture)i0(_);if(_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&d.__version!==_.version){let Y0=_.image;if(Y0===null)s0("WebGLRenderer: Texture marked for update but no image data found.");else if(Y0.complete===!1)s0("WebGLRenderer: Texture marked for update but image is incomplete");else{I0(d,_,z);return}}else if(_.isExternalTexture)d.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,d.__webglTexture,J.TEXTURE0+z)}function p0(_,z){let d=Z.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&d.__version!==_.version){I0(d,_,z);return}else if(_.isExternalTexture)d.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,d.__webglTexture,J.TEXTURE0+z)}function g0(_,z){let d=Z.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&d.__version!==_.version){I0(d,_,z);return}$.bindTexture(J.TEXTURE_3D,d.__webglTexture,J.TEXTURE0+z)}function _0(_,z){let d=Z.get(_);if(_.version>0&&d.__version!==_.version){w0(d,_,z);return}$.bindTexture(J.TEXTURE_CUBE_MAP,d.__webglTexture,J.TEXTURE0+z)}let V8={[fJ]:J.REPEAT,[dQ]:J.CLAMP_TO_EDGE,[H5]:J.MIRRORED_REPEAT},X8={[B6]:J.NEAREST,[lQ]:J.NEAREST_MIPMAP_NEAREST,[hZ]:J.NEAREST_MIPMAP_LINEAR,[w6]:J.LINEAR,[F5]:J.LINEAR_MIPMAP_NEAREST,[i7]:J.LINEAR_MIPMAP_LINEAR},n0={[M5]:J.NEVER,[AK]:J.ALWAYS,[B5]:J.LESS,[BK]:J.LEQUAL,[P5]:J.EQUAL,[PK]:J.GEQUAL,[A5]:J.GREATER,[C5]:J.NOTEQUAL};function k8(_,z){let{magFilter:d,minFilter:Y0}=z;if(z.type===Z9&&z.format!==W7&&z.format!==M9&&Q.has("OES_texture_float_linear")===!1){if(d!==B6||Y0!==B6&&Y0!==lQ)Q9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");d=B6,Y0=Y0!==B6&&Y0!==w6&&z.mipmaps.length>0?lQ:B6}if(J.texParameteri(_,J.TEXTURE_WRAP_S,V8[z.wrapS]),J.texParameteri(_,J.TEXTURE_WRAP_T,V8[z.wrapT]),_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texParameteri(_,J.TEXTURE_WRAP_R,V8[z.wrapR]);if(J.texParameteri(_,J.TEXTURE_MAG_FILTER,X8[d]),J.texParameteri(_,J.TEXTURE_MIN_FILTER,X8[Y0]),z.compareFunction)J.texParameteri(_,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(_,J.TEXTURE_COMPARE_FUNC,n0[z.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===B6)return;if(z.minFilter!==hZ&&z.minFilter!==i7)return;if(z.type===Z9&&Q.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||Z.get(z).__currentAnisotropy){let J0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(_,J0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,K.getMaxAnisotropy())),Z.get(z).__currentAnisotropy=z.anisotropy}}}function Z0(_,z){let d=!1;if(_.__webglInit===void 0)_.__webglInit=!0,z.addEventListener("dispose",w),j(z);let Y0=z.source,J0=F.get(Y0);if(J0===void 0)J0={},F.set(Y0,J0);let F0=X0(z);if(F0!==_.__cacheKey){if(J0[F0]===void 0)J0[F0]={texture:J.createTexture(),usedTimes:0},W.memory.textures++,d=!0;J0[F0].usedTimes++;let z0=J0[_.__cacheKey];if(z0!==void 0){if(J0[_.__cacheKey].usedTimes--,z0.usedTimes===0)g(z)}_.__cacheKey=F0,_.__webglTexture=J0[F0].texture}return d}function H0(_,z,d){return Math.floor(Math.floor(_/d)/z)}function E0(_,z,d,Y0){let F0=_.updateRanges;if(F0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,z.width,z.height,d,Y0,z.data);else{F0.sort((u0,v)=>u0.start-v.start);let z0=0;for(let u0=1;u0<F0.length;u0++){let v=F0[z0],r=F0[u0],K0=v.start+v.count,G0=H0(r.start,z.width,4),M0=H0(v.start,z.width,4);if(r.start<=K0+1&&G0===M0&&H0(r.start+r.count-1,z.width,4)===G0)v.count=Math.max(v.count,r.start+r.count-v.start);else++z0,F0[z0]=r}F0.length=z0+1;let o=$.getParameter(J.UNPACK_ROW_LENGTH),e=$.getParameter(J.UNPACK_SKIP_PIXELS),k0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,z.width);for(let u0=0,v=F0.length;u0<v;u0++){let r=F0[u0],K0=Math.floor(r.start/4),G0=Math.ceil(r.count/4),M0=K0%z.width,A0=Math.floor(K0/z.width),T0=G0,D0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,M0),$.pixelStorei(J.UNPACK_SKIP_ROWS,A0),$.texSubImage2D(J.TEXTURE_2D,0,M0,A0,T0,1,d,Y0,z.data)}_.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,o),$.pixelStorei(J.UNPACK_SKIP_PIXELS,e),$.pixelStorei(J.UNPACK_SKIP_ROWS,k0)}}function I0(_,z,d){let Y0=J.TEXTURE_2D;if(z.isDataArrayTexture||z.isCompressedArrayTexture)Y0=J.TEXTURE_2D_ARRAY;if(z.isData3DTexture)Y0=J.TEXTURE_3D;let J0=Z0(_,z),F0=z.source;$.bindTexture(Y0,_.__webglTexture,J.TEXTURE0+d);let z0=Z.get(F0);if(F0.version!==z0.__version||J0===!0){if($.activeTexture(J.TEXTURE0+d),(typeof ImageBitmap!=="undefined"&&z.image instanceof ImageBitmap)===!1){let D0=D8.getPrimaries(D8.workingColorSpace),K8=z.colorSpace===Y7?null:D8.getPrimaries(z.colorSpace),h0=z.colorSpace===Y7||D0===K8?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,h0)}$.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment);let e=M(z.image,!1,K.maxTextureSize);e=r0(z,e);let k0=X.convert(z.format,z.colorSpace),u0=X.convert(z.type),v=T(z.internalFormat,k0,u0,z.normalized,z.colorSpace,z.isVideoTexture);k8(Y0,z);let r,K0=z.mipmaps,G0=z.isVideoTexture!==!0,M0=z0.__version===void 0||J0===!0,A0=F0.dataReady,T0=O(z,e);if(z.isDepthTexture){if(v=k(z.format===M9,z.type),M0)if(G0)$.texStorage2D(J.TEXTURE_2D,1,v,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,v,e.width,e.height,0,k0,u0,null)}else if(z.isDataTexture)if(K0.length>0){if(G0&&M0)$.texStorage2D(J.TEXTURE_2D,T0,v,K0[0].width,K0[0].height);for(let D0=0,K8=K0.length;D0<K8;D0++)if(r=K0[D0],G0){if(A0)$.texSubImage2D(J.TEXTURE_2D,D0,0,0,r.width,r.height,k0,u0,r.data)}else $.texImage2D(J.TEXTURE_2D,D0,v,r.width,r.height,0,k0,u0,r.data);z.generateMipmaps=!1}else if(G0){if(M0)$.texStorage2D(J.TEXTURE_2D,T0,v,e.width,e.height);if(A0)E0(z,e,k0,u0)}else $.texImage2D(J.TEXTURE_2D,0,v,e.width,e.height,0,k0,u0,e.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){if(G0&&M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,T0,v,K0[0].width,K0[0].height,e.depth);for(let D0=0,K8=K0.length;D0<K8;D0++)if(r=K0[D0],z.format!==O9)if(k0!==null)if(G0){if(A0)if(z.layerUpdates.size>0){let h0=XX(r.width,r.height,z.format,z.type);for(let B0 of z.layerUpdates){let q8=r.data.subarray(B0*h0/r.data.BYTES_PER_ELEMENT,(B0+1)*h0/r.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,D0,0,0,B0,r.width,r.height,1,k0,q8)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,D0,0,0,0,r.width,r.height,e.depth,k0,r.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,D0,v,r.width,r.height,e.depth,0,r.data,0,0);else s0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(G0){if(A0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,D0,0,0,0,r.width,r.height,e.depth,k0,u0,r.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,D0,v,r.width,r.height,e.depth,0,k0,u0,r.data);if(z.layerUpdates.size>0)z.clearLayerUpdates()}else{if(G0&&M0)$.texStorage2D(J.TEXTURE_2D,T0,v,K0[0].width,K0[0].height);for(let D0=0,K8=K0.length;D0<K8;D0++)if(r=K0[D0],z.format!==O9)if(k0!==null)if(G0){if(A0)$.compressedTexSubImage2D(J.TEXTURE_2D,D0,0,0,r.width,r.height,k0,r.data)}else $.compressedTexImage2D(J.TEXTURE_2D,D0,v,r.width,r.height,0,r.data);else s0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(G0){if(A0)$.texSubImage2D(J.TEXTURE_2D,D0,0,0,r.width,r.height,k0,u0,r.data)}else $.texImage2D(J.TEXTURE_2D,D0,v,r.width,r.height,0,k0,u0,r.data)}else if(z.isDataArrayTexture)if(G0){if(M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,T0,v,e.width,e.height,e.depth);if(A0)if(z.layerUpdates.size>0){let D0=XX(e.width,e.height,z.format,z.type);for(let K8 of z.layerUpdates){let h0=e.data.subarray(K8*D0/e.data.BYTES_PER_ELEMENT,(K8+1)*D0/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,K8,e.width,e.height,1,k0,u0,h0)}z.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,k0,u0,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,v,e.width,e.height,e.depth,0,k0,u0,e.data);else if(z.isData3DTexture)if(G0){if(M0)$.texStorage3D(J.TEXTURE_3D,T0,v,e.width,e.height,e.depth);if(A0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,k0,u0,e.data)}else $.texImage3D(J.TEXTURE_3D,0,v,e.width,e.height,e.depth,0,k0,u0,e.data);else if(z.isFramebufferTexture){if(M0)if(G0)$.texStorage2D(J.TEXTURE_2D,T0,v,e.width,e.height);else{let{width:D0,height:K8}=e;for(let h0=0;h0<T0;h0++)$.texImage2D(J.TEXTURE_2D,h0,v,D0,K8,0,k0,u0,null),D0>>=1,K8>>=1}}else if(z.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let D0=J.canvas;if(D0.getAttribute("content")!=="drawable")D0.setAttribute("content","drawable");if(!e.hasAttribute("drawable"))e.setAttribute("drawable","");if(e.parentNode!==D0){D0.appendChild(e),H.add(z),D0.onpaint=(q8)=>{let g8=q8.changedElements;for(let C6 of H)if(g8.includes(C6.image))C6.needsUpdate=!0},D0.requestPaint();return}let K8;try{K8=D0.getElementImageDefaultSize(e)}catch(q8){if(q8.name!=="InvalidStateError")throw q8;D0.requestPaint();return}let h0=Math.ceil(K8.width),B0=Math.ceil(K8.height);if(h0===0||B0===0)return;if(M0||_.__width!==h0||_.__height!==B0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,h0,B0,0,J.RGBA,J.UNSIGNED_BYTE,null),_.__width=h0,_.__height=B0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,e,{width:h0,height:B0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(K0.length>0){if(G0&&M0){let D0=n8(K0[0]);$.texStorage2D(J.TEXTURE_2D,T0,v,D0.width,D0.height)}for(let D0=0,K8=K0.length;D0<K8;D0++)if(r=K0[D0],G0){if(A0)$.texSubImage2D(J.TEXTURE_2D,D0,0,0,k0,u0,r)}else $.texImage2D(J.TEXTURE_2D,D0,v,k0,u0,r);z.generateMipmaps=!1}else if(G0){if(M0){let D0=n8(e);$.texStorage2D(J.TEXTURE_2D,T0,v,D0.width,D0.height)}if(A0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,k0,u0,e)}else $.texImage2D(J.TEXTURE_2D,0,v,k0,u0,e);if(B(z)&&z.mipmapsAutoUpdate===!0)P(Y0);if(z0.__version=F0.version,z.onUpdate)z.onUpdate(z)}_.__version=z.version}function w0(_,z,d){if(z.image.length!==6)return;let Y0=Z0(_,z),J0=z.source;$.bindTexture(J.TEXTURE_CUBE_MAP,_.__webglTexture,J.TEXTURE0+d);let F0=Z.get(J0);if(J0.version!==F0.__version||Y0===!0){$.activeTexture(J.TEXTURE0+d);let z0=D8.getPrimaries(D8.workingColorSpace),o=z.colorSpace===Y7?null:D8.getPrimaries(z.colorSpace),e=z.colorSpace===Y7||z0===o?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let k0=z.isCompressedTexture||z.image[0].isCompressedTexture,u0=z.image[0]&&z.image[0].isDataTexture,v=[];for(let B0=0;B0<6;B0++){if(!k0&&!u0)v[B0]=M(z.image[B0],!0,K.maxCubemapSize);else v[B0]=u0?z.image[B0].image:z.image[B0];v[B0]=r0(z,v[B0])}let r=v[0],K0=X.convert(z.format,z.colorSpace),G0=X.convert(z.type),M0=T(z.internalFormat,K0,G0,z.normalized,z.colorSpace),A0=z.isVideoTexture!==!0,T0=F0.__version===void 0||Y0===!0,D0=J0.dataReady,K8=O(z,r);k8(J.TEXTURE_CUBE_MAP,z);let h0;if(z.isDepthTexture){if(M0=k(z.format===M9,z.type),T0)if(A0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,M0,r.width,r.height);else for(let B0=0;B0<6;B0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,M0,r.width,r.height,0,K0,G0,null)}else if(k0){if(A0&&T0)$.texStorage2D(J.TEXTURE_CUBE_MAP,K8,M0,r.width,r.height);for(let B0=0;B0<6;B0++){h0=v[B0].mipmaps;for(let q8=0;q8<h0.length;q8++){let g8=h0[q8];if(z.format!==O9)if(K0!==null)if(A0){if(D0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8,0,0,g8.width,g8.height,K0,g8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8,M0,g8.width,g8.height,0,g8.data);else s0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(A0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8,0,0,g8.width,g8.height,K0,G0,g8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8,M0,g8.width,g8.height,0,K0,G0,g8.data)}}}else{if(h0=z.mipmaps,A0&&T0){if(h0.length>0)K8++;let B0=n8(v[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,K8,M0,B0.width,B0.height)}for(let B0=0;B0<6;B0++)if(u0){if(A0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,0,0,v[B0].width,v[B0].height,K0,G0,v[B0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,M0,v[B0].width,v[B0].height,0,K0,G0,v[B0].data);for(let q8=0;q8<h0.length;q8++){let C6=h0[q8].image[B0].image;if(A0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8+1,0,0,C6.width,C6.height,K0,G0,C6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8+1,M0,C6.width,C6.height,0,K0,G0,C6.data)}}else{if(A0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,0,0,K0,G0,v[B0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,M0,K0,G0,v[B0]);for(let q8=0;q8<h0.length;q8++){let g8=h0[q8];if(A0){if(D0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8+1,0,0,K0,G0,g8.image[B0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,q8+1,M0,K0,G0,g8.image[B0])}}}if(B(z)&&z.mipmapsAutoUpdate===!0)P(J.TEXTURE_CUBE_MAP);if(F0.__version=J0.version,z.onUpdate)z.onUpdate(z)}_.__version=z.version}function m0(_,z,d,Y0,J0,F0){let z0=X.convert(d.format,d.colorSpace),o=X.convert(d.type),e=T(d.internalFormat,z0,o,d.normalized,d.colorSpace),k0=Z.get(z),u0=Z.get(d);if(u0.__renderTarget=z,!k0.__hasExternalTextures){let v=Math.max(1,z.width>>F0),r=Math.max(1,z.height>>F0);if(J0===J.TEXTURE_3D||J0===J.TEXTURE_2D_ARRAY)$.texImage3D(J0,F0,e,v,r,z.depth,0,z0,o,null);else $.texImage2D(J0,F0,e,v,r,0,z0,o,null)}if($.bindFramebuffer(J.FRAMEBUFFER,_),C8(z))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Y0,J0,u0.__webglTexture,0,V0(z));else if(J0===J.TEXTURE_2D||J0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Y0,J0,u0.__webglTexture,F0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function x0(_,z,d){if(J.bindRenderbuffer(J.RENDERBUFFER,_),z.depthBuffer){let Y0=z.depthTexture,J0=Y0&&Y0.isDepthTexture?Y0.type:null,F0=k(z.stencilBuffer,J0),z0=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(C8(z))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,V0(z),F0,z.width,z.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,V0(z),F0,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,F0,z.width,z.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,z0,J.RENDERBUFFER,_)}else{let Y0=z.textures;for(let J0=0;J0<Y0.length;J0++){let F0=Y0[J0],z0=X.convert(F0.format,F0.colorSpace),o=X.convert(F0.type),e=T(F0.internalFormat,z0,o,F0.normalized,F0.colorSpace);if(C8(z))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,V0(z),e,z.width,z.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,V0(z),e,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,e,z.width,z.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function N8(_,z,d){let Y0=z.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,_),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J0=Z.get(z.depthTexture);J0.__renderTarget=z;let F0=Y0?z.depthTexture.image[0]:z.depthTexture.image;if(!J0.__webglTexture||F0.width!==z.width||F0.height!==z.height)F0.width=z.width,F0.height=z.height,z.depthTexture.needsUpdate=!0;if(Y0)_0(z.depthTexture,0);else v0(z.depthTexture,0);let z0=J0.__webglTexture,o=V0(z),e=Y0?J.TEXTURE_CUBE_MAP_POSITIVE_X+d:J.TEXTURE_2D,k0=z.depthTexture.format===M9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(z.depthTexture.format===W7)if(C8(z))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,k0,e,z0,0,o);else J.framebufferTexture2D(J.FRAMEBUFFER,k0,e,z0,0);else if(z.depthTexture.format===M9)if(C8(z))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,k0,e,z0,0,o);else J.framebufferTexture2D(J.FRAMEBUFFER,k0,e,z0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y8(_){let z=Z.get(_),d=_.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==_.depthTexture){let Y0=_.depthTexture;if(z.__depthDisposeCallback)z.__depthDisposeCallback();if(Y0){let J0=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,Y0.removeEventListener("dispose",J0)};Y0.addEventListener("dispose",J0),z.__depthDisposeCallback=J0}z.__boundDepthTexture=Y0}if(_.depthTexture&&!z.__autoAllocateDepthBuffer)if(d)for(let Y0=0;Y0<6;Y0++)N8(z.__webglFramebuffer[Y0],_,Y0);else if(_.texture.mipmaps.length>0)N8(z.__webglFramebuffer[0],_,0);else N8(z.__webglFramebuffer,_,0);else if(d){z.__webglDepthbuffer=[];for(let Y0=0;Y0<6;Y0++)if($.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[Y0]),z.__webglDepthbuffer[Y0]===void 0)z.__webglDepthbuffer[Y0]=J.createRenderbuffer(),x0(z.__webglDepthbuffer[Y0],_,!1);else{let J0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=z.__webglDepthbuffer[Y0];J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,F0)}}else{if(_.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer);if(z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=J.createRenderbuffer(),x0(z.__webglDepthbuffer,_,!1);else{let J0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=z.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,F0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function L8(_,z,d){let Y0=Z.get(_);if(z!==void 0)m0(Y0.__webglFramebuffer,_,_.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(d!==void 0)Y8(_)}function x(_){let z=_.texture,d=Z.get(_),Y0=Z.get(z);_.addEventListener("dispose",b),j(_);let J0=_.textures,F0=_.isWebGLCubeRenderTarget===!0,z0=J0.length>1;if(!z0){if(Y0.__webglTexture===void 0)Y0.__webglTexture=J.createTexture();Y0.__version=z.version,W.memory.textures++}if(F0){d.__webglFramebuffer=[];for(let o=0;o<6;o++)if(z.mipmaps.length>0){d.__webglFramebuffer[o]=[];for(let e=0;e<z.mipmaps.length;e++)d.__webglFramebuffer[o][e]=J.createFramebuffer()}else d.__webglFramebuffer[o]=J.createFramebuffer()}else{if(z.mipmaps.length>0){d.__webglFramebuffer=[];for(let o=0;o<z.mipmaps.length;o++)d.__webglFramebuffer[o]=J.createFramebuffer()}else d.__webglFramebuffer=J.createFramebuffer();if(z0)for(let o=0,e=J0.length;o<e;o++){let k0=Z.get(J0[o]);if(k0.__webglTexture===void 0)k0.__webglTexture=J.createTexture(),W.memory.textures++}if(_.samples>0&&C8(_)===!1){d.__webglMultisampledFramebuffer=J.createFramebuffer(),d.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,d.__webglMultisampledFramebuffer);for(let o=0;o<J0.length;o++){let e=J0[o];d.__webglColorRenderbuffer[o]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,d.__webglColorRenderbuffer[o]);let k0=X.convert(e.format,e.colorSpace),u0=X.convert(e.type),v=T(e.internalFormat,k0,u0,e.normalized,e.colorSpace,_.isXRRenderTarget===!0),r=V0(_);J.renderbufferStorageMultisample(J.RENDERBUFFER,r,v,_.width,_.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+o,J.RENDERBUFFER,d.__webglColorRenderbuffer[o])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),_.depthBuffer)d.__webglDepthRenderbuffer=J.createRenderbuffer(),x0(d.__webglDepthRenderbuffer,_,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(F0){$.bindTexture(J.TEXTURE_CUBE_MAP,Y0.__webglTexture),k8(J.TEXTURE_CUBE_MAP,z);for(let o=0;o<6;o++)if(z.mipmaps.length>0)for(let e=0;e<z.mipmaps.length;e++)m0(d.__webglFramebuffer[o][e],_,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+o,e);else m0(d.__webglFramebuffer[o],_,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+o,0);if(B(z))P(J.TEXTURE_CUBE_MAP);else if(z.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,z.mipmaps.length-1);$.unbindTexture()}else if(z0){for(let o=0,e=J0.length;o<e;o++){let k0=J0[o],u0=Z.get(k0),v=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)v=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(v,u0.__webglTexture),k8(v,k0),m0(d.__webglFramebuffer,_,k0,J.COLOR_ATTACHMENT0+o,v,0),B(k0))P(v)}$.unbindTexture()}else{let o=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)o=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(o,Y0.__webglTexture),k8(o,z),z.mipmaps.length>0)for(let e=0;e<z.mipmaps.length;e++)m0(d.__webglFramebuffer[e],_,z,J.COLOR_ATTACHMENT0,o,e);else m0(d.__webglFramebuffer,_,z,J.COLOR_ATTACHMENT0,o,0);if(B(z))P(o);else if(z.mipmaps.length>0)J.texParameteri(o,J.TEXTURE_MAX_LEVEL,z.mipmaps.length-1);$.unbindTexture()}if(_.depthBuffer)Y8(_)}function c8(_){let z=_.textures;for(let d=0,Y0=z.length;d<Y0;d++){let J0=z[d];if(B(J0)&&J0.mipmapsAutoUpdate===!0){let F0=I(_),z0=Z.get(J0).__webglTexture;$.bindTexture(F0,z0),P(F0),$.unbindTexture()}}}let $8=[];function x8(_){if(_.samples>0){if(C8(_)===!1){let{textures:z,width:d,height:Y0}=_,J0=J.COLOR_BUFFER_BIT,F0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,z0=Z.get(_),o=z.length>1;if(o)for(let k0=0;k0<z.length;k0++)$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+k0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+k0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,z0.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,z0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,z0.__webglFramebuffer);for(let k0=0;k0<z.length;k0++){if(_.resolveDepthBuffer){if(_.depthBuffer)J0|=J.DEPTH_BUFFER_BIT;if(_.stencilBuffer&&_.resolveStencilBuffer)J0|=J.STENCIL_BUFFER_BIT}if(o){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,z0.__webglColorRenderbuffer[k0]);let u0=Z.get(z[k0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,u0,0)}if(J.blitFramebuffer(0,0,d,Y0,0,0,d,Y0,J0,J.NEAREST),Y===!0){if($8.length=0,$8.push(J.COLOR_ATTACHMENT0+k0),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1)$8.push(F0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,$8)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),o)for(let k0=0;k0<z.length;k0++){$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+k0,J.RENDERBUFFER,z0.__webglColorRenderbuffer[k0]);let u0=Z.get(z[k0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+k0,J.TEXTURE_2D,u0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,z0.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Y){let z=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[z])}}}function V0(_){return Math.min(K.maxSamples,_.samples)}function C8(_){let z=Z.get(_);return _.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function i0(_){let z=W.render.frame;if(N.get(_)!==z)N.set(_,z),_.update()}function r0(_,z){let{colorSpace:d,format:Y0,type:J0}=_;if(_.isCompressedTexture===!0||_.isVideoTexture===!0)return z;if(d!==OK&&d!==Y7)if(D8.getTransfer(d)===T8){if(Y0!==O9||J0!==l6)s0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else c0("WebGLTextures: Unsupported texture color space:",d);return z}function n8(_){if(typeof HTMLImageElement!=="undefined"&&_ instanceof HTMLImageElement)q.width=_.naturalWidth||_.width,q.height=_.naturalHeight||_.height;else if(typeof VideoFrame!=="undefined"&&_ instanceof VideoFrame)q.width=_.displayWidth,q.height=_.displayHeight;else q.width=_.width,q.height=_.height;return q}this.allocateTextureUnit=t,this.resetTextureUnits=n,this.getTextureUnits=q0,this.setTextureUnits=U0,this.setTexture2D=v0,this.setTexture2DArray=p0,this.setTexture3D=g0,this.setTextureCube=_0,this.rebindTextures=L8,this.setupRenderTarget=x,this.updateRenderTargetMipmap=c8,this.updateMultisampleRenderTarget=x8,this.setupDepthRenderbuffer=Y8,this.setupFrameBufferTexture=m0,this.useMultisampledRTT=C8,this.dispose=p}function gF(J,Q){function $(Z,K=Y7){let X,W=D8.getTransfer(K);if(Z===l6)return J.UNSIGNED_BYTE;if(Z===gZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===pZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===k5)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===V5)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===E5)return J.BYTE;if(Z===D5)return J.SHORT;if(Z===yJ)return J.UNSIGNED_SHORT;if(Z===xZ)return J.INT;if(Z===x9)return J.UNSIGNED_INT;if(Z===Z9)return J.FLOAT;if(Z===K9)return J.HALF_FLOAT;if(Z===z5)return J.ALPHA;if(Z===R5)return J.RGB;if(Z===O9)return J.RGBA;if(Z===W7)return J.DEPTH_COMPONENT;if(Z===M9)return J.DEPTH_STENCIL;if(Z===L5)return J.RED;if(Z===mZ)return J.RED_INTEGER;if(Z===U7)return J.RG;if(Z===uZ)return J.RG_INTEGER;if(Z===dZ)return J.RGBA_INTEGER;if(Z===cQ||Z===nQ||Z===sQ||Z===iQ)if(W===T8)if(X=Q.get("WEBGL_compressed_texture_s3tc_srgb"),X!==null){if(Z===cQ)return X.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===nQ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===sQ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===iQ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(X=Q.get("WEBGL_compressed_texture_s3tc"),X!==null){if(Z===cQ)return X.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===nQ)return X.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===sQ)return X.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===iQ)return X.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===lZ||Z===cZ||Z===nZ||Z===sZ)if(X=Q.get("WEBGL_compressed_texture_pvrtc"),X!==null){if(Z===lZ)return X.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===cZ)return X.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===nZ)return X.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===sZ)return X.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===iZ||Z===oZ||Z===aZ||Z===rZ||Z===tZ||Z===oQ||Z===eZ)if(X=Q.get("WEBGL_compressed_texture_etc"),X!==null){if(Z===iZ||Z===oZ)return W===T8?X.COMPRESSED_SRGB8_ETC2:X.COMPRESSED_RGB8_ETC2;if(Z===aZ)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:X.COMPRESSED_RGBA8_ETC2_EAC;if(Z===rZ)return X.COMPRESSED_R11_EAC;if(Z===tZ)return X.COMPRESSED_SIGNED_R11_EAC;if(Z===oQ)return X.COMPRESSED_RG11_EAC;if(Z===eZ)return X.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===JK||Z===QK||Z===$K||Z===ZK||Z===KK||Z===XK||Z===WK||Z===UK||Z===YK||Z===qK||Z===NK||Z===GK||Z===HK||Z===FK)if(X=Q.get("WEBGL_compressed_texture_astc"),X!==null){if(Z===JK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:X.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===QK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:X.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===$K)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:X.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===ZK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:X.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===KK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:X.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===XK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:X.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===WK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:X.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===UK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:X.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===YK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:X.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===qK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:X.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===NK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:X.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===GK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:X.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===HK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:X.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===FK)return W===T8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:X.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===EK||Z===DK||Z===kK)if(X=Q.get("EXT_texture_compression_bptc"),X!==null){if(Z===EK)return W===T8?X.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:X.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===DK)return X.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===kK)return X.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===VK||Z===zK||Z===aQ||Z===RK)if(X=Q.get("EXT_texture_compression_rgtc"),X!==null){if(Z===VK)return X.COMPRESSED_RED_RGTC1_EXT;if(Z===zK)return X.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===aQ)return X.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===RK)return X.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===X7)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var pF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mF=`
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

}`;class IU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new Y$(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new A9({vertexShader:pF,fragmentShader:mF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new Q0(new s6(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wU extends X9{constructor(J,Q){super();let $=this,Z=null,K=1,X=null,W="local-floor",U=1,Y=null,q=null,N=null,H=null,G=null,F=null,V=typeof XRWebGLBinding!=="undefined",L=new IU,D={},E=Q.getContextAttributes(),M=null,B=null,P=[],I=[],T=new a,k=null,O=null,j=new F6;j.viewport=new v8;let A=new F6;A.viewport=new v8;let w=[j,A],b=new $X,f=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let X0=P[t];if(X0===void 0)X0=new gJ,P[t]=X0;return X0.getTargetRaySpace()},this.getControllerGrip=function(t){let X0=P[t];if(X0===void 0)X0=new gJ,P[t]=X0;return X0.getGripSpace()},this.getHand=function(t){let X0=P[t];if(X0===void 0)X0=new gJ,P[t]=X0;return X0.getHandSpace()};function p(t){let X0=I.indexOf(t.inputSource);if(X0===-1)return;let v0=P[X0];if(v0!==void 0)v0.update(t.inputSource,t.frame,Y||X),v0.dispatchEvent({type:t.type,data:t.inputSource})}function u(){Z.removeEventListener("select",p),Z.removeEventListener("selectstart",p),Z.removeEventListener("selectend",p),Z.removeEventListener("squeeze",p),Z.removeEventListener("squeezestart",p),Z.removeEventListener("squeezeend",p),Z.removeEventListener("end",u),Z.removeEventListener("inputsourceschange",g);for(let t=0;t<P.length;t++){let X0=I[t];if(X0===null)continue;I[t]=null,P[t].disconnect(X0)}f=null,y=null,L.reset();for(let t in D)delete D[t];if(J.setRenderTarget(M),G=null,H=null,N=null,Z=null,B=null,U0.stop(),$.isPresenting=!1,J.setPixelRatio(k),J.setSize(T.width,T.height,!1),O!==null){let t=O.camera;t.fov=O.fov,t.zoom=O.zoom,t.updateProjectionMatrix(),O=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(t){if(K=t,$.isPresenting===!0)s0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){if(W=t,$.isPresenting===!0)s0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||X},this.setReferenceSpace=function(t){Y=t},this.getBaseLayer=function(){return H!==null?H:G},this.getBinding=function(){if(N===null&&V)N=new XRWebGLBinding(Z,Q);return N},this.getFrame=function(){return F},this.getSession=function(){return Z},this.setSession=async function(t){if(Z=t,Z!==null){if(M=J.getRenderTarget(),Z.addEventListener("select",p),Z.addEventListener("selectstart",p),Z.addEventListener("selectend",p),Z.addEventListener("squeeze",p),Z.addEventListener("squeezestart",p),Z.addEventListener("squeezeend",p),Z.addEventListener("end",u),Z.addEventListener("inputsourceschange",g),E.xrCompatible!==!0)await Q.makeXRCompatible();if(k=J.getPixelRatio(),J.getSize(T),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let v0={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:K};G=new XRWebGLLayer(Z,Q,v0),Z.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),B=new S6(G.framebufferWidth,G.framebufferHeight,{format:O9,type:l6,colorSpace:J.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let v0=null,p0=null,g0=null;if(E.depth)g0=E.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,v0=E.stencil?M9:W7,p0=E.stencil?X7:x9;let _0={colorFormat:Q.RGBA8,depthFormat:g0,scaleFactor:K};N=this.getBinding(),H=N.createProjectionLayer(_0),Z.updateRenderState({layers:[H]}),J.setPixelRatio(1),J.setSize(H.textureWidth,H.textureHeight,!1),B=new S6(H.textureWidth,H.textureHeight,{format:O9,type:l6,depthTexture:new u9(H.textureWidth,H.textureHeight,p0,void 0,void 0,void 0,void 0,void 0,void 0,v0),stencilBuffer:E.stencil,colorSpace:J.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:H.ignoreDepthValues===!1,resolveStencilBuffer:H.ignoreDepthValues===!1,storeMultisampledDepthBuffer:H.ignoreDepthValues===!1,storeMultisampledStencilBuffer:H.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(U),Y=null,X=await Z.requestReferenceSpace(W),U0.setContext(Z),U0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function g(t){for(let X0=0;X0<t.removed.length;X0++){let v0=t.removed[X0],p0=I.indexOf(v0);if(p0>=0)I[p0]=null,P[p0].disconnect(v0)}for(let X0=0;X0<t.added.length;X0++){let v0=t.added[X0],p0=I.indexOf(v0);if(p0===-1){for(let _0=0;_0<P.length;_0++)if(_0>=I.length){I.push(v0),p0=_0;break}else if(I[_0]===null){I[_0]=v0,p0=_0;break}if(p0===-1)break}let g0=P[p0];if(g0)g0.connect(v0)}}function i(t,X0){if(X0===null)t.matrixWorld.copy(t.matrix);else t.matrixWorld.multiplyMatrices(X0.matrixWorld,t.matrix);t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.updateCamera=function(t){if(Z===null)return;let{near:X0,far:v0}=t;if(L.texture!==null){if(L.depthNear>0)X0=L.depthNear;if(L.depthFar>0)v0=L.depthFar}if(b.near=A.near=j.near=X0,b.far=A.far=j.far=v0,f!==b.near||y!==b.far)Z.updateRenderState({depthNear:b.near,depthFar:b.far}),f=b.near,y=b.far;b.layers.mask=t.layers.mask|6,j.layers.mask=b.layers.mask&-5,A.layers.mask=b.layers.mask&-3;let p0=t.parent,g0=b.cameras;i(b,p0);for(let _0=0;_0<g0.length;_0++)i(g0[_0],p0);if(b.projectionMatrix.copy(j.projectionMatrix),b.projectionMatrixInverse.copy(j.projectionMatrixInverse),O===null&&t.isPerspectiveCamera)O={camera:t,fov:t.fov,zoom:t.zoom};m(t,b,p0)};function m(t,X0,v0){if(v0===null)t.matrix.copy(X0.matrixWorld);else t.matrix.copy(v0.matrixWorld),t.matrix.invert(),t.matrix.multiply(X0.matrixWorld);if(t.matrix.decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0),t.projectionMatrix.copy(X0.projectionMatrix),t.projectionMatrixInverse.copy(X0.projectionMatrixInverse),t.isPerspectiveCamera)t.fov=u7*2*Math.atan(1/t.projectionMatrix.elements[5]),t.zoom=1}this.getCamera=function(){return b},this.getFoveation=function(){if(H===null&&G===null)return;return U},this.setFoveation=function(t){if(U=t,H!==null)H.fixedFoveation=t;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=t},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(b)},this.getCameraTexture=function(t){return D[t]};let n=null;function q0(t,X0){if(q=X0.getViewerPose(Y||X),F=X0,q!==null){let v0=q.views;if(G!==null)J.setRenderTargetFramebuffer(B,G.framebuffer),J.setRenderTarget(B);let p0=!1;if(v0.length!==b.cameras.length)b.cameras.length=0,p0=!0;for(let X8=0;X8<v0.length;X8++){let n0=v0[X8],k8=null;if(G!==null)k8=G.getViewport(n0);else{let H0=N.getViewSubImage(H,n0);if(k8=H0.viewport,X8===0)J.setRenderTargetTextures(B,H0.colorTexture,H0.depthStencilTexture),J.setRenderTarget(B)}let Z0=w[X8];if(Z0===void 0)Z0=new F6,Z0.layers.enable(X8),Z0.viewport=new v8,w[X8]=Z0;if(Z0.matrix.fromArray(n0.transform.matrix),Z0.matrix.decompose(Z0.position,Z0.quaternion,Z0.scale),Z0.projectionMatrix.fromArray(n0.projectionMatrix),Z0.projectionMatrixInverse.copy(Z0.projectionMatrix).invert(),Z0.viewport.set(k8.x,k8.y,k8.width,k8.height),X8===0)b.matrix.copy(Z0.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale);if(p0===!0)b.cameras.push(Z0)}let g0=Z.enabledFeatures;if(g0&&g0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&V){N=$.getBinding();let X8=N.getDepthInformation(v0[0]);if(X8&&X8.isValid&&X8.texture)L.init(X8,Z.renderState)}if(g0&&g0.includes("camera-access")&&V){J.state.unbindTexture(),N=$.getBinding();for(let X8=0;X8<v0.length;X8++){let n0=v0[X8].camera;if(n0){let k8=D[n0];if(!k8)k8=new Y$,D[n0]=k8;let Z0=N.getCameraImage(n0);k8.sourceTexture=Z0}}}}for(let v0=0;v0<P.length;v0++){let p0=I[v0],g0=P[v0];if(p0!==null&&g0!==void 0)g0.update(p0,X0,Y||X)}if(n)n(t,X0);if(X0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:X0});F=null}let U0=new HU;U0.setAnimationLoop(q0),this.setAnimationLoop=function(t){n=t},this.dispose=function(){}}}var uF=new M8,TU=new J8;TU.set(-1,0,0,0,1,0,0,0,1);function dF(J,Q){function $(D,E){if(D.matrixAutoUpdate===!0)D.updateMatrix();E.value.copy(D.matrix)}function Z(D,E){if(E.color.getRGB(D.fogColor.value,uK(J)),E.isFog)D.fogNear.value=E.near,D.fogFar.value=E.far;else if(E.isFogExp2)D.fogDensity.value=E.density}function K(D,E,M,B,P){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)X(D,E);else if(E.isMeshLambertMaterial){if(X(D,E),E.envMap)D.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)X(D,E),H(D,E);else if(E.isMeshPhongMaterial){if(X(D,E),N(D,E),E.envMap)D.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(X(D,E),G(D,E),E.isMeshPhysicalMaterial)F(D,E,P)}else if(E.isMeshMatcapMaterial)X(D,E),V(D,E);else if(E.isMeshDepthMaterial)X(D,E);else if(E.isMeshDistanceMaterial)X(D,E),L(D,E);else if(E.isMeshNormalMaterial)X(D,E);else if(E.isLineBasicMaterial){if(W(D,E),E.isLineDashedMaterial)U(D,E)}else if(E.isPointsMaterial)Y(D,E,M,B);else if(E.isSpriteMaterial)q(D,E);else if(E.isShadowMaterial)D.color.value.copy(E.color),D.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function X(D,E){if(D.opacity.value=E.opacity,E.color)D.diffuse.value.copy(E.color);if(E.emissive)D.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)D.map.value=E.map,$(E.map,D.mapTransform);if(E.alphaMap)D.alphaMap.value=E.alphaMap,$(E.alphaMap,D.alphaMapTransform);if(E.bumpMap){if(D.bumpMap.value=E.bumpMap,$(E.bumpMap,D.bumpMapTransform),D.bumpScale.value=E.bumpScale,E.side===q6)D.bumpScale.value*=-1}if(E.normalMap){if(D.normalMap.value=E.normalMap,$(E.normalMap,D.normalMapTransform),D.normalScale.value.copy(E.normalScale),E.side===q6)D.normalScale.value.negate()}if(E.displacementMap)D.displacementMap.value=E.displacementMap,$(E.displacementMap,D.displacementMapTransform),D.displacementScale.value=E.displacementScale,D.displacementBias.value=E.displacementBias;if(E.emissiveMap)D.emissiveMap.value=E.emissiveMap,$(E.emissiveMap,D.emissiveMapTransform);if(E.specularMap)D.specularMap.value=E.specularMap,$(E.specularMap,D.specularMapTransform);if(E.alphaTest>0)D.alphaTest.value=E.alphaTest;let M=Q.get(E),B=M.envMap,P=M.envMapRotation;if(B){if(D.envMap.value=B,D.envMapRotation.value.setFromMatrix4(uF.makeRotationFromEuler(P)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(TU);D.reflectivity.value=E.reflectivity,D.ior.value=E.ior,D.refractionRatio.value=E.refractionRatio}if(E.lightMap)D.lightMap.value=E.lightMap,D.lightMapIntensity.value=E.lightMapIntensity,$(E.lightMap,D.lightMapTransform);if(E.aoMap)D.aoMap.value=E.aoMap,D.aoMapIntensity.value=E.aoMapIntensity,$(E.aoMap,D.aoMapTransform)}function W(D,E){if(D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,E.map)D.map.value=E.map,$(E.map,D.mapTransform)}function U(D,E){D.dashSize.value=E.dashSize,D.totalSize.value=E.dashSize+E.gapSize,D.scale.value=E.scale}function Y(D,E,M,B){if(D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,D.size.value=E.size*M,D.scale.value=B*0.5,E.map)D.map.value=E.map,$(E.map,D.uvTransform);if(E.alphaMap)D.alphaMap.value=E.alphaMap,$(E.alphaMap,D.alphaMapTransform);if(E.alphaTest>0)D.alphaTest.value=E.alphaTest}function q(D,E){if(D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,D.rotation.value=E.rotation,E.map)D.map.value=E.map,$(E.map,D.mapTransform);if(E.alphaMap)D.alphaMap.value=E.alphaMap,$(E.alphaMap,D.alphaMapTransform);if(E.alphaTest>0)D.alphaTest.value=E.alphaTest}function N(D,E){D.specular.value.copy(E.specular),D.shininess.value=Math.max(E.shininess,0.0001)}function H(D,E){if(E.gradientMap)D.gradientMap.value=E.gradientMap}function G(D,E){if(D.metalness.value=E.metalness,E.metalnessMap)D.metalnessMap.value=E.metalnessMap,$(E.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=E.roughness,E.roughnessMap)D.roughnessMap.value=E.roughnessMap,$(E.roughnessMap,D.roughnessMapTransform);if(E.envMap)D.envMapIntensity.value=E.envMapIntensity}function F(D,E,M){if(D.ior.value=E.ior,E.diffuseRoughness>0){if(D.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)D.diffuseRoughnessMap.value=E.diffuseRoughnessMap,$(E.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(E.sheen>0){if(D.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),D.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)D.sheenColorMap.value=E.sheenColorMap,$(E.sheenColorMap,D.sheenColorMapTransform);if(E.sheenRoughnessMap)D.sheenRoughnessMap.value=E.sheenRoughnessMap,$(E.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(D.clearcoat.value=E.clearcoat,D.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)D.clearcoatMap.value=E.clearcoatMap,$(E.clearcoatMap,D.clearcoatMapTransform);if(E.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,$(E.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(D.clearcoatNormalMap.value=E.clearcoatNormalMap,$(E.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===q6)D.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)D.dispersion.value=E.dispersion;if(E.retroreflectivity>0)D.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(D.iridescence.value=E.iridescence,D.iridescenceIOR.value=E.iridescenceIOR,D.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)D.iridescenceMap.value=E.iridescenceMap,$(E.iridescenceMap,D.iridescenceMapTransform);if(E.iridescenceThicknessMap)D.iridescenceThicknessMap.value=E.iridescenceThicknessMap,$(E.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(E.transmission>0){if(D.transmission.value=E.transmission,D.transmissionSamplerMap.value=M.texture,D.transmissionSamplerSize.value.set(M.width,M.height),E.transmissionMap)D.transmissionMap.value=E.transmissionMap,$(E.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=E.thickness,E.thicknessMap)D.thicknessMap.value=E.thicknessMap,$(E.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=E.attenuationDistance,D.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(D.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)D.anisotropyMap.value=E.anisotropyMap,$(E.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=E.specularIntensity,D.specularColor.value.copy(E.specularColor),E.specularColorMap)D.specularColorMap.value=E.specularColorMap,$(E.specularColorMap,D.specularColorMapTransform);if(E.specularIntensityMap)D.specularIntensityMap.value=E.specularIntensityMap,$(E.specularIntensityMap,D.specularIntensityMapTransform)}function V(D,E){if(E.matcap)D.matcap.value=E.matcap}function L(D,E){let M=Q.get(E).light;D.referencePosition.value.setFromMatrixPosition(M.matrixWorld),D.nearDistance.value=M.shadow.camera.near,D.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function lF(J,Q,$,Z){let K={},X={};function W(M,B){let P=B.program;Z.uniformBlockBinding(M,P,K[M.id])}function U(M,B){let P=K[M.id];if(P===void 0)V(M),P=Y(M),K[M.id]=P,M.addEventListener("dispose",D);let I=B.program;Z.updateUBOMapping(M,I);let T=Q.render.frame;if(X[M.id]!==T)q(M),X[M.id]=T}function Y(M){let B=J.createBuffer(),P=M.__size,I=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,P,I),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function q(M){let B=K[M.id],P=M.uniforms,I=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let T=0,k=P.length;T<k;T++){let O=P[T];if(Array.isArray(O))for(let j=0,A=O.length;j<A;j++)N(O[j],T,j,I);else N(O,T,0,I)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(M,B,P,I){if(G(M,B,P,I)===!0){let{__offset:T,value:k}=M;if(Array.isArray(k)){let O=0;for(let j=0;j<k.length;j++){let A=k[j],w=L(A,!0);H(A,M.__data,O),O+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else H(k,M.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,T,M.__data)}}function H(M,B,P){if(typeof M==="number"||typeof M==="boolean")B[P]=M;else if(M.isMatrix3)B[P]=M.elements[0],B[P+1]=M.elements[1],B[P+2]=M.elements[2],B[P+3]=0,B[P+4]=M.elements[3],B[P+5]=M.elements[4],B[P+6]=M.elements[5],B[P+7]=0,B[P+8]=M.elements[6],B[P+9]=M.elements[7],B[P+10]=M.elements[8],B[P+11]=0;else if(ArrayBuffer.isView(M))B.set(M.subarray(0,B.length-P),P);else M.toArray(B,P)}function G(M,B,P,I){let T=M.value,k=B+"_"+P;if(Array.isArray(T)){if(I[k]===void 0)I[k]=[];let O=I[k],j=!1;for(let A=0;A<T.length;A++)if(F(T[A],O,A)===!0)j=!0;return j}return F(T,I,k)}function F(M,B,P){if(B[P]===void 0){if(typeof M==="number"||typeof M==="boolean")B[P]=M;else if(ArrayBuffer.isView(M))B[P]=M.slice();else B[P]=M.clone();return!0}else{let I=B[P];if(typeof M==="number"||typeof M==="boolean"){if(I!==M)return B[P]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(I.equals(M)===!1)return I.copy(M),!0}return!1}function V(M){let B=M.uniforms,P=0,I=16;for(let k=0,O=B.length;k<O;k++){let j=Array.isArray(B[k])?B[k]:[B[k]];for(let A=0,w=j.length;A<w;A++){let b=j[A],f=Array.isArray(b.value)?b.value:[b.value],y=Array.isArray(B[k])||Array.isArray(b.value),p=P;for(let g=0,i=f.length;g<i;g++){let m=f[g],n=L(m,y),q0=P%I,U0=q0%n.boundary,t=q0+U0;if(P+=U0,t!==0&&I-t<n.storage)P+=I-t;if(g===0)p=P;P+=n.storage}let u=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new u((P-p)/Float32Array.BYTES_PER_ELEMENT),b.__offset=p}}let T=P%I;if(T>0)P+=I-T;return M.__size=P,M.__cache={},this}function L(M,B){let P={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")P.boundary=4,P.storage=4;else if(M.isVector2)P.boundary=8,P.storage=8;else if(M.isVector3||M.isColor)P.boundary=16,P.storage=12;else if(M.isVector4)P.boundary=16,P.storage=16;else if(M.isMatrix3)P.boundary=16,P.storage=48;else if(M.isMatrix4)P.boundary=16,P.storage=64;else if(M.isTexture)s0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))P.boundary=16,P.storage=M.byteLength;else s0("WebGLRenderer: Unsupported uniform value type.",M);if(B===!0)P.boundary=16,P.storage=Math.ceil(P.storage/16)*16;return P}function D(M){let B=M.target;B.removeEventListener("dispose",D),J.deleteBuffer(K[B.id]),delete K[B.id],delete X[B.id]}function E(){for(let M in K)J.deleteBuffer(K[M]);K={},X={}}return{bind:W,update:U,dispose:E}}var cF=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),U9=null;function nF(){if(U9===null)U9=new $$(cF,16,16,U7,K9),U9.name="DFG_LUT",U9.minFilter=w6,U9.magFilter=w6,U9.wrapS=dQ,U9.wrapT=dQ,U9.generateMipmaps=!1,U9.needsUpdate=!0;return U9}class NX{constructor(J={}){let{canvas:Q=_5(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:X=!1,antialias:W=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:Y=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:H=!1,outputBufferType:G=l6}=J;this.isWebGLRenderer=!0;let F;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=$.getContextAttributes().alpha}else F=X;let V=G,L=new Set([dZ,uZ,mZ]),D=new Set([l6,x9,yJ,X7,gZ,pZ]),E=new Uint32Array(4),M=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,I=null,T=[],k=[],O=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,A=!1,w=null,b=null,f=null,y=null;this._outputColorSpace=g9;let p=0,u=0,g=null,i=-1,m=null,n=new v8,q0=new v8,U0=null,t=new e0(0),X0=0,v0=Q.width,p0=Q.height,g0=1,_0=null,V8=null,X8=new v8(0,0,v0,p0),n0=new v8(0,0,v0,p0),k8=!1,Z0=new Q7,H0=new K$,E0=!1,I0=!1,w0=new M8,m0=new C,x0=new v8,N8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y8=!1;function L8(){return g===null?g0:1}let x=$;function c8(R,h){return Q.getContext(R,h)}let $8,x8,V0,C8,i0,r0,n8,_,z,d,Y0,J0,F0,z0,o,e,k0,u0,v,r,K0,G0,M0;try{let R={alpha:!0,depth:Z,stencil:K,antialias:W,premultipliedAlpha:U,preserveDrawingBuffer:Y,powerPreference:q,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${vW}`);if(Q.addEventListener("webglcontextlost",D0,!1),Q.addEventListener("webglcontextrestored",K8,!1),Q.addEventListener("webglcontextcreationerror",h0,!1),x===null){if(x=c8("webgl2",R),x===null)if(c8("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}A0()}catch(R){throw Q.removeEventListener("webglcontextlost",D0,!1),Q.removeEventListener("webglcontextrestored",K8,!1),Q.removeEventListener("webglcontextcreationerror",h0,!1),c0("WebGLRenderer: "+R.message),R}function A0(){if($8=new ZH(x),$8.init(),K0=new gF(x,$8),x8=new nG(x,$8,J,K0),V0=new hF(x,$8),x8.reversedDepthBuffer&&H)V0.buffers.depth.setReversed(!0);b=x.createFramebuffer(),f=x.createFramebuffer(),y=x.createFramebuffer(),C8=new WH(x),i0=new BF,r0=new xF(x,$8,V0,i0,x8,K0,C8),n8=new $H(j),_=new Xq(x),G0=new lG(x,_),z=new KH(x,_,C8,G0),d=new YH(x,z,_,G0,C8),u0=new UH(x,x8,r0),o=new sG(i0),Y0=new MF(j,n8,$8,x8,G0,o),J0=new dF(j,i0),F0=new AF,z0=new SF($8),k0=new dG(j,n8,V0,d,F,U),e=new bF(j,d,x8),M0=new lF(x,C8,x8,V0),v=new cG(x,$8,C8),r=new XH(x,$8,C8),C8.programs=Y0.programs,j.capabilities=x8,j.extensions=$8,j.properties=i0,j.renderLists=F0,j.shadowMap=e,j.state=V0,j.info=C8}if(V!==l6)O=new NH(V,Q.width,Q.height,W,Z,K);let T0=new wU(j,x);this.xr=T0,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let R=$8.get("WEBGL_lose_context");if(R)R.loseContext()},this.forceContextRestore=function(){let R=$8.get("WEBGL_lose_context");if(R)R.restoreContext()},this.getPixelRatio=function(){return g0},this.setPixelRatio=function(R){if(R===void 0||R===g0)return;g0=R,this.setSize(v0,p0,!1)},this.getSize=function(R){return R.set(v0,p0)},this.setSize=function(R,h,s=!0){if(T0.isPresenting){s0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(v0=R,p0=h,Q.width=Math.floor(R*g0),Q.height=Math.floor(h*g0),s===!0)Q.style.width=R+"px",Q.style.height=h+"px";if(O!==null)O.setSize(Q.width,Q.height);this.setViewport(0,0,R,h)},this.getDrawingBufferSize=function(R){return R.set(v0*g0,p0*g0).floor()},this.setDrawingBufferSize=function(R,h,s){if(v0=R,p0=h,g0=s,Q.width=Math.floor(R*s),Q.height=Math.floor(h*s),O!==null)O.setSize(Q.width,Q.height);this.setViewport(0,0,R,h)},this.setEffects=function(R){if(V===l6){c0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let h=0;h<R.length;h++)if(R[h].isOutputPass===!0){s0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(n)},this.getViewport=function(R){return R.copy(X8)},this.setViewport=function(R,h,s,l){if(R.isVector4)X8.set(R.x,R.y,R.z,R.w);else X8.set(R,h,s,l);V0.viewport(n.copy(X8).multiplyScalar(L8()).round())},this.getScissor=function(R){return R.copy(n0)},this.setScissor=function(R,h,s,l){if(R.isVector4)n0.set(R.x,R.y,R.z,R.w);else n0.set(R,h,s,l);V0.scissor(q0.copy(n0).multiplyScalar(L8()).round())},this.getScissorTest=function(){return k8},this.setScissorTest=function(R){V0.setScissorTest(k8=R)},this.setOpaqueSort=function(R){_0=R},this.setTransparentSort=function(R){V8=R},this.getClearColor=function(R){return R.copy(k0.getClearColor())},this.setClearColor=function(){k0.setClearColor(...arguments)},this.getClearAlpha=function(){return k0.getClearAlpha()},this.setClearAlpha=function(){k0.setClearAlpha(...arguments)},this.clear=function(R=!0,h=!0,s=!0){let l=0;if(R){let c=!1;if(g!==null){let R0=g.texture.format;c=L.has(R0)}if(c){let R0=g.texture.type,f0=D.has(R0),L0=k0.getClearColor(),C0=k0.getClearAlpha(),d0=L0.r,a0=L0.g,E8=L0.b;if(f0)E[0]=d0,E[1]=a0,E[2]=E8,E[3]=C0,x.clearBufferuiv(x.COLOR,0,E);else M[0]=d0,M[1]=a0,M[2]=E8,M[3]=C0,x.clearBufferiv(x.COLOR,0,M)}else l|=x.COLOR_BUFFER_BIT}if(h)l|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(s)l|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(l!==0)x.clear(l)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),w=R},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",D0,!1),Q.removeEventListener("webglcontextrestored",K8,!1),Q.removeEventListener("webglcontextcreationerror",h0,!1),O!==null)O.dispose();k0.dispose(),F0.dispose(),z0.dispose(),r0.dispose(),i0.dispose(),n8.dispose(),d.dispose(),z.dispose(),G0.dispose(),M0.dispose(),Y0.dispose(),T0.dispose(),T0.removeEventListener("sessionstart",yX),T0.removeEventListener("sessionend",bX),n9.stop()};function D0(R){R.preventDefault(),PJ("WebGLRenderer: Context Lost."),A=!0}function K8(){PJ("WebGLRenderer: Context Restored."),A=!1;let R=C8.autoReset,h=e.enabled,s=e.autoUpdate,l=e.needsUpdate,c=e.type;A0(),C8.autoReset=R,e.enabled=h,e.autoUpdate=s,e.needsUpdate=l,e.type=c}function h0(R){c0("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function B0(R){let h=R.target;h.removeEventListener("dispose",B0),q8(h)}function q8(R){g8(R),i0.remove(R)}function g8(R){let h=i0.get(R).programs;if(h!==void 0){if(h.forEach(function(s){Y0.releaseProgram(s)}),R.isShaderMaterial||R.isNodeMaterial)Y0.releaseShaderCache(R)}}this.renderBufferDirect=function(R,h,s,l,c,R0){if(h===null)h=N8;let f0=c.isMesh&&c.matrixWorld.determinantAffine()<0,L0=jY(R,h,s,l,c);V0.setMaterial(l,f0);let C0=s.index,d0=1;if(l.wireframe===!0){if(C0=z.getWireframeAttribute(s),C0===void 0)return;d0=2}let a0=s.drawRange,E8=s.attributes.position,b0=a0.start*d0,G8=(a0.start+a0.count)*d0;if(R0!==null)b0=Math.max(b0,R0.start*d0),G8=Math.min(G8,(R0.start+R0.count)*d0);if(C0!==null)b0=Math.max(b0,0),G8=Math.min(G8,C0.count);else if(E8!==void 0&&E8!==null)b0=Math.max(b0,0),G8=Math.min(G8,E8.count);let h8=G8-b0;if(h8<0||h8===1/0)return;G0.setup(c,l,L0,s,C0);let S8,w8=v;if(C0!==null)S8=_.get(C0),w8=r,w8.setIndex(S8);if(c.isMesh)if(l.wireframe===!0)V0.setLineWidth(l.wireframeLinewidth*L8()),w8.setMode(x.LINES);else w8.setMode(x.TRIANGLES);else if(c.isLine){let X6=l.linewidth;if(X6===void 0)X6=1;if(V0.setLineWidth(X6*L8()),c.isLineSegments)w8.setMode(x.LINES);else if(c.isLineLoop)w8.setMode(x.LINE_LOOP);else w8.setMode(x.LINE_STRIP)}else if(c.isPoints)w8.setMode(x.POINTS);else if(c.isSprite)w8.setMode(x.TRIANGLES);if(c.isBatchedMesh)if(!$8.get("WEBGL_multi_draw")){let{_multiDrawStarts:X6,_multiDrawCounts:y0,_multiDrawCount:G6}=c,O8=C0?_.get(C0).bytesPerElement:1,s9=i0.get(l).currentProgram.getUniforms();for(let W6=0;W6<G6;W6++)s9.setValue(x,"_gl_DrawID",W6),w8.render(X6[W6]/O8,y0[W6])}else w8.renderMultiDraw(c._multiDrawStarts,c._multiDrawCounts,c._multiDrawCount);else if(c.isInstancedMesh)w8.renderInstances(b0,h8,c.count);else if(s.isInstancedBufferGeometry){let X6=s._maxInstanceCount!==void 0?s._maxInstanceCount:1/0,y0=Math.min(s.instanceCount,X6);w8.renderInstances(b0,h8,y0)}else w8.render(b0,h8)};function C6(R,h,s,l){if(w!==null&&R.isNodeMaterial)w.setObject(l,R);if(E0===!0)o.setState(R,s,!1);if(R.transparent===!0&&R.side===J6&&R.forceSinglePass===!1)R.side=q6,R.needsUpdate=!0,YJ(R,h,l),R.side=n7,R.needsUpdate=!0,YJ(R,h,l),R.side=J6;else YJ(R,h,l)}this.compile=function(R,h,s=null){if(s===null)s=R;if(w!==null)w.renderStart(R,h,s);if(I=z0.get(s),I.init(h),k.push(I),s.traverseVisible(function(c){if(c.isLight&&c.layers.test(h.layers)){if(I.pushLight(c),c.castShadow)I.pushShadow(c)}}),R!==s)R.traverseVisible(function(c){if(c.isLight&&c.layers.test(h.layers)){if(I.pushLight(c),c.castShadow)I.pushShadow(c)}});if(I.setupLights(),w!==null)w.updateLights(I.state.lightsArray);if(I0=this.localClippingEnabled,E0=o.init(this.clippingPlanes,I0),E0===!0)o.setGlobalState(this.clippingPlanes,h);if(w!==null)e.render(I.state.shadowsArray,s,h);let l=new Set;if(R.traverse(function(c){if(!(c.isMesh||c.isPoints||c.isLine||c.isSprite))return;let R0=c.material;if(R0)if(Array.isArray(R0))for(let f0=0;f0<R0.length;f0++){let L0=R0[f0];C6(L0,s,h,c),l.add(L0)}else C6(R0,s,h,c),l.add(R0)}),I=k.pop(),w!==null)w.renderEnd();return l},this.compileAsync=function(R,h,s=null){let l=this.compile(R,h,s);return new Promise((c)=>{function R0(){if(l.forEach(function(f0){let C0=i0.get(f0).currentProgram;if(C0===void 0||C0.isReady())l.delete(f0)}),l.size===0){c(R);return}setTimeout(R0,10)}if($8.get("KHR_parallel_shader_compile")!==null)R0();else setTimeout(R0,10)})};let i$=null;function TY(R){if(i$)i$(R)}function yX(){n9.stop()}function bX(){n9.start()}let n9=new HU;if(n9.setAnimationLoop(TY),typeof self!=="undefined")n9.setContext(self);this.setAnimationLoop=function(R){i$=R,T0.setAnimationLoop(R),R===null?n9.stop():n9.start()},T0.addEventListener("sessionstart",yX),T0.addEventListener("sessionend",bX),this.render=function(R,h){if(h!==void 0&&h.isCamera!==!0){c0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w!==null)w.renderStart(R,h);let s=T0.enabled===!0&&T0.isPresenting===!0,l=O!==null&&(g===null||s)&&O.begin(j,g);if(R.matrixWorldAutoUpdate===!0)R.updateMatrixWorld();if(h.parent===null&&h.matrixWorldAutoUpdate===!0)h.updateMatrixWorld();if(T0.enabled===!0&&T0.isPresenting===!0&&(O===null||O.isCompositing()===!1)){if(T0.cameraAutoUpdate===!0)T0.updateCamera(h);h=T0.getCamera()}if(R.isScene===!0)R.onBeforeRender(j,R,h,g);if(I=z0.get(R,k.length),I.init(h),I.state.textureUnits=r0.getTextureUnits(),k.push(I),w0.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),h.isArrayCamera)H0.setFromArrayCamera(h);else Z0.setFromProjectionMatrix(w0,_K,h.reversedDepth);if(I0=this.localClippingEnabled,E0=o.init(this.clippingPlanes,I0),P=F0.get(R,T.length),P.init(),T.push(P),this.info.render.frame++,T0.enabled===!0&&T0.isPresenting===!0){let f0=j.xr.getDepthSensingMesh();if(f0!==null)o$(f0,h,-1/0,j.sortObjects)}if(o$(R,h,0,j.sortObjects),P.finish(),w!==null)w.updateLights(I.state.lightsArray);if(j.sortObjects===!0)P.sort(_0,V8);if(Y8=T0.enabled===!1||T0.isPresenting===!1||T0.hasDepthSensing()===!1,Y8)k0.addToRenderList(P,R);if(this.info.autoReset===!0)this.info.reset();if(E0===!0)o.beginShadows();let c=I.state.shadowsArray;if(e.render(c,R,h),E0===!0)o.endShadows();if((l&&O.hasRenderPass())===!1){let{opaque:f0,transmissive:L0}=P;if(I.setupLights(),h.isArrayCamera){let C0=h.cameras;if(L0.length>0)for(let d0=0,a0=C0.length;d0<a0;d0++){let E8=C0[d0];xX(f0,L0,R,E8)}if(Y8)k0.render(R);for(let d0=0,a0=C0.length;d0<a0;d0++){let E8=C0[d0];hX(P,R,E8,E8.viewport)}}else{if(L0.length>0)xX(f0,L0,R,h);if(Y8)k0.render(R);hX(P,R,h)}}if(g!==null&&u===0)r0.updateMultisampleRenderTarget(g),r0.updateRenderTargetMipmap(g);if(l)O.end(j);if(R.isScene===!0)R.onAfterRender(j,R,h);if(G0.resetDefaultState(),i=-1,m=null,k.pop(),k.length>0){if(I=k[k.length-1],r0.setTextureUnits(I.state.textureUnits),E0===!0)o.setGlobalState(j.clippingPlanes,I.state.camera)}else I=null;if(T.pop(),T.length>0)P=T[T.length-1];else P=null;if(w!==null)w.renderEnd()};function o$(R,h,s,l){if(R.visible===!1)return;if(R.layers.test(h.layers)){if(R.isGroup)s=R.renderOrder;else if(R.isLOD){if(R.autoUpdate===!0)R.update(h)}else if(R.isLight){if(I.pushLight(R),R.castShadow)I.pushShadow(R)}else if(R.isSprite){let f0=h.isArrayCamera?H0:Z0;if(!R.frustumCulled||R.intersectsFrustum(f0)){if(l)x0.setFromMatrixPosition(R.matrixWorld).applyMatrix4(w0);let L0=d.update(R),C0=R.material;if(C0.visible)P.push(R,L0,C0,s,x0.z,null,h)}}else if(R.isMesh||R.isLine||R.isPoints){let f0=h.isArrayCamera?H0:Z0;if(!R.frustumCulled||R.intersectsFrustum(f0)){let L0=d.update(R),C0=R.material;if(l){if(R.boundingSphere!==void 0){if(R.boundingSphere===null)R.computeBoundingSphere();x0.copy(R.boundingSphere.center)}else{if(L0.boundingSphere===null)L0.computeBoundingSphere();x0.copy(L0.boundingSphere.center)}x0.applyMatrix4(R.matrixWorld).applyMatrix4(w0)}if(Array.isArray(C0)){let d0=L0.groups;for(let a0=0,E8=d0.length;a0<E8;a0++){let b0=d0[a0],G8=C0[b0.materialIndex];if(G8&&G8.visible)P.push(R,L0,G8,s,x0.z,b0,h)}}else if(C0.visible)P.push(R,L0,C0,s,x0.z,null,h)}}}let R0=R.children;for(let f0=0,L0=R0.length;f0<L0;f0++)o$(R0[f0],h,s,l)}function hX(R,h,s,l){let{opaque:c,transmissive:R0,transparent:f0}=R;if(I.setupLightsView(s),E0===!0)o.setGlobalState(j.clippingPlanes,s);if(l)V0.viewport(n.copy(l));if(c.length>0)WQ(c,h,s);if(R0.length>0)WQ(R0,h,s);if(f0.length>0)WQ(f0,h,s);V0.buffers.depth.setTest(!0),V0.buffers.depth.setMask(!0),V0.buffers.color.setMask(!0),V0.setPolygonOffset(!1)}function xX(R,h,s,l){if((s.isScene===!0?s.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[l.id]===void 0){let b0=$8.has("EXT_color_buffer_half_float")||$8.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[l.id]=new S6(1,1,{generateMipmaps:!0,type:b0?K9:l6,minFilter:i7,samples:Math.max(4,x8.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:D8.workingColorSpace})}let R0=I.state.transmissionRenderTarget[l.id],f0=l.viewport||n;R0.setSize(f0.z*j.transmissionResolutionScale,f0.w*j.transmissionResolutionScale);let L0=j.getRenderTarget(),C0=j.getActiveCubeFace(),d0=j.getActiveMipmapLevel();if(j.setRenderTarget(R0),j.getClearColor(t),X0=j.getClearAlpha(),X0<1)j.setClearColor(16777215,0.5);if(j.clear(),Y8)k0.render(s);let a0=j.toneMapping;j.toneMapping=$9;let E8=l.viewport;if(l.viewport!==void 0)l.viewport=void 0;if(I.setupLightsView(l),E0===!0)o.setGlobalState(j.clippingPlanes,l);if(WQ(R,s,l),r0.updateMultisampleRenderTarget(R0),r0.updateRenderTargetMipmap(R0),$8.has("WEBGL_multisampled_render_to_texture")===!1){let b0=!1;for(let G8=0,h8=h.length;G8<h8;G8++){let S8=h[G8],{object:w8,geometry:X6,material:y0,group:G6}=S8;if(y0.side===J6&&w8.layers.test(l.layers)){let O8=y0.side;y0.side=q6,y0.needsUpdate=!0,gX(w8,s,l,X6,y0,G6),y0.side=O8,y0.needsUpdate=!0,b0=!0}}if(b0===!0)r0.updateMultisampleRenderTarget(R0),r0.updateRenderTargetMipmap(R0)}if(j.setRenderTarget(L0,C0,d0),j.setClearColor(t,X0),E8!==void 0)l.viewport=E8;j.toneMapping=a0}function WQ(R,h,s){let l=h.isScene===!0?h.overrideMaterial:null;for(let c=0,R0=R.length;c<R0;c++){let f0=R[c],{object:L0,geometry:C0,group:d0}=f0,a0=f0.material;if(a0.allowOverride===!0&&l!==null)a0=l;if(L0.layers.test(s.layers))gX(L0,h,s,C0,a0,d0)}}function gX(R,h,s,l,c,R0){if(w!==null&&c.isNodeMaterial)w.setObject(R,c);if(R.onBeforeRender(j,h,s,l,c,R0),R.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),c.onBeforeRender(j,h,s,l,R,R0),c.transparent===!0&&c.side===J6&&c.forceSinglePass===!1)c.side=q6,c.needsUpdate=!0,j.renderBufferDirect(s,h,l,c,R,R0),c.side=n7,c.needsUpdate=!0,j.renderBufferDirect(s,h,l,c,R,R0),c.side=J6;else j.renderBufferDirect(s,h,l,c,R,R0);R.onAfterRender(j,h,s,l,c,R0)}function pX(R){let h=0;for(let s of R)if(s.texture!==null)h++;return h}function YJ(R,h,s){if(h.isScene!==!0)h=N8;let l=i0.get(R),c=I.state.lights,R0=I.state.shadowsArray,f0=c.state.version,L0=Y0.getParameters(R,c.state,R0,h,s,I.state.lightProbeGridArray),C0=Y0.getProgramCacheKey(L0),d0=l.programs;l.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?h.environment:null,l.fog=h.fog;let a0=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;if(l.envMap=n8.get(R.envMap||l.environment,a0),l.envMapRotation=l.environment!==null&&R.envMap===null?h.environmentRotation:R.envMapRotation,d0===void 0)R.addEventListener("dispose",B0),d0=new Map,l.programs=d0,l.programVariants=new Map;let E8=d0.get(C0);if(E8!==void 0){if(l.currentProgram===E8&&l.lightsStateVersion===f0)return uX(R,L0),E8}else{if(L0.uniforms=Y0.getUniforms(R),w!==null&&R.isNodeMaterial)w.build(R,s,L0);R.onBeforeCompile(L0,j),E8=Y0.acquireProgram(L0,C0),d0.set(C0,E8),l.uniforms=L0.uniforms}let b0=l.uniforms;if(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)b0.clippingPlanes=o.uniform;if(uX(R,L0),l.needsLights=fY(R),l.lightsStateVersion=f0,l.needsLights)b0.ambientLightColor.value=c.state.ambient,b0.sunLights.value=c.state.sun,b0.sunLightShadows.value=c.state.sunShadow,b0.directionalLights.value=c.state.directional,b0.directionalLightShadows.value=c.state.directionalShadow,b0.spotLights.value=c.state.spot,b0.spotLightShadows.value=c.state.spotShadow,b0.rectAreaLights.value=c.state.rectArea,b0.ltc_1.value=c.state.rectAreaLTC1,b0.ltc_2.value=c.state.rectAreaLTC2,b0.pointLights.value=c.state.point,b0.pointLightShadows.value=c.state.pointShadow,b0.hemisphereLights.value=c.state.hemi,b0.sunShadowMatrix.value=c.state.sunShadowMatrix,b0.sunShadowCascade.value=c.state.sunShadowCascade,b0.directionalShadowMatrix.value=c.state.directionalShadowMatrix,b0.spotLightMatrix.value=c.state.spotLightMatrix,b0.spotLightMap.value=c.state.spotLightMap,b0.pointShadowMatrix.value=c.state.pointShadowMatrix;return l.numLightProbeGrids=pX(I.state.lightProbeGridArray),l.currentProgram=E8,l.uniformsList=null,E8}function SY(R,h,s,l,c){let R0=i0.get(R),f0=R0.currentProgram.id+","+l+","+c,L0=R0.programVariants.get(f0);if(L0===void 0)L0=YJ(R,h,s),R0.programVariants.set(f0,L0);else R0.currentProgram=L0,R0.uniformsList=null,R0.outputColorSpace=l,R0.toneMapping=c;return L0}function mX(R){if(R.uniformsList===null){let h=R.currentProgram.getUniforms();R.uniformsList=rJ.seqWithValue(h.seq,R.uniforms)}return R.uniformsList}function uX(R,h){let s=i0.get(R);s.outputColorSpace=h.outputColorSpace,s.batching=h.batching,s.batchingColor=h.batchingColor,s.instancing=h.instancing,s.instancingColor=h.instancingColor,s.instancingMorph=h.instancingMorph,s.skinning=h.skinning,s.morphTargets=h.morphTargets,s.morphNormals=h.morphNormals,s.morphColors=h.morphColors,s.morphTargetsCount=h.morphTargetsCount,s.numClippingPlanes=h.numClippingPlanes,s.numIntersection=h.numClipIntersection,s.vertexAlphas=h.vertexAlphas,s.vertexTangents=h.vertexTangents,s.toneMapping=h.toneMapping}function jY(R,h,s,l,c){if(h.isScene!==!0)h=N8;r0.resetTextureUnits();let R0=h.fog,f0=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?h.environment:null,L0=g===null?j.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:D8.workingColorSpace,C0=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,d0=n8.get(l.envMap||f0,C0),a0=l.vertexColors===!0&&!!s.attributes.color&&s.attributes.color.itemSize===4,E8=!!s.attributes.tangent&&(!!l.normalMap||l.anisotropy>0),b0=!!s.morphAttributes.position,G8=!!s.morphAttributes.normal,h8=!!s.morphAttributes.color,S8=$9;if(l.toneMapped){if(g===null||g.isXRRenderTarget===!0)S8=j.toneMapping}let w8=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,X6=w8!==void 0?w8.length:0,y0=i0.get(l),G6=I.state.lights;if(E0===!0){if(I0===!0||R!==m){let j8=R===m&&l.id===i;o.setState(l,R,j8)}}let O8=!1,s9=!1;if(l.version===y0.__version){if(y0.needsLights&&y0.lightsStateVersion!==G6.state.version)O8=!0;else if(c.isBatchedMesh&&y0.batching===!1)O8=!0;else if(!c.isBatchedMesh&&y0.batching===!0)O8=!0;else if(c.isBatchedMesh&&y0.batchingColor===!0&&c._colorsTexture===null)O8=!0;else if(c.isBatchedMesh&&y0.batchingColor===!1&&c._colorsTexture!==null)O8=!0;else if(c.isInstancedMesh&&y0.instancing===!1)O8=!0;else if(!c.isInstancedMesh&&y0.instancing===!0)O8=!0;else if(c.isSkinnedMesh&&y0.skinning===!1)O8=!0;else if(!c.isSkinnedMesh&&y0.skinning===!0)O8=!0;else if(c.isInstancedMesh&&y0.instancingColor===!0&&c.instanceColor===null)O8=!0;else if(c.isInstancedMesh&&y0.instancingColor===!1&&c.instanceColor!==null)O8=!0;else if(c.isInstancedMesh&&y0.instancingMorph===!0&&c.morphTexture===null)O8=!0;else if(c.isInstancedMesh&&y0.instancingMorph===!1&&c.morphTexture!==null)O8=!0;else if(y0.envMap!==d0)O8=!0;else if(l.fog===!0&&y0.fog!==R0)O8=!0;else if(y0.numClippingPlanes!==void 0&&(y0.numClippingPlanes!==o.numPlanes||y0.numIntersection!==o.numIntersection))O8=!0;else if(y0.vertexAlphas!==a0)O8=!0;else if(y0.vertexTangents!==E8)O8=!0;else if(y0.morphTargets!==b0)O8=!0;else if(y0.morphNormals!==G8)O8=!0;else if(y0.morphColors!==h8)O8=!0;else if(y0.morphTargetsCount!==X6)O8=!0;else if(y0.numLightProbeGrids!==pX(I.state.lightProbeGridArray))O8=!0;else if(y0.outputColorSpace!==L0||y0.toneMapping!==S8)s9=!0}else O8=!0,y0.__version=l.version;let W6=y0.currentProgram;if(O8===!0||s9===!0){if(W6=s9===!0?SY(l,h,c,L0,S8):YJ(l,h,c),w&&l.isNodeMaterial)w.onUpdateProgram(l,W6,y0)}let UQ=!1,T9=!1,i9=!1,R8=W6.getUniforms(),r8=y0.uniforms;if(V0.useProgram(W6.program))UQ=!0,T9=!0,i9=!0;if(l.id!==i)i=l.id,T9=!0;if(UQ||m!==R){if(V0.buffers.depth.getReversed()&&R.reversedDepth!==!0)R._reversedDepth=!0,R.updateProjectionMatrix();R8.setValue(x,"projectionMatrix",R.projectionMatrix),R8.setValue(x,"viewMatrix",R.matrixWorldInverse);let s8=R8.map.cameraPosition;if(s8!==void 0)s8.setValue(x,m0.setFromMatrixPosition(R.matrixWorld));if(x8.logarithmicDepthBuffer)R8.setValue(x,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2));if(l.isMeshPhongMaterial||l.isMeshToonMaterial||l.isMeshLambertMaterial||l.isMeshBasicMaterial||l.isMeshStandardMaterial||l.isShaderMaterial)R8.setValue(x,"isOrthographic",R.isOrthographicCamera===!0);if(m!==R)m=R,T9=!0,i9=!0}if(y0.needsLights){if(G6.state.sunShadowMap.length>0)R8.setValue(x,"sunShadowMap",G6.state.sunShadowMap,r0);if(G6.state.directionalShadowMap.length>0)R8.setValue(x,"directionalShadowMap",G6.state.directionalShadowMap,r0);if(G6.state.spotShadowMap.length>0)R8.setValue(x,"spotShadowMap",G6.state.spotShadowMap,r0);if(G6.state.pointShadowMap.length>0)R8.setValue(x,"pointShadowMap",G6.state.pointShadowMap,r0)}if(c.isSkinnedMesh){R8.setOptional(x,c,"bindMatrix"),R8.setOptional(x,c,"bindMatrixInverse");let j8=c.skeleton;if(j8){if(j8.boneTexture===null)j8.computeBoneTexture();R8.setValue(x,"boneTexture",j8.boneTexture,r0)}}if(c.isBatchedMesh){if(R8.setOptional(x,c,"batchingTexture"),R8.setValue(x,"batchingTexture",c._matricesTexture,r0),R8.setOptional(x,c,"batchingIdTexture"),R8.setValue(x,"batchingIdTexture",c._indirectTexture,r0),R8.setOptional(x,c,"batchingColorTexture"),c._colorsTexture!==null)R8.setValue(x,"batchingColorTexture",c._colorsTexture,r0)}let g6=s.morphAttributes;if(g6.position!==void 0||g6.normal!==void 0||g6.color!==void 0)u0.update(c,s,W6);if(T9||y0.receiveShadow!==c.receiveShadow)y0.receiveShadow=c.receiveShadow,R8.setValue(x,"receiveShadow",c.receiveShadow);if((l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial)&&l.envMap===null&&h.environment!==null)r8.envMapIntensity.value=h.environmentIntensity;if(r8.dfgLUT!==void 0)r8.dfgLUT.value=nF();if(T9){if(R8.setValue(x,"toneMappingExposure",j.toneMappingExposure),y0.needsLights)vY(r8,i9);if(R0&&l.fog===!0)J0.refreshFogUniforms(r8,R0);if(J0.refreshMaterialUniforms(r8,l,g0,p0,I.state.transmissionRenderTarget[R.id]),y0.needsLights&&y0.numLightProbeGrids>0){let j8=B,s8=0;for(let r6 of I.state.lightProbeGridArray){if(r6.texture===null)continue;j8.textures[s8]=r6.texture,j8.min[s8]=r6.boundingBox.min,j8.max[s8]=r6.boundingBox.max,j8.resolution[s8]=r6.resolution,j8.intensity[s8]=r6.intensity,s8++}for(let r6 in j8)j8[r6].length=s8;r8.probesSH.value=j8.textures,r8.probesMin.value=j8.min,r8.probesMax.value=j8.max,r8.probesResolution.value=j8.resolution,r8.probesIntensity.value=j8.intensity}rJ.upload(x,mX(y0),r8,r0)}if(l.isShaderMaterial&&l.uniformsNeedUpdate===!0)rJ.upload(x,mX(y0),r8,r0),l.uniformsNeedUpdate=!1;if(l.isSpriteMaterial)R8.setValue(x,"center",c.center);if(R8.setValue(x,"modelViewMatrix",c.modelViewMatrix),R8.setValue(x,"normalMatrix",c.normalMatrix),R8.setValue(x,"modelMatrix",c.matrixWorld),l.uniformsGroups!==void 0){let j8=l.uniformsGroups;for(let s8=0,r6=j8.length;s8<r6;s8++){let lX=j8[s8];M0.update(lX,W6),M0.bind(lX,W6)}}return W6}function vY(R,h){R.ambientLightColor.needsUpdate=h,R.sunLights.needsUpdate=h,R.sunLightShadows.needsUpdate=h,R.directionalLights.needsUpdate=h,R.directionalLightShadows.needsUpdate=h,R.pointLights.needsUpdate=h,R.pointLightShadows.needsUpdate=h,R.spotLights.needsUpdate=h,R.spotLightShadows.needsUpdate=h,R.rectAreaLights.needsUpdate=h,R.hemisphereLights.needsUpdate=h}function fY(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return p},this.getActiveMipmapLevel=function(){return u},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(R,h,s){let l=i0.get(R);if(l.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,l.__autoAllocateDepthBuffer===!1)l.__useRenderToTexture=!1;i0.get(R.texture).__webglTexture=h,i0.get(R.depthTexture).__webglTexture=l.__autoAllocateDepthBuffer?void 0:s,l.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,h){let s=i0.get(R);s.__webglFramebuffer=h,s.__useDefaultFramebuffer=h===void 0},this.setRenderTarget=function(R,h=0,s=0){g=R,p=h,u=s;let l=null,c=!1,R0=!1;if(R){let L0=i0.get(R);if(L0.__useDefaultFramebuffer!==void 0){V0.bindFramebuffer(x.FRAMEBUFFER,L0.__webglFramebuffer),n.copy(R.viewport),q0.copy(R.scissor),U0=R.scissorTest,V0.viewport(n),V0.scissor(q0),V0.setScissorTest(U0),i=-1;return}else if(L0.__webglFramebuffer===void 0)r0.setupRenderTarget(R);else if(L0.__hasExternalTextures)r0.rebindTextures(R,i0.get(R.texture).__webglTexture,i0.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let a0=R.depthTexture;if(L0.__boundDepthTexture!==a0){if(a0!==null&&i0.has(a0)&&(R.width!==a0.image.width||R.height!==a0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");r0.setupDepthRenderbuffer(R)}}let C0=R.texture;if(C0.isData3DTexture||C0.isDataArrayTexture||C0.isCompressedArrayTexture)R0=!0;let d0=i0.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget){if(Array.isArray(d0[h]))l=d0[h][s];else l=d0[h];c=!0}else if(R.samples>0&&r0.useMultisampledRTT(R)===!1)l=i0.get(R).__webglMultisampledFramebuffer;else if(Array.isArray(d0))l=d0[s];else l=d0;n.copy(R.viewport),q0.copy(R.scissor),U0=R.scissorTest}else n.copy(X8).multiplyScalar(g0).round(),q0.copy(n0).multiplyScalar(g0).round(),U0=k8;if(s!==0)l=b;if(V0.bindFramebuffer(x.FRAMEBUFFER,l))V0.drawBuffers(R,l);if(V0.viewport(n),V0.scissor(q0),V0.setScissorTest(U0),c){let L0=i0.get(R.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+h,L0.__webglTexture,s)}else if(R0){let L0=h;for(let C0=0;C0<R.textures.length;C0++){let d0=i0.get(R.textures[C0]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+C0,d0.__webglTexture,s,L0)}}else if(R!==null&&s!==0){let L0=i0.get(R.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,L0.__webglTexture,s)}i=-1};function dX(R){let h=i0.get(R);if(h.__readFormat!==R.format||h.__readType!==R.type)h.__readFormat=R.format,h.__readType=R.type,h.__formatReadable=x8.textureFormatReadable(R.format),h.__typeReadable=x8.textureTypeReadable(R.type);return h}if(this.readRenderTargetPixels=function(R,h,s,l,c,R0,f0,L0=0){if(!(R&&R.isWebGLRenderTarget)){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let C0=i0.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&f0!==void 0)C0=C0[f0];if(Array.isArray(C0))C0=C0[0];if(C0){let d0=V0.getBoundFramebuffer(x.READ_FRAMEBUFFER);V0.bindFramebuffer(x.READ_FRAMEBUFFER,C0);try{let a0=R.textures[L0],E8=a0.format,b0=a0.type;if(R.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+L0);let G8=dX(a0);if(G8.__formatReadable===!1){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(G8.__typeReadable===!1){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(h>=0&&h<=R.width-l&&(s>=0&&s<=R.height-c))x.readPixels(h,s,l,c,K0.convert(E8),K0.convert(b0),R0)}finally{V0.bindFramebuffer(x.READ_FRAMEBUFFER,d0)}}},this.readRenderTargetPixelsAsync=async function(R,h,s,l,c,R0,f0,L0=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let C0=i0.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&f0!==void 0)C0=C0[f0];if(Array.isArray(C0))C0=C0[0];if(C0)if(h>=0&&h<=R.width-l&&(s>=0&&s<=R.height-c)){let d0=V0.getBoundFramebuffer(x.READ_FRAMEBUFFER);V0.bindFramebuffer(x.READ_FRAMEBUFFER,C0);let a0=R.textures[L0],E8=a0.format,b0=a0.type;if(R.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+L0);let G8=dX(a0);if(G8.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(G8.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let h8=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,h8),x.bufferData(x.PIXEL_PACK_BUFFER,R0.byteLength,x.STREAM_READ),x.readPixels(h,s,l,c,K0.convert(E8),K0.convert(b0),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),V0.bindFramebuffer(x.READ_FRAMEBUFFER,d0);let S8=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await w5(x,S8,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,h8),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,R0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(h8),x.deleteSync(S8),R0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,h=null,s=0){let l=Math.pow(2,-s),c=Math.floor(R.image.width*l),R0=Math.floor(R.image.height*l),f0=h!==null?h.x:0,L0=h!==null?h.y:0;r0.setTexture2D(R,0),V0.activeTexture(x.TEXTURE0),x.copyTexSubImage2D(x.TEXTURE_2D,s,0,0,f0,L0,c,R0),V0.unbindTexture()},this.copyTextureToTexture=function(R,h,s=null,l=null,c=0,R0=0){let f0,L0,C0,d0,a0,E8,b0,G8,h8,S8=R.isCompressedTexture?R.mipmaps[R0]:R.image;if(s!==null)f0=s.max.x-s.min.x,L0=s.max.y-s.min.y,C0=s.isBox3?s.max.z-s.min.z:1,d0=s.min.x,a0=s.min.y,E8=s.isBox3?s.min.z:0;else{let R8=Math.pow(2,-c);if(f0=Math.floor(R.width*R8),L0=Math.floor(R.height*R8),R.isDataArrayTexture)C0=S8.depth;else if(R.isData3DTexture)C0=Math.floor(S8.depth*R8);else C0=1;d0=0,a0=0,E8=0}if(l!==null)b0=l.x,G8=l.y,h8=l.z;else b0=0,G8=0,h8=0;let w8=K0.convert(h.format),X6=K0.convert(h.type),y0;if(h.isData3DTexture)r0.setTexture3D(h,0),y0=x.TEXTURE_3D;else if(h.isDataArrayTexture||h.isCompressedArrayTexture)r0.setTexture2DArray(h,0),y0=x.TEXTURE_2D_ARRAY;else r0.setTexture2D(h,0),y0=x.TEXTURE_2D;V0.activeTexture(x.TEXTURE0),V0.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,h.flipY),V0.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),V0.pixelStorei(x.UNPACK_ALIGNMENT,h.unpackAlignment);let G6=V0.getParameter(x.UNPACK_ROW_LENGTH),O8=V0.getParameter(x.UNPACK_IMAGE_HEIGHT),s9=V0.getParameter(x.UNPACK_SKIP_PIXELS),W6=V0.getParameter(x.UNPACK_SKIP_ROWS),UQ=V0.getParameter(x.UNPACK_SKIP_IMAGES);V0.pixelStorei(x.UNPACK_ROW_LENGTH,S8.width),V0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,S8.height),V0.pixelStorei(x.UNPACK_SKIP_PIXELS,d0),V0.pixelStorei(x.UNPACK_SKIP_ROWS,a0),V0.pixelStorei(x.UNPACK_SKIP_IMAGES,E8);let T9=R.isDataArrayTexture||R.isData3DTexture,i9=h.isDataArrayTexture||h.isData3DTexture;if(R.isDepthTexture){let R8=i0.get(R),r8=i0.get(h),g6=i0.get(R8.__renderTarget),j8=i0.get(r8.__renderTarget);V0.bindFramebuffer(x.READ_FRAMEBUFFER,g6.__webglFramebuffer),V0.bindFramebuffer(x.DRAW_FRAMEBUFFER,j8.__webglFramebuffer);for(let s8=0;s8<C0;s8++){if(T9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,i0.get(R).__webglTexture,c,E8+s8),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,i0.get(h).__webglTexture,R0,h8+s8);x.blitFramebuffer(d0,a0,d0+f0,a0+L0,b0,G8,b0+f0,G8+L0,x.DEPTH_BUFFER_BIT,x.NEAREST)}V0.bindFramebuffer(x.READ_FRAMEBUFFER,null),V0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(c!==0||R.isRenderTargetTexture||i0.has(R)){let R8=i0.get(R),r8=i0.get(h);V0.bindFramebuffer(x.READ_FRAMEBUFFER,f),V0.bindFramebuffer(x.DRAW_FRAMEBUFFER,y);for(let g6=0;g6<C0;g6++){if(T9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,R8.__webglTexture,c,E8+g6);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,R8.__webglTexture,c);if(i9)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,r8.__webglTexture,R0,h8+g6);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,r8.__webglTexture,R0);if(c!==0)x.blitFramebuffer(d0,a0,d0+f0,a0+L0,b0,G8,b0+f0,G8+L0,x.COLOR_BUFFER_BIT,x.NEAREST);else if(i9)x.copyTexSubImage3D(y0,R0,b0,G8,h8+g6,d0,a0,f0,L0);else x.copyTexSubImage2D(y0,R0,b0,G8,d0,a0,f0,L0)}V0.bindFramebuffer(x.READ_FRAMEBUFFER,null),V0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(i9)if(R.isDataTexture||R.isData3DTexture)x.texSubImage3D(y0,R0,b0,G8,h8,f0,L0,C0,w8,X6,S8.data);else if(h.isCompressedArrayTexture)x.compressedTexSubImage3D(y0,R0,b0,G8,h8,S8.width,S8.height,C0,w8,S8.data);else x.texSubImage3D(y0,R0,b0,G8,h8,f0,L0,C0,w8,X6,S8);else if(R.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,R0,b0,G8,f0,L0,w8,X6,S8.data);else if(R.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,R0,b0,G8,S8.width,S8.height,w8,S8.data);else x.texSubImage2D(x.TEXTURE_2D,R0,b0,G8,f0,L0,w8,X6,S8);if(V0.pixelStorei(x.UNPACK_ROW_LENGTH,G6),V0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,O8),V0.pixelStorei(x.UNPACK_SKIP_PIXELS,s9),V0.pixelStorei(x.UNPACK_SKIP_ROWS,W6),V0.pixelStorei(x.UNPACK_SKIP_IMAGES,UQ),R0===0&&h.generateMipmaps===!0&&h.mipmapsAutoUpdate===!0)x.generateMipmap(y0);V0.unbindTexture()},this.initRenderTarget=function(R){if(i0.get(R).__webglFramebuffer===void 0)r0.setupRenderTarget(R)},this.initTexture=function(R){if(R.isCubeTexture)r0.setTextureCube(R,0);else if(R.isData3DTexture)r0.setTexture3D(R,0);else if(R.isDataArrayTexture||R.isCompressedArrayTexture)r0.setTexture2DArray(R,0);else r0.setTexture2D(R,0);V0.unbindTexture()},this.resetState=function(){p=0,u=0,g=null,V0.reset(),G0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _K}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=D8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=D8._getUnpackColorSpace()}}var k6={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},Q8=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +200€",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+100€ Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],SU=[0,50,100,200],GX=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra ℳ 200.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras ℳ 200.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras ℳ 150.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas ℳ 75.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas ℳ 25 por cada casa y ℳ 100 por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das ℳ 25 a cada jugador.",action:"payEach",amount:25}],HX=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras ℳ 200.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras ℳ 100.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas ℳ 50.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras ℳ 30 de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras ℳ 50.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas ℳ 100.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras ℳ 100.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas ℳ 50.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: ℳ 40 por casa y ℳ 115 por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra ℳ 200.",action:"moveTo",target:0}],C9=[{id:"green",label:"Verde",color:"#2ca657",hex:2926167},{id:"blue",label:"Azul",color:"#4c8ed1",hex:5017297},{id:"purple",label:"Morado",color:"#7564b3",hex:7693491},{id:"pink",label:"Rosa",color:"#cc6690",hex:13395600},{id:"orange",label:"Naranja",color:"#df8330",hex:14648112},{id:"teal",label:"Turquesa",color:"#2ba0a3",hex:2859171}],l9=[{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna 3D",color:"#2ca657",hex:2926167},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco 3D",color:"#4c8ed1",hex:5017297},{id:"car",emoji:"\uD83C\uDFCE️",label:"Deportivo 3D",color:"#7564b3",hex:7693491},{id:"crown",emoji:"\uD83D\uDC51",label:"Corona Oro 3D",color:"#cc6690",hex:13395600},{id:"guitar",emoji:"\uD83C\uDFB8",label:"Guitarra 3D",color:"#df8330",hex:14648112},{id:"bag",emoji:"\uD83C\uDF92",label:"Mochila IES 3D",color:"#2ba0a3",hex:2859171}];var jU={type:"change"},EX={type:"start"},fU={type:"end"},I$=new q7,vU=new I6,sF=Math.cos(70*c6.DEG2RAD),a8=new C,V6=2*Math.PI,P8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},FX=0.000001;class DX extends O${constructor(J,Q=null){super(J,Q);if(this.state=P8.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:y9.ROTATE,MIDDLE:y9.DOLLY,RIGHT:y9.PAN},this.touches={ONE:b9.ROTATE,TWO:b9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new T6,this._lastTargetPosition=new C,this._quat=new T6().setFromUnitVectors(J.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new iJ,this._sphericalDelta=new iJ,this._scale=1,this._panOffset=new C,this._rotateStart=new a,this._rotateEnd=new a,this._rotateDelta=new a,this._panStart=new a,this._panEnd=new a,this._panDelta=new a,this._dollyStart=new a,this._dollyEnd=new a,this._dollyDelta=new a,this._dollyDirection=new C,this._mouse=new a,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=oF.bind(this),this._onPointerDown=iF.bind(this),this._onPointerUp=aF.bind(this),this._onContextMenu=ZE.bind(this),this._onMouseWheel=eF.bind(this),this._onKeyDown=JE.bind(this),this._onTouchStart=QE.bind(this),this._onTouchMove=$E.bind(this),this._onMouseDown=rF.bind(this),this._onMouseMove=tF.bind(this),this._interceptControlDown=KE.bind(this),this._interceptControlUp=XE.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=P8.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(jU),this.update(),this.state=P8.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if(a8.copy(Q).sub(this.target),a8.applyQuaternion(this._quat),this._spherical.setFromVector3(a8),this.autoRotate&&this.state===P8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=V6;else if($>Math.PI)$-=V6;if(Z<-Math.PI)Z+=V6;else if(Z>Math.PI)Z-=V6;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=X!=this._spherical.radius}if(a8.setFromSpherical(this._spherical),a8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(a8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let W=a8.length();X=this._clampDistance(W*this._scale);let U=W-X;this.object.position.addScaledVector(this._dollyDirection,U),this.object.updateMatrixWorld(),K=!!U}else if(this.object.isOrthographicCamera){let W=new C(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let U=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=U!==this.object.zoom;let Y=new C(this._mouse.x,this._mouse.y,0);Y.unproject(this.object),this.object.position.sub(Y).add(W),this.object.updateMatrixWorld(),X=a8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(I$.origin.copy(this.object.position),I$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(I$.direction))<sF)this.object.lookAt(this.target);else vU.setFromNormalAndCoplanarPoint(this.object.up,this.target),I$.intersectPlane(vU,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>FX||8*(1-this._lastQuaternion.dot(this.object.quaternion))>FX||this._lastTargetPosition.distanceToSquared(this.target)>FX)return this.dispatchEvent(jU),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return V6/60*this.autoRotateSpeed*J;else return V6/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){a8.setFromMatrixColumn(Q,0),a8.multiplyScalar(-J),this._panOffset.add(a8)}_panUp(J,Q){if(this.screenSpacePanning===!0)a8.setFromMatrixColumn(Q,1);else a8.setFromMatrixColumn(Q,0),a8.crossVectors(this.object.up,a8);a8.multiplyScalar(J),this._panOffset.add(a8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;a8.copy(Z).sub(this.target);let K=a8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,X=$.width,W=$.height;this._mouse.x=Z/X*2-1,this._mouse.y=-(K/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientY),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(V6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(V6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(V6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-V6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(V6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-V6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(V6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(V6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=(J.pageX+Q.x)*0.5,W=(J.pageY+Q.y)*0.5;this._updateZoomParameters(X,W)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new a,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function iF(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function oF(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function aF(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fU),this.state=P8.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function rF(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case y9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=P8.DOLLY;break;case y9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=P8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=P8.ROTATE}break;case y9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=P8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=P8.PAN}break;default:this.state=P8.NONE}if(this.state!==P8.NONE)this.dispatchEvent(EX)}function tF(J){switch(this.state){case P8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case P8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case P8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function eF(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==P8.NONE)return;J.preventDefault(),this.dispatchEvent(EX),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(fU)}function JE(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function QE(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case b9.ROTATE:if(this.enableRotate===!1){this.state=P8.NONE;break}this._handleTouchStartRotate(J),this.state=P8.TOUCH_ROTATE;break;case b9.PAN:if(this.enablePan===!1){this.state=P8.NONE;break}this._handleTouchStartPan(J),this.state=P8.TOUCH_PAN;break;default:this.state=P8.NONE}break;case 2:switch(this.touches.TWO){case b9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=P8.TOUCH_DOLLY_PAN;break;case b9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=P8.TOUCH_DOLLY_ROTATE;break;default:this.state=P8.NONE}break;default:this.state=P8.NONE}if(this.state!==P8.NONE)this.dispatchEvent(EX)}function $E(J){switch(this._trackPointer(J),this.state){case P8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case P8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case P8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case P8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=P8.NONE}}function ZE(J){if(this.enabled===!1)return;J.preventDefault()}function KE(J){if(J.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function XE(J){if(J.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class kX extends o7{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new B8;J.deleteAttribute("uv");let Q=new N0({side:q6}),$=new N0,Z=new d9(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new Q0(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let X=new Z$(J,$,6),W=new e8;W.position.set(-10.906,2.009,1.846),W.rotation.set(0,-0.195,0),W.scale.set(2.328,7.905,4.651),W.updateMatrix(),X.setMatrixAt(0,W.matrix),W.position.set(-5.607,-0.754,-0.758),W.rotation.set(0,0.994,0),W.scale.set(1.97,1.534,3.955),W.updateMatrix(),X.setMatrixAt(1,W.matrix),W.position.set(6.167,0.857,7.803),W.rotation.set(0,0.561,0),W.scale.set(3.927,6.285,3.687),W.updateMatrix(),X.setMatrixAt(2,W.matrix),W.position.set(-2.017,0.018,6.124),W.rotation.set(0,0.333,0),W.scale.set(2.002,4.566,2.064),W.updateMatrix(),X.setMatrixAt(3,W.matrix),W.position.set(2.291,-0.756,-2.621),W.rotation.set(0,-0.286,0),W.scale.set(1.546,1.552,1.496),W.updateMatrix(),X.setMatrixAt(4,W.matrix),W.position.set(-2.193,-0.369,-5.547),W.rotation.set(0,0.516,0),W.scale.set(3.875,3.487,2.986),W.updateMatrix(),X.setMatrixAt(5,W.matrix),this.add(X);let U=new Q0(J,$J(50));U.position.set(-16.116,14.37,8.208),U.scale.set(0.1,2.428,2.739),this.add(U);let Y=new Q0(J,$J(50));Y.position.set(-16.109,18.021,-8.207),Y.scale.set(0.1,2.425,2.751),this.add(Y);let q=new Q0(J,$J(17));q.position.set(14.904,12.198,-1.832),q.scale.set(0.15,4.265,6.331),this.add(q);let N=new Q0(J,$J(43));N.position.set(-0.462,8.89,14.52),N.scale.set(4.38,5.441,0.088),this.add(N);let H=new Q0(J,$J(20));H.position.set(3.235,11.486,-12.541),H.scale.set(2.5,2,0.1),this.add(H);let G=new Q0(J,$J(100));G.position.set(0,20,0),G.scale.set(1,0.1,1),this.add(G)}dispose(){super.dispose();let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function $J(J){return new F$({color:0,emissive:16777215,emissiveIntensity:J})}var eJ=new C;function y6(J,Q,$,Z,K,X){let W=2*Math.PI*K/4,U=Math.max(X-2*K,0),Y=Math.PI/4;eJ.copy(Q),eJ[Z]=0,eJ.normalize();let q=0.5*W/(W+U),N=1-eJ.angleTo(J)/Y;if(Math.sign(eJ[$])===1)return N*q;else return U/(W+U)+q+q*(1-N)}class Z6 extends B8{constructor(J=1,Q=1,$=1,Z=2,K=0.1){let X=Z*2+1;K=Math.min(J/2,Q/2,$/2,K);super(1,1,1,X,X,X);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Q,depth:$,segments:Z,radius:K},X===1)return;let W=this.toNonIndexed();this.index=null,this.attributes.position=W.attributes.position,this.attributes.normal=W.attributes.normal,this.attributes.uv=W.attributes.uv;let U=new C,Y=new C,q=new C(J,Q,$).divideScalar(2).subScalar(K),N=this.attributes.position.array,H=this.attributes.normal.array,G=this.attributes.uv.array,F=N.length/6,V=new C,L=0.5/X;for(let D=0,E=0;D<N.length;D+=3,E+=2)switch(U.fromArray(N,D),Y.copy(U),Y.x-=Math.sign(Y.x)*L,Y.y-=Math.sign(Y.y)*L,Y.z-=Math.sign(Y.z)*L,Y.normalize(),N[D+0]=q.x*Math.sign(U.x)+Y.x*K,N[D+1]=q.y*Math.sign(U.y)+Y.y*K,N[D+2]=q.z*Math.sign(U.z)+Y.z*K,H[D+0]=Y.x,H[D+1]=Y.y,H[D+2]=Y.z,Math.floor(D/F)){case 0:V.set(1,0,0),G[E+0]=y6(V,Y,"z","y",K,$),G[E+1]=1-y6(V,Y,"y","z",K,Q);break;case 1:V.set(-1,0,0),G[E+0]=1-y6(V,Y,"z","y",K,$),G[E+1]=1-y6(V,Y,"y","z",K,Q);break;case 2:V.set(0,1,0),G[E+0]=1-y6(V,Y,"x","z",K,J),G[E+1]=y6(V,Y,"z","x",K,$);break;case 3:V.set(0,-1,0),G[E+0]=1-y6(V,Y,"x","z",K,J),G[E+1]=1-y6(V,Y,"z","x",K,$);break;case 4:V.set(0,0,1),G[E+0]=1-y6(V,Y,"x","y",K,J),G[E+1]=1-y6(V,Y,"y","x",K,Q);break;case 5:V.set(0,0,-1),G[E+0]=y6(V,Y,"x","y",K,J),G[E+1]=1-y6(V,Y,"y","x",K,Q);break}}static fromJSON(J){return new Z6(J.width,J.height,J.depth,J.segments,J.radius)}}function q9(J,Q){let $=document.createElement("canvas");return $.width=J,$.height=Q,$}function N9(J,Q=8,$=1,Z=1){let K=new m9(J);if(K.colorSpace=g9,K.anisotropy=Q,$!==1||Z!==1)K.wrapS=fJ,K.wrapT=fJ,K.repeat.set($,Z);return K.needsUpdate=!0,K}function w$(J,Q,$,Z,K,X,W=3){let U=Q.split(" "),Y=[],q="";for(let G of U){let F=q?`${q} ${G}`:G;if(J.measureText(F).width>K&&q)Y.push(q),q=G;else q=F}if(q)Y.push(q);let N=Y.slice(0,W),H=(N.length-1)*X;N.forEach((G,F)=>J.fillText(G,$,Z-H/2+F*X))}function yU(){let Q=q9(128,128),$=Q.getContext("2d"),Z=$.createRadialGradient(64,64,10,64,64,61.44);return Z.addColorStop(0,"rgba(10, 14, 12, 0.85)"),Z.addColorStop(0.65,"rgba(10, 14, 12, 0.35)"),Z.addColorStop(1,"rgba(10, 14, 12, 0.0)"),$.fillStyle=Z,$.fillRect(0,0,128,128),N9(Q,2)}function bU(){let Q=q9(2048,2048),$=Q.getContext("2d"),Z=$.createRadialGradient(1024,1024,120,1024,1024,1474.56);Z.addColorStop(0,"#ebe3d0"),Z.addColorStop(0.6,"#ddd3be"),Z.addColorStop(1,"#cfc3aa"),$.fillStyle=Z,$.fillRect(0,0,2048,2048),$.strokeStyle="rgba(100, 86, 65, 0.14)",$.lineWidth=2;for(let U=0;U<=2048;U+=64)$.beginPath(),$.moveTo(U,0),$.lineTo(U,2048),$.stroke(),$.beginPath(),$.moveTo(0,U),$.lineTo(2048,U),$.stroke();$.save(),$.fillStyle="#4e8a38",$.beginPath(),$.roundRect(48,48,690,690,42),$.fill(),$.strokeStyle="#d6c7a7",$.lineWidth=14,$.stroke(),$.strokeStyle="#e5d8bc",$.lineWidth=54,$.lineCap="round",$.beginPath(),$.moveTo(96,690),$.quadraticCurveTo(390,410,690,120),$.stroke(),$.beginPath(),$.moveTo(140,150),$.quadraticCurveTo(380,390,670,660),$.stroke(),$.restore(),$.save(),$.fillStyle="#e8c474",$.beginPath(),$.roundRect(1310,48,690,690,42),$.fill(),$.strokeStyle="#c49844",$.lineWidth=10,$.stroke(),$.fillStyle="#2f7a38",$.beginPath(),$.roundRect(1558,770,442,490,36),$.fill(),$.restore(),$.save(),$.fillStyle="#cad2da",$.beginPath(),$.roundRect(48,1310,690,690,42),$.fill(),$.strokeStyle="#94a3b8",$.lineWidth=10,$.stroke(),$.fillStyle="#2d7052",$.fillRect(104,1683,450,265),$.strokeStyle="#ffffff",$.lineWidth=6,$.strokeRect(118,1697,422,237),$.beginPath(),$.moveTo(329,1697),$.lineTo(329,1934),$.stroke(),$.beginPath(),$.arc(329,1816,44,0,Math.PI*2),$.stroke(),$.fillStyle="#c25921",$.fillRect(118,1773,68,86),$.fillRect(472,1773,68,86),$.strokeRect(118,1773,68,86),$.strokeRect(472,1773,68,86),$.restore(),$.save(),$.fillStyle="#efe5cf",$.beginPath(),$.roundRect(1310,1310,690,690,42),$.fill(),$.strokeStyle="#1d4ed8",$.lineWidth=12,$.stroke(),$.strokeStyle="#d97706",$.lineWidth=5,$.beginPath(),$.roundRect(1330,1330,650,650,32),$.stroke(),$.restore();let K=148;$.fillStyle="#333a45",$.fillRect(1024-K/2,240,K,1568),$.fillRect(240,1024-K/2,1568,K),$.beginPath(),$.arc(1024,1024,452,0,Math.PI*2),$.fillStyle="#333a45",$.fill(),$.strokeStyle="#f3ece0",$.lineWidth=10,$.beginPath(),$.arc(1024,1024,458,0,Math.PI*2),$.stroke(),$.save(),$.strokeStyle="rgba(255,255,255,0.68)",$.lineWidth=6,$.setLineDash([28,24]),$.beginPath(),$.arc(1024,1024,396,0,Math.PI*2),$.stroke(),$.restore(),$.fillStyle="rgba(255,255,255,0.82)";let X=(U,Y,q)=>{for(let N=-3;N<=3;N++)if(q)$.fillRect(U+N*19-5,Y-22,10,44);else $.fillRect(U-22,Y+N*19-5,44,10)};X(1024,532,!0),X(1024,1516,!0),X(532,1024,!1),X(1516,1024,!1),$.save(),$.beginPath(),$.arc(1024,1024,332,0,Math.PI*2);let W=$.createRadialGradient(1024,1024,30,1024,1024,332);return W.addColorStop(0,"#1e5b3f"),W.addColorStop(0.75,"#133d2a"),W.addColorStop(1,"#0b2619"),$.fillStyle=W,$.fill(),$.lineWidth=14,$.strokeStyle="#d97706",$.stroke(),$.strokeStyle="rgba(251, 191, 36, 0.22)",$.lineWidth=4,$.beginPath(),$.arc(1024,1024,278,0,Math.PI*2),$.stroke(),$.fillStyle="rgba(254, 243, 199, 0.28)",$.textAlign="center",$.textBaseline="middle",$.font="900 44px system-ui, sans-serif",$.fillText("DOS HERMANAS",1024,828),$.font="800 24px system-ui, sans-serif",$.fillText("EDICIÓN NAZARENA 3D",1024,1230),$.restore(),$.strokeStyle="#1e3a8a",$.lineWidth=16,$.strokeRect(12,12,2024,2024),$.strokeStyle="#d97706",$.lineWidth=6,$.strokeRect(28,28,1992,1992),N9(Q,8)}function hU(J=3,Q=2){let Z=q9(256,256),K=Z.getContext("2d");K.fillStyle="#9c3e23",K.fillRect(0,0,256,256);let X=8,W=8,U=256/X,Y=256/W;for(let q=0;q<X;q++)for(let N=0;N<W;N++){let H=N*Y+(q%2?Y*0.5:0),G=q*U,F=(q*7+N*13)%21-10,V=K.createLinearGradient(H,G,H+Y,G);V.addColorStop(0,`rgb(${148+F}, ${58+F*0.4}, ${33+F*0.3})`),V.addColorStop(0.5,`rgb(${214+F}, ${98+F*0.4}, ${58+F*0.3})`),V.addColorStop(1,`rgb(${132+F}, ${47+F*0.3}, ${26+F*0.2})`),K.fillStyle=V,K.beginPath(),K.roundRect(H%256,G+1,Y-1,U-2,4),K.fill(),K.fillStyle="rgba(38, 12, 5, 0.36)",K.fillRect(0,G+U-3,256,3)}return N9(Z,4,J,Q)}function T$(J="#f7f1e3",Q=2,$=2){let K=q9(256,256),X=K.getContext("2d");X.fillStyle=J,X.fillRect(0,0,256,256);for(let W=0;W<1600;W++){let U=Math.random()*0.05;X.fillStyle=Math.random()>0.5?`rgba(255,255,255,${U})`:`rgba(92,70,45,${U})`,X.fillRect(Math.random()*256,Math.random()*256,3,3)}return N9(K,4,Q,$)}function xU(J=3,Q=2){let Z=q9(256,256),K=Z.getContext("2d");K.fillStyle="#ddd0bc",K.fillRect(0,0,256,256);let X=10,W=5,U=256/X,Y=256/W;for(let q=0;q<X;q++)for(let N=-1;N<=W;N++){let H=N*Y+(q%2?Y*0.5:0),G=q*U,F=(q*17+N*29)%24-12;K.fillStyle=`rgb(${178+F}, ${88+F*0.5}, ${58+F*0.4})`,K.fillRect(H+2,G+2,Y-4,U-4)}return N9(Z,4,J,Q)}function gU(){let Q=q9(256,256),$=Q.getContext("2d");$.fillStyle="#dce4ee",$.fillRect(0,0,256,256);for(let Z=0;Z<6;Z++)for(let K=0;K<4;K++){let X=10+K*60,W=10+Z*41,U=$.createLinearGradient(X,W,X,W+30);U.addColorStop(0,"#0f2942"),U.addColorStop(0.5,"#38bdf8"),U.addColorStop(1,"#0c4a6e"),$.fillStyle=U,$.fillRect(X,W,48,30),$.strokeStyle="#334155",$.lineWidth=3,$.strokeRect(X,W,48,30)}return N9(Q,4)}function pU(){let J=q9(512,512),Q=J.getContext("2d");Q.fillStyle="#4a2b17",Q.fillRect(0,0,512,512);for(let $=0;$<512;$+=2){let Z=Math.sin($*0.06)*16+Math.sin($*0.2)*5+(Math.random()-0.5)*7;Q.fillStyle=`rgb(${86+Z}, ${50+Z*0.55}, ${27+Z*0.3})`,Q.fillRect(0,$,512,2)}return N9(J,4,3,3)}function JQ(J,Q,$,Z="#ffffff",K=""){let X=q9(512,160),W=X.getContext("2d"),U=W.createLinearGradient(0,0,512,160);if(U.addColorStop(0,Q),U.addColorStop(1,"#090d16"),W.fillStyle=U,W.fillRect(0,0,512,160),W.strokeStyle=Z,W.lineWidth=10,W.strokeRect(8,8,496,144),W.fillStyle=$,W.textAlign="center",W.textBaseline="middle",W.font=K?"900 46px system-ui, sans-serif":"900 54px system-ui, sans-serif",W.fillText(J,256,K?66:84,456),K)W.fillStyle=Z,W.font="800 24px system-ui, sans-serif",W.fillText(K,256,118,440);return N9(X,4)}function mU(J){let $=J.id%10===0?384:256,Z=384,K=q9($,384),X=K.getContext("2d");if(J.type==="station"){let W=X.createLinearGradient(0,0,$,384);W.addColorStop(0,"#131029"),W.addColorStop(1,"#2b1c54"),X.fillStyle=W}else if(J.type==="festivity"){let W=X.createLinearGradient(0,0,0,384);W.addColorStop(0,"#fff7ed"),W.addColorStop(1,"#fed7aa"),X.fillStyle=W}else if(J.type==="go"){let W=X.createLinearGradient(0,0,$,384);W.addColorStop(0,"#dcfce7"),W.addColorStop(1,"#bbf7d0"),X.fillStyle=W}else if(J.type==="jail")X.fillStyle="#ebedf0";else if(J.type==="parking"){let W=X.createLinearGradient(0,0,$,384);W.addColorStop(0,"#ecfccb"),W.addColorStop(1,"#fef08a"),X.fillStyle=W}else if(J.type==="gojail"){let W=X.createLinearGradient(0,0,$,384);W.addColorStop(0,"#fee2e2"),W.addColorStop(1,"#fecaca"),X.fillStyle=W}else{let W=X.createLinearGradient(0,0,0,384);W.addColorStop(0,"#faf8f2"),W.addColorStop(1,"#ede8dc"),X.fillStyle=W}if(X.fillRect(0,0,$,384),X.strokeStyle="#1e2c23",X.lineWidth=8,X.strokeRect(4,4,$-8,376),X.strokeStyle="rgba(217, 119, 6, 0.28)",X.lineWidth=2,X.strokeRect(12,12,$-24,360),X.textAlign="center",X.textBaseline="middle",J.type==="property"){let W=k6[J.group];X.fillStyle=W.bg,X.fillRect(8,8,$-16,86),X.strokeStyle="#1e2c23",X.lineWidth=6,X.beginPath(),X.moveTo(8,94),X.lineTo($-8,94),X.stroke(),X.fillStyle="rgba(255,255,255,0.2)",X.fillRect(8,8,$-16,26),X.fillStyle="#122017",X.font="800 30px system-ui, -apple-system, sans-serif",w$(X,J.name.toUpperCase(),$/2,198,$-28,34,3),X.strokeStyle="rgba(27,43,33,0.18)",X.lineWidth=3,X.beginPath(),X.moveTo(42,290),X.lineTo($-42,290),X.stroke(),X.fillStyle="#163020",X.font="900 38px system-ui, -apple-system, sans-serif",X.fillText(`${J.price}€`,$/2,336)}else if(J.type==="station"){let W=J.id===5?"#f59e0b":J.id===15?"#22d3ee":"#c084fc";X.strokeStyle=W,X.lineWidth=8,X.strokeRect(14,14,$-28,356),X.fillStyle=W,X.font="800 20px system-ui, sans-serif",X.fillText(J.sub.toUpperCase(),$/2,54),X.font="68px serif",X.fillText(J.icon,$/2,142),X.fillStyle="#ffffff",X.font="900 34px system-ui, sans-serif",w$(X,J.name,$/2,240,$-32,38,2),X.fillStyle="#fde047",X.font="900 38px system-ui, sans-serif",X.fillText(`${J.price}€`,$/2,332)}else if(J.type==="jail"){X.fillStyle="#ffedd5",X.fillRect($*0.26,8,$*0.74-8,276.48),X.fillStyle="#c2410c";for(let W=$*0.3;W<$-16;W+=26)X.fillRect(W,8,7,276.48);X.strokeStyle="#1e2c23",X.lineWidth=7,X.strokeRect($*0.26,8,$*0.74-8,276.48),X.fillStyle="rgba(255,247,237,0.96)",X.fillRect($*0.31,76.80000000000001,$*0.62,128),X.strokeStyle="#9a3412",X.lineWidth=5,X.strokeRect($*0.31,76.80000000000001,$*0.62,128),X.fillStyle="#7c2d12",X.font="900 28px system-ui, sans-serif",X.fillText("IES GONZALO",$*0.62,111.35999999999999),X.fillText("NAZARENO",$*0.62,145.92000000000002),X.fillStyle="#b91c1c",X.font="800 20px system-ui, sans-serif",X.fillText("CÁRCEL / JEFATURA",$*0.62,180.48),X.fillStyle="#334155",X.font="900 24px system-ui, sans-serif",X.fillText("SOLO DE VISITA",$*0.54,334.08)}else if(J.type==="go")X.fillStyle="#14532d",X.font="900 48px system-ui, sans-serif",X.fillText("SALIDA",$/2,118),X.fillStyle="#166534",X.font="700 24px system-ui, sans-serif",X.fillText("Pza. Constitución",$/2,174),X.fillStyle="#dc2626",X.font="900 44px system-ui, sans-serif",X.fillText("COBRA 200€",$/2,245),X.font="900 54px system-ui, sans-serif",X.fillText("←",$/2,322);else if(J.type==="parking")X.fillStyle="#365314",X.font="74px serif",X.fillText("\uD83C\uDF33",$/2,110),X.font="900 36px system-ui, sans-serif",X.fillText("LA ALQUERÍA",$/2,215),X.fillStyle="#4d7c0f",X.font="800 26px system-ui, sans-serif",X.fillText("PARKING GRATIS",$/2,278);else if(J.type==="gojail")X.font="74px serif",X.fillText("\uD83D\uDEA8",$/2,98),X.fillStyle="#991b1b",X.font="900 32px system-ui, sans-serif",w$(X,"¡AL GONZALO NAZARENO!",$/2,216,$-38,38,3),X.fillStyle="#b91c1c",X.font="800 22px system-ui, sans-serif",X.fillText("SIN COBRAR 200€",$/2,326);else{X.font="76px serif",X.fillText(J.icon||"\uD83D\uDCCD",$/2,108),X.fillStyle=J.type==="festivity"?"#7c2d12":"#14261c",X.font="900 30px system-ui, sans-serif",w$(X,J.name.toUpperCase(),$/2,224,$-26,35,3);let W=J.type==="tax"?`PAGA ${J.amount}€`:J.type==="utility"?`${J.price}€`:J.type==="festivity"?`+${J.bonus}€`:J.type==="chance"?"ROBA CARTA":"COMUNIDAD";X.fillStyle=J.type==="tax"?"#b91c1c":J.type==="festivity"?"#c2410c":"#1e3a29",X.font="900 30px system-ui, sans-serif",X.fillText(W,$/2,330)}return N9(K,8)}function uU(J){let $=q9(256,256),Z=$.getContext("2d"),K=Z.createRadialGradient(89.6,81.92,16,128,128,184.32);K.addColorStop(0,"#ffffff"),K.addColorStop(1,"#eae3d3"),Z.fillStyle=K,Z.fillRect(0,0,256,256);let X={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[W,U]of X[J])Z.beginPath(),Z.arc(W*256+2,U*256+3,24,0,Math.PI*2),Z.fillStyle="rgba(0,0,0,0.2)",Z.fill(),Z.beginPath(),Z.arc(W*256,U*256,23,0,Math.PI*2),Z.fillStyle=J===1?"#b91c1c":"#111827",Z.fill();return N9($,4)}function z6(J,Q=!0,$=!0){return J.castShadow=Q,J.receiveShadow=$,J}function S0(J,Q,$,Z,K,X=0,W=0,U=0){let Y=Math.min(Z,J*0.45,Q*0.45,$*0.45),q=new Z6(J,Q,$,1,Y),N=z6(new Q0(q,K));return N.position.set(X,W,U),N}function d8(J,Q,$,Z,K,X=0,W=0,U=0){let Y=z6(new Q0(new u8(J,Q,$,Z),K));return Y.position.set(X,W,U),Y}function ZJ(J,Q,$,Z,K,X=0.68){let W=new a7;W.moveTo(-J/2,0),W.lineTo(J/2,0),W.lineTo(J/2,Q),W.lineTo(-J/2,Q),W.closePath();let U=J/Z,q=U*0.62/2,N=Q*X,H=Math.max(0.04,N-q);for(let F=0;F<Z;F++){let V=-J/2+U*(F+0.5),L=new d7;L.moveTo(V-q,0.01),L.lineTo(V-q,H),L.absarc(V,H,q,Math.PI,0,!0),L.lineTo(V+q,0.01),L.closePath(),W.holes.push(L)}let G=new r7(W,{depth:$,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.01,bevelSegments:1,curveSegments:8});return G.translate(0,0,-$/2),z6(new Q0(G,K))}function k7(J,Q,$,Z,K=null){let X=new t0,W=new a7;W.moveTo(-J/2,0),W.lineTo(J/2,0),W.lineTo(0,$),W.closePath();let U=new r7(W,{depth:Q,bevelEnabled:!0,bevelThickness:0.014,bevelSize:0.012,bevelSegments:1});U.translate(0,0,-Q/2);let Y=z6(new Q0(U,Z));if(X.add(Y),K){let q=d8(0.025,0.025,Q+0.05,8,K,0,$+0.01,0);q.rotation.x=Math.PI/2,X.add(q)}return X}function dU(J,Q,$=1){let Z=new t0,K=[new a(0,0),new a(0.46,0),new a(0.5,0.07),new a(0.48,0.16),new a(0.52,0.21),new a(0.43,0.21),new a(0.4,0.08),new a(0.14,0.08),new a(0.1,0.3),new a(0.24,0.36),new a(0.26,0.42),new a(0.19,0.42),new a(0.06,0.37),new a(0.05,0.56),new a(0,0.6)].map((Y)=>Y.multiplyScalar($)),X=z6(new Q0(new t7(K,24),J));Z.add(X);let W=new Q0(new u8(0.42*$,0.42*$,0.03*$,24),Q);W.position.y=0.17*$,Z.add(W);let U=new Q0(new u8(0.2*$,0.2*$,0.025*$,18),Q);return U.position.y=0.4*$,Z.add(U),Z}function o6(J=1,Q="orange"){let $=new t0,Z=new N0({color:6110500,roughness:0.92});if(Q==="cypress"){$.add(d8(0.03*J,0.05*J,0.22*J,8,Z,0,0.11*J,0));let U=new N0({color:1595186,roughness:0.85}),Y=[new a(0,0.18),new a(0.14,0.24),new a(0.17,0.44),new a(0.13,0.72),new a(0.06,0.94),new a(0,1.06)].map((q)=>q.multiplyScalar(J));return $.add(z6(new Q0(new t7(Y,12),U))),$}if(Q==="palm"){for(let Y=0;Y<5;Y++){let q=d8(0.042*J,0.055*J,0.2*J,8,Z,Math.sin(Y*0.24)*0.04*J,(0.1+Y*0.18)*J,0);$.add(q)}let U=new N0({color:2980406,roughness:0.72,side:J6});for(let Y=0;Y<7;Y++){let q=Y/7*Math.PI*2,N=new t0;N.position.set(0.02*J,0.96*J,0),N.rotation.y=q;let H=z6(new Q0(new B8(0.1*J,0.02*J,0.32*J),U));H.position.set(0,0.04*J,0.15*J),H.rotation.x=-0.22;let G=z6(new Q0(new B8(0.08*J,0.018*J,0.28*J),U));G.position.set(0,-0.02*J,0.38*J),G.rotation.x=0.55,N.add(H,G),$.add(N)}return $}$.add(d8(0.042*J,0.068*J,0.42*J,8,Z,0,0.21*J,0));let K=new N0({color:1993524,roughness:0.8}),X=new N0({color:2984517,roughness:0.76}),W=[[0,0.54,0,0.24,K],[0.14,0.48,0.08,0.17,X],[-0.13,0.51,-0.07,0.18,X],[0.03,0.65,-0.08,0.15,K],[-0.08,0.47,0.12,0.15,K]];for(let[U,Y,q,N,H]of W){let G=z6(new Q0(new n6(N*J,1),H));G.position.set(U*J,Y*J,q*J),$.add(G)}if(Q==="orange"){let U=new N0({color:16347926,roughness:0.35});[[0.18,0.5,0.14],[-0.18,0.54,0.1],[0.05,0.68,-0.14],[-0.1,0.45,-0.17],[0.14,0.59,-0.12]].forEach(([Y,q,N])=>{$.add(new Q0(new v6(0.036*J,7,7),U).translateX(Y*J).translateY(q*J).translateZ(N*J))})}return $}function _9(J,Q,$){let Z=new Q0(new s6(J,Q),new $6({map:$,transparent:!0,opacity:0.42,depthWrite:!1}));return Z.rotation.x=-Math.PI/2,Z.position.y=0.006,Z}function QQ(J,Q,$,Z,K){let X=new t0;X.add(d8(0.012,0.015,0.56,6,new N0({color:14870768,metalness:0.85,roughness:0.2}),0,0.28,0));let W=new Q0(new B8(0.19,0.11,0.012),new N0({color:J,roughness:0.68}));return W.position.set(0.1,0.49,0),X.add(W),X.position.set(Q,$,Z),K.push((U)=>{W.rotation.y=Math.sin(U*3.8+Q*4+Z)*0.24}),X}function VX(J,Q=1){let $=new t0,Z=new N0({color:1579035,metalness:0.78,roughness:0.28});return $.add(d8(0.032*Q,0.055*Q,0.1*Q,8,Z,0,0.05*Q,0)),$.add(d8(0.018*Q,0.028*Q,0.56*Q,8,Z,0,0.36*Q,0)),$.add(new Q0(new N7(0.068*Q,0),J).translateY(0.68*Q)),$.add(new Q0(new E6(0.082*Q,0.055*Q,6),Z).translateY(0.75*Q)),$}function WE(J,Q){let $=new t0,Z=new N0({color:J,metalness:0.52,roughness:0.24}),K=new N0({color:1976635,metalness:0.8,roughness:0.12}),X=new N0({color:1120295,roughness:0.85});$.add(S0(0.2,0.085,0.38,0.03,Z,0,0.075,0)),$.add(S0(0.17,0.07,0.2,0.025,K,0,0.145,-0.01)),[[-0.1,0.11],[0.1,0.11],[-0.1,-0.11],[0.1,-0.11]].forEach(([Y,q])=>{let N=new Q0(new u8(0.042,0.042,0.032,10),X);N.rotation.z=Math.PI/2,N.position.set(Y,0.042,q),$.add(N)});let W=new N0({color:16776171,emissive:16707722,emissiveIntensity:0.3}),U=new N0({color:15680580,emissive:14427686,emissiveIntensity:0.3});return Q.push({mat:W,day:0.15,night:2.6}),Q.push({mat:U,day:0.15,night:2.2}),$.add(S0(0.04,0.03,0.015,0.005,W,-0.06,0.082,0.195)),$.add(S0(0.04,0.03,0.015,0.005,W,0.06,0.082,0.195)),$.add(S0(0.04,0.028,0.015,0.005,U,-0.06,0.082,-0.195)),$.add(S0(0.04,0.028,0.015,0.005,U,0.06,0.082,-0.195)),$}function lU(J,Q,$,Z,K){let X=new t0,W=new N0({color:14251782,metalness:0.85,roughness:0.22}),U=new N0({color:J,roughness:0.45}),Y=new N0({color:16710888,roughness:0.7});X.add(S0(0.76,0.04,0.52,0.015,W,0,0.02,0));for(let q=0;q<4;q++){let N=S0(0.66,0.024,0.42,0.008,q===3?U:Y,0,0.05+q*0.025,0);N.rotation.y=(q-1.5)*0.03,X.add(N)}return X.position.set(Q,$,Z),X.rotation.y=K,X}function cU(J,Q,$,Z){let K=new t0;K.position.y=Q,J.add(K);let X=yU(),W=new N0({map:T$("#faf4e6",2,2),roughness:0.78}),U=new N0({map:T$("#ebe0c9",2,2),roughness:0.74}),Y=new N0({map:T$("#e6a242",2,2),roughness:0.74}),q=new N0({map:xU(3,2),roughness:0.82}),N=new N0({map:hU(3,2),roughness:0.72}),H=new N0({color:1976635,metalness:0.72,roughness:0.28}),G=new N0({color:14870768,metalness:0.94,roughness:0.1}),F=new N0({map:gU(),metalness:0.65,roughness:0.12}),V=new N0({color:2372679,emissive:16765286,emissiveIntensity:0.15,roughness:0.18,metalness:0.45}),L=new N0({color:3718648,emissive:165063,emissiveIntensity:0.22,roughness:0.06,metalness:0.45}),D=new N0({color:16776171,emissive:16498468,emissiveIntensity:0.4});$.push({mat:V,day:0.12,night:1.65}),$.push({mat:D,day:0.28,night:2.8}),$.push({mat:L,day:0.2,night:0.95});{let A=new t0;A.position.set(-3.18,0,2.52),A.add(_9(2.8,1.5,X)),A.add(S0(2.36,0.88,0.82,0.03,W,0,0.44,0)),A.add(S0(2.42,0.18,0.88,0.02,q,0,0.09,0)),A.add(S0(0.56,0.78,0.58,0.025,W,-0.9,0.39,0.52)),A.add(S0(0.56,0.78,0.58,0.025,W,0.9,0.39,0.52));let w=k7(0.96,2.48,0.34,N,Y);w.rotation.y=Math.PI/2,w.position.set(0,0.87,0),A.add(w),[-0.9,0.9].forEach((p)=>{let u=k7(0.68,0.66,0.24,N,Y);u.position.set(p,0.77,0.52),A.add(u)});let b=ZJ(0.86,0.42,0.16,3,Y,0.72);b.position.set(0,0.02,0.46),A.add(b),A.add(S0(0.92,0.05,0.22,0.015,U,0,0.45,0.44));for(let p=-3;p<=3;p++){let u=p*0.29;A.add(S0(0.18,0.2,0.03,0.006,V,u,0.66,0.415)),A.add(S0(0.22,0.03,0.06,0.006,Y,u,0.55,0.425)),A.add(S0(0.016,0.2,0.045,0.004,H,u-0.04,0.66,0.428)),A.add(S0(0.016,0.2,0.045,0.004,H,u+0.04,0.66,0.428))}[-0.9,0.9].forEach((p)=>{A.add(S0(0.32,0.22,0.03,0.006,V,p,0.52,0.815));for(let u=-0.1;u<=0.1;u+=0.065)A.add(S0(0.016,0.23,0.045,0.004,H,p+u,0.52,0.825))});let f=JQ("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c","CÁRCEL · JEFATURA"),y=new N0({map:f,emissive:16772565,emissiveMap:f,emissiveIntensity:0.35});$.push({mat:y,day:0.28,night:1.7}),A.add(S0(1.88,0.38,0.07,0.015,y,0,1.32,0.08)),A.add(d8(0.02,0.02,0.25,6,H,-0.7,1.05,0.08)),A.add(d8(0.02,0.02,0.25,6,H,0.7,1.05,0.08)),[-0.98,0.68].forEach((p)=>{A.add(d8(0.018,0.022,0.42,6,H,p,0.21,1.32)),A.add(S0(0.025,0.16,0.22,0.006,U,p+(p<0?0.05:-0.05),0.38,1.32));let u=new Q0(new i6(0.045,0.01,6,12),new N0({color:15357964}));u.rotation.x=Math.PI/2,u.position.set(p+(p<0?0.1:-0.1),0.34,1.32),A.add(u)}),A.add(QQ(14427686,-0.32,0,0.72,Z)),A.add(QQ(1483594,-0.14,0,0.72,Z)),A.add(QQ(1920728,0.04,0,0.72,Z)),A.add(o6(0.58,"cypress").translateX(-1.35).translateZ(0.8)),A.add(o6(0.52,"orange").translateX(1.32).translateZ(1.15)),K.add(A)}{let A=new t0;A.position.set(0,0,3.74),A.add(_9(2.45,1.65,X));let w=new N0({color:1249564,metalness:0.52,roughness:0.22}),b=new N0({color:16096779,metalness:0.92,roughness:0.14,emissive:7877903,emissiveIntensity:0.22}),f=new N0({color:16708551,emissive:16096779,emissiveIntensity:0.75});$.push({mat:b,day:0.18,night:1}),$.push({mat:f,day:0.45,night:2.3}),A.add(S0(2.15,0.1,1.48,0.03,w,0,0.05,0.04)),A.add(S0(1.92,0.78,1,0.04,w,0,0.48,-0.14));let y=ZJ(1.2,0.66,0.12,3,b,0.72);y.position.set(0,0.1,0.42),A.add(y),A.add(S0(0.86,0.56,0.05,0.015,f,0,0.38,0.36)),A.add(S0(2.04,0.09,1.24,0.03,b,0,0.89,-0.02)),A.add(S0(0.56,0.025,0.62,0.008,new N0({color:10033947,roughness:0.88}),0,0.11,0.6)),[-0.31,0.31].forEach((q0)=>{[0.52,0.78].forEach((U0)=>{A.add(d8(0.015,0.02,0.18,8,b,q0,0.19,U0))})});let p=new N0({color:16317180,roughness:0.65});A.add(S0(0.46,0.12,0.2,0.03,p,-0.58,0.99,0.06)),A.add(S0(0.46,0.12,0.2,0.03,p,0.58,0.99,0.06)),A.add(S0(0.36,0.16,0.18,0.025,f,0,1.01,-0.32)),A.add(o6(0.38,"palm").translateX(-0.82).translateY(0.93).translateZ(-0.4)),A.add(o6(0.38,"palm").translateX(0.82).translateY(0.93).translateZ(-0.4));let u=JQ("★ PRIVÉ ★","#130e20","#fde047","#f59e0b","ESTACIÓN 1/3"),g=new N0({map:u,emissive:16638023,emissiveMap:u,emissiveIntensity:0.55});$.push({mat:g,day:0.45,night:2.1}),A.add(S0(1.48,0.36,0.07,0.015,g,0,1.24,0.46));let i=new $6({color:16638023,transparent:!0,opacity:0.1,depthWrite:!1,blending:M6}),m=new Q0(new E6(0.34,2.2,14,1,!0),i);m.position.set(-0.65,2,-0.1);let n=new Q0(new E6(0.34,2.2,14,1,!0),i);n.position.set(0.65,2,-0.1),A.add(m,n),Z.push((q0,U0)=>{i.opacity=U0?0.24:0.05,m.rotation.z=Math.sin(q0*1.5)*0.42,n.rotation.z=-Math.sin(q0*1.5+1.1)*0.42}),K.add(A)}{let A=new t0;A.position.set(-3.76,0,0),A.rotation.y=Math.PI/2,A.add(_9(2.4,1.55,X));let w=new N0({color:988970,metalness:0.55,roughness:0.34}),b=new N0({color:2282478,emissive:440020,emissiveIntensity:0.85}),f=new N0({color:16020150,emissive:15485081,emissiveIntensity:0.85}),y=new N0({color:12616956,emissive:9647082,emissiveIntensity:0.85});$.push({mat:b,day:0.65,night:2.5}),$.push({mat:f,day:0.65,night:2.5}),$.push({mat:y,day:0.65,night:2.4}),A.add(S0(2.1,0.82,1.06,0.04,w,0,0.41,-0.08)),A.add(S0(0.95,1.12,0.78,0.04,w,-0.5,0.56,-0.14)),A.add(S0(2.16,0.05,1.12,0.015,f,0,0.82,-0.08)),A.add(S0(2.16,0.045,1.12,0.015,b,0,0.16,-0.08)),A.add(S0(1.05,0.07,0.44,0.02,w,0.32,0.56,0.54)),A.add(S0(1.08,0.03,0.47,0.01,b,0.32,0.6,0.54));let p=[];for(let m=0;m<6;m++){let n=m%3===0?b:m%3===1?f:y,q0=S0(0.07,0.42,0.04,0.01,n,-0.82+m*0.16,0.46,0.47);A.add(q0),p.push(q0)}A.add(d8(0.025,0.025,0.55,6,G,-0.78,1.14,-0.08)),A.add(d8(0.025,0.025,0.55,6,G,0.78,1.14,-0.08)),A.add(S0(1.64,0.05,0.05,0.01,G,0,1.4,-0.08));let u=JQ("LA B3 CLUB","#070b18","#22d3ee","#ec4899","ESTACIÓN 2/3"),g=new N0({map:u,emissive:6809849,emissiveMap:u,emissiveIntensity:0.65});$.push({mat:g,day:0.5,night:2.3}),A.add(S0(1.56,0.4,0.08,0.015,g,0.12,1.24,0.36));let i=[2282478,15485081,11032055].map((m,n)=>{let q0=new $6({color:m,transparent:!0,opacity:0.14,depthWrite:!1,blending:M6}),U0=new Q0(new E6(0.32,2.4,12,1,!0),q0);return U0.position.set(-0.52+n*0.52,2.18,-0.08),A.add(U0),{cone:U0,lm:q0,idx:n}});Z.push((m,n)=>{let q0=0.78+Math.abs(Math.sin(m*6.5))*0.3;p.forEach((U0,t)=>{U0.scale.y=0.38+Math.abs(Math.sin(m*7+t*0.9))*0.9}),i.forEach(({cone:U0,lm:t,idx:X0})=>{t.opacity=(n?0.27:0.06)*q0,U0.rotation.z=Math.sin(m*2.1+X0*1.6)*0.48,U0.rotation.x=Math.cos(m*1.5+X0)*0.24})}),K.add(A)}{let A=new t0;A.position.set(0,0,-3.76),A.add(_9(2.2,2.2,X));let w=new N0({color:1973067,metalness:0.65,roughness:0.2}),b=new N0({color:12251903,emissive:6514417,emissiveIntensity:0.38,metalness:0.82,roughness:0.05,transparent:!0,opacity:0.68}),f=new N0({color:12616956,emissive:11032055,emissiveIntensity:1,roughness:0.12});$.push({mat:b,day:0.3,night:1.45}),$.push({mat:f,day:0.55,night:2.5}),A.add(d8(1.04,1.12,0.14,8,w,0,0.07,0)),A.add(d8(0.92,0.96,0.16,8,G,0,0.21,0)),A.add(d8(0.76,0.76,0.04,16,f,0,0.31,0));for(let m=0;m<8;m++){let n=m/8*Math.PI*2,q0=z6(new Q0(new B8(0.08,0.68,0.16),b));q0.position.set(Math.cos(n)*0.84,0.62,Math.sin(n)*0.84),q0.rotation.y=-n,A.add(q0)}let y=z6(new Q0(new n6(0.72,1),b));y.scale.set(1.06,0.84,1),y.position.set(0,0.84,0),A.add(y);let p=new Q0(new i6(0.42,0.035,8,28,Math.PI),G);p.position.set(0,1.38,0),A.add(p);let u=new Q0(new n6(0.22,1),new N0({color:16777215,metalness:1,roughness:0.04,emissive:14202110,emissiveIntensity:0.45}));u.position.set(0,1.58,0),A.add(u);let g=JQ("CLUB KRISTAL","#1e1b4b","#e0e7ff","#c084fc","ESTACIÓN 3/3"),i=new N0({map:g,emissive:12616956,emissiveMap:g,emissiveIntensity:0.6});$.push({mat:i,day:0.45,night:2.1}),A.add(S0(1.48,0.36,0.07,0.015,i,0,0.56,0.92)),Z.push((m)=>{u.rotation.y=m*2.4,y.rotation.y=m*0.2}),K.add(A)}{let A=new t0;A.position.set(-3.15,0,-3.15);let w=new t0;w.position.set(-0.48,0,-0.52),w.rotation.y=Math.PI*0.25,w.add(_9(1.65,1.15,X)),w.add(S0(1.38,0.68,0.78,0.03,Y,0,0.34,-0.06));let b=ZJ(1.32,0.34,0.1,3,U,0.72);b.position.set(0,0.02,0.36),w.add(b),w.add(S0(1.42,0.06,0.88,0.02,U,0,0.7,-0.02));let f=k7(0.92,1.48,0.3,N,Y);f.rotation.y=Math.PI/2,f.position.set(0,0.72,-0.04),w.add(f),[-0.4,0,0.4].forEach((u)=>w.add(S0(0.16,0.2,0.03,0.005,V,u,0.52,0.34))),A.add(w);let y=dU(U,L,0.95);y.position.set(0.55,0,0.52),A.add(y);let p=new Q0(new E6(0.08,0.4,10),new N0({color:14742270,transparent:!0,opacity:0.78}));p.position.set(0.55,0.7,0.52),A.add(p),Z.push((u)=>{p.scale.y=0.82+Math.sin(u*7.5)*0.22}),A.add(o6(0.85,"orange").translateX(-1.12).translateZ(0.82)),A.add(o6(0.88,"cypress").translateX(0.95).translateZ(-0.98)),A.add(o6(0.75,"cypress").translateX(0.68).translateZ(-1.12)),A.add(o6(0.78,"palm").translateX(-0.28).translateZ(0.95)),A.add(o6(0.72,"orange").translateX(1.05).translateZ(-0.12)),A.add(VX(D,0.92).translateX(1.12).translateZ(0.92)),K.add(A)}{let A=new t0;A.position.set(3.15,0,-3.15);let w=new N0({color:12131356,roughness:0.52}),b=new N0({color:16707722,emissive:16096779,emissiveIntensity:0.65});$.push({mat:b,day:0.42,night:2.2});let f=new t0;f.position.set(-0.42,0,0.52),f.rotation.y=-Math.PI*0.25;let y=ZJ(1.48,0.86,0.16,3,w,0.66);f.add(y),f.add(S0(1.56,0.14,0.2,0.02,b,0,0.92,0)),f.add(S0(0.68,0.24,0.18,0.02,U,0,1.1,0)),f.add(new Q0(new E6(0.22,0.26,6),b).translateY(1.34)),A.add(f);let p=new N0({color:1409085,roughness:0.68}),u=(q0,U0,t)=>{let X0=new t0;X0.position.set(q0,0,U0),X0.add(_9(0.66,0.66,X)),X0.add(S0(0.54,0.42,0.54,0.02,W,0,0.21,0)),X0.add(k7(0.6,0.6,0.22,t,b).translateY(0.41)),A.add(X0)};u(-0.98,-0.78,p),u(0.85,0.72,w);let g=new t0;g.position.set(0.42,0,-0.38),g.rotation.y=-Math.PI*0.25;let i=new t0;i.position.set(0,1.2,0),i.add(new Q0(new i6(0.78,0.03,8,32),b).translateZ(0.07)),i.add(new Q0(new i6(0.78,0.03,8,32),b).translateZ(-0.07)),i.add(d8(0.12,0.12,0.22,12,w,0,0,0).rotateX(Math.PI/2));let m=[],n=[15680580,2278750,3900150,16096779,15485081,440020,11032055,8702998,16347926,16436245];for(let q0=0;q0<10;q0++){let U0=q0/10*Math.PI*2,t=new Q0(new u8(0.01,0.01,1.56,6),G);t.rotation.z=U0,i.add(t);let X0=new t0;X0.position.set(Math.cos(U0)*0.78,Math.sin(U0)*0.78,0),X0.add(S0(0.13,0.14,0.14,0.02,new N0({color:n[q0],emissive:n[q0],emissiveIntensity:0.35}),0,-0.05,0)),i.add(X0),m.push(X0)}g.add(i),[-0.25,0.25].forEach((q0)=>{let U0=d8(0.025,0.04,1.28,6,H,q0,0.62,0);U0.rotation.z=q0<0?-0.18:0.18,g.add(U0)}),A.add(g),Z.push((q0)=>{let U0=q0*0.55;i.rotation.z=U0,m.forEach((t)=>{t.rotation.z=-U0})}),K.add(A)}{let A=new t0;A.position.set(3.75,0,-0.05),A.rotation.y=-Math.PI/2;let w=new t0;w.position.set(-0.42,0,0);let b=new Q0(new i6(0.36,0.018,6,24),U);b.rotation.x=Math.PI/2,b.scale.set(1.55,0.85,1),b.position.set(0,0.07,0.12),w.add(b),w.add(S0(1.1,0.42,0.38,0.025,W,0,0.21,-0.38));let f=S0(1.22,0.05,0.56,0.02,new N0({color:16317180,roughness:0.3}),0,0.64,-0.22);f.rotation.x=-0.2,w.add(f),[-0.45,0,0.45].forEach((u)=>w.add(d8(0.02,0.025,0.62,6,G,u,0.38,-0.46)));let y=[7877903,1841431,11817737].map((u,g)=>{let i=new t0,m=new N0({color:u,roughness:0.65});return i.add(S0(0.055,0.055,0.13,0.015,m,0,0.07,0)),i.add(S0(0.045,0.05,0.045,0.01,new N0({color:g===0?15680580:g===1?3718648:16436245}),0,0.12,-0.01)),w.add(i),{h:i,phase:g*2.1,r:0.34+g*0.05}});Z.push((u)=>{y.forEach(({h:g,phase:i,r:m})=>{let n=u*1.5+i;g.position.set(Math.cos(n)*m*1.48,0.03+Math.abs(Math.sin(u*12+i))*0.035,0.12+Math.sin(n)*m*0.78),g.rotation.y=-n})}),A.add(w);let p=new t0;p.position.set(0.74,0,0),p.add(_9(1.05,0.9,X)),p.add(S0(0.54,1.42,0.54,0.025,F,-0.18,0.71,-0.08)),[0.36,0.68,1,1.32,1.46].forEach((u)=>p.add(S0(0.64,0.055,0.64,0.015,W,-0.18,u,-0.08))),p.add(S0(0.46,1.02,0.46,0.025,F,0.34,0.51,0.12)),[0.34,0.64,0.94,1.06].forEach((u)=>p.add(S0(0.54,0.05,0.54,0.015,W,0.34,u,0.12))),A.add(p),K.add(A)}{let A=new t0;A.position.set(3.15,0,3.15);let w=new t0;w.position.set(0.28,0,0.32),w.rotation.y=-Math.PI*0.75,w.add(_9(2.25,1.25,X)),w.add(S0(1.92,0.84,0.82,0.03,W,0,0.42,-0.06));let b=ZJ(1.86,0.38,0.12,5,Y,0.72);b.position.set(0,0.02,0.36),w.add(b),w.add(S0(1.98,0.07,0.92,0.02,U,0,0.86,-0.02));let f=k7(0.96,2.02,0.32,N,Y);f.rotation.y=Math.PI/2,f.position.set(0,0.89,-0.04),w.add(f);for(let U0=-2;U0<=2;U0++){let t=U0*0.36;w.add(S0(0.18,0.24,0.03,0.005,V,t,0.64,0.36)),w.add(S0(0.25,0.03,0.1,0.008,U,t,0.5,0.4)),w.add(S0(0.24,0.08,0.015,0.004,H,t,0.56,0.44))}w.add(S0(0.56,0.76,0.56,0.025,W,0,1.32,-0.06)),w.add(S0(0.64,0.07,0.64,0.02,Y,0,1.72,-0.06));let y=z6(new Q0(new E6(0.42,0.38,4),N));y.rotation.y=Math.PI/4,y.position.set(0,1.94,-0.06),w.add(y);let p=new N0({color:16776171,emissive:16707722,emissiveIntensity:0.48});$.push({mat:p,day:0.28,night:1.9}),w.add(new Q0(new uJ(0.17,18),p).translateY(1.4).translateZ(0.23)),w.add(QQ(14427686,-0.78,0,0.54,Z)),w.add(QQ(1483594,0.78,0,0.54,Z)),A.add(w);let u=new t0;u.position.set(-0.92,0,0.72),u.rotation.y=0.22;let g=new N0({color:7877903,roughness:0.8}),i=new N0({color:16774645,roughness:0.6}),m=new N0({color:16007006,emissive:12456508,emissiveIntensity:0.22});$.push({mat:m,day:0.15,night:1}),u.add(S0(0.82,0.1,0.48,0.02,g,0,0.19,0));let n=z6(new Q0(new u8(0.26,0.26,0.78,14,1,!1,0,Math.PI),i));n.rotation.z=Math.PI/2,n.position.set(0,0.48,0),u.add(n);for(let U0=-0.32;U0<=0.32;U0+=0.16)u.add(new Q0(new n6(0.065,0),m).translateX(U0).translateY(0.76));A.add(u);let q0=new t0;q0.position.set(0.88,0,-0.92),q0.add(S0(0.86,0.48,0.52,0.025,W,-0.06,0.24,-0.1)),q0.add(k7(0.6,0.92,0.2,N,Y).rotateY(Math.PI/2).translateY(0.47).translateZ(-0.1)),q0.add(S0(0.56,0.04,0.44,0.015,L,0.04,0.025,0.34)),A.add(q0),A.add(o6(0.72,"orange").translateX(-1.05).translateZ(-0.95)),A.add(VX(D,0.9).translateX(-0.75).translateZ(-0.65)),K.add(A)}K.add(lU(14251782,-1.78,0,1.78,0.78)),K.add(lU(1483594,1.78,0,-1.78,0.78));let E=(A)=>{let w=document.createElement("canvas");w.width=128,w.height=128;let b=w.getContext("2d"),f=b.createRadialGradient(64,64,4,64,64,62);f.addColorStop(0,A),f.addColorStop(0.35,A+"88"),f.addColorStop(1,A+"00"),b.fillStyle=f,b.fillRect(0,0,128,128);let y=new m9(w);return y.colorSpace=g9,y},M=[],B=(A,w,b,f,y,p=0,u=0.72)=>{let g=new pJ({map:E(A),transparent:!0,opacity:p,depthWrite:!1,blending:M6}),i=new Q$(g);i.position.set(w,b,f),i.scale.set(y,y,1),K.add(i),M.push({mat:g,dayOp:p,nightOp:u})};[Math.PI*0.25,Math.PI*0.75,Math.PI*1.25,Math.PI*1.75].forEach((A)=>{let w=Math.cos(A)*1.62,b=Math.sin(A)*1.62,f=VX(D,0.92);f.position.set(w,0,b),K.add(f),B("#fbbf24",w,0.65,b,0.85,0,0.7)}),B("#f59e0b",0,1.3,4.15,2.2,0.08,0.75),B("#22d3ee",-3.4,1.3,0,2.4,0.08,0.78),B("#ec4899",-3.6,1.1,0.4,1.9,0.06,0.68),B("#c084fc",0,1.45,-3.55,2.3,0.08,0.78),B("#fb923c",-3.18,1.35,2.6,1.8,0,0.55),B("#facc15",3.45,1.25,-3.45,2.1,0,0.62),Z.push((A,w)=>{M.forEach((b,f)=>{let y=w?b.nightOp*(0.9+Math.sin(A*3+f)*0.1):b.dayOp;b.mat.opacity+=(y-b.mat.opacity)*0.12})});let I=[14427686,2450411,16096779,1096065].map((A,w)=>{let b=WE(A,$);return K.add(b),{car:b,offset:w/4*Math.PI*2}});Z.push((A)=>{I.forEach(({car:b,offset:f})=>{let y=A*0.52+f;b.position.set(Math.cos(y)*1.92,0.005,Math.sin(y)*1.92),b.rotation.y=-y})});let T=new Q0(new v6(0.058,12,10),new N0({color:15357964,roughness:0.45,emissive:10105874,emissiveIntensity:0.15}));T.castShadow=!0,K.add(T);let k=new N0({color:16317180,roughness:0.5}),O=new B8(0.11,0.012,0.045),j=Array.from({length:5},(A,w)=>{let b=new t0,f=new Q0(new B8(0.045,0.032,0.09),k),y=new Q0(O,k);y.position.set(-0.055,0.01,0);let p=new Q0(O,k);return p.position.set(0.055,0.01,0),b.add(f,y,p),K.add(b),{group:b,wingL:y,wingR:p,angleOff:w/5*Math.PI*2,radius:0.85+w%3*0.28,baseY:2.05+w%3*0.22,speed:0.55+w%2*0.14}});Z.push((A)=>{let w=A*0.72%2,b=w<1?w:2-w,f=-3.72+b*1.08,y=3.84+Math.sin(b*Math.PI*2)*0.18,p=Math.abs(Math.sin(A*5.2))*0.34,u=Math.sin(b*Math.PI)*0.42;T.position.set(f,0.075+Math.max(p,u),y),T.rotation.z=-A*6,j.forEach((g,i)=>{let m=A*g.speed+g.angleOff;g.group.position.set(-2.45+Math.cos(m)*g.radius,g.baseY+Math.sin(A*2.2+i)*0.14,-2.35+Math.sin(m)*g.radius),g.group.rotation.y=-m;let n=Math.sin(A*9.5+i*1.4)*0.58;g.wingL.rotation.z=n,g.wingR.rotation.z=-n})})}var G9=1.1,H9=1.65,S$=1.65,V7=2*H9+9*G9,UE=V7/2,b6=UE-H9/2,j0=0.22;class zX{constructor(J,Q){this.container=J,this.onTileClick=Q,this.isNight=!1,this.cameraMode="auto",this.userInteracting=!1,this.lastUserDragTime=0,this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileById={},this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.shockwaves=[],this.flyingBills=[],this.flyingCoins=[],this.tileBounces=[],this.tileFlips=[],this.bankruptAnims=[],this.diceAnim=null,this.cardAnim=null,this.clubPartyAnim=null,this.jailAnim=null,this.jailSirenTimer=0,this.activePlayerId=null,this.camGoalPos=new C(0,16.2,14.8),this.camGoalTarget=new C(0,0.25,1.55),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),cU(this.scene,j0,this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.buildJailEffects(),this.buildClubSpotlights(),this.initInteraction(),this.clock=new L$,this.animate()}initRenderer(){this.scene=new o7;let J=this.container.clientWidth||window.innerWidth,Q=this.container.clientHeight||window.innerHeight;this.camera=new F6(40,J/Q,0.2,160),this.camera.position.set(0,15.2,13.4),this.renderer=new NX({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(J,Q),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=uQ,this.renderer.toneMapping=SJ,this.renderer.toneMappingExposure=1.04,this.container.appendChild(this.renderer.domElement);let $=new e7(this.renderer);this.scene.environment=$.fromScene(new kX,0.04).texture,this.scene.environmentIntensity=0.58,$.dispose(),this.controls=new DX(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=3.6,this.controls.maxDistance=28,this.controls.maxPolarAngle=Math.PI*0.45,this.controls.minPolarAngle=0.14,this.controls.target.set(0,0.3,0.1),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let Z=this.container.clientWidth||window.innerWidth,K=this.container.clientHeight||window.innerHeight;this.camera.aspect=Z/K,this.camera.updateProjectionMatrix(),this.renderer.setSize(Z,K)})}createSparkleTexture(){let Q=document.createElement("canvas");Q.width=64,Q.height=64;let $=Q.getContext("2d"),Z=$.createRadialGradient(32,32,1,32,32,29.44);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.25,"rgba(255,255,255,0.85)"),Z.addColorStop(0.55,"rgba(200,230,255,0.22)"),Z.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=Z,$.fillRect(0,0,64,64),$.strokeStyle="rgba(255,255,255,0.65)",$.lineWidth=2,$.beginPath(),$.moveTo(32,6),$.lineTo(32,58),$.moveTo(6,32),$.lineTo(58,32),$.stroke();let K=new m9(Q);return K.colorSpace=g9,K}initLightsAndEnvironment(){this.theme="day",this.bgLayerEls={day:document.getElementById("bg-img-day"),sunset:document.getElementById("bg-img-sunset"),night:document.getElementById("bg-img-night"),galaxy:document.getElementById("bg-img-galaxy")};let J=this.createSparkleTexture(),Q=260,$=new Float32Array(Q*3),Z=new Float32Array(Q*3),K=[new e0(16777215),new e0(12248829),new e0(16707722),new e0(15235577),new e0(9684477)];for(let q=0;q<Q;q++){let N=13.5+Math.random()*28,H=Math.random()*Math.PI*2,G=(Math.random()-0.35)*20;$[q*3]=Math.cos(H)*N,$[q*3+1]=G,$[q*3+2]=Math.sin(H)*N;let F=K[q%K.length];Z[q*3]=F.r,Z[q*3+1]=F.g,Z[q*3+2]=F.b}let X=new m8;X.setAttribute("position",new D6($,3)),X.setAttribute("color",new D6(Z,3)),this.ambientSparklesMat=new mJ({size:0.55,map:J,vertexColors:!0,transparent:!0,opacity:0.32,depthWrite:!1,blending:M6,fog:!1}),this.ambientSparkles=new X$(X,this.ambientSparklesMat),this.scene.add(this.ambientSparkles),this.shootingStars=[];let W=new u8(0.004,0.045,2.8,6);W.rotateZ(Math.PI/2);for(let q=0;q<3;q++){let N=new $6({color:q===1?12248829:16776171,transparent:!0,opacity:0,depthWrite:!1,blending:M6,fog:!1}),H=new Q0(W,N);this.scene.add(H),this.shootingStars.push({mesh:H,mat:N,timer:1.5+q*3.2,duration:1.1,start:new C,dir:new C})}this.cosmicAura=new Q0(new G7(8.8,12.2,64),new $6({color:8490232,side:J6,transparent:!0,opacity:0.16,depthWrite:!1,blending:M6,fog:!1})),this.cosmicAura.rotation.x=-Math.PI/2,this.cosmicAura.position.y=-0.38,this.cosmicAura.visible=!1,this.scene.add(this.cosmicAura),this.hemiLight=new D$(16120575,9138515,0.85),this.scene.add(this.hemiLight),this.sunLight=new nJ(16773590,2.05),this.sunLight.position.set(12,22,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=48;let U=8.5;this.sunLight.shadow.camera.left=-U,this.sunLight.shadow.camera.right=U,this.sunLight.shadow.camera.top=U,this.sunLight.shadow.camera.bottom=-U,this.sunLight.shadow.bias=-0.0004,this.scene.add(this.sunLight),this.fillLight=new nJ(9684477,0.42),this.fillLight.position.set(-14,10,-10),this.scene.add(this.fillLight),this.nightLights=[];let Y=(q,N,H,G,F=6.5)=>{let V=new d9(q,0,F,1.5);V.position.set(N,H,G),this.scene.add(V),this.nightLights.push(V)};Y(16096779,0,1.8,3.8),Y(2282478,-3.8,1.8,0),Y(11032055,0,1.8,-3.8),Y(16498468,0,2.4,0,9),Y(16486972,-3.2,1.8,2.6),Y(16707722,3.2,2,-3.2),Y(3718648,-3,1.6,-3)}getTileTransform(J){if(J===0)return{x:b6,y:j0,z:b6,rotY:0,outX:0.7,outZ:0.7,w:H9,d:H9};if(J<10)return{x:(4-(J-1))*G9,y:j0,z:b6,rotY:0,outX:0,outZ:1,w:G9,d:S$};if(J===10)return{x:-b6,y:j0,z:b6,rotY:0,outX:-0.7,outZ:0.7,w:H9,d:H9};if(J<20){let $=J-11;return{x:-b6,y:j0,z:(4-$)*G9,rotY:-Math.PI/2,outX:-1,outZ:0,w:G9,d:S$}}if(J===20)return{x:-b6,y:j0,z:-b6,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:H9,d:H9};if(J<30)return{x:(J-21-4)*G9,y:j0,z:-b6,rotY:Math.PI,outX:0,outZ:-1,w:G9,d:S$};if(J===30)return{x:b6,y:j0,z:-b6,rotY:Math.PI,outX:0.7,outZ:-0.7,w:H9,d:H9};let Q=J-31;return{x:b6,y:j0,z:(Q-4)*G9,rotY:Math.PI/2,outX:1,outZ:0,w:G9,d:S$}}buildBoard(){let J=new N0({map:pU(),roughness:0.42,metalness:0.12}),Q=new N0({color:14251782,metalness:0.88,roughness:0.22}),$=new Q0(new Z6(V7+1.15,0.54,V7+1.15,4,0.14),J);$.position.y=-0.07,$.castShadow=!0,$.receiveShadow=!0,this.scene.add($);let Z=new Q0(new Z6(V7+0.34,0.24,V7+0.34,3,0.05),Q);Z.position.y=0.09,Z.receiveShadow=!0,this.scene.add(Z);let K=new Q0(new B8(V7+0.08,0.16,V7+0.08),new N0({color:1450523,roughness:0.5}));K.position.y=0.138,K.receiveShadow=!0,this.scene.add(K);let X=9*G9,W=new Q0(new s6(X,X),new N0({map:bU(),roughness:0.72,metalness:0.04}));W.rotation.x=-Math.PI/2,W.position.y=j0,W.receiveShadow=!0,this.scene.add(W);let U=new Q0(new i6(1.58,0.055,14,56),Q);U.rotation.x=Math.PI/2,U.position.set(0,j0+0.03,0),U.castShadow=!0,this.scene.add(U),Q8.forEach((Y)=>{let q=this.getTileTransform(Y.id),N=mU(Y),H=new N0({map:N,roughness:0.48,metalness:0.06}),G=new Q0(new s6(q.w-0.015,q.d-0.015),H);if(G.rotation.order="YXZ",G.rotation.x=-Math.PI/2,G.rotation.y=q.rotY,G.position.set(q.x,j0+0.004,q.z),G.receiveShadow=!0,G.userData.tileId=Y.id,this.scene.add(G),this.tileMeshes.push(G),this.tileById[Y.id]=G,Y.type==="property"||Y.type==="station"||Y.type==="utility"){let F=new Q0(new Z6(q.w*0.76,0.075,0.14,2,0.025),new N0({color:16777215,roughness:0.25,metalness:0.35}));F.position.set(q.x+q.outX*(q.d*0.46),j0+0.04,q.z+q.outZ*(q.d*0.46)),F.rotation.y=q.rotY,F.visible=!1,F.castShadow=!0,this.scene.add(F),this.tileOwnerBars[Y.id]=F;let V=new Q0(new s6(q.w-0.05,q.d-0.05),new $6({color:8330525,transparent:!0,opacity:0.38}));V.rotation.order="YXZ",V.rotation.x=-Math.PI/2,V.rotation.y=q.rotY,V.position.set(q.x,j0+0.01,q.z),V.visible=!1,this.scene.add(V),this.tileMortgageOverlays[Y.id]=V;let L=new t0;L.position.set(q.x,j0,q.z),L.rotation.y=q.rotY,this.scene.add(L),this.houseGroups[Y.id]=L}})}buildDice(){let Q=[3,4,1,6,2,5].map((Z)=>new N0({map:uU(Z),roughness:0.18,metalness:0.08})),$=new B8(0.58,0.58,0.58);this.diceMeshes=[0,1].map((Z)=>{let K=new Q0($,Q);return K.rotation.order="YXZ",K.castShadow=!0,K.receiveShadow=!0,K.position.set(Z===0?-0.52:0.52,j0+0.29,0),this.scene.add(K),K}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(J,Q=0){switch(J){case 1:return new t8(0,Q,0,"YXZ");case 6:return new t8(Math.PI,Q,0,"YXZ");case 2:return new t8(-Math.PI/2,Q,0,"YXZ");case 5:return new t8(Math.PI/2,Q,0,"YXZ");case 3:return new t8(0,Q,Math.PI/2,"YXZ");case 4:return new t8(0,Q,-Math.PI/2,"YXZ");default:return new t8(0,Q,0,"YXZ")}}setDieImmediate(J,Q){this.diceMeshes[J].rotation.copy(this.getEulerForDieFace(Q,J===0?0.22:-0.3))}rollDice3D(J,Q,$,Z=0,K=1){if(this.cameraMode==="auto")this.setAutoCameraGoal(new C(0,8.6,7.6),new C(0,0.3,0));let X=[{pos:new C(-0.52,j0+0.29,0.12),num:J,yaw:(Math.random()-0.5)*0.9},{pos:new C(0.52,j0+0.29,-0.1),num:Q,yaw:(Math.random()-0.5)*0.9}],W=(Z%4+4)%4,U;if(W===1)U=[new C(-3.8,3.6,-1.1),new C(-3.6,3.8,1.1)];else if(W===2)U=[new C(-1.4,3.6,-3.7),new C(1.4,3.8,-3.5)];else if(W===3)U=[new C(3.8,3.6,-1.1),new C(3.6,3.8,1.1)];else U=[new C(-1.8,3.6,3.2),new C(1.8,3.8,3.1)];let Y=[new C(Math.random()*6,Math.random()*6,Math.random()*6),new C(Math.random()*6,Math.random()*6,Math.random()*6)],q=Math.max(0.5,K||1);this.diceAnim={elapsed:0,duration:1.55/q,starts:U,targets:X,startRots:Y,onComplete:$}}buildActiveHalo(){this.activeHalo=new Q0(new G7(0.28,0.42,24),new $6({color:16436245,side:J6,transparent:!0,opacity:0.9})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=j0+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}buildJailEffects(){let J=this.getTileTransform(10);this.jailBasePos=new C(J.x+0.35,j0,J.z-0.13);let Q=new t0,$=new N0({color:3359061,metalness:0.86,roughness:0.28}),Z=new N0({color:16347926,emissive:15357964,emissiveIntensity:0.45,roughness:0.35}),K=0.92,X=0.92,W=new u8(0.018,0.018,X,8),U=new B8(K+0.06,0.055,0.055),Y=new B8(0.055,0.055,K+0.06);[0.03,X].forEach((F)=>{[-K/2,K/2].forEach((V)=>{let L=new Q0(U,$);L.position.set(0,F,V),L.castShadow=!0,Q.add(L)}),[-K/2,K/2].forEach((V)=>{let L=new Q0(Y,$);L.position.set(V,F,0),L.castShadow=!0,Q.add(L)})}),[-K/2,-K/4,0,K/4,K/2].forEach((F)=>{[-K/2,K/2].forEach((V)=>{let L=new Q0(W,$);if(L.position.set(F,X/2,V),L.castShadow=!0,Q.add(L),Math.abs(F)<K/2-0.01){let D=new Q0(W,$);D.position.set(V,X/2,F),D.castShadow=!0,Q.add(D)}})});let N=new Q0(new B8(0.54,0.07,0.14),Z);N.position.set(0,X+0.06,K/2),Q.add(N),this.jailSirenGroup=new t0,this.jailSirenGroup.position.set(0,X+0.16,0);let H=new Q0(new v6(0.08,12,10),new N0({color:15680580,emissive:16720418,emissiveIntensity:2.2}));H.position.x=-0.18;let G=new Q0(new v6(0.08,12,10),new N0({color:3718648,emissive:959977,emissiveIntensity:2.2}));G.position.x=0.18,this.jailSirenLightR=new d9(16720418,0,5.5),this.jailSirenLightR.position.set(-0.2,0.35,0),this.jailSirenLightB=new d9(3718648,0,5.5),this.jailSirenLightB.position.set(0.2,0.35,0),this.jailSirenGroup.add(H,G,this.jailSirenLightR,this.jailSirenLightB),this.jailSirenGroup.visible=!1,Q.add(this.jailSirenGroup),Q.position.copy(this.jailBasePos),Q.visible=!1,this.scene.add(Q),this.jailCage=Q}buildClubSpotlights(){let J=new t0,Q=new E6(1.15,4.4,20,1,!0);Q.translate(0,-2.2,0),this.clubBeamMat1=new $6({color:16436245,transparent:!0,opacity:0,side:J6,blending:M6,depthWrite:!1}),this.clubBeamMat2=new $6({color:15485081,transparent:!0,opacity:0,side:J6,blending:M6,depthWrite:!1}),this.clubBeam1=new Q0(Q,this.clubBeamMat1),this.clubBeam1.position.set(-0.55,4.4,0),this.clubBeam2=new Q0(Q,this.clubBeamMat2),this.clubBeam2.position.set(0.55,4.4,0),J.add(this.clubBeam1,this.clubBeam2),J.visible=!1,this.scene.add(J),this.clubSpotlightGroup=J}triggerJailSlam(){if(this.jailCage.visible=!0,this.jailCage.position.set(this.jailBasePos.x,j0+4.4,this.jailBasePos.z),this.jailCage.rotation.set(0,0,0),this.jailAnim={mode:"slam",elapsed:0,duration:0.62},this.jailSirenTimer=2.8,this.jailSirenGroup.visible=!0,this.cameraMode==="auto")this.focusCameraOnTile(10)}triggerJailShake(){this.jailCage.visible=!0,this.jailAnim={mode:"shake",elapsed:0,duration:0.65},this.jailSirenTimer=Math.max(this.jailSirenTimer,1.1),this.jailSirenGroup.visible=!0}triggerJailEscape(J=!1){if(this.spawnShockwave(this.jailBasePos,2278750,3),this.spawnBurst(new C(this.jailBasePos.x,j0+0.85,this.jailBasePos.z),16436245,26),!J)this.jailAnim={mode:"lift",elapsed:0,duration:0.7}}triggerClubParty(J){let Q=this.getTileTransform(J),$={5:[16436245,16096779],15:[2282478,15485081],25:[12616956,3718648]},[Z,K]=$[J]||[16436245,15485081];this.clubBeamMat1.color.setHex(Z),this.clubBeamMat2.color.setHex(K),this.clubSpotlightGroup.position.set(Q.x,j0,Q.z),this.clubSpotlightGroup.visible=!0,this.clubPartyAnim={elapsed:0,duration:2.8},this.spawnShockwave(new C(Q.x,j0,Q.z),Z,2.8),setTimeout(()=>this.spawnShockwave(new C(Q.x,j0,Q.z),K,3.2),220),this.spawnBurst(new C(Q.x,j0+0.7,Q.z),Z,20),this.spawnBurst(new C(Q.x,j0+0.9,Q.z),K,16)}triggerCardDraw3D(J,Q){if(this.cardAnim&&this.cardAnim.mesh)this.scene.remove(this.cardAnim.mesh);let $=J?16347926:16436245,Z=new Q0(new Z6(0.95,0.04,0.62,1,0.01),new N0({color:$,emissive:$,emissiveIntensity:0.45,roughness:0.25})),K=new C(J?2.2:-2.2,j0+0.28,J?-2.2:2.2);Z.position.copy(K),this.scene.add(Z),this.spawnBurst(K.clone().add(new C(0,0.2,0)),$,16),this.cardAnim={mesh:Z,start:K,elapsed:0,duration:0.68,onDone:Q}}spawnShockwave(J,Q=16436245,$=2.4){let Z=new Q0(new G7(0.22,0.34,28),new $6({color:Q,side:J6,transparent:!0,opacity:0.9}));Z.rotation.x=-Math.PI/2,Z.position.set(J.x,j0+0.03,J.z),this.scene.add(Z),this.shockwaves.push({mesh:Z,elapsed:0,duration:0.62,maxScale:$})}bounceTile(J,Q=0){let $=this.tileById[J];if(!$)return;this.tileBounces.push({mesh:$,baseY:j0+0.004,elapsed:-Q,duration:0.46})}celebratePurchase(J,Q){let $=this.getTileTransform(J),Z=new C($.x,j0,$.z);this.bounceTile(J,0),this.spawnShockwave(Z,Q,2.5),this.spawnBurst(new C($.x,j0+0.55,$.z),Q,20)}celebrateMonopoly(J,Q){J.forEach(($,Z)=>{this.bounceTile($,Z*0.12),setTimeout(()=>{let K=this.getTileTransform($);this.spawnShockwave(new C(K.x,j0,K.z),Q,2.9),this.spawnBurst(new C(K.x,j0+0.65,K.z),16436245,22)},Z*140)})}triggerMortgageFlip(J,Q){let $=this.tileById[J];if(!$)return;let Z=this.getTileTransform(J),K=Q?15680580:3718648;this.tileFlips.push({mesh:$,baseY:j0+0.004,baseRotX:-Math.PI/2,elapsed:0,duration:0.56}),this.spawnShockwave(new C(Z.x,j0,Z.z),K,2.4),this.spawnBurst(new C(Z.x,j0+0.35,Z.z),K,14)}triggerHouseDemolish(J){let Q=this.getTileTransform(J);this.bounceTile(J,0),this.spawnShockwave(new C(Q.x,j0,Q.z),9741240,2.1),this.spawnBurst(new C(Q.x,j0+0.35,Q.z),13358561,14),this.spawnBurst(new C(Q.x,j0+0.25,Q.z),9584654,8)}triggerBankruptcy(J){let Q=this.tokenMeshes[J];if(!Q)return;let $=Q.position.clone();if(this.cameraMode==="auto"){let Z=Math.hypot($.x,$.z)||1;this.setAutoCameraGoal(new C($.x*0.4+$.x/Z*8.2,7.6,$.z*0.4+$.z/Z*8.2),new C($.x*0.6,0.5,$.z*0.6))}this.spawnShockwave($,14427686,3.2),this.spawnBurst($.clone().add(new C(0,0.45,0)),4674921,24),this.spawnBurst($.clone().add(new C(0,0.55,0)),14427686,16),Q.visible=!0,this.bankruptAnims.push({mesh:Q,playerId:J,startY:$.y,elapsed:0,duration:1.05})}spawnMoneyTransfer(J,Q,$=7,Z=2278750){let K=new B8(0.32,0.014,0.16);for(let X=0;X<$;X++){let W=new N0({color:X%3===0?16436245:Z,emissive:Z,emissiveIntensity:0.25,roughness:0.35}),U=new Q0(K,W);U.position.copy(J),U.visible=!1,this.scene.add(U),this.flyingBills.push({mesh:U,start:J.clone().add(new C((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),end:Q.clone().add(new C((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),peak:1.9+Math.random()*1.1,elapsed:-X*0.065,duration:0.72+Math.random()*0.16,spinX:(Math.random()-0.5)*10,spinY:(Math.random()-0.5)*9,spinZ:(Math.random()-0.5)*10})}}spawnCoinFountain(J,Q=16){let $=this.getTileTransform(J),Z=new u8(0.11,0.11,0.032,12),K=new C($.x,j0+0.35,$.z);for(let X=0;X<Q;X++){let W=new N0({color:16436245,metalness:0.88,roughness:0.18,emissive:13273604,emissiveIntensity:0.25}),U=new Q0(Z,W);U.position.copy(K),this.scene.add(U);let Y=Math.random()*Math.PI*2,q=0.9+Math.random()*1.7;this.flyingCoins.push({mesh:U,vel:new C(Math.cos(Y)*q,3.2+Math.random()*2.2,Math.sin(Y)*q),life:0,maxLife:1.15+Math.random()*0.35})}this.spawnShockwave(new C($.x,j0,$.z),16436245,2.7)}getPlayerWorldPos(J){let Q=this.tokenMeshes[J];return Q?Q.position.clone():new C(0,j0+0.4,0)}getTileWorldPos(J){let Q=this.getTileTransform(J);return new C(Q.x,j0+0.55,Q.z)}projectToScreen(J){let Q=J.clone().project(this.camera),$=this.renderer.domElement.getBoundingClientRect();return{x:$.left+(Q.x*0.5+0.5)*$.width,y:$.top+(-Q.y*0.5+0.5)*$.height}}createTokenMesh(J,Q){let $=l9[J]||l9[0],Z=new t0,K=new N0({color:Q,metalness:0.55,roughness:0.2}),X=new N0({color:16498468,metalness:0.92,roughness:0.14}),W=new Q0(new u8(0.24,0.28,0.09,20),K);if(W.position.y=0.045,W.castShadow=!0,Z.add(W),$.id==="olive"){let U=new Q0(new v6(0.18,18,14),new N0({color:5078031,roughness:0.16,metalness:0.15}));U.scale.set(0.88,1.25,0.88),U.position.y=0.29,U.castShadow=!0,Z.add(U),Z.add(new Q0(new v6(0.06,10,10),new N0({color:14427686,roughness:0.28})).translateY(0.48).translateZ(0.05))}else if($.id==="disco"){let U=new Q0(new n6(0.2,1),new N0({color:16777215,metalness:1,roughness:0.04,emissive:8141549,emissiveIntensity:0.35}));U.position.y=0.31,U.castShadow=!0,U.userData.spin=!0,Z.add(U)}else if($.id==="car"){let U=new Q0(new Z6(0.24,0.12,0.44,3,0.03),K);U.position.y=0.16,U.castShadow=!0,Z.add(U);let Y=new Q0(new Z6(0.2,0.1,0.22,2,0.025),new N0({color:12248829,metalness:0.75,roughness:0.1}));Y.position.set(0,0.25,-0.02),Z.add(Y);let q=new N0({color:1120295,roughness:0.85});[[-0.12,0.14],[0.12,0.14],[-0.12,-0.14],[0.12,-0.14]].forEach(([N,H])=>{let G=new Q0(new u8(0.06,0.06,0.05,10),q);G.rotation.z=Math.PI/2,G.position.set(N,0.11,H),Z.add(G)})}else if($.id==="crown"){let U=new Q0(new u8(0.18,0.15,0.16,12),X);U.position.y=0.19,U.castShadow=!0,Z.add(U);for(let Y=0;Y<5;Y++){let q=Y/5*Math.PI*2;Z.add(new Q0(new E6(0.05,0.16,6),X).translateX(Math.cos(q)*0.13).translateY(0.34).translateZ(Math.sin(q)*0.13))}Z.add(new Q0(new N7(0.07),new N0({color:15680580,emissive:10033947,emissiveIntensity:0.5})).translateY(0.29))}else if($.id==="guitar"){let U=new N0({color:12730636,roughness:0.4}),Y=new Q0(new u8(0.14,0.14,0.07,16),U);Y.rotation.x=Math.PI/2,Y.position.y=0.21,Y.castShadow=!0,Z.add(Y),Z.add(new Q0(new B8(0.05,0.32,0.04),new N0({color:4528643})).translateY(0.42))}else{let U=new Q0(new Z6(0.24,0.3,0.16,3,0.04),K);U.position.y=0.24,U.castShadow=!0,Z.add(U),Z.add(new Q0(new Z6(0.18,0.12,0.06,2,0.02),X).translateY(0.19).translateZ(0.1))}return Z}syncPlayers(J,Q){this.activePlayerId=Q;let $=new Set(J.map((W)=>W.id));Object.keys(this.tokenMeshes).forEach((W)=>{if(!$.has(Number(W)))this.scene.remove(this.tokenMeshes[W]),delete this.tokenMeshes[W]});let Z={},K=!1;if(J.forEach((W)=>{if(W.bankrupt){let Y=this.bankruptAnims.some((q)=>q.playerId===W.id);if(this.tokenMeshes[W.id]&&!Y)this.tokenMeshes[W.id].visible=!1;return}if(W.inJail)K=!0;if(!this.tokenMeshes[W.id]){let Y=this.createTokenMesh(W.tokenIdx,W.hex),q=this.getSlotPosition(W.pos,W.inJail,0);Y.position.copy(q),Y.userData.basePos=q.clone(),this.scene.add(Y),this.tokenMeshes[W.id]=Y}this.tokenMeshes[W.id].visible=!0,this.tokenMeshes[W.id].userData.inJail=!!W.inJail,this.tokenMeshes[W.id].userData.playerId=W.id;let U=`${W.pos}_${W.inJail?"J":"N"}`;if(!Z[U])Z[U]=[];Z[U].push(W)}),Object.values(Z).forEach((W)=>{W.forEach((U,Y)=>{let q=this.tokenMeshes[U.id];if(!this.isPlayerHopping(U.id)){let N=this.getSlotPosition(U.pos,U.inJail,Y);if(q.userData.basePos=N.clone(),!U.inJail){if(q.position.lerp(N,0.35),q.position.distanceTo(N)<0.02)q.position.copy(N)}else q.position.x=N.x,q.position.z=N.z}})}),this.jailCage&&!this.jailAnim){if(this.jailCage.visible=K,K)this.jailCage.position.copy(this.jailBasePos)}let X=J.find((W)=>W.id===Q&&!W.bankrupt);if(X&&this.tokenMeshes[X.id]){this.activeHalo.visible=!0,this.activeHalo.material.color.setHex(X.hex);let W=this.tokenMeshes[X.id].position;this.activeHalo.position.set(W.x,j0+0.028,W.z)}else this.activeHalo.visible=!1}getSlotPosition(J,Q,$){let Z=this.getTileTransform(J),K=[[-0.22,-0.16],[0.22,-0.16],[-0.22,0.22],[0.22,0.22]],[X,W]=K[$%4];if(J===10){if(Q)X=0.22+$%2*0.26,W=-0.26+Math.floor($/2)*0.26;else X=-0.46+$%2*0.24,W=0.48;return new C(Z.x+X,j0,Z.z+W)}let U=new C(X,0,W);return U.applyAxisAngle(new C(0,1,0),Z.rotY),new C(Z.x+U.x,j0,Z.z+U.z)}isPlayerHopping(J){return this.hopAnims.some((Q)=>Q.playerId===J)}animateTokenStep(J,Q,$,Z,K,X=!1,W=1){let U=this.tokenMeshes[J];if(!U){if(K)K();return}let Y=U.position.clone(),q=this.getSlotPosition(Q,$,Z);if(this.cameraMode==="auto")this.focusCameraOnTile(Q);let N=Y.distanceTo(q),H=X||$||N>2.6,G=Math.max(0.5,W||1),F=(H?0.85:0.36)/G,V=H?1.85:0.56,L=Math.atan2(q.x-Y.x,q.z-Y.z);this.hopAnims.push({playerId:J,mesh:U,start:Y,end:q,dirYaw:L,elapsed:0,duration:F,peak:V,onDone:K})}focusCameraOnTile(J){let Q=this.getTileTransform(J),$=new C(Q.x*0.52,0.45,Q.z*0.52),Z=Math.hypot(Q.x,Q.z)||1;this.setAutoCameraGoal(new C(Q.x*0.35+Q.x/Z*9.2,8.8,Q.z*0.35+Q.z/Z*9.2),$)}setAutoCameraGoal(J,Q){this.camGoalPos.copy(J),this.camGoalTarget.copy(Q)}setCameraPreset(J,Q=0){if(this.cameraMode=J,this.lastUserDragTime=0,J==="overview")this.setAutoCameraGoal(new C(0,16.2,14.8),new C(0,0.25,1.55));else if(J==="street")this.setAutoCameraGoal(new C(-4.8,4.4,8.8),new C(0.4,0.9,-0.6));else this.focusCameraOnTile(Q)}setTheme(J){this.theme=J;let Q=J==="night"||J==="galaxy",$=J==="sunset";if(this.isNight=Q,this.bgLayerEls)Object.entries(this.bgLayerEls).forEach(([Z,K])=>{if(K)K.classList.toggle("active",Z===J)});if(this.cosmicAura.visible=J==="galaxy",J==="galaxy")this.scene.environmentIntensity=0.35,this.ambientSparklesMat.opacity=0.85,this.ambientSparklesMat.size=0.55,this.hemiLight.color.setHex(8490232),this.hemiLight.groundColor.setHex(1973067),this.hemiLight.intensity=0.75,this.sunLight.color.setHex(12891645),this.sunLight.intensity=0.88,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.9),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if(J==="night")this.scene.environmentIntensity=0.28,this.ambientSparklesMat.opacity=0.68,this.ambientSparklesMat.size=0.44,this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.6,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.64,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.7),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if($)this.scene.environmentIntensity=0.54,this.ambientSparklesMat.opacity=0.38,this.ambientSparklesMat.size=0.4,this.hemiLight.color.setHex(16765597),this.hemiLight.groundColor.setHex(7027246),this.hemiLight.intensity=0.88,this.sunLight.color.setHex(16755026),this.sunLight.intensity=1.92,this.sunLight.position.set(-14,13,-14),this.nightLights.forEach((Z)=>Z.intensity=1),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=(Z.day+Z.night)*0.48);else this.scene.environmentIntensity=0.6,this.ambientSparklesMat.opacity=0.22,this.ambientSparklesMat.size=0.34,this.hemiLight.color.setHex(16120575),this.hemiLight.groundColor.setHex(9138515),this.hemiLight.intensity=0.85,this.sunLight.color.setHex(16773590),this.sunLight.intensity=2.05,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=0),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.day)}setTimeOfDay(J){this.setTheme(J?"night":"day")}syncProperties(J,Q){Q8.forEach(($)=>{let Z=J[$.id];if(!Z)return;let K=this.tileOwnerBars[$.id];if(K)if(Z.owner!==null)K.visible=!0,K.material.color.setHex(Q[Z.owner].hex);else K.visible=!1;let X=this.tileMortgageOverlays[$.id];if(X)X.visible=!!Z.mortgaged;let W=this.houseGroups[$.id];if(W&&$.type==="property"){let U=W.userData.count||0;if(U!==Z.houses){W.clear(),W.userData.count=Z.houses;let Y=this.getTileTransform($.id),q=-Y.d*0.37;if(Z.houses===5){let N=this.createHotelMesh();N.position.set(0,0,q),W.add(N),this.triggerDropAnim(N,0),this.bounceTile($.id,0),this.spawnShockwave(new C(Y.x,j0,Y.z),16436245,3),this.spawnBurst(new C(Y.x,j0+0.55,Y.z),14427686,20),this.spawnBurst(new C(Y.x,j0+0.45,Y.z),16436245,16)}else for(let N=0;N<Z.houses;N++){let H=this.createHouseMesh();if(H.position.set(-0.34+N*0.225,0,q),W.add(H),N>=U)this.triggerDropAnim(H,0),this.spawnBurst(new C(Y.x,j0+0.35,Y.z),2278750,10)}}}})}createHouseMesh(){let J=new t0,Q=new Q0(new Z6(0.18,0.17,0.18,2,0.015),new N0({color:16710127,roughness:0.68}));Q.position.y=0.085,Q.castShadow=!0,J.add(Q);let $=new Q0(new E6(0.16,0.12,4),new N0({color:1409085,roughness:0.48}));return $.rotation.y=Math.PI/4,$.position.y=0.23,$.castShadow=!0,J.add($),J.add(new Q0(new B8(0.04,0.08,0.04),new N0({color:12143148})).translateX(0.05).translateY(0.26).translateZ(-0.03)),J.add(new Q0(new B8(0.05,0.08,0.02),new N0({color:7877903})).translateX(-0.035).translateY(0.045).translateZ(0.09)),J.add(new Q0(new B8(0.05,0.05,0.02),new N0({color:16707722,emissive:16096779,emissiveIntensity:0.9})).translateX(0.045).translateY(0.1).translateZ(0.09)),J}createHotelMesh(){let J=new t0,Q=new Q0(new Z6(0.46,0.44,0.26,2,0.02),new N0({color:12131356,roughness:0.38}));Q.position.y=0.22,Q.castShadow=!0,J.add(Q);let $=new N0({color:16436245,metalness:0.88,roughness:0.18}),Z=new N0({color:16707722,emissive:16096779,emissiveIntensity:1});J.add(new Q0(new Z6(0.5,0.06,0.3,2,0.015),$).translateY(0.46)),J.add(new Q0(new Z6(0.18,0.05,0.1,2,0.01),$).translateY(0.12).translateZ(0.15));for(let K=0;K<2;K++)for(let X=-1;X<=1;X++)J.add(new Q0(new B8(0.08,0.07,0.02),Z).translateX(X*0.13).translateY(0.24+K*0.12).translateZ(0.135));return J}triggerDropAnim(J,Q){J.position.y=Q+1.8,this.dropAnims.push({obj:J,startY:Q+1.8,endY:Q,elapsed:0,duration:0.42})}spawnBurst(J,Q=16436245,$=20){let Z=new B8(0.09,0.09,0.09);for(let K=0;K<$;K++){let X=new $6({color:Q}),W=new Q0(Z,X);W.position.copy(J),this.scene.add(W);let U=Math.random()*Math.PI*2,Y=1.4+Math.random()*2.8;this.particles.push({mesh:W,vel:new C(Math.cos(U)*Y,2.5+Math.random()*3.5,Math.sin(U)*Y),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let J=[16436245,15680580,2278750,3718648,12616956];for(let Q=0;Q<6;Q++)setTimeout(()=>{this.spawnBurst(new C((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),J[Q%J.length],26)},Q*240)}initInteraction(){let J=new R$,Q=new a,$=0,Z=0;this.renderer.domElement.addEventListener("pointerdown",(K)=>{$=K.clientX,Z=K.clientY}),this.renderer.domElement.addEventListener("pointerup",(K)=>{if(Math.hypot(K.clientX-$,K.clientY-Z)>7)return;let X=this.renderer.domElement.getBoundingClientRect();Q.x=(K.clientX-X.left)/X.width*2-1,Q.y=-((K.clientY-X.top)/X.height)*2+1,J.setFromCamera(Q,this.camera);let W=J.intersectObjects(this.tileMeshes,!1);if(W.length>0&&this.onTileClick)this.onTileClick(W[0].object.userData.tileId)})}animate(){requestAnimationFrame(()=>this.animate());let J=Math.min(this.clock.getDelta(),0.05),Q=this.clock.elapsedTime;for(let X of this.animatedCallbacks)X(Q,this.isNight);let $=this.bgLayerEls&&this.bgLayerEls[this.theme];if($){let X=this.controls.getAzimuthalAngle(),W=this.controls.getPolarAngle(),U=Math.sin(X)*2.6,Y=(W-0.72)*3.8;$.style.transform=`translate3d(${U.toFixed(2)}%, ${Y.toFixed(2)}%, 0)`}this.ambientSparkles.rotation.y=Q*0.016;let Z=this.theme==="galaxy"||this.theme==="night";if(this.shootingStars.forEach((X)=>{if(!Z){X.mat.opacity=0;return}if(X.timer-=J,X.timer<=0){let W=(Math.random()-0.5)*1.8;X.start.set(Math.sin(W)*26,6+Math.random()*14,-22-Math.random()*16),X.dir.set(14+Math.random()*8,-4-Math.random()*4,(Math.random()-0.5)*4),X.mesh.position.copy(X.start),X.mesh.lookAt(X.start.clone().add(X.dir)),X.mesh.rotateY(Math.PI/2),X.timer=4.5+Math.random()*5.5,X.age=0}if(X.age!==void 0&&X.age<X.duration){X.age+=J;let W=X.age/X.duration;X.mesh.position.copy(X.start).addScaledVector(X.dir,W),X.mat.opacity=Math.sin(W*Math.PI)*0.92}else X.mat.opacity=0}),Object.values(this.tokenMeshes).forEach((X)=>{if(X.children.forEach((U)=>{if(U.userData.spin)U.rotation.y=Q*2.2}),!X.visible||this.isPlayerHopping(X.userData.playerId))return;let W=X.userData.basePos;if(X.userData.inJail&&W){let U=Q*3.4+(X.userData.playerId||0)*1.7;X.position.x=W.x+Math.sin(U)*0.06,X.position.z=W.z+Math.cos(U*0.7)*0.04,X.position.y=j0+Math.max(0,Math.sin(U*2.2))*0.075,X.rotation.z=Math.sin(U*2.2)*0.14,X.rotation.y=Math.sin(U*0.8)*0.55}else if(X.userData.playerId===this.activePlayerId&&W)X.position.y=j0+(Math.sin(Q*3.8)*0.5+0.5)*0.07,X.rotation.z=Math.sin(Q*2.1)*0.045;else if(W)X.position.y=j0,X.rotation.z*=0.85}),this.activeHalo.visible){let X=1+Math.sin(Q*5)*0.12;if(this.activeHalo.scale.set(X,X,1),this.activePlayerId!==null&&this.tokenMeshes[this.activePlayerId]){let W=this.tokenMeshes[this.activePlayerId].position;this.activeHalo.position.set(W.x,j0+0.028,W.z)}}if(this.jailAnim&&this.jailCage){let X=this.jailAnim;X.elapsed+=J;let W=Math.min(1,X.elapsed/X.duration);if(X.mode==="slam"){let U=W<0.72?Math.pow(W/0.72,2.2):1-Math.sin((W-0.72)/0.28*Math.PI)*0.08;if(this.jailCage.position.set(this.jailBasePos.x,c6.lerp(j0+4.4,j0,U),this.jailBasePos.z),W>=0.72&&!X.impacted)X.impacted=!0,this.spawnShockwave(this.jailBasePos,16347926,2.8),this.spawnBurst(new C(this.jailBasePos.x,j0+0.2,this.jailBasePos.z),16347926,18);if(W>=1)this.jailCage.position.copy(this.jailBasePos),this.jailAnim=null}else if(X.mode==="shake"){let U=1-W;if(this.jailCage.position.x=this.jailBasePos.x+Math.sin(W*Math.PI*12)*0.09*U,this.jailCage.rotation.z=Math.sin(W*Math.PI*12)*0.08*U,W>=1)this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}else if(X.mode==="lift"){let U=W*W;if(this.jailCage.position.y=j0+U*5.2,this.jailCage.rotation.y=U*1.4,W>=1)this.jailCage.visible=!1,this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}}if(this.jailSirenTimer>0&&this.jailSirenGroup){this.jailSirenTimer=Math.max(0,this.jailSirenTimer-J),this.jailSirenGroup.rotation.y=Q*9;let X=Math.sin(Q*22)>0;if(this.jailSirenLightR.intensity=X?3.8:0.3,this.jailSirenLightB.intensity=X?0.3:3.8,this.jailSirenTimer<=0)this.jailSirenLightR.intensity=0,this.jailSirenLightB.intensity=0,this.jailSirenGroup.visible=!1}if(this.clubPartyAnim&&this.clubSpotlightGroup){this.clubPartyAnim.elapsed+=J;let X=Math.min(1,this.clubPartyAnim.elapsed/this.clubPartyAnim.duration),W=X<0.15?X/0.15:X>0.8?(1-X)/0.2:1;if(this.clubBeamMat1.opacity=W*0.34,this.clubBeamMat2.opacity=W*0.34,this.clubBeam1.rotation.z=Math.sin(Q*5.2)*0.42,this.clubBeam1.rotation.x=Math.cos(Q*3.8)*0.28,this.clubBeam2.rotation.z=-Math.sin(Q*5.2+0.8)*0.42,this.clubBeam2.rotation.x=-Math.cos(Q*3.8+0.8)*0.28,X>=1)this.clubSpotlightGroup.visible=!1,this.clubPartyAnim=null}if(this.cardAnim){let X=this.cardAnim;X.elapsed+=J;let W=Math.min(1,X.elapsed/X.duration),U=1-Math.pow(1-W,3);X.mesh.position.set(c6.lerp(X.start.x,0,U),j0+0.3+Math.sin(W*Math.PI*0.82)*3.8,c6.lerp(X.start.z,1.4,U)),X.mesh.rotation.y=U*Math.PI*3,X.mesh.rotation.x=U*Math.PI*0.45;let Y=1+U*0.9;if(X.mesh.scale.set(Y,Y,Y),W>=1){this.scene.remove(X.mesh),X.mesh.geometry.dispose(),X.mesh.material.dispose();let q=X.onDone;if(this.cardAnim=null,q)q()}}for(let X=this.shockwaves.length-1;X>=0;X--){let W=this.shockwaves[X];W.elapsed+=J;let U=Math.min(1,W.elapsed/W.duration),q=0.7+(1-Math.pow(1-U,2.5))*W.maxScale;if(W.mesh.scale.set(q,q,1),W.mesh.material.opacity=(1-U)*0.85,U>=1)this.scene.remove(W.mesh),W.mesh.geometry.dispose(),W.mesh.material.dispose(),this.shockwaves.splice(X,1)}for(let X=this.tileBounces.length-1;X>=0;X--){let W=this.tileBounces[X];if(W.elapsed+=J,W.elapsed<0)continue;let U=Math.min(1,W.elapsed/W.duration);if(W.mesh.position.y=W.baseY+Math.sin(U*Math.PI)*0.24,U>=1)W.mesh.position.y=W.baseY,this.tileBounces.splice(X,1)}for(let X=this.tileFlips.length-1;X>=0;X--){let W=this.tileFlips[X];W.elapsed+=J;let U=Math.min(1,W.elapsed/W.duration);if(W.mesh.position.y=W.baseY+Math.sin(U*Math.PI)*0.42,W.mesh.rotation.x=W.baseRotX+Math.sin(U*Math.PI)*0.55,U>=1)W.mesh.position.y=W.baseY,W.mesh.rotation.x=W.baseRotX,this.tileFlips.splice(X,1)}for(let X=this.bankruptAnims.length-1;X>=0;X--){let W=this.bankruptAnims[X];W.elapsed+=J;let U=Math.min(1,W.elapsed/W.duration);W.mesh.position.y=W.startY+Math.sin(U*Math.PI*0.6)*0.9-U*0.25,W.mesh.rotation.y+=J*16;let Y=Math.max(0.01,1-U*U);if(W.mesh.scale.set(Y,Y,Y),U>=1)W.mesh.visible=!1,W.mesh.scale.set(1,1,1),this.bankruptAnims.splice(X,1)}for(let X=this.flyingBills.length-1;X>=0;X--){let W=this.flyingBills[X];if(W.elapsed+=J,W.elapsed<0)continue;W.mesh.visible=!0;let U=Math.min(1,W.elapsed/W.duration),Y=U<0.5?2*U*U:1-Math.pow(-2*U+2,2)/2;if(W.mesh.position.lerpVectors(W.start,W.end,Y),W.mesh.position.y+=Math.sin(U*Math.PI)*W.peak,W.mesh.rotation.x+=W.spinX*J,W.mesh.rotation.y+=W.spinY*J,W.mesh.rotation.z+=W.spinZ*J,U>=1)this.scene.remove(W.mesh),W.mesh.material.dispose(),this.flyingBills.splice(X,1)}for(let X=this.flyingCoins.length-1;X>=0;X--){let W=this.flyingCoins[X];if(W.life+=J,W.vel.y-=10.5*J,W.mesh.position.addScaledVector(W.vel,J),W.mesh.rotation.x+=12*J,W.mesh.rotation.z+=7*J,W.mesh.position.y<j0+0.04)W.mesh.position.y=j0+0.04,W.vel.y*=-0.45,W.vel.x*=0.72,W.vel.z*=0.72;if(W.life>=W.maxLife)this.scene.remove(W.mesh),W.mesh.material.dispose(),this.flyingCoins.splice(X,1)}if(this.diceAnim){let X=this.diceAnim;X.elapsed+=J;let W=Math.min(1,X.elapsed/X.duration),U=1-Math.pow(1-W,2.6),Y=W<0.52?Math.sin(W/0.52*Math.PI)*2.15:W<0.8?Math.sin((W-0.52)/0.28*Math.PI)*0.68:Math.sin((W-0.8)/0.2*Math.PI)*0.16;if([0,1].forEach((q)=>{let N=this.diceMeshes[q];N.position.lerpVectors(X.starts[q],X.targets[q].pos,U),N.position.y=X.targets[q].pos.y+Y;let H=this.getEulerForDieFace(X.targets[q].num,X.targets[q].yaw);if(W<0.74){let G=(1-W)*9.5;N.rotation.set(X.startRots[q].x+G,X.startRots[q].y+G*1.2,X.startRots[q].z+G*0.75,"YXZ")}else{let G=(W-0.74)/0.26;N.rotation.x=c6.lerp(N.rotation.x,H.x,G),N.rotation.y=c6.lerp(N.rotation.y,H.y,G),N.rotation.z=c6.lerp(N.rotation.z,H.z,G)}}),W>=1){[0,1].forEach((N)=>{this.diceMeshes[N].position.copy(X.targets[N].pos),this.diceMeshes[N].rotation.copy(this.getEulerForDieFace(X.targets[N].num,X.targets[N].yaw))});let q=X.onComplete;if(this.diceAnim=null,q)q()}}for(let X=this.hopAnims.length-1;X>=0;X--){let W=this.hopAnims[X];W.elapsed+=J;let U=Math.min(1,W.elapsed/W.duration),Y=U<0.5?2*U*U:1-Math.pow(-2*U+2,2)/2;if(W.mesh.position.lerpVectors(W.start,W.end,Y),W.mesh.position.y=j0+Math.sin(U*Math.PI)*W.peak,W.dirYaw!==void 0)W.mesh.rotation.y=W.dirYaw;W.mesh.rotation.x=Math.sin(U*Math.PI)*0.16;let q=1+Math.sin(U*Math.PI)*0.11;if(W.mesh.scale.set(1/Math.sqrt(q),q,1/Math.sqrt(q)),U>=1){if(W.mesh.position.copy(W.end),W.mesh.rotation.x=0,W.mesh.scale.set(1,1,1),this.spawnShockwave(W.end,16777215,1.05),this.hopAnims.splice(X,1),W.onDone)W.onDone()}}for(let X=this.dropAnims.length-1;X>=0;X--){let W=this.dropAnims[X];W.elapsed+=J;let U=Math.min(1,W.elapsed/W.duration),Y=1-Math.abs(Math.cos(U*Math.PI*1.5))*(1-U);if(W.obj.position.y=c6.lerp(W.startY,W.endY,Y),U>=1)W.obj.position.y=W.endY,this.dropAnims.splice(X,1)}for(let X=this.particles.length-1;X>=0;X--){let W=this.particles[X];if(W.life+=J,W.vel.y-=9.5*J,W.mesh.position.addScaledVector(W.vel,J),W.mesh.rotation.x+=5*J,W.mesh.rotation.y+=4*J,W.mesh.position.y<j0)W.mesh.position.y=j0,W.vel.y*=-0.35;if(W.life>=W.maxLife)this.scene.remove(W.mesh),W.mesh.material.dispose(),this.particles.splice(X,1)}let K=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&(K>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var F8={dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/></svg>',deeds:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="4" y="5" width="12" height="16" rx="2"/><path d="M8 5V3.5A1.5 1.5 0 0 1 9.5 2h9A1.5 1.5 0 0 1 20 3.5v13a1.5 1.5 0 0 1-1.5 1.5H16"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="14" x2="13" y2="14"/></svg>',trade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M7 10H20l-3.5-3.5"/><path d="M17 14H4l3.5 3.5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polyline points="20 6 9 17 4 12"/></svg>',arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',board:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',soundOn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',soundOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',house:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M12 3L2 11h3v9h14v-9h3L12 3z"/></svg>',hotel:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M3 21V7l9-4 9 4v14H3zm5-9v2h2v-2H8zm6 0v2h2v-2h-2zm-6 4v2h2v-2H8zm6 0v2h2v-2h-2z"/></svg>',jail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="1.5"/><line x1="8" y1="4" x2="8" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="16" y1="4" x2="16" y2="20"/></svg>',bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="12 2 2 7 22 7 12 2"/><line x1="5" y1="11" x2="5" y2="18"/><line x1="10" y1="11" x2="10" y2="18"/><line x1="14" y1="11" x2="14" y2="18"/><line x1="19" y1="11" x2="19" y2="18"/><line x1="2" y1="21" x2="22" y2="21"/></svg>',station:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="8"/><path d="M12 4a12 12 0 0 0 0 16"/><path d="M12 4a12 12 0 0 1 0 16"/><line x1="4" y1="12" x2="20" y2="12"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z"/></svg>',park:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M12 22v-7"/><path d="M12 3L6 11h4l-3 5h10l-3-5h4L12 3z"/></svg>',star:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',question:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="18.5" r="0.8" fill="currentColor"/></svg>',chest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12h18"/><path d="M7 8V6a5 5 0 0 1 10 0v2"/><rect x="10.5" y="10.5" width="3" height="3.5" rx="0.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>',ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z"/><line x1="9" y1="5" x2="9" y2="19" stroke-dasharray="2 2"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/></svg>',backdrop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="M21 15l-5-4.5L7 20"/></svg>',chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mp-ico-sm"><polyline points="6 9 12 15 18 9"/></svg>',warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M10.3 3.6L1.8 18.4A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.6L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13.5"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>',monopolyM:'<svg viewBox="0 0 26 20" fill="none" class="mp-m-ico"><path d="M4.5 17.5V3.5L13 13.5L21.5 3.5V17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="2" y1="9.2" x2="24" y2="9.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="2" y1="13" x2="24" y2="13" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',dualDice:'<svg viewBox="0 0 46 24" fill="none" class="mp-dual-dice"><g transform="translate(2,2)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="5.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/><circle cx="5.5" cy="14.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="14.5" r="1.4" fill="#334155"/></g><g transform="translate(23,1) rotate(10 10 10)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="6" cy="7" r="1.4" fill="#334155"/><circle cx="13" cy="14" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/></g></svg>',miniJailCard:'<svg viewBox="0 0 18 12" fill="none" class="mp-jail-slot-svg"><rect x="1" y="1" width="16" height="10" rx="1.8" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.16"/><line x1="4.5" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><polyline points="9 3.6 11.6 6 9 8.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'},nU={olive:'<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="13.2" rx="6.2" ry="7.6" transform="rotate(-18 12 13.2)"/><circle cx="14.2" cy="7.3" r="2.2" fill="#dc2626"/><path d="M12 4.5c2-2 5-2 6.5-.5-1.5 1.8-4 2.2-6.5.5z" fill="#bbf7d0"/></svg>',disco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.22"/><line x1="4.5" y1="12" x2="19.5" y2="12"/><line x1="5.8" y1="8.2" x2="18.2" y2="8.2"/><line x1="5.8" y1="15.8" x2="18.2" y2="15.8"/><ellipse cx="12" cy="12" rx="3.8" ry="8"/></svg>',car:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 14.5l1.6-4.4A2.2 2.2 0 0 1 7.7 8.7h8.6a2.2 2.2 0 0 1 2.1 1.4l1.6 4.4V18a1 1 0 0 1-1 1h-1.6a1.5 1.5 0 0 1-3 0H9.6a1.5 1.5 0 0 1-3 0H5a1 1 0 0 1-1-1v-3.5zm3.4-3.7l-.9 2.7h11l-.9-2.7H7.4z"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18l1.2-10-5.4 4.2L12 5l-4.8 7.2L1.8 8 3 18zm1 2.5h16v-1.5H4v1.5z"/></svg>',guitar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.8 3.2l2 2-1.8 1.8-1-1-3.9 3.9c.9 1.6.7 3.7-.7 5.1-1.3 1.3-3.1 1.6-4.6 1l-1.5 1.5c.8 1.6.5 3.6-.9 5-1.7 1.7-4.5 1.7-6.2 0s-1.7-4.5 0-6.2c1.4-1.4 3.4-1.7 5-.9l1.5-1.5c-.6-1.5-.3-3.3 1-4.6 1.4-1.4 3.5-1.6 5.1-.7l3.9-3.9-1-1 1.8-1.8z"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 5a3 3 0 0 1 6 0v1h1.5A3.5 3.5 0 0 1 20 9.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9.5A3.5 3.5 0 0 1 7.5 6H9V5zm2 1h2V5a1 1 0 1 0-2 0v1zm-3.5 7v4h9v-4h-9z"/></svg>'};function F9(J){return nU[J]||nU.olive}function RX(J){return`<svg viewBox="0 0 24 24" class="mp-die-svg"><rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>${({1:[[12,12]],2:[[7,7],[17,17]],3:[[7,7],[12,12],[17,17]],4:[[7,7],[17,7],[7,17],[17,17]],5:[[7,7],[17,7],[12,12],[7,17],[17,17]],6:[[7,6.5],[17,6.5],[7,12],[17,12],[7,17.5],[17,17.5]]}[J]||[[12,12]]).map(([Z,K])=>`<circle cx="${Z}" cy="${K}" r="2.1" fill="${J===1?"#dc2626":"#17202e"}"/>`).join("")}</svg>`}var L7=!0,h6=!1,KJ=null,f$=null,j$=0;function JY(J=!1){if(!L7&&!J)return null;if(!KJ){let Q=window.AudioContext||window.webkitAudioContext;if(Q)KJ=new Q}if(KJ&&KJ.state==="suspended")KJ.resume();return KJ}function A8(J,Q=0.08,$="sine",Z=0.07,K=0){let X=JY();if(!X)return;try{let W=X.currentTime+K,U=X.createOscillator(),Y=X.createGain();U.type=$,U.frequency.setValueAtTime(J,W),Y.gain.setValueAtTime(Z,W),Y.gain.exponentialRampToValueAtTime(0.0008,W+Q),U.connect(Y),Y.connect(X.destination),U.start(W),U.stop(W+Q)}catch(W){}}var sU=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[293.66,349.23,440,523.25],[196,246.94,293.66,349.23]],iU=[523.25,659.25,587.33,493.88,440,523.25,587.33,659.25];function PX(){if(p$(),!h6)return;let J=()=>{if(!h6)return;if(L7){if(JY(!0)){let $=sU[Math.floor(j$/4)%sU.length];if(j$%4===0)$.forEach((K,X)=>A8(K*0.5,1.65,"sine",0.015,X*0.03));let Z=iU[j$%iU.length];A8(Z,0.34,"triangle",0.018,0.04)}}j$++};J(),f$=setInterval(J,680)}function p$(){if(f$)clearInterval(f$),f$=null}function YE(){[0.14,0.42,0.8,1.12,1.34].forEach((J,Q)=>{A8(210+Q*42+Math.random()*50,0.06,"triangle",0.085-Q*0.01,J)})}function qE(){A8(520,0.045,"triangle",0.055)}function I9(){A8(660,0.09,"sine",0.08,0),A8(990,0.14,"sine",0.08,0.08)}function QY(){A8(280,0.1,"sawtooth",0.05,0),A8(210,0.15,"sawtooth",0.05,0.09)}function NE(){A8(95,0.18,"sine",0.14,0),A8(110,0.16,"sine",0.12,0.18),A8(440,0.12,"triangle",0.06,0.18)}function GE(){for(let J=0;J<6;J++)A8(J%2===0?1180:1040,0.07,"square",0.045,J*0.07)}function HE(){GE(),A8(95,0.28,"sawtooth",0.14,0.36),A8(145,0.22,"square",0.08,0.38),A8(68,0.34,"triangle",0.16,0.4)}function FE(){[0,0.08,0.17,0.26,0.36].forEach((J,Q)=>{A8(320+Q%2*90,0.055,"square",0.05,J)})}function w9(){[523,659,784,1046].forEach((J,Q)=>A8(J,0.14,"triangle",0.085,Q*0.08))}function $Y(){[523,659,784,1046,1318].forEach((J,Q)=>A8(J,0.18,"triangle",0.09,Q*0.075))}function ZY(){A8(420,0.07,"sine",0.05,0),A8(680,0.11,"triangle",0.06,0.06)}function KY(){A8(340,0.07,"triangle",0.09,0),A8(510,0.12,"triangle",0.09,0.09)}function XY(){A8(150,0.11,"triangle",0.12,0),A8(110,0.14,"sine",0.1,0.05)}function EE(){A8(210,0.09,"sawtooth",0.07,0),A8(140,0.14,"sawtooth",0.07,0.07)}function WY(){A8(240,0.07,"triangle",0.12,0),A8(220,0.08,"triangle",0.12,0.14)}function DE(){[330,311,293,246].forEach((J,Q)=>A8(J,0.24,"sawtooth",0.07,Q*0.18))}var WJ={},R7={},c9={};function K6(J,Q,$="",Z=null,K=!1){let X=document.getElementById("mp-fx-layer");if(!X)return;let W=X.querySelector(".mp-splash-banner");if(W)W.remove();let U=document.createElement("div");if(U.className=`mp-splash-banner ${K?"jail":""}`,Z)U.style.setProperty("--splash-col",Z);U.innerHTML=`
    <div class="mp-splash-inner">
      ${K?'<div class="mp-splash-bars"></div>':""}
      <div class="mp-splash-kicker">${$0(J)}</div>
      <div class="mp-splash-title">${$0(Q)}</div>
      ${$?`<div class="mp-splash-sub">${$0($)}</div>`:""}
    </div>
  `,X.appendChild(U),setTimeout(()=>U.remove(),K?2550:2250)}function f8(J,Q,$="info"){let Z=document.getElementById("mp-fx-layer");if(!Z||!W0)return;let K=W0.projectToScreen(W0.getTileWorldPos(J)),X=document.createElement("div");X.className=`mp-float-pop ${$}`,X.textContent=Q,X.style.left=`${Math.max(80,Math.min(window.innerWidth-80,K.x))}px`,X.style.top=`${Math.max(90,Math.min(window.innerHeight-160,K.y))}px`,Z.appendChild(X),setTimeout(()=>X.remove(),1600)}function kE(J,Q){if(!Q)return;let $=document.querySelector(`.mp-plus-card[data-pid="${J}"]`);if(!$)return;let Z=document.createElement("div");Z.className=`mp-card-delta ${Q>0?"gain":"loss"}`,Z.textContent=`${Q>0?"+":"-"}ℳ ${Math.abs(Math.round(Q))}`,$.appendChild(Z),setTimeout(()=>Z.remove(),1400)}function m$(J,Q){if(Q.type!=="property")return;if(ZQ(J.id,Q.group)){let $=k6[Q.group],Z=A6(Q.group).map((K)=>K.id);$Y(),W0.celebrateMonopoly(Z,$.hex),K6("¡Monopolio completo!",$.name,`${J.name} ya puede construir casas 3D`,$.bg)}}var AX="monopoly_dh_save_v1",W0=null,S=null,v$=!1,LX=!1,O0=null,o0=null,a6=null,y$="auto",UY="day",CX=["brown","skyblue","pink","orange","red","yellow","green","darkblue","station","utility"],R6={count:3,startMoney:1500,players:[{name:"Tú",isBot:!1,tokenIdx:0,colorIdx:0},{name:"Carmen",isBot:!0,tokenIdx:1,colorIdx:1},{name:"Manolo",isBot:!0,tokenIdx:2,colorIdx:2},{name:"Lucía",isBot:!0,tokenIdx:3,colorIdx:3}]};function b$(J){for(let Q=J.length-1;Q>0;Q--){let $=Math.floor(Math.random()*(Q+1));[J[Q],J[$]]=[J[$],J[Q]]}return J}function $0(J){return String(J).replace(/[&<>"']/g,(Q)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q])}function l0(J){return`ℳ ${Math.round(J).toLocaleString("es-ES")}`}function $Q(J){return J&&J.isBot&&S&&S.options&&S.options.fastBots?2:1}function x6(J){return S&&S.options&&S.options.fastBots?Math.max(160,Math.round(J*0.48)):J}function VE(J,Q,$){let Z={};return Q8.forEach((X)=>{if(X.type==="property"||X.type==="station"||X.type==="utility")Z[X.id]={owner:null,houses:0,mortgaged:!1}}),{players:J.map((X,W)=>{let U=l9[X.tokenIdx]||l9[W%l9.length],Y=C9[X.colorIdx!==void 0?X.colorIdx:W%C9.length]||C9[0];return{id:W,name:X.name.trim()||`Jugador ${W+1}`,isBot:X.isBot,tokenIdx:X.tokenIdx,tokenId:U.id,tokenLabel:U.label,colorIdx:X.colorIdx!==void 0?X.colorIdx:W%C9.length,color:Y.color,hex:Y.hex,money:Q,pos:0,inJail:!1,jailTurns:0,jailCards:0,bankrupt:!1}}),props:Z,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:!!$.freeParkingPot,options:{freeParkingPot:!!$.freeParkingPot,auctions:!!$.auctions,botTrades:!!$.botTrades,autosave:!!$.autosave,fastBots:!!$.fastBots,music:!!$.music},lastBotTradeTurn:{},pot:0,chanceDeck:b$([...GX]),chestDeck:b$([...HX]),pendingDebt:null,log:[]}}function I8(){return S.players[S.turnIndex]}function P6(J){return Object.keys(S.props).map(Number).filter((Q)=>S.props[Q].owner===J).sort((Q,$)=>Q-$)}function A6(J){return Q8.filter((Q)=>Q.group===J)}function ZQ(J,Q){let $=A6(Q);return $.length>0&&$.every((Z)=>S.props[Z.id].owner===J)}function _X(J){return A6(J).some((Q)=>S.props[Q.id].mortgaged)}function KQ(J){return Q8.filter((Q)=>Q.type==="station"&&S.props[Q.id].owner===J&&!S.props[Q.id].mortgaged).length}function IX(J){return Q8.filter((Q)=>Q.type==="utility"&&S.props[Q.id].owner===J&&!S.props[Q.id].mortgaged).length}function YY(J,Q){let $=S.props[J.id];if(!$||$.owner===null||$.mortgaged)return 0;if(J.type==="station")return SU[KQ($.owner)]||50;if(J.type==="utility")return Q*(IX($.owner)>=2?10:4);if(J.type==="property"){if($.houses>0)return J.rents[$.houses];let Z=J.rents[0];return ZQ($.owner,J.group)&&!_X(J.group)?Z*2:Z}return 0}function u$(J,Q){let $=Q8[Q];if($.type!=="property")return!1;let Z=S.props[Q];if(Z.owner!==J||Z.mortgaged||Z.houses>=5)return!1;if(!ZQ(J,$.group)||_X($.group))return!1;if(S.players[J].money<$.houseCost)return!1;let K=Math.min(...A6($.group).map((X)=>S.props[X.id].houses));return Z.houses===K}function d$(J,Q){let $=Q8[Q];if($.type!=="property")return!1;let Z=S.props[Q];if(Z.owner!==J||Z.houses<=0)return!1;let K=Math.max(...A6($.group).map((X)=>S.props[X.id].houses));return Z.houses===K}function l$(J,Q){let $=Q8[Q],Z=S.props[Q];if(!Z||Z.owner!==J||Z.mortgaged)return!1;if($.type==="property"&&A6($.group).some((K)=>S.props[K.id].houses>0))return!1;return!0}function U8(J,Q){if(S.log.unshift({tag:J,html:Q}),S.log.length>70)S.log.pop()}function l8(J){document.getElementById("hud-banner").innerHTML=J}function zE(J){return CX.map((Q)=>{let $=k6[Q],Z=Q==="station"?"#111827":Q==="utility"?"#475569":$.bg;return`<div class="mp-plus-col">${A6(Q).map((W)=>{let U=S.props[W.id],Y=U.owner===J.id,q=["mp-plus-deed",Y?"owned":"",Y&&U.mortgaged?"mortgaged":"",Y&&U.houses===5?"has-hotel":Y&&U.houses>0?"has-houses":""].filter(Boolean).join(" "),N=Y&&U.houses>0?` data-build="${U.houses===5?"H":U.houses}"`:"";if(Y)return`<button type="button" class="${q}"${N} style="--g-color:${Z}" title="${$0(W.name)} (${l0(W.price)})" onclick="event.stopPropagation(); window.app.inspect(${W.id});"></button>`;return`<span class="${q}" title="${$0(W.name)}"></span>`}).join("")}</div>`}).join("")}function RE(J,Q,$){let Z=R7[J]!==void 0?R7[J]:$;if(c9[J])cancelAnimationFrame(c9[J]),delete c9[J];if(Math.round(Z)===Math.round($)){R7[J]=$,Q.textContent=String(Math.round($));return}let K=performance.now(),X=420,W=(U)=>{let Y=Math.min(1,(U-K)/X),q=1-Math.pow(1-Y,3),N=Z+($-Z)*q;if(R7[J]=N,Q.textContent=String(Math.round(N)),Y<1)c9[J]=requestAnimationFrame(W);else R7[J]=$,Q.textContent=String(Math.round($)),delete c9[J]};c9[J]=requestAnimationFrame(W)}function wX(){let J=document.getElementById("players-list-desktop");if(!J||!S)return;R7={},Object.values(c9).forEach((Q)=>cancelAnimationFrame(Q)),c9={},J.innerHTML=S.players.map((Q)=>`
    <div class="mp-plus-card" data-pid="${Q.id}" style="--p-color:${Q.color}">
      <div class="mp-plus-turn-bar"></div>
      <div class="mp-plus-name-bar">
        <span class="mp-plus-token">${F9(Q.tokenId)}</span>
        <span class="mp-plus-name">${$0(Q.name)}</span>
        <span class="mp-plus-mini-tag jail hidden" data-role="jail-tag">IES</span>
        <span class="mp-plus-mini-tag hidden" data-role="ko-tag">KO</span>
      </div>
      <div class="mp-plus-cash-bar">
        <span class="mp-plus-money">${F8.monopolyM}<span data-role="cash-num">${Math.round(Q.money)}</span></span>
        <span class="mp-plus-jail-slots" data-role="jail-slots"></span>
      </div>
      <div class="mp-plus-grid" data-role="prop-grid"></div>
    </div>
  `).join(""),S.players.forEach((Q)=>{R7[Q.id]=Q.money;let $=J.querySelector(`.mp-plus-card[data-pid="${Q.id}"]`);if(!$)return;$.addEventListener("click",()=>{if(!S)return;let K=I8(),X=S.players[Q.id],W=!K.isBot&&!X.bankrupt&&X.id!==K.id&&S.phase!=="MOVING"&&S.phase!=="GAME_OVER";if(X.id===K.id&&!K.isBot)LY();else if(W)MY(X.id);else wY(!0)});let Z=$.querySelector(".mp-plus-turn-bar");if(Z)Z.addEventListener("click",(K)=>{if(!S)return;let X=I8();if(X.id===Q.id&&!X.isBot&&S.phase==="PRE_ROLL")K.stopPropagation(),qY()})})}function LE(){let J=document.getElementById("players-list-desktop");if(!J||!S)return;if(J.children.length!==S.players.length)wX();let Q=I8();S.players.forEach(($)=>{let Z=J.querySelector(`.mp-plus-card[data-pid="${$.id}"]`);if(!Z)return;let K=$.id===S.turnIndex&&!$.bankrupt,X=K&&!$.isBot&&S.phase==="PRE_ROLL",W=!Q.isBot&&!$.bankrupt&&$.id!==Q.id&&S.phase!=="MOVING"&&S.phase!=="GAME_OVER";Z.classList.toggle("is-active",K),Z.classList.toggle("is-bankrupt",!!$.bankrupt),Z.style.setProperty("--p-color",$.color),Z.title=$.id===Q.id&&!Q.isBot?"Abrir tus propiedades":W?`Negociar con ${$.name}`:`Ver estado de ${$.name}`;let U=Z.querySelector(".mp-plus-turn-bar");if(U){let F=$.inJail?"jail":"dice";if(U.dataset.mode!==F)U.dataset.mode=F,U.innerHTML=$.inJail?`<span class="mp-plus-turn-jail">${F8.jail}<span>IES</span></span>`:F8.dualDice;U.title=X?"Tirar dados":""}let Y=Z.querySelector('[data-role="jail-tag"]');if(Y)Y.classList.toggle("hidden",!($.inJail&&!K));let q=Z.querySelector('[data-role="ko-tag"]');if(q)q.classList.toggle("hidden",!$.bankrupt);let N=Z.querySelector('[data-role="cash-num"]');if(N)RE($.id,N,$.money);let H=Z.querySelector('[data-role="jail-slots"]');if(H&&H.dataset.cards!==String($.jailCards)){H.dataset.cards=String($.jailCards),H.title=`Justificantes IES Gonzalo Nazareno: ${$.jailCards}`;let F=F8.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${$.jailCards>=1?"owned":""}`),V=F8.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${$.jailCards>=2?"owned":""}`);H.innerHTML=F+V}let G=Z.querySelector('[data-role="prop-grid"]');if(G){let F=zE($);if(G.dataset.hash!==F)G.dataset.hash=F,G.innerHTML=F}})}var OE={brown:"Marrón",skyblue:"Celeste",pink:"Rosa",orange:"Naranja",red:"Rojo",yellow:"Amarillo",green:"Verde",darkblue:"Azul",station:"VIP (3)",utility:"Serv."},ME={COMPRA:"#169847",ALQUILER:"#d97706",DADOS:"#334155",SUERTE:"#ea580c",CAJA:"#1d4ed8",IES:"#dc2626",TRATO:"#7c3aed",SALIDA:"#ca8a04",BOTE:"#15803d",VALME:"#db2777",OBRA:"#0f766e",TASA:"#b91c1c",BANCA:"#0369a1",KO:"#991b1b",INICIO:"#dc1f26"};function BX(J){let Q=S.players[J];if(!Q||Q.bankrupt)return 0;let $=Q.money;return P6(J).forEach((Z)=>{let K=Q8[Z],X=S.props[Z];if($+=X.mortgaged?Math.floor(K.price/2):K.price,K.type==="property"&&X.houses>0)$+=X.houses*K.houseCost}),$}function BE(J,Q){let $=J.id===S.turnIndex&&!J.bankrupt,Z=I8(),K=P6(J.id),X=BX(J.id),W=K.filter((N)=>Q8[N].type==="station").length,U=!Z.isBot&&!Z.bankrupt&&S.phase!=="MOVING"&&S.phase!=="GAME_OVER",Y=CX.map((N)=>{let H=k6[N],G=A6(N),V=G.filter((D)=>S.props[D.id].owner===J.id).length===G.length&&N!=="utility",L=G.map((D)=>{let E=S.props[D.id],M=E.owner===J.id,B=["mp-matrix-slot",M?"owned":"",M&&E.mortgaged?"mortgaged":"",M&&E.houses===5?"has-hotel":M&&E.houses>0?"has-houses":""].filter(Boolean).join(" ");if(M)return`<button type="button" class="${B}" style="background:${H.bg}" title="${$0(D.name)} (${l0(D.price)})" onclick="event.stopPropagation(); window.app.inspect(${D.id});"></button>`;return`<span class="${B}" title="${$0(D.name)}"></span>`}).join("");return`
      <div class="mp-matrix-group ${V?"complete":""}" style="border-top:3px solid ${H.bg};">
        <div class="mp-matrix-slots">${L}</div>
        <div class="mp-matrix-lbl">${OE[N]}</div>
      </div>
    `}).join(""),q="";if(!J.bankrupt)if(J.id===Z.id&&!Z.isBot)q=`
        <button type="button" ${U?"":"disabled"} onclick="window.app.toggleDrawer(false); window.app.openProps();" class="mp-btn mp-btn-green mp-btn-sm">
          ${F8.deeds} <span>Mis propiedades (${K.length})</span>
        </button>
      `;else if(U&&J.id!==Z.id)q=`
        <button type="button" onclick="window.app.toggleDrawer(false); window.app.openTrade(${J.id});" class="mp-btn mp-btn-ivory mp-btn-sm">
          ${F8.trade} <span>Negociar con ${$0(J.name)}</span>
        </button>
      `;else q=`
        <div style="font-size:11px;font-weight:700;color:#64748b;text-align:center;width:100%;padding:4px 0;">
          ${J.isBot?"Controlado por la CPU":"Esperando su turno"}
        </div>
      `;else q='<div style="font-size:11px;font-weight:900;color:#dc2626;text-align:center;width:100%;padding:4px 0;text-transform:uppercase;">En bancarrota</div>';return`
    <div class="mp-hero-card ${$?"is-active":""} ${J.bankrupt?"is-bankrupt":""}">
      <div class="mp-hero-banner" style="background:${J.color}">
        <div class="mp-hero-coin">${F9(J.tokenId)}</div>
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
          <span class="mp-fin-val cash">${l0(J.money)}</span>
        </div>
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Patrimonio</span>
          <span class="mp-fin-val worth">${l0(X)}</span>
        </div>
      </div>

      <div class="mp-hero-status">
        <span class="mp-hero-status-loc">Casilla: <b>${$0(Q8[J.pos].name)}</b></span>
        <span style="white-space:nowrap;">${W>0?`VIP ${W}/3 · `:""}${K.length} prop.</span>
      </div>

      <div class="mp-matrix-wrap">
        <div class="mp-matrix-head">
          <span>Mapa de Escrituras</span>
          <span>Toca para ver</span>
        </div>
        <div class="mp-matrix-grid">${Y}</div>
      </div>

      <div class="mp-hero-actions">${q}</div>
    </div>
  `}function H8(){if(!S)return;let J=I8();if(document.documentElement.style.setProperty("--turn-color",J.color),W0)W0.syncPlayers(S.players,J.id),W0.syncProperties(S.props,S.players);let Q=document.getElementById("hud-pot");if(S.freeParkingPot)Q.classList.remove("hidden"),Q.innerHTML=`${F8.park} <span>Alquería · ${l0(S.pot)}</span>`;else Q.classList.add("hidden");document.getElementById("hud-dice").innerHTML=`
    ${RX(S.dice[0])}
    ${RX(S.dice[1])}
    <span style="margin-left:2px;">= ${S.dice[0]+S.dice[1]}</span>
  `,LE(),S.players.forEach((M)=>{let B=WJ[M.id];if(B!==void 0&&B!==M.money)kE(M.id,M.money-B);WJ[M.id]=M.money});let $=[...S.players].sort((M,B)=>BX(B.id)-BX(M.id)),Z={};$.forEach((M,B)=>{Z[M.id]=B+1}),document.getElementById("players-list-mobile").innerHTML=S.players.map((M)=>BE(M,Z[M.id])).join("");let K=document.getElementById("active-player-chip");if(K)K.innerHTML=`
      <div class="mp-token-medallion" style="background:${J.color}">
        ${F9(J.tokenId)}
      </div>
      <span class="mp-active-chip-name">${$0(J.name)}</span>
      <span class="mp-active-chip-cash">${l0(J.money)}</span>
    `;let X=P6(J.id).length,W=document.getElementById("btn-props-count");if(W)W.textContent=String(X);let U=!J.isBot&&!J.bankrupt&&S.phase!=="GAME_OVER",Y=document.getElementById("btn-roll"),q=document.getElementById("btn-roll-label"),N=document.getElementById("btn-end-turn");Y.classList.toggle("hidden",!(U&&S.phase==="PRE_ROLL")),q.textContent=J.inJail?"Tirar dobles":"Tirar dados",N.classList.toggle("hidden",!(U&&S.phase==="POST_ROLL"));let H=U&&S.phase!=="MOVING";document.getElementById("btn-props").disabled=!H,document.getElementById("btn-trade").disabled=!H;let G=document.getElementById("jail-bar"),F=U&&S.phase==="PRE_ROLL"&&J.inJail;if(G.classList.toggle("hidden",!F),F)document.getElementById("jail-status-txt").innerHTML=`${F8.jail} <span>IES Gonzalo Nazareno · Intento ${J.jailTurns+1} de 3</span>`,document.getElementById("btn-jail-pay").disabled=J.money<50,document.getElementById("btn-jail-card").classList.toggle("hidden",J.jailCards<=0);let V=document.getElementById("debt-bar"),L=U&&S.phase==="DEBT"&&S.pendingDebt;if(V.classList.toggle("hidden",!L),L)document.getElementById("debt-txt").innerHTML=`${F8.warning} <span>Deuda pendiente: ${l0(S.pendingDebt.amount)} (${$0(S.pendingDebt.reason)})</span>`,document.getElementById("btn-pay-debt").disabled=J.money<S.pendingDebt.amount;let D=document.getElementById("ov-log-count");if(D)D.textContent=String(S.log.length);let E=S.log.slice(0,50).map((M)=>{return`
      <div class="mp-chron-item">
        <span class="mp-chron-badge" style="background:${ME[M.tag]||"#334155"}">${$0(M.tag)}</span>
        <span class="mp-chron-text">${M.html}</span>
      </div>
    `}).join("");document.getElementById("event-log-desktop").innerHTML=E,document.getElementById("event-log-mobile").innerHTML=E}function qY(){if(!S||S.phase!=="PRE_ROLL")return;let J=I8();if(J.isBot||J.bankrupt)return;NY()}function NY(){let J=I8();S.phase="MOVING";let Q=1+Math.floor(Math.random()*6),$=1+Math.floor(Math.random()*6),Z=$Q(J);H8(),l8(`<b>${$0(J.name)}</b> lanza los dados...`),YE(),W0.rollDice3D(Q,$,()=>{S.dice=[Q,$],H8(),l8(`<b>${$0(J.name)}</b> saca <b>${Q} + ${$} = ${Q+$}</b>${Q===$?" (¡Dobles!)":""}`),setTimeout(()=>PE(Q,$),J.isBot?x6(450):450)},Math.floor(J.pos/10),Z)}function PE(J,Q){let $=I8(),Z=J+Q,K=J===Q;if($.inJail)if(K){$.inJail=!1,$.jailTurns=0,S.doublesCount=0;let X=S.players.some((W)=>!W.bankrupt&&W.inJail);w9(),W0.triggerJailEscape(X),K6("IES Gonzalo Nazareno","¡LIBRE CON DOBLES!",`${$.name} saca ${J}+${Q} y sale de Jefatura`,$.color),f8(10,"¡LIBRE!","gain"),U8("IES",`<b>${$0($.name)}</b> saca dobles (${J}+${Q}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),l8(`¡Dobles (${J}+${Q})! <b>${$0($.name)}</b> sale del Gonzalo Nazareno.`),OX($,Z,!1);return}else if($.jailTurns++,$.jailTurns>=3){$.inJail=!1,$.jailTurns=0;let X=S.players.some((W)=>!W.bankrupt&&W.inJail);w9(),W0.triggerJailEscape(X),K6("IES Gonzalo Nazareno","FIANZA PAGADA",`${$.name} paga ℳ 50 y sale libre`,$.color),U8("IES",`<b>${$0($.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga ℳ 50 y sale (${J}+${Q}).`),XJ($,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!$.bankrupt)OX($,Z,!1)});return}else{FE(),W0.triggerJailShake(),f8(10,`¡CASTIGADO! (${$.jailTurns}/3)`,"loss"),U8("IES",`<b>${$0($.name)}</b> saca ${J}+${Q} y continúa en el <b>Gonzalo Nazareno</b> (${$.jailTurns}/3).`),l8(`${J}+${Q}: <b>${$0($.name)}</b> sigue en Jefatura.`),S.phase="POST_ROLL",H8(),x$();return}if(K){if(S.doublesCount++,S.doublesCount>=3){U8("IES",`<b>${$0($.name)}</b> saca 3 dobles seguidos. Directo al <b>IES Gonzalo Nazareno</b>.`),TX($),S.phase="POST_ROLL",H8(),x$();return}K6("¡DOBLES!",`${J} + ${Q} = ${Z}`,`${$.name} tira otra vez al terminar`,$.color),f8($.pos,"¡DOBLES!","info")}else S.doublesCount=0;U8("DADOS",`<b>${$0($.name)}</b> saca <b>${J} + ${Q} = ${Z}</b>${K?" (Dobles)":""}.`),l8(`<b>${$0($.name)}</b> avanza ${Z} casillas...`),OX($,Z,K)}function OX(J,Q,$){let Z=Q,K=$Q(J),X=()=>{if(Z<=0){setTimeout(()=>SX(J,$),J.isBot?x6(260):260);return}if(Z--,J.pos=(J.pos+1)%40,qE(),J.pos===0)J.money+=200,I9(),W0.spawnCoinFountain(0,16),W0.spawnMoneyTransfer(new C(0,0.5,0),W0.getTileWorldPos(0),6,2278750),f8(0,"+ℳ 200","gain"),U8("SALIDA",`<b>${$0(J.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+ℳ 200</b>.`);let W=S.players.filter((U)=>!U.bankrupt&&U.id!==J.id&&U.pos===J.pos&&!U.inJail).length;W0.animateTokenStep(J.id,J.pos,!1,W,()=>{if(H8(),Z>0)setTimeout(X,Math.round(75/K));else X()},!1,K)};X()}function AE(J,Q,$=!0,Z=!1){let K=$Q(J);if($&&Q<J.pos)J.money+=200,I9(),W0.spawnCoinFountain(0,14),f8(0,"+ℳ 200","gain"),U8("SALIDA",`<b>${$0(J.name)}</b> pasa por la Salida y cobra <b>+ℳ 200</b>.`);J.pos=Q,W0.animateTokenStep(J.id,Q,!1,0,()=>{H8(),setTimeout(()=>SX(J,Z),J.isBot?x6(260):260)},!0,K)}function TX(J){HE(),J.pos=10,J.inJail=!0,J.jailTurns=0,S.doublesCount=0,K6("IES Gonzalo Nazareno","¡A JEFATURA!",`${J.name} va directo a la cárcel`,"#dc2626",!0),l8(`Suena el timbre: <b>${$0(J.name)}</b> va directo al IES Gonzalo Nazareno.`),W0.animateTokenStep(J.id,10,!0,0,()=>{W0.triggerJailSlam(),f8(10,"¡A JEFATURA!","loss"),H8()},!0,$Q(J))}function b8(J){let Q=I8();if(S.phase==="GAME_OVER")return;if(Q.bankrupt){c$();return}if(J&&!Q.inJail){if(S.phase="PRE_ROLL",l8(`¡Dobles! <b>${$0(Q.name)}</b> tira de nuevo.`),H8(),UJ(),Q.isBot)setTimeout(()=>n$(),x6(750))}else S.phase="POST_ROLL",H8(),UJ(),x$()}function SX(J,Q){let $=Q8[J.pos],Z=S.dice[0]+S.dice[1];if(S.phase="ACTION",l8(`<b>${$0(J.name)}</b> cae en <b>${$0($.name)}</b>`),W0.cameraMode==="auto")W0.focusCameraOnTile($.id);if(H8(),$.type==="station"){NE(),W0.triggerClubParty($.id);let X=$.id===5?"#d97706":$.id===15?"#db2777":"#7c3aed";K6("Estación Nocturna VIP",$.name,"Noche de fiesta en Dos Hermanas",X)}if($.type==="go"){b8(Q);return}if($.type==="jail"){f8(10,"De visita","info"),U8("VISITA",`<b>${$0(J.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),b8(Q);return}if($.type==="gojail"){U8("IES",`<b>${$0(J.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),TX(J),b8(!1);return}if($.type==="parking"){if(S.freeParkingPot&&S.pot>0){let X=S.pot;S.pot=0,J.money+=X,$Y(),W0.spawnCoinFountain(20,22),W0.spawnMoneyTransfer(new C(0,0.6,0),W0.getTileWorldPos(20),10,2278750),K6("Parque de la Alquería",`¡BOTE +${l0(X)}!`,`${J.name} recoge el bote acumulado`,"#16a34a"),f8(20,`+ℳ ${X}`,"gain"),U8("BOTE",`<b>${$0(J.name)}</b> recoge el bote del Parque de la Alquería: <b>+${l0(X)}</b>.`),l8(`Bote del Parque de la Alquería: <b>+${l0(X)}</b> para ${$0(J.name)}`)}else U8("PARQUE",`<b>${$0(J.name)}</b> descansa en el Parque de la Alquería.`);b8(Q);return}if($.type==="festivity"){J.money+=$.bonus,I9(),W0.spawnCoinFountain(35,16),W0.spawnMoneyTransfer(new C(0,0.5,0),W0.getTileWorldPos(35),6,16007006),K6("Romería de Valme",`+${l0($.bonus)}`,`¡Fiesta nazarena para ${J.name}!`,"#db2777"),f8(35,`+ℳ ${$.bonus}`,"gain"),U8("VALME",`<b>${$0(J.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${l0($.bonus)}</b>.`),l8(`Romería de Valme: <b>+${l0($.bonus)}</b> para ${$0(J.name)}`),b8(Q);return}if($.type==="tax"){U8("TASA",`<b>${$0(J.name)}</b> paga <b>${l0($.amount)}</b> por ${$.name}.`),XJ(J,$.amount,null,$.name,()=>b8(Q));return}if($.type==="chance"||$.type==="chest"){TE(J,$.type,Q);return}let K=S.props[$.id];if(K.owner===null)if(J.isBot)hE(J,$,Q);else SE(J,$,Q);else if(K.owner===J.id)U8("PROPIA",`<b>${$0(J.name)}</b> pasa por su propiedad (${$.name}).`),b8(Q);else if(K.mortgaged)U8("HIPOT.",`${$.name} está hipotecada. <b>${$0(J.name)}</b> no paga alquiler.`),b8(Q);else{let X=S.players[K.owner],W=YY($,Z),U=$.type==="station"?` (${KQ(X.id)}/3 estaciones)`:"";U8("ALQUILER",`<b>${$0(J.name)}</b> paga <b>${l0(W)}</b> a <b>${$0(X.name)}</b> por ${$.name}${U}.`),l8(`Alquiler en ${$.name}: <b>${l0(W)}</b> para ${$0(X.name)}`),XJ(J,W,X.id,`Alquiler de ${$.name}`,()=>b8(Q))}}function oU(J,Q,$){let Z=W0.getPlayerWorldPos(J.id),K=$!==null?W0.getPlayerWorldPos($):S.freeParkingPot?W0.getTileWorldPos(20):new C(0,0.5,0);if(W0.spawnMoneyTransfer(Z,K,Math.min(10,Math.max(4,Math.ceil(Q/45))),2278750),f8(J.pos,`-ℳ ${Q}`,"loss"),$!==null)f8(S.players[$].pos,`+ℳ ${Q}`,"gain")}function XJ(J,Q,$,Z,K){if(J.money>=Q){if(J.money-=Q,QY(),oU(J,Q,$),$!==null)S.players[$].money+=Q;else if(S.freeParkingPot)S.pot+=Q;if(H8(),K)K();return}if(J.isBot){if(gE(J,Q),J.money>=Q){if(J.money-=Q,oU(J,Q,$),$!==null)S.players[$].money+=Q;else if(S.freeParkingPot)S.pot+=Q;if(H8(),K)K()}else if(GY(J,$),H8(),HY(),S.phase!=="GAME_OVER"&&K)K()}else S.phase="DEBT",S.pendingDebt={amount:Q,creditorId:$,reason:Z,onResolved:K},l8(`Faltan ${l0(Q-J.money)} para pagar <b>${$0(Z)}</b>.`),H8()}function CE(){if(!S||S.phase!=="DEBT"||!S.pendingDebt)return;let J=I8(),Q=S.pendingDebt;if(J.money<Q.amount)return;if(J.money-=Q.amount,QY(),Q.creditorId!==null)S.players[Q.creditorId].money+=Q.amount;else if(S.freeParkingPot)S.pot+=Q.amount;let $=Q.onResolved;if(S.pendingDebt=null,U8("PAGO",`<b>${$0(J.name)}</b> salda su deuda de ${l0(Q.amount)}.`),H8(),$)$()}function _E(){if(!S||S.phase!=="DEBT"||!S.pendingDebt)return;let J=I8(),Q=S.pendingDebt.creditorId;if(S.pendingDebt=null,GY(J,Q),H8(),!HY())c$()}function GY(J,Q){if(J.bankrupt=!0,DE(),W0)W0.triggerBankruptcy(J.id);K6("BANCARROTA",J.name,"Queda eliminado de Dos Hermanas","#dc2626");let $=Math.max(0,J.money);if(J.money=0,Q!==null&&!S.players[Q].bankrupt){let Z=S.players[Q];Z.money+=$,Z.jailCards+=J.jailCards,P6(J.id).forEach((K)=>{S.props[K].owner=Q,S.props[K].houses=0}),U8("KO",`<b>${$0(J.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${$0(Z.name)}</b>.`)}else P6(J.id).forEach((Z)=>{S.props[Z]={owner:null,houses:0,mortgaged:!1}}),U8("KO",`<b>${$0(J.name)}</b> cae en <b>bancarrota</b>.`);J.jailCards=0}function HY(){let J=S.players.filter((Q)=>!Q.bankrupt);if(J.length===1){S.phase="GAME_OVER",nE();let Q=J[0];return I9(),W0.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
        <h2 class="mp-modal-title">${F8.trophy} <span>¡Victoria Nazarena!</span></h2>
      </div>
      <div class="mp-victory-box">
        <div class="mp-victory-crown" style="background:${Q.color}">
          ${F9(Q.tokenId)}
        </div>
        <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">
          ${$0(Q.name)} domina Dos Hermanas
        </div>
        <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">
          Termina con <b style="color:#fde047;">${l0(Q.money)}</b> y <b style="color:#ffffff;">${P6(Q.id).length} propiedades</b> en ${S.turnNumber} rondas.
        </div>
        <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">
          Jugar otra partida
        </button>
      </div>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function IE(){let J=I8();if(!J.inJail||J.money<50||S.phase!=="PRE_ROLL")return;if(J.money-=50,S.freeParkingPot)S.pot+=50;J.inJail=!1,J.jailTurns=0;let Q=S.players.some(($)=>!$.bankrupt&&$.inJail);w9(),W0.triggerJailEscape(Q),W0.spawnMoneyTransfer(W0.getTileWorldPos(10),S.freeParkingPot?W0.getTileWorldPos(20):new C(0,0.5,0),5,2278750),K6("IES Gonzalo Nazareno","¡LIBRE!",`${J.name} paga ℳ 50 de fianza`,J.color),f8(10,"¡LIBRE!","gain"),U8("IES",`<b>${$0(J.name)}</b> paga ℳ 50 y sale del <b>IES Gonzalo Nazareno</b>.`),l8("Saliste del Gonzalo Nazareno. ¡Tira los dados!"),H8()}function wE(){let J=I8();if(!J.inJail||J.jailCards<=0||S.phase!=="PRE_ROLL")return;J.jailCards--,J.inJail=!1,J.jailTurns=0;let Q=S.players.some(($)=>!$.bankrupt&&$.inJail);w9(),W0.triggerJailEscape(Q),K6("IES Gonzalo Nazareno","¡JUSTIFICANTE ACEPTADO!",`${J.name} sale gratis de Jefatura`,J.color),f8(10,"¡LIBRE!","gain"),U8("IES",`<b>${$0(J.name)}</b> presenta su justificante y sale del <b>IES Gonzalo Nazareno</b>.`),l8("Justificante aceptado. ¡Tira los dados!"),H8()}function TE(J,Q,$){let Z=Q==="chance";if((Z?S.chanceDeck:S.chestDeck).length===0)if(Z)S.chanceDeck=b$([...GX]);else S.chestDeck=b$([...HX]);let X=(Z?S.chanceDeck:S.chestDeck).shift(),W=()=>{switch(document.getElementById("card-modal").classList.add("hidden"),U8(Z?"SUERTE":"CAJA",`<b>${$0(J.name)}</b>: ${X.text}`),X.action){case"gain":J.money+=X.amount,I9(),W0.spawnMoneyTransfer(new C(0,0.5,0),W0.getPlayerWorldPos(J.id),6,2278750),f8(J.pos,`+ℳ ${X.amount}`,"gain"),H8(),b8($);break;case"pay":XJ(J,X.amount,null,Z?"Suerte":"Caja Nazarena",()=>b8($));break;case"jail":TX(J),b8(!1);break;case"jailCard":J.jailCards++,w9(),f8(J.pos,"+Justificante","gain"),H8(),b8($);break;case"moveTo":AE(J,X.target,!0,$);break;case"moveBack":J.pos=(J.pos-X.steps+40)%40,W0.animateTokenStep(J.id,J.pos,!1,0,()=>{H8(),SX(J,$)},!1,$Q(J));break;case"repairs":{let U=0;if(P6(J.id).forEach((Y)=>{let q=S.props[Y].houses;if(q===5)U+=X.hotel;else if(q>0)U+=q*X.house}),U>0)XJ(J,U,null,"Reformas",()=>b8($));else b8($);break}case"payEach":{let U=S.players.filter((q)=>!q.bankrupt&&q.id!==J.id),Y=U.length*X.amount;XJ(J,Y,null,"Ronda de tapas",()=>{if(!J.bankrupt){if(S.freeParkingPot)S.pot=Math.max(0,S.pot-Y);U.forEach((q)=>{q.money+=X.amount,W0.spawnMoneyTransfer(W0.getPlayerWorldPos(J.id),W0.getPlayerWorldPos(q.id),3,2278750)}),H8()}b8($)});break}case"collectEach":{let U=S.players.filter((q)=>!q.bankrupt&&q.id!==J.id),Y=0;U.forEach((q)=>{let N=Math.min(q.money,X.amount);if(q.money-=N,Y+=N,N>0)W0.spawnMoneyTransfer(W0.getPlayerWorldPos(q.id),W0.getPlayerWorldPos(J.id),3,2278750)}),J.money+=Y,I9(),f8(J.pos,`+ℳ ${Y}`,"gain"),H8(),b8($);break}}};ZY(),W0.triggerCardDraw3D(Z,()=>{if(J.isBot)l8(`${Z?"Suerte":"Caja Nazarena"}: ${X.text}`),K6(Z?"Suerte":"Caja Nazarena",J.name,X.text,Z?"#ea580c":"#ca8a04"),setTimeout(W,x6(1100));else document.getElementById("card-content").innerHTML=`
        <div class="mp-event-card ${Z?"chance":"chest"}">
          <div class="mp-event-card-inner">
            <div class="mp-event-emblem">${Z?F8.question:F8.chest}</div>
            <div class="mp-event-kicker">${Z?"Suerte":"Caja Nazarena"}</div>
            <div class="mp-event-text">${$0(X.text)}</div>
            <button id="card-ok-btn" class="mp-btn ${Z?"mp-btn-ivory":"mp-btn-green"}" style="width:100%;">Continuar</button>
          </div>
        </div>
      `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=W})}function FY(J,Q,$){let Z=k6[J.group],K=Q?Q.houses:0,X=Q?Q.mortgaged:!1,W=$&&J.type==="property"&&ZQ($.id,J.group)&&!_X(J.group),U=$&&J.type==="station"?KQ($.id):0,Y=$&&J.type==="utility"?IX($.id):0,q="",N="";if(J.type==="station")q=`
      <div style="font-size:11px;font-weight:800;text-align:center;color:#312e81;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.04em;">
        Red Nocturna · Privé · La B3 · Club Kristal
      </div>
      <div class="mp-deed-row ${U===1?"highlight":""}"><span>Alquiler (1 estación)</span><b>ℳ 50</b></div>
      <div class="mp-deed-row ${U===2?"highlight":""}"><span>Con 2 estaciones</span><b>ℳ 100</b></div>
      <div class="mp-deed-row ${U===3?"highlight":""}"><span>Con las 3 estaciones</span><b>ℳ 200</b></div>
    `,N=`<span>Valor escritura: ${l0(J.price)}</span><span>Hipoteca: ${l0(J.price/2)}</span>`;else if(J.type==="utility")q=`
      <div class="mp-deed-row ${Y===1?"highlight":""}"><span>Si posees 1 servicio</span><b>4 × dados</b></div>
      <div class="mp-deed-row ${Y===2?"highlight":""}"><span>Si posees Luz y Agua</span><b>10 × dados</b></div>
    `,N=`<span>Valor escritura: ${l0(J.price)}</span><span>Hipoteca: ${l0(J.price/2)}</span>`;else q=`
      <div class="mp-deed-row ${$&&K===0&&!W?"highlight":""}"><span>Alquiler base</span><b>ℳ ${J.rents[0]}</b></div>
      <div class="mp-deed-row ${$&&K===0&&W?"highlight":""}"><span>Con grupo completo</span><b>ℳ ${J.rents[0]*2}</b></div>
      <div class="mp-deed-row ${K===1?"highlight":""}"><span>Con 1 casa</span><b>ℳ ${J.rents[1]}</b></div>
      <div class="mp-deed-row ${K===2?"highlight":""}"><span>Con 2 casas</span><b>ℳ ${J.rents[2]}</b></div>
      <div class="mp-deed-row ${K===3?"highlight":""}"><span>Con 3 casas</span><b>ℳ ${J.rents[3]}</b></div>
      <div class="mp-deed-row ${K===4?"highlight":""}"><span>Con 4 casas</span><b>ℳ ${J.rents[4]}</b></div>
      <div class="mp-deed-row ${K===5?"highlight":""}"><span>Con HOTEL</span><b>ℳ ${J.rents[5]}</b></div>
    `,N=`<span>Casa / Hotel: ${l0(J.houseCost)}</span><span>Hipoteca: ${l0(J.price/2)}</span>`;let H=$!==void 0?`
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
  `}function SE(J,Q,$){let Z=J.money>=Q.price,K=J.money-Q.price,X=!!(S.options&&S.options.auctions);document.getElementById("decision-content").innerHTML=`
    ${FY(Q,null,null)}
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
        <button id="btn-decline-buy" class="mp-btn mp-btn-ivory">${X?"Subastar":"Pasar"}</button>
        <button id="btn-confirm-buy" ${Z?"":"disabled"} class="mp-btn mp-btn-green">Comprar</button>
      </div>
    </div>
  `;let W=document.getElementById("decision-modal");W.classList.remove("hidden"),document.getElementById("btn-confirm-buy").onclick=()=>{J.money-=Q.price,S.props[Q.id].owner=J.id,I9(),W0.celebratePurchase(Q.id,J.hex),W0.spawnMoneyTransfer(W0.getTileWorldPos(Q.id),new C(0,0.5,0),5,2278750),f8(Q.id,`-ℳ ${Q.price}`,"loss"),U8("COMPRA",`<b>${$0(J.name)}</b> compra <b>${Q.name}</b> por <b>${l0(Q.price)}</b>.`),W.classList.add("hidden"),H8(),m$(J,Q),b8($)},document.getElementById("btn-decline-buy").onclick=()=>{if(U8("PASAR",`<b>${$0(J.name)}</b> decide no comprar ${Q.name}.`),W.classList.add("hidden"),X)EY(Q,$);else b8($)}}function aU(J,Q){let $=0.92;if(Q.type==="property"){let K=A6(Q.group),X=K.filter((W)=>S.props[W.id].owner===J.id).length;if(X===K.length-1)$=1.3;else if(X>0)$=1.1}else if(Q.type==="station"){let K=KQ(J.id);$=K>=2?1.35:K===1?1.12:0.95}let Z=Math.round(Q.price*$/10)*10;return Math.max(10,Math.min(Z,J.money-60))}function EY(J,Q){let $=S.players.filter((Z)=>!Z.bankrupt).map((Z)=>Z.id);if($.length<2){b8(Q);return}o0={tile:J,grantExtraRoll:Q,currentBid:0,highestBidder:null,folded:new Set,timeLeft:8,maxTime:8,intervalId:null,botTimer:null,selectedHumanId:$.find((Z)=>!S.players[Z].isBot)??null},WY(),l8(`¡Subasta en vivo por <b>${$0(J.name)}</b>!`),XQ(),document.getElementById("auction-modal").classList.remove("hidden"),o0.intervalId=setInterval(()=>{if(!o0)return;if(o0.timeLeft=Math.max(0,+(o0.timeLeft-0.25).toFixed(2)),DY(),o0.timeLeft<=0)VY()},250),jX()}function DY(){if(!o0)return;let J=document.getElementById("auction-timer-txt");if(J)J.textContent=`${Math.ceil(o0.timeLeft)}s`;let Q=document.getElementById("auction-timer-fill");if(Q)Q.style.width=`${Math.max(0,o0.timeLeft/o0.maxTime*100)}%`}function XQ(){if(!o0)return;let J=o0,Q=k6[J.tile.group],$=J.highestBidder!==null?S.players[J.highestBidder]:null,Z=S.players.filter((Y)=>!Y.bankrupt&&!Y.isBot&&!J.folded.has(Y.id));if(J.selectedHumanId===null||J.folded.has(J.selectedHumanId))J.selectedHumanId=Z.length?Z[0].id:null;let K=J.selectedHumanId!==null?S.players[J.selectedHumanId]:null,X=J.currentBid===0?10:J.currentBid+10,W=S.players.filter((Y)=>!Y.bankrupt).map((Y)=>{let q=J.folded.has(Y.id),N=J.highestBidder===Y.id,H=!Y.isBot&&!q&&Z.length>1;return`
      <div class="mp-auction-bidder ${N?"leading":""} ${q?"folded":""}"
        ${H?`style="cursor:pointer;${J.selectedHumanId===Y.id?"border-color:#ffffff;":""}" onclick="window.app.auctionSelectHuman(${Y.id})"`:""}>
        <div class="mp-token-medallion" style="background:${Y.color};width:24px;height:24px;">${F9(Y.tokenId)}</div>
        <div style="min-width:0;flex:1;">
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${$0(Y.name)}</div>
          <div style="font-size:10px;color:${N?"#fde047":"rgba(226,236,245,0.72)"};">
            ${q?"Retirado":N?"En cabeza":l0(Y.money)}
          </div>
        </div>
      </div>
    `}).join(""),U="";if(K){let Y=K.money>=X&&J.highestBidder!==K.id,q=K.money>=J.currentBid+50&&J.highestBidder!==K.id,N=K.money>=J.currentBid+100&&J.highestBidder!==K.id;U=`
      ${Z.length>1?`<div style="font-size:11px;font-weight:800;text-align:center;color:#fde047;">Pujando como: ${$0(K.name)} (toca otra tarjeta para cambiar)</div>`:""}
      <div class="mp-auction-controls">
        <button type="button" ${Y?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${X})" class="mp-btn mp-btn-green">+ℳ ${J.currentBid===0?10:10} (${l0(X)})</button>
        <button type="button" ${q?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${J.currentBid+50})" class="mp-btn mp-btn-gold">+ℳ 50</button>
        <button type="button" ${N?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${J.currentBid+100})" class="mp-btn mp-btn-gold">+ℳ 100</button>
        <button type="button" onclick="window.app.auctionFold(${K.id})" class="mp-btn mp-btn-danger">Retirarse</button>
      </div>
    `}else U='<div style="text-align:center;font-size:12px;font-weight:700;color:rgba(226,236,245,0.8);">Resolviendo pujas de la CPU...</div>';document.getElementById("auction-body").innerHTML=`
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
        <div style="font-family:var(--font-cond);font-size:18px;font-weight:700;">${l0(J.tile.price)}</div>
      </div>
    </div>

    <div class="mp-auction-bid-box">
      <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:rgba(226,236,245,0.78);">Puja más alta</div>
      <div class="mp-auction-bid-big">${J.currentBid>0?l0(J.currentBid):"Sin pujas"}</div>
      <div style="font-size:12px;font-weight:800;color:#ffffff;">
        ${$?`Lidera: <span style="color:${$.color};">${$0($.name)}</span>`:"Salida desde ℳ 10"}
      </div>
      <div class="mp-auction-timer-track"><div id="auction-timer-fill" class="mp-auction-timer-fill" style="width:${J.timeLeft/J.maxTime*100}%"></div></div>
    </div>

    <div class="mp-auction-bidders">${W}</div>
    ${U}
  `,DY()}function kY(J,Q){if(!o0)return;let $=S.players[J];if(!$||$.bankrupt||o0.folded.has(J))return;if(Q<=o0.currentBid||$.money<Q)return;o0.currentBid=Q,o0.highestBidder=J,o0.timeLeft=5,o0.maxTime=5,A8(620,0.08,"triangle",0.08),XQ(),h$(),jX()}function jE(J){if(!o0)return;if(o0.folded.add(J),XQ(),!h$())jX()}function h$(){if(!o0)return!1;let J=S.players.filter((Q)=>!Q.bankrupt&&!o0.folded.has(Q.id));if(J.length===0||J.length===1&&o0.highestBidder===J[0].id)return VY(),!0;return!1}function jX(){if(!o0)return;if(o0.botTimer)clearTimeout(o0.botTimer);o0.botTimer=setTimeout(()=>{if(!o0)return;let J=S.players.filter((Z)=>!Z.bankrupt&&Z.isBot&&!o0.folded.has(Z.id)&&o0.highestBidder!==Z.id);if(!J.length){h$();return}let Q=o0.currentBid===0?10:o0.currentBid+10,$=J.filter((Z)=>aU(Z,o0.tile)>=Q&&Z.money>=Q);if($.length>0){let Z=$[Math.floor(Math.random()*$.length)],K=aU(Z,o0.tile),X=K-o0.currentBid>=60&&Math.random()<0.35?20:10;kY(Z.id,Math.min(K,o0.currentBid===0?10:o0.currentBid+X))}else J.forEach((Z)=>o0.folded.add(Z.id)),XQ(),h$()},x6(850))}function VY(){if(!o0)return;let J=o0;if(J.intervalId)clearInterval(J.intervalId);if(J.botTimer)clearTimeout(J.botTimer);if(o0=null,document.getElementById("auction-modal").classList.add("hidden"),WY(),J.highestBidder!==null&&J.currentBid>0){let Q=S.players[J.highestBidder];Q.money-=J.currentBid,S.props[J.tile.id].owner=Q.id,I9(),W0.celebratePurchase(J.tile.id,Q.hex),W0.spawnMoneyTransfer(W0.getPlayerWorldPos(Q.id),W0.getTileWorldPos(J.tile.id),5,2278750),f8(J.tile.id,`¡SUBASTA ${l0(J.currentBid)}!`,"gain"),K6("¡Adjudicado!",J.tile.name,`${Q.name} gana la subasta por ${l0(J.currentBid)}`,Q.color),U8("SUBASTA",`<b>${$0(Q.name)}</b> gana la subasta de <b>${J.tile.name}</b> por <b>${l0(J.currentBid)}</b>.`),H8(),m$(Q,J.tile)}else U8("SUBASTA",`Nadie pujó por <b>${J.tile.name}</b>; vuelve a la Banca.`),H8();b8(J.grantExtraRoll)}function vE(J,Q){if(!S.options||!S.options.botTrades){Q();return}if(S.turnNumber<2){Q();return}let $=S.lastBotTradeTurn[J.id]||0;if(S.turnNumber-$<3){Q();return}let Z=S.players.filter((H)=>!H.bankrupt&&!H.isBot);if(!Z.length){Q();return}let K=null;for(let H of Z){let G=g$(H.id);for(let F of G){let V=Q8[F];if(V.type==="property"){let L=A6(V.group),D=L.filter((E)=>S.props[E.id].owner===J.id).length;if(D>=1&&!ZQ(H.id,V.group)){let E=D===L.length-1?3:2;if(!K||E>K.priority)K={human:H,tile:V,priority:E}}}else if(V.type==="station"&&KQ(J.id)>=1){if(!K||2>K.priority)K={human:H,tile:V,priority:2}}}}if(!K){Q();return}let X=Math.round(K.tile.price*(K.priority>=3?1.3:1.15)/10)*10,W=null,U=X;if(J.money-U<180){let H=g$(J.id).find((G)=>{let F=Q8[G];return F.type==="property"&&A6(F.group).filter((V)=>S.props[V.id].owner===J.id).length===1});if(H!==void 0)W=H,U=Math.max(0,Math.round((X-Q8[H].price)/10)*10)}if(J.money-U<150){Q();return}S.lastBotTradeTurn[J.id]=S.turnNumber,a6={botId:J.id,humanId:K.human.id,reqPropId:K.tile.id,offPropId:W,offCash:U,onDone:Q};let Y=k6[K.tile.group],q=W!==null?Q8[W]:null,N=q?k6[q.group]:null;document.getElementById("bot-offer-body").innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;">
      <div class="mp-token-medallion" style="background:${J.color};width:36px;height:36px;">${F9(J.tokenId)}</div>
      <div>
        <div style="font-size:15px;font-weight:900;">${$0(J.name)} quiere negociar con ${$0(K.human.name)}</div>
        <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Propuesta directa de intercambio</div>
      </div>
    </div>
    <div class="mp-offer-grid">
      <div class="mp-offer-box">
        <div class="mp-section-label">${$0(J.name)} te ofrece</div>
        ${U>0?`<div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${l0(U)}</div>`:""}
        ${q?`<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${N.bg};"></span>${$0(q.name)}</span>`:""}
      </div>
      <div class="mp-offer-box">
        <div class="mp-section-label">A cambio de</div>
        <span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${Y.bg};"></span>${$0(K.tile.name)} (${l0(K.tile.price)})</span>
      </div>
    </div>
    <div class="mp-auction-controls">
      <button type="button" onclick="window.app.declineBotOffer()" class="mp-btn mp-btn-danger">Rechazar</button>
      <button type="button" onclick="window.app.counterBotOffer()" class="mp-btn mp-btn-ivory">Contraofertar</button>
      <button type="button" onclick="window.app.acceptBotOffer()" class="mp-btn mp-btn-green">${F8.check} Aceptar</button>
    </div>
  `,ZY(),document.getElementById("bot-offer-modal").classList.remove("hidden")}function fE(){if(!a6)return;let J=a6;a6=null,document.getElementById("bot-offer-modal").classList.add("hidden");let Q=S.players[J.botId],$=S.players[J.humanId];if(Q.money-=J.offCash,$.money+=J.offCash,S.props[J.reqPropId].owner=Q.id,J.offPropId!==null)S.props[J.offPropId].owner=$.id;if(w9(),J.offCash>0)W0.spawnMoneyTransfer(W0.getPlayerWorldPos(Q.id),W0.getPlayerWorldPos($.id),6,2278750);if(W0.bounceTile(J.reqPropId,0),J.offPropId!==null)W0.bounceTile(J.offPropId,0.12);if(K6("Negociación","¡TRATO ACEPTADO!",`${Q.name} y ${$.name} cierran el acuerdo`,Q.color),U8("TRATO",`<b>${$0($.name)}</b> acepta el trato de <b>${$0(Q.name)}</b> por <b>${Q8[J.reqPropId].name}</b>.`),H8(),m$(Q,Q8[J.reqPropId]),J.onDone)J.onDone()}function yE(){if(!a6)return;let J=a6;if(a6=null,document.getElementById("bot-offer-modal").classList.add("hidden"),U8("TRATO",`<b>${$0(S.players[J.humanId].name)}</b> rechaza la oferta de <b>${$0(S.players[J.botId].name)}</b>.`),J.onDone)J.onDone()}function bE(){if(!a6)return;let J=a6;a6=null,document.getElementById("bot-offer-modal").classList.add("hidden"),O0={partnerId:J.botId,initiatorId:J.humanId,offMoney:0,reqMoney:J.offCash,offProps:new Set([J.reqPropId]),reqProps:J.offPropId!==null?new Set([J.offPropId]):new Set,offJail:!1,reqJail:!1,confirmMode:!1,error:"",onCloseCallback:J.onDone},E9(),document.getElementById("trade-modal").classList.remove("hidden")}function c$(){if(!S||S.phase==="GAME_OVER")return;let J=(S.turnIndex+1)%S.players.length,Q=0;while(S.players[J].bankrupt&&Q<S.players.length)J=(J+1)%S.players.length,Q++;if(J<=S.turnIndex)S.turnNumber++;S.turnIndex=J,S.doublesCount=0,S.phase="PRE_ROLL";let $=I8();if(l8(`Turno de <b>${$0($.name)}</b>`),W0.cameraMode==="auto")W0.focusCameraOnTile($.pos);if(H8(),UJ(),$.isBot&&!$.bankrupt)setTimeout(()=>n$(),x6(750))}function x$(){let J=I8();if(!J.isBot||J.bankrupt||S.phase==="GAME_OVER")return;setTimeout(()=>{zY(J),H8(),setTimeout(()=>c$(),x6(650))},x6(650))}function n$(){if(!S||S.phase!=="PRE_ROLL")return;let J=I8();if(!J.isBot||J.bankrupt)return;if(J.inJail){if(J.jailCards>0){J.jailCards--,J.inJail=!1,J.jailTurns=0;let Q=S.players.some(($)=>!$.bankrupt&&$.inJail);w9(),W0.triggerJailEscape(Q),K6("IES Gonzalo Nazareno","¡JUSTIFICANTE!",`${J.name} sale gratis de Jefatura`,J.color),U8("IES",`<b>${$0(J.name)}</b> usa justificante en el Gonzalo Nazareno.`)}else if(J.money>=320&&J.jailTurns>=1){if(J.money-=50,S.freeParkingPot)S.pot+=50;J.inJail=!1,J.jailTurns=0;let Q=S.players.some(($)=>!$.bankrupt&&$.inJail);w9(),W0.triggerJailEscape(Q),K6("IES Gonzalo Nazareno","FIANZA PAGADA",`${J.name} paga ℳ 50 y sale`,J.color),U8("IES",`<b>${$0(J.name)}</b> paga ℳ 50 y sale del Gonzalo Nazareno.`)}}xE(J),zY(J),vE(J,()=>NY())}function hE(J,Q,$){let Z=J.money>=Q.price+(Q.type==="station"?40:120);setTimeout(()=>{if(Z)J.money-=Q.price,S.props[Q.id].owner=J.id,I9(),W0.celebratePurchase(Q.id,J.hex),W0.spawnMoneyTransfer(W0.getTileWorldPos(Q.id),new C(0,0.5,0),5,2278750),f8(Q.id,`-ℳ ${Q.price}`,"loss"),U8("COMPRA",`<b>${$0(J.name)}</b> compra <b>${Q.name}</b> por <b>${l0(Q.price)}</b>.`),m$(J,Q),H8(),b8($);else if(U8("PASAR",`<b>${$0(J.name)}</b> pasa de comprar ${Q.name}.`),H8(),S.options&&S.options.auctions)EY(Q,$);else b8($)},x6(550))}function zY(J){let Q=!0;while(Q){Q=!1;for(let $ of Q8)if($.type==="property"&&u$(J.id,$.id)&&J.money-$.houseCost>=220){J.money-=$.houseCost,S.props[$.id].houses++,KY(),W0.spawnShockwave(W0.getTileWorldPos($.id),S.props[$.id].houses===5?14427686:2278750,2.2),f8($.id,S.props[$.id].houses===5?"¡HOTEL!":"+CASA","info"),U8("OBRA",`<b>${$0(J.name)}</b> construye en <b>${$.name}</b>.`),Q=!0;break}}}function xE(J){for(let Q of P6(J.id)){let $=S.props[Q],Z=Math.ceil(Q8[Q].price/2*1.1);if($.mortgaged&&J.money-Z>=260){if(J.money-=Z,$.mortgaged=!1,W0)W0.triggerMortgageFlip(Q,!1);U8("BANCA",`<b>${$0(J.name)}</b> deshipoteca <b>${Q8[Q].name}</b>.`)}}}function gE(J,Q){let $=!0;while(J.money<Q&&$){$=!1;for(let Z of P6(J.id))if(d$(J.id,Z)){if(S.props[Z].houses--,J.money+=Math.floor(Q8[Z].houseCost/2),$=!0,J.money>=Q)break}}for(let Z of P6(J.id)){if(J.money>=Q)break;if(l$(J.id,Z))S.props[Z].mortgaged=!0,J.money+=Math.floor(Q8[Z].price/2)}}function pE(J){let Q=I8();if(!u$(Q.id,J))return;let $=Q8[J];Q.money-=$.houseCost,S.props[J].houses++,KY(),W0.spawnShockwave(W0.getTileWorldPos(J),S.props[J].houses===5?14427686:2278750,2.3),f8(J,S.props[J].houses===5?"¡HOTEL!":"+CASA","info"),U8("OBRA",`<b>${$0(Q.name)}</b> construye en <b>${$.name}</b> (-${l0($.houseCost)}).`),H8()}function mE(J){let Q=I8();if(!d$(Q.id,J))return;let $=Q8[J];S.props[J].houses--;let Z=Math.floor($.houseCost/2);if(Q.money+=Z,EE(),W0)W0.triggerHouseDemolish(J);f8(J,`+ℳ ${Z}`,"gain"),U8("OBRA",`<b>${$0(Q.name)}</b> vende una casa en <b>${$.name}</b> (+${l0(Z)}).`),H8()}function uE(J){let Q=I8();if(!l$(Q.id,J))return;S.props[J].mortgaged=!0;let $=Math.floor(Q8[J].price/2);if(Q.money+=$,XY(),W0)W0.triggerMortgageFlip(J,!0);f8(J,`HIPOTECADA +ℳ ${$}`,"info"),U8("BANCA",`<b>${$0(Q.name)}</b> hipoteca <b>${Q8[J].name}</b> (+${l0($)}).`),H8()}function dE(J){let Q=I8(),$=S.props[J],Z=Math.ceil(Q8[J].price/2*1.1);if(!$||$.owner!==Q.id||!$.mortgaged||Q.money<Z)return;if(Q.money-=Z,$.mortgaged=!1,XY(),W0)W0.triggerMortgageFlip(J,!1);f8(J,`LIBRE -ℳ ${Z}`,"loss"),U8("BANCA",`<b>${$0(Q.name)}</b> deshipoteca <b>${Q8[J].name}</b> (-${l0(Z)}).`),H8()}function RY(J){if(!S)return;let Q=Q8[J],$=document.getElementById("tile-modal-content");if(Q.type==="property"||Q.type==="station"||Q.type==="utility"){let Z=S.props[Q.id],K=Z.owner!==null?S.players[Z.owner]:null,X=I8(),W=K&&K.id===X.id&&!X.isBot,U="";if(W){let Y=u$(X.id,Q.id),q=d$(X.id,Q.id),N=l$(X.id,Q.id),H=Math.ceil(Q.price/2*1.1),G=Z.mortgaged&&X.money>=H;U=`
        <div class="mp-prop-actions">
          ${Q.type==="property"?`
            <button onclick="window.app.buildHouse(${Q.id}); window.app.inspect(${Q.id});" ${Y?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${F8.plus} Casa (ℳ ${Q.houseCost})</button>
            <button onclick="window.app.sellHouse(${Q.id}); window.app.inspect(${Q.id});" ${q?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${F8.minus} Vender</button>
          `:""}
          ${!Z.mortgaged?`
            <button onclick="window.app.mortgage(${Q.id}); window.app.inspect(${Q.id});" ${N?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${Q.price/2})</button>
          `:`
            <button onclick="window.app.unmortgage(${Q.id}); window.app.inspect(${Q.id});" ${G?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${H})</button>
          `}
        </div>
      `}$.innerHTML=`
      ${FY(Q,Z,K)}
      <div class="mp-buy-tray">
        ${U}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
      </div>
    `}else{let Z={go:"Plaza de la Constitución (Ayuntamiento). Cobra ℳ 200 cada vez que pases o caigas aquí.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura: sal sacando dobles, pagando ℳ 50 o con un justificante.",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos y multas.",gojail:"Te mandan directo a Jefatura del IES Gonzalo Nazareno sin cobrar la Salida.",chance:"Roba una carta de Suerte nazarena.",chest:"Roba una carta de Caja Nazarena.",tax:`Impuesto municipal de Dos Hermanas: ${l0(Q.amount)}.`,festivity:`¡Romería de Valme! Cobras +${l0(Q.bonus)} de celebración.`},K={go:F8.bank,jail:F8.jail,parking:F8.park,gojail:F8.warning,chance:F8.question,chest:F8.chest,tax:F8.bank,festivity:F8.star}[Q.type]||F8.star;$.innerHTML=`
      <div class="mp-modal-shell">
        <div class="mp-modal-head">
          <h3 class="mp-modal-title">${K} <span>${$0(Q.name)}</span></h3>
        </div>
        <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
          <p style="margin:0;font-size:13px;font-weight:600;line-height:1.5;color:#f1f5f9;">${Z[Q.type]||""}</p>
          <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
        </div>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function LY(){if(!S)return;if(I8().isBot)return;OY(),document.getElementById("props-modal").classList.remove("hidden")}function OY(){let J=I8(),Q=P6(J.id),$=document.getElementById("props-modal-body"),Z=`
    <div class="mp-props-bar">
      <div style="display:flex;align-items:center;gap:9px;">
        <div class="mp-token-medallion" style="background:${J.color};width:30px;height:30px;">${F9(J.tokenId)}</div>
        <div>
          <div style="font-size:13px;font-weight:900;color:#ffffff;">${$0(J.name)}</div>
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
    `;return}let K=CX.map((X)=>{let W=Q.filter((H)=>Q8[H].group===X);if(!W.length)return"";let U=A6(X),Y=k6[X],q=W.length===U.length&&X!=="utility"&&X!=="station",N=W.map((H)=>{let G=Q8[H],F=S.props[H],V=u$(J.id,H),L=d$(J.id,H),D=l$(J.id,H),E=Math.ceil(G.price/2*1.1),M=F.mortgaged&&J.money>=E,B=G.type==="utility"?`${IX(J.id)>=2?10:4} × dados`:l0(YY(G,7)),P=F.houses===5?`<span class="mp-hotel-chip" title="Hotel">${F8.hotel}</span>`:F.houses>0?Array(F.houses).fill(`<span class="mp-house-chip" title="Casa">${F8.house}</span>`).join(""):"";return`
        <div class="mp-prop-card ${F.mortgaged?"is-mortgaged":""}">
          <div class="mp-prop-card-top" style="background:${Y.bg};color:${Y.text};">
            <span class="mp-prop-card-name">${$0(G.name)}</span>
            <span class="mp-houses-pips">${P}</span>
          </div>
          <div class="mp-prop-card-body">
            <div class="mp-prop-rent-line">
              <span>${F.mortgaged?'<span class="mp-mort-stamp">Hipotecada</span>':"Alquiler actual"}</span>
              <b>${F.mortgaged?"ℳ 0":B}</b>
            </div>
            <div class="mp-prop-actions">
              ${G.type==="property"?`
                <button onclick="window.app.buildHouse(${H}); window.app.renderProps();" ${V?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${F8.plus} Casa (ℳ ${G.houseCost})</button>
                <button onclick="window.app.sellHouse(${H}); window.app.renderProps();" ${L?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${F8.minus} Vender</button>
              `:""}
              ${!F.mortgaged?`
                <button onclick="window.app.mortgage(${H}); window.app.renderProps();" ${D?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${G.price/2})</button>
              `:`
                <button onclick="window.app.unmortgage(${H}); window.app.renderProps();" ${M?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${E})</button>
              `}
            </div>
          </div>
        </div>
      `}).join("");return`
      <div>
        <div class="mp-prop-group-head">
          <div class="mp-prop-group-title">
            <span class="mp-prop-group-swatch" style="background:${Y.bg}"></span>
            <span>${Y.name} (${W.length}/${U.length})</span>
          </div>
          ${q?'<span class="mp-monopoly-tag">Monopolio completo</span>':""}
        </div>
        <div class="mp-props-grid">${N}</div>
      </div>
    `}).join("");$.innerHTML=`${Z}<div class="mp-props-body mp-scroll">${K}</div>`}function g$(J){return P6(J).filter((Q)=>{let $=Q8[Q];return $.type!=="property"||!A6($.group).some((Z)=>S.props[Z.id].houses>0)})}function vX(){if(O0&&O0.initiatorId!==void 0)return S.players[O0.initiatorId];return I8()}function MY(J=null){if(!S)return;let Q=I8();if(Q.isBot||S.phase==="MOVING"||S.phase==="GAME_OVER")return;let $=S.players.filter((K)=>!K.bankrupt&&K.id!==Q.id);if(!$.length)return;let Z=$.find((K)=>K.id===J)||$[0];BY(Z.id,Q.id),E9(),document.getElementById("trade-modal").classList.remove("hidden")}function lE(){document.getElementById("trade-modal").classList.add("hidden");let J=O0&&O0.onCloseCallback;if(O0=null,J)J()}function BY(J,Q=void 0){let $=O0?O0.onCloseCallback:null,Z=Q!==void 0?Q:O0&&O0.initiatorId!==void 0?O0.initiatorId:I8().id;O0={partnerId:J,initiatorId:Z,offMoney:0,reqMoney:0,offProps:new Set,reqProps:new Set,offJail:!1,reqJail:!1,confirmMode:!1,error:"",onCloseCallback:$}}function PY(){let J=(Z)=>[...Z].reduce((K,X)=>K+(S.props[X].mortgaged?Math.round(Q8[X].price*0.6):Math.round(Q8[X].price*1.1)),0),Q=O0.offMoney+J(O0.offProps)+(O0.offJail?50:0),$=O0.reqMoney+J(O0.reqProps)+(O0.reqJail?50:0);return{offTotal:Q,reqTotal:$}}function rU(J,Q,$,Z,K,X){let W=J==="off",U=X.length?X.map((q)=>{let N=Q8[q],H=S.props[q],G=k6[N.group],F=Z.has(q);return`
          <button type="button" onclick="window.app.tradeToggleProp('${J}', ${q})" class="mp-mini-deed ${F?"selected":""}">
            <div class="mp-mini-deed-bar" style="background:${G.bg};color:${G.text};">
              <span>${N.type==="station"?"VIP":N.type==="utility"?"SERV.":G.name.slice(0,6)}</span>
            </div>
            <div class="mp-mini-deed-check">${F8.check}</div>
            <div class="mp-mini-deed-body">
              <div class="mp-mini-deed-name">${$0(N.name)}</div>
              <div class="mp-mini-deed-price">
                <span>${l0(N.price)}</span>
                ${H.mortgaged?'<span class="mp-mort-stamp">Hip.</span>':""}
              </div>
            </div>
          </button>
        `}).join(""):'<div style="grid-column:1/-1;padding:18px 8px;text-align:center;font-size:11.5px;font-weight:700;color:#8c9aab;">Sin escrituras negociables</div>',Y=Q.jailCards>0?`
    <button type="button" onclick="window.app.tradeToggleJail('${J}')" class="mp-jail-toggle ${K?"selected":""}">
      <span style="display:inline-flex;align-items:center;gap:6px;">${F8.ticket} Justificante IES Gonzalo Nazareno</span>
      <span>${K?"Incluido":"Añadir"}</span>
    </button>
  `:"";return`
    <div class="mp-trade-side">
      <div class="mp-trade-side-head" style="background:${Q.color}">
        <div>
          <div class="mp-trade-side-title">${W?"Tú ofreces":"Pides a"}</div>
          <div class="mp-trade-side-player">${$0(Q.name)}</div>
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
        ${Y}
        <div>
          <div class="mp-section-label" style="margin-bottom:6px;">Escrituras (${Z.size} selec.)</div>
          <div class="mp-trade-deeds-grid mp-scroll">${U}</div>
        </div>
      </div>
    </div>
  `}function E9(){if(!O0)return;let J=vX(),Q=S.players.filter((G)=>!G.bankrupt&&G.id!==J.id),$=S.players[O0.partnerId]||Q[0];O0.partnerId=$.id;let Z=document.getElementById("trade-modal-body");if(O0.confirmMode){let G=[...O0.offProps].map((V)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${k6[Q8[V].group].bg};"></span>${$0(Q8[V].name)}</span>`).join(""),F=[...O0.reqProps].map((V)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${k6[Q8[V].group].bg};"></span>${$0(Q8[V].name)}</span>`).join("");Z.innerHTML=`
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
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${l0(O0.offMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${G||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${O0.offJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
          </div>
          <div class="mp-rules-box">
            <div class="mp-section-label">${$0($.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${l0(O0.reqMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${F||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${O0.reqJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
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
    `;return}let K=g$(J.id),X=g$($.id),{offTotal:W,reqTotal:U}=PY(),Y=O0.offMoney>0||O0.reqMoney>0||O0.offProps.size>0||O0.reqProps.size>0||O0.offJail||O0.reqJail,q="neutral",N="Añade efectivo o escrituras";if(Y)if($.isBot)if(U===0&&W>0)q="good",N=`${$0($.name)} acepta el trato`;else if(W>=U*0.95)q="good",N=`Trato justo · ${$0($.name)} aceptará`;else if(W>=U*0.78)q="warn",N="Un poco corto · Añade algo más";else q="bad",N=`${$0($.name)} lo rechazará`;else q="good",N=`Listo para enviar a ${$0($.name)}`;let H=Q.map((G)=>`
    <button type="button" onclick="window.app.tradeSelectPartner(${G.id})" class="mp-partner-tab ${G.id===$.id?"active":""}">
      <div class="mp-token-medallion" style="background:${G.color}">${F9(G.tokenId)}</div>
      <div class="mp-partner-tab-info">
        <div class="mp-partner-tab-name">${$0(G.name)}</div>
        <div class="mp-partner-tab-sub">${l0(G.money)} · ${P6(G.id).length} prop.</div>
      </div>
    </button>
  `).join("");Z.innerHTML=`
    <div class="mp-trade-partners mp-scroll">
      <span class="mp-trade-partner-label">Negociar con</span>
      ${H}
    </div>

    <div class="mp-trade-grid mp-scroll">
      ${rU("off",J,O0.offMoney,O0.offProps,O0.offJail,K)}

      <div class="mp-trade-center">
        <div class="mp-trade-arrows">${F8.trade}</div>
        <div class="mp-trade-val-card">
          <div class="mp-trade-val-row"><span>Ofreces</span><b>${l0(W)}</b></div>
          <div class="mp-trade-val-row"><span>Pides</span><b>${l0(U)}</b></div>
          <div class="mp-trade-mood ${q}">${N}</div>
        </div>
      </div>

      ${rU("req",$,O0.reqMoney,O0.reqProps,O0.reqJail,X)}
    </div>

    <div class="mp-trade-footer">
      <div class="mp-trade-error">${$0(O0.error||"")}</div>
      <div style="display:flex;gap:8px;margin-left:auto;">
        <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-ivory">Cancelar</button>
        <button type="button" onclick="window.app.proposeTrade()" ${Y?"":"disabled"} class="mp-btn mp-btn-green">${F8.trade} Proponer trato</button>
      </div>
    </div>
  `}function cE(){if(!O0)return;let J=S.players[O0.partnerId],{offTotal:Q,reqTotal:$}=PY();if(Q===0&&$===0){O0.error="Selecciona dinero o alguna escritura para negociar.",E9();return}if(J.isBot){if(Q<$*0.95){O0.error=`${J.name} rechaza el trato: considera que pierde valor.`,E9();return}AY()}else O0.error="",O0.confirmMode=!0,E9()}function AY(){if(!O0)return;let J=vX(),Q=S.players[O0.partnerId],$=Math.max(0,Math.min(J.money,O0.offMoney)),Z=Math.max(0,Math.min(Q.money,O0.reqMoney));J.money=J.money-$+Z,Q.money=Q.money+$-Z;let K=[...O0.offProps,...O0.reqProps];if(O0.offProps.forEach((W)=>{S.props[W].owner=Q.id}),O0.reqProps.forEach((W)=>{S.props[W].owner=J.id}),O0.offJail&&J.jailCards>0)J.jailCards--,Q.jailCards++;if(O0.reqJail&&Q.jailCards>0)Q.jailCards--,J.jailCards++;if(w9(),$>0)W0.spawnMoneyTransfer(W0.getPlayerWorldPos(J.id),W0.getPlayerWorldPos(Q.id),7,2278750);if(Z>0)W0.spawnMoneyTransfer(W0.getPlayerWorldPos(Q.id),W0.getPlayerWorldPos(J.id),7,2278750);K.forEach((W,U)=>W0.bounceTile(W,U*0.1)),K6("Negociación","¡TRATO CERRADO!",`${J.name} y ${Q.name} sellan el acuerdo`,J.color),U8("TRATO",`Acuerdo cerrado entre <b>${$0(J.name)}</b> y <b>${$0(Q.name)}</b>.`),l8(`Trato cerrado entre <b>${$0(J.name)}</b> y <b>${$0(Q.name)}</b>`);let X=O0.onCloseCallback;if(document.getElementById("trade-modal").classList.add("hidden"),O0=null,H8(),UJ(),X)X()}function UJ(){if(!S||!S.options||!S.options.autosave)return;if(S.phase==="GAME_OVER"||S.phase==="MOVING"||S.phase==="DEBT")return;try{let J={version:1,savedAt:Date.now(),theme:UY,state:{...S,pendingDebt:null}};localStorage.setItem(AX,JSON.stringify(J))}catch(J){}}function CY(){try{let J=localStorage.getItem(AX);if(!J)return null;let Q=JSON.parse(J);if(!Q||!Q.state||!Array.isArray(Q.state.players))return null;return Q}catch(J){return null}}function nE(){try{localStorage.removeItem(AX)}catch(J){}}function sE(){let J=CY();if(!J)return;if(WJ={},S=J.state,S.pendingDebt=null,S.phase==="MOVING"||S.phase==="ACTION")S.phase="POST_ROLL";if(!S.options)S.options={freeParkingPot:!!S.freeParkingPot,auctions:!1,botTrades:!1,autosave:!0,fastBots:!1,music:!1};if(!S.lastBotTradeTurn)S.lastBotTradeTurn={};if(h6=!!S.options.music,h6)PX();else p$();if(J.theme)_Y(J.theme);if(W0)Object.values(W0.tokenMeshes).forEach(($)=>W0.scene.remove($)),W0.tokenMeshes={},W0.jailAnim=null,W0.jailSirenTimer=0;document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden"),wX(),S.players.forEach(($)=>{WJ[$.id]=$.money}),O7();let Q=I8();if(l8(`Partida recuperada · Turno de <b>${$0(Q.name)}</b>`),H8(),s$("auto"),Q.isBot&&!Q.bankrupt)if(S.phase==="PRE_ROLL")setTimeout(()=>n$(),x6(750));else x$()}function z7(){[2,3,4].forEach((X)=>{let W=document.getElementById(`cnt-${X}`);if(W)W.classList.toggle("active",R6.count===X)}),[1000,1500,2000].forEach((X)=>{let W=document.getElementById(`money-${X}`);if(W)W.classList.toggle("active",R6.startMoney===X)});let J=document.getElementById("setup-close-btn");if(J)J.classList.toggle("hidden",!S);let Q=CY(),$=document.getElementById("btn-continue-save"),Z=document.getElementById("btn-continue-label");if($){if($.classList.toggle("hidden",!Q),Q&&Z){let X=Q.state.players[Q.state.turnIndex];Z.textContent=`Continuar partida (Ronda ${Q.state.turnNumber} · ${X?X.name:""})`}}let K=document.getElementById("setup-players");K.innerHTML="";for(let X=0;X<R6.count;X++){let W=R6.players[X],U=C9[W.colorIdx!==void 0?W.colorIdx:X%C9.length]||C9[0],Y=document.createElement("div");Y.className="mp-lobby-slot",Y.style.borderColor=U.color;let q=l9.map((H,G)=>`
      <button type="button" onclick="window.app.setToken(${X}, ${G})"
        class="mp-token-opt ${W.tokenIdx===G?"active":""}"
        style="background:${U.color}" title="${$0(H.label)}">
        ${F9(H.id)}
      </button>
    `).join(""),N=C9.map((H,G)=>`
      <button type="button" onclick="window.app.setColor(${X}, ${G})"
        class="mp-color-swatch ${W.colorIdx===G?"active":""}"
        style="background:${H.color}" title="${$0(H.label)}" aria-label="${$0(H.label)}"></button>
    `).join("");Y.innerHTML=`
      <div class="mp-lobby-slot-top">
        <input type="text" value="${$0(W.name)}" oninput="window.app.setName(${X}, this.value)"
          placeholder="Jugador ${X+1}" class="mp-lobby-name" />
        <button type="button" onclick="window.app.toggleBot(${X})" class="mp-role-pill ${W.isBot?"":"human"}">
          ${W.isBot?"CPU":"Humano"}
        </button>
      </div>
      <div class="mp-token-picker">${q}</div>
      <div class="mp-color-picker">
        <span class="mp-color-label">Color</span>
        <div class="mp-color-dots">${N}</div>
      </div>
    `,K.appendChild(Y)}}function iE(){if(WJ={},o0){if(o0.intervalId)clearInterval(o0.intervalId);if(o0.botTimer)clearTimeout(o0.botTimer);o0=null,document.getElementById("auction-modal").classList.add("hidden")}a6=null,document.getElementById("bot-offer-modal").classList.add("hidden");let J={freeParkingPot:!!document.getElementById("opt-free-parking")?.checked,auctions:!!document.getElementById("opt-auctions")?.checked,botTrades:!!document.getElementById("opt-bot-trades")?.checked,autosave:!!document.getElementById("opt-autosave")?.checked,fastBots:!!document.getElementById("opt-fast-bots")?.checked,music:!!document.getElementById("opt-music")?.checked};if(S=VE(R6.players.slice(0,R6.count),R6.startMoney,J),h6=J.music,h6)PX();else p$();if(W0){if(Object.values(W0.tokenMeshes).forEach(($)=>W0.scene.remove($)),W0.tokenMeshes={},W0.jailCage)W0.jailCage.visible=!1,W0.jailAnim=null,W0.jailSirenTimer=0}U8("INICIO","Arranca <b>Monopoly Dos Hermanas 3D</b>. Estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden"),wX(),S.players.forEach(($)=>{WJ[$.id]=$.money}),O7();let Q=I8();if(l8(`Turno de <b>${$0(Q.name)}</b> — Arrastra para rotar el tablero 3D`),H8(),s$("auto"),UJ(),Q.isBot)setTimeout(()=>n$(),x6(800))}var tU={day:{label:"Tarde",dot:"#38bdf8"},sunset:{label:"Atardecer",dot:"#fb923c"},night:{label:"Noche",dot:"#1e3a8a"},galaxy:{label:"Galaxia",dot:"#7c3aed"}};function _Y(J){UY=J,W0.setTheme(J);let Q=tU[J]||tU.day,$=document.getElementById("theme-btn-label"),Z=document.getElementById("theme-dot");if($)$.textContent=Q.label;if(Z)Z.style.background=Q.dot;["day","sunset","night","galaxy"].forEach((K)=>{let X=K===J,W=document.getElementById(`th-${K}`);if(W)W.classList.toggle("active",X);let U=document.getElementById(`setup-th-${K}`);if(U)U.classList.toggle("active",X)}),fX()}function fX(){let J=document.getElementById("theme-popover"),Q=document.getElementById("menu-popover");if(J)J.classList.add("hidden");if(Q)Q.classList.add("hidden")}function oE(){let J=document.getElementById("theme-popover"),Q=document.getElementById("menu-popover");if(Q)Q.classList.add("hidden");if(J)J.classList.toggle("hidden")}function aE(){let J=document.getElementById("menu-popover"),Q=document.getElementById("theme-popover");if(Q)Q.classList.add("hidden");if(J)J.classList.toggle("hidden");O7()}var eU={auto:"Auto",overview:"Tablero",street:"Calle"},MX=["auto","overview","street"];function s$(J){y$=eU[J]?J:"auto";let Q=S?I8().pos:0;if(W0)W0.setCameraPreset(y$,Q);let $=document.getElementById("cam-btn-label");if($)$.textContent=eU[y$]}function rE(){let J=(MX.indexOf(y$)+1)%MX.length;s$(MX[J])}function IY(J){let Q=J!=="log",$=document.getElementById("ov-pane-players"),Z=document.getElementById("ov-pane-log"),K=document.getElementById("ov-tab-players"),X=document.getElementById("ov-tab-log");if($)$.classList.toggle("hidden",!Q);if(Z)Z.classList.toggle("hidden",Q);if(K)K.classList.toggle("active",Q);if(X)X.classList.toggle("active",!Q)}function wY(J){if(v$=typeof J==="boolean"?J:!v$,v$)IY("players");document.getElementById("mobile-drawer").classList.toggle("hidden",!v$)}function tE(){LX=!LX,document.getElementById("history-drawer").classList.toggle("hidden",!LX)}function O7(){let J=document.getElementById("menu-sound-ico"),Q=document.getElementById("menu-sound-badge");if(J)J.innerHTML=L7?F8.soundOn:F8.soundOff;if(Q)Q.textContent=L7?"ON":"OFF",Q.classList.toggle("on",L7);let $=document.getElementById("menu-music-badge");if($)$.textContent=h6?"ON":"OFF",$.classList.toggle("on",h6);let Z=!!(S&&S.options&&S.options.fastBots),K=document.getElementById("menu-fastbots-badge");if(K)K.textContent=Z?"x2":"x1",K.classList.toggle("on",Z)}function eE(){if(h6=!h6,S&&S.options)S.options.music=h6;if(h6)PX();else p$();O7()}function JD(){if(!S||!S.options)return;S.options.fastBots=!S.options.fastBots,O7(),UJ()}document.addEventListener("click",(J)=>{if(!J.target.closest(".mp-theme-wrap"))fX()});window.app={roll:qY,endTurn:c$,payJailFine:IE,useJailCard:wE,retryPayDebt:CE,bankruptcy:_E,openProps:LY,renderProps:OY,openTrade:MY,closeTrade:lE,tradeSelectPartner:(J)=>{BY(J),E9()},tradeSetMoney:(J,Q)=>{if(!O0)return;let $=J==="off"?vX():S.players[O0.partnerId],Z=Math.max(0,Math.min($.money,Math.round(Q||0)));if(J==="off")O0.offMoney=Z;else O0.reqMoney=Z;O0.error="",E9()},tradeAddMoney:(J,Q)=>{if(!O0)return;let $=J==="off"?O0.offMoney:O0.reqMoney;window.app.tradeSetMoney(J,$+Q)},tradeToggleProp:(J,Q)=>{if(!O0)return;let $=J==="off"?O0.offProps:O0.reqProps;if($.has(Q))$.delete(Q);else $.add(Q);O0.error="",E9()},tradeToggleJail:(J)=>{if(!O0)return;if(J==="off")O0.offJail=!O0.offJail;else O0.reqJail=!O0.reqJail;O0.error="",E9()},tradeBack:()=>{if(O0)O0.confirmMode=!1,E9()},proposeTrade:cE,commitTrade:AY,auctionBid:kY,auctionFold:jE,auctionSelectHuman:(J)=>{if(o0)o0.selectedHumanId=J,XQ()},acceptBotOffer:fE,declineBotOffer:yE,counterBotOffer:bE,inspect:RY,buildHouse:pE,sellHouse:mE,mortgage:uE,unmortgage:dE,openSetup:()=>{z7(),document.getElementById("setup-modal").classList.remove("hidden")},setCount:(J)=>{R6.count=J,z7()},setStartMoney:(J)=>{R6.startMoney=J,z7()},setToken:(J,Q)=>{R6.players[J].tokenIdx=Q,z7()},setColor:(J,Q)=>{R6.players[J].colorIdx=Q,z7()},setName:(J,Q)=>{R6.players[J].name=Q},toggleBot:(J)=>{R6.players[J].isBot=!R6.players[J].isBot,z7()},startNewGame:iE,continueSavedGame:sE,setTheme:_Y,toggleThemeMenu:oE,toggleMainMenu:aE,closeMenus:fX,setCam:s$,cycleCam:rE,toggleDrawer:wY,setOverviewTab:IY,toggleHistory:tE,toggleMusic:eE,toggleFastBots:JD,toggleSound:()=>{L7=!L7,O7()}};O7();W0=new zX(document.getElementById("canvas-root"),(J)=>RY(J));z7();
