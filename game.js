var YW="188",I7={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},w7={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qW=0,XZ=1,HW=2;var RJ=1,_Q=2,y6=3,b6=0,U9=1,t8=2,r7=0,OJ=1,O9=2,WZ=3,UZ=4,GW=5;var h6=100,NW=101,FW=102,EW=103,DW=104,kW=200,VW=201,RW=202,OW=203,LW=204,zW=205,MW=206,BW=207,AW=208,PW=209,CW=210,_W=211,IW=212,wW=213,TW=214,SW=0,jW=1,vW=2,YZ=3,fW=4,yW=5,bW=6,hW=7,xW=0,gW=1,pW=2,a9=0,qZ=1,HZ=2,GZ=3,LJ=4,NZ=5,FZ=6,EZ=7;var t7=301,T7=302,zJ=303,MJ=304,BJ=1000,IQ=1001,mW=1002,L9=1003,wQ=1004;var DZ=1005;var C9=1006,uW=1007;var x6=1008;var x9=1009,dW=1010,lW=1011,AJ=1012,kZ=1013,S7=1014,r9=1015,t9=1016,VZ=1017,RZ=1018,e7=1020,cW=35902,nW=35899,sW=1021,iW=1022,k7=1023,J6=1026,V7=1027,oW=1028,OZ=1029,Q6=1030,LZ=1031;var zZ=1033,TQ=33776,SQ=33777,jQ=33778,vQ=33779,MZ=35840,BZ=35841,AZ=35842,PZ=35843,CZ=36196,_Z=37492,IZ=37496,wZ=37488,TZ=37489,fQ=37490,SZ=37491,jZ=37808,vZ=37809,fZ=37810,yZ=37811,bZ=37812,hZ=37813,xZ=37814,gZ=37815,pZ=37816,mZ=37817,uZ=37818,dZ=37819,lZ=37820,cZ=37821,nZ=36492,sZ=36494,iZ=36495,oZ=36283,aZ=36284,yQ=36285,rZ=36286;var tZ=0,aW=1,$6="",j7="srgb",eZ="srgb-linear",JK="linear",I8="srgb";var rW=512,tW=513,eW=514,QK=515,J5=516,Q5=517,$K=518,ZK=519;var KK="300 es",XK=2000;function sU(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var iU={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")iU.Float16Array=Float16Array;function oU(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function NJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function $5(){let J=NJ("canvas");return J.style.display="block",J}var LX={},S6=null;function FJ(...J){let Q="THREE."+J.shift();if(S6)S6("log",Q,...J);else console.log(Q,...J)}function Z5(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function n0(...J){J=Z5(J);let Q="THREE."+J.shift();if(S6)S6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function l0(...J){J=Z5(J);let Q="THREE."+J.shift();if(S6)S6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function o9(...J){let Q=J.join(" ");if(Q in LX)return;LX[Q]=!0,n0(...J)}function K5(J,Q,$){return new Promise(function(Z,K){function X(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(X,$);break;default:Z()}}setTimeout(X,$)})}var X5={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class e9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,X=Z.length;K<X;K++)Z[K].call(this,J);J.target=null}}}var X9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zX=1234567,YJ=Math.PI/180,j6=180/Math.PI;function R7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(X9[J&255]+X9[J>>8&255]+X9[J>>16&255]+X9[J>>24&255]+"-"+X9[Q&255]+X9[Q>>8&255]+"-"+X9[Q>>16&15|64]+X9[Q>>24&255]+"-"+X9[$&63|128]+X9[$>>8&255]+"-"+X9[$>>16&255]+X9[$>>24&255]+X9[Z&255]+X9[Z>>8&255]+X9[Z>>16&255]+X9[Z>>24&255]).toLowerCase()}function J8(J,Q,$){return Math.max(Q,Math.min($,J))}function WK(J,Q){return(J%Q+Q)%Q}function aU(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function rU(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function qJ(J,Q,$){return(1-$)*J+$*Q}function tU(J,Q,$,Z){return qJ(J,Q,1-Math.exp(-$*Z))}function eU(J,Q=1){return Q-Math.abs(WK(J,Q*2)-Q)}function JY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function QY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function $Y(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function ZY(J,Q){return J+Math.random()*(Q-J)}function KY(J){return J*(0.5-Math.random())}function XY(J){if(J!==void 0)zX=J;let Q=zX+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function WY(J){return J*YJ}function UY(J){return J*j6}function YY(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function qY(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function PJ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function HY(J,Q,$,Z,K){let{cos:X,sin:W}=Math,U=X($/2),Y=W($/2),q=X((Q+Z)/2),H=W((Q+Z)/2),N=X((Q-Z)/2),G=W((Q-Z)/2),D=X((Z-Q)/2),V=W((Z-Q)/2);switch(K){case"XYX":J.set(U*H,Y*N,Y*G,U*q);break;case"YZY":J.set(Y*G,U*H,Y*N,U*q);break;case"ZXZ":J.set(Y*N,Y*G,U*H,U*q);break;case"XZX":J.set(U*H,Y*V,Y*D,U*q);break;case"YXY":J.set(Y*D,U*H,Y*V,U*q);break;case"ZYZ":J.set(Y*V,Y*D,U*H,U*q);break;default:n0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function bQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function UK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=bQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function YK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array!=="undefined"&&Q.constructor===Float16Array)return J;let $=bQ(Q);if($===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var g9={DEG2RAD:YJ,RAD2DEG:j6,generateUUID:R7,clamp:J8,euclideanModulo:WK,mapLinear:aU,inverseLerp:rU,lerp:qJ,damp:tU,pingpong:eU,smoothstep:JY,smootherstep:QY,randInt:$Y,randFloat:ZY,randFloatSpread:KY,seededRandom:XY,degToRad:WY,radToDeg:UY,isPowerOfTwo:YY,ceilPowerOfTwo:qY,floorPowerOfTwo:PJ,setQuaternionFromProperEuler:HY,normalize:YK,denormalize:UK};class o{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=J8(this.x,J.x,Q.x),this.y=J8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=J8(this.x,J,Q),this.y=J8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(J8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(J8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,X=this.y-J.y;return this.x=K*$-X*Z+J.x,this.y=K*Z+X*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,X,W){let U=$[Z+0],Y=$[Z+1],q=$[Z+2],H=$[Z+3],N=K[X+0],G=K[X+1],D=K[X+2],V=K[X+3];if(H!==V||U!==N||Y!==G||q!==D){let M=U*N+Y*G+q*D+H*V;if(M<0)N=-N,G=-G,D=-D,V=-V,M=-M;let k=1-W;if(M<0.9995){let E=Math.acos(M),P=Math.sin(E);k=Math.sin(k*E)/P,W=Math.sin(W*E)/P,U=U*k+N*W,Y=Y*k+G*W,q=q*k+D*W,H=H*k+V*W}else{U=U*k+N*W,Y=Y*k+G*W,q=q*k+D*W,H=H*k+V*W;let E=1/Math.sqrt(U*U+Y*Y+q*q+H*H);U*=E,Y*=E,q*=E,H*=E}}J[Q]=U,J[Q+1]=Y,J[Q+2]=q,J[Q+3]=H}static multiplyQuaternionsFlat(J,Q,$,Z,K,X){let W=$[Z],U=$[Z+1],Y=$[Z+2],q=$[Z+3],H=K[X],N=K[X+1],G=K[X+2],D=K[X+3];return J[Q]=W*D+q*H+U*G-Y*N,J[Q+1]=U*D+q*N+Y*H-W*G,J[Q+2]=Y*D+q*G+W*N-U*H,J[Q+3]=q*D-W*H-U*N-Y*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:X}=J,W=Math.cos,U=Math.sin,Y=W($/2),q=W(Z/2),H=W(K/2),N=U($/2),G=U(Z/2),D=U(K/2);switch(X){case"XYZ":this._x=N*q*H+Y*G*D,this._y=Y*G*H-N*q*D,this._z=Y*q*D+N*G*H,this._w=Y*q*H-N*G*D;break;case"YXZ":this._x=N*q*H+Y*G*D,this._y=Y*G*H-N*q*D,this._z=Y*q*D-N*G*H,this._w=Y*q*H+N*G*D;break;case"ZXY":this._x=N*q*H-Y*G*D,this._y=Y*G*H+N*q*D,this._z=Y*q*D+N*G*H,this._w=Y*q*H-N*G*D;break;case"ZYX":this._x=N*q*H-Y*G*D,this._y=Y*G*H+N*q*D,this._z=Y*q*D-N*G*H,this._w=Y*q*H+N*G*D;break;case"YZX":this._x=N*q*H+Y*G*D,this._y=Y*G*H+N*q*D,this._z=Y*q*D-N*G*H,this._w=Y*q*H-N*G*D;break;case"XZY":this._x=N*q*H-Y*G*D,this._y=Y*G*H-N*q*D,this._z=Y*q*D+N*G*H,this._w=Y*q*H+N*G*D;break;default:n0("Quaternion: .setFromEuler() encountered an unknown order: "+X)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],X=Q[1],W=Q[5],U=Q[9],Y=Q[2],q=Q[6],H=Q[10],N=$+W+H;if(N>0){let G=0.5/Math.sqrt(N+1);this._w=0.25/G,this._x=(q-U)*G,this._y=(K-Y)*G,this._z=(X-Z)*G}else if($>W&&$>H){let G=2*Math.sqrt(1+$-W-H);this._w=(q-U)/G,this._x=0.25*G,this._y=(Z+X)/G,this._z=(K+Y)/G}else if(W>H){let G=2*Math.sqrt(1+W-$-H);this._w=(K-Y)/G,this._x=(Z+X)/G,this._y=0.25*G,this._z=(U+q)/G}else{let G=2*Math.sqrt(1+H-$-W);this._w=(X-Z)/G,this._x=(K+Y)/G,this._y=(U+q)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(J8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:X}=J,W=Q._x,U=Q._y,Y=Q._z,q=Q._w;return this._x=$*q+X*W+Z*Y-K*U,this._y=Z*q+X*U+K*W-$*Y,this._z=K*q+X*Y+$*U-Z*W,this._w=X*q-$*W-Z*U-K*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:X}=J,W=this.dot(J);if(W<0)$=-$,Z=-Z,K=-K,X=-X,W=-W;let U=1-Q;if(W<0.9995){let Y=Math.acos(W),q=Math.sin(Y);U=Math.sin(U*Y)/q,Q=Math.sin(Q*Y)/q,this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+X*Q,this._onChangeCallback()}else this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+X*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(MX.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(MX.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,X=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*X,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*X,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*X,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,X=J.y,W=J.z,U=J.w,Y=2*(X*Z-W*$),q=2*(W*Q-K*Z),H=2*(K*$-X*Q);return this.x=Q+U*Y+X*H-W*q,this.y=$+U*q+W*Y-K*H,this.z=Z+U*H+K*q-X*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=J8(this.x,J.x,Q.x),this.y=J8(this.y,J.y,Q.y),this.z=J8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=J8(this.x,J,Q),this.y=J8(this.y,J,Q),this.z=J8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(J8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,X=Q.x,W=Q.y,U=Q.z;return this.x=Z*U-K*W,this.y=K*X-$*U,this.z=$*W-Z*X,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return I$.copy(this).projectOnVector(J),this.sub(I$)}reflect(J){return this.sub(I$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(J8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var I$=new w,MX=new _9;class t0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,X,W,U,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,X,W,U,Y)}set(J,Q,$,Z,K,X,W,U,Y){let q=this.elements;return q[0]=J,q[1]=Z,q[2]=W,q[3]=Q,q[4]=K,q[5]=U,q[6]=$,q[7]=X,q[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,X=$[0],W=$[3],U=$[6],Y=$[1],q=$[4],H=$[7],N=$[2],G=$[5],D=$[8],V=Z[0],M=Z[3],k=Z[6],E=Z[1],P=Z[4],B=Z[7],A=Z[2],I=Z[5],O=Z[8];return K[0]=X*V+W*E+U*A,K[3]=X*M+W*P+U*I,K[6]=X*k+W*B+U*O,K[1]=Y*V+q*E+H*A,K[4]=Y*M+q*P+H*I,K[7]=Y*k+q*B+H*O,K[2]=N*V+G*E+D*A,K[5]=N*M+G*P+D*I,K[8]=N*k+G*B+D*O,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],X=J[4],W=J[5],U=J[6],Y=J[7],q=J[8];return Q*X*q-Q*W*Y-$*K*q+$*W*U+Z*K*Y-Z*X*U}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],X=J[4],W=J[5],U=J[6],Y=J[7],q=J[8],H=q*X-W*Y,N=W*U-q*K,G=Y*K-X*U,D=Q*H+$*N+Z*G;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/D;return J[0]=H*V,J[1]=(Z*Y-q*$)*V,J[2]=(W*$-Z*X)*V,J[3]=N*V,J[4]=(q*Q-Z*U)*V,J[5]=(Z*K-W*Q)*V,J[6]=G*V,J[7]=($*U-Y*Q)*V,J[8]=(X*Q-$*K)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,X,W){let U=Math.cos(K),Y=Math.sin(K);return this.set($*U,$*Y,-$*(U*X+Y*W)+X+J,-Z*Y,Z*U,-Z*(-Y*X+U*W)+W+Q,0,0,1),this}scale(J,Q){return o9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(w$.makeScale(J,Q)),this}rotate(J){return o9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(w$.makeRotation(-J)),this}translate(J,Q){return o9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(w$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var w$=new t0,BX=new t0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),AX=new t0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function GY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,X,W){if(this.enabled===!1||X===W||!X||!W)return K;if(this.spaces[X].transfer==="srgb")K.r=D7(K.r),K.g=D7(K.g),K.b=D7(K.b);if(this.spaces[X].primaries!==this.spaces[W].primaries)K.applyMatrix3(this.spaces[X].toXYZ),K.applyMatrix3(this.spaces[W].fromXYZ);if(this.spaces[W].transfer==="srgb")K.r=T6(K.r),K.g=T6(K.g),K.b=T6(K.b);return K},workingToColorSpace:function(K,X){return this.convert(K,this.workingColorSpace,X)},colorSpaceToWorking:function(K,X){return this.convert(K,X,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,X=this.workingColorSpace){return K.fromArray(this.spaces[X].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,X,W){return K.copy(this.spaces[W].fromXYZ).multiply(this.spaces[X].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:BX,fromXYZ:AX,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:BX,fromXYZ:AX,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var H8=GY();function D7(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function T6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var N6;class qK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(N6===void 0)N6=NJ("canvas");N6.width=J.width,N6.height=J.height;let Z=N6.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=N6}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=NJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let X=0;X<K.length;X++)K[X]=D7(K[X]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(D7(Q[$]/255)*255);else Q[$]=D7(Q[$]);return{data:Q,width:J.width,height:J.height}}else return n0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var NY=0;class CJ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:NY++}),this.uuid=R7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement!=="undefined"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let X=0,W=Z.length;X<W;X++)if(Z[X].isDataTexture)K.push(T$(Z[X].image));else K.push(T$(Z[X]))}else K=T$(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function T$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return qK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return n0("Texture: Unable to serialize Texture."),{}}var FY=0,S$=new w;class J9 extends e9{constructor(J=J9.DEFAULT_IMAGE,Q=J9.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,X=1008,W=1023,U=1009,Y=J9.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:FY++}),this.uuid=R7(),this.name="",this.source=new CJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=X,this.anisotropy=Y,this.format=W,this.internalFormat=null,this.type=U,this.offset=new o(0,0),this.repeat=new o(1,1),this.center=new o(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new t0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(S$).x}get height(){return this.source.getSize(S$).y}get depth(){return this.source.getSize(S$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){n0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){n0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}J9.DEFAULT_IMAGE=null;J9.DEFAULT_MAPPING=300;J9.DEFAULT_ANISOTROPY=1;class S8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,X=J.elements;return this.x=X[0]*Q+X[4]*$+X[8]*Z+X[12]*K,this.y=X[1]*Q+X[5]*$+X[9]*Z+X[13]*K,this.z=X[2]*Q+X[6]*$+X[10]*Z+X[14]*K,this.w=X[3]*Q+X[7]*$+X[11]*Z+X[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=J8(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,X=0.01,W=0.1,U=J.elements,Y=U[0],q=U[4],H=U[8],N=U[1],G=U[5],D=U[9],V=U[2],M=U[6],k=U[10];if(Math.abs(q-N)<0.01&&Math.abs(H-V)<0.01&&Math.abs(D-M)<0.01){if(Math.abs(q+N)<0.1&&Math.abs(H+V)<0.1&&Math.abs(D+M)<0.1&&Math.abs(Y+G+k-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let P=(Y+1)/2,B=(G+1)/2,A=(k+1)/2,I=(q+N)/4,O=(H+V)/4,F=(D+M)/4;if(P>B&&P>A)if(P<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(P),Z=I/$,K=O/$;else if(B>A)if(B<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(B),$=I/Z,K=F/Z;else if(A<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(A),$=O/K,Z=F/K;return this.set($,Z,K,Q),this}let E=Math.sqrt((M-D)*(M-D)+(H-V)*(H-V)+(N-q)*(N-q));if(Math.abs(E)<0.001)E=1;return this.x=(M-D)/E,this.y=(H-V)/E,this.z=(N-q)/E,this.w=Math.acos((Y+G+k-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=J8(this.x,J.x,Q.x),this.y=J8(this.y,J.y,Q.y),this.z=J8(this.z,J.z,Q.z),this.w=J8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=J8(this.x,J,Q),this.y=J8(this.y,J,Q),this.z=J8(this.z,J,Q),this.w=J8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(J8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class HK extends e9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new S8(0,0,J,Q),this.scissorTest=!1,this.viewport=new S8(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new J9({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,X=this.textures.length;K<X;K++){let W=this.textures[K],U=W.images?W.images[0]:W.image;if(U.width=J,U.height=Q,U.depth=$,W.isData3DTexture!==!0)W.isArrayTexture=U.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new CJ(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class I9 extends HK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class hQ extends J9{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class GK extends J9{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class z8{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,X,W,U,Y,q,H,N,G,D,V,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,X,W,U,Y,q,H,N,G,D,V,M)}set(J,Q,$,Z,K,X,W,U,Y,q,H,N,G,D,V,M){let k=this.elements;return k[0]=J,k[4]=Q,k[8]=$,k[12]=Z,k[1]=K,k[5]=X,k[9]=W,k[13]=U,k[2]=Y,k[6]=q,k[10]=H,k[14]=N,k[3]=G,k[7]=D,k[11]=V,k[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new z8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/F6.setFromMatrixColumn(J,0).length(),K=1/F6.setFromMatrixColumn(J,1).length(),X=1/F6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*X,Q[9]=$[9]*X,Q[10]=$[10]*X,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,X=Math.cos($),W=Math.sin($),U=Math.cos(Z),Y=Math.sin(Z),q=Math.cos(K),H=Math.sin(K);if(J.order==="XYZ"){let N=X*q,G=X*H,D=W*q,V=W*H;Q[0]=U*q,Q[4]=-U*H,Q[8]=Y,Q[1]=G+D*Y,Q[5]=N-V*Y,Q[9]=-W*U,Q[2]=V-N*Y,Q[6]=D+G*Y,Q[10]=X*U}else if(J.order==="YXZ"){let N=U*q,G=U*H,D=Y*q,V=Y*H;Q[0]=N+V*W,Q[4]=D*W-G,Q[8]=X*Y,Q[1]=X*H,Q[5]=X*q,Q[9]=-W,Q[2]=G*W-D,Q[6]=V+N*W,Q[10]=X*U}else if(J.order==="ZXY"){let N=U*q,G=U*H,D=Y*q,V=Y*H;Q[0]=N-V*W,Q[4]=-X*H,Q[8]=D+G*W,Q[1]=G+D*W,Q[5]=X*q,Q[9]=V-N*W,Q[2]=-X*Y,Q[6]=W,Q[10]=X*U}else if(J.order==="ZYX"){let N=X*q,G=X*H,D=W*q,V=W*H;Q[0]=U*q,Q[4]=D*Y-G,Q[8]=N*Y+V,Q[1]=U*H,Q[5]=V*Y+N,Q[9]=G*Y-D,Q[2]=-Y,Q[6]=W*U,Q[10]=X*U}else if(J.order==="YZX"){let N=X*U,G=X*Y,D=W*U,V=W*Y;Q[0]=U*q,Q[4]=V-N*H,Q[8]=D*H+G,Q[1]=H,Q[5]=X*q,Q[9]=-W*q,Q[2]=-Y*q,Q[6]=G*H+D,Q[10]=N-V*H}else if(J.order==="XZY"){let N=X*U,G=X*Y,D=W*U,V=W*Y;Q[0]=U*q,Q[4]=-H,Q[8]=Y*q,Q[1]=N*H+V,Q[5]=X*q,Q[9]=G*H-D,Q[2]=D*H-G,Q[6]=W*q,Q[10]=V*H+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(EY,J,DY)}lookAt(J,Q,$){let Z=this.elements;if(V9.subVectors(J,Q),V9.lengthSq()===0)V9.z=1;if(V9.normalize(),A7.crossVectors($,V9),A7.lengthSq()===0){if(Math.abs($.z)===1)V9.x+=0.0001;else V9.z+=0.0001;V9.normalize(),A7.crossVectors($,V9)}return A7.normalize(),sJ.crossVectors(V9,A7),Z[0]=A7.x,Z[4]=sJ.x,Z[8]=V9.x,Z[1]=A7.y,Z[5]=sJ.y,Z[9]=V9.y,Z[2]=A7.z,Z[6]=sJ.z,Z[10]=V9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,X=$[0],W=$[4],U=$[8],Y=$[12],q=$[1],H=$[5],N=$[9],G=$[13],D=$[2],V=$[6],M=$[10],k=$[14],E=$[3],P=$[7],B=$[11],A=$[15],I=Z[0],O=Z[4],F=Z[8],R=Z[12],_=Z[1],j=Z[5],T=Z[9],f=Z[13],h=Z[2],v=Z[6],p=Z[10],n=Z[14],x=Z[3],s=Z[7],l=Z[11],a=Z[15];return K[0]=X*I+W*_+U*h+Y*x,K[4]=X*O+W*j+U*v+Y*s,K[8]=X*F+W*T+U*p+Y*l,K[12]=X*R+W*f+U*n+Y*a,K[1]=q*I+H*_+N*h+G*x,K[5]=q*O+H*j+N*v+G*s,K[9]=q*F+H*T+N*p+G*l,K[13]=q*R+H*f+N*n+G*a,K[2]=D*I+V*_+M*h+k*x,K[6]=D*O+V*j+M*v+k*s,K[10]=D*F+V*T+M*p+k*l,K[14]=D*R+V*f+M*n+k*a,K[3]=E*I+P*_+B*h+A*x,K[7]=E*O+P*j+B*v+A*s,K[11]=E*F+P*T+B*p+A*l,K[15]=E*R+P*f+B*n+A*a,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],X=J[1],W=J[5],U=J[9],Y=J[13],q=J[2],H=J[6],N=J[10],G=J[14],D=J[3],V=J[7],M=J[11],k=J[15],E=U*G-Y*N,P=W*G-Y*H,B=W*N-U*H,A=X*G-Y*q,I=X*N-U*q,O=X*H-W*q;return Q*(V*E-M*P+k*B)-$*(D*E-M*A+k*I)+Z*(D*P-V*A+k*O)-K*(D*B-V*I+M*O)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],X=J[5],W=J[9],U=J[2],Y=J[6],q=J[10];return Q*(X*q-W*Y)-$*(K*q-W*U)+Z*(K*Y-X*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],X=J[4],W=J[5],U=J[6],Y=J[7],q=J[8],H=J[9],N=J[10],G=J[11],D=J[12],V=J[13],M=J[14],k=J[15],E=Q*W-$*X,P=Q*U-Z*X,B=Q*Y-K*X,A=$*U-Z*W,I=$*Y-K*W,O=Z*Y-K*U,F=q*V-H*D,R=q*M-N*D,_=q*k-G*D,j=H*M-N*V,T=H*k-G*V,f=N*k-G*M,h=E*f-P*T+B*j+A*_-I*R+O*F;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/h;return J[0]=(W*f-U*T+Y*j)*v,J[1]=(Z*T-$*f-K*j)*v,J[2]=(V*O-M*I+k*A)*v,J[3]=(N*I-H*O-G*A)*v,J[4]=(U*_-X*f-Y*R)*v,J[5]=(Q*f-Z*_+K*R)*v,J[6]=(M*B-D*O-k*P)*v,J[7]=(q*O-N*B+G*P)*v,J[8]=(X*T-W*_+Y*F)*v,J[9]=($*_-Q*T-K*F)*v,J[10]=(D*I-V*B+k*E)*v,J[11]=(H*B-q*I-G*E)*v,J[12]=(W*R-X*j-U*F)*v,J[13]=(Q*j-$*R+Z*F)*v,J[14]=(V*P-D*A-M*E)*v,J[15]=(q*A-H*P+N*E)*v,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,X=J.x,W=J.y,U=J.z,Y=K*X,q=K*W;return this.set(Y*X+$,Y*W-Z*U,Y*U+Z*W,0,Y*W+Z*U,q*W+$,q*U-Z*X,0,Y*U-Z*W,q*U+Z*X,K*U*U+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,X){return this.set(1,$,K,0,J,1,X,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,X=Q._y,W=Q._z,U=Q._w,Y=K+K,q=X+X,H=W+W,N=K*Y,G=K*q,D=K*H,V=X*q,M=X*H,k=W*H,E=U*Y,P=U*q,B=U*H,A=$.x,I=$.y,O=$.z;return Z[0]=(1-(V+k))*A,Z[1]=(G+B)*A,Z[2]=(D-P)*A,Z[3]=0,Z[4]=(G-B)*I,Z[5]=(1-(N+k))*I,Z[6]=(M+E)*I,Z[7]=0,Z[8]=(D+P)*O,Z[9]=(M-E)*O,Z[10]=(1-(N+V))*O,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let X=F6.set(Z[0],Z[1],Z[2]).length(),W=F6.set(Z[4],Z[5],Z[6]).length(),U=F6.set(Z[8],Z[9],Z[10]).length();if(K<0)X=-X;f9.copy(this);let Y=1/X,q=1/W,H=1/U;return f9.elements[0]*=Y,f9.elements[1]*=Y,f9.elements[2]*=Y,f9.elements[4]*=q,f9.elements[5]*=q,f9.elements[6]*=q,f9.elements[8]*=H,f9.elements[9]*=H,f9.elements[10]*=H,Q.setFromRotationMatrix(f9),$.x=X,$.y=W,$.z=U,this}makePerspective(J,Q,$,Z,K,X,W=2000,U=!1){let Y=this.elements,q=2*K/(Q-J),H=2*K/($-Z),N=(Q+J)/(Q-J),G=($+Z)/($-Z),D,V;if(U)D=K/(X-K),V=X*K/(X-K);else if(W===2000)D=-(X+K)/(X-K),V=-2*X*K/(X-K);else if(W===2001)D=-X/(X-K),V=-X*K/(X-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return Y[0]=q,Y[4]=0,Y[8]=N,Y[12]=0,Y[1]=0,Y[5]=H,Y[9]=G,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=D,Y[14]=V,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,Z,K,X,W=2000,U=!1){let Y=this.elements,q=2/(Q-J),H=2/($-Z),N=-(Q+J)/(Q-J),G=-($+Z)/($-Z),D,V;if(U)D=1/(X-K),V=X/(X-K);else if(W===2000)D=-2/(X-K),V=-(X+K)/(X-K);else if(W===2001)D=-1/(X-K),V=-K/(X-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return Y[0]=q,Y[4]=0,Y[8]=0,Y[12]=N,Y[1]=0,Y[5]=H,Y[9]=0,Y[13]=G,Y[2]=0,Y[6]=0,Y[10]=D,Y[14]=V,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var F6=new w,f9=new z8,EY=new w(0,0,0),DY=new w(1,1,1),A7=new w,sJ=new w,V9=new w,PX=new z8,CX=new _9;class a8{constructor(J=0,Q=0,$=0,Z=a8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],X=Z[4],W=Z[8],U=Z[1],Y=Z[5],q=Z[9],H=Z[2],N=Z[6],G=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(J8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-q,G),this._z=Math.atan2(-X,K);else this._x=Math.atan2(N,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-J8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(W,G),this._z=Math.atan2(U,Y);else this._y=Math.atan2(-H,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(J8(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-H,G),this._z=Math.atan2(-X,Y);else this._y=0,this._z=Math.atan2(U,K);break;case"ZYX":if(this._y=Math.asin(-J8(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(N,G),this._z=Math.atan2(U,K);else this._x=0,this._z=Math.atan2(-X,Y);break;case"YZX":if(this._z=Math.asin(J8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-q,Y),this._y=Math.atan2(-H,K);else this._x=0,this._y=Math.atan2(W,G);break;case"XZY":if(this._z=Math.asin(-J8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(N,Y),this._y=Math.atan2(W,K);else this._x=Math.atan2(-q,G),this._y=0;break;default:n0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return PX.makeRotationFromQuaternion(J),this.setFromRotationMatrix(PX,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return CX.setFromEuler(this),this.setFromQuaternion(CX,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}a8.DEFAULT_ORDER="XYZ";class _J{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var kY=0,_X=new w,E6=new _9,H7=new z8,iJ=new w,t6=new w,VY=new w,RY=new _9,IX=new w(1,0,0),wX=new w(0,1,0),TX=new w(0,0,1),SX={type:"added"},OY={type:"removed"},D6={type:"childadded",child:null},j$={type:"childremoved",child:null},v$=!0,f$=!0;class r8 extends e9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:kY++}),this.uuid=R7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r8.DEFAULT_UP.clone();let J=new w,Q=new a8,$=new _9,Z=new w(1,1,1);function K(){$.setFromEuler(Q,!1)}function X(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(X),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new z8},normalMatrix:{value:new t0}}),this.matrix=new z8,this.matrixWorld=new z8,this.matrixAutoUpdate=v$,this.matrixWorldAutoUpdate=f$,this.matrixWorldNeedsUpdate=!1,this.layers=new _J,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return E6.setFromAxisAngle(J,Q),this.quaternion.multiply(E6),this}rotateOnWorldAxis(J,Q){return E6.setFromAxisAngle(J,Q),this.quaternion.premultiply(E6),this}rotateX(J){return this.rotateOnAxis(IX,J)}rotateY(J){return this.rotateOnAxis(wX,J)}rotateZ(J){return this.rotateOnAxis(TX,J)}translateOnAxis(J,Q){return _X.copy(J).applyQuaternion(this.quaternion),this.position.add(_X.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(IX,J)}translateY(J){return this.translateOnAxis(wX,J)}translateZ(J){return this.translateOnAxis(TX,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(H7.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)iJ.copy(J);else iJ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),t6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)H7.lookAt(t6,iJ,this.up);else H7.lookAt(iJ,t6,this.up);if(this.quaternion.setFromRotationMatrix(H7),Z)H7.extractRotation(Z.matrixWorld),E6.setFromRotationMatrix(H7),this.quaternion.premultiply(E6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return l0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(SX),D6.child=J,this.dispatchEvent(D6),D6.child=null;else l0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(OY),j$.child=J,this.dispatchEvent(j$),j$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),H7.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),H7.multiply(J.parent.matrixWorld);return J.applyMatrix4(H7),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(SX),D6.child=J,this.dispatchEvent(D6),D6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let X=this.children[$].getObjectByProperty(J,Q);if(X!==void 0)return X}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,X=Z.length;K<X;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(t6,J,VY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(t6,RY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let X=0,W=K.length;X<W;X++)K[X].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((W)=>({...W,boundingBox:W.boundingBox?W.boundingBox.toJSON():void 0,boundingSphere:W.boundingSphere?W.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((W)=>({...W})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(W,U){if(W[U.uuid]===void 0)W[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let U=W.shapes;if(Array.isArray(U))for(let Y=0,q=U.length;Y<q;Y++){let H=U[Y];K(J.shapes,H)}else K(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let U=0,Y=this.material.length;U<Y;U++)W.push(K(J.materials,this.material[U]));Z.material=W}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let W=0;W<this.children.length;W++)Z.children.push(this.children[W].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let W=0;W<this.animations.length;W++){let U=this.animations[W];Z.animations.push(K(J.animations,U))}}if(Q){let W=X(J.geometries),U=X(J.materials),Y=X(J.textures),q=X(J.images),H=X(J.shapes),N=X(J.skeletons),G=X(J.animations),D=X(J.nodes);if(W.length>0)$.geometries=W;if(U.length>0)$.materials=U;if(Y.length>0)$.textures=Y;if(q.length>0)$.images=q;if(H.length>0)$.shapes=H;if(N.length>0)$.skeletons=N;if(G.length>0)$.animations=G;if(D.length>0)$.nodes=D}return $.object=Z,$;function X(W){let U=[];for(let Y in W){let q=W[Y];delete q.metadata,U.push(q)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return o9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),v$}static set DEFAULT_MATRIX_AUTO_UPDATE(J){o9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),v$=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return o9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),f$}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){o9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),f$=J}}r8.DEFAULT_UP=new w(0,1,0);class r0 extends r8{constructor(){super();this.isGroup=!0,this.type="Group"}}var LY={type:"move"};class IJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new r0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new r0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new r0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,X=null,W=this._targetRay,U=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){X=!0;for(let V of J.hand.values()){let M=Q.getJointPose(V,$),k=this._getHandJoint(Y,V);if(M!==null)k.matrix.fromArray(M.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.matrixWorldNeedsUpdate=!0,k.jointRadius=M.radius;k.visible=M!==null}let q=Y.joints["index-finger-tip"],H=Y.joints["thumb-tip"],N=q.position.distanceTo(H.position),G=0.02,D=0.005;if(Y.inputState.pinching&&N>G+D)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&N<=G-D)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,K.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(K.linearVelocity);else U.hasLinearVelocity=!1;if(K.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(K.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(W!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(LY)}}}if(W!==null)W.visible=Z!==null;if(U!==null)U.visible=K!==null;if(Y!==null)Y.visible=X!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new r0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var W5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},y9={h:0,s:0,l:0},d7={h:0,s:0,l:0};function y$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class a0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,H8.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=H8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,H8.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=H8.workingColorSpace){if(J=WK(J,1),Q=J8(Q,0,1),$=J8($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,X=2*$-K;this.r=y$(X,K,J+0.3333333333333333),this.g=y$(X,K,J),this.b=y$(X,K,J-0.3333333333333333)}return H8.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)n0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,X=Z[1],W=Z[2];switch(X){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:n0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],X=K.length;if(X===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(X===6)return this.setHex(parseInt(K,16),Q);else n0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=W5[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else n0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=D7(J.r),this.g=D7(J.g),this.b=D7(J.b),this}copyLinearToSRGB(J){return this.r=T6(J.r),this.g=T6(J.g),this.b=T6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return H8.workingToColorSpace(W9.copy(this),J),Math.round(J8(W9.r*255,0,255))*65536+Math.round(J8(W9.g*255,0,255))*256+Math.round(J8(W9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=H8.workingColorSpace){H8.workingToColorSpace(W9.copy(this),Q);let{r:$,g:Z,b:K}=W9,X=Math.max($,Z,K),W=Math.min($,Z,K),U,Y,q=(W+X)/2;if(W===X)U=0,Y=0;else{let H=X-W;switch(Y=q<=0.5?H/(X+W):H/(2-X-W),X){case $:U=(Z-K)/H+(Z<K?6:0);break;case Z:U=(K-$)/H+2;break;case K:U=($-Z)/H+4;break}U/=6}return J.h=U,J.s=Y,J.l=q,J}getRGB(J,Q=H8.workingColorSpace){return H8.workingToColorSpace(W9.copy(this),Q),J.r=W9.r,J.g=W9.g,J.b=W9.b,J}getStyle(J="srgb"){H8.workingToColorSpace(W9.copy(this),J);let{r:Q,g:$,b:Z}=W9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(y9),this.setHSL(y9.h+J,y9.s+Q,y9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(y9),J.getHSL(d7),y9.s===0)y9.h=d7.h;if(d7.s===0)d7.h=y9.h;let $=qJ(y9.h,d7.h,Q),Z=qJ(y9.s,d7.s,Q),K=qJ(y9.l,d7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var W9=new a0;a0.NAMES=W5;class g6 extends r8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new a8,this.environmentIntensity=1,this.environmentRotation=new a8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var b9=new w,G7=new w,b$=new w,N7=new w,k6=new w,V6=new w,jX=new w,h$=new w,x$=new w,g$=new w,p$=new S8,m$=new S8,u$=new S8;class i9{constructor(J=new w,Q=new w,$=new w){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),b9.subVectors(J,Q),Z.cross(b9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){b9.subVectors(Z,Q),G7.subVectors($,Q),b$.subVectors(J,Q);let X=b9.dot(b9),W=b9.dot(G7),U=b9.dot(b$),Y=G7.dot(G7),q=G7.dot(b$),H=X*Y-W*W;if(H===0)return K.set(0,0,0),null;let N=1/H,G=(Y*U-W*q)*N,D=(X*q-W*U)*N;return K.set(1-G-D,D,G)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,N7)===null)return!1;return N7.x>=0&&N7.y>=0&&N7.x+N7.y<=1}static getInterpolation(J,Q,$,Z,K,X,W,U){if(this.getBarycoord(J,Q,$,Z,N7)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(K,N7.x),U.addScaledVector(X,N7.y),U.addScaledVector(W,N7.z),U}static getInterpolatedAttribute(J,Q,$,Z,K,X){return p$.setScalar(0),m$.setScalar(0),u$.setScalar(0),p$.fromBufferAttribute(J,Q),m$.fromBufferAttribute(J,$),u$.fromBufferAttribute(J,Z),X.setScalar(0),X.addScaledVector(p$,K.x),X.addScaledVector(m$,K.y),X.addScaledVector(u$,K.z),X}static isFrontFacing(J,Q,$,Z){return b9.subVectors($,Q),G7.subVectors(J,Q),b9.cross(G7).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return b9.subVectors(this.c,this.b),G7.subVectors(this.a,this.b),b9.cross(G7).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return i9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return i9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return i9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return i9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return i9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,X,W;k6.subVectors(Z,$),V6.subVectors(K,$),h$.subVectors(J,$);let U=k6.dot(h$),Y=V6.dot(h$);if(U<=0&&Y<=0)return Q.copy($);x$.subVectors(J,Z);let q=k6.dot(x$),H=V6.dot(x$);if(q>=0&&H<=q)return Q.copy(Z);let N=U*H-q*Y;if(N<=0&&U>=0&&q<=0&&U-q>0)return X=U/(U-q),Q.copy($).addScaledVector(k6,X);g$.subVectors(J,K);let G=k6.dot(g$),D=V6.dot(g$);if(D>=0&&G<=D)return Q.copy(K);let V=G*Y-U*D;if(V<=0&&Y>=0&&D<=0)return W=Y/(Y-D),Q.copy($).addScaledVector(V6,W);let M=q*D-G*H;if(M<=0&&H-q>=0&&G-D>=0)return jX.subVectors(K,Z),W=(H-q)/(H-q+(G-D)),Q.copy(Z).addScaledVector(jX,W);let k=1/(M+V+N);return X=V*k,W=N*k,Q.copy($).addScaledVector(k6,X).addScaledVector(V6,W)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class O7{constructor(J=new w(1/0,1/0,1/0),Q=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(h9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(h9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=h9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let X=0,W=K.count;X<W;X++){if(J.isMesh===!0)J.getVertexPosition(X,h9);else h9.fromBufferAttribute(K,X);h9.applyMatrix4(J.matrixWorld),this.expandByPoint(h9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();oJ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();oJ.copy($.boundingBox)}oJ.applyMatrix4(J.matrixWorld),this.union(oJ)}}let Z=J.children;for(let K=0,X=Z.length;K<X;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,h9),h9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(e6),aJ.subVectors(this.max,e6),R6.subVectors(J.a,e6),O6.subVectors(J.b,e6),L6.subVectors(J.c,e6),!d$(zY,R6,O6,L6,aJ))return!1;P7.subVectors(O6,R6),C7.subVectors(L6,O6),l7.subVectors(R6,L6);let Q=[0,-P7.z,P7.y,0,-C7.z,C7.y,0,-l7.z,l7.y,P7.z,0,-P7.x,C7.z,0,-C7.x,l7.z,0,-l7.x,-P7.y,P7.x,0,-C7.y,C7.x,0,-l7.y,l7.x,0];if(!d$(Q,R6,O6,L6,aJ))return!1;return rJ.crossVectors(P7,C7),Q=[rJ.x,rJ.y,rJ.z],d$(Q,R6,O6,L6,aJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,h9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(h9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return F7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),F7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),F7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),F7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),F7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),F7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),F7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),F7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(F7),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var F7=[new w,new w,new w,new w,new w,new w,new w,new w],h9=new w,oJ=new O7,R6=new w,O6=new w,L6=new w,P7=new w,C7=new w,l7=new w,e6=new w,aJ=new w,rJ=new w,c7=new w,zY=[1,0,0,0,1,0,0,0,1];function d$(J,Q,$,Z,K){for(let X=0,W=J.length-3;X<=W;X+=3){c7.fromArray(J,X);let U=K.x*Math.abs(c7.x)+K.y*Math.abs(c7.y)+K.z*Math.abs(c7.z),Y=Q.dot(c7),q=$.dot(c7),H=Z.dot(c7);if(Math.max(-Math.max(Y,q,H),Math.min(Y,q,H))>U)return!1}return!0}var b8=new w,tJ=new o,MY=0;class F9 extends e9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:MY++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?bQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)tJ.fromBufferAttribute(this,Q),tJ.applyMatrix3(J),this.setXY(Q,tJ.x,tJ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.applyMatrix3(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.applyMatrix4(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.applyNormalMatrix(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.transformDirection(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):UK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):YK(J,this.array)}}class xQ extends F9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class gQ extends F9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class D8 extends F9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var BY=new O7,JJ=new w,l$=new w;class v7{constructor(J=new w,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else BY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,X=J.length;K<X;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;JJ.subVectors(J,this.center);let Q=JJ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(JJ,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else l$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(JJ.copy(J.center).add(l$)),this.expandByPoint(JJ.copy(J.center).sub(l$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var AY=0,A9=new z8,c$=new r8,z6=new w,R9=new O7,QJ=new O7,n9=new w,eJ=new w,JQ=new w;class h8 extends e9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:AY++}),this.uuid=R7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((sU(J))?gQ:xQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new t0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return A9.makeRotationFromQuaternion(J),this.applyMatrix4(A9),this}rotateX(J){return A9.makeRotationX(J),this.applyMatrix4(A9),this}rotateY(J){return A9.makeRotationY(J),this.applyMatrix4(A9),this}rotateZ(J){return A9.makeRotationZ(J),this.applyMatrix4(A9),this}translate(J,Q,$){return A9.makeTranslation(J,Q,$),this.applyMatrix4(A9),this}scale(J,Q,$){return A9.makeScale(J,Q,$),this.applyMatrix4(A9),this}lookAt(J){return c$.lookAt(J),c$.updateMatrix(),this.applyMatrix4(c$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(z6).negate(),this.translate(z6.x,z6.y,z6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let X=J[Z];$.push(X.x,X.y,X.z||0)}this.setAttribute("position",new D8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)n0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new O7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){l0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(R9.setFromBufferAttribute(K),this.morphTargetsRelative)eJ.addVectors(this.boundingBox.min,R9.min),JQ.addVectors(this.boundingBox.max,R9.max),this.boundingBox.expandByPoint(eJ),this.boundingBox.expandByPoint(JQ);else this.boundingBox.expandByPoint(R9.min),this.boundingBox.expandByPoint(R9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))l0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new v7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){l0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let $=this.boundingSphere.center;if(R9.setFromBufferAttribute(J),Q)for(let K=0,X=Q.length;K<X;K++){let W=Q[K];if(QJ.setFromBufferAttribute(W),this.morphTargetsRelative)eJ.addVectors(R9.min,QJ.min),JQ.addVectors(R9.max,QJ.max),R9.expandByPoint(eJ),R9.expandByPoint(JQ);else R9.expandByPoint(QJ.min),R9.expandByPoint(QJ.max)}R9.getCenter($);let Z=0;for(let K=0,X=J.count;K<X;K++)n9.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(n9));if(Q)for(let K=0,X=Q.length;K<X;K++){let W=Q[K],U=this.morphTargetsRelative;for(let Y=0,q=W.count;Y<q;Y++){if(n9.fromBufferAttribute(W,Y),U)z6.fromBufferAttribute(J,Y),n9.add(z6);Z=Math.max(Z,$.distanceToSquared(n9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))l0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){l0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,X=this.getAttribute("tangent");if(X===void 0||X.count!==$.count)X=new F9(new Float32Array(4*$.count),4),this.setAttribute("tangent",X);let W=[],U=[],Y=new Uint8Array($.count);for(let R=0;R<$.count;R++)W[R]=new w,U[R]=new w;let q=new w,H=new w,N=new w,G=new o,D=new o,V=new o,M=new w,k=new w;function E(R,_,j){Y[R]=Y[_]=Y[j]=1,q.fromBufferAttribute($,R),H.fromBufferAttribute($,_),N.fromBufferAttribute($,j),G.fromBufferAttribute(K,R),D.fromBufferAttribute(K,_),V.fromBufferAttribute(K,j),H.sub(q),N.sub(q),D.sub(G),V.sub(G);let T=1/(D.x*V.y-V.x*D.y);if(!isFinite(T))return;M.copy(H).multiplyScalar(V.y).addScaledVector(N,-D.y).multiplyScalar(T),k.copy(N).multiplyScalar(D.x).addScaledVector(H,-V.x).multiplyScalar(T),W[R].add(M),W[_].add(M),W[j].add(M),U[R].add(k),U[_].add(k),U[j].add(k)}let P=this.groups;if(P.length===0)P=[{start:0,count:J.count}];for(let R=0,_=P.length;R<_;++R){let j=P[R],T=j.start,f=j.count;for(let h=T,v=Math.min(J.count,T+f);h<v;h+=3)E(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let B=new w,A=new w,I=new w,O=new w;function F(R){I.fromBufferAttribute(Z,R),O.copy(I);let _=W[R];if(B.copy(_),B.sub(I.multiplyScalar(I.dot(_))).normalize(),B.lengthSq()===0){if(Math.abs(O.x)<0.9)B.set(1,0,0);else B.set(0,1,0);B.crossVectors(O,B).normalize()}A.crossVectors(O,_);let T=A.dot(U[R])<0?-1:1;X.setXYZW(R,B.x,B.y,B.z,T)}for(let R=0,_=$.count;R<_;++R)if(Y[R])F(R);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new F9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,G=$.count;N<G;N++)$.setXYZ(N,0,0,0);let Z=new w,K=new w,X=new w,W=new w,U=new w,Y=new w,q=new w,H=new w;if(J)for(let N=0,G=J.count;N<G;N+=3){let D=J.getX(N+0),V=J.getX(N+1),M=J.getX(N+2);Z.fromBufferAttribute(Q,D),K.fromBufferAttribute(Q,V),X.fromBufferAttribute(Q,M),q.subVectors(X,K),H.subVectors(Z,K),q.cross(H),W.fromBufferAttribute($,D),U.fromBufferAttribute($,V),Y.fromBufferAttribute($,M),W.add(q),U.add(q),Y.add(q),$.setXYZ(D,W.x,W.y,W.z),$.setXYZ(V,U.x,U.y,U.z),$.setXYZ(M,Y.x,Y.y,Y.z)}else for(let N=0,G=Q.count;N<G;N+=3)Z.fromBufferAttribute(Q,N+0),K.fromBufferAttribute(Q,N+1),X.fromBufferAttribute(Q,N+2),q.subVectors(X,K),H.subVectors(Z,K),q.cross(H),$.setXYZ(N+0,q.x,q.y,q.z),$.setXYZ(N+1,q.x,q.y,q.z),$.setXYZ(N+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)n9.fromBufferAttribute(J,Q),n9.normalize(),J.setXYZ(Q,n9.x,n9.y,n9.z)}toNonIndexed(){function J(W,U){let{array:Y,itemSize:q,normalized:H}=W,N=new Y.constructor(U.length*q),G=0,D=0;for(let V=0,M=U.length;V<M;V++){if(W.isInterleavedBufferAttribute)G=U[V]*W.data.stride+W.offset;else G=U[V]*q;for(let k=0;k<q;k++)N[D++]=Y[G++]}return new F9(N,q,H)}if(this.index===null)return n0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new h8,$=this.index.array,Z=this.attributes;for(let W in Z){let U=Z[W],Y=J(U,$);Q.setAttribute(W,Y)}let K=this.morphAttributes;for(let W in K){let U=[],Y=K[W];for(let q=0,H=Y.length;q<H;q++){let N=Y[q],G=J(N,$);U.push(G)}Q.morphAttributes[W]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;for(let W=0,U=X.length;W<U;W++){let Y=X[W];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let Y in U)if(U[Y]!==void 0)J[Y]=U[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let U in $){let Y=$[U];J.data.attributes[U]=Y.toJSON(J.data)}let Z={},K=!1;for(let U in this.morphAttributes){let Y=this.morphAttributes[U],q=[];for(let H=0,N=Y.length;H<N;H++){let G=Y[H];q.push(G.toJSON(J.data))}if(q.length>0)Z[U]=q,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;if(X.length>0)J.data.groups=JSON.parse(JSON.stringify(X));let W=this.boundingSphere;if(W!==null)J.data.boundingSphere=W.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let Y in Z){let q=Z[Y];this.setAttribute(Y,q.clone(Q))}let K=J.morphAttributes;for(let Y in K){let q=[],H=K[Y];for(let N=0,G=H.length;N<G;N++)q.push(H[N].clone(Q));this.morphAttributes[Y]=q}this.morphTargetsRelative=J.morphTargetsRelative;let X=J.groups;for(let Y=0,q=X.length;Y<q;Y++){let H=X[Y];this.addGroup(H.start,H.count,H.materialIndex)}let W=J.boundingBox;if(W!==null)this.boundingBox=W.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class NK{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=R7()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,K=this.stride;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=vX(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=vX(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function vX(J){if(J.buffer._uuid===void 0)J.buffer._uuid=R7();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var H9=new w;class EJ{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?bQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.applyMatrix4(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.applyNormalMatrix(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.transformDirection(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=K,this}clone(J){if(J===void 0){FJ("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return new F9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new EJ(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){FJ("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):UK(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):YK(J,this.data.array)}}var n$=new w,PY=new w,CY=new t0;class P9{constructor(J=new w(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=n$.subVectors($,Q).cross(PY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(n$),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let X=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(X<0||X>1))return null;return Q.copy(J.start).addScaledVector(Z,X)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||CY.getNormalMatrix(J),Z=this.coplanarPoint(n$).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var _Y=0;class J7 extends e9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:_Y++}),this.uuid=R7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new a0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){n0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){n0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let X=[];for(let W in K){let U=K[W];delete U.metadata,X.push(U)}return X}if(Q){let K=Z(J.textures),X=Z(J.images);if(K.length>0)$.textures=K;if(X.length>0)$.images=X}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new a0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new P9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new o().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new o().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class wJ extends J7{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new a0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var M6,$J=new w,B6=new w,A6=new w,P6=new o,ZJ=new o,U5=new z8,QQ=new w,KJ=new w,$Q=new w,fX=new o,s$=new o,yX=new o;class pQ extends r8{constructor(J=new wJ){super();if(this.isSprite=!0,this.type="Sprite",M6===void 0){M6=new h8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new NK(Q,5);M6.setIndex([0,1,2,0,2,3]),M6.setAttribute("position",new EJ($,3,0,!1)),M6.setAttribute("uv",new EJ($,2,3,!1))}this.geometry=M6,this.material=J,this.center=new o(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)l0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(B6.setFromMatrixScale(this.matrixWorld),U5.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),A6.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)B6.multiplyScalar(-A6.z);let $=this.material.rotation,Z,K;if($!==0)K=Math.cos($),Z=Math.sin($);let X=this.center;ZQ(QQ.set(-0.5,-0.5,0),A6,X,B6,Z,K),ZQ(KJ.set(0.5,-0.5,0),A6,X,B6,Z,K),ZQ($Q.set(0.5,0.5,0),A6,X,B6,Z,K),fX.set(0,0),s$.set(1,0),yX.set(1,1);let W=J.ray.intersectTriangle(QQ,KJ,$Q,!1,$J);if(W===null){if(ZQ(KJ.set(-0.5,0.5,0),A6,X,B6,Z,K),s$.set(0,1),W=J.ray.intersectTriangle(QQ,$Q,KJ,!1,$J),W===null)return}let U=J.ray.origin.distanceTo($J);if(U<J.near||U>J.far)return;Q.push({distance:U,point:$J.clone(),uv:i9.getInterpolation($J,QQ,KJ,$Q,fX,s$,yX,new o),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function ZQ(J,Q,$,Z,K,X){if(P6.subVectors(J,$).addScalar(0.5).multiply(Z),K!==void 0)ZJ.x=X*P6.x-K*P6.y,ZJ.y=K*P6.x+X*P6.y;else ZJ.copy(P6);J.copy(Q),J.x+=ZJ.x,J.y+=ZJ.y,J.applyMatrix4(U5)}var E7=new w,i$=new w,KQ=new w,XQ=new w;class Z6{constructor(J=new w,Q=new w(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,E7)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=E7.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return E7.copy(this.origin).addScaledVector(this.direction,Q),E7.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){i$.copy(J).add(Q).multiplyScalar(0.5),KQ.copy(Q).sub(J).normalize(),XQ.copy(this.origin).sub(i$);let K=J.distanceTo(Q)*0.5,X=-this.direction.dot(KQ),W=XQ.dot(this.direction),U=-XQ.dot(KQ),Y=XQ.lengthSq(),q=Math.abs(1-X*X),H,N,G,D;if(q>0)if(H=X*U-W,N=X*W-U,D=K*q,H>=0)if(N>=-D)if(N<=D){let V=1/q;H*=V,N*=V,G=H*(H+X*N+2*W)+N*(X*H+N+2*U)+Y}else N=K,H=Math.max(0,-(X*N+W)),G=-H*H+N*(N+2*U)+Y;else N=-K,H=Math.max(0,-(X*N+W)),G=-H*H+N*(N+2*U)+Y;else if(N<=-D)H=Math.max(0,-(-X*K+W)),N=H>0?-K:Math.min(Math.max(-K,-U),K),G=-H*H+N*(N+2*U)+Y;else if(N<=D)H=0,N=Math.min(Math.max(-K,-U),K),G=N*(N+2*U)+Y;else H=Math.max(0,-(X*K+W)),N=H>0?K:Math.min(Math.max(-K,-U),K),G=-H*H+N*(N+2*U)+Y;else N=X>0?-K:K,H=Math.max(0,-(X*N+W)),G=-H*H+N*(N+2*U)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,H);if(Z)Z.copy(i$).addScaledVector(KQ,N);return G}intersectSphere(J,Q){if(J.radius<0)return null;E7.subVectors(J.center,this.origin);let $=E7.dot(this.direction),Z=E7.dot(E7)-$*$,K=J.radius*J.radius;if(Z>K)return null;let X=Math.sqrt(K-Z),W=$-X,U=$+X;if(U<0)return null;if(W<0)return this.at(U,Q);return this.at(W,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,X,W,U,Y=1/this.direction.x,q=1/this.direction.y,H=1/this.direction.z,N=this.origin;if(Y>=0)$=(J.min.x-N.x)*Y,Z=(J.max.x-N.x)*Y;else $=(J.max.x-N.x)*Y,Z=(J.min.x-N.x)*Y;if(q>=0)K=(J.min.y-N.y)*q,X=(J.max.y-N.y)*q;else K=(J.max.y-N.y)*q,X=(J.min.y-N.y)*q;if($>X||K>Z)return null;if(K>$||isNaN($))$=K;if(X<Z||isNaN(Z))Z=X;if(H>=0)W=(J.min.z-N.z)*H,U=(J.max.z-N.z)*H;else W=(J.max.z-N.z)*H,U=(J.min.z-N.z)*H;if($>U||W>Z)return null;if(W>$||$!==$)$=W;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,E7)!==null}intersectTriangle(J,Q,$,Z,K){let X=this.origin,W=this.direction,U=W.x,Y=W.y,q=W.z,H=J.x-X.x,N=J.y-X.y,G=J.z-X.z,D=Q.x-X.x,V=Q.y-X.y,M=Q.z-X.z,k=$.x-X.x,E=$.y-X.y,P=$.z-X.z,B=Math.abs(U),A=Math.abs(Y),I=Math.abs(q),O,F,R,_,j,T,f,h,v,p,n,x;if(B>=A&&B>=I)if(R=U,T=H,v=D,x=k,U>=0)O=Y,F=q,_=N,j=G,f=V,h=M,p=E,n=P;else O=q,F=Y,_=G,j=N,f=M,h=V,p=P,n=E;else if(A>=I)if(R=Y,T=N,v=V,x=E,Y>=0)O=q,F=U,_=G,j=H,f=M,h=D,p=P,n=k;else O=U,F=q,_=H,j=G,f=D,h=M,p=k,n=P;else if(R=q,T=G,v=M,x=P,q>=0)O=U,F=Y,_=H,j=N,f=D,h=V,p=k,n=E;else O=Y,F=U,_=N,j=H,f=V,h=D,p=E,n=k;if(R===0)return null;let s=O/R,l=F/R,a=1/R,T0=_-s*T,A0=j-l*T,e=f-s*v,W0=h-l*v,j0=p-s*x,p0=n-l*x,g0=j0*W0-p0*e,P0=T0*p0-A0*j0,E8=e*A0-W0*T0;if(Z){if(g0<0||P0<0||E8<0)return null}else if((g0<0||P0<0||E8<0)&&(g0>0||P0>0||E8>0))return null;let Z8=g0+P0+E8;if(Z8===0)return null;let c0=a*(g0*T+P0*v+E8*x);if(Z8>0?c0<0:c0>0)return null;return this.at(c0/Z8,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Q9 extends J7{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new a0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new a8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var bX=new z8,n7=new Z6,WQ=new v7,hX=new w,UQ=new w,YQ=new w,qQ=new w,xX=new w,gX=new w,pX=new w,HQ=new o,GQ=new o,NQ=new o,o$=new S8,FQ=new S8,mX=new w,EQ=new w;class Z0 extends r8{constructor(J=new h8,Q=new Q9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],X=Z.morphAttributes[J],W=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let U=this.morphTargetInfluences;if(X&&U){FQ.setScalar(0);for(let Y=0,q=X.length;Y<q;Y++){let H=U[Y];if(H===0)continue;if(o$.fromBufferAttribute(X[Y],Q),W)FQ.addScaledVector(o$,H);else FQ.addScaledVector(o$.sub($),H)}$.add(FQ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(WQ.copy($.boundingSphere),WQ.applyMatrix4(K),n7.copy(J.ray).recast(J.near),WQ.containsPoint(n7.origin)===!1){if(n7.intersectSphere(WQ,hX)===null)return;if(n7.origin.distanceToSquared(hX)>(J.far-J.near)**2)return}if(bX.copy(K).invert(),n7.copy(J.ray).applyMatrix4(bX),$.boundingBox!==null){if(n7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,n7)}_computeIntersections(J,Q,$){let Z,K=this.geometry,X=this.material,W=K.index,U=K.attributes.position,Y=K.attributes.uv,q=K.attributes.uv1,H=K.attributes.normal,N=K.groups,G=K.drawRange;if(W!==null)if(Array.isArray(X))for(let D=0,V=N.length;D<V;D++){let M=N[D],k=X[M.materialIndex],E=Math.max(M.start,G.start),P=Math.min(W.count,Math.min(M.start+M.count,G.start+G.count));for(let B=E,A=P;B<A;B+=3){let I=W.getX(B),O=W.getX(B+1),F=W.getX(B+2);if(Z=DQ(this,k,J,$,Y,q,H,I,O,F),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let D=Math.max(0,G.start),V=Math.min(W.count,G.start+G.count);for(let M=D,k=V;M<k;M+=3){let E=W.getX(M),P=W.getX(M+1),B=W.getX(M+2);if(Z=DQ(this,X,J,$,Y,q,H,E,P,B),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(X))for(let D=0,V=N.length;D<V;D++){let M=N[D],k=X[M.materialIndex],E=Math.max(M.start,G.start),P=Math.min(U.count,Math.min(M.start+M.count,G.start+G.count));for(let B=E,A=P;B<A;B+=3){let I=B,O=B+1,F=B+2;if(Z=DQ(this,k,J,$,Y,q,H,I,O,F),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let D=Math.max(0,G.start),V=Math.min(U.count,G.start+G.count);for(let M=D,k=V;M<k;M+=3){let E=M,P=M+1,B=M+2;if(Z=DQ(this,X,J,$,Y,q,H,E,P,B),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}}}function IY(J,Q,$,Z,K,X,W,U){let Y;if(Q.side===1)Y=Z.intersectTriangle(W,X,K,!0,U);else Y=Z.intersectTriangle(K,X,W,Q.side===0,U);if(Y===null)return null;EQ.copy(U),EQ.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(EQ);if(q<$.near||q>$.far)return null;return{distance:q,point:EQ.clone(),object:J}}function DQ(J,Q,$,Z,K,X,W,U,Y,q){J.getVertexAttribute("position",U,UQ),J.getVertexAttribute("position",Y,YQ),J.getVertexAttribute("position",q,qQ);let H=IY(J,Q,$,Z,UQ,YQ,qQ,mX);if(H){let N=new w;if(i9.getBarycoord(mX,UQ,YQ,qQ,N),K)J.getVertexAttribute("uv",U,HQ),J.getVertexAttribute("uv",Y,GQ),J.getVertexAttribute("uv",q,NQ),H.uv=new o().addScaledVector(HQ,N.x).addScaledVector(GQ,N.y).addScaledVector(NQ,N.z);if(X)J.getVertexAttribute("uv1",U,HQ),J.getVertexAttribute("uv1",Y,GQ),J.getVertexAttribute("uv1",q,NQ),H.uv1=new o().addScaledVector(HQ,N.x).addScaledVector(GQ,N.y).addScaledVector(NQ,N.z);if(W){if(J.getVertexAttribute("normal",U,xX),J.getVertexAttribute("normal",Y,gX),J.getVertexAttribute("normal",q,pX),H.normal=new w().addScaledVector(xX,N.x).addScaledVector(gX,N.y).addScaledVector(pX,N.z),H.normal.dot(Z.direction)>0)H.normal.multiplyScalar(-1)}let G={a:U,b:Y,c:q,normal:new w,materialIndex:0};i9.getNormal(UQ,YQ,qQ,G.normal),H.face=G,H.barycoord=N}return H}class mQ extends J9{constructor(J=null,Q=1,$=1,Z,K,X,W,U,Y=1003,q=1003,H,N){super(null,X,W,U,Y,q,Z,K,H,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class CQ extends F9{constructor(J,Q,$,Z=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var C6=new z8,uX=new z8,kQ=[],dX=new O7,wY=new z8,XJ=new Z0,WJ=new v7;class uQ extends Z0{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new CQ(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<$;Z++)this.setMatrixAt(Z,wY)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new O7;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,C6),dX.copy(J.boundingBox).applyMatrix4(C6),this.boundingBox.union(dX)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new v7;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,C6),WJ.copy(J.boundingSphere).applyMatrix4(C6),this.boundingSphere.union(WJ)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,K=$.length+1,X=J*K+1;for(let W=0;W<$.length;W++)$[W]=Z[X+W]}raycast(J,Q){let $=this.matrixWorld,Z=this.count;if(XJ.geometry=this.geometry,XJ.material=this.material,XJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(WJ.copy(this.boundingSphere),WJ.applyMatrix4($),J.ray.intersectsSphere(WJ)===!1)return;for(let K=0;K<Z;K++){this.getMatrixAt(K,C6),uX.multiplyMatrices($,C6),XJ.matrixWorld=uX,XJ.raycast(J,kQ);for(let X=0,W=kQ.length;X<W;X++){let U=kQ[X];U.instanceId=K,U.object=this,Q.push(U)}kQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new CQ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=$.length+1;if(this.morphTexture===null)this.morphTexture=new mQ(new Float32Array(Z*this.count),Z,this.count,1028,1015);let K=this.morphTexture.source.data.data,X=0;for(let Y=0;Y<$.length;Y++)X+=$[Y];let W=this.geometry.morphTargetsRelative?1:1-X,U=Z*J;return K[U]=W,K.set($,U+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var s7=new v7,TY=new o(0.5,0.5),VQ=new w;class o7{constructor(J=new P9,Q=new P9,$=new P9,Z=new P9,K=new P9,X=new P9){this.planes=[J,Q,$,Z,K,X]}set(J,Q,$,Z,K,X){let W=this.planes;return W[0].copy(J),W[1].copy(Q),W[2].copy($),W[3].copy(Z),W[4].copy(K),W[5].copy(X),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,X=K[0],W=K[1],U=K[2],Y=K[3],q=K[4],H=K[5],N=K[6],G=K[7],D=K[8],V=K[9],M=K[10],k=K[11],E=K[12],P=K[13],B=K[14],A=K[15];if(Z[0].setComponents(Y-X,G-q,k-D,A-E).normalize(),Z[1].setComponents(Y+X,G+q,k+D,A+E).normalize(),Z[2].setComponents(Y+W,G+H,k+V,A+P).normalize(),Z[3].setComponents(Y-W,G-H,k-V,A-P).normalize(),$)Z[4].setComponents(U,N,M,B).normalize(),Z[5].setComponents(Y-U,G-N,k-M,A-B).normalize();else if(Z[4].setComponents(Y-U,G-N,k-M,A-B).normalize(),Q===2000)Z[5].setComponents(Y+U,G+N,k+M,A+B).normalize();else if(Q===2001)Z[5].setComponents(U,N,M,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();s7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();s7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(s7)}intersectsSprite(J){s7.center.set(0,0,0);let Q=TY.distanceTo(J.center);return s7.radius=0.7071067811865476+Q,s7.applyMatrix4(J.matrixWorld),this.intersectsSphere(s7)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(VQ.x=Z.normal.x>0?J.max.x:J.min.x,VQ.y=Z.normal.y>0?J.max.y:J.min.y,VQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(VQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var lX=new z8;class dQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(lX.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new o7;$[Z].setFromProjectionMatrix(lX,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new o7;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new dQ().copy(this)}}class TJ extends J7{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new a0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var cX=new z8,JZ=new Z6,RQ=new v7,OQ=new w;class lQ extends r8{constructor(J=new h8,Q=new TJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,K=J.params.Points.threshold,X=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(RQ.copy($.boundingSphere),RQ.applyMatrix4(Z),RQ.radius+=K,J.ray.intersectsSphere(RQ)===!1)return;cX.copy(Z).invert(),JZ.copy(J.ray).applyMatrix4(cX);let W=K/Z.getMaxScaleOnAxis(),U=W*W,Y=$.index,H=$.attributes.position;if(Y!==null){let N=Math.max(0,X.start),G=Math.min(Y.count,X.start+X.count);for(let D=N,V=G;D<V;D++){let M=Y.getX(D);OQ.fromBufferAttribute(H,M),nX(OQ,M,U,Z,J,Q,this)}}else{let N=Math.max(0,X.start),G=Math.min(H.count,X.start+X.count);for(let D=N,V=G;D<V;D++)OQ.fromBufferAttribute(H,D),nX(OQ,D,U,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}}function nX(J,Q,$,Z,K,X,W){let U=JZ.distanceSqToPoint(J);if(U<$){let Y=new w;JZ.closestPointToPoint(J,Y),Y.applyMatrix4(Z);let q=K.ray.origin.distanceTo(Y);if(q<K.near||q>K.far)return;X.push({distance:q,distanceToRay:Math.sqrt(U),point:Y,index:Q,face:null,faceIndex:null,barycoord:null,object:W})}}class cQ extends J9{constructor(J=[],Q=301,$,Z,K,X,W,U,Y,q){super(J,Q,$,Z,K,X,W,U,Y,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class f7 extends J9{constructor(J,Q,$,Z,K,X,W,U,Y){super(J,Q,$,Z,K,X,W,U,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class y7 extends J9{constructor(J,Q,$=1014,Z,K,X,W=1003,U=1003,Y,q=1026,H=1){if(q!==1026&&q!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:H};super(N,Z,K,X,W,U,q,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new CJ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class nQ extends y7{constructor(J,Q=1014,$=301,Z,K,X=1003,W=1003,U,Y=1026){let q={width:J,height:J,depth:1},H=[q,q,q,q,q,q];super(J,J,Q,$,Z,K,X,W,U,Y);this.image=H,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class sQ extends J9{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class P8 extends h8{constructor(J=1,Q=1,$=1,Z=1,K=1,X=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:X};let W=this;Z=Math.floor(Z),K=Math.floor(K),X=Math.floor(X);let U=[],Y=[],q=[],H=[],N=0,G=0;D("z","y","x",-1,-1,$,Q,J,X,K,0),D("z","y","x",1,-1,$,Q,-J,X,K,1),D("x","z","y",1,1,J,$,Q,Z,X,2),D("x","z","y",1,-1,J,$,-Q,Z,X,3),D("x","y","z",1,-1,J,Q,$,Z,K,4),D("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(U),this.setAttribute("position",new D8(Y,3)),this.setAttribute("normal",new D8(q,3)),this.setAttribute("uv",new D8(H,2));function D(V,M,k,E,P,B,A,I,O,F,R){let _=B/O,j=A/F,T=B/2,f=A/2,h=I/2,v=O+1,p=F+1,n=0,x=0,s=new w;for(let l=0;l<p;l++){let a=l*j-f;for(let T0=0;T0<v;T0++){let A0=T0*_-T;s[V]=A0*E,s[M]=a*P,s[k]=h,Y.push(s.x,s.y,s.z),s[V]=0,s[M]=0,s[k]=I>0?1:-1,q.push(s.x,s.y,s.z),H.push(T0/O),H.push(1-l/F),n+=1}}for(let l=0;l<F;l++)for(let a=0;a<O;a++){let T0=N+a+v*l,A0=N+a+v*(l+1),e=N+(a+1)+v*(l+1),W0=N+(a+1)+v*l;U.push(T0,A0,W0),U.push(A0,e,W0),x+=6}W.addGroup(G,x,R),G+=x,N+=n}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new P8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class SJ extends h8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],X=[],W=[],U=[],Y=new w,q=new o;X.push(0,0,0),W.push(0,0,1),U.push(0.5,0.5);for(let H=0,N=3;H<=Q;H++,N+=3){let G=$+H/Q*Z;Y.x=J*Math.cos(G),Y.y=J*Math.sin(G),X.push(Y.x,Y.y,Y.z),W.push(0,0,1),q.x=(X[N]/J+1)/2,q.y=(X[N+1]/J+1)/2,U.push(q.x,q.y)}for(let H=1;H<=Q;H++)K.push(H,H+1,0);this.setIndex(K),this.setAttribute("position",new D8(X,3)),this.setAttribute("normal",new D8(W,3)),this.setAttribute("uv",new D8(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new SJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class x8 extends h8{constructor(J=1,Q=1,$=1,Z=32,K=1,X=!1,W=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:X,thetaStart:W,thetaLength:U};let Y=this;Z=Math.floor(Z),K=Math.floor(K);let q=[],H=[],N=[],G=[],D=0,V=[],M=$/2,k=0;if(E(),X===!1){if(J>0)P(!0);if(Q>0)P(!1)}this.setIndex(q),this.setAttribute("position",new D8(H,3)),this.setAttribute("normal",new D8(N,3)),this.setAttribute("uv",new D8(G,2));function E(){let B=new w,A=new w,I=0,O=(Q-J)/$;for(let F=0;F<=K;F++){let R=[],_=F/K,j=_*(Q-J)+J;for(let T=0;T<=Z;T++){let f=T/Z,h=f*U+W,v=Math.sin(h),p=Math.cos(h);A.x=j*v,A.y=-_*$+M,A.z=j*p,H.push(A.x,A.y,A.z),B.set(v,O,p).normalize(),N.push(B.x,B.y,B.z),G.push(f,1-_),R.push(D++)}V.push(R)}for(let F=0;F<Z;F++)for(let R=0;R<K;R++){let _=V[R][F],j=V[R+1][F],T=V[R+1][F+1],f=V[R][F+1];if(J>0||R!==0)q.push(_,j,f),I+=3;if(Q>0||R!==K-1)q.push(j,T,f),I+=3}Y.addGroup(k,I,0),k+=I}function P(B){let A=D,I=new o,O=new w,F=0,R=B===!0?J:Q,_=B===!0?1:-1;for(let T=1;T<=Z;T++)H.push(0,M*_,0),N.push(0,_,0),G.push(0.5,0.5),D++;let j=D;for(let T=0;T<=Z;T++){let h=T/Z*U+W,v=Math.cos(h),p=Math.sin(h);O.x=R*p,O.y=M*_,O.z=R*v,H.push(O.x,O.y,O.z),N.push(0,_,0),I.x=v*0.5+0.5,I.y=p*0.5*_+0.5,G.push(I.x,I.y),D++}for(let T=0;T<Z;T++){let f=A+T,h=j+T;if(B===!0)q.push(h,h+1,f);else q.push(h+1,h,f);F+=3}Y.addGroup(k,F,B===!0?1:2),k+=F}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new x8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class N9 extends x8{constructor(J=1,Q=1,$=32,Z=1,K=!1,X=0,W=Math.PI*2){super(0,J,Q,$,Z,K,X,W);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:X,thetaLength:W}}static fromJSON(J){return new N9(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class jJ extends h8{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],X=[];if(W(Z),Y($),q(),this.setAttribute("position",new D8(K,3)),this.setAttribute("normal",new D8(K.slice(),3)),this.setAttribute("uv",new D8(X,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function W(E){let P=new w,B=new w,A=new w;for(let I=0;I<Q.length;I+=3)G(Q[I+0],P),G(Q[I+1],B),G(Q[I+2],A),U(P,B,A,E)}function U(E,P,B,A){let I=A+1,O=[];for(let F=0;F<=I;F++){O[F]=[];let R=E.clone().lerp(B,F/I),_=P.clone().lerp(B,F/I),j=I-F;for(let T=0;T<=j;T++)if(T===0&&F===I)O[F][T]=R;else O[F][T]=R.clone().lerp(_,T/j)}for(let F=0;F<I;F++)for(let R=0;R<2*(I-F)-1;R++){let _=Math.floor(R/2);if(R%2===0)N(O[F][_+1]),N(O[F+1][_]),N(O[F][_]);else N(O[F][_+1]),N(O[F+1][_+1]),N(O[F+1][_])}}function Y(E){let P=new w;for(let B=0;B<K.length;B+=3)P.x=K[B+0],P.y=K[B+1],P.z=K[B+2],P.normalize().multiplyScalar(E),K[B+0]=P.x,K[B+1]=P.y,K[B+2]=P.z}function q(){let E=new w;for(let P=0;P<K.length;P+=3){E.x=K[P+0],E.y=K[P+1],E.z=K[P+2];let B=M(E)/2/Math.PI+0.5,A=k(E)/Math.PI+0.5;X.push(B,1-A)}D(),H()}function H(){for(let E=0;E<X.length;E+=6){let P=X[E+0],B=X[E+2],A=X[E+4],I=Math.max(P,B,A),O=Math.min(P,B,A);if(I>0.9&&O<0.1){if(P<0.2)X[E+0]+=1;if(B<0.2)X[E+2]+=1;if(A<0.2)X[E+4]+=1}}}function N(E){K.push(E.x,E.y,E.z)}function G(E,P){let B=E*3;P.x=J[B+0],P.y=J[B+1],P.z=J[B+2]}function D(){let E=new w,P=new w,B=new w,A=new w,I=new o,O=new o,F=new o;for(let R=0,_=0;R<K.length;R+=9,_+=6){E.set(K[R+0],K[R+1],K[R+2]),P.set(K[R+3],K[R+4],K[R+5]),B.set(K[R+6],K[R+7],K[R+8]),I.set(X[_+0],X[_+1]),O.set(X[_+2],X[_+3]),F.set(X[_+4],X[_+5]),A.copy(E).add(P).add(B).divideScalar(3);let j=M(A);V(I,_+0,E,j),V(O,_+2,P,j),V(F,_+4,B,j)}}function V(E,P,B,A){if(A<0&&E.x===1)X[P]=E.x-1;if(B.x===0&&B.z===0)X[P]=A/2/Math.PI+0.5}function M(E){return Math.atan2(E.z,-E.x)}function k(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new jJ(J.vertices,J.indices,J.radius,J.detail)}}class w9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){n0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let X=1;X<=J;X++)$=this.getPoint(X/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,K=$.length,X;if(Q)X=Q;else X=J*$[K-1];let W=0,U=K-1,Y;while(W<=U)if(Z=Math.floor(W+(U-W)/2),Y=$[Z]-X,Y<0)W=Z+1;else if(Y>0)U=Z-1;else{U=Z;break}if(Z=U,$[Z]===X)return Z/(K-1);let q=$[Z],N=$[Z+1]-q,G=(X-q)/N;return(Z+G)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let X=this.getPoint(Z),W=this.getPoint(K),U=Q||(X.isVector2?new o:new w);return U.copy(W).sub(X).normalize(),U}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new w,Z=[],K=[],X=[],W=new w,U=new z8;for(let G=0;G<=J;G++){let D=G/J;Z[G]=this.getTangentAt(D,new w)}K[0]=new w,X[0]=new w;let Y=Number.MAX_VALUE,q=Math.abs(Z[0].x),H=Math.abs(Z[0].y),N=Math.abs(Z[0].z);if(q<=Y)Y=q,$.set(1,0,0);if(H<=Y)Y=H,$.set(0,1,0);if(N<=Y)$.set(0,0,1);W.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],W),X[0].crossVectors(Z[0],K[0]);for(let G=1;G<=J;G++){if(K[G]=K[G-1].clone(),X[G]=X[G-1].clone(),W.crossVectors(Z[G-1],Z[G]),W.length()>Number.EPSILON){W.normalize();let D=Math.acos(J8(Z[G-1].dot(Z[G]),-1,1));K[G].applyMatrix4(U.makeRotationAxis(W,D))}X[G].crossVectors(Z[G],K[G])}if(Q===!0){let G=Math.acos(J8(K[0].dot(K[J]),-1,1));if(G/=J,Z[0].dot(W.crossVectors(K[0],K[J]))>0)G=-G;for(let D=1;D<=J;D++)K[D].applyMatrix4(U.makeRotationAxis(Z[D],G*D)),X[D].crossVectors(Z[D],K[D])}return{tangents:Z,normals:K,binormals:X}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class vJ extends w9{constructor(J=0,Q=0,$=1,Z=1,K=0,X=Math.PI*2,W=!1,U=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=X,this.aClockwise=W,this.aRotation=U}getPoint(J,Q=new o){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,X=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(X)K=0;else K=Z;if(this.aClockwise===!0&&!X)if(K===Z)K=-Z;else K=K-Z;let W=this.aStartAngle+J*K,U=this.aX+this.xRadius*Math.cos(W),Y=this.aY+this.yRadius*Math.sin(W);if(this.aRotation!==0){let q=Math.cos(this.aRotation),H=Math.sin(this.aRotation),N=U-this.aX,G=Y-this.aY;U=N*q-G*H+this.aX,Y=N*H+G*q+this.aY}return $.set(U,Y)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class FK extends vJ{constructor(J,Q,$,Z,K,X){super(J,Q,$,$,Z,K,X);this.isArcCurve=!0,this.type="ArcCurve"}}function EK(){let J=0,Q=0,$=0,Z=0;function K(X,W,U,Y){J=X,Q=U,$=-3*X+3*W-2*U-Y,Z=2*X-2*W+U+Y}return{initCatmullRom:function(X,W,U,Y,q){K(W,U,q*(U-X),q*(Y-W))},initNonuniformCatmullRom:function(X,W,U,Y,q,H,N){let G=(W-X)/q-(U-X)/(q+H)+(U-W)/H,D=(U-W)/H-(Y-W)/(H+N)+(Y-U)/N;G*=H,D*=H,K(W,U,G,D)},calc:function(X){let W=X*X,U=W*X;return J+Q*X+$*W+Z*U}}}var sX=new w,iX=new w,a$=new EK,r$=new EK,t$=new EK;class DK extends w9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new w){let $=Q,Z=this.points,K=Z.length,X=(K-(this.closed?0:1))*J,W=Math.floor(X),U=X-W;if(this.closed)W+=W>0?0:(Math.floor(Math.abs(W)/K)+1)*K;else if(U===0&&W===K-1)W=K-2,U=1;let Y,q;if(this.closed||W>0)Y=Z[(W-1)%K];else iX.subVectors(Z[0],Z[1]).add(Z[0]),Y=iX;let H=Z[W%K],N=Z[(W+1)%K];if(this.closed||W+2<K)q=Z[(W+2)%K];else sX.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),q=sX;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,D=Math.pow(Y.distanceToSquared(H),G),V=Math.pow(H.distanceToSquared(N),G),M=Math.pow(N.distanceToSquared(q),G);if(V<0.0001)V=1;if(D<0.0001)D=V;if(M<0.0001)M=V;a$.initNonuniformCatmullRom(Y.x,H.x,N.x,q.x,D,V,M),r$.initNonuniformCatmullRom(Y.y,H.y,N.y,q.y,D,V,M),t$.initNonuniformCatmullRom(Y.z,H.z,N.z,q.z,D,V,M)}else if(this.curveType==="catmullrom")a$.initCatmullRom(Y.x,H.x,N.x,q.x,this.tension),r$.initCatmullRom(Y.y,H.y,N.y,q.y,this.tension),t$.initCatmullRom(Y.z,H.z,N.z,q.z,this.tension);return $.set(a$.calc(U),r$.calc(U),t$.calc(U)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new w().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function oX(J,Q,$,Z,K){let X=(Z-Q)*0.5,W=(K-$)*0.5,U=J*J,Y=J*U;return(2*$-2*Z+X+W)*Y+(-3*$+3*Z-2*X-W)*U+X*J+$}function SY(J,Q){let $=1-J;return $*$*Q}function jY(J,Q){return 2*(1-J)*J*Q}function vY(J,Q){return J*J*Q}function HJ(J,Q,$,Z){return SY(J,Q)+jY(J,$)+vY(J,Z)}function fY(J,Q){let $=1-J;return $*$*$*Q}function yY(J,Q){let $=1-J;return 3*$*$*J*Q}function bY(J,Q){return 3*(1-J)*J*J*Q}function hY(J,Q){return J*J*J*Q}function GJ(J,Q,$,Z,K){return fY(J,Q)+yY(J,$)+bY(J,Z)+hY(J,K)}class iQ extends w9{constructor(J=new o,Q=new o,$=new o,Z=new o){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new o){let $=Q,Z=this.v0,K=this.v1,X=this.v2,W=this.v3;return $.set(GJ(J,Z.x,K.x,X.x,W.x),GJ(J,Z.y,K.y,X.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class kK extends w9{constructor(J=new w,Q=new w,$=new w,Z=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,X=this.v2,W=this.v3;return $.set(GJ(J,Z.x,K.x,X.x,W.x),GJ(J,Z.y,K.y,X.y,W.y),GJ(J,Z.z,K.z,X.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class oQ extends w9{constructor(J=new o,Q=new o){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new o){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new o){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class VK extends w9{constructor(J=new w,Q=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new w){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new w){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class aQ extends w9{constructor(J=new o,Q=new o,$=new o){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new o){let $=Q,Z=this.v0,K=this.v1,X=this.v2;return $.set(HJ(J,Z.x,K.x,X.x),HJ(J,Z.y,K.y,X.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class RK extends w9{constructor(J=new w,Q=new w,$=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,X=this.v2;return $.set(HJ(J,Z.x,K.x,X.x),HJ(J,Z.y,K.y,X.y),HJ(J,Z.z,K.z,X.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class rQ extends w9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new o){let $=Q,Z=this.points,K=(Z.length-1)*J,X=Math.floor(K),W=K-X,U=Z[X===0?X:X-1],Y=Z[X],q=Z[X>Z.length-2?Z.length-1:X+1],H=Z[X>Z.length-3?Z.length-1:X+2];return $.set(oX(W,U.x,Y.x,q.x,H.x),oX(W,U.y,Y.y,q.y,H.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new o().fromArray(Z))}return this}}var QZ=Object.freeze({__proto__:null,ArcCurve:FK,CatmullRomCurve3:DK,CubicBezierCurve:iQ,CubicBezierCurve3:kK,EllipseCurve:vJ,LineCurve:oQ,LineCurve3:VK,QuadraticBezierCurve:aQ,QuadraticBezierCurve3:RK,SplineCurve:rQ});class OK extends w9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new QZ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let X=Z[K]-$,W=this.curves[K],U=W.getLength(),Y=U===0?0:1-X/U;return W.getPointAt(Y,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let X=K[Z],W=X.isEllipseCurve?J*2:X.isLineCurve||X.isLineCurve3?1:X.isSplineCurve?J*X.points.length:J,U=X.getPoints(W);for(let Y=0;Y<U.length;Y++){let q=U[Y];if($&&$.equals(q))continue;Q.push(q),$=q}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new QZ[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class v6 extends OK{constructor(J){super();if(this.type="Path",this.currentPoint=new o,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new oQ(this.currentPoint.clone(),new o(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new aQ(this.currentPoint.clone(),new o(J,Q),new o($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,X){let W=new iQ(this.currentPoint.clone(),new o(J,Q),new o($,Z),new o(K,X));return this.curves.push(W),this.currentPoint.set(K,X),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new rQ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,X){let W=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(J+W,Q+U,$,Z,K,X),this}absarc(J,Q,$,Z,K,X){return this.absellipse(J,Q,$,$,Z,K,X),this}ellipse(J,Q,$,Z,K,X,W,U){let Y=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+Y,Q+q,$,Z,K,X,W,U),this}absellipse(J,Q,$,Z,K,X,W,U){let Y=new vJ(J,Q,$,Z,K,X,W,U);if(this.curves.length>0){let H=Y.getPoint(0);if(!H.equals(this.currentPoint))this.lineTo(H.x,H.y)}this.curves.push(Y);let q=Y.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class p6 extends v6{constructor(J){super(J);this.uuid=R7(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new v6().fromJSON(Z))}return this}}function xY(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,X=Y5(J,0,K,$,!0),W=[];if(!X||X.next===X.prev)return W;let U,Y,q;if(Z)X=dY(J,Q,X,$);if(J.length>80*$){U=J[0],Y=J[1];let H=U,N=Y;for(let G=$;G<K;G+=$){let D=J[G],V=J[G+1];if(D<U)U=D;if(V<Y)Y=V;if(D>H)H=D;if(V>N)N=V}q=Math.max(H-U,N-Y),q=q!==0?32767/q:0}return DJ(X,W,$,U,Y,q,0),W}function Y5(J,Q,$,Z,K){let X;if(K===J1(J,Q,$,Z)>0)for(let W=Q;W<$;W+=Z)X=aX(W/Z|0,J[W],J[W+1],X);else for(let W=$-Z;W>=Q;W-=Z)X=aX(W/Z|0,J[W],J[W+1],X);if(X&&f6(X,X.next))VJ(X),X=X.next;return X}function a7(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(f6($,$.next)||j8($.prev,$,$.next)===0)){if(VJ($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function DJ(J,Q,$,Z,K,X,W){if(!J)return;if(!W&&X)iY(J,Z,K,X);let U=J;while(J.prev!==J.next){let{prev:Y,next:q}=J;if(X?pY(J,Z,K,X):gY(J)){Q.push(Y.i,J.i,q.i),VJ(J),J=q.next,U=q.next;continue}if(J=q,J===U){if(!W)DJ(a7(J),Q,$,Z,K,X,1);else if(W===1)J=mY(a7(J),Q),DJ(J,Q,$,Z,K,X,2);else if(W===2)uY(J,Q,$,Z,K,X);break}}}function gY(J){let Q=J.prev,$=J,Z=J.next;if(j8(Q,$,Z)>=0)return!1;let K=Q.x,X=$.x,W=Z.x,U=Q.y,Y=$.y,q=Z.y,H=Math.min(K,X,W),N=Math.min(U,Y,q),G=Math.max(K,X,W),D=Math.max(U,Y,q),V=Z.next;while(V!==Q){if(V.x>=H&&V.x<=G&&V.y>=N&&V.y<=D&&UJ(K,U,X,Y,W,q,V.x,V.y)&&j8(V.prev,V,V.next)>=0)return!1;V=V.next}return!0}function pY(J,Q,$,Z){let K=J.prev,X=J,W=J.next;if(j8(K,X,W)>=0)return!1;let U=K.x,Y=X.x,q=W.x,H=K.y,N=X.y,G=W.y,D=Math.min(U,Y,q),V=Math.min(H,N,G),M=Math.max(U,Y,q),k=Math.max(H,N,G),E=$Z(D,V,Q,$,Z),P=$Z(M,k,Q,$,Z),B=J.prevZ,A=J.nextZ;while(B&&B.z>=E&&A&&A.z<=P){if(B.x>=D&&B.x<=M&&B.y>=V&&B.y<=k&&B!==K&&B!==W&&UJ(U,H,Y,N,q,G,B.x,B.y)&&j8(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,A.x>=D&&A.x<=M&&A.y>=V&&A.y<=k&&A!==K&&A!==W&&UJ(U,H,Y,N,q,G,A.x,A.y)&&j8(A.prev,A,A.next)>=0)return!1;A=A.nextZ}while(B&&B.z>=E){if(B.x>=D&&B.x<=M&&B.y>=V&&B.y<=k&&B!==K&&B!==W&&UJ(U,H,Y,N,q,G,B.x,B.y)&&j8(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(A&&A.z<=P){if(A.x>=D&&A.x<=M&&A.y>=V&&A.y<=k&&A!==K&&A!==W&&UJ(U,H,Y,N,q,G,A.x,A.y)&&j8(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function mY(J,Q){let $=J;do{let Z=$.prev,K=$.next.next;if(!f6(Z,K)&&H5(Z,$,$.next,K)&&kJ(Z,K)&&kJ(K,Z))Q.push(Z.i,$.i,K.i),VJ($),VJ($.next),$=J=K;$=$.next}while($!==J);return a7($)}function uY(J,Q,$,Z,K,X){let W=J;do{let U=W.next.next;while(U!==W.prev){if(W.i!==U.i&&rY(W,U)){let Y=G5(W,U);W=a7(W,W.next),Y=a7(Y,Y.next),DJ(W,Q,$,Z,K,X,0),DJ(Y,Q,$,Z,K,X,0);return}U=U.next}W=W.next}while(W!==J)}function dY(J,Q,$,Z){let K=[];for(let X=0,W=Q.length;X<W;X++){let U=Q[X]*Z,Y=X<W-1?Q[X+1]*Z:J.length,q=Y5(J,U,Y,Z,!1);if(q===q.next)q.steiner=!0;K.push(aY(q))}K.sort(lY);for(let X=0;X<K.length;X++)$=cY(K[X],$);return $}function lY(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-K}}return $}function cY(J,Q){let $=nY(J,Q);if(!$)return Q;let Z=G5($,J);return a7(Z,Z.next),a7($,$.next)}function nY(J,Q){let $=Q,Z=J.x,K=J.y,X=-1/0,W;if(f6(J,$))return $;do{if(f6(J,$.next))return $.next;else if(K<=$.y&&K>=$.next.y&&$.next.y!==$.y){let N=$.x+(K-$.y)*($.next.x-$.x)/($.next.y-$.y);if(N<=Z&&N>X){if(X=N,W=$.x<$.next.x?$:$.next,N===Z)return W}}$=$.next}while($!==Q);if(!W)return null;let U=W,Y=W.x,q=W.y,H=1/0;$=W;do{if(Z>=$.x&&$.x>=Y&&Z!==$.x&&q5(K<q?Z:X,K,Y,q,K<q?X:Z,K,$.x,$.y)){let N=Math.abs(K-$.y)/(Z-$.x);if(kJ($,J)&&(N<H||N===H&&($.x>W.x||$.x===W.x&&sY(W,$))))W=$,H=N}$=$.next}while($!==U);return W}function sY(J,Q){return j8(J.prev,J,Q.prev)<0&&j8(Q.next,J,J.next)<0}function iY(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=$Z(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,oY(K)}function oY(J){let Q,$=1;do{let Z=J,K;J=null;let X=null;Q=0;while(Z){Q++;let W=Z,U=0;for(let q=0;q<$;q++)if(U++,W=W.nextZ,!W)break;let Y=$;while(U>0||Y>0&&W){if(U!==0&&(Y===0||!W||Z.z<=W.z))K=Z,Z=Z.nextZ,U--;else K=W,W=W.nextZ,Y--;if(X)X.nextZ=K;else J=K;K.prevZ=X,X=K}Z=W}X.nextZ=null,$*=2}while(Q>1);return J}function $Z(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function aY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function q5(J,Q,$,Z,K,X,W,U){return(K-W)*(Q-U)>=(J-W)*(X-U)&&(J-W)*(Z-U)>=($-W)*(Q-U)&&($-W)*(X-U)>=(K-W)*(Z-U)}function UJ(J,Q,$,Z,K,X,W,U){return!(J===W&&Q===U)&&q5(J,Q,$,Z,K,X,W,U)}function rY(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!tY(J,Q)&&(kJ(J,Q)&&kJ(Q,J)&&eY(J,Q)&&(j8(J.prev,J,Q.prev)||j8(J,Q.prev,Q))||f6(J,Q)&&j8(J.prev,J,J.next)>0&&j8(Q.prev,Q,Q.next)>0)}function j8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function f6(J,Q){return J.x===Q.x&&J.y===Q.y}function H5(J,Q,$,Z){let K=zQ(j8(J,Q,$)),X=zQ(j8(J,Q,Z)),W=zQ(j8($,Z,J)),U=zQ(j8($,Z,Q));if(K!==X&&W!==U)return!0;if(K===0&&LQ(J,$,Q))return!0;if(X===0&&LQ(J,Z,Q))return!0;if(W===0&&LQ($,J,Z))return!0;if(U===0&&LQ($,Q,Z))return!0;return!1}function LQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function zQ(J){return J>0?1:J<0?-1:0}function tY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&H5($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function kJ(J,Q){return j8(J.prev,J,J.next)<0?j8(J,Q,J.next)>=0&&j8(J,J.prev,Q)>=0:j8(J,Q,J.prev)<0||j8(J,J.next,Q)<0}function eY(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,X=(J.y+Q.y)/2;do{if($.y>X!==$.next.y>X&&$.next.y!==$.y&&K<($.next.x-$.x)*(X-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function G5(J,Q){let $=ZZ(J.i,J.x,J.y),Z=ZZ(Q.i,Q.x,Q.y),K=J.next,X=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,X.next=Z,Z.prev=X,Z}function aX(J,Q,$,Z){let K=ZZ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function VJ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function ZZ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J1(J,Q,$,Z){let K=0;for(let X=Q,W=$-Z;X<$;X+=Z)K+=(J[W]-J[X])*(J[X+1]+J[W+1]),W=X;return K}class N5{static triangulate(J,Q,$=2){return xY(J,Q,$)}}class i7{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return i7.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];rX(J),tX($,J);let X=J.length;Q.forEach(rX);for(let U=0;U<Q.length;U++)Z.push(X),X+=Q[U].length,tX($,Q[U]);let W=N5.triangulate($,Z);for(let U=0;U<W.length;U+=3)K.push(W.slice(U,U+3));return K}}function rX(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function tX(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class m6 extends h8{constructor(J=new p6([new o(0.5,0.5),new o(-0.5,0.5),new o(-0.5,-0.5),new o(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let W=0,U=J.length;W<U;W++){let Y=J[W];X(Y)}this.setAttribute("position",new D8(Z,3)),this.setAttribute("uv",new D8(K,2)),this.computeVertexNormals();function X(W){let U=[],Y=Q.curveSegments!==void 0?Q.curveSegments:12,q=Q.steps!==void 0?Q.steps:1,H=Q.depth!==void 0?Q.depth:1,N=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,G=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,D=Q.bevelSize!==void 0?Q.bevelSize:G-0.1,V=Q.bevelOffset!==void 0?Q.bevelOffset:0,M=Q.bevelSegments!==void 0?Q.bevelSegments:3,k=Q.extrudePath,E=Q.UVGenerator!==void 0?Q.UVGenerator:Q1,P,B=!1,A,I,O,F;if(k){P=k.getSpacedPoints(q),B=!0,N=!1;let Q0=k.isCatmullRomCurve3?k.closed:!1;A=k.computeFrenetFrames(q,Q0),I=new w,O=new w,F=new w}if(!N)M=0,G=0,D=0,V=0;let R=W.extractPoints(Y),_=R.shape,j=R.holes;if(!i7.isClockWise(_))_=_.reverse();for(let Q0=0,q0=j.length;Q0<q0;Q0++){let G0=j[Q0];if(i7.isClockWise(G0))j[Q0]=G0.reverse()}function f(Q0){let C0=Q0[0];for(let _0=1;_0<=Q0.length;_0++){let m0=_0%Q0.length,h0=Q0[m0],U8=h0.x-C0.x,X8=h0.y-C0.y,O8=U8*U8+X8*X8,b=Math.max(Math.abs(h0.x),Math.abs(h0.y),Math.abs(C0.x),Math.abs(C0.y)),d8=0.000000000000000000010000000000000001*b*b;if(O8<=d8){Q0.splice(m0,1),_0--;continue}C0=h0}}f(_),j.forEach(f);let h=j.length,v=_;for(let Q0=0;Q0<h;Q0++){let q0=j[Q0];_=_.concat(q0)}function p(Q0,q0,G0){if(!q0)l0("ExtrudeGeometry: vec does not exist");return Q0.clone().addScaledVector(q0,G0)}let n=_.length;function x(Q0,q0,G0){let C0,_0,m0,h0=Q0.x-q0.x,U8=Q0.y-q0.y,X8=G0.x-Q0.x,O8=G0.y-Q0.y,b=h0*h0+U8*U8,d8=h0*O8-U8*X8;if(Math.abs(d8)>Number.EPSILON){let e0=Math.sqrt(b),f8=Math.sqrt(X8*X8+O8*O8),E0=q0.x-U8/e0,B8=q0.y+h0/e0,s0=G0.x-O8/f8,o0=G0.y+X8/f8,l8=((s0-E0)*O8-(o0-B8)*X8)/(h0*O8-U8*X8);C0=E0+h0*l8-Q0.x,_0=B8+U8*l8-Q0.y;let C=C0*C0+_0*_0;if(C<=2)return new o(C0,_0);else m0=Math.sqrt(C/2)}else{let e0=!1;if(h0>Number.EPSILON){if(X8>Number.EPSILON)e0=!0}else if(h0<-Number.EPSILON){if(X8<-Number.EPSILON)e0=!0}else if(Math.sign(U8)===Math.sign(O8))e0=!0;if(e0)C0=-U8,_0=h0,m0=Math.sqrt(b);else C0=h0,_0=U8,m0=Math.sqrt(b/2)}return new o(C0/m0,_0/m0)}let s=[];for(let Q0=0,q0=v.length,G0=q0-1,C0=Q0+1;Q0<q0;Q0++,G0++,C0++){if(G0===q0)G0=0;if(C0===q0)C0=0;s[Q0]=x(v[Q0],v[G0],v[C0])}let l=[],a,T0=s.concat();for(let Q0=0,q0=h;Q0<q0;Q0++){let G0=j[Q0];a=[];for(let C0=0,_0=G0.length,m0=_0-1,h0=C0+1;C0<_0;C0++,m0++,h0++){if(m0===_0)m0=0;if(h0===_0)h0=0;a[C0]=x(G0[C0],G0[m0],G0[h0])}l.push(a),T0=T0.concat(a)}let A0;if(M===0)A0=i7.triangulateShape(v,j);else{let Q0=[],q0=[];for(let G0=0;G0<M;G0++){let C0=G0/M,_0=G*Math.cos(C0*Math.PI/2),m0=D*Math.sin(C0*Math.PI/2)+V;for(let h0=0,U8=v.length;h0<U8;h0++){let X8=p(v[h0],s[h0],m0);if(P0(X8.x,X8.y,-_0),C0===0)Q0.push(X8)}for(let h0=0,U8=h;h0<U8;h0++){let X8=j[h0];a=l[h0];let O8=[];for(let b=0,d8=X8.length;b<d8;b++){let e0=p(X8[b],a[b],m0);if(P0(e0.x,e0.y,-_0),C0===0)O8.push(e0)}if(C0===0)q0.push(O8)}}A0=i7.triangulateShape(Q0,q0)}let e=A0.length,W0=D+V;for(let Q0=0;Q0<n;Q0++){let q0=N?p(_[Q0],T0[Q0],W0):_[Q0];if(!B)P0(q0.x,q0.y,0);else O.copy(A.normals[0]).multiplyScalar(q0.x),I.copy(A.binormals[0]).multiplyScalar(q0.y),F.copy(P[0]).add(O).add(I),P0(F.x,F.y,F.z)}for(let Q0=1;Q0<=q;Q0++)for(let q0=0;q0<n;q0++){let G0=N?p(_[q0],T0[q0],W0):_[q0];if(!B)P0(G0.x,G0.y,H/q*Q0);else O.copy(A.normals[Q0]).multiplyScalar(G0.x),I.copy(A.binormals[Q0]).multiplyScalar(G0.y),F.copy(P[Q0]).add(O).add(I),P0(F.x,F.y,F.z)}for(let Q0=M-1;Q0>=0;Q0--){let q0=Q0/M,G0=G*Math.cos(q0*Math.PI/2),C0=D*Math.sin(q0*Math.PI/2)+V;for(let _0=0,m0=v.length;_0<m0;_0++){let h0=p(v[_0],s[_0],C0);P0(h0.x,h0.y,H+G0)}for(let _0=0,m0=j.length;_0<m0;_0++){let h0=j[_0];a=l[_0];for(let U8=0,X8=h0.length;U8<X8;U8++){let O8=p(h0[U8],a[U8],C0);if(!B)P0(O8.x,O8.y,H+G0);else P0(O8.x,O8.y+P[q-1].y,P[q-1].x+G0)}}}j0(),p0();function j0(){let Q0=Z.length/3;if(N){let q0=0,G0=n*q0;for(let C0=0;C0<e;C0++){let _0=A0[C0];E8(_0[2]+G0,_0[1]+G0,_0[0]+G0)}q0=q+M*2,G0=n*q0;for(let C0=0;C0<e;C0++){let _0=A0[C0];E8(_0[0]+G0,_0[1]+G0,_0[2]+G0)}}else{for(let q0=0;q0<e;q0++){let G0=A0[q0];E8(G0[2],G0[1],G0[0])}for(let q0=0;q0<e;q0++){let G0=A0[q0];E8(G0[0]+n*q,G0[1]+n*q,G0[2]+n*q)}}$.addGroup(Q0,Z.length/3-Q0,0)}function p0(){let Q0=Z.length/3,q0=0;g0(v,q0),q0+=v.length;for(let G0=0,C0=j.length;G0<C0;G0++){let _0=j[G0];g0(_0,q0),q0+=_0.length}$.addGroup(Q0,Z.length/3-Q0,1)}function g0(Q0,q0){let G0=Q0.length;while(--G0>=0){let C0=G0,_0=G0-1;if(_0<0)_0=Q0.length-1;for(let m0=0,h0=q+M*2;m0<h0;m0++){let U8=n*m0,X8=n*(m0+1),O8=q0+C0+U8,b=q0+_0+U8,d8=q0+_0+X8,e0=q0+C0+X8;Z8(O8,b,d8,e0)}}}function P0(Q0,q0,G0){U.push(Q0),U.push(q0),U.push(G0)}function E8(Q0,q0,G0){c0(Q0),c0(q0),c0(G0);let C0=Z.length/3,_0=E.generateTopUV($,Z,C0-3,C0-2,C0-1);N8(_0[0]),N8(_0[1]),N8(_0[2])}function Z8(Q0,q0,G0,C0){c0(Q0),c0(q0),c0(C0),c0(q0),c0(G0),c0(C0);let _0=Z.length/3,m0=E.generateSideWallUV($,Z,_0-6,_0-3,_0-2,_0-1);N8(m0[0]),N8(m0[1]),N8(m0[3]),N8(m0[1]),N8(m0[2]),N8(m0[3])}function c0(Q0){Z.push(U[Q0*3+0]),Z.push(U[Q0*3+1]),Z.push(U[Q0*3+2])}function N8(Q0){K.push(Q0.x),K.push(Q0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return $1(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,X=J.shapes.length;K<X;K++){let W=Q[J.shapes[K]];$.push(W)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new QZ[Z.type]().fromJSON(Z);return new m6($,J.options)}}var Q1={generateTopUV:function(J,Q,$,Z,K){let X=Q[$*3],W=Q[$*3+1],U=Q[Z*3],Y=Q[Z*3+1],q=Q[K*3],H=Q[K*3+1];return[new o(X,W),new o(U,Y),new o(q,H)]},generateSideWallUV:function(J,Q,$,Z,K,X){let W=Q[$*3],U=Q[$*3+1],Y=Q[$*3+2],q=Q[Z*3],H=Q[Z*3+1],N=Q[Z*3+2],G=Q[K*3],D=Q[K*3+1],V=Q[K*3+2],M=Q[X*3],k=Q[X*3+1],E=Q[X*3+2];if(Math.abs(U-H)<Math.abs(W-q))return[new o(W,1-Y),new o(q,1-N),new o(G,1-V),new o(M,1-E)];else return[new o(U,1-Y),new o(H,1-N),new o(D,1-V),new o(k,1-E)]}};function $1(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let X=J[Z];$.shapes.push(X.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class p9 extends jJ{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,K,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new p9(J.radius,J.detail)}}class u6 extends h8{constructor(J=[new o(0,-0.5),new o(0.5,0),new o(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=J8(Z,0,Math.PI*2);let K=[],X=[],W=[],U=[],Y=[],q=1/Q,H=new w,N=new o,G=new w,D=new w,V=new w,M=0,k=0;for(let E=0;E<=J.length-1;E++)switch(E){case 0:M=J[E+1].x-J[E].x,k=J[E+1].y-J[E].y,G.x=k*1,G.y=-M,G.z=k*0,V.copy(G),G.normalize(),U.push(G.x,G.y,G.z);break;case J.length-1:V.normalize(),U.push(V.x,V.y,V.z);break;default:M=J[E+1].x-J[E].x,k=J[E+1].y-J[E].y,G.x=k*1,G.y=-M,G.z=k*0,D.copy(G),G.x+=V.x,G.y+=V.y,G.z+=V.z,G.normalize(),U.push(G.x,G.y,G.z),V.copy(D)}for(let E=0;E<=Q;E++){let P=$+E*q*Z,B=Math.sin(P),A=Math.cos(P);for(let I=0;I<=J.length-1;I++){H.x=J[I].x*B,H.y=J[I].y,H.z=J[I].x*A,X.push(H.x,H.y,H.z),N.x=E/Q,N.y=I/(J.length-1),W.push(N.x,N.y);let O=U[3*I+0]*B,F=U[3*I+1],R=U[3*I+0]*A;Y.push(O,F,R)}}for(let E=0;E<Q;E++)for(let P=0;P<J.length-1;P++){let B=P+E*J.length,A=B,I=B+J.length,O=B+J.length+1,F=B+1;K.push(A,I,F),K.push(O,F,I)}this.setIndex(K),this.setAttribute("position",new D8(X,3)),this.setAttribute("uv",new D8(W,2)),this.setAttribute("normal",new D8(Y,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u6(J.points,J.segments,J.phiStart,J.phiLength)}}class K6 extends jJ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new K6(J.radius,J.detail)}}class m9 extends h8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,X=Q/2,W=Math.floor($),U=Math.floor(Z),Y=W+1,q=U+1,H=J/W,N=Q/U,G=[],D=[],V=[],M=[];for(let k=0;k<q;k++){let E=k*N-X;for(let P=0;P<Y;P++){let B=P*H-K;D.push(B,-E,0),V.push(0,0,1),M.push(P/W),M.push(1-k/U)}}for(let k=0;k<U;k++)for(let E=0;E<W;E++){let P=E+Y*k,B=E+Y*(k+1),A=E+1+Y*(k+1),I=E+1+Y*k;G.push(P,B,I),G.push(B,A,I)}this.setIndex(G),this.setAttribute("position",new D8(D,3)),this.setAttribute("normal",new D8(V,3)),this.setAttribute("uv",new D8(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new m9(J.width,J.height,J.widthSegments,J.heightSegments)}}class X6 extends h8{constructor(J=0.5,Q=1,$=32,Z=1,K=0,X=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:X},$=Math.max(3,$),Z=Math.max(1,Z);let W=[],U=[],Y=[],q=[],H=J,N=(Q-J)/Z,G=new w,D=new o;for(let V=0;V<=Z;V++){for(let M=0;M<=$;M++){let k=K+M/$*X;G.x=H*Math.cos(k),G.y=H*Math.sin(k),U.push(G.x,G.y,G.z),Y.push(0,0,1),D.x=(G.x/Q+1)/2,D.y=(G.y/Q+1)/2,q.push(D.x,D.y)}H+=N}for(let V=0;V<Z;V++){let M=V*($+1);for(let k=0;k<$;k++){let E=k+M,P=E,B=E+$+1,A=E+$+2,I=E+1;W.push(P,B,I),W.push(B,A,I)}}this.setIndex(W),this.setAttribute("position",new D8(U,3)),this.setAttribute("normal",new D8(Y,3)),this.setAttribute("uv",new D8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X6(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class Q7 extends h8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,X=0,W=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:X,thetaLength:W},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let U=Math.min(X+W,Math.PI),Y=0,q=[],H=new w,N=new w,G=[],D=[],V=[],M=[];for(let k=0;k<=$;k++){let E=[],P=k/$,B=X+P*W,A=J*Math.cos(B),I=Math.sqrt(J*J-A*A),O=0;if(k===0&&X===0)O=0.5/Q;else if(k===$&&U===Math.PI)O=-0.5/Q;for(let F=0;F<=Q;F++){let R=F/Q,_=Z+R*K;H.x=-I*Math.cos(_),H.y=A,H.z=I*Math.sin(_),D.push(H.x,H.y,H.z),N.copy(H).normalize(),V.push(N.x,N.y,N.z),M.push(R+O,1-P),E.push(Y++)}q.push(E)}for(let k=0;k<$;k++)for(let E=0;E<Q;E++){let P=q[k][E+1],B=q[k][E],A=q[k+1][E],I=q[k+1][E+1];if(k!==0||X>0)G.push(P,B,I);if(k!==$-1||U<Math.PI)G.push(B,A,I)}this.setIndex(G),this.setAttribute("position",new D8(D,3)),this.setAttribute("normal",new D8(V,3)),this.setAttribute("uv",new D8(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class u9 extends h8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,X=0,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:X,thetaLength:W},$=Math.floor($),Z=Math.floor(Z);let U=[],Y=[],q=[],H=[],N=new w,G=new w,D=new w;for(let V=0;V<=$;V++){let M=X+V/$*W;for(let k=0;k<=Z;k++){let E=k/Z*K;G.x=(J+Q*Math.cos(M))*Math.cos(E),G.y=(J+Q*Math.cos(M))*Math.sin(E),G.z=Q*Math.sin(M),Y.push(G.x,G.y,G.z),N.x=J*Math.cos(E),N.y=J*Math.sin(E),D.subVectors(G,N).normalize(),q.push(D.x,D.y,D.z),H.push(k/Z),H.push(V/$)}}for(let V=1;V<=$;V++)for(let M=1;M<=Z;M++){let k=(Z+1)*V+M-1,E=(Z+1)*(V-1)+M-1,P=(Z+1)*(V-1)+M,B=(Z+1)*V+M;U.push(k,E,B),U.push(E,P,B)}this.setIndex(U),this.setAttribute("position",new D8(Y,3)),this.setAttribute("normal",new D8(q,3)),this.setAttribute("uv",new D8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function W6(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(eX(K))if(K.isRenderTargetTexture)n0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(eX(K[0])){let X=[];for(let W=0,U=K.length;W<U;W++)X[W]=K[W].clone();Q[$][Z]=X}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function Y9(J){let Q={};for(let $=0;$<J.length;$++){let Z=W6(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function eX(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function Z1(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function LK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return H8.workingColorSpace}var F5={clone:W6,merge:Y9},K1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class L7 extends J7{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K1,this.fragmentShader=X1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=W6(J.uniforms),this.uniformsGroups=Z1(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let X=this.uniforms[Z].value;if(X&&X.isTexture)Q.uniforms[Z]={type:"t",value:X.toJSON(J).uuid};else if(X&&X.isColor)Q.uniforms[Z]={type:"c",value:X.getHex()};else if(X&&X.isVector2)Q.uniforms[Z]={type:"v2",value:X.toArray()};else if(X&&X.isVector3)Q.uniforms[Z]={type:"v3",value:X.toArray()};else if(X&&X.isVector4)Q.uniforms[Z]={type:"v4",value:X.toArray()};else if(X&&X.isMatrix3)Q.uniforms[Z]={type:"m3",value:X.toArray()};else if(X&&X.isMatrix4)Q.uniforms[Z]={type:"m4",value:X.toArray()};else Q.uniforms[Z]={value:X}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new a0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new o().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new w().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new S8().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new t0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new z8().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class zK extends L7{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class X0 extends J7{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new a0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new a0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new a8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class tQ extends J7{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new a0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new a0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new a8,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class MK extends J7{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class BK extends J7{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function _6(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function MQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class U6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let X;Q:{Z:if(!(J<Z)){for(let W=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===W)break;if(K=Z,Z=Q[++$],J<Z)break J}X=Q.length;break Q}if(!(J>=K)){let W=Q[1];if(J<W)$=2,K=W;for(let U=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===U)break;if(Z=K,K=Q[--$-1],J>=K)break J}X=$,$=0;break Q}break $}while($<X){let W=$+X>>>1;if(J<Q[W])X=W;else $=W+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let X=0;X!==Z;++X)Q[X]=$[K+X];return Q}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class AK extends U6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,X=J+1,W=Z[K],U=Z[X];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,W=2*Q-$;break;case 2402:K=Z.length-2,W=Q+Z[K]-Z[K+1];break;default:K=J,W=$}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:X=J,U=2*$-Q;break;case 2402:X=1,U=$+Z[1]-Z[0];break;default:X=J-1,U=Q}let Y=($-Q)*0.5,q=this.valueSize;this._weightPrev=Y/(Q-W),this._weightNext=Y/(U-$),this._offsetPrev=K*q,this._offsetNext=X*q}interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,U=J*W,Y=U-W,q=this._offsetPrev,H=this._offsetNext,N=this._weightPrev,G=this._weightNext,D=($-Q)/(Z-Q),V=D*D,M=V*D,k=-N*M+2*N*V-N*D,E=(1+N)*M+(-1.5-2*N)*V+(-0.5+N)*D+1,P=(-1-G)*M+(1.5+G)*V+0.5*D,B=G*M-G*V;for(let A=0;A!==W;++A)K[A]=k*X[q+A]+E*X[Y+A]+P*X[U+A]+B*X[H+A];return K}}class PK extends U6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,U=J*W,Y=U-W,q=($-Q)/(Z-Q),H=1-q;for(let N=0;N!==W;++N)K[N]=X[Y+N]*H+X[U+N]*q;return K}}class CK extends U6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class _K extends U6{interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,U=J*W,Y=U-W,q=this.inTangents,H=this.outTangents;if(!q||!H){let D=($-Q)/(Z-Q),V=1-D;for(let M=0;M!==W;++M)K[M]=X[Y+M]*V+X[U+M]*D;return K}let N=W*2,G=J-1;for(let D=0;D!==W;++D){let V=X[Y+D],M=X[U+D],k=G*N+D*2,E=H[k],P=H[k+1],B=J*N+D*2,A=q[B],I=q[B+1],O=U1($,Q,E,A,Z);K[D]=E5(O,V,P,I,M)}return K}}function E5(J,Q,$,Z,K){let X=1-J;return X*X*X*Q+3*X*X*J*$+3*X*J*J*Z+J*J*J*K}function W1(J,Q,$,Z,K){let X=1-J;return 3*X*X*($-Q)+6*X*J*(Z-$)+3*J*J*(K-Z)}function U1(J,Q,$,Z,K){let X=(J-Q)/(K-Q);for(let W=0;W<8;W++){let U=E5(X,Q,$,Z,K)-J;if(Math.abs(U)<0.0000000001)break;let Y=W1(X,Q,$,Z,K);if(Math.abs(Y)<0.0000000001)break;X=Math.max(0,Math.min(1,X-U/Y))}return X}class T9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=_6(Q,this.TimeBufferType),this.values=_6($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:_6(J.times,Array),values:_6(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(MQ(J.settings))$.settings={inTangents:_6(J.settings.inTangents,Array),outTangents:_6(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new CK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new PK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new AK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new _K(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return n0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(MQ(this.settings))JW(this.settings.inTangents,J),JW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(MQ(this.settings))QW(this.settings.inTangents,J),QW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,X=Z-1;while(K!==Z&&$[K]<J)++K;while(X!==-1&&$[X]>Q)--X;if(++X,K!==0||X!==Z){if(K>=X)X=Math.max(X,1),K=X-1;let W=this.getValueSize();this.times=$.slice(K,X),this.values=this.values.slice(K*W,X*W)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)l0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)l0("KeyframeTrack: Track is empty.",this),J=!1;let X=null;for(let W=0;W!==K;W++){let U=$[W];if(typeof U==="number"&&isNaN(U)){l0("KeyframeTrack: Time is not a valid number.",this,W,U),J=!1;break}if(X!==null&&X>U){l0("KeyframeTrack: Out of order keys.",this,W,U,X),J=!1;break}X=U}if(Z!==void 0){if(oU(Z))for(let W=0,U=Z.length;W!==U;++W){let Y=Z[W];if(isNaN(Y)){l0("KeyframeTrack: Value is not a valid number.",this,W,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,X=1;for(let W=1;W<K;++W){let U=!1,Y=J[W],q=J[W+1];if(Y!==q&&(W!==1||Y!==J[0]))if(!Z){let H=W*$,N=H-$,G=H+$;for(let D=0;D!==$;++D){let V=Q[H+D];if(V!==Q[N+D]||V!==Q[G+D]){U=!0;break}}}else U=!0;if(U){if(W!==X){J[X]=J[W];let H=W*$,N=X*$;for(let G=0;G!==$;++G)Q[N+G]=Q[H+G]}++X}}if(K>0){J[X]=J[K];for(let W=K*$,U=X*$,Y=0;Y!==$;++Y)Q[U+Y]=Q[W+Y];++X}if(X!==J.length)this.times=J.slice(0,X),this.values=Q.slice(0,X*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,MQ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function JW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function QW(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}T9.prototype.ValueTypeName="";T9.prototype.TimeBufferType=Float32Array;T9.prototype.ValueBufferType=Float32Array;T9.prototype.DefaultInterpolation=2301;class Y6 extends T9{constructor(J,Q,$){super(J,Q,$)}}Y6.prototype.ValueTypeName="bool";Y6.prototype.ValueBufferType=Array;Y6.prototype.DefaultInterpolation=2300;Y6.prototype.InterpolantFactoryMethodLinear=void 0;Y6.prototype.InterpolantFactoryMethodSmooth=void 0;class IK extends T9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}IK.prototype.ValueTypeName="color";class wK extends T9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}wK.prototype.ValueTypeName="number";class TK extends U6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,U=($-Q)/(Z-Q),Y=J*W;for(let q=Y+W;Y!==q;Y+=4)_9.slerpFlat(K,0,X,Y-W,X,Y,U);return K}}class eQ extends T9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new TK(this.times,this.values,this.getValueSize(),J)}}eQ.prototype.ValueTypeName="quaternion";eQ.prototype.InterpolantFactoryMethodSmooth=void 0;class q6 extends T9{constructor(J,Q,$){super(J,Q,$)}}q6.prototype.ValueTypeName="string";q6.prototype.ValueBufferType=Array;q6.prototype.DefaultInterpolation=2300;q6.prototype.InterpolantFactoryMethodLinear=void 0;q6.prototype.InterpolantFactoryMethodSmooth=void 0;class SK extends T9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}SK.prototype.ValueTypeName="vector";class jK{constructor(J,Q,$){let Z=this,K=!1,X=0,W=0,U=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(q){if(W++,K===!1){if(Z.onStart!==void 0)Z.onStart(q,X,W)}K=!0},this.itemEnd=function(q){if(X++,Z.onProgress!==void 0)Z.onProgress(q,X,W);if(X===W){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(q){if(Z.onError!==void 0)Z.onError(q)},this.resolveURL=function(q){if(q=q.normalize("NFC"),U)return U(q);return q},this.setURLModifier=function(q){return U=q,this},this.addHandler=function(q,H){return Y.push(q,H),this},this.removeHandler=function(q){let H=Y.indexOf(q);if(H!==-1)Y.splice(H,2);return this},this.getHandler=function(q){for(let H=0,N=Y.length;H<N;H+=2){let G=Y[H],D=Y[H+1];if(G.global)G.lastIndex=0;if(G.test(q))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var D5=new jK;class vK{constructor(J){if(this.manager=J!==void 0?J:D5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}vK.DEFAULT_MATERIAL_NAME="__DEFAULT";class fJ extends r8{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new a0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class J$ extends fJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(r8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new a0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var e$=new z8,$W=new w,ZW=new w;class Q${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new o(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new z8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new o7,this._frameExtents=new o(1,1),this._viewportCount=1,this._viewports=[new S8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;$W.setFromMatrixPosition(J.matrixWorld),Q.position.copy($W),ZW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(ZW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){e$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(e$,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,X=Z?Z.z/K.x:1,W=Z?Z.w/K.y:1,U=Z?Z.x/K.x:0,Y=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*X,0,0,0.5*X+U,0,0.5*W,0,0.5*W+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*X,0,0,0.5*X+U,0,0.5*W,0,0.5*W+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(e$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var BQ=new w,AQ=new _9,s9=new w;class $$ extends r8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new z8,this.projectionMatrix=new z8,this.projectionMatrixInverse=new z8,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(BQ,AQ,s9),s9.x===1&&s9.y===1&&s9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(BQ,AQ,s9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(BQ,AQ,s9),s9.x===1&&s9.y===1&&s9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(BQ,AQ,s9.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var _7=new w,KW=new o,XW=new o;class G9 extends $${constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=j6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(YJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return j6*2*Math.atan(Math.tan(YJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){_7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(_7.x,_7.y).multiplyScalar(-J/_7.z),_7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(_7.x,_7.y).multiplyScalar(-J/_7.z)}getViewSize(J,Q){return this.getViewBounds(J,KW,XW),Q.subVectors(XW,KW)}setViewOffset(J,Q,$,Z,K,X){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(YJ*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,X=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:Y}=X;K+=X.offsetX*Z/U,Q-=X.offsetY*$/Y,Z*=X.width/U,$*=X.height/Y}let W=this.filmOffset;if(W!==0)K+=J*W/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class k5 extends Q${constructor(){super(new G9(90,1,0.5,500));this.isPointLightShadow=!0}}class b7 extends fJ{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new k5}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class Z$ extends $${constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,X=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=X,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,X){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,X=$+J,W=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=Y*this.view.offsetX,X=K+Y*this.view.width,W-=q*this.view.offsetY,U=W-q*this.view.height}this.projectionMatrix.makeOrthographic(K,X,W,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class V5 extends Q${constructor(){super(new Z$(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class yJ extends fJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(r8.DEFAULT_UP),this.updateMatrix(),this.target=new r8,this.shadow=new V5}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var I6=-90,w6=1;class bJ extends r8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new G9(I6,w6,J,Q);Z.layers=this.layers,this.add(Z);let K=new G9(I6,w6,J,Q);K.layers=this.layers,this.add(K);let X=new G9(I6,w6,J,Q);X.layers=this.layers,this.add(X);let W=new G9(I6,w6,J,Q);W.layers=this.layers,this.add(W);let U=new G9(I6,w6,J,Q);U.layers=this.layers,this.add(U);let Y=new G9(I6,w6,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,X,W,U]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),X.up.set(0,0,1),X.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),X.up.set(0,0,-1),X.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,X,W,U,Y,q]=this.children,H=J.getRenderTarget(),N=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,2,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,3,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,4,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,Z),M&&J.autoClear===!1)J.clearDepth();J.render(Q,q),J.setRenderTarget(H,N,G),J.xr.enabled=D,$.texture.needsPMREMUpdate=!0}}class fK extends G9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var yK="\\[\\]\\.:\\/",Y1=new RegExp("["+yK+"]","g"),bK="[^"+yK+"]",q1="[^"+yK.replace("\\.","")+"]",H1=/((?:WC+[\/:])*)/.source.replace("WC",bK),G1=/(WCOD+)?/.source.replace("WCOD",q1),N1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bK),F1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bK),E1=new RegExp("^"+H1+G1+N1+F1+"$"),D1=["material","materials","bones","map"],PQ=["__proto__","constructor","prototype"];class R5{constructor(J,Q,$){let Z=$||A8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class A8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||A8.parseTrackName(Q),this.node=A8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new A8(J,Q,$);else return new A8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(Y1,"")}static parseTrackName(J){let Q=E1.exec(J);if(Q===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(D1.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let X=0;X<K.length;X++){let W=K[X];if(W.name===Q||W.uuid===Q)return W;let U=$(W.children);if(U)return U}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=A8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){n0("PropertyBinding: No target node found for track: "+this.path+".");return}if(PQ.includes($)||PQ.includes(Q.objectIndex)||PQ.includes(Z)||PQ.includes(K)){l0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){l0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){l0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){l0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===Y){Y=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){l0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){l0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){l0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){l0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let X=J[Z];if(X===void 0){let Y=Q.nodeName;l0("PropertyBinding: Trying to update property for track: "+Y+"."+Z+" but it wasn't found.",J);return}let W=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)W=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)W=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){l0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){l0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(X[K]===void 0){l0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}U=this.BindingType.ArrayElement,this.resolvedProperty=X,this.propertyIndex=K}else if(X.fromArray!==void 0&&X.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=X;else if(Array.isArray(X))U=this.BindingType.EntireArray,this.resolvedProperty=X;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}A8.Composite=R5;A8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};A8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};A8.prototype.GetterByBindingType=[A8.prototype._getValue_direct,A8.prototype._getValue_array,A8.prototype._getValue_arrayElement,A8.prototype._getValue_toArray];A8.prototype.SetterByBindingTypeAndVersioning=[[A8.prototype._setValue_direct,A8.prototype._setValue_direct_setNeedsUpdate,A8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[A8.prototype._setValue_array,A8.prototype._setValue_array_setNeedsUpdate,A8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[A8.prototype._setValue_arrayElement,A8.prototype._setValue_arrayElement_setNeedsUpdate,A8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[A8.prototype._setValue_fromArray,A8.prototype._setValue_fromArray_setNeedsUpdate,A8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XE=new Float32Array(1);var WW=new z8;class K${constructor(J,Q,$=0,Z=1/0){this.ray=new Z6(J,Q),this.near=$,this.far=Z,this.camera=null,this.layers=new _J,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else l0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return WW.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(WW),this}intersectObject(J,Q=!0,$=[]){return KZ(J,this,$,Q),$.sort(UW),$}intersectObjects(J,Q=!0,$=[]){for(let Z=0,K=J.length;Z<K;Z++)KZ(J[Z],this,$,Q);return $.sort(UW),$}}function UW(J,Q){return J.distance-Q.distance}function KZ(J,Q,$,Z){let K=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)K=!1}if(K===!0&&Z===!0){let X=J.children;for(let W=0,U=X.length;W<U;W++)KZ(X[W],Q,$,!0)}}class X${constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,n0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class hJ{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=J8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(J8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class O5{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}class W$ extends e9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function hK(J,Q,$,Z){let K=k1(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function k1(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)n0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function m5(){let J=null,Q=!1,$=null,Z=null;function K(X,W){Z=J.requestAnimationFrame(K),$(X,W)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(X){$=X},setContext:function(X){J=X}}}function V1(J){let Q=new WeakMap;function $(Y,q){let{array:H,usage:N}=Y,G=H.byteLength,D=J.createBuffer();J.bindBuffer(q,D),J.bufferData(q,H,N),Y.onUploadCallback();let V;if(H instanceof Float32Array)V=J.FLOAT;else if(typeof Float16Array!=="undefined"&&H instanceof Float16Array)V=J.HALF_FLOAT;else if(H instanceof Uint16Array)V=J.UNSIGNED_SHORT;else if(H instanceof Int16Array)V=J.SHORT;else if(H instanceof Uint32Array)V=J.UNSIGNED_INT;else if(H instanceof Int32Array)V=J.INT;else if(H instanceof Int8Array)V=J.BYTE;else if(H instanceof Uint8Array)V=J.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)V=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:D,type:V,bytesPerElement:H.BYTES_PER_ELEMENT,version:Y.version,size:G}}function Z(Y,q,H){let{array:N,updateRanges:G}=q;if(J.bindBuffer(H,Y),G.length===0)J.bufferSubData(H,0,N);else{G.sort(K);let D=0;for(let V=1;V<G.length;V++){let M=G[D],k=G[V];if(k.start<=M.start+M.count+1)M.count=Math.max(M.count,k.start+k.count-M.start);else++D,G[D]=k}G.length=D+1;for(let V=0,M=G.length;V<M;V++){let k=G[V];J.bufferSubData(H,k.start*N.BYTES_PER_ELEMENT,N,k.start,k.count)}q.clearUpdateRanges()}q.onUploadCallback()}function K(Y,q){return Y.start-q.start}function X(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let q=Q.get(Y);if(q)J.deleteBuffer(q.buffer),Q.delete(Y)}function U(Y,q){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let N=Q.get(Y);if(!N||N.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let H=Q.get(Y);if(H===void 0)Q.set(Y,$(Y,q));else if(H.version<Y.version){if(H.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(H.buffer,Y,q),H.version=Y.version}}return{get:X,remove:W,update:U}}var R1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O1=`#ifdef USE_ALPHAHASH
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
#endif`,L1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A1=`#ifdef USE_AOMAP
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
#endif`,P1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C1=`#ifdef USE_BATCHING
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
#endif`,_1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S1=`#ifdef USE_IRIDESCENCE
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
#endif`,j1=`#ifdef USE_BUMPMAP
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,u1=`vec3 transformedNormal = objectNormal;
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
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,Jq=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qq=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$q=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zq=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kq=`#ifdef USE_GRADIENTMAP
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
}`,Xq=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wq=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yq=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qq=`#ifdef USE_ANISOTROPY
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
#endif`,Hq=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nq=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eq=`PhysicalMaterial material;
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
#endif`,Dq=`uniform sampler2D dfgLUT;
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
}`,kq=`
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
#endif`,Vq=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rq=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oq=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lq=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zq=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mq=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bq=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Aq=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pq=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cq=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_q=`#if defined( USE_POINTS_UV )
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
#endif`,Iq=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wq=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tq=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sq=`#if defined( USE_MORPHCOLORS )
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
#endif`,jq=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vq=`#ifdef USE_MORPHTARGETS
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
#endif`,fq=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yq=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bq=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hq=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xq=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gq=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pq=`#ifdef USE_NORMALMAP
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
#endif`,mq=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uq=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dq=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lq=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cq=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nq=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sq=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iq=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oq=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aq=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rq=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tq=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eq=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$H=`float getShadowMask() {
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
}`,ZH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KH=`#ifdef USE_SKINNING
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
#endif`,XH=`#ifdef USE_SKINNING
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
#endif`,UH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GH=`#ifdef USE_TRANSMISSION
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
#endif`,NH=`#ifdef USE_TRANSMISSION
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
#endif`,FH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,RH=`uniform sampler2D t2D;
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
}`,OH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LH=`uniform float backgroundBlurriness;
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
}`,zH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BH=`#include <common>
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
}`,AH=`#if DEPTH_PACKING == 3200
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
}`,_H=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IH=`uniform sampler2D tEquirect;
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
}`,TH=`uniform vec3 diffuse;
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
}`,SH=`#include <common>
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
}`,jH=`uniform vec3 diffuse;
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
}`,vH=`#define LAMBERT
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
}`,fH=`#define LAMBERT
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
}`,yH=`#define MATCAP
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
}`,bH=`#define MATCAP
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
}`,xH=`#define NORMAL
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
}`,gH=`#define PHONG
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
}`,pH=`#define PHONG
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
}`,mH=`#define STANDARD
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
}`,uH=`#define STANDARD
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
}`,dH=`#define TOON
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
}`,lH=`#define TOON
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
}`,cH=`uniform float size;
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
}`,nH=`uniform vec3 diffuse;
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
}`,sH=`#include <common>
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
}`,iH=`uniform vec3 color;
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
}`,oH=`uniform float rotation;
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
}`,aH=`uniform vec3 diffuse;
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
}`,K8={alphahash_fragment:R1,alphahash_pars_fragment:O1,alphamap_fragment:L1,alphamap_pars_fragment:z1,alphatest_fragment:M1,alphatest_pars_fragment:B1,aomap_fragment:A1,aomap_pars_fragment:P1,batching_pars_vertex:C1,batching_vertex:_1,begin_vertex:I1,beginnormal_vertex:w1,bsdfs:T1,iridescence_fragment:S1,bumpmap_pars_fragment:j1,clipping_planes_fragment:v1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:y1,clipping_planes_vertex:b1,color_fragment:h1,color_pars_fragment:x1,color_pars_vertex:g1,color_vertex:p1,common:m1,defaultnormal_vertex:u1,displacementmap_pars_vertex:d1,displacementmap_vertex:l1,emissivemap_fragment:c1,emissivemap_pars_fragment:n1,colorspace_fragment:s1,colorspace_pars_fragment:i1,envmap_fragment:o1,envmap_common_pars_fragment:a1,envmap_pars_fragment:r1,envmap_pars_vertex:t1,envmap_physical_pars_fragment:qq,envmap_vertex:e1,fog_vertex:Jq,fog_pars_vertex:Qq,fog_fragment:$q,fog_pars_fragment:Zq,gradientmap_pars_fragment:Kq,lightmap_pars_fragment:Xq,lights_lambert_fragment:Wq,lights_lambert_pars_fragment:Uq,lights_pars_begin:Yq,lights_toon_fragment:Hq,lights_toon_pars_fragment:Gq,lights_phong_fragment:Nq,lights_phong_pars_fragment:Fq,lights_physical_fragment:Eq,lights_physical_pars_fragment:Dq,lights_fragment_begin:kq,lights_fragment_maps:Vq,lights_fragment_end:Rq,lightprobes_pars_fragment:Oq,logdepthbuf_fragment:Lq,logdepthbuf_pars_fragment:zq,logdepthbuf_pars_vertex:Mq,logdepthbuf_vertex:Bq,map_fragment:Aq,map_pars_fragment:Pq,map_particle_fragment:Cq,map_particle_pars_fragment:_q,metalnessmap_fragment:Iq,metalnessmap_pars_fragment:wq,morphinstance_vertex:Tq,morphcolor_vertex:Sq,morphnormal_vertex:jq,morphtarget_pars_vertex:vq,morphtarget_vertex:fq,normal_fragment_begin:yq,normal_fragment_maps:bq,normal_pars_fragment:hq,normal_pars_vertex:xq,normal_vertex:gq,normalmap_pars_fragment:pq,clearcoat_normal_fragment_begin:mq,clearcoat_normal_fragment_maps:uq,clearcoat_pars_fragment:dq,iridescence_pars_fragment:lq,opaque_fragment:cq,packing:nq,premultiplied_alpha_fragment:sq,project_vertex:iq,dithering_fragment:oq,dithering_pars_fragment:aq,roughnessmap_fragment:rq,roughnessmap_pars_fragment:tq,shadowmap_pars_fragment:eq,shadowmap_pars_vertex:JH,shadowmap_vertex:QH,shadowmask_pars_fragment:$H,skinbase_vertex:ZH,skinning_pars_vertex:KH,skinning_vertex:XH,skinnormal_vertex:WH,specularmap_fragment:UH,specularmap_pars_fragment:YH,tonemapping_fragment:qH,tonemapping_pars_fragment:HH,transmission_fragment:GH,transmission_pars_fragment:NH,uv_pars_fragment:FH,uv_pars_vertex:EH,uv_vertex:DH,worldpos_vertex:kH,background_vert:VH,background_frag:RH,backgroundCube_vert:OH,backgroundCube_frag:LH,cube_vert:zH,cube_frag:MH,depth_vert:BH,depth_frag:AH,distance_vert:PH,distance_frag:CH,equirect_vert:_H,equirect_frag:IH,linedashed_vert:wH,linedashed_frag:TH,meshbasic_vert:SH,meshbasic_frag:jH,meshlambert_vert:vH,meshlambert_frag:fH,meshmatcap_vert:yH,meshmatcap_frag:bH,meshnormal_vert:hH,meshnormal_frag:xH,meshphong_vert:gH,meshphong_frag:pH,meshphysical_vert:mH,meshphysical_frag:uH,meshtoon_vert:dH,meshtoon_frag:lH,points_vert:cH,points_frag:nH,shadow_vert:sH,shadow_frag:iH,sprite_vert:oH,sprite_frag:aH};class H$ extends I9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new cQ(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new P8(5,5,5),K=new L7({name:"CubemapFromEquirect",uniforms:W6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:U9,blending:r7});K.uniforms.tEquirect.value=Q;let X=new Z0(Z,K),W=Q.minFilter;if(Q.minFilter===x6)Q.minFilter=C9;return new bJ(1,10,this).update(J,X),Q.minFilter=W,X.geometry.dispose(),X.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let X=0;X<6;X++)J.setRenderTarget(this,X),J.clear(Q,$,Z);J.setRenderTarget(K)}}class mK{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new bJ(1,10,null),this._boxMesh=new Z0(new P8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===t7||J.mapping===T7){if(this._cubemapMaterial===null)this._cubemapMaterial=z5(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=L5(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let X=J.width>>Q;J.viewport.set(0,0,X,X),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=z5(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=L5(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function q$(J,Q,$){return new H$(J,{minFilter:x6,generateMipmaps:Q,type:t9,colorSpace:eZ,depthBuffer:$})}function l6(J,Q,$){return new L7({name:J,uniforms:Q,vertexShader:K8.cube_vert,fragmentShader:$,side:U9,blending:r7,depthTest:!1,depthWrite:!1})}function L5(J){return l6(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function z5(J){return l6(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rH=256,M5=256,tH=512;class u5{constructor(J){this._cubeMapGenerator=new mK(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,X=Math.min(Math.max(PJ(6/K),16),rH),W=Math.min(2*X,M5),U=2/W,Y=2/X,q=Math.max(Math.sqrt(Math.max(K*K-Y*Y/3-U*U/6,0)),0.25*Y);if($!==null&&$.width!==X)$.dispose(),$=null;if($===null)$=q$(X,!1,!1),$.texture.minFilter=C9;let H=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=eH();let N=this._blurMaterial.uniforms;return N.envMap.value=H.texture,N.falloff.value=-0.5/(q*q),N.level.value=Math.log2(H.width/W),N.sourceSize.value=W,N.radius.value=X>16?Math.ceil(4*q/U):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===t7||J.mapping===T7?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(PJ(Z),M5),tH);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=q$(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function eH(){return l6("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var z0={common:{diffuse:{value:new a0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new t0},alphaMap:{value:null},alphaMapTransform:{value:new t0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new t0}},envmap:{envMap:{value:null},envMapRotation:{value:new t0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new t0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new t0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new t0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new t0},normalScale:{value:new o(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new t0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new t0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new t0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new t0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new a0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new a0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new t0},alphaTest:{value:0},uvTransform:{value:new t0}},sprite:{diffuse:{value:new a0(16777215)},opacity:{value:1},center:{value:new o(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new t0},alphaMap:{value:null},alphaMapTransform:{value:new t0},alphaTest:{value:0}}},Z7={basic:{uniforms:Y9([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.fog]),vertexShader:K8.meshbasic_vert,fragmentShader:K8.meshbasic_frag},lambert:{uniforms:Y9([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,z0.lights,{emissive:{value:new a0(0)},envMapIntensity:{value:1}}]),vertexShader:K8.meshlambert_vert,fragmentShader:K8.meshlambert_frag},phong:{uniforms:Y9([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,z0.lights,{emissive:{value:new a0(0)},specular:{value:new a0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K8.meshphong_vert,fragmentShader:K8.meshphong_frag},standard:{uniforms:Y9([z0.common,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.roughnessmap,z0.metalnessmap,z0.fog,z0.lights,{emissive:{value:new a0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K8.meshphysical_vert,fragmentShader:K8.meshphysical_frag},toon:{uniforms:Y9([z0.common,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.gradientmap,z0.fog,z0.lights,{emissive:{value:new a0(0)}}]),vertexShader:K8.meshtoon_vert,fragmentShader:K8.meshtoon_frag},matcap:{uniforms:Y9([z0.common,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,{matcap:{value:null}}]),vertexShader:K8.meshmatcap_vert,fragmentShader:K8.meshmatcap_frag},points:{uniforms:Y9([z0.points,z0.fog]),vertexShader:K8.points_vert,fragmentShader:K8.points_frag},dashed:{uniforms:Y9([z0.common,z0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K8.linedashed_vert,fragmentShader:K8.linedashed_frag},depth:{uniforms:Y9([z0.common,z0.displacementmap]),vertexShader:K8.depth_vert,fragmentShader:K8.depth_frag},normal:{uniforms:Y9([z0.common,z0.bumpmap,z0.normalmap,z0.displacementmap,{opacity:{value:1}}]),vertexShader:K8.meshnormal_vert,fragmentShader:K8.meshnormal_frag},sprite:{uniforms:Y9([z0.sprite,z0.fog]),vertexShader:K8.sprite_vert,fragmentShader:K8.sprite_frag},background:{uniforms:{uvTransform:{value:new t0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K8.background_vert,fragmentShader:K8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new t0}},vertexShader:K8.backgroundCube_vert,fragmentShader:K8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K8.cube_vert,fragmentShader:K8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K8.equirect_vert,fragmentShader:K8.equirect_frag},distance:{uniforms:Y9([z0.common,z0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:K8.distance_vert,fragmentShader:K8.distance_frag},shadow:{uniforms:Y9([z0.lights,z0.fog,{color:{value:new a0(0)},opacity:{value:1}}]),vertexShader:K8.shadow_vert,fragmentShader:K8.shadow_frag}};Z7.physical={uniforms:Y9([Z7.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new t0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new t0},clearcoatNormalScale:{value:new o(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new t0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new t0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new t0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new t0},sheen:{value:0},sheenColor:{value:new a0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new t0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new t0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new t0},transmissionSamplerSize:{value:new o},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new t0},attenuationDistance:{value:0},attenuationColor:{value:new a0(0)},specularColor:{value:new a0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new t0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new t0},anisotropyVector:{value:new o},anisotropyMap:{value:null},anisotropyMapTransform:{value:new t0}}]),vertexShader:K8.meshphysical_vert,fragmentShader:K8.meshphysical_frag};var U$={r:0,b:0,g:0},JG=new z8,d5=new t0;d5.set(-1,0,0,0,1,0,0,0,1);function QG(J,Q,$,Z,K,X){let W=new a0(0),U=K===!0?0:1,Y,q,H=null,N=0,G=null,D=new WeakMap,V=null;function M(I){let O=I.isScene===!0?I.background:null;if(O&&O.isTexture){let F=O.mapping;if((F===t7||F===T7||F===zJ||F===MJ)&&I.backgroundBlurriness>0&&O.isPMREMTexture===!1)O=k(I);else O=Q.get(O)}return O}function k(I){let O=I.background,F=D.get(I);if(F===void 0)F={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){F.texture.removeEventListener("dispose",F.onTextureDispose),F.texture=null,F.renderTarget.dispose(),F.renderTarget=null}},D.set(I,F);let R=I.backgroundBlurriness;if(F.texture!==O||F.version!==O.pmremVersion||F.blurriness!==R){let _=O.image;if(!(_&&(O.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;if(V===null)V=new u5(J);if(F.renderTarget=V.fromTexture(O,R,F.renderTarget),F.texture!==O){if(F.texture!==null)F.texture.removeEventListener("dispose",F.onTextureDispose);O.addEventListener("dispose",F.onTextureDispose),F.texture=O}F.version=O.pmremVersion,F.blurriness=R}return F.renderTarget.texture}function E(I){let O=!1,F=M(I);if(F===null)B(W,U);else if(F&&F.isColor)B(F,1),O=!0;let R=J.xr.getEnvironmentBlendMode();if(R==="additive")$.buffers.color.setClear(0,0,0,1,X);else if(R==="alpha-blend")$.buffers.color.setClear(0,0,0,0,X);if(J.autoClear||O)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function P(I,O){let F=M(O);if(F&&F.isCubeTexture){if(q===void 0)q=new Z0(new P8(1,1,1),new L7({name:"BackgroundCubeMaterial",uniforms:W6(Z7.backgroundCube.uniforms),vertexShader:Z7.backgroundCube.vertexShader,fragmentShader:Z7.backgroundCube.fragmentShader,side:U9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(R,_,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(q);if(q.material.uniforms.envMap.value=F,q.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(JG.makeRotationFromEuler(O.backgroundRotation)).transpose(),F.isRenderTargetTexture===!1)q.material.uniforms.backgroundRotation.value.premultiply(d5);if(q.material.toneMapped=H8.getTransfer(F.colorSpace)!==I8,H!==F||N!==F.version||G!==J.toneMapping)q.material.needsUpdate=!0,H=F,N=F.version,G=J.toneMapping;q.layers.enableAll(),I.unshift(q,q.geometry,q.material,0,0,null)}else if(F&&F.isTexture){if(Y===void 0)Y=new Z0(new m9(2,2),new L7({name:"BackgroundMaterial",uniforms:W6(Z7.background.uniforms),vertexShader:Z7.background.vertexShader,fragmentShader:Z7.background.fragmentShader,side:b6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(Y);if(Y.material.uniforms.t2D.value=F,Y.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,Y.material.toneMapped=H8.getTransfer(F.colorSpace)!==I8,F.matrixAutoUpdate===!0)F.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(F.matrix),H!==F||N!==F.version||G!==J.toneMapping)Y.material.needsUpdate=!0,H=F,N=F.version,G=J.toneMapping;Y.layers.enableAll(),I.unshift(Y,Y.geometry,Y.material,0,0,null)}}function B(I,O){I.getRGB(U$,LK(J)),$.buffers.color.setClear(U$.r,U$.g,U$.b,O,X)}function A(){if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(D=new WeakMap,V!==null)V.dispose(),V=null}return{getClearColor:function(){return W},setClearColor:function(I,O=1){W.set(I),U=O,B(W,U)},getClearAlpha:function(){return U},setClearAlpha:function(I){U=I,B(W,U)},render:E,addToRenderList:P,dispose:A}}function $G(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=G(null),X=K,W=!1;function U(T,f,h,v,p){let n=!1,x=N(T,v,h,f);if(X!==x)X=x,q(X.object);if(n=D(T,v,h,p),n)V(T,v,h,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(n||W){if(W=!1,A(T,f,h,v),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function Y(){return J.createVertexArray()}function q(T){return J.bindVertexArray(T)}function H(T){return J.deleteVertexArray(T)}function N(T,f,h,v){let p=v.wireframe===!0,n=Z[f.id];if(n===void 0)n={},Z[f.id]=n;let x=T.isInstancedMesh===!0?T.id:0,s=n[x];if(s===void 0)s={},n[x]=s;let l=s[h.id];if(l===void 0)l={},s[h.id]=l;let a=l[p];if(a===void 0)a=G(Y()),l[p]=a;return a}function G(T){let f=[],h=[],v=[];for(let p=0;p<$;p++)f[p]=0,h[p]=0,v[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:f,enabledAttributes:h,attributeDivisors:v,object:T,attributes:{},index:null}}function D(T,f,h,v){let p=X.attributes,n=f.attributes,x=0,s=h.getAttributes();for(let l in s)if(s[l].location>=0){let T0=p[l],A0=n[l];if(A0===void 0){if(l==="instanceMatrix"&&T.instanceMatrix)A0=T.instanceMatrix;if(l==="instanceColor"&&T.instanceColor)A0=T.instanceColor}if(T0===void 0)return!0;if(T0.attribute!==A0)return!0;if(A0&&T0.data!==A0.data)return!0;x++}if(X.attributesNum!==x)return!0;if(X.index!==v)return!0;return!1}function V(T,f,h,v){let p={},n=f.attributes,x=0,s=h.getAttributes();for(let l in s)if(s[l].location>=0){let T0=n[l];if(T0===void 0){if(l==="instanceMatrix"&&T.instanceMatrix)T0=T.instanceMatrix;if(l==="instanceColor"&&T.instanceColor)T0=T.instanceColor}let A0={};if(A0.attribute=T0,T0&&T0.data)A0.data=T0.data;p[l]=A0,x++}X.attributes=p,X.attributesNum=x,X.index=v}function M(){let T=X.newAttributes;for(let f=0,h=T.length;f<h;f++)T[f]=0}function k(T){E(T,0)}function E(T,f){let{newAttributes:h,enabledAttributes:v,attributeDivisors:p}=X;if(h[T]=1,v[T]===0)J.enableVertexAttribArray(T),v[T]=1;if(p[T]!==f)J.vertexAttribDivisor(T,f),p[T]=f}function P(){let{newAttributes:T,enabledAttributes:f}=X;for(let h=0,v=f.length;h<v;h++)if(f[h]!==T[h])J.disableVertexAttribArray(h),f[h]=0}function B(T,f,h,v,p,n,x){if(x===!0)J.vertexAttribIPointer(T,f,h,p,n);else J.vertexAttribPointer(T,f,h,v,p,n)}function A(T,f,h,v){M();let p=v.attributes,n=h.getAttributes(),x=f.defaultAttributeValues;for(let s in n){let l=n[s];if(l.location>=0){let a=p[s];if(a===void 0){if(s==="instanceMatrix"&&T.instanceMatrix)a=T.instanceMatrix;if(s==="instanceColor"&&T.instanceColor)a=T.instanceColor}if(a!==void 0){let{normalized:T0,itemSize:A0}=a,e=Q.get(a);if(e===void 0)continue;let{buffer:W0,type:j0,bytesPerElement:p0}=e,g0=j0===J.INT||j0===J.UNSIGNED_INT||a.gpuType===kZ;if(a.isInterleavedBufferAttribute){let P0=a.data,E8=P0.isInterleavedBuffer===!0?P0.stride:P0.itemSize,Z8=a.offset;if(P0.isInstancedInterleavedBuffer||P0.isInstancedBufferAttribute){for(let c0=0;c0<l.locationSize;c0++)E(l.location+c0,P0.meshPerAttribute);if(T.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=P0.meshPerAttribute*P0.count}else for(let c0=0;c0<l.locationSize;c0++)k(l.location+c0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let c0=0;c0<l.locationSize;c0++)B(l.location+c0,A0/l.locationSize,j0,T0,E8*p0,(Z8+A0/l.locationSize*c0)*p0,g0)}else{if(a.isInstancedBufferAttribute){for(let P0=0;P0<l.locationSize;P0++)E(l.location+P0,a.meshPerAttribute);if(T.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=a.meshPerAttribute*a.count}else for(let P0=0;P0<l.locationSize;P0++)k(l.location+P0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let P0=0;P0<l.locationSize;P0++)B(l.location+P0,A0/l.locationSize,j0,T0,A0*p0,A0/l.locationSize*P0*p0,g0)}}else if(x!==void 0){let T0=x[s];if(T0!==void 0)switch(T0.length){case 2:J.vertexAttrib2fv(l.location,T0);break;case 3:J.vertexAttrib3fv(l.location,T0);break;case 4:J.vertexAttrib4fv(l.location,T0);break;default:J.vertexAttrib1fv(l.location,T0)}}}}P()}function I(){_();for(let T in Z){let f=Z[T];for(let h in f){let v=f[h];for(let p in v){let n=v[p];for(let x in n)H(n[x].object),delete n[x];delete v[p]}}delete Z[T]}}function O(T){if(Z[T.id]===void 0)return;let f=Z[T.id];for(let h in f){let v=f[h];for(let p in v){let n=v[p];for(let x in n)H(n[x].object),delete n[x];delete v[p]}}delete Z[T.id]}function F(T){for(let f in Z){let h=Z[f];for(let v in h){let p=h[v];if(p[T.id]===void 0)continue;let n=p[T.id];for(let x in n)H(n[x].object),delete n[x];delete p[T.id]}}}function R(T){for(let f in Z){let h=Z[f],v=T.isInstancedMesh===!0?T.id:0,p=h[v];if(p===void 0)continue;for(let n in p){let x=p[n];for(let s in x)H(x[s].object),delete x[s];delete p[n]}if(delete h[v],Object.keys(h).length===0)delete Z[f]}}function _(){if(j(),W=!0,X===K)return;X=K,q(X.object)}function j(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:U,reset:_,resetDefaultState:j,dispose:I,releaseStatesOfGeometry:O,releaseStatesOfObject:R,releaseStatesOfProgram:F,initAttributes:M,enableAttribute:k,disableUnusedAttributes:P}}function ZG(J,Q,$){let Z;function K(Y){Z=Y}function X(Y,q){J.drawArrays(Z,Y,q),$.update(q,Z,1)}function W(Y,q,H){if(H===0)return;J.drawArraysInstanced(Z,Y,q,H),$.update(q,Z,H)}function U(Y,q,H){if(H===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,Y,0,q,0,H);let G=0;for(let D=0;D<H;D++)G+=q[D];$.update(G,Z,1)}this.setMode=K,this.render=X,this.renderInstances=W,this.renderMultiDraw=U}function KG(J,Q,$,Z){let K;function X(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let F=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function W(F){if(F!==k7&&Z.convert(F)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(F){let R=F===t9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(F!==x9&&F!==r9&&!R&&Z.convert(F)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(F){if(F==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";F="mediump"}if(F==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",H=Y(q);if(H!==q)n0("WebGLRenderer:",q,"not supported, using",H,"instead."),q=H;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)n0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)n0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),k=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),P=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),A=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),I=J.getParameter(J.MAX_SAMPLES),O=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:X,getMaxPrecision:Y,textureFormatReadable:W,textureTypeReadable:U,precision:q,logarithmicDepthBuffer:G,reversedDepthBuffer:N,maxTextures:D,maxVertexTextures:V,maxTextureSize:M,maxCubemapSize:k,maxAttributes:E,maxVertexUniforms:P,maxVaryings:B,maxFragmentUniforms:A,maxSamples:I,samples:O}}function XG(J){let Q=this,$=null,Z=0,K=!1,X=!1,W=new P9,U=new t0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(N,G){let D=N.length!==0||G||Z!==0||K;return K=G,Z=N.length,D},this.beginShadows=function(){X=!0,H(null)},this.endShadows=function(){X=!1},this.setGlobalState=function(N,G){$=H(N,G,0)},this.setState=function(N,G,D){let{clippingPlanes:V,clipIntersection:M,clipShadows:k}=N,E=J.get(N);if(!K||V===null||V.length===0||X&&!k)if(X)H(null);else q();else{let P=X?0:Z,B=P*4,A=E.clippingState||null;Y.value=A,A=H(V,G,B,D);for(let I=0;I!==B;++I)A[I]=$[I];E.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=P}};function q(){if(Y.value!==$)Y.value=$,Y.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function H(N,G,D,V){let M=N!==null?N.length:0,k=null;if(M!==0){if(k=Y.value,V!==!0||k===null){let E=D+M*4,P=G.matrixWorldInverse;if(U.getNormalMatrix(P),k===null||k.length<E)k=new Float32Array(E);for(let B=0,A=D;B!==M;++B,A+=4)W.copy(N[B]).applyMatrix4(P,U),W.normal.toArray(k,A),k[A+3]=W.constant}Y.value=k,Y.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,k}}var B5=256,WG=3,UG=20,l5=256,c5=16,YG=3,qG=new w,HG=new a0;class d6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mK(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:X=256,position:W=qG}=K,U=this._renderer;this._setSize(X);let Y=this._allocateTarget(),q=this._getSourceTarget(!0);if(Q>0)q.texture.mipmapsAutoUpdate=!1;let{autoClear:H,autoClearColor:N,autoClearDepth:G,autoClearStencil:D}=U,V=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,V===null)J.background=U.getClearColor(HG);let M=new bJ($,Z,q);if(M.position.copy(W),M.update(U,J),U.autoClear=H,U.autoClearColor=N,U.autoClearDepth=G,U.autoClearStencil=D,J.background=V,Q>0)q.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(B5,PJ(J))}_fromTexture(J,Q){if(J.mapping===t7||J.mapping===T7)this._setSize(J.image.length===0?B5:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=q$(J,!1,!1),$=Math.log2(J)-WG;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=q$(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=GG(),this._integrationMaterial=NG();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/c5);for(let X=0;X<=$;X++){let W=d6.lodToRoughness(X,$);if(X>$-YG)K.roughness.value=W,this._cubeMapGenerator.render(J,X,this._integrationMaterial);else{let U=W>0?Math.log2(Q)+0.5*Math.log2(6/(l5*Math.pow(W,4)))+0.5:0;Z.roughness.value=W,Z.lodBias.value=U,this._cubeMapGenerator.render(J,X,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=FG();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function GG(){return l6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l5}u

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
	`)}function NG(){return l6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c5}},`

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
	`)}function FG(){return l6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UG}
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
	`)}function EG(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(G,D=!1){if(G===null||G===void 0)return null;if(D)return W(G);return X(G)}function X(G){if(G&&G.isTexture){let D=G.mapping;if(D===zJ||D===MJ)if(Q.has(G)){let V=Q.get(G).texture;return U(V,G.mapping)}else{let V=G.image;if(V&&V.height>0){let M=new H$(V.height);return M.fromEquirectangularTexture(J,G),Q.set(G,M),G.addEventListener("dispose",q),U(M.texture,G.mapping)}else return null}}return G}function W(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let D=G.mapping,V=D===zJ||D===MJ,M=D===t7||D===T7;if(V||M){let k=$.get(G),E=k!==void 0?k.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==E){if(Z===null)Z=new d6(J);return k=V?Z.fromEquirectangular(G,k):Z.fromCubemap(G,k),k.texture.pmremVersion=G.pmremVersion,$.set(G,k),k.texture}else if(k!==void 0)return k.texture;else{let P=G.image;if(V&&P&&P.height>0||M&&P&&Y(P)){if(Z===null)Z=new d6(J);return k=V?Z.fromEquirectangular(G):Z.fromCubemap(G),k.texture.pmremVersion=G.pmremVersion,$.set(G,k),G.addEventListener("dispose",H),k.texture}else return null}}}return G}function U(G,D){if(D===zJ)G.mapping=t7;else if(D===MJ)G.mapping=T7;return G}function Y(G){let D=0,V=6;for(let M=0;M<V;M++)if(G[M]!==void 0)D++;return D===V}function q(G){let D=G.target;D.removeEventListener("dispose",q);let V=Q.get(D);if(V!==void 0)Q.delete(D),V.dispose()}function H(G){let D=G.target;D.removeEventListener("dispose",H);let V=$.get(D);if(V!==void 0)$.delete(D),V.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:N}}function DG(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)o9("WebGLRenderer: "+Z+" extension not supported.");return K}}}function kG(J,Q,$,Z){let K={},X=new WeakMap,W=new FinalizationRegistry((V)=>delete K[V]);function U(V){Y(V.target)}function Y(V){if(V.index!==null)Q.remove(V.index);for(let k in V.attributes)Q.remove(V.attributes[k]);V.removeEventListener("dispose",U),delete K[V.id],W.unregister(V);let M=X.get(V);if(M)Q.remove(M),X.delete(V);if(Z.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function q(V,M){if(K[M.id]!==void 0)return M;return M.addEventListener("dispose",U),K[M.id]=new WeakRef(M),W.register(M,M.id,M),$.memory.geometries++,M}function H(V){let M=V.attributes;for(let k in M)Q.update(M[k],J.ARRAY_BUFFER)}function N(V){let M=V.index,k=V.attributes.position,E=0;if(k===void 0)return;let P=M!==null?M.count:k.count-1,A=new(k.count>=65535?gQ:xQ)(Math.ceil(P/3)*6,1),I=A.array;if(M!==null){let F=M.array;E=M.version;for(let R=0,_=0;R<P;R+=3){let j=F[R+0],T=F[R+1],f=F[R+2];I[_++]=j,I[_++]=T,I[_++]=T,I[_++]=f,I[_++]=f,I[_++]=j}}else{E=k.version;for(let F=0,R=0;F<P;F+=3){let _=F+0,j=F+1,T=F+2;I[R++]=_,I[R++]=j,I[R++]=j,I[R++]=T,I[R++]=T,I[R++]=_}}A.version=E;let O=X.get(V);if(O)Q.remove(O);X.set(V,A)}function G(V){let M=X.get(V);if(M){let k=V.index;if(k!==null){if(M.version<k.version)N(V)}}else N(V);return X.get(V)}function D(){for(let V in K){let M=K[V].deref();if(M!==void 0)Y(M)}}return{get:q,update:H,getWireframeAttribute:G,dispose:D}}function VG(J,Q,$){let Z;function K(N){Z=N}let X,W;function U(N){X=N.type,W=N.bytesPerElement}function Y(N,G){J.drawElements(Z,G,X,N*W),$.update(G,Z,1)}function q(N,G,D){if(D===0)return;J.drawElementsInstanced(Z,G,X,N*W,D),$.update(G,Z,D)}function H(N,G,D){if(D===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,G,0,X,N,0,D);let M=0;for(let k=0;k<D;k++)M+=G[k];$.update(M,Z,1)}this.setMode=K,this.setIndex=U,this.render=Y,this.renderInstances=q,this.renderMultiDraw=H}function RG(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(X,W,U){switch($.calls++,W){case J.TRIANGLES:$.triangles+=U*(X/3);break;case J.LINES:$.lines+=U*(X/2);break;case J.LINE_STRIP:$.lines+=U*(X-1);break;case J.LINE_LOOP:$.lines+=U*X;break;case J.POINTS:$.points+=U*X;break;default:l0("WebGLInfo: Unknown draw mode:",W);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function OG(J,Q,$){let Z=new WeakMap,K=new S8;function X(W,U,Y){let q=W.morphTargetInfluences,H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,N=H!==void 0?H.length:0,G=Z.get(U);if(G===void 0||G.count!==N){let _=function(){F.dispose(),Z.delete(U),U.removeEventListener("dispose",_)};if(G!==void 0)G.texture.dispose();let D=U.morphAttributes.position!==void 0,V=U.morphAttributes.normal!==void 0,M=U.morphAttributes.color!==void 0,k=U.morphAttributes.position||[],E=U.morphAttributes.normal||[],P=U.morphAttributes.color||[],B=0;if(D===!0)B=1;if(V===!0)B=2;if(M===!0)B=3;let A=U.attributes.position.count*B,I=1;if(A>Q.maxTextureSize)I=Math.ceil(A/Q.maxTextureSize),A=Q.maxTextureSize;let O=new Float32Array(A*I*4*N),F=new hQ(O,A,I,N);F.type=r9,F.needsUpdate=!0;let R=B*4;for(let j=0;j<N;j++){let T=k[j],f=E[j],h=P[j],v=A*I*4*j;for(let p=0;p<T.count;p++){let n=p*R;if(D===!0)K.fromBufferAttribute(T,p),O[v+n+0]=K.x,O[v+n+1]=K.y,O[v+n+2]=K.z,O[v+n+3]=0;if(V===!0)K.fromBufferAttribute(f,p),O[v+n+4]=K.x,O[v+n+5]=K.y,O[v+n+6]=K.z,O[v+n+7]=0;if(M===!0)K.fromBufferAttribute(h,p),O[v+n+8]=K.x,O[v+n+9]=K.y,O[v+n+10]=K.z,O[v+n+11]=h.itemSize===4?K.w:1}}G={count:N,texture:F,size:new o(A,I)},Z.set(U,G),U.addEventListener("dispose",_)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",W.morphTexture,$);else{let D=0;for(let M=0;M<q.length;M++)D+=q[M];let V=U.morphTargetsRelative?1:1-D;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",V),Y.getUniforms().setValue(J,"morphTargetInfluences",q)}Y.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:X}}function LG(J,Q,$,Z,K){let X=new WeakMap;function W(q){let H=K.render.frame,N=q.geometry,G=Q.get(q,N);if(X.get(G)!==H)Q.update(G),X.set(G,H);if(q.isInstancedMesh){if(q.hasEventListener("dispose",Y)===!1)q.addEventListener("dispose",Y);if(X.get(q)!==H){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);X.set(q,H)}}if(q.isSkinnedMesh){let D=q.skeleton;if(X.get(D)!==H)D.update(),X.set(D,H)}return G}function U(){X=new WeakMap}function Y(q){let H=q.target;if(H.removeEventListener("dispose",Y),Z.releaseStatesOfObject(H),$.remove(H.instanceMatrix),H.instanceColor!==null)$.remove(H.instanceColor)}return{update:W,dispose:U}}var zG={[qZ]:"LINEAR_TONE_MAPPING",[HZ]:"REINHARD_TONE_MAPPING",[GZ]:"CINEON_TONE_MAPPING",[LJ]:"ACES_FILMIC_TONE_MAPPING",[FZ]:"AGX_TONE_MAPPING",[EZ]:"NEUTRAL_TONE_MAPPING",[NZ]:"CUSTOM_TONE_MAPPING"};function MG(J,Q,$,Z,K,X){let W=new I9(Q,$,{type:J,depthBuffer:K,stencilBuffer:X,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,Y=null,q=null,H=new h8;H.setAttribute("position",new D8([-1,3,0,-1,-1,0,3,-1,0],3)),H.setAttribute("uv",new D8([0,2,0,0,2,0],2));let N=new zK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new Z0(H,N),D=new Z$(-1,1,1,-1,0,1),V=null,M=null,k=!1,E,P=null,B=[],A=!1,I=performance.now();this.setSize=function(O,F){if(W.setSize(O,F),U!==null)U.setSize(O,F);if(Y!==null)Y.setSize(O,F);for(let R=0;R<B.length;R++){let _=B[R];if(_.setSize)_.setSize(O,F)}},this.setEffects=function(O){B=O,A=B.length>0&&B[0].isRenderPass===!0;let{width:F,height:R}=W;if(B.length>0&&U===null)U=new I9(F,R,{type:t9,depthBuffer:!1,stencilBuffer:!1}),Y=new I9(F,R,{type:t9,depthBuffer:!1,stencilBuffer:!1});let _=K===!0&&B.some((j)=>j.needsDepthTexture===!0);if(_!==(W.depthTexture!==null)){if(_===!0&&q===null){if(q=new y7(F,R),X===!0)q.format=V7,q.type=e7}W.dispose(),W.depthTexture=_?q:null,W.resolveDepthBuffer=_,W.storeMultisampledDepthBuffer=_}for(let j=0;j<B.length;j++){let T=B[j];if(T.setSize)T.setSize(F,R);if(_&&T.needsDepthTexture===!0&&T.setDepthTexture)T.setDepthTexture(q)}},this.begin=function(O,F){if(k)return!1;if(O.toneMapping===a9&&B.length===0)return!1;if(P=F,F!==null){let{width:R,height:_}=F;if(W.width!==R||W.height!==_)this.setSize(R,_)}if(A===!1)O.setRenderTarget(W);return E=O.toneMapping,O.toneMapping=a9,!0},this.hasRenderPass=function(){return A},this.end=function(O){O.toneMapping=E,k=!0;let F=performance.now(),R=(F-I)/1000;I=F;let _=W,j=U;for(let T=0;T<B.length;T++){let f=B[T];if(f.enabled===!1)continue;if(f.render(O,j,_,R),f.needsSwap!==!1)_=j,j=j===U?Y:U}if(V!==O.outputColorSpace||M!==O.toneMapping){if(V=O.outputColorSpace,M=O.toneMapping,N.defines={},H8.getTransfer(V)===I8)N.defines.SRGB_TRANSFER="";let T=zG[M];if(T)N.defines[T]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=_.texture,O.setRenderTarget(P),O.render(G,D),P=null,k=!1},this.isCompositing=function(){return k},this.dispose=function(){if(W.dispose(),U!==null)U.dispose();if(Y!==null)Y.dispose();if(q!==null)q.dispose();H.dispose(),N.dispose()}}var n5=new J9,s5=new y7(1,1),i5=new nQ(1),o5=new hQ,a5=new GK,r5=new cQ,A5=[],P5=[],C5=new Float32Array(16),_5=new Float32Array(9),I5=new Float32Array(4);function c6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,X=A5[K];if(X===void 0)X=new Float32Array(K),A5[K]=X;if(Q!==0){Z.toArray(X,0);for(let W=1,U=0;W!==Q;++W)U+=$,J[W].toArray(X,U)}return X}function n8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function s8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function G$(J,Q){let $=P5[Q];if($===void 0)$=new Int32Array(Q),P5[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function BG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function AG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(n8($,Q))return;J.uniform2fv(this.addr,Q),s8($,Q)}}function PG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(n8($,Q))return;J.uniform3fv(this.addr,Q),s8($,Q)}}function CG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(n8($,Q))return;J.uniform4fv(this.addr,Q),s8($,Q)}}function _G(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(n8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),s8($,Q)}else{if(n8($,Z))return;I5.set(Z),J.uniformMatrix2fv(this.addr,!1,I5),s8($,Z)}}function IG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(n8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),s8($,Q)}else{if(n8($,Z))return;_5.set(Z),J.uniformMatrix3fv(this.addr,!1,_5),s8($,Z)}}function wG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(n8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),s8($,Q)}else{if(n8($,Z))return;C5.set(Z),J.uniformMatrix4fv(this.addr,!1,C5),s8($,Z)}}function TG(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function SG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(n8($,Q))return;J.uniform2iv(this.addr,Q),s8($,Q)}}function jG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(n8($,Q))return;J.uniform3iv(this.addr,Q),s8($,Q)}}function vG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(n8($,Q))return;J.uniform4iv(this.addr,Q),s8($,Q)}}function fG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function yG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(n8($,Q))return;J.uniform2uiv(this.addr,Q),s8($,Q)}}function bG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(n8($,Q))return;J.uniform3uiv(this.addr,Q),s8($,Q)}}function hG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(n8($,Q))return;J.uniform4uiv(this.addr,Q),s8($,Q)}}function N$(J){if(J.version===0)J.compareFunction=ZK,J.needsUpdate=!0;return J}function xG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===J.SAMPLER_2D_SHADOW)X=N$(s5);else X=n5;$.setTexture2D(Q||X,K)}function gG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||a5,K)}function pG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=N$(i5);else X=r5;$.setTextureCube(Q||X,K)}function mG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||o5,K)}function uG(J){switch(J){case 5126:return BG;case 35664:return AG;case 35665:return PG;case 35666:return CG;case 35674:return _G;case 35675:return IG;case 35676:return wG;case 5124:case 35670:return TG;case 35667:case 35671:return SG;case 35668:case 35672:return jG;case 35669:case 35673:return vG;case 5125:return fG;case 36294:return yG;case 36295:return bG;case 36296:return hG;case 35678:case 36198:case 36298:case 36306:case 35682:return xG;case 35679:case 36299:case 36307:return gG;case 35680:case 36300:case 36308:case 36293:return pG;case 36289:case 36303:case 36311:case 36292:return mG}}function dG(J,Q){J.uniform1fv(this.addr,Q)}function lG(J,Q){let $=c6(Q,this.size,2);J.uniform2fv(this.addr,$)}function cG(J,Q){let $=c6(Q,this.size,3);J.uniform3fv(this.addr,$)}function nG(J,Q){let $=c6(Q,this.size,4);J.uniform4fv(this.addr,$)}function sG(J,Q){let $=c6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function iG(J,Q){let $=c6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function oG(J,Q){let $=c6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function aG(J,Q){J.uniform1iv(this.addr,Q)}function rG(J,Q){J.uniform2iv(this.addr,Q)}function tG(J,Q){J.uniform3iv(this.addr,Q)}function eG(J,Q){J.uniform4iv(this.addr,Q)}function JN(J,Q){J.uniform1uiv(this.addr,Q)}function QN(J,Q){J.uniform2uiv(this.addr,Q)}function $N(J,Q){J.uniform3uiv(this.addr,Q)}function ZN(J,Q){J.uniform4uiv(this.addr,Q)}function KN(J,Q,$){let Z=this.cache,K=Q.length,X=G$($,K);if(!n8(Z,X))J.uniform1iv(this.addr,X),s8(Z,X);let W;if(this.type===J.SAMPLER_2D_SHADOW)W=N$(s5);else W=n5;for(let U=0;U!==K;++U)$.setTexture2D(Q[U]||W,X[U])}function XN(J,Q,$){let Z=this.cache,K=Q.length,X=G$($,K);if(!n8(Z,X))J.uniform1iv(this.addr,X),s8(Z,X);for(let W=0;W!==K;++W)$.setTexture3D(Q[W]||a5,X[W])}function WN(J,Q,$){let Z=this.cache,K=Q.length,X=G$($,K);if(!n8(Z,X))J.uniform1iv(this.addr,X),s8(Z,X);let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=N$(i5);else W=r5;for(let U=0;U!==K;++U)$.setTextureCube(Q[U]||W,X[U])}function UN(J,Q,$){let Z=this.cache,K=Q.length,X=G$($,K);if(!n8(Z,X))J.uniform1iv(this.addr,X),s8(Z,X);for(let W=0;W!==K;++W)$.setTexture2DArray(Q[W]||o5,X[W])}function YN(J){switch(J){case 5126:return dG;case 35664:return lG;case 35665:return cG;case 35666:return nG;case 35674:return sG;case 35675:return iG;case 35676:return oG;case 5124:case 35670:return aG;case 35667:case 35671:return rG;case 35668:case 35672:return tG;case 35669:case 35673:return eG;case 5125:return JN;case 36294:return QN;case 36295:return $N;case 36296:return ZN;case 35678:case 36198:case 36298:case 36306:case 35682:return KN;case 35679:case 36299:case 36307:return XN;case 35680:case 36300:case 36308:case 36293:return WN;case 36289:case 36303:case 36311:case 36292:return UN}}class t5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=uG(Q.type)}}class e5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=YN(Q.type)}}class JU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,X=Z.length;K!==X;++K){let W=Z[K];W.setValue(J,Q[W.id],$)}}}var xK=/(\w+)(\])?(\[|\.)?/g;function w5(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function qN(J,Q,$){let Z=J.name,K=Z.length;xK.lastIndex=0;while(!0){let X=xK.exec(Z),W=xK.lastIndex,U=X[1],Y=X[2]==="]",q=X[3];if(Y)U=U|0;if(q===void 0||q==="["&&W+2===K){w5($,q===void 0?new t5(U,J,Q):new e5(U,J,Q));break}else{let N=$.map[U];if(N===void 0)N=new JU(U),w5($,N);$=N}}}class pJ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let X=0;X<$;++X){let W=J.getActiveUniform(Q,X),U=J.getUniformLocation(Q,W.name);qN(W,U,this)}let Z=[],K=[];for(let X of this.seq)if(X.type===J.SAMPLER_2D_SHADOW||X.type===J.SAMPLER_CUBE_SHADOW||X.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(X);else K.push(X);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,X=Q.length;K!==X;++K){let W=Q[K],U=$[W.id];if(U.needsUpdate!==!1)W.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let X=J[Z];if(X.id in Q)$.push(X)}return $}}function T5(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var HN=37297,GN=0;function NN(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),X=Math.min(Q+6,$.length);for(let W=K;W<X;W++){let U=W+1;Z.push(`${U===Q?">":" "} ${U}: ${$[W]}`)}return Z.join(`
`)}var S5=new t0;function FN(J){H8._getMatrix(S5,H8.workingColorSpace,J);let Q=`mat3( ${S5.elements.map(($)=>$.toFixed(4))} )`;switch(H8.getTransfer(J)){case JK:return[Q,"LinearTransferOETF"];case I8:return[Q,"sRGBTransferOETF"];default:return n0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function j5(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),X=(J.getShaderInfoLog(Q)||"").trim();if(Z&&X==="")return"";let W=/ERROR: 0:(\d+)/.exec(X);if(W){let U=parseInt(W[1]);return $.toUpperCase()+`

`+X+`

`+NN(J.getShaderSource(Q),U)}else return X}function EN(J,Q){let $=FN(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var DN={[qZ]:"Linear",[HZ]:"Reinhard",[GZ]:"Cineon",[LJ]:"ACESFilmic",[FZ]:"AgX",[EZ]:"Neutral",[NZ]:"Custom"};function kN(J,Q){let $=DN[Q];if($===void 0)return n0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var Y$=new w;function VN(){H8.getLuminanceCoefficients(Y$);let J=Y$.x.toFixed(4),Q=Y$.y.toFixed(4),$=Y$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function RN(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gJ).join(`
`)}function ON(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function LN(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let X=J.getActiveAttrib(Q,K),W=X.name,U=1;if(X.type===J.FLOAT_MAT2)U=2;if(X.type===J.FLOAT_MAT3)U=3;if(X.type===J.FLOAT_MAT4)U=4;$[W]={type:X.type,location:J.getAttribLocation(Q,W),locationSize:U}}return $}function gJ(J){return J!==""}function v5(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function f5(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var zN=/^[ \t]*#include +<([\w\d./]+)>/gm;function pK(J){return J.replace(zN,MN)}function MN(J,Q){let $=K8[Q];if($===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return pK($)}var BN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y5(J){return J.replace(BN,AN)}function AN(J,Q,$,Z){let K="";for(let X=parseInt(Q);X<parseInt($);X++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+X+" ]").replace(/UNROLLED_LOOP_INDEX/g,X);return K}function b5(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var PN={[RJ]:"SHADOWMAP_TYPE_PCF",[y6]:"SHADOWMAP_TYPE_VSM"};function CN(J){return PN[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _N={[T7]:"ENVMAP_MODE_REFRACTION"};function IN(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return _N[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wN={[xW]:"ENVMAP_BLENDING_MULTIPLY",[gW]:"ENVMAP_BLENDING_MIX",[pW]:"ENVMAP_BLENDING_ADD"};function TN(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return wN[J.combine]||"ENVMAP_BLENDING_NONE"}function SN(J,Q,$,Z){let K=J.getContext(),X=$.defines,W=$.vertexShader,U=$.fragmentShader,Y=CN($),q=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",H=IN($),N=TN($),G=RN($),D=ON(X),V=K.createProgram(),M,k,E=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(gJ).join(`
`),M.length>0)M+=`
`;if(k=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(gJ).join(`
`),k.length>0)k+=`
`}else M=[b5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+H:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(gJ).join(`
`),k=[b5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+H:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==a9?"#define TONE_MAPPING":"",$.toneMapping!==a9?K8.tonemapping_pars_fragment:"",$.toneMapping!==a9?kN("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",K8.colorspace_pars_fragment,EN("linearToOutputTexel",$.outputColorSpace),VN(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(gJ).join(`
`);if(W=pK(W),W=v5(W,$),W=f5(W,$),U=pK(U),U=v5(U,$),U=f5(U,$),W=y5(W),U=y5(U),$.isRawShaderMaterial!==!0)E=`#version 300 es
`,M=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,k=["#define varying in",$.glslVersion===KK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===KK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+k;let P=E+M+W,B=E+k+U,A=T5(K,K.VERTEX_SHADER,P),I=T5(K,K.FRAGMENT_SHADER,B);if(K.attachShader(V,A),K.attachShader(V,I),$.index0AttributeName!==void 0)K.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function O(j){if(J.debug.checkShaderErrors){let T=K.getProgramInfoLog(V)||"",f=K.getShaderInfoLog(A)||"",h=K.getShaderInfoLog(I)||"",v=T.trim(),p=f.trim(),n=h.trim(),x=!0,s=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,V,A,I);else{let l=j5(K,A,"vertex"),a=j5(K,I,"fragment");l0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+v+`
`+l+`
`+a)}else if(v!=="")n0("WebGLProgram: Program Info Log:",v);else if(p===""||n==="")s=!1;if(s)j.diagnostics={runnable:x,programLog:v,vertexShader:{log:p,prefix:M},fragmentShader:{log:n,prefix:k}}}K.deleteShader(A),K.deleteShader(I),F=new pJ(K,V),R=LN(K,V)}let F;this.getUniforms=function(){if(F===void 0)O(this);return F};let R;this.getAttributes=function(){if(R===void 0)O(this);return R};let _=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=K.getProgramParameter(V,HN);return _},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=GN++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=A,this.fragmentShader=I,this}var jN=0;class QU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new $U(J),Q.set(J,$);return $}}class $U{constructor(J){this.id=jN++,this.code=J,this.usedTimes=0}}function vN(J){return J===Q6||J===fQ||J===yQ}function fN(J,Q,$,Z,K,X){let W=new _J,U=new QU,Y=new Set,q=[],H=new Map,N=Z.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(F){if(Y.add(F),F===0)return"uv";return`uv${F}`}function V(F,R,_,j,T,f){let h=j.fog,v=T.geometry,p=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?j.environment:null,n=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,x=Q.get(F.envMap||p,n),s=G[F.type],l=Z.precision;if(F.precision!==null){if(l=Z.getMaxPrecision(F.precision),l!==F.precision)n0("WebGLProgram.getParameters:",F.precision,"not supported, using",l,"instead.")}let a=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T0=a!==void 0?a.length:0,A0=0;if(v.morphAttributes.position!==void 0)A0=1;if(v.morphAttributes.normal!==void 0)A0=2;if(v.morphAttributes.color!==void 0)A0=3;let e,W0,j0,p0;if(s){let L0=Z7[s];e=L0.vertexShader,W0=L0.fragmentShader}else{e=F.vertexShader,W0=F.fragmentShader;let L0=U.getVertexShaderStage(F),W8=U.getFragmentShaderStage(F);U.update(F,L0,W8),j0=L0.id,p0=W8.id}let g0=J.getRenderTarget(),P0=J.state.buffers.depth.getReversed(),E8=T.isInstancedMesh===!0,Z8=T.isBatchedMesh===!0,c0=!!F.map,N8=!!F.matcap,Q0=!!x,q0=Q0&&x.isPMREMTexture===!0,G0=!!F.aoMap,C0=!!F.lightMap,_0=!!F.bumpMap&&F.wireframe===!1,m0=!!F.normalMap,h0=!!F.displacementMap,U8=!!F.emissiveMap,X8=!!F.metalnessMap,O8=!!F.roughnessMap,b=F.anisotropy>0,d8=F.clearcoat>0,e0=F.diffuseRoughness>0,f8=F.dispersion>0,E0=F.retroreflectivity>0,B8=F.iridescence>0,s0=F.sheen>0,o0=F.transmission>0,l8=b&&!!F.anisotropyMap,C=d8&&!!F.clearcoatMap,L=d8&&!!F.clearcoatNormalMap,m=d8&&!!F.clearcoatRoughnessMap,K0=e0&&!!F.diffuseRoughnessMap,J0=B8&&!!F.iridescenceMap,H0=B8&&!!F.iridescenceThicknessMap,D0=s0&&!!F.sheenColorMap,i=s0&&!!F.sheenRoughnessMap,t=!!F.specularMap,F0=!!F.specularColorMap,u0=!!F.specularIntensityMap,S=o0&&!!F.transmissionMap,r=o0&&!!F.thicknessMap,$0=!!F.gradientMap,Y0=!!F.alphaMap,O0=F.alphaTest>0,M0=!!F.alphaHash,I0=!!F.extensions,N0=a9;if(F.toneMapped){if(g0===null||g0.isXRRenderTarget===!0)N0=J.toneMapping}let Q8=q0?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,b0={shaderID:s,shaderType:F.type,shaderName:F.name,vertexShader:e,fragmentShader:W0,defines:F.defines,customVertexShaderID:j0,customFragmentShaderID:p0,isRawShaderMaterial:F.isRawShaderMaterial===!0,glslVersion:F.glslVersion,precision:l,batching:Z8,batchingColor:Z8&&T._colorsTexture!==null,instancing:E8,instancingColor:E8&&T.instanceColor!==null,instancingMorph:E8&&T.morphTexture!==null,outputColorSpace:g0===null?J.outputColorSpace:g0.isXRRenderTarget===!0?g0.texture.colorSpace:H8.workingColorSpace,alphaToCoverage:!!F.alphaToCoverage,map:c0,matcap:N8,envMap:Q0,envMapMode:Q0&&x.mapping,envMapPMREM:q0,envMapMaxLod:q0?Q8.length-1:null,envMapSize:q0?Q8[0].width:null,aoMap:G0,lightMap:C0,bumpMap:_0,normalMap:m0,displacementMap:h0,emissiveMap:U8,normalMapObjectSpace:m0&&F.normalMapType===aW,normalMapTangentSpace:m0&&F.normalMapType===tZ,packedNormalMap:m0&&F.normalMapType===tZ&&vN(F.normalMap.format),metalnessMap:X8,roughnessMap:O8,anisotropy:b,anisotropyMap:l8,clearcoat:d8,clearcoatMap:C,clearcoatNormalMap:L,clearcoatRoughnessMap:m,diffuseRoughness:e0,diffuseRoughnessMap:K0,dispersion:f8,retroreflection:E0,iridescence:B8,iridescenceMap:J0,iridescenceThicknessMap:H0,sheen:s0,sheenColorMap:D0,sheenRoughnessMap:i,specularMap:t,specularColorMap:F0,specularIntensityMap:u0,transmission:o0,transmissionMap:S,thicknessMap:r,gradientMap:$0,opaque:F.transparent===!1&&F.blending===OJ&&F.alphaToCoverage===!1,alphaMap:Y0,alphaTest:O0,alphaHash:M0,combine:F.combine,mapUv:c0&&D(F.map.channel),aoMapUv:G0&&D(F.aoMap.channel),lightMapUv:C0&&D(F.lightMap.channel),bumpMapUv:_0&&D(F.bumpMap.channel),normalMapUv:m0&&D(F.normalMap.channel),displacementMapUv:h0&&D(F.displacementMap.channel),emissiveMapUv:U8&&D(F.emissiveMap.channel),metalnessMapUv:X8&&D(F.metalnessMap.channel),roughnessMapUv:O8&&D(F.roughnessMap.channel),anisotropyMapUv:l8&&D(F.anisotropyMap.channel),clearcoatMapUv:C&&D(F.clearcoatMap.channel),clearcoatNormalMapUv:L&&D(F.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:m&&D(F.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K0&&D(F.diffuseRoughnessMap.channel),iridescenceMapUv:J0&&D(F.iridescenceMap.channel),iridescenceThicknessMapUv:H0&&D(F.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&D(F.sheenColorMap.channel),sheenRoughnessMapUv:i&&D(F.sheenRoughnessMap.channel),specularMapUv:t&&D(F.specularMap.channel),specularColorMapUv:F0&&D(F.specularColorMap.channel),specularIntensityMapUv:u0&&D(F.specularIntensityMap.channel),transmissionMapUv:S&&D(F.transmissionMap.channel),thicknessMapUv:r&&D(F.thicknessMap.channel),alphaMapUv:Y0&&D(F.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(m0||b),vertexNormals:!!v.attributes.normal,vertexColors:F.vertexColors,vertexAlphas:F.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!v.attributes.uv&&(c0||Y0),fog:!!h,useFog:F.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:F.wireframe===!1&&(F.flatShading===!0||v.attributes.normal===void 0&&m0===!1&&(F.isMeshLambertMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isMeshPhysicalMaterial)),sizeAttenuation:F.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:P0,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T0,morphTextureStride:A0,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:f.filter((L0)=>L0.texture!==null).length,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:F.dithering,shadowMapEnabled:J.shadowMap.enabled&&_.length>0,shadowMapType:J.shadowMap.type,toneMapping:N0,decodeVideoTexture:c0&&F.map.isVideoTexture===!0&&H8.getTransfer(F.map.colorSpace)===I8,decodeVideoTextureEmissive:U8&&F.emissiveMap.isVideoTexture===!0&&H8.getTransfer(F.emissiveMap.colorSpace)===I8,premultipliedAlpha:F.premultipliedAlpha,doubleSided:F.side===t8,flipSided:F.side===U9,useDepthPacking:F.depthPacking>=0,depthPacking:F.depthPacking||0,index0AttributeName:F.index0AttributeName,extensionClipCullDistance:I0&&F.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(I0&&F.extensions.multiDraw===!0||Z8)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:F.customProgramCacheKey()};return b0.vertexUv1s=Y.has(1),b0.vertexUv2s=Y.has(2),b0.vertexUv3s=Y.has(3),Y.clear(),b0}function M(F){let R=[];if(F.shaderID)R.push(F.shaderID);else R.push(F.customVertexShaderID),R.push(F.customFragmentShaderID);if(F.defines!==void 0)for(let _ in F.defines)R.push(_),R.push(F.defines[_]);if(F.isRawShaderMaterial===!1)k(R,F),E(R,F);return R.push(F.customProgramCacheKey),R.join()}function k(F,R){F.push(R.precision),F.push(R.outputColorSpace),F.push(R.envMapMode),F.push(R.envMapPMREM),F.push(R.envMapMaxLod),F.push(R.envMapSize),F.push(R.mapUv),F.push(R.alphaMapUv),F.push(R.lightMapUv),F.push(R.aoMapUv),F.push(R.bumpMapUv),F.push(R.normalMapUv),F.push(R.displacementMapUv),F.push(R.emissiveMapUv),F.push(R.metalnessMapUv),F.push(R.roughnessMapUv),F.push(R.anisotropyMapUv),F.push(R.clearcoatMapUv),F.push(R.clearcoatNormalMapUv),F.push(R.clearcoatRoughnessMapUv),F.push(R.diffuseRoughnessMapUv),F.push(R.iridescenceMapUv),F.push(R.iridescenceThicknessMapUv),F.push(R.sheenColorMapUv),F.push(R.sheenRoughnessMapUv),F.push(R.specularMapUv),F.push(R.specularColorMapUv),F.push(R.specularIntensityMapUv),F.push(R.transmissionMapUv),F.push(R.thicknessMapUv),F.push(R.combine),F.push(R.fogExp2),F.push(R.sizeAttenuation),F.push(R.morphTargetsCount),F.push(R.numSunLights),F.push(R.numDirLights),F.push(R.numPointLights),F.push(R.numSpotLights),F.push(R.numSpotLightMaps),F.push(R.numHemiLights),F.push(R.numRectAreaLights),F.push(R.numSunLightShadows),F.push(R.numDirLightShadows),F.push(R.numPointLightShadows),F.push(R.numSpotLightShadows),F.push(R.numSpotLightShadowsWithMaps),F.push(R.numLightProbeGrids),F.push(R.shadowMapType),F.push(R.toneMapping),F.push(R.numClippingPlanes),F.push(R.numClipIntersection),F.push(R.depthPacking)}function E(F,R){if(W.disableAll(),R.instancing)W.enable(0);if(R.instancingColor)W.enable(1);if(R.instancingMorph)W.enable(2);if(R.matcap)W.enable(3);if(R.envMap)W.enable(4);if(R.normalMapObjectSpace)W.enable(5);if(R.normalMapTangentSpace)W.enable(6);if(R.clearcoat)W.enable(7);if(R.iridescence)W.enable(8);if(R.alphaTest)W.enable(9);if(R.vertexColors)W.enable(10);if(R.vertexAlphas)W.enable(11);if(R.vertexUv1s)W.enable(12);if(R.vertexUv2s)W.enable(13);if(R.vertexUv3s)W.enable(14);if(R.vertexTangents)W.enable(15);if(R.anisotropy)W.enable(16);if(R.alphaHash)W.enable(17);if(R.batching)W.enable(18);if(R.dispersion)W.enable(19);if(R.retroreflection)W.enable(24);if(R.diffuseRoughness)W.enable(25);if(R.batchingColor)W.enable(20);if(R.gradientMap)W.enable(21);if(R.packedNormalMap)W.enable(22);if(R.vertexNormals)W.enable(23);if(F.push(W.mask),W.disableAll(),R.fog)W.enable(0);if(R.useFog)W.enable(1);if(R.flatShading)W.enable(2);if(R.logarithmicDepthBuffer)W.enable(3);if(R.reversedDepthBuffer)W.enable(4);if(R.skinning)W.enable(5);if(R.morphTargets)W.enable(6);if(R.morphNormals)W.enable(7);if(R.morphColors)W.enable(8);if(R.premultipliedAlpha)W.enable(9);if(R.shadowMapEnabled)W.enable(10);if(R.doubleSided)W.enable(11);if(R.flipSided)W.enable(12);if(R.useDepthPacking)W.enable(13);if(R.dithering)W.enable(14);if(R.transmission)W.enable(15);if(R.sheen)W.enable(16);if(R.opaque)W.enable(17);if(R.pointsUvs)W.enable(18);if(R.decodeVideoTexture)W.enable(19);if(R.decodeVideoTextureEmissive)W.enable(20);if(R.alphaToCoverage)W.enable(21);if(R.numLightProbeGrids>0)W.enable(22);if(R.hasPositionAttribute)W.enable(23);F.push(W.mask)}function P(F){let R=G[F.type],_;if(R){let j=Z7[R];_=F5.clone(j.uniforms)}else _=F.uniforms;return _}function B(F,R){let _=H.get(R);if(_!==void 0)++_.usedTimes;else _=new SN(J,R,F,K),q.push(_),H.set(R,_);return _}function A(F){if(--F.usedTimes===0){let R=q.indexOf(F);q[R]=q[q.length-1],q.pop(),H.delete(F.cacheKey),F.destroy()}}function I(F){U.remove(F)}function O(){U.dispose()}return{getParameters:V,getProgramCacheKey:M,getUniforms:P,acquireProgram:B,releaseProgram:A,releaseShaderCache:I,programs:q,dispose:O}}function yN(){let J=new WeakMap;function Q(W){return J.has(W)}function $(W){let U=J.get(W);if(U===void 0)U={},J.set(W,U);return U}function Z(W){J.delete(W)}function K(W,U,Y){J.get(W)[U]=Y}function X(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:X}}function bN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function h5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function x5(){let J=[],Q=0,$=[],Z=[],K=[];function X(){Q=0,$.length=0,Z.length=0,K.length=0}function W(G){let D=0;if(G.isInstancedMesh)D+=2;if(G.isSkinnedMesh)D+=1;return D}function U(G,D,V,M,k,E){let P=J[Q];if(P===void 0)P={id:G.id,object:G,geometry:D,material:V,materialVariant:W(G),groupOrder:M,renderOrder:G.renderOrder,z:k,group:E},J[Q]=P;else P.id=G.id,P.object=G,P.geometry=D,P.material=V,P.materialVariant=W(G),P.groupOrder=M,P.renderOrder=G.renderOrder,P.z=k,P.group=E;return Q++,P}function Y(G,D,V,M,k,E,P){if(P.reversedDepth===!0)k=-k;let B=U(G,D,V,M,k,E);if(V.transmission>0)Z.push(B);else if(V.transparent===!0)K.push(B);else $.push(B)}function q(G,D,V,M,k,E){let P=U(G,D,V,M,k,E);if(V.transmission>0)Z.unshift(P);else if(V.transparent===!0)K.unshift(P);else $.unshift(P)}function H(G,D){if($.length>1)$.sort(G||bN);if(Z.length>1)Z.sort(D||h5);if(K.length>1)K.sort(D||h5)}function N(){for(let G=Q,D=J.length;G<D;G++){let V=J[G];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:X,push:Y,unshift:q,finish:N,sort:H}}function hN(){let J=new WeakMap;function Q(Z,K){let X=J.get(Z),W;if(X===void 0)W=new x5,J.set(Z,[W]);else if(K>=X.length)W=new x5,X.push(W);else W=X[K];return W}function $(){J=new WeakMap}return{get:Q,dispose:$}}function xN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new w,color:new a0};break;case"SpotLight":$={position:new w,direction:new w,color:new a0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new w,color:new a0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new w,skyColor:new a0,groundColor:new a0};break;case"RectAreaLight":$={color:new a0,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Q.id]=$,$}}}function gN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var pN=0;function mN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function uN(J){let Q=new xN,$=gN(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new w,X=new z8,W=new z8;function U(q){let H=0,N=0,G=0,D=0,V=0,M=0,k=0,E=0,P=0,B=0,A=0,I=0,O=0,F=0,R=0,_=0;q.sort(mN);for(let T=0,f=q.length;T<f;T++){let h=q[T],v=h.color,p=h.intensity,n=h.distance,x=null;if(h.shadow&&h.shadow.map)if(h.shadow.map.texture.format===Q6)x=h.shadow.map.texture;else x=h.shadow.map.depthTexture||h.shadow.map.texture;if(h.isAmbientLight)H+=v.r*p,N+=v.g*p,G+=v.b*p;else if(h.isSunLight){let s=Q.get(h);if(s.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let l=h.shadow,a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize.copy(l.mapSize).multiply(l.getFrameExtents()),Z.sunShadow[V]=a,Z.sunShadowMap[V]=x;let T0=l.getViewportCount();for(let A0=0;A0<T0;A0++)Z.sunShadowMatrix[M+A0]=l.getMatrix(A0),Z.sunShadowCascade[M+A0]=l._cascadeData[A0];M+=T0,V++}Z.sun[D]=s,D++}else if(h.isDirectionalLight){let s=Q.get(h);if(s.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let l=h.shadow,a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize=l.mapSize,Z.directionalShadow[k]=a,Z.directionalShadowMap[k]=x,Z.directionalShadowMatrix[k]=h.shadow.matrix,I++}Z.directional[k]=s,k++}else if(h.isSpotLight){let s=Q.get(h);s.position.setFromMatrixPosition(h.matrixWorld),s.color.copy(v).multiplyScalar(p),s.distance=n,s.coneCos=Math.cos(h.angle),s.penumbraCos=Math.cos(h.angle*(1-h.penumbra)),s.decay=h.decay,Z.spot[P]=s;let l=h.shadow;if(h.map){if(Z.spotLightMap[R]=h.map,R++,l.updateMatrices(h),h.castShadow)_++}if(Z.spotLightMatrix[P]=l.matrix,h.castShadow){let a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize=l.mapSize,Z.spotShadow[P]=a,Z.spotShadowMap[P]=x,F++}P++}else if(h.isRectAreaLight){let s=Q.get(h);s.color.copy(v).multiplyScalar(p),s.halfWidth.set(h.width*0.5,0,0),s.halfHeight.set(0,h.height*0.5,0),Z.rectArea[B]=s,B++}else if(h.isPointLight){let s=Q.get(h);if(s.color.copy(h.color).multiplyScalar(h.intensity),s.distance=h.distance,s.decay=h.decay,h.castShadow){let l=h.shadow,a=$.get(h);a.shadowIntensity=l.intensity,a.shadowBias=l.bias,a.shadowNormalBias=l.normalBias,a.shadowRadius=l.radius,a.shadowMapSize=l.mapSize,a.shadowCameraNear=l.camera.near,a.shadowCameraFar=l.camera.far,Z.pointShadow[E]=a,Z.pointShadowMap[E]=x,Z.pointShadowMatrix[E]=h.shadow.matrix,O++}Z.point[E]=s,E++}else if(h.isHemisphereLight){let s=Q.get(h);s.skyColor.copy(h.color).multiplyScalar(p),s.groundColor.copy(h.groundColor).multiplyScalar(p),Z.hemi[A]=s,A++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=z0.LTC_FLOAT_1,Z.rectAreaLTC2=z0.LTC_FLOAT_2;else Z.rectAreaLTC1=z0.LTC_HALF_1,Z.rectAreaLTC2=z0.LTC_HALF_2;Z.ambient[0]=H,Z.ambient[1]=N,Z.ambient[2]=G;let j=Z.hash;if(j.sunLength!==D||j.directionalLength!==k||j.pointLength!==E||j.spotLength!==P||j.rectAreaLength!==B||j.hemiLength!==A||j.numSunShadows!==V||j.numDirectionalShadows!==I||j.numPointShadows!==O||j.numSpotShadows!==F||j.numSpotMaps!==R)Z.sun.length=D,Z.directional.length=k,Z.spot.length=P,Z.rectArea.length=B,Z.point.length=E,Z.hemi.length=A,Z.sunShadow.length=V,Z.sunShadowMap.length=V,Z.sunShadowMatrix.length=M,Z.sunShadowCascade.length=M,Z.directionalShadow.length=I,Z.directionalShadowMap.length=I,Z.directionalShadowMatrix.length=I,Z.pointShadow.length=O,Z.pointShadowMap.length=O,Z.pointShadowMatrix.length=O,Z.spotShadow.length=F,Z.spotShadowMap.length=F,Z.spotLightMatrix.length=F+R-_,Z.spotLightMap.length=R,Z.numSpotLightShadowsWithMaps=_,j.sunLength=D,j.directionalLength=k,j.pointLength=E,j.spotLength=P,j.rectAreaLength=B,j.hemiLength=A,j.numSunShadows=V,j.numDirectionalShadows=I,j.numPointShadows=O,j.numSpotShadows=F,j.numSpotMaps=R,Z.version=pN++}function Y(q,H){let N=0,G=0,D=0,V=0,M=0,k=0,E=H.matrixWorldInverse;for(let P=0,B=q.length;P<B;P++){let A=q[P];if(A.isSunLight){let I=Z.sun[N];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(E),N++}else if(A.isDirectionalLight){let I=Z.directional[G];I.direction.setFromMatrixPosition(A.matrixWorld),K.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(E),G++}else if(A.isSpotLight){let I=Z.spot[V];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(A.matrixWorld),K.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(E),V++}else if(A.isRectAreaLight){let I=Z.rectArea[M];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(E),W.identity(),X.copy(A.matrixWorld),X.premultiply(E),W.extractRotation(X),I.halfWidth.set(A.width*0.5,0,0),I.halfHeight.set(0,A.height*0.5,0),I.halfWidth.applyMatrix4(W),I.halfHeight.applyMatrix4(W),M++}else if(A.isPointLight){let I=Z.point[D];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(E),D++}else if(A.isHemisphereLight){let I=Z.hemi[k];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(E),k++}}}return{setup:U,setupView:Y,state:Z}}function g5(J){let Q=new uN(J),$=[],Z=[],K=[];function X(N){H.camera=N,$.length=0,Z.length=0,K.length=0}function W(N){if(N.isLightProbeGrid)K.push(N);else $.push(N)}function U(N){Z.push(N)}function Y(){Q.setup($),K.sort((N,G)=>N.priority-G.priority||N.id-G.id)}function q(N){Q.setupView($,N)}let H={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:X,state:H,setupLights:Y,setupLightsView:q,pushLight:W,pushShadow:U}}function dN(J){let Q=new WeakMap;function $(K,X=0){let W=Q.get(K),U;if(W===void 0)U=new g5(J),Q.set(K,[U]);else if(X>=W.length)U=new g5(J),W.push(U);else U=W[X];return U}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var lN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cN=`uniform sampler2D shadow_pass;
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
}`,nN=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],sN=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],p5=new z8,xJ=new w,gK=new w;function iN(J,Q,$){let Z=new o7,K=new o,X=new o,W=new S8,U=new MK,Y=new BK,q={},H=$.maxTextureSize,N={[b6]:U9,[U9]:b6,[t8]:t8},G=new L7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new o},radius:{value:4}},vertexShader:lN,fragmentShader:cN}),D=G.clone();D.defines.HORIZONTAL_PASS=1;let V=new h8;V.setAttribute("position",new F9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new Z0(V,G),k=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=RJ;let E=this.type;this.render=function(O,F,R){if(k.enabled===!1)return;if(k.autoUpdate===!1&&k.needsUpdate===!1)return;if(O.length===0)return;if(this.type===_Q)n0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=RJ;let _=J.getRenderTarget(),j=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),f=J.state;if(f.setBlending(r7),f.buffers.depth.getReversed()===!0)f.buffers.color.setClear(0,0,0,0);else f.buffers.color.setClear(1,1,1,1);f.buffers.depth.setTest(!0),f.setScissorTest(!1);let h=E!==this.type;if(h)F.traverse(function(v){if(v.material)if(Array.isArray(v.material))v.material.forEach((p)=>p.needsUpdate=!0);else v.material.needsUpdate=!0});for(let v=0,p=O.length;v<p;v++){let n=O[v],x=n.shadow;if(x===void 0){n0("WebGLShadowMap:",n,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;K.copy(x.mapSize);let s=x.getFrameExtents();if(K.multiply(s),X.copy(x.mapSize),K.x>H||K.y>H){if(K.x>H)X.x=Math.floor(H/s.x),K.x=X.x*s.x,x.mapSize.x=X.x;if(K.y>H)X.y=Math.floor(H/s.y),K.y=X.y*s.y,x.mapSize.y=X.y}let l=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=l,x.map===null||h===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===y6){if(n.isPointLight){n0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new I9(K.x,K.y,{format:Q6,type:t9,minFilter:C9,magFilter:C9,generateMipmaps:!1}),x.map.texture.name=n.name+".shadowMap",x.map.depthTexture=new y7(K.x,K.y,r9),x.map.depthTexture.name=n.name+".shadowMapDepth",x.map.depthTexture.format=J6,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=L9,x.map.depthTexture.magFilter=L9}else{if(n.isPointLight)x.map=new H$(K.x),x.map.depthTexture=new nQ(K.x,S7);else x.map=new I9(K.x,K.y),x.map.depthTexture=new y7(K.x,K.y,S7);if(x.map.depthTexture.name=n.name+".shadowMap",x.map.depthTexture.format=J6,this.type===RJ)x.map.depthTexture.compareFunction=l?$K:QK,x.map.depthTexture.minFilter=C9,x.map.depthTexture.magFilter=C9;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=L9,x.map.depthTexture.magFilter=L9}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==K.x||x.map.height!==K.y))x.map.setSize(K.x,K.y);let a=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(n.isPointLight!==!0)x.updateMatrices(n,R);let T0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:R.layers;for(let A0=0;A0<a;A0++){let e=x.getCamera(A0);if(n.isPointLight){let{camera:W0,matrix:j0}=x,p0=n.distance||W0.far;if(p0!==W0.far)W0.far=p0,W0.updateProjectionMatrix();xJ.setFromMatrixPosition(n.matrixWorld),W0.position.copy(xJ),gK.copy(W0.position),gK.add(nN[A0]),W0.up.copy(sN[A0]),W0.lookAt(gK),W0.updateMatrixWorld(),j0.makeTranslation(-xJ.x,-xJ.y,-xJ.z),p5.multiplyMatrices(W0.projectionMatrix,W0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(p5,W0.coordinateSystem,W0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,A0),J.clear();else{if(A0===0)J.setRenderTarget(x.map),J.clear();let W0=x.getViewport(A0);W.set(X.x*W0.x,X.y*W0.y,X.x*W0.z,X.y*W0.w),f.viewport(W)}Z=x.getFrustum(A0),A(F,R,e,n,T0,this.type)}if(x.isPointLightShadow!==!0&&this.type===y6)P(x,R);x.needsUpdate=!1}E=this.type,k.needsUpdate=!1,J.setRenderTarget(_,j,T)};function P(O,F){let R=Q.update(M);if(G.defines.VSM_SAMPLES!==O.blurSamples)G.defines.VSM_SAMPLES=O.blurSamples,D.defines.VSM_SAMPLES=O.blurSamples,G.needsUpdate=!0,D.needsUpdate=!0;if(O.mapPass===null)O.mapPass=new I9(K.x,K.y,{format:Q6,type:t9});else if(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)O.mapPass.setSize(O.map.width,O.map.height);G.uniforms.shadow_pass.value=O.map.depthTexture,G.uniforms.resolution.value.set(O.map.width,O.map.height),G.uniforms.radius.value=O.radius,J.setRenderTarget(O.mapPass),J.clear(),J.renderBufferDirect(F,null,R,G,M,null),D.uniforms.shadow_pass.value=O.mapPass.texture,D.uniforms.resolution.value.set(O.map.width,O.map.height),D.uniforms.radius.value=O.radius,J.setRenderTarget(O.map),J.clear(),J.renderBufferDirect(F,null,R,D,M,null)}function B(O,F,R,_){let j=null,T=R.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(T!==void 0)j=T;else if(j=R.isPointLight===!0?Y:U,J.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let f=j.uuid,h=F.uuid,v=q[f];if(v===void 0)v={},q[f]=v;let p=v[h];if(p===void 0)p=j.clone(),v[h]=p,F.addEventListener("dispose",I);j=p}if(j.visible=F.visible,j.wireframe=F.wireframe,_===y6)j.side=F.shadowSide!==null?F.shadowSide:F.side;else j.side=F.shadowSide!==null?F.shadowSide:N[F.side];if(j.alphaMap=F.alphaMap,j.alphaTest=F.alphaToCoverage===!0?0.5:F.alphaTest,j.map=F.map,j.clipShadows=F.clipShadows,j.clippingPlanes=F.clippingPlanes,j.clipIntersection=F.clipIntersection,j.displacementMap=F.displacementMap,j.displacementScale=F.displacementScale,j.displacementBias=F.displacementBias,j.wireframeLinewidth=F.wireframeLinewidth,j.linewidth=F.linewidth,R.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let f=J.properties.get(j);f.light=R}return j}function A(O,F,R,_,j,T){if(O.visible===!1)return;if(O.layers.test(j)&&(O.isMesh||O.isLine||O.isPoints)){if((O.castShadow||O.receiveShadow&&T===y6)&&(!O.frustumCulled||O.intersectsFrustum(Z))){O.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,O.matrixWorld);let v=Q.update(O),p=O.material;if(Array.isArray(p)){let n=v.groups;for(let x=0,s=n.length;x<s;x++){let l=n[x],a=p[l.materialIndex];if(a&&a.visible){let T0=B(O,a,_,T);O.onBeforeShadow(J,O,F,R,v,T0,l),J.renderBufferDirect(R,null,v,T0,O,l),O.onAfterShadow(J,O,F,R,v,T0,l)}}}else if(p.visible){let n=B(O,p,_,T);O.onBeforeShadow(J,O,F,R,v,n,null),J.renderBufferDirect(R,null,v,n,O,null),O.onAfterShadow(J,O,F,R,v,n,null)}}}let h=O.children;for(let v=0,p=h.length;v<p;v++)A(h[v],F,R,_,j,T)}function I(O){O.target.removeEventListener("dispose",I);for(let R in q){let _=q[R],j=O.target.uuid;if(j in _)_[j].dispose(),delete _[j]}}}function oN(J,Q){function $(){let S=!1,r=new S8,$0=null,Y0=new S8(0,0,0,0);return{setMask:function(O0){if($0!==O0&&!S)J.colorMask(O0,O0,O0,O0),$0=O0},setLocked:function(O0){S=O0},setClear:function(O0,M0,I0,N0,Q8){if(Q8===!0)O0*=N0,M0*=N0,I0*=N0;if(r.set(O0,M0,I0,N0),Y0.equals(r)===!1)J.clearColor(O0,M0,I0,N0),Y0.copy(r)},reset:function(){S=!1,$0=null,Y0.set(-1,0,0,0)}}}function Z(){let S=!1,r=!1,$0=null,Y0=null,O0=null;return{setReversed:function(M0){if(r!==M0){let I0=Q.get("EXT_clip_control");if(M0)I0.clipControlEXT(I0.LOWER_LEFT_EXT,I0.ZERO_TO_ONE_EXT);else I0.clipControlEXT(I0.LOWER_LEFT_EXT,I0.NEGATIVE_ONE_TO_ONE_EXT);r=M0;let N0=O0;O0=null,this.setClear(N0)}},getReversed:function(){return r},setTest:function(M0){if(M0)P0(J.DEPTH_TEST);else E8(J.DEPTH_TEST)},setMask:function(M0){if($0!==M0&&!S)J.depthMask(M0),$0=M0},setFunc:function(M0){if(r)M0=X5[M0];if(Y0!==M0){switch(M0){case SW:J.depthFunc(J.NEVER);break;case jW:J.depthFunc(J.ALWAYS);break;case vW:J.depthFunc(J.LESS);break;case YZ:J.depthFunc(J.LEQUAL);break;case fW:J.depthFunc(J.EQUAL);break;case yW:J.depthFunc(J.GEQUAL);break;case bW:J.depthFunc(J.GREATER);break;case hW:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Y0=M0}},setLocked:function(M0){S=M0},setClear:function(M0){if(O0!==M0){if(O0=M0,r)M0=1-M0;J.clearDepth(M0)}},reset:function(){S=!1,$0=null,Y0=null,O0=null,r=!1}}}function K(){let S=!1,r=null,$0=null,Y0=null,O0=null,M0=null,I0=null,N0=null,Q8=null;return{setTest:function(b0){if(!S)if(b0)P0(J.STENCIL_TEST);else E8(J.STENCIL_TEST)},setMask:function(b0){if(r!==b0&&!S)J.stencilMask(b0),r=b0},setFunc:function(b0,L0,W8){if($0!==b0||Y0!==L0||O0!==W8)J.stencilFunc(b0,L0,W8),$0=b0,Y0=L0,O0=W8},setOp:function(b0,L0,W8){if(M0!==b0||I0!==L0||N0!==W8)J.stencilOp(b0,L0,W8),M0=b0,I0=L0,N0=W8},setLocked:function(b0){S=b0},setClear:function(b0){if(Q8!==b0)J.clearStencil(b0),Q8=b0},reset:function(){S=!1,r=null,$0=null,Y0=null,O0=null,M0=null,I0=null,N0=null,Q8=null}}}let X=new $,W=new Z,U=new K,Y={},q=new WeakMap,H={},N={},G={},D=new WeakMap,V=[],M=null,k=!1,E=null,P=null,B=null,A=null,I=null,O=null,F=null,R=new a0(0,0,0),_=0,j=!1,T=null,f=null,h=null,v=null,p=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,s=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)s=parseFloat(/^WebGL (\d)/.exec(l)[1]),x=s>=1;else if(l.indexOf("OpenGL ES")!==-1)s=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),x=s>=2;let a=null,T0={},A0=J.getParameter(J.SCISSOR_BOX),e=J.getParameter(J.VIEWPORT),W0=new S8().fromArray(A0),j0=new S8().fromArray(e);function p0(S,r,$0,Y0){let O0=new Uint8Array(4),M0=J.createTexture();J.bindTexture(S,M0),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let I0=0;I0<$0;I0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(r,0,J.RGBA,1,1,Y0,0,J.RGBA,J.UNSIGNED_BYTE,O0);else J.texImage2D(r+I0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,O0);return M0}let g0={};g0[J.TEXTURE_2D]=p0(J.TEXTURE_2D,J.TEXTURE_2D,1),g0[J.TEXTURE_CUBE_MAP]=p0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),g0[J.TEXTURE_2D_ARRAY]=p0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),g0[J.TEXTURE_3D]=p0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),X.setClear(0,0,0,1),W.setClear(1),U.setClear(0),P0(J.DEPTH_TEST),W.setFunc(YZ),m0(!1),h0(XZ),P0(J.CULL_FACE),C0(r7);function P0(S){if(H[S]!==!0)J.enable(S),H[S]=!0}function E8(S){if(H[S]!==!1)J.disable(S),H[S]=!1}function Z8(S,r){if(S===J.FRAMEBUFFER){if(G[J.DRAW_FRAMEBUFFER]===r&&G[J.READ_FRAMEBUFFER]===r)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,r),G[J.DRAW_FRAMEBUFFER]=r,G[J.READ_FRAMEBUFFER]=r,!0}if(G[S]===r)return!1;return J.bindFramebuffer(S,r),G[S]=r,!0}function c0(S){if(S===J.FRAMEBUFFER)S=J.DRAW_FRAMEBUFFER;return G[S]||null}function N8(S,r){let $0=V,Y0=!1;if(S){if($0=D.get(r),$0===void 0)$0=[],D.set(r,$0);let O0=S.textures;if($0.length!==O0.length||$0[0]!==J.COLOR_ATTACHMENT0){for(let M0=0,I0=O0.length;M0<I0;M0++)$0[M0]=J.COLOR_ATTACHMENT0+M0;$0.length=O0.length,Y0=!0}}else if($0[0]!==J.BACK)$0[0]=J.BACK,Y0=!0;if(Y0)J.drawBuffers($0)}function Q0(S){if(M!==S)return J.useProgram(S),M=S,!0;return!1}let q0={[h6]:J.FUNC_ADD,[NW]:J.FUNC_SUBTRACT,[FW]:J.FUNC_REVERSE_SUBTRACT};q0[EW]=J.MIN,q0[DW]=J.MAX;let G0={[kW]:J.ZERO,[VW]:J.ONE,[RW]:J.SRC_COLOR,[LW]:J.SRC_ALPHA,[CW]:J.SRC_ALPHA_SATURATE,[AW]:J.DST_COLOR,[MW]:J.DST_ALPHA,[OW]:J.ONE_MINUS_SRC_COLOR,[zW]:J.ONE_MINUS_SRC_ALPHA,[PW]:J.ONE_MINUS_DST_COLOR,[BW]:J.ONE_MINUS_DST_ALPHA,[_W]:J.CONSTANT_COLOR,[IW]:J.ONE_MINUS_CONSTANT_COLOR,[wW]:J.CONSTANT_ALPHA,[TW]:J.ONE_MINUS_CONSTANT_ALPHA};function C0(S,r,$0,Y0,O0,M0,I0,N0,Q8,b0){if(S===r7){if(k===!0)E8(J.BLEND),k=!1;return}if(k===!1)P0(J.BLEND),k=!0;if(S!==GW){if(S!==E||b0!==j){if(P!==h6||I!==h6)J.blendEquation(J.FUNC_ADD),P=h6,I=h6;if(b0)switch(S){case OJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case O9:J.blendFunc(J.ONE,J.ONE);break;case WZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case UZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:l0("WebGLState: Invalid blending: ",S);break}else switch(S){case OJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case O9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case WZ:l0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case UZ:l0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:l0("WebGLState: Invalid blending: ",S);break}B=null,A=null,O=null,F=null,R.set(0,0,0),_=0,E=S,j=b0}return}if(O0=O0||r,M0=M0||$0,I0=I0||Y0,r!==P||O0!==I)J.blendEquationSeparate(q0[r],q0[O0]),P=r,I=O0;if($0!==B||Y0!==A||M0!==O||I0!==F)J.blendFuncSeparate(G0[$0],G0[Y0],G0[M0],G0[I0]),B=$0,A=Y0,O=M0,F=I0;if(N0.equals(R)===!1||Q8!==_)J.blendColor(N0.r,N0.g,N0.b,Q8),R.copy(N0),_=Q8;E=S,j=!1}function _0(S,r){S.side===t8?E8(J.CULL_FACE):P0(J.CULL_FACE);let $0=S.side===U9;if(r)$0=!$0;m0($0),S.blending===OJ&&S.transparent===!1?C0(r7):C0(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),W.setFunc(S.depthFunc),W.setTest(S.depthTest),W.setMask(S.depthWrite),X.setMask(S.colorWrite);let Y0=S.stencilWrite;if(U.setTest(Y0),Y0)U.setMask(S.stencilWriteMask),U.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),U.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);X8(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?P0(J.SAMPLE_ALPHA_TO_COVERAGE):E8(J.SAMPLE_ALPHA_TO_COVERAGE)}function m0(S){if(T!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);T=S}}function h0(S){if(S!==qW){if(P0(J.CULL_FACE),S!==f)if(S===XZ)J.cullFace(J.BACK);else if(S===HW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else E8(J.CULL_FACE);f=S}function U8(S){if(S!==h){if(x)J.lineWidth(S);h=S}}function X8(S,r,$0){if(S){if(P0(J.POLYGON_OFFSET_FILL),v!==r||p!==$0){if(v=r,p=$0,W.getReversed())r=-r,$0=-$0;J.polygonOffset(r,$0)}}else E8(J.POLYGON_OFFSET_FILL)}function O8(S){if(S)P0(J.SCISSOR_TEST);else E8(J.SCISSOR_TEST)}function b(S){if(S===void 0)S=J.TEXTURE0+n-1;if(a!==S)J.activeTexture(S),a=S}function d8(S,r,$0){if($0===void 0)if(a===null)$0=J.TEXTURE0+n-1;else $0=a;let Y0=T0[$0];if(Y0===void 0)Y0={type:void 0,texture:void 0},T0[$0]=Y0;if(Y0.type!==S||Y0.texture!==r){if(a!==$0)J.activeTexture($0),a=$0;J.bindTexture(S,r||g0[S]),Y0.type=S,Y0.texture=r}}function e0(){let S=T0[a];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function f8(){try{J.compressedTexImage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function E0(){try{J.compressedTexImage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function B8(){try{J.texSubImage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function s0(){try{J.texSubImage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function o0(){try{J.compressedTexSubImage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function l8(){try{J.compressedTexSubImage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function C(){try{J.texStorage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function L(){try{J.texStorage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function m(){try{J.texImage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function K0(){try{J.texImage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function J0(S){if(N[S]!==void 0)return N[S];else return J.getParameter(S)}function H0(S,r){if(N[S]!==r)J.pixelStorei(S,r),N[S]=r}function D0(S){if(W0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),W0.copy(S)}function i(S){if(j0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),j0.copy(S)}function t(S,r){let $0=q.get(r);if($0===void 0)$0=new WeakMap,q.set(r,$0);let Y0=$0.get(S);if(Y0===void 0)Y0=J.getUniformBlockIndex(r,S.name),J.uniformBlockBinding(r,Y0,Y0),$0.set(S,Y0)}function F0(S,r,$0){let O0=q.get(r).get(S);if(Y[O0]!==$0)J.bindBufferBase(J.UNIFORM_BUFFER,O0,$0),Y[O0]=$0}function u0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),W.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),H={},N={},a=null,T0={},G={},Y={},D=new WeakMap,V=[],M=null,k=!1,E=null,P=null,B=null,A=null,I=null,O=null,F=null,R=new a0(0,0,0),_=0,j=!1,T=null,f=null,h=null,v=null,p=null,W0.set(0,0,J.canvas.width,J.canvas.height),j0.set(0,0,J.canvas.width,J.canvas.height),X.reset(),W.reset(),U.reset()}return{buffers:{color:X,depth:W,stencil:U},enable:P0,disable:E8,bindFramebuffer:Z8,getBoundFramebuffer:c0,drawBuffers:N8,useProgram:Q0,setBlending:C0,setMaterial:_0,setFlipSided:m0,setCullFace:h0,setLineWidth:U8,setPolygonOffset:X8,setScissorTest:O8,activeTexture:b,bindTexture:d8,unbindTexture:e0,compressedTexImage2D:f8,compressedTexImage3D:E0,texImage2D:m,texImage3D:K0,pixelStorei:H0,getParameter:J0,updateUBOMapping:t,uniformBlockBinding:F0,texStorage2D:C,texStorage3D:L,texSubImage2D:B8,texSubImage3D:s0,compressedTexSubImage2D:o0,compressedTexSubImage3D:l8,scissor:D0,viewport:i,reset:u0}}function aN(J,Q,$,Z,K,X,W){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new o,H=new WeakMap,N=new Set,G,D=new WeakMap,V=new Set,M=new FinalizationRegistry((C)=>V.delete(C)),k=!1;try{k=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function E(C,L){return k?new OffscreenCanvas(C,L):NJ("canvas")}function P(C,L,m){let K0=1,J0=l8(C);if(J0.width>m||J0.height>m)K0=m/Math.max(J0.width,J0.height);if(K0<1)if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&C instanceof VideoFrame){let H0=Math.floor(K0*J0.width),D0=Math.floor(K0*J0.height);if(G===void 0)G=E(H0,D0);let i=L?E(H0,D0):G;return i.width=H0,i.height=D0,i.getContext("2d").drawImage(C,0,0,H0,D0),n0("WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+H0+"x"+D0+")."),i}else{if("data"in C)n0("WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return C}return C}function B(C){if(C.type===r9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function A(C){J.generateMipmap(C)}function I(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function O(C,L,m,K0,J0,H0=!1){if(C!==null){if(J[C]!==void 0)return J[C];n0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let D0;if(K0){if(D0=Q.get("EXT_texture_norm16"),!D0)n0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let i=L;if(L===J.RED){if(m===J.FLOAT)i=J.R32F;if(m===J.HALF_FLOAT)i=J.R16F;if(m===J.UNSIGNED_BYTE)i=J.R8;if(m===J.UNSIGNED_SHORT&&D0)i=D0.R16_EXT;if(m===J.SHORT&&D0)i=D0.R16_SNORM_EXT}if(L===J.RED_INTEGER){if(m===J.UNSIGNED_BYTE)i=J.R8UI;if(m===J.UNSIGNED_SHORT)i=J.R16UI;if(m===J.UNSIGNED_INT)i=J.R32UI;if(m===J.BYTE)i=J.R8I;if(m===J.SHORT)i=J.R16I;if(m===J.INT)i=J.R32I}if(L===J.RG){if(m===J.FLOAT)i=J.RG32F;if(m===J.HALF_FLOAT)i=J.RG16F;if(m===J.UNSIGNED_BYTE)i=J.RG8;if(m===J.UNSIGNED_SHORT&&D0)i=D0.RG16_EXT;if(m===J.SHORT&&D0)i=D0.RG16_SNORM_EXT}if(L===J.RG_INTEGER){if(m===J.UNSIGNED_BYTE)i=J.RG8UI;if(m===J.UNSIGNED_SHORT)i=J.RG16UI;if(m===J.UNSIGNED_INT)i=J.RG32UI;if(m===J.BYTE)i=J.RG8I;if(m===J.SHORT)i=J.RG16I;if(m===J.INT)i=J.RG32I}if(L===J.RGB_INTEGER){if(m===J.UNSIGNED_BYTE)i=J.RGB8UI;if(m===J.UNSIGNED_SHORT)i=J.RGB16UI;if(m===J.UNSIGNED_INT)i=J.RGB32UI;if(m===J.BYTE)i=J.RGB8I;if(m===J.SHORT)i=J.RGB16I;if(m===J.INT)i=J.RGB32I}if(L===J.RGBA_INTEGER){if(m===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(m===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(m===J.UNSIGNED_INT)i=J.RGBA32UI;if(m===J.BYTE)i=J.RGBA8I;if(m===J.SHORT)i=J.RGBA16I;if(m===J.INT)i=J.RGBA32I}if(L===J.RGB){if(m===J.UNSIGNED_SHORT&&D0)i=D0.RGB16_EXT;if(m===J.SHORT&&D0)i=D0.RGB16_SNORM_EXT;if(m===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5;if(m===J.UNSIGNED_INT_10F_11F_11F_REV)i=J.R11F_G11F_B10F}if(L===J.RGBA){let t=H0?JK:H8.getTransfer(J0);if(m===J.FLOAT)i=J.RGBA32F;if(m===J.HALF_FLOAT)i=J.RGBA16F;if(m===J.UNSIGNED_BYTE)i=t===I8?J.SRGB8_ALPHA8:J.RGBA8;if(m===J.UNSIGNED_SHORT&&D0)i=D0.RGBA16_EXT;if(m===J.SHORT&&D0)i=D0.RGBA16_SNORM_EXT;if(m===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(m===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function F(C,L){let m;if(C){if(L===null||L===S7||L===e7)m=J.DEPTH24_STENCIL8;else if(L===r9)m=J.DEPTH32F_STENCIL8;else if(L===AJ)m=J.DEPTH24_STENCIL8,n0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(L===null||L===S7||L===e7)m=J.DEPTH_COMPONENT24;else if(L===r9)m=J.DEPTH_COMPONENT32F;else if(L===AJ)m=J.DEPTH_COMPONENT16;return m}function R(C,L){if(B(C)===!0||C.isFramebufferTexture&&C.minFilter!==L9&&C.minFilter!==C9)return Math.log2(Math.max(L.width,L.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return L.mipmaps.length;else return 1}function _(C){let L=new WeakRef(C);Z.get(C).__ref=L,V.add(L),M.register(C,L,L)}function j(C){let L=Z.get(C).__ref;if(L===void 0)return;V.delete(L),M.unregister(L)}function T(C){h(C.target)}function f(C){v(C.target)}function h(C){if(C.removeEventListener("dispose",T),j(C),n(C),C.isVideoTexture)H.delete(C);if(C.isHTMLTexture)N.delete(C)}function v(C){C.removeEventListener("dispose",f),j(C),s(C)}function p(){for(let C of V){let L=C.deref();if(L===void 0)continue;if(L.isRenderTarget===!0)v(L);else h(L)}V.clear(),N.clear()}function n(C){let L=Z.get(C);if(L.__webglInit===void 0)return;let m=C.source,K0=D.get(m);if(K0){let J0=K0[L.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)x(C);if(Object.keys(K0).length===0)D.delete(m)}Z.remove(C)}function x(C){let L=Z.get(C);J.deleteTexture(L.__webglTexture);let m=C.source,K0=D.get(m);delete K0[L.__cacheKey],W.memory.textures--}function s(C){let L=Z.get(C);if(L.__depthDisposeCallback)L.__depthDisposeCallback();let m=C.depthTexture;if(m&&m.renderTarget===C)h(m);if(C.isWebGLCubeRenderTarget)for(let J0=0;J0<6;J0++){if(Array.isArray(L.__webglFramebuffer[J0]))for(let H0=0;H0<L.__webglFramebuffer[J0].length;H0++)J.deleteFramebuffer(L.__webglFramebuffer[J0][H0]);else J.deleteFramebuffer(L.__webglFramebuffer[J0]);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer[J0])}else{if(Array.isArray(L.__webglFramebuffer))for(let J0=0;J0<L.__webglFramebuffer.length;J0++)J.deleteFramebuffer(L.__webglFramebuffer[J0]);else J.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer);if(L.__webglMultisampledFramebuffer)J.deleteFramebuffer(L.__webglMultisampledFramebuffer);if(L.__webglColorRenderbuffer){for(let J0=0;J0<L.__webglColorRenderbuffer.length;J0++)if(L.__webglColorRenderbuffer[J0])J.deleteRenderbuffer(L.__webglColorRenderbuffer[J0])}if(L.__webglDepthRenderbuffer)J.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let K0=C.textures;for(let J0=0,H0=K0.length;J0<H0;J0++){let D0=Z.get(K0[J0]);if(D0.__webglTexture)J.deleteTexture(D0.__webglTexture),W.memory.textures--;Z.remove(K0[J0])}Z.remove(C)}let l=0;function a(){l=0}function T0(){return l}function A0(C){l=C}function e(){let C=l;if(C>=K.maxTextures)n0("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+K.maxTextures);return l+=1,C}function W0(C){let L=[];return L.push(C.wrapS),L.push(C.wrapT),L.push(C.wrapR||0),L.push(C.magFilter),L.push(C.minFilter),L.push(C.anisotropy),L.push(C.internalFormat),L.push(C.format),L.push(C.type),L.push(C.generateMipmaps),L.push(C.mipmapsAutoUpdate),L.push(C.premultiplyAlpha),L.push(C.flipY),L.push(C.unpackAlignment),L.push(C.colorSpace),L.join()}function j0(C,L){let m=Z.get(C);if(C.isVideoTexture)s0(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&m.__version!==C.version){let K0=C.image;if(K0===null)n0("WebGLRenderer: Texture marked for update but no image data found.");else if(K0.complete===!1)n0("WebGLRenderer: Texture marked for update but image is incomplete");else{C0(m,C,L);return}}else if(C.isExternalTexture)m.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,m.__webglTexture,J.TEXTURE0+L)}function p0(C,L){let m=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&m.__version!==C.version){C0(m,C,L);return}else if(C.isExternalTexture)m.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,m.__webglTexture,J.TEXTURE0+L)}function g0(C,L){let m=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&m.__version!==C.version){C0(m,C,L);return}$.bindTexture(J.TEXTURE_3D,m.__webglTexture,J.TEXTURE0+L)}function P0(C,L){let m=Z.get(C);if(C.version>0&&m.__version!==C.version){_0(m,C,L);return}$.bindTexture(J.TEXTURE_CUBE_MAP,m.__webglTexture,J.TEXTURE0+L)}let E8={[BJ]:J.REPEAT,[IQ]:J.CLAMP_TO_EDGE,[mW]:J.MIRRORED_REPEAT},Z8={[L9]:J.NEAREST,[wQ]:J.NEAREST_MIPMAP_NEAREST,[DZ]:J.NEAREST_MIPMAP_LINEAR,[C9]:J.LINEAR,[uW]:J.LINEAR_MIPMAP_NEAREST,[x6]:J.LINEAR_MIPMAP_LINEAR},c0={[rW]:J.NEVER,[ZK]:J.ALWAYS,[tW]:J.LESS,[QK]:J.LEQUAL,[eW]:J.EQUAL,[$K]:J.GEQUAL,[J5]:J.GREATER,[Q5]:J.NOTEQUAL};function N8(C,L){let{magFilter:m,minFilter:K0}=L;if(L.type===r9&&L.format!==J6&&L.format!==V7&&Q.has("OES_texture_float_linear")===!1){if(m!==L9||K0!==L9&&K0!==wQ)o9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");m=L9,K0=K0!==L9&&K0!==C9&&L.mipmaps.length>0?wQ:L9}if(J.texParameteri(C,J.TEXTURE_WRAP_S,E8[L.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,E8[L.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,E8[L.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,Z8[m]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,Z8[K0]),L.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,c0[L.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===L9)return;if(L.minFilter!==DZ&&L.minFilter!==x6)return;if(L.type===r9&&Q.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||Z.get(L).__currentAnisotropy){let J0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,J0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,K.getMaxAnisotropy())),Z.get(L).__currentAnisotropy=L.anisotropy}}}function Q0(C,L){let m=!1;if(C.__webglInit===void 0)C.__webglInit=!0,L.addEventListener("dispose",T),_(L);let K0=L.source,J0=D.get(K0);if(J0===void 0)J0={},D.set(K0,J0);let H0=W0(L);if(H0!==C.__cacheKey){if(J0[H0]===void 0)J0[H0]={texture:J.createTexture(),usedTimes:0},W.memory.textures++,m=!0;J0[H0].usedTimes++;let D0=J0[C.__cacheKey];if(D0!==void 0){if(J0[C.__cacheKey].usedTimes--,D0.usedTimes===0)x(L)}C.__cacheKey=H0,C.__webglTexture=J0[H0].texture}return m}function q0(C,L,m){return Math.floor(Math.floor(C/m)/L)}function G0(C,L,m,K0){let H0=C.updateRanges;if(H0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,L.width,L.height,m,K0,L.data);else{H0.sort((u0,S)=>u0.start-S.start);let D0=0;for(let u0=1;u0<H0.length;u0++){let S=H0[D0],r=H0[u0],$0=S.start+S.count,Y0=q0(r.start,L.width,4),O0=q0(S.start,L.width,4);if(r.start<=$0+1&&Y0===O0&&q0(r.start+r.count-1,L.width,4)===Y0)S.count=Math.max(S.count,r.start+r.count-S.start);else++D0,H0[D0]=r}H0.length=D0+1;let i=$.getParameter(J.UNPACK_ROW_LENGTH),t=$.getParameter(J.UNPACK_SKIP_PIXELS),F0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,L.width);for(let u0=0,S=H0.length;u0<S;u0++){let r=H0[u0],$0=Math.floor(r.start/4),Y0=Math.ceil(r.count/4),O0=$0%L.width,M0=Math.floor($0/L.width),I0=Y0,N0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,O0),$.pixelStorei(J.UNPACK_SKIP_ROWS,M0),$.texSubImage2D(J.TEXTURE_2D,0,O0,M0,I0,1,m,K0,L.data)}C.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,i),$.pixelStorei(J.UNPACK_SKIP_PIXELS,t),$.pixelStorei(J.UNPACK_SKIP_ROWS,F0)}}function C0(C,L,m){let K0=J.TEXTURE_2D;if(L.isDataArrayTexture||L.isCompressedArrayTexture)K0=J.TEXTURE_2D_ARRAY;if(L.isData3DTexture)K0=J.TEXTURE_3D;let J0=Q0(C,L),H0=L.source;$.bindTexture(K0,C.__webglTexture,J.TEXTURE0+m);let D0=Z.get(H0);if(H0.version!==D0.__version||J0===!0){if($.activeTexture(J.TEXTURE0+m),(typeof ImageBitmap!=="undefined"&&L.image instanceof ImageBitmap)===!1){let N0=H8.getPrimaries(H8.workingColorSpace),Q8=L.colorSpace===$6?null:H8.getPrimaries(L.colorSpace),b0=L.colorSpace===$6||N0===Q8?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,b0)}$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment);let t=P(L.image,!1,K.maxTextureSize);t=o0(L,t);let F0=X.convert(L.format,L.colorSpace),u0=X.convert(L.type),S=O(L.internalFormat,F0,u0,L.normalized,L.colorSpace,L.isVideoTexture);N8(K0,L);let r,$0=L.mipmaps,Y0=L.isVideoTexture!==!0,O0=D0.__version===void 0||J0===!0,M0=H0.dataReady,I0=R(L,t);if(L.isDepthTexture){if(S=F(L.format===V7,L.type),O0)if(Y0)$.texStorage2D(J.TEXTURE_2D,1,S,t.width,t.height);else $.texImage2D(J.TEXTURE_2D,0,S,t.width,t.height,0,F0,u0,null)}else if(L.isDataTexture)if($0.length>0){if(Y0&&O0)$.texStorage2D(J.TEXTURE_2D,I0,S,$0[0].width,$0[0].height);for(let N0=0,Q8=$0.length;N0<Q8;N0++)if(r=$0[N0],Y0){if(M0)$.texSubImage2D(J.TEXTURE_2D,N0,0,0,r.width,r.height,F0,u0,r.data)}else $.texImage2D(J.TEXTURE_2D,N0,S,r.width,r.height,0,F0,u0,r.data);L.generateMipmaps=!1}else if(Y0){if(O0)$.texStorage2D(J.TEXTURE_2D,I0,S,t.width,t.height);if(M0)G0(L,t,F0,u0)}else $.texImage2D(J.TEXTURE_2D,0,S,t.width,t.height,0,F0,u0,t.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){if(Y0&&O0)$.texStorage3D(J.TEXTURE_2D_ARRAY,I0,S,$0[0].width,$0[0].height,t.depth);for(let N0=0,Q8=$0.length;N0<Q8;N0++)if(r=$0[N0],L.format!==k7)if(F0!==null)if(Y0){if(M0)if(L.layerUpdates.size>0){let b0=hK(r.width,r.height,L.format,L.type);for(let L0 of L.layerUpdates){let W8=r.data.subarray(L0*b0/r.data.BYTES_PER_ELEMENT,(L0+1)*b0/r.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,L0,r.width,r.height,1,F0,W8)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,r.width,r.height,t.depth,F0,r.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,N0,S,r.width,r.height,t.depth,0,r.data,0,0);else n0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(M0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,r.width,r.height,t.depth,F0,u0,r.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,N0,S,r.width,r.height,t.depth,0,F0,u0,r.data);if(L.layerUpdates.size>0)L.clearLayerUpdates()}else{if(Y0&&O0)$.texStorage2D(J.TEXTURE_2D,I0,S,$0[0].width,$0[0].height);for(let N0=0,Q8=$0.length;N0<Q8;N0++)if(r=$0[N0],L.format!==k7)if(F0!==null)if(Y0){if(M0)$.compressedTexSubImage2D(J.TEXTURE_2D,N0,0,0,r.width,r.height,F0,r.data)}else $.compressedTexImage2D(J.TEXTURE_2D,N0,S,r.width,r.height,0,r.data);else n0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(M0)$.texSubImage2D(J.TEXTURE_2D,N0,0,0,r.width,r.height,F0,u0,r.data)}else $.texImage2D(J.TEXTURE_2D,N0,S,r.width,r.height,0,F0,u0,r.data)}else if(L.isDataArrayTexture)if(Y0){if(O0)$.texStorage3D(J.TEXTURE_2D_ARRAY,I0,S,t.width,t.height,t.depth);if(M0)if(L.layerUpdates.size>0){let N0=hK(t.width,t.height,L.format,L.type);for(let Q8 of L.layerUpdates){let b0=t.data.subarray(Q8*N0/t.data.BYTES_PER_ELEMENT,(Q8+1)*N0/t.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,Q8,t.width,t.height,1,F0,u0,b0)}L.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,F0,u0,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,S,t.width,t.height,t.depth,0,F0,u0,t.data);else if(L.isData3DTexture)if(Y0){if(O0)$.texStorage3D(J.TEXTURE_3D,I0,S,t.width,t.height,t.depth);if(M0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,F0,u0,t.data)}else $.texImage3D(J.TEXTURE_3D,0,S,t.width,t.height,t.depth,0,F0,u0,t.data);else if(L.isFramebufferTexture){if(O0)if(Y0)$.texStorage2D(J.TEXTURE_2D,I0,S,t.width,t.height);else{let{width:N0,height:Q8}=t;for(let b0=0;b0<I0;b0++)$.texImage2D(J.TEXTURE_2D,b0,S,N0,Q8,0,F0,u0,null),N0>>=1,Q8>>=1}}else if(L.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let N0=J.canvas;if(N0.getAttribute("content")!=="drawable")N0.setAttribute("content","drawable");if(!t.hasAttribute("drawable"))t.setAttribute("drawable","");if(t.parentNode!==N0){N0.appendChild(t),N.add(L),N0.onpaint=(W8)=>{let y8=W8.changedElements;for(let B9 of N)if(y8.includes(B9.image))B9.needsUpdate=!0},N0.requestPaint();return}let Q8;try{Q8=N0.getElementImageDefaultSize(t)}catch(W8){if(W8.name!=="InvalidStateError")throw W8;N0.requestPaint();return}let b0=Math.ceil(Q8.width),L0=Math.ceil(Q8.height);if(b0===0||L0===0)return;if(O0||C.__width!==b0||C.__height!==L0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,b0,L0,0,J.RGBA,J.UNSIGNED_BYTE,null),C.__width=b0,C.__height=L0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,t,{width:b0,height:L0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if($0.length>0){if(Y0&&O0){let N0=l8($0[0]);$.texStorage2D(J.TEXTURE_2D,I0,S,N0.width,N0.height)}for(let N0=0,Q8=$0.length;N0<Q8;N0++)if(r=$0[N0],Y0){if(M0)$.texSubImage2D(J.TEXTURE_2D,N0,0,0,F0,u0,r)}else $.texImage2D(J.TEXTURE_2D,N0,S,F0,u0,r);L.generateMipmaps=!1}else if(Y0){if(O0){let N0=l8(t);$.texStorage2D(J.TEXTURE_2D,I0,S,N0.width,N0.height)}if(M0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,F0,u0,t)}else $.texImage2D(J.TEXTURE_2D,0,S,F0,u0,t);if(B(L)&&L.mipmapsAutoUpdate===!0)A(K0);if(D0.__version=H0.version,L.onUpdate)L.onUpdate(L)}C.__version=L.version}function _0(C,L,m){if(L.image.length!==6)return;let K0=Q0(C,L),J0=L.source;$.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+m);let H0=Z.get(J0);if(J0.version!==H0.__version||K0===!0){$.activeTexture(J.TEXTURE0+m);let D0=H8.getPrimaries(H8.workingColorSpace),i=L.colorSpace===$6?null:H8.getPrimaries(L.colorSpace),t=L.colorSpace===$6||D0===i?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,t);let F0=L.isCompressedTexture||L.image[0].isCompressedTexture,u0=L.image[0]&&L.image[0].isDataTexture,S=[];for(let L0=0;L0<6;L0++){if(!F0&&!u0)S[L0]=P(L.image[L0],!0,K.maxCubemapSize);else S[L0]=u0?L.image[L0].image:L.image[L0];S[L0]=o0(L,S[L0])}let r=S[0],$0=X.convert(L.format,L.colorSpace),Y0=X.convert(L.type),O0=O(L.internalFormat,$0,Y0,L.normalized,L.colorSpace),M0=L.isVideoTexture!==!0,I0=H0.__version===void 0||K0===!0,N0=J0.dataReady,Q8=R(L,r);N8(J.TEXTURE_CUBE_MAP,L);let b0;if(L.isDepthTexture){if(O0=F(L.format===V7,L.type),I0)if(M0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,O0,r.width,r.height);else for(let L0=0;L0<6;L0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,O0,r.width,r.height,0,$0,Y0,null)}else if(F0){if(M0&&I0)$.texStorage2D(J.TEXTURE_CUBE_MAP,Q8,O0,r.width,r.height);for(let L0=0;L0<6;L0++){b0=S[L0].mipmaps;for(let W8=0;W8<b0.length;W8++){let y8=b0[W8];if(L.format!==k7)if($0!==null)if(M0){if(N0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,W8,0,0,y8.width,y8.height,$0,y8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,W8,O0,y8.width,y8.height,0,y8.data);else n0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(M0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,W8,0,0,y8.width,y8.height,$0,Y0,y8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,W8,O0,y8.width,y8.height,0,$0,Y0,y8.data)}}}else{if(b0=L.mipmaps,M0&&I0){if(b0.length>0)Q8++;let L0=l8(S[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,Q8,O0,L0.width,L0.height)}for(let L0=0;L0<6;L0++)if(u0){if(M0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,S[L0].width,S[L0].height,$0,Y0,S[L0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,O0,S[L0].width,S[L0].height,0,$0,Y0,S[L0].data);for(let W8=0;W8<b0.length;W8++){let B9=b0[W8].image[L0].image;if(M0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,W8+1,0,0,B9.width,B9.height,$0,Y0,B9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,W8+1,O0,B9.width,B9.height,0,$0,Y0,B9.data)}}else{if(M0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,$0,Y0,S[L0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,O0,$0,Y0,S[L0]);for(let W8=0;W8<b0.length;W8++){let y8=b0[W8];if(M0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,W8+1,0,0,$0,Y0,y8.image[L0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,W8+1,O0,$0,Y0,y8.image[L0])}}}if(B(L)&&L.mipmapsAutoUpdate===!0)A(J.TEXTURE_CUBE_MAP);if(H0.__version=J0.version,L.onUpdate)L.onUpdate(L)}C.__version=L.version}function m0(C,L,m,K0,J0,H0){let D0=X.convert(m.format,m.colorSpace),i=X.convert(m.type),t=O(m.internalFormat,D0,i,m.normalized,m.colorSpace),F0=Z.get(L),u0=Z.get(m);if(u0.__renderTarget=L,!F0.__hasExternalTextures){let S=Math.max(1,L.width>>H0),r=Math.max(1,L.height>>H0);if(J0===J.TEXTURE_3D||J0===J.TEXTURE_2D_ARRAY)$.texImage3D(J0,H0,t,S,r,L.depth,0,D0,i,null);else $.texImage2D(J0,H0,t,S,r,0,D0,i,null)}if($.bindFramebuffer(J.FRAMEBUFFER,C),B8(L))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,K0,J0,u0.__webglTexture,0,E0(L));else if(J0===J.TEXTURE_2D||J0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,K0,J0,u0.__webglTexture,H0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function h0(C,L,m){if(J.bindRenderbuffer(J.RENDERBUFFER,C),L.depthBuffer){let K0=L.depthTexture,J0=K0&&K0.isDepthTexture?K0.type:null,H0=F(L.stencilBuffer,J0),D0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(B8(L))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(L),H0,L.width,L.height);else if(m)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(L),H0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,H0,L.width,L.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,C)}else{let K0=L.textures;for(let J0=0;J0<K0.length;J0++){let H0=K0[J0],D0=X.convert(H0.format,H0.colorSpace),i=X.convert(H0.type),t=O(H0.internalFormat,D0,i,H0.normalized,H0.colorSpace);if(B8(L))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(L),t,L.width,L.height);else if(m)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(L),t,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,t,L.width,L.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function U8(C,L,m){let K0=L.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,C),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J0=Z.get(L.depthTexture);J0.__renderTarget=L;let H0=K0?L.depthTexture.image[0]:L.depthTexture.image;if(!J0.__webglTexture||H0.width!==L.width||H0.height!==L.height)H0.width=L.width,H0.height=L.height,L.depthTexture.needsUpdate=!0;if(K0)P0(L.depthTexture,0);else j0(L.depthTexture,0);let D0=J0.__webglTexture,i=E0(L),t=K0?J.TEXTURE_CUBE_MAP_POSITIVE_X+m:J.TEXTURE_2D,F0=L.depthTexture.format===V7?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(L.depthTexture.format===J6)if(B8(L))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,F0,t,D0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,F0,t,D0,0);else if(L.depthTexture.format===V7)if(B8(L))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,F0,t,D0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,F0,t,D0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function X8(C){let L=Z.get(C),m=C.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==C.depthTexture){let K0=C.depthTexture;if(L.__depthDisposeCallback)L.__depthDisposeCallback();if(K0){let J0=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,K0.removeEventListener("dispose",J0)};K0.addEventListener("dispose",J0),L.__depthDisposeCallback=J0}L.__boundDepthTexture=K0}if(C.depthTexture&&!L.__autoAllocateDepthBuffer)if(m)for(let K0=0;K0<6;K0++)U8(L.__webglFramebuffer[K0],C,K0);else if(C.texture.mipmaps.length>0)U8(L.__webglFramebuffer[0],C,0);else U8(L.__webglFramebuffer,C,0);else if(m){L.__webglDepthbuffer=[];for(let K0=0;K0<6;K0++)if($.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[K0]),L.__webglDepthbuffer[K0]===void 0)L.__webglDepthbuffer[K0]=J.createRenderbuffer(),h0(L.__webglDepthbuffer[K0],C,!1);else{let J0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=L.__webglDepthbuffer[K0];J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,H0)}}else{if(C.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer);if(L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=J.createRenderbuffer(),h0(L.__webglDepthbuffer,C,!1);else{let J0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=L.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,H0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function O8(C,L,m){let K0=Z.get(C);if(L!==void 0)m0(K0.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(m!==void 0)X8(C)}function b(C){let L=C.texture,m=Z.get(C),K0=Z.get(L);C.addEventListener("dispose",f),_(C);let J0=C.textures,H0=C.isWebGLCubeRenderTarget===!0,D0=J0.length>1;if(!D0){if(K0.__webglTexture===void 0)K0.__webglTexture=J.createTexture();K0.__version=L.version,W.memory.textures++}if(H0){m.__webglFramebuffer=[];for(let i=0;i<6;i++)if(L.mipmaps.length>0){m.__webglFramebuffer[i]=[];for(let t=0;t<L.mipmaps.length;t++)m.__webglFramebuffer[i][t]=J.createFramebuffer()}else m.__webglFramebuffer[i]=J.createFramebuffer()}else{if(L.mipmaps.length>0){m.__webglFramebuffer=[];for(let i=0;i<L.mipmaps.length;i++)m.__webglFramebuffer[i]=J.createFramebuffer()}else m.__webglFramebuffer=J.createFramebuffer();if(D0)for(let i=0,t=J0.length;i<t;i++){let F0=Z.get(J0[i]);if(F0.__webglTexture===void 0)F0.__webglTexture=J.createTexture(),W.memory.textures++}if(C.samples>0&&B8(C)===!1){m.__webglMultisampledFramebuffer=J.createFramebuffer(),m.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,m.__webglMultisampledFramebuffer);for(let i=0;i<J0.length;i++){let t=J0[i];m.__webglColorRenderbuffer[i]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,m.__webglColorRenderbuffer[i]);let F0=X.convert(t.format,t.colorSpace),u0=X.convert(t.type),S=O(t.internalFormat,F0,u0,t.normalized,t.colorSpace,C.isXRRenderTarget===!0),r=E0(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,r,S,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+i,J.RENDERBUFFER,m.__webglColorRenderbuffer[i])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)m.__webglDepthRenderbuffer=J.createRenderbuffer(),h0(m.__webglDepthRenderbuffer,C,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(H0){$.bindTexture(J.TEXTURE_CUBE_MAP,K0.__webglTexture),N8(J.TEXTURE_CUBE_MAP,L);for(let i=0;i<6;i++)if(L.mipmaps.length>0)for(let t=0;t<L.mipmaps.length;t++)m0(m.__webglFramebuffer[i][t],C,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,t);else m0(m.__webglFramebuffer[i],C,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);if(B(L))A(J.TEXTURE_CUBE_MAP);else if(L.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}else if(D0){for(let i=0,t=J0.length;i<t;i++){let F0=J0[i],u0=Z.get(F0),S=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)S=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(S,u0.__webglTexture),N8(S,F0),m0(m.__webglFramebuffer,C,F0,J.COLOR_ATTACHMENT0+i,S,0),B(F0))A(S)}$.unbindTexture()}else{let i=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)i=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(i,K0.__webglTexture),N8(i,L),L.mipmaps.length>0)for(let t=0;t<L.mipmaps.length;t++)m0(m.__webglFramebuffer[t],C,L,J.COLOR_ATTACHMENT0,i,t);else m0(m.__webglFramebuffer,C,L,J.COLOR_ATTACHMENT0,i,0);if(B(L))A(i);else if(L.mipmaps.length>0)J.texParameteri(i,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}if(C.depthBuffer)X8(C)}function d8(C){let L=C.textures;for(let m=0,K0=L.length;m<K0;m++){let J0=L[m];if(B(J0)&&J0.mipmapsAutoUpdate===!0){let H0=I(C),D0=Z.get(J0).__webglTexture;$.bindTexture(H0,D0),A(H0),$.unbindTexture()}}}let e0=[];function f8(C){if(C.samples>0){if(B8(C)===!1){let{textures:L,width:m,height:K0}=C,J0=J.COLOR_BUFFER_BIT,H0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=Z.get(C),i=L.length>1;if(i)for(let F0=0;F0<L.length;F0++)$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,D0.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer);for(let F0=0;F0<L.length;F0++){if(C.resolveDepthBuffer){if(C.depthBuffer)J0|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)J0|=J.STENCIL_BUFFER_BIT}if(i){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[F0]);let u0=Z.get(L[F0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,u0,0)}if(J.blitFramebuffer(0,0,m,K0,0,0,m,K0,J0,J.NEAREST),Y===!0){if(e0.length=0,e0.push(J.COLOR_ATTACHMENT0+F0),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)e0.push(H0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,e0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),i)for(let F0=0;F0<L.length;F0++){$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[F0]);let u0=Z.get(L[F0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.TEXTURE_2D,u0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Y){let L=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[L])}}}function E0(C){return Math.min(K.maxSamples,C.samples)}function B8(C){let L=Z.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function s0(C){let L=W.render.frame;if(H.get(C)!==L)H.set(C,L),C.update()}function o0(C,L){let{colorSpace:m,format:K0,type:J0}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return L;if(m!==eZ&&m!==$6)if(H8.getTransfer(m)===I8){if(K0!==k7||J0!==x9)n0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else l0("WebGLTextures: Unsupported texture color space:",m);return L}function l8(C){if(typeof HTMLImageElement!=="undefined"&&C instanceof HTMLImageElement)q.width=C.naturalWidth||C.width,q.height=C.naturalHeight||C.height;else if(typeof VideoFrame!=="undefined"&&C instanceof VideoFrame)q.width=C.displayWidth,q.height=C.displayHeight;else q.width=C.width,q.height=C.height;return q}this.allocateTextureUnit=e,this.resetTextureUnits=a,this.getTextureUnits=T0,this.setTextureUnits=A0,this.setTexture2D=j0,this.setTexture2DArray=p0,this.setTexture3D=g0,this.setTextureCube=P0,this.rebindTextures=O8,this.setupRenderTarget=b,this.updateRenderTargetMipmap=d8,this.updateMultisampleRenderTarget=f8,this.setupDepthRenderbuffer=X8,this.setupFrameBufferTexture=m0,this.useMultisampledRTT=B8,this.dispose=p}function rN(J,Q){function $(Z,K=$6){let X,W=H8.getTransfer(K);if(Z===x9)return J.UNSIGNED_BYTE;if(Z===VZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===RZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===cW)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===nW)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===dW)return J.BYTE;if(Z===lW)return J.SHORT;if(Z===AJ)return J.UNSIGNED_SHORT;if(Z===kZ)return J.INT;if(Z===S7)return J.UNSIGNED_INT;if(Z===r9)return J.FLOAT;if(Z===t9)return J.HALF_FLOAT;if(Z===sW)return J.ALPHA;if(Z===iW)return J.RGB;if(Z===k7)return J.RGBA;if(Z===J6)return J.DEPTH_COMPONENT;if(Z===V7)return J.DEPTH_STENCIL;if(Z===oW)return J.RED;if(Z===OZ)return J.RED_INTEGER;if(Z===Q6)return J.RG;if(Z===LZ)return J.RG_INTEGER;if(Z===zZ)return J.RGBA_INTEGER;if(Z===TQ||Z===SQ||Z===jQ||Z===vQ)if(W===I8)if(X=Q.get("WEBGL_compressed_texture_s3tc_srgb"),X!==null){if(Z===TQ)return X.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===SQ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===jQ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===vQ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(X=Q.get("WEBGL_compressed_texture_s3tc"),X!==null){if(Z===TQ)return X.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===SQ)return X.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===jQ)return X.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===vQ)return X.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===MZ||Z===BZ||Z===AZ||Z===PZ)if(X=Q.get("WEBGL_compressed_texture_pvrtc"),X!==null){if(Z===MZ)return X.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===BZ)return X.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===AZ)return X.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===PZ)return X.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===CZ||Z===_Z||Z===IZ||Z===wZ||Z===TZ||Z===fQ||Z===SZ)if(X=Q.get("WEBGL_compressed_texture_etc"),X!==null){if(Z===CZ||Z===_Z)return W===I8?X.COMPRESSED_SRGB8_ETC2:X.COMPRESSED_RGB8_ETC2;if(Z===IZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:X.COMPRESSED_RGBA8_ETC2_EAC;if(Z===wZ)return X.COMPRESSED_R11_EAC;if(Z===TZ)return X.COMPRESSED_SIGNED_R11_EAC;if(Z===fQ)return X.COMPRESSED_RG11_EAC;if(Z===SZ)return X.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===jZ||Z===vZ||Z===fZ||Z===yZ||Z===bZ||Z===hZ||Z===xZ||Z===gZ||Z===pZ||Z===mZ||Z===uZ||Z===dZ||Z===lZ||Z===cZ)if(X=Q.get("WEBGL_compressed_texture_astc"),X!==null){if(Z===jZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:X.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===vZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:X.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===fZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:X.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===yZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:X.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===bZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:X.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===hZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:X.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===xZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:X.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===gZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:X.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===pZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:X.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===mZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:X.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===uZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:X.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===dZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:X.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===lZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:X.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===cZ)return W===I8?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:X.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===nZ||Z===sZ||Z===iZ)if(X=Q.get("EXT_texture_compression_bptc"),X!==null){if(Z===nZ)return W===I8?X.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:X.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===sZ)return X.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===iZ)return X.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===oZ||Z===aZ||Z===yQ||Z===rZ)if(X=Q.get("EXT_texture_compression_rgtc"),X!==null){if(Z===oZ)return X.COMPRESSED_RED_RGTC1_EXT;if(Z===aZ)return X.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===yQ)return X.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===rZ)return X.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===e7)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var tN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eN=`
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

}`;class ZU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new sQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new L7({vertexShader:tN,fragmentShader:eN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new Z0(new m9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KU extends e9{constructor(J,Q){super();let $=this,Z=null,K=1,X=null,W="local-floor",U=1,Y=null,q=null,H=null,N=null,G=null,D=null,V=typeof XRWebGLBinding!=="undefined",M=new ZU,k={},E=Q.getContextAttributes(),P=null,B=null,A=[],I=[],O=new o,F=null,R=null,_=new G9;_.viewport=new S8;let j=new G9;j.viewport=new S8;let T=[_,j],f=new fK,h=null,v=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let W0=A[e];if(W0===void 0)W0=new IJ,A[e]=W0;return W0.getTargetRaySpace()},this.getControllerGrip=function(e){let W0=A[e];if(W0===void 0)W0=new IJ,A[e]=W0;return W0.getGripSpace()},this.getHand=function(e){let W0=A[e];if(W0===void 0)W0=new IJ,A[e]=W0;return W0.getHandSpace()};function p(e){let W0=I.indexOf(e.inputSource);if(W0===-1)return;let j0=A[W0];if(j0!==void 0)j0.update(e.inputSource,e.frame,Y||X),j0.dispatchEvent({type:e.type,data:e.inputSource})}function n(){Z.removeEventListener("select",p),Z.removeEventListener("selectstart",p),Z.removeEventListener("selectend",p),Z.removeEventListener("squeeze",p),Z.removeEventListener("squeezestart",p),Z.removeEventListener("squeezeend",p),Z.removeEventListener("end",n),Z.removeEventListener("inputsourceschange",x);for(let e=0;e<A.length;e++){let W0=I[e];if(W0===null)continue;I[e]=null,A[e].disconnect(W0)}h=null,v=null,M.reset();for(let e in k)delete k[e];if(J.setRenderTarget(P),G=null,N=null,H=null,Z=null,B=null,A0.stop(),$.isPresenting=!1,J.setPixelRatio(F),J.setSize(O.width,O.height,!1),R!==null){let e=R.camera;e.fov=R.fov,e.zoom=R.zoom,e.updateProjectionMatrix(),R=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(e){if(K=e,$.isPresenting===!0)n0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(e){if(W=e,$.isPresenting===!0)n0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||X},this.setReferenceSpace=function(e){Y=e},this.getBaseLayer=function(){return N!==null?N:G},this.getBinding=function(){if(H===null&&V)H=new XRWebGLBinding(Z,Q);return H},this.getFrame=function(){return D},this.getSession=function(){return Z},this.setSession=async function(e){if(Z=e,Z!==null){if(P=J.getRenderTarget(),Z.addEventListener("select",p),Z.addEventListener("selectstart",p),Z.addEventListener("selectend",p),Z.addEventListener("squeeze",p),Z.addEventListener("squeezestart",p),Z.addEventListener("squeezeend",p),Z.addEventListener("end",n),Z.addEventListener("inputsourceschange",x),E.xrCompatible!==!0)await Q.makeXRCompatible();if(F=J.getPixelRatio(),J.getSize(O),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let j0={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:K};G=new XRWebGLLayer(Z,Q,j0),Z.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),B=new I9(G.framebufferWidth,G.framebufferHeight,{format:k7,type:x9,colorSpace:J.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let j0=null,p0=null,g0=null;if(E.depth)g0=E.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,j0=E.stencil?V7:J6,p0=E.stencil?e7:S7;let P0={colorFormat:Q.RGBA8,depthFormat:g0,scaleFactor:K};H=this.getBinding(),N=H.createProjectionLayer(P0),Z.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),B=new I9(N.textureWidth,N.textureHeight,{format:k7,type:x9,depthTexture:new y7(N.textureWidth,N.textureHeight,p0,void 0,void 0,void 0,void 0,void 0,void 0,j0),stencilBuffer:E.stencil,colorSpace:J.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(U),Y=null,X=await Z.requestReferenceSpace(W),A0.setContext(Z),A0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function x(e){for(let W0=0;W0<e.removed.length;W0++){let j0=e.removed[W0],p0=I.indexOf(j0);if(p0>=0)I[p0]=null,A[p0].disconnect(j0)}for(let W0=0;W0<e.added.length;W0++){let j0=e.added[W0],p0=I.indexOf(j0);if(p0===-1){for(let P0=0;P0<A.length;P0++)if(P0>=I.length){I.push(j0),p0=P0;break}else if(I[P0]===null){I[P0]=j0,p0=P0;break}if(p0===-1)break}let g0=A[p0];if(g0)g0.connect(j0)}}function s(e,W0){if(W0===null)e.matrixWorld.copy(e.matrix);else e.matrixWorld.multiplyMatrices(W0.matrixWorld,e.matrix);e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(Z===null)return;let{near:W0,far:j0}=e;if(M.texture!==null){if(M.depthNear>0)W0=M.depthNear;if(M.depthFar>0)j0=M.depthFar}if(f.near=j.near=_.near=W0,f.far=j.far=_.far=j0,h!==f.near||v!==f.far)Z.updateRenderState({depthNear:f.near,depthFar:f.far}),h=f.near,v=f.far;f.layers.mask=e.layers.mask|6,_.layers.mask=f.layers.mask&-5,j.layers.mask=f.layers.mask&-3;let p0=e.parent,g0=f.cameras;s(f,p0);for(let P0=0;P0<g0.length;P0++)s(g0[P0],p0);if(f.projectionMatrix.copy(_.projectionMatrix),f.projectionMatrixInverse.copy(_.projectionMatrixInverse),R===null&&e.isPerspectiveCamera)R={camera:e,fov:e.fov,zoom:e.zoom};l(e,f,p0)};function l(e,W0,j0){if(j0===null)e.matrix.copy(W0.matrixWorld);else e.matrix.copy(j0.matrixWorld),e.matrix.invert(),e.matrix.multiply(W0.matrixWorld);if(e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(W0.projectionMatrix),e.projectionMatrixInverse.copy(W0.projectionMatrixInverse),e.isPerspectiveCamera)e.fov=j6*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1}this.getCamera=function(){return f},this.getFoveation=function(){if(N===null&&G===null)return;return U},this.setFoveation=function(e){if(U=e,N!==null)N.fixedFoveation=e;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=e},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(f)},this.getCameraTexture=function(e){return k[e]};let a=null;function T0(e,W0){if(q=W0.getViewerPose(Y||X),D=W0,q!==null){let j0=q.views;if(G!==null)J.setRenderTargetFramebuffer(B,G.framebuffer),J.setRenderTarget(B);let p0=!1;if(j0.length!==f.cameras.length)f.cameras.length=0,p0=!0;for(let Z8=0;Z8<j0.length;Z8++){let c0=j0[Z8],N8=null;if(G!==null)N8=G.getViewport(c0);else{let q0=H.getViewSubImage(N,c0);if(N8=q0.viewport,Z8===0)J.setRenderTargetTextures(B,q0.colorTexture,q0.depthStencilTexture),J.setRenderTarget(B)}let Q0=T[Z8];if(Q0===void 0)Q0=new G9,Q0.layers.enable(Z8),Q0.viewport=new S8,T[Z8]=Q0;if(Q0.matrix.fromArray(c0.transform.matrix),Q0.matrix.decompose(Q0.position,Q0.quaternion,Q0.scale),Q0.projectionMatrix.fromArray(c0.projectionMatrix),Q0.projectionMatrixInverse.copy(Q0.projectionMatrix).invert(),Q0.viewport.set(N8.x,N8.y,N8.width,N8.height),Z8===0)f.matrix.copy(Q0.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale);if(p0===!0)f.cameras.push(Q0)}let g0=Z.enabledFeatures;if(g0&&g0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&V){H=$.getBinding();let Z8=H.getDepthInformation(j0[0]);if(Z8&&Z8.isValid&&Z8.texture)M.init(Z8,Z.renderState)}if(g0&&g0.includes("camera-access")&&V){J.state.unbindTexture(),H=$.getBinding();for(let Z8=0;Z8<j0.length;Z8++){let c0=j0[Z8].camera;if(c0){let N8=k[c0];if(!N8)N8=new sQ,k[c0]=N8;let Q0=H.getCameraImage(c0);N8.sourceTexture=Q0}}}}for(let j0=0;j0<A.length;j0++){let p0=I[j0],g0=A[j0];if(p0!==null&&g0!==void 0)g0.update(p0,W0,Y||X)}if(a)a(e,W0);if(W0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:W0});D=null}let A0=new m5;A0.setAnimationLoop(T0),this.setAnimationLoop=function(e){a=e},this.dispose=function(){}}}var JF=new z8,XU=new t0;XU.set(-1,0,0,0,1,0,0,0,1);function QF(J,Q){function $(k,E){if(k.matrixAutoUpdate===!0)k.updateMatrix();E.value.copy(k.matrix)}function Z(k,E){if(E.color.getRGB(k.fogColor.value,LK(J)),E.isFog)k.fogNear.value=E.near,k.fogFar.value=E.far;else if(E.isFogExp2)k.fogDensity.value=E.density}function K(k,E,P,B,A){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)X(k,E);else if(E.isMeshLambertMaterial){if(X(k,E),E.envMap)k.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)X(k,E),N(k,E);else if(E.isMeshPhongMaterial){if(X(k,E),H(k,E),E.envMap)k.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(X(k,E),G(k,E),E.isMeshPhysicalMaterial)D(k,E,A)}else if(E.isMeshMatcapMaterial)X(k,E),V(k,E);else if(E.isMeshDepthMaterial)X(k,E);else if(E.isMeshDistanceMaterial)X(k,E),M(k,E);else if(E.isMeshNormalMaterial)X(k,E);else if(E.isLineBasicMaterial){if(W(k,E),E.isLineDashedMaterial)U(k,E)}else if(E.isPointsMaterial)Y(k,E,P,B);else if(E.isSpriteMaterial)q(k,E);else if(E.isShadowMaterial)k.color.value.copy(E.color),k.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function X(k,E){if(k.opacity.value=E.opacity,E.color)k.diffuse.value.copy(E.color);if(E.emissive)k.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)k.map.value=E.map,$(E.map,k.mapTransform);if(E.alphaMap)k.alphaMap.value=E.alphaMap,$(E.alphaMap,k.alphaMapTransform);if(E.bumpMap){if(k.bumpMap.value=E.bumpMap,$(E.bumpMap,k.bumpMapTransform),k.bumpScale.value=E.bumpScale,E.side===U9)k.bumpScale.value*=-1}if(E.normalMap){if(k.normalMap.value=E.normalMap,$(E.normalMap,k.normalMapTransform),k.normalScale.value.copy(E.normalScale),E.side===U9)k.normalScale.value.negate()}if(E.displacementMap)k.displacementMap.value=E.displacementMap,$(E.displacementMap,k.displacementMapTransform),k.displacementScale.value=E.displacementScale,k.displacementBias.value=E.displacementBias;if(E.emissiveMap)k.emissiveMap.value=E.emissiveMap,$(E.emissiveMap,k.emissiveMapTransform);if(E.specularMap)k.specularMap.value=E.specularMap,$(E.specularMap,k.specularMapTransform);if(E.alphaTest>0)k.alphaTest.value=E.alphaTest;let P=Q.get(E),B=P.envMap,A=P.envMapRotation;if(B){if(k.envMap.value=B,k.envMapRotation.value.setFromMatrix4(JF.makeRotationFromEuler(A)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)k.envMapRotation.value.premultiply(XU);k.reflectivity.value=E.reflectivity,k.ior.value=E.ior,k.refractionRatio.value=E.refractionRatio}if(E.lightMap)k.lightMap.value=E.lightMap,k.lightMapIntensity.value=E.lightMapIntensity,$(E.lightMap,k.lightMapTransform);if(E.aoMap)k.aoMap.value=E.aoMap,k.aoMapIntensity.value=E.aoMapIntensity,$(E.aoMap,k.aoMapTransform)}function W(k,E){if(k.diffuse.value.copy(E.color),k.opacity.value=E.opacity,E.map)k.map.value=E.map,$(E.map,k.mapTransform)}function U(k,E){k.dashSize.value=E.dashSize,k.totalSize.value=E.dashSize+E.gapSize,k.scale.value=E.scale}function Y(k,E,P,B){if(k.diffuse.value.copy(E.color),k.opacity.value=E.opacity,k.size.value=E.size*P,k.scale.value=B*0.5,E.map)k.map.value=E.map,$(E.map,k.uvTransform);if(E.alphaMap)k.alphaMap.value=E.alphaMap,$(E.alphaMap,k.alphaMapTransform);if(E.alphaTest>0)k.alphaTest.value=E.alphaTest}function q(k,E){if(k.diffuse.value.copy(E.color),k.opacity.value=E.opacity,k.rotation.value=E.rotation,E.map)k.map.value=E.map,$(E.map,k.mapTransform);if(E.alphaMap)k.alphaMap.value=E.alphaMap,$(E.alphaMap,k.alphaMapTransform);if(E.alphaTest>0)k.alphaTest.value=E.alphaTest}function H(k,E){k.specular.value.copy(E.specular),k.shininess.value=Math.max(E.shininess,0.0001)}function N(k,E){if(E.gradientMap)k.gradientMap.value=E.gradientMap}function G(k,E){if(k.metalness.value=E.metalness,E.metalnessMap)k.metalnessMap.value=E.metalnessMap,$(E.metalnessMap,k.metalnessMapTransform);if(k.roughness.value=E.roughness,E.roughnessMap)k.roughnessMap.value=E.roughnessMap,$(E.roughnessMap,k.roughnessMapTransform);if(E.envMap)k.envMapIntensity.value=E.envMapIntensity}function D(k,E,P){if(k.ior.value=E.ior,E.diffuseRoughness>0){if(k.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)k.diffuseRoughnessMap.value=E.diffuseRoughnessMap,$(E.diffuseRoughnessMap,k.diffuseRoughnessMapTransform)}if(E.sheen>0){if(k.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),k.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)k.sheenColorMap.value=E.sheenColorMap,$(E.sheenColorMap,k.sheenColorMapTransform);if(E.sheenRoughnessMap)k.sheenRoughnessMap.value=E.sheenRoughnessMap,$(E.sheenRoughnessMap,k.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(k.clearcoat.value=E.clearcoat,k.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)k.clearcoatMap.value=E.clearcoatMap,$(E.clearcoatMap,k.clearcoatMapTransform);if(E.clearcoatRoughnessMap)k.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,$(E.clearcoatRoughnessMap,k.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(k.clearcoatNormalMap.value=E.clearcoatNormalMap,$(E.clearcoatNormalMap,k.clearcoatNormalMapTransform),k.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===U9)k.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)k.dispersion.value=E.dispersion;if(E.retroreflectivity>0)k.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(k.iridescence.value=E.iridescence,k.iridescenceIOR.value=E.iridescenceIOR,k.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,k.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)k.iridescenceMap.value=E.iridescenceMap,$(E.iridescenceMap,k.iridescenceMapTransform);if(E.iridescenceThicknessMap)k.iridescenceThicknessMap.value=E.iridescenceThicknessMap,$(E.iridescenceThicknessMap,k.iridescenceThicknessMapTransform)}if(E.transmission>0){if(k.transmission.value=E.transmission,k.transmissionSamplerMap.value=P.texture,k.transmissionSamplerSize.value.set(P.width,P.height),E.transmissionMap)k.transmissionMap.value=E.transmissionMap,$(E.transmissionMap,k.transmissionMapTransform);if(k.thickness.value=E.thickness,E.thicknessMap)k.thicknessMap.value=E.thicknessMap,$(E.thicknessMap,k.thicknessMapTransform);k.attenuationDistance.value=E.attenuationDistance,k.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(k.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)k.anisotropyMap.value=E.anisotropyMap,$(E.anisotropyMap,k.anisotropyMapTransform)}if(k.specularIntensity.value=E.specularIntensity,k.specularColor.value.copy(E.specularColor),E.specularColorMap)k.specularColorMap.value=E.specularColorMap,$(E.specularColorMap,k.specularColorMapTransform);if(E.specularIntensityMap)k.specularIntensityMap.value=E.specularIntensityMap,$(E.specularIntensityMap,k.specularIntensityMapTransform)}function V(k,E){if(E.matcap)k.matcap.value=E.matcap}function M(k,E){let P=Q.get(E).light;k.referencePosition.value.setFromMatrixPosition(P.matrixWorld),k.nearDistance.value=P.shadow.camera.near,k.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function $F(J,Q,$,Z){let K={},X={};function W(P,B){let A=B.program;Z.uniformBlockBinding(P,A,K[P.id])}function U(P,B){let A=K[P.id];if(A===void 0)V(P),A=Y(P),K[P.id]=A,P.addEventListener("dispose",k);let I=B.program;Z.updateUBOMapping(P,I);let O=Q.render.frame;if(X[P.id]!==O)q(P),X[P.id]=O}function Y(P){let B=J.createBuffer(),A=P.__size,I=P.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,A,I),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function q(P){let B=K[P.id],A=P.uniforms,I=P.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let O=0,F=A.length;O<F;O++){let R=A[O];if(Array.isArray(R))for(let _=0,j=R.length;_<j;_++)H(R[_],O,_,I);else H(R,O,0,I)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function H(P,B,A,I){if(G(P,B,A,I)===!0){let{__offset:O,value:F}=P;if(Array.isArray(F)){let R=0;for(let _=0;_<F.length;_++){let j=F[_],T=M(j,!0);N(j,P.__data,R),R+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else N(F,P.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,O,P.__data)}}function N(P,B,A){if(typeof P==="number"||typeof P==="boolean")B[A]=P;else if(P.isMatrix3)B[A]=P.elements[0],B[A+1]=P.elements[1],B[A+2]=P.elements[2],B[A+3]=0,B[A+4]=P.elements[3],B[A+5]=P.elements[4],B[A+6]=P.elements[5],B[A+7]=0,B[A+8]=P.elements[6],B[A+9]=P.elements[7],B[A+10]=P.elements[8],B[A+11]=0;else if(ArrayBuffer.isView(P))B.set(P.subarray(0,B.length-A),A);else P.toArray(B,A)}function G(P,B,A,I){let O=P.value,F=B+"_"+A;if(Array.isArray(O)){if(I[F]===void 0)I[F]=[];let R=I[F],_=!1;for(let j=0;j<O.length;j++)if(D(O[j],R,j)===!0)_=!0;return _}return D(O,I,F)}function D(P,B,A){if(B[A]===void 0){if(typeof P==="number"||typeof P==="boolean")B[A]=P;else if(ArrayBuffer.isView(P))B[A]=P.slice();else B[A]=P.clone();return!0}else{let I=B[A];if(typeof P==="number"||typeof P==="boolean"){if(I!==P)return B[A]=P,!0}else if(ArrayBuffer.isView(P))return!0;else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function V(P){let B=P.uniforms,A=0,I=16;for(let F=0,R=B.length;F<R;F++){let _=Array.isArray(B[F])?B[F]:[B[F]];for(let j=0,T=_.length;j<T;j++){let f=_[j],h=Array.isArray(f.value)?f.value:[f.value],v=Array.isArray(B[F])||Array.isArray(f.value),p=A;for(let x=0,s=h.length;x<s;x++){let l=h[x],a=M(l,v),T0=A%I,A0=T0%a.boundary,e=T0+A0;if(A+=A0,e!==0&&I-e<a.storage)A+=I-e;if(x===0)p=A;A+=a.storage}let n=f.type==="int"?Int32Array:f.type==="uint"?Uint32Array:Float32Array;f.__data=new n((A-p)/Float32Array.BYTES_PER_ELEMENT),f.__offset=p}}let O=A%I;if(O>0)A+=I-O;return P.__size=A,P.__cache={},this}function M(P,B){let A={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")A.boundary=4,A.storage=4;else if(P.isVector2)A.boundary=8,A.storage=8;else if(P.isVector3||P.isColor)A.boundary=16,A.storage=12;else if(P.isVector4)A.boundary=16,A.storage=16;else if(P.isMatrix3)A.boundary=16,A.storage=48;else if(P.isMatrix4)A.boundary=16,A.storage=64;else if(P.isTexture)n0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(P))A.boundary=16,A.storage=P.byteLength;else n0("WebGLRenderer: Unsupported uniform value type.",P);if(B===!0)A.boundary=16,A.storage=Math.ceil(A.storage/16)*16;return A}function k(P){let B=P.target;B.removeEventListener("dispose",k),J.deleteBuffer(K[B.id]),delete K[B.id],delete X[B.id]}function E(){for(let P in K)J.deleteBuffer(K[P]);K={},X={}}return{bind:W,update:U,dispose:E}}var ZF=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$7=null;function KF(){if($7===null)$7=new mQ(ZF,16,16,Q6,t9),$7.name="DFG_LUT",$7.minFilter=C9,$7.magFilter=C9,$7.wrapS=IQ,$7.wrapT=IQ,$7.generateMipmaps=!1,$7.needsUpdate=!0;return $7}class uK{constructor(J={}){let{canvas:Q=$5(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:X=!1,antialias:W=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:Y=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:H=!1,reversedDepthBuffer:N=!1,outputBufferType:G=x9}=J;this.isWebGLRenderer=!0;let D;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=$.getContextAttributes().alpha}else D=X;let V=G,M=new Set([zZ,LZ,OZ]),k=new Set([x9,S7,AJ,e7,VZ,RZ]),E=new Uint32Array(4),P=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,I=null,O=[],F=[],R=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=a9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,j=!1,T=null,f=null,h=null,v=null;this._outputColorSpace=j7;let p=0,n=0,x=null,s=-1,l=null,a=new S8,T0=new S8,A0=null,e=new a0(0),W0=0,j0=Q.width,p0=Q.height,g0=1,P0=null,E8=null,Z8=new S8(0,0,j0,p0),c0=new S8(0,0,j0,p0),N8=!1,Q0=new o7,q0=new dQ,G0=!1,C0=!1,_0=new z8,m0=new w,h0=new S8,U8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X8=!1;function O8(){return x===null?g0:1}let b=$;function d8(z,y){return Q.getContext(z,y)}let e0,f8,E0,B8,s0,o0,l8,C,L,m,K0,J0,H0,D0,i,t,F0,u0,S,r,$0,Y0,O0;try{let z={alpha:!0,depth:Z,stencil:K,antialias:W,premultipliedAlpha:U,preserveDrawingBuffer:Y,powerPreference:q,failIfMajorPerformanceCaveat:H};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${YW}`);if(Q.addEventListener("webglcontextlost",N0,!1),Q.addEventListener("webglcontextrestored",Q8,!1),Q.addEventListener("webglcontextcreationerror",b0,!1),b===null){if(b=d8("webgl2",z),b===null)if(d8("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}M0()}catch(z){throw Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",Q8,!1),Q.removeEventListener("webglcontextcreationerror",b0,!1),l0("WebGLRenderer: "+z.message),z}function M0(){if(e0=new DG(b),e0.init(),$0=new rN(b,e0),f8=new KG(b,e0,J,$0),E0=new oN(b,e0),f8.reversedDepthBuffer&&N)E0.buffers.depth.setReversed(!0);f=b.createFramebuffer(),h=b.createFramebuffer(),v=b.createFramebuffer(),B8=new RG(b),s0=new yN,o0=new aN(b,e0,E0,s0,f8,$0,B8),l8=new EG(_),C=new V1(b),Y0=new $G(b,C),L=new kG(b,C,B8,Y0),m=new LG(b,L,C,Y0,B8),u0=new OG(b,f8,o0),i=new XG(s0),K0=new fN(_,l8,e0,f8,Y0,i),J0=new QF(_,s0),H0=new hN,D0=new dN(e0),F0=new QG(_,l8,E0,m,D,U),t=new iN(_,m,f8),O0=new $F(b,B8,f8,E0),S=new ZG(b,e0,B8),r=new VG(b,e0,B8),B8.programs=K0.programs,_.capabilities=f8,_.extensions=e0,_.properties=s0,_.renderLists=H0,_.shadowMap=t,_.state=E0,_.info=B8}if(V!==x9)R=new MG(V,Q.width,Q.height,W,Z,K);let I0=new KU(_,b);this.xr=I0,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let z=e0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=e0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return g0},this.setPixelRatio=function(z){if(z===void 0||z===g0)return;g0=z,this.setSize(j0,p0,!1)},this.getSize=function(z){return z.set(j0,p0)},this.setSize=function(z,y,c=!0){if(I0.isPresenting){n0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(j0=z,p0=y,Q.width=Math.floor(z*g0),Q.height=Math.floor(y*g0),c===!0)Q.style.width=z+"px",Q.style.height=y+"px";if(R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,z,y)},this.getDrawingBufferSize=function(z){return z.set(j0*g0,p0*g0).floor()},this.setDrawingBufferSize=function(z,y,c){if(j0=z,p0=y,g0=c,Q.width=Math.floor(z*c),Q.height=Math.floor(y*c),R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,z,y)},this.setEffects=function(z){if(V===x9){l0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let y=0;y<z.length;y++)if(z[y].isOutputPass===!0){n0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(a)},this.getViewport=function(z){return z.copy(Z8)},this.setViewport=function(z,y,c,u){if(z.isVector4)Z8.set(z.x,z.y,z.z,z.w);else Z8.set(z,y,c,u);E0.viewport(a.copy(Z8).multiplyScalar(O8()).round())},this.getScissor=function(z){return z.copy(c0)},this.setScissor=function(z,y,c,u){if(z.isVector4)c0.set(z.x,z.y,z.z,z.w);else c0.set(z,y,c,u);E0.scissor(T0.copy(c0).multiplyScalar(O8()).round())},this.getScissorTest=function(){return N8},this.setScissorTest=function(z){E0.setScissorTest(N8=z)},this.setOpaqueSort=function(z){P0=z},this.setTransparentSort=function(z){E8=z},this.getClearColor=function(z){return z.copy(F0.getClearColor())},this.setClearColor=function(){F0.setClearColor(...arguments)},this.getClearAlpha=function(){return F0.getClearAlpha()},this.setClearAlpha=function(){F0.setClearAlpha(...arguments)},this.clear=function(z=!0,y=!0,c=!0){let u=0;if(z){let d=!1;if(x!==null){let k0=x.texture.format;d=M.has(k0)}if(d){let k0=x.texture.type,v0=k.has(k0),V0=F0.getClearColor(),B0=F0.getClearAlpha(),d0=V0.r,i0=V0.g,q8=V0.b;if(v0)E[0]=d0,E[1]=i0,E[2]=q8,E[3]=B0,b.clearBufferuiv(b.COLOR,0,E);else P[0]=d0,P[1]=i0,P[2]=q8,P[3]=B0,b.clearBufferiv(b.COLOR,0,P)}else u|=b.COLOR_BUFFER_BIT}if(y)u|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(c)u|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(u!==0)b.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),T=z},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",Q8,!1),Q.removeEventListener("webglcontextcreationerror",b0,!1),R!==null)R.dispose();F0.dispose(),H0.dispose(),D0.dispose(),o0.dispose(),s0.dispose(),l8.dispose(),m.dispose(),L.dispose(),Y0.dispose(),O0.dispose(),K0.dispose(),I0.dispose(),I0.removeEventListener("sessionstart",HX),I0.removeEventListener("sessionend",GX),p7.stop()};function N0(z){z.preventDefault(),FJ("WebGLRenderer: Context Lost."),j=!0}function Q8(){FJ("WebGLRenderer: Context Restored."),j=!1;let z=B8.autoReset,y=t.enabled,c=t.autoUpdate,u=t.needsUpdate,d=t.type;M0(),B8.autoReset=z,t.enabled=y,t.autoUpdate=c,t.needsUpdate=u,t.type=d}function b0(z){l0("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function L0(z){let y=z.target;y.removeEventListener("dispose",L0),W8(y)}function W8(z){y8(z),s0.remove(z)}function y8(z){let y=s0.get(z).programs;if(y!==void 0){if(y.forEach(function(c){K0.releaseProgram(c)}),z.isShaderMaterial||z.isNodeMaterial)K0.releaseShaderCache(z)}}this.renderBufferDirect=function(z,y,c,u,d,k0){if(y===null)y=U8;let v0=d.isMesh&&d.matrixWorld.determinantAffine()<0,V0=lU(z,y,c,u,d);E0.setMaterial(u,v0);let B0=c.index,d0=1;if(u.wireframe===!0){if(B0=L.getWireframeAttribute(c),B0===void 0)return;d0=2}let i0=c.drawRange,q8=c.attributes.position,y0=i0.start*d0,Y8=(i0.start+i0.count)*d0;if(k0!==null)y0=Math.max(y0,k0.start*d0),Y8=Math.min(Y8,(k0.start+k0.count)*d0);if(B0!==null)y0=Math.max(y0,0),Y8=Math.min(Y8,B0.count);else if(q8!==void 0&&q8!==null)y0=Math.max(y0,0),Y8=Math.min(Y8,q8.count);let v8=Y8-y0;if(v8<0||v8===1/0)return;Y0.setup(d,u,V0,c,B0);let w8,_8=S;if(B0!==null)w8=C.get(B0),_8=r,_8.setIndex(w8);if(d.isMesh)if(u.wireframe===!0)E0.setLineWidth(u.wireframeLinewidth*O8()),_8.setMode(b.LINES);else _8.setMode(b.TRIANGLES);else if(d.isLine){let Z9=u.linewidth;if(Z9===void 0)Z9=1;if(E0.setLineWidth(Z9*O8()),d.isLineSegments)_8.setMode(b.LINES);else if(d.isLineLoop)_8.setMode(b.LINE_LOOP);else _8.setMode(b.LINE_STRIP)}else if(d.isPoints)_8.setMode(b.POINTS);else if(d.isSprite)_8.setMode(b.TRIANGLES);if(d.isBatchedMesh)if(!e0.get("WEBGL_multi_draw")){let{_multiDrawStarts:Z9,_multiDrawCounts:f0,_multiDrawCount:q9}=d,L8=B0?C.get(B0).bytesPerElement:1,m7=s0.get(u).currentProgram.getUniforms();for(let K9=0;K9<q9;K9++)m7.setValue(b,"_gl_DrawID",K9),_8.render(Z9[K9]/L8,f0[K9])}else _8.renderMultiDraw(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount);else if(d.isInstancedMesh)_8.renderInstances(y0,v8,d.count);else if(c.isInstancedBufferGeometry){let Z9=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,f0=Math.min(c.instanceCount,Z9);_8.renderInstances(y0,v8,f0)}else _8.render(y0,v8)};function B9(z,y,c,u){if(T!==null&&z.isNodeMaterial)T.setObject(u,z);if(G0===!0)i.setState(z,c,!1);if(z.transparent===!0&&z.side===t8&&z.forceSinglePass===!1)z.side=U9,z.needsUpdate=!0,r6(z,y,u),z.side=b6,z.needsUpdate=!0,r6(z,y,u),z.side=t8;else r6(z,y,u)}this.compile=function(z,y,c=null){if(c===null)c=z;if(T!==null)T.renderStart(z,y,c);if(I=D0.get(c),I.init(y),F.push(I),c.traverseVisible(function(d){if(d.isLight&&d.layers.test(y.layers)){if(I.pushLight(d),d.castShadow)I.pushShadow(d)}}),z!==c)z.traverseVisible(function(d){if(d.isLight&&d.layers.test(y.layers)){if(I.pushLight(d),d.castShadow)I.pushShadow(d)}});if(I.setupLights(),T!==null)T.updateLights(I.state.lightsArray);if(C0=this.localClippingEnabled,G0=i.init(this.clippingPlanes,C0),G0===!0)i.setGlobalState(this.clippingPlanes,y);if(T!==null)t.render(I.state.shadowsArray,c,y);let u=new Set;if(z.traverse(function(d){if(!(d.isMesh||d.isPoints||d.isLine||d.isSprite))return;let k0=d.material;if(k0)if(Array.isArray(k0))for(let v0=0;v0<k0.length;v0++){let V0=k0[v0];B9(V0,c,y,d),u.add(V0)}else B9(k0,c,y,d),u.add(k0)}),I=F.pop(),T!==null)T.renderEnd();return u},this.compileAsync=function(z,y,c=null){let u=this.compile(z,y,c);return new Promise((d)=>{function k0(){if(u.forEach(function(v0){let B0=s0.get(v0).currentProgram;if(B0===void 0||B0.isReady())u.delete(v0)}),u.size===0){d(z);return}setTimeout(k0,10)}if(e0.get("KHR_parallel_shader_compile")!==null)k0();else setTimeout(k0,10)})};let C$=null;function uU(z){if(C$)C$(z)}function HX(){p7.stop()}function GX(){p7.start()}let p7=new m5;if(p7.setAnimationLoop(uU),typeof self!=="undefined")p7.setContext(self);this.setAnimationLoop=function(z){C$=z,I0.setAnimationLoop(z),z===null?p7.stop():p7.start()},I0.addEventListener("sessionstart",HX),I0.addEventListener("sessionend",GX),this.render=function(z,y){if(y!==void 0&&y.isCamera!==!0){l0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(T!==null)T.renderStart(z,y);let c=I0.enabled===!0&&I0.isPresenting===!0,u=R!==null&&(x===null||c)&&R.begin(_,x);if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(I0.enabled===!0&&I0.isPresenting===!0&&(R===null||R.isCompositing()===!1)){if(I0.cameraAutoUpdate===!0)I0.updateCamera(y);y=I0.getCamera()}if(z.isScene===!0)z.onBeforeRender(_,z,y,x);if(I=D0.get(z,F.length),I.init(y),I.state.textureUnits=o0.getTextureUnits(),F.push(I),_0.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera)q0.setFromArrayCamera(y);else Q0.setFromProjectionMatrix(_0,XK,y.reversedDepth);if(C0=this.localClippingEnabled,G0=i.init(this.clippingPlanes,C0),A=H0.get(z,O.length),A.init(),O.push(A),this.info.render.frame++,I0.enabled===!0&&I0.isPresenting===!0){let v0=_.xr.getDepthSensingMesh();if(v0!==null)_$(v0,y,-1/0,_.sortObjects)}if(_$(z,y,0,_.sortObjects),A.finish(),T!==null)T.updateLights(I.state.lightsArray);if(_.sortObjects===!0)A.sort(P0,E8);if(X8=I0.enabled===!1||I0.isPresenting===!1||I0.hasDepthSensing()===!1,X8)F0.addToRenderList(A,z);if(this.info.autoReset===!0)this.info.reset();if(G0===!0)i.beginShadows();let d=I.state.shadowsArray;if(t.render(d,z,y),G0===!0)i.endShadows();if((u&&R.hasRenderPass())===!1){let{opaque:v0,transmissive:V0}=A;if(I.setupLights(),y.isArrayCamera){let B0=y.cameras;if(V0.length>0)for(let d0=0,i0=B0.length;d0<i0;d0++){let q8=B0[d0];FX(v0,V0,z,q8)}if(X8)F0.render(z);for(let d0=0,i0=B0.length;d0<i0;d0++){let q8=B0[d0];NX(A,z,q8,q8.viewport)}}else{if(V0.length>0)FX(v0,V0,z,y);if(X8)F0.render(z);NX(A,z,y)}}if(x!==null&&n===0)o0.updateMultisampleRenderTarget(x),o0.updateRenderTargetMipmap(x);if(u)R.end(_);if(z.isScene===!0)z.onAfterRender(_,z,y);if(Y0.resetDefaultState(),s=-1,l=null,F.pop(),F.length>0){if(I=F[F.length-1],o0.setTextureUnits(I.state.textureUnits),G0===!0)i.setGlobalState(_.clippingPlanes,I.state.camera)}else I=null;if(O.pop(),O.length>0)A=O[O.length-1];else A=null;if(T!==null)T.renderEnd()};function _$(z,y,c,u){if(z.visible===!1)return;if(z.layers.test(y.layers)){if(z.isGroup)c=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(y)}else if(z.isLight){if(I.pushLight(z),z.castShadow)I.pushShadow(z)}else if(z.isSprite){let v0=y.isArrayCamera?q0:Q0;if(!z.frustumCulled||z.intersectsFrustum(v0)){if(u)h0.setFromMatrixPosition(z.matrixWorld).applyMatrix4(_0);let V0=m.update(z),B0=z.material;if(B0.visible)A.push(z,V0,B0,c,h0.z,null,y)}}else if(z.isMesh||z.isLine||z.isPoints){let v0=y.isArrayCamera?q0:Q0;if(!z.frustumCulled||z.intersectsFrustum(v0)){let V0=m.update(z),B0=z.material;if(u){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();h0.copy(z.boundingSphere.center)}else{if(V0.boundingSphere===null)V0.computeBoundingSphere();h0.copy(V0.boundingSphere.center)}h0.applyMatrix4(z.matrixWorld).applyMatrix4(_0)}if(Array.isArray(B0)){let d0=V0.groups;for(let i0=0,q8=d0.length;i0<q8;i0++){let y0=d0[i0],Y8=B0[y0.materialIndex];if(Y8&&Y8.visible)A.push(z,V0,Y8,c,h0.z,y0,y)}}else if(B0.visible)A.push(z,V0,B0,c,h0.z,null,y)}}}let k0=z.children;for(let v0=0,V0=k0.length;v0<V0;v0++)_$(k0[v0],y,c,u)}function NX(z,y,c,u){let{opaque:d,transmissive:k0,transparent:v0}=z;if(I.setupLightsView(c),G0===!0)i.setGlobalState(_.clippingPlanes,c);if(u)E0.viewport(a.copy(u));if(d.length>0)cJ(d,y,c);if(k0.length>0)cJ(k0,y,c);if(v0.length>0)cJ(v0,y,c);E0.buffers.depth.setTest(!0),E0.buffers.depth.setMask(!0),E0.buffers.color.setMask(!0),E0.setPolygonOffset(!1)}function FX(z,y,c,u){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[u.id]===void 0){let y0=e0.has("EXT_color_buffer_half_float")||e0.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[u.id]=new I9(1,1,{generateMipmaps:!0,type:y0?t9:x9,minFilter:x6,samples:Math.max(4,f8.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:H8.workingColorSpace})}let k0=I.state.transmissionRenderTarget[u.id],v0=u.viewport||a;k0.setSize(v0.z*_.transmissionResolutionScale,v0.w*_.transmissionResolutionScale);let V0=_.getRenderTarget(),B0=_.getActiveCubeFace(),d0=_.getActiveMipmapLevel();if(_.setRenderTarget(k0),_.getClearColor(e),W0=_.getClearAlpha(),W0<1)_.setClearColor(16777215,0.5);if(_.clear(),X8)F0.render(c);let i0=_.toneMapping;_.toneMapping=a9;let q8=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(I.setupLightsView(u),G0===!0)i.setGlobalState(_.clippingPlanes,u);if(cJ(z,c,u),o0.updateMultisampleRenderTarget(k0),o0.updateRenderTargetMipmap(k0),e0.has("WEBGL_multisampled_render_to_texture")===!1){let y0=!1;for(let Y8=0,v8=y.length;Y8<v8;Y8++){let w8=y[Y8],{object:_8,geometry:Z9,material:f0,group:q9}=w8;if(f0.side===t8&&_8.layers.test(u.layers)){let L8=f0.side;f0.side=U9,f0.needsUpdate=!0,EX(_8,c,u,Z9,f0,q9),f0.side=L8,f0.needsUpdate=!0,y0=!0}}if(y0===!0)o0.updateMultisampleRenderTarget(k0),o0.updateRenderTargetMipmap(k0)}if(_.setRenderTarget(V0,B0,d0),_.setClearColor(e,W0),q8!==void 0)u.viewport=q8;_.toneMapping=i0}function cJ(z,y,c){let u=y.isScene===!0?y.overrideMaterial:null;for(let d=0,k0=z.length;d<k0;d++){let v0=z[d],{object:V0,geometry:B0,group:d0}=v0,i0=v0.material;if(i0.allowOverride===!0&&u!==null)i0=u;if(V0.layers.test(c.layers))EX(V0,y,c,B0,i0,d0)}}function EX(z,y,c,u,d,k0){if(T!==null&&d.isNodeMaterial)T.setObject(z,d);if(z.onBeforeRender(_,y,c,u,d,k0),z.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),d.onBeforeRender(_,y,c,u,z,k0),d.transparent===!0&&d.side===t8&&d.forceSinglePass===!1)d.side=U9,d.needsUpdate=!0,_.renderBufferDirect(c,y,u,d,z,k0),d.side=b6,d.needsUpdate=!0,_.renderBufferDirect(c,y,u,d,z,k0),d.side=t8;else _.renderBufferDirect(c,y,u,d,z,k0);z.onAfterRender(_,y,c,u,d,k0)}function DX(z){let y=0;for(let c of z)if(c.texture!==null)y++;return y}function r6(z,y,c){if(y.isScene!==!0)y=U8;let u=s0.get(z),d=I.state.lights,k0=I.state.shadowsArray,v0=d.state.version,V0=K0.getParameters(z,d.state,k0,y,c,I.state.lightProbeGridArray),B0=K0.getProgramCacheKey(V0),d0=u.programs;u.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?y.environment:null,u.fog=y.fog;let i0=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;if(u.envMap=l8.get(z.envMap||u.environment,i0),u.envMapRotation=u.environment!==null&&z.envMap===null?y.environmentRotation:z.envMapRotation,d0===void 0)z.addEventListener("dispose",L0),d0=new Map,u.programs=d0,u.programVariants=new Map;let q8=d0.get(B0);if(q8!==void 0){if(u.currentProgram===q8&&u.lightsStateVersion===v0)return VX(z,V0),q8}else{if(V0.uniforms=K0.getUniforms(z),T!==null&&z.isNodeMaterial)T.build(z,c,V0);z.onBeforeCompile(V0,_),q8=K0.acquireProgram(V0,B0),d0.set(B0,q8),u.uniforms=V0.uniforms}let y0=u.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)y0.clippingPlanes=i.uniform;if(VX(z,V0),u.needsLights=nU(z),u.lightsStateVersion=v0,u.needsLights)y0.ambientLightColor.value=d.state.ambient,y0.sunLights.value=d.state.sun,y0.sunLightShadows.value=d.state.sunShadow,y0.directionalLights.value=d.state.directional,y0.directionalLightShadows.value=d.state.directionalShadow,y0.spotLights.value=d.state.spot,y0.spotLightShadows.value=d.state.spotShadow,y0.rectAreaLights.value=d.state.rectArea,y0.ltc_1.value=d.state.rectAreaLTC1,y0.ltc_2.value=d.state.rectAreaLTC2,y0.pointLights.value=d.state.point,y0.pointLightShadows.value=d.state.pointShadow,y0.hemisphereLights.value=d.state.hemi,y0.sunShadowMatrix.value=d.state.sunShadowMatrix,y0.sunShadowCascade.value=d.state.sunShadowCascade,y0.directionalShadowMatrix.value=d.state.directionalShadowMatrix,y0.spotLightMatrix.value=d.state.spotLightMatrix,y0.spotLightMap.value=d.state.spotLightMap,y0.pointShadowMatrix.value=d.state.pointShadowMatrix;return u.numLightProbeGrids=DX(I.state.lightProbeGridArray),u.currentProgram=q8,u.uniformsList=null,q8}function dU(z,y,c,u,d){let k0=s0.get(z),v0=k0.currentProgram.id+","+u+","+d,V0=k0.programVariants.get(v0);if(V0===void 0)V0=r6(z,y,c),k0.programVariants.set(v0,V0);else k0.currentProgram=V0,k0.uniformsList=null,k0.outputColorSpace=u,k0.toneMapping=d;return V0}function kX(z){if(z.uniformsList===null){let y=z.currentProgram.getUniforms();z.uniformsList=pJ.seqWithValue(y.seq,z.uniforms)}return z.uniformsList}function VX(z,y){let c=s0.get(z);c.outputColorSpace=y.outputColorSpace,c.batching=y.batching,c.batchingColor=y.batchingColor,c.instancing=y.instancing,c.instancingColor=y.instancingColor,c.instancingMorph=y.instancingMorph,c.skinning=y.skinning,c.morphTargets=y.morphTargets,c.morphNormals=y.morphNormals,c.morphColors=y.morphColors,c.morphTargetsCount=y.morphTargetsCount,c.numClippingPlanes=y.numClippingPlanes,c.numIntersection=y.numClipIntersection,c.vertexAlphas=y.vertexAlphas,c.vertexTangents=y.vertexTangents,c.toneMapping=y.toneMapping}function lU(z,y,c,u,d){if(y.isScene!==!0)y=U8;o0.resetTextureUnits();let k0=y.fog,v0=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?y.environment:null,V0=x===null?_.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:H8.workingColorSpace,B0=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,d0=l8.get(u.envMap||v0,B0),i0=u.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,q8=!!c.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),y0=!!c.morphAttributes.position,Y8=!!c.morphAttributes.normal,v8=!!c.morphAttributes.color,w8=a9;if(u.toneMapped){if(x===null||x.isXRRenderTarget===!0)w8=_.toneMapping}let _8=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,Z9=_8!==void 0?_8.length:0,f0=s0.get(u),q9=I.state.lights;if(G0===!0){if(C0===!0||z!==l){let T8=z===l&&u.id===s;i.setState(u,z,T8)}}let L8=!1,m7=!1;if(u.version===f0.__version){if(f0.needsLights&&f0.lightsStateVersion!==q9.state.version)L8=!0;else if(d.isBatchedMesh&&f0.batching===!1)L8=!0;else if(!d.isBatchedMesh&&f0.batching===!0)L8=!0;else if(d.isBatchedMesh&&f0.batchingColor===!0&&d._colorsTexture===null)L8=!0;else if(d.isBatchedMesh&&f0.batchingColor===!1&&d._colorsTexture!==null)L8=!0;else if(d.isInstancedMesh&&f0.instancing===!1)L8=!0;else if(!d.isInstancedMesh&&f0.instancing===!0)L8=!0;else if(d.isSkinnedMesh&&f0.skinning===!1)L8=!0;else if(!d.isSkinnedMesh&&f0.skinning===!0)L8=!0;else if(d.isInstancedMesh&&f0.instancingColor===!0&&d.instanceColor===null)L8=!0;else if(d.isInstancedMesh&&f0.instancingColor===!1&&d.instanceColor!==null)L8=!0;else if(d.isInstancedMesh&&f0.instancingMorph===!0&&d.morphTexture===null)L8=!0;else if(d.isInstancedMesh&&f0.instancingMorph===!1&&d.morphTexture!==null)L8=!0;else if(f0.envMap!==d0)L8=!0;else if(u.fog===!0&&f0.fog!==k0)L8=!0;else if(f0.numClippingPlanes!==void 0&&(f0.numClippingPlanes!==i.numPlanes||f0.numIntersection!==i.numIntersection))L8=!0;else if(f0.vertexAlphas!==i0)L8=!0;else if(f0.vertexTangents!==q8)L8=!0;else if(f0.morphTargets!==y0)L8=!0;else if(f0.morphNormals!==Y8)L8=!0;else if(f0.morphColors!==v8)L8=!0;else if(f0.morphTargetsCount!==Z9)L8=!0;else if(f0.numLightProbeGrids!==DX(I.state.lightProbeGridArray))L8=!0;else if(f0.outputColorSpace!==V0||f0.toneMapping!==w8)m7=!0}else L8=!0,f0.__version=u.version;let K9=f0.currentProgram;if(L8===!0||m7===!0){if(K9=m7===!0?dU(u,y,d,V0,w8):r6(u,y,d),T&&u.isNodeMaterial)T.onUpdateProgram(u,K9,f0)}let nJ=!1,B7=!1,u7=!1,k8=K9.getUniforms(),o8=f0.uniforms;if(E0.useProgram(K9.program))nJ=!0,B7=!0,u7=!0;if(u.id!==s)s=u.id,B7=!0;if(nJ||l!==z){if(E0.buffers.depth.getReversed()&&z.reversedDepth!==!0)z._reversedDepth=!0,z.updateProjectionMatrix();k8.setValue(b,"projectionMatrix",z.projectionMatrix),k8.setValue(b,"viewMatrix",z.matrixWorldInverse);let c8=k8.map.cameraPosition;if(c8!==void 0)c8.setValue(b,m0.setFromMatrixPosition(z.matrixWorld));if(f8.logarithmicDepthBuffer)k8.setValue(b,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)k8.setValue(b,"isOrthographic",z.isOrthographicCamera===!0);if(l!==z)l=z,B7=!0,u7=!0}if(f0.needsLights){if(q9.state.sunShadowMap.length>0)k8.setValue(b,"sunShadowMap",q9.state.sunShadowMap,o0);if(q9.state.directionalShadowMap.length>0)k8.setValue(b,"directionalShadowMap",q9.state.directionalShadowMap,o0);if(q9.state.spotShadowMap.length>0)k8.setValue(b,"spotShadowMap",q9.state.spotShadowMap,o0);if(q9.state.pointShadowMap.length>0)k8.setValue(b,"pointShadowMap",q9.state.pointShadowMap,o0)}if(d.isSkinnedMesh){k8.setOptional(b,d,"bindMatrix"),k8.setOptional(b,d,"bindMatrixInverse");let T8=d.skeleton;if(T8){if(T8.boneTexture===null)T8.computeBoneTexture();k8.setValue(b,"boneTexture",T8.boneTexture,o0)}}if(d.isBatchedMesh){if(k8.setOptional(b,d,"batchingTexture"),k8.setValue(b,"batchingTexture",d._matricesTexture,o0),k8.setOptional(b,d,"batchingIdTexture"),k8.setValue(b,"batchingIdTexture",d._indirectTexture,o0),k8.setOptional(b,d,"batchingColorTexture"),d._colorsTexture!==null)k8.setValue(b,"batchingColorTexture",d._colorsTexture,o0)}let v9=c.morphAttributes;if(v9.position!==void 0||v9.normal!==void 0||v9.color!==void 0)u0.update(d,c,K9);if(B7||f0.receiveShadow!==d.receiveShadow)f0.receiveShadow=d.receiveShadow,k8.setValue(b,"receiveShadow",d.receiveShadow);if((u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial)&&u.envMap===null&&y.environment!==null)o8.envMapIntensity.value=y.environmentIntensity;if(o8.dfgLUT!==void 0)o8.dfgLUT.value=KF();if(B7){if(k8.setValue(b,"toneMappingExposure",_.toneMappingExposure),f0.needsLights)cU(o8,u7);if(k0&&u.fog===!0)J0.refreshFogUniforms(o8,k0);if(J0.refreshMaterialUniforms(o8,u,g0,p0,I.state.transmissionRenderTarget[z.id]),f0.needsLights&&f0.numLightProbeGrids>0){let T8=B,c8=0;for(let c9 of I.state.lightProbeGridArray){if(c9.texture===null)continue;T8.textures[c8]=c9.texture,T8.min[c8]=c9.boundingBox.min,T8.max[c8]=c9.boundingBox.max,T8.resolution[c8]=c9.resolution,T8.intensity[c8]=c9.intensity,c8++}for(let c9 in T8)T8[c9].length=c8;o8.probesSH.value=T8.textures,o8.probesMin.value=T8.min,o8.probesMax.value=T8.max,o8.probesResolution.value=T8.resolution,o8.probesIntensity.value=T8.intensity}pJ.upload(b,kX(f0),o8,o0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)pJ.upload(b,kX(f0),o8,o0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)k8.setValue(b,"center",d.center);if(k8.setValue(b,"modelViewMatrix",d.modelViewMatrix),k8.setValue(b,"normalMatrix",d.normalMatrix),k8.setValue(b,"modelMatrix",d.matrixWorld),u.uniformsGroups!==void 0){let T8=u.uniformsGroups;for(let c8=0,c9=T8.length;c8<c9;c8++){let OX=T8[c8];O0.update(OX,K9),O0.bind(OX,K9)}}return K9}function cU(z,y){z.ambientLightColor.needsUpdate=y,z.sunLights.needsUpdate=y,z.sunLightShadows.needsUpdate=y,z.directionalLights.needsUpdate=y,z.directionalLightShadows.needsUpdate=y,z.pointLights.needsUpdate=y,z.pointLightShadows.needsUpdate=y,z.spotLights.needsUpdate=y,z.spotLightShadows.needsUpdate=y,z.rectAreaLights.needsUpdate=y,z.hemisphereLights.needsUpdate=y}function nU(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return p},this.getActiveMipmapLevel=function(){return n},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(z,y,c){let u=s0.get(z);if(u.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,u.__autoAllocateDepthBuffer===!1)u.__useRenderToTexture=!1;s0.get(z.texture).__webglTexture=y,s0.get(z.depthTexture).__webglTexture=u.__autoAllocateDepthBuffer?void 0:c,u.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,y){let c=s0.get(z);c.__webglFramebuffer=y,c.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(z,y=0,c=0){x=z,p=y,n=c;let u=null,d=!1,k0=!1;if(z){let V0=s0.get(z);if(V0.__useDefaultFramebuffer!==void 0){E0.bindFramebuffer(b.FRAMEBUFFER,V0.__webglFramebuffer),a.copy(z.viewport),T0.copy(z.scissor),A0=z.scissorTest,E0.viewport(a),E0.scissor(T0),E0.setScissorTest(A0),s=-1;return}else if(V0.__webglFramebuffer===void 0)o0.setupRenderTarget(z);else if(V0.__hasExternalTextures)o0.rebindTextures(z,s0.get(z.texture).__webglTexture,s0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let i0=z.depthTexture;if(V0.__boundDepthTexture!==i0){if(i0!==null&&s0.has(i0)&&(z.width!==i0.image.width||z.height!==i0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");o0.setupDepthRenderbuffer(z)}}let B0=z.texture;if(B0.isData3DTexture||B0.isDataArrayTexture||B0.isCompressedArrayTexture)k0=!0;let d0=s0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(d0[y]))u=d0[y][c];else u=d0[y];d=!0}else if(z.samples>0&&o0.useMultisampledRTT(z)===!1)u=s0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(d0))u=d0[c];else u=d0;a.copy(z.viewport),T0.copy(z.scissor),A0=z.scissorTest}else a.copy(Z8).multiplyScalar(g0).round(),T0.copy(c0).multiplyScalar(g0).round(),A0=N8;if(c!==0)u=f;if(E0.bindFramebuffer(b.FRAMEBUFFER,u))E0.drawBuffers(z,u);if(E0.viewport(a),E0.scissor(T0),E0.setScissorTest(A0),d){let V0=s0.get(z.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+y,V0.__webglTexture,c)}else if(k0){let V0=y;for(let B0=0;B0<z.textures.length;B0++){let d0=s0.get(z.textures[B0]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+B0,d0.__webglTexture,c,V0)}}else if(z!==null&&c!==0){let V0=s0.get(z.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,V0.__webglTexture,c)}s=-1};function RX(z){let y=s0.get(z);if(y.__readFormat!==z.format||y.__readType!==z.type)y.__readFormat=z.format,y.__readType=z.type,y.__formatReadable=f8.textureFormatReadable(z.format),y.__typeReadable=f8.textureTypeReadable(z.type);return y}if(this.readRenderTargetPixels=function(z,y,c,u,d,k0,v0,V0=0){if(!(z&&z.isWebGLRenderTarget)){l0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B0=s0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&v0!==void 0)B0=B0[v0];if(Array.isArray(B0))B0=B0[0];if(B0){let d0=E0.getBoundFramebuffer(b.READ_FRAMEBUFFER);E0.bindFramebuffer(b.READ_FRAMEBUFFER,B0);try{let i0=z.textures[V0],q8=i0.format,y0=i0.type;if(z.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+V0);let Y8=RX(i0);if(Y8.__formatReadable===!1){l0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Y8.__typeReadable===!1){l0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=z.width-u&&(c>=0&&c<=z.height-d))b.readPixels(y,c,u,d,$0.convert(q8),$0.convert(y0),k0)}finally{E0.bindFramebuffer(b.READ_FRAMEBUFFER,d0)}}},this.readRenderTargetPixelsAsync=async function(z,y,c,u,d,k0,v0,V0=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B0=s0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&v0!==void 0)B0=B0[v0];if(Array.isArray(B0))B0=B0[0];if(B0)if(y>=0&&y<=z.width-u&&(c>=0&&c<=z.height-d)){let d0=E0.getBoundFramebuffer(b.READ_FRAMEBUFFER);E0.bindFramebuffer(b.READ_FRAMEBUFFER,B0);let i0=z.textures[V0],q8=i0.format,y0=i0.type;if(z.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+V0);let Y8=RX(i0);if(Y8.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Y8.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let v8=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,v8),b.bufferData(b.PIXEL_PACK_BUFFER,k0.byteLength,b.STREAM_READ),b.readPixels(y,c,u,d,$0.convert(q8),$0.convert(y0),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),E0.bindFramebuffer(b.READ_FRAMEBUFFER,d0);let w8=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await K5(b,w8,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,v8),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,k0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(v8),b.deleteSync(w8),k0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,y=null,c=0){let u=Math.pow(2,-c),d=Math.floor(z.image.width*u),k0=Math.floor(z.image.height*u),v0=y!==null?y.x:0,V0=y!==null?y.y:0;o0.setTexture2D(z,0),E0.activeTexture(b.TEXTURE0),b.copyTexSubImage2D(b.TEXTURE_2D,c,0,0,v0,V0,d,k0),E0.unbindTexture()},this.copyTextureToTexture=function(z,y,c=null,u=null,d=0,k0=0){let v0,V0,B0,d0,i0,q8,y0,Y8,v8,w8=z.isCompressedTexture?z.mipmaps[k0]:z.image;if(c!==null)v0=c.max.x-c.min.x,V0=c.max.y-c.min.y,B0=c.isBox3?c.max.z-c.min.z:1,d0=c.min.x,i0=c.min.y,q8=c.isBox3?c.min.z:0;else{let k8=Math.pow(2,-d);if(v0=Math.floor(z.width*k8),V0=Math.floor(z.height*k8),z.isDataArrayTexture)B0=w8.depth;else if(z.isData3DTexture)B0=Math.floor(w8.depth*k8);else B0=1;d0=0,i0=0,q8=0}if(u!==null)y0=u.x,Y8=u.y,v8=u.z;else y0=0,Y8=0,v8=0;let _8=$0.convert(y.format),Z9=$0.convert(y.type),f0;if(y.isData3DTexture)o0.setTexture3D(y,0),f0=b.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)o0.setTexture2DArray(y,0),f0=b.TEXTURE_2D_ARRAY;else o0.setTexture2D(y,0),f0=b.TEXTURE_2D;E0.activeTexture(b.TEXTURE0),E0.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,y.flipY),E0.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),E0.pixelStorei(b.UNPACK_ALIGNMENT,y.unpackAlignment);let q9=E0.getParameter(b.UNPACK_ROW_LENGTH),L8=E0.getParameter(b.UNPACK_IMAGE_HEIGHT),m7=E0.getParameter(b.UNPACK_SKIP_PIXELS),K9=E0.getParameter(b.UNPACK_SKIP_ROWS),nJ=E0.getParameter(b.UNPACK_SKIP_IMAGES);E0.pixelStorei(b.UNPACK_ROW_LENGTH,w8.width),E0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,w8.height),E0.pixelStorei(b.UNPACK_SKIP_PIXELS,d0),E0.pixelStorei(b.UNPACK_SKIP_ROWS,i0),E0.pixelStorei(b.UNPACK_SKIP_IMAGES,q8);let B7=z.isDataArrayTexture||z.isData3DTexture,u7=y.isDataArrayTexture||y.isData3DTexture;if(z.isDepthTexture){let k8=s0.get(z),o8=s0.get(y),v9=s0.get(k8.__renderTarget),T8=s0.get(o8.__renderTarget);E0.bindFramebuffer(b.READ_FRAMEBUFFER,v9.__webglFramebuffer),E0.bindFramebuffer(b.DRAW_FRAMEBUFFER,T8.__webglFramebuffer);for(let c8=0;c8<B0;c8++){if(B7)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s0.get(z).__webglTexture,d,q8+c8),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s0.get(y).__webglTexture,k0,v8+c8);b.blitFramebuffer(d0,i0,d0+v0,i0+V0,y0,Y8,y0+v0,Y8+V0,b.DEPTH_BUFFER_BIT,b.NEAREST)}E0.bindFramebuffer(b.READ_FRAMEBUFFER,null),E0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(d!==0||z.isRenderTargetTexture||s0.has(z)){let k8=s0.get(z),o8=s0.get(y);E0.bindFramebuffer(b.READ_FRAMEBUFFER,h),E0.bindFramebuffer(b.DRAW_FRAMEBUFFER,v);for(let v9=0;v9<B0;v9++){if(B7)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,k8.__webglTexture,d,q8+v9);else b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,k8.__webglTexture,d);if(u7)b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,o8.__webglTexture,k0,v8+v9);else b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,o8.__webglTexture,k0);if(d!==0)b.blitFramebuffer(d0,i0,d0+v0,i0+V0,y0,Y8,y0+v0,Y8+V0,b.COLOR_BUFFER_BIT,b.NEAREST);else if(u7)b.copyTexSubImage3D(f0,k0,y0,Y8,v8+v9,d0,i0,v0,V0);else b.copyTexSubImage2D(f0,k0,y0,Y8,d0,i0,v0,V0)}E0.bindFramebuffer(b.READ_FRAMEBUFFER,null),E0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(u7)if(z.isDataTexture||z.isData3DTexture)b.texSubImage3D(f0,k0,y0,Y8,v8,v0,V0,B0,_8,Z9,w8.data);else if(y.isCompressedArrayTexture)b.compressedTexSubImage3D(f0,k0,y0,Y8,v8,w8.width,w8.height,B0,_8,w8.data);else b.texSubImage3D(f0,k0,y0,Y8,v8,v0,V0,B0,_8,Z9,w8);else if(z.isDataTexture)b.texSubImage2D(b.TEXTURE_2D,k0,y0,Y8,v0,V0,_8,Z9,w8.data);else if(z.isCompressedTexture)b.compressedTexSubImage2D(b.TEXTURE_2D,k0,y0,Y8,w8.width,w8.height,_8,w8.data);else b.texSubImage2D(b.TEXTURE_2D,k0,y0,Y8,v0,V0,_8,Z9,w8);if(E0.pixelStorei(b.UNPACK_ROW_LENGTH,q9),E0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,L8),E0.pixelStorei(b.UNPACK_SKIP_PIXELS,m7),E0.pixelStorei(b.UNPACK_SKIP_ROWS,K9),E0.pixelStorei(b.UNPACK_SKIP_IMAGES,nJ),k0===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0)b.generateMipmap(f0);E0.unbindTexture()},this.initRenderTarget=function(z){if(s0.get(z).__webglFramebuffer===void 0)o0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)o0.setTextureCube(z,0);else if(z.isData3DTexture)o0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)o0.setTexture2DArray(z,0);else o0.setTexture2D(z,0);E0.unbindTexture()},this.resetState=function(){p=0,n=0,x=null,E0.reset(),Y0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return XK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=H8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=H8._getUnpackColorSpace()}}var d9={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},F8=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +200€",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+100€ Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],WU=[0,50,100,200],dK=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra 200€.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras 200€).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras 200€).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras 200€.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras 150€.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas 75€.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas 25€ por cada casa y 100€ por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das 25€ a cada jugador.",action:"payEach",amount:25}],lK=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras 200€.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras 100€.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas 50€.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras 30€ de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras 50€.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas 100€.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras 100€.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas 50€.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: 40€ por casa y 115€ por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra 200€.",action:"moveTo",target:0}],h7=[{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna 3D",color:"#2ca657",hex:2926167},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco 3D",color:"#4c8ed1",hex:5017297},{id:"car",emoji:"\uD83C\uDFCE️",label:"Deportivo 3D",color:"#7564b3",hex:7693491},{id:"crown",emoji:"\uD83D\uDC51",label:"Corona Oro 3D",color:"#cc6690",hex:13395600},{id:"guitar",emoji:"\uD83C\uDFB8",label:"Guitarra 3D",color:"#df8330",hex:14648112},{id:"bag",emoji:"\uD83C\uDF92",label:"Mochila IES 3D",color:"#2ba0a3",hex:2859171}];var UU={type:"change"},nK={type:"start"},qU={type:"end"},F$=new Z6,YU=new P9,XF=Math.cos(70*g9.DEG2RAD),i8=new w,E9=2*Math.PI,M8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cK=0.000001;class sK extends W${constructor(J,Q=null){super(J,Q);if(this.state=M8.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:I7.ROTATE,MIDDLE:I7.DOLLY,RIGHT:I7.PAN},this.touches={ONE:w7.ROTATE,TWO:w7.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new _9,this._lastTargetPosition=new w,this._quat=new _9().setFromUnitVectors(J.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hJ,this._sphericalDelta=new hJ,this._scale=1,this._panOffset=new w,this._rotateStart=new o,this._rotateEnd=new o,this._rotateDelta=new o,this._panStart=new o,this._panEnd=new o,this._panDelta=new o,this._dollyStart=new o,this._dollyEnd=new o,this._dollyDelta=new o,this._dollyDirection=new w,this._mouse=new o,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=UF.bind(this),this._onPointerDown=WF.bind(this),this._onPointerUp=YF.bind(this),this._onContextMenu=DF.bind(this),this._onMouseWheel=GF.bind(this),this._onKeyDown=NF.bind(this),this._onTouchStart=FF.bind(this),this._onTouchMove=EF.bind(this),this._onMouseDown=qF.bind(this),this._onMouseMove=HF.bind(this),this._interceptControlDown=kF.bind(this),this._interceptControlUp=VF.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=M8.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(UU),this.update(),this.state=M8.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if(i8.copy(Q).sub(this.target),i8.applyQuaternion(this._quat),this._spherical.setFromVector3(i8),this.autoRotate&&this.state===M8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=E9;else if($>Math.PI)$-=E9;if(Z<-Math.PI)Z+=E9;else if(Z>Math.PI)Z-=E9;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=X!=this._spherical.radius}if(i8.setFromSpherical(this._spherical),i8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(i8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let W=i8.length();X=this._clampDistance(W*this._scale);let U=W-X;this.object.position.addScaledVector(this._dollyDirection,U),this.object.updateMatrixWorld(),K=!!U}else if(this.object.isOrthographicCamera){let W=new w(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let U=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=U!==this.object.zoom;let Y=new w(this._mouse.x,this._mouse.y,0);Y.unproject(this.object),this.object.position.sub(Y).add(W),this.object.updateMatrixWorld(),X=i8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(F$.origin.copy(this.object.position),F$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(F$.direction))<XF)this.object.lookAt(this.target);else YU.setFromNormalAndCoplanarPoint(this.object.up,this.target),F$.intersectPlane(YU,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>cK||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cK||this._lastTargetPosition.distanceToSquared(this.target)>cK)return this.dispatchEvent(UU),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return E9/60*this.autoRotateSpeed*J;else return E9/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){i8.setFromMatrixColumn(Q,0),i8.multiplyScalar(-J),this._panOffset.add(i8)}_panUp(J,Q){if(this.screenSpacePanning===!0)i8.setFromMatrixColumn(Q,1);else i8.setFromMatrixColumn(Q,0),i8.crossVectors(this.object.up,i8);i8.multiplyScalar(J),this._panOffset.add(i8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;i8.copy(Z).sub(this.target);let K=i8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,X=$.width,W=$.height;this._mouse.x=Z/X*2-1,this._mouse.y=-(K/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientY),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(E9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(E9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(E9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-E9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(E9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-E9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(E9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(E9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=(J.pageX+Q.x)*0.5,W=(J.pageY+Q.y)*0.5;this._updateZoomParameters(X,W)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new o,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function WF(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function UF(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function YF(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qU),this.state=M8.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function qF(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case I7.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=M8.DOLLY;break;case I7.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=M8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=M8.ROTATE}break;case I7.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=M8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=M8.PAN}break;default:this.state=M8.NONE}if(this.state!==M8.NONE)this.dispatchEvent(nK)}function HF(J){switch(this.state){case M8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case M8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case M8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function GF(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==M8.NONE)return;J.preventDefault(),this.dispatchEvent(nK),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(qU)}function NF(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function FF(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case w7.ROTATE:if(this.enableRotate===!1){this.state=M8.NONE;break}this._handleTouchStartRotate(J),this.state=M8.TOUCH_ROTATE;break;case w7.PAN:if(this.enablePan===!1){this.state=M8.NONE;break}this._handleTouchStartPan(J),this.state=M8.TOUCH_PAN;break;default:this.state=M8.NONE}break;case 2:switch(this.touches.TWO){case w7.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=M8.TOUCH_DOLLY_PAN;break;case w7.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=M8.TOUCH_DOLLY_ROTATE;break;default:this.state=M8.NONE}break;default:this.state=M8.NONE}if(this.state!==M8.NONE)this.dispatchEvent(nK)}function EF(J){switch(this._trackPointer(J),this.state){case M8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case M8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case M8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case M8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=M8.NONE}}function DF(J){if(this.enabled===!1)return;J.preventDefault()}function kF(J){if(J.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function VF(J){if(J.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class iK extends g6{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new P8;J.deleteAttribute("uv");let Q=new X0({side:U9}),$=new X0,Z=new b7(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new Z0(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let X=new uQ(J,$,6),W=new r8;W.position.set(-10.906,2.009,1.846),W.rotation.set(0,-0.195,0),W.scale.set(2.328,7.905,4.651),W.updateMatrix(),X.setMatrixAt(0,W.matrix),W.position.set(-5.607,-0.754,-0.758),W.rotation.set(0,0.994,0),W.scale.set(1.97,1.534,3.955),W.updateMatrix(),X.setMatrixAt(1,W.matrix),W.position.set(6.167,0.857,7.803),W.rotation.set(0,0.561,0),W.scale.set(3.927,6.285,3.687),W.updateMatrix(),X.setMatrixAt(2,W.matrix),W.position.set(-2.017,0.018,6.124),W.rotation.set(0,0.333,0),W.scale.set(2.002,4.566,2.064),W.updateMatrix(),X.setMatrixAt(3,W.matrix),W.position.set(2.291,-0.756,-2.621),W.rotation.set(0,-0.286,0),W.scale.set(1.546,1.552,1.496),W.updateMatrix(),X.setMatrixAt(4,W.matrix),W.position.set(-2.193,-0.369,-5.547),W.rotation.set(0,0.516,0),W.scale.set(3.875,3.487,2.986),W.updateMatrix(),X.setMatrixAt(5,W.matrix),this.add(X);let U=new Z0(J,n6(50));U.position.set(-16.116,14.37,8.208),U.scale.set(0.1,2.428,2.739),this.add(U);let Y=new Z0(J,n6(50));Y.position.set(-16.109,18.021,-8.207),Y.scale.set(0.1,2.425,2.751),this.add(Y);let q=new Z0(J,n6(17));q.position.set(14.904,12.198,-1.832),q.scale.set(0.15,4.265,6.331),this.add(q);let H=new Z0(J,n6(43));H.position.set(-0.462,8.89,14.52),H.scale.set(4.38,5.441,0.088),this.add(H);let N=new Z0(J,n6(20));N.position.set(3.235,11.486,-12.541),N.scale.set(2.5,2,0.1),this.add(N);let G=new Z0(J,n6(100));G.position.set(0,20,0),G.scale.set(1,0.1,1),this.add(G)}dispose(){super.dispose();let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function n6(J){return new tQ({color:0,emissive:16777215,emissiveIntensity:J})}var uJ=new w;function S9(J,Q,$,Z,K,X){let W=2*Math.PI*K/4,U=Math.max(X-2*K,0),Y=Math.PI/4;uJ.copy(Q),uJ[Z]=0,uJ.normalize();let q=0.5*W/(W+U),H=1-uJ.angleTo(J)/Y;if(Math.sign(uJ[$])===1)return H*q;else return U/(W+U)+q+q*(1-H)}class $9 extends P8{constructor(J=1,Q=1,$=1,Z=2,K=0.1){let X=Z*2+1;K=Math.min(J/2,Q/2,$/2,K);super(1,1,1,X,X,X);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Q,depth:$,segments:Z,radius:K},X===1)return;let W=this.toNonIndexed();this.index=null,this.attributes.position=W.attributes.position,this.attributes.normal=W.attributes.normal,this.attributes.uv=W.attributes.uv;let U=new w,Y=new w,q=new w(J,Q,$).divideScalar(2).subScalar(K),H=this.attributes.position.array,N=this.attributes.normal.array,G=this.attributes.uv.array,D=H.length/6,V=new w,M=0.5/X;for(let k=0,E=0;k<H.length;k+=3,E+=2)switch(U.fromArray(H,k),Y.copy(U),Y.x-=Math.sign(Y.x)*M,Y.y-=Math.sign(Y.y)*M,Y.z-=Math.sign(Y.z)*M,Y.normalize(),H[k+0]=q.x*Math.sign(U.x)+Y.x*K,H[k+1]=q.y*Math.sign(U.y)+Y.y*K,H[k+2]=q.z*Math.sign(U.z)+Y.z*K,N[k+0]=Y.x,N[k+1]=Y.y,N[k+2]=Y.z,Math.floor(k/D)){case 0:V.set(1,0,0),G[E+0]=S9(V,Y,"z","y",K,$),G[E+1]=1-S9(V,Y,"y","z",K,Q);break;case 1:V.set(-1,0,0),G[E+0]=1-S9(V,Y,"z","y",K,$),G[E+1]=1-S9(V,Y,"y","z",K,Q);break;case 2:V.set(0,1,0),G[E+0]=1-S9(V,Y,"x","z",K,J),G[E+1]=S9(V,Y,"z","x",K,$);break;case 3:V.set(0,-1,0),G[E+0]=1-S9(V,Y,"x","z",K,J),G[E+1]=1-S9(V,Y,"z","x",K,$);break;case 4:V.set(0,0,1),G[E+0]=1-S9(V,Y,"x","y",K,J),G[E+1]=1-S9(V,Y,"y","x",K,Q);break;case 5:V.set(0,0,-1),G[E+0]=S9(V,Y,"x","y",K,J),G[E+1]=1-S9(V,Y,"y","x",K,Q);break}}static fromJSON(J){return new $9(J.width,J.height,J.depth,J.segments,J.radius)}}function K7(J,Q){let $=document.createElement("canvas");return $.width=J,$.height=Q,$}function X7(J,Q=8,$=1,Z=1){let K=new f7(J);if(K.colorSpace=j7,K.anisotropy=Q,$!==1||Z!==1)K.wrapS=BJ,K.wrapT=BJ,K.repeat.set($,Z);return K.needsUpdate=!0,K}function E$(J,Q,$,Z,K,X,W=3){let U=Q.split(" "),Y=[],q="";for(let G of U){let D=q?`${q} ${G}`:G;if(J.measureText(D).width>K&&q)Y.push(q),q=G;else q=D}if(q)Y.push(q);let H=Y.slice(0,W),N=(H.length-1)*X;H.forEach((G,D)=>J.fillText(G,$,Z-N/2+D*X))}function HU(){let Q=K7(128,128),$=Q.getContext("2d"),Z=$.createRadialGradient(64,64,10,64,64,61.44);return Z.addColorStop(0,"rgba(10, 14, 12, 0.85)"),Z.addColorStop(0.65,"rgba(10, 14, 12, 0.35)"),Z.addColorStop(1,"rgba(10, 14, 12, 0.0)"),$.fillStyle=Z,$.fillRect(0,0,128,128),X7(Q,2)}function GU(){let Q=K7(2048,2048),$=Q.getContext("2d"),Z=$.createRadialGradient(1024,1024,120,1024,1024,1474.56);Z.addColorStop(0,"#ebe3d0"),Z.addColorStop(0.6,"#ddd3be"),Z.addColorStop(1,"#cfc3aa"),$.fillStyle=Z,$.fillRect(0,0,2048,2048),$.strokeStyle="rgba(100, 86, 65, 0.14)",$.lineWidth=2;for(let U=0;U<=2048;U+=64)$.beginPath(),$.moveTo(U,0),$.lineTo(U,2048),$.stroke(),$.beginPath(),$.moveTo(0,U),$.lineTo(2048,U),$.stroke();$.save(),$.fillStyle="#4e8a38",$.beginPath(),$.roundRect(48,48,690,690,42),$.fill(),$.strokeStyle="#d6c7a7",$.lineWidth=14,$.stroke(),$.strokeStyle="#e5d8bc",$.lineWidth=54,$.lineCap="round",$.beginPath(),$.moveTo(96,690),$.quadraticCurveTo(390,410,690,120),$.stroke(),$.beginPath(),$.moveTo(140,150),$.quadraticCurveTo(380,390,670,660),$.stroke(),$.restore(),$.save(),$.fillStyle="#e8c474",$.beginPath(),$.roundRect(1310,48,690,690,42),$.fill(),$.strokeStyle="#c49844",$.lineWidth=10,$.stroke(),$.fillStyle="#2f7a38",$.beginPath(),$.roundRect(1558,770,442,490,36),$.fill(),$.restore(),$.save(),$.fillStyle="#cad2da",$.beginPath(),$.roundRect(48,1310,690,690,42),$.fill(),$.strokeStyle="#94a3b8",$.lineWidth=10,$.stroke(),$.fillStyle="#2d7052",$.fillRect(104,1683,450,265),$.strokeStyle="#ffffff",$.lineWidth=6,$.strokeRect(118,1697,422,237),$.beginPath(),$.moveTo(329,1697),$.lineTo(329,1934),$.stroke(),$.beginPath(),$.arc(329,1816,44,0,Math.PI*2),$.stroke(),$.fillStyle="#c25921",$.fillRect(118,1773,68,86),$.fillRect(472,1773,68,86),$.strokeRect(118,1773,68,86),$.strokeRect(472,1773,68,86),$.restore(),$.save(),$.fillStyle="#efe5cf",$.beginPath(),$.roundRect(1310,1310,690,690,42),$.fill(),$.strokeStyle="#1d4ed8",$.lineWidth=12,$.stroke(),$.strokeStyle="#d97706",$.lineWidth=5,$.beginPath(),$.roundRect(1330,1330,650,650,32),$.stroke(),$.restore();let K=148;$.fillStyle="#333a45",$.fillRect(1024-K/2,240,K,1568),$.fillRect(240,1024-K/2,1568,K),$.beginPath(),$.arc(1024,1024,452,0,Math.PI*2),$.fillStyle="#333a45",$.fill(),$.strokeStyle="#f3ece0",$.lineWidth=10,$.beginPath(),$.arc(1024,1024,458,0,Math.PI*2),$.stroke(),$.save(),$.strokeStyle="rgba(255,255,255,0.68)",$.lineWidth=6,$.setLineDash([28,24]),$.beginPath(),$.arc(1024,1024,396,0,Math.PI*2),$.stroke(),$.restore(),$.fillStyle="rgba(255,255,255,0.82)";let X=(U,Y,q)=>{for(let H=-3;H<=3;H++)if(q)$.fillRect(U+H*19-5,Y-22,10,44);else $.fillRect(U-22,Y+H*19-5,44,10)};X(1024,532,!0),X(1024,1516,!0),X(532,1024,!1),X(1516,1024,!1),$.save(),$.beginPath(),$.arc(1024,1024,332,0,Math.PI*2);let W=$.createRadialGradient(1024,1024,30,1024,1024,332);return W.addColorStop(0,"#1e5b3f"),W.addColorStop(0.75,"#133d2a"),W.addColorStop(1,"#0b2619"),$.fillStyle=W,$.fill(),$.lineWidth=14,$.strokeStyle="#d97706",$.stroke(),$.strokeStyle="rgba(251, 191, 36, 0.22)",$.lineWidth=4,$.beginPath(),$.arc(1024,1024,278,0,Math.PI*2),$.stroke(),$.fillStyle="rgba(254, 243, 199, 0.28)",$.textAlign="center",$.textBaseline="middle",$.font="900 44px system-ui, sans-serif",$.fillText("DOS HERMANAS",1024,828),$.font="800 24px system-ui, sans-serif",$.fillText("EDICIÓN NAZARENA 3D",1024,1230),$.restore(),$.strokeStyle="#1e3a8a",$.lineWidth=16,$.strokeRect(12,12,2024,2024),$.strokeStyle="#d97706",$.lineWidth=6,$.strokeRect(28,28,1992,1992),X7(Q,8)}function NU(J=3,Q=2){let Z=K7(256,256),K=Z.getContext("2d");K.fillStyle="#9c3e23",K.fillRect(0,0,256,256);let X=8,W=8,U=256/X,Y=256/W;for(let q=0;q<X;q++)for(let H=0;H<W;H++){let N=H*Y+(q%2?Y*0.5:0),G=q*U,D=(q*7+H*13)%21-10,V=K.createLinearGradient(N,G,N+Y,G);V.addColorStop(0,`rgb(${148+D}, ${58+D*0.4}, ${33+D*0.3})`),V.addColorStop(0.5,`rgb(${214+D}, ${98+D*0.4}, ${58+D*0.3})`),V.addColorStop(1,`rgb(${132+D}, ${47+D*0.3}, ${26+D*0.2})`),K.fillStyle=V,K.beginPath(),K.roundRect(N%256,G+1,Y-1,U-2,4),K.fill(),K.fillStyle="rgba(38, 12, 5, 0.36)",K.fillRect(0,G+U-3,256,3)}return X7(Z,4,J,Q)}function D$(J="#f7f1e3",Q=2,$=2){let K=K7(256,256),X=K.getContext("2d");X.fillStyle=J,X.fillRect(0,0,256,256);for(let W=0;W<1600;W++){let U=Math.random()*0.05;X.fillStyle=Math.random()>0.5?`rgba(255,255,255,${U})`:`rgba(92,70,45,${U})`,X.fillRect(Math.random()*256,Math.random()*256,3,3)}return X7(K,4,Q,$)}function FU(J=3,Q=2){let Z=K7(256,256),K=Z.getContext("2d");K.fillStyle="#ddd0bc",K.fillRect(0,0,256,256);let X=10,W=5,U=256/X,Y=256/W;for(let q=0;q<X;q++)for(let H=-1;H<=W;H++){let N=H*Y+(q%2?Y*0.5:0),G=q*U,D=(q*17+H*29)%24-12;K.fillStyle=`rgb(${178+D}, ${88+D*0.5}, ${58+D*0.4})`,K.fillRect(N+2,G+2,Y-4,U-4)}return X7(Z,4,J,Q)}function EU(){let Q=K7(256,256),$=Q.getContext("2d");$.fillStyle="#dce4ee",$.fillRect(0,0,256,256);for(let Z=0;Z<6;Z++)for(let K=0;K<4;K++){let X=10+K*60,W=10+Z*41,U=$.createLinearGradient(X,W,X,W+30);U.addColorStop(0,"#0f2942"),U.addColorStop(0.5,"#38bdf8"),U.addColorStop(1,"#0c4a6e"),$.fillStyle=U,$.fillRect(X,W,48,30),$.strokeStyle="#334155",$.lineWidth=3,$.strokeRect(X,W,48,30)}return X7(Q,4)}function DU(){let J=K7(512,512),Q=J.getContext("2d");Q.fillStyle="#4a2b17",Q.fillRect(0,0,512,512);for(let $=0;$<512;$+=2){let Z=Math.sin($*0.06)*16+Math.sin($*0.2)*5+(Math.random()-0.5)*7;Q.fillStyle=`rgb(${86+Z}, ${50+Z*0.55}, ${27+Z*0.3})`,Q.fillRect(0,$,512,2)}return X7(J,4,3,3)}function dJ(J,Q,$,Z="#ffffff",K=""){let X=K7(512,160),W=X.getContext("2d"),U=W.createLinearGradient(0,0,512,160);if(U.addColorStop(0,Q),U.addColorStop(1,"#090d16"),W.fillStyle=U,W.fillRect(0,0,512,160),W.strokeStyle=Z,W.lineWidth=10,W.strokeRect(8,8,496,144),W.fillStyle=$,W.textAlign="center",W.textBaseline="middle",W.font=K?"900 46px system-ui, sans-serif":"900 54px system-ui, sans-serif",W.fillText(J,256,K?66:84,456),K)W.fillStyle=Z,W.font="800 24px system-ui, sans-serif",W.fillText(K,256,118,440);return X7(X,4)}function kU(J){let $=J.id%10===0?384:256,Z=384,K=K7($,384),X=K.getContext("2d");if(J.type==="station"){let W=X.createLinearGradient(0,0,$,384);W.addColorStop(0,"#131029"),W.addColorStop(1,"#2b1c54"),X.fillStyle=W}else if(J.type==="festivity"){let W=X.createLinearGradient(0,0,0,384);W.addColorStop(0,"#fff7ed"),W.addColorStop(1,"#fed7aa"),X.fillStyle=W}else if(J.type==="go"){let W=X.createLinearGradient(0,0,$,384);W.addColorStop(0,"#dcfce7"),W.addColorStop(1,"#bbf7d0"),X.fillStyle=W}else if(J.type==="jail")X.fillStyle="#ebedf0";else if(J.type==="parking"){let W=X.createLinearGradient(0,0,$,384);W.addColorStop(0,"#ecfccb"),W.addColorStop(1,"#fef08a"),X.fillStyle=W}else if(J.type==="gojail"){let W=X.createLinearGradient(0,0,$,384);W.addColorStop(0,"#fee2e2"),W.addColorStop(1,"#fecaca"),X.fillStyle=W}else{let W=X.createLinearGradient(0,0,0,384);W.addColorStop(0,"#faf8f2"),W.addColorStop(1,"#ede8dc"),X.fillStyle=W}if(X.fillRect(0,0,$,384),X.strokeStyle="#1e2c23",X.lineWidth=8,X.strokeRect(4,4,$-8,376),X.strokeStyle="rgba(217, 119, 6, 0.28)",X.lineWidth=2,X.strokeRect(12,12,$-24,360),X.textAlign="center",X.textBaseline="middle",J.type==="property"){let W=d9[J.group];X.fillStyle=W.bg,X.fillRect(8,8,$-16,86),X.strokeStyle="#1e2c23",X.lineWidth=6,X.beginPath(),X.moveTo(8,94),X.lineTo($-8,94),X.stroke(),X.fillStyle="rgba(255,255,255,0.2)",X.fillRect(8,8,$-16,26),X.fillStyle="#122017",X.font="800 30px system-ui, -apple-system, sans-serif",E$(X,J.name.toUpperCase(),$/2,198,$-28,34,3),X.strokeStyle="rgba(27,43,33,0.18)",X.lineWidth=3,X.beginPath(),X.moveTo(42,290),X.lineTo($-42,290),X.stroke(),X.fillStyle="#163020",X.font="900 38px system-ui, -apple-system, sans-serif",X.fillText(`${J.price}€`,$/2,336)}else if(J.type==="station"){let W=J.id===5?"#f59e0b":J.id===15?"#22d3ee":"#c084fc";X.strokeStyle=W,X.lineWidth=8,X.strokeRect(14,14,$-28,356),X.fillStyle=W,X.font="800 20px system-ui, sans-serif",X.fillText(J.sub.toUpperCase(),$/2,54),X.font="68px serif",X.fillText(J.icon,$/2,142),X.fillStyle="#ffffff",X.font="900 34px system-ui, sans-serif",E$(X,J.name,$/2,240,$-32,38,2),X.fillStyle="#fde047",X.font="900 38px system-ui, sans-serif",X.fillText(`${J.price}€`,$/2,332)}else if(J.type==="jail"){X.fillStyle="#ffedd5",X.fillRect($*0.26,8,$*0.74-8,276.48),X.fillStyle="#c2410c";for(let W=$*0.3;W<$-16;W+=26)X.fillRect(W,8,7,276.48);X.strokeStyle="#1e2c23",X.lineWidth=7,X.strokeRect($*0.26,8,$*0.74-8,276.48),X.fillStyle="rgba(255,247,237,0.96)",X.fillRect($*0.31,76.80000000000001,$*0.62,128),X.strokeStyle="#9a3412",X.lineWidth=5,X.strokeRect($*0.31,76.80000000000001,$*0.62,128),X.fillStyle="#7c2d12",X.font="900 28px system-ui, sans-serif",X.fillText("IES GONZALO",$*0.62,111.35999999999999),X.fillText("NAZARENO",$*0.62,145.92000000000002),X.fillStyle="#b91c1c",X.font="800 20px system-ui, sans-serif",X.fillText("CÁRCEL / JEFATURA",$*0.62,180.48),X.fillStyle="#334155",X.font="900 24px system-ui, sans-serif",X.fillText("SOLO DE VISITA",$*0.54,334.08)}else if(J.type==="go")X.fillStyle="#14532d",X.font="900 48px system-ui, sans-serif",X.fillText("SALIDA",$/2,118),X.fillStyle="#166534",X.font="700 24px system-ui, sans-serif",X.fillText("Pza. Constitución",$/2,174),X.fillStyle="#dc2626",X.font="900 44px system-ui, sans-serif",X.fillText("COBRA 200€",$/2,245),X.font="900 54px system-ui, sans-serif",X.fillText("←",$/2,322);else if(J.type==="parking")X.fillStyle="#365314",X.font="74px serif",X.fillText("\uD83C\uDF33",$/2,110),X.font="900 36px system-ui, sans-serif",X.fillText("LA ALQUERÍA",$/2,215),X.fillStyle="#4d7c0f",X.font="800 26px system-ui, sans-serif",X.fillText("PARKING GRATIS",$/2,278);else if(J.type==="gojail")X.font="74px serif",X.fillText("\uD83D\uDEA8",$/2,98),X.fillStyle="#991b1b",X.font="900 32px system-ui, sans-serif",E$(X,"¡AL GONZALO NAZARENO!",$/2,216,$-38,38,3),X.fillStyle="#b91c1c",X.font="800 22px system-ui, sans-serif",X.fillText("SIN COBRAR 200€",$/2,326);else{X.font="76px serif",X.fillText(J.icon||"\uD83D\uDCCD",$/2,108),X.fillStyle=J.type==="festivity"?"#7c2d12":"#14261c",X.font="900 30px system-ui, sans-serif",E$(X,J.name.toUpperCase(),$/2,224,$-26,35,3);let W=J.type==="tax"?`PAGA ${J.amount}€`:J.type==="utility"?`${J.price}€`:J.type==="festivity"?`+${J.bonus}€`:J.type==="chance"?"ROBA CARTA":"COMUNIDAD";X.fillStyle=J.type==="tax"?"#b91c1c":J.type==="festivity"?"#c2410c":"#1e3a29",X.font="900 30px system-ui, sans-serif",X.fillText(W,$/2,330)}return X7(K,8)}function VU(J){let $=K7(256,256),Z=$.getContext("2d"),K=Z.createRadialGradient(89.6,81.92,16,128,128,184.32);K.addColorStop(0,"#ffffff"),K.addColorStop(1,"#eae3d3"),Z.fillStyle=K,Z.fillRect(0,0,256,256);let X={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[W,U]of X[J])Z.beginPath(),Z.arc(W*256+2,U*256+3,24,0,Math.PI*2),Z.fillStyle="rgba(0,0,0,0.2)",Z.fill(),Z.beginPath(),Z.arc(W*256,U*256,23,0,Math.PI*2),Z.fillStyle=J===1?"#b91c1c":"#111827",Z.fill();return X7($,4)}function D9(J,Q=!0,$=!0){return J.castShadow=Q,J.receiveShadow=$,J}function S0(J,Q,$,Z,K,X=0,W=0,U=0){let Y=Math.min(Z,J*0.45,Q*0.45,$*0.45),q=new $9(J,Q,$,1,Y),H=D9(new Z0(q,K));return H.position.set(X,W,U),H}function g8(J,Q,$,Z,K,X=0,W=0,U=0){let Y=D9(new Z0(new x8(J,Q,$,Z),K));return Y.position.set(X,W,U),Y}function s6(J,Q,$,Z,K,X=0.68){let W=new p6;W.moveTo(-J/2,0),W.lineTo(J/2,0),W.lineTo(J/2,Q),W.lineTo(-J/2,Q),W.closePath();let U=J/Z,q=U*0.62/2,H=Q*X,N=Math.max(0.04,H-q);for(let D=0;D<Z;D++){let V=-J/2+U*(D+0.5),M=new v6;M.moveTo(V-q,0.01),M.lineTo(V-q,N),M.absarc(V,N,q,Math.PI,0,!0),M.lineTo(V+q,0.01),M.closePath(),W.holes.push(M)}let G=new m6(W,{depth:$,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.01,bevelSegments:1,curveSegments:8});return G.translate(0,0,-$/2),D9(new Z0(G,K))}function H6(J,Q,$,Z,K=null){let X=new r0,W=new p6;W.moveTo(-J/2,0),W.lineTo(J/2,0),W.lineTo(0,$),W.closePath();let U=new m6(W,{depth:Q,bevelEnabled:!0,bevelThickness:0.014,bevelSize:0.012,bevelSegments:1});U.translate(0,0,-Q/2);let Y=D9(new Z0(U,Z));if(X.add(Y),K){let q=g8(0.025,0.025,Q+0.05,8,K,0,$+0.01,0);q.rotation.x=Math.PI/2,X.add(q)}return X}function RU(J,Q,$=1){let Z=new r0,K=[new o(0,0),new o(0.46,0),new o(0.5,0.07),new o(0.48,0.16),new o(0.52,0.21),new o(0.43,0.21),new o(0.4,0.08),new o(0.14,0.08),new o(0.1,0.3),new o(0.24,0.36),new o(0.26,0.42),new o(0.19,0.42),new o(0.06,0.37),new o(0.05,0.56),new o(0,0.6)].map((Y)=>Y.multiplyScalar($)),X=D9(new Z0(new u6(K,24),J));Z.add(X);let W=new Z0(new x8(0.42*$,0.42*$,0.03*$,24),Q);W.position.y=0.17*$,Z.add(W);let U=new Z0(new x8(0.2*$,0.2*$,0.025*$,18),Q);return U.position.y=0.4*$,Z.add(U),Z}function l9(J=1,Q="orange"){let $=new r0,Z=new X0({color:6110500,roughness:0.92});if(Q==="cypress"){$.add(g8(0.03*J,0.05*J,0.22*J,8,Z,0,0.11*J,0));let U=new X0({color:1595186,roughness:0.85}),Y=[new o(0,0.18),new o(0.14,0.24),new o(0.17,0.44),new o(0.13,0.72),new o(0.06,0.94),new o(0,1.06)].map((q)=>q.multiplyScalar(J));return $.add(D9(new Z0(new u6(Y,12),U))),$}if(Q==="palm"){for(let Y=0;Y<5;Y++){let q=g8(0.042*J,0.055*J,0.2*J,8,Z,Math.sin(Y*0.24)*0.04*J,(0.1+Y*0.18)*J,0);$.add(q)}let U=new X0({color:2980406,roughness:0.72,side:t8});for(let Y=0;Y<7;Y++){let q=Y/7*Math.PI*2,H=new r0;H.position.set(0.02*J,0.96*J,0),H.rotation.y=q;let N=D9(new Z0(new P8(0.1*J,0.02*J,0.32*J),U));N.position.set(0,0.04*J,0.15*J),N.rotation.x=-0.22;let G=D9(new Z0(new P8(0.08*J,0.018*J,0.28*J),U));G.position.set(0,-0.02*J,0.38*J),G.rotation.x=0.55,H.add(N,G),$.add(H)}return $}$.add(g8(0.042*J,0.068*J,0.42*J,8,Z,0,0.21*J,0));let K=new X0({color:1993524,roughness:0.8}),X=new X0({color:2984517,roughness:0.76}),W=[[0,0.54,0,0.24,K],[0.14,0.48,0.08,0.17,X],[-0.13,0.51,-0.07,0.18,X],[0.03,0.65,-0.08,0.15,K],[-0.08,0.47,0.12,0.15,K]];for(let[U,Y,q,H,N]of W){let G=D9(new Z0(new p9(H*J,1),N));G.position.set(U*J,Y*J,q*J),$.add(G)}if(Q==="orange"){let U=new X0({color:16347926,roughness:0.35});[[0.18,0.5,0.14],[-0.18,0.54,0.1],[0.05,0.68,-0.14],[-0.1,0.45,-0.17],[0.14,0.59,-0.12]].forEach(([Y,q,H])=>{$.add(new Z0(new Q7(0.036*J,7,7),U).translateX(Y*J).translateY(q*J).translateZ(H*J))})}return $}function z7(J,Q,$){let Z=new Z0(new m9(J,Q),new Q9({map:$,transparent:!0,opacity:0.42,depthWrite:!1}));return Z.rotation.x=-Math.PI/2,Z.position.y=0.006,Z}function lJ(J,Q,$,Z,K){let X=new r0;X.add(g8(0.012,0.015,0.56,6,new X0({color:14870768,metalness:0.85,roughness:0.2}),0,0.28,0));let W=new Z0(new P8(0.19,0.11,0.012),new X0({color:J,roughness:0.68}));return W.position.set(0.1,0.49,0),X.add(W),X.position.set(Q,$,Z),K.push((U)=>{W.rotation.y=Math.sin(U*3.8+Q*4+Z)*0.24}),X}function oK(J,Q=1){let $=new r0,Z=new X0({color:1579035,metalness:0.78,roughness:0.28});return $.add(g8(0.032*Q,0.055*Q,0.1*Q,8,Z,0,0.05*Q,0)),$.add(g8(0.018*Q,0.028*Q,0.56*Q,8,Z,0,0.36*Q,0)),$.add(new Z0(new K6(0.068*Q,0),J).translateY(0.68*Q)),$.add(new Z0(new N9(0.082*Q,0.055*Q,6),Z).translateY(0.75*Q)),$}function RF(J,Q){let $=new r0,Z=new X0({color:J,metalness:0.52,roughness:0.24}),K=new X0({color:1976635,metalness:0.8,roughness:0.12}),X=new X0({color:1120295,roughness:0.85});$.add(S0(0.2,0.085,0.38,0.03,Z,0,0.075,0)),$.add(S0(0.17,0.07,0.2,0.025,K,0,0.145,-0.01)),[[-0.1,0.11],[0.1,0.11],[-0.1,-0.11],[0.1,-0.11]].forEach(([Y,q])=>{let H=new Z0(new x8(0.042,0.042,0.032,10),X);H.rotation.z=Math.PI/2,H.position.set(Y,0.042,q),$.add(H)});let W=new X0({color:16776171,emissive:16707722,emissiveIntensity:0.3}),U=new X0({color:15680580,emissive:14427686,emissiveIntensity:0.3});return Q.push({mat:W,day:0.15,night:2.6}),Q.push({mat:U,day:0.15,night:2.2}),$.add(S0(0.04,0.03,0.015,0.005,W,-0.06,0.082,0.195)),$.add(S0(0.04,0.03,0.015,0.005,W,0.06,0.082,0.195)),$.add(S0(0.04,0.028,0.015,0.005,U,-0.06,0.082,-0.195)),$.add(S0(0.04,0.028,0.015,0.005,U,0.06,0.082,-0.195)),$}function OU(J,Q,$,Z,K){let X=new r0,W=new X0({color:14251782,metalness:0.85,roughness:0.22}),U=new X0({color:J,roughness:0.45}),Y=new X0({color:16710888,roughness:0.7});X.add(S0(0.76,0.04,0.52,0.015,W,0,0.02,0));for(let q=0;q<4;q++){let H=S0(0.66,0.024,0.42,0.008,q===3?U:Y,0,0.05+q*0.025,0);H.rotation.y=(q-1.5)*0.03,X.add(H)}return X.position.set(Q,$,Z),X.rotation.y=K,X}function LU(J,Q,$,Z){let K=new r0;K.position.y=Q,J.add(K);let X=HU(),W=new X0({map:D$("#faf4e6",2,2),roughness:0.78}),U=new X0({map:D$("#ebe0c9",2,2),roughness:0.74}),Y=new X0({map:D$("#e6a242",2,2),roughness:0.74}),q=new X0({map:FU(3,2),roughness:0.82}),H=new X0({map:NU(3,2),roughness:0.72}),N=new X0({color:1976635,metalness:0.72,roughness:0.28}),G=new X0({color:14870768,metalness:0.94,roughness:0.1}),D=new X0({map:EU(),metalness:0.65,roughness:0.12}),V=new X0({color:2372679,emissive:16765286,emissiveIntensity:0.15,roughness:0.18,metalness:0.45}),M=new X0({color:3718648,emissive:165063,emissiveIntensity:0.22,roughness:0.06,metalness:0.45}),k=new X0({color:16776171,emissive:16498468,emissiveIntensity:0.4});$.push({mat:V,day:0.12,night:1.65}),$.push({mat:k,day:0.28,night:2.8}),$.push({mat:M,day:0.2,night:0.95});{let O=new r0;O.position.set(-3.18,0,2.52),O.add(z7(2.8,1.5,X)),O.add(S0(2.36,0.88,0.82,0.03,W,0,0.44,0)),O.add(S0(2.42,0.18,0.88,0.02,q,0,0.09,0)),O.add(S0(0.56,0.78,0.58,0.025,W,-0.9,0.39,0.52)),O.add(S0(0.56,0.78,0.58,0.025,W,0.9,0.39,0.52));let F=H6(0.96,2.48,0.34,H,Y);F.rotation.y=Math.PI/2,F.position.set(0,0.87,0),O.add(F),[-0.9,0.9].forEach((T)=>{let f=H6(0.68,0.66,0.24,H,Y);f.position.set(T,0.77,0.52),O.add(f)});let R=s6(0.86,0.42,0.16,3,Y,0.72);R.position.set(0,0.02,0.46),O.add(R),O.add(S0(0.92,0.05,0.22,0.015,U,0,0.45,0.44));for(let T=-3;T<=3;T++){let f=T*0.29;O.add(S0(0.18,0.2,0.03,0.006,V,f,0.66,0.415)),O.add(S0(0.22,0.03,0.06,0.006,Y,f,0.55,0.425)),O.add(S0(0.016,0.2,0.045,0.004,N,f-0.04,0.66,0.428)),O.add(S0(0.016,0.2,0.045,0.004,N,f+0.04,0.66,0.428))}[-0.9,0.9].forEach((T)=>{O.add(S0(0.32,0.22,0.03,0.006,V,T,0.52,0.815));for(let f=-0.1;f<=0.1;f+=0.065)O.add(S0(0.016,0.23,0.045,0.004,N,T+f,0.52,0.825))});let _=dJ("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c","CÁRCEL · JEFATURA"),j=new X0({map:_,emissive:16772565,emissiveMap:_,emissiveIntensity:0.35});$.push({mat:j,day:0.28,night:1.7}),O.add(S0(1.88,0.38,0.07,0.015,j,0,1.32,0.08)),O.add(g8(0.02,0.02,0.25,6,N,-0.7,1.05,0.08)),O.add(g8(0.02,0.02,0.25,6,N,0.7,1.05,0.08)),[-0.98,0.68].forEach((T)=>{O.add(g8(0.018,0.022,0.42,6,N,T,0.21,1.32)),O.add(S0(0.025,0.16,0.22,0.006,U,T+(T<0?0.05:-0.05),0.38,1.32));let f=new Z0(new u9(0.045,0.01,6,12),new X0({color:15357964}));f.rotation.x=Math.PI/2,f.position.set(T+(T<0?0.1:-0.1),0.34,1.32),O.add(f)}),O.add(lJ(14427686,-0.32,0,0.72,Z)),O.add(lJ(1483594,-0.14,0,0.72,Z)),O.add(lJ(1920728,0.04,0,0.72,Z)),O.add(l9(0.58,"cypress").translateX(-1.35).translateZ(0.8)),O.add(l9(0.52,"orange").translateX(1.32).translateZ(1.15)),K.add(O)}{let O=new r0;O.position.set(0,0,3.74),O.add(z7(2.45,1.65,X));let F=new X0({color:1249564,metalness:0.52,roughness:0.22}),R=new X0({color:16096779,metalness:0.92,roughness:0.14,emissive:7877903,emissiveIntensity:0.22}),_=new X0({color:16708551,emissive:16096779,emissiveIntensity:0.75});$.push({mat:R,day:0.18,night:1}),$.push({mat:_,day:0.45,night:2.3}),O.add(S0(2.15,0.1,1.48,0.03,F,0,0.05,0.04)),O.add(S0(1.92,0.78,1,0.04,F,0,0.48,-0.14));let j=s6(1.2,0.66,0.12,3,R,0.72);j.position.set(0,0.1,0.42),O.add(j),O.add(S0(0.86,0.56,0.05,0.015,_,0,0.38,0.36)),O.add(S0(2.04,0.09,1.24,0.03,R,0,0.89,-0.02)),O.add(S0(0.56,0.025,0.62,0.008,new X0({color:10033947,roughness:0.88}),0,0.11,0.6)),[-0.31,0.31].forEach((x)=>{[0.52,0.78].forEach((s)=>{O.add(g8(0.015,0.02,0.18,8,R,x,0.19,s))})});let T=new X0({color:16317180,roughness:0.65});O.add(S0(0.46,0.12,0.2,0.03,T,-0.58,0.99,0.06)),O.add(S0(0.46,0.12,0.2,0.03,T,0.58,0.99,0.06)),O.add(S0(0.36,0.16,0.18,0.025,_,0,1.01,-0.32)),O.add(l9(0.38,"palm").translateX(-0.82).translateY(0.93).translateZ(-0.4)),O.add(l9(0.38,"palm").translateX(0.82).translateY(0.93).translateZ(-0.4));let f=dJ("★ PRIVÉ ★","#130e20","#fde047","#f59e0b","ESTACIÓN 1/3"),h=new X0({map:f,emissive:16638023,emissiveMap:f,emissiveIntensity:0.55});$.push({mat:h,day:0.45,night:2.1}),O.add(S0(1.48,0.36,0.07,0.015,h,0,1.24,0.46));let v=new Q9({color:16638023,transparent:!0,opacity:0.1,depthWrite:!1,blending:O9}),p=new Z0(new N9(0.34,2.2,14,1,!0),v);p.position.set(-0.65,2,-0.1);let n=new Z0(new N9(0.34,2.2,14,1,!0),v);n.position.set(0.65,2,-0.1),O.add(p,n),Z.push((x,s)=>{v.opacity=s?0.24:0.05,p.rotation.z=Math.sin(x*1.5)*0.42,n.rotation.z=-Math.sin(x*1.5+1.1)*0.42}),K.add(O)}{let O=new r0;O.position.set(-3.76,0,0),O.rotation.y=Math.PI/2,O.add(z7(2.4,1.55,X));let F=new X0({color:988970,metalness:0.55,roughness:0.34}),R=new X0({color:2282478,emissive:440020,emissiveIntensity:0.85}),_=new X0({color:16020150,emissive:15485081,emissiveIntensity:0.85}),j=new X0({color:12616956,emissive:9647082,emissiveIntensity:0.85});$.push({mat:R,day:0.65,night:2.5}),$.push({mat:_,day:0.65,night:2.5}),$.push({mat:j,day:0.65,night:2.4}),O.add(S0(2.1,0.82,1.06,0.04,F,0,0.41,-0.08)),O.add(S0(0.95,1.12,0.78,0.04,F,-0.5,0.56,-0.14)),O.add(S0(2.16,0.05,1.12,0.015,_,0,0.82,-0.08)),O.add(S0(2.16,0.045,1.12,0.015,R,0,0.16,-0.08)),O.add(S0(1.05,0.07,0.44,0.02,F,0.32,0.56,0.54)),O.add(S0(1.08,0.03,0.47,0.01,R,0.32,0.6,0.54));let T=[];for(let p=0;p<6;p++){let n=p%3===0?R:p%3===1?_:j,x=S0(0.07,0.42,0.04,0.01,n,-0.82+p*0.16,0.46,0.47);O.add(x),T.push(x)}O.add(g8(0.025,0.025,0.55,6,G,-0.78,1.14,-0.08)),O.add(g8(0.025,0.025,0.55,6,G,0.78,1.14,-0.08)),O.add(S0(1.64,0.05,0.05,0.01,G,0,1.4,-0.08));let f=dJ("LA B3 CLUB","#070b18","#22d3ee","#ec4899","ESTACIÓN 2/3"),h=new X0({map:f,emissive:6809849,emissiveMap:f,emissiveIntensity:0.65});$.push({mat:h,day:0.5,night:2.3}),O.add(S0(1.56,0.4,0.08,0.015,h,0.12,1.24,0.36));let v=[2282478,15485081,11032055].map((p,n)=>{let x=new Q9({color:p,transparent:!0,opacity:0.14,depthWrite:!1,blending:O9}),s=new Z0(new N9(0.32,2.4,12,1,!0),x);return s.position.set(-0.52+n*0.52,2.18,-0.08),O.add(s),{cone:s,lm:x,idx:n}});Z.push((p,n)=>{let x=0.78+Math.abs(Math.sin(p*6.5))*0.3;T.forEach((s,l)=>{s.scale.y=0.38+Math.abs(Math.sin(p*7+l*0.9))*0.9}),v.forEach(({cone:s,lm:l,idx:a})=>{l.opacity=(n?0.27:0.06)*x,s.rotation.z=Math.sin(p*2.1+a*1.6)*0.48,s.rotation.x=Math.cos(p*1.5+a)*0.24})}),K.add(O)}{let O=new r0;O.position.set(0,0,-3.76),O.add(z7(2.2,2.2,X));let F=new X0({color:1973067,metalness:0.65,roughness:0.2}),R=new X0({color:12251903,emissive:6514417,emissiveIntensity:0.38,metalness:0.82,roughness:0.05,transparent:!0,opacity:0.68}),_=new X0({color:12616956,emissive:11032055,emissiveIntensity:1,roughness:0.12});$.push({mat:R,day:0.3,night:1.45}),$.push({mat:_,day:0.55,night:2.5}),O.add(g8(1.04,1.12,0.14,8,F,0,0.07,0)),O.add(g8(0.92,0.96,0.16,8,G,0,0.21,0)),O.add(g8(0.76,0.76,0.04,16,_,0,0.31,0));for(let p=0;p<8;p++){let n=p/8*Math.PI*2,x=D9(new Z0(new P8(0.08,0.68,0.16),R));x.position.set(Math.cos(n)*0.84,0.62,Math.sin(n)*0.84),x.rotation.y=-n,O.add(x)}let j=D9(new Z0(new p9(0.72,1),R));j.scale.set(1.06,0.84,1),j.position.set(0,0.84,0),O.add(j);let T=new Z0(new u9(0.42,0.035,8,28,Math.PI),G);T.position.set(0,1.38,0),O.add(T);let f=new Z0(new p9(0.22,1),new X0({color:16777215,metalness:1,roughness:0.04,emissive:14202110,emissiveIntensity:0.45}));f.position.set(0,1.58,0),O.add(f);let h=dJ("CLUB KRISTAL","#1e1b4b","#e0e7ff","#c084fc","ESTACIÓN 3/3"),v=new X0({map:h,emissive:12616956,emissiveMap:h,emissiveIntensity:0.6});$.push({mat:v,day:0.45,night:2.1}),O.add(S0(1.48,0.36,0.07,0.015,v,0,0.56,0.92)),Z.push((p)=>{f.rotation.y=p*2.4,j.rotation.y=p*0.2}),K.add(O)}{let O=new r0;O.position.set(-3.15,0,-3.15);let F=new r0;F.position.set(-0.48,0,-0.52),F.rotation.y=Math.PI*0.25,F.add(z7(1.65,1.15,X)),F.add(S0(1.38,0.68,0.78,0.03,Y,0,0.34,-0.06));let R=s6(1.32,0.34,0.1,3,U,0.72);R.position.set(0,0.02,0.36),F.add(R),F.add(S0(1.42,0.06,0.88,0.02,U,0,0.7,-0.02));let _=H6(0.92,1.48,0.3,H,Y);_.rotation.y=Math.PI/2,_.position.set(0,0.72,-0.04),F.add(_),[-0.4,0,0.4].forEach((f)=>F.add(S0(0.16,0.2,0.03,0.005,V,f,0.52,0.34))),O.add(F);let j=RU(U,M,0.95);j.position.set(0.55,0,0.52),O.add(j);let T=new Z0(new N9(0.08,0.4,10),new X0({color:14742270,transparent:!0,opacity:0.78}));T.position.set(0.55,0.7,0.52),O.add(T),Z.push((f)=>{T.scale.y=0.82+Math.sin(f*7.5)*0.22}),O.add(l9(0.85,"orange").translateX(-1.12).translateZ(0.82)),O.add(l9(0.88,"cypress").translateX(0.95).translateZ(-0.98)),O.add(l9(0.75,"cypress").translateX(0.68).translateZ(-1.12)),O.add(l9(0.78,"palm").translateX(-0.28).translateZ(0.95)),O.add(l9(0.72,"orange").translateX(1.05).translateZ(-0.12)),O.add(oK(k,0.92).translateX(1.12).translateZ(0.92)),K.add(O)}{let O=new r0;O.position.set(3.15,0,-3.15);let F=new X0({color:12131356,roughness:0.52}),R=new X0({color:16707722,emissive:16096779,emissiveIntensity:0.65});$.push({mat:R,day:0.42,night:2.2});let _=new r0;_.position.set(-0.42,0,0.52),_.rotation.y=-Math.PI*0.25;let j=s6(1.48,0.86,0.16,3,F,0.66);_.add(j),_.add(S0(1.56,0.14,0.2,0.02,R,0,0.92,0)),_.add(S0(0.68,0.24,0.18,0.02,U,0,1.1,0)),_.add(new Z0(new N9(0.22,0.26,6),R).translateY(1.34)),O.add(_);let T=new X0({color:1409085,roughness:0.68}),f=(x,s,l)=>{let a=new r0;a.position.set(x,0,s),a.add(z7(0.66,0.66,X)),a.add(S0(0.54,0.42,0.54,0.02,W,0,0.21,0)),a.add(H6(0.6,0.6,0.22,l,R).translateY(0.41)),O.add(a)};f(-0.98,-0.78,T),f(0.85,0.72,F);let h=new r0;h.position.set(0.42,0,-0.38),h.rotation.y=-Math.PI*0.25;let v=new r0;v.position.set(0,1.2,0),v.add(new Z0(new u9(0.78,0.03,8,32),R).translateZ(0.07)),v.add(new Z0(new u9(0.78,0.03,8,32),R).translateZ(-0.07)),v.add(g8(0.12,0.12,0.22,12,F,0,0,0).rotateX(Math.PI/2));let p=[],n=[15680580,2278750,3900150,16096779,15485081,440020,11032055,8702998,16347926,16436245];for(let x=0;x<10;x++){let s=x/10*Math.PI*2,l=new Z0(new x8(0.01,0.01,1.56,6),G);l.rotation.z=s,v.add(l);let a=new r0;a.position.set(Math.cos(s)*0.78,Math.sin(s)*0.78,0),a.add(S0(0.13,0.14,0.14,0.02,new X0({color:n[x],emissive:n[x],emissiveIntensity:0.35}),0,-0.05,0)),v.add(a),p.push(a)}h.add(v),[-0.25,0.25].forEach((x)=>{let s=g8(0.025,0.04,1.28,6,N,x,0.62,0);s.rotation.z=x<0?-0.18:0.18,h.add(s)}),O.add(h),Z.push((x)=>{let s=x*0.55;v.rotation.z=s,p.forEach((l)=>{l.rotation.z=-s})}),K.add(O)}{let O=new r0;O.position.set(3.75,0,-0.05),O.rotation.y=-Math.PI/2;let F=new r0;F.position.set(-0.42,0,0);let R=new Z0(new u9(0.36,0.018,6,24),U);R.rotation.x=Math.PI/2,R.scale.set(1.55,0.85,1),R.position.set(0,0.07,0.12),F.add(R),F.add(S0(1.1,0.42,0.38,0.025,W,0,0.21,-0.38));let _=S0(1.22,0.05,0.56,0.02,new X0({color:16317180,roughness:0.3}),0,0.64,-0.22);_.rotation.x=-0.2,F.add(_),[-0.45,0,0.45].forEach((f)=>F.add(g8(0.02,0.025,0.62,6,G,f,0.38,-0.46)));let j=[7877903,1841431,11817737].map((f,h)=>{let v=new r0,p=new X0({color:f,roughness:0.65});return v.add(S0(0.055,0.055,0.13,0.015,p,0,0.07,0)),v.add(S0(0.045,0.05,0.045,0.01,new X0({color:h===0?15680580:h===1?3718648:16436245}),0,0.12,-0.01)),F.add(v),{h:v,phase:h*2.1,r:0.34+h*0.05}});Z.push((f)=>{j.forEach(({h,phase:v,r:p})=>{let n=f*1.5+v;h.position.set(Math.cos(n)*p*1.48,0.03+Math.abs(Math.sin(f*12+v))*0.035,0.12+Math.sin(n)*p*0.78),h.rotation.y=-n})}),O.add(F);let T=new r0;T.position.set(0.74,0,0),T.add(z7(1.05,0.9,X)),T.add(S0(0.54,1.42,0.54,0.025,D,-0.18,0.71,-0.08)),[0.36,0.68,1,1.32,1.46].forEach((f)=>T.add(S0(0.64,0.055,0.64,0.015,W,-0.18,f,-0.08))),T.add(S0(0.46,1.02,0.46,0.025,D,0.34,0.51,0.12)),[0.34,0.64,0.94,1.06].forEach((f)=>T.add(S0(0.54,0.05,0.54,0.015,W,0.34,f,0.12))),O.add(T),K.add(O)}{let O=new r0;O.position.set(3.15,0,3.15);let F=new r0;F.position.set(0.28,0,0.32),F.rotation.y=-Math.PI*0.75,F.add(z7(2.25,1.25,X)),F.add(S0(1.92,0.84,0.82,0.03,W,0,0.42,-0.06));let R=s6(1.86,0.38,0.12,5,Y,0.72);R.position.set(0,0.02,0.36),F.add(R),F.add(S0(1.98,0.07,0.92,0.02,U,0,0.86,-0.02));let _=H6(0.96,2.02,0.32,H,Y);_.rotation.y=Math.PI/2,_.position.set(0,0.89,-0.04),F.add(_);for(let s=-2;s<=2;s++){let l=s*0.36;F.add(S0(0.18,0.24,0.03,0.005,V,l,0.64,0.36)),F.add(S0(0.25,0.03,0.1,0.008,U,l,0.5,0.4)),F.add(S0(0.24,0.08,0.015,0.004,N,l,0.56,0.44))}F.add(S0(0.56,0.76,0.56,0.025,W,0,1.32,-0.06)),F.add(S0(0.64,0.07,0.64,0.02,Y,0,1.72,-0.06));let j=D9(new Z0(new N9(0.42,0.38,4),H));j.rotation.y=Math.PI/4,j.position.set(0,1.94,-0.06),F.add(j);let T=new X0({color:16776171,emissive:16707722,emissiveIntensity:0.48});$.push({mat:T,day:0.28,night:1.9}),F.add(new Z0(new SJ(0.17,18),T).translateY(1.4).translateZ(0.23)),F.add(lJ(14427686,-0.78,0,0.54,Z)),F.add(lJ(1483594,0.78,0,0.54,Z)),O.add(F);let f=new r0;f.position.set(-0.92,0,0.72),f.rotation.y=0.22;let h=new X0({color:7877903,roughness:0.8}),v=new X0({color:16774645,roughness:0.6}),p=new X0({color:16007006,emissive:12456508,emissiveIntensity:0.22});$.push({mat:p,day:0.15,night:1}),f.add(S0(0.82,0.1,0.48,0.02,h,0,0.19,0));let n=D9(new Z0(new x8(0.26,0.26,0.78,14,1,!1,0,Math.PI),v));n.rotation.z=Math.PI/2,n.position.set(0,0.48,0),f.add(n);for(let s=-0.32;s<=0.32;s+=0.16)f.add(new Z0(new p9(0.065,0),p).translateX(s).translateY(0.76));O.add(f);let x=new r0;x.position.set(0.88,0,-0.92),x.add(S0(0.86,0.48,0.52,0.025,W,-0.06,0.24,-0.1)),x.add(H6(0.6,0.92,0.2,H,Y).rotateY(Math.PI/2).translateY(0.47).translateZ(-0.1)),x.add(S0(0.56,0.04,0.44,0.015,M,0.04,0.025,0.34)),O.add(x),O.add(l9(0.72,"orange").translateX(-1.05).translateZ(-0.95)),O.add(oK(k,0.9).translateX(-0.75).translateZ(-0.65)),K.add(O)}K.add(OU(14251782,-1.78,0,1.78,0.78)),K.add(OU(1483594,1.78,0,-1.78,0.78));let E=(O)=>{let F=document.createElement("canvas");F.width=128,F.height=128;let R=F.getContext("2d"),_=R.createRadialGradient(64,64,4,64,64,62);_.addColorStop(0,O),_.addColorStop(0.35,O+"88"),_.addColorStop(1,O+"00"),R.fillStyle=_,R.fillRect(0,0,128,128);let j=new f7(F);return j.colorSpace=j7,j},P=[],B=(O,F,R,_,j,T=0,f=0.72)=>{let h=new wJ({map:E(O),transparent:!0,opacity:T,depthWrite:!1,blending:O9}),v=new pQ(h);v.position.set(F,R,_),v.scale.set(j,j,1),K.add(v),P.push({mat:h,dayOp:T,nightOp:f})};[Math.PI*0.25,Math.PI*0.75,Math.PI*1.25,Math.PI*1.75].forEach((O)=>{let F=Math.cos(O)*1.62,R=Math.sin(O)*1.62,_=oK(k,0.92);_.position.set(F,0,R),K.add(_),B("#fbbf24",F,0.65,R,0.85,0,0.7)}),B("#f59e0b",0,1.3,4.15,2.2,0.08,0.75),B("#22d3ee",-3.4,1.3,0,2.4,0.08,0.78),B("#ec4899",-3.6,1.1,0.4,1.9,0.06,0.68),B("#c084fc",0,1.45,-3.55,2.3,0.08,0.78),B("#fb923c",-3.18,1.35,2.6,1.8,0,0.55),B("#facc15",3.45,1.25,-3.45,2.1,0,0.62),Z.push((O,F)=>{P.forEach((R,_)=>{let j=F?R.nightOp*(0.9+Math.sin(O*3+_)*0.1):R.dayOp;R.mat.opacity+=(j-R.mat.opacity)*0.12})});let I=[14427686,2450411,16096779,1096065].map((O,F)=>{let R=RF(O,$);return K.add(R),{car:R,offset:F/4*Math.PI*2}});Z.push((O)=>{I.forEach(({car:R,offset:_})=>{let j=O*0.52+_;R.position.set(Math.cos(j)*1.92,0.005,Math.sin(j)*1.92),R.rotation.y=-j})})}var W7=1.1,U7=1.65,k$=1.65,G6=2*U7+9*W7,OF=G6/2,j9=OF-U7/2,x0=0.22;class aK{constructor(J,Q){this.container=J,this.onTileClick=Q,this.isNight=!1,this.cameraMode="overview",this.userInteracting=!1,this.lastUserDragTime=0,this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileById={},this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.shockwaves=[],this.flyingBills=[],this.flyingCoins=[],this.tileBounces=[],this.diceAnim=null,this.cardAnim=null,this.clubPartyAnim=null,this.jailAnim=null,this.jailSirenTimer=0,this.activePlayerId=null,this.camGoalPos=new w(0,16.2,14.8),this.camGoalTarget=new w(0,0.25,1.55),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),LU(this.scene,x0,this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.buildJailEffects(),this.buildClubSpotlights(),this.initInteraction(),this.clock=new X$,this.animate()}initRenderer(){this.scene=new g6;let J=this.container.clientWidth||window.innerWidth,Q=this.container.clientHeight||window.innerHeight;this.camera=new G9(40,J/Q,0.2,160),this.camera.position.set(0,15.2,13.4),this.renderer=new uK({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(J,Q),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_Q,this.renderer.toneMapping=LJ,this.renderer.toneMappingExposure=1.04,this.container.appendChild(this.renderer.domElement);let $=new d6(this.renderer);this.scene.environment=$.fromScene(new iK,0.04).texture,this.scene.environmentIntensity=0.58,$.dispose(),this.controls=new sK(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=3.6,this.controls.maxDistance=28,this.controls.maxPolarAngle=Math.PI*0.45,this.controls.minPolarAngle=0.14,this.controls.target.set(0,0.3,0.1),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let Z=this.container.clientWidth||window.innerWidth,K=this.container.clientHeight||window.innerHeight;this.camera.aspect=Z/K,this.camera.updateProjectionMatrix(),this.renderer.setSize(Z,K)})}createSparkleTexture(){let Q=document.createElement("canvas");Q.width=64,Q.height=64;let $=Q.getContext("2d"),Z=$.createRadialGradient(32,32,1,32,32,29.44);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.25,"rgba(255,255,255,0.85)"),Z.addColorStop(0.55,"rgba(200,230,255,0.22)"),Z.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=Z,$.fillRect(0,0,64,64),$.strokeStyle="rgba(255,255,255,0.65)",$.lineWidth=2,$.beginPath(),$.moveTo(32,6),$.lineTo(32,58),$.moveTo(6,32),$.lineTo(58,32),$.stroke();let K=new f7(Q);return K.colorSpace=j7,K}initLightsAndEnvironment(){this.theme="day",this.bgLayerEls={day:document.getElementById("bg-img-day"),sunset:document.getElementById("bg-img-sunset"),night:document.getElementById("bg-img-night"),galaxy:document.getElementById("bg-img-galaxy")};let J=this.createSparkleTexture(),Q=260,$=new Float32Array(Q*3),Z=new Float32Array(Q*3),K=[new a0(16777215),new a0(12248829),new a0(16707722),new a0(15235577),new a0(9684477)];for(let q=0;q<Q;q++){let H=13.5+Math.random()*28,N=Math.random()*Math.PI*2,G=(Math.random()-0.35)*20;$[q*3]=Math.cos(N)*H,$[q*3+1]=G,$[q*3+2]=Math.sin(N)*H;let D=K[q%K.length];Z[q*3]=D.r,Z[q*3+1]=D.g,Z[q*3+2]=D.b}let X=new h8;X.setAttribute("position",new F9($,3)),X.setAttribute("color",new F9(Z,3)),this.ambientSparklesMat=new TJ({size:0.55,map:J,vertexColors:!0,transparent:!0,opacity:0.32,depthWrite:!1,blending:O9,fog:!1}),this.ambientSparkles=new lQ(X,this.ambientSparklesMat),this.scene.add(this.ambientSparkles),this.shootingStars=[];let W=new x8(0.004,0.045,2.8,6);W.rotateZ(Math.PI/2);for(let q=0;q<3;q++){let H=new Q9({color:q===1?12248829:16776171,transparent:!0,opacity:0,depthWrite:!1,blending:O9,fog:!1}),N=new Z0(W,H);this.scene.add(N),this.shootingStars.push({mesh:N,mat:H,timer:1.5+q*3.2,duration:1.1,start:new w,dir:new w})}this.cosmicAura=new Z0(new X6(8.8,12.2,64),new Q9({color:8490232,side:t8,transparent:!0,opacity:0.16,depthWrite:!1,blending:O9,fog:!1})),this.cosmicAura.rotation.x=-Math.PI/2,this.cosmicAura.position.y=-0.38,this.cosmicAura.visible=!1,this.scene.add(this.cosmicAura),this.hemiLight=new J$(16120575,9138515,0.85),this.scene.add(this.hemiLight),this.sunLight=new yJ(16773590,2.05),this.sunLight.position.set(12,22,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=48;let U=8.5;this.sunLight.shadow.camera.left=-U,this.sunLight.shadow.camera.right=U,this.sunLight.shadow.camera.top=U,this.sunLight.shadow.camera.bottom=-U,this.sunLight.shadow.bias=-0.0004,this.scene.add(this.sunLight),this.fillLight=new yJ(9684477,0.42),this.fillLight.position.set(-14,10,-10),this.scene.add(this.fillLight),this.nightLights=[];let Y=(q,H,N,G,D=6.5)=>{let V=new b7(q,0,D,1.5);V.position.set(H,N,G),this.scene.add(V),this.nightLights.push(V)};Y(16096779,0,1.8,3.8),Y(2282478,-3.8,1.8,0),Y(11032055,0,1.8,-3.8),Y(16498468,0,2.4,0,9),Y(16486972,-3.2,1.8,2.6),Y(16707722,3.2,2,-3.2),Y(3718648,-3,1.6,-3)}getTileTransform(J){if(J===0)return{x:j9,y:x0,z:j9,rotY:0,outX:0.7,outZ:0.7,w:U7,d:U7};if(J<10)return{x:(4-(J-1))*W7,y:x0,z:j9,rotY:0,outX:0,outZ:1,w:W7,d:k$};if(J===10)return{x:-j9,y:x0,z:j9,rotY:0,outX:-0.7,outZ:0.7,w:U7,d:U7};if(J<20){let $=J-11;return{x:-j9,y:x0,z:(4-$)*W7,rotY:-Math.PI/2,outX:-1,outZ:0,w:W7,d:k$}}if(J===20)return{x:-j9,y:x0,z:-j9,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:U7,d:U7};if(J<30)return{x:(J-21-4)*W7,y:x0,z:-j9,rotY:Math.PI,outX:0,outZ:-1,w:W7,d:k$};if(J===30)return{x:j9,y:x0,z:-j9,rotY:Math.PI,outX:0.7,outZ:-0.7,w:U7,d:U7};let Q=J-31;return{x:j9,y:x0,z:(Q-4)*W7,rotY:Math.PI/2,outX:1,outZ:0,w:W7,d:k$}}buildBoard(){let J=new X0({map:DU(),roughness:0.42,metalness:0.12}),Q=new X0({color:14251782,metalness:0.88,roughness:0.22}),$=new Z0(new $9(G6+1.15,0.54,G6+1.15,4,0.14),J);$.position.y=-0.07,$.castShadow=!0,$.receiveShadow=!0,this.scene.add($);let Z=new Z0(new $9(G6+0.34,0.24,G6+0.34,3,0.05),Q);Z.position.y=0.09,Z.receiveShadow=!0,this.scene.add(Z);let K=new Z0(new P8(G6+0.08,0.16,G6+0.08),new X0({color:1450523,roughness:0.5}));K.position.y=0.138,K.receiveShadow=!0,this.scene.add(K);let X=9*W7,W=new Z0(new m9(X,X),new X0({map:GU(),roughness:0.72,metalness:0.04}));W.rotation.x=-Math.PI/2,W.position.y=x0,W.receiveShadow=!0,this.scene.add(W);let U=new Z0(new u9(1.58,0.055,14,56),Q);U.rotation.x=Math.PI/2,U.position.set(0,x0+0.03,0),U.castShadow=!0,this.scene.add(U),F8.forEach((Y)=>{let q=this.getTileTransform(Y.id),H=kU(Y),N=new X0({map:H,roughness:0.48,metalness:0.06}),G=new Z0(new m9(q.w-0.015,q.d-0.015),N);if(G.rotation.order="YXZ",G.rotation.x=-Math.PI/2,G.rotation.y=q.rotY,G.position.set(q.x,x0+0.004,q.z),G.receiveShadow=!0,G.userData.tileId=Y.id,this.scene.add(G),this.tileMeshes.push(G),this.tileById[Y.id]=G,Y.type==="property"||Y.type==="station"||Y.type==="utility"){let D=new Z0(new $9(q.w*0.76,0.075,0.14,2,0.025),new X0({color:16777215,roughness:0.25,metalness:0.35}));D.position.set(q.x+q.outX*(q.d*0.46),x0+0.04,q.z+q.outZ*(q.d*0.46)),D.rotation.y=q.rotY,D.visible=!1,D.castShadow=!0,this.scene.add(D),this.tileOwnerBars[Y.id]=D;let V=new Z0(new m9(q.w-0.05,q.d-0.05),new Q9({color:8330525,transparent:!0,opacity:0.38}));V.rotation.order="YXZ",V.rotation.x=-Math.PI/2,V.rotation.y=q.rotY,V.position.set(q.x,x0+0.01,q.z),V.visible=!1,this.scene.add(V),this.tileMortgageOverlays[Y.id]=V;let M=new r0;M.position.set(q.x,x0,q.z),M.rotation.y=q.rotY,this.scene.add(M),this.houseGroups[Y.id]=M}})}buildDice(){let Q=[3,4,1,6,2,5].map((Z)=>new X0({map:VU(Z),roughness:0.18,metalness:0.08})),$=new P8(0.58,0.58,0.58);this.diceMeshes=[0,1].map((Z)=>{let K=new Z0($,Q);return K.rotation.order="YXZ",K.castShadow=!0,K.receiveShadow=!0,K.position.set(Z===0?-0.52:0.52,x0+0.29,0),this.scene.add(K),K}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(J,Q=0){switch(J){case 1:return new a8(0,Q,0,"YXZ");case 6:return new a8(Math.PI,Q,0,"YXZ");case 2:return new a8(-Math.PI/2,Q,0,"YXZ");case 5:return new a8(Math.PI/2,Q,0,"YXZ");case 3:return new a8(0,Q,Math.PI/2,"YXZ");case 4:return new a8(0,Q,-Math.PI/2,"YXZ");default:return new a8(0,Q,0,"YXZ")}}setDieImmediate(J,Q){this.diceMeshes[J].rotation.copy(this.getEulerForDieFace(Q,J===0?0.22:-0.3))}rollDice3D(J,Q,$){if(this.cameraMode==="auto")this.setAutoCameraGoal(new w(0,8.6,7.6),new w(0,0.3,0));let Z=[{pos:new w(-0.52,x0+0.29,0.12),num:J,yaw:(Math.random()-0.5)*0.9},{pos:new w(0.52,x0+0.29,-0.1),num:Q,yaw:(Math.random()-0.5)*0.9}],K=[new w(-1.8,3.6,1.5),new w(1.8,3.8,1.4)],X=[new w(Math.random()*6,Math.random()*6,Math.random()*6),new w(Math.random()*6,Math.random()*6,Math.random()*6)];this.diceAnim={elapsed:0,duration:1.55,starts:K,targets:Z,startRots:X,onComplete:$}}buildActiveHalo(){this.activeHalo=new Z0(new X6(0.28,0.42,24),new Q9({color:16436245,side:t8,transparent:!0,opacity:0.9})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=x0+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}buildJailEffects(){let J=this.getTileTransform(10);this.jailBasePos=new w(J.x+0.35,x0,J.z-0.13);let Q=new r0,$=new X0({color:3359061,metalness:0.86,roughness:0.28}),Z=new X0({color:16347926,emissive:15357964,emissiveIntensity:0.45,roughness:0.35}),K=0.92,X=0.92,W=new x8(0.018,0.018,X,8),U=new P8(K+0.06,0.055,0.055),Y=new P8(0.055,0.055,K+0.06);[0.03,X].forEach((D)=>{[-K/2,K/2].forEach((V)=>{let M=new Z0(U,$);M.position.set(0,D,V),M.castShadow=!0,Q.add(M)}),[-K/2,K/2].forEach((V)=>{let M=new Z0(Y,$);M.position.set(V,D,0),M.castShadow=!0,Q.add(M)})}),[-K/2,-K/4,0,K/4,K/2].forEach((D)=>{[-K/2,K/2].forEach((V)=>{let M=new Z0(W,$);if(M.position.set(D,X/2,V),M.castShadow=!0,Q.add(M),Math.abs(D)<K/2-0.01){let k=new Z0(W,$);k.position.set(V,X/2,D),k.castShadow=!0,Q.add(k)}})});let H=new Z0(new P8(0.54,0.07,0.14),Z);H.position.set(0,X+0.06,K/2),Q.add(H),this.jailSirenGroup=new r0,this.jailSirenGroup.position.set(0,X+0.16,0);let N=new Z0(new Q7(0.08,12,10),new X0({color:15680580,emissive:16720418,emissiveIntensity:2.2}));N.position.x=-0.18;let G=new Z0(new Q7(0.08,12,10),new X0({color:3718648,emissive:959977,emissiveIntensity:2.2}));G.position.x=0.18,this.jailSirenLightR=new b7(16720418,0,5.5),this.jailSirenLightR.position.set(-0.2,0.35,0),this.jailSirenLightB=new b7(3718648,0,5.5),this.jailSirenLightB.position.set(0.2,0.35,0),this.jailSirenGroup.add(N,G,this.jailSirenLightR,this.jailSirenLightB),this.jailSirenGroup.visible=!1,Q.add(this.jailSirenGroup),Q.position.copy(this.jailBasePos),Q.visible=!1,this.scene.add(Q),this.jailCage=Q}buildClubSpotlights(){let J=new r0,Q=new N9(1.15,4.4,20,1,!0);Q.translate(0,-2.2,0),this.clubBeamMat1=new Q9({color:16436245,transparent:!0,opacity:0,side:t8,blending:O9,depthWrite:!1}),this.clubBeamMat2=new Q9({color:15485081,transparent:!0,opacity:0,side:t8,blending:O9,depthWrite:!1}),this.clubBeam1=new Z0(Q,this.clubBeamMat1),this.clubBeam1.position.set(-0.55,4.4,0),this.clubBeam2=new Z0(Q,this.clubBeamMat2),this.clubBeam2.position.set(0.55,4.4,0),J.add(this.clubBeam1,this.clubBeam2),J.visible=!1,this.scene.add(J),this.clubSpotlightGroup=J}triggerJailSlam(){if(this.jailCage.visible=!0,this.jailCage.position.set(this.jailBasePos.x,x0+4.4,this.jailBasePos.z),this.jailCage.rotation.set(0,0,0),this.jailAnim={mode:"slam",elapsed:0,duration:0.62},this.jailSirenTimer=2.8,this.jailSirenGroup.visible=!0,this.cameraMode==="auto")this.focusCameraOnTile(10)}triggerJailShake(){this.jailCage.visible=!0,this.jailAnim={mode:"shake",elapsed:0,duration:0.65},this.jailSirenTimer=Math.max(this.jailSirenTimer,1.1),this.jailSirenGroup.visible=!0}triggerJailEscape(J=!1){if(this.spawnShockwave(this.jailBasePos,2278750,3),this.spawnBurst(new w(this.jailBasePos.x,x0+0.85,this.jailBasePos.z),16436245,26),!J)this.jailAnim={mode:"lift",elapsed:0,duration:0.7}}triggerClubParty(J){let Q=this.getTileTransform(J),$={5:[16436245,16096779],15:[2282478,15485081],25:[12616956,3718648]},[Z,K]=$[J]||[16436245,15485081];this.clubBeamMat1.color.setHex(Z),this.clubBeamMat2.color.setHex(K),this.clubSpotlightGroup.position.set(Q.x,x0,Q.z),this.clubSpotlightGroup.visible=!0,this.clubPartyAnim={elapsed:0,duration:2.8},this.spawnShockwave(new w(Q.x,x0,Q.z),Z,2.8),setTimeout(()=>this.spawnShockwave(new w(Q.x,x0,Q.z),K,3.2),220),this.spawnBurst(new w(Q.x,x0+0.7,Q.z),Z,20),this.spawnBurst(new w(Q.x,x0+0.9,Q.z),K,16)}triggerCardDraw3D(J,Q){if(this.cardAnim&&this.cardAnim.mesh)this.scene.remove(this.cardAnim.mesh);let $=J?16347926:16436245,Z=new Z0(new $9(0.95,0.04,0.62,1,0.01),new X0({color:$,emissive:$,emissiveIntensity:0.45,roughness:0.25})),K=new w(J?2.2:-2.2,x0+0.28,J?-2.2:2.2);Z.position.copy(K),this.scene.add(Z),this.spawnBurst(K.clone().add(new w(0,0.2,0)),$,16),this.cardAnim={mesh:Z,start:K,elapsed:0,duration:0.68,onDone:Q}}spawnShockwave(J,Q=16436245,$=2.4){let Z=new Z0(new X6(0.22,0.34,28),new Q9({color:Q,side:t8,transparent:!0,opacity:0.9}));Z.rotation.x=-Math.PI/2,Z.position.set(J.x,x0+0.03,J.z),this.scene.add(Z),this.shockwaves.push({mesh:Z,elapsed:0,duration:0.62,maxScale:$})}bounceTile(J,Q=0){let $=this.tileById[J];if(!$)return;this.tileBounces.push({mesh:$,baseY:x0+0.004,elapsed:-Q,duration:0.46})}celebratePurchase(J,Q){let $=this.getTileTransform(J),Z=new w($.x,x0,$.z);this.bounceTile(J,0),this.spawnShockwave(Z,Q,2.5),this.spawnBurst(new w($.x,x0+0.55,$.z),Q,20)}celebrateMonopoly(J,Q){J.forEach(($,Z)=>{this.bounceTile($,Z*0.12),setTimeout(()=>{let K=this.getTileTransform($);this.spawnShockwave(new w(K.x,x0,K.z),Q,2.9),this.spawnBurst(new w(K.x,x0+0.65,K.z),16436245,22)},Z*140)})}spawnMoneyTransfer(J,Q,$=7,Z=2278750){let K=new P8(0.32,0.014,0.16);for(let X=0;X<$;X++){let W=new X0({color:X%3===0?16436245:Z,emissive:Z,emissiveIntensity:0.25,roughness:0.35}),U=new Z0(K,W);U.position.copy(J),U.visible=!1,this.scene.add(U),this.flyingBills.push({mesh:U,start:J.clone().add(new w((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),end:Q.clone().add(new w((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),peak:1.9+Math.random()*1.1,elapsed:-X*0.065,duration:0.72+Math.random()*0.16,spinX:(Math.random()-0.5)*10,spinY:(Math.random()-0.5)*9,spinZ:(Math.random()-0.5)*10})}}spawnCoinFountain(J,Q=16){let $=this.getTileTransform(J),Z=new x8(0.11,0.11,0.032,12),K=new w($.x,x0+0.35,$.z);for(let X=0;X<Q;X++){let W=new X0({color:16436245,metalness:0.88,roughness:0.18,emissive:13273604,emissiveIntensity:0.25}),U=new Z0(Z,W);U.position.copy(K),this.scene.add(U);let Y=Math.random()*Math.PI*2,q=0.9+Math.random()*1.7;this.flyingCoins.push({mesh:U,vel:new w(Math.cos(Y)*q,3.2+Math.random()*2.2,Math.sin(Y)*q),life:0,maxLife:1.15+Math.random()*0.35})}this.spawnShockwave(new w($.x,x0,$.z),16436245,2.7)}getPlayerWorldPos(J){let Q=this.tokenMeshes[J];return Q?Q.position.clone():new w(0,x0+0.4,0)}getTileWorldPos(J){let Q=this.getTileTransform(J);return new w(Q.x,x0+0.55,Q.z)}projectToScreen(J){let Q=J.clone().project(this.camera),$=this.renderer.domElement.getBoundingClientRect();return{x:$.left+(Q.x*0.5+0.5)*$.width,y:$.top+(-Q.y*0.5+0.5)*$.height}}createTokenMesh(J,Q){let $=h7[J]||h7[0],Z=new r0,K=new X0({color:Q,metalness:0.55,roughness:0.2}),X=new X0({color:16498468,metalness:0.92,roughness:0.14}),W=new Z0(new x8(0.24,0.28,0.09,20),K);if(W.position.y=0.045,W.castShadow=!0,Z.add(W),$.id==="olive"){let U=new Z0(new Q7(0.18,18,14),new X0({color:5078031,roughness:0.16,metalness:0.15}));U.scale.set(0.88,1.25,0.88),U.position.y=0.29,U.castShadow=!0,Z.add(U),Z.add(new Z0(new Q7(0.06,10,10),new X0({color:14427686,roughness:0.28})).translateY(0.48).translateZ(0.05))}else if($.id==="disco"){let U=new Z0(new p9(0.2,1),new X0({color:16777215,metalness:1,roughness:0.04,emissive:8141549,emissiveIntensity:0.35}));U.position.y=0.31,U.castShadow=!0,U.userData.spin=!0,Z.add(U)}else if($.id==="car"){let U=new Z0(new $9(0.24,0.12,0.44,3,0.03),K);U.position.y=0.16,U.castShadow=!0,Z.add(U);let Y=new Z0(new $9(0.2,0.1,0.22,2,0.025),new X0({color:12248829,metalness:0.75,roughness:0.1}));Y.position.set(0,0.25,-0.02),Z.add(Y);let q=new X0({color:1120295,roughness:0.85});[[-0.12,0.14],[0.12,0.14],[-0.12,-0.14],[0.12,-0.14]].forEach(([H,N])=>{let G=new Z0(new x8(0.06,0.06,0.05,10),q);G.rotation.z=Math.PI/2,G.position.set(H,0.11,N),Z.add(G)})}else if($.id==="crown"){let U=new Z0(new x8(0.18,0.15,0.16,12),X);U.position.y=0.19,U.castShadow=!0,Z.add(U);for(let Y=0;Y<5;Y++){let q=Y/5*Math.PI*2;Z.add(new Z0(new N9(0.05,0.16,6),X).translateX(Math.cos(q)*0.13).translateY(0.34).translateZ(Math.sin(q)*0.13))}Z.add(new Z0(new K6(0.07),new X0({color:15680580,emissive:10033947,emissiveIntensity:0.5})).translateY(0.29))}else if($.id==="guitar"){let U=new X0({color:12730636,roughness:0.4}),Y=new Z0(new x8(0.14,0.14,0.07,16),U);Y.rotation.x=Math.PI/2,Y.position.y=0.21,Y.castShadow=!0,Z.add(Y),Z.add(new Z0(new P8(0.05,0.32,0.04),new X0({color:4528643})).translateY(0.42))}else{let U=new Z0(new $9(0.24,0.3,0.16,3,0.04),K);U.position.y=0.24,U.castShadow=!0,Z.add(U),Z.add(new Z0(new $9(0.18,0.12,0.06,2,0.02),X).translateY(0.19).translateZ(0.1))}return Z}syncPlayers(J,Q){this.activePlayerId=Q;let $=new Set(J.map((W)=>W.id));Object.keys(this.tokenMeshes).forEach((W)=>{if(!$.has(Number(W)))this.scene.remove(this.tokenMeshes[W]),delete this.tokenMeshes[W]});let Z={},K=!1;if(J.forEach((W)=>{if(W.bankrupt){if(this.tokenMeshes[W.id])this.tokenMeshes[W.id].visible=!1;return}if(W.inJail)K=!0;if(!this.tokenMeshes[W.id]){let Y=this.createTokenMesh(W.tokenIdx,W.hex),q=this.getSlotPosition(W.pos,W.inJail,0);Y.position.copy(q),Y.userData.basePos=q.clone(),this.scene.add(Y),this.tokenMeshes[W.id]=Y}this.tokenMeshes[W.id].visible=!0,this.tokenMeshes[W.id].userData.inJail=!!W.inJail,this.tokenMeshes[W.id].userData.playerId=W.id;let U=`${W.pos}_${W.inJail?"J":"N"}`;if(!Z[U])Z[U]=[];Z[U].push(W)}),Object.values(Z).forEach((W)=>{W.forEach((U,Y)=>{let q=this.tokenMeshes[U.id];if(!this.isPlayerHopping(U.id)){let H=this.getSlotPosition(U.pos,U.inJail,Y);if(q.userData.basePos=H.clone(),!U.inJail){if(q.position.lerp(H,0.35),q.position.distanceTo(H)<0.02)q.position.copy(H)}else q.position.x=H.x,q.position.z=H.z}})}),this.jailCage&&!this.jailAnim){if(this.jailCage.visible=K,K)this.jailCage.position.copy(this.jailBasePos)}let X=J.find((W)=>W.id===Q&&!W.bankrupt);if(X&&this.tokenMeshes[X.id]){this.activeHalo.visible=!0,this.activeHalo.material.color.setHex(X.hex);let W=this.tokenMeshes[X.id].position;this.activeHalo.position.set(W.x,x0+0.028,W.z)}else this.activeHalo.visible=!1}getSlotPosition(J,Q,$){let Z=this.getTileTransform(J),K=[[-0.22,-0.16],[0.22,-0.16],[-0.22,0.22],[0.22,0.22]],[X,W]=K[$%4];if(J===10){if(Q)X=0.22+$%2*0.26,W=-0.26+Math.floor($/2)*0.26;else X=-0.46+$%2*0.24,W=0.48;return new w(Z.x+X,x0,Z.z+W)}let U=new w(X,0,W);return U.applyAxisAngle(new w(0,1,0),Z.rotY),new w(Z.x+U.x,x0,Z.z+U.z)}isPlayerHopping(J){return this.hopAnims.some((Q)=>Q.playerId===J)}animateTokenStep(J,Q,$,Z,K,X=!1){let W=this.tokenMeshes[J];if(!W){if(K)K();return}let U=W.position.clone(),Y=this.getSlotPosition(Q,$,Z);if(this.cameraMode==="auto")this.focusCameraOnTile(Q);let q=U.distanceTo(Y),H=X||$||q>2.6,N=H?0.85:0.36,G=H?1.85:0.56,D=Math.atan2(Y.x-U.x,Y.z-U.z);this.hopAnims.push({playerId:J,mesh:W,start:U,end:Y,dirYaw:D,elapsed:0,duration:N,peak:G,onDone:K})}focusCameraOnTile(J){let Q=this.getTileTransform(J),$=new w(Q.x*0.52,0.45,Q.z*0.52),Z=Math.hypot(Q.x,Q.z)||1;this.setAutoCameraGoal(new w(Q.x*0.35+Q.x/Z*9.2,8.8,Q.z*0.35+Q.z/Z*9.2),$)}setAutoCameraGoal(J,Q){this.camGoalPos.copy(J),this.camGoalTarget.copy(Q)}setCameraPreset(J,Q=0){if(this.cameraMode=J,this.lastUserDragTime=0,J==="overview")this.setAutoCameraGoal(new w(0,16.2,14.8),new w(0,0.25,1.55));else if(J==="street")this.setAutoCameraGoal(new w(-4.8,4.4,8.8),new w(0.4,0.9,-0.6));else this.focusCameraOnTile(Q)}setTheme(J){this.theme=J;let Q=J==="night"||J==="galaxy",$=J==="sunset";if(this.isNight=Q,this.bgLayerEls)Object.entries(this.bgLayerEls).forEach(([Z,K])=>{if(K)K.classList.toggle("active",Z===J)});if(this.cosmicAura.visible=J==="galaxy",J==="galaxy")this.scene.environmentIntensity=0.35,this.ambientSparklesMat.opacity=0.85,this.ambientSparklesMat.size=0.55,this.hemiLight.color.setHex(8490232),this.hemiLight.groundColor.setHex(1973067),this.hemiLight.intensity=0.75,this.sunLight.color.setHex(12891645),this.sunLight.intensity=0.88,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.9),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if(J==="night")this.scene.environmentIntensity=0.28,this.ambientSparklesMat.opacity=0.68,this.ambientSparklesMat.size=0.44,this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.6,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.64,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.7),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if($)this.scene.environmentIntensity=0.54,this.ambientSparklesMat.opacity=0.38,this.ambientSparklesMat.size=0.4,this.hemiLight.color.setHex(16765597),this.hemiLight.groundColor.setHex(7027246),this.hemiLight.intensity=0.88,this.sunLight.color.setHex(16755026),this.sunLight.intensity=1.92,this.sunLight.position.set(-14,13,-14),this.nightLights.forEach((Z)=>Z.intensity=1),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=(Z.day+Z.night)*0.48);else this.scene.environmentIntensity=0.6,this.ambientSparklesMat.opacity=0.22,this.ambientSparklesMat.size=0.34,this.hemiLight.color.setHex(16120575),this.hemiLight.groundColor.setHex(9138515),this.hemiLight.intensity=0.85,this.sunLight.color.setHex(16773590),this.sunLight.intensity=2.05,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=0),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.day)}setTimeOfDay(J){this.setTheme(J?"night":"day")}syncProperties(J,Q){F8.forEach(($)=>{let Z=J[$.id];if(!Z)return;let K=this.tileOwnerBars[$.id];if(K)if(Z.owner!==null)K.visible=!0,K.material.color.setHex(Q[Z.owner].hex);else K.visible=!1;let X=this.tileMortgageOverlays[$.id];if(X)X.visible=!!Z.mortgaged;let W=this.houseGroups[$.id];if(W&&$.type==="property"){let U=W.userData.count||0;if(U!==Z.houses){W.clear(),W.userData.count=Z.houses;let Y=this.getTileTransform($.id),q=-Y.d*0.37;if(Z.houses===5){let H=this.createHotelMesh();H.position.set(0,0,q),W.add(H),this.triggerDropAnim(H,0),this.spawnBurst(new w(Y.x,x0+0.5,Y.z),14427686,18)}else for(let H=0;H<Z.houses;H++){let N=this.createHouseMesh();if(N.position.set(-0.34+H*0.225,0,q),W.add(N),H>=U)this.triggerDropAnim(N,0),this.spawnBurst(new w(Y.x,x0+0.35,Y.z),2278750,10)}}}})}createHouseMesh(){let J=new r0,Q=new Z0(new $9(0.18,0.17,0.18,2,0.015),new X0({color:16710127,roughness:0.68}));Q.position.y=0.085,Q.castShadow=!0,J.add(Q);let $=new Z0(new N9(0.16,0.12,4),new X0({color:1409085,roughness:0.48}));return $.rotation.y=Math.PI/4,$.position.y=0.23,$.castShadow=!0,J.add($),J.add(new Z0(new P8(0.04,0.08,0.04),new X0({color:12143148})).translateX(0.05).translateY(0.26).translateZ(-0.03)),J.add(new Z0(new P8(0.05,0.08,0.02),new X0({color:7877903})).translateX(-0.035).translateY(0.045).translateZ(0.09)),J.add(new Z0(new P8(0.05,0.05,0.02),new X0({color:16707722,emissive:16096779,emissiveIntensity:0.9})).translateX(0.045).translateY(0.1).translateZ(0.09)),J}createHotelMesh(){let J=new r0,Q=new Z0(new $9(0.46,0.44,0.26,2,0.02),new X0({color:12131356,roughness:0.38}));Q.position.y=0.22,Q.castShadow=!0,J.add(Q);let $=new X0({color:16436245,metalness:0.88,roughness:0.18}),Z=new X0({color:16707722,emissive:16096779,emissiveIntensity:1});J.add(new Z0(new $9(0.5,0.06,0.3,2,0.015),$).translateY(0.46)),J.add(new Z0(new $9(0.18,0.05,0.1,2,0.01),$).translateY(0.12).translateZ(0.15));for(let K=0;K<2;K++)for(let X=-1;X<=1;X++)J.add(new Z0(new P8(0.08,0.07,0.02),Z).translateX(X*0.13).translateY(0.24+K*0.12).translateZ(0.135));return J}triggerDropAnim(J,Q){J.position.y=Q+1.8,this.dropAnims.push({obj:J,startY:Q+1.8,endY:Q,elapsed:0,duration:0.42})}spawnBurst(J,Q=16436245,$=20){let Z=new P8(0.09,0.09,0.09);for(let K=0;K<$;K++){let X=new Q9({color:Q}),W=new Z0(Z,X);W.position.copy(J),this.scene.add(W);let U=Math.random()*Math.PI*2,Y=1.4+Math.random()*2.8;this.particles.push({mesh:W,vel:new w(Math.cos(U)*Y,2.5+Math.random()*3.5,Math.sin(U)*Y),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let J=[16436245,15680580,2278750,3718648,12616956];for(let Q=0;Q<6;Q++)setTimeout(()=>{this.spawnBurst(new w((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),J[Q%J.length],26)},Q*240)}initInteraction(){let J=new K$,Q=new o,$=0,Z=0;this.renderer.domElement.addEventListener("pointerdown",(K)=>{$=K.clientX,Z=K.clientY}),this.renderer.domElement.addEventListener("pointerup",(K)=>{if(Math.hypot(K.clientX-$,K.clientY-Z)>7)return;let X=this.renderer.domElement.getBoundingClientRect();Q.x=(K.clientX-X.left)/X.width*2-1,Q.y=-((K.clientY-X.top)/X.height)*2+1,J.setFromCamera(Q,this.camera);let W=J.intersectObjects(this.tileMeshes,!1);if(W.length>0&&this.onTileClick)this.onTileClick(W[0].object.userData.tileId)})}animate(){requestAnimationFrame(()=>this.animate());let J=Math.min(this.clock.getDelta(),0.05),Q=this.clock.elapsedTime;for(let X of this.animatedCallbacks)X(Q,this.isNight);let $=this.bgLayerEls&&this.bgLayerEls[this.theme];if($){let X=this.controls.getAzimuthalAngle(),W=this.controls.getPolarAngle(),U=Math.sin(X)*2.6,Y=(W-0.72)*3.8;$.style.transform=`translate3d(${U.toFixed(2)}%, ${Y.toFixed(2)}%, 0)`}this.ambientSparkles.rotation.y=Q*0.016;let Z=this.theme==="galaxy"||this.theme==="night";if(this.shootingStars.forEach((X)=>{if(!Z){X.mat.opacity=0;return}if(X.timer-=J,X.timer<=0){let W=(Math.random()-0.5)*1.8;X.start.set(Math.sin(W)*26,6+Math.random()*14,-22-Math.random()*16),X.dir.set(14+Math.random()*8,-4-Math.random()*4,(Math.random()-0.5)*4),X.mesh.position.copy(X.start),X.mesh.lookAt(X.start.clone().add(X.dir)),X.mesh.rotateY(Math.PI/2),X.timer=4.5+Math.random()*5.5,X.age=0}if(X.age!==void 0&&X.age<X.duration){X.age+=J;let W=X.age/X.duration;X.mesh.position.copy(X.start).addScaledVector(X.dir,W),X.mat.opacity=Math.sin(W*Math.PI)*0.92}else X.mat.opacity=0}),Object.values(this.tokenMeshes).forEach((X)=>{if(X.children.forEach((U)=>{if(U.userData.spin)U.rotation.y=Q*2.2}),!X.visible||this.isPlayerHopping(X.userData.playerId))return;let W=X.userData.basePos;if(X.userData.inJail&&W){let U=Q*3.4+(X.userData.playerId||0)*1.7;X.position.x=W.x+Math.sin(U)*0.06,X.position.z=W.z+Math.cos(U*0.7)*0.04,X.position.y=x0+Math.max(0,Math.sin(U*2.2))*0.075,X.rotation.z=Math.sin(U*2.2)*0.14,X.rotation.y=Math.sin(U*0.8)*0.55}else if(X.userData.playerId===this.activePlayerId&&W)X.position.y=x0+(Math.sin(Q*3.8)*0.5+0.5)*0.07,X.rotation.z=Math.sin(Q*2.1)*0.045;else if(W)X.position.y=x0,X.rotation.z*=0.85}),this.activeHalo.visible){let X=1+Math.sin(Q*5)*0.12;if(this.activeHalo.scale.set(X,X,1),this.activePlayerId!==null&&this.tokenMeshes[this.activePlayerId]){let W=this.tokenMeshes[this.activePlayerId].position;this.activeHalo.position.set(W.x,x0+0.028,W.z)}}if(this.jailAnim&&this.jailCage){let X=this.jailAnim;X.elapsed+=J;let W=Math.min(1,X.elapsed/X.duration);if(X.mode==="slam"){let U=W<0.72?Math.pow(W/0.72,2.2):1-Math.sin((W-0.72)/0.28*Math.PI)*0.08;if(this.jailCage.position.set(this.jailBasePos.x,g9.lerp(x0+4.4,x0,U),this.jailBasePos.z),W>=0.72&&!X.impacted)X.impacted=!0,this.spawnShockwave(this.jailBasePos,16347926,2.8),this.spawnBurst(new w(this.jailBasePos.x,x0+0.2,this.jailBasePos.z),16347926,18);if(W>=1)this.jailCage.position.copy(this.jailBasePos),this.jailAnim=null}else if(X.mode==="shake"){let U=1-W;if(this.jailCage.position.x=this.jailBasePos.x+Math.sin(W*Math.PI*12)*0.09*U,this.jailCage.rotation.z=Math.sin(W*Math.PI*12)*0.08*U,W>=1)this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}else if(X.mode==="lift"){let U=W*W;if(this.jailCage.position.y=x0+U*5.2,this.jailCage.rotation.y=U*1.4,W>=1)this.jailCage.visible=!1,this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}}if(this.jailSirenTimer>0&&this.jailSirenGroup){this.jailSirenTimer=Math.max(0,this.jailSirenTimer-J),this.jailSirenGroup.rotation.y=Q*9;let X=Math.sin(Q*22)>0;if(this.jailSirenLightR.intensity=X?3.8:0.3,this.jailSirenLightB.intensity=X?0.3:3.8,this.jailSirenTimer<=0)this.jailSirenLightR.intensity=0,this.jailSirenLightB.intensity=0,this.jailSirenGroup.visible=!1}if(this.clubPartyAnim&&this.clubSpotlightGroup){this.clubPartyAnim.elapsed+=J;let X=Math.min(1,this.clubPartyAnim.elapsed/this.clubPartyAnim.duration),W=X<0.15?X/0.15:X>0.8?(1-X)/0.2:1;if(this.clubBeamMat1.opacity=W*0.34,this.clubBeamMat2.opacity=W*0.34,this.clubBeam1.rotation.z=Math.sin(Q*5.2)*0.42,this.clubBeam1.rotation.x=Math.cos(Q*3.8)*0.28,this.clubBeam2.rotation.z=-Math.sin(Q*5.2+0.8)*0.42,this.clubBeam2.rotation.x=-Math.cos(Q*3.8+0.8)*0.28,X>=1)this.clubSpotlightGroup.visible=!1,this.clubPartyAnim=null}if(this.cardAnim){let X=this.cardAnim;X.elapsed+=J;let W=Math.min(1,X.elapsed/X.duration),U=1-Math.pow(1-W,3);X.mesh.position.set(g9.lerp(X.start.x,0,U),x0+0.3+Math.sin(W*Math.PI*0.82)*3.8,g9.lerp(X.start.z,1.4,U)),X.mesh.rotation.y=U*Math.PI*3,X.mesh.rotation.x=U*Math.PI*0.45;let Y=1+U*0.9;if(X.mesh.scale.set(Y,Y,Y),W>=1){this.scene.remove(X.mesh),X.mesh.geometry.dispose(),X.mesh.material.dispose();let q=X.onDone;if(this.cardAnim=null,q)q()}}for(let X=this.shockwaves.length-1;X>=0;X--){let W=this.shockwaves[X];W.elapsed+=J;let U=Math.min(1,W.elapsed/W.duration),q=0.7+(1-Math.pow(1-U,2.5))*W.maxScale;if(W.mesh.scale.set(q,q,1),W.mesh.material.opacity=(1-U)*0.85,U>=1)this.scene.remove(W.mesh),W.mesh.geometry.dispose(),W.mesh.material.dispose(),this.shockwaves.splice(X,1)}for(let X=this.tileBounces.length-1;X>=0;X--){let W=this.tileBounces[X];if(W.elapsed+=J,W.elapsed<0)continue;let U=Math.min(1,W.elapsed/W.duration);if(W.mesh.position.y=W.baseY+Math.sin(U*Math.PI)*0.24,U>=1)W.mesh.position.y=W.baseY,this.tileBounces.splice(X,1)}for(let X=this.flyingBills.length-1;X>=0;X--){let W=this.flyingBills[X];if(W.elapsed+=J,W.elapsed<0)continue;W.mesh.visible=!0;let U=Math.min(1,W.elapsed/W.duration),Y=U<0.5?2*U*U:1-Math.pow(-2*U+2,2)/2;if(W.mesh.position.lerpVectors(W.start,W.end,Y),W.mesh.position.y+=Math.sin(U*Math.PI)*W.peak,W.mesh.rotation.x+=W.spinX*J,W.mesh.rotation.y+=W.spinY*J,W.mesh.rotation.z+=W.spinZ*J,U>=1)this.scene.remove(W.mesh),W.mesh.material.dispose(),this.flyingBills.splice(X,1)}for(let X=this.flyingCoins.length-1;X>=0;X--){let W=this.flyingCoins[X];if(W.life+=J,W.vel.y-=10.5*J,W.mesh.position.addScaledVector(W.vel,J),W.mesh.rotation.x+=12*J,W.mesh.rotation.z+=7*J,W.mesh.position.y<x0+0.04)W.mesh.position.y=x0+0.04,W.vel.y*=-0.45,W.vel.x*=0.72,W.vel.z*=0.72;if(W.life>=W.maxLife)this.scene.remove(W.mesh),W.mesh.material.dispose(),this.flyingCoins.splice(X,1)}if(this.diceAnim){let X=this.diceAnim;X.elapsed+=J;let W=Math.min(1,X.elapsed/X.duration),U=1-Math.pow(1-W,2.6),Y=W<0.52?Math.sin(W/0.52*Math.PI)*2.15:W<0.8?Math.sin((W-0.52)/0.28*Math.PI)*0.68:Math.sin((W-0.8)/0.2*Math.PI)*0.16;if([0,1].forEach((q)=>{let H=this.diceMeshes[q];H.position.lerpVectors(X.starts[q],X.targets[q].pos,U),H.position.y=X.targets[q].pos.y+Y;let N=this.getEulerForDieFace(X.targets[q].num,X.targets[q].yaw);if(W<0.74){let G=(1-W)*9.5;H.rotation.set(X.startRots[q].x+G,X.startRots[q].y+G*1.2,X.startRots[q].z+G*0.75,"YXZ")}else{let G=(W-0.74)/0.26;H.rotation.x=g9.lerp(H.rotation.x,N.x,G),H.rotation.y=g9.lerp(H.rotation.y,N.y,G),H.rotation.z=g9.lerp(H.rotation.z,N.z,G)}}),W>=1){[0,1].forEach((H)=>{this.diceMeshes[H].position.copy(X.targets[H].pos),this.diceMeshes[H].rotation.copy(this.getEulerForDieFace(X.targets[H].num,X.targets[H].yaw))});let q=X.onComplete;if(this.diceAnim=null,q)q()}}for(let X=this.hopAnims.length-1;X>=0;X--){let W=this.hopAnims[X];W.elapsed+=J;let U=Math.min(1,W.elapsed/W.duration),Y=U<0.5?2*U*U:1-Math.pow(-2*U+2,2)/2;if(W.mesh.position.lerpVectors(W.start,W.end,Y),W.mesh.position.y=x0+Math.sin(U*Math.PI)*W.peak,W.dirYaw!==void 0)W.mesh.rotation.y=W.dirYaw;W.mesh.rotation.x=Math.sin(U*Math.PI)*0.16;let q=1+Math.sin(U*Math.PI)*0.11;if(W.mesh.scale.set(1/Math.sqrt(q),q,1/Math.sqrt(q)),U>=1){if(W.mesh.position.copy(W.end),W.mesh.rotation.x=0,W.mesh.scale.set(1,1,1),this.spawnShockwave(W.end,16777215,1.05),this.hopAnims.splice(X,1),W.onDone)W.onDone()}}for(let X=this.dropAnims.length-1;X>=0;X--){let W=this.dropAnims[X];W.elapsed+=J;let U=Math.min(1,W.elapsed/W.duration),Y=1-Math.abs(Math.cos(U*Math.PI*1.5))*(1-U);if(W.obj.position.y=g9.lerp(W.startY,W.endY,Y),U>=1)W.obj.position.y=W.endY,this.dropAnims.splice(X,1)}for(let X=this.particles.length-1;X>=0;X--){let W=this.particles[X];if(W.life+=J,W.vel.y-=9.5*J,W.mesh.position.addScaledVector(W.vel,J),W.mesh.rotation.x+=5*J,W.mesh.rotation.y+=4*J,W.mesh.position.y<x0)W.mesh.position.y=x0,W.vel.y*=-0.35;if(W.life>=W.maxLife)this.scene.remove(W.mesh),W.mesh.material.dispose(),this.particles.splice(X,1)}let K=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&(K>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var G8={dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/></svg>',deeds:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="4" y="5" width="12" height="16" rx="2"/><path d="M8 5V3.5A1.5 1.5 0 0 1 9.5 2h9A1.5 1.5 0 0 1 20 3.5v13a1.5 1.5 0 0 1-1.5 1.5H16"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="14" x2="13" y2="14"/></svg>',trade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M7 10H20l-3.5-3.5"/><path d="M17 14H4l3.5 3.5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polyline points="20 6 9 17 4 12"/></svg>',arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',board:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',soundOn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',soundOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',house:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M12 3L2 11h3v9h14v-9h3L12 3z"/></svg>',hotel:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M3 21V7l9-4 9 4v14H3zm5-9v2h2v-2H8zm6 0v2h2v-2h-2zm-6 4v2h2v-2H8zm6 0v2h2v-2h-2z"/></svg>',jail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="1.5"/><line x1="8" y1="4" x2="8" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="16" y1="4" x2="16" y2="20"/></svg>',bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="12 2 2 7 22 7 12 2"/><line x1="5" y1="11" x2="5" y2="18"/><line x1="10" y1="11" x2="10" y2="18"/><line x1="14" y1="11" x2="14" y2="18"/><line x1="19" y1="11" x2="19" y2="18"/><line x1="2" y1="21" x2="22" y2="21"/></svg>',station:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="8"/><path d="M12 4a12 12 0 0 0 0 16"/><path d="M12 4a12 12 0 0 1 0 16"/><line x1="4" y1="12" x2="20" y2="12"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z"/></svg>',park:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M12 22v-7"/><path d="M12 3L6 11h4l-3 5h10l-3-5h4L12 3z"/></svg>',star:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',question:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="18.5" r="0.8" fill="currentColor"/></svg>',chest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12h18"/><path d="M7 8V6a5 5 0 0 1 10 0v2"/><rect x="10.5" y="10.5" width="3" height="3.5" rx="0.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>',ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z"/><line x1="9" y1="5" x2="9" y2="19" stroke-dasharray="2 2"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/></svg>',backdrop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="M21 15l-5-4.5L7 20"/></svg>',chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mp-ico-sm"><polyline points="6 9 12 15 18 9"/></svg>',warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M10.3 3.6L1.8 18.4A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.6L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13.5"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>',monopolyM:'<svg viewBox="0 0 26 20" fill="none" class="mp-m-ico"><path d="M4.5 17.5V3.5L13 13.5L21.5 3.5V17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="2" y1="9.2" x2="24" y2="9.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="2" y1="13" x2="24" y2="13" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',dualDice:'<svg viewBox="0 0 46 24" fill="none" class="mp-dual-dice"><g transform="translate(2,2)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="5.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/><circle cx="5.5" cy="14.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="14.5" r="1.4" fill="#334155"/></g><g transform="translate(23,1) rotate(10 10 10)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="6" cy="7" r="1.4" fill="#334155"/><circle cx="13" cy="14" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/></g></svg>',miniJailCard:'<svg viewBox="0 0 18 12" fill="none" class="mp-jail-slot-svg"><rect x="1" y="1" width="16" height="10" rx="1.8" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.16"/><line x1="4.5" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><polyline points="9 3.6 11.6 6 9 8.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'},zU={olive:'<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="13.2" rx="6.2" ry="7.6" transform="rotate(-18 12 13.2)"/><circle cx="14.2" cy="7.3" r="2.2" fill="#dc2626"/><path d="M12 4.5c2-2 5-2 6.5-.5-1.5 1.8-4 2.2-6.5.5z" fill="#bbf7d0"/></svg>',disco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.22"/><line x1="4.5" y1="12" x2="19.5" y2="12"/><line x1="5.8" y1="8.2" x2="18.2" y2="8.2"/><line x1="5.8" y1="15.8" x2="18.2" y2="15.8"/><ellipse cx="12" cy="12" rx="3.8" ry="8"/></svg>',car:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 14.5l1.6-4.4A2.2 2.2 0 0 1 7.7 8.7h8.6a2.2 2.2 0 0 1 2.1 1.4l1.6 4.4V18a1 1 0 0 1-1 1h-1.6a1.5 1.5 0 0 1-3 0H9.6a1.5 1.5 0 0 1-3 0H5a1 1 0 0 1-1-1v-3.5zm3.4-3.7l-.9 2.7h11l-.9-2.7H7.4z"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18l1.2-10-5.4 4.2L12 5l-4.8 7.2L1.8 8 3 18zm1 2.5h16v-1.5H4v1.5z"/></svg>',guitar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.8 3.2l2 2-1.8 1.8-1-1-3.9 3.9c.9 1.6.7 3.7-.7 5.1-1.3 1.3-3.1 1.6-4.6 1l-1.5 1.5c.8 1.6.5 3.6-.9 5-1.7 1.7-4.5 1.7-6.2 0s-1.7-4.5 0-6.2c1.4-1.4 3.4-1.7 5-.9l1.5-1.5c-.6-1.5-.3-3.3 1-4.6 1.4-1.4 3.5-1.6 5.1-.7l3.9-3.9-1-1 1.8-1.8z"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 5a3 3 0 0 1 6 0v1h1.5A3.5 3.5 0 0 1 20 9.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9.5A3.5 3.5 0 0 1 7.5 6H9V5zm2 1h2V5a1 1 0 1 0-2 0v1zm-3.5 7v4h9v-4h-9z"/></svg>'};function x7(J){return zU[J]||zU.olive}function rK(J){return`<svg viewBox="0 0 24 24" class="mp-die-svg"><rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>${({1:[[12,12]],2:[[7,7],[17,17]],3:[[7,7],[12,12],[17,17]],4:[[7,7],[17,7],[7,17],[17,17]],5:[[7,7],[17,7],[12,12],[7,17],[17,17]],6:[[7,6.5],[17,6.5],[7,12],[17,12],[7,17.5],[17,17.5]]}[J]||[[12,12]]).map(([Z,K])=>`<circle cx="${Z}" cy="${K}" r="2.1" fill="${J===1?"#dc2626":"#17202e"}"/>`).join("")}</svg>`}var O$=!0,i6=null;function LF(){if(!O$)return null;if(!i6){let J=window.AudioContext||window.webkitAudioContext;if(J)i6=new J}if(i6&&i6.state==="suspended")i6.resume();return i6}function m8(J,Q=0.08,$="sine",Z=0.07,K=0){let X=LF();if(!X)return;try{let W=X.currentTime+K,U=X.createOscillator(),Y=X.createGain();U.type=$,U.frequency.setValueAtTime(J,W),Y.gain.setValueAtTime(Z,W),Y.gain.exponentialRampToValueAtTime(0.0008,W+Q),U.connect(Y),Y.connect(X.destination),U.start(W),U.stop(W+Q)}catch(W){}}function zF(){[0.14,0.42,0.8,1.12,1.34].forEach((J,Q)=>{m8(210+Q*42+Math.random()*50,0.06,"triangle",0.085-Q*0.01,J)})}function MF(){m8(520,0.045,"triangle",0.055)}function Y7(){m8(660,0.09,"sine",0.08,0),m8(990,0.14,"sine",0.08,0.08)}function $X(){m8(280,0.1,"sawtooth",0.05,0),m8(210,0.15,"sawtooth",0.05,0.09)}function BF(){m8(95,0.18,"sine",0.14,0),m8(110,0.16,"sine",0.12,0.18),m8(440,0.12,"triangle",0.06,0.18)}function AF(){for(let J=0;J<6;J++)m8(J%2===0?1180:1040,0.07,"square",0.045,J*0.07)}function PF(){AF(),m8(95,0.28,"sawtooth",0.14,0.36),m8(145,0.22,"square",0.08,0.38),m8(68,0.34,"triangle",0.16,0.4)}function CF(){[0,0.08,0.17,0.26,0.36].forEach((J,Q)=>{m8(320+Q%2*90,0.055,"square",0.05,J)})}function g7(){[523,659,784,1046].forEach((J,Q)=>m8(J,0.14,"triangle",0.085,Q*0.08))}function CU(){[523,659,784,1046,1318].forEach((J,Q)=>m8(J,0.18,"triangle",0.09,Q*0.075))}function _F(){m8(420,0.07,"sine",0.05,0),m8(680,0.11,"triangle",0.06,0.06)}function _U(){m8(340,0.07,"triangle",0.09,0),m8(510,0.12,"triangle",0.09,0.09)}var eK={};function k9(J,Q,$="",Z=null,K=!1){let X=document.getElementById("mp-fx-layer");if(!X)return;let W=X.querySelector(".mp-splash-banner");if(W)W.remove();let U=document.createElement("div");if(U.className=`mp-splash-banner ${K?"jail":""}`,Z)U.style.setProperty("--splash-col",Z);U.innerHTML=`
    <div class="mp-splash-inner">
      ${K?'<div class="mp-splash-bars"></div>':""}
      <div class="mp-splash-kicker">${U0(J)}</div>
      <div class="mp-splash-title">${U0(Q)}</div>
      ${$?`<div class="mp-splash-sub">${U0($)}</div>`:""}
    </div>
  `,X.appendChild(U),setTimeout(()=>U.remove(),K?2550:2250)}function u8(J,Q,$="info"){let Z=document.getElementById("mp-fx-layer");if(!Z||!R0)return;let K=R0.projectToScreen(R0.getTileWorldPos(J)),X=document.createElement("div");X.className=`mp-float-pop ${$}`,X.textContent=Q,X.style.left=`${Math.max(80,Math.min(window.innerWidth-80,K.x))}px`,X.style.top=`${Math.max(90,Math.min(window.innerHeight-160,K.y))}px`,Z.appendChild(X),setTimeout(()=>X.remove(),1600)}function IF(J,Q){if(!Q)return;let $=document.querySelector(`.mp-plus-card[data-pid="${J}"]`);if(!$)return;let Z=document.createElement("div");Z.className=`mp-card-delta ${Q>0?"gain":"loss"}`,Z.textContent=`${Q>0?"+":""}${Math.round(Q)} €`,$.appendChild(Z),setTimeout(()=>Z.remove(),1400)}function IU(J,Q){if(Q.type!=="property")return;if(z$(J.id,Q.group)){let $=d9[Q.group],Z=q7(Q.group).map((K)=>K.id);CU(),R0.celebrateMonopoly(Z,$.hex),k9("¡Monopolio completo!",$.name,`${J.name} ya puede construir casas 3D`,$.bg)}}var R0=null,g=null,V$=!1,R$=!1,w0=null,ZX=["brown","skyblue","pink","orange","red","yellow","green","darkblue","station","utility"],z9={count:3,startMoney:1500,players:[{name:"Tú",isBot:!1,tokenIdx:0},{name:"Carmen",isBot:!0,tokenIdx:1},{name:"Manolo",isBot:!0,tokenIdx:2},{name:"Lucía",isBot:!0,tokenIdx:3}]};function L$(J){for(let Q=J.length-1;Q>0;Q--){let $=Math.floor(Math.random()*(Q+1));[J[Q],J[$]]=[J[$],J[Q]]}return J}function U0(J){return String(J).replace(/[&<>"']/g,(Q)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q])}function $8(J){return`${Math.round(J).toLocaleString("es-ES")} €`}function wF(J,Q,$){let Z={};return F8.forEach((X)=>{if(X.type==="property"||X.type==="station"||X.type==="utility")Z[X.id]={owner:null,houses:0,mortgaged:!1}}),{players:J.map((X,W)=>{let U=h7[X.tokenIdx]||h7[W%h7.length];return{id:W,name:X.name.trim()||`Jugador ${W+1}`,isBot:X.isBot,tokenIdx:X.tokenIdx,tokenId:U.id,tokenLabel:U.label,color:U.color,hex:U.hex,money:Q,pos:0,inJail:!1,jailTurns:0,jailCards:0,bankrupt:!1}}),props:Z,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:$,pot:0,chanceDeck:L$([...dK]),chestDeck:L$([...lK]),pendingDebt:null,log:[]}}function C8(){return g.players[g.turnIndex]}function M9(J){return Object.keys(g.props).map(Number).filter((Q)=>g.props[Q].owner===J).sort((Q,$)=>Q-$)}function q7(J){return F8.filter((Q)=>Q.group===J)}function z$(J,Q){let $=q7(Q);return $.length>0&&$.every((Z)=>g.props[Z.id].owner===J)}function KX(J){return q7(J).some((Q)=>g.props[Q.id].mortgaged)}function XX(J){return F8.filter((Q)=>Q.type==="station"&&g.props[Q.id].owner===J&&!g.props[Q.id].mortgaged).length}function WX(J){return F8.filter((Q)=>Q.type==="utility"&&g.props[Q.id].owner===J&&!g.props[Q.id].mortgaged).length}function wU(J,Q){let $=g.props[J.id];if(!$||$.owner===null||$.mortgaged)return 0;if(J.type==="station")return WU[XX($.owner)]||50;if(J.type==="utility")return Q*(WX($.owner)>=2?10:4);if(J.type==="property"){if($.houses>0)return J.rents[$.houses];let Z=J.rents[0];return z$($.owner,J.group)&&!KX(J.group)?Z*2:Z}return 0}function M$(J,Q){let $=F8[Q];if($.type!=="property")return!1;let Z=g.props[Q];if(Z.owner!==J||Z.mortgaged||Z.houses>=5)return!1;if(!z$(J,$.group)||KX($.group))return!1;if(g.players[J].money<$.houseCost)return!1;let K=Math.min(...q7($.group).map((X)=>g.props[X.id].houses));return Z.houses===K}function B$(J,Q){let $=F8[Q];if($.type!=="property")return!1;let Z=g.props[Q];if(Z.owner!==J||Z.houses<=0)return!1;let K=Math.max(...q7($.group).map((X)=>g.props[X.id].houses));return Z.houses===K}function A$(J,Q){let $=F8[Q],Z=g.props[Q];if(!Z||Z.owner!==J||Z.mortgaged)return!1;if($.type==="property"&&q7($.group).some((K)=>g.props[K.id].houses>0))return!1;return!0}function V8(J,Q){if(g.log.unshift({tag:J,html:Q}),g.log.length>70)g.log.pop()}function e8(J){document.getElementById("hud-banner").innerHTML=J}function TF(J){let Q=J.id===g.turnIndex&&!J.bankrupt,$=C8(),Z=Q&&!J.isBot&&g.phase==="PRE_ROLL",K=!$.isBot&&!J.bankrupt&&J.id!==$.id&&g.phase!=="MOVING"&&g.phase!=="GAME_OVER",X=ZX.map((N)=>{let G=d9[N],D=N==="station"?"#111827":N==="utility"?"#475569":G.bg;return`<div class="mp-plus-col">${q7(N).map((k)=>{let E=g.props[k.id],P=E.owner===J.id,B=["mp-plus-deed",P?"owned":"",P&&E.mortgaged?"mortgaged":"",P&&E.houses===5?"has-hotel":P&&E.houses>0?"has-houses":""].filter(Boolean).join(" ");if(P)return`<button type="button" class="${B}" style="--g-color:${D}" title="${U0(k.name)} (${$8(k.price)})" onclick="event.stopPropagation(); window.app.inspect(${k.id});"></button>`;return`<span class="${B}" title="${U0(k.name)}"></span>`}).join("")}</div>`}).join(""),W=G8.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${J.jailCards>=1?"owned":""}`),U=G8.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${J.jailCards>=2?"owned":""}`),Y=Q?`
    <div class="mp-plus-turn-bar" ${Z?'onclick="event.stopPropagation(); window.app.roll();" title="Tirar dados"':""}>
      ${J.inJail?`<span class="mp-plus-turn-jail">${G8.jail}<span>IES</span></span>`:G8.dualDice}
    </div>
  `:"",q=J.id===$.id&&!$.isBot?'onclick="window.app.openProps()"':K?`onclick="window.app.openTrade(${J.id})"`:'onclick="window.app.toggleDrawer(true)"',H=J.id===$.id&&!$.isBot?"Abrir tus propiedades":K?`Negociar con ${U0(J.name)}`:`Ver estado de ${U0(J.name)}`;return`
    <div class="mp-plus-card ${Q?"is-active":""} ${J.bankrupt?"is-bankrupt":""}" data-pid="${J.id}" style="--p-color:${J.color}" ${q} title="${H}">
      ${Y}
      <div class="mp-plus-name-bar">
        <span class="mp-plus-token">${x7(J.tokenId)}</span>
        <span class="mp-plus-name">${U0(J.name)}</span>
        ${J.inJail&&!Q?'<span class="mp-plus-mini-tag jail">IES</span>':""}
        ${J.bankrupt?'<span class="mp-plus-mini-tag">KO</span>':""}
      </div>
      <div class="mp-plus-cash-bar">
        <span class="mp-plus-money">${G8.monopolyM}<span>${Math.round(J.money)}</span></span>
        <span class="mp-plus-jail-slots" title="Justificantes IES Gonzalo Nazareno: ${J.jailCards}">
          ${W}${U}
        </span>
      </div>
      <div class="mp-plus-grid">${X}</div>
    </div>
  `}var SF={brown:"Marrón",skyblue:"Celeste",pink:"Rosa",orange:"Naranja",red:"Rojo",yellow:"Amarillo",green:"Verde",darkblue:"Azul",station:"VIP (3)",utility:"Serv."},jF={COMPRA:"#169847",ALQUILER:"#d97706",DADOS:"#334155",SUERTE:"#ea580c",CAJA:"#1d4ed8",IES:"#dc2626",TRATO:"#7c3aed",SALIDA:"#ca8a04",BOTE:"#15803d",VALME:"#db2777",OBRA:"#0f766e",TASA:"#b91c1c",BANCA:"#0369a1",KO:"#991b1b",INICIO:"#dc1f26"};function JX(J){let Q=g.players[J];if(!Q||Q.bankrupt)return 0;let $=Q.money;return M9(J).forEach((Z)=>{let K=F8[Z],X=g.props[Z];if($+=X.mortgaged?Math.floor(K.price/2):K.price,K.type==="property"&&X.houses>0)$+=X.houses*K.houseCost}),$}function vF(J,Q){let $=J.id===g.turnIndex&&!J.bankrupt,Z=C8(),K=M9(J.id),X=JX(J.id),W=K.filter((H)=>F8[H].type==="station").length,U=!Z.isBot&&!Z.bankrupt&&g.phase!=="MOVING"&&g.phase!=="GAME_OVER",Y=ZX.map((H)=>{let N=d9[H],G=q7(H),V=G.filter((k)=>g.props[k.id].owner===J.id).length===G.length&&H!=="utility",M=G.map((k)=>{let E=g.props[k.id],P=E.owner===J.id,B=["mp-matrix-slot",P?"owned":"",P&&E.mortgaged?"mortgaged":"",P&&E.houses===5?"has-hotel":P&&E.houses>0?"has-houses":""].filter(Boolean).join(" ");if(P)return`<button type="button" class="${B}" style="background:${N.bg}" title="${U0(k.name)} (${$8(k.price)})" onclick="event.stopPropagation(); window.app.inspect(${k.id});"></button>`;return`<span class="${B}" title="${U0(k.name)}"></span>`}).join("");return`
      <div class="mp-matrix-group ${V?"complete":""}" style="border-top:3px solid ${N.bg};">
        <div class="mp-matrix-slots">${M}</div>
        <div class="mp-matrix-lbl">${SF[H]}</div>
      </div>
    `}).join(""),q="";if(!J.bankrupt)if(J.id===Z.id&&!Z.isBot)q=`
        <button type="button" ${U?"":"disabled"} onclick="window.app.toggleDrawer(false); window.app.openProps();" class="mp-btn mp-btn-green mp-btn-sm">
          ${G8.deeds} <span>Mis propiedades (${K.length})</span>
        </button>
      `;else if(U&&J.id!==Z.id)q=`
        <button type="button" onclick="window.app.toggleDrawer(false); window.app.openTrade(${J.id});" class="mp-btn mp-btn-ivory mp-btn-sm">
          ${G8.trade} <span>Negociar con ${U0(J.name)}</span>
        </button>
      `;else q=`
        <div style="font-size:11px;font-weight:700;color:#64748b;text-align:center;width:100%;padding:4px 0;">
          ${J.isBot?"Controlado por la CPU":"Esperando su turno"}
        </div>
      `;else q='<div style="font-size:11px;font-weight:900;color:#dc2626;text-align:center;width:100%;padding:4px 0;text-transform:uppercase;">En bancarrota</div>';return`
    <div class="mp-hero-card ${$?"is-active":""} ${J.bankrupt?"is-bankrupt":""}">
      <div class="mp-hero-banner" style="background:${J.color}">
        <div class="mp-hero-coin">${x7(J.tokenId)}</div>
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
          <span class="mp-fin-val worth">${$8(X)}</span>
        </div>
      </div>

      <div class="mp-hero-status">
        <span class="mp-hero-status-loc">Casilla: <b>${U0(F8[J.pos].name)}</b></span>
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
  `}function R8(){if(!g)return;let J=C8();if(document.documentElement.style.setProperty("--turn-color",J.color),R0)R0.syncPlayers(g.players,J.id),R0.syncProperties(g.props,g.players);let Q=document.getElementById("hud-pot");if(g.freeParkingPot)Q.classList.remove("hidden"),Q.innerHTML=`${G8.park} <span>Alquería · ${$8(g.pot)}</span>`;else Q.classList.add("hidden");document.getElementById("hud-dice").innerHTML=`
    ${rK(g.dice[0])}
    ${rK(g.dice[1])}
    <span style="margin-left:2px;">= ${g.dice[0]+g.dice[1]}</span>
  `;let $=g.players.map(TF).join("");document.getElementById("players-list-desktop").innerHTML=$,g.players.forEach((B)=>{let A=eK[B.id];if(A!==void 0&&A!==B.money)IF(B.id,B.money-A);eK[B.id]=B.money});let Z=[...g.players].sort((B,A)=>JX(A.id)-JX(B.id)),K={};Z.forEach((B,A)=>{K[B.id]=A+1}),document.getElementById("players-list-mobile").innerHTML=g.players.map((B)=>vF(B,K[B.id])).join("");let X=document.getElementById("active-player-chip");if(X)X.innerHTML=`
      <div class="mp-token-medallion" style="background:${J.color}">
        ${x7(J.tokenId)}
      </div>
      <span class="mp-active-chip-name">${U0(J.name)}</span>
      <span class="mp-active-chip-cash">${$8(J.money)}</span>
    `;let W=M9(J.id).length,U=document.getElementById("btn-props-count");if(U)U.textContent=String(W);let Y=!J.isBot&&!J.bankrupt&&g.phase!=="GAME_OVER",q=document.getElementById("btn-roll"),H=document.getElementById("btn-roll-label"),N=document.getElementById("btn-end-turn");q.classList.toggle("hidden",!(Y&&g.phase==="PRE_ROLL")),H.textContent=J.inJail?"Tirar dobles":"Tirar dados",N.classList.toggle("hidden",!(Y&&g.phase==="POST_ROLL"));let G=Y&&g.phase!=="MOVING";document.getElementById("btn-props").disabled=!G,document.getElementById("btn-trade").disabled=!G;let D=document.getElementById("jail-bar"),V=Y&&g.phase==="PRE_ROLL"&&J.inJail;if(D.classList.toggle("hidden",!V),V)document.getElementById("jail-status-txt").innerHTML=`${G8.jail} <span>IES Gonzalo Nazareno · Intento ${J.jailTurns+1} de 3</span>`,document.getElementById("btn-jail-pay").disabled=J.money<50,document.getElementById("btn-jail-card").classList.toggle("hidden",J.jailCards<=0);let M=document.getElementById("debt-bar"),k=Y&&g.phase==="DEBT"&&g.pendingDebt;if(M.classList.toggle("hidden",!k),k)document.getElementById("debt-txt").innerHTML=`${G8.warning} <span>Deuda pendiente: ${$8(g.pendingDebt.amount)} (${U0(g.pendingDebt.reason)})</span>`,document.getElementById("btn-pay-debt").disabled=J.money<g.pendingDebt.amount;let E=document.getElementById("ov-log-count");if(E)E.textContent=String(g.log.length);let P=g.log.slice(0,50).map((B)=>{return`
      <div class="mp-chron-item">
        <span class="mp-chron-badge" style="background:${jF[B.tag]||"#334155"}">${U0(B.tag)}</span>
        <span class="mp-chron-text">${B.html}</span>
      </div>
    `}).join("");document.getElementById("event-log-desktop").innerHTML=P,document.getElementById("event-log-mobile").innerHTML=P}function fF(){if(!g||g.phase!=="PRE_ROLL")return;let J=C8();if(J.isBot||J.bankrupt)return;TU()}function TU(){let J=C8();g.phase="MOVING";let Q=1+Math.floor(Math.random()*6),$=1+Math.floor(Math.random()*6);R8(),e8(`<b>${U0(J.name)}</b> lanza los dados...`),zF(),R0.rollDice3D(Q,$,()=>{g.dice=[Q,$],R8(),e8(`<b>${U0(J.name)}</b> saca <b>${Q} + ${$} = ${Q+$}</b>${Q===$?" (¡Dobles!)":""}`),setTimeout(()=>yF(Q,$),450)})}function yF(J,Q){let $=C8(),Z=J+Q,K=J===Q;if($.inJail)if(K){$.inJail=!1,$.jailTurns=0,g.doublesCount=0;let X=g.players.some((W)=>!W.bankrupt&&W.inJail);g7(),R0.triggerJailEscape(X),k9("IES Gonzalo Nazareno","¡LIBRE CON DOBLES!",`${$.name} saca ${J}+${Q} y sale de Jefatura`,$.color),u8(10,"¡LIBRE!","gain"),V8("IES",`<b>${U0($.name)}</b> saca dobles (${J}+${Q}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),e8(`¡Dobles (${J}+${Q})! <b>${U0($.name)}</b> sale del Gonzalo Nazareno.`),tK($,Z,!1);return}else if($.jailTurns++,$.jailTurns>=3){$.inJail=!1,$.jailTurns=0;let X=g.players.some((W)=>!W.bankrupt&&W.inJail);g7(),R0.triggerJailEscape(X),k9("IES Gonzalo Nazareno","FIANZA PAGADA",`${$.name} paga 50 € y sale libre`,$.color),V8("IES",`<b>${U0($.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga 50 € y sale (${J}+${Q}).`),a6($,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!$.bankrupt)tK($,Z,!1)});return}else{CF(),R0.triggerJailShake(),u8(10,`¡CASTIGADO! (${$.jailTurns}/3)`,"loss"),V8("IES",`<b>${U0($.name)}</b> saca ${J}+${Q} y continúa en el <b>Gonzalo Nazareno</b> (${$.jailTurns}/3).`),e8(`${J}+${Q}: <b>${U0($.name)}</b> sigue en Jefatura.`),g.phase="POST_ROLL",R8(),QX();return}if(K){if(g.doublesCount++,g.doublesCount>=3){V8("IES",`<b>${U0($.name)}</b> saca 3 dobles seguidos. Directo al <b>IES Gonzalo Nazareno</b>.`),UX($),g.phase="POST_ROLL",R8(),QX();return}k9("¡DOBLES!",`${J} + ${Q} = ${Z}`,`${$.name} tira otra vez al terminar`,$.color),u8($.pos,"¡DOBLES!","info")}else g.doublesCount=0;V8("DADOS",`<b>${U0($.name)}</b> saca <b>${J} + ${Q} = ${Z}</b>${K?" (Dobles)":""}.`),e8(`<b>${U0($.name)}</b> avanza ${Z} casillas...`),tK($,Z,K)}function tK(J,Q,$){let Z=Q,K=()=>{if(Z<=0){setTimeout(()=>YX(J,$),260);return}if(Z--,J.pos=(J.pos+1)%40,MF(),J.pos===0)J.money+=200,Y7(),R0.spawnCoinFountain(0,16),R0.spawnMoneyTransfer(new w(0,0.5,0),R0.getTileWorldPos(0),6,2278750),u8(0,"+200 €","gain"),V8("SALIDA",`<b>${U0(J.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+200 €</b>.`);let X=g.players.filter((W)=>!W.bankrupt&&W.id!==J.id&&W.pos===J.pos&&!W.inJail).length;R0.animateTokenStep(J.id,J.pos,!1,X,()=>{if(R8(),Z>0)setTimeout(K,75);else K()})};K()}function bF(J,Q,$=!0,Z=!1){if($&&Q<J.pos)J.money+=200,Y7(),R0.spawnCoinFountain(0,14),u8(0,"+200 €","gain"),V8("SALIDA",`<b>${U0(J.name)}</b> pasa por la Salida y cobra <b>+200 €</b>.`);J.pos=Q,R0.animateTokenStep(J.id,Q,!1,0,()=>{R8(),setTimeout(()=>YX(J,Z),260)},!0)}function UX(J){PF(),J.pos=10,J.inJail=!0,J.jailTurns=0,g.doublesCount=0,k9("IES Gonzalo Nazareno","¡A JEFATURA!",`${J.name} va directo a la cárcel`,"#dc2626",!0),e8(`Suena el timbre: <b>${U0(J.name)}</b> va directo al IES Gonzalo Nazareno.`),R0.animateTokenStep(J.id,10,!0,0,()=>{R0.triggerJailSlam(),u8(10,"¡A JEFATURA!","loss"),R8()},!0)}function p8(J){let Q=C8();if(g.phase==="GAME_OVER")return;if(Q.bankrupt){P$();return}if(J&&!Q.inJail){if(g.phase="PRE_ROLL",e8(`¡Dobles! <b>${U0(Q.name)}</b> tira de nuevo.`),R8(),Q.isBot)setTimeout(()=>qX(),750)}else g.phase="POST_ROLL",R8(),QX()}function YX(J,Q){let $=F8[J.pos],Z=g.dice[0]+g.dice[1];if(g.phase="ACTION",e8(`<b>${U0(J.name)}</b> cae en <b>${U0($.name)}</b>`),R0.cameraMode==="auto")R0.focusCameraOnTile($.id);if(R8(),$.type==="station"){BF(),R0.triggerClubParty($.id);let X=$.id===5?"#d97706":$.id===15?"#db2777":"#7c3aed";k9("Estación Nocturna VIP",$.name,"Noche de fiesta en Dos Hermanas",X)}if($.type==="go"){p8(Q);return}if($.type==="jail"){u8(10,"De visita","info"),V8("VISITA",`<b>${U0(J.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),p8(Q);return}if($.type==="gojail"){V8("IES",`<b>${U0(J.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),UX(J),p8(!1);return}if($.type==="parking"){if(g.freeParkingPot&&g.pot>0){let X=g.pot;g.pot=0,J.money+=X,CU(),R0.spawnCoinFountain(20,22),R0.spawnMoneyTransfer(new w(0,0.6,0),R0.getTileWorldPos(20),10,2278750),k9("Parque de la Alquería",`¡BOTE +${$8(X)}!`,`${J.name} recoge el bote acumulado`,"#16a34a"),u8(20,`+${X} €`,"gain"),V8("BOTE",`<b>${U0(J.name)}</b> recoge el bote del Parque de la Alquería: <b>+${$8(X)}</b>.`),e8(`Bote del Parque de la Alquería: <b>+${$8(X)}</b> para ${U0(J.name)}`)}else V8("PARQUE",`<b>${U0(J.name)}</b> descansa en el Parque de la Alquería.`);p8(Q);return}if($.type==="festivity"){J.money+=$.bonus,Y7(),R0.spawnCoinFountain(35,16),R0.spawnMoneyTransfer(new w(0,0.5,0),R0.getTileWorldPos(35),6,16007006),k9("Romería de Valme",`+${$.bonus} €`,`¡Fiesta nazarena para ${J.name}!`,"#db2777"),u8(35,`+${$.bonus} €`,"gain"),V8("VALME",`<b>${U0(J.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${$8($.bonus)}</b>.`),e8(`Romería de Valme: <b>+${$8($.bonus)}</b> para ${U0(J.name)}`),p8(Q);return}if($.type==="tax"){V8("TASA",`<b>${U0(J.name)}</b> paga <b>${$8($.amount)}</b> por ${$.name}.`),a6(J,$.amount,null,$.name,()=>p8(Q));return}if($.type==="chance"||$.type==="chest"){mF(J,$.type,Q);return}let K=g.props[$.id];if(K.owner===null)if(J.isBot)dF(J,$,Q);else uF(J,$,Q);else if(K.owner===J.id)V8("PROPIA",`<b>${U0(J.name)}</b> pasa por su propiedad (${$.name}).`),p8(Q);else if(K.mortgaged)V8("HIPOT.",`${$.name} está hipotecada. <b>${U0(J.name)}</b> no paga alquiler.`),p8(Q);else{let X=g.players[K.owner],W=wU($,Z),U=$.type==="station"?` (${XX(X.id)}/3 estaciones)`:"";V8("ALQUILER",`<b>${U0(J.name)}</b> paga <b>${$8(W)}</b> a <b>${U0(X.name)}</b> por ${$.name}${U}.`),e8(`Alquiler en ${$.name}: <b>${$8(W)}</b> para ${U0(X.name)}`),a6(J,W,X.id,`Alquiler de ${$.name}`,()=>p8(Q))}}function MU(J,Q,$){let Z=R0.getPlayerWorldPos(J.id),K=$!==null?R0.getPlayerWorldPos($):g.freeParkingPot?R0.getTileWorldPos(20):new w(0,0.5,0);if(R0.spawnMoneyTransfer(Z,K,Math.min(10,Math.max(4,Math.ceil(Q/45))),2278750),u8(J.pos,`-${Q} €`,"loss"),$!==null)u8(g.players[$].pos,`+${Q} €`,"gain")}function a6(J,Q,$,Z,K){if(J.money>=Q){if(J.money-=Q,$X(),MU(J,Q,$),$!==null)g.players[$].money+=Q;else if(g.freeParkingPot)g.pot+=Q;if(R8(),K)K();return}if(J.isBot){if(cF(J,Q),J.money>=Q){if(J.money-=Q,MU(J,Q,$),$!==null)g.players[$].money+=Q;else if(g.freeParkingPot)g.pot+=Q;if(R8(),K)K()}else if(SU(J,$),R8(),jU(),g.phase!=="GAME_OVER"&&K)K()}else g.phase="DEBT",g.pendingDebt={amount:Q,creditorId:$,reason:Z,onResolved:K},e8(`Faltan ${$8(Q-J.money)} para pagar <b>${U0(Z)}</b>.`),R8()}function hF(){if(!g||g.phase!=="DEBT"||!g.pendingDebt)return;let J=C8(),Q=g.pendingDebt;if(J.money<Q.amount)return;if(J.money-=Q.amount,$X(),Q.creditorId!==null)g.players[Q.creditorId].money+=Q.amount;else if(g.freeParkingPot)g.pot+=Q.amount;let $=Q.onResolved;if(g.pendingDebt=null,V8("PAGO",`<b>${U0(J.name)}</b> salda su deuda de ${$8(Q.amount)}.`),R8(),$)$()}function xF(){if(!g||g.phase!=="DEBT"||!g.pendingDebt)return;let J=C8(),Q=g.pendingDebt.creditorId;if(g.pendingDebt=null,SU(J,Q),R8(),!jU())P$()}function SU(J,Q){J.bankrupt=!0;let $=Math.max(0,J.money);if(J.money=0,Q!==null&&!g.players[Q].bankrupt){let Z=g.players[Q];Z.money+=$,Z.jailCards+=J.jailCards,M9(J.id).forEach((K)=>{g.props[K].owner=Q,g.props[K].houses=0}),V8("KO",`<b>${U0(J.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${U0(Z.name)}</b>.`)}else M9(J.id).forEach((Z)=>{g.props[Z]={owner:null,houses:0,mortgaged:!1}}),V8("KO",`<b>${U0(J.name)}</b> cae en <b>bancarrota</b>.`);J.jailCards=0}function jU(){let J=g.players.filter((Q)=>!Q.bankrupt);if(J.length===1){g.phase="GAME_OVER";let Q=J[0];return Y7(),R0.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
        <h2 class="mp-modal-title">${G8.trophy} <span>¡Victoria Nazarena!</span></h2>
      </div>
      <div class="mp-victory-box">
        <div class="mp-victory-crown" style="background:${Q.color}">
          ${x7(Q.tokenId)}
        </div>
        <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">
          ${U0(Q.name)} domina Dos Hermanas
        </div>
        <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">
          Termina con <b style="color:#fde047;">${$8(Q.money)}</b> y <b style="color:#ffffff;">${M9(Q.id).length} propiedades</b> en ${g.turnNumber} rondas.
        </div>
        <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">
          Jugar otra partida
        </button>
      </div>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function gF(){let J=C8();if(!J.inJail||J.money<50||g.phase!=="PRE_ROLL")return;if(J.money-=50,g.freeParkingPot)g.pot+=50;J.inJail=!1,J.jailTurns=0;let Q=g.players.some(($)=>!$.bankrupt&&$.inJail);g7(),R0.triggerJailEscape(Q),R0.spawnMoneyTransfer(R0.getTileWorldPos(10),g.freeParkingPot?R0.getTileWorldPos(20):new w(0,0.5,0),5,2278750),k9("IES Gonzalo Nazareno","¡LIBRE!",`${J.name} paga 50 € de fianza`,J.color),u8(10,"¡LIBRE!","gain"),V8("IES",`<b>${U0(J.name)}</b> paga 50 € y sale del <b>IES Gonzalo Nazareno</b>.`),e8("Saliste del Gonzalo Nazareno. ¡Tira los dados!"),R8()}function pF(){let J=C8();if(!J.inJail||J.jailCards<=0||g.phase!=="PRE_ROLL")return;J.jailCards--,J.inJail=!1,J.jailTurns=0;let Q=g.players.some(($)=>!$.bankrupt&&$.inJail);g7(),R0.triggerJailEscape(Q),k9("IES Gonzalo Nazareno","¡JUSTIFICANTE ACEPTADO!",`${J.name} sale gratis de Jefatura`,J.color),u8(10,"¡LIBRE!","gain"),V8("IES",`<b>${U0(J.name)}</b> presenta su justificante y sale del <b>IES Gonzalo Nazareno</b>.`),e8("Justificante aceptado. ¡Tira los dados!"),R8()}function mF(J,Q,$){let Z=Q==="chance";if((Z?g.chanceDeck:g.chestDeck).length===0)if(Z)g.chanceDeck=L$([...dK]);else g.chestDeck=L$([...lK]);let X=(Z?g.chanceDeck:g.chestDeck).shift(),W=()=>{switch(document.getElementById("card-modal").classList.add("hidden"),V8(Z?"SUERTE":"CAJA",`<b>${U0(J.name)}</b>: ${X.text}`),X.action){case"gain":J.money+=X.amount,Y7(),R0.spawnMoneyTransfer(new w(0,0.5,0),R0.getPlayerWorldPos(J.id),6,2278750),u8(J.pos,`+${X.amount} €`,"gain"),R8(),p8($);break;case"pay":a6(J,X.amount,null,Z?"Suerte":"Caja Nazarena",()=>p8($));break;case"jail":UX(J),p8(!1);break;case"jailCard":J.jailCards++,g7(),u8(J.pos,"+Justificante","gain"),R8(),p8($);break;case"moveTo":bF(J,X.target,!0,$);break;case"moveBack":J.pos=(J.pos-X.steps+40)%40,R0.animateTokenStep(J.id,J.pos,!1,0,()=>{R8(),YX(J,$)});break;case"repairs":{let U=0;if(M9(J.id).forEach((Y)=>{let q=g.props[Y].houses;if(q===5)U+=X.hotel;else if(q>0)U+=q*X.house}),U>0)a6(J,U,null,"Reformas",()=>p8($));else p8($);break}case"payEach":{let U=g.players.filter((q)=>!q.bankrupt&&q.id!==J.id),Y=U.length*X.amount;a6(J,Y,null,"Ronda de tapas",()=>{if(!J.bankrupt){if(g.freeParkingPot)g.pot=Math.max(0,g.pot-Y);U.forEach((q)=>{q.money+=X.amount,R0.spawnMoneyTransfer(R0.getPlayerWorldPos(J.id),R0.getPlayerWorldPos(q.id),3,2278750)}),R8()}p8($)});break}case"collectEach":{let U=g.players.filter((q)=>!q.bankrupt&&q.id!==J.id),Y=0;U.forEach((q)=>{let H=Math.min(q.money,X.amount);if(q.money-=H,Y+=H,H>0)R0.spawnMoneyTransfer(R0.getPlayerWorldPos(q.id),R0.getPlayerWorldPos(J.id),3,2278750)}),J.money+=Y,Y7(),u8(J.pos,`+${Y} €`,"gain"),R8(),p8($);break}}};_F(),R0.triggerCardDraw3D(Z,()=>{if(J.isBot)e8(`${Z?"Suerte":"Caja Nazarena"}: ${X.text}`),k9(Z?"Suerte":"Caja Nazarena",J.name,X.text,Z?"#ea580c":"#ca8a04"),setTimeout(W,1100);else document.getElementById("card-content").innerHTML=`
        <div class="mp-event-card ${Z?"chance":"chest"}">
          <div class="mp-event-card-inner">
            <div class="mp-event-emblem">${Z?G8.question:G8.chest}</div>
            <div class="mp-event-kicker">${Z?"Suerte":"Caja Nazarena"}</div>
            <div class="mp-event-text">${U0(X.text)}</div>
            <button id="card-ok-btn" class="mp-btn ${Z?"mp-btn-ivory":"mp-btn-green"}" style="width:100%;">Continuar</button>
          </div>
        </div>
      `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=W})}function vU(J,Q,$){let Z=d9[J.group],K=Q?Q.houses:0,X=Q?Q.mortgaged:!1,W=$&&J.type==="property"&&z$($.id,J.group)&&!KX(J.group),U=$&&J.type==="station"?XX($.id):0,Y=$&&J.type==="utility"?WX($.id):0,q="",H="";if(J.type==="station")q=`
      <div style="font-size:11px;font-weight:800;text-align:center;color:#312e81;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.04em;">
        Red Nocturna · Privé · La B3 · Club Kristal
      </div>
      <div class="mp-deed-row ${U===1?"highlight":""}"><span>Alquiler (1 estación)</span><b>50 €</b></div>
      <div class="mp-deed-row ${U===2?"highlight":""}"><span>Con 2 estaciones</span><b>100 €</b></div>
      <div class="mp-deed-row ${U===3?"highlight":""}"><span>Con las 3 estaciones</span><b>200 €</b></div>
    `,H=`<span>Valor escritura: ${$8(J.price)}</span><span>Hipoteca: ${$8(J.price/2)}</span>`;else if(J.type==="utility")q=`
      <div class="mp-deed-row ${Y===1?"highlight":""}"><span>Si posees 1 servicio</span><b>4 × dados</b></div>
      <div class="mp-deed-row ${Y===2?"highlight":""}"><span>Si posees Luz y Agua</span><b>10 × dados</b></div>
    `,H=`<span>Valor escritura: ${$8(J.price)}</span><span>Hipoteca: ${$8(J.price/2)}</span>`;else q=`
      <div class="mp-deed-row ${$&&K===0&&!W?"highlight":""}"><span>Alquiler base</span><b>${J.rents[0]} €</b></div>
      <div class="mp-deed-row ${$&&K===0&&W?"highlight":""}"><span>Con grupo completo</span><b>${J.rents[0]*2} €</b></div>
      <div class="mp-deed-row ${K===1?"highlight":""}"><span>Con 1 casa</span><b>${J.rents[1]} €</b></div>
      <div class="mp-deed-row ${K===2?"highlight":""}"><span>Con 2 casas</span><b>${J.rents[2]} €</b></div>
      <div class="mp-deed-row ${K===3?"highlight":""}"><span>Con 3 casas</span><b>${J.rents[3]} €</b></div>
      <div class="mp-deed-row ${K===4?"highlight":""}"><span>Con 4 casas</span><b>${J.rents[4]} €</b></div>
      <div class="mp-deed-row ${K===5?"highlight":""}"><span>Con HOTEL</span><b>${J.rents[5]} €</b></div>
    `,H=`<span>Casa / Hotel: ${$8(J.houseCost)}</span><span>Hipoteca: ${$8(J.price/2)}</span>`;let N=$!==void 0?`
    <div class="mp-deed-owner-row">
      <span style="color:#5a6878;">Propietario</span>
      <span style="display:inline-flex;align-items:center;gap:6px;">
        ${$?`<span style="width:10px;height:10px;border-radius:99px;background:${$.color};display:inline-block;"></span><b>${U0($.name)}</b>`:'<b style="color:#169847;">Disponible en Banca</b>'}
        ${X?'<span class="mp-mort-stamp">Hipotecada</span>':""}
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
          <div class="mp-deed-table">${q}</div>
          <hr class="mp-deed-divider" />
          <div class="mp-deed-foot-meta">${H}</div>
        </div>
      </div>
    </div>
  `}function uF(J,Q,$){let Z=J.money>=Q.price,K=J.money-Q.price;document.getElementById("decision-content").innerHTML=`
    ${vU(Q,null,null)}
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
  `;let X=document.getElementById("decision-modal");X.classList.remove("hidden"),document.getElementById("btn-confirm-buy").onclick=()=>{J.money-=Q.price,g.props[Q.id].owner=J.id,Y7(),R0.celebratePurchase(Q.id,J.hex),R0.spawnMoneyTransfer(R0.getTileWorldPos(Q.id),new w(0,0.5,0),5,2278750),u8(Q.id,`-${Q.price} €`,"loss"),V8("COMPRA",`<b>${U0(J.name)}</b> compra <b>${Q.name}</b> por <b>${$8(Q.price)}</b>.`),X.classList.add("hidden"),R8(),IU(J,Q),p8($)},document.getElementById("btn-decline-buy").onclick=()=>{V8("PASAR",`<b>${U0(J.name)}</b> decide no comprar ${Q.name}.`),X.classList.add("hidden"),p8($)}}function P$(){if(!g||g.phase==="GAME_OVER")return;let J=(g.turnIndex+1)%g.players.length,Q=0;while(g.players[J].bankrupt&&Q<g.players.length)J=(J+1)%g.players.length,Q++;if(J<=g.turnIndex)g.turnNumber++;g.turnIndex=J,g.doublesCount=0,g.phase="PRE_ROLL";let $=C8();if(e8(`Turno de <b>${U0($.name)}</b>`),R0.cameraMode==="auto")R0.focusCameraOnTile($.pos);if(R8(),$.isBot&&!$.bankrupt)setTimeout(()=>qX(),750)}function QX(){let J=C8();if(!J.isBot||J.bankrupt||g.phase==="GAME_OVER")return;setTimeout(()=>{fU(J),R8(),setTimeout(()=>P$(),650)},650)}function qX(){if(!g||g.phase!=="PRE_ROLL")return;let J=C8();if(!J.isBot||J.bankrupt)return;if(J.inJail){if(J.jailCards>0){J.jailCards--,J.inJail=!1,J.jailTurns=0;let Q=g.players.some(($)=>!$.bankrupt&&$.inJail);g7(),R0.triggerJailEscape(Q),k9("IES Gonzalo Nazareno","¡JUSTIFICANTE!",`${J.name} sale gratis de Jefatura`,J.color),V8("IES",`<b>${U0(J.name)}</b> usa justificante en el Gonzalo Nazareno.`)}else if(J.money>=320&&J.jailTurns>=1){if(J.money-=50,g.freeParkingPot)g.pot+=50;J.inJail=!1,J.jailTurns=0;let Q=g.players.some(($)=>!$.bankrupt&&$.inJail);g7(),R0.triggerJailEscape(Q),k9("IES Gonzalo Nazareno","FIANZA PAGADA",`${J.name} paga 50 € y sale`,J.color),V8("IES",`<b>${U0(J.name)}</b> paga 50 € y sale del Gonzalo Nazareno.`)}}lF(J),fU(J),TU()}function dF(J,Q,$){let Z=J.money>=Q.price+(Q.type==="station"?40:120);setTimeout(()=>{if(Z)J.money-=Q.price,g.props[Q.id].owner=J.id,Y7(),R0.celebratePurchase(Q.id,J.hex),R0.spawnMoneyTransfer(R0.getTileWorldPos(Q.id),new w(0,0.5,0),5,2278750),u8(Q.id,`-${Q.price} €`,"loss"),V8("COMPRA",`<b>${U0(J.name)}</b> compra <b>${Q.name}</b> por <b>${$8(Q.price)}</b>.`),IU(J,Q);else V8("PASAR",`<b>${U0(J.name)}</b> pasa de comprar ${Q.name}.`);R8(),p8($)},550)}function fU(J){let Q=!0;while(Q){Q=!1;for(let $ of F8)if($.type==="property"&&M$(J.id,$.id)&&J.money-$.houseCost>=220){J.money-=$.houseCost,g.props[$.id].houses++,_U(),R0.spawnShockwave(R0.getTileWorldPos($.id),g.props[$.id].houses===5?14427686:2278750,2.2),u8($.id,g.props[$.id].houses===5?"¡HOTEL!":"+CASA","info"),V8("OBRA",`<b>${U0(J.name)}</b> construye en <b>${$.name}</b>.`),Q=!0;break}}}function lF(J){for(let Q of M9(J.id)){let $=g.props[Q],Z=Math.ceil(F8[Q].price/2*1.1);if($.mortgaged&&J.money-Z>=260)J.money-=Z,$.mortgaged=!1,V8("BANCA",`<b>${U0(J.name)}</b> deshipoteca <b>${F8[Q].name}</b>.`)}}function cF(J,Q){let $=!0;while(J.money<Q&&$){$=!1;for(let Z of M9(J.id))if(B$(J.id,Z)){if(g.props[Z].houses--,J.money+=Math.floor(F8[Z].houseCost/2),$=!0,J.money>=Q)break}}for(let Z of M9(J.id)){if(J.money>=Q)break;if(A$(J.id,Z))g.props[Z].mortgaged=!0,J.money+=Math.floor(F8[Z].price/2)}}function nF(J){let Q=C8();if(!M$(Q.id,J))return;let $=F8[J];Q.money-=$.houseCost,g.props[J].houses++,_U(),R0.spawnShockwave(R0.getTileWorldPos(J),g.props[J].houses===5?14427686:2278750,2.3),u8(J,g.props[J].houses===5?"¡HOTEL!":"+CASA","info"),V8("OBRA",`<b>${U0(Q.name)}</b> construye en <b>${$.name}</b> (-${$8($.houseCost)}).`),R8()}function sF(J){let Q=C8();if(!B$(Q.id,J))return;let $=F8[J];g.props[J].houses--,Q.money+=Math.floor($.houseCost/2),Y7(),R8()}function iF(J){let Q=C8();if(!A$(Q.id,J))return;g.props[J].mortgaged=!0,Q.money+=Math.floor(F8[J].price/2),Y7(),R8()}function oF(J){let Q=C8(),$=g.props[J],Z=Math.ceil(F8[J].price/2*1.1);if(!$||$.owner!==Q.id||!$.mortgaged||Q.money<Z)return;Q.money-=Z,$.mortgaged=!1,$X(),R8()}function yU(J){if(!g)return;let Q=F8[J],$=document.getElementById("tile-modal-content");if(Q.type==="property"||Q.type==="station"||Q.type==="utility"){let Z=g.props[Q.id],K=Z.owner!==null?g.players[Z.owner]:null,X=C8(),W=K&&K.id===X.id&&!X.isBot,U="";if(W){let Y=M$(X.id,Q.id),q=B$(X.id,Q.id),H=A$(X.id,Q.id),N=Math.ceil(Q.price/2*1.1),G=Z.mortgaged&&X.money>=N;U=`
        <div class="mp-prop-actions">
          ${Q.type==="property"?`
            <button onclick="window.app.buildHouse(${Q.id}); window.app.inspect(${Q.id});" ${Y?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${G8.plus} Casa (${Q.houseCost} €)</button>
            <button onclick="window.app.sellHouse(${Q.id}); window.app.inspect(${Q.id});" ${q?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${G8.minus} Vender</button>
          `:""}
          ${!Z.mortgaged?`
            <button onclick="window.app.mortgage(${Q.id}); window.app.inspect(${Q.id});" ${H?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+${Q.price/2} €)</button>
          `:`
            <button onclick="window.app.unmortgage(${Q.id}); window.app.inspect(${Q.id});" ${G?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-${N} €)</button>
          `}
        </div>
      `}$.innerHTML=`
      ${vU(Q,Z,K)}
      <div class="mp-buy-tray">
        ${U}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
      </div>
    `}else{let Z={go:"Plaza de la Constitución (Ayuntamiento). Cobra 200 € cada vez que pases o caigas aquí.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura: sal sacando dobles, pagando 50 € o con un justificante.",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos y multas.",gojail:"Te mandan directo a Jefatura del IES Gonzalo Nazareno sin cobrar la Salida.",chance:"Roba una carta de Suerte nazarena.",chest:"Roba una carta de Caja Nazarena.",tax:`Impuesto municipal de Dos Hermanas: ${$8(Q.amount)}.`,festivity:`¡Romería de Valme! Cobras +${$8(Q.bonus)} de celebración.`},K={go:G8.bank,jail:G8.jail,parking:G8.park,gojail:G8.warning,chance:G8.question,chest:G8.chest,tax:G8.bank,festivity:G8.star}[Q.type]||G8.star;$.innerHTML=`
      <div class="mp-modal-shell">
        <div class="mp-modal-head">
          <h3 class="mp-modal-title">${K} <span>${U0(Q.name)}</span></h3>
        </div>
        <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
          <p style="margin:0;font-size:13px;font-weight:600;line-height:1.5;color:#f1f5f9;">${Z[Q.type]||""}</p>
          <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
        </div>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function aF(){if(!g)return;if(C8().isBot)return;bU(),document.getElementById("props-modal").classList.remove("hidden")}function bU(){let J=C8(),Q=M9(J.id),$=document.getElementById("props-modal-body"),Z=`
    <div class="mp-props-bar">
      <div style="display:flex;align-items:center;gap:9px;">
        <div class="mp-token-medallion" style="background:${J.color};width:30px;height:30px;">${x7(J.tokenId)}</div>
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
    `;return}let K=ZX.map((X)=>{let W=Q.filter((N)=>F8[N].group===X);if(!W.length)return"";let U=q7(X),Y=d9[X],q=W.length===U.length&&X!=="utility"&&X!=="station",H=W.map((N)=>{let G=F8[N],D=g.props[N],V=M$(J.id,N),M=B$(J.id,N),k=A$(J.id,N),E=Math.ceil(G.price/2*1.1),P=D.mortgaged&&J.money>=E,B=G.type==="utility"?`${WX(J.id)>=2?10:4} × dados`:$8(wU(G,7)),A=D.houses===5?`<span class="mp-hotel-chip" title="Hotel">${G8.hotel}</span>`:D.houses>0?Array(D.houses).fill(`<span class="mp-house-chip" title="Casa">${G8.house}</span>`).join(""):"";return`
        <div class="mp-prop-card ${D.mortgaged?"is-mortgaged":""}">
          <div class="mp-prop-card-top" style="background:${Y.bg};color:${Y.text};">
            <span class="mp-prop-card-name">${U0(G.name)}</span>
            <span class="mp-houses-pips">${A}</span>
          </div>
          <div class="mp-prop-card-body">
            <div class="mp-prop-rent-line">
              <span>${D.mortgaged?'<span class="mp-mort-stamp">Hipotecada</span>':"Alquiler actual"}</span>
              <b>${D.mortgaged?"0 €":B}</b>
            </div>
            <div class="mp-prop-actions">
              ${G.type==="property"?`
                <button onclick="window.app.buildHouse(${N}); window.app.renderProps();" ${V?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${G8.plus} Casa (${G.houseCost}€)</button>
                <button onclick="window.app.sellHouse(${N}); window.app.renderProps();" ${M?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${G8.minus} Vender</button>
              `:""}
              ${!D.mortgaged?`
                <button onclick="window.app.mortgage(${N}); window.app.renderProps();" ${k?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+${G.price/2} €)</button>
              `:`
                <button onclick="window.app.unmortgage(${N}); window.app.renderProps();" ${P?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-${E} €)</button>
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
        <div class="mp-props-grid">${H}</div>
      </div>
    `}).join("");$.innerHTML=`${Z}<div class="mp-props-body mp-scroll">${K}</div>`}function BU(J){return M9(J).filter((Q)=>{let $=F8[Q];return $.type!=="property"||!q7($.group).some((Z)=>g.props[Z.id].houses>0)})}function rF(J=null){if(!g)return;let Q=C8();if(Q.isBot||g.phase==="MOVING"||g.phase==="GAME_OVER")return;let $=g.players.filter((K)=>!K.bankrupt&&K.id!==Q.id);if(!$.length)return;let Z=$.find((K)=>K.id===J)||$[0];hU(Z.id),M7(),document.getElementById("trade-modal").classList.remove("hidden")}function hU(J){w0={partnerId:J,offMoney:0,reqMoney:0,offProps:new Set,reqProps:new Set,offJail:!1,reqJail:!1,confirmMode:!1,error:""}}function xU(){let J=(Z)=>[...Z].reduce((K,X)=>K+(g.props[X].mortgaged?Math.round(F8[X].price*0.6):Math.round(F8[X].price*1.1)),0),Q=w0.offMoney+J(w0.offProps)+(w0.offJail?50:0),$=w0.reqMoney+J(w0.reqProps)+(w0.reqJail?50:0);return{offTotal:Q,reqTotal:$}}function AU(J,Q,$,Z,K,X){let W=J==="off",U=X.length?X.map((q)=>{let H=F8[q],N=g.props[q],G=d9[H.group],D=Z.has(q);return`
          <button type="button" onclick="window.app.tradeToggleProp('${J}', ${q})" class="mp-mini-deed ${D?"selected":""}">
            <div class="mp-mini-deed-bar" style="background:${G.bg};color:${G.text};">
              <span>${H.type==="station"?"VIP":H.type==="utility"?"SERV.":G.name.slice(0,6)}</span>
            </div>
            <div class="mp-mini-deed-check">${G8.check}</div>
            <div class="mp-mini-deed-body">
              <div class="mp-mini-deed-name">${U0(H.name)}</div>
              <div class="mp-mini-deed-price">
                <span>${$8(H.price)}</span>
                ${N.mortgaged?'<span class="mp-mort-stamp">Hip.</span>':""}
              </div>
            </div>
          </button>
        `}).join(""):'<div style="grid-column:1/-1;padding:18px 8px;text-align:center;font-size:11.5px;font-weight:700;color:#8c9aab;">Sin escrituras negociables</div>',Y=Q.jailCards>0?`
    <button type="button" onclick="window.app.tradeToggleJail('${J}')" class="mp-jail-toggle ${K?"selected":""}">
      <span style="display:inline-flex;align-items:center;gap:6px;">${G8.ticket} Justificante IES Gonzalo Nazareno</span>
      <span>${K?"Incluido":"Añadir"}</span>
    </button>
  `:"";return`
    <div class="mp-trade-side">
      <div class="mp-trade-side-head" style="background:${Q.color}">
        <div>
          <div class="mp-trade-side-title">${W?"Tú ofreces":"Pides a"}</div>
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
        ${Y}
        <div>
          <div class="mp-section-label" style="margin-bottom:6px;">Escrituras (${Z.size} selec.)</div>
          <div class="mp-trade-deeds-grid mp-scroll">${U}</div>
        </div>
      </div>
    </div>
  `}function M7(){if(!w0)return;let J=C8(),Q=g.players.filter((G)=>!G.bankrupt&&G.id!==J.id),$=g.players[w0.partnerId]||Q[0];w0.partnerId=$.id;let Z=document.getElementById("trade-modal-body");if(w0.confirmMode){let G=[...w0.offProps].map((V)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${d9[F8[V].group].bg};"></span>${U0(F8[V].name)}</span>`).join(""),D=[...w0.reqProps].map((V)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${d9[F8[V].group].bg};"></span>${U0(F8[V].name)}</span>`).join("");Z.innerHTML=`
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
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${$8(w0.offMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${G||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${w0.offJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
          </div>
          <div class="mp-rules-box">
            <div class="mp-section-label">${U0($.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${$8(w0.reqMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${D||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${w0.reqJail?'<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ 1 Justificante IES Gonzalo Nazareno</div>':""}
          </div>
        </div>
      </div>
      <div class="mp-trade-footer">
        <button type="button" onclick="window.app.tradeBack()" class="mp-btn mp-btn-ivory">Modificar oferta</button>
        <div style="display:flex;gap:8px;">
          <button type="button" onclick="document.getElementById('trade-modal').classList.add('hidden')" class="mp-btn mp-btn-danger">Rechazar</button>
          <button type="button" onclick="window.app.commitTrade()" class="mp-btn mp-btn-green">${G8.check} Aceptar trato</button>
        </div>
      </div>
    `;return}let K=BU(J.id),X=BU($.id),{offTotal:W,reqTotal:U}=xU(),Y=w0.offMoney>0||w0.reqMoney>0||w0.offProps.size>0||w0.reqProps.size>0||w0.offJail||w0.reqJail,q="neutral",H="Añade efectivo o escrituras";if(Y)if($.isBot)if(U===0&&W>0)q="good",H=`${U0($.name)} acepta el trato`;else if(W>=U*0.95)q="good",H=`Trato justo · ${U0($.name)} aceptará`;else if(W>=U*0.78)q="warn",H="Un poco corto · Añade algo más";else q="bad",H=`${U0($.name)} lo rechazará`;else q="good",H=`Listo para enviar a ${U0($.name)}`;let N=Q.map((G)=>`
    <button type="button" onclick="window.app.tradeSelectPartner(${G.id})" class="mp-partner-tab ${G.id===$.id?"active":""}">
      <div class="mp-token-medallion" style="background:${G.color}">${x7(G.tokenId)}</div>
      <div class="mp-partner-tab-info">
        <div class="mp-partner-tab-name">${U0(G.name)}</div>
        <div class="mp-partner-tab-sub">${$8(G.money)} · ${M9(G.id).length} prop.</div>
      </div>
    </button>
  `).join("");Z.innerHTML=`
    <div class="mp-trade-partners mp-scroll">
      <span class="mp-trade-partner-label">Negociar con</span>
      ${N}
    </div>

    <div class="mp-trade-grid mp-scroll">
      ${AU("off",J,w0.offMoney,w0.offProps,w0.offJail,K)}

      <div class="mp-trade-center">
        <div class="mp-trade-arrows">${G8.trade}</div>
        <div class="mp-trade-val-card">
          <div class="mp-trade-val-row"><span>Ofreces</span><b>${$8(W)}</b></div>
          <div class="mp-trade-val-row"><span>Pides</span><b>${$8(U)}</b></div>
          <div class="mp-trade-mood ${q}">${H}</div>
        </div>
      </div>

      ${AU("req",$,w0.reqMoney,w0.reqProps,w0.reqJail,X)}
    </div>

    <div class="mp-trade-footer">
      <div class="mp-trade-error">${U0(w0.error||"")}</div>
      <div style="display:flex;gap:8px;margin-left:auto;">
        <button type="button" onclick="document.getElementById('trade-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory">Cancelar</button>
        <button type="button" onclick="window.app.proposeTrade()" ${Y?"":"disabled"} class="mp-btn mp-btn-green">${G8.trade} Proponer trato</button>
      </div>
    </div>
  `}function tF(){if(!w0)return;let J=C8(),Q=g.players[w0.partnerId],{offTotal:$,reqTotal:Z}=xU();if($===0&&Z===0){w0.error="Selecciona dinero o alguna escritura para negociar.",M7();return}if(Q.isBot){if($<Z*0.95){w0.error=`${Q.name} rechaza el trato: considera que pierde valor.`,M7();return}gU()}else w0.error="",w0.confirmMode=!0,M7()}function gU(){if(!w0)return;let J=C8(),Q=g.players[w0.partnerId],$=Math.max(0,Math.min(J.money,w0.offMoney)),Z=Math.max(0,Math.min(Q.money,w0.reqMoney));J.money=J.money-$+Z,Q.money=Q.money+$-Z;let K=[...w0.offProps,...w0.reqProps];if(w0.offProps.forEach((X)=>{g.props[X].owner=Q.id}),w0.reqProps.forEach((X)=>{g.props[X].owner=J.id}),w0.offJail&&J.jailCards>0)J.jailCards--,Q.jailCards++;if(w0.reqJail&&Q.jailCards>0)Q.jailCards--,J.jailCards++;if(g7(),$>0)R0.spawnMoneyTransfer(R0.getPlayerWorldPos(J.id),R0.getPlayerWorldPos(Q.id),7,2278750);if(Z>0)R0.spawnMoneyTransfer(R0.getPlayerWorldPos(Q.id),R0.getPlayerWorldPos(J.id),7,2278750);K.forEach((X,W)=>R0.bounceTile(X,W*0.1)),k9("Negociación","¡TRATO CERRADO!",`${J.name} y ${Q.name} sellan el acuerdo`,J.color),V8("TRATO",`Acuerdo cerrado entre <b>${U0(J.name)}</b> y <b>${U0(Q.name)}</b>.`),e8(`Trato cerrado entre <b>${U0(J.name)}</b> y <b>${U0(Q.name)}</b>`),document.getElementById("trade-modal").classList.add("hidden"),w0=null,R8()}function o6(){[2,3,4].forEach(($)=>{let Z=document.getElementById(`cnt-${$}`);if(Z)Z.classList.toggle("active",z9.count===$)}),[1000,1500,2000].forEach(($)=>{let Z=document.getElementById(`money-${$}`);if(Z)Z.classList.toggle("active",z9.startMoney===$)});let J=document.getElementById("setup-close-btn");if(J)J.classList.toggle("hidden",!g);let Q=document.getElementById("setup-players");Q.innerHTML="";for(let $=0;$<z9.count;$++){let Z=z9.players[$],K=document.createElement("div");K.className="mp-lobby-slot";let X=h7.map((W,U)=>`
      <button type="button" onclick="window.app.setToken(${$}, ${U})"
        class="mp-token-opt ${Z.tokenIdx===U?"active":""}"
        style="background:${W.color}" title="${U0(W.label)}">
        ${x7(W.id)}
      </button>
    `).join("");K.innerHTML=`
      <div class="mp-lobby-slot-top">
        <input type="text" value="${U0(Z.name)}" oninput="window.app.setName(${$}, this.value)"
          placeholder="Jugador ${$+1}" class="mp-lobby-name" />
        <button type="button" onclick="window.app.toggleBot(${$})" class="mp-role-pill ${Z.isBot?"":"human"}">
          ${Z.isBot?"CPU":"Humano"}
        </button>
      </div>
      <div class="mp-token-picker">${X}</div>
    `,Q.appendChild(K)}}function eF(){eK={};let J=document.getElementById("opt-free-parking").checked;if(g=wF(z9.players.slice(0,z9.count),z9.startMoney,J),R0&&R0.jailCage)R0.jailCage.visible=!1,R0.jailAnim=null,R0.jailSirenTimer=0;V8("INICIO","Arranca <b>Monopoly Dos Hermanas 3D</b>. Estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),document.getElementById("setup-modal").classList.add("hidden"),document.getElementById("victory-modal").classList.add("hidden");let Q=C8();if(e8(`Turno de <b>${U0(Q.name)}</b> — Arrastra para rotar el tablero 3D`),R8(),R0.setCameraPreset("overview",0),["auto","overview","street"].forEach(($)=>{let Z=document.getElementById(`cam-${$}`);if(Z)Z.classList.toggle("active",$==="overview")}),Q.isBot)setTimeout(()=>qX(),800)}var PU={day:{label:"Tarde",dot:"#38bdf8"},sunset:{label:"Atardecer",dot:"#fb923c"},night:{label:"Noche",dot:"#1e3a8a"},galaxy:{label:"Galaxia",dot:"#7c3aed"}};function JE(J){R0.setTheme(J);let Q=PU[J]||PU.day,$=document.getElementById("theme-btn-label"),Z=document.getElementById("theme-dot");if($)$.textContent=Q.label;if(Z)Z.style.background=Q.dot;["day","sunset","night","galaxy"].forEach((X)=>{let W=X===J,U=document.getElementById(`th-${X}`);if(U)U.classList.toggle("active",W);let Y=document.getElementById(`setup-th-${X}`);if(Y)Y.classList.toggle("active",W)});let K=document.getElementById("theme-popover");if(K)K.classList.add("hidden")}function QE(){let J=document.getElementById("theme-popover");if(J)J.classList.toggle("hidden")}function $E(J){let Q=g?C8().pos:0;R0.setCameraPreset(J,Q),["auto","overview","street"].forEach(($)=>{let Z=document.getElementById(`cam-${$}`);if(Z)Z.classList.toggle("active",$===J)})}function pU(J){let Q=J!=="log",$=document.getElementById("ov-pane-players"),Z=document.getElementById("ov-pane-log"),K=document.getElementById("ov-tab-players"),X=document.getElementById("ov-tab-log");if($)$.classList.toggle("hidden",!Q);if(Z)Z.classList.toggle("hidden",Q);if(K)K.classList.toggle("active",Q);if(X)X.classList.toggle("active",!Q)}function ZE(J){if(V$=typeof J==="boolean"?J:!V$,V$)pU("players");document.getElementById("mobile-drawer").classList.toggle("hidden",!V$)}function KE(){R$=!R$,document.getElementById("history-drawer").classList.toggle("hidden",!R$),document.getElementById("btn-history").classList.toggle("active",R$)}function mU(){let J=document.getElementById("btn-sound");if(J)J.innerHTML=O$?G8.soundOn:G8.soundOff}document.addEventListener("click",(J)=>{let Q=document.querySelector(".mp-theme-wrap"),$=document.getElementById("theme-popover");if(Q&&$&&!Q.contains(J.target))$.classList.add("hidden")});window.app={roll:fF,endTurn:P$,payJailFine:gF,useJailCard:pF,retryPayDebt:hF,bankruptcy:xF,openProps:aF,renderProps:bU,openTrade:rF,tradeSelectPartner:(J)=>{hU(J),M7()},tradeSetMoney:(J,Q)=>{if(!w0)return;let $=J==="off"?C8():g.players[w0.partnerId],Z=Math.max(0,Math.min($.money,Math.round(Q||0)));if(J==="off")w0.offMoney=Z;else w0.reqMoney=Z;w0.error="",M7()},tradeAddMoney:(J,Q)=>{if(!w0)return;let $=J==="off"?w0.offMoney:w0.reqMoney;window.app.tradeSetMoney(J,$+Q)},tradeToggleProp:(J,Q)=>{if(!w0)return;let $=J==="off"?w0.offProps:w0.reqProps;if($.has(Q))$.delete(Q);else $.add(Q);w0.error="",M7()},tradeToggleJail:(J)=>{if(!w0)return;if(J==="off")w0.offJail=!w0.offJail;else w0.reqJail=!w0.reqJail;w0.error="",M7()},tradeBack:()=>{if(w0)w0.confirmMode=!1,M7()},proposeTrade:tF,commitTrade:gU,inspect:yU,buildHouse:nF,sellHouse:sF,mortgage:iF,unmortgage:oF,openSetup:()=>{o6(),document.getElementById("setup-modal").classList.remove("hidden")},setCount:(J)=>{z9.count=J,o6()},setStartMoney:(J)=>{z9.startMoney=J,o6()},setToken:(J,Q)=>{z9.players[J].tokenIdx=Q,o6()},setName:(J,Q)=>{z9.players[J].name=Q},toggleBot:(J)=>{z9.players[J].isBot=!z9.players[J].isBot,o6()},startNewGame:eF,setTheme:JE,toggleThemeMenu:QE,setCam:$E,toggleDrawer:ZE,setOverviewTab:pU,toggleHistory:KE,toggleSound:()=>{O$=!O$,mU()}};mU();R0=new aK(document.getElementById("canvas-root"),(J)=>yU(J));o6();
