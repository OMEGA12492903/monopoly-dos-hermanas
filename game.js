var XW="188",r9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},WW=0,aZ=1,UW=2;var M7=1,YW=2,FQ=3,HQ=0,L8=1,N8=2,P7=0,rQ=1,v8=2,rZ=3,tZ=4,NW=5;var GQ=100,qW=101,FW=102,HW=103,GW=104,VW=200,DW=201,zW=202,kW=203,EW=204,LW=205,OW=206,RW=207,BW=208,MW=209,PW=210,CW=211,wW=212,IW=213,_W=214,AW=0,TW=1,SW=2,eZ=3,jW=4,vW=5,yW=6,fW=7,hW=0,bW=1,xW=2,D9=0,QK=1,$K=2,JK=3,tQ=4,ZK=5,KK=6,XK=7;var C7=301,e9=302,eQ=303,Q$=304,$$=1000,VJ=1001,gW=1002,y8=1003,DJ=1004;var WK=1005;var p8=1006,pW=1007;var VQ=1008;var X9=1009,mW=1010,uW=1011,J$=1012,UK=1013,Q7=1014,m8=1015,z9=1016,YK=1017,NK=1018,w7=1020,dW=35902,lW=35899,cW=1021,nW=1022,f9=1023,I7=1026,h9=1027,sW=1028,qK=1029,_7=1030,FK=1031;var HK=1033,zJ=33776,kJ=33777,EJ=33778,LJ=33779,GK=35840,VK=35841,DK=35842,zK=35843,kK=36196,EK=37492,LK=37496,OK=37488,RK=37489,OJ=37490,BK=37491,MK=37808,PK=37809,CK=37810,wK=37811,IK=37812,_K=37813,AK=37814,TK=37815,SK=37816,jK=37817,vK=37818,yK=37819,fK=37820,hK=37821,bK=36492,xK=36494,gK=36495,pK=36283,mK=36284,RJ=36285,uK=36286;var dK=0,iW=1,A7="",$7="srgb",lK="srgb-linear",cK="linear",v6="srgb";var oW=512,aW=513,rW=514,nK=515,tW=516,eW=517,sK=518,iK=519;var oK="300 es",aK=2000;function EY(Q){for(let $=Q.length-1;$>=0;--$)if(Q[$]>=65535)return!0;return!1}var LY={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")LY.Float16Array=Float16Array;function OY(Q){return ArrayBuffer.isView(Q)&&!(Q instanceof DataView)}function cQ(Q){return document.createElementNS("http://www.w3.org/1999/xhtml",Q)}function QU(){let Q=cQ("canvas");return Q.style.display="block",Q}var kX={},WQ=null;function nQ(...Q){let $="THREE."+Q.shift();if(WQ)WQ("log",$,...Q);else console.log($,...Q)}function $U(Q){let $=Q[0];if(typeof $==="string"&&$.startsWith("TSL:")){let J=Q[1];if(J&&J.isStackTrace)Q[0]+=" "+J.getLocation();else Q[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return Q}function a0(...Q){Q=$U(Q);let $="THREE."+Q.shift();if(WQ)WQ("warn",$,...Q);else{let J=Q[0];if(J&&J.isStackTrace)console.warn(J.getError($));else console.warn($,...Q)}}function i0(...Q){Q=$U(Q);let $="THREE."+Q.shift();if(WQ)WQ("error",$,...Q);else{let J=Q[0];if(J&&J.isStackTrace)console.error(J.getError($));else console.error($,...Q)}}function V9(...Q){let $=Q.join(" ");if($ in kX)return;kX[$]=!0,a0(...Q)}function JU(Q,$,J){return new Promise(function(Z,K){function X(){switch(Q.clientWaitSync($,Q.SYNC_FLUSH_COMMANDS_BIT,0)){case Q.WAIT_FAILED:K();break;case Q.TIMEOUT_EXPIRED:setTimeout(X,J);break;default:Z()}}setTimeout(X,J)})}var ZU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class k9{addEventListener(Q,$){if(this._listeners===void 0)this._listeners={};let J=this._listeners;if(J[Q]===void 0)J[Q]=[];if(J[Q].indexOf($)===-1)J[Q].push($)}hasEventListener(Q,$){let J=this._listeners;if(J===void 0)return!1;return J[Q]!==void 0&&J[Q].indexOf($)!==-1}removeEventListener(Q,$){let J=this._listeners;if(J===void 0)return;let Z=J[Q];if(Z!==void 0){let K=Z.indexOf($);if(K!==-1)Z.splice(K,1)}}dispatchEvent(Q){let $=this._listeners;if($===void 0)return;let J=$[Q.type];if(J!==void 0){Q.target=this;let Z=J.slice(0);for(let K=0,X=Z.length;K<X;K++)Z[K].call(this,Q);Q.target=null}}}var k8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],EX=1234567,mQ=Math.PI/180,UQ=180/Math.PI;function b9(){let Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(k8[Q&255]+k8[Q>>8&255]+k8[Q>>16&255]+k8[Q>>24&255]+"-"+k8[$&255]+k8[$>>8&255]+"-"+k8[$>>16&15|64]+k8[$>>24&255]+"-"+k8[J&63|128]+k8[J>>8&255]+"-"+k8[J>>16&255]+k8[J>>24&255]+k8[Z&255]+k8[Z>>8&255]+k8[Z>>16&255]+k8[Z>>24&255]).toLowerCase()}function U6(Q,$,J){return Math.max($,Math.min(J,Q))}function rK(Q,$){return(Q%$+$)%$}function RY(Q,$,J,Z,K){return Z+(Q-$)*(K-Z)/(J-$)}function BY(Q,$,J){if(Q!==$)return(J-Q)/($-Q);else return 0}function uQ(Q,$,J){return(1-J)*Q+J*$}function MY(Q,$,J,Z){return uQ(Q,$,1-Math.exp(-J*Z))}function PY(Q,$=1){return $-Math.abs(rK(Q,$*2)-$)}function CY(Q,$,J){if(Q<=$)return 0;if(Q>=J)return 1;return Q=(Q-$)/(J-$),Q*Q*(3-2*Q)}function wY(Q,$,J){if(Q<=$)return 0;if(Q>=J)return 1;return Q=(Q-$)/(J-$),Q*Q*Q*(Q*(Q*6-15)+10)}function IY(Q,$){return Q+Math.floor(Math.random()*($-Q+1))}function _Y(Q,$){return Q+Math.random()*($-Q)}function AY(Q){return Q*(0.5-Math.random())}function TY(Q){if(Q!==void 0)EX=Q;let $=EX+=1831565813;return $=Math.imul($^$>>>15,$|1),$^=$+Math.imul($^$>>>7,$|61),(($^$>>>14)>>>0)/4294967296}function SY(Q){return Q*mQ}function jY(Q){return Q*UQ}function vY(Q){return Q>0&&Number.isInteger(Q)&&2**Math.round(Math.log2(Q))===Q}function yY(Q){return Math.pow(2,Math.ceil(Math.log2(Q)))}function Z$(Q){return Math.pow(2,Math.floor(Math.log2(Q)))}function fY(Q,$,J,Z,K){let{cos:X,sin:W}=Math,Y=X(J/2),U=W(J/2),N=X(($+Z)/2),q=W(($+Z)/2),H=X(($-Z)/2),F=W(($-Z)/2),G=X((Z-$)/2),V=W((Z-$)/2);switch(K){case"XYX":Q.set(Y*q,U*H,U*F,Y*N);break;case"YZY":Q.set(U*F,Y*q,U*H,Y*N);break;case"ZXZ":Q.set(U*H,U*F,Y*q,Y*N);break;case"XZX":Q.set(Y*q,U*V,U*G,Y*N);break;case"YXY":Q.set(U*G,Y*q,U*V,Y*N);break;case"ZYZ":Q.set(U*V,U*G,Y*q,Y*N);break;default:a0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function BJ(Q){switch(Q.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tK(Q,$){if($.constructor===Float32Array||typeof Float16Array!=="undefined"&&$.constructor===Float16Array)return Q;let J=BJ($);if(J===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(Q/J,-1)}function eK(Q,$){if($.constructor===Float32Array||typeof Float16Array!=="undefined"&&$.constructor===Float16Array)return Q;let J=BJ($);if(J===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(Q*J)}var u8={DEG2RAD:mQ,RAD2DEG:UQ,generateUUID:b9,clamp:U6,euclideanModulo:rK,mapLinear:RY,inverseLerp:BY,lerp:uQ,damp:MY,pingpong:PY,smoothstep:CY,smootherstep:wY,randInt:IY,randFloat:_Y,randFloatSpread:AY,seededRandom:TY,degToRad:SY,radToDeg:jY,isPowerOfTwo:vY,ceilPowerOfTwo:yY,floorPowerOfTwo:Z$,setQuaternionFromProperEuler:fY,normalize:eK,denormalize:tK};class r{static{this.prototype.isVector2=!0}constructor(Q=0,$=0){this.x=Q,this.y=$}get width(){return this.x}set width(Q){this.x=Q}get height(){return this.y}set height(Q){this.y=Q}set(Q,$){return this.x=Q,this.y=$,this}setScalar(Q){return this.x=Q,this.y=Q,this}setX(Q){return this.x=Q,this}setY(Q){return this.y=Q,this}setComponent(Q,$){switch(Q){case 0:this.x=$;break;case 1:this.y=$;break;default:throw new Error("THREE.Vector2: index is out of range: "+Q)}return this}getComponent(Q){switch(Q){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+Q)}}clone(){return new this.constructor(this.x,this.y)}copy(Q){return this.x=Q.x,this.y=Q.y,this}add(Q){return this.x+=Q.x,this.y+=Q.y,this}addScalar(Q){return this.x+=Q,this.y+=Q,this}addVectors(Q,$){return this.x=Q.x+$.x,this.y=Q.y+$.y,this}addScaledVector(Q,$){return this.x+=Q.x*$,this.y+=Q.y*$,this}sub(Q){return this.x-=Q.x,this.y-=Q.y,this}subScalar(Q){return this.x-=Q,this.y-=Q,this}subVectors(Q,$){return this.x=Q.x-$.x,this.y=Q.y-$.y,this}multiply(Q){return this.x*=Q.x,this.y*=Q.y,this}multiplyScalar(Q){return this.x*=Q,this.y*=Q,this}divide(Q){return this.x/=Q.x,this.y/=Q.y,this}divideScalar(Q){return this.multiplyScalar(1/Q)}applyMatrix3(Q){let $=this.x,J=this.y,Z=Q.elements;return this.x=Z[0]*$+Z[3]*J+Z[6],this.y=Z[1]*$+Z[4]*J+Z[7],this}min(Q){return this.x=Math.min(this.x,Q.x),this.y=Math.min(this.y,Q.y),this}max(Q){return this.x=Math.max(this.x,Q.x),this.y=Math.max(this.y,Q.y),this}clamp(Q,$){return this.x=U6(this.x,Q.x,$.x),this.y=U6(this.y,Q.y,$.y),this}clampScalar(Q,$){return this.x=U6(this.x,Q,$),this.y=U6(this.y,Q,$),this}clampLength(Q,$){let J=this.length();return this.divideScalar(J||1).multiplyScalar(U6(J,Q,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(Q){return this.x*Q.x+this.y*Q.y}cross(Q){return this.x*Q.y-this.y*Q.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(Q){let $=Math.sqrt(this.lengthSq()*Q.lengthSq());if($===0)return Math.PI/2;let J=this.dot(Q)/$;return Math.acos(U6(J,-1,1))}distanceTo(Q){return Math.sqrt(this.distanceToSquared(Q))}distanceToSquared(Q){let $=this.x-Q.x,J=this.y-Q.y;return $*$+J*J}manhattanDistanceTo(Q){return Math.abs(this.x-Q.x)+Math.abs(this.y-Q.y)}setLength(Q){return this.normalize().multiplyScalar(Q)}lerp(Q,$){return this.x+=(Q.x-this.x)*$,this.y+=(Q.y-this.y)*$,this}lerpVectors(Q,$,J){return this.x=Q.x+($.x-Q.x)*J,this.y=Q.y+($.y-Q.y)*J,this}equals(Q){return Q.x===this.x&&Q.y===this.y}fromArray(Q,$=0){return this.x=Q[$],this.y=Q[$+1],this}toArray(Q=[],$=0){return Q[$]=this.x,Q[$+1]=this.y,Q}fromBufferAttribute(Q,$){return this.x=Q.getX($),this.y=Q.getY($),this}rotateAround(Q,$){let J=Math.cos($),Z=Math.sin($),K=this.x-Q.x,X=this.y-Q.y;return this.x=K*J-X*Z+Q.x,this.y=K*Z+X*J+Q.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class d8{constructor(Q=0,$=0,J=0,Z=1){this.isQuaternion=!0,this._x=Q,this._y=$,this._z=J,this._w=Z}static slerpFlat(Q,$,J,Z,K,X,W){let Y=J[Z+0],U=J[Z+1],N=J[Z+2],q=J[Z+3],H=K[X+0],F=K[X+1],G=K[X+2],V=K[X+3];if(q!==V||Y!==H||U!==F||N!==G){let L=Y*H+U*F+N*G+q*V;if(L<0)H=-H,F=-F,G=-G,V=-V,L=-L;let z=1-W;if(L<0.9995){let D=Math.acos(L),M=Math.sin(D);z=Math.sin(z*D)/M,W=Math.sin(W*D)/M,Y=Y*z+H*W,U=U*z+F*W,N=N*z+G*W,q=q*z+V*W}else{Y=Y*z+H*W,U=U*z+F*W,N=N*z+G*W,q=q*z+V*W;let D=1/Math.sqrt(Y*Y+U*U+N*N+q*q);Y*=D,U*=D,N*=D,q*=D}}Q[$]=Y,Q[$+1]=U,Q[$+2]=N,Q[$+3]=q}static multiplyQuaternionsFlat(Q,$,J,Z,K,X){let W=J[Z],Y=J[Z+1],U=J[Z+2],N=J[Z+3],q=K[X],H=K[X+1],F=K[X+2],G=K[X+3];return Q[$]=W*G+N*q+Y*F-U*H,Q[$+1]=Y*G+N*H+U*q-W*F,Q[$+2]=U*G+N*F+W*H-Y*q,Q[$+3]=N*G-W*q-Y*H-U*F,Q}get x(){return this._x}set x(Q){this._x=Q,this._onChangeCallback()}get y(){return this._y}set y(Q){this._y=Q,this._onChangeCallback()}get z(){return this._z}set z(Q){this._z=Q,this._onChangeCallback()}get w(){return this._w}set w(Q){this._w=Q,this._onChangeCallback()}set(Q,$,J,Z){return this._x=Q,this._y=$,this._z=J,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(Q){return this._x=Q.x,this._y=Q.y,this._z=Q.z,this._w=Q.w,this._onChangeCallback(),this}setFromEuler(Q,$=!0){let{_x:J,_y:Z,_z:K,_order:X}=Q,W=Math.cos,Y=Math.sin,U=W(J/2),N=W(Z/2),q=W(K/2),H=Y(J/2),F=Y(Z/2),G=Y(K/2);switch(X){case"XYZ":this._x=H*N*q+U*F*G,this._y=U*F*q-H*N*G,this._z=U*N*G+H*F*q,this._w=U*N*q-H*F*G;break;case"YXZ":this._x=H*N*q+U*F*G,this._y=U*F*q-H*N*G,this._z=U*N*G-H*F*q,this._w=U*N*q+H*F*G;break;case"ZXY":this._x=H*N*q-U*F*G,this._y=U*F*q+H*N*G,this._z=U*N*G+H*F*q,this._w=U*N*q-H*F*G;break;case"ZYX":this._x=H*N*q-U*F*G,this._y=U*F*q+H*N*G,this._z=U*N*G-H*F*q,this._w=U*N*q+H*F*G;break;case"YZX":this._x=H*N*q+U*F*G,this._y=U*F*q+H*N*G,this._z=U*N*G-H*F*q,this._w=U*N*q-H*F*G;break;case"XZY":this._x=H*N*q-U*F*G,this._y=U*F*q-H*N*G,this._z=U*N*G+H*F*q,this._w=U*N*q+H*F*G;break;default:a0("Quaternion: .setFromEuler() encountered an unknown order: "+X)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(Q,$){let J=$/2,Z=Math.sin(J);return this._x=Q.x*Z,this._y=Q.y*Z,this._z=Q.z*Z,this._w=Math.cos(J),this._onChangeCallback(),this}setFromRotationMatrix(Q){let $=Q.elements,J=$[0],Z=$[4],K=$[8],X=$[1],W=$[5],Y=$[9],U=$[2],N=$[6],q=$[10],H=J+W+q;if(H>0){let F=0.5/Math.sqrt(H+1);this._w=0.25/F,this._x=(N-Y)*F,this._y=(K-U)*F,this._z=(X-Z)*F}else if(J>W&&J>q){let F=2*Math.sqrt(1+J-W-q);this._w=(N-Y)/F,this._x=0.25*F,this._y=(Z+X)/F,this._z=(K+U)/F}else if(W>q){let F=2*Math.sqrt(1+W-J-q);this._w=(K-U)/F,this._x=(Z+X)/F,this._y=0.25*F,this._z=(Y+N)/F}else{let F=2*Math.sqrt(1+q-J-W);this._w=(X-Z)/F,this._x=(K+U)/F,this._y=(Y+N)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors(Q,$){let J=Q.dot($)+1;if(J<0.00000001)if(J=0,Math.abs(Q.x)>Math.abs(Q.z))this._x=-Q.y,this._y=Q.x,this._z=0,this._w=J;else this._x=0,this._y=-Q.z,this._z=Q.y,this._w=J;else this._x=Q.y*$.z-Q.z*$.y,this._y=Q.z*$.x-Q.x*$.z,this._z=Q.x*$.y-Q.y*$.x,this._w=J;return this.normalize()}angleTo(Q){return 2*Math.acos(Math.abs(U6(this.dot(Q),-1,1)))}rotateTowards(Q,$){let J=this.angleTo(Q);if(J===0)return this;let Z=Math.min(1,$/J);return this.slerp(Q,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(Q){return this._x*Q._x+this._y*Q._y+this._z*Q._z+this._w*Q._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let Q=this.length();if(Q===0)this._x=0,this._y=0,this._z=0,this._w=1;else Q=1/Q,this._x=this._x*Q,this._y=this._y*Q,this._z=this._z*Q,this._w=this._w*Q;return this._onChangeCallback(),this}multiply(Q){return this.multiplyQuaternions(this,Q)}premultiply(Q){return this.multiplyQuaternions(Q,this)}multiplyQuaternions(Q,$){let{_x:J,_y:Z,_z:K,_w:X}=Q,W=$._x,Y=$._y,U=$._z,N=$._w;return this._x=J*N+X*W+Z*U-K*Y,this._y=Z*N+X*Y+K*W-J*U,this._z=K*N+X*U+J*Y-Z*W,this._w=X*N-J*W-Z*Y-K*U,this._onChangeCallback(),this}slerp(Q,$){let{_x:J,_y:Z,_z:K,_w:X}=Q,W=this.dot(Q);if(W<0)J=-J,Z=-Z,K=-K,X=-X,W=-W;let Y=1-$;if(W<0.9995){let U=Math.acos(W),N=Math.sin(U);Y=Math.sin(Y*U)/N,$=Math.sin($*U)/N,this._x=this._x*Y+J*$,this._y=this._y*Y+Z*$,this._z=this._z*Y+K*$,this._w=this._w*Y+X*$,this._onChangeCallback()}else this._x=this._x*Y+J*$,this._y=this._y*Y+Z*$,this._z=this._z*Y+K*$,this._w=this._w*Y+X*$,this.normalize();return this}slerpQuaternions(Q,$,J){return this.copy(Q).slerp($,J)}random(){let Q=2*Math.PI*Math.random(),$=2*Math.PI*Math.random(),J=Math.random(),Z=Math.sqrt(1-J),K=Math.sqrt(J);return this.set(Z*Math.sin(Q),Z*Math.cos(Q),K*Math.sin($),K*Math.cos($))}equals(Q){return Q._x===this._x&&Q._y===this._y&&Q._z===this._z&&Q._w===this._w}fromArray(Q,$=0){return this._x=Q[$],this._y=Q[$+1],this._z=Q[$+2],this._w=Q[$+3],this._onChangeCallback(),this}toArray(Q=[],$=0){return Q[$]=this._x,Q[$+1]=this._y,Q[$+2]=this._z,Q[$+3]=this._w,Q}fromBufferAttribute(Q,$){return this._x=Q.getX($),this._y=Q.getY($),this._z=Q.getZ($),this._w=Q.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(Q){return this._onChangeCallback=Q,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{static{this.prototype.isVector3=!0}constructor(Q=0,$=0,J=0){this.x=Q,this.y=$,this.z=J}set(Q,$,J){if(J===void 0)J=this.z;return this.x=Q,this.y=$,this.z=J,this}setScalar(Q){return this.x=Q,this.y=Q,this.z=Q,this}setX(Q){return this.x=Q,this}setY(Q){return this.y=Q,this}setZ(Q){return this.z=Q,this}setComponent(Q,$){switch(Q){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw new Error("THREE.Vector3: index is out of range: "+Q)}return this}getComponent(Q){switch(Q){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+Q)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(Q){return this.x=Q.x,this.y=Q.y,this.z=Q.z,this}add(Q){return this.x+=Q.x,this.y+=Q.y,this.z+=Q.z,this}addScalar(Q){return this.x+=Q,this.y+=Q,this.z+=Q,this}addVectors(Q,$){return this.x=Q.x+$.x,this.y=Q.y+$.y,this.z=Q.z+$.z,this}addScaledVector(Q,$){return this.x+=Q.x*$,this.y+=Q.y*$,this.z+=Q.z*$,this}sub(Q){return this.x-=Q.x,this.y-=Q.y,this.z-=Q.z,this}subScalar(Q){return this.x-=Q,this.y-=Q,this.z-=Q,this}subVectors(Q,$){return this.x=Q.x-$.x,this.y=Q.y-$.y,this.z=Q.z-$.z,this}multiply(Q){return this.x*=Q.x,this.y*=Q.y,this.z*=Q.z,this}multiplyScalar(Q){return this.x*=Q,this.y*=Q,this.z*=Q,this}multiplyVectors(Q,$){return this.x=Q.x*$.x,this.y=Q.y*$.y,this.z=Q.z*$.z,this}applyEuler(Q){return this.applyQuaternion(LX.setFromEuler(Q))}applyAxisAngle(Q,$){return this.applyQuaternion(LX.setFromAxisAngle(Q,$))}applyMatrix3(Q){let $=this.x,J=this.y,Z=this.z,K=Q.elements;return this.x=K[0]*$+K[3]*J+K[6]*Z,this.y=K[1]*$+K[4]*J+K[7]*Z,this.z=K[2]*$+K[5]*J+K[8]*Z,this}applyNormalMatrix(Q){return this.applyMatrix3(Q).normalize()}applyMatrix4(Q){let $=this.x,J=this.y,Z=this.z,K=Q.elements,X=1/(K[3]*$+K[7]*J+K[11]*Z+K[15]);return this.x=(K[0]*$+K[4]*J+K[8]*Z+K[12])*X,this.y=(K[1]*$+K[5]*J+K[9]*Z+K[13])*X,this.z=(K[2]*$+K[6]*J+K[10]*Z+K[14])*X,this}applyQuaternion(Q){let $=this.x,J=this.y,Z=this.z,K=Q.x,X=Q.y,W=Q.z,Y=Q.w,U=2*(X*Z-W*J),N=2*(W*$-K*Z),q=2*(K*J-X*$);return this.x=$+Y*U+X*q-W*N,this.y=J+Y*N+W*U-K*q,this.z=Z+Y*q+K*N-X*U,this}project(Q){return this.applyMatrix4(Q.matrixWorldInverse).applyMatrix4(Q.projectionMatrix)}unproject(Q){return this.applyMatrix4(Q.projectionMatrixInverse).applyMatrix4(Q.matrixWorld)}transformDirection(Q){let $=this.x,J=this.y,Z=this.z,K=Q.elements;return this.x=K[0]*$+K[4]*J+K[8]*Z,this.y=K[1]*$+K[5]*J+K[9]*Z,this.z=K[2]*$+K[6]*J+K[10]*Z,this.normalize()}divide(Q){return this.x/=Q.x,this.y/=Q.y,this.z/=Q.z,this}divideScalar(Q){return this.multiplyScalar(1/Q)}min(Q){return this.x=Math.min(this.x,Q.x),this.y=Math.min(this.y,Q.y),this.z=Math.min(this.z,Q.z),this}max(Q){return this.x=Math.max(this.x,Q.x),this.y=Math.max(this.y,Q.y),this.z=Math.max(this.z,Q.z),this}clamp(Q,$){return this.x=U6(this.x,Q.x,$.x),this.y=U6(this.y,Q.y,$.y),this.z=U6(this.z,Q.z,$.z),this}clampScalar(Q,$){return this.x=U6(this.x,Q,$),this.y=U6(this.y,Q,$),this.z=U6(this.z,Q,$),this}clampLength(Q,$){let J=this.length();return this.divideScalar(J||1).multiplyScalar(U6(J,Q,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(Q){return this.x*Q.x+this.y*Q.y+this.z*Q.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(Q){return this.normalize().multiplyScalar(Q)}lerp(Q,$){return this.x+=(Q.x-this.x)*$,this.y+=(Q.y-this.y)*$,this.z+=(Q.z-this.z)*$,this}lerpVectors(Q,$,J){return this.x=Q.x+($.x-Q.x)*J,this.y=Q.y+($.y-Q.y)*J,this.z=Q.z+($.z-Q.z)*J,this}cross(Q){return this.crossVectors(this,Q)}crossVectors(Q,$){let{x:J,y:Z,z:K}=Q,X=$.x,W=$.y,Y=$.z;return this.x=Z*Y-K*W,this.y=K*X-J*Y,this.z=J*W-Z*X,this}projectOnVector(Q){let $=Q.lengthSq();if($===0)return this.set(0,0,0);let J=Q.dot(this)/$;return this.copy(Q).multiplyScalar(J)}projectOnPlane(Q){return LZ.copy(this).projectOnVector(Q),this.sub(LZ)}reflect(Q){return this.sub(LZ.copy(Q).multiplyScalar(2*this.dot(Q)))}angleTo(Q){let $=Math.sqrt(this.lengthSq()*Q.lengthSq());if($===0)return Math.PI/2;let J=this.dot(Q)/$;return Math.acos(U6(J,-1,1))}distanceTo(Q){return Math.sqrt(this.distanceToSquared(Q))}distanceToSquared(Q){let $=this.x-Q.x,J=this.y-Q.y,Z=this.z-Q.z;return $*$+J*J+Z*Z}manhattanDistanceTo(Q){return Math.abs(this.x-Q.x)+Math.abs(this.y-Q.y)+Math.abs(this.z-Q.z)}setFromSpherical(Q){return this.setFromSphericalCoords(Q.radius,Q.phi,Q.theta)}setFromSphericalCoords(Q,$,J){let Z=Math.sin($)*Q;return this.x=Z*Math.sin(J),this.y=Math.cos($)*Q,this.z=Z*Math.cos(J),this}setFromCylindrical(Q){return this.setFromCylindricalCoords(Q.radius,Q.theta,Q.y)}setFromCylindricalCoords(Q,$,J){return this.x=Q*Math.sin($),this.y=J,this.z=Q*Math.cos($),this}setFromMatrixPosition(Q){let $=Q.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(Q){let $=this.setFromMatrixColumn(Q,0).length(),J=this.setFromMatrixColumn(Q,1).length(),Z=this.setFromMatrixColumn(Q,2).length();return this.x=$,this.y=J,this.z=Z,this}setFromMatrixColumn(Q,$){return this.fromArray(Q.elements,$*4)}setFromMatrix3Column(Q,$){return this.fromArray(Q.elements,$*3)}setFromEuler(Q){return this.x=Q._x,this.y=Q._y,this.z=Q._z,this}setFromColor(Q){return this.x=Q.r,this.y=Q.g,this.z=Q.b,this}equals(Q){return Q.x===this.x&&Q.y===this.y&&Q.z===this.z}fromArray(Q,$=0){return this.x=Q[$],this.y=Q[$+1],this.z=Q[$+2],this}toArray(Q=[],$=0){return Q[$]=this.x,Q[$+1]=this.y,Q[$+2]=this.z,Q}fromBufferAttribute(Q,$){return this.x=Q.getX($),this.y=Q.getY($),this.z=Q.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let Q=Math.random()*Math.PI*2,$=Math.random()*2-1,J=Math.sqrt(1-$*$);return this.x=J*Math.cos(Q),this.y=$,this.z=J*Math.sin(Q),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var LZ=new A,LX=new d8;class K6{static{this.prototype.isMatrix3=!0}constructor(Q,$,J,Z,K,X,W,Y,U){if(this.elements=[1,0,0,0,1,0,0,0,1],Q!==void 0)this.set(Q,$,J,Z,K,X,W,Y,U)}set(Q,$,J,Z,K,X,W,Y,U){let N=this.elements;return N[0]=Q,N[1]=Z,N[2]=W,N[3]=$,N[4]=K,N[5]=Y,N[6]=J,N[7]=X,N[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(Q){let $=this.elements,J=Q.elements;return $[0]=J[0],$[1]=J[1],$[2]=J[2],$[3]=J[3],$[4]=J[4],$[5]=J[5],$[6]=J[6],$[7]=J[7],$[8]=J[8],this}extractBasis(Q,$,J){return Q.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),J.setFromMatrix3Column(this,2),this}setFromMatrix4(Q){let $=Q.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(Q){return this.multiplyMatrices(this,Q)}premultiply(Q){return this.multiplyMatrices(Q,this)}multiplyMatrices(Q,$){let J=Q.elements,Z=$.elements,K=this.elements,X=J[0],W=J[3],Y=J[6],U=J[1],N=J[4],q=J[7],H=J[2],F=J[5],G=J[8],V=Z[0],L=Z[3],z=Z[6],D=Z[1],M=Z[4],P=Z[7],C=Z[2],_=Z[5],I=Z[8];return K[0]=X*V+W*D+Y*C,K[3]=X*L+W*M+Y*_,K[6]=X*z+W*P+Y*I,K[1]=U*V+N*D+q*C,K[4]=U*L+N*M+q*_,K[7]=U*z+N*P+q*I,K[2]=H*V+F*D+G*C,K[5]=H*L+F*M+G*_,K[8]=H*z+F*P+G*I,this}multiplyScalar(Q){let $=this.elements;return $[0]*=Q,$[3]*=Q,$[6]*=Q,$[1]*=Q,$[4]*=Q,$[7]*=Q,$[2]*=Q,$[5]*=Q,$[8]*=Q,this}determinant(){let Q=this.elements,$=Q[0],J=Q[1],Z=Q[2],K=Q[3],X=Q[4],W=Q[5],Y=Q[6],U=Q[7],N=Q[8];return $*X*N-$*W*U-J*K*N+J*W*Y+Z*K*U-Z*X*Y}invert(){let Q=this.elements,$=Q[0],J=Q[1],Z=Q[2],K=Q[3],X=Q[4],W=Q[5],Y=Q[6],U=Q[7],N=Q[8],q=N*X-W*U,H=W*Y-N*K,F=U*K-X*Y,G=$*q+J*H+Z*F;if(G===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/G;return Q[0]=q*V,Q[1]=(Z*U-N*J)*V,Q[2]=(W*J-Z*X)*V,Q[3]=H*V,Q[4]=(N*$-Z*Y)*V,Q[5]=(Z*K-W*$)*V,Q[6]=F*V,Q[7]=(J*Y-U*$)*V,Q[8]=(X*$-J*K)*V,this}transpose(){let Q,$=this.elements;return Q=$[1],$[1]=$[3],$[3]=Q,Q=$[2],$[2]=$[6],$[6]=Q,Q=$[5],$[5]=$[7],$[7]=Q,this}getNormalMatrix(Q){return this.setFromMatrix4(Q).invert().transpose()}transposeIntoArray(Q){let $=this.elements;return Q[0]=$[0],Q[1]=$[3],Q[2]=$[6],Q[3]=$[1],Q[4]=$[4],Q[5]=$[7],Q[6]=$[2],Q[7]=$[5],Q[8]=$[8],this}setUvTransform(Q,$,J,Z,K,X,W){let Y=Math.cos(K),U=Math.sin(K);return this.set(J*Y,J*U,-J*(Y*X+U*W)+X+Q,-Z*U,Z*Y,-Z*(-U*X+Y*W)+W+$,0,0,1),this}scale(Q,$){return V9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(OZ.makeScale(Q,$)),this}rotate(Q){return V9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(OZ.makeRotation(-Q)),this}translate(Q,$){return V9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(OZ.makeTranslation(Q,$)),this}makeTranslation(Q,$){if(Q.isVector2)this.set(1,0,Q.x,0,1,Q.y,0,0,1);else this.set(1,0,Q,0,1,$,0,0,1);return this}makeRotation(Q){let $=Math.cos(Q),J=Math.sin(Q);return this.set($,-J,0,J,$,0,0,0,1),this}makeScale(Q,$){return this.set(Q,0,0,0,$,0,0,0,1),this}equals(Q){let $=this.elements,J=Q.elements;for(let Z=0;Z<9;Z++)if($[Z]!==J[Z])return!1;return!0}fromArray(Q,$=0){for(let J=0;J<9;J++)this.elements[J]=Q[J+$];return this}toArray(Q=[],$=0){let J=this.elements;return Q[$]=J[0],Q[$+1]=J[1],Q[$+2]=J[2],Q[$+3]=J[3],Q[$+4]=J[4],Q[$+5]=J[5],Q[$+6]=J[6],Q[$+7]=J[7],Q[$+8]=J[8],Q}clone(){return new this.constructor().fromArray(this.elements)}}var OZ=new K6,OX=new K6().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),RX=new K6().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function hY(){let Q={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,X,W){if(this.enabled===!1||X===W||!X||!W)return K;if(this.spaces[X].transfer==="srgb")K.r=y9(K.r),K.g=y9(K.g),K.b=y9(K.b);if(this.spaces[X].primaries!==this.spaces[W].primaries)K.applyMatrix3(this.spaces[X].toXYZ),K.applyMatrix3(this.spaces[W].fromXYZ);if(this.spaces[W].transfer==="srgb")K.r=XQ(K.r),K.g=XQ(K.g),K.b=XQ(K.b);return K},workingToColorSpace:function(K,X){return this.convert(K,this.workingColorSpace,X)},colorSpaceToWorking:function(K,X){return this.convert(K,X,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,X=this.workingColorSpace){return K.fromArray(this.spaces[X].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,X,W){return K.copy(this.spaces[W].fromXYZ).multiply(this.spaces[X].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},$=[0.64,0.33,0.3,0.6,0.15,0.06],J=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return Q.define({["srgb-linear"]:{primaries:$,whitePoint:Z,transfer:"linear",toXYZ:OX,fromXYZ:RX,luminanceCoefficients:J,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:$,whitePoint:Z,transfer:"srgb",toXYZ:OX,fromXYZ:RX,luminanceCoefficients:J,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),Q}var E6=hY();function y9(Q){return Q<0.04045?Q*0.0773993808:Math.pow(Q*0.9478672986+0.0521327014,2.4)}function XQ(Q){return Q<0.0031308?Q*12.92:1.055*Math.pow(Q,0.41666)-0.055}var m7;class Q5{static getDataURL(Q,$="image/png"){if(/^data:/i.test(Q.src))return Q.src;if(typeof HTMLCanvasElement==="undefined")return Q.src;let J;if(Q instanceof HTMLCanvasElement)J=Q;else{if(m7===void 0)m7=cQ("canvas");m7.width=Q.width,m7.height=Q.height;let Z=m7.getContext("2d");if(Q instanceof ImageData)Z.putImageData(Q,0,0);else Z.drawImage(Q,0,0,Q.width,Q.height);J=m7}return J.toDataURL($)}static sRGBToLinear(Q){if(typeof HTMLImageElement!=="undefined"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&Q instanceof ImageBitmap){let $=cQ("canvas");$.width=Q.width,$.height=Q.height;let J=$.getContext("2d");J.drawImage(Q,0,0,Q.width,Q.height);let Z=J.getImageData(0,0,Q.width,Q.height),K=Z.data;for(let X=0;X<K.length;X++)K[X]=y9(K[X]/255)*255;return J.putImageData(Z,0,0),$}else if(Q.data){let $=Q.data.slice(0);for(let J=0;J<$.length;J++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[J]=Math.floor(y9($[J]/255)*255);else $[J]=y9($[J]);return{data:$,width:Q.width,height:Q.height}}else return a0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),Q}}var bY=0;class K${constructor(Q=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bY++}),this.uuid=b9(),this.data=Q,this.dataReady=!0,this.version=0}getSize(Q){let $=this.data;if(typeof HTMLVideoElement!=="undefined"&&$ instanceof HTMLVideoElement)Q.set($.videoWidth,$.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&$ instanceof VideoFrame)Q.set($.displayWidth,$.displayHeight,0);else if($!==null)Q.set($.width||0,$.height||0,$.depth||0);else Q.set(0,0,0);return Q}set needsUpdate(Q){if(Q===!0)this.version++}toJSON(Q){let $=Q===void 0||typeof Q==="string";if(!$&&Q.images[this.uuid]!==void 0)return Q.images[this.uuid];let J={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let X=0,W=Z.length;X<W;X++)if(Z[X].isDataTexture)K.push(RZ(Z[X].image));else K.push(RZ(Z[X]))}else K=RZ(Z);J.url=K}if(!$)Q.images[this.uuid]=J;return J}}function RZ(Q){if(typeof HTMLImageElement!=="undefined"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&Q instanceof ImageBitmap)return Q5.getDataURL(Q);else if(Q.data)return{data:Array.from(Q.data),width:Q.width,height:Q.height,type:Q.data.constructor.name};else return a0("Texture: Unable to serialize Texture."),{}}var xY=0,BZ=new A;class F8 extends k9{constructor(Q=F8.DEFAULT_IMAGE,$=F8.DEFAULT_MAPPING,J=1001,Z=1001,K=1006,X=1008,W=1023,Y=1009,U=F8.DEFAULT_ANISOTROPY,N=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:xY++}),this.uuid=b9(),this.name="",this.source=new K$(Q),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=J,this.wrapT=Z,this.magFilter=K,this.minFilter=X,this.anisotropy=U,this.format=W,this.internalFormat=null,this.type=Y,this.offset=new r(0,0),this.repeat=new r(1,1),this.center=new r(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K6,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=N,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=Q&&Q.depth&&Q.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(BZ).x}get height(){return this.source.getSize(BZ).y}get depth(){return this.source.getSize(BZ).z}get image(){return this.source.data}set image(Q){this.source.data=Q}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(Q,$){this.updateRanges.push({start:Q,count:$})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(Q){return this.name=Q.name,this.source=Q.source,this.mipmaps=Q.mipmaps.slice(0),this.mapping=Q.mapping,this.channel=Q.channel,this.wrapS=Q.wrapS,this.wrapT=Q.wrapT,this.magFilter=Q.magFilter,this.minFilter=Q.minFilter,this.anisotropy=Q.anisotropy,this.format=Q.format,this.internalFormat=Q.internalFormat,this.type=Q.type,this.normalized=Q.normalized,this.offset.copy(Q.offset),this.repeat.copy(Q.repeat),this.center.copy(Q.center),this.rotation=Q.rotation,this.matrixAutoUpdate=Q.matrixAutoUpdate,this.matrix.copy(Q.matrix),this.generateMipmaps=Q.generateMipmaps,this.mipmapsAutoUpdate=Q.mipmapsAutoUpdate,this.premultiplyAlpha=Q.premultiplyAlpha,this.flipY=Q.flipY,this.unpackAlignment=Q.unpackAlignment,this.colorSpace=Q.colorSpace,this.renderTarget=Q.renderTarget,this.isRenderTargetTexture=Q.isRenderTargetTexture,this.isPMREMTexture=Q.isPMREMTexture,this.isArrayTexture=Q.isArrayTexture,this.userData=JSON.parse(JSON.stringify(Q.userData)),this.needsUpdate=!0,this}setValues(Q){for(let $ in Q){let J=Q[$];if(J===void 0){a0(`Texture.setValues(): parameter '${$}' has value of undefined.`);continue}let Z=this[$];if(Z===void 0){a0(`Texture.setValues(): property '${$}' does not exist.`);continue}if(Z&&J&&(Z.isVector2&&J.isVector2))Z.copy(J);else if(Z&&J&&(Z.isVector3&&J.isVector3))Z.copy(J);else if(Z&&J&&(Z.isMatrix3&&J.isMatrix3))Z.copy(J);else this[$]=J}}toJSON(Q){let $=Q===void 0||typeof Q==="string";if(!$&&Q.textures[this.uuid]!==void 0)return Q.textures[this.uuid];let J={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(Q).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)J.userData=this.userData;if(!$)Q.textures[this.uuid]=J;return J}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(Q){if(this.mapping!==300)return Q;if(Q.applyMatrix3(this.matrix),Q.x<0||Q.x>1)switch(this.wrapS){case 1000:Q.x=Q.x-Math.floor(Q.x);break;case 1001:Q.x=Q.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(Q.x)%2)===1)Q.x=Math.ceil(Q.x)-Q.x;else Q.x=Q.x-Math.floor(Q.x);break}if(Q.y<0||Q.y>1)switch(this.wrapT){case 1000:Q.y=Q.y-Math.floor(Q.y);break;case 1001:Q.y=Q.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(Q.y)%2)===1)Q.y=Math.ceil(Q.y)-Q.y;else Q.y=Q.y-Math.floor(Q.y);break}if(this.flipY)Q.y=1-Q.y;return Q}set needsUpdate(Q){if(Q===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(Q){if(Q===!0)this.pmremVersion++}}F8.DEFAULT_IMAGE=null;F8.DEFAULT_MAPPING=300;F8.DEFAULT_ANISOTROPY=1;class b6{static{this.prototype.isVector4=!0}constructor(Q=0,$=0,J=0,Z=1){this.x=Q,this.y=$,this.z=J,this.w=Z}get width(){return this.z}set width(Q){this.z=Q}get height(){return this.w}set height(Q){this.w=Q}set(Q,$,J,Z){return this.x=Q,this.y=$,this.z=J,this.w=Z,this}setScalar(Q){return this.x=Q,this.y=Q,this.z=Q,this.w=Q,this}setX(Q){return this.x=Q,this}setY(Q){return this.y=Q,this}setZ(Q){return this.z=Q,this}setW(Q){return this.w=Q,this}setComponent(Q,$){switch(Q){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw new Error("THREE.Vector4: index is out of range: "+Q)}return this}getComponent(Q){switch(Q){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+Q)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(Q){return this.x=Q.x,this.y=Q.y,this.z=Q.z,this.w=Q.w!==void 0?Q.w:1,this}add(Q){return this.x+=Q.x,this.y+=Q.y,this.z+=Q.z,this.w+=Q.w,this}addScalar(Q){return this.x+=Q,this.y+=Q,this.z+=Q,this.w+=Q,this}addVectors(Q,$){return this.x=Q.x+$.x,this.y=Q.y+$.y,this.z=Q.z+$.z,this.w=Q.w+$.w,this}addScaledVector(Q,$){return this.x+=Q.x*$,this.y+=Q.y*$,this.z+=Q.z*$,this.w+=Q.w*$,this}sub(Q){return this.x-=Q.x,this.y-=Q.y,this.z-=Q.z,this.w-=Q.w,this}subScalar(Q){return this.x-=Q,this.y-=Q,this.z-=Q,this.w-=Q,this}subVectors(Q,$){return this.x=Q.x-$.x,this.y=Q.y-$.y,this.z=Q.z-$.z,this.w=Q.w-$.w,this}multiply(Q){return this.x*=Q.x,this.y*=Q.y,this.z*=Q.z,this.w*=Q.w,this}multiplyScalar(Q){return this.x*=Q,this.y*=Q,this.z*=Q,this.w*=Q,this}applyMatrix4(Q){let $=this.x,J=this.y,Z=this.z,K=this.w,X=Q.elements;return this.x=X[0]*$+X[4]*J+X[8]*Z+X[12]*K,this.y=X[1]*$+X[5]*J+X[9]*Z+X[13]*K,this.z=X[2]*$+X[6]*J+X[10]*Z+X[14]*K,this.w=X[3]*$+X[7]*J+X[11]*Z+X[15]*K,this}divide(Q){return this.x/=Q.x,this.y/=Q.y,this.z/=Q.z,this.w/=Q.w,this}divideScalar(Q){return this.multiplyScalar(1/Q)}setAxisAngleFromQuaternion(Q){let $=U6(Q.w,-1,1);this.w=2*Math.acos($);let J=Math.sqrt(1-$*$);if(J<0.0001)this.x=1,this.y=0,this.z=0;else this.x=Q.x/J,this.y=Q.y/J,this.z=Q.z/J;return this}setAxisAngleFromRotationMatrix(Q){let $,J,Z,K,X=0.01,W=0.1,Y=Q.elements,U=Y[0],N=Y[4],q=Y[8],H=Y[1],F=Y[5],G=Y[9],V=Y[2],L=Y[6],z=Y[10];if(Math.abs(N-H)<0.01&&Math.abs(q-V)<0.01&&Math.abs(G-L)<0.01){if(Math.abs(N+H)<0.1&&Math.abs(q+V)<0.1&&Math.abs(G+L)<0.1&&Math.abs(U+F+z-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let M=(U+1)/2,P=(F+1)/2,C=(z+1)/2,_=(N+H)/4,I=(q+V)/4,k=(G+L)/4;if(M>P&&M>C)if(M<0.01)J=0,Z=0.707106781,K=0.707106781;else J=Math.sqrt(M),Z=_/J,K=I/J;else if(P>C)if(P<0.01)J=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(P),J=_/Z,K=k/Z;else if(C<0.01)J=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(C),J=I/K,Z=k/K;return this.set(J,Z,K,$),this}let D=Math.sqrt((L-G)*(L-G)+(q-V)*(q-V)+(H-N)*(H-N));if(Math.abs(D)<0.001)D=1;return this.x=(L-G)/D,this.y=(q-V)/D,this.z=(H-N)/D,this.w=Math.acos((U+F+z-1)/2),this}setFromMatrixPosition(Q){let $=Q.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this.w=$[15],this}min(Q){return this.x=Math.min(this.x,Q.x),this.y=Math.min(this.y,Q.y),this.z=Math.min(this.z,Q.z),this.w=Math.min(this.w,Q.w),this}max(Q){return this.x=Math.max(this.x,Q.x),this.y=Math.max(this.y,Q.y),this.z=Math.max(this.z,Q.z),this.w=Math.max(this.w,Q.w),this}clamp(Q,$){return this.x=U6(this.x,Q.x,$.x),this.y=U6(this.y,Q.y,$.y),this.z=U6(this.z,Q.z,$.z),this.w=U6(this.w,Q.w,$.w),this}clampScalar(Q,$){return this.x=U6(this.x,Q,$),this.y=U6(this.y,Q,$),this.z=U6(this.z,Q,$),this.w=U6(this.w,Q,$),this}clampLength(Q,$){let J=this.length();return this.divideScalar(J||1).multiplyScalar(U6(J,Q,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(Q){return this.x*Q.x+this.y*Q.y+this.z*Q.z+this.w*Q.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(Q){return this.normalize().multiplyScalar(Q)}lerp(Q,$){return this.x+=(Q.x-this.x)*$,this.y+=(Q.y-this.y)*$,this.z+=(Q.z-this.z)*$,this.w+=(Q.w-this.w)*$,this}lerpVectors(Q,$,J){return this.x=Q.x+($.x-Q.x)*J,this.y=Q.y+($.y-Q.y)*J,this.z=Q.z+($.z-Q.z)*J,this.w=Q.w+($.w-Q.w)*J,this}equals(Q){return Q.x===this.x&&Q.y===this.y&&Q.z===this.z&&Q.w===this.w}fromArray(Q,$=0){return this.x=Q[$],this.y=Q[$+1],this.z=Q[$+2],this.w=Q[$+3],this}toArray(Q=[],$=0){return Q[$]=this.x,Q[$+1]=this.y,Q[$+2]=this.z,Q[$+3]=this.w,Q}fromBufferAttribute(Q,$){return this.x=Q.getX($),this.y=Q.getY($),this.z=Q.getZ($),this.w=Q.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $5 extends k9{constructor(Q=1,$=1,J={}){super();J=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},J),this.isRenderTarget=!0,this.width=Q,this.height=$,this.depth=J.depth,this.scissor=new b6(0,0,Q,$),this.scissorTest=!1,this.viewport=new b6(0,0,Q,$),this.textures=[];let Z=J.count;for(let K=0;K<Z;K++)this.textures[K]=new F8({width:Q,height:$,depth:J.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions(J),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=J.depthTexture,this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture}_setTextureOptions(Q={}){let $={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(Q.mapping!==void 0)$.mapping=Q.mapping;if(Q.wrapS!==void 0)$.wrapS=Q.wrapS;if(Q.wrapT!==void 0)$.wrapT=Q.wrapT;if(Q.wrapR!==void 0)$.wrapR=Q.wrapR;if(Q.magFilter!==void 0)$.magFilter=Q.magFilter;if(Q.minFilter!==void 0)$.minFilter=Q.minFilter;if(Q.format!==void 0)$.format=Q.format;if(Q.type!==void 0)$.type=Q.type;if(Q.anisotropy!==void 0)$.anisotropy=Q.anisotropy;if(Q.colorSpace!==void 0)$.colorSpace=Q.colorSpace;if(Q.flipY!==void 0)$.flipY=Q.flipY;if(Q.generateMipmaps!==void 0)$.generateMipmaps=Q.generateMipmaps;if(Q.mipmapsAutoUpdate!==void 0)$.mipmapsAutoUpdate=Q.mipmapsAutoUpdate;if(Q.internalFormat!==void 0)$.internalFormat=Q.internalFormat;for(let J=0;J<this.textures.length;J++)this.textures[J].setValues($)}get texture(){return this.textures[0]}set texture(Q){this.textures[0]=Q}set depthTexture(Q){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(Q!==null&&Q.renderTarget===null)Q.renderTarget=this;this._depthTexture=Q}get depthTexture(){return this._depthTexture}setSize(Q,$,J=1){if(this.width!==Q||this.height!==$||this.depth!==J){this.width=Q,this.height=$,this.depth=J;for(let K=0,X=this.textures.length;K<X;K++){let W=this.textures[K],Y=W.images?W.images[0]:W.image;if(Y.width=Q,Y.height=$,Y.depth=J,W.isData3DTexture!==!0)W.isArrayTexture=Y.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=Q,Z.image.height=$,Z.image.depth=J;this.dispose()}this.viewport.set(0,0,Q,$),this.scissor.set(0,0,Q,$)}clone(){return new this.constructor().copy(this)}copy(Q){this.width=Q.width,this.height=Q.height,this.depth=Q.depth,this.scissor.copy(Q.scissor),this.scissorTest=Q.scissorTest,this.viewport.copy(Q.viewport),this.textures.length=0;for(let $=0,J=Q.textures.length;$<J;$++){this.textures[$]=Q.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Z=Object.assign({},Q.textures[$].image);this.textures[$].source=new K$(Z)}if(this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveColorBuffer=Q.resolveColorBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.storeMultisampledColorBuffer=Q.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Q.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Q.storeMultisampledStencilBuffer,Q.depthTexture!==null)if(Q.depthTexture.renderTarget===Q){let $=Q.depthTexture.clone();$.renderTarget=null,this.depthTexture=$}else this.depthTexture=Q.depthTexture;else this.depthTexture=null;return this.samples=Q.samples,this.multiview=Q.multiview,this.useArrayDepthTexture=Q.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class l8 extends $5{constructor(Q=1,$=1,J={}){super(Q,$,J);this.isWebGLRenderTarget=!0}}class MJ extends F8{constructor(Q=null,$=1,J=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:Q,width:$,height:J,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(Q){return super.copy(Q),this.wrapR=Q.wrapR,this}addLayerUpdate(Q){this.layerUpdates.add(Q)}clearLayerUpdates(){this.layerUpdates.clear()}}class J5 extends F8{constructor(Q=null,$=1,J=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:Q,width:$,height:J,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(Q){return super.copy(Q),this.wrapR=Q.wrapR,this}}class M6{static{this.prototype.isMatrix4=!0}constructor(Q,$,J,Z,K,X,W,Y,U,N,q,H,F,G,V,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Q!==void 0)this.set(Q,$,J,Z,K,X,W,Y,U,N,q,H,F,G,V,L)}set(Q,$,J,Z,K,X,W,Y,U,N,q,H,F,G,V,L){let z=this.elements;return z[0]=Q,z[4]=$,z[8]=J,z[12]=Z,z[1]=K,z[5]=X,z[9]=W,z[13]=Y,z[2]=U,z[6]=N,z[10]=q,z[14]=H,z[3]=F,z[7]=G,z[11]=V,z[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new M6().fromArray(this.elements)}copy(Q){let $=this.elements,J=Q.elements;return $[0]=J[0],$[1]=J[1],$[2]=J[2],$[3]=J[3],$[4]=J[4],$[5]=J[5],$[6]=J[6],$[7]=J[7],$[8]=J[8],$[9]=J[9],$[10]=J[10],$[11]=J[11],$[12]=J[12],$[13]=J[13],$[14]=J[14],$[15]=J[15],this}copyPosition(Q){let $=this.elements,J=Q.elements;return $[12]=J[12],$[13]=J[13],$[14]=J[14],this}setFromMatrix3(Q){let $=Q.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(Q,$,J){if(this.determinantAffine()===0)return Q.set(1,0,0),$.set(0,1,0),J.set(0,0,1),this;return Q.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),J.setFromMatrixColumn(this,2),this}makeBasis(Q,$,J){return this.set(Q.x,$.x,J.x,0,Q.y,$.y,J.y,0,Q.z,$.z,J.z,0,0,0,0,1),this}extractRotation(Q){if(Q.determinantAffine()===0)return this.identity();let $=this.elements,J=Q.elements,Z=1/u7.setFromMatrixColumn(Q,0).length(),K=1/u7.setFromMatrixColumn(Q,1).length(),X=1/u7.setFromMatrixColumn(Q,2).length();return $[0]=J[0]*Z,$[1]=J[1]*Z,$[2]=J[2]*Z,$[3]=0,$[4]=J[4]*K,$[5]=J[5]*K,$[6]=J[6]*K,$[7]=0,$[8]=J[8]*X,$[9]=J[9]*X,$[10]=J[10]*X,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(Q){let $=this.elements,J=Q.x,Z=Q.y,K=Q.z,X=Math.cos(J),W=Math.sin(J),Y=Math.cos(Z),U=Math.sin(Z),N=Math.cos(K),q=Math.sin(K);if(Q.order==="XYZ"){let H=X*N,F=X*q,G=W*N,V=W*q;$[0]=Y*N,$[4]=-Y*q,$[8]=U,$[1]=F+G*U,$[5]=H-V*U,$[9]=-W*Y,$[2]=V-H*U,$[6]=G+F*U,$[10]=X*Y}else if(Q.order==="YXZ"){let H=Y*N,F=Y*q,G=U*N,V=U*q;$[0]=H+V*W,$[4]=G*W-F,$[8]=X*U,$[1]=X*q,$[5]=X*N,$[9]=-W,$[2]=F*W-G,$[6]=V+H*W,$[10]=X*Y}else if(Q.order==="ZXY"){let H=Y*N,F=Y*q,G=U*N,V=U*q;$[0]=H-V*W,$[4]=-X*q,$[8]=G+F*W,$[1]=F+G*W,$[5]=X*N,$[9]=V-H*W,$[2]=-X*U,$[6]=W,$[10]=X*Y}else if(Q.order==="ZYX"){let H=X*N,F=X*q,G=W*N,V=W*q;$[0]=Y*N,$[4]=G*U-F,$[8]=H*U+V,$[1]=Y*q,$[5]=V*U+H,$[9]=F*U-G,$[2]=-U,$[6]=W*Y,$[10]=X*Y}else if(Q.order==="YZX"){let H=X*Y,F=X*U,G=W*Y,V=W*U;$[0]=Y*N,$[4]=V-H*q,$[8]=G*q+F,$[1]=q,$[5]=X*N,$[9]=-W*N,$[2]=-U*N,$[6]=F*q+G,$[10]=H-V*q}else if(Q.order==="XZY"){let H=X*Y,F=X*U,G=W*Y,V=W*U;$[0]=Y*N,$[4]=-q,$[8]=U*N,$[1]=H*q+V,$[5]=X*N,$[9]=F*q-G,$[2]=G*q-F,$[6]=W*N,$[10]=V*q+H}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(Q){return this.compose(gY,Q,pY)}lookAt(Q,$,J){let Z=this.elements;if(S8.subVectors(Q,$),S8.lengthSq()===0)S8.z=1;if(S8.normalize(),s9.crossVectors(J,S8),s9.lengthSq()===0){if(Math.abs(J.z)===1)S8.x+=0.0001;else S8.z+=0.0001;S8.normalize(),s9.crossVectors(J,S8)}return s9.normalize(),f$.crossVectors(S8,s9),Z[0]=s9.x,Z[4]=f$.x,Z[8]=S8.x,Z[1]=s9.y,Z[5]=f$.y,Z[9]=S8.y,Z[2]=s9.z,Z[6]=f$.z,Z[10]=S8.z,this}multiply(Q){return this.multiplyMatrices(this,Q)}premultiply(Q){return this.multiplyMatrices(Q,this)}multiplyMatrices(Q,$){let J=Q.elements,Z=$.elements,K=this.elements,X=J[0],W=J[4],Y=J[8],U=J[12],N=J[1],q=J[5],H=J[9],F=J[13],G=J[2],V=J[6],L=J[10],z=J[14],D=J[3],M=J[7],P=J[11],C=J[15],_=Z[0],I=Z[4],k=Z[8],B=Z[12],S=Z[1],g=Z[5],w=Z[9],f=Z[13],j=Z[2],y=Z[6],p=Z[10],u=Z[14],h=Z[3],i=Z[7],m=Z[11],n=Z[15];return K[0]=X*_+W*S+Y*j+U*h,K[4]=X*I+W*g+Y*y+U*i,K[8]=X*k+W*w+Y*p+U*m,K[12]=X*B+W*f+Y*u+U*n,K[1]=N*_+q*S+H*j+F*h,K[5]=N*I+q*g+H*y+F*i,K[9]=N*k+q*w+H*p+F*m,K[13]=N*B+q*f+H*u+F*n,K[2]=G*_+V*S+L*j+z*h,K[6]=G*I+V*g+L*y+z*i,K[10]=G*k+V*w+L*p+z*m,K[14]=G*B+V*f+L*u+z*n,K[3]=D*_+M*S+P*j+C*h,K[7]=D*I+M*g+P*y+C*i,K[11]=D*k+M*w+P*p+C*m,K[15]=D*B+M*f+P*u+C*n,this}multiplyScalar(Q){let $=this.elements;return $[0]*=Q,$[4]*=Q,$[8]*=Q,$[12]*=Q,$[1]*=Q,$[5]*=Q,$[9]*=Q,$[13]*=Q,$[2]*=Q,$[6]*=Q,$[10]*=Q,$[14]*=Q,$[3]*=Q,$[7]*=Q,$[11]*=Q,$[15]*=Q,this}determinant(){let Q=this.elements,$=Q[0],J=Q[4],Z=Q[8],K=Q[12],X=Q[1],W=Q[5],Y=Q[9],U=Q[13],N=Q[2],q=Q[6],H=Q[10],F=Q[14],G=Q[3],V=Q[7],L=Q[11],z=Q[15],D=Y*F-U*H,M=W*F-U*q,P=W*H-Y*q,C=X*F-U*N,_=X*H-Y*N,I=X*q-W*N;return $*(V*D-L*M+z*P)-J*(G*D-L*C+z*_)+Z*(G*M-V*C+z*I)-K*(G*P-V*_+L*I)}determinantAffine(){let Q=this.elements,$=Q[0],J=Q[4],Z=Q[8],K=Q[1],X=Q[5],W=Q[9],Y=Q[2],U=Q[6],N=Q[10];return $*(X*N-W*U)-J*(K*N-W*Y)+Z*(K*U-X*Y)}transpose(){let Q=this.elements,$;return $=Q[1],Q[1]=Q[4],Q[4]=$,$=Q[2],Q[2]=Q[8],Q[8]=$,$=Q[6],Q[6]=Q[9],Q[9]=$,$=Q[3],Q[3]=Q[12],Q[12]=$,$=Q[7],Q[7]=Q[13],Q[13]=$,$=Q[11],Q[11]=Q[14],Q[14]=$,this}setPosition(Q,$,J){let Z=this.elements;if(Q.isVector3)Z[12]=Q.x,Z[13]=Q.y,Z[14]=Q.z;else Z[12]=Q,Z[13]=$,Z[14]=J;return this}invert(){let Q=this.elements,$=Q[0],J=Q[1],Z=Q[2],K=Q[3],X=Q[4],W=Q[5],Y=Q[6],U=Q[7],N=Q[8],q=Q[9],H=Q[10],F=Q[11],G=Q[12],V=Q[13],L=Q[14],z=Q[15],D=$*W-J*X,M=$*Y-Z*X,P=$*U-K*X,C=J*Y-Z*W,_=J*U-K*W,I=Z*U-K*Y,k=N*V-q*G,B=N*L-H*G,S=N*z-F*G,g=q*L-H*V,w=q*z-F*V,f=H*z-F*L,j=D*f-M*w+P*g+C*S-_*B+I*k;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/j;return Q[0]=(W*f-Y*w+U*g)*y,Q[1]=(Z*w-J*f-K*g)*y,Q[2]=(V*I-L*_+z*C)*y,Q[3]=(H*_-q*I-F*C)*y,Q[4]=(Y*S-X*f-U*B)*y,Q[5]=($*f-Z*S+K*B)*y,Q[6]=(L*P-G*I-z*M)*y,Q[7]=(N*I-H*P+F*M)*y,Q[8]=(X*w-W*S+U*k)*y,Q[9]=(J*S-$*w-K*k)*y,Q[10]=(G*_-V*P+z*D)*y,Q[11]=(q*P-N*_-F*D)*y,Q[12]=(W*B-X*g-Y*k)*y,Q[13]=($*g-J*B+Z*k)*y,Q[14]=(V*M-G*C-L*D)*y,Q[15]=(N*C-q*M+H*D)*y,this}scale(Q){let $=this.elements,J=Q.x,Z=Q.y,K=Q.z;return $[0]*=J,$[4]*=Z,$[8]*=K,$[1]*=J,$[5]*=Z,$[9]*=K,$[2]*=J,$[6]*=Z,$[10]*=K,$[3]*=J,$[7]*=Z,$[11]*=K,this}getMaxScaleOnAxis(){let Q=this.elements,$=Q[0]*Q[0]+Q[1]*Q[1]+Q[2]*Q[2],J=Q[4]*Q[4]+Q[5]*Q[5]+Q[6]*Q[6],Z=Q[8]*Q[8]+Q[9]*Q[9]+Q[10]*Q[10];return Math.sqrt(Math.max($,J,Z))}makeTranslation(Q,$,J){if(Q.isVector3)this.set(1,0,0,Q.x,0,1,0,Q.y,0,0,1,Q.z,0,0,0,1);else this.set(1,0,0,Q,0,1,0,$,0,0,1,J,0,0,0,1);return this}makeRotationX(Q){let $=Math.cos(Q),J=Math.sin(Q);return this.set(1,0,0,0,0,$,-J,0,0,J,$,0,0,0,0,1),this}makeRotationY(Q){let $=Math.cos(Q),J=Math.sin(Q);return this.set($,0,J,0,0,1,0,0,-J,0,$,0,0,0,0,1),this}makeRotationZ(Q){let $=Math.cos(Q),J=Math.sin(Q);return this.set($,-J,0,0,J,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(Q,$){let J=Math.cos($),Z=Math.sin($),K=1-J,X=Q.x,W=Q.y,Y=Q.z,U=K*X,N=K*W;return this.set(U*X+J,U*W-Z*Y,U*Y+Z*W,0,U*W+Z*Y,N*W+J,N*Y-Z*X,0,U*Y-Z*W,N*Y+Z*X,K*Y*Y+J,0,0,0,0,1),this}makeScale(Q,$,J){return this.set(Q,0,0,0,0,$,0,0,0,0,J,0,0,0,0,1),this}makeShear(Q,$,J,Z,K,X){return this.set(1,J,K,0,Q,1,X,0,$,Z,1,0,0,0,0,1),this}compose(Q,$,J){let Z=this.elements,K=$._x,X=$._y,W=$._z,Y=$._w,U=K+K,N=X+X,q=W+W,H=K*U,F=K*N,G=K*q,V=X*N,L=X*q,z=W*q,D=Y*U,M=Y*N,P=Y*q,C=J.x,_=J.y,I=J.z;return Z[0]=(1-(V+z))*C,Z[1]=(F+P)*C,Z[2]=(G-M)*C,Z[3]=0,Z[4]=(F-P)*_,Z[5]=(1-(H+z))*_,Z[6]=(L+D)*_,Z[7]=0,Z[8]=(G+M)*I,Z[9]=(L-D)*I,Z[10]=(1-(H+V))*I,Z[11]=0,Z[12]=Q.x,Z[13]=Q.y,Z[14]=Q.z,Z[15]=1,this}decompose(Q,$,J){let Z=this.elements;Q.x=Z[12],Q.y=Z[13],Q.z=Z[14];let K=this.determinantAffine();if(K===0)return J.set(1,1,1),$.identity(),this;let X=u7.set(Z[0],Z[1],Z[2]).length(),W=u7.set(Z[4],Z[5],Z[6]).length(),Y=u7.set(Z[8],Z[9],Z[10]).length();if(K<0)X=-X;$9.copy(this);let U=1/X,N=1/W,q=1/Y;return $9.elements[0]*=U,$9.elements[1]*=U,$9.elements[2]*=U,$9.elements[4]*=N,$9.elements[5]*=N,$9.elements[6]*=N,$9.elements[8]*=q,$9.elements[9]*=q,$9.elements[10]*=q,$.setFromRotationMatrix($9),J.x=X,J.y=W,J.z=Y,this}makePerspective(Q,$,J,Z,K,X,W=2000,Y=!1){let U=this.elements,N=2*K/($-Q),q=2*K/(J-Z),H=($+Q)/($-Q),F=(J+Z)/(J-Z),G,V;if(Y)G=K/(X-K),V=X*K/(X-K);else if(W===2000)G=-(X+K)/(X-K),V=-2*X*K/(X-K);else if(W===2001)G=-X/(X-K),V=-X*K/(X-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return U[0]=N,U[4]=0,U[8]=H,U[12]=0,U[1]=0,U[5]=q,U[9]=F,U[13]=0,U[2]=0,U[6]=0,U[10]=G,U[14]=V,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(Q,$,J,Z,K,X,W=2000,Y=!1){let U=this.elements,N=2/($-Q),q=2/(J-Z),H=-($+Q)/($-Q),F=-(J+Z)/(J-Z),G,V;if(Y)G=1/(X-K),V=X/(X-K);else if(W===2000)G=-2/(X-K),V=-(X+K)/(X-K);else if(W===2001)G=-1/(X-K),V=-K/(X-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return U[0]=N,U[4]=0,U[8]=0,U[12]=H,U[1]=0,U[5]=q,U[9]=0,U[13]=F,U[2]=0,U[6]=0,U[10]=G,U[14]=V,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(Q){let $=this.elements,J=Q.elements;for(let Z=0;Z<16;Z++)if($[Z]!==J[Z])return!1;return!0}fromArray(Q,$=0){for(let J=0;J<16;J++)this.elements[J]=Q[J+$];return this}toArray(Q=[],$=0){let J=this.elements;return Q[$]=J[0],Q[$+1]=J[1],Q[$+2]=J[2],Q[$+3]=J[3],Q[$+4]=J[4],Q[$+5]=J[5],Q[$+6]=J[6],Q[$+7]=J[7],Q[$+8]=J[8],Q[$+9]=J[9],Q[$+10]=J[10],Q[$+11]=J[11],Q[$+12]=J[12],Q[$+13]=J[13],Q[$+14]=J[14],Q[$+15]=J[15],Q}}var u7=new A,$9=new M6,gY=new A(0,0,0),pY=new A(1,1,1),s9=new A,f$=new A,S8=new A,BX=new M6,MX=new d8;class U8{constructor(Q=0,$=0,J=0,Z=U8.DEFAULT_ORDER){this.isEuler=!0,this._x=Q,this._y=$,this._z=J,this._order=Z}get x(){return this._x}set x(Q){this._x=Q,this._onChangeCallback()}get y(){return this._y}set y(Q){this._y=Q,this._onChangeCallback()}get z(){return this._z}set z(Q){this._z=Q,this._onChangeCallback()}get order(){return this._order}set order(Q){this._order=Q,this._onChangeCallback()}set(Q,$,J,Z=this._order){return this._x=Q,this._y=$,this._z=J,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(Q){return this._x=Q._x,this._y=Q._y,this._z=Q._z,this._order=Q._order,this._onChangeCallback(),this}setFromRotationMatrix(Q,$=this._order,J=!0){let Z=Q.elements,K=Z[0],X=Z[4],W=Z[8],Y=Z[1],U=Z[5],N=Z[9],q=Z[2],H=Z[6],F=Z[10];switch($){case"XYZ":if(this._y=Math.asin(U6(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-N,F),this._z=Math.atan2(-X,K);else this._x=Math.atan2(H,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-U6(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(W,F),this._z=Math.atan2(Y,U);else this._y=Math.atan2(-q,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(U6(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(-q,F),this._z=Math.atan2(-X,U);else this._y=0,this._z=Math.atan2(Y,K);break;case"ZYX":if(this._y=Math.asin(-U6(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(H,F),this._z=Math.atan2(Y,K);else this._x=0,this._z=Math.atan2(-X,U);break;case"YZX":if(this._z=Math.asin(U6(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-N,U),this._y=Math.atan2(-q,K);else this._x=0,this._y=Math.atan2(W,F);break;case"XZY":if(this._z=Math.asin(-U6(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(H,U),this._y=Math.atan2(W,K);else this._x=Math.atan2(-N,F),this._y=0;break;default:a0("Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,J===!0)this._onChangeCallback();return this}setFromQuaternion(Q,$,J){return BX.makeRotationFromQuaternion(Q),this.setFromRotationMatrix(BX,$,J)}setFromVector3(Q,$=this._order){return this.set(Q.x,Q.y,Q.z,$)}reorder(Q){return MX.setFromEuler(this),this.setFromQuaternion(MX,Q)}equals(Q){return Q._x===this._x&&Q._y===this._y&&Q._z===this._z&&Q._order===this._order}fromArray(Q){if(this._x=Q[0],this._y=Q[1],this._z=Q[2],Q[3]!==void 0)this._order=Q[3];return this._onChangeCallback(),this}toArray(Q=[],$=0){return Q[$]=this._x,Q[$+1]=this._y,Q[$+2]=this._z,Q[$+3]=this._order,Q}_onChange(Q){return this._onChangeCallback=Q,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}U8.DEFAULT_ORDER="XYZ";class X${constructor(){this.mask=1}set(Q){this.mask=(1<<Q|0)>>>0}enable(Q){this.mask|=1<<Q|0}enableAll(){this.mask=-1}toggle(Q){this.mask^=1<<Q|0}disable(Q){this.mask&=~(1<<Q|0)}disableAll(){this.mask=0}test(Q){return(this.mask&Q.mask)!==0}isEnabled(Q){return(this.mask&(1<<Q|0))!==0}}var mY=0,PX=new A,d7=new d8,A9=new M6,h$=new A,SQ=new A,uY=new A,dY=new d8,CX=new A(1,0,0),wX=new A(0,1,0),IX=new A(0,0,1),_X={type:"added"},lY={type:"removed"},l7={type:"childadded",child:null},MZ={type:"childremoved",child:null},PZ=!0,CZ=!0;class Y8 extends k9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:mY++}),this.uuid=b9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Y8.DEFAULT_UP.clone();let Q=new A,$=new U8,J=new d8,Z=new A(1,1,1);function K(){J.setFromEuler($,!1)}function X(){$.setFromQuaternion(J,void 0,!1)}$._onChange(K),J._onChange(X),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:Q},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:J},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new M6},normalMatrix:{value:new K6}}),this.matrix=new M6,this.matrixWorld=new M6,this.matrixAutoUpdate=PZ,this.matrixWorldAutoUpdate=CZ,this.matrixWorldNeedsUpdate=!1,this.layers=new X$,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(Q){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(Q),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(Q){return this.quaternion.premultiply(Q),this}setRotationFromAxisAngle(Q,$){this.quaternion.setFromAxisAngle(Q,$)}setRotationFromEuler(Q){this.quaternion.setFromEuler(Q,!0)}setRotationFromMatrix(Q){this.quaternion.setFromRotationMatrix(Q)}setRotationFromQuaternion(Q){this.quaternion.copy(Q)}rotateOnAxis(Q,$){return d7.setFromAxisAngle(Q,$),this.quaternion.multiply(d7),this}rotateOnWorldAxis(Q,$){return d7.setFromAxisAngle(Q,$),this.quaternion.premultiply(d7),this}rotateX(Q){return this.rotateOnAxis(CX,Q)}rotateY(Q){return this.rotateOnAxis(wX,Q)}rotateZ(Q){return this.rotateOnAxis(IX,Q)}translateOnAxis(Q,$){return PX.copy(Q).applyQuaternion(this.quaternion),this.position.add(PX.multiplyScalar($)),this}translateX(Q){return this.translateOnAxis(CX,Q)}translateY(Q){return this.translateOnAxis(wX,Q)}translateZ(Q){return this.translateOnAxis(IX,Q)}localToWorld(Q){return this.updateWorldMatrix(!0,!1),Q.applyMatrix4(this.matrixWorld)}worldToLocal(Q){return this.updateWorldMatrix(!0,!1),Q.applyMatrix4(A9.copy(this.matrixWorld).invert())}lookAt(Q,$,J){if(Q.isVector3)h$.copy(Q);else h$.set(Q,$,J);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),SQ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)A9.lookAt(SQ,h$,this.up);else A9.lookAt(h$,SQ,this.up);if(this.quaternion.setFromRotationMatrix(A9),Z)A9.extractRotation(Z.matrixWorld),d7.setFromRotationMatrix(A9),this.quaternion.premultiply(d7.invert())}add(Q){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(Q===this)return i0("Object3D.add: object can't be added as a child of itself.",Q),this;if(Q&&Q.isObject3D)Q.removeFromParent(),Q.parent=this,this.children.push(Q),Q.dispatchEvent(_X),l7.child=Q,this.dispatchEvent(l7),l7.child=null;else i0("Object3D.add: object not an instance of THREE.Object3D.",Q);return this}remove(Q){if(arguments.length>1){for(let J=0;J<arguments.length;J++)this.remove(arguments[J]);return this}let $=this.children.indexOf(Q);if($!==-1)Q.parent=null,this.children.splice($,1),Q.dispatchEvent(lY),MZ.child=Q,this.dispatchEvent(MZ),MZ.child=null;return this}removeFromParent(){let Q=this.parent;if(Q!==null)Q.remove(this);return this}clear(){return this.remove(...this.children)}attach(Q){if(this.updateWorldMatrix(!0,!1),A9.copy(this.matrixWorld).invert(),Q.parent!==null)Q.parent.updateWorldMatrix(!0,!1),A9.multiply(Q.parent.matrixWorld);return Q.applyMatrix4(A9),Q.removeFromParent(),Q.parent=this,this.children.push(Q),Q.updateWorldMatrix(!1,!0),Q.dispatchEvent(_X),l7.child=Q,this.dispatchEvent(l7),l7.child=null,this}getObjectById(Q){return this.getObjectByProperty("id",Q)}getObjectByName(Q){return this.getObjectByProperty("name",Q)}getObjectByProperty(Q,$){if(this[Q]===$)return this;for(let J=0,Z=this.children.length;J<Z;J++){let X=this.children[J].getObjectByProperty(Q,$);if(X!==void 0)return X}return}getObjectsByProperty(Q,$,J=[]){if(this[Q]===$)J.push(this);let Z=this.children;for(let K=0,X=Z.length;K<X;K++)Z[K].getObjectsByProperty(Q,$,J);return J}getWorldPosition(Q){return this.updateWorldMatrix(!0,!1),Q.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(Q){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(SQ,Q,uY),Q}getWorldScale(Q){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(SQ,dY,Q),Q}getWorldDirection(Q){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return Q.set($[8],$[9],$[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(Q){Q(this);let $=this.children;for(let J=0,Z=$.length;J<Z;J++)$[J].traverse(Q)}traverseVisible(Q){if(this.visible===!1)return;Q(this);let $=this.children;for(let J=0,Z=$.length;J<Z;J++)$[J].traverseVisible(Q)}traverseAncestors(Q){let $=this.parent;if($!==null)Q($),$.traverseAncestors(Q)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let Q=this.pivot;if(Q!==null){let{x:$,y:J,z:Z}=Q,K=this.matrix.elements;K[12]+=$-K[0]*$-K[4]*J-K[8]*Z,K[13]+=J-K[1]*$-K[5]*J-K[9]*Z,K[14]+=Z-K[2]*$-K[6]*J-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(Q){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Q){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Q=!0}let $=this.children;for(let J=0,Z=$.length;J<Z;J++)$[J].updateMatrixWorld(Q)}updateWorldMatrix(Q,$,J=!1){let Z=this.parent;if(Q===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)J=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}if($===!0){let K=this.children;for(let X=0,W=K.length;X<W;X++)K[X].updateWorldMatrix(!1,!0,J)}return J}toJSON(Q){let $=Q===void 0||typeof Q==="string",J={};if($)Q={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},J.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(Q)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((W)=>({...W,boundingBox:W.boundingBox?W.boundingBox.toJSON():void 0,boundingSphere:W.boundingSphere?W.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((W)=>({...W})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(Q),Z.indirectTexture=this._indirectTexture.toJSON(Q),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(Q);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(W,Y){if(W[Y.uuid]===void 0)W[Y.uuid]=Y.toJSON(Q);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(Q).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(Q).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(Q.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let Y=W.shapes;if(Array.isArray(Y))for(let U=0,N=Y.length;U<N;U++){let q=Y[U];K(Q.shapes,q)}else K(Q.shapes,Y)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(Q.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let Y=0,U=this.material.length;Y<U;Y++)W.push(K(Q.materials,this.material[Y]));Z.material=W}else Z.material=K(Q.materials,this.material);if(this.children.length>0){Z.children=[];for(let W=0;W<this.children.length;W++)Z.children.push(this.children[W].toJSON(Q).object)}if(this.animations.length>0){Z.animations=[];for(let W=0;W<this.animations.length;W++){let Y=this.animations[W];Z.animations.push(K(Q.animations,Y))}}if($){let W=X(Q.geometries),Y=X(Q.materials),U=X(Q.textures),N=X(Q.images),q=X(Q.shapes),H=X(Q.skeletons),F=X(Q.animations),G=X(Q.nodes);if(W.length>0)J.geometries=W;if(Y.length>0)J.materials=Y;if(U.length>0)J.textures=U;if(N.length>0)J.images=N;if(q.length>0)J.shapes=q;if(H.length>0)J.skeletons=H;if(F.length>0)J.animations=F;if(G.length>0)J.nodes=G}return J.object=Z,J;function X(W){let Y=[];for(let U in W){let N=W[U];delete N.metadata,Y.push(N)}return Y}}clone(Q){return new this.constructor().copy(this,Q)}copy(Q,$=!0){if(this.name=Q.name,this.up.copy(Q.up),this.position.copy(Q.position),this.rotation.order=Q.rotation.order,this.quaternion.copy(Q.quaternion),this.scale.copy(Q.scale),this.pivot=Q.pivot!==null?Q.pivot.clone():null,this.matrix.copy(Q.matrix),this.matrixWorld.copy(Q.matrixWorld),this.matrixAutoUpdate=Q.matrixAutoUpdate,this.matrixWorldAutoUpdate=Q.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=Q.matrixWorldNeedsUpdate,this.layers.mask=Q.layers.mask,this.visible=Q.visible,this.castShadow=Q.castShadow,this.receiveShadow=Q.receiveShadow,this.frustumCulled=Q.frustumCulled,this.renderOrder=Q.renderOrder,this.static=Q.static,this.animations=Q.animations.slice(),this.userData=JSON.parse(JSON.stringify(Q.userData)),$===!0)for(let J=0;J<Q.children.length;J++){let Z=Q.children[J];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return V9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),PZ}static set DEFAULT_MATRIX_AUTO_UPDATE(Q){V9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),PZ=Q}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return V9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),CZ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(Q){V9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),CZ=Q}}Y8.DEFAULT_UP=new A(0,1,0);class $6 extends Y8{constructor(){super();this.isGroup=!0,this.type="Group"}}var cY={type:"move"};class W${constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new $6,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new $6,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new $6,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(Q){if(this._targetRay!==null)this._targetRay.dispatchEvent(Q);if(this._grip!==null)this._grip.dispatchEvent(Q);if(this._hand!==null)this._hand.dispatchEvent(Q);return this}connect(Q){if(Q&&Q.hand){let $=this._hand;if($)for(let J of Q.hand.values())this._getHandJoint($,J)}return this.dispatchEvent({type:"connected",data:Q}),this}disconnect(Q){if(this.dispatchEvent({type:"disconnected",data:Q}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(Q,$,J){let Z=null,K=null,X=null,W=this._targetRay,Y=this._grip,U=this._hand;if(Q&&$.session.visibilityState!=="visible-blurred"){if(U&&Q.hand){X=!0;for(let V of Q.hand.values()){let L=$.getJointPose(V,J),z=this._getHandJoint(U,V);if(L!==null)z.matrix.fromArray(L.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.matrixWorldNeedsUpdate=!0,z.jointRadius=L.radius;z.visible=L!==null}let N=U.joints["index-finger-tip"],q=U.joints["thumb-tip"],H=N.position.distanceTo(q.position),F=0.02,G=0.005;if(U.inputState.pinching&&H>F+G)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:Q.handedness,target:this});else if(!U.inputState.pinching&&H<=F-G)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:Q.handedness,target:this})}else if(Y!==null&&Q.gripSpace){if(K=$.getPose(Q.gripSpace,J),K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:Q,target:this})}}if(W!==null){if(Z=$.getPose(Q.targetRaySpace,J),Z===null&&K!==null)Z=K;if(Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(cY)}}}if(W!==null)W.visible=Z!==null;if(Y!==null)Y.visible=K!==null;if(U!==null)U.visible=X!==null;return this}_getHandJoint(Q,$){if(Q.joints[$.jointName]===void 0){let J=new $6;J.matrixAutoUpdate=!1,J.visible=!1,Q.joints[$.jointName]=J,Q.add(J)}return Q.joints[$.jointName]}}var KU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},J9={h:0,s:0,l:0},D7={h:0,s:0,l:0};function wZ(Q,$,J){if(J<0)J+=1;if(J>1)J-=1;if(J<0.16666666666666666)return Q+($-Q)*6*J;if(J<0.5)return $;if(J<0.6666666666666666)return Q+($-Q)*6*(0.6666666666666666-J);return Q}class Z6{constructor(Q,$,J){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(Q,$,J)}set(Q,$,J){if($===void 0&&J===void 0){let Z=Q;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(Q,$,J);return this}setScalar(Q){return this.r=Q,this.g=Q,this.b=Q,this}setHex(Q,$="srgb"){return Q=Math.floor(Q),this.r=(Q>>16&255)/255,this.g=(Q>>8&255)/255,this.b=(Q&255)/255,E6.colorSpaceToWorking(this,$),this}setRGB(Q,$,J,Z=E6.workingColorSpace){return this.r=Q,this.g=$,this.b=J,E6.colorSpaceToWorking(this,Z),this}setHSL(Q,$,J,Z=E6.workingColorSpace){if(Q=rK(Q,1),$=U6($,0,1),J=U6(J,0,1),$===0)this.r=this.g=this.b=J;else{let K=J<=0.5?J*(1+$):J+$-J*$,X=2*J-K;this.r=wZ(X,K,Q+0.3333333333333333),this.g=wZ(X,K,Q),this.b=wZ(X,K,Q-0.3333333333333333)}return E6.colorSpaceToWorking(this,Z),this}setStyle(Q,$="srgb"){function J(K){if(K===void 0)return;if(parseFloat(K)<1)a0("Color: Alpha component of "+Q+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(Q)){let K,X=Z[1],W=Z[2];switch(X){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return J(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,$);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return J(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,$);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return J(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,$);break;default:a0("Color: Unknown color model "+Q)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(Q)){let K=Z[1],X=K.length;if(X===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,$);else if(X===6)return this.setHex(parseInt(K,16),$);else a0("Color: Invalid hex color "+Q)}else if(Q&&Q.length>0)return this.setColorName(Q,$);return this}setColorName(Q,$="srgb"){let J=KU[Q.toLowerCase()];if(J!==void 0)this.setHex(J,$);else a0("Color: Unknown color "+Q);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(Q){return this.r=Q.r,this.g=Q.g,this.b=Q.b,this}copySRGBToLinear(Q){return this.r=y9(Q.r),this.g=y9(Q.g),this.b=y9(Q.b),this}copyLinearToSRGB(Q){return this.r=XQ(Q.r),this.g=XQ(Q.g),this.b=XQ(Q.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(Q="srgb"){return E6.workingToColorSpace(E8.copy(this),Q),Math.round(U6(E8.r*255,0,255))*65536+Math.round(U6(E8.g*255,0,255))*256+Math.round(U6(E8.b*255,0,255))}getHexString(Q="srgb"){return("000000"+this.getHex(Q).toString(16)).slice(-6)}getHSL(Q,$=E6.workingColorSpace){E6.workingToColorSpace(E8.copy(this),$);let{r:J,g:Z,b:K}=E8,X=Math.max(J,Z,K),W=Math.min(J,Z,K),Y,U,N=(W+X)/2;if(W===X)Y=0,U=0;else{let q=X-W;switch(U=N<=0.5?q/(X+W):q/(2-X-W),X){case J:Y=(Z-K)/q+(Z<K?6:0);break;case Z:Y=(K-J)/q+2;break;case K:Y=(J-Z)/q+4;break}Y/=6}return Q.h=Y,Q.s=U,Q.l=N,Q}getRGB(Q,$=E6.workingColorSpace){return E6.workingToColorSpace(E8.copy(this),$),Q.r=E8.r,Q.g=E8.g,Q.b=E8.b,Q}getStyle(Q="srgb"){E6.workingToColorSpace(E8.copy(this),Q);let{r:$,g:J,b:Z}=E8;if(Q!=="srgb")return`color(${Q} ${$.toFixed(3)} ${J.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(J*255)},${Math.round(Z*255)})`}offsetHSL(Q,$,J){return this.getHSL(J9),this.setHSL(J9.h+Q,J9.s+$,J9.l+J)}add(Q){return this.r+=Q.r,this.g+=Q.g,this.b+=Q.b,this}addColors(Q,$){return this.r=Q.r+$.r,this.g=Q.g+$.g,this.b=Q.b+$.b,this}addScalar(Q){return this.r+=Q,this.g+=Q,this.b+=Q,this}sub(Q){return this.r=Math.max(0,this.r-Q.r),this.g=Math.max(0,this.g-Q.g),this.b=Math.max(0,this.b-Q.b),this}multiply(Q){return this.r*=Q.r,this.g*=Q.g,this.b*=Q.b,this}multiplyScalar(Q){return this.r*=Q,this.g*=Q,this.b*=Q,this}lerp(Q,$){return this.r+=(Q.r-this.r)*$,this.g+=(Q.g-this.g)*$,this.b+=(Q.b-this.b)*$,this}lerpColors(Q,$,J){return this.r=Q.r+($.r-Q.r)*J,this.g=Q.g+($.g-Q.g)*J,this.b=Q.b+($.b-Q.b)*J,this}lerpHSL(Q,$){if(this.getHSL(J9),Q.getHSL(D7),J9.s===0)J9.h=D7.h;if(D7.s===0)D7.h=J9.h;let J=uQ(J9.h,D7.h,$),Z=uQ(J9.s,D7.s,$),K=uQ(J9.l,D7.l,$);return this.setHSL(J,Z,K),this}setFromVector3(Q){return this.r=Q.x,this.g=Q.y,this.b=Q.z,this}applyMatrix3(Q){let $=this.r,J=this.g,Z=this.b,K=Q.elements;return this.r=K[0]*$+K[3]*J+K[6]*Z,this.g=K[1]*$+K[4]*J+K[7]*Z,this.b=K[2]*$+K[5]*J+K[8]*Z,this}equals(Q){return Q.r===this.r&&Q.g===this.g&&Q.b===this.b}fromArray(Q,$=0){return this.r=Q[$],this.g=Q[$+1],this.b=Q[$+2],this}toArray(Q=[],$=0){return Q[$]=this.r,Q[$+1]=this.g,Q[$+2]=this.b,Q}fromBufferAttribute(Q,$){return this.r=Q.getX($),this.g=Q.getY($),this.b=Q.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var E8=new Z6;Z6.NAMES=KU;class DQ extends Y8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new U8,this.environmentIntensity=1,this.environmentRotation=new U8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(Q,$){return super.copy(Q,$),this.background=Q.background!==null?Q.background.clone():null,this.environment=Q.environment!==null?Q.environment.clone():null,this.fog=Q.fog!==null?Q.fog.clone():null,this.backgroundBlurriness=Q.backgroundBlurriness,this.backgroundIntensity=Q.backgroundIntensity,this.backgroundRotation.copy(Q.backgroundRotation),this.environmentIntensity=Q.environmentIntensity,this.environmentRotation.copy(Q.environmentRotation),this.overrideMaterial=Q.overrideMaterial!==null?Q.overrideMaterial.clone():null,this.matrixAutoUpdate=Q.matrixAutoUpdate,this}toJSON(Q){let $=super.toJSON(Q);if(this.fog!==null)$.object.fog=this.fog.toJSON();return $.object.backgroundBlurriness=this.backgroundBlurriness,$.object.backgroundIntensity=this.backgroundIntensity,$.object.backgroundRotation=this.backgroundRotation.toArray(),$.object.environmentIntensity=this.environmentIntensity,$.object.environmentRotation=this.environmentRotation.toArray(),$}}var Z9=new A,T9=new A,IZ=new A,S9=new A,c7=new A,n7=new A,AX=new A,_Z=new A,AZ=new A,TZ=new A,SZ=new b6,jZ=new b6,vZ=new b6;class G9{constructor(Q=new A,$=new A,J=new A){this.a=Q,this.b=$,this.c=J}static getNormal(Q,$,J,Z){Z.subVectors(J,$),Z9.subVectors(Q,$),Z.cross(Z9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(Q,$,J,Z,K){Z9.subVectors(Z,$),T9.subVectors(J,$),IZ.subVectors(Q,$);let X=Z9.dot(Z9),W=Z9.dot(T9),Y=Z9.dot(IZ),U=T9.dot(T9),N=T9.dot(IZ),q=X*U-W*W;if(q===0)return K.set(0,0,0),null;let H=1/q,F=(U*Y-W*N)*H,G=(X*N-W*Y)*H;return K.set(1-F-G,G,F)}static containsPoint(Q,$,J,Z){if(this.getBarycoord(Q,$,J,Z,S9)===null)return!1;return S9.x>=0&&S9.y>=0&&S9.x+S9.y<=1}static getInterpolation(Q,$,J,Z,K,X,W,Y){if(this.getBarycoord(Q,$,J,Z,S9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(K,S9.x),Y.addScaledVector(X,S9.y),Y.addScaledVector(W,S9.z),Y}static getInterpolatedAttribute(Q,$,J,Z,K,X){return SZ.setScalar(0),jZ.setScalar(0),vZ.setScalar(0),SZ.fromBufferAttribute(Q,$),jZ.fromBufferAttribute(Q,J),vZ.fromBufferAttribute(Q,Z),X.setScalar(0),X.addScaledVector(SZ,K.x),X.addScaledVector(jZ,K.y),X.addScaledVector(vZ,K.z),X}static isFrontFacing(Q,$,J,Z){return Z9.subVectors(J,$),T9.subVectors(Q,$),Z9.cross(T9).dot(Z)<0}set(Q,$,J){return this.a.copy(Q),this.b.copy($),this.c.copy(J),this}setFromPointsAndIndices(Q,$,J,Z){return this.a.copy(Q[$]),this.b.copy(Q[J]),this.c.copy(Q[Z]),this}setFromAttributeAndIndices(Q,$,J,Z){return this.a.fromBufferAttribute(Q,$),this.b.fromBufferAttribute(Q,J),this.c.fromBufferAttribute(Q,Z),this}clone(){return new this.constructor().copy(this)}copy(Q){return this.a.copy(Q.a),this.b.copy(Q.b),this.c.copy(Q.c),this}getArea(){return Z9.subVectors(this.c,this.b),T9.subVectors(this.a,this.b),Z9.cross(T9).length()*0.5}getMidpoint(Q){return Q.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(Q){return G9.getNormal(this.a,this.b,this.c,Q)}getPlane(Q){return Q.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(Q,$){return G9.getBarycoord(Q,this.a,this.b,this.c,$)}getInterpolation(Q,$,J,Z,K){return G9.getInterpolation(Q,this.a,this.b,this.c,$,J,Z,K)}containsPoint(Q){return G9.containsPoint(Q,this.a,this.b,this.c)}isFrontFacing(Q){return G9.isFrontFacing(this.a,this.b,this.c,Q)}intersectsBox(Q){return Q.intersectsTriangle(this)}closestPointToPoint(Q,$){let J=this.a,Z=this.b,K=this.c,X,W;c7.subVectors(Z,J),n7.subVectors(K,J),_Z.subVectors(Q,J);let Y=c7.dot(_Z),U=n7.dot(_Z);if(Y<=0&&U<=0)return $.copy(J);AZ.subVectors(Q,Z);let N=c7.dot(AZ),q=n7.dot(AZ);if(N>=0&&q<=N)return $.copy(Z);let H=Y*q-N*U;if(H<=0&&Y>=0&&N<=0&&Y-N>0)return X=Y/(Y-N),$.copy(J).addScaledVector(c7,X);TZ.subVectors(Q,K);let F=c7.dot(TZ),G=n7.dot(TZ);if(G>=0&&F<=G)return $.copy(K);let V=F*U-Y*G;if(V<=0&&U>=0&&G<=0)return W=U/(U-G),$.copy(J).addScaledVector(n7,W);let L=N*G-F*q;if(L<=0&&q-N>=0&&F-G>=0)return AX.subVectors(K,Z),W=(q-N)/(q-N+(F-G)),$.copy(Z).addScaledVector(AX,W);let z=1/(L+V+H);return X=V*z,W=H*z,$.copy(J).addScaledVector(c7,X).addScaledVector(n7,W)}equals(Q){return Q.a.equals(this.a)&&Q.b.equals(this.b)&&Q.c.equals(this.c)}}class x9{constructor(Q=new A(1/0,1/0,1/0),$=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=Q,this.max=$}set(Q,$){return this.min.copy(Q),this.max.copy($),this}setFromArray(Q){this.makeEmpty();for(let $=0,J=Q.length;$<J;$+=3)this.expandByPoint(K9.fromArray(Q,$));return this}setFromBufferAttribute(Q){this.makeEmpty();for(let $=0,J=Q.count;$<J;$++)this.expandByPoint(K9.fromBufferAttribute(Q,$));return this}setFromPoints(Q){this.makeEmpty();for(let $=0,J=Q.length;$<J;$++)this.expandByPoint(Q[$]);return this}setFromCenterAndSize(Q,$){let J=K9.copy($).multiplyScalar(0.5);return this.min.copy(Q).sub(J),this.max.copy(Q).add(J),this}setFromObject(Q,$=!1){return this.makeEmpty(),this.expandByObject(Q,$)}clone(){return new this.constructor().copy(this)}copy(Q){return this.min.copy(Q.min),this.max.copy(Q.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(Q){return this.isEmpty()?Q.set(0,0,0):Q.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(Q){return this.isEmpty()?Q.set(0,0,0):Q.subVectors(this.max,this.min)}expandByPoint(Q){return this.min.min(Q),this.max.max(Q),this}expandByVector(Q){return this.min.sub(Q),this.max.add(Q),this}expandByScalar(Q){return this.min.addScalar(-Q),this.max.addScalar(Q),this}expandByObject(Q,$=!1){Q.updateWorldMatrix(!1,!1);let J=Q.geometry;if(J!==void 0){let K=J.getAttribute("position");if($===!0&&K!==void 0&&Q.isInstancedMesh!==!0&&Q.isBatchedMesh!==!0)for(let X=0,W=K.count;X<W;X++){if(Q.isMesh===!0)Q.getVertexPosition(X,K9);else K9.fromBufferAttribute(K,X);K9.applyMatrix4(Q.matrixWorld),this.expandByPoint(K9)}else{if(Q.boundingBox!==void 0){if(Q.boundingBox===null)Q.computeBoundingBox();b$.copy(Q.boundingBox)}else{if(J.boundingBox===null)J.computeBoundingBox();b$.copy(J.boundingBox)}b$.applyMatrix4(Q.matrixWorld),this.union(b$)}}let Z=Q.children;for(let K=0,X=Z.length;K<X;K++)this.expandByObject(Z[K],$);return this}containsPoint(Q){return Q.x>=this.min.x&&Q.x<=this.max.x&&Q.y>=this.min.y&&Q.y<=this.max.y&&Q.z>=this.min.z&&Q.z<=this.max.z}containsBox(Q){return this.min.x<=Q.min.x&&Q.max.x<=this.max.x&&this.min.y<=Q.min.y&&Q.max.y<=this.max.y&&this.min.z<=Q.min.z&&Q.max.z<=this.max.z}getParameter(Q,$){return $.set((Q.x-this.min.x)/(this.max.x-this.min.x),(Q.y-this.min.y)/(this.max.y-this.min.y),(Q.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(Q){return Q.max.x>=this.min.x&&Q.min.x<=this.max.x&&Q.max.y>=this.min.y&&Q.min.y<=this.max.y&&Q.max.z>=this.min.z&&Q.min.z<=this.max.z}intersectsSphere(Q){if(Q.isEmpty())return!1;return this.clampPoint(Q.center,K9),K9.distanceToSquared(Q.center)<=Q.radius*Q.radius}intersectsPlane(Q){let $,J;if(Q.normal.x>0)$=Q.normal.x*this.min.x,J=Q.normal.x*this.max.x;else $=Q.normal.x*this.max.x,J=Q.normal.x*this.min.x;if(Q.normal.y>0)$+=Q.normal.y*this.min.y,J+=Q.normal.y*this.max.y;else $+=Q.normal.y*this.max.y,J+=Q.normal.y*this.min.y;if(Q.normal.z>0)$+=Q.normal.z*this.min.z,J+=Q.normal.z*this.max.z;else $+=Q.normal.z*this.max.z,J+=Q.normal.z*this.min.z;return $<=-Q.constant&&J>=-Q.constant}intersectsTriangle(Q){if(this.isEmpty())return!1;if(this.getCenter(jQ),x$.subVectors(this.max,jQ),s7.subVectors(Q.a,jQ),i7.subVectors(Q.b,jQ),o7.subVectors(Q.c,jQ),!yZ(nY,s7,i7,o7,x$))return!1;i9.subVectors(i7,s7),o9.subVectors(o7,i7),z7.subVectors(s7,o7);let $=[0,-i9.z,i9.y,0,-o9.z,o9.y,0,-z7.z,z7.y,i9.z,0,-i9.x,o9.z,0,-o9.x,z7.z,0,-z7.x,-i9.y,i9.x,0,-o9.y,o9.x,0,-z7.y,z7.x,0];if(!yZ($,s7,i7,o7,x$))return!1;return g$.crossVectors(i9,o9),$=[g$.x,g$.y,g$.z],yZ($,s7,i7,o7,x$)}clampPoint(Q,$){return $.copy(Q).clamp(this.min,this.max)}distanceToPoint(Q){return this.clampPoint(Q,K9).distanceTo(Q)}getBoundingSphere(Q){if(this.isEmpty())Q.makeEmpty();else this.getCenter(Q.center),Q.radius=this.getSize(K9).length()*0.5;return Q}intersect(Q){if(this.min.max(Q.min),this.max.min(Q.max),this.isEmpty())this.makeEmpty();return this}union(Q){return this.min.min(Q.min),this.max.max(Q.max),this}applyMatrix4(Q){if(this.isEmpty())return this;return j9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(Q),j9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(Q),j9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(Q),j9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(Q),j9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(Q),j9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(Q),j9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(Q),j9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(Q),this.setFromPoints(j9),this}translate(Q){return this.min.add(Q),this.max.add(Q),this}equals(Q){return Q.min.equals(this.min)&&Q.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(Q){return this.min.fromArray(Q.min),this.max.fromArray(Q.max),this}}var j9=[new A,new A,new A,new A,new A,new A,new A,new A],K9=new A,b$=new x9,s7=new A,i7=new A,o7=new A,i9=new A,o9=new A,z7=new A,jQ=new A,x$=new A,g$=new A,k7=new A,nY=[1,0,0,0,1,0,0,0,1];function yZ(Q,$,J,Z,K){for(let X=0,W=Q.length-3;X<=W;X+=3){k7.fromArray(Q,X);let Y=K.x*Math.abs(k7.x)+K.y*Math.abs(k7.y)+K.z*Math.abs(k7.z),U=$.dot(k7),N=J.dot(k7),q=Z.dot(k7);if(Math.max(-Math.max(U,N,q),Math.min(U,N,q))>Y)return!1}return!0}var a6=new A,p$=new r,sY=0;class W8 extends k9{constructor(Q,$,J=!1){super();if(Array.isArray(Q))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sY++}),this.name="",this.array=Q,this.itemSize=$,this.count=Q!==void 0?Q.length/$:0,this.normalized=J,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=Q!==void 0?BJ(Q):void 0}onUploadCallback(){}set needsUpdate(Q){if(Q===!0)this.version++}setUsage(Q){return this.usage=Q,this}addUpdateRange(Q,$){this.updateRanges.push({start:Q,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(Q){return this.name=Q.name,this.array=new Q.array.constructor(Q.array),this.itemSize=Q.itemSize,this.count=Q.count,this.normalized=Q.normalized,this.usage=Q.usage,this.gpuType=Q.gpuType,this._normalizationScale=Q._normalizationScale,this}copyAt(Q,$,J){Q*=this.itemSize,J*=$.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[Q+Z]=$.array[J+Z];return this}copyArray(Q){return this.array.set(Q),this}applyMatrix3(Q){if(this.itemSize===2)for(let $=0,J=this.count;$<J;$++)p$.fromBufferAttribute(this,$),p$.applyMatrix3(Q),this.setXY($,p$.x,p$.y);else if(this.itemSize===3)for(let $=0,J=this.count;$<J;$++)a6.fromBufferAttribute(this,$),a6.applyMatrix3(Q),this.setXYZ($,a6.x,a6.y,a6.z);return this}applyMatrix4(Q){for(let $=0,J=this.count;$<J;$++)a6.fromBufferAttribute(this,$),a6.applyMatrix4(Q),this.setXYZ($,a6.x,a6.y,a6.z);return this}applyNormalMatrix(Q){for(let $=0,J=this.count;$<J;$++)a6.fromBufferAttribute(this,$),a6.applyNormalMatrix(Q),this.setXYZ($,a6.x,a6.y,a6.z);return this}transformDirection(Q){for(let $=0,J=this.count;$<J;$++)a6.fromBufferAttribute(this,$),a6.transformDirection(Q),this.setXYZ($,a6.x,a6.y,a6.z);return this}set(Q,$=0){return this.array.set(Q,$),this}getComponent(Q,$){let J=this.array[Q*this.itemSize+$];if(this.normalized)J=this._denormalize(J);return J}setComponent(Q,$,J){if(this.normalized)J=this._normalize(J);return this.array[Q*this.itemSize+$]=J,this}getX(Q){let $=this.array[Q*this.itemSize];if(this.normalized)$=this._denormalize($);return $}setX(Q,$){if(this.normalized)$=this._normalize($);return this.array[Q*this.itemSize]=$,this}getY(Q){let $=this.array[Q*this.itemSize+1];if(this.normalized)$=this._denormalize($);return $}setY(Q,$){if(this.normalized)$=this._normalize($);return this.array[Q*this.itemSize+1]=$,this}getZ(Q){let $=this.array[Q*this.itemSize+2];if(this.normalized)$=this._denormalize($);return $}setZ(Q,$){if(this.normalized)$=this._normalize($);return this.array[Q*this.itemSize+2]=$,this}getW(Q){let $=this.array[Q*this.itemSize+3];if(this.normalized)$=this._denormalize($);return $}setW(Q,$){if(this.normalized)$=this._normalize($);return this.array[Q*this.itemSize+3]=$,this}setXY(Q,$,J){if(Q*=this.itemSize,this.normalized)$=this._normalize($),J=this._normalize(J);return this.array[Q+0]=$,this.array[Q+1]=J,this}setXYZ(Q,$,J,Z){if(Q*=this.itemSize,this.normalized)$=this._normalize($),J=this._normalize(J),Z=this._normalize(Z);return this.array[Q+0]=$,this.array[Q+1]=J,this.array[Q+2]=Z,this}setXYZW(Q,$,J,Z,K){if(Q*=this.itemSize,this.normalized)$=this._normalize($),J=this._normalize(J),Z=this._normalize(Z),K=this._normalize(K);return this.array[Q+0]=$,this.array[Q+1]=J,this.array[Q+2]=Z,this.array[Q+3]=K,this}onUpload(Q){return this.onUploadCallback=Q,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let Q={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return Q.name=this.name,Q.usage=this.usage,Q.gpuType=this.gpuType,Q}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(Q){let $=this._normalizationScale;return $!==void 0?Math.max(Q/$,-1):tK(Q,this.array)}_normalize(Q){let $=this._normalizationScale;return $!==void 0?Math.round(Q*$):eK(Q,this.array)}}class U$ extends W8{constructor(Q,$,J){super(new Uint16Array(Q),$,J)}}class Y$ extends W8{constructor(Q,$,J){super(new Uint32Array(Q),$,J)}}class R6 extends W8{constructor(Q,$,J){super(new Float32Array(Q),$,J)}}var iY=new x9,vQ=new A,fZ=new A;class J7{constructor(Q=new A,$=-1){this.isSphere=!0,this.center=Q,this.radius=$}set(Q,$){return this.center.copy(Q),this.radius=$,this}setFromPoints(Q,$){let J=this.center;if($!==void 0)J.copy($);else iY.setFromPoints(Q).getCenter(J);let Z=0;for(let K=0,X=Q.length;K<X;K++)Z=Math.max(Z,J.distanceToSquared(Q[K]));return this.radius=Math.sqrt(Z),this}copy(Q){return this.center.copy(Q.center),this.radius=Q.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(Q){return this.radius>=0&&Q.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(Q){return Q.distanceTo(this.center)-this.radius}intersectsSphere(Q){if(this.isEmpty()||Q.isEmpty())return!1;let $=this.radius+Q.radius;return Q.center.distanceToSquared(this.center)<=$*$}intersectsBox(Q){return Q.intersectsSphere(this)}intersectsPlane(Q){return Math.abs(Q.distanceToPoint(this.center))<=this.radius}clampPoint(Q,$){let J=this.center.distanceToSquared(Q);if($.copy(Q),J>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(Q){if(this.isEmpty())return Q.makeEmpty(),Q;return Q.set(this.center,this.center),Q.expandByScalar(this.radius),Q}applyMatrix4(Q){return this.center.applyMatrix4(Q),this.radius=this.radius*Q.getMaxScaleOnAxis(),this}translate(Q){return this.center.add(Q),this}expandByPoint(Q){if(this.isEmpty())return this.center.copy(Q),this.radius=0,this;vQ.subVectors(Q,this.center);let $=vQ.lengthSq();if($>this.radius*this.radius){let J=Math.sqrt($),Z=(J-this.radius)*0.5;this.center.addScaledVector(vQ,Z/J),this.radius+=Z}return this}union(Q){if(Q.isEmpty())return this;if(this.isEmpty())return this.copy(Q),this;if(this.center.equals(Q.center)===!0)this.radius=Math.max(this.radius,Q.radius);else fZ.subVectors(Q.center,this.center).setLength(Q.radius),this.expandByPoint(vQ.copy(Q.center).add(fZ)),this.expandByPoint(vQ.copy(Q.center).sub(fZ));return this}equals(Q){return Q.center.equals(this.center)&&Q.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(Q){return this.radius=Q.radius,this.center.fromArray(Q.center),this}}var oY=0,x8=new M6,hZ=new Y8,a7=new A,j8=new x9,yQ=new x9,F9=new A,m$=new A,u$=new A;class c6 extends k9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oY++}),this.uuid=b9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(Q){if(Array.isArray(Q))this.index=new((EY(Q))?Y$:U$)(Q,1);else this.index=Q;return this}setIndirect(Q,$=0){return this.indirect=Q,this.indirectOffset=$,this}getIndirect(){return this.indirect}getAttribute(Q){return this.attributes[Q]}setAttribute(Q,$){return this.attributes[Q]=$,this}deleteAttribute(Q){return delete this.attributes[Q],this}hasAttribute(Q){return this.attributes[Q]!==void 0}addGroup(Q,$,J=0){this.groups.push({start:Q,count:$,materialIndex:J})}clearGroups(){this.groups=[]}setDrawRange(Q,$){this.drawRange.start=Q,this.drawRange.count=$}applyMatrix4(Q){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(Q),$.needsUpdate=!0;let J=this.attributes.normal;if(J!==void 0){let K=new K6().getNormalMatrix(Q);J.applyNormalMatrix(K),J.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(Q),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(Q){return x8.makeRotationFromQuaternion(Q),this.applyMatrix4(x8),this}rotateX(Q){return x8.makeRotationX(Q),this.applyMatrix4(x8),this}rotateY(Q){return x8.makeRotationY(Q),this.applyMatrix4(x8),this}rotateZ(Q){return x8.makeRotationZ(Q),this.applyMatrix4(x8),this}translate(Q,$,J){return x8.makeTranslation(Q,$,J),this.applyMatrix4(x8),this}scale(Q,$,J){return x8.makeScale(Q,$,J),this.applyMatrix4(x8),this}lookAt(Q){return hZ.lookAt(Q),hZ.updateMatrix(),this.applyMatrix4(hZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(a7).negate(),this.translate(a7.x,a7.y,a7.z),this}setFromPoints(Q){let $=this.getAttribute("position");if($===void 0){let J=[];for(let Z=0,K=Q.length;Z<K;Z++){let X=Q[Z];J.push(X.x,X.y,X.z||0)}this.setAttribute("position",new R6(J,3))}else{let J=Math.min(Q.length,$.count);for(let Z=0;Z<J;Z++){let K=Q[Z];$.setXYZ(Z,K.x,K.y,K.z||0)}if(Q.length>$.count)a0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");$.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new x9;let Q=this.attributes.position,$=this.morphAttributes.position;if(Q&&Q.isGLBufferAttribute){i0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(Q!==void 0){if(this.boundingBox.setFromBufferAttribute(Q),$)for(let J=0,Z=$.length;J<Z;J++){let K=$[J];if(j8.setFromBufferAttribute(K),this.morphTargetsRelative)m$.addVectors(this.boundingBox.min,j8.min),u$.addVectors(this.boundingBox.max,j8.max),this.boundingBox.expandByPoint(m$),this.boundingBox.expandByPoint(u$);else this.boundingBox.expandByPoint(j8.min),this.boundingBox.expandByPoint(j8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))i0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new J7;let Q=this.attributes.position,$=this.morphAttributes.position;if(Q&&Q.isGLBufferAttribute){i0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(Q){let J=this.boundingSphere.center;if(j8.setFromBufferAttribute(Q),$)for(let K=0,X=$.length;K<X;K++){let W=$[K];if(yQ.setFromBufferAttribute(W),this.morphTargetsRelative)m$.addVectors(j8.min,yQ.min),u$.addVectors(j8.max,yQ.max),j8.expandByPoint(m$),j8.expandByPoint(u$);else j8.expandByPoint(yQ.min),j8.expandByPoint(yQ.max)}j8.getCenter(J);let Z=0;for(let K=0,X=Q.count;K<X;K++)F9.fromBufferAttribute(Q,K),Z=Math.max(Z,J.distanceToSquared(F9));if($)for(let K=0,X=$.length;K<X;K++){let W=$[K],Y=this.morphTargetsRelative;for(let U=0,N=W.count;U<N;U++){if(F9.fromBufferAttribute(W,U),Y)a7.fromBufferAttribute(Q,U),F9.add(a7);Z=Math.max(Z,J.distanceToSquared(F9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))i0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let Q=this.index,$=this.attributes;if(Q===null||$.position===void 0||$.normal===void 0||$.uv===void 0){i0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:J,normal:Z,uv:K}=$,X=this.getAttribute("tangent");if(X===void 0||X.count!==J.count)X=new W8(new Float32Array(4*J.count),4),this.setAttribute("tangent",X);let W=[],Y=[],U=new Uint8Array(J.count);for(let B=0;B<J.count;B++)W[B]=new A,Y[B]=new A;let N=new A,q=new A,H=new A,F=new r,G=new r,V=new r,L=new A,z=new A;function D(B,S,g){U[B]=U[S]=U[g]=1,N.fromBufferAttribute(J,B),q.fromBufferAttribute(J,S),H.fromBufferAttribute(J,g),F.fromBufferAttribute(K,B),G.fromBufferAttribute(K,S),V.fromBufferAttribute(K,g),q.sub(N),H.sub(N),G.sub(F),V.sub(F);let w=1/(G.x*V.y-V.x*G.y);if(!isFinite(w))return;L.copy(q).multiplyScalar(V.y).addScaledVector(H,-G.y).multiplyScalar(w),z.copy(H).multiplyScalar(G.x).addScaledVector(q,-V.x).multiplyScalar(w),W[B].add(L),W[S].add(L),W[g].add(L),Y[B].add(z),Y[S].add(z),Y[g].add(z)}let M=this.groups;if(M.length===0)M=[{start:0,count:Q.count}];for(let B=0,S=M.length;B<S;++B){let g=M[B],w=g.start,f=g.count;for(let j=w,y=Math.min(Q.count,w+f);j<y;j+=3)D(Q.getX(j+0),Q.getX(j+1),Q.getX(j+2))}let P=new A,C=new A,_=new A,I=new A;function k(B){_.fromBufferAttribute(Z,B),I.copy(_);let S=W[B];if(P.copy(S),P.sub(_.multiplyScalar(_.dot(S))).normalize(),P.lengthSq()===0){if(Math.abs(I.x)<0.9)P.set(1,0,0);else P.set(0,1,0);P.crossVectors(I,P).normalize()}C.crossVectors(I,S);let w=C.dot(Y[B])<0?-1:1;X.setXYZW(B,P.x,P.y,P.z,w)}for(let B=0,S=J.count;B<S;++B)if(U[B])k(B);this._transformed=!0}computeVertexNormals(){let Q=this.index,$=this.getAttribute("position");if($!==void 0){let J=this.getAttribute("normal");if(J===void 0||J.count!==$.count)J=new W8(new Float32Array($.count*3),3),this.setAttribute("normal",J);else for(let H=0,F=J.count;H<F;H++)J.setXYZ(H,0,0,0);let Z=new A,K=new A,X=new A,W=new A,Y=new A,U=new A,N=new A,q=new A;if(Q)for(let H=0,F=Q.count;H<F;H+=3){let G=Q.getX(H+0),V=Q.getX(H+1),L=Q.getX(H+2);Z.fromBufferAttribute($,G),K.fromBufferAttribute($,V),X.fromBufferAttribute($,L),N.subVectors(X,K),q.subVectors(Z,K),N.cross(q),W.fromBufferAttribute(J,G),Y.fromBufferAttribute(J,V),U.fromBufferAttribute(J,L),W.add(N),Y.add(N),U.add(N),J.setXYZ(G,W.x,W.y,W.z),J.setXYZ(V,Y.x,Y.y,Y.z),J.setXYZ(L,U.x,U.y,U.z)}else for(let H=0,F=$.count;H<F;H+=3)Z.fromBufferAttribute($,H+0),K.fromBufferAttribute($,H+1),X.fromBufferAttribute($,H+2),N.subVectors(X,K),q.subVectors(Z,K),N.cross(q),J.setXYZ(H+0,N.x,N.y,N.z),J.setXYZ(H+1,N.x,N.y,N.z),J.setXYZ(H+2,N.x,N.y,N.z);this.normalizeNormals(),J.needsUpdate=!0}}normalizeNormals(){let Q=this.attributes.normal;for(let $=0,J=Q.count;$<J;$++)F9.fromBufferAttribute(Q,$),F9.normalize(),Q.setXYZ($,F9.x,F9.y,F9.z)}toNonIndexed(){function Q(W,Y){let{array:U,itemSize:N,normalized:q}=W,H=new U.constructor(Y.length*N),F=0,G=0;for(let V=0,L=Y.length;V<L;V++){if(W.isInterleavedBufferAttribute)F=Y[V]*W.data.stride+W.offset;else F=Y[V]*N;for(let z=0;z<N;z++)H[G++]=U[F++]}return new W8(H,N,q)}if(this.index===null)return a0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new c6,J=this.index.array,Z=this.attributes;for(let W in Z){let Y=Z[W],U=Q(Y,J);$.setAttribute(W,U)}let K=this.morphAttributes;for(let W in K){let Y=[],U=K[W];for(let N=0,q=U.length;N<q;N++){let H=U[N],F=Q(H,J);Y.push(F)}$.morphAttributes[W]=Y}$.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;for(let W=0,Y=X.length;W<Y;W++){let U=X[W];$.addGroup(U.start,U.count,U.materialIndex)}return $}toJSON(){let Q={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,Q.name=this.name,Object.keys(this.userData).length>0)Q.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let U in Y)if(Y[U]!==void 0)Q[U]=Y[U];return Q}Q.data={attributes:{}};let $=this.index;if($!==null)Q.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let J=this.attributes;for(let Y in J){let U=J[Y];Q.data.attributes[Y]=U.toJSON(Q.data)}let Z={},K=!1;for(let Y in this.morphAttributes){let U=this.morphAttributes[Y],N=[];for(let q=0,H=U.length;q<H;q++){let F=U[q];N.push(F.toJSON(Q.data))}if(N.length>0)Z[Y]=N,K=!0}if(K)Q.data.morphAttributes=Z,Q.data.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;if(X.length>0)Q.data.groups=JSON.parse(JSON.stringify(X));let W=this.boundingSphere;if(W!==null)Q.data.boundingSphere=W.toJSON();return Q}clone(){return new this.constructor().copy(this)}copy(Q){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=Q.name;let J=Q.index;if(J!==null)this.setIndex(J.clone());let Z=Q.attributes;for(let U in Z){let N=Z[U];this.setAttribute(U,N.clone($))}let K=Q.morphAttributes;for(let U in K){let N=[],q=K[U];for(let H=0,F=q.length;H<F;H++)N.push(q[H].clone($));this.morphAttributes[U]=N}this.morphTargetsRelative=Q.morphTargetsRelative;let X=Q.groups;for(let U=0,N=X.length;U<N;U++){let q=X[U];this.addGroup(q.start,q.count,q.materialIndex)}let W=Q.boundingBox;if(W!==null)this.boundingBox=W.clone();let Y=Q.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=Q.drawRange.start,this.drawRange.count=Q.drawRange.count,this.userData=Q.userData,this._transformed=Q._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class PJ{constructor(Q,$){this.isInterleavedBuffer=!0,this.array=Q,this.stride=$,this.count=Q!==void 0?Q.length/$:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=b9()}onUploadCallback(){}set needsUpdate(Q){if(Q===!0)this.version++}setUsage(Q){return this.usage=Q,this}addUpdateRange(Q,$){this.updateRanges.push({start:Q,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(Q){return this.array=new Q.array.constructor(Q.array),this.count=Q.count,this.stride=Q.stride,this.usage=Q.usage,this}copyAt(Q,$,J){Q*=this.stride,J*=$.stride;for(let Z=0,K=this.stride;Z<K;Z++)this.array[Q+Z]=$.array[J+Z];return this}set(Q,$=0){return this.array.set(Q,$),this}clone(Q){if(Q.arrayBuffers===void 0)Q.arrayBuffers={};let $=TX(this.array);if(Q.arrayBuffers[$]===void 0)Q.arrayBuffers[$]=this.array.slice(0).buffer;let J=new this.array.constructor(Q.arrayBuffers[$]),Z=new this.constructor(J,this.stride);return Z.setUsage(this.usage),Z}onUpload(Q){return this.onUploadCallback=Q,this}toJSON(Q){if(Q.arrayBuffers===void 0)Q.arrayBuffers={};let $=TX(this.array);if(Q.arrayBuffers[$]===void 0)Q.arrayBuffers[$]=Array.from(new Uint32Array(this.array.slice(0).buffer));let J={uuid:this.uuid,buffer:$,type:this.array.constructor.name,stride:this.stride};return J.usage=this.usage,J}}function TX(Q){if(Q.buffer._uuid===void 0)Q.buffer._uuid=b9();if(Q.byteOffset===0&&Q.byteLength===Q.buffer.byteLength)return Q.buffer._uuid;return Q.buffer._uuid+":"+Q.byteOffset+":"+Q.byteLength}var P8=new A;class YQ{constructor(Q,$,J,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=Q,this.itemSize=$,this.offset=J,this.normalized=Z,this._normalizationScale=Q!==void 0?BJ(Q.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(Q){this.data.needsUpdate=Q}applyMatrix4(Q){for(let $=0,J=this.data.count;$<J;$++)P8.fromBufferAttribute(this,$),P8.applyMatrix4(Q),this.setXYZ($,P8.x,P8.y,P8.z);return this}applyNormalMatrix(Q){for(let $=0,J=this.count;$<J;$++)P8.fromBufferAttribute(this,$),P8.applyNormalMatrix(Q),this.setXYZ($,P8.x,P8.y,P8.z);return this}transformDirection(Q){for(let $=0,J=this.count;$<J;$++)P8.fromBufferAttribute(this,$),P8.transformDirection(Q),this.setXYZ($,P8.x,P8.y,P8.z);return this}getComponent(Q,$){let J=this.array[Q*this.data.stride+this.offset+$];if(this.normalized)J=this._denormalize(J);return J}setComponent(Q,$,J){if(this.normalized)J=this._normalize(J);return this.data.array[Q*this.data.stride+this.offset+$]=J,this}setX(Q,$){if(this.normalized)$=this._normalize($);return this.data.array[Q*this.data.stride+this.offset]=$,this}setY(Q,$){if(this.normalized)$=this._normalize($);return this.data.array[Q*this.data.stride+this.offset+1]=$,this}setZ(Q,$){if(this.normalized)$=this._normalize($);return this.data.array[Q*this.data.stride+this.offset+2]=$,this}setW(Q,$){if(this.normalized)$=this._normalize($);return this.data.array[Q*this.data.stride+this.offset+3]=$,this}getX(Q){let $=this.data.array[Q*this.data.stride+this.offset];if(this.normalized)$=this._denormalize($);return $}getY(Q){let $=this.data.array[Q*this.data.stride+this.offset+1];if(this.normalized)$=this._denormalize($);return $}getZ(Q){let $=this.data.array[Q*this.data.stride+this.offset+2];if(this.normalized)$=this._denormalize($);return $}getW(Q){let $=this.data.array[Q*this.data.stride+this.offset+3];if(this.normalized)$=this._denormalize($);return $}setXY(Q,$,J){if(Q=Q*this.data.stride+this.offset,this.normalized)$=this._normalize($),J=this._normalize(J);return this.data.array[Q+0]=$,this.data.array[Q+1]=J,this}setXYZ(Q,$,J,Z){if(Q=Q*this.data.stride+this.offset,this.normalized)$=this._normalize($),J=this._normalize(J),Z=this._normalize(Z);return this.data.array[Q+0]=$,this.data.array[Q+1]=J,this.data.array[Q+2]=Z,this}setXYZW(Q,$,J,Z,K){if(Q=Q*this.data.stride+this.offset,this.normalized)$=this._normalize($),J=this._normalize(J),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[Q+0]=$,this.data.array[Q+1]=J,this.data.array[Q+2]=Z,this.data.array[Q+3]=K,this}clone(Q){if(Q===void 0){nQ("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let J=0;J<this.count;J++){let Z=J*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)$.push(this.data.array[Z+K])}return new W8(new this.array.constructor($),this.itemSize,this.normalized)}else{if(Q.interleavedBuffers===void 0)Q.interleavedBuffers={};if(Q.interleavedBuffers[this.data.uuid]===void 0)Q.interleavedBuffers[this.data.uuid]=this.data.clone(Q);return new YQ(Q.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(Q){if(Q===void 0){nQ("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let J=0;J<this.count;J++){let Z=J*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)$.push(this.data.array[Z+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:$,normalized:this.normalized}}else{if(Q.interleavedBuffers===void 0)Q.interleavedBuffers={};if(Q.interleavedBuffers[this.data.uuid]===void 0)Q.interleavedBuffers[this.data.uuid]=this.data.toJSON(Q);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(Q){let $=this._normalizationScale;return $!==void 0?Math.max(Q/$,-1):tK(Q,this.data.array)}_normalize(Q){let $=this._normalizationScale;return $!==void 0?Math.round(Q*$):eK(Q,this.data.array)}}var bZ=new A,aY=new A,rY=new K6;class g8{constructor(Q=new A(1,0,0),$=0){this.isPlane=!0,this.normal=Q,this.constant=$}set(Q,$){return this.normal.copy(Q),this.constant=$,this}setComponents(Q,$,J,Z){return this.normal.set(Q,$,J),this.constant=Z,this}setFromNormalAndCoplanarPoint(Q,$){return this.normal.copy(Q),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(Q,$,J){let Z=bZ.subVectors(J,$).cross(aY.subVectors(Q,$)).normalize();return this.setFromNormalAndCoplanarPoint(Z,Q),this}copy(Q){return this.normal.copy(Q.normal),this.constant=Q.constant,this}normalize(){let Q=1/this.normal.length();return this.normal.multiplyScalar(Q),this.constant*=Q,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(Q){return this.normal.dot(Q)+this.constant}distanceToSphere(Q){return this.distanceToPoint(Q.center)-Q.radius}projectPoint(Q,$){return $.copy(Q).addScaledVector(this.normal,-this.distanceToPoint(Q))}intersectLine(Q,$,J=!0){let Z=Q.delta(bZ),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(Q.start)===0)return $.copy(Q.start);return null}let X=-(Q.start.dot(this.normal)+this.constant)/K;if(J===!0&&(X<0||X>1))return null;return $.copy(Q.start).addScaledVector(Z,X)}intersectsLine(Q){let $=this.distanceToPoint(Q.start),J=this.distanceToPoint(Q.end);return $<0&&J>0||J<0&&$>0}intersectsBox(Q){return Q.intersectsPlane(this)}intersectsSphere(Q){return Q.intersectsPlane(this)}coplanarPoint(Q){return Q.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(Q,$){let J=$||rY.getNormalMatrix(Q),Z=this.coplanarPoint(bZ).applyMatrix4(Q),K=this.normal.applyMatrix3(J).normalize();return this.constant=-Z.dot(K),this}translate(Q){return this.constant-=Q.dot(this.normal),this}equals(Q){return Q.normal.equals(this.normal)&&Q.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(Q){return this.normal.fromArray(Q.normal),this.constant=Q.constant,this}}var tY=0;class E9 extends k9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:tY++}),this.uuid=b9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z6(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(Q){if(this._alphaTest>0!==Q>0)this.version++;this._alphaTest=Q}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(Q){if(Q===void 0)return;for(let $ in Q){let J=Q[$];if(J===void 0){a0(`Material: parameter '${$}' has value of undefined.`);continue}let Z=this[$];if(Z===void 0){a0(`Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set(J);else if(Z&&Z.isVector2&&(J&&J.isVector2)||Z&&Z.isEuler&&(J&&J.isEuler)||Z&&Z.isVector3&&(J&&J.isVector3))Z.copy(J);else this[$]=J}}toJSON(Q){let $=Q===void 0||typeof Q==="string";if($)Q={textures:{},images:{}};let J={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,J.blending=this.blending,J.side=this.side,J.shadowSide=this.shadowSide,J.vertexColors=this.vertexColors,J.opacity=this.opacity,J.transparent=this.transparent,J.blendSrc=this.blendSrc,J.blendDst=this.blendDst,J.blendEquation=this.blendEquation,J.blendSrcAlpha=this.blendSrcAlpha,J.blendDstAlpha=this.blendDstAlpha,J.blendEquationAlpha=this.blendEquationAlpha,J.blendColor=this.blendColor.getHex(),J.blendAlpha=this.blendAlpha,J.depthFunc=this.depthFunc,J.depthTest=this.depthTest,J.depthWrite=this.depthWrite,J.colorWrite=this.colorWrite,J.clipIntersection=this.clipIntersection,J.clipShadows=this.clipShadows,J.stencilWriteMask=this.stencilWriteMask,J.stencilFunc=this.stencilFunc,J.stencilRef=this.stencilRef,J.stencilFuncMask=this.stencilFuncMask,J.stencilFail=this.stencilFail,J.stencilZFail=this.stencilZFail,J.stencilZPass=this.stencilZPass,J.stencilWrite=this.stencilWrite,J.polygonOffset=this.polygonOffset,J.polygonOffsetFactor=this.polygonOffsetFactor,J.polygonOffsetUnits=this.polygonOffsetUnits,J.dithering=this.dithering,J.alphaTest=this.alphaTest,J.alphaHash=this.alphaHash,J.alphaToCoverage=this.alphaToCoverage,J.premultipliedAlpha=this.premultipliedAlpha,J.forceSinglePass=this.forceSinglePass,J.allowOverride=this.allowOverride,J.visible=this.visible,J.toneMapped=this.toneMapped,J.name=this.name,this.color&&this.color.isColor)J.color=this.color.getHex();if(this.roughness!==void 0)J.roughness=this.roughness;if(this.metalness!==void 0)J.metalness=this.metalness;if(this.sheen!==void 0)J.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)J.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)J.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)J.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)J.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)J.specular=this.specular.getHex();if(this.specularIntensity!==void 0)J.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)J.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)J.shininess=this.shininess;if(this.clearcoat!==void 0)J.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)J.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)J.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)J.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(Q).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)J.clearcoatMap=this.clearcoatMap.toJSON(Q).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)J.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(Q).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)J.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(Q).uuid,J.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)J.sheenColorMap=this.sheenColorMap.toJSON(Q).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)J.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(Q).uuid;if(this.dispersion!==void 0)J.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)J.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)J.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)J.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)J.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)J.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)J.iridescenceMap=this.iridescenceMap.toJSON(Q).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)J.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(Q).uuid;if(this.anisotropy!==void 0)J.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)J.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)J.anisotropyMap=this.anisotropyMap.toJSON(Q).uuid;if(this.map&&this.map.isTexture)J.map=this.map.toJSON(Q).uuid;if(this.matcap&&this.matcap.isTexture)J.matcap=this.matcap.toJSON(Q).uuid;if(this.alphaMap&&this.alphaMap.isTexture)J.alphaMap=this.alphaMap.toJSON(Q).uuid;if(this.lightMap&&this.lightMap.isTexture)J.lightMap=this.lightMap.toJSON(Q).uuid,J.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)J.aoMap=this.aoMap.toJSON(Q).uuid,J.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)J.bumpMap=this.bumpMap.toJSON(Q).uuid,J.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)J.normalMap=this.normalMap.toJSON(Q).uuid,J.normalMapType=this.normalMapType,J.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)J.displacementMap=this.displacementMap.toJSON(Q).uuid,J.displacementScale=this.displacementScale,J.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)J.roughnessMap=this.roughnessMap.toJSON(Q).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)J.metalnessMap=this.metalnessMap.toJSON(Q).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)J.emissiveMap=this.emissiveMap.toJSON(Q).uuid;if(this.specularMap&&this.specularMap.isTexture)J.specularMap=this.specularMap.toJSON(Q).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)J.specularIntensityMap=this.specularIntensityMap.toJSON(Q).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)J.specularColorMap=this.specularColorMap.toJSON(Q).uuid;if(this.envMap&&this.envMap.isTexture){if(J.envMap=this.envMap.toJSON(Q).uuid,this.combine!==void 0)J.combine=this.combine}if(this.envMapRotation!==void 0)J.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)J.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)J.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)J.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)J.gradientMap=this.gradientMap.toJSON(Q).uuid;if(this.transmission!==void 0)J.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)J.transmissionMap=this.transmissionMap.toJSON(Q).uuid;if(this.thickness!==void 0)J.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)J.thicknessMap=this.thicknessMap.toJSON(Q).uuid;if(this.attenuationDistance!==void 0)J.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)J.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)J.size=this.size;if(this.sizeAttenuation!==void 0)J.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)J.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)J.rotation=this.rotation;if(this.depthPacking!==void 0)J.depthPacking=this.depthPacking;if(this.linewidth!==void 0)J.linewidth=this.linewidth;if(this.linecap!==void 0)J.linecap=this.linecap;if(this.linejoin!==void 0)J.linejoin=this.linejoin;if(this.dashSize!==void 0)J.dashSize=this.dashSize;if(this.gapSize!==void 0)J.gapSize=this.gapSize;if(this.scale!==void 0)J.scale=this.scale;if(this.wireframe!==void 0)J.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)J.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)J.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)J.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)J.flatShading=this.flatShading;if(this.fog!==void 0)J.fog=this.fog;if(Object.keys(this.userData).length>0)J.userData=this.userData;function Z(K){let X=[];for(let W in K){let Y=K[W];delete Y.metadata,X.push(Y)}return X}if($){let K=Z(Q.textures),X=Z(Q.images);if(K.length>0)J.textures=K;if(X.length>0)J.images=X}return J}fromJSON(Q,$){if(Q.uuid!==void 0)this.uuid=Q.uuid;if(Q.name!==void 0)this.name=Q.name;if(Q.color!==void 0&&this.color!==void 0)this.color.setHex(Q.color);if(Q.roughness!==void 0)this.roughness=Q.roughness;if(Q.metalness!==void 0)this.metalness=Q.metalness;if(Q.sheen!==void 0)this.sheen=Q.sheen;if(Q.sheenColor!==void 0)this.sheenColor=new Z6().setHex(Q.sheenColor);if(Q.sheenRoughness!==void 0)this.sheenRoughness=Q.sheenRoughness;if(Q.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(Q.emissive);if(Q.specular!==void 0&&this.specular!==void 0)this.specular.setHex(Q.specular);if(Q.specularIntensity!==void 0)this.specularIntensity=Q.specularIntensity;if(Q.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(Q.specularColor);if(Q.shininess!==void 0)this.shininess=Q.shininess;if(Q.clearcoat!==void 0)this.clearcoat=Q.clearcoat;if(Q.clearcoatRoughness!==void 0)this.clearcoatRoughness=Q.clearcoatRoughness;if(Q.diffuseRoughness!==void 0)this.diffuseRoughness=Q.diffuseRoughness;if(Q.dispersion!==void 0)this.dispersion=Q.dispersion;if(Q.retroreflectivity!==void 0)this.retroreflectivity=Q.retroreflectivity;if(Q.iridescence!==void 0)this.iridescence=Q.iridescence;if(Q.iridescenceIOR!==void 0)this.iridescenceIOR=Q.iridescenceIOR;if(Q.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=Q.iridescenceThicknessMinimum;if(Q.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=Q.iridescenceThicknessMaximum;if(Q.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=Q.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=Q.iridescenceThicknessRange[1];if(Q.transmission!==void 0)this.transmission=Q.transmission;if(Q.thickness!==void 0)this.thickness=Q.thickness;if(Q.attenuationDistance!==void 0)this.attenuationDistance=Q.attenuationDistance===null?1/0:Q.attenuationDistance;if(Q.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(Q.attenuationColor);if(Q.anisotropy!==void 0)this.anisotropy=Q.anisotropy;if(Q.anisotropyRotation!==void 0)this.anisotropyRotation=Q.anisotropyRotation;if(Q.fog!==void 0)this.fog=Q.fog;if(Q.flatShading!==void 0)this.flatShading=Q.flatShading;if(Q.blending!==void 0)this.blending=Q.blending;if(Q.combine!==void 0)this.combine=Q.combine;if(Q.side!==void 0)this.side=Q.side;if(Q.shadowSide!==void 0)this.shadowSide=Q.shadowSide;if(Q.opacity!==void 0)this.opacity=Q.opacity;if(Q.transparent!==void 0)this.transparent=Q.transparent;if(Q.alphaTest!==void 0)this.alphaTest=Q.alphaTest;if(Q.alphaHash!==void 0)this.alphaHash=Q.alphaHash;if(Q.depthFunc!==void 0)this.depthFunc=Q.depthFunc;if(Q.depthTest!==void 0)this.depthTest=Q.depthTest;if(Q.depthWrite!==void 0)this.depthWrite=Q.depthWrite;if(Q.colorWrite!==void 0)this.colorWrite=Q.colorWrite;if(Q.clippingPlanes!==void 0)this.clippingPlanes=Q.clippingPlanes.map((J)=>new g8().fromJSON(J));if(Q.clipIntersection!==void 0)this.clipIntersection=Q.clipIntersection;if(Q.clipShadows!==void 0)this.clipShadows=Q.clipShadows;if(Q.depthPacking!==void 0)this.depthPacking=Q.depthPacking;if(Q.blendSrc!==void 0)this.blendSrc=Q.blendSrc;if(Q.blendDst!==void 0)this.blendDst=Q.blendDst;if(Q.blendEquation!==void 0)this.blendEquation=Q.blendEquation;if(Q.blendSrcAlpha!==void 0)this.blendSrcAlpha=Q.blendSrcAlpha;if(Q.blendDstAlpha!==void 0)this.blendDstAlpha=Q.blendDstAlpha;if(Q.blendEquationAlpha!==void 0)this.blendEquationAlpha=Q.blendEquationAlpha;if(Q.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(Q.blendColor);if(Q.blendAlpha!==void 0)this.blendAlpha=Q.blendAlpha;if(Q.stencilWriteMask!==void 0)this.stencilWriteMask=Q.stencilWriteMask;if(Q.stencilFunc!==void 0)this.stencilFunc=Q.stencilFunc;if(Q.stencilRef!==void 0)this.stencilRef=Q.stencilRef;if(Q.stencilFuncMask!==void 0)this.stencilFuncMask=Q.stencilFuncMask;if(Q.stencilFail!==void 0)this.stencilFail=Q.stencilFail;if(Q.stencilZFail!==void 0)this.stencilZFail=Q.stencilZFail;if(Q.stencilZPass!==void 0)this.stencilZPass=Q.stencilZPass;if(Q.stencilWrite!==void 0)this.stencilWrite=Q.stencilWrite;if(Q.wireframe!==void 0)this.wireframe=Q.wireframe;if(Q.wireframeLinewidth!==void 0)this.wireframeLinewidth=Q.wireframeLinewidth;if(Q.wireframeLinecap!==void 0)this.wireframeLinecap=Q.wireframeLinecap;if(Q.wireframeLinejoin!==void 0)this.wireframeLinejoin=Q.wireframeLinejoin;if(Q.rotation!==void 0)this.rotation=Q.rotation;if(Q.linewidth!==void 0)this.linewidth=Q.linewidth;if(Q.linecap!==void 0)this.linecap=Q.linecap;if(Q.linejoin!==void 0)this.linejoin=Q.linejoin;if(Q.dashSize!==void 0)this.dashSize=Q.dashSize;if(Q.gapSize!==void 0)this.gapSize=Q.gapSize;if(Q.scale!==void 0)this.scale=Q.scale;if(Q.polygonOffset!==void 0)this.polygonOffset=Q.polygonOffset;if(Q.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=Q.polygonOffsetFactor;if(Q.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=Q.polygonOffsetUnits;if(Q.dithering!==void 0)this.dithering=Q.dithering;if(Q.alphaToCoverage!==void 0)this.alphaToCoverage=Q.alphaToCoverage;if(Q.premultipliedAlpha!==void 0)this.premultipliedAlpha=Q.premultipliedAlpha;if(Q.forceSinglePass!==void 0)this.forceSinglePass=Q.forceSinglePass;if(Q.allowOverride!==void 0)this.allowOverride=Q.allowOverride;if(Q.visible!==void 0)this.visible=Q.visible;if(Q.toneMapped!==void 0)this.toneMapped=Q.toneMapped;if(Q.userData!==void 0)this.userData=Q.userData;if(Q.vertexColors!==void 0)if(typeof Q.vertexColors==="number")this.vertexColors=Q.vertexColors>0;else this.vertexColors=Q.vertexColors;if(Q.size!==void 0)this.size=Q.size;if(Q.sizeAttenuation!==void 0)this.sizeAttenuation=Q.sizeAttenuation;if(Q.map!==void 0)this.map=$[Q.map]||null;if(Q.matcap!==void 0)this.matcap=$[Q.matcap]||null;if(Q.alphaMap!==void 0)this.alphaMap=$[Q.alphaMap]||null;if(Q.bumpMap!==void 0)this.bumpMap=$[Q.bumpMap]||null;if(Q.bumpScale!==void 0)this.bumpScale=Q.bumpScale;if(Q.normalMap!==void 0)this.normalMap=$[Q.normalMap]||null;if(Q.normalMapType!==void 0)this.normalMapType=Q.normalMapType;if(Q.normalScale!==void 0){let J=Q.normalScale;if(Array.isArray(J)===!1)J=[J,J];this.normalScale=new r().fromArray(J)}if(Q.displacementMap!==void 0)this.displacementMap=$[Q.displacementMap]||null;if(Q.displacementScale!==void 0)this.displacementScale=Q.displacementScale;if(Q.displacementBias!==void 0)this.displacementBias=Q.displacementBias;if(Q.roughnessMap!==void 0)this.roughnessMap=$[Q.roughnessMap]||null;if(Q.metalnessMap!==void 0)this.metalnessMap=$[Q.metalnessMap]||null;if(Q.emissiveMap!==void 0)this.emissiveMap=$[Q.emissiveMap]||null;if(Q.emissiveIntensity!==void 0)this.emissiveIntensity=Q.emissiveIntensity;if(Q.specularMap!==void 0)this.specularMap=$[Q.specularMap]||null;if(Q.specularIntensityMap!==void 0)this.specularIntensityMap=$[Q.specularIntensityMap]||null;if(Q.specularColorMap!==void 0)this.specularColorMap=$[Q.specularColorMap]||null;if(Q.envMap!==void 0)this.envMap=$[Q.envMap]||null;if(Q.envMapRotation!==void 0)this.envMapRotation.fromArray(Q.envMapRotation);if(Q.envMapIntensity!==void 0)this.envMapIntensity=Q.envMapIntensity;if(Q.reflectivity!==void 0)this.reflectivity=Q.reflectivity;if(Q.refractionRatio!==void 0)this.refractionRatio=Q.refractionRatio;if(Q.lightMap!==void 0)this.lightMap=$[Q.lightMap]||null;if(Q.lightMapIntensity!==void 0)this.lightMapIntensity=Q.lightMapIntensity;if(Q.aoMap!==void 0)this.aoMap=$[Q.aoMap]||null;if(Q.aoMapIntensity!==void 0)this.aoMapIntensity=Q.aoMapIntensity;if(Q.gradientMap!==void 0)this.gradientMap=$[Q.gradientMap]||null;if(Q.clearcoatMap!==void 0)this.clearcoatMap=$[Q.clearcoatMap]||null;if(Q.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=$[Q.clearcoatRoughnessMap]||null;if(Q.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=$[Q.clearcoatNormalMap]||null;if(Q.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new r().fromArray(Q.clearcoatNormalScale);if(Q.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=$[Q.diffuseRoughnessMap]||null;if(Q.iridescenceMap!==void 0)this.iridescenceMap=$[Q.iridescenceMap]||null;if(Q.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=$[Q.iridescenceThicknessMap]||null;if(Q.transmissionMap!==void 0)this.transmissionMap=$[Q.transmissionMap]||null;if(Q.thicknessMap!==void 0)this.thicknessMap=$[Q.thicknessMap]||null;if(Q.anisotropyMap!==void 0)this.anisotropyMap=$[Q.anisotropyMap]||null;if(Q.sheenColorMap!==void 0)this.sheenColorMap=$[Q.sheenColorMap]||null;if(Q.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=$[Q.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(Q){this.name=Q.name,this.blending=Q.blending,this.side=Q.side,this.vertexColors=Q.vertexColors,this.opacity=Q.opacity,this.transparent=Q.transparent,this.blendSrc=Q.blendSrc,this.blendDst=Q.blendDst,this.blendEquation=Q.blendEquation,this.blendSrcAlpha=Q.blendSrcAlpha,this.blendDstAlpha=Q.blendDstAlpha,this.blendEquationAlpha=Q.blendEquationAlpha,this.blendColor.copy(Q.blendColor),this.blendAlpha=Q.blendAlpha,this.depthFunc=Q.depthFunc,this.depthTest=Q.depthTest,this.depthWrite=Q.depthWrite,this.stencilWriteMask=Q.stencilWriteMask,this.stencilFunc=Q.stencilFunc,this.stencilRef=Q.stencilRef,this.stencilFuncMask=Q.stencilFuncMask,this.stencilFail=Q.stencilFail,this.stencilZFail=Q.stencilZFail,this.stencilZPass=Q.stencilZPass,this.stencilWrite=Q.stencilWrite;let $=Q.clippingPlanes,J=null;if($!==null){let Z=$.length;J=new Array(Z);for(let K=0;K!==Z;++K)J[K]=$[K].clone()}return this.clippingPlanes=J,this.clipIntersection=Q.clipIntersection,this.clipShadows=Q.clipShadows,this.shadowSide=Q.shadowSide,this.colorWrite=Q.colorWrite,this.precision=Q.precision,this.polygonOffset=Q.polygonOffset,this.polygonOffsetFactor=Q.polygonOffsetFactor,this.polygonOffsetUnits=Q.polygonOffsetUnits,this.dithering=Q.dithering,this.alphaTest=Q.alphaTest,this.alphaHash=Q.alphaHash,this.alphaToCoverage=Q.alphaToCoverage,this.premultipliedAlpha=Q.premultipliedAlpha,this.forceSinglePass=Q.forceSinglePass,this.allowOverride=Q.allowOverride,this.visible=Q.visible,this.toneMapped=Q.toneMapped,this.userData=JSON.parse(JSON.stringify(Q.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(Q){if(Q===!0)this.version++}}class N$ extends E9{constructor(Q){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Z6(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.alphaMap=Q.alphaMap,this.rotation=Q.rotation,this.sizeAttenuation=Q.sizeAttenuation,this.fog=Q.fog,this}}var r7,fQ=new A,t7=new A,e7=new A,QQ=new r,hQ=new r,XU=new M6,d$=new A,bQ=new A,l$=new A,SX=new r,xZ=new r,jX=new r;class CJ extends Y8{constructor(Q=new N$){super();if(this.isSprite=!0,this.type="Sprite",r7===void 0){r7=new c6;let $=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),J=new PJ($,5);r7.setIndex([0,1,2,0,2,3]),r7.setAttribute("position",new YQ(J,3,0,!1)),r7.setAttribute("uv",new YQ(J,2,3,!1))}this.geometry=r7,this.material=Q,this.center=new r(0.5,0.5),this.count=1}intersectsFrustum(Q){return Q.intersectsSprite(this)}raycast(Q,$){if(Q.camera===null)i0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(t7.setFromMatrixScale(this.matrixWorld),XU.copy(Q.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(Q.camera.matrixWorldInverse,this.matrixWorld),e7.setFromMatrixPosition(this.modelViewMatrix),Q.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)t7.multiplyScalar(-e7.z);let J=this.material.rotation,Z,K;if(J!==0)K=Math.cos(J),Z=Math.sin(J);let X=this.center;c$(d$.set(-0.5,-0.5,0),e7,X,t7,Z,K),c$(bQ.set(0.5,-0.5,0),e7,X,t7,Z,K),c$(l$.set(0.5,0.5,0),e7,X,t7,Z,K),SX.set(0,0),xZ.set(1,0),jX.set(1,1);let W=Q.ray.intersectTriangle(d$,bQ,l$,!1,fQ);if(W===null){if(c$(bQ.set(-0.5,0.5,0),e7,X,t7,Z,K),xZ.set(0,1),W=Q.ray.intersectTriangle(d$,l$,bQ,!1,fQ),W===null)return}let Y=Q.ray.origin.distanceTo(fQ);if(Y<Q.near||Y>Q.far)return;$.push({distance:Y,point:fQ.clone(),uv:G9.getInterpolation(fQ,d$,bQ,l$,SX,xZ,jX,new r),face:null,object:this})}copy(Q,$){if(super.copy(Q,$),Q.center!==void 0)this.center.copy(Q.center);return this.material=Q.material,this.count=Q.count,this}toJSON(Q){let $=super.toJSON(Q);return $.object.center=this.center.toArray(),$.object.count=this.count,$}}function c$(Q,$,J,Z,K,X){if(QQ.subVectors(Q,J).addScalar(0.5).multiply(Z),K!==void 0)hQ.x=X*QQ.x-K*QQ.y,hQ.y=K*QQ.x+X*QQ.y;else hQ.copy(QQ);Q.copy($),Q.x+=hQ.x,Q.y+=hQ.y,Q.applyMatrix4(XU)}var v9=new A,gZ=new A,n$=new A,s$=new A;class T7{constructor(Q=new A,$=new A(0,0,-1)){this.origin=Q,this.direction=$}set(Q,$){return this.origin.copy(Q),this.direction.copy($),this}copy(Q){return this.origin.copy(Q.origin),this.direction.copy(Q.direction),this}at(Q,$){return $.copy(this.origin).addScaledVector(this.direction,Q)}lookAt(Q){return this.direction.copy(Q).sub(this.origin).normalize(),this}recast(Q){return this.origin.copy(this.at(Q,v9)),this}closestPointToPoint(Q,$){$.subVectors(Q,this.origin);let J=$.dot(this.direction);if(J<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,J)}distanceToPoint(Q){return Math.sqrt(this.distanceSqToPoint(Q))}distanceSqToPoint(Q){let $=v9.subVectors(Q,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(Q);return v9.copy(this.origin).addScaledVector(this.direction,$),v9.distanceToSquared(Q)}distanceSqToSegment(Q,$,J,Z){gZ.copy(Q).add($).multiplyScalar(0.5),n$.copy($).sub(Q).normalize(),s$.copy(this.origin).sub(gZ);let K=Q.distanceTo($)*0.5,X=-this.direction.dot(n$),W=s$.dot(this.direction),Y=-s$.dot(n$),U=s$.lengthSq(),N=Math.abs(1-X*X),q,H,F,G;if(N>0)if(q=X*Y-W,H=X*W-Y,G=K*N,q>=0)if(H>=-G)if(H<=G){let V=1/N;q*=V,H*=V,F=q*(q+X*H+2*W)+H*(X*q+H+2*Y)+U}else H=K,q=Math.max(0,-(X*H+W)),F=-q*q+H*(H+2*Y)+U;else H=-K,q=Math.max(0,-(X*H+W)),F=-q*q+H*(H+2*Y)+U;else if(H<=-G)q=Math.max(0,-(-X*K+W)),H=q>0?-K:Math.min(Math.max(-K,-Y),K),F=-q*q+H*(H+2*Y)+U;else if(H<=G)q=0,H=Math.min(Math.max(-K,-Y),K),F=H*(H+2*Y)+U;else q=Math.max(0,-(X*K+W)),H=q>0?K:Math.min(Math.max(-K,-Y),K),F=-q*q+H*(H+2*Y)+U;else H=X>0?-K:K,q=Math.max(0,-(X*H+W)),F=-q*q+H*(H+2*Y)+U;if(J)J.copy(this.origin).addScaledVector(this.direction,q);if(Z)Z.copy(gZ).addScaledVector(n$,H);return F}intersectSphere(Q,$){if(Q.radius<0)return null;v9.subVectors(Q.center,this.origin);let J=v9.dot(this.direction),Z=v9.dot(v9)-J*J,K=Q.radius*Q.radius;if(Z>K)return null;let X=Math.sqrt(K-Z),W=J-X,Y=J+X;if(Y<0)return null;if(W<0)return this.at(Y,$);return this.at(W,$)}intersectsSphere(Q){if(Q.radius<0)return!1;return this.distanceSqToPoint(Q.center)<=Q.radius*Q.radius}distanceToPlane(Q){let $=Q.normal.dot(this.direction);if($===0){if(Q.distanceToPoint(this.origin)===0)return 0;return null}let J=-(this.origin.dot(Q.normal)+Q.constant)/$;return J>=0?J:null}intersectPlane(Q,$){let J=this.distanceToPlane(Q);if(J===null)return null;return this.at(J,$)}intersectsPlane(Q){let $=Q.distanceToPoint(this.origin);if($===0)return!0;if(Q.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(Q,$){let J,Z,K,X,W,Y,U=1/this.direction.x,N=1/this.direction.y,q=1/this.direction.z,H=this.origin;if(U>=0)J=(Q.min.x-H.x)*U,Z=(Q.max.x-H.x)*U;else J=(Q.max.x-H.x)*U,Z=(Q.min.x-H.x)*U;if(N>=0)K=(Q.min.y-H.y)*N,X=(Q.max.y-H.y)*N;else K=(Q.max.y-H.y)*N,X=(Q.min.y-H.y)*N;if(J>X||K>Z)return null;if(K>J||isNaN(J))J=K;if(X<Z||isNaN(Z))Z=X;if(q>=0)W=(Q.min.z-H.z)*q,Y=(Q.max.z-H.z)*q;else W=(Q.max.z-H.z)*q,Y=(Q.min.z-H.z)*q;if(J>Y||W>Z)return null;if(W>J||J!==J)J=W;if(Y<Z||Z!==Z)Z=Y;if(Z<0)return null;return this.at(J>=0?J:Z,$)}intersectsBox(Q){return this.intersectBox(Q,v9)!==null}intersectTriangle(Q,$,J,Z,K){let X=this.origin,W=this.direction,Y=W.x,U=W.y,N=W.z,q=Q.x-X.x,H=Q.y-X.y,F=Q.z-X.z,G=$.x-X.x,V=$.y-X.y,L=$.z-X.z,z=J.x-X.x,D=J.y-X.y,M=J.z-X.z,P=Math.abs(Y),C=Math.abs(U),_=Math.abs(N),I,k,B,S,g,w,f,j,y,p,u,h;if(P>=C&&P>=_)if(B=Y,w=q,y=G,h=z,Y>=0)I=U,k=N,S=H,g=F,f=V,j=L,p=D,u=M;else I=N,k=U,S=F,g=H,f=L,j=V,p=M,u=D;else if(C>=_)if(B=U,w=H,y=V,h=D,U>=0)I=N,k=Y,S=F,g=q,f=L,j=G,p=M,u=z;else I=Y,k=N,S=q,g=F,f=G,j=L,p=z,u=M;else if(B=N,w=F,y=L,h=M,N>=0)I=Y,k=U,S=q,g=H,f=G,j=V,p=z,u=D;else I=U,k=Y,S=H,g=q,f=V,j=G,p=D,u=z;if(B===0)return null;let i=I/B,m=k/B,n=1/B,F0=S-i*w,q0=g-m*w,s=f-i*y,J0=j-m*y,w0=p-i*h,f0=u-m*h,l0=w0*J0-f0*s,A0=F0*f0-q0*w0,B6=s*q0-J0*F0;if(Z){if(l0<0||A0<0||B6<0)return null}else if((l0<0||A0<0||B6<0)&&(l0>0||A0>0||B6>0))return null;let N6=l0+A0+B6;if(N6===0)return null;let o0=n*(l0*w+A0*y+B6*h);if(N6>0?o0<0:o0>0)return null;return this.at(o0/N6,K)}applyMatrix4(Q){return this.origin.applyMatrix4(Q),this.direction.transformDirection(Q),this}equals(Q){return Q.origin.equals(this.origin)&&Q.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class H8 extends E9{constructor(Q){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z6(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new U8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.lightMap=Q.lightMap,this.lightMapIntensity=Q.lightMapIntensity,this.aoMap=Q.aoMap,this.aoMapIntensity=Q.aoMapIntensity,this.specularMap=Q.specularMap,this.alphaMap=Q.alphaMap,this.envMap=Q.envMap,this.envMapRotation.copy(Q.envMapRotation),this.combine=Q.combine,this.reflectivity=Q.reflectivity,this.refractionRatio=Q.refractionRatio,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.wireframeLinecap=Q.wireframeLinecap,this.wireframeLinejoin=Q.wireframeLinejoin,this.fog=Q.fog,this}}var vX=new M6,E7=new T7,i$=new J7,yX=new A,o$=new A,a$=new A,r$=new A,fX=new A,hX=new A,bX=new A,t$=new r,e$=new r,QJ=new r,pZ=new b6,$J=new b6,xX=new A,JJ=new A;class N0 extends Y8{constructor(Q=new c6,$=new H8){super();this.isMesh=!0,this.type="Mesh",this.geometry=Q,this.material=$,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(Q,$){if(super.copy(Q,$),Q.morphTargetInfluences!==void 0)this.morphTargetInfluences=Q.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(Q.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},Q.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(Q.material)?Q.material.slice():Q.material,this.geometry=Q.geometry,this.count=Q.count,this}updateMorphTargets(){let $=this.geometry.morphAttributes,J=Object.keys($);if(J.length>0){let Z=$[J[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}getVertexPosition(Q,$){return this.getVertexAttribute("position",Q,$)}getVertexAttribute(Q,$,J){let Z=this.geometry,K=Z.attributes[Q],X=Z.morphAttributes[Q],W=Z.morphTargetsRelative;J.fromBufferAttribute(K,$);let Y=this.morphTargetInfluences;if(X&&Y){$J.setScalar(0);for(let U=0,N=X.length;U<N;U++){let q=Y[U];if(q===0)continue;if(pZ.fromBufferAttribute(X[U],$),W)$J.addScaledVector(pZ,q);else $J.addScaledVector(pZ.sub(J),q)}J.add($J)}return J}intersectsFrustum(Q){return Q.intersectsObject(this)}raycast(Q,$){let J=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if(J.boundingSphere===null)J.computeBoundingSphere();if(i$.copy(J.boundingSphere),i$.applyMatrix4(K),E7.copy(Q.ray).recast(Q.near),i$.containsPoint(E7.origin)===!1){if(E7.intersectSphere(i$,yX)===null)return;if(E7.origin.distanceToSquared(yX)>(Q.far-Q.near)**2)return}if(vX.copy(K).invert(),E7.copy(Q.ray).applyMatrix4(vX),J.boundingBox!==null){if(E7.intersectsBox(J.boundingBox)===!1)return}this._computeIntersections(Q,$,E7)}_computeIntersections(Q,$,J){let Z,K=this.geometry,X=this.material,W=K.index,Y=K.attributes.position,U=K.attributes.uv,N=K.attributes.uv1,q=K.attributes.normal,H=K.groups,F=K.drawRange;if(W!==null)if(Array.isArray(X))for(let G=0,V=H.length;G<V;G++){let L=H[G],z=X[L.materialIndex],D=Math.max(L.start,F.start),M=Math.min(W.count,Math.min(L.start+L.count,F.start+F.count));for(let P=D,C=M;P<C;P+=3){let _=W.getX(P),I=W.getX(P+1),k=W.getX(P+2);if(Z=ZJ(this,z,Q,J,U,N,q,_,I,k),Z)Z.faceIndex=Math.floor(P/3),Z.face.materialIndex=L.materialIndex,$.push(Z)}}else{let G=Math.max(0,F.start),V=Math.min(W.count,F.start+F.count);for(let L=G,z=V;L<z;L+=3){let D=W.getX(L),M=W.getX(L+1),P=W.getX(L+2);if(Z=ZJ(this,X,Q,J,U,N,q,D,M,P),Z)Z.faceIndex=Math.floor(L/3),$.push(Z)}}else if(Y!==void 0)if(Array.isArray(X))for(let G=0,V=H.length;G<V;G++){let L=H[G],z=X[L.materialIndex],D=Math.max(L.start,F.start),M=Math.min(Y.count,Math.min(L.start+L.count,F.start+F.count));for(let P=D,C=M;P<C;P+=3){let _=P,I=P+1,k=P+2;if(Z=ZJ(this,z,Q,J,U,N,q,_,I,k),Z)Z.faceIndex=Math.floor(P/3),Z.face.materialIndex=L.materialIndex,$.push(Z)}}else{let G=Math.max(0,F.start),V=Math.min(Y.count,F.start+F.count);for(let L=G,z=V;L<z;L+=3){let D=L,M=L+1,P=L+2;if(Z=ZJ(this,X,Q,J,U,N,q,D,M,P),Z)Z.faceIndex=Math.floor(L/3),$.push(Z)}}}}function eY(Q,$,J,Z,K,X,W,Y){let U;if($.side===1)U=Z.intersectTriangle(W,X,K,!0,Y);else U=Z.intersectTriangle(K,X,W,$.side===0,Y);if(U===null)return null;JJ.copy(Y),JJ.applyMatrix4(Q.matrixWorld);let N=J.ray.origin.distanceTo(JJ);if(N<J.near||N>J.far)return null;return{distance:N,point:JJ.clone(),object:Q}}function ZJ(Q,$,J,Z,K,X,W,Y,U,N){Q.getVertexAttribute("position",Y,o$),Q.getVertexAttribute("position",U,a$),Q.getVertexAttribute("position",N,r$);let q=eY(Q,$,J,Z,o$,a$,r$,xX);if(q){let H=new A;if(G9.getBarycoord(xX,o$,a$,r$,H),K)Q.getVertexAttribute("uv",Y,t$),Q.getVertexAttribute("uv",U,e$),Q.getVertexAttribute("uv",N,QJ),q.uv=new r().addScaledVector(t$,H.x).addScaledVector(e$,H.y).addScaledVector(QJ,H.z);if(X)Q.getVertexAttribute("uv1",Y,t$),Q.getVertexAttribute("uv1",U,e$),Q.getVertexAttribute("uv1",N,QJ),q.uv1=new r().addScaledVector(t$,H.x).addScaledVector(e$,H.y).addScaledVector(QJ,H.z);if(W){if(Q.getVertexAttribute("normal",Y,fX),Q.getVertexAttribute("normal",U,hX),Q.getVertexAttribute("normal",N,bX),q.normal=new A().addScaledVector(fX,H.x).addScaledVector(hX,H.y).addScaledVector(bX,H.z),q.normal.dot(Z.direction)>0)q.normal.multiplyScalar(-1)}let F={a:Y,b:U,c:N,normal:new A,materialIndex:0};G9.getNormal(o$,a$,r$,F.normal),q.face=F,q.barycoord=H}return q}class wJ extends F8{constructor(Q=null,$=1,J=1,Z,K,X,W,Y,U=1003,N=1003,q,H){super(null,X,W,Y,U,N,Z,K,q,H);this.isDataTexture=!0,this.image={data:Q,width:$,height:J},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sQ extends W8{constructor(Q,$,J,Z=1){super(Q,$,J);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(Q){return super.copy(Q),this.meshPerAttribute=Q.meshPerAttribute,this}toJSON(){let Q=super.toJSON();return Q.meshPerAttribute=this.meshPerAttribute,Q.isInstancedBufferAttribute=!0,Q}}var $Q=new M6,gX=new M6,KJ=[],pX=new x9,QN=new M6,xQ=new N0,gQ=new J7;class IJ extends N0{constructor(Q,$,J){super(Q,$);this.isInstancedMesh=!0,this.instanceMatrix=new sQ(new Float32Array(J*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=J,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<J;Z++)this.setMatrixAt(Z,QN)}computeBoundingBox(){let Q=this.geometry,$=this.count;if(this.boundingBox===null)this.boundingBox=new x9;if(Q.boundingBox===null)Q.computeBoundingBox();this.boundingBox.makeEmpty();for(let J=0;J<$;J++)this.getMatrixAt(J,$Q),pX.copy(Q.boundingBox).applyMatrix4($Q),this.boundingBox.union(pX)}computeBoundingSphere(){let Q=this.geometry,$=this.count;if(this.boundingSphere===null)this.boundingSphere=new J7;if(Q.boundingSphere===null)Q.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let J=0;J<$;J++)this.getMatrixAt(J,$Q),gQ.copy(Q.boundingSphere).applyMatrix4($Q),this.boundingSphere.union(gQ)}copy(Q,$){return super.copy(Q,$),this.instanceMatrix.copy(Q.instanceMatrix),this.morphTexture=Q.morphTexture!==null?Q.morphTexture.clone():null,this.instanceColor=Q.instanceColor!==null?Q.instanceColor.clone():null,this.count=Q.count,this.boundingBox=Q.boundingBox!==null?Q.boundingBox.clone():null,this.boundingSphere=Q.boundingSphere!==null?Q.boundingSphere.clone():null,this}getColorAt(Q,$){if(this.instanceColor===null)return $.setRGB(1,1,1);else return $.fromArray(this.instanceColor.array,Q*3)}getMatrixAt(Q,$){return $.fromArray(this.instanceMatrix.array,Q*16)}getMorphAt(Q,$){let J=$.morphTargetInfluences,Z=this.morphTexture.source.data.data,K=J.length+1,X=Q*K+1;for(let W=0;W<J.length;W++)J[W]=Z[X+W]}raycast(Q,$){let J=this.matrixWorld,Z=this.count;if(xQ.geometry=this.geometry,xQ.material=this.material,xQ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(gQ.copy(this.boundingSphere),gQ.applyMatrix4(J),Q.ray.intersectsSphere(gQ)===!1)return;for(let K=0;K<Z;K++){this.getMatrixAt(K,$Q),gX.multiplyMatrices(J,$Q),xQ.matrixWorld=gX,xQ.raycast(Q,KJ);for(let X=0,W=KJ.length;X<W;X++){let Y=KJ[X];Y.instanceId=K,Y.object=this,$.push(Y)}KJ.length=0}}setColorAt(Q,$){if(this.instanceColor===null)this.instanceColor=new sQ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return $.toArray(this.instanceColor.array,Q*3),this}setMatrixAt(Q,$){return $.toArray(this.instanceMatrix.array,Q*16),this}setMorphAt(Q,$){let J=$.morphTargetInfluences,Z=J.length+1;if(this.morphTexture===null)this.morphTexture=new wJ(new Float32Array(Z*this.count),Z,this.count,1028,1015);let K=this.morphTexture.source.data.data,X=0;for(let U=0;U<J.length;U++)X+=J[U];let W=this.geometry.morphTargetsRelative?1:1-X,Y=Z*Q;return K[Y]=W,K.set(J,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var L7=new J7,$N=new r(0.5,0.5),XJ=new A;class R7{constructor(Q=new g8,$=new g8,J=new g8,Z=new g8,K=new g8,X=new g8){this.planes=[Q,$,J,Z,K,X]}set(Q,$,J,Z,K,X){let W=this.planes;return W[0].copy(Q),W[1].copy($),W[2].copy(J),W[3].copy(Z),W[4].copy(K),W[5].copy(X),this}copy(Q){let $=this.planes;for(let J=0;J<6;J++)$[J].copy(Q.planes[J]);return this}setFromProjectionMatrix(Q,$=2000,J=!1){let Z=this.planes,K=Q.elements,X=K[0],W=K[1],Y=K[2],U=K[3],N=K[4],q=K[5],H=K[6],F=K[7],G=K[8],V=K[9],L=K[10],z=K[11],D=K[12],M=K[13],P=K[14],C=K[15];if(Z[0].setComponents(U-X,F-N,z-G,C-D).normalize(),Z[1].setComponents(U+X,F+N,z+G,C+D).normalize(),Z[2].setComponents(U+W,F+q,z+V,C+M).normalize(),Z[3].setComponents(U-W,F-q,z-V,C-M).normalize(),J)Z[4].setComponents(Y,H,L,P).normalize(),Z[5].setComponents(U-Y,F-H,z-L,C-P).normalize();else if(Z[4].setComponents(U-Y,F-H,z-L,C-P).normalize(),$===2000)Z[5].setComponents(U+Y,F+H,z+L,C+P).normalize();else if($===2001)Z[5].setComponents(Y,H,L,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(Q){if(Q.boundingSphere!==void 0){if(Q.boundingSphere===null)Q.computeBoundingSphere();L7.copy(Q.boundingSphere).applyMatrix4(Q.matrixWorld)}else{let $=Q.geometry;if($.boundingSphere===null)$.computeBoundingSphere();L7.copy($.boundingSphere).applyMatrix4(Q.matrixWorld)}return this.intersectsSphere(L7)}intersectsSprite(Q){L7.center.set(0,0,0);let $=$N.distanceTo(Q.center);return L7.radius=0.7071067811865476+$,L7.applyMatrix4(Q.matrixWorld),this.intersectsSphere(L7)}intersectsSphere(Q){let $=this.planes,J=Q.center,Z=-Q.radius;for(let K=0;K<6;K++)if($[K].distanceToPoint(J)<Z)return!1;return!0}intersectsBox(Q){let $=this.planes;for(let J=0;J<6;J++){let Z=$[J];if(XJ.x=Z.normal.x>0?Q.max.x:Q.min.x,XJ.y=Z.normal.y>0?Q.max.y:Q.min.y,XJ.z=Z.normal.z>0?Q.max.z:Q.min.z,Z.distanceToPoint(XJ)<0)return!1}return!0}containsPoint(Q){let $=this.planes;for(let J=0;J<6;J++)if($[J].distanceToPoint(Q)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var mX=new M6;class _J{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(Q){let $=Q.cameras,J=this._frustums;for(let Z=0;Z<$.length;Z++){let K=$[Z];if(mX.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),J[Z]===void 0)J[Z]=new R7;J[Z].setFromProjectionMatrix(mX,K.coordinateSystem,K.reversedDepth)}return this._count=$.length,this}getFrustum(Q){return this._frustums[Q]}intersectsObject(Q){let $=this._frustums;for(let J=0;J<this._count;J++)if($[J].intersectsObject(Q))return!0;return!1}intersectsSprite(Q){let $=this._frustums;for(let J=0;J<this._count;J++)if($[J].intersectsSprite(Q))return!0;return!1}intersectsSphere(Q){let $=this._frustums;for(let J=0;J<this._count;J++)if($[J].intersectsSphere(Q))return!0;return!1}intersectsBox(Q){let $=this._frustums;for(let J=0;J<this._count;J++)if($[J].intersectsBox(Q))return!0;return!1}containsPoint(Q){let $=this._frustums;for(let J=0;J<this._count;J++)if($[J].containsPoint(Q))return!0;return!1}copy(Q){this.coordinateSystem=Q.coordinateSystem;let $=this._frustums,J=Q._frustums;for(let Z=0;Z<Q._count;Z++){if($[Z]===void 0)$[Z]=new R7;$[Z].copy(J[Z])}return this._count=Q._count,this}clone(){return new _J().copy(this)}}class q$ extends E9{constructor(Q){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Z6(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.alphaMap=Q.alphaMap,this.size=Q.size,this.sizeAttenuation=Q.sizeAttenuation,this.fog=Q.fog,this}}var uX=new M6,cZ=new T7,WJ=new J7,UJ=new A;class AJ extends Y8{constructor(Q=new c6,$=new q$){super();this.isPoints=!0,this.type="Points",this.geometry=Q,this.material=$,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(Q,$){if(super.copy(Q,$),Q.morphTargetInfluences!==void 0)this.morphTargetInfluences=Q.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(Q.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},Q.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(Q.material)?Q.material.slice():Q.material,this.geometry=Q.geometry,this}intersectsFrustum(Q){return Q.intersectsObject(this)}raycast(Q,$){let J=this.geometry,Z=this.matrixWorld,K=Q.params.Points.threshold,X=J.drawRange;if(J.boundingSphere===null)J.computeBoundingSphere();if(WJ.copy(J.boundingSphere),WJ.applyMatrix4(Z),WJ.radius+=K,Q.ray.intersectsSphere(WJ)===!1)return;uX.copy(Z).invert(),cZ.copy(Q.ray).applyMatrix4(uX);let W=K/Z.getMaxScaleOnAxis(),Y=W*W,U=J.index,q=J.attributes.position;if(U!==null){let H=Math.max(0,X.start),F=Math.min(U.count,X.start+X.count);for(let G=H,V=F;G<V;G++){let L=U.getX(G);UJ.fromBufferAttribute(q,L),dX(UJ,L,Y,Z,Q,$,this)}}else{let H=Math.max(0,X.start),F=Math.min(q.count,X.start+X.count);for(let G=H,V=F;G<V;G++)UJ.fromBufferAttribute(q,G),dX(UJ,G,Y,Z,Q,$,this)}}updateMorphTargets(){let $=this.geometry.morphAttributes,J=Object.keys($);if(J.length>0){let Z=$[J[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}}function dX(Q,$,J,Z,K,X,W){let Y=cZ.distanceSqToPoint(Q);if(Y<J){let U=new A;cZ.closestPointToPoint(Q,U),U.applyMatrix4(Z);let N=K.ray.origin.distanceTo(U);if(N<K.near||N>K.far)return;X.push({distance:N,distanceToRay:Math.sqrt(Y),point:U,index:$,face:null,faceIndex:null,barycoord:null,object:W})}}class TJ extends F8{constructor(Q=[],$=301,J,Z,K,X,W,Y,U,N){super(Q,$,J,Z,K,X,W,Y,U,N);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(Q){this.image=Q}}class Z7 extends F8{constructor(Q,$,J,Z,K,X,W,Y,U){super(Q,$,J,Z,K,X,W,Y,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class K7 extends F8{constructor(Q,$,J=1014,Z,K,X,W=1003,Y=1003,U,N=1026,q=1){if(N!==1026&&N!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let H={width:Q,height:$,depth:q};super(H,Z,K,X,W,Y,N,J,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(Q){return super.copy(Q),this.source=new K$(Object.assign({},Q.image)),this.compareFunction=Q.compareFunction,this}toJSON(Q){let $=super.toJSON(Q);return $.compareFunction=this.compareFunction,$}}class SJ extends K7{constructor(Q,$=1014,J=301,Z,K,X=1003,W=1003,Y,U=1026){let N={width:Q,height:Q,depth:1},q=[N,N,N,N,N,N];super(Q,Q,$,J,Z,K,X,W,Y,U);this.image=q,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(Q){this.image=Q}}class jJ extends F8{constructor(Q=null){super();this.sourceTexture=Q,this.isExternalTexture=!0}copy(Q){return super.copy(Q),this.sourceTexture=Q.sourceTexture,this}}class t0 extends c6{constructor(Q=1,$=1,J=1,Z=1,K=1,X=1){super();this.type="BoxGeometry",this.parameters={width:Q,height:$,depth:J,widthSegments:Z,heightSegments:K,depthSegments:X};let W=this;Z=Math.floor(Z),K=Math.floor(K),X=Math.floor(X);let Y=[],U=[],N=[],q=[],H=0,F=0;G("z","y","x",-1,-1,J,$,Q,X,K,0),G("z","y","x",1,-1,J,$,-Q,X,K,1),G("x","z","y",1,1,Q,J,$,Z,X,2),G("x","z","y",1,-1,Q,J,-$,Z,X,3),G("x","y","z",1,-1,Q,$,J,Z,K,4),G("x","y","z",-1,-1,Q,$,-J,Z,K,5),this.setIndex(Y),this.setAttribute("position",new R6(U,3)),this.setAttribute("normal",new R6(N,3)),this.setAttribute("uv",new R6(q,2));function G(V,L,z,D,M,P,C,_,I,k,B){let S=P/I,g=C/k,w=P/2,f=C/2,j=_/2,y=I+1,p=k+1,u=0,h=0,i=new A;for(let m=0;m<p;m++){let n=m*g-f;for(let F0=0;F0<y;F0++){let q0=F0*S-w;i[V]=q0*D,i[L]=n*M,i[z]=j,U.push(i.x,i.y,i.z),i[V]=0,i[L]=0,i[z]=_>0?1:-1,N.push(i.x,i.y,i.z),q.push(F0/I),q.push(1-m/k),u+=1}}for(let m=0;m<k;m++)for(let n=0;n<I;n++){let F0=H+n+y*m,q0=H+n+y*(m+1),s=H+(n+1)+y*(m+1),J0=H+(n+1)+y*m;Y.push(F0,q0,J0),Y.push(q0,s,J0),h+=6}W.addGroup(F,h,B),F+=h,H+=u}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new t0(Q.width,Q.height,Q.depth,Q.widthSegments,Q.heightSegments,Q.depthSegments)}}class F$ extends c6{constructor(Q=1,$=32,J=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:Q,segments:$,thetaStart:J,thetaLength:Z},$=Math.max(3,$);let K=[],X=[],W=[],Y=[],U=new A,N=new r;X.push(0,0,0),W.push(0,0,1),Y.push(0.5,0.5);for(let q=0,H=3;q<=$;q++,H+=3){let F=J+q/$*Z;U.x=Q*Math.cos(F),U.y=Q*Math.sin(F),X.push(U.x,U.y,U.z),W.push(0,0,1),N.x=(X[H]/Q+1)/2,N.y=(X[H+1]/Q+1)/2,Y.push(N.x,N.y)}for(let q=1;q<=$;q++)K.push(q,q+1,0);this.setIndex(K),this.setAttribute("position",new R6(X,3)),this.setAttribute("normal",new R6(W,3)),this.setAttribute("uv",new R6(Y,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new F$(Q.radius,Q.segments,Q.thetaStart,Q.thetaLength)}}class D6 extends c6{constructor(Q=1,$=1,J=1,Z=32,K=1,X=!1,W=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:Q,radiusBottom:$,height:J,radialSegments:Z,heightSegments:K,openEnded:X,thetaStart:W,thetaLength:Y};let U=this;Z=Math.floor(Z),K=Math.floor(K);let N=[],q=[],H=[],F=[],G=0,V=[],L=J/2,z=0;if(D(),X===!1){if(Q>0)M(!0);if($>0)M(!1)}this.setIndex(N),this.setAttribute("position",new R6(q,3)),this.setAttribute("normal",new R6(H,3)),this.setAttribute("uv",new R6(F,2));function D(){let P=new A,C=new A,_=0,I=($-Q)/J;for(let k=0;k<=K;k++){let B=[],S=k/K,g=S*($-Q)+Q;for(let w=0;w<=Z;w++){let f=w/Z,j=f*Y+W,y=Math.sin(j),p=Math.cos(j);C.x=g*y,C.y=-S*J+L,C.z=g*p,q.push(C.x,C.y,C.z),P.set(y,I,p).normalize(),H.push(P.x,P.y,P.z),F.push(f,1-S),B.push(G++)}V.push(B)}for(let k=0;k<Z;k++)for(let B=0;B<K;B++){let S=V[B][k],g=V[B+1][k],w=V[B+1][k+1],f=V[B][k+1];if(Q>0||B!==0)N.push(S,g,f),_+=3;if($>0||B!==K-1)N.push(g,w,f),_+=3}U.addGroup(z,_,0),z+=_}function M(P){let C=G,_=new r,I=new A,k=0,B=P===!0?Q:$,S=P===!0?1:-1;for(let w=1;w<=Z;w++)q.push(0,L*S,0),H.push(0,S,0),F.push(0.5,0.5),G++;let g=G;for(let w=0;w<=Z;w++){let j=w/Z*Y+W,y=Math.cos(j),p=Math.sin(j);I.x=B*p,I.y=L*S,I.z=B*y,q.push(I.x,I.y,I.z),H.push(0,S,0),_.x=y*0.5+0.5,_.y=p*0.5*S+0.5,F.push(_.x,_.y),G++}for(let w=0;w<Z;w++){let f=C+w,j=g+w;if(P===!0)N.push(j,j+1,f);else N.push(j+1,j,f);k+=3}U.addGroup(z,k,P===!0?1:2),z+=k}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new D6(Q.radiusTop,Q.radiusBottom,Q.height,Q.radialSegments,Q.heightSegments,Q.openEnded,Q.thetaStart,Q.thetaLength)}}class i6 extends D6{constructor(Q=1,$=1,J=32,Z=1,K=!1,X=0,W=Math.PI*2){super(0,Q,$,J,Z,K,X,W);this.type="ConeGeometry",this.parameters={radius:Q,height:$,radialSegments:J,heightSegments:Z,openEnded:K,thetaStart:X,thetaLength:W}}static fromJSON(Q){return new i6(Q.radius,Q.height,Q.radialSegments,Q.heightSegments,Q.openEnded,Q.thetaStart,Q.thetaLength)}}class H$ extends c6{constructor(Q=[],$=[],J=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:Q,indices:$,radius:J,detail:Z};let K=[],X=[];if(W(Z),U(J),N(),this.setAttribute("position",new R6(K,3)),this.setAttribute("normal",new R6(K.slice(),3)),this.setAttribute("uv",new R6(X,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function W(D){let M=new A,P=new A,C=new A;for(let _=0;_<$.length;_+=3)F($[_+0],M),F($[_+1],P),F($[_+2],C),Y(M,P,C,D)}function Y(D,M,P,C){let _=C+1,I=[];for(let k=0;k<=_;k++){I[k]=[];let B=D.clone().lerp(P,k/_),S=M.clone().lerp(P,k/_),g=_-k;for(let w=0;w<=g;w++)if(w===0&&k===_)I[k][w]=B;else I[k][w]=B.clone().lerp(S,w/g)}for(let k=0;k<_;k++)for(let B=0;B<2*(_-k)-1;B++){let S=Math.floor(B/2);if(B%2===0)H(I[k][S+1]),H(I[k+1][S]),H(I[k][S]);else H(I[k][S+1]),H(I[k+1][S+1]),H(I[k+1][S])}}function U(D){let M=new A;for(let P=0;P<K.length;P+=3)M.x=K[P+0],M.y=K[P+1],M.z=K[P+2],M.normalize().multiplyScalar(D),K[P+0]=M.x,K[P+1]=M.y,K[P+2]=M.z}function N(){let D=new A;for(let M=0;M<K.length;M+=3){D.x=K[M+0],D.y=K[M+1],D.z=K[M+2];let P=L(D)/2/Math.PI+0.5,C=z(D)/Math.PI+0.5;X.push(P,1-C)}G(),q()}function q(){for(let D=0;D<X.length;D+=6){let M=X[D+0],P=X[D+2],C=X[D+4],_=Math.max(M,P,C),I=Math.min(M,P,C);if(_>0.9&&I<0.1){if(M<0.2)X[D+0]+=1;if(P<0.2)X[D+2]+=1;if(C<0.2)X[D+4]+=1}}}function H(D){K.push(D.x,D.y,D.z)}function F(D,M){let P=D*3;M.x=Q[P+0],M.y=Q[P+1],M.z=Q[P+2]}function G(){let D=new A,M=new A,P=new A,C=new A,_=new r,I=new r,k=new r;for(let B=0,S=0;B<K.length;B+=9,S+=6){D.set(K[B+0],K[B+1],K[B+2]),M.set(K[B+3],K[B+4],K[B+5]),P.set(K[B+6],K[B+7],K[B+8]),_.set(X[S+0],X[S+1]),I.set(X[S+2],X[S+3]),k.set(X[S+4],X[S+5]),C.copy(D).add(M).add(P).divideScalar(3);let g=L(C);V(_,S+0,D,g),V(I,S+2,M,g),V(k,S+4,P,g)}}function V(D,M,P,C){if(C<0&&D.x===1)X[M]=D.x-1;if(P.x===0&&P.z===0)X[M]=C/2/Math.PI+0.5}function L(D){return Math.atan2(D.z,-D.x)}function z(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new H$(Q.vertices,Q.indices,Q.radius,Q.detail)}}class c8{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){a0("Curve: .getPoint() not implemented.")}getPointAt(Q,$){let J=this.getUtoTmapping(Q);return this.getPoint(J,$)}getPoints(Q=5){let $=[];for(let J=0;J<=Q;J++)$.push(this.getPoint(J/Q));return $}getSpacedPoints(Q=5){let $=[];for(let J=0;J<=Q;J++)$.push(this.getPointAt(J/Q));return $}getLength(){let Q=this.getLengths();return Q[Q.length-1]}getLengths(Q=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===Q+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let $=[],J,Z=this.getPoint(0),K=0;$.push(0);for(let X=1;X<=Q;X++)J=this.getPoint(X/Q),K+=J.distanceTo(Z),$.push(K),Z=J;return this.cacheArcLengths=$,$}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(Q,$=null){let J=this.getLengths(),Z=0,K=J.length,X;if($)X=$;else X=Q*J[K-1];let W=0,Y=K-1,U;while(W<=Y)if(Z=Math.floor(W+(Y-W)/2),U=J[Z]-X,U<0)W=Z+1;else if(U>0)Y=Z-1;else{Y=Z;break}if(Z=Y,J[Z]===X)return Z/(K-1);let N=J[Z],H=J[Z+1]-N,F=(X-N)/H;return(Z+F)/(K-1)}getTangent(Q,$){let Z=Q-0.0001,K=Q+0.0001;if(Z<0)Z=0;if(K>1)K=1;let X=this.getPoint(Z),W=this.getPoint(K),Y=$||(X.isVector2?new r:new A);return Y.copy(W).sub(X).normalize(),Y}getTangentAt(Q,$){let J=this.getUtoTmapping(Q);return this.getTangent(J,$)}computeFrenetFrames(Q,$=!1){let J=new A,Z=[],K=[],X=[],W=new A,Y=new M6;for(let F=0;F<=Q;F++){let G=F/Q;Z[F]=this.getTangentAt(G,new A)}K[0]=new A,X[0]=new A;let U=Number.MAX_VALUE,N=Math.abs(Z[0].x),q=Math.abs(Z[0].y),H=Math.abs(Z[0].z);if(N<=U)U=N,J.set(1,0,0);if(q<=U)U=q,J.set(0,1,0);if(H<=U)J.set(0,0,1);W.crossVectors(Z[0],J).normalize(),K[0].crossVectors(Z[0],W),X[0].crossVectors(Z[0],K[0]);for(let F=1;F<=Q;F++){if(K[F]=K[F-1].clone(),X[F]=X[F-1].clone(),W.crossVectors(Z[F-1],Z[F]),W.length()>Number.EPSILON){W.normalize();let G=Math.acos(U6(Z[F-1].dot(Z[F]),-1,1));K[F].applyMatrix4(Y.makeRotationAxis(W,G))}X[F].crossVectors(Z[F],K[F])}if($===!0){let F=Math.acos(U6(K[0].dot(K[Q]),-1,1));if(F/=Q,Z[0].dot(W.crossVectors(K[0],K[Q]))>0)F=-F;for(let G=1;G<=Q;G++)K[G].applyMatrix4(Y.makeRotationAxis(Z[G],F*G)),X[G].crossVectors(Z[G],K[G])}return{tangents:Z,normals:K,binormals:X}}clone(){return new this.constructor().copy(this)}copy(Q){return this.arcLengthDivisions=Q.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let Q={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return Q.arcLengthDivisions=this.arcLengthDivisions,Q.type=this.type,Q}fromJSON(Q){return this.arcLengthDivisions=Q.arcLengthDivisions,this.cacheArcLengths=null,this}}class G$ extends c8{constructor(Q=0,$=0,J=1,Z=1,K=0,X=Math.PI*2,W=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=Q,this.aY=$,this.xRadius=J,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=X,this.aClockwise=W,this.aRotation=Y}getPoint(Q,$=new r){let J=$,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,X=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(X)K=0;else K=Z;if(this.aClockwise===!0&&!X)if(K===Z)K=-Z;else K=K-Z;let W=this.aStartAngle+Q*K,Y=this.aX+this.xRadius*Math.cos(W),U=this.aY+this.yRadius*Math.sin(W);if(this.aRotation!==0){let N=Math.cos(this.aRotation),q=Math.sin(this.aRotation),H=Y-this.aX,F=U-this.aY;Y=H*N-F*q+this.aX,U=H*q+F*N+this.aY}return J.set(Y,U)}copy(Q){return super.copy(Q),this.aX=Q.aX,this.aY=Q.aY,this.xRadius=Q.xRadius,this.yRadius=Q.yRadius,this.aStartAngle=Q.aStartAngle,this.aEndAngle=Q.aEndAngle,this.aClockwise=Q.aClockwise,this.aRotation=Q.aRotation,this}toJSON(){let Q=super.toJSON();return Q.aX=this.aX,Q.aY=this.aY,Q.xRadius=this.xRadius,Q.yRadius=this.yRadius,Q.aStartAngle=this.aStartAngle,Q.aEndAngle=this.aEndAngle,Q.aClockwise=this.aClockwise,Q.aRotation=this.aRotation,Q}fromJSON(Q){return super.fromJSON(Q),this.aX=Q.aX,this.aY=Q.aY,this.xRadius=Q.xRadius,this.yRadius=Q.yRadius,this.aStartAngle=Q.aStartAngle,this.aEndAngle=Q.aEndAngle,this.aClockwise=Q.aClockwise,this.aRotation=Q.aRotation,this}}class Z5 extends G${constructor(Q,$,J,Z,K,X){super(Q,$,J,J,Z,K,X);this.isArcCurve=!0,this.type="ArcCurve"}}function K5(){let Q=0,$=0,J=0,Z=0;function K(X,W,Y,U){Q=X,$=Y,J=-3*X+3*W-2*Y-U,Z=2*X-2*W+Y+U}return{initCatmullRom:function(X,W,Y,U,N){K(W,Y,N*(Y-X),N*(U-W))},initNonuniformCatmullRom:function(X,W,Y,U,N,q,H){let F=(W-X)/N-(Y-X)/(N+q)+(Y-W)/q,G=(Y-W)/q-(U-W)/(q+H)+(U-Y)/H;F*=q,G*=q,K(W,Y,F,G)},calc:function(X){let W=X*X,Y=W*X;return Q+$*X+J*W+Z*Y}}}var lX=new A,cX=new A,mZ=new K5,uZ=new K5,dZ=new K5;class X5 extends c8{constructor(Q=[],$=!1,J="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=Q,this.closed=$,this.curveType=J,this.tension=Z}getPoint(Q,$=new A){let J=$,Z=this.points,K=Z.length,X=(K-(this.closed?0:1))*Q,W=Math.floor(X),Y=X-W;if(this.closed)W+=W>0?0:(Math.floor(Math.abs(W)/K)+1)*K;else if(Y===0&&W===K-1)W=K-2,Y=1;let U,N;if(this.closed||W>0)U=Z[(W-1)%K];else cX.subVectors(Z[0],Z[1]).add(Z[0]),U=cX;let q=Z[W%K],H=Z[(W+1)%K];if(this.closed||W+2<K)N=Z[(W+2)%K];else lX.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),N=lX;if(this.curveType==="centripetal"||this.curveType==="chordal"){let F=this.curveType==="chordal"?0.5:0.25,G=Math.pow(U.distanceToSquared(q),F),V=Math.pow(q.distanceToSquared(H),F),L=Math.pow(H.distanceToSquared(N),F);if(V<0.0001)V=1;if(G<0.0001)G=V;if(L<0.0001)L=V;mZ.initNonuniformCatmullRom(U.x,q.x,H.x,N.x,G,V,L),uZ.initNonuniformCatmullRom(U.y,q.y,H.y,N.y,G,V,L),dZ.initNonuniformCatmullRom(U.z,q.z,H.z,N.z,G,V,L)}else if(this.curveType==="catmullrom")mZ.initCatmullRom(U.x,q.x,H.x,N.x,this.tension),uZ.initCatmullRom(U.y,q.y,H.y,N.y,this.tension),dZ.initCatmullRom(U.z,q.z,H.z,N.z,this.tension);return J.set(mZ.calc(Y),uZ.calc(Y),dZ.calc(Y)),J}copy(Q){super.copy(Q),this.points=[];for(let $=0,J=Q.points.length;$<J;$++){let Z=Q.points[$];this.points.push(Z.clone())}return this.closed=Q.closed,this.curveType=Q.curveType,this.tension=Q.tension,this}toJSON(){let Q=super.toJSON();Q.points=[];for(let $=0,J=this.points.length;$<J;$++){let Z=this.points[$];Q.points.push(Z.toArray())}return Q.closed=this.closed,Q.curveType=this.curveType,Q.tension=this.tension,Q}fromJSON(Q){super.fromJSON(Q),this.points=[];for(let $=0,J=Q.points.length;$<J;$++){let Z=Q.points[$];this.points.push(new A().fromArray(Z))}return this.closed=Q.closed,this.curveType=Q.curveType,this.tension=Q.tension,this}}function nX(Q,$,J,Z,K){let X=(Z-$)*0.5,W=(K-J)*0.5,Y=Q*Q,U=Q*Y;return(2*J-2*Z+X+W)*U+(-3*J+3*Z-2*X-W)*Y+X*Q+J}function JN(Q,$){let J=1-Q;return J*J*$}function ZN(Q,$){return 2*(1-Q)*Q*$}function KN(Q,$){return Q*Q*$}function dQ(Q,$,J,Z){return JN(Q,$)+ZN(Q,J)+KN(Q,Z)}function XN(Q,$){let J=1-Q;return J*J*J*$}function WN(Q,$){let J=1-Q;return 3*J*J*Q*$}function UN(Q,$){return 3*(1-Q)*Q*Q*$}function YN(Q,$){return Q*Q*Q*$}function lQ(Q,$,J,Z,K){return XN(Q,$)+WN(Q,J)+UN(Q,Z)+YN(Q,K)}class vJ extends c8{constructor(Q=new r,$=new r,J=new r,Z=new r){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=Q,this.v1=$,this.v2=J,this.v3=Z}getPoint(Q,$=new r){let J=$,Z=this.v0,K=this.v1,X=this.v2,W=this.v3;return J.set(lQ(Q,Z.x,K.x,X.x,W.x),lQ(Q,Z.y,K.y,X.y,W.y)),J}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this.v3.copy(Q.v3),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q.v3=this.v3.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this.v3.fromArray(Q.v3),this}}class W5 extends c8{constructor(Q=new A,$=new A,J=new A,Z=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=Q,this.v1=$,this.v2=J,this.v3=Z}getPoint(Q,$=new A){let J=$,Z=this.v0,K=this.v1,X=this.v2,W=this.v3;return J.set(lQ(Q,Z.x,K.x,X.x,W.x),lQ(Q,Z.y,K.y,X.y,W.y),lQ(Q,Z.z,K.z,X.z,W.z)),J}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this.v3.copy(Q.v3),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q.v3=this.v3.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this.v3.fromArray(Q.v3),this}}class yJ extends c8{constructor(Q=new r,$=new r){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=Q,this.v2=$}getPoint(Q,$=new r){let J=$;if(Q===1)J.copy(this.v2);else J.copy(this.v2).sub(this.v1),J.multiplyScalar(Q).add(this.v1);return J}getPointAt(Q,$){return this.getPoint(Q,$)}getTangent(Q,$=new r){return $.subVectors(this.v2,this.v1).normalize()}getTangentAt(Q,$){return this.getTangent(Q,$)}copy(Q){return super.copy(Q),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class U5 extends c8{constructor(Q=new A,$=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=Q,this.v2=$}getPoint(Q,$=new A){let J=$;if(Q===1)J.copy(this.v2);else J.copy(this.v2).sub(this.v1),J.multiplyScalar(Q).add(this.v1);return J}getPointAt(Q,$){return this.getPoint(Q,$)}getTangent(Q,$=new A){return $.subVectors(this.v2,this.v1).normalize()}getTangentAt(Q,$){return this.getTangent(Q,$)}copy(Q){return super.copy(Q),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class fJ extends c8{constructor(Q=new r,$=new r,J=new r){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=Q,this.v1=$,this.v2=J}getPoint(Q,$=new r){let J=$,Z=this.v0,K=this.v1,X=this.v2;return J.set(dQ(Q,Z.x,K.x,X.x),dQ(Q,Z.y,K.y,X.y)),J}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class Y5 extends c8{constructor(Q=new A,$=new A,J=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=Q,this.v1=$,this.v2=J}getPoint(Q,$=new A){let J=$,Z=this.v0,K=this.v1,X=this.v2;return J.set(dQ(Q,Z.x,K.x,X.x),dQ(Q,Z.y,K.y,X.y),dQ(Q,Z.z,K.z,X.z)),J}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class hJ extends c8{constructor(Q=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=Q}getPoint(Q,$=new r){let J=$,Z=this.points,K=(Z.length-1)*Q,X=Math.floor(K),W=K-X,Y=Z[X===0?X:X-1],U=Z[X],N=Z[X>Z.length-2?Z.length-1:X+1],q=Z[X>Z.length-3?Z.length-1:X+2];return J.set(nX(W,Y.x,U.x,N.x,q.x),nX(W,Y.y,U.y,N.y,q.y)),J}copy(Q){super.copy(Q),this.points=[];for(let $=0,J=Q.points.length;$<J;$++){let Z=Q.points[$];this.points.push(Z.clone())}return this}toJSON(){let Q=super.toJSON();Q.points=[];for(let $=0,J=this.points.length;$<J;$++){let Z=this.points[$];Q.points.push(Z.toArray())}return Q}fromJSON(Q){super.fromJSON(Q),this.points=[];for(let $=0,J=Q.points.length;$<J;$++){let Z=Q.points[$];this.points.push(new r().fromArray(Z))}return this}}var nZ=Object.freeze({__proto__:null,ArcCurve:Z5,CatmullRomCurve3:X5,CubicBezierCurve:vJ,CubicBezierCurve3:W5,EllipseCurve:G$,LineCurve:yJ,LineCurve3:U5,QuadraticBezierCurve:fJ,QuadraticBezierCurve3:Y5,SplineCurve:hJ});class N5 extends c8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(Q){this.curves.push(Q)}closePath(){let Q=this.curves[0].getPoint(0),$=this.curves[this.curves.length-1].getPoint(1);if(!Q.equals($)){let J=Q.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nZ[J]($,Q))}return this}getPoint(Q,$){let J=Q*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=J){let X=Z[K]-J,W=this.curves[K],Y=W.getLength(),U=Y===0?0:1-X/Y;return W.getPointAt(U,$)}K++}return null}getLength(){let Q=this.getCurveLengths();return Q[Q.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let Q=[],$=0;for(let J=0,Z=this.curves.length;J<Z;J++)$+=this.curves[J].getLength(),Q.push($);return this.cacheLengths=Q,Q}getSpacedPoints(Q=40){let $=[];for(let J=0;J<=Q;J++)$.push(this.getPoint(J/Q));if(this.autoClose)$.push($[0]);return $}getPoints(Q=12){let $=[],J;for(let Z=0,K=this.curves;Z<K.length;Z++){let X=K[Z],W=X.isEllipseCurve?Q*2:X.isLineCurve||X.isLineCurve3?1:X.isSplineCurve?Q*X.points.length:Q,Y=X.getPoints(W);for(let U=0;U<Y.length;U++){let N=Y[U];if(J&&J.equals(N))continue;$.push(N),J=N}}if(this.autoClose&&$.length>1&&!$[$.length-1].equals($[0]))$.push($[0]);return $}copy(Q){super.copy(Q),this.curves=[];for(let $=0,J=Q.curves.length;$<J;$++){let Z=Q.curves[$];this.curves.push(Z.clone())}return this.autoClose=Q.autoClose,this.cacheLengths=null,this}toJSON(){let Q=super.toJSON();Q.autoClose=this.autoClose,Q.curves=[];for(let $=0,J=this.curves.length;$<J;$++){let Z=this.curves[$];Q.curves.push(Z.toJSON())}return Q}fromJSON(Q){super.fromJSON(Q),this.autoClose=Q.autoClose,this.curves=[];for(let $=0,J=Q.curves.length;$<J;$++){let Z=Q.curves[$];this.curves.push(new nZ[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class NQ extends N5{constructor(Q){super();if(this.type="Path",this.currentPoint=new r,Q)this.setFromPoints(Q)}setFromPoints(Q){this.moveTo(Q[0].x,Q[0].y);for(let $=1,J=Q.length;$<J;$++)this.lineTo(Q[$].x,Q[$].y);return this}moveTo(Q,$){return this.currentPoint.set(Q,$),this}lineTo(Q,$){let J=new yJ(this.currentPoint.clone(),new r(Q,$));return this.curves.push(J),this.currentPoint.set(Q,$),this}quadraticCurveTo(Q,$,J,Z){let K=new fJ(this.currentPoint.clone(),new r(Q,$),new r(J,Z));return this.curves.push(K),this.currentPoint.set(J,Z),this}bezierCurveTo(Q,$,J,Z,K,X){let W=new vJ(this.currentPoint.clone(),new r(Q,$),new r(J,Z),new r(K,X));return this.curves.push(W),this.currentPoint.set(K,X),this}splineThru(Q){let $=[this.currentPoint.clone()].concat(Q),J=new hJ($);return this.curves.push(J),this.currentPoint.copy(Q[Q.length-1]),this}arc(Q,$,J,Z,K,X){let W=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(Q+W,$+Y,J,Z,K,X),this}absarc(Q,$,J,Z,K,X){return this.absellipse(Q,$,J,J,Z,K,X),this}ellipse(Q,$,J,Z,K,X,W,Y){let U=this.currentPoint.x,N=this.currentPoint.y;return this.absellipse(Q+U,$+N,J,Z,K,X,W,Y),this}absellipse(Q,$,J,Z,K,X,W,Y){let U=new G$(Q,$,J,Z,K,X,W,Y);if(this.curves.length>0){let q=U.getPoint(0);if(!q.equals(this.currentPoint))this.lineTo(q.x,q.y)}this.curves.push(U);let N=U.getPoint(1);return this.currentPoint.copy(N),this}copy(Q){return super.copy(Q),this.currentPoint.copy(Q.currentPoint),this}toJSON(){let Q=super.toJSON();return Q.currentPoint=this.currentPoint.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.currentPoint.fromArray(Q.currentPoint),this}}class X7 extends NQ{constructor(Q){super(Q);this.uuid=b9(),this.type="Shape",this.holes=[]}getPointsHoles(Q){let $=[];for(let J=0,Z=this.holes.length;J<Z;J++)$[J]=this.holes[J].getPoints(Q);return $}extractPoints(Q){return{shape:this.getPoints(Q),holes:this.getPointsHoles(Q)}}copy(Q){super.copy(Q),this.holes=[];for(let $=0,J=Q.holes.length;$<J;$++){let Z=Q.holes[$];this.holes.push(Z.clone())}return this}toJSON(){let Q=super.toJSON();Q.uuid=this.uuid,Q.holes=[];for(let $=0,J=this.holes.length;$<J;$++){let Z=this.holes[$];Q.holes.push(Z.toJSON())}return Q}fromJSON(Q){super.fromJSON(Q),this.uuid=Q.uuid,this.holes=[];for(let $=0,J=Q.holes.length;$<J;$++){let Z=Q.holes[$];this.holes.push(new NQ().fromJSON(Z))}return this}}function NN(Q,$,J=2){let Z=$&&$.length,K=Z?$[0]*J:Q.length,X=WU(Q,0,K,J,!0),W=[];if(!X||X.next===X.prev)return W;let Y,U,N;if(Z)X=VN(Q,$,X,J);if(Q.length>80*J){Y=Q[0],U=Q[1];let q=Y,H=U;for(let F=J;F<K;F+=J){let G=Q[F],V=Q[F+1];if(G<Y)Y=G;if(V<U)U=V;if(G>q)q=G;if(V>H)H=V}N=Math.max(q-Y,H-U),N=N!==0?32767/N:0}return iQ(X,W,J,Y,U,N,0),W}function WU(Q,$,J,Z,K){let X;if(K===CN(Q,$,J,Z)>0)for(let W=$;W<J;W+=Z)X=sX(W/Z|0,Q[W],Q[W+1],X);else for(let W=J-Z;W>=$;W-=Z)X=sX(W/Z|0,Q[W],Q[W+1],X);if(X&&qQ(X,X.next))aQ(X),X=X.next;return X}function B7(Q,$){if(!Q)return Q;if(!$)$=Q;let J=Q,Z;do if(Z=!1,!J.steiner&&(qQ(J,J.next)||u6(J.prev,J,J.next)===0)){if(aQ(J),J=$=J.prev,J===J.next)break;Z=!0}else J=J.next;while(Z||J!==$);return $}function iQ(Q,$,J,Z,K,X,W){if(!Q)return;if(!W&&X)LN(Q,Z,K,X);let Y=Q;while(Q.prev!==Q.next){let{prev:U,next:N}=Q;if(X?FN(Q,Z,K,X):qN(Q)){$.push(U.i,Q.i,N.i),aQ(Q),Q=N.next,Y=N.next;continue}if(Q=N,Q===Y){if(!W)iQ(B7(Q),$,J,Z,K,X,1);else if(W===1)Q=HN(B7(Q),$),iQ(Q,$,J,Z,K,X,2);else if(W===2)GN(Q,$,J,Z,K,X);break}}}function qN(Q){let $=Q.prev,J=Q,Z=Q.next;if(u6($,J,Z)>=0)return!1;let K=$.x,X=J.x,W=Z.x,Y=$.y,U=J.y,N=Z.y,q=Math.min(K,X,W),H=Math.min(Y,U,N),F=Math.max(K,X,W),G=Math.max(Y,U,N),V=Z.next;while(V!==$){if(V.x>=q&&V.x<=F&&V.y>=H&&V.y<=G&&pQ(K,Y,X,U,W,N,V.x,V.y)&&u6(V.prev,V,V.next)>=0)return!1;V=V.next}return!0}function FN(Q,$,J,Z){let K=Q.prev,X=Q,W=Q.next;if(u6(K,X,W)>=0)return!1;let Y=K.x,U=X.x,N=W.x,q=K.y,H=X.y,F=W.y,G=Math.min(Y,U,N),V=Math.min(q,H,F),L=Math.max(Y,U,N),z=Math.max(q,H,F),D=sZ(G,V,$,J,Z),M=sZ(L,z,$,J,Z),P=Q.prevZ,C=Q.nextZ;while(P&&P.z>=D&&C&&C.z<=M){if(P.x>=G&&P.x<=L&&P.y>=V&&P.y<=z&&P!==K&&P!==W&&pQ(Y,q,U,H,N,F,P.x,P.y)&&u6(P.prev,P,P.next)>=0)return!1;if(P=P.prevZ,C.x>=G&&C.x<=L&&C.y>=V&&C.y<=z&&C!==K&&C!==W&&pQ(Y,q,U,H,N,F,C.x,C.y)&&u6(C.prev,C,C.next)>=0)return!1;C=C.nextZ}while(P&&P.z>=D){if(P.x>=G&&P.x<=L&&P.y>=V&&P.y<=z&&P!==K&&P!==W&&pQ(Y,q,U,H,N,F,P.x,P.y)&&u6(P.prev,P,P.next)>=0)return!1;P=P.prevZ}while(C&&C.z<=M){if(C.x>=G&&C.x<=L&&C.y>=V&&C.y<=z&&C!==K&&C!==W&&pQ(Y,q,U,H,N,F,C.x,C.y)&&u6(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function HN(Q,$){let J=Q;do{let Z=J.prev,K=J.next.next;if(!qQ(Z,K)&&YU(Z,J,J.next,K)&&oQ(Z,K)&&oQ(K,Z))$.push(Z.i,J.i,K.i),aQ(J),aQ(J.next),J=Q=K;J=J.next}while(J!==Q);return B7(J)}function GN(Q,$,J,Z,K,X){let W=Q;do{let Y=W.next.next;while(Y!==W.prev){if(W.i!==Y.i&&BN(W,Y)){let U=NU(W,Y);W=B7(W,W.next),U=B7(U,U.next),iQ(W,$,J,Z,K,X,0),iQ(U,$,J,Z,K,X,0);return}Y=Y.next}W=W.next}while(W!==Q)}function VN(Q,$,J,Z){let K=[];for(let X=0,W=$.length;X<W;X++){let Y=$[X]*Z,U=X<W-1?$[X+1]*Z:Q.length,N=WU(Q,Y,U,Z,!1);if(N===N.next)N.steiner=!0;K.push(RN(N))}K.sort(DN);for(let X=0;X<K.length;X++)J=zN(K[X],J);return J}function DN(Q,$){let J=Q.x-$.x;if(J===0){if(J=Q.y-$.y,J===0){let Z=(Q.next.y-Q.y)/(Q.next.x-Q.x),K=($.next.y-$.y)/($.next.x-$.x);J=Z-K}}return J}function zN(Q,$){let J=kN(Q,$);if(!J)return $;let Z=NU(J,Q);return B7(Z,Z.next),B7(J,J.next)}function kN(Q,$){let J=$,Z=Q.x,K=Q.y,X=-1/0,W;if(qQ(Q,J))return J;do{if(qQ(Q,J.next))return J.next;else if(K<=J.y&&K>=J.next.y&&J.next.y!==J.y){let H=J.x+(K-J.y)*(J.next.x-J.x)/(J.next.y-J.y);if(H<=Z&&H>X){if(X=H,W=J.x<J.next.x?J:J.next,H===Z)return W}}J=J.next}while(J!==$);if(!W)return null;let Y=W,U=W.x,N=W.y,q=1/0;J=W;do{if(Z>=J.x&&J.x>=U&&Z!==J.x&&UU(K<N?Z:X,K,U,N,K<N?X:Z,K,J.x,J.y)){let H=Math.abs(K-J.y)/(Z-J.x);if(oQ(J,Q)&&(H<q||H===q&&(J.x>W.x||J.x===W.x&&EN(W,J))))W=J,q=H}J=J.next}while(J!==Y);return W}function EN(Q,$){return u6(Q.prev,Q,$.prev)<0&&u6($.next,Q,Q.next)<0}function LN(Q,$,J,Z){let K=Q;do{if(K.z===0)K.z=sZ(K.x,K.y,$,J,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==Q);K.prevZ.nextZ=null,K.prevZ=null,ON(K)}function ON(Q){let $,J=1;do{let Z=Q,K;Q=null;let X=null;$=0;while(Z){$++;let W=Z,Y=0;for(let N=0;N<J;N++)if(Y++,W=W.nextZ,!W)break;let U=J;while(Y>0||U>0&&W){if(Y!==0&&(U===0||!W||Z.z<=W.z))K=Z,Z=Z.nextZ,Y--;else K=W,W=W.nextZ,U--;if(X)X.nextZ=K;else Q=K;K.prevZ=X,X=K}Z=W}X.nextZ=null,J*=2}while($>1);return Q}function sZ(Q,$,J,Z,K){return Q=(Q-J)*K|0,$=($-Z)*K|0,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,$=($|$<<8)&16711935,$=($|$<<4)&252645135,$=($|$<<2)&858993459,$=($|$<<1)&1431655765,Q|$<<1}function RN(Q){let $=Q,J=Q;do{if($.x<J.x||$.x===J.x&&$.y<J.y)J=$;$=$.next}while($!==Q);return J}function UU(Q,$,J,Z,K,X,W,Y){return(K-W)*($-Y)>=(Q-W)*(X-Y)&&(Q-W)*(Z-Y)>=(J-W)*($-Y)&&(J-W)*(X-Y)>=(K-W)*(Z-Y)}function pQ(Q,$,J,Z,K,X,W,Y){return!(Q===W&&$===Y)&&UU(Q,$,J,Z,K,X,W,Y)}function BN(Q,$){return Q.next.i!==$.i&&Q.prev.i!==$.i&&!MN(Q,$)&&(oQ(Q,$)&&oQ($,Q)&&PN(Q,$)&&(u6(Q.prev,Q,$.prev)||u6(Q,$.prev,$))||qQ(Q,$)&&u6(Q.prev,Q,Q.next)>0&&u6($.prev,$,$.next)>0)}function u6(Q,$,J){return($.y-Q.y)*(J.x-$.x)-($.x-Q.x)*(J.y-$.y)}function qQ(Q,$){return Q.x===$.x&&Q.y===$.y}function YU(Q,$,J,Z){let K=NJ(u6(Q,$,J)),X=NJ(u6(Q,$,Z)),W=NJ(u6(J,Z,Q)),Y=NJ(u6(J,Z,$));if(K!==X&&W!==Y)return!0;if(K===0&&YJ(Q,J,$))return!0;if(X===0&&YJ(Q,Z,$))return!0;if(W===0&&YJ(J,Q,Z))return!0;if(Y===0&&YJ(J,$,Z))return!0;return!1}function YJ(Q,$,J){return $.x<=Math.max(Q.x,J.x)&&$.x>=Math.min(Q.x,J.x)&&$.y<=Math.max(Q.y,J.y)&&$.y>=Math.min(Q.y,J.y)}function NJ(Q){return Q>0?1:Q<0?-1:0}function MN(Q,$){let J=Q;do{if(J.i!==Q.i&&J.next.i!==Q.i&&J.i!==$.i&&J.next.i!==$.i&&YU(J,J.next,Q,$))return!0;J=J.next}while(J!==Q);return!1}function oQ(Q,$){return u6(Q.prev,Q,Q.next)<0?u6(Q,$,Q.next)>=0&&u6(Q,Q.prev,$)>=0:u6(Q,$,Q.prev)<0||u6(Q,Q.next,$)<0}function PN(Q,$){let J=Q,Z=!1,K=(Q.x+$.x)/2,X=(Q.y+$.y)/2;do{if(J.y>X!==J.next.y>X&&J.next.y!==J.y&&K<(J.next.x-J.x)*(X-J.y)/(J.next.y-J.y)+J.x)Z=!Z;J=J.next}while(J!==Q);return Z}function NU(Q,$){let J=iZ(Q.i,Q.x,Q.y),Z=iZ($.i,$.x,$.y),K=Q.next,X=$.prev;return Q.next=$,$.prev=Q,J.next=K,K.prev=J,Z.next=J,J.prev=Z,X.next=Z,Z.prev=X,Z}function sX(Q,$,J,Z){let K=iZ(Q,$,J);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function aQ(Q){if(Q.next.prev=Q.prev,Q.prev.next=Q.next,Q.prevZ)Q.prevZ.nextZ=Q.nextZ;if(Q.nextZ)Q.nextZ.prevZ=Q.prevZ}function iZ(Q,$,J){return{i:Q,x:$,y:J,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function CN(Q,$,J,Z){let K=0;for(let X=$,W=J-Z;X<J;X+=Z)K+=(Q[W]-Q[X])*(Q[X+1]+Q[W+1]),W=X;return K}class qU{static triangulate(Q,$,J=2){return NN(Q,$,J)}}class O7{static area(Q){let $=Q.length,J=0;for(let Z=$-1,K=0;K<$;Z=K++)J+=Q[Z].x*Q[K].y-Q[K].x*Q[Z].y;return J*0.5}static isClockWise(Q){return O7.area(Q)<0}static triangulateShape(Q,$){let J=[],Z=[],K=[];iX(Q),oX(J,Q);let X=Q.length;$.forEach(iX);for(let Y=0;Y<$.length;Y++)Z.push(X),X+=$[Y].length,oX(J,$[Y]);let W=qU.triangulate(J,Z);for(let Y=0;Y<W.length;Y+=3)K.push(W.slice(Y,Y+3));return K}}function iX(Q){let $=Q.length;if($>2&&Q[$-1].equals(Q[0]))Q.pop()}function oX(Q,$){for(let J=0;J<$.length;J++)Q.push($[J].x),Q.push($[J].y)}class W7 extends c6{constructor(Q=new X7([new r(0.5,0.5),new r(-0.5,0.5),new r(-0.5,-0.5),new r(0.5,-0.5)]),$={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:Q,options:$},Q=Array.isArray(Q)?Q:[Q];let J=this,Z=[],K=[];for(let W=0,Y=Q.length;W<Y;W++){let U=Q[W];X(U)}this.setAttribute("position",new R6(Z,3)),this.setAttribute("uv",new R6(K,2)),this.computeVertexNormals();function X(W){let Y=[],U=$.curveSegments!==void 0?$.curveSegments:12,N=$.steps!==void 0?$.steps:1,q=$.depth!==void 0?$.depth:1,H=$.bevelEnabled!==void 0?$.bevelEnabled:!0,F=$.bevelThickness!==void 0?$.bevelThickness:0.2,G=$.bevelSize!==void 0?$.bevelSize:F-0.1,V=$.bevelOffset!==void 0?$.bevelOffset:0,L=$.bevelSegments!==void 0?$.bevelSegments:3,z=$.extrudePath,D=$.UVGenerator!==void 0?$.UVGenerator:wN,M,P=!1,C,_,I,k;if(z){M=z.getSpacedPoints(N),P=!0,H=!1;let K0=z.isCatmullRomCurve3?z.closed:!1;C=z.computeFrenetFrames(N,K0),_=new A,I=new A,k=new A}if(!H)L=0,F=0,G=0,V=0;let B=W.extractPoints(U),S=B.shape,g=B.holes;if(!O7.isClockWise(S))S=S.reverse();for(let K0=0,G0=g.length;K0<G0;K0++){let z0=g[K0];if(O7.isClockWise(z0))g[K0]=z0.reverse()}function f(K0){let T0=K0[0];for(let S0=1;S0<=K0.length;S0++){let c0=S0%K0.length,u0=K0[c0],G6=u0.x-T0.x,F6=u0.y-T0.y,C6=G6*G6+F6*F6,x=Math.max(Math.abs(u0.x),Math.abs(u0.y),Math.abs(T0.x),Math.abs(T0.y)),e6=0.000000000000000000010000000000000001*x*x;if(C6<=e6){K0.splice(c0,1),S0--;continue}T0=u0}}f(S),g.forEach(f);let j=g.length,y=S;for(let K0=0;K0<j;K0++){let G0=g[K0];S=S.concat(G0)}function p(K0,G0,z0){if(!G0)i0("ExtrudeGeometry: vec does not exist");return K0.clone().addScaledVector(G0,z0)}let u=S.length;function h(K0,G0,z0){let T0,S0,c0,u0=K0.x-G0.x,G6=K0.y-G0.y,F6=z0.x-K0.x,C6=z0.y-K0.y,x=u0*u0+G6*G6,e6=u0*C6-G6*F6;if(Math.abs(e6)>Number.EPSILON){let W6=Math.sqrt(x),s6=Math.sqrt(F6*F6+C6*C6),L0=G0.x-G6/W6,T6=G0.y+u0/W6,r0=z0.x-C6/s6,J6=z0.y+F6/s6,Q8=((r0-L0)*C6-(J6-T6)*F6)/(u0*C6-G6*F6);T0=L0+u0*Q8-K0.x,S0=T6+G6*Q8-K0.y;let T=T0*T0+S0*S0;if(T<=2)return new r(T0,S0);else c0=Math.sqrt(T/2)}else{let W6=!1;if(u0>Number.EPSILON){if(F6>Number.EPSILON)W6=!0}else if(u0<-Number.EPSILON){if(F6<-Number.EPSILON)W6=!0}else if(Math.sign(G6)===Math.sign(C6))W6=!0;if(W6)T0=-G6,S0=u0,c0=Math.sqrt(x);else T0=u0,S0=G6,c0=Math.sqrt(x/2)}return new r(T0/c0,S0/c0)}let i=[];for(let K0=0,G0=y.length,z0=G0-1,T0=K0+1;K0<G0;K0++,z0++,T0++){if(z0===G0)z0=0;if(T0===G0)T0=0;i[K0]=h(y[K0],y[z0],y[T0])}let m=[],n,F0=i.concat();for(let K0=0,G0=j;K0<G0;K0++){let z0=g[K0];n=[];for(let T0=0,S0=z0.length,c0=S0-1,u0=T0+1;T0<S0;T0++,c0++,u0++){if(c0===S0)c0=0;if(u0===S0)u0=0;n[T0]=h(z0[T0],z0[c0],z0[u0])}m.push(n),F0=F0.concat(n)}let q0;if(L===0)q0=O7.triangulateShape(y,g);else{let K0=[],G0=[];for(let z0=0;z0<L;z0++){let T0=z0/L,S0=F*Math.cos(T0*Math.PI/2),c0=G*Math.sin(T0*Math.PI/2)+V;for(let u0=0,G6=y.length;u0<G6;u0++){let F6=p(y[u0],i[u0],c0);if(A0(F6.x,F6.y,-S0),T0===0)K0.push(F6)}for(let u0=0,G6=j;u0<G6;u0++){let F6=g[u0];n=m[u0];let C6=[];for(let x=0,e6=F6.length;x<e6;x++){let W6=p(F6[x],n[x],c0);if(A0(W6.x,W6.y,-S0),T0===0)C6.push(W6)}if(T0===0)G0.push(C6)}}q0=O7.triangulateShape(K0,G0)}let s=q0.length,J0=G+V;for(let K0=0;K0<u;K0++){let G0=H?p(S[K0],F0[K0],J0):S[K0];if(!P)A0(G0.x,G0.y,0);else I.copy(C.normals[0]).multiplyScalar(G0.x),_.copy(C.binormals[0]).multiplyScalar(G0.y),k.copy(M[0]).add(I).add(_),A0(k.x,k.y,k.z)}for(let K0=1;K0<=N;K0++)for(let G0=0;G0<u;G0++){let z0=H?p(S[G0],F0[G0],J0):S[G0];if(!P)A0(z0.x,z0.y,q/N*K0);else I.copy(C.normals[K0]).multiplyScalar(z0.x),_.copy(C.binormals[K0]).multiplyScalar(z0.y),k.copy(M[K0]).add(I).add(_),A0(k.x,k.y,k.z)}for(let K0=L-1;K0>=0;K0--){let G0=K0/L,z0=F*Math.cos(G0*Math.PI/2),T0=G*Math.sin(G0*Math.PI/2)+V;for(let S0=0,c0=y.length;S0<c0;S0++){let u0=p(y[S0],i[S0],T0);A0(u0.x,u0.y,q+z0)}for(let S0=0,c0=g.length;S0<c0;S0++){let u0=g[S0];n=m[S0];for(let G6=0,F6=u0.length;G6<F6;G6++){let C6=p(u0[G6],n[G6],T0);if(!P)A0(C6.x,C6.y,q+z0);else A0(C6.x,C6.y+M[N-1].y,M[N-1].x+z0)}}}w0(),f0();function w0(){let K0=Z.length/3;if(H){let G0=0,z0=u*G0;for(let T0=0;T0<s;T0++){let S0=q0[T0];B6(S0[2]+z0,S0[1]+z0,S0[0]+z0)}G0=N+L*2,z0=u*G0;for(let T0=0;T0<s;T0++){let S0=q0[T0];B6(S0[0]+z0,S0[1]+z0,S0[2]+z0)}}else{for(let G0=0;G0<s;G0++){let z0=q0[G0];B6(z0[2],z0[1],z0[0])}for(let G0=0;G0<s;G0++){let z0=q0[G0];B6(z0[0]+u*N,z0[1]+u*N,z0[2]+u*N)}}J.addGroup(K0,Z.length/3-K0,0)}function f0(){let K0=Z.length/3,G0=0;l0(y,G0),G0+=y.length;for(let z0=0,T0=g.length;z0<T0;z0++){let S0=g[z0];l0(S0,G0),G0+=S0.length}J.addGroup(K0,Z.length/3-K0,1)}function l0(K0,G0){let z0=K0.length;while(--z0>=0){let T0=z0,S0=z0-1;if(S0<0)S0=K0.length-1;for(let c0=0,u0=N+L*2;c0<u0;c0++){let G6=u*c0,F6=u*(c0+1),C6=G0+T0+G6,x=G0+S0+G6,e6=G0+S0+F6,W6=G0+T0+F6;N6(C6,x,e6,W6)}}}function A0(K0,G0,z0){Y.push(K0),Y.push(G0),Y.push(z0)}function B6(K0,G0,z0){o0(K0),o0(G0),o0(z0);let T0=Z.length/3,S0=D.generateTopUV(J,Z,T0-3,T0-2,T0-1);O6(S0[0]),O6(S0[1]),O6(S0[2])}function N6(K0,G0,z0,T0){o0(K0),o0(G0),o0(T0),o0(G0),o0(z0),o0(T0);let S0=Z.length/3,c0=D.generateSideWallUV(J,Z,S0-6,S0-3,S0-2,S0-1);O6(c0[0]),O6(c0[1]),O6(c0[3]),O6(c0[1]),O6(c0[2]),O6(c0[3])}function o0(K0){Z.push(Y[K0*3+0]),Z.push(Y[K0*3+1]),Z.push(Y[K0*3+2])}function O6(K0){K.push(K0.x),K.push(K0.y)}}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}toJSON(){let Q=super.toJSON(),$=this.parameters.shapes,J=this.parameters.options;return IN($,J,Q)}static fromJSON(Q,$){let J=[];for(let K=0,X=Q.shapes.length;K<X;K++){let W=$[Q.shapes[K]];J.push(W)}let Z=Q.options.extrudePath;if(Z!==void 0)Q.options.extrudePath=new nZ[Z.type]().fromJSON(Z);return new W7(J,Q.options)}}var wN={generateTopUV:function(Q,$,J,Z,K){let X=$[J*3],W=$[J*3+1],Y=$[Z*3],U=$[Z*3+1],N=$[K*3],q=$[K*3+1];return[new r(X,W),new r(Y,U),new r(N,q)]},generateSideWallUV:function(Q,$,J,Z,K,X){let W=$[J*3],Y=$[J*3+1],U=$[J*3+2],N=$[Z*3],q=$[Z*3+1],H=$[Z*3+2],F=$[K*3],G=$[K*3+1],V=$[K*3+2],L=$[X*3],z=$[X*3+1],D=$[X*3+2];if(Math.abs(Y-q)<Math.abs(W-N))return[new r(W,1-U),new r(N,1-H),new r(F,1-V),new r(L,1-D)];else return[new r(Y,1-U),new r(q,1-H),new r(G,1-V),new r(z,1-D)]}};function IN(Q,$,J){if(J.shapes=[],Array.isArray(Q))for(let Z=0,K=Q.length;Z<K;Z++){let X=Q[Z];J.shapes.push(X.uuid)}else J.shapes.push(Q.uuid);if(J.options=Object.assign({},$),$.extrudePath!==void 0)J.options.extrudePath=$.extrudePath.toJSON();return J}class W9 extends H${constructor(Q=1,$=0){let J=(1+Math.sqrt(5))/2,Z=[-1,J,0,1,J,0,-1,-J,0,1,-J,0,0,-1,J,0,1,J,0,-1,-J,0,1,-J,J,0,-1,J,0,1,-J,0,-1,-J,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,K,Q,$);this.type="IcosahedronGeometry",this.parameters={radius:Q,detail:$}}static fromJSON(Q){return new W9(Q.radius,Q.detail)}}class zQ extends c6{constructor(Q=[new r(0,-0.5),new r(0.5,0),new r(0,0.5)],$=12,J=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:Q,segments:$,phiStart:J,phiLength:Z},$=Math.floor($),Z=U6(Z,0,Math.PI*2);let K=[],X=[],W=[],Y=[],U=[],N=1/$,q=new A,H=new r,F=new A,G=new A,V=new A,L=0,z=0;for(let D=0;D<=Q.length-1;D++)switch(D){case 0:L=Q[D+1].x-Q[D].x,z=Q[D+1].y-Q[D].y,F.x=z*1,F.y=-L,F.z=z*0,V.copy(F),F.normalize(),Y.push(F.x,F.y,F.z);break;case Q.length-1:V.normalize(),Y.push(V.x,V.y,V.z);break;default:L=Q[D+1].x-Q[D].x,z=Q[D+1].y-Q[D].y,F.x=z*1,F.y=-L,F.z=z*0,G.copy(F),F.x+=V.x,F.y+=V.y,F.z+=V.z,F.normalize(),Y.push(F.x,F.y,F.z),V.copy(G)}for(let D=0;D<=$;D++){let M=J+D*N*Z,P=Math.sin(M),C=Math.cos(M);for(let _=0;_<=Q.length-1;_++){q.x=Q[_].x*P,q.y=Q[_].y,q.z=Q[_].x*C,X.push(q.x,q.y,q.z),H.x=D/$,H.y=_/(Q.length-1),W.push(H.x,H.y);let I=Y[3*_+0]*P,k=Y[3*_+1],B=Y[3*_+0]*C;U.push(I,k,B)}}for(let D=0;D<$;D++)for(let M=0;M<Q.length-1;M++){let P=M+D*Q.length,C=P,_=P+Q.length,I=P+Q.length+1,k=P+1;K.push(C,_,k),K.push(I,k,_)}this.setIndex(K),this.setAttribute("position",new R6(X,3)),this.setAttribute("uv",new R6(W,2)),this.setAttribute("normal",new R6(U,3))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new zQ(Q.points,Q.segments,Q.phiStart,Q.phiLength)}}class S7 extends H${constructor(Q=1,$=0){let J=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(J,Z,Q,$);this.type="OctahedronGeometry",this.parameters={radius:Q,detail:$}}static fromJSON(Q){return new S7(Q.radius,Q.detail)}}class U9 extends c6{constructor(Q=1,$=1,J=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:Q,height:$,widthSegments:J,heightSegments:Z};let K=Q/2,X=$/2,W=Math.floor(J),Y=Math.floor(Z),U=W+1,N=Y+1,q=Q/W,H=$/Y,F=[],G=[],V=[],L=[];for(let z=0;z<N;z++){let D=z*H-X;for(let M=0;M<U;M++){let P=M*q-K;G.push(P,-D,0),V.push(0,0,1),L.push(M/W),L.push(1-z/Y)}}for(let z=0;z<Y;z++)for(let D=0;D<W;D++){let M=D+U*z,P=D+U*(z+1),C=D+1+U*(z+1),_=D+1+U*z;F.push(M,P,_),F.push(P,C,_)}this.setIndex(F),this.setAttribute("position",new R6(G,3)),this.setAttribute("normal",new R6(V,3)),this.setAttribute("uv",new R6(L,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new U9(Q.width,Q.height,Q.widthSegments,Q.heightSegments)}}class j7 extends c6{constructor(Q=0.5,$=1,J=32,Z=1,K=0,X=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:Q,outerRadius:$,thetaSegments:J,phiSegments:Z,thetaStart:K,thetaLength:X},J=Math.max(3,J),Z=Math.max(1,Z);let W=[],Y=[],U=[],N=[],q=Q,H=($-Q)/Z,F=new A,G=new r;for(let V=0;V<=Z;V++){for(let L=0;L<=J;L++){let z=K+L/J*X;F.x=q*Math.cos(z),F.y=q*Math.sin(z),Y.push(F.x,F.y,F.z),U.push(0,0,1),G.x=(F.x/$+1)/2,G.y=(F.y/$+1)/2,N.push(G.x,G.y)}q+=H}for(let V=0;V<Z;V++){let L=V*(J+1);for(let z=0;z<J;z++){let D=z+L,M=D,P=D+J+1,C=D+J+2,_=D+1;W.push(M,P,_),W.push(P,C,_)}}this.setIndex(W),this.setAttribute("position",new R6(Y,3)),this.setAttribute("normal",new R6(U,3)),this.setAttribute("uv",new R6(N,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new j7(Q.innerRadius,Q.outerRadius,Q.thetaSegments,Q.phiSegments,Q.thetaStart,Q.thetaLength)}}class L6 extends c6{constructor(Q=1,$=32,J=16,Z=0,K=Math.PI*2,X=0,W=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:Q,widthSegments:$,heightSegments:J,phiStart:Z,phiLength:K,thetaStart:X,thetaLength:W},$=Math.max(3,Math.floor($)),J=Math.max(2,Math.floor(J));let Y=Math.min(X+W,Math.PI),U=0,N=[],q=new A,H=new A,F=[],G=[],V=[],L=[];for(let z=0;z<=J;z++){let D=[],M=z/J,P=X+M*W,C=Q*Math.cos(P),_=Math.sqrt(Q*Q-C*C),I=0;if(z===0&&X===0)I=0.5/$;else if(z===J&&Y===Math.PI)I=-0.5/$;for(let k=0;k<=$;k++){let B=k/$,S=Z+B*K;q.x=-_*Math.cos(S),q.y=C,q.z=_*Math.sin(S),G.push(q.x,q.y,q.z),H.copy(q).normalize(),V.push(H.x,H.y,H.z),L.push(B+I,1-M),D.push(U++)}N.push(D)}for(let z=0;z<J;z++)for(let D=0;D<$;D++){let M=N[z][D+1],P=N[z][D],C=N[z+1][D],_=N[z+1][D+1];if(z!==0||X>0)F.push(M,P,_);if(z!==J-1||Y<Math.PI)F.push(P,C,_)}this.setIndex(F),this.setAttribute("position",new R6(G,3)),this.setAttribute("normal",new R6(V,3)),this.setAttribute("uv",new R6(L,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new L6(Q.radius,Q.widthSegments,Q.heightSegments,Q.phiStart,Q.phiLength,Q.thetaStart,Q.thetaLength)}}class d6 extends c6{constructor(Q=1,$=0.4,J=12,Z=48,K=Math.PI*2,X=0,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:Q,tube:$,radialSegments:J,tubularSegments:Z,arc:K,thetaStart:X,thetaLength:W},J=Math.floor(J),Z=Math.floor(Z);let Y=[],U=[],N=[],q=[],H=new A,F=new A,G=new A;for(let V=0;V<=J;V++){let L=X+V/J*W;for(let z=0;z<=Z;z++){let D=z/Z*K;F.x=(Q+$*Math.cos(L))*Math.cos(D),F.y=(Q+$*Math.cos(L))*Math.sin(D),F.z=$*Math.sin(L),U.push(F.x,F.y,F.z),H.x=Q*Math.cos(D),H.y=Q*Math.sin(D),G.subVectors(F,H).normalize(),N.push(G.x,G.y,G.z),q.push(z/Z),q.push(V/J)}}for(let V=1;V<=J;V++)for(let L=1;L<=Z;L++){let z=(Z+1)*V+L-1,D=(Z+1)*(V-1)+L-1,M=(Z+1)*(V-1)+L,P=(Z+1)*V+L;Y.push(z,D,P),Y.push(D,M,P)}this.setIndex(Y),this.setAttribute("position",new R6(U,3)),this.setAttribute("normal",new R6(N,3)),this.setAttribute("uv",new R6(q,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new d6(Q.radius,Q.tube,Q.radialSegments,Q.tubularSegments,Q.arc,Q.thetaStart,Q.thetaLength)}}function v7(Q){let $={};for(let J in Q){$[J]={};for(let Z in Q[J]){let K=Q[J][Z];if(aX(K))if(K.isRenderTargetTexture)a0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[J][Z]=null;else $[J][Z]=K.clone();else if(Array.isArray(K))if(aX(K[0])){let X=[];for(let W=0,Y=K.length;W<Y;W++)X[W]=K[W].clone();$[J][Z]=X}else $[J][Z]=K.slice();else $[J][Z]=K}}return $}function O8(Q){let $={};for(let J=0;J<Q.length;J++){let Z=v7(Q[J]);for(let K in Z)$[K]=Z[K]}return $}function aX(Q){return Q&&(Q.isColor||Q.isMatrix3||Q.isMatrix4||Q.isVector2||Q.isVector3||Q.isVector4||Q.isTexture||Q.isQuaternion)}function _N(Q){let $=[];for(let J=0;J<Q.length;J++)$.push(Q[J].clone());return $}function q5(Q){let $=Q.getRenderTarget();if($===null)return Q.outputColorSpace;if($.isXRRenderTarget===!0)return $.texture.colorSpace;return E6.workingColorSpace}var FU={clone:v7,merge:O8},AN=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TN=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class g9 extends E9{constructor(Q){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AN,this.fragmentShader=TN,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,Q!==void 0)this.setValues(Q)}copy(Q){return super.copy(Q),this.fragmentShader=Q.fragmentShader,this.vertexShader=Q.vertexShader,this.uniforms=v7(Q.uniforms),this.uniformsGroups=_N(Q.uniformsGroups),this.defines=Object.assign({},Q.defines),this.linewidth=Q.linewidth,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.fog=Q.fog,this.lights=Q.lights,this.clipping=Q.clipping,this.extensions=Object.assign({},Q.extensions),this.glslVersion=Q.glslVersion,this.defaultAttributeValues=Object.assign({},Q.defaultAttributeValues),this.index0AttributeName=Q.index0AttributeName,this.uniformsNeedUpdate=Q.uniformsNeedUpdate,this}toJSON(Q){let $=super.toJSON(Q);$.glslVersion=this.glslVersion,$.uniforms={};for(let Z in this.uniforms){let X=this.uniforms[Z].value;if(X&&X.isTexture)$.uniforms[Z]={type:"t",value:X.toJSON(Q).uuid};else if(X&&X.isColor)$.uniforms[Z]={type:"c",value:X.getHex()};else if(X&&X.isVector2)$.uniforms[Z]={type:"v2",value:X.toArray()};else if(X&&X.isVector3)$.uniforms[Z]={type:"v3",value:X.toArray()};else if(X&&X.isVector4)$.uniforms[Z]={type:"v4",value:X.toArray()};else if(X&&X.isMatrix3)$.uniforms[Z]={type:"m3",value:X.toArray()};else if(X&&X.isMatrix4)$.uniforms[Z]={type:"m4",value:X.toArray()};else $.uniforms[Z]={value:X}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let J={};for(let Z in this.extensions)if(this.extensions[Z]===!0)J[Z]=!0;if(Object.keys(J).length>0)$.extensions=J;return $}fromJSON(Q,$){if(super.fromJSON(Q,$),Q.uniforms!==void 0)for(let J in Q.uniforms){let Z=Q.uniforms[J];switch(this.uniforms[J]={},Z.type){case"t":this.uniforms[J].value=$[Z.value]||null;break;case"c":this.uniforms[J].value=new Z6().setHex(Z.value);break;case"v2":this.uniforms[J].value=new r().fromArray(Z.value);break;case"v3":this.uniforms[J].value=new A().fromArray(Z.value);break;case"v4":this.uniforms[J].value=new b6().fromArray(Z.value);break;case"m3":this.uniforms[J].value=new K6().fromArray(Z.value);break;case"m4":this.uniforms[J].value=new M6().fromArray(Z.value);break;default:this.uniforms[J].value=Z.value}}if(Q.defines!==void 0)this.defines=Q.defines;if(Q.vertexShader!==void 0)this.vertexShader=Q.vertexShader;if(Q.fragmentShader!==void 0)this.fragmentShader=Q.fragmentShader;if(Q.glslVersion!==void 0)this.glslVersion=Q.glslVersion;if(Q.extensions!==void 0)for(let J in Q.extensions)this.extensions[J]=Q.extensions[J];if(Q.lights!==void 0)this.lights=Q.lights;if(Q.clipping!==void 0)this.clipping=Q.clipping;return this}}class F5 extends g9{constructor(Q){super(Q);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Y0 extends E9{constructor(Q){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Z6(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z6(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new r(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new U8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.defines={STANDARD:""},this.color.copy(Q.color),this.roughness=Q.roughness,this.metalness=Q.metalness,this.map=Q.map,this.lightMap=Q.lightMap,this.lightMapIntensity=Q.lightMapIntensity,this.aoMap=Q.aoMap,this.aoMapIntensity=Q.aoMapIntensity,this.emissive.copy(Q.emissive),this.emissiveMap=Q.emissiveMap,this.emissiveIntensity=Q.emissiveIntensity,this.bumpMap=Q.bumpMap,this.bumpScale=Q.bumpScale,this.normalMap=Q.normalMap,this.normalMapType=Q.normalMapType,this.normalScale.copy(Q.normalScale),this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this.roughnessMap=Q.roughnessMap,this.metalnessMap=Q.metalnessMap,this.alphaMap=Q.alphaMap,this.envMap=Q.envMap,this.envMapRotation.copy(Q.envMapRotation),this.envMapIntensity=Q.envMapIntensity,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.wireframeLinecap=Q.wireframeLinecap,this.wireframeLinejoin=Q.wireframeLinejoin,this.flatShading=Q.flatShading,this.fog=Q.fog,this}}class bJ extends E9{constructor(Q){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Z6(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z6(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new r(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new U8,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.lightMap=Q.lightMap,this.lightMapIntensity=Q.lightMapIntensity,this.aoMap=Q.aoMap,this.aoMapIntensity=Q.aoMapIntensity,this.emissive.copy(Q.emissive),this.emissiveMap=Q.emissiveMap,this.emissiveIntensity=Q.emissiveIntensity,this.bumpMap=Q.bumpMap,this.bumpScale=Q.bumpScale,this.normalMap=Q.normalMap,this.normalMapType=Q.normalMapType,this.normalScale.copy(Q.normalScale),this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this.specularMap=Q.specularMap,this.alphaMap=Q.alphaMap,this.envMap=Q.envMap,this.envMapRotation.copy(Q.envMapRotation),this.combine=Q.combine,this.reflectivity=Q.reflectivity,this.envMapIntensity=Q.envMapIntensity,this.refractionRatio=Q.refractionRatio,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.wireframeLinecap=Q.wireframeLinecap,this.wireframeLinejoin=Q.wireframeLinejoin,this.flatShading=Q.flatShading,this.fog=Q.fog,this}}class H5 extends E9{constructor(Q){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(Q)}copy(Q){return super.copy(Q),this.depthPacking=Q.depthPacking,this.map=Q.map,this.alphaMap=Q.alphaMap,this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this}}class G5 extends E9{constructor(Q){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(Q)}copy(Q){return super.copy(Q),this.map=Q.map,this.alphaMap=Q.alphaMap,this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this}}function JQ(Q,$){if(!Q||Q.constructor===$)return Q;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(Q);return Array.prototype.slice.call(Q)}function qJ(Q){return Q!==void 0&&Q.inTangents!==void 0&&Q.outTangents!==void 0}class y7{constructor(Q,$,J,Z){this.parameterPositions=Q,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new $.constructor(J),this.sampleValues=$,this.valueSize=J,this.settings=null,this.DefaultSettings_={}}evaluate(Q){let $=this.parameterPositions,J=this._cachedIndex,Z=$[J],K=$[J-1];J:{Q:{let X;$:{Z:if(!(Q<Z)){for(let W=J+2;;){if(Z===void 0){if(Q<K)break Z;return J=$.length,this._cachedIndex=J,this.copySampleValue_(J-1)}if(J===W)break;if(K=Z,Z=$[++J],Q<Z)break Q}X=$.length;break $}if(!(Q>=K)){let W=$[1];if(Q<W)J=2,K=W;for(let Y=J-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(J===Y)break;if(Z=K,K=$[--J-1],Q>=K)break Q}X=J,J=0;break $}break J}while(J<X){let W=J+X>>>1;if(Q<$[W])X=W;else J=W+1}if(Z=$[J],K=$[J-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return J=$.length,this._cachedIndex=J,this.copySampleValue_(J-1)}this._cachedIndex=J,this.intervalChanged_(J,K,Z)}return this.interpolate_(J,K,Q,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(Q){let $=this.resultBuffer,J=this.sampleValues,Z=this.valueSize,K=Q*Z;for(let X=0;X!==Z;++X)$[X]=J[K+X];return $}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class V5 extends y7{constructor(Q,$,J,Z){super(Q,$,J,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(Q,$,J){let Z=this.parameterPositions,K=Q-2,X=Q+1,W=Z[K],Y=Z[X];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:K=Q,W=2*$-J;break;case 2402:K=Z.length-2,W=$+Z[K]-Z[K+1];break;default:K=Q,W=J}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:X=Q,Y=2*J-$;break;case 2402:X=1,Y=J+Z[1]-Z[0];break;default:X=Q-1,Y=$}let U=(J-$)*0.5,N=this.valueSize;this._weightPrev=U/($-W),this._weightNext=U/(Y-J),this._offsetPrev=K*N,this._offsetNext=X*N}interpolate_(Q,$,J,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,Y=Q*W,U=Y-W,N=this._offsetPrev,q=this._offsetNext,H=this._weightPrev,F=this._weightNext,G=(J-$)/(Z-$),V=G*G,L=V*G,z=-H*L+2*H*V-H*G,D=(1+H)*L+(-1.5-2*H)*V+(-0.5+H)*G+1,M=(-1-F)*L+(1.5+F)*V+0.5*G,P=F*L-F*V;for(let C=0;C!==W;++C)K[C]=z*X[N+C]+D*X[U+C]+M*X[Y+C]+P*X[q+C];return K}}class D5 extends y7{constructor(Q,$,J,Z){super(Q,$,J,Z)}interpolate_(Q,$,J,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,Y=Q*W,U=Y-W,N=(J-$)/(Z-$),q=1-N;for(let H=0;H!==W;++H)K[H]=X[U+H]*q+X[Y+H]*N;return K}}class z5 extends y7{constructor(Q,$,J,Z){super(Q,$,J,Z)}interpolate_(Q){return this.copySampleValue_(Q-1)}}class k5 extends y7{interpolate_(Q,$,J,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,Y=Q*W,U=Y-W,N=this.inTangents,q=this.outTangents;if(!N||!q){let G=(J-$)/(Z-$),V=1-G;for(let L=0;L!==W;++L)K[L]=X[U+L]*V+X[Y+L]*G;return K}let H=W*2,F=Q-1;for(let G=0;G!==W;++G){let V=X[U+G],L=X[Y+G],z=F*H+G*2,D=q[z],M=q[z+1],P=Q*H+G*2,C=N[P],_=N[P+1],I=jN(J,$,D,C,Z);K[G]=HU(I,V,M,_,L)}return K}}function HU(Q,$,J,Z,K){let X=1-Q;return X*X*X*$+3*X*X*Q*J+3*X*Q*Q*Z+Q*Q*Q*K}function SN(Q,$,J,Z,K){let X=1-Q;return 3*X*X*(J-$)+6*X*Q*(Z-J)+3*Q*Q*(K-Z)}function jN(Q,$,J,Z,K){let X=(Q-$)/(K-$);for(let W=0;W<8;W++){let Y=HU(X,$,J,Z,K)-Q;if(Math.abs(Y)<0.0000000001)break;let U=SN(X,$,J,Z,K);if(Math.abs(U)<0.0000000001)break;X=Math.max(0,Math.min(1,X-Y/U))}return X}class n8{constructor(Q,$,J,Z){if(Q===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+Q);this.name=Q,this.times=JQ($,this.TimeBufferType),this.values=JQ(J,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(Q){let $=Q.constructor,J;if($.toJSON!==this.toJSON)J=$.toJSON(Q);else{J={name:Q.name,times:JQ(Q.times,Array),values:JQ(Q.values,Array)};let Z=Q.getInterpolation();if(Z!==Q.DefaultInterpolation)J.interpolation=Z;if(qJ(Q.settings))J.settings={inTangents:JQ(Q.settings.inTangents,Array),outTangents:JQ(Q.settings.outTangents,Array)}}return J.type=Q.ValueTypeName,J}InterpolantFactoryMethodDiscrete(Q){return new z5(this.times,this.values,this.getValueSize(),Q)}InterpolantFactoryMethodLinear(Q){return new D5(this.times,this.values,this.getValueSize(),Q)}InterpolantFactoryMethodSmooth(Q){return new V5(this.times,this.values,this.getValueSize(),Q)}InterpolantFactoryMethodBezier(Q){let $=new k5(this.times,this.values,this.getValueSize(),Q);if(this.settings)$.inTangents=this.settings.inTangents,$.outTangents=this.settings.outTangents;return $}setInterpolation(Q){let $;switch(Q){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break;case 2303:$=this.InterpolantFactoryMethodBezier;break}if($===void 0){let J="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(Q!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(J);return a0("KeyframeTrack:",J),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(Q){if(Q!==0){let $=this.times;for(let J=0,Z=$.length;J!==Z;++J)$[J]+=Q;if(qJ(this.settings))rX(this.settings.inTangents,Q),rX(this.settings.outTangents,Q)}return this}scale(Q){if(Q!==1){let $=this.times;for(let J=0,Z=$.length;J!==Z;++J)$[J]*=Q;if(qJ(this.settings))tX(this.settings.inTangents,Q),tX(this.settings.outTangents,Q)}return this}trim(Q,$){let J=this.times,Z=J.length,K=0,X=Z-1;while(K!==Z&&J[K]<Q)++K;while(X!==-1&&J[X]>$)--X;if(++X,K!==0||X!==Z){if(K>=X)X=Math.max(X,1),K=X-1;let W=this.getValueSize();this.times=J.slice(K,X),this.values=this.values.slice(K*W,X*W)}return this}validate(){let Q=!0,$=this.getValueSize();if($-Math.floor($)!==0)i0("KeyframeTrack: Invalid value size in track.",this),Q=!1;let J=this.times,Z=this.values,K=J.length;if(K===0)i0("KeyframeTrack: Track is empty.",this),Q=!1;let X=null;for(let W=0;W!==K;W++){let Y=J[W];if(typeof Y==="number"&&isNaN(Y)){i0("KeyframeTrack: Time is not a valid number.",this,W,Y),Q=!1;break}if(X!==null&&X>Y){i0("KeyframeTrack: Out of order keys.",this,W,Y,X),Q=!1;break}X=Y}if(Z!==void 0){if(OY(Z))for(let W=0,Y=Z.length;W!==Y;++W){let U=Z[W];if(isNaN(U)){i0("KeyframeTrack: Value is not a valid number.",this,W,U),Q=!1;break}}}return Q}optimize(){let Q=this.times.slice(),$=this.values.slice(),J=this.getValueSize(),Z=this.getInterpolation()===2302,K=Q.length-1,X=1;for(let W=1;W<K;++W){let Y=!1,U=Q[W],N=Q[W+1];if(U!==N&&(W!==1||U!==Q[0]))if(!Z){let q=W*J,H=q-J,F=q+J;for(let G=0;G!==J;++G){let V=$[q+G];if(V!==$[H+G]||V!==$[F+G]){Y=!0;break}}}else Y=!0;if(Y){if(W!==X){Q[X]=Q[W];let q=W*J,H=X*J;for(let F=0;F!==J;++F)$[H+F]=$[q+F]}++X}}if(K>0){Q[X]=Q[K];for(let W=K*J,Y=X*J,U=0;U!==J;++U)$[Y+U]=$[W+U];++X}if(X!==Q.length)this.times=Q.slice(0,X),this.values=$.slice(0,X*J);else this.times=Q,this.values=$;return this}clone(){let Q=this.times.slice(),$=this.values.slice(),Z=new this.constructor(this.name,Q,$);if(Z.createInterpolant=this.createInterpolant,qJ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function rX(Q,$){for(let J=0,Z=Q.length;J!==Z;J+=2)Q[J]+=$}function tX(Q,$){for(let J=0,Z=Q.length;J!==Z;J+=2)Q[J]*=$}n8.prototype.ValueTypeName="";n8.prototype.TimeBufferType=Float32Array;n8.prototype.ValueBufferType=Float32Array;n8.prototype.DefaultInterpolation=2301;class f7 extends n8{constructor(Q,$,J){super(Q,$,J)}}f7.prototype.ValueTypeName="bool";f7.prototype.ValueBufferType=Array;f7.prototype.DefaultInterpolation=2300;f7.prototype.InterpolantFactoryMethodLinear=void 0;f7.prototype.InterpolantFactoryMethodSmooth=void 0;class E5 extends n8{constructor(Q,$,J,Z){super(Q,$,J,Z)}}E5.prototype.ValueTypeName="color";class L5 extends n8{constructor(Q,$,J,Z){super(Q,$,J,Z)}}L5.prototype.ValueTypeName="number";class O5 extends y7{constructor(Q,$,J,Z){super(Q,$,J,Z)}interpolate_(Q,$,J,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,Y=(J-$)/(Z-$),U=Q*W;for(let N=U+W;U!==N;U+=4)d8.slerpFlat(K,0,X,U-W,X,U,Y);return K}}class xJ extends n8{constructor(Q,$,J,Z){super(Q,$,J,Z)}InterpolantFactoryMethodLinear(Q){return new O5(this.times,this.values,this.getValueSize(),Q)}}xJ.prototype.ValueTypeName="quaternion";xJ.prototype.InterpolantFactoryMethodSmooth=void 0;class h7 extends n8{constructor(Q,$,J){super(Q,$,J)}}h7.prototype.ValueTypeName="string";h7.prototype.ValueBufferType=Array;h7.prototype.DefaultInterpolation=2300;h7.prototype.InterpolantFactoryMethodLinear=void 0;h7.prototype.InterpolantFactoryMethodSmooth=void 0;class R5 extends n8{constructor(Q,$,J,Z){super(Q,$,J,Z)}}R5.prototype.ValueTypeName="vector";class B5{constructor(Q,$,J){let Z=this,K=!1,X=0,W=0,Y=void 0,U=[];this.onStart=void 0,this.onLoad=Q,this.onProgress=$,this.onError=J,this._abortController=null,this.itemStart=function(N){if(W++,K===!1){if(Z.onStart!==void 0)Z.onStart(N,X,W)}K=!0},this.itemEnd=function(N){if(X++,Z.onProgress!==void 0)Z.onProgress(N,X,W);if(X===W){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(N){if(Z.onError!==void 0)Z.onError(N)},this.resolveURL=function(N){if(N=N.normalize("NFC"),Y)return Y(N);return N},this.setURLModifier=function(N){return Y=N,this},this.addHandler=function(N,q){return U.push(N,q),this},this.removeHandler=function(N){let q=U.indexOf(N);if(q!==-1)U.splice(q,2);return this},this.getHandler=function(N){for(let q=0,H=U.length;q<H;q+=2){let F=U[q],G=U[q+1];if(F.global)F.lastIndex=0;if(F.test(N))return G}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var GU=new B5;class M5{constructor(Q){if(this.manager=Q!==void 0?Q:GU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(Q,$){let J=this;return new Promise(function(Z,K){J.load(Q,Z,$,K)})}parse(){}setCrossOrigin(Q){return this.crossOrigin=Q,this}setWithCredentials(Q){return this.withCredentials=Q,this}setPath(Q){return this.path=Q,this}setResourcePath(Q){return this.resourcePath=Q,this}setRequestHeader(Q){return this.requestHeader=Q,this}setPriority(Q){return this.priority=Q,this}setCache(Q){return this.cache=Q,this}abort(){return this}}M5.DEFAULT_MATERIAL_NAME="__DEFAULT";class V$ extends Y8{static registerNode(Q){this.prototype._lightNode=Q}constructor(Q,$=1){super();this.isLight=!0,this.type="Light",this.color=new Z6(Q),this.intensity=$}copy(Q,$){return super.copy(Q,$),this.color.copy(Q.color),this.intensity=Q.intensity,this}toJSON(Q){let $=super.toJSON(Q);return $.object.color=this.color.getHex(),$.object.intensity=this.intensity,$}}class gJ extends V${constructor(Q,$,J){super(Q,J);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Y8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z6($)}copy(Q,$){return super.copy(Q,$),this.groundColor.copy(Q.groundColor),this}toJSON(Q){let $=super.toJSON(Q);return $.object.groundColor=this.groundColor.getHex(),$}}var lZ=new M6,eX=new A,QW=new A;class pJ{constructor(Q){this.camera=Q,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new r(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new M6,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new R7,this._frameExtents=new r(1,1),this._viewportCount=1,this._viewports=[new b6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(Q){let $=this.camera;eX.setFromMatrixPosition(Q.matrixWorld),$.position.copy(eX),QW.setFromMatrixPosition(Q.target.matrixWorld),$.lookAt(QW),$.updateMatrixWorld(),this._updateMatrix($,this.matrix,this._frustum)}_updateMatrix(Q,$,J,Z){lZ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),J.setFromProjectionMatrix(lZ,Q.coordinateSystem,Q.reversedDepth);let K=this._frameExtents,X=Z?Z.z/K.x:1,W=Z?Z.w/K.y:1,Y=Z?Z.x/K.x:0,U=Z?Z.y/K.y:0;if(Q.coordinateSystem===2001||Q.reversedDepth)$.set(0.5*X,0,0,0.5*X+Y,0,0.5*W,0,0.5*W+U,0,0,1,0,0,0,0,1);else $.set(0.5*X,0,0,0.5*X+Y,0,0.5*W,0,0.5*W+U,0,0,0.5,0.5,0,0,0,1);$.multiply(lZ)}getViewport(Q){return this._viewports[Q]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(Q){return this.camera=Q.camera.clone(),this.intensity=Q.intensity,this.bias=Q.bias,this.radius=Q.radius,this.autoUpdate=Q.autoUpdate,this.needsUpdate=Q.needsUpdate,this.normalBias=Q.normalBias,this.blurSamples=Q.blurSamples,this.mapSize.copy(Q.mapSize),this.mapType=Q.mapType,this.biasNode=Q.biasNode,this.filterNode=Q.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let Q={};return Q.intensity=this.intensity,Q.bias=this.bias,Q.normalBias=this.normalBias,Q.radius=this.radius,Q.autoUpdate=this.autoUpdate,Q.blurSamples=this.blurSamples,Q.mapSize=this.mapSize.toArray(),Q.mapType=this.mapType,Q.camera=this.camera.toJSON(!1).object,delete Q.camera.matrix,Q}}var FJ=new A,HJ=new d8,H9=new A;class mJ extends Y8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new M6,this.projectionMatrix=new M6,this.projectionMatrixInverse=new M6,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(Q,$){return super.copy(Q,$),this.matrixWorldInverse.copy(Q.matrixWorldInverse),this.projectionMatrix.copy(Q.projectionMatrix),this.projectionMatrixInverse.copy(Q.projectionMatrixInverse),this.coordinateSystem=Q.coordinateSystem,this}getWorldDirection(Q){return super.getWorldDirection(Q).negate()}updateMatrixWorld(Q){if(super.updateMatrixWorld(Q),this.matrixWorld.decompose(FJ,HJ,H9),H9.x===1&&H9.y===1&&H9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(FJ,HJ,H9.set(1,1,1)).invert()}updateWorldMatrix(Q,$,J=!1){let Z=super.updateWorldMatrix(Q,$,J);if(this.matrixWorld.decompose(FJ,HJ,H9),H9.x===1&&H9.y===1&&H9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(FJ,HJ,H9.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var a9=new A,$W=new r,JW=new r;class C8 extends mJ{constructor(Q=50,$=1,J=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=Q,this.zoom=1,this.near=J,this.far=Z,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(Q,$){return super.copy(Q,$),this.fov=Q.fov,this.zoom=Q.zoom,this.near=Q.near,this.far=Q.far,this.focus=Q.focus,this.aspect=Q.aspect,this.view=Q.view===null?null:Object.assign({},Q.view),this.filmGauge=Q.filmGauge,this.filmOffset=Q.filmOffset,this}setFocalLength(Q){let $=0.5*this.getFilmHeight()/Q;this.fov=UQ*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let Q=Math.tan(mQ*0.5*this.fov);return 0.5*this.getFilmHeight()/Q}getEffectiveFOV(){return UQ*2*Math.atan(Math.tan(mQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(Q,$,J){a9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(a9.x,a9.y).multiplyScalar(-Q/a9.z),a9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),J.set(a9.x,a9.y).multiplyScalar(-Q/a9.z)}getViewSize(Q,$){return this.getViewBounds(Q,$W,JW),$.subVectors(JW,$W)}setViewOffset(Q,$,J,Z,K,X){if(this.aspect=Q/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=Q,this.view.fullHeight=$,this.view.offsetX=J,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let Q=this.near,$=Q*Math.tan(mQ*0.5*this.fov)/this.zoom,J=2*$,Z=this.aspect*J,K=-0.5*Z,X=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:U}=X;K+=X.offsetX*Z/Y,$-=X.offsetY*J/U,Z*=X.width/Y,J*=X.height/U}let W=this.filmOffset;if(W!==0)K+=Q*W/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,$,$-J,Q,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(Q){let $=super.toJSON(Q);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}class VU extends pJ{constructor(){super(new C8(90,1,0.5,500));this.isPointLightShadow=!0}}class kQ extends V${constructor(Q,$,J=0,Z=2){super(Q,$);this.isPointLight=!0,this.type="PointLight",this.distance=J,this.decay=Z,this.shadow=new VU}get power(){return this.intensity*4*Math.PI}set power(Q){this.intensity=Q/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(Q,$){return super.copy(Q,$),this.distance=Q.distance,this.decay=Q.decay,this.shadow=Q.shadow.clone(),this}toJSON(Q){let $=super.toJSON(Q);return $.object.distance=this.distance,$.object.decay=this.decay,$.object.shadow=this.shadow.toJSON(),$}}class uJ extends mJ{constructor(Q=-1,$=1,J=1,Z=-1,K=0.1,X=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=Q,this.right=$,this.top=J,this.bottom=Z,this.near=K,this.far=X,this.updateProjectionMatrix()}copy(Q,$){return super.copy(Q,$),this.left=Q.left,this.right=Q.right,this.top=Q.top,this.bottom=Q.bottom,this.near=Q.near,this.far=Q.far,this.zoom=Q.zoom,this.view=Q.view===null?null:Object.assign({},Q.view),this}setViewOffset(Q,$,J,Z,K,X){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=Q,this.view.fullHeight=$,this.view.offsetX=J,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let Q=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),J=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=J-Q,X=J+Q,W=Z+$,Y=Z-$;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,N=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=U*this.view.offsetX,X=K+U*this.view.width,W-=N*this.view.offsetY,Y=W-N*this.view.height}this.projectionMatrix.makeOrthographic(K,X,W,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(Q){let $=super.toJSON(Q);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}class DU extends pJ{constructor(){super(new uJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class D$ extends V${constructor(Q,$){super(Q,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Y8.DEFAULT_UP),this.updateMatrix(),this.target=new Y8,this.shadow=new DU}dispose(){super.dispose(),this.shadow.dispose()}copy(Q,$){return super.copy(Q,$),this.target=Q.target.clone(),this.shadow=Q.shadow.clone(),this}toJSON(Q){let $=super.toJSON(Q);return $.object.shadow=this.shadow.toJSON(),$.object.target=this.target.uuid,$}}var ZQ=-90,KQ=1;class z$ extends Y8{constructor(Q,$,J){super();this.type="CubeCamera",this.renderTarget=J,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new C8(ZQ,KQ,Q,$);Z.layers=this.layers,this.add(Z);let K=new C8(ZQ,KQ,Q,$);K.layers=this.layers,this.add(K);let X=new C8(ZQ,KQ,Q,$);X.layers=this.layers,this.add(X);let W=new C8(ZQ,KQ,Q,$);W.layers=this.layers,this.add(W);let Y=new C8(ZQ,KQ,Q,$);Y.layers=this.layers,this.add(Y);let U=new C8(ZQ,KQ,Q,$);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let Q=this.coordinateSystem,$=this.children.concat(),[J,Z,K,X,W,Y]=$;for(let U of $)this.remove(U);if(Q===2000)J.up.set(0,1,0),J.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),X.up.set(0,0,1),X.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(Q===2001)J.up.set(0,-1,0),J.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),X.up.set(0,0,-1),X.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+Q);for(let U of $)this.add(U),U.updateMatrixWorld()}update(Q,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:J,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==Q.coordinateSystem)this.coordinateSystem=Q.coordinateSystem,this.updateCoordinateSystem();let[K,X,W,Y,U,N]=this.children,q=Q.getRenderTarget(),H=Q.getActiveCubeFace(),F=Q.getActiveMipmapLevel(),G=Q.xr.enabled;Q.xr.enabled=!1;let V=J.texture.mipmapsAutoUpdate;J.texture.mipmapsAutoUpdate=!1;let L=!1;if(Q.isWebGLRenderer===!0)L=Q.state.buffers.depth.getReversed();else L=Q.reversedDepthBuffer;if(Q.setRenderTarget(J,0,Z),L&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,K),Q.setRenderTarget(J,1,Z),L&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,X),Q.setRenderTarget(J,2,Z),L&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,W),Q.setRenderTarget(J,3,Z),L&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,Y),Q.setRenderTarget(J,4,Z),L&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,U),J.texture.mipmapsAutoUpdate=V,Q.setRenderTarget(J,5,Z),L&&Q.autoClear===!1)Q.clearDepth();Q.render($,N),Q.setRenderTarget(q,H,F),Q.xr.enabled=G,J.texture.needsPMREMUpdate=!0}}class P5 extends C8{constructor(Q=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=Q,this.perCameraFrustumCulled=!1}}var C5="\\[\\]\\.:\\/",vN=new RegExp("["+C5+"]","g"),w5="[^"+C5+"]",yN="[^"+C5.replace("\\.","")+"]",fN=/((?:WC+[\/:])*)/.source.replace("WC",w5),hN=/(WCOD+)?/.source.replace("WCOD",yN),bN=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",w5),xN=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",w5),gN=new RegExp("^"+fN+hN+bN+xN+"$"),pN=["material","materials","bones","map"],GJ=["__proto__","constructor","prototype"];class zU{constructor(Q,$,J){let Z=J||S6.parseTrackName($);this._targetGroup=Q,this._bindings=Q.subscribe_($,Z)}getValue(Q,$){this.bind();let J=this._targetGroup.nCachedObjects_,Z=this._bindings[J];if(Z!==void 0)Z.getValue(Q,$)}setValue(Q,$){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=J.length;Z!==K;++Z)J[Z].setValue(Q,$)}bind(){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,J=Q.length;$!==J;++$)Q[$].bind()}unbind(){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,J=Q.length;$!==J;++$)Q[$].unbind()}}class S6{constructor(Q,$,J){this.path=$,this.parsedPath=J||S6.parseTrackName($),this.node=S6.findNode(Q,this.parsedPath.nodeName),this.rootNode=Q,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(Q,$,J){if(!(Q&&Q.isAnimationObjectGroup))return new S6(Q,$,J);else return new S6.Composite(Q,$,J)}static sanitizeNodeName(Q){return Q.replace(/\s/g,"_").replace(vN,"")}static parseTrackName(Q){let $=gN.exec(Q);if($===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+Q);let J={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},Z=J.nodeName&&J.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=J.nodeName.substring(Z+1);if(pN.indexOf(K)!==-1)J.nodeName=J.nodeName.substring(0,Z),J.objectName=K}if(J.propertyName===null||J.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+Q);return J}static findNode(Q,$){if($===void 0||$===""||$==="."||$===-1||$===Q.name||$===Q.uuid)return Q;if(Q.skeleton){let J=Q.skeleton.getBoneByName($);if(J!==void 0)return J}if(Q.children){let J=function(K){for(let X=0;X<K.length;X++){let W=K[X];if(W.name===$||W.uuid===$)return W;let Y=J(W.children);if(Y)return Y}return null},Z=J(Q.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(Q,$){Q[$]=this.targetObject[this.propertyName]}_getValue_array(Q,$){let J=this.resolvedProperty;for(let Z=0,K=J.length;Z!==K;++Z)Q[$++]=J[Z]}_getValue_arrayElement(Q,$){Q[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(Q,$){this.resolvedProperty.toArray(Q,$)}_setValue_direct(Q,$){this.targetObject[this.propertyName]=Q[$]}_setValue_direct_setNeedsUpdate(Q,$){this.targetObject[this.propertyName]=Q[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(Q,$){this.targetObject[this.propertyName]=Q[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(Q,$){let J=this.resolvedProperty;for(let Z=0,K=J.length;Z!==K;++Z)J[Z]=Q[$++]}_setValue_array_setNeedsUpdate(Q,$){let J=this.resolvedProperty;for(let Z=0,K=J.length;Z!==K;++Z)J[Z]=Q[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(Q,$){let J=this.resolvedProperty;for(let Z=0,K=J.length;Z!==K;++Z)J[Z]=Q[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(Q,$){this.resolvedProperty[this.propertyIndex]=Q[$]}_setValue_arrayElement_setNeedsUpdate(Q,$){this.resolvedProperty[this.propertyIndex]=Q[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(Q,$){this.resolvedProperty[this.propertyIndex]=Q[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(Q,$){this.resolvedProperty.fromArray(Q,$)}_setValue_fromArray_setNeedsUpdate(Q,$){this.resolvedProperty.fromArray(Q,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(Q,$){this.resolvedProperty.fromArray(Q,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(Q,$){this.bind(),this.getValue(Q,$)}_setValue_unbound(Q,$){this.bind(),this.setValue(Q,$)}bind(){let Q=this.node,$=this.parsedPath,J=$.objectName,Z=$.propertyName,K=$.propertyIndex;if(!Q)Q=S6.findNode(this.rootNode,$.nodeName),this.node=Q;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!Q){a0("PropertyBinding: No target node found for track: "+this.path+".");return}if(GJ.includes(J)||GJ.includes($.objectIndex)||GJ.includes(Z)||GJ.includes(K)){i0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(J){let U=$.objectIndex;switch(J){case"materials":if(!Q.material){i0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!Q.material.materials){i0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}Q=Q.material.materials;break;case"bones":if(!Q.skeleton){i0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}Q=Q.skeleton.bones;for(let N=0;N<Q.length;N++)if(Q[N].name===U){U=N;break}break;case"map":if("map"in Q){Q=Q.map;break}if(!Q.material){i0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!Q.material.map){i0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}Q=Q.material.map;break;default:if(Q[J]===void 0){i0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}Q=Q[J]}if(U!==void 0){if(Q[U]===void 0){i0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,Q);return}Q=Q[U]}}let X=Q[Z];if(X===void 0){let U=$.nodeName;i0("PropertyBinding: Trying to update property for track: "+U+"."+Z+" but it wasn't found.",Q);return}let W=this.Versioning.None;if(this.targetObject=Q,Q.isMaterial===!0)W=this.Versioning.NeedsUpdate;else if(Q.isObject3D===!0)W=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!Q.geometry){i0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!Q.geometry.morphAttributes){i0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(Q.morphTargetDictionary[K]!==void 0)K=Q.morphTargetDictionary[K]}if(X[K]===void 0){i0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",Q);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=X,this.propertyIndex=K}else if(X.fromArray!==void 0&&X.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=X;else if(Array.isArray(X))Y=this.BindingType.EntireArray,this.resolvedProperty=X;else this.propertyName=Z;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}S6.Composite=zU;S6.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};S6.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};S6.prototype.GetterByBindingType=[S6.prototype._getValue_direct,S6.prototype._getValue_array,S6.prototype._getValue_arrayElement,S6.prototype._getValue_toArray];S6.prototype.SetterByBindingTypeAndVersioning=[[S6.prototype._setValue_direct,S6.prototype._setValue_direct_setNeedsUpdate,S6.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[S6.prototype._setValue_array,S6.prototype._setValue_array_setNeedsUpdate,S6.prototype._setValue_array_setMatrixWorldNeedsUpdate],[S6.prototype._setValue_arrayElement,S6.prototype._setValue_arrayElement_setNeedsUpdate,S6.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[S6.prototype._setValue_fromArray,S6.prototype._setValue_fromArray_setNeedsUpdate,S6.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qz=new Float32Array(1);var ZW=new M6;class dJ{constructor(Q,$,J=0,Z=1/0){this.ray=new T7(Q,$),this.near=J,this.far=Z,this.camera=null,this.layers=new X$,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(Q,$){this.ray.set(Q,$)}setFromCamera(Q,$){if($.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition($.matrixWorld),this.ray.direction.set(Q.x,Q.y,0.5).unproject($).sub(this.ray.origin).normalize(),this.camera=$;else if($.isOrthographicCamera)this.ray.origin.set(Q.x,Q.y,$.projectionMatrix.elements[14]).unproject($),this.ray.direction.set(0,0,-1).transformDirection($.matrixWorld),this.camera=$;else i0("Raycaster: Unsupported camera type: "+$.type)}setFromXRController(Q){return ZW.identity().extractRotation(Q.matrixWorld),this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ZW),this}intersectObject(Q,$=!0,J=[]){return oZ(Q,this,J,$),J.sort(KW),J}intersectObjects(Q,$=!0,J=[]){for(let Z=0,K=Q.length;Z<K;Z++)oZ(Q[Z],this,J,$);return J.sort(KW),J}}function KW(Q,$){return Q.distance-$.distance}function oZ(Q,$,J,Z){let K=!0;if(Q.layers.test($.layers)){if(Q.raycast($,J)===!1)K=!1}if(K===!0&&Z===!0){let X=Q.children;for(let W=0,Y=X.length;W<Y;W++)oZ(X[W],$,J,!0)}}class lJ{constructor(Q=!0){this.autoStart=Q,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,a0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let Q=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let $=performance.now();Q=($-this.oldTime)/1000,this.oldTime=$,this.elapsedTime+=Q}return Q}}class k${constructor(Q=1,$=0,J=0){this.radius=Q,this.phi=$,this.theta=J}set(Q,$,J){return this.radius=Q,this.phi=$,this.theta=J,this}copy(Q){return this.radius=Q.radius,this.phi=Q.phi,this.theta=Q.theta,this}makeSafe(){return this.phi=U6(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(Q){return this.setFromCartesianCoords(Q.x,Q.y,Q.z)}setFromCartesianCoords(Q,$,J){if(this.radius=Math.sqrt(Q*Q+$*$+J*J),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(Q,J),this.phi=Math.acos(U6($/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class kU{static{this.prototype.isMatrix2=!0}constructor(Q,$,J,Z){if(this.elements=[1,0,0,1],Q!==void 0)this.set(Q,$,J,Z)}identity(){return this.set(1,0,0,1),this}fromArray(Q,$=0){for(let J=0;J<4;J++)this.elements[J]=Q[J+$];return this}set(Q,$,J,Z){let K=this.elements;return K[0]=Q,K[2]=$,K[1]=J,K[3]=Z,this}}class cJ extends k9{constructor(Q,$=null){super();this.object=Q,this.domElement=$,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(Q){if(this.domElement!==null)this.disconnect();this.domElement=Q}disconnect(){}dispose(){}update(){}}function I5(Q,$,J,Z){let K=mN(Z);switch(J){case 1021:return Q*$;case 1028:return Q*$/K.components*K.byteLength;case 1029:return Q*$/K.components*K.byteLength;case 1030:return Q*$*2/K.components*K.byteLength;case 1031:return Q*$*2/K.components*K.byteLength;case 1022:return Q*$*3/K.components*K.byteLength;case 1023:return Q*$*4/K.components*K.byteLength;case 1033:return Q*$*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*8;case 33778:case 33779:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*16;case 35841:case 35843:return Math.max(Q,16)*Math.max($,8)/4;case 35840:case 35842:return Math.max(Q,8)*Math.max($,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*16;case 37808:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*16;case 37809:return Math.floor((Q+4)/5)*Math.floor(($+3)/4)*16;case 37810:return Math.floor((Q+4)/5)*Math.floor(($+4)/5)*16;case 37811:return Math.floor((Q+5)/6)*Math.floor(($+4)/5)*16;case 37812:return Math.floor((Q+5)/6)*Math.floor(($+5)/6)*16;case 37813:return Math.floor((Q+7)/8)*Math.floor(($+4)/5)*16;case 37814:return Math.floor((Q+7)/8)*Math.floor(($+5)/6)*16;case 37815:return Math.floor((Q+7)/8)*Math.floor(($+7)/8)*16;case 37816:return Math.floor((Q+9)/10)*Math.floor(($+4)/5)*16;case 37817:return Math.floor((Q+9)/10)*Math.floor(($+5)/6)*16;case 37818:return Math.floor((Q+9)/10)*Math.floor(($+7)/8)*16;case 37819:return Math.floor((Q+9)/10)*Math.floor(($+9)/10)*16;case 37820:return Math.floor((Q+11)/12)*Math.floor(($+9)/10)*16;case 37821:return Math.floor((Q+11)/12)*Math.floor(($+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(Q/4)*Math.ceil($/4)*16;case 36283:case 36284:return Math.ceil(Q/4)*Math.ceil($/4)*8;case 36285:case 36286:return Math.ceil(Q/4)*Math.ceil($/4)*16}throw new Error(`Unable to determine texture byte length for ${J} format.`)}function mN(Q){switch(Q){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${Q}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)a0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function gU(){let Q=null,$=!1,J=null,Z=null;function K(X,W){Z=Q.requestAnimationFrame(K),J(X,W)}return{start:function(){if($===!0)return;if(J===null)return;if(Q===null)return;Z=Q.requestAnimationFrame(K),$=!0},stop:function(){if(Q!==null)Q.cancelAnimationFrame(Z);$=!1},setAnimationLoop:function(X){J=X},setContext:function(X){Q=X}}}function cN(Q){let $=new WeakMap;function J(U,N){let{array:q,usage:H}=U,F=q.byteLength,G=Q.createBuffer();Q.bindBuffer(N,G),Q.bufferData(N,q,H),U.onUploadCallback();let V;if(q instanceof Float32Array)V=Q.FLOAT;else if(typeof Float16Array!=="undefined"&&q instanceof Float16Array)V=Q.HALF_FLOAT;else if(q instanceof Uint16Array)V=Q.UNSIGNED_SHORT;else if(q instanceof Int16Array)V=Q.SHORT;else if(q instanceof Uint32Array)V=Q.UNSIGNED_INT;else if(q instanceof Int32Array)V=Q.INT;else if(q instanceof Int8Array)V=Q.BYTE;else if(q instanceof Uint8Array)V=Q.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)V=Q.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:G,type:V,bytesPerElement:q.BYTES_PER_ELEMENT,version:U.version,size:F}}function Z(U,N,q){let{array:H,updateRanges:F}=N;if(Q.bindBuffer(q,U),F.length===0)Q.bufferSubData(q,0,H);else{F.sort(K);let G=0;for(let V=1;V<F.length;V++){let L=F[G],z=F[V];if(z.start<=L.start+L.count+1)L.count=Math.max(L.count,z.start+z.count-L.start);else++G,F[G]=z}F.length=G+1;for(let V=0,L=F.length;V<L;V++){let z=F[V];Q.bufferSubData(q,z.start*H.BYTES_PER_ELEMENT,H,z.start,z.count)}N.clearUpdateRanges()}N.onUploadCallback()}function K(U,N){return U.start-N.start}function X(U){if(U.isInterleavedBufferAttribute)U=U.data;return $.get(U)}function W(U){if(U.isInterleavedBufferAttribute)U=U.data;let N=$.get(U);if(N)Q.deleteBuffer(N.buffer),$.delete(U)}function Y(U,N){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let H=$.get(U);if(!H||H.version<U.version)$.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let q=$.get(U);if(q===void 0)$.set(U,J(U,N));else if(q.version<U.version){if(q.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(q.buffer,U,N),q.version=U.version}}return{get:X,remove:W,update:Y}}var nN=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sN=`#ifdef USE_ALPHAHASH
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
#endif`,iN=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oN=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aN=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rN=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tN=`#ifdef USE_AOMAP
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
#endif`,eN=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qq=`#ifdef USE_BATCHING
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
#endif`,$q=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jq=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zq=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kq=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xq=`#ifdef USE_IRIDESCENCE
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
#endif`,Wq=`#ifdef USE_BUMPMAP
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
#endif`,Uq=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qq=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dq=`#define PI 3.141592653589793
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
} // validated`,zq=`vec3 transformedNormal = objectNormal;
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
#endif`,kq=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eq=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lq=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Oq=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rq="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bq=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mq=`#ifdef USE_ENVMAP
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
#endif`,Pq=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cq=`#ifdef USE_ENVMAP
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
#endif`,wq=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iq=`#ifdef USE_ENVMAP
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
#endif`,_q=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Aq=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tq=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sq=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jq=`#ifdef USE_GRADIENTMAP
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
}`,vq=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yq=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hq=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bq=`#ifdef USE_ANISOTROPY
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
#endif`,xq=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pq=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uq=`PhysicalMaterial material;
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
#endif`,dq=`uniform sampler2D dfgLUT;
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
}`,lq=`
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
#endif`,cq=`#if defined( RE_IndirectDiffuse )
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
#endif`,nq=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sq=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iq=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oq=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aq=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rq=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tq=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eq=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QF=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$F=`#if defined( USE_POINTS_UV )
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
#endif`,JF=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZF=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KF=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XF=`#if defined( USE_MORPHCOLORS )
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
#endif`,WF=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UF=`#ifdef USE_MORPHTARGETS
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
#endif`,YF=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NF=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qF=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FF=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HF=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GF=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,VF=`#ifdef USE_NORMALMAP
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
#endif`,DF=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zF=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kF=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EF=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LF=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OF=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RF=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BF=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,MF=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PF=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CF=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wF=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IF=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_F=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AF=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,TF=`float getShadowMask() {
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
}`,SF=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jF=`#ifdef USE_SKINNING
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
#endif`,vF=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yF=`#ifdef USE_SKINNING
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
#endif`,fF=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hF=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bF=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xF=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gF=`#ifdef USE_TRANSMISSION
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
#endif`,pF=`#ifdef USE_TRANSMISSION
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
#endif`,mF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lF=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cF=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nF=`uniform sampler2D t2D;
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
}`,sF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iF=`uniform float backgroundBlurriness;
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
}`,oF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aF=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rF=`#include <common>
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
}`,tF=`#if DEPTH_PACKING == 3200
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
}`,eF=`#define DISTANCE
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
}`,QH=`#define DISTANCE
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
}`,$H=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZH=`uniform float scale;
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
}`,KH=`uniform vec3 diffuse;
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
}`,XH=`#include <common>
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
}`,WH=`uniform vec3 diffuse;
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
}`,UH=`#define LAMBERT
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
}`,YH=`#define LAMBERT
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
}`,NH=`#define MATCAP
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
}`,qH=`#define MATCAP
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
}`,FH=`#define NORMAL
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
}`,VH=`#define PHONG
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
}`,DH=`#define STANDARD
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
}`,zH=`#define STANDARD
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
}`,kH=`#define TOON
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
}`,LH=`uniform float size;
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
}`,OH=`uniform vec3 diffuse;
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
}`,RH=`#include <common>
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
}`,BH=`uniform vec3 color;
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
}`,MH=`uniform float rotation;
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
}`,PH=`uniform vec3 diffuse;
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
}`,q6={alphahash_fragment:nN,alphahash_pars_fragment:sN,alphamap_fragment:iN,alphamap_pars_fragment:oN,alphatest_fragment:aN,alphatest_pars_fragment:rN,aomap_fragment:tN,aomap_pars_fragment:eN,batching_pars_vertex:Qq,batching_vertex:$q,begin_vertex:Jq,beginnormal_vertex:Zq,bsdfs:Kq,iridescence_fragment:Xq,bumpmap_pars_fragment:Wq,clipping_planes_fragment:Uq,clipping_planes_pars_fragment:Yq,clipping_planes_pars_vertex:Nq,clipping_planes_vertex:qq,color_fragment:Fq,color_pars_fragment:Hq,color_pars_vertex:Gq,color_vertex:Vq,common:Dq,defaultnormal_vertex:zq,displacementmap_pars_vertex:kq,displacementmap_vertex:Eq,emissivemap_fragment:Lq,emissivemap_pars_fragment:Oq,colorspace_fragment:Rq,colorspace_pars_fragment:Bq,envmap_fragment:Mq,envmap_common_pars_fragment:Pq,envmap_pars_fragment:Cq,envmap_pars_vertex:wq,envmap_physical_pars_fragment:bq,envmap_vertex:Iq,fog_vertex:_q,fog_pars_vertex:Aq,fog_fragment:Tq,fog_pars_fragment:Sq,gradientmap_pars_fragment:jq,lightmap_pars_fragment:vq,lights_lambert_fragment:yq,lights_lambert_pars_fragment:fq,lights_pars_begin:hq,lights_toon_fragment:xq,lights_toon_pars_fragment:gq,lights_phong_fragment:pq,lights_phong_pars_fragment:mq,lights_physical_fragment:uq,lights_physical_pars_fragment:dq,lights_fragment_begin:lq,lights_fragment_maps:cq,lights_fragment_end:nq,lightprobes_pars_fragment:sq,logdepthbuf_fragment:iq,logdepthbuf_pars_fragment:oq,logdepthbuf_pars_vertex:aq,logdepthbuf_vertex:rq,map_fragment:tq,map_pars_fragment:eq,map_particle_fragment:QF,map_particle_pars_fragment:$F,metalnessmap_fragment:JF,metalnessmap_pars_fragment:ZF,morphinstance_vertex:KF,morphcolor_vertex:XF,morphnormal_vertex:WF,morphtarget_pars_vertex:UF,morphtarget_vertex:YF,normal_fragment_begin:NF,normal_fragment_maps:qF,normal_pars_fragment:FF,normal_pars_vertex:HF,normal_vertex:GF,normalmap_pars_fragment:VF,clearcoat_normal_fragment_begin:DF,clearcoat_normal_fragment_maps:zF,clearcoat_pars_fragment:kF,iridescence_pars_fragment:EF,opaque_fragment:LF,packing:OF,premultiplied_alpha_fragment:RF,project_vertex:BF,dithering_fragment:MF,dithering_pars_fragment:PF,roughnessmap_fragment:CF,roughnessmap_pars_fragment:wF,shadowmap_pars_fragment:IF,shadowmap_pars_vertex:_F,shadowmap_vertex:AF,shadowmask_pars_fragment:TF,skinbase_vertex:SF,skinning_pars_vertex:jF,skinning_vertex:vF,skinnormal_vertex:yF,specularmap_fragment:fF,specularmap_pars_fragment:hF,tonemapping_fragment:bF,tonemapping_pars_fragment:xF,transmission_fragment:gF,transmission_pars_fragment:pF,uv_pars_fragment:mF,uv_pars_vertex:uF,uv_vertex:dF,worldpos_vertex:lF,background_vert:cF,background_frag:nF,backgroundCube_vert:sF,backgroundCube_frag:iF,cube_vert:oF,cube_frag:aF,depth_vert:rF,depth_frag:tF,distance_vert:eF,distance_frag:QH,equirect_vert:$H,equirect_frag:JH,linedashed_vert:ZH,linedashed_frag:KH,meshbasic_vert:XH,meshbasic_frag:WH,meshlambert_vert:UH,meshlambert_frag:YH,meshmatcap_vert:NH,meshmatcap_frag:qH,meshnormal_vert:FH,meshnormal_frag:HH,meshphong_vert:GH,meshphong_frag:VH,meshphysical_vert:DH,meshphysical_frag:zH,meshtoon_vert:kH,meshtoon_frag:EH,points_vert:LH,points_frag:OH,shadow_vert:RH,shadow_frag:BH,sprite_vert:MH,sprite_frag:PH};class oJ extends l8{constructor(Q=1,$={}){super(Q,Q,$);this.isWebGLCubeRenderTarget=!0;let J={width:Q,height:Q,depth:1},Z=[J,J,J,J,J,J];this.texture=new TJ(Z),this._setTextureOptions($),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(Q,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let J={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new t0(5,5,5),K=new g9({name:"CubemapFromEquirect",uniforms:v7(J.uniforms),vertexShader:J.vertexShader,fragmentShader:J.fragmentShader,side:L8,blending:P7});K.uniforms.tEquirect.value=$;let X=new N0(Z,K),W=$.minFilter;if($.minFilter===VQ)$.minFilter=p8;return new z$(1,10,this).update(Q,X),$.minFilter=W,X.geometry.dispose(),X.material.dispose(),this}clear(Q,$=!0,J=!0,Z=!0){let K=Q.getRenderTarget();for(let X=0;X<6;X++)Q.setRenderTarget(this,X),Q.clear($,J,Z);Q.setRenderTarget(K)}}class S5{constructor(Q,$){this._renderer=Q,this._name=$,this._cubeCamera=new z$(1,10,null),this._boxMesh=new N0(new t0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(Q,$){let J;if(Q.mapping===C7||Q.mapping===e9){if(this._cubemapMaterial===null)this._cubemapMaterial=LU(this._name);J=this._cubemapMaterial,J.uniforms.flipEnvMap.value=Q.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=EU(this._name);J=this._equirectMaterial}return J.uniforms.envMap.value=Q,this.render($,0,J),$}render(Q,$,J){let Z=this._boxMesh,K=this._cubeCamera;Z.material=J,K.renderTarget=Q,K.activeMipmapLevel=$;let X=Q.width>>$;Q.viewport.set(0,0,X,X),K.update(this._renderer,Z),Q.viewport.set(0,0,Q.width,Q.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=LU(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=EU(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(Q){this._boxMesh.material=Q,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function iJ(Q,$,J){return new oJ(Q,{minFilter:VQ,generateMipmaps:$,type:z9,colorSpace:lK,depthBuffer:J})}function LQ(Q,$,J){return new g9({name:Q,uniforms:$,vertexShader:q6.cube_vert,fragmentShader:J,side:L8,blending:P7,depthTest:!1,depthWrite:!1})}function EU(Q){return LQ(Q+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function LU(Q){return LQ(Q+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var CH=256,OU=256,wH=512;class pU{constructor(Q){this._cubeMapGenerator=new S5(Q,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(Q,$,J=null){let Z=$*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,X=Math.min(Math.max(Z$(6/K),16),CH),W=Math.min(2*X,OU),Y=2/W,U=2/X,N=Math.max(Math.sqrt(Math.max(K*K-U*U/3-Y*Y/6,0)),0.25*U);if(J!==null&&J.width!==X)J.dispose(),J=null;if(J===null)J=iJ(X,!1,!1),J.texture.minFilter=p8;let q=this._getSourceTarget(Q);if(this._blurMaterial===null)this._blurMaterial=IH();let H=this._blurMaterial.uniforms;return H.envMap.value=q.texture,H.falloff.value=-0.5/(N*N),H.level.value=Math.log2(q.width/W),H.sourceSize.value=W,H.radius.value=X>16?Math.ceil(4*N/Y):0,this._cubeMapGenerator.render(J,0,this._blurMaterial),J}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(Q){let $=Q.image,Z=Q.mapping===C7||Q.mapping===e9?$[0].width||$[0].image.width:$.width/8,K=Math.min(Math.max(Z$(Z),OU),wH);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=iJ(K,!0,!1);return this._cubeMapGenerator.fromTexture(Q,this._sourceTarget),this._sourceTarget}}function IH(){return LQ("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var C0={common:{diffuse:{value:new Z6(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K6},alphaMap:{value:null},alphaMapTransform:{value:new K6},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K6}},envmap:{envMap:{value:null},envMapRotation:{value:new K6},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K6}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K6}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K6},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K6},normalScale:{value:new r(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K6},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K6}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K6}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K6}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Z6(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Z6(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K6},alphaTest:{value:0},uvTransform:{value:new K6}},sprite:{diffuse:{value:new Z6(16777215)},opacity:{value:1},center:{value:new r(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K6},alphaMap:{value:null},alphaMapTransform:{value:new K6},alphaTest:{value:0}}},O9={basic:{uniforms:O8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.fog]),vertexShader:q6.meshbasic_vert,fragmentShader:q6.meshbasic_frag},lambert:{uniforms:O8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new Z6(0)},envMapIntensity:{value:1}}]),vertexShader:q6.meshlambert_vert,fragmentShader:q6.meshlambert_frag},phong:{uniforms:O8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new Z6(0)},specular:{value:new Z6(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q6.meshphong_vert,fragmentShader:q6.meshphong_frag},standard:{uniforms:O8([C0.common,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.roughnessmap,C0.metalnessmap,C0.fog,C0.lights,{emissive:{value:new Z6(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q6.meshphysical_vert,fragmentShader:q6.meshphysical_frag},toon:{uniforms:O8([C0.common,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.gradientmap,C0.fog,C0.lights,{emissive:{value:new Z6(0)}}]),vertexShader:q6.meshtoon_vert,fragmentShader:q6.meshtoon_frag},matcap:{uniforms:O8([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,{matcap:{value:null}}]),vertexShader:q6.meshmatcap_vert,fragmentShader:q6.meshmatcap_frag},points:{uniforms:O8([C0.points,C0.fog]),vertexShader:q6.points_vert,fragmentShader:q6.points_frag},dashed:{uniforms:O8([C0.common,C0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q6.linedashed_vert,fragmentShader:q6.linedashed_frag},depth:{uniforms:O8([C0.common,C0.displacementmap]),vertexShader:q6.depth_vert,fragmentShader:q6.depth_frag},normal:{uniforms:O8([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,{opacity:{value:1}}]),vertexShader:q6.meshnormal_vert,fragmentShader:q6.meshnormal_frag},sprite:{uniforms:O8([C0.sprite,C0.fog]),vertexShader:q6.sprite_vert,fragmentShader:q6.sprite_frag},background:{uniforms:{uvTransform:{value:new K6},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q6.background_vert,fragmentShader:q6.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K6}},vertexShader:q6.backgroundCube_vert,fragmentShader:q6.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q6.cube_vert,fragmentShader:q6.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q6.equirect_vert,fragmentShader:q6.equirect_frag},distance:{uniforms:O8([C0.common,C0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:q6.distance_vert,fragmentShader:q6.distance_frag},shadow:{uniforms:O8([C0.lights,C0.fog,{color:{value:new Z6(0)},opacity:{value:1}}]),vertexShader:q6.shadow_vert,fragmentShader:q6.shadow_frag}};O9.physical={uniforms:O8([O9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K6},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K6},clearcoatNormalScale:{value:new r(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K6},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K6},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K6},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K6},sheen:{value:0},sheenColor:{value:new Z6(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K6},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K6},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K6},transmissionSamplerSize:{value:new r},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K6},attenuationDistance:{value:0},attenuationColor:{value:new Z6(0)},specularColor:{value:new Z6(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K6},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K6},anisotropyVector:{value:new r},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K6}}]),vertexShader:q6.meshphysical_vert,fragmentShader:q6.meshphysical_frag};var nJ={r:0,b:0,g:0},_H=new M6,mU=new K6;mU.set(-1,0,0,0,1,0,0,0,1);function AH(Q,$,J,Z,K,X){let W=new Z6(0),Y=K===!0?0:1,U,N,q=null,H=0,F=null,G=new WeakMap,V=null;function L(_){let I=_.isScene===!0?_.background:null;if(I&&I.isTexture){let k=I.mapping;if((k===C7||k===e9||k===eQ||k===Q$)&&_.backgroundBlurriness>0&&I.isPMREMTexture===!1)I=z(_);else I=$.get(I)}return I}function z(_){let I=_.background,k=G.get(_);if(k===void 0)k={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){k.texture.removeEventListener("dispose",k.onTextureDispose),k.texture=null,k.renderTarget.dispose(),k.renderTarget=null}},G.set(_,k);let B=_.backgroundBlurriness;if(k.texture!==I||k.version!==I.pmremVersion||k.blurriness!==B){let S=I.image;if(!(S&&(I.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;if(V===null)V=new pU(Q);if(k.renderTarget=V.fromTexture(I,B,k.renderTarget),k.texture!==I){if(k.texture!==null)k.texture.removeEventListener("dispose",k.onTextureDispose);I.addEventListener("dispose",k.onTextureDispose),k.texture=I}k.version=I.pmremVersion,k.blurriness=B}return k.renderTarget.texture}function D(_){let I=!1,k=L(_);if(k===null)P(W,Y);else if(k&&k.isColor)P(k,1),I=!0;let B=Q.xr.getEnvironmentBlendMode();if(B==="additive")J.buffers.color.setClear(0,0,0,1,X);else if(B==="alpha-blend")J.buffers.color.setClear(0,0,0,0,X);if(Q.autoClear||I)J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),Q.clear(Q.autoClearColor,Q.autoClearDepth,Q.autoClearStencil)}function M(_,I){let k=L(I);if(k&&k.isCubeTexture){if(N===void 0)N=new N0(new t0(1,1,1),new g9({name:"BackgroundCubeMaterial",uniforms:v7(O9.backgroundCube.uniforms),vertexShader:O9.backgroundCube.vertexShader,fragmentShader:O9.backgroundCube.fragmentShader,side:L8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(B,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(N);if(N.material.uniforms.envMap.value=k,N.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(_H.makeRotationFromEuler(I.backgroundRotation)).transpose(),k.isRenderTargetTexture===!1)N.material.uniforms.backgroundRotation.value.premultiply(mU);if(N.material.toneMapped=E6.getTransfer(k.colorSpace)!==v6,q!==k||H!==k.version||F!==Q.toneMapping)N.material.needsUpdate=!0,q=k,H=k.version,F=Q.toneMapping;N.layers.enableAll(),_.unshift(N,N.geometry,N.material,0,0,null)}else if(k&&k.isTexture){if(U===void 0)U=new N0(new U9(2,2),new g9({name:"BackgroundMaterial",uniforms:v7(O9.background.uniforms),vertexShader:O9.background.vertexShader,fragmentShader:O9.background.fragmentShader,side:HQ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(U);if(U.material.uniforms.t2D.value=k,U.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,U.material.toneMapped=E6.getTransfer(k.colorSpace)!==v6,k.matrixAutoUpdate===!0)k.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(k.matrix),q!==k||H!==k.version||F!==Q.toneMapping)U.material.needsUpdate=!0,q=k,H=k.version,F=Q.toneMapping;U.layers.enableAll(),_.unshift(U,U.geometry,U.material,0,0,null)}}function P(_,I){_.getRGB(nJ,q5(Q)),J.buffers.color.setClear(nJ.r,nJ.g,nJ.b,I,X)}function C(){if(N!==void 0)N.geometry.dispose(),N.material.dispose(),N=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(G=new WeakMap,V!==null)V.dispose(),V=null}return{getClearColor:function(){return W},setClearColor:function(_,I=1){W.set(_),Y=I,P(W,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(_){Y=_,P(W,Y)},render:D,addToRenderList:M,dispose:C}}function TH(Q,$){let J=Q.getParameter(Q.MAX_VERTEX_ATTRIBS),Z={},K=F(null),X=K,W=!1;function Y(w,f,j,y,p){let u=!1,h=H(w,y,j,f);if(X!==h)X=h,N(X.object);if(u=G(w,y,j,p),u)V(w,y,j,p);if(p!==null)$.update(p,Q.ELEMENT_ARRAY_BUFFER);if(u||W){if(W=!1,C(w,f,j,y),p!==null)Q.bindBuffer(Q.ELEMENT_ARRAY_BUFFER,$.get(p).buffer)}}function U(){return Q.createVertexArray()}function N(w){return Q.bindVertexArray(w)}function q(w){return Q.deleteVertexArray(w)}function H(w,f,j,y){let p=y.wireframe===!0,u=Z[f.id];if(u===void 0)u={},Z[f.id]=u;let h=w.isInstancedMesh===!0?w.id:0,i=u[h];if(i===void 0)i={},u[h]=i;let m=i[j.id];if(m===void 0)m={},i[j.id]=m;let n=m[p];if(n===void 0)n=F(U()),m[p]=n;return n}function F(w){let f=[],j=[],y=[];for(let p=0;p<J;p++)f[p]=0,j[p]=0,y[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:f,enabledAttributes:j,attributeDivisors:y,object:w,attributes:{},index:null}}function G(w,f,j,y){let p=X.attributes,u=f.attributes,h=0,i=j.getAttributes();for(let m in i)if(i[m].location>=0){let F0=p[m],q0=u[m];if(q0===void 0){if(m==="instanceMatrix"&&w.instanceMatrix)q0=w.instanceMatrix;if(m==="instanceColor"&&w.instanceColor)q0=w.instanceColor}if(F0===void 0)return!0;if(F0.attribute!==q0)return!0;if(q0&&F0.data!==q0.data)return!0;h++}if(X.attributesNum!==h)return!0;if(X.index!==y)return!0;return!1}function V(w,f,j,y){let p={},u=f.attributes,h=0,i=j.getAttributes();for(let m in i)if(i[m].location>=0){let F0=u[m];if(F0===void 0){if(m==="instanceMatrix"&&w.instanceMatrix)F0=w.instanceMatrix;if(m==="instanceColor"&&w.instanceColor)F0=w.instanceColor}let q0={};if(q0.attribute=F0,F0&&F0.data)q0.data=F0.data;p[m]=q0,h++}X.attributes=p,X.attributesNum=h,X.index=y}function L(){let w=X.newAttributes;for(let f=0,j=w.length;f<j;f++)w[f]=0}function z(w){D(w,0)}function D(w,f){let{newAttributes:j,enabledAttributes:y,attributeDivisors:p}=X;if(j[w]=1,y[w]===0)Q.enableVertexAttribArray(w),y[w]=1;if(p[w]!==f)Q.vertexAttribDivisor(w,f),p[w]=f}function M(){let{newAttributes:w,enabledAttributes:f}=X;for(let j=0,y=f.length;j<y;j++)if(f[j]!==w[j])Q.disableVertexAttribArray(j),f[j]=0}function P(w,f,j,y,p,u,h){if(h===!0)Q.vertexAttribIPointer(w,f,j,p,u);else Q.vertexAttribPointer(w,f,j,y,p,u)}function C(w,f,j,y){L();let p=y.attributes,u=j.getAttributes(),h=f.defaultAttributeValues;for(let i in u){let m=u[i];if(m.location>=0){let n=p[i];if(n===void 0){if(i==="instanceMatrix"&&w.instanceMatrix)n=w.instanceMatrix;if(i==="instanceColor"&&w.instanceColor)n=w.instanceColor}if(n!==void 0){let{normalized:F0,itemSize:q0}=n,s=$.get(n);if(s===void 0)continue;let{buffer:J0,type:w0,bytesPerElement:f0}=s,l0=w0===Q.INT||w0===Q.UNSIGNED_INT||n.gpuType===UK;if(n.isInterleavedBufferAttribute){let A0=n.data,B6=A0.isInterleavedBuffer===!0?A0.stride:A0.itemSize,N6=n.offset;if(A0.isInstancedInterleavedBuffer||A0.isInstancedBufferAttribute){for(let o0=0;o0<m.locationSize;o0++)D(m.location+o0,A0.meshPerAttribute);if(w.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=A0.meshPerAttribute*A0.count}else for(let o0=0;o0<m.locationSize;o0++)z(m.location+o0);Q.bindBuffer(Q.ARRAY_BUFFER,J0);for(let o0=0;o0<m.locationSize;o0++)P(m.location+o0,q0/m.locationSize,w0,F0,B6*f0,(N6+q0/m.locationSize*o0)*f0,l0)}else{if(n.isInstancedBufferAttribute){for(let A0=0;A0<m.locationSize;A0++)D(m.location+A0,n.meshPerAttribute);if(w.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=n.meshPerAttribute*n.count}else for(let A0=0;A0<m.locationSize;A0++)z(m.location+A0);Q.bindBuffer(Q.ARRAY_BUFFER,J0);for(let A0=0;A0<m.locationSize;A0++)P(m.location+A0,q0/m.locationSize,w0,F0,q0*f0,q0/m.locationSize*A0*f0,l0)}}else if(h!==void 0){let F0=h[i];if(F0!==void 0)switch(F0.length){case 2:Q.vertexAttrib2fv(m.location,F0);break;case 3:Q.vertexAttrib3fv(m.location,F0);break;case 4:Q.vertexAttrib4fv(m.location,F0);break;default:Q.vertexAttrib1fv(m.location,F0)}}}}M()}function _(){S();for(let w in Z){let f=Z[w];for(let j in f){let y=f[j];for(let p in y){let u=y[p];for(let h in u)q(u[h].object),delete u[h];delete y[p]}}delete Z[w]}}function I(w){if(Z[w.id]===void 0)return;let f=Z[w.id];for(let j in f){let y=f[j];for(let p in y){let u=y[p];for(let h in u)q(u[h].object),delete u[h];delete y[p]}}delete Z[w.id]}function k(w){for(let f in Z){let j=Z[f];for(let y in j){let p=j[y];if(p[w.id]===void 0)continue;let u=p[w.id];for(let h in u)q(u[h].object),delete u[h];delete p[w.id]}}}function B(w){for(let f in Z){let j=Z[f],y=w.isInstancedMesh===!0?w.id:0,p=j[y];if(p===void 0)continue;for(let u in p){let h=p[u];for(let i in h)q(h[i].object),delete h[i];delete p[u]}if(delete j[y],Object.keys(j).length===0)delete Z[f]}}function S(){if(g(),W=!0,X===K)return;X=K,N(X.object)}function g(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:Y,reset:S,resetDefaultState:g,dispose:_,releaseStatesOfGeometry:I,releaseStatesOfObject:B,releaseStatesOfProgram:k,initAttributes:L,enableAttribute:z,disableUnusedAttributes:M}}function SH(Q,$,J){let Z;function K(U){Z=U}function X(U,N){Q.drawArrays(Z,U,N),J.update(N,Z,1)}function W(U,N,q){if(q===0)return;Q.drawArraysInstanced(Z,U,N,q),J.update(N,Z,q)}function Y(U,N,q){if(q===0)return;$.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,U,0,N,0,q);let F=0;for(let G=0;G<q;G++)F+=N[G];J.update(F,Z,1)}this.setMode=K,this.render=X,this.renderInstances=W,this.renderMultiDraw=Y}function jH(Q,$,J,Z){let K;function X(){if(K!==void 0)return K;if($.has("EXT_texture_filter_anisotropic")===!0){let k=$.get("EXT_texture_filter_anisotropic");K=Q.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function W(k){if(k!==f9&&Z.convert(k)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(k){let B=k===z9&&($.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float"));if(k!==X9&&k!==m8&&!B&&Z.convert(k)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(k){if(k==="highp"){if(Q.getShaderPrecisionFormat(Q.VERTEX_SHADER,Q.HIGH_FLOAT).precision>0&&Q.getShaderPrecisionFormat(Q.FRAGMENT_SHADER,Q.HIGH_FLOAT).precision>0)return"highp";k="mediump"}if(k==="mediump"){if(Q.getShaderPrecisionFormat(Q.VERTEX_SHADER,Q.MEDIUM_FLOAT).precision>0&&Q.getShaderPrecisionFormat(Q.FRAGMENT_SHADER,Q.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let N=J.precision!==void 0?J.precision:"highp",q=U(N);if(q!==N)a0("WebGLRenderer:",N,"not supported, using",q,"instead."),N=q;let H=J.reversedDepthBuffer===!0&&$.has("EXT_clip_control"),F=J.logarithmicDepthBuffer===!0&&H===!1;if(J.reversedDepthBuffer===!0&&H===!1)a0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(J.logarithmicDepthBuffer===!0&&H===!0)a0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let G=Q.getParameter(Q.MAX_TEXTURE_IMAGE_UNITS),V=Q.getParameter(Q.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=Q.getParameter(Q.MAX_TEXTURE_SIZE),z=Q.getParameter(Q.MAX_CUBE_MAP_TEXTURE_SIZE),D=Q.getParameter(Q.MAX_VERTEX_ATTRIBS),M=Q.getParameter(Q.MAX_VERTEX_UNIFORM_VECTORS),P=Q.getParameter(Q.MAX_VARYING_VECTORS),C=Q.getParameter(Q.MAX_FRAGMENT_UNIFORM_VECTORS),_=Q.getParameter(Q.MAX_SAMPLES),I=Q.getParameter(Q.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:X,getMaxPrecision:U,textureFormatReadable:W,textureTypeReadable:Y,precision:N,logarithmicDepthBuffer:F,reversedDepthBuffer:H,maxTextures:G,maxVertexTextures:V,maxTextureSize:L,maxCubemapSize:z,maxAttributes:D,maxVertexUniforms:M,maxVaryings:P,maxFragmentUniforms:C,maxSamples:_,samples:I}}function vH(Q){let $=this,J=null,Z=0,K=!1,X=!1,W=new g8,Y=new K6,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(H,F){let G=H.length!==0||F||Z!==0||K;return K=F,Z=H.length,G},this.beginShadows=function(){X=!0,q(null)},this.endShadows=function(){X=!1},this.setGlobalState=function(H,F){J=q(H,F,0)},this.setState=function(H,F,G){let{clippingPlanes:V,clipIntersection:L,clipShadows:z}=H,D=Q.get(H);if(!K||V===null||V.length===0||X&&!z)if(X)q(null);else N();else{let M=X?0:Z,P=M*4,C=D.clippingState||null;U.value=C,C=q(V,F,P,G);for(let _=0;_!==P;++_)C[_]=J[_];D.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=M}};function N(){if(U.value!==J)U.value=J,U.needsUpdate=Z>0;$.numPlanes=Z,$.numIntersection=0}function q(H,F,G,V){let L=H!==null?H.length:0,z=null;if(L!==0){if(z=U.value,V!==!0||z===null){let D=G+L*4,M=F.matrixWorldInverse;if(Y.getNormalMatrix(M),z===null||z.length<D)z=new Float32Array(D);for(let P=0,C=G;P!==L;++P,C+=4)W.copy(H[P]).applyMatrix4(M,Y),W.normal.toArray(z,C),z[C+3]=W.constant}U.value=z,U.needsUpdate=!0}return $.numPlanes=L,$.numIntersection=0,z}}var RU=256,yH=3,fH=20,uU=256,dU=16,hH=3,bH=new A,xH=new Z6;class EQ{constructor(Q){this._renderer=Q,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new S5(Q,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(Q,$=0,J=0.1,Z=100,K={}){let{size:X=256,position:W=bH}=K,Y=this._renderer;this._setSize(X);let U=this._allocateTarget(),N=this._getSourceTarget(!0);if($>0)N.texture.mipmapsAutoUpdate=!1;let{autoClear:q,autoClearColor:H,autoClearDepth:F,autoClearStencil:G}=Y,V=Q.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,V===null)Q.background=Y.getClearColor(xH);let L=new z$(J,Z,N);if(L.position.copy(W),L.update(Y,Q),Y.autoClear=q,Y.autoClearColor=H,Y.autoClearDepth=F,Y.autoClearStencil=G,Q.background=V,$>0)N.texture.mipmapsAutoUpdate=!0,this._blur(U,$);return this._applyPMREM(U),U}fromEquirectangular(Q,$=null){return this._fromTexture(Q,$)}fromCubemap(Q,$=null){return this._fromTexture(Q,$)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(Q,$){return $>0?1-Math.sqrt(1-Q/$):0}_setSize(Q){this._cubeSize=Math.max(RU,Z$(Q))}_fromTexture(Q,$){if(Q.mapping===C7||Q.mapping===e9)this._setSize(Q.image.length===0?RU:Q.image[0].width||Q.image[0].image.width);else this._setSize(Q.image.width/4);let J=$||this._allocateTarget();return this._cubeMapGenerator.fromTexture(Q,this._getSourceTarget()),this._applyPMREM(J),J}_allocateTarget(){let Q=this._cubeSize,$=iJ(Q,!1,!1),J=Math.log2(Q)-yH;for(let Z=0;Z<=J;Z++)$.texture.mipmaps.push({width:Q>>Z,height:Q>>Z});return $.texture.name="PMREM",$.texture.isPMREMTexture=!0,$}_getSourceTarget(Q=!1){let $=this._cubeSize,J=this._sourceTarget;if(J===null||J.width!==$||Q&&J.depthBuffer===!1){if(J!==null)J.dispose();this._sourceTarget=iJ($,!0,Q)}return this._sourceTarget}_applyPMREM(Q){if(this._ggxMaterial===null)this._ggxMaterial=gH(),this._integrationMaterial=pH();let $=this._cubeSize,J=Q.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2($/dU);for(let X=0;X<=J;X++){let W=EQ.lodToRoughness(X,J);if(X>J-hH)K.roughness.value=W,this._cubeMapGenerator.render(Q,X,this._integrationMaterial);else{let Y=W>0?Math.log2($)+0.5*Math.log2(6/(uU*Math.pow(W,4)))+0.5:0;Z.roughness.value=W,Z.lodBias.value=Y,this._cubeMapGenerator.render(Q,X,this._ggxMaterial)}}}_blur(Q,$){if(this._blurMaterial===null)this._blurMaterial=mH();let J=this._blurMaterial,Z=J.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min($,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(Q,0,J),Z.envMap.value=Q.texture,this._cubeMapGenerator.render(K,0,J)}}function gH(){return LQ("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uU}u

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
	`)}function pH(){return LQ("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dU}},`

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
	`)}function mH(){return LQ("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fH}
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
	`)}function uH(Q){let $=new WeakMap,J=new WeakMap,Z=null;function K(F,G=!1){if(F===null||F===void 0)return null;if(G)return W(F);return X(F)}function X(F){if(F&&F.isTexture){let G=F.mapping;if(G===eQ||G===Q$)if($.has(F)){let V=$.get(F).texture;return Y(V,F.mapping)}else{let V=F.image;if(V&&V.height>0){let L=new oJ(V.height);return L.fromEquirectangularTexture(Q,F),$.set(F,L),F.addEventListener("dispose",N),Y(L.texture,F.mapping)}else return null}}return F}function W(F){if(F&&F.isTexture&&F.isPMREMTexture!==!0){let G=F.mapping,V=G===eQ||G===Q$,L=G===C7||G===e9;if(V||L){let z=J.get(F),D=z!==void 0?z.texture.pmremVersion:0;if(F.isRenderTargetTexture&&F.pmremVersion!==D){if(Z===null)Z=new EQ(Q);return z=V?Z.fromEquirectangular(F,z):Z.fromCubemap(F,z),z.texture.pmremVersion=F.pmremVersion,J.set(F,z),z.texture}else if(z!==void 0)return z.texture;else{let M=F.image;if(V&&M&&M.height>0||L&&M&&U(M)){if(Z===null)Z=new EQ(Q);return z=V?Z.fromEquirectangular(F):Z.fromCubemap(F),z.texture.pmremVersion=F.pmremVersion,J.set(F,z),F.addEventListener("dispose",q),z.texture}else return null}}}return F}function Y(F,G){if(G===eQ)F.mapping=C7;else if(G===Q$)F.mapping=e9;return F}function U(F){let G=0,V=6;for(let L=0;L<V;L++)if(F[L]!==void 0)G++;return G===V}function N(F){let G=F.target;G.removeEventListener("dispose",N);let V=$.get(G);if(V!==void 0)$.delete(G),V.dispose()}function q(F){let G=F.target;G.removeEventListener("dispose",q);let V=J.get(G);if(V!==void 0)J.delete(G),V.dispose()}function H(){if($=new WeakMap,J=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:H}}function dH(Q){let $={};function J(Z){if($[Z]!==void 0)return $[Z];let K=Q.getExtension(Z);return $[Z]=K,K}return{has:function(Z){return J(Z)!==null},init:function(){J("EXT_color_buffer_float"),J("WEBGL_clip_cull_distance"),J("OES_texture_float_linear"),J("EXT_color_buffer_half_float"),J("WEBGL_multisampled_render_to_texture"),J("WEBGL_render_shared_exponent")},get:function(Z){let K=J(Z);if(K===null)V9("WebGLRenderer: "+Z+" extension not supported.");return K}}}function lH(Q,$,J,Z){let K={},X=new WeakMap,W=new FinalizationRegistry((V)=>delete K[V]);function Y(V){U(V.target)}function U(V){if(V.index!==null)$.remove(V.index);for(let z in V.attributes)$.remove(V.attributes[z]);V.removeEventListener("dispose",Y),delete K[V.id],W.unregister(V);let L=X.get(V);if(L)$.remove(L),X.delete(V);if(Z.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;J.memory.geometries--}function N(V,L){if(K[L.id]!==void 0)return L;return L.addEventListener("dispose",Y),K[L.id]=new WeakRef(L),W.register(L,L.id,L),J.memory.geometries++,L}function q(V){let L=V.attributes;for(let z in L)$.update(L[z],Q.ARRAY_BUFFER)}function H(V){let L=V.index,z=V.attributes.position,D=0;if(z===void 0)return;let M=L!==null?L.count:z.count-1,C=new(z.count>=65535?Y$:U$)(Math.ceil(M/3)*6,1),_=C.array;if(L!==null){let k=L.array;D=L.version;for(let B=0,S=0;B<M;B+=3){let g=k[B+0],w=k[B+1],f=k[B+2];_[S++]=g,_[S++]=w,_[S++]=w,_[S++]=f,_[S++]=f,_[S++]=g}}else{D=z.version;for(let k=0,B=0;k<M;k+=3){let S=k+0,g=k+1,w=k+2;_[B++]=S,_[B++]=g,_[B++]=g,_[B++]=w,_[B++]=w,_[B++]=S}}C.version=D;let I=X.get(V);if(I)$.remove(I);X.set(V,C)}function F(V){let L=X.get(V);if(L){let z=V.index;if(z!==null){if(L.version<z.version)H(V)}}else H(V);return X.get(V)}function G(){for(let V in K){let L=K[V].deref();if(L!==void 0)U(L)}}return{get:N,update:q,getWireframeAttribute:F,dispose:G}}function cH(Q,$,J){let Z;function K(H){Z=H}let X,W;function Y(H){X=H.type,W=H.bytesPerElement}function U(H,F){Q.drawElements(Z,F,X,H*W),J.update(F,Z,1)}function N(H,F,G){if(G===0)return;Q.drawElementsInstanced(Z,F,X,H*W,G),J.update(F,Z,G)}function q(H,F,G){if(G===0)return;$.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,F,0,X,H,0,G);let L=0;for(let z=0;z<G;z++)L+=F[z];J.update(L,Z,1)}this.setMode=K,this.setIndex=Y,this.render=U,this.renderInstances=N,this.renderMultiDraw=q}function nH(Q){let $={geometries:0,textures:0},J={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(X,W,Y){switch(J.calls++,W){case Q.TRIANGLES:J.triangles+=Y*(X/3);break;case Q.LINES:J.lines+=Y*(X/2);break;case Q.LINE_STRIP:J.lines+=Y*(X-1);break;case Q.LINE_LOOP:J.lines+=Y*X;break;case Q.POINTS:J.points+=Y*X;break;default:i0("WebGLInfo: Unknown draw mode:",W);break}}function K(){J.calls=0,J.triangles=0,J.points=0,J.lines=0}return{memory:$,render:J,programs:null,autoReset:!0,reset:K,update:Z}}function sH(Q,$,J){let Z=new WeakMap,K=new b6;function X(W,Y,U){let N=W.morphTargetInfluences,q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,H=q!==void 0?q.length:0,F=Z.get(Y);if(F===void 0||F.count!==H){let S=function(){k.dispose(),Z.delete(Y),Y.removeEventListener("dispose",S)};if(F!==void 0)F.texture.dispose();let G=Y.morphAttributes.position!==void 0,V=Y.morphAttributes.normal!==void 0,L=Y.morphAttributes.color!==void 0,z=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],M=Y.morphAttributes.color||[],P=0;if(G===!0)P=1;if(V===!0)P=2;if(L===!0)P=3;let C=Y.attributes.position.count*P,_=1;if(C>$.maxTextureSize)_=Math.ceil(C/$.maxTextureSize),C=$.maxTextureSize;let I=new Float32Array(C*_*4*H),k=new MJ(I,C,_,H);k.type=m8,k.needsUpdate=!0;let B=P*4;for(let g=0;g<H;g++){let w=z[g],f=D[g],j=M[g],y=C*_*4*g;for(let p=0;p<w.count;p++){let u=p*B;if(G===!0)K.fromBufferAttribute(w,p),I[y+u+0]=K.x,I[y+u+1]=K.y,I[y+u+2]=K.z,I[y+u+3]=0;if(V===!0)K.fromBufferAttribute(f,p),I[y+u+4]=K.x,I[y+u+5]=K.y,I[y+u+6]=K.z,I[y+u+7]=0;if(L===!0)K.fromBufferAttribute(j,p),I[y+u+8]=K.x,I[y+u+9]=K.y,I[y+u+10]=K.z,I[y+u+11]=j.itemSize===4?K.w:1}}F={count:H,texture:k,size:new r(C,_)},Z.set(Y,F),Y.addEventListener("dispose",S)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)U.getUniforms().setValue(Q,"morphTexture",W.morphTexture,J);else{let G=0;for(let L=0;L<N.length;L++)G+=N[L];let V=Y.morphTargetsRelative?1:1-G;U.getUniforms().setValue(Q,"morphTargetBaseInfluence",V),U.getUniforms().setValue(Q,"morphTargetInfluences",N)}U.getUniforms().setValue(Q,"morphTargetsTexture",F.texture,J),U.getUniforms().setValue(Q,"morphTargetsTextureSize",F.size)}return{update:X}}function iH(Q,$,J,Z,K){let X=new WeakMap;function W(N){let q=K.render.frame,H=N.geometry,F=$.get(N,H);if(X.get(F)!==q)$.update(F),X.set(F,q);if(N.isInstancedMesh){if(N.hasEventListener("dispose",U)===!1)N.addEventListener("dispose",U);if(X.get(N)!==q){if(J.update(N.instanceMatrix,Q.ARRAY_BUFFER),N.instanceColor!==null)J.update(N.instanceColor,Q.ARRAY_BUFFER);X.set(N,q)}}if(N.isSkinnedMesh){let G=N.skeleton;if(X.get(G)!==q)G.update(),X.set(G,q)}return F}function Y(){X=new WeakMap}function U(N){let q=N.target;if(q.removeEventListener("dispose",U),Z.releaseStatesOfObject(q),J.remove(q.instanceMatrix),q.instanceColor!==null)J.remove(q.instanceColor)}return{update:W,dispose:Y}}var oH={[QK]:"LINEAR_TONE_MAPPING",[$K]:"REINHARD_TONE_MAPPING",[JK]:"CINEON_TONE_MAPPING",[tQ]:"ACES_FILMIC_TONE_MAPPING",[KK]:"AGX_TONE_MAPPING",[XK]:"NEUTRAL_TONE_MAPPING",[ZK]:"CUSTOM_TONE_MAPPING"};function aH(Q,$,J,Z,K,X){let W=new l8($,J,{type:Q,depthBuffer:K,stencilBuffer:X,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,U=null,N=null,q=new c6;q.setAttribute("position",new R6([-1,3,0,-1,-1,0,3,-1,0],3)),q.setAttribute("uv",new R6([0,2,0,0,2,0],2));let H=new F5({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),F=new N0(q,H),G=new uJ(-1,1,1,-1,0,1),V=null,L=null,z=!1,D,M=null,P=[],C=!1,_=performance.now();this.setSize=function(I,k){if(W.setSize(I,k),Y!==null)Y.setSize(I,k);if(U!==null)U.setSize(I,k);for(let B=0;B<P.length;B++){let S=P[B];if(S.setSize)S.setSize(I,k)}},this.setEffects=function(I){P=I,C=P.length>0&&P[0].isRenderPass===!0;let{width:k,height:B}=W;if(P.length>0&&Y===null)Y=new l8(k,B,{type:z9,depthBuffer:!1,stencilBuffer:!1}),U=new l8(k,B,{type:z9,depthBuffer:!1,stencilBuffer:!1});let S=K===!0&&P.some((g)=>g.needsDepthTexture===!0);if(S!==(W.depthTexture!==null)){if(S===!0&&N===null){if(N=new K7(k,B),X===!0)N.format=h9,N.type=w7}W.dispose(),W.depthTexture=S?N:null,W.resolveDepthBuffer=S,W.storeMultisampledDepthBuffer=S}for(let g=0;g<P.length;g++){let w=P[g];if(w.setSize)w.setSize(k,B);if(S&&w.needsDepthTexture===!0&&w.setDepthTexture)w.setDepthTexture(N)}},this.begin=function(I,k){if(z)return!1;if(I.toneMapping===D9&&P.length===0)return!1;if(M=k,k!==null){let{width:B,height:S}=k;if(W.width!==B||W.height!==S)this.setSize(B,S)}if(C===!1)I.setRenderTarget(W);return D=I.toneMapping,I.toneMapping=D9,!0},this.hasRenderPass=function(){return C},this.end=function(I){I.toneMapping=D,z=!0;let k=performance.now(),B=(k-_)/1000;_=k;let S=W,g=Y;for(let w=0;w<P.length;w++){let f=P[w];if(f.enabled===!1)continue;if(f.render(I,g,S,B),f.needsSwap!==!1)S=g,g=g===Y?U:Y}if(V!==I.outputColorSpace||L!==I.toneMapping){if(V=I.outputColorSpace,L=I.toneMapping,H.defines={},E6.getTransfer(V)===v6)H.defines.SRGB_TRANSFER="";let w=oH[L];if(w)H.defines[w]="";H.needsUpdate=!0}H.uniforms.tDiffuse.value=S.texture,I.setRenderTarget(M),I.render(F,G),M=null,z=!1},this.isCompositing=function(){return z},this.dispose=function(){if(W.dispose(),Y!==null)Y.dispose();if(U!==null)U.dispose();if(N!==null)N.dispose();q.dispose(),H.dispose()}}var lU=new F8,cU=new K7(1,1),nU=new SJ(1),sU=new MJ,iU=new J5,oU=new TJ,BU=[],MU=[],PU=new Float32Array(16),CU=new Float32Array(9),wU=new Float32Array(4);function OQ(Q,$,J){let Z=Q[0];if(Z<=0||Z>0)return Q;let K=$*J,X=BU[K];if(X===void 0)X=new Float32Array(K),BU[K]=X;if($!==0){Z.toArray(X,0);for(let W=1,Y=0;W!==$;++W)Y+=J,Q[W].toArray(X,Y)}return X}function J8(Q,$){if(Q.length!==$.length)return!1;for(let J=0,Z=Q.length;J<Z;J++)if(Q[J]!==$[J])return!1;return!0}function Z8(Q,$){for(let J=0,Z=$.length;J<Z;J++)Q[J]=$[J]}function aJ(Q,$){let J=MU[$];if(J===void 0)J=new Int32Array($),MU[$]=J;for(let Z=0;Z!==$;++Z)J[Z]=Q.allocateTextureUnit();return J}function rH(Q,$){let J=this.cache;if(J[0]===$)return;Q.uniform1f(this.addr,$),J[0]=$}function tH(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y)Q.uniform2f(this.addr,$.x,$.y),J[0]=$.x,J[1]=$.y}else{if(J8(J,$))return;Q.uniform2fv(this.addr,$),Z8(J,$)}}function eH(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z)Q.uniform3f(this.addr,$.x,$.y,$.z),J[0]=$.x,J[1]=$.y,J[2]=$.z}else if($.r!==void 0){if(J[0]!==$.r||J[1]!==$.g||J[2]!==$.b)Q.uniform3f(this.addr,$.r,$.g,$.b),J[0]=$.r,J[1]=$.g,J[2]=$.b}else{if(J8(J,$))return;Q.uniform3fv(this.addr,$),Z8(J,$)}}function QG(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z||J[3]!==$.w)Q.uniform4f(this.addr,$.x,$.y,$.z,$.w),J[0]=$.x,J[1]=$.y,J[2]=$.z,J[3]=$.w}else{if(J8(J,$))return;Q.uniform4fv(this.addr,$),Z8(J,$)}}function $G(Q,$){let J=this.cache,Z=$.elements;if(Z===void 0){if(J8(J,$))return;Q.uniformMatrix2fv(this.addr,!1,$),Z8(J,$)}else{if(J8(J,Z))return;wU.set(Z),Q.uniformMatrix2fv(this.addr,!1,wU),Z8(J,Z)}}function JG(Q,$){let J=this.cache,Z=$.elements;if(Z===void 0){if(J8(J,$))return;Q.uniformMatrix3fv(this.addr,!1,$),Z8(J,$)}else{if(J8(J,Z))return;CU.set(Z),Q.uniformMatrix3fv(this.addr,!1,CU),Z8(J,Z)}}function ZG(Q,$){let J=this.cache,Z=$.elements;if(Z===void 0){if(J8(J,$))return;Q.uniformMatrix4fv(this.addr,!1,$),Z8(J,$)}else{if(J8(J,Z))return;PU.set(Z),Q.uniformMatrix4fv(this.addr,!1,PU),Z8(J,Z)}}function KG(Q,$){let J=this.cache;if($=Number($),J[0]===$)return;Q.uniform1i(this.addr,$),J[0]=$}function XG(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y)Q.uniform2i(this.addr,$.x,$.y),J[0]=$.x,J[1]=$.y}else{if(J8(J,$))return;Q.uniform2iv(this.addr,$),Z8(J,$)}}function WG(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z)Q.uniform3i(this.addr,$.x,$.y,$.z),J[0]=$.x,J[1]=$.y,J[2]=$.z}else{if(J8(J,$))return;Q.uniform3iv(this.addr,$),Z8(J,$)}}function UG(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z||J[3]!==$.w)Q.uniform4i(this.addr,$.x,$.y,$.z,$.w),J[0]=$.x,J[1]=$.y,J[2]=$.z,J[3]=$.w}else{if(J8(J,$))return;Q.uniform4iv(this.addr,$),Z8(J,$)}}function YG(Q,$){let J=this.cache;if(J[0]===$)return;Q.uniform1ui(this.addr,$),J[0]=$}function NG(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y)Q.uniform2ui(this.addr,$.x,$.y),J[0]=$.x,J[1]=$.y}else{if(J8(J,$))return;Q.uniform2uiv(this.addr,$),Z8(J,$)}}function qG(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z)Q.uniform3ui(this.addr,$.x,$.y,$.z),J[0]=$.x,J[1]=$.y,J[2]=$.z}else{if(J8(J,$))return;Q.uniform3uiv(this.addr,$),Z8(J,$)}}function FG(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z||J[3]!==$.w)Q.uniform4ui(this.addr,$.x,$.y,$.z,$.w),J[0]=$.x,J[1]=$.y,J[2]=$.z,J[3]=$.w}else{if(J8(J,$))return;Q.uniform4uiv(this.addr,$),Z8(J,$)}}function rJ(Q){if(Q.version===0)Q.compareFunction=iK,Q.needsUpdate=!0;return Q}function HG(Q,$,J){let Z=this.cache,K=J.allocateTextureUnit();if(Z[0]!==K)Q.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===Q.SAMPLER_2D_SHADOW)X=rJ(cU);else X=lU;J.setTexture2D($||X,K)}function GG(Q,$,J){let Z=this.cache,K=J.allocateTextureUnit();if(Z[0]!==K)Q.uniform1i(this.addr,K),Z[0]=K;J.setTexture3D($||iU,K)}function VG(Q,$,J){let Z=this.cache,K=J.allocateTextureUnit();if(Z[0]!==K)Q.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===Q.SAMPLER_CUBE_SHADOW)X=rJ(nU);else X=oU;J.setTextureCube($||X,K)}function DG(Q,$,J){let Z=this.cache,K=J.allocateTextureUnit();if(Z[0]!==K)Q.uniform1i(this.addr,K),Z[0]=K;J.setTexture2DArray($||sU,K)}function zG(Q){switch(Q){case 5126:return rH;case 35664:return tH;case 35665:return eH;case 35666:return QG;case 35674:return $G;case 35675:return JG;case 35676:return ZG;case 5124:case 35670:return KG;case 35667:case 35671:return XG;case 35668:case 35672:return WG;case 35669:case 35673:return UG;case 5125:return YG;case 36294:return NG;case 36295:return qG;case 36296:return FG;case 35678:case 36198:case 36298:case 36306:case 35682:return HG;case 35679:case 36299:case 36307:return GG;case 35680:case 36300:case 36308:case 36293:return VG;case 36289:case 36303:case 36311:case 36292:return DG}}function kG(Q,$){Q.uniform1fv(this.addr,$)}function EG(Q,$){let J=OQ($,this.size,2);Q.uniform2fv(this.addr,J)}function LG(Q,$){let J=OQ($,this.size,3);Q.uniform3fv(this.addr,J)}function OG(Q,$){let J=OQ($,this.size,4);Q.uniform4fv(this.addr,J)}function RG(Q,$){let J=OQ($,this.size,4);Q.uniformMatrix2fv(this.addr,!1,J)}function BG(Q,$){let J=OQ($,this.size,9);Q.uniformMatrix3fv(this.addr,!1,J)}function MG(Q,$){let J=OQ($,this.size,16);Q.uniformMatrix4fv(this.addr,!1,J)}function PG(Q,$){Q.uniform1iv(this.addr,$)}function CG(Q,$){Q.uniform2iv(this.addr,$)}function wG(Q,$){Q.uniform3iv(this.addr,$)}function IG(Q,$){Q.uniform4iv(this.addr,$)}function _G(Q,$){Q.uniform1uiv(this.addr,$)}function AG(Q,$){Q.uniform2uiv(this.addr,$)}function TG(Q,$){Q.uniform3uiv(this.addr,$)}function SG(Q,$){Q.uniform4uiv(this.addr,$)}function jG(Q,$,J){let Z=this.cache,K=$.length,X=aJ(J,K);if(!J8(Z,X))Q.uniform1iv(this.addr,X),Z8(Z,X);let W;if(this.type===Q.SAMPLER_2D_SHADOW)W=rJ(cU);else W=lU;for(let Y=0;Y!==K;++Y)J.setTexture2D($[Y]||W,X[Y])}function vG(Q,$,J){let Z=this.cache,K=$.length,X=aJ(J,K);if(!J8(Z,X))Q.uniform1iv(this.addr,X),Z8(Z,X);for(let W=0;W!==K;++W)J.setTexture3D($[W]||iU,X[W])}function yG(Q,$,J){let Z=this.cache,K=$.length,X=aJ(J,K);if(!J8(Z,X))Q.uniform1iv(this.addr,X),Z8(Z,X);let W;if(this.type===Q.SAMPLER_CUBE_SHADOW)W=rJ(nU);else W=oU;for(let Y=0;Y!==K;++Y)J.setTextureCube($[Y]||W,X[Y])}function fG(Q,$,J){let Z=this.cache,K=$.length,X=aJ(J,K);if(!J8(Z,X))Q.uniform1iv(this.addr,X),Z8(Z,X);for(let W=0;W!==K;++W)J.setTexture2DArray($[W]||sU,X[W])}function hG(Q){switch(Q){case 5126:return kG;case 35664:return EG;case 35665:return LG;case 35666:return OG;case 35674:return RG;case 35675:return BG;case 35676:return MG;case 5124:case 35670:return PG;case 35667:case 35671:return CG;case 35668:case 35672:return wG;case 35669:case 35673:return IG;case 5125:return _G;case 36294:return AG;case 36295:return TG;case 36296:return SG;case 35678:case 36198:case 36298:case 36306:case 35682:return jG;case 35679:case 36299:case 36307:return vG;case 35680:case 36300:case 36308:case 36293:return yG;case 36289:case 36303:case 36311:case 36292:return fG}}class aU{constructor(Q,$,J){this.id=Q,this.addr=J,this.cache=[],this.type=$.type,this.setValue=zG($.type)}}class rU{constructor(Q,$,J){this.id=Q,this.addr=J,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=hG($.type)}}class tU{constructor(Q){this.id=Q,this.seq=[],this.map={}}setValue(Q,$,J){let Z=this.seq;for(let K=0,X=Z.length;K!==X;++K){let W=Z[K];W.setValue(Q,$[W.id],J)}}}var _5=/(\w+)(\])?(\[|\.)?/g;function IU(Q,$){Q.seq.push($),Q.map[$.id]=$}function bG(Q,$,J){let Z=Q.name,K=Z.length;_5.lastIndex=0;while(!0){let X=_5.exec(Z),W=_5.lastIndex,Y=X[1],U=X[2]==="]",N=X[3];if(U)Y=Y|0;if(N===void 0||N==="["&&W+2===K){IU(J,N===void 0?new aU(Y,Q,$):new rU(Y,Q,$));break}else{let H=J.map[Y];if(H===void 0)H=new tU(Y),IU(J,H);J=H}}}class O${constructor(Q,$){this.seq=[],this.map={};let J=Q.getProgramParameter($,Q.ACTIVE_UNIFORMS);for(let X=0;X<J;++X){let W=Q.getActiveUniform($,X),Y=Q.getUniformLocation($,W.name);bG(W,Y,this)}let Z=[],K=[];for(let X of this.seq)if(X.type===Q.SAMPLER_2D_SHADOW||X.type===Q.SAMPLER_CUBE_SHADOW||X.type===Q.SAMPLER_2D_ARRAY_SHADOW)Z.push(X);else K.push(X);if(Z.length>0)this.seq=Z.concat(K)}setValue(Q,$,J,Z){let K=this.map[$];if(K!==void 0)K.setValue(Q,J,Z)}setOptional(Q,$,J){let Z=$[J];if(Z!==void 0)this.setValue(Q,J,Z)}static upload(Q,$,J,Z){for(let K=0,X=$.length;K!==X;++K){let W=$[K],Y=J[W.id];if(Y.needsUpdate!==!1)W.setValue(Q,Y.value,Z)}}static seqWithValue(Q,$){let J=[];for(let Z=0,K=Q.length;Z!==K;++Z){let X=Q[Z];if(X.id in $)J.push(X)}return J}}function _U(Q,$,J){let Z=Q.createShader($);return Q.shaderSource(Z,J),Q.compileShader(Z),Z}var xG=37297,gG=0;function pG(Q,$){let J=Q.split(`
`),Z=[],K=Math.max($-6,0),X=Math.min($+6,J.length);for(let W=K;W<X;W++){let Y=W+1;Z.push(`${Y===$?">":" "} ${Y}: ${J[W]}`)}return Z.join(`
`)}var AU=new K6;function mG(Q){E6._getMatrix(AU,E6.workingColorSpace,Q);let $=`mat3( ${AU.elements.map((J)=>J.toFixed(4))} )`;switch(E6.getTransfer(Q)){case cK:return[$,"LinearTransferOETF"];case v6:return[$,"sRGBTransferOETF"];default:return a0("WebGLProgram: Unsupported color space: ",Q),[$,"LinearTransferOETF"]}}function TU(Q,$,J){let Z=Q.getShaderParameter($,Q.COMPILE_STATUS),X=(Q.getShaderInfoLog($)||"").trim();if(Z&&X==="")return"";let W=/ERROR: 0:(\d+)/.exec(X);if(W){let Y=parseInt(W[1]);return J.toUpperCase()+`

`+X+`

`+pG(Q.getShaderSource($),Y)}else return X}function uG(Q,$){let J=mG($);return[`vec4 ${Q}( vec4 value ) {`,`	return ${J[1]}( vec4( ${J[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dG={[QK]:"Linear",[$K]:"Reinhard",[JK]:"Cineon",[tQ]:"ACESFilmic",[KK]:"AgX",[XK]:"Neutral",[ZK]:"Custom"};function lG(Q,$){let J=dG[$];if(J===void 0)return a0("WebGLProgram: Unsupported toneMapping:",$),"vec3 "+Q+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+Q+"( vec3 color ) { return "+J+"ToneMapping( color ); }"}var sJ=new A;function cG(){E6.getLuminanceCoefficients(sJ);let Q=sJ.x.toFixed(4),$=sJ.y.toFixed(4),J=sJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Q}, ${$}, ${J} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function nG(Q){return[Q.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",Q.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(L$).join(`
`)}function sG(Q){let $=[];for(let J in Q){let Z=Q[J];if(Z===!1)continue;$.push("#define "+J+" "+Z)}return $.join(`
`)}function iG(Q,$){let J={},Z=Q.getProgramParameter($,Q.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let X=Q.getActiveAttrib($,K),W=X.name,Y=1;if(X.type===Q.FLOAT_MAT2)Y=2;if(X.type===Q.FLOAT_MAT3)Y=3;if(X.type===Q.FLOAT_MAT4)Y=4;J[W]={type:X.type,location:Q.getAttribLocation($,W),locationSize:Y}}return J}function L$(Q){return Q!==""}function SU(Q,$){let J=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return Q.replace(/NUM_SUN_LIGHTS/g,$.numSunLights).replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,J).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,$.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,$.numLightProbeGrids)}function jU(Q,$){return Q.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var oG=/^[ \t]*#include +<([\w\d./]+)>/gm;function T5(Q){return Q.replace(oG,aG)}function aG(Q,$){let J=q6[$];if(J===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+$+">");return T5(J)}var rG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vU(Q){return Q.replace(rG,tG)}function tG(Q,$,J,Z){let K="";for(let X=parseInt($);X<parseInt(J);X++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+X+" ]").replace(/UNROLLED_LOOP_INDEX/g,X);return K}function yU(Q){let $=`precision ${Q.precision} float;
	precision ${Q.precision} int;
	precision ${Q.precision} sampler2D;
	precision ${Q.precision} samplerCube;
	precision ${Q.precision} sampler3D;
	precision ${Q.precision} sampler2DArray;
	precision ${Q.precision} sampler2DShadow;
	precision ${Q.precision} samplerCubeShadow;
	precision ${Q.precision} sampler2DArrayShadow;
	precision ${Q.precision} isampler2D;
	precision ${Q.precision} isampler3D;
	precision ${Q.precision} isamplerCube;
	precision ${Q.precision} isampler2DArray;
	precision ${Q.precision} usampler2D;
	precision ${Q.precision} usampler3D;
	precision ${Q.precision} usamplerCube;
	precision ${Q.precision} usampler2DArray;
	`;if(Q.precision==="highp")$+=`
#define HIGH_PRECISION`;else if(Q.precision==="mediump")$+=`
#define MEDIUM_PRECISION`;else if(Q.precision==="lowp")$+=`
#define LOW_PRECISION`;return $}var eG={[M7]:"SHADOWMAP_TYPE_PCF",[FQ]:"SHADOWMAP_TYPE_VSM"};function QV(Q){return eG[Q.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $V={[e9]:"ENVMAP_MODE_REFRACTION"};function JV(Q){if(Q.envMap===!1)return"ENVMAP_MODE_REFLECTION";return $V[Q.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ZV={[hW]:"ENVMAP_BLENDING_MULTIPLY",[bW]:"ENVMAP_BLENDING_MIX",[xW]:"ENVMAP_BLENDING_ADD"};function KV(Q){if(Q.envMap===!1)return"ENVMAP_BLENDING_NONE";return ZV[Q.combine]||"ENVMAP_BLENDING_NONE"}function XV(Q,$,J,Z){let K=Q.getContext(),X=J.defines,W=J.vertexShader,Y=J.fragmentShader,U=QV(J),N=J.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",q=JV(J),H=KV(J),F=nG(J),G=sG(X),V=K.createProgram(),L,z,D=J.glslVersion?"#version "+J.glslVersion+`
`:"";if(J.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+J.shaderType,"#define SHADER_NAME "+J.shaderName,G].filter(L$).join(`
`),L.length>0)L+=`
`;if(z=["#define SHADER_TYPE "+J.shaderType,"#define SHADER_NAME "+J.shaderName,G].filter(L$).join(`
`),z.length>0)z+=`
`}else L=[yU(J),"#define SHADER_TYPE "+J.shaderType,"#define SHADER_NAME "+J.shaderName,G,J.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",J.batching?"#define USE_BATCHING":"",J.batchingColor?"#define USE_BATCHING_COLOR":"",J.instancing?"#define USE_INSTANCING":"",J.instancingColor?"#define USE_INSTANCING_COLOR":"",J.instancingMorph?"#define USE_INSTANCING_MORPH":"",J.useFog&&J.fog?"#define USE_FOG":"",J.useFog&&J.fogExp2?"#define FOG_EXP2":"",J.map?"#define USE_MAP":"",J.envMap?"#define USE_ENVMAP":"",J.envMap?"#define "+q:"",J.lightMap?"#define USE_LIGHTMAP":"",J.aoMap?"#define USE_AOMAP":"",J.bumpMap?"#define USE_BUMPMAP":"",J.normalMap?"#define USE_NORMALMAP":"",J.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",J.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",J.displacementMap?"#define USE_DISPLACEMENTMAP":"",J.emissiveMap?"#define USE_EMISSIVEMAP":"",J.anisotropy?"#define USE_ANISOTROPY":"",J.anisotropyMap?"#define USE_ANISOTROPYMAP":"",J.clearcoatMap?"#define USE_CLEARCOATMAP":"",J.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",J.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",J.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",J.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",J.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",J.specularMap?"#define USE_SPECULARMAP":"",J.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",J.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",J.roughnessMap?"#define USE_ROUGHNESSMAP":"",J.metalnessMap?"#define USE_METALNESSMAP":"",J.alphaMap?"#define USE_ALPHAMAP":"",J.alphaHash?"#define USE_ALPHAHASH":"",J.transmission?"#define USE_TRANSMISSION":"",J.transmissionMap?"#define USE_TRANSMISSIONMAP":"",J.thicknessMap?"#define USE_THICKNESSMAP":"",J.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",J.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",J.mapUv?"#define MAP_UV "+J.mapUv:"",J.alphaMapUv?"#define ALPHAMAP_UV "+J.alphaMapUv:"",J.lightMapUv?"#define LIGHTMAP_UV "+J.lightMapUv:"",J.aoMapUv?"#define AOMAP_UV "+J.aoMapUv:"",J.emissiveMapUv?"#define EMISSIVEMAP_UV "+J.emissiveMapUv:"",J.bumpMapUv?"#define BUMPMAP_UV "+J.bumpMapUv:"",J.normalMapUv?"#define NORMALMAP_UV "+J.normalMapUv:"",J.displacementMapUv?"#define DISPLACEMENTMAP_UV "+J.displacementMapUv:"",J.metalnessMapUv?"#define METALNESSMAP_UV "+J.metalnessMapUv:"",J.roughnessMapUv?"#define ROUGHNESSMAP_UV "+J.roughnessMapUv:"",J.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+J.anisotropyMapUv:"",J.clearcoatMapUv?"#define CLEARCOATMAP_UV "+J.clearcoatMapUv:"",J.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+J.clearcoatNormalMapUv:"",J.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+J.clearcoatRoughnessMapUv:"",J.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+J.diffuseRoughnessMapUv:"",J.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+J.iridescenceMapUv:"",J.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+J.iridescenceThicknessMapUv:"",J.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+J.sheenColorMapUv:"",J.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+J.sheenRoughnessMapUv:"",J.specularMapUv?"#define SPECULARMAP_UV "+J.specularMapUv:"",J.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+J.specularColorMapUv:"",J.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+J.specularIntensityMapUv:"",J.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+J.transmissionMapUv:"",J.thicknessMapUv?"#define THICKNESSMAP_UV "+J.thicknessMapUv:"",J.vertexTangents&&J.flatShading===!1?"#define USE_TANGENT":"",J.vertexNormals?"#define HAS_NORMAL":"",J.vertexColors?"#define USE_COLOR":"",J.vertexAlphas?"#define USE_COLOR_ALPHA":"",J.vertexUv1s?"#define USE_UV1":"",J.vertexUv2s?"#define USE_UV2":"",J.vertexUv3s?"#define USE_UV3":"",J.pointsUvs?"#define USE_POINTS_UV":"",J.flatShading?"#define FLAT_SHADED":"",J.skinning?"#define USE_SKINNING":"",J.morphTargets?"#define USE_MORPHTARGETS":"",J.morphNormals&&J.flatShading===!1?"#define USE_MORPHNORMALS":"",J.morphColors?"#define USE_MORPHCOLORS":"",J.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+J.morphTextureStride:"",J.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+J.morphTargetsCount:"",J.doubleSided?"#define DOUBLE_SIDED":"",J.flipSided?"#define FLIP_SIDED":"",J.shadowMapEnabled?"#define USE_SHADOWMAP":"",J.shadowMapEnabled?"#define "+U:"",J.sizeAttenuation?"#define USE_SIZEATTENUATION":"",J.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",J.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(L$).join(`
`),z=[yU(J),"#define SHADER_TYPE "+J.shaderType,"#define SHADER_NAME "+J.shaderName,G,J.useFog&&J.fog?"#define USE_FOG":"",J.useFog&&J.fogExp2?"#define FOG_EXP2":"",J.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",J.map?"#define USE_MAP":"",J.matcap?"#define USE_MATCAP":"",J.envMap?"#define USE_ENVMAP":"",J.envMap?"#define "+N:"",J.envMap?"#define "+q:"",J.envMap?"#define "+H:"",J.envMapPMREM?"#define ENVMAP_MAX_LOD "+J.envMapMaxLod+".0":"",J.envMapPMREM?"#define ENVMAP_SIZE "+J.envMapSize+".0":"",J.lightMap?"#define USE_LIGHTMAP":"",J.aoMap?"#define USE_AOMAP":"",J.bumpMap?"#define USE_BUMPMAP":"",J.normalMap?"#define USE_NORMALMAP":"",J.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",J.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",J.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",J.emissiveMap?"#define USE_EMISSIVEMAP":"",J.anisotropy?"#define USE_ANISOTROPY":"",J.anisotropyMap?"#define USE_ANISOTROPYMAP":"",J.clearcoat?"#define USE_CLEARCOAT":"",J.clearcoatMap?"#define USE_CLEARCOATMAP":"",J.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",J.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",J.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",J.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",J.dispersion?"#define USE_DISPERSION":"",J.retroreflection?"#define USE_RETROREFLECTION":"",J.iridescence?"#define USE_IRIDESCENCE":"",J.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",J.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",J.specularMap?"#define USE_SPECULARMAP":"",J.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",J.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",J.roughnessMap?"#define USE_ROUGHNESSMAP":"",J.metalnessMap?"#define USE_METALNESSMAP":"",J.alphaMap?"#define USE_ALPHAMAP":"",J.alphaTest?"#define USE_ALPHATEST":"",J.alphaHash?"#define USE_ALPHAHASH":"",J.sheen?"#define USE_SHEEN":"",J.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",J.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",J.transmission?"#define USE_TRANSMISSION":"",J.transmissionMap?"#define USE_TRANSMISSIONMAP":"",J.thicknessMap?"#define USE_THICKNESSMAP":"",J.vertexTangents&&J.flatShading===!1?"#define USE_TANGENT":"",J.vertexColors||J.instancingColor?"#define USE_COLOR":"",J.vertexAlphas||J.batchingColor?"#define USE_COLOR_ALPHA":"",J.vertexUv1s?"#define USE_UV1":"",J.vertexUv2s?"#define USE_UV2":"",J.vertexUv3s?"#define USE_UV3":"",J.pointsUvs?"#define USE_POINTS_UV":"",J.gradientMap?"#define USE_GRADIENTMAP":"",J.flatShading?"#define FLAT_SHADED":"",J.doubleSided?"#define DOUBLE_SIDED":"",J.flipSided?"#define FLIP_SIDED":"",J.shadowMapEnabled?"#define USE_SHADOWMAP":"",J.shadowMapEnabled?"#define "+U:"",J.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",J.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",J.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",J.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",J.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",J.toneMapping!==D9?"#define TONE_MAPPING":"",J.toneMapping!==D9?q6.tonemapping_pars_fragment:"",J.toneMapping!==D9?lG("toneMapping",J.toneMapping):"",J.dithering?"#define DITHERING":"",J.opaque?"#define OPAQUE":"",q6.colorspace_pars_fragment,uG("linearToOutputTexel",J.outputColorSpace),cG(),J.useDepthPacking?"#define DEPTH_PACKING "+J.depthPacking:"",`
`].filter(L$).join(`
`);if(W=T5(W),W=SU(W,J),W=jU(W,J),Y=T5(Y),Y=SU(Y,J),Y=jU(Y,J),W=vU(W),Y=vU(Y),J.isRawShaderMaterial!==!0)D=`#version 300 es
`,L=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,z=["#define varying in",J.glslVersion===oK?"":"layout(location = 0) out highp vec4 pc_fragColor;",J.glslVersion===oK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+z;let M=D+L+W,P=D+z+Y,C=_U(K,K.VERTEX_SHADER,M),_=_U(K,K.FRAGMENT_SHADER,P);if(K.attachShader(V,C),K.attachShader(V,_),J.index0AttributeName!==void 0)K.bindAttribLocation(V,0,J.index0AttributeName);else if(J.hasPositionAttribute===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function I(g){if(Q.debug.checkShaderErrors){let w=K.getProgramInfoLog(V)||"",f=K.getShaderInfoLog(C)||"",j=K.getShaderInfoLog(_)||"",y=w.trim(),p=f.trim(),u=j.trim(),h=!0,i=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(h=!1,typeof Q.debug.onShaderError==="function")Q.debug.onShaderError(K,V,C,_);else{let m=TU(K,C,"vertex"),n=TU(K,_,"fragment");i0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+y+`
`+m+`
`+n)}else if(y!=="")a0("WebGLProgram: Program Info Log:",y);else if(p===""||u==="")i=!1;if(i)g.diagnostics={runnable:h,programLog:y,vertexShader:{log:p,prefix:L},fragmentShader:{log:u,prefix:z}}}K.deleteShader(C),K.deleteShader(_),k=new O$(K,V),B=iG(K,V)}let k;this.getUniforms=function(){if(k===void 0)I(this);return k};let B;this.getAttributes=function(){if(B===void 0)I(this);return B};let S=J.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=K.getProgramParameter(V,xG);return S},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=J.shaderType,this.name=J.shaderName,this.id=gG++,this.cacheKey=$,this.usedTimes=1,this.program=V,this.vertexShader=C,this.fragmentShader=_,this}var WV=0;class eU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(Q,$,J){let Z=this._getShaderCacheForMaterial(Q);if(Z.has($)===!1)Z.add($),$.usedTimes++;if(Z.has(J)===!1)Z.add(J),J.usedTimes++;return this}remove(Q){let $=this.materialCache.get(Q);for(let J of $)if(J.usedTimes--,J.usedTimes===0)this.shaderCache.delete(J.code);return this.materialCache.delete(Q),this}getVertexShaderStage(Q){return this._getShaderStage(Q.vertexShader)}getFragmentShaderStage(Q){return this._getShaderStage(Q.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(Q){let $=this.materialCache,J=$.get(Q);if(J===void 0)J=new Set,$.set(Q,J);return J}_getShaderStage(Q){let $=this.shaderCache,J=$.get(Q);if(J===void 0)J=new Q1(Q),$.set(Q,J);return J}}class Q1{constructor(Q){this.id=WV++,this.code=Q,this.usedTimes=0}}function UV(Q){return Q===_7||Q===OJ||Q===RJ}function YV(Q,$,J,Z,K,X){let W=new X$,Y=new eU,U=new Set,N=[],q=new Map,H=Z.logarithmicDepthBuffer,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function G(k){if(U.add(k),k===0)return"uv";return`uv${k}`}function V(k,B,S,g,w,f){let j=g.fog,y=w.geometry,p=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?g.environment:null,u=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,h=$.get(k.envMap||p,u),i=F[k.type],m=Z.precision;if(k.precision!==null){if(m=Z.getMaxPrecision(k.precision),m!==k.precision)a0("WebGLProgram.getParameters:",k.precision,"not supported, using",m,"instead.")}let n=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,F0=n!==void 0?n.length:0,q0=0;if(y.morphAttributes.position!==void 0)q0=1;if(y.morphAttributes.normal!==void 0)q0=2;if(y.morphAttributes.color!==void 0)q0=3;let s,J0,w0,f0;if(i){let P0=O9[i];s=P0.vertexShader,J0=P0.fragmentShader}else{s=k.vertexShader,J0=k.fragmentShader;let P0=Y.getVertexShaderStage(k),H6=Y.getFragmentShaderStage(k);Y.update(k,P0,H6),w0=P0.id,f0=H6.id}let l0=Q.getRenderTarget(),A0=Q.state.buffers.depth.getReversed(),B6=w.isInstancedMesh===!0,N6=w.isBatchedMesh===!0,o0=!!k.map,O6=!!k.matcap,K0=!!h,G0=K0&&h.isPMREMTexture===!0,z0=!!k.aoMap,T0=!!k.lightMap,S0=!!k.bumpMap&&k.wireframe===!1,c0=!!k.normalMap,u0=!!k.displacementMap,G6=!!k.emissiveMap,F6=!!k.metalnessMap,C6=!!k.roughnessMap,x=k.anisotropy>0,e6=k.clearcoat>0,W6=k.diffuseRoughness>0,s6=k.dispersion>0,L0=k.retroreflectivity>0,T6=k.iridescence>0,r0=k.sheen>0,J6=k.transmission>0,Q8=x&&!!k.anisotropyMap,T=e6&&!!k.clearcoatMap,O=e6&&!!k.clearcoatNormalMap,d=e6&&!!k.clearcoatRoughnessMap,U0=W6&&!!k.diffuseRoughnessMap,$0=T6&&!!k.iridescenceMap,V0=T6&&!!k.iridescenceThicknessMap,O0=r0&&!!k.sheenColorMap,a=r0&&!!k.sheenRoughnessMap,e=!!k.specularMap,E0=!!k.specularColorMap,n0=!!k.specularIntensityMap,v=J6&&!!k.transmissionMap,t=J6&&!!k.thicknessMap,X0=!!k.gradientMap,H0=!!k.alphaMap,M0=k.alphaTest>0,I0=!!k.alphaHash,j0=!!k.extensions,k0=D9;if(k.toneMapped){if(l0===null||l0.isXRRenderTarget===!0)k0=Q.toneMapping}let Y6=G0?h.isCompressedCubeTexture?h.image[0].mipmaps:h.mipmaps:null,p0={shaderID:i,shaderType:k.type,shaderName:k.name,vertexShader:s,fragmentShader:J0,defines:k.defines,customVertexShaderID:w0,customFragmentShaderID:f0,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:m,batching:N6,batchingColor:N6&&w._colorsTexture!==null,instancing:B6,instancingColor:B6&&w.instanceColor!==null,instancingMorph:B6&&w.morphTexture!==null,outputColorSpace:l0===null?Q.outputColorSpace:l0.isXRRenderTarget===!0?l0.texture.colorSpace:E6.workingColorSpace,alphaToCoverage:!!k.alphaToCoverage,map:o0,matcap:O6,envMap:K0,envMapMode:K0&&h.mapping,envMapPMREM:G0,envMapMaxLod:G0?Y6.length-1:null,envMapSize:G0?Y6[0].width:null,aoMap:z0,lightMap:T0,bumpMap:S0,normalMap:c0,displacementMap:u0,emissiveMap:G6,normalMapObjectSpace:c0&&k.normalMapType===iW,normalMapTangentSpace:c0&&k.normalMapType===dK,packedNormalMap:c0&&k.normalMapType===dK&&UV(k.normalMap.format),metalnessMap:F6,roughnessMap:C6,anisotropy:x,anisotropyMap:Q8,clearcoat:e6,clearcoatMap:T,clearcoatNormalMap:O,clearcoatRoughnessMap:d,diffuseRoughness:W6,diffuseRoughnessMap:U0,dispersion:s6,retroreflection:L0,iridescence:T6,iridescenceMap:$0,iridescenceThicknessMap:V0,sheen:r0,sheenColorMap:O0,sheenRoughnessMap:a,specularMap:e,specularColorMap:E0,specularIntensityMap:n0,transmission:J6,transmissionMap:v,thicknessMap:t,gradientMap:X0,opaque:k.transparent===!1&&k.blending===rQ&&k.alphaToCoverage===!1,alphaMap:H0,alphaTest:M0,alphaHash:I0,combine:k.combine,mapUv:o0&&G(k.map.channel),aoMapUv:z0&&G(k.aoMap.channel),lightMapUv:T0&&G(k.lightMap.channel),bumpMapUv:S0&&G(k.bumpMap.channel),normalMapUv:c0&&G(k.normalMap.channel),displacementMapUv:u0&&G(k.displacementMap.channel),emissiveMapUv:G6&&G(k.emissiveMap.channel),metalnessMapUv:F6&&G(k.metalnessMap.channel),roughnessMapUv:C6&&G(k.roughnessMap.channel),anisotropyMapUv:Q8&&G(k.anisotropyMap.channel),clearcoatMapUv:T&&G(k.clearcoatMap.channel),clearcoatNormalMapUv:O&&G(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:d&&G(k.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U0&&G(k.diffuseRoughnessMap.channel),iridescenceMapUv:$0&&G(k.iridescenceMap.channel),iridescenceThicknessMapUv:V0&&G(k.iridescenceThicknessMap.channel),sheenColorMapUv:O0&&G(k.sheenColorMap.channel),sheenRoughnessMapUv:a&&G(k.sheenRoughnessMap.channel),specularMapUv:e&&G(k.specularMap.channel),specularColorMapUv:E0&&G(k.specularColorMap.channel),specularIntensityMapUv:n0&&G(k.specularIntensityMap.channel),transmissionMapUv:v&&G(k.transmissionMap.channel),thicknessMapUv:t&&G(k.thicknessMap.channel),alphaMapUv:H0&&G(k.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(c0||x),vertexNormals:!!y.attributes.normal,vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!y.attributes.uv&&(o0||H0),fog:!!j,useFog:k.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:k.wireframe===!1&&(k.flatShading===!0||y.attributes.normal===void 0&&c0===!1&&(k.isMeshLambertMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isMeshPhysicalMaterial)),sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:H,reversedDepthBuffer:A0,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:F0,morphTextureStride:q0,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:f.filter((P0)=>P0.texture!==null).length,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:k.dithering,shadowMapEnabled:Q.shadowMap.enabled&&S.length>0,shadowMapType:Q.shadowMap.type,toneMapping:k0,decodeVideoTexture:o0&&k.map.isVideoTexture===!0&&E6.getTransfer(k.map.colorSpace)===v6,decodeVideoTextureEmissive:G6&&k.emissiveMap.isVideoTexture===!0&&E6.getTransfer(k.emissiveMap.colorSpace)===v6,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===N8,flipSided:k.side===L8,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:j0&&k.extensions.clipCullDistance===!0&&J.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j0&&k.extensions.multiDraw===!0||N6)&&J.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:J.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return p0.vertexUv1s=U.has(1),p0.vertexUv2s=U.has(2),p0.vertexUv3s=U.has(3),U.clear(),p0}function L(k){let B=[];if(k.shaderID)B.push(k.shaderID);else B.push(k.customVertexShaderID),B.push(k.customFragmentShaderID);if(k.defines!==void 0)for(let S in k.defines)B.push(S),B.push(k.defines[S]);if(k.isRawShaderMaterial===!1)z(B,k),D(B,k);return B.push(k.customProgramCacheKey),B.join()}function z(k,B){k.push(B.precision),k.push(B.outputColorSpace),k.push(B.envMapMode),k.push(B.envMapPMREM),k.push(B.envMapMaxLod),k.push(B.envMapSize),k.push(B.mapUv),k.push(B.alphaMapUv),k.push(B.lightMapUv),k.push(B.aoMapUv),k.push(B.bumpMapUv),k.push(B.normalMapUv),k.push(B.displacementMapUv),k.push(B.emissiveMapUv),k.push(B.metalnessMapUv),k.push(B.roughnessMapUv),k.push(B.anisotropyMapUv),k.push(B.clearcoatMapUv),k.push(B.clearcoatNormalMapUv),k.push(B.clearcoatRoughnessMapUv),k.push(B.diffuseRoughnessMapUv),k.push(B.iridescenceMapUv),k.push(B.iridescenceThicknessMapUv),k.push(B.sheenColorMapUv),k.push(B.sheenRoughnessMapUv),k.push(B.specularMapUv),k.push(B.specularColorMapUv),k.push(B.specularIntensityMapUv),k.push(B.transmissionMapUv),k.push(B.thicknessMapUv),k.push(B.combine),k.push(B.fogExp2),k.push(B.sizeAttenuation),k.push(B.morphTargetsCount),k.push(B.numSunLights),k.push(B.numDirLights),k.push(B.numPointLights),k.push(B.numSpotLights),k.push(B.numSpotLightMaps),k.push(B.numHemiLights),k.push(B.numRectAreaLights),k.push(B.numSunLightShadows),k.push(B.numDirLightShadows),k.push(B.numPointLightShadows),k.push(B.numSpotLightShadows),k.push(B.numSpotLightShadowsWithMaps),k.push(B.numLightProbeGrids),k.push(B.shadowMapType),k.push(B.toneMapping),k.push(B.numClippingPlanes),k.push(B.numClipIntersection),k.push(B.depthPacking)}function D(k,B){if(W.disableAll(),B.instancing)W.enable(0);if(B.instancingColor)W.enable(1);if(B.instancingMorph)W.enable(2);if(B.matcap)W.enable(3);if(B.envMap)W.enable(4);if(B.normalMapObjectSpace)W.enable(5);if(B.normalMapTangentSpace)W.enable(6);if(B.clearcoat)W.enable(7);if(B.iridescence)W.enable(8);if(B.alphaTest)W.enable(9);if(B.vertexColors)W.enable(10);if(B.vertexAlphas)W.enable(11);if(B.vertexUv1s)W.enable(12);if(B.vertexUv2s)W.enable(13);if(B.vertexUv3s)W.enable(14);if(B.vertexTangents)W.enable(15);if(B.anisotropy)W.enable(16);if(B.alphaHash)W.enable(17);if(B.batching)W.enable(18);if(B.dispersion)W.enable(19);if(B.retroreflection)W.enable(24);if(B.diffuseRoughness)W.enable(25);if(B.batchingColor)W.enable(20);if(B.gradientMap)W.enable(21);if(B.packedNormalMap)W.enable(22);if(B.vertexNormals)W.enable(23);if(k.push(W.mask),W.disableAll(),B.fog)W.enable(0);if(B.useFog)W.enable(1);if(B.flatShading)W.enable(2);if(B.logarithmicDepthBuffer)W.enable(3);if(B.reversedDepthBuffer)W.enable(4);if(B.skinning)W.enable(5);if(B.morphTargets)W.enable(6);if(B.morphNormals)W.enable(7);if(B.morphColors)W.enable(8);if(B.premultipliedAlpha)W.enable(9);if(B.shadowMapEnabled)W.enable(10);if(B.doubleSided)W.enable(11);if(B.flipSided)W.enable(12);if(B.useDepthPacking)W.enable(13);if(B.dithering)W.enable(14);if(B.transmission)W.enable(15);if(B.sheen)W.enable(16);if(B.opaque)W.enable(17);if(B.pointsUvs)W.enable(18);if(B.decodeVideoTexture)W.enable(19);if(B.decodeVideoTextureEmissive)W.enable(20);if(B.alphaToCoverage)W.enable(21);if(B.numLightProbeGrids>0)W.enable(22);if(B.hasPositionAttribute)W.enable(23);k.push(W.mask)}function M(k){let B=F[k.type],S;if(B){let g=O9[B];S=FU.clone(g.uniforms)}else S=k.uniforms;return S}function P(k,B){let S=q.get(B);if(S!==void 0)++S.usedTimes;else S=new XV(Q,B,k,K),N.push(S),q.set(B,S);return S}function C(k){if(--k.usedTimes===0){let B=N.indexOf(k);N[B]=N[N.length-1],N.pop(),q.delete(k.cacheKey),k.destroy()}}function _(k){Y.remove(k)}function I(){Y.dispose()}return{getParameters:V,getProgramCacheKey:L,getUniforms:M,acquireProgram:P,releaseProgram:C,releaseShaderCache:_,programs:N,dispose:I}}function NV(){let Q=new WeakMap;function $(W){return Q.has(W)}function J(W){let Y=Q.get(W);if(Y===void 0)Y={},Q.set(W,Y);return Y}function Z(W){Q.delete(W)}function K(W,Y,U){Q.get(W)[Y]=U}function X(){Q=new WeakMap}return{has:$,get:J,remove:Z,update:K,dispose:X}}function qV(Q,$){if(Q.groupOrder!==$.groupOrder)return Q.groupOrder-$.groupOrder;else if(Q.renderOrder!==$.renderOrder)return Q.renderOrder-$.renderOrder;else if(Q.material.id!==$.material.id)return Q.material.id-$.material.id;else if(Q.materialVariant!==$.materialVariant)return Q.materialVariant-$.materialVariant;else if(Q.z!==$.z)return Q.z-$.z;else return Q.id-$.id}function fU(Q,$){if(Q.groupOrder!==$.groupOrder)return Q.groupOrder-$.groupOrder;else if(Q.renderOrder!==$.renderOrder)return Q.renderOrder-$.renderOrder;else if(Q.z!==$.z)return $.z-Q.z;else return Q.id-$.id}function hU(){let Q=[],$=0,J=[],Z=[],K=[];function X(){$=0,J.length=0,Z.length=0,K.length=0}function W(F){let G=0;if(F.isInstancedMesh)G+=2;if(F.isSkinnedMesh)G+=1;return G}function Y(F,G,V,L,z,D){let M=Q[$];if(M===void 0)M={id:F.id,object:F,geometry:G,material:V,materialVariant:W(F),groupOrder:L,renderOrder:F.renderOrder,z,group:D},Q[$]=M;else M.id=F.id,M.object=F,M.geometry=G,M.material=V,M.materialVariant=W(F),M.groupOrder=L,M.renderOrder=F.renderOrder,M.z=z,M.group=D;return $++,M}function U(F,G,V,L,z,D,M){if(M.reversedDepth===!0)z=-z;let P=Y(F,G,V,L,z,D);if(V.transmission>0)Z.push(P);else if(V.transparent===!0)K.push(P);else J.push(P)}function N(F,G,V,L,z,D){let M=Y(F,G,V,L,z,D);if(V.transmission>0)Z.unshift(M);else if(V.transparent===!0)K.unshift(M);else J.unshift(M)}function q(F,G){if(J.length>1)J.sort(F||qV);if(Z.length>1)Z.sort(G||fU);if(K.length>1)K.sort(G||fU)}function H(){for(let F=$,G=Q.length;F<G;F++){let V=Q[F];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:J,transmissive:Z,transparent:K,init:X,push:U,unshift:N,finish:H,sort:q}}function FV(){let Q=new WeakMap;function $(Z,K){let X=Q.get(Z),W;if(X===void 0)W=new hU,Q.set(Z,[W]);else if(K>=X.length)W=new hU,X.push(W);else W=X[K];return W}function J(){Q=new WeakMap}return{get:$,dispose:J}}function HV(){let Q={};return{get:function($){if(Q[$.id]!==void 0)return Q[$.id];let J;switch($.type){case"SunLight":case"DirectionalLight":J={direction:new A,color:new Z6};break;case"SpotLight":J={position:new A,direction:new A,color:new Z6,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":J={position:new A,color:new Z6,distance:0,decay:0};break;case"HemisphereLight":J={direction:new A,skyColor:new Z6,groundColor:new Z6};break;case"RectAreaLight":J={color:new Z6,position:new A,halfWidth:new A,halfHeight:new A};break}return Q[$.id]=J,J}}}function GV(){let Q={};return{get:function($){if(Q[$.id]!==void 0)return Q[$.id];let J;switch($.type){case"SunLight":case"DirectionalLight":J={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case"SpotLight":J={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case"PointLight":J={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r,shadowCameraNear:1,shadowCameraFar:1000};break}return Q[$.id]=J,J}}}var VV=0;function DV(Q,$){return($.castShadow?2:0)-(Q.castShadow?2:0)+($.map?1:0)-(Q.map?1:0)}function zV(Q){let $=new HV,J=GV(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new A,X=new M6,W=new M6;function Y(N){let q=0,H=0,F=0,G=0,V=0,L=0,z=0,D=0,M=0,P=0,C=0,_=0,I=0,k=0,B=0,S=0;N.sort(DV);for(let w=0,f=N.length;w<f;w++){let j=N[w],y=j.color,p=j.intensity,u=j.distance,h=null;if(j.shadow&&j.shadow.map)if(j.shadow.map.texture.format===_7)h=j.shadow.map.texture;else h=j.shadow.map.depthTexture||j.shadow.map.texture;if(j.isAmbientLight)q+=y.r*p,H+=y.g*p,F+=y.b*p;else if(j.isSunLight){let i=$.get(j);if(i.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let m=j.shadow,n=J.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize.copy(m.mapSize).multiply(m.getFrameExtents()),Z.sunShadow[V]=n,Z.sunShadowMap[V]=h;let F0=m.getViewportCount();for(let q0=0;q0<F0;q0++)Z.sunShadowMatrix[L+q0]=m.getMatrix(q0),Z.sunShadowCascade[L+q0]=m._cascadeData[q0];L+=F0,V++}Z.sun[G]=i,G++}else if(j.isDirectionalLight){let i=$.get(j);if(i.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let m=j.shadow,n=J.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,Z.directionalShadow[z]=n,Z.directionalShadowMap[z]=h,Z.directionalShadowMatrix[z]=j.shadow.matrix,_++}Z.directional[z]=i,z++}else if(j.isSpotLight){let i=$.get(j);i.position.setFromMatrixPosition(j.matrixWorld),i.color.copy(y).multiplyScalar(p),i.distance=u,i.coneCos=Math.cos(j.angle),i.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),i.decay=j.decay,Z.spot[M]=i;let m=j.shadow;if(j.map){if(Z.spotLightMap[B]=j.map,B++,m.updateMatrices(j),j.castShadow)S++}if(Z.spotLightMatrix[M]=m.matrix,j.castShadow){let n=J.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,Z.spotShadow[M]=n,Z.spotShadowMap[M]=h,k++}M++}else if(j.isRectAreaLight){let i=$.get(j);i.color.copy(y).multiplyScalar(p),i.halfWidth.set(j.width*0.5,0,0),i.halfHeight.set(0,j.height*0.5,0),Z.rectArea[P]=i,P++}else if(j.isPointLight){let i=$.get(j);if(i.color.copy(j.color).multiplyScalar(j.intensity),i.distance=j.distance,i.decay=j.decay,j.castShadow){let m=j.shadow,n=J.get(j);n.shadowIntensity=m.intensity,n.shadowBias=m.bias,n.shadowNormalBias=m.normalBias,n.shadowRadius=m.radius,n.shadowMapSize=m.mapSize,n.shadowCameraNear=m.camera.near,n.shadowCameraFar=m.camera.far,Z.pointShadow[D]=n,Z.pointShadowMap[D]=h,Z.pointShadowMatrix[D]=j.shadow.matrix,I++}Z.point[D]=i,D++}else if(j.isHemisphereLight){let i=$.get(j);i.skyColor.copy(j.color).multiplyScalar(p),i.groundColor.copy(j.groundColor).multiplyScalar(p),Z.hemi[C]=i,C++}}if(P>0)if(Q.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=C0.LTC_FLOAT_1,Z.rectAreaLTC2=C0.LTC_FLOAT_2;else Z.rectAreaLTC1=C0.LTC_HALF_1,Z.rectAreaLTC2=C0.LTC_HALF_2;Z.ambient[0]=q,Z.ambient[1]=H,Z.ambient[2]=F;let g=Z.hash;if(g.sunLength!==G||g.directionalLength!==z||g.pointLength!==D||g.spotLength!==M||g.rectAreaLength!==P||g.hemiLength!==C||g.numSunShadows!==V||g.numDirectionalShadows!==_||g.numPointShadows!==I||g.numSpotShadows!==k||g.numSpotMaps!==B)Z.sun.length=G,Z.directional.length=z,Z.spot.length=M,Z.rectArea.length=P,Z.point.length=D,Z.hemi.length=C,Z.sunShadow.length=V,Z.sunShadowMap.length=V,Z.sunShadowMatrix.length=L,Z.sunShadowCascade.length=L,Z.directionalShadow.length=_,Z.directionalShadowMap.length=_,Z.directionalShadowMatrix.length=_,Z.pointShadow.length=I,Z.pointShadowMap.length=I,Z.pointShadowMatrix.length=I,Z.spotShadow.length=k,Z.spotShadowMap.length=k,Z.spotLightMatrix.length=k+B-S,Z.spotLightMap.length=B,Z.numSpotLightShadowsWithMaps=S,g.sunLength=G,g.directionalLength=z,g.pointLength=D,g.spotLength=M,g.rectAreaLength=P,g.hemiLength=C,g.numSunShadows=V,g.numDirectionalShadows=_,g.numPointShadows=I,g.numSpotShadows=k,g.numSpotMaps=B,Z.version=VV++}function U(N,q){let H=0,F=0,G=0,V=0,L=0,z=0,D=q.matrixWorldInverse;for(let M=0,P=N.length;M<P;M++){let C=N[M];if(C.isSunLight){let _=Z.sun[H];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(D),H++}else if(C.isDirectionalLight){let _=Z.directional[F];_.direction.setFromMatrixPosition(C.matrixWorld),K.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(K),_.direction.transformDirection(D),F++}else if(C.isSpotLight){let _=Z.spot[V];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(D),_.direction.setFromMatrixPosition(C.matrixWorld),K.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(K),_.direction.transformDirection(D),V++}else if(C.isRectAreaLight){let _=Z.rectArea[L];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(D),W.identity(),X.copy(C.matrixWorld),X.premultiply(D),W.extractRotation(X),_.halfWidth.set(C.width*0.5,0,0),_.halfHeight.set(0,C.height*0.5,0),_.halfWidth.applyMatrix4(W),_.halfHeight.applyMatrix4(W),L++}else if(C.isPointLight){let _=Z.point[G];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(D),G++}else if(C.isHemisphereLight){let _=Z.hemi[z];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(D),z++}}}return{setup:Y,setupView:U,state:Z}}function bU(Q){let $=new zV(Q),J=[],Z=[],K=[];function X(H){q.camera=H,J.length=0,Z.length=0,K.length=0}function W(H){if(H.isLightProbeGrid)K.push(H);else J.push(H)}function Y(H){Z.push(H)}function U(){$.setup(J),K.sort((H,F)=>H.priority-F.priority||H.id-F.id)}function N(H){$.setupView(J,H)}let q={lightsArray:J,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:$,transmissionRenderTarget:{},textureUnits:0};return{init:X,state:q,setupLights:U,setupLightsView:N,pushLight:W,pushShadow:Y}}function kV(Q){let $=new WeakMap;function J(K,X=0){let W=$.get(K),Y;if(W===void 0)Y=new bU(Q),$.set(K,[Y]);else if(X>=W.length)Y=new bU(Q),W.push(Y);else Y=W[X];return Y}function Z(){$=new WeakMap}return{get:J,dispose:Z}}var EV=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LV=`uniform sampler2D shadow_pass;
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
}`,OV=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],RV=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],xU=new M6,E$=new A,A5=new A;function BV(Q,$,J){let Z=new R7,K=new r,X=new r,W=new b6,Y=new H5,U=new G5,N={},q=J.maxTextureSize,H={[HQ]:L8,[L8]:HQ,[N8]:N8},F=new g9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new r},radius:{value:4}},vertexShader:EV,fragmentShader:LV}),G=F.clone();G.defines.HORIZONTAL_PASS=1;let V=new c6;V.setAttribute("position",new W8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new N0(V,F),z=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=M7;let D=this.type;this.render=function(I,k,B){if(z.enabled===!1)return;if(z.autoUpdate===!1&&z.needsUpdate===!1)return;if(I.length===0)return;if(this.type===YW)a0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=M7;let S=Q.getRenderTarget(),g=Q.getActiveCubeFace(),w=Q.getActiveMipmapLevel(),f=Q.state;if(f.setBlending(P7),f.buffers.depth.getReversed()===!0)f.buffers.color.setClear(0,0,0,0);else f.buffers.color.setClear(1,1,1,1);f.buffers.depth.setTest(!0),f.setScissorTest(!1);let j=D!==this.type;if(j)k.traverse(function(y){if(y.material)if(Array.isArray(y.material))y.material.forEach((p)=>p.needsUpdate=!0);else y.material.needsUpdate=!0});for(let y=0,p=I.length;y<p;y++){let u=I[y],h=u.shadow;if(h===void 0){a0("WebGLShadowMap:",u,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;K.copy(h.mapSize);let i=h.getFrameExtents();if(K.multiply(i),X.copy(h.mapSize),K.x>q||K.y>q){if(K.x>q)X.x=Math.floor(q/i.x),K.x=X.x*i.x,h.mapSize.x=X.x;if(K.y>q)X.y=Math.floor(q/i.y),K.y=X.y*i.y,h.mapSize.y=X.y}let m=Q.state.buffers.depth.getReversed();if(h.camera._reversedDepth=m,h.map===null||j===!0){if(h.map!==null){if(h.map.depthTexture!==null)h.map.depthTexture.dispose(),h.map.depthTexture=null;h.map.dispose()}if(this.type===FQ){if(u.isPointLight){a0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}h.map=new l8(K.x,K.y,{format:_7,type:z9,minFilter:p8,magFilter:p8,generateMipmaps:!1}),h.map.texture.name=u.name+".shadowMap",h.map.depthTexture=new K7(K.x,K.y,m8),h.map.depthTexture.name=u.name+".shadowMapDepth",h.map.depthTexture.format=I7,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=y8,h.map.depthTexture.magFilter=y8}else{if(u.isPointLight)h.map=new oJ(K.x),h.map.depthTexture=new SJ(K.x,Q7);else h.map=new l8(K.x,K.y),h.map.depthTexture=new K7(K.x,K.y,Q7);if(h.map.depthTexture.name=u.name+".shadowMap",h.map.depthTexture.format=I7,this.type===M7)h.map.depthTexture.compareFunction=m?sK:nK,h.map.depthTexture.minFilter=p8,h.map.depthTexture.magFilter=p8;else h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=y8,h.map.depthTexture.magFilter=y8}h.camera.updateProjectionMatrix()}if(h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==K.x||h.map.height!==K.y))h.map.setSize(K.x,K.y);let n=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();if(u.isPointLight!==!0)h.updateMatrices(u,B);let F0=(h.camera.layers.mask&4294967294)!==0?h.camera.layers:B.layers;for(let q0=0;q0<n;q0++){let s=h.getCamera(q0);if(u.isPointLight){let{camera:J0,matrix:w0}=h,f0=u.distance||J0.far;if(f0!==J0.far)J0.far=f0,J0.updateProjectionMatrix();E$.setFromMatrixPosition(u.matrixWorld),J0.position.copy(E$),A5.copy(J0.position),A5.add(OV[q0]),J0.up.copy(RV[q0]),J0.lookAt(A5),J0.updateMatrixWorld(),w0.makeTranslation(-E$.x,-E$.y,-E$.z),xU.multiplyMatrices(J0.projectionMatrix,J0.matrixWorldInverse),h._frustum.setFromProjectionMatrix(xU,J0.coordinateSystem,J0.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)Q.setRenderTarget(h.map,q0),Q.clear();else{if(q0===0)Q.setRenderTarget(h.map),Q.clear();let J0=h.getViewport(q0);W.set(X.x*J0.x,X.y*J0.y,X.x*J0.z,X.y*J0.w),f.viewport(W)}Z=h.getFrustum(q0),C(k,B,s,u,F0,this.type)}if(h.isPointLightShadow!==!0&&this.type===FQ)M(h,B);h.needsUpdate=!1}D=this.type,z.needsUpdate=!1,Q.setRenderTarget(S,g,w)};function M(I,k){let B=$.update(L);if(F.defines.VSM_SAMPLES!==I.blurSamples)F.defines.VSM_SAMPLES=I.blurSamples,G.defines.VSM_SAMPLES=I.blurSamples,F.needsUpdate=!0,G.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new l8(K.x,K.y,{format:_7,type:z9});else if(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)I.mapPass.setSize(I.map.width,I.map.height);F.uniforms.shadow_pass.value=I.map.depthTexture,F.uniforms.resolution.value.set(I.map.width,I.map.height),F.uniforms.radius.value=I.radius,Q.setRenderTarget(I.mapPass),Q.clear(),Q.renderBufferDirect(k,null,B,F,L,null),G.uniforms.shadow_pass.value=I.mapPass.texture,G.uniforms.resolution.value.set(I.map.width,I.map.height),G.uniforms.radius.value=I.radius,Q.setRenderTarget(I.map),Q.clear(),Q.renderBufferDirect(k,null,B,G,L,null)}function P(I,k,B,S){let g=null,w=B.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(w!==void 0)g=w;else if(g=B.isPointLight===!0?U:Y,Q.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let f=g.uuid,j=k.uuid,y=N[f];if(y===void 0)y={},N[f]=y;let p=y[j];if(p===void 0)p=g.clone(),y[j]=p,k.addEventListener("dispose",_);g=p}if(g.visible=k.visible,g.wireframe=k.wireframe,S===FQ)g.side=k.shadowSide!==null?k.shadowSide:k.side;else g.side=k.shadowSide!==null?k.shadowSide:H[k.side];if(g.alphaMap=k.alphaMap,g.alphaTest=k.alphaToCoverage===!0?0.5:k.alphaTest,g.map=k.map,g.clipShadows=k.clipShadows,g.clippingPlanes=k.clippingPlanes,g.clipIntersection=k.clipIntersection,g.displacementMap=k.displacementMap,g.displacementScale=k.displacementScale,g.displacementBias=k.displacementBias,g.wireframeLinewidth=k.wireframeLinewidth,g.linewidth=k.linewidth,B.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let f=Q.properties.get(g);f.light=B}return g}function C(I,k,B,S,g,w){if(I.visible===!1)return;if(I.layers.test(g)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&w===FQ)&&(!I.frustumCulled||I.intersectsFrustum(Z))){I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld);let y=$.update(I),p=I.material;if(Array.isArray(p)){let u=y.groups;for(let h=0,i=u.length;h<i;h++){let m=u[h],n=p[m.materialIndex];if(n&&n.visible){let F0=P(I,n,S,w);I.onBeforeShadow(Q,I,k,B,y,F0,m),Q.renderBufferDirect(B,null,y,F0,I,m),I.onAfterShadow(Q,I,k,B,y,F0,m)}}}else if(p.visible){let u=P(I,p,S,w);I.onBeforeShadow(Q,I,k,B,y,u,null),Q.renderBufferDirect(B,null,y,u,I,null),I.onAfterShadow(Q,I,k,B,y,u,null)}}}let j=I.children;for(let y=0,p=j.length;y<p;y++)C(j[y],k,B,S,g,w)}function _(I){I.target.removeEventListener("dispose",_);for(let B in N){let S=N[B],g=I.target.uuid;if(g in S)S[g].dispose(),delete S[g]}}}function MV(Q,$){function J(){let v=!1,t=new b6,X0=null,H0=new b6(0,0,0,0);return{setMask:function(M0){if(X0!==M0&&!v)Q.colorMask(M0,M0,M0,M0),X0=M0},setLocked:function(M0){v=M0},setClear:function(M0,I0,j0,k0,Y6){if(Y6===!0)M0*=k0,I0*=k0,j0*=k0;if(t.set(M0,I0,j0,k0),H0.equals(t)===!1)Q.clearColor(M0,I0,j0,k0),H0.copy(t)},reset:function(){v=!1,X0=null,H0.set(-1,0,0,0)}}}function Z(){let v=!1,t=!1,X0=null,H0=null,M0=null;return{setReversed:function(I0){if(t!==I0){let j0=$.get("EXT_clip_control");if(I0)j0.clipControlEXT(j0.LOWER_LEFT_EXT,j0.ZERO_TO_ONE_EXT);else j0.clipControlEXT(j0.LOWER_LEFT_EXT,j0.NEGATIVE_ONE_TO_ONE_EXT);t=I0;let k0=M0;M0=null,this.setClear(k0)}},getReversed:function(){return t},setTest:function(I0){if(I0)A0(Q.DEPTH_TEST);else B6(Q.DEPTH_TEST)},setMask:function(I0){if(X0!==I0&&!v)Q.depthMask(I0),X0=I0},setFunc:function(I0){if(t)I0=ZU[I0];if(H0!==I0){switch(I0){case AW:Q.depthFunc(Q.NEVER);break;case TW:Q.depthFunc(Q.ALWAYS);break;case SW:Q.depthFunc(Q.LESS);break;case eZ:Q.depthFunc(Q.LEQUAL);break;case jW:Q.depthFunc(Q.EQUAL);break;case vW:Q.depthFunc(Q.GEQUAL);break;case yW:Q.depthFunc(Q.GREATER);break;case fW:Q.depthFunc(Q.NOTEQUAL);break;default:Q.depthFunc(Q.LEQUAL)}H0=I0}},setLocked:function(I0){v=I0},setClear:function(I0){if(M0!==I0){if(M0=I0,t)I0=1-I0;Q.clearDepth(I0)}},reset:function(){v=!1,X0=null,H0=null,M0=null,t=!1}}}function K(){let v=!1,t=null,X0=null,H0=null,M0=null,I0=null,j0=null,k0=null,Y6=null;return{setTest:function(p0){if(!v)if(p0)A0(Q.STENCIL_TEST);else B6(Q.STENCIL_TEST)},setMask:function(p0){if(t!==p0&&!v)Q.stencilMask(p0),t=p0},setFunc:function(p0,P0,H6){if(X0!==p0||H0!==P0||M0!==H6)Q.stencilFunc(p0,P0,H6),X0=p0,H0=P0,M0=H6},setOp:function(p0,P0,H6){if(I0!==p0||j0!==P0||k0!==H6)Q.stencilOp(p0,P0,H6),I0=p0,j0=P0,k0=H6},setLocked:function(p0){v=p0},setClear:function(p0){if(Y6!==p0)Q.clearStencil(p0),Y6=p0},reset:function(){v=!1,t=null,X0=null,H0=null,M0=null,I0=null,j0=null,k0=null,Y6=null}}}let X=new J,W=new Z,Y=new K,U={},N=new WeakMap,q={},H={},F={},G=new WeakMap,V=[],L=null,z=!1,D=null,M=null,P=null,C=null,_=null,I=null,k=null,B=new Z6(0,0,0),S=0,g=!1,w=null,f=null,j=null,y=null,p=null,u=Q.getParameter(Q.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,i=0,m=Q.getParameter(Q.VERSION);if(m.indexOf("WebGL")!==-1)i=parseFloat(/^WebGL (\d)/.exec(m)[1]),h=i>=1;else if(m.indexOf("OpenGL ES")!==-1)i=parseFloat(/^OpenGL ES (\d)/.exec(m)[1]),h=i>=2;let n=null,F0={},q0=Q.getParameter(Q.SCISSOR_BOX),s=Q.getParameter(Q.VIEWPORT),J0=new b6().fromArray(q0),w0=new b6().fromArray(s);function f0(v,t,X0,H0){let M0=new Uint8Array(4),I0=Q.createTexture();Q.bindTexture(v,I0),Q.texParameteri(v,Q.TEXTURE_MIN_FILTER,Q.NEAREST),Q.texParameteri(v,Q.TEXTURE_MAG_FILTER,Q.NEAREST);for(let j0=0;j0<X0;j0++)if(v===Q.TEXTURE_3D||v===Q.TEXTURE_2D_ARRAY)Q.texImage3D(t,0,Q.RGBA,1,1,H0,0,Q.RGBA,Q.UNSIGNED_BYTE,M0);else Q.texImage2D(t+j0,0,Q.RGBA,1,1,0,Q.RGBA,Q.UNSIGNED_BYTE,M0);return I0}let l0={};l0[Q.TEXTURE_2D]=f0(Q.TEXTURE_2D,Q.TEXTURE_2D,1),l0[Q.TEXTURE_CUBE_MAP]=f0(Q.TEXTURE_CUBE_MAP,Q.TEXTURE_CUBE_MAP_POSITIVE_X,6),l0[Q.TEXTURE_2D_ARRAY]=f0(Q.TEXTURE_2D_ARRAY,Q.TEXTURE_2D_ARRAY,1,1),l0[Q.TEXTURE_3D]=f0(Q.TEXTURE_3D,Q.TEXTURE_3D,1,1),X.setClear(0,0,0,1),W.setClear(1),Y.setClear(0),A0(Q.DEPTH_TEST),W.setFunc(eZ),c0(!1),u0(aZ),A0(Q.CULL_FACE),T0(P7);function A0(v){if(q[v]!==!0)Q.enable(v),q[v]=!0}function B6(v){if(q[v]!==!1)Q.disable(v),q[v]=!1}function N6(v,t){if(v===Q.FRAMEBUFFER){if(F[Q.DRAW_FRAMEBUFFER]===t&&F[Q.READ_FRAMEBUFFER]===t)return!1;return Q.bindFramebuffer(Q.FRAMEBUFFER,t),F[Q.DRAW_FRAMEBUFFER]=t,F[Q.READ_FRAMEBUFFER]=t,!0}if(F[v]===t)return!1;return Q.bindFramebuffer(v,t),F[v]=t,!0}function o0(v){if(v===Q.FRAMEBUFFER)v=Q.DRAW_FRAMEBUFFER;return F[v]||null}function O6(v,t){let X0=V,H0=!1;if(v){if(X0=G.get(t),X0===void 0)X0=[],G.set(t,X0);let M0=v.textures;if(X0.length!==M0.length||X0[0]!==Q.COLOR_ATTACHMENT0){for(let I0=0,j0=M0.length;I0<j0;I0++)X0[I0]=Q.COLOR_ATTACHMENT0+I0;X0.length=M0.length,H0=!0}}else if(X0[0]!==Q.BACK)X0[0]=Q.BACK,H0=!0;if(H0)Q.drawBuffers(X0)}function K0(v){if(L!==v)return Q.useProgram(v),L=v,!0;return!1}let G0={[GQ]:Q.FUNC_ADD,[qW]:Q.FUNC_SUBTRACT,[FW]:Q.FUNC_REVERSE_SUBTRACT};G0[HW]=Q.MIN,G0[GW]=Q.MAX;let z0={[VW]:Q.ZERO,[DW]:Q.ONE,[zW]:Q.SRC_COLOR,[EW]:Q.SRC_ALPHA,[PW]:Q.SRC_ALPHA_SATURATE,[BW]:Q.DST_COLOR,[OW]:Q.DST_ALPHA,[kW]:Q.ONE_MINUS_SRC_COLOR,[LW]:Q.ONE_MINUS_SRC_ALPHA,[MW]:Q.ONE_MINUS_DST_COLOR,[RW]:Q.ONE_MINUS_DST_ALPHA,[CW]:Q.CONSTANT_COLOR,[wW]:Q.ONE_MINUS_CONSTANT_COLOR,[IW]:Q.CONSTANT_ALPHA,[_W]:Q.ONE_MINUS_CONSTANT_ALPHA};function T0(v,t,X0,H0,M0,I0,j0,k0,Y6,p0){if(v===P7){if(z===!0)B6(Q.BLEND),z=!1;return}if(z===!1)A0(Q.BLEND),z=!0;if(v!==NW){if(v!==D||p0!==g){if(M!==GQ||_!==GQ)Q.blendEquation(Q.FUNC_ADD),M=GQ,_=GQ;if(p0)switch(v){case rQ:Q.blendFuncSeparate(Q.ONE,Q.ONE_MINUS_SRC_ALPHA,Q.ONE,Q.ONE_MINUS_SRC_ALPHA);break;case v8:Q.blendFunc(Q.ONE,Q.ONE);break;case rZ:Q.blendFuncSeparate(Q.ZERO,Q.ONE_MINUS_SRC_COLOR,Q.ZERO,Q.ONE);break;case tZ:Q.blendFuncSeparate(Q.DST_COLOR,Q.ONE_MINUS_SRC_ALPHA,Q.ZERO,Q.ONE);break;default:i0("WebGLState: Invalid blending: ",v);break}else switch(v){case rQ:Q.blendFuncSeparate(Q.SRC_ALPHA,Q.ONE_MINUS_SRC_ALPHA,Q.ONE,Q.ONE_MINUS_SRC_ALPHA);break;case v8:Q.blendFuncSeparate(Q.SRC_ALPHA,Q.ONE,Q.ONE,Q.ONE);break;case rZ:i0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tZ:i0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:i0("WebGLState: Invalid blending: ",v);break}P=null,C=null,I=null,k=null,B.set(0,0,0),S=0,D=v,g=p0}return}if(M0=M0||t,I0=I0||X0,j0=j0||H0,t!==M||M0!==_)Q.blendEquationSeparate(G0[t],G0[M0]),M=t,_=M0;if(X0!==P||H0!==C||I0!==I||j0!==k)Q.blendFuncSeparate(z0[X0],z0[H0],z0[I0],z0[j0]),P=X0,C=H0,I=I0,k=j0;if(k0.equals(B)===!1||Y6!==S)Q.blendColor(k0.r,k0.g,k0.b,Y6),B.copy(k0),S=Y6;D=v,g=!1}function S0(v,t){v.side===N8?B6(Q.CULL_FACE):A0(Q.CULL_FACE);let X0=v.side===L8;if(t)X0=!X0;c0(X0),v.blending===rQ&&v.transparent===!1?T0(P7):T0(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),W.setFunc(v.depthFunc),W.setTest(v.depthTest),W.setMask(v.depthWrite),X.setMask(v.colorWrite);let H0=v.stencilWrite;if(Y.setTest(H0),H0)Y.setMask(v.stencilWriteMask),Y.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),Y.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);F6(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?A0(Q.SAMPLE_ALPHA_TO_COVERAGE):B6(Q.SAMPLE_ALPHA_TO_COVERAGE)}function c0(v){if(w!==v){if(v)Q.frontFace(Q.CW);else Q.frontFace(Q.CCW);w=v}}function u0(v){if(v!==WW){if(A0(Q.CULL_FACE),v!==f)if(v===aZ)Q.cullFace(Q.BACK);else if(v===UW)Q.cullFace(Q.FRONT);else Q.cullFace(Q.FRONT_AND_BACK)}else B6(Q.CULL_FACE);f=v}function G6(v){if(v!==j){if(h)Q.lineWidth(v);j=v}}function F6(v,t,X0){if(v){if(A0(Q.POLYGON_OFFSET_FILL),y!==t||p!==X0){if(y=t,p=X0,W.getReversed())t=-t,X0=-X0;Q.polygonOffset(t,X0)}}else B6(Q.POLYGON_OFFSET_FILL)}function C6(v){if(v)A0(Q.SCISSOR_TEST);else B6(Q.SCISSOR_TEST)}function x(v){if(v===void 0)v=Q.TEXTURE0+u-1;if(n!==v)Q.activeTexture(v),n=v}function e6(v,t,X0){if(X0===void 0)if(n===null)X0=Q.TEXTURE0+u-1;else X0=n;let H0=F0[X0];if(H0===void 0)H0={type:void 0,texture:void 0},F0[X0]=H0;if(H0.type!==v||H0.texture!==t){if(n!==X0)Q.activeTexture(X0),n=X0;Q.bindTexture(v,t||l0[v]),H0.type=v,H0.texture=t}}function W6(){let v=F0[n];if(v!==void 0&&v.type!==void 0)Q.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function s6(){try{Q.compressedTexImage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function L0(){try{Q.compressedTexImage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function T6(){try{Q.texSubImage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function r0(){try{Q.texSubImage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function J6(){try{Q.compressedTexSubImage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function Q8(){try{Q.compressedTexSubImage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function T(){try{Q.texStorage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function O(){try{Q.texStorage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function d(){try{Q.texImage2D(...arguments)}catch(v){i0("WebGLState:",v)}}function U0(){try{Q.texImage3D(...arguments)}catch(v){i0("WebGLState:",v)}}function $0(v){if(H[v]!==void 0)return H[v];else return Q.getParameter(v)}function V0(v,t){if(H[v]!==t)Q.pixelStorei(v,t),H[v]=t}function O0(v){if(J0.equals(v)===!1)Q.scissor(v.x,v.y,v.z,v.w),J0.copy(v)}function a(v){if(w0.equals(v)===!1)Q.viewport(v.x,v.y,v.z,v.w),w0.copy(v)}function e(v,t){let X0=N.get(t);if(X0===void 0)X0=new WeakMap,N.set(t,X0);let H0=X0.get(v);if(H0===void 0)H0=Q.getUniformBlockIndex(t,v.name),Q.uniformBlockBinding(t,H0,H0),X0.set(v,H0)}function E0(v,t,X0){let M0=N.get(t).get(v);if(U[M0]!==X0)Q.bindBufferBase(Q.UNIFORM_BUFFER,M0,X0),U[M0]=X0}function n0(){Q.disable(Q.BLEND),Q.disable(Q.CULL_FACE),Q.disable(Q.DEPTH_TEST),Q.disable(Q.POLYGON_OFFSET_FILL),Q.disable(Q.SCISSOR_TEST),Q.disable(Q.STENCIL_TEST),Q.disable(Q.SAMPLE_ALPHA_TO_COVERAGE),Q.blendEquation(Q.FUNC_ADD),Q.blendFunc(Q.ONE,Q.ZERO),Q.blendFuncSeparate(Q.ONE,Q.ZERO,Q.ONE,Q.ZERO),Q.blendColor(0,0,0,0),Q.colorMask(!0,!0,!0,!0),Q.clearColor(0,0,0,0),Q.depthMask(!0),Q.depthFunc(Q.LESS),W.setReversed(!1),Q.clearDepth(1),Q.stencilMask(4294967295),Q.stencilFunc(Q.ALWAYS,0,4294967295),Q.stencilOp(Q.KEEP,Q.KEEP,Q.KEEP),Q.clearStencil(0),Q.cullFace(Q.BACK),Q.frontFace(Q.CCW),Q.polygonOffset(0,0),Q.activeTexture(Q.TEXTURE0),Q.bindFramebuffer(Q.FRAMEBUFFER,null),Q.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null),Q.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Q.useProgram(null),Q.lineWidth(1),Q.scissor(0,0,Q.canvas.width,Q.canvas.height),Q.viewport(0,0,Q.canvas.width,Q.canvas.height),Q.pixelStorei(Q.PACK_ALIGNMENT,4),Q.pixelStorei(Q.UNPACK_ALIGNMENT,4),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,!1),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),Q.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q.BROWSER_DEFAULT_WEBGL),Q.pixelStorei(Q.PACK_ROW_LENGTH,0),Q.pixelStorei(Q.PACK_SKIP_PIXELS,0),Q.pixelStorei(Q.PACK_SKIP_ROWS,0),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,0),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,0),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,0),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,0),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,0),q={},H={},n=null,F0={},F={},U={},G=new WeakMap,V=[],L=null,z=!1,D=null,M=null,P=null,C=null,_=null,I=null,k=null,B=new Z6(0,0,0),S=0,g=!1,w=null,f=null,j=null,y=null,p=null,J0.set(0,0,Q.canvas.width,Q.canvas.height),w0.set(0,0,Q.canvas.width,Q.canvas.height),X.reset(),W.reset(),Y.reset()}return{buffers:{color:X,depth:W,stencil:Y},enable:A0,disable:B6,bindFramebuffer:N6,getBoundFramebuffer:o0,drawBuffers:O6,useProgram:K0,setBlending:T0,setMaterial:S0,setFlipSided:c0,setCullFace:u0,setLineWidth:G6,setPolygonOffset:F6,setScissorTest:C6,activeTexture:x,bindTexture:e6,unbindTexture:W6,compressedTexImage2D:s6,compressedTexImage3D:L0,texImage2D:d,texImage3D:U0,pixelStorei:V0,getParameter:$0,updateUBOMapping:e,uniformBlockBinding:E0,texStorage2D:T,texStorage3D:O,texSubImage2D:T6,texSubImage3D:r0,compressedTexSubImage2D:J6,compressedTexSubImage3D:Q8,scissor:O0,viewport:a,reset:n0}}function PV(Q,$,J,Z,K,X,W){let Y=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),N=new r,q=new WeakMap,H=new Set,F,G=new WeakMap,V=new Set,L=new FinalizationRegistry((T)=>V.delete(T)),z=!1;try{z=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function D(T,O){return z?new OffscreenCanvas(T,O):cQ("canvas")}function M(T,O,d){let U0=1,$0=Q8(T);if($0.width>d||$0.height>d)U0=d/Math.max($0.width,$0.height);if(U0<1)if(typeof HTMLImageElement!=="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&T instanceof VideoFrame){let V0=Math.floor(U0*$0.width),O0=Math.floor(U0*$0.height);if(F===void 0)F=D(V0,O0);let a=O?D(V0,O0):F;return a.width=V0,a.height=O0,a.getContext("2d").drawImage(T,0,0,V0,O0),a0("WebGLRenderer: Texture has been resized from ("+$0.width+"x"+$0.height+") to ("+V0+"x"+O0+")."),a}else{if("data"in T)a0("WebGLRenderer: Image in DataTexture is too big ("+$0.width+"x"+$0.height+").");return T}return T}function P(T){if(T.type===m8&&($.has("OES_texture_float_linear")===!1||$.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function C(T){Q.generateMipmap(T)}function _(T){if(T.isWebGLCubeRenderTarget)return Q.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return Q.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return Q.TEXTURE_2D_ARRAY;return Q.TEXTURE_2D}function I(T,O,d,U0,$0,V0=!1){if(T!==null){if(Q[T]!==void 0)return Q[T];a0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let O0;if(U0){if(O0=$.get("EXT_texture_norm16"),!O0)a0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let a=O;if(O===Q.RED){if(d===Q.FLOAT)a=Q.R32F;if(d===Q.HALF_FLOAT)a=Q.R16F;if(d===Q.UNSIGNED_BYTE)a=Q.R8;if(d===Q.UNSIGNED_SHORT&&O0)a=O0.R16_EXT;if(d===Q.SHORT&&O0)a=O0.R16_SNORM_EXT}if(O===Q.RED_INTEGER){if(d===Q.UNSIGNED_BYTE)a=Q.R8UI;if(d===Q.UNSIGNED_SHORT)a=Q.R16UI;if(d===Q.UNSIGNED_INT)a=Q.R32UI;if(d===Q.BYTE)a=Q.R8I;if(d===Q.SHORT)a=Q.R16I;if(d===Q.INT)a=Q.R32I}if(O===Q.RG){if(d===Q.FLOAT)a=Q.RG32F;if(d===Q.HALF_FLOAT)a=Q.RG16F;if(d===Q.UNSIGNED_BYTE)a=Q.RG8;if(d===Q.UNSIGNED_SHORT&&O0)a=O0.RG16_EXT;if(d===Q.SHORT&&O0)a=O0.RG16_SNORM_EXT}if(O===Q.RG_INTEGER){if(d===Q.UNSIGNED_BYTE)a=Q.RG8UI;if(d===Q.UNSIGNED_SHORT)a=Q.RG16UI;if(d===Q.UNSIGNED_INT)a=Q.RG32UI;if(d===Q.BYTE)a=Q.RG8I;if(d===Q.SHORT)a=Q.RG16I;if(d===Q.INT)a=Q.RG32I}if(O===Q.RGB_INTEGER){if(d===Q.UNSIGNED_BYTE)a=Q.RGB8UI;if(d===Q.UNSIGNED_SHORT)a=Q.RGB16UI;if(d===Q.UNSIGNED_INT)a=Q.RGB32UI;if(d===Q.BYTE)a=Q.RGB8I;if(d===Q.SHORT)a=Q.RGB16I;if(d===Q.INT)a=Q.RGB32I}if(O===Q.RGBA_INTEGER){if(d===Q.UNSIGNED_BYTE)a=Q.RGBA8UI;if(d===Q.UNSIGNED_SHORT)a=Q.RGBA16UI;if(d===Q.UNSIGNED_INT)a=Q.RGBA32UI;if(d===Q.BYTE)a=Q.RGBA8I;if(d===Q.SHORT)a=Q.RGBA16I;if(d===Q.INT)a=Q.RGBA32I}if(O===Q.RGB){if(d===Q.UNSIGNED_SHORT&&O0)a=O0.RGB16_EXT;if(d===Q.SHORT&&O0)a=O0.RGB16_SNORM_EXT;if(d===Q.UNSIGNED_INT_5_9_9_9_REV)a=Q.RGB9_E5;if(d===Q.UNSIGNED_INT_10F_11F_11F_REV)a=Q.R11F_G11F_B10F}if(O===Q.RGBA){let e=V0?cK:E6.getTransfer($0);if(d===Q.FLOAT)a=Q.RGBA32F;if(d===Q.HALF_FLOAT)a=Q.RGBA16F;if(d===Q.UNSIGNED_BYTE)a=e===v6?Q.SRGB8_ALPHA8:Q.RGBA8;if(d===Q.UNSIGNED_SHORT&&O0)a=O0.RGBA16_EXT;if(d===Q.SHORT&&O0)a=O0.RGBA16_SNORM_EXT;if(d===Q.UNSIGNED_SHORT_4_4_4_4)a=Q.RGBA4;if(d===Q.UNSIGNED_SHORT_5_5_5_1)a=Q.RGB5_A1}if(a===Q.R16F||a===Q.R32F||a===Q.RG16F||a===Q.RG32F||a===Q.RGBA16F||a===Q.RGBA32F)$.get("EXT_color_buffer_float");return a}function k(T,O){let d;if(T){if(O===null||O===Q7||O===w7)d=Q.DEPTH24_STENCIL8;else if(O===m8)d=Q.DEPTH32F_STENCIL8;else if(O===J$)d=Q.DEPTH24_STENCIL8,a0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(O===null||O===Q7||O===w7)d=Q.DEPTH_COMPONENT24;else if(O===m8)d=Q.DEPTH_COMPONENT32F;else if(O===J$)d=Q.DEPTH_COMPONENT16;return d}function B(T,O){if(P(T)===!0||T.isFramebufferTexture&&T.minFilter!==y8&&T.minFilter!==p8)return Math.log2(Math.max(O.width,O.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return O.mipmaps.length;else return 1}function S(T){let O=new WeakRef(T);Z.get(T).__ref=O,V.add(O),L.register(T,O,O)}function g(T){let O=Z.get(T).__ref;if(O===void 0)return;V.delete(O),L.unregister(O)}function w(T){j(T.target)}function f(T){y(T.target)}function j(T){if(T.removeEventListener("dispose",w),g(T),u(T),T.isVideoTexture)q.delete(T);if(T.isHTMLTexture)H.delete(T)}function y(T){T.removeEventListener("dispose",f),g(T),i(T)}function p(){for(let T of V){let O=T.deref();if(O===void 0)continue;if(O.isRenderTarget===!0)y(O);else j(O)}V.clear(),H.clear()}function u(T){let O=Z.get(T);if(O.__webglInit===void 0)return;let d=T.source,U0=G.get(d);if(U0){let $0=U0[O.__cacheKey];if($0.usedTimes--,$0.usedTimes===0)h(T);if(Object.keys(U0).length===0)G.delete(d)}Z.remove(T)}function h(T){let O=Z.get(T);Q.deleteTexture(O.__webglTexture);let d=T.source,U0=G.get(d);delete U0[O.__cacheKey],W.memory.textures--}function i(T){let O=Z.get(T);if(O.__depthDisposeCallback)O.__depthDisposeCallback();let d=T.depthTexture;if(d&&d.renderTarget===T)j(d);if(T.isWebGLCubeRenderTarget)for(let $0=0;$0<6;$0++){if(Array.isArray(O.__webglFramebuffer[$0]))for(let V0=0;V0<O.__webglFramebuffer[$0].length;V0++)Q.deleteFramebuffer(O.__webglFramebuffer[$0][V0]);else Q.deleteFramebuffer(O.__webglFramebuffer[$0]);if(O.__webglDepthbuffer)Q.deleteRenderbuffer(O.__webglDepthbuffer[$0])}else{if(Array.isArray(O.__webglFramebuffer))for(let $0=0;$0<O.__webglFramebuffer.length;$0++)Q.deleteFramebuffer(O.__webglFramebuffer[$0]);else Q.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer)Q.deleteRenderbuffer(O.__webglDepthbuffer);if(O.__webglMultisampledFramebuffer)Q.deleteFramebuffer(O.__webglMultisampledFramebuffer);if(O.__webglColorRenderbuffer){for(let $0=0;$0<O.__webglColorRenderbuffer.length;$0++)if(O.__webglColorRenderbuffer[$0])Q.deleteRenderbuffer(O.__webglColorRenderbuffer[$0])}if(O.__webglDepthRenderbuffer)Q.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let U0=T.textures;for(let $0=0,V0=U0.length;$0<V0;$0++){let O0=Z.get(U0[$0]);if(O0.__webglTexture)Q.deleteTexture(O0.__webglTexture),W.memory.textures--;Z.remove(U0[$0])}Z.remove(T)}let m=0;function n(){m=0}function F0(){return m}function q0(T){m=T}function s(){let T=m;if(T>=K.maxTextures)a0("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+K.maxTextures);return m+=1,T}function J0(T){let O=[];return O.push(T.wrapS),O.push(T.wrapT),O.push(T.wrapR||0),O.push(T.magFilter),O.push(T.minFilter),O.push(T.anisotropy),O.push(T.internalFormat),O.push(T.format),O.push(T.type),O.push(T.generateMipmaps),O.push(T.mipmapsAutoUpdate),O.push(T.premultiplyAlpha),O.push(T.flipY),O.push(T.unpackAlignment),O.push(T.colorSpace),O.join()}function w0(T,O){let d=Z.get(T);if(T.isVideoTexture)r0(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&d.__version!==T.version){let U0=T.image;if(U0===null)a0("WebGLRenderer: Texture marked for update but no image data found.");else if(U0.complete===!1)a0("WebGLRenderer: Texture marked for update but image is incomplete");else{T0(d,T,O);return}}else if(T.isExternalTexture)d.__webglTexture=T.sourceTexture?T.sourceTexture:null;J.bindTexture(Q.TEXTURE_2D,d.__webglTexture,Q.TEXTURE0+O)}function f0(T,O){let d=Z.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&d.__version!==T.version){T0(d,T,O);return}else if(T.isExternalTexture)d.__webglTexture=T.sourceTexture?T.sourceTexture:null;J.bindTexture(Q.TEXTURE_2D_ARRAY,d.__webglTexture,Q.TEXTURE0+O)}function l0(T,O){let d=Z.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&d.__version!==T.version){T0(d,T,O);return}J.bindTexture(Q.TEXTURE_3D,d.__webglTexture,Q.TEXTURE0+O)}function A0(T,O){let d=Z.get(T);if(T.version>0&&d.__version!==T.version){S0(d,T,O);return}J.bindTexture(Q.TEXTURE_CUBE_MAP,d.__webglTexture,Q.TEXTURE0+O)}let B6={[$$]:Q.REPEAT,[VJ]:Q.CLAMP_TO_EDGE,[gW]:Q.MIRRORED_REPEAT},N6={[y8]:Q.NEAREST,[DJ]:Q.NEAREST_MIPMAP_NEAREST,[WK]:Q.NEAREST_MIPMAP_LINEAR,[p8]:Q.LINEAR,[pW]:Q.LINEAR_MIPMAP_NEAREST,[VQ]:Q.LINEAR_MIPMAP_LINEAR},o0={[oW]:Q.NEVER,[iK]:Q.ALWAYS,[aW]:Q.LESS,[nK]:Q.LEQUAL,[rW]:Q.EQUAL,[sK]:Q.GEQUAL,[tW]:Q.GREATER,[eW]:Q.NOTEQUAL};function O6(T,O){let{magFilter:d,minFilter:U0}=O;if(O.type===m8&&O.format!==I7&&O.format!==h9&&$.has("OES_texture_float_linear")===!1){if(d!==y8||U0!==y8&&U0!==DJ)V9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");d=y8,U0=U0!==y8&&U0!==p8&&O.mipmaps.length>0?DJ:y8}if(Q.texParameteri(T,Q.TEXTURE_WRAP_S,B6[O.wrapS]),Q.texParameteri(T,Q.TEXTURE_WRAP_T,B6[O.wrapT]),T===Q.TEXTURE_3D||T===Q.TEXTURE_2D_ARRAY)Q.texParameteri(T,Q.TEXTURE_WRAP_R,B6[O.wrapR]);if(Q.texParameteri(T,Q.TEXTURE_MAG_FILTER,N6[d]),Q.texParameteri(T,Q.TEXTURE_MIN_FILTER,N6[U0]),O.compareFunction)Q.texParameteri(T,Q.TEXTURE_COMPARE_MODE,Q.COMPARE_REF_TO_TEXTURE),Q.texParameteri(T,Q.TEXTURE_COMPARE_FUNC,o0[O.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===y8)return;if(O.minFilter!==WK&&O.minFilter!==VQ)return;if(O.type===m8&&$.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||Z.get(O).__currentAnisotropy){let $0=$.get("EXT_texture_filter_anisotropic");Q.texParameterf(T,$0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,K.getMaxAnisotropy())),Z.get(O).__currentAnisotropy=O.anisotropy}}}function K0(T,O){let d=!1;if(T.__webglInit===void 0)T.__webglInit=!0,O.addEventListener("dispose",w),S(O);let U0=O.source,$0=G.get(U0);if($0===void 0)$0={},G.set(U0,$0);let V0=J0(O);if(V0!==T.__cacheKey){if($0[V0]===void 0)$0[V0]={texture:Q.createTexture(),usedTimes:0},W.memory.textures++,d=!0;$0[V0].usedTimes++;let O0=$0[T.__cacheKey];if(O0!==void 0){if($0[T.__cacheKey].usedTimes--,O0.usedTimes===0)h(O)}T.__cacheKey=V0,T.__webglTexture=$0[V0].texture}return d}function G0(T,O,d){return Math.floor(Math.floor(T/d)/O)}function z0(T,O,d,U0){let V0=T.updateRanges;if(V0.length===0)J.texSubImage2D(Q.TEXTURE_2D,0,0,0,O.width,O.height,d,U0,O.data);else{V0.sort((n0,v)=>n0.start-v.start);let O0=0;for(let n0=1;n0<V0.length;n0++){let v=V0[O0],t=V0[n0],X0=v.start+v.count,H0=G0(t.start,O.width,4),M0=G0(v.start,O.width,4);if(t.start<=X0+1&&H0===M0&&G0(t.start+t.count-1,O.width,4)===H0)v.count=Math.max(v.count,t.start+t.count-v.start);else++O0,V0[O0]=t}V0.length=O0+1;let a=J.getParameter(Q.UNPACK_ROW_LENGTH),e=J.getParameter(Q.UNPACK_SKIP_PIXELS),E0=J.getParameter(Q.UNPACK_SKIP_ROWS);J.pixelStorei(Q.UNPACK_ROW_LENGTH,O.width);for(let n0=0,v=V0.length;n0<v;n0++){let t=V0[n0],X0=Math.floor(t.start/4),H0=Math.ceil(t.count/4),M0=X0%O.width,I0=Math.floor(X0/O.width),j0=H0,k0=1;J.pixelStorei(Q.UNPACK_SKIP_PIXELS,M0),J.pixelStorei(Q.UNPACK_SKIP_ROWS,I0),J.texSubImage2D(Q.TEXTURE_2D,0,M0,I0,j0,1,d,U0,O.data)}T.clearUpdateRanges(),J.pixelStorei(Q.UNPACK_ROW_LENGTH,a),J.pixelStorei(Q.UNPACK_SKIP_PIXELS,e),J.pixelStorei(Q.UNPACK_SKIP_ROWS,E0)}}function T0(T,O,d){let U0=Q.TEXTURE_2D;if(O.isDataArrayTexture||O.isCompressedArrayTexture)U0=Q.TEXTURE_2D_ARRAY;if(O.isData3DTexture)U0=Q.TEXTURE_3D;let $0=K0(T,O),V0=O.source;J.bindTexture(U0,T.__webglTexture,Q.TEXTURE0+d);let O0=Z.get(V0);if(V0.version!==O0.__version||$0===!0){if(J.activeTexture(Q.TEXTURE0+d),(typeof ImageBitmap!=="undefined"&&O.image instanceof ImageBitmap)===!1){let k0=E6.getPrimaries(E6.workingColorSpace),Y6=O.colorSpace===A7?null:E6.getPrimaries(O.colorSpace),p0=O.colorSpace===A7||k0===Y6?Q.NONE:Q.BROWSER_DEFAULT_WEBGL;J.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL,p0)}J.pixelStorei(Q.UNPACK_ALIGNMENT,O.unpackAlignment);let e=M(O.image,!1,K.maxTextureSize);e=J6(O,e);let E0=X.convert(O.format,O.colorSpace),n0=X.convert(O.type),v=I(O.internalFormat,E0,n0,O.normalized,O.colorSpace,O.isVideoTexture);O6(U0,O);let t,X0=O.mipmaps,H0=O.isVideoTexture!==!0,M0=O0.__version===void 0||$0===!0,I0=V0.dataReady,j0=B(O,e);if(O.isDepthTexture){if(v=k(O.format===h9,O.type),M0)if(H0)J.texStorage2D(Q.TEXTURE_2D,1,v,e.width,e.height);else J.texImage2D(Q.TEXTURE_2D,0,v,e.width,e.height,0,E0,n0,null)}else if(O.isDataTexture)if(X0.length>0){if(H0&&M0)J.texStorage2D(Q.TEXTURE_2D,j0,v,X0[0].width,X0[0].height);for(let k0=0,Y6=X0.length;k0<Y6;k0++)if(t=X0[k0],H0){if(I0)J.texSubImage2D(Q.TEXTURE_2D,k0,0,0,t.width,t.height,E0,n0,t.data)}else J.texImage2D(Q.TEXTURE_2D,k0,v,t.width,t.height,0,E0,n0,t.data);O.generateMipmaps=!1}else if(H0){if(M0)J.texStorage2D(Q.TEXTURE_2D,j0,v,e.width,e.height);if(I0)z0(O,e,E0,n0)}else J.texImage2D(Q.TEXTURE_2D,0,v,e.width,e.height,0,E0,n0,e.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){if(H0&&M0)J.texStorage3D(Q.TEXTURE_2D_ARRAY,j0,v,X0[0].width,X0[0].height,e.depth);for(let k0=0,Y6=X0.length;k0<Y6;k0++)if(t=X0[k0],O.format!==f9)if(E0!==null)if(H0){if(I0)if(O.layerUpdates.size>0){let p0=I5(t.width,t.height,O.format,O.type);for(let P0 of O.layerUpdates){let H6=t.data.subarray(P0*p0/t.data.BYTES_PER_ELEMENT,(P0+1)*p0/t.data.BYTES_PER_ELEMENT);J.compressedTexSubImage3D(Q.TEXTURE_2D_ARRAY,k0,0,0,P0,t.width,t.height,1,E0,H6)}}else J.compressedTexSubImage3D(Q.TEXTURE_2D_ARRAY,k0,0,0,0,t.width,t.height,e.depth,E0,t.data)}else J.compressedTexImage3D(Q.TEXTURE_2D_ARRAY,k0,v,t.width,t.height,e.depth,0,t.data,0,0);else a0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(I0)J.texSubImage3D(Q.TEXTURE_2D_ARRAY,k0,0,0,0,t.width,t.height,e.depth,E0,n0,t.data)}else J.texImage3D(Q.TEXTURE_2D_ARRAY,k0,v,t.width,t.height,e.depth,0,E0,n0,t.data);if(O.layerUpdates.size>0)O.clearLayerUpdates()}else{if(H0&&M0)J.texStorage2D(Q.TEXTURE_2D,j0,v,X0[0].width,X0[0].height);for(let k0=0,Y6=X0.length;k0<Y6;k0++)if(t=X0[k0],O.format!==f9)if(E0!==null)if(H0){if(I0)J.compressedTexSubImage2D(Q.TEXTURE_2D,k0,0,0,t.width,t.height,E0,t.data)}else J.compressedTexImage2D(Q.TEXTURE_2D,k0,v,t.width,t.height,0,t.data);else a0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(I0)J.texSubImage2D(Q.TEXTURE_2D,k0,0,0,t.width,t.height,E0,n0,t.data)}else J.texImage2D(Q.TEXTURE_2D,k0,v,t.width,t.height,0,E0,n0,t.data)}else if(O.isDataArrayTexture)if(H0){if(M0)J.texStorage3D(Q.TEXTURE_2D_ARRAY,j0,v,e.width,e.height,e.depth);if(I0)if(O.layerUpdates.size>0){let k0=I5(e.width,e.height,O.format,O.type);for(let Y6 of O.layerUpdates){let p0=e.data.subarray(Y6*k0/e.data.BYTES_PER_ELEMENT,(Y6+1)*k0/e.data.BYTES_PER_ELEMENT);J.texSubImage3D(Q.TEXTURE_2D_ARRAY,0,0,0,Y6,e.width,e.height,1,E0,n0,p0)}O.clearLayerUpdates()}else J.texSubImage3D(Q.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,E0,n0,e.data)}else J.texImage3D(Q.TEXTURE_2D_ARRAY,0,v,e.width,e.height,e.depth,0,E0,n0,e.data);else if(O.isData3DTexture)if(H0){if(M0)J.texStorage3D(Q.TEXTURE_3D,j0,v,e.width,e.height,e.depth);if(I0)J.texSubImage3D(Q.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,E0,n0,e.data)}else J.texImage3D(Q.TEXTURE_3D,0,v,e.width,e.height,e.depth,0,E0,n0,e.data);else if(O.isFramebufferTexture){if(M0)if(H0)J.texStorage2D(Q.TEXTURE_2D,j0,v,e.width,e.height);else{let{width:k0,height:Y6}=e;for(let p0=0;p0<j0;p0++)J.texImage2D(Q.TEXTURE_2D,p0,v,k0,Y6,0,E0,n0,null),k0>>=1,Y6>>=1}}else if(O.isHTMLTexture){if(typeof Q.texElementSubImage2D==="function"){let k0=Q.canvas;if(k0.getAttribute("content")!=="drawable")k0.setAttribute("content","drawable");if(!e.hasAttribute("drawable"))e.setAttribute("drawable","");if(e.parentNode!==k0){k0.appendChild(e),H.add(O),k0.onpaint=(H6)=>{let o6=H6.changedElements;for(let b8 of H)if(o6.includes(b8.image))b8.needsUpdate=!0},k0.requestPaint();return}let Y6;try{Y6=k0.getElementImageDefaultSize(e)}catch(H6){if(H6.name!=="InvalidStateError")throw H6;k0.requestPaint();return}let p0=Math.ceil(Y6.width),P0=Math.ceil(Y6.height);if(p0===0||P0===0)return;if(M0||T.__width!==p0||T.__height!==P0)J.texImage2D(Q.TEXTURE_2D,0,Q.RGBA8,p0,P0,0,Q.RGBA,Q.UNSIGNED_BYTE,null),T.__width=p0,T.__height=P0;Q.texElementSubImage2D(Q.TEXTURE_2D,0,0,0,e,{width:p0,height:P0}),Q.texParameteri(Q.TEXTURE_2D,Q.TEXTURE_MIN_FILTER,Q.LINEAR),Q.texParameteri(Q.TEXTURE_2D,Q.TEXTURE_WRAP_S,Q.CLAMP_TO_EDGE),Q.texParameteri(Q.TEXTURE_2D,Q.TEXTURE_WRAP_T,Q.CLAMP_TO_EDGE)}}else if(X0.length>0){if(H0&&M0){let k0=Q8(X0[0]);J.texStorage2D(Q.TEXTURE_2D,j0,v,k0.width,k0.height)}for(let k0=0,Y6=X0.length;k0<Y6;k0++)if(t=X0[k0],H0){if(I0)J.texSubImage2D(Q.TEXTURE_2D,k0,0,0,E0,n0,t)}else J.texImage2D(Q.TEXTURE_2D,k0,v,E0,n0,t);O.generateMipmaps=!1}else if(H0){if(M0){let k0=Q8(e);J.texStorage2D(Q.TEXTURE_2D,j0,v,k0.width,k0.height)}if(I0)J.texSubImage2D(Q.TEXTURE_2D,0,0,0,E0,n0,e)}else J.texImage2D(Q.TEXTURE_2D,0,v,E0,n0,e);if(P(O)&&O.mipmapsAutoUpdate===!0)C(U0);if(O0.__version=V0.version,O.onUpdate)O.onUpdate(O)}T.__version=O.version}function S0(T,O,d){if(O.image.length!==6)return;let U0=K0(T,O),$0=O.source;J.bindTexture(Q.TEXTURE_CUBE_MAP,T.__webglTexture,Q.TEXTURE0+d);let V0=Z.get($0);if($0.version!==V0.__version||U0===!0){J.activeTexture(Q.TEXTURE0+d);let O0=E6.getPrimaries(E6.workingColorSpace),a=O.colorSpace===A7?null:E6.getPrimaries(O.colorSpace),e=O.colorSpace===A7||O0===a?Q.NONE:Q.BROWSER_DEFAULT_WEBGL;J.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(Q.UNPACK_ALIGNMENT,O.unpackAlignment),J.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let E0=O.isCompressedTexture||O.image[0].isCompressedTexture,n0=O.image[0]&&O.image[0].isDataTexture,v=[];for(let P0=0;P0<6;P0++){if(!E0&&!n0)v[P0]=M(O.image[P0],!0,K.maxCubemapSize);else v[P0]=n0?O.image[P0].image:O.image[P0];v[P0]=J6(O,v[P0])}let t=v[0],X0=X.convert(O.format,O.colorSpace),H0=X.convert(O.type),M0=I(O.internalFormat,X0,H0,O.normalized,O.colorSpace),I0=O.isVideoTexture!==!0,j0=V0.__version===void 0||U0===!0,k0=$0.dataReady,Y6=B(O,t);O6(Q.TEXTURE_CUBE_MAP,O);let p0;if(O.isDepthTexture){if(M0=k(O.format===h9,O.type),j0)if(I0)J.texStorage2D(Q.TEXTURE_CUBE_MAP,1,M0,t.width,t.height);else for(let P0=0;P0<6;P0++)J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,M0,t.width,t.height,0,X0,H0,null)}else if(E0){if(I0&&j0)J.texStorage2D(Q.TEXTURE_CUBE_MAP,Y6,M0,t.width,t.height);for(let P0=0;P0<6;P0++){p0=v[P0].mipmaps;for(let H6=0;H6<p0.length;H6++){let o6=p0[H6];if(O.format!==f9)if(X0!==null)if(I0){if(k0)J.compressedTexSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,H6,0,0,o6.width,o6.height,X0,o6.data)}else J.compressedTexImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,H6,M0,o6.width,o6.height,0,o6.data);else a0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(I0){if(k0)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,H6,0,0,o6.width,o6.height,X0,H0,o6.data)}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,H6,M0,o6.width,o6.height,0,X0,H0,o6.data)}}}else{if(p0=O.mipmaps,I0&&j0){if(p0.length>0)Y6++;let P0=Q8(v[0]);J.texStorage2D(Q.TEXTURE_CUBE_MAP,Y6,M0,P0.width,P0.height)}for(let P0=0;P0<6;P0++)if(n0){if(I0){if(k0)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,0,0,v[P0].width,v[P0].height,X0,H0,v[P0].data)}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,M0,v[P0].width,v[P0].height,0,X0,H0,v[P0].data);for(let H6=0;H6<p0.length;H6++){let b8=p0[H6].image[P0].image;if(I0){if(k0)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,H6+1,0,0,b8.width,b8.height,X0,H0,b8.data)}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,H6+1,M0,b8.width,b8.height,0,X0,H0,b8.data)}}else{if(I0){if(k0)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,0,0,X0,H0,v[P0])}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,M0,X0,H0,v[P0]);for(let H6=0;H6<p0.length;H6++){let o6=p0[H6];if(I0){if(k0)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,H6+1,0,0,X0,H0,o6.image[P0])}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,H6+1,M0,X0,H0,o6.image[P0])}}}if(P(O)&&O.mipmapsAutoUpdate===!0)C(Q.TEXTURE_CUBE_MAP);if(V0.__version=$0.version,O.onUpdate)O.onUpdate(O)}T.__version=O.version}function c0(T,O,d,U0,$0,V0){let O0=X.convert(d.format,d.colorSpace),a=X.convert(d.type),e=I(d.internalFormat,O0,a,d.normalized,d.colorSpace),E0=Z.get(O),n0=Z.get(d);if(n0.__renderTarget=O,!E0.__hasExternalTextures){let v=Math.max(1,O.width>>V0),t=Math.max(1,O.height>>V0);if($0===Q.TEXTURE_3D||$0===Q.TEXTURE_2D_ARRAY)J.texImage3D($0,V0,e,v,t,O.depth,0,O0,a,null);else J.texImage2D($0,V0,e,v,t,0,O0,a,null)}if(J.bindFramebuffer(Q.FRAMEBUFFER,T),T6(O))Y.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER,U0,$0,n0.__webglTexture,0,L0(O));else if($0===Q.TEXTURE_2D||$0>=Q.TEXTURE_CUBE_MAP_POSITIVE_X&&$0<=Q.TEXTURE_CUBE_MAP_NEGATIVE_Z)Q.framebufferTexture2D(Q.FRAMEBUFFER,U0,$0,n0.__webglTexture,V0);J.bindFramebuffer(Q.FRAMEBUFFER,null)}function u0(T,O,d){if(Q.bindRenderbuffer(Q.RENDERBUFFER,T),O.depthBuffer){let U0=O.depthTexture,$0=U0&&U0.isDepthTexture?U0.type:null,V0=k(O.stencilBuffer,$0),O0=O.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT;if(T6(O))Y.renderbufferStorageMultisampleEXT(Q.RENDERBUFFER,L0(O),V0,O.width,O.height);else if(d)Q.renderbufferStorageMultisample(Q.RENDERBUFFER,L0(O),V0,O.width,O.height);else Q.renderbufferStorage(Q.RENDERBUFFER,V0,O.width,O.height);Q.framebufferRenderbuffer(Q.FRAMEBUFFER,O0,Q.RENDERBUFFER,T)}else{let U0=O.textures;for(let $0=0;$0<U0.length;$0++){let V0=U0[$0],O0=X.convert(V0.format,V0.colorSpace),a=X.convert(V0.type),e=I(V0.internalFormat,O0,a,V0.normalized,V0.colorSpace);if(T6(O))Y.renderbufferStorageMultisampleEXT(Q.RENDERBUFFER,L0(O),e,O.width,O.height);else if(d)Q.renderbufferStorageMultisample(Q.RENDERBUFFER,L0(O),e,O.width,O.height);else Q.renderbufferStorage(Q.RENDERBUFFER,e,O.width,O.height)}}Q.bindRenderbuffer(Q.RENDERBUFFER,null)}function G6(T,O,d){let U0=O.isWebGLCubeRenderTarget===!0;if(J.bindFramebuffer(Q.FRAMEBUFFER,T),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $0=Z.get(O.depthTexture);$0.__renderTarget=O;let V0=U0?O.depthTexture.image[0]:O.depthTexture.image;if(!$0.__webglTexture||V0.width!==O.width||V0.height!==O.height)V0.width=O.width,V0.height=O.height,O.depthTexture.needsUpdate=!0;if(U0)A0(O.depthTexture,0);else w0(O.depthTexture,0);let O0=$0.__webglTexture,a=L0(O),e=U0?Q.TEXTURE_CUBE_MAP_POSITIVE_X+d:Q.TEXTURE_2D,E0=O.depthTexture.format===h9?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT;if(O.depthTexture.format===I7)if(T6(O))Y.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER,E0,e,O0,0,a);else Q.framebufferTexture2D(Q.FRAMEBUFFER,E0,e,O0,0);else if(O.depthTexture.format===h9)if(T6(O))Y.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER,E0,e,O0,0,a);else Q.framebufferTexture2D(Q.FRAMEBUFFER,E0,e,O0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function F6(T){let O=Z.get(T),d=T.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==T.depthTexture){let U0=T.depthTexture;if(O.__depthDisposeCallback)O.__depthDisposeCallback();if(U0){let $0=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,U0.removeEventListener("dispose",$0)};U0.addEventListener("dispose",$0),O.__depthDisposeCallback=$0}O.__boundDepthTexture=U0}if(T.depthTexture&&!O.__autoAllocateDepthBuffer)if(d)for(let U0=0;U0<6;U0++)G6(O.__webglFramebuffer[U0],T,U0);else if(T.texture.mipmaps.length>0)G6(O.__webglFramebuffer[0],T,0);else G6(O.__webglFramebuffer,T,0);else if(d){O.__webglDepthbuffer=[];for(let U0=0;U0<6;U0++)if(J.bindFramebuffer(Q.FRAMEBUFFER,O.__webglFramebuffer[U0]),O.__webglDepthbuffer[U0]===void 0)O.__webglDepthbuffer[U0]=Q.createRenderbuffer(),u0(O.__webglDepthbuffer[U0],T,!1);else{let $0=T.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,V0=O.__webglDepthbuffer[U0];Q.bindRenderbuffer(Q.RENDERBUFFER,V0),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,$0,Q.RENDERBUFFER,V0)}}else{if(T.texture.mipmaps.length>0)J.bindFramebuffer(Q.FRAMEBUFFER,O.__webglFramebuffer[0]);else J.bindFramebuffer(Q.FRAMEBUFFER,O.__webglFramebuffer);if(O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=Q.createRenderbuffer(),u0(O.__webglDepthbuffer,T,!1);else{let $0=T.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,V0=O.__webglDepthbuffer;Q.bindRenderbuffer(Q.RENDERBUFFER,V0),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,$0,Q.RENDERBUFFER,V0)}}J.bindFramebuffer(Q.FRAMEBUFFER,null)}function C6(T,O,d){let U0=Z.get(T);if(O!==void 0)c0(U0.__webglFramebuffer,T,T.texture,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,0);if(d!==void 0)F6(T)}function x(T){let O=T.texture,d=Z.get(T),U0=Z.get(O);T.addEventListener("dispose",f),S(T);let $0=T.textures,V0=T.isWebGLCubeRenderTarget===!0,O0=$0.length>1;if(!O0){if(U0.__webglTexture===void 0)U0.__webglTexture=Q.createTexture();U0.__version=O.version,W.memory.textures++}if(V0){d.__webglFramebuffer=[];for(let a=0;a<6;a++)if(O.mipmaps.length>0){d.__webglFramebuffer[a]=[];for(let e=0;e<O.mipmaps.length;e++)d.__webglFramebuffer[a][e]=Q.createFramebuffer()}else d.__webglFramebuffer[a]=Q.createFramebuffer()}else{if(O.mipmaps.length>0){d.__webglFramebuffer=[];for(let a=0;a<O.mipmaps.length;a++)d.__webglFramebuffer[a]=Q.createFramebuffer()}else d.__webglFramebuffer=Q.createFramebuffer();if(O0)for(let a=0,e=$0.length;a<e;a++){let E0=Z.get($0[a]);if(E0.__webglTexture===void 0)E0.__webglTexture=Q.createTexture(),W.memory.textures++}if(T.samples>0&&T6(T)===!1){d.__webglMultisampledFramebuffer=Q.createFramebuffer(),d.__webglColorRenderbuffer=[],J.bindFramebuffer(Q.FRAMEBUFFER,d.__webglMultisampledFramebuffer);for(let a=0;a<$0.length;a++){let e=$0[a];d.__webglColorRenderbuffer[a]=Q.createRenderbuffer(),Q.bindRenderbuffer(Q.RENDERBUFFER,d.__webglColorRenderbuffer[a]);let E0=X.convert(e.format,e.colorSpace),n0=X.convert(e.type),v=I(e.internalFormat,E0,n0,e.normalized,e.colorSpace,T.isXRRenderTarget===!0),t=L0(T);Q.renderbufferStorageMultisample(Q.RENDERBUFFER,t,v,T.width,T.height),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+a,Q.RENDERBUFFER,d.__webglColorRenderbuffer[a])}if(Q.bindRenderbuffer(Q.RENDERBUFFER,null),T.depthBuffer)d.__webglDepthRenderbuffer=Q.createRenderbuffer(),u0(d.__webglDepthRenderbuffer,T,!0);J.bindFramebuffer(Q.FRAMEBUFFER,null)}}if(V0){J.bindTexture(Q.TEXTURE_CUBE_MAP,U0.__webglTexture),O6(Q.TEXTURE_CUBE_MAP,O);for(let a=0;a<6;a++)if(O.mipmaps.length>0)for(let e=0;e<O.mipmaps.length;e++)c0(d.__webglFramebuffer[a][e],T,O,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+a,e);else c0(d.__webglFramebuffer[a],T,O,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+a,0);if(P(O))C(Q.TEXTURE_CUBE_MAP);else if(O.mipmaps.length>0)Q.texParameteri(Q.TEXTURE_CUBE_MAP,Q.TEXTURE_MAX_LEVEL,O.mipmaps.length-1);J.unbindTexture()}else if(O0){for(let a=0,e=$0.length;a<e;a++){let E0=$0[a],n0=Z.get(E0),v=Q.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)v=T.isWebGL3DRenderTarget?Q.TEXTURE_3D:Q.TEXTURE_2D_ARRAY;if(J.bindTexture(v,n0.__webglTexture),O6(v,E0),c0(d.__webglFramebuffer,T,E0,Q.COLOR_ATTACHMENT0+a,v,0),P(E0))C(v)}J.unbindTexture()}else{let a=Q.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)a=T.isWebGL3DRenderTarget?Q.TEXTURE_3D:Q.TEXTURE_2D_ARRAY;if(J.bindTexture(a,U0.__webglTexture),O6(a,O),O.mipmaps.length>0)for(let e=0;e<O.mipmaps.length;e++)c0(d.__webglFramebuffer[e],T,O,Q.COLOR_ATTACHMENT0,a,e);else c0(d.__webglFramebuffer,T,O,Q.COLOR_ATTACHMENT0,a,0);if(P(O))C(a);else if(O.mipmaps.length>0)Q.texParameteri(a,Q.TEXTURE_MAX_LEVEL,O.mipmaps.length-1);J.unbindTexture()}if(T.depthBuffer)F6(T)}function e6(T){let O=T.textures;for(let d=0,U0=O.length;d<U0;d++){let $0=O[d];if(P($0)&&$0.mipmapsAutoUpdate===!0){let V0=_(T),O0=Z.get($0).__webglTexture;J.bindTexture(V0,O0),C(V0),J.unbindTexture()}}}let W6=[];function s6(T){if(T.samples>0){if(T6(T)===!1){let{textures:O,width:d,height:U0}=T,$0=Q.COLOR_BUFFER_BIT,V0=T.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,O0=Z.get(T),a=O.length>1;if(a)for(let E0=0;E0<O.length;E0++)J.bindFramebuffer(Q.FRAMEBUFFER,O0.__webglMultisampledFramebuffer),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+E0,Q.RENDERBUFFER,null),J.bindFramebuffer(Q.FRAMEBUFFER,O0.__webglFramebuffer),Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0+E0,Q.TEXTURE_2D,null,0);if(J.bindFramebuffer(Q.READ_FRAMEBUFFER,O0.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)J.bindFramebuffer(Q.DRAW_FRAMEBUFFER,O0.__webglFramebuffer[0]);else J.bindFramebuffer(Q.DRAW_FRAMEBUFFER,O0.__webglFramebuffer);for(let E0=0;E0<O.length;E0++){if(T.resolveDepthBuffer){if(T.depthBuffer)$0|=Q.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)$0|=Q.STENCIL_BUFFER_BIT}if(a){Q.framebufferRenderbuffer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.RENDERBUFFER,O0.__webglColorRenderbuffer[E0]);let n0=Z.get(O[E0]).__webglTexture;Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,n0,0)}if(Q.blitFramebuffer(0,0,d,U0,0,0,d,U0,$0,Q.NEAREST),U===!0){if(W6.length=0,W6.push(Q.COLOR_ATTACHMENT0+E0),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)W6.push(V0);Q.invalidateFramebuffer(Q.READ_FRAMEBUFFER,W6)}}if(J.bindFramebuffer(Q.READ_FRAMEBUFFER,null),J.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null),a)for(let E0=0;E0<O.length;E0++){J.bindFramebuffer(Q.FRAMEBUFFER,O0.__webglMultisampledFramebuffer),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+E0,Q.RENDERBUFFER,O0.__webglColorRenderbuffer[E0]);let n0=Z.get(O[E0]).__webglTexture;J.bindFramebuffer(Q.FRAMEBUFFER,O0.__webglFramebuffer),Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0+E0,Q.TEXTURE_2D,n0,0)}J.bindFramebuffer(Q.DRAW_FRAMEBUFFER,O0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&U){let O=T.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT;Q.invalidateFramebuffer(Q.DRAW_FRAMEBUFFER,[O])}}}function L0(T){return Math.min(K.maxSamples,T.samples)}function T6(T){let O=Z.get(T);return T.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function r0(T){let O=W.render.frame;if(q.get(T)!==O)q.set(T,O),T.update()}function J6(T,O){let{colorSpace:d,format:U0,type:$0}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return O;if(d!==lK&&d!==A7)if(E6.getTransfer(d)===v6){if(U0!==f9||$0!==X9)a0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else i0("WebGLTextures: Unsupported texture color space:",d);return O}function Q8(T){if(typeof HTMLImageElement!=="undefined"&&T instanceof HTMLImageElement)N.width=T.naturalWidth||T.width,N.height=T.naturalHeight||T.height;else if(typeof VideoFrame!=="undefined"&&T instanceof VideoFrame)N.width=T.displayWidth,N.height=T.displayHeight;else N.width=T.width,N.height=T.height;return N}this.allocateTextureUnit=s,this.resetTextureUnits=n,this.getTextureUnits=F0,this.setTextureUnits=q0,this.setTexture2D=w0,this.setTexture2DArray=f0,this.setTexture3D=l0,this.setTextureCube=A0,this.rebindTextures=C6,this.setupRenderTarget=x,this.updateRenderTargetMipmap=e6,this.updateMultisampleRenderTarget=s6,this.setupDepthRenderbuffer=F6,this.setupFrameBufferTexture=c0,this.useMultisampledRTT=T6,this.dispose=p}function CV(Q,$){function J(Z,K=A7){let X,W=E6.getTransfer(K);if(Z===X9)return Q.UNSIGNED_BYTE;if(Z===YK)return Q.UNSIGNED_SHORT_4_4_4_4;if(Z===NK)return Q.UNSIGNED_SHORT_5_5_5_1;if(Z===dW)return Q.UNSIGNED_INT_5_9_9_9_REV;if(Z===lW)return Q.UNSIGNED_INT_10F_11F_11F_REV;if(Z===mW)return Q.BYTE;if(Z===uW)return Q.SHORT;if(Z===J$)return Q.UNSIGNED_SHORT;if(Z===UK)return Q.INT;if(Z===Q7)return Q.UNSIGNED_INT;if(Z===m8)return Q.FLOAT;if(Z===z9)return Q.HALF_FLOAT;if(Z===cW)return Q.ALPHA;if(Z===nW)return Q.RGB;if(Z===f9)return Q.RGBA;if(Z===I7)return Q.DEPTH_COMPONENT;if(Z===h9)return Q.DEPTH_STENCIL;if(Z===sW)return Q.RED;if(Z===qK)return Q.RED_INTEGER;if(Z===_7)return Q.RG;if(Z===FK)return Q.RG_INTEGER;if(Z===HK)return Q.RGBA_INTEGER;if(Z===zJ||Z===kJ||Z===EJ||Z===LJ)if(W===v6)if(X=$.get("WEBGL_compressed_texture_s3tc_srgb"),X!==null){if(Z===zJ)return X.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===kJ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===EJ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===LJ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(X=$.get("WEBGL_compressed_texture_s3tc"),X!==null){if(Z===zJ)return X.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===kJ)return X.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===EJ)return X.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===LJ)return X.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===GK||Z===VK||Z===DK||Z===zK)if(X=$.get("WEBGL_compressed_texture_pvrtc"),X!==null){if(Z===GK)return X.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===VK)return X.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===DK)return X.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===zK)return X.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===kK||Z===EK||Z===LK||Z===OK||Z===RK||Z===OJ||Z===BK)if(X=$.get("WEBGL_compressed_texture_etc"),X!==null){if(Z===kK||Z===EK)return W===v6?X.COMPRESSED_SRGB8_ETC2:X.COMPRESSED_RGB8_ETC2;if(Z===LK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:X.COMPRESSED_RGBA8_ETC2_EAC;if(Z===OK)return X.COMPRESSED_R11_EAC;if(Z===RK)return X.COMPRESSED_SIGNED_R11_EAC;if(Z===OJ)return X.COMPRESSED_RG11_EAC;if(Z===BK)return X.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===MK||Z===PK||Z===CK||Z===wK||Z===IK||Z===_K||Z===AK||Z===TK||Z===SK||Z===jK||Z===vK||Z===yK||Z===fK||Z===hK)if(X=$.get("WEBGL_compressed_texture_astc"),X!==null){if(Z===MK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:X.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===PK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:X.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===CK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:X.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===wK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:X.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===IK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:X.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===_K)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:X.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===AK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:X.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===TK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:X.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===SK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:X.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===jK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:X.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===vK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:X.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===yK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:X.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===fK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:X.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===hK)return W===v6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:X.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===bK||Z===xK||Z===gK)if(X=$.get("EXT_texture_compression_bptc"),X!==null){if(Z===bK)return W===v6?X.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:X.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===xK)return X.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===gK)return X.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===pK||Z===mK||Z===RJ||Z===uK)if(X=$.get("EXT_texture_compression_rgtc"),X!==null){if(Z===pK)return X.COMPRESSED_RED_RGTC1_EXT;if(Z===mK)return X.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===RJ)return X.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===uK)return X.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===w7)return Q.UNSIGNED_INT_24_8;return Q[Z]!==void 0?Q[Z]:null}return{convert:J}}var wV=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IV=`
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

}`;class $1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(Q,$){if(this.texture===null){let J=new jJ(Q.texture);if(Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=J}}getMesh(Q){if(this.texture!==null){if(this.mesh===null){let $=Q.cameras[0].viewport,J=new g9({vertexShader:wV,fragmentShader:IV,uniforms:{depthColor:{value:this.texture},depthWidth:{value:$.z},depthHeight:{value:$.w}}});this.mesh=new N0(new U9(20,20),J)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J1 extends k9{constructor(Q,$){super();let J=this,Z=null,K=1,X=null,W="local-floor",Y=1,U=null,N=null,q=null,H=null,F=null,G=null,V=typeof XRWebGLBinding!=="undefined",L=new $1,z={},D=$.getContextAttributes(),M=null,P=null,C=[],_=[],I=new r,k=null,B=null,S=new C8;S.viewport=new b6;let g=new C8;g.viewport=new b6;let w=[S,g],f=new P5,j=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let J0=C[s];if(J0===void 0)J0=new W$,C[s]=J0;return J0.getTargetRaySpace()},this.getControllerGrip=function(s){let J0=C[s];if(J0===void 0)J0=new W$,C[s]=J0;return J0.getGripSpace()},this.getHand=function(s){let J0=C[s];if(J0===void 0)J0=new W$,C[s]=J0;return J0.getHandSpace()};function p(s){let J0=_.indexOf(s.inputSource);if(J0===-1)return;let w0=C[J0];if(w0!==void 0)w0.update(s.inputSource,s.frame,U||X),w0.dispatchEvent({type:s.type,data:s.inputSource})}function u(){Z.removeEventListener("select",p),Z.removeEventListener("selectstart",p),Z.removeEventListener("selectend",p),Z.removeEventListener("squeeze",p),Z.removeEventListener("squeezestart",p),Z.removeEventListener("squeezeend",p),Z.removeEventListener("end",u),Z.removeEventListener("inputsourceschange",h);for(let s=0;s<C.length;s++){let J0=_[s];if(J0===null)continue;_[s]=null,C[s].disconnect(J0)}j=null,y=null,L.reset();for(let s in z)delete z[s];if(Q.setRenderTarget(M),F=null,H=null,q=null,Z=null,P=null,q0.stop(),J.isPresenting=!1,Q.setPixelRatio(k),Q.setSize(I.width,I.height,!1),B!==null){let s=B.camera;s.fov=B.fov,s.zoom=B.zoom,s.updateProjectionMatrix(),B=null}J.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(K=s,J.isPresenting===!0)a0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(W=s,J.isPresenting===!0)a0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||X},this.setReferenceSpace=function(s){U=s},this.getBaseLayer=function(){return H!==null?H:F},this.getBinding=function(){if(q===null&&V)q=new XRWebGLBinding(Z,$);return q},this.getFrame=function(){return G},this.getSession=function(){return Z},this.setSession=async function(s){if(Z=s,Z!==null){if(M=Q.getRenderTarget(),Z.addEventListener("select",p),Z.addEventListener("selectstart",p),Z.addEventListener("selectend",p),Z.addEventListener("squeeze",p),Z.addEventListener("squeezestart",p),Z.addEventListener("squeezeend",p),Z.addEventListener("end",u),Z.addEventListener("inputsourceschange",h),D.xrCompatible!==!0)await $.makeXRCompatible();if(k=Q.getPixelRatio(),Q.getSize(I),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let w0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:K};F=new XRWebGLLayer(Z,$,w0),Z.updateRenderState({baseLayer:F}),Q.setPixelRatio(1),Q.setSize(F.framebufferWidth,F.framebufferHeight,!1),P=new l8(F.framebufferWidth,F.framebufferHeight,{format:f9,type:X9,colorSpace:Q.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}else{let w0=null,f0=null,l0=null;if(D.depth)l0=D.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,w0=D.stencil?h9:I7,f0=D.stencil?w7:Q7;let A0={colorFormat:$.RGBA8,depthFormat:l0,scaleFactor:K};q=this.getBinding(),H=q.createProjectionLayer(A0),Z.updateRenderState({layers:[H]}),Q.setPixelRatio(1),Q.setSize(H.textureWidth,H.textureHeight,!1),P=new l8(H.textureWidth,H.textureHeight,{format:f9,type:X9,depthTexture:new K7(H.textureWidth,H.textureHeight,f0,void 0,void 0,void 0,void 0,void 0,void 0,w0),stencilBuffer:D.stencil,colorSpace:Q.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:H.ignoreDepthValues===!1,resolveStencilBuffer:H.ignoreDepthValues===!1,storeMultisampledDepthBuffer:H.ignoreDepthValues===!1,storeMultisampledStencilBuffer:H.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(Y),U=null,X=await Z.requestReferenceSpace(W),q0.setContext(Z),q0.start(),J.isPresenting=!0,J.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function h(s){for(let J0=0;J0<s.removed.length;J0++){let w0=s.removed[J0],f0=_.indexOf(w0);if(f0>=0)_[f0]=null,C[f0].disconnect(w0)}for(let J0=0;J0<s.added.length;J0++){let w0=s.added[J0],f0=_.indexOf(w0);if(f0===-1){for(let A0=0;A0<C.length;A0++)if(A0>=_.length){_.push(w0),f0=A0;break}else if(_[A0]===null){_[A0]=w0,f0=A0;break}if(f0===-1)break}let l0=C[f0];if(l0)l0.connect(w0)}}function i(s,J0){if(J0===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(J0.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(Z===null)return;let{near:J0,far:w0}=s;if(L.texture!==null){if(L.depthNear>0)J0=L.depthNear;if(L.depthFar>0)w0=L.depthFar}if(f.near=g.near=S.near=J0,f.far=g.far=S.far=w0,j!==f.near||y!==f.far)Z.updateRenderState({depthNear:f.near,depthFar:f.far}),j=f.near,y=f.far;f.layers.mask=s.layers.mask|6,S.layers.mask=f.layers.mask&-5,g.layers.mask=f.layers.mask&-3;let f0=s.parent,l0=f.cameras;i(f,f0);for(let A0=0;A0<l0.length;A0++)i(l0[A0],f0);if(f.projectionMatrix.copy(S.projectionMatrix),f.projectionMatrixInverse.copy(S.projectionMatrixInverse),B===null&&s.isPerspectiveCamera)B={camera:s,fov:s.fov,zoom:s.zoom};m(s,f,f0)};function m(s,J0,w0){if(w0===null)s.matrix.copy(J0.matrixWorld);else s.matrix.copy(w0.matrixWorld),s.matrix.invert(),s.matrix.multiply(J0.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(J0.projectionMatrix),s.projectionMatrixInverse.copy(J0.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=UQ*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return f},this.getFoveation=function(){if(H===null&&F===null)return;return Y},this.setFoveation=function(s){if(Y=s,H!==null)H.fixedFoveation=s;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=s},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(f)},this.getCameraTexture=function(s){return z[s]};let n=null;function F0(s,J0){if(N=J0.getViewerPose(U||X),G=J0,N!==null){let w0=N.views;if(F!==null)Q.setRenderTargetFramebuffer(P,F.framebuffer),Q.setRenderTarget(P);let f0=!1;if(w0.length!==f.cameras.length)f.cameras.length=0,f0=!0;for(let N6=0;N6<w0.length;N6++){let o0=w0[N6],O6=null;if(F!==null)O6=F.getViewport(o0);else{let G0=q.getViewSubImage(H,o0);if(O6=G0.viewport,N6===0)Q.setRenderTargetTextures(P,G0.colorTexture,G0.depthStencilTexture),Q.setRenderTarget(P)}let K0=w[N6];if(K0===void 0)K0=new C8,K0.layers.enable(N6),K0.viewport=new b6,w[N6]=K0;if(K0.matrix.fromArray(o0.transform.matrix),K0.matrix.decompose(K0.position,K0.quaternion,K0.scale),K0.projectionMatrix.fromArray(o0.projectionMatrix),K0.projectionMatrixInverse.copy(K0.projectionMatrix).invert(),K0.viewport.set(O6.x,O6.y,O6.width,O6.height),N6===0)f.matrix.copy(K0.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale);if(f0===!0)f.cameras.push(K0)}let l0=Z.enabledFeatures;if(l0&&l0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&V){q=J.getBinding();let N6=q.getDepthInformation(w0[0]);if(N6&&N6.isValid&&N6.texture)L.init(N6,Z.renderState)}if(l0&&l0.includes("camera-access")&&V){Q.state.unbindTexture(),q=J.getBinding();for(let N6=0;N6<w0.length;N6++){let o0=w0[N6].camera;if(o0){let O6=z[o0];if(!O6)O6=new jJ,z[o0]=O6;let K0=q.getCameraImage(o0);O6.sourceTexture=K0}}}}for(let w0=0;w0<C.length;w0++){let f0=_[w0],l0=C[w0];if(f0!==null&&l0!==void 0)l0.update(f0,J0,U||X)}if(n)n(s,J0);if(J0.detectedPlanes)J.dispatchEvent({type:"planesdetected",data:J0});G=null}let q0=new gU;q0.setAnimationLoop(F0),this.setAnimationLoop=function(s){n=s},this.dispose=function(){}}}var _V=new M6,Z1=new K6;Z1.set(-1,0,0,0,1,0,0,0,1);function AV(Q,$){function J(z,D){if(z.matrixAutoUpdate===!0)z.updateMatrix();D.value.copy(z.matrix)}function Z(z,D){if(D.color.getRGB(z.fogColor.value,q5(Q)),D.isFog)z.fogNear.value=D.near,z.fogFar.value=D.far;else if(D.isFogExp2)z.fogDensity.value=D.density}function K(z,D,M,P,C){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)X(z,D);else if(D.isMeshLambertMaterial){if(X(z,D),D.envMap)z.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)X(z,D),H(z,D);else if(D.isMeshPhongMaterial){if(X(z,D),q(z,D),D.envMap)z.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(X(z,D),F(z,D),D.isMeshPhysicalMaterial)G(z,D,C)}else if(D.isMeshMatcapMaterial)X(z,D),V(z,D);else if(D.isMeshDepthMaterial)X(z,D);else if(D.isMeshDistanceMaterial)X(z,D),L(z,D);else if(D.isMeshNormalMaterial)X(z,D);else if(D.isLineBasicMaterial){if(W(z,D),D.isLineDashedMaterial)Y(z,D)}else if(D.isPointsMaterial)U(z,D,M,P);else if(D.isSpriteMaterial)N(z,D);else if(D.isShadowMaterial)z.color.value.copy(D.color),z.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function X(z,D){if(z.opacity.value=D.opacity,D.color)z.diffuse.value.copy(D.color);if(D.emissive)z.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)z.map.value=D.map,J(D.map,z.mapTransform);if(D.alphaMap)z.alphaMap.value=D.alphaMap,J(D.alphaMap,z.alphaMapTransform);if(D.bumpMap){if(z.bumpMap.value=D.bumpMap,J(D.bumpMap,z.bumpMapTransform),z.bumpScale.value=D.bumpScale,D.side===L8)z.bumpScale.value*=-1}if(D.normalMap){if(z.normalMap.value=D.normalMap,J(D.normalMap,z.normalMapTransform),z.normalScale.value.copy(D.normalScale),D.side===L8)z.normalScale.value.negate()}if(D.displacementMap)z.displacementMap.value=D.displacementMap,J(D.displacementMap,z.displacementMapTransform),z.displacementScale.value=D.displacementScale,z.displacementBias.value=D.displacementBias;if(D.emissiveMap)z.emissiveMap.value=D.emissiveMap,J(D.emissiveMap,z.emissiveMapTransform);if(D.specularMap)z.specularMap.value=D.specularMap,J(D.specularMap,z.specularMapTransform);if(D.alphaTest>0)z.alphaTest.value=D.alphaTest;let M=$.get(D),P=M.envMap,C=M.envMapRotation;if(P){if(z.envMap.value=P,z.envMapRotation.value.setFromMatrix4(_V.makeRotationFromEuler(C)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1)z.envMapRotation.value.premultiply(Z1);z.reflectivity.value=D.reflectivity,z.ior.value=D.ior,z.refractionRatio.value=D.refractionRatio}if(D.lightMap)z.lightMap.value=D.lightMap,z.lightMapIntensity.value=D.lightMapIntensity,J(D.lightMap,z.lightMapTransform);if(D.aoMap)z.aoMap.value=D.aoMap,z.aoMapIntensity.value=D.aoMapIntensity,J(D.aoMap,z.aoMapTransform)}function W(z,D){if(z.diffuse.value.copy(D.color),z.opacity.value=D.opacity,D.map)z.map.value=D.map,J(D.map,z.mapTransform)}function Y(z,D){z.dashSize.value=D.dashSize,z.totalSize.value=D.dashSize+D.gapSize,z.scale.value=D.scale}function U(z,D,M,P){if(z.diffuse.value.copy(D.color),z.opacity.value=D.opacity,z.size.value=D.size*M,z.scale.value=P*0.5,D.map)z.map.value=D.map,J(D.map,z.uvTransform);if(D.alphaMap)z.alphaMap.value=D.alphaMap,J(D.alphaMap,z.alphaMapTransform);if(D.alphaTest>0)z.alphaTest.value=D.alphaTest}function N(z,D){if(z.diffuse.value.copy(D.color),z.opacity.value=D.opacity,z.rotation.value=D.rotation,D.map)z.map.value=D.map,J(D.map,z.mapTransform);if(D.alphaMap)z.alphaMap.value=D.alphaMap,J(D.alphaMap,z.alphaMapTransform);if(D.alphaTest>0)z.alphaTest.value=D.alphaTest}function q(z,D){z.specular.value.copy(D.specular),z.shininess.value=Math.max(D.shininess,0.0001)}function H(z,D){if(D.gradientMap)z.gradientMap.value=D.gradientMap}function F(z,D){if(z.metalness.value=D.metalness,D.metalnessMap)z.metalnessMap.value=D.metalnessMap,J(D.metalnessMap,z.metalnessMapTransform);if(z.roughness.value=D.roughness,D.roughnessMap)z.roughnessMap.value=D.roughnessMap,J(D.roughnessMap,z.roughnessMapTransform);if(D.envMap)z.envMapIntensity.value=D.envMapIntensity}function G(z,D,M){if(z.ior.value=D.ior,D.diffuseRoughness>0){if(z.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)z.diffuseRoughnessMap.value=D.diffuseRoughnessMap,J(D.diffuseRoughnessMap,z.diffuseRoughnessMapTransform)}if(D.sheen>0){if(z.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),z.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)z.sheenColorMap.value=D.sheenColorMap,J(D.sheenColorMap,z.sheenColorMapTransform);if(D.sheenRoughnessMap)z.sheenRoughnessMap.value=D.sheenRoughnessMap,J(D.sheenRoughnessMap,z.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(z.clearcoat.value=D.clearcoat,z.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)z.clearcoatMap.value=D.clearcoatMap,J(D.clearcoatMap,z.clearcoatMapTransform);if(D.clearcoatRoughnessMap)z.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,J(D.clearcoatRoughnessMap,z.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(z.clearcoatNormalMap.value=D.clearcoatNormalMap,J(D.clearcoatNormalMap,z.clearcoatNormalMapTransform),z.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===L8)z.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)z.dispersion.value=D.dispersion;if(D.retroreflectivity>0)z.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(z.iridescence.value=D.iridescence,z.iridescenceIOR.value=D.iridescenceIOR,z.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,z.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)z.iridescenceMap.value=D.iridescenceMap,J(D.iridescenceMap,z.iridescenceMapTransform);if(D.iridescenceThicknessMap)z.iridescenceThicknessMap.value=D.iridescenceThicknessMap,J(D.iridescenceThicknessMap,z.iridescenceThicknessMapTransform)}if(D.transmission>0){if(z.transmission.value=D.transmission,z.transmissionSamplerMap.value=M.texture,z.transmissionSamplerSize.value.set(M.width,M.height),D.transmissionMap)z.transmissionMap.value=D.transmissionMap,J(D.transmissionMap,z.transmissionMapTransform);if(z.thickness.value=D.thickness,D.thicknessMap)z.thicknessMap.value=D.thicknessMap,J(D.thicknessMap,z.thicknessMapTransform);z.attenuationDistance.value=D.attenuationDistance,z.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(z.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)z.anisotropyMap.value=D.anisotropyMap,J(D.anisotropyMap,z.anisotropyMapTransform)}if(z.specularIntensity.value=D.specularIntensity,z.specularColor.value.copy(D.specularColor),D.specularColorMap)z.specularColorMap.value=D.specularColorMap,J(D.specularColorMap,z.specularColorMapTransform);if(D.specularIntensityMap)z.specularIntensityMap.value=D.specularIntensityMap,J(D.specularIntensityMap,z.specularIntensityMapTransform)}function V(z,D){if(D.matcap)z.matcap.value=D.matcap}function L(z,D){let M=$.get(D).light;z.referencePosition.value.setFromMatrixPosition(M.matrixWorld),z.nearDistance.value=M.shadow.camera.near,z.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function TV(Q,$,J,Z){let K={},X={};function W(M,P){let C=P.program;Z.uniformBlockBinding(M,C,K[M.id])}function Y(M,P){let C=K[M.id];if(C===void 0)V(M),C=U(M),K[M.id]=C,M.addEventListener("dispose",z);let _=P.program;Z.updateUBOMapping(M,_);let I=$.render.frame;if(X[M.id]!==I)N(M),X[M.id]=I}function U(M){let P=Q.createBuffer(),C=M.__size,_=M.usage;return Q.bindBuffer(Q.UNIFORM_BUFFER,P),Q.bufferData(Q.UNIFORM_BUFFER,C,_),Q.bindBuffer(Q.UNIFORM_BUFFER,null),P}function N(M){let P=K[M.id],C=M.uniforms,_=M.__cache;Q.bindBuffer(Q.UNIFORM_BUFFER,P);for(let I=0,k=C.length;I<k;I++){let B=C[I];if(Array.isArray(B))for(let S=0,g=B.length;S<g;S++)q(B[S],I,S,_);else q(B,I,0,_)}Q.bindBuffer(Q.UNIFORM_BUFFER,null)}function q(M,P,C,_){if(F(M,P,C,_)===!0){let{__offset:I,value:k}=M;if(Array.isArray(k)){let B=0;for(let S=0;S<k.length;S++){let g=k[S],w=L(g,!0);H(g,M.__data,B),B+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else H(k,M.__data,0);Q.bufferSubData(Q.UNIFORM_BUFFER,I,M.__data)}}function H(M,P,C){if(typeof M==="number"||typeof M==="boolean")P[C]=M;else if(M.isMatrix3)P[C]=M.elements[0],P[C+1]=M.elements[1],P[C+2]=M.elements[2],P[C+3]=0,P[C+4]=M.elements[3],P[C+5]=M.elements[4],P[C+6]=M.elements[5],P[C+7]=0,P[C+8]=M.elements[6],P[C+9]=M.elements[7],P[C+10]=M.elements[8],P[C+11]=0;else if(ArrayBuffer.isView(M))P.set(M.subarray(0,P.length-C),C);else M.toArray(P,C)}function F(M,P,C,_){let I=M.value,k=P+"_"+C;if(Array.isArray(I)){if(_[k]===void 0)_[k]=[];let B=_[k],S=!1;for(let g=0;g<I.length;g++)if(G(I[g],B,g)===!0)S=!0;return S}return G(I,_,k)}function G(M,P,C){if(P[C]===void 0){if(typeof M==="number"||typeof M==="boolean")P[C]=M;else if(ArrayBuffer.isView(M))P[C]=M.slice();else P[C]=M.clone();return!0}else{let _=P[C];if(typeof M==="number"||typeof M==="boolean"){if(_!==M)return P[C]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(_.equals(M)===!1)return _.copy(M),!0}return!1}function V(M){let P=M.uniforms,C=0,_=16;for(let k=0,B=P.length;k<B;k++){let S=Array.isArray(P[k])?P[k]:[P[k]];for(let g=0,w=S.length;g<w;g++){let f=S[g],j=Array.isArray(f.value)?f.value:[f.value],y=Array.isArray(P[k])||Array.isArray(f.value),p=C;for(let h=0,i=j.length;h<i;h++){let m=j[h],n=L(m,y),F0=C%_,q0=F0%n.boundary,s=F0+q0;if(C+=q0,s!==0&&_-s<n.storage)C+=_-s;if(h===0)p=C;C+=n.storage}let u=f.type==="int"?Int32Array:f.type==="uint"?Uint32Array:Float32Array;f.__data=new u((C-p)/Float32Array.BYTES_PER_ELEMENT),f.__offset=p}}let I=C%_;if(I>0)C+=_-I;return M.__size=C,M.__cache={},this}function L(M,P){let C={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")C.boundary=4,C.storage=4;else if(M.isVector2)C.boundary=8,C.storage=8;else if(M.isVector3||M.isColor)C.boundary=16,C.storage=12;else if(M.isVector4)C.boundary=16,C.storage=16;else if(M.isMatrix3)C.boundary=16,C.storage=48;else if(M.isMatrix4)C.boundary=16,C.storage=64;else if(M.isTexture)a0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))C.boundary=16,C.storage=M.byteLength;else a0("WebGLRenderer: Unsupported uniform value type.",M);if(P===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function z(M){let P=M.target;P.removeEventListener("dispose",z),Q.deleteBuffer(K[P.id]),delete K[P.id],delete X[P.id]}function D(){for(let M in K)Q.deleteBuffer(K[M]);K={},X={}}return{bind:W,update:Y,dispose:D}}var SV=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),L9=null;function jV(){if(L9===null)L9=new wJ(SV,16,16,_7,z9),L9.name="DFG_LUT",L9.minFilter=p8,L9.magFilter=p8,L9.wrapS=VJ,L9.wrapT=VJ,L9.generateMipmaps=!1,L9.needsUpdate=!0;return L9}class j5{constructor(Q={}){let{canvas:$=QU(),context:J=null,depth:Z=!0,stencil:K=!1,alpha:X=!1,antialias:W=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:U=!1,powerPreference:N="default",failIfMajorPerformanceCaveat:q=!1,reversedDepthBuffer:H=!1,outputBufferType:F=X9}=Q;this.isWebGLRenderer=!0;let G;if(J!==null){if(typeof WebGLRenderingContext!=="undefined"&&J instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");G=J.getContextAttributes().alpha}else G=X;let V=F,L=new Set([HK,FK,qK]),z=new Set([X9,Q7,J$,w7,YK,NK]),D=new Uint32Array(4),M=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,_=null,I=[],k=[],B=null;this.domElement=$,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=D9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,g=!1,w=null,f=null,j=null,y=null;this._outputColorSpace=$7;let p=0,u=0,h=null,i=-1,m=null,n=new b6,F0=new b6,q0=null,s=new Z6(0),J0=0,w0=$.width,f0=$.height,l0=1,A0=null,B6=null,N6=new b6(0,0,w0,f0),o0=new b6(0,0,w0,f0),O6=!1,K0=new R7,G0=new _J,z0=!1,T0=!1,S0=new M6,c0=new A,u0=new b6,G6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F6=!1;function C6(){return h===null?l0:1}let x=J;function e6(R,b){return $.getContext(R,b)}let W6,s6,L0,T6,r0,J6,Q8,T,O,d,U0,$0,V0,O0,a,e,E0,n0,v,t,X0,H0,M0;try{let R={alpha:!0,depth:Z,stencil:K,antialias:W,premultipliedAlpha:Y,preserveDrawingBuffer:U,powerPreference:N,failIfMajorPerformanceCaveat:q};if("setAttribute"in $)$.setAttribute("data-engine",`three.js r${XW}`);if($.addEventListener("webglcontextlost",k0,!1),$.addEventListener("webglcontextrestored",Y6,!1),$.addEventListener("webglcontextcreationerror",p0,!1),x===null){if(x=e6("webgl2",R),x===null)if(e6("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}I0()}catch(R){throw $.removeEventListener("webglcontextlost",k0,!1),$.removeEventListener("webglcontextrestored",Y6,!1),$.removeEventListener("webglcontextcreationerror",p0,!1),i0("WebGLRenderer: "+R.message),R}function I0(){if(W6=new dH(x),W6.init(),X0=new CV(x,W6),s6=new jH(x,W6,Q,X0),L0=new MV(x,W6),s6.reversedDepthBuffer&&H)L0.buffers.depth.setReversed(!0);f=x.createFramebuffer(),j=x.createFramebuffer(),y=x.createFramebuffer(),T6=new nH(x),r0=new NV,J6=new PV(x,W6,L0,r0,s6,X0,T6),Q8=new uH(S),T=new cN(x),H0=new TH(x,T),O=new lH(x,T,T6,H0),d=new iH(x,O,T,H0,T6),n0=new sH(x,s6,J6),a=new vH(r0),U0=new YV(S,Q8,W6,s6,H0,a),$0=new AV(S,r0),V0=new FV,O0=new kV(W6),E0=new AH(S,Q8,L0,d,G,Y),e=new BV(S,d,s6),M0=new TV(x,T6,s6,L0),v=new SH(x,W6,T6),t=new cH(x,W6,T6),T6.programs=U0.programs,S.capabilities=s6,S.extensions=W6,S.properties=r0,S.renderLists=V0,S.shadowMap=e,S.state=L0,S.info=T6}if(V!==X9)B=new aH(V,$.width,$.height,W,Z,K);let j0=new J1(S,x);this.xr=j0,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let R=W6.get("WEBGL_lose_context");if(R)R.loseContext()},this.forceContextRestore=function(){let R=W6.get("WEBGL_lose_context");if(R)R.restoreContext()},this.getPixelRatio=function(){return l0},this.setPixelRatio=function(R){if(R===void 0||R===l0)return;l0=R,this.setSize(w0,f0,!1)},this.getSize=function(R){return R.set(w0,f0)},this.setSize=function(R,b,o=!0){if(j0.isPresenting){a0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(w0=R,f0=b,$.width=Math.floor(R*l0),$.height=Math.floor(b*l0),o===!0)$.style.width=R+"px",$.style.height=b+"px";if(B!==null)B.setSize($.width,$.height);this.setViewport(0,0,R,b)},this.getDrawingBufferSize=function(R){return R.set(w0*l0,f0*l0).floor()},this.setDrawingBufferSize=function(R,b,o){if(w0=R,f0=b,l0=o,$.width=Math.floor(R*o),$.height=Math.floor(b*o),B!==null)B.setSize($.width,$.height);this.setViewport(0,0,R,b)},this.setEffects=function(R){if(V===X9){i0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let b=0;b<R.length;b++)if(R[b].isOutputPass===!0){a0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(n)},this.getViewport=function(R){return R.copy(N6)},this.setViewport=function(R,b,o,l){if(R.isVector4)N6.set(R.x,R.y,R.z,R.w);else N6.set(R,b,o,l);L0.viewport(n.copy(N6).multiplyScalar(C6()).round())},this.getScissor=function(R){return R.copy(o0)},this.setScissor=function(R,b,o,l){if(R.isVector4)o0.set(R.x,R.y,R.z,R.w);else o0.set(R,b,o,l);L0.scissor(F0.copy(o0).multiplyScalar(C6()).round())},this.getScissorTest=function(){return O6},this.setScissorTest=function(R){L0.setScissorTest(O6=R)},this.setOpaqueSort=function(R){A0=R},this.setTransparentSort=function(R){B6=R},this.getClearColor=function(R){return R.copy(E0.getClearColor())},this.setClearColor=function(){E0.setClearColor(...arguments)},this.getClearAlpha=function(){return E0.getClearAlpha()},this.setClearAlpha=function(){E0.setClearAlpha(...arguments)},this.clear=function(R=!0,b=!0,o=!0){let l=0;if(R){let c=!1;if(h!==null){let R0=h.texture.format;c=L.has(R0)}if(c){let R0=h.texture.type,h0=z.has(R0),B0=E0.getClearColor(),_0=E0.getClearAlpha(),s0=B0.r,e0=B0.g,k6=B0.b;if(h0)D[0]=s0,D[1]=e0,D[2]=k6,D[3]=_0,x.clearBufferuiv(x.COLOR,0,D);else M[0]=s0,M[1]=e0,M[2]=k6,M[3]=_0,x.clearBufferiv(x.COLOR,0,M)}else l|=x.COLOR_BUFFER_BIT}if(b)l|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(o)l|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(l!==0)x.clear(l)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),w=R},this.dispose=function(){if($.removeEventListener("webglcontextlost",k0,!1),$.removeEventListener("webglcontextrestored",Y6,!1),$.removeEventListener("webglcontextcreationerror",p0,!1),B!==null)B.dispose();E0.dispose(),V0.dispose(),O0.dispose(),J6.dispose(),r0.dispose(),Q8.dispose(),d.dispose(),O.dispose(),H0.dispose(),M0.dispose(),U0.dispose(),j0.dispose(),j0.removeEventListener("sessionstart",UX),j0.removeEventListener("sessionend",YX),H7.stop()};function k0(R){R.preventDefault(),nQ("WebGLRenderer: Context Lost."),g=!0}function Y6(){nQ("WebGLRenderer: Context Restored."),g=!1;let R=T6.autoReset,b=e.enabled,o=e.autoUpdate,l=e.needsUpdate,c=e.type;I0(),T6.autoReset=R,e.enabled=b,e.autoUpdate=o,e.needsUpdate=l,e.type=c}function p0(R){i0("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function P0(R){let b=R.target;b.removeEventListener("dispose",P0),H6(b)}function H6(R){o6(R),r0.remove(R)}function o6(R){let b=r0.get(R).programs;if(b!==void 0){if(b.forEach(function(o){U0.releaseProgram(o)}),R.isShaderMaterial||R.isNodeMaterial)U0.releaseShaderCache(R)}}this.renderBufferDirect=function(R,b,o,l,c,R0){if(b===null)b=G6;let h0=c.isMesh&&c.matrixWorld.determinantAffine()<0,B0=DY(R,b,o,l,c);L0.setMaterial(l,h0);let _0=o.index,s0=1;if(l.wireframe===!0){if(_0=O.getWireframeAttribute(o),_0===void 0)return;s0=2}let e0=o.drawRange,k6=o.attributes.position,g0=e0.start*s0,V6=(e0.start+e0.count)*s0;if(R0!==null)g0=Math.max(g0,R0.start*s0),V6=Math.min(V6,(R0.start+R0.count)*s0);if(_0!==null)g0=Math.max(g0,0),V6=Math.min(V6,_0.count);else if(k6!==void 0&&k6!==null)g0=Math.max(g0,0),V6=Math.min(V6,k6.count);let l6=V6-g0;if(l6<0||l6===1/0)return;H0.setup(c,l,B0,o,_0);let h6,j6=v;if(_0!==null)h6=T.get(_0),j6=t,j6.setIndex(h6);if(c.isMesh)if(l.wireframe===!0)L0.setLineWidth(l.wireframeLinewidth*C6()),j6.setMode(x.LINES);else j6.setMode(x.TRIANGLES);else if(c.isLine){let D8=l.linewidth;if(D8===void 0)D8=1;if(L0.setLineWidth(D8*C6()),c.isLineSegments)j6.setMode(x.LINES);else if(c.isLineLoop)j6.setMode(x.LINE_LOOP);else j6.setMode(x.LINE_STRIP)}else if(c.isPoints)j6.setMode(x.POINTS);else if(c.isSprite)j6.setMode(x.TRIANGLES);if(c.isBatchedMesh)if(!W6.get("WEBGL_multi_draw")){let{_multiDrawStarts:D8,_multiDrawCounts:b0,_multiDrawCount:M8}=c,w6=_0?T.get(_0).bytesPerElement:1,G7=r0.get(l).currentProgram.getUniforms();for(let z8=0;z8<M8;z8++)G7.setValue(x,"_gl_DrawID",z8),j6.render(D8[z8]/w6,b0[z8])}else j6.renderMultiDraw(c._multiDrawStarts,c._multiDrawCounts,c._multiDrawCount);else if(c.isInstancedMesh)j6.renderInstances(g0,l6,c.count);else if(o.isInstancedBufferGeometry){let D8=o._maxInstanceCount!==void 0?o._maxInstanceCount:1/0,b0=Math.min(o.instanceCount,D8);j6.renderInstances(g0,l6,b0)}else j6.render(g0,l6)};function b8(R,b,o,l){if(w!==null&&R.isNodeMaterial)w.setObject(l,R);if(z0===!0)a.setState(R,o,!1);if(R.transparent===!0&&R.side===N8&&R.forceSinglePass===!1)R.side=L8,R.needsUpdate=!0,TQ(R,b,l),R.side=HQ,R.needsUpdate=!0,TQ(R,b,l),R.side=N8;else TQ(R,b,l)}this.compile=function(R,b,o=null){if(o===null)o=R;if(w!==null)w.renderStart(R,b,o);if(_=O0.get(o),_.init(b),k.push(_),o.traverseVisible(function(c){if(c.isLight&&c.layers.test(b.layers)){if(_.pushLight(c),c.castShadow)_.pushShadow(c)}}),R!==o)R.traverseVisible(function(c){if(c.isLight&&c.layers.test(b.layers)){if(_.pushLight(c),c.castShadow)_.pushShadow(c)}});if(_.setupLights(),w!==null)w.updateLights(_.state.lightsArray);if(T0=this.localClippingEnabled,z0=a.init(this.clippingPlanes,T0),z0===!0)a.setGlobalState(this.clippingPlanes,b);if(w!==null)e.render(_.state.shadowsArray,o,b);let l=new Set;if(R.traverse(function(c){if(!(c.isMesh||c.isPoints||c.isLine||c.isSprite))return;let R0=c.material;if(R0)if(Array.isArray(R0))for(let h0=0;h0<R0.length;h0++){let B0=R0[h0];b8(B0,o,b,c),l.add(B0)}else b8(R0,o,b,c),l.add(R0)}),_=k.pop(),w!==null)w.renderEnd();return l},this.compileAsync=function(R,b,o=null){let l=this.compile(R,b,o);return new Promise((c)=>{function R0(){if(l.forEach(function(h0){let _0=r0.get(h0).currentProgram;if(_0===void 0||_0.isReady())l.delete(h0)}),l.size===0){c(R);return}setTimeout(R0,10)}if(W6.get("KHR_parallel_shader_compile")!==null)R0();else setTimeout(R0,10)})};let kZ=null;function GY(R){if(kZ)kZ(R)}function UX(){H7.stop()}function YX(){H7.start()}let H7=new gU;if(H7.setAnimationLoop(GY),typeof self!=="undefined")H7.setContext(self);this.setAnimationLoop=function(R){kZ=R,j0.setAnimationLoop(R),R===null?H7.stop():H7.start()},j0.addEventListener("sessionstart",UX),j0.addEventListener("sessionend",YX),this.render=function(R,b){if(b!==void 0&&b.isCamera!==!0){i0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(w!==null)w.renderStart(R,b);let o=j0.enabled===!0&&j0.isPresenting===!0,l=B!==null&&(h===null||o)&&B.begin(S,h);if(R.matrixWorldAutoUpdate===!0)R.updateMatrixWorld();if(b.parent===null&&b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(j0.enabled===!0&&j0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(j0.cameraAutoUpdate===!0)j0.updateCamera(b);b=j0.getCamera()}if(R.isScene===!0)R.onBeforeRender(S,R,b,h);if(_=O0.get(R,k.length),_.init(b),_.state.textureUnits=J6.getTextureUnits(),k.push(_),S0.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera)G0.setFromArrayCamera(b);else K0.setFromProjectionMatrix(S0,aK,b.reversedDepth);if(T0=this.localClippingEnabled,z0=a.init(this.clippingPlanes,T0),C=V0.get(R,I.length),C.init(),I.push(C),this.info.render.frame++,j0.enabled===!0&&j0.isPresenting===!0){let h0=S.xr.getDepthSensingMesh();if(h0!==null)EZ(h0,b,-1/0,S.sortObjects)}if(EZ(R,b,0,S.sortObjects),C.finish(),w!==null)w.updateLights(_.state.lightsArray);if(S.sortObjects===!0)C.sort(A0,B6);if(F6=j0.enabled===!1||j0.isPresenting===!1||j0.hasDepthSensing()===!1,F6)E0.addToRenderList(C,R);if(this.info.autoReset===!0)this.info.reset();if(z0===!0)a.beginShadows();let c=_.state.shadowsArray;if(e.render(c,R,b),z0===!0)a.endShadows();if((l&&B.hasRenderPass())===!1){let{opaque:h0,transmissive:B0}=C;if(_.setupLights(),b.isArrayCamera){let _0=b.cameras;if(B0.length>0)for(let s0=0,e0=_0.length;s0<e0;s0++){let k6=_0[s0];qX(h0,B0,R,k6)}if(F6)E0.render(R);for(let s0=0,e0=_0.length;s0<e0;s0++){let k6=_0[s0];NX(C,R,k6,k6.viewport)}}else{if(B0.length>0)qX(h0,B0,R,b);if(F6)E0.render(R);NX(C,R,b)}}if(h!==null&&u===0)J6.updateMultisampleRenderTarget(h),J6.updateRenderTargetMipmap(h);if(l)B.end(S);if(R.isScene===!0)R.onAfterRender(S,R,b);if(H0.resetDefaultState(),i=-1,m=null,k.pop(),k.length>0){if(_=k[k.length-1],J6.setTextureUnits(_.state.textureUnits),z0===!0)a.setGlobalState(S.clippingPlanes,_.state.camera)}else _=null;if(I.pop(),I.length>0)C=I[I.length-1];else C=null;if(w!==null)w.renderEnd()};function EZ(R,b,o,l){if(R.visible===!1)return;if(R.layers.test(b.layers)){if(R.isGroup)o=R.renderOrder;else if(R.isLOD){if(R.autoUpdate===!0)R.update(b)}else if(R.isLight){if(_.pushLight(R),R.castShadow)_.pushShadow(R)}else if(R.isSprite){let h0=b.isArrayCamera?G0:K0;if(!R.frustumCulled||R.intersectsFrustum(h0)){if(l)u0.setFromMatrixPosition(R.matrixWorld).applyMatrix4(S0);let B0=d.update(R),_0=R.material;if(_0.visible)C.push(R,B0,_0,o,u0.z,null,b)}}else if(R.isMesh||R.isLine||R.isPoints){let h0=b.isArrayCamera?G0:K0;if(!R.frustumCulled||R.intersectsFrustum(h0)){let B0=d.update(R),_0=R.material;if(l){if(R.boundingSphere!==void 0){if(R.boundingSphere===null)R.computeBoundingSphere();u0.copy(R.boundingSphere.center)}else{if(B0.boundingSphere===null)B0.computeBoundingSphere();u0.copy(B0.boundingSphere.center)}u0.applyMatrix4(R.matrixWorld).applyMatrix4(S0)}if(Array.isArray(_0)){let s0=B0.groups;for(let e0=0,k6=s0.length;e0<k6;e0++){let g0=s0[e0],V6=_0[g0.materialIndex];if(V6&&V6.visible)C.push(R,B0,V6,o,u0.z,g0,b)}}else if(_0.visible)C.push(R,B0,_0,o,u0.z,null,b)}}}let R0=R.children;for(let h0=0,B0=R0.length;h0<B0;h0++)EZ(R0[h0],b,o,l)}function NX(R,b,o,l){let{opaque:c,transmissive:R0,transparent:h0}=R;if(_.setupLightsView(o),z0===!0)a.setGlobalState(S.clippingPlanes,o);if(l)L0.viewport(n.copy(l));if(c.length>0)v$(c,b,o);if(R0.length>0)v$(R0,b,o);if(h0.length>0)v$(h0,b,o);L0.buffers.depth.setTest(!0),L0.buffers.depth.setMask(!0),L0.buffers.color.setMask(!0),L0.setPolygonOffset(!1)}function qX(R,b,o,l){if((o.isScene===!0?o.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[l.id]===void 0){let g0=W6.has("EXT_color_buffer_half_float")||W6.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[l.id]=new l8(1,1,{generateMipmaps:!0,type:g0?z9:X9,minFilter:VQ,samples:Math.max(4,s6.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:E6.workingColorSpace})}let R0=_.state.transmissionRenderTarget[l.id],h0=l.viewport||n;R0.setSize(h0.z*S.transmissionResolutionScale,h0.w*S.transmissionResolutionScale);let B0=S.getRenderTarget(),_0=S.getActiveCubeFace(),s0=S.getActiveMipmapLevel();if(S.setRenderTarget(R0),S.getClearColor(s),J0=S.getClearAlpha(),J0<1)S.setClearColor(16777215,0.5);if(S.clear(),F6)E0.render(o);let e0=S.toneMapping;S.toneMapping=D9;let k6=l.viewport;if(l.viewport!==void 0)l.viewport=void 0;if(_.setupLightsView(l),z0===!0)a.setGlobalState(S.clippingPlanes,l);if(v$(R,o,l),J6.updateMultisampleRenderTarget(R0),J6.updateRenderTargetMipmap(R0),W6.has("WEBGL_multisampled_render_to_texture")===!1){let g0=!1;for(let V6=0,l6=b.length;V6<l6;V6++){let h6=b[V6],{object:j6,geometry:D8,material:b0,group:M8}=h6;if(b0.side===N8&&j6.layers.test(l.layers)){let w6=b0.side;b0.side=L8,b0.needsUpdate=!0,FX(j6,o,l,D8,b0,M8),b0.side=w6,b0.needsUpdate=!0,g0=!0}}if(g0===!0)J6.updateMultisampleRenderTarget(R0),J6.updateRenderTargetMipmap(R0)}if(S.setRenderTarget(B0,_0,s0),S.setClearColor(s,J0),k6!==void 0)l.viewport=k6;S.toneMapping=e0}function v$(R,b,o){let l=b.isScene===!0?b.overrideMaterial:null;for(let c=0,R0=R.length;c<R0;c++){let h0=R[c],{object:B0,geometry:_0,group:s0}=h0,e0=h0.material;if(e0.allowOverride===!0&&l!==null)e0=l;if(B0.layers.test(o.layers))FX(B0,b,o,_0,e0,s0)}}function FX(R,b,o,l,c,R0){if(w!==null&&c.isNodeMaterial)w.setObject(R,c);if(R.onBeforeRender(S,b,o,l,c,R0),R.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),c.onBeforeRender(S,b,o,l,R,R0),c.transparent===!0&&c.side===N8&&c.forceSinglePass===!1)c.side=L8,c.needsUpdate=!0,S.renderBufferDirect(o,b,l,c,R,R0),c.side=HQ,c.needsUpdate=!0,S.renderBufferDirect(o,b,l,c,R,R0),c.side=N8;else S.renderBufferDirect(o,b,l,c,R,R0);R.onAfterRender(S,b,o,l,c,R0)}function HX(R){let b=0;for(let o of R)if(o.texture!==null)b++;return b}function TQ(R,b,o){if(b.isScene!==!0)b=G6;let l=r0.get(R),c=_.state.lights,R0=_.state.shadowsArray,h0=c.state.version,B0=U0.getParameters(R,c.state,R0,b,o,_.state.lightProbeGridArray),_0=U0.getProgramCacheKey(B0),s0=l.programs;l.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?b.environment:null,l.fog=b.fog;let e0=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;if(l.envMap=Q8.get(R.envMap||l.environment,e0),l.envMapRotation=l.environment!==null&&R.envMap===null?b.environmentRotation:R.envMapRotation,s0===void 0)R.addEventListener("dispose",P0),s0=new Map,l.programs=s0,l.programVariants=new Map;let k6=s0.get(_0);if(k6!==void 0){if(l.currentProgram===k6&&l.lightsStateVersion===h0)return VX(R,B0),k6}else{if(B0.uniforms=U0.getUniforms(R),w!==null&&R.isNodeMaterial)w.build(R,o,B0);R.onBeforeCompile(B0,S),k6=U0.acquireProgram(B0,_0),s0.set(_0,k6),l.uniforms=B0.uniforms}let g0=l.uniforms;if(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)g0.clippingPlanes=a.uniform;if(VX(R,B0),l.needsLights=kY(R),l.lightsStateVersion=h0,l.needsLights)g0.ambientLightColor.value=c.state.ambient,g0.sunLights.value=c.state.sun,g0.sunLightShadows.value=c.state.sunShadow,g0.directionalLights.value=c.state.directional,g0.directionalLightShadows.value=c.state.directionalShadow,g0.spotLights.value=c.state.spot,g0.spotLightShadows.value=c.state.spotShadow,g0.rectAreaLights.value=c.state.rectArea,g0.ltc_1.value=c.state.rectAreaLTC1,g0.ltc_2.value=c.state.rectAreaLTC2,g0.pointLights.value=c.state.point,g0.pointLightShadows.value=c.state.pointShadow,g0.hemisphereLights.value=c.state.hemi,g0.sunShadowMatrix.value=c.state.sunShadowMatrix,g0.sunShadowCascade.value=c.state.sunShadowCascade,g0.directionalShadowMatrix.value=c.state.directionalShadowMatrix,g0.spotLightMatrix.value=c.state.spotLightMatrix,g0.spotLightMap.value=c.state.spotLightMap,g0.pointShadowMatrix.value=c.state.pointShadowMatrix;return l.numLightProbeGrids=HX(_.state.lightProbeGridArray),l.currentProgram=k6,l.uniformsList=null,k6}function VY(R,b,o,l,c){let R0=r0.get(R),h0=R0.currentProgram.id+","+l+","+c,B0=R0.programVariants.get(h0);if(B0===void 0)B0=TQ(R,b,o),R0.programVariants.set(h0,B0);else R0.currentProgram=B0,R0.uniformsList=null,R0.outputColorSpace=l,R0.toneMapping=c;return B0}function GX(R){if(R.uniformsList===null){let b=R.currentProgram.getUniforms();R.uniformsList=O$.seqWithValue(b.seq,R.uniforms)}return R.uniformsList}function VX(R,b){let o=r0.get(R);o.outputColorSpace=b.outputColorSpace,o.batching=b.batching,o.batchingColor=b.batchingColor,o.instancing=b.instancing,o.instancingColor=b.instancingColor,o.instancingMorph=b.instancingMorph,o.skinning=b.skinning,o.morphTargets=b.morphTargets,o.morphNormals=b.morphNormals,o.morphColors=b.morphColors,o.morphTargetsCount=b.morphTargetsCount,o.numClippingPlanes=b.numClippingPlanes,o.numIntersection=b.numClipIntersection,o.vertexAlphas=b.vertexAlphas,o.vertexTangents=b.vertexTangents,o.toneMapping=b.toneMapping}function DY(R,b,o,l,c){if(b.isScene!==!0)b=G6;J6.resetTextureUnits();let R0=b.fog,h0=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?b.environment:null,B0=h===null?S.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:E6.workingColorSpace,_0=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,s0=Q8.get(l.envMap||h0,_0),e0=l.vertexColors===!0&&!!o.attributes.color&&o.attributes.color.itemSize===4,k6=!!o.attributes.tangent&&(!!l.normalMap||l.anisotropy>0),g0=!!o.morphAttributes.position,V6=!!o.morphAttributes.normal,l6=!!o.morphAttributes.color,h6=D9;if(l.toneMapped){if(h===null||h.isXRRenderTarget===!0)h6=S.toneMapping}let j6=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,D8=j6!==void 0?j6.length:0,b0=r0.get(l),M8=_.state.lights;if(z0===!0){if(T0===!0||R!==m){let g6=R===m&&l.id===i;a.setState(l,R,g6)}}let w6=!1,G7=!1;if(l.version===b0.__version){if(b0.needsLights&&b0.lightsStateVersion!==M8.state.version)w6=!0;else if(c.isBatchedMesh&&b0.batching===!1)w6=!0;else if(!c.isBatchedMesh&&b0.batching===!0)w6=!0;else if(c.isBatchedMesh&&b0.batchingColor===!0&&c._colorsTexture===null)w6=!0;else if(c.isBatchedMesh&&b0.batchingColor===!1&&c._colorsTexture!==null)w6=!0;else if(c.isInstancedMesh&&b0.instancing===!1)w6=!0;else if(!c.isInstancedMesh&&b0.instancing===!0)w6=!0;else if(c.isSkinnedMesh&&b0.skinning===!1)w6=!0;else if(!c.isSkinnedMesh&&b0.skinning===!0)w6=!0;else if(c.isInstancedMesh&&b0.instancingColor===!0&&c.instanceColor===null)w6=!0;else if(c.isInstancedMesh&&b0.instancingColor===!1&&c.instanceColor!==null)w6=!0;else if(c.isInstancedMesh&&b0.instancingMorph===!0&&c.morphTexture===null)w6=!0;else if(c.isInstancedMesh&&b0.instancingMorph===!1&&c.morphTexture!==null)w6=!0;else if(b0.envMap!==s0)w6=!0;else if(l.fog===!0&&b0.fog!==R0)w6=!0;else if(b0.numClippingPlanes!==void 0&&(b0.numClippingPlanes!==a.numPlanes||b0.numIntersection!==a.numIntersection))w6=!0;else if(b0.vertexAlphas!==e0)w6=!0;else if(b0.vertexTangents!==k6)w6=!0;else if(b0.morphTargets!==g0)w6=!0;else if(b0.morphNormals!==V6)w6=!0;else if(b0.morphColors!==l6)w6=!0;else if(b0.morphTargetsCount!==D8)w6=!0;else if(b0.numLightProbeGrids!==HX(_.state.lightProbeGridArray))w6=!0;else if(b0.outputColorSpace!==B0||b0.toneMapping!==h6)G7=!0}else w6=!0,b0.__version=l.version;let z8=b0.currentProgram;if(w6===!0||G7===!0){if(z8=G7===!0?VY(l,b,c,B0,h6):TQ(l,b,c),w&&l.isNodeMaterial)w.onUpdateProgram(l,z8,b0)}let y$=!1,n9=!1,V7=!1,P6=z8.getUniforms(),X8=b0.uniforms;if(L0.useProgram(z8.program))y$=!0,n9=!0,V7=!0;if(l.id!==i)i=l.id,n9=!0;if(y$||m!==R){if(L0.buffers.depth.getReversed()&&R.reversedDepth!==!0)R._reversedDepth=!0,R.updateProjectionMatrix();P6.setValue(x,"projectionMatrix",R.projectionMatrix),P6.setValue(x,"viewMatrix",R.matrixWorldInverse);let $8=P6.map.cameraPosition;if($8!==void 0)$8.setValue(x,c0.setFromMatrixPosition(R.matrixWorld));if(s6.logarithmicDepthBuffer)P6.setValue(x,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2));if(l.isMeshPhongMaterial||l.isMeshToonMaterial||l.isMeshLambertMaterial||l.isMeshBasicMaterial||l.isMeshStandardMaterial||l.isShaderMaterial)P6.setValue(x,"isOrthographic",R.isOrthographicCamera===!0);if(m!==R)m=R,n9=!0,V7=!0}if(b0.needsLights){if(M8.state.sunShadowMap.length>0)P6.setValue(x,"sunShadowMap",M8.state.sunShadowMap,J6);if(M8.state.directionalShadowMap.length>0)P6.setValue(x,"directionalShadowMap",M8.state.directionalShadowMap,J6);if(M8.state.spotShadowMap.length>0)P6.setValue(x,"spotShadowMap",M8.state.spotShadowMap,J6);if(M8.state.pointShadowMap.length>0)P6.setValue(x,"pointShadowMap",M8.state.pointShadowMap,J6)}if(c.isSkinnedMesh){P6.setOptional(x,c,"bindMatrix"),P6.setOptional(x,c,"bindMatrixInverse");let g6=c.skeleton;if(g6){if(g6.boneTexture===null)g6.computeBoneTexture();P6.setValue(x,"boneTexture",g6.boneTexture,J6)}}if(c.isBatchedMesh){if(P6.setOptional(x,c,"batchingTexture"),P6.setValue(x,"batchingTexture",c._matricesTexture,J6),P6.setOptional(x,c,"batchingIdTexture"),P6.setValue(x,"batchingIdTexture",c._indirectTexture,J6),P6.setOptional(x,c,"batchingColorTexture"),c._colorsTexture!==null)P6.setValue(x,"batchingColorTexture",c._colorsTexture,J6)}let Q9=o.morphAttributes;if(Q9.position!==void 0||Q9.normal!==void 0||Q9.color!==void 0)n0.update(c,o,z8);if(n9||b0.receiveShadow!==c.receiveShadow)b0.receiveShadow=c.receiveShadow,P6.setValue(x,"receiveShadow",c.receiveShadow);if((l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial)&&l.envMap===null&&b.environment!==null)X8.envMapIntensity.value=b.environmentIntensity;if(X8.dfgLUT!==void 0)X8.dfgLUT.value=jV();if(n9){if(P6.setValue(x,"toneMappingExposure",S.toneMappingExposure),b0.needsLights)zY(X8,V7);if(R0&&l.fog===!0)$0.refreshFogUniforms(X8,R0);if($0.refreshMaterialUniforms(X8,l,l0,f0,_.state.transmissionRenderTarget[R.id]),b0.needsLights&&b0.numLightProbeGrids>0){let g6=P,$8=0;for(let q9 of _.state.lightProbeGridArray){if(q9.texture===null)continue;g6.textures[$8]=q9.texture,g6.min[$8]=q9.boundingBox.min,g6.max[$8]=q9.boundingBox.max,g6.resolution[$8]=q9.resolution,g6.intensity[$8]=q9.intensity,$8++}for(let q9 in g6)g6[q9].length=$8;X8.probesSH.value=g6.textures,X8.probesMin.value=g6.min,X8.probesMax.value=g6.max,X8.probesResolution.value=g6.resolution,X8.probesIntensity.value=g6.intensity}O$.upload(x,GX(b0),X8,J6)}if(l.isShaderMaterial&&l.uniformsNeedUpdate===!0)O$.upload(x,GX(b0),X8,J6),l.uniformsNeedUpdate=!1;if(l.isSpriteMaterial)P6.setValue(x,"center",c.center);if(P6.setValue(x,"modelViewMatrix",c.modelViewMatrix),P6.setValue(x,"normalMatrix",c.normalMatrix),P6.setValue(x,"modelMatrix",c.matrixWorld),l.uniformsGroups!==void 0){let g6=l.uniformsGroups;for(let $8=0,q9=g6.length;$8<q9;$8++){let zX=g6[$8];M0.update(zX,z8),M0.bind(zX,z8)}}return z8}function zY(R,b){R.ambientLightColor.needsUpdate=b,R.sunLights.needsUpdate=b,R.sunLightShadows.needsUpdate=b,R.directionalLights.needsUpdate=b,R.directionalLightShadows.needsUpdate=b,R.pointLights.needsUpdate=b,R.pointLightShadows.needsUpdate=b,R.spotLights.needsUpdate=b,R.spotLightShadows.needsUpdate=b,R.rectAreaLights.needsUpdate=b,R.hemisphereLights.needsUpdate=b}function kY(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return p},this.getActiveMipmapLevel=function(){return u},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(R,b,o){let l=r0.get(R);if(l.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,l.__autoAllocateDepthBuffer===!1)l.__useRenderToTexture=!1;r0.get(R.texture).__webglTexture=b,r0.get(R.depthTexture).__webglTexture=l.__autoAllocateDepthBuffer?void 0:o,l.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,b){let o=r0.get(R);o.__webglFramebuffer=b,o.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(R,b=0,o=0){h=R,p=b,u=o;let l=null,c=!1,R0=!1;if(R){let B0=r0.get(R);if(B0.__useDefaultFramebuffer!==void 0){L0.bindFramebuffer(x.FRAMEBUFFER,B0.__webglFramebuffer),n.copy(R.viewport),F0.copy(R.scissor),q0=R.scissorTest,L0.viewport(n),L0.scissor(F0),L0.setScissorTest(q0),i=-1;return}else if(B0.__webglFramebuffer===void 0)J6.setupRenderTarget(R);else if(B0.__hasExternalTextures)J6.rebindTextures(R,r0.get(R.texture).__webglTexture,r0.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let e0=R.depthTexture;if(B0.__boundDepthTexture!==e0){if(e0!==null&&r0.has(e0)&&(R.width!==e0.image.width||R.height!==e0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J6.setupDepthRenderbuffer(R)}}let _0=R.texture;if(_0.isData3DTexture||_0.isDataArrayTexture||_0.isCompressedArrayTexture)R0=!0;let s0=r0.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget){if(Array.isArray(s0[b]))l=s0[b][o];else l=s0[b];c=!0}else if(R.samples>0&&J6.useMultisampledRTT(R)===!1)l=r0.get(R).__webglMultisampledFramebuffer;else if(Array.isArray(s0))l=s0[o];else l=s0;n.copy(R.viewport),F0.copy(R.scissor),q0=R.scissorTest}else n.copy(N6).multiplyScalar(l0).round(),F0.copy(o0).multiplyScalar(l0).round(),q0=O6;if(o!==0)l=f;if(L0.bindFramebuffer(x.FRAMEBUFFER,l))L0.drawBuffers(R,l);if(L0.viewport(n),L0.scissor(F0),L0.setScissorTest(q0),c){let B0=r0.get(R.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+b,B0.__webglTexture,o)}else if(R0){let B0=b;for(let _0=0;_0<R.textures.length;_0++){let s0=r0.get(R.textures[_0]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+_0,s0.__webglTexture,o,B0)}}else if(R!==null&&o!==0){let B0=r0.get(R.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,B0.__webglTexture,o)}i=-1};function DX(R){let b=r0.get(R);if(b.__readFormat!==R.format||b.__readType!==R.type)b.__readFormat=R.format,b.__readType=R.type,b.__formatReadable=s6.textureFormatReadable(R.format),b.__typeReadable=s6.textureTypeReadable(R.type);return b}if(this.readRenderTargetPixels=function(R,b,o,l,c,R0,h0,B0=0){if(!(R&&R.isWebGLRenderTarget)){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _0=r0.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&h0!==void 0)_0=_0[h0];if(Array.isArray(_0))_0=_0[0];if(_0){let s0=L0.getBoundFramebuffer(x.READ_FRAMEBUFFER);L0.bindFramebuffer(x.READ_FRAMEBUFFER,_0);try{let e0=R.textures[B0],k6=e0.format,g0=e0.type;if(R.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+B0);let V6=DX(e0);if(V6.__formatReadable===!1){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(V6.__typeReadable===!1){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(b>=0&&b<=R.width-l&&(o>=0&&o<=R.height-c))x.readPixels(b,o,l,c,X0.convert(k6),X0.convert(g0),R0)}finally{L0.bindFramebuffer(x.READ_FRAMEBUFFER,s0)}}},this.readRenderTargetPixelsAsync=async function(R,b,o,l,c,R0,h0,B0=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _0=r0.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&h0!==void 0)_0=_0[h0];if(Array.isArray(_0))_0=_0[0];if(_0)if(b>=0&&b<=R.width-l&&(o>=0&&o<=R.height-c)){let s0=L0.getBoundFramebuffer(x.READ_FRAMEBUFFER);L0.bindFramebuffer(x.READ_FRAMEBUFFER,_0);let e0=R.textures[B0],k6=e0.format,g0=e0.type;if(R.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+B0);let V6=DX(e0);if(V6.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(V6.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let l6=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,l6),x.bufferData(x.PIXEL_PACK_BUFFER,R0.byteLength,x.STREAM_READ),x.readPixels(b,o,l,c,X0.convert(k6),X0.convert(g0),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),L0.bindFramebuffer(x.READ_FRAMEBUFFER,s0);let h6=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await JU(x,h6,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,l6),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,R0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(l6),x.deleteSync(h6),R0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,b=null,o=0){let l=Math.pow(2,-o),c=Math.floor(R.image.width*l),R0=Math.floor(R.image.height*l),h0=b!==null?b.x:0,B0=b!==null?b.y:0;J6.setTexture2D(R,0),L0.activeTexture(x.TEXTURE0),x.copyTexSubImage2D(x.TEXTURE_2D,o,0,0,h0,B0,c,R0),L0.unbindTexture()},this.copyTextureToTexture=function(R,b,o=null,l=null,c=0,R0=0){let h0,B0,_0,s0,e0,k6,g0,V6,l6,h6=R.isCompressedTexture?R.mipmaps[R0]:R.image;if(o!==null)h0=o.max.x-o.min.x,B0=o.max.y-o.min.y,_0=o.isBox3?o.max.z-o.min.z:1,s0=o.min.x,e0=o.min.y,k6=o.isBox3?o.min.z:0;else{let P6=Math.pow(2,-c);if(h0=Math.floor(R.width*P6),B0=Math.floor(R.height*P6),R.isDataArrayTexture)_0=h6.depth;else if(R.isData3DTexture)_0=Math.floor(h6.depth*P6);else _0=1;s0=0,e0=0,k6=0}if(l!==null)g0=l.x,V6=l.y,l6=l.z;else g0=0,V6=0,l6=0;let j6=X0.convert(b.format),D8=X0.convert(b.type),b0;if(b.isData3DTexture)J6.setTexture3D(b,0),b0=x.TEXTURE_3D;else if(b.isDataArrayTexture||b.isCompressedArrayTexture)J6.setTexture2DArray(b,0),b0=x.TEXTURE_2D_ARRAY;else J6.setTexture2D(b,0),b0=x.TEXTURE_2D;L0.activeTexture(x.TEXTURE0),L0.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,b.flipY),L0.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),L0.pixelStorei(x.UNPACK_ALIGNMENT,b.unpackAlignment);let M8=L0.getParameter(x.UNPACK_ROW_LENGTH),w6=L0.getParameter(x.UNPACK_IMAGE_HEIGHT),G7=L0.getParameter(x.UNPACK_SKIP_PIXELS),z8=L0.getParameter(x.UNPACK_SKIP_ROWS),y$=L0.getParameter(x.UNPACK_SKIP_IMAGES);L0.pixelStorei(x.UNPACK_ROW_LENGTH,h6.width),L0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,h6.height),L0.pixelStorei(x.UNPACK_SKIP_PIXELS,s0),L0.pixelStorei(x.UNPACK_SKIP_ROWS,e0),L0.pixelStorei(x.UNPACK_SKIP_IMAGES,k6);let n9=R.isDataArrayTexture||R.isData3DTexture,V7=b.isDataArrayTexture||b.isData3DTexture;if(R.isDepthTexture){let P6=r0.get(R),X8=r0.get(b),Q9=r0.get(P6.__renderTarget),g6=r0.get(X8.__renderTarget);L0.bindFramebuffer(x.READ_FRAMEBUFFER,Q9.__webglFramebuffer),L0.bindFramebuffer(x.DRAW_FRAMEBUFFER,g6.__webglFramebuffer);for(let $8=0;$8<_0;$8++){if(n9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,r0.get(R).__webglTexture,c,k6+$8),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,r0.get(b).__webglTexture,R0,l6+$8);x.blitFramebuffer(s0,e0,s0+h0,e0+B0,g0,V6,g0+h0,V6+B0,x.DEPTH_BUFFER_BIT,x.NEAREST)}L0.bindFramebuffer(x.READ_FRAMEBUFFER,null),L0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(c!==0||R.isRenderTargetTexture||r0.has(R)){let P6=r0.get(R),X8=r0.get(b);L0.bindFramebuffer(x.READ_FRAMEBUFFER,j),L0.bindFramebuffer(x.DRAW_FRAMEBUFFER,y);for(let Q9=0;Q9<_0;Q9++){if(n9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,P6.__webglTexture,c,k6+Q9);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,P6.__webglTexture,c);if(V7)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,X8.__webglTexture,R0,l6+Q9);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,X8.__webglTexture,R0);if(c!==0)x.blitFramebuffer(s0,e0,s0+h0,e0+B0,g0,V6,g0+h0,V6+B0,x.COLOR_BUFFER_BIT,x.NEAREST);else if(V7)x.copyTexSubImage3D(b0,R0,g0,V6,l6+Q9,s0,e0,h0,B0);else x.copyTexSubImage2D(b0,R0,g0,V6,s0,e0,h0,B0)}L0.bindFramebuffer(x.READ_FRAMEBUFFER,null),L0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(V7)if(R.isDataTexture||R.isData3DTexture)x.texSubImage3D(b0,R0,g0,V6,l6,h0,B0,_0,j6,D8,h6.data);else if(b.isCompressedArrayTexture)x.compressedTexSubImage3D(b0,R0,g0,V6,l6,h6.width,h6.height,_0,j6,h6.data);else x.texSubImage3D(b0,R0,g0,V6,l6,h0,B0,_0,j6,D8,h6);else if(R.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,R0,g0,V6,h0,B0,j6,D8,h6.data);else if(R.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,R0,g0,V6,h6.width,h6.height,j6,h6.data);else x.texSubImage2D(x.TEXTURE_2D,R0,g0,V6,h0,B0,j6,D8,h6);if(L0.pixelStorei(x.UNPACK_ROW_LENGTH,M8),L0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,w6),L0.pixelStorei(x.UNPACK_SKIP_PIXELS,G7),L0.pixelStorei(x.UNPACK_SKIP_ROWS,z8),L0.pixelStorei(x.UNPACK_SKIP_IMAGES,y$),R0===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0)x.generateMipmap(b0);L0.unbindTexture()},this.initRenderTarget=function(R){if(r0.get(R).__webglFramebuffer===void 0)J6.setupRenderTarget(R)},this.initTexture=function(R){if(R.isCubeTexture)J6.setTextureCube(R,0);else if(R.isData3DTexture)J6.setTexture3D(R,0);else if(R.isDataArrayTexture||R.isCompressedArrayTexture)J6.setTexture2DArray(R,0);else J6.setTexture2D(R,0);L0.unbindTexture()},this.resetState=function(){p=0,u=0,h=null,L0.reset(),H0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return aK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(Q){this._outputColorSpace=Q;let $=this.getContext();$.drawingBufferColorSpace=E6._getDrawingBufferColorSpace(Q),$.unpackColorSpace=E6._getUnpackColorSpace()}}var w8={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},d0=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +ℳ 200",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+ℳ 100 Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],K1=[0,50,100,200],R$=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra ℳ 200.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras ℳ 200.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras ℳ 150.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas ℳ 75.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas ℳ 25 por cada casa y ℳ 100 por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das ℳ 25 a cada jugador.",action:"payEach",amount:25}],B$=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras ℳ 200.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras ℳ 100.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas ℳ 50.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras ℳ 30 de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras ℳ 50.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas ℳ 100.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras ℳ 100.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas ℳ 50.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: ℳ 40 por casa y ℳ 115 por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra ℳ 200.",action:"moveTo",target:0}],p9=[{id:"green",label:"Verde",color:"#2ca657",hex:2926167},{id:"blue",label:"Azul",color:"#4c8ed1",hex:5017297},{id:"purple",label:"Morado",color:"#7564b3",hex:7693491},{id:"pink",label:"Rosa",color:"#cc6690",hex:13395600},{id:"orange",label:"Naranja",color:"#df8330",hex:14648112},{id:"teal",label:"Turquesa",color:"#2ba0a3",hex:2859171}],Y9=[{id:"tophat",emoji:"\uD83C\uDFA9",label:"Sombrero de Copa",color:"#2ca657",hex:2926167},{id:"dog",emoji:"\uD83D\uDC15",label:"Perrito Scottie",color:"#4c8ed1",hex:5017297},{id:"car",emoji:"\uD83C\uDFCE️",label:"Coche Clásico",color:"#7564b3",hex:7693491},{id:"ship",emoji:"\uD83D\uDEA2",label:"Barco Acorazado",color:"#cc6690",hex:13395600},{id:"boot",emoji:"\uD83E\uDD7E",label:"Bota Clásica",color:"#df8330",hex:14648112},{id:"thimble",emoji:"\uD83E\uDEA1",label:"Dedal de Plata",color:"#2ba0a3",hex:2859171},{id:"cat",emoji:"\uD83D\uDC08",label:"Gato",color:"#2ca657",hex:2926167},{id:"penguin",emoji:"\uD83D\uDC27",label:"Pingüino",color:"#4c8ed1",hex:5017297},{id:"duck",emoji:"\uD83E\uDD86",label:"Patito",color:"#7564b3",hex:7693491},{id:"dino",emoji:"\uD83E\uDD96",label:"T-Rex",color:"#cc6690",hex:13395600},{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna Nazarena",color:"#df8330",hex:14648112},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco",color:"#2ba0a3",hex:2859171}];var X1={type:"change"},y5={type:"start"},U1={type:"end"},tJ=new T7,W1=new g8,vV=Math.cos(70*u8.DEG2RAD),K8=new A,_8=2*Math.PI,I6={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},v5=0.000001;class f5 extends cJ{constructor(Q,$=null){super(Q,$);if(this.state=I6.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:r9.ROTATE,MIDDLE:r9.DOLLY,RIGHT:r9.PAN},this.touches={ONE:t9.ROTATE,TWO:t9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new d8,this._lastTargetPosition=new A,this._quat=new d8().setFromUnitVectors(Q.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new k$,this._sphericalDelta=new k$,this._scale=1,this._panOffset=new A,this._rotateStart=new r,this._rotateEnd=new r,this._rotateDelta=new r,this._panStart=new r,this._panEnd=new r,this._panDelta=new r,this._dollyStart=new r,this._dollyEnd=new r,this._dollyDelta=new r,this._dollyDirection=new A,this._mouse=new r,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fV.bind(this),this._onPointerDown=yV.bind(this),this._onPointerUp=hV.bind(this),this._onContextMenu=dV.bind(this),this._onMouseWheel=gV.bind(this),this._onKeyDown=pV.bind(this),this._onTouchStart=mV.bind(this),this._onTouchMove=uV.bind(this),this._onMouseDown=bV.bind(this),this._onMouseMove=xV.bind(this),this._interceptControlDown=lV.bind(this),this._interceptControlUp=cV.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(Q){if(this._cursorStyle=Q,Q==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(Q){super.connect(Q),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=I6.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(Q){Q.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=Q}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(X1),this.update(),this.state=I6.NONE}pan(Q,$){this._pan(Q,$),this.update()}dollyIn(Q){this._dollyIn(Q),this.update()}dollyOut(Q){this._dollyOut(Q),this.update()}rotateLeft(Q){this._rotateLeft(Q),this.update()}rotateUp(Q){this._rotateUp(Q),this.update()}update(Q=null){let $=this.object.position;if(K8.copy($).sub(this.target),K8.applyQuaternion(this._quat),this._spherical.setFromVector3(K8),this.autoRotate&&this.state===I6.NONE)this._rotateLeft(this._getAutoRotationAngle(Q));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let J=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite(J)&&isFinite(Z)){if(J<-Math.PI)J+=_8;else if(J>Math.PI)J-=_8;if(Z<-Math.PI)Z+=_8;else if(Z>Math.PI)Z-=_8;if(J<=Z)this._spherical.theta=Math.max(J,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(J+Z)/2?Math.max(J,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=X!=this._spherical.radius}if(K8.setFromSpherical(this._spherical),K8.applyQuaternion(this._quatInverse),$.copy(this.target).add(K8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let W=K8.length();X=this._clampDistance(W*this._scale);let Y=W-X;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),K=!!Y}else if(this.object.isOrthographicCamera){let W=new A(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=Y!==this.object.zoom;let U=new A(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(W),this.object.updateMatrixWorld(),X=K8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(tJ.origin.copy(this.object.position),tJ.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tJ.direction))<vV)this.object.lookAt(this.target);else W1.setFromNormalAndCoplanarPoint(this.object.up,this.target),tJ.intersectPlane(W1,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>v5||8*(1-this._lastQuaternion.dot(this.object.quaternion))>v5||this._lastTargetPosition.distanceToSquared(this.target)>v5)return this.dispatchEvent(X1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(Q){if(Q!==null)return _8/60*this.autoRotateSpeed*Q;else return _8/60/60*this.autoRotateSpeed}_getZoomScale(Q){let $=Math.abs(Q*0.01);return Math.pow(0.95,this.zoomSpeed*$)}_rotateLeft(Q){this._sphericalDelta.theta-=Q}_rotateUp(Q){this._sphericalDelta.phi-=Q}_panLeft(Q,$){K8.setFromMatrixColumn($,0),K8.multiplyScalar(-Q),this._panOffset.add(K8)}_panUp(Q,$){if(this.screenSpacePanning===!0)K8.setFromMatrixColumn($,1);else K8.setFromMatrixColumn($,0),K8.crossVectors(this.object.up,K8);K8.multiplyScalar(Q),this._panOffset.add(K8)}_pan(Q,$){let J=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;K8.copy(Z).sub(this.target);let K=K8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*Q*K/J.clientHeight,this.object.matrix),this._panUp(2*$*K/J.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(Q*(this.object.right-this.object.left)/this.object.zoom/J.clientWidth,this.object.matrix),this._panUp($*(this.object.top-this.object.bottom)/this.object.zoom/J.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(Q){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=Q;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(Q){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=Q;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(Q,$){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let J=this.domElement.getBoundingClientRect(),Z=Q-J.left,K=$-J.top,X=J.width,W=J.height;this._mouse.x=Z/X*2-1,this._mouse.y=-(K/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(Q){return Math.max(this.minDistance,Math.min(this.maxDistance,Q))}_handleMouseDownRotate(Q){this._rotateStart.set(Q.clientX,Q.clientY)}_handleMouseDownDolly(Q){this._updateZoomParameters(Q.clientX,Q.clientY),this._dollyStart.set(Q.clientX,Q.clientY)}_handleMouseDownPan(Q){this._panStart.set(Q.clientX,Q.clientY)}_handleMouseMoveRotate(Q){this._rotateEnd.set(Q.clientX,Q.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let $=this.domElement;this._rotateLeft(_8*this._rotateDelta.x/$.clientHeight),this._rotateUp(_8*this._rotateDelta.y/$.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(Q){if(this._dollyEnd.set(Q.clientX,Q.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(Q){this._panEnd.set(Q.clientX,Q.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(Q){if(this._updateZoomParameters(Q.clientX,Q.clientY),Q.deltaY<0)this._dollyIn(this._getZoomScale(Q.deltaY));else if(Q.deltaY>0)this._dollyOut(this._getZoomScale(Q.deltaY));this.update()}_handleKeyDown(Q){let $=!1;switch(Q.code){case this.keys.UP:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate)this._rotateUp(_8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);$=!0;break;case this.keys.BOTTOM:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate)this._rotateUp(-_8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);$=!0;break;case this.keys.LEFT:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate)this._rotateLeft(_8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);$=!0;break;case this.keys.RIGHT:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate)this._rotateLeft(-_8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);$=!0;break}if($)Q.preventDefault(),this.update()}_handleTouchStartRotate(Q){if(this._pointers.length===1)this._rotateStart.set(Q.pageX,Q.pageY);else{let $=this._getSecondPointerPosition(Q),J=0.5*(Q.pageX+$.x),Z=0.5*(Q.pageY+$.y);this._rotateStart.set(J,Z)}}_handleTouchStartPan(Q){if(this._pointers.length===1)this._panStart.set(Q.pageX,Q.pageY);else{let $=this._getSecondPointerPosition(Q),J=0.5*(Q.pageX+$.x),Z=0.5*(Q.pageY+$.y);this._panStart.set(J,Z)}}_handleTouchStartDolly(Q){let $=this._getSecondPointerPosition(Q),J=Q.pageX-$.x,Z=Q.pageY-$.y,K=Math.sqrt(J*J+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(Q){if(this.enableZoom)this._handleTouchStartDolly(Q);if(this.enablePan)this._handleTouchStartPan(Q)}_handleTouchStartDollyRotate(Q){if(this.enableZoom)this._handleTouchStartDolly(Q);if(this.enableRotate)this._handleTouchStartRotate(Q)}_handleTouchMoveRotate(Q){if(this._pointers.length==1)this._rotateEnd.set(Q.pageX,Q.pageY);else{let J=this._getSecondPointerPosition(Q),Z=0.5*(Q.pageX+J.x),K=0.5*(Q.pageY+J.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let $=this.domElement;this._rotateLeft(_8*this._rotateDelta.x/$.clientHeight),this._rotateUp(_8*this._rotateDelta.y/$.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(Q){if(this._pointers.length===1)this._panEnd.set(Q.pageX,Q.pageY);else{let $=this._getSecondPointerPosition(Q),J=0.5*(Q.pageX+$.x),Z=0.5*(Q.pageY+$.y);this._panEnd.set(J,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(Q){let $=this._getSecondPointerPosition(Q),J=Q.pageX-$.x,Z=Q.pageY-$.y,K=Math.sqrt(J*J+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=(Q.pageX+$.x)*0.5,W=(Q.pageY+$.y)*0.5;this._updateZoomParameters(X,W)}_handleTouchMoveDollyPan(Q){if(this.enableZoom)this._handleTouchMoveDolly(Q);if(this.enablePan)this._handleTouchMovePan(Q)}_handleTouchMoveDollyRotate(Q){if(this.enableZoom)this._handleTouchMoveDolly(Q);if(this.enableRotate)this._handleTouchMoveRotate(Q)}_addPointer(Q){this._pointers.push(Q.pointerId)}_removePointer(Q){delete this._pointerPositions[Q.pointerId];for(let $=0;$<this._pointers.length;$++)if(this._pointers[$]==Q.pointerId){this._pointers.splice($,1);return}}_isTrackingPointer(Q){for(let $=0;$<this._pointers.length;$++)if(this._pointers[$]==Q.pointerId)return!0;return!1}_trackPointer(Q){let $=this._pointerPositions[Q.pointerId];if($===void 0)$=new r,this._pointerPositions[Q.pointerId]=$;$.set(Q.pageX,Q.pageY)}_getSecondPointerPosition(Q){let $=Q.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[$]}_customWheelEvent(Q){let $=Q.deltaMode,J={clientX:Q.clientX,clientY:Q.clientY,deltaY:Q.deltaY};switch($){case 1:J.deltaY*=16;break;case 2:J.deltaY*=100;break}if(Q.ctrlKey&&!this._controlActive)J.deltaY*=10;return J}}function yV(Q){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(Q.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(Q))return;if(this._addPointer(Q),Q.pointerType==="touch")this._onTouchStart(Q);else this._onMouseDown(Q);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function fV(Q){if(this.enabled===!1)return;if(Q.pointerType==="touch")this._onTouchMove(Q);else this._onMouseMove(Q)}function hV(Q){switch(this._removePointer(Q),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(Q.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(U1),this.state=I6.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let $=this._pointers[0],J=this._pointerPositions[$];this._onTouchStart({pointerId:$,pageX:J.x,pageY:J.y});break}}function bV(Q){let $;switch(Q.button){case 0:$=this.mouseButtons.LEFT;break;case 1:$=this.mouseButtons.MIDDLE;break;case 2:$=this.mouseButtons.RIGHT;break;default:$=-1}switch($){case r9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(Q),this.state=I6.DOLLY;break;case r9.ROTATE:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(Q),this.state=I6.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(Q),this.state=I6.ROTATE}break;case r9.PAN:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(Q),this.state=I6.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(Q),this.state=I6.PAN}break;default:this.state=I6.NONE}if(this.state!==I6.NONE)this.dispatchEvent(y5)}function xV(Q){switch(this.state){case I6.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(Q);break;case I6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(Q);break;case I6.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(Q);break}}function gV(Q){if(this.enabled===!1||this.enableZoom===!1||this.state!==I6.NONE)return;Q.preventDefault(),this.dispatchEvent(y5),this._handleMouseWheel(this._customWheelEvent(Q)),this.dispatchEvent(U1)}function pV(Q){if(this.enabled===!1)return;this._handleKeyDown(Q)}function mV(Q){switch(this._trackPointer(Q),this._pointers.length){case 1:switch(this.touches.ONE){case t9.ROTATE:if(this.enableRotate===!1){this.state=I6.NONE;break}this._handleTouchStartRotate(Q),this.state=I6.TOUCH_ROTATE;break;case t9.PAN:if(this.enablePan===!1){this.state=I6.NONE;break}this._handleTouchStartPan(Q),this.state=I6.TOUCH_PAN;break;default:this.state=I6.NONE}break;case 2:switch(this.touches.TWO){case t9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(Q),this.state=I6.TOUCH_DOLLY_PAN;break;case t9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(Q),this.state=I6.TOUCH_DOLLY_ROTATE;break;default:this.state=I6.NONE}break;default:this.state=I6.NONE}if(this.state!==I6.NONE)this.dispatchEvent(y5)}function uV(Q){switch(this._trackPointer(Q),this.state){case I6.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(Q),this.update();break;case I6.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(Q),this.update();break;case I6.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(Q),this.update();break;case I6.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(Q),this.update();break;default:this.state=I6.NONE}}function dV(Q){if(this.enabled===!1)return;Q.preventDefault()}function lV(Q){if(Q.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function cV(Q){if(Q.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class h5 extends DQ{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let Q=new t0;Q.deleteAttribute("uv");let $=new Y0({side:L8}),J=new Y0,Z=new kQ(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new N0(Q,$);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let X=new IJ(Q,J,6),W=new Y8;W.position.set(-10.906,2.009,1.846),W.rotation.set(0,-0.195,0),W.scale.set(2.328,7.905,4.651),W.updateMatrix(),X.setMatrixAt(0,W.matrix),W.position.set(-5.607,-0.754,-0.758),W.rotation.set(0,0.994,0),W.scale.set(1.97,1.534,3.955),W.updateMatrix(),X.setMatrixAt(1,W.matrix),W.position.set(6.167,0.857,7.803),W.rotation.set(0,0.561,0),W.scale.set(3.927,6.285,3.687),W.updateMatrix(),X.setMatrixAt(2,W.matrix),W.position.set(-2.017,0.018,6.124),W.rotation.set(0,0.333,0),W.scale.set(2.002,4.566,2.064),W.updateMatrix(),X.setMatrixAt(3,W.matrix),W.position.set(2.291,-0.756,-2.621),W.rotation.set(0,-0.286,0),W.scale.set(1.546,1.552,1.496),W.updateMatrix(),X.setMatrixAt(4,W.matrix),W.position.set(-2.193,-0.369,-5.547),W.rotation.set(0,0.516,0),W.scale.set(3.875,3.487,2.986),W.updateMatrix(),X.setMatrixAt(5,W.matrix),this.add(X);let Y=new N0(Q,BQ(50));Y.position.set(-16.116,14.37,8.208),Y.scale.set(0.1,2.428,2.739),this.add(Y);let U=new N0(Q,BQ(50));U.position.set(-16.109,18.021,-8.207),U.scale.set(0.1,2.425,2.751),this.add(U);let N=new N0(Q,BQ(17));N.position.set(14.904,12.198,-1.832),N.scale.set(0.15,4.265,6.331),this.add(N);let q=new N0(Q,BQ(43));q.position.set(-0.462,8.89,14.52),q.scale.set(4.38,5.441,0.088),this.add(q);let H=new N0(Q,BQ(20));H.position.set(3.235,11.486,-12.541),H.scale.set(2.5,2,0.1),this.add(H);let F=new N0(Q,BQ(100));F.position.set(0,20,0),F.scale.set(1,0.1,1),this.add(F)}dispose(){super.dispose();let Q=new Set;this.traverse(($)=>{if($.isMesh)Q.add($.geometry),Q.add($.material)});for(let $ of Q)$.dispose()}}function BQ(Q){return new bJ({color:0,emissive:16777215,emissiveIntensity:Q})}var M$=new A;function s8(Q,$,J,Z,K,X){let W=2*Math.PI*K/4,Y=Math.max(X-2*K,0),U=Math.PI/4;M$.copy($),M$[Z]=0,M$.normalize();let N=0.5*W/(W+Y),q=1-M$.angleTo(Q)/U;if(Math.sign(M$[J])===1)return q*N;else return Y/(W+Y)+N+N*(1-q)}class n6 extends t0{constructor(Q=1,$=1,J=1,Z=2,K=0.1){let X=Z*2+1;K=Math.min(Q/2,$/2,J/2,K);super(1,1,1,X,X,X);if(this.type="RoundedBoxGeometry",this.parameters={width:Q,height:$,depth:J,segments:Z,radius:K},X===1)return;let W=this.toNonIndexed();this.index=null,this.attributes.position=W.attributes.position,this.attributes.normal=W.attributes.normal,this.attributes.uv=W.attributes.uv;let Y=new A,U=new A,N=new A(Q,$,J).divideScalar(2).subScalar(K),q=this.attributes.position.array,H=this.attributes.normal.array,F=this.attributes.uv.array,G=q.length/6,V=new A,L=0.5/X;for(let z=0,D=0;z<q.length;z+=3,D+=2)switch(Y.fromArray(q,z),U.copy(Y),U.x-=Math.sign(U.x)*L,U.y-=Math.sign(U.y)*L,U.z-=Math.sign(U.z)*L,U.normalize(),q[z+0]=N.x*Math.sign(Y.x)+U.x*K,q[z+1]=N.y*Math.sign(Y.y)+U.y*K,q[z+2]=N.z*Math.sign(Y.z)+U.z*K,H[z+0]=U.x,H[z+1]=U.y,H[z+2]=U.z,Math.floor(z/G)){case 0:V.set(1,0,0),F[D+0]=s8(V,U,"z","y",K,J),F[D+1]=1-s8(V,U,"y","z",K,$);break;case 1:V.set(-1,0,0),F[D+0]=1-s8(V,U,"z","y",K,J),F[D+1]=1-s8(V,U,"y","z",K,$);break;case 2:V.set(0,1,0),F[D+0]=1-s8(V,U,"x","z",K,Q),F[D+1]=s8(V,U,"z","x",K,J);break;case 3:V.set(0,-1,0),F[D+0]=1-s8(V,U,"x","z",K,Q),F[D+1]=1-s8(V,U,"z","x",K,J);break;case 4:V.set(0,0,1),F[D+0]=1-s8(V,U,"x","y",K,Q),F[D+1]=1-s8(V,U,"y","x",K,$);break;case 5:V.set(0,0,-1),F[D+0]=s8(V,U,"x","y",K,Q),F[D+1]=1-s8(V,U,"y","x",K,$);break}}static fromJSON(Q){return new n6(Q.width,Q.height,Q.depth,Q.segments,Q.radius)}}function R9(Q,$){let J=document.createElement("canvas");return J.width=Q,J.height=$,J}function B9(Q,$=4,J=1,Z=1){let K=new Z7(Q);if(K.colorSpace=$7,K.anisotropy=$,J!==1||Z!==1)K.wrapS=$$,K.wrapT=$$,K.repeat.set(J,Z);return K.needsUpdate=!0,K}function eJ(Q,$,J,Z,K,X,W=3){let Y=$.split(" "),U=[],N="";for(let F of Y){let G=N?`${N} ${F}`:F;if(Q.measureText(G).width>K&&N)U.push(N),N=F;else N=G}if(N)U.push(N);let q=U.slice(0,W),H=(q.length-1)*X;q.forEach((F,G)=>Q.fillText(F,J,Z-H/2+G*X))}function Y1(){let $=R9(128,128),J=$.getContext("2d"),Z=J.createRadialGradient(64,64,10,64,64,61.44);return Z.addColorStop(0,"rgba(10, 14, 12, 0.85)"),Z.addColorStop(0.65,"rgba(10, 14, 12, 0.35)"),Z.addColorStop(1,"rgba(10, 14, 12, 0.0)"),J.fillStyle=Z,J.fillRect(0,0,128,128),B9($,2)}function N1(){let $=R9(1024,1024),J=$.getContext("2d");J.scale(0.5,0.5);let Z=J.createRadialGradient(1024,1024,120,1024,1024,1474.56);Z.addColorStop(0,"#ebe3d0"),Z.addColorStop(0.6,"#ddd3be"),Z.addColorStop(1,"#cfc3aa"),J.fillStyle=Z,J.fillRect(0,0,2048,2048),J.strokeStyle="rgba(100, 86, 65, 0.14)",J.lineWidth=2;for(let Y=0;Y<=2048;Y+=64)J.beginPath(),J.moveTo(Y,0),J.lineTo(Y,2048),J.stroke(),J.beginPath(),J.moveTo(0,Y),J.lineTo(2048,Y),J.stroke();J.save(),J.fillStyle="#4e8a38",J.beginPath(),J.roundRect(48,48,690,690,42),J.fill(),J.strokeStyle="#d6c7a7",J.lineWidth=14,J.stroke(),J.strokeStyle="#e5d8bc",J.lineWidth=54,J.lineCap="round",J.beginPath(),J.moveTo(96,690),J.quadraticCurveTo(390,410,690,120),J.stroke(),J.beginPath(),J.moveTo(140,150),J.quadraticCurveTo(380,390,670,660),J.stroke(),J.restore(),J.save(),J.fillStyle="#e8c474",J.beginPath(),J.roundRect(1310,48,690,690,42),J.fill(),J.strokeStyle="#c49844",J.lineWidth=10,J.stroke(),J.fillStyle="#2f7a38",J.beginPath(),J.roundRect(1558,770,442,490,36),J.fill(),J.restore(),J.save(),J.fillStyle="#cad2da",J.beginPath(),J.roundRect(48,1310,690,690,42),J.fill(),J.strokeStyle="#94a3b8",J.lineWidth=10,J.stroke(),J.fillStyle="#2d7052",J.fillRect(104,1683,450,265),J.strokeStyle="#ffffff",J.lineWidth=6,J.strokeRect(118,1697,422,237),J.beginPath(),J.moveTo(329,1697),J.lineTo(329,1934),J.stroke(),J.beginPath(),J.arc(329,1816,44,0,Math.PI*2),J.stroke(),J.fillStyle="#c25921",J.fillRect(118,1773,68,86),J.fillRect(472,1773,68,86),J.strokeRect(118,1773,68,86),J.strokeRect(472,1773,68,86),J.restore(),J.save(),J.fillStyle="#efe5cf",J.beginPath(),J.roundRect(1310,1310,690,690,42),J.fill(),J.strokeStyle="#1d4ed8",J.lineWidth=12,J.stroke(),J.strokeStyle="#d97706",J.lineWidth=5,J.beginPath(),J.roundRect(1330,1330,650,650,32),J.stroke(),J.restore();let K=148;J.fillStyle="#333a45",J.fillRect(1024-K/2,240,K,1568),J.fillRect(240,1024-K/2,1568,K),J.beginPath(),J.arc(1024,1024,452,0,Math.PI*2),J.fillStyle="#333a45",J.fill(),J.strokeStyle="#f3ece0",J.lineWidth=10,J.beginPath(),J.arc(1024,1024,458,0,Math.PI*2),J.stroke(),J.save(),J.strokeStyle="rgba(255,255,255,0.68)",J.lineWidth=6,J.setLineDash([28,24]),J.beginPath(),J.arc(1024,1024,396,0,Math.PI*2),J.stroke(),J.restore(),J.fillStyle="rgba(255,255,255,0.82)";let X=(Y,U,N)=>{for(let q=-3;q<=3;q++)if(N)J.fillRect(Y+q*19-5,U-22,10,44);else J.fillRect(Y-22,U+q*19-5,44,10)};X(1024,532,!0),X(1024,1516,!0),X(532,1024,!1),X(1516,1024,!1),J.save(),J.beginPath(),J.arc(1024,1024,332,0,Math.PI*2);let W=J.createRadialGradient(1024,1024,30,1024,1024,332);return W.addColorStop(0,"#1e5b3f"),W.addColorStop(0.75,"#133d2a"),W.addColorStop(1,"#0b2619"),J.fillStyle=W,J.fill(),J.lineWidth=14,J.strokeStyle="#d97706",J.stroke(),J.strokeStyle="rgba(251, 191, 36, 0.22)",J.lineWidth=4,J.beginPath(),J.arc(1024,1024,278,0,Math.PI*2),J.stroke(),J.fillStyle="rgba(254, 243, 199, 0.28)",J.textAlign="center",J.textBaseline="middle",J.font="900 44px system-ui, sans-serif",J.fillText("DOS HERMANAS",1024,828),J.font="800 24px system-ui, sans-serif",J.fillText("EDICIÓN NAZARENA 3D",1024,1230),J.restore(),J.strokeStyle="#1e3a8a",J.lineWidth=16,J.strokeRect(12,12,2024,2024),J.strokeStyle="#d97706",J.lineWidth=6,J.strokeRect(28,28,1992,1992),B9($,8)}function q1(Q=3,$=2){let Z=R9(256,256),K=Z.getContext("2d");K.fillStyle="#9c3e23",K.fillRect(0,0,256,256);let X=8,W=8,Y=256/X,U=256/W;for(let N=0;N<X;N++)for(let q=0;q<W;q++){let H=q*U+(N%2?U*0.5:0),F=N*Y,G=(N*7+q*13)%21-10,V=K.createLinearGradient(H,F,H+U,F);V.addColorStop(0,`rgb(${148+G}, ${58+G*0.4}, ${33+G*0.3})`),V.addColorStop(0.5,`rgb(${214+G}, ${98+G*0.4}, ${58+G*0.3})`),V.addColorStop(1,`rgb(${132+G}, ${47+G*0.3}, ${26+G*0.2})`),K.fillStyle=V,K.beginPath(),K.roundRect(H%256,F+1,U-1,Y-2,4),K.fill(),K.fillStyle="rgba(38, 12, 5, 0.36)",K.fillRect(0,F+Y-3,256,3)}return B9(Z,4,Q,$)}function QZ(Q="#f7f1e3",$=2,J=2){let K=R9(256,256),X=K.getContext("2d");X.fillStyle=Q,X.fillRect(0,0,256,256);for(let W=0;W<1600;W++){let Y=Math.random()*0.05;X.fillStyle=Math.random()>0.5?`rgba(255,255,255,${Y})`:`rgba(92,70,45,${Y})`,X.fillRect(Math.random()*256,Math.random()*256,3,3)}return B9(K,4,$,J)}function F1(Q=3,$=2){let Z=R9(256,256),K=Z.getContext("2d");K.fillStyle="#ddd0bc",K.fillRect(0,0,256,256);let X=10,W=5,Y=256/X,U=256/W;for(let N=0;N<X;N++)for(let q=-1;q<=W;q++){let H=q*U+(N%2?U*0.5:0),F=N*Y,G=(N*17+q*29)%24-12;K.fillStyle=`rgb(${178+G}, ${88+G*0.5}, ${58+G*0.4})`,K.fillRect(H+2,F+2,U-4,Y-4)}return B9(Z,4,Q,$)}function H1(){let $=R9(256,256),J=$.getContext("2d");J.fillStyle="#dce4ee",J.fillRect(0,0,256,256);for(let Z=0;Z<6;Z++)for(let K=0;K<4;K++){let X=10+K*60,W=10+Z*41,Y=J.createLinearGradient(X,W,X,W+30);Y.addColorStop(0,"#0f2942"),Y.addColorStop(0.5,"#38bdf8"),Y.addColorStop(1,"#0c4a6e"),J.fillStyle=Y,J.fillRect(X,W,48,30),J.strokeStyle="#334155",J.lineWidth=3,J.strokeRect(X,W,48,30)}return B9($,4)}function G1(){let Q=R9(512,512),$=Q.getContext("2d");$.fillStyle="#4a2b17",$.fillRect(0,0,512,512);for(let J=0;J<512;J+=2){let Z=Math.sin(J*0.06)*16+Math.sin(J*0.2)*5+(Math.random()-0.5)*7;$.fillStyle=`rgb(${86+Z}, ${50+Z*0.55}, ${27+Z*0.3})`,$.fillRect(0,J,512,2)}return B9(Q,4,3,3)}function P$(Q,$,J,Z="#ffffff",K=""){let X=R9(512,160),W=X.getContext("2d"),Y=W.createLinearGradient(0,0,512,160);if(Y.addColorStop(0,$),Y.addColorStop(1,"#090d16"),W.fillStyle=Y,W.fillRect(0,0,512,160),W.strokeStyle=Z,W.lineWidth=10,W.strokeRect(8,8,496,144),W.fillStyle=J,W.textAlign="center",W.textBaseline="middle",W.font=K?"900 46px system-ui, sans-serif":"900 54px system-ui, sans-serif",W.fillText(Q,256,K?66:84,456),K)W.fillStyle=Z,W.font="800 24px system-ui, sans-serif",W.fillText(K,256,118,440);return B9(X,4)}function V1(Q){let J=Q.id%10===0?384:256,Z=384,K=R9(J,384),X=K.getContext("2d");if(Q.type==="station"){let W=X.createLinearGradient(0,0,J,384);W.addColorStop(0,"#131029"),W.addColorStop(1,"#2b1c54"),X.fillStyle=W}else if(Q.type==="festivity"){let W=X.createLinearGradient(0,0,0,384);W.addColorStop(0,"#fff7ed"),W.addColorStop(1,"#fed7aa"),X.fillStyle=W}else if(Q.type==="go"){let W=X.createLinearGradient(0,0,J,384);W.addColorStop(0,"#dcfce7"),W.addColorStop(1,"#bbf7d0"),X.fillStyle=W}else if(Q.type==="jail")X.fillStyle="#ebedf0";else if(Q.type==="parking"){let W=X.createLinearGradient(0,0,J,384);W.addColorStop(0,"#ecfccb"),W.addColorStop(1,"#fef08a"),X.fillStyle=W}else if(Q.type==="gojail"){let W=X.createLinearGradient(0,0,J,384);W.addColorStop(0,"#fee2e2"),W.addColorStop(1,"#fecaca"),X.fillStyle=W}else{let W=X.createLinearGradient(0,0,0,384);W.addColorStop(0,"#faf8f2"),W.addColorStop(1,"#ede8dc"),X.fillStyle=W}if(X.fillRect(0,0,J,384),X.strokeStyle="#1e2c23",X.lineWidth=8,X.strokeRect(4,4,J-8,376),X.strokeStyle="rgba(217, 119, 6, 0.28)",X.lineWidth=2,X.strokeRect(12,12,J-24,360),X.textAlign="center",X.textBaseline="middle",Q.type==="property"){let W=w8[Q.group];X.fillStyle=W.bg,X.fillRect(8,8,J-16,86),X.strokeStyle="#1e2c23",X.lineWidth=6,X.beginPath(),X.moveTo(8,94),X.lineTo(J-8,94),X.stroke(),X.fillStyle="rgba(255,255,255,0.2)",X.fillRect(8,8,J-16,26),X.fillStyle="#122017",X.font="800 30px system-ui, -apple-system, sans-serif",eJ(X,Q.name.toUpperCase(),J/2,198,J-28,34,3),X.strokeStyle="rgba(27,43,33,0.18)",X.lineWidth=3,X.beginPath(),X.moveTo(42,290),X.lineTo(J-42,290),X.stroke(),X.fillStyle="#163020",X.font="900 38px system-ui, -apple-system, sans-serif",X.fillText(`ℳ ${Q.price}`,J/2,336)}else if(Q.type==="station"){let W=Q.id===5?"#f59e0b":Q.id===15?"#22d3ee":"#c084fc";X.strokeStyle=W,X.lineWidth=8,X.strokeRect(14,14,J-28,356),X.fillStyle=W,X.font="800 20px system-ui, sans-serif",X.fillText(Q.sub.toUpperCase(),J/2,54),X.font="68px serif",X.fillText(Q.icon,J/2,142),X.fillStyle="#ffffff",X.font="900 34px system-ui, sans-serif",eJ(X,Q.name,J/2,240,J-32,38,2),X.fillStyle="#fde047",X.font="900 38px system-ui, sans-serif",X.fillText(`ℳ ${Q.price}`,J/2,332)}else if(Q.type==="jail"){X.fillStyle="#ffedd5",X.fillRect(J*0.26,8,J*0.74-8,276.48),X.fillStyle="#c2410c";for(let W=J*0.3;W<J-16;W+=26)X.fillRect(W,8,7,276.48);X.strokeStyle="#1e2c23",X.lineWidth=7,X.strokeRect(J*0.26,8,J*0.74-8,276.48),X.fillStyle="rgba(255,247,237,0.96)",X.fillRect(J*0.31,76.80000000000001,J*0.62,128),X.strokeStyle="#9a3412",X.lineWidth=5,X.strokeRect(J*0.31,76.80000000000001,J*0.62,128),X.fillStyle="#7c2d12",X.font="900 28px system-ui, sans-serif",X.fillText("IES GONZALO",J*0.62,111.35999999999999),X.fillText("NAZARENO",J*0.62,145.92000000000002),X.fillStyle="#b91c1c",X.font="800 20px system-ui, sans-serif",X.fillText("CÁRCEL / JEFATURA",J*0.62,180.48),X.fillStyle="#334155",X.font="900 24px system-ui, sans-serif",X.fillText("SOLO DE VISITA",J*0.54,334.08)}else if(Q.type==="go")X.fillStyle="#14532d",X.font="900 48px system-ui, sans-serif",X.fillText("SALIDA",J/2,118),X.fillStyle="#166534",X.font="700 24px system-ui, sans-serif",X.fillText("Pza. Constitución",J/2,174),X.fillStyle="#dc2626",X.font="900 44px system-ui, sans-serif",X.fillText("COBRA ℳ 200",J/2,245),X.font="900 54px system-ui, sans-serif",X.fillText("←",J/2,322);else if(Q.type==="parking")X.fillStyle="#365314",X.font="74px serif",X.fillText("\uD83C\uDF33",J/2,110),X.font="900 36px system-ui, sans-serif",X.fillText("LA ALQUERÍA",J/2,215),X.fillStyle="#4d7c0f",X.font="800 26px system-ui, sans-serif",X.fillText("PARKING GRATIS",J/2,278);else if(Q.type==="gojail")X.font="74px serif",X.fillText("\uD83D\uDEA8",J/2,98),X.fillStyle="#991b1b",X.font="900 32px system-ui, sans-serif",eJ(X,"¡AL GONZALO NAZARENO!",J/2,216,J-38,38,3),X.fillStyle="#b91c1c",X.font="800 22px system-ui, sans-serif",X.fillText("SIN COBRAR ℳ 200",J/2,326);else{X.font="76px serif",X.fillText(Q.icon||"\uD83D\uDCCD",J/2,108),X.fillStyle=Q.type==="festivity"?"#7c2d12":"#14261c",X.font="900 30px system-ui, sans-serif",eJ(X,Q.name.toUpperCase(),J/2,224,J-26,35,3);let W=Q.type==="tax"?`PAGA ℳ ${Q.amount}`:Q.type==="utility"?`ℳ ${Q.price}`:Q.type==="festivity"?`+ℳ ${Q.bonus}`:Q.type==="chance"?"ROBA CARTA":"COMUNIDAD";X.fillStyle=Q.type==="tax"?"#b91c1c":Q.type==="festivity"?"#c2410c":"#1e3a29",X.font="900 30px system-ui, sans-serif",X.fillText(W,J/2,330)}return B9(K,4)}function D1(Q){let J=R9(256,256),Z=J.getContext("2d"),K=Z.createRadialGradient(89.6,81.92,16,128,128,184.32);K.addColorStop(0,"#ffffff"),K.addColorStop(1,"#eae3d3"),Z.fillStyle=K,Z.fillRect(0,0,256,256);let X={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[W,Y]of X[Q])Z.beginPath(),Z.arc(W*256+2,Y*256+3,24,0,Math.PI*2),Z.fillStyle="rgba(0,0,0,0.2)",Z.fill(),Z.beginPath(),Z.arc(W*256,Y*256,23,0,Math.PI*2),Z.fillStyle=Q===1?"#b91c1c":"#111827",Z.fill();return B9(J,4)}function k1(Q,$=!1){let J=Q[0].index!==null,Z=new Set(Object.keys(Q[0].attributes)),K=new Set(Object.keys(Q[0].morphAttributes)),X={},W={},Y=Q[0].morphTargetsRelative,U=new c6;U.morphTargetsRelative=Y;let N=0;for(let q=0;q<Q.length;++q){let H=Q[q],F=0,G=0;if(J!==(H.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let V in H.attributes){if(!Z.has(V))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+'. All geometries must have compatible attributes; make sure "'+V+'" attribute exists among all geometries, or in none of them.'),null;if(X[V]===void 0)X[V]=[];X[V].push(H.attributes[V]),F++}if(F!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". Make sure all geometries have the same number of attributes."),null;if(Y!==H.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let V in H.morphAttributes){if(!K.has(V))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+".  .morphAttributes must be consistent throughout all geometries."),null;if(H.morphAttributes[V].length!==Q[0].morphAttributes[V].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+'. All geometries must have the same number of morph targets for the "'+V+'" morph attribute.'),null;if(W[V]===void 0)W[V]=[];W[V].push(H.morphAttributes[V]),G++}if(G!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". Make sure all geometries have the same number of morph attributes."),null;if($){let V;if(J)V=H.index.count;else if(H.attributes.position!==void 0)V=H.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". The geometry must have either an index or a position attribute"),null;U.addGroup(N,V,q),N+=V}}if(J){let q=0,H=[];for(let F=0;F<Q.length;++F){let G=Q[F].index;for(let V=0;V<G.count;++V)H.push(G.getX(V)+q);q+=Q[F].attributes.position.count}U.setIndex(H)}for(let q in X){let H=z1(X[q]);if(!H)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+q+" attribute."),null;U.setAttribute(q,H)}for(let q in W){let H=W[q][0].length;if(H===0)continue;U.morphAttributes=U.morphAttributes||{},U.morphAttributes[q]=[];for(let F=0;F<H;++F){let G=[];for(let L=0;L<W[q].length;++L)G.push(W[q][L][F]);let V=z1(G);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+q+" morphAttribute."),null;U.morphAttributes[q].push(V)}}return U}function z1(Q){let $,J,Z,K=-1,X=0;for(let N=0;N<Q.length;++N){let q=Q[N];if($===void 0)$=q.array.constructor;if($!==q.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(J===void 0)J=q.itemSize;if(J!==q.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=q.normalized;if(Z!==q.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let H=q.isInterleavedBufferAttribute?m8:q.gpuType;if(K===-1)K=H;if(K!==H)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;X+=q.count*J}let W=new $(X),Y=new W8(W,J,Z),U=0;for(let N=0;N<Q.length;++N){let q=Q[N];if(q.isInterleavedBufferAttribute){let H=U/J;for(let F=0,G=q.count;F<G;F++)for(let V=0;V<J;V++){let L=q.getComponent(F,V);Y.setComponent(F+H,V,L)}}else W.set(q.array,U);U+=q.count*J}if(K!==void 0)Y.gpuType=K;return Y}var nV=new Float64Array(1),CL=new Int32Array(nV.buffer);function i8(Q,$=!0,J=!0){return Q.castShadow=$,Q.receiveShadow=J,Q}function y0(Q,$,J,Z,K,X=0,W=0,Y=0){let U=Math.max(Q,$,J),N=Math.min(Q,$,J),q=U>=0.42&&N>=0.045,H=Math.min(Z,Q*0.45,$*0.45,J*0.45),F=q?new n6(Q,$,J,1,H):new t0(Q,$,J),G=U>=0.38&&$>=0.08,V=i8(new N0(F,K),G,U>=0.3);return V.position.set(X,W,Y),V}function r6(Q,$,J,Z,K,X=0,W=0,Y=0){let U=Math.max(Q,$)>=0.06&&J>=0.16,N=i8(new N0(new D6(Q,$,J,Z),K),U,U);return N.position.set(X,W,Y),N}function MQ(Q,$,J,Z,K,X=0.68){let W=new X7;W.moveTo(-Q/2,0),W.lineTo(Q/2,0),W.lineTo(Q/2,$),W.lineTo(-Q/2,$),W.closePath();let Y=Q/Z,N=Y*0.62/2,q=$*X,H=Math.max(0.04,q-N);for(let G=0;G<Z;G++){let V=-Q/2+Y*(G+0.5),L=new NQ;L.moveTo(V-N,0.01),L.lineTo(V-N,H),L.absarc(V,H,N,Math.PI,0,!0),L.lineTo(V+N,0.01),L.closePath(),W.holes.push(L)}let F=new W7(W,{depth:J,bevelEnabled:!1,curveSegments:6});return F.translate(0,0,-J/2),i8(new N0(F,K),!0,!0)}function b7(Q,$,J,Z,K=null){let X=new $6,W=new X7;W.moveTo(-Q/2,0),W.lineTo(Q/2,0),W.lineTo(0,J),W.closePath();let Y=new W7(W,{depth:$,bevelEnabled:!1});Y.translate(0,0,-$/2);let U=i8(new N0(Y,Z),!0,!0);if(X.add(U),K){let N=r6(0.025,0.025,$+0.05,6,K,0,J+0.01,0);N.rotation.x=Math.PI/2,X.add(N)}return X}function E1(Q,$,J=1){let Z=new $6,K=[new r(0,0),new r(0.46,0),new r(0.5,0.07),new r(0.48,0.16),new r(0.52,0.21),new r(0.43,0.21),new r(0.4,0.08),new r(0.14,0.08),new r(0.1,0.3),new r(0.24,0.36),new r(0.26,0.42),new r(0.19,0.42),new r(0.06,0.37),new r(0.05,0.56),new r(0,0.6)].map((U)=>U.multiplyScalar(J)),X=i8(new N0(new zQ(K,16),Q),!0,!0);Z.add(X);let W=new N0(new D6(0.42*J,0.42*J,0.03*J,16),$);W.position.y=0.17*J,Z.add(W);let Y=new N0(new D6(0.2*J,0.2*J,0.025*J,14),$);return Y.position.y=0.4*J,Z.add(Y),Z}var M9={trunk:new Y0({color:6110500,roughness:0.92}),cypress:new Y0({color:1595186,roughness:0.85}),frond:new Y0({color:2980406,roughness:0.72,side:N8}),foliage1:new Y0({color:1993524,roughness:0.8}),foliage2:new Y0({color:2984517,roughness:0.76}),orange:new Y0({color:16347926,roughness:0.35})};function N9(Q=1,$="orange"){let J=new $6,Z=M9.trunk;if($==="cypress"){J.add(r6(0.03*Q,0.05*Q,0.22*Q,6,Z,0,0.11*Q,0));let X=[new r(0,0.18),new r(0.14,0.24),new r(0.17,0.44),new r(0.13,0.72),new r(0.06,0.94),new r(0,1.06)].map((W)=>W.multiplyScalar(Q));return J.add(i8(new N0(new zQ(X,10),M9.cypress),!0,!1)),J}if($==="palm"){for(let X=0;X<4;X++){let W=r6(0.042*Q,0.055*Q,0.24*Q,6,Z,Math.sin(X*0.28)*0.04*Q,(0.12+X*0.22)*Q,0);J.add(W)}for(let X=0;X<6;X++){let W=X/6*Math.PI*2,Y=new $6;Y.position.set(0.02*Q,0.96*Q,0),Y.rotation.y=W;let U=new N0(new t0(0.1*Q,0.02*Q,0.32*Q),M9.frond);U.position.set(0,0.04*Q,0.15*Q),U.rotation.x=-0.22;let N=new N0(new t0(0.08*Q,0.018*Q,0.28*Q),M9.frond);N.position.set(0,-0.02*Q,0.38*Q),N.rotation.x=0.55,Y.add(U,N),J.add(Y)}return J}J.add(r6(0.042*Q,0.068*Q,0.42*Q,6,Z,0,0.21*Q,0));let K=[[0,0.54,0,0.24,M9.foliage1,!0],[0.14,0.48,0.08,0.17,M9.foliage2,!1],[-0.13,0.51,-0.07,0.18,M9.foliage2,!1],[0.03,0.65,-0.08,0.15,M9.foliage1,!1],[-0.08,0.47,0.12,0.15,M9.foliage1,!1]];for(let[X,W,Y,U,N,q]of K){let H=i8(new N0(new W9(U*Q,1),N),q,!1);H.position.set(X*Q,W*Q,Y*Q),J.add(H)}if($==="orange")[[0.18,0.5,0.14],[-0.18,0.54,0.1],[0.05,0.68,-0.14],[-0.1,0.45,-0.17],[0.14,0.59,-0.12]].forEach(([X,W,Y])=>{J.add(new N0(new S7(0.036*Q,0),M9.orange).translateX(X*Q).translateY(W*Q).translateZ(Y*Q))});return J}var b5=null;function m9(Q,$,J){if(!b5)b5=new H8({map:J,transparent:!0,opacity:0.42,depthWrite:!1});let Z=new N0(new U9(Q,$),b5);return Z.rotation.x=-Math.PI/2,Z.position.y=0.006,Z}function L1(Q){Q.updateMatrixWorld(!0);let $=new M6().copy(Q.matrixWorld).invert(),J=(Y)=>{let U=Y;while(U&&U!==Q){if(U.userData&&U.userData.animated)return!0;U=U.parent}return!1},Z=new Map,K=[];Q.traverse((Y)=>{if(!Y.isMesh||Y.isSprite||!Y.geometry||!Y.material||Array.isArray(Y.material))return;if(J(Y))return;let U=`${Y.material.uuid}_${Y.castShadow?1:0}_${Y.receiveShadow?1:0}`;if(!Z.has(U))Z.set(U,{material:Y.material,castShadow:Y.castShadow,receiveShadow:Y.receiveShadow,geos:[]});let N=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry.clone(),q=new M6().multiplyMatrices($,Y.matrixWorld);if(N.applyMatrix4(q),!N.attributes.normal)N.computeVertexNormals();if(!N.attributes.uv){let H=N.attributes.position.count;N.setAttribute("uv",new W8(new Float32Array(H*2),2))}for(let H of Object.keys(N.attributes))if(H!=="position"&&H!=="normal"&&H!=="uv")N.deleteAttribute(H);Z.get(U).geos.push(N),K.push(Y)});let X=[],W=new Set;for(let Y of Z.values()){if(Y.geos.length<2){Y.geos.forEach((q)=>q.dispose());continue}let U=k1(Y.geos,!1);if(Y.geos.forEach((q)=>q.dispose()),!U)continue;let N=new N0(U,Y.material);N.castShadow=Y.castShadow,N.receiveShadow=Y.receiveShadow,N.matrixAutoUpdate=!1,N.updateMatrix(),X.push(N),W.add(`${Y.material.uuid}_${Y.castShadow?1:0}_${Y.receiveShadow?1:0}`)}for(let Y of K){let U=`${Y.material.uuid}_${Y.castShadow?1:0}_${Y.receiveShadow?1:0}`;if(!W.has(U))continue;if(Y.parent)Y.parent.remove(Y);Y.geometry.dispose()}for(let Y of X)Q.add(Y)}var sV=new Y0({color:14870768,metalness:0.85,roughness:0.2}),iV=new Y0({color:1579035,metalness:0.78,roughness:0.28}),oV=new Y0({color:1976635,metalness:0.8,roughness:0.12}),aV=new Y0({color:1120295,roughness:0.85});function C$(Q,$,J,Z,K){let X=new $6;X.add(r6(0.012,0.015,0.56,6,sV,0,0.28,0));let W=new N0(new t0(0.19,0.11,0.012),new Y0({color:Q,roughness:0.68}));return W.position.set(0.1,0.49,0),W.userData.animated=!0,X.add(W),X.position.set($,J,Z),K.push((Y)=>{W.rotation.y=Math.sin(Y*3.8+$*4+Z)*0.24}),X}function x5(Q,$=1){let J=new $6,Z=iV;return J.add(r6(0.032*$,0.055*$,0.1*$,6,Z,0,0.05*$,0)),J.add(r6(0.018*$,0.028*$,0.56*$,6,Z,0,0.36*$,0)),J.add(new N0(new S7(0.068*$,0),Q).translateY(0.68*$)),J.add(new N0(new i6(0.082*$,0.055*$,6),Z).translateY(0.75*$)),J}function rV(Q,$){let J=new $6;J.userData.animated=!0;let Z=new Y0({color:Q,metalness:0.52,roughness:0.24});J.add(y0(0.2,0.085,0.38,0.03,Z,0,0.075,0)),J.add(y0(0.17,0.07,0.2,0.025,oV,0,0.145,-0.01)),[[-0.1,0.11],[0.1,0.11],[-0.1,-0.11],[0.1,-0.11]].forEach(([W,Y])=>{let U=new N0(new D6(0.042,0.042,0.032,8),aV);U.rotation.z=Math.PI/2,U.position.set(W,0.042,Y),J.add(U)});let K=new Y0({color:16776171,emissive:16707722,emissiveIntensity:0.3}),X=new Y0({color:15680580,emissive:14427686,emissiveIntensity:0.3});return $.push({mat:K,day:0.15,night:2.6}),$.push({mat:X,day:0.15,night:2.2}),J.add(y0(0.04,0.03,0.015,0.005,K,-0.06,0.082,0.195)),J.add(y0(0.04,0.03,0.015,0.005,K,0.06,0.082,0.195)),J.add(y0(0.04,0.028,0.015,0.005,X,-0.06,0.082,-0.195)),J.add(y0(0.04,0.028,0.015,0.005,X,0.06,0.082,-0.195)),J}var tV=new Y0({color:14251782,metalness:0.85,roughness:0.22}),eV=new Y0({color:16710888,roughness:0.7});function O1(Q,$,J,Z,K){let X=new $6,W=new Y0({color:Q,roughness:0.45});X.add(y0(0.76,0.04,0.52,0.015,tV,0,0.02,0));for(let Y=0;Y<4;Y++){let U=y0(0.66,0.024,0.42,0.008,Y===3?W:eV,0,0.05+Y*0.025,0);U.rotation.y=(Y-1.5)*0.03,X.add(U)}return X.position.set($,J,Z),X.rotation.y=K,X}function R1(Q,$,J,Z){let K=new $6;K.position.y=$,Q.add(K);let X=Y1(),W=new Y0({map:QZ("#faf4e6",2,2),roughness:0.78}),Y=new Y0({map:QZ("#ebe0c9",2,2),roughness:0.74}),U=new Y0({map:QZ("#e6a242",2,2),roughness:0.74}),N=new Y0({map:F1(3,2),roughness:0.82}),q=new Y0({map:q1(3,2),roughness:0.72}),H=new Y0({color:1976635,metalness:0.72,roughness:0.28}),F=new Y0({color:14870768,metalness:0.94,roughness:0.1}),G=new Y0({map:H1(),metalness:0.65,roughness:0.12}),V=new Y0({color:2372679,emissive:16765286,emissiveIntensity:0.15,roughness:0.18,metalness:0.45}),L=new Y0({color:3718648,emissive:165063,emissiveIntensity:0.22,roughness:0.06,metalness:0.45}),z=new Y0({color:16776171,emissive:16498468,emissiveIntensity:0.4});J.push({mat:V,day:0.12,night:1.65}),J.push({mat:z,day:0.28,night:2.8}),J.push({mat:L,day:0.2,night:0.95});{let w=new $6;w.position.set(-3.18,0,2.52),w.add(m9(2.8,1.5,X)),w.add(y0(2.36,0.88,0.82,0.03,W,0,0.44,0)),w.add(y0(2.42,0.18,0.88,0.02,N,0,0.09,0)),w.add(y0(0.56,0.78,0.58,0.025,W,-0.9,0.39,0.52)),w.add(y0(0.56,0.78,0.58,0.025,W,0.9,0.39,0.52));let f=b7(0.96,2.48,0.34,q,U);f.rotation.y=Math.PI/2,f.position.set(0,0.87,0),w.add(f),[-0.9,0.9].forEach((u)=>{let h=b7(0.68,0.66,0.24,q,U);h.position.set(u,0.77,0.52),w.add(h)});let j=MQ(0.86,0.42,0.16,3,U,0.72);j.position.set(0,0.02,0.46),w.add(j),w.add(y0(0.92,0.05,0.22,0.015,Y,0,0.45,0.44));for(let u=-3;u<=3;u++){let h=u*0.29;w.add(y0(0.18,0.2,0.03,0.006,V,h,0.66,0.415)),w.add(y0(0.22,0.03,0.06,0.006,U,h,0.55,0.425)),w.add(y0(0.016,0.2,0.045,0.004,H,h-0.04,0.66,0.428)),w.add(y0(0.016,0.2,0.045,0.004,H,h+0.04,0.66,0.428))}[-0.9,0.9].forEach((u)=>{w.add(y0(0.32,0.22,0.03,0.006,V,u,0.52,0.815));for(let h=-0.1;h<=0.1;h+=0.065)w.add(y0(0.016,0.23,0.045,0.004,H,u+h,0.52,0.825))});let y=P$("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c","CÁRCEL · JEFATURA"),p=new Y0({map:y,emissive:16772565,emissiveMap:y,emissiveIntensity:0.35});J.push({mat:p,day:0.28,night:1.7}),w.add(y0(1.88,0.38,0.07,0.015,p,0,1.32,0.08)),w.add(r6(0.02,0.02,0.25,6,H,-0.7,1.05,0.08)),w.add(r6(0.02,0.02,0.25,6,H,0.7,1.05,0.08)),[-0.98,0.68].forEach((u)=>{w.add(r6(0.018,0.022,0.42,6,H,u,0.21,1.32)),w.add(y0(0.025,0.16,0.22,0.006,Y,u+(u<0?0.05:-0.05),0.38,1.32));let h=new N0(new d6(0.045,0.01,6,12),new Y0({color:15357964}));h.rotation.x=Math.PI/2,h.position.set(u+(u<0?0.1:-0.1),0.34,1.32),w.add(h)}),w.add(C$(14427686,-0.32,0,0.72,Z)),w.add(C$(1483594,-0.14,0,0.72,Z)),w.add(C$(1920728,0.04,0,0.72,Z)),w.add(N9(0.58,"cypress").translateX(-1.35).translateZ(0.8)),w.add(N9(0.52,"orange").translateX(1.32).translateZ(1.15)),K.add(w)}{let w=new $6;w.position.set(0,0,3.74),w.add(m9(2.45,1.65,X));let f=new Y0({color:1249564,metalness:0.52,roughness:0.22}),j=new Y0({color:16096779,metalness:0.92,roughness:0.14,emissive:7877903,emissiveIntensity:0.22}),y=new Y0({color:16708551,emissive:16096779,emissiveIntensity:0.75});J.push({mat:j,day:0.18,night:1}),J.push({mat:y,day:0.45,night:2.3}),w.add(y0(2.15,0.1,1.48,0.03,f,0,0.05,0.04)),w.add(y0(1.92,0.78,1,0.04,f,0,0.48,-0.14));let p=MQ(1.2,0.66,0.12,3,j,0.72);p.position.set(0,0.1,0.42),w.add(p),w.add(y0(0.86,0.56,0.05,0.015,y,0,0.38,0.36)),w.add(y0(2.04,0.09,1.24,0.03,j,0,0.89,-0.02)),w.add(y0(0.56,0.025,0.62,0.008,new Y0({color:10033947,roughness:0.88}),0,0.11,0.6)),[-0.31,0.31].forEach((q0)=>{[0.52,0.78].forEach((s)=>{w.add(r6(0.015,0.02,0.18,8,j,q0,0.19,s))})});let u=new Y0({color:16317180,roughness:0.65});w.add(y0(0.46,0.12,0.2,0.03,u,-0.58,0.99,0.06)),w.add(y0(0.46,0.12,0.2,0.03,u,0.58,0.99,0.06)),w.add(y0(0.36,0.16,0.18,0.025,y,0,1.01,-0.32)),w.add(N9(0.38,"palm").translateX(-0.82).translateY(0.93).translateZ(-0.4)),w.add(N9(0.38,"palm").translateX(0.82).translateY(0.93).translateZ(-0.4));let h=P$("★ PRIVÉ ★","#130e20","#fde047","#f59e0b","ESTACIÓN 1/3"),i=new Y0({map:h,emissive:16638023,emissiveMap:h,emissiveIntensity:0.55});J.push({mat:i,day:0.45,night:2.1}),w.add(y0(1.48,0.36,0.07,0.015,i,0,1.24,0.46));let m=new H8({color:16638023,transparent:!0,opacity:0.1,depthWrite:!1,blending:v8}),n=new N0(new i6(0.34,2.2,10,1,!0),m);n.position.set(-0.65,2,-0.1),n.userData.animated=!0;let F0=new N0(new i6(0.34,2.2,10,1,!0),m);F0.position.set(0.65,2,-0.1),F0.userData.animated=!0,w.add(n,F0),Z.push((q0,s)=>{m.opacity=s?0.24:0.05,n.rotation.z=Math.sin(q0*1.5)*0.42,F0.rotation.z=-Math.sin(q0*1.5+1.1)*0.42}),K.add(w)}{let w=new $6;w.position.set(-3.76,0,0),w.rotation.y=Math.PI/2,w.add(m9(2.4,1.55,X));let f=new Y0({color:988970,metalness:0.55,roughness:0.34}),j=new Y0({color:2282478,emissive:440020,emissiveIntensity:0.85}),y=new Y0({color:16020150,emissive:15485081,emissiveIntensity:0.85}),p=new Y0({color:12616956,emissive:9647082,emissiveIntensity:0.85});J.push({mat:j,day:0.65,night:2.5}),J.push({mat:y,day:0.65,night:2.5}),J.push({mat:p,day:0.65,night:2.4}),w.add(y0(2.1,0.82,1.06,0.04,f,0,0.41,-0.08)),w.add(y0(0.95,1.12,0.78,0.04,f,-0.5,0.56,-0.14)),w.add(y0(2.16,0.05,1.12,0.015,y,0,0.82,-0.08)),w.add(y0(2.16,0.045,1.12,0.015,j,0,0.16,-0.08)),w.add(y0(1.05,0.07,0.44,0.02,f,0.32,0.56,0.54)),w.add(y0(1.08,0.03,0.47,0.01,j,0.32,0.6,0.54));let u=[];for(let n=0;n<6;n++){let F0=n%3===0?j:n%3===1?y:p,q0=y0(0.07,0.42,0.04,0.01,F0,-0.82+n*0.16,0.46,0.47);q0.userData.animated=!0,w.add(q0),u.push(q0)}w.add(r6(0.025,0.025,0.55,6,F,-0.78,1.14,-0.08)),w.add(r6(0.025,0.025,0.55,6,F,0.78,1.14,-0.08)),w.add(y0(1.64,0.05,0.05,0.01,F,0,1.4,-0.08));let h=P$("LA B3 CLUB","#070b18","#22d3ee","#ec4899","ESTACIÓN 2/3"),i=new Y0({map:h,emissive:6809849,emissiveMap:h,emissiveIntensity:0.65});J.push({mat:i,day:0.5,night:2.3}),w.add(y0(1.56,0.4,0.08,0.015,i,0.12,1.24,0.36));let m=[2282478,15485081,11032055].map((n,F0)=>{let q0=new H8({color:n,transparent:!0,opacity:0.14,depthWrite:!1,blending:v8}),s=new N0(new i6(0.32,2.4,10,1,!0),q0);return s.position.set(-0.52+F0*0.52,2.18,-0.08),s.userData.animated=!0,w.add(s),{cone:s,lm:q0,idx:F0}});Z.push((n,F0)=>{let q0=0.78+Math.abs(Math.sin(n*6.5))*0.3;u.forEach((s,J0)=>{s.scale.y=0.38+Math.abs(Math.sin(n*7+J0*0.9))*0.9}),m.forEach(({cone:s,lm:J0,idx:w0})=>{J0.opacity=(F0?0.27:0.06)*q0,s.rotation.z=Math.sin(n*2.1+w0*1.6)*0.48,s.rotation.x=Math.cos(n*1.5+w0)*0.24})}),K.add(w)}{let w=new $6;w.position.set(0,0,-3.76),w.add(m9(2.2,2.2,X));let f=new Y0({color:1973067,metalness:0.65,roughness:0.2}),j=new Y0({color:12251903,emissive:6514417,emissiveIntensity:0.38,metalness:0.82,roughness:0.05,transparent:!0,opacity:0.68}),y=new Y0({color:12616956,emissive:11032055,emissiveIntensity:1,roughness:0.12});J.push({mat:j,day:0.3,night:1.45}),J.push({mat:y,day:0.55,night:2.5}),w.add(r6(1.04,1.12,0.14,8,f,0,0.07,0)),w.add(r6(0.92,0.96,0.16,8,F,0,0.21,0)),w.add(r6(0.76,0.76,0.04,14,y,0,0.31,0));for(let n=0;n<8;n++){let F0=n/8*Math.PI*2,q0=i8(new N0(new t0(0.08,0.68,0.16),j),!1,!1);q0.position.set(Math.cos(F0)*0.84,0.62,Math.sin(F0)*0.84),q0.rotation.y=-F0,w.add(q0)}let p=i8(new N0(new W9(0.72,1),j),!0,!1);p.scale.set(1.06,0.84,1),p.position.set(0,0.84,0),p.userData.animated=!0,w.add(p);let u=new N0(new d6(0.42,0.035,6,20,Math.PI),F);u.position.set(0,1.38,0),w.add(u);let h=new N0(new W9(0.22,1),new Y0({color:16777215,metalness:1,roughness:0.04,emissive:14202110,emissiveIntensity:0.45}));h.position.set(0,1.58,0),h.userData.animated=!0,w.add(h);let i=P$("CLUB KRISTAL","#1e1b4b","#e0e7ff","#c084fc","ESTACIÓN 3/3"),m=new Y0({map:i,emissive:12616956,emissiveMap:i,emissiveIntensity:0.6});J.push({mat:m,day:0.45,night:2.1}),w.add(y0(1.48,0.36,0.07,0.015,m,0,0.56,0.92)),Z.push((n)=>{h.rotation.y=n*2.4,p.rotation.y=n*0.2}),K.add(w)}{let w=new $6;w.position.set(-3.15,0,-3.15);let f=new $6;f.position.set(-0.48,0,-0.52),f.rotation.y=Math.PI*0.25,f.add(m9(1.65,1.15,X)),f.add(y0(1.38,0.68,0.78,0.03,U,0,0.34,-0.06));let j=MQ(1.32,0.34,0.1,3,Y,0.72);j.position.set(0,0.02,0.36),f.add(j),f.add(y0(1.42,0.06,0.88,0.02,Y,0,0.7,-0.02));let y=b7(0.92,1.48,0.3,q,U);y.rotation.y=Math.PI/2,y.position.set(0,0.72,-0.04),f.add(y),[-0.4,0,0.4].forEach((h)=>f.add(y0(0.16,0.2,0.03,0.005,V,h,0.52,0.34))),w.add(f);let p=E1(Y,L,0.95);p.position.set(0.55,0,0.52),w.add(p);let u=new N0(new i6(0.08,0.4,8),new Y0({color:14742270,transparent:!0,opacity:0.78}));u.position.set(0.55,0.7,0.52),u.userData.animated=!0,w.add(u),Z.push((h)=>{u.scale.y=0.82+Math.sin(h*7.5)*0.22}),w.add(N9(0.85,"orange").translateX(-1.12).translateZ(0.82)),w.add(N9(0.88,"cypress").translateX(0.95).translateZ(-0.98)),w.add(N9(0.75,"cypress").translateX(0.68).translateZ(-1.12)),w.add(N9(0.78,"palm").translateX(-0.28).translateZ(0.95)),w.add(N9(0.72,"orange").translateX(1.05).translateZ(-0.12)),w.add(x5(z,0.92).translateX(1.12).translateZ(0.92)),K.add(w)}{let w=new $6;w.position.set(3.15,0,-3.15);let f=new Y0({color:12131356,roughness:0.52}),j=new Y0({color:16707722,emissive:16096779,emissiveIntensity:0.65});J.push({mat:j,day:0.42,night:2.2});let y=new $6;y.position.set(-0.42,0,0.52),y.rotation.y=-Math.PI*0.25;let p=MQ(1.48,0.86,0.16,3,f,0.66);y.add(p),y.add(y0(1.56,0.14,0.2,0.02,j,0,0.92,0)),y.add(y0(0.68,0.24,0.18,0.02,Y,0,1.1,0)),y.add(new N0(new i6(0.22,0.26,6),j).translateY(1.34)),w.add(y);let u=new Y0({color:1409085,roughness:0.68}),h=(s,J0,w0)=>{let f0=new $6;f0.position.set(s,0,J0),f0.add(m9(0.66,0.66,X)),f0.add(y0(0.54,0.42,0.54,0.02,W,0,0.21,0)),f0.add(b7(0.6,0.6,0.22,w0,j).translateY(0.41)),w.add(f0)};h(-0.98,-0.78,u),h(0.85,0.72,f);let i=new $6;i.position.set(0.42,0,-0.38),i.rotation.y=-Math.PI*0.25;let m=new $6;m.position.set(0,1.2,0),m.userData.animated=!0,m.add(new N0(new d6(0.78,0.03,6,24),j).translateZ(0.07)),m.add(new N0(new d6(0.78,0.03,6,24),j).translateZ(-0.07)),m.add(r6(0.12,0.12,0.22,10,f,0,0,0).rotateX(Math.PI/2));let n=[],F0=[15680580,2278750,3900150,16096779,15485081,440020,11032055,8702998,16347926,16436245],q0=new D6(0.01,0.01,1.56,5);for(let s=0;s<10;s++){let J0=s/10*Math.PI*2,w0=new N0(q0,F);w0.rotation.z=J0,m.add(w0);let f0=new $6;f0.position.set(Math.cos(J0)*0.78,Math.sin(J0)*0.78,0),f0.add(y0(0.13,0.14,0.14,0.02,new Y0({color:F0[s],emissive:F0[s],emissiveIntensity:0.35}),0,-0.05,0)),m.add(f0),n.push(f0)}i.add(m),[-0.25,0.25].forEach((s)=>{let J0=r6(0.025,0.04,1.28,6,H,s,0.62,0);J0.rotation.z=s<0?-0.18:0.18,i.add(J0)}),w.add(i),Z.push((s)=>{let J0=s*0.55;m.rotation.z=J0,n.forEach((w0)=>{w0.rotation.z=-J0})}),K.add(w)}{let w=new $6;w.position.set(3.75,0,-0.05),w.rotation.y=-Math.PI/2;let f=new $6;f.position.set(-0.42,0,0);let j=new N0(new d6(0.36,0.018,5,18),Y);j.rotation.x=Math.PI/2,j.scale.set(1.55,0.85,1),j.position.set(0,0.07,0.12),f.add(j),f.add(y0(1.1,0.42,0.38,0.025,W,0,0.21,-0.38));let y=y0(1.22,0.05,0.56,0.02,new Y0({color:16317180,roughness:0.3}),0,0.64,-0.22);y.rotation.x=-0.2,f.add(y),[-0.45,0,0.45].forEach((h)=>f.add(r6(0.02,0.025,0.62,6,F,h,0.38,-0.46)));let p=[7877903,1841431,11817737].map((h,i)=>{let m=new $6;m.userData.animated=!0;let n=new Y0({color:h,roughness:0.65});return m.add(y0(0.055,0.055,0.13,0.015,n,0,0.07,0)),m.add(y0(0.045,0.05,0.045,0.01,new Y0({color:i===0?15680580:i===1?3718648:16436245}),0,0.12,-0.01)),f.add(m),{h:m,phase:i*2.1,r:0.34+i*0.05}});Z.push((h)=>{p.forEach(({h:i,phase:m,r:n})=>{let F0=h*1.5+m;i.position.set(Math.cos(F0)*n*1.48,0.03+Math.abs(Math.sin(h*12+m))*0.035,0.12+Math.sin(F0)*n*0.78),i.rotation.y=-F0})}),w.add(f);let u=new $6;u.position.set(0.74,0,0),u.add(m9(1.05,0.9,X)),u.add(y0(0.54,1.42,0.54,0.025,G,-0.18,0.71,-0.08)),[0.36,0.68,1,1.32,1.46].forEach((h)=>u.add(y0(0.64,0.055,0.64,0.015,W,-0.18,h,-0.08))),u.add(y0(0.46,1.02,0.46,0.025,G,0.34,0.51,0.12)),[0.34,0.64,0.94,1.06].forEach((h)=>u.add(y0(0.54,0.05,0.54,0.015,W,0.34,h,0.12))),w.add(u),K.add(w)}{let w=new $6;w.position.set(3.15,0,3.15);let f=new $6;f.position.set(0.28,0,0.32),f.rotation.y=-Math.PI*0.75,f.add(m9(2.25,1.25,X)),f.add(y0(1.92,0.84,0.82,0.03,W,0,0.42,-0.06));let j=MQ(1.86,0.38,0.12,5,U,0.72);j.position.set(0,0.02,0.36),f.add(j),f.add(y0(1.98,0.07,0.92,0.02,Y,0,0.86,-0.02));let y=b7(0.96,2.02,0.32,q,U);y.rotation.y=Math.PI/2,y.position.set(0,0.89,-0.04),f.add(y);for(let s=-2;s<=2;s++){let J0=s*0.36;f.add(y0(0.18,0.24,0.03,0.005,V,J0,0.64,0.36)),f.add(y0(0.25,0.03,0.1,0.008,Y,J0,0.5,0.4)),f.add(y0(0.24,0.08,0.015,0.004,H,J0,0.56,0.44))}f.add(y0(0.56,0.76,0.56,0.025,W,0,1.32,-0.06)),f.add(y0(0.64,0.07,0.64,0.02,U,0,1.72,-0.06));let p=i8(new N0(new i6(0.42,0.38,4),q));p.rotation.y=Math.PI/4,p.position.set(0,1.94,-0.06),f.add(p);let u=new Y0({color:16776171,emissive:16707722,emissiveIntensity:0.48});J.push({mat:u,day:0.28,night:1.9}),f.add(new N0(new F$(0.17,18),u).translateY(1.4).translateZ(0.23)),f.add(C$(14427686,-0.78,0,0.54,Z)),f.add(C$(1483594,0.78,0,0.54,Z)),w.add(f);let h=new $6;h.position.set(-0.92,0,0.72),h.rotation.y=0.22;let i=new Y0({color:7877903,roughness:0.8}),m=new Y0({color:16774645,roughness:0.6}),n=new Y0({color:16007006,emissive:12456508,emissiveIntensity:0.22});J.push({mat:n,day:0.15,night:1}),h.add(y0(0.82,0.1,0.48,0.02,i,0,0.19,0));let F0=i8(new N0(new D6(0.26,0.26,0.78,14,1,!1,0,Math.PI),m));F0.rotation.z=Math.PI/2,F0.position.set(0,0.48,0),h.add(F0);for(let s=-0.32;s<=0.32;s+=0.16)h.add(new N0(new W9(0.065,0),n).translateX(s).translateY(0.76));w.add(h);let q0=new $6;q0.position.set(0.88,0,-0.92),q0.add(y0(0.86,0.48,0.52,0.025,W,-0.06,0.24,-0.1)),q0.add(b7(0.6,0.92,0.2,q,U).rotateY(Math.PI/2).translateY(0.47).translateZ(-0.1)),q0.add(y0(0.56,0.04,0.44,0.015,L,0.04,0.025,0.34)),w.add(q0),w.add(N9(0.72,"orange").translateX(-1.05).translateZ(-0.95)),w.add(x5(z,0.9).translateX(-0.75).translateZ(-0.65)),K.add(w)}K.add(O1(14251782,-1.78,0,1.78,0.78)),K.add(O1(1483594,1.78,0,-1.78,0.78));let D=(w)=>{let f=document.createElement("canvas");f.width=128,f.height=128;let j=f.getContext("2d"),y=j.createRadialGradient(64,64,4,64,64,62);y.addColorStop(0,w),y.addColorStop(0.35,w+"88"),y.addColorStop(1,w+"00"),j.fillStyle=y,j.fillRect(0,0,128,128);let p=new Z7(f);return p.colorSpace=$7,p},M=[],P=(w,f,j,y,p,u=0,h=0.72)=>{let i=new N$({map:D(w),transparent:!0,opacity:u,depthWrite:!1,blending:v8}),m=new CJ(i);m.position.set(f,j,y),m.scale.set(p,p,1),K.add(m),M.push({mat:i,dayOp:u,nightOp:h})};[Math.PI*0.25,Math.PI*0.75,Math.PI*1.25,Math.PI*1.75].forEach((w)=>{let f=Math.cos(w)*1.62,j=Math.sin(w)*1.62,y=x5(z,0.92);y.position.set(f,0,j),K.add(y),P("#fbbf24",f,0.65,j,0.85,0,0.7)}),P("#f59e0b",0,1.3,4.15,2.2,0.08,0.75),P("#22d3ee",-3.4,1.3,0,2.4,0.08,0.78),P("#ec4899",-3.6,1.1,0.4,1.9,0.06,0.68),P("#c084fc",0,1.45,-3.55,2.3,0.08,0.78),P("#fb923c",-3.18,1.35,2.6,1.8,0,0.55),P("#facc15",3.45,1.25,-3.45,2.1,0,0.62),Z.push((w,f)=>{M.forEach((j,y)=>{let p=f?j.nightOp*(0.9+Math.sin(w*3+y)*0.1):j.dayOp;j.mat.opacity+=(p-j.mat.opacity)*0.12})});let _=[14427686,2450411,16096779,1096065].map((w,f)=>{let j=rV(w,J);return K.add(j),{car:j,offset:f/4*Math.PI*2}});Z.push((w)=>{_.forEach(({car:j,offset:y})=>{let p=w*0.52+y;j.position.set(Math.cos(p)*1.92,0.005,Math.sin(p)*1.92),j.rotation.y=-p})});let I=new N0(new L6(0.058,10,8),new Y0({color:15357964,roughness:0.45,emissive:10105874,emissiveIntensity:0.15}));I.castShadow=!1,I.userData.animated=!0,K.add(I);let k=new Y0({color:16317180,roughness:0.5}),B=new t0(0.045,0.032,0.09),S=new t0(0.11,0.012,0.045),g=Array.from({length:5},(w,f)=>{let j=new $6;j.userData.animated=!0;let y=new N0(B,k),p=new N0(S,k);p.position.set(-0.055,0.01,0);let u=new N0(S,k);return u.position.set(0.055,0.01,0),j.add(y,p,u),K.add(j),{group:j,wingL:p,wingR:u,angleOff:f/5*Math.PI*2,radius:0.85+f%3*0.28,baseY:2.05+f%3*0.22,speed:0.55+f%2*0.14}});Z.push((w)=>{let f=w*0.72%2,j=f<1?f:2-f,y=-3.72+j*1.08,p=3.84+Math.sin(j*Math.PI*2)*0.18,u=Math.abs(Math.sin(w*5.2))*0.34,h=Math.sin(j*Math.PI)*0.42;I.position.set(y,0.075+Math.max(u,h),p),I.rotation.z=-w*6,g.forEach((i,m)=>{let n=w*i.speed+i.angleOff;i.group.position.set(-2.45+Math.cos(n)*i.radius,i.baseY+Math.sin(w*2.2+m)*0.14,-2.35+Math.sin(n)*i.radius),i.group.rotation.y=-n;let F0=Math.sin(w*9.5+m*1.4)*0.58;i.wingL.rotation.z=F0,i.wingR.rotation.z=-F0})}),L1(K)}function I8(Q){return Q.userData.shared=!0,Q}var G8=I8(new Y0({color:14870768,metalness:0.86,roughness:0.2})),_6=I8(new Y0({color:15857145,metalness:0.9,roughness:0.16})),o8=I8(new Y0({color:6583435,metalness:0.78,roughness:0.34})),R8=I8(new Y0({color:1976635,metalness:0.35,roughness:0.62})),PQ=I8(new Y0({color:16498468,metalness:0.9,roughness:0.16})),$Z=I8(new Y0({color:16347926,metalness:0.22,roughness:0.34})),g5=I8(new Y0({color:16317180,metalness:0.12,roughness:0.3})),QD=I8(new Y0({color:9684477,metalness:0.78,roughness:0.12})),$D=I8(new Y0({color:5078031,metalness:0.15,roughness:0.18})),JD=I8(new Y0({color:14427686,metalness:0.08,roughness:0.28})),ZD=I8(new Y0({color:2278750,metalness:0.08,roughness:0.38})),KD=I8(new Y0({color:16777215,metalness:1,roughness:0.05,emissive:8141549,emissiveIntensity:0.35})),XD=I8(new D6(0.23,0.27,0.075,18)),WD=I8(new d6(0.232,0.015,6,18));function W0(Q,$,J,Z=0,K=0,X=0,W={}){let Y=new N0($,J);if(Y.position.set(Z,K,X),W.rx)Y.rotation.x=W.rx;if(W.ry)Y.rotation.y=W.ry;if(W.rz)Y.rotation.z=W.rz;if(W.sx||W.sy||W.sz)Y.scale.set(W.sx||1,W.sy||1,W.sz||1);if(W.shadow)Y.castShadow=!0;if(W.spin)Y.userData.spin=!0;return Q.add(Y),Y}var p5=null;function UD(){if(p5)return p5;let Q=new X7;Q.moveTo(0,0.27),Q.lineTo(0.085,0.11),Q.lineTo(0.095,-0.14),Q.lineTo(0.065,-0.24),Q.lineTo(-0.065,-0.24),Q.lineTo(-0.095,-0.14),Q.lineTo(-0.085,0.11),Q.closePath();let $=new W7(Q,{depth:0.095,bevelEnabled:!1});return $.rotateX(Math.PI/2),p5=I8($),$}function B1(Q,$){let J=Y9[Q]||Y9[0],Z=new $6,K=new Y0({color:$,metalness:0.45,roughness:0.24});W0(Z,XD,K,0,0.038,0,{shadow:!0}),W0(Z,WD,_6,0,0.075,0,{rx:Math.PI/2});let X=J.id;if(X==="tophat")W0(Z,new D6(0.255,0.265,0.028,18),G8,0,0.095,0,{sx:0.96,sz:1.08,shadow:!0}),W0(Z,new d6(0.248,0.018,6,18),_6,0,0.108,0,{rx:Math.PI/2,sx:0.96,sy:1.08}),W0(Z,new D6(0.162,0.158,0.068,16),K,0,0.142,0),W0(Z,new t0(0.055,0.042,0.022),PQ,0,0.142,0.162),W0(Z,new D6(0.195,0.154,0.28,16),G8,0,0.305,0,{shadow:!0}),W0(Z,new d6(0.19,0.013,6,16),_6,0,0.445,0,{rx:Math.PI/2}),W0(Z,new D6(0.17,0.17,0.012,16),o8,0,0.446,0);else if(X==="dog"){W0(Z,new n6(0.165,0.145,0.28,2,0.038),G8,0,0.225,-0.02,{shadow:!0});let W=new D6(0.034,0.03,0.115,8);[[-0.054,0.08],[0.054,0.08],[-0.054,-0.11],[0.054,-0.11]].forEach(([U,N])=>{W0(Z,W,G8,U,0.132,N)}),W0(Z,new D6(0.058,0.068,0.09,10),G8,0,0.3,0.095,{rx:0.25}),W0(Z,new d6(0.066,0.018,6,12),K,0,0.295,0.1,{rx:Math.PI/2+0.22}),W0(Z,new L6(0.022,8,6),PQ,0,0.27,0.165),W0(Z,new n6(0.13,0.125,0.135,2,0.028),G8,0,0.375,0.12,{shadow:!0}),W0(Z,new n6(0.088,0.088,0.135,2,0.024),_6,0,0.352,0.215),W0(Z,new t0(0.075,0.042,0.085),o8,0,0.302,0.205),W0(Z,new L6(0.022,8,6),R8,0,0.376,0.285);let Y=new i6(0.036,0.095,4);W0(Z,Y,_6,-0.046,0.468,0.105,{rz:0.14}),W0(Z,Y,_6,0.046,0.468,0.105,{rz:-0.14}),W0(Z,new i6(0.032,0.13,6),_6,0,0.325,-0.165,{rx:-0.28})}else if(X==="car"){W0(Z,new n6(0.195,0.09,0.43,2,0.024),G8,0,0.165,0,{shadow:!0}),W0(Z,new n6(0.148,0.085,0.205,2,0.022),_6,0,0.215,0.1),W0(Z,new t0(0.11,0.078,0.022),o8,0,0.195,0.212),W0(Z,new t0(0.046,0.014,0.39),K,0,0.26,0.01),W0(Z,new L6(0.092,10,8),G8,0,0.205,-0.135,{sx:1,sy:0.85,sz:1.25}),W0(Z,new t0(0.135,0.048,0.125),R8,0,0.212,-0.025),W0(Z,new t0(0.148,0.075,0.016),QD,0,0.275,0.032,{rx:-0.45});let W=new D6(0.022,0.022,0.032,8);W0(Z,W,PQ,-0.068,0.205,0.205,{rx:Math.PI/2}),W0(Z,W,PQ,0.068,0.205,0.205,{rx:Math.PI/2});let Y=new D6(0.062,0.062,0.046,12),U=new D6(0.034,0.034,0.052,10);[[-0.12,0.135],[0.12,0.135],[-0.12,-0.135],[0.12,-0.135]].forEach(([N,q])=>{W0(Z,Y,R8,N,0.136,q,{rz:Math.PI/2}),W0(Z,U,_6,N,0.136,q,{rz:Math.PI/2})})}else if(X==="ship"){W0(Z,UD(),G8,0,0.185,0,{shadow:!0}),W0(Z,new t0(0.194,0.024,0.28),K,0,0.115,-0.02),W0(Z,new t0(0.118,0.078,0.19),_6,0,0.222,-0.015,{shadow:!0}),W0(Z,new t0(0.085,0.072,0.095),G8,0,0.292,0.02),W0(Z,new D6(0.008,0.012,0.15,6),o8,0,0.39,0.03),W0(Z,new t0(0.085,0.01,0.01),o8,0,0.425,0.03);let W=new D6(0.024,0.028,0.12,10),Y=new D6(0.026,0.026,0.026,10);[-0.035,-0.105].forEach((q)=>{W0(Z,W,o8,0,0.315,q,{rx:-0.16}),W0(Z,Y,K,0,0.355,q-0.007,{rx:-0.16})});let U=new D6(0.036,0.042,0.036,8),N=new D6(0.007,0.007,0.095,6);W0(Z,U,o8,0,0.205,0.135),W0(Z,N,R8,-0.012,0.215,0.185,{rx:Math.PI/2-0.15}),W0(Z,N,R8,0.012,0.215,0.185,{rx:Math.PI/2-0.15}),W0(Z,U,o8,0,0.205,-0.16),W0(Z,N,R8,0,0.215,-0.205,{rx:Math.PI/2+0.15})}else if(X==="boot"){W0(Z,new n6(0.165,0.042,0.35,2,0.014),o8,0,0.1,0.015),W0(Z,new t0(0.152,0.048,0.12),R8,0,0.102,-0.1),W0(Z,new L6(0.092,10,8),_6,0,0.162,0.088,{sx:0.94,sy:0.82,sz:1.32,shadow:!0}),W0(Z,new n6(0.145,0.115,0.18,2,0.032),G8,0,0.175,-0.025),W0(Z,new D6(0.082,0.074,0.245,12),G8,0,0.312,-0.062,{rx:-0.08,shadow:!0}),W0(Z,new d6(0.082,0.022,6,12),K,0,0.428,-0.072,{rx:Math.PI/2-0.08});let W=new t0(0.062,0.014,0.018);[0.23,0.28,0.33].forEach((Y,U)=>{W0(Z,W,PQ,0,Y,0.028-U*0.008)})}else if(X==="thimble"){W0(Z,new d6(0.152,0.022,6,18),_6,0,0.098,0,{rx:Math.PI/2}),W0(Z,new D6(0.145,0.154,0.048,16),K,0,0.132,0),W0(Z,new D6(0.112,0.145,0.245,16),G8,0,0.275,0,{shadow:!0}),W0(Z,new L6(0.112,14,10,0,Math.PI*2,0,Math.PI/2),_6,0,0.395,0);let W=new L6(0.014,6,6);[[0.22,0.138,10],[0.3,0.126,9],[0.37,0.114,8]].forEach(([Y,U,N],q)=>{for(let H=0;H<N;H++){let F=H/N*Math.PI*2+q*0.3;W0(Z,W,o8,Math.cos(F)*U,Y,Math.sin(F)*U)}})}else if(X==="cat"){W0(Z,new L6(0.122,12,10),G8,0,0.225,-0.02,{sx:0.94,sy:1.32,sz:0.98,shadow:!0});let W=new L6(0.042,8,6);W0(Z,W,_6,-0.048,0.105,0.088,{sz:1.25}),W0(Z,W,_6,0.048,0.105,0.088,{sz:1.25}),W0(Z,new d6(0.072,0.018,6,12),K,0,0.352,0.01,{rx:Math.PI/2}),W0(Z,new L6(0.024,8,6),PQ,0,0.338,0.088),W0(Z,new L6(0.095,12,10),_6,0,0.432,0.025,{shadow:!0}),W0(Z,new L6(0.024,6,6),R8,0,0.422,0.118,{sx:1.1,sy:0.8});let Y=new i6(0.038,0.095,4);W0(Z,Y,_6,-0.056,0.525,0.018,{rz:0.22}),W0(Z,Y,_6,0.056,0.525,0.018,{rz:-0.22}),W0(Z,new d6(0.125,0.022,6,14,Math.PI*1.15),_6,0.01,0.135,-0.025,{rx:Math.PI/2-0.18,rz:-0.4})}else if(X==="penguin"){W0(Z,new L6(0.132,12,10),R8,0,0.265,0,{sx:0.94,sy:1.42,sz:0.94,shadow:!0}),W0(Z,new L6(0.108,10,8),g5,0,0.245,0.058,{sx:0.84,sy:1.24,sz:0.62}),W0(Z,new d6(0.084,0.02,6,12),K,0,0.392,0.005,{rx:Math.PI/2}),W0(Z,new L6(0.092,12,10),R8,0,0.455,0.01,{shadow:!0}),W0(Z,new i6(0.035,0.095,6),$Z,0,0.445,0.125,{rx:Math.PI/2});let W=new L6(0.016,6,6);W0(Z,W,g5,-0.042,0.478,0.078),W0(Z,W,g5,0.042,0.478,0.078);let Y=new L6(0.068,8,6);W0(Z,Y,R8,-0.132,0.275,0.01,{sx:0.32,sy:1.5,sz:0.65,rz:0.32}),W0(Z,Y,R8,0.132,0.275,0.01,{sx:0.32,sy:1.5,sz:0.65,rz:-0.32});let U=new t0(0.068,0.025,0.105);W0(Z,U,$Z,-0.056,0.092,0.055,{ry:0.18}),W0(Z,U,$Z,0.056,0.092,0.055,{ry:-0.18})}else if(X==="duck"){W0(Z,new L6(0.142,12,10),G8,0,0.205,-0.015,{sx:0.94,sy:0.84,sz:1.3,shadow:!0}),W0(Z,new i6(0.054,0.115,6),_6,0,0.265,-0.185,{rx:-0.78});let W=new L6(0.078,8,6);W0(Z,W,_6,-0.132,0.225,-0.01,{sx:0.34,sy:0.72,sz:1.28,rz:-0.15}),W0(Z,W,_6,0.132,0.225,-0.01,{sx:0.34,sy:0.72,sz:1.28,rz:0.15}),W0(Z,new d6(0.066,0.018,6,12),K,0,0.312,0.078,{rx:Math.PI/2}),W0(Z,new L6(0.094,12,10),_6,0,0.392,0.095,{shadow:!0}),W0(Z,new L6(0.054,10,8),$Z,0,0.374,0.202,{sx:1.16,sy:0.44,sz:1.32});let Y=new L6(0.015,6,6);W0(Z,Y,R8,-0.052,0.418,0.162),W0(Z,Y,R8,0.052,0.418,0.162)}else if(X==="dino"){W0(Z,new L6(0.112,10,8),G8,0,0.265,-0.01,{sx:0.86,sy:1.25,sz:1.15,rx:0.32,shadow:!0}),W0(Z,new t0(0.032,0.038,0.12),K,0,0.365,-0.04,{rx:0.55}),W0(Z,new i6(0.072,0.29,8),_6,0,0.215,-0.195,{rx:-1.28});let W=new L6(0.062,8,6),Y=new D6(0.028,0.032,0.11,8),U=new t0(0.062,0.024,0.095);[-0.075,0.075].forEach((H)=>{W0(Z,W,_6,H,0.2,-0.02,{sx:0.72,sy:1.22,sz:1.05}),W0(Z,Y,o8,H,0.135,-0.015),W0(Z,U,_6,H,0.092,0.018)}),W0(Z,new D6(0.056,0.072,0.12,8),G8,0,0.375,0.055,{rx:0.35}),W0(Z,new n6(0.125,0.108,0.205,2,0.024),_6,0,0.455,0.125,{shadow:!0}),W0(Z,new t0(0.096,0.038,0.155),o8,0,0.388,0.132,{rx:0.14});let N=new L6(0.015,6,6);W0(Z,N,R8,-0.062,0.478,0.145),W0(Z,N,R8,0.062,0.478,0.145);let q=new t0(0.026,0.026,0.082);W0(Z,q,_6,-0.065,0.305,0.105,{rx:0.35}),W0(Z,q,_6,0.065,0.305,0.105,{rx:0.35})}else if(X==="olive")W0(Z,new L6(0.175,16,12),$D,0,0.295,0,{sx:0.88,sy:1.24,sz:0.88,shadow:!0}),W0(Z,new L6(0.062,10,8),JD,0,0.475,0.045),W0(Z,new L6(0.072,8,6),ZD,0.075,0.495,-0.02,{sx:1.15,sy:0.24,sz:0.56,rz:-0.35});else W0(Z,new D6(0.022,0.032,0.08,8),_6,0,0.115,0),W0(Z,new W9(0.195,1),KD,0,0.325,0,{shadow:!0,spin:!0}),W0(Z,new d6(0.228,0.014,6,20,Math.PI*1.2),_6,0,0.325,0,{rz:-Math.PI*0.6});return Z}var P9=1.1,C9=1.65,JZ=1.65,x7=2*C9+9*P9,YD=x7/2,a8=YD-C9/2,v0=0.22;class m5{constructor(Q,$,J=null){this.container=Q,this.onTileClick=$,this.isNight=!1,this.cameraMode="auto",this.userInteracting=!1,this.lastUserDragTime=0,this.isTabHidden=document.hidden,this.lastRenderTime=0,this.lastBgAz=null,this.lastBgPol=null;let Z=window.innerWidth<820||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4;this.quality=J||(Z?"eco":"normal"),this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileById={},this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.shockwaves=[],this.flyingBills=[],this.flyingCoins=[],this.tileBounces=[],this.tileFlips=[],this.bankruptAnims=[],this.diceAnim=null,this.cardAnim=null,this.clubPartyAnim=null,this.jailAnim=null,this.jailSirenTimer=0,this.activePlayerId=null,this.fxTimeouts=new Set,this.sharedFxGeos={particle:new t0(0.09,0.09,0.09),bill:new t0(0.32,0.014,0.16),coin:new D6(0.11,0.11,0.032,10),ring:new j7(0.22,0.34,22),card:new n6(0.95,0.04,0.62,1,0.01)},Object.values(this.sharedFxGeos).forEach((K)=>{K.userData.shared=!0}),this.sharedFxMats={coin:new Y0({color:16436245,metalness:0.88,roughness:0.18,emissive:13273604,emissiveIntensity:0.25})},this.sharedFxMats.coin.userData.shared=!0,this.fxParticleMats=new Map,this.fxBillMats=new Map,this.camGoalPos=new A(0,16.2,14.8),this.camGoalTarget=new A(0,0.25,1.55),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),R1(this.scene,v0,this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.buildJailEffects(),this.buildClubSpotlights(),this.initInteraction(),this.setQuality(this.quality),document.addEventListener("visibilitychange",()=>{if(this.isTabHidden=document.hidden,!this.isTabHidden)this.clock.getDelta(),this.lastRenderTime=0}),this.clock=new lJ,this.animate(0)}initRenderer(){this.scene=new DQ;let Q=this.container.clientWidth||window.innerWidth,$=this.container.clientHeight||window.innerHeight;this.camera=new C8(40,Q/$,0.2,140),this.camera.position.set(0,15.2,13.4),this.renderer=new j5({antialias:!0,alpha:!0,stencil:!1,powerPreference:"default"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.setSize(Q,$),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=M7,this.renderer.toneMapping=tQ,this.renderer.toneMappingExposure=1.04,this.container.appendChild(this.renderer.domElement);let J=new EQ(this.renderer),Z=new h5;this.scene.environment=J.fromScene(Z,0.04).texture,this.scene.environmentIntensity=0.58,Z.dispose(),J.dispose(),this.controls=new f5(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=3.6,this.controls.maxDistance=28,this.controls.maxPolarAngle=Math.PI*0.45,this.controls.minPolarAngle=0.14,this.controls.target.set(0,0.3,0.1),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let K=this.container.clientWidth||window.innerWidth,X=this.container.clientHeight||window.innerHeight;this.camera.aspect=K/X,this.camera.updateProjectionMatrix(),this.renderer.setSize(K,X)})}setQuality(Q){this.quality=Q==="eco"||Q==="high"?Q:"normal";let $=window.devicePixelRatio||1;if(this.quality==="eco"){if(this.renderer.setPixelRatio(Math.min($,1)),this.renderer.shadowMap.enabled=!1,this.sunLight)this.sunLight.castShadow=!1}else if(this.quality==="high"){if(this.renderer.setPixelRatio(Math.min($,1.75)),this.renderer.shadowMap.enabled=!0,this.sunLight){if(this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.x!==1024){if(this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.map)this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null}}}else if(this.renderer.setPixelRatio(Math.min($,1.35)),this.renderer.shadowMap.enabled=!0,this.sunLight){if(this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.x!==512){if(this.sunLight.shadow.mapSize.set(512,512),this.sunLight.shadow.map)this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null}}if(this.ambientSparkles)this.ambientSparkles.visible=this.quality!=="eco"||this.theme==="galaxy"||this.theme==="night";this.renderer.shadowMap.needsUpdate=!0}createSparkleTexture(){let $=document.createElement("canvas");$.width=64,$.height=64;let J=$.getContext("2d"),Z=J.createRadialGradient(32,32,1,32,32,29.44);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.25,"rgba(255,255,255,0.85)"),Z.addColorStop(0.55,"rgba(200,230,255,0.22)"),Z.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=Z,J.fillRect(0,0,64,64),J.strokeStyle="rgba(255,255,255,0.65)",J.lineWidth=2,J.beginPath(),J.moveTo(32,6),J.lineTo(32,58),J.moveTo(6,32),J.lineTo(58,32),J.stroke();let K=new Z7($);return K.colorSpace=$7,K}initLightsAndEnvironment(){this.theme="day",this.bgLayerEls={day:document.getElementById("bg-img-day"),sunset:document.getElementById("bg-img-sunset"),night:document.getElementById("bg-img-night"),galaxy:document.getElementById("bg-img-galaxy")};let Q=this.createSparkleTexture(),$=130,J=new Float32Array($*3),Z=new Float32Array($*3),K=[new Z6(16777215),new Z6(12248829),new Z6(16707722),new Z6(15235577),new Z6(9684477)];for(let N=0;N<$;N++){let q=13.5+Math.random()*28,H=Math.random()*Math.PI*2,F=(Math.random()-0.35)*20;J[N*3]=Math.cos(H)*q,J[N*3+1]=F,J[N*3+2]=Math.sin(H)*q;let G=K[N%K.length];Z[N*3]=G.r,Z[N*3+1]=G.g,Z[N*3+2]=G.b}let X=new c6;X.setAttribute("position",new W8(J,3)),X.setAttribute("color",new W8(Z,3)),this.ambientSparklesMat=new q$({size:0.55,map:Q,vertexColors:!0,transparent:!0,opacity:0.32,depthWrite:!1,blending:v8,fog:!1}),this.ambientSparkles=new AJ(X,this.ambientSparklesMat),this.scene.add(this.ambientSparkles),this.shootingStars=[];let W=new D6(0.004,0.045,2.8,5);W.rotateZ(Math.PI/2);for(let N=0;N<2;N++){let q=new H8({color:N===1?12248829:16776171,transparent:!0,opacity:0,depthWrite:!1,blending:v8,fog:!1}),H=new N0(W,q);this.scene.add(H),this.shootingStars.push({mesh:H,mat:q,timer:1.5+N*3.8,duration:1.1,start:new A,dir:new A})}this.cosmicAura=new N0(new j7(8.8,12.2,48),new H8({color:8490232,side:N8,transparent:!0,opacity:0.16,depthWrite:!1,blending:v8,fog:!1})),this.cosmicAura.rotation.x=-Math.PI/2,this.cosmicAura.position.y=-0.38,this.cosmicAura.visible=!1,this.scene.add(this.cosmicAura),this.hemiLight=new gJ(16120575,9138515,0.85),this.scene.add(this.hemiLight),this.sunLight=new D$(16773590,2.05),this.sunLight.position.set(12,22,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(512,512),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=48;let Y=8.5;this.sunLight.shadow.camera.left=-Y,this.sunLight.shadow.camera.right=Y,this.sunLight.shadow.camera.top=Y,this.sunLight.shadow.camera.bottom=-Y,this.sunLight.shadow.bias=-0.0005,this.scene.add(this.sunLight),this.fillLight=new D$(9684477,0.42),this.fillLight.position.set(-14,10,-10),this.scene.add(this.fillLight),this.nightLights=[];let U=(N,q,H,F,G=12)=>{let V=new kQ(N,0,G,1.4);V.position.set(q,H,F),this.scene.add(V),this.nightLights.push(V)};U(16498468,0.5,2.8,1.2,13),U(11032055,-2,2.6,-2.2,12.5)}getTileTransform(Q){if(Q===0)return{x:a8,y:v0,z:a8,rotY:0,outX:0.7,outZ:0.7,w:C9,d:C9};if(Q<10)return{x:(4-(Q-1))*P9,y:v0,z:a8,rotY:0,outX:0,outZ:1,w:P9,d:JZ};if(Q===10)return{x:-a8,y:v0,z:a8,rotY:0,outX:-0.7,outZ:0.7,w:C9,d:C9};if(Q<20){let J=Q-11;return{x:-a8,y:v0,z:(4-J)*P9,rotY:-Math.PI/2,outX:-1,outZ:0,w:P9,d:JZ}}if(Q===20)return{x:-a8,y:v0,z:-a8,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:C9,d:C9};if(Q<30)return{x:(Q-21-4)*P9,y:v0,z:-a8,rotY:Math.PI,outX:0,outZ:-1,w:P9,d:JZ};if(Q===30)return{x:a8,y:v0,z:-a8,rotY:Math.PI,outX:0.7,outZ:-0.7,w:C9,d:C9};let $=Q-31;return{x:a8,y:v0,z:($-4)*P9,rotY:Math.PI/2,outX:1,outZ:0,w:P9,d:JZ}}buildBoard(){let Q=new Y0({map:G1(),roughness:0.42,metalness:0.12}),$=new Y0({color:14251782,metalness:0.88,roughness:0.22}),J=new N0(new n6(x7+1.15,0.54,x7+1.15,4,0.14),Q);J.position.y=-0.07,J.castShadow=!0,J.receiveShadow=!0,this.scene.add(J);let Z=new N0(new n6(x7+0.34,0.24,x7+0.34,3,0.05),$);Z.position.y=0.09,Z.receiveShadow=!0,this.scene.add(Z);let K=new N0(new t0(x7+0.08,0.16,x7+0.08),new Y0({color:1450523,roughness:0.5}));K.position.y=0.138,K.receiveShadow=!0,this.scene.add(K);let X=9*P9,W=new N0(new U9(X,X),new Y0({map:N1(),roughness:0.72,metalness:0.04}));W.rotation.x=-Math.PI/2,W.position.y=v0,W.receiveShadow=!0,this.scene.add(W);let Y=new N0(new d6(1.58,0.055,14,56),$);Y.rotation.x=Math.PI/2,Y.position.set(0,v0+0.03,0),Y.castShadow=!0,this.scene.add(Y),d0.forEach((U)=>{let N=this.getTileTransform(U.id),q=V1(U),H=new Y0({map:q,roughness:0.48,metalness:0.06}),F=new N0(new U9(N.w-0.015,N.d-0.015),H);if(F.rotation.order="YXZ",F.rotation.x=-Math.PI/2,F.rotation.y=N.rotY,F.position.set(N.x,v0+0.004,N.z),F.receiveShadow=!0,F.userData.tileId=U.id,this.scene.add(F),this.tileMeshes.push(F),this.tileById[U.id]=F,U.type==="property"||U.type==="station"||U.type==="utility"){let G=new N0(new n6(N.w*0.76,0.075,0.14,2,0.025),new Y0({color:16777215,roughness:0.25,metalness:0.35}));G.position.set(N.x+N.outX*(N.d*0.46),v0+0.04,N.z+N.outZ*(N.d*0.46)),G.rotation.y=N.rotY,G.visible=!1,G.castShadow=!0,this.scene.add(G),this.tileOwnerBars[U.id]=G;let V=new N0(new U9(N.w-0.05,N.d-0.05),new H8({color:8330525,transparent:!0,opacity:0.38}));V.rotation.order="YXZ",V.rotation.x=-Math.PI/2,V.rotation.y=N.rotY,V.position.set(N.x,v0+0.01,N.z),V.visible=!1,this.scene.add(V),this.tileMortgageOverlays[U.id]=V;let L=new $6;L.position.set(N.x,v0,N.z),L.rotation.y=N.rotY,this.scene.add(L),this.houseGroups[U.id]=L}})}buildDice(){let $=[3,4,1,6,2,5].map((Z)=>new Y0({map:D1(Z),roughness:0.18,metalness:0.08})),J=new t0(0.58,0.58,0.58);this.diceMeshes=[0,1].map((Z)=>{let K=new N0(J,$);return K.rotation.order="YXZ",K.castShadow=!0,K.receiveShadow=!0,K.position.set(Z===0?-0.52:0.52,v0+0.29,0),this.scene.add(K),K}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(Q,$=0){switch(Q){case 1:return new U8(0,$,0,"YXZ");case 6:return new U8(Math.PI,$,0,"YXZ");case 2:return new U8(-Math.PI/2,$,0,"YXZ");case 5:return new U8(Math.PI/2,$,0,"YXZ");case 3:return new U8(0,$,Math.PI/2,"YXZ");case 4:return new U8(0,$,-Math.PI/2,"YXZ");default:return new U8(0,$,0,"YXZ")}}setDieImmediate(Q,$){this.diceMeshes[Q].rotation.copy(this.getEulerForDieFace($,Q===0?0.22:-0.3))}rollDice3D(Q,$,J,Z=0,K=1){if(this.cameraMode==="auto")this.setAutoCameraGoal(new A(0,8.6,7.6),new A(0,0.3,0));let X=[{pos:new A(-0.52,v0+0.29,0.12),num:Q,yaw:(Math.random()-0.5)*0.9},{pos:new A(0.52,v0+0.29,-0.1),num:$,yaw:(Math.random()-0.5)*0.9}],W=(Z%4+4)%4,Y;if(W===1)Y=[new A(-3.8,3.6,-1.1),new A(-3.6,3.8,1.1)];else if(W===2)Y=[new A(-1.4,3.6,-3.7),new A(1.4,3.8,-3.5)];else if(W===3)Y=[new A(3.8,3.6,-1.1),new A(3.6,3.8,1.1)];else Y=[new A(-1.8,3.6,3.2),new A(1.8,3.8,3.1)];let U=[new A(Math.random()*6,Math.random()*6,Math.random()*6),new A(Math.random()*6,Math.random()*6,Math.random()*6)],N=Math.max(0.5,K||1);this.diceAnim={elapsed:0,duration:1.55/N,starts:Y,targets:X,startRots:U,onComplete:J}}buildActiveHalo(){this.activeHalo=new N0(new j7(0.28,0.42,24),new H8({color:16436245,side:N8,transparent:!0,opacity:0.9})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=v0+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}buildJailEffects(){let Q=this.getTileTransform(10);this.jailBasePos=new A(Q.x+0.35,v0,Q.z-0.13);let $=new $6,J=new Y0({color:3359061,metalness:0.86,roughness:0.28}),Z=new Y0({color:16347926,emissive:15357964,emissiveIntensity:0.45,roughness:0.35}),K=0.92,X=0.92,W=new D6(0.018,0.018,X,8),Y=new t0(K+0.06,0.055,0.055),U=new t0(0.055,0.055,K+0.06);[0.03,X].forEach((G)=>{[-K/2,K/2].forEach((V)=>{let L=new N0(Y,J);L.position.set(0,G,V),L.castShadow=!0,$.add(L)}),[-K/2,K/2].forEach((V)=>{let L=new N0(U,J);L.position.set(V,G,0),L.castShadow=!0,$.add(L)})}),[-K/2,-K/4,0,K/4,K/2].forEach((G)=>{[-K/2,K/2].forEach((V)=>{let L=new N0(W,J);if(L.position.set(G,X/2,V),L.castShadow=!0,$.add(L),Math.abs(G)<K/2-0.01){let z=new N0(W,J);z.position.set(V,X/2,G),z.castShadow=!0,$.add(z)}})});let q=new N0(new t0(0.54,0.07,0.14),Z);q.position.set(0,X+0.06,K/2),$.add(q),this.jailSirenGroup=new $6,this.jailSirenGroup.position.set(0,X+0.16,0),this.jailDomeMatR=new Y0({color:15680580,emissive:16720418,emissiveIntensity:3}),this.jailDomeMatB=new Y0({color:3718648,emissive:959977,emissiveIntensity:3});let H=new N0(new L6(0.095,10,8),this.jailDomeMatR);H.position.x=-0.18;let F=new N0(new L6(0.095,10,8),this.jailDomeMatB);F.position.x=0.18,this.jailSirenGroup.add(H,F),this.jailSirenGroup.visible=!1,$.add(this.jailSirenGroup),$.position.copy(this.jailBasePos),$.visible=!1,this.scene.add($),this.jailCage=$}buildClubSpotlights(){let Q=new $6,$=new i6(1.15,4.4,20,1,!0);$.translate(0,-2.2,0),this.clubBeamMat1=new H8({color:16436245,transparent:!0,opacity:0,side:N8,blending:v8,depthWrite:!1}),this.clubBeamMat2=new H8({color:15485081,transparent:!0,opacity:0,side:N8,blending:v8,depthWrite:!1}),this.clubBeam1=new N0($,this.clubBeamMat1),this.clubBeam1.position.set(-0.55,4.4,0),this.clubBeam2=new N0($,this.clubBeamMat2),this.clubBeam2.position.set(0.55,4.4,0),Q.add(this.clubBeam1,this.clubBeam2),Q.visible=!1,this.scene.add(Q),this.clubSpotlightGroup=Q}scheduleFxTimeout(Q,$){let J=setTimeout(()=>{this.fxTimeouts.delete(J),Q()},$);return this.fxTimeouts.add(J),J}disposeObject3D(Q){if(!Q)return;let $=new Set,J=new Set;Q.traverse((Z)=>{if(Z.geometry&&!Z.geometry.userData?.shared)$.add(Z.geometry);if(Z.material){let K=Array.isArray(Z.material)?Z.material:[Z.material];for(let X of K)if(X&&!X.userData?.shared)J.add(X)}}),$.forEach((Z)=>Z.dispose()),J.forEach((Z)=>Z.dispose())}getFxParticleMat(Q){let $=this.fxParticleMats.get(Q);if(!$){if($=new H8({color:Q}),this.fxParticleMats.size<48)$.userData.shared=!0,this.fxParticleMats.set(Q,$)}return $}getFxBillMat(Q,$){let J=`${Q}_${$?1:0}`,Z=this.fxBillMats.get(J);if(!Z){if(Z=new Y0({color:$?16436245:Q,emissive:Q,emissiveIntensity:0.25,roughness:0.35}),this.fxBillMats.size<48)Z.userData.shared=!0,this.fxBillMats.set(J,Z)}return Z}clearHouseGroup(Q){if(!Q)return;if(this.dropAnims.length>0)this.dropAnims=this.dropAnims.filter(($)=>$.obj&&$.obj.parent!==Q);for(let $ of Q.children)this.disposeObject3D($);Q.clear(),Q.userData.count=0}resetMatch(){if(this.fxTimeouts)this.fxTimeouts.forEach((Q)=>clearTimeout(Q)),this.fxTimeouts.clear();if(this.diceAnim=null,this.diceMeshes&&this.diceMeshes.length>=2)this.diceMeshes[0].position.set(-0.52,v0+0.29,0),this.diceMeshes[1].position.set(0.52,v0+0.29,0),this.setDieImmediate(0,5),this.setDieImmediate(1,2);if(this.hopAnims=[],this.bankruptAnims=[],this.dropAnims=[],this.cardAnim&&this.cardAnim.mesh)this.scene.remove(this.cardAnim.mesh),this.disposeObject3D(this.cardAnim.mesh);if(this.cardAnim=null,this.clubPartyAnim=null,this.clubSpotlightGroup)this.clubSpotlightGroup.visible=!1;if(this.clubBeamMat1)this.clubBeamMat1.opacity=0;if(this.clubBeamMat2)this.clubBeamMat2.opacity=0;if(this.jailAnim=null,this.jailSirenTimer=0,this.jailSirenGroup)this.jailSirenGroup.visible=!1,this.jailSirenGroup.rotation.set(0,0,0);if(this.jailCage){if(this.jailCage.visible=!1,this.jailBasePos)this.jailCage.position.copy(this.jailBasePos);this.jailCage.rotation.set(0,0,0)}for(let Q of this.tileBounces)if(Q.mesh)Q.mesh.position.y=Q.baseY;this.tileBounces=[];for(let Q of this.tileFlips)if(Q.mesh)Q.mesh.position.y=Q.baseY,Q.mesh.rotation.x=Q.baseRotX;this.tileFlips=[];for(let Q of this.shockwaves)if(this.scene.remove(Q.mesh),Q.mesh.material&&!Q.mesh.material.userData?.shared)Q.mesh.material.dispose();this.shockwaves=[];for(let Q of this.particles)if(this.scene.remove(Q.mesh),Q.mesh.material&&!Q.mesh.material.userData?.shared)Q.mesh.material.dispose();this.particles=[];for(let Q of this.flyingBills)if(this.scene.remove(Q.mesh),Q.mesh.material&&!Q.mesh.material.userData?.shared)Q.mesh.material.dispose();this.flyingBills=[];for(let Q of this.flyingCoins)if(this.scene.remove(Q.mesh),Q.mesh.material&&!Q.mesh.material.userData?.shared)Q.mesh.material.dispose();if(this.flyingCoins=[],this.activePlayerId=null,this.activeHalo)this.activeHalo.visible=!1,this.activeHalo.scale.set(1,1,1);Object.values(this.tokenMeshes).forEach((Q)=>{this.scene.remove(Q),this.disposeObject3D(Q)}),this.tokenMeshes={},Object.values(this.houseGroups).forEach((Q)=>this.clearHouseGroup(Q)),Object.values(this.tileOwnerBars).forEach((Q)=>{Q.visible=!1}),Object.values(this.tileMortgageOverlays).forEach((Q)=>{Q.visible=!1})}triggerJailSlam(){if(this.jailCage.visible=!0,this.jailCage.position.set(this.jailBasePos.x,v0+4.4,this.jailBasePos.z),this.jailCage.rotation.set(0,0,0),this.jailAnim={mode:"slam",elapsed:0,duration:0.62},this.jailSirenTimer=2.8,this.jailSirenGroup.visible=!0,this.cameraMode==="auto")this.focusCameraOnTile(10)}triggerJailShake(){this.jailCage.visible=!0,this.jailAnim={mode:"shake",elapsed:0,duration:0.65},this.jailSirenTimer=Math.max(this.jailSirenTimer,1.1),this.jailSirenGroup.visible=!0}triggerJailEscape(Q=!1){if(this.spawnShockwave(this.jailBasePos,2278750,3),this.spawnBurst(new A(this.jailBasePos.x,v0+0.85,this.jailBasePos.z),16436245,26),!Q)this.jailAnim={mode:"lift",elapsed:0,duration:0.7}}triggerClubParty(Q){let $=this.getTileTransform(Q),J={5:[16436245,16096779],15:[2282478,15485081],25:[12616956,3718648]},[Z,K]=J[Q]||[16436245,15485081];this.clubBeamMat1.color.setHex(Z),this.clubBeamMat2.color.setHex(K),this.clubSpotlightGroup.position.set($.x,v0,$.z),this.clubSpotlightGroup.visible=!0,this.clubPartyAnim={elapsed:0,duration:2.8},this.spawnShockwave(new A($.x,v0,$.z),Z,2.8),this.scheduleFxTimeout(()=>this.spawnShockwave(new A($.x,v0,$.z),K,3.2),220),this.spawnBurst(new A($.x,v0+0.7,$.z),Z,20),this.spawnBurst(new A($.x,v0+0.9,$.z),K,16)}triggerCardDraw3D(Q,$){if(this.cardAnim&&this.cardAnim.mesh)this.scene.remove(this.cardAnim.mesh),this.disposeObject3D(this.cardAnim.mesh);let J=Q?16347926:16436245,Z=new N0(this.sharedFxGeos.card,new Y0({color:J,emissive:J,emissiveIntensity:0.45,roughness:0.25})),K=new A(Q?2.2:-2.2,v0+0.28,Q?-2.2:2.2);Z.position.copy(K),this.scene.add(Z),this.spawnBurst(K.clone().add(new A(0,0.2,0)),J,16),this.cardAnim={mesh:Z,start:K,elapsed:0,duration:0.68,onDone:$}}spawnShockwave(Q,$=16436245,J=2.4){let Z=new N0(this.sharedFxGeos.ring,new H8({color:$,side:N8,transparent:!0,opacity:0.9}));Z.rotation.x=-Math.PI/2,Z.position.set(Q.x,v0+0.03,Q.z),this.scene.add(Z),this.shockwaves.push({mesh:Z,elapsed:0,duration:0.62,maxScale:J})}bounceTile(Q,$=0){let J=this.tileById[Q];if(!J)return;this.tileBounces.push({mesh:J,baseY:v0+0.004,elapsed:-$,duration:0.46})}celebratePurchase(Q,$){let J=this.getTileTransform(Q),Z=new A(J.x,v0,J.z);this.bounceTile(Q,0),this.spawnShockwave(Z,$,2.5),this.spawnBurst(new A(J.x,v0+0.55,J.z),$,16)}celebrateMonopoly(Q,$){Q.forEach((J,Z)=>{this.bounceTile(J,Z*0.12),this.scheduleFxTimeout(()=>{let K=this.getTileTransform(J);this.spawnShockwave(new A(K.x,v0,K.z),$,2.9),this.spawnBurst(new A(K.x,v0+0.65,K.z),16436245,16)},Z*140)})}triggerMortgageFlip(Q,$){let J=this.tileById[Q];if(!J)return;let Z=this.getTileTransform(Q),K=$?15680580:3718648;this.tileFlips.push({mesh:J,baseY:v0+0.004,baseRotX:-Math.PI/2,elapsed:0,duration:0.56}),this.spawnShockwave(new A(Z.x,v0,Z.z),K,2.4),this.spawnBurst(new A(Z.x,v0+0.35,Z.z),K,12)}triggerHouseDemolish(Q){let $=this.getTileTransform(Q);this.bounceTile(Q,0),this.spawnShockwave(new A($.x,v0,$.z),9741240,2.1),this.spawnBurst(new A($.x,v0+0.35,$.z),13358561,12),this.spawnBurst(new A($.x,v0+0.25,$.z),9584654,6)}triggerBankruptcy(Q){let $=this.tokenMeshes[Q];if(!$)return;let J=$.position.clone();if(this.cameraMode==="auto"){let Z=Math.hypot(J.x,J.z)||1;this.setAutoCameraGoal(new A(J.x*0.4+J.x/Z*8.2,7.6,J.z*0.4+J.z/Z*8.2),new A(J.x*0.6,0.5,J.z*0.6))}this.spawnShockwave(J,14427686,3.2),this.spawnBurst(J.clone().add(new A(0,0.45,0)),4674921,18),this.spawnBurst(J.clone().add(new A(0,0.55,0)),14427686,12),$.visible=!0,this.bankruptAnims.push({mesh:$,playerId:Q,startY:J.y,elapsed:0,duration:1.05})}spawnMoneyTransfer(Q,$,J=7,Z=2278750){let K=this.quality==="eco"?Math.max(3,Math.ceil(J*0.6)):J,X=this.sharedFxGeos.bill;for(let W=0;W<K;W++){let Y=this.getFxBillMat(Z,W%3===0),U=new N0(X,Y);U.position.copy(Q),U.visible=!1,this.scene.add(U),this.flyingBills.push({mesh:U,start:Q.clone().add(new A((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),end:$.clone().add(new A((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),peak:1.9+Math.random()*1.1,elapsed:-W*0.065,duration:0.72+Math.random()*0.16,spinX:(Math.random()-0.5)*10,spinY:(Math.random()-0.5)*9,spinZ:(Math.random()-0.5)*10})}}spawnCoinFountain(Q,$=16){let J=this.quality==="eco"?Math.max(6,Math.ceil($*0.5)):$,Z=this.getTileTransform(Q),K=this.sharedFxGeos.coin,X=this.sharedFxMats.coin,W=new A(Z.x,v0+0.35,Z.z);for(let Y=0;Y<J;Y++){let U=new N0(K,X);U.position.copy(W),this.scene.add(U);let N=Math.random()*Math.PI*2,q=0.9+Math.random()*1.7;this.flyingCoins.push({mesh:U,vel:new A(Math.cos(N)*q,3.2+Math.random()*2.2,Math.sin(N)*q),life:0,maxLife:1.15+Math.random()*0.35})}this.spawnShockwave(new A(Z.x,v0,Z.z),16436245,2.7)}getPlayerWorldPos(Q){let $=this.tokenMeshes[Q];return $?$.position.clone():new A(0,v0+0.4,0)}getTileWorldPos(Q){let $=this.getTileTransform(Q);return new A($.x,v0+0.55,$.z)}projectToScreen(Q){let $=Q.clone().project(this.camera),J=this.renderer.domElement.getBoundingClientRect();return{x:J.left+($.x*0.5+0.5)*J.width,y:J.top+(-$.y*0.5+0.5)*J.height}}createTokenMesh(Q,$){return B1(Q,$)}syncPlayers(Q,$){this.activePlayerId=$;let J=new Set(Q.map((W)=>W.id));Object.keys(this.tokenMeshes).forEach((W)=>{if(!J.has(Number(W))){let Y=this.tokenMeshes[W];this.scene.remove(Y),this.disposeObject3D(Y),delete this.tokenMeshes[W]}});let Z={},K=!1;if(Q.forEach((W)=>{if(W.bankrupt){let U=this.bankruptAnims.some((N)=>N.playerId===W.id);if(this.tokenMeshes[W.id]&&!U)this.tokenMeshes[W.id].visible=!1;return}if(W.inJail)K=!0;if(!this.tokenMeshes[W.id]){let U=this.createTokenMesh(W.tokenIdx,W.hex),N=this.getSlotPosition(W.pos,W.inJail,0);U.position.copy(N),U.userData.basePos=N.clone(),this.scene.add(U),this.tokenMeshes[W.id]=U}this.tokenMeshes[W.id].visible=!0,this.tokenMeshes[W.id].userData.inJail=!!W.inJail,this.tokenMeshes[W.id].userData.playerId=W.id;let Y=`${W.pos}_${W.inJail?"J":"N"}`;if(!Z[Y])Z[Y]=[];Z[Y].push(W)}),Object.values(Z).forEach((W)=>{W.forEach((Y,U)=>{let N=this.tokenMeshes[Y.id];if(!this.isPlayerHopping(Y.id)){let q=this.getSlotPosition(Y.pos,Y.inJail,U);if(N.userData.basePos=q.clone(),!Y.inJail){if(N.position.lerp(q,0.35),N.position.distanceTo(q)<0.02)N.position.copy(q)}else N.position.x=q.x,N.position.z=q.z}})}),this.jailCage&&!this.jailAnim){if(this.jailCage.visible=K,K)this.jailCage.position.copy(this.jailBasePos)}let X=Q.find((W)=>W.id===$&&!W.bankrupt);if(X&&this.tokenMeshes[X.id]){this.activeHalo.visible=!0,this.activeHalo.material.color.setHex(X.hex);let W=this.tokenMeshes[X.id].position;this.activeHalo.position.set(W.x,v0+0.028,W.z)}else this.activeHalo.visible=!1}getSlotPosition(Q,$,J){let Z=this.getTileTransform(Q),X=Q===0||Q===20||Q===30?[[-0.36,-0.32],[0.36,-0.32],[-0.36,0.34],[0.36,0.34]]:[[-0.24,-0.18],[0.24,-0.18],[-0.24,0.24],[0.24,0.24]],[W,Y]=X[J%4];if(Q===10){if($)W=0.22+J%2*0.26,Y=-0.26+Math.floor(J/2)*0.26;else W=-0.46+J%2*0.24,Y=0.48;return new A(Z.x+W,v0,Z.z+Y)}let U=new A(W,0,Y);return U.applyAxisAngle(new A(0,1,0),Z.rotY),new A(Z.x+U.x,v0,Z.z+U.z)}isPlayerHopping(Q){return this.hopAnims.some(($)=>$.playerId===Q)}animateTokenStep(Q,$,J,Z,K,X=!1,W=1){let Y=this.tokenMeshes[Q];if(!Y){if(K)K();return}let U=Y.position.clone(),N=this.getSlotPosition($,J,Z);if(this.cameraMode==="auto")this.focusCameraOnTile($);let q=U.distanceTo(N),H=X||J||q>2.6,F=Math.max(0.5,W||1),G=(H?0.85:0.36)/F,V=H?1.85:0.56,L=Math.atan2(N.x-U.x,N.z-U.z);this.hopAnims.push({playerId:Q,mesh:Y,start:U,end:N,dirYaw:L,elapsed:0,duration:G,peak:V,onDone:K})}focusCameraOnTile(Q){let $=this.getTileTransform(Q),J=new A($.x*0.52,0.45,$.z*0.52),Z=Math.hypot($.x,$.z)||1;this.setAutoCameraGoal(new A($.x*0.35+$.x/Z*9.2,8.8,$.z*0.35+$.z/Z*9.2),J)}setAutoCameraGoal(Q,$){this.camGoalPos.copy(Q),this.camGoalTarget.copy($)}setCameraPreset(Q,$=0){if(this.cameraMode=Q,this.lastUserDragTime=0,Q==="overview")this.setAutoCameraGoal(new A(0,16.2,14.8),new A(0,0.25,1.55));else if(Q==="street")this.setAutoCameraGoal(new A(-4.8,4.4,8.8),new A(0.4,0.9,-0.6));else this.focusCameraOnTile($)}setTheme(Q){this.theme=Q,this.lastBgAz=null,this.lastBgPol=null;let $=Q==="night"||Q==="galaxy",J=Q==="sunset";if(this.isNight=$,this.bgLayerEls)Object.entries(this.bgLayerEls).forEach(([Z,K])=>{if(K)K.classList.toggle("active",Z===Q)});if(this.cosmicAura.visible=Q==="galaxy",this.ambientSparkles)this.ambientSparkles.visible=this.quality!=="eco"||$;if(Q==="galaxy")this.scene.environmentIntensity=0.35,this.ambientSparklesMat.opacity=0.85,this.ambientSparklesMat.size=0.55,this.hemiLight.color.setHex(8490232),this.hemiLight.groundColor.setHex(1973067),this.hemiLight.intensity=0.75,this.sunLight.color.setHex(12891645),this.sunLight.intensity=0.88,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.9),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if(Q==="night")this.scene.environmentIntensity=0.28,this.ambientSparklesMat.opacity=0.68,this.ambientSparklesMat.size=0.44,this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.6,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.64,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=2.7),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.night);else if(J)this.scene.environmentIntensity=0.54,this.ambientSparklesMat.opacity=0.38,this.ambientSparklesMat.size=0.4,this.hemiLight.color.setHex(16765597),this.hemiLight.groundColor.setHex(7027246),this.hemiLight.intensity=0.88,this.sunLight.color.setHex(16755026),this.sunLight.intensity=1.92,this.sunLight.position.set(-14,13,-14),this.nightLights.forEach((Z)=>Z.intensity=1),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=(Z.day+Z.night)*0.48);else this.scene.environmentIntensity=0.6,this.ambientSparklesMat.opacity=0.22,this.ambientSparklesMat.size=0.34,this.hemiLight.color.setHex(16120575),this.hemiLight.groundColor.setHex(9138515),this.hemiLight.intensity=0.85,this.sunLight.color.setHex(16773590),this.sunLight.intensity=2.05,this.sunLight.position.set(12,22,11),this.nightLights.forEach((Z)=>Z.intensity=0),this.nightEmissives.forEach((Z)=>Z.mat.emissiveIntensity=Z.day)}setTimeOfDay(Q){this.setTheme(Q?"night":"day")}syncProperties(Q,$){d0.forEach((J)=>{let Z=Q[J.id];if(!Z)return;let K=this.tileOwnerBars[J.id];if(K)if(Z.owner!==null)K.visible=!0,K.material.color.setHex($[Z.owner].hex);else K.visible=!1;let X=this.tileMortgageOverlays[J.id];if(X)X.visible=!!Z.mortgaged;let W=this.houseGroups[J.id];if(W&&J.type==="property"){let Y=W.userData.count||0;if(Y!==Z.houses){this.clearHouseGroup(W),W.userData.count=Z.houses;let U=this.getTileTransform(J.id),N=-U.d*0.37;if(Z.houses===5){let q=this.createHotelMesh();q.position.set(0,0,N),W.add(q),this.triggerDropAnim(q,0),this.bounceTile(J.id,0),this.spawnShockwave(new A(U.x,v0,U.z),16436245,3),this.spawnBurst(new A(U.x,v0+0.55,U.z),14427686,20),this.spawnBurst(new A(U.x,v0+0.45,U.z),16436245,16)}else for(let q=0;q<Z.houses;q++){let H=this.createHouseMesh();if(H.position.set(-0.34+q*0.225,0,N),W.add(H),q>=Y)this.triggerDropAnim(H,0),this.spawnBurst(new A(U.x,v0+0.35,U.z),2278750,10)}}}})}createHouseMesh(){let Q=new $6,$=new N0(new n6(0.18,0.17,0.18,2,0.015),new Y0({color:16710127,roughness:0.68}));$.position.y=0.085,$.castShadow=!0,Q.add($);let J=new N0(new i6(0.16,0.12,4),new Y0({color:1409085,roughness:0.48}));return J.rotation.y=Math.PI/4,J.position.y=0.23,J.castShadow=!0,Q.add(J),Q.add(new N0(new t0(0.04,0.08,0.04),new Y0({color:12143148})).translateX(0.05).translateY(0.26).translateZ(-0.03)),Q.add(new N0(new t0(0.05,0.08,0.02),new Y0({color:7877903})).translateX(-0.035).translateY(0.045).translateZ(0.09)),Q.add(new N0(new t0(0.05,0.05,0.02),new Y0({color:16707722,emissive:16096779,emissiveIntensity:0.9})).translateX(0.045).translateY(0.1).translateZ(0.09)),Q}createHotelMesh(){let Q=new $6,$=new N0(new n6(0.46,0.44,0.26,2,0.02),new Y0({color:12131356,roughness:0.38}));$.position.y=0.22,$.castShadow=!0,Q.add($);let J=new Y0({color:16436245,metalness:0.88,roughness:0.18}),Z=new Y0({color:16707722,emissive:16096779,emissiveIntensity:1});Q.add(new N0(new n6(0.5,0.06,0.3,2,0.015),J).translateY(0.46)),Q.add(new N0(new n6(0.18,0.05,0.1,2,0.01),J).translateY(0.12).translateZ(0.15));for(let K=0;K<2;K++)for(let X=-1;X<=1;X++)Q.add(new N0(new t0(0.08,0.07,0.02),Z).translateX(X*0.13).translateY(0.24+K*0.12).translateZ(0.135));return Q}triggerDropAnim(Q,$){Q.position.y=$+1.8,this.dropAnims.push({obj:Q,startY:$+1.8,endY:$,elapsed:0,duration:0.42})}spawnBurst(Q,$=16436245,J=20){let Z=this.quality==="eco"?Math.max(5,Math.ceil(J*0.45)):Math.ceil(J*0.75),K=this.sharedFxGeos.particle,X=this.getFxParticleMat($);for(let W=0;W<Z;W++){let Y=new N0(K,X);Y.position.copy(Q),this.scene.add(Y);let U=Math.random()*Math.PI*2,N=1.4+Math.random()*2.8;this.particles.push({mesh:Y,vel:new A(Math.cos(U)*N,2.5+Math.random()*3.5,Math.sin(U)*N),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let Q=[16436245,15680580,2278750,3718648,12616956];for(let $=0;$<6;$++)this.scheduleFxTimeout(()=>{this.spawnBurst(new A((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),Q[$%Q.length],20)},$*240)}initInteraction(){let Q=new dJ,$=new r,J=0,Z=0;this.renderer.domElement.addEventListener("pointerdown",(K)=>{J=K.clientX,Z=K.clientY}),this.renderer.domElement.addEventListener("pointerup",(K)=>{if(Math.hypot(K.clientX-J,K.clientY-Z)>7)return;let X=this.renderer.domElement.getBoundingClientRect();$.x=(K.clientX-X.left)/X.width*2-1,$.y=-((K.clientY-X.top)/X.height)*2+1,Q.setFromCamera($,this.camera);let W=Q.intersectObjects(this.tileMeshes,!1);if(W.length>0&&this.onTileClick)this.onTileClick(W[0].object.userData.tileId)})}isBusyAnimating(){return!!(this.userInteracting||this.diceAnim||this.cardAnim||this.jailAnim||this.clubPartyAnim||this.hopAnims.length>0||this.dropAnims.length>0||this.particles.length>0||this.flyingBills.length>0||this.flyingCoins.length>0||this.shockwaves.length>0||this.tileBounces.length>0||this.tileFlips.length>0||this.bankruptAnims.length>0||this.camera.position.distanceToSquared(this.camGoalPos)>0.04)}animate(Q=0){if(requestAnimationFrame((U)=>this.animate(U)),this.isTabHidden)return;let $=this.isBusyAnimating(),J=0;if(this.quality==="eco")J=$?32:42;else if(this.quality==="normal")J=$?0:35;if(J>0&&this.lastRenderTime>0&&Q-this.lastRenderTime<J)return;this.lastRenderTime=Q;let Z=Math.min(this.clock.getDelta(),0.065),K=this.clock.elapsedTime;for(let U of this.animatedCallbacks)U(K,this.isNight);let X=this.bgLayerEls&&this.bgLayerEls[this.theme];if(X){let U=this.controls.getAzimuthalAngle(),N=this.controls.getPolarAngle();if(this.lastBgAz===null||Math.abs(U-this.lastBgAz)>0.0008||Math.abs(N-this.lastBgPol)>0.0008){this.lastBgAz=U,this.lastBgPol=N;let q=Math.sin(U)*2.6,H=(N-0.72)*3.8;X.style.transform=`translate3d(${q.toFixed(2)}%, ${H.toFixed(2)}%, 0)`}}if(this.ambientSparkles.visible)this.ambientSparkles.rotation.y=K*0.016;let W=this.theme==="galaxy"||this.theme==="night";if(this.shootingStars.forEach((U)=>{if(!W){U.mat.opacity=0;return}if(U.timer-=Z,U.timer<=0){let N=(Math.random()-0.5)*1.8;U.start.set(Math.sin(N)*26,6+Math.random()*14,-22-Math.random()*16),U.dir.set(14+Math.random()*8,-4-Math.random()*4,(Math.random()-0.5)*4),U.mesh.position.copy(U.start),U.mesh.lookAt(U.start.clone().add(U.dir)),U.mesh.rotateY(Math.PI/2),U.timer=4.5+Math.random()*5.5,U.age=0}if(U.age!==void 0&&U.age<U.duration){U.age+=Z;let N=U.age/U.duration;U.mesh.position.copy(U.start).addScaledVector(U.dir,N),U.mat.opacity=Math.sin(N*Math.PI)*0.92}else U.mat.opacity=0}),Object.values(this.tokenMeshes).forEach((U)=>{if(U.children.forEach((q)=>{if(q.userData.spin)q.rotation.y=K*2.2}),!U.visible||this.isPlayerHopping(U.userData.playerId))return;let N=U.userData.basePos;if(U.userData.inJail&&N){let q=K*3.4+(U.userData.playerId||0)*1.7;U.position.x=N.x+Math.sin(q)*0.06,U.position.z=N.z+Math.cos(q*0.7)*0.04,U.position.y=v0+Math.max(0,Math.sin(q*2.2))*0.075,U.rotation.z=Math.sin(q*2.2)*0.14,U.rotation.y=Math.sin(q*0.8)*0.55}else if(U.userData.playerId===this.activePlayerId&&N)U.position.y=v0+(Math.sin(K*3.8)*0.5+0.5)*0.07,U.rotation.z=Math.sin(K*2.1)*0.045;else if(N)U.position.y=v0,U.rotation.z*=0.85}),this.activeHalo.visible){let U=1+Math.sin(K*5)*0.12;if(this.activeHalo.scale.set(U,U,1),this.activePlayerId!==null&&this.tokenMeshes[this.activePlayerId]){let N=this.tokenMeshes[this.activePlayerId].position;this.activeHalo.position.set(N.x,v0+0.028,N.z)}}if(this.jailAnim&&this.jailCage){let U=this.jailAnim;U.elapsed+=Z;let N=Math.min(1,U.elapsed/U.duration);if(U.mode==="slam"){let q=N<0.72?Math.pow(N/0.72,2.2):1-Math.sin((N-0.72)/0.28*Math.PI)*0.08;if(this.jailCage.position.set(this.jailBasePos.x,u8.lerp(v0+4.4,v0,q),this.jailBasePos.z),N>=0.72&&!U.impacted)U.impacted=!0,this.spawnShockwave(this.jailBasePos,16347926,2.8),this.spawnBurst(new A(this.jailBasePos.x,v0+0.2,this.jailBasePos.z),16347926,14);if(N>=1)this.jailCage.position.copy(this.jailBasePos),this.jailAnim=null}else if(U.mode==="shake"){let q=1-N;if(this.jailCage.position.x=this.jailBasePos.x+Math.sin(N*Math.PI*12)*0.09*q,this.jailCage.rotation.z=Math.sin(N*Math.PI*12)*0.08*q,N>=1)this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}else if(U.mode==="lift"){let q=N*N;if(this.jailCage.position.y=v0+q*5.2,this.jailCage.rotation.y=q*1.4,N>=1)this.jailCage.visible=!1,this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}}if(this.jailSirenTimer>0&&this.jailSirenGroup){this.jailSirenTimer=Math.max(0,this.jailSirenTimer-Z),this.jailSirenGroup.rotation.y=K*9;let U=Math.sin(K*22)>0;if(this.jailDomeMatR)this.jailDomeMatR.emissiveIntensity=U?4.2:0.4;if(this.jailDomeMatB)this.jailDomeMatB.emissiveIntensity=U?0.4:4.2;if(this.jailSirenTimer<=0)this.jailSirenGroup.visible=!1}if(this.clubPartyAnim&&this.clubSpotlightGroup){this.clubPartyAnim.elapsed+=Z;let U=Math.min(1,this.clubPartyAnim.elapsed/this.clubPartyAnim.duration),N=U<0.15?U/0.15:U>0.8?(1-U)/0.2:1;if(this.clubBeamMat1.opacity=N*0.34,this.clubBeamMat2.opacity=N*0.34,this.clubBeam1.rotation.z=Math.sin(K*5.2)*0.42,this.clubBeam1.rotation.x=Math.cos(K*3.8)*0.28,this.clubBeam2.rotation.z=-Math.sin(K*5.2+0.8)*0.42,this.clubBeam2.rotation.x=-Math.cos(K*3.8+0.8)*0.28,U>=1)this.clubSpotlightGroup.visible=!1,this.clubPartyAnim=null}if(this.cardAnim){let U=this.cardAnim;U.elapsed+=Z;let N=Math.min(1,U.elapsed/U.duration),q=1-Math.pow(1-N,3);U.mesh.position.set(u8.lerp(U.start.x,0,q),v0+0.3+Math.sin(N*Math.PI*0.82)*3.8,u8.lerp(U.start.z,1.4,q)),U.mesh.rotation.y=q*Math.PI*3,U.mesh.rotation.x=q*Math.PI*0.45;let H=1+q*0.9;if(U.mesh.scale.set(H,H,H),N>=1){this.scene.remove(U.mesh),this.disposeObject3D(U.mesh);let F=U.onDone;if(this.cardAnim=null,F)F()}}for(let U=this.shockwaves.length-1;U>=0;U--){let N=this.shockwaves[U];N.elapsed+=Z;let q=Math.min(1,N.elapsed/N.duration),F=0.7+(1-Math.pow(1-q,2.5))*N.maxScale;if(N.mesh.scale.set(F,F,1),N.mesh.material.opacity=(1-q)*0.85,q>=1){if(this.scene.remove(N.mesh),N.mesh.material&&!N.mesh.material.userData?.shared)N.mesh.material.dispose();this.shockwaves.splice(U,1)}}for(let U=this.tileBounces.length-1;U>=0;U--){let N=this.tileBounces[U];if(N.elapsed+=Z,N.elapsed<0)continue;let q=Math.min(1,N.elapsed/N.duration);if(N.mesh.position.y=N.baseY+Math.sin(q*Math.PI)*0.24,q>=1)N.mesh.position.y=N.baseY,this.tileBounces.splice(U,1)}for(let U=this.tileFlips.length-1;U>=0;U--){let N=this.tileFlips[U];N.elapsed+=Z;let q=Math.min(1,N.elapsed/N.duration);if(N.mesh.position.y=N.baseY+Math.sin(q*Math.PI)*0.42,N.mesh.rotation.x=N.baseRotX+Math.sin(q*Math.PI)*0.55,q>=1)N.mesh.position.y=N.baseY,N.mesh.rotation.x=N.baseRotX,this.tileFlips.splice(U,1)}for(let U=this.bankruptAnims.length-1;U>=0;U--){let N=this.bankruptAnims[U];N.elapsed+=Z;let q=Math.min(1,N.elapsed/N.duration);N.mesh.position.y=N.startY+Math.sin(q*Math.PI*0.6)*0.9-q*0.25,N.mesh.rotation.y+=Z*16;let H=Math.max(0.01,1-q*q);if(N.mesh.scale.set(H,H,H),q>=1)N.mesh.visible=!1,N.mesh.scale.set(1,1,1),this.bankruptAnims.splice(U,1)}for(let U=this.flyingBills.length-1;U>=0;U--){let N=this.flyingBills[U];if(N.elapsed+=Z,N.elapsed<0)continue;N.mesh.visible=!0;let q=Math.min(1,N.elapsed/N.duration),H=q<0.5?2*q*q:1-Math.pow(-2*q+2,2)/2;if(N.mesh.position.lerpVectors(N.start,N.end,H),N.mesh.position.y+=Math.sin(q*Math.PI)*N.peak,N.mesh.rotation.x+=N.spinX*Z,N.mesh.rotation.y+=N.spinY*Z,N.mesh.rotation.z+=N.spinZ*Z,q>=1){if(this.scene.remove(N.mesh),N.mesh.material&&!N.mesh.material.userData?.shared)N.mesh.material.dispose();this.flyingBills.splice(U,1)}}for(let U=this.flyingCoins.length-1;U>=0;U--){let N=this.flyingCoins[U];if(N.life+=Z,N.vel.y-=10.5*Z,N.mesh.position.addScaledVector(N.vel,Z),N.mesh.rotation.x+=12*Z,N.mesh.rotation.z+=7*Z,N.mesh.position.y<v0+0.04)N.mesh.position.y=v0+0.04,N.vel.y*=-0.45,N.vel.x*=0.72,N.vel.z*=0.72;if(N.life>=N.maxLife){if(this.scene.remove(N.mesh),N.mesh.material&&!N.mesh.material.userData?.shared)N.mesh.material.dispose();this.flyingCoins.splice(U,1)}}if(this.diceAnim){let U=this.diceAnim;U.elapsed+=Z;let N=Math.min(1,U.elapsed/U.duration),q=1-Math.pow(1-N,2.6),H=N<0.52?Math.sin(N/0.52*Math.PI)*2.15:N<0.8?Math.sin((N-0.52)/0.28*Math.PI)*0.68:Math.sin((N-0.8)/0.2*Math.PI)*0.16;if([0,1].forEach((F)=>{let G=this.diceMeshes[F];G.position.lerpVectors(U.starts[F],U.targets[F].pos,q),G.position.y=U.targets[F].pos.y+H;let V=this.getEulerForDieFace(U.targets[F].num,U.targets[F].yaw);if(N<0.74){let L=(1-N)*9.5;G.rotation.set(U.startRots[F].x+L,U.startRots[F].y+L*1.2,U.startRots[F].z+L*0.75,"YXZ")}else{let L=(N-0.74)/0.26;G.rotation.x=u8.lerp(G.rotation.x,V.x,L),G.rotation.y=u8.lerp(G.rotation.y,V.y,L),G.rotation.z=u8.lerp(G.rotation.z,V.z,L)}}),N>=1){[0,1].forEach((G)=>{this.diceMeshes[G].position.copy(U.targets[G].pos),this.diceMeshes[G].rotation.copy(this.getEulerForDieFace(U.targets[G].num,U.targets[G].yaw))});let F=U.onComplete;if(this.diceAnim=null,F)F()}}for(let U=this.hopAnims.length-1;U>=0;U--){let N=this.hopAnims[U];N.elapsed+=Z;let q=Math.min(1,N.elapsed/N.duration),H=q<0.5?2*q*q:1-Math.pow(-2*q+2,2)/2;if(N.mesh.position.lerpVectors(N.start,N.end,H),N.mesh.position.y=v0+Math.sin(q*Math.PI)*N.peak,N.dirYaw!==void 0)N.mesh.rotation.y=N.dirYaw;N.mesh.rotation.x=Math.sin(q*Math.PI)*0.16;let F=1+Math.sin(q*Math.PI)*0.11;if(N.mesh.scale.set(1/Math.sqrt(F),F,1/Math.sqrt(F)),q>=1){if(N.mesh.position.copy(N.end),N.mesh.rotation.x=0,N.mesh.scale.set(1,1,1),this.spawnShockwave(N.end,16777215,1.05),this.hopAnims.splice(U,1),N.onDone)N.onDone()}}for(let U=this.dropAnims.length-1;U>=0;U--){let N=this.dropAnims[U];N.elapsed+=Z;let q=Math.min(1,N.elapsed/N.duration),H=1-Math.abs(Math.cos(q*Math.PI*1.5))*(1-q);if(N.obj.position.y=u8.lerp(N.startY,N.endY,H),q>=1)N.obj.position.y=N.endY,this.dropAnims.splice(U,1)}for(let U=this.particles.length-1;U>=0;U--){let N=this.particles[U];if(N.life+=Z,N.vel.y-=9.5*Z,N.mesh.position.addScaledVector(N.vel,Z),N.mesh.rotation.x+=5*Z,N.mesh.rotation.y+=4*Z,N.mesh.position.y<v0)N.mesh.position.y=v0,N.vel.y*=-0.35;if(N.life>=N.maxLife){if(this.scene.remove(N.mesh),N.mesh.material&&!N.mesh.material.userData?.shared)N.mesh.material.dispose();this.particles.splice(U,1)}}let Y=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&(Y>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var z6={dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/></svg>',deeds:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="4" y="5" width="12" height="16" rx="2"/><path d="M8 5V3.5A1.5 1.5 0 0 1 9.5 2h9A1.5 1.5 0 0 1 20 3.5v13a1.5 1.5 0 0 1-1.5 1.5H16"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="14" x2="13" y2="14"/></svg>',trade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M7 10H20l-3.5-3.5"/><path d="M17 14H4l3.5 3.5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polyline points="20 6 9 17 4 12"/></svg>',arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',board:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',soundOn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',soundOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',house:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M12 3L2 11h3v9h14v-9h3L12 3z"/></svg>',hotel:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M3 21V7l9-4 9 4v14H3zm5-9v2h2v-2H8zm6 0v2h2v-2h-2zm-6 4v2h2v-2H8zm6 0v2h2v-2h-2z"/></svg>',jail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="1.5"/><line x1="8" y1="4" x2="8" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="16" y1="4" x2="16" y2="20"/></svg>',bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="12 2 2 7 22 7 12 2"/><line x1="5" y1="11" x2="5" y2="18"/><line x1="10" y1="11" x2="10" y2="18"/><line x1="14" y1="11" x2="14" y2="18"/><line x1="19" y1="11" x2="19" y2="18"/><line x1="2" y1="21" x2="22" y2="21"/></svg>',station:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="8"/><path d="M12 4a12 12 0 0 0 0 16"/><path d="M12 4a12 12 0 0 1 0 16"/><line x1="4" y1="12" x2="20" y2="12"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z"/></svg>',park:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M12 22v-7"/><path d="M12 3L6 11h4l-3 5h10l-3-5h4L12 3z"/></svg>',star:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',question:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="18.5" r="0.8" fill="currentColor"/></svg>',chest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12h18"/><path d="M7 8V6a5 5 0 0 1 10 0v2"/><rect x="10.5" y="10.5" width="3" height="3.5" rx="0.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>',ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z"/><line x1="9" y1="5" x2="9" y2="19" stroke-dasharray="2 2"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/></svg>',backdrop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="M21 15l-5-4.5L7 20"/></svg>',chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mp-ico-sm"><polyline points="6 9 12 15 18 9"/></svg>',warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M10.3 3.6L1.8 18.4A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.6L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13.5"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>',monopolyM:'<svg viewBox="0 0 26 20" fill="none" class="mp-m-ico"><path d="M4.5 17.5V3.5L13 13.5L21.5 3.5V17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="2" y1="9.2" x2="24" y2="9.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="2" y1="13" x2="24" y2="13" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',dualDice:'<svg viewBox="0 0 46 24" fill="none" class="mp-dual-dice"><g transform="translate(2,2)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="5.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/><circle cx="5.5" cy="14.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="14.5" r="1.4" fill="#334155"/></g><g transform="translate(23,1) rotate(10 10 10)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="6" cy="7" r="1.4" fill="#334155"/><circle cx="13" cy="14" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/></g></svg>',miniJailCard:'<svg viewBox="0 0 18 12" fill="none" class="mp-jail-slot-svg"><rect x="1" y="1" width="16" height="10" rx="1.8" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.16"/><line x1="4.5" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><polyline points="9 3.6 11.6 6 9 8.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'},M1={tophat:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.2 4.5h9.6l-.9 9.7H8.1L7.2 4.5zm.5 11h8.6v1.6H7.7v-1.6zm-4.7 2.2c0-.9.9-1.5 2.4-1.5h13.2c1.5 0 2.4.6 2.4 1.5s-.9 1.6-2.4 1.6H5.4c-1.5 0-2.4-.7-2.4-1.6z"/></svg>',dog:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 4.2l1.6 3.1 2.9 1.1c.6.2.8.9.5 1.5l-.8 1.5c-.3.5-.9.8-1.5.6l-1.9-.5v6.8h-2.5v-3.2H9.2v3.2H6.7v-6.1l-2.4-2.1 1.4-1.5 2.1 1.3h6.4l1.1-2.5-.8-2.6 2-.6z"/></svg>',car:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.2 14.2l1.8-3.8c.5-1 1.5-1.6 2.6-1.6h6.8c1.4 0 2.7.7 3.4 1.9l1.3 2.1 1.4.5c.6.2 1 .8 1 1.4V16c0 .6-.4 1-1 1h-1.6a2.3 2.3 0 0 1-4.6 0H9.7a2.3 2.3 0 0 1-4.6 0H3.8c-.6 0-1-.4-1-1v-1.1c0-.3.1-.5.4-.7zm4.3-3.6l-.8 2.2h6.8l-1-2.2H7.5z"/></svg>',ship:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 5h2.2v3h1.6V6.2h2V8h2.2v2.7h1.8l1.6 3.1-2.6 4.7H4.9L2.2 14l2.1-3.3h2.4V8h3.8V5zm-6 14.8c2 .7 4 .7 6 0 2 .7 4 .7 6 0 1.4.5 2.8.6 4.2.2v1.6c-1.5.4-3 .3-4.2-.2-2 .7-4 .7-6 0-2 .7-4 .7-6 0-1.1.4-2.3.5-3.5.3v-1.6c1.2.2 2.4.1 3.5-.3z"/></svg>',boot:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4h6.8v7.6l4.6 2.2c1.2.6 2 1.8 2 3.1V18H5.5V4h1zm-1.5 15h15.5v1.8H5V19z"/></svg>',thimble:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.6 5.2C8.4 4 10 3.3 12 3.3s3.6.7 4.4 1.9l2.1 11.9h-13L7.6 5.2zM4 18.2c0-.7.6-1.2 1.4-1.2h13.2c.8 0 1.4.5 1.4 1.2s-.6 1.3-1.4 1.3H5.4c-.8 0-1.4-.6-1.4-1.3z" fill-opacity="0.92"/><circle cx="10" cy="8.5" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="14" cy="8.5" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="12" cy="11.5" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="9.2" cy="14" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="14.8" cy="14" r="0.9" fill="#0f172a" fill-opacity="0.55"/></svg>',cat:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 4l2.2 2.4c.9-.3 1.9-.3 2.8 0L14.7 4l.8 3.6c1 1 1.5 2.4 1.3 4l.8 4.4c.8-.2 1.6-.9 1.6-2 0-.6-.2-1.1-.6-1.5l1.3-1.1c.7.7 1.1 1.7 1.1 2.7 0 2.3-1.8 4.1-4.2 4.1h-.4l-.2 1.8H6.8l-.6-5.2c-.3-2.5.4-4.7 1.7-6.3L7.5 4z"/></svg>',penguin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2c2.5 0 4.3 1.8 4.5 4.2l2.1.9-2.1 1.1c1 1.7 1.6 3.8 1.5 6.2-.1 1.5-.9 2.8-2 3.5l1.3 1.1h-3.8l-.5-1.1h-2l-.5 1.1H6.7L8 19.1c-1.1-.7-1.9-2-2-3.5-.1-2.4.5-4.5 1.5-6.2-.1-3.5 1.8-6.2 4.5-6.2zm0 7.1c-1.6 0-2.7 2.1-2.7 4.4 0 1.8 1.1 3.1 2.7 3.1s2.7-1.3 2.7-3.1c0-2.3-1.1-4.4-2.7-4.4z"/></svg>',duck:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.3 4.8a3.2 3.2 0 0 1 3.2 3.1l2.8.8-2.6 1.5c-.2.9-.7 1.7-1.5 2.2 1.5.9 2.4 2.2 2.4 3.7 0 2.5-2.6 4.1-6.5 4.1-4.2 0-7.5-1.9-8.1-5.2l-.8-2.5 3.1 1.3c.7-1.2 2-2 3.7-2.2-.3-.6-.4-1.3-.4-2 0-2.7 2-4.8 4.7-4.8z"/></svg>',dino:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.2 4h6.1c.9 0 1.7.7 1.7 1.6v2.1c0 .9-.7 1.6-1.6 1.6H16v1.3l2.2.8-.6 1.4-2.1-.6c-.1 1.7-.7 3.2-1.8 4.3v3.5h-2.5v-2.6H9.4V20H6.9v-3.8c-1.7-.4-3.1-1.4-4.1-2.9l1.4-1.1c.8.8 1.9 1.2 3 1.1 1.3-.1 2.3-1 3-2.5L11.5 7c.3-1.7 1-3 1.7-3z"/></svg>',olive:'<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="13.2" rx="6.2" ry="7.6" transform="rotate(-18 12 13.2)"/><circle cx="14.2" cy="7.3" r="2.2" fill="#dc2626"/><path d="M12 4.5c2-2 5-2 6.5-.5-1.5 1.8-4 2.2-6.5.5z" fill="#bbf7d0"/></svg>',disco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.22"/><line x1="4.5" y1="12" x2="19.5" y2="12"/><line x1="5.8" y1="8.2" x2="18.2" y2="8.2"/><line x1="5.8" y1="15.8" x2="18.2" y2="15.8"/><ellipse cx="12" cy="12" rx="3.8" ry="8"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18l1.2-10-5.4 4.2L12 5l-4.8 7.2L1.8 8 3 18zm1 2.5h16v-1.5H4v1.5z"/></svg>',guitar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.8 3.2l2 2-1.8 1.8-1-1-3.9 3.9c.9 1.6.7 3.7-.7 5.1-1.3 1.3-3.1 1.6-4.6 1l-1.5 1.5c.8 1.6.5 3.6-.9 5-1.7 1.7-4.5 1.7-6.2 0s-1.7-4.5 0-6.2c1.4-1.4 3.4-1.7 5-.9l1.5-1.5c-.6-1.5-.3-3.3 1-4.6 1.4-1.4 3.5-1.6 5.1-.7l3.9-3.9-1-1 1.8-1.8z"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 5a3 3 0 0 1 6 0v1h1.5A3.5 3.5 0 0 1 20 9.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9.5A3.5 3.5 0 0 1 7.5 6H9V5zm2 1h2V5a1 1 0 1 0-2 0v1zm-3.5 7v4h9v-4h-9z"/></svg>'};function w9(Q){return M1[Q]||M1.tophat}function u5(Q){return`<svg viewBox="0 0 24 24" class="mp-die-svg"><rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>${({1:[[12,12]],2:[[7,7],[17,17]],3:[[7,7],[12,12],[17,17]],4:[[7,7],[17,7],[7,17],[17,17]],5:[[7,7],[17,7],[12,12],[7,17],[17,17]],6:[[7,6.5],[17,6.5],[7,12],[17,12],[7,17.5],[17,17.5]]}[Q]||[[12,12]]).map(([Z,K])=>`<circle cx="${Z}" cy="${K}" r="2.1" fill="${Q===1?"#dc2626":"#17202e"}"/>`).join("")}</svg>`}var IQ=!0,f8=!1,CQ=null,KZ=null,ZZ=0;function j1(Q=!1){if(!IQ&&!Q)return null;if(!CQ){let $=window.AudioContext||window.webkitAudioContext;if($)CQ=new $}if(CQ&&CQ.state==="suspended")CQ.resume();return CQ}function A6(Q,$=0.08,J="sine",Z=0.07,K=0,X=!1){let W=j1(X);if(!W)return;try{let Y=W.currentTime+K,U=W.createOscillator(),N=W.createGain();U.type=J,U.frequency.setValueAtTime(Q,Y),N.gain.setValueAtTime(Z,Y),N.gain.exponentialRampToValueAtTime(0.0008,Y+$),U.connect(N),N.connect(W.destination),U.start(Y),U.stop(Y+$)}catch(Y){}}var P1=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[293.66,349.23,440,523.25],[196,246.94,293.66,349.23]],C1=[523.25,659.25,587.33,493.88,440,523.25,587.33,659.25];function o5(){if(YZ(),!f8)return;let Q=()=>{if(!f8)return;if(j1(!0)){let J=P1[Math.floor(ZZ/4)%P1.length];if(ZZ%4===0)J.forEach((K,X)=>A6(K*0.5,1.65,"sine",0.015,X*0.03,!0));let Z=C1[ZZ%C1.length];A6(Z,0.34,"triangle",0.018,0.04,!0)}ZZ++};Q(),KZ=setInterval(Q,680)}function YZ(){if(KZ)clearInterval(KZ),KZ=null}function ND(){[0.14,0.42,0.8,1.12,1.34].forEach((Q,$)=>{A6(210+$*42+Math.random()*50,0.06,"triangle",0.085-$*0.01,Q)})}function qD(){A6(520,0.045,"triangle",0.055)}function u9(){A6(660,0.09,"sine",0.08,0),A6(990,0.14,"sine",0.08,0.08)}function v1(){A6(280,0.1,"sawtooth",0.05,0),A6(210,0.15,"sawtooth",0.05,0.09)}function FD(){A6(95,0.18,"sine",0.14,0),A6(110,0.16,"sine",0.12,0.18),A6(440,0.12,"triangle",0.06,0.18)}function HD(){for(let Q=0;Q<6;Q++)A6(Q%2===0?1180:1040,0.07,"square",0.045,Q*0.07)}function GD(){HD(),A6(95,0.28,"sawtooth",0.14,0.36),A6(145,0.22,"square",0.08,0.38),A6(68,0.34,"triangle",0.16,0.4)}function VD(){[0,0.08,0.17,0.26,0.36].forEach((Q,$)=>{A6(320+$%2*90,0.055,"square",0.05,Q)})}function d9(){[523,659,784,1046].forEach((Q,$)=>A6(Q,0.14,"triangle",0.085,$*0.08))}function y1(){[523,659,784,1046,1318].forEach((Q,$)=>A6(Q,0.18,"triangle",0.09,$*0.075))}function f1(){A6(420,0.07,"sine",0.05,0),A6(680,0.11,"triangle",0.06,0.06)}function h1(){A6(340,0.07,"triangle",0.09,0),A6(510,0.12,"triangle",0.09,0.09)}function b1(){A6(150,0.11,"triangle",0.12,0),A6(110,0.14,"sine",0.1,0.05)}function w1(){A6(210,0.09,"sawtooth",0.07,0),A6(140,0.14,"sawtooth",0.07,0.07)}function x1(){A6(240,0.07,"triangle",0.12,0),A6(220,0.08,"triangle",0.12,0.14)}function DD(){[330,311,293,246].forEach((Q,$)=>A6(Q,0.24,"sawtooth",0.07,$*0.18))}var I$={},U7={},I9={};function V8(Q,$,J="",Z=null,K=!1){let X=document.getElementById("mp-fx-layer");if(!X)return;let W=X.querySelector(".mp-splash-banner");if(W)W.remove();let Y=document.createElement("div");if(Y.className=`mp-splash-banner ${K?"jail":""}`,Z)Y.style.setProperty("--splash-col",Z);Y.innerHTML=`
    <div class="mp-splash-inner">
      ${K?'<div class="mp-splash-bars"></div>':""}
      <div class="mp-splash-kicker">${Q0(Q)}</div>
      <div class="mp-splash-title">${Q0($)}</div>
      ${J?`<div class="mp-splash-sub">${Q0(J)}</div>`:""}
    </div>
  `,X.appendChild(Y),setTimeout(()=>Y.remove(),K?2550:2250)}function m6(Q,$,J="info"){let Z=document.getElementById("mp-fx-layer");if(!Z||!Z0)return;let K=Z0.projectToScreen(Z0.getTileWorldPos(Q)),X=document.createElement("div");X.className=`mp-float-pop ${J}`,X.textContent=$,X.style.left=`${Math.max(80,Math.min(window.innerWidth-80,K.x))}px`,X.style.top=`${Math.max(90,Math.min(window.innerHeight-160,K.y))}px`,Z.appendChild(X),setTimeout(()=>X.remove(),1600)}function zD(Q,$){if(!$)return;let J=document.getElementById("mp-fx-layer"),Z=document.querySelector(`.mp-plus-card[data-pid="${Q}"]`);if(!J||!Z)return;let K=Z.getBoundingClientRect(),X=document.createElement("div");X.className=`mp-card-delta ${$>0?"gain":"loss"}`,X.textContent=`${$>0?"+":"-"}ℳ ${Math.abs(Math.round($))}`;let W=K.left+K.width/2,Y=Math.max(40,K.top-14);X.style.left=`${Math.max(48,Math.min(window.innerWidth-48,W))}px`,X.style.top=`${Y}px`,J.appendChild(X),setTimeout(()=>X.remove(),1400)}function p7(Q,$){if($.type!=="property")return;if(N7(Q.id,$.group)){let J=w8[$.group],Z=q8($.group).map((K)=>K.id);y1(),Z0.celebrateMonopoly(Z,J.hex),V8("¡Monopolio completo!",J.name,`${Q.name} ya puede construir casas 3D`,J.bg)}}var a5="monopoly_dh_save_v1",kD=32,ED=12,Z0=null,E=null,p6=0,w$=!1,XZ=!1,D0=null,m0=null,y6=null,WZ="auto",g1="day",LD=["setup-modal","decision-modal","auction-modal","bot-offer-modal","card-modal","tile-modal","props-modal","trade-modal","rules-modal","victory-modal","mobile-drawer","history-drawer"];function t8(Q,$){let J=p6;return setTimeout(()=>{if(J!==p6||!E)return;Q()},$)}function p1(){if(p6++,m0){if(m0.intervalId)clearInterval(m0.intervalId);if(m0.botTimer)clearTimeout(m0.botTimer);m0=null}if(y6=null,D0=null,E)E.pendingDebt=null;Object.values(I9).forEach((Z)=>cancelAnimationFrame(Z)),I9={},I$={},U7={},w$=!1,XZ=!1,DZ();let Q=document.getElementById("mp-fx-layer");if(Q)Q.innerHTML="";LD.forEach((Z)=>{let K=document.getElementById(Z);if(K)K.classList.add("hidden")});let $=document.getElementById("jail-bar");if($)$.classList.add("hidden");let J=document.getElementById("debt-bar");if(J)J.classList.add("hidden");if(Z0)if(typeof Z0.resetMatch==="function")Z0.resetMatch();else{if(Object.values(Z0.tokenMeshes||{}).forEach((Z)=>Z0.scene?.remove(Z)),Z0.tokenMeshes={},Z0.jailCage)Z0.jailCage.visible=!1;Z0.jailAnim=null,Z0.jailSirenTimer=0}}var r5=["brown","skyblue","pink","orange","red","yellow","green","darkblue","station","utility"],A8={count:3,startMoney:1500,players:[{name:"Tú",isBot:!1,tokenIdx:0,colorIdx:0},{name:"Carmen",isBot:!0,tokenIdx:1,colorIdx:1},{name:"Manolo",isBot:!0,tokenIdx:2,colorIdx:2},{name:"Lucía",isBot:!0,tokenIdx:3,colorIdx:3}]};function _Q(Q){for(let $=Q.length-1;$>0;$--){let J=Math.floor(Math.random()*($+1));[Q[$],Q[J]]=[Q[J],Q[$]]}return Q}function Q0(Q){return String(Q).replace(/[&<>"']/g,($)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[$])}function x0(Q){return`ℳ ${Math.round(Q).toLocaleString("es-ES")}`}function A$(Q){return Q&&Q.isBot&&E&&E.options&&E.options.fastBots?2:1}function h8(Q){return E&&E.options&&E.options.fastBots?Math.max(160,Math.round(Q*0.48)):Q}function _9(Q){return Math.floor(Q.price/2)}function AQ(Q){return Math.ceil(_9(Q)/10)}function NZ(Q){let $=_9(Q);return $+Math.ceil($/10)}function q7(Q){if(!Q)return;if(!Array.isArray(Q.jailCardDecks))Q.jailCardDecks=[];let $=Math.max(0,Math.floor(Q.jailCards||0));Q.jailCards=$;while(Q.jailCardDecks.length<$){let J=E&&E.players?E.players.some((Z)=>!Z.bankrupt&&Array.isArray(Z.jailCardDecks)&&Z.jailCardDecks.includes("chance")):!1;Q.jailCardDecks.push(J?"chest":"chance")}if(Q.jailCardDecks.length>$)Q.jailCardDecks.length=$}function OD(Q){if(!E)return!1;for(let $ of E.players){if($.bankrupt)continue;if(q7($),$.jailCardDecks.includes(Q))return!0}return!1}function m1(Q){if(!E)return;let $=Q==="chance",J=$?E.chanceDeck:E.chestDeck,Z=$?R$:B$;if(!Array.isArray(J))return;if(!J.some((K)=>K.action==="jailCard")){let K=Z.find((X)=>X.action==="jailCard");if(K)J.push({...K})}}function u1(Q){if(q7(Q),Q.jailCards<=0)return;Q.jailCards--;let $=Q.jailCardDecks.pop()||"chance";m1($)}function RD(Q,$,J){let Z={};return d0.forEach((X)=>{if(X.type==="property"||X.type==="station"||X.type==="utility")Z[X.id]={owner:null,houses:0,mortgaged:!1}}),{players:Q.map((X,W)=>{let Y=Y9[X.tokenIdx]||Y9[W%Y9.length],U=p9[X.colorIdx!==void 0?X.colorIdx:W%p9.length]||p9[0];return{id:W,name:X.name.trim()||`Jugador ${W+1}`,isBot:X.isBot,tokenIdx:X.tokenIdx,tokenId:Y.id,tokenLabel:Y.label,colorIdx:X.colorIdx!==void 0?X.colorIdx:W%p9.length,color:U.color,hex:U.hex,money:$,pos:0,inJail:!1,jailTurns:0,jailCards:0,jailCardDecks:[],bankrupt:!1}}),props:Z,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:!!J.freeParkingPot,options:{freeParkingPot:!!J.freeParkingPot,auctions:!!J.auctions,botTrades:!!J.botTrades,autosave:!!J.autosave,fastBots:!!J.fastBots,music:!!J.music},lastBotTradeTurn:{},pot:0,chanceDeck:_Q([...R$]),chestDeck:_Q([...B$]),pendingDebt:null,log:[]}}function f6(){return E.players[E.turnIndex]}function T8(Q){return Object.keys(E.props).map(Number).filter(($)=>E.props[$].owner===Q).sort(($,J)=>$-J)}function q8(Q){return d0.filter(($)=>$.group===Q)}function N7(Q,$){let J=q8($);return J.length>0&&J.every((Z)=>E.props[Z.id].owner===Q)}function BD(Q){return q8(Q).some(($)=>E.props[$.id].mortgaged)}function T$(Q){return d0.filter(($)=>$.type==="station"&&E.props[$.id].owner===Q).length}function t5(Q){return d0.filter(($)=>$.type==="utility"&&E.props[$.id].owner===Q).length}function d1(){let Q=0,$=0;for(let J of Object.keys(E.props)){let Z=E.props[J].houses;if(Z===5)$++;else if(Z>0)Q+=Z}return{housesLeft:Math.max(0,kD-Q),hotelsLeft:Math.max(0,ED-$)}}function l1(Q,$){let J=E.props[Q.id];if(!J||J.owner===null||J.mortgaged)return 0;if(Q.type==="station")return K1[T$(J.owner)]||50;if(Q.type==="utility")return $*(t5(J.owner)>=2?10:4);if(Q.type==="property"){if(J.houses>0)return Q.rents[J.houses];let Z=Q.rents[0];return N7(J.owner,Q.group)?Z*2:Z}return 0}function qZ(Q,$){let J=d0[$];if(!J||J.type!=="property")return!1;let Z=E.props[$];if(!Z||Z.owner!==Q||Z.mortgaged||Z.houses>=5)return!1;if(!N7(Q,J.group)||BD(J.group))return!1;if(E.players[Q].money<J.houseCost)return!1;let K=Math.min(...q8(J.group).map((Y)=>E.props[Y.id].houses));if(Z.houses!==K)return!1;let{housesLeft:X,hotelsLeft:W}=d1();if(Z.houses===4)return W>0;return X>0}function c1(Q){let $=E&&E.props&&E.props[Q];return!!($&&$.houses===5&&d1().housesLeft<4)}function FZ(Q,$){let J=d0[$];if(!J||J.type!=="property")return!1;let Z=E.props[$];if(!Z||Z.owner!==Q||Z.houses<=0)return!1;let K=Math.max(...q8(J.group).map((X)=>E.props[X.id].houses));return Z.houses===K}function HZ(Q,$){let J=d0[$],Z=E.props[$];if(!J||!Z||Z.owner!==Q||Z.mortgaged)return!1;if(J.type==="property"&&q8(J.group).some((K)=>E.props[K.id].houses>0))return!1;return!0}function e5(Q,$=!0){let J=E.players[Q];if(!J||J.bankrupt)return 0;let Z=Math.max(0,J.money);for(let K of T8(Q)){let X=d0[K],W=E.props[K];if(X.type==="property"&&W.houses>0)Z+=W.houses*Math.floor(X.houseCost/2);if($&&!W.mortgaged)Z+=_9(X)}return Z}function e8(){if(!E||E.phase==="GAME_OVER"||E.phase==="MOVING"||m0||y6)return null;if(E.phase==="DEBT"&&E.pendingDebt){let $=E.players[E.pendingDebt.debtorId??E.turnIndex];return $&&!$.isBot&&!$.bankrupt?$:null}let Q=f6();return Q&&!Q.isBot&&!Q.bankrupt?Q:null}function GZ(){return!!(e8()&&(E.phase==="PRE_ROLL"||E.phase==="POST_ROLL"))}function c9(){return!!(e8()&&(E.phase==="PRE_ROLL"||E.phase==="POST_ROLL"||E.phase==="DEBT"))}function Q6(Q,$){if(E.log.unshift({tag:Q,html:$}),E.log.length>70)E.log.pop()}function t6(Q){document.getElementById("hud-banner").innerHTML=Q}function MD(Q){return r5.map(($)=>{let J=w8[$],Z=$==="station"?"#111827":$==="utility"?"#475569":J.bg;return`<div class="mp-plus-col">${q8($).map((W)=>{let Y=E.props[W.id],U=Y.owner===Q.id,N=["mp-plus-deed",U?"owned":"",U&&Y.mortgaged?"mortgaged":"",U&&Y.houses===5?"has-hotel":U&&Y.houses>0?"has-houses":""].filter(Boolean).join(" "),q=U&&Y.houses>0?` data-build="${Y.houses===5?"H":Y.houses}"`:"";if(U)return`<button type="button" class="${N}"${q} style="--g-color:${Z}" title="${Q0(W.name)} (${x0(W.price)})" onclick="event.stopPropagation(); window.app.inspect(${W.id});"></button>`;return`<span class="${N}" title="${Q0(W.name)}"></span>`}).join("")}</div>`}).join("")}function PD(Q,$,J){let Z=U7[Q]!==void 0?U7[Q]:J;if(I9[Q])cancelAnimationFrame(I9[Q]),delete I9[Q];if(Math.round(Z)===Math.round(J)){U7[Q]=J,$.textContent=String(Math.round(J));return}let K=performance.now(),X=420,W=(Y)=>{let U=Math.min(1,(Y-K)/X),N=1-Math.pow(1-U,3),q=Z+(J-Z)*N;if(U7[Q]=q,$.textContent=String(Math.round(q)),U<1)I9[Q]=requestAnimationFrame(W);else U7[Q]=J,$.textContent=String(Math.round(J)),delete I9[Q]};I9[Q]=requestAnimationFrame(W)}function QX(){let Q=document.getElementById("players-list-desktop");if(!Q||!E)return;U7={},Object.values(I9).forEach(($)=>cancelAnimationFrame($)),I9={},Q.innerHTML=E.players.map(($)=>`
    <div class="mp-plus-card" data-pid="${$.id}" style="--p-color:${$.color}">
      <div class="mp-plus-turn-bar"></div>
      <div class="mp-plus-name-bar">
        <span class="mp-plus-token">${w9($.tokenId)}</span>
        <span class="mp-plus-name">${Q0($.name)}</span>
        <span class="mp-plus-mini-tag jail hidden" data-role="jail-tag">IES</span>
        <span class="mp-plus-mini-tag hidden" data-role="ko-tag">KO</span>
      </div>
      <div class="mp-plus-cash-bar">
        <span class="mp-plus-money">${z6.monopolyM}<span data-role="cash-num">${Math.round($.money)}</span></span>
        <span class="mp-plus-jail-slots" data-role="jail-slots"></span>
      </div>
      <div class="mp-plus-grid" data-role="prop-grid"></div>
    </div>
  `).join(""),E.players.forEach(($)=>{U7[$.id]=$.money;let J=Q.querySelector(`.mp-plus-card[data-pid="${$.id}"]`);if(!J)return;J.addEventListener("click",()=>{if(!E)return;let K=f6(),X=E.players[$.id],W=e8(),Y=W&&X.id===W.id&&c9(),U=!K.isBot&&!K.bankrupt&&!X.bankrupt&&X.id!==K.id&&(E.phase==="PRE_ROLL"||E.phase==="POST_ROLL")&&!m0&&!y6;if(Y)$Y();else if(U)ZY(X.id);else qY(!0)});let Z=J.querySelector(".mp-plus-turn-bar");if(Z)Z.addEventListener("click",(K)=>{if(!E)return;let X=f6();if(X.id===$.id&&!X.isBot&&!X.bankrupt&&E.phase==="PRE_ROLL"&&!m0&&!y6)K.stopPropagation(),n1()})})}function CD(){let Q=document.getElementById("players-list-desktop");if(!Q||!E)return;if(Q.children.length!==E.players.length)QX();let $=f6(),J=e8(),Z=c9();E.players.forEach((K)=>{let X=Q.querySelector(`.mp-plus-card[data-pid="${K.id}"]`);if(!X)return;let W=K.id===E.turnIndex&&!K.bankrupt,Y=W&&!K.isBot&&E.phase==="PRE_ROLL"&&!m0&&!y6,U=!$.isBot&&!$.bankrupt&&!K.bankrupt&&K.id!==$.id&&(E.phase==="PRE_ROLL"||E.phase==="POST_ROLL")&&!m0&&!y6;X.classList.toggle("is-active",W),X.classList.toggle("is-bankrupt",!!K.bankrupt),X.style.setProperty("--p-color",K.color),X.title=J&&K.id===J.id&&Z?"Abrir tus propiedades":U?`Negociar con ${K.name}`:`Ver estado de ${K.name}`;let N=X.querySelector(".mp-plus-turn-bar");if(N){let L=K.inJail?"jail":"dice";if(N.dataset.mode!==L)N.dataset.mode=L,N.innerHTML=K.inJail?`<span class="mp-plus-turn-jail">${z6.jail}<span>IES</span></span>`:z6.dualDice;N.title=Y?"Tirar dados":""}let q=X.querySelector('[data-role="jail-tag"]');if(q)q.classList.toggle("hidden",!(K.inJail&&!W));let H=X.querySelector('[data-role="ko-tag"]');if(H)H.classList.toggle("hidden",!K.bankrupt);let F=X.querySelector('[data-role="cash-num"]');if(F)PD(K.id,F,K.money);let G=X.querySelector('[data-role="jail-slots"]');if(G&&G.dataset.cards!==String(K.jailCards)){G.dataset.cards=String(K.jailCards),G.title=`Justificantes IES Gonzalo Nazareno: ${K.jailCards}`;let L=z6.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${K.jailCards>=1?"owned":""}`),z=z6.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${K.jailCards>=2?"owned":""}`);G.innerHTML=L+z}let V=X.querySelector('[data-role="prop-grid"]');if(V){let L=MD(K);if(V.dataset.hash!==L)V.dataset.hash=L,V.innerHTML=L}})}var wD={brown:"Marrón",skyblue:"Celeste",pink:"Rosa",orange:"Naranja",red:"Rojo",yellow:"Amarillo",green:"Verde",darkblue:"Azul",station:"VIP (3)",utility:"Serv."},ID={COMPRA:"#169847",ALQUILER:"#d97706",DADOS:"#334155",SUERTE:"#ea580c",CAJA:"#1d4ed8",IES:"#dc2626",TRATO:"#7c3aed",SALIDA:"#ca8a04",BOTE:"#15803d",VALME:"#db2777",OBRA:"#0f766e",TASA:"#b91c1c",BANCA:"#0369a1",KO:"#991b1b",INICIO:"#dc1f26"};function n5(Q){let $=E.players[Q];if(!$||$.bankrupt)return 0;let J=$.money;return T8(Q).forEach((Z)=>{let K=d0[Z],X=E.props[Z];if(J+=X.mortgaged?Math.floor(K.price/2):K.price,K.type==="property"&&X.houses>0)J+=X.houses*K.houseCost}),J}function _D(Q,$){let J=Q.id===E.turnIndex&&!Q.bankrupt,Z=f6(),K=T8(Q.id),X=n5(Q.id),W=K.filter((F)=>d0[F].type==="station").length,Y=e8(),U=!!(Y&&Q.id===Y.id&&c9()),N=!Z.isBot&&!Z.bankrupt&&!Q.bankrupt&&Q.id!==Z.id&&(E.phase==="PRE_ROLL"||E.phase==="POST_ROLL")&&!m0&&!y6,q=r5.map((F)=>{let G=w8[F],V=q8(F),z=V.filter((M)=>E.props[M.id].owner===Q.id).length===V.length&&F!=="utility",D=V.map((M)=>{let P=E.props[M.id],C=P.owner===Q.id,_=["mp-matrix-slot",C?"owned":"",C&&P.mortgaged?"mortgaged":"",C&&P.houses===5?"has-hotel":C&&P.houses>0?"has-houses":""].filter(Boolean).join(" ");if(C)return`<button type="button" class="${_}" style="background:${G.bg}" title="${Q0(M.name)} (${x0(M.price)})" onclick="event.stopPropagation(); window.app.inspect(${M.id});"></button>`;return`<span class="${_}" title="${Q0(M.name)}"></span>`}).join("");return`
      <div class="mp-matrix-group ${z?"complete":""}" style="border-top:3px solid ${G.bg};">
        <div class="mp-matrix-slots">${D}</div>
        <div class="mp-matrix-lbl">${wD[F]}</div>
      </div>
    `}).join(""),H="";if(!Q.bankrupt)if(Y&&Q.id===Y.id||Q.id===Z.id&&!Z.isBot)H=`
        <button type="button" ${U?"":"disabled"} onclick="window.app.toggleDrawer(false); window.app.openProps();" class="mp-btn mp-btn-green mp-btn-sm">
          ${z6.deeds} <span>Mis propiedades (${K.length})</span>
        </button>
      `;else if(N)H=`
        <button type="button" onclick="window.app.toggleDrawer(false); window.app.openTrade(${Q.id});" class="mp-btn mp-btn-ivory mp-btn-sm">
          ${z6.trade} <span>Negociar con ${Q0(Q.name)}</span>
        </button>
      `;else H=`
        <div style="font-size:11px;font-weight:700;color:#64748b;text-align:center;width:100%;padding:4px 0;">
          ${Q.isBot?"Controlado por la CPU":"Esperando su turno"}
        </div>
      `;else H='<div style="font-size:11px;font-weight:900;color:#dc2626;text-align:center;width:100%;padding:4px 0;text-transform:uppercase;">En bancarrota</div>';return`
    <div class="mp-hero-card ${J?"is-active":""} ${Q.bankrupt?"is-bankrupt":""}">
      <div class="mp-hero-banner" style="background:${Q.color}">
        <div class="mp-hero-coin">${w9(Q.tokenId)}</div>
        <div class="mp-hero-id">
          <div class="mp-hero-name">${Q0(Q.name)}</div>
          <div class="mp-hero-tags">
            ${J?'<span class="mp-hero-tag turn">Turno</span>':""}
            <span class="mp-hero-tag">${Q.isBot?"CPU":"Humano"}</span>
            ${Q.inJail?'<span class="mp-hero-tag jail">IES</span>':""}
            ${Q.jailCards>0?`<span class="mp-hero-tag">Justif. ×${Q.jailCards}</span>`:""}
          </div>
        </div>
        <div class="mp-hero-rank" title="Posición por patrimonio">#${$}</div>
      </div>

      <div class="mp-hero-finances">
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Efectivo</span>
          <span class="mp-fin-val cash">${x0(Q.money)}</span>
        </div>
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Patrimonio</span>
          <span class="mp-fin-val worth">${x0(X)}</span>
        </div>
      </div>

      <div class="mp-hero-status">
        <span class="mp-hero-status-loc">Casilla: <b>${Q0(d0[Q.pos].name)}</b></span>
        <span style="white-space:nowrap;">${W>0?`VIP ${W}/3 · `:""}${K.length} prop.</span>
      </div>

      <div class="mp-matrix-wrap">
        <div class="mp-matrix-head">
          <span>Mapa de Escrituras</span>
          <span>Toca para ver</span>
        </div>
        <div class="mp-matrix-grid">${q}</div>
      </div>

      <div class="mp-hero-actions">${H}</div>
    </div>
  `}function X6(){if(!E)return;let Q=f6();if(document.documentElement.style.setProperty("--turn-color",Q.color),Z0)Z0.syncPlayers(E.players,Q.id),Z0.syncProperties(E.props,E.players);let $=document.getElementById("hud-pot");if(E.freeParkingPot)$.classList.remove("hidden"),$.innerHTML=`${z6.park} <span>Alquería · ${x0(E.pot)}</span>`;else $.classList.add("hidden");document.getElementById("hud-dice").innerHTML=`
    ${u5(E.dice[0])}
    ${u5(E.dice[1])}
    <span style="margin-left:2px;">= ${E.dice[0]+E.dice[1]}</span>
  `,CD(),E.players.forEach((I)=>{let k=I$[I.id];if(k!==void 0&&k!==I.money)zD(I.id,I.money-k);I$[I.id]=I.money});let J=[...E.players].sort((I,k)=>n5(k.id)-n5(I.id)),Z={};J.forEach((I,k)=>{Z[I.id]=k+1}),document.getElementById("players-list-mobile").innerHTML=E.players.map((I)=>_D(I,Z[I.id])).join("");let K=document.getElementById("active-player-chip");if(K)K.innerHTML=`
      <div class="mp-token-medallion" style="background:${Q.color}">
        ${w9(Q.tokenId)}
      </div>
      <span class="mp-active-chip-name">${Q0(Q.name)}</span>
      <span class="mp-active-chip-cash">${x0(Q.money)}</span>
    `;let W=e8()||Q,Y=T8(W.id).length,U=document.getElementById("btn-props-count");if(U)U.textContent=String(Y);let N=!Q.isBot&&!Q.bankrupt&&E.phase!=="GAME_OVER",q=document.getElementById("btn-roll"),H=document.getElementById("btn-roll-label"),F=document.getElementById("btn-end-turn");q.classList.toggle("hidden",!(N&&E.phase==="PRE_ROLL"&&!m0&&!y6)),H.textContent=Q.inJail?"Tirar dobles":"Tirar dados",F.classList.toggle("hidden",!(N&&E.phase==="POST_ROLL"&&!m0&&!y6));let G=c9(),V=N&&(E.phase==="PRE_ROLL"||E.phase==="POST_ROLL")&&!m0&&!y6;document.getElementById("btn-props").disabled=!G,document.getElementById("btn-trade").disabled=!V;let L=document.getElementById("jail-bar"),z=N&&E.phase==="PRE_ROLL"&&Q.inJail&&!m0&&!y6;if(L.classList.toggle("hidden",!z),z)document.getElementById("jail-status-txt").innerHTML=`${z6.jail} <span>IES Gonzalo Nazareno · Intento ${Q.jailTurns+1} de 3</span>`,document.getElementById("btn-jail-pay").disabled=Q.money<50,document.getElementById("btn-jail-card").classList.toggle("hidden",Q.jailCards<=0);let D=document.getElementById("debt-bar"),M=E.phase==="DEBT"&&E.pendingDebt?E.players[E.pendingDebt.debtorId??E.turnIndex]:null,P=!!(M&&!M.isBot&&!M.bankrupt&&E.phase==="DEBT"&&E.pendingDebt);if(D.classList.toggle("hidden",!P),P){let I=M.id!==Q.id?`${Q0(M.name)} — `:"";document.getElementById("debt-txt").innerHTML=`${z6.warning} <span>${I}Deuda pendiente: ${x0(E.pendingDebt.amount)} (${Q0(E.pendingDebt.reason)})</span>`,document.getElementById("btn-pay-debt").disabled=M.money<E.pendingDebt.amount;let k=D.querySelector(".mp-btn-danger");if(k){let B=e5(M.id,!0)>=E.pendingDebt.amount;k.disabled=B,k.title=B?"Aún puedes pagar vendiendo casas o hipotecando propiedades":""}}let C=document.getElementById("ov-log-count");if(C)C.textContent=String(E.log.length);let _=E.log.slice(0,50).map((I)=>{return`
      <div class="mp-chron-item">
        <span class="mp-chron-badge" style="background:${ID[I.tag]||"#334155"}">${Q0(I.tag)}</span>
        <span class="mp-chron-text">${I.html}</span>
      </div>
    `}).join("");document.getElementById("event-log-desktop").innerHTML=_,document.getElementById("event-log-mobile").innerHTML=_}function n1(){if(!E||E.phase!=="PRE_ROLL"||m0||y6)return;let Q=f6();if(!Q||Q.isBot||Q.bankrupt)return;s1()}function s1(){let Q=f6(),$=p6;E.phase="MOVING";let J=1+Math.floor(Math.random()*6),Z=1+Math.floor(Math.random()*6),K=A$(Q);X6(),t6(`<b>${Q0(Q.name)}</b> lanza los dados...`),ND(),Z0.rollDice3D(J,Z,()=>{if($!==p6||!E)return;E.dice=[J,Z],X6(),t6(`<b>${Q0(Q.name)}</b> saca <b>${J} + ${Z} = ${J+Z}</b>${J===Z?" (¡Dobles!)":""}`),t8(()=>AD(J,Z),Q.isBot?h8(450):450)},Math.floor(Q.pos/10),K)}function AD(Q,$){if(!E||E.phase==="GAME_OVER")return;let J=f6(),Z=Q+$,K=Q===$;if(J.inJail)if(K){J.inJail=!1,J.jailTurns=0,E.doublesCount=0;let X=E.players.some((W)=>!W.bankrupt&&W.inJail);d9(),Z0.triggerJailEscape(X),V8("IES Gonzalo Nazareno","¡LIBRE CON DOBLES!",`${J.name} saca ${Q}+${$} y sale de Jefatura`,J.color),m6(10,"¡LIBRE!","gain"),Q6("IES",`<b>${Q0(J.name)}</b> saca dobles (${Q}+${$}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),t6(`¡Dobles (${Q}+${$})! <b>${Q0(J.name)}</b> sale del Gonzalo Nazareno.`),d5(J,Z,!1);return}else if(J.jailTurns++,J.jailTurns>=3){Y7(J,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!E||E.phase==="GAME_OVER")return;if(!J.bankrupt){J.inJail=!1,J.jailTurns=0;let X=E.players.some((W)=>!W.bankrupt&&W.inJail);d9(),Z0.triggerJailEscape(X),V8("IES Gonzalo Nazareno","FIANZA PAGADA",`${J.name} paga ℳ 50 y sale libre`,J.color),Q6("IES",`<b>${Q0(J.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga ℳ 50 y sale (${Q}+${$}).`),d5(J,Z,!1)}else j$()});return}else{VD(),Z0.triggerJailShake(),m6(10,`¡CASTIGADO! (${J.jailTurns}/3)`,"loss"),Q6("IES",`<b>${Q0(J.name)}</b> saca ${Q}+${$} y continúa en el <b>Gonzalo Nazareno</b> (${J.jailTurns}/3).`),t6(`${Q}+${$}: <b>${Q0(J.name)}</b> sigue en Jefatura.`),E.phase="POST_ROLL",X6(),B8(),XX();return}if(K){if(E.doublesCount++,E.doublesCount>=3){Q6("IES",`<b>${Q0(J.name)}</b> saca 3 dobles seguidos. Directo al <b>IES Gonzalo Nazareno</b>.`),$X(J,()=>x6(!1));return}V8("¡DOBLES!",`${Q} + ${$} = ${Z}`,`${J.name} tira otra vez al terminar`,J.color),m6(J.pos,"¡DOBLES!","info")}else E.doublesCount=0;Q6("DADOS",`<b>${Q0(J.name)}</b> saca <b>${Q} + ${$} = ${Z}</b>${K?" (Dobles)":""}.`),t6(`<b>${Q0(J.name)}</b> avanza ${Z} casillas...`),d5(J,Z,K)}function d5(Q,$,J){let Z=p6;E.phase="MOVING";let K=$,X=A$(Q),W=()=>{if(Z!==p6||!E)return;if(K<=0){t8(()=>JX(Q,J),Q.isBot?h8(260):260);return}if(K--,Q.pos=(Q.pos+1)%40,qD(),Q.pos===0)Q.money+=200,u9(),Z0.spawnCoinFountain(0,16),Z0.spawnMoneyTransfer(new A(0,0.5,0),Z0.getTileWorldPos(0),6,2278750),m6(0,"+ℳ 200","gain"),Q6("SALIDA",`<b>${Q0(Q.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+ℳ 200</b>.`);let Y=E.players.filter((U)=>!U.bankrupt&&U.id!==Q.id&&U.pos===Q.pos&&!U.inJail).length;Z0.animateTokenStep(Q.id,Q.pos,!1,Y,()=>{if(Z!==p6||!E)return;if(X6(),K>0)t8(W,Math.round(75/X));else W()},!1,X)};W()}function TD(Q,$,J=!0,Z=!1){let K=p6;E.phase="MOVING";let X=A$(Q);if(J&&$<Q.pos)Q.money+=200,u9(),Z0.spawnCoinFountain(0,14),m6(0,"+ℳ 200","gain"),Q6("SALIDA",`<b>${Q0(Q.name)}</b> pasa por la Salida y cobra <b>+ℳ 200</b>.`);Q.pos=$,X6(),Z0.animateTokenStep(Q.id,$,!1,0,()=>{if(K!==p6||!E)return;X6(),t8(()=>JX(Q,Z),Q.isBot?h8(260):260)},!0,X)}function $X(Q,$=null){let J=p6;E.phase="MOVING",GD(),Q.pos=10,Q.inJail=!0,Q.jailTurns=0,E.doublesCount=0,V8("IES Gonzalo Nazareno","¡A JEFATURA!",`${Q.name} va directo a la cárcel`,"#dc2626",!0),t6(`Suena el timbre: <b>${Q0(Q.name)}</b> va directo al IES Gonzalo Nazareno.`),X6(),Z0.animateTokenStep(Q.id,10,!0,0,()=>{if(J!==p6||!E)return;if(Z0.triggerJailSlam(),m6(10,"¡A JEFATURA!","loss"),X6(),$)$()},!0,A$(Q))}function x6(Q){if(!E||E.phase==="GAME_OVER")return;let $=f6();if($.bankrupt){j$();return}if(Q&&!$.inJail){if(E.phase="PRE_ROLL",t6(`¡Dobles! <b>${Q0($.name)}</b> tira de nuevo.`),X6(),B8(),$.isBot)t8(()=>VZ(),h8(750))}else E.phase="POST_ROLL",X6(),B8(),XX()}function JX(Q,$){if(!E||E.phase==="GAME_OVER")return;let J=d0[Q.pos],Z=E.dice[0]+E.dice[1];if(E.phase="ACTION",t6(`<b>${Q0(Q.name)}</b> cae en <b>${Q0(J.name)}</b>`),Z0.cameraMode==="auto")Z0.focusCameraOnTile(J.id);if(X6(),J.type==="station"){FD(),Z0.triggerClubParty(J.id);let X=J.id===5?"#d97706":J.id===15?"#db2777":"#7c3aed";V8("Estación Nocturna VIP",J.name,"Noche de fiesta en Dos Hermanas",X)}if(J.type==="go"){x6($);return}if(J.type==="jail"){m6(10,"De visita","info"),Q6("VISITA",`<b>${Q0(Q.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),x6($);return}if(J.type==="gojail"){Q6("IES",`<b>${Q0(Q.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),$X(Q,()=>x6(!1));return}if(J.type==="parking"){if(E.freeParkingPot&&E.pot>0){let X=E.pot;E.pot=0,Q.money+=X,y1(),Z0.spawnCoinFountain(20,22),Z0.spawnMoneyTransfer(new A(0,0.6,0),Z0.getTileWorldPos(20),10,2278750),V8("Parque de la Alquería",`¡BOTE +${x0(X)}!`,`${Q.name} recoge el bote acumulado`,"#16a34a"),m6(20,`+ℳ ${X}`,"gain"),Q6("BOTE",`<b>${Q0(Q.name)}</b> recoge el bote del Parque de la Alquería: <b>+${x0(X)}</b>.`),t6(`Bote del Parque de la Alquería: <b>+${x0(X)}</b> para ${Q0(Q.name)}`)}else Q6("PARQUE",`<b>${Q0(Q.name)}</b> descansa en el Parque de la Alquería.`);x6($);return}if(J.type==="festivity"){Q.money+=J.bonus,u9(),Z0.spawnCoinFountain(35,16),Z0.spawnMoneyTransfer(new A(0,0.5,0),Z0.getTileWorldPos(35),6,16007006),V8("Romería de Valme",`+${x0(J.bonus)}`,`¡Fiesta nazarena para ${Q.name}!`,"#db2777"),m6(35,`+ℳ ${J.bonus}`,"gain"),Q6("VALME",`<b>${Q0(Q.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${x0(J.bonus)}</b>.`),t6(`Romería de Valme: <b>+${x0(J.bonus)}</b> para ${Q0(Q.name)}`),x6($);return}if(J.type==="tax"){Q6("TASA",`<b>${Q0(Q.name)}</b> paga <b>${x0(J.amount)}</b> por ${J.name}.`),Y7(Q,J.amount,null,J.name,()=>x6($));return}if(J.type==="chance"||J.type==="chest"){fD(Q,J.type,$);return}let K=E.props[J.id];if(K.owner===null)if(Q.isBot)dD(Q,J,$);else hD(Q,J,$);else if(K.owner===Q.id)Q6("PROPIA",`<b>${Q0(Q.name)}</b> pasa por su propiedad (${J.name}).`),x6($);else if(K.mortgaged)Q6("HIPOT.",`${J.name} está hipotecada. <b>${Q0(Q.name)}</b> no paga alquiler.`),x6($);else{let X=E.players[K.owner],W=l1(J,Z),Y=J.type==="station"?` (${T$(X.id)}/3 estaciones)`:"";Q6("ALQUILER",`<b>${Q0(Q.name)}</b> paga <b>${x0(W)}</b> a <b>${Q0(X.name)}</b> por ${J.name}${Y}.`),t6(`Alquiler en ${J.name}: <b>${x0(W)}</b> para ${Q0(X.name)}`),Y7(Q,W,X.id,`Alquiler de ${J.name}`,()=>x6($))}}function s5(Q,$,J,Z=!0){let K=Z0.getPlayerWorldPos(Q.id),X=J!==null?Z0.getPlayerWorldPos(J):Z&&E.freeParkingPot?Z0.getTileWorldPos(20):new A(0,0.5,0);if(Z0.spawnMoneyTransfer(K,X,Math.min(10,Math.max(4,Math.ceil($/45))),2278750),m6(Q.pos,`-ℳ ${$}`,"loss"),J!==null)m6(E.players[J].pos,`+ℳ ${$}`,"gain")}function Y7(Q,$,J,Z,K,X={}){if(!E||E.phase==="GAME_OVER")return;let W=X.toPot!==void 0?!!X.toPot:J===null;if($<=0){if(K)K();return}if(Q.money>=$){if(Q.money-=$,v1(),s5(Q,$,J,W),J!==null)E.players[J].money+=$;else if(W&&E.freeParkingPot)E.pot+=$;if(X6(),K)K();return}if(Q.isBot)if(cD(Q,$,J),Q.money>=$){if(Q.money-=$,s5(Q,$,J,W),J!==null)E.players[J].money+=$;else if(W&&E.freeParkingPot)E.pot+=$;if(X6(),K)K()}else i1(Q,J,()=>{if(!E||E.phase==="GAME_OVER")return;if(X6(),K)K()});else E.phase="DEBT",E.pendingDebt={debtorId:Q.id,amount:$,creditorId:J,reason:Z,onResolved:K,toPot:W},t6(`${Q0(Q.name)}: faltan ${x0($-Q.money)} para pagar <b>${Q0(Z)}</b>.`),X6()}function SD(){if(!E||E.phase!=="DEBT"||!E.pendingDebt)return;let Q=E.pendingDebt,$=E.players[Q.debtorId??E.turnIndex];if(!$||$.isBot||$.bankrupt||$.money<Q.amount)return;if($.money-=Q.amount,v1(),s5($,Q.amount,Q.creditorId,Q.toPot),Q.creditorId!==null)E.players[Q.creditorId].money+=Q.amount;else if(Q.toPot&&E.freeParkingPot)E.pot+=Q.amount;let J=Q.onResolved;if(E.pendingDebt=null,E.phase="ACTION",Q6("PAGO",`<b>${Q0($.name)}</b> salda su deuda de ${x0(Q.amount)}.`),X6(),J)J()}function jD(){if(!E||E.phase!=="DEBT"||!E.pendingDebt)return;let Q=E.pendingDebt,$=E.players[Q.debtorId??E.turnIndex];if(!$||$.isBot||$.bankrupt)return;if(e5($.id,!0)>=Q.amount)return;let{creditorId:J,onResolved:Z}=Q;E.pendingDebt=null,E.phase="ACTION",i1($,J,()=>{if(!E||E.phase==="GAME_OVER")return;if(X6(),Z)Z();else if($.id===f6().id)j$()})}function i1(Q,$,J=null){let Z=Q.inJail;if(Q.bankrupt=!0,Q.inJail=!1,Q.jailTurns=0,DD(),Z0){if(Z0.triggerBankruptcy(Q.id),Z&&!E.players.some((X)=>!X.bankrupt&&X.inJail))Z0.triggerJailEscape(!1)}V8("BANCARROTA",Q.name,"Queda eliminado de Dos Hermanas","#dc2626");let K=Math.max(0,Q.money);if(Q.money=0,q7(Q),$!==null&&!E.players[$].bankrupt){let X=E.players[$];q7(X);let W=0,Y=[];T8(Q.id).forEach((N)=>{let q=d0[N],H=E.props[N];if(q.type==="property"&&H.houses>0)W+=H.houses*Math.floor(q.houseCost/2),H.houses=0;if(H.owner=$,H.mortgaged)Y.push(N)}),X.money+=K+W,X.jailCards+=Q.jailCards,X.jailCardDecks.push(...Q.jailCardDecks),Q.jailCards=0,Q.jailCardDecks=[];let U=W>0?` (incl. ${x0(W)} por liquidación de edificios)`:"";if(Q6("KO",`<b>${Q0(Q.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${Q0(X.name)}</b>${U}.`),X6(),I1())return;if(Y.length>0){let N=Y.reduce((q,H)=>q+AQ(d0[H]),0);Q6("BANCA",`<b>${Q0(X.name)}</b> paga tasa del 10% (${x0(N)}) por hipotecas heredadas.`),Y7(X,N,null,"Tasa 10% hipotecas heredadas",J,{toPot:!1});return}if(J)J()}else{Q.jailCardDecks.forEach((Y)=>m1(Y)),Q.jailCards=0,Q.jailCardDecks=[];let X=T8(Q.id);if(X.forEach((Y)=>{E.props[Y]={owner:null,houses:0,mortgaged:!1}}),Q6("KO",`<b>${Q0(Q.name)}</b> cae en <b>bancarrota</b>.`),X6(),I1())return;let W=E.players.filter((Y)=>!Y.bankrupt).length;if(E.options&&E.options.auctions&&X.length>0&&W>=2){let Y=0,U=()=>{if(!E||E.phase==="GAME_OVER")return;let N=E.players.filter((H)=>!H.bankrupt).length;if(Y>=X.length||N<2){if(J)J();return}let q=d0[X[Y++]];ZX(q,!1,U)};U();return}if(J)J()}}function I1(){let Q=E.players.filter(($)=>!$.bankrupt);if(Q.length===1){E.phase="GAME_OVER",E.pendingDebt=null,i5();let $=Q[0];return u9(),Z0.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
        <h2 class="mp-modal-title">${z6.trophy} <span>¡Victoria Nazarena!</span></h2>
      </div>
      <div class="mp-victory-box">
        <div class="mp-victory-crown" style="background:${$.color}">
          ${w9($.tokenId)}
        </div>
        <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">
          ${Q0($.name)} domina Dos Hermanas
        </div>
        <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">
          Termina con <b style="color:#fde047;">${x0($.money)}</b> y <b style="color:#ffffff;">${T8($.id).length} propiedades</b> en ${E.turnNumber} rondas.
        </div>
        <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">
          Jugar otra partida
        </button>
      </div>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function vD(){if(!E||E.phase!=="PRE_ROLL"||m0||y6)return;let Q=f6();if(!Q||Q.isBot||Q.bankrupt||!Q.inJail||Q.money<50)return;if(Q.money-=50,E.freeParkingPot)E.pot+=50;Q.inJail=!1,Q.jailTurns=0;let $=E.players.some((J)=>!J.bankrupt&&J.inJail);d9(),Z0.triggerJailEscape($),Z0.spawnMoneyTransfer(Z0.getTileWorldPos(10),E.freeParkingPot?Z0.getTileWorldPos(20):new A(0,0.5,0),5,2278750),V8("IES Gonzalo Nazareno","¡LIBRE!",`${Q.name} paga ℳ 50 de fianza`,Q.color),m6(10,"¡LIBRE!","gain"),Q6("IES",`<b>${Q0(Q.name)}</b> paga ℳ 50 y sale del <b>IES Gonzalo Nazareno</b>.`),t6("Saliste del Gonzalo Nazareno. ¡Tira los dados!"),X6(),B8()}function yD(){if(!E||E.phase!=="PRE_ROLL"||m0||y6)return;let Q=f6();if(!Q||Q.isBot||Q.bankrupt||!Q.inJail||Q.jailCards<=0)return;u1(Q),Q.inJail=!1,Q.jailTurns=0;let $=E.players.some((J)=>!J.bankrupt&&J.inJail);d9(),Z0.triggerJailEscape($),V8("IES Gonzalo Nazareno","¡JUSTIFICANTE ACEPTADO!",`${Q.name} sale gratis de Jefatura`,Q.color),m6(10,"¡LIBRE!","gain"),Q6("IES",`<b>${Q0(Q.name)}</b> presenta su justificante y sale del <b>IES Gonzalo Nazareno</b>.`),t6("Justificante aceptado. ¡Tira los dados!"),X6(),B8()}function fD(Q,$,J){let Z=p6,K=$==="chance";if((K?E.chanceDeck:E.chestDeck).length===0){let N=K?R$:B$,H=OD($)?N.filter((F)=>F.action!=="jailCard"):N;if(K)E.chanceDeck=_Q(H.map((F)=>({...F})));else E.chestDeck=_Q(H.map((F)=>({...F})))}let W=(K?E.chanceDeck:E.chestDeck).shift(),Y=!1,U=()=>{if(Y||Z!==p6||!E)return;switch(Y=!0,document.getElementById("card-modal").classList.add("hidden"),Q6(K?"SUERTE":"CAJA",`<b>${Q0(Q.name)}</b>: ${W.text}`),W.action){case"gain":Q.money+=W.amount,u9(),Z0.spawnMoneyTransfer(new A(0,0.5,0),Z0.getPlayerWorldPos(Q.id),6,2278750),m6(Q.pos,`+ℳ ${W.amount}`,"gain"),X6(),x6(J);break;case"pay":Y7(Q,W.amount,null,K?"Suerte":"Caja Nazarena",()=>x6(J));break;case"jail":$X(Q,()=>x6(!1));break;case"jailCard":q7(Q),Q.jailCards++,Q.jailCardDecks.push($),d9(),m6(Q.pos,"+Justificante","gain"),X6(),x6(J);break;case"moveTo":TD(Q,W.target,!0,J);break;case"moveBack":E.phase="MOVING",Q.pos=(Q.pos-W.steps+40)%40,X6(),Z0.animateTokenStep(Q.id,Q.pos,!1,0,()=>{if(Z!==p6||!E)return;X6(),JX(Q,J)},!1,A$(Q));break;case"repairs":{let N=0;if(T8(Q.id).forEach((q)=>{let H=E.props[q].houses;if(H===5)N+=W.hotel;else if(H>0)N+=H*W.house}),N>0)Y7(Q,N,null,"Reformas",()=>x6(J));else x6(J);break}case"payEach":{let N=[];for(let F=1;F<E.players.length;F++){let G=E.players[(Q.id+F)%E.players.length];if(!G.bankrupt)N.push(G)}let q=0,H=()=>{if(!E||E.phase==="GAME_OVER")return;if(Q.bankrupt){x6(J);return}while(q<N.length&&N[q].bankrupt)q++;if(q>=N.length){x6(J);return}let F=N[q++];Y7(Q,W.amount,F.id,`Ronda de tapas (${F.name})`,H,{toPot:!1})};H();break}case"collectEach":{let N=[];for(let F=1;F<E.players.length;F++){let G=E.players[(Q.id+F)%E.players.length];if(!G.bankrupt)N.push(G)}let q=0,H=()=>{if(!E||E.phase==="GAME_OVER")return;if(Q.bankrupt){x6(J);return}while(q<N.length&&N[q].bankrupt)q++;if(q>=N.length){u9(),X6(),x6(J);return}let F=N[q++];Y7(F,W.amount,Q.id,`Cumpleaños de ${Q.name}`,H,{toPot:!1})};H();break}}};f1(),Z0.triggerCardDraw3D(K,()=>{if(Z!==p6||!E)return;if(Q.isBot)t6(`${K?"Suerte":"Caja Nazarena"}: ${W.text}`),V8(K?"Suerte":"Caja Nazarena",Q.name,W.text,K?"#ea580c":"#ca8a04"),t8(U,h8(1100));else document.getElementById("card-content").innerHTML=`
        <div class="mp-event-card ${K?"chance":"chest"}">
          <div class="mp-event-card-inner">
            <div class="mp-event-emblem">${K?z6.question:z6.chest}</div>
            <div class="mp-event-kicker">${K?"Suerte":"Caja Nazarena"}</div>
            <div class="mp-event-text">${Q0(W.text)}</div>
            <button id="card-ok-btn" class="mp-btn ${K?"mp-btn-ivory":"mp-btn-green"}" style="width:100%;">Continuar</button>
          </div>
        </div>
      `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=U})}function o1(Q,$,J){let Z=w8[Q.group],K=$?$.houses:0,X=$?$.mortgaged:!1,W=J&&Q.type==="property"&&N7(J.id,Q.group),Y=J&&Q.type==="station"?T$(J.id):0,U=J&&Q.type==="utility"?t5(J.id):0,N="",q="";if(Q.type==="station")N=`
      <div style="font-size:11px;font-weight:800;text-align:center;color:#312e81;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.04em;">
        Red Nocturna · Privé · La B3 · Club Kristal
      </div>
      <div class="mp-deed-row ${!X&&Y===1?"highlight":""}"><span>Alquiler (1 estación)</span><b>ℳ 50</b></div>
      <div class="mp-deed-row ${!X&&Y===2?"highlight":""}"><span>Con 2 estaciones</span><b>ℳ 100</b></div>
      <div class="mp-deed-row ${!X&&Y===3?"highlight":""}"><span>Con las 3 estaciones</span><b>ℳ 200</b></div>
    `,q=`<span>Valor escritura: ${x0(Q.price)}</span><span>Hipoteca: ${x0(_9(Q))}</span>`;else if(Q.type==="utility")N=`
      <div class="mp-deed-row ${!X&&U===1?"highlight":""}"><span>Si posees 1 servicio</span><b>4 × dados</b></div>
      <div class="mp-deed-row ${!X&&U===2?"highlight":""}"><span>Si posees Luz y Agua</span><b>10 × dados</b></div>
    `,q=`<span>Valor escritura: ${x0(Q.price)}</span><span>Hipoteca: ${x0(_9(Q))}</span>`;else N=`
      <div class="mp-deed-row ${!X&&J&&K===0&&!W?"highlight":""}"><span>Alquiler base</span><b>ℳ ${Q.rents[0]}</b></div>
      <div class="mp-deed-row ${!X&&J&&K===0&&W?"highlight":""}"><span>Con grupo completo</span><b>ℳ ${Q.rents[0]*2}</b></div>
      <div class="mp-deed-row ${!X&&K===1?"highlight":""}"><span>Con 1 casa</span><b>ℳ ${Q.rents[1]}</b></div>
      <div class="mp-deed-row ${!X&&K===2?"highlight":""}"><span>Con 2 casas</span><b>ℳ ${Q.rents[2]}</b></div>
      <div class="mp-deed-row ${!X&&K===3?"highlight":""}"><span>Con 3 casas</span><b>ℳ ${Q.rents[3]}</b></div>
      <div class="mp-deed-row ${!X&&K===4?"highlight":""}"><span>Con 4 casas</span><b>ℳ ${Q.rents[4]}</b></div>
      <div class="mp-deed-row ${!X&&K===5?"highlight":""}"><span>Con HOTEL</span><b>ℳ ${Q.rents[5]}</b></div>
    `,q=`<span>Casa / Hotel: ${x0(Q.houseCost)}</span><span>Hipoteca: ${x0(_9(Q))}</span>`;let H=J!==void 0?`
    <div class="mp-deed-owner-row">
      <span style="color:#5a6878;">Propietario</span>
      <span style="display:inline-flex;align-items:center;gap:6px;">
        ${J?`<span style="width:10px;height:10px;border-radius:99px;background:${J.color};display:inline-block;"></span><b>${Q0(J.name)}</b>`:'<b style="color:#169847;">Disponible en Banca</b>'}
        ${X?'<span class="mp-mort-stamp">Hipotecada</span>':""}
      </span>
    </div>
  `:"";return`
    <div class="mp-title-deed">
      <div class="mp-deed-frame">
        <div class="mp-deed-header" style="background:${Z.bg};color:${Z.text};">
          <div class="mp-deed-kicker">Escritura de Propiedad · ${Z.name}</div>
          <div class="mp-deed-name">${Q0(Q.name)}</div>
        </div>
        <div class="mp-deed-body">
          ${H}
          <div class="mp-deed-table">${N}</div>
          <hr class="mp-deed-divider" />
          <div class="mp-deed-foot-meta">${q}</div>
        </div>
      </div>
    </div>
  `}function hD(Q,$,J){let Z=p6,K=Q.money>=$.price,X=Q.money-$.price,W=!!(E.options&&E.options.auctions);document.getElementById("decision-content").innerHTML=`
    ${o1($,null,null)}
    <div class="mp-buy-tray">
      <div class="mp-buy-price-row">
        <div>
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Precio de compra</div>
          <div class="mp-buy-price-big">${x0($.price)}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Tu saldo</div>
          <div style="font-size:13px;font-weight:800;color:${K?"#4ade80":"#f87171"};">
            ${x0(Q.money)} ${K?`→ ${x0(X)}`:"(Insuficiente)"}
          </div>
        </div>
      </div>
      <div class="mp-buy-actions">
        <button id="btn-decline-buy" class="mp-btn mp-btn-ivory">${W?"Subastar":"Pasar"}</button>
        <button id="btn-confirm-buy" ${K?"":"disabled"} class="mp-btn mp-btn-green">Comprar</button>
      </div>
    </div>
  `;let Y=document.getElementById("decision-modal");Y.classList.remove("hidden");let U=!1;document.getElementById("btn-confirm-buy").onclick=()=>{if(U||Z!==p6||!E||E.phase!=="ACTION")return;if(Q.money<$.price||E.props[$.id].owner!==null)return;U=!0,Q.money-=$.price,E.props[$.id].owner=Q.id,u9(),Z0.celebratePurchase($.id,Q.hex),Z0.spawnMoneyTransfer(Z0.getTileWorldPos($.id),new A(0,0.5,0),5,2278750),m6($.id,`-ℳ ${$.price}`,"loss"),Q6("COMPRA",`<b>${Q0(Q.name)}</b> compra <b>${$.name}</b> por <b>${x0($.price)}</b>.`),Y.classList.add("hidden"),X6(),p7(Q,$),x6(J)},document.getElementById("btn-decline-buy").onclick=()=>{if(U||Z!==p6||!E||E.phase!=="ACTION")return;if(U=!0,Q6("PASAR",`<b>${Q0(Q.name)}</b> decide no comprar ${$.name}.`),Y.classList.add("hidden"),W)ZX($,J);else x6(J)}}function _1(Q,$){let J=0.92;if($.type==="property"){let X=q8($.group),W=X.filter((Y)=>E.props[Y.id].owner===Q.id).length;if(W===X.length-1)J=1.3;else if(W>0)J=1.1}else if($.type==="station"){let X=T$(Q.id);J=X>=2?1.35:X===1?1.12:0.95}let Z=Q.money-60;if(Z<10)return 0;let K=Math.round($.price*J/10)*10;return Math.max(10,Math.min(K,Z))}function ZX(Q,$,J=null){if(!E||E.phase==="GAME_OVER")return;if(m0){if(m0.intervalId)clearInterval(m0.intervalId);if(m0.botTimer)clearTimeout(m0.botTimer);m0=null}let Z=E.players.filter((W)=>!W.bankrupt).map((W)=>W.id);if(Z.length<2){if(J)J();else x6($);return}let K=p6,X={sessionId:K,tile:Q,grantExtraRoll:$,onFinished:J,currentBid:0,highestBidder:null,folded:new Set,timeLeft:8,maxTime:8,intervalId:null,botTimer:null,selectedHumanId:Z.find((W)=>!E.players[W].isBot)??null};m0=X,x1(),t6(`¡Subasta en vivo por <b>${Q0(Q.name)}</b>!`),S$(),document.getElementById("auction-modal").classList.remove("hidden"),X.intervalId=setInterval(()=>{if(K!==p6||!E||m0!==X){clearInterval(X.intervalId);return}if(X.timeLeft=Math.max(0,+(X.timeLeft-0.25).toFixed(2)),a1(),X.timeLeft<=0)t1()},250),KX()}function a1(){if(!m0)return;let Q=document.getElementById("auction-timer-txt");if(Q)Q.textContent=`${Math.ceil(m0.timeLeft)}s`;let $=document.getElementById("auction-timer-fill");if($)$.style.width=`${Math.max(0,m0.timeLeft/m0.maxTime*100)}%`}function S$(){if(!m0)return;let Q=m0,$=w8[Q.tile.group],J=Q.highestBidder!==null?E.players[Q.highestBidder]:null,Z=E.players.filter((U)=>!U.bankrupt&&!U.isBot&&!Q.folded.has(U.id));if(Q.selectedHumanId===null||Q.folded.has(Q.selectedHumanId))Q.selectedHumanId=Z.length?Z[0].id:null;let K=Q.selectedHumanId!==null?E.players[Q.selectedHumanId]:null,X=Q.currentBid===0?10:Q.currentBid+10,W=E.players.filter((U)=>!U.bankrupt).map((U)=>{let N=Q.folded.has(U.id),q=Q.highestBidder===U.id,H=!U.isBot&&!N&&Z.length>1;return`
      <div class="mp-auction-bidder ${q?"leading":""} ${N?"folded":""}"
        ${H?`style="cursor:pointer;${Q.selectedHumanId===U.id?"border-color:#ffffff;":""}" onclick="window.app.auctionSelectHuman(${U.id})"`:""}>
        <div class="mp-token-medallion" style="background:${U.color};width:24px;height:24px;">${w9(U.tokenId)}</div>
        <div style="min-width:0;flex:1;">
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${Q0(U.name)}</div>
          <div style="font-size:10px;color:${q?"#fde047":"rgba(226,236,245,0.72)"};">
            ${N?"Retirado":q?"En cabeza":x0(U.money)}
          </div>
        </div>
      </div>
    `}).join(""),Y="";if(K){let U=Q.highestBidder===K.id,N=K.money>=X&&!U,q=K.money>=Q.currentBid+50&&!U,H=K.money>=Q.currentBid+100&&!U;Y=`
      ${Z.length>1?`<div style="font-size:11px;font-weight:800;text-align:center;color:#fde047;">Pujando como: ${Q0(K.name)} (toca otra tarjeta para cambiar)</div>`:""}
      <div class="mp-auction-controls">
        <button type="button" ${N?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${X})" class="mp-btn mp-btn-green">+ℳ ${Q.currentBid===0?10:10} (${x0(X)})</button>
        <button type="button" ${q?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${Q.currentBid+50})" class="mp-btn mp-btn-gold">+ℳ 50</button>
        <button type="button" ${H?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${Q.currentBid+100})" class="mp-btn mp-btn-gold">+ℳ 100</button>
        <button type="button" ${U?"disabled":""} onclick="window.app.auctionFold(${K.id})" class="mp-btn mp-btn-danger">Retirarse</button>
      </div>
    `}else Y='<div style="text-align:center;font-size:12px;font-weight:700;color:rgba(226,236,245,0.8);">Resolviendo pujas de la CPU...</div>';document.getElementById("auction-body").innerHTML=`
    <div class="mp-auction-prop">
      <div style="display:flex;align-items:center;gap:11px;">
        <div class="mp-auction-swatch" style="background:${$.bg}"></div>
        <div>
          <div style="font-size:10px;font-weight:900;text-transform:uppercase;color:rgba(226,236,245,0.75);">${$.name}</div>
          <div style="font-family:var(--font-cond);font-size:21px;font-weight:700;text-transform:uppercase;">${Q0(Q.tile.name)}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:10px;font-weight:800;color:rgba(226,236,245,0.72);">Valor oficial</div>
        <div style="font-family:var(--font-cond);font-size:18px;font-weight:700;">${x0(Q.tile.price)}</div>
      </div>
    </div>

    <div class="mp-auction-bid-box">
      <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:rgba(226,236,245,0.78);">Puja más alta</div>
      <div class="mp-auction-bid-big">${Q.currentBid>0?x0(Q.currentBid):"Sin pujas"}</div>
      <div style="font-size:12px;font-weight:800;color:#ffffff;">
        ${J?`Lidera: <span style="color:${J.color};">${Q0(J.name)}</span>`:"Salida desde ℳ 10"}
      </div>
      <div class="mp-auction-timer-track"><div id="auction-timer-fill" class="mp-auction-timer-fill" style="width:${Q.timeLeft/Q.maxTime*100}%"></div></div>
    </div>

    <div class="mp-auction-bidders">${W}</div>
    ${Y}
  `,a1()}function r1(Q,$){if(!m0||!E)return;if(!Number.isFinite($)||$<=0)return;let J=Math.floor($),Z=E.players[Q];if(!Z||Z.bankrupt||m0.folded.has(Q))return;if(m0.highestBidder===Q)return;if(J<10||J<=m0.currentBid||Z.money<J)return;if(m0.currentBid=J,m0.highestBidder=Q,m0.timeLeft=5,m0.maxTime=5,A6(620,0.08,"triangle",0.08),S$(),!UZ())KX()}function bD(Q){if(!m0||!E)return;if(m0.highestBidder===Q)return;let $=E.players[Q];if(!$||$.bankrupt)return;if(m0.folded.add(Q),S$(),!UZ())KX()}function UZ(){if(!m0||!E)return!1;let Q=E.players.filter(($)=>!$.bankrupt&&!m0.folded.has($.id));if(Q.length===0||Q.length===1&&m0.highestBidder===Q[0].id)return t1(),!0;return!1}function KX(){if(!m0||!E)return;let Q=m0,$=Q.sessionId;if(Q.botTimer)clearTimeout(Q.botTimer);let J=E.players.some((K)=>!K.bankrupt&&!K.isBot&&!Q.folded.has(K.id)),Z=J?h8(850):h8(220);Q.botTimer=setTimeout(()=>{if($!==p6||!E||m0!==Q)return;let K=E.players.filter((Y)=>!Y.bankrupt&&Y.isBot&&!Q.folded.has(Y.id)&&Q.highestBidder!==Y.id);if(!K.length){UZ();return}let X=Q.currentBid===0?10:Q.currentBid+10,W=K.filter((Y)=>_1(Y,Q.tile)>=X&&Y.money>=X);if(W.length>0){let Y=W[Math.floor(Math.random()*W.length)],U=_1(Y,Q.tile),N=10;if(!J&&U-Q.currentBid>=100)N=50;else if(U-Q.currentBid>=60&&(Math.random()<0.35||!J))N=20;r1(Y.id,Math.min(U,Q.currentBid===0?10:Q.currentBid+N))}else K.forEach((Y)=>Q.folded.add(Y.id)),S$(),UZ()},Z)}function t1(){if(!m0||!E)return;let Q=m0;if(Q.intervalId)clearInterval(Q.intervalId);if(Q.botTimer)clearTimeout(Q.botTimer);if(m0=null,document.getElementById("auction-modal").classList.add("hidden"),x1(),Q.highestBidder!==null&&Q.currentBid>0){let $=E.players[Q.highestBidder];if($&&!$.bankrupt&&$.money>=Q.currentBid&&E.props[Q.tile.id].owner===null)$.money-=Q.currentBid,E.props[Q.tile.id].owner=$.id,u9(),Z0.celebratePurchase(Q.tile.id,$.hex),Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos($.id),Z0.getTileWorldPos(Q.tile.id),5,2278750),m6(Q.tile.id,`¡SUBASTA ${x0(Q.currentBid)}!`,"gain"),V8("¡Adjudicado!",Q.tile.name,`${$.name} gana la subasta por ${x0(Q.currentBid)}`,$.color),Q6("SUBASTA",`<b>${Q0($.name)}</b> gana la subasta de <b>${Q.tile.name}</b> por <b>${x0(Q.currentBid)}</b>.`),X6(),p7($,Q.tile);else Q6("SUBASTA",`Subasta anulada por <b>${Q.tile.name}</b>; vuelve a la Banca.`),X6()}else Q6("SUBASTA",`Nadie pujó por <b>${Q.tile.name}</b>; vuelve a la Banca.`),X6();if(Q.onFinished)Q.onFinished();else x6(Q.grantExtraRoll)}function xD(Q,$){if(!E.options||!E.options.botTrades){$();return}if(E.turnNumber<2){$();return}let J=E.lastBotTradeTurn[Q.id]||0;if(E.turnNumber-J<3){$();return}let Z=E.players.filter((L)=>!L.bankrupt&&!L.isBot);if(!Z.length){$();return}let K=null;for(let L of Z){let z=_$(L.id);for(let D of z){let M=d0[D];if(M.type==="property"){let P=q8(M.group),C=P.filter((_)=>E.props[_.id].owner===Q.id).length;if(C>=1&&!N7(L.id,M.group)){let _=C===P.length-1?3:2;if(!K||_>K.priority)K={human:L,tile:M,priority:_}}}else if(M.type==="station"&&T$(Q.id)>=1){if(!K||2>K.priority)K={human:L,tile:M,priority:2}}}}if(!K){$();return}let X=!!E.props[K.tile.id].mortgaged,W=X?K.priority>=3?0.65:0.45:K.priority>=3?1.3:1.15,Y=Math.max(10,Math.round(K.tile.price*W/10)*10),U=X?AQ(K.tile):0,N=null,q=Y;if(Q.money-q-U<180){let L=_$(Q.id).find((z)=>{let D=d0[z];return D.type==="property"&&q8(D.group).filter((M)=>E.props[M.id].owner===Q.id).length===1});if(L!==void 0){let z=E.props[L].mortgaged?Math.round(d0[L].price*0.45):d0[L].price;N=L,q=Math.max(0,Math.round((Y-z)/10)*10)}}let H=N!==null&&E.props[N].mortgaged?AQ(d0[N]):0;if(Q.money-q-U<150){$();return}if(K.human.money+q<H){$();return}E.lastBotTradeTurn[Q.id]=E.turnNumber,y6={botId:Q.id,humanId:K.human.id,reqPropId:K.tile.id,offPropId:N,offCash:q,onDone:$};let F=w8[K.tile.group],G=N!==null?d0[N]:null,V=G?w8[G.group]:null;document.getElementById("bot-offer-body").innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;">
      <div class="mp-token-medallion" style="background:${Q.color};width:36px;height:36px;">${w9(Q.tokenId)}</div>
      <div>
        <div style="font-size:15px;font-weight:900;">${Q0(Q.name)} quiere negociar con ${Q0(K.human.name)}</div>
        <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Propuesta directa de intercambio</div>
      </div>
    </div>
    <div class="mp-offer-grid">
      <div class="mp-offer-box">
        <div class="mp-section-label">${Q0(Q.name)} te ofrece</div>
        ${q>0?`<div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${x0(q)}</div>`:""}
        ${G?`<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${V.bg};"></span>${Q0(G.name)}</span>`:""}
      </div>
      <div class="mp-offer-box">
        <div class="mp-section-label">A cambio de</div>
        <span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${F.bg};"></span>${Q0(K.tile.name)} (${x0(K.tile.price)})</span>
      </div>
    </div>
    <div class="mp-auction-controls">
      <button type="button" onclick="window.app.declineBotOffer()" class="mp-btn mp-btn-danger">Rechazar</button>
      <button type="button" onclick="window.app.counterBotOffer()" class="mp-btn mp-btn-ivory">Contraofertar</button>
      <button type="button" onclick="window.app.acceptBotOffer()" class="mp-btn mp-btn-green">${z6.check} Aceptar</button>
    </div>
  `,f1(),document.getElementById("bot-offer-modal").classList.remove("hidden")}function gD(){if(!y6||!E)return;let Q=y6;y6=null,document.getElementById("bot-offer-modal").classList.add("hidden");let $=WX({initiatorId:Q.botId,partnerId:Q.humanId,offMoney:Q.offCash,reqMoney:0,offProps:Q.offPropId!==null?new Set([Q.offPropId]):new Set,reqProps:new Set([Q.reqPropId]),offJail:0,reqJail:0});if(!$.ok){if(Q6("TRATO",`Oferta de trato cancelada (${Q0($.error)}).`),X6(),Q.onDone)Q.onDone();return}let J=E.players[Q.botId],Z=E.players[Q.humanId];if(J.money-=Q.offCash+$.feeForInitiator,Z.money+=Q.offCash-$.feeForPartner,E.props[Q.reqPropId].owner=J.id,Q.offPropId!==null)E.props[Q.offPropId].owner=Z.id;if(d9(),Q.offCash>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(J.id),Z0.getPlayerWorldPos(Z.id),6,2278750);if(Z0.bounceTile(Q.reqPropId,0),Q.offPropId!==null)Z0.bounceTile(Q.offPropId,0.12);if(V8("Negociación","¡TRATO ACEPTADO!",`${J.name} y ${Z.name} cierran el acuerdo`,J.color),Q6("TRATO",`<b>${Q0(Z.name)}</b> acepta el trato de <b>${Q0(J.name)}</b> por <b>${d0[Q.reqPropId].name}</b>.`),$.feeForInitiator>0)Q6("BANCA",`<b>${Q0(J.name)}</b> paga tasa del 10% (${x0($.feeForInitiator)}) por hipoteca recibida.`);if($.feeForPartner>0)Q6("BANCA",`<b>${Q0(Z.name)}</b> paga tasa del 10% (${x0($.feeForPartner)}) por hipoteca recibida.`);if(X6(),p7(J,d0[Q.reqPropId]),Q.offPropId!==null)p7(Z,d0[Q.offPropId]);if(B8(),Q.onDone)Q.onDone()}function pD(){if(!y6||!E)return;let Q=y6;if(y6=null,document.getElementById("bot-offer-modal").classList.add("hidden"),Q6("TRATO",`<b>${Q0(E.players[Q.humanId].name)}</b> rechaza la oferta de <b>${Q0(E.players[Q.botId].name)}</b>.`),Q.onDone)Q.onDone()}function mD(){if(!y6||!E)return;let Q=y6;y6=null,document.getElementById("bot-offer-modal").classList.add("hidden"),D0={partnerId:Q.botId,initiatorId:Q.humanId,lockedPartner:!0,offMoney:0,reqMoney:Q.offCash,offProps:new Set([Q.reqPropId]),reqProps:Q.offPropId!==null?new Set([Q.offPropId]):new Set,offJail:0,reqJail:0,confirmMode:!1,error:"",onCloseCallback:Q.onDone},r8(),document.getElementById("trade-modal").classList.remove("hidden")}function j$(){if(!E||E.phase==="GAME_OVER")return;let Q=(E.turnIndex+1)%E.players.length,$=0;while(E.players[Q].bankrupt&&$<E.players.length)Q=(Q+1)%E.players.length,$++;if(Q<=E.turnIndex)E.turnNumber++;E.turnIndex=Q,E.doublesCount=0,E.phase="PRE_ROLL";let J=f6();if(t6(`Turno de <b>${Q0(J.name)}</b>`),Z0.cameraMode==="auto")Z0.focusCameraOnTile(J.pos);if(X6(),B8(),J.isBot&&!J.bankrupt)t8(()=>VZ(),h8(750))}function uD(){if(!E||E.phase!=="POST_ROLL")return;if(m0||y6||E.pendingDebt)return;let Q=f6();if(!Q||Q.isBot||Q.bankrupt)return;j$()}function XX(){if(!E||E.phase==="GAME_OVER")return;let Q=f6();if(!Q||!Q.isBot||Q.bankrupt)return;let $=Q.id;t8(()=>{if(!E||E.phase!=="POST_ROLL"||f6().id!==$||Q.bankrupt)return;e1(Q),X6(),t8(()=>{if(!E||E.phase!=="POST_ROLL"||f6().id!==$||Q.bankrupt)return;j$()},h8(650))},h8(650))}function VZ(){if(!E||E.phase!=="PRE_ROLL"||m0||y6)return;let Q=f6();if(!Q||!Q.isBot||Q.bankrupt)return;let $=p6;if(Q.inJail){if(Q.jailCards>0){u1(Q),Q.inJail=!1,Q.jailTurns=0;let J=E.players.some((Z)=>!Z.bankrupt&&Z.inJail);d9(),Z0.triggerJailEscape(J),V8("IES Gonzalo Nazareno","¡JUSTIFICANTE!",`${Q.name} sale gratis de Jefatura`,Q.color),Q6("IES",`<b>${Q0(Q.name)}</b> usa justificante en el Gonzalo Nazareno.`)}else if(Q.money>=320&&Q.jailTurns>=1){if(Q.money-=50,E.freeParkingPot)E.pot+=50;Q.inJail=!1,Q.jailTurns=0;let J=E.players.some((Z)=>!Z.bankrupt&&Z.inJail);d9(),Z0.triggerJailEscape(J),V8("IES Gonzalo Nazareno","FIANZA PAGADA",`${Q.name} paga ℳ 50 y sale`,Q.color),Q6("IES",`<b>${Q0(Q.name)}</b> paga ℳ 50 y sale del Gonzalo Nazareno.`)}}lD(Q),e1(Q),xD(Q,()=>{if($!==p6||!E||E.phase!=="PRE_ROLL"||f6().id!==Q.id||Q.bankrupt)return;s1()})}function dD(Q,$,J){let Z=Q.money>=$.price+($.type==="station"?40:120);t8(()=>{if(!E||E.phase!=="ACTION"||E.props[$.id].owner!==null)return;if(Z&&Q.money>=$.price)Q.money-=$.price,E.props[$.id].owner=Q.id,u9(),Z0.celebratePurchase($.id,Q.hex),Z0.spawnMoneyTransfer(Z0.getTileWorldPos($.id),new A(0,0.5,0),5,2278750),m6($.id,`-ℳ ${$.price}`,"loss"),Q6("COMPRA",`<b>${Q0(Q.name)}</b> compra <b>${$.name}</b> por <b>${x0($.price)}</b>.`),p7(Q,$),X6(),x6(J);else if(Q6("PASAR",`<b>${Q0(Q.name)}</b> pasa de comprar ${$.name}.`),X6(),E.options&&E.options.auctions)ZX($,J);else x6(J)},h8(550))}function e1(Q){let $=!0;while($){$=!1;for(let J of d0)if(J.type==="property"&&qZ(Q.id,J.id)&&Q.money-J.houseCost>=220){Q.money-=J.houseCost,E.props[J.id].houses++,h1(),Z0.spawnShockwave(Z0.getTileWorldPos(J.id),E.props[J.id].houses===5?14427686:2278750,2.2),m6(J.id,E.props[J.id].houses===5?"¡HOTEL!":"+CASA","info"),Q6("OBRA",`<b>${Q0(Q.name)}</b> construye en <b>${J.name}</b>.`),$=!0;break}}}function lD(Q){for(let $ of T8(Q.id)){let J=E.props[$],Z=NZ(d0[$]);if(J.mortgaged&&Q.money-Z>=260){if(Q.money-=Z,J.mortgaged=!1,Z0)Z0.triggerMortgageFlip($,!1);Q6("BANCA",`<b>${Q0(Q.name)}</b> deshipoteca <b>${d0[$].name}</b>.`)}}}function cD(Q,$,J=null){let Z=e5(Q.id,!0),K=!0;while(Q.money<$&&K){K=!1;for(let X of T8(Q.id))if(FZ(Q.id,X)){let W=d0[X];if(c1(X)){let Y=0;q8(W.group).forEach((U)=>{let N=E.props[U.id].houses;if(N>0){if(Y+=N,E.props[U.id].houses=0,Z0)Z0.triggerHouseDemolish(U.id)}}),Q.money+=Y*Math.floor(W.houseCost/2)}else E.props[X].houses--,Q.money+=Math.floor(W.houseCost/2);if(K=!0,Q.money>=$)break}}if(Z<$&&J!==null)return;for(let X of T8(Q.id)){if(Q.money>=$)break;if(HZ(Q.id,X))E.props[X].mortgaged=!0,Q.money+=_9(d0[X])}}function nD(Q){if(!GZ())return;let $=e8();if(!$||!qZ($.id,Q))return;let J=d0[Q];$.money-=J.houseCost,E.props[Q].houses++,h1(),Z0.spawnShockwave(Z0.getTileWorldPos(Q),E.props[Q].houses===5?14427686:2278750,2.3),m6(Q,E.props[Q].houses===5?"¡HOTEL!":"+CASA","info"),Q6("OBRA",`<b>${Q0($.name)}</b> construye en <b>${J.name}</b> (-${x0(J.houseCost)}).`),X6(),B8()}function sD(Q){if(!c9())return;let $=e8();if(!$||!FZ($.id,Q))return;let J=d0[Q],Z=0;if(c1(Q)){let K=0;q8(J.group).forEach((X)=>{let W=E.props[X.id].houses;if(W>0){if(K+=W,E.props[X.id].houses=0,Z0)Z0.triggerHouseDemolish(X.id)}}),Z=K*Math.floor(J.houseCost/2),$.money+=Z,w1(),m6(Q,`+ℳ ${Z}`,"gain"),Q6("OBRA",`<b>${Q0($.name)}</b> liquida los edificios del grupo ${w8[J.group].name} por falta de casas en Banca (+${x0(Z)}).`)}else{if(E.props[Q].houses--,Z=Math.floor(J.houseCost/2),$.money+=Z,w1(),Z0)Z0.triggerHouseDemolish(Q);m6(Q,`+ℳ ${Z}`,"gain"),Q6("OBRA",`<b>${Q0($.name)}</b> vende una casa en <b>${J.name}</b> (+${x0(Z)}).`)}X6(),B8()}function iD(Q){if(!c9())return;let $=e8();if(!$||!HZ($.id,Q))return;E.props[Q].mortgaged=!0;let J=_9(d0[Q]);if($.money+=J,b1(),Z0)Z0.triggerMortgageFlip(Q,!0);m6(Q,`HIPOTECADA +ℳ ${J}`,"info"),Q6("BANCA",`<b>${Q0($.name)}</b> hipoteca <b>${d0[Q].name}</b> (+${x0(J)}).`),X6(),B8()}function oD(Q){if(!GZ())return;let $=e8();if(!$)return;let J=E.props[Q],Z=d0[Q];if(!Z||!J)return;let K=NZ(Z);if(J.owner!==$.id||!J.mortgaged||$.money<K)return;if($.money-=K,J.mortgaged=!1,b1(),Z0)Z0.triggerMortgageFlip(Q,!1);m6(Q,`LIBRE -ℳ ${K}`,"loss"),Q6("BANCA",`<b>${Q0($.name)}</b> deshipoteca <b>${Z.name}</b> (-${x0(K)}).`),X6(),B8()}function QY(Q){if(!E)return;let $=d0[Q];if(!$)return;let J=document.getElementById("tile-modal-content");if($.type==="property"||$.type==="station"||$.type==="utility"){let Z=E.props[$.id],K=Z.owner!==null?E.players[Z.owner]:null,X=e8(),W=!!(X&&K&&K.id===X.id&&c9()),Y="";if(W){let U=GZ(),N=U&&qZ(X.id,$.id),q=FZ(X.id,$.id),H=HZ(X.id,$.id),F=NZ($),G=U&&Z.mortgaged&&X.money>=F,V=Z.houses===4?"Hotel":"Casa";Y=`
        <div class="mp-prop-actions">
          ${$.type==="property"?`
            <button onclick="window.app.buildHouse(${$.id}); window.app.inspect(${$.id});" ${N?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${z6.plus} ${V} (ℳ ${$.houseCost})</button>
            <button onclick="window.app.sellHouse(${$.id}); window.app.inspect(${$.id});" ${q?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${z6.minus} Vender</button>
          `:""}
          ${!Z.mortgaged?`
            <button onclick="window.app.mortgage(${$.id}); window.app.inspect(${$.id});" ${H?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${_9($)})</button>
          `:`
            <button onclick="window.app.unmortgage(${$.id}); window.app.inspect(${$.id});" ${G?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${F})</button>
          `}
        </div>
      `}J.innerHTML=`
      ${o1($,Z,K)}
      <div class="mp-buy-tray">
        ${Y}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
      </div>
    `}else{let Z={go:"Plaza de la Constitución (Ayuntamiento). Cobra ℳ 200 cada vez que pases o caigas aquí.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura: sal sacando dobles, pagando ℳ 50 o con un justificante.",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos y multas.",gojail:"Te mandan directo a Jefatura del IES Gonzalo Nazareno sin cobrar la Salida.",chance:"Roba una carta de Suerte nazarena.",chest:"Roba una carta de Caja Nazarena.",tax:`Impuesto municipal de Dos Hermanas: ${x0($.amount)}.`,festivity:`¡Romería de Valme! Cobras +${x0($.bonus)} de celebración.`},K={go:z6.bank,jail:z6.jail,parking:z6.park,gojail:z6.warning,chance:z6.question,chest:z6.chest,tax:z6.bank,festivity:z6.star}[$.type]||z6.star;J.innerHTML=`
      <div class="mp-modal-shell">
        <div class="mp-modal-head">
          <h3 class="mp-modal-title">${K} <span>${Q0($.name)}</span></h3>
        </div>
        <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
          <p style="margin:0;font-size:13px;font-weight:600;line-height:1.5;color:#f1f5f9;">${Z[$.type]||""}</p>
          <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
        </div>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function $Y(){if(!c9())return;JY(),document.getElementById("props-modal").classList.remove("hidden")}function JY(){if(!E)return;let Q=e8()||f6();if(!Q)return;let $=T8(Q.id),J=document.getElementById("props-modal-body"),Z=GZ(),K=c9(),X=`
    <div class="mp-props-bar">
      <div style="display:flex;align-items:center;gap:9px;">
        <div class="mp-token-medallion" style="background:${Q.color};width:30px;height:30px;">${w9(Q.tokenId)}</div>
        <div>
          <div style="font-size:13px;font-weight:900;color:#ffffff;">${Q0(Q.name)}</div>
          <div style="font-size:11px;font-weight:700;color:rgba(226,236,245,0.74);">${$.length} escrituras en cartera</div>
        </div>
      </div>
      <div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${x0(Q.money)}</div>
    </div>
  `;if($.length===0){J.innerHTML=`
      ${X}
      <div style="padding:36px 20px;text-align:center;color:rgba(226,236,245,0.78);font-size:13px;font-weight:700;">
        Todavía no tienes escrituras. Compra calles de Dos Hermanas o estaciones nocturnas (Privé, La B3, Club Kristal) al caer en ellas.
      </div>
    `;return}let W=r5.map((Y)=>{let U=$.filter((G)=>d0[G].group===Y);if(!U.length)return"";let N=q8(Y),q=w8[Y],H=U.length===N.length&&Y!=="utility"&&Y!=="station",F=U.map((G)=>{let V=d0[G],L=E.props[G],z=Z&&qZ(Q.id,G),D=K&&FZ(Q.id,G),M=K&&HZ(Q.id,G),P=NZ(V),C=Z&&L.mortgaged&&Q.money>=P,_=L.houses===4?"Hotel":"Casa",I=V.type==="utility"?`${t5(Q.id)>=2?10:4} × dados`:x0(l1(V,7)),k=L.houses===5?`<span class="mp-hotel-chip" title="Hotel">${z6.hotel}</span>`:L.houses>0?Array(L.houses).fill(`<span class="mp-house-chip" title="Casa">${z6.house}</span>`).join(""):"";return`
        <div class="mp-prop-card ${L.mortgaged?"is-mortgaged":""}">
          <div class="mp-prop-card-top" style="background:${q.bg};color:${q.text};">
            <span class="mp-prop-card-name">${Q0(V.name)}</span>
            <span class="mp-houses-pips">${k}</span>
          </div>
          <div class="mp-prop-card-body">
            <div class="mp-prop-rent-line">
              <span>${L.mortgaged?'<span class="mp-mort-stamp">Hipotecada</span>':"Alquiler actual"}</span>
              <b>${L.mortgaged?"ℳ 0":I}</b>
            </div>
            <div class="mp-prop-actions">
              ${V.type==="property"?`
                <button onclick="window.app.buildHouse(${G}); window.app.renderProps();" ${z?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${z6.plus} ${_} (ℳ ${V.houseCost})</button>
                <button onclick="window.app.sellHouse(${G}); window.app.renderProps();" ${D?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${z6.minus} Vender</button>
              `:""}
              ${!L.mortgaged?`
                <button onclick="window.app.mortgage(${G}); window.app.renderProps();" ${M?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${_9(V)})</button>
              `:`
                <button onclick="window.app.unmortgage(${G}); window.app.renderProps();" ${C?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${P})</button>
              `}
            </div>
          </div>
        </div>
      `}).join("");return`
      <div>
        <div class="mp-prop-group-head">
          <div class="mp-prop-group-title">
            <span class="mp-prop-group-swatch" style="background:${q.bg}"></span>
            <span>${q.name} (${U.length}/${N.length})</span>
          </div>
          ${H?'<span class="mp-monopoly-tag">Monopolio completo</span>':""}
        </div>
        <div class="mp-props-grid">${F}</div>
      </div>
    `}).join("");J.innerHTML=`${X}<div class="mp-props-body mp-scroll">${W}</div>`}function _$(Q){return T8(Q).filter(($)=>{let J=d0[$];return J.type!=="property"||!q8(J.group).some((Z)=>E.props[Z.id].houses>0)})}function l9(Q){if(typeof Q==="boolean")return Q?1:0;let $=Number(Q);if(!Number.isFinite($)||$<=0)return 0;return Math.floor($)}function wQ(){if(D0&&D0.initiatorId!==void 0)return E.players[D0.initiatorId];return f6()}function WX(Q){if(!E||!Q)return{ok:!1,error:"No hay trato activo."};if(E.phase==="MOVING"||E.phase==="GAME_OVER"||m0)return{ok:!1,error:"No se puede negociar en este momento."};let $=E.players[Q.initiatorId],J=E.players[Q.partnerId];if(!$||!J||$.id===J.id||$.bankrupt||J.bankrupt)return{ok:!1,error:"Jugadores no válidos para el trato."};let{offMoney:Z,reqMoney:K}=Q;if(!Number.isFinite(Z)||!Number.isFinite(K)||Z<0||K<0||Math.floor(Z)!==Z||Math.floor(K)!==K)return{ok:!1,error:"Cantidad de efectivo no válida."};if(Z>$.money)return{ok:!1,error:`${$.name} no tiene suficiente efectivo.`};if(K>J.money)return{ok:!1,error:`${J.name} no tiene suficiente efectivo.`};q7($),q7(J);let X=l9(Q.offJail),W=l9(Q.reqJail);if(X>$.jailCards)return{ok:!1,error:`${$.name} no tiene suficientes justificantes.`};if(W>J.jailCards)return{ok:!1,error:`${J.name} no tiene suficientes justificantes.`};let Y=Q.offProps instanceof Set?Q.offProps:new Set(Q.offProps||[]),U=Q.reqProps instanceof Set?Q.reqProps:new Set(Q.reqProps||[]);for(let V of Y){let L=d0[V],z=E.props[V];if(!L||!z||z.owner!==$.id)return{ok:!1,error:"Alguna escritura ofrecida ya no pertenece al jugador."};if(L.type==="property"&&q8(L.group).some((D)=>E.props[D.id].houses>0))return{ok:!1,error:"No se pueden negociar calles en grupos con casas."};if(U.has(V))return{ok:!1,error:"Escritura duplicada en el trato."}}for(let V of U){let L=d0[V],z=E.props[V];if(!L||!z||z.owner!==J.id)return{ok:!1,error:"Alguna escritura solicitada ya no pertenece al jugador."};if(L.type==="property"&&q8(L.group).some((D)=>E.props[D.id].houses>0))return{ok:!1,error:"No se pueden negociar calles en grupos con casas."}}let N=Y.size>0||U.size>0,q=X>0||W>0,H=Z>0||K>0;if(!N&&!q&&!H)return{ok:!1,error:"Selecciona dinero o alguna escritura para negociar."};if(!N&&!q&&Z===K)return{ok:!1,error:"Un intercambio de efectivo idéntico no tiene efecto."};let F=[...U].reduce((V,L)=>V+(E.props[L].mortgaged?AQ(d0[L]):0),0),G=[...Y].reduce((V,L)=>V+(E.props[L].mortgaged?AQ(d0[L]):0),0);if($.money-Z+K<F)return{ok:!1,error:`${$.name} necesita ${x0(F)} para la tasa del 10% por hipotecas.`};if(J.money+Z-K<G)return{ok:!1,error:`${J.name} necesita ${x0(G)} para la tasa del 10% por hipotecas.`};return{ok:!0,cur:$,partner:J,offM:Z,reqM:K,offJail:X,reqJail:W,offProps:Y,reqProps:U,feeForInitiator:F,feeForPartner:G}}function ZY(Q=null){if(!E)return;let $=f6();if(!$||$.isBot||$.bankrupt||m0||y6)return;if(E.phase!=="PRE_ROLL"&&E.phase!=="POST_ROLL")return;let J=E.players.filter((K)=>!K.bankrupt&&K.id!==$.id);if(!J.length)return;let Z=J.find((K)=>K.id===Q)||J[0];KY(Z.id,$.id,!1),r8(),document.getElementById("trade-modal").classList.remove("hidden")}function aD(){document.getElementById("trade-modal").classList.add("hidden");let Q=D0&&D0.onCloseCallback;if(D0=null,Q)Q()}function KY(Q,$=void 0,J=!0){let Z=D0?D0.onCloseCallback:null,K=J&&D0?!!D0.lockedPartner:!1,X=$!==void 0?$:D0&&D0.initiatorId!==void 0?D0.initiatorId:f6().id;D0={partnerId:Q,initiatorId:X,lockedPartner:K,offMoney:0,reqMoney:0,offProps:new Set,reqProps:new Set,offJail:0,reqJail:0,confirmMode:!1,error:"",onCloseCallback:Z}}function XY(){let Q=wQ(),$=E.players[D0.partnerId],J=!!($&&$.isBot),Z=(q,H,F,G)=>{let V=q8(H);return V.length>0&&V.every((L)=>{if(G.has(L.id))return!1;return E.props[L.id].owner===q||F.has(L.id)})},K=0;for(let q of D0.offProps){let H=d0[q],F=E.props[q];if(!H||!F)continue;let G=F.mortgaged?Math.max(0,Math.round(H.price*0.45)-AQ(H)):Math.round(H.price*1.1);if(J&&!F.mortgaged&&H.type==="property"&&!N7($.id,H.group)&&Z($.id,H.group,D0.offProps,D0.reqProps))G+=Math.round(H.price*0.25);K+=G}let X=0;for(let q of D0.reqProps){let H=d0[q],F=E.props[q];if(!H||!F)continue;let G=F.mortgaged?Math.round(H.price*0.45):Math.round(H.price*1.1);if(J&&H.type==="property"){if(N7($.id,H.group))G+=Math.round(H.price*0.6);else if(!N7(Q.id,H.group)&&Z(Q.id,H.group,D0.reqProps,D0.offProps))G+=Math.round(H.price*0.4)}X+=G}let W=Math.min(l9(D0.offJail),Q?Q.jailCards:0),Y=Math.min(l9(D0.reqJail),$?$.jailCards:0),U=D0.offMoney+K+W*50,N=D0.reqMoney+X+Y*50;return{offTotal:U,reqTotal:N}}function A1(Q,$,J,Z,K,X){let W=Q==="off",Y=l9(K),U=X.length?X.map((q)=>{let H=d0[q],F=E.props[q],G=w8[H.group],V=Z.has(q);return`
          <button type="button" onclick="window.app.tradeToggleProp('${Q}', ${q})" class="mp-mini-deed ${V?"selected":""}">
            <div class="mp-mini-deed-bar" style="background:${G.bg};color:${G.text};">
              <span>${H.type==="station"?"VIP":H.type==="utility"?"SERV.":G.name.slice(0,6)}</span>
            </div>
            <div class="mp-mini-deed-check">${z6.check}</div>
            <div class="mp-mini-deed-body">
              <div class="mp-mini-deed-name">${Q0(H.name)}</div>
              <div class="mp-mini-deed-price">
                <span>${x0(H.price)}</span>
                ${F.mortgaged?'<span class="mp-mort-stamp">Hip.</span>':""}
              </div>
            </div>
          </button>
        `}).join(""):'<div style="grid-column:1/-1;padding:18px 8px;text-align:center;font-size:11.5px;font-weight:700;color:#8c9aab;">Sin escrituras negociables</div>',N=$.jailCards>0?`
    <button type="button" onclick="window.app.tradeToggleJail('${Q}')" class="mp-jail-toggle ${Y>0?"selected":""}">
      <span style="display:inline-flex;align-items:center;gap:6px;">${z6.ticket} Justificante IES (${$.jailCards})</span>
      <span>${Y>0?$.jailCards>1?`×${Y} incl.`:"Incluido":"Añadir"}</span>
    </button>
  `:"";return`
    <div class="mp-trade-side">
      <div class="mp-trade-side-head" style="background:${$.color}">
        <div>
          <div class="mp-trade-side-title">${W?"Tú ofreces":"Pides a"}</div>
          <div class="mp-trade-side-player">${Q0($.name)}</div>
        </div>
        <div class="mp-trade-side-cash">${x0($.money)}</div>
      </div>
      <div class="mp-trade-side-body">
        <div class="mp-cash-box">
          <div class="mp-cash-top">
            <span class="mp-cash-label">Efectivo</span>
            <div class="mp-cash-input-wrap">
              <span class="mp-cash-euro" style="margin-left:0;margin-right:3px;">ℳ</span>
              <input type="number" min="0" max="${$.money}" value="${J}"
                onchange="window.app.tradeSetMoney('${Q}', Number(this.value))"
                class="mp-cash-input" />
            </div>
          </div>
          <input type="range" min="0" max="${$.money}" step="10" value="${J}"
            oninput="window.app.tradeSetMoney('${Q}', Number(this.value))"
            class="mp-cash-slider" />
          <div class="mp-bills-row">
            <button type="button" onclick="window.app.tradeAddMoney('${Q}', 10)" class="mp-bill-btn mp-bill-10">+10</button>
            <button type="button" onclick="window.app.tradeAddMoney('${Q}', 50)" class="mp-bill-btn mp-bill-50">+50</button>
            <button type="button" onclick="window.app.tradeAddMoney('${Q}', 100)" class="mp-bill-btn mp-bill-100">+100</button>
            <button type="button" onclick="window.app.tradeAddMoney('${Q}', 500)" class="mp-bill-btn mp-bill-500">+500</button>
            <button type="button" onclick="window.app.tradeSetMoney('${Q}', 0)" class="mp-bill-btn mp-bill-clear">ℳ 0</button>
          </div>
        </div>
        ${N}
        <div>
          <div class="mp-section-label" style="margin-bottom:6px;">Escrituras (${Z.size} selec.)</div>
          <div class="mp-trade-deeds-grid mp-scroll">${U}</div>
        </div>
      </div>
    </div>
  `}function r8(){if(!D0||!E)return;let Q=wQ(),$=E.players.filter((L)=>!L.bankrupt&&L.id!==Q.id),J=E.players[D0.partnerId]||$[0];if(!J)return;D0.partnerId=J.id;let Z=document.getElementById("trade-modal-body"),K=l9(D0.offJail),X=l9(D0.reqJail);if(D0.confirmMode){let L=[...D0.offProps].map((D)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${w8[d0[D].group].bg};"></span>${Q0(d0[D].name)}</span>`).join(""),z=[...D0.reqProps].map((D)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${w8[d0[D].group].bg};"></span>${Q0(d0[D].name)}</span>`).join("");Z.innerHTML=`
      <div style="padding:20px 18px;display:flex;flex-direction:column;gap:14px;">
        <div style="text-align:center;">
          <div style="font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:#fde047;">Decisión de ${Q0(J.name)}</div>
          <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#ffffff;margin-top:2px;">
            ${Q0(Q.name)} te propone este intercambio
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
          <div class="mp-rules-box">
            <div class="mp-section-label">${Q0(Q.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${x0(D0.offMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${L||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${K>0?`<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ ${K} Justificante${K>1?"s":""} IES Gonzalo Nazareno</div>`:""}
          </div>
          <div class="mp-rules-box">
            <div class="mp-section-label">${Q0(J.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${x0(D0.reqMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${z||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${X>0?`<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ ${X} Justificante${X>1?"s":""} IES Gonzalo Nazareno</div>`:""}
          </div>
        </div>
      </div>
      <div class="mp-trade-footer">
        <button type="button" onclick="window.app.tradeBack()" class="mp-btn mp-btn-ivory">Modificar oferta</button>
        <div style="display:flex;gap:8px;">
          <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-danger">Rechazar</button>
          <button type="button" onclick="window.app.commitTrade()" class="mp-btn mp-btn-green">${z6.check} Aceptar trato</button>
        </div>
      </div>
    `;return}let W=_$(Q.id),Y=_$(J.id),{offTotal:U,reqTotal:N}=XY(),q=D0.offMoney>0||D0.reqMoney>0||D0.offProps.size>0||D0.reqProps.size>0||K>0||X>0,H="neutral",F="Añade efectivo o escrituras";if(q)if(J.isBot)if(N===0&&U>0)H="good",F=`${Q0(J.name)} acepta el trato`;else if(U>=N*0.95)H="good",F=`Trato justo · ${Q0(J.name)} aceptará`;else if(U>=N*0.78)H="warn",F="Un poco corto · Añade algo más";else H="bad",F=`${Q0(J.name)} lo rechazará`;else H="good",F=`Listo para enviar a ${Q0(J.name)}`;let V=(D0.lockedPartner?[J]:$).map((L)=>`
    <button type="button" ${D0.lockedPartner?"disabled":""} onclick="window.app.tradeSelectPartner(${L.id})" class="mp-partner-tab ${L.id===J.id?"active":""}">
      <div class="mp-token-medallion" style="background:${L.color}">${w9(L.tokenId)}</div>
      <div class="mp-partner-tab-info">
        <div class="mp-partner-tab-name">${Q0(L.name)}</div>
        <div class="mp-partner-tab-sub">${x0(L.money)} · ${T8(L.id).length} prop.</div>
      </div>
    </button>
  `).join("");Z.innerHTML=`
    <div class="mp-trade-partners mp-scroll">
      <span class="mp-trade-partner-label">Negociar con</span>
      ${V}
    </div>

    <div class="mp-trade-grid mp-scroll">
      ${A1("off",Q,D0.offMoney,D0.offProps,K,W)}

      <div class="mp-trade-center">
        <div class="mp-trade-arrows">${z6.trade}</div>
        <div class="mp-trade-val-card">
          <div class="mp-trade-val-row"><span>Ofreces</span><b>${x0(U)}</b></div>
          <div class="mp-trade-val-row"><span>Pides</span><b>${x0(N)}</b></div>
          <div class="mp-trade-mood ${H}">${F}</div>
        </div>
      </div>

      ${A1("req",J,D0.reqMoney,D0.reqProps,X,Y)}
    </div>

    <div class="mp-trade-footer">
      <div class="mp-trade-error">${Q0(D0.error||"")}</div>
      <div style="display:flex;gap:8px;margin-left:auto;">
        <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-ivory">Cancelar</button>
        <button type="button" onclick="window.app.proposeTrade()" ${q?"":"disabled"} class="mp-btn mp-btn-green">${z6.trade} Proponer trato</button>
      </div>
    </div>
  `}function rD(){if(!D0)return;let Q=WX(D0);if(!Q.ok){D0.error=Q.error,r8();return}let{partner:$,offM:J,reqM:Z,feeForPartner:K}=Q,{offTotal:X,reqTotal:W}=XY();if($.isBot){if(Z>J&&$.money+J-Z-K<120){D0.error=`${$.name} rechaza el trato: necesita conservar liquidez.`,r8();return}if(X<W*0.95){D0.error=`${$.name} rechaza el trato: considera que pierde valor.`,r8();return}WY()}else D0.error="",D0.confirmMode=!0,r8()}function WY(){if(!D0)return;let Q=WX(D0);if(!Q.ok){D0.error=Q.error,D0.confirmMode=!1,r8();return}let{cur:$,partner:J,offM:Z,reqM:K,offJail:X,reqJail:W,offProps:Y,reqProps:U,feeForInitiator:N,feeForPartner:q}=Q;$.money=$.money-Z+K-N,J.money=J.money+Z-K-q;let H=[...Y,...U],F=[...Y],G=[...U];F.forEach((z)=>{E.props[z].owner=J.id}),G.forEach((z)=>{E.props[z].owner=$.id});for(let z=0;z<X;z++){$.jailCards--,J.jailCards++;let D=$.jailCardDecks.pop()||"chance";J.jailCardDecks.push(D)}for(let z=0;z<W;z++){J.jailCards--,$.jailCards++;let D=J.jailCardDecks.pop()||"chance";$.jailCardDecks.push(D)}if(d9(),Z>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos($.id),Z0.getPlayerWorldPos(J.id),7,2278750);if(K>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(J.id),Z0.getPlayerWorldPos($.id),7,2278750);if(H.forEach((z,D)=>Z0.bounceTile(z,D*0.1)),V8("Negociación","¡TRATO CERRADO!",`${$.name} y ${J.name} sellan el acuerdo`,$.color),Q6("TRATO",`Acuerdo cerrado entre <b>${Q0($.name)}</b> y <b>${Q0(J.name)}</b>.`),N>0)Q6("BANCA",`<b>${Q0($.name)}</b> paga tasa del 10% (${x0(N)}) por hipotecas recibidas.`);if(q>0)Q6("BANCA",`<b>${Q0(J.name)}</b> paga tasa del 10% (${x0(q)}) por hipotecas recibidas.`);t6(`Trato cerrado entre <b>${Q0($.name)}</b> y <b>${Q0(J.name)}</b>`);let V=D0.onCloseCallback;document.getElementById("trade-modal").classList.add("hidden"),D0=null,X6();let L=new Set;if(F.forEach((z)=>{let D=d0[z],M=`${J.id}:${D.group}`;if(D.type==="property"&&!L.has(M))L.add(M),p7(J,D)}),G.forEach((z)=>{let D=d0[z],M=`${$.id}:${D.group}`;if(D.type==="property"&&!L.has(M))L.add(M),p7($,D)}),B8(),V)V()}function B8(){if(!E||!E.options||!E.options.autosave)return;if(E.phase==="GAME_OVER"||E.phase==="MOVING"||E.phase==="DEBT")return;try{let Q={version:1,savedAt:Date.now(),theme:g1,state:{...E,pendingDebt:null}};localStorage.setItem(a5,JSON.stringify(Q))}catch(Q){}}function tD(Q){if(!Q||typeof Q!=="object")return!1;if(!Array.isArray(Q.players)||Q.players.length<2||Q.players.length>4)return!1;if(!Number.isInteger(Q.turnIndex)||Q.turnIndex<0||Q.turnIndex>=Q.players.length)return!1;if(Q.phase==="GAME_OVER")return!1;if(!Q.props||typeof Q.props!=="object")return!1;let $=0;for(let J=0;J<Q.players.length;J++){let Z=Q.players[J];if(!Z||typeof Z!=="object")return!1;if(typeof Z.name!=="string")return!1;if(!Number.isFinite(Z.money)||Z.money<0)return!1;if(!Number.isInteger(Z.pos)||Z.pos<0||Z.pos>39)return!1;let K=Z.jailTurns??0,X=Z.jailCards??0;if(!Number.isInteger(K)||K<0||K>3)return!1;if(!Number.isInteger(X)||X<0)return!1;if(!Z.bankrupt)$++}if($<2)return!1;for(let J of d0){if(J.type!=="property"&&J.type!=="station"&&J.type!=="utility")continue;let Z=Q.props[J.id];if(!Z||typeof Z!=="object")return!1;if(Z.owner!==null){if(!Number.isInteger(Z.owner)||Z.owner<0||Z.owner>=Q.players.length)return!1;if(Q.players[Z.owner].bankrupt)return!1}if(!Number.isInteger(Z.houses)||Z.houses<0||Z.houses>5)return!1;if(J.type!=="property"&&Z.houses!==0)return!1;if(typeof Z.mortgaged!=="boolean")return!1;if(Z.mortgaged&&Z.houses>0)return!1;if(Z.owner===null&&(Z.houses>0||Z.mortgaged))return!1}return!0}function UY(){try{let Q=localStorage.getItem(a5);if(!Q)return null;let $=JSON.parse(Q);if(!$||!tD($.state))return i5(),null;return $}catch(Q){return i5(),null}}function i5(){try{localStorage.removeItem(a5)}catch(Q){}}function eD(){let Q=UY();if(!Q)return;if(p1(),E=Q.state,E.pendingDebt=null,E.phase==="MOVING"||E.phase==="ACTION"||E.phase==="DEBT"||E.phase!=="PRE_ROLL"&&E.phase!=="POST_ROLL")E.phase="POST_ROLL";if(!Array.isArray(E.dice)||E.dice.length!==2||!Number.isInteger(E.dice[0])||E.dice[0]<1||E.dice[0]>6||!Number.isInteger(E.dice[1])||E.dice[1]<1||E.dice[1]>6)E.dice=[5,2];if(!Array.isArray(E.log))E.log=[];if(!Number.isFinite(E.pot)||E.pot<0)E.pot=0;if(!Number.isInteger(E.turnNumber)||E.turnNumber<1)E.turnNumber=1;if(!Number.isInteger(E.doublesCount)||E.doublesCount<0||E.doublesCount>2)E.doublesCount=0;if(!Array.isArray(E.chanceDeck))E.chanceDeck=_Q([...R$]);if(!Array.isArray(E.chestDeck))E.chestDeck=_Q([...B$]);if(!E.options)E.options={freeParkingPot:!!E.freeParkingPot,auctions:!1,botTrades:!1,autosave:!0,fastBots:!1,music:!1};if(!E.lastBotTradeTurn)E.lastBotTradeTurn={};if(E.players.forEach((J,Z)=>{J.id=Z,q7(J)}),E.players[E.turnIndex].bankrupt){let J=(E.turnIndex+1)%E.players.length,Z=0;while(E.players[J].bankrupt&&Z<E.players.length)J=(J+1)%E.players.length,Z++;E.turnIndex=J,E.phase="PRE_ROLL"}if(f8=!!E.options.music,f8)o5();else YZ();if(Q.theme)YY(Q.theme,!1);if(Z0&&typeof Z0.setDieImmediate==="function")Z0.setDieImmediate(0,E.dice[0]),Z0.setDieImmediate(1,E.dice[1]);QX(),E.players.forEach((J)=>{I$[J.id]=J.money}),F7();let $=f6();if(t6(`Partida recuperada · Turno de <b>${Q0($.name)}</b>`),X6(),zZ("auto"),$.isBot&&!$.bankrupt)if(E.phase==="PRE_ROLL")t8(()=>VZ(),h8(750));else XX()}function g7(){[2,3,4].forEach((X)=>{let W=document.getElementById(`cnt-${X}`);if(W)W.classList.toggle("active",A8.count===X)}),[1000,1500,2000].forEach((X)=>{let W=document.getElementById(`money-${X}`);if(W)W.classList.toggle("active",A8.startMoney===X)});let Q=document.getElementById("setup-close-btn");if(Q)Q.classList.toggle("hidden",!E);let $=UY(),J=document.getElementById("btn-continue-save"),Z=document.getElementById("btn-continue-label");if(J){if(J.classList.toggle("hidden",!$),$&&Z){let X=$.state.players[$.state.turnIndex];Z.textContent=`Continuar partida (Ronda ${$.state.turnNumber} · ${X?X.name:""})`}}let K=document.getElementById("setup-players");K.innerHTML="";for(let X=0;X<A8.count;X++){let W=A8.players[X],Y=p9[W.colorIdx!==void 0?W.colorIdx:X%p9.length]||p9[0],U=document.createElement("div");U.className="mp-lobby-slot",U.style.borderColor=Y.color;let N=Y9[W.tokenIdx]||Y9[0],q=Y9.map((F,G)=>`
      <button type="button" onclick="window.app.setToken(${X}, ${G})"
        class="mp-token-opt ${W.tokenIdx===G?"active":""}"
        style="background:${Y.color}" title="${Q0(F.label)}" aria-label="${Q0(F.label)}">
        ${w9(F.id)}
      </button>
    `).join(""),H=p9.map((F,G)=>`
      <button type="button" onclick="window.app.setColor(${X}, ${G})"
        class="mp-color-swatch ${W.colorIdx===G?"active":""}"
        style="background:${F.color}" title="${Q0(F.label)}" aria-label="${Q0(F.label)}"></button>
    `).join("");U.innerHTML=`
      <div class="mp-lobby-slot-top">
        <input type="text" value="${Q0(W.name)}" oninput="window.app.setName(${X}, this.value)"
          placeholder="Jugador ${X+1}" class="mp-lobby-name" />
        <button type="button" onclick="window.app.toggleBot(${X})" class="mp-role-pill ${W.isBot?"":"human"}">
          ${W.isBot?"CPU":"Humano"}
        </button>
      </div>
      <div class="mp-token-head">
        <span class="mp-token-head-k">Peón</span>
        <span class="mp-token-head-v">${Q0(N.label)}</span>
      </div>
      <div class="mp-token-picker">${q}</div>
      <div class="mp-color-picker">
        <span class="mp-color-label">Color</span>
        <div class="mp-color-dots">${H}</div>
      </div>
    `,K.appendChild(U)}}function Qz(){if(E&&E.options){let Q=($,J)=>{let Z=document.getElementById($);if(Z)Z.checked=!!J};Q("opt-free-parking",E.options.freeParkingPot),Q("opt-auctions",E.options.auctions),Q("opt-bot-trades",E.options.botTrades),Q("opt-autosave",E.options.autosave),Q("opt-fast-bots",E.options.fastBots),Q("opt-music",f8)}g7(),document.getElementById("setup-modal").classList.remove("hidden")}function $z(){let Q={freeParkingPot:!!document.getElementById("opt-free-parking")?.checked,auctions:!!document.getElementById("opt-auctions")?.checked,botTrades:!!document.getElementById("opt-bot-trades")?.checked,autosave:!!document.getElementById("opt-autosave")?.checked,fastBots:!!document.getElementById("opt-fast-bots")?.checked,music:!!document.getElementById("opt-music")?.checked};if(p1(),E=RD(A8.players.slice(0,A8.count),A8.startMoney,Q),f8=Q.music,f8)o5();else YZ();Q6("INICIO","Arranca <b>Monopoly Dos Hermanas 3D</b>. Estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),QX(),E.players.forEach((J)=>{I$[J.id]=J.money}),F7();let $=f6();if(t6(`Turno de <b>${Q0($.name)}</b> — Arrastra para rotar el tablero 3D`),X6(),zZ("auto"),B8(),$.isBot)t8(()=>VZ(),h8(800))}var T1={day:{label:"Tarde",dot:"#38bdf8"},sunset:{label:"Atardecer",dot:"#fb923c"},night:{label:"Noche",dot:"#1e3a8a"},galaxy:{label:"Galaxia",dot:"#7c3aed"}};function YY(Q,$=!0){g1=Q,Z0.setTheme(Q);let J=T1[Q]||T1.day,Z=document.getElementById("theme-btn-label"),K=document.getElementById("theme-dot");if(Z)Z.textContent=J.label;if(K)K.style.background=J.dot;if(["day","sunset","night","galaxy"].forEach((X)=>{let W=X===Q,Y=document.getElementById(`th-${X}`);if(Y)Y.classList.toggle("active",W);let U=document.getElementById(`setup-th-${X}`);if(U)U.classList.toggle("active",W)}),DZ(),$)B8()}function DZ(){let Q=document.getElementById("theme-popover"),$=document.getElementById("menu-popover");if(Q)Q.classList.add("hidden");if($)$.classList.add("hidden")}function Jz(){let Q=document.getElementById("theme-popover"),$=document.getElementById("menu-popover");if($)$.classList.add("hidden");if(Q)Q.classList.toggle("hidden")}function Zz(){let Q=document.getElementById("menu-popover"),$=document.getElementById("theme-popover");if($)$.classList.add("hidden");if(Q)Q.classList.toggle("hidden");F7()}var S1={auto:"Auto",overview:"Tablero",street:"Calle"},l5=["auto","overview","street"];function zZ(Q){WZ=S1[Q]?Q:"auto";let $=E?f6().pos:0;if(Z0)Z0.setCameraPreset(WZ,$);let J=document.getElementById("cam-btn-label");if(J)J.textContent=S1[WZ]}function Kz(){let Q=(l5.indexOf(WZ)+1)%l5.length;zZ(l5[Q])}function NY(Q){let $=Q!=="log",J=document.getElementById("ov-pane-players"),Z=document.getElementById("ov-pane-log"),K=document.getElementById("ov-tab-players"),X=document.getElementById("ov-tab-log");if(J)J.classList.toggle("hidden",!$);if(Z)Z.classList.toggle("hidden",$);if(K)K.classList.toggle("active",$);if(X)X.classList.toggle("active",!$)}function qY(Q){if(w$=typeof Q==="boolean"?Q:!w$,w$)NY("players");document.getElementById("mobile-drawer").classList.toggle("hidden",!w$)}function Xz(){XZ=!XZ,document.getElementById("history-drawer").classList.toggle("hidden",!XZ)}var FY="monopoly_dh_quality_v1",c5=["eco","normal","high"],Wz={eco:"Eco",normal:"Normal",high:"Alto"};function F7(){let Q=document.getElementById("menu-quality-badge");if(Q&&Z0){let W=Z0.quality||"normal";Q.textContent=Wz[W]||"Normal",Q.classList.add("on"),Q.dataset.tier=W}let $=document.getElementById("menu-sound-ico"),J=document.getElementById("menu-sound-badge");if($)$.innerHTML=IQ?z6.soundOn:z6.soundOff;if(J)J.textContent=IQ?"ON":"OFF",J.classList.toggle("on",IQ);let Z=document.getElementById("menu-music-badge");if(Z)Z.textContent=f8?"ON":"OFF",Z.classList.toggle("on",f8);let K=!!(E&&E.options&&E.options.fastBots),X=document.getElementById("menu-fastbots-badge");if(X)X.textContent=K?"x2":"x1",X.classList.toggle("on",K)}function Uz(){if(!Z0)return;let Q=(c5.indexOf(Z0.quality)+1)%c5.length,$=c5[Q];Z0.setQuality($);try{localStorage.setItem(FY,$)}catch(J){}F7()}function Yz(){if(f8=!f8,E&&E.options)E.options.music=f8;if(f8)o5();else YZ();F7(),B8()}function Nz(){if(!E||!E.options)return;E.options.fastBots=!E.options.fastBots,F7(),B8()}document.addEventListener("click",(Q)=>{if(!Q.target.closest(".mp-theme-wrap"))DZ()});window.app={roll:n1,endTurn:uD,payJailFine:vD,useJailCard:yD,retryPayDebt:SD,bankruptcy:jD,openProps:$Y,renderProps:JY,openTrade:ZY,closeTrade:aD,tradeSelectPartner:(Q)=>{if(!D0||D0.lockedPartner||!E)return;let $=E.players[Q];if(!$||$.bankrupt||$.id===wQ().id)return;KY(Q),r8()},tradeSetMoney:(Q,$)=>{if(!D0||!E)return;let J=Q==="off"?wQ():E.players[D0.partnerId];if(!J)return;let Z=Number($),K=Number.isFinite(Z)?Math.max(0,Math.min(J.money,Math.round(Z))):0;if(Q==="off")D0.offMoney=K;else D0.reqMoney=K;D0.error="",r8()},tradeAddMoney:(Q,$)=>{if(!D0)return;let J=Q==="off"?D0.offMoney:D0.reqMoney;window.app.tradeSetMoney(Q,J+$)},tradeToggleProp:(Q,$)=>{if(!D0||!E)return;let J=Q==="off"?D0.offProps:D0.reqProps;if(J.has($))J.delete($);else{let Z=Q==="off"?wQ():E.players[D0.partnerId];if(!Z||!_$(Z.id).includes($))return;J.add($)}D0.error="",r8()},tradeToggleJail:(Q)=>{if(!D0||!E)return;let $=Q==="off"?wQ():E.players[D0.partnerId],J=$?Math.max(0,$.jailCards):0;if(J===0)return;if(Q==="off")D0.offJail=(l9(D0.offJail)+1)%(J+1);else D0.reqJail=(l9(D0.reqJail)+1)%(J+1);D0.error="",r8()},tradeBack:()=>{if(D0)D0.confirmMode=!1,r8()},proposeTrade:rD,commitTrade:WY,auctionBid:r1,auctionFold:bD,auctionSelectHuman:(Q)=>{if(m0)m0.selectedHumanId=Q,S$()},acceptBotOffer:gD,declineBotOffer:pD,counterBotOffer:mD,inspect:QY,buildHouse:nD,sellHouse:sD,mortgage:iD,unmortgage:oD,openSetup:Qz,setCount:(Q)=>{A8.count=Q,g7()},setStartMoney:(Q)=>{A8.startMoney=Q,g7()},setToken:(Q,$)=>{A8.players[Q].tokenIdx=$,g7()},setColor:(Q,$)=>{A8.players[Q].colorIdx=$,g7()},setName:(Q,$)=>{A8.players[Q].name=$},toggleBot:(Q)=>{A8.players[Q].isBot=!A8.players[Q].isBot,g7()},startNewGame:$z,continueSavedGame:eD,setTheme:YY,toggleThemeMenu:Jz,toggleMainMenu:Zz,closeMenus:DZ,setCam:zZ,cycleCam:Kz,cycleQuality:Uz,toggleDrawer:qY,setOverviewTab:NY,toggleHistory:Xz,toggleMusic:Yz,toggleFastBots:Nz,toggleSound:()=>{IQ=!IQ,F7()}};var HY=null;try{HY=localStorage.getItem(FY)}catch(Q){}Z0=new m5(document.getElementById("canvas-root"),(Q)=>QY(Q),HY);F7();g7();
