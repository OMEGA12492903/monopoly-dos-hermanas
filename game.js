var KX="188",A7={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},P7={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},WX=0,$Z=1,XX=2;var DJ=1,AQ=2,T6=3,S6=0,$9=1,U9=2,s7=0,kJ=1,y9=2,ZZ=3,KZ=4,YX=5;var j6=100,UX=101,HX=102,qX=103,GX=104,NX=200,FX=201,EX=202,DX=203,kX=204,OX=205,RX=206,VX=207,LX=208,zX=209,MX=210,BX=211,AX=212,PX=213,CX=214,_X=0,IX=1,wX=2,WZ=3,TX=4,SX=5,jX=6,vX=7,fX=0,yX=1,bX=2,n9=0,XZ=1,YZ=2,UZ=3,OJ=4,HZ=5,qZ=6,GZ=7;var i7=301,C7=302,RJ=303,VJ=304,LJ=1000,PQ=1001,hX=1002,O9=1003,CQ=1004;var NZ=1005;var B9=1006,xX=1007;var v6=1008;var b9=1009,gX=1010,pX=1011,zJ=1012,FZ=1013,_7=1014,s9=1015,i9=1016,EZ=1017,DZ=1018,o7=1020,mX=35902,uX=35899,dX=1021,lX=1022,G7=1023,a7=1026,N7=1027,cX=1028,kZ=1029,r7=1030,OZ=1031;var RZ=1033,_Q=33776,IQ=33777,wQ=33778,TQ=33779,VZ=35840,LZ=35841,zZ=35842,MZ=35843,BZ=36196,AZ=37492,PZ=37496,CZ=37488,_Z=37489,SQ=37490,IZ=37491,wZ=37808,TZ=37809,SZ=37810,jZ=37811,vZ=37812,fZ=37813,yZ=37814,bZ=37815,hZ=37816,xZ=37817,gZ=37818,pZ=37819,mZ=37820,uZ=37821,dZ=36492,lZ=36494,cZ=36495,nZ=36283,sZ=36284,jQ=36285,iZ=36286;var oZ=0,nX=1,t7="",I7="srgb",aZ="srgb-linear",rZ="linear",C8="srgb";var sX=512,iX=513,oX=514,tZ=515,aX=516,rX=517,eZ=518,JK=519;var QK="300 es",$K=2000;function gY(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var pY={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")pY.Float16Array=Float16Array;function mY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function HJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function tX(){let J=HJ("canvas");return J.style.display="block",J}var kW={},C6=null;function qJ(...J){let Q="THREE."+J.shift();if(C6)C6("log",Q,...J);else console.log(Q,...J)}function eX(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function l0(...J){J=eX(J);let Q="THREE."+J.shift();if(C6)C6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function u0(...J){J=eX(J);let Q="THREE."+J.shift();if(C6)C6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function c9(...J){let Q=J.join(" ");if(Q in kW)return;kW[Q]=!0,l0(...J)}function J5(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var Q5={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class o9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var J9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],OW=1234567,WJ=Math.PI/180,_6=180/Math.PI;function F7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(J9[J&255]+J9[J>>8&255]+J9[J>>16&255]+J9[J>>24&255]+"-"+J9[Q&255]+J9[Q>>8&255]+"-"+J9[Q>>16&15|64]+J9[Q>>24&255]+"-"+J9[$&63|128]+J9[$>>8&255]+"-"+J9[$>>16&255]+J9[$>>24&255]+J9[Z&255]+J9[Z>>8&255]+J9[Z>>16&255]+J9[Z>>24&255]).toLowerCase()}function r0(J,Q,$){return Math.max(Q,Math.min($,J))}function ZK(J,Q){return(J%Q+Q)%Q}function uY(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function dY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function XJ(J,Q,$){return(1-$)*J+$*Q}function lY(J,Q,$,Z){return XJ(J,Q,1-Math.exp(-$*Z))}function cY(J,Q=1){return Q-Math.abs(ZK(J,Q*2)-Q)}function nY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function sY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function iY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function oY(J,Q){return J+Math.random()*(Q-J)}function aY(J){return J*(0.5-Math.random())}function rY(J){if(J!==void 0)OW=J;let Q=OW+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function tY(J){return J*WJ}function eY(J){return J*_6}function JU(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function QU(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function MJ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function $U(J,Q,$,Z,K){let{cos:W,sin:X}=Math,Y=W($/2),U=X($/2),H=W((Q+Z)/2),q=X((Q+Z)/2),N=W((Q-Z)/2),G=X((Q-Z)/2),k=W((Z-Q)/2),O=X((Z-Q)/2);switch(K){case"XYX":J.set(Y*q,U*N,U*G,Y*H);break;case"YZY":J.set(U*G,Y*q,U*N,Y*H);break;case"ZXZ":J.set(U*N,U*G,Y*q,Y*H);break;case"XZX":J.set(Y*q,U*O,U*k,Y*H);break;case"YXY":J.set(U*k,Y*q,U*O,Y*H);break;case"ZYZ":J.set(U*O,U*k,Y*q,Y*H);break;default:l0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function vQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function KK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=vQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function WK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=vQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var w7={DEG2RAD:WJ,RAD2DEG:_6,generateUUID:F7,clamp:r0,euclideanModulo:ZK,mapLinear:uY,inverseLerp:dY,lerp:XJ,damp:lY,pingpong:cY,smoothstep:nY,smootherstep:sY,randInt:iY,randFloat:oY,randFloatSpread:aY,seededRandom:rY,degToRad:tY,radToDeg:eY,isPowerOfTwo:JU,ceilPowerOfTwo:QU,floorPowerOfTwo:MJ,setQuaternionFromProperEuler:$U,normalize:WK,denormalize:KK};class o{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(r0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(r0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class A9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,X){let Y=$[Z+0],U=$[Z+1],H=$[Z+2],q=$[Z+3],N=K[W+0],G=K[W+1],k=K[W+2],O=K[W+3];if(q!==O||Y!==N||U!==G||H!==k){let M=Y*N+U*G+H*k+q*O;if(M<0)N=-N,G=-G,k=-k,O=-O,M=-M;let D=1-X;if(M<0.9995){let E=Math.acos(M),A=Math.sin(E);D=Math.sin(D*E)/A,X=Math.sin(X*E)/A,Y=Y*D+N*X,U=U*D+G*X,H=H*D+k*X,q=q*D+O*X}else{Y=Y*D+N*X,U=U*D+G*X,H=H*D+k*X,q=q*D+O*X;let E=1/Math.sqrt(Y*Y+U*U+H*H+q*q);Y*=E,U*=E,H*=E,q*=E}}J[Q]=Y,J[Q+1]=U,J[Q+2]=H,J[Q+3]=q}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let X=$[Z],Y=$[Z+1],U=$[Z+2],H=$[Z+3],q=K[W],N=K[W+1],G=K[W+2],k=K[W+3];return J[Q]=X*k+H*q+Y*G-U*N,J[Q+1]=Y*k+H*N+U*q-X*G,J[Q+2]=U*k+H*G+X*N-Y*q,J[Q+3]=H*k-X*q-Y*N-U*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,X=Math.cos,Y=Math.sin,U=X($/2),H=X(Z/2),q=X(K/2),N=Y($/2),G=Y(Z/2),k=Y(K/2);switch(W){case"XYZ":this._x=N*H*q+U*G*k,this._y=U*G*q-N*H*k,this._z=U*H*k+N*G*q,this._w=U*H*q-N*G*k;break;case"YXZ":this._x=N*H*q+U*G*k,this._y=U*G*q-N*H*k,this._z=U*H*k-N*G*q,this._w=U*H*q+N*G*k;break;case"ZXY":this._x=N*H*q-U*G*k,this._y=U*G*q+N*H*k,this._z=U*H*k+N*G*q,this._w=U*H*q-N*G*k;break;case"ZYX":this._x=N*H*q-U*G*k,this._y=U*G*q+N*H*k,this._z=U*H*k-N*G*q,this._w=U*H*q+N*G*k;break;case"YZX":this._x=N*H*q+U*G*k,this._y=U*G*q+N*H*k,this._z=U*H*k-N*G*q,this._w=U*H*q-N*G*k;break;case"XZY":this._x=N*H*q-U*G*k,this._y=U*G*q-N*H*k,this._z=U*H*k+N*G*q,this._w=U*H*q+N*G*k;break;default:l0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],X=Q[5],Y=Q[9],U=Q[2],H=Q[6],q=Q[10],N=$+X+q;if(N>0){let G=0.5/Math.sqrt(N+1);this._w=0.25/G,this._x=(H-Y)*G,this._y=(K-U)*G,this._z=(W-Z)*G}else if($>X&&$>q){let G=2*Math.sqrt(1+$-X-q);this._w=(H-Y)/G,this._x=0.25*G,this._y=(Z+W)/G,this._z=(K+U)/G}else if(X>q){let G=2*Math.sqrt(1+X-$-q);this._w=(K-U)/G,this._x=(Z+W)/G,this._y=0.25*G,this._z=(Y+H)/G}else{let G=2*Math.sqrt(1+q-$-X);this._w=(W-Z)/G,this._x=(K+U)/G,this._y=(Y+H)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(r0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=Q._x,Y=Q._y,U=Q._z,H=Q._w;return this._x=$*H+W*X+Z*U-K*Y,this._y=Z*H+W*Y+K*X-$*U,this._z=K*H+W*U+$*Y-Z*X,this._w=W*H-$*X-Z*Y-K*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=this.dot(J);if(X<0)$=-$,Z=-Z,K=-K,W=-W,X=-X;let Y=1-Q;if(X<0.9995){let U=Math.acos(X),H=Math.sin(U);Y=Math.sin(Y*U)/H,Q=Math.sin(Q*U)/H,this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+K*Q,this._w=this._w*Y+W*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+K*Q,this._w=this._w*Y+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(RW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(RW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,X=J.z,Y=J.w,U=2*(W*Z-X*$),H=2*(X*Q-K*Z),q=2*(K*$-W*Q);return this.x=Q+Y*U+W*q-X*H,this.y=$+Y*H+X*U-K*q,this.z=Z+Y*q+K*H-W*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this.z=r0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this.z=r0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(r0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,X=Q.y,Y=Q.z;return this.x=Z*Y-K*X,this.y=K*W-$*Y,this.z=$*X-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return P$.copy(this).projectOnVector(J),this.sub(P$)}reflect(J){return this.sub(P$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(r0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var P$=new w,RW=new A9;class o0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,X,Y,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,Y,U)}set(J,Q,$,Z,K,W,X,Y,U){let H=this.elements;return H[0]=J,H[1]=Z,H[2]=X,H[3]=Q,H[4]=K,H[5]=Y,H[6]=$,H[7]=W,H[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[3],Y=$[6],U=$[1],H=$[4],q=$[7],N=$[2],G=$[5],k=$[8],O=Z[0],M=Z[3],D=Z[6],E=Z[1],A=Z[4],B=Z[7],P=Z[2],I=Z[5],V=Z[8];return K[0]=W*O+X*E+Y*P,K[3]=W*M+X*A+Y*I,K[6]=W*D+X*B+Y*V,K[1]=U*O+H*E+q*P,K[4]=U*M+H*A+q*I,K[7]=U*D+H*B+q*V,K[2]=N*O+G*E+k*P,K[5]=N*M+G*A+k*I,K[8]=N*D+G*B+k*V,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],H=J[8];return Q*W*H-Q*X*U-$*K*H+$*X*Y+Z*K*U-Z*W*Y}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],H=J[8],q=H*W-X*U,N=X*Y-H*K,G=U*K-W*Y,k=Q*q+$*N+Z*G;if(k===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/k;return J[0]=q*O,J[1]=(Z*U-H*$)*O,J[2]=(X*$-Z*W)*O,J[3]=N*O,J[4]=(H*Q-Z*Y)*O,J[5]=(Z*K-X*Q)*O,J[6]=G*O,J[7]=($*Y-U*Q)*O,J[8]=(W*Q-$*K)*O,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,X){let Y=Math.cos(K),U=Math.sin(K);return this.set($*Y,$*U,-$*(Y*W+U*X)+W+J,-Z*U,Z*Y,-Z*(-U*W+Y*X)+X+Q,0,0,1),this}scale(J,Q){return c9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(C$.makeScale(J,Q)),this}rotate(J){return c9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(C$.makeRotation(-J)),this}translate(J,Q){return c9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(C$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var C$=new o0,VW=new o0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),LW=new o0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function ZU(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,X){if(this.enabled===!1||W===X||!W||!X)return K;if(this.spaces[W].transfer==="srgb")K.r=q7(K.r),K.g=q7(K.g),K.b=q7(K.b);if(this.spaces[W].primaries!==this.spaces[X].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")K.r=P6(K.r),K.g=P6(K.g),K.b=P6(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,X){return K.copy(this.spaces[X].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:VW,fromXYZ:LW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:VW,fromXYZ:LW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var U8=ZU();function q7(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function P6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var Y6;class XK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(Y6===void 0)Y6=HJ("canvas");Y6.width=J.width,Y6.height=J.height;let Z=Y6.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=Y6}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=HJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=q7(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(q7(Q[$]/255)*255);else Q[$]=q7(Q[$]);return{data:Q,width:J.width,height:J.height}}else return l0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var KU=0;class BJ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:KU++}),this.uuid=F7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,X=Z.length;W<X;W++)if(Z[W].isDataTexture)K.push(_$(Z[W].image));else K.push(_$(Z[W]))}else K=_$(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function _$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return XK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return l0("Texture: Unable to serialize Texture."),{}}var WU=0,I$=new w;class r8 extends o9{constructor(J=r8.DEFAULT_IMAGE,Q=r8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,X=1023,Y=1009,U=r8.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:WU++}),this.uuid=F7(),this.name="",this.source=new BJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=U,this.format=X,this.internalFormat=null,this.type=Y,this.offset=new o(0,0),this.repeat=new o(1,1),this.center=new o(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new o0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(I$).x}get height(){return this.source.getSize(I$).y}get depth(){return this.source.getSize(I$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){l0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){l0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}r8.DEFAULT_IMAGE=null;r8.DEFAULT_MAPPING=300;r8.DEFAULT_ANISOTROPY=1;class T8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=r0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,X=0.1,Y=J.elements,U=Y[0],H=Y[4],q=Y[8],N=Y[1],G=Y[5],k=Y[9],O=Y[2],M=Y[6],D=Y[10];if(Math.abs(H-N)<0.01&&Math.abs(q-O)<0.01&&Math.abs(k-M)<0.01){if(Math.abs(H+N)<0.1&&Math.abs(q+O)<0.1&&Math.abs(k+M)<0.1&&Math.abs(U+G+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let A=(U+1)/2,B=(G+1)/2,P=(D+1)/2,I=(H+N)/4,V=(q+O)/4,F=(k+M)/4;if(A>B&&A>P)if(A<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(A),Z=I/$,K=V/$;else if(B>P)if(B<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(B),$=I/Z,K=F/Z;else if(P<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(P),$=V/K,Z=F/K;return this.set($,Z,K,Q),this}let E=Math.sqrt((M-k)*(M-k)+(q-O)*(q-O)+(N-H)*(N-H));if(Math.abs(E)<0.001)E=1;return this.x=(M-k)/E,this.y=(q-O)/E,this.z=(N-H)/E,this.w=Math.acos((U+G+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this.z=r0(this.z,J.z,Q.z),this.w=r0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this.z=r0(this.z,J,Q),this.w=r0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(r0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class YK extends o9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new T8(0,0,J,Q),this.scissorTest=!1,this.viewport=new T8(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new r8({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,W=this.textures.length;K<W;K++){let X=this.textures[K],Y=X.images?X.images[0]:X.image;if(Y.width=J,Y.height=Q,Y.depth=$,X.isData3DTexture!==!0)X.isArrayTexture=Y.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new BJ(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class P9 extends YK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class fQ extends r8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class UK extends r8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class V8{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,X,Y,U,H,q,N,G,k,O,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,Y,U,H,q,N,G,k,O,M)}set(J,Q,$,Z,K,W,X,Y,U,H,q,N,G,k,O,M){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=Z,D[1]=K,D[5]=W,D[9]=X,D[13]=Y,D[2]=U,D[6]=H,D[10]=q,D[14]=N,D[3]=G,D[7]=k,D[11]=O,D[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new V8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/U6.setFromMatrixColumn(J,0).length(),K=1/U6.setFromMatrixColumn(J,1).length(),W=1/U6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),X=Math.sin($),Y=Math.cos(Z),U=Math.sin(Z),H=Math.cos(K),q=Math.sin(K);if(J.order==="XYZ"){let N=W*H,G=W*q,k=X*H,O=X*q;Q[0]=Y*H,Q[4]=-Y*q,Q[8]=U,Q[1]=G+k*U,Q[5]=N-O*U,Q[9]=-X*Y,Q[2]=O-N*U,Q[6]=k+G*U,Q[10]=W*Y}else if(J.order==="YXZ"){let N=Y*H,G=Y*q,k=U*H,O=U*q;Q[0]=N+O*X,Q[4]=k*X-G,Q[8]=W*U,Q[1]=W*q,Q[5]=W*H,Q[9]=-X,Q[2]=G*X-k,Q[6]=O+N*X,Q[10]=W*Y}else if(J.order==="ZXY"){let N=Y*H,G=Y*q,k=U*H,O=U*q;Q[0]=N-O*X,Q[4]=-W*q,Q[8]=k+G*X,Q[1]=G+k*X,Q[5]=W*H,Q[9]=O-N*X,Q[2]=-W*U,Q[6]=X,Q[10]=W*Y}else if(J.order==="ZYX"){let N=W*H,G=W*q,k=X*H,O=X*q;Q[0]=Y*H,Q[4]=k*U-G,Q[8]=N*U+O,Q[1]=Y*q,Q[5]=O*U+N,Q[9]=G*U-k,Q[2]=-U,Q[6]=X*Y,Q[10]=W*Y}else if(J.order==="YZX"){let N=W*Y,G=W*U,k=X*Y,O=X*U;Q[0]=Y*H,Q[4]=O-N*q,Q[8]=k*q+G,Q[1]=q,Q[5]=W*H,Q[9]=-X*H,Q[2]=-U*H,Q[6]=G*q+k,Q[10]=N-O*q}else if(J.order==="XZY"){let N=W*Y,G=W*U,k=X*Y,O=X*U;Q[0]=Y*H,Q[4]=-q,Q[8]=U*H,Q[1]=N*q+O,Q[5]=W*H,Q[9]=G*q-k,Q[2]=k*q-G,Q[6]=X*H,Q[10]=O*q+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(XU,J,YU)}lookAt(J,Q,$){let Z=this.elements;if(D9.subVectors(J,Q),D9.lengthSq()===0)D9.z=1;if(D9.normalize(),L7.crossVectors($,D9),L7.lengthSq()===0){if(Math.abs($.z)===1)D9.x+=0.0001;else D9.z+=0.0001;D9.normalize(),L7.crossVectors($,D9)}return L7.normalize(),lJ.crossVectors(D9,L7),Z[0]=L7.x,Z[4]=lJ.x,Z[8]=D9.x,Z[1]=L7.y,Z[5]=lJ.y,Z[9]=D9.y,Z[2]=L7.z,Z[6]=lJ.z,Z[10]=D9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[4],Y=$[8],U=$[12],H=$[1],q=$[5],N=$[9],G=$[13],k=$[2],O=$[6],M=$[10],D=$[14],E=$[3],A=$[7],B=$[11],P=$[15],I=Z[0],V=Z[4],F=Z[8],R=Z[12],_=Z[1],j=Z[5],T=Z[9],f=Z[13],h=Z[2],v=Z[6],p=Z[10],n=Z[14],x=Z[3],s=Z[7],l=Z[11],a=Z[15];return K[0]=W*I+X*_+Y*h+U*x,K[4]=W*V+X*j+Y*v+U*s,K[8]=W*F+X*T+Y*p+U*l,K[12]=W*R+X*f+Y*n+U*a,K[1]=H*I+q*_+N*h+G*x,K[5]=H*V+q*j+N*v+G*s,K[9]=H*F+q*T+N*p+G*l,K[13]=H*R+q*f+N*n+G*a,K[2]=k*I+O*_+M*h+D*x,K[6]=k*V+O*j+M*v+D*s,K[10]=k*F+O*T+M*p+D*l,K[14]=k*R+O*f+M*n+D*a,K[3]=E*I+A*_+B*h+P*x,K[7]=E*V+A*j+B*v+P*s,K[11]=E*F+A*T+B*p+P*l,K[15]=E*R+A*f+B*n+P*a,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],X=J[5],Y=J[9],U=J[13],H=J[2],q=J[6],N=J[10],G=J[14],k=J[3],O=J[7],M=J[11],D=J[15],E=Y*G-U*N,A=X*G-U*q,B=X*N-Y*q,P=W*G-U*H,I=W*N-Y*H,V=W*q-X*H;return Q*(O*E-M*A+D*B)-$*(k*E-M*P+D*I)+Z*(k*A-O*P+D*V)-K*(k*B-O*I+M*V)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],X=J[9],Y=J[2],U=J[6],H=J[10];return Q*(W*H-X*U)-$*(K*H-X*Y)+Z*(K*U-W*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],H=J[8],q=J[9],N=J[10],G=J[11],k=J[12],O=J[13],M=J[14],D=J[15],E=Q*X-$*W,A=Q*Y-Z*W,B=Q*U-K*W,P=$*Y-Z*X,I=$*U-K*X,V=Z*U-K*Y,F=H*O-q*k,R=H*M-N*k,_=H*D-G*k,j=q*M-N*O,T=q*D-G*O,f=N*D-G*M,h=E*f-A*T+B*j+P*_-I*R+V*F;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/h;return J[0]=(X*f-Y*T+U*j)*v,J[1]=(Z*T-$*f-K*j)*v,J[2]=(O*V-M*I+D*P)*v,J[3]=(N*I-q*V-G*P)*v,J[4]=(Y*_-W*f-U*R)*v,J[5]=(Q*f-Z*_+K*R)*v,J[6]=(M*B-k*V-D*A)*v,J[7]=(H*V-N*B+G*A)*v,J[8]=(W*T-X*_+U*F)*v,J[9]=($*_-Q*T-K*F)*v,J[10]=(k*I-O*B+D*E)*v,J[11]=(q*B-H*I-G*E)*v,J[12]=(X*R-W*j-Y*F)*v,J[13]=(Q*j-$*R+Z*F)*v,J[14]=(O*A-k*P-M*E)*v,J[15]=(H*P-q*A+N*E)*v,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,X=J.y,Y=J.z,U=K*W,H=K*X;return this.set(U*W+$,U*X-Z*Y,U*Y+Z*X,0,U*X+Z*Y,H*X+$,H*Y-Z*W,0,U*Y-Z*X,H*Y+Z*W,K*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,X=Q._z,Y=Q._w,U=K+K,H=W+W,q=X+X,N=K*U,G=K*H,k=K*q,O=W*H,M=W*q,D=X*q,E=Y*U,A=Y*H,B=Y*q,P=$.x,I=$.y,V=$.z;return Z[0]=(1-(O+D))*P,Z[1]=(G+B)*P,Z[2]=(k-A)*P,Z[3]=0,Z[4]=(G-B)*I,Z[5]=(1-(N+D))*I,Z[6]=(M+E)*I,Z[7]=0,Z[8]=(k+A)*V,Z[9]=(M-E)*V,Z[10]=(1-(N+O))*V,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=U6.set(Z[0],Z[1],Z[2]).length(),X=U6.set(Z[4],Z[5],Z[6]).length(),Y=U6.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;S9.copy(this);let U=1/W,H=1/X,q=1/Y;return S9.elements[0]*=U,S9.elements[1]*=U,S9.elements[2]*=U,S9.elements[4]*=H,S9.elements[5]*=H,S9.elements[6]*=H,S9.elements[8]*=q,S9.elements[9]*=q,S9.elements[10]*=q,Q.setFromRotationMatrix(S9),$.x=W,$.y=X,$.z=Y,this}makePerspective(J,Q,$,Z,K,W,X=2000,Y=!1){let U=this.elements,H=2*K/(Q-J),q=2*K/($-Z),N=(Q+J)/(Q-J),G=($+Z)/($-Z),k,O;if(Y)k=K/(W-K),O=W*K/(W-K);else if(X===2000)k=-(W+K)/(W-K),O=-2*W*K/(W-K);else if(X===2001)k=-W/(W-K),O=-W*K/(W-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return U[0]=H,U[4]=0,U[8]=N,U[12]=0,U[1]=0,U[5]=q,U[9]=G,U[13]=0,U[2]=0,U[6]=0,U[10]=k,U[14]=O,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,X=2000,Y=!1){let U=this.elements,H=2/(Q-J),q=2/($-Z),N=-(Q+J)/(Q-J),G=-($+Z)/($-Z),k,O;if(Y)k=1/(W-K),O=W/(W-K);else if(X===2000)k=-2/(W-K),O=-(W+K)/(W-K);else if(X===2001)k=-1/(W-K),O=-K/(W-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return U[0]=H,U[4]=0,U[8]=0,U[12]=N,U[1]=0,U[5]=q,U[9]=0,U[13]=G,U[2]=0,U[6]=0,U[10]=k,U[14]=O,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var U6=new w,S9=new V8,XU=new w(0,0,0),YU=new w(1,1,1),L7=new w,lJ=new w,D9=new w,zW=new V8,MW=new A9;class s8{constructor(J=0,Q=0,$=0,Z=s8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],X=Z[8],Y=Z[1],U=Z[5],H=Z[9],q=Z[2],N=Z[6],G=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(r0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-H,G),this._z=Math.atan2(-W,K);else this._x=Math.atan2(N,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-r0(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(X,G),this._z=Math.atan2(Y,U);else this._y=Math.atan2(-q,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(r0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-q,G),this._z=Math.atan2(-W,U);else this._y=0,this._z=Math.atan2(Y,K);break;case"ZYX":if(this._y=Math.asin(-r0(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(N,G),this._z=Math.atan2(Y,K);else this._x=0,this._z=Math.atan2(-W,U);break;case"YZX":if(this._z=Math.asin(r0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-H,U),this._y=Math.atan2(-q,K);else this._x=0,this._y=Math.atan2(X,G);break;case"XZY":if(this._z=Math.asin(-r0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(N,U),this._y=Math.atan2(X,K);else this._x=Math.atan2(-H,G),this._y=0;break;default:l0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return zW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(zW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return MW.setFromEuler(this),this.setFromQuaternion(MW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}s8.DEFAULT_ORDER="XYZ";class AJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var UU=0,BW=new w,H6=new A9,W7=new V8,cJ=new w,o6=new w,HU=new w,qU=new A9,AW=new w(1,0,0),PW=new w(0,1,0),CW=new w(0,0,1),_W={type:"added"},GU={type:"removed"},q6={type:"childadded",child:null},w$={type:"childremoved",child:null},T$=!0,S$=!0;class i8 extends o9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:UU++}),this.uuid=F7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i8.DEFAULT_UP.clone();let J=new w,Q=new s8,$=new A9,Z=new w(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new V8},normalMatrix:{value:new o0}}),this.matrix=new V8,this.matrixWorld=new V8,this.matrixAutoUpdate=T$,this.matrixWorldAutoUpdate=S$,this.matrixWorldNeedsUpdate=!1,this.layers=new AJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return H6.setFromAxisAngle(J,Q),this.quaternion.multiply(H6),this}rotateOnWorldAxis(J,Q){return H6.setFromAxisAngle(J,Q),this.quaternion.premultiply(H6),this}rotateX(J){return this.rotateOnAxis(AW,J)}rotateY(J){return this.rotateOnAxis(PW,J)}rotateZ(J){return this.rotateOnAxis(CW,J)}translateOnAxis(J,Q){return BW.copy(J).applyQuaternion(this.quaternion),this.position.add(BW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(AW,J)}translateY(J){return this.translateOnAxis(PW,J)}translateZ(J){return this.translateOnAxis(CW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(W7.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)cJ.copy(J);else cJ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),o6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)W7.lookAt(o6,cJ,this.up);else W7.lookAt(cJ,o6,this.up);if(this.quaternion.setFromRotationMatrix(W7),Z)W7.extractRotation(Z.matrixWorld),H6.setFromRotationMatrix(W7),this.quaternion.premultiply(H6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return u0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(_W),q6.child=J,this.dispatchEvent(q6),q6.child=null;else u0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(GU),w$.child=J,this.dispatchEvent(w$),w$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),W7.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),W7.multiply(J.parent.matrixWorld);return J.applyMatrix4(W7),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(_W),q6.child=J,this.dispatchEvent(q6),q6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(o6,J,HU),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(o6,qU,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,X=K.length;W<X;W++)K[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((X)=>({...X})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(X,Y){if(X[Y.uuid]===void 0)X[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let Y=X.shapes;if(Array.isArray(Y))for(let U=0,H=Y.length;U<H;U++){let q=Y[U];K(J.shapes,q)}else K(J.shapes,Y)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let Y=0,U=this.material.length;Y<U;Y++)X.push(K(J.materials,this.material[Y]));Z.material=X}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let X=0;X<this.children.length;X++)Z.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let X=0;X<this.animations.length;X++){let Y=this.animations[X];Z.animations.push(K(J.animations,Y))}}if(Q){let X=W(J.geometries),Y=W(J.materials),U=W(J.textures),H=W(J.images),q=W(J.shapes),N=W(J.skeletons),G=W(J.animations),k=W(J.nodes);if(X.length>0)$.geometries=X;if(Y.length>0)$.materials=Y;if(U.length>0)$.textures=U;if(H.length>0)$.images=H;if(q.length>0)$.shapes=q;if(N.length>0)$.skeletons=N;if(G.length>0)$.animations=G;if(k.length>0)$.nodes=k}return $.object=Z,$;function W(X){let Y=[];for(let U in X){let H=X[U];delete H.metadata,Y.push(H)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return c9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),T$}static set DEFAULT_MATRIX_AUTO_UPDATE(J){c9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),T$=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return c9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),S$}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){c9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),S$=J}}i8.DEFAULT_UP=new w(0,1,0);class t0 extends i8{constructor(){super();this.isGroup=!0,this.type="Group"}}var NU={type:"move"};class PJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new t0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new t0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new t0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,X=this._targetRay,Y=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){W=!0;for(let O of J.hand.values()){let M=Q.getJointPose(O,$),D=this._getHandJoint(U,O);if(M!==null)D.matrix.fromArray(M.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=M.radius;D.visible=M!==null}let H=U.joints["index-finger-tip"],q=U.joints["thumb-tip"],N=H.position.distanceTo(q.position),G=0.02,k=0.005;if(U.inputState.pinching&&N>G+k)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&N<=G-k)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(NU)}}}if(X!==null)X.visible=Z!==null;if(Y!==null)Y.visible=K!==null;if(U!==null)U.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new t0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var $5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},j9={h:0,s:0,l:0},g7={h:0,s:0,l:0};function j$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class i0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,U8.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=U8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,U8.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=U8.workingColorSpace){if(J=ZK(J,1),Q=r0(Q,0,1),$=r0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=j$(W,K,J+0.3333333333333333),this.g=j$(W,K,J),this.b=j$(W,K,J-0.3333333333333333)}return U8.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)l0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],X=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:l0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else l0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=$5[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else l0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=q7(J.r),this.g=q7(J.g),this.b=q7(J.b),this}copyLinearToSRGB(J){return this.r=P6(J.r),this.g=P6(J.g),this.b=P6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return U8.workingToColorSpace(Q9.copy(this),J),Math.round(r0(Q9.r*255,0,255))*65536+Math.round(r0(Q9.g*255,0,255))*256+Math.round(r0(Q9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=U8.workingColorSpace){U8.workingToColorSpace(Q9.copy(this),Q);let{r:$,g:Z,b:K}=Q9,W=Math.max($,Z,K),X=Math.min($,Z,K),Y,U,H=(X+W)/2;if(X===W)Y=0,U=0;else{let q=W-X;switch(U=H<=0.5?q/(W+X):q/(2-W-X),W){case $:Y=(Z-K)/q+(Z<K?6:0);break;case Z:Y=(K-$)/q+2;break;case K:Y=($-Z)/q+4;break}Y/=6}return J.h=Y,J.s=U,J.l=H,J}getRGB(J,Q=U8.workingColorSpace){return U8.workingToColorSpace(Q9.copy(this),Q),J.r=Q9.r,J.g=Q9.g,J.b=Q9.b,J}getStyle(J="srgb"){U8.workingToColorSpace(Q9.copy(this),J);let{r:Q,g:$,b:Z}=Q9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(j9),this.setHSL(j9.h+J,j9.s+Q,j9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(j9),J.getHSL(g7),j9.s===0)j9.h=g7.h;if(g7.s===0)g7.h=j9.h;let $=XJ(j9.h,g7.h,Q),Z=XJ(j9.s,g7.s,Q),K=XJ(j9.l,g7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Q9=new i0;i0.NAMES=$5;class f6 extends i8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new s8,this.environmentIntensity=1,this.environmentRotation=new s8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var v9=new w,X7=new w,v$=new w,Y7=new w,G6=new w,N6=new w,IW=new w,f$=new w,y$=new w,b$=new w,h$=new T8,x$=new T8,g$=new T8;class l9{constructor(J=new w,Q=new w,$=new w){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),v9.subVectors(J,Q),Z.cross(v9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){v9.subVectors(Z,Q),X7.subVectors($,Q),v$.subVectors(J,Q);let W=v9.dot(v9),X=v9.dot(X7),Y=v9.dot(v$),U=X7.dot(X7),H=X7.dot(v$),q=W*U-X*X;if(q===0)return K.set(0,0,0),null;let N=1/q,G=(U*Y-X*H)*N,k=(W*H-X*Y)*N;return K.set(1-G-k,k,G)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,Y7)===null)return!1;return Y7.x>=0&&Y7.y>=0&&Y7.x+Y7.y<=1}static getInterpolation(J,Q,$,Z,K,W,X,Y){if(this.getBarycoord(J,Q,$,Z,Y7)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(K,Y7.x),Y.addScaledVector(W,Y7.y),Y.addScaledVector(X,Y7.z),Y}static getInterpolatedAttribute(J,Q,$,Z,K,W){return h$.setScalar(0),x$.setScalar(0),g$.setScalar(0),h$.fromBufferAttribute(J,Q),x$.fromBufferAttribute(J,$),g$.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(h$,K.x),W.addScaledVector(x$,K.y),W.addScaledVector(g$,K.z),W}static isFrontFacing(J,Q,$,Z){return v9.subVectors($,Q),X7.subVectors(J,Q),v9.cross(X7).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return v9.subVectors(this.c,this.b),X7.subVectors(this.a,this.b),v9.cross(X7).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return l9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return l9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return l9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return l9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return l9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,X;G6.subVectors(Z,$),N6.subVectors(K,$),f$.subVectors(J,$);let Y=G6.dot(f$),U=N6.dot(f$);if(Y<=0&&U<=0)return Q.copy($);y$.subVectors(J,Z);let H=G6.dot(y$),q=N6.dot(y$);if(H>=0&&q<=H)return Q.copy(Z);let N=Y*q-H*U;if(N<=0&&Y>=0&&H<=0&&Y-H>0)return W=Y/(Y-H),Q.copy($).addScaledVector(G6,W);b$.subVectors(J,K);let G=G6.dot(b$),k=N6.dot(b$);if(k>=0&&G<=k)return Q.copy(K);let O=G*U-Y*k;if(O<=0&&U>=0&&k<=0)return X=U/(U-k),Q.copy($).addScaledVector(N6,X);let M=H*k-G*q;if(M<=0&&q-H>=0&&G-k>=0)return IW.subVectors(K,Z),X=(q-H)/(q-H+(G-k)),Q.copy(Z).addScaledVector(IW,X);let D=1/(M+O+N);return W=O*D,X=N*D,Q.copy($).addScaledVector(G6,W).addScaledVector(N6,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class E7{constructor(J=new w(1/0,1/0,1/0),Q=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(f9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(f9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=f9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,X=K.count;W<X;W++){if(J.isMesh===!0)J.getVertexPosition(W,f9);else f9.fromBufferAttribute(K,W);f9.applyMatrix4(J.matrixWorld),this.expandByPoint(f9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();nJ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();nJ.copy($.boundingBox)}nJ.applyMatrix4(J.matrixWorld),this.union(nJ)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,f9),f9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(a6),sJ.subVectors(this.max,a6),F6.subVectors(J.a,a6),E6.subVectors(J.b,a6),D6.subVectors(J.c,a6),!p$(FU,F6,E6,D6,sJ))return!1;z7.subVectors(E6,F6),M7.subVectors(D6,E6),p7.subVectors(F6,D6);let Q=[0,-z7.z,z7.y,0,-M7.z,M7.y,0,-p7.z,p7.y,z7.z,0,-z7.x,M7.z,0,-M7.x,p7.z,0,-p7.x,-z7.y,z7.x,0,-M7.y,M7.x,0,-p7.y,p7.x,0];if(!p$(Q,F6,E6,D6,sJ))return!1;return iJ.crossVectors(z7,M7),Q=[iJ.x,iJ.y,iJ.z],p$(Q,F6,E6,D6,sJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,f9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(f9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return U7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),U7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),U7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),U7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),U7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),U7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),U7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),U7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(U7),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var U7=[new w,new w,new w,new w,new w,new w,new w,new w],f9=new w,nJ=new E7,F6=new w,E6=new w,D6=new w,z7=new w,M7=new w,p7=new w,a6=new w,sJ=new w,iJ=new w,m7=new w,FU=[1,0,0,0,1,0,0,0,1];function p$(J,Q,$,Z,K){for(let W=0,X=J.length-3;W<=X;W+=3){m7.fromArray(J,W);let Y=K.x*Math.abs(m7.x)+K.y*Math.abs(m7.y)+K.z*Math.abs(m7.z),U=Q.dot(m7),H=$.dot(m7),q=Z.dot(m7);if(Math.max(-Math.max(U,H,q),Math.min(U,H,q))>Y)return!1}return!0}var b8=new w,oJ=new o,EU=0;class q9 extends o9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:EU++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?vQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)oJ.fromBufferAttribute(this,Q),oJ.applyMatrix3(J),this.setXY(Q,oJ.x,oJ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.applyMatrix3(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.applyMatrix4(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.applyNormalMatrix(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.transformDirection(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):KK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):WK(J,this.array)}}class yQ extends q9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class bQ extends q9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class F8 extends q9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var DU=new E7,r6=new w,m$=new w;class T7{constructor(J=new w,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else DU.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;r6.subVectors(J,this.center);let Q=r6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(r6,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else m$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(r6.copy(J.center).add(m$)),this.expandByPoint(r6.copy(J.center).sub(m$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var kU=0,z9=new V8,u$=new i8,k6=new w,k9=new E7,t6=new E7,u9=new w,aJ=new w,rJ=new w;class h8 extends o9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kU++}),this.uuid=F7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((gY(J))?bQ:yQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new o0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return z9.makeRotationFromQuaternion(J),this.applyMatrix4(z9),this}rotateX(J){return z9.makeRotationX(J),this.applyMatrix4(z9),this}rotateY(J){return z9.makeRotationY(J),this.applyMatrix4(z9),this}rotateZ(J){return z9.makeRotationZ(J),this.applyMatrix4(z9),this}translate(J,Q,$){return z9.makeTranslation(J,Q,$),this.applyMatrix4(z9),this}scale(J,Q,$){return z9.makeScale(J,Q,$),this.applyMatrix4(z9),this}lookAt(J){return u$.lookAt(J),u$.updateMatrix(),this.applyMatrix4(u$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(k6).negate(),this.translate(k6.x,k6.y,k6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new F8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)l0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new E7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){u0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(k9.setFromBufferAttribute(K),this.morphTargetsRelative)aJ.addVectors(this.boundingBox.min,k9.min),rJ.addVectors(this.boundingBox.max,k9.max),this.boundingBox.expandByPoint(aJ),this.boundingBox.expandByPoint(rJ);else this.boundingBox.expandByPoint(k9.min),this.boundingBox.expandByPoint(k9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))u0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new T7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){u0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let $=this.boundingSphere.center;if(k9.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K];if(t6.setFromBufferAttribute(X),this.morphTargetsRelative)aJ.addVectors(k9.min,t6.min),rJ.addVectors(k9.max,t6.max),k9.expandByPoint(aJ),k9.expandByPoint(rJ);else k9.expandByPoint(t6.min),k9.expandByPoint(t6.max)}k9.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)u9.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(u9));if(Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K],Y=this.morphTargetsRelative;for(let U=0,H=X.count;U<H;U++){if(u9.fromBufferAttribute(X,U),Y)k6.fromBufferAttribute(J,U),u9.add(k6);Z=Math.max(Z,$.distanceToSquared(u9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))u0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){u0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new q9(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let X=[],Y=[],U=new Uint8Array($.count);for(let R=0;R<$.count;R++)X[R]=new w,Y[R]=new w;let H=new w,q=new w,N=new w,G=new o,k=new o,O=new o,M=new w,D=new w;function E(R,_,j){U[R]=U[_]=U[j]=1,H.fromBufferAttribute($,R),q.fromBufferAttribute($,_),N.fromBufferAttribute($,j),G.fromBufferAttribute(K,R),k.fromBufferAttribute(K,_),O.fromBufferAttribute(K,j),q.sub(H),N.sub(H),k.sub(G),O.sub(G);let T=1/(k.x*O.y-O.x*k.y);if(!isFinite(T))return;M.copy(q).multiplyScalar(O.y).addScaledVector(N,-k.y).multiplyScalar(T),D.copy(N).multiplyScalar(k.x).addScaledVector(q,-O.x).multiplyScalar(T),X[R].add(M),X[_].add(M),X[j].add(M),Y[R].add(D),Y[_].add(D),Y[j].add(D)}let A=this.groups;if(A.length===0)A=[{start:0,count:J.count}];for(let R=0,_=A.length;R<_;++R){let j=A[R],T=j.start,f=j.count;for(let h=T,v=Math.min(J.count,T+f);h<v;h+=3)E(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let B=new w,P=new w,I=new w,V=new w;function F(R){I.fromBufferAttribute(Z,R),V.copy(I);let _=X[R];if(B.copy(_),B.sub(I.multiplyScalar(I.dot(_))).normalize(),B.lengthSq()===0){if(Math.abs(V.x)<0.9)B.set(1,0,0);else B.set(0,1,0);B.crossVectors(V,B).normalize()}P.crossVectors(V,_);let T=P.dot(Y[R])<0?-1:1;W.setXYZW(R,B.x,B.y,B.z,T)}for(let R=0,_=$.count;R<_;++R)if(U[R])F(R);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new q9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,G=$.count;N<G;N++)$.setXYZ(N,0,0,0);let Z=new w,K=new w,W=new w,X=new w,Y=new w,U=new w,H=new w,q=new w;if(J)for(let N=0,G=J.count;N<G;N+=3){let k=J.getX(N+0),O=J.getX(N+1),M=J.getX(N+2);Z.fromBufferAttribute(Q,k),K.fromBufferAttribute(Q,O),W.fromBufferAttribute(Q,M),H.subVectors(W,K),q.subVectors(Z,K),H.cross(q),X.fromBufferAttribute($,k),Y.fromBufferAttribute($,O),U.fromBufferAttribute($,M),X.add(H),Y.add(H),U.add(H),$.setXYZ(k,X.x,X.y,X.z),$.setXYZ(O,Y.x,Y.y,Y.z),$.setXYZ(M,U.x,U.y,U.z)}else for(let N=0,G=Q.count;N<G;N+=3)Z.fromBufferAttribute(Q,N+0),K.fromBufferAttribute(Q,N+1),W.fromBufferAttribute(Q,N+2),H.subVectors(W,K),q.subVectors(Z,K),H.cross(q),$.setXYZ(N+0,H.x,H.y,H.z),$.setXYZ(N+1,H.x,H.y,H.z),$.setXYZ(N+2,H.x,H.y,H.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)u9.fromBufferAttribute(J,Q),u9.normalize(),J.setXYZ(Q,u9.x,u9.y,u9.z)}toNonIndexed(){function J(X,Y){let{array:U,itemSize:H,normalized:q}=X,N=new U.constructor(Y.length*H),G=0,k=0;for(let O=0,M=Y.length;O<M;O++){if(X.isInterleavedBufferAttribute)G=Y[O]*X.data.stride+X.offset;else G=Y[O]*H;for(let D=0;D<H;D++)N[k++]=U[G++]}return new q9(N,H,q)}if(this.index===null)return l0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new h8,$=this.index.array,Z=this.attributes;for(let X in Z){let Y=Z[X],U=J(Y,$);Q.setAttribute(X,U)}let K=this.morphAttributes;for(let X in K){let Y=[],U=K[X];for(let H=0,q=U.length;H<q;H++){let N=U[H],G=J(N,$);Y.push(G)}Q.morphAttributes[X]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let X=0,Y=W.length;X<Y;X++){let U=W[X];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let U in Y)if(Y[U]!==void 0)J[U]=Y[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let U=$[Y];J.data.attributes[Y]=U.toJSON(J.data)}let Z={},K=!1;for(let Y in this.morphAttributes){let U=this.morphAttributes[Y],H=[];for(let q=0,N=U.length;q<N;q++){let G=U[q];H.push(G.toJSON(J.data))}if(H.length>0)Z[Y]=H,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let U in Z){let H=Z[U];this.setAttribute(U,H.clone(Q))}let K=J.morphAttributes;for(let U in K){let H=[],q=K[U];for(let N=0,G=q.length;N<G;N++)H.push(q[N].clone(Q));this.morphAttributes[U]=H}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let U=0,H=W.length;U<H;U++){let q=W[U];this.addGroup(q.start,q.count,q.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class HK{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=F7()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,K=this.stride;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=wW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=wW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function wW(J){if(J.buffer._uuid===void 0)J.buffer._uuid=F7();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var X9=new w;class GJ{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?vQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)X9.fromBufferAttribute(this,Q),X9.applyMatrix4(J),this.setXYZ(Q,X9.x,X9.y,X9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)X9.fromBufferAttribute(this,Q),X9.applyNormalMatrix(J),this.setXYZ(Q,X9.x,X9.y,X9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)X9.fromBufferAttribute(this,Q),X9.transformDirection(J),this.setXYZ(Q,X9.x,X9.y,X9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=K,this}clone(J){if(J===void 0){qJ("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return new q9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new GJ(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){qJ("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):KK(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):WK(J,this.data.array)}}var d$=new w,OU=new w,RU=new o0;class M9{constructor(J=new w(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=d$.subVectors($,Q).cross(OU.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(d$),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||RU.getNormalMatrix(J),Z=this.coplanarPoint(d$).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var VU=0;class a9 extends o9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:VU++}),this.uuid=F7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){l0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){l0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let X in K){let Y=K[X];delete Y.metadata,W.push(Y)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new i0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new M9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new o().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new o().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class CJ extends a9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new i0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var O6,e6=new w,R6=new w,V6=new w,L6=new o,JJ=new o,Z5=new V8,tJ=new w,QJ=new w,eJ=new w,TW=new o,l$=new o,SW=new o;class hQ extends i8{constructor(J=new CJ){super();if(this.isSprite=!0,this.type="Sprite",O6===void 0){O6=new h8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new HK(Q,5);O6.setIndex([0,1,2,0,2,3]),O6.setAttribute("position",new GJ($,3,0,!1)),O6.setAttribute("uv",new GJ($,2,3,!1))}this.geometry=O6,this.material=J,this.center=new o(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)u0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(R6.setFromMatrixScale(this.matrixWorld),Z5.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),V6.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)R6.multiplyScalar(-V6.z);let $=this.material.rotation,Z,K;if($!==0)K=Math.cos($),Z=Math.sin($);let W=this.center;JQ(tJ.set(-0.5,-0.5,0),V6,W,R6,Z,K),JQ(QJ.set(0.5,-0.5,0),V6,W,R6,Z,K),JQ(eJ.set(0.5,0.5,0),V6,W,R6,Z,K),TW.set(0,0),l$.set(1,0),SW.set(1,1);let X=J.ray.intersectTriangle(tJ,QJ,eJ,!1,e6);if(X===null){if(JQ(QJ.set(-0.5,0.5,0),V6,W,R6,Z,K),l$.set(0,1),X=J.ray.intersectTriangle(tJ,eJ,QJ,!1,e6),X===null)return}let Y=J.ray.origin.distanceTo(e6);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:e6.clone(),uv:l9.getInterpolation(e6,tJ,QJ,eJ,TW,l$,SW,new o),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function JQ(J,Q,$,Z,K,W){if(L6.subVectors(J,$).addScalar(0.5).multiply(Z),K!==void 0)JJ.x=W*L6.x-K*L6.y,JJ.y=K*L6.x+W*L6.y;else JJ.copy(L6);J.copy(Q),J.x+=JJ.x,J.y+=JJ.y,J.applyMatrix4(Z5)}var H7=new w,c$=new w,QQ=new w,$Q=new w;class e7{constructor(J=new w,Q=new w(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,H7)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=H7.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return H7.copy(this.origin).addScaledVector(this.direction,Q),H7.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){c$.copy(J).add(Q).multiplyScalar(0.5),QQ.copy(Q).sub(J).normalize(),$Q.copy(this.origin).sub(c$);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(QQ),X=$Q.dot(this.direction),Y=-$Q.dot(QQ),U=$Q.lengthSq(),H=Math.abs(1-W*W),q,N,G,k;if(H>0)if(q=W*Y-X,N=W*X-Y,k=K*H,q>=0)if(N>=-k)if(N<=k){let O=1/H;q*=O,N*=O,G=q*(q+W*N+2*X)+N*(W*q+N+2*Y)+U}else N=K,q=Math.max(0,-(W*N+X)),G=-q*q+N*(N+2*Y)+U;else N=-K,q=Math.max(0,-(W*N+X)),G=-q*q+N*(N+2*Y)+U;else if(N<=-k)q=Math.max(0,-(-W*K+X)),N=q>0?-K:Math.min(Math.max(-K,-Y),K),G=-q*q+N*(N+2*Y)+U;else if(N<=k)q=0,N=Math.min(Math.max(-K,-Y),K),G=N*(N+2*Y)+U;else q=Math.max(0,-(W*K+X)),N=q>0?K:Math.min(Math.max(-K,-Y),K),G=-q*q+N*(N+2*Y)+U;else N=W>0?-K:K,q=Math.max(0,-(W*N+X)),G=-q*q+N*(N+2*Y)+U;if($)$.copy(this.origin).addScaledVector(this.direction,q);if(Z)Z.copy(c$).addScaledVector(QQ,N);return G}intersectSphere(J,Q){if(J.radius<0)return null;H7.subVectors(J.center,this.origin);let $=H7.dot(this.direction),Z=H7.dot(H7)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),X=$-W,Y=$+W;if(Y<0)return null;if(X<0)return this.at(Y,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,X,Y,U=1/this.direction.x,H=1/this.direction.y,q=1/this.direction.z,N=this.origin;if(U>=0)$=(J.min.x-N.x)*U,Z=(J.max.x-N.x)*U;else $=(J.max.x-N.x)*U,Z=(J.min.x-N.x)*U;if(H>=0)K=(J.min.y-N.y)*H,W=(J.max.y-N.y)*H;else K=(J.max.y-N.y)*H,W=(J.min.y-N.y)*H;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(q>=0)X=(J.min.z-N.z)*q,Y=(J.max.z-N.z)*q;else X=(J.max.z-N.z)*q,Y=(J.min.z-N.z)*q;if($>Y||X>Z)return null;if(X>$||$!==$)$=X;if(Y<Z||Z!==Z)Z=Y;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,H7)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,X=this.direction,Y=X.x,U=X.y,H=X.z,q=J.x-W.x,N=J.y-W.y,G=J.z-W.z,k=Q.x-W.x,O=Q.y-W.y,M=Q.z-W.z,D=$.x-W.x,E=$.y-W.y,A=$.z-W.z,B=Math.abs(Y),P=Math.abs(U),I=Math.abs(H),V,F,R,_,j,T,f,h,v,p,n,x;if(B>=P&&B>=I)if(R=Y,T=q,v=k,x=D,Y>=0)V=U,F=H,_=N,j=G,f=O,h=M,p=E,n=A;else V=H,F=U,_=G,j=N,f=M,h=O,p=A,n=E;else if(P>=I)if(R=U,T=N,v=O,x=E,U>=0)V=H,F=Y,_=G,j=q,f=M,h=k,p=A,n=D;else V=Y,F=H,_=q,j=G,f=k,h=M,p=D,n=A;else if(R=H,T=G,v=M,x=A,H>=0)V=Y,F=U,_=q,j=N,f=k,h=O,p=D,n=E;else V=U,F=Y,_=N,j=q,f=O,h=k,p=E,n=D;if(R===0)return null;let s=V/R,l=F/R,a=1/R,I0=_-s*T,B0=j-l*T,e=f-s*v,W0=h-l*v,S0=p-s*x,x0=n-l*x,h0=S0*W0-x0*e,A0=I0*x0-B0*S0,N8=e*B0-W0*I0;if(Z){if(h0<0||A0<0||N8<0)return null}else if((h0<0||A0<0||N8<0)&&(h0>0||A0>0||N8>0))return null;let J8=h0+A0+N8;if(J8===0)return null;let d0=a*(h0*T+A0*v+N8*x);if(J8>0?d0<0:d0>0)return null;return this.at(d0/J8,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class G9 extends a9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var jW=new V8,u7=new e7,ZQ=new T7,vW=new w,KQ=new w,WQ=new w,XQ=new w,fW=new w,yW=new w,bW=new w,YQ=new o,UQ=new o,HQ=new o,n$=new T8,qQ=new T8,hW=new w,GQ=new w;class K0 extends i8{constructor(J=new h8,Q=new G9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],W=Z.morphAttributes[J],X=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let Y=this.morphTargetInfluences;if(W&&Y){qQ.setScalar(0);for(let U=0,H=W.length;U<H;U++){let q=Y[U];if(q===0)continue;if(n$.fromBufferAttribute(W[U],Q),X)qQ.addScaledVector(n$,q);else qQ.addScaledVector(n$.sub($),q)}$.add(qQ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(ZQ.copy($.boundingSphere),ZQ.applyMatrix4(K),u7.copy(J.ray).recast(J.near),ZQ.containsPoint(u7.origin)===!1){if(u7.intersectSphere(ZQ,vW)===null)return;if(u7.origin.distanceToSquared(vW)>(J.far-J.near)**2)return}if(jW.copy(K).invert(),u7.copy(J.ray).applyMatrix4(jW),$.boundingBox!==null){if(u7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,u7)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,X=K.index,Y=K.attributes.position,U=K.attributes.uv,H=K.attributes.uv1,q=K.attributes.normal,N=K.groups,G=K.drawRange;if(X!==null)if(Array.isArray(W))for(let k=0,O=N.length;k<O;k++){let M=N[k],D=W[M.materialIndex],E=Math.max(M.start,G.start),A=Math.min(X.count,Math.min(M.start+M.count,G.start+G.count));for(let B=E,P=A;B<P;B+=3){let I=X.getX(B),V=X.getX(B+1),F=X.getX(B+2);if(Z=NQ(this,D,J,$,U,H,q,I,V,F),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let k=Math.max(0,G.start),O=Math.min(X.count,G.start+G.count);for(let M=k,D=O;M<D;M+=3){let E=X.getX(M),A=X.getX(M+1),B=X.getX(M+2);if(Z=NQ(this,W,J,$,U,H,q,E,A,B),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}else if(Y!==void 0)if(Array.isArray(W))for(let k=0,O=N.length;k<O;k++){let M=N[k],D=W[M.materialIndex],E=Math.max(M.start,G.start),A=Math.min(Y.count,Math.min(M.start+M.count,G.start+G.count));for(let B=E,P=A;B<P;B+=3){let I=B,V=B+1,F=B+2;if(Z=NQ(this,D,J,$,U,H,q,I,V,F),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let k=Math.max(0,G.start),O=Math.min(Y.count,G.start+G.count);for(let M=k,D=O;M<D;M+=3){let E=M,A=M+1,B=M+2;if(Z=NQ(this,W,J,$,U,H,q,E,A,B),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}}}function LU(J,Q,$,Z,K,W,X,Y){let U;if(Q.side===1)U=Z.intersectTriangle(X,W,K,!0,Y);else U=Z.intersectTriangle(K,W,X,Q.side===0,Y);if(U===null)return null;GQ.copy(Y),GQ.applyMatrix4(J.matrixWorld);let H=$.ray.origin.distanceTo(GQ);if(H<$.near||H>$.far)return null;return{distance:H,point:GQ.clone(),object:J}}function NQ(J,Q,$,Z,K,W,X,Y,U,H){J.getVertexAttribute("position",Y,KQ),J.getVertexAttribute("position",U,WQ),J.getVertexAttribute("position",H,XQ);let q=LU(J,Q,$,Z,KQ,WQ,XQ,hW);if(q){let N=new w;if(l9.getBarycoord(hW,KQ,WQ,XQ,N),K)J.getVertexAttribute("uv",Y,YQ),J.getVertexAttribute("uv",U,UQ),J.getVertexAttribute("uv",H,HQ),q.uv=new o().addScaledVector(YQ,N.x).addScaledVector(UQ,N.y).addScaledVector(HQ,N.z);if(W)J.getVertexAttribute("uv1",Y,YQ),J.getVertexAttribute("uv1",U,UQ),J.getVertexAttribute("uv1",H,HQ),q.uv1=new o().addScaledVector(YQ,N.x).addScaledVector(UQ,N.y).addScaledVector(HQ,N.z);if(X){if(J.getVertexAttribute("normal",Y,fW),J.getVertexAttribute("normal",U,yW),J.getVertexAttribute("normal",H,bW),q.normal=new w().addScaledVector(fW,N.x).addScaledVector(yW,N.y).addScaledVector(bW,N.z),q.normal.dot(Z.direction)>0)q.normal.multiplyScalar(-1)}let G={a:Y,b:U,c:H,normal:new w,materialIndex:0};l9.getNormal(KQ,WQ,XQ,G.normal),q.face=G,q.barycoord=N}return q}class xQ extends r8{constructor(J=null,Q=1,$=1,Z,K,W,X,Y,U=1003,H=1003,q,N){super(null,W,X,Y,U,H,Z,K,q,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class BQ extends q9{constructor(J,Q,$,Z=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var z6=new V8,xW=new V8,FQ=[],gW=new E7,zU=new V8,$J=new K0,ZJ=new T7;class gQ extends K0{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new BQ(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<$;Z++)this.setMatrixAt(Z,zU)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new E7;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,z6),gW.copy(J.boundingBox).applyMatrix4(z6),this.boundingBox.union(gW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new T7;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,z6),ZJ.copy(J.boundingSphere).applyMatrix4(z6),this.boundingSphere.union(ZJ)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,K=$.length+1,W=J*K+1;for(let X=0;X<$.length;X++)$[X]=Z[W+X]}raycast(J,Q){let $=this.matrixWorld,Z=this.count;if($J.geometry=this.geometry,$J.material=this.material,$J.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ZJ.copy(this.boundingSphere),ZJ.applyMatrix4($),J.ray.intersectsSphere(ZJ)===!1)return;for(let K=0;K<Z;K++){this.getMatrixAt(K,z6),xW.multiplyMatrices($,z6),$J.matrixWorld=xW,$J.raycast(J,FQ);for(let W=0,X=FQ.length;W<X;W++){let Y=FQ[W];Y.instanceId=K,Y.object=this,Q.push(Y)}FQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new BQ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=$.length+1;if(this.morphTexture===null)this.morphTexture=new xQ(new Float32Array(Z*this.count),Z,this.count,1028,1015);let K=this.morphTexture.source.data.data,W=0;for(let U=0;U<$.length;U++)W+=$[U];let X=this.geometry.morphTargetsRelative?1:1-W,Y=Z*J;return K[Y]=X,K.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var d7=new T7,MU=new o(0.5,0.5),EQ=new w;class c7{constructor(J=new M9,Q=new M9,$=new M9,Z=new M9,K=new M9,W=new M9){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(Z),X[4].copy(K),X[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],X=K[1],Y=K[2],U=K[3],H=K[4],q=K[5],N=K[6],G=K[7],k=K[8],O=K[9],M=K[10],D=K[11],E=K[12],A=K[13],B=K[14],P=K[15];if(Z[0].setComponents(U-W,G-H,D-k,P-E).normalize(),Z[1].setComponents(U+W,G+H,D+k,P+E).normalize(),Z[2].setComponents(U+X,G+q,D+O,P+A).normalize(),Z[3].setComponents(U-X,G-q,D-O,P-A).normalize(),$)Z[4].setComponents(Y,N,M,B).normalize(),Z[5].setComponents(U-Y,G-N,D-M,P-B).normalize();else if(Z[4].setComponents(U-Y,G-N,D-M,P-B).normalize(),Q===2000)Z[5].setComponents(U+Y,G+N,D+M,P+B).normalize();else if(Q===2001)Z[5].setComponents(Y,N,M,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();d7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();d7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(d7)}intersectsSprite(J){d7.center.set(0,0,0);let Q=MU.distanceTo(J.center);return d7.radius=0.7071067811865476+Q,d7.applyMatrix4(J.matrixWorld),this.intersectsSphere(d7)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(EQ.x=Z.normal.x>0?J.max.x:J.min.x,EQ.y=Z.normal.y>0?J.max.y:J.min.y,EQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(EQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var pW=new V8;class pQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(pW.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new c7;$[Z].setFromProjectionMatrix(pW,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new c7;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new pQ().copy(this)}}class _J extends a9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new i0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var mW=new V8,r$=new e7,DQ=new T7,kQ=new w;class mQ extends i8{constructor(J=new h8,Q=new _J){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,K=J.params.Points.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(DQ.copy($.boundingSphere),DQ.applyMatrix4(Z),DQ.radius+=K,J.ray.intersectsSphere(DQ)===!1)return;mW.copy(Z).invert(),r$.copy(J.ray).applyMatrix4(mW);let X=K/Z.getMaxScaleOnAxis(),Y=X*X,U=$.index,q=$.attributes.position;if(U!==null){let N=Math.max(0,W.start),G=Math.min(U.count,W.start+W.count);for(let k=N,O=G;k<O;k++){let M=U.getX(k);kQ.fromBufferAttribute(q,M),uW(kQ,M,Y,Z,J,Q,this)}}else{let N=Math.max(0,W.start),G=Math.min(q.count,W.start+W.count);for(let k=N,O=G;k<O;k++)kQ.fromBufferAttribute(q,k),uW(kQ,k,Y,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}}function uW(J,Q,$,Z,K,W,X){let Y=r$.distanceSqToPoint(J);if(Y<$){let U=new w;r$.closestPointToPoint(J,U),U.applyMatrix4(Z);let H=K.ray.origin.distanceTo(U);if(H<K.near||H>K.far)return;W.push({distance:H,distanceToRay:Math.sqrt(Y),point:U,index:Q,face:null,faceIndex:null,barycoord:null,object:X})}}class uQ extends r8{constructor(J=[],Q=301,$,Z,K,W,X,Y,U,H){super(J,Q,$,Z,K,W,X,Y,U,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class S7 extends r8{constructor(J,Q,$,Z,K,W,X,Y,U){super(J,Q,$,Z,K,W,X,Y,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class j7 extends r8{constructor(J,Q,$=1014,Z,K,W,X=1003,Y=1003,U,H=1026,q=1){if(H!==1026&&H!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:q};super(N,Z,K,W,X,Y,H,$,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new BJ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class dQ extends j7{constructor(J,Q=1014,$=301,Z,K,W=1003,X=1003,Y,U=1026){let H={width:J,height:J,depth:1},q=[H,H,H,H,H,H];super(J,J,Q,$,Z,K,W,X,Y,U);this.image=q,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class lQ extends r8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class S8 extends h8{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let X=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let Y=[],U=[],H=[],q=[],N=0,G=0;k("z","y","x",-1,-1,$,Q,J,W,K,0),k("z","y","x",1,-1,$,Q,-J,W,K,1),k("x","z","y",1,1,J,$,Q,Z,W,2),k("x","z","y",1,-1,J,$,-Q,Z,W,3),k("x","y","z",1,-1,J,Q,$,Z,K,4),k("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(Y),this.setAttribute("position",new F8(U,3)),this.setAttribute("normal",new F8(H,3)),this.setAttribute("uv",new F8(q,2));function k(O,M,D,E,A,B,P,I,V,F,R){let _=B/V,j=P/F,T=B/2,f=P/2,h=I/2,v=V+1,p=F+1,n=0,x=0,s=new w;for(let l=0;l<p;l++){let a=l*j-f;for(let I0=0;I0<v;I0++){let B0=I0*_-T;s[O]=B0*E,s[M]=a*A,s[D]=h,U.push(s.x,s.y,s.z),s[O]=0,s[M]=0,s[D]=I>0?1:-1,H.push(s.x,s.y,s.z),q.push(I0/V),q.push(1-l/F),n+=1}}for(let l=0;l<F;l++)for(let a=0;a<V;a++){let I0=N+a+v*l,B0=N+a+v*(l+1),e=N+(a+1)+v*(l+1),W0=N+(a+1)+v*l;Y.push(I0,B0,W0),Y.push(B0,e,W0),x+=6}X.addGroup(G,x,R),G+=x,N+=n}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class IJ extends h8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],W=[],X=[],Y=[],U=new w,H=new o;W.push(0,0,0),X.push(0,0,1),Y.push(0.5,0.5);for(let q=0,N=3;q<=Q;q++,N+=3){let G=$+q/Q*Z;U.x=J*Math.cos(G),U.y=J*Math.sin(G),W.push(U.x,U.y,U.z),X.push(0,0,1),H.x=(W[N]/J+1)/2,H.y=(W[N+1]/J+1)/2,Y.push(H.x,H.y)}for(let q=1;q<=Q;q++)K.push(q,q+1,0);this.setIndex(K),this.setAttribute("position",new F8(W,3)),this.setAttribute("normal",new F8(X,3)),this.setAttribute("uv",new F8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new IJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class o8 extends h8{constructor(J=1,Q=1,$=1,Z=32,K=1,W=!1,X=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:W,thetaStart:X,thetaLength:Y};let U=this;Z=Math.floor(Z),K=Math.floor(K);let H=[],q=[],N=[],G=[],k=0,O=[],M=$/2,D=0;if(E(),W===!1){if(J>0)A(!0);if(Q>0)A(!1)}this.setIndex(H),this.setAttribute("position",new F8(q,3)),this.setAttribute("normal",new F8(N,3)),this.setAttribute("uv",new F8(G,2));function E(){let B=new w,P=new w,I=0,V=(Q-J)/$;for(let F=0;F<=K;F++){let R=[],_=F/K,j=_*(Q-J)+J;for(let T=0;T<=Z;T++){let f=T/Z,h=f*Y+X,v=Math.sin(h),p=Math.cos(h);P.x=j*v,P.y=-_*$+M,P.z=j*p,q.push(P.x,P.y,P.z),B.set(v,V,p).normalize(),N.push(B.x,B.y,B.z),G.push(f,1-_),R.push(k++)}O.push(R)}for(let F=0;F<Z;F++)for(let R=0;R<K;R++){let _=O[R][F],j=O[R+1][F],T=O[R+1][F+1],f=O[R][F+1];if(J>0||R!==0)H.push(_,j,f),I+=3;if(Q>0||R!==K-1)H.push(j,T,f),I+=3}U.addGroup(D,I,0),D+=I}function A(B){let P=k,I=new o,V=new w,F=0,R=B===!0?J:Q,_=B===!0?1:-1;for(let T=1;T<=Z;T++)q.push(0,M*_,0),N.push(0,_,0),G.push(0.5,0.5),k++;let j=k;for(let T=0;T<=Z;T++){let h=T/Z*Y+X,v=Math.cos(h),p=Math.sin(h);V.x=R*p,V.y=M*_,V.z=R*v,q.push(V.x,V.y,V.z),N.push(0,_,0),I.x=v*0.5+0.5,I.y=p*0.5*_+0.5,G.push(I.x,I.y),k++}for(let T=0;T<Z;T++){let f=P+T,h=j+T;if(B===!0)H.push(h,h+1,f);else H.push(h+1,h,f);F+=3}U.addGroup(D,F,B===!0?1:2),D+=F}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class N9 extends o8{constructor(J=1,Q=1,$=32,Z=1,K=!1,W=0,X=Math.PI*2){super(0,J,Q,$,Z,K,W,X);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:W,thetaLength:X}}static fromJSON(J){return new N9(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class wJ extends h8{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],W=[];if(X(Z),U($),H(),this.setAttribute("position",new F8(K,3)),this.setAttribute("normal",new F8(K.slice(),3)),this.setAttribute("uv",new F8(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function X(E){let A=new w,B=new w,P=new w;for(let I=0;I<Q.length;I+=3)G(Q[I+0],A),G(Q[I+1],B),G(Q[I+2],P),Y(A,B,P,E)}function Y(E,A,B,P){let I=P+1,V=[];for(let F=0;F<=I;F++){V[F]=[];let R=E.clone().lerp(B,F/I),_=A.clone().lerp(B,F/I),j=I-F;for(let T=0;T<=j;T++)if(T===0&&F===I)V[F][T]=R;else V[F][T]=R.clone().lerp(_,T/j)}for(let F=0;F<I;F++)for(let R=0;R<2*(I-F)-1;R++){let _=Math.floor(R/2);if(R%2===0)N(V[F][_+1]),N(V[F+1][_]),N(V[F][_]);else N(V[F][_+1]),N(V[F+1][_+1]),N(V[F+1][_])}}function U(E){let A=new w;for(let B=0;B<K.length;B+=3)A.x=K[B+0],A.y=K[B+1],A.z=K[B+2],A.normalize().multiplyScalar(E),K[B+0]=A.x,K[B+1]=A.y,K[B+2]=A.z}function H(){let E=new w;for(let A=0;A<K.length;A+=3){E.x=K[A+0],E.y=K[A+1],E.z=K[A+2];let B=M(E)/2/Math.PI+0.5,P=D(E)/Math.PI+0.5;W.push(B,1-P)}k(),q()}function q(){for(let E=0;E<W.length;E+=6){let A=W[E+0],B=W[E+2],P=W[E+4],I=Math.max(A,B,P),V=Math.min(A,B,P);if(I>0.9&&V<0.1){if(A<0.2)W[E+0]+=1;if(B<0.2)W[E+2]+=1;if(P<0.2)W[E+4]+=1}}}function N(E){K.push(E.x,E.y,E.z)}function G(E,A){let B=E*3;A.x=J[B+0],A.y=J[B+1],A.z=J[B+2]}function k(){let E=new w,A=new w,B=new w,P=new w,I=new o,V=new o,F=new o;for(let R=0,_=0;R<K.length;R+=9,_+=6){E.set(K[R+0],K[R+1],K[R+2]),A.set(K[R+3],K[R+4],K[R+5]),B.set(K[R+6],K[R+7],K[R+8]),I.set(W[_+0],W[_+1]),V.set(W[_+2],W[_+3]),F.set(W[_+4],W[_+5]),P.copy(E).add(A).add(B).divideScalar(3);let j=M(P);O(I,_+0,E,j),O(V,_+2,A,j),O(F,_+4,B,j)}}function O(E,A,B,P){if(P<0&&E.x===1)W[A]=E.x-1;if(B.x===0&&B.z===0)W[A]=P/2/Math.PI+0.5}function M(E){return Math.atan2(E.z,-E.x)}function D(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new wJ(J.vertices,J.indices,J.radius,J.detail)}}class C9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){l0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let W=1;W<=J;W++)$=this.getPoint(W/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,K=$.length,W;if(Q)W=Q;else W=J*$[K-1];let X=0,Y=K-1,U;while(X<=Y)if(Z=Math.floor(X+(Y-X)/2),U=$[Z]-W,U<0)X=Z+1;else if(U>0)Y=Z-1;else{Y=Z;break}if(Z=Y,$[Z]===W)return Z/(K-1);let H=$[Z],N=$[Z+1]-H,G=(W-H)/N;return(Z+G)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let W=this.getPoint(Z),X=this.getPoint(K),Y=Q||(W.isVector2?new o:new w);return Y.copy(X).sub(W).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new w,Z=[],K=[],W=[],X=new w,Y=new V8;for(let G=0;G<=J;G++){let k=G/J;Z[G]=this.getTangentAt(k,new w)}K[0]=new w,W[0]=new w;let U=Number.MAX_VALUE,H=Math.abs(Z[0].x),q=Math.abs(Z[0].y),N=Math.abs(Z[0].z);if(H<=U)U=H,$.set(1,0,0);if(q<=U)U=q,$.set(0,1,0);if(N<=U)$.set(0,0,1);X.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],X),W[0].crossVectors(Z[0],K[0]);for(let G=1;G<=J;G++){if(K[G]=K[G-1].clone(),W[G]=W[G-1].clone(),X.crossVectors(Z[G-1],Z[G]),X.length()>Number.EPSILON){X.normalize();let k=Math.acos(r0(Z[G-1].dot(Z[G]),-1,1));K[G].applyMatrix4(Y.makeRotationAxis(X,k))}W[G].crossVectors(Z[G],K[G])}if(Q===!0){let G=Math.acos(r0(K[0].dot(K[J]),-1,1));if(G/=J,Z[0].dot(X.crossVectors(K[0],K[J]))>0)G=-G;for(let k=1;k<=J;k++)K[k].applyMatrix4(Y.makeRotationAxis(Z[k],G*k)),W[k].crossVectors(Z[k],K[k])}return{tangents:Z,normals:K,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class TJ extends C9{constructor(J=0,Q=0,$=1,Z=1,K=0,W=Math.PI*2,X=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=W,this.aClockwise=X,this.aRotation=Y}getPoint(J,Q=new o){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,W=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(W)K=0;else K=Z;if(this.aClockwise===!0&&!W)if(K===Z)K=-Z;else K=K-Z;let X=this.aStartAngle+J*K,Y=this.aX+this.xRadius*Math.cos(X),U=this.aY+this.yRadius*Math.sin(X);if(this.aRotation!==0){let H=Math.cos(this.aRotation),q=Math.sin(this.aRotation),N=Y-this.aX,G=U-this.aY;Y=N*H-G*q+this.aX,U=N*q+G*H+this.aY}return $.set(Y,U)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class qK extends TJ{constructor(J,Q,$,Z,K,W){super(J,Q,$,$,Z,K,W);this.isArcCurve=!0,this.type="ArcCurve"}}function GK(){let J=0,Q=0,$=0,Z=0;function K(W,X,Y,U){J=W,Q=Y,$=-3*W+3*X-2*Y-U,Z=2*W-2*X+Y+U}return{initCatmullRom:function(W,X,Y,U,H){K(X,Y,H*(Y-W),H*(U-X))},initNonuniformCatmullRom:function(W,X,Y,U,H,q,N){let G=(X-W)/H-(Y-W)/(H+q)+(Y-X)/q,k=(Y-X)/q-(U-X)/(q+N)+(U-Y)/N;G*=q,k*=q,K(X,Y,G,k)},calc:function(W){let X=W*W,Y=X*W;return J+Q*W+$*X+Z*Y}}}var dW=new w,lW=new w,s$=new GK,i$=new GK,o$=new GK;class NK extends C9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new w){let $=Q,Z=this.points,K=Z.length,W=(K-(this.closed?0:1))*J,X=Math.floor(W),Y=W-X;if(this.closed)X+=X>0?0:(Math.floor(Math.abs(X)/K)+1)*K;else if(Y===0&&X===K-1)X=K-2,Y=1;let U,H;if(this.closed||X>0)U=Z[(X-1)%K];else lW.subVectors(Z[0],Z[1]).add(Z[0]),U=lW;let q=Z[X%K],N=Z[(X+1)%K];if(this.closed||X+2<K)H=Z[(X+2)%K];else dW.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),H=dW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,k=Math.pow(U.distanceToSquared(q),G),O=Math.pow(q.distanceToSquared(N),G),M=Math.pow(N.distanceToSquared(H),G);if(O<0.0001)O=1;if(k<0.0001)k=O;if(M<0.0001)M=O;s$.initNonuniformCatmullRom(U.x,q.x,N.x,H.x,k,O,M),i$.initNonuniformCatmullRom(U.y,q.y,N.y,H.y,k,O,M),o$.initNonuniformCatmullRom(U.z,q.z,N.z,H.z,k,O,M)}else if(this.curveType==="catmullrom")s$.initCatmullRom(U.x,q.x,N.x,H.x,this.tension),i$.initCatmullRom(U.y,q.y,N.y,H.y,this.tension),o$.initCatmullRom(U.z,q.z,N.z,H.z,this.tension);return $.set(s$.calc(Y),i$.calc(Y),o$.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new w().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function cW(J,Q,$,Z,K){let W=(Z-Q)*0.5,X=(K-$)*0.5,Y=J*J,U=J*Y;return(2*$-2*Z+W+X)*U+(-3*$+3*Z-2*W-X)*Y+W*J+$}function BU(J,Q){let $=1-J;return $*$*Q}function AU(J,Q){return 2*(1-J)*J*Q}function PU(J,Q){return J*J*Q}function YJ(J,Q,$,Z){return BU(J,Q)+AU(J,$)+PU(J,Z)}function CU(J,Q){let $=1-J;return $*$*$*Q}function _U(J,Q){let $=1-J;return 3*$*$*J*Q}function IU(J,Q){return 3*(1-J)*J*J*Q}function wU(J,Q){return J*J*J*Q}function UJ(J,Q,$,Z,K){return CU(J,Q)+_U(J,$)+IU(J,Z)+wU(J,K)}class cQ extends C9{constructor(J=new o,Q=new o,$=new o,Z=new o){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new o){let $=Q,Z=this.v0,K=this.v1,W=this.v2,X=this.v3;return $.set(UJ(J,Z.x,K.x,W.x,X.x),UJ(J,Z.y,K.y,W.y,X.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class FK extends C9{constructor(J=new w,Q=new w,$=new w,Z=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,W=this.v2,X=this.v3;return $.set(UJ(J,Z.x,K.x,W.x,X.x),UJ(J,Z.y,K.y,W.y,X.y),UJ(J,Z.z,K.z,W.z,X.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class nQ extends C9{constructor(J=new o,Q=new o){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new o){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new o){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class EK extends C9{constructor(J=new w,Q=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new w){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new w){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class sQ extends C9{constructor(J=new o,Q=new o,$=new o){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new o){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(YJ(J,Z.x,K.x,W.x),YJ(J,Z.y,K.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class DK extends C9{constructor(J=new w,Q=new w,$=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(YJ(J,Z.x,K.x,W.x),YJ(J,Z.y,K.y,W.y),YJ(J,Z.z,K.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class iQ extends C9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new o){let $=Q,Z=this.points,K=(Z.length-1)*J,W=Math.floor(K),X=K-W,Y=Z[W===0?W:W-1],U=Z[W],H=Z[W>Z.length-2?Z.length-1:W+1],q=Z[W>Z.length-3?Z.length-1:W+2];return $.set(cW(X,Y.x,U.x,H.x,q.x),cW(X,Y.y,U.y,H.y,q.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new o().fromArray(Z))}return this}}var t$=Object.freeze({__proto__:null,ArcCurve:qK,CatmullRomCurve3:NK,CubicBezierCurve:cQ,CubicBezierCurve3:FK,EllipseCurve:TJ,LineCurve:nQ,LineCurve3:EK,QuadraticBezierCurve:sQ,QuadraticBezierCurve3:DK,SplineCurve:iQ});class kK extends C9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new t$[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let W=Z[K]-$,X=this.curves[K],Y=X.getLength(),U=Y===0?0:1-W/Y;return X.getPointAt(U,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let W=K[Z],X=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,Y=W.getPoints(X);for(let U=0;U<Y.length;U++){let H=Y[U];if($&&$.equals(H))continue;Q.push(H),$=H}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new t$[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class I6 extends kK{constructor(J){super();if(this.type="Path",this.currentPoint=new o,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new nQ(this.currentPoint.clone(),new o(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new sQ(this.currentPoint.clone(),new o(J,Q),new o($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,W){let X=new cQ(this.currentPoint.clone(),new o(J,Q),new o($,Z),new o(K,W));return this.curves.push(X),this.currentPoint.set(K,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new iQ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,W){let X=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+X,Q+Y,$,Z,K,W),this}absarc(J,Q,$,Z,K,W){return this.absellipse(J,Q,$,$,Z,K,W),this}ellipse(J,Q,$,Z,K,W,X,Y){let U=this.currentPoint.x,H=this.currentPoint.y;return this.absellipse(J+U,Q+H,$,Z,K,W,X,Y),this}absellipse(J,Q,$,Z,K,W,X,Y){let U=new TJ(J,Q,$,Z,K,W,X,Y);if(this.curves.length>0){let q=U.getPoint(0);if(!q.equals(this.currentPoint))this.lineTo(q.x,q.y)}this.curves.push(U);let H=U.getPoint(1);return this.currentPoint.copy(H),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class y6 extends I6{constructor(J){super(J);this.uuid=F7(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new I6().fromJSON(Z))}return this}}function TU(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,W=K5(J,0,K,$,!0),X=[];if(!W||W.next===W.prev)return X;let Y,U,H;if(Z)W=yU(J,Q,W,$);if(J.length>80*$){Y=J[0],U=J[1];let q=Y,N=U;for(let G=$;G<K;G+=$){let k=J[G],O=J[G+1];if(k<Y)Y=k;if(O<U)U=O;if(k>q)q=k;if(O>N)N=O}H=Math.max(q-Y,N-U),H=H!==0?32767/H:0}return NJ(W,X,$,Y,U,H,0),X}function K5(J,Q,$,Z,K){let W;if(K===nU(J,Q,$,Z)>0)for(let X=Q;X<$;X+=Z)W=nW(X/Z|0,J[X],J[X+1],W);else for(let X=$-Z;X>=Q;X-=Z)W=nW(X/Z|0,J[X],J[X+1],W);if(W&&w6(W,W.next))EJ(W),W=W.next;return W}function n7(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(w6($,$.next)||j8($.prev,$,$.next)===0)){if(EJ($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function NJ(J,Q,$,Z,K,W,X){if(!J)return;if(!X&&W)pU(J,Z,K,W);let Y=J;while(J.prev!==J.next){let{prev:U,next:H}=J;if(W?jU(J,Z,K,W):SU(J)){Q.push(U.i,J.i,H.i),EJ(J),J=H.next,Y=H.next;continue}if(J=H,J===Y){if(!X)NJ(n7(J),Q,$,Z,K,W,1);else if(X===1)J=vU(n7(J),Q),NJ(J,Q,$,Z,K,W,2);else if(X===2)fU(J,Q,$,Z,K,W);break}}}function SU(J){let Q=J.prev,$=J,Z=J.next;if(j8(Q,$,Z)>=0)return!1;let K=Q.x,W=$.x,X=Z.x,Y=Q.y,U=$.y,H=Z.y,q=Math.min(K,W,X),N=Math.min(Y,U,H),G=Math.max(K,W,X),k=Math.max(Y,U,H),O=Z.next;while(O!==Q){if(O.x>=q&&O.x<=G&&O.y>=N&&O.y<=k&&KJ(K,Y,W,U,X,H,O.x,O.y)&&j8(O.prev,O,O.next)>=0)return!1;O=O.next}return!0}function jU(J,Q,$,Z){let K=J.prev,W=J,X=J.next;if(j8(K,W,X)>=0)return!1;let Y=K.x,U=W.x,H=X.x,q=K.y,N=W.y,G=X.y,k=Math.min(Y,U,H),O=Math.min(q,N,G),M=Math.max(Y,U,H),D=Math.max(q,N,G),E=e$(k,O,Q,$,Z),A=e$(M,D,Q,$,Z),B=J.prevZ,P=J.nextZ;while(B&&B.z>=E&&P&&P.z<=A){if(B.x>=k&&B.x<=M&&B.y>=O&&B.y<=D&&B!==K&&B!==X&&KJ(Y,q,U,N,H,G,B.x,B.y)&&j8(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,P.x>=k&&P.x<=M&&P.y>=O&&P.y<=D&&P!==K&&P!==X&&KJ(Y,q,U,N,H,G,P.x,P.y)&&j8(P.prev,P,P.next)>=0)return!1;P=P.nextZ}while(B&&B.z>=E){if(B.x>=k&&B.x<=M&&B.y>=O&&B.y<=D&&B!==K&&B!==X&&KJ(Y,q,U,N,H,G,B.x,B.y)&&j8(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(P&&P.z<=A){if(P.x>=k&&P.x<=M&&P.y>=O&&P.y<=D&&P!==K&&P!==X&&KJ(Y,q,U,N,H,G,P.x,P.y)&&j8(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function vU(J,Q){let $=J;do{let Z=$.prev,K=$.next.next;if(!w6(Z,K)&&X5(Z,$,$.next,K)&&FJ(Z,K)&&FJ(K,Z))Q.push(Z.i,$.i,K.i),EJ($),EJ($.next),$=J=K;$=$.next}while($!==J);return n7($)}function fU(J,Q,$,Z,K,W){let X=J;do{let Y=X.next.next;while(Y!==X.prev){if(X.i!==Y.i&&dU(X,Y)){let U=Y5(X,Y);X=n7(X,X.next),U=n7(U,U.next),NJ(X,Q,$,Z,K,W,0),NJ(U,Q,$,Z,K,W,0);return}Y=Y.next}X=X.next}while(X!==J)}function yU(J,Q,$,Z){let K=[];for(let W=0,X=Q.length;W<X;W++){let Y=Q[W]*Z,U=W<X-1?Q[W+1]*Z:J.length,H=K5(J,Y,U,Z,!1);if(H===H.next)H.steiner=!0;K.push(uU(H))}K.sort(bU);for(let W=0;W<K.length;W++)$=hU(K[W],$);return $}function bU(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-K}}return $}function hU(J,Q){let $=xU(J,Q);if(!$)return Q;let Z=Y5($,J);return n7(Z,Z.next),n7($,$.next)}function xU(J,Q){let $=Q,Z=J.x,K=J.y,W=-1/0,X;if(w6(J,$))return $;do{if(w6(J,$.next))return $.next;else if(K<=$.y&&K>=$.next.y&&$.next.y!==$.y){let N=$.x+(K-$.y)*($.next.x-$.x)/($.next.y-$.y);if(N<=Z&&N>W){if(W=N,X=$.x<$.next.x?$:$.next,N===Z)return X}}$=$.next}while($!==Q);if(!X)return null;let Y=X,U=X.x,H=X.y,q=1/0;$=X;do{if(Z>=$.x&&$.x>=U&&Z!==$.x&&W5(K<H?Z:W,K,U,H,K<H?W:Z,K,$.x,$.y)){let N=Math.abs(K-$.y)/(Z-$.x);if(FJ($,J)&&(N<q||N===q&&($.x>X.x||$.x===X.x&&gU(X,$))))X=$,q=N}$=$.next}while($!==Y);return X}function gU(J,Q){return j8(J.prev,J,Q.prev)<0&&j8(Q.next,J,J.next)<0}function pU(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=e$(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,mU(K)}function mU(J){let Q,$=1;do{let Z=J,K;J=null;let W=null;Q=0;while(Z){Q++;let X=Z,Y=0;for(let H=0;H<$;H++)if(Y++,X=X.nextZ,!X)break;let U=$;while(Y>0||U>0&&X){if(Y!==0&&(U===0||!X||Z.z<=X.z))K=Z,Z=Z.nextZ,Y--;else K=X,X=X.nextZ,U--;if(W)W.nextZ=K;else J=K;K.prevZ=W,W=K}Z=X}W.nextZ=null,$*=2}while(Q>1);return J}function e$(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function uU(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function W5(J,Q,$,Z,K,W,X,Y){return(K-X)*(Q-Y)>=(J-X)*(W-Y)&&(J-X)*(Z-Y)>=($-X)*(Q-Y)&&($-X)*(W-Y)>=(K-X)*(Z-Y)}function KJ(J,Q,$,Z,K,W,X,Y){return!(J===X&&Q===Y)&&W5(J,Q,$,Z,K,W,X,Y)}function dU(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!lU(J,Q)&&(FJ(J,Q)&&FJ(Q,J)&&cU(J,Q)&&(j8(J.prev,J,Q.prev)||j8(J,Q.prev,Q))||w6(J,Q)&&j8(J.prev,J,J.next)>0&&j8(Q.prev,Q,Q.next)>0)}function j8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function w6(J,Q){return J.x===Q.x&&J.y===Q.y}function X5(J,Q,$,Z){let K=RQ(j8(J,Q,$)),W=RQ(j8(J,Q,Z)),X=RQ(j8($,Z,J)),Y=RQ(j8($,Z,Q));if(K!==W&&X!==Y)return!0;if(K===0&&OQ(J,$,Q))return!0;if(W===0&&OQ(J,Z,Q))return!0;if(X===0&&OQ($,J,Z))return!0;if(Y===0&&OQ($,Q,Z))return!0;return!1}function OQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function RQ(J){return J>0?1:J<0?-1:0}function lU(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&X5($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function FJ(J,Q){return j8(J.prev,J,J.next)<0?j8(J,Q,J.next)>=0&&j8(J,J.prev,Q)>=0:j8(J,Q,J.prev)<0||j8(J,J.next,Q)<0}function cU(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,W=(J.y+Q.y)/2;do{if($.y>W!==$.next.y>W&&$.next.y!==$.y&&K<($.next.x-$.x)*(W-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function Y5(J,Q){let $=JZ(J.i,J.x,J.y),Z=JZ(Q.i,Q.x,Q.y),K=J.next,W=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,W.next=Z,Z.prev=W,Z}function nW(J,Q,$,Z){let K=JZ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function EJ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function JZ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nU(J,Q,$,Z){let K=0;for(let W=Q,X=$-Z;W<$;W+=Z)K+=(J[X]-J[W])*(J[W+1]+J[X+1]),X=W;return K}class U5{static triangulate(J,Q,$=2){return TU(J,Q,$)}}class l7{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return l7.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];sW(J),iW($,J);let W=J.length;Q.forEach(sW);for(let Y=0;Y<Q.length;Y++)Z.push(W),W+=Q[Y].length,iW($,Q[Y]);let X=U5.triangulate($,Z);for(let Y=0;Y<X.length;Y+=3)K.push(X.slice(Y,Y+3));return K}}function sW(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function iW(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class b6 extends h8{constructor(J=new y6([new o(0.5,0.5),new o(-0.5,0.5),new o(-0.5,-0.5),new o(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let X=0,Y=J.length;X<Y;X++){let U=J[X];W(U)}this.setAttribute("position",new F8(Z,3)),this.setAttribute("uv",new F8(K,2)),this.computeVertexNormals();function W(X){let Y=[],U=Q.curveSegments!==void 0?Q.curveSegments:12,H=Q.steps!==void 0?Q.steps:1,q=Q.depth!==void 0?Q.depth:1,N=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,G=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,k=Q.bevelSize!==void 0?Q.bevelSize:G-0.1,O=Q.bevelOffset!==void 0?Q.bevelOffset:0,M=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,E=Q.UVGenerator!==void 0?Q.UVGenerator:sU,A,B=!1,P,I,V,F;if(D){A=D.getSpacedPoints(H),B=!0,N=!1;let Q0=D.isCatmullRomCurve3?D.closed:!1;P=D.computeFrenetFrames(H,Q0),I=new w,V=new w,F=new w}if(!N)M=0,G=0,k=0,O=0;let R=X.extractPoints(U),_=R.shape,j=R.holes;if(!l7.isClockWise(_))_=_.reverse();for(let Q0=0,H0=j.length;Q0<H0;Q0++){let G0=j[Q0];if(l7.isClockWise(G0))j[Q0]=G0.reverse()}function f(Q0){let P0=Q0[0];for(let C0=1;C0<=Q0.length;C0++){let g0=C0%Q0.length,b0=Q0[g0],W8=b0.x-P0.x,Z8=b0.y-P0.y,O8=W8*W8+Z8*Z8,b=Math.max(Math.abs(b0.x),Math.abs(b0.y),Math.abs(P0.x),Math.abs(P0.y)),p8=0.000000000000000000010000000000000001*b*b;if(O8<=p8){Q0.splice(g0,1),C0--;continue}P0=b0}}f(_),j.forEach(f);let h=j.length,v=_;for(let Q0=0;Q0<h;Q0++){let H0=j[Q0];_=_.concat(H0)}function p(Q0,H0,G0){if(!H0)u0("ExtrudeGeometry: vec does not exist");return Q0.clone().addScaledVector(H0,G0)}let n=_.length;function x(Q0,H0,G0){let P0,C0,g0,b0=Q0.x-H0.x,W8=Q0.y-H0.y,Z8=G0.x-Q0.x,O8=G0.y-Q0.y,b=b0*b0+W8*W8,p8=b0*O8-W8*Z8;if(Math.abs(p8)>Number.EPSILON){let a0=Math.sqrt(b),f8=Math.sqrt(Z8*Z8+O8*O8),E0=H0.x-W8/a0,z8=H0.y+b0/a0,c0=G0.x-O8/f8,s0=G0.y+Z8/f8,m8=((c0-E0)*O8-(s0-z8)*Z8)/(b0*O8-W8*Z8);P0=E0+b0*m8-Q0.x,C0=z8+W8*m8-Q0.y;let C=P0*P0+C0*C0;if(C<=2)return new o(P0,C0);else g0=Math.sqrt(C/2)}else{let a0=!1;if(b0>Number.EPSILON){if(Z8>Number.EPSILON)a0=!0}else if(b0<-Number.EPSILON){if(Z8<-Number.EPSILON)a0=!0}else if(Math.sign(W8)===Math.sign(O8))a0=!0;if(a0)P0=-W8,C0=b0,g0=Math.sqrt(b);else P0=b0,C0=W8,g0=Math.sqrt(b/2)}return new o(P0/g0,C0/g0)}let s=[];for(let Q0=0,H0=v.length,G0=H0-1,P0=Q0+1;Q0<H0;Q0++,G0++,P0++){if(G0===H0)G0=0;if(P0===H0)P0=0;s[Q0]=x(v[Q0],v[G0],v[P0])}let l=[],a,I0=s.concat();for(let Q0=0,H0=h;Q0<H0;Q0++){let G0=j[Q0];a=[];for(let P0=0,C0=G0.length,g0=C0-1,b0=P0+1;P0<C0;P0++,g0++,b0++){if(g0===C0)g0=0;if(b0===C0)b0=0;a[P0]=x(G0[P0],G0[g0],G0[b0])}l.push(a),I0=I0.concat(a)}let B0;if(M===0)B0=l7.triangulateShape(v,j);else{let Q0=[],H0=[];for(let G0=0;G0<M;G0++){let P0=G0/M,C0=G*Math.cos(P0*Math.PI/2),g0=k*Math.sin(P0*Math.PI/2)+O;for(let b0=0,W8=v.length;b0<W8;b0++){let Z8=p(v[b0],s[b0],g0);if(A0(Z8.x,Z8.y,-C0),P0===0)Q0.push(Z8)}for(let b0=0,W8=h;b0<W8;b0++){let Z8=j[b0];a=l[b0];let O8=[];for(let b=0,p8=Z8.length;b<p8;b++){let a0=p(Z8[b],a[b],g0);if(A0(a0.x,a0.y,-C0),P0===0)O8.push(a0)}if(P0===0)H0.push(O8)}}B0=l7.triangulateShape(Q0,H0)}let e=B0.length,W0=k+O;for(let Q0=0;Q0<n;Q0++){let H0=N?p(_[Q0],I0[Q0],W0):_[Q0];if(!B)A0(H0.x,H0.y,0);else V.copy(P.normals[0]).multiplyScalar(H0.x),I.copy(P.binormals[0]).multiplyScalar(H0.y),F.copy(A[0]).add(V).add(I),A0(F.x,F.y,F.z)}for(let Q0=1;Q0<=H;Q0++)for(let H0=0;H0<n;H0++){let G0=N?p(_[H0],I0[H0],W0):_[H0];if(!B)A0(G0.x,G0.y,q/H*Q0);else V.copy(P.normals[Q0]).multiplyScalar(G0.x),I.copy(P.binormals[Q0]).multiplyScalar(G0.y),F.copy(A[Q0]).add(V).add(I),A0(F.x,F.y,F.z)}for(let Q0=M-1;Q0>=0;Q0--){let H0=Q0/M,G0=G*Math.cos(H0*Math.PI/2),P0=k*Math.sin(H0*Math.PI/2)+O;for(let C0=0,g0=v.length;C0<g0;C0++){let b0=p(v[C0],s[C0],P0);A0(b0.x,b0.y,q+G0)}for(let C0=0,g0=j.length;C0<g0;C0++){let b0=j[C0];a=l[C0];for(let W8=0,Z8=b0.length;W8<Z8;W8++){let O8=p(b0[W8],a[W8],P0);if(!B)A0(O8.x,O8.y,q+G0);else A0(O8.x,O8.y+A[H-1].y,A[H-1].x+G0)}}}S0(),x0();function S0(){let Q0=Z.length/3;if(N){let H0=0,G0=n*H0;for(let P0=0;P0<e;P0++){let C0=B0[P0];N8(C0[2]+G0,C0[1]+G0,C0[0]+G0)}H0=H+M*2,G0=n*H0;for(let P0=0;P0<e;P0++){let C0=B0[P0];N8(C0[0]+G0,C0[1]+G0,C0[2]+G0)}}else{for(let H0=0;H0<e;H0++){let G0=B0[H0];N8(G0[2],G0[1],G0[0])}for(let H0=0;H0<e;H0++){let G0=B0[H0];N8(G0[0]+n*H,G0[1]+n*H,G0[2]+n*H)}}$.addGroup(Q0,Z.length/3-Q0,0)}function x0(){let Q0=Z.length/3,H0=0;h0(v,H0),H0+=v.length;for(let G0=0,P0=j.length;G0<P0;G0++){let C0=j[G0];h0(C0,H0),H0+=C0.length}$.addGroup(Q0,Z.length/3-Q0,1)}function h0(Q0,H0){let G0=Q0.length;while(--G0>=0){let P0=G0,C0=G0-1;if(C0<0)C0=Q0.length-1;for(let g0=0,b0=H+M*2;g0<b0;g0++){let W8=n*g0,Z8=n*(g0+1),O8=H0+P0+W8,b=H0+C0+W8,p8=H0+C0+Z8,a0=H0+P0+Z8;J8(O8,b,p8,a0)}}}function A0(Q0,H0,G0){Y.push(Q0),Y.push(H0),Y.push(G0)}function N8(Q0,H0,G0){d0(Q0),d0(H0),d0(G0);let P0=Z.length/3,C0=E.generateTopUV($,Z,P0-3,P0-2,P0-1);q8(C0[0]),q8(C0[1]),q8(C0[2])}function J8(Q0,H0,G0,P0){d0(Q0),d0(H0),d0(P0),d0(H0),d0(G0),d0(P0);let C0=Z.length/3,g0=E.generateSideWallUV($,Z,C0-6,C0-3,C0-2,C0-1);q8(g0[0]),q8(g0[1]),q8(g0[3]),q8(g0[1]),q8(g0[2]),q8(g0[3])}function d0(Q0){Z.push(Y[Q0*3+0]),Z.push(Y[Q0*3+1]),Z.push(Y[Q0*3+2])}function q8(Q0){K.push(Q0.x),K.push(Q0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return iU(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,W=J.shapes.length;K<W;K++){let X=Q[J.shapes[K]];$.push(X)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new t$[Z.type]().fromJSON(Z);return new b6($,J.options)}}var sU={generateTopUV:function(J,Q,$,Z,K){let W=Q[$*3],X=Q[$*3+1],Y=Q[Z*3],U=Q[Z*3+1],H=Q[K*3],q=Q[K*3+1];return[new o(W,X),new o(Y,U),new o(H,q)]},generateSideWallUV:function(J,Q,$,Z,K,W){let X=Q[$*3],Y=Q[$*3+1],U=Q[$*3+2],H=Q[Z*3],q=Q[Z*3+1],N=Q[Z*3+2],G=Q[K*3],k=Q[K*3+1],O=Q[K*3+2],M=Q[W*3],D=Q[W*3+1],E=Q[W*3+2];if(Math.abs(Y-q)<Math.abs(X-H))return[new o(X,1-U),new o(H,1-N),new o(G,1-O),new o(M,1-E)];else return[new o(Y,1-U),new o(q,1-N),new o(k,1-O),new o(D,1-E)]}};function iU(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class h9 extends wJ{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,K,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new h9(J.radius,J.detail)}}class h6 extends h8{constructor(J=[new o(0,-0.5),new o(0.5,0),new o(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=r0(Z,0,Math.PI*2);let K=[],W=[],X=[],Y=[],U=[],H=1/Q,q=new w,N=new o,G=new w,k=new w,O=new w,M=0,D=0;for(let E=0;E<=J.length-1;E++)switch(E){case 0:M=J[E+1].x-J[E].x,D=J[E+1].y-J[E].y,G.x=D*1,G.y=-M,G.z=D*0,O.copy(G),G.normalize(),Y.push(G.x,G.y,G.z);break;case J.length-1:O.normalize(),Y.push(O.x,O.y,O.z);break;default:M=J[E+1].x-J[E].x,D=J[E+1].y-J[E].y,G.x=D*1,G.y=-M,G.z=D*0,k.copy(G),G.x+=O.x,G.y+=O.y,G.z+=O.z,G.normalize(),Y.push(G.x,G.y,G.z),O.copy(k)}for(let E=0;E<=Q;E++){let A=$+E*H*Z,B=Math.sin(A),P=Math.cos(A);for(let I=0;I<=J.length-1;I++){q.x=J[I].x*B,q.y=J[I].y,q.z=J[I].x*P,W.push(q.x,q.y,q.z),N.x=E/Q,N.y=I/(J.length-1),X.push(N.x,N.y);let V=Y[3*I+0]*B,F=Y[3*I+1],R=Y[3*I+0]*P;U.push(V,F,R)}}for(let E=0;E<Q;E++)for(let A=0;A<J.length-1;A++){let B=A+E*J.length,P=B,I=B+J.length,V=B+J.length+1,F=B+1;K.push(P,I,F),K.push(V,F,I)}this.setIndex(K),this.setAttribute("position",new F8(W,3)),this.setAttribute("uv",new F8(X,2)),this.setAttribute("normal",new F8(U,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h6(J.points,J.segments,J.phiStart,J.phiLength)}}class J6 extends wJ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new J6(J.radius,J.detail)}}class x9 extends h8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,X=Math.floor($),Y=Math.floor(Z),U=X+1,H=Y+1,q=J/X,N=Q/Y,G=[],k=[],O=[],M=[];for(let D=0;D<H;D++){let E=D*N-W;for(let A=0;A<U;A++){let B=A*q-K;k.push(B,-E,0),O.push(0,0,1),M.push(A/X),M.push(1-D/Y)}}for(let D=0;D<Y;D++)for(let E=0;E<X;E++){let A=E+U*D,B=E+U*(D+1),P=E+1+U*(D+1),I=E+1+U*D;G.push(A,B,I),G.push(B,P,I)}this.setIndex(G),this.setAttribute("position",new F8(k,3)),this.setAttribute("normal",new F8(O,3)),this.setAttribute("uv",new F8(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new x9(J.width,J.height,J.widthSegments,J.heightSegments)}}class x6 extends h8{constructor(J=0.5,Q=1,$=32,Z=1,K=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:W},$=Math.max(3,$),Z=Math.max(1,Z);let X=[],Y=[],U=[],H=[],q=J,N=(Q-J)/Z,G=new w,k=new o;for(let O=0;O<=Z;O++){for(let M=0;M<=$;M++){let D=K+M/$*W;G.x=q*Math.cos(D),G.y=q*Math.sin(D),Y.push(G.x,G.y,G.z),U.push(0,0,1),k.x=(G.x/Q+1)/2,k.y=(G.y/Q+1)/2,H.push(k.x,k.y)}q+=N}for(let O=0;O<Z;O++){let M=O*($+1);for(let D=0;D<$;D++){let E=D+M,A=E,B=E+$+1,P=E+$+2,I=E+1;X.push(A,B,I),X.push(B,P,I)}}this.setIndex(X),this.setAttribute("position",new F8(Y,3)),this.setAttribute("normal",new F8(U,3)),this.setAttribute("uv",new F8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new x6(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class v7 extends h8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,W=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:W,thetaLength:X},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(W+X,Math.PI),U=0,H=[],q=new w,N=new w,G=[],k=[],O=[],M=[];for(let D=0;D<=$;D++){let E=[],A=D/$,B=W+A*X,P=J*Math.cos(B),I=Math.sqrt(J*J-P*P),V=0;if(D===0&&W===0)V=0.5/Q;else if(D===$&&Y===Math.PI)V=-0.5/Q;for(let F=0;F<=Q;F++){let R=F/Q,_=Z+R*K;q.x=-I*Math.cos(_),q.y=P,q.z=I*Math.sin(_),k.push(q.x,q.y,q.z),N.copy(q).normalize(),O.push(N.x,N.y,N.z),M.push(R+V,1-A),E.push(U++)}H.push(E)}for(let D=0;D<$;D++)for(let E=0;E<Q;E++){let A=H[D][E+1],B=H[D][E],P=H[D+1][E],I=H[D+1][E+1];if(D!==0||W>0)G.push(A,B,I);if(D!==$-1||Y<Math.PI)G.push(B,P,I)}this.setIndex(G),this.setAttribute("position",new F8(k,3)),this.setAttribute("normal",new F8(O,3)),this.setAttribute("uv",new F8(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new v7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class g9 extends h8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,W=0,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:W,thetaLength:X},$=Math.floor($),Z=Math.floor(Z);let Y=[],U=[],H=[],q=[],N=new w,G=new w,k=new w;for(let O=0;O<=$;O++){let M=W+O/$*X;for(let D=0;D<=Z;D++){let E=D/Z*K;G.x=(J+Q*Math.cos(M))*Math.cos(E),G.y=(J+Q*Math.cos(M))*Math.sin(E),G.z=Q*Math.sin(M),U.push(G.x,G.y,G.z),N.x=J*Math.cos(E),N.y=J*Math.sin(E),k.subVectors(G,N).normalize(),H.push(k.x,k.y,k.z),q.push(D/Z),q.push(O/$)}}for(let O=1;O<=$;O++)for(let M=1;M<=Z;M++){let D=(Z+1)*O+M-1,E=(Z+1)*(O-1)+M-1,A=(Z+1)*(O-1)+M,B=(Z+1)*O+M;Y.push(D,E,B),Y.push(E,A,B)}this.setIndex(Y),this.setAttribute("position",new F8(U,3)),this.setAttribute("normal",new F8(H,3)),this.setAttribute("uv",new F8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new g9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function Q6(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(oW(K))if(K.isRenderTargetTexture)l0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(oW(K[0])){let W=[];for(let X=0,Y=K.length;X<Y;X++)W[X]=K[X].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function Z9(J){let Q={};for(let $=0;$<J.length;$++){let Z=Q6(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function oW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function oU(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function OK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return U8.workingColorSpace}var H5={clone:Q6,merge:Z9},aU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rU=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class D7 extends a9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aU,this.fragmentShader=rU,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=Q6(J.uniforms),this.uniformsGroups=oU(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new i0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new o().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new w().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new T8().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new o0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new V8().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class RK extends D7{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class X0 extends a9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class oQ extends a9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s8,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class VK extends a9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class LK extends a9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function M6(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function VQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class $6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let X=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let X=Q[1];if(J<X)$=2,K=X;for(let Y=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let X=$+W>>>1;if(J<Q[X])W=X;else $=X+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zK extends $6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,X=Z[K],Y=Z[W];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,X=2*Q-$;break;case 2402:K=Z.length-2,X=Q+Z[K]-Z[K+1];break;default:K=J,X=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,Y=2*$-Q;break;case 2402:W=1,Y=$+Z[1]-Z[0];break;default:W=J-1,Y=Q}let U=($-Q)*0.5,H=this.valueSize;this._weightPrev=U/(Q-X),this._weightNext=U/(Y-$),this._offsetPrev=K*H,this._offsetNext=W*H}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,H=this._offsetPrev,q=this._offsetNext,N=this._weightPrev,G=this._weightNext,k=($-Q)/(Z-Q),O=k*k,M=O*k,D=-N*M+2*N*O-N*k,E=(1+N)*M+(-1.5-2*N)*O+(-0.5+N)*k+1,A=(-1-G)*M+(1.5+G)*O+0.5*k,B=G*M-G*O;for(let P=0;P!==X;++P)K[P]=D*W[H+P]+E*W[U+P]+A*W[Y+P]+B*W[q+P];return K}}class MK extends $6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,H=($-Q)/(Z-Q),q=1-H;for(let N=0;N!==X;++N)K[N]=W[U+N]*q+W[Y+N]*H;return K}}class BK extends $6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class AK extends $6{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,H=this.inTangents,q=this.outTangents;if(!H||!q){let k=($-Q)/(Z-Q),O=1-k;for(let M=0;M!==X;++M)K[M]=W[U+M]*O+W[Y+M]*k;return K}let N=X*2,G=J-1;for(let k=0;k!==X;++k){let O=W[U+k],M=W[Y+k],D=G*N+k*2,E=q[D],A=q[D+1],B=J*N+k*2,P=H[B],I=H[B+1],V=eU($,Q,E,P,Z);K[k]=q5(V,O,A,I,M)}return K}}function q5(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function tU(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function eU(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let X=0;X<8;X++){let Y=q5(W,Q,$,Z,K)-J;if(Math.abs(Y)<0.0000000001)break;let U=tU(W,Q,$,Z,K);if(Math.abs(U)<0.0000000001)break;W=Math.max(0,Math.min(1,W-Y/U))}return W}class _9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=M6(Q,this.TimeBufferType),this.values=M6($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:M6(J.times,Array),values:M6(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(VQ(J.settings))$.settings={inTangents:M6(J.settings.inTangents,Array),outTangents:M6(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new BK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new MK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new zK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new AK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return l0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(VQ(this.settings))aW(this.settings.inTangents,J),aW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(VQ(this.settings))rW(this.settings.inTangents,J),rW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let X=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*X,W*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)u0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)u0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let X=0;X!==K;X++){let Y=$[X];if(typeof Y==="number"&&isNaN(Y)){u0("KeyframeTrack: Time is not a valid number.",this,X,Y),J=!1;break}if(W!==null&&W>Y){u0("KeyframeTrack: Out of order keys.",this,X,Y,W),J=!1;break}W=Y}if(Z!==void 0){if(mY(Z))for(let X=0,Y=Z.length;X!==Y;++X){let U=Z[X];if(isNaN(U)){u0("KeyframeTrack: Value is not a valid number.",this,X,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let X=1;X<K;++X){let Y=!1,U=J[X],H=J[X+1];if(U!==H&&(X!==1||U!==J[0]))if(!Z){let q=X*$,N=q-$,G=q+$;for(let k=0;k!==$;++k){let O=Q[q+k];if(O!==Q[N+k]||O!==Q[G+k]){Y=!0;break}}}else Y=!0;if(Y){if(X!==W){J[W]=J[X];let q=X*$,N=W*$;for(let G=0;G!==$;++G)Q[N+G]=Q[q+G]}++W}}if(K>0){J[W]=J[K];for(let X=K*$,Y=W*$,U=0;U!==$;++U)Q[Y+U]=Q[X+U];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,VQ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function aW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function rW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}_9.prototype.ValueTypeName="";_9.prototype.TimeBufferType=Float32Array;_9.prototype.ValueBufferType=Float32Array;_9.prototype.DefaultInterpolation=2301;class Z6 extends _9{constructor(J,Q,$){super(J,Q,$)}}Z6.prototype.ValueTypeName="bool";Z6.prototype.ValueBufferType=Array;Z6.prototype.DefaultInterpolation=2300;Z6.prototype.InterpolantFactoryMethodLinear=void 0;Z6.prototype.InterpolantFactoryMethodSmooth=void 0;class PK extends _9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}PK.prototype.ValueTypeName="color";class CK extends _9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}CK.prototype.ValueTypeName="number";class _K extends $6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=($-Q)/(Z-Q),U=J*X;for(let H=U+X;U!==H;U+=4)A9.slerpFlat(K,0,W,U-X,W,U,Y);return K}}class aQ extends _9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new _K(this.times,this.values,this.getValueSize(),J)}}aQ.prototype.ValueTypeName="quaternion";aQ.prototype.InterpolantFactoryMethodSmooth=void 0;class K6 extends _9{constructor(J,Q,$){super(J,Q,$)}}K6.prototype.ValueTypeName="string";K6.prototype.ValueBufferType=Array;K6.prototype.DefaultInterpolation=2300;K6.prototype.InterpolantFactoryMethodLinear=void 0;K6.prototype.InterpolantFactoryMethodSmooth=void 0;class IK extends _9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}IK.prototype.ValueTypeName="vector";class wK{constructor(J,Q,$){let Z=this,K=!1,W=0,X=0,Y=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(H){if(X++,K===!1){if(Z.onStart!==void 0)Z.onStart(H,W,X)}K=!0},this.itemEnd=function(H){if(W++,Z.onProgress!==void 0)Z.onProgress(H,W,X);if(W===X){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(H){if(Z.onError!==void 0)Z.onError(H)},this.resolveURL=function(H){if(H=H.normalize("NFC"),Y)return Y(H);return H},this.setURLModifier=function(H){return Y=H,this},this.addHandler=function(H,q){return U.push(H,q),this},this.removeHandler=function(H){let q=U.indexOf(H);if(q!==-1)U.splice(q,2);return this},this.getHandler=function(H){for(let q=0,N=U.length;q<N;q+=2){let G=U[q],k=U[q+1];if(G.global)G.lastIndex=0;if(G.test(H))return k}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var G5=new wK;class TK{constructor(J){if(this.manager=J!==void 0?J:G5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}TK.DEFAULT_MATERIAL_NAME="__DEFAULT";class SJ extends i8{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class rQ extends SJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(i8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var a$=new V8,tW=new w,eW=new w;class tQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new o(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new V8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new c7,this._frameExtents=new o(1,1),this._viewportCount=1,this._viewports=[new T8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;tW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(tW),eW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(eW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){a$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(a$,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=Z?Z.z/K.x:1,X=Z?Z.w/K.y:1,Y=Z?Z.x/K.x:0,U=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+Y,0,0.5*X,0,0.5*X+U,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+Y,0,0.5*X,0,0.5*X+U,0,0,0.5,0.5,0,0,0,1);Q.multiply(a$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var LQ=new w,zQ=new A9,d9=new w;class eQ extends i8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new V8,this.projectionMatrix=new V8,this.projectionMatrixInverse=new V8,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(LQ,zQ,d9),d9.x===1&&d9.y===1&&d9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(LQ,zQ,d9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(LQ,zQ,d9),d9.x===1&&d9.y===1&&d9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(LQ,zQ,d9.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var B7=new w,JX=new o,QX=new o;class Y9 extends eQ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=_6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(WJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return _6*2*Math.atan(Math.tan(WJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){B7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(B7.x,B7.y).multiplyScalar(-J/B7.z),B7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(B7.x,B7.y).multiplyScalar(-J/B7.z)}getViewSize(J,Q){return this.getViewBounds(J,JX,QX),Q.subVectors(QX,JX)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(WJ*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:U}=W;K+=W.offsetX*Z/Y,Q-=W.offsetY*$/U,Z*=W.width/Y,$*=W.height/U}let X=this.filmOffset;if(X!==0)K+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class N5 extends tQ{constructor(){super(new Y9(90,1,0.5,500));this.isPointLightShadow=!0}}class g6 extends SJ{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new N5}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class J$ extends eQ{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,X=Z+Q,Y=Z-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=U*this.view.offsetX,W=K+U*this.view.width,X-=H*this.view.offsetY,Y=X-H*this.view.height}this.projectionMatrix.makeOrthographic(K,W,X,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class F5 extends tQ{constructor(){super(new J$(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class jJ extends SJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(i8.DEFAULT_UP),this.updateMatrix(),this.target=new i8,this.shadow=new F5}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var B6=-90,A6=1;class vJ extends i8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new Y9(B6,A6,J,Q);Z.layers=this.layers,this.add(Z);let K=new Y9(B6,A6,J,Q);K.layers=this.layers,this.add(K);let W=new Y9(B6,A6,J,Q);W.layers=this.layers,this.add(W);let X=new Y9(B6,A6,J,Q);X.layers=this.layers,this.add(X);let Y=new Y9(B6,A6,J,Q);Y.layers=this.layers,this.add(Y);let U=new Y9(B6,A6,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,X,Y]=Q;for(let U of Q)this.remove(U);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,X,Y,U,H]=this.children,q=J.getRenderTarget(),N=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),k=J.xr.enabled;J.xr.enabled=!1;let O=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,3,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),$.texture.mipmapsAutoUpdate=O,J.setRenderTarget($,5,Z),M&&J.autoClear===!1)J.clearDepth();J.render(Q,H),J.setRenderTarget(q,N,G),J.xr.enabled=k,$.texture.needsPMREMUpdate=!0}}class SK extends Y9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var jK="\\[\\]\\.:\\/",J1=new RegExp("["+jK+"]","g"),vK="[^"+jK+"]",Q1="[^"+jK.replace("\\.","")+"]",$1=/((?:WC+[\/:])*)/.source.replace("WC",vK),Z1=/(WCOD+)?/.source.replace("WCOD",Q1),K1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vK),W1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vK),X1=new RegExp("^"+$1+Z1+K1+W1+"$"),Y1=["material","materials","bones","map"],MQ=["__proto__","constructor","prototype"];class E5{constructor(J,Q,$){let Z=$||M8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class M8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||M8.parseTrackName(Q),this.node=M8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new M8(J,Q,$);else return new M8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(J1,"")}static parseTrackName(J){let Q=X1.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(Y1.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let X=K[W];if(X.name===Q||X.uuid===Q)return X;let Y=$(X.children);if(Y)return Y}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=M8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){l0("PropertyBinding: No target node found for track: "+this.path+".");return}if(MQ.includes($)||MQ.includes(Q.objectIndex)||MQ.includes(Z)||MQ.includes(K)){u0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){u0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){u0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){u0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let H=0;H<J.length;H++)if(J[H].name===U){U=H;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){u0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){u0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){u0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){u0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let W=J[Z];if(W===void 0){let U=Q.nodeName;u0("PropertyBinding: Trying to update property for track: "+U+"."+Z+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){u0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){u0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(W[K]===void 0){u0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))Y=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}M8.Composite=E5;M8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};M8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};M8.prototype.GetterByBindingType=[M8.prototype._getValue_direct,M8.prototype._getValue_array,M8.prototype._getValue_arrayElement,M8.prototype._getValue_toArray];M8.prototype.SetterByBindingTypeAndVersioning=[[M8.prototype._setValue_direct,M8.prototype._setValue_direct_setNeedsUpdate,M8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[M8.prototype._setValue_array,M8.prototype._setValue_array_setNeedsUpdate,M8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[M8.prototype._setValue_arrayElement,M8.prototype._setValue_arrayElement_setNeedsUpdate,M8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[M8.prototype._setValue_fromArray,M8.prototype._setValue_fromArray_setNeedsUpdate,M8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sF=new Float32Array(1);var $X=new V8;class Q${constructor(J,Q,$=0,Z=1/0){this.ray=new e7(J,Q),this.near=$,this.far=Z,this.camera=null,this.layers=new AJ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else u0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return $X.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($X),this}intersectObject(J,Q=!0,$=[]){return QZ(J,this,$,Q),$.sort(ZX),$}intersectObjects(J,Q=!0,$=[]){for(let Z=0,K=J.length;Z<K;Z++)QZ(J[Z],this,$,Q);return $.sort(ZX),$}}function ZX(J,Q){return J.distance-Q.distance}function QZ(J,Q,$,Z){let K=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)K=!1}if(K===!0&&Z===!0){let W=J.children;for(let X=0,Y=W.length;X<Y;X++)QZ(W[X],Q,$,!0)}}class $${constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,l0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class fJ{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=r0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(r0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class D5{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}class Z$ extends o9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function fK(J,Q,$,Z){let K=U1(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function U1(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)l0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function h5(){let J=null,Q=!1,$=null,Z=null;function K(W,X){Z=J.requestAnimationFrame(K),$(W,X)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function H1(J){let Q=new WeakMap;function $(U,H){let{array:q,usage:N}=U,G=q.byteLength,k=J.createBuffer();J.bindBuffer(H,k),J.bufferData(H,q,N),U.onUploadCallback();let O;if(q instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array!=="undefined"&&q instanceof Float16Array)O=J.HALF_FLOAT;else if(q instanceof Uint16Array)O=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)O=J.SHORT;else if(q instanceof Uint32Array)O=J.UNSIGNED_INT;else if(q instanceof Int32Array)O=J.INT;else if(q instanceof Int8Array)O=J.BYTE;else if(q instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:k,type:O,bytesPerElement:q.BYTES_PER_ELEMENT,version:U.version,size:G}}function Z(U,H,q){let{array:N,updateRanges:G}=H;if(J.bindBuffer(q,U),G.length===0)J.bufferSubData(q,0,N);else{G.sort(K);let k=0;for(let O=1;O<G.length;O++){let M=G[k],D=G[O];if(D.start<=M.start+M.count+1)M.count=Math.max(M.count,D.start+D.count-M.start);else++k,G[k]=D}G.length=k+1;for(let O=0,M=G.length;O<M;O++){let D=G[O];J.bufferSubData(q,D.start*N.BYTES_PER_ELEMENT,N,D.start,D.count)}H.clearUpdateRanges()}H.onUploadCallback()}function K(U,H){return U.start-H.start}function W(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function X(U){if(U.isInterleavedBufferAttribute)U=U.data;let H=Q.get(U);if(H)J.deleteBuffer(H.buffer),Q.delete(U)}function Y(U,H){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let N=Q.get(U);if(!N||N.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let q=Q.get(U);if(q===void 0)Q.set(U,$(U,H));else if(q.version<U.version){if(q.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(q.buffer,U,H),q.version=U.version}}return{get:W,remove:X,update:Y}}var q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G1=`#ifdef USE_ALPHAHASH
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
#endif`,N1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k1=`#ifdef USE_AOMAP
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
#endif`,O1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R1=`#ifdef USE_BATCHING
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
#endif`,V1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,A1=`#ifdef USE_BUMPMAP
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v1=`#define PI 3.141592653589793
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
} // validated`,f1=`vec3 transformedNormal = objectNormal;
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
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",p1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JH=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,QH=`#ifdef USE_ANISOTROPY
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
#endif`,$H=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,KH=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XH=`PhysicalMaterial material;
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
#endif`,YH=`uniform sampler2D dfgLUT;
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
}`,UH=`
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
#endif`,HH=`#if defined( RE_IndirectDiffuse )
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
#endif`,qH=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GH=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,NH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kH=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OH=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RH=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,VH=`#if defined( USE_POINTS_UV )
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
#endif`,LH=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zH=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MH=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BH=`#if defined( USE_MORPHCOLORS )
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
#endif`,AH=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PH=`#ifdef USE_MORPHTARGETS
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
#endif`,CH=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_H=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IH=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SH=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jH=`#ifdef USE_NORMALMAP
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
#endif`,vH=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fH=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yH=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xH=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gH=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iH=`float getShadowMask() {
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
}`,oH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aH=`#ifdef USE_SKINNING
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
#endif`,rH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tH=`#ifdef USE_SKINNING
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
#endif`,eH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jq=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qq=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$q=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zq=`#ifdef USE_TRANSMISSION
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
#endif`,Kq=`#ifdef USE_TRANSMISSION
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
#endif`,Wq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uq=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hq=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qq=`uniform sampler2D t2D;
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
}`,Gq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nq=`uniform float backgroundBlurriness;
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
}`,Fq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eq=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dq=`#include <common>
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
}`,kq=`#if DEPTH_PACKING == 3200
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
}`,Oq=`#define DISTANCE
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
}`,Rq=`#define DISTANCE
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
}`,Vq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lq=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zq=`uniform float scale;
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
}`,Mq=`uniform vec3 diffuse;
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
}`,Bq=`#include <common>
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
}`,Aq=`uniform vec3 diffuse;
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
}`,Pq=`#define LAMBERT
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
}`,Cq=`#define LAMBERT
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
}`,_q=`#define MATCAP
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
}`,Iq=`#define MATCAP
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
}`,wq=`#define NORMAL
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
}`,Tq=`#define NORMAL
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
}`,Sq=`#define PHONG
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
}`,jq=`#define PHONG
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
}`,vq=`#define STANDARD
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
}`,fq=`#define STANDARD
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
}`,yq=`#define TOON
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
}`,bq=`#define TOON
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
}`,hq=`uniform float size;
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
}`,xq=`uniform vec3 diffuse;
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
}`,gq=`#include <common>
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
}`,pq=`uniform vec3 color;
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
}`,mq=`uniform float rotation;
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
}`,uq=`uniform vec3 diffuse;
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
}`,Q8={alphahash_fragment:q1,alphahash_pars_fragment:G1,alphamap_fragment:N1,alphamap_pars_fragment:F1,alphatest_fragment:E1,alphatest_pars_fragment:D1,aomap_fragment:k1,aomap_pars_fragment:O1,batching_pars_vertex:R1,batching_vertex:V1,begin_vertex:L1,beginnormal_vertex:z1,bsdfs:M1,iridescence_fragment:B1,bumpmap_pars_fragment:A1,clipping_planes_fragment:P1,clipping_planes_pars_fragment:C1,clipping_planes_pars_vertex:_1,clipping_planes_vertex:I1,color_fragment:w1,color_pars_fragment:T1,color_pars_vertex:S1,color_vertex:j1,common:v1,defaultnormal_vertex:f1,displacementmap_pars_vertex:y1,displacementmap_vertex:b1,emissivemap_fragment:h1,emissivemap_pars_fragment:x1,colorspace_fragment:g1,colorspace_pars_fragment:p1,envmap_fragment:m1,envmap_common_pars_fragment:u1,envmap_pars_fragment:d1,envmap_pars_vertex:l1,envmap_physical_pars_fragment:QH,envmap_vertex:c1,fog_vertex:n1,fog_pars_vertex:s1,fog_fragment:i1,fog_pars_fragment:o1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:r1,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:JH,lights_toon_fragment:$H,lights_toon_pars_fragment:ZH,lights_phong_fragment:KH,lights_phong_pars_fragment:WH,lights_physical_fragment:XH,lights_physical_pars_fragment:YH,lights_fragment_begin:UH,lights_fragment_maps:HH,lights_fragment_end:qH,lightprobes_pars_fragment:GH,logdepthbuf_fragment:NH,logdepthbuf_pars_fragment:FH,logdepthbuf_pars_vertex:EH,logdepthbuf_vertex:DH,map_fragment:kH,map_pars_fragment:OH,map_particle_fragment:RH,map_particle_pars_fragment:VH,metalnessmap_fragment:LH,metalnessmap_pars_fragment:zH,morphinstance_vertex:MH,morphcolor_vertex:BH,morphnormal_vertex:AH,morphtarget_pars_vertex:PH,morphtarget_vertex:CH,normal_fragment_begin:_H,normal_fragment_maps:IH,normal_pars_fragment:wH,normal_pars_vertex:TH,normal_vertex:SH,normalmap_pars_fragment:jH,clearcoat_normal_fragment_begin:vH,clearcoat_normal_fragment_maps:fH,clearcoat_pars_fragment:yH,iridescence_pars_fragment:bH,opaque_fragment:hH,packing:xH,premultiplied_alpha_fragment:gH,project_vertex:pH,dithering_fragment:mH,dithering_pars_fragment:uH,roughnessmap_fragment:dH,roughnessmap_pars_fragment:lH,shadowmap_pars_fragment:cH,shadowmap_pars_vertex:nH,shadowmap_vertex:sH,shadowmask_pars_fragment:iH,skinbase_vertex:oH,skinning_pars_vertex:aH,skinning_vertex:rH,skinnormal_vertex:tH,specularmap_fragment:eH,specularmap_pars_fragment:Jq,tonemapping_fragment:Qq,tonemapping_pars_fragment:$q,transmission_fragment:Zq,transmission_pars_fragment:Kq,uv_pars_fragment:Wq,uv_pars_vertex:Xq,uv_vertex:Yq,worldpos_vertex:Uq,background_vert:Hq,background_frag:qq,backgroundCube_vert:Gq,backgroundCube_frag:Nq,cube_vert:Fq,cube_frag:Eq,depth_vert:Dq,depth_frag:kq,distance_vert:Oq,distance_frag:Rq,equirect_vert:Vq,equirect_frag:Lq,linedashed_vert:zq,linedashed_frag:Mq,meshbasic_vert:Bq,meshbasic_frag:Aq,meshlambert_vert:Pq,meshlambert_frag:Cq,meshmatcap_vert:_q,meshmatcap_frag:Iq,meshnormal_vert:wq,meshnormal_frag:Tq,meshphong_vert:Sq,meshphong_frag:jq,meshphysical_vert:vq,meshphysical_frag:fq,meshtoon_vert:yq,meshtoon_frag:bq,points_vert:hq,points_frag:xq,shadow_vert:gq,shadow_frag:pq,sprite_vert:mq,sprite_frag:uq};class Y$ extends P9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new uQ(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new S8(5,5,5),K=new D7({name:"CubemapFromEquirect",uniforms:Q6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:$9,blending:s7});K.uniforms.tEquirect.value=Q;let W=new K0(Z,K),X=Q.minFilter;if(Q.minFilter===v6)Q.minFilter=B9;return new vJ(1,10,this).update(J,W),Q.minFilter=X,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}class xK{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new vJ(1,10,null),this._boxMesh=new K0(new S8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===i7||J.mapping===C7){if(this._cubemapMaterial===null)this._cubemapMaterial=O5(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=k5(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=O5(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=k5(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function X$(J,Q,$){return new Y$(J,{minFilter:v6,generateMipmaps:Q,type:i9,colorSpace:aZ,depthBuffer:$})}function m6(J,Q,$){return new D7({name:J,uniforms:Q,vertexShader:Q8.cube_vert,fragmentShader:$,side:$9,blending:s7,depthTest:!1,depthWrite:!1})}function k5(J){return m6(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O5(J){return m6(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dq=256,R5=256,lq=512;class x5{constructor(J){this._cubeMapGenerator=new xK(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,W=Math.min(Math.max(MJ(6/K),16),dq),X=Math.min(2*W,R5),Y=2/X,U=2/W,H=Math.max(Math.sqrt(Math.max(K*K-U*U/3-Y*Y/6,0)),0.25*U);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=X$(W,!1,!1),$.texture.minFilter=B9;let q=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=cq();let N=this._blurMaterial.uniforms;return N.envMap.value=q.texture,N.falloff.value=-0.5/(H*H),N.level.value=Math.log2(q.width/X),N.sourceSize.value=X,N.radius.value=W>16?Math.ceil(4*H/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===i7||J.mapping===C7?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(MJ(Z),R5),lq);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=X$(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function cq(){return m6("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var L0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new o0}},envmap:{envMap:{value:null},envMapRotation:{value:new o0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new o0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new o0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new o0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new o0},normalScale:{value:new o(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new o0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new o0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new o0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new o0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0},uvTransform:{value:new o0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new o(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}}},t9={basic:{uniforms:Z9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.fog]),vertexShader:Q8.meshbasic_vert,fragmentShader:Q8.meshbasic_frag},lambert:{uniforms:Z9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new i0(0)},envMapIntensity:{value:1}}]),vertexShader:Q8.meshlambert_vert,fragmentShader:Q8.meshlambert_frag},phong:{uniforms:Z9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q8.meshphong_vert,fragmentShader:Q8.meshphong_frag},standard:{uniforms:Z9([L0.common,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.roughnessmap,L0.metalnessmap,L0.fog,L0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q8.meshphysical_vert,fragmentShader:Q8.meshphysical_frag},toon:{uniforms:Z9([L0.common,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.gradientmap,L0.fog,L0.lights,{emissive:{value:new i0(0)}}]),vertexShader:Q8.meshtoon_vert,fragmentShader:Q8.meshtoon_frag},matcap:{uniforms:Z9([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,{matcap:{value:null}}]),vertexShader:Q8.meshmatcap_vert,fragmentShader:Q8.meshmatcap_frag},points:{uniforms:Z9([L0.points,L0.fog]),vertexShader:Q8.points_vert,fragmentShader:Q8.points_frag},dashed:{uniforms:Z9([L0.common,L0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q8.linedashed_vert,fragmentShader:Q8.linedashed_frag},depth:{uniforms:Z9([L0.common,L0.displacementmap]),vertexShader:Q8.depth_vert,fragmentShader:Q8.depth_frag},normal:{uniforms:Z9([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,{opacity:{value:1}}]),vertexShader:Q8.meshnormal_vert,fragmentShader:Q8.meshnormal_frag},sprite:{uniforms:Z9([L0.sprite,L0.fog]),vertexShader:Q8.sprite_vert,fragmentShader:Q8.sprite_frag},background:{uniforms:{uvTransform:{value:new o0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q8.background_vert,fragmentShader:Q8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new o0}},vertexShader:Q8.backgroundCube_vert,fragmentShader:Q8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q8.cube_vert,fragmentShader:Q8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q8.equirect_vert,fragmentShader:Q8.equirect_frag},distance:{uniforms:Z9([L0.common,L0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Q8.distance_vert,fragmentShader:Q8.distance_frag},shadow:{uniforms:Z9([L0.lights,L0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:Q8.shadow_vert,fragmentShader:Q8.shadow_frag}};t9.physical={uniforms:Z9([t9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new o0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new o0},clearcoatNormalScale:{value:new o(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new o0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new o0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new o0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new o0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new o0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new o0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new o0},transmissionSamplerSize:{value:new o},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new o0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new o0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new o0},anisotropyVector:{value:new o},anisotropyMap:{value:null},anisotropyMapTransform:{value:new o0}}]),vertexShader:Q8.meshphysical_vert,fragmentShader:Q8.meshphysical_frag};var K$={r:0,b:0,g:0},nq=new V8,g5=new o0;g5.set(-1,0,0,0,1,0,0,0,1);function sq(J,Q,$,Z,K,W){let X=new i0(0),Y=K===!0?0:1,U,H,q=null,N=0,G=null,k=new WeakMap,O=null;function M(I){let V=I.isScene===!0?I.background:null;if(V&&V.isTexture){let F=V.mapping;if((F===i7||F===C7||F===RJ||F===VJ)&&I.backgroundBlurriness>0&&V.isPMREMTexture===!1)V=D(I);else V=Q.get(V)}return V}function D(I){let V=I.background,F=k.get(I);if(F===void 0)F={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){F.texture.removeEventListener("dispose",F.onTextureDispose),F.texture=null,F.renderTarget.dispose(),F.renderTarget=null}},k.set(I,F);let R=I.backgroundBlurriness;if(F.texture!==V||F.version!==V.pmremVersion||F.blurriness!==R){let _=V.image;if(!(_&&(V.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;if(O===null)O=new x5(J);if(F.renderTarget=O.fromTexture(V,R,F.renderTarget),F.texture!==V){if(F.texture!==null)F.texture.removeEventListener("dispose",F.onTextureDispose);V.addEventListener("dispose",F.onTextureDispose),F.texture=V}F.version=V.pmremVersion,F.blurriness=R}return F.renderTarget.texture}function E(I){let V=!1,F=M(I);if(F===null)B(X,Y);else if(F&&F.isColor)B(F,1),V=!0;let R=J.xr.getEnvironmentBlendMode();if(R==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(R==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||V)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function A(I,V){let F=M(V);if(F&&F.isCubeTexture){if(H===void 0)H=new K0(new S8(1,1,1),new D7({name:"BackgroundCubeMaterial",uniforms:Q6(t9.backgroundCube.uniforms),vertexShader:t9.backgroundCube.vertexShader,fragmentShader:t9.backgroundCube.fragmentShader,side:$9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),H.geometry.deleteAttribute("normal"),H.geometry.deleteAttribute("uv"),H.onBeforeRender=function(R,_,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(H.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(H);if(H.material.uniforms.envMap.value=F,H.material.uniforms.backgroundBlurriness.value=V.backgroundBlurriness,H.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,H.material.uniforms.backgroundRotation.value.setFromMatrix4(nq.makeRotationFromEuler(V.backgroundRotation)).transpose(),F.isRenderTargetTexture===!1)H.material.uniforms.backgroundRotation.value.premultiply(g5);if(H.material.toneMapped=U8.getTransfer(F.colorSpace)!==C8,q!==F||N!==F.version||G!==J.toneMapping)H.material.needsUpdate=!0,q=F,N=F.version,G=J.toneMapping;H.layers.enableAll(),I.unshift(H,H.geometry,H.material,0,0,null)}else if(F&&F.isTexture){if(U===void 0)U=new K0(new x9(2,2),new D7({name:"BackgroundMaterial",uniforms:Q6(t9.background.uniforms),vertexShader:t9.background.vertexShader,fragmentShader:t9.background.fragmentShader,side:S6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(U);if(U.material.uniforms.t2D.value=F,U.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,U.material.toneMapped=U8.getTransfer(F.colorSpace)!==C8,F.matrixAutoUpdate===!0)F.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(F.matrix),q!==F||N!==F.version||G!==J.toneMapping)U.material.needsUpdate=!0,q=F,N=F.version,G=J.toneMapping;U.layers.enableAll(),I.unshift(U,U.geometry,U.material,0,0,null)}}function B(I,V){I.getRGB(K$,OK(J)),$.buffers.color.setClear(K$.r,K$.g,K$.b,V,W)}function P(){if(H!==void 0)H.geometry.dispose(),H.material.dispose(),H=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(k=new WeakMap,O!==null)O.dispose(),O=null}return{getClearColor:function(){return X},setClearColor:function(I,V=1){X.set(I),Y=V,B(X,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(I){Y=I,B(X,Y)},render:E,addToRenderList:A,dispose:P}}function iq(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=G(null),W=K,X=!1;function Y(T,f,h,v,p){let n=!1,x=N(T,v,h,f);if(W!==x)W=x,H(W.object);if(n=k(T,v,h,p),n)O(T,v,h,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(n||X){if(X=!1,P(T,f,h,v),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function U(){return J.createVertexArray()}function H(T){return J.bindVertexArray(T)}function q(T){return J.deleteVertexArray(T)}function N(T,f,h,v){let p=v.wireframe===!0,n=Z[f.id];if(n===void 0)n={},Z[f.id]=n;let x=T.isInstancedMesh===!0?T.id:0,s=n[x];if(s===void 0)s={},n[x]=s;let l=s[h.id];if(l===void 0)l={},s[h.id]=l;let a=l[p];if(a===void 0)a=G(U()),l[p]=a;return a}function G(T){let f=[],h=[],v=[];for(let p=0;p<$;p++)f[p]=0,h[p]=0,v[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:f,enabledAttributes:h,attributeDivisors:v,object:T,attributes:{},index:null}}function k(T,f,h,v){let p=W.attributes,n=f.attributes,x=0,s=h.getAttributes();for(let l in s)if(s[l].location>=0){let I0=p[l],B0=n[l];if(B0===void 0){if(l==="instanceMatrix"&&T.instanceMatrix)B0=T.instanceMatrix;if(l==="instanceColor"&&T.instanceColor)B0=T.instanceColor}if(I0===void 0)return!0;if(I0.attribute!==B0)return!0;if(B0&&I0.data!==B0.data)return!0;x++}if(W.attributesNum!==x)return!0;if(W.index!==v)return!0;return!1}function O(T,f,h,v){let p={},n=f.attributes,x=0,s=h.getAttributes();for(let l in s)if(s[l].location>=0){let I0=n[l];if(I0===void 0){if(l==="instanceMatrix"&&T.instanceMatrix)I0=T.instanceMatrix;if(l==="instanceColor"&&T.instanceColor)I0=T.instanceColor}let B0={};if(B0.attribute=I0,I0&&I0.data)B0.data=I0.data;p[l]=B0,x++}W.attributes=p,W.attributesNum=x,W.index=v}function M(){let T=W.newAttributes;for(let f=0,h=T.length;f<h;f++)T[f]=0}function D(T){E(T,0)}function E(T,f){let{newAttributes:h,enabledAttributes:v,attributeDivisors:p}=W;if(h[T]=1,v[T]===0)J.enableVertexAttribArray(T),v[T]=1;if(p[T]!==f)J.vertexAttribDivisor(T,f),p[T]=f}function A(){let{newAttributes:T,enabledAttributes:f}=W;for(let h=0,v=f.length;h<v;h++)if(f[h]!==T[h])J.disableVertexAttribArray(h),f[h]=0}function B(T,f,h,v,p,n,x){if(x===!0)J.vertexAttribIPointer(T,f,h,p,n);else J.vertexAttribPointer(T,f,h,v,p,n)}function P(T,f,h,v){M();let p=v.attributes,n=h.getAttributes(),x=f.defaultAttributeValues;for(let s in n){let l=n[s];if(l.location>=0){let a=p[s];if(a===void 0){if(s==="instanceMatrix"&&T.instanceMatrix)a=T.instanceMatrix;if(s==="instanceColor"&&T.instanceColor)a=T.instanceColor}if(a!==void 0){let{normalized:I0,itemSize:B0}=a,e=Q.get(a);if(e===void 0)continue;let{buffer:W0,type:S0,bytesPerElement:x0}=e,h0=S0===J.INT||S0===J.UNSIGNED_INT||a.gpuType===FZ;if(a.isInterleavedBufferAttribute){let A0=a.data,N8=A0.isInterleavedBuffer===!0?A0.stride:A0.itemSize,J8=a.offset;if(A0.isInstancedInterleavedBuffer||A0.isInstancedBufferAttribute){for(let d0=0;d0<l.locationSize;d0++)E(l.location+d0,A0.meshPerAttribute);if(T.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=A0.meshPerAttribute*A0.count}else for(let d0=0;d0<l.locationSize;d0++)D(l.location+d0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let d0=0;d0<l.locationSize;d0++)B(l.location+d0,B0/l.locationSize,S0,I0,N8*x0,(J8+B0/l.locationSize*d0)*x0,h0)}else{if(a.isInstancedBufferAttribute){for(let A0=0;A0<l.locationSize;A0++)E(l.location+A0,a.meshPerAttribute);if(T.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=a.meshPerAttribute*a.count}else for(let A0=0;A0<l.locationSize;A0++)D(l.location+A0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let A0=0;A0<l.locationSize;A0++)B(l.location+A0,B0/l.locationSize,S0,I0,B0*x0,B0/l.locationSize*A0*x0,h0)}}else if(x!==void 0){let I0=x[s];if(I0!==void 0)switch(I0.length){case 2:J.vertexAttrib2fv(l.location,I0);break;case 3:J.vertexAttrib3fv(l.location,I0);break;case 4:J.vertexAttrib4fv(l.location,I0);break;default:J.vertexAttrib1fv(l.location,I0)}}}}A()}function I(){_();for(let T in Z){let f=Z[T];for(let h in f){let v=f[h];for(let p in v){let n=v[p];for(let x in n)q(n[x].object),delete n[x];delete v[p]}}delete Z[T]}}function V(T){if(Z[T.id]===void 0)return;let f=Z[T.id];for(let h in f){let v=f[h];for(let p in v){let n=v[p];for(let x in n)q(n[x].object),delete n[x];delete v[p]}}delete Z[T.id]}function F(T){for(let f in Z){let h=Z[f];for(let v in h){let p=h[v];if(p[T.id]===void 0)continue;let n=p[T.id];for(let x in n)q(n[x].object),delete n[x];delete p[T.id]}}}function R(T){for(let f in Z){let h=Z[f],v=T.isInstancedMesh===!0?T.id:0,p=h[v];if(p===void 0)continue;for(let n in p){let x=p[n];for(let s in x)q(x[s].object),delete x[s];delete p[n]}if(delete h[v],Object.keys(h).length===0)delete Z[f]}}function _(){if(j(),X=!0,W===K)return;W=K,H(W.object)}function j(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:Y,reset:_,resetDefaultState:j,dispose:I,releaseStatesOfGeometry:V,releaseStatesOfObject:R,releaseStatesOfProgram:F,initAttributes:M,enableAttribute:D,disableUnusedAttributes:A}}function oq(J,Q,$){let Z;function K(U){Z=U}function W(U,H){J.drawArrays(Z,U,H),$.update(H,Z,1)}function X(U,H,q){if(q===0)return;J.drawArraysInstanced(Z,U,H,q),$.update(H,Z,q)}function Y(U,H,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,U,0,H,0,q);let G=0;for(let k=0;k<q;k++)G+=H[k];$.update(G,Z,1)}this.setMode=K,this.render=W,this.renderInstances=X,this.renderMultiDraw=Y}function aq(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let F=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function X(F){if(F!==G7&&Z.convert(F)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(F){let R=F===i9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(F!==b9&&F!==s9&&!R&&Z.convert(F)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(F){if(F==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";F="mediump"}if(F==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=$.precision!==void 0?$.precision:"highp",q=U(H);if(q!==H)l0("WebGLRenderer:",H,"not supported, using",q,"instead."),H=q;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)l0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)l0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let k=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),A=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),P=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),I=J.getParameter(J.MAX_SAMPLES),V=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:U,textureFormatReadable:X,textureTypeReadable:Y,precision:H,logarithmicDepthBuffer:G,reversedDepthBuffer:N,maxTextures:k,maxVertexTextures:O,maxTextureSize:M,maxCubemapSize:D,maxAttributes:E,maxVertexUniforms:A,maxVaryings:B,maxFragmentUniforms:P,maxSamples:I,samples:V}}function rq(J){let Q=this,$=null,Z=0,K=!1,W=!1,X=new M9,Y=new o0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(N,G){let k=N.length!==0||G||Z!==0||K;return K=G,Z=N.length,k},this.beginShadows=function(){W=!0,q(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(N,G){$=q(N,G,0)},this.setState=function(N,G,k){let{clippingPlanes:O,clipIntersection:M,clipShadows:D}=N,E=J.get(N);if(!K||O===null||O.length===0||W&&!D)if(W)q(null);else H();else{let A=W?0:Z,B=A*4,P=E.clippingState||null;U.value=P,P=q(O,G,B,k);for(let I=0;I!==B;++I)P[I]=$[I];E.clippingState=P,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function H(){if(U.value!==$)U.value=$,U.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function q(N,G,k,O){let M=N!==null?N.length:0,D=null;if(M!==0){if(D=U.value,O!==!0||D===null){let E=k+M*4,A=G.matrixWorldInverse;if(Y.getNormalMatrix(A),D===null||D.length<E)D=new Float32Array(E);for(let B=0,P=k;B!==M;++B,P+=4)X.copy(N[B]).applyMatrix4(A,Y),X.normal.toArray(D,P),D[P+3]=X.constant}U.value=D,U.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,D}}var V5=256,tq=3,eq=20,p5=256,m5=16,JG=3,QG=new w,$G=new i0;class p6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xK(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:X=QG}=K,Y=this._renderer;this._setSize(W);let U=this._allocateTarget(),H=this._getSourceTarget(!0);if(Q>0)H.texture.mipmapsAutoUpdate=!1;let{autoClear:q,autoClearColor:N,autoClearDepth:G,autoClearStencil:k}=Y,O=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,O===null)J.background=Y.getClearColor($G);let M=new vJ($,Z,H);if(M.position.copy(X),M.update(Y,J),Y.autoClear=q,Y.autoClearColor=N,Y.autoClearDepth=G,Y.autoClearStencil=k,J.background=O,Q>0)H.texture.mipmapsAutoUpdate=!0,this._blur(U,Q);return this._applyPMREM(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(V5,MJ(J))}_fromTexture(J,Q){if(J.mapping===i7||J.mapping===C7)this._setSize(J.image.length===0?V5:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=X$(J,!1,!1),$=Math.log2(J)-tq;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=X$(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=ZG(),this._integrationMaterial=KG();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/m5);for(let W=0;W<=$;W++){let X=p6.lodToRoughness(W,$);if(W>$-JG)K.roughness.value=X,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let Y=X>0?Math.log2(Q)+0.5*Math.log2(6/(p5*Math.pow(X,4)))+0.5:0;Z.roughness.value=X,Z.lodBias.value=Y,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=WG();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function ZG(){return m6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p5}u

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
	`)}function KG(){return m6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m5}},`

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
	`)}function WG(){return m6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eq}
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
	`)}function XG(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(G,k=!1){if(G===null||G===void 0)return null;if(k)return X(G);return W(G)}function W(G){if(G&&G.isTexture){let k=G.mapping;if(k===RJ||k===VJ)if(Q.has(G)){let O=Q.get(G).texture;return Y(O,G.mapping)}else{let O=G.image;if(O&&O.height>0){let M=new Y$(O.height);return M.fromEquirectangularTexture(J,G),Q.set(G,M),G.addEventListener("dispose",H),Y(M.texture,G.mapping)}else return null}}return G}function X(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let k=G.mapping,O=k===RJ||k===VJ,M=k===i7||k===C7;if(O||M){let D=$.get(G),E=D!==void 0?D.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==E){if(Z===null)Z=new p6(J);return D=O?Z.fromEquirectangular(G,D):Z.fromCubemap(G,D),D.texture.pmremVersion=G.pmremVersion,$.set(G,D),D.texture}else if(D!==void 0)return D.texture;else{let A=G.image;if(O&&A&&A.height>0||M&&A&&U(A)){if(Z===null)Z=new p6(J);return D=O?Z.fromEquirectangular(G):Z.fromCubemap(G),D.texture.pmremVersion=G.pmremVersion,$.set(G,D),G.addEventListener("dispose",q),D.texture}else return null}}}return G}function Y(G,k){if(k===RJ)G.mapping=i7;else if(k===VJ)G.mapping=C7;return G}function U(G){let k=0,O=6;for(let M=0;M<O;M++)if(G[M]!==void 0)k++;return k===O}function H(G){let k=G.target;k.removeEventListener("dispose",H);let O=Q.get(k);if(O!==void 0)Q.delete(k),O.dispose()}function q(G){let k=G.target;k.removeEventListener("dispose",q);let O=$.get(k);if(O!==void 0)$.delete(k),O.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:N}}function YG(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)c9("WebGLRenderer: "+Z+" extension not supported.");return K}}}function UG(J,Q,$,Z){let K={},W=new WeakMap,X=new FinalizationRegistry((O)=>delete K[O]);function Y(O){U(O.target)}function U(O){if(O.index!==null)Q.remove(O.index);for(let D in O.attributes)Q.remove(O.attributes[D]);O.removeEventListener("dispose",Y),delete K[O.id],X.unregister(O);let M=W.get(O);if(M)Q.remove(M),W.delete(O);if(Z.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;$.memory.geometries--}function H(O,M){if(K[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),K[M.id]=new WeakRef(M),X.register(M,M.id,M),$.memory.geometries++,M}function q(O){let M=O.attributes;for(let D in M)Q.update(M[D],J.ARRAY_BUFFER)}function N(O){let M=O.index,D=O.attributes.position,E=0;if(D===void 0)return;let A=M!==null?M.count:D.count-1,P=new(D.count>=65535?bQ:yQ)(Math.ceil(A/3)*6,1),I=P.array;if(M!==null){let F=M.array;E=M.version;for(let R=0,_=0;R<A;R+=3){let j=F[R+0],T=F[R+1],f=F[R+2];I[_++]=j,I[_++]=T,I[_++]=T,I[_++]=f,I[_++]=f,I[_++]=j}}else{E=D.version;for(let F=0,R=0;F<A;F+=3){let _=F+0,j=F+1,T=F+2;I[R++]=_,I[R++]=j,I[R++]=j,I[R++]=T,I[R++]=T,I[R++]=_}}P.version=E;let V=W.get(O);if(V)Q.remove(V);W.set(O,P)}function G(O){let M=W.get(O);if(M){let D=O.index;if(D!==null){if(M.version<D.version)N(O)}}else N(O);return W.get(O)}function k(){for(let O in K){let M=K[O].deref();if(M!==void 0)U(M)}}return{get:H,update:q,getWireframeAttribute:G,dispose:k}}function HG(J,Q,$){let Z;function K(N){Z=N}let W,X;function Y(N){W=N.type,X=N.bytesPerElement}function U(N,G){J.drawElements(Z,G,W,N*X),$.update(G,Z,1)}function H(N,G,k){if(k===0)return;J.drawElementsInstanced(Z,G,W,N*X,k),$.update(G,Z,k)}function q(N,G,k){if(k===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,G,0,W,N,0,k);let M=0;for(let D=0;D<k;D++)M+=G[D];$.update(M,Z,1)}this.setMode=K,this.setIndex=Y,this.render=U,this.renderInstances=H,this.renderMultiDraw=q}function qG(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,X,Y){switch($.calls++,X){case J.TRIANGLES:$.triangles+=Y*(W/3);break;case J.LINES:$.lines+=Y*(W/2);break;case J.LINE_STRIP:$.lines+=Y*(W-1);break;case J.LINE_LOOP:$.lines+=Y*W;break;case J.POINTS:$.points+=Y*W;break;default:u0("WebGLInfo: Unknown draw mode:",X);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function GG(J,Q,$){let Z=new WeakMap,K=new T8;function W(X,Y,U){let H=X.morphTargetInfluences,q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=q!==void 0?q.length:0,G=Z.get(Y);if(G===void 0||G.count!==N){let _=function(){F.dispose(),Z.delete(Y),Y.removeEventListener("dispose",_)};if(G!==void 0)G.texture.dispose();let k=Y.morphAttributes.position!==void 0,O=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,D=Y.morphAttributes.position||[],E=Y.morphAttributes.normal||[],A=Y.morphAttributes.color||[],B=0;if(k===!0)B=1;if(O===!0)B=2;if(M===!0)B=3;let P=Y.attributes.position.count*B,I=1;if(P>Q.maxTextureSize)I=Math.ceil(P/Q.maxTextureSize),P=Q.maxTextureSize;let V=new Float32Array(P*I*4*N),F=new fQ(V,P,I,N);F.type=s9,F.needsUpdate=!0;let R=B*4;for(let j=0;j<N;j++){let T=D[j],f=E[j],h=A[j],v=P*I*4*j;for(let p=0;p<T.count;p++){let n=p*R;if(k===!0)K.fromBufferAttribute(T,p),V[v+n+0]=K.x,V[v+n+1]=K.y,V[v+n+2]=K.z,V[v+n+3]=0;if(O===!0)K.fromBufferAttribute(f,p),V[v+n+4]=K.x,V[v+n+5]=K.y,V[v+n+6]=K.z,V[v+n+7]=0;if(M===!0)K.fromBufferAttribute(h,p),V[v+n+8]=K.x,V[v+n+9]=K.y,V[v+n+10]=K.z,V[v+n+11]=h.itemSize===4?K.w:1}}G={count:N,texture:F,size:new o(P,I)},Z.set(Y,G),Y.addEventListener("dispose",_)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let k=0;for(let M=0;M<H.length;M++)k+=H[M];let O=Y.morphTargetsRelative?1:1-k;U.getUniforms().setValue(J,"morphTargetBaseInfluence",O),U.getUniforms().setValue(J,"morphTargetInfluences",H)}U.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),U.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:W}}function NG(J,Q,$,Z,K){let W=new WeakMap;function X(H){let q=K.render.frame,N=H.geometry,G=Q.get(H,N);if(W.get(G)!==q)Q.update(G),W.set(G,q);if(H.isInstancedMesh){if(H.hasEventListener("dispose",U)===!1)H.addEventListener("dispose",U);if(W.get(H)!==q){if($.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)$.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,q)}}if(H.isSkinnedMesh){let k=H.skeleton;if(W.get(k)!==q)k.update(),W.set(k,q)}return G}function Y(){W=new WeakMap}function U(H){let q=H.target;if(q.removeEventListener("dispose",U),Z.releaseStatesOfObject(q),$.remove(q.instanceMatrix),q.instanceColor!==null)$.remove(q.instanceColor)}return{update:X,dispose:Y}}var FG={[XZ]:"LINEAR_TONE_MAPPING",[YZ]:"REINHARD_TONE_MAPPING",[UZ]:"CINEON_TONE_MAPPING",[OJ]:"ACES_FILMIC_TONE_MAPPING",[qZ]:"AGX_TONE_MAPPING",[GZ]:"NEUTRAL_TONE_MAPPING",[HZ]:"CUSTOM_TONE_MAPPING"};function EG(J,Q,$,Z,K,W){let X=new P9(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,U=null,H=null,q=new h8;q.setAttribute("position",new F8([-1,3,0,-1,-1,0,3,-1,0],3)),q.setAttribute("uv",new F8([0,2,0,0,2,0],2));let N=new RK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new K0(q,N),k=new J$(-1,1,1,-1,0,1),O=null,M=null,D=!1,E,A=null,B=[],P=!1,I=performance.now();this.setSize=function(V,F){if(X.setSize(V,F),Y!==null)Y.setSize(V,F);if(U!==null)U.setSize(V,F);for(let R=0;R<B.length;R++){let _=B[R];if(_.setSize)_.setSize(V,F)}},this.setEffects=function(V){B=V,P=B.length>0&&B[0].isRenderPass===!0;let{width:F,height:R}=X;if(B.length>0&&Y===null)Y=new P9(F,R,{type:i9,depthBuffer:!1,stencilBuffer:!1}),U=new P9(F,R,{type:i9,depthBuffer:!1,stencilBuffer:!1});let _=K===!0&&B.some((j)=>j.needsDepthTexture===!0);if(_!==(X.depthTexture!==null)){if(_===!0&&H===null){if(H=new j7(F,R),W===!0)H.format=N7,H.type=o7}X.dispose(),X.depthTexture=_?H:null,X.resolveDepthBuffer=_,X.storeMultisampledDepthBuffer=_}for(let j=0;j<B.length;j++){let T=B[j];if(T.setSize)T.setSize(F,R);if(_&&T.needsDepthTexture===!0&&T.setDepthTexture)T.setDepthTexture(H)}},this.begin=function(V,F){if(D)return!1;if(V.toneMapping===n9&&B.length===0)return!1;if(A=F,F!==null){let{width:R,height:_}=F;if(X.width!==R||X.height!==_)this.setSize(R,_)}if(P===!1)V.setRenderTarget(X);return E=V.toneMapping,V.toneMapping=n9,!0},this.hasRenderPass=function(){return P},this.end=function(V){V.toneMapping=E,D=!0;let F=performance.now(),R=(F-I)/1000;I=F;let _=X,j=Y;for(let T=0;T<B.length;T++){let f=B[T];if(f.enabled===!1)continue;if(f.render(V,j,_,R),f.needsSwap!==!1)_=j,j=j===Y?U:Y}if(O!==V.outputColorSpace||M!==V.toneMapping){if(O=V.outputColorSpace,M=V.toneMapping,N.defines={},U8.getTransfer(O)===C8)N.defines.SRGB_TRANSFER="";let T=FG[M];if(T)N.defines[T]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=_.texture,V.setRenderTarget(A),V.render(G,k),A=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(X.dispose(),Y!==null)Y.dispose();if(U!==null)U.dispose();if(H!==null)H.dispose();q.dispose(),N.dispose()}}var u5=new r8,d5=new j7(1,1),l5=new dQ(1),c5=new fQ,n5=new UK,s5=new uQ,L5=[],z5=[],M5=new Float32Array(16),B5=new Float32Array(9),A5=new Float32Array(4);function u6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=L5[K];if(W===void 0)W=new Float32Array(K),L5[K]=W;if(Q!==0){Z.toArray(W,0);for(let X=1,Y=0;X!==Q;++X)Y+=$,J[X].toArray(W,Y)}return W}function d8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function l8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function U$(J,Q){let $=z5[Q];if($===void 0)$=new Int32Array(Q),z5[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function DG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function kG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(d8($,Q))return;J.uniform2fv(this.addr,Q),l8($,Q)}}function OG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(d8($,Q))return;J.uniform3fv(this.addr,Q),l8($,Q)}}function RG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(d8($,Q))return;J.uniform4fv(this.addr,Q),l8($,Q)}}function VG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(d8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),l8($,Q)}else{if(d8($,Z))return;A5.set(Z),J.uniformMatrix2fv(this.addr,!1,A5),l8($,Z)}}function LG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(d8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),l8($,Q)}else{if(d8($,Z))return;B5.set(Z),J.uniformMatrix3fv(this.addr,!1,B5),l8($,Z)}}function zG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(d8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),l8($,Q)}else{if(d8($,Z))return;M5.set(Z),J.uniformMatrix4fv(this.addr,!1,M5),l8($,Z)}}function MG(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function BG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(d8($,Q))return;J.uniform2iv(this.addr,Q),l8($,Q)}}function AG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(d8($,Q))return;J.uniform3iv(this.addr,Q),l8($,Q)}}function PG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(d8($,Q))return;J.uniform4iv(this.addr,Q),l8($,Q)}}function CG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function _G(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(d8($,Q))return;J.uniform2uiv(this.addr,Q),l8($,Q)}}function IG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(d8($,Q))return;J.uniform3uiv(this.addr,Q),l8($,Q)}}function wG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(d8($,Q))return;J.uniform4uiv(this.addr,Q),l8($,Q)}}function H$(J){if(J.version===0)J.compareFunction=JK,J.needsUpdate=!0;return J}function TG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=H$(d5);else W=u5;$.setTexture2D(Q||W,K)}function SG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||n5,K)}function jG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=H$(l5);else W=s5;$.setTextureCube(Q||W,K)}function vG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||c5,K)}function fG(J){switch(J){case 5126:return DG;case 35664:return kG;case 35665:return OG;case 35666:return RG;case 35674:return VG;case 35675:return LG;case 35676:return zG;case 5124:case 35670:return MG;case 35667:case 35671:return BG;case 35668:case 35672:return AG;case 35669:case 35673:return PG;case 5125:return CG;case 36294:return _G;case 36295:return IG;case 36296:return wG;case 35678:case 36198:case 36298:case 36306:case 35682:return TG;case 35679:case 36299:case 36307:return SG;case 35680:case 36300:case 36308:case 36293:return jG;case 36289:case 36303:case 36311:case 36292:return vG}}function yG(J,Q){J.uniform1fv(this.addr,Q)}function bG(J,Q){let $=u6(Q,this.size,2);J.uniform2fv(this.addr,$)}function hG(J,Q){let $=u6(Q,this.size,3);J.uniform3fv(this.addr,$)}function xG(J,Q){let $=u6(Q,this.size,4);J.uniform4fv(this.addr,$)}function gG(J,Q){let $=u6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function pG(J,Q){let $=u6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function mG(J,Q){let $=u6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function uG(J,Q){J.uniform1iv(this.addr,Q)}function dG(J,Q){J.uniform2iv(this.addr,Q)}function lG(J,Q){J.uniform3iv(this.addr,Q)}function cG(J,Q){J.uniform4iv(this.addr,Q)}function nG(J,Q){J.uniform1uiv(this.addr,Q)}function sG(J,Q){J.uniform2uiv(this.addr,Q)}function iG(J,Q){J.uniform3uiv(this.addr,Q)}function oG(J,Q){J.uniform4uiv(this.addr,Q)}function aG(J,Q,$){let Z=this.cache,K=Q.length,W=U$($,K);if(!d8(Z,W))J.uniform1iv(this.addr,W),l8(Z,W);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=H$(d5);else X=u5;for(let Y=0;Y!==K;++Y)$.setTexture2D(Q[Y]||X,W[Y])}function rG(J,Q,$){let Z=this.cache,K=Q.length,W=U$($,K);if(!d8(Z,W))J.uniform1iv(this.addr,W),l8(Z,W);for(let X=0;X!==K;++X)$.setTexture3D(Q[X]||n5,W[X])}function tG(J,Q,$){let Z=this.cache,K=Q.length,W=U$($,K);if(!d8(Z,W))J.uniform1iv(this.addr,W),l8(Z,W);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=H$(l5);else X=s5;for(let Y=0;Y!==K;++Y)$.setTextureCube(Q[Y]||X,W[Y])}function eG(J,Q,$){let Z=this.cache,K=Q.length,W=U$($,K);if(!d8(Z,W))J.uniform1iv(this.addr,W),l8(Z,W);for(let X=0;X!==K;++X)$.setTexture2DArray(Q[X]||c5,W[X])}function JN(J){switch(J){case 5126:return yG;case 35664:return bG;case 35665:return hG;case 35666:return xG;case 35674:return gG;case 35675:return pG;case 35676:return mG;case 5124:case 35670:return uG;case 35667:case 35671:return dG;case 35668:case 35672:return lG;case 35669:case 35673:return cG;case 5125:return nG;case 36294:return sG;case 36295:return iG;case 36296:return oG;case 35678:case 36198:case 36298:case 36306:case 35682:return aG;case 35679:case 36299:case 36307:return rG;case 35680:case 36300:case 36308:case 36293:return tG;case 36289:case 36303:case 36311:case 36292:return eG}}class i5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=fG(Q.type)}}class o5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=JN(Q.type)}}class a5{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let X=Z[K];X.setValue(J,Q[X.id],$)}}}var yK=/(\w+)(\])?(\[|\.)?/g;function P5(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function QN(J,Q,$){let Z=J.name,K=Z.length;yK.lastIndex=0;while(!0){let W=yK.exec(Z),X=yK.lastIndex,Y=W[1],U=W[2]==="]",H=W[3];if(U)Y=Y|0;if(H===void 0||H==="["&&X+2===K){P5($,H===void 0?new i5(Y,J,Q):new o5(Y,J,Q));break}else{let N=$.map[Y];if(N===void 0)N=new a5(Y),P5($,N);$=N}}}class hJ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let X=J.getActiveUniform(Q,W),Y=J.getUniformLocation(Q,X.name);QN(X,Y,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let X=Q[K],Y=$[X.id];if(Y.needsUpdate!==!1)X.setValue(J,Y.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function C5(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var $N=37297,ZN=0;function KN(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let X=K;X<W;X++){let Y=X+1;Z.push(`${Y===Q?">":" "} ${Y}: ${$[X]}`)}return Z.join(`
`)}var _5=new o0;function WN(J){U8._getMatrix(_5,U8.workingColorSpace,J);let Q=`mat3( ${_5.elements.map(($)=>$.toFixed(4))} )`;switch(U8.getTransfer(J)){case rZ:return[Q,"LinearTransferOETF"];case C8:return[Q,"sRGBTransferOETF"];default:return l0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function I5(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let X=/ERROR: 0:(\d+)/.exec(W);if(X){let Y=parseInt(X[1]);return $.toUpperCase()+`

`+W+`

`+KN(J.getShaderSource(Q),Y)}else return W}function XN(J,Q){let $=WN(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var YN={[XZ]:"Linear",[YZ]:"Reinhard",[UZ]:"Cineon",[OJ]:"ACESFilmic",[qZ]:"AgX",[GZ]:"Neutral",[HZ]:"Custom"};function UN(J,Q){let $=YN[Q];if($===void 0)return l0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var W$=new w;function HN(){U8.getLuminanceCoefficients(W$);let J=W$.x.toFixed(4),Q=W$.y.toFixed(4),$=W$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function qN(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bJ).join(`
`)}function GN(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function NN(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),X=W.name,Y=1;if(W.type===J.FLOAT_MAT2)Y=2;if(W.type===J.FLOAT_MAT3)Y=3;if(W.type===J.FLOAT_MAT4)Y=4;$[X]={type:W.type,location:J.getAttribLocation(Q,X),locationSize:Y}}return $}function bJ(J){return J!==""}function w5(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function T5(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var FN=/^[ \t]*#include +<([\w\d./]+)>/gm;function hK(J){return J.replace(FN,EN)}function EN(J,Q){let $=Q8[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return hK($)}var DN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S5(J){return J.replace(DN,kN)}function kN(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function j5(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var ON={[DJ]:"SHADOWMAP_TYPE_PCF",[T6]:"SHADOWMAP_TYPE_VSM"};function RN(J){return ON[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var VN={[C7]:"ENVMAP_MODE_REFRACTION"};function LN(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return VN[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zN={[fX]:"ENVMAP_BLENDING_MULTIPLY",[yX]:"ENVMAP_BLENDING_MIX",[bX]:"ENVMAP_BLENDING_ADD"};function MN(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return zN[J.combine]||"ENVMAP_BLENDING_NONE"}function BN(J,Q,$,Z){let K=J.getContext(),W=$.defines,X=$.vertexShader,Y=$.fragmentShader,U=RN($),H=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",q=LN($),N=MN($),G=qN($),k=GN(W),O=K.createProgram(),M,D,E=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,k].filter(bJ).join(`
`),M.length>0)M+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,k].filter(bJ).join(`
`),D.length>0)D+=`
`}else M=[j5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,k,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(bJ).join(`
`),D=[j5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,k,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+H:"",$.envMap?"#define "+q:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==n9?"#define TONE_MAPPING":"",$.toneMapping!==n9?Q8.tonemapping_pars_fragment:"",$.toneMapping!==n9?UN("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",Q8.colorspace_pars_fragment,XN("linearToOutputTexel",$.outputColorSpace),HN(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(bJ).join(`
`);if(X=hK(X),X=w5(X,$),X=T5(X,$),Y=hK(Y),Y=w5(Y,$),Y=T5(Y,$),X=S5(X),Y=S5(Y),$.isRawShaderMaterial!==!0)E=`#version 300 es
`,M=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,D=["#define varying in",$.glslVersion===QK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===QK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let A=E+M+X,B=E+D+Y,P=C5(K,K.VERTEX_SHADER,A),I=C5(K,K.FRAGMENT_SHADER,B);if(K.attachShader(O,P),K.attachShader(O,I),$.index0AttributeName!==void 0)K.bindAttribLocation(O,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(O,0,"position");K.linkProgram(O);function V(j){if(J.debug.checkShaderErrors){let T=K.getProgramInfoLog(O)||"",f=K.getShaderInfoLog(P)||"",h=K.getShaderInfoLog(I)||"",v=T.trim(),p=f.trim(),n=h.trim(),x=!0,s=!0;if(K.getProgramParameter(O,K.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,O,P,I);else{let l=I5(K,P,"vertex"),a=I5(K,I,"fragment");u0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(O,K.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+v+`
`+l+`
`+a)}else if(v!=="")l0("WebGLProgram: Program Info Log:",v);else if(p===""||n==="")s=!1;if(s)j.diagnostics={runnable:x,programLog:v,vertexShader:{log:p,prefix:M},fragmentShader:{log:n,prefix:D}}}K.deleteShader(P),K.deleteShader(I),F=new hJ(K,O),R=NN(K,O)}let F;this.getUniforms=function(){if(F===void 0)V(this);return F};let R;this.getAttributes=function(){if(R===void 0)V(this);return R};let _=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=K.getProgramParameter(O,$N);return _},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(O),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=ZN++,this.cacheKey=Q,this.usedTimes=1,this.program=O,this.vertexShader=P,this.fragmentShader=I,this}var AN=0;class r5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new t5(J),Q.set(J,$);return $}}class t5{constructor(J){this.id=AN++,this.code=J,this.usedTimes=0}}function PN(J){return J===r7||J===SQ||J===jQ}function CN(J,Q,$,Z,K,W){let X=new AJ,Y=new r5,U=new Set,H=[],q=new Map,N=Z.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function k(F){if(U.add(F),F===0)return"uv";return`uv${F}`}function O(F,R,_,j,T,f){let h=j.fog,v=T.geometry,p=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?j.environment:null,n=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,x=Q.get(F.envMap||p,n),s=G[F.type],l=Z.precision;if(F.precision!==null){if(l=Z.getMaxPrecision(F.precision),l!==F.precision)l0("WebGLProgram.getParameters:",F.precision,"not supported, using",l,"instead.")}let a=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,I0=a!==void 0?a.length:0,B0=0;if(v.morphAttributes.position!==void 0)B0=1;if(v.morphAttributes.normal!==void 0)B0=2;if(v.morphAttributes.color!==void 0)B0=3;let e,W0,S0,x0;if(s){let V0=t9[s];e=V0.vertexShader,W0=V0.fragmentShader}else{e=F.vertexShader,W0=F.fragmentShader;let V0=Y.getVertexShaderStage(F),K8=Y.getFragmentShaderStage(F);Y.update(F,V0,K8),S0=V0.id,x0=K8.id}let h0=J.getRenderTarget(),A0=J.state.buffers.depth.getReversed(),N8=T.isInstancedMesh===!0,J8=T.isBatchedMesh===!0,d0=!!F.map,q8=!!F.matcap,Q0=!!x,H0=Q0&&x.isPMREMTexture===!0,G0=!!F.aoMap,P0=!!F.lightMap,C0=!!F.bumpMap&&F.wireframe===!1,g0=!!F.normalMap,b0=!!F.displacementMap,W8=!!F.emissiveMap,Z8=!!F.metalnessMap,O8=!!F.roughnessMap,b=F.anisotropy>0,p8=F.clearcoat>0,a0=F.diffuseRoughness>0,f8=F.dispersion>0,E0=F.retroreflectivity>0,z8=F.iridescence>0,c0=F.sheen>0,s0=F.transmission>0,m8=b&&!!F.anisotropyMap,C=p8&&!!F.clearcoatMap,L=p8&&!!F.clearcoatNormalMap,m=p8&&!!F.clearcoatRoughnessMap,Z0=a0&&!!F.diffuseRoughnessMap,J0=z8&&!!F.iridescenceMap,q0=z8&&!!F.iridescenceThicknessMap,D0=c0&&!!F.sheenColorMap,i=c0&&!!F.sheenRoughnessMap,t=!!F.specularMap,F0=!!F.specularColorMap,p0=!!F.specularIntensityMap,S=s0&&!!F.transmissionMap,r=s0&&!!F.thicknessMap,$0=!!F.gradientMap,Y0=!!F.alphaMap,R0=F.alphaTest>0,z0=!!F.alphaHash,_0=!!F.extensions,N0=n9;if(F.toneMapped){if(h0===null||h0.isXRRenderTarget===!0)N0=J.toneMapping}let e0=H0?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,y0={shaderID:s,shaderType:F.type,shaderName:F.name,vertexShader:e,fragmentShader:W0,defines:F.defines,customVertexShaderID:S0,customFragmentShaderID:x0,isRawShaderMaterial:F.isRawShaderMaterial===!0,glslVersion:F.glslVersion,precision:l,batching:J8,batchingColor:J8&&T._colorsTexture!==null,instancing:N8,instancingColor:N8&&T.instanceColor!==null,instancingMorph:N8&&T.morphTexture!==null,outputColorSpace:h0===null?J.outputColorSpace:h0.isXRRenderTarget===!0?h0.texture.colorSpace:U8.workingColorSpace,alphaToCoverage:!!F.alphaToCoverage,map:d0,matcap:q8,envMap:Q0,envMapMode:Q0&&x.mapping,envMapPMREM:H0,envMapMaxLod:H0?e0.length-1:null,envMapSize:H0?e0[0].width:null,aoMap:G0,lightMap:P0,bumpMap:C0,normalMap:g0,displacementMap:b0,emissiveMap:W8,normalMapObjectSpace:g0&&F.normalMapType===nX,normalMapTangentSpace:g0&&F.normalMapType===oZ,packedNormalMap:g0&&F.normalMapType===oZ&&PN(F.normalMap.format),metalnessMap:Z8,roughnessMap:O8,anisotropy:b,anisotropyMap:m8,clearcoat:p8,clearcoatMap:C,clearcoatNormalMap:L,clearcoatRoughnessMap:m,diffuseRoughness:a0,diffuseRoughnessMap:Z0,dispersion:f8,retroreflection:E0,iridescence:z8,iridescenceMap:J0,iridescenceThicknessMap:q0,sheen:c0,sheenColorMap:D0,sheenRoughnessMap:i,specularMap:t,specularColorMap:F0,specularIntensityMap:p0,transmission:s0,transmissionMap:S,thicknessMap:r,gradientMap:$0,opaque:F.transparent===!1&&F.blending===kJ&&F.alphaToCoverage===!1,alphaMap:Y0,alphaTest:R0,alphaHash:z0,combine:F.combine,mapUv:d0&&k(F.map.channel),aoMapUv:G0&&k(F.aoMap.channel),lightMapUv:P0&&k(F.lightMap.channel),bumpMapUv:C0&&k(F.bumpMap.channel),normalMapUv:g0&&k(F.normalMap.channel),displacementMapUv:b0&&k(F.displacementMap.channel),emissiveMapUv:W8&&k(F.emissiveMap.channel),metalnessMapUv:Z8&&k(F.metalnessMap.channel),roughnessMapUv:O8&&k(F.roughnessMap.channel),anisotropyMapUv:m8&&k(F.anisotropyMap.channel),clearcoatMapUv:C&&k(F.clearcoatMap.channel),clearcoatNormalMapUv:L&&k(F.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:m&&k(F.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z0&&k(F.diffuseRoughnessMap.channel),iridescenceMapUv:J0&&k(F.iridescenceMap.channel),iridescenceThicknessMapUv:q0&&k(F.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&k(F.sheenColorMap.channel),sheenRoughnessMapUv:i&&k(F.sheenRoughnessMap.channel),specularMapUv:t&&k(F.specularMap.channel),specularColorMapUv:F0&&k(F.specularColorMap.channel),specularIntensityMapUv:p0&&k(F.specularIntensityMap.channel),transmissionMapUv:S&&k(F.transmissionMap.channel),thicknessMapUv:r&&k(F.thicknessMap.channel),alphaMapUv:Y0&&k(F.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(g0||b),vertexNormals:!!v.attributes.normal,vertexColors:F.vertexColors,vertexAlphas:F.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!v.attributes.uv&&(d0||Y0),fog:!!h,useFog:F.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:F.wireframe===!1&&(F.flatShading===!0||v.attributes.normal===void 0&&g0===!1&&(F.isMeshLambertMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isMeshPhysicalMaterial)),sizeAttenuation:F.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:A0,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:I0,morphTextureStride:B0,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:f.filter((V0)=>V0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:F.dithering,shadowMapEnabled:J.shadowMap.enabled&&_.length>0,shadowMapType:J.shadowMap.type,toneMapping:N0,decodeVideoTexture:d0&&F.map.isVideoTexture===!0&&U8.getTransfer(F.map.colorSpace)===C8,decodeVideoTextureEmissive:W8&&F.emissiveMap.isVideoTexture===!0&&U8.getTransfer(F.emissiveMap.colorSpace)===C8,premultipliedAlpha:F.premultipliedAlpha,doubleSided:F.side===U9,flipSided:F.side===$9,useDepthPacking:F.depthPacking>=0,depthPacking:F.depthPacking||0,index0AttributeName:F.index0AttributeName,extensionClipCullDistance:_0&&F.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_0&&F.extensions.multiDraw===!0||J8)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:F.customProgramCacheKey()};return y0.vertexUv1s=U.has(1),y0.vertexUv2s=U.has(2),y0.vertexUv3s=U.has(3),U.clear(),y0}function M(F){let R=[];if(F.shaderID)R.push(F.shaderID);else R.push(F.customVertexShaderID),R.push(F.customFragmentShaderID);if(F.defines!==void 0)for(let _ in F.defines)R.push(_),R.push(F.defines[_]);if(F.isRawShaderMaterial===!1)D(R,F),E(R,F);return R.push(F.customProgramCacheKey),R.join()}function D(F,R){F.push(R.precision),F.push(R.outputColorSpace),F.push(R.envMapMode),F.push(R.envMapPMREM),F.push(R.envMapMaxLod),F.push(R.envMapSize),F.push(R.mapUv),F.push(R.alphaMapUv),F.push(R.lightMapUv),F.push(R.aoMapUv),F.push(R.bumpMapUv),F.push(R.normalMapUv),F.push(R.displacementMapUv),F.push(R.emissiveMapUv),F.push(R.metalnessMapUv),F.push(R.roughnessMapUv),F.push(R.anisotropyMapUv),F.push(R.clearcoatMapUv),F.push(R.clearcoatNormalMapUv),F.push(R.clearcoatRoughnessMapUv),F.push(R.diffuseRoughnessMapUv),F.push(R.iridescenceMapUv),F.push(R.iridescenceThicknessMapUv),F.push(R.sheenColorMapUv),F.push(R.sheenRoughnessMapUv),F.push(R.specularMapUv),F.push(R.specularColorMapUv),F.push(R.specularIntensityMapUv),F.push(R.transmissionMapUv),F.push(R.thicknessMapUv),F.push(R.combine),F.push(R.fogExp2),F.push(R.sizeAttenuation),F.push(R.morphTargetsCount),F.push(R.numSunLights),F.push(R.numDirLights),F.push(R.numPointLights),F.push(R.numSpotLights),F.push(R.numSpotLightMaps),F.push(R.numHemiLights),F.push(R.numRectAreaLights),F.push(R.numSunLightShadows),F.push(R.numDirLightShadows),F.push(R.numPointLightShadows),F.push(R.numSpotLightShadows),F.push(R.numSpotLightShadowsWithMaps),F.push(R.numLightProbeGrids),F.push(R.shadowMapType),F.push(R.toneMapping),F.push(R.numClippingPlanes),F.push(R.numClipIntersection),F.push(R.depthPacking)}function E(F,R){if(X.disableAll(),R.instancing)X.enable(0);if(R.instancingColor)X.enable(1);if(R.instancingMorph)X.enable(2);if(R.matcap)X.enable(3);if(R.envMap)X.enable(4);if(R.normalMapObjectSpace)X.enable(5);if(R.normalMapTangentSpace)X.enable(6);if(R.clearcoat)X.enable(7);if(R.iridescence)X.enable(8);if(R.alphaTest)X.enable(9);if(R.vertexColors)X.enable(10);if(R.vertexAlphas)X.enable(11);if(R.vertexUv1s)X.enable(12);if(R.vertexUv2s)X.enable(13);if(R.vertexUv3s)X.enable(14);if(R.vertexTangents)X.enable(15);if(R.anisotropy)X.enable(16);if(R.alphaHash)X.enable(17);if(R.batching)X.enable(18);if(R.dispersion)X.enable(19);if(R.retroreflection)X.enable(24);if(R.diffuseRoughness)X.enable(25);if(R.batchingColor)X.enable(20);if(R.gradientMap)X.enable(21);if(R.packedNormalMap)X.enable(22);if(R.vertexNormals)X.enable(23);if(F.push(X.mask),X.disableAll(),R.fog)X.enable(0);if(R.useFog)X.enable(1);if(R.flatShading)X.enable(2);if(R.logarithmicDepthBuffer)X.enable(3);if(R.reversedDepthBuffer)X.enable(4);if(R.skinning)X.enable(5);if(R.morphTargets)X.enable(6);if(R.morphNormals)X.enable(7);if(R.morphColors)X.enable(8);if(R.premultipliedAlpha)X.enable(9);if(R.shadowMapEnabled)X.enable(10);if(R.doubleSided)X.enable(11);if(R.flipSided)X.enable(12);if(R.useDepthPacking)X.enable(13);if(R.dithering)X.enable(14);if(R.transmission)X.enable(15);if(R.sheen)X.enable(16);if(R.opaque)X.enable(17);if(R.pointsUvs)X.enable(18);if(R.decodeVideoTexture)X.enable(19);if(R.decodeVideoTextureEmissive)X.enable(20);if(R.alphaToCoverage)X.enable(21);if(R.numLightProbeGrids>0)X.enable(22);if(R.hasPositionAttribute)X.enable(23);F.push(X.mask)}function A(F){let R=G[F.type],_;if(R){let j=t9[R];_=H5.clone(j.uniforms)}else _=F.uniforms;return _}function B(F,R){let _=q.get(R);if(_!==void 0)++_.usedTimes;else _=new BN(J,R,F,K),H.push(_),q.set(R,_);return _}function P(F){if(--F.usedTimes===0){let R=H.indexOf(F);H[R]=H[H.length-1],H.pop(),q.delete(F.cacheKey),F.destroy()}}function I(F){Y.remove(F)}function V(){Y.dispose()}return{getParameters:O,getProgramCacheKey:M,getUniforms:A,acquireProgram:B,releaseProgram:P,releaseShaderCache:I,programs:H,dispose:V}}function _N(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let Y=J.get(X);if(Y===void 0)Y={},J.set(X,Y);return Y}function Z(X){J.delete(X)}function K(X,Y,U){J.get(X)[Y]=U}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function IN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function v5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function f5(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function X(G){let k=0;if(G.isInstancedMesh)k+=2;if(G.isSkinnedMesh)k+=1;return k}function Y(G,k,O,M,D,E){let A=J[Q];if(A===void 0)A={id:G.id,object:G,geometry:k,material:O,materialVariant:X(G),groupOrder:M,renderOrder:G.renderOrder,z:D,group:E},J[Q]=A;else A.id=G.id,A.object=G,A.geometry=k,A.material=O,A.materialVariant=X(G),A.groupOrder=M,A.renderOrder=G.renderOrder,A.z=D,A.group=E;return Q++,A}function U(G,k,O,M,D,E,A){if(A.reversedDepth===!0)D=-D;let B=Y(G,k,O,M,D,E);if(O.transmission>0)Z.push(B);else if(O.transparent===!0)K.push(B);else $.push(B)}function H(G,k,O,M,D,E){let A=Y(G,k,O,M,D,E);if(O.transmission>0)Z.unshift(A);else if(O.transparent===!0)K.unshift(A);else $.unshift(A)}function q(G,k){if($.length>1)$.sort(G||IN);if(Z.length>1)Z.sort(k||v5);if(K.length>1)K.sort(k||v5)}function N(){for(let G=Q,k=J.length;G<k;G++){let O=J[G];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:U,unshift:H,finish:N,sort:q}}function wN(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),X;if(W===void 0)X=new f5,J.set(Z,[X]);else if(K>=W.length)X=new f5,W.push(X);else X=W[K];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function TN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new w,color:new i0};break;case"SpotLight":$={position:new w,direction:new w,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new w,color:new i0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new w,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":$={color:new i0,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Q.id]=$,$}}}function SN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var jN=0;function vN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function fN(J){let Q=new TN,$=SN(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new w,W=new V8,X=new V8;function Y(H){let q=0,N=0,G=0,k=0,O=0,M=0,D=0,E=0,A=0,B=0,P=0,I=0,V=0,F=0,R=0,_=0;H.sort(vN);for(let T=0,f=H.length;T<f;T++){let h=H[T],v=h.color,p=h.intensity,n=h.distance,x=null;if(h.shadow&&h.shadow.map)if(h.shadow.map.texture.format===r7)x=h.shadow.map.texture;else x=h.shadow.map.depthTexture||h.shadow.map.texture;if(h.isAmbientLight)q+=v.r*p,N+=v.g*p,G+=v.b*p;else if(h.isSunLight){let s=Q.get(h);if(s.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let l=h.shadow,a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize.copy(l.mapSize).multiply(l.getFrameExtents()),Z.sunShadow[O]=a,Z.sunShadowMap[O]=x;let I0=l.getViewportCount();for(let B0=0;B0<I0;B0++)Z.sunShadowMatrix[M+B0]=l.getMatrix(B0),Z.sunShadowCascade[M+B0]=l._cascadeData[B0];M+=I0,O++}Z.sun[k]=s,k++}else if(h.isDirectionalLight){let s=Q.get(h);if(s.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let l=h.shadow,a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize=l.mapSize,Z.directionalShadow[D]=a,Z.directionalShadowMap[D]=x,Z.directionalShadowMatrix[D]=h.shadow.matrix,I++}Z.directional[D]=s,D++}else if(h.isSpotLight){let s=Q.get(h);s.position.setFromMatrixPosition(h.matrixWorld),s.color.copy(v).multiplyScalar(p),s.distance=n,s.coneCos=Math.cos(h.angle),s.penumbraCos=Math.cos(h.angle*(1-h.penumbra)),s.decay=h.decay,Z.spot[A]=s;let l=h.shadow;if(h.map){if(Z.spotLightMap[R]=h.map,R++,l.updateMatrices(h),h.castShadow)_++}if(Z.spotLightMatrix[A]=l.matrix,h.castShadow){let a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize=l.mapSize,Z.spotShadow[A]=a,Z.spotShadowMap[A]=x,F++}A++}else if(h.isRectAreaLight){let s=Q.get(h);s.color.copy(v).multiplyScalar(p),s.halfWidth.set(h.width*0.5,0,0),s.halfHeight.set(0,h.height*0.5,0),Z.rectArea[B]=s,B++}else if(h.isPointLight){let s=Q.get(h);if(s.color.copy(h.color).multiplyScalar(h.intensity),s.distance=h.distance,s.decay=h.decay,h.castShadow){let l=h.shadow,a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize=l.mapSize,a.shadowCameraNear=l.camera.near,a.shadowCameraFar=l.camera.far,Z.pointShadow[E]=a,Z.pointShadowMap[E]=x,Z.pointShadowMatrix[E]=h.shadow.matrix,V++}Z.point[E]=s,E++}else if(h.isHemisphereLight){let s=Q.get(h);s.skyColor.copy(h.color).multiplyScalar(p),s.groundColor.copy(h.groundColor).multiplyScalar(p),Z.hemi[P]=s,P++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=L0.LTC_FLOAT_1,Z.rectAreaLTC2=L0.LTC_FLOAT_2;else Z.rectAreaLTC1=L0.LTC_HALF_1,Z.rectAreaLTC2=L0.LTC_HALF_2;Z.ambient[0]=q,Z.ambient[1]=N,Z.ambient[2]=G;let j=Z.hash;if(j.sunLength!==k||j.directionalLength!==D||j.pointLength!==E||j.spotLength!==A||j.rectAreaLength!==B||j.hemiLength!==P||j.numSunShadows!==O||j.numDirectionalShadows!==I||j.numPointShadows!==V||j.numSpotShadows!==F||j.numSpotMaps!==R)Z.sun.length=k,Z.directional.length=D,Z.spot.length=A,Z.rectArea.length=B,Z.point.length=E,Z.hemi.length=P,Z.sunShadow.length=O,Z.sunShadowMap.length=O,Z.sunShadowMatrix.length=M,Z.sunShadowCascade.length=M,Z.directionalShadow.length=I,Z.directionalShadowMap.length=I,Z.directionalShadowMatrix.length=I,Z.pointShadow.length=V,Z.pointShadowMap.length=V,Z.pointShadowMatrix.length=V,Z.spotShadow.length=F,Z.spotShadowMap.length=F,Z.spotLightMatrix.length=F+R-_,Z.spotLightMap.length=R,Z.numSpotLightShadowsWithMaps=_,j.sunLength=k,j.directionalLength=D,j.pointLength=E,j.spotLength=A,j.rectAreaLength=B,j.hemiLength=P,j.numSunShadows=O,j.numDirectionalShadows=I,j.numPointShadows=V,j.numSpotShadows=F,j.numSpotMaps=R,Z.version=jN++}function U(H,q){let N=0,G=0,k=0,O=0,M=0,D=0,E=q.matrixWorldInverse;for(let A=0,B=H.length;A<B;A++){let P=H[A];if(P.isSunLight){let I=Z.sun[N];I.direction.setFromMatrixPosition(P.matrixWorld),I.direction.transformDirection(E),N++}else if(P.isDirectionalLight){let I=Z.directional[G];I.direction.setFromMatrixPosition(P.matrixWorld),K.setFromMatrixPosition(P.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(E),G++}else if(P.isSpotLight){let I=Z.spot[O];I.position.setFromMatrixPosition(P.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(P.matrixWorld),K.setFromMatrixPosition(P.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(E),O++}else if(P.isRectAreaLight){let I=Z.rectArea[M];I.position.setFromMatrixPosition(P.matrixWorld),I.position.applyMatrix4(E),X.identity(),W.copy(P.matrixWorld),W.premultiply(E),X.extractRotation(W),I.halfWidth.set(P.width*0.5,0,0),I.halfHeight.set(0,P.height*0.5,0),I.halfWidth.applyMatrix4(X),I.halfHeight.applyMatrix4(X),M++}else if(P.isPointLight){let I=Z.point[k];I.position.setFromMatrixPosition(P.matrixWorld),I.position.applyMatrix4(E),k++}else if(P.isHemisphereLight){let I=Z.hemi[D];I.direction.setFromMatrixPosition(P.matrixWorld),I.direction.transformDirection(E),D++}}}return{setup:Y,setupView:U,state:Z}}function y5(J){let Q=new fN(J),$=[],Z=[],K=[];function W(N){q.camera=N,$.length=0,Z.length=0,K.length=0}function X(N){if(N.isLightProbeGrid)K.push(N);else $.push(N)}function Y(N){Z.push(N)}function U(){Q.setup($),K.sort((N,G)=>N.priority-G.priority||N.id-G.id)}function H(N){Q.setupView($,N)}let q={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:q,setupLights:U,setupLightsView:H,pushLight:X,pushShadow:Y}}function yN(J){let Q=new WeakMap;function $(K,W=0){let X=Q.get(K),Y;if(X===void 0)Y=new y5(J),Q.set(K,[Y]);else if(W>=X.length)Y=new y5(J),X.push(Y);else Y=X[W];return Y}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var bN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hN=`uniform sampler2D shadow_pass;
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
}`,xN=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],gN=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],b5=new V8,yJ=new w,bK=new w;function pN(J,Q,$){let Z=new c7,K=new o,W=new o,X=new T8,Y=new VK,U=new LK,H={},q=$.maxTextureSize,N={[S6]:$9,[$9]:S6,[U9]:U9},G=new D7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new o},radius:{value:4}},vertexShader:bN,fragmentShader:hN}),k=G.clone();k.defines.HORIZONTAL_PASS=1;let O=new h8;O.setAttribute("position",new q9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new K0(O,G),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=DJ;let E=this.type;this.render=function(V,F,R){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(V.length===0)return;if(this.type===AQ)l0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=DJ;let _=J.getRenderTarget(),j=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),f=J.state;if(f.setBlending(s7),f.buffers.depth.getReversed()===!0)f.buffers.color.setClear(0,0,0,0);else f.buffers.color.setClear(1,1,1,1);f.buffers.depth.setTest(!0),f.setScissorTest(!1);let h=E!==this.type;if(h)F.traverse(function(v){if(v.material)if(Array.isArray(v.material))v.material.forEach((p)=>p.needsUpdate=!0);else v.material.needsUpdate=!0});for(let v=0,p=V.length;v<p;v++){let n=V[v],x=n.shadow;if(x===void 0){l0("WebGLShadowMap:",n,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;K.copy(x.mapSize);let s=x.getFrameExtents();if(K.multiply(s),W.copy(x.mapSize),K.x>q||K.y>q){if(K.x>q)W.x=Math.floor(q/s.x),K.x=W.x*s.x,x.mapSize.x=W.x;if(K.y>q)W.y=Math.floor(q/s.y),K.y=W.y*s.y,x.mapSize.y=W.y}let l=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=l,x.map===null||h===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===T6){if(n.isPointLight){l0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new P9(K.x,K.y,{format:r7,type:i9,minFilter:B9,magFilter:B9,generateMipmaps:!1}),x.map.texture.name=n.name+".shadowMap",x.map.depthTexture=new j7(K.x,K.y,s9),x.map.depthTexture.name=n.name+".shadowMapDepth",x.map.depthTexture.format=a7,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=O9,x.map.depthTexture.magFilter=O9}else{if(n.isPointLight)x.map=new Y$(K.x),x.map.depthTexture=new dQ(K.x,_7);else x.map=new P9(K.x,K.y),x.map.depthTexture=new j7(K.x,K.y,_7);if(x.map.depthTexture.name=n.name+".shadowMap",x.map.depthTexture.format=a7,this.type===DJ)x.map.depthTexture.compareFunction=l?eZ:tZ,x.map.depthTexture.minFilter=B9,x.map.depthTexture.magFilter=B9;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=O9,x.map.depthTexture.magFilter=O9}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==K.x||x.map.height!==K.y))x.map.setSize(K.x,K.y);let a=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(n.isPointLight!==!0)x.updateMatrices(n,R);let I0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:R.layers;for(let B0=0;B0<a;B0++){let e=x.getCamera(B0);if(n.isPointLight){let{camera:W0,matrix:S0}=x,x0=n.distance||W0.far;if(x0!==W0.far)W0.far=x0,W0.updateProjectionMatrix();yJ.setFromMatrixPosition(n.matrixWorld),W0.position.copy(yJ),bK.copy(W0.position),bK.add(xN[B0]),W0.up.copy(gN[B0]),W0.lookAt(bK),W0.updateMatrixWorld(),S0.makeTranslation(-yJ.x,-yJ.y,-yJ.z),b5.multiplyMatrices(W0.projectionMatrix,W0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(b5,W0.coordinateSystem,W0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,B0),J.clear();else{if(B0===0)J.setRenderTarget(x.map),J.clear();let W0=x.getViewport(B0);X.set(W.x*W0.x,W.y*W0.y,W.x*W0.z,W.y*W0.w),f.viewport(X)}Z=x.getFrustum(B0),P(F,R,e,n,I0,this.type)}if(x.isPointLightShadow!==!0&&this.type===T6)A(x,R);x.needsUpdate=!1}E=this.type,D.needsUpdate=!1,J.setRenderTarget(_,j,T)};function A(V,F){let R=Q.update(M);if(G.defines.VSM_SAMPLES!==V.blurSamples)G.defines.VSM_SAMPLES=V.blurSamples,k.defines.VSM_SAMPLES=V.blurSamples,G.needsUpdate=!0,k.needsUpdate=!0;if(V.mapPass===null)V.mapPass=new P9(K.x,K.y,{format:r7,type:i9});else if(V.mapPass.width!==V.map.width||V.mapPass.height!==V.map.height)V.mapPass.setSize(V.map.width,V.map.height);G.uniforms.shadow_pass.value=V.map.depthTexture,G.uniforms.resolution.value.set(V.map.width,V.map.height),G.uniforms.radius.value=V.radius,J.setRenderTarget(V.mapPass),J.clear(),J.renderBufferDirect(F,null,R,G,M,null),k.uniforms.shadow_pass.value=V.mapPass.texture,k.uniforms.resolution.value.set(V.map.width,V.map.height),k.uniforms.radius.value=V.radius,J.setRenderTarget(V.map),J.clear(),J.renderBufferDirect(F,null,R,k,M,null)}function B(V,F,R,_){let j=null,T=R.isPointLight===!0?V.customDistanceMaterial:V.customDepthMaterial;if(T!==void 0)j=T;else if(j=R.isPointLight===!0?U:Y,J.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let f=j.uuid,h=F.uuid,v=H[f];if(v===void 0)v={},H[f]=v;let p=v[h];if(p===void 0)p=j.clone(),v[h]=p,F.addEventListener("dispose",I);j=p}if(j.visible=F.visible,j.wireframe=F.wireframe,_===T6)j.side=F.shadowSide!==null?F.shadowSide:F.side;else j.side=F.shadowSide!==null?F.shadowSide:N[F.side];if(j.alphaMap=F.alphaMap,j.alphaTest=F.alphaToCoverage===!0?0.5:F.alphaTest,j.map=F.map,j.clipShadows=F.clipShadows,j.clippingPlanes=F.clippingPlanes,j.clipIntersection=F.clipIntersection,j.displacementMap=F.displacementMap,j.displacementScale=F.displacementScale,j.displacementBias=F.displacementBias,j.wireframeLinewidth=F.wireframeLinewidth,j.linewidth=F.linewidth,R.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let f=J.properties.get(j);f.light=R}return j}function P(V,F,R,_,j,T){if(V.visible===!1)return;if(V.layers.test(j)&&(V.isMesh||V.isLine||V.isPoints)){if((V.castShadow||V.receiveShadow&&T===T6)&&(!V.frustumCulled||V.intersectsFrustum(Z))){V.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,V.matrixWorld);let v=Q.update(V),p=V.material;if(Array.isArray(p)){let n=v.groups;for(let x=0,s=n.length;x<s;x++){let l=n[x],a=p[l.materialIndex];if(a&&a.visible){let I0=B(V,a,_,T);V.onBeforeShadow(J,V,F,R,v,I0,l),J.renderBufferDirect(R,null,v,I0,V,l),V.onAfterShadow(J,V,F,R,v,I0,l)}}}else if(p.visible){let n=B(V,p,_,T);V.onBeforeShadow(J,V,F,R,v,n,null),J.renderBufferDirect(R,null,v,n,V,null),V.onAfterShadow(J,V,F,R,v,n,null)}}}let h=V.children;for(let v=0,p=h.length;v<p;v++)P(h[v],F,R,_,j,T)}function I(V){V.target.removeEventListener("dispose",I);for(let R in H){let _=H[R],j=V.target.uuid;if(j in _)_[j].dispose(),delete _[j]}}}function mN(J,Q){function $(){let S=!1,r=new T8,$0=null,Y0=new T8(0,0,0,0);return{setMask:function(R0){if($0!==R0&&!S)J.colorMask(R0,R0,R0,R0),$0=R0},setLocked:function(R0){S=R0},setClear:function(R0,z0,_0,N0,e0){if(e0===!0)R0*=N0,z0*=N0,_0*=N0;if(r.set(R0,z0,_0,N0),Y0.equals(r)===!1)J.clearColor(R0,z0,_0,N0),Y0.copy(r)},reset:function(){S=!1,$0=null,Y0.set(-1,0,0,0)}}}function Z(){let S=!1,r=!1,$0=null,Y0=null,R0=null;return{setReversed:function(z0){if(r!==z0){let _0=Q.get("EXT_clip_control");if(z0)_0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.ZERO_TO_ONE_EXT);else _0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.NEGATIVE_ONE_TO_ONE_EXT);r=z0;let N0=R0;R0=null,this.setClear(N0)}},getReversed:function(){return r},setTest:function(z0){if(z0)A0(J.DEPTH_TEST);else N8(J.DEPTH_TEST)},setMask:function(z0){if($0!==z0&&!S)J.depthMask(z0),$0=z0},setFunc:function(z0){if(r)z0=Q5[z0];if(Y0!==z0){switch(z0){case _X:J.depthFunc(J.NEVER);break;case IX:J.depthFunc(J.ALWAYS);break;case wX:J.depthFunc(J.LESS);break;case WZ:J.depthFunc(J.LEQUAL);break;case TX:J.depthFunc(J.EQUAL);break;case SX:J.depthFunc(J.GEQUAL);break;case jX:J.depthFunc(J.GREATER);break;case vX:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Y0=z0}},setLocked:function(z0){S=z0},setClear:function(z0){if(R0!==z0){if(R0=z0,r)z0=1-z0;J.clearDepth(z0)}},reset:function(){S=!1,$0=null,Y0=null,R0=null,r=!1}}}function K(){let S=!1,r=null,$0=null,Y0=null,R0=null,z0=null,_0=null,N0=null,e0=null;return{setTest:function(y0){if(!S)if(y0)A0(J.STENCIL_TEST);else N8(J.STENCIL_TEST)},setMask:function(y0){if(r!==y0&&!S)J.stencilMask(y0),r=y0},setFunc:function(y0,V0,K8){if($0!==y0||Y0!==V0||R0!==K8)J.stencilFunc(y0,V0,K8),$0=y0,Y0=V0,R0=K8},setOp:function(y0,V0,K8){if(z0!==y0||_0!==V0||N0!==K8)J.stencilOp(y0,V0,K8),z0=y0,_0=V0,N0=K8},setLocked:function(y0){S=y0},setClear:function(y0){if(e0!==y0)J.clearStencil(y0),e0=y0},reset:function(){S=!1,r=null,$0=null,Y0=null,R0=null,z0=null,_0=null,N0=null,e0=null}}}let W=new $,X=new Z,Y=new K,U={},H=new WeakMap,q={},N={},G={},k=new WeakMap,O=[],M=null,D=!1,E=null,A=null,B=null,P=null,I=null,V=null,F=null,R=new i0(0,0,0),_=0,j=!1,T=null,f=null,h=null,v=null,p=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,s=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)s=parseFloat(/^WebGL (\d)/.exec(l)[1]),x=s>=1;else if(l.indexOf("OpenGL ES")!==-1)s=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),x=s>=2;let a=null,I0={},B0=J.getParameter(J.SCISSOR_BOX),e=J.getParameter(J.VIEWPORT),W0=new T8().fromArray(B0),S0=new T8().fromArray(e);function x0(S,r,$0,Y0){let R0=new Uint8Array(4),z0=J.createTexture();J.bindTexture(S,z0),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let _0=0;_0<$0;_0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(r,0,J.RGBA,1,1,Y0,0,J.RGBA,J.UNSIGNED_BYTE,R0);else J.texImage2D(r+_0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,R0);return z0}let h0={};h0[J.TEXTURE_2D]=x0(J.TEXTURE_2D,J.TEXTURE_2D,1),h0[J.TEXTURE_CUBE_MAP]=x0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),h0[J.TEXTURE_2D_ARRAY]=x0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),h0[J.TEXTURE_3D]=x0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),X.setClear(1),Y.setClear(0),A0(J.DEPTH_TEST),X.setFunc(WZ),g0(!1),b0($Z),A0(J.CULL_FACE),P0(s7);function A0(S){if(q[S]!==!0)J.enable(S),q[S]=!0}function N8(S){if(q[S]!==!1)J.disable(S),q[S]=!1}function J8(S,r){if(S===J.FRAMEBUFFER){if(G[J.DRAW_FRAMEBUFFER]===r&&G[J.READ_FRAMEBUFFER]===r)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,r),G[J.DRAW_FRAMEBUFFER]=r,G[J.READ_FRAMEBUFFER]=r,!0}if(G[S]===r)return!1;return J.bindFramebuffer(S,r),G[S]=r,!0}function d0(S){if(S===J.FRAMEBUFFER)S=J.DRAW_FRAMEBUFFER;return G[S]||null}function q8(S,r){let $0=O,Y0=!1;if(S){if($0=k.get(r),$0===void 0)$0=[],k.set(r,$0);let R0=S.textures;if($0.length!==R0.length||$0[0]!==J.COLOR_ATTACHMENT0){for(let z0=0,_0=R0.length;z0<_0;z0++)$0[z0]=J.COLOR_ATTACHMENT0+z0;$0.length=R0.length,Y0=!0}}else if($0[0]!==J.BACK)$0[0]=J.BACK,Y0=!0;if(Y0)J.drawBuffers($0)}function Q0(S){if(M!==S)return J.useProgram(S),M=S,!0;return!1}let H0={[j6]:J.FUNC_ADD,[UX]:J.FUNC_SUBTRACT,[HX]:J.FUNC_REVERSE_SUBTRACT};H0[qX]=J.MIN,H0[GX]=J.MAX;let G0={[NX]:J.ZERO,[FX]:J.ONE,[EX]:J.SRC_COLOR,[kX]:J.SRC_ALPHA,[MX]:J.SRC_ALPHA_SATURATE,[LX]:J.DST_COLOR,[RX]:J.DST_ALPHA,[DX]:J.ONE_MINUS_SRC_COLOR,[OX]:J.ONE_MINUS_SRC_ALPHA,[zX]:J.ONE_MINUS_DST_COLOR,[VX]:J.ONE_MINUS_DST_ALPHA,[BX]:J.CONSTANT_COLOR,[AX]:J.ONE_MINUS_CONSTANT_COLOR,[PX]:J.CONSTANT_ALPHA,[CX]:J.ONE_MINUS_CONSTANT_ALPHA};function P0(S,r,$0,Y0,R0,z0,_0,N0,e0,y0){if(S===s7){if(D===!0)N8(J.BLEND),D=!1;return}if(D===!1)A0(J.BLEND),D=!0;if(S!==YX){if(S!==E||y0!==j){if(A!==j6||I!==j6)J.blendEquation(J.FUNC_ADD),A=j6,I=j6;if(y0)switch(S){case kJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case y9:J.blendFunc(J.ONE,J.ONE);break;case ZZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case KZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:u0("WebGLState: Invalid blending: ",S);break}else switch(S){case kJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case y9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case ZZ:u0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case KZ:u0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:u0("WebGLState: Invalid blending: ",S);break}B=null,P=null,V=null,F=null,R.set(0,0,0),_=0,E=S,j=y0}return}if(R0=R0||r,z0=z0||$0,_0=_0||Y0,r!==A||R0!==I)J.blendEquationSeparate(H0[r],H0[R0]),A=r,I=R0;if($0!==B||Y0!==P||z0!==V||_0!==F)J.blendFuncSeparate(G0[$0],G0[Y0],G0[z0],G0[_0]),B=$0,P=Y0,V=z0,F=_0;if(N0.equals(R)===!1||e0!==_)J.blendColor(N0.r,N0.g,N0.b,e0),R.copy(N0),_=e0;E=S,j=!1}function C0(S,r){S.side===U9?N8(J.CULL_FACE):A0(J.CULL_FACE);let $0=S.side===$9;if(r)$0=!$0;g0($0),S.blending===kJ&&S.transparent===!1?P0(s7):P0(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),X.setFunc(S.depthFunc),X.setTest(S.depthTest),X.setMask(S.depthWrite),W.setMask(S.colorWrite);let Y0=S.stencilWrite;if(Y.setTest(Y0),Y0)Y.setMask(S.stencilWriteMask),Y.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),Y.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);Z8(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?A0(J.SAMPLE_ALPHA_TO_COVERAGE):N8(J.SAMPLE_ALPHA_TO_COVERAGE)}function g0(S){if(T!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);T=S}}function b0(S){if(S!==WX){if(A0(J.CULL_FACE),S!==f)if(S===$Z)J.cullFace(J.BACK);else if(S===XX)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else N8(J.CULL_FACE);f=S}function W8(S){if(S!==h){if(x)J.lineWidth(S);h=S}}function Z8(S,r,$0){if(S){if(A0(J.POLYGON_OFFSET_FILL),v!==r||p!==$0){if(v=r,p=$0,X.getReversed())r=-r,$0=-$0;J.polygonOffset(r,$0)}}else N8(J.POLYGON_OFFSET_FILL)}function O8(S){if(S)A0(J.SCISSOR_TEST);else N8(J.SCISSOR_TEST)}function b(S){if(S===void 0)S=J.TEXTURE0+n-1;if(a!==S)J.activeTexture(S),a=S}function p8(S,r,$0){if($0===void 0)if(a===null)$0=J.TEXTURE0+n-1;else $0=a;let Y0=I0[$0];if(Y0===void 0)Y0={type:void 0,texture:void 0},I0[$0]=Y0;if(Y0.type!==S||Y0.texture!==r){if(a!==$0)J.activeTexture($0),a=$0;J.bindTexture(S,r||h0[S]),Y0.type=S,Y0.texture=r}}function a0(){let S=I0[a];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function f8(){try{J.compressedTexImage2D(...arguments)}catch(S){u0("WebGLState:",S)}}function E0(){try{J.compressedTexImage3D(...arguments)}catch(S){u0("WebGLState:",S)}}function z8(){try{J.texSubImage2D(...arguments)}catch(S){u0("WebGLState:",S)}}function c0(){try{J.texSubImage3D(...arguments)}catch(S){u0("WebGLState:",S)}}function s0(){try{J.compressedTexSubImage2D(...arguments)}catch(S){u0("WebGLState:",S)}}function m8(){try{J.compressedTexSubImage3D(...arguments)}catch(S){u0("WebGLState:",S)}}function C(){try{J.texStorage2D(...arguments)}catch(S){u0("WebGLState:",S)}}function L(){try{J.texStorage3D(...arguments)}catch(S){u0("WebGLState:",S)}}function m(){try{J.texImage2D(...arguments)}catch(S){u0("WebGLState:",S)}}function Z0(){try{J.texImage3D(...arguments)}catch(S){u0("WebGLState:",S)}}function J0(S){if(N[S]!==void 0)return N[S];else return J.getParameter(S)}function q0(S,r){if(N[S]!==r)J.pixelStorei(S,r),N[S]=r}function D0(S){if(W0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),W0.copy(S)}function i(S){if(S0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),S0.copy(S)}function t(S,r){let $0=H.get(r);if($0===void 0)$0=new WeakMap,H.set(r,$0);let Y0=$0.get(S);if(Y0===void 0)Y0=J.getUniformBlockIndex(r,S.name),J.uniformBlockBinding(r,Y0,Y0),$0.set(S,Y0)}function F0(S,r,$0){let R0=H.get(r).get(S);if(U[R0]!==$0)J.bindBufferBase(J.UNIFORM_BUFFER,R0,$0),U[R0]=$0}function p0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),q={},N={},a=null,I0={},G={},U={},k=new WeakMap,O=[],M=null,D=!1,E=null,A=null,B=null,P=null,I=null,V=null,F=null,R=new i0(0,0,0),_=0,j=!1,T=null,f=null,h=null,v=null,p=null,W0.set(0,0,J.canvas.width,J.canvas.height),S0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),X.reset(),Y.reset()}return{buffers:{color:W,depth:X,stencil:Y},enable:A0,disable:N8,bindFramebuffer:J8,getBoundFramebuffer:d0,drawBuffers:q8,useProgram:Q0,setBlending:P0,setMaterial:C0,setFlipSided:g0,setCullFace:b0,setLineWidth:W8,setPolygonOffset:Z8,setScissorTest:O8,activeTexture:b,bindTexture:p8,unbindTexture:a0,compressedTexImage2D:f8,compressedTexImage3D:E0,texImage2D:m,texImage3D:Z0,pixelStorei:q0,getParameter:J0,updateUBOMapping:t,uniformBlockBinding:F0,texStorage2D:C,texStorage3D:L,texSubImage2D:z8,texSubImage3D:c0,compressedTexSubImage2D:s0,compressedTexSubImage3D:m8,scissor:D0,viewport:i,reset:p0}}function uN(J,Q,$,Z,K,W,X){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new o,q=new WeakMap,N=new Set,G,k=new WeakMap,O=new Set,M=new FinalizationRegistry((C)=>O.delete(C)),D=!1;try{D=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function E(C,L){return D?new OffscreenCanvas(C,L):HJ("canvas")}function A(C,L,m){let Z0=1,J0=m8(C);if(J0.width>m||J0.height>m)Z0=m/Math.max(J0.width,J0.height);if(Z0<1)if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&C instanceof VideoFrame){let q0=Math.floor(Z0*J0.width),D0=Math.floor(Z0*J0.height);if(G===void 0)G=E(q0,D0);let i=L?E(q0,D0):G;return i.width=q0,i.height=D0,i.getContext("2d").drawImage(C,0,0,q0,D0),l0("WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+q0+"x"+D0+")."),i}else{if("data"in C)l0("WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return C}return C}function B(C){if(C.type===s9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function P(C){J.generateMipmap(C)}function I(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function V(C,L,m,Z0,J0,q0=!1){if(C!==null){if(J[C]!==void 0)return J[C];l0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let D0;if(Z0){if(D0=Q.get("EXT_texture_norm16"),!D0)l0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let i=L;if(L===J.RED){if(m===J.FLOAT)i=J.R32F;if(m===J.HALF_FLOAT)i=J.R16F;if(m===J.UNSIGNED_BYTE)i=J.R8;if(m===J.UNSIGNED_SHORT&&D0)i=D0.R16_EXT;if(m===J.SHORT&&D0)i=D0.R16_SNORM_EXT}if(L===J.RED_INTEGER){if(m===J.UNSIGNED_BYTE)i=J.R8UI;if(m===J.UNSIGNED_SHORT)i=J.R16UI;if(m===J.UNSIGNED_INT)i=J.R32UI;if(m===J.BYTE)i=J.R8I;if(m===J.SHORT)i=J.R16I;if(m===J.INT)i=J.R32I}if(L===J.RG){if(m===J.FLOAT)i=J.RG32F;if(m===J.HALF_FLOAT)i=J.RG16F;if(m===J.UNSIGNED_BYTE)i=J.RG8;if(m===J.UNSIGNED_SHORT&&D0)i=D0.RG16_EXT;if(m===J.SHORT&&D0)i=D0.RG16_SNORM_EXT}if(L===J.RG_INTEGER){if(m===J.UNSIGNED_BYTE)i=J.RG8UI;if(m===J.UNSIGNED_SHORT)i=J.RG16UI;if(m===J.UNSIGNED_INT)i=J.RG32UI;if(m===J.BYTE)i=J.RG8I;if(m===J.SHORT)i=J.RG16I;if(m===J.INT)i=J.RG32I}if(L===J.RGB_INTEGER){if(m===J.UNSIGNED_BYTE)i=J.RGB8UI;if(m===J.UNSIGNED_SHORT)i=J.RGB16UI;if(m===J.UNSIGNED_INT)i=J.RGB32UI;if(m===J.BYTE)i=J.RGB8I;if(m===J.SHORT)i=J.RGB16I;if(m===J.INT)i=J.RGB32I}if(L===J.RGBA_INTEGER){if(m===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(m===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(m===J.UNSIGNED_INT)i=J.RGBA32UI;if(m===J.BYTE)i=J.RGBA8I;if(m===J.SHORT)i=J.RGBA16I;if(m===J.INT)i=J.RGBA32I}if(L===J.RGB){if(m===J.UNSIGNED_SHORT&&D0)i=D0.RGB16_EXT;if(m===J.SHORT&&D0)i=D0.RGB16_SNORM_EXT;if(m===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5;if(m===J.UNSIGNED_INT_10F_11F_11F_REV)i=J.R11F_G11F_B10F}if(L===J.RGBA){let t=q0?rZ:U8.getTransfer(J0);if(m===J.FLOAT)i=J.RGBA32F;if(m===J.HALF_FLOAT)i=J.RGBA16F;if(m===J.UNSIGNED_BYTE)i=t===C8?J.SRGB8_ALPHA8:J.RGBA8;if(m===J.UNSIGNED_SHORT&&D0)i=D0.RGBA16_EXT;if(m===J.SHORT&&D0)i=D0.RGBA16_SNORM_EXT;if(m===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(m===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function F(C,L){let m;if(C){if(L===null||L===_7||L===o7)m=J.DEPTH24_STENCIL8;else if(L===s9)m=J.DEPTH32F_STENCIL8;else if(L===zJ)m=J.DEPTH24_STENCIL8,l0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(L===null||L===_7||L===o7)m=J.DEPTH_COMPONENT24;else if(L===s9)m=J.DEPTH_COMPONENT32F;else if(L===zJ)m=J.DEPTH_COMPONENT16;return m}function R(C,L){if(B(C)===!0||C.isFramebufferTexture&&C.minFilter!==O9&&C.minFilter!==B9)return Math.log2(Math.max(L.width,L.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return L.mipmaps.length;else return 1}function _(C){let L=new WeakRef(C);Z.get(C).__ref=L,O.add(L),M.register(C,L,L)}function j(C){let L=Z.get(C).__ref;if(L===void 0)return;O.delete(L),M.unregister(L)}function T(C){h(C.target)}function f(C){v(C.target)}function h(C){if(C.removeEventListener("dispose",T),j(C),n(C),C.isVideoTexture)q.delete(C);if(C.isHTMLTexture)N.delete(C)}function v(C){C.removeEventListener("dispose",f),j(C),s(C)}function p(){for(let C of O){let L=C.deref();if(L===void 0)continue;if(L.isRenderTarget===!0)v(L);else h(L)}O.clear(),N.clear()}function n(C){let L=Z.get(C);if(L.__webglInit===void 0)return;let m=C.source,Z0=k.get(m);if(Z0){let J0=Z0[L.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)x(C);if(Object.keys(Z0).length===0)k.delete(m)}Z.remove(C)}function x(C){let L=Z.get(C);J.deleteTexture(L.__webglTexture);let m=C.source,Z0=k.get(m);delete Z0[L.__cacheKey],X.memory.textures--}function s(C){let L=Z.get(C);if(L.__depthDisposeCallback)L.__depthDisposeCallback();let m=C.depthTexture;if(m&&m.renderTarget===C)h(m);if(C.isWebGLCubeRenderTarget)for(let J0=0;J0<6;J0++){if(Array.isArray(L.__webglFramebuffer[J0]))for(let q0=0;q0<L.__webglFramebuffer[J0].length;q0++)J.deleteFramebuffer(L.__webglFramebuffer[J0][q0]);else J.deleteFramebuffer(L.__webglFramebuffer[J0]);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer[J0])}else{if(Array.isArray(L.__webglFramebuffer))for(let J0=0;J0<L.__webglFramebuffer.length;J0++)J.deleteFramebuffer(L.__webglFramebuffer[J0]);else J.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer);if(L.__webglMultisampledFramebuffer)J.deleteFramebuffer(L.__webglMultisampledFramebuffer);if(L.__webglColorRenderbuffer){for(let J0=0;J0<L.__webglColorRenderbuffer.length;J0++)if(L.__webglColorRenderbuffer[J0])J.deleteRenderbuffer(L.__webglColorRenderbuffer[J0])}if(L.__webglDepthRenderbuffer)J.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Z0=C.textures;for(let J0=0,q0=Z0.length;J0<q0;J0++){let D0=Z.get(Z0[J0]);if(D0.__webglTexture)J.deleteTexture(D0.__webglTexture),X.memory.textures--;Z.remove(Z0[J0])}Z.remove(C)}let l=0;function a(){l=0}function I0(){return l}function B0(C){l=C}function e(){let C=l;if(C>=K.maxTextures)l0("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+K.maxTextures);return l+=1,C}function W0(C){let L=[];return L.push(C.wrapS),L.push(C.wrapT),L.push(C.wrapR||0),L.push(C.magFilter),L.push(C.minFilter),L.push(C.anisotropy),L.push(C.internalFormat),L.push(C.format),L.push(C.type),L.push(C.generateMipmaps),L.push(C.mipmapsAutoUpdate),L.push(C.premultiplyAlpha),L.push(C.flipY),L.push(C.unpackAlignment),L.push(C.colorSpace),L.join()}function S0(C,L){let m=Z.get(C);if(C.isVideoTexture)c0(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&m.__version!==C.version){let Z0=C.image;if(Z0===null)l0("WebGLRenderer: Texture marked for update but no image data found.");else if(Z0.complete===!1)l0("WebGLRenderer: Texture marked for update but image is incomplete");else{P0(m,C,L);return}}else if(C.isExternalTexture)m.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,m.__webglTexture,J.TEXTURE0+L)}function x0(C,L){let m=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&m.__version!==C.version){P0(m,C,L);return}else if(C.isExternalTexture)m.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,m.__webglTexture,J.TEXTURE0+L)}function h0(C,L){let m=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&m.__version!==C.version){P0(m,C,L);return}$.bindTexture(J.TEXTURE_3D,m.__webglTexture,J.TEXTURE0+L)}function A0(C,L){let m=Z.get(C);if(C.version>0&&m.__version!==C.version){C0(m,C,L);return}$.bindTexture(J.TEXTURE_CUBE_MAP,m.__webglTexture,J.TEXTURE0+L)}let N8={[LJ]:J.REPEAT,[PQ]:J.CLAMP_TO_EDGE,[hX]:J.MIRRORED_REPEAT},J8={[O9]:J.NEAREST,[CQ]:J.NEAREST_MIPMAP_NEAREST,[NZ]:J.NEAREST_MIPMAP_LINEAR,[B9]:J.LINEAR,[xX]:J.LINEAR_MIPMAP_NEAREST,[v6]:J.LINEAR_MIPMAP_LINEAR},d0={[sX]:J.NEVER,[JK]:J.ALWAYS,[iX]:J.LESS,[tZ]:J.LEQUAL,[oX]:J.EQUAL,[eZ]:J.GEQUAL,[aX]:J.GREATER,[rX]:J.NOTEQUAL};function q8(C,L){let{magFilter:m,minFilter:Z0}=L;if(L.type===s9&&L.format!==a7&&L.format!==N7&&Q.has("OES_texture_float_linear")===!1){if(m!==O9||Z0!==O9&&Z0!==CQ)c9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");m=O9,Z0=Z0!==O9&&Z0!==B9&&L.mipmaps.length>0?CQ:O9}if(J.texParameteri(C,J.TEXTURE_WRAP_S,N8[L.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,N8[L.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,N8[L.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,J8[m]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,J8[Z0]),L.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,d0[L.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===O9)return;if(L.minFilter!==NZ&&L.minFilter!==v6)return;if(L.type===s9&&Q.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||Z.get(L).__currentAnisotropy){let J0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,J0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,K.getMaxAnisotropy())),Z.get(L).__currentAnisotropy=L.anisotropy}}}function Q0(C,L){let m=!1;if(C.__webglInit===void 0)C.__webglInit=!0,L.addEventListener("dispose",T),_(L);let Z0=L.source,J0=k.get(Z0);if(J0===void 0)J0={},k.set(Z0,J0);let q0=W0(L);if(q0!==C.__cacheKey){if(J0[q0]===void 0)J0[q0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,m=!0;J0[q0].usedTimes++;let D0=J0[C.__cacheKey];if(D0!==void 0){if(J0[C.__cacheKey].usedTimes--,D0.usedTimes===0)x(L)}C.__cacheKey=q0,C.__webglTexture=J0[q0].texture}return m}function H0(C,L,m){return Math.floor(Math.floor(C/m)/L)}function G0(C,L,m,Z0){let q0=C.updateRanges;if(q0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,L.width,L.height,m,Z0,L.data);else{q0.sort((p0,S)=>p0.start-S.start);let D0=0;for(let p0=1;p0<q0.length;p0++){let S=q0[D0],r=q0[p0],$0=S.start+S.count,Y0=H0(r.start,L.width,4),R0=H0(S.start,L.width,4);if(r.start<=$0+1&&Y0===R0&&H0(r.start+r.count-1,L.width,4)===Y0)S.count=Math.max(S.count,r.start+r.count-S.start);else++D0,q0[D0]=r}q0.length=D0+1;let i=$.getParameter(J.UNPACK_ROW_LENGTH),t=$.getParameter(J.UNPACK_SKIP_PIXELS),F0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,L.width);for(let p0=0,S=q0.length;p0<S;p0++){let r=q0[p0],$0=Math.floor(r.start/4),Y0=Math.ceil(r.count/4),R0=$0%L.width,z0=Math.floor($0/L.width),_0=Y0,N0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,R0),$.pixelStorei(J.UNPACK_SKIP_ROWS,z0),$.texSubImage2D(J.TEXTURE_2D,0,R0,z0,_0,1,m,Z0,L.data)}C.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,i),$.pixelStorei(J.UNPACK_SKIP_PIXELS,t),$.pixelStorei(J.UNPACK_SKIP_ROWS,F0)}}function P0(C,L,m){let Z0=J.TEXTURE_2D;if(L.isDataArrayTexture||L.isCompressedArrayTexture)Z0=J.TEXTURE_2D_ARRAY;if(L.isData3DTexture)Z0=J.TEXTURE_3D;let J0=Q0(C,L),q0=L.source;$.bindTexture(Z0,C.__webglTexture,J.TEXTURE0+m);let D0=Z.get(q0);if(q0.version!==D0.__version||J0===!0){if($.activeTexture(J.TEXTURE0+m),(typeof ImageBitmap!=="undefined"&&L.image instanceof ImageBitmap)===!1){let N0=U8.getPrimaries(U8.workingColorSpace),e0=L.colorSpace===t7?null:U8.getPrimaries(L.colorSpace),y0=L.colorSpace===t7||N0===e0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,y0)}$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment);let t=A(L.image,!1,K.maxTextureSize);t=s0(L,t);let F0=W.convert(L.format,L.colorSpace),p0=W.convert(L.type),S=V(L.internalFormat,F0,p0,L.normalized,L.colorSpace,L.isVideoTexture);q8(Z0,L);let r,$0=L.mipmaps,Y0=L.isVideoTexture!==!0,R0=D0.__version===void 0||J0===!0,z0=q0.dataReady,_0=R(L,t);if(L.isDepthTexture){if(S=F(L.format===N7,L.type),R0)if(Y0)$.texStorage2D(J.TEXTURE_2D,1,S,t.width,t.height);else $.texImage2D(J.TEXTURE_2D,0,S,t.width,t.height,0,F0,p0,null)}else if(L.isDataTexture)if($0.length>0){if(Y0&&R0)$.texStorage2D(J.TEXTURE_2D,_0,S,$0[0].width,$0[0].height);for(let N0=0,e0=$0.length;N0<e0;N0++)if(r=$0[N0],Y0){if(z0)$.texSubImage2D(J.TEXTURE_2D,N0,0,0,r.width,r.height,F0,p0,r.data)}else $.texImage2D(J.TEXTURE_2D,N0,S,r.width,r.height,0,F0,p0,r.data);L.generateMipmaps=!1}else if(Y0){if(R0)$.texStorage2D(J.TEXTURE_2D,_0,S,t.width,t.height);if(z0)G0(L,t,F0,p0)}else $.texImage2D(J.TEXTURE_2D,0,S,t.width,t.height,0,F0,p0,t.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){if(Y0&&R0)$.texStorage3D(J.TEXTURE_2D_ARRAY,_0,S,$0[0].width,$0[0].height,t.depth);for(let N0=0,e0=$0.length;N0<e0;N0++)if(r=$0[N0],L.format!==G7)if(F0!==null)if(Y0){if(z0)if(L.layerUpdates.size>0){let y0=fK(r.width,r.height,L.format,L.type);for(let V0 of L.layerUpdates){let K8=r.data.subarray(V0*y0/r.data.BYTES_PER_ELEMENT,(V0+1)*y0/r.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,V0,r.width,r.height,1,F0,K8)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,r.width,r.height,t.depth,F0,r.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,N0,S,r.width,r.height,t.depth,0,r.data,0,0);else l0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(z0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,r.width,r.height,t.depth,F0,p0,r.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,N0,S,r.width,r.height,t.depth,0,F0,p0,r.data);if(L.layerUpdates.size>0)L.clearLayerUpdates()}else{if(Y0&&R0)$.texStorage2D(J.TEXTURE_2D,_0,S,$0[0].width,$0[0].height);for(let N0=0,e0=$0.length;N0<e0;N0++)if(r=$0[N0],L.format!==G7)if(F0!==null)if(Y0){if(z0)$.compressedTexSubImage2D(J.TEXTURE_2D,N0,0,0,r.width,r.height,F0,r.data)}else $.compressedTexImage2D(J.TEXTURE_2D,N0,S,r.width,r.height,0,r.data);else l0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(z0)$.texSubImage2D(J.TEXTURE_2D,N0,0,0,r.width,r.height,F0,p0,r.data)}else $.texImage2D(J.TEXTURE_2D,N0,S,r.width,r.height,0,F0,p0,r.data)}else if(L.isDataArrayTexture)if(Y0){if(R0)$.texStorage3D(J.TEXTURE_2D_ARRAY,_0,S,t.width,t.height,t.depth);if(z0)if(L.layerUpdates.size>0){let N0=fK(t.width,t.height,L.format,L.type);for(let e0 of L.layerUpdates){let y0=t.data.subarray(e0*N0/t.data.BYTES_PER_ELEMENT,(e0+1)*N0/t.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,e0,t.width,t.height,1,F0,p0,y0)}L.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,F0,p0,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,S,t.width,t.height,t.depth,0,F0,p0,t.data);else if(L.isData3DTexture)if(Y0){if(R0)$.texStorage3D(J.TEXTURE_3D,_0,S,t.width,t.height,t.depth);if(z0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,F0,p0,t.data)}else $.texImage3D(J.TEXTURE_3D,0,S,t.width,t.height,t.depth,0,F0,p0,t.data);else if(L.isFramebufferTexture){if(R0)if(Y0)$.texStorage2D(J.TEXTURE_2D,_0,S,t.width,t.height);else{let{width:N0,height:e0}=t;for(let y0=0;y0<_0;y0++)$.texImage2D(J.TEXTURE_2D,y0,S,N0,e0,0,F0,p0,null),N0>>=1,e0>>=1}}else if(L.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let N0=J.canvas;if(N0.getAttribute("content")!=="drawable")N0.setAttribute("content","drawable");if(!t.hasAttribute("drawable"))t.setAttribute("drawable","");if(t.parentNode!==N0){N0.appendChild(t),N.add(L),N0.onpaint=(K8)=>{let y8=K8.changedElements;for(let L9 of N)if(y8.includes(L9.image))L9.needsUpdate=!0},N0.requestPaint();return}let e0;try{e0=N0.getElementImageDefaultSize(t)}catch(K8){if(K8.name!=="InvalidStateError")throw K8;N0.requestPaint();return}let y0=Math.ceil(e0.width),V0=Math.ceil(e0.height);if(y0===0||V0===0)return;if(R0||C.__width!==y0||C.__height!==V0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,y0,V0,0,J.RGBA,J.UNSIGNED_BYTE,null),C.__width=y0,C.__height=V0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,t,{width:y0,height:V0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if($0.length>0){if(Y0&&R0){let N0=m8($0[0]);$.texStorage2D(J.TEXTURE_2D,_0,S,N0.width,N0.height)}for(let N0=0,e0=$0.length;N0<e0;N0++)if(r=$0[N0],Y0){if(z0)$.texSubImage2D(J.TEXTURE_2D,N0,0,0,F0,p0,r)}else $.texImage2D(J.TEXTURE_2D,N0,S,F0,p0,r);L.generateMipmaps=!1}else if(Y0){if(R0){let N0=m8(t);$.texStorage2D(J.TEXTURE_2D,_0,S,N0.width,N0.height)}if(z0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,F0,p0,t)}else $.texImage2D(J.TEXTURE_2D,0,S,F0,p0,t);if(B(L)&&L.mipmapsAutoUpdate===!0)P(Z0);if(D0.__version=q0.version,L.onUpdate)L.onUpdate(L)}C.__version=L.version}function C0(C,L,m){if(L.image.length!==6)return;let Z0=Q0(C,L),J0=L.source;$.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+m);let q0=Z.get(J0);if(J0.version!==q0.__version||Z0===!0){$.activeTexture(J.TEXTURE0+m);let D0=U8.getPrimaries(U8.workingColorSpace),i=L.colorSpace===t7?null:U8.getPrimaries(L.colorSpace),t=L.colorSpace===t7||D0===i?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,t);let F0=L.isCompressedTexture||L.image[0].isCompressedTexture,p0=L.image[0]&&L.image[0].isDataTexture,S=[];for(let V0=0;V0<6;V0++){if(!F0&&!p0)S[V0]=A(L.image[V0],!0,K.maxCubemapSize);else S[V0]=p0?L.image[V0].image:L.image[V0];S[V0]=s0(L,S[V0])}let r=S[0],$0=W.convert(L.format,L.colorSpace),Y0=W.convert(L.type),R0=V(L.internalFormat,$0,Y0,L.normalized,L.colorSpace),z0=L.isVideoTexture!==!0,_0=q0.__version===void 0||Z0===!0,N0=J0.dataReady,e0=R(L,r);q8(J.TEXTURE_CUBE_MAP,L);let y0;if(L.isDepthTexture){if(R0=F(L.format===N7,L.type),_0)if(z0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,R0,r.width,r.height);else for(let V0=0;V0<6;V0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,R0,r.width,r.height,0,$0,Y0,null)}else if(F0){if(z0&&_0)$.texStorage2D(J.TEXTURE_CUBE_MAP,e0,R0,r.width,r.height);for(let V0=0;V0<6;V0++){y0=S[V0].mipmaps;for(let K8=0;K8<y0.length;K8++){let y8=y0[K8];if(L.format!==G7)if($0!==null)if(z0){if(N0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,K8,0,0,y8.width,y8.height,$0,y8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,K8,R0,y8.width,y8.height,0,y8.data);else l0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(z0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,K8,0,0,y8.width,y8.height,$0,Y0,y8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,K8,R0,y8.width,y8.height,0,$0,Y0,y8.data)}}}else{if(y0=L.mipmaps,z0&&_0){if(y0.length>0)e0++;let V0=m8(S[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,e0,R0,V0.width,V0.height)}for(let V0=0;V0<6;V0++)if(p0){if(z0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,S[V0].width,S[V0].height,$0,Y0,S[V0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,R0,S[V0].width,S[V0].height,0,$0,Y0,S[V0].data);for(let K8=0;K8<y0.length;K8++){let L9=y0[K8].image[V0].image;if(z0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,K8+1,0,0,L9.width,L9.height,$0,Y0,L9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,K8+1,R0,L9.width,L9.height,0,$0,Y0,L9.data)}}else{if(z0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,$0,Y0,S[V0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,R0,$0,Y0,S[V0]);for(let K8=0;K8<y0.length;K8++){let y8=y0[K8];if(z0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,K8+1,0,0,$0,Y0,y8.image[V0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,K8+1,R0,$0,Y0,y8.image[V0])}}}if(B(L)&&L.mipmapsAutoUpdate===!0)P(J.TEXTURE_CUBE_MAP);if(q0.__version=J0.version,L.onUpdate)L.onUpdate(L)}C.__version=L.version}function g0(C,L,m,Z0,J0,q0){let D0=W.convert(m.format,m.colorSpace),i=W.convert(m.type),t=V(m.internalFormat,D0,i,m.normalized,m.colorSpace),F0=Z.get(L),p0=Z.get(m);if(p0.__renderTarget=L,!F0.__hasExternalTextures){let S=Math.max(1,L.width>>q0),r=Math.max(1,L.height>>q0);if(J0===J.TEXTURE_3D||J0===J.TEXTURE_2D_ARRAY)$.texImage3D(J0,q0,t,S,r,L.depth,0,D0,i,null);else $.texImage2D(J0,q0,t,S,r,0,D0,i,null)}if($.bindFramebuffer(J.FRAMEBUFFER,C),z8(L))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,J0,p0.__webglTexture,0,E0(L));else if(J0===J.TEXTURE_2D||J0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Z0,J0,p0.__webglTexture,q0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function b0(C,L,m){if(J.bindRenderbuffer(J.RENDERBUFFER,C),L.depthBuffer){let Z0=L.depthTexture,J0=Z0&&Z0.isDepthTexture?Z0.type:null,q0=F(L.stencilBuffer,J0),D0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(z8(L))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(L),q0,L.width,L.height);else if(m)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(L),q0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,q0,L.width,L.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,C)}else{let Z0=L.textures;for(let J0=0;J0<Z0.length;J0++){let q0=Z0[J0],D0=W.convert(q0.format,q0.colorSpace),i=W.convert(q0.type),t=V(q0.internalFormat,D0,i,q0.normalized,q0.colorSpace);if(z8(L))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(L),t,L.width,L.height);else if(m)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(L),t,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,t,L.width,L.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function W8(C,L,m){let Z0=L.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,C),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J0=Z.get(L.depthTexture);J0.__renderTarget=L;let q0=Z0?L.depthTexture.image[0]:L.depthTexture.image;if(!J0.__webglTexture||q0.width!==L.width||q0.height!==L.height)q0.width=L.width,q0.height=L.height,L.depthTexture.needsUpdate=!0;if(Z0)A0(L.depthTexture,0);else S0(L.depthTexture,0);let D0=J0.__webglTexture,i=E0(L),t=Z0?J.TEXTURE_CUBE_MAP_POSITIVE_X+m:J.TEXTURE_2D,F0=L.depthTexture.format===N7?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(L.depthTexture.format===a7)if(z8(L))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,F0,t,D0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,F0,t,D0,0);else if(L.depthTexture.format===N7)if(z8(L))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,F0,t,D0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,F0,t,D0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z8(C){let L=Z.get(C),m=C.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==C.depthTexture){let Z0=C.depthTexture;if(L.__depthDisposeCallback)L.__depthDisposeCallback();if(Z0){let J0=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Z0.removeEventListener("dispose",J0)};Z0.addEventListener("dispose",J0),L.__depthDisposeCallback=J0}L.__boundDepthTexture=Z0}if(C.depthTexture&&!L.__autoAllocateDepthBuffer)if(m)for(let Z0=0;Z0<6;Z0++)W8(L.__webglFramebuffer[Z0],C,Z0);else if(C.texture.mipmaps.length>0)W8(L.__webglFramebuffer[0],C,0);else W8(L.__webglFramebuffer,C,0);else if(m){L.__webglDepthbuffer=[];for(let Z0=0;Z0<6;Z0++)if($.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[Z0]),L.__webglDepthbuffer[Z0]===void 0)L.__webglDepthbuffer[Z0]=J.createRenderbuffer(),b0(L.__webglDepthbuffer[Z0],C,!1);else{let J0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,q0=L.__webglDepthbuffer[Z0];J.bindRenderbuffer(J.RENDERBUFFER,q0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,q0)}}else{if(C.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer);if(L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=J.createRenderbuffer(),b0(L.__webglDepthbuffer,C,!1);else{let J0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,q0=L.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,q0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,q0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function O8(C,L,m){let Z0=Z.get(C);if(L!==void 0)g0(Z0.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(m!==void 0)Z8(C)}function b(C){let L=C.texture,m=Z.get(C),Z0=Z.get(L);C.addEventListener("dispose",f),_(C);let J0=C.textures,q0=C.isWebGLCubeRenderTarget===!0,D0=J0.length>1;if(!D0){if(Z0.__webglTexture===void 0)Z0.__webglTexture=J.createTexture();Z0.__version=L.version,X.memory.textures++}if(q0){m.__webglFramebuffer=[];for(let i=0;i<6;i++)if(L.mipmaps.length>0){m.__webglFramebuffer[i]=[];for(let t=0;t<L.mipmaps.length;t++)m.__webglFramebuffer[i][t]=J.createFramebuffer()}else m.__webglFramebuffer[i]=J.createFramebuffer()}else{if(L.mipmaps.length>0){m.__webglFramebuffer=[];for(let i=0;i<L.mipmaps.length;i++)m.__webglFramebuffer[i]=J.createFramebuffer()}else m.__webglFramebuffer=J.createFramebuffer();if(D0)for(let i=0,t=J0.length;i<t;i++){let F0=Z.get(J0[i]);if(F0.__webglTexture===void 0)F0.__webglTexture=J.createTexture(),X.memory.textures++}if(C.samples>0&&z8(C)===!1){m.__webglMultisampledFramebuffer=J.createFramebuffer(),m.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,m.__webglMultisampledFramebuffer);for(let i=0;i<J0.length;i++){let t=J0[i];m.__webglColorRenderbuffer[i]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,m.__webglColorRenderbuffer[i]);let F0=W.convert(t.format,t.colorSpace),p0=W.convert(t.type),S=V(t.internalFormat,F0,p0,t.normalized,t.colorSpace,C.isXRRenderTarget===!0),r=E0(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,r,S,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+i,J.RENDERBUFFER,m.__webglColorRenderbuffer[i])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)m.__webglDepthRenderbuffer=J.createRenderbuffer(),b0(m.__webglDepthRenderbuffer,C,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(q0){$.bindTexture(J.TEXTURE_CUBE_MAP,Z0.__webglTexture),q8(J.TEXTURE_CUBE_MAP,L);for(let i=0;i<6;i++)if(L.mipmaps.length>0)for(let t=0;t<L.mipmaps.length;t++)g0(m.__webglFramebuffer[i][t],C,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,t);else g0(m.__webglFramebuffer[i],C,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);if(B(L))P(J.TEXTURE_CUBE_MAP);else if(L.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}else if(D0){for(let i=0,t=J0.length;i<t;i++){let F0=J0[i],p0=Z.get(F0),S=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)S=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(S,p0.__webglTexture),q8(S,F0),g0(m.__webglFramebuffer,C,F0,J.COLOR_ATTACHMENT0+i,S,0),B(F0))P(S)}$.unbindTexture()}else{let i=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)i=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(i,Z0.__webglTexture),q8(i,L),L.mipmaps.length>0)for(let t=0;t<L.mipmaps.length;t++)g0(m.__webglFramebuffer[t],C,L,J.COLOR_ATTACHMENT0,i,t);else g0(m.__webglFramebuffer,C,L,J.COLOR_ATTACHMENT0,i,0);if(B(L))P(i);else if(L.mipmaps.length>0)J.texParameteri(i,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}if(C.depthBuffer)Z8(C)}function p8(C){let L=C.textures;for(let m=0,Z0=L.length;m<Z0;m++){let J0=L[m];if(B(J0)&&J0.mipmapsAutoUpdate===!0){let q0=I(C),D0=Z.get(J0).__webglTexture;$.bindTexture(q0,D0),P(q0),$.unbindTexture()}}}let a0=[];function f8(C){if(C.samples>0){if(z8(C)===!1){let{textures:L,width:m,height:Z0}=C,J0=J.COLOR_BUFFER_BIT,q0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=Z.get(C),i=L.length>1;if(i)for(let F0=0;F0<L.length;F0++)$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,D0.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer);for(let F0=0;F0<L.length;F0++){if(C.resolveDepthBuffer){if(C.depthBuffer)J0|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)J0|=J.STENCIL_BUFFER_BIT}if(i){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[F0]);let p0=Z.get(L[F0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,p0,0)}if(J.blitFramebuffer(0,0,m,Z0,0,0,m,Z0,J0,J.NEAREST),U===!0){if(a0.length=0,a0.push(J.COLOR_ATTACHMENT0+F0),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)a0.push(q0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,a0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),i)for(let F0=0;F0<L.length;F0++){$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[F0]);let p0=Z.get(L[F0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.TEXTURE_2D,p0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&U){let L=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[L])}}}function E0(C){return Math.min(K.maxSamples,C.samples)}function z8(C){let L=Z.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function c0(C){let L=X.render.frame;if(q.get(C)!==L)q.set(C,L),C.update()}function s0(C,L){let{colorSpace:m,format:Z0,type:J0}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return L;if(m!==aZ&&m!==t7)if(U8.getTransfer(m)===C8){if(Z0!==G7||J0!==b9)l0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else u0("WebGLTextures: Unsupported texture color space:",m);return L}function m8(C){if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement)H.width=C.naturalWidth||C.width,H.height=C.naturalHeight||C.height;else if(typeof VideoFrame!=="undefined"&&C instanceof VideoFrame)H.width=C.displayWidth,H.height=C.displayHeight;else H.width=C.width,H.height=C.height;return H}this.allocateTextureUnit=e,this.resetTextureUnits=a,this.getTextureUnits=I0,this.setTextureUnits=B0,this.setTexture2D=S0,this.setTexture2DArray=x0,this.setTexture3D=h0,this.setTextureCube=A0,this.rebindTextures=O8,this.setupRenderTarget=b,this.updateRenderTargetMipmap=p8,this.updateMultisampleRenderTarget=f8,this.setupDepthRenderbuffer=Z8,this.setupFrameBufferTexture=g0,this.useMultisampledRTT=z8,this.dispose=p}function dN(J,Q){function $(Z,K=t7){let W,X=U8.getTransfer(K);if(Z===b9)return J.UNSIGNED_BYTE;if(Z===EZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===DZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===mX)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===uX)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===gX)return J.BYTE;if(Z===pX)return J.SHORT;if(Z===zJ)return J.UNSIGNED_SHORT;if(Z===FZ)return J.INT;if(Z===_7)return J.UNSIGNED_INT;if(Z===s9)return J.FLOAT;if(Z===i9)return J.HALF_FLOAT;if(Z===dX)return J.ALPHA;if(Z===lX)return J.RGB;if(Z===G7)return J.RGBA;if(Z===a7)return J.DEPTH_COMPONENT;if(Z===N7)return J.DEPTH_STENCIL;if(Z===cX)return J.RED;if(Z===kZ)return J.RED_INTEGER;if(Z===r7)return J.RG;if(Z===OZ)return J.RG_INTEGER;if(Z===RZ)return J.RGBA_INTEGER;if(Z===_Q||Z===IQ||Z===wQ||Z===TQ)if(X===C8)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===_Q)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===IQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===wQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===TQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===_Q)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===IQ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===wQ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===TQ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===VZ||Z===LZ||Z===zZ||Z===MZ)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===VZ)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===LZ)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===zZ)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===MZ)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===BZ||Z===AZ||Z===PZ||Z===CZ||Z===_Z||Z===SQ||Z===IZ)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===BZ||Z===AZ)return X===C8?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===PZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===CZ)return W.COMPRESSED_R11_EAC;if(Z===_Z)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===SQ)return W.COMPRESSED_RG11_EAC;if(Z===IZ)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===wZ||Z===TZ||Z===SZ||Z===jZ||Z===vZ||Z===fZ||Z===yZ||Z===bZ||Z===hZ||Z===xZ||Z===gZ||Z===pZ||Z===mZ||Z===uZ)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===wZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===TZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===SZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===jZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===vZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===fZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===yZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===bZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===hZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===xZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===gZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===pZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===mZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===uZ)return X===C8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===dZ||Z===lZ||Z===cZ)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===dZ)return X===C8?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===lZ)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===cZ)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===nZ||Z===sZ||Z===jQ||Z===iZ)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===nZ)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===sZ)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===jQ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===iZ)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===o7)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var lN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cN=`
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

}`;class e5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new lQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new D7({vertexShader:lN,fragmentShader:cN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new K0(new x9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JY extends o9{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,X="local-floor",Y=1,U=null,H=null,q=null,N=null,G=null,k=null,O=typeof XRWebGLBinding!=="undefined",M=new e5,D={},E=Q.getContextAttributes(),A=null,B=null,P=[],I=[],V=new o,F=null,R=null,_=new Y9;_.viewport=new T8;let j=new Y9;j.viewport=new T8;let T=[_,j],f=new SK,h=null,v=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let W0=P[e];if(W0===void 0)W0=new PJ,P[e]=W0;return W0.getTargetRaySpace()},this.getControllerGrip=function(e){let W0=P[e];if(W0===void 0)W0=new PJ,P[e]=W0;return W0.getGripSpace()},this.getHand=function(e){let W0=P[e];if(W0===void 0)W0=new PJ,P[e]=W0;return W0.getHandSpace()};function p(e){let W0=I.indexOf(e.inputSource);if(W0===-1)return;let S0=P[W0];if(S0!==void 0)S0.update(e.inputSource,e.frame,U||W),S0.dispatchEvent({type:e.type,data:e.inputSource})}function n(){Z.removeEventListener("select",p),Z.removeEventListener("selectstart",p),Z.removeEventListener("selectend",p),Z.removeEventListener("squeeze",p),Z.removeEventListener("squeezestart",p),Z.removeEventListener("squeezeend",p),Z.removeEventListener("end",n),Z.removeEventListener("inputsourceschange",x);for(let e=0;e<P.length;e++){let W0=I[e];if(W0===null)continue;I[e]=null,P[e].disconnect(W0)}h=null,v=null,M.reset();for(let e in D)delete D[e];if(J.setRenderTarget(A),G=null,N=null,q=null,Z=null,B=null,B0.stop(),$.isPresenting=!1,J.setPixelRatio(F),J.setSize(V.width,V.height,!1),R!==null){let e=R.camera;e.fov=R.fov,e.zoom=R.zoom,e.updateProjectionMatrix(),R=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(e){if(K=e,$.isPresenting===!0)l0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(e){if(X=e,$.isPresenting===!0)l0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||W},this.setReferenceSpace=function(e){U=e},this.getBaseLayer=function(){return N!==null?N:G},this.getBinding=function(){if(q===null&&O)q=new XRWebGLBinding(Z,Q);return q},this.getFrame=function(){return k},this.getSession=function(){return Z},this.setSession=async function(e){if(Z=e,Z!==null){if(A=J.getRenderTarget(),Z.addEventListener("select",p),Z.addEventListener("selectstart",p),Z.addEventListener("selectend",p),Z.addEventListener("squeeze",p),Z.addEventListener("squeezestart",p),Z.addEventListener("squeezeend",p),Z.addEventListener("end",n),Z.addEventListener("inputsourceschange",x),E.xrCompatible!==!0)await Q.makeXRCompatible();if(F=J.getPixelRatio(),J.getSize(V),!(O&&("createProjectionLayer"in XRWebGLBinding.prototype))){let S0={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:K};G=new XRWebGLLayer(Z,Q,S0),Z.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),B=new P9(G.framebufferWidth,G.framebufferHeight,{format:G7,type:b9,colorSpace:J.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let S0=null,x0=null,h0=null;if(E.depth)h0=E.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,S0=E.stencil?N7:a7,x0=E.stencil?o7:_7;let A0={colorFormat:Q.RGBA8,depthFormat:h0,scaleFactor:K};q=this.getBinding(),N=q.createProjectionLayer(A0),Z.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),B=new P9(N.textureWidth,N.textureHeight,{format:G7,type:b9,depthTexture:new j7(N.textureWidth,N.textureHeight,x0,void 0,void 0,void 0,void 0,void 0,void 0,S0),stencilBuffer:E.stencil,colorSpace:J.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(Y),U=null,W=await Z.requestReferenceSpace(X),B0.setContext(Z),B0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function x(e){for(let W0=0;W0<e.removed.length;W0++){let S0=e.removed[W0],x0=I.indexOf(S0);if(x0>=0)I[x0]=null,P[x0].disconnect(S0)}for(let W0=0;W0<e.added.length;W0++){let S0=e.added[W0],x0=I.indexOf(S0);if(x0===-1){for(let A0=0;A0<P.length;A0++)if(A0>=I.length){I.push(S0),x0=A0;break}else if(I[A0]===null){I[A0]=S0,x0=A0;break}if(x0===-1)break}let h0=P[x0];if(h0)h0.connect(S0)}}function s(e,W0){if(W0===null)e.matrixWorld.copy(e.matrix);else e.matrixWorld.multiplyMatrices(W0.matrixWorld,e.matrix);e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(Z===null)return;let{near:W0,far:S0}=e;if(M.texture!==null){if(M.depthNear>0)W0=M.depthNear;if(M.depthFar>0)S0=M.depthFar}if(f.near=j.near=_.near=W0,f.far=j.far=_.far=S0,h!==f.near||v!==f.far)Z.updateRenderState({depthNear:f.near,depthFar:f.far}),h=f.near,v=f.far;f.layers.mask=e.layers.mask|6,_.layers.mask=f.layers.mask&-5,j.layers.mask=f.layers.mask&-3;let x0=e.parent,h0=f.cameras;s(f,x0);for(let A0=0;A0<h0.length;A0++)s(h0[A0],x0);if(f.projectionMatrix.copy(_.projectionMatrix),f.projectionMatrixInverse.copy(_.projectionMatrixInverse),R===null&&e.isPerspectiveCamera)R={camera:e,fov:e.fov,zoom:e.zoom};l(e,f,x0)};function l(e,W0,S0){if(S0===null)e.matrix.copy(W0.matrixWorld);else e.matrix.copy(S0.matrixWorld),e.matrix.invert(),e.matrix.multiply(W0.matrixWorld);if(e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(W0.projectionMatrix),e.projectionMatrixInverse.copy(W0.projectionMatrixInverse),e.isPerspectiveCamera)e.fov=_6*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1}this.getCamera=function(){return f},this.getFoveation=function(){if(N===null&&G===null)return;return Y},this.setFoveation=function(e){if(Y=e,N!==null)N.fixedFoveation=e;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=e},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(f)},this.getCameraTexture=function(e){return D[e]};let a=null;function I0(e,W0){if(H=W0.getViewerPose(U||W),k=W0,H!==null){let S0=H.views;if(G!==null)J.setRenderTargetFramebuffer(B,G.framebuffer),J.setRenderTarget(B);let x0=!1;if(S0.length!==f.cameras.length)f.cameras.length=0,x0=!0;for(let J8=0;J8<S0.length;J8++){let d0=S0[J8],q8=null;if(G!==null)q8=G.getViewport(d0);else{let H0=q.getViewSubImage(N,d0);if(q8=H0.viewport,J8===0)J.setRenderTargetTextures(B,H0.colorTexture,H0.depthStencilTexture),J.setRenderTarget(B)}let Q0=T[J8];if(Q0===void 0)Q0=new Y9,Q0.layers.enable(J8),Q0.viewport=new T8,T[J8]=Q0;if(Q0.matrix.fromArray(d0.transform.matrix),Q0.matrix.decompose(Q0.position,Q0.quaternion,Q0.scale),Q0.projectionMatrix.fromArray(d0.projectionMatrix),Q0.projectionMatrixInverse.copy(Q0.projectionMatrix).invert(),Q0.viewport.set(q8.x,q8.y,q8.width,q8.height),J8===0)f.matrix.copy(Q0.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale);if(x0===!0)f.cameras.push(Q0)}let h0=Z.enabledFeatures;if(h0&&h0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&O){q=$.getBinding();let J8=q.getDepthInformation(S0[0]);if(J8&&J8.isValid&&J8.texture)M.init(J8,Z.renderState)}if(h0&&h0.includes("camera-access")&&O){J.state.unbindTexture(),q=$.getBinding();for(let J8=0;J8<S0.length;J8++){let d0=S0[J8].camera;if(d0){let q8=D[d0];if(!q8)q8=new lQ,D[d0]=q8;let Q0=q.getCameraImage(d0);q8.sourceTexture=Q0}}}}for(let S0=0;S0<P.length;S0++){let x0=I[S0],h0=P[S0];if(x0!==null&&h0!==void 0)h0.update(x0,W0,U||W)}if(a)a(e,W0);if(W0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:W0});k=null}let B0=new h5;B0.setAnimationLoop(I0),this.setAnimationLoop=function(e){a=e},this.dispose=function(){}}}var nN=new V8,QY=new o0;QY.set(-1,0,0,0,1,0,0,0,1);function sN(J,Q){function $(D,E){if(D.matrixAutoUpdate===!0)D.updateMatrix();E.value.copy(D.matrix)}function Z(D,E){if(E.color.getRGB(D.fogColor.value,OK(J)),E.isFog)D.fogNear.value=E.near,D.fogFar.value=E.far;else if(E.isFogExp2)D.fogDensity.value=E.density}function K(D,E,A,B,P){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)W(D,E);else if(E.isMeshLambertMaterial){if(W(D,E),E.envMap)D.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)W(D,E),N(D,E);else if(E.isMeshPhongMaterial){if(W(D,E),q(D,E),E.envMap)D.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(W(D,E),G(D,E),E.isMeshPhysicalMaterial)k(D,E,P)}else if(E.isMeshMatcapMaterial)W(D,E),O(D,E);else if(E.isMeshDepthMaterial)W(D,E);else if(E.isMeshDistanceMaterial)W(D,E),M(D,E);else if(E.isMeshNormalMaterial)W(D,E);else if(E.isLineBasicMaterial){if(X(D,E),E.isLineDashedMaterial)Y(D,E)}else if(E.isPointsMaterial)U(D,E,A,B);else if(E.isSpriteMaterial)H(D,E);else if(E.isShadowMaterial)D.color.value.copy(E.color),D.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function W(D,E){if(D.opacity.value=E.opacity,E.color)D.diffuse.value.copy(E.color);if(E.emissive)D.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)D.map.value=E.map,$(E.map,D.mapTransform);if(E.alphaMap)D.alphaMap.value=E.alphaMap,$(E.alphaMap,D.alphaMapTransform);if(E.bumpMap){if(D.bumpMap.value=E.bumpMap,$(E.bumpMap,D.bumpMapTransform),D.bumpScale.value=E.bumpScale,E.side===$9)D.bumpScale.value*=-1}if(E.normalMap){if(D.normalMap.value=E.normalMap,$(E.normalMap,D.normalMapTransform),D.normalScale.value.copy(E.normalScale),E.side===$9)D.normalScale.value.negate()}if(E.displacementMap)D.displacementMap.value=E.displacementMap,$(E.displacementMap,D.displacementMapTransform),D.displacementScale.value=E.displacementScale,D.displacementBias.value=E.displacementBias;if(E.emissiveMap)D.emissiveMap.value=E.emissiveMap,$(E.emissiveMap,D.emissiveMapTransform);if(E.specularMap)D.specularMap.value=E.specularMap,$(E.specularMap,D.specularMapTransform);if(E.alphaTest>0)D.alphaTest.value=E.alphaTest;let A=Q.get(E),B=A.envMap,P=A.envMapRotation;if(B){if(D.envMap.value=B,D.envMapRotation.value.setFromMatrix4(nN.makeRotationFromEuler(P)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(QY);D.reflectivity.value=E.reflectivity,D.ior.value=E.ior,D.refractionRatio.value=E.refractionRatio}if(E.lightMap)D.lightMap.value=E.lightMap,D.lightMapIntensity.value=E.lightMapIntensity,$(E.lightMap,D.lightMapTransform);if(E.aoMap)D.aoMap.value=E.aoMap,D.aoMapIntensity.value=E.aoMapIntensity,$(E.aoMap,D.aoMapTransform)}function X(D,E){if(D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,E.map)D.map.value=E.map,$(E.map,D.mapTransform)}function Y(D,E){D.dashSize.value=E.dashSize,D.totalSize.value=E.dashSize+E.gapSize,D.scale.value=E.scale}function U(D,E,A,B){if(D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,D.size.value=E.size*A,D.scale.value=B*0.5,E.map)D.map.value=E.map,$(E.map,D.uvTransform);if(E.alphaMap)D.alphaMap.value=E.alphaMap,$(E.alphaMap,D.alphaMapTransform);if(E.alphaTest>0)D.alphaTest.value=E.alphaTest}function H(D,E){if(D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,D.rotation.value=E.rotation,E.map)D.map.value=E.map,$(E.map,D.mapTransform);if(E.alphaMap)D.alphaMap.value=E.alphaMap,$(E.alphaMap,D.alphaMapTransform);if(E.alphaTest>0)D.alphaTest.value=E.alphaTest}function q(D,E){D.specular.value.copy(E.specular),D.shininess.value=Math.max(E.shininess,0.0001)}function N(D,E){if(E.gradientMap)D.gradientMap.value=E.gradientMap}function G(D,E){if(D.metalness.value=E.metalness,E.metalnessMap)D.metalnessMap.value=E.metalnessMap,$(E.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=E.roughness,E.roughnessMap)D.roughnessMap.value=E.roughnessMap,$(E.roughnessMap,D.roughnessMapTransform);if(E.envMap)D.envMapIntensity.value=E.envMapIntensity}function k(D,E,A){if(D.ior.value=E.ior,E.diffuseRoughness>0){if(D.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)D.diffuseRoughnessMap.value=E.diffuseRoughnessMap,$(E.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(E.sheen>0){if(D.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),D.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)D.sheenColorMap.value=E.sheenColorMap,$(E.sheenColorMap,D.sheenColorMapTransform);if(E.sheenRoughnessMap)D.sheenRoughnessMap.value=E.sheenRoughnessMap,$(E.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(D.clearcoat.value=E.clearcoat,D.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)D.clearcoatMap.value=E.clearcoatMap,$(E.clearcoatMap,D.clearcoatMapTransform);if(E.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,$(E.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(D.clearcoatNormalMap.value=E.clearcoatNormalMap,$(E.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===$9)D.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)D.dispersion.value=E.dispersion;if(E.retroreflectivity>0)D.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(D.iridescence.value=E.iridescence,D.iridescenceIOR.value=E.iridescenceIOR,D.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)D.iridescenceMap.value=E.iridescenceMap,$(E.iridescenceMap,D.iridescenceMapTransform);if(E.iridescenceThicknessMap)D.iridescenceThicknessMap.value=E.iridescenceThicknessMap,$(E.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(E.transmission>0){if(D.transmission.value=E.transmission,D.transmissionSamplerMap.value=A.texture,D.transmissionSamplerSize.value.set(A.width,A.height),E.transmissionMap)D.transmissionMap.value=E.transmissionMap,$(E.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=E.thickness,E.thicknessMap)D.thicknessMap.value=E.thicknessMap,$(E.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=E.attenuationDistance,D.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(D.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)D.anisotropyMap.value=E.anisotropyMap,$(E.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=E.specularIntensity,D.specularColor.value.copy(E.specularColor),E.specularColorMap)D.specularColorMap.value=E.specularColorMap,$(E.specularColorMap,D.specularColorMapTransform);if(E.specularIntensityMap)D.specularIntensityMap.value=E.specularIntensityMap,$(E.specularIntensityMap,D.specularIntensityMapTransform)}function O(D,E){if(E.matcap)D.matcap.value=E.matcap}function M(D,E){let A=Q.get(E).light;D.referencePosition.value.setFromMatrixPosition(A.matrixWorld),D.nearDistance.value=A.shadow.camera.near,D.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function iN(J,Q,$,Z){let K={},W={};function X(A,B){let P=B.program;Z.uniformBlockBinding(A,P,K[A.id])}function Y(A,B){let P=K[A.id];if(P===void 0)O(A),P=U(A),K[A.id]=P,A.addEventListener("dispose",D);let I=B.program;Z.updateUBOMapping(A,I);let V=Q.render.frame;if(W[A.id]!==V)H(A),W[A.id]=V}function U(A){let B=J.createBuffer(),P=A.__size,I=A.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,P,I),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function H(A){let B=K[A.id],P=A.uniforms,I=A.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let V=0,F=P.length;V<F;V++){let R=P[V];if(Array.isArray(R))for(let _=0,j=R.length;_<j;_++)q(R[_],V,_,I);else q(R,V,0,I)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function q(A,B,P,I){if(G(A,B,P,I)===!0){let{__offset:V,value:F}=A;if(Array.isArray(F)){let R=0;for(let _=0;_<F.length;_++){let j=F[_],T=M(j,!0);N(j,A.__data,R),R+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else N(F,A.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,V,A.__data)}}function N(A,B,P){if(typeof A==="number"||typeof A==="boolean")B[P]=A;else if(A.isMatrix3)B[P]=A.elements[0],B[P+1]=A.elements[1],B[P+2]=A.elements[2],B[P+3]=0,B[P+4]=A.elements[3],B[P+5]=A.elements[4],B[P+6]=A.elements[5],B[P+7]=0,B[P+8]=A.elements[6],B[P+9]=A.elements[7],B[P+10]=A.elements[8],B[P+11]=0;else if(ArrayBuffer.isView(A))B.set(A.subarray(0,B.length-P),P);else A.toArray(B,P)}function G(A,B,P,I){let V=A.value,F=B+"_"+P;if(Array.isArray(V)){if(I[F]===void 0)I[F]=[];let R=I[F],_=!1;for(let j=0;j<V.length;j++)if(k(V[j],R,j)===!0)_=!0;return _}return k(V,I,F)}function k(A,B,P){if(B[P]===void 0){if(typeof A==="number"||typeof A==="boolean")B[P]=A;else if(ArrayBuffer.isView(A))B[P]=A.slice();else B[P]=A.clone();return!0}else{let I=B[P];if(typeof A==="number"||typeof A==="boolean"){if(I!==A)return B[P]=A,!0}else if(ArrayBuffer.isView(A))return!0;else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function O(A){let B=A.uniforms,P=0,I=16;for(let F=0,R=B.length;F<R;F++){let _=Array.isArray(B[F])?B[F]:[B[F]];for(let j=0,T=_.length;j<T;j++){let f=_[j],h=Array.isArray(f.value)?f.value:[f.value],v=Array.isArray(B[F])||Array.isArray(f.value),p=P;for(let x=0,s=h.length;x<s;x++){let l=h[x],a=M(l,v),I0=P%I,B0=I0%a.boundary,e=I0+B0;if(P+=B0,e!==0&&I-e<a.storage)P+=I-e;if(x===0)p=P;P+=a.storage}let n=f.type==="int"?Int32Array:f.type==="uint"?Uint32Array:Float32Array;f.__data=new n((P-p)/Float32Array.BYTES_PER_ELEMENT),f.__offset=p}}let V=P%I;if(V>0)P+=I-V;return A.__size=P,A.__cache={},this}function M(A,B){let P={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")P.boundary=4,P.storage=4;else if(A.isVector2)P.boundary=8,P.storage=8;else if(A.isVector3||A.isColor)P.boundary=16,P.storage=12;else if(A.isVector4)P.boundary=16,P.storage=16;else if(A.isMatrix3)P.boundary=16,P.storage=48;else if(A.isMatrix4)P.boundary=16,P.storage=64;else if(A.isTexture)l0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(A))P.boundary=16,P.storage=A.byteLength;else l0("WebGLRenderer: Unsupported uniform value type.",A);if(B===!0)P.boundary=16,P.storage=Math.ceil(P.storage/16)*16;return P}function D(A){let B=A.target;B.removeEventListener("dispose",D),J.deleteBuffer(K[B.id]),delete K[B.id],delete W[B.id]}function E(){for(let A in K)J.deleteBuffer(K[A]);K={},W={}}return{bind:X,update:Y,dispose:E}}var oN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r9=null;function aN(){if(r9===null)r9=new xQ(oN,16,16,r7,i9),r9.name="DFG_LUT",r9.minFilter=B9,r9.magFilter=B9,r9.wrapS=PQ,r9.wrapT=PQ,r9.generateMipmaps=!1,r9.needsUpdate=!0;return r9}class gK{constructor(J={}){let{canvas:Q=tX(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:X=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:U=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:q=!1,reversedDepthBuffer:N=!1,outputBufferType:G=b9}=J;this.isWebGLRenderer=!0;let k;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");k=$.getContextAttributes().alpha}else k=W;let O=G,M=new Set([RZ,OZ,kZ]),D=new Set([b9,_7,zJ,o7,EZ,DZ]),E=new Uint32Array(4),A=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,I=null,V=[],F=[],R=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=n9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,j=!1,T=null,f=null,h=null,v=null;this._outputColorSpace=I7;let p=0,n=0,x=null,s=-1,l=null,a=new T8,I0=new T8,B0=null,e=new i0(0),W0=0,S0=Q.width,x0=Q.height,h0=1,A0=null,N8=null,J8=new T8(0,0,S0,x0),d0=new T8(0,0,S0,x0),q8=!1,Q0=new c7,H0=new pQ,G0=!1,P0=!1,C0=new V8,g0=new w,b0=new T8,W8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z8=!1;function O8(){return x===null?h0:1}let b=$;function p8(z,y){return Q.getContext(z,y)}let a0,f8,E0,z8,c0,s0,m8,C,L,m,Z0,J0,q0,D0,i,t,F0,p0,S,r,$0,Y0,R0;try{let z={alpha:!0,depth:Z,stencil:K,antialias:X,premultipliedAlpha:Y,preserveDrawingBuffer:U,powerPreference:H,failIfMajorPerformanceCaveat:q};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${KX}`);if(Q.addEventListener("webglcontextlost",N0,!1),Q.addEventListener("webglcontextrestored",e0,!1),Q.addEventListener("webglcontextcreationerror",y0,!1),b===null){if(b=p8("webgl2",z),b===null)if(p8("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}z0()}catch(z){throw Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",e0,!1),Q.removeEventListener("webglcontextcreationerror",y0,!1),u0("WebGLRenderer: "+z.message),z}function z0(){if(a0=new YG(b),a0.init(),$0=new dN(b,a0),f8=new aq(b,a0,J,$0),E0=new mN(b,a0),f8.reversedDepthBuffer&&N)E0.buffers.depth.setReversed(!0);f=b.createFramebuffer(),h=b.createFramebuffer(),v=b.createFramebuffer(),z8=new qG(b),c0=new _N,s0=new uN(b,a0,E0,c0,f8,$0,z8),m8=new XG(_),C=new H1(b),Y0=new iq(b,C),L=new UG(b,C,z8,Y0),m=new NG(b,L,C,Y0,z8),p0=new GG(b,f8,s0),i=new rq(c0),Z0=new CN(_,m8,a0,f8,Y0,i),J0=new sN(_,c0),q0=new wN,D0=new yN(a0),F0=new sq(_,m8,E0,m,k,Y),t=new pN(_,m,f8),R0=new iN(b,z8,f8,E0),S=new oq(b,a0,z8),r=new HG(b,a0,z8),z8.programs=Z0.programs,_.capabilities=f8,_.extensions=a0,_.properties=c0,_.renderLists=q0,_.shadowMap=t,_.state=E0,_.info=z8}if(O!==b9)R=new EG(O,Q.width,Q.height,X,Z,K);let _0=new JY(_,b);this.xr=_0,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let z=a0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=a0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return h0},this.setPixelRatio=function(z){if(z===void 0||z===h0)return;h0=z,this.setSize(S0,x0,!1)},this.getSize=function(z){return z.set(S0,x0)},this.setSize=function(z,y,c=!0){if(_0.isPresenting){l0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(S0=z,x0=y,Q.width=Math.floor(z*h0),Q.height=Math.floor(y*h0),c===!0)Q.style.width=z+"px",Q.style.height=y+"px";if(R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,z,y)},this.getDrawingBufferSize=function(z){return z.set(S0*h0,x0*h0).floor()},this.setDrawingBufferSize=function(z,y,c){if(S0=z,x0=y,h0=c,Q.width=Math.floor(z*c),Q.height=Math.floor(y*c),R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,z,y)},this.setEffects=function(z){if(O===b9){u0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let y=0;y<z.length;y++)if(z[y].isOutputPass===!0){l0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(a)},this.getViewport=function(z){return z.copy(J8)},this.setViewport=function(z,y,c,u){if(z.isVector4)J8.set(z.x,z.y,z.z,z.w);else J8.set(z,y,c,u);E0.viewport(a.copy(J8).multiplyScalar(O8()).round())},this.getScissor=function(z){return z.copy(d0)},this.setScissor=function(z,y,c,u){if(z.isVector4)d0.set(z.x,z.y,z.z,z.w);else d0.set(z,y,c,u);E0.scissor(I0.copy(d0).multiplyScalar(O8()).round())},this.getScissorTest=function(){return q8},this.setScissorTest=function(z){E0.setScissorTest(q8=z)},this.setOpaqueSort=function(z){A0=z},this.setTransparentSort=function(z){N8=z},this.getClearColor=function(z){return z.copy(F0.getClearColor())},this.setClearColor=function(){F0.setClearColor(...arguments)},this.getClearAlpha=function(){return F0.getClearAlpha()},this.setClearAlpha=function(){F0.setClearAlpha(...arguments)},this.clear=function(z=!0,y=!0,c=!0){let u=0;if(z){let d=!1;if(x!==null){let k0=x.texture.format;d=M.has(k0)}if(d){let k0=x.texture.type,j0=D.has(k0),O0=F0.getClearColor(),M0=F0.getClearAlpha(),m0=O0.r,n0=O0.g,Y8=O0.b;if(j0)E[0]=m0,E[1]=n0,E[2]=Y8,E[3]=M0,b.clearBufferuiv(b.COLOR,0,E);else A[0]=m0,A[1]=n0,A[2]=Y8,A[3]=M0,b.clearBufferiv(b.COLOR,0,A)}else u|=b.COLOR_BUFFER_BIT}if(y)u|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(c)u|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(u!==0)b.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),T=z},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",e0,!1),Q.removeEventListener("webglcontextcreationerror",y0,!1),R!==null)R.dispose();F0.dispose(),q0.dispose(),D0.dispose(),s0.dispose(),c0.dispose(),m8.dispose(),m.dispose(),L.dispose(),Y0.dispose(),R0.dispose(),Z0.dispose(),_0.dispose(),_0.removeEventListener("sessionstart",XW),_0.removeEventListener("sessionend",YW),b7.stop()};function N0(z){z.preventDefault(),qJ("WebGLRenderer: Context Lost."),j=!0}function e0(){qJ("WebGLRenderer: Context Restored."),j=!1;let z=z8.autoReset,y=t.enabled,c=t.autoUpdate,u=t.needsUpdate,d=t.type;z0(),z8.autoReset=z,t.enabled=y,t.autoUpdate=c,t.needsUpdate=u,t.type=d}function y0(z){u0("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function V0(z){let y=z.target;y.removeEventListener("dispose",V0),K8(y)}function K8(z){y8(z),c0.remove(z)}function y8(z){let y=c0.get(z).programs;if(y!==void 0){if(y.forEach(function(c){Z0.releaseProgram(c)}),z.isShaderMaterial||z.isNodeMaterial)Z0.releaseShaderCache(z)}}this.renderBufferDirect=function(z,y,c,u,d,k0){if(y===null)y=W8;let j0=d.isMesh&&d.matrixWorld.determinantAffine()<0,O0=bY(z,y,c,u,d);E0.setMaterial(u,j0);let M0=c.index,m0=1;if(u.wireframe===!0){if(M0=L.getWireframeAttribute(c),M0===void 0)return;m0=2}let n0=c.drawRange,Y8=c.attributes.position,f0=n0.start*m0,X8=(n0.start+n0.count)*m0;if(k0!==null)f0=Math.max(f0,k0.start*m0),X8=Math.min(X8,(k0.start+k0.count)*m0);if(M0!==null)f0=Math.max(f0,0),X8=Math.min(X8,M0.count);else if(Y8!==void 0&&Y8!==null)f0=Math.max(f0,0),X8=Math.min(X8,Y8.count);let v8=X8-f0;if(v8<0||v8===1/0)return;Y0.setup(d,u,O0,c,M0);let I8,P8=S;if(M0!==null)I8=C.get(M0),P8=r,P8.setIndex(I8);if(d.isMesh)if(u.wireframe===!0)E0.setLineWidth(u.wireframeLinewidth*O8()),P8.setMode(b.LINES);else P8.setMode(b.TRIANGLES);else if(d.isLine){let t8=u.linewidth;if(t8===void 0)t8=1;if(E0.setLineWidth(t8*O8()),d.isLineSegments)P8.setMode(b.LINES);else if(d.isLineLoop)P8.setMode(b.LINE_LOOP);else P8.setMode(b.LINE_STRIP)}else if(d.isPoints)P8.setMode(b.POINTS);else if(d.isSprite)P8.setMode(b.TRIANGLES);if(d.isBatchedMesh)if(!a0.get("WEBGL_multi_draw")){let{_multiDrawStarts:t8,_multiDrawCounts:v0,_multiDrawCount:W9}=d,R8=M0?C.get(M0).bytesPerElement:1,h7=c0.get(u).currentProgram.getUniforms();for(let e8=0;e8<W9;e8++)h7.setValue(b,"_gl_DrawID",e8),P8.render(t8[e8]/R8,v0[e8])}else P8.renderMultiDraw(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount);else if(d.isInstancedMesh)P8.renderInstances(f0,v8,d.count);else if(c.isInstancedBufferGeometry){let t8=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,v0=Math.min(c.instanceCount,t8);P8.renderInstances(f0,v8,v0)}else P8.render(f0,v8)};function L9(z,y,c,u){if(T!==null&&z.isNodeMaterial)T.setObject(u,z);if(G0===!0)i.setState(z,c,!1);if(z.transparent===!0&&z.side===U9&&z.forceSinglePass===!1)z.side=$9,z.needsUpdate=!0,i6(z,y,u),z.side=S6,z.needsUpdate=!0,i6(z,y,u),z.side=U9;else i6(z,y,u)}this.compile=function(z,y,c=null){if(c===null)c=z;if(T!==null)T.renderStart(z,y,c);if(I=D0.get(c),I.init(y),F.push(I),c.traverseVisible(function(d){if(d.isLight&&d.layers.test(y.layers)){if(I.pushLight(d),d.castShadow)I.pushShadow(d)}}),z!==c)z.traverseVisible(function(d){if(d.isLight&&d.layers.test(y.layers)){if(I.pushLight(d),d.castShadow)I.pushShadow(d)}});if(I.setupLights(),T!==null)T.updateLights(I.state.lightsArray);if(P0=this.localClippingEnabled,G0=i.init(this.clippingPlanes,P0),G0===!0)i.setGlobalState(this.clippingPlanes,y);if(T!==null)t.render(I.state.shadowsArray,c,y);let u=new Set;if(z.traverse(function(d){if(!(d.isMesh||d.isPoints||d.isLine||d.isSprite))return;let k0=d.material;if(k0)if(Array.isArray(k0))for(let j0=0;j0<k0.length;j0++){let O0=k0[j0];L9(O0,c,y,d),u.add(O0)}else L9(k0,c,y,d),u.add(k0)}),I=F.pop(),T!==null)T.renderEnd();return u},this.compileAsync=function(z,y,c=null){let u=this.compile(z,y,c);return new Promise((d)=>{function k0(){if(u.forEach(function(j0){let M0=c0.get(j0).currentProgram;if(M0===void 0||M0.isReady())u.delete(j0)}),u.size===0){d(z);return}setTimeout(k0,10)}if(a0.get("KHR_parallel_shader_compile")!==null)k0();else setTimeout(k0,10)})};let B$=null;function fY(z){if(B$)B$(z)}function XW(){b7.stop()}function YW(){b7.start()}let b7=new h5;if(b7.setAnimationLoop(fY),typeof self!=="undefined")b7.setContext(self);this.setAnimationLoop=function(z){B$=z,_0.setAnimationLoop(z),z===null?b7.stop():b7.start()},_0.addEventListener("sessionstart",XW),_0.addEventListener("sessionend",YW),this.render=function(z,y){if(y!==void 0&&y.isCamera!==!0){u0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(T!==null)T.renderStart(z,y);let c=_0.enabled===!0&&_0.isPresenting===!0,u=R!==null&&(x===null||c)&&R.begin(_,x);if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(_0.enabled===!0&&_0.isPresenting===!0&&(R===null||R.isCompositing()===!1)){if(_0.cameraAutoUpdate===!0)_0.updateCamera(y);y=_0.getCamera()}if(z.isScene===!0)z.onBeforeRender(_,z,y,x);if(I=D0.get(z,F.length),I.init(y),I.state.textureUnits=s0.getTextureUnits(),F.push(I),C0.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera)H0.setFromArrayCamera(y);else Q0.setFromProjectionMatrix(C0,$K,y.reversedDepth);if(P0=this.localClippingEnabled,G0=i.init(this.clippingPlanes,P0),P=q0.get(z,V.length),P.init(),V.push(P),this.info.render.frame++,_0.enabled===!0&&_0.isPresenting===!0){let j0=_.xr.getDepthSensingMesh();if(j0!==null)A$(j0,y,-1/0,_.sortObjects)}if(A$(z,y,0,_.sortObjects),P.finish(),T!==null)T.updateLights(I.state.lightsArray);if(_.sortObjects===!0)P.sort(A0,N8);if(Z8=_0.enabled===!1||_0.isPresenting===!1||_0.hasDepthSensing()===!1,Z8)F0.addToRenderList(P,z);if(this.info.autoReset===!0)this.info.reset();if(G0===!0)i.beginShadows();let d=I.state.shadowsArray;if(t.render(d,z,y),G0===!0)i.endShadows();if((u&&R.hasRenderPass())===!1){let{opaque:j0,transmissive:O0}=P;if(I.setupLights(),y.isArrayCamera){let M0=y.cameras;if(O0.length>0)for(let m0=0,n0=M0.length;m0<n0;m0++){let Y8=M0[m0];HW(j0,O0,z,Y8)}if(Z8)F0.render(z);for(let m0=0,n0=M0.length;m0<n0;m0++){let Y8=M0[m0];UW(P,z,Y8,Y8.viewport)}}else{if(O0.length>0)HW(j0,O0,z,y);if(Z8)F0.render(z);UW(P,z,y)}}if(x!==null&&n===0)s0.updateMultisampleRenderTarget(x),s0.updateRenderTargetMipmap(x);if(u)R.end(_);if(z.isScene===!0)z.onAfterRender(_,z,y);if(Y0.resetDefaultState(),s=-1,l=null,F.pop(),F.length>0){if(I=F[F.length-1],s0.setTextureUnits(I.state.textureUnits),G0===!0)i.setGlobalState(_.clippingPlanes,I.state.camera)}else I=null;if(V.pop(),V.length>0)P=V[V.length-1];else P=null;if(T!==null)T.renderEnd()};function A$(z,y,c,u){if(z.visible===!1)return;if(z.layers.test(y.layers)){if(z.isGroup)c=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(y)}else if(z.isLight){if(I.pushLight(z),z.castShadow)I.pushShadow(z)}else if(z.isSprite){let j0=y.isArrayCamera?H0:Q0;if(!z.frustumCulled||z.intersectsFrustum(j0)){if(u)b0.setFromMatrixPosition(z.matrixWorld).applyMatrix4(C0);let O0=m.update(z),M0=z.material;if(M0.visible)P.push(z,O0,M0,c,b0.z,null,y)}}else if(z.isMesh||z.isLine||z.isPoints){let j0=y.isArrayCamera?H0:Q0;if(!z.frustumCulled||z.intersectsFrustum(j0)){let O0=m.update(z),M0=z.material;if(u){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();b0.copy(z.boundingSphere.center)}else{if(O0.boundingSphere===null)O0.computeBoundingSphere();b0.copy(O0.boundingSphere.center)}b0.applyMatrix4(z.matrixWorld).applyMatrix4(C0)}if(Array.isArray(M0)){let m0=O0.groups;for(let n0=0,Y8=m0.length;n0<Y8;n0++){let f0=m0[n0],X8=M0[f0.materialIndex];if(X8&&X8.visible)P.push(z,O0,X8,c,b0.z,f0,y)}}else if(M0.visible)P.push(z,O0,M0,c,b0.z,null,y)}}}let k0=z.children;for(let j0=0,O0=k0.length;j0<O0;j0++)A$(k0[j0],y,c,u)}function UW(z,y,c,u){let{opaque:d,transmissive:k0,transparent:j0}=z;if(I.setupLightsView(c),G0===!0)i.setGlobalState(_.clippingPlanes,c);if(u)E0.viewport(a.copy(u));if(d.length>0)uJ(d,y,c);if(k0.length>0)uJ(k0,y,c);if(j0.length>0)uJ(j0,y,c);E0.buffers.depth.setTest(!0),E0.buffers.depth.setMask(!0),E0.buffers.color.setMask(!0),E0.setPolygonOffset(!1)}function HW(z,y,c,u){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[u.id]===void 0){let f0=a0.has("EXT_color_buffer_half_float")||a0.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[u.id]=new P9(1,1,{generateMipmaps:!0,type:f0?i9:b9,minFilter:v6,samples:Math.max(4,f8.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:U8.workingColorSpace})}let k0=I.state.transmissionRenderTarget[u.id],j0=u.viewport||a;k0.setSize(j0.z*_.transmissionResolutionScale,j0.w*_.transmissionResolutionScale);let O0=_.getRenderTarget(),M0=_.getActiveCubeFace(),m0=_.getActiveMipmapLevel();if(_.setRenderTarget(k0),_.getClearColor(e),W0=_.getClearAlpha(),W0<1)_.setClearColor(16777215,0.5);if(_.clear(),Z8)F0.render(c);let n0=_.toneMapping;_.toneMapping=n9;let Y8=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(I.setupLightsView(u),G0===!0)i.setGlobalState(_.clippingPlanes,u);if(uJ(z,c,u),s0.updateMultisampleRenderTarget(k0),s0.updateRenderTargetMipmap(k0),a0.has("WEBGL_multisampled_render_to_texture")===!1){let f0=!1;for(let X8=0,v8=y.length;X8<v8;X8++){let I8=y[X8],{object:P8,geometry:t8,material:v0,group:W9}=I8;if(v0.side===U9&&P8.layers.test(u.layers)){let R8=v0.side;v0.side=$9,v0.needsUpdate=!0,qW(P8,c,u,t8,v0,W9),v0.side=R8,v0.needsUpdate=!0,f0=!0}}if(f0===!0)s0.updateMultisampleRenderTarget(k0),s0.updateRenderTargetMipmap(k0)}if(_.setRenderTarget(O0,M0,m0),_.setClearColor(e,W0),Y8!==void 0)u.viewport=Y8;_.toneMapping=n0}function uJ(z,y,c){let u=y.isScene===!0?y.overrideMaterial:null;for(let d=0,k0=z.length;d<k0;d++){let j0=z[d],{object:O0,geometry:M0,group:m0}=j0,n0=j0.material;if(n0.allowOverride===!0&&u!==null)n0=u;if(O0.layers.test(c.layers))qW(O0,y,c,M0,n0,m0)}}function qW(z,y,c,u,d,k0){if(T!==null&&d.isNodeMaterial)T.setObject(z,d);if(z.onBeforeRender(_,y,c,u,d,k0),z.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),d.onBeforeRender(_,y,c,u,z,k0),d.transparent===!0&&d.side===U9&&d.forceSinglePass===!1)d.side=$9,d.needsUpdate=!0,_.renderBufferDirect(c,y,u,d,z,k0),d.side=S6,d.needsUpdate=!0,_.renderBufferDirect(c,y,u,d,z,k0),d.side=U9;else _.renderBufferDirect(c,y,u,d,z,k0);z.onAfterRender(_,y,c,u,d,k0)}function GW(z){let y=0;for(let c of z)if(c.texture!==null)y++;return y}function i6(z,y,c){if(y.isScene!==!0)y=W8;let u=c0.get(z),d=I.state.lights,k0=I.state.shadowsArray,j0=d.state.version,O0=Z0.getParameters(z,d.state,k0,y,c,I.state.lightProbeGridArray),M0=Z0.getProgramCacheKey(O0),m0=u.programs;u.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?y.environment:null,u.fog=y.fog;let n0=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;if(u.envMap=m8.get(z.envMap||u.environment,n0),u.envMapRotation=u.environment!==null&&z.envMap===null?y.environmentRotation:z.envMapRotation,m0===void 0)z.addEventListener("dispose",V0),m0=new Map,u.programs=m0,u.programVariants=new Map;let Y8=m0.get(M0);if(Y8!==void 0){if(u.currentProgram===Y8&&u.lightsStateVersion===j0)return FW(z,O0),Y8}else{if(O0.uniforms=Z0.getUniforms(z),T!==null&&z.isNodeMaterial)T.build(z,c,O0);z.onBeforeCompile(O0,_),Y8=Z0.acquireProgram(O0,M0),m0.set(M0,Y8),u.uniforms=O0.uniforms}let f0=u.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)f0.clippingPlanes=i.uniform;if(FW(z,O0),u.needsLights=xY(z),u.lightsStateVersion=j0,u.needsLights)f0.ambientLightColor.value=d.state.ambient,f0.sunLights.value=d.state.sun,f0.sunLightShadows.value=d.state.sunShadow,f0.directionalLights.value=d.state.directional,f0.directionalLightShadows.value=d.state.directionalShadow,f0.spotLights.value=d.state.spot,f0.spotLightShadows.value=d.state.spotShadow,f0.rectAreaLights.value=d.state.rectArea,f0.ltc_1.value=d.state.rectAreaLTC1,f0.ltc_2.value=d.state.rectAreaLTC2,f0.pointLights.value=d.state.point,f0.pointLightShadows.value=d.state.pointShadow,f0.hemisphereLights.value=d.state.hemi,f0.sunShadowMatrix.value=d.state.sunShadowMatrix,f0.sunShadowCascade.value=d.state.sunShadowCascade,f0.directionalShadowMatrix.value=d.state.directionalShadowMatrix,f0.spotLightMatrix.value=d.state.spotLightMatrix,f0.spotLightMap.value=d.state.spotLightMap,f0.pointShadowMatrix.value=d.state.pointShadowMatrix;return u.numLightProbeGrids=GW(I.state.lightProbeGridArray),u.currentProgram=Y8,u.uniformsList=null,Y8}function yY(z,y,c,u,d){let k0=c0.get(z),j0=k0.currentProgram.id+","+u+","+d,O0=k0.programVariants.get(j0);if(O0===void 0)O0=i6(z,y,c),k0.programVariants.set(j0,O0);else k0.currentProgram=O0,k0.uniformsList=null,k0.outputColorSpace=u,k0.toneMapping=d;return O0}function NW(z){if(z.uniformsList===null){let y=z.currentProgram.getUniforms();z.uniformsList=hJ.seqWithValue(y.seq,z.uniforms)}return z.uniformsList}function FW(z,y){let c=c0.get(z);c.outputColorSpace=y.outputColorSpace,c.batching=y.batching,c.batchingColor=y.batchingColor,c.instancing=y.instancing,c.instancingColor=y.instancingColor,c.instancingMorph=y.instancingMorph,c.skinning=y.skinning,c.morphTargets=y.morphTargets,c.morphNormals=y.morphNormals,c.morphColors=y.morphColors,c.morphTargetsCount=y.morphTargetsCount,c.numClippingPlanes=y.numClippingPlanes,c.numIntersection=y.numClipIntersection,c.vertexAlphas=y.vertexAlphas,c.vertexTangents=y.vertexTangents,c.toneMapping=y.toneMapping}function bY(z,y,c,u,d){if(y.isScene!==!0)y=W8;s0.resetTextureUnits();let k0=y.fog,j0=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?y.environment:null,O0=x===null?_.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:U8.workingColorSpace,M0=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,m0=m8.get(u.envMap||j0,M0),n0=u.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,Y8=!!c.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),f0=!!c.morphAttributes.position,X8=!!c.morphAttributes.normal,v8=!!c.morphAttributes.color,I8=n9;if(u.toneMapped){if(x===null||x.isXRRenderTarget===!0)I8=_.toneMapping}let P8=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,t8=P8!==void 0?P8.length:0,v0=c0.get(u),W9=I.state.lights;if(G0===!0){if(P0===!0||z!==l){let w8=z===l&&u.id===s;i.setState(u,z,w8)}}let R8=!1,h7=!1;if(u.version===v0.__version){if(v0.needsLights&&v0.lightsStateVersion!==W9.state.version)R8=!0;else if(d.isBatchedMesh&&v0.batching===!1)R8=!0;else if(!d.isBatchedMesh&&v0.batching===!0)R8=!0;else if(d.isBatchedMesh&&v0.batchingColor===!0&&d._colorsTexture===null)R8=!0;else if(d.isBatchedMesh&&v0.batchingColor===!1&&d._colorsTexture!==null)R8=!0;else if(d.isInstancedMesh&&v0.instancing===!1)R8=!0;else if(!d.isInstancedMesh&&v0.instancing===!0)R8=!0;else if(d.isSkinnedMesh&&v0.skinning===!1)R8=!0;else if(!d.isSkinnedMesh&&v0.skinning===!0)R8=!0;else if(d.isInstancedMesh&&v0.instancingColor===!0&&d.instanceColor===null)R8=!0;else if(d.isInstancedMesh&&v0.instancingColor===!1&&d.instanceColor!==null)R8=!0;else if(d.isInstancedMesh&&v0.instancingMorph===!0&&d.morphTexture===null)R8=!0;else if(d.isInstancedMesh&&v0.instancingMorph===!1&&d.morphTexture!==null)R8=!0;else if(v0.envMap!==m0)R8=!0;else if(u.fog===!0&&v0.fog!==k0)R8=!0;else if(v0.numClippingPlanes!==void 0&&(v0.numClippingPlanes!==i.numPlanes||v0.numIntersection!==i.numIntersection))R8=!0;else if(v0.vertexAlphas!==n0)R8=!0;else if(v0.vertexTangents!==Y8)R8=!0;else if(v0.morphTargets!==f0)R8=!0;else if(v0.morphNormals!==X8)R8=!0;else if(v0.morphColors!==v8)R8=!0;else if(v0.morphTargetsCount!==t8)R8=!0;else if(v0.numLightProbeGrids!==GW(I.state.lightProbeGridArray))R8=!0;else if(v0.outputColorSpace!==O0||v0.toneMapping!==I8)h7=!0}else R8=!0,v0.__version=u.version;let e8=v0.currentProgram;if(R8===!0||h7===!0){if(e8=h7===!0?yY(u,y,d,O0,I8):i6(u,y,d),T&&u.isNodeMaterial)T.onUpdateProgram(u,e8,v0)}let dJ=!1,V7=!1,x7=!1,E8=e8.getUniforms(),n8=v0.uniforms;if(E0.useProgram(e8.program))dJ=!0,V7=!0,x7=!0;if(u.id!==s)s=u.id,V7=!0;if(dJ||l!==z){if(E0.buffers.depth.getReversed()&&z.reversedDepth!==!0)z._reversedDepth=!0,z.updateProjectionMatrix();E8.setValue(b,"projectionMatrix",z.projectionMatrix),E8.setValue(b,"viewMatrix",z.matrixWorldInverse);let u8=E8.map.cameraPosition;if(u8!==void 0)u8.setValue(b,g0.setFromMatrixPosition(z.matrixWorld));if(f8.logarithmicDepthBuffer)E8.setValue(b,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)E8.setValue(b,"isOrthographic",z.isOrthographicCamera===!0);if(l!==z)l=z,V7=!0,x7=!0}if(v0.needsLights){if(W9.state.sunShadowMap.length>0)E8.setValue(b,"sunShadowMap",W9.state.sunShadowMap,s0);if(W9.state.directionalShadowMap.length>0)E8.setValue(b,"directionalShadowMap",W9.state.directionalShadowMap,s0);if(W9.state.spotShadowMap.length>0)E8.setValue(b,"spotShadowMap",W9.state.spotShadowMap,s0);if(W9.state.pointShadowMap.length>0)E8.setValue(b,"pointShadowMap",W9.state.pointShadowMap,s0)}if(d.isSkinnedMesh){E8.setOptional(b,d,"bindMatrix"),E8.setOptional(b,d,"bindMatrixInverse");let w8=d.skeleton;if(w8){if(w8.boneTexture===null)w8.computeBoneTexture();E8.setValue(b,"boneTexture",w8.boneTexture,s0)}}if(d.isBatchedMesh){if(E8.setOptional(b,d,"batchingTexture"),E8.setValue(b,"batchingTexture",d._matricesTexture,s0),E8.setOptional(b,d,"batchingIdTexture"),E8.setValue(b,"batchingIdTexture",d._indirectTexture,s0),E8.setOptional(b,d,"batchingColorTexture"),d._colorsTexture!==null)E8.setValue(b,"batchingColorTexture",d._colorsTexture,s0)}let T9=c.morphAttributes;if(T9.position!==void 0||T9.normal!==void 0||T9.color!==void 0)p0.update(d,c,e8);if(V7||v0.receiveShadow!==d.receiveShadow)v0.receiveShadow=d.receiveShadow,E8.setValue(b,"receiveShadow",d.receiveShadow);if((u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial)&&u.envMap===null&&y.environment!==null)n8.envMapIntensity.value=y.environmentIntensity;if(n8.dfgLUT!==void 0)n8.dfgLUT.value=aN();if(V7){if(E8.setValue(b,"toneMappingExposure",_.toneMappingExposure),v0.needsLights)hY(n8,x7);if(k0&&u.fog===!0)J0.refreshFogUniforms(n8,k0);if(J0.refreshMaterialUniforms(n8,u,h0,x0,I.state.transmissionRenderTarget[z.id]),v0.needsLights&&v0.numLightProbeGrids>0){let w8=B,u8=0;for(let m9 of I.state.lightProbeGridArray){if(m9.texture===null)continue;w8.textures[u8]=m9.texture,w8.min[u8]=m9.boundingBox.min,w8.max[u8]=m9.boundingBox.max,w8.resolution[u8]=m9.resolution,w8.intensity[u8]=m9.intensity,u8++}for(let m9 in w8)w8[m9].length=u8;n8.probesSH.value=w8.textures,n8.probesMin.value=w8.min,n8.probesMax.value=w8.max,n8.probesResolution.value=w8.resolution,n8.probesIntensity.value=w8.intensity}hJ.upload(b,NW(v0),n8,s0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)hJ.upload(b,NW(v0),n8,s0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)E8.setValue(b,"center",d.center);if(E8.setValue(b,"modelViewMatrix",d.modelViewMatrix),E8.setValue(b,"normalMatrix",d.normalMatrix),E8.setValue(b,"modelMatrix",d.matrixWorld),u.uniformsGroups!==void 0){let w8=u.uniformsGroups;for(let u8=0,m9=w8.length;u8<m9;u8++){let DW=w8[u8];R0.update(DW,e8),R0.bind(DW,e8)}}return e8}function hY(z,y){z.ambientLightColor.needsUpdate=y,z.sunLights.needsUpdate=y,z.sunLightShadows.needsUpdate=y,z.directionalLights.needsUpdate=y,z.directionalLightShadows.needsUpdate=y,z.pointLights.needsUpdate=y,z.pointLightShadows.needsUpdate=y,z.spotLights.needsUpdate=y,z.spotLightShadows.needsUpdate=y,z.rectAreaLights.needsUpdate=y,z.hemisphereLights.needsUpdate=y}function xY(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return p},this.getActiveMipmapLevel=function(){return n},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(z,y,c){let u=c0.get(z);if(u.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,u.__autoAllocateDepthBuffer===!1)u.__useRenderToTexture=!1;c0.get(z.texture).__webglTexture=y,c0.get(z.depthTexture).__webglTexture=u.__autoAllocateDepthBuffer?void 0:c,u.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,y){let c=c0.get(z);c.__webglFramebuffer=y,c.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(z,y=0,c=0){x=z,p=y,n=c;let u=null,d=!1,k0=!1;if(z){let O0=c0.get(z);if(O0.__useDefaultFramebuffer!==void 0){E0.bindFramebuffer(b.FRAMEBUFFER,O0.__webglFramebuffer),a.copy(z.viewport),I0.copy(z.scissor),B0=z.scissorTest,E0.viewport(a),E0.scissor(I0),E0.setScissorTest(B0),s=-1;return}else if(O0.__webglFramebuffer===void 0)s0.setupRenderTarget(z);else if(O0.__hasExternalTextures)s0.rebindTextures(z,c0.get(z.texture).__webglTexture,c0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let n0=z.depthTexture;if(O0.__boundDepthTexture!==n0){if(n0!==null&&c0.has(n0)&&(z.width!==n0.image.width||z.height!==n0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");s0.setupDepthRenderbuffer(z)}}let M0=z.texture;if(M0.isData3DTexture||M0.isDataArrayTexture||M0.isCompressedArrayTexture)k0=!0;let m0=c0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(m0[y]))u=m0[y][c];else u=m0[y];d=!0}else if(z.samples>0&&s0.useMultisampledRTT(z)===!1)u=c0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(m0))u=m0[c];else u=m0;a.copy(z.viewport),I0.copy(z.scissor),B0=z.scissorTest}else a.copy(J8).multiplyScalar(h0).round(),I0.copy(d0).multiplyScalar(h0).round(),B0=q8;if(c!==0)u=f;if(E0.bindFramebuffer(b.FRAMEBUFFER,u))E0.drawBuffers(z,u);if(E0.viewport(a),E0.scissor(I0),E0.setScissorTest(B0),d){let O0=c0.get(z.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+y,O0.__webglTexture,c)}else if(k0){let O0=y;for(let M0=0;M0<z.textures.length;M0++){let m0=c0.get(z.textures[M0]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+M0,m0.__webglTexture,c,O0)}}else if(z!==null&&c!==0){let O0=c0.get(z.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,O0.__webglTexture,c)}s=-1};function EW(z){let y=c0.get(z);if(y.__readFormat!==z.format||y.__readType!==z.type)y.__readFormat=z.format,y.__readType=z.type,y.__formatReadable=f8.textureFormatReadable(z.format),y.__typeReadable=f8.textureTypeReadable(z.type);return y}if(this.readRenderTargetPixels=function(z,y,c,u,d,k0,j0,O0=0){if(!(z&&z.isWebGLRenderTarget)){u0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let M0=c0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&j0!==void 0)M0=M0[j0];if(Array.isArray(M0))M0=M0[0];if(M0){let m0=E0.getBoundFramebuffer(b.READ_FRAMEBUFFER);E0.bindFramebuffer(b.READ_FRAMEBUFFER,M0);try{let n0=z.textures[O0],Y8=n0.format,f0=n0.type;if(z.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+O0);let X8=EW(n0);if(X8.__formatReadable===!1){u0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(X8.__typeReadable===!1){u0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=z.width-u&&(c>=0&&c<=z.height-d))b.readPixels(y,c,u,d,$0.convert(Y8),$0.convert(f0),k0)}finally{E0.bindFramebuffer(b.READ_FRAMEBUFFER,m0)}}},this.readRenderTargetPixelsAsync=async function(z,y,c,u,d,k0,j0,O0=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let M0=c0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&j0!==void 0)M0=M0[j0];if(Array.isArray(M0))M0=M0[0];if(M0)if(y>=0&&y<=z.width-u&&(c>=0&&c<=z.height-d)){let m0=E0.getBoundFramebuffer(b.READ_FRAMEBUFFER);E0.bindFramebuffer(b.READ_FRAMEBUFFER,M0);let n0=z.textures[O0],Y8=n0.format,f0=n0.type;if(z.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+O0);let X8=EW(n0);if(X8.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(X8.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let v8=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,v8),b.bufferData(b.PIXEL_PACK_BUFFER,k0.byteLength,b.STREAM_READ),b.readPixels(y,c,u,d,$0.convert(Y8),$0.convert(f0),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),E0.bindFramebuffer(b.READ_FRAMEBUFFER,m0);let I8=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await J5(b,I8,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,v8),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,k0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(v8),b.deleteSync(I8),k0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,y=null,c=0){let u=Math.pow(2,-c),d=Math.floor(z.image.width*u),k0=Math.floor(z.image.height*u),j0=y!==null?y.x:0,O0=y!==null?y.y:0;s0.setTexture2D(z,0),E0.activeTexture(b.TEXTURE0),b.copyTexSubImage2D(b.TEXTURE_2D,c,0,0,j0,O0,d,k0),E0.unbindTexture()},this.copyTextureToTexture=function(z,y,c=null,u=null,d=0,k0=0){let j0,O0,M0,m0,n0,Y8,f0,X8,v8,I8=z.isCompressedTexture?z.mipmaps[k0]:z.image;if(c!==null)j0=c.max.x-c.min.x,O0=c.max.y-c.min.y,M0=c.isBox3?c.max.z-c.min.z:1,m0=c.min.x,n0=c.min.y,Y8=c.isBox3?c.min.z:0;else{let E8=Math.pow(2,-d);if(j0=Math.floor(z.width*E8),O0=Math.floor(z.height*E8),z.isDataArrayTexture)M0=I8.depth;else if(z.isData3DTexture)M0=Math.floor(I8.depth*E8);else M0=1;m0=0,n0=0,Y8=0}if(u!==null)f0=u.x,X8=u.y,v8=u.z;else f0=0,X8=0,v8=0;let P8=$0.convert(y.format),t8=$0.convert(y.type),v0;if(y.isData3DTexture)s0.setTexture3D(y,0),v0=b.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)s0.setTexture2DArray(y,0),v0=b.TEXTURE_2D_ARRAY;else s0.setTexture2D(y,0),v0=b.TEXTURE_2D;E0.activeTexture(b.TEXTURE0),E0.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,y.flipY),E0.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),E0.pixelStorei(b.UNPACK_ALIGNMENT,y.unpackAlignment);let W9=E0.getParameter(b.UNPACK_ROW_LENGTH),R8=E0.getParameter(b.UNPACK_IMAGE_HEIGHT),h7=E0.getParameter(b.UNPACK_SKIP_PIXELS),e8=E0.getParameter(b.UNPACK_SKIP_ROWS),dJ=E0.getParameter(b.UNPACK_SKIP_IMAGES);E0.pixelStorei(b.UNPACK_ROW_LENGTH,I8.width),E0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,I8.height),E0.pixelStorei(b.UNPACK_SKIP_PIXELS,m0),E0.pixelStorei(b.UNPACK_SKIP_ROWS,n0),E0.pixelStorei(b.UNPACK_SKIP_IMAGES,Y8);let V7=z.isDataArrayTexture||z.isData3DTexture,x7=y.isDataArrayTexture||y.isData3DTexture;if(z.isDepthTexture){let E8=c0.get(z),n8=c0.get(y),T9=c0.get(E8.__renderTarget),w8=c0.get(n8.__renderTarget);E0.bindFramebuffer(b.READ_FRAMEBUFFER,T9.__webglFramebuffer),E0.bindFramebuffer(b.DRAW_FRAMEBUFFER,w8.__webglFramebuffer);for(let u8=0;u8<M0;u8++){if(V7)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,c0.get(z).__webglTexture,d,Y8+u8),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,c0.get(y).__webglTexture,k0,v8+u8);b.blitFramebuffer(m0,n0,m0+j0,n0+O0,f0,X8,f0+j0,X8+O0,b.DEPTH_BUFFER_BIT,b.NEAREST)}E0.bindFramebuffer(b.READ_FRAMEBUFFER,null),E0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(d!==0||z.isRenderTargetTexture||c0.has(z)){let E8=c0.get(z),n8=c0.get(y);E0.bindFramebuffer(b.READ_FRAMEBUFFER,h),E0.bindFramebuffer(b.DRAW_FRAMEBUFFER,v);for(let T9=0;T9<M0;T9++){if(V7)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,E8.__webglTexture,d,Y8+T9);else b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,E8.__webglTexture,d);if(x7)b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,n8.__webglTexture,k0,v8+T9);else b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,n8.__webglTexture,k0);if(d!==0)b.blitFramebuffer(m0,n0,m0+j0,n0+O0,f0,X8,f0+j0,X8+O0,b.COLOR_BUFFER_BIT,b.NEAREST);else if(x7)b.copyTexSubImage3D(v0,k0,f0,X8,v8+T9,m0,n0,j0,O0);else b.copyTexSubImage2D(v0,k0,f0,X8,m0,n0,j0,O0)}E0.bindFramebuffer(b.READ_FRAMEBUFFER,null),E0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(x7)if(z.isDataTexture||z.isData3DTexture)b.texSubImage3D(v0,k0,f0,X8,v8,j0,O0,M0,P8,t8,I8.data);else if(y.isCompressedArrayTexture)b.compressedTexSubImage3D(v0,k0,f0,X8,v8,I8.width,I8.height,M0,P8,I8.data);else b.texSubImage3D(v0,k0,f0,X8,v8,j0,O0,M0,P8,t8,I8);else if(z.isDataTexture)b.texSubImage2D(b.TEXTURE_2D,k0,f0,X8,j0,O0,P8,t8,I8.data);else if(z.isCompressedTexture)b.compressedTexSubImage2D(b.TEXTURE_2D,k0,f0,X8,I8.width,I8.height,P8,I8.data);else b.texSubImage2D(b.TEXTURE_2D,k0,f0,X8,j0,O0,P8,t8,I8);if(E0.pixelStorei(b.UNPACK_ROW_LENGTH,W9),E0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,R8),E0.pixelStorei(b.UNPACK_SKIP_PIXELS,h7),E0.pixelStorei(b.UNPACK_SKIP_ROWS,e8),E0.pixelStorei(b.UNPACK_SKIP_IMAGES,dJ),k0===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0)b.generateMipmap(v0);E0.unbindTexture()},this.initRenderTarget=function(z){if(c0.get(z).__webglFramebuffer===void 0)s0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)s0.setTextureCube(z,0);else if(z.isData3DTexture)s0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)s0.setTexture2DArray(z,0);else s0.setTexture2D(z,0);E0.unbindTexture()},this.resetState=function(){p=0,n=0,x=null,E0.reset(),Y0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $K}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=U8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=U8._getUnpackColorSpace()}}var e9={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},G8=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +200€",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+100€ Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],$Y=[0,50,100,200],pK=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra 200€.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras 200€).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras 200€).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras 200€.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras 150€.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas 75€.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas 25€ por cada casa y 100€ por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das 25€ a cada jugador.",action:"payEach",amount:25}],mK=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras 200€.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras 100€.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas 50€.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras 30€ de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras 50€.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas 100€.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras 100€.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas 50€.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: 40€ por casa y 115€ por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra 200€.",action:"moveTo",target:0}],f7=[{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna 3D",color:"#2ca657",hex:2926167},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco 3D",color:"#4c8ed1",hex:5017297},{id:"car",emoji:"\uD83C\uDFCE️",label:"Deportivo 3D",color:"#7564b3",hex:7693491},{id:"crown",emoji:"\uD83D\uDC51",label:"Corona Oro 3D",color:"#cc6690",hex:13395600},{id:"guitar",emoji:"\uD83C\uDFB8",label:"Guitarra 3D",color:"#df8330",hex:14648112},{id:"bag",emoji:"\uD83C\uDF92",label:"Mochila IES 3D",color:"#2ba0a3",hex:2859171}];var ZY={type:"change"},dK={type:"start"},WY={type:"end"},q$=new e7,KY=new M9,rN=Math.cos(70*w7.DEG2RAD),c8=new w,F9=2*Math.PI,L8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uK=0.000001;class lK extends Z${constructor(J,Q=null){super(J,Q);if(this.state=L8.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:A7.ROTATE,MIDDLE:A7.DOLLY,RIGHT:A7.PAN},this.touches={ONE:P7.ROTATE,TWO:P7.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new A9,this._lastTargetPosition=new w,this._quat=new A9().setFromUnitVectors(J.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fJ,this._sphericalDelta=new fJ,this._scale=1,this._panOffset=new w,this._rotateStart=new o,this._rotateEnd=new o,this._rotateDelta=new o,this._panStart=new o,this._panEnd=new o,this._panDelta=new o,this._dollyStart=new o,this._dollyEnd=new o,this._dollyDelta=new o,this._dollyDirection=new w,this._mouse=new o,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eN.bind(this),this._onPointerDown=tN.bind(this),this._onPointerUp=JF.bind(this),this._onContextMenu=YF.bind(this),this._onMouseWheel=ZF.bind(this),this._onKeyDown=KF.bind(this),this._onTouchStart=WF.bind(this),this._onTouchMove=XF.bind(this),this._onMouseDown=QF.bind(this),this._onMouseMove=$F.bind(this),this._interceptControlDown=UF.bind(this),this._interceptControlUp=HF.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=L8.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ZY),this.update(),this.state=L8.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if(c8.copy(Q).sub(this.target),c8.applyQuaternion(this._quat),this._spherical.setFromVector3(c8),this.autoRotate&&this.state===L8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=F9;else if($>Math.PI)$-=F9;if(Z<-Math.PI)Z+=F9;else if(Z>Math.PI)Z-=F9;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let W=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=W!=this._spherical.radius}if(c8.setFromSpherical(this._spherical),c8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(c8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let W=null;if(this.object.isPerspectiveCamera){let X=c8.length();W=this._clampDistance(X*this._scale);let Y=X-W;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),K=!!Y}else if(this.object.isOrthographicCamera){let X=new w(this._mouse.x,this._mouse.y,0);X.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=Y!==this.object.zoom;let U=new w(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(X),this.object.updateMatrixWorld(),W=c8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(W!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(W).add(this.object.position);else if(q$.origin.copy(this.object.position),q$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(q$.direction))<rN)this.object.lookAt(this.target);else KY.setFromNormalAndCoplanarPoint(this.object.up,this.target),q$.intersectPlane(KY,this.target)}else if(this.object.isOrthographicCamera){let W=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),W!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>uK||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uK||this._lastTargetPosition.distanceToSquared(this.target)>uK)return this.dispatchEvent(ZY),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return F9/60*this.autoRotateSpeed*J;else return F9/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){c8.setFromMatrixColumn(Q,0),c8.multiplyScalar(-J),this._panOffset.add(c8)}_panUp(J,Q){if(this.screenSpacePanning===!0)c8.setFromMatrixColumn(Q,1);else c8.setFromMatrixColumn(Q,0),c8.crossVectors(this.object.up,c8);c8.multiplyScalar(J),this._panOffset.add(c8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;c8.copy(Z).sub(this.target);let K=c8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,W=$.width,X=$.height;this._mouse.x=Z/W*2-1,this._mouse.y=-(K/X)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientY),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(F9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(F9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(F9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-F9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(F9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-F9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(F9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(F9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let W=(J.pageX+Q.x)*0.5,X=(J.pageY+Q.y)*0.5;this._updateZoomParameters(W,X)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new o,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function tN(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function eN(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function JF(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(WY),this.state=L8.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function QF(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case A7.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=L8.DOLLY;break;case A7.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=L8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=L8.ROTATE}break;case A7.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=L8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=L8.PAN}break;default:this.state=L8.NONE}if(this.state!==L8.NONE)this.dispatchEvent(dK)}function $F(J){switch(this.state){case L8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case L8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case L8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function ZF(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==L8.NONE)return;J.preventDefault(),this.dispatchEvent(dK),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(WY)}function KF(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function WF(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case P7.ROTATE:if(this.enableRotate===!1){this.state=L8.NONE;break}this._handleTouchStartRotate(J),this.state=L8.TOUCH_ROTATE;break;case P7.PAN:if(this.enablePan===!1){this.state=L8.NONE;break}this._handleTouchStartPan(J),this.state=L8.TOUCH_PAN;break;default:this.state=L8.NONE}break;case 2:switch(this.touches.TWO){case P7.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=L8.TOUCH_DOLLY_PAN;break;case P7.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=L8.TOUCH_DOLLY_ROTATE;break;default:this.state=L8.NONE}break;default:this.state=L8.NONE}if(this.state!==L8.NONE)this.dispatchEvent(dK)}function XF(J){switch(this._trackPointer(J),this.state){case L8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case L8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case L8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case L8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=L8.NONE}}function YF(J){if(this.enabled===!1)return;J.preventDefault()}function UF(J){if(J.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function HF(J){if(J.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class cK extends f6{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new S8;J.deleteAttribute("uv");let Q=new X0({side:$9}),$=new X0,Z=new g6(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new K0(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let W=new gQ(J,$,6),X=new i8;X.position.set(-10.906,2.009,1.846),X.rotation.set(0,-0.195,0),X.scale.set(2.328,7.905,4.651),X.updateMatrix(),W.setMatrixAt(0,X.matrix),X.position.set(-5.607,-0.754,-0.758),X.rotation.set(0,0.994,0),X.scale.set(1.97,1.534,3.955),X.updateMatrix(),W.setMatrixAt(1,X.matrix),X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),X.updateMatrix(),W.setMatrixAt(2,X.matrix),X.position.set(-2.017,0.018,6.124),X.rotation.set(0,0.333,0),X.scale.set(2.002,4.566,2.064),X.updateMatrix(),W.setMatrixAt(3,X.matrix),X.position.set(2.291,-0.756,-2.621),X.rotation.set(0,-0.286,0),X.scale.set(1.546,1.552,1.496),X.updateMatrix(),W.setMatrixAt(4,X.matrix),X.position.set(-2.193,-0.369,-5.547),X.rotation.set(0,0.516,0),X.scale.set(3.875,3.487,2.986),X.updateMatrix(),W.setMatrixAt(5,X.matrix),this.add(W);let Y=new K0(J,d6(50));Y.position.set(-16.116,14.37,8.208),Y.scale.set(0.1,2.428,2.739),this.add(Y);let U=new K0(J,d6(50));U.position.set(-16.109,18.021,-8.207),U.scale.set(0.1,2.425,2.751),this.add(U);let H=new K0(J,d6(17));H.position.set(14.904,12.198,-1.832),H.scale.set(0.15,4.265,6.331),this.add(H);let q=new K0(J,d6(43));q.position.set(-0.462,8.89,14.52),q.scale.set(4.38,5.441,0.088),this.add(q);let N=new K0(J,d6(20));N.position.set(3.235,11.486,-12.541),N.scale.set(2.5,2,0.1),this.add(N);let G=new K0(J,d6(100));G.position.set(0,20,0),G.scale.set(1,0.1,1),this.add(G)}dispose(){super.dispose();let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function d6(J){return new oQ({color:0,emissive:16777215,emissiveIntensity:J})}var gJ=new w;function I9(J,Q,$,Z,K,W){let X=2*Math.PI*K/4,Y=Math.max(W-2*K,0),U=Math.PI/4;gJ.copy(Q),gJ[Z]=0,gJ.normalize();let H=0.5*X/(X+Y),q=1-gJ.angleTo(J)/U;if(Math.sign(gJ[$])===1)return q*H;else return Y/(X+Y)+H+H*(1-q)}class K9 extends S8{constructor(J=1,Q=1,$=1,Z=2,K=0.1){let W=Z*2+1;K=Math.min(J/2,Q/2,$/2,K);super(1,1,1,W,W,W);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Q,depth:$,segments:Z,radius:K},W===1)return;let X=this.toNonIndexed();this.index=null,this.attributes.position=X.attributes.position,this.attributes.normal=X.attributes.normal,this.attributes.uv=X.attributes.uv;let Y=new w,U=new w,H=new w(J,Q,$).divideScalar(2).subScalar(K),q=this.attributes.position.array,N=this.attributes.normal.array,G=this.attributes.uv.array,k=q.length/6,O=new w,M=0.5/W;for(let D=0,E=0;D<q.length;D+=3,E+=2)switch(Y.fromArray(q,D),U.copy(Y),U.x-=Math.sign(U.x)*M,U.y-=Math.sign(U.y)*M,U.z-=Math.sign(U.z)*M,U.normalize(),q[D+0]=H.x*Math.sign(Y.x)+U.x*K,q[D+1]=H.y*Math.sign(Y.y)+U.y*K,q[D+2]=H.z*Math.sign(Y.z)+U.z*K,N[D+0]=U.x,N[D+1]=U.y,N[D+2]=U.z,Math.floor(D/k)){case 0:O.set(1,0,0),G[E+0]=I9(O,U,"z","y",K,$),G[E+1]=1-I9(O,U,"y","z",K,Q);break;case 1:O.set(-1,0,0),G[E+0]=1-I9(O,U,"z","y",K,$),G[E+1]=1-I9(O,U,"y","z",K,Q);break;case 2:O.set(0,1,0),G[E+0]=1-I9(O,U,"x","z",K,J),G[E+1]=I9(O,U,"z","x",K,$);break;case 3:O.set(0,-1,0),G[E+0]=1-I9(O,U,"x","z",K,J),G[E+1]=1-I9(O,U,"z","x",K,$);break;case 4:O.set(0,0,1),G[E+0]=1-I9(O,U,"x","y",K,J),G[E+1]=1-I9(O,U,"y","x",K,Q);break;case 5:O.set(0,0,-1),G[E+0]=I9(O,U,"x","y",K,J),G[E+1]=1-I9(O,U,"y","x",K,Q);break}}static fromJSON(J){return new K9(J.width,J.height,J.depth,J.segments,J.radius)}}function J7(J,Q){let $=document.createElement("canvas");return $.width=J,$.height=Q,$}function Q7(J,Q=8,$=1,Z=1){let K=new S7(J);if(K.colorSpace=I7,K.anisotropy=Q,$!==1||Z!==1)K.wrapS=LJ,K.wrapT=LJ,K.repeat.set($,Z);return K.needsUpdate=!0,K}function G$(J,Q,$,Z,K,W,X=3){let Y=Q.split(" "),U=[],H="";for(let G of Y){let k=H?`${H} ${G}`:G;if(J.measureText(k).width>K&&H)U.push(H),H=G;else H=k}if(H)U.push(H);let q=U.slice(0,X),N=(q.length-1)*W;q.forEach((G,k)=>J.fillText(G,$,Z-N/2+k*W))}function XY(){let Q=J7(128,128),$=Q.getContext("2d"),Z=$.createRadialGradient(64,64,10,64,64,61.44);return Z.addColorStop(0,"rgba(10, 14, 12, 0.85)"),Z.addColorStop(0.65,"rgba(10, 14, 12, 0.35)"),Z.addColorStop(1,"rgba(10, 14, 12, 0.0)"),$.fillStyle=Z,$.fillRect(0,0,128,128),Q7(Q,2)}function YY(){let Q=J7(2048,2048),$=Q.getContext("2d"),Z=$.createRadialGradient(1024,1024,120,1024,1024,1474.56);Z.addColorStop(0,"#ebe3d0"),Z.addColorStop(0.6,"#ddd3be"),Z.addColorStop(1,"#cfc3aa"),$.fillStyle=Z,$.fillRect(0,0,2048,2048),$.strokeStyle="rgba(100, 86, 65, 0.14)",$.lineWidth=2;for(let Y=0;Y<=2048;Y+=64)$.beginPath(),$.moveTo(Y,0),$.lineTo(Y,2048),$.stroke(),$.beginPath(),$.moveTo(0,Y),$.lineTo(2048,Y),$.stroke();$.save(),$.fillStyle="#4e8a38",$.beginPath(),$.roundRect(48,48,690,690,42),$.fill(),$.strokeStyle="#d6c7a7",$.lineWidth=14,$.stroke(),$.strokeStyle="#e5d8bc",$.lineWidth=54,$.lineCap="round",$.beginPath(),$.moveTo(96,690),$.quadraticCurveTo(390,410,690,120),$.stroke(),$.beginPath(),$.moveTo(140,150),$.quadraticCurveTo(380,390,670,660),$.stroke(),$.restore(),$.save(),$.fillStyle="#e8c474",$.beginPath(),$.roundRect(1310,48,690,690,42),$.fill(),$.strokeStyle="#c49844",$.lineWidth=10,$.stroke(),$.fillStyle="#2f7a38",$.beginPath(),$.roundRect(1558,770,442,490,36),$.fill(),$.restore(),$.save(),$.fillStyle="#cad2da",$.beginPath(),$.roundRect(48,1310,690,690,42),$.fill(),$.strokeStyle="#94a3b8",$.lineWidth=10,$.stroke(),$.fillStyle="#2d7052",$.fillRect(104,1683,450,265),$.strokeStyle="#ffffff",$.lineWidth=6,$.strokeRect(118,1697,422,237),$.beginPath(),$.moveTo(329,1697),$.lineTo(329,1934),$.stroke(),$.beginPath(),$.arc(329,1816,44,0,Math.PI*2),$.stroke(),$.fillStyle="#c25921",$.fillRect(118,1773,68,86),$.fillRect(472,1773,68,86),$.strokeRect(118,1773,68,86),$.strokeRect(472,1773,68,86),$.restore(),$.save(),$.fillStyle="#efe5cf",$.beginPath(),$.roundRect(1310,1310,690,690,42),$.fill(),$.strokeStyle="#1d4ed8",$.lineWidth=12,$.stroke(),$.strokeStyle="#d97706",$.lineWidth=5,$.beginPath(),$.roundRect(1330,1330,650,650,32),$.stroke(),$.restore();let K=148;$.fillStyle="#333a45",$.fillRect(1024-K/2,240,K,1568),$.fillRect(240,1024-K/2,1568,K),$.beginPath(),$.arc(1024,1024,452,0,Math.PI*2),$.fillStyle="#333a45",$.fill(),$.strokeStyle="#f3ece0",$.lineWidth=10,$.beginPath(),$.arc(1024,1024,458,0,Math.PI*2),$.stroke(),$.save(),$.strokeStyle="rgba(255,255,255,0.68)",$.lineWidth=6,$.setLineDash([28,24]),$.beginPath(),$.arc(1024,1024,396,0,Math.PI*2),$.stroke(),$.restore(),$.fillStyle="rgba(255,255,255,0.82)";let W=(Y,U,H)=>{for(let q=-3;q<=3;q++)if(H)$.fillRect(Y+q*19-5,U-22,10,44);else $.fillRect(Y-22,U+q*19-5,44,10)};W(1024,532,!0),W(1024,1516,!0),W(532,1024,!1),W(1516,1024,!1),$.save(),$.beginPath(),$.arc(1024,1024,332,0,Math.PI*2);let X=$.createRadialGradient(1024,1024,30,1024,1024,332);return X.addColorStop(0,"#1e5b3f"),X.addColorStop(0.75,"#133d2a"),X.addColorStop(1,"#0b2619"),$.fillStyle=X,$.fill(),$.lineWidth=14,$.strokeStyle="#d97706",$.stroke(),$.strokeStyle="rgba(251, 191, 36, 0.22)",$.lineWidth=4,$.beginPath(),$.arc(1024,1024,278,0,Math.PI*2),$.stroke(),$.fillStyle="rgba(254, 243, 199, 0.28)",$.textAlign="center",$.textBaseline="middle",$.font="900 44px system-ui, sans-serif",$.fillText("DOS HERMANAS",1024,828),$.font="800 24px system-ui, sans-serif",$.fillText("EDICIÓN NAZARENA 3D",1024,1230),$.restore(),$.strokeStyle="#1e3a8a",$.lineWidth=16,$.strokeRect(12,12,2024,2024),$.strokeStyle="#d97706",$.lineWidth=6,$.strokeRect(28,28,1992,1992),Q7(Q,8)}function UY(J=3,Q=2){let Z=J7(256,256),K=Z.getContext("2d");K.fillStyle="#9c3e23",K.fillRect(0,0,256,256);let W=8,X=8,Y=256/W,U=256/X;for(let H=0;H<W;H++)for(let q=0;q<X;q++){let N=q*U+(H%2?U*0.5:0),G=H*Y,k=(H*7+q*13)%21-10,O=K.createLinearGradient(N,G,N+U,G);O.addColorStop(0,`rgb(${148+k}, ${58+k*0.4}, ${33+k*0.3})`),O.addColorStop(0.5,`rgb(${214+k}, ${98+k*0.4}, ${58+k*0.3})`),O.addColorStop(1,`rgb(${132+k}, ${47+k*0.3}, ${26+k*0.2})`),K.fillStyle=O,K.beginPath(),K.roundRect(N%256,G+1,U-1,Y-2,4),K.fill(),K.fillStyle="rgba(38, 12, 5, 0.36)",K.fillRect(0,G+Y-3,256,3)}return Q7(Z,4,J,Q)}function N$(J="#f7f1e3",Q=2,$=2){let K=J7(256,256),W=K.getContext("2d");W.fillStyle=J,W.fillRect(0,0,256,256);for(let X=0;X<1600;X++){let Y=Math.random()*0.05;W.fillStyle=Math.random()>0.5?`rgba(255,255,255,${Y})`:`rgba(92,70,45,${Y})`,W.fillRect(Math.random()*256,Math.random()*256,3,3)}return Q7(K,4,Q,$)}function HY(J=3,Q=2){let Z=J7(256,256),K=Z.getContext("2d");K.fillStyle="#ddd0bc",K.fillRect(0,0,256,256);let W=10,X=5,Y=256/W,U=256/X;for(let H=0;H<W;H++)for(let q=-1;q<=X;q++){let N=q*U+(H%2?U*0.5:0),G=H*Y,k=(H*17+q*29)%24-12;K.fillStyle=`rgb(${178+k}, ${88+k*0.5}, ${58+k*0.4})`,K.fillRect(N+2,G+2,U-4,Y-4)}return Q7(Z,4,J,Q)}function qY(){let Q=J7(256,256),$=Q.getContext("2d");$.fillStyle="#dce4ee",$.fillRect(0,0,256,256);for(let Z=0;Z<6;Z++)for(let K=0;K<4;K++){let W=10+K*60,X=10+Z*41,Y=$.createLinearGradient(W,X,W,X+30);Y.addColorStop(0,"#0f2942"),Y.addColorStop(0.5,"#38bdf8"),Y.addColorStop(1,"#0c4a6e"),$.fillStyle=Y,$.fillRect(W,X,48,30),$.strokeStyle="#334155",$.lineWidth=3,$.strokeRect(W,X,48,30)}return Q7(Q,4)}function GY(){let J=J7(512,512),Q=J.getContext("2d");Q.fillStyle="#4a2b17",Q.fillRect(0,0,512,512);for(let $=0;$<512;$+=2){let Z=Math.sin($*0.06)*16+Math.sin($*0.2)*5+(Math.random()-0.5)*7;Q.fillStyle=`rgb(${86+Z}, ${50+Z*0.55}, ${27+Z*0.3})`,Q.fillRect(0,$,512,2)}return Q7(J,4,3,3)}function pJ(J,Q,$,Z="#ffffff",K=""){let W=J7(512,160),X=W.getContext("2d"),Y=X.createLinearGradient(0,0,512,160);if(Y.addColorStop(0,Q),Y.addColorStop(1,"#090d16"),X.fillStyle=Y,X.fillRect(0,0,512,160),X.strokeStyle=Z,X.lineWidth=10,X.strokeRect(8,8,496,144),X.fillStyle=$,X.textAlign="center",X.textBaseline="middle",X.font=K?"900 46px system-ui, sans-serif":"900 54px system-ui, sans-serif",X.fillText(J,256,K?66:84,456),K)X.fillStyle=Z,X.font="800 24px system-ui, sans-serif",X.fillText(K,256,118,440);return Q7(W,4)}function NY(J){let $=J.id%10===0?384:256,Z=384,K=J7($,384),W=K.getContext("2d");if(J.type==="station"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#131029"),X.addColorStop(1,"#2b1c54"),W.fillStyle=X}else if(J.type==="festivity"){let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#fff7ed"),X.addColorStop(1,"#fed7aa"),W.fillStyle=X}else if(J.type==="go"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#dcfce7"),X.addColorStop(1,"#bbf7d0"),W.fillStyle=X}else if(J.type==="jail")W.fillStyle="#ebedf0";else if(J.type==="parking"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#ecfccb"),X.addColorStop(1,"#fef08a"),W.fillStyle=X}else if(J.type==="gojail"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#fee2e2"),X.addColorStop(1,"#fecaca"),W.fillStyle=X}else{let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#faf8f2"),X.addColorStop(1,"#ede8dc"),W.fillStyle=X}if(W.fillRect(0,0,$,384),W.strokeStyle="#1e2c23",W.lineWidth=8,W.strokeRect(4,4,$-8,376),W.strokeStyle="rgba(217, 119, 6, 0.28)",W.lineWidth=2,W.strokeRect(12,12,$-24,360),W.textAlign="center",W.textBaseline="middle",J.type==="property"){let X=e9[J.group];W.fillStyle=X.bg,W.fillRect(8,8,$-16,86),W.strokeStyle="#1e2c23",W.lineWidth=6,W.beginPath(),W.moveTo(8,94),W.lineTo($-8,94),W.stroke(),W.fillStyle="rgba(255,255,255,0.2)",W.fillRect(8,8,$-16,26),W.fillStyle="#122017",W.font="800 30px system-ui, -apple-system, sans-serif",G$(W,J.name.toUpperCase(),$/2,198,$-28,34,3),W.strokeStyle="rgba(27,43,33,0.18)",W.lineWidth=3,W.beginPath(),W.moveTo(42,290),W.lineTo($-42,290),W.stroke(),W.fillStyle="#163020",W.font="900 38px system-ui, -apple-system, sans-serif",W.fillText(`${J.price}€`,$/2,336)}else if(J.type==="station"){let X=J.id===5?"#f59e0b":J.id===15?"#22d3ee":"#c084fc";W.strokeStyle=X,W.lineWidth=8,W.strokeRect(14,14,$-28,356),W.fillStyle=X,W.font="800 20px system-ui, sans-serif",W.fillText(J.sub.toUpperCase(),$/2,54),W.font="68px serif",W.fillText(J.icon,$/2,142),W.fillStyle="#ffffff",W.font="900 34px system-ui, sans-serif",G$(W,J.name,$/2,240,$-32,38,2),W.fillStyle="#fde047",W.font="900 38px system-ui, sans-serif",W.fillText(`${J.price}€`,$/2,332)}else if(J.type==="jail"){W.fillStyle="#ffedd5",W.fillRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="#c2410c";for(let X=$*0.3;X<$-16;X+=26)W.fillRect(X,8,7,276.48);W.strokeStyle="#1e2c23",W.lineWidth=7,W.strokeRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="rgba(255,247,237,0.96)",W.fillRect($*0.31,76.80000000000001,$*0.62,128),W.strokeStyle="#9a3412",W.lineWidth=5,W.strokeRect($*0.31,76.80000000000001,$*0.62,128),W.fillStyle="#7c2d12",W.font="900 28px system-ui, sans-serif",W.fillText("IES GONZALO",$*0.62,111.35999999999999),W.fillText("NAZARENO",$*0.62,145.92000000000002),W.fillStyle="#b91c1c",W.font="800 20px system-ui, sans-serif",W.fillText("CÁRCEL / JEFATURA",$*0.62,180.48),W.fillStyle="#334155",W.font="900 24px system-ui, sans-serif",W.fillText("SOLO DE VISITA",$*0.54,334.08)}else if(J.type==="go")W.fillStyle="#14532d",W.font="900 48px system-ui, sans-serif",W.fillText("SALIDA",$/2,118),W.fillStyle="#166534",W.font="700 24px system-ui, sans-serif",W.fillText("Pza. Constitución",$/2,174),W.fillStyle="#dc2626",W.font="900 44px system-ui, sans-serif",W.fillText("COBRA 200€",$/2,245),W.font="900 54px system-ui, sans-serif",W.fillText("←",$/2,322);else if(J.type==="parking")W.fillStyle="#365314",W.font="74px serif",W.fillText("\uD83C\uDF33",$/2,110),W.font="900 36px system-ui, sans-serif",W.fillText("LA ALQUERÍA",$/2,215),W.fillStyle="#4d7c0f",W.font="800 26px system-ui, sans-serif",W.fillText("PARKING GRATIS",$/2,278);else if(J.type==="gojail")W.font="74px serif",W.fillText("\uD83D\uDEA8",$/2,98),W.fillStyle="#991b1b",W.font="900 32px system-ui, sans-serif",G$(W,"¡AL GONZALO NAZARENO!",$/2,216,$-38,38,3),W.fillStyle="#b91c1c",W.font="800 22px system-ui, sans-serif",W.fillText("SIN COBRAR 200€",$/2,326);else{W.font="76px serif",W.fillText(J.icon||"\uD83D\uDCCD",$/2,108),W.fillStyle=J.type==="festivity"?"#7c2d12":"#14261c",W.font="900 30px system-ui, sans-serif",G$(W,J.name.toUpperCase(),$/2,224,$-26,35,3);let X=J.type==="tax"?`PAGA ${J.amount}€`:J.type==="utility"?`${J.price}€`:J.type==="festivity"?`+${J.bonus}€`:J.type==="chance"?"ROBA CARTA":"COMUNIDAD";W.fillStyle=J.type==="tax"?"#b91c1c":J.type==="festivity"?"#c2410c":"#1e3a29",W.font="900 30px system-ui, sans-serif",W.fillText(X,$/2,330)}return Q7(K,8)}function FY(J){let $=J7(256,256),Z=$.getContext("2d"),K=Z.createRadialGradient(89.6,81.92,16,128,128,184.32);K.addColorStop(0,"#ffffff"),K.addColorStop(1,"#eae3d3"),Z.fillStyle=K,Z.fillRect(0,0,256,256);let W={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[X,Y]of W[J])Z.beginPath(),Z.arc(X*256+2,Y*256+3,24,0,Math.PI*2),Z.fillStyle="rgba(0,0,0,0.2)",Z.fill(),Z.beginPath(),Z.arc(X*256,Y*256,23,0,Math.PI*2),Z.fillStyle=J===1?"#b91c1c":"#111827",Z.fill();return Q7($,4)}function E9(J,Q=!0,$=!0){return J.castShadow=Q,J.receiveShadow=$,J}function w0(J,Q,$,Z,K,W=0,X=0,Y=0){let U=Math.min(Z,J*0.45,Q*0.45,$*0.45),H=new K9(J,Q,$,1,U),q=E9(new K0(H,K));return q.position.set(W,X,Y),q}function x8(J,Q,$,Z,K,W=0,X=0,Y=0){let U=E9(new K0(new o8(J,Q,$,Z),K));return U.position.set(W,X,Y),U}function l6(J,Q,$,Z,K,W=0.68){let X=new y6;X.moveTo(-J/2,0),X.lineTo(J/2,0),X.lineTo(J/2,Q),X.lineTo(-J/2,Q),X.closePath();let Y=J/Z,H=Y*0.62/2,q=Q*W,N=Math.max(0.04,q-H);for(let k=0;k<Z;k++){let O=-J/2+Y*(k+0.5),M=new I6;M.moveTo(O-H,0.01),M.lineTo(O-H,N),M.absarc(O,N,H,Math.PI,0,!0),M.lineTo(O+H,0.01),M.closePath(),X.holes.push(M)}let G=new b6(X,{depth:$,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.01,bevelSegments:1,curveSegments:8});return G.translate(0,0,-$/2),E9(new K0(G,K))}function W6(J,Q,$,Z,K=null){let W=new t0,X=new y6;X.moveTo(-J/2,0),X.lineTo(J/2,0),X.lineTo(0,$),X.closePath();let Y=new b6(X,{depth:Q,bevelEnabled:!0,bevelThickness:0.014,bevelSize:0.012,bevelSegments:1});Y.translate(0,0,-Q/2);let U=E9(new K0(Y,Z));if(W.add(U),K){let H=x8(0.025,0.025,Q+0.05,8,K,0,$+0.01,0);H.rotation.x=Math.PI/2,W.add(H)}return W}function EY(J,Q,$=1){let Z=new t0,K=[new o(0,0),new o(0.46,0),new o(0.5,0.07),new o(0.48,0.16),new o(0.52,0.21),new o(0.43,0.21),new o(0.4,0.08),new o(0.14,0.08),new o(0.1,0.3),new o(0.24,0.36),new o(0.26,0.42),new o(0.19,0.42),new o(0.06,0.37),new o(0.05,0.56),new o(0,0.6)].map((U)=>U.multiplyScalar($)),W=E9(new K0(new h6(K,24),J));Z.add(W);let X=new K0(new o8(0.42*$,0.42*$,0.03*$,24),Q);X.position.y=0.17*$,Z.add(X);let Y=new K0(new o8(0.2*$,0.2*$,0.025*$,18),Q);return Y.position.y=0.4*$,Z.add(Y),Z}function p9(J=1,Q="orange"){let $=new t0,Z=new X0({color:6110500,roughness:0.92});if(Q==="cypress"){$.add(x8(0.03*J,0.05*J,0.22*J,8,Z,0,0.11*J,0));let Y=new X0({color:1595186,roughness:0.85}),U=[new o(0,0.18),new o(0.14,0.24),new o(0.17,0.44),new o(0.13,0.72),new o(0.06,0.94),new o(0,1.06)].map((H)=>H.multiplyScalar(J));return $.add(E9(new K0(new h6(U,12),Y))),$}if(Q==="palm"){for(let U=0;U<5;U++){let H=x8(0.042*J,0.055*J,0.2*J,8,Z,Math.sin(U*0.24)*0.04*J,(0.1+U*0.18)*J,0);$.add(H)}let Y=new X0({color:2980406,roughness:0.72,side:U9});for(let U=0;U<7;U++){let H=U/7*Math.PI*2,q=new t0;q.position.set(0.02*J,0.96*J,0),q.rotation.y=H;let N=E9(new K0(new S8(0.1*J,0.02*J,0.32*J),Y));N.position.set(0,0.04*J,0.15*J),N.rotation.x=-0.22;let G=E9(new K0(new S8(0.08*J,0.018*J,0.28*J),Y));G.position.set(0,-0.02*J,0.38*J),G.rotation.x=0.55,q.add(N,G),$.add(q)}return $}$.add(x8(0.042*J,0.068*J,0.42*J,8,Z,0,0.21*J,0));let K=new X0({color:1993524,roughness:0.8}),W=new X0({color:2984517,roughness:0.76}),X=[[0,0.54,0,0.24,K],[0.14,0.48,0.08,0.17,W],[-0.13,0.51,-0.07,0.18,W],[0.03,0.65,-0.08,0.15,K],[-0.08,0.47,0.12,0.15,K]];for(let[Y,U,H,q,N]of X){let G=E9(new K0(new h9(q*J,1),N));G.position.set(Y*J,U*J,H*J),$.add(G)}if(Q==="orange"){let Y=new X0({color:16347926,roughness:0.35});[[0.18,0.5,0.14],[-0.18,0.54,0.1],[0.05,0.68,-0.14],[-0.1,0.45,-0.17],[0.14,0.59,-0.12]].forEach(([U,H,q])=>{$.add(new K0(new v7(0.036*J,7,7),Y).translateX(U*J).translateY(H*J).translateZ(q*J))})}return $}function k7(J,Q,$){let Z=new K0(new x9(J,Q),new G9({map:$,transparent:!0,opacity:0.42,depthWrite:!1}));return Z.rotation.x=-Math.PI/2,Z.position.y=0.006,Z}function mJ(J,Q,$,Z,K){let W=new t0;W.add(x8(0.012,0.015,0.56,6,new X0({color:14870768,metalness:0.85,roughness:0.2}),0,0.28,0));let X=new K0(new S8(0.19,0.11,0.012),new X0({color:J,roughness:0.68}));return X.position.set(0.1,0.49,0),W.add(X),W.position.set(Q,$,Z),K.push((Y)=>{X.rotation.y=Math.sin(Y*3.8+Q*4+Z)*0.24}),W}function nK(J,Q=1){let $=new t0,Z=new X0({color:1579035,metalness:0.78,roughness:0.28});return $.add(x8(0.032*Q,0.055*Q,0.1*Q,8,Z,0,0.05*Q,0)),$.add(x8(0.018*Q,0.028*Q,0.56*Q,8,Z,0,0.36*Q,0)),$.add(new K0(new J6(0.068*Q,0),J).translateY(0.68*Q)),$.add(new K0(new N9(0.082*Q,0.055*Q,6),Z).translateY(0.75*Q)),$}function qF(J,Q){let $=new t0,Z=new X0({color:J,metalness:0.52,roughness:0.24}),K=new X0({color:1976635,metalness:0.8,roughness:0.12}),W=new X0({color:1120295,roughness:0.85});$.add(w0(0.2,0.085,0.38,0.03,Z,0,0.075,0)),$.add(w0(0.17,0.07,0.2,0.025,K,0,0.145,-0.01)),[[-0.1,0.11],[0.1,0.11],[-0.1,-0.11],[0.1,-0.11]].forEach(([U,H])=>{let q=new K0(new o8(0.042,0.042,0.032,10),W);q.rotation.z=Math.PI/2,q.position.set(U,0.042,H),$.add(q)});let X=new X0({color:16776171,emissive:16707722,emissiveIntensity:0.3}),Y=new X0({color:15680580,emissive:14427686,emissiveIntensity:0.3});return Q.push({mat:X,day:0.15,night:2.6}),Q.push({mat:Y,day:0.15,night:2.2}),$.add(w0(0.04,0.03,0.015,0.005,X,-0.06,0.082,0.195)),$.add(w0(0.04,0.03,0.015,0.005,X,0.06,0.082,0.195)),$.add(w0(0.04,0.028,0.015,0.005,Y,-0.06,0.082,-0.195)),$.add(w0(0.04,0.028,0.015,0.005,Y,0.06,0.082,-0.195)),$}function DY(J,Q,$,Z,K){let W=new t0,X=new X0({color:14251782,metalness:0.85,roughness:0.22}),Y=new X0({color:J,roughness:0.45}),U=new X0({color:16710888,roughness:0.7});W.add(w0(0.76,0.04,0.52,0.015,X,0,0.02,0));for(let H=0;H<4;H++){let q=w0(0.66,0.024,0.42,0.008,H===3?Y:U,0,0.05+H*0.025,0);q.rotation.y=(H-1.5)*0.03,W.add(q)}return W.position.set(Q,$,Z),W.rotation.y=K,W}function kY(J,Q,$,Z){let K=new t0;K.position.y=Q,J.add(K);let W=XY(),X=new X0({map:N$("#faf4e6",2,2),roughness:0.78}),Y=new X0({map:N$("#ebe0c9",2,2),roughness:0.74}),U=new X0({map:N$("#e6a242",2,2),roughness:0.74}),H=new X0({map:HY(3,2),roughness:0.82}),q=new X0({map:UY(3,2),roughness:0.72}),N=new X0({color:1976635,metalness:0.72,roughness:0.28}),G=new X0({color:14870768,metalness:0.94,roughness:0.1}),k=new X0({map:qY(),metalness:0.65,roughness:0.12}),O=new X0({color:2372679,emissive:16765286,emissiveIntensity:0.15,roughness:0.18,metalness:0.45}),M=new X0({color:3718648,emissive:165063,emissiveIntensity:0.22,roughness:0.06,metalness:0.45}),D=new X0({color:16776171,emissive:16498468,emissiveIntensity:0.4});$.push({mat:O,day:0.12,night:1.65}),$.push({mat:D,day:0.28,night:2.8}),$.push({mat:M,day:0.2,night:0.95});{let V=new t0;V.position.set(-3.18,0,2.52),V.add(k7(2.8,1.5,W)),V.add(w0(2.36,0.88,0.82,0.03,X,0,0.44,0)),V.add(w0(2.42,0.18,0.88,0.02,H,0,0.09,0)),V.add(w0(0.56,0.78,0.58,0.025,X,-0.9,0.39,0.52)),V.add(w0(0.56,0.78,0.58,0.025,X,0.9,0.39,0.52));let F=W6(0.96,2.48,0.34,q,U);F.rotation.y=Math.PI/2,F.position.set(0,0.87,0),V.add(F),[-0.9,0.9].forEach((T)=>{let f=W6(0.68,0.66,0.24,q,U);f.position.set(T,0.77,0.52),V.add(f)});let R=l6(0.86,0.42,0.16,3,U,0.72);R.position.set(0,0.02,0.46),V.add(R),V.add(w0(0.92,0.05,0.22,0.015,Y,0,0.45,0.44));for(let T=-3;T<=3;T++){let f=T*0.29;V.add(w0(0.18,0.2,0.03,0.006,O,f,0.66,0.415)),V.add(w0(0.22,0.03,0.06,0.006,U,f,0.55,0.425)),V.add(w0(0.016,0.2,0.045,0.004,N,f-0.04,0.66,0.428)),V.add(w0(0.016,0.2,0.045,0.004,N,f+0.04,0.66,0.428))}[-0.9,0.9].forEach((T)=>{V.add(w0(0.32,0.22,0.03,0.006,O,T,0.52,0.815));for(let f=-0.1;f<=0.1;f+=0.065)V.add(w0(0.016,0.23,0.045,0.004,N,T+f,0.52,0.825))});let _=pJ("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c","CÁRCEL · JEFATURA"),j=new X0({map:_,emissive:16772565,emissiveMap:_,emissiveIntensity:0.35});$.push({mat:j,day:0.28,night:1.7}),V.add(w0(1.88,0.38,0.07,0.015,j,0,1.32,0.08)),V.add(x8(0.02,0.02,0.25,6,N,-0.7,1.05,0.08)),V.add(x8(0.02,0.02,0.25,6,N,0.7,1.05,0.08)),[-0.98,0.68].forEach((T)=>{V.add(x8(0.018,0.022,0.42,6,N,T,0.21,1.32)),V.add(w0(0.025,0.16,0.22,0.006,Y,T+(T<0?0.05:-0.05),0.38,1.32));let f=new K0(new g9(0.045,0.01,6,12),new X0({color:15357964}));f.rotation.x=Math.PI/2,f.position.set(T+(T<0?0.1:-0.1),0.34,1.32),V.add(f)}),V.add(mJ(14427686,-0.32,0,0.72,Z)),V.add(mJ(1483594,-0.14,0,0.72,Z)),V.add(mJ(1920728,0.04,0,0.72,Z)),V.add(p9(0.58,"cypress").translateX(-1.35).translateZ(0.8)),V.add(p9(0.52,"orange").translateX(1.32).translateZ(1.15)),K.add(V)}{let V=new t0;V.position.set(0,0,3.74),V.add(k7(2.45,1.65,W));let F=new X0({color:1249564,metalness:0.52,roughness:0.22}),R=new X0({color:16096779,metalness:0.92,roughness:0.14,emissive:7877903,emissiveIntensity:0.22}),_=new X0({color:16708551,emissive:16096779,emissiveIntensity:0.75});$.push({mat:R,day:0.18,night:1}),$.push({mat:_,day:0.45,night:2.3}),V.add(w0(2.15,0.1,1.48,0.03,F,0,0.05,0.04)),V.add(w0(1.92,0.78,1,0.04,F,0,0.48,-0.14));let j=l6(1.2,0.66,0.12,3,R,0.72);j.position.set(0,0.1,0.42),V.add(j),V.add(w0(0.86,0.56,0.05,0.015,_,0,0.38,0.36)),V.add(w0(2.04,0.09,1.24,0.03,R,0,0.89,-0.02)),V.add(w0(0.56,0.025,0.62,0.008,new X0({color:10033947,roughness:0.88}),0,0.11,0.6)),[-0.31,0.31].forEach((x)=>{[0.52,0.78].forEach((s)=>{V.add(x8(0.015,0.02,0.18,8,R,x,0.19,s))})});let T=new X0({color:16317180,roughness:0.65});V.add(w0(0.46,0.12,0.2,0.03,T,-0.58,0.99,0.06)),V.add(w0(0.46,0.12,0.2,0.03,T,0.58,0.99,0.06)),V.add(w0(0.36,0.16,0.18,0.025,_,0,1.01,-0.32)),V.add(p9(0.38,"palm").translateX(-0.82).translateY(0.93).translateZ(-0.4)),V.add(p9(0.38,"palm").translateX(0.82).translateY(0.93).translateZ(-0.4));let f=pJ("★ PRIVÉ ★","#130e20","#fde047","#f59e0b","ESTACIÓN 1/3"),h=new X0({map:f,emissive:16638023,emissiveMap:f,emissiveIntensity:0.55});$.push({mat:h,day:0.45,night:2.1}),V.add(w0(1.48,0.36,0.07,0.015,h,0,1.24,0.46));let v=new G9({color:16638023,transparent:!0,opacity:0.1,depthWrite:!1,blending:y9}),p=new K0(new N9(0.34,2.2,14,1,!0),v);p.position.set(-0.65,2,-0.1);let n=new K0(new N9(0.34,2.2,14,1,!0),v);n.position.set(0.65,2,-0.1),V.add(p,n),Z.push((x,s)=>{v.opacity=s?0.24:0.05,p.rotation.z=Math.sin(x*1.5)*0.42,n.rotation.z=-Math.sin(x*1.5+1.1)*0.42}),K.add(V)}{let V=new t0;V.position.set(-3.76,0,0),V.rotation.y=Math.PI/2,V.add(k7(2.4,1.55,W));let F=new X0({color:988970,metalness:0.55,roughness:0.34}),R=new X0({color:2282478,emissive:440020,emissiveIntensity:0.85}),_=new X0({color:16020150,emissive:15485081,emissiveIntensity:0.85}),j=new X0({color:12616956,emissive:9647082,emissiveIntensity:0.85});$.push({mat:R,day:0.65,night:2.5}),$.push({mat:_,day:0.65,night:2.5}),$.push({mat:j,day:0.65,night:2.4}),V.add(w0(2.1,0.82,1.06,0.04,F,0,0.41,-0.08)),V.add(w0(0.95,1.12,0.78,0.04,F,-0.5,0.56,-0.14)),V.add(w0(2.16,0.05,1.12,0.015,_,0,0.82,-0.08)),V.add(w0(2.16,0.045,1.12,0.015,R,0,0.16,-0.08)),V.add(w0(1.05,0.07,0.44,0.02,F,0.32,0.56,0.54)),V.add(w0(1.08,0.03,0.47,0.01,R,0.32,0.6,0.54));let T=[];for(let p=0;p<6;p++){let n=p%3===0?R:p%3===1?_:j,x=w0(0.07,0.42,0.04,0.01,n,-0.82+p*0.16,0.46,0.47);V.add(x),T.push(x)}V.add(x8(0.025,0.025,0.55,6,G,-0.78,1.14,-0.08)),V.add(x8(0.025,0.025,0.55,6,G,0.78,1.14,-0.08)),V.add(w0(1.64,0.05,0.05,0.01,G,0,1.4,-0.08));let f=pJ("LA B3 CLUB","#070b18","#22d3ee","#ec4899","ESTACIÓN 2/3"),h=new X0({map:f,emissive:6809849,emissiveMap:f,emissiveIntensity:0.65});$.push({mat:h,day:0.5,night:2.3}),V.add(w0(1.56,0.4,0.08,0.015,h,0.12,1.24,0.36));let v=[2282478,15485081,11032055].map((p,n)=>{let x=new G9({color:p,transparent:!0,opacity:0.14,depthWrite:!1,blending:y9}),s=new K0(new N9(0.32,2.4,12,1,!0),x);return s.position.set(-0.52+n*0.52,2.18,-0.08),V.add(s),{cone:s,lm:x,idx:n}});Z.push((p,n)=>{let x=0.78+Math.abs(Math.sin(p*6.5))*0.3;T.forEach((s,l)=>{s.scale.y=0.38+Math.abs(Math.sin(p*7+l*0.9))*0.9}),v.forEach(({cone:s,lm:l,idx:a})=>{l.opacity=(n?0.27:0.06)*x,s.rotation.z=Math.sin(p*2.1+a*1.6)*0.48,s.rotation.x=Math.cos(p*1.5+a)*0.24})}),K.add(V)}{let V=new t0;V.position.set(0,0,-3.76),V.add(k7(2.2,2.2,W));let F=new X0({color:1973067,metalness:0.65,roughness:0.2}),R=new X0({color:12251903,emissive:6514417,emissiveIntensity:0.38,metalness:0.82,roughness:0.05,transparent:!0,opacity:0.68}),_=new X0({color:12616956,emissive:11032055,emissiveIntensity:1,roughness:0.12});$.push({mat:R,day:0.3,night:1.45}),$.push({mat:_,day:0.55,night:2.5}),V.add(x8(1.04,1.12,0.14,8,F,0,0.07,0)),V.add(x8(0.92,0.96,0.16,8,G,0,0.21,0)),V.add(x8(0.76,0.76,0.04,16,_,0,0.31,0));for(let p=0;p<8;p++){let n=p/8*Math.PI*2,x=E9(new K0(new S8(0.08,0.68,0.16),R));x.position.set(Math.cos(n)*0.84,0.62,Math.sin(n)*0.84),x.rotation.y=-n,V.add(x)}let j=E9(new K0(new h9(0.72,1),R));j.scale.set(1.06,0.84,1),j.position.set(0,0.84,0),V.add(j);let T=new K0(new g9(0.42,0.035,8,28,Math.PI),G);T.position.set(0,1.38,0),V.add(T);let f=new K0(new h9(0.22,1),new X0({color:16777215,metalness:1,roughness:0.04,emissive:14202110,emissiveIntensity:0.45}));f.position.set(0,1.58,0),V.add(f);let h=pJ("CLUB KRISTAL","#1e1b4b","#e0e7ff","#c084fc","ESTACIÓN 3/3"),v=new X0({map:h,emissive:12616956,emissiveMap:h,emissiveIntensity:0.6});$.push({mat:v,day:0.45,night:2.1}),V.add(w0(1.48,0.36,0.07,0.015,v,0,0.56,0.92)),Z.push((p)=>{f.rotation.y=p*2.4,j.rotation.y=p*0.2}),K.add(V)}{let V=new t0;V.position.set(-3.15,0,-3.15);let F=new t0;F.position.set(-0.48,0,-0.52),F.rotation.y=Math.PI*0.25,F.add(k7(1.65,1.15,W)),F.add(w0(1.38,0.68,0.78,0.03,U,0,0.34,-0.06));let R=l6(1.32,0.34,0.1,3,Y,0.72);R.position.set(0,0.02,0.36),F.add(R),F.add(w0(1.42,0.06,0.88,0.02,Y,0,0.7,-0.02));let _=W6(0.92,1.48,0.3,q,U);_.rotation.y=Math.PI/2,_.position.set(0,0.72,-0.04),F.add(_),[-0.4,0,0.4].forEach((f)=>F.add(w0(0.16,0.2,0.03,0.005,O,f,0.52,0.34))),V.add(F);let j=EY(Y,M,0.95);j.position.set(0.55,0,0.52),V.add(j);let T=new K0(new N9(0.08,0.4,10),new X0({color:14742270,transparent:!0,opacity:0.78}));T.position.set(0.55,0.7,0.52),V.add(T),Z.push((f)=>{T.scale.y=0.82+Math.sin(f*7.5)*0.22}),V.add(p9(0.85,"orange").translateX(-1.12).translateZ(0.82)),V.add(p9(0.88,"cypress").translateX(0.95).translateZ(-0.98)),V.add(p9(0.75,"cypress").translateX(0.68).translateZ(-1.12)),V.add(p9(0.78,"palm").translateX(-0.28).translateZ(0.95)),V.add(p9(0.72,"orange").translateX(1.05).translateZ(-0.12)),V.add(nK(D,0.92).translateX(1.12).translateZ(0.92)),K.add(V)}{let V=new t0;V.position.set(3.15,0,-3.15);let F=new X0({color:12131356,roughness:0.52}),R=new X0({color:16707722,emissive:16096779,emissiveIntensity:0.65});$.push({mat:R,day:0.42,night:2.2});let _=new t0;_.position.set(-0.42,0,0.52),_.rotation.y=-Math.PI*0.25;let j=l6(1.48,0.86,0.16,3,F,0.66);_.add(j),_.add(w0(1.56,0.14,0.2,0.02,R,0,0.92,0)),_.add(w0(0.68,0.24,0.18,0.02,Y,0,1.1,0)),_.add(new K0(new N9(0.22,0.26,6),R).translateY(1.34)),V.add(_);let T=new X0({color:1409085,roughness:0.68}),f=(x,s,l)=>{let a=new t0;a.position.set(x,0,s),a.add(k7(0.66,0.66,W)),a.add(w0(0.54,0.42,0.54,0.02,X,0,0.21,0)),a.add(W6(0.6,0.6,0.22,l,R).translateY(0.41)),V.add(a)};f(-0.98,-0.78,T),f(0.85,0.72,F);let h=new t0;h.position.set(0.42,0,-0.38),h.rotation.y=-Math.PI*0.25;let v=new t0;v.position.set(0,1.2,0),v.add(new K0(new g9(0.78,0.03,8,32),R).translateZ(0.07)),v.add(new K0(new g9(0.78,0.03,8,32),R).translateZ(-0.07)),v.add(x8(0.12,0.12,0.22,12,F,0,0,0).rotateX(Math.PI/2));let p=[],n=[15680580,2278750,3900150,16096779,15485081,440020,11032055,8702998,16347926,16436245];for(let x=0;x<10;x++){let s=x/10*Math.PI*2,l=new K0(new o8(0.01,0.01,1.56,6),G);l.rotation.z=s,v.add(l);let a=new t0;a.position.set(Math.cos(s)*0.78,Math.sin(s)*0.78,0),a.add(w0(0.13,0.14,0.14,0.02,new X0({color:n[x],emissive:n[x],emissiveIntensity:0.35}),0,-0.05,0)),v.add(a),p.push(a)}h.add(v),[-0.25,0.25].forEach((x)=>{let s=x8(0.025,0.04,1.28,6,N,x,0.62,0);s.rotation.z=x<0?-0.18:0.18,h.add(s)}),V.add(h),Z.push((x)=>{let s=x*0.55;v.rotation.z=s,p.forEach((l)=>{l.rotation.z=-s})}),K.add(V)}{let V=new t0;V.position.set(3.75,0,-0.05),V.rotation.y=-Math.PI/2;let F=new t0;F.position.set(-0.42,0,0);let R=new K0(new g9(0.36,0.018,6,24),Y);R.rotation.x=Math.PI/2,R.scale.set(1.55,0.85,1),R.position.set(0,0.07,0.12),F.add(R),F.add(w0(1.1,0.42,0.38,0.025,X,0,0.21,-0.38));let _=w0(1.22,0.05,0.56,0.02,new X0({color:16317180,roughness:0.3}),0,0.64,-0.22);_.rotation.x=-0.2,F.add(_),[-0.45,0,0.45].forEach((f)=>F.add(x8(0.02,0.025,0.62,6,G,f,0.38,-0.46)));let j=[7877903,1841431,11817737].map((f,h)=>{let v=new t0,p=new X0({color:f,roughness:0.65});return v.add(w0(0.055,0.055,0.13,0.015,p,0,0.07,0)),v.add(w0(0.045,0.05,0.045,0.01,new X0({color:h===0?15680580:h===1?3718648:16436245}),0,0.12,-0.01)),F.add(v),{h:v,phase:h*2.1,r:0.34+h*0.05}});Z.push((f)=>{j.forEach(({h,phase:v,r:p})=>{let n=f*1.5+v;h.position.set(Math.cos(n)*p*1.48,0.03+Math.abs(Math.sin(f*12+v))*0.035,0.12+Math.sin(n)*p*0.78),h.rotation.y=-n})}),V.add(F);let T=new t0;T.position.set(0.74,0,0),T.add(k7(1.05,0.9,W)),T.add(w0(0.54,1.42,0.54,0.025,k,-0.18,0.71,-0.08)),[0.36,0.68,1,1.32,1.46].forEach((f)=>T.add(w0(0.64,0.055,0.64,0.015,X,-0.18,f,-0.08))),T.add(w0(0.46,1.02,0.46,0.025,k,0.34,0.51,0.12)),[0.34,0.64,0.94,1.06].forEach((f)=>T.add(w0(0.54,0.05,0.54,0.015,X,0.34,f,0.12))),V.add(T),K.add(V)}{let V=new t0;V.position.set(3.15,0,3.15);let F=new t0;F.position.set(0.28,0,0.32),F.rotation.y=-Math.PI*0.75,F.add(k7(2.25,1.25,W)),F.add(w0(1.92,0.84,0.82,0.03,X,0,0.42,-0.06));let R=l6(1.86,0.38,0.12,5,U,0.72);R.position.set(0,0.02,0.36),F.add(R),F.add(w0(1.98,0.07,0.92,0.02,Y,0,0.86,-0.02));let _=W6(0.96,2.02,0.32,q,U);_.rotation.y=Math.PI/2,_.position.set(0,0.89,-0.04),F.add(_);for(let s=-2;s<=2;s++){let l=s*0.36;F.add(w0(0.18,0.24,0.03,0.005,O,l,0.64,0.36)),F.add(w0(0.25,0.03,0.1,0.008,Y,l,0.5,0.4)),F.add(w0(0.24,0.08,0.015,0.004,N,l,0.56,0.44))}F.add(w0(0.56,0.76,0.56,0.025,X,0,1.32,-0.06)),F.add(w0(0.64,0.07,0.64,0.02,U,0,1.72,-0.06));let j=E9(new K0(new N9(0.42,0.38,4),q));j.rotation.y=Math.PI/4,j.position.set(0,1.94,-0.06),F.add(j);let T=new X0({color:16776171,emissive:16707722,emissiveIntensity:0.48});$.push({mat:T,day:0.28,night:1.9}),F.add(new K0(new IJ(0.17,18),T).translateY(1.4).translateZ(0.23)),F.add(mJ(14427686,-0.78,0,0.54,Z)),F.add(mJ(1483594,0.78,0,0.54,Z)),V.add(F);let f=new t0;f.position.set(-0.92,0,0.72),f.rotation.y=0.22;let h=new X0({color:7877903,roughness:0.8}),v=new X0({color:16774645,roughness:0.6}),p=new X0({color:16007006,emissive:12456508,emissiveIntensity:0.22});$.push({mat:p,day:0.15,night:1}),f.add(w0(0.82,0.1,0.48,0.02,h,0,0.19,0));let n=E9(new K0(new o8(0.26,0.26,0.78,14,1,!1,0,Math.PI),v));n.rotation.z=Math.PI/2,n.position.set(0,0.48,0),f.add(n);for(let s=-0.32;s<=0.32;s+=0.16)f.add(new K0(new h9(0.065,0),p).translateX(s).translateY(0.76));V.add(f);let x=new t0;x.position.set(0.88,0,-0.92),x.add(w0(0.86,0.48,0.52,0.025,X,-0.06,0.24,-0.1)),x.add(W6(0.6,0.92,0.2,q,U).rotateY(Math.PI/2).translateY(0.47).translateZ(-0.1)),x.add(w0(0.56,0.04,0.44,0.015,M,0.04,0.025,0.34)),V.add(x),V.add(p9(0.72,"orange").translateX(-1.05).translateZ(-0.95)),V.add(nK(D,0.9).translateX(-0.75).translateZ(-0.65)),K.add(V)}K.add(DY(14251782,-1.78,0,1.78,0.78)),K.add(DY(1483594,1.78,0,-1.78,0.78));let E=(V)=>{let F=document.createElement("canvas");F.width=128,F.height=128;let R=F.getContext("2d"),_=R.createRadialGradient(64,64,4,64,64,62);_.addColorStop(0,V),_.addColorStop(0.35,V+"88"),_.addColorStop(1,V+"00"),R.fillStyle=_,R.fillRect(0,0,128,128);let j=new S7(F);return j.colorSpace=I7,j},A=[],B=(V,F,R,_,j,T=0,f=0.72)=>{let h=new CJ({map:E(V),transparent:!0,opacity:T,depthWrite:!1,blending:y9}),v=new hQ(h);v.position.set(F,R,_),v.scale.set(j,j,1),K.add(v),A.push({mat:h,dayOp:T,nightOp:f})};[Math.PI*0.25,Math.PI*0.75,Math.PI*1.25,Math.PI*1.75].forEach((V)=>{let F=Math.cos(V)*1.62,R=Math.sin(V)*1.62,_=nK(D,0.92);_.position.set(F,0,R),K.add(_),B("#fbbf24",F,0.65,R,0.85,0,0.7)}),B("#f59e0b",0,1.3,4.15,2.2,0.08,0.75),B("#22d3ee",-3.4,1.3,0,2.4,0.08,0.78),B("#ec4899",-3.6,1.1,0.4,1.9,0.06,0.68),B("#c084fc",0,1.45,-3.55,2.3,0.08,0.78),B("#fb923c",-3.18,1.35,2.6,1.8,0,0.55),B("#facc15",3.45,1.25,-3.45,2.1,0,0.62),Z.push((V,F)=>{A.forEach((R,_)=>{let j=F?R.nightOp*(0.9+Math.sin(V*3+_)*0.1):R.dayOp;R.mat.opacity+=(j-R.mat.opacity)*0.12})});let I=[14427686,2450411,16096779,1096065].map((V,F)=>{let R=qF(V,$);return K.add(R),{car:R,offset:F/4*Math.PI*2}});Z.push((V)=>{I.forEach(({car:R,offset:_})=>{let j=V*0.52+_;R.position.set(Math.cos(j)*1.92,0.005,Math.sin(j)*1.92),R.rotation.y=-j})})}var $7=1.1,Z7=1.65,F$=1.65,X6=2*Z7+9*$7,GF=X6/2,w9=GF-Z7/2,_8=0.22;class sK{constructor(J,Q){this.container=J,this.onTileClick=Q,this.isNight=!1,this.cameraMode="overview",this.userInteracting=!1,this.lastUserDragTime=0,this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.diceAnim=null,this.camGoalPos=new w(0,14.8,13),this.camGoalTarget=new w(0,0.3,0.1),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),kY(this.scene,_8,this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.initInteraction(),this.clock=new $$,this.animate()}initRenderer(){this.scene=new f6;let J=this.container.clientWidth||window.innerWidth,Q=this.container.clientHeight||window.innerHeight;this.camera=new Y9(40,J/Q,0.2,160),this.camera.position.set(0,15.2,13.4),this.renderer=new gK({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(J,Q),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=AQ,this.renderer.toneMapping=OJ,this.renderer.toneMappingExposure=1.04,this.container.appendChild(this.renderer.domElement);let $=new p6(this.renderer);this.scene.environment=$.fromScene(new cK,0.04).texture,this.scene.environmentIntensity=0.58,$.dispose(),this.controls=new lK(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=3.6,this.controls.maxDistance=28,this.controls.maxPolarAngle=Math.PI*0.45,this.controls.minPolarAngle=0.14,this.controls.target.set(0,0.3,0.1),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let Z=this.container.clientWidth||window.innerWidth,K=this.container.clientHeight||window.innerHeight;this.camera.aspect=Z/K,this.camera.updateProjectionMatrix(),this.renderer.setSize(Z,K)})}createSparkleTexture(){let Q=document.createElement("canvas");Q.width=64,Q.height=64;let $=Q.getContext("2d"),Z=$.createRadialGradient(32,32,1,32,32,29.44);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.25,"rgba(255,255,255,0.85)"),Z.addColorStop(0.55,"rgba(200,230,255,0.22)"),Z.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=Z,$.fillRect(0,0,64,64),$.strokeStyle="rgba(255,255,255,0.65)",$.lineWidth=2,$.beginPath(),$.moveTo(32,6),$.lineTo(32,58),$.moveTo(6,32),$.lineTo(58,32),$.stroke();let K=new S7(Q);return K.colorSpace=I7,K}initLightsAndEnvironment(){this.theme="day",this.bgLayerEls={day:document.getElementById("bg-img-day"),sunset:document.getElementById("bg-img-sunset"),night:document.getElementById("bg-img-night"),galaxy:document.getElementById("bg-img-galaxy")};let J=this.createSparkleTexture(),Q=260,$=new Float32Array(Q*3),Z=new Float32Array(Q*3),K=[new i0(16777215),new i0(12248829),new i0(16707722),new i0(15235577),new i0(9684477)];for(let H=0;H<Q;H++){let q=13.5+Math.random()*28,N=Math.random()*Math.PI*2,G=(Math.random()-0.35)*20;$[H*3]=Math.cos(N)*q,$[H*3+1]=G,$[H*3+2]=Math.sin(N)*q;let k=K[H%K.length];Z[H*3]=k.r,Z[H*3+1]=k.g,Z[H*3+2]=k.b}let W=new h8;W.setAttribute("position",new q9($,3)),W.setAttribute("color",new q9(Z,3)),this.ambientSparklesMat=new _J({size:0.55,map:J,vertexColors:!0,transparent:!0,opacity:0.32,depthWrite:!1,blending:y9,fog:!1}),this.ambientSparkles=new mQ(W,this.ambientSparklesMat),this.scene.add(this.ambientSparkles),this.shootingStars=[];let X=new o8(0.004,0.045,2.8,6);X.rotateZ(Math.PI/2);for(let H=0;H<3;H++){let q=new G9({color:H===1?12248829:16776171,transparent:!0,opacity:0,depthWrite:!1,blending:y9,fog:!1}),N=new K0(X,q);this.scene.add(N),this.shootingStars.push({mesh:N,mat:q,timer:1.5+H*3.2,duration:1.1,start:new w,dir:new w})}this.cosmicAura=new K0(new x6(8.8,12.2,64),new G9({color:8490232,side:U9,transparent:!0,opacity:0.16,depthWrite:!1,blending:y9,fog:!1})),this.cosmicAura.rotation.x=-Math.PI/2,this.cosmicAura.position.y=-0.38,this.cosmicAura.visible=!1,this.scene.add(this.cosmicAura),this.hemiLight=new rQ(16120575,9138515,0.85),this.scene.add(this.hemiLight),this.sunLight=new jJ(16773590,2.05),this.sunLight.position.set(12,22,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=48;let Y=8.5;this.sunLight.shadow.camera.left=-Y,this.sunLight.shadow.camera.right=Y,this.sunLight.shadow.camera.top=Y,this.sunLight.shadow.camera.bottom=-Y,this.sunLight.shadow.bias=-0.0004,this.scene.add(this.sunLight),this.fillLight=new jJ(9684477,0.42),this.fillLight.position.set(-14,10,-10),this.scene.add(this.fillLight),this.nightLights=[];let U=(H,q,N,G,k=6.5)=>{let O=new g6(H,0,k,1.5);O.position.set(q,N,G),this.scene.add(O),this.nightLights.push(O)};U(16096779,0,1.8,3.8),U(2282478,-3.8,1.8,0),U(11032055,0,1.8,-3.8),U(16498468,0,2.4,0,9),U(16486972,-3.2,1.8,2.6),U(16707722,3.2,2,-3.2),U(3718648,-3,1.6,-3)}getTileTransform(J){if(J===0)return{x:w9,y:_8,z:w9,rotY:0,outX:0.7,outZ:0.7,w:Z7,d:Z7};if(J<10)return{x:(4-(J-1))*$7,y:_8,z:w9,rotY:0,outX:0,outZ:1,w:$7,d:F$};if(J===10)return{x:-w9,y:_8,z:w9,rotY:0,outX:-0.7,outZ:0.7,w:Z7,d:Z7};if(J<20){let $=J-11;return{x:-w9,y:_8,z:(4-$)*$7,rotY:-Math.PI/2,outX:-1,outZ:0,w:$7,d:F$}}if(J===20)return{x:-w9,y:_8,z:-w9,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:Z7,d:Z7};if(J<30)return{x:(J-21-4)*$7,y:_8,z:-w9,rotY:Math.PI,outX:0,outZ:-1,w:$7,d:F$};if(J===30)return{x:w9,y:_8,z:-w9,rotY:Math.PI,outX:0.7,outZ:-0.7,w:Z7,d:Z7};let Q=J-31;return{x:w9,y:_8,z:(Q-4)*$7,rotY:Math.PI/2,outX:1,outZ:0,w:$7,d:F$}}buildBoard(){let J=new X0({map:GY(),roughness:0.42,metalness:0.12}),Q=new X0({color:14251782,metalness:0.88,roughness:0.22}),$=new K0(new K9(X6+1.15,0.54,X6+1.15,4,0.14),J);$.position.y=-0.07,$.castShadow=!0,$.receiveShadow=!0,this.scene.add($);let Z=new K0(new K9(X6+0.34,0.24,X6+0.34,3,0.05),Q);Z.position.y=0.09,Z.receiveShadow=!0,this.scene.add(Z);let K=new K0(new S8(X6+0.08,0.16,X6+0.08),new X0({color:1450523,roughness:0.5}));K.position.y=0.138,K.receiveShadow=!0,this.scene.add(K);let W=9*$7,X=new K0(new x9(W,W),new X0({map:YY(),roughness:0.72,metalness:0.04}));X.rotation.x=-Math.PI/2,X.position.y=_8,X.receiveShadow=!0,this.scene.add(X);let Y=new K0(new g9(1.58,0.055,14,56),Q);Y.rotation.x=Math.PI/2,Y.position.set(0,_8+0.03,0),Y.castShadow=!0,this.scene.add(Y),G8.forEach((U)=>{let H=this.getTileTransform(U.id),q=NY(U),N=new X0({map:q,roughness:0.48,metalness:0.06}),G=new K0(new x9(H.w-0.015,H.d-0.015),N);if(G.rotation.order="YXZ",G.rotation.x=-Math.PI/2,G.rotation.y=H.rotY,G.position.set(H.x,_8+0.004,H.z),G.receiveShadow=!0,G.userData.tileId=U.id,this.scene.add(G),this.tileMeshes.push(G),U.type==="property"||U.type==="station"||U.type==="utility"){let k=new K0(new K9(H.w*0.76,0.075,0.14,2,0.025),new X0({color:16777215,roughness:0.25,metalness:0.35}));k.position.set(H.x+H.outX*(H.d*0.46),_8+0.04,H.z+H.outZ*(H.d*0.46)),k.rotation.y=H.rotY,k.visible=!1,k.castShadow=!0,this.scene.add(k),this.tileOwnerBars[U.id]=k;let O=new K0(new x9(H.w-0.05,H.d-0.05),new G9({color:8330525,transparent:!0,opacity:0.38}));O.rotation.order="YXZ",O.rotation.x=-Math.PI/2,O.rotation.y=H.rotY,O.position.set(H.x,_8+0.01,H.z),O.visible=!1,this.scene.add(O),this.tileMortgageOverlays[U.id]=O;let M=new t0;M.position.set(H.x,_8,H.z),M.rotation.y=H.rotY,this.scene.add(M),this.houseGroups[U.id]=M}})}buildDice(){let Q=[3,4,1,6,2,5].map((Z)=>new X0({map:FY(Z),roughness:0.18,metalness:0.08})),$=new S8(0.58,0.58,0.58);this.diceMeshes=[0,1].map((Z)=>{let K=new K0($,Q);return K.rotation.order="YXZ",K.castShadow=!0,K.receiveShadow=!0,K.position.set(Z===0?-0.52:0.52,_8+0.29,0),this.scene.add(K),K}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(J,Q=0){switch(J){case 1:return new s8(0,Q,0,"YXZ");case 6:return new s8(Math.PI,Q,0,"YXZ");case 2:return new s8(-Math.PI/2,Q,0,"YXZ");case 5:return new s8(Math.PI/2,Q,0,"YXZ");case 3:return new s8(0,Q,Math.PI/2,"YXZ");case 4:return new s8(0,Q,-Math.PI/2,"YXZ");default:return new s8(0,Q,0,"YXZ")}}setDieImmediate(J,Q){this.diceMeshes[J].rotation.copy(this.getEulerForDieFace(Q,J===0?0.22:-0.3))}rollDice3D(J,Q,$){if(this.cameraMode==="auto")this.setAutoCameraGoal(new w(0,8.6,7.6),new w(0,0.3,0));let Z=[{pos:new w(-0.52,_8+0.29,0.12),num:J,yaw:(Math.random()-0.5)*0.9},{pos:new w(0.52,_8+0.29,-0.1),num:Q,yaw:(Math.random()-0.5)*0.9}],K=[new w(-1.8,3.6,1.5),new w(1.8,3.8,1.4)],W=[new w(Math.random()*6,Math.random()*6,Math.random()*6),new w(Math.random()*6,Math.random()*6,Math.random()*6)];this.diceAnim={elapsed:0,duration:1.55,starts:K,targets:Z,startRots:W,onComplete:$}}buildActiveHalo(){this.activeHalo=new K0(new x6(0.28,0.42,24),new G9({color:16436245,side:U9,transparent:!0,opacity:0.9})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=_8+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}createTokenMesh(J,Q){let $=f7[J]||f7[0],Z=new t0,K=new X0({color:Q,metalness:0.55,roughness:0.2}),W=new X0({color:16498468,metalness:0.92,roughness:0.14}),X=new K0(new o8(0.24,0.28,0.09,20),K);if(X.position.y=0.045,X.castShadow=!0,Z.add(X),$.id==="olive"){let Y=new K0(new v7(0.18,18,14),new X0({color:5078031,roughness:0.16,metalness:0.15}));Y.scale.set(0.88,1.25,0.88),Y.position.y=0.29,Y.castShadow=!0,Z.add(Y),Z.add(new K0(new v7(0.06,10,10),new X0({color:14427686,roughness:0.28})).translateY(0.48).translateZ(0.05))}else if($.id==="disco"){let Y=new K0(new h9(0.2,1),new X0({color:16777215,metalness:1,roughness:0.04,emissive:8141549,emissiveIntensity:0.35}));Y.position.y=0.31,Y.castShadow=!0,Y.userData.spin=!0,Z.add(Y)}else if($.id==="car"){let Y=new K0(new K9(0.24,0.12,0.44,3,0.03),K);Y.position.y=0.16,Y.castShadow=!0,Z.add(Y);let U=new K0(new K9(0.2,0.1,0.22,2,0.025),new X0({color:12248829,metalness:0.75,roughness:0.1}));U.position.set(0,0.25,-0.02),Z.add(U);let H=new X0({color:1120295,roughness:0.85});[[-0.12,0.14],[0.12,0.14],[-0.12,-0.14],[0.12,-0.14]].forEach(([q,N])=>{let G=new K0(new o8(0.06,0.06,0.05,10),H);G.rotation.z=Math.PI/2,G.position.set(q,0.11,N),Z.add(G)})}else if($.id==="crown"){let Y=new K0(new o8(0.18,0.15,0.16,12),W);Y.position.y=0.19,Y.castShadow=!0,Z.add(Y);for(let U=0;U<5;U++){let H=U/5*Math.PI*2;Z.add(new K0(new N9(0.05,0.16,6),W).translateX(Math.cos(H)*0.13).translateY(0.34).translateZ(Math.sin(H)*0.13))}Z.add(new K0(new J6(0.07),new X0({color:15680580,emissive:10033947,emissiveIntensity:0.5})).translateY(0.29))}else if($.id==="guitar"){let Y=new X0({color:12730636,roughness:0.4}),U=new K0(new o8(0.14,0.14,0.07,16),Y);U.rotation.x=Math.PI/2,U.position.y=0.21,U.castShadow=!0,Z.add(U),Z.add(new K0(new S8(0.05,0.32,0.04),new X0({color:4528643})).translateY(0.42))}else{let Y=new K0(new K9(0.24,0.3,0.16,3,0.04),K);Y.position.y=0.24,Y.castShadow=!0,Z.add(Y),Z.add(new K0(new K9(0.18,0.12,0.06,2,0.02),W).translateY(0.19).translateZ(0.1))}return Z}syncPlayers(J,Q){let $=new Set(J.map((W)=>W.id));Object.keys(this.tokenMeshes).forEach((W)=>{if(!$.has(Number(W)))this.scene.remove(this.tokenMeshes[W]),delete this.tokenMeshes[W]});let Z={};J.forEach((W)=>{if(W.bankrupt){if(this.tokenMeshes[W.id])this.tokenMeshes[W.id].visible=!1;return}if(!this.tokenMeshes[W.id]){let Y=this.createTokenMesh(W.tokenIdx,W.hex);Y.position.copy(this.getSlotPosition(W.pos,W.inJail,0)),this.scene.add(Y),this.tokenMeshes[W.id]=Y}this.tokenMeshes[W.id].visible=!0;let X=`${W.pos}_${W.inJail?"J":"N"}`;if(!Z[X])Z[X]=[];Z[X].push(W)}),Object.values(Z).forEach((W)=>{W.forEach((X,Y)=>{let U=this.tokenMeshes[X.id];if(!this.isPlayerHopping(X.id)){let H=this.getSlotPosition(X.pos,X.inJail,Y);if(U.position.lerp(H,0.35),U.position.distanceTo(H)<0.02)U.position.copy(H)}})});let K=J.find((W)=>W.id===Q&&!W.bankrupt);if(K&&this.tokenMeshes[K.id]){this.activeHalo.visible=!0;let W=this.tokenMeshes[K.id].position;this.activeHalo.position.set(W.x,_8+0.025,W.z)}else this.activeHalo.visible=!1}getSlotPosition(J,Q,$){let Z=this.getTileTransform(J),K=[[-0.22,-0.16],[0.22,-0.16],[-0.22,0.22],[0.22,0.22]],[W,X]=K[$%4];if(J===10){if(Q)W=0.22+$%2*0.26,X=-0.26+Math.floor($/2)*0.26;else W=-0.46+$%2*0.24,X=0.48;return new w(Z.x+W,_8,Z.z+X)}let Y=new w(W,0,X);return Y.applyAxisAngle(new w(0,1,0),Z.rotY),new w(Z.x+Y.x,_8,Z.z+Y.z)}isPlayerHopping(J){return this.hopAnims.some((Q)=>Q.playerId===J)}animateTokenStep(J,Q,$,Z,K,W=!1){let X=this.tokenMeshes[J];if(!X){if(K)K();return}let Y=X.position.clone(),U=this.getSlotPosition(Q,$,Z);if(this.cameraMode==="auto")this.focusCameraOnTile(Q);let H=Y.distanceTo(U),q=W||$||H>2.6,N=q?0.85:0.36,G=q?1.85:0.56;this.hopAnims.push({playerId:J,mesh:X,start:Y,end:U,elapsed:0,duration:N,peak:G,onDone:K})}focusCameraOnTile(J){let Q=this.getTileTransform(J),$=new w(Q.x*0.52,0.45,Q.z*0.52),Z=Math.hypot(Q.x,Q.z)||1;this.setAutoCameraGoal(new w(Q.x*0.35+Q.x/Z*9.2,8.8,Q.z*0.35+Q.z/Z*9.2),$)}setAutoCameraGoal(J,Q){this.camGoalPos.copy(J),this.camGoalTarget.copy(Q)}setCameraPreset(J,Q=0){if(this.cameraMode=J,this.lastUserDragTime=0,J==="overview")this.setAutoCameraGoal(new w(0,16.2,14.8),new w(0,0.25,1.55));else if(J==="street")this.setAutoCameraGoal(new w(-4.8,4.4,8.8),new w(0.4,0.9,-0.6));else this.focusCameraOnTile(Q)}setTheme(J){this.theme=J;let Q=J==="night"||J==="galaxy",$=J==="sunset";if(this.isNight=Q,this.bgLayerEls)Object.entries(this.bgLayerEls).forEach(([Z,K])=>{if(K)K.classList.toggle("active",Z===J)});if(this.cosmicAura.visible=J==="galaxy",J==="galaxy")this.scene.environmentIntensity=0.35,this.ambientSparklesMat.opacity=0.85,this.ambientSparklesMat.size=0.55,this.hemiLight.color.setHex(8490232),this.hemiLight.groundColor.setHex(1973067),this.hemiLight.intensity=0.75,this.sunLight.color.setHex(12891645),this.sunLight.intensity=0.88,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.9),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if(J==="night")this.scene.environmentIntensity=0.28,this.ambientSparklesMat.opacity=0.68,this.ambientSparklesMat.size=0.44,this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.6,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.64,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.7),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if($)this.scene.environmentIntensity=0.54,this.ambientSparklesMat.opacity=0.38,this.ambientSparklesMat.size=0.4,this.hemiLight.color.setHex(16765597),this.hemiLight.groundColor.setHex(7027246),this.hemiLight.intensity=0.88,this.sunLight.color.setHex(16755026),this.sunLight.intensity=1.92,this.sunLight.position.set(-14,13,-14),this.nightLights.forEach((Z)=>Z.intensity=1),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=(Z.day+Z.night)*0.48);else this.scene.environmentIntensity=0.6,this.ambientSparklesMat.opacity=0.22,this.ambientSparklesMat.size=0.34,this.hemiLight.color.setHex(16120575),this.hemiLight.groundColor.setHex(9138515),this.hemiLight.intensity=0.85,this.sunLight.color.setHex(16773590),this.sunLight.intensity=2.05,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=0),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.day)}setTimeOfDay(J){this.setTheme(J?"night":"day")}syncProperties(J,Q){G8.forEach(($)=>{let Z=J[$.id];if(!Z)return;let K=this.tileOwnerBars[$.id];if(K)if(Z.owner!==null)K.visible=!0,K.material.color.setHex(Q[Z.owner].hex);else K.visible=!1;let W=this.tileMortgageOverlays[$.id];if(W)W.visible=!!Z.mortgaged;let X=this.houseGroups[$.id];if(X&&$.type==="property"){let Y=X.userData.count||0;if(Y!==Z.houses){X.clear(),X.userData.count=Z.houses;let U=this.getTileTransform($.id),H=-U.d*0.37;if(Z.houses===5){let q=this.createHotelMesh();q.position.set(0,0,H),X.add(q),this.triggerDropAnim(q,0),this.spawnBurst(new w(U.x,_8+0.5,U.z),14427686,18)}else for(let q=0;q<Z.houses;q++){let N=this.createHouseMesh();if(N.position.set(-0.34+q*0.225,0,H),X.add(N),q>=Y)this.triggerDropAnim(N,0),this.spawnBurst(new w(U.x,_8+0.35,U.z),2278750,10)}}}})}createHouseMesh(){let J=new t0,Q=new K0(new K9(0.18,0.17,0.18,2,0.015),new X0({color:16710127,roughness:0.68}));Q.position.y=0.085,Q.castShadow=!0,J.add(Q);let $=new K0(new N9(0.16,0.12,4),new X0({color:1409085,roughness:0.48}));return $.rotation.y=Math.PI/4,$.position.y=0.23,$.castShadow=!0,J.add($),J.add(new K0(new S8(0.04,0.08,0.04),new X0({color:12143148})).translateX(0.05).translateY(0.26).translateZ(-0.03)),J.add(new K0(new S8(0.05,0.08,0.02),new X0({color:7877903})).translateX(-0.035).translateY(0.045).translateZ(0.09)),J.add(new K0(new S8(0.05,0.05,0.02),new X0({color:16707722,emissive:16096779,emissiveIntensity:0.9})).translateX(0.045).translateY(0.1).translateZ(0.09)),J}createHotelMesh(){let J=new t0,Q=new K0(new K9(0.46,0.44,0.26,2,0.02),new X0({color:12131356,roughness:0.38}));Q.position.y=0.22,Q.castShadow=!0,J.add(Q);let $=new X0({color:16436245,metalness:0.88,roughness:0.18}),Z=new X0({color:16707722,emissive:16096779,emissiveIntensity:1});J.add(new K0(new K9(0.5,0.06,0.3,2,0.015),$).translateY(0.46)),J.add(new K0(new K9(0.18,0.05,0.1,2,0.01),$).translateY(0.12).translateZ(0.15));for(let K=0;K<2;K++)for(let W=-1;W<=1;W++)J.add(new K0(new S8(0.08,0.07,0.02),Z).translateX(W*0.13).translateY(0.24+K*0.12).translateZ(0.135));return J}triggerDropAnim(J,Q){J.position.y=Q+1.8,this.dropAnims.push({obj:J,startY:Q+1.8,endY:Q,elapsed:0,duration:0.42})}spawnBurst(J,Q=16436245,$=20){let Z=new S8(0.09,0.09,0.09);for(let K=0;K<$;K++){let W=new G9({color:Q}),X=new K0(Z,W);X.position.copy(J),this.scene.add(X);let Y=Math.random()*Math.PI*2,U=1.4+Math.random()*2.8;this.particles.push({mesh:X,vel:new w(Math.cos(Y)*U,2.5+Math.random()*3.5,Math.sin(Y)*U),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let J=[16436245,15680580,2278750,3718648,12616956];for(let Q=0;Q<6;Q++)setTimeout(()=>{this.spawnBurst(new w((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),J[Q%J.length],26)},Q*240)}initInteraction(){let J=new Q$,Q=new o,$=0,Z=0;this.renderer.domElement.addEventListener("pointerdown",(K)=>{$=K.clientX,Z=K.clientY}),this.renderer.domElement.addEventListener("pointerup",(K)=>{if(Math.hypot(K.clientX-$,K.clientY-Z)>7)return;let W=this.renderer.domElement.getBoundingClientRect();Q.x=(K.clientX-W.left)/W.width*2-1,Q.y=-((K.clientY-W.top)/W.height)*2+1,J.setFromCamera(Q,this.camera);let X=J.intersectObjects(this.tileMeshes,!1);if(X.length>0&&this.onTileClick)this.onTileClick(X[0].object.userData.tileId)})}animate(){requestAnimationFrame(()=>this.animate());let J=Math.min(this.clock.getDelta(),0.05),Q=this.clock.elapsedTime;for(let W of this.animatedCallbacks)W(Q,this.isNight);let $=this.bgLayerEls&&this.bgLayerEls[this.theme];if($){let W=this.controls.getAzimuthalAngle(),X=this.controls.getPolarAngle(),Y=Math.sin(W)*2.6,U=(X-0.72)*3.8;$.style.transform=`translate3d(${Y.toFixed(2)}%, ${U.toFixed(2)}%, 0)`}this.ambientSparkles.rotation.y=Q*0.016;let Z=this.theme==="galaxy"||this.theme==="night";if(this.shootingStars.forEach((W)=>{if(!Z){W.mat.opacity=0;return}if(W.timer-=J,W.timer<=0){let X=(Math.random()-0.5)*1.8;W.start.set(Math.sin(X)*26,6+Math.random()*14,-22-Math.random()*16),W.dir.set(14+Math.random()*8,-4-Math.random()*4,(Math.random()-0.5)*4),W.mesh.position.copy(W.start),W.mesh.lookAt(W.start.clone().add(W.dir)),W.mesh.rotateY(Math.PI/2),W.timer=4.5+Math.random()*5.5,W.age=0}if(W.age!==void 0&&W.age<W.duration){W.age+=J;let X=W.age/W.duration;W.mesh.position.copy(W.start).addScaledVector(W.dir,X),W.mat.opacity=Math.sin(X*Math.PI)*0.92}else W.mat.opacity=0}),Object.values(this.tokenMeshes).forEach((W)=>{W.children.forEach((X)=>{if(X.userData.spin)X.rotation.y=Q*2.2})}),this.activeHalo.visible){let W=1+Math.sin(Q*5)*0.1;this.activeHalo.scale.set(W,W,1)}if(this.diceAnim){let W=this.diceAnim;W.elapsed+=J;let X=Math.min(1,W.elapsed/W.duration),Y=1-Math.pow(1-X,2.6),U=X<0.52?Math.sin(X/0.52*Math.PI)*2.15:X<0.8?Math.sin((X-0.52)/0.28*Math.PI)*0.68:Math.sin((X-0.8)/0.2*Math.PI)*0.16;if([0,1].forEach((H)=>{let q=this.diceMeshes[H];q.position.lerpVectors(W.starts[H],W.targets[H].pos,Y),q.position.y=W.targets[H].pos.y+U;let N=this.getEulerForDieFace(W.targets[H].num,W.targets[H].yaw);if(X<0.74){let G=(1-X)*9.5;q.rotation.set(W.startRots[H].x+G,W.startRots[H].y+G*1.2,W.startRots[H].z+G*0.75,"YXZ")}else{let G=(X-0.74)/0.26;q.rotation.x=w7.lerp(q.rotation.x,N.x,G),q.rotation.y=w7.lerp(q.rotation.y,N.y,G),q.rotation.z=w7.lerp(q.rotation.z,N.z,G)}}),X>=1){[0,1].forEach((q)=>{this.diceMeshes[q].position.copy(W.targets[q].pos),this.diceMeshes[q].rotation.copy(this.getEulerForDieFace(W.targets[q].num,W.targets[q].yaw))});let H=W.onComplete;if(this.diceAnim=null,H)H()}}for(let W=this.hopAnims.length-1;W>=0;W--){let X=this.hopAnims[W];X.elapsed+=J;let Y=Math.min(1,X.elapsed/X.duration),U=Y<0.5?2*Y*Y:1-Math.pow(-2*Y+2,2)/2;X.mesh.position.lerpVectors(X.start,X.end,U),X.mesh.position.y=_8+Math.sin(Y*Math.PI)*X.peak;let H=1+Math.sin(Y*Math.PI)*0.11;if(X.mesh.scale.set(1/Math.sqrt(H),H,1/Math.sqrt(H)),Y>=1){if(X.mesh.position.copy(X.end),X.mesh.scale.set(1,1,1),this.hopAnims.splice(W,1),X.onDone)X.onDone()}}for(let W=this.dropAnims.length-1;W>=0;W--){let X=this.dropAnims[W];X.elapsed+=J;let Y=Math.min(1,X.elapsed/X.duration),U=1-Math.abs(Math.cos(Y*Math.PI*1.5))*(1-Y);if(X.obj.position.y=w7.lerp(X.startY,X.endY,U),Y>=1)X.obj.position.y=X.endY,this.dropAnims.splice(W,1)}for(let W=this.particles.length-1;W>=0;W--){let X=this.particles[W];if(X.life+=J,X.vel.y-=9.5*J,X.mesh.position.addScaledVector(X.vel,J),X.mesh.rotation.x+=5*J,X.mesh.rotation.y+=4*J,X.mesh.position.y<_8)X.mesh.position.y=_8,X.vel.y*=-0.35;if(X.life>=X.maxLife)this.scene.remove(X.mesh),X.mesh.material.dispose(),this.particles.splice(W,1)}let K=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&(K>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var H8={dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/></svg>',deeds:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="4" y="5" width="12" height="16" rx="2"/><path d="M8 5V3.5A1.5 1.5 0 0 1 9.5 2h9A1.5 1.5 0 0 1 20 3.5v13a1.5 1.5 0 0 1-1.5 1.5H16"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="14" x2="13" y2="14"/></svg>',trade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M7 10H20l-3.5-3.5"/><path d="M17 14H4l3.5 3.5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polyline points="20 6 9 17 4 12"/></svg>',arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',board:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',soundOn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',soundOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',house:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M12 3L2 11h3v9h14v-9h3L12 3z"/></svg>',hotel:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M3 21V7l9-4 9 4v14H3zm5-9v2h2v-2H8zm6 0v2h2v-2h-2zm-6 4v2h2v-2H8zm6 0v2h2v-2h-2z"/></svg>',jail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="1.5"/><line x1="8" y1="4" x2="8" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="16" y1="4" x2="16" y2="20"/></svg>',bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="12 2 2 7 22 7 12 2"/><line x1="5" y1="11" x2="5" y2="18"/><line x1="10" y1="11" x2="10" y2="18"/><line x1="14" y1="11" x2="14" y2="18"/><line x1="19" y1="11" x2="19" y2="18"/><line x1="2" y1="21" x2="22" y2="21"/></svg>',station:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="8"/><path d="M12 4a12 12 0 0 0 0 16"/><path d="M12 4a12 12 0 0 1 0 16"/><line x1="4" y1="12" x2="20" y2="12"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z"/></svg>',park:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M12 22v-7"/><path d="M12 3L6 11h4l-3 5h10l-3-5h4L12 3z"/></svg>',star:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',question:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="18.5" r="0.8" fill="currentColor"/></svg>',chest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12h18"/><path d="M7 8V6a5 5 0 0 1 10 0v2"/><rect x="10.5" y="10.5" width="3" height="3.5" rx="0.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>',ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z"/><line x1="9" y1="5" x2="9" y2="19" stroke-dasharray="2 2"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/></svg>',backdrop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="M21 15l-5-4.5L7 20"/></svg>',chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mp-ico-sm"><polyline points="6 9 12 15 18 9"/></svg>',warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M10.3 3.6L1.8 18.4A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.6L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13.5"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>',monopolyM:'<svg viewBox="0 0 26 20" fill="none" class="mp-m-ico"><path d="M4.5 17.5V3.5L13 13.5L21.5 3.5V17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="2" y1="9.2" x2="24" y2="9.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="2" y1="13" x2="24" y2="13" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',dualDice:'<svg viewBox="0 0 46 24" fill="none" class="mp-dual-dice"><g transform="translate(2,2)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="5.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/><circle cx="5.5" cy="14.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="14.5" r="1.4" fill="#334155"/></g><g transform="translate(23,1) rotate(10 10 10)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="6" cy="7" r="1.4" fill="#334155"/><circle cx="13" cy="14" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/></g></svg>',miniJailCard:'<svg viewBox="0 0 18 12" fill="none" class="mp-jail-slot-svg"><rect x="1" y="1" width="16" height="10" rx="1.8" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.16"/><line x1="4.5" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><polyline points="9 3.6 11.6 6 9 8.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'},OY={olive:'<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="13.2" rx="6.2" ry="7.6" transform="rotate(-18 12 13.2)"/><circle cx="14.2" cy="7.3" r="2.2" fill="#dc2626"/><path d="M12 4.5c2-2 5-2 6.5-.5-1.5 1.8-4 2.2-6.5.5z" fill="#bbf7d0"/></svg>',disco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.22"/><line x1="4.5" y1="12" x2="19.5" y2="12"/><line x1="5.8" y1="8.2" x2="18.2" y2="8.2"/><line x1="5.8" y1="15.8" x2="18.2" y2="15.8"/><ellipse cx="12" cy="12" rx="3.8" ry="8"/></svg>',car:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 14.5l1.6-4.4A2.2 2.2 0 0 1 7.7 8.7h8.6a2.2 2.2 0 0 1 2.1 1.4l1.6 4.4V18a1 1 0 0 1-1 1h-1.6a1.5 1.5 0 0 1-3 0H9.6a1.5 1.5 0 0 1-3 0H5a1 1 0 0 1-1-1v-3.5zm3.4-3.7l-.9 2.7h11l-.9-2.7H7.4z"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18l1.2-10-5.4 4.2L12 5l-4.8 7.2L1.8 8 3 18zm1 2.5h16v-1.5H4v1.5z"/></svg>',guitar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.8 3.2l2 2-1.8 1.8-1-1-3.9 3.9c.9 1.6.7 3.7-.7 5.1-1.3 1.3-3.1 1.6-4.6 1l-1.5 1.5c.8 1.6.5 3.6-.9 5-1.7 1.7-4.5 1.7-6.2 0s-1.7-4.5 0-6.2c1.4-1.4 3.4-1.7 5-.9l1.5-1.5c-.6-1.5-.3-3.3 1-4.6 1.4-1.4 3.5-1.6 5.1-.7l3.9-3.9-1-1 1.8-1.8z"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 5a3 3 0 0 1 6 0v1h1.5A3.5 3.5 0 0 1 20 9.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9.5A3.5 3.5 0 0 1 7.5 6H9V5zm2 1h2V5a1 1 0 1 0-2 0v1zm-3.5 7v4h9v-4h-9z"/></svg>'};function y7(J){return OY[J]||OY.olive}function iK(J){return`<svg viewBox="0 0 24 24" class="mp-die-svg"><rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>${({1:[[12,12]],2:[[7,7],[17,17]],3:[[7,7],[12,12],[17,17]],4:[[7,7],[17,7],[7,17],[17,17]],5:[[7,7],[17,7],[12,12],[7,17],[17,17]],6:[[7,6.5],[17,6.5],[7,12],[17,12],[7,17.5],[17,17.5]]}[J]||[[12,12]]).map(([Z,K])=>`<circle cx="${Z}" cy="${K}" r="2.1" fill="${J===1?"#dc2626":"#17202e"}"/>`).join("")}</svg>`}var k$=!0,c6=null;function NF(){if(!k$)return null;if(!c6){let J=window.AudioContext||window.webkitAudioContext;if(J)c6=new J}if(c6&&c6.state==="suspended")c6.resume();return c6}function K7(J,Q=0.08,$="sine",Z=0.07,K=0){let W=NF();if(!W)return;try{let X=W.currentTime+K,Y=W.createOscillator(),U=W.createGain();Y.type=$,Y.frequency.setValueAtTime(J,X),U.gain.setValueAtTime(Z,X),U.gain.exponentialRampToValueAtTime(0.0008,X+Q),Y.connect(U),U.connect(W.destination),Y.start(X),Y.stop(X+Q)}catch(X){}}function FF(){[0.14,0.42,0.8,1.12,1.34].forEach((J,Q)=>{K7(210+Q*42+Math.random()*50,0.06,"triangle",0.085-Q*0.01,J)})}function EF(){K7(520,0.045,"triangle",0.055)}function H9(){K7(660,0.09,"sine",0.08,0),K7(990,0.14,"sine",0.08,0.08)}function R$(){K7(280,0.1,"sawtooth",0.05,0),K7(210,0.15,"sawtooth",0.05,0.09)}function DF(){K7(95,0.18,"sine",0.14,0),K7(110,0.16,"sine",0.12,0.18),K7(440,0.12,"triangle",0.06,0.18)}function kF(){for(let J=0;J<6;J++)K7(J%2===0?1180:1040,0.07,"square",0.045,J*0.07)}var B8=null,g=null,E$=!1,D$=!1,T0=null,tK=["brown","skyblue","pink","orange","red","yellow","green","darkblue","station","utility"],R9={count:3,startMoney:1500,players:[{name:"Tú",isBot:!1,tokenIdx:0},{name:"Carmen",isBot:!0,tokenIdx:1},{name:"Manolo",isBot:!0,tokenIdx:2},{name:"Lucía",isBot:!0,tokenIdx:3}]};function O$(J){for(let Q=J.length-1;Q>0;Q--){let $=Math.floor(Math.random()*(Q+1));[J[Q],J[$]]=[J[$],J[Q]]}return J}function U0(J){return String(J).replace(/[&<>"']/g,(Q)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q])}function $8(J){return`${Math.round(J).toLocaleString("es-ES")} €`}function OF(J,Q,$){let Z={};return G8.forEach((W)=>{if(W.type==="property"||W.type==="station"||W.type==="utility")Z[W.id]={owner:null,houses:0,mortgaged:!1}}),{players:J.map((W,X)=>{let Y=f7[W.tokenIdx]||f7[X%f7.length];return{id:X,name:W.name.trim()||`Jugador ${X+1}`,isBot:W.isBot,tokenIdx:W.tokenIdx,tokenId:Y.id,tokenLabel:Y.label,color:Y.color,hex:Y.hex,money:Q,pos:0,inJail:!1,jailTurns:0,jailCards:0,bankrupt:!1}}),props:Z,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:$,pot:0,chanceDeck:O$([...pK]),chestDeck:O$([...mK]),pendingDebt:null,log:[]}}function A8(){return g.players[g.turnIndex]}function V9(J){return Object.keys(g.props).map(Number).filter((Q)=>g.props[Q].owner===J).sort((Q,$)=>Q-$)}function R7(J){return G8.filter((Q)=>Q.group===J)}function eK(J,Q){let $=R7(Q);return $.length>0&&$.every((Z)=>g.props[Z.id].owner===J)}function JW(J){return R7(J).some((Q)=>g.props[Q.id].mortgaged)}function QW(J){return G8.filter((Q)=>Q.type==="station"&&g.props[Q.id].owner===J&&!g.props[Q.id].mortgaged).length}function $W(J){return G8.filter((Q)=>Q.type==="utility"&&g.props[Q.id].owner===J&&!g.props[Q.id].mortgaged).length}function zY(J,Q){let $=g.props[J.id];if(!$||$.owner===null||$.mortgaged)return 0;if(J.type==="station")return $Y[QW($.owner)]||50;if(J.type==="utility")return Q*($W($.owner)>=2?10:4);if(J.type==="property"){if($.houses>0)return J.rents[$.houses];let Z=J.rents[0];return eK($.owner,J.group)&&!JW(J.group)?Z*2:Z}return 0}function V$(J,Q){let $=G8[Q];if($.type!=="property")return!1;let Z=g.props[Q];if(Z.owner!==J||Z.mortgaged||Z.houses>=5)return!1;if(!eK(J,$.group)||JW($.group))return!1;if(g.players[J].money<$.houseCost)return!1;let K=Math.min(...R7($.group).map((W)=>g.props[W.id].houses));return Z.houses===K}function L$(J,Q){let $=G8[Q];if($.type!=="property")return!1;let Z=g.props[Q];if(Z.owner!==J||Z.houses<=0)return!1;let K=Math.max(...R7($.group).map((W)=>g.props[W.id].houses));return Z.houses===K}function z$(J,Q){let $=G8[Q],Z=g.props[Q];if(!Z||Z.owner!==J||Z.mortgaged)return!1;if($.type==="property"&&R7($.group).some((K)=>g.props[K.id].houses>0))return!1;return!0}function D8(J,Q){if(g.log.unshift({tag:J,html:Q}),g.log.length>70)g.log.pop()}function a8(J){document.getElementById("hud-banner").innerHTML=J}function RF(J){let Q=J.id===g.turnIndex&&!J.bankrupt,$=A8(),Z=Q&&!J.isBot&&g.phase==="PRE_ROLL",K=!$.isBot&&!J.bankrupt&&J.id!==$.id&&g.phase!=="MOVING"&&g.phase!=="GAME_OVER",W=tK.map((N)=>{let G=e9[N],k=N==="station"?"#111827":N==="utility"?"#475569":G.bg;return`<div class="mp-plus-col">${R7(N).map((D)=>{let E=g.props[D.id],A=E.owner===J.id,B=["mp-plus-deed",A?"owned":"",A&&E.mortgaged?"mortgaged":"",A&&E.houses===5?"has-hotel":A&&E.houses>0?"has-houses":""].filter(Boolean).join(" ");if(A)return`<button type="button" class="${B}" style="--g-color:${k}" title="${U0(D.name)} (${$8(D.price)})" onclick="event.stopPropagation(); window.app.inspect(${D.id});"></button>`;return`<span class="${B}" title="${U0(D.name)}"></span>`}).join("")}</div>`}).join(""),X=H8.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${J.jailCards>=1?"owned":""}`),Y=H8.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${J.jailCards>=2?"owned":""}`),U=Q?`
    <div class="mp-plus-turn-bar" ${Z?'onclick="event.stopPropagation(); window.app.roll();" title="Tirar dados"':""}>
      ${J.inJail?`<span class="mp-plus-turn-jail">${H8.jail}<span>IES</span></span>`:H8.dualDice}
    </div>
  `:"",H=J.id===$.id&&!$.isBot?'onclick="window.app.openProps()"':K?`onclick="window.app.openTrade(${J.id})"`:'onclick="window.app.toggleDrawer(true)"',q=J.id===$.id&&!$.isBot?"Abrir tus propiedades":K?`Negociar con ${U0(J.name)}`:`Ver estado de ${U0(J.name)}`;return`
    <div class="mp-plus-card ${Q?"is-active":""} ${J.bankrupt?"is-bankrupt":""}" style="--p-color:${J.color}" ${H} title="${q}">
      ${U}
      <div class="mp-plus-name-bar">
        <span class="mp-plus-token">${y7(J.tokenId)}</span>
        <span class="mp-plus-name">${U0(J.name)}</span>
        ${J.inJail&&!Q?'<span class="mp-plus-mini-tag jail">IES</span>':""}
        ${J.bankrupt?'<span class="mp-plus-mini-tag">KO</span>':""}
      </div>
      <div class="mp-plus-cash-bar">
        <span class="mp-plus-money">${H8.monopolyM}<span>${Math.round(J.money)}</span></span>
        <span class="mp-plus-jail-slots" title="Justificantes IES Gonzalo Nazareno: ${J.jailCards}">
          ${X}${Y}
        </span>
      </div>
      <div class="mp-plus-grid">${W}</div>
    </div>
  `}var VF={brown:"Marrón",skyblue:"Celeste",pink:"Rosa",orange:"Naranja",red:"Rojo",yellow:"Amarillo",green:"Verde",darkblue:"Azul",station:"VIP (3)",utility:"Serv."},LF={COMPRA:"#169847",ALQUILER:"#d97706",DADOS:"#334155",SUERTE:"#ea580c",CAJA:"#1d4ed8",IES:"#dc2626",TRATO:"#7c3aed",SALIDA:"#ca8a04",BOTE:"#15803d",VALME:"#db2777",OBRA:"#0f766e",TASA:"#b91c1c",BANCA:"#0369a1",KO:"#991b1b",INICIO:"#dc1f26"};function aK(J){let Q=g.players[J];if(!Q||Q.bankrupt)return 0;let $=Q.money;return V9(J).forEach((Z)=>{let K=G8[Z],W=g.props[Z];if($+=W.mortgaged?Math.floor(K.price/2):K.price,K.type==="property"&&W.houses>0)$+=W.houses*K.houseCost}),$}function zF(J,Q){let $=J.id===g.turnIndex&&!J.bankrupt,Z=A8(),K=V9(J.id),W=aK(J.id),X=K.filter((q)=>G8[q].type==="station").length,Y=!Z.isBot&&!Z.bankrupt&&g.phase!=="MOVING"&&g.phase!=="GAME_OVER",U=tK.map((q)=>{let N=e9[q],G=R7(q),O=G.filter((D)=>g.props[D.id].owner===J.id).length===G.length&&q!=="utility",M=G.map((D)=>{let E=g.props[D.id],A=E.owner===J.id,B=["mp-matrix-slot",A?"owned":"",A&&E.mortgaged?"mortgaged":"",A&&E.houses===5?"has-hotel":A&&E.houses>0?"has-houses":""].filter(Boolean).join(" ");if(A)return`<button type="button" class="${B}" style="background:${N.bg}" title="${U0(D.name)} (${$8(D.price)})" onclick="event.stopPropagation(); window.app.inspect(${D.id});"></button>`;return`<span class="${B}" title="${U0(D.name)}"></span>`}).join("");return`
      <div class="mp-matrix-group ${O?"complete":""}" style="border-top:3px solid ${N.bg};">
        <div class="mp-matrix-slots">${M}</div>
        <div class="mp-matrix-lbl">${VF[q]}</div>
      </div>
    `}).join(""),H="";if(!J.bankrupt)if(J.id===Z.id&&!Z.isBot)H=`
        <button type="button" ${Y?"":"disabled"} onclick="window.app.toggleDrawer(false); window.app.openProps();" class="mp-btn mp-btn-green mp-btn-sm">
          ${H8.deeds} <span>Mis propiedades (${K.length})</span>
        </button>
      `;else if(Y&&J.id!==Z.id)H=`
        <button type="button" onclick="window.app.toggleDrawer(false); window.app.openTrade(${J.id});" class="mp-btn mp-btn-ivory mp-btn-sm">
          ${H8.trade} <span>Negociar con ${U0(J.name)}</span>
        </button>
      `;else H=`
        <div style="font-size:11px;font-weight:700;color:#64748b;text-align:center;width:100%;padding:4px 0;">
          ${J.isBot?"Controlado por la CPU":"Esperando su turno"}
        </div>
      `;else H='<div style="font-size:11px;font-weight:900;color:#dc2626;text-align:center;width:100%;padding:4px 0;text-transform:uppercase;">En bancarrota</div>';return`
    <div class="mp-hero-card ${$?"is-active":""} ${J.bankrupt?"is-bankrupt":""}">
      <div class="mp-hero-banner" style="background:${J.color}">
        <div class="mp-hero-coin">${y7(J.tokenId)}</div>
        <div class="mp-hero-id">
          <div class="mp-hero-name">${U0(J.name)}</div>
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
          <span class="mp-fin-val cash">${$8(J.money)}</span>
        </div>
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Patrimonio</span>
          <span class="mp-fin-val worth">${$8(W)}</span>
        </div>
      </div>

      <div class="mp-hero-status">
        <span class="mp-hero-status-loc">Casilla: <b>${U0(G8[J.pos].name)}</b></span>
        <span style="white-space:nowrap;">${X>0?`VIP ${X}/3 · `:""}${K.length} prop.</span>
      </div>

      <div class="mp-matrix-wrap">
        <div class="mp-matrix-head">
          <span>Mapa de Escrituras</span>
          <span>Toca para ver</span>
        </div>
        <div class="mp-matrix-grid">${U}</div>
      </div>

      <div class="mp-hero-actions">${H}</div>
    </div>
  `}function k8(){if(!g)return;let J=A8();if(document.documentElement.style.setProperty("--turn-color",J.color),B8)B8.syncPlayers(g.players,J.id),B8.syncProperties(g.props,g.players);let Q=document.getElementById("hud-pot");if(g.freeParkingPot)Q.classList.remove("hidden"),Q.innerHTML=`${H8.park} <span>Alquería · ${$8(g.pot)}</span>`;else Q.classList.add("hidden");document.getElementById("hud-dice").innerHTML=`
    ${iK(g.dice[0])}
    ${iK(g.dice[1])}
    <span style="margin-left:2px;">= ${g.dice[0]+g.dice[1]}</span>
  `;let $=g.players.map(RF).join("");document.getElementById("players-list-desktop").innerHTML=$;let Z=[...g.players].sort((B,P)=>aK(P.id)-aK(B.id)),K={};Z.forEach((B,P)=>{K[B.id]=P+1}),document.getElementById("players-list-mobile").innerHTML=g.players.map((B)=>zF(B,K[B.id])).join("");let W=document.getElementById("active-player-chip");if(W)W.innerHTML=`
      <div class="mp-token-medallion" style="background:${J.color}">
        ${y7(J.tokenId)}
      </div>
      <span class="mp-active-chip-name">${U0(J.name)}</span>
      <span class="mp-active-chip-cash">${$8(J.money)}</span>
    `;let X=V9(J.id).length,Y=document.getElementById("btn-props-count");if(Y)Y.textContent=String(X);let U=!J.isBot&&!J.bankrupt&&g.phase!=="GAME_OVER",H=document.getElementById("btn-roll"),q=document.getElementById("btn-roll-label"),N=document.getElementById("btn-end-turn");H.classList.toggle("hidden",!(U&&g.phase==="PRE_ROLL")),q.textContent=J.inJail?"Tirar dobles":"Tirar dados",N.classList.toggle("hidden",!(U&&g.phase==="POST_ROLL"));let G=U&&g.phase!=="MOVING";document.getElementById("btn-props").disabled=!G,document.getElementById("btn-trade").disabled=!G;let k=document.getElementById("jail-bar"),O=U&&g.phase==="PRE_ROLL"&&J.inJail;if(k.classList.toggle("hidden",!O),O)document.getElementById("jail-status-txt").innerHTML=`${H8.jail} <span>IES Gonzalo Nazareno · Intento ${J.jailTurns+1} de 3</span>`,document.getElementById("btn-jail-pay").disabled=J.money<50,document.getElementById("btn-jail-card").classList.toggle("hidden",J.jailCards<=0);let M=document.getElementById("debt-bar"),D=U&&g.phase==="DEBT"&&g.pendingDebt;if(M.classList.toggle("hidden",!D),D)document.getElementById("debt-txt").innerHTML=`${H8.warning} <span>Deuda pendiente: ${$8(g.pendingDebt.amount)} (${U0(g.pendingDebt.reason)})</span>`,document.getElementById("btn-pay-debt").disabled=J.money<g.pendingDebt.amount;let E=document.getElementById("ov-log-count");if(E)E.textContent=String(g.log.length);let A=g.log.slice(0,50).map((B)=>{return`
      <div class="mp-chron-item">
        <span class="mp-chron-badge" style="background:${LF[B.tag]||"#334155"}">${U0(B.tag)}</span>
        <span class="mp-chron-text">${B.html}</span>
      </div>
    `}).join("");document.getElementById("event-log-desktop").innerHTML=A,document.getElementById("event-log-mobile").innerHTML=A}function MF(){if(!g||g.phase!=="PRE_ROLL")return;let J=A8();if(J.isBot||J.bankrupt)return;MY()}function MY(){let J=A8();g.phase="MOVING";let Q=1+Math.floor(Math.random()*6),$=1+Math.floor(Math.random()*6);k8(),a8(`<b>${U0(J.name)}</b> lanza los dados...`),FF(),B8.rollDice3D(Q,$,()=>{g.dice=[Q,$],k8(),a8(`<b>${U0(J.name)}</b> saca <b>${Q} + ${$} = ${Q+$}</b>${Q===$?" (¡Dobles!)":""}`),setTimeout(()=>BF(Q,$),450)})}function BF(J,Q){let $=A8(),Z=J+Q,K=J===Q;if($.inJail)if(K){$.inJail=!1,$.jailTurns=0,g.doublesCount=0,D8("IES",`<b>${U0($.name)}</b> saca dobles (${J}+${Q}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),a8(`¡Dobles (${J}+${Q})! <b>${U0($.name)}</b> sale del Gonzalo Nazareno.`),oK($,Z,!1);return}else if($.jailTurns++,$.jailTurns>=3){$.inJail=!1,$.jailTurns=0,D8("IES",`<b>${U0($.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga 50 € y sale (${J}+${Q}).`),s6($,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!$.bankrupt)oK($,Z,!1)});return}else{D8("IES",`<b>${U0($.name)}</b> saca ${J}+${Q} y continúa en el <b>Gonzalo Nazareno</b> (${$.jailTurns}/3).`),a8(`${J}+${Q}: <b>${U0($.name)}</b> sigue en Jefatura.`),g.phase="POST_ROLL",k8(),rK();return}if(K){if(g.doublesCount++,g.doublesCount>=3){D8("IES",`<b>${U0($.name)}</b> saca 3 dobles seguidos. Directo al <b>IES Gonzalo Nazareno</b>.`),ZW($),g.phase="POST_ROLL",k8(),rK();return}}else g.doublesCount=0;D8("DADOS",`<b>${U0($.name)}</b> saca <b>${J} + ${Q} = ${Z}</b>${K?" (Dobles)":""}.`),a8(`<b>${U0($.name)}</b> avanza ${Z} casillas...`),oK($,Z,K)}function oK(J,Q,$){let Z=Q,K=()=>{if(Z<=0){setTimeout(()=>KW(J,$),260);return}if(Z--,J.pos=(J.pos+1)%40,EF(),J.pos===0){J.money+=200,H9();let X=B8.getTileTransform(0);B8.spawnBurst(new w(X.x,0.7,X.z),16436245,22),D8("SALIDA",`<b>${U0(J.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+200 €</b>.`)}let W=g.players.filter((X)=>!X.bankrupt&&X.id!==J.id&&X.pos===J.pos&&!X.inJail).length;B8.animateTokenStep(J.id,J.pos,!1,W,()=>{if(k8(),Z>0)setTimeout(K,75);else K()})};K()}function AF(J,Q,$=!0,Z=!1){if($&&Q<J.pos)J.money+=200,H9(),D8("SALIDA",`<b>${U0(J.name)}</b> pasa por la Salida y cobra <b>+200 €</b>.`);J.pos=Q,B8.animateTokenStep(J.id,Q,!1,0,()=>{k8(),setTimeout(()=>KW(J,Z),260)},!0)}function ZW(J){kF(),J.pos=10,J.inJail=!0,J.jailTurns=0,g.doublesCount=0,a8(`Suena el timbre: <b>${U0(J.name)}</b> va directo al IES Gonzalo Nazareno.`),B8.animateTokenStep(J.id,10,!0,0,()=>{let Q=B8.getTileTransform(10);B8.spawnBurst(new w(Q.x,0.9,Q.z),16347926,18),k8()})}function g8(J){let Q=A8();if(g.phase==="GAME_OVER")return;if(Q.bankrupt){M$();return}if(J&&!Q.inJail){if(g.phase="PRE_ROLL",a8(`¡Dobles! <b>${U0(Q.name)}</b> tira de nuevo.`),k8(),Q.isBot)setTimeout(()=>WW(),700)}else g.phase="POST_ROLL",k8(),rK()}function KW(J,Q){let $=G8[J.pos],Z=g.dice[0]+g.dice[1];if(g.phase="ACTION",a8(`<b>${U0(J.name)}</b> cae en <b>${U0($.name)}</b>`),B8.cameraMode==="auto")B8.focusCameraOnTile($.id);if(k8(),$.type==="station")DF();if($.type==="go"){g8(Q);return}if($.type==="jail"){D8("VISITA",`<b>${U0(J.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),g8(Q);return}if($.type==="gojail"){D8("IES",`<b>${U0(J.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),ZW(J),g8(!1);return}if($.type==="parking"){if(g.freeParkingPot&&g.pot>0){let W=g.pot;g.pot=0,J.money+=W,H9();let X=B8.getTileTransform(20);B8.spawnBurst(new w(X.x,0.9,X.z),8702998,26),D8("BOTE",`<b>${U0(J.name)}</b> recoge el bote del Parque de la Alquería: <b>+${$8(W)}</b>.`),a8(`Bote del Parque de la Alquería: <b>+${$8(W)}</b> para ${U0(J.name)}`)}else D8("PARQUE",`<b>${U0(J.name)}</b> descansa en el Parque de la Alquería.`);g8(Q);return}if($.type==="festivity"){J.money+=$.bonus,H9();let W=B8.getTileTransform(35);B8.spawnBurst(new w(W.x,0.9,W.z),16007006,24),D8("VALME",`<b>${U0(J.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${$8($.bonus)}</b>.`),a8(`Romería de Valme: <b>+${$8($.bonus)}</b> para ${U0(J.name)}`),g8(Q);return}if($.type==="tax"){D8("TASA",`<b>${U0(J.name)}</b> paga <b>${$8($.amount)}</b> por ${$.name}.`),s6(J,$.amount,null,$.name,()=>g8(Q));return}if($.type==="chance"||$.type==="chest"){wF(J,$.type,Q);return}let K=g.props[$.id];if(K.owner===null)if(J.isBot)SF(J,$,Q);else TF(J,$,Q);else if(K.owner===J.id)D8("PROPIA",`<b>${U0(J.name)}</b> pasa por su propiedad (${$.name}).`),g8(Q);else if(K.mortgaged)D8("HIPOT.",`${$.name} está hipotecada. <b>${U0(J.name)}</b> no paga alquiler.`),g8(Q);else{let W=g.players[K.owner],X=zY($,Z),Y=$.type==="station"?` (${QW(W.id)}/3 estaciones)`:"";D8("ALQUILER",`<b>${U0(J.name)}</b> paga <b>${$8(X)}</b> a <b>${U0(W.name)}</b> por ${$.name}${Y}.`),a8(`Alquiler en ${$.name}: <b>${$8(X)}</b> para ${U0(W.name)}`),s6(J,X,W.id,`Alquiler de ${$.name}`,()=>g8(Q))}}function s6(J,Q,$,Z,K){if(J.money>=Q){if(J.money-=Q,R$(),$!==null)g.players[$].money+=Q;else if(g.freeParkingPot)g.pot+=Q;if(k8(),K)K();return}if(J.isBot){if(vF(J,Q),J.money>=Q){if(J.money-=Q,$!==null)g.players[$].money+=Q;else if(g.freeParkingPot)g.pot+=Q;if(k8(),K)K()}else if(BY(J,$),k8(),AY(),g.phase!=="GAME_OVER"&&K)K()}else g.phase="DEBT",g.pendingDebt={amount:Q,creditorId:$,reason:Z,onResolved:K},a8(`Faltan ${$8(Q-J.money)} para pagar <b>${U0(Z)}</b>.`),k8()}function PF(){if(!g||g.phase!=="DEBT"||!g.pendingDebt)return;let J=A8(),Q=g.pendingDebt;if(J.money<Q.amount)return;if(J.money-=Q.amount,R$(),Q.creditorId!==null)g.players[Q.creditorId].money+=Q.amount;else if(g.freeParkingPot)g.pot+=Q.amount;let $=Q.onResolved;if(g.pendingDebt=null,D8("PAGO",`<b>${U0(J.name)}</b> salda su deuda de ${$8(Q.amount)}.`),k8(),$)$()}function CF(){if(!g||g.phase!=="DEBT"||!g.pendingDebt)return;let J=A8(),Q=g.pendingDebt.creditorId;if(g.pendingDebt=null,BY(J,Q),k8(),!AY())M$()}function BY(J,Q){J.bankrupt=!0;let $=Math.max(0,J.money);if(J.money=0,Q!==null&&!g.players[Q].bankrupt){let Z=g.players[Q];Z.money+=$,Z.jailCards+=J.jailCards,V9(J.id).forEach((K)=>{g.props[K].owner=Q,g.props[K].houses=0}),D8("KO",`<b>${U0(J.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${U0(Z.name)}</b>.`)}else V9(J.id).forEach((Z)=>{g.props[Z]={owner:null,houses:0,mortgaged:!1}}),D8("KO",`<b>${U0(J.name)}</b> cae en <b>bancarrota</b>.`);J.jailCards=0}function AY(){let J=g.players.filter((Q)=>!Q.bankrupt);if(J.length===1){g.phase="GAME_OVER";let Q=J[0];return H9(),B8.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
        <h2 class="mp-modal-title">${H8.trophy} <span>¡Victoria Nazarena!</span></h2>
      </div>
      <div class="mp-victory-box">
        <div class="mp-victory-crown" style="background:${Q.color}">
          ${y7(Q.tokenId)}
        </div>
        <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">
          ${U0(Q.name)} domina Dos Hermanas
        </div>
        <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">
          Termina con <b style="color:#fde047;">${$8(Q.money)}</b> y <b style="color:#ffffff;">${V9(Q.id).length} propiedades</b> en ${g.turnNumber} rondas.
        </div>
        <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">
          Jugar otra partida
        </button>
      </div>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function _F(){let J=A8();if(!J.inJail||J.money<50||g.phase!=="PRE_ROLL")return;if(J.money-=50,g.freeParkingPot)g.pot+=50;J.inJail=!1,J.jailTurns=0,R$(),D8("IES",`<b>${U0(J.name)}</b> paga 50 € y sale del <b>IES Gonzalo Nazareno</b>.`),a8("Saliste del Gonzalo Nazareno. ¡Tira los dados!"),k8()}function IF(){let J=A8();if(!J.inJail||J.jailCards<=0||g.phase!=="PRE_ROLL")return;J.jailCards--,J.inJail=!1,J.jailTurns=0,H9(),D8("IES",`<b>${U0(J.name)}</b> presenta su justificante y sale del <b>IES Gonzalo Nazareno</b>.`),a8("Justificante aceptado. ¡Tira los dados!"),k8()}function wF(J,Q,$){let Z=Q==="chance";if((Z?g.chanceDeck:g.chestDeck).length===0)if(Z)g.chanceDeck=O$([...pK]);else g.chestDeck=O$([...mK]);let W=(Z?g.chanceDeck:g.chestDeck).shift(),X=()=>{switch(document.getElementById("card-modal").classList.add("hidden"),D8(Z?"SUERTE":"CAJA",`<b>${U0(J.name)}</b>: ${W.text}`),W.action){case"gain":J.money+=W.amount,H9(),k8(),g8($);break;case"pay":s6(J,W.amount,null,Z?"Suerte":"Caja Nazarena",()=>g8($));break;case"jail":ZW(J),g8(!1);break;case"jailCard":J.jailCards++,H9(),k8(),g8($);break;case"moveTo":AF(J,W.target,!0,$);break;case"moveBack":J.pos=(J.pos-W.steps+40)%40,B8.animateTokenStep(J.id,J.pos,!1,0,()=>{k8(),KW(J,$)});break;case"repairs":{let Y=0;if(V9(J.id).forEach((U)=>{let H=g.props[U].houses;if(H===5)Y+=W.hotel;else if(H>0)Y+=H*W.house}),Y>0)s6(J,Y,null,"Reformas",()=>g8($));else g8($);break}case"payEach":{let Y=g.players.filter((H)=>!H.bankrupt&&H.id!==J.id),U=Y.length*W.amount;s6(J,U,null,"Ronda de tapas",()=>{if(!J.bankrupt){if(g.freeParkingPot)g.pot=Math.max(0,g.pot-U);Y.forEach((H)=>H.money+=W.amount),k8()}g8($)});break}case"collectEach":{let Y=g.players.filter((H)=>!H.bankrupt&&H.id!==J.id),U=0;Y.forEach((H)=>{let q=Math.min(H.money,W.amount);H.money-=q,U+=q}),J.money+=U,H9(),k8(),g8($);break}}};if(J.isBot)a8(`${Z?"Suerte":"Caja Nazarena"}: ${W.text}`),setTimeout(X,950);else document.getElementById("card-content").innerHTML=`
      <div class="mp-event-card ${Z?"chance":"chest"}">
        <div class="mp-event-card-inner">
          <div class="mp-event-emblem">${Z?H8.question:H8.chest}</div>
          <div class="mp-event-kicker">${Z?"Suerte":"Caja Nazarena"}</div>
          <div class="mp-event-text">${U0(W.text)}</div>
          <button id="card-ok-btn" class="mp-btn ${Z?"mp-btn-ivory":"mp-btn-green"}" style="width:100%;">Continuar</button>
        </div>
      </div>
    `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=X}function PY(J,Q,$){let Z=e9[J.group],K=Q?Q.houses:0,W=Q?Q.mortgaged:!1,X=$&&J.type==="property"&&eK($.id,J.group)&&!JW(J.group),Y=$&&J.type==="station"?QW($.id):0,U=$&&J.type==="utility"?$W($.id):0,H="",q="";if(J.type==="station")H=`
      <div style="font-size:11px;font-weight:800;text-align:center;color:#312e81;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.04em;">
        Red Nocturna · Privé · La B3 · Club Kristal
      </div>
      <div class="mp-deed-row ${Y===1?"highlight":""}"><span>Alquiler (1 estación)</span><b>50 €</b></div>
      <div class="mp-deed-row ${Y===2?"highlight":""}"><span>Con 2 estaciones</span><b>100 €</b></div>
      <div class="mp-deed-row ${Y===3?"highlight":""}"><span>Con las 3 estaciones</span><b>200 €</b></div>
    `,q=`<span>Valor escritura: ${$8(J.price)}</span><span>Hipoteca: ${$8(J.price/2)}</span>`;else if(J.type==="utility")H=`
      <div class="mp-deed-row ${U===1?"highlight":""}"><span>Si posees 1 servicio</span><b>4 × dados</b></div>
      <div class="mp-deed-row ${U===2?"highlight":""}"><span>Si posees Luz y Agua</span><b>10 × dados</b></div>
    `,q=`<span>Valor escritura: ${$8(J.price)}</span><span>Hipoteca: ${$8(J.price/2)}</span>`;else H=`
      <div class="mp-deed-row ${$&&K===0&&!X?"highlight":""}"><span>Alquiler base</span><b>${J.rents[0]} €</b></div>
      <div class="mp-deed-row ${$&&K===0&&X?"highlight":""}"><span>Con grupo completo</span><b>${J.rents[0]*2} €</b></div>
      <div class="mp-deed-row ${K===1?"highlight":""}"><span>Con 1 casa</span><b>${J.rents[1]} €</b></div>
      <div class="mp-deed-row ${K===2?"highlight":""}"><span>Con 2 casas</span><b>${J.rents[2]} €</b></div>
      <div class="mp-deed-row ${K===3?"highlight":""}"><span>Con 3 casas</span><b>${J.rents[3]} €</b></div>
      <div class="mp-deed-row ${K===4?"highlight":""}"><span>Con 4 casas</span><b>${J.rents[4]} €</b></div>
      <div class="mp-deed-row ${K===5?"highlight":""}"><span>Con HOTEL</span><b>${J.rents[5]} €</b></div>
    `,q=`<span>Casa / Hotel: ${$8(J.houseCost)}</span><span>Hipoteca: ${$8(J.price/2)}</span>`;let N=$!==void 0?`
    <div class="mp-deed-owner-row">
      <span style="color:#5a6878;">Propietario</span>
      <span style="display:inline-flex;align-items:center;gap:6px;">
        ${$?`<span style="width:10px;height:10px;border-radius:99px;background:${$.color};display:inline-block;"></span><b>${U0($.name)}</b>`:'<b style="color:#169847;">Disponible en Banca</b>'}
        ${W?'<span class="mp-mort-stamp">Hipotecada</span>':""}
      </span>
    </div>
  `:"";return`
    <div class="mp-title-deed">
      <div class="mp-deed-frame">
        <div class="mp-deed-header" style="background:${Z.bg};color:${Z.text};">
          <div class="mp-deed-kicker">Escritura de Propiedad · ${Z.name}</div>
          <div class="mp-deed-name">${U0(J.name)}</div>
        </div>
        <div class="mp-deed-body">
          ${N}
          <div class="mp-deed-table">${H}</div>
          <hr class="mp-deed-divider" />
          <div class="mp-deed-foot-meta">${q}</div>
        </div>
      </div>
    </div>
  `}function TF(J,Q,$){let Z=J.money>=Q.price,K=J.money-Q.price;document.getElementById("decision-content").innerHTML=`
    ${PY(Q,null,null)}
    <div class="mp-buy-tray">
      <div class="mp-buy-price-row">
        <div>
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Precio de compra</div>
          <div class="mp-buy-price-big">${$8(Q.price)}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Tu saldo</div>
          <div style="font-size:13px;font-weight:800;color:${Z?"#4ade80":"#f87171"};">
            ${$8(J.money)} ${Z?`→ ${$8(K)}`:"(Insuficiente)"}
          </div>
        </div>
      </div>
      <div class="mp-buy-actions">
        <button id="btn-decline-buy" class="mp-btn mp-btn-ivory">Pasar</button>
        <button id="btn-confirm-buy" ${Z?"":"disabled"} class="mp-btn mp-btn-green">Comprar</button>
      </div>
    </div>
  `;let W=document.getElementById("decision-modal");W.classList.remove("hidden"),document.getElementById("btn-confirm-buy").onclick=()=>{J.money-=Q.price,g.props[Q.id].owner=J.id,H9();let X=B8.getTileTransform(Q.id);B8.spawnBurst(new w(X.x,0.5,X.z),J.hex,16),D8("COMPRA",`<b>${U0(J.name)}</b> compra <b>${Q.name}</b> por <b>${$8(Q.price)}</b>.`),W.classList.add("hidden"),k8(),g8($)},document.getElementById("btn-decline-buy").onclick=()=>{D8("PASAR",`<b>${U0(J.name)}</b> decide no comprar ${Q.name}.`),W.classList.add("hidden"),g8($)}}function M$(){if(!g||g.phase==="GAME_OVER")return;let J=(g.turnIndex+1)%g.players.length,Q=0;while(g.players[J].bankrupt&&Q<g.players.length)J=(J+1)%g.players.length,Q++;if(J<=g.turnIndex)g.turnNumber++;g.turnIndex=J,g.doublesCount=0,g.phase="PRE_ROLL";let $=A8();if(a8(`Turno de <b>${U0($.name)}</b>`),B8.cameraMode==="auto")B8.focusCameraOnTile($.pos);if(k8(),$.isBot&&!$.bankrupt)setTimeout(()=>WW(),650)}function rK(){let J=A8();if(!J.isBot||J.bankrupt||g.phase==="GAME_OVER")return;setTimeout(()=>{CY(J),k8(),setTimeout(()=>M$(),600)},600)}function WW(){if(!g||g.phase!=="PRE_ROLL")return;let J=A8();if(!J.isBot||J.bankrupt)return;if(J.inJail){if(J.jailCards>0)J.jailCards--,J.inJail=!1,J.jailTurns=0,D8("IES",`<b>${U0(J.name)}</b> usa justificante en el Gonzalo Nazareno.`);else if(J.money>=320&&J.jailTurns>=1){if(J.money-=50,g.freeParkingPot)g.pot+=50;J.inJail=!1,J.jailTurns=0,D8("IES",`<b>${U0(J.name)}</b> paga 50 € y sale del Gonzalo Nazareno.`)}}jF(J),CY(J),MY()}function SF(J,Q,$){let Z=J.money>=Q.price+(Q.type==="station"?40:120);setTimeout(()=>{if(Z){J.money-=Q.price,g.props[Q.id].owner=J.id,H9();let K=B8.getTileTransform(Q.id);B8.spawnBurst(new w(K.x,0.5,K.z),J.hex,12),D8("COMPRA",`<b>${U0(J.name)}</b> compra <b>${Q.name}</b> por <b>${$8(Q.price)}</b>.`)}else D8("PASAR",`<b>${U0(J.name)}</b> pasa de comprar ${Q.name}.`);k8(),g8($)},550)}function CY(J){let Q=!0;while(Q){Q=!1;for(let $ of G8)if($.type==="property"&&V$(J.id,$.id)&&J.money-$.houseCost>=220){J.money-=$.houseCost,g.props[$.id].houses++,D8("OBRA",`<b>${U0(J.name)}</b> construye en <b>${$.name}</b>.`),Q=!0;break}}}function jF(J){for(let Q of V9(J.id)){let $=g.props[Q],Z=Math.ceil(G8[Q].price/2*1.1);if($.mortgaged&&J.money-Z>=260)J.money-=Z,$.mortgaged=!1,D8("BANCA",`<b>${U0(J.name)}</b> deshipoteca <b>${G8[Q].name}</b>.`)}}function vF(J,Q){let $=!0;while(J.money<Q&&$){$=!1;for(let Z of V9(J.id))if(L$(J.id,Z)){if(g.props[Z].houses--,J.money+=Math.floor(G8[Z].houseCost/2),$=!0,J.money>=Q)break}}for(let Z of V9(J.id)){if(J.money>=Q)break;if(z$(J.id,Z))g.props[Z].mortgaged=!0,J.money+=Math.floor(G8[Z].price/2)}}function fF(J){let Q=A8();if(!V$(Q.id,J))return;let $=G8[J];Q.money-=$.houseCost,g.props[J].houses++,H9(),D8("OBRA",`<b>${U0(Q.name)}</b> construye en <b>${$.name}</b> (-${$8($.houseCost)}).`),k8()}function yF(J){let Q=A8();if(!L$(Q.id,J))return;let $=G8[J];g.props[J].houses--,Q.money+=Math.floor($.houseCost/2),H9(),k8()}function bF(J){let Q=A8();if(!z$(Q.id,J))return;g.props[J].mortgaged=!0,Q.money+=Math.floor(G8[J].price/2),H9(),k8()}function hF(J){let Q=A8(),$=g.props[J],Z=Math.ceil(G8[J].price/2*1.1);if(!$||$.owner!==Q.id||!$.mortgaged||Q.money<Z)return;Q.money-=Z,$.mortgaged=!1,R$(),k8()}function _Y(J){if(!g)return;let Q=G8[J],$=document.getElementById("tile-modal-content");if(Q.type==="property"||Q.type==="station"||Q.type==="utility"){let Z=g.props[Q.id],K=Z.owner!==null?g.players[Z.owner]:null,W=A8(),X=K&&K.id===W.id&&!W.isBot,Y="";if(X){let U=V$(W.id,Q.id),H=L$(W.id,Q.id),q=z$(W.id,Q.id),N=Math.ceil(Q.price/2*1.1),G=Z.mortgaged&&W.money>=N;Y=`
        <div class="mp-prop-actions">
          ${Q.type==="property"?`
            <button onclick="window.app.buildHouse(${Q.id}); window.app.inspect(${Q.id});" ${U?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${H8.plus} Casa (${Q.houseCost} €)</button>
            <button onclick="window.app.sellHouse(${Q.id}); window.app.inspect(${Q.id});" ${H?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${H8.minus} Vender</button>
          `:""}
          ${!Z.mortgaged?`
            <button onclick="window.app.mortgage(${Q.id}); window.app.inspect(${Q.id});" ${q?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+${Q.price/2} €)</button>
          `:`
            <button onclick="window.app.unmortgage(${Q.id}); window.app.inspect(${Q.id});" ${G?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-${N} €)</button>
          `}
        </div>
      `}$.innerHTML=`
      ${PY(Q,Z,K)}
      <div class="mp-buy-tray">
        ${Y}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
      </div>
    `}else{let Z={go:"Plaza de la Constitución (Ayuntamiento). Cobra 200 € cada vez que pases o caigas aquí.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura: sal sacando dobles, pagando 50 € o con un justificante.",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos y multas.",gojail:"Te mandan directo a Jefatura del IES Gonzalo Nazareno sin cobrar la Salida.",chance:"Roba una carta de Suerte nazarena.",chest:"Roba una carta de Caja Nazarena.",tax:`Impuesto municipal de Dos Hermanas: ${$8(Q.amount)}.`,festivity:`¡Romería de Valme! Cobras +${$8(Q.bonus)} de celebración.`},K={go:H8.bank,jail:H8.jail,parking:H8.park,gojail:H8.warning,chance:H8.question,chest:H8.chest,tax:H8.bank,festivity:H8.star}[Q.type]||H8.star;$.innerHTML=`
      <div class="mp-modal-shell">
        <div class="mp-modal-head">
          <h3 class="mp-modal-title">${K} <span>${U0(Q.name)}</span></h3>
        </div>
        <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
          <p style="margin:0;font-size:13px;font-weight:600;line-height:1.5;color:#f1f5f9;">${Z[Q.type]||""}</p>
          <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
        </div>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function xF(){if(!g)return;if(A8().isBot)return;IY(),document.getElementById("props-modal").classList.remove("hidden")}function IY(){let J=A8(),Q=V9(J.id),$=document.getElementById("props-modal-body"),Z=`
    <div class="mp-props-bar">
      <div style="display:flex;align-items:center;gap:9px;">
        <div class="mp-token-medallion" style="background:${J.color};width:30px;height:30px;">${y7(J.tokenId)}</div>
        <div>
          <div style="font-size:13px;font-weight:900;color:#ffffff;">${U0(J.name)}</div>
          <div style="font-size:11px;font-weight:700;color:rgba(226,236,245,0.74);">${Q.length} escrituras en cartera</div>
        </div>
      </div>
      <div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${$8(J.money)}</div>
    </div>
  `;if(Q.length===0){$.innerHTML=`
      ${Z}
      <div style="padding:36px 20px;text-align:center;color:rgba(226,236,245,0.78);font-size:13px;font-weight:700;">
        Todavía no tienes escrituras. Compra calles de Dos Hermanas o estaciones nocturnas (Privé, La B3, Club Kristal) al caer en ellas.
      </div>
    `;return}let K=tK.map((W)=>{let X=Q.filter((N)=>G8[N].group===W);if(!X.length)return"";let Y=R7(W),U=e9[W],H=X.length===Y.length&&W!=="utility"&&W!=="station",q=X.map((N)=>{let G=G8[N],k=g.props[N],O=V$(J.id,N),M=L$(J.id,N),D=z$(J.id,N),E=Math.ceil(G.price/2*1.1),A=k.mortgaged&&J.money>=E,B=G.type==="utility"?`${$W(J.id)>=2?10:4} × dados`:$8(zY(G,7)),P=k.houses===5?`<span class="mp-hotel-chip" title="Hotel">${H8.hotel}</span>`:k.houses>0?Array(k.houses).fill(`<span class="mp-house-chip" title="Casa">${H8.house}</span>`).join(""):"";return`
        <div class="mp-prop-card ${k.mortgaged?"is-mortgaged":""}">
          <div class="mp-prop-card-top" style="background:${U.bg};color:${U.text};">
            <span class="mp-prop-card-name">${U0(G.name)}</span>
            <span class="mp-houses-pips">${P}</span>
          </div>
          <div class="mp-prop-card-body">
            <div class="mp-prop-rent-line">
              <span>${k.mortgaged?'<span class="mp-mort-stamp">Hipotecada</span>':"Alquiler actual"}</span>
              <b>${k.mortgaged?"0 €":B}</b>
            </div>
            <div class="mp-prop-actions">
              ${G.type==="property"?`
                <button onclick="window.app.buildHouse(${N}); window.app.renderProps();" ${O?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${H8.plus} Casa (${G.houseCost}€)</button>
                <button onclick="window.app.sellHouse(${N}); window.app.renderProps();" ${M?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${H8.minus} Vender</button>
              `:""}
              ${!k.mortgaged?`
                <button onclick="window.app.mortgage(${N}); window.app.renderProps();" ${D?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+${G.price/2} €)</button>
              `:`
                <button onclick="window.app.unmortgage(${N}); window.app.renderProps();" ${A?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-${E} €)</button>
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
          ${H?'<span class="mp-monopoly-tag">Monopolio completo</span>':""}
        </div>
        <div class="mp-props-grid">${q}</div>
      </div>
    `}).join("");$.innerHTML=`${Z}<div class="mp-props-body mp-scroll">${K}</div>`}function RY(J){return V9(J).filter((Q)=>{let $=G8[Q];return $.type!=="property"||!R7($.group).some((Z)=>g.props[Z.id].houses>0)})}function gF(J=null){if(!g)return;let Q=A8();if(Q.isBot||g.phase==="MOVING"||g.phase==="GAME_OVER")return;let $=g.players.filter((K)=>!K.bankrupt&&K.id!==Q.id);if(!$.length)return;let Z=$.find((K)=>K.id===J)||$[0];wY(Z.id),O7(),document.getElementById("trade-modal").classList.remove("hidden")}function wY(J){T0={partnerId:J,offMoney:0,reqMoney:0,offProps:new Set,reqProps:new Set,offJail:!1,reqJail:!1,confirmMode:!1,error:""}}function TY(){let J=(Z)=>[...Z].reduce((K,W)=>K+(g.props[W].mortgaged?Math.round(G8[W].price*0.6):Math.round(G8[W].price*1.1)),0),Q=T0.offMoney+J(T0.offProps)+(T0.offJail?50:0),$=T0.reqMoney+J(T0.reqProps)+(T0.reqJail?50:0);return{offTotal:Q,reqTotal:$}}function VY(J,Q,$,Z,K,W){let X=J==="off",Y=W.length?W.map((H)=>{let q=G8[H],N=g.props[H],G=e9[q.group],k=Z.has(H);return`
          <button type="button" onclick="window.app.tradeToggleProp('${J}', ${H})" class="mp-mini-deed ${k?"selected":""}">
            <div class="mp-mini-deed-bar" style="background:${G.bg};color:${G.text};">
              <span>${q.type==="station"?"VIP":q.type==="utility"?"SERV.":G.name.slice(0,6)}</span>
            </div>
            <div class="mp-mini-deed-check">${H8.check}</div>
            <div class="mp-mini-deed-body">
              <div class="mp-mini-deed-name">${U0(q.name)}</div>
              <div class="mp-mini-deed-price">
                <span>${$8(q.price)}</span>
                ${N.mortgaged?'<span class="mp-mort-stamp">Hip.</span>':""}
              </div>
            </div>
          </button>
        `}).join(""):'<div style="grid-column:1/-1;padding:18px 8px;text-align:center;font-size:11.5px;font-weight:700;color:#8c9aab;">Sin escrituras negociables</div>',U=Q.jailCards>0?`
    <button type="button" onclick="window.app.tradeToggleJail('${J}')" class="mp-jail-toggle ${K?"selected":""}">
      <span style="display:inline-flex;align-items:center;gap:6px;">${H8.ticket} Justificante IES Gonzalo Nazareno</span>
      <span>${K?"Incluido":"Añadir"}</span>
    </button>
  `:"";return`
    <div class="mp-trade-side">
      <div class="mp-trade-side-head" style="background:${Q.color}">
        <div>
          <div class="mp-trade-side-title">${X?"Tú ofreces":"Pides a"}</div>
          <div class="mp-trade-side-player">${U0(Q.name)}</div>
        </div>
        <div class="mp-trade-side-cash">${$8(Q.money)}</div>
      </div>
      <div class="mp-trade-side-body">
        <div class="mp-cash-box">
          <div class="mp-cash-top">
            <span class="mp-cash-label">Efectivo</span>
            <div class="mp-cash-input-wrap">
              <input type="number" min="0" max="${Q.money}" value="${$}"
                onchange="window.app.tradeSetMoney('${J}', Number(this.value))"
                class="mp-cash-input" />
              <span class="mp-cash-euro">€</span>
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
            <button type="button" onclick="window.app.tradeSetMoney('${J}', 0)" class="mp-bill-btn mp-bill-clear">0 €</button>
          </div>
        </div>
        ${U}
        <div>
          <div class="mp-section-label" style="margin-bottom:6px;">Escrituras (${Z.size} selec.)</div>
          <div class="mp-trade-deeds-grid mp-scroll">${Y}</div>
        </div>
      </div>
    </div>
  `}function O7(){if(!T0)return;let J=A8(),Q=g.players.filter((G)=>!G.bankrupt&&G.id!==J.id),$=g.players[T0.partnerId]||Q[0];T0.partnerId=$.id;let Z=document.getElementById("trade-modal-body");if(T0.confirmMode){let G=[...T0.offProps].map((O)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${e9[G8[O].group].bg};"></span>${U0(G8[O].name)}</span>`).join(""),k=[...T0.reqProps].map((O)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${e9[G8[O].group].bg};"></span>${U0(G8[O].name)}</span>`).join("");Z.innerHTML=`
      <div style="padding:20px 18px;display:flex;flex-direction:column;gap:14px;">
        <div style="text-align:center;">
          <div style="font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:#fde047;">Decisión de ${U0($.name)}</div>
          <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#ffffff;margin-top:2px;">
            ${U0(J.name)} te propone este intercambio
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
          <div class="mp-rules-box">
            <div class="mp-section-label">${U0(J.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${$8(T0.offMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${G||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${T0.offJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
          </div>
          <div class="mp-rules-box">
            <div class="mp-section-label">${U0($.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${$8(T0.reqMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${k||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${T0.reqJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
          </div>
        </div>
      </div>
      <div class="mp-trade-footer">
        <button type="button" onclick="window.app.tradeBack()" class="mp-btn mp-btn-ivory">Modificar oferta</button>
        <div style="display:flex;gap:8px;">
          <button type="button" onclick="document.getElementById('trade-modal').classList.add('hidden')" class="mp-btn mp-btn-danger">Rechazar</button>
          <button type="button" onclick="window.app.commitTrade()" class="mp-btn mp-btn-green">${H8.check} Aceptar trato</button>
        </div>
      </div>
    `;return}let K=RY(J.id),W=RY($.id),{offTotal:X,reqTotal:Y}=TY(),U=T0.offMoney>0||T0.reqMoney>0||T0.offProps.size>0||T0.reqProps.size>0||T0.offJail||T0.reqJail,H="neutral",q="Añade efectivo o escrituras";if(U)if($.isBot)if(Y===0&&X>0)H="good",q=`${U0($.name)} acepta el trato`;else if(X>=Y*0.95)H="good",q=`Trato justo · ${U0($.name)} aceptará`;else if(X>=Y*0.78)H="warn",q="Un poco corto · Añade algo más";else H="bad",q=`${U0($.name)} lo rechazará`;else H="good",q=`Listo para enviar a ${U0($.name)}`;let N=Q.map((G)=>`
    <button type="button" onclick="window.app.tradeSelectPartner(${G.id})" class="mp-partner-tab ${G.id===$.id?"active":""}">
      <div class="mp-token-medallion" style="background:${G.color}">${y7(G.tokenId)}</div>
      <div class="mp-partner-tab-info">
        <div class="mp-partner-tab-name">${U0(G.name)}</div>
        <div class="mp-partner-tab-sub">${$8(G.money)} · ${V9(G.id).length} prop.</div>
      </div>
    </button>
  `).join("");Z.innerHTML=`
    <div class="mp-trade-partners mp-scroll">
      <span class="mp-trade-partner-label">Negociar con</span>
      ${N}
    </div>

    <div class="mp-trade-grid mp-scroll">
      ${VY("off",J,T0.offMoney,T0.offProps,T0.offJail,K)}

      <div class="mp-trade-center">
        <div class="mp-trade-arrows">${H8.trade}</div>
        <div class="mp-trade-val-card">
          <div class="mp-trade-val-row"><span>Ofreces</span><b>${$8(X)}</b></div>
          <div class="mp-trade-val-row"><span>Pides</span><b>${$8(Y)}</b></div>
          <div class="mp-trade-mood ${H}">${q}</div>
        </div>
      </div>

      ${VY("req",$,T0.reqMoney,T0.reqProps,T0.reqJail,W)}
    </div>

    <div class="mp-trade-footer">
      <div class="mp-trade-error">${U0(T0.error||"")}</div>
      <div style="display:flex;gap:8px;margin-left:auto;">
        <button type="button" onclick="document.getElementById('trade-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory">Cancelar</button>
        <button type="button" onclick="window.app.proposeTrade()" ${U?"":"disabled"} class="mp-btn mp-btn-green">${H8.trade} Proponer trato</button>
      </div>
    </div>
  `}function pF(){if(!T0)return;let J=A8(),Q=g.players[T0.partnerId],{offTotal:$,reqTotal:Z}=TY();if($===0&&Z===0){T0.error="Selecciona dinero o alguna escritura para negociar.",O7();return}if(Q.isBot){if($<Z*0.95){T0.error=`${Q.name} rechaza el trato: considera que pierde valor.`,O7();return}SY()}else T0.error="",T0.confirmMode=!0,O7()}function SY(){if(!T0)return;let J=A8(),Q=g.players[T0.partnerId],$=Math.max(0,Math.min(J.money,T0.offMoney)),Z=Math.max(0,Math.min(Q.money,T0.reqMoney));if(J.money=J.money-$+Z,Q.money=Q.money+$-Z,T0.offProps.forEach((K)=>{g.props[K].owner=Q.id}),T0.reqProps.forEach((K)=>{g.props[K].owner=J.id}),T0.offJail&&J.jailCards>0)J.jailCards--,Q.jailCards++;if(T0.reqJail&&Q.jailCards>0)Q.jailCards--,J.jailCards++;H9(),D8("TRATO",`Acuerdo cerrado entre <b>${U0(J.name)}</b> y <b>${U0(Q.name)}</b>.`),a8(`Trato cerrado entre <b>${U0(J.name)}</b> y <b>${U0(Q.name)}</b>`),document.getElementById("trade-modal").classList.add("hidden"),T0=null,k8()}function n6(){[2,3,4].forEach(($)=>{let Z=document.getElementById(`cnt-${$}`);if(Z)Z.classList.toggle("active",R9.count===$)}),[1000,1500,2000].forEach(($)=>{let Z=document.getElementById(`money-${$}`);if(Z)Z.classList.toggle("active",R9.startMoney===$)});let J=document.getElementById("setup-close-btn");if(J)J.classList.toggle("hidden",!g);let Q=document.getElementById("setup-players");Q.innerHTML="";for(let $=0;$<R9.count;$++){let Z=R9.players[$],K=document.createElement("div");K.className="mp-lobby-slot";let W=f7.map((X,Y)=>`
      <button type="button" onclick="window.app.setToken(${$}, ${Y})"
        class="mp-token-opt ${Z.tokenIdx===Y?"active":""}"
        style="background:${X.color}" title="${U0(X.label)}">
        ${y7(X.id)}
      </button>
    `).join("");K.innerHTML=`
      <div class="mp-lobby-slot-top">
        <input type="text" value="${U0(Z.name)}" oninput="window.app.setName(${$}, this.value)"
          placeholder="Jugador ${$+1}" class="mp-lobby-name" />
        <button type="button" onclick="window.app.toggleBot(${$})" class="mp-role-pill ${Z.isBot?"":"human"}">
          ${Z.isBot?"CPU":"Humano"}
        </button>
      </div>
      <div class="mp-token-picker">${W}</div>
    `,Q.appendChild(K)}}function mF(){let J=document.getElementById("opt-free-parking").checked;g=OF(R9.players.slice(0,R9.count),R9.startMoney,J),D8("INICIO","Arranca <b>Monopoly Dos Hermanas 3D</b>. Estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden");let Q=A8();if(a8(`Turno de <b>${U0(Q.name)}</b> — Arrastra para rotar el tablero 3D`),k8(),B8.setCameraPreset("overview",0),["auto","overview","street"].forEach(($)=>{let Z=document.getElementById(`cam-${$}`);if(Z)Z.classList.toggle("active",$==="overview")}),Q.isBot)setTimeout(()=>WW(),800)}var LY={day:{label:"Tarde",dot:"#38bdf8"},sunset:{label:"Atardecer",dot:"#fb923c"},night:{label:"Noche",dot:"#1e3a8a"},galaxy:{label:"Galaxia",dot:"#7c3aed"}};function uF(J){B8.setTheme(J);let Q=LY[J]||LY.day,$=document.getElementById("theme-btn-label"),Z=document.getElementById("theme-dot");if($)$.textContent=Q.label;if(Z)Z.style.background=Q.dot;["day","sunset","night","galaxy"].forEach((W)=>{let X=W===J,Y=document.getElementById(`th-${W}`);if(Y)Y.classList.toggle("active",X);let U=document.getElementById(`setup-th-${W}`);if(U)U.classList.toggle("active",X)});let K=document.getElementById("theme-popover");if(K)K.classList.add("hidden")}function dF(){let J=document.getElementById("theme-popover");if(J)J.classList.toggle("hidden")}function lF(J){let Q=g?A8().pos:0;B8.setCameraPreset(J,Q),["auto","overview","street"].forEach(($)=>{let Z=document.getElementById(`cam-${$}`);if(Z)Z.classList.toggle("active",$===J)})}function jY(J){let Q=J!=="log",$=document.getElementById("ov-pane-players"),Z=document.getElementById("ov-pane-log"),K=document.getElementById("ov-tab-players"),W=document.getElementById("ov-tab-log");if($)$.classList.toggle("hidden",!Q);if(Z)Z.classList.toggle("hidden",Q);if(K)K.classList.toggle("active",Q);if(W)W.classList.toggle("active",!Q)}function cF(J){if(E$=typeof J==="boolean"?J:!E$,E$)jY("players");document.getElementById("mobile-drawer").classList.toggle("hidden",!E$)}function nF(){D$=!D$,document.getElementById("history-drawer").classList.toggle("hidden",!D$),document.getElementById("btn-history").classList.toggle("active",D$)}function vY(){let J=document.getElementById("btn-sound");if(J)J.innerHTML=k$?H8.soundOn:H8.soundOff}document.addEventListener("click",(J)=>{let Q=document.querySelector(".mp-theme-wrap"),$=document.getElementById("theme-popover");if(Q&&$&&!Q.contains(J.target))$.classList.add("hidden")});window.app={roll:MF,endTurn:M$,payJailFine:_F,useJailCard:IF,retryPayDebt:PF,bankruptcy:CF,openProps:xF,renderProps:IY,openTrade:gF,tradeSelectPartner:(J)=>{wY(J),O7()},tradeSetMoney:(J,Q)=>{if(!T0)return;let $=J==="off"?A8():g.players[T0.partnerId],Z=Math.max(0,Math.min($.money,Math.round(Q||0)));if(J==="off")T0.offMoney=Z;else T0.reqMoney=Z;T0.error="",O7()},tradeAddMoney:(J,Q)=>{if(!T0)return;let $=J==="off"?T0.offMoney:T0.reqMoney;window.app.tradeSetMoney(J,$+Q)},tradeToggleProp:(J,Q)=>{if(!T0)return;let $=J==="off"?T0.offProps:T0.reqProps;if($.has(Q))$.delete(Q);else $.add(Q);T0.error="",O7()},tradeToggleJail:(J)=>{if(!T0)return;if(J==="off")T0.offJail=!T0.offJail;else T0.reqJail=!T0.reqJail;T0.error="",O7()},tradeBack:()=>{if(T0)T0.confirmMode=!1,O7()},proposeTrade:pF,commitTrade:SY,inspect:_Y,buildHouse:fF,sellHouse:yF,mortgage:bF,unmortgage:hF,openSetup:()=>{n6(),document.getElementById("setup-modal").classList.remove("hidden")},setCount:(J)=>{R9.count=J,n6()},setStartMoney:(J)=>{R9.startMoney=J,n6()},setToken:(J,Q)=>{R9.players[J].tokenIdx=Q,n6()},setName:(J,Q)=>{R9.players[J].name=Q},toggleBot:(J)=>{R9.players[J].isBot=!R9.players[J].isBot,n6()},startNewGame:mF,setTheme:uF,toggleThemeMenu:dF,setCam:lF,toggleDrawer:cF,setOverviewTab:jY,toggleHistory:nF,toggleSound:()=>{k$=!k$,vY()}};vY();B8=new sK(document.getElementById("canvas-root"),(J)=>_Y(J));n6();
