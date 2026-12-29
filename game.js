var LK="188",Y9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},H9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},MK=0,dQ=1,zK=2;var _7=1,BJ=2,W7=3,X7=0,c8=1,Q6=2,P9=0,w7=1,U7=2,lQ=3,cQ=4,BK=5;var Y7=100,AK=101,IK=102,PK=103,CK=104,_K=200,wK=201,TK=202,SK=203,jK=204,fK=205,yK=206,vK=207,hK=208,bK=209,xK=210,gK=211,pK=212,mK=213,uK=214,dK=0,lK=1,cK=2,nQ=3,nK=4,sK=5,iK=6,oK=7,aK=0,rK=1,tK=2,v6=0,sQ=1,iQ=2,oQ=3,T7=4,aQ=5,rQ=6,tQ=7;var C9=301,G9=302,S7=303,j7=304,f7=1000,AJ=1001,eK=1002,U6=1003,IJ=1004;var eQ=1005;var D6=1006,JW=1007;var H7=1008;var T6=1009,QW=1010,$W=1011,y7=1012,J$=1013,N9=1014,h6=1015,b6=1016,Q$=1017,$$=1018,_9=1020,ZW=35902,KW=35899,WW=1021,XW=1022,e6=1023,w9=1026,J9=1027,UW=1028,Z$=1029,T9=1030,K$=1031;var W$=1033,PJ=33776,CJ=33777,_J=33778,wJ=33779,X$=35840,U$=35841,Y$=35842,H$=35843,G$=36196,N$=37492,q$=37496,F$=37488,D$=37489,TJ=37490,E$=37491,O$=37808,R$=37809,V$=37810,k$=37811,L$=37812,M$=37813,z$=37814,B$=37815,A$=37816,I$=37817,P$=37818,C$=37819,_$=37820,w$=37821,T$=36492,S$=36494,j$=36495,f$=36283,y$=36284,SJ=36285,v$=36286;var h$=0,YW=1,S9="",jJ="srgb",b$="srgb-linear",x$="linear",q8="srgb";var HW=512,GW=513,NW=514,g$=515,qW=516,FW=517,p$=518,m$=519;var u$="300 es",d$=2000;function cX(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var nX={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")nX.Float16Array=Float16Array;function sX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function C7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function DW(){let J=C7("canvas");return J.style.display="block",J}var cZ={},Z7=null;function l$(...J){let Q="THREE."+J.shift();if(Z7)Z7("log",Q,...J);else console.log(Q,...J)}function EW(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function v0(...J){J=EW(J);let Q="THREE."+J.shift();if(Z7)Z7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function y0(...J){J=EW(J);let Q="THREE."+J.shift();if(Z7)Z7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function y6(...J){let Q=J.join(" ");if(Q in cZ)return;cZ[Q]=!0,v0(...J)}function OW(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var RW={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class x6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var d8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nZ=1234567,I7=Math.PI/180,K7=180/Math.PI;function G7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(d8[J&255]+d8[J>>8&255]+d8[J>>16&255]+d8[J>>24&255]+"-"+d8[Q&255]+d8[Q>>8&255]+"-"+d8[Q>>16&15|64]+d8[Q>>24&255]+"-"+d8[$&63|128]+d8[$>>8&255]+"-"+d8[$>>16&255]+d8[$>>24&255]+d8[Z&255]+d8[Z>>8&255]+d8[Z>>16&255]+d8[Z>>24&255]).toLowerCase()}function c0(J,Q,$){return Math.max(Q,Math.min($,J))}function c$(J,Q){return(J%Q+Q)%Q}function iX(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function oX(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function P7(J,Q,$){return(1-$)*J+$*Q}function aX(J,Q,$,Z){return P7(J,Q,1-Math.exp(-$*Z))}function rX(J,Q=1){return Q-Math.abs(c$(J,Q*2)-Q)}function tX(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function eX(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function J5(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function Q5(J,Q){return J+Math.random()*(Q-J)}function $5(J){return J*(0.5-Math.random())}function Z5(J){if(J!==void 0)nZ=J;let Q=nZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function K5(J){return J*I7}function W5(J){return J*K7}function X5(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function U5(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function v7(J){return Math.pow(2,Math.floor(Math.log2(J)))}function Y5(J,Q,$,Z,K){let{cos:W,sin:X}=Math,U=W($/2),Y=X($/2),G=W((Q+Z)/2),N=X((Q+Z)/2),q=W((Q-Z)/2),F=X((Q-Z)/2),O=W((Z-Q)/2),V=X((Z-Q)/2);switch(K){case"XYX":J.set(U*N,Y*q,Y*F,U*G);break;case"YZY":J.set(Y*F,U*N,Y*q,U*G);break;case"ZXZ":J.set(Y*q,Y*F,U*N,U*G);break;case"XZX":J.set(U*N,Y*V,Y*O,U*G);break;case"YXY":J.set(Y*O,U*N,Y*V,U*G);break;case"ZYZ":J.set(Y*V,Y*O,U*N,U*G);break;default:v0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function n$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function VW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=n$(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function kW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=n$(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var Y6={DEG2RAD:I7,RAD2DEG:K7,generateUUID:G7,clamp:c0,euclideanModulo:c$,mapLinear:iX,inverseLerp:oX,lerp:P7,damp:aX,pingpong:rX,smoothstep:tX,smootherstep:eX,randInt:J5,randFloat:Q5,randFloatSpread:$5,seededRandom:Z5,degToRad:K5,radToDeg:W5,isPowerOfTwo:X5,ceilPowerOfTwo:U5,floorPowerOfTwo:v7,setQuaternionFromProperEuler:Y5,normalize:kW,denormalize:VW};class _0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(c0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class E6{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,X){let U=$[Z+0],Y=$[Z+1],G=$[Z+2],N=$[Z+3],q=K[W+0],F=K[W+1],O=K[W+2],V=K[W+3];if(N!==V||U!==q||Y!==F||G!==O){let M=U*q+Y*F+G*O+N*V;if(M<0)q=-q,F=-F,O=-O,V=-V,M=-M;let E=1-X;if(M<0.9995){let D=Math.acos(M),z=Math.sin(D);E=Math.sin(E*D)/z,X=Math.sin(X*D)/z,U=U*E+q*X,Y=Y*E+F*X,G=G*E+O*X,N=N*E+V*X}else{U=U*E+q*X,Y=Y*E+F*X,G=G*E+O*X,N=N*E+V*X;let D=1/Math.sqrt(U*U+Y*Y+G*G+N*N);U*=D,Y*=D,G*=D,N*=D}}J[Q]=U,J[Q+1]=Y,J[Q+2]=G,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let X=$[Z],U=$[Z+1],Y=$[Z+2],G=$[Z+3],N=K[W],q=K[W+1],F=K[W+2],O=K[W+3];return J[Q]=X*O+G*N+U*F-Y*q,J[Q+1]=U*O+G*q+Y*N-X*F,J[Q+2]=Y*O+G*F+X*q-U*N,J[Q+3]=G*O-X*N-U*q-Y*F,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,X=Math.cos,U=Math.sin,Y=X($/2),G=X(Z/2),N=X(K/2),q=U($/2),F=U(Z/2),O=U(K/2);switch(W){case"XYZ":this._x=q*G*N+Y*F*O,this._y=Y*F*N-q*G*O,this._z=Y*G*O+q*F*N,this._w=Y*G*N-q*F*O;break;case"YXZ":this._x=q*G*N+Y*F*O,this._y=Y*F*N-q*G*O,this._z=Y*G*O-q*F*N,this._w=Y*G*N+q*F*O;break;case"ZXY":this._x=q*G*N-Y*F*O,this._y=Y*F*N+q*G*O,this._z=Y*G*O+q*F*N,this._w=Y*G*N-q*F*O;break;case"ZYX":this._x=q*G*N-Y*F*O,this._y=Y*F*N+q*G*O,this._z=Y*G*O-q*F*N,this._w=Y*G*N+q*F*O;break;case"YZX":this._x=q*G*N+Y*F*O,this._y=Y*F*N+q*G*O,this._z=Y*G*O-q*F*N,this._w=Y*G*N-q*F*O;break;case"XZY":this._x=q*G*N-Y*F*O,this._y=Y*F*N-q*G*O,this._z=Y*G*O+q*F*N,this._w=Y*G*N+q*F*O;break;default:v0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],X=Q[5],U=Q[9],Y=Q[2],G=Q[6],N=Q[10],q=$+X+N;if(q>0){let F=0.5/Math.sqrt(q+1);this._w=0.25/F,this._x=(G-U)*F,this._y=(K-Y)*F,this._z=(W-Z)*F}else if($>X&&$>N){let F=2*Math.sqrt(1+$-X-N);this._w=(G-U)/F,this._x=0.25*F,this._y=(Z+W)/F,this._z=(K+Y)/F}else if(X>N){let F=2*Math.sqrt(1+X-$-N);this._w=(K-Y)/F,this._x=(Z+W)/F,this._y=0.25*F,this._z=(U+G)/F}else{let F=2*Math.sqrt(1+N-$-X);this._w=(W-Z)/F,this._x=(K+Y)/F,this._y=(U+G)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(c0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=Q._x,U=Q._y,Y=Q._z,G=Q._w;return this._x=$*G+W*X+Z*Y-K*U,this._y=Z*G+W*U+K*X-$*Y,this._z=K*G+W*Y+$*U-Z*X,this._w=W*G-$*X-Z*U-K*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=this.dot(J);if(X<0)$=-$,Z=-Z,K=-K,W=-W,X=-X;let U=1-Q;if(X<0.9995){let Y=Math.acos(X),G=Math.sin(Y);U=Math.sin(U*Y)/G,Q=Math.sin(Q*Y)/G,this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this._onChangeCallback()}else this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class v{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(sZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(sZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,X=J.z,U=J.w,Y=2*(W*Z-X*$),G=2*(X*Q-K*Z),N=2*(K*$-W*Q);return this.x=Q+U*Y+W*N-X*G,this.y=$+U*G+X*Y-K*N,this.z=Z+U*N+K*G-W*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this.z=c0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this.z=c0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,X=Q.y,U=Q.z;return this.x=Z*U-K*X,this.y=K*W-$*U,this.z=$*X-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return LQ.copy(this).projectOnVector(J),this.sub(LQ)}reflect(J){return this.sub(LQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(c0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var LQ=new v,sZ=new E6;class g0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,X,U,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,U,Y)}set(J,Q,$,Z,K,W,X,U,Y){let G=this.elements;return G[0]=J,G[1]=Z,G[2]=X,G[3]=Q,G[4]=K,G[5]=U,G[6]=$,G[7]=W,G[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[3],U=$[6],Y=$[1],G=$[4],N=$[7],q=$[2],F=$[5],O=$[8],V=Z[0],M=Z[3],E=Z[6],D=Z[1],z=Z[4],P=Z[7],A=Z[2],_=Z[5],C=Z[8];return K[0]=W*V+X*D+U*A,K[3]=W*M+X*z+U*_,K[6]=W*E+X*P+U*C,K[1]=Y*V+G*D+N*A,K[4]=Y*M+G*z+N*_,K[7]=Y*E+G*P+N*C,K[2]=q*V+F*D+O*A,K[5]=q*M+F*z+O*_,K[8]=q*E+F*P+O*C,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],U=J[6],Y=J[7],G=J[8];return Q*W*G-Q*X*Y-$*K*G+$*X*U+Z*K*Y-Z*W*U}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],U=J[6],Y=J[7],G=J[8],N=G*W-X*Y,q=X*U-G*K,F=Y*K-W*U,O=Q*N+$*q+Z*F;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/O;return J[0]=N*V,J[1]=(Z*Y-G*$)*V,J[2]=(X*$-Z*W)*V,J[3]=q*V,J[4]=(G*Q-Z*U)*V,J[5]=(Z*K-X*Q)*V,J[6]=F*V,J[7]=($*U-Y*Q)*V,J[8]=(W*Q-$*K)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,X){let U=Math.cos(K),Y=Math.sin(K);return this.set($*U,$*Y,-$*(U*W+Y*X)+W+J,-Z*Y,Z*U,-Z*(-Y*W+U*X)+X+Q,0,0,1),this}scale(J,Q){return y6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(MQ.makeScale(J,Q)),this}rotate(J){return y6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(MQ.makeRotation(-J)),this}translate(J,Q){return y6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(MQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var MQ=new g0,iZ=new g0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),oZ=new g0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function H5(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,X){if(this.enabled===!1||W===X||!W||!X)return K;if(this.spaces[W].transfer==="srgb")K.r=r6(K.r),K.g=r6(K.g),K.b=r6(K.b);if(this.spaces[W].primaries!==this.spaces[X].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")K.r=$7(K.r),K.g=$7(K.g),K.b=$7(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,X){return K.copy(this.spaces[X].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:iZ,fromXYZ:oZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:iZ,fromXYZ:oZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var a0=H5();function r6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function $7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var d9;class s${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(d9===void 0)d9=C7("canvas");d9.width=J.width,d9.height=J.height;let Z=d9.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=d9}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=C7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=r6(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(r6(Q[$]/255)*255);else Q[$]=r6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return v0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var G5=0;class h7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G5++}),this.uuid=G7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,X=Z.length;W<X;W++)if(Z[W].isDataTexture)K.push(zQ(Z[W].image));else K.push(zQ(Z[W]))}else K=zQ(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function zQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return s$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return v0("Texture: Unable to serialize Texture."),{}}var N5=0,BQ=new v;class x8 extends x6{constructor(J=x8.DEFAULT_IMAGE,Q=x8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,X=1023,U=1009,Y=x8.DEFAULT_ANISOTROPY,G=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:N5++}),this.uuid=G7(),this.name="",this.source=new h7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=Y,this.format=X,this.internalFormat=null,this.type=U,this.offset=new _0(0,0),this.repeat=new _0(1,1),this.center=new _0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new g0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=G,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(BQ).x}get height(){return this.source.getSize(BQ).y}get depth(){return this.source.getSize(BQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){v0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){v0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}x8.DEFAULT_IMAGE=null;x8.DEFAULT_MAPPING=300;x8.DEFAULT_ANISOTROPY=1;class k8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=c0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,X=0.1,U=J.elements,Y=U[0],G=U[4],N=U[8],q=U[1],F=U[5],O=U[9],V=U[2],M=U[6],E=U[10];if(Math.abs(G-q)<0.01&&Math.abs(N-V)<0.01&&Math.abs(O-M)<0.01){if(Math.abs(G+q)<0.1&&Math.abs(N+V)<0.1&&Math.abs(O+M)<0.1&&Math.abs(Y+F+E-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(Y+1)/2,P=(F+1)/2,A=(E+1)/2,_=(G+q)/4,C=(N+V)/4,H=(O+M)/4;if(z>P&&z>A)if(z<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(z),Z=_/$,K=C/$;else if(P>A)if(P<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(P),$=_/Z,K=H/Z;else if(A<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(A),$=C/K,Z=H/K;return this.set($,Z,K,Q),this}let D=Math.sqrt((M-O)*(M-O)+(N-V)*(N-V)+(q-G)*(q-G));if(Math.abs(D)<0.001)D=1;return this.x=(M-O)/D,this.y=(N-V)/D,this.z=(q-G)/D,this.w=Math.acos((Y+F+E-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this.z=c0(this.z,J.z,Q.z),this.w=c0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this.z=c0(this.z,J,Q),this.w=c0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i$ extends x6{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new k8(0,0,J,Q),this.scissorTest=!1,this.viewport=new k8(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new x8({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,W=this.textures.length;K<W;K++){let X=this.textures[K],U=X.images?X.images[0]:X.image;if(U.width=J,U.height=Q,U.depth=$,X.isData3DTexture!==!0)X.isArrayTexture=U.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new h7(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class O6 extends i${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class fJ extends x8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class o$ extends x8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class V8{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,X,U,Y,G,N,q,F,O,V,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,U,Y,G,N,q,F,O,V,M)}set(J,Q,$,Z,K,W,X,U,Y,G,N,q,F,O,V,M){let E=this.elements;return E[0]=J,E[4]=Q,E[8]=$,E[12]=Z,E[1]=K,E[5]=W,E[9]=X,E[13]=U,E[2]=Y,E[6]=G,E[10]=N,E[14]=q,E[3]=F,E[7]=O,E[11]=V,E[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new V8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/l9.setFromMatrixColumn(J,0).length(),K=1/l9.setFromMatrixColumn(J,1).length(),W=1/l9.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),X=Math.sin($),U=Math.cos(Z),Y=Math.sin(Z),G=Math.cos(K),N=Math.sin(K);if(J.order==="XYZ"){let q=W*G,F=W*N,O=X*G,V=X*N;Q[0]=U*G,Q[4]=-U*N,Q[8]=Y,Q[1]=F+O*Y,Q[5]=q-V*Y,Q[9]=-X*U,Q[2]=V-q*Y,Q[6]=O+F*Y,Q[10]=W*U}else if(J.order==="YXZ"){let q=U*G,F=U*N,O=Y*G,V=Y*N;Q[0]=q+V*X,Q[4]=O*X-F,Q[8]=W*Y,Q[1]=W*N,Q[5]=W*G,Q[9]=-X,Q[2]=F*X-O,Q[6]=V+q*X,Q[10]=W*U}else if(J.order==="ZXY"){let q=U*G,F=U*N,O=Y*G,V=Y*N;Q[0]=q-V*X,Q[4]=-W*N,Q[8]=O+F*X,Q[1]=F+O*X,Q[5]=W*G,Q[9]=V-q*X,Q[2]=-W*Y,Q[6]=X,Q[10]=W*U}else if(J.order==="ZYX"){let q=W*G,F=W*N,O=X*G,V=X*N;Q[0]=U*G,Q[4]=O*Y-F,Q[8]=q*Y+V,Q[1]=U*N,Q[5]=V*Y+q,Q[9]=F*Y-O,Q[2]=-Y,Q[6]=X*U,Q[10]=W*U}else if(J.order==="YZX"){let q=W*U,F=W*Y,O=X*U,V=X*Y;Q[0]=U*G,Q[4]=V-q*N,Q[8]=O*N+F,Q[1]=N,Q[5]=W*G,Q[9]=-X*G,Q[2]=-Y*G,Q[6]=F*N+O,Q[10]=q-V*N}else if(J.order==="XZY"){let q=W*U,F=W*Y,O=X*U,V=X*Y;Q[0]=U*G,Q[4]=-N,Q[8]=Y*G,Q[1]=q*N+V,Q[5]=W*G,Q[9]=F*N-O,Q[2]=O*N-F,Q[6]=X*G,Q[10]=V*N+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(q5,J,F5)}lookAt(J,Q,$){let Z=this.elements;if(W6.subVectors(J,Q),W6.lengthSq()===0)W6.z=1;if(W6.normalize(),K9.crossVectors($,W6),K9.lengthSq()===0){if(Math.abs($.z)===1)W6.x+=0.0001;else W6.z+=0.0001;W6.normalize(),K9.crossVectors($,W6)}return K9.normalize(),t7.crossVectors(W6,K9),Z[0]=K9.x,Z[4]=t7.x,Z[8]=W6.x,Z[1]=K9.y,Z[5]=t7.y,Z[9]=W6.y,Z[2]=K9.z,Z[6]=t7.z,Z[10]=W6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[4],U=$[8],Y=$[12],G=$[1],N=$[5],q=$[9],F=$[13],O=$[2],V=$[6],M=$[10],E=$[14],D=$[3],z=$[7],P=$[11],A=$[15],_=Z[0],C=Z[4],H=Z[8],R=Z[12],B=Z[1],j=Z[5],w=Z[9],y=Z[13],f=Z[2],T=Z[6],b=Z[10],u=Z[14],g=Z[3],e=Z[7],c=Z[11],t=Z[15];return K[0]=W*_+X*B+U*f+Y*g,K[4]=W*C+X*j+U*T+Y*e,K[8]=W*H+X*w+U*b+Y*c,K[12]=W*R+X*y+U*u+Y*t,K[1]=G*_+N*B+q*f+F*g,K[5]=G*C+N*j+q*T+F*e,K[9]=G*H+N*w+q*b+F*c,K[13]=G*R+N*y+q*u+F*t,K[2]=O*_+V*B+M*f+E*g,K[6]=O*C+V*j+M*T+E*e,K[10]=O*H+V*w+M*b+E*c,K[14]=O*R+V*y+M*u+E*t,K[3]=D*_+z*B+P*f+A*g,K[7]=D*C+z*j+P*T+A*e,K[11]=D*H+z*w+P*b+A*c,K[15]=D*R+z*y+P*u+A*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],X=J[5],U=J[9],Y=J[13],G=J[2],N=J[6],q=J[10],F=J[14],O=J[3],V=J[7],M=J[11],E=J[15],D=U*F-Y*q,z=X*F-Y*N,P=X*q-U*N,A=W*F-Y*G,_=W*q-U*G,C=W*N-X*G;return Q*(V*D-M*z+E*P)-$*(O*D-M*A+E*_)+Z*(O*z-V*A+E*C)-K*(O*P-V*_+M*C)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],X=J[9],U=J[2],Y=J[6],G=J[10];return Q*(W*G-X*Y)-$*(K*G-X*U)+Z*(K*Y-W*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],U=J[6],Y=J[7],G=J[8],N=J[9],q=J[10],F=J[11],O=J[12],V=J[13],M=J[14],E=J[15],D=Q*X-$*W,z=Q*U-Z*W,P=Q*Y-K*W,A=$*U-Z*X,_=$*Y-K*X,C=Z*Y-K*U,H=G*V-N*O,R=G*M-q*O,B=G*E-F*O,j=N*M-q*V,w=N*E-F*V,y=q*E-F*M,f=D*y-z*w+P*j+A*B-_*R+C*H;if(f===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/f;return J[0]=(X*y-U*w+Y*j)*T,J[1]=(Z*w-$*y-K*j)*T,J[2]=(V*C-M*_+E*A)*T,J[3]=(q*_-N*C-F*A)*T,J[4]=(U*B-W*y-Y*R)*T,J[5]=(Q*y-Z*B+K*R)*T,J[6]=(M*P-O*C-E*z)*T,J[7]=(G*C-q*P+F*z)*T,J[8]=(W*w-X*B+Y*H)*T,J[9]=($*B-Q*w-K*H)*T,J[10]=(O*_-V*P+E*D)*T,J[11]=(N*P-G*_-F*D)*T,J[12]=(X*R-W*j-U*H)*T,J[13]=(Q*j-$*R+Z*H)*T,J[14]=(V*z-O*A-M*D)*T,J[15]=(G*A-N*z+q*D)*T,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,X=J.y,U=J.z,Y=K*W,G=K*X;return this.set(Y*W+$,Y*X-Z*U,Y*U+Z*X,0,Y*X+Z*U,G*X+$,G*U-Z*W,0,Y*U-Z*X,G*U+Z*W,K*U*U+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,X=Q._z,U=Q._w,Y=K+K,G=W+W,N=X+X,q=K*Y,F=K*G,O=K*N,V=W*G,M=W*N,E=X*N,D=U*Y,z=U*G,P=U*N,A=$.x,_=$.y,C=$.z;return Z[0]=(1-(V+E))*A,Z[1]=(F+P)*A,Z[2]=(O-z)*A,Z[3]=0,Z[4]=(F-P)*_,Z[5]=(1-(q+E))*_,Z[6]=(M+D)*_,Z[7]=0,Z[8]=(O+z)*C,Z[9]=(M-D)*C,Z[10]=(1-(q+V))*C,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=l9.set(Z[0],Z[1],Z[2]).length(),X=l9.set(Z[4],Z[5],Z[6]).length(),U=l9.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;P6.copy(this);let Y=1/W,G=1/X,N=1/U;return P6.elements[0]*=Y,P6.elements[1]*=Y,P6.elements[2]*=Y,P6.elements[4]*=G,P6.elements[5]*=G,P6.elements[6]*=G,P6.elements[8]*=N,P6.elements[9]*=N,P6.elements[10]*=N,Q.setFromRotationMatrix(P6),$.x=W,$.y=X,$.z=U,this}makePerspective(J,Q,$,Z,K,W,X=2000,U=!1){let Y=this.elements,G=2*K/(Q-J),N=2*K/($-Z),q=(Q+J)/(Q-J),F=($+Z)/($-Z),O,V;if(U)O=K/(W-K),V=W*K/(W-K);else if(X===2000)O=-(W+K)/(W-K),V=-2*W*K/(W-K);else if(X===2001)O=-W/(W-K),V=-W*K/(W-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return Y[0]=G,Y[4]=0,Y[8]=q,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=F,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=O,Y[14]=V,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,X=2000,U=!1){let Y=this.elements,G=2/(Q-J),N=2/($-Z),q=-(Q+J)/(Q-J),F=-($+Z)/($-Z),O,V;if(U)O=1/(W-K),V=W/(W-K);else if(X===2000)O=-2/(W-K),V=-(W+K)/(W-K);else if(X===2001)O=-1/(W-K),V=-K/(W-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return Y[0]=G,Y[4]=0,Y[8]=0,Y[12]=q,Y[1]=0,Y[5]=N,Y[9]=0,Y[13]=F,Y[2]=0,Y[6]=0,Y[10]=O,Y[14]=V,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var l9=new v,P6=new V8,q5=new v(0,0,0),F5=new v(1,1,1),K9=new v,t7=new v,W6=new v,aZ=new V8,rZ=new E6;class g8{constructor(J=0,Q=0,$=0,Z=g8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],X=Z[8],U=Z[1],Y=Z[5],G=Z[9],N=Z[2],q=Z[6],F=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(c0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-G,F),this._z=Math.atan2(-W,K);else this._x=Math.atan2(q,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-c0(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(X,F),this._z=Math.atan2(U,Y);else this._y=Math.atan2(-N,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(c0(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-N,F),this._z=Math.atan2(-W,Y);else this._y=0,this._z=Math.atan2(U,K);break;case"ZYX":if(this._y=Math.asin(-c0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(q,F),this._z=Math.atan2(U,K);else this._x=0,this._z=Math.atan2(-W,Y);break;case"YZX":if(this._z=Math.asin(c0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-G,Y),this._y=Math.atan2(-N,K);else this._x=0,this._y=Math.atan2(X,F);break;case"XZY":if(this._z=Math.asin(-c0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(q,Y),this._y=Math.atan2(X,K);else this._x=Math.atan2(-G,F),this._y=0;break;default:v0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return aZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(aZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return rZ.setFromEuler(this),this.setFromQuaternion(rZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}g8.DEFAULT_ORDER="XYZ";class b7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var D5=0,tZ=new v,c9=new E6,c6=new V8,e7=new v,M7=new v,E5=new v,O5=new E6,eZ=new v(1,0,0),JK=new v(0,1,0),QK=new v(0,0,1),$K={type:"added"},R5={type:"removed"},n9={type:"childadded",child:null},AQ={type:"childremoved",child:null},IQ=!0,PQ=!0;class J6 extends x6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:D5++}),this.uuid=G7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=J6.DEFAULT_UP.clone();let J=new v,Q=new g8,$=new E6,Z=new v(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new V8},normalMatrix:{value:new g0}}),this.matrix=new V8,this.matrixWorld=new V8,this.matrixAutoUpdate=IQ,this.matrixWorldAutoUpdate=PQ,this.matrixWorldNeedsUpdate=!1,this.layers=new b7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return c9.setFromAxisAngle(J,Q),this.quaternion.multiply(c9),this}rotateOnWorldAxis(J,Q){return c9.setFromAxisAngle(J,Q),this.quaternion.premultiply(c9),this}rotateX(J){return this.rotateOnAxis(eZ,J)}rotateY(J){return this.rotateOnAxis(JK,J)}rotateZ(J){return this.rotateOnAxis(QK,J)}translateOnAxis(J,Q){return tZ.copy(J).applyQuaternion(this.quaternion),this.position.add(tZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(eZ,J)}translateY(J){return this.translateOnAxis(JK,J)}translateZ(J){return this.translateOnAxis(QK,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(c6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)e7.copy(J);else e7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),M7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)c6.lookAt(M7,e7,this.up);else c6.lookAt(e7,M7,this.up);if(this.quaternion.setFromRotationMatrix(c6),Z)c6.extractRotation(Z.matrixWorld),c9.setFromRotationMatrix(c6),this.quaternion.premultiply(c9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return y0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent($K),n9.child=J,this.dispatchEvent(n9),n9.child=null;else y0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(R5),AQ.child=J,this.dispatchEvent(AQ),AQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),c6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),c6.multiply(J.parent.matrixWorld);return J.applyMatrix4(c6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent($K),n9.child=J,this.dispatchEvent(n9),n9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(M7,J,E5),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(M7,O5,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,X=K.length;W<X;W++)K[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((X)=>({...X})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(X,U){if(X[U.uuid]===void 0)X[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let U=X.shapes;if(Array.isArray(U))for(let Y=0,G=U.length;Y<G;Y++){let N=U[Y];K(J.shapes,N)}else K(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let U=0,Y=this.material.length;U<Y;U++)X.push(K(J.materials,this.material[U]));Z.material=X}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let X=0;X<this.children.length;X++)Z.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let X=0;X<this.animations.length;X++){let U=this.animations[X];Z.animations.push(K(J.animations,U))}}if(Q){let X=W(J.geometries),U=W(J.materials),Y=W(J.textures),G=W(J.images),N=W(J.shapes),q=W(J.skeletons),F=W(J.animations),O=W(J.nodes);if(X.length>0)$.geometries=X;if(U.length>0)$.materials=U;if(Y.length>0)$.textures=Y;if(G.length>0)$.images=G;if(N.length>0)$.shapes=N;if(q.length>0)$.skeletons=q;if(F.length>0)$.animations=F;if(O.length>0)$.nodes=O}return $.object=Z,$;function W(X){let U=[];for(let Y in X){let G=X[Y];delete G.metadata,U.push(G)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return y6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),IQ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){y6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),IQ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return y6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),PQ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){y6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),PQ=J}}J6.DEFAULT_UP=new v(0,1,0);class h0 extends J6{constructor(){super();this.isGroup=!0,this.type="Group"}}var V5={type:"move"};class x7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new h0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new h0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new h0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,X=this._targetRay,U=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){W=!0;for(let V of J.hand.values()){let M=Q.getJointPose(V,$),E=this._getHandJoint(Y,V);if(M!==null)E.matrix.fromArray(M.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=M.radius;E.visible=M!==null}let G=Y.joints["index-finger-tip"],N=Y.joints["thumb-tip"],q=G.position.distanceTo(N.position),F=0.02,O=0.005;if(Y.inputState.pinching&&q>F+O)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&q<=F-O)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,K.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(K.linearVelocity);else U.hasLinearVelocity=!1;if(K.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(K.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(V5)}}}if(X!==null)X.visible=Z!==null;if(U!==null)U.visible=K!==null;if(Y!==null)Y.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new h0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var LW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},C6={h:0,s:0,l:0},L9={h:0,s:0,l:0};function CQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class i0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,a0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=a0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,a0.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=a0.workingColorSpace){if(J=c$(J,1),Q=c0(Q,0,1),$=c0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=CQ(W,K,J+0.3333333333333333),this.g=CQ(W,K,J),this.b=CQ(W,K,J-0.3333333333333333)}return a0.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)v0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],X=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:v0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else v0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=LW[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else v0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=r6(J.r),this.g=r6(J.g),this.b=r6(J.b),this}copyLinearToSRGB(J){return this.r=$7(J.r),this.g=$7(J.g),this.b=$7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return a0.workingToColorSpace(l8.copy(this),J),Math.round(c0(l8.r*255,0,255))*65536+Math.round(c0(l8.g*255,0,255))*256+Math.round(c0(l8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=a0.workingColorSpace){a0.workingToColorSpace(l8.copy(this),Q);let{r:$,g:Z,b:K}=l8,W=Math.max($,Z,K),X=Math.min($,Z,K),U,Y,G=(X+W)/2;if(X===W)U=0,Y=0;else{let N=W-X;switch(Y=G<=0.5?N/(W+X):N/(2-W-X),W){case $:U=(Z-K)/N+(Z<K?6:0);break;case Z:U=(K-$)/N+2;break;case K:U=($-Z)/N+4;break}U/=6}return J.h=U,J.s=Y,J.l=G,J}getRGB(J,Q=a0.workingColorSpace){return a0.workingToColorSpace(l8.copy(this),Q),J.r=l8.r,J.g=l8.g,J.b=l8.b,J}getStyle(J="srgb"){a0.workingToColorSpace(l8.copy(this),J);let{r:Q,g:$,b:Z}=l8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(C6),this.setHSL(C6.h+J,C6.s+Q,C6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(C6),J.getHSL(L9),C6.s===0)C6.h=L9.h;if(L9.s===0)L9.h=C6.h;let $=P7(C6.h,L9.h,Q),Z=P7(C6.s,L9.s,Q),K=P7(C6.l,L9.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var l8=new i0;i0.NAMES=LW;class j9{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new i0(J),this.density=Q}clone(){return new j9(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yJ extends J6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new g8,this.environmentIntensity=1,this.environmentRotation=new g8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var _6=new v,n6=new v,_Q=new v,s6=new v,s9=new v,i9=new v,ZK=new v,wQ=new v,TQ=new v,SQ=new v,jQ=new k8,fQ=new k8,yQ=new k8;class a6{constructor(J=new v,Q=new v,$=new v){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),_6.subVectors(J,Q),Z.cross(_6);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){_6.subVectors(Z,Q),n6.subVectors($,Q),_Q.subVectors(J,Q);let W=_6.dot(_6),X=_6.dot(n6),U=_6.dot(_Q),Y=n6.dot(n6),G=n6.dot(_Q),N=W*Y-X*X;if(N===0)return K.set(0,0,0),null;let q=1/N,F=(Y*U-X*G)*q,O=(W*G-X*U)*q;return K.set(1-F-O,O,F)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,s6)===null)return!1;return s6.x>=0&&s6.y>=0&&s6.x+s6.y<=1}static getInterpolation(J,Q,$,Z,K,W,X,U){if(this.getBarycoord(J,Q,$,Z,s6)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(K,s6.x),U.addScaledVector(W,s6.y),U.addScaledVector(X,s6.z),U}static getInterpolatedAttribute(J,Q,$,Z,K,W){return jQ.setScalar(0),fQ.setScalar(0),yQ.setScalar(0),jQ.fromBufferAttribute(J,Q),fQ.fromBufferAttribute(J,$),yQ.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(jQ,K.x),W.addScaledVector(fQ,K.y),W.addScaledVector(yQ,K.z),W}static isFrontFacing(J,Q,$,Z){return _6.subVectors($,Q),n6.subVectors(J,Q),_6.cross(n6).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return _6.subVectors(this.c,this.b),n6.subVectors(this.a,this.b),_6.cross(n6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return a6.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return a6.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return a6.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return a6.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return a6.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,X;s9.subVectors(Z,$),i9.subVectors(K,$),wQ.subVectors(J,$);let U=s9.dot(wQ),Y=i9.dot(wQ);if(U<=0&&Y<=0)return Q.copy($);TQ.subVectors(J,Z);let G=s9.dot(TQ),N=i9.dot(TQ);if(G>=0&&N<=G)return Q.copy(Z);let q=U*N-G*Y;if(q<=0&&U>=0&&G<=0&&U-G>0)return W=U/(U-G),Q.copy($).addScaledVector(s9,W);SQ.subVectors(J,K);let F=s9.dot(SQ),O=i9.dot(SQ);if(O>=0&&F<=O)return Q.copy(K);let V=F*Y-U*O;if(V<=0&&Y>=0&&O<=0)return X=Y/(Y-O),Q.copy($).addScaledVector(i9,X);let M=G*O-F*N;if(M<=0&&N-G>=0&&F-O>=0)return ZK.subVectors(K,Z),X=(N-G)/(N-G+(F-O)),Q.copy(Z).addScaledVector(ZK,X);let E=1/(M+V+q);return W=V*E,X=q*E,Q.copy($).addScaledVector(s9,W).addScaledVector(i9,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class f9{constructor(J=new v(1/0,1/0,1/0),Q=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(w6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(w6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=w6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,X=K.count;W<X;W++){if(J.isMesh===!0)J.getVertexPosition(W,w6);else w6.fromBufferAttribute(K,W);w6.applyMatrix4(J.matrixWorld),this.expandByPoint(w6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();JJ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();JJ.copy($.boundingBox)}JJ.applyMatrix4(J.matrixWorld),this.union(JJ)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,w6),w6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(z7),QJ.subVectors(this.max,z7),o9.subVectors(J.a,z7),a9.subVectors(J.b,z7),r9.subVectors(J.c,z7),!vQ(k5,o9,a9,r9,QJ))return!1;W9.subVectors(a9,o9),X9.subVectors(r9,a9),M9.subVectors(o9,r9);let Q=[0,-W9.z,W9.y,0,-X9.z,X9.y,0,-M9.z,M9.y,W9.z,0,-W9.x,X9.z,0,-X9.x,M9.z,0,-M9.x,-W9.y,W9.x,0,-X9.y,X9.x,0,-M9.y,M9.x,0];if(!vQ(Q,o9,a9,r9,QJ))return!1;return $J.crossVectors(W9,X9),Q=[$J.x,$J.y,$J.z],vQ(Q,o9,a9,r9,QJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,w6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(w6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return i6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),i6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),i6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),i6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),i6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),i6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),i6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),i6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(i6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var i6=[new v,new v,new v,new v,new v,new v,new v,new v],w6=new v,JJ=new f9,o9=new v,a9=new v,r9=new v,W9=new v,X9=new v,M9=new v,z7=new v,QJ=new v,$J=new v,z9=new v,k5=[1,0,0,0,1,0,0,0,1];function vQ(J,Q,$,Z,K){for(let W=0,X=J.length-3;W<=X;W+=3){z9.fromArray(J,W);let U=K.x*Math.abs(z9.x)+K.y*Math.abs(z9.y)+K.z*Math.abs(z9.z),Y=Q.dot(z9),G=$.dot(z9),N=Z.dot(z9);if(Math.max(-Math.max(Y,G,N),Math.min(Y,G,N))>U)return!1}return!0}var C8=new v,ZJ=new _0,L5=0;class t6 extends x6{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L5++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?n$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)ZJ.fromBufferAttribute(this,Q),ZJ.applyMatrix3(J),this.setXY(Q,ZJ.x,ZJ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)C8.fromBufferAttribute(this,Q),C8.applyMatrix3(J),this.setXYZ(Q,C8.x,C8.y,C8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)C8.fromBufferAttribute(this,Q),C8.applyMatrix4(J),this.setXYZ(Q,C8.x,C8.y,C8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)C8.fromBufferAttribute(this,Q),C8.applyNormalMatrix(J),this.setXYZ(Q,C8.x,C8.y,C8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)C8.fromBufferAttribute(this,Q),C8.transformDirection(J),this.setXYZ(Q,C8.x,C8.y,C8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):VW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):kW(J,this.array)}}class vJ extends t6{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class hJ extends t6{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class H8 extends t6{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var M5=new f9,B7=new v,hQ=new v;class g7{constructor(J=new v,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else M5.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;B7.subVectors(J,this.center);let Q=B7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(B7,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else hQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(B7.copy(J.center).add(hQ)),this.expandByPoint(B7.copy(J.center).sub(hQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var z5=0,q6=new V8,bQ=new J6,t9=new v,X6=new f9,A7=new f9,j6=new v,KJ=new v,WJ=new v;class $6 extends x6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z5++}),this.uuid=G7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((cX(J))?hJ:vJ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new g0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return q6.makeRotationFromQuaternion(J),this.applyMatrix4(q6),this}rotateX(J){return q6.makeRotationX(J),this.applyMatrix4(q6),this}rotateY(J){return q6.makeRotationY(J),this.applyMatrix4(q6),this}rotateZ(J){return q6.makeRotationZ(J),this.applyMatrix4(q6),this}translate(J,Q,$){return q6.makeTranslation(J,Q,$),this.applyMatrix4(q6),this}scale(J,Q,$){return q6.makeScale(J,Q,$),this.applyMatrix4(q6),this}lookAt(J){return bQ.lookAt(J),bQ.updateMatrix(),this.applyMatrix4(bQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(t9).negate(),this.translate(t9.x,t9.y,t9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new H8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)v0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new f9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){y0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(X6.setFromBufferAttribute(K),this.morphTargetsRelative)KJ.addVectors(this.boundingBox.min,X6.min),WJ.addVectors(this.boundingBox.max,X6.max),this.boundingBox.expandByPoint(KJ),this.boundingBox.expandByPoint(WJ);else this.boundingBox.expandByPoint(X6.min),this.boundingBox.expandByPoint(X6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))y0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new g7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){y0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(J){let $=this.boundingSphere.center;if(X6.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K];if(A7.setFromBufferAttribute(X),this.morphTargetsRelative)KJ.addVectors(X6.min,A7.min),WJ.addVectors(X6.max,A7.max),X6.expandByPoint(KJ),X6.expandByPoint(WJ);else X6.expandByPoint(A7.min),X6.expandByPoint(A7.max)}X6.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)j6.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(j6));if(Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K],U=this.morphTargetsRelative;for(let Y=0,G=X.count;Y<G;Y++){if(j6.fromBufferAttribute(X,Y),U)t9.fromBufferAttribute(J,Y),j6.add(t9);Z=Math.max(Z,$.distanceToSquared(j6))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))y0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){y0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new t6(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let X=[],U=[],Y=new Uint8Array($.count);for(let R=0;R<$.count;R++)X[R]=new v,U[R]=new v;let G=new v,N=new v,q=new v,F=new _0,O=new _0,V=new _0,M=new v,E=new v;function D(R,B,j){Y[R]=Y[B]=Y[j]=1,G.fromBufferAttribute($,R),N.fromBufferAttribute($,B),q.fromBufferAttribute($,j),F.fromBufferAttribute(K,R),O.fromBufferAttribute(K,B),V.fromBufferAttribute(K,j),N.sub(G),q.sub(G),O.sub(F),V.sub(F);let w=1/(O.x*V.y-V.x*O.y);if(!isFinite(w))return;M.copy(N).multiplyScalar(V.y).addScaledVector(q,-O.y).multiplyScalar(w),E.copy(q).multiplyScalar(O.x).addScaledVector(N,-V.x).multiplyScalar(w),X[R].add(M),X[B].add(M),X[j].add(M),U[R].add(E),U[B].add(E),U[j].add(E)}let z=this.groups;if(z.length===0)z=[{start:0,count:J.count}];for(let R=0,B=z.length;R<B;++R){let j=z[R],w=j.start,y=j.count;for(let f=w,T=Math.min(J.count,w+y);f<T;f+=3)D(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let P=new v,A=new v,_=new v,C=new v;function H(R){_.fromBufferAttribute(Z,R),C.copy(_);let B=X[R];if(P.copy(B),P.sub(_.multiplyScalar(_.dot(B))).normalize(),P.lengthSq()===0){if(Math.abs(C.x)<0.9)P.set(1,0,0);else P.set(0,1,0);P.crossVectors(C,P).normalize()}A.crossVectors(C,B);let w=A.dot(U[R])<0?-1:1;W.setXYZW(R,P.x,P.y,P.z,w)}for(let R=0,B=$.count;R<B;++R)if(Y[R])H(R);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new t6(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let q=0,F=$.count;q<F;q++)$.setXYZ(q,0,0,0);let Z=new v,K=new v,W=new v,X=new v,U=new v,Y=new v,G=new v,N=new v;if(J)for(let q=0,F=J.count;q<F;q+=3){let O=J.getX(q+0),V=J.getX(q+1),M=J.getX(q+2);Z.fromBufferAttribute(Q,O),K.fromBufferAttribute(Q,V),W.fromBufferAttribute(Q,M),G.subVectors(W,K),N.subVectors(Z,K),G.cross(N),X.fromBufferAttribute($,O),U.fromBufferAttribute($,V),Y.fromBufferAttribute($,M),X.add(G),U.add(G),Y.add(G),$.setXYZ(O,X.x,X.y,X.z),$.setXYZ(V,U.x,U.y,U.z),$.setXYZ(M,Y.x,Y.y,Y.z)}else for(let q=0,F=Q.count;q<F;q+=3)Z.fromBufferAttribute(Q,q+0),K.fromBufferAttribute(Q,q+1),W.fromBufferAttribute(Q,q+2),G.subVectors(W,K),N.subVectors(Z,K),G.cross(N),$.setXYZ(q+0,G.x,G.y,G.z),$.setXYZ(q+1,G.x,G.y,G.z),$.setXYZ(q+2,G.x,G.y,G.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)j6.fromBufferAttribute(J,Q),j6.normalize(),J.setXYZ(Q,j6.x,j6.y,j6.z)}toNonIndexed(){function J(X,U){let{array:Y,itemSize:G,normalized:N}=X,q=new Y.constructor(U.length*G),F=0,O=0;for(let V=0,M=U.length;V<M;V++){if(X.isInterleavedBufferAttribute)F=U[V]*X.data.stride+X.offset;else F=U[V]*G;for(let E=0;E<G;E++)q[O++]=Y[F++]}return new t6(q,G,N)}if(this.index===null)return v0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new $6,$=this.index.array,Z=this.attributes;for(let X in Z){let U=Z[X],Y=J(U,$);Q.setAttribute(X,Y)}let K=this.morphAttributes;for(let X in K){let U=[],Y=K[X];for(let G=0,N=Y.length;G<N;G++){let q=Y[G],F=J(q,$);U.push(F)}Q.morphAttributes[X]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let X=0,U=W.length;X<U;X++){let Y=W[X];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let Y in U)if(U[Y]!==void 0)J[Y]=U[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let U in $){let Y=$[U];J.data.attributes[U]=Y.toJSON(J.data)}let Z={},K=!1;for(let U in this.morphAttributes){let Y=this.morphAttributes[U],G=[];for(let N=0,q=Y.length;N<q;N++){let F=Y[N];G.push(F.toJSON(J.data))}if(G.length>0)Z[U]=G,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let Y in Z){let G=Z[Y];this.setAttribute(Y,G.clone(Q))}let K=J.morphAttributes;for(let Y in K){let G=[],N=K[Y];for(let q=0,F=N.length;q<F;q++)G.push(N[q].clone(Q));this.morphAttributes[Y]=G}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let Y=0,G=W.length;Y<G;Y++){let N=W[Y];this.addGroup(N.start,N.count,N.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var xQ=new v,B5=new v,A5=new g0;class F6{constructor(J=new v(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=xQ.subVectors($,Q).cross(B5.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(xQ),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||A5.getNormalMatrix(J),Z=this.coplanarPoint(xQ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var I5=0;class y9 extends x6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:I5++}),this.uuid=G7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){v0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){v0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let X in K){let U=K[X];delete U.metadata,W.push(U)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new i0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new F6().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new _0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new _0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var o6=new v,gQ=new v,XJ=new v,UJ=new v;class N7{constructor(J=new v,Q=new v(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,o6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=o6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return o6.copy(this.origin).addScaledVector(this.direction,Q),o6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){gQ.copy(J).add(Q).multiplyScalar(0.5),XJ.copy(Q).sub(J).normalize(),UJ.copy(this.origin).sub(gQ);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(XJ),X=UJ.dot(this.direction),U=-UJ.dot(XJ),Y=UJ.lengthSq(),G=Math.abs(1-W*W),N,q,F,O;if(G>0)if(N=W*U-X,q=W*X-U,O=K*G,N>=0)if(q>=-O)if(q<=O){let V=1/G;N*=V,q*=V,F=N*(N+W*q+2*X)+q*(W*N+q+2*U)+Y}else q=K,N=Math.max(0,-(W*q+X)),F=-N*N+q*(q+2*U)+Y;else q=-K,N=Math.max(0,-(W*q+X)),F=-N*N+q*(q+2*U)+Y;else if(q<=-O)N=Math.max(0,-(-W*K+X)),q=N>0?-K:Math.min(Math.max(-K,-U),K),F=-N*N+q*(q+2*U)+Y;else if(q<=O)N=0,q=Math.min(Math.max(-K,-U),K),F=q*(q+2*U)+Y;else N=Math.max(0,-(W*K+X)),q=N>0?K:Math.min(Math.max(-K,-U),K),F=-N*N+q*(q+2*U)+Y;else q=W>0?-K:K,N=Math.max(0,-(W*q+X)),F=-N*N+q*(q+2*U)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(gQ).addScaledVector(XJ,q);return F}intersectSphere(J,Q){if(J.radius<0)return null;o6.subVectors(J.center,this.origin);let $=o6.dot(this.direction),Z=o6.dot(o6)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),X=$-W,U=$+W;if(U<0)return null;if(X<0)return this.at(U,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,X,U,Y=1/this.direction.x,G=1/this.direction.y,N=1/this.direction.z,q=this.origin;if(Y>=0)$=(J.min.x-q.x)*Y,Z=(J.max.x-q.x)*Y;else $=(J.max.x-q.x)*Y,Z=(J.min.x-q.x)*Y;if(G>=0)K=(J.min.y-q.y)*G,W=(J.max.y-q.y)*G;else K=(J.max.y-q.y)*G,W=(J.min.y-q.y)*G;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(N>=0)X=(J.min.z-q.z)*N,U=(J.max.z-q.z)*N;else X=(J.max.z-q.z)*N,U=(J.min.z-q.z)*N;if($>U||X>Z)return null;if(X>$||$!==$)$=X;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,o6)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,X=this.direction,U=X.x,Y=X.y,G=X.z,N=J.x-W.x,q=J.y-W.y,F=J.z-W.z,O=Q.x-W.x,V=Q.y-W.y,M=Q.z-W.z,E=$.x-W.x,D=$.y-W.y,z=$.z-W.z,P=Math.abs(U),A=Math.abs(Y),_=Math.abs(G),C,H,R,B,j,w,y,f,T,b,u,g;if(P>=A&&P>=_)if(R=U,w=N,T=O,g=E,U>=0)C=Y,H=G,B=q,j=F,y=V,f=M,b=D,u=z;else C=G,H=Y,B=F,j=q,y=M,f=V,b=z,u=D;else if(A>=_)if(R=Y,w=q,T=V,g=D,Y>=0)C=G,H=U,B=F,j=N,y=M,f=O,b=z,u=E;else C=U,H=G,B=N,j=F,y=O,f=M,b=E,u=z;else if(R=G,w=F,T=M,g=z,G>=0)C=U,H=Y,B=N,j=q,y=O,f=V,b=E,u=D;else C=Y,H=U,B=q,j=N,y=V,f=O,b=D,u=E;if(R===0)return null;let e=C/R,c=H/R,t=1/R,L0=B-e*w,V0=j-c*w,J0=y-e*T,W0=f-c*T,A0=b-e*g,S0=u-c*g,j0=A0*W0-S0*J0,I0=L0*S0-V0*A0,U8=J0*V0-W0*L0;if(Z){if(j0<0||I0<0||U8<0)return null}else if((j0<0||I0<0||U8<0)&&(j0>0||I0>0||U8>0))return null;let n0=j0+I0+U8;if(n0===0)return null;let m0=t*(j0*w+I0*T+U8*g);if(n0>0?m0<0:m0>0)return null;return this.at(m0/n0,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class R6 extends y9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new g8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var KK=new V8,B9=new N7,YJ=new g7,WK=new v,HJ=new v,GJ=new v,NJ=new v,XK=new v,UK=new v,YK=new v,qJ=new _0,FJ=new _0,DJ=new _0,pQ=new k8,EJ=new k8,HK=new v,OJ=new v;class K0 extends J6{constructor(J=new $6,Q=new R6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],W=Z.morphAttributes[J],X=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let U=this.morphTargetInfluences;if(W&&U){EJ.setScalar(0);for(let Y=0,G=W.length;Y<G;Y++){let N=U[Y];if(N===0)continue;if(pQ.fromBufferAttribute(W[Y],Q),X)EJ.addScaledVector(pQ,N);else EJ.addScaledVector(pQ.sub($),N)}$.add(EJ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(YJ.copy($.boundingSphere),YJ.applyMatrix4(K),B9.copy(J.ray).recast(J.near),YJ.containsPoint(B9.origin)===!1){if(B9.intersectSphere(YJ,WK)===null)return;if(B9.origin.distanceToSquared(WK)>(J.far-J.near)**2)return}if(KK.copy(K).invert(),B9.copy(J.ray).applyMatrix4(KK),$.boundingBox!==null){if(B9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,B9)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,X=K.index,U=K.attributes.position,Y=K.attributes.uv,G=K.attributes.uv1,N=K.attributes.normal,q=K.groups,F=K.drawRange;if(X!==null)if(Array.isArray(W))for(let O=0,V=q.length;O<V;O++){let M=q[O],E=W[M.materialIndex],D=Math.max(M.start,F.start),z=Math.min(X.count,Math.min(M.start+M.count,F.start+F.count));for(let P=D,A=z;P<A;P+=3){let _=X.getX(P),C=X.getX(P+1),H=X.getX(P+2);if(Z=RJ(this,E,J,$,Y,G,N,_,C,H),Z)Z.faceIndex=Math.floor(P/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let O=Math.max(0,F.start),V=Math.min(X.count,F.start+F.count);for(let M=O,E=V;M<E;M+=3){let D=X.getX(M),z=X.getX(M+1),P=X.getX(M+2);if(Z=RJ(this,W,J,$,Y,G,N,D,z,P),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(W))for(let O=0,V=q.length;O<V;O++){let M=q[O],E=W[M.materialIndex],D=Math.max(M.start,F.start),z=Math.min(U.count,Math.min(M.start+M.count,F.start+F.count));for(let P=D,A=z;P<A;P+=3){let _=P,C=P+1,H=P+2;if(Z=RJ(this,E,J,$,Y,G,N,_,C,H),Z)Z.faceIndex=Math.floor(P/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let O=Math.max(0,F.start),V=Math.min(U.count,F.start+F.count);for(let M=O,E=V;M<E;M+=3){let D=M,z=M+1,P=M+2;if(Z=RJ(this,W,J,$,Y,G,N,D,z,P),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}}}function P5(J,Q,$,Z,K,W,X,U){let Y;if(Q.side===1)Y=Z.intersectTriangle(X,W,K,!0,U);else Y=Z.intersectTriangle(K,W,X,Q.side===0,U);if(Y===null)return null;OJ.copy(U),OJ.applyMatrix4(J.matrixWorld);let G=$.ray.origin.distanceTo(OJ);if(G<$.near||G>$.far)return null;return{distance:G,point:OJ.clone(),object:J}}function RJ(J,Q,$,Z,K,W,X,U,Y,G){J.getVertexAttribute("position",U,HJ),J.getVertexAttribute("position",Y,GJ),J.getVertexAttribute("position",G,NJ);let N=P5(J,Q,$,Z,HJ,GJ,NJ,HK);if(N){let q=new v;if(a6.getBarycoord(HK,HJ,GJ,NJ,q),K)J.getVertexAttribute("uv",U,qJ),J.getVertexAttribute("uv",Y,FJ),J.getVertexAttribute("uv",G,DJ),N.uv=new _0().addScaledVector(qJ,q.x).addScaledVector(FJ,q.y).addScaledVector(DJ,q.z);if(W)J.getVertexAttribute("uv1",U,qJ),J.getVertexAttribute("uv1",Y,FJ),J.getVertexAttribute("uv1",G,DJ),N.uv1=new _0().addScaledVector(qJ,q.x).addScaledVector(FJ,q.y).addScaledVector(DJ,q.z);if(X){if(J.getVertexAttribute("normal",U,XK),J.getVertexAttribute("normal",Y,UK),J.getVertexAttribute("normal",G,YK),N.normal=new v().addScaledVector(XK,q.x).addScaledVector(UK,q.y).addScaledVector(YK,q.z),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let F={a:U,b:Y,c:G,normal:new v,materialIndex:0};a6.getNormal(HJ,GJ,NJ,F.normal),N.face=F,N.barycoord=q}return N}class a$ extends x8{constructor(J=null,Q=1,$=1,Z,K,W,X,U,Y=1003,G=1003,N,q){super(null,W,X,U,Y,G,Z,K,N,q);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var A9=new g7,C5=new _0(0.5,0.5),VJ=new v;class I9{constructor(J=new F6,Q=new F6,$=new F6,Z=new F6,K=new F6,W=new F6){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(Z),X[4].copy(K),X[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],X=K[1],U=K[2],Y=K[3],G=K[4],N=K[5],q=K[6],F=K[7],O=K[8],V=K[9],M=K[10],E=K[11],D=K[12],z=K[13],P=K[14],A=K[15];if(Z[0].setComponents(Y-W,F-G,E-O,A-D).normalize(),Z[1].setComponents(Y+W,F+G,E+O,A+D).normalize(),Z[2].setComponents(Y+X,F+N,E+V,A+z).normalize(),Z[3].setComponents(Y-X,F-N,E-V,A-z).normalize(),$)Z[4].setComponents(U,q,M,P).normalize(),Z[5].setComponents(Y-U,F-q,E-M,A-P).normalize();else if(Z[4].setComponents(Y-U,F-q,E-M,A-P).normalize(),Q===2000)Z[5].setComponents(Y+U,F+q,E+M,A+P).normalize();else if(Q===2001)Z[5].setComponents(U,q,M,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();A9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();A9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(A9)}intersectsSprite(J){A9.center.set(0,0,0);let Q=C5.distanceTo(J.center);return A9.radius=0.7071067811865476+Q,A9.applyMatrix4(J.matrixWorld),this.intersectsSphere(A9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(VJ.x=Z.normal.x>0?J.max.x:J.min.x,VJ.y=Z.normal.y>0?J.max.y:J.min.y,VJ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(VJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var GK=new V8;class bJ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(GK.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new I9;$[Z].setFromProjectionMatrix(GK,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new I9;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new bJ().copy(this)}}class xJ extends x8{constructor(J=[],Q=301,$,Z,K,W,X,U,Y,G){super(J,Q,$,Z,K,W,X,U,Y,G);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class gJ extends x8{constructor(J,Q,$,Z,K,W,X,U,Y){super(J,Q,$,Z,K,W,X,U,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class q9 extends x8{constructor(J,Q,$=1014,Z,K,W,X=1003,U=1003,Y,G=1026,N=1){if(G!==1026&&G!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let q={width:J,height:Q,depth:N};super(q,Z,K,W,X,U,G,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new h7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class pJ extends q9{constructor(J,Q=1014,$=301,Z,K,W=1003,X=1003,U,Y=1026){let G={width:J,height:J,depth:1},N=[G,G,G,G,G,G];super(J,J,Q,$,Z,K,W,X,U,Y);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class mJ extends x8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class J8 extends $6{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let X=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let U=[],Y=[],G=[],N=[],q=0,F=0;O("z","y","x",-1,-1,$,Q,J,W,K,0),O("z","y","x",1,-1,$,Q,-J,W,K,1),O("x","z","y",1,1,J,$,Q,Z,W,2),O("x","z","y",1,-1,J,$,-Q,Z,W,3),O("x","y","z",1,-1,J,Q,$,Z,K,4),O("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(U),this.setAttribute("position",new H8(Y,3)),this.setAttribute("normal",new H8(G,3)),this.setAttribute("uv",new H8(N,2));function O(V,M,E,D,z,P,A,_,C,H,R){let B=P/C,j=A/H,w=P/2,y=A/2,f=_/2,T=C+1,b=H+1,u=0,g=0,e=new v;for(let c=0;c<b;c++){let t=c*j-y;for(let L0=0;L0<T;L0++){let V0=L0*B-w;e[V]=V0*D,e[M]=t*z,e[E]=f,Y.push(e.x,e.y,e.z),e[V]=0,e[M]=0,e[E]=_>0?1:-1,G.push(e.x,e.y,e.z),N.push(L0/C),N.push(1-c/H),u+=1}}for(let c=0;c<H;c++)for(let t=0;t<C;t++){let L0=q+t+T*c,V0=q+t+T*(c+1),J0=q+(t+1)+T*(c+1),W0=q+(t+1)+T*c;U.push(L0,V0,W0),U.push(V0,J0,W0),g+=6}X.addGroup(F,g,R),F+=g,q+=u}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new J8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class p7 extends $6{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],W=[],X=[],U=[],Y=new v,G=new _0;W.push(0,0,0),X.push(0,0,1),U.push(0.5,0.5);for(let N=0,q=3;N<=Q;N++,q+=3){let F=$+N/Q*Z;Y.x=J*Math.cos(F),Y.y=J*Math.sin(F),W.push(Y.x,Y.y,Y.z),X.push(0,0,1),G.x=(W[q]/J+1)/2,G.y=(W[q+1]/J+1)/2,U.push(G.x,G.y)}for(let N=1;N<=Q;N++)K.push(N,N+1,0);this.setIndex(K),this.setAttribute("position",new H8(W,3)),this.setAttribute("normal",new H8(X,3)),this.setAttribute("uv",new H8(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p7(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class n8 extends $6{constructor(J=1,Q=1,$=1,Z=32,K=1,W=!1,X=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:W,thetaStart:X,thetaLength:U};let Y=this;Z=Math.floor(Z),K=Math.floor(K);let G=[],N=[],q=[],F=[],O=0,V=[],M=$/2,E=0;if(D(),W===!1){if(J>0)z(!0);if(Q>0)z(!1)}this.setIndex(G),this.setAttribute("position",new H8(N,3)),this.setAttribute("normal",new H8(q,3)),this.setAttribute("uv",new H8(F,2));function D(){let P=new v,A=new v,_=0,C=(Q-J)/$;for(let H=0;H<=K;H++){let R=[],B=H/K,j=B*(Q-J)+J;for(let w=0;w<=Z;w++){let y=w/Z,f=y*U+X,T=Math.sin(f),b=Math.cos(f);A.x=j*T,A.y=-B*$+M,A.z=j*b,N.push(A.x,A.y,A.z),P.set(T,C,b).normalize(),q.push(P.x,P.y,P.z),F.push(y,1-B),R.push(O++)}V.push(R)}for(let H=0;H<Z;H++)for(let R=0;R<K;R++){let B=V[R][H],j=V[R+1][H],w=V[R+1][H+1],y=V[R][H+1];if(J>0||R!==0)G.push(B,j,y),_+=3;if(Q>0||R!==K-1)G.push(j,w,y),_+=3}Y.addGroup(E,_,0),E+=_}function z(P){let A=O,_=new _0,C=new v,H=0,R=P===!0?J:Q,B=P===!0?1:-1;for(let w=1;w<=Z;w++)N.push(0,M*B,0),q.push(0,B,0),F.push(0.5,0.5),O++;let j=O;for(let w=0;w<=Z;w++){let f=w/Z*U+X,T=Math.cos(f),b=Math.sin(f);C.x=R*b,C.y=M*B,C.z=R*T,N.push(C.x,C.y,C.z),q.push(0,B,0),_.x=T*0.5+0.5,_.y=b*0.5*B+0.5,F.push(_.x,_.y),O++}for(let w=0;w<Z;w++){let y=A+w,f=j+w;if(P===!0)G.push(f,f+1,y);else G.push(f+1,f,y);H+=3}Y.addGroup(E,H,P===!0?1:2),E+=H}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new n8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class L8 extends n8{constructor(J=1,Q=1,$=32,Z=1,K=!1,W=0,X=Math.PI*2){super(0,J,Q,$,Z,K,W,X);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:W,thetaLength:X}}static fromJSON(J){return new L8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class q7 extends $6{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],W=[];if(X(Z),Y($),G(),this.setAttribute("position",new H8(K,3)),this.setAttribute("normal",new H8(K.slice(),3)),this.setAttribute("uv",new H8(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function X(D){let z=new v,P=new v,A=new v;for(let _=0;_<Q.length;_+=3)F(Q[_+0],z),F(Q[_+1],P),F(Q[_+2],A),U(z,P,A,D)}function U(D,z,P,A){let _=A+1,C=[];for(let H=0;H<=_;H++){C[H]=[];let R=D.clone().lerp(P,H/_),B=z.clone().lerp(P,H/_),j=_-H;for(let w=0;w<=j;w++)if(w===0&&H===_)C[H][w]=R;else C[H][w]=R.clone().lerp(B,w/j)}for(let H=0;H<_;H++)for(let R=0;R<2*(_-H)-1;R++){let B=Math.floor(R/2);if(R%2===0)q(C[H][B+1]),q(C[H+1][B]),q(C[H][B]);else q(C[H][B+1]),q(C[H+1][B+1]),q(C[H+1][B])}}function Y(D){let z=new v;for(let P=0;P<K.length;P+=3)z.x=K[P+0],z.y=K[P+1],z.z=K[P+2],z.normalize().multiplyScalar(D),K[P+0]=z.x,K[P+1]=z.y,K[P+2]=z.z}function G(){let D=new v;for(let z=0;z<K.length;z+=3){D.x=K[z+0],D.y=K[z+1],D.z=K[z+2];let P=M(D)/2/Math.PI+0.5,A=E(D)/Math.PI+0.5;W.push(P,1-A)}O(),N()}function N(){for(let D=0;D<W.length;D+=6){let z=W[D+0],P=W[D+2],A=W[D+4],_=Math.max(z,P,A),C=Math.min(z,P,A);if(_>0.9&&C<0.1){if(z<0.2)W[D+0]+=1;if(P<0.2)W[D+2]+=1;if(A<0.2)W[D+4]+=1}}}function q(D){K.push(D.x,D.y,D.z)}function F(D,z){let P=D*3;z.x=J[P+0],z.y=J[P+1],z.z=J[P+2]}function O(){let D=new v,z=new v,P=new v,A=new v,_=new _0,C=new _0,H=new _0;for(let R=0,B=0;R<K.length;R+=9,B+=6){D.set(K[R+0],K[R+1],K[R+2]),z.set(K[R+3],K[R+4],K[R+5]),P.set(K[R+6],K[R+7],K[R+8]),_.set(W[B+0],W[B+1]),C.set(W[B+2],W[B+3]),H.set(W[B+4],W[B+5]),A.copy(D).add(z).add(P).divideScalar(3);let j=M(A);V(_,B+0,D,j),V(C,B+2,z,j),V(H,B+4,P,j)}}function V(D,z,P,A){if(A<0&&D.x===1)W[z]=D.x-1;if(P.x===0&&P.z===0)W[z]=A/2/Math.PI+0.5}function M(D){return Math.atan2(D.z,-D.x)}function E(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q7(J.vertices,J.indices,J.radius,J.detail)}}class F9 extends q7{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=1/$,K=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Z,-$,0,-Z,$,0,Z,-$,0,Z,$,-Z,-$,0,-Z,$,0,Z,-$,0,Z,$,0,-$,0,-Z,$,0,-Z,-$,0,Z,$,0,Z],W=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(K,W,J,Q);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new F9(J.radius,J.detail)}}class D9 extends q7{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,K,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new D9(J.radius,J.detail)}}class v9 extends q7{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new v9(J.radius,J.detail)}}class V6 extends $6{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,X=Math.floor($),U=Math.floor(Z),Y=X+1,G=U+1,N=J/X,q=Q/U,F=[],O=[],V=[],M=[];for(let E=0;E<G;E++){let D=E*q-W;for(let z=0;z<Y;z++){let P=z*N-K;O.push(P,-D,0),V.push(0,0,1),M.push(z/X),M.push(1-E/U)}}for(let E=0;E<U;E++)for(let D=0;D<X;D++){let z=D+Y*E,P=D+Y*(E+1),A=D+1+Y*(E+1),_=D+1+Y*E;F.push(z,P,_),F.push(P,A,_)}this.setIndex(F),this.setAttribute("position",new H8(O,3)),this.setAttribute("normal",new H8(V,3)),this.setAttribute("uv",new H8(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new V6(J.width,J.height,J.widthSegments,J.heightSegments)}}class m7 extends $6{constructor(J=0.5,Q=1,$=32,Z=1,K=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:W},$=Math.max(3,$),Z=Math.max(1,Z);let X=[],U=[],Y=[],G=[],N=J,q=(Q-J)/Z,F=new v,O=new _0;for(let V=0;V<=Z;V++){for(let M=0;M<=$;M++){let E=K+M/$*W;F.x=N*Math.cos(E),F.y=N*Math.sin(E),U.push(F.x,F.y,F.z),Y.push(0,0,1),O.x=(F.x/Q+1)/2,O.y=(F.y/Q+1)/2,G.push(O.x,O.y)}N+=q}for(let V=0;V<Z;V++){let M=V*($+1);for(let E=0;E<$;E++){let D=E+M,z=D,P=D+$+1,A=D+$+2,_=D+1;X.push(z,P,_),X.push(P,A,_)}}this.setIndex(X),this.setAttribute("position",new H8(U,3)),this.setAttribute("normal",new H8(Y,3)),this.setAttribute("uv",new H8(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new m7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class v8 extends $6{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,W=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:W,thetaLength:X},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let U=Math.min(W+X,Math.PI),Y=0,G=[],N=new v,q=new v,F=[],O=[],V=[],M=[];for(let E=0;E<=$;E++){let D=[],z=E/$,P=W+z*X,A=J*Math.cos(P),_=Math.sqrt(J*J-A*A),C=0;if(E===0&&W===0)C=0.5/Q;else if(E===$&&U===Math.PI)C=-0.5/Q;for(let H=0;H<=Q;H++){let R=H/Q,B=Z+R*K;N.x=-_*Math.cos(B),N.y=A,N.z=_*Math.sin(B),O.push(N.x,N.y,N.z),q.copy(N).normalize(),V.push(q.x,q.y,q.z),M.push(R+C,1-z),D.push(Y++)}G.push(D)}for(let E=0;E<$;E++)for(let D=0;D<Q;D++){let z=G[E][D+1],P=G[E][D],A=G[E+1][D],_=G[E+1][D+1];if(E!==0||W>0)F.push(z,P,_);if(E!==$-1||U<Math.PI)F.push(P,A,_)}this.setIndex(F),this.setAttribute("position",new H8(O,3)),this.setAttribute("normal",new H8(V,3)),this.setAttribute("uv",new H8(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new v8(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class k6 extends $6{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,W=0,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:W,thetaLength:X},$=Math.floor($),Z=Math.floor(Z);let U=[],Y=[],G=[],N=[],q=new v,F=new v,O=new v;for(let V=0;V<=$;V++){let M=W+V/$*X;for(let E=0;E<=Z;E++){let D=E/Z*K;F.x=(J+Q*Math.cos(M))*Math.cos(D),F.y=(J+Q*Math.cos(M))*Math.sin(D),F.z=Q*Math.sin(M),Y.push(F.x,F.y,F.z),q.x=J*Math.cos(D),q.y=J*Math.sin(D),O.subVectors(F,q).normalize(),G.push(O.x,O.y,O.z),N.push(E/Z),N.push(V/$)}}for(let V=1;V<=$;V++)for(let M=1;M<=Z;M++){let E=(Z+1)*V+M-1,D=(Z+1)*(V-1)+M-1,z=(Z+1)*(V-1)+M,P=(Z+1)*V+M;U.push(E,D,P),U.push(D,z,P)}this.setIndex(U),this.setAttribute("position",new H8(Y,3)),this.setAttribute("normal",new H8(G,3)),this.setAttribute("uv",new H8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new k6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function h9(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(NK(K))if(K.isRenderTargetTexture)v0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(NK(K[0])){let W=[];for(let X=0,U=K.length;X<U;X++)W[X]=K[X].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function s8(J){let Q={};for(let $=0;$<J.length;$++){let Z=h9(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function NK(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function _5(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function r$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return a0.workingColorSpace}var MW={clone:h9,merge:s8},w5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Q9 extends y9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w5,this.fragmentShader=T5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=h9(J.uniforms),this.uniformsGroups=_5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new i0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new _0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new v().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new k8().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new g0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new V8().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class t$ extends Q9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class r extends y9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new g8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class e$ extends y9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class JZ extends y9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function e9(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function kJ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class b9{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let X=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let X=Q[1];if(J<X)$=2,K=X;for(let U=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===U)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let X=$+W>>>1;if(J<Q[X])W=X;else $=X+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class QZ extends b9{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,X=Z[K],U=Z[W];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,X=2*Q-$;break;case 2402:K=Z.length-2,X=Q+Z[K]-Z[K+1];break;default:K=J,X=$}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,U=2*$-Q;break;case 2402:W=1,U=$+Z[1]-Z[0];break;default:W=J-1,U=Q}let Y=($-Q)*0.5,G=this.valueSize;this._weightPrev=Y/(Q-X),this._weightNext=Y/(U-$),this._offsetPrev=K*G,this._offsetNext=W*G}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,U=J*X,Y=U-X,G=this._offsetPrev,N=this._offsetNext,q=this._weightPrev,F=this._weightNext,O=($-Q)/(Z-Q),V=O*O,M=V*O,E=-q*M+2*q*V-q*O,D=(1+q)*M+(-1.5-2*q)*V+(-0.5+q)*O+1,z=(-1-F)*M+(1.5+F)*V+0.5*O,P=F*M-F*V;for(let A=0;A!==X;++A)K[A]=E*W[G+A]+D*W[Y+A]+z*W[U+A]+P*W[N+A];return K}}class $Z extends b9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,U=J*X,Y=U-X,G=($-Q)/(Z-Q),N=1-G;for(let q=0;q!==X;++q)K[q]=W[Y+q]*N+W[U+q]*G;return K}}class ZZ extends b9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class KZ extends b9{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,U=J*X,Y=U-X,G=this.inTangents,N=this.outTangents;if(!G||!N){let O=($-Q)/(Z-Q),V=1-O;for(let M=0;M!==X;++M)K[M]=W[Y+M]*V+W[U+M]*O;return K}let q=X*2,F=J-1;for(let O=0;O!==X;++O){let V=W[Y+O],M=W[U+O],E=F*q+O*2,D=N[E],z=N[E+1],P=J*q+O*2,A=G[P],_=G[P+1],C=j5($,Q,D,A,Z);K[O]=zW(C,V,z,_,M)}return K}}function zW(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function S5(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function j5(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let X=0;X<8;X++){let U=zW(W,Q,$,Z,K)-J;if(Math.abs(U)<0.0000000001)break;let Y=S5(W,Q,$,Z,K);if(Math.abs(Y)<0.0000000001)break;W=Math.max(0,Math.min(1,W-U/Y))}return W}class L6{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=e9(Q,this.TimeBufferType),this.values=e9($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:e9(J.times,Array),values:e9(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(kJ(J.settings))$.settings={inTangents:e9(J.settings.inTangents,Array),outTangents:e9(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new ZZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new $Z(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new QZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new KZ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return v0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(kJ(this.settings))qK(this.settings.inTangents,J),qK(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(kJ(this.settings))FK(this.settings.inTangents,J),FK(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let X=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*X,W*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)y0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)y0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let X=0;X!==K;X++){let U=$[X];if(typeof U==="number"&&isNaN(U)){y0("KeyframeTrack: Time is not a valid number.",this,X,U),J=!1;break}if(W!==null&&W>U){y0("KeyframeTrack: Out of order keys.",this,X,U,W),J=!1;break}W=U}if(Z!==void 0){if(sX(Z))for(let X=0,U=Z.length;X!==U;++X){let Y=Z[X];if(isNaN(Y)){y0("KeyframeTrack: Value is not a valid number.",this,X,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let X=1;X<K;++X){let U=!1,Y=J[X],G=J[X+1];if(Y!==G&&(X!==1||Y!==J[0]))if(!Z){let N=X*$,q=N-$,F=N+$;for(let O=0;O!==$;++O){let V=Q[N+O];if(V!==Q[q+O]||V!==Q[F+O]){U=!0;break}}}else U=!0;if(U){if(X!==W){J[W]=J[X];let N=X*$,q=W*$;for(let F=0;F!==$;++F)Q[q+F]=Q[N+F]}++W}}if(K>0){J[W]=J[K];for(let X=K*$,U=W*$,Y=0;Y!==$;++Y)Q[U+Y]=Q[X+Y];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,kJ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function qK(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function FK(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}L6.prototype.ValueTypeName="";L6.prototype.TimeBufferType=Float32Array;L6.prototype.ValueBufferType=Float32Array;L6.prototype.DefaultInterpolation=2301;class x9 extends L6{constructor(J,Q,$){super(J,Q,$)}}x9.prototype.ValueTypeName="bool";x9.prototype.ValueBufferType=Array;x9.prototype.DefaultInterpolation=2300;x9.prototype.InterpolantFactoryMethodLinear=void 0;x9.prototype.InterpolantFactoryMethodSmooth=void 0;class WZ extends L6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}WZ.prototype.ValueTypeName="color";class XZ extends L6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}XZ.prototype.ValueTypeName="number";class UZ extends b9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,U=($-Q)/(Z-Q),Y=J*X;for(let G=Y+X;Y!==G;Y+=4)E6.slerpFlat(K,0,W,Y-X,W,Y,U);return K}}class uJ extends L6{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new UZ(this.times,this.values,this.getValueSize(),J)}}uJ.prototype.ValueTypeName="quaternion";uJ.prototype.InterpolantFactoryMethodSmooth=void 0;class g9 extends L6{constructor(J,Q,$){super(J,Q,$)}}g9.prototype.ValueTypeName="string";g9.prototype.ValueBufferType=Array;g9.prototype.DefaultInterpolation=2300;g9.prototype.InterpolantFactoryMethodLinear=void 0;g9.prototype.InterpolantFactoryMethodSmooth=void 0;class YZ extends L6{constructor(J,Q,$,Z){super(J,Q,$,Z)}}YZ.prototype.ValueTypeName="vector";class HZ{constructor(J,Q,$){let Z=this,K=!1,W=0,X=0,U=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(G){if(X++,K===!1){if(Z.onStart!==void 0)Z.onStart(G,W,X)}K=!0},this.itemEnd=function(G){if(W++,Z.onProgress!==void 0)Z.onProgress(G,W,X);if(W===X){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(G){if(Z.onError!==void 0)Z.onError(G)},this.resolveURL=function(G){if(G=G.normalize("NFC"),U)return U(G);return G},this.setURLModifier=function(G){return U=G,this},this.addHandler=function(G,N){return Y.push(G,N),this},this.removeHandler=function(G){let N=Y.indexOf(G);if(N!==-1)Y.splice(N,2);return this},this.getHandler=function(G){for(let N=0,q=Y.length;N<q;N+=2){let F=Y[N],O=Y[N+1];if(F.global)F.lastIndex=0;if(F.test(G))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var BW=new HZ;class GZ{constructor(J){if(this.manager=J!==void 0?J:BW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}GZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class u7 extends J6{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class dJ extends u7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(J6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var mQ=new V8,DK=new v,EK=new v;class lJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new V8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new I9,this._frameExtents=new _0(1,1),this._viewportCount=1,this._viewports=[new k8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;DK.setFromMatrixPosition(J.matrixWorld),Q.position.copy(DK),EK.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(EK),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){mQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(mQ,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=Z?Z.z/K.x:1,X=Z?Z.w/K.y:1,U=Z?Z.x/K.x:0,Y=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+U,0,0.5*X,0,0.5*X+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+U,0,0.5*X,0,0.5*X+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(mQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var LJ=new v,MJ=new E6,f6=new v;class cJ extends J6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new V8,this.projectionMatrix=new V8,this.projectionMatrixInverse=new V8,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(LJ,MJ,f6),f6.x===1&&f6.y===1&&f6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(LJ,MJ,f6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(LJ,MJ,f6),f6.x===1&&f6.y===1&&f6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(LJ,MJ,f6.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var U9=new v,OK=new _0,RK=new _0;class t8 extends cJ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=K7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(I7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return K7*2*Math.atan(Math.tan(I7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){U9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(U9.x,U9.y).multiplyScalar(-J/U9.z),U9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(U9.x,U9.y).multiplyScalar(-J/U9.z)}getViewSize(J,Q){return this.getViewBounds(J,OK,RK),Q.subVectors(RK,OK)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(I7*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:Y}=W;K+=W.offsetX*Z/U,Q-=W.offsetY*$/Y,Z*=W.width/U,$*=W.height/Y}let X=this.filmOffset;if(X!==0)K+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class AW extends lJ{constructor(){super(new t8(90,1,0.5,500));this.isPointLightShadow=!0}}class nJ extends u7{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new AW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class sJ extends cJ{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,X=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,G=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=Y*this.view.offsetX,W=K+Y*this.view.width,X-=G*this.view.offsetY,U=X-G*this.view.height}this.projectionMatrix.makeOrthographic(K,W,X,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class IW extends lJ{constructor(){super(new sJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class d7 extends u7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(J6.DEFAULT_UP),this.updateMatrix(),this.target=new J6,this.shadow=new IW}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var J7=-90,Q7=1;class l7 extends J6{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new t8(J7,Q7,J,Q);Z.layers=this.layers,this.add(Z);let K=new t8(J7,Q7,J,Q);K.layers=this.layers,this.add(K);let W=new t8(J7,Q7,J,Q);W.layers=this.layers,this.add(W);let X=new t8(J7,Q7,J,Q);X.layers=this.layers,this.add(X);let U=new t8(J7,Q7,J,Q);U.layers=this.layers,this.add(U);let Y=new t8(J7,Q7,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,X,U]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,X,U,Y,G]=this.children,N=J.getRenderTarget(),q=J.getActiveCubeFace(),F=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,3,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,4,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,Z),M&&J.autoClear===!1)J.clearDepth();J.render(Q,G),J.setRenderTarget(N,q,F),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class NZ extends t8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var qZ="\\[\\]\\.:\\/",f5=new RegExp("["+qZ+"]","g"),FZ="[^"+qZ+"]",y5="[^"+qZ.replace("\\.","")+"]",v5=/((?:WC+[\/:])*)/.source.replace("WC",FZ),h5=/(WCOD+)?/.source.replace("WCOD",y5),b5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",FZ),x5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",FZ),g5=new RegExp("^"+v5+h5+b5+x5+"$"),p5=["material","materials","bones","map"],zJ=["__proto__","constructor","prototype"];class PW{constructor(J,Q,$){let Z=$||Y8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class Y8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||Y8.parseTrackName(Q),this.node=Y8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new Y8(J,Q,$);else return new Y8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(f5,"")}static parseTrackName(J){let Q=g5.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(p5.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let X=K[W];if(X.name===Q||X.uuid===Q)return X;let U=$(X.children);if(U)return U}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=Y8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){v0("PropertyBinding: No target node found for track: "+this.path+".");return}if(zJ.includes($)||zJ.includes(Q.objectIndex)||zJ.includes(Z)||zJ.includes(K)){y0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){y0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){y0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){y0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let G=0;G<J.length;G++)if(J[G].name===Y){Y=G;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){y0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){y0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){y0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){y0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let W=J[Z];if(W===void 0){let Y=Q.nodeName;y0("PropertyBinding: Trying to update property for track: "+Y+"."+Z+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){y0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){y0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(W[K]===void 0){y0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}U=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))U=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Y8.Composite=PW;Y8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Y8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Y8.prototype.GetterByBindingType=[Y8.prototype._getValue_direct,Y8.prototype._getValue_array,Y8.prototype._getValue_arrayElement,Y8.prototype._getValue_toArray];Y8.prototype.SetterByBindingTypeAndVersioning=[[Y8.prototype._setValue_direct,Y8.prototype._setValue_direct_setNeedsUpdate,Y8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Y8.prototype._setValue_array,Y8.prototype._setValue_array_setNeedsUpdate,Y8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Y8.prototype._setValue_arrayElement,Y8.prototype._setValue_arrayElement_setNeedsUpdate,Y8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Y8.prototype._setValue_fromArray,Y8.prototype._setValue_fromArray_setNeedsUpdate,Y8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MN=new Float32Array(1);var VK=new V8;class iJ{constructor(J,Q,$=0,Z=1/0){this.ray=new N7(J,Q),this.near=$,this.far=Z,this.camera=null,this.layers=new b7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else y0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return VK.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(VK),this}intersectObject(J,Q=!0,$=[]){return uQ(J,this,$,Q),$.sort(kK),$}intersectObjects(J,Q=!0,$=[]){for(let Z=0,K=J.length;Z<K;Z++)uQ(J[Z],this,$,Q);return $.sort(kK),$}}function kK(J,Q){return J.distance-Q.distance}function uQ(J,Q,$,Z){let K=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)K=!1}if(K===!0&&Z===!0){let W=J.children;for(let X=0,U=W.length;X<U;X++)uQ(W[X],Q,$,!0)}}class oJ{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,v0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class c7{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=c0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(c0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class CW{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}class aJ extends x6{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function DZ(J,Q,$,Z){let K=m5(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function m5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)v0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function oW(){let J=null,Q=!1,$=null,Z=null;function K(W,X){Z=J.requestAnimationFrame(K),$(W,X)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function u5(J){let Q=new WeakMap;function $(Y,G){let{array:N,usage:q}=Y,F=N.byteLength,O=J.createBuffer();J.bindBuffer(G,O),J.bufferData(G,N,q),Y.onUploadCallback();let V;if(N instanceof Float32Array)V=J.FLOAT;else if(typeof Float16Array!=="undefined"&&N instanceof Float16Array)V=J.HALF_FLOAT;else if(N instanceof Uint16Array)V=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)V=J.SHORT;else if(N instanceof Uint32Array)V=J.UNSIGNED_INT;else if(N instanceof Int32Array)V=J.INT;else if(N instanceof Int8Array)V=J.BYTE;else if(N instanceof Uint8Array)V=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)V=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:O,type:V,bytesPerElement:N.BYTES_PER_ELEMENT,version:Y.version,size:F}}function Z(Y,G,N){let{array:q,updateRanges:F}=G;if(J.bindBuffer(N,Y),F.length===0)J.bufferSubData(N,0,q);else{F.sort(K);let O=0;for(let V=1;V<F.length;V++){let M=F[O],E=F[V];if(E.start<=M.start+M.count+1)M.count=Math.max(M.count,E.start+E.count-M.start);else++O,F[O]=E}F.length=O+1;for(let V=0,M=F.length;V<M;V++){let E=F[V];J.bufferSubData(N,E.start*q.BYTES_PER_ELEMENT,q,E.start,E.count)}G.clearUpdateRanges()}G.onUploadCallback()}function K(Y,G){return Y.start-G.start}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function X(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let G=Q.get(Y);if(G)J.deleteBuffer(G.buffer),Q.delete(Y)}function U(Y,G){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let q=Q.get(Y);if(!q||q.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let N=Q.get(Y);if(N===void 0)Q.set(Y,$(Y,G));else if(N.version<Y.version){if(N.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(N.buffer,Y,G),N.version=Y.version}}return{get:W,remove:X,update:U}}var d5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l5=`#ifdef USE_ALPHAHASH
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
#endif`,c5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o5=`#ifdef USE_AOMAP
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
#endif`,a5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r5=`#ifdef USE_BATCHING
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
#endif`,t5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JU=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QU=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$U=`#ifdef USE_IRIDESCENCE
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
#endif`,ZU=`#ifdef USE_BUMPMAP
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
#endif`,KU=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WU=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XU=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UU=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,HU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,GU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,NU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qU=`#define PI 3.141592653589793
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
} // validated`,FU=`vec3 transformedNormal = objectNormal;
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
#endif`,DU=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,EU=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OU=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RU=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VU="gl_FragColor = linearToOutputTexel( gl_FragColor );",kU=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LU=`#ifdef USE_ENVMAP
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
#endif`,MU=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zU=`#ifdef USE_ENVMAP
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
#endif`,BU=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AU=`#ifdef USE_ENVMAP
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
#endif`,IU=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PU=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CU=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_U=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wU=`#ifdef USE_GRADIENTMAP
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
}`,TU=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,SU=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fU=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yU=`#ifdef USE_ANISOTROPY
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
#endif`,vU=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bU=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gU=`PhysicalMaterial material;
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
#endif`,pU=`uniform sampler2D dfgLUT;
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
}`,mU=`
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
#endif`,uU=`#if defined( RE_IndirectDiffuse )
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
#endif`,dU=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lU=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tU=`#if defined( USE_POINTS_UV )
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
#endif`,eU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$Y=`#if defined( USE_MORPHCOLORS )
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
#endif`,ZY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KY=`#ifdef USE_MORPHTARGETS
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
#endif`,WY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XY=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,UY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,NY=`#ifdef USE_NORMALMAP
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
#endif`,qY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,BY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CY=`float getShadowMask() {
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
}`,_Y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wY=`#ifdef USE_SKINNING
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
#endif`,TY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SY=`#ifdef USE_SKINNING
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
#endif`,jY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hY=`#ifdef USE_TRANSMISSION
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
#endif`,bY=`#ifdef USE_TRANSMISSION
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
#endif`,xY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uY=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dY=`uniform sampler2D t2D;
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
}`,lY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cY=`uniform float backgroundBlurriness;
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
}`,nY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iY=`#include <common>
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
}`,oY=`#if DEPTH_PACKING == 3200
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
}`,aY=`#define DISTANCE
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
}`,rY=`#define DISTANCE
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
}`,tY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eY=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JH=`uniform float scale;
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
}`,QH=`uniform vec3 diffuse;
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
}`,$H=`#include <common>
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
}`,ZH=`uniform vec3 diffuse;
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
}`,KH=`#define LAMBERT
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
}`,WH=`#define LAMBERT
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
}`,XH=`#define MATCAP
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
}`,UH=`#define MATCAP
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
}`,YH=`#define NORMAL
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
}`,HH=`#define NORMAL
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
}`,GH=`#define PHONG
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
}`,NH=`#define PHONG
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
}`,qH=`#define STANDARD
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
}`,FH=`#define STANDARD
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
}`,DH=`#define TOON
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
}`,EH=`#define TOON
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
}`,OH=`uniform float size;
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
}`,RH=`uniform vec3 diffuse;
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
}`,VH=`#include <common>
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
}`,kH=`uniform vec3 color;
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
}`,LH=`uniform float rotation;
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
}`,MH=`uniform vec3 diffuse;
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
}`,d0={alphahash_fragment:d5,alphahash_pars_fragment:l5,alphamap_fragment:c5,alphamap_pars_fragment:n5,alphatest_fragment:s5,alphatest_pars_fragment:i5,aomap_fragment:o5,aomap_pars_fragment:a5,batching_pars_vertex:r5,batching_vertex:t5,begin_vertex:e5,beginnormal_vertex:JU,bsdfs:QU,iridescence_fragment:$U,bumpmap_pars_fragment:ZU,clipping_planes_fragment:KU,clipping_planes_pars_fragment:WU,clipping_planes_pars_vertex:XU,clipping_planes_vertex:UU,color_fragment:YU,color_pars_fragment:HU,color_pars_vertex:GU,color_vertex:NU,common:qU,defaultnormal_vertex:FU,displacementmap_pars_vertex:DU,displacementmap_vertex:EU,emissivemap_fragment:OU,emissivemap_pars_fragment:RU,colorspace_fragment:VU,colorspace_pars_fragment:kU,envmap_fragment:LU,envmap_common_pars_fragment:MU,envmap_pars_fragment:zU,envmap_pars_vertex:BU,envmap_physical_pars_fragment:yU,envmap_vertex:AU,fog_vertex:IU,fog_pars_vertex:PU,fog_fragment:CU,fog_pars_fragment:_U,gradientmap_pars_fragment:wU,lightmap_pars_fragment:TU,lights_lambert_fragment:SU,lights_lambert_pars_fragment:jU,lights_pars_begin:fU,lights_toon_fragment:vU,lights_toon_pars_fragment:hU,lights_phong_fragment:bU,lights_phong_pars_fragment:xU,lights_physical_fragment:gU,lights_physical_pars_fragment:pU,lights_fragment_begin:mU,lights_fragment_maps:uU,lights_fragment_end:dU,lightprobes_pars_fragment:lU,logdepthbuf_fragment:cU,logdepthbuf_pars_fragment:nU,logdepthbuf_pars_vertex:sU,logdepthbuf_vertex:iU,map_fragment:oU,map_pars_fragment:aU,map_particle_fragment:rU,map_particle_pars_fragment:tU,metalnessmap_fragment:eU,metalnessmap_pars_fragment:JY,morphinstance_vertex:QY,morphcolor_vertex:$Y,morphnormal_vertex:ZY,morphtarget_pars_vertex:KY,morphtarget_vertex:WY,normal_fragment_begin:XY,normal_fragment_maps:UY,normal_pars_fragment:YY,normal_pars_vertex:HY,normal_vertex:GY,normalmap_pars_fragment:NY,clearcoat_normal_fragment_begin:qY,clearcoat_normal_fragment_maps:FY,clearcoat_pars_fragment:DY,iridescence_pars_fragment:EY,opaque_fragment:OY,packing:RY,premultiplied_alpha_fragment:VY,project_vertex:kY,dithering_fragment:LY,dithering_pars_fragment:MY,roughnessmap_fragment:zY,roughnessmap_pars_fragment:BY,shadowmap_pars_fragment:AY,shadowmap_pars_vertex:IY,shadowmap_vertex:PY,shadowmask_pars_fragment:CY,skinbase_vertex:_Y,skinning_pars_vertex:wY,skinning_vertex:TY,skinnormal_vertex:SY,specularmap_fragment:jY,specularmap_pars_fragment:fY,tonemapping_fragment:yY,tonemapping_pars_fragment:vY,transmission_fragment:hY,transmission_pars_fragment:bY,uv_pars_fragment:xY,uv_pars_vertex:gY,uv_vertex:pY,worldpos_vertex:mY,background_vert:uY,background_frag:dY,backgroundCube_vert:lY,backgroundCube_frag:cY,cube_vert:nY,cube_frag:sY,depth_vert:iY,depth_frag:oY,distance_vert:aY,distance_frag:rY,equirect_vert:tY,equirect_frag:eY,linedashed_vert:JH,linedashed_frag:QH,meshbasic_vert:$H,meshbasic_frag:ZH,meshlambert_vert:KH,meshlambert_frag:WH,meshmatcap_vert:XH,meshmatcap_frag:UH,meshnormal_vert:YH,meshnormal_frag:HH,meshphong_vert:GH,meshphong_frag:NH,meshphysical_vert:qH,meshphysical_frag:FH,meshtoon_vert:DH,meshtoon_frag:EH,points_vert:OH,points_frag:RH,shadow_vert:VH,shadow_frag:kH,sprite_vert:LH,sprite_frag:MH};class QQ extends O6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new xJ(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new J8(5,5,5),K=new Q9({name:"CubemapFromEquirect",uniforms:h9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:c8,blending:P9});K.uniforms.tEquirect.value=Q;let W=new K0(Z,K),X=Q.minFilter;if(Q.minFilter===H7)Q.minFilter=D6;return new l7(1,10,this).update(J,W),Q.minFilter=X,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}class VZ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new l7(1,10,null),this._boxMesh=new K0(new J8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===C9||J.mapping===G9){if(this._cubemapMaterial===null)this._cubemapMaterial=wW(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=_W(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=wW(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=_W(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function eJ(J,Q,$){return new QQ(J,{minFilter:H7,generateMipmaps:Q,type:b6,colorSpace:b$,depthBuffer:$})}function F7(J,Q,$){return new Q9({name:J,uniforms:Q,vertexShader:d0.cube_vert,fragmentShader:$,side:c8,blending:P9,depthTest:!1,depthWrite:!1})}function _W(J){return F7(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wW(J){return F7(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zH=256,TW=256,BH=512;class aW{constructor(J){this._cubeMapGenerator=new VZ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,W=Math.min(Math.max(v7(6/K),16),zH),X=Math.min(2*W,TW),U=2/X,Y=2/W,G=Math.max(Math.sqrt(Math.max(K*K-Y*Y/3-U*U/6,0)),0.25*Y);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=eJ(W,!1,!1),$.texture.minFilter=D6;let N=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=AH();let q=this._blurMaterial.uniforms;return q.envMap.value=N.texture,q.falloff.value=-0.5/(G*G),q.level.value=Math.log2(N.width/X),q.sourceSize.value=X,q.radius.value=W>16?Math.ceil(4*G/U):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===C9||J.mapping===G9?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(v7(Z),TW),BH);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=eJ(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function AH(){return F7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var O0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new g0},alphaMap:{value:null},alphaMapTransform:{value:new g0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new g0}},envmap:{envMap:{value:null},envMapRotation:{value:new g0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new g0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new g0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new g0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new g0},normalScale:{value:new _0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new g0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new g0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new g0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new g0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new g0},alphaTest:{value:0},uvTransform:{value:new g0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new _0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new g0},alphaMap:{value:null},alphaMapTransform:{value:new g0},alphaTest:{value:0}}},p6={basic:{uniforms:s8([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.fog]),vertexShader:d0.meshbasic_vert,fragmentShader:d0.meshbasic_frag},lambert:{uniforms:s8([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new i0(0)},envMapIntensity:{value:1}}]),vertexShader:d0.meshlambert_vert,fragmentShader:d0.meshlambert_frag},phong:{uniforms:s8([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:d0.meshphong_vert,fragmentShader:d0.meshphong_frag},standard:{uniforms:s8([O0.common,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.roughnessmap,O0.metalnessmap,O0.fog,O0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:d0.meshphysical_vert,fragmentShader:d0.meshphysical_frag},toon:{uniforms:s8([O0.common,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.gradientmap,O0.fog,O0.lights,{emissive:{value:new i0(0)}}]),vertexShader:d0.meshtoon_vert,fragmentShader:d0.meshtoon_frag},matcap:{uniforms:s8([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,{matcap:{value:null}}]),vertexShader:d0.meshmatcap_vert,fragmentShader:d0.meshmatcap_frag},points:{uniforms:s8([O0.points,O0.fog]),vertexShader:d0.points_vert,fragmentShader:d0.points_frag},dashed:{uniforms:s8([O0.common,O0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:d0.linedashed_vert,fragmentShader:d0.linedashed_frag},depth:{uniforms:s8([O0.common,O0.displacementmap]),vertexShader:d0.depth_vert,fragmentShader:d0.depth_frag},normal:{uniforms:s8([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,{opacity:{value:1}}]),vertexShader:d0.meshnormal_vert,fragmentShader:d0.meshnormal_frag},sprite:{uniforms:s8([O0.sprite,O0.fog]),vertexShader:d0.sprite_vert,fragmentShader:d0.sprite_frag},background:{uniforms:{uvTransform:{value:new g0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:d0.background_vert,fragmentShader:d0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new g0}},vertexShader:d0.backgroundCube_vert,fragmentShader:d0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:d0.cube_vert,fragmentShader:d0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:d0.equirect_vert,fragmentShader:d0.equirect_frag},distance:{uniforms:s8([O0.common,O0.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:d0.distance_vert,fragmentShader:d0.distance_frag},shadow:{uniforms:s8([O0.lights,O0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:d0.shadow_vert,fragmentShader:d0.shadow_frag}};p6.physical={uniforms:s8([p6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new g0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new g0},clearcoatNormalScale:{value:new _0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new g0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new g0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new g0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new g0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new g0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new g0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new g0},transmissionSamplerSize:{value:new _0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new g0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new g0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new g0},anisotropyVector:{value:new _0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new g0}}]),vertexShader:d0.meshphysical_vert,fragmentShader:d0.meshphysical_frag};var rJ={r:0,b:0,g:0},IH=new V8,rW=new g0;rW.set(-1,0,0,0,1,0,0,0,1);function PH(J,Q,$,Z,K,W){let X=new i0(0),U=K===!0?0:1,Y,G,N=null,q=0,F=null,O=new WeakMap,V=null;function M(_){let C=_.isScene===!0?_.background:null;if(C&&C.isTexture){let H=C.mapping;if((H===C9||H===G9||H===S7||H===j7)&&_.backgroundBlurriness>0&&C.isPMREMTexture===!1)C=E(_);else C=Q.get(C)}return C}function E(_){let C=_.background,H=O.get(_);if(H===void 0)H={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){H.texture.removeEventListener("dispose",H.onTextureDispose),H.texture=null,H.renderTarget.dispose(),H.renderTarget=null}},O.set(_,H);let R=_.backgroundBlurriness;if(H.texture!==C||H.version!==C.pmremVersion||H.blurriness!==R){let B=C.image;if(!(B&&(C.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;if(V===null)V=new aW(J);if(H.renderTarget=V.fromTexture(C,R,H.renderTarget),H.texture!==C){if(H.texture!==null)H.texture.removeEventListener("dispose",H.onTextureDispose);C.addEventListener("dispose",H.onTextureDispose),H.texture=C}H.version=C.pmremVersion,H.blurriness=R}return H.renderTarget.texture}function D(_){let C=!1,H=M(_);if(H===null)P(X,U);else if(H&&H.isColor)P(H,1),C=!0;let R=J.xr.getEnvironmentBlendMode();if(R==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(R==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||C)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function z(_,C){let H=M(C);if(H&&H.isCubeTexture){if(G===void 0)G=new K0(new J8(1,1,1),new Q9({name:"BackgroundCubeMaterial",uniforms:h9(p6.backgroundCube.uniforms),vertexShader:p6.backgroundCube.vertexShader,fragmentShader:p6.backgroundCube.fragmentShader,side:c8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(R,B,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(G);if(G.material.uniforms.envMap.value=H,G.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(IH.makeRotationFromEuler(C.backgroundRotation)).transpose(),H.isRenderTargetTexture===!1)G.material.uniforms.backgroundRotation.value.premultiply(rW);if(G.material.toneMapped=a0.getTransfer(H.colorSpace)!==q8,N!==H||q!==H.version||F!==J.toneMapping)G.material.needsUpdate=!0,N=H,q=H.version,F=J.toneMapping;G.layers.enableAll(),_.unshift(G,G.geometry,G.material,0,0,null)}else if(H&&H.isTexture){if(Y===void 0)Y=new K0(new V6(2,2),new Q9({name:"BackgroundMaterial",uniforms:h9(p6.background.uniforms),vertexShader:p6.background.vertexShader,fragmentShader:p6.background.fragmentShader,side:X7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(Y);if(Y.material.uniforms.t2D.value=H,Y.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,Y.material.toneMapped=a0.getTransfer(H.colorSpace)!==q8,H.matrixAutoUpdate===!0)H.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(H.matrix),N!==H||q!==H.version||F!==J.toneMapping)Y.material.needsUpdate=!0,N=H,q=H.version,F=J.toneMapping;Y.layers.enableAll(),_.unshift(Y,Y.geometry,Y.material,0,0,null)}}function P(_,C){_.getRGB(rJ,r$(J)),$.buffers.color.setClear(rJ.r,rJ.g,rJ.b,C,W)}function A(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(O=new WeakMap,V!==null)V.dispose(),V=null}return{getClearColor:function(){return X},setClearColor:function(_,C=1){X.set(_),U=C,P(X,U)},getClearAlpha:function(){return U},setClearAlpha:function(_){U=_,P(X,U)},render:D,addToRenderList:z,dispose:A}}function CH(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=F(null),W=K,X=!1;function U(w,y,f,T,b){let u=!1,g=q(w,T,f,y);if(W!==g)W=g,G(W.object);if(u=O(w,T,f,b),u)V(w,T,f,b);if(b!==null)Q.update(b,J.ELEMENT_ARRAY_BUFFER);if(u||X){if(X=!1,A(w,y,f,T),b!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(b).buffer)}}function Y(){return J.createVertexArray()}function G(w){return J.bindVertexArray(w)}function N(w){return J.deleteVertexArray(w)}function q(w,y,f,T){let b=T.wireframe===!0,u=Z[y.id];if(u===void 0)u={},Z[y.id]=u;let g=w.isInstancedMesh===!0?w.id:0,e=u[g];if(e===void 0)e={},u[g]=e;let c=e[f.id];if(c===void 0)c={},e[f.id]=c;let t=c[b];if(t===void 0)t=F(Y()),c[b]=t;return t}function F(w){let y=[],f=[],T=[];for(let b=0;b<$;b++)y[b]=0,f[b]=0,T[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:f,attributeDivisors:T,object:w,attributes:{},index:null}}function O(w,y,f,T){let b=W.attributes,u=y.attributes,g=0,e=f.getAttributes();for(let c in e)if(e[c].location>=0){let L0=b[c],V0=u[c];if(V0===void 0){if(c==="instanceMatrix"&&w.instanceMatrix)V0=w.instanceMatrix;if(c==="instanceColor"&&w.instanceColor)V0=w.instanceColor}if(L0===void 0)return!0;if(L0.attribute!==V0)return!0;if(V0&&L0.data!==V0.data)return!0;g++}if(W.attributesNum!==g)return!0;if(W.index!==T)return!0;return!1}function V(w,y,f,T){let b={},u=y.attributes,g=0,e=f.getAttributes();for(let c in e)if(e[c].location>=0){let L0=u[c];if(L0===void 0){if(c==="instanceMatrix"&&w.instanceMatrix)L0=w.instanceMatrix;if(c==="instanceColor"&&w.instanceColor)L0=w.instanceColor}let V0={};if(V0.attribute=L0,L0&&L0.data)V0.data=L0.data;b[c]=V0,g++}W.attributes=b,W.attributesNum=g,W.index=T}function M(){let w=W.newAttributes;for(let y=0,f=w.length;y<f;y++)w[y]=0}function E(w){D(w,0)}function D(w,y){let{newAttributes:f,enabledAttributes:T,attributeDivisors:b}=W;if(f[w]=1,T[w]===0)J.enableVertexAttribArray(w),T[w]=1;if(b[w]!==y)J.vertexAttribDivisor(w,y),b[w]=y}function z(){let{newAttributes:w,enabledAttributes:y}=W;for(let f=0,T=y.length;f<T;f++)if(y[f]!==w[f])J.disableVertexAttribArray(f),y[f]=0}function P(w,y,f,T,b,u,g){if(g===!0)J.vertexAttribIPointer(w,y,f,b,u);else J.vertexAttribPointer(w,y,f,T,b,u)}function A(w,y,f,T){M();let b=T.attributes,u=f.getAttributes(),g=y.defaultAttributeValues;for(let e in u){let c=u[e];if(c.location>=0){let t=b[e];if(t===void 0){if(e==="instanceMatrix"&&w.instanceMatrix)t=w.instanceMatrix;if(e==="instanceColor"&&w.instanceColor)t=w.instanceColor}if(t!==void 0){let{normalized:L0,itemSize:V0}=t,J0=Q.get(t);if(J0===void 0)continue;let{buffer:W0,type:A0,bytesPerElement:S0}=J0,j0=A0===J.INT||A0===J.UNSIGNED_INT||t.gpuType===J$;if(t.isInterleavedBufferAttribute){let I0=t.data,U8=I0.isInterleavedBuffer===!0?I0.stride:I0.itemSize,n0=t.offset;if(I0.isInstancedInterleavedBuffer||I0.isInstancedBufferAttribute){for(let m0=0;m0<c.locationSize;m0++)D(c.location+m0,I0.meshPerAttribute);if(w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=I0.meshPerAttribute*I0.count}else for(let m0=0;m0<c.locationSize;m0++)E(c.location+m0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let m0=0;m0<c.locationSize;m0++)P(c.location+m0,V0/c.locationSize,A0,L0,U8*S0,(n0+V0/c.locationSize*m0)*S0,j0)}else{if(t.isInstancedBufferAttribute){for(let I0=0;I0<c.locationSize;I0++)D(c.location+I0,t.meshPerAttribute);if(w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=t.meshPerAttribute*t.count}else for(let I0=0;I0<c.locationSize;I0++)E(c.location+I0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let I0=0;I0<c.locationSize;I0++)P(c.location+I0,V0/c.locationSize,A0,L0,V0*S0,V0/c.locationSize*I0*S0,j0)}}else if(g!==void 0){let L0=g[e];if(L0!==void 0)switch(L0.length){case 2:J.vertexAttrib2fv(c.location,L0);break;case 3:J.vertexAttrib3fv(c.location,L0);break;case 4:J.vertexAttrib4fv(c.location,L0);break;default:J.vertexAttrib1fv(c.location,L0)}}}}z()}function _(){B();for(let w in Z){let y=Z[w];for(let f in y){let T=y[f];for(let b in T){let u=T[b];for(let g in u)N(u[g].object),delete u[g];delete T[b]}}delete Z[w]}}function C(w){if(Z[w.id]===void 0)return;let y=Z[w.id];for(let f in y){let T=y[f];for(let b in T){let u=T[b];for(let g in u)N(u[g].object),delete u[g];delete T[b]}}delete Z[w.id]}function H(w){for(let y in Z){let f=Z[y];for(let T in f){let b=f[T];if(b[w.id]===void 0)continue;let u=b[w.id];for(let g in u)N(u[g].object),delete u[g];delete b[w.id]}}}function R(w){for(let y in Z){let f=Z[y],T=w.isInstancedMesh===!0?w.id:0,b=f[T];if(b===void 0)continue;for(let u in b){let g=b[u];for(let e in g)N(g[e].object),delete g[e];delete b[u]}if(delete f[T],Object.keys(f).length===0)delete Z[y]}}function B(){if(j(),X=!0,W===K)return;W=K,G(W.object)}function j(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:U,reset:B,resetDefaultState:j,dispose:_,releaseStatesOfGeometry:C,releaseStatesOfObject:R,releaseStatesOfProgram:H,initAttributes:M,enableAttribute:E,disableUnusedAttributes:z}}function _H(J,Q,$){let Z;function K(Y){Z=Y}function W(Y,G){J.drawArrays(Z,Y,G),$.update(G,Z,1)}function X(Y,G,N){if(N===0)return;J.drawArraysInstanced(Z,Y,G,N),$.update(G,Z,N)}function U(Y,G,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,Y,0,G,0,N);let F=0;for(let O=0;O<N;O++)F+=G[O];$.update(F,Z,1)}this.setMode=K,this.render=W,this.renderInstances=X,this.renderMultiDraw=U}function wH(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let H=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function X(H){if(H!==e6&&Z.convert(H)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(H){let R=H===b6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(H!==T6&&H!==h6&&!R&&Z.convert(H)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(H){if(H==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";H="mediump"}if(H==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let G=$.precision!==void 0?$.precision:"highp",N=Y(G);if(N!==G)v0("WebGLRenderer:",G,"not supported, using",N,"instead."),G=N;let q=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),F=$.logarithmicDepthBuffer===!0&&q===!1;if($.reversedDepthBuffer===!0&&q===!1)v0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&q===!0)v0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),P=J.getParameter(J.MAX_VARYING_VECTORS),A=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),C=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:Y,textureFormatReadable:X,textureTypeReadable:U,precision:G,logarithmicDepthBuffer:F,reversedDepthBuffer:q,maxTextures:O,maxVertexTextures:V,maxTextureSize:M,maxCubemapSize:E,maxAttributes:D,maxVertexUniforms:z,maxVaryings:P,maxFragmentUniforms:A,maxSamples:_,samples:C}}function TH(J){let Q=this,$=null,Z=0,K=!1,W=!1,X=new F6,U=new g0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(q,F){let O=q.length!==0||F||Z!==0||K;return K=F,Z=q.length,O},this.beginShadows=function(){W=!0,N(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(q,F){$=N(q,F,0)},this.setState=function(q,F,O){let{clippingPlanes:V,clipIntersection:M,clipShadows:E}=q,D=J.get(q);if(!K||V===null||V.length===0||W&&!E)if(W)N(null);else G();else{let z=W?0:Z,P=z*4,A=D.clippingState||null;Y.value=A,A=N(V,F,P,O);for(let _=0;_!==P;++_)A[_]=$[_];D.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=z}};function G(){if(Y.value!==$)Y.value=$,Y.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(q,F,O,V){let M=q!==null?q.length:0,E=null;if(M!==0){if(E=Y.value,V!==!0||E===null){let D=O+M*4,z=F.matrixWorldInverse;if(U.getNormalMatrix(z),E===null||E.length<D)E=new Float32Array(D);for(let P=0,A=O;P!==M;++P,A+=4)X.copy(q[P]).applyMatrix4(z,U),X.normal.toArray(E,A),E[A+3]=X.constant}Y.value=E,Y.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,E}}var SW=256,SH=3,jH=20,tW=256,eW=16,fH=3,yH=new v,vH=new i0;class JQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new VZ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:X=yH}=K,U=this._renderer;this._setSize(W);let Y=this._allocateTarget(),G=this._getSourceTarget(!0);if(Q>0)G.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:q,autoClearDepth:F,autoClearStencil:O}=U,V=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,V===null)J.background=U.getClearColor(vH);let M=new l7($,Z,G);if(M.position.copy(X),M.update(U,J),U.autoClear=N,U.autoClearColor=q,U.autoClearDepth=F,U.autoClearStencil=O,J.background=V,Q>0)G.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(SW,v7(J))}_fromTexture(J,Q){if(J.mapping===C9||J.mapping===G9)this._setSize(J.image.length===0?SW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=eJ(J,!1,!1),$=Math.log2(J)-SH;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=eJ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=hH(),this._integrationMaterial=bH();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/eW);for(let W=0;W<=$;W++){let X=JQ.lodToRoughness(W,$);if(W>$-fH)K.roughness.value=X,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let U=X>0?Math.log2(Q)+0.5*Math.log2(6/(tW*Math.pow(X,4)))+0.5:0;Z.roughness.value=X,Z.lodBias.value=U,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=xH();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function hH(){return F7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tW}u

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
	`)}function bH(){return F7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eW}},`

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
	`)}function xH(){return F7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jH}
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
	`)}function gH(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(F,O=!1){if(F===null||F===void 0)return null;if(O)return X(F);return W(F)}function W(F){if(F&&F.isTexture){let O=F.mapping;if(O===S7||O===j7)if(Q.has(F)){let V=Q.get(F).texture;return U(V,F.mapping)}else{let V=F.image;if(V&&V.height>0){let M=new QQ(V.height);return M.fromEquirectangularTexture(J,F),Q.set(F,M),F.addEventListener("dispose",G),U(M.texture,F.mapping)}else return null}}return F}function X(F){if(F&&F.isTexture&&F.isPMREMTexture!==!0){let O=F.mapping,V=O===S7||O===j7,M=O===C9||O===G9;if(V||M){let E=$.get(F),D=E!==void 0?E.texture.pmremVersion:0;if(F.isRenderTargetTexture&&F.pmremVersion!==D){if(Z===null)Z=new JQ(J);return E=V?Z.fromEquirectangular(F,E):Z.fromCubemap(F,E),E.texture.pmremVersion=F.pmremVersion,$.set(F,E),E.texture}else if(E!==void 0)return E.texture;else{let z=F.image;if(V&&z&&z.height>0||M&&z&&Y(z)){if(Z===null)Z=new JQ(J);return E=V?Z.fromEquirectangular(F):Z.fromCubemap(F),E.texture.pmremVersion=F.pmremVersion,$.set(F,E),F.addEventListener("dispose",N),E.texture}else return null}}}return F}function U(F,O){if(O===S7)F.mapping=C9;else if(O===j7)F.mapping=G9;return F}function Y(F){let O=0,V=6;for(let M=0;M<V;M++)if(F[M]!==void 0)O++;return O===V}function G(F){let O=F.target;O.removeEventListener("dispose",G);let V=Q.get(O);if(V!==void 0)Q.delete(O),V.dispose()}function N(F){let O=F.target;O.removeEventListener("dispose",N);let V=$.get(O);if(V!==void 0)$.delete(O),V.dispose()}function q(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:q}}function pH(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)y6("WebGLRenderer: "+Z+" extension not supported.");return K}}}function mH(J,Q,$,Z){let K={},W=new WeakMap,X=new FinalizationRegistry((V)=>delete K[V]);function U(V){Y(V.target)}function Y(V){if(V.index!==null)Q.remove(V.index);for(let E in V.attributes)Q.remove(V.attributes[E]);V.removeEventListener("dispose",U),delete K[V.id],X.unregister(V);let M=W.get(V);if(M)Q.remove(M),W.delete(V);if(Z.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function G(V,M){if(K[M.id]!==void 0)return M;return M.addEventListener("dispose",U),K[M.id]=new WeakRef(M),X.register(M,M.id,M),$.memory.geometries++,M}function N(V){let M=V.attributes;for(let E in M)Q.update(M[E],J.ARRAY_BUFFER)}function q(V){let M=V.index,E=V.attributes.position,D=0;if(E===void 0)return;let z=M!==null?M.count:E.count-1,A=new(E.count>=65535?hJ:vJ)(Math.ceil(z/3)*6,1),_=A.array;if(M!==null){let H=M.array;D=M.version;for(let R=0,B=0;R<z;R+=3){let j=H[R+0],w=H[R+1],y=H[R+2];_[B++]=j,_[B++]=w,_[B++]=w,_[B++]=y,_[B++]=y,_[B++]=j}}else{D=E.version;for(let H=0,R=0;H<z;H+=3){let B=H+0,j=H+1,w=H+2;_[R++]=B,_[R++]=j,_[R++]=j,_[R++]=w,_[R++]=w,_[R++]=B}}A.version=D;let C=W.get(V);if(C)Q.remove(C);W.set(V,A)}function F(V){let M=W.get(V);if(M){let E=V.index;if(E!==null){if(M.version<E.version)q(V)}}else q(V);return W.get(V)}function O(){for(let V in K){let M=K[V].deref();if(M!==void 0)Y(M)}}return{get:G,update:N,getWireframeAttribute:F,dispose:O}}function uH(J,Q,$){let Z;function K(q){Z=q}let W,X;function U(q){W=q.type,X=q.bytesPerElement}function Y(q,F){J.drawElements(Z,F,W,q*X),$.update(F,Z,1)}function G(q,F,O){if(O===0)return;J.drawElementsInstanced(Z,F,W,q*X,O),$.update(F,Z,O)}function N(q,F,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,F,0,W,q,0,O);let M=0;for(let E=0;E<O;E++)M+=F[E];$.update(M,Z,1)}this.setMode=K,this.setIndex=U,this.render=Y,this.renderInstances=G,this.renderMultiDraw=N}function dH(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,X,U){switch($.calls++,X){case J.TRIANGLES:$.triangles+=U*(W/3);break;case J.LINES:$.lines+=U*(W/2);break;case J.LINE_STRIP:$.lines+=U*(W-1);break;case J.LINE_LOOP:$.lines+=U*W;break;case J.POINTS:$.points+=U*W;break;default:y0("WebGLInfo: Unknown draw mode:",X);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function lH(J,Q,$){let Z=new WeakMap,K=new k8;function W(X,U,Y){let G=X.morphTargetInfluences,N=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,q=N!==void 0?N.length:0,F=Z.get(U);if(F===void 0||F.count!==q){let B=function(){H.dispose(),Z.delete(U),U.removeEventListener("dispose",B)};if(F!==void 0)F.texture.dispose();let O=U.morphAttributes.position!==void 0,V=U.morphAttributes.normal!==void 0,M=U.morphAttributes.color!==void 0,E=U.morphAttributes.position||[],D=U.morphAttributes.normal||[],z=U.morphAttributes.color||[],P=0;if(O===!0)P=1;if(V===!0)P=2;if(M===!0)P=3;let A=U.attributes.position.count*P,_=1;if(A>Q.maxTextureSize)_=Math.ceil(A/Q.maxTextureSize),A=Q.maxTextureSize;let C=new Float32Array(A*_*4*q),H=new fJ(C,A,_,q);H.type=h6,H.needsUpdate=!0;let R=P*4;for(let j=0;j<q;j++){let w=E[j],y=D[j],f=z[j],T=A*_*4*j;for(let b=0;b<w.count;b++){let u=b*R;if(O===!0)K.fromBufferAttribute(w,b),C[T+u+0]=K.x,C[T+u+1]=K.y,C[T+u+2]=K.z,C[T+u+3]=0;if(V===!0)K.fromBufferAttribute(y,b),C[T+u+4]=K.x,C[T+u+5]=K.y,C[T+u+6]=K.z,C[T+u+7]=0;if(M===!0)K.fromBufferAttribute(f,b),C[T+u+8]=K.x,C[T+u+9]=K.y,C[T+u+10]=K.z,C[T+u+11]=f.itemSize===4?K.w:1}}F={count:q,texture:H,size:new _0(A,_)},Z.set(U,F),U.addEventListener("dispose",B)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let O=0;for(let M=0;M<G.length;M++)O+=G[M];let V=U.morphTargetsRelative?1:1-O;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",V),Y.getUniforms().setValue(J,"morphTargetInfluences",G)}Y.getUniforms().setValue(J,"morphTargetsTexture",F.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",F.size)}return{update:W}}function cH(J,Q,$,Z,K){let W=new WeakMap;function X(G){let N=K.render.frame,q=G.geometry,F=Q.get(G,q);if(W.get(F)!==N)Q.update(F),W.set(F,N);if(G.isInstancedMesh){if(G.hasEventListener("dispose",Y)===!1)G.addEventListener("dispose",Y);if(W.get(G)!==N){if($.update(G.instanceMatrix,J.ARRAY_BUFFER),G.instanceColor!==null)$.update(G.instanceColor,J.ARRAY_BUFFER);W.set(G,N)}}if(G.isSkinnedMesh){let O=G.skeleton;if(W.get(O)!==N)O.update(),W.set(O,N)}return F}function U(){W=new WeakMap}function Y(G){let N=G.target;if(N.removeEventListener("dispose",Y),Z.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:X,dispose:U}}var nH={[sQ]:"LINEAR_TONE_MAPPING",[iQ]:"REINHARD_TONE_MAPPING",[oQ]:"CINEON_TONE_MAPPING",[T7]:"ACES_FILMIC_TONE_MAPPING",[rQ]:"AGX_TONE_MAPPING",[tQ]:"NEUTRAL_TONE_MAPPING",[aQ]:"CUSTOM_TONE_MAPPING"};function sH(J,Q,$,Z,K,W){let X=new O6(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,Y=null,G=null,N=new $6;N.setAttribute("position",new H8([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new H8([0,2,0,0,2,0],2));let q=new t$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),F=new K0(N,q),O=new sJ(-1,1,1,-1,0,1),V=null,M=null,E=!1,D,z=null,P=[],A=!1,_=performance.now();this.setSize=function(C,H){if(X.setSize(C,H),U!==null)U.setSize(C,H);if(Y!==null)Y.setSize(C,H);for(let R=0;R<P.length;R++){let B=P[R];if(B.setSize)B.setSize(C,H)}},this.setEffects=function(C){P=C,A=P.length>0&&P[0].isRenderPass===!0;let{width:H,height:R}=X;if(P.length>0&&U===null)U=new O6(H,R,{type:b6,depthBuffer:!1,stencilBuffer:!1}),Y=new O6(H,R,{type:b6,depthBuffer:!1,stencilBuffer:!1});let B=K===!0&&P.some((j)=>j.needsDepthTexture===!0);if(B!==(X.depthTexture!==null)){if(B===!0&&G===null){if(G=new q9(H,R),W===!0)G.format=J9,G.type=_9}X.dispose(),X.depthTexture=B?G:null,X.resolveDepthBuffer=B,X.storeMultisampledDepthBuffer=B}for(let j=0;j<P.length;j++){let w=P[j];if(w.setSize)w.setSize(H,R);if(B&&w.needsDepthTexture===!0&&w.setDepthTexture)w.setDepthTexture(G)}},this.begin=function(C,H){if(E)return!1;if(C.toneMapping===v6&&P.length===0)return!1;if(z=H,H!==null){let{width:R,height:B}=H;if(X.width!==R||X.height!==B)this.setSize(R,B)}if(A===!1)C.setRenderTarget(X);return D=C.toneMapping,C.toneMapping=v6,!0},this.hasRenderPass=function(){return A},this.end=function(C){C.toneMapping=D,E=!0;let H=performance.now(),R=(H-_)/1000;_=H;let B=X,j=U;for(let w=0;w<P.length;w++){let y=P[w];if(y.enabled===!1)continue;if(y.render(C,j,B,R),y.needsSwap!==!1)B=j,j=j===U?Y:U}if(V!==C.outputColorSpace||M!==C.toneMapping){if(V=C.outputColorSpace,M=C.toneMapping,q.defines={},a0.getTransfer(V)===q8)q.defines.SRGB_TRANSFER="";let w=nH[M];if(w)q.defines[w]="";q.needsUpdate=!0}q.uniforms.tDiffuse.value=B.texture,C.setRenderTarget(z),C.render(F,O),z=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){if(X.dispose(),U!==null)U.dispose();if(Y!==null)Y.dispose();if(G!==null)G.dispose();N.dispose(),q.dispose()}}var JX=new x8,QX=new q9(1,1),$X=new pJ(1),ZX=new fJ,KX=new o$,WX=new xJ,jW=[],fW=[],yW=new Float32Array(16),vW=new Float32Array(9),hW=new Float32Array(4);function D7(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=jW[K];if(W===void 0)W=new Float32Array(K),jW[K]=W;if(Q!==0){Z.toArray(W,0);for(let X=1,U=0;X!==Q;++X)U+=$,J[X].toArray(W,U)}return W}function T8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function S8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function $Q(J,Q){let $=fW[Q];if($===void 0)$=new Int32Array(Q),fW[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function iH(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function oH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(T8($,Q))return;J.uniform2fv(this.addr,Q),S8($,Q)}}function aH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(T8($,Q))return;J.uniform3fv(this.addr,Q),S8($,Q)}}function rH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(T8($,Q))return;J.uniform4fv(this.addr,Q),S8($,Q)}}function tH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(T8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),S8($,Q)}else{if(T8($,Z))return;hW.set(Z),J.uniformMatrix2fv(this.addr,!1,hW),S8($,Z)}}function eH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(T8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),S8($,Q)}else{if(T8($,Z))return;vW.set(Z),J.uniformMatrix3fv(this.addr,!1,vW),S8($,Z)}}function J1(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(T8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),S8($,Q)}else{if(T8($,Z))return;yW.set(Z),J.uniformMatrix4fv(this.addr,!1,yW),S8($,Z)}}function Q1(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function $1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(T8($,Q))return;J.uniform2iv(this.addr,Q),S8($,Q)}}function Z1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(T8($,Q))return;J.uniform3iv(this.addr,Q),S8($,Q)}}function K1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(T8($,Q))return;J.uniform4iv(this.addr,Q),S8($,Q)}}function W1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function X1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(T8($,Q))return;J.uniform2uiv(this.addr,Q),S8($,Q)}}function U1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(T8($,Q))return;J.uniform3uiv(this.addr,Q),S8($,Q)}}function Y1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(T8($,Q))return;J.uniform4uiv(this.addr,Q),S8($,Q)}}function ZQ(J){if(J.version===0)J.compareFunction=m$,J.needsUpdate=!0;return J}function H1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=ZQ(QX);else W=JX;$.setTexture2D(Q||W,K)}function G1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||KX,K)}function N1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=ZQ($X);else W=WX;$.setTextureCube(Q||W,K)}function q1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||ZX,K)}function F1(J){switch(J){case 5126:return iH;case 35664:return oH;case 35665:return aH;case 35666:return rH;case 35674:return tH;case 35675:return eH;case 35676:return J1;case 5124:case 35670:return Q1;case 35667:case 35671:return $1;case 35668:case 35672:return Z1;case 35669:case 35673:return K1;case 5125:return W1;case 36294:return X1;case 36295:return U1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return q1}}function D1(J,Q){J.uniform1fv(this.addr,Q)}function E1(J,Q){let $=D7(Q,this.size,2);J.uniform2fv(this.addr,$)}function O1(J,Q){let $=D7(Q,this.size,3);J.uniform3fv(this.addr,$)}function R1(J,Q){let $=D7(Q,this.size,4);J.uniform4fv(this.addr,$)}function V1(J,Q){let $=D7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function k1(J,Q){let $=D7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function L1(J,Q){let $=D7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function M1(J,Q){J.uniform1iv(this.addr,Q)}function z1(J,Q){J.uniform2iv(this.addr,Q)}function B1(J,Q){J.uniform3iv(this.addr,Q)}function A1(J,Q){J.uniform4iv(this.addr,Q)}function I1(J,Q){J.uniform1uiv(this.addr,Q)}function P1(J,Q){J.uniform2uiv(this.addr,Q)}function C1(J,Q){J.uniform3uiv(this.addr,Q)}function _1(J,Q){J.uniform4uiv(this.addr,Q)}function w1(J,Q,$){let Z=this.cache,K=Q.length,W=$Q($,K);if(!T8(Z,W))J.uniform1iv(this.addr,W),S8(Z,W);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=ZQ(QX);else X=JX;for(let U=0;U!==K;++U)$.setTexture2D(Q[U]||X,W[U])}function T1(J,Q,$){let Z=this.cache,K=Q.length,W=$Q($,K);if(!T8(Z,W))J.uniform1iv(this.addr,W),S8(Z,W);for(let X=0;X!==K;++X)$.setTexture3D(Q[X]||KX,W[X])}function S1(J,Q,$){let Z=this.cache,K=Q.length,W=$Q($,K);if(!T8(Z,W))J.uniform1iv(this.addr,W),S8(Z,W);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=ZQ($X);else X=WX;for(let U=0;U!==K;++U)$.setTextureCube(Q[U]||X,W[U])}function j1(J,Q,$){let Z=this.cache,K=Q.length,W=$Q($,K);if(!T8(Z,W))J.uniform1iv(this.addr,W),S8(Z,W);for(let X=0;X!==K;++X)$.setTexture2DArray(Q[X]||ZX,W[X])}function f1(J){switch(J){case 5126:return D1;case 35664:return E1;case 35665:return O1;case 35666:return R1;case 35674:return V1;case 35675:return k1;case 35676:return L1;case 5124:case 35670:return M1;case 35667:case 35671:return z1;case 35668:case 35672:return B1;case 35669:case 35673:return A1;case 5125:return I1;case 36294:return P1;case 36295:return C1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return j1}}class XX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=F1(Q.type)}}class UX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=f1(Q.type)}}class YX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let X=Z[K];X.setValue(J,Q[X.id],$)}}}var EZ=/(\w+)(\])?(\[|\.)?/g;function bW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function y1(J,Q,$){let Z=J.name,K=Z.length;EZ.lastIndex=0;while(!0){let W=EZ.exec(Z),X=EZ.lastIndex,U=W[1],Y=W[2]==="]",G=W[3];if(Y)U=U|0;if(G===void 0||G==="["&&X+2===K){bW($,G===void 0?new XX(U,J,Q):new UX(U,J,Q));break}else{let q=$.map[U];if(q===void 0)q=new YX(U),bW($,q);$=q}}}class i7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let X=J.getActiveUniform(Q,W),U=J.getUniformLocation(Q,X.name);y1(X,U,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let X=Q[K],U=$[X.id];if(U.needsUpdate!==!1)X.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function xW(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var v1=37297,h1=0;function b1(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let X=K;X<W;X++){let U=X+1;Z.push(`${U===Q?">":" "} ${U}: ${$[X]}`)}return Z.join(`
`)}var gW=new g0;function x1(J){a0._getMatrix(gW,a0.workingColorSpace,J);let Q=`mat3( ${gW.elements.map(($)=>$.toFixed(4))} )`;switch(a0.getTransfer(J)){case x$:return[Q,"LinearTransferOETF"];case q8:return[Q,"sRGBTransferOETF"];default:return v0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function pW(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let X=/ERROR: 0:(\d+)/.exec(W);if(X){let U=parseInt(X[1]);return $.toUpperCase()+`

`+W+`

`+b1(J.getShaderSource(Q),U)}else return W}function g1(J,Q){let $=x1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p1={[sQ]:"Linear",[iQ]:"Reinhard",[oQ]:"Cineon",[T7]:"ACESFilmic",[rQ]:"AgX",[tQ]:"Neutral",[aQ]:"Custom"};function m1(J,Q){let $=p1[Q];if($===void 0)return v0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var tJ=new v;function u1(){a0.getLuminanceCoefficients(tJ);let J=tJ.x.toFixed(4),Q=tJ.y.toFixed(4),$=tJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function d1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(s7).join(`
`)}function l1(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function c1(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),X=W.name,U=1;if(W.type===J.FLOAT_MAT2)U=2;if(W.type===J.FLOAT_MAT3)U=3;if(W.type===J.FLOAT_MAT4)U=4;$[X]={type:W.type,location:J.getAttribLocation(Q,X),locationSize:U}}return $}function s7(J){return J!==""}function mW(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function uW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function RZ(J){return J.replace(n1,s1)}function s1(J,Q){let $=d0[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return RZ($)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dW(J){return J.replace(i1,o1)}function o1(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function lW(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var a1={[_7]:"SHADOWMAP_TYPE_PCF",[W7]:"SHADOWMAP_TYPE_VSM"};function r1(J){return a1[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t1={[G9]:"ENVMAP_MODE_REFRACTION"};function e1(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return t1[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var JG={[aK]:"ENVMAP_BLENDING_MULTIPLY",[rK]:"ENVMAP_BLENDING_MIX",[tK]:"ENVMAP_BLENDING_ADD"};function QG(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return JG[J.combine]||"ENVMAP_BLENDING_NONE"}function $G(J,Q,$,Z){let K=J.getContext(),W=$.defines,X=$.vertexShader,U=$.fragmentShader,Y=r1($),G=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=e1($),q=QG($),F=d1($),O=l1(W),V=K.createProgram(),M,E,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(s7).join(`
`),M.length>0)M+=`
`;if(E=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(s7).join(`
`),E.length>0)E+=`
`}else M=[lW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(s7).join(`
`),E=[lW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.envMap?"#define "+N:"",$.envMap?"#define "+q:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==v6?"#define TONE_MAPPING":"",$.toneMapping!==v6?d0.tonemapping_pars_fragment:"",$.toneMapping!==v6?m1("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",d0.colorspace_pars_fragment,g1("linearToOutputTexel",$.outputColorSpace),u1(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(s7).join(`
`);if(X=RZ(X),X=mW(X,$),X=uW(X,$),U=RZ(U),U=mW(U,$),U=uW(U,$),X=dW(X),U=dW(U),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,M=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,E=["#define varying in",$.glslVersion===u$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===u$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let z=D+M+X,P=D+E+U,A=xW(K,K.VERTEX_SHADER,z),_=xW(K,K.FRAGMENT_SHADER,P);if(K.attachShader(V,A),K.attachShader(V,_),$.index0AttributeName!==void 0)K.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function C(j){if(J.debug.checkShaderErrors){let w=K.getProgramInfoLog(V)||"",y=K.getShaderInfoLog(A)||"",f=K.getShaderInfoLog(_)||"",T=w.trim(),b=y.trim(),u=f.trim(),g=!0,e=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,V,A,_);else{let c=pW(K,A,"vertex"),t=pW(K,_,"fragment");y0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+T+`
`+c+`
`+t)}else if(T!=="")v0("WebGLProgram: Program Info Log:",T);else if(b===""||u==="")e=!1;if(e)j.diagnostics={runnable:g,programLog:T,vertexShader:{log:b,prefix:M},fragmentShader:{log:u,prefix:E}}}K.deleteShader(A),K.deleteShader(_),H=new i7(K,V),R=c1(K,V)}let H;this.getUniforms=function(){if(H===void 0)C(this);return H};let R;this.getAttributes=function(){if(R===void 0)C(this);return R};let B=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(B===!1)B=K.getProgramParameter(V,v1);return B},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=h1++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=A,this.fragmentShader=_,this}var ZG=0;class HX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new GX(J),Q.set(J,$);return $}}class GX{constructor(J){this.id=ZG++,this.code=J,this.usedTimes=0}}function KG(J){return J===T9||J===TJ||J===SJ}function WG(J,Q,$,Z,K,W){let X=new b7,U=new HX,Y=new Set,G=[],N=new Map,q=Z.logarithmicDepthBuffer,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(H){if(Y.add(H),H===0)return"uv";return`uv${H}`}function V(H,R,B,j,w,y){let f=j.fog,T=w.geometry,b=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?j.environment:null,u=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,g=Q.get(H.envMap||b,u),e=F[H.type],c=Z.precision;if(H.precision!==null){if(c=Z.getMaxPrecision(H.precision),c!==H.precision)v0("WebGLProgram.getParameters:",H.precision,"not supported, using",c,"instead.")}let t=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,L0=t!==void 0?t.length:0,V0=0;if(T.morphAttributes.position!==void 0)V0=1;if(T.morphAttributes.normal!==void 0)V0=2;if(T.morphAttributes.color!==void 0)V0=3;let J0,W0,A0,S0;if(e){let E0=p6[e];J0=E0.vertexShader,W0=E0.fragmentShader}else{J0=H.vertexShader,W0=H.fragmentShader;let E0=U.getVertexShaderStage(H),l0=U.getFragmentShaderStage(H);U.update(H,E0,l0),A0=E0.id,S0=l0.id}let j0=J.getRenderTarget(),I0=J.state.buffers.depth.getReversed(),U8=w.isInstancedMesh===!0,n0=w.isBatchedMesh===!0,m0=!!H.map,O8=!!H.matcap,Z8=!!g,B8=Z8&&g.isPMREMTexture===!0,I8=!!H.aoMap,h8=!!H.lightMap,z6=!!H.bumpMap&&H.wireframe===!1,A8=!!H.normalMap,b8=!!H.displacementMap,K6=!!H.emissiveMap,a8=!!H.metalnessMap,B6=!!H.roughnessMap,x=H.anisotropy>0,A6=H.clearcoat>0,G8=H.diffuseRoughness>0,f8=H.dispersion>0,F0=H.retroreflectivity>0,F8=H.iridescence>0,b0=H.sheen>0,p0=H.transmission>0,p8=x&&!!H.anisotropyMap,I=A6&&!!H.clearcoatMap,k=A6&&!!H.clearcoatNormalMap,p=A6&&!!H.clearcoatRoughnessMap,Z0=G8&&!!H.diffuseRoughnessMap,Q0=F8&&!!H.iridescenceMap,U0=F8&&!!H.iridescenceThicknessMap,G0=b0&&!!H.sheenColorMap,s=b0&&!!H.sheenRoughnessMap,a=!!H.specularMap,H0=!!H.specularColorMap,w0=!!H.specularIntensityMap,S=p0&&!!H.transmissionMap,i=p0&&!!H.thicknessMap,$0=!!H.gradientMap,X0=!!H.alphaMap,D0=H.alphaTest>0,R0=!!H.alphaHash,M0=!!H.extensions,Y0=v6;if(H.toneMapped){if(j0===null||j0.isXRRenderTarget===!0)Y0=J.toneMapping}let u0=B8?g.isCompressedCubeTexture?g.image[0].mipmaps:g.mipmaps:null,C0={shaderID:e,shaderType:H.type,shaderName:H.name,vertexShader:J0,fragmentShader:W0,defines:H.defines,customVertexShaderID:A0,customFragmentShaderID:S0,isRawShaderMaterial:H.isRawShaderMaterial===!0,glslVersion:H.glslVersion,precision:c,batching:n0,batchingColor:n0&&w._colorsTexture!==null,instancing:U8,instancingColor:U8&&w.instanceColor!==null,instancingMorph:U8&&w.morphTexture!==null,outputColorSpace:j0===null?J.outputColorSpace:j0.isXRRenderTarget===!0?j0.texture.colorSpace:a0.workingColorSpace,alphaToCoverage:!!H.alphaToCoverage,map:m0,matcap:O8,envMap:Z8,envMapMode:Z8&&g.mapping,envMapPMREM:B8,envMapMaxLod:B8?u0.length-1:null,envMapSize:B8?u0[0].width:null,aoMap:I8,lightMap:h8,bumpMap:z6,normalMap:A8,displacementMap:b8,emissiveMap:K6,normalMapObjectSpace:A8&&H.normalMapType===YW,normalMapTangentSpace:A8&&H.normalMapType===h$,packedNormalMap:A8&&H.normalMapType===h$&&KG(H.normalMap.format),metalnessMap:a8,roughnessMap:B6,anisotropy:x,anisotropyMap:p8,clearcoat:A6,clearcoatMap:I,clearcoatNormalMap:k,clearcoatRoughnessMap:p,diffuseRoughness:G8,diffuseRoughnessMap:Z0,dispersion:f8,retroreflection:F0,iridescence:F8,iridescenceMap:Q0,iridescenceThicknessMap:U0,sheen:b0,sheenColorMap:G0,sheenRoughnessMap:s,specularMap:a,specularColorMap:H0,specularIntensityMap:w0,transmission:p0,transmissionMap:S,thicknessMap:i,gradientMap:$0,opaque:H.transparent===!1&&H.blending===w7&&H.alphaToCoverage===!1,alphaMap:X0,alphaTest:D0,alphaHash:R0,combine:H.combine,mapUv:m0&&O(H.map.channel),aoMapUv:I8&&O(H.aoMap.channel),lightMapUv:h8&&O(H.lightMap.channel),bumpMapUv:z6&&O(H.bumpMap.channel),normalMapUv:A8&&O(H.normalMap.channel),displacementMapUv:b8&&O(H.displacementMap.channel),emissiveMapUv:K6&&O(H.emissiveMap.channel),metalnessMapUv:a8&&O(H.metalnessMap.channel),roughnessMapUv:B6&&O(H.roughnessMap.channel),anisotropyMapUv:p8&&O(H.anisotropyMap.channel),clearcoatMapUv:I&&O(H.clearcoatMap.channel),clearcoatNormalMapUv:k&&O(H.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:p&&O(H.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z0&&O(H.diffuseRoughnessMap.channel),iridescenceMapUv:Q0&&O(H.iridescenceMap.channel),iridescenceThicknessMapUv:U0&&O(H.iridescenceThicknessMap.channel),sheenColorMapUv:G0&&O(H.sheenColorMap.channel),sheenRoughnessMapUv:s&&O(H.sheenRoughnessMap.channel),specularMapUv:a&&O(H.specularMap.channel),specularColorMapUv:H0&&O(H.specularColorMap.channel),specularIntensityMapUv:w0&&O(H.specularIntensityMap.channel),transmissionMapUv:S&&O(H.transmissionMap.channel),thicknessMapUv:i&&O(H.thicknessMap.channel),alphaMapUv:X0&&O(H.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(A8||x),vertexNormals:!!T.attributes.normal,vertexColors:H.vertexColors,vertexAlphas:H.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!T.attributes.uv&&(m0||X0),fog:!!f,useFog:H.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:H.wireframe===!1&&(H.flatShading===!0||T.attributes.normal===void 0&&A8===!1&&(H.isMeshLambertMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isMeshPhysicalMaterial)),sizeAttenuation:H.sizeAttenuation===!0,logarithmicDepthBuffer:q,reversedDepthBuffer:I0,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:L0,morphTextureStride:V0,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:y.filter((E0)=>E0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:H.dithering,shadowMapEnabled:J.shadowMap.enabled&&B.length>0,shadowMapType:J.shadowMap.type,toneMapping:Y0,decodeVideoTexture:m0&&H.map.isVideoTexture===!0&&a0.getTransfer(H.map.colorSpace)===q8,decodeVideoTextureEmissive:K6&&H.emissiveMap.isVideoTexture===!0&&a0.getTransfer(H.emissiveMap.colorSpace)===q8,premultipliedAlpha:H.premultipliedAlpha,doubleSided:H.side===Q6,flipSided:H.side===c8,useDepthPacking:H.depthPacking>=0,depthPacking:H.depthPacking||0,index0AttributeName:H.index0AttributeName,extensionClipCullDistance:M0&&H.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(M0&&H.extensions.multiDraw===!0||n0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:H.customProgramCacheKey()};return C0.vertexUv1s=Y.has(1),C0.vertexUv2s=Y.has(2),C0.vertexUv3s=Y.has(3),Y.clear(),C0}function M(H){let R=[];if(H.shaderID)R.push(H.shaderID);else R.push(H.customVertexShaderID),R.push(H.customFragmentShaderID);if(H.defines!==void 0)for(let B in H.defines)R.push(B),R.push(H.defines[B]);if(H.isRawShaderMaterial===!1)E(R,H),D(R,H);return R.push(H.customProgramCacheKey),R.join()}function E(H,R){H.push(R.precision),H.push(R.outputColorSpace),H.push(R.envMapMode),H.push(R.envMapPMREM),H.push(R.envMapMaxLod),H.push(R.envMapSize),H.push(R.mapUv),H.push(R.alphaMapUv),H.push(R.lightMapUv),H.push(R.aoMapUv),H.push(R.bumpMapUv),H.push(R.normalMapUv),H.push(R.displacementMapUv),H.push(R.emissiveMapUv),H.push(R.metalnessMapUv),H.push(R.roughnessMapUv),H.push(R.anisotropyMapUv),H.push(R.clearcoatMapUv),H.push(R.clearcoatNormalMapUv),H.push(R.clearcoatRoughnessMapUv),H.push(R.diffuseRoughnessMapUv),H.push(R.iridescenceMapUv),H.push(R.iridescenceThicknessMapUv),H.push(R.sheenColorMapUv),H.push(R.sheenRoughnessMapUv),H.push(R.specularMapUv),H.push(R.specularColorMapUv),H.push(R.specularIntensityMapUv),H.push(R.transmissionMapUv),H.push(R.thicknessMapUv),H.push(R.combine),H.push(R.fogExp2),H.push(R.sizeAttenuation),H.push(R.morphTargetsCount),H.push(R.numSunLights),H.push(R.numDirLights),H.push(R.numPointLights),H.push(R.numSpotLights),H.push(R.numSpotLightMaps),H.push(R.numHemiLights),H.push(R.numRectAreaLights),H.push(R.numSunLightShadows),H.push(R.numDirLightShadows),H.push(R.numPointLightShadows),H.push(R.numSpotLightShadows),H.push(R.numSpotLightShadowsWithMaps),H.push(R.numLightProbeGrids),H.push(R.shadowMapType),H.push(R.toneMapping),H.push(R.numClippingPlanes),H.push(R.numClipIntersection),H.push(R.depthPacking)}function D(H,R){if(X.disableAll(),R.instancing)X.enable(0);if(R.instancingColor)X.enable(1);if(R.instancingMorph)X.enable(2);if(R.matcap)X.enable(3);if(R.envMap)X.enable(4);if(R.normalMapObjectSpace)X.enable(5);if(R.normalMapTangentSpace)X.enable(6);if(R.clearcoat)X.enable(7);if(R.iridescence)X.enable(8);if(R.alphaTest)X.enable(9);if(R.vertexColors)X.enable(10);if(R.vertexAlphas)X.enable(11);if(R.vertexUv1s)X.enable(12);if(R.vertexUv2s)X.enable(13);if(R.vertexUv3s)X.enable(14);if(R.vertexTangents)X.enable(15);if(R.anisotropy)X.enable(16);if(R.alphaHash)X.enable(17);if(R.batching)X.enable(18);if(R.dispersion)X.enable(19);if(R.retroreflection)X.enable(24);if(R.diffuseRoughness)X.enable(25);if(R.batchingColor)X.enable(20);if(R.gradientMap)X.enable(21);if(R.packedNormalMap)X.enable(22);if(R.vertexNormals)X.enable(23);if(H.push(X.mask),X.disableAll(),R.fog)X.enable(0);if(R.useFog)X.enable(1);if(R.flatShading)X.enable(2);if(R.logarithmicDepthBuffer)X.enable(3);if(R.reversedDepthBuffer)X.enable(4);if(R.skinning)X.enable(5);if(R.morphTargets)X.enable(6);if(R.morphNormals)X.enable(7);if(R.morphColors)X.enable(8);if(R.premultipliedAlpha)X.enable(9);if(R.shadowMapEnabled)X.enable(10);if(R.doubleSided)X.enable(11);if(R.flipSided)X.enable(12);if(R.useDepthPacking)X.enable(13);if(R.dithering)X.enable(14);if(R.transmission)X.enable(15);if(R.sheen)X.enable(16);if(R.opaque)X.enable(17);if(R.pointsUvs)X.enable(18);if(R.decodeVideoTexture)X.enable(19);if(R.decodeVideoTextureEmissive)X.enable(20);if(R.alphaToCoverage)X.enable(21);if(R.numLightProbeGrids>0)X.enable(22);if(R.hasPositionAttribute)X.enable(23);H.push(X.mask)}function z(H){let R=F[H.type],B;if(R){let j=p6[R];B=MW.clone(j.uniforms)}else B=H.uniforms;return B}function P(H,R){let B=N.get(R);if(B!==void 0)++B.usedTimes;else B=new $G(J,R,H,K),G.push(B),N.set(R,B);return B}function A(H){if(--H.usedTimes===0){let R=G.indexOf(H);G[R]=G[G.length-1],G.pop(),N.delete(H.cacheKey),H.destroy()}}function _(H){U.remove(H)}function C(){U.dispose()}return{getParameters:V,getProgramCacheKey:M,getUniforms:z,acquireProgram:P,releaseProgram:A,releaseShaderCache:_,programs:G,dispose:C}}function XG(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let U=J.get(X);if(U===void 0)U={},J.set(X,U);return U}function Z(X){J.delete(X)}function K(X,U,Y){J.get(X)[U]=Y}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function UG(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function cW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function nW(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function X(F){let O=0;if(F.isInstancedMesh)O+=2;if(F.isSkinnedMesh)O+=1;return O}function U(F,O,V,M,E,D){let z=J[Q];if(z===void 0)z={id:F.id,object:F,geometry:O,material:V,materialVariant:X(F),groupOrder:M,renderOrder:F.renderOrder,z:E,group:D},J[Q]=z;else z.id=F.id,z.object=F,z.geometry=O,z.material=V,z.materialVariant=X(F),z.groupOrder=M,z.renderOrder=F.renderOrder,z.z=E,z.group=D;return Q++,z}function Y(F,O,V,M,E,D,z){if(z.reversedDepth===!0)E=-E;let P=U(F,O,V,M,E,D);if(V.transmission>0)Z.push(P);else if(V.transparent===!0)K.push(P);else $.push(P)}function G(F,O,V,M,E,D){let z=U(F,O,V,M,E,D);if(V.transmission>0)Z.unshift(z);else if(V.transparent===!0)K.unshift(z);else $.unshift(z)}function N(F,O){if($.length>1)$.sort(F||UG);if(Z.length>1)Z.sort(O||cW);if(K.length>1)K.sort(O||cW)}function q(){for(let F=Q,O=J.length;F<O;F++){let V=J[F];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:Y,unshift:G,finish:q,sort:N}}function YG(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),X;if(W===void 0)X=new nW,J.set(Z,[X]);else if(K>=W.length)X=new nW,W.push(X);else X=W[K];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function HG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new v,color:new i0};break;case"SpotLight":$={position:new v,direction:new v,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new v,color:new i0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new v,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":$={color:new i0,position:new v,halfWidth:new v,halfHeight:new v};break}return J[Q.id]=$,$}}}function GG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var NG=0;function qG(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function FG(J){let Q=new HG,$=GG(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new v,W=new V8,X=new V8;function U(G){let N=0,q=0,F=0,O=0,V=0,M=0,E=0,D=0,z=0,P=0,A=0,_=0,C=0,H=0,R=0,B=0;G.sort(qG);for(let w=0,y=G.length;w<y;w++){let f=G[w],T=f.color,b=f.intensity,u=f.distance,g=null;if(f.shadow&&f.shadow.map)if(f.shadow.map.texture.format===T9)g=f.shadow.map.texture;else g=f.shadow.map.depthTexture||f.shadow.map.texture;if(f.isAmbientLight)N+=T.r*b,q+=T.g*b,F+=T.b*b;else if(f.isSunLight){let e=Q.get(f);if(e.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let c=f.shadow,t=$.get(f);t.shadowIntensity=c.intensity,t.shadowBias=c.bias,t.shadowNormalBias=c.normalBias,t.shadowRadius=c.radius,t.shadowMapSize.copy(c.mapSize).multiply(c.getFrameExtents()),Z.sunShadow[V]=t,Z.sunShadowMap[V]=g;let L0=c.getViewportCount();for(let V0=0;V0<L0;V0++)Z.sunShadowMatrix[M+V0]=c.getMatrix(V0),Z.sunShadowCascade[M+V0]=c._cascadeData[V0];M+=L0,V++}Z.sun[O]=e,O++}else if(f.isDirectionalLight){let e=Q.get(f);if(e.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let c=f.shadow,t=$.get(f);t.shadowIntensity=c.intensity,t.shadowBias=c.bias,t.shadowNormalBias=c.normalBias,t.shadowRadius=c.radius,t.shadowMapSize=c.mapSize,Z.directionalShadow[E]=t,Z.directionalShadowMap[E]=g,Z.directionalShadowMatrix[E]=f.shadow.matrix,_++}Z.directional[E]=e,E++}else if(f.isSpotLight){let e=Q.get(f);e.position.setFromMatrixPosition(f.matrixWorld),e.color.copy(T).multiplyScalar(b),e.distance=u,e.coneCos=Math.cos(f.angle),e.penumbraCos=Math.cos(f.angle*(1-f.penumbra)),e.decay=f.decay,Z.spot[z]=e;let c=f.shadow;if(f.map){if(Z.spotLightMap[R]=f.map,R++,c.updateMatrices(f),f.castShadow)B++}if(Z.spotLightMatrix[z]=c.matrix,f.castShadow){let t=$.get(f);t.shadowIntensity=c.intensity,t.shadowBias=c.bias,t.shadowNormalBias=c.normalBias,t.shadowRadius=c.radius,t.shadowMapSize=c.mapSize,Z.spotShadow[z]=t,Z.spotShadowMap[z]=g,H++}z++}else if(f.isRectAreaLight){let e=Q.get(f);e.color.copy(T).multiplyScalar(b),e.halfWidth.set(f.width*0.5,0,0),e.halfHeight.set(0,f.height*0.5,0),Z.rectArea[P]=e,P++}else if(f.isPointLight){let e=Q.get(f);if(e.color.copy(f.color).multiplyScalar(f.intensity),e.distance=f.distance,e.decay=f.decay,f.castShadow){let c=f.shadow,t=$.get(f);t.shadowIntensity=c.intensity,t.shadowBias=c.bias,t.shadowNormalBias=c.normalBias,t.shadowRadius=c.radius,t.shadowMapSize=c.mapSize,t.shadowCameraNear=c.camera.near,t.shadowCameraFar=c.camera.far,Z.pointShadow[D]=t,Z.pointShadowMap[D]=g,Z.pointShadowMatrix[D]=f.shadow.matrix,C++}Z.point[D]=e,D++}else if(f.isHemisphereLight){let e=Q.get(f);e.skyColor.copy(f.color).multiplyScalar(b),e.groundColor.copy(f.groundColor).multiplyScalar(b),Z.hemi[A]=e,A++}}if(P>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=O0.LTC_FLOAT_1,Z.rectAreaLTC2=O0.LTC_FLOAT_2;else Z.rectAreaLTC1=O0.LTC_HALF_1,Z.rectAreaLTC2=O0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=q,Z.ambient[2]=F;let j=Z.hash;if(j.sunLength!==O||j.directionalLength!==E||j.pointLength!==D||j.spotLength!==z||j.rectAreaLength!==P||j.hemiLength!==A||j.numSunShadows!==V||j.numDirectionalShadows!==_||j.numPointShadows!==C||j.numSpotShadows!==H||j.numSpotMaps!==R)Z.sun.length=O,Z.directional.length=E,Z.spot.length=z,Z.rectArea.length=P,Z.point.length=D,Z.hemi.length=A,Z.sunShadow.length=V,Z.sunShadowMap.length=V,Z.sunShadowMatrix.length=M,Z.sunShadowCascade.length=M,Z.directionalShadow.length=_,Z.directionalShadowMap.length=_,Z.directionalShadowMatrix.length=_,Z.pointShadow.length=C,Z.pointShadowMap.length=C,Z.pointShadowMatrix.length=C,Z.spotShadow.length=H,Z.spotShadowMap.length=H,Z.spotLightMatrix.length=H+R-B,Z.spotLightMap.length=R,Z.numSpotLightShadowsWithMaps=B,j.sunLength=O,j.directionalLength=E,j.pointLength=D,j.spotLength=z,j.rectAreaLength=P,j.hemiLength=A,j.numSunShadows=V,j.numDirectionalShadows=_,j.numPointShadows=C,j.numSpotShadows=H,j.numSpotMaps=R,Z.version=NG++}function Y(G,N){let q=0,F=0,O=0,V=0,M=0,E=0,D=N.matrixWorldInverse;for(let z=0,P=G.length;z<P;z++){let A=G[z];if(A.isSunLight){let _=Z.sun[q];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(D),q++}else if(A.isDirectionalLight){let _=Z.directional[F];_.direction.setFromMatrixPosition(A.matrixWorld),K.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(K),_.direction.transformDirection(D),F++}else if(A.isSpotLight){let _=Z.spot[V];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(D),_.direction.setFromMatrixPosition(A.matrixWorld),K.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(K),_.direction.transformDirection(D),V++}else if(A.isRectAreaLight){let _=Z.rectArea[M];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(D),X.identity(),W.copy(A.matrixWorld),W.premultiply(D),X.extractRotation(W),_.halfWidth.set(A.width*0.5,0,0),_.halfHeight.set(0,A.height*0.5,0),_.halfWidth.applyMatrix4(X),_.halfHeight.applyMatrix4(X),M++}else if(A.isPointLight){let _=Z.point[O];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(D),O++}else if(A.isHemisphereLight){let _=Z.hemi[E];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(D),E++}}}return{setup:U,setupView:Y,state:Z}}function sW(J){let Q=new FG(J),$=[],Z=[],K=[];function W(q){N.camera=q,$.length=0,Z.length=0,K.length=0}function X(q){if(q.isLightProbeGrid)K.push(q);else $.push(q)}function U(q){Z.push(q)}function Y(){Q.setup($),K.sort((q,F)=>q.priority-F.priority||q.id-F.id)}function G(q){Q.setupView($,q)}let N={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:N,setupLights:Y,setupLightsView:G,pushLight:X,pushShadow:U}}function DG(J){let Q=new WeakMap;function $(K,W=0){let X=Q.get(K),U;if(X===void 0)U=new sW(J),Q.set(K,[U]);else if(W>=X.length)U=new sW(J),X.push(U);else U=X[W];return U}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var EG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OG=`uniform sampler2D shadow_pass;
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
}`,RG=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],VG=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],iW=new V8,n7=new v,OZ=new v;function kG(J,Q,$){let Z=new I9,K=new _0,W=new _0,X=new k8,U=new e$,Y=new JZ,G={},N=$.maxTextureSize,q={[X7]:c8,[c8]:X7,[Q6]:Q6},F=new Q9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _0},radius:{value:4}},vertexShader:EG,fragmentShader:OG}),O=F.clone();O.defines.HORIZONTAL_PASS=1;let V=new $6;V.setAttribute("position",new t6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new K0(V,F),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_7;let D=this.type;this.render=function(C,H,R){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(C.length===0)return;if(this.type===BJ)v0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_7;let B=J.getRenderTarget(),j=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),y=J.state;if(y.setBlending(P9),y.buffers.depth.getReversed()===!0)y.buffers.color.setClear(0,0,0,0);else y.buffers.color.setClear(1,1,1,1);y.buffers.depth.setTest(!0),y.setScissorTest(!1);let f=D!==this.type;if(f)H.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((b)=>b.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,b=C.length;T<b;T++){let u=C[T],g=u.shadow;if(g===void 0){v0("WebGLShadowMap:",u,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;K.copy(g.mapSize);let e=g.getFrameExtents();if(K.multiply(e),W.copy(g.mapSize),K.x>N||K.y>N){if(K.x>N)W.x=Math.floor(N/e.x),K.x=W.x*e.x,g.mapSize.x=W.x;if(K.y>N)W.y=Math.floor(N/e.y),K.y=W.y*e.y,g.mapSize.y=W.y}let c=J.state.buffers.depth.getReversed();if(g.camera._reversedDepth=c,g.map===null||f===!0){if(g.map!==null){if(g.map.depthTexture!==null)g.map.depthTexture.dispose(),g.map.depthTexture=null;g.map.dispose()}if(this.type===W7){if(u.isPointLight){v0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}g.map=new O6(K.x,K.y,{format:T9,type:b6,minFilter:D6,magFilter:D6,generateMipmaps:!1}),g.map.texture.name=u.name+".shadowMap",g.map.depthTexture=new q9(K.x,K.y,h6),g.map.depthTexture.name=u.name+".shadowMapDepth",g.map.depthTexture.format=w9,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=U6,g.map.depthTexture.magFilter=U6}else{if(u.isPointLight)g.map=new QQ(K.x),g.map.depthTexture=new pJ(K.x,N9);else g.map=new O6(K.x,K.y),g.map.depthTexture=new q9(K.x,K.y,N9);if(g.map.depthTexture.name=u.name+".shadowMap",g.map.depthTexture.format=w9,this.type===_7)g.map.depthTexture.compareFunction=c?p$:g$,g.map.depthTexture.minFilter=D6,g.map.depthTexture.magFilter=D6;else g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=U6,g.map.depthTexture.magFilter=U6}g.camera.updateProjectionMatrix()}if(g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==K.x||g.map.height!==K.y))g.map.setSize(K.x,K.y);let t=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();if(u.isPointLight!==!0)g.updateMatrices(u,R);let L0=(g.camera.layers.mask&4294967294)!==0?g.camera.layers:R.layers;for(let V0=0;V0<t;V0++){let J0=g.getCamera(V0);if(u.isPointLight){let{camera:W0,matrix:A0}=g,S0=u.distance||W0.far;if(S0!==W0.far)W0.far=S0,W0.updateProjectionMatrix();n7.setFromMatrixPosition(u.matrixWorld),W0.position.copy(n7),OZ.copy(W0.position),OZ.add(RG[V0]),W0.up.copy(VG[V0]),W0.lookAt(OZ),W0.updateMatrixWorld(),A0.makeTranslation(-n7.x,-n7.y,-n7.z),iW.multiplyMatrices(W0.projectionMatrix,W0.matrixWorldInverse),g._frustum.setFromProjectionMatrix(iW,W0.coordinateSystem,W0.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)J.setRenderTarget(g.map,V0),J.clear();else{if(V0===0)J.setRenderTarget(g.map),J.clear();let W0=g.getViewport(V0);X.set(W.x*W0.x,W.y*W0.y,W.x*W0.z,W.y*W0.w),y.viewport(X)}Z=g.getFrustum(V0),A(H,R,J0,u,L0,this.type)}if(g.isPointLightShadow!==!0&&this.type===W7)z(g,R);g.needsUpdate=!1}D=this.type,E.needsUpdate=!1,J.setRenderTarget(B,j,w)};function z(C,H){let R=Q.update(M);if(F.defines.VSM_SAMPLES!==C.blurSamples)F.defines.VSM_SAMPLES=C.blurSamples,O.defines.VSM_SAMPLES=C.blurSamples,F.needsUpdate=!0,O.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new O6(K.x,K.y,{format:T9,type:b6});else if(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)C.mapPass.setSize(C.map.width,C.map.height);F.uniforms.shadow_pass.value=C.map.depthTexture,F.uniforms.resolution.value.set(C.map.width,C.map.height),F.uniforms.radius.value=C.radius,J.setRenderTarget(C.mapPass),J.clear(),J.renderBufferDirect(H,null,R,F,M,null),O.uniforms.shadow_pass.value=C.mapPass.texture,O.uniforms.resolution.value.set(C.map.width,C.map.height),O.uniforms.radius.value=C.radius,J.setRenderTarget(C.map),J.clear(),J.renderBufferDirect(H,null,R,O,M,null)}function P(C,H,R,B){let j=null,w=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)j=w;else if(j=R.isPointLight===!0?Y:U,J.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){let y=j.uuid,f=H.uuid,T=G[y];if(T===void 0)T={},G[y]=T;let b=T[f];if(b===void 0)b=j.clone(),T[f]=b,H.addEventListener("dispose",_);j=b}if(j.visible=H.visible,j.wireframe=H.wireframe,B===W7)j.side=H.shadowSide!==null?H.shadowSide:H.side;else j.side=H.shadowSide!==null?H.shadowSide:q[H.side];if(j.alphaMap=H.alphaMap,j.alphaTest=H.alphaToCoverage===!0?0.5:H.alphaTest,j.map=H.map,j.clipShadows=H.clipShadows,j.clippingPlanes=H.clippingPlanes,j.clipIntersection=H.clipIntersection,j.displacementMap=H.displacementMap,j.displacementScale=H.displacementScale,j.displacementBias=H.displacementBias,j.wireframeLinewidth=H.wireframeLinewidth,j.linewidth=H.linewidth,R.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let y=J.properties.get(j);y.light=R}return j}function A(C,H,R,B,j,w){if(C.visible===!1)return;if(C.layers.test(j)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&w===W7)&&(!C.frustumCulled||C.intersectsFrustum(Z))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let T=Q.update(C),b=C.material;if(Array.isArray(b)){let u=T.groups;for(let g=0,e=u.length;g<e;g++){let c=u[g],t=b[c.materialIndex];if(t&&t.visible){let L0=P(C,t,B,w);C.onBeforeShadow(J,C,H,R,T,L0,c),J.renderBufferDirect(R,null,T,L0,C,c),C.onAfterShadow(J,C,H,R,T,L0,c)}}}else if(b.visible){let u=P(C,b,B,w);C.onBeforeShadow(J,C,H,R,T,u,null),J.renderBufferDirect(R,null,T,u,C,null),C.onAfterShadow(J,C,H,R,T,u,null)}}}let f=C.children;for(let T=0,b=f.length;T<b;T++)A(f[T],H,R,B,j,w)}function _(C){C.target.removeEventListener("dispose",_);for(let R in G){let B=G[R],j=C.target.uuid;if(j in B)B[j].dispose(),delete B[j]}}}function LG(J,Q){function $(){let S=!1,i=new k8,$0=null,X0=new k8(0,0,0,0);return{setMask:function(D0){if($0!==D0&&!S)J.colorMask(D0,D0,D0,D0),$0=D0},setLocked:function(D0){S=D0},setClear:function(D0,R0,M0,Y0,u0){if(u0===!0)D0*=Y0,R0*=Y0,M0*=Y0;if(i.set(D0,R0,M0,Y0),X0.equals(i)===!1)J.clearColor(D0,R0,M0,Y0),X0.copy(i)},reset:function(){S=!1,$0=null,X0.set(-1,0,0,0)}}}function Z(){let S=!1,i=!1,$0=null,X0=null,D0=null;return{setReversed:function(R0){if(i!==R0){let M0=Q.get("EXT_clip_control");if(R0)M0.clipControlEXT(M0.LOWER_LEFT_EXT,M0.ZERO_TO_ONE_EXT);else M0.clipControlEXT(M0.LOWER_LEFT_EXT,M0.NEGATIVE_ONE_TO_ONE_EXT);i=R0;let Y0=D0;D0=null,this.setClear(Y0)}},getReversed:function(){return i},setTest:function(R0){if(R0)I0(J.DEPTH_TEST);else U8(J.DEPTH_TEST)},setMask:function(R0){if($0!==R0&&!S)J.depthMask(R0),$0=R0},setFunc:function(R0){if(i)R0=RW[R0];if(X0!==R0){switch(R0){case dK:J.depthFunc(J.NEVER);break;case lK:J.depthFunc(J.ALWAYS);break;case cK:J.depthFunc(J.LESS);break;case nQ:J.depthFunc(J.LEQUAL);break;case nK:J.depthFunc(J.EQUAL);break;case sK:J.depthFunc(J.GEQUAL);break;case iK:J.depthFunc(J.GREATER);break;case oK:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}X0=R0}},setLocked:function(R0){S=R0},setClear:function(R0){if(D0!==R0){if(D0=R0,i)R0=1-R0;J.clearDepth(R0)}},reset:function(){S=!1,$0=null,X0=null,D0=null,i=!1}}}function K(){let S=!1,i=null,$0=null,X0=null,D0=null,R0=null,M0=null,Y0=null,u0=null;return{setTest:function(C0){if(!S)if(C0)I0(J.STENCIL_TEST);else U8(J.STENCIL_TEST)},setMask:function(C0){if(i!==C0&&!S)J.stencilMask(C0),i=C0},setFunc:function(C0,E0,l0){if($0!==C0||X0!==E0||D0!==l0)J.stencilFunc(C0,E0,l0),$0=C0,X0=E0,D0=l0},setOp:function(C0,E0,l0){if(R0!==C0||M0!==E0||Y0!==l0)J.stencilOp(C0,E0,l0),R0=C0,M0=E0,Y0=l0},setLocked:function(C0){S=C0},setClear:function(C0){if(u0!==C0)J.clearStencil(C0),u0=C0},reset:function(){S=!1,i=null,$0=null,X0=null,D0=null,R0=null,M0=null,Y0=null,u0=null}}}let W=new $,X=new Z,U=new K,Y={},G=new WeakMap,N={},q={},F={},O=new WeakMap,V=[],M=null,E=!1,D=null,z=null,P=null,A=null,_=null,C=null,H=null,R=new i0(0,0,0),B=0,j=!1,w=null,y=null,f=null,T=null,b=null,u=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),g=!1,e=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)e=parseFloat(/^WebGL (\d)/.exec(c)[1]),g=e>=1;else if(c.indexOf("OpenGL ES")!==-1)e=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),g=e>=2;let t=null,L0={},V0=J.getParameter(J.SCISSOR_BOX),J0=J.getParameter(J.VIEWPORT),W0=new k8().fromArray(V0),A0=new k8().fromArray(J0);function S0(S,i,$0,X0){let D0=new Uint8Array(4),R0=J.createTexture();J.bindTexture(S,R0),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let M0=0;M0<$0;M0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(i,0,J.RGBA,1,1,X0,0,J.RGBA,J.UNSIGNED_BYTE,D0);else J.texImage2D(i+M0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,D0);return R0}let j0={};j0[J.TEXTURE_2D]=S0(J.TEXTURE_2D,J.TEXTURE_2D,1),j0[J.TEXTURE_CUBE_MAP]=S0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),j0[J.TEXTURE_2D_ARRAY]=S0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),j0[J.TEXTURE_3D]=S0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),X.setClear(1),U.setClear(0),I0(J.DEPTH_TEST),X.setFunc(nQ),A8(!1),b8(dQ),I0(J.CULL_FACE),h8(P9);function I0(S){if(N[S]!==!0)J.enable(S),N[S]=!0}function U8(S){if(N[S]!==!1)J.disable(S),N[S]=!1}function n0(S,i){if(S===J.FRAMEBUFFER){if(F[J.DRAW_FRAMEBUFFER]===i&&F[J.READ_FRAMEBUFFER]===i)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,i),F[J.DRAW_FRAMEBUFFER]=i,F[J.READ_FRAMEBUFFER]=i,!0}if(F[S]===i)return!1;return J.bindFramebuffer(S,i),F[S]=i,!0}function m0(S){if(S===J.FRAMEBUFFER)S=J.DRAW_FRAMEBUFFER;return F[S]||null}function O8(S,i){let $0=V,X0=!1;if(S){if($0=O.get(i),$0===void 0)$0=[],O.set(i,$0);let D0=S.textures;if($0.length!==D0.length||$0[0]!==J.COLOR_ATTACHMENT0){for(let R0=0,M0=D0.length;R0<M0;R0++)$0[R0]=J.COLOR_ATTACHMENT0+R0;$0.length=D0.length,X0=!0}}else if($0[0]!==J.BACK)$0[0]=J.BACK,X0=!0;if(X0)J.drawBuffers($0)}function Z8(S){if(M!==S)return J.useProgram(S),M=S,!0;return!1}let B8={[Y7]:J.FUNC_ADD,[AK]:J.FUNC_SUBTRACT,[IK]:J.FUNC_REVERSE_SUBTRACT};B8[PK]=J.MIN,B8[CK]=J.MAX;let I8={[_K]:J.ZERO,[wK]:J.ONE,[TK]:J.SRC_COLOR,[jK]:J.SRC_ALPHA,[xK]:J.SRC_ALPHA_SATURATE,[hK]:J.DST_COLOR,[yK]:J.DST_ALPHA,[SK]:J.ONE_MINUS_SRC_COLOR,[fK]:J.ONE_MINUS_SRC_ALPHA,[bK]:J.ONE_MINUS_DST_COLOR,[vK]:J.ONE_MINUS_DST_ALPHA,[gK]:J.CONSTANT_COLOR,[pK]:J.ONE_MINUS_CONSTANT_COLOR,[mK]:J.CONSTANT_ALPHA,[uK]:J.ONE_MINUS_CONSTANT_ALPHA};function h8(S,i,$0,X0,D0,R0,M0,Y0,u0,C0){if(S===P9){if(E===!0)U8(J.BLEND),E=!1;return}if(E===!1)I0(J.BLEND),E=!0;if(S!==BK){if(S!==D||C0!==j){if(z!==Y7||_!==Y7)J.blendEquation(J.FUNC_ADD),z=Y7,_=Y7;if(C0)switch(S){case w7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case U7:J.blendFunc(J.ONE,J.ONE);break;case lQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case cQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:y0("WebGLState: Invalid blending: ",S);break}else switch(S){case w7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case U7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case lQ:y0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cQ:y0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:y0("WebGLState: Invalid blending: ",S);break}P=null,A=null,C=null,H=null,R.set(0,0,0),B=0,D=S,j=C0}return}if(D0=D0||i,R0=R0||$0,M0=M0||X0,i!==z||D0!==_)J.blendEquationSeparate(B8[i],B8[D0]),z=i,_=D0;if($0!==P||X0!==A||R0!==C||M0!==H)J.blendFuncSeparate(I8[$0],I8[X0],I8[R0],I8[M0]),P=$0,A=X0,C=R0,H=M0;if(Y0.equals(R)===!1||u0!==B)J.blendColor(Y0.r,Y0.g,Y0.b,u0),R.copy(Y0),B=u0;D=S,j=!1}function z6(S,i){S.side===Q6?U8(J.CULL_FACE):I0(J.CULL_FACE);let $0=S.side===c8;if(i)$0=!$0;A8($0),S.blending===w7&&S.transparent===!1?h8(P9):h8(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),X.setFunc(S.depthFunc),X.setTest(S.depthTest),X.setMask(S.depthWrite),W.setMask(S.colorWrite);let X0=S.stencilWrite;if(U.setTest(X0),X0)U.setMask(S.stencilWriteMask),U.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),U.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);a8(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?I0(J.SAMPLE_ALPHA_TO_COVERAGE):U8(J.SAMPLE_ALPHA_TO_COVERAGE)}function A8(S){if(w!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);w=S}}function b8(S){if(S!==MK){if(I0(J.CULL_FACE),S!==y)if(S===dQ)J.cullFace(J.BACK);else if(S===zK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else U8(J.CULL_FACE);y=S}function K6(S){if(S!==f){if(g)J.lineWidth(S);f=S}}function a8(S,i,$0){if(S){if(I0(J.POLYGON_OFFSET_FILL),T!==i||b!==$0){if(T=i,b=$0,X.getReversed())i=-i,$0=-$0;J.polygonOffset(i,$0)}}else U8(J.POLYGON_OFFSET_FILL)}function B6(S){if(S)I0(J.SCISSOR_TEST);else U8(J.SCISSOR_TEST)}function x(S){if(S===void 0)S=J.TEXTURE0+u-1;if(t!==S)J.activeTexture(S),t=S}function A6(S,i,$0){if($0===void 0)if(t===null)$0=J.TEXTURE0+u-1;else $0=t;let X0=L0[$0];if(X0===void 0)X0={type:void 0,texture:void 0},L0[$0]=X0;if(X0.type!==S||X0.texture!==i){if(t!==$0)J.activeTexture($0),t=$0;J.bindTexture(S,i||j0[S]),X0.type=S,X0.texture=i}}function G8(){let S=L0[t];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function f8(){try{J.compressedTexImage2D(...arguments)}catch(S){y0("WebGLState:",S)}}function F0(){try{J.compressedTexImage3D(...arguments)}catch(S){y0("WebGLState:",S)}}function F8(){try{J.texSubImage2D(...arguments)}catch(S){y0("WebGLState:",S)}}function b0(){try{J.texSubImage3D(...arguments)}catch(S){y0("WebGLState:",S)}}function p0(){try{J.compressedTexSubImage2D(...arguments)}catch(S){y0("WebGLState:",S)}}function p8(){try{J.compressedTexSubImage3D(...arguments)}catch(S){y0("WebGLState:",S)}}function I(){try{J.texStorage2D(...arguments)}catch(S){y0("WebGLState:",S)}}function k(){try{J.texStorage3D(...arguments)}catch(S){y0("WebGLState:",S)}}function p(){try{J.texImage2D(...arguments)}catch(S){y0("WebGLState:",S)}}function Z0(){try{J.texImage3D(...arguments)}catch(S){y0("WebGLState:",S)}}function Q0(S){if(q[S]!==void 0)return q[S];else return J.getParameter(S)}function U0(S,i){if(q[S]!==i)J.pixelStorei(S,i),q[S]=i}function G0(S){if(W0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),W0.copy(S)}function s(S){if(A0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),A0.copy(S)}function a(S,i){let $0=G.get(i);if($0===void 0)$0=new WeakMap,G.set(i,$0);let X0=$0.get(S);if(X0===void 0)X0=J.getUniformBlockIndex(i,S.name),J.uniformBlockBinding(i,X0,X0),$0.set(S,X0)}function H0(S,i,$0){let D0=G.get(i).get(S);if(Y[D0]!==$0)J.bindBufferBase(J.UNIFORM_BUFFER,D0,$0),Y[D0]=$0}function w0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},q={},t=null,L0={},F={},Y={},O=new WeakMap,V=[],M=null,E=!1,D=null,z=null,P=null,A=null,_=null,C=null,H=null,R=new i0(0,0,0),B=0,j=!1,w=null,y=null,f=null,T=null,b=null,W0.set(0,0,J.canvas.width,J.canvas.height),A0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),X.reset(),U.reset()}return{buffers:{color:W,depth:X,stencil:U},enable:I0,disable:U8,bindFramebuffer:n0,getBoundFramebuffer:m0,drawBuffers:O8,useProgram:Z8,setBlending:h8,setMaterial:z6,setFlipSided:A8,setCullFace:b8,setLineWidth:K6,setPolygonOffset:a8,setScissorTest:B6,activeTexture:x,bindTexture:A6,unbindTexture:G8,compressedTexImage2D:f8,compressedTexImage3D:F0,texImage2D:p,texImage3D:Z0,pixelStorei:U0,getParameter:Q0,updateUBOMapping:a,uniformBlockBinding:H0,texStorage2D:I,texStorage3D:k,texSubImage2D:F8,texSubImage3D:b0,compressedTexSubImage2D:p0,compressedTexSubImage3D:p8,scissor:G0,viewport:s,reset:w0}}function MG(J,Q,$,Z,K,W,X){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),G=new _0,N=new WeakMap,q=new Set,F,O=new WeakMap,V=new Set,M=new FinalizationRegistry((I)=>V.delete(I)),E=!1;try{E=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function D(I,k){return E?new OffscreenCanvas(I,k):C7("canvas")}function z(I,k,p){let Z0=1,Q0=p8(I);if(Q0.width>p||Q0.height>p)Z0=p/Math.max(Q0.width,Q0.height);if(Z0<1)if(typeof HTMLImageElement!=="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&I instanceof VideoFrame){let U0=Math.floor(Z0*Q0.width),G0=Math.floor(Z0*Q0.height);if(F===void 0)F=D(U0,G0);let s=k?D(U0,G0):F;return s.width=U0,s.height=G0,s.getContext("2d").drawImage(I,0,0,U0,G0),v0("WebGLRenderer: Texture has been resized from ("+Q0.width+"x"+Q0.height+") to ("+U0+"x"+G0+")."),s}else{if("data"in I)v0("WebGLRenderer: Image in DataTexture is too big ("+Q0.width+"x"+Q0.height+").");return I}return I}function P(I){if(I.type===h6&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return I.generateMipmaps}function A(I){J.generateMipmap(I)}function _(I){if(I.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function C(I,k,p,Z0,Q0,U0=!1){if(I!==null){if(J[I]!==void 0)return J[I];v0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let G0;if(Z0){if(G0=Q.get("EXT_texture_norm16"),!G0)v0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let s=k;if(k===J.RED){if(p===J.FLOAT)s=J.R32F;if(p===J.HALF_FLOAT)s=J.R16F;if(p===J.UNSIGNED_BYTE)s=J.R8;if(p===J.UNSIGNED_SHORT&&G0)s=G0.R16_EXT;if(p===J.SHORT&&G0)s=G0.R16_SNORM_EXT}if(k===J.RED_INTEGER){if(p===J.UNSIGNED_BYTE)s=J.R8UI;if(p===J.UNSIGNED_SHORT)s=J.R16UI;if(p===J.UNSIGNED_INT)s=J.R32UI;if(p===J.BYTE)s=J.R8I;if(p===J.SHORT)s=J.R16I;if(p===J.INT)s=J.R32I}if(k===J.RG){if(p===J.FLOAT)s=J.RG32F;if(p===J.HALF_FLOAT)s=J.RG16F;if(p===J.UNSIGNED_BYTE)s=J.RG8;if(p===J.UNSIGNED_SHORT&&G0)s=G0.RG16_EXT;if(p===J.SHORT&&G0)s=G0.RG16_SNORM_EXT}if(k===J.RG_INTEGER){if(p===J.UNSIGNED_BYTE)s=J.RG8UI;if(p===J.UNSIGNED_SHORT)s=J.RG16UI;if(p===J.UNSIGNED_INT)s=J.RG32UI;if(p===J.BYTE)s=J.RG8I;if(p===J.SHORT)s=J.RG16I;if(p===J.INT)s=J.RG32I}if(k===J.RGB_INTEGER){if(p===J.UNSIGNED_BYTE)s=J.RGB8UI;if(p===J.UNSIGNED_SHORT)s=J.RGB16UI;if(p===J.UNSIGNED_INT)s=J.RGB32UI;if(p===J.BYTE)s=J.RGB8I;if(p===J.SHORT)s=J.RGB16I;if(p===J.INT)s=J.RGB32I}if(k===J.RGBA_INTEGER){if(p===J.UNSIGNED_BYTE)s=J.RGBA8UI;if(p===J.UNSIGNED_SHORT)s=J.RGBA16UI;if(p===J.UNSIGNED_INT)s=J.RGBA32UI;if(p===J.BYTE)s=J.RGBA8I;if(p===J.SHORT)s=J.RGBA16I;if(p===J.INT)s=J.RGBA32I}if(k===J.RGB){if(p===J.UNSIGNED_SHORT&&G0)s=G0.RGB16_EXT;if(p===J.SHORT&&G0)s=G0.RGB16_SNORM_EXT;if(p===J.UNSIGNED_INT_5_9_9_9_REV)s=J.RGB9_E5;if(p===J.UNSIGNED_INT_10F_11F_11F_REV)s=J.R11F_G11F_B10F}if(k===J.RGBA){let a=U0?x$:a0.getTransfer(Q0);if(p===J.FLOAT)s=J.RGBA32F;if(p===J.HALF_FLOAT)s=J.RGBA16F;if(p===J.UNSIGNED_BYTE)s=a===q8?J.SRGB8_ALPHA8:J.RGBA8;if(p===J.UNSIGNED_SHORT&&G0)s=G0.RGBA16_EXT;if(p===J.SHORT&&G0)s=G0.RGBA16_SNORM_EXT;if(p===J.UNSIGNED_SHORT_4_4_4_4)s=J.RGBA4;if(p===J.UNSIGNED_SHORT_5_5_5_1)s=J.RGB5_A1}if(s===J.R16F||s===J.R32F||s===J.RG16F||s===J.RG32F||s===J.RGBA16F||s===J.RGBA32F)Q.get("EXT_color_buffer_float");return s}function H(I,k){let p;if(I){if(k===null||k===N9||k===_9)p=J.DEPTH24_STENCIL8;else if(k===h6)p=J.DEPTH32F_STENCIL8;else if(k===y7)p=J.DEPTH24_STENCIL8,v0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===N9||k===_9)p=J.DEPTH_COMPONENT24;else if(k===h6)p=J.DEPTH_COMPONENT32F;else if(k===y7)p=J.DEPTH_COMPONENT16;return p}function R(I,k){if(P(I)===!0||I.isFramebufferTexture&&I.minFilter!==U6&&I.minFilter!==D6)return Math.log2(Math.max(k.width,k.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return k.mipmaps.length;else return 1}function B(I){let k=new WeakRef(I);Z.get(I).__ref=k,V.add(k),M.register(I,k,k)}function j(I){let k=Z.get(I).__ref;if(k===void 0)return;V.delete(k),M.unregister(k)}function w(I){f(I.target)}function y(I){T(I.target)}function f(I){if(I.removeEventListener("dispose",w),j(I),u(I),I.isVideoTexture)N.delete(I);if(I.isHTMLTexture)q.delete(I)}function T(I){I.removeEventListener("dispose",y),j(I),e(I)}function b(){for(let I of V){let k=I.deref();if(k===void 0)continue;if(k.isRenderTarget===!0)T(k);else f(k)}V.clear(),q.clear()}function u(I){let k=Z.get(I);if(k.__webglInit===void 0)return;let p=I.source,Z0=O.get(p);if(Z0){let Q0=Z0[k.__cacheKey];if(Q0.usedTimes--,Q0.usedTimes===0)g(I);if(Object.keys(Z0).length===0)O.delete(p)}Z.remove(I)}function g(I){let k=Z.get(I);J.deleteTexture(k.__webglTexture);let p=I.source,Z0=O.get(p);delete Z0[k.__cacheKey],X.memory.textures--}function e(I){let k=Z.get(I);if(k.__depthDisposeCallback)k.__depthDisposeCallback();let p=I.depthTexture;if(p&&p.renderTarget===I)f(p);if(I.isWebGLCubeRenderTarget)for(let Q0=0;Q0<6;Q0++){if(Array.isArray(k.__webglFramebuffer[Q0]))for(let U0=0;U0<k.__webglFramebuffer[Q0].length;U0++)J.deleteFramebuffer(k.__webglFramebuffer[Q0][U0]);else J.deleteFramebuffer(k.__webglFramebuffer[Q0]);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer[Q0])}else{if(Array.isArray(k.__webglFramebuffer))for(let Q0=0;Q0<k.__webglFramebuffer.length;Q0++)J.deleteFramebuffer(k.__webglFramebuffer[Q0]);else J.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)J.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let Q0=0;Q0<k.__webglColorRenderbuffer.length;Q0++)if(k.__webglColorRenderbuffer[Q0])J.deleteRenderbuffer(k.__webglColorRenderbuffer[Q0])}if(k.__webglDepthRenderbuffer)J.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let Z0=I.textures;for(let Q0=0,U0=Z0.length;Q0<U0;Q0++){let G0=Z.get(Z0[Q0]);if(G0.__webglTexture)J.deleteTexture(G0.__webglTexture),X.memory.textures--;Z.remove(Z0[Q0])}Z.remove(I)}let c=0;function t(){c=0}function L0(){return c}function V0(I){c=I}function J0(){let I=c;if(I>=K.maxTextures)v0("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+K.maxTextures);return c+=1,I}function W0(I){let k=[];return k.push(I.wrapS),k.push(I.wrapT),k.push(I.wrapR||0),k.push(I.magFilter),k.push(I.minFilter),k.push(I.anisotropy),k.push(I.internalFormat),k.push(I.format),k.push(I.type),k.push(I.generateMipmaps),k.push(I.mipmapsAutoUpdate),k.push(I.premultiplyAlpha),k.push(I.flipY),k.push(I.unpackAlignment),k.push(I.colorSpace),k.join()}function A0(I,k){let p=Z.get(I);if(I.isVideoTexture)b0(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&p.__version!==I.version){let Z0=I.image;if(Z0===null)v0("WebGLRenderer: Texture marked for update but no image data found.");else if(Z0.complete===!1)v0("WebGLRenderer: Texture marked for update but image is incomplete");else{h8(p,I,k);return}}else if(I.isExternalTexture)p.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,p.__webglTexture,J.TEXTURE0+k)}function S0(I,k){let p=Z.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&p.__version!==I.version){h8(p,I,k);return}else if(I.isExternalTexture)p.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,p.__webglTexture,J.TEXTURE0+k)}function j0(I,k){let p=Z.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&p.__version!==I.version){h8(p,I,k);return}$.bindTexture(J.TEXTURE_3D,p.__webglTexture,J.TEXTURE0+k)}function I0(I,k){let p=Z.get(I);if(I.version>0&&p.__version!==I.version){z6(p,I,k);return}$.bindTexture(J.TEXTURE_CUBE_MAP,p.__webglTexture,J.TEXTURE0+k)}let U8={[f7]:J.REPEAT,[AJ]:J.CLAMP_TO_EDGE,[eK]:J.MIRRORED_REPEAT},n0={[U6]:J.NEAREST,[IJ]:J.NEAREST_MIPMAP_NEAREST,[eQ]:J.NEAREST_MIPMAP_LINEAR,[D6]:J.LINEAR,[JW]:J.LINEAR_MIPMAP_NEAREST,[H7]:J.LINEAR_MIPMAP_LINEAR},m0={[HW]:J.NEVER,[m$]:J.ALWAYS,[GW]:J.LESS,[g$]:J.LEQUAL,[NW]:J.EQUAL,[p$]:J.GEQUAL,[qW]:J.GREATER,[FW]:J.NOTEQUAL};function O8(I,k){let{magFilter:p,minFilter:Z0}=k;if(k.type===h6&&k.format!==w9&&k.format!==J9&&Q.has("OES_texture_float_linear")===!1){if(p!==U6||Z0!==U6&&Z0!==IJ)y6("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");p=U6,Z0=Z0!==U6&&Z0!==D6&&k.mipmaps.length>0?IJ:U6}if(J.texParameteri(I,J.TEXTURE_WRAP_S,U8[k.wrapS]),J.texParameteri(I,J.TEXTURE_WRAP_T,U8[k.wrapT]),I===J.TEXTURE_3D||I===J.TEXTURE_2D_ARRAY)J.texParameteri(I,J.TEXTURE_WRAP_R,U8[k.wrapR]);if(J.texParameteri(I,J.TEXTURE_MAG_FILTER,n0[p]),J.texParameteri(I,J.TEXTURE_MIN_FILTER,n0[Z0]),k.compareFunction)J.texParameteri(I,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(I,J.TEXTURE_COMPARE_FUNC,m0[k.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===U6)return;if(k.minFilter!==eQ&&k.minFilter!==H7)return;if(k.type===h6&&Q.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||Z.get(k).__currentAnisotropy){let Q0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(I,Q0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,K.getMaxAnisotropy())),Z.get(k).__currentAnisotropy=k.anisotropy}}}function Z8(I,k){let p=!1;if(I.__webglInit===void 0)I.__webglInit=!0,k.addEventListener("dispose",w),B(k);let Z0=k.source,Q0=O.get(Z0);if(Q0===void 0)Q0={},O.set(Z0,Q0);let U0=W0(k);if(U0!==I.__cacheKey){if(Q0[U0]===void 0)Q0[U0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,p=!0;Q0[U0].usedTimes++;let G0=Q0[I.__cacheKey];if(G0!==void 0){if(Q0[I.__cacheKey].usedTimes--,G0.usedTimes===0)g(k)}I.__cacheKey=U0,I.__webglTexture=Q0[U0].texture}return p}function B8(I,k,p){return Math.floor(Math.floor(I/p)/k)}function I8(I,k,p,Z0){let U0=I.updateRanges;if(U0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,k.width,k.height,p,Z0,k.data);else{U0.sort((w0,S)=>w0.start-S.start);let G0=0;for(let w0=1;w0<U0.length;w0++){let S=U0[G0],i=U0[w0],$0=S.start+S.count,X0=B8(i.start,k.width,4),D0=B8(S.start,k.width,4);if(i.start<=$0+1&&X0===D0&&B8(i.start+i.count-1,k.width,4)===X0)S.count=Math.max(S.count,i.start+i.count-S.start);else++G0,U0[G0]=i}U0.length=G0+1;let s=$.getParameter(J.UNPACK_ROW_LENGTH),a=$.getParameter(J.UNPACK_SKIP_PIXELS),H0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,k.width);for(let w0=0,S=U0.length;w0<S;w0++){let i=U0[w0],$0=Math.floor(i.start/4),X0=Math.ceil(i.count/4),D0=$0%k.width,R0=Math.floor($0/k.width),M0=X0,Y0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,D0),$.pixelStorei(J.UNPACK_SKIP_ROWS,R0),$.texSubImage2D(J.TEXTURE_2D,0,D0,R0,M0,1,p,Z0,k.data)}I.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,s),$.pixelStorei(J.UNPACK_SKIP_PIXELS,a),$.pixelStorei(J.UNPACK_SKIP_ROWS,H0)}}function h8(I,k,p){let Z0=J.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)Z0=J.TEXTURE_2D_ARRAY;if(k.isData3DTexture)Z0=J.TEXTURE_3D;let Q0=Z8(I,k),U0=k.source;$.bindTexture(Z0,I.__webglTexture,J.TEXTURE0+p);let G0=Z.get(U0);if(U0.version!==G0.__version||Q0===!0){if($.activeTexture(J.TEXTURE0+p),(typeof ImageBitmap!=="undefined"&&k.image instanceof ImageBitmap)===!1){let Y0=a0.getPrimaries(a0.workingColorSpace),u0=k.colorSpace===S9?null:a0.getPrimaries(k.colorSpace),C0=k.colorSpace===S9||Y0===u0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,C0)}$.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment);let a=z(k.image,!1,K.maxTextureSize);a=p0(k,a);let H0=W.convert(k.format,k.colorSpace),w0=W.convert(k.type),S=C(k.internalFormat,H0,w0,k.normalized,k.colorSpace,k.isVideoTexture);O8(Z0,k);let i,$0=k.mipmaps,X0=k.isVideoTexture!==!0,D0=G0.__version===void 0||Q0===!0,R0=U0.dataReady,M0=R(k,a);if(k.isDepthTexture){if(S=H(k.format===J9,k.type),D0)if(X0)$.texStorage2D(J.TEXTURE_2D,1,S,a.width,a.height);else $.texImage2D(J.TEXTURE_2D,0,S,a.width,a.height,0,H0,w0,null)}else if(k.isDataTexture)if($0.length>0){if(X0&&D0)$.texStorage2D(J.TEXTURE_2D,M0,S,$0[0].width,$0[0].height);for(let Y0=0,u0=$0.length;Y0<u0;Y0++)if(i=$0[Y0],X0){if(R0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,i.width,i.height,H0,w0,i.data)}else $.texImage2D(J.TEXTURE_2D,Y0,S,i.width,i.height,0,H0,w0,i.data);k.generateMipmaps=!1}else if(X0){if(D0)$.texStorage2D(J.TEXTURE_2D,M0,S,a.width,a.height);if(R0)I8(k,a,H0,w0)}else $.texImage2D(J.TEXTURE_2D,0,S,a.width,a.height,0,H0,w0,a.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if(X0&&D0)$.texStorage3D(J.TEXTURE_2D_ARRAY,M0,S,$0[0].width,$0[0].height,a.depth);for(let Y0=0,u0=$0.length;Y0<u0;Y0++)if(i=$0[Y0],k.format!==e6)if(H0!==null)if(X0){if(R0)if(k.layerUpdates.size>0){let C0=DZ(i.width,i.height,k.format,k.type);for(let E0 of k.layerUpdates){let l0=i.data.subarray(E0*C0/i.data.BYTES_PER_ELEMENT,(E0+1)*C0/i.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,E0,i.width,i.height,1,H0,l0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,i.width,i.height,a.depth,H0,i.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Y0,S,i.width,i.height,a.depth,0,i.data,0,0);else v0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(X0){if(R0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,i.width,i.height,a.depth,H0,w0,i.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,Y0,S,i.width,i.height,a.depth,0,H0,w0,i.data);if(k.layerUpdates.size>0)k.clearLayerUpdates()}else{if(X0&&D0)$.texStorage2D(J.TEXTURE_2D,M0,S,$0[0].width,$0[0].height);for(let Y0=0,u0=$0.length;Y0<u0;Y0++)if(i=$0[Y0],k.format!==e6)if(H0!==null)if(X0){if(R0)$.compressedTexSubImage2D(J.TEXTURE_2D,Y0,0,0,i.width,i.height,H0,i.data)}else $.compressedTexImage2D(J.TEXTURE_2D,Y0,S,i.width,i.height,0,i.data);else v0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(X0){if(R0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,i.width,i.height,H0,w0,i.data)}else $.texImage2D(J.TEXTURE_2D,Y0,S,i.width,i.height,0,H0,w0,i.data)}else if(k.isDataArrayTexture)if(X0){if(D0)$.texStorage3D(J.TEXTURE_2D_ARRAY,M0,S,a.width,a.height,a.depth);if(R0)if(k.layerUpdates.size>0){let Y0=DZ(a.width,a.height,k.format,k.type);for(let u0 of k.layerUpdates){let C0=a.data.subarray(u0*Y0/a.data.BYTES_PER_ELEMENT,(u0+1)*Y0/a.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,u0,a.width,a.height,1,H0,w0,C0)}k.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,a.width,a.height,a.depth,H0,w0,a.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,S,a.width,a.height,a.depth,0,H0,w0,a.data);else if(k.isData3DTexture)if(X0){if(D0)$.texStorage3D(J.TEXTURE_3D,M0,S,a.width,a.height,a.depth);if(R0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,a.width,a.height,a.depth,H0,w0,a.data)}else $.texImage3D(J.TEXTURE_3D,0,S,a.width,a.height,a.depth,0,H0,w0,a.data);else if(k.isFramebufferTexture){if(D0)if(X0)$.texStorage2D(J.TEXTURE_2D,M0,S,a.width,a.height);else{let{width:Y0,height:u0}=a;for(let C0=0;C0<M0;C0++)$.texImage2D(J.TEXTURE_2D,C0,S,Y0,u0,0,H0,w0,null),Y0>>=1,u0>>=1}}else if(k.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let Y0=J.canvas;if(Y0.getAttribute("content")!=="drawable")Y0.setAttribute("content","drawable");if(!a.hasAttribute("drawable"))a.setAttribute("drawable","");if(a.parentNode!==Y0){Y0.appendChild(a),q.add(k),Y0.onpaint=(l0)=>{let P8=l0.changedElements;for(let N6 of q)if(P8.includes(N6.image))N6.needsUpdate=!0},Y0.requestPaint();return}let u0;try{u0=Y0.getElementImageDefaultSize(a)}catch(l0){if(l0.name!=="InvalidStateError")throw l0;Y0.requestPaint();return}let C0=Math.ceil(u0.width),E0=Math.ceil(u0.height);if(C0===0||E0===0)return;if(D0||I.__width!==C0||I.__height!==E0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,C0,E0,0,J.RGBA,J.UNSIGNED_BYTE,null),I.__width=C0,I.__height=E0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,a,{width:C0,height:E0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if($0.length>0){if(X0&&D0){let Y0=p8($0[0]);$.texStorage2D(J.TEXTURE_2D,M0,S,Y0.width,Y0.height)}for(let Y0=0,u0=$0.length;Y0<u0;Y0++)if(i=$0[Y0],X0){if(R0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,H0,w0,i)}else $.texImage2D(J.TEXTURE_2D,Y0,S,H0,w0,i);k.generateMipmaps=!1}else if(X0){if(D0){let Y0=p8(a);$.texStorage2D(J.TEXTURE_2D,M0,S,Y0.width,Y0.height)}if(R0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,H0,w0,a)}else $.texImage2D(J.TEXTURE_2D,0,S,H0,w0,a);if(P(k)&&k.mipmapsAutoUpdate===!0)A(Z0);if(G0.__version=U0.version,k.onUpdate)k.onUpdate(k)}I.__version=k.version}function z6(I,k,p){if(k.image.length!==6)return;let Z0=Z8(I,k),Q0=k.source;$.bindTexture(J.TEXTURE_CUBE_MAP,I.__webglTexture,J.TEXTURE0+p);let U0=Z.get(Q0);if(Q0.version!==U0.__version||Z0===!0){$.activeTexture(J.TEXTURE0+p);let G0=a0.getPrimaries(a0.workingColorSpace),s=k.colorSpace===S9?null:a0.getPrimaries(k.colorSpace),a=k.colorSpace===S9||G0===s?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a);let H0=k.isCompressedTexture||k.image[0].isCompressedTexture,w0=k.image[0]&&k.image[0].isDataTexture,S=[];for(let E0=0;E0<6;E0++){if(!H0&&!w0)S[E0]=z(k.image[E0],!0,K.maxCubemapSize);else S[E0]=w0?k.image[E0].image:k.image[E0];S[E0]=p0(k,S[E0])}let i=S[0],$0=W.convert(k.format,k.colorSpace),X0=W.convert(k.type),D0=C(k.internalFormat,$0,X0,k.normalized,k.colorSpace),R0=k.isVideoTexture!==!0,M0=U0.__version===void 0||Z0===!0,Y0=Q0.dataReady,u0=R(k,i);O8(J.TEXTURE_CUBE_MAP,k);let C0;if(k.isDepthTexture){if(D0=H(k.format===J9,k.type),M0)if(R0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,D0,i.width,i.height);else for(let E0=0;E0<6;E0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,0,D0,i.width,i.height,0,$0,X0,null)}else if(H0){if(R0&&M0)$.texStorage2D(J.TEXTURE_CUBE_MAP,u0,D0,i.width,i.height);for(let E0=0;E0<6;E0++){C0=S[E0].mipmaps;for(let l0=0;l0<C0.length;l0++){let P8=C0[l0];if(k.format!==e6)if($0!==null)if(R0){if(Y0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,l0,0,0,P8.width,P8.height,$0,P8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,l0,D0,P8.width,P8.height,0,P8.data);else v0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,l0,0,0,P8.width,P8.height,$0,X0,P8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,l0,D0,P8.width,P8.height,0,$0,X0,P8.data)}}}else{if(C0=k.mipmaps,R0&&M0){if(C0.length>0)u0++;let E0=p8(S[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,u0,D0,E0.width,E0.height)}for(let E0=0;E0<6;E0++)if(w0){if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,0,0,0,S[E0].width,S[E0].height,$0,X0,S[E0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,0,D0,S[E0].width,S[E0].height,0,$0,X0,S[E0].data);for(let l0=0;l0<C0.length;l0++){let N6=C0[l0].image[E0].image;if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,l0+1,0,0,N6.width,N6.height,$0,X0,N6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,l0+1,D0,N6.width,N6.height,0,$0,X0,N6.data)}}else{if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,0,0,0,$0,X0,S[E0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,0,D0,$0,X0,S[E0]);for(let l0=0;l0<C0.length;l0++){let P8=C0[l0];if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,l0+1,0,0,$0,X0,P8.image[E0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,l0+1,D0,$0,X0,P8.image[E0])}}}if(P(k)&&k.mipmapsAutoUpdate===!0)A(J.TEXTURE_CUBE_MAP);if(U0.__version=Q0.version,k.onUpdate)k.onUpdate(k)}I.__version=k.version}function A8(I,k,p,Z0,Q0,U0){let G0=W.convert(p.format,p.colorSpace),s=W.convert(p.type),a=C(p.internalFormat,G0,s,p.normalized,p.colorSpace),H0=Z.get(k),w0=Z.get(p);if(w0.__renderTarget=k,!H0.__hasExternalTextures){let S=Math.max(1,k.width>>U0),i=Math.max(1,k.height>>U0);if(Q0===J.TEXTURE_3D||Q0===J.TEXTURE_2D_ARRAY)$.texImage3D(Q0,U0,a,S,i,k.depth,0,G0,s,null);else $.texImage2D(Q0,U0,a,S,i,0,G0,s,null)}if($.bindFramebuffer(J.FRAMEBUFFER,I),F8(k))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,Q0,w0.__webglTexture,0,F0(k));else if(Q0===J.TEXTURE_2D||Q0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&Q0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Z0,Q0,w0.__webglTexture,U0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function b8(I,k,p){if(J.bindRenderbuffer(J.RENDERBUFFER,I),k.depthBuffer){let Z0=k.depthTexture,Q0=Z0&&Z0.isDepthTexture?Z0.type:null,U0=H(k.stencilBuffer,Q0),G0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(F8(k))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,F0(k),U0,k.width,k.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,F0(k),U0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,U0,k.width,k.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,G0,J.RENDERBUFFER,I)}else{let Z0=k.textures;for(let Q0=0;Q0<Z0.length;Q0++){let U0=Z0[Q0],G0=W.convert(U0.format,U0.colorSpace),s=W.convert(U0.type),a=C(U0.internalFormat,G0,s,U0.normalized,U0.colorSpace);if(F8(k))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,F0(k),a,k.width,k.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,F0(k),a,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,a,k.width,k.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function K6(I,k,p){let Z0=k.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,I),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q0=Z.get(k.depthTexture);Q0.__renderTarget=k;let U0=Z0?k.depthTexture.image[0]:k.depthTexture.image;if(!Q0.__webglTexture||U0.width!==k.width||U0.height!==k.height)U0.width=k.width,U0.height=k.height,k.depthTexture.needsUpdate=!0;if(Z0)I0(k.depthTexture,0);else A0(k.depthTexture,0);let G0=Q0.__webglTexture,s=F0(k),a=Z0?J.TEXTURE_CUBE_MAP_POSITIVE_X+p:J.TEXTURE_2D,H0=k.depthTexture.format===J9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(k.depthTexture.format===w9)if(F8(k))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,a,G0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,a,G0,0);else if(k.depthTexture.format===J9)if(F8(k))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,a,G0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,a,G0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function a8(I){let k=Z.get(I),p=I.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==I.depthTexture){let Z0=I.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(Z0){let Q0=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,Z0.removeEventListener("dispose",Q0)};Z0.addEventListener("dispose",Q0),k.__depthDisposeCallback=Q0}k.__boundDepthTexture=Z0}if(I.depthTexture&&!k.__autoAllocateDepthBuffer)if(p)for(let Z0=0;Z0<6;Z0++)K6(k.__webglFramebuffer[Z0],I,Z0);else if(I.texture.mipmaps.length>0)K6(k.__webglFramebuffer[0],I,0);else K6(k.__webglFramebuffer,I,0);else if(p){k.__webglDepthbuffer=[];for(let Z0=0;Z0<6;Z0++)if($.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[Z0]),k.__webglDepthbuffer[Z0]===void 0)k.__webglDepthbuffer[Z0]=J.createRenderbuffer(),b8(k.__webglDepthbuffer[Z0],I,!1);else{let Q0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=k.__webglDepthbuffer[Z0];J.bindRenderbuffer(J.RENDERBUFFER,U0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Q0,J.RENDERBUFFER,U0)}}else{if(I.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer);if(k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=J.createRenderbuffer(),b8(k.__webglDepthbuffer,I,!1);else{let Q0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=k.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,U0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Q0,J.RENDERBUFFER,U0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function B6(I,k,p){let Z0=Z.get(I);if(k!==void 0)A8(Z0.__webglFramebuffer,I,I.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(p!==void 0)a8(I)}function x(I){let k=I.texture,p=Z.get(I),Z0=Z.get(k);I.addEventListener("dispose",y),B(I);let Q0=I.textures,U0=I.isWebGLCubeRenderTarget===!0,G0=Q0.length>1;if(!G0){if(Z0.__webglTexture===void 0)Z0.__webglTexture=J.createTexture();Z0.__version=k.version,X.memory.textures++}if(U0){p.__webglFramebuffer=[];for(let s=0;s<6;s++)if(k.mipmaps.length>0){p.__webglFramebuffer[s]=[];for(let a=0;a<k.mipmaps.length;a++)p.__webglFramebuffer[s][a]=J.createFramebuffer()}else p.__webglFramebuffer[s]=J.createFramebuffer()}else{if(k.mipmaps.length>0){p.__webglFramebuffer=[];for(let s=0;s<k.mipmaps.length;s++)p.__webglFramebuffer[s]=J.createFramebuffer()}else p.__webglFramebuffer=J.createFramebuffer();if(G0)for(let s=0,a=Q0.length;s<a;s++){let H0=Z.get(Q0[s]);if(H0.__webglTexture===void 0)H0.__webglTexture=J.createTexture(),X.memory.textures++}if(I.samples>0&&F8(I)===!1){p.__webglMultisampledFramebuffer=J.createFramebuffer(),p.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let s=0;s<Q0.length;s++){let a=Q0[s];p.__webglColorRenderbuffer[s]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,p.__webglColorRenderbuffer[s]);let H0=W.convert(a.format,a.colorSpace),w0=W.convert(a.type),S=C(a.internalFormat,H0,w0,a.normalized,a.colorSpace,I.isXRRenderTarget===!0),i=F0(I);J.renderbufferStorageMultisample(J.RENDERBUFFER,i,S,I.width,I.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+s,J.RENDERBUFFER,p.__webglColorRenderbuffer[s])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),I.depthBuffer)p.__webglDepthRenderbuffer=J.createRenderbuffer(),b8(p.__webglDepthRenderbuffer,I,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(U0){$.bindTexture(J.TEXTURE_CUBE_MAP,Z0.__webglTexture),O8(J.TEXTURE_CUBE_MAP,k);for(let s=0;s<6;s++)if(k.mipmaps.length>0)for(let a=0;a<k.mipmaps.length;a++)A8(p.__webglFramebuffer[s][a],I,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,a);else A8(p.__webglFramebuffer[s],I,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0);if(P(k))A(J.TEXTURE_CUBE_MAP);else if(k.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,k.mipmaps.length-1);$.unbindTexture()}else if(G0){for(let s=0,a=Q0.length;s<a;s++){let H0=Q0[s],w0=Z.get(H0),S=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)S=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(S,w0.__webglTexture),O8(S,H0),A8(p.__webglFramebuffer,I,H0,J.COLOR_ATTACHMENT0+s,S,0),P(H0))A(S)}$.unbindTexture()}else{let s=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)s=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(s,Z0.__webglTexture),O8(s,k),k.mipmaps.length>0)for(let a=0;a<k.mipmaps.length;a++)A8(p.__webglFramebuffer[a],I,k,J.COLOR_ATTACHMENT0,s,a);else A8(p.__webglFramebuffer,I,k,J.COLOR_ATTACHMENT0,s,0);if(P(k))A(s);else if(k.mipmaps.length>0)J.texParameteri(s,J.TEXTURE_MAX_LEVEL,k.mipmaps.length-1);$.unbindTexture()}if(I.depthBuffer)a8(I)}function A6(I){let k=I.textures;for(let p=0,Z0=k.length;p<Z0;p++){let Q0=k[p];if(P(Q0)&&Q0.mipmapsAutoUpdate===!0){let U0=_(I),G0=Z.get(Q0).__webglTexture;$.bindTexture(U0,G0),A(U0),$.unbindTexture()}}}let G8=[];function f8(I){if(I.samples>0){if(F8(I)===!1){let{textures:k,width:p,height:Z0}=I,Q0=J.COLOR_BUFFER_BIT,U0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,G0=Z.get(I),s=k.length>1;if(s)for(let H0=0;H0<k.length;H0++)$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,G0.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer);for(let H0=0;H0<k.length;H0++){if(I.resolveDepthBuffer){if(I.depthBuffer)Q0|=J.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)Q0|=J.STENCIL_BUFFER_BIT}if(s){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[H0]);let w0=Z.get(k[H0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,w0,0)}if(J.blitFramebuffer(0,0,p,Z0,0,0,p,Z0,Q0,J.NEAREST),Y===!0){if(G8.length=0,G8.push(J.COLOR_ATTACHMENT0+H0),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)G8.push(U0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,G8)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),s)for(let H0=0;H0<k.length;H0++){$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[H0]);let w0=Z.get(k[H0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,w0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Y){let k=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[k])}}}function F0(I){return Math.min(K.maxSamples,I.samples)}function F8(I){let k=Z.get(I);return I.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function b0(I){let k=X.render.frame;if(N.get(I)!==k)N.set(I,k),I.update()}function p0(I,k){let{colorSpace:p,format:Z0,type:Q0}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return k;if(p!==b$&&p!==S9)if(a0.getTransfer(p)===q8){if(Z0!==e6||Q0!==T6)v0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else y0("WebGLTextures: Unsupported texture color space:",p);return k}function p8(I){if(typeof HTMLImageElement!=="undefined"&&I instanceof HTMLImageElement)G.width=I.naturalWidth||I.width,G.height=I.naturalHeight||I.height;else if(typeof VideoFrame!=="undefined"&&I instanceof VideoFrame)G.width=I.displayWidth,G.height=I.displayHeight;else G.width=I.width,G.height=I.height;return G}this.allocateTextureUnit=J0,this.resetTextureUnits=t,this.getTextureUnits=L0,this.setTextureUnits=V0,this.setTexture2D=A0,this.setTexture2DArray=S0,this.setTexture3D=j0,this.setTextureCube=I0,this.rebindTextures=B6,this.setupRenderTarget=x,this.updateRenderTargetMipmap=A6,this.updateMultisampleRenderTarget=f8,this.setupDepthRenderbuffer=a8,this.setupFrameBufferTexture=A8,this.useMultisampledRTT=F8,this.dispose=b}function zG(J,Q){function $(Z,K=S9){let W,X=a0.getTransfer(K);if(Z===T6)return J.UNSIGNED_BYTE;if(Z===Q$)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===$$)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===ZW)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===KW)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===QW)return J.BYTE;if(Z===$W)return J.SHORT;if(Z===y7)return J.UNSIGNED_SHORT;if(Z===J$)return J.INT;if(Z===N9)return J.UNSIGNED_INT;if(Z===h6)return J.FLOAT;if(Z===b6)return J.HALF_FLOAT;if(Z===WW)return J.ALPHA;if(Z===XW)return J.RGB;if(Z===e6)return J.RGBA;if(Z===w9)return J.DEPTH_COMPONENT;if(Z===J9)return J.DEPTH_STENCIL;if(Z===UW)return J.RED;if(Z===Z$)return J.RED_INTEGER;if(Z===T9)return J.RG;if(Z===K$)return J.RG_INTEGER;if(Z===W$)return J.RGBA_INTEGER;if(Z===PJ||Z===CJ||Z===_J||Z===wJ)if(X===q8)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===PJ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===CJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===_J)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===wJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===PJ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===CJ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===_J)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===wJ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===X$||Z===U$||Z===Y$||Z===H$)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===X$)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===U$)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===Y$)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===H$)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===G$||Z===N$||Z===q$||Z===F$||Z===D$||Z===TJ||Z===E$)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===G$||Z===N$)return X===q8?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===q$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===F$)return W.COMPRESSED_R11_EAC;if(Z===D$)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===TJ)return W.COMPRESSED_RG11_EAC;if(Z===E$)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===O$||Z===R$||Z===V$||Z===k$||Z===L$||Z===M$||Z===z$||Z===B$||Z===A$||Z===I$||Z===P$||Z===C$||Z===_$||Z===w$)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===O$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===R$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===V$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===k$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===L$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===M$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===z$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===B$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===A$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===I$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===P$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===C$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===_$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===w$)return X===q8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===T$||Z===S$||Z===j$)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===T$)return X===q8?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===S$)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===j$)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===f$||Z===y$||Z===SJ||Z===v$)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===f$)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===y$)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===SJ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===v$)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===_9)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var BG=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AG=`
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

}`;class NX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new mJ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new Q9({vertexShader:BG,fragmentShader:AG,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new K0(new V6(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qX extends x6{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,X="local-floor",U=1,Y=null,G=null,N=null,q=null,F=null,O=null,V=typeof XRWebGLBinding!=="undefined",M=new NX,E={},D=Q.getContextAttributes(),z=null,P=null,A=[],_=[],C=new _0,H=null,R=null,B=new t8;B.viewport=new k8;let j=new t8;j.viewport=new k8;let w=[B,j],y=new NZ,f=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J0){let W0=A[J0];if(W0===void 0)W0=new x7,A[J0]=W0;return W0.getTargetRaySpace()},this.getControllerGrip=function(J0){let W0=A[J0];if(W0===void 0)W0=new x7,A[J0]=W0;return W0.getGripSpace()},this.getHand=function(J0){let W0=A[J0];if(W0===void 0)W0=new x7,A[J0]=W0;return W0.getHandSpace()};function b(J0){let W0=_.indexOf(J0.inputSource);if(W0===-1)return;let A0=A[W0];if(A0!==void 0)A0.update(J0.inputSource,J0.frame,Y||W),A0.dispatchEvent({type:J0.type,data:J0.inputSource})}function u(){Z.removeEventListener("select",b),Z.removeEventListener("selectstart",b),Z.removeEventListener("selectend",b),Z.removeEventListener("squeeze",b),Z.removeEventListener("squeezestart",b),Z.removeEventListener("squeezeend",b),Z.removeEventListener("end",u),Z.removeEventListener("inputsourceschange",g);for(let J0=0;J0<A.length;J0++){let W0=_[J0];if(W0===null)continue;_[J0]=null,A[J0].disconnect(W0)}f=null,T=null,M.reset();for(let J0 in E)delete E[J0];if(J.setRenderTarget(z),F=null,q=null,N=null,Z=null,P=null,V0.stop(),$.isPresenting=!1,J.setPixelRatio(H),J.setSize(C.width,C.height,!1),R!==null){let J0=R.camera;J0.fov=R.fov,J0.zoom=R.zoom,J0.updateProjectionMatrix(),R=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J0){if(K=J0,$.isPresenting===!0)v0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J0){if(X=J0,$.isPresenting===!0)v0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||W},this.setReferenceSpace=function(J0){Y=J0},this.getBaseLayer=function(){return q!==null?q:F},this.getBinding=function(){if(N===null&&V)N=new XRWebGLBinding(Z,Q);return N},this.getFrame=function(){return O},this.getSession=function(){return Z},this.setSession=async function(J0){if(Z=J0,Z!==null){if(z=J.getRenderTarget(),Z.addEventListener("select",b),Z.addEventListener("selectstart",b),Z.addEventListener("selectend",b),Z.addEventListener("squeeze",b),Z.addEventListener("squeezestart",b),Z.addEventListener("squeezeend",b),Z.addEventListener("end",u),Z.addEventListener("inputsourceschange",g),D.xrCompatible!==!0)await Q.makeXRCompatible();if(H=J.getPixelRatio(),J.getSize(C),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let A0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:K};F=new XRWebGLLayer(Z,Q,A0),Z.updateRenderState({baseLayer:F}),J.setPixelRatio(1),J.setSize(F.framebufferWidth,F.framebufferHeight,!1),P=new O6(F.framebufferWidth,F.framebufferHeight,{format:e6,type:T6,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}else{let A0=null,S0=null,j0=null;if(D.depth)j0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,A0=D.stencil?J9:w9,S0=D.stencil?_9:N9;let I0={colorFormat:Q.RGBA8,depthFormat:j0,scaleFactor:K};N=this.getBinding(),q=N.createProjectionLayer(I0),Z.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),P=new O6(q.textureWidth,q.textureHeight,{format:e6,type:T6,depthTexture:new q9(q.textureWidth,q.textureHeight,S0,void 0,void 0,void 0,void 0,void 0,void 0,A0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(U),Y=null,W=await Z.requestReferenceSpace(X),V0.setContext(Z),V0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function g(J0){for(let W0=0;W0<J0.removed.length;W0++){let A0=J0.removed[W0],S0=_.indexOf(A0);if(S0>=0)_[S0]=null,A[S0].disconnect(A0)}for(let W0=0;W0<J0.added.length;W0++){let A0=J0.added[W0],S0=_.indexOf(A0);if(S0===-1){for(let I0=0;I0<A.length;I0++)if(I0>=_.length){_.push(A0),S0=I0;break}else if(_[I0]===null){_[I0]=A0,S0=I0;break}if(S0===-1)break}let j0=A[S0];if(j0)j0.connect(A0)}}function e(J0,W0){if(W0===null)J0.matrixWorld.copy(J0.matrix);else J0.matrixWorld.multiplyMatrices(W0.matrixWorld,J0.matrix);J0.matrixWorldInverse.copy(J0.matrixWorld).invert()}this.updateCamera=function(J0){if(Z===null)return;let{near:W0,far:A0}=J0;if(M.texture!==null){if(M.depthNear>0)W0=M.depthNear;if(M.depthFar>0)A0=M.depthFar}if(y.near=j.near=B.near=W0,y.far=j.far=B.far=A0,f!==y.near||T!==y.far)Z.updateRenderState({depthNear:y.near,depthFar:y.far}),f=y.near,T=y.far;y.layers.mask=J0.layers.mask|6,B.layers.mask=y.layers.mask&-5,j.layers.mask=y.layers.mask&-3;let S0=J0.parent,j0=y.cameras;e(y,S0);for(let I0=0;I0<j0.length;I0++)e(j0[I0],S0);if(y.projectionMatrix.copy(B.projectionMatrix),y.projectionMatrixInverse.copy(B.projectionMatrixInverse),R===null&&J0.isPerspectiveCamera)R={camera:J0,fov:J0.fov,zoom:J0.zoom};c(J0,y,S0)};function c(J0,W0,A0){if(A0===null)J0.matrix.copy(W0.matrixWorld);else J0.matrix.copy(A0.matrixWorld),J0.matrix.invert(),J0.matrix.multiply(W0.matrixWorld);if(J0.matrix.decompose(J0.position,J0.quaternion,J0.scale),J0.updateMatrixWorld(!0),J0.projectionMatrix.copy(W0.projectionMatrix),J0.projectionMatrixInverse.copy(W0.projectionMatrixInverse),J0.isPerspectiveCamera)J0.fov=K7*2*Math.atan(1/J0.projectionMatrix.elements[5]),J0.zoom=1}this.getCamera=function(){return y},this.getFoveation=function(){if(q===null&&F===null)return;return U},this.setFoveation=function(J0){if(U=J0,q!==null)q.fixedFoveation=J0;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=J0},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)},this.getCameraTexture=function(J0){return E[J0]};let t=null;function L0(J0,W0){if(G=W0.getViewerPose(Y||W),O=W0,G!==null){let A0=G.views;if(F!==null)J.setRenderTargetFramebuffer(P,F.framebuffer),J.setRenderTarget(P);let S0=!1;if(A0.length!==y.cameras.length)y.cameras.length=0,S0=!0;for(let n0=0;n0<A0.length;n0++){let m0=A0[n0],O8=null;if(F!==null)O8=F.getViewport(m0);else{let B8=N.getViewSubImage(q,m0);if(O8=B8.viewport,n0===0)J.setRenderTargetTextures(P,B8.colorTexture,B8.depthStencilTexture),J.setRenderTarget(P)}let Z8=w[n0];if(Z8===void 0)Z8=new t8,Z8.layers.enable(n0),Z8.viewport=new k8,w[n0]=Z8;if(Z8.matrix.fromArray(m0.transform.matrix),Z8.matrix.decompose(Z8.position,Z8.quaternion,Z8.scale),Z8.projectionMatrix.fromArray(m0.projectionMatrix),Z8.projectionMatrixInverse.copy(Z8.projectionMatrix).invert(),Z8.viewport.set(O8.x,O8.y,O8.width,O8.height),n0===0)y.matrix.copy(Z8.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale);if(S0===!0)y.cameras.push(Z8)}let j0=Z.enabledFeatures;if(j0&&j0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&V){N=$.getBinding();let n0=N.getDepthInformation(A0[0]);if(n0&&n0.isValid&&n0.texture)M.init(n0,Z.renderState)}if(j0&&j0.includes("camera-access")&&V){J.state.unbindTexture(),N=$.getBinding();for(let n0=0;n0<A0.length;n0++){let m0=A0[n0].camera;if(m0){let O8=E[m0];if(!O8)O8=new mJ,E[m0]=O8;let Z8=N.getCameraImage(m0);O8.sourceTexture=Z8}}}}for(let A0=0;A0<A.length;A0++){let S0=_[A0],j0=A[A0];if(S0!==null&&j0!==void 0)j0.update(S0,W0,Y||W)}if(t)t(J0,W0);if(W0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:W0});O=null}let V0=new oW;V0.setAnimationLoop(L0),this.setAnimationLoop=function(J0){t=J0},this.dispose=function(){}}}var IG=new V8,FX=new g0;FX.set(-1,0,0,0,1,0,0,0,1);function PG(J,Q){function $(E,D){if(E.matrixAutoUpdate===!0)E.updateMatrix();D.value.copy(E.matrix)}function Z(E,D){if(D.color.getRGB(E.fogColor.value,r$(J)),D.isFog)E.fogNear.value=D.near,E.fogFar.value=D.far;else if(D.isFogExp2)E.fogDensity.value=D.density}function K(E,D,z,P,A){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)W(E,D);else if(D.isMeshLambertMaterial){if(W(E,D),D.envMap)E.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)W(E,D),q(E,D);else if(D.isMeshPhongMaterial){if(W(E,D),N(E,D),D.envMap)E.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(W(E,D),F(E,D),D.isMeshPhysicalMaterial)O(E,D,A)}else if(D.isMeshMatcapMaterial)W(E,D),V(E,D);else if(D.isMeshDepthMaterial)W(E,D);else if(D.isMeshDistanceMaterial)W(E,D),M(E,D);else if(D.isMeshNormalMaterial)W(E,D);else if(D.isLineBasicMaterial){if(X(E,D),D.isLineDashedMaterial)U(E,D)}else if(D.isPointsMaterial)Y(E,D,z,P);else if(D.isSpriteMaterial)G(E,D);else if(D.isShadowMaterial)E.color.value.copy(D.color),E.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function W(E,D){if(E.opacity.value=D.opacity,D.color)E.diffuse.value.copy(D.color);if(D.emissive)E.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)E.map.value=D.map,$(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.bumpMap){if(E.bumpMap.value=D.bumpMap,$(D.bumpMap,E.bumpMapTransform),E.bumpScale.value=D.bumpScale,D.side===c8)E.bumpScale.value*=-1}if(D.normalMap){if(E.normalMap.value=D.normalMap,$(D.normalMap,E.normalMapTransform),E.normalScale.value.copy(D.normalScale),D.side===c8)E.normalScale.value.negate()}if(D.displacementMap)E.displacementMap.value=D.displacementMap,$(D.displacementMap,E.displacementMapTransform),E.displacementScale.value=D.displacementScale,E.displacementBias.value=D.displacementBias;if(D.emissiveMap)E.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,E.emissiveMapTransform);if(D.specularMap)E.specularMap.value=D.specularMap,$(D.specularMap,E.specularMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest;let z=Q.get(D),P=z.envMap,A=z.envMapRotation;if(P){if(E.envMap.value=P,E.envMapRotation.value.setFromMatrix4(IG.makeRotationFromEuler(A)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1)E.envMapRotation.value.premultiply(FX);E.reflectivity.value=D.reflectivity,E.ior.value=D.ior,E.refractionRatio.value=D.refractionRatio}if(D.lightMap)E.lightMap.value=D.lightMap,E.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,E.lightMapTransform);if(D.aoMap)E.aoMap.value=D.aoMap,E.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,E.aoMapTransform)}function X(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,D.map)E.map.value=D.map,$(D.map,E.mapTransform)}function U(E,D){E.dashSize.value=D.dashSize,E.totalSize.value=D.dashSize+D.gapSize,E.scale.value=D.scale}function Y(E,D,z,P){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.size.value=D.size*z,E.scale.value=P*0.5,D.map)E.map.value=D.map,$(D.map,E.uvTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function G(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.rotation.value=D.rotation,D.map)E.map.value=D.map,$(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function N(E,D){E.specular.value.copy(D.specular),E.shininess.value=Math.max(D.shininess,0.0001)}function q(E,D){if(D.gradientMap)E.gradientMap.value=D.gradientMap}function F(E,D){if(E.metalness.value=D.metalness,D.metalnessMap)E.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=D.roughness,D.roughnessMap)E.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,E.roughnessMapTransform);if(D.envMap)E.envMapIntensity.value=D.envMapIntensity}function O(E,D,z){if(E.ior.value=D.ior,D.diffuseRoughness>0){if(E.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)E.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,E.diffuseRoughnessMapTransform)}if(D.sheen>0){if(E.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),E.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)E.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,E.sheenColorMapTransform);if(D.sheenRoughnessMap)E.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(E.clearcoat.value=D.clearcoat,E.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)E.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,E.clearcoatMapTransform);if(D.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(E.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===c8)E.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)E.dispersion.value=D.dispersion;if(D.retroreflectivity>0)E.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(E.iridescence.value=D.iridescence,E.iridescenceIOR.value=D.iridescenceIOR,E.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,E.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)E.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,E.iridescenceMapTransform);if(D.iridescenceThicknessMap)E.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(D.transmission>0){if(E.transmission.value=D.transmission,E.transmissionSamplerMap.value=z.texture,E.transmissionSamplerSize.value.set(z.width,z.height),D.transmissionMap)E.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=D.thickness,D.thicknessMap)E.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=D.attenuationDistance,E.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(E.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)E.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=D.specularIntensity,E.specularColor.value.copy(D.specularColor),D.specularColorMap)E.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,E.specularColorMapTransform);if(D.specularIntensityMap)E.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,E.specularIntensityMapTransform)}function V(E,D){if(D.matcap)E.matcap.value=D.matcap}function M(E,D){let z=Q.get(D).light;E.referencePosition.value.setFromMatrixPosition(z.matrixWorld),E.nearDistance.value=z.shadow.camera.near,E.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function CG(J,Q,$,Z){let K={},W={};function X(z,P){let A=P.program;Z.uniformBlockBinding(z,A,K[z.id])}function U(z,P){let A=K[z.id];if(A===void 0)V(z),A=Y(z),K[z.id]=A,z.addEventListener("dispose",E);let _=P.program;Z.updateUBOMapping(z,_);let C=Q.render.frame;if(W[z.id]!==C)G(z),W[z.id]=C}function Y(z){let P=J.createBuffer(),A=z.__size,_=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,P),J.bufferData(J.UNIFORM_BUFFER,A,_),J.bindBuffer(J.UNIFORM_BUFFER,null),P}function G(z){let P=K[z.id],A=z.uniforms,_=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,P);for(let C=0,H=A.length;C<H;C++){let R=A[C];if(Array.isArray(R))for(let B=0,j=R.length;B<j;B++)N(R[B],C,B,_);else N(R,C,0,_)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(z,P,A,_){if(F(z,P,A,_)===!0){let{__offset:C,value:H}=z;if(Array.isArray(H)){let R=0;for(let B=0;B<H.length;B++){let j=H[B],w=M(j,!0);q(j,z.__data,R),R+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else q(H,z.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,C,z.__data)}}function q(z,P,A){if(typeof z==="number"||typeof z==="boolean")P[A]=z;else if(z.isMatrix3)P[A]=z.elements[0],P[A+1]=z.elements[1],P[A+2]=z.elements[2],P[A+3]=0,P[A+4]=z.elements[3],P[A+5]=z.elements[4],P[A+6]=z.elements[5],P[A+7]=0,P[A+8]=z.elements[6],P[A+9]=z.elements[7],P[A+10]=z.elements[8],P[A+11]=0;else if(ArrayBuffer.isView(z))P.set(z.subarray(0,P.length-A),A);else z.toArray(P,A)}function F(z,P,A,_){let C=z.value,H=P+"_"+A;if(Array.isArray(C)){if(_[H]===void 0)_[H]=[];let R=_[H],B=!1;for(let j=0;j<C.length;j++)if(O(C[j],R,j)===!0)B=!0;return B}return O(C,_,H)}function O(z,P,A){if(P[A]===void 0){if(typeof z==="number"||typeof z==="boolean")P[A]=z;else if(ArrayBuffer.isView(z))P[A]=z.slice();else P[A]=z.clone();return!0}else{let _=P[A];if(typeof z==="number"||typeof z==="boolean"){if(_!==z)return P[A]=z,!0}else if(ArrayBuffer.isView(z))return!0;else if(_.equals(z)===!1)return _.copy(z),!0}return!1}function V(z){let P=z.uniforms,A=0,_=16;for(let H=0,R=P.length;H<R;H++){let B=Array.isArray(P[H])?P[H]:[P[H]];for(let j=0,w=B.length;j<w;j++){let y=B[j],f=Array.isArray(y.value)?y.value:[y.value],T=Array.isArray(P[H])||Array.isArray(y.value),b=A;for(let g=0,e=f.length;g<e;g++){let c=f[g],t=M(c,T),L0=A%_,V0=L0%t.boundary,J0=L0+V0;if(A+=V0,J0!==0&&_-J0<t.storage)A+=_-J0;if(g===0)b=A;A+=t.storage}let u=y.type==="int"?Int32Array:y.type==="uint"?Uint32Array:Float32Array;y.__data=new u((A-b)/Float32Array.BYTES_PER_ELEMENT),y.__offset=b}}let C=A%_;if(C>0)A+=_-C;return z.__size=A,z.__cache={},this}function M(z,P){let A={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")A.boundary=4,A.storage=4;else if(z.isVector2)A.boundary=8,A.storage=8;else if(z.isVector3||z.isColor)A.boundary=16,A.storage=12;else if(z.isVector4)A.boundary=16,A.storage=16;else if(z.isMatrix3)A.boundary=16,A.storage=48;else if(z.isMatrix4)A.boundary=16,A.storage=64;else if(z.isTexture)v0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(z))A.boundary=16,A.storage=z.byteLength;else v0("WebGLRenderer: Unsupported uniform value type.",z);if(P===!0)A.boundary=16,A.storage=Math.ceil(A.storage/16)*16;return A}function E(z){let P=z.target;P.removeEventListener("dispose",E),J.deleteBuffer(K[P.id]),delete K[P.id],delete W[P.id]}function D(){for(let z in K)J.deleteBuffer(K[z]);K={},W={}}return{bind:X,update:U,dispose:D}}var _G=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g6=null;function wG(){if(g6===null)g6=new a$(_G,16,16,T9,b6),g6.name="DFG_LUT",g6.minFilter=D6,g6.magFilter=D6,g6.wrapS=AJ,g6.wrapT=AJ,g6.generateMipmaps=!1,g6.needsUpdate=!0;return g6}class kZ{constructor(J={}){let{canvas:Q=DW(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:X=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:Y=!1,powerPreference:G="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:q=!1,outputBufferType:F=T6}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=W;let V=F,M=new Set([W$,K$,Z$]),E=new Set([T6,N9,y7,_9,Q$,$$]),D=new Uint32Array(4),z=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,_=null,C=[],H=[],R=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=v6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,j=!1,w=null,y=null,f=null,T=null;this._outputColorSpace=jJ;let b=0,u=0,g=null,e=-1,c=null,t=new k8,L0=new k8,V0=null,J0=new i0(0),W0=0,A0=Q.width,S0=Q.height,j0=1,I0=null,U8=null,n0=new k8(0,0,A0,S0),m0=new k8(0,0,A0,S0),O8=!1,Z8=new I9,B8=new bJ,I8=!1,h8=!1,z6=new V8,A8=new v,b8=new k8,K6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},a8=!1;function B6(){return g===null?j0:1}let x=$;function A6(L,h){return Q.getContext(L,h)}let G8,f8,F0,F8,b0,p0,p8,I,k,p,Z0,Q0,U0,G0,s,a,H0,w0,S,i,$0,X0,D0;try{let L={alpha:!0,depth:Z,stencil:K,antialias:X,premultipliedAlpha:U,preserveDrawingBuffer:Y,powerPreference:G,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${LK}`);if(Q.addEventListener("webglcontextlost",Y0,!1),Q.addEventListener("webglcontextrestored",u0,!1),Q.addEventListener("webglcontextcreationerror",C0,!1),x===null){if(x=A6("webgl2",L),x===null)if(A6("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}R0()}catch(L){throw Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",u0,!1),Q.removeEventListener("webglcontextcreationerror",C0,!1),y0("WebGLRenderer: "+L.message),L}function R0(){if(G8=new pH(x),G8.init(),$0=new zG(x,G8),f8=new wH(x,G8,J,$0),F0=new LG(x,G8),f8.reversedDepthBuffer&&q)F0.buffers.depth.setReversed(!0);y=x.createFramebuffer(),f=x.createFramebuffer(),T=x.createFramebuffer(),F8=new dH(x),b0=new XG,p0=new MG(x,G8,F0,b0,f8,$0,F8),p8=new gH(B),I=new u5(x),X0=new CH(x,I),k=new mH(x,I,F8,X0),p=new cH(x,k,I,X0,F8),w0=new lH(x,f8,p0),s=new TH(b0),Z0=new WG(B,p8,G8,f8,X0,s),Q0=new PG(B,b0),U0=new YG,G0=new DG(G8),H0=new PH(B,p8,F0,p,O,U),a=new kG(B,p,f8),D0=new CG(x,F8,f8,F0),S=new _H(x,G8,F8),i=new uH(x,G8,F8),F8.programs=Z0.programs,B.capabilities=f8,B.extensions=G8,B.properties=b0,B.renderLists=U0,B.shadowMap=a,B.state=F0,B.info=F8}if(V!==T6)R=new sH(V,Q.width,Q.height,X,Z,K);let M0=new qX(B,x);this.xr=M0,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let L=G8.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=G8.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return j0},this.setPixelRatio=function(L){if(L===void 0||L===j0)return;j0=L,this.setSize(A0,S0,!1)},this.getSize=function(L){return L.set(A0,S0)},this.setSize=function(L,h,n=!0){if(M0.isPresenting){v0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(A0=L,S0=h,Q.width=Math.floor(L*j0),Q.height=Math.floor(h*j0),n===!0)Q.style.width=L+"px",Q.style.height=h+"px";if(R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,L,h)},this.getDrawingBufferSize=function(L){return L.set(A0*j0,S0*j0).floor()},this.setDrawingBufferSize=function(L,h,n){if(A0=L,S0=h,j0=n,Q.width=Math.floor(L*n),Q.height=Math.floor(h*n),R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,L,h)},this.setEffects=function(L){if(V===T6){y0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let h=0;h<L.length;h++)if(L[h].isOutputPass===!0){v0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(t)},this.getViewport=function(L){return L.copy(n0)},this.setViewport=function(L,h,n,m){if(L.isVector4)n0.set(L.x,L.y,L.z,L.w);else n0.set(L,h,n,m);F0.viewport(t.copy(n0).multiplyScalar(B6()).round())},this.getScissor=function(L){return L.copy(m0)},this.setScissor=function(L,h,n,m){if(L.isVector4)m0.set(L.x,L.y,L.z,L.w);else m0.set(L,h,n,m);F0.scissor(L0.copy(m0).multiplyScalar(B6()).round())},this.getScissorTest=function(){return O8},this.setScissorTest=function(L){F0.setScissorTest(O8=L)},this.setOpaqueSort=function(L){I0=L},this.setTransparentSort=function(L){U8=L},this.getClearColor=function(L){return L.copy(H0.getClearColor())},this.setClearColor=function(){H0.setClearColor(...arguments)},this.getClearAlpha=function(){return H0.getClearAlpha()},this.setClearAlpha=function(){H0.setClearAlpha(...arguments)},this.clear=function(L=!0,h=!0,n=!0){let m=0;if(L){let d=!1;if(g!==null){let N0=g.texture.format;d=M.has(N0)}if(d){let N0=g.texture.type,z0=E.has(N0),q0=H0.getClearColor(),k0=H0.getClearAlpha(),T0=q0.r,x0=q0.g,o0=q0.b;if(z0)D[0]=T0,D[1]=x0,D[2]=o0,D[3]=k0,x.clearBufferuiv(x.COLOR,0,D);else z[0]=T0,z[1]=x0,z[2]=o0,z[3]=k0,x.clearBufferiv(x.COLOR,0,z)}else m|=x.COLOR_BUFFER_BIT}if(h)m|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(n)m|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)x.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),w=L},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",u0,!1),Q.removeEventListener("webglcontextcreationerror",C0,!1),R!==null)R.dispose();H0.dispose(),U0.dispose(),G0.dispose(),p0.dispose(),b0.dispose(),p8.dispose(),p.dispose(),k.dispose(),X0.dispose(),D0.dispose(),Z0.dispose(),M0.dispose(),M0.removeEventListener("sessionstart",vZ),M0.removeEventListener("sessionend",hZ),R9.stop()};function Y0(L){L.preventDefault(),l$("WebGLRenderer: Context Lost."),j=!0}function u0(){l$("WebGLRenderer: Context Restored."),j=!1;let L=F8.autoReset,h=a.enabled,n=a.autoUpdate,m=a.needsUpdate,d=a.type;R0(),F8.autoReset=L,a.enabled=h,a.autoUpdate=n,a.needsUpdate=m,a.type=d}function C0(L){y0("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function E0(L){let h=L.target;h.removeEventListener("dispose",E0),l0(h)}function l0(L){P8(L),b0.remove(L)}function P8(L){let h=b0.get(L).programs;if(h!==void 0){if(h.forEach(function(n){Z0.releaseProgram(n)}),L.isShaderMaterial||L.isNodeMaterial)Z0.releaseShaderCache(L)}}this.renderBufferDirect=function(L,h,n,m,d,N0){if(h===null)h=K6;let z0=d.isMesh&&d.matrixWorld.determinantAffine()<0,q0=uX(L,h,n,m,d);F0.setMaterial(m,z0);let k0=n.index,T0=1;if(m.wireframe===!0){if(k0=k.getWireframeAttribute(n),k0===void 0)return;T0=2}let x0=n.drawRange,o0=n.attributes.position,P0=x0.start*T0,s0=(x0.start+x0.count)*T0;if(N0!==null)P0=Math.max(P0,N0.start*T0),s0=Math.min(s0,(N0.start+N0.count)*T0);if(k0!==null)P0=Math.max(P0,0),s0=Math.min(s0,k0.count);else if(o0!==void 0&&o0!==null)P0=Math.max(P0,0),s0=Math.min(s0,o0.count);let z8=s0-P0;if(z8<0||z8===1/0)return;X0.setup(d,m,q0,n,k0);let D8,N8=S;if(k0!==null)D8=I.get(k0),N8=i,N8.setIndex(D8);if(d.isMesh)if(m.wireframe===!0)F0.setLineWidth(m.wireframeLinewidth*B6()),N8.setMode(x.LINES);else N8.setMode(x.TRIANGLES);else if(d.isLine){let m8=m.linewidth;if(m8===void 0)m8=1;if(F0.setLineWidth(m8*B6()),d.isLineSegments)N8.setMode(x.LINES);else if(d.isLineLoop)N8.setMode(x.LINE_LOOP);else N8.setMode(x.LINE_STRIP)}else if(d.isPoints)N8.setMode(x.POINTS);else if(d.isSprite)N8.setMode(x.TRIANGLES);if(d.isBatchedMesh)if(!G8.get("WEBGL_multi_draw")){let{_multiDrawStarts:m8,_multiDrawCounts:B0,_multiDrawCount:r8}=d,K8=k0?I.get(k0).bytesPerElement:1,V9=b0.get(m).currentProgram.getUniforms();for(let u8=0;u8<r8;u8++)V9.setValue(x,"_gl_DrawID",u8),N8.render(m8[u8]/K8,B0[u8])}else N8.renderMultiDraw(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount);else if(d.isInstancedMesh)N8.renderInstances(P0,z8,d.count);else if(n.isInstancedBufferGeometry){let m8=n._maxInstanceCount!==void 0?n._maxInstanceCount:1/0,B0=Math.min(n.instanceCount,m8);N8.renderInstances(P0,z8,B0)}else N8.render(P0,z8)};function N6(L,h,n,m){if(w!==null&&L.isNodeMaterial)w.setObject(m,L);if(I8===!0)s.setState(L,n,!1);if(L.transparent===!0&&L.side===Q6&&L.forceSinglePass===!1)L.side=c8,L.needsUpdate=!0,L7(L,h,m),L.side=X7,L.needsUpdate=!0,L7(L,h,m),L.side=Q6;else L7(L,h,m)}this.compile=function(L,h,n=null){if(n===null)n=L;if(w!==null)w.renderStart(L,h,n);if(_=G0.get(n),_.init(h),H.push(_),n.traverseVisible(function(d){if(d.isLight&&d.layers.test(h.layers)){if(_.pushLight(d),d.castShadow)_.pushShadow(d)}}),L!==n)L.traverseVisible(function(d){if(d.isLight&&d.layers.test(h.layers)){if(_.pushLight(d),d.castShadow)_.pushShadow(d)}});if(_.setupLights(),w!==null)w.updateLights(_.state.lightsArray);if(h8=this.localClippingEnabled,I8=s.init(this.clippingPlanes,h8),I8===!0)s.setGlobalState(this.clippingPlanes,h);if(w!==null)a.render(_.state.shadowsArray,n,h);let m=new Set;if(L.traverse(function(d){if(!(d.isMesh||d.isPoints||d.isLine||d.isSprite))return;let N0=d.material;if(N0)if(Array.isArray(N0))for(let z0=0;z0<N0.length;z0++){let q0=N0[z0];N6(q0,n,h,d),m.add(q0)}else N6(N0,n,h,d),m.add(N0)}),_=H.pop(),w!==null)w.renderEnd();return m},this.compileAsync=function(L,h,n=null){let m=this.compile(L,h,n);return new Promise((d)=>{function N0(){if(m.forEach(function(z0){let k0=b0.get(z0).currentProgram;if(k0===void 0||k0.isReady())m.delete(z0)}),m.size===0){d(L);return}setTimeout(N0,10)}if(G8.get("KHR_parallel_shader_compile")!==null)N0();else setTimeout(N0,10)})};let VQ=null;function pX(L){if(VQ)VQ(L)}function vZ(){R9.stop()}function hZ(){R9.start()}let R9=new oW;if(R9.setAnimationLoop(pX),typeof self!=="undefined")R9.setContext(self);this.setAnimationLoop=function(L){VQ=L,M0.setAnimationLoop(L),L===null?R9.stop():R9.start()},M0.addEventListener("sessionstart",vZ),M0.addEventListener("sessionend",hZ),this.render=function(L,h){if(h!==void 0&&h.isCamera!==!0){y0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(w!==null)w.renderStart(L,h);let n=M0.enabled===!0&&M0.isPresenting===!0,m=R!==null&&(g===null||n)&&R.begin(B,g);if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(h.parent===null&&h.matrixWorldAutoUpdate===!0)h.updateMatrixWorld();if(M0.enabled===!0&&M0.isPresenting===!0&&(R===null||R.isCompositing()===!1)){if(M0.cameraAutoUpdate===!0)M0.updateCamera(h);h=M0.getCamera()}if(L.isScene===!0)L.onBeforeRender(B,L,h,g);if(_=G0.get(L,H.length),_.init(h),_.state.textureUnits=p0.getTextureUnits(),H.push(_),z6.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),h.isArrayCamera)B8.setFromArrayCamera(h);else Z8.setFromProjectionMatrix(z6,d$,h.reversedDepth);if(h8=this.localClippingEnabled,I8=s.init(this.clippingPlanes,h8),A=U0.get(L,C.length),A.init(),C.push(A),this.info.render.frame++,M0.enabled===!0&&M0.isPresenting===!0){let z0=B.xr.getDepthSensingMesh();if(z0!==null)kQ(z0,h,-1/0,B.sortObjects)}if(kQ(L,h,0,B.sortObjects),A.finish(),w!==null)w.updateLights(_.state.lightsArray);if(B.sortObjects===!0)A.sort(I0,U8);if(a8=M0.enabled===!1||M0.isPresenting===!1||M0.hasDepthSensing()===!1,a8)H0.addToRenderList(A,L);if(this.info.autoReset===!0)this.info.reset();if(I8===!0)s.beginShadows();let d=_.state.shadowsArray;if(a.render(d,L,h),I8===!0)s.endShadows();if((m&&R.hasRenderPass())===!1){let{opaque:z0,transmissive:q0}=A;if(_.setupLights(),h.isArrayCamera){let k0=h.cameras;if(q0.length>0)for(let T0=0,x0=k0.length;T0<x0;T0++){let o0=k0[T0];xZ(z0,q0,L,o0)}if(a8)H0.render(L);for(let T0=0,x0=k0.length;T0<x0;T0++){let o0=k0[T0];bZ(A,L,o0,o0.viewport)}}else{if(q0.length>0)xZ(z0,q0,L,h);if(a8)H0.render(L);bZ(A,L,h)}}if(g!==null&&u===0)p0.updateMultisampleRenderTarget(g),p0.updateRenderTargetMipmap(g);if(m)R.end(B);if(L.isScene===!0)L.onAfterRender(B,L,h);if(X0.resetDefaultState(),e=-1,c=null,H.pop(),H.length>0){if(_=H[H.length-1],p0.setTextureUnits(_.state.textureUnits),I8===!0)s.setGlobalState(B.clippingPlanes,_.state.camera)}else _=null;if(C.pop(),C.length>0)A=C[C.length-1];else A=null;if(w!==null)w.renderEnd()};function kQ(L,h,n,m){if(L.visible===!1)return;if(L.layers.test(h.layers)){if(L.isGroup)n=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(h)}else if(L.isLight){if(_.pushLight(L),L.castShadow)_.pushShadow(L)}else if(L.isSprite){let z0=h.isArrayCamera?B8:Z8;if(!L.frustumCulled||L.intersectsFrustum(z0)){if(m)b8.setFromMatrixPosition(L.matrixWorld).applyMatrix4(z6);let q0=p.update(L),k0=L.material;if(k0.visible)A.push(L,q0,k0,n,b8.z,null,h)}}else if(L.isMesh||L.isLine||L.isPoints){let z0=h.isArrayCamera?B8:Z8;if(!L.frustumCulled||L.intersectsFrustum(z0)){let q0=p.update(L),k0=L.material;if(m){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();b8.copy(L.boundingSphere.center)}else{if(q0.boundingSphere===null)q0.computeBoundingSphere();b8.copy(q0.boundingSphere.center)}b8.applyMatrix4(L.matrixWorld).applyMatrix4(z6)}if(Array.isArray(k0)){let T0=q0.groups;for(let x0=0,o0=T0.length;x0<o0;x0++){let P0=T0[x0],s0=k0[P0.materialIndex];if(s0&&s0.visible)A.push(L,q0,s0,n,b8.z,P0,h)}}else if(k0.visible)A.push(L,q0,k0,n,b8.z,null,h)}}}let N0=L.children;for(let z0=0,q0=N0.length;z0<q0;z0++)kQ(N0[z0],h,n,m)}function bZ(L,h,n,m){let{opaque:d,transmissive:N0,transparent:z0}=L;if(_.setupLightsView(n),I8===!0)s.setGlobalState(B.clippingPlanes,n);if(m)F0.viewport(t.copy(m));if(d.length>0)a7(d,h,n);if(N0.length>0)a7(N0,h,n);if(z0.length>0)a7(z0,h,n);F0.buffers.depth.setTest(!0),F0.buffers.depth.setMask(!0),F0.buffers.color.setMask(!0),F0.setPolygonOffset(!1)}function xZ(L,h,n,m){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[m.id]===void 0){let P0=G8.has("EXT_color_buffer_half_float")||G8.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[m.id]=new O6(1,1,{generateMipmaps:!0,type:P0?b6:T6,minFilter:H7,samples:Math.max(4,f8.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a0.workingColorSpace})}let N0=_.state.transmissionRenderTarget[m.id],z0=m.viewport||t;N0.setSize(z0.z*B.transmissionResolutionScale,z0.w*B.transmissionResolutionScale);let q0=B.getRenderTarget(),k0=B.getActiveCubeFace(),T0=B.getActiveMipmapLevel();if(B.setRenderTarget(N0),B.getClearColor(J0),W0=B.getClearAlpha(),W0<1)B.setClearColor(16777215,0.5);if(B.clear(),a8)H0.render(n);let x0=B.toneMapping;B.toneMapping=v6;let o0=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(_.setupLightsView(m),I8===!0)s.setGlobalState(B.clippingPlanes,m);if(a7(L,n,m),p0.updateMultisampleRenderTarget(N0),p0.updateRenderTargetMipmap(N0),G8.has("WEBGL_multisampled_render_to_texture")===!1){let P0=!1;for(let s0=0,z8=h.length;s0<z8;s0++){let D8=h[s0],{object:N8,geometry:m8,material:B0,group:r8}=D8;if(B0.side===Q6&&N8.layers.test(m.layers)){let K8=B0.side;B0.side=c8,B0.needsUpdate=!0,gZ(N8,n,m,m8,B0,r8),B0.side=K8,B0.needsUpdate=!0,P0=!0}}if(P0===!0)p0.updateMultisampleRenderTarget(N0),p0.updateRenderTargetMipmap(N0)}if(B.setRenderTarget(q0,k0,T0),B.setClearColor(J0,W0),o0!==void 0)m.viewport=o0;B.toneMapping=x0}function a7(L,h,n){let m=h.isScene===!0?h.overrideMaterial:null;for(let d=0,N0=L.length;d<N0;d++){let z0=L[d],{object:q0,geometry:k0,group:T0}=z0,x0=z0.material;if(x0.allowOverride===!0&&m!==null)x0=m;if(q0.layers.test(n.layers))gZ(q0,h,n,k0,x0,T0)}}function gZ(L,h,n,m,d,N0){if(w!==null&&d.isNodeMaterial)w.setObject(L,d);if(L.onBeforeRender(B,h,n,m,d,N0),L.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),d.onBeforeRender(B,h,n,m,L,N0),d.transparent===!0&&d.side===Q6&&d.forceSinglePass===!1)d.side=c8,d.needsUpdate=!0,B.renderBufferDirect(n,h,m,d,L,N0),d.side=X7,d.needsUpdate=!0,B.renderBufferDirect(n,h,m,d,L,N0),d.side=Q6;else B.renderBufferDirect(n,h,m,d,L,N0);L.onAfterRender(B,h,n,m,d,N0)}function pZ(L){let h=0;for(let n of L)if(n.texture!==null)h++;return h}function L7(L,h,n){if(h.isScene!==!0)h=K6;let m=b0.get(L),d=_.state.lights,N0=_.state.shadowsArray,z0=d.state.version,q0=Z0.getParameters(L,d.state,N0,h,n,_.state.lightProbeGridArray),k0=Z0.getProgramCacheKey(q0),T0=m.programs;m.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?h.environment:null,m.fog=h.fog;let x0=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;if(m.envMap=p8.get(L.envMap||m.environment,x0),m.envMapRotation=m.environment!==null&&L.envMap===null?h.environmentRotation:L.envMapRotation,T0===void 0)L.addEventListener("dispose",E0),T0=new Map,m.programs=T0,m.programVariants=new Map;let o0=T0.get(k0);if(o0!==void 0){if(m.currentProgram===o0&&m.lightsStateVersion===z0)return uZ(L,q0),o0}else{if(q0.uniforms=Z0.getUniforms(L),w!==null&&L.isNodeMaterial)w.build(L,n,q0);L.onBeforeCompile(q0,B),o0=Z0.acquireProgram(q0,k0),T0.set(k0,o0),m.uniforms=q0.uniforms}let P0=m.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)P0.clippingPlanes=s.uniform;if(uZ(L,q0),m.needsLights=lX(L),m.lightsStateVersion=z0,m.needsLights)P0.ambientLightColor.value=d.state.ambient,P0.sunLights.value=d.state.sun,P0.sunLightShadows.value=d.state.sunShadow,P0.directionalLights.value=d.state.directional,P0.directionalLightShadows.value=d.state.directionalShadow,P0.spotLights.value=d.state.spot,P0.spotLightShadows.value=d.state.spotShadow,P0.rectAreaLights.value=d.state.rectArea,P0.ltc_1.value=d.state.rectAreaLTC1,P0.ltc_2.value=d.state.rectAreaLTC2,P0.pointLights.value=d.state.point,P0.pointLightShadows.value=d.state.pointShadow,P0.hemisphereLights.value=d.state.hemi,P0.sunShadowMatrix.value=d.state.sunShadowMatrix,P0.sunShadowCascade.value=d.state.sunShadowCascade,P0.directionalShadowMatrix.value=d.state.directionalShadowMatrix,P0.spotLightMatrix.value=d.state.spotLightMatrix,P0.spotLightMap.value=d.state.spotLightMap,P0.pointShadowMatrix.value=d.state.pointShadowMatrix;return m.numLightProbeGrids=pZ(_.state.lightProbeGridArray),m.currentProgram=o0,m.uniformsList=null,o0}function mX(L,h,n,m,d){let N0=b0.get(L),z0=N0.currentProgram.id+","+m+","+d,q0=N0.programVariants.get(z0);if(q0===void 0)q0=L7(L,h,n),N0.programVariants.set(z0,q0);else N0.currentProgram=q0,N0.uniformsList=null,N0.outputColorSpace=m,N0.toneMapping=d;return q0}function mZ(L){if(L.uniformsList===null){let h=L.currentProgram.getUniforms();L.uniformsList=i7.seqWithValue(h.seq,L.uniforms)}return L.uniformsList}function uZ(L,h){let n=b0.get(L);n.outputColorSpace=h.outputColorSpace,n.batching=h.batching,n.batchingColor=h.batchingColor,n.instancing=h.instancing,n.instancingColor=h.instancingColor,n.instancingMorph=h.instancingMorph,n.skinning=h.skinning,n.morphTargets=h.morphTargets,n.morphNormals=h.morphNormals,n.morphColors=h.morphColors,n.morphTargetsCount=h.morphTargetsCount,n.numClippingPlanes=h.numClippingPlanes,n.numIntersection=h.numClipIntersection,n.vertexAlphas=h.vertexAlphas,n.vertexTangents=h.vertexTangents,n.toneMapping=h.toneMapping}function uX(L,h,n,m,d){if(h.isScene!==!0)h=K6;p0.resetTextureUnits();let N0=h.fog,z0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?h.environment:null,q0=g===null?B.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:a0.workingColorSpace,k0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,T0=p8.get(m.envMap||z0,k0),x0=m.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,o0=!!n.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),P0=!!n.morphAttributes.position,s0=!!n.morphAttributes.normal,z8=!!n.morphAttributes.color,D8=v6;if(m.toneMapped){if(g===null||g.isXRRenderTarget===!0)D8=B.toneMapping}let N8=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,m8=N8!==void 0?N8.length:0,B0=b0.get(m),r8=_.state.lights;if(I8===!0){if(h8===!0||L!==c){let R8=L===c&&m.id===e;s.setState(m,L,R8)}}let K8=!1,V9=!1;if(m.version===B0.__version){if(B0.needsLights&&B0.lightsStateVersion!==r8.state.version)K8=!0;else if(d.isBatchedMesh&&B0.batching===!1)K8=!0;else if(!d.isBatchedMesh&&B0.batching===!0)K8=!0;else if(d.isBatchedMesh&&B0.batchingColor===!0&&d._colorsTexture===null)K8=!0;else if(d.isBatchedMesh&&B0.batchingColor===!1&&d._colorsTexture!==null)K8=!0;else if(d.isInstancedMesh&&B0.instancing===!1)K8=!0;else if(!d.isInstancedMesh&&B0.instancing===!0)K8=!0;else if(d.isSkinnedMesh&&B0.skinning===!1)K8=!0;else if(!d.isSkinnedMesh&&B0.skinning===!0)K8=!0;else if(d.isInstancedMesh&&B0.instancingColor===!0&&d.instanceColor===null)K8=!0;else if(d.isInstancedMesh&&B0.instancingColor===!1&&d.instanceColor!==null)K8=!0;else if(d.isInstancedMesh&&B0.instancingMorph===!0&&d.morphTexture===null)K8=!0;else if(d.isInstancedMesh&&B0.instancingMorph===!1&&d.morphTexture!==null)K8=!0;else if(B0.envMap!==T0)K8=!0;else if(m.fog===!0&&B0.fog!==N0)K8=!0;else if(B0.numClippingPlanes!==void 0&&(B0.numClippingPlanes!==s.numPlanes||B0.numIntersection!==s.numIntersection))K8=!0;else if(B0.vertexAlphas!==x0)K8=!0;else if(B0.vertexTangents!==o0)K8=!0;else if(B0.morphTargets!==P0)K8=!0;else if(B0.morphNormals!==s0)K8=!0;else if(B0.morphColors!==z8)K8=!0;else if(B0.morphTargetsCount!==m8)K8=!0;else if(B0.numLightProbeGrids!==pZ(_.state.lightProbeGridArray))K8=!0;else if(B0.outputColorSpace!==q0||B0.toneMapping!==D8)V9=!0}else K8=!0,B0.__version=m.version;let u8=B0.currentProgram;if(K8===!0||V9===!0){if(u8=V9===!0?mX(m,h,d,q0,D8):L7(m,h,d),w&&m.isNodeMaterial)w.onUpdateProgram(m,u8,B0)}let r7=!1,Z9=!1,k9=!1,t0=u8.getUniforms(),y8=B0.uniforms;if(F0.useProgram(u8.program))r7=!0,Z9=!0,k9=!0;if(m.id!==e)e=m.id,Z9=!0;if(r7||c!==L){if(F0.buffers.depth.getReversed()&&L.reversedDepth!==!0)L._reversedDepth=!0,L.updateProjectionMatrix();t0.setValue(x,"projectionMatrix",L.projectionMatrix),t0.setValue(x,"viewMatrix",L.matrixWorldInverse);let w8=t0.map.cameraPosition;if(w8!==void 0)w8.setValue(x,A8.setFromMatrixPosition(L.matrixWorld));if(f8.logarithmicDepthBuffer)t0.setValue(x,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)t0.setValue(x,"isOrthographic",L.isOrthographicCamera===!0);if(c!==L)c=L,Z9=!0,k9=!0}if(B0.needsLights){if(r8.state.sunShadowMap.length>0)t0.setValue(x,"sunShadowMap",r8.state.sunShadowMap,p0);if(r8.state.directionalShadowMap.length>0)t0.setValue(x,"directionalShadowMap",r8.state.directionalShadowMap,p0);if(r8.state.spotShadowMap.length>0)t0.setValue(x,"spotShadowMap",r8.state.spotShadowMap,p0);if(r8.state.pointShadowMap.length>0)t0.setValue(x,"pointShadowMap",r8.state.pointShadowMap,p0)}if(d.isSkinnedMesh){t0.setOptional(x,d,"bindMatrix"),t0.setOptional(x,d,"bindMatrixInverse");let R8=d.skeleton;if(R8){if(R8.boneTexture===null)R8.computeBoneTexture();t0.setValue(x,"boneTexture",R8.boneTexture,p0)}}if(d.isBatchedMesh){if(t0.setOptional(x,d,"batchingTexture"),t0.setValue(x,"batchingTexture",d._matricesTexture,p0),t0.setOptional(x,d,"batchingIdTexture"),t0.setValue(x,"batchingIdTexture",d._indirectTexture,p0),t0.setOptional(x,d,"batchingColorTexture"),d._colorsTexture!==null)t0.setValue(x,"batchingColorTexture",d._colorsTexture,p0)}let I6=n.morphAttributes;if(I6.position!==void 0||I6.normal!==void 0||I6.color!==void 0)w0.update(d,n,u8);if(Z9||B0.receiveShadow!==d.receiveShadow)B0.receiveShadow=d.receiveShadow,t0.setValue(x,"receiveShadow",d.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&h.environment!==null)y8.envMapIntensity.value=h.environmentIntensity;if(y8.dfgLUT!==void 0)y8.dfgLUT.value=wG();if(Z9){if(t0.setValue(x,"toneMappingExposure",B.toneMappingExposure),B0.needsLights)dX(y8,k9);if(N0&&m.fog===!0)Q0.refreshFogUniforms(y8,N0);if(Q0.refreshMaterialUniforms(y8,m,j0,S0,_.state.transmissionRenderTarget[L.id]),B0.needsLights&&B0.numLightProbeGrids>0){let R8=P,w8=0;for(let S6 of _.state.lightProbeGridArray){if(S6.texture===null)continue;R8.textures[w8]=S6.texture,R8.min[w8]=S6.boundingBox.min,R8.max[w8]=S6.boundingBox.max,R8.resolution[w8]=S6.resolution,R8.intensity[w8]=S6.intensity,w8++}for(let S6 in R8)R8[S6].length=w8;y8.probesSH.value=R8.textures,y8.probesMin.value=R8.min,y8.probesMax.value=R8.max,y8.probesResolution.value=R8.resolution,y8.probesIntensity.value=R8.intensity}i7.upload(x,mZ(B0),y8,p0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)i7.upload(x,mZ(B0),y8,p0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)t0.setValue(x,"center",d.center);if(t0.setValue(x,"modelViewMatrix",d.modelViewMatrix),t0.setValue(x,"normalMatrix",d.normalMatrix),t0.setValue(x,"modelMatrix",d.matrixWorld),m.uniformsGroups!==void 0){let R8=m.uniformsGroups;for(let w8=0,S6=R8.length;w8<S6;w8++){let lZ=R8[w8];D0.update(lZ,u8),D0.bind(lZ,u8)}}return u8}function dX(L,h){L.ambientLightColor.needsUpdate=h,L.sunLights.needsUpdate=h,L.sunLightShadows.needsUpdate=h,L.directionalLights.needsUpdate=h,L.directionalLightShadows.needsUpdate=h,L.pointLights.needsUpdate=h,L.pointLightShadows.needsUpdate=h,L.spotLights.needsUpdate=h,L.spotLightShadows.needsUpdate=h,L.rectAreaLights.needsUpdate=h,L.hemisphereLights.needsUpdate=h}function lX(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return u},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(L,h,n){let m=b0.get(L);if(m.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;b0.get(L.texture).__webglTexture=h,b0.get(L.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:n,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,h){let n=b0.get(L);n.__webglFramebuffer=h,n.__useDefaultFramebuffer=h===void 0},this.setRenderTarget=function(L,h=0,n=0){g=L,b=h,u=n;let m=null,d=!1,N0=!1;if(L){let q0=b0.get(L);if(q0.__useDefaultFramebuffer!==void 0){F0.bindFramebuffer(x.FRAMEBUFFER,q0.__webglFramebuffer),t.copy(L.viewport),L0.copy(L.scissor),V0=L.scissorTest,F0.viewport(t),F0.scissor(L0),F0.setScissorTest(V0),e=-1;return}else if(q0.__webglFramebuffer===void 0)p0.setupRenderTarget(L);else if(q0.__hasExternalTextures)p0.rebindTextures(L,b0.get(L.texture).__webglTexture,b0.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let x0=L.depthTexture;if(q0.__boundDepthTexture!==x0){if(x0!==null&&b0.has(x0)&&(L.width!==x0.image.width||L.height!==x0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");p0.setupDepthRenderbuffer(L)}}let k0=L.texture;if(k0.isData3DTexture||k0.isDataArrayTexture||k0.isCompressedArrayTexture)N0=!0;let T0=b0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(T0[h]))m=T0[h][n];else m=T0[h];d=!0}else if(L.samples>0&&p0.useMultisampledRTT(L)===!1)m=b0.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(T0))m=T0[n];else m=T0;t.copy(L.viewport),L0.copy(L.scissor),V0=L.scissorTest}else t.copy(n0).multiplyScalar(j0).round(),L0.copy(m0).multiplyScalar(j0).round(),V0=O8;if(n!==0)m=y;if(F0.bindFramebuffer(x.FRAMEBUFFER,m))F0.drawBuffers(L,m);if(F0.viewport(t),F0.scissor(L0),F0.setScissorTest(V0),d){let q0=b0.get(L.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+h,q0.__webglTexture,n)}else if(N0){let q0=h;for(let k0=0;k0<L.textures.length;k0++){let T0=b0.get(L.textures[k0]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+k0,T0.__webglTexture,n,q0)}}else if(L!==null&&n!==0){let q0=b0.get(L.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,q0.__webglTexture,n)}e=-1};function dZ(L){let h=b0.get(L);if(h.__readFormat!==L.format||h.__readType!==L.type)h.__readFormat=L.format,h.__readType=L.type,h.__formatReadable=f8.textureFormatReadable(L.format),h.__typeReadable=f8.textureTypeReadable(L.type);return h}if(this.readRenderTargetPixels=function(L,h,n,m,d,N0,z0,q0=0){if(!(L&&L.isWebGLRenderTarget)){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let k0=b0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&z0!==void 0)k0=k0[z0];if(Array.isArray(k0))k0=k0[0];if(k0){let T0=F0.getBoundFramebuffer(x.READ_FRAMEBUFFER);F0.bindFramebuffer(x.READ_FRAMEBUFFER,k0);try{let x0=L.textures[q0],o0=x0.format,P0=x0.type;if(L.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+q0);let s0=dZ(x0);if(s0.__formatReadable===!1){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(s0.__typeReadable===!1){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(h>=0&&h<=L.width-m&&(n>=0&&n<=L.height-d))x.readPixels(h,n,m,d,$0.convert(o0),$0.convert(P0),N0)}finally{F0.bindFramebuffer(x.READ_FRAMEBUFFER,T0)}}},this.readRenderTargetPixelsAsync=async function(L,h,n,m,d,N0,z0,q0=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k0=b0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&z0!==void 0)k0=k0[z0];if(Array.isArray(k0))k0=k0[0];if(k0)if(h>=0&&h<=L.width-m&&(n>=0&&n<=L.height-d)){let T0=F0.getBoundFramebuffer(x.READ_FRAMEBUFFER);F0.bindFramebuffer(x.READ_FRAMEBUFFER,k0);let x0=L.textures[q0],o0=x0.format,P0=x0.type;if(L.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+q0);let s0=dZ(x0);if(s0.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(s0.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let z8=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,z8),x.bufferData(x.PIXEL_PACK_BUFFER,N0.byteLength,x.STREAM_READ),x.readPixels(h,n,m,d,$0.convert(o0),$0.convert(P0),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),F0.bindFramebuffer(x.READ_FRAMEBUFFER,T0);let D8=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await OW(x,D8,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,z8),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,N0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(z8),x.deleteSync(D8),N0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,h=null,n=0){let m=Math.pow(2,-n),d=Math.floor(L.image.width*m),N0=Math.floor(L.image.height*m),z0=h!==null?h.x:0,q0=h!==null?h.y:0;p0.setTexture2D(L,0),F0.activeTexture(x.TEXTURE0),x.copyTexSubImage2D(x.TEXTURE_2D,n,0,0,z0,q0,d,N0),F0.unbindTexture()},this.copyTextureToTexture=function(L,h,n=null,m=null,d=0,N0=0){let z0,q0,k0,T0,x0,o0,P0,s0,z8,D8=L.isCompressedTexture?L.mipmaps[N0]:L.image;if(n!==null)z0=n.max.x-n.min.x,q0=n.max.y-n.min.y,k0=n.isBox3?n.max.z-n.min.z:1,T0=n.min.x,x0=n.min.y,o0=n.isBox3?n.min.z:0;else{let t0=Math.pow(2,-d);if(z0=Math.floor(L.width*t0),q0=Math.floor(L.height*t0),L.isDataArrayTexture)k0=D8.depth;else if(L.isData3DTexture)k0=Math.floor(D8.depth*t0);else k0=1;T0=0,x0=0,o0=0}if(m!==null)P0=m.x,s0=m.y,z8=m.z;else P0=0,s0=0,z8=0;let N8=$0.convert(h.format),m8=$0.convert(h.type),B0;if(h.isData3DTexture)p0.setTexture3D(h,0),B0=x.TEXTURE_3D;else if(h.isDataArrayTexture||h.isCompressedArrayTexture)p0.setTexture2DArray(h,0),B0=x.TEXTURE_2D_ARRAY;else p0.setTexture2D(h,0),B0=x.TEXTURE_2D;F0.activeTexture(x.TEXTURE0),F0.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,h.flipY),F0.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),F0.pixelStorei(x.UNPACK_ALIGNMENT,h.unpackAlignment);let r8=F0.getParameter(x.UNPACK_ROW_LENGTH),K8=F0.getParameter(x.UNPACK_IMAGE_HEIGHT),V9=F0.getParameter(x.UNPACK_SKIP_PIXELS),u8=F0.getParameter(x.UNPACK_SKIP_ROWS),r7=F0.getParameter(x.UNPACK_SKIP_IMAGES);F0.pixelStorei(x.UNPACK_ROW_LENGTH,D8.width),F0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,D8.height),F0.pixelStorei(x.UNPACK_SKIP_PIXELS,T0),F0.pixelStorei(x.UNPACK_SKIP_ROWS,x0),F0.pixelStorei(x.UNPACK_SKIP_IMAGES,o0);let Z9=L.isDataArrayTexture||L.isData3DTexture,k9=h.isDataArrayTexture||h.isData3DTexture;if(L.isDepthTexture){let t0=b0.get(L),y8=b0.get(h),I6=b0.get(t0.__renderTarget),R8=b0.get(y8.__renderTarget);F0.bindFramebuffer(x.READ_FRAMEBUFFER,I6.__webglFramebuffer),F0.bindFramebuffer(x.DRAW_FRAMEBUFFER,R8.__webglFramebuffer);for(let w8=0;w8<k0;w8++){if(Z9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,b0.get(L).__webglTexture,d,o0+w8),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,b0.get(h).__webglTexture,N0,z8+w8);x.blitFramebuffer(T0,x0,T0+z0,x0+q0,P0,s0,P0+z0,s0+q0,x.DEPTH_BUFFER_BIT,x.NEAREST)}F0.bindFramebuffer(x.READ_FRAMEBUFFER,null),F0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(d!==0||L.isRenderTargetTexture||b0.has(L)){let t0=b0.get(L),y8=b0.get(h);F0.bindFramebuffer(x.READ_FRAMEBUFFER,f),F0.bindFramebuffer(x.DRAW_FRAMEBUFFER,T);for(let I6=0;I6<k0;I6++){if(Z9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,t0.__webglTexture,d,o0+I6);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,t0.__webglTexture,d);if(k9)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,y8.__webglTexture,N0,z8+I6);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,y8.__webglTexture,N0);if(d!==0)x.blitFramebuffer(T0,x0,T0+z0,x0+q0,P0,s0,P0+z0,s0+q0,x.COLOR_BUFFER_BIT,x.NEAREST);else if(k9)x.copyTexSubImage3D(B0,N0,P0,s0,z8+I6,T0,x0,z0,q0);else x.copyTexSubImage2D(B0,N0,P0,s0,T0,x0,z0,q0)}F0.bindFramebuffer(x.READ_FRAMEBUFFER,null),F0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(k9)if(L.isDataTexture||L.isData3DTexture)x.texSubImage3D(B0,N0,P0,s0,z8,z0,q0,k0,N8,m8,D8.data);else if(h.isCompressedArrayTexture)x.compressedTexSubImage3D(B0,N0,P0,s0,z8,D8.width,D8.height,k0,N8,D8.data);else x.texSubImage3D(B0,N0,P0,s0,z8,z0,q0,k0,N8,m8,D8);else if(L.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,N0,P0,s0,z0,q0,N8,m8,D8.data);else if(L.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,N0,P0,s0,D8.width,D8.height,N8,D8.data);else x.texSubImage2D(x.TEXTURE_2D,N0,P0,s0,z0,q0,N8,m8,D8);if(F0.pixelStorei(x.UNPACK_ROW_LENGTH,r8),F0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,K8),F0.pixelStorei(x.UNPACK_SKIP_PIXELS,V9),F0.pixelStorei(x.UNPACK_SKIP_ROWS,u8),F0.pixelStorei(x.UNPACK_SKIP_IMAGES,r7),N0===0&&h.generateMipmaps===!0&&h.mipmapsAutoUpdate===!0)x.generateMipmap(B0);F0.unbindTexture()},this.initRenderTarget=function(L){if(b0.get(L).__webglFramebuffer===void 0)p0.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)p0.setTextureCube(L,0);else if(L.isData3DTexture)p0.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)p0.setTexture2DArray(L,0);else p0.setTexture2D(L,0);F0.unbindTexture()},this.resetState=function(){b=0,u=0,g=null,F0.reset(),X0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return d$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=a0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=a0._getUnpackColorSpace()}}var E9={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},Q8=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +200€",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+100€ Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],DX=[0,50,100,200],LZ=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra 200€.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras 200€).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras 200€).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras 200€.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras 150€.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas 75€.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas 25€ por cada casa y 100€ por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das 25€ a cada jugador.",action:"payEach",amount:25}],MZ=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras 200€.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras 100€.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas 50€.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras 30€ de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras 50€.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas 100€.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras 100€.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas 50€.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: 40€ por casa y 115€ por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra 200€.",action:"moveTo",target:0}],O9=[{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna 3D",color:"#16a34a",hex:2278750},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco 3D",color:"#8b5cf6",hex:9133302},{id:"car",emoji:"\uD83C\uDFCE️",label:"Deportivo 3D",color:"#dc2626",hex:15680580},{id:"crown",emoji:"\uD83D\uDC51",label:"Corona Oro 3D",color:"#eab308",hex:16436245},{id:"guitar",emoji:"\uD83C\uDFB8",label:"Guitarra 3D",color:"#ea580c",hex:16347926},{id:"bag",emoji:"\uD83C\uDF92",label:"Mochila IES 3D",color:"#2563eb",hex:3900150}];var EX={type:"change"},BZ={type:"start"},RX={type:"end"},WQ=new N7,OX=new F6,TG=Math.cos(70*Y6.DEG2RAD),j8=new v,Z6=2*Math.PI,W8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zZ=0.000001;class AZ extends aJ{constructor(J,Q=null){super(J,Q);if(this.state=W8.NONE,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Y9.ROTATE,MIDDLE:Y9.DOLLY,RIGHT:Y9.PAN},this.touches={ONE:H9.ROTATE,TWO:H9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new E6,this._lastTargetPosition=new v,this._quat=new E6().setFromUnitVectors(J.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new c7,this._sphericalDelta=new c7,this._scale=1,this._panOffset=new v,this._rotateStart=new _0,this._rotateEnd=new _0,this._rotateDelta=new _0,this._panStart=new _0,this._panEnd=new _0,this._panDelta=new _0,this._dollyStart=new _0,this._dollyEnd=new _0,this._dollyDelta=new _0,this._dollyDirection=new v,this._mouse=new _0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jG.bind(this),this._onPointerDown=SG.bind(this),this._onPointerUp=fG.bind(this),this._onContextMenu=pG.bind(this),this._onMouseWheel=hG.bind(this),this._onKeyDown=bG.bind(this),this._onTouchStart=xG.bind(this),this._onTouchMove=gG.bind(this),this._onMouseDown=yG.bind(this),this._onMouseMove=vG.bind(this),this._interceptControlDown=mG.bind(this),this._interceptControlUp=uG.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=W8.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(EX),this.update(),this.state=W8.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if(j8.copy(Q).sub(this.target),j8.applyQuaternion(this._quat),this._spherical.setFromVector3(j8),this.autoRotate&&this.state===W8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=Z6;else if($>Math.PI)$-=Z6;if(Z<-Math.PI)Z+=Z6;else if(Z>Math.PI)Z-=Z6;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let W=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=W!=this._spherical.radius}if(j8.setFromSpherical(this._spherical),j8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(j8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let W=null;if(this.object.isPerspectiveCamera){let X=j8.length();W=this._clampDistance(X*this._scale);let U=X-W;this.object.position.addScaledVector(this._dollyDirection,U),this.object.updateMatrixWorld(),K=!!U}else if(this.object.isOrthographicCamera){let X=new v(this._mouse.x,this._mouse.y,0);X.unproject(this.object);let U=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=U!==this.object.zoom;let Y=new v(this._mouse.x,this._mouse.y,0);Y.unproject(this.object),this.object.position.sub(Y).add(X),this.object.updateMatrixWorld(),W=j8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(W!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(W).add(this.object.position);else if(WQ.origin.copy(this.object.position),WQ.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(WQ.direction))<TG)this.object.lookAt(this.target);else OX.setFromNormalAndCoplanarPoint(this.object.up,this.target),WQ.intersectPlane(OX,this.target)}else if(this.object.isOrthographicCamera){let W=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),W!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>zZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zZ||this._lastTargetPosition.distanceToSquared(this.target)>zZ)return this.dispatchEvent(EX),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return Z6/60*this.autoRotateSpeed*J;else return Z6/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){j8.setFromMatrixColumn(Q,0),j8.multiplyScalar(-J),this._panOffset.add(j8)}_panUp(J,Q){if(this.screenSpacePanning===!0)j8.setFromMatrixColumn(Q,1);else j8.setFromMatrixColumn(Q,0),j8.crossVectors(this.object.up,j8);j8.multiplyScalar(J),this._panOffset.add(j8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;j8.copy(Z).sub(this.target);let K=j8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,W=$.width,X=$.height;this._mouse.x=Z/W*2-1,this._mouse.y=-(K/X)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientY),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(Z6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(Z6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(Z6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-Z6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(Z6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-Z6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(Z6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(Z6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let W=(J.pageX+Q.x)*0.5,X=(J.pageY+Q.y)*0.5;this._updateZoomParameters(W,X)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new _0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function SG(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function jG(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function fG(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(RX),this.state=W8.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function yG(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case Y9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=W8.DOLLY;break;case Y9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=W8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=W8.ROTATE}break;case Y9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=W8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=W8.PAN}break;default:this.state=W8.NONE}if(this.state!==W8.NONE)this.dispatchEvent(BZ)}function vG(J){switch(this.state){case W8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case W8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case W8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function hG(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==W8.NONE)return;J.preventDefault(),this.dispatchEvent(BZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(RX)}function bG(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function xG(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case H9.ROTATE:if(this.enableRotate===!1){this.state=W8.NONE;break}this._handleTouchStartRotate(J),this.state=W8.TOUCH_ROTATE;break;case H9.PAN:if(this.enablePan===!1){this.state=W8.NONE;break}this._handleTouchStartPan(J),this.state=W8.TOUCH_PAN;break;default:this.state=W8.NONE}break;case 2:switch(this.touches.TWO){case H9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=W8.TOUCH_DOLLY_PAN;break;case H9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=W8.TOUCH_DOLLY_ROTATE;break;default:this.state=W8.NONE}break;default:this.state=W8.NONE}if(this.state!==W8.NONE)this.dispatchEvent(BZ)}function gG(J){switch(this._trackPointer(J),this.state){case W8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case W8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case W8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case W8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=W8.NONE}}function pG(J){if(this.enabled===!1)return;J.preventDefault()}function mG(J){if(J.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function uG(J){if(J.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function H6(J,Q){let $=document.createElement("canvas");return $.width=J,$.height=Q,$}function G6(J,Q=8,$=1,Z=1){let K=new gJ(J);if(K.colorSpace=jJ,K.anisotropy=Q,$!==1||Z!==1)K.wrapS=f7,K.wrapT=f7,K.repeat.set($,Z);return K.needsUpdate=!0,K}function XQ(J,Q,$,Z,K,W,X=3){let U=Q.split(" "),Y=[],G="";for(let F of U){let O=G?`${G} ${F}`:F;if(J.measureText(O).width>K&&G)Y.push(G),G=F;else G=O}if(G)Y.push(G);let N=Y.slice(0,X),q=(N.length-1)*W;N.forEach((F,O)=>{J.fillText(F,$,Z-q/2+O*W)})}function VX(J=3,Q=2){let Z=H6(256,256),K=Z.getContext("2d");K.fillStyle="#9c3d22",K.fillRect(0,0,256,256);let W=8,X=8,U=256/W,Y=256/X;for(let G=0;G<W;G++)for(let N=0;N<X;N++){let q=N*Y+(G%2?Y*0.5:0),F=G*U,O=K.createLinearGradient(q,F,q+Y,F),V=(G*7+N*13)%19-9;O.addColorStop(0,`rgb(${145+V}, ${56+V*0.4}, ${32+V*0.3})`),O.addColorStop(0.5,`rgb(${205+V}, ${92+V*0.4}, ${56+V*0.3})`),O.addColorStop(1,`rgb(${128+V}, ${45+V*0.3}, ${25+V*0.2})`),K.fillStyle=O,K.beginPath(),K.roundRect(q%256,F+1,Y-1,U-2,4),K.fill(),K.fillStyle="rgba(40, 12, 5, 0.38)",K.fillRect(0,F+U-3,256,3)}return G6(Z,4,J,Q)}function IZ(J="#f5efe2",Q=2,$=2){let K=H6(256,256),W=K.getContext("2d");W.fillStyle=J,W.fillRect(0,0,256,256);for(let X=0;X<1800;X++){let U=Math.random()*0.055;W.fillStyle=Math.random()>0.5?`rgba(255,255,255,${U})`:`rgba(90,70,45,${U})`,W.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*3,2+Math.random()*3)}return G6(K,4,Q,$)}function kX(J=3,Q=2){let Z=H6(256,256),K=Z.getContext("2d");K.fillStyle="#d6c7b2",K.fillRect(0,0,256,256);let W=10,X=5,U=256/W,Y=256/X;for(let G=0;G<W;G++)for(let N=-1;N<=X;N++){let q=N*Y+(G%2?Y*0.5:0),F=G*U,O=(G*17+N*29)%24-12;K.fillStyle=`rgb(${172+O}, ${84+O*0.5}, ${54+O*0.4})`,K.fillRect(q+2,F+2,Y-4,U-4)}return G6(Z,4,J,Q)}function UQ(J=8,Q=8){let Z=H6(256,256),K=Z.getContext("2d");K.fillStyle="#475569",K.fillRect(0,0,256,256);let W=8,X=8,U=256/W,Y=256/X;for(let G=0;G<W;G++)for(let N=0;N<X;N++){let q=N*Y+(G%2?Y*0.45:0),F=G*U,O=148+(G*11+N*19)%36;K.fillStyle=`rgb(${O}, ${O-6}, ${O-14})`,K.beginPath(),K.roundRect(q%256+2,F+2,Y-4,U-4,4),K.fill()}return G6(Z,8,J,Q)}function LX(J=!1){let $=H6(256,256),Z=$.getContext("2d");Z.fillStyle="#cbd5e1",Z.fillRect(0,0,256,256);for(let K=0;K<6;K++)for(let W=0;W<4;W++){let X=10+W*60,U=10+K*41,Y=(K*3+W*5)%3!==0,G=Z.createLinearGradient(X,U,X,U+30);if(Y&&J)G.addColorStop(0,"#fef08a"),G.addColorStop(1,"#f59e0b");else G.addColorStop(0,"#0f2942"),G.addColorStop(0.45,"#38bdf8"),G.addColorStop(1,"#0c4a6e");Z.fillStyle=G,Z.fillRect(X,U,48,30),Z.strokeStyle="#334155",Z.lineWidth=3,Z.strokeRect(X,U,48,30)}return G6($,4)}function MX(){let J=H6(512,320),Q=J.getContext("2d");return Q.fillStyle="#2d6a4f",Q.fillRect(0,0,512,320),Q.fillStyle="#40916c",Q.fillRect(22,22,468,276),Q.strokeStyle="#ffffff",Q.lineWidth=6,Q.strokeRect(22,22,468,276),Q.beginPath(),Q.moveTo(256,22),Q.lineTo(256,298),Q.stroke(),Q.beginPath(),Q.arc(256,160,44,0,Math.PI*2),Q.stroke(),Q.fillStyle="#b45309",Q.fillRect(22,108,76,104),Q.fillRect(414,108,76,104),Q.strokeRect(22,108,76,104),Q.strokeRect(414,108,76,104),Q.beginPath(),Q.arc(98,160,52,-Math.PI/2,Math.PI/2),Q.stroke(),Q.beginPath(),Q.arc(414,160,52,Math.PI/2,-Math.PI/2),Q.stroke(),G6(J,4)}function zX(){let J=H6(256,256),Q=J.getContext("2d");Q.fillStyle="#272c35",Q.fillRect(0,0,256,256);for(let $=0;$<1600;$++){let Z=32+Math.floor(Math.random()*28);Q.fillStyle=`rgb(${Z},${Z+2},${Z+5})`,Q.fillRect(Math.random()*256,Math.random()*256,2,2)}return Q.fillStyle="rgba(241, 245, 249, 0.72)",Q.fillRect(122,18,12,76),Q.fillRect(122,148,12,76),G6(J,8,1,14)}function BX(){let J=H6(512,512),Q=J.getContext("2d");Q.fillStyle="#472815",Q.fillRect(0,0,512,512);for(let $=0;$<512;$+=2){let Z=Math.sin($*0.065)*16+Math.sin($*0.22)*5+(Math.random()-0.5)*8;Q.fillStyle=`rgb(${82+Z}, ${48+Z*0.55}, ${26+Z*0.3})`,Q.fillRect(0,$,512,2)}Q.strokeStyle="rgba(32,16,6,0.28)",Q.lineWidth=3;for(let $=0;$<5;$++)Q.beginPath(),Q.ellipse(80+$*95,90+$*113%340,26,9,0.1,0,Math.PI*2),Q.stroke();return G6(J,4,3,3)}function p9(J,Q,$,Z="#ffffff",K=""){let W=H6(512,160),X=W.getContext("2d"),U=X.createLinearGradient(0,0,512,160);if(U.addColorStop(0,Q),U.addColorStop(1,"#090d16"),X.fillStyle=U,X.fillRect(0,0,512,160),X.strokeStyle=Z,X.lineWidth=10,X.strokeRect(8,8,496,144),X.strokeStyle="rgba(255,255,255,0.25)",X.lineWidth=3,X.strokeRect(18,18,476,124),X.fillStyle=$,X.textAlign="center",X.textBaseline="middle",X.font=K?"900 48px system-ui, sans-serif":"900 54px system-ui, sans-serif",X.fillText(J,256,K?66:84,456),K)X.fillStyle=Z,X.font="800 24px system-ui, sans-serif",X.fillText(K,256,118,440);return G6(W,4)}function PZ(J){let Q=H6(512,512),$=Q.getContext("2d"),Z=$.createLinearGradient(0,0,0,512);if(J)Z.addColorStop(0,"#040714"),Z.addColorStop(0.52,"#0c1534"),Z.addColorStop(0.82,"#1a234e"),Z.addColorStop(1,"#1e1b3a");else Z.addColorStop(0,"#1d6fb8"),Z.addColorStop(0.45,"#68b5e8"),Z.addColorStop(0.78,"#cde7f7"),Z.addColorStop(0.94,"#fde6be"),Z.addColorStop(1,"#f8cfa0");if($.fillStyle=Z,$.fillRect(0,0,512,512),J)for(let K=0;K<420;K++){let W=Math.random()*512,X=Math.random()*340,U=Math.random()<0.12?1.8:0.9;$.fillStyle=`rgba(255,255,255,${0.4+Math.random()*0.6})`,$.beginPath(),$.arc(W,X,U,0,Math.PI*2),$.fill()}return G6(Q,2)}function AX(J){let $=J.id%10===0?384:256,Z=384,K=H6($,384),W=K.getContext("2d");if(J.type==="station"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#131026"),X.addColorStop(1,"#291c4e"),W.fillStyle=X}else if(J.type==="festivity"){let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#fff7ed"),X.addColorStop(1,"#fed7aa"),W.fillStyle=X}else if(J.type==="go"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#dcfce7"),X.addColorStop(1,"#bbf7d0"),W.fillStyle=X}else if(J.type==="jail")W.fillStyle="#e5e7eb";else if(J.type==="parking"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#ecfccb"),X.addColorStop(1,"#fef08a"),W.fillStyle=X}else if(J.type==="gojail"){let X=W.createLinearGradient(0,0,$,384);X.addColorStop(0,"#fee2e2"),X.addColorStop(1,"#fecaca"),W.fillStyle=X}else{let X=W.createLinearGradient(0,0,0,384);X.addColorStop(0,"#f6f8f1"),X.addColorStop(1,"#e8efe2"),W.fillStyle=X}W.fillRect(0,0,$,384),W.fillStyle="rgba(0,0,0,0.025)";for(let X=0;X<160;X++)W.fillRect(Math.random()*$,Math.random()*384,2,2);if(W.strokeStyle="#1b2b21",W.lineWidth=8,W.strokeRect(4,4,$-8,376),W.textAlign="center",W.textBaseline="middle",J.type==="property"){let X=E9[J.group];W.fillStyle=X.bg,W.fillRect(8,8,$-16,86),W.strokeStyle="#1b2b21",W.lineWidth=6,W.beginPath(),W.moveTo(8,94),W.lineTo($-8,94),W.stroke(),W.fillStyle="rgba(255,255,255,0.18)",W.fillRect(8,8,$-16,26),W.fillStyle="#122017",W.font="800 30px system-ui, -apple-system, sans-serif",XQ(W,J.name.toUpperCase(),$/2,198,$-28,34,3),W.strokeStyle="rgba(27,43,33,0.2)",W.lineWidth=3,W.beginPath(),W.moveTo(42,290),W.lineTo($-42,290),W.stroke(),W.fillStyle="#163020",W.font="900 38px system-ui, -apple-system, sans-serif",W.fillText(`${J.price}€`,$/2,336)}else if(J.type==="station"){let X=J.id===5?"#f59e0b":J.id===15?"#22d3ee":"#c084fc";W.strokeStyle=X,W.lineWidth=8,W.strokeRect(14,14,$-28,356),W.fillStyle=X,W.font="800 20px system-ui, sans-serif",W.fillText(J.sub.toUpperCase(),$/2,54),W.font="68px serif",W.fillText(J.icon,$/2,142),W.fillStyle="#ffffff",W.font="900 34px system-ui, sans-serif",XQ(W,J.name,$/2,240,$-32,38,2),W.fillStyle="#fde047",W.font="900 38px system-ui, sans-serif",W.fillText(`${J.price}€`,$/2,332)}else if(J.type==="jail"){W.fillStyle="#ffedd5",W.fillRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="#c2410c";for(let X=$*0.3;X<$-16;X+=26)W.fillRect(X,8,7,276.48);W.strokeStyle="#1b2b21",W.lineWidth=7,W.strokeRect($*0.26,8,$*0.74-8,276.48),W.fillStyle="rgba(255,247,237,0.95)",W.fillRect($*0.31,76.80000000000001,$*0.62,128),W.strokeStyle="#9a3412",W.lineWidth=5,W.strokeRect($*0.31,76.80000000000001,$*0.62,128),W.fillStyle="#7c2d12",W.font="900 28px system-ui, sans-serif",W.fillText("IES GONZALO",$*0.62,111.35999999999999),W.fillText("NAZARENO",$*0.62,145.92000000000002),W.fillStyle="#b91c1c",W.font="800 20px system-ui, sans-serif",W.fillText("CÁRCEL / JEFATURA",$*0.62,180.48),W.fillStyle="#334155",W.font="900 24px system-ui, sans-serif",W.fillText("SOLO DE VISITA",$*0.54,334.08)}else if(J.type==="go")W.fillStyle="#14532d",W.font="900 48px system-ui, sans-serif",W.fillText("SALIDA",$/2,118),W.fillStyle="#166534",W.font="700 24px system-ui, sans-serif",W.fillText("Pza. Constitución",$/2,174),W.fillStyle="#dc2626",W.font="900 44px system-ui, sans-serif",W.fillText("COBRA 200€",$/2,245),W.font="900 54px system-ui, sans-serif",W.fillText("←",$/2,322);else if(J.type==="parking")W.fillStyle="#365314",W.font="74px serif",W.fillText("\uD83C\uDF33",$/2,110),W.font="900 36px system-ui, sans-serif",W.fillText("LA ALQUERÍA",$/2,215),W.fillStyle="#4d7c0f",W.font="800 26px system-ui, sans-serif",W.fillText("PARKING GRATIS",$/2,278);else if(J.type==="gojail")W.font="74px serif",W.fillText("\uD83D\uDEA8",$/2,98),W.fillStyle="#991b1b",W.font="900 32px system-ui, sans-serif",XQ(W,"¡AL GONZALO NAZARENO!",$/2,216,$-38,38,3),W.fillStyle="#b91c1c",W.font="800 22px system-ui, sans-serif",W.fillText("SIN COBRAR 200€",$/2,326);else{W.font="76px serif",W.fillText(J.icon||"\uD83D\uDCCD",$/2,108),W.fillStyle=J.type==="festivity"?"#7c2d12":"#14261c",W.font="900 30px system-ui, sans-serif",XQ(W,J.name.toUpperCase(),$/2,224,$-26,35,3);let X=J.type==="tax"?`PAGA ${J.amount}€`:J.type==="utility"?`${J.price}€`:J.type==="festivity"?`+${J.bonus}€`:J.type==="chance"?"ROBA CARTA":"COMUNIDAD";W.fillStyle=J.type==="tax"?"#b91c1c":J.type==="festivity"?"#c2410c":"#1e3a29",W.font="900 30px system-ui, sans-serif",W.fillText(X,$/2,330)}return G6(K,8)}function IX(){let Q=H6(1024,1024),$=Q.getContext("2d"),Z=$.createRadialGradient(512,512,60,512,512,737.28);Z.addColorStop(0,"#f2f7ec"),Z.addColorStop(0.65,"#dcebd4"),Z.addColorStop(1,"#c3d9b9"),$.fillStyle=Z,$.fillRect(0,0,1024,1024),$.strokeStyle="#1e3a8a",$.lineWidth=14,$.strokeRect(24,24,976,976),$.strokeStyle="#d97706",$.lineWidth=5,$.strokeRect(42,42,940,940),$.strokeStyle="rgba(45, 79, 57, 0.13)",$.lineWidth=2;for(let X=60;X<964;X+=44)$.beginPath(),$.moveTo(X,60),$.lineTo(X,964),$.stroke(),$.beginPath(),$.moveTo(60,X),$.lineTo(964,X),$.stroke();$.save(),$.beginPath(),$.arc(512,536,212,0,Math.PI*2);let K=$.createRadialGradient(512,536,20,512,536,212);K.addColorStop(0,"#1e523a"),K.addColorStop(1,"#0f2d1f"),$.fillStyle=K,$.fill(),$.lineWidth=10,$.strokeStyle="#d97706",$.stroke(),$.restore(),$.save(),$.translate(512,188),$.fillStyle="#7f1d1d",$.fillRect(-314,-56,628,112),$.fillStyle="#dc2626",$.fillRect(-306,-48,612,96),$.strokeStyle="#fef3c7",$.lineWidth=6,$.strokeRect(-298,-40,596,80),$.fillStyle="#fffbeb",$.textAlign="center",$.textBaseline="middle",$.font="900 58px system-ui, -apple-system, sans-serif",$.fillText("DOS HERMANAS",0,2),$.restore(),$.fillStyle="#1b3826",$.textAlign="center",$.font="800 24px system-ui, sans-serif",$.fillText("MONOPOLY 3D · EDICIÓN NAZARENA",512,274),$.fillStyle="#334e3c",$.font="700 19px system-ui, sans-serif",$.fillText("PRIVÉ · LA B3 · CLUB KRISTAL  |  IES GONZALO NAZARENO",512,946);let W=(X,U,Y,G,N)=>{$.save(),$.translate(X,U),$.rotate(Y),$.fillStyle="rgba(255,255,255,0.68)",$.fillRect(-92,-56,184,112),$.strokeStyle=N,$.lineWidth=5,$.setLineDash([12,8]),$.strokeRect(-92,-56,184,112),$.setLineDash([]),$.fillStyle=N,$.font="900 21px system-ui, sans-serif",$.fillText(G,0,0),$.restore()};return W(186,816,-0.42,"CAJA NAZARENA","#b45309"),W(838,816,0.42,"SUERTE","#15803d"),G6(Q,8)}function PX(J){let $=H6(256,256),Z=$.getContext("2d"),K=Z.createRadialGradient(92.16,87.04,16,128,128,184.32);K.addColorStop(0,"#ffffff"),K.addColorStop(1,"#e6e0d0"),Z.fillStyle=K,Z.fillRect(0,0,256,256),Z.strokeStyle="#cfc6b0",Z.lineWidth=14,Z.strokeRect(7,7,242,242);let W={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[X,U]of W[J])Z.beginPath(),Z.arc(X*256+2,U*256+3,25,0,Math.PI*2),Z.fillStyle="rgba(0,0,0,0.18)",Z.fill(),Z.beginPath(),Z.arc(X*256,U*256,24,0,Math.PI*2),Z.fillStyle=J===1?"#b91c1c":"#111827",Z.fill();return G6($,4)}function i8(J){return J.castShadow=!0,J.receiveShadow=!0,J}function o(J,Q,$,Z,K=0,W=0,X=0){let U=i8(new K0(new J8(J,Q,$),Z));return U.position.set(K,W,X),U}function r0(J,Q,$,Z,K,W=0,X=0,U=0){let Y=i8(new K0(new n8(J,Q,$,Z),K));return Y.position.set(W,X,U),Y}function m9(J=1){let Q=new h0,$=new r({color:6044193,roughness:0.92});Q.add(r0(0.055*J,0.085*J,0.48*J,8,$,0,0.24*J,0));let Z=new r({color:1793579,roughness:0.78}),K=new r({color:2521656,roughness:0.75}),W=[[0,0.6,0,0.3,Z],[0.14,0.54,0.1,0.2,K],[-0.14,0.58,-0.08,0.22,K],[0.04,0.72,-0.1,0.19,Z]];for(let[U,Y,G,N,q]of W){let F=i8(new K0(new F9(N*J,1),q));F.position.set(U*J,Y*J,G*J),Q.add(F)}let X=new r({color:16347926,roughness:0.35});return[[0.22,0.58,0.16],[-0.21,0.62,0.14],[0.06,0.78,-0.16],[-0.12,0.5,-0.2],[0.16,0.66,-0.14]].forEach(([U,Y,G])=>{let N=new K0(new v8(0.045*J,7,7),X);N.position.set(U*J,Y*J,G*J),Q.add(N)}),Q}function YQ(J=1){let Q=new h0;Q.add(r0(0.04*J,0.06*J,0.26*J,7,new r({color:6044193,roughness:0.9}),0,0.13*J,0));let $=new r({color:1332013,roughness:0.85}),Z=i8(new K0(new L8(0.19*J,0.95*J,9),$));return Z.position.y=0.68*J,Q.add(Z),Q}function E7(J=1){let Q=new h0,$=new r({color:8149046,roughness:0.9});for(let K=0;K<4;K++){let W=r0(0.055*J,0.072*J,0.24*J,7,$,Math.sin(K*0.25)*0.03*J,(0.12+K*0.22)*J,0);Q.add(W)}let Z=new r({color:2263842,roughness:0.72,side:Q6});for(let K=0;K<6;K++){let W=K/6*Math.PI*2,X=i8(new K0(new J8(0.12*J,0.025*J,0.56*J),Z));X.position.set(Math.sin(W)*0.24*J,0.94*J,Math.cos(W)*0.24*J),X.rotation.y=W,X.rotation.x=0.42,Q.add(X)}return Q}function O7(J,Q){let $=new h0,Z=new r({color:J,metalness:0.45,roughness:0.28}),K=new r({color:1976635,metalness:0.7,roughness:0.15}),W=new r({color:1120295,roughness:0.85});$.add(o(0.26,0.11,0.52,Z,0,0.1,0)),$.add(o(0.22,0.09,0.26,K,0,0.19,-0.02)),[[-0.13,0.15],[0.13,0.15],[-0.13,-0.15],[0.13,-0.15]].forEach(([Y,G])=>{let N=new K0(new n8(0.055,0.055,0.04,10),W);N.rotation.z=Math.PI/2,N.position.set(Y,0.055,G),$.add(N)});let X=new r({color:16776171,emissive:16707722,emissiveIntensity:0.3}),U=new r({color:15680580,emissive:14427686,emissiveIntensity:0.3});return Q.push({mat:X,day:0.2,night:2.5}),Q.push({mat:U,day:0.2,night:2.2}),$.add(o(0.05,0.04,0.02,X,-0.08,0.11,0.265)),$.add(o(0.05,0.04,0.02,X,0.08,0.11,0.265)),$.add(o(0.05,0.035,0.02,U,-0.08,0.11,-0.265)),$.add(o(0.05,0.035,0.02,U,0.08,0.11,-0.265)),$}function CX(J,Q=1){let $=new h0,Z=new r({color:1579035,metalness:0.7,roughness:0.35});return $.add(r0(0.05*Q,0.08*Q,0.14*Q,8,Z,0,0.07*Q,0)),$.add(r0(0.028*Q,0.042*Q,0.92*Q,8,Z,0,0.56*Q,0)),$.add(new K0(new v9(0.1*Q,0),J).translateY(1.06*Q)),$.add(new K0(new L8(0.12*Q,0.08*Q,6),Z).translateY(1.16*Q)),$}function HQ(J=0,Q=0,$=0,Z=0){let K=new h0,W=new r({color:9584654,roughness:0.8}),X=new r({color:1976635,metalness:0.6,roughness:0.4});return K.add(o(0.36,0.03,0.13,W,0,0.11,0)),K.add(o(0.36,0.11,0.03,W,0,0.18,-0.05)),K.add(o(0.03,0.11,0.13,X,-0.15,0.055,0)),K.add(o(0.03,0.11,0.13,X,0.15,0.055,0)),K.position.set(J,Q,$),K.rotation.y=Z,K}function o7(J,Q,$,Z,K){let W=new h0,X=r0(0.015,0.018,0.72,6,new r({color:14870768,metalness:0.8,roughness:0.25}),0,0.36,0);W.add(X);let U=new K0(new J8(0.24,0.14,0.015),new r({color:J,roughness:0.7}));return U.position.set(0.12,0.64,0),W.add(U),W.position.set(Q,$,Z),K.push((Y)=>{U.rotation.y=Math.sin(Y*3.8+Q*4)*0.26}),W}function _X(J,Q,$,Z){let K=new h0;J.add(K);let W=new r({map:IZ("#f7f2e6",2,2),roughness:0.82}),X=new r({map:IZ("#e8a848",2,2),roughness:0.78}),U=new r({map:kX(3,2),roughness:0.85}),Y=new r({map:VX(3,2),roughness:0.78}),G=new r({map:UQ(4,4),roughness:0.88}),N=new r({color:1976635,metalness:0.68,roughness:0.32}),q=new r({color:14870768,metalness:0.9,roughness:0.14}),F=new r({map:LX(!1),metalness:0.45,roughness:0.15}),O=new r({color:2503752,emissive:16765286,emissiveIntensity:0.12,roughness:0.22,metalness:0.35}),V=new r({color:16776171,emissive:16498468,emissiveIntensity:0.35});$.push({mat:O,day:0.1,night:1.55}),$.push({mat:V,day:0.25,night:3});function M(H,R,B=1.62,j=0){let w=Q(H),y=new h0;return y.position.set(w.x+w.outX*B,w.y+j,w.z+w.outZ*B),y.rotation.y=w.rotY+Math.PI,y.add(R),K.add(y),y}{let H=new h0;H.add(o(3.3,0.1,2.75,G,0,0.05,0));let R=new r({map:MX(),roughness:0.85}),B=new K0(new V6(1.72,1.05),R);B.rotation.x=-Math.PI/2,B.position.set(0,0.106,0.56),B.receiveShadow=!0,H.add(B),[-0.78,0.78].forEach((b)=>{H.add(r0(0.025,0.03,0.52,6,N,b,0.36,0.56)),H.add(o(0.03,0.2,0.28,new r({color:16317180,roughness:0.2}),b+(b<0?0.06:-0.06),0.58,0.56));let u=new K0(new k6(0.055,0.012,6,12),new r({color:15357964}));u.rotation.x=Math.PI/2,u.position.set(b+(b<0?0.13:-0.13),0.53,0.56),H.add(u)}),H.add(o(2.75,1.05,0.92,W,0,0.62,-0.68)),H.add(o(2.82,0.22,0.98,U,0,0.21,-0.68)),H.add(o(0.68,0.95,0.78,W,-1.04,0.58,-0.02)),H.add(o(0.68,0.95,0.78,W,1.04,0.58,-0.02));let j=i8(new K0(new L8(2.02,0.48,4),Y));j.rotation.y=Math.PI/4,j.scale.set(1.12,1,0.46),j.position.set(0,1.38,-0.68),H.add(j),[-1.04,1.04].forEach((b)=>{let u=i8(new K0(new L8(0.56,0.32,4),Y));u.rotation.y=Math.PI/4,u.position.set(b,1.21,-0.02),H.add(u)}),H.add(o(0.76,0.08,0.42,X,0,0.54,-0.04)),H.add(r0(0.03,0.03,0.44,6,q,-0.32,0.32,0.12)),H.add(r0(0.03,0.03,0.44,6,q,0.32,0.32,0.12)),H.add(o(0.46,0.38,0.05,O,0,0.3,-0.21)),H.add(o(0.68,0.06,0.25,G,0,0.12,-0.05));for(let b=-3;b<=3;b++){let u=b*0.34;if(H.add(o(0.22,0.24,0.04,O,u,0.88,-0.21)),H.add(o(0.26,0.035,0.07,X,u,0.75,-0.2)),H.add(o(0.02,0.24,0.055,N,u-0.05,0.88,-0.19)),H.add(o(0.02,0.24,0.055,N,u+0.05,0.88,-0.19)),Math.abs(b)>=2)H.add(o(0.22,0.22,0.04,O,u,0.48,-0.21))}[-1.04,1.04].forEach((b)=>{H.add(o(0.36,0.24,0.04,O,b,0.74,0.38)),H.add(o(0.36,0.24,0.04,O,b,0.42,0.38));for(let u=-0.12;u<=0.12;u+=0.08)H.add(o(0.022,0.26,0.06,N,b+u,0.74,0.4)),H.add(o(0.022,0.26,0.06,N,b+u,0.42,0.4))});for(let b=-1.55;b<=1.55;b+=0.16){if(Math.abs(b)<0.34)continue;H.add(o(0.025,0.42,0.025,N,b,0.31,1.28))}H.add(o(1.22,0.03,0.04,N,-0.96,0.49,1.28)),H.add(o(1.22,0.03,0.04,N,0.96,0.49,1.28)),[-1.56,-0.35,0.35,1.56].forEach((b)=>{H.add(o(0.16,0.56,0.16,U,b,0.38,1.28)),H.add(o(0.2,0.05,0.2,W,b,0.68,1.28))}),H.add(o7(14427686,-0.58,0.1,1.08,Z)),H.add(o7(1483594,-0.78,0.1,1.08,Z)),H.add(o7(1920728,-0.98,0.1,1.08,Z)),H.add(HQ(0.95,0.1,1.12,0)),H.add(YQ(0.68).translateX(-1.38).translateZ(0.85)),H.add(m9(0.58).translateX(1.38).translateZ(0.85));let w=p9("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c","CÁRCEL · JEFATURA"),y=new r({map:w,emissive:16772565,emissiveMap:w,emissiveIntensity:0.3});$.push({mat:y,day:0.25,night:1.55}),H.add(o(2.1,0.5,0.09,y,0,1.72,-0.25)),H.add(r0(0.03,0.03,0.45,6,N,-0.82,1.38,-0.25)),H.add(r0(0.03,0.03,0.45,6,N,0.82,1.38,-0.25));let f=Q(10),T=new h0;T.position.set(f.x-2.15,f.y,f.z+2.15),T.rotation.y=Math.PI*0.25,T.add(H),K.add(T)}{let H=new h0,R=new r({color:1183770,metalness:0.45,roughness:0.25}),B=new r({color:16096779,metalness:0.88,roughness:0.18,emissive:7877903,emissiveIntensity:0.25}),j=new r({color:16639626,emissive:16096779,emissiveIntensity:0.65});$.push({mat:B,day:0.2,night:1.2}),$.push({mat:j,day:0.45,night:2.2}),H.add(o(2.55,0.12,1.85,R,0,0.06,0.12)),H.add(o(2.25,1,1.25,R,0,0.62,-0.1)),[-0.85,-0.45,0.45,0.85].forEach((c)=>{H.add(r0(0.06,0.07,0.92,12,B,c,0.58,0.62))}),H.add(o(2.38,0.12,1.58,B,0,1.12,0.06)),H.add(o(0.76,0.72,0.06,j,0,0.48,0.54)),H.add(o(0.04,0.72,0.08,B,0,0.48,0.55)),H.add(o(0.72,0.03,0.92,new r({color:10033947,roughness:0.88}),0,0.13,0.72)),[-0.38,0.38].forEach((c)=>{[0.64,0.88,1.12].forEach((t)=>{H.add(r0(0.02,0.025,0.22,8,B,c,0.24,t)),H.add(new K0(new v8(0.032,8,8),B).translateX(c).translateY(0.36).translateZ(t))}),H.add(o(0.02,0.025,0.48,new r({color:8330525}),c,0.3,0.88))});let w=new r({color:16708551,transparent:!0,opacity:0.45,roughness:0.1});H.add(o(2.26,0.22,0.03,w,0,1.29,0.76));let y=new r({color:16317180,roughness:0.65});H.add(o(0.55,0.16,0.24,y,-0.68,1.26,0.2)),H.add(o(0.55,0.16,0.24,y,0.68,1.26,0.2)),H.add(o(0.42,0.22,0.22,j,0,1.29,-0.35)),H.add(E7(0.45).translateX(-0.98).translateY(1.18).translateZ(-0.45)),H.add(E7(0.45).translateX(0.98).translateY(1.18).translateZ(-0.45));let f=p9("★ PRIVÉ ★","#120d1d","#fde047","#f59e0b","ESTACIÓN VIP 1/3"),T=new r({map:f,emissive:16638023,emissiveMap:f,emissiveIntensity:0.6});$.push({mat:T,day:0.45,night:2}),H.add(o(1.75,0.46,0.1,T,0,1.54,0.68));let b=O7(1579035,$);b.position.set(0.95,0.12,0.85),b.rotation.y=-0.35,H.add(b);let u=new R6({color:16638023,transparent:!0,opacity:0.14,depthWrite:!1,blending:U7}),g=new K0(new L8(0.46,2.8,14,1,!0),u);g.position.set(-0.8,2.5,-0.1);let e=new K0(new L8(0.46,2.8,14,1,!0),u);e.position.set(0.8,2.5,-0.1),H.add(g,e),Z.push((c,t)=>{u.opacity=t?0.25:0.06,g.rotation.z=Math.sin(c*1.5)*0.44,e.rotation.z=-Math.sin(c*1.5+1.1)*0.44}),M(5,H,1.85)}{let H=new h0,R=new r({color:988970,metalness:0.5,roughness:0.42}),B=new r({color:2282478,emissive:440020,emissiveIntensity:0.75}),j=new r({color:16020150,emissive:15485081,emissiveIntensity:0.75}),w=new r({color:12616956,emissive:9647082,emissiveIntensity:0.75});$.push({mat:B,day:0.65,night:2.5}),$.push({mat:j,day:0.65,night:2.5}),$.push({mat:w,day:0.65,night:2.4}),H.add(o(2.75,0.1,1.9,G,0,0.05,0.1)),H.add(o(2.45,0.96,1.25,R,0,0.58,-0.15)),H.add(o(1.15,1.32,0.88,R,-0.58,0.76,-0.22)),H.add(o(1.3,0.1,0.62,R,0.35,0.68,0.62)),H.add(o(1.34,0.04,0.65,B,0.35,0.74,0.62));let y=[];for(let c=0;c<7;c++){let t=c%3===0?B:c%3===1?j:w,L0=o(0.08,0.52,0.05,t,-0.98+c*0.18,0.55,0.49);H.add(L0),y.push(L0)}H.add(o(2.5,0.055,1.3,j,0,1.04,-0.15)),H.add(o(2.5,0.045,1.3,B,0,0.25,-0.15)),H.add(r0(0.035,0.035,0.72,6,q,-0.95,1.4,-0.15)),H.add(r0(0.035,0.035,0.72,6,q,0.95,1.4,-0.15)),H.add(o(2.02,0.07,0.07,q,0,1.74,-0.15));let f=p9("LA B3 CLUB","#080c1a","#22d3ee","#ec4899","ESTACIÓN 2/3 · DOS HERMANAS"),T=new r({map:f,emissive:6809849,emissiveMap:f,emissiveIntensity:0.65});$.push({mat:T,day:0.5,night:2.2}),H.add(o(1.9,0.5,0.1,T,0.15,1.46,0.44));let b=O7(15680580,$);b.position.set(-0.92,0.1,0.8),b.rotation.y=0.25,H.add(b);let u=O7(3718648,$);u.position.set(1.02,0.1,0.82),u.rotation.y=-0.4,H.add(u);let e=[2282478,15485081,11032055,2282478].map((c,t)=>{let L0=new R6({color:c,transparent:!0,opacity:0.15,depthWrite:!1,blending:U7}),V0=new K0(new L8(0.42,3,12,1,!0),L0);return V0.position.set(-0.75+t*0.5,2.55,-0.15),H.add(V0),{cone:V0,lm:L0,idx:t}});Z.push((c,t)=>{let L0=0.75+Math.abs(Math.sin(c*6.5))*0.35;y.forEach((V0,J0)=>{V0.scale.y=0.4+Math.abs(Math.sin(c*7+J0*0.9))*0.95}),e.forEach(({cone:V0,lm:J0,idx:W0})=>{J0.opacity=(t?0.27:0.07)*L0,V0.rotation.z=Math.sin(c*2.2+W0*1.4)*0.52,V0.rotation.x=Math.cos(c*1.6+W0)*0.26})}),M(15,H,1.88)}{let H=new h0,R=new r({color:1973067,metalness:0.6,roughness:0.22}),B=new r({color:12251903,emissive:6514417,emissiveIntensity:0.4,metalness:0.78,roughness:0.06,transparent:!0,opacity:0.72}),j=new r({color:12616956,emissive:11032055,emissiveIntensity:0.95,roughness:0.15});$.push({mat:B,day:0.32,night:1.5}),$.push({mat:j,day:0.6,night:2.6}),H.add(r0(1.38,1.48,0.18,8,R,0,0.09,0)),H.add(r0(1.18,1.24,0.22,8,q,0,0.28,0)),H.add(r0(0.95,0.95,0.06,16,j,0,0.42,0));for(let u=0;u<8;u++){let g=u/8*Math.PI*2,e=i8(new K0(new J8(0.1,0.85,0.22),B));e.position.set(Math.cos(g)*1.08,0.78,Math.sin(g)*1.08),e.rotation.y=-g,H.add(e)}let w=i8(new K0(new D9(0.92,1),B));w.scale.set(1.08,0.86,1.02),w.position.set(0,1.05,0),H.add(w);let y=new K0(new k6(0.55,0.045,8,28,Math.PI),q);y.position.set(0,1.72,0),H.add(y);let f=new K0(new D9(0.27,1),new r({color:16777215,metalness:0.98,roughness:0.05,emissive:14202110,emissiveIntensity:0.45}));f.position.set(0,1.98,0),H.add(f);let T=p9("CLUB KRISTAL","#1e1b4b","#e0e7ff","#c084fc","ESTACIÓN 3/3 · VIP"),b=new r({map:T,emissive:12616956,emissiveMap:T,emissiveIntensity:0.6});$.push({mat:b,day:0.45,night:2}),H.add(o(1.75,0.44,0.09,b,0,0.72,1.15)),Z.push((u)=>{f.rotation.y=u*2.4,f.rotation.x=Math.sin(u*1.1)*0.25,w.rotation.y=u*0.22}),M(25,H,1.85)}{let H=new h0;H.add(o(3.1,0.1,2.5,G,0,0.05,0)),H.add(o(2.55,1.05,1.1,W,0,0.62,-0.45)),H.add(o(2.64,0.12,1.18,X,0,1.16,-0.45));let R=i8(new K0(new L8(1.9,0.42,4),Y));R.rotation.y=Math.PI/4,R.scale.set(1.1,1,0.52),R.position.set(0,1.42,-0.45),H.add(R);for(let T=-2;T<=2;T++){let b=T*0.46;H.add(o(0.28,0.42,0.08,O,b,0.34,0.1)),H.add(o(0.1,0.48,0.12,X,b+0.23,0.36,0.11)),H.add(o(0.26,0.34,0.06,O,b,0.85,0.1)),H.add(o(0.36,0.04,0.14,W,b,0.66,0.15)),H.add(o(0.34,0.12,0.02,N,b,0.74,0.21))}H.add(o(0.76,0.95,0.74,W,0,1.62,-0.45)),H.add(o(0.84,0.09,0.82,X,0,2.1,-0.45));let B=i8(new K0(new L8(0.56,0.48,4),Y));B.rotation.y=Math.PI/4,B.position.set(0,2.38,-0.45),H.add(B);let j=new r({color:16776171,emissive:16707722,emissiveIntensity:0.45});$.push({mat:j,day:0.3,night:1.8});let w=new K0(new p7(0.22,18),j);w.position.set(0,1.72,-0.07),H.add(w),H.add(o(0.025,0.14,0.02,N,0,1.78,-0.055)),H.add(o(0.11,0.025,0.02,N,0.05,1.72,-0.055)),H.add(r0(0.38,0.44,0.18,16,W,0,0.19,0.72)),H.add(r0(0.3,0.3,0.06,16,new r({color:3718648,roughness:0.1}),0,0.27,0.72)),H.add(o7(14427686,-0.95,0.1,0.85,Z)),H.add(o7(1483594,0.95,0.1,0.85,Z)),H.add(HQ(-0.62,0.1,0.78,0.4)),H.add(HQ(0.62,0.1,0.78,-0.4)),H.add(m9(0.65).translateX(-1.25).translateZ(0.6)),H.add(m9(0.65).translateX(1.25).translateZ(0.6));let y=Q(0),f=new h0;f.position.set(y.x+2.15,y.y,y.z+2.15),f.rotation.y=-Math.PI*0.75,f.add(H),K.add(f)}{let H=new h0;H.add(o(3.2,0.1,2.6,new r({color:4160038,roughness:0.95}),0,0.05,0)),H.add(o(2.9,0.02,0.36,new r({color:14075817,roughness:0.92}),0,0.11,0.35)),H.add(o(0.36,0.02,2.3,new r({color:14075817,roughness:0.92}),0.6,0.11,0)),H.add(o(1.5,0.82,0.95,X,-0.58,0.51,-0.52)),H.add(o(1.58,0.1,1.02,W,-0.58,0.94,-0.52));let R=i8(new K0(new L8(1.12,0.4,4),Y));R.rotation.y=Math.PI/4,R.scale.set(1.12,1,0.74),R.position.set(-0.58,1.18,-0.52),H.add(R);for(let T=-1.05;T<=-0.1;T+=0.3)H.add(o(0.18,0.34,0.05,O,T,0.34,-0.04)),H.add(o(0.18,0.24,0.05,O,T,0.72,-0.04));H.add(r0(0.55,0.62,0.2,18,W,0.65,0.2,0.35));let B=new r({color:3718648,roughness:0.08,metalness:0.3,emissive:165063,emissiveIntensity:0.25}),j=new K0(new n8(0.46,0.46,0.06,18),B);j.position.set(0.65,0.29,0.35),H.add(j),H.add(r0(0.12,0.18,0.32,10,W,0.65,0.42,0.35)),H.add(r0(0.24,0.14,0.09,14,W,0.65,0.56,0.35));let w=new K0(new L8(0.11,0.52,10),new r({color:14742270,transparent:!0,opacity:0.8}));w.position.set(0.65,0.78,0.35),H.add(w),H.add(m9(0.95).translateX(-1.2).translateZ(0.75)),H.add(YQ(1.05).translateX(1.22).translateZ(-0.82)),H.add(YQ(0.88).translateX(0.96).translateZ(-0.96)),H.add(m9(0.82).translateX(0.15).translateZ(-0.88)),H.add(E7(0.85).translateX(-0.45).translateZ(0.82)),H.add(HQ(-0.08,0.11,0.62,Math.PI)),H.add(CX(V,0.85).translateX(1.28).translateY(0.1).translateZ(0.85)),Z.push((T)=>{w.scale.y=0.82+Math.sin(T*7.5)*0.22,j.position.y=0.29+Math.sin(T*4)*0.014});let y=Q(20),f=new h0;f.position.set(y.x-2.15,y.y,y.z-2.15),f.rotation.y=Math.PI*0.25,f.add(H),K.add(f)}{let H=new h0;H.add(o(1.9,0.1,1.7,G,0,0.05,0)),H.add(o(0.95,0.72,0.72,W,-0.25,0.46,-0.22)),H.add(o(1.02,0.1,0.8,new r({color:1981066}),-0.25,0.86,-0.22)),H.add(o(0.55,0.28,0.05,O,-0.25,0.52,0.15));let R=O7(16317180,$);R.position.set(0.52,0.1,0.25),R.rotation.y=-0.35,H.add(R);let B=new K0(new v8(0.11,10,10),new r({color:15680580,emissive:15680580,emissiveIntensity:1.8}));B.position.set(-0.46,0.98,-0.22);let j=new K0(new v8(0.11,10,10),new r({color:3900150,emissive:3900150,emissiveIntensity:1.8}));j.position.set(-0.04,0.98,-0.22),H.add(B,j),Z.push((f)=>{let T=Math.sin(f*9.5)>0;B.material.emissiveIntensity=T?3.2:0.2,j.material.emissiveIntensity=T?0.2:3.2});let w=Q(30),y=new h0;y.position.set(w.x+1.85,w.y,w.z-1.85),y.rotation.y=-Math.PI*0.25,y.add(H),K.add(y)}{let H=new h0,R=new r({color:12131356,roughness:0.55}),B=new r({color:16707722,emissive:16096779,emissiveIntensity:0.65});$.push({mat:B,day:0.45,night:2.2}),[-0.78,-0.28,0.28,0.78].forEach((T)=>{H.add(o(0.18,1.05,0.2,R,T,0.52,0.35)),H.add(o(0.22,0.08,0.24,W,T,1.06,0.35))}),H.add(o(1.85,0.26,0.24,B,0,1.18,0.35)),H.add(o(0.82,0.32,0.22,R,0,1.44,0.35));let j=new r({color:1409085,roughness:0.7});H.add(o(0.55,0.48,0.55,W,-1.08,0.24,-0.05)),H.add(new K0(new L8(0.45,0.26,4),j).rotateY(Math.PI/4).translateX(-1.08).translateY(0.6).translateZ(-0.05)),H.add(o(0.55,0.48,0.55,W,1.08,0.24,-0.05)),H.add(new K0(new L8(0.45,0.26,4),R).rotateY(Math.PI/4).translateX(1.08).translateY(0.6).translateZ(-0.05));let w=new h0;w.position.set(0,1.38,-0.45),w.add(new K0(new k6(0.86,0.035,8,32),B).translateZ(0.08)),w.add(new K0(new k6(0.86,0.035,8,32),B).translateZ(-0.08)),w.add(r0(0.14,0.14,0.26,12,R,0,0,0).rotateX(Math.PI/2));let y=[],f=[15680580,2278750,3900150,16096779,15485081,440020,11032055,8702998,16347926,16436245];for(let T=0;T<10;T++){let b=T/10*Math.PI*2,u=new K0(new n8(0.012,0.012,1.72,6),q);u.rotation.z=b,w.add(u);let g=new h0;g.position.set(Math.cos(b)*0.86,Math.sin(b)*0.86,0),g.add(o(0.15,0.16,0.16,new r({color:f[T],emissive:f[T],emissiveIntensity:0.35}),0,-0.06,0)),w.add(g),y.push(g)}H.add(w),[-0.28,0.28].forEach((T)=>{let b=r0(0.03,0.045,1.45,6,N,T,0.72,-0.45);b.rotation.z=T<0?-0.18:0.18,H.add(b)}),Z.push((T)=>{let b=T*0.55;w.rotation.z=b,y.forEach((u)=>{u.rotation.z=-b})}),M(24,H,1.65)}{let H=new h0,R=new r({color:7877903,roughness:0.82}),B=new r({color:16774645,roughness:0.65}),j=new r({color:16007006,emissive:12456508,emissiveIntensity:0.22}),w=new r({color:16436245,emissive:13273604,emissiveIntensity:0.25});$.push({mat:j,day:0.15,night:0.9}),$.push({mat:w,day:0.2,night:1.1}),H.add(o(1.3,0.15,0.72,R,0,0.3,0));let y=new k6(0.22,0.04,8,16);[[-0.44,0.38],[0.44,0.38],[-0.44,-0.38],[0.44,-0.38]].forEach(([T,b])=>{let u=i8(new K0(y,R));u.position.set(T,0.24,b),H.add(u)});let f=i8(new K0(new n8(0.4,0.4,1.24,14,1,!1,0,Math.PI),B));f.rotation.z=Math.PI/2,f.position.set(0,0.75,0),H.add(f);for(let T=-0.52;T<=0.52;T+=0.18)H.add(new K0(new F9(0.095,0),T%0.36===0?j:w).translateX(T).translateY(1.16)),H.add(new K0(new F9(0.08,0),j).translateX(T).translateY(0.86).translateZ(0.39)),H.add(new K0(new F9(0.08,0),j).translateX(T).translateY(0.86).translateZ(-0.39));M(35,H,1.48)}{let H=new h0;H.add(o(1.95,0.1,1.35,new r({color:1409085,roughness:0.92}),0,0.05,0));let R=new K0(new k6(0.48,0.025,6,24),W);R.rotation.x=Math.PI/2,R.scale.set(1.65,0.9,1),R.position.set(0,0.16,0.16),H.add(R),H.add(o(1.55,0.55,0.48,W,0,0.36,-0.45)),H.add(o(1.45,0.12,0.18,new r({color:2450411}),0,0.25,-0.18)),H.add(o(1.45,0.12,0.18,new r({color:14427686}),0,0.42,-0.28));let B=o(1.7,0.06,0.72,new r({color:16317180,roughness:0.35}),0,0.88,-0.25);B.rotation.x=-0.22,H.add(B),[-0.65,0,0.65].forEach((y)=>H.add(r0(0.025,0.03,0.82,6,q,y,0.55,-0.58)));let w=[7877903,1841431,11817737].map((y,f)=>{let T=new h0,b=new r({color:y,roughness:0.7});return T.add(o(0.07,0.07,0.16,b,0,0.1,0)),T.add(o(0.05,0.08,0.05,b,0,0.16,0.07)),T.add(o(0.055,0.06,0.055,new r({color:f===0?15680580:f===1?3718648:16436245}),0,0.17,-0.01)),H.add(T),{h:T,phase:f*2.1,r:0.46+f*0.07}});Z.push((y)=>{w.forEach(({h:f,phase:T,r:b})=>{let u=y*1.45+T,g=Math.cos(u)*b*1.55,e=0.16+Math.sin(u)*b*0.85;f.position.set(g,0.1+Math.abs(Math.sin(y*12+T))*0.045,e),f.rotation.y=-u})}),M(29,H,1.55)}{let H=new h0;H.add(o(1.85,0.08,1.2,G,0,0.04,0)),H.add(o(1.6,0.68,0.82,W,0,0.42,-0.15)),H.add(o(1.38,0.42,0.06,F,0,0.34,0.27));for(let T=-0.68;T<=0.68;T+=0.22)H.add(o(0.06,0.05,0.55,new r({color:9584654}),T,0.72,0.25));let R=p9("WAY DOS HERMANAS","#0f172a","#38bdf8","#f59e0b"),B=new r({map:R,emissive:3718648,emissiveMap:R,emissiveIntensity:0.4});$.push({mat:B,day:0.3,night:1.6}),H.add(o(1.45,0.32,0.08,B,0,0.96,0.22));let j=O7(2278750,$);j.position.set(0.55,0.08,0.42),j.rotation.y=Math.PI/2,H.add(j),M(27,H,1.52);let w=new h0;w.add(o(1.5,0.62,0.85,U,0,0.31,0)),w.add(o(1.2,0.35,0.05,O,0,0.26,0.43));let y=p9("SEVILLA FACTORY","#7f1d1d","#fef08a","#f59e0b"),f=new r({map:y,emissive:16638023,emissiveMap:y,emissiveIntensity:0.35});$.push({mat:f,day:0.3,night:1.4}),w.add(o(1.3,0.28,0.07,f,0,0.78,0.35)),M(26,w,1.42)}{let H=new h0;H.add(o(1.75,0.08,1.2,new r({color:4906624,roughness:0.9}),0,0.04,0)),H.add(o(0.72,1.75,0.68,F,-0.38,0.92,-0.05)),[0.45,0.82,1.19,1.56,1.82].forEach((R)=>{H.add(o(0.84,0.07,0.8,W,-0.38,R,-0.05))}),H.add(o(0.64,1.32,0.64,F,0.42,0.7,0.06)),[0.42,0.76,1.1,1.38].forEach((R)=>{H.add(o(0.74,0.07,0.74,W,0.42,R,0.06))}),M(34,H,1.5)}{let H=new h0;H.add(o(1.4,0.92,0.75,W,-0.18,0.46,-0.1)),H.add(o(1.44,0.1,0.78,X,-0.18,0.96,-0.1)),H.add(o(1.1,0.56,0.05,O,-0.18,0.52,0.28)),H.add(o(0.55,0.06,0.45,new r({color:1483594,roughness:0.3}),0.62,0.44,0.2)),H.add(r0(0.025,0.025,0.44,6,q,0.42,0.22,0.2)),H.add(r0(0.025,0.025,0.44,6,q,0.82,0.22,0.2)),M(37,H,1.48)}{let H=new h0;H.add(o(2.05,0.09,1.42,new r({color:4165417,roughness:0.9}),0,0.045,0)),H.add(o(1.15,0.68,0.65,W,-0.35,0.42,-0.3)),H.add(o(0.55,0.56,0.62,W,-0.65,0.36,0.28));let R=i8(new K0(new L8(0.88,0.34,4),Y));R.rotation.y=Math.PI/4,R.scale.set(1.08,1,0.65),R.position.set(-0.35,0.92,-0.3),H.add(R),H.add(o(0.6,0.28,0.05,O,-0.35,0.42,0.03));let B=new r({color:440020,emissive:561586,emissiveIntensity:0.45,roughness:0.08,metalness:0.25});$.push({mat:B,day:0.35,night:1.4});let j=new K0(new J8(0.75,0.07,0.82),B);j.position.set(0.42,0.09,0.14),H.add(j),H.add(o(0.24,0.05,0.1,W,-0.1,0.11,0.45)),H.add(r0(0.015,0.015,0.32,6,q,-0.1,0.26,0.45)),H.add(new K0(new L8(0.18,0.09,8),new r({color:16708551})).translateX(-0.1).translateY(0.43).translateZ(0.45)),H.add(YQ(0.65).translateX(0.88).translateZ(-0.48)),H.add(E7(0.62).translateX(-0.88).translateZ(0.5)),M(39,H,1.62)}{let H=new h0;H.add(o(1.5,0.72,0.82,U,0,0.36,0)),H.add(o(1.56,0.09,0.88,W,0,0.76,0));for(let B=-0.48;B<=0.48;B+=0.32)H.add(o(0.2,0.38,0.05,O,B,0.26,0.42));M(14,H,1.42);let R=new h0;R.add(o(1.55,0.08,1.15,G,0,0.04,0)),R.add(r0(0.32,0.35,0.48,8,W,0,0.3,0)),R.add(new K0(new L8(0.44,0.26,8),new r({color:1409085})).translateY(0.66)),R.add(E7(0.75).translateX(-0.58).translateZ(-0.25)),R.add(E7(0.7).translateX(0.58).translateZ(-0.25)),M(16,R,1.42)}{let H=new h0;H.add(o(0.9,0.42,0.7,new r({color:6583435,roughness:0.7}),0,0.21,0)),H.add(r0(0.05,0.12,1.45,6,N,0,0.74,0)),H.add(o(0.8,0.06,0.06,N,0,1.22,0));let R=new K0(new v8(0.15,12,12),new r({color:16707722,emissive:16436245,emissiveIntensity:1.4}));R.position.set(0,1.54,0),H.add(R),$.push({mat:R.material,day:0.65,night:2.8}),M(12,H,1.38);let B=new h0;B.add(r0(0.06,0.08,0.78,6,N,-0.22,0.39,-0.22)),B.add(r0(0.06,0.08,0.78,6,N,0.22,0.39,-0.22)),B.add(r0(0.06,0.08,0.78,6,N,0,0.39,0.24)),B.add(r0(0.46,0.42,0.56,16,new r({color:3718648,roughness:0.32}),0,0.98,0)),B.add(new K0(new L8(0.5,0.26,16),N).translateY(1.38)),M(28,B,1.38)}[1,3,6,8,9,11,13,18,19,21,23,31,32].forEach((H,R)=>{let B=new h0,j=0.56+R%3*0.16,w=0.82+R%2*0.14;B.add(o(w,j,0.62,R%3===0?X:W,0,j/2,0));let y=i8(new K0(new L8(w*0.74,0.28,4),Y));if(y.rotation.y=Math.PI/4,y.scale.set(1.05,1,0.78),y.position.set(0,j+0.14,0),B.add(y),B.add(o(0.16,0.28,0.04,new r({color:7877903}),-0.16,0.15,0.32)),B.add(o(0.22,0.22,0.04,O,0.16,j*0.64,0.32)),B.add(o(0.28,0.08,0.08,N,0.16,j*0.53,0.35)),B.add(new K0(new v8(0.045,6,6),new r({color:15680580})).translateX(0.16).translateY(j*0.57).translateZ(0.38)),R%2===0)B.add(m9(0.55).translateX(w*0.65).translateZ(0.15));M(H,B,1.38)}),[[-3.75,-3.75],[3.75,-3.75],[-3.75,3.75],[3.75,3.75]].forEach(([H,R])=>{let B=m9(0.92);B.position.set(H,0.15,R),K.add(B);let j=CX(V,0.95);j.position.set(H*0.76,0.15,R*0.76),K.add(j)});let z=o(1.2,0.22,0.76,new r({color:14251782,roughness:0.5}),-3.15,0.27,2.95);z.rotation.y=0.42,K.add(z);let P=o(1.2,0.22,0.76,new r({color:1483594,roughness:0.5}),3.15,0.27,2.95);P.rotation.y=-0.42,K.add(P);let A=9.45,_=[14427686,2450411,16096779,1096065,16317180,9133302],C=_.map((H,R)=>{let B=O7(H,$);return K.add(B),{car:B,offset:R/_.length,speed:0.032+R%2*0.008}});Z.push((H)=>{C.forEach(({car:R,offset:B,speed:j})=>{let y=(H*j+B)%1*4,f=0,T=0,b=0;if(y<1){let u=y;f=Y6.lerp(A,-A,u),T=A,b=-Math.PI/2}else if(y<2){let u=y-1;f=-A,T=Y6.lerp(A,-A,u),b=Math.PI}else if(y<3){let u=y-2;f=Y6.lerp(-A,A,u),T=-A,b=Math.PI/2}else{let u=y-3;f=A,T=Y6.lerp(-A,A,u),b=0}R.position.set(f,0.02,T),R.rotation.y=b})})}var m6=1.1,u6=1.65,GQ=1.65,u9=2*u6+9*m6,dG=u9/2,M6=dG-u6/2,E8=0.16;class CZ{constructor(J,Q){this.container=J,this.onTileClick=Q,this.isNight=!1,this.cameraMode="auto",this.userInteracting=!1,this.lastUserDragTime=0,this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.diceAnim=null,this.camGoalPos=new v(0,15.8,14.8),this.camGoalTarget=new v(0,0.25,0.35),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),_X(this.scene,($)=>this.getTileTransform($),this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.initInteraction(),this.clock=new oJ,this.animate()}initRenderer(){this.scene=new yJ,this.scene.fog=new j9(14215413,0.0085);let J=this.container.clientWidth||window.innerWidth,Q=this.container.clientHeight||window.innerHeight;this.camera=new t8(42,J/Q,0.2,160),this.camera.position.set(0,16.2,15.2),this.renderer=new kZ({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(J,Q),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=BJ,this.renderer.toneMapping=T7,this.renderer.toneMappingExposure=1.1,this.container.appendChild(this.renderer.domElement),this.controls=new AZ(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=4,this.controls.maxDistance=31,this.controls.maxPolarAngle=Math.PI*0.45,this.controls.minPolarAngle=0.14,this.controls.target.set(0,0.2,0.3),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let $=this.container.clientWidth||window.innerWidth,Z=this.container.clientHeight||window.innerHeight;this.camera.aspect=$/Z,this.camera.updateProjectionMatrix(),this.renderer.setSize($,Z)})}initLightsAndEnvironment(){this.daySkyTex=PZ(!1),this.nightSkyTex=PZ(!0),this.skyMat=new R6({map:this.daySkyTex,side:c8,fog:!1}),this.skyDome=new K0(new v8(75,24,16),this.skyMat),this.scene.add(this.skyDome),this.moonMesh=new K0(new v8(2.4,16,16),new R6({color:16710083,fog:!1})),this.moonMesh.position.set(-28,30,-34),this.moonMesh.visible=!1,this.scene.add(this.moonMesh),this.clouds=[];let J=new r({color:16777215,roughness:0.95,transparent:!0,opacity:0.85});for(let W=0;W<8;W++){let X=new h0,U=0.8+W%3*0.35;X.add(new K0(new v8(1.1*U,10,8),J)),X.add(new K0(new v8(0.85*U,10,8),J).translateX(1*U).translateY(-0.15)),X.add(new K0(new v8(0.8*U,10,8),J).translateX(-0.95*U).translateY(-0.18)),X.scale.set(1.25,0.55,0.9);let Y=W/8*Math.PI*2,G=20+W%3*7;X.position.set(Math.cos(Y)*G,15+W%3*3,Math.sin(Y)*G),this.scene.add(X),this.clouds.push({mesh:X,speed:0.015+W%3*0.006,ang:Y,dist:G})}this.cloudMat=J,this.hemiLight=new dJ(15792383,8744273,0.95),this.scene.add(this.hemiLight),this.sunLight=new d7(16773590,2),this.sunLight.position.set(14,24,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=58;let Q=15.5;this.sunLight.shadow.camera.left=-Q,this.sunLight.shadow.camera.right=Q,this.sunLight.shadow.camera.top=Q,this.sunLight.shadow.camera.bottom=-Q,this.sunLight.shadow.bias=-0.00045,this.scene.add(this.sunLight),this.fillLight=new d7(9684477,0.45),this.fillLight.position.set(-15,11,-12),this.scene.add(this.fillLight),this.nightLights=[];let $=(W,X,U,Y,G=8)=>{let N=new nJ(W,0,G,1.5);N.position.set(X,U,Y),this.scene.add(N),this.nightLights.push(N)};$(16096779,0,2.5,7.6),$(2282478,-7.6,2.5,0),$(11032055,0,2.5,-7.6),$(16498468,0,3,0,11.5),$(16486972,-7.5,2.4,7.5),$(16707722,-1.5,2.4,-7.5),$(3718648,7.5,2.2,5);let Z=new r({color:3889458,roughness:0.96}),K=new K0(new n8(58,58,0.5,48),Z);K.position.y=-0.62,K.receiveShadow=!0,this.scene.add(K)}getTileTransform(J){if(J===0)return{x:M6,y:E8,z:M6,rotY:0,outX:0.7,outZ:0.7,w:u6,d:u6};if(J<10)return{x:(4-(J-1))*m6,y:E8,z:M6,rotY:0,outX:0,outZ:1,w:m6,d:GQ};if(J===10)return{x:-M6,y:E8,z:M6,rotY:0,outX:-0.7,outZ:0.7,w:u6,d:u6};if(J<20){let $=J-11;return{x:-M6,y:E8,z:(4-$)*m6,rotY:-Math.PI/2,outX:-1,outZ:0,w:m6,d:GQ}}if(J===20)return{x:-M6,y:E8,z:-M6,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:u6,d:u6};if(J<30)return{x:(J-21-4)*m6,y:E8,z:-M6,rotY:Math.PI,outX:0,outZ:-1,w:m6,d:GQ};if(J===30)return{x:M6,y:E8,z:-M6,rotY:Math.PI,outX:0.7,outZ:-0.7,w:u6,d:u6};let Q=J-31;return{x:M6,y:E8,z:(Q-4)*m6,rotY:Math.PI/2,outX:1,outZ:0,w:m6,d:GQ}}buildBoard(){let J=BX(),Q=new r({map:J,roughness:0.55,metalness:0.08}),$=new r({map:UQ(12,12),roughness:0.88}),Z=new r({map:zX(),roughness:0.88}),K=new K0(new J8(u9+8.6,0.36,u9+8.6),Q);K.position.y=-0.22,K.receiveShadow=!0,K.castShadow=!0,this.scene.add(K);let W=new K0(new J8(u9+5.2,0.06,u9+5.2),$);W.position.y=-0.01,W.receiveShadow=!0,this.scene.add(W);let X=9.45,U=X*2+1.1,Y=(O,V,M,E,D=0)=>{let z=new K0(new V6(O,V),Z);z.rotation.order="YXZ",z.rotation.x=-Math.PI/2,z.rotation.y=D,z.position.set(M,0.015,E),z.receiveShadow=!0,this.scene.add(z)};Y(1.15,U,X,0,0),Y(1.15,U,-X,0,0),Y(1.15,U,0,X,Math.PI/2),Y(1.15,U,0,-X,Math.PI/2);let G=new K0(new J8(u9+0.32,0.18,u9+0.32),new r({color:1714208,roughness:0.45,metalness:0.18}));G.position.y=0.06,G.receiveShadow=!0,G.castShadow=!0,this.scene.add(G);let N=9*m6,q=new K0(new V6(N,N),new r({map:IX(),roughness:0.62}));q.rotation.x=-Math.PI/2,q.position.y=E8,q.receiveShadow=!0,this.scene.add(q);let F=new K0(new k6(2.05,0.065,12,48),new r({color:14251782,metalness:0.82,roughness:0.24}));F.rotation.x=Math.PI/2,F.position.set(0,E8+0.035,0.24),F.castShadow=!0,this.scene.add(F),Q8.forEach((O)=>{let V=this.getTileTransform(O.id),M=AX(O),E=new r({map:M,roughness:0.56,metalness:0.04}),D=new K0(new V6(V.w-0.015,V.d-0.015),E);if(D.rotation.order="YXZ",D.rotation.x=-Math.PI/2,D.rotation.y=V.rotY,D.position.set(V.x,E8+0.004,V.z),D.receiveShadow=!0,D.userData.tileId=O.id,this.scene.add(D),this.tileMeshes.push(D),O.type==="property"||O.type==="station"||O.type==="utility"){let z=new K0(new J8(V.w*0.78,0.07,0.14),new r({color:16777215,roughness:0.3,metalness:0.25}));z.position.set(V.x+V.outX*(V.d*0.45),E8+0.04,V.z+V.outZ*(V.d*0.45)),z.rotation.y=V.rotY,z.visible=!1,z.castShadow=!0,this.scene.add(z),this.tileOwnerBars[O.id]=z;let P=new K0(new V6(V.w-0.05,V.d-0.05),new R6({color:8330525,transparent:!0,opacity:0.38}));P.rotation.order="YXZ",P.rotation.x=-Math.PI/2,P.rotation.y=V.rotY,P.position.set(V.x,E8+0.01,V.z),P.visible=!1,this.scene.add(P),this.tileMortgageOverlays[O.id]=P;let A=new h0;A.position.set(V.x,E8,V.z),A.rotation.y=V.rotY,this.scene.add(A),this.houseGroups[O.id]=A}})}buildDice(){let Q=[3,4,1,6,2,5].map((Z)=>new r({map:PX(Z),roughness:0.22,metalness:0.06})),$=new J8(0.64,0.64,0.64);this.diceMeshes=[0,1].map((Z)=>{let K=new K0($,Q);return K.rotation.order="YXZ",K.castShadow=!0,K.receiveShadow=!0,K.position.set(Z===0?-0.6:0.6,E8+0.32,0.24),this.scene.add(K),K}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(J,Q=0){switch(J){case 1:return new g8(0,Q,0,"YXZ");case 6:return new g8(Math.PI,Q,0,"YXZ");case 2:return new g8(-Math.PI/2,Q,0,"YXZ");case 5:return new g8(Math.PI/2,Q,0,"YXZ");case 3:return new g8(0,Q,Math.PI/2,"YXZ");case 4:return new g8(0,Q,-Math.PI/2,"YXZ");default:return new g8(0,Q,0,"YXZ")}}setDieImmediate(J,Q){this.diceMeshes[J].rotation.copy(this.getEulerForDieFace(Q,J===0?0.22:-0.3))}rollDice3D(J,Q,$){if(this.cameraMode==="auto")this.setAutoCameraGoal(new v(0,9.6,8.6),new v(0,0.3,0.24));let Z=[{pos:new v(-0.62,E8+0.32,0.32),num:J,yaw:(Math.random()-0.5)*0.9},{pos:new v(0.62,E8+0.32,0.16),num:Q,yaw:(Math.random()-0.5)*0.9}],K=[new v(-2.6,4,2.2),new v(2.6,4.2,2)],W=[new v(Math.random()*6,Math.random()*6,Math.random()*6),new v(Math.random()*6,Math.random()*6,Math.random()*6)];this.diceAnim={elapsed:0,duration:0.92,starts:K,targets:Z,startRots:W,onComplete:$}}buildActiveHalo(){this.activeHalo=new K0(new m7(0.28,0.42,24),new R6({color:16436245,side:Q6,transparent:!0,opacity:0.88})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=E8+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}createTokenMesh(J,Q){let $=O9[J]||O9[0],Z=new h0,K=new r({color:Q,metalness:0.5,roughness:0.22}),W=new r({color:16498468,metalness:0.88,roughness:0.18}),X=new K0(new n8(0.24,0.28,0.09,20),K);if(X.position.y=0.045,X.castShadow=!0,Z.add(X),$.id==="olive"){let U=new K0(new v8(0.18,18,14),new r({color:5078031,roughness:0.18,metalness:0.12}));U.scale.set(0.88,1.25,0.88),U.position.y=0.29,U.castShadow=!0,Z.add(U);let Y=new K0(new v8(0.06,10,10),new r({color:14427686,roughness:0.3}));Y.position.set(0,0.48,0.05),Z.add(Y)}else if($.id==="disco"){let U=new K0(new D9(0.2,1),new r({color:16317180,metalness:0.96,roughness:0.06,emissive:8141549,emissiveIntensity:0.3}));U.position.y=0.31,U.castShadow=!0,U.userData.spin=!0,Z.add(U)}else if($.id==="car"){let U=new K0(new J8(0.24,0.12,0.44),K);U.position.y=0.16,U.castShadow=!0,Z.add(U);let Y=new K0(new J8(0.2,0.1,0.22),new r({color:12248829,metalness:0.65,roughness:0.12}));Y.position.set(0,0.25,-0.02),Z.add(Y);let G=new r({color:1120295,roughness:0.85});[[-0.12,0.14],[0.12,0.14],[-0.12,-0.14],[0.12,-0.14]].forEach(([N,q])=>{let F=new K0(new n8(0.06,0.06,0.05,10),G);F.rotation.z=Math.PI/2,F.position.set(N,0.11,q),Z.add(F)})}else if($.id==="crown"){let U=new K0(new n8(0.18,0.15,0.16,8),W);U.position.y=0.19,U.castShadow=!0,Z.add(U);for(let Y=0;Y<5;Y++){let G=Y/5*Math.PI*2;Z.add(new K0(new L8(0.05,0.16,5),W).translateX(Math.cos(G)*0.13).translateY(0.34).translateZ(Math.sin(G)*0.13))}Z.add(new K0(new v9(0.07),new r({color:15680580,emissive:10033947,emissiveIntensity:0.45})).translateY(0.29))}else if($.id==="guitar"){let U=new r({color:12730636,roughness:0.42}),Y=new K0(new n8(0.14,0.14,0.07,14),U);Y.rotation.x=Math.PI/2,Y.position.y=0.21,Y.castShadow=!0,Z.add(Y),Z.add(new K0(new J8(0.05,0.32,0.04),new r({color:4528643})).translateY(0.42))}else{let U=new K0(new J8(0.24,0.3,0.16),K);U.position.y=0.24,U.castShadow=!0,Z.add(U),Z.add(new K0(new J8(0.18,0.12,0.06),W).translateY(0.19).translateZ(0.1))}return Z}syncPlayers(J,Q){let $=new Set(J.map((W)=>W.id));Object.keys(this.tokenMeshes).forEach((W)=>{if(!$.has(Number(W)))this.scene.remove(this.tokenMeshes[W]),delete this.tokenMeshes[W]});let Z={};J.forEach((W)=>{if(W.bankrupt){if(this.tokenMeshes[W.id])this.tokenMeshes[W.id].visible=!1;return}if(!this.tokenMeshes[W.id]){let U=this.createTokenMesh(W.tokenIdx,W.hex);U.position.copy(this.getSlotPosition(W.pos,W.inJail,0)),this.scene.add(U),this.tokenMeshes[W.id]=U}this.tokenMeshes[W.id].visible=!0;let X=`${W.pos}_${W.inJail?"J":"N"}`;if(!Z[X])Z[X]=[];Z[X].push(W)}),Object.values(Z).forEach((W)=>{W.forEach((X,U)=>{let Y=this.tokenMeshes[X.id];if(!this.isPlayerHopping(X.id)){let G=this.getSlotPosition(X.pos,X.inJail,U);if(Y.position.lerp(G,0.35),Y.position.distanceTo(G)<0.02)Y.position.copy(G)}})});let K=J.find((W)=>W.id===Q&&!W.bankrupt);if(K&&this.tokenMeshes[K.id]){this.activeHalo.visible=!0;let W=this.tokenMeshes[K.id].position;this.activeHalo.position.set(W.x,E8+0.025,W.z)}else this.activeHalo.visible=!1}getSlotPosition(J,Q,$){let Z=this.getTileTransform(J),K=[[-0.22,-0.16],[0.22,-0.16],[-0.22,0.22],[0.22,0.22]],[W,X]=K[$%4];if(J===10){if(Q)W=0.22+$%2*0.26,X=-0.26+Math.floor($/2)*0.26;else W=-0.46+$%2*0.24,X=0.48;return new v(Z.x+W,E8,Z.z+X)}let U=new v(W,0,X);return U.applyAxisAngle(new v(0,1,0),Z.rotY),new v(Z.x+U.x,E8,Z.z+U.z)}isPlayerHopping(J){return this.hopAnims.some((Q)=>Q.playerId===J)}animateTokenStep(J,Q,$,Z,K){let W=this.tokenMeshes[J];if(!W){if(K)K();return}let X=W.position.clone(),U=this.getSlotPosition(Q,$,Z);if(this.cameraMode==="auto")this.focusCameraOnTile(Q);this.hopAnims.push({playerId:J,mesh:W,start:X,end:U,elapsed:0,duration:0.21,peak:$?1.9:0.72,onDone:K})}focusCameraOnTile(J){let Q=this.getTileTransform(J),$=new v(Q.x*0.72,0.4,Q.z*0.72),Z=Math.hypot(Q.x,Q.z)||1,K=Q.x/Z,W=Q.z/Z;this.setAutoCameraGoal(new v(Q.x*0.45+K*9.6,9.8,Q.z*0.45+W*9.6),$)}setAutoCameraGoal(J,Q){this.camGoalPos.copy(J),this.camGoalTarget.copy(Q)}setCameraPreset(J,Q=0){if(this.cameraMode=J,this.lastUserDragTime=0,J==="overview")this.setAutoCameraGoal(new v(0,18.2,13),new v(0,0.15,0.2));else if(J==="street"){let $=this.getTileTransform(Q),Z=Math.hypot($.x,$.z)||1;this.setAutoCameraGoal(new v($.x+$.x/Z*5.8,4.2,$.z+$.z/Z*5.8),new v($.x*0.88,0.75,$.z*0.88))}else this.focusCameraOnTile(Q)}setTimeOfDay(J){if(this.isNight=J,this.skyMat.map=J?this.nightSkyTex:this.daySkyTex,this.skyMat.needsUpdate=!0,this.moonMesh.visible=J,this.cloudMat.opacity=J?0.18:0.85,J)this.scene.fog=new j9(725028,0.013),this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.58,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.58,this.nightLights.forEach((Q)=>Q.intensity=2.8),this.nightEmissives.forEach((Q)=>Q.mat.emissiveIntensity=Q.night);else this.scene.fog=new j9(14215413,0.0085),this.hemiLight.color.setHex(15792383),this.hemiLight.groundColor.setHex(8744273),this.hemiLight.intensity=0.95,this.sunLight.color.setHex(16773590),this.sunLight.intensity=2,this.nightLights.forEach((Q)=>Q.intensity=0),this.nightEmissives.forEach((Q)=>Q.mat.emissiveIntensity=Q.day)}syncProperties(J,Q){Q8.forEach(($)=>{let Z=J[$.id];if(!Z)return;let K=this.tileOwnerBars[$.id];if(K)if(Z.owner!==null)K.visible=!0,K.material.color.setHex(Q[Z.owner].hex);else K.visible=!1;let W=this.tileMortgageOverlays[$.id];if(W)W.visible=!!Z.mortgaged;let X=this.houseGroups[$.id];if(X&&$.type==="property"){let U=X.userData.count||0;if(U!==Z.houses){X.clear(),X.userData.count=Z.houses;let Y=this.getTileTransform($.id),G=-Y.d*0.37;if(Z.houses===5){let N=this.createHotelMesh();N.position.set(0,0,G),X.add(N),this.triggerDropAnim(N,0),this.spawnBurst(new v(Y.x,E8+0.5,Y.z),14427686,18)}else for(let N=0;N<Z.houses;N++){let q=this.createHouseMesh();if(q.position.set(-0.34+N*0.225,0,G),X.add(q),N>=U)this.triggerDropAnim(q,0),this.spawnBurst(new v(Y.x,E8+0.35,Y.z),2278750,10)}}}})}createHouseMesh(){let J=new h0,Q=new K0(new J8(0.18,0.17,0.18),new r({color:16710127,roughness:0.72}));Q.position.y=0.085,Q.castShadow=!0,J.add(Q);let $=new K0(new L8(0.16,0.12,4),new r({color:1409085,roughness:0.55}));return $.rotation.y=Math.PI/4,$.position.y=0.23,$.castShadow=!0,J.add($),J.add(new K0(new J8(0.04,0.08,0.04),new r({color:12143148})).translateX(0.05).translateY(0.26).translateZ(-0.03)),J.add(new K0(new J8(0.05,0.08,0.02),new r({color:7877903})).translateX(-0.035).translateY(0.045).translateZ(0.09)),J.add(new K0(new J8(0.05,0.05,0.02),new r({color:16707722,emissive:16096779,emissiveIntensity:0.9})).translateX(0.045).translateY(0.1).translateZ(0.09)),J}createHotelMesh(){let J=new h0,Q=new K0(new J8(0.46,0.44,0.26),new r({color:12131356,roughness:0.42}));Q.position.y=0.22,Q.castShadow=!0,J.add(Q);let $=new r({color:16436245,metalness:0.82,roughness:0.22}),Z=new r({color:16707722,emissive:16096779,emissiveIntensity:1});J.add(new K0(new J8(0.5,0.06,0.3),$).translateY(0.46)),J.add(new K0(new J8(0.18,0.05,0.1),$).translateY(0.12).translateZ(0.15));for(let K=0;K<2;K++)for(let W=-1;W<=1;W++)J.add(new K0(new J8(0.08,0.07,0.02),Z).translateX(W*0.13).translateY(0.24+K*0.12).translateZ(0.135));return J}triggerDropAnim(J,Q){J.position.y=Q+1.8,this.dropAnims.push({obj:J,startY:Q+1.8,endY:Q,elapsed:0,duration:0.42})}spawnBurst(J,Q=16436245,$=20){let Z=new J8(0.09,0.09,0.09);for(let K=0;K<$;K++){let W=new R6({color:Q}),X=new K0(Z,W);X.position.copy(J),this.scene.add(X);let U=Math.random()*Math.PI*2,Y=1.4+Math.random()*2.8;this.particles.push({mesh:X,vel:new v(Math.cos(U)*Y,2.5+Math.random()*3.5,Math.sin(U)*Y),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let J=[16436245,15680580,2278750,3718648,12616956];for(let Q=0;Q<6;Q++)setTimeout(()=>{this.spawnBurst(new v((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),J[Q%J.length],26)},Q*240)}initInteraction(){let J=new iJ,Q=new _0,$=0,Z=0;this.renderer.domElement.addEventListener("pointerdown",(K)=>{$=K.clientX,Z=K.clientY}),this.renderer.domElement.addEventListener("pointerup",(K)=>{if(Math.hypot(K.clientX-$,K.clientY-Z)>7)return;let W=this.renderer.domElement.getBoundingClientRect();Q.x=(K.clientX-W.left)/W.width*2-1,Q.y=-((K.clientY-W.top)/W.height)*2+1,J.setFromCamera(Q,this.camera);let X=J.intersectObjects(this.tileMeshes,!1);if(X.length>0&&this.onTileClick)this.onTileClick(X[0].object.userData.tileId)})}animate(){requestAnimationFrame(()=>this.animate());let J=Math.min(this.clock.getDelta(),0.05),Q=this.clock.elapsedTime;for(let Z of this.animatedCallbacks)Z(Q,this.isNight);if(this.clouds.forEach((Z)=>{let K=Z.ang+Q*Z.speed;Z.mesh.position.x=Math.cos(K)*Z.dist,Z.mesh.position.z=Math.sin(K)*Z.dist}),Object.values(this.tokenMeshes).forEach((Z)=>{Z.children.forEach((K)=>{if(K.userData.spin)K.rotation.y=Q*2.2})}),this.activeHalo.visible){let Z=1+Math.sin(Q*5)*0.1;this.activeHalo.scale.set(Z,Z,1)}if(this.diceAnim){let Z=this.diceAnim;Z.elapsed+=J;let K=Math.min(1,Z.elapsed/Z.duration),W=1-Math.pow(1-K,3),X=K<0.55?Math.sin(K/0.55*Math.PI)*2.8:K<0.82?Math.sin((K-0.55)/0.27*Math.PI)*0.9:Math.sin((K-0.82)/0.18*Math.PI)*0.25;if([0,1].forEach((U)=>{let Y=this.diceMeshes[U];Y.position.lerpVectors(Z.starts[U],Z.targets[U].pos,W),Y.position.y=Z.targets[U].pos.y+X;let G=this.getEulerForDieFace(Z.targets[U].num,Z.targets[U].yaw);if(K<0.78){let N=(1-K)*14;Y.rotation.set(Z.startRots[U].x+N,Z.startRots[U].y+N*1.3,Z.startRots[U].z+N*0.8,"YXZ")}else{let N=(K-0.78)/0.22;Y.rotation.x=Y6.lerp(Y.rotation.x,G.x,N),Y.rotation.y=Y6.lerp(Y.rotation.y,G.y,N),Y.rotation.z=Y6.lerp(Y.rotation.z,G.z,N)}}),K>=1){[0,1].forEach((Y)=>{this.diceMeshes[Y].position.copy(Z.targets[Y].pos),this.diceMeshes[Y].rotation.copy(this.getEulerForDieFace(Z.targets[Y].num,Z.targets[Y].yaw))});let U=Z.onComplete;if(this.diceAnim=null,U)U()}}for(let Z=this.hopAnims.length-1;Z>=0;Z--){let K=this.hopAnims[Z];K.elapsed+=J;let W=Math.min(1,K.elapsed/K.duration);K.mesh.position.lerpVectors(K.start,K.end,W),K.mesh.position.y=E8+Math.sin(W*Math.PI)*K.peak;let X=1+Math.sin(W*Math.PI)*0.16;if(K.mesh.scale.set(1/Math.sqrt(X),X,1/Math.sqrt(X)),W>=1){if(K.mesh.position.copy(K.end),K.mesh.scale.set(1,1,1),this.hopAnims.splice(Z,1),K.onDone)K.onDone()}}for(let Z=this.dropAnims.length-1;Z>=0;Z--){let K=this.dropAnims[Z];K.elapsed+=J;let W=Math.min(1,K.elapsed/K.duration),X=1-Math.abs(Math.cos(W*Math.PI*1.5))*(1-W);if(K.obj.position.y=Y6.lerp(K.startY,K.endY,X),W>=1)K.obj.position.y=K.endY,this.dropAnims.splice(Z,1)}for(let Z=this.particles.length-1;Z>=0;Z--){let K=this.particles[Z];if(K.life+=J,K.vel.y-=9.5*J,K.mesh.position.addScaledVector(K.vel,J),K.mesh.rotation.x+=5*J,K.mesh.rotation.y+=4*J,K.mesh.position.y<E8)K.mesh.position.y=E8,K.vel.y*=-0.35;if(K.life>=K.maxLife)this.scene.remove(K.mesh),K.mesh.material.dispose(),this.particles.splice(Z,1)}let $=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&($>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var NQ=!0,R7=null;function lG(){if(!NQ)return null;if(!R7){let J=window.AudioContext||window.webkitAudioContext;if(J)R7=new J}if(R7&&R7.state==="suspended")R7.resume();return R7}function d6(J,Q=0.08,$="sine",Z=0.07,K=0){let W=lG();if(!W)return;try{let X=W.currentTime+K,U=W.createOscillator(),Y=W.createGain();U.type=$,U.frequency.setValueAtTime(J,X),Y.gain.setValueAtTime(Z,X),Y.gain.exponentialRampToValueAtTime(0.0008,X+Q),U.connect(Y),Y.connect(W.destination),U.start(X),U.stop(X+Q)}catch(X){}}function cG(){[0,0.14,0.28,0.45,0.62].forEach((J,Q)=>{d6(220+Q*45+Math.random()*60,0.055,"triangle",0.09,J)})}function nG(){d6(520,0.045,"triangle",0.055)}function e8(){d6(660,0.09,"sine",0.08,0),d6(990,0.14,"sine",0.08,0.08)}function FQ(){d6(280,0.1,"sawtooth",0.05,0),d6(210,0.15,"sawtooth",0.05,0.09)}function sG(){d6(95,0.18,"sine",0.14,0),d6(110,0.16,"sine",0.12,0.18),d6(440,0.12,"triangle",0.06,0.18)}function iG(){for(let J=0;J<6;J++)d6(J%2===0?1180:1040,0.07,"square",0.045,J*0.07)}var X8=null,l=null,_Z=!1,$9={count:3,players:[{name:"Tú",isBot:!1,tokenIdx:0},{name:"Carmen (Bot)",isBot:!0,tokenIdx:1},{name:"Manolo (Bot)",isBot:!0,tokenIdx:2},{name:"Lucía (Bot)",isBot:!0,tokenIdx:3}]};function qQ(J){for(let Q=J.length-1;Q>0;Q--){let $=Math.floor(Math.random()*(Q+1));[J[Q],J[$]]=[J[$],J[Q]]}return J}function f0(J){return String(J).replace(/[&<>"']/g,(Q)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q])}function oG(J,Q,$){let Z={};return Q8.forEach((W)=>{if(W.type==="property"||W.type==="station"||W.type==="utility")Z[W.id]={owner:null,houses:0,mortgaged:!1}}),{players:J.map((W,X)=>{let U=O9[W.tokenIdx]||O9[X%O9.length];return{id:X,name:W.name.trim()||`Jugador ${X+1}`,isBot:W.isBot,tokenIdx:W.tokenIdx,emoji:U.emoji,color:U.color,hex:U.hex,money:Q,pos:0,inJail:!1,jailTurns:0,jailCards:0,bankrupt:!1}}),props:Z,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:$,pot:0,chanceDeck:qQ([...LZ]),chestDeck:qQ([...MZ]),pendingDebt:null,log:[]}}function M8(){return l.players[l.turnIndex]}function l6(J){return Object.keys(l.props).map(Number).filter((Q)=>l.props[Q].owner===J)}function k7(J){return Q8.filter((Q)=>Q.group===J)}function TX(J,Q){let $=k7(Q);return $.length>0&&$.every((Z)=>l.props[Z.id].owner===J)}function SX(J){return k7(J).some((Q)=>l.props[Q.id].mortgaged)}function jX(J){return Q8.filter((Q)=>Q.type==="station"&&l.props[Q.id].owner===J&&!l.props[Q.id].mortgaged).length}function aG(J){return Q8.filter((Q)=>Q.type==="utility"&&l.props[Q.id].owner===J&&!l.props[Q.id].mortgaged).length}function rG(J,Q){let $=l.props[J.id];if(!$||$.owner===null||$.mortgaged)return 0;if(J.type==="station")return DX[jX($.owner)]||50;if(J.type==="utility")return Q*(aG($.owner)>=2?10:4);if(J.type==="property"){if($.houses>0)return J.rents[$.houses];let Z=J.rents[0];return TX($.owner,J.group)&&!SX(J.group)?Z*2:Z}return 0}function DQ(J,Q){let $=Q8[Q];if($.type!=="property")return!1;let Z=l.props[Q];if(Z.owner!==J||Z.mortgaged||Z.houses>=5)return!1;if(!TX(J,$.group)||SX($.group))return!1;if(l.players[J].money<$.houseCost)return!1;let K=Math.min(...k7($.group).map((W)=>l.props[W.id].houses));return Z.houses===K}function EQ(J,Q){let $=Q8[Q];if($.type!=="property")return!1;let Z=l.props[Q];if(Z.owner!==J||Z.houses<=0)return!1;let K=Math.max(...k7($.group).map((W)=>l.props[W.id].houses));return Z.houses===K}function OQ(J,Q){let $=Q8[Q],Z=l.props[Q];if(!Z||Z.owner!==J||Z.mortgaged)return!1;if($.type==="property"&&k7($.group).some((K)=>l.props[K.id].houses>0))return!1;return!0}function e0(J,Q){if(l.log.unshift({icon:J,html:Q}),l.log.length>70)l.log.pop()}function o8(J){document.getElementById("hud-banner").innerHTML=J}function $8(){if(!l)return;let J=M8();if(X8)X8.syncPlayers(l.players,J.id),X8.syncProperties(l.props,l.players);let Q=document.getElementById("hud-pot");if(l.freeParkingPot)Q.classList.remove("hidden"),Q.textContent=`\uD83C\uDF33 Bote Alquería: ${l.pot}€`;else Q.classList.add("hidden");document.getElementById("hud-dice").textContent=`\uD83C\uDFB2 ${l.dice[0]} + ${l.dice[1]}`;let $=l.players.map((q)=>{let F=q.id===l.turnIndex&&!q.bankrupt,O=l6(q.id),V=O.filter((M)=>Q8[M].type==="station").length;return`
      <div class="p-2.5 rounded-xl border transition ${F?"border-amber-400 bg-white/15 shadow-lg":"border-white/10 bg-black/35"} ${q.bankrupt?"opacity-40":""}">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-7 h-7 rounded-full flex items-center justify-center text-sm shadow shrink-0" style="background:${q.color}">${q.emoji}</span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-white truncate flex items-center gap-1">
                <span>${f0(q.name)}</span>
                ${q.inJail?'<span class="px-1.5 rounded bg-orange-500/80 text-[10px]">\uD83C\uDFEB IES</span>':""}
                ${q.bankrupt?'<span class="px-1.5 rounded bg-red-600 text-[10px]">KO</span>':""}
              </div>
              <div class="text-[11px] text-slate-300 truncate">
                \uD83D\uDCCD ${Q8[q.pos].name} · ${O.length} prop. ${V?`· \uD83E\uDEA9${V}/3`:""}
              </div>
            </div>
          </div>
          <div class="text-sm font-black text-amber-300 tabular-nums shrink-0">${q.money}€</div>
        </div>
      </div>
    `}).join("");document.getElementById("players-list-desktop").innerHTML=$,document.getElementById("players-list-mobile").innerHTML=$,document.getElementById("active-player-chip").innerHTML=`
    <span class="w-6 h-6 rounded-full inline-flex items-center justify-center text-xs" style="background:${J.color}">${J.emoji}</span>
    <span class="font-extrabold text-white truncate max-w-[115px] sm:max-w-[160px]">${f0(J.name)}</span>
    <span class="font-black text-amber-300 tabular-nums">${J.money}€</span>
  `;let Z=!J.isBot&&!J.bankrupt&&l.phase!=="GAME_OVER",K=document.getElementById("btn-roll"),W=document.getElementById("btn-end-turn");K.classList.toggle("hidden",!(Z&&l.phase==="PRE_ROLL")),K.textContent=J.inJail?"\uD83C\uDFB2 Dobles (Salir)":"\uD83C\uDFB2 Tirar dados",W.classList.toggle("hidden",!(Z&&l.phase==="POST_ROLL"));let X=document.getElementById("jail-bar"),U=Z&&l.phase==="PRE_ROLL"&&J.inJail;if(X.classList.toggle("hidden",!U),U){document.getElementById("jail-status-txt").textContent=`\uD83C\uDFEB IES Gonzalo Nazareno (Intento ${J.jailTurns+1}/3)`;let q=document.getElementById("btn-jail-pay");q.disabled=J.money<50,q.classList.toggle("opacity-45",J.money<50),document.getElementById("btn-jail-card").classList.toggle("hidden",J.jailCards<=0)}let Y=document.getElementById("debt-bar"),G=Z&&l.phase==="DEBT"&&l.pendingDebt;if(Y.classList.toggle("hidden",!G),G){document.getElementById("debt-txt").textContent=`⚠️ Debes ${l.pendingDebt.amount}€ (${l.pendingDebt.reason})`;let q=document.getElementById("btn-pay-debt");q.disabled=J.money<l.pendingDebt.amount,q.classList.toggle("opacity-45",J.money<l.pendingDebt.amount)}let N=l.log.slice(0,40).map((q)=>`
    <div class="px-2.5 py-1.5 rounded-lg bg-black/35 border border-white/10 text-slate-200 text-xs">
      <span class="mr-1">${q.icon}</span><span>${q.html}</span>
    </div>
  `).join("");document.getElementById("event-log-desktop").innerHTML=N,document.getElementById("event-log-mobile").innerHTML=N}function tG(){if(!l||l.phase!=="PRE_ROLL")return;let J=M8();if(J.isBot||J.bankrupt)return;fX()}function fX(){let J=M8();l.phase="MOVING";let Q=1+Math.floor(Math.random()*6),$=1+Math.floor(Math.random()*6);l.dice=[Q,$],$8(),o8(`${J.emoji} <b>${f0(J.name)}</b> lanza los dados 3D...`),cG(),X8.rollDice3D(Q,$,()=>{eG(Q,$)})}function eG(J,Q){let $=M8(),Z=J+Q,K=J===Q;if($.inJail)if(K){$.inJail=!1,$.jailTurns=0,l.doublesCount=0,e0("\uD83C\uDF93",`<b>${f0($.name)}</b> saca dobles (${J}+${Q}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),o8(`\uD83C\uDF93 ¡Dobles (${J}+${Q})! Sales libre del Gonzalo Nazareno.`),wZ($,Z,!1);return}else if($.jailTurns++,$.jailTurns>=3){$.inJail=!1,$.jailTurns=0,e0("\uD83C\uDFEB",`<b>${f0($.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga 50€ y sale (${J}+${Q}).`),V7($,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!$.bankrupt)wZ($,Z,!1)});return}else{e0("\uD83C\uDFEB",`<b>${f0($.name)}</b> saca ${J}+${Q} y sigue castigado en el <b>Gonzalo Nazareno</b> (${$.jailTurns}/3).`),o8(`\uD83C\uDFEB ${J}+${Q}: sigues en el Gonzalo Nazareno.`),l.phase="POST_ROLL",$8(),TZ();return}if(K){if(l.doublesCount++,l.doublesCount>=3){e0("\uD83D\uDEA8",`<b>${f0($.name)}</b> saca 3 dobles seguidos. ¡Directo al <b>IES Gonzalo Nazareno</b>!`),jZ($),l.phase="POST_ROLL",$8(),TZ();return}}else l.doublesCount=0;e0("\uD83C\uDFB2",`<b>${f0($.name)}</b> saca <b>${J} + ${Q} = ${Z}</b>${K?" (¡Dobles!)":""}.`),o8(`${$.emoji} <b>${f0($.name)}</b> avanza ${Z} casillas...`),wZ($,Z,K)}function wZ(J,Q,$){let Z=Q,K=()=>{if(Z<=0){fZ(J,$);return}if(Z--,J.pos=(J.pos+1)%40,nG(),J.pos===0){J.money+=200,e8();let X=X8.getTileTransform(0);X8.spawnBurst(new v(X.x,0.7,X.z),16436245,22),e0("\uD83C\uDFDB️",`<b>${f0(J.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+200€</b>.`)}let W=l.players.filter((X)=>!X.bankrupt&&X.id!==J.id&&X.pos===J.pos&&!X.inJail).length;X8.animateTokenStep(J.id,J.pos,!1,W,()=>{$8(),K()})};K()}function JN(J,Q,$=!0,Z=!1){if($&&Q<J.pos)J.money+=200,e8(),e0("\uD83C\uDFDB️",`<b>${f0(J.name)}</b> pasa por la Salida y cobra <b>+200€</b>.`);J.pos=Q,X8.animateTokenStep(J.id,Q,!1,0,()=>{$8(),fZ(J,Z)})}function jZ(J){iG(),J.pos=10,J.inJail=!0,J.jailTurns=0,l.doublesCount=0,o8(`\uD83C\uDFEB ¡Suena el timbre! <b>${f0(J.name)}</b> va directo al IES Gonzalo Nazareno.`),X8.animateTokenStep(J.id,10,!0,0,()=>{let Q=X8.getTileTransform(10);X8.spawnBurst(new v(Q.x,0.9,Q.z),16347926,18),$8()})}function _8(J){let Q=M8();if(l.phase==="GAME_OVER")return;if(Q.bankrupt){RQ();return}if(J&&!Q.inJail){if(l.phase="PRE_ROLL",o8(`\uD83C\uDFB2 ¡Dobles! <b>${f0(Q.name)}</b> vuelve a tirar.`),$8(),Q.isBot)setTimeout(()=>yZ(),700)}else l.phase="POST_ROLL",$8(),TZ()}function fZ(J,Q){let $=Q8[J.pos],Z=l.dice[0]+l.dice[1];if(l.phase="ACTION",o8(`${J.emoji} <b>${f0(J.name)}</b> llega a <b>${$.name}</b>.`),X8.cameraMode==="auto")X8.focusCameraOnTile($.id);if($8(),$.type==="station")sG();if($.type==="go"){_8(Q);return}if($.type==="jail"){e0("\uD83C\uDFEB",`<b>${f0(J.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),_8(Q);return}if($.type==="gojail"){e0("\uD83D\uDEA8",`<b>${f0(J.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),jZ(J),_8(!1);return}if($.type==="parking"){if(l.freeParkingPot&&l.pot>0){let W=l.pot;l.pot=0,J.money+=W,e8();let X=X8.getTileTransform(20);X8.spawnBurst(new v(X.x,0.9,X.z),8702998,26),e0("\uD83C\uDF33",`<b>${f0(J.name)}</b> se lleva el bote del Parque de la Alquería: <b>+${W}€</b>.`),o8(`\uD83C\uDF33 ¡Bote del Parque de la Alquería! +${W}€`)}else e0("\uD83C\uDF33",`<b>${f0(J.name)}</b> pasea por el Parque de la Alquería.`);_8(Q);return}if($.type==="festivity"){J.money+=$.bonus,e8();let W=X8.getTileTransform(35);X8.spawnBurst(new v(W.x,0.9,W.z),16007006,24),e0("\uD83C\uDF38",`<b>${f0(J.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${$.bonus}€</b>.`),o8(`\uD83C\uDF38 ¡Viva la Romería de Valme! +${$.bonus}€`),_8(Q);return}if($.type==="tax"){e0("\uD83D\uDCB8",`<b>${f0(J.name)}</b> paga <b>${$.amount}€</b> por ${$.name}.`),V7(J,$.amount,null,$.name,()=>_8(Q));return}if($.type==="chance"||$.type==="chest"){WN(J,$.type,Q);return}let K=l.props[$.id];if(K.owner===null)if(J.isBot)UN(J,$,Q);else XN(J,$,Q);else if(K.owner===J.id)e0("\uD83C\uDFE0",`<b>${f0(J.name)}</b> pasa por su propiedad (${$.name}).`),_8(Q);else if(K.mortgaged)e0("\uD83D\uDCC4",`${$.name} está hipotecada. <b>${f0(J.name)}</b> no paga.`),_8(Q);else{let W=l.players[K.owner],X=rG($,Z),U=$.type==="station"?` (${jX(W.id)}/3 estaciones)`:"";e0("\uD83D\uDCB6",`<b>${f0(J.name)}</b> paga <b>${X}€</b> a <b>${f0(W.name)}</b> por ${$.name}${U}.`),o8(`\uD83D\uDCB6 Alquiler en ${$.name}: <b>${X}€</b> para ${f0(W.name)}`),V7(J,X,W.id,`Alquiler de ${$.name}`,()=>_8(Q))}}function V7(J,Q,$,Z,K){if(J.money>=Q){if(J.money-=Q,FQ(),$!==null)l.players[$].money+=Q;else if(l.freeParkingPot)l.pot+=Q;if($8(),K)K();return}if(J.isBot){if(HN(J,Q),J.money>=Q){if(J.money-=Q,$!==null)l.players[$].money+=Q;else if(l.freeParkingPot)l.pot+=Q;if($8(),K)K()}else if(yX(J,$),$8(),vX(),l.phase!=="GAME_OVER"&&K)K()}else l.phase="DEBT",l.pendingDebt={amount:Q,creditorId:$,reason:Z,onResolved:K},o8(`⚠️ Te faltan ${Q-J.money}€ para pagar <b>${Z}</b>.`),$8()}function QN(){if(!l||l.phase!=="DEBT"||!l.pendingDebt)return;let J=M8(),Q=l.pendingDebt;if(J.money<Q.amount)return;if(J.money-=Q.amount,FQ(),Q.creditorId!==null)l.players[Q.creditorId].money+=Q.amount;else if(l.freeParkingPot)l.pot+=Q.amount;let $=Q.onResolved;if(l.pendingDebt=null,e0("✅",`<b>${f0(J.name)}</b> salda su deuda de ${Q.amount}€.`),$8(),$)$()}function $N(){if(!l||l.phase!=="DEBT"||!l.pendingDebt)return;let J=M8(),Q=l.pendingDebt.creditorId;if(l.pendingDebt=null,yX(J,Q),$8(),!vX())RQ()}function yX(J,Q){J.bankrupt=!0;let $=Math.max(0,J.money);if(J.money=0,Q!==null&&!l.players[Q].bankrupt){let Z=l.players[Q];Z.money+=$,Z.jailCards+=J.jailCards,l6(J.id).forEach((K)=>{l.props[K].owner=Q,l.props[K].houses=0}),e0("\uD83D\uDC80",`<b>${f0(J.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${f0(Z.name)}</b>.`)}else l6(J.id).forEach((Z)=>{l.props[Z]={owner:null,houses:0,mortgaged:!1}}),e0("\uD83D\uDC80",`<b>${f0(J.name)}</b> cae en <b>bancarrota</b>.`);J.jailCards=0}function vX(){let J=l.players.filter((Q)=>!Q.bankrupt);if(J.length===1){l.phase="GAME_OVER";let Q=J[0];return e8(),X8.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="text-5xl">${Q.emoji}</div>
      <div class="text-xs font-black uppercase tracking-widest text-amber-400">¡Victoria Nazarena!</div>
      <h2 class="text-2xl font-black text-white">${f0(Q.name)} domina Dos Hermanas</h2>
      <p class="text-xs text-slate-300">Termina con <b>${Q.money}€</b> y <b>${l6(Q.id).length} propiedades</b> en ${l.turnNumber} rondas.</p>
      <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm cursor-pointer">
        Jugar otra partida 3D
      </button>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function ZN(){let J=M8();if(!J.inJail||J.money<50||l.phase!=="PRE_ROLL")return;if(J.money-=50,l.freeParkingPot)l.pot+=50;J.inJail=!1,J.jailTurns=0,FQ(),e0("\uD83C\uDFEB",`<b>${f0(J.name)}</b> paga 50€ y sale del <b>IES Gonzalo Nazareno</b>.`),o8("\uD83C\uDFEB Saliste del Gonzalo Nazareno. ¡Tira los dados!"),$8()}function KN(){let J=M8();if(!J.inJail||J.jailCards<=0||l.phase!=="PRE_ROLL")return;J.jailCards--,J.inJail=!1,J.jailTurns=0,e8(),e0("\uD83D\uDCC4",`<b>${f0(J.name)}</b> usa su justificante para salir del <b>IES Gonzalo Nazareno</b>.`),o8("\uD83D\uDCC4 Justificante aceptado. ¡Tira los dados!"),$8()}function WN(J,Q,$){let Z=Q==="chance";if((Z?l.chanceDeck:l.chestDeck).length===0)if(Z)l.chanceDeck=qQ([...LZ]);else l.chestDeck=qQ([...MZ]);let W=(Z?l.chanceDeck:l.chestDeck).shift(),X=()=>{switch(document.getElementById("card-modal").classList.add("hidden"),e0(Z?"\uD83C\uDF40":"\uD83C\uDFDB️",`<b>${f0(J.name)}</b>: ${W.text}`),W.action){case"gain":J.money+=W.amount,e8(),$8(),_8($);break;case"pay":V7(J,W.amount,null,Z?"Suerte":"Caja Nazarena",()=>_8($));break;case"jail":jZ(J),_8(!1);break;case"jailCard":J.jailCards++,e8(),$8(),_8($);break;case"moveTo":JN(J,W.target,!0,$);break;case"moveBack":J.pos=(J.pos-W.steps+40)%40,X8.animateTokenStep(J.id,J.pos,!1,0,()=>{$8(),fZ(J,$)});break;case"repairs":{let U=0;if(l6(J.id).forEach((Y)=>{let G=l.props[Y].houses;if(G===5)U+=W.hotel;else if(G>0)U+=G*W.house}),U>0)V7(J,U,null,"Reformas",()=>_8($));else _8($);break}case"payEach":{let U=l.players.filter((G)=>!G.bankrupt&&G.id!==J.id),Y=U.length*W.amount;V7(J,Y,null,"Ronda de tapas",()=>{if(!J.bankrupt){if(l.freeParkingPot)l.pot=Math.max(0,l.pot-Y);U.forEach((G)=>G.money+=W.amount),$8()}_8($)});break}case"collectEach":{let U=l.players.filter((G)=>!G.bankrupt&&G.id!==J.id),Y=0;U.forEach((G)=>{let N=Math.min(G.money,W.amount);G.money-=N,Y+=N}),J.money+=Y,e8(),$8(),_8($);break}}};if(J.isBot)o8(`${Z?"\uD83C\uDF40":"\uD83C\uDFDB️"} ${W.text}`),setTimeout(X,950);else document.getElementById("card-content").innerHTML=`
      <div class="${Z?"bg-emerald-700":"bg-amber-600"} text-white px-5 py-3.5 flex items-center justify-between">
        <span class="font-black text-sm uppercase tracking-wider">${Z?"\uD83C\uDF40 Suerte":"\uD83C\uDFDB️ Caja Nazarena"}</span>
        <span class="text-lg">${Z?"\uD83C\uDFB2":"\uD83D\uDCDC"}</span>
      </div>
      <div class="p-5 space-y-4 text-center">
        <p class="text-sm font-semibold text-white leading-relaxed">${W.text}</p>
        <button id="card-ok-btn" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer">Aceptar</button>
      </div>
    `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=X}function XN(J,Q,$){let Z=E9[Q.group],K=J.money>=Q.price,W="";if(Q.type==="station")W=`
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
  `;let X=document.getElementById("decision-modal");X.classList.remove("hidden"),document.getElementById("btn-confirm-buy").onclick=()=>{J.money-=Q.price,l.props[Q.id].owner=J.id,e8();let U=X8.getTileTransform(Q.id);X8.spawnBurst(new v(U.x,0.5,U.z),J.hex,16),e0("\uD83C\uDFF7️",`<b>${f0(J.name)}</b> compra <b>${Q.name}</b> por <b>${Q.price}€</b>.`),X.classList.add("hidden"),$8(),_8($)},document.getElementById("btn-decline-buy").onclick=()=>{e0("⏭️",`<b>${f0(J.name)}</b> pasa de comprar ${Q.name}.`),X.classList.add("hidden"),_8($)}}function RQ(){if(!l||l.phase==="GAME_OVER")return;let J=(l.turnIndex+1)%l.players.length,Q=0;while(l.players[J].bankrupt&&Q<l.players.length)J=(J+1)%l.players.length,Q++;if(J<=l.turnIndex)l.turnNumber++;l.turnIndex=J,l.doublesCount=0,l.phase="PRE_ROLL";let $=M8();if(o8(`Turno de ${$.emoji} <b>${f0($.name)}</b>`),X8.cameraMode==="auto")X8.focusCameraOnTile($.pos);if($8(),$.isBot&&!$.bankrupt)setTimeout(()=>yZ(),650)}function TZ(){let J=M8();if(!J.isBot||J.bankrupt||l.phase==="GAME_OVER")return;setTimeout(()=>{hX(J),$8(),setTimeout(()=>RQ(),600)},600)}function yZ(){if(!l||l.phase!=="PRE_ROLL")return;let J=M8();if(!J.isBot||J.bankrupt)return;if(J.inJail){if(J.jailCards>0)J.jailCards--,J.inJail=!1,J.jailTurns=0,e0("\uD83D\uDCC4",`<b>${f0(J.name)}</b> usa justificante en el Gonzalo Nazareno.`);else if(J.money>=320&&J.jailTurns>=1){if(J.money-=50,l.freeParkingPot)l.pot+=50;J.inJail=!1,J.jailTurns=0,e0("\uD83C\uDFEB",`<b>${f0(J.name)}</b> paga 50€ y sale del Gonzalo Nazareno.`)}}YN(J),hX(J),fX()}function UN(J,Q,$){let Z=J.money>=Q.price+(Q.type==="station"?40:120);setTimeout(()=>{if(Z){J.money-=Q.price,l.props[Q.id].owner=J.id,e8();let K=X8.getTileTransform(Q.id);X8.spawnBurst(new v(K.x,0.5,K.z),J.hex,12),e0("\uD83C\uDFF7️",`<b>${f0(J.name)}</b> compra <b>${Q.name}</b> por <b>${Q.price}€</b>.`)}else e0("⏭️",`<b>${f0(J.name)}</b> pasa de comprar ${Q.name}.`);$8(),_8($)},550)}function hX(J){let Q=!0;while(Q){Q=!1;for(let $ of Q8)if($.type==="property"&&DQ(J.id,$.id)&&J.money-$.houseCost>=220){J.money-=$.houseCost,l.props[$.id].houses++,e0("\uD83C\uDFD7️",`<b>${f0(J.name)}</b> construye en <b>${$.name}</b>.`),Q=!0;break}}}function YN(J){for(let Q of l6(J.id)){let $=l.props[Q],Z=Math.ceil(Q8[Q].price/2*1.1);if($.mortgaged&&J.money-Z>=260)J.money-=Z,$.mortgaged=!1,e0("\uD83D\uDD13",`<b>${f0(J.name)}</b> deshipoteca <b>${Q8[Q].name}</b>.`)}}function HN(J,Q){let $=!0;while(J.money<Q&&$){$=!1;for(let Z of l6(J.id))if(EQ(J.id,Z)){if(l.props[Z].houses--,J.money+=Math.floor(Q8[Z].houseCost/2),$=!0,J.money>=Q)break}}for(let Z of l6(J.id)){if(J.money>=Q)break;if(OQ(J.id,Z))l.props[Z].mortgaged=!0,J.money+=Math.floor(Q8[Z].price/2)}}function GN(J){let Q=M8();if(!DQ(Q.id,J))return;let $=Q8[J];Q.money-=$.houseCost,l.props[J].houses++,e8(),e0("\uD83C\uDFD7️",`<b>${f0(Q.name)}</b> construye en <b>${$.name}</b> (-${$.houseCost}€).`),$8()}function NN(J){let Q=M8();if(!EQ(Q.id,J))return;let $=Q8[J];l.props[J].houses--,Q.money+=Math.floor($.houseCost/2),e8(),$8()}function qN(J){let Q=M8();if(!OQ(Q.id,J))return;l.props[J].mortgaged=!0,Q.money+=Math.floor(Q8[J].price/2),e8(),$8()}function FN(J){let Q=M8(),$=l.props[J],Z=Math.ceil(Q8[J].price/2*1.1);if(!$||$.owner!==Q.id||!$.mortgaged||Q.money<Z)return;Q.money-=Z,$.mortgaged=!1,FQ(),$8()}function bX(J){if(!l)return;let Q=Q8[J],$=document.getElementById("tile-modal-content");if(Q.type==="property"||Q.type==="station"||Q.type==="utility"){let Z=E9[Q.group],K=l.props[Q.id],W=K.owner!==null?l.players[K.owner]:null,X=M8(),U=W&&W.id===X.id&&!X.isBot,Y="";if(Q.type==="property")Y=`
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
        </div>`;let G="";if(U){let N=DQ(X.id,Q.id),q=EQ(X.id,Q.id),F=OQ(X.id,Q.id),O=Math.ceil(Q.price/2*1.1),V=K.mortgaged&&X.money>=O;G=`
        <div class="flex flex-wrap gap-2">
          ${Q.type==="property"?`
            <button onclick="window.app.buildHouse(${Q.id}); window.app.inspect(${Q.id});" ${N?"":"disabled"} class="flex-1 py-2 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs cursor-pointer ${N?"":"opacity-35"}">+ Casa (${Q.houseCost}€)</button>
            <button onclick="window.app.sellHouse(${Q.id}); window.app.inspect(${Q.id});" ${q?"":"disabled"} class="flex-1 py-2 rounded-lg bg-amber-500 text-slate-950 font-black text-xs cursor-pointer ${q?"":"opacity-35"}">- Casa</button>
          `:""}
          ${!K.mortgaged?`
            <button onclick="window.app.mortgage(${Q.id}); window.app.inspect(${Q.id});" ${F?"":"disabled"} class="w-full py-2 rounded-lg border border-white/20 text-white font-bold text-xs cursor-pointer ${F?"":"opacity-35"}">\uD83C\uDFE6 Hipotecar (+${Q.price/2}€)</button>
          `:`
            <button onclick="window.app.unmortgage(${Q.id}); window.app.inspect(${Q.id});" ${V?"":"disabled"} class="w-full py-2 rounded-lg bg-sky-500 text-slate-950 font-black text-xs cursor-pointer ${V?"":"opacity-35"}">\uD83D\uDD13 Deshipotecar (-${O}€)</button>
          `}
        </div>`}$.innerHTML=`
      <div style="background:${Z.bg};color:${Z.text};" class="px-5 py-4 text-center">
        <div class="text-[11px] uppercase tracking-widest opacity-85 font-bold">${Z.name} · ${Q.price}€</div>
        <div class="text-lg font-black">${Q.icon?Q.icon+" ":""}${Q.name}</div>
      </div>
      <div class="p-5 space-y-3 text-white">
        <div class="flex justify-between text-xs"><span class="text-slate-300">Propietario</span><b>${W?`${W.emoji} ${f0(W.name)}`:"Libre"}</b></div>
        ${Y}
        ${G}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="w-full py-2 rounded-xl border border-white/20 text-xs font-bold cursor-pointer">Cerrar</button>
      </div>
    `}else{let Z={go:"Plaza de la Constitución (Ayuntamiento). Cobra 200€ al pasar.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura (sal con dobles, 50€ o justificante).",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos.",gojail:"¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",chance:"Casilla de Suerte nazarena.",chest:"Casilla de Caja Nazarena.",tax:`Impuesto municipal: ${Q.amount}€.`,festivity:`¡Romería de Valme! Cobras +${Q.bonus}€ de celebración.`};$.innerHTML=`
      <div class="p-5 space-y-3 text-center text-white">
        <div class="text-4xl">${Q.icon||"\uD83D\uDCCD"}</div>
        <h3 class="text-lg font-black">${Q.name}</h3>
        <p class="text-xs text-slate-300 leading-relaxed">${Z[Q.type]||""}</p>
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs cursor-pointer">Cerrar</button>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function DN(){if(!l)return;if(M8().isBot)return;xX(),document.getElementById("props-modal").classList.remove("hidden")}function xX(){let J=M8(),Q=l6(J.id),$=document.getElementById("props-modal-body");if(Q.length===0){$.innerHTML='<div class="text-center py-8 text-xs text-slate-300">Todavía no tienes propiedades. ¡Compra calles o estaciones (Privé, La B3, Club Kristal)!</div>';return}$.innerHTML=`
    <div class="flex justify-between text-xs text-white pb-2 border-b border-white/15">
      <span>${J.emoji} <b>${f0(J.name)}</b></span>
      <span class="font-black text-amber-300">Saldo: ${J.money}€</span>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      ${Q.map((Z)=>{let K=Q8[Z],W=l.props[Z],X=E9[K.group],U=DQ(J.id,Z),Y=EQ(J.id,Z),G=OQ(J.id,Z),N=Math.ceil(K.price/2*1.1),q=W.mortgaged&&J.money>=N;return`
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
                  <button onclick="window.app.mortgage(${Z}); window.app.renderProps();" ${G?"":"disabled"} class="w-full py-1.5 rounded-lg border border-white/20 text-white font-bold cursor-pointer ${G?"":"opacity-30"}">Hipotecar (+${K.price/2}€)</button>
                `:`
                  <button onclick="window.app.unmortgage(${Z}); window.app.renderProps();" ${q?"":"disabled"} class="w-full py-1.5 rounded-lg bg-sky-500 text-slate-950 font-black cursor-pointer ${q?"":"opacity-30"}">Deshipotecar (-${N}€)</button>
                `}
              </div>
            </div>
          </div>`}).join("")}
    </div>`}function wX(J){return l6(J).filter((Q)=>{let $=Q8[Q];return $.type!=="property"||!k7($.group).some((Z)=>l.props[Z.id].houses>0)})}function EN(){if(!l)return;let J=M8();if(J.isBot||l.phase==="MOVING"||l.phase==="GAME_OVER")return;let Q=l.players.filter(($)=>!$.bankrupt&&$.id!==J.id);if(!Q.length)return;gX(Q[0].id),document.getElementById("trade-modal").classList.remove("hidden")}function gX(J){let Q=M8(),$=l.players.filter((X)=>!X.bankrupt&&X.id!==Q.id),Z=l.players[J],K=wX(Q.id),W=wX(Z.id);document.getElementById("trade-modal-body").innerHTML=`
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
        <div class="space-y-1 max-h-36 overflow-y-auto">${K.length?K.map((X)=>`<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="t-off-p" value="${X}" /><span class="w-2.5 h-2.5 rounded-sm" style="background:${E9[Q8[X].group].bg}"></span><span>${Q8[X].name}</span></label>`).join(""):'<span class="text-slate-400">Sin propiedades</span>'}</div>
      </div>
      <div class="p-3 rounded-xl bg-black/35 border border-white/10 space-y-2">
        <div class="font-extrabold">Pides (${Z.emoji} ${f0(Z.name)})</div>
        <label class="flex justify-between items-center"><span>Dinero €</span><input id="t-req-m" type="number" min="0" max="${Z.money}" value="0" class="w-20 px-2 py-1 rounded bg-slate-800 border border-white/20 text-right font-bold" /></label>
        <div class="space-y-1 max-h-36 overflow-y-auto">${W.length?W.map((X)=>`<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="t-req-p" value="${X}" /><span class="w-2.5 h-2.5 rounded-sm" style="background:${E9[Q8[X].group].bg}"></span><span>${Q8[X].name}</span></label>`).join(""):'<span class="text-slate-400">Sin propiedades</span>'}</div>
      </div>
    </div>
    <div id="t-fb" class="text-xs font-bold text-center text-red-400 hidden"></div>
    <button onclick="window.app.execTrade(${Z.id})" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs cursor-pointer">Proponer trato</button>
  `}function ON(J){let Q=M8(),$=l.players[J],Z=Math.max(0,Math.min(Q.money,parseInt(document.getElementById("t-off-m").value,10)||0)),K=Math.max(0,Math.min($.money,parseInt(document.getElementById("t-req-m").value,10)||0)),W=[...document.querySelectorAll(".t-off-p:checked")].map((Y)=>Number(Y.value)),X=[...document.querySelectorAll(".t-req-p:checked")].map((Y)=>Number(Y.value)),U=document.getElementById("t-fb");if(!Z&&!K&&!W.length&&!X.length){U.textContent="Selecciona dinero o alguna propiedad.",U.classList.remove("hidden");return}if($.isBot){let Y=(G)=>G.reduce((N,q)=>N+(l.props[q].mortgaged?Q8[q].price*0.6:Q8[q].price*1.15),0);if(Z+Y(W)<(K+Y(X))*0.95){U.textContent=`${$.name} rechaza el trato: considera que pierde valor.`,U.classList.remove("hidden");return}}Q.money=Q.money-Z+K,$.money=$.money+Z-K,W.forEach((Y)=>l.props[Y].owner=$.id),X.forEach((Y)=>l.props[Y].owner=Q.id),e8(),e0("\uD83E\uDD1D",`Trato cerrado entre <b>${f0(Q.name)}</b> y <b>${f0($.name)}</b>.`),document.getElementById("trade-modal").classList.add("hidden"),$8()}function SZ(){[2,3,4].forEach((Q)=>{let $=document.getElementById(`cnt-${Q}`);$.className=`px-3.5 py-1.5 rounded-lg text-xs font-black cursor-pointer border ${$9.count===Q?"bg-red-600 text-white border-red-500":"bg-white/5 text-slate-200 border-white/15"}`});let J=document.getElementById("setup-players");J.innerHTML="";for(let Q=0;Q<$9.count;Q++){let $=$9.players[Q],Z=document.createElement("div");Z.className="p-2.5 rounded-xl bg-black/35 border border-white/10 flex flex-wrap items-center gap-2",Z.innerHTML=`
      <select onchange="window.app.setToken(${Q}, Number(this.value))" class="px-2 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold">
        ${O9.map((K,W)=>`<option value="${W}" ${$.tokenIdx===W?"selected":""}>${K.emoji} ${K.label}</option>`).join("")}
      </select>
      <input type="text" value="${f0($.name)}" oninput="window.app.setName(${Q}, this.value)" class="flex-1 min-w-[100px] px-2.5 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold" />
      <select onchange="window.app.setBot(${Q}, this.value === 'bot')" class="px-2 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold">
        <option value="human" ${!$.isBot?"selected":""}>\uD83D\uDC64 Humano</option>
        <option value="bot" ${$.isBot?"selected":""}>\uD83E\uDD16 Bot IA</option>
      </select>
    `,J.appendChild(Z)}}function RN(){let J=parseInt(document.getElementById("opt-start-money").value,10)||1500,Q=document.getElementById("opt-free-parking").checked;l=oG($9.players.slice(0,$9.count),J,Q),e0("\uD83C\uDF89","¡Arranca <b>Monopoly Dos Hermanas 3D</b>! 3 estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden");let $=M8();if(o8(`Turno de ${$.emoji} <b>${f0($.name)}</b> — Arrastra para rotar el tablero 3D`),$8(),X8.setCameraPreset("overview",0),$.isBot)setTimeout(()=>yZ(),800)}function VN(){let J=!X8.isNight;X8.setTimeOfDay(J),document.getElementById("btn-time").textContent=J?"☀️ Día":"\uD83C\uDF19 Noche"}function kN(J){let Q=l?M8().pos:0;X8.setCameraPreset(J,Q),["auto","overview","street"].forEach(($)=>{let Z=document.getElementById(`cam-${$}`);if(Z)Z.classList.toggle("bg-amber-500",$===J);if(Z)Z.classList.toggle("text-slate-950",$===J)})}function LN(){_Z=!_Z,document.getElementById("mobile-drawer").classList.toggle("hidden",!_Z)}window.app={roll:tG,endTurn:RQ,payJailFine:ZN,useJailCard:KN,retryPayDebt:QN,bankruptcy:$N,openProps:DN,renderProps:xX,openTrade:EN,renderTrade:gX,execTrade:ON,inspect:bX,buildHouse:GN,sellHouse:NN,mortgage:qN,unmortgage:FN,openSetup:()=>{SZ(),document.getElementById("setup-modal").classList.remove("hidden")},setCount:(J)=>{$9.count=J,SZ()},setToken:(J,Q)=>{$9.players[J].tokenIdx=Q},setName:(J,Q)=>{$9.players[J].name=Q},setBot:(J,Q)=>{$9.players[J].isBot=Q},startNewGame:RN,toggleDayNight:VN,setCam:kN,toggleDrawer:LN,toggleSound:()=>{NQ=!NQ,document.getElementById("btn-sound").textContent=NQ?"\uD83D\uDD0A":"\uD83D\uDD07"}};X8=new CZ(document.getElementById("canvas-root"),(J)=>bX(J));SZ();
