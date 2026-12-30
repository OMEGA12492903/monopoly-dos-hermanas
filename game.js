var GF=Object.create;var{getPrototypeOf:VF,defineProperty:jK,getOwnPropertyNames:zF}=Object;var EF=Object.prototype.hasOwnProperty;var _Y=(Q,$,Z)=>{Z=Q!=null?GF(VF(Q)):{};let J=$||!Q||!Q.__esModule?jK(Z,"default",{value:Q,enumerable:!0}):Z;for(let K of zF(Q))if(!EF.call(J,K))jK(J,K,{get:()=>Q[K],enumerable:!0});return J};var LF=(Q,$)=>()=>($||Q(($={exports:{}}).exports,$),$.exports);var BZ=(Q,$)=>{for(var Z in $)jK(Q,Z,{get:$[Z],enumerable:!0,configurable:!0,set:(J)=>$[Z]=()=>J})};var w1=LF((JO,j1)=>{var H0={};H0.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};H0.localCName=H0.generateIdentifier();H0.splitLines=function(Q){return Q.trim().split(`
`).map(($)=>$.trim())};H0.splitSections=function(Q){return Q.split(`
m=`).map((Z,J)=>(J>0?"m="+Z:Z).trim()+`\r
`)};H0.getDescription=function(Q){let $=H0.splitSections(Q);return $&&$[0]};H0.getMediaSections=function(Q){let $=H0.splitSections(Q);return $.shift(),$};H0.matchPrefix=function(Q,$){return H0.splitLines(Q).filter((Z)=>Z.indexOf($)===0)};H0.parseCandidate=function(Q){let $;if(Q.indexOf("a=candidate:")===0)$=Q.substring(12).split(" ");else $=Q.substring(10).split(" ");let Z={foundation:$[0],component:{1:"rtp",2:"rtcp"}[$[1]]||$[1],protocol:$[2].toLowerCase(),priority:parseInt($[3],10),ip:$[4],address:$[4],port:parseInt($[5],10),type:$[7]};for(let J=8;J<$.length;J+=2)switch($[J]){case"raddr":Z.relatedAddress=$[J+1];break;case"rport":Z.relatedPort=parseInt($[J+1],10);break;case"tcptype":Z.tcpType=$[J+1];break;case"ufrag":Z.ufrag=$[J+1],Z.usernameFragment=$[J+1];break;default:if(Z[$[J]]===void 0)Z[$[J]]=$[J+1];break}return Z};H0.writeCandidate=function(Q){let $=[];$.push(Q.foundation);let Z=Q.component;if(Z==="rtp")$.push(1);else if(Z==="rtcp")$.push(2);else $.push(Z);$.push(Q.protocol.toUpperCase()),$.push(Q.priority),$.push(Q.address||Q.ip),$.push(Q.port);let J=Q.type;if($.push("typ"),$.push(J),J!=="host"&&Q.relatedAddress&&Q.relatedPort!==void 0)$.push("raddr"),$.push(Q.relatedAddress),$.push("rport"),$.push(Q.relatedPort);if(Q.tcpType&&Q.protocol.toLowerCase()==="tcp")$.push("tcptype"),$.push(Q.tcpType);if(Q.usernameFragment||Q.ufrag)$.push("ufrag"),$.push(Q.usernameFragment||Q.ufrag);return"candidate:"+$.join(" ")};H0.parseIceOptions=function(Q){return Q.substring(14).split(" ")};H0.parseRtpMap=function(Q){let $=Q.substring(9).split(" "),Z={payloadType:parseInt($.shift(),10)};return $=$[0].split("/"),Z.name=$[0],Z.clockRate=parseInt($[1],10),Z.channels=$.length===3?parseInt($[2],10):1,Z.numChannels=Z.channels,Z};H0.writeRtpMap=function(Q){let $=Q.payloadType;if(Q.preferredPayloadType!==void 0)$=Q.preferredPayloadType;let Z=Q.channels||Q.numChannels||1;return"a=rtpmap:"+$+" "+Q.name+"/"+Q.clockRate+(Z!==1?"/"+Z:"")+`\r
`};H0.parseExtmap=function(Q){let $=Q.substring(9).split(" ");return{id:parseInt($[0],10),direction:$[0].indexOf("/")>0?$[0].split("/")[1]:"sendrecv",uri:$[1],attributes:$.slice(2).join(" ")}};H0.writeExtmap=function(Q){return"a=extmap:"+(Q.id||Q.preferredId)+(Q.direction&&Q.direction!=="sendrecv"?"/"+Q.direction:"")+" "+Q.uri+(Q.attributes?" "+Q.attributes:"")+`\r
`};H0.parseFmtp=function(Q){let $={},Z=Q.substring(Q.indexOf(" ")+1).split(";");for(let J=0;J<Z.length;J++){let[K,...X]=Z[J].trim().split("=");$[K.trim()]=X.length?X.join("="):void 0}return $};H0.writeFmtp=function(Q){let $="",Z=Q.payloadType;if(Q.preferredPayloadType!==void 0)Z=Q.preferredPayloadType;if(Q.parameters&&Object.keys(Q.parameters).length){let J=[];Object.keys(Q.parameters).forEach((K)=>{if(Q.parameters[K]!==void 0)J.push(K+"="+Q.parameters[K]);else J.push(K)}),$+="a=fmtp:"+Z+" "+J.join(";")+`\r
`}return $};H0.parseRtcpFb=function(Q){let $=Q.substring(Q.indexOf(" ")+1).split(" ");return{type:$.shift(),parameter:$.join(" ")}};H0.writeRtcpFb=function(Q){let $="",Z=Q.payloadType;if(Q.preferredPayloadType!==void 0)Z=Q.preferredPayloadType;if(Q.rtcpFeedback&&Q.rtcpFeedback.length)Q.rtcpFeedback.forEach((J)=>{$+="a=rtcp-fb:"+Z+" "+J.type+(J.parameter&&J.parameter.length?" "+J.parameter:"")+`\r
`});return $};H0.parseSsrcMedia=function(Q){let $=Q.indexOf(" "),Z={ssrc:parseInt(Q.substring(7,$),10)},J=Q.indexOf(":",$);if(J>-1)Z.attribute=Q.substring($+1,J),Z.value=Q.substring(J+1);else Z.attribute=Q.substring($+1);return Z};H0.parseSsrcGroup=function(Q){let $=Q.substring(13).split(" ");return{semantics:$.shift(),ssrcs:$.map((Z)=>parseInt(Z,10))}};H0.getMid=function(Q){let $=H0.matchPrefix(Q,"a=mid:")[0];if($)return $.substring(6)};H0.parseFingerprint=function(Q){let $=Q.substring(14).split(" ");return{algorithm:$[0].toLowerCase(),value:$[1].toUpperCase()}};H0.getDtlsParameters=function(Q,$){return{role:"auto",fingerprints:H0.matchPrefix(Q+$,"a=fingerprint:").map(H0.parseFingerprint)}};H0.writeDtlsParameters=function(Q,$){let Z="a=setup:"+$+`\r
`;return Q.fingerprints.forEach((J)=>{Z+="a=fingerprint:"+J.algorithm+" "+J.value+`\r
`}),Z};H0.parseCryptoLine=function(Q){let $=Q.substring(9).split(" ");return{tag:parseInt($[0],10),cryptoSuite:$[1],keyParams:$[2],sessionParams:$.slice(3)}};H0.writeCryptoLine=function(Q){return"a=crypto:"+Q.tag+" "+Q.cryptoSuite+" "+(typeof Q.keyParams==="object"?H0.writeCryptoKeyParams(Q.keyParams):Q.keyParams)+(Q.sessionParams?" "+Q.sessionParams.join(" "):"")+`\r
`};H0.parseCryptoKeyParams=function(Q){if(Q.indexOf("inline:")!==0)return null;let $=Q.substring(7).split("|");return{keyMethod:"inline",keySalt:$[0],lifeTime:$[1],mkiValue:$[2]?$[2].split(":")[0]:void 0,mkiLength:$[2]?$[2].split(":")[1]:void 0}};H0.writeCryptoKeyParams=function(Q){return Q.keyMethod+":"+Q.keySalt+(Q.lifeTime?"|"+Q.lifeTime:"")+(Q.mkiValue&&Q.mkiLength?"|"+Q.mkiValue+":"+Q.mkiLength:"")};H0.getCryptoParameters=function(Q,$){return H0.matchPrefix(Q+$,"a=crypto:").map(H0.parseCryptoLine)};H0.getIceParameters=function(Q,$){let Z=H0.matchPrefix(Q+$,"a=ice-ufrag:")[0],J=H0.matchPrefix(Q+$,"a=ice-pwd:")[0];if(!(Z&&J))return null;return{usernameFragment:Z.substring(12),password:J.substring(10)}};H0.writeIceParameters=function(Q){let $="a=ice-ufrag:"+Q.usernameFragment+`\r
a=ice-pwd:`+Q.password+`\r
`;if(Q.iceLite)$+=`a=ice-lite\r
`;return $};H0.parseRtpParameters=function(Q){let $={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},J=H0.splitLines(Q)[0].split(" ");$.profile=J[2];for(let X=3;X<J.length;X++){let Y=J[X],W=H0.matchPrefix(Q,"a=rtpmap:"+Y+" ")[0];if(W){let U=H0.parseRtpMap(W),q=H0.matchPrefix(Q,"a=fmtp:"+Y+" ");switch(U.parameters=q.length?H0.parseFmtp(q[0]):{},U.rtcpFeedback=H0.matchPrefix(Q,"a=rtcp-fb:"+Y+" ").map(H0.parseRtcpFb),$.codecs.push(U),U.name.toUpperCase()){case"RED":case"ULPFEC":$.fecMechanisms.push(U.name.toUpperCase());break;default:break}}}H0.matchPrefix(Q,"a=extmap:").forEach((X)=>{$.headerExtensions.push(H0.parseExtmap(X))});let K=H0.matchPrefix(Q,"a=rtcp-fb:* ").map(H0.parseRtcpFb);return $.codecs.forEach((X)=>{K.forEach((Y)=>{if(!X.rtcpFeedback.find((U)=>{return U.type===Y.type&&U.parameter===Y.parameter}))X.rtcpFeedback.push(Y)})}),$};H0.writeRtpDescription=function(Q,$){let Z="";Z+="m="+Q+" ",Z+=$.codecs.length>0?"9":"0",Z+=" "+($.profile||"UDP/TLS/RTP/SAVPF")+" ",Z+=$.codecs.map((K)=>{if(K.preferredPayloadType!==void 0)return K.preferredPayloadType;return K.payloadType}).join(" ")+`\r
`,Z+=`c=IN IP4 0.0.0.0\r
`,Z+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,$.codecs.forEach((K)=>{Z+=H0.writeRtpMap(K),Z+=H0.writeFmtp(K),Z+=H0.writeRtcpFb(K)});let J=0;if($.codecs.forEach((K)=>{if(K.maxptime>J)J=K.maxptime}),J>0)Z+="a=maxptime:"+J+`\r
`;if($.headerExtensions)$.headerExtensions.forEach((K)=>{Z+=H0.writeExtmap(K)});return Z};H0.parseRtpEncodingParameters=function(Q){let $=[],Z=H0.parseRtpParameters(Q),J=Z.fecMechanisms.indexOf("RED")!==-1,K=Z.fecMechanisms.indexOf("ULPFEC")!==-1,X=H0.matchPrefix(Q,"a=ssrc:").map((N)=>H0.parseSsrcMedia(N)).filter((N)=>N.attribute==="cname"),Y=X.length>0&&X[0].ssrc,W,U=H0.matchPrefix(Q,"a=ssrc-group:FID").map((N)=>{return N.substring(17).split(" ").map((H)=>parseInt(H,10))});if(U.length>0&&U[0].length>1&&U[0][0]===Y)W=U[0][1];if(Z.codecs.forEach((N)=>{if(N.name.toUpperCase()==="RTX"&&N.parameters.apt){let F={ssrc:Y,codecPayloadType:parseInt(N.parameters.apt,10)};if(Y&&W)F.rtx={ssrc:W};if($.push(F),J)F=JSON.parse(JSON.stringify(F)),F.fec={ssrc:Y,mechanism:K?"red+ulpfec":"red"},$.push(F)}}),$.length===0&&Y)$.push({ssrc:Y});let q=H0.matchPrefix(Q,"b=");if(q.length){if(q[0].indexOf("b=TIAS:")===0)q=parseInt(q[0].substring(7),10);else if(q[0].indexOf("b=AS:")===0)q=parseInt(q[0].substring(5),10)*1000*0.95-16000;else q=void 0;$.forEach((N)=>{N.maxBitrate=q})}return $};H0.parseRtcpParameters=function(Q){let $={},Z=H0.matchPrefix(Q,"a=ssrc:").map((X)=>H0.parseSsrcMedia(X)).filter((X)=>X.attribute==="cname")[0];if(Z)$.cname=Z.value,$.ssrc=Z.ssrc;let J=H0.matchPrefix(Q,"a=rtcp-rsize");$.reducedSize=J.length>0,$.compound=J.length===0;let K=H0.matchPrefix(Q,"a=rtcp-mux");return $.mux=K.length>0,$};H0.writeRtcpParameters=function(Q){let $="";if(Q.reducedSize)$+=`a=rtcp-rsize\r
`;if(Q.mux)$+=`a=rtcp-mux\r
`;if(Q.ssrc!==void 0&&Q.cname)$+="a=ssrc:"+Q.ssrc+" cname:"+Q.cname+`\r
`;return $};H0.parseMsid=function(Q){let $,Z=H0.matchPrefix(Q,"a=msid:");if(Z.length===1)return $=Z[0].substring(7).split(" "),{stream:$[0],track:$[1]};let J=H0.matchPrefix(Q,"a=ssrc:").map((K)=>H0.parseSsrcMedia(K)).filter((K)=>K.attribute==="msid");if(J.length>0)return $=J[0].value.split(" "),{stream:$[0],track:$[1]}};H0.parseSctpDescription=function(Q){let $=H0.parseMLine(Q),Z=H0.matchPrefix(Q,"a=max-message-size:"),J;if(Z.length>0)J=parseInt(Z[0].substring(19),10);if(isNaN(J))J=65536;let K=H0.matchPrefix(Q,"a=sctp-port:");if(K.length>0)return{port:parseInt(K[0].substring(12),10),protocol:$.fmt,maxMessageSize:J};let X=H0.matchPrefix(Q,"a=sctpmap:");if(X.length>0){let Y=X[0].substring(10).split(" ");return{port:parseInt(Y[0],10),protocol:Y[1],maxMessageSize:J}}};H0.writeSctpDescription=function(Q,$){let Z=[];if(Q.protocol!=="DTLS/SCTP")Z=["m="+Q.kind+" 9 "+Q.protocol+" "+$.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+$.port+`\r
`];else Z=["m="+Q.kind+" 9 "+Q.protocol+" "+$.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+$.port+" "+$.protocol+` 65535\r
`];if($.maxMessageSize!==void 0)Z.push("a=max-message-size:"+$.maxMessageSize+`\r
`);return Z.join("")};H0.generateSessionId=function(){return Math.random().toString().substr(2,22)};H0.writeSessionBoilerplate=function(Q,$,Z){let J,K=$!==void 0?$:2;if(Q)J=Q;else J=H0.generateSessionId();return`v=0\r
o=`+(Z||"thisisadapterortc")+" "+J+" "+K+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};H0.getDirection=function(Q,$){let Z=H0.splitLines(Q);for(let J=0;J<Z.length;J++)switch(Z[J]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return Z[J].substring(2);default:}if($)return H0.getDirection($);return"sendrecv"};H0.getKind=function(Q){return H0.splitLines(Q)[0].split(" ")[0].substring(2)};H0.isRejected=function(Q){return Q.split(" ",2)[1]==="0"};H0.parseMLine=function(Q){let Z=H0.splitLines(Q)[0].substring(2).split(" ");return{kind:Z[0],port:parseInt(Z[1],10),protocol:Z[2],fmt:Z.slice(3).join(" ")}};H0.parseOLine=function(Q){let Z=H0.matchPrefix(Q,"o=")[0].substring(2).split(" ");return{username:Z[0],sessionId:Z[1],sessionVersion:parseInt(Z[2],10),netType:Z[3],addressType:Z[4],address:Z[5]}};H0.isValidSDP=function(Q){if(typeof Q!=="string"||Q.length===0)return!1;let $=H0.splitLines(Q);for(let Z=0;Z<$.length;Z++)if($[Z].length<2||$[Z].charAt(1)!=="=")return!1;return!0};if(typeof j1==="object")j1.exports=H0});var GW="188",z7={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},E7={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},VW=0,q5=1,zW=2;var l7=1,EW=2,yQ=3,fQ=0,S8=1,R8=2,d7=0,T$=1,t8=2,N5=3,F5=4,LW=5;var hQ=100,RW=101,kW=102,DW=103,BW=104,OW=200,MW=201,_W=202,IW=203,PW=204,CW=205,AW=206,TW=207,SW=208,jW=209,wW=210,vW=211,yW=212,fW=213,hW=214,xW=0,bW=1,gW=2,H5=3,pW=4,mW=5,uW=6,lW=7,dW=0,cW=1,sW=2,y9=0,G5=1,V5=2,z5=3,S$=4,E5=5,L5=6,R5=7;var c7=301,L7=302,j$=303,w$=304,v$=1000,$J=1001,nW=1002,e8=1003,ZJ=1004;var k5=1005;var U9=1006,iW=1007;var xQ=1008;var _9=1009,oW=1010,aW=1011,y$=1012,D5=1013,R7=1014,q9=1015,f9=1016,B5=1017,O5=1018,s7=1020,rW=35902,tW=35899,eW=1021,QU=1022,J7=1023,n7=1026,K7=1027,$U=1028,M5=1029,i7=1030,_5=1031;var I5=1033,JJ=33776,KJ=33777,XJ=33778,YJ=33779,P5=35840,C5=35841,A5=35842,T5=35843,S5=36196,j5=37492,w5=37496,v5=37488,y5=37489,WJ=37490,f5=37491,h5=37808,x5=37809,b5=37810,g5=37811,p5=37812,m5=37813,u5=37814,l5=37815,d5=37816,c5=37817,s5=37818,n5=37819,i5=37820,o5=37821,a5=36492,r5=36494,t5=36495,e5=36283,QX=36284,UJ=36285,$X=36286;var ZX=0,ZU=1,o7="",k7="srgb",JX="srgb-linear",KX="linear",u6="srgb";var JU=512,KU=513,XU=514,XX=515,YU=516,WU=517,YX=518,WX=519;var UX="300 es",qX=2000;function RF(Q){for(let $=Q.length-1;$>=0;--$)if(Q[$]>=65535)return!0;return!1}var kF={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array!=="undefined")kF.Float16Array=Float16Array;function DF(Q){return ArrayBuffer.isView(Q)&&!(Q instanceof DataView)}function M$(Q){return document.createElementNS("http://www.w3.org/1999/xhtml",Q)}function UU(){let Q=M$("canvas");return Q.style.display="block",Q}var IY={},TQ=null;function _$(...Q){let $="THREE."+Q.shift();if(TQ)TQ("log",$,...Q);else console.log($,...Q)}function qU(Q){let $=Q[0];if(typeof $==="string"&&$.startsWith("TSL:")){let Z=Q[1];if(Z&&Z.isStackTrace)Q[0]+=" "+Z.getLocation();else Q[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return Q}function $6(...Q){Q=qU(Q);let $="THREE."+Q.shift();if(TQ)TQ("warn",$,...Q);else{let Z=Q[0];if(Z&&Z.isStackTrace)console.warn(Z.getError($));else console.warn($,...Q)}}function t0(...Q){Q=qU(Q);let $="THREE."+Q.shift();if(TQ)TQ("error",$,...Q);else{let Z=Q[0];if(Z&&Z.isStackTrace)console.error(Z.getError($));else console.error($,...Q)}}function v9(...Q){let $=Q.join(" ");if($ in IY)return;IY[$]=!0,$6(...Q)}function NU(Q,$,Z){return new Promise(function(J,K){function X(){switch(Q.clientWaitSync($,Q.SYNC_FLUSH_COMMANDS_BIT,0)){case Q.WAIT_FAILED:K();break;case Q.TIMEOUT_EXPIRED:setTimeout(X,Z);break;default:J()}}setTimeout(X,Z)})}var FU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class h9{addEventListener(Q,$){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[Q]===void 0)Z[Q]=[];if(Z[Q].indexOf($)===-1)Z[Q].push($)}hasEventListener(Q,$){let Z=this._listeners;if(Z===void 0)return!1;return Z[Q]!==void 0&&Z[Q].indexOf($)!==-1}removeEventListener(Q,$){let Z=this._listeners;if(Z===void 0)return;let J=Z[Q];if(J!==void 0){let K=J.indexOf($);if(K!==-1)J.splice(K,1)}}dispatchEvent(Q){let $=this._listeners;if($===void 0)return;let Z=$[Q.type];if(Z!==void 0){Q.target=this;let J=Z.slice(0);for(let K=0,X=J.length;K<X;K++)J[K].call(this,Q);Q.target=null}}}var A8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],PY=1234567,k$=Math.PI/180,SQ=180/Math.PI;function X7(){let Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,J=Math.random()*4294967295|0;return(A8[Q&255]+A8[Q>>8&255]+A8[Q>>16&255]+A8[Q>>24&255]+"-"+A8[$&255]+A8[$>>8&255]+"-"+A8[$>>16&15|64]+A8[$>>24&255]+"-"+A8[Z&63|128]+A8[Z>>8&255]+"-"+A8[Z>>16&255]+A8[Z>>24&255]+A8[J&255]+A8[J>>8&255]+A8[J>>16&255]+A8[J>>24&255]).toLowerCase()}function V6(Q,$,Z){return Math.max($,Math.min(Z,Q))}function NX(Q,$){return(Q%$+$)%$}function BF(Q,$,Z,J,K){return J+(Q-$)*(K-J)/(Z-$)}function OF(Q,$,Z){if(Q!==$)return(Z-Q)/($-Q);else return 0}function D$(Q,$,Z){return(1-Z)*Q+Z*$}function MF(Q,$,Z,J){return D$(Q,$,1-Math.exp(-Z*J))}function _F(Q,$=1){return $-Math.abs(NX(Q,$*2)-$)}function IF(Q,$,Z){if(Q<=$)return 0;if(Q>=Z)return 1;return Q=(Q-$)/(Z-$),Q*Q*(3-2*Q)}function PF(Q,$,Z){if(Q<=$)return 0;if(Q>=Z)return 1;return Q=(Q-$)/(Z-$),Q*Q*Q*(Q*(Q*6-15)+10)}function CF(Q,$){return Q+Math.floor(Math.random()*($-Q+1))}function AF(Q,$){return Q+Math.random()*($-Q)}function TF(Q){return Q*(0.5-Math.random())}function SF(Q){if(Q!==void 0)PY=Q;let $=PY+=1831565813;return $=Math.imul($^$>>>15,$|1),$^=$+Math.imul($^$>>>7,$|61),(($^$>>>14)>>>0)/4294967296}function jF(Q){return Q*k$}function wF(Q){return Q*SQ}function vF(Q){return Q>0&&Number.isInteger(Q)&&2**Math.round(Math.log2(Q))===Q}function yF(Q){return Math.pow(2,Math.ceil(Math.log2(Q)))}function f$(Q){return Math.pow(2,Math.floor(Math.log2(Q)))}function fF(Q,$,Z,J,K){let{cos:X,sin:Y}=Math,W=X(Z/2),U=Y(Z/2),q=X(($+J)/2),N=Y(($+J)/2),F=X(($-J)/2),H=Y(($-J)/2),G=X((J-$)/2),V=Y((J-$)/2);switch(K){case"XYX":Q.set(W*N,U*F,U*H,W*q);break;case"YZY":Q.set(U*H,W*N,U*F,W*q);break;case"ZXZ":Q.set(U*F,U*H,W*N,W*q);break;case"XZX":Q.set(W*N,U*V,U*G,W*q);break;case"YXY":Q.set(U*G,W*N,U*V,W*q);break;case"ZYZ":Q.set(U*V,U*G,W*N,W*q);break;default:$6("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function qJ(Q){switch(Q.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function FX(Q,$){if($.constructor===Float32Array||typeof Float16Array!=="undefined"&&$.constructor===Float16Array)return Q;let Z=qJ($);if(Z===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(Q/Z,-1)}function HX(Q,$){if($.constructor===Float32Array||typeof Float16Array!=="undefined"&&$.constructor===Float16Array)return Q;let Z=qJ($);if(Z===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(Q*Z)}var N9={DEG2RAD:k$,RAD2DEG:SQ,generateUUID:X7,clamp:V6,euclideanModulo:NX,mapLinear:BF,inverseLerp:OF,lerp:D$,damp:MF,pingpong:_F,smoothstep:IF,smootherstep:PF,randInt:CF,randFloat:AF,randFloatSpread:TF,seededRandom:SF,degToRad:jF,radToDeg:wF,isPowerOfTwo:vF,ceilPowerOfTwo:yF,floorPowerOfTwo:f$,setQuaternionFromProperEuler:fF,normalize:HX,denormalize:FX};class e{static{this.prototype.isVector2=!0}constructor(Q=0,$=0){this.x=Q,this.y=$}get width(){return this.x}set width(Q){this.x=Q}get height(){return this.y}set height(Q){this.y=Q}set(Q,$){return this.x=Q,this.y=$,this}setScalar(Q){return this.x=Q,this.y=Q,this}setX(Q){return this.x=Q,this}setY(Q){return this.y=Q,this}setComponent(Q,$){switch(Q){case 0:this.x=$;break;case 1:this.y=$;break;default:throw new Error("THREE.Vector2: index is out of range: "+Q)}return this}getComponent(Q){switch(Q){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+Q)}}clone(){return new this.constructor(this.x,this.y)}copy(Q){return this.x=Q.x,this.y=Q.y,this}add(Q){return this.x+=Q.x,this.y+=Q.y,this}addScalar(Q){return this.x+=Q,this.y+=Q,this}addVectors(Q,$){return this.x=Q.x+$.x,this.y=Q.y+$.y,this}addScaledVector(Q,$){return this.x+=Q.x*$,this.y+=Q.y*$,this}sub(Q){return this.x-=Q.x,this.y-=Q.y,this}subScalar(Q){return this.x-=Q,this.y-=Q,this}subVectors(Q,$){return this.x=Q.x-$.x,this.y=Q.y-$.y,this}multiply(Q){return this.x*=Q.x,this.y*=Q.y,this}multiplyScalar(Q){return this.x*=Q,this.y*=Q,this}divide(Q){return this.x/=Q.x,this.y/=Q.y,this}divideScalar(Q){return this.multiplyScalar(1/Q)}applyMatrix3(Q){let $=this.x,Z=this.y,J=Q.elements;return this.x=J[0]*$+J[3]*Z+J[6],this.y=J[1]*$+J[4]*Z+J[7],this}min(Q){return this.x=Math.min(this.x,Q.x),this.y=Math.min(this.y,Q.y),this}max(Q){return this.x=Math.max(this.x,Q.x),this.y=Math.max(this.y,Q.y),this}clamp(Q,$){return this.x=V6(this.x,Q.x,$.x),this.y=V6(this.y,Q.y,$.y),this}clampScalar(Q,$){return this.x=V6(this.x,Q,$),this.y=V6(this.y,Q,$),this}clampLength(Q,$){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(V6(Z,Q,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(Q){return this.x*Q.x+this.y*Q.y}cross(Q){return this.x*Q.y-this.y*Q.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(Q){let $=Math.sqrt(this.lengthSq()*Q.lengthSq());if($===0)return Math.PI/2;let Z=this.dot(Q)/$;return Math.acos(V6(Z,-1,1))}distanceTo(Q){return Math.sqrt(this.distanceToSquared(Q))}distanceToSquared(Q){let $=this.x-Q.x,Z=this.y-Q.y;return $*$+Z*Z}manhattanDistanceTo(Q){return Math.abs(this.x-Q.x)+Math.abs(this.y-Q.y)}setLength(Q){return this.normalize().multiplyScalar(Q)}lerp(Q,$){return this.x+=(Q.x-this.x)*$,this.y+=(Q.y-this.y)*$,this}lerpVectors(Q,$,Z){return this.x=Q.x+($.x-Q.x)*Z,this.y=Q.y+($.y-Q.y)*Z,this}equals(Q){return Q.x===this.x&&Q.y===this.y}fromArray(Q,$=0){return this.x=Q[$],this.y=Q[$+1],this}toArray(Q=[],$=0){return Q[$]=this.x,Q[$+1]=this.y,Q}fromBufferAttribute(Q,$){return this.x=Q.getX($),this.y=Q.getY($),this}rotateAround(Q,$){let Z=Math.cos($),J=Math.sin($),K=this.x-Q.x,X=this.y-Q.y;return this.x=K*Z-X*J+Q.x,this.y=K*J+X*Z+Q.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class F9{constructor(Q=0,$=0,Z=0,J=1){this.isQuaternion=!0,this._x=Q,this._y=$,this._z=Z,this._w=J}static slerpFlat(Q,$,Z,J,K,X,Y){let W=Z[J+0],U=Z[J+1],q=Z[J+2],N=Z[J+3],F=K[X+0],H=K[X+1],G=K[X+2],V=K[X+3];if(N!==V||W!==F||U!==H||q!==G){let k=W*F+U*H+q*G+N*V;if(k<0)F=-F,H=-H,G=-G,V=-V,k=-k;let z=1-Y;if(k<0.9995){let E=Math.acos(k),_=Math.sin(E);z=Math.sin(z*E)/_,Y=Math.sin(Y*E)/_,W=W*z+F*Y,U=U*z+H*Y,q=q*z+G*Y,N=N*z+V*Y}else{W=W*z+F*Y,U=U*z+H*Y,q=q*z+G*Y,N=N*z+V*Y;let E=1/Math.sqrt(W*W+U*U+q*q+N*N);W*=E,U*=E,q*=E,N*=E}}Q[$]=W,Q[$+1]=U,Q[$+2]=q,Q[$+3]=N}static multiplyQuaternionsFlat(Q,$,Z,J,K,X){let Y=Z[J],W=Z[J+1],U=Z[J+2],q=Z[J+3],N=K[X],F=K[X+1],H=K[X+2],G=K[X+3];return Q[$]=Y*G+q*N+W*H-U*F,Q[$+1]=W*G+q*F+U*N-Y*H,Q[$+2]=U*G+q*H+Y*F-W*N,Q[$+3]=q*G-Y*N-W*F-U*H,Q}get x(){return this._x}set x(Q){this._x=Q,this._onChangeCallback()}get y(){return this._y}set y(Q){this._y=Q,this._onChangeCallback()}get z(){return this._z}set z(Q){this._z=Q,this._onChangeCallback()}get w(){return this._w}set w(Q){this._w=Q,this._onChangeCallback()}set(Q,$,Z,J){return this._x=Q,this._y=$,this._z=Z,this._w=J,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(Q){return this._x=Q.x,this._y=Q.y,this._z=Q.z,this._w=Q.w,this._onChangeCallback(),this}setFromEuler(Q,$=!0){let{_x:Z,_y:J,_z:K,_order:X}=Q,Y=Math.cos,W=Math.sin,U=Y(Z/2),q=Y(J/2),N=Y(K/2),F=W(Z/2),H=W(J/2),G=W(K/2);switch(X){case"XYZ":this._x=F*q*N+U*H*G,this._y=U*H*N-F*q*G,this._z=U*q*G+F*H*N,this._w=U*q*N-F*H*G;break;case"YXZ":this._x=F*q*N+U*H*G,this._y=U*H*N-F*q*G,this._z=U*q*G-F*H*N,this._w=U*q*N+F*H*G;break;case"ZXY":this._x=F*q*N-U*H*G,this._y=U*H*N+F*q*G,this._z=U*q*G+F*H*N,this._w=U*q*N-F*H*G;break;case"ZYX":this._x=F*q*N-U*H*G,this._y=U*H*N+F*q*G,this._z=U*q*G-F*H*N,this._w=U*q*N+F*H*G;break;case"YZX":this._x=F*q*N+U*H*G,this._y=U*H*N+F*q*G,this._z=U*q*G-F*H*N,this._w=U*q*N-F*H*G;break;case"XZY":this._x=F*q*N-U*H*G,this._y=U*H*N-F*q*G,this._z=U*q*G+F*H*N,this._w=U*q*N+F*H*G;break;default:$6("Quaternion: .setFromEuler() encountered an unknown order: "+X)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(Q,$){let Z=$/2,J=Math.sin(Z);return this._x=Q.x*J,this._y=Q.y*J,this._z=Q.z*J,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(Q){let $=Q.elements,Z=$[0],J=$[4],K=$[8],X=$[1],Y=$[5],W=$[9],U=$[2],q=$[6],N=$[10],F=Z+Y+N;if(F>0){let H=0.5/Math.sqrt(F+1);this._w=0.25/H,this._x=(q-W)*H,this._y=(K-U)*H,this._z=(X-J)*H}else if(Z>Y&&Z>N){let H=2*Math.sqrt(1+Z-Y-N);this._w=(q-W)/H,this._x=0.25*H,this._y=(J+X)/H,this._z=(K+U)/H}else if(Y>N){let H=2*Math.sqrt(1+Y-Z-N);this._w=(K-U)/H,this._x=(J+X)/H,this._y=0.25*H,this._z=(W+q)/H}else{let H=2*Math.sqrt(1+N-Z-Y);this._w=(X-J)/H,this._x=(K+U)/H,this._y=(W+q)/H,this._z=0.25*H}return this._onChangeCallback(),this}setFromUnitVectors(Q,$){let Z=Q.dot($)+1;if(Z<0.00000001)if(Z=0,Math.abs(Q.x)>Math.abs(Q.z))this._x=-Q.y,this._y=Q.x,this._z=0,this._w=Z;else this._x=0,this._y=-Q.z,this._z=Q.y,this._w=Z;else this._x=Q.y*$.z-Q.z*$.y,this._y=Q.z*$.x-Q.x*$.z,this._z=Q.x*$.y-Q.y*$.x,this._w=Z;return this.normalize()}angleTo(Q){return 2*Math.acos(Math.abs(V6(this.dot(Q),-1,1)))}rotateTowards(Q,$){let Z=this.angleTo(Q);if(Z===0)return this;let J=Math.min(1,$/Z);return this.slerp(Q,J),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(Q){return this._x*Q._x+this._y*Q._y+this._z*Q._z+this._w*Q._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let Q=this.length();if(Q===0)this._x=0,this._y=0,this._z=0,this._w=1;else Q=1/Q,this._x=this._x*Q,this._y=this._y*Q,this._z=this._z*Q,this._w=this._w*Q;return this._onChangeCallback(),this}multiply(Q){return this.multiplyQuaternions(this,Q)}premultiply(Q){return this.multiplyQuaternions(Q,this)}multiplyQuaternions(Q,$){let{_x:Z,_y:J,_z:K,_w:X}=Q,Y=$._x,W=$._y,U=$._z,q=$._w;return this._x=Z*q+X*Y+J*U-K*W,this._y=J*q+X*W+K*Y-Z*U,this._z=K*q+X*U+Z*W-J*Y,this._w=X*q-Z*Y-J*W-K*U,this._onChangeCallback(),this}slerp(Q,$){let{_x:Z,_y:J,_z:K,_w:X}=Q,Y=this.dot(Q);if(Y<0)Z=-Z,J=-J,K=-K,X=-X,Y=-Y;let W=1-$;if(Y<0.9995){let U=Math.acos(Y),q=Math.sin(U);W=Math.sin(W*U)/q,$=Math.sin($*U)/q,this._x=this._x*W+Z*$,this._y=this._y*W+J*$,this._z=this._z*W+K*$,this._w=this._w*W+X*$,this._onChangeCallback()}else this._x=this._x*W+Z*$,this._y=this._y*W+J*$,this._z=this._z*W+K*$,this._w=this._w*W+X*$,this.normalize();return this}slerpQuaternions(Q,$,Z){return this.copy(Q).slerp($,Z)}random(){let Q=2*Math.PI*Math.random(),$=2*Math.PI*Math.random(),Z=Math.random(),J=Math.sqrt(1-Z),K=Math.sqrt(Z);return this.set(J*Math.sin(Q),J*Math.cos(Q),K*Math.sin($),K*Math.cos($))}equals(Q){return Q._x===this._x&&Q._y===this._y&&Q._z===this._z&&Q._w===this._w}fromArray(Q,$=0){return this._x=Q[$],this._y=Q[$+1],this._z=Q[$+2],this._w=Q[$+3],this._onChangeCallback(),this}toArray(Q=[],$=0){return Q[$]=this._x,Q[$+1]=this._y,Q[$+2]=this._z,Q[$+3]=this._w,Q}fromBufferAttribute(Q,$){return this._x=Q.getX($),this._y=Q.getY($),this._z=Q.getZ($),this._w=Q.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(Q){return this._onChangeCallback=Q,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{static{this.prototype.isVector3=!0}constructor(Q=0,$=0,Z=0){this.x=Q,this.y=$,this.z=Z}set(Q,$,Z){if(Z===void 0)Z=this.z;return this.x=Q,this.y=$,this.z=Z,this}setScalar(Q){return this.x=Q,this.y=Q,this.z=Q,this}setX(Q){return this.x=Q,this}setY(Q){return this.y=Q,this}setZ(Q){return this.z=Q,this}setComponent(Q,$){switch(Q){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw new Error("THREE.Vector3: index is out of range: "+Q)}return this}getComponent(Q){switch(Q){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+Q)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(Q){return this.x=Q.x,this.y=Q.y,this.z=Q.z,this}add(Q){return this.x+=Q.x,this.y+=Q.y,this.z+=Q.z,this}addScalar(Q){return this.x+=Q,this.y+=Q,this.z+=Q,this}addVectors(Q,$){return this.x=Q.x+$.x,this.y=Q.y+$.y,this.z=Q.z+$.z,this}addScaledVector(Q,$){return this.x+=Q.x*$,this.y+=Q.y*$,this.z+=Q.z*$,this}sub(Q){return this.x-=Q.x,this.y-=Q.y,this.z-=Q.z,this}subScalar(Q){return this.x-=Q,this.y-=Q,this.z-=Q,this}subVectors(Q,$){return this.x=Q.x-$.x,this.y=Q.y-$.y,this.z=Q.z-$.z,this}multiply(Q){return this.x*=Q.x,this.y*=Q.y,this.z*=Q.z,this}multiplyScalar(Q){return this.x*=Q,this.y*=Q,this.z*=Q,this}multiplyVectors(Q,$){return this.x=Q.x*$.x,this.y=Q.y*$.y,this.z=Q.z*$.z,this}applyEuler(Q){return this.applyQuaternion(CY.setFromEuler(Q))}applyAxisAngle(Q,$){return this.applyQuaternion(CY.setFromAxisAngle(Q,$))}applyMatrix3(Q){let $=this.x,Z=this.y,J=this.z,K=Q.elements;return this.x=K[0]*$+K[3]*Z+K[6]*J,this.y=K[1]*$+K[4]*Z+K[7]*J,this.z=K[2]*$+K[5]*Z+K[8]*J,this}applyNormalMatrix(Q){return this.applyMatrix3(Q).normalize()}applyMatrix4(Q){let $=this.x,Z=this.y,J=this.z,K=Q.elements,X=1/(K[3]*$+K[7]*Z+K[11]*J+K[15]);return this.x=(K[0]*$+K[4]*Z+K[8]*J+K[12])*X,this.y=(K[1]*$+K[5]*Z+K[9]*J+K[13])*X,this.z=(K[2]*$+K[6]*Z+K[10]*J+K[14])*X,this}applyQuaternion(Q){let $=this.x,Z=this.y,J=this.z,K=Q.x,X=Q.y,Y=Q.z,W=Q.w,U=2*(X*J-Y*Z),q=2*(Y*$-K*J),N=2*(K*Z-X*$);return this.x=$+W*U+X*N-Y*q,this.y=Z+W*q+Y*U-K*N,this.z=J+W*N+K*q-X*U,this}project(Q){return this.applyMatrix4(Q.matrixWorldInverse).applyMatrix4(Q.projectionMatrix)}unproject(Q){return this.applyMatrix4(Q.projectionMatrixInverse).applyMatrix4(Q.matrixWorld)}transformDirection(Q){let $=this.x,Z=this.y,J=this.z,K=Q.elements;return this.x=K[0]*$+K[4]*Z+K[8]*J,this.y=K[1]*$+K[5]*Z+K[9]*J,this.z=K[2]*$+K[6]*Z+K[10]*J,this.normalize()}divide(Q){return this.x/=Q.x,this.y/=Q.y,this.z/=Q.z,this}divideScalar(Q){return this.multiplyScalar(1/Q)}min(Q){return this.x=Math.min(this.x,Q.x),this.y=Math.min(this.y,Q.y),this.z=Math.min(this.z,Q.z),this}max(Q){return this.x=Math.max(this.x,Q.x),this.y=Math.max(this.y,Q.y),this.z=Math.max(this.z,Q.z),this}clamp(Q,$){return this.x=V6(this.x,Q.x,$.x),this.y=V6(this.y,Q.y,$.y),this.z=V6(this.z,Q.z,$.z),this}clampScalar(Q,$){return this.x=V6(this.x,Q,$),this.y=V6(this.y,Q,$),this.z=V6(this.z,Q,$),this}clampLength(Q,$){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(V6(Z,Q,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(Q){return this.x*Q.x+this.y*Q.y+this.z*Q.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(Q){return this.normalize().multiplyScalar(Q)}lerp(Q,$){return this.x+=(Q.x-this.x)*$,this.y+=(Q.y-this.y)*$,this.z+=(Q.z-this.z)*$,this}lerpVectors(Q,$,Z){return this.x=Q.x+($.x-Q.x)*Z,this.y=Q.y+($.y-Q.y)*Z,this.z=Q.z+($.z-Q.z)*Z,this}cross(Q){return this.crossVectors(this,Q)}crossVectors(Q,$){let{x:Z,y:J,z:K}=Q,X=$.x,Y=$.y,W=$.z;return this.x=J*W-K*Y,this.y=K*X-Z*W,this.z=Z*Y-J*X,this}projectOnVector(Q){let $=Q.lengthSq();if($===0)return this.set(0,0,0);let Z=Q.dot(this)/$;return this.copy(Q).multiplyScalar(Z)}projectOnPlane(Q){return wK.copy(this).projectOnVector(Q),this.sub(wK)}reflect(Q){return this.sub(wK.copy(Q).multiplyScalar(2*this.dot(Q)))}angleTo(Q){let $=Math.sqrt(this.lengthSq()*Q.lengthSq());if($===0)return Math.PI/2;let Z=this.dot(Q)/$;return Math.acos(V6(Z,-1,1))}distanceTo(Q){return Math.sqrt(this.distanceToSquared(Q))}distanceToSquared(Q){let $=this.x-Q.x,Z=this.y-Q.y,J=this.z-Q.z;return $*$+Z*Z+J*J}manhattanDistanceTo(Q){return Math.abs(this.x-Q.x)+Math.abs(this.y-Q.y)+Math.abs(this.z-Q.z)}setFromSpherical(Q){return this.setFromSphericalCoords(Q.radius,Q.phi,Q.theta)}setFromSphericalCoords(Q,$,Z){let J=Math.sin($)*Q;return this.x=J*Math.sin(Z),this.y=Math.cos($)*Q,this.z=J*Math.cos(Z),this}setFromCylindrical(Q){return this.setFromCylindricalCoords(Q.radius,Q.theta,Q.y)}setFromCylindricalCoords(Q,$,Z){return this.x=Q*Math.sin($),this.y=Z,this.z=Q*Math.cos($),this}setFromMatrixPosition(Q){let $=Q.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(Q){let $=this.setFromMatrixColumn(Q,0).length(),Z=this.setFromMatrixColumn(Q,1).length(),J=this.setFromMatrixColumn(Q,2).length();return this.x=$,this.y=Z,this.z=J,this}setFromMatrixColumn(Q,$){return this.fromArray(Q.elements,$*4)}setFromMatrix3Column(Q,$){return this.fromArray(Q.elements,$*3)}setFromEuler(Q){return this.x=Q._x,this.y=Q._y,this.z=Q._z,this}setFromColor(Q){return this.x=Q.r,this.y=Q.g,this.z=Q.b,this}equals(Q){return Q.x===this.x&&Q.y===this.y&&Q.z===this.z}fromArray(Q,$=0){return this.x=Q[$],this.y=Q[$+1],this.z=Q[$+2],this}toArray(Q=[],$=0){return Q[$]=this.x,Q[$+1]=this.y,Q[$+2]=this.z,Q}fromBufferAttribute(Q,$){return this.x=Q.getX($),this.y=Q.getY($),this.z=Q.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let Q=Math.random()*Math.PI*2,$=Math.random()*2-1,Z=Math.sqrt(1-$*$);return this.x=Z*Math.cos(Q),this.y=$,this.z=Z*Math.sin(Q),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var wK=new T,CY=new F9;class q6{static{this.prototype.isMatrix3=!0}constructor(Q,$,Z,J,K,X,Y,W,U){if(this.elements=[1,0,0,0,1,0,0,0,1],Q!==void 0)this.set(Q,$,Z,J,K,X,Y,W,U)}set(Q,$,Z,J,K,X,Y,W,U){let q=this.elements;return q[0]=Q,q[1]=J,q[2]=Y,q[3]=$,q[4]=K,q[5]=W,q[6]=Z,q[7]=X,q[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(Q){let $=this.elements,Z=Q.elements;return $[0]=Z[0],$[1]=Z[1],$[2]=Z[2],$[3]=Z[3],$[4]=Z[4],$[5]=Z[5],$[6]=Z[6],$[7]=Z[7],$[8]=Z[8],this}extractBasis(Q,$,Z){return Q.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(Q){let $=Q.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(Q){return this.multiplyMatrices(this,Q)}premultiply(Q){return this.multiplyMatrices(Q,this)}multiplyMatrices(Q,$){let Z=Q.elements,J=$.elements,K=this.elements,X=Z[0],Y=Z[3],W=Z[6],U=Z[1],q=Z[4],N=Z[7],F=Z[2],H=Z[5],G=Z[8],V=J[0],k=J[3],z=J[6],E=J[1],_=J[4],I=J[7],P=J[2],A=J[5],C=J[8];return K[0]=X*V+Y*E+W*P,K[3]=X*k+Y*_+W*A,K[6]=X*z+Y*I+W*C,K[1]=U*V+q*E+N*P,K[4]=U*k+q*_+N*A,K[7]=U*z+q*I+N*C,K[2]=F*V+H*E+G*P,K[5]=F*k+H*_+G*A,K[8]=F*z+H*I+G*C,this}multiplyScalar(Q){let $=this.elements;return $[0]*=Q,$[3]*=Q,$[6]*=Q,$[1]*=Q,$[4]*=Q,$[7]*=Q,$[2]*=Q,$[5]*=Q,$[8]*=Q,this}determinant(){let Q=this.elements,$=Q[0],Z=Q[1],J=Q[2],K=Q[3],X=Q[4],Y=Q[5],W=Q[6],U=Q[7],q=Q[8];return $*X*q-$*Y*U-Z*K*q+Z*Y*W+J*K*U-J*X*W}invert(){let Q=this.elements,$=Q[0],Z=Q[1],J=Q[2],K=Q[3],X=Q[4],Y=Q[5],W=Q[6],U=Q[7],q=Q[8],N=q*X-Y*U,F=Y*W-q*K,H=U*K-X*W,G=$*N+Z*F+J*H;if(G===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/G;return Q[0]=N*V,Q[1]=(J*U-q*Z)*V,Q[2]=(Y*Z-J*X)*V,Q[3]=F*V,Q[4]=(q*$-J*W)*V,Q[5]=(J*K-Y*$)*V,Q[6]=H*V,Q[7]=(Z*W-U*$)*V,Q[8]=(X*$-Z*K)*V,this}transpose(){let Q,$=this.elements;return Q=$[1],$[1]=$[3],$[3]=Q,Q=$[2],$[2]=$[6],$[6]=Q,Q=$[5],$[5]=$[7],$[7]=Q,this}getNormalMatrix(Q){return this.setFromMatrix4(Q).invert().transpose()}transposeIntoArray(Q){let $=this.elements;return Q[0]=$[0],Q[1]=$[3],Q[2]=$[6],Q[3]=$[1],Q[4]=$[4],Q[5]=$[7],Q[6]=$[2],Q[7]=$[5],Q[8]=$[8],this}setUvTransform(Q,$,Z,J,K,X,Y){let W=Math.cos(K),U=Math.sin(K);return this.set(Z*W,Z*U,-Z*(W*X+U*Y)+X+Q,-J*U,J*W,-J*(-U*X+W*Y)+Y+$,0,0,1),this}scale(Q,$){return v9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vK.makeScale(Q,$)),this}rotate(Q){return v9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vK.makeRotation(-Q)),this}translate(Q,$){return v9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vK.makeTranslation(Q,$)),this}makeTranslation(Q,$){if(Q.isVector2)this.set(1,0,Q.x,0,1,Q.y,0,0,1);else this.set(1,0,Q,0,1,$,0,0,1);return this}makeRotation(Q){let $=Math.cos(Q),Z=Math.sin(Q);return this.set($,-Z,0,Z,$,0,0,0,1),this}makeScale(Q,$){return this.set(Q,0,0,0,$,0,0,0,1),this}equals(Q){let $=this.elements,Z=Q.elements;for(let J=0;J<9;J++)if($[J]!==Z[J])return!1;return!0}fromArray(Q,$=0){for(let Z=0;Z<9;Z++)this.elements[Z]=Q[Z+$];return this}toArray(Q=[],$=0){let Z=this.elements;return Q[$]=Z[0],Q[$+1]=Z[1],Q[$+2]=Z[2],Q[$+3]=Z[3],Q[$+4]=Z[4],Q[$+5]=Z[5],Q[$+6]=Z[6],Q[$+7]=Z[7],Q[$+8]=Z[8],Q}clone(){return new this.constructor().fromArray(this.elements)}}var vK=new q6,AY=new q6().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),TY=new q6().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function hF(){let Q={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,X,Y){if(this.enabled===!1||X===Y||!X||!Y)return K;if(this.spaces[X].transfer==="srgb")K.r=Z7(K.r),K.g=Z7(K.g),K.b=Z7(K.b);if(this.spaces[X].primaries!==this.spaces[Y].primaries)K.applyMatrix3(this.spaces[X].toXYZ),K.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")K.r=AQ(K.r),K.g=AQ(K.g),K.b=AQ(K.b);return K},workingToColorSpace:function(K,X){return this.convert(K,this.workingColorSpace,X)},colorSpaceToWorking:function(K,X){return this.convert(K,X,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,X=this.workingColorSpace){return K.fromArray(this.spaces[X].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,X,Y){return K.copy(this.spaces[Y].fromXYZ).multiply(this.spaces[X].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},$=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],J=[0.3127,0.329];return Q.define({["srgb-linear"]:{primaries:$,whitePoint:J,transfer:"linear",toXYZ:AY,fromXYZ:TY,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:$,whitePoint:J,transfer:"srgb",toXYZ:AY,fromXYZ:TY,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),Q}var I6=hF();function Z7(Q){return Q<0.04045?Q*0.0773993808:Math.pow(Q*0.9478672986+0.0521327014,2.4)}function AQ(Q){return Q<0.0031308?Q*12.92:1.055*Math.pow(Q,0.41666)-0.055}var NQ;class GX{static getDataURL(Q,$="image/png"){if(/^data:/i.test(Q.src))return Q.src;if(typeof HTMLCanvasElement==="undefined")return Q.src;let Z;if(Q instanceof HTMLCanvasElement)Z=Q;else{if(NQ===void 0)NQ=M$("canvas");NQ.width=Q.width,NQ.height=Q.height;let J=NQ.getContext("2d");if(Q instanceof ImageData)J.putImageData(Q,0,0);else J.drawImage(Q,0,0,Q.width,Q.height);Z=NQ}return Z.toDataURL($)}static sRGBToLinear(Q){if(typeof HTMLImageElement!=="undefined"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&Q instanceof ImageBitmap){let $=M$("canvas");$.width=Q.width,$.height=Q.height;let Z=$.getContext("2d");Z.drawImage(Q,0,0,Q.width,Q.height);let J=Z.getImageData(0,0,Q.width,Q.height),K=J.data;for(let X=0;X<K.length;X++)K[X]=Z7(K[X]/255)*255;return Z.putImageData(J,0,0),$}else if(Q.data){let $=Q.data.slice(0);for(let Z=0;Z<$.length;Z++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[Z]=Math.floor(Z7($[Z]/255)*255);else $[Z]=Z7($[Z]);return{data:$,width:Q.width,height:Q.height}}else return $6("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),Q}}var xF=0;class h${constructor(Q=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xF++}),this.uuid=X7(),this.data=Q,this.dataReady=!0,this.version=0}getSize(Q){let $=this.data;if(typeof HTMLVideoElement!=="undefined"&&$ instanceof HTMLVideoElement)Q.set($.videoWidth,$.videoHeight,0);else if(typeof VideoFrame!=="undefined"&&$ instanceof VideoFrame)Q.set($.displayWidth,$.displayHeight,0);else if($!==null)Q.set($.width||0,$.height||0,$.depth||0);else Q.set(0,0,0);return Q}set needsUpdate(Q){if(Q===!0)this.version++}toJSON(Q){let $=Q===void 0||typeof Q==="string";if(!$&&Q.images[this.uuid]!==void 0)return Q.images[this.uuid];let Z={uuid:this.uuid,url:""},J=this.data;if(J!==null){let K;if(Array.isArray(J)){K=[];for(let X=0,Y=J.length;X<Y;X++)if(J[X].isDataTexture)K.push(yK(J[X].image));else K.push(yK(J[X]))}else K=yK(J);Z.url=K}if(!$)Q.images[this.uuid]=Z;return Z}}function yK(Q){if(typeof HTMLImageElement!=="undefined"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&Q instanceof ImageBitmap)return GX.getDataURL(Q);else if(Q.data)return{data:Array.from(Q.data),width:Q.width,height:Q.height,type:Q.data.constructor.name};else return $6("Texture: Unable to serialize Texture."),{}}var bF=0,fK=new T;class O8 extends h9{constructor(Q=O8.DEFAULT_IMAGE,$=O8.DEFAULT_MAPPING,Z=1001,J=1001,K=1006,X=1008,Y=1023,W=1009,U=O8.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:bF++}),this.uuid=X7(),this.name="",this.source=new h$(Q),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=Z,this.wrapT=J,this.magFilter=K,this.minFilter=X,this.anisotropy=U,this.format=Y,this.internalFormat=null,this.type=W,this.offset=new e(0,0),this.repeat=new e(1,1),this.center=new e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q6,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=Q&&Q.depth&&Q.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fK).x}get height(){return this.source.getSize(fK).y}get depth(){return this.source.getSize(fK).z}get image(){return this.source.data}set image(Q){this.source.data=Q}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(Q,$){this.updateRanges.push({start:Q,count:$})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(Q){return this.name=Q.name,this.source=Q.source,this.mipmaps=Q.mipmaps.slice(0),this.mapping=Q.mapping,this.channel=Q.channel,this.wrapS=Q.wrapS,this.wrapT=Q.wrapT,this.magFilter=Q.magFilter,this.minFilter=Q.minFilter,this.anisotropy=Q.anisotropy,this.format=Q.format,this.internalFormat=Q.internalFormat,this.type=Q.type,this.normalized=Q.normalized,this.offset.copy(Q.offset),this.repeat.copy(Q.repeat),this.center.copy(Q.center),this.rotation=Q.rotation,this.matrixAutoUpdate=Q.matrixAutoUpdate,this.matrix.copy(Q.matrix),this.generateMipmaps=Q.generateMipmaps,this.mipmapsAutoUpdate=Q.mipmapsAutoUpdate,this.premultiplyAlpha=Q.premultiplyAlpha,this.flipY=Q.flipY,this.unpackAlignment=Q.unpackAlignment,this.colorSpace=Q.colorSpace,this.renderTarget=Q.renderTarget,this.isRenderTargetTexture=Q.isRenderTargetTexture,this.isPMREMTexture=Q.isPMREMTexture,this.isArrayTexture=Q.isArrayTexture,this.userData=JSON.parse(JSON.stringify(Q.userData)),this.needsUpdate=!0,this}setValues(Q){for(let $ in Q){let Z=Q[$];if(Z===void 0){$6(`Texture.setValues(): parameter '${$}' has value of undefined.`);continue}let J=this[$];if(J===void 0){$6(`Texture.setValues(): property '${$}' does not exist.`);continue}if(J&&Z&&(J.isVector2&&Z.isVector2))J.copy(Z);else if(J&&Z&&(J.isVector3&&Z.isVector3))J.copy(Z);else if(J&&Z&&(J.isMatrix3&&Z.isMatrix3))J.copy(Z);else this[$]=Z}}toJSON(Q){let $=Q===void 0||typeof Q==="string";if(!$&&Q.textures[this.uuid]!==void 0)return Q.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(Q).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!$)Q.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(Q){if(this.mapping!==300)return Q;if(Q.applyMatrix3(this.matrix),Q.x<0||Q.x>1)switch(this.wrapS){case 1000:Q.x=Q.x-Math.floor(Q.x);break;case 1001:Q.x=Q.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(Q.x)%2)===1)Q.x=Math.ceil(Q.x)-Q.x;else Q.x=Q.x-Math.floor(Q.x);break}if(Q.y<0||Q.y>1)switch(this.wrapT){case 1000:Q.y=Q.y-Math.floor(Q.y);break;case 1001:Q.y=Q.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(Q.y)%2)===1)Q.y=Math.ceil(Q.y)-Q.y;else Q.y=Q.y-Math.floor(Q.y);break}if(this.flipY)Q.y=1-Q.y;return Q}set needsUpdate(Q){if(Q===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(Q){if(Q===!0)this.pmremVersion++}}O8.DEFAULT_IMAGE=null;O8.DEFAULT_MAPPING=300;O8.DEFAULT_ANISOTROPY=1;class d6{static{this.prototype.isVector4=!0}constructor(Q=0,$=0,Z=0,J=1){this.x=Q,this.y=$,this.z=Z,this.w=J}get width(){return this.z}set width(Q){this.z=Q}get height(){return this.w}set height(Q){this.w=Q}set(Q,$,Z,J){return this.x=Q,this.y=$,this.z=Z,this.w=J,this}setScalar(Q){return this.x=Q,this.y=Q,this.z=Q,this.w=Q,this}setX(Q){return this.x=Q,this}setY(Q){return this.y=Q,this}setZ(Q){return this.z=Q,this}setW(Q){return this.w=Q,this}setComponent(Q,$){switch(Q){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw new Error("THREE.Vector4: index is out of range: "+Q)}return this}getComponent(Q){switch(Q){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+Q)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(Q){return this.x=Q.x,this.y=Q.y,this.z=Q.z,this.w=Q.w!==void 0?Q.w:1,this}add(Q){return this.x+=Q.x,this.y+=Q.y,this.z+=Q.z,this.w+=Q.w,this}addScalar(Q){return this.x+=Q,this.y+=Q,this.z+=Q,this.w+=Q,this}addVectors(Q,$){return this.x=Q.x+$.x,this.y=Q.y+$.y,this.z=Q.z+$.z,this.w=Q.w+$.w,this}addScaledVector(Q,$){return this.x+=Q.x*$,this.y+=Q.y*$,this.z+=Q.z*$,this.w+=Q.w*$,this}sub(Q){return this.x-=Q.x,this.y-=Q.y,this.z-=Q.z,this.w-=Q.w,this}subScalar(Q){return this.x-=Q,this.y-=Q,this.z-=Q,this.w-=Q,this}subVectors(Q,$){return this.x=Q.x-$.x,this.y=Q.y-$.y,this.z=Q.z-$.z,this.w=Q.w-$.w,this}multiply(Q){return this.x*=Q.x,this.y*=Q.y,this.z*=Q.z,this.w*=Q.w,this}multiplyScalar(Q){return this.x*=Q,this.y*=Q,this.z*=Q,this.w*=Q,this}applyMatrix4(Q){let $=this.x,Z=this.y,J=this.z,K=this.w,X=Q.elements;return this.x=X[0]*$+X[4]*Z+X[8]*J+X[12]*K,this.y=X[1]*$+X[5]*Z+X[9]*J+X[13]*K,this.z=X[2]*$+X[6]*Z+X[10]*J+X[14]*K,this.w=X[3]*$+X[7]*Z+X[11]*J+X[15]*K,this}divide(Q){return this.x/=Q.x,this.y/=Q.y,this.z/=Q.z,this.w/=Q.w,this}divideScalar(Q){return this.multiplyScalar(1/Q)}setAxisAngleFromQuaternion(Q){let $=V6(Q.w,-1,1);this.w=2*Math.acos($);let Z=Math.sqrt(1-$*$);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=Q.x/Z,this.y=Q.y/Z,this.z=Q.z/Z;return this}setAxisAngleFromRotationMatrix(Q){let $,Z,J,K,X=0.01,Y=0.1,W=Q.elements,U=W[0],q=W[4],N=W[8],F=W[1],H=W[5],G=W[9],V=W[2],k=W[6],z=W[10];if(Math.abs(q-F)<0.01&&Math.abs(N-V)<0.01&&Math.abs(G-k)<0.01){if(Math.abs(q+F)<0.1&&Math.abs(N+V)<0.1&&Math.abs(G+k)<0.1&&Math.abs(U+H+z-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let _=(U+1)/2,I=(H+1)/2,P=(z+1)/2,A=(q+F)/4,C=(N+V)/4,L=(G+k)/4;if(_>I&&_>P)if(_<0.01)Z=0,J=0.707106781,K=0.707106781;else Z=Math.sqrt(_),J=A/Z,K=C/Z;else if(I>P)if(I<0.01)Z=0.707106781,J=0,K=0.707106781;else J=Math.sqrt(I),Z=A/J,K=L/J;else if(P<0.01)Z=0.707106781,J=0.707106781,K=0;else K=Math.sqrt(P),Z=C/K,J=L/K;return this.set(Z,J,K,$),this}let E=Math.sqrt((k-G)*(k-G)+(N-V)*(N-V)+(F-q)*(F-q));if(Math.abs(E)<0.001)E=1;return this.x=(k-G)/E,this.y=(N-V)/E,this.z=(F-q)/E,this.w=Math.acos((U+H+z-1)/2),this}setFromMatrixPosition(Q){let $=Q.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this.w=$[15],this}min(Q){return this.x=Math.min(this.x,Q.x),this.y=Math.min(this.y,Q.y),this.z=Math.min(this.z,Q.z),this.w=Math.min(this.w,Q.w),this}max(Q){return this.x=Math.max(this.x,Q.x),this.y=Math.max(this.y,Q.y),this.z=Math.max(this.z,Q.z),this.w=Math.max(this.w,Q.w),this}clamp(Q,$){return this.x=V6(this.x,Q.x,$.x),this.y=V6(this.y,Q.y,$.y),this.z=V6(this.z,Q.z,$.z),this.w=V6(this.w,Q.w,$.w),this}clampScalar(Q,$){return this.x=V6(this.x,Q,$),this.y=V6(this.y,Q,$),this.z=V6(this.z,Q,$),this.w=V6(this.w,Q,$),this}clampLength(Q,$){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(V6(Z,Q,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(Q){return this.x*Q.x+this.y*Q.y+this.z*Q.z+this.w*Q.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(Q){return this.normalize().multiplyScalar(Q)}lerp(Q,$){return this.x+=(Q.x-this.x)*$,this.y+=(Q.y-this.y)*$,this.z+=(Q.z-this.z)*$,this.w+=(Q.w-this.w)*$,this}lerpVectors(Q,$,Z){return this.x=Q.x+($.x-Q.x)*Z,this.y=Q.y+($.y-Q.y)*Z,this.z=Q.z+($.z-Q.z)*Z,this.w=Q.w+($.w-Q.w)*Z,this}equals(Q){return Q.x===this.x&&Q.y===this.y&&Q.z===this.z&&Q.w===this.w}fromArray(Q,$=0){return this.x=Q[$],this.y=Q[$+1],this.z=Q[$+2],this.w=Q[$+3],this}toArray(Q=[],$=0){return Q[$]=this.x,Q[$+1]=this.y,Q[$+2]=this.z,Q[$+3]=this.w,Q}fromBufferAttribute(Q,$){return this.x=Q.getX($),this.y=Q.getY($),this.z=Q.getZ($),this.w=Q.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class VX extends h9{constructor(Q=1,$=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Z),this.isRenderTarget=!0,this.width=Q,this.height=$,this.depth=Z.depth,this.scissor=new d6(0,0,Q,$),this.scissorTest=!1,this.viewport=new d6(0,0,Q,$),this.textures=[];let J=Z.count;for(let K=0;K<J;K++)this.textures[K]=new O8({width:Q,height:$,depth:Z.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveColorBuffer=Z.resolveColorBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.storeMultisampledColorBuffer=Z.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Z.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Z.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview,this.useArrayDepthTexture=Z.useArrayDepthTexture}_setTextureOptions(Q={}){let $={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(Q.mapping!==void 0)$.mapping=Q.mapping;if(Q.wrapS!==void 0)$.wrapS=Q.wrapS;if(Q.wrapT!==void 0)$.wrapT=Q.wrapT;if(Q.wrapR!==void 0)$.wrapR=Q.wrapR;if(Q.magFilter!==void 0)$.magFilter=Q.magFilter;if(Q.minFilter!==void 0)$.minFilter=Q.minFilter;if(Q.format!==void 0)$.format=Q.format;if(Q.type!==void 0)$.type=Q.type;if(Q.anisotropy!==void 0)$.anisotropy=Q.anisotropy;if(Q.colorSpace!==void 0)$.colorSpace=Q.colorSpace;if(Q.flipY!==void 0)$.flipY=Q.flipY;if(Q.generateMipmaps!==void 0)$.generateMipmaps=Q.generateMipmaps;if(Q.mipmapsAutoUpdate!==void 0)$.mipmapsAutoUpdate=Q.mipmapsAutoUpdate;if(Q.internalFormat!==void 0)$.internalFormat=Q.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues($)}get texture(){return this.textures[0]}set texture(Q){this.textures[0]=Q}set depthTexture(Q){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(Q!==null&&Q.renderTarget===null)Q.renderTarget=this;this._depthTexture=Q}get depthTexture(){return this._depthTexture}setSize(Q,$,Z=1){if(this.width!==Q||this.height!==$||this.depth!==Z){this.width=Q,this.height=$,this.depth=Z;for(let K=0,X=this.textures.length;K<X;K++){let Y=this.textures[K],W=Y.images?Y.images[0]:Y.image;if(W.width=Q,W.height=$,W.depth=Z,Y.isData3DTexture!==!0)Y.isArrayTexture=W.depth>1}let J=this._depthTexture;if(this.textures.length===0&&J!==null&&J.renderTarget===this)J.image.width=Q,J.image.height=$,J.image.depth=Z;this.dispose()}this.viewport.set(0,0,Q,$),this.scissor.set(0,0,Q,$)}clone(){return new this.constructor().copy(this)}copy(Q){this.width=Q.width,this.height=Q.height,this.depth=Q.depth,this.scissor.copy(Q.scissor),this.scissorTest=Q.scissorTest,this.viewport.copy(Q.viewport),this.textures.length=0;for(let $=0,Z=Q.textures.length;$<Z;$++){this.textures[$]=Q.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let J=Object.assign({},Q.textures[$].image);this.textures[$].source=new h$(J)}if(this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveColorBuffer=Q.resolveColorBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.storeMultisampledColorBuffer=Q.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Q.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Q.storeMultisampledStencilBuffer,Q.depthTexture!==null)if(Q.depthTexture.renderTarget===Q){let $=Q.depthTexture.clone();$.renderTarget=null,this.depthTexture=$}else this.depthTexture=Q.depthTexture;else this.depthTexture=null;return this.samples=Q.samples,this.multiview=Q.multiview,this.useArrayDepthTexture=Q.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class H9 extends VX{constructor(Q=1,$=1,Z={}){super(Q,$,Z);this.isWebGLRenderTarget=!0}}class NJ extends O8{constructor(Q=null,$=1,Z=1,J=1){super(null);this.isDataArrayTexture=!0,this.image={data:Q,width:$,height:Z,depth:J},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(Q){return super.copy(Q),this.wrapR=Q.wrapR,this}addLayerUpdate(Q){this.layerUpdates.add(Q)}clearLayerUpdates(){this.layerUpdates.clear()}}class zX extends O8{constructor(Q=null,$=1,Z=1,J=1){super(null);this.isData3DTexture=!0,this.image={data:Q,width:$,height:Z,depth:J},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(Q){return super.copy(Q),this.wrapR=Q.wrapR,this}}class S6{static{this.prototype.isMatrix4=!0}constructor(Q,$,Z,J,K,X,Y,W,U,q,N,F,H,G,V,k){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Q!==void 0)this.set(Q,$,Z,J,K,X,Y,W,U,q,N,F,H,G,V,k)}set(Q,$,Z,J,K,X,Y,W,U,q,N,F,H,G,V,k){let z=this.elements;return z[0]=Q,z[4]=$,z[8]=Z,z[12]=J,z[1]=K,z[5]=X,z[9]=Y,z[13]=W,z[2]=U,z[6]=q,z[10]=N,z[14]=F,z[3]=H,z[7]=G,z[11]=V,z[15]=k,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new S6().fromArray(this.elements)}copy(Q){let $=this.elements,Z=Q.elements;return $[0]=Z[0],$[1]=Z[1],$[2]=Z[2],$[3]=Z[3],$[4]=Z[4],$[5]=Z[5],$[6]=Z[6],$[7]=Z[7],$[8]=Z[8],$[9]=Z[9],$[10]=Z[10],$[11]=Z[11],$[12]=Z[12],$[13]=Z[13],$[14]=Z[14],$[15]=Z[15],this}copyPosition(Q){let $=this.elements,Z=Q.elements;return $[12]=Z[12],$[13]=Z[13],$[14]=Z[14],this}setFromMatrix3(Q){let $=Q.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(Q,$,Z){if(this.determinantAffine()===0)return Q.set(1,0,0),$.set(0,1,0),Z.set(0,0,1),this;return Q.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(Q,$,Z){return this.set(Q.x,$.x,Z.x,0,Q.y,$.y,Z.y,0,Q.z,$.z,Z.z,0,0,0,0,1),this}extractRotation(Q){if(Q.determinantAffine()===0)return this.identity();let $=this.elements,Z=Q.elements,J=1/FQ.setFromMatrixColumn(Q,0).length(),K=1/FQ.setFromMatrixColumn(Q,1).length(),X=1/FQ.setFromMatrixColumn(Q,2).length();return $[0]=Z[0]*J,$[1]=Z[1]*J,$[2]=Z[2]*J,$[3]=0,$[4]=Z[4]*K,$[5]=Z[5]*K,$[6]=Z[6]*K,$[7]=0,$[8]=Z[8]*X,$[9]=Z[9]*X,$[10]=Z[10]*X,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(Q){let $=this.elements,Z=Q.x,J=Q.y,K=Q.z,X=Math.cos(Z),Y=Math.sin(Z),W=Math.cos(J),U=Math.sin(J),q=Math.cos(K),N=Math.sin(K);if(Q.order==="XYZ"){let F=X*q,H=X*N,G=Y*q,V=Y*N;$[0]=W*q,$[4]=-W*N,$[8]=U,$[1]=H+G*U,$[5]=F-V*U,$[9]=-Y*W,$[2]=V-F*U,$[6]=G+H*U,$[10]=X*W}else if(Q.order==="YXZ"){let F=W*q,H=W*N,G=U*q,V=U*N;$[0]=F+V*Y,$[4]=G*Y-H,$[8]=X*U,$[1]=X*N,$[5]=X*q,$[9]=-Y,$[2]=H*Y-G,$[6]=V+F*Y,$[10]=X*W}else if(Q.order==="ZXY"){let F=W*q,H=W*N,G=U*q,V=U*N;$[0]=F-V*Y,$[4]=-X*N,$[8]=G+H*Y,$[1]=H+G*Y,$[5]=X*q,$[9]=V-F*Y,$[2]=-X*U,$[6]=Y,$[10]=X*W}else if(Q.order==="ZYX"){let F=X*q,H=X*N,G=Y*q,V=Y*N;$[0]=W*q,$[4]=G*U-H,$[8]=F*U+V,$[1]=W*N,$[5]=V*U+F,$[9]=H*U-G,$[2]=-U,$[6]=Y*W,$[10]=X*W}else if(Q.order==="YZX"){let F=X*W,H=X*U,G=Y*W,V=Y*U;$[0]=W*q,$[4]=V-F*N,$[8]=G*N+H,$[1]=N,$[5]=X*q,$[9]=-Y*q,$[2]=-U*q,$[6]=H*N+G,$[10]=F-V*N}else if(Q.order==="XZY"){let F=X*W,H=X*U,G=Y*W,V=Y*U;$[0]=W*q,$[4]=-N,$[8]=U*q,$[1]=F*N+V,$[5]=X*q,$[9]=H*N-G,$[2]=G*N-H,$[6]=Y*q,$[10]=V*N+F}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(Q){return this.compose(gF,Q,pF)}lookAt(Q,$,Z){let J=this.elements;if(a8.subVectors(Q,$),a8.lengthSq()===0)a8.z=1;if(a8.normalize(),F7.crossVectors(Z,a8),F7.lengthSq()===0){if(Math.abs(Z.z)===1)a8.x+=0.0001;else a8.z+=0.0001;a8.normalize(),F7.crossVectors(Z,a8)}return F7.normalize(),OZ.crossVectors(a8,F7),J[0]=F7.x,J[4]=OZ.x,J[8]=a8.x,J[1]=F7.y,J[5]=OZ.y,J[9]=a8.y,J[2]=F7.z,J[6]=OZ.z,J[10]=a8.z,this}multiply(Q){return this.multiplyMatrices(this,Q)}premultiply(Q){return this.multiplyMatrices(Q,this)}multiplyMatrices(Q,$){let Z=Q.elements,J=$.elements,K=this.elements,X=Z[0],Y=Z[4],W=Z[8],U=Z[12],q=Z[1],N=Z[5],F=Z[9],H=Z[13],G=Z[2],V=Z[6],k=Z[10],z=Z[14],E=Z[3],_=Z[7],I=Z[11],P=Z[15],A=J[0],C=J[4],L=J[8],M=J[12],j=J[1],x=J[5],B=J[9],w=J[13],v=J[2],y=J[6],p=J[10],m=J[14],f=J[3],o=J[7],u=J[11],n=J[15];return K[0]=X*A+Y*j+W*v+U*f,K[4]=X*C+Y*x+W*y+U*o,K[8]=X*L+Y*B+W*p+U*u,K[12]=X*M+Y*w+W*m+U*n,K[1]=q*A+N*j+F*v+H*f,K[5]=q*C+N*x+F*y+H*o,K[9]=q*L+N*B+F*p+H*u,K[13]=q*M+N*w+F*m+H*n,K[2]=G*A+V*j+k*v+z*f,K[6]=G*C+V*x+k*y+z*o,K[10]=G*L+V*B+k*p+z*u,K[14]=G*M+V*w+k*m+z*n,K[3]=E*A+_*j+I*v+P*f,K[7]=E*C+_*x+I*y+P*o,K[11]=E*L+_*B+I*p+P*u,K[15]=E*M+_*w+I*m+P*n,this}multiplyScalar(Q){let $=this.elements;return $[0]*=Q,$[4]*=Q,$[8]*=Q,$[12]*=Q,$[1]*=Q,$[5]*=Q,$[9]*=Q,$[13]*=Q,$[2]*=Q,$[6]*=Q,$[10]*=Q,$[14]*=Q,$[3]*=Q,$[7]*=Q,$[11]*=Q,$[15]*=Q,this}determinant(){let Q=this.elements,$=Q[0],Z=Q[4],J=Q[8],K=Q[12],X=Q[1],Y=Q[5],W=Q[9],U=Q[13],q=Q[2],N=Q[6],F=Q[10],H=Q[14],G=Q[3],V=Q[7],k=Q[11],z=Q[15],E=W*H-U*F,_=Y*H-U*N,I=Y*F-W*N,P=X*H-U*q,A=X*F-W*q,C=X*N-Y*q;return $*(V*E-k*_+z*I)-Z*(G*E-k*P+z*A)+J*(G*_-V*P+z*C)-K*(G*I-V*A+k*C)}determinantAffine(){let Q=this.elements,$=Q[0],Z=Q[4],J=Q[8],K=Q[1],X=Q[5],Y=Q[9],W=Q[2],U=Q[6],q=Q[10];return $*(X*q-Y*U)-Z*(K*q-Y*W)+J*(K*U-X*W)}transpose(){let Q=this.elements,$;return $=Q[1],Q[1]=Q[4],Q[4]=$,$=Q[2],Q[2]=Q[8],Q[8]=$,$=Q[6],Q[6]=Q[9],Q[9]=$,$=Q[3],Q[3]=Q[12],Q[12]=$,$=Q[7],Q[7]=Q[13],Q[13]=$,$=Q[11],Q[11]=Q[14],Q[14]=$,this}setPosition(Q,$,Z){let J=this.elements;if(Q.isVector3)J[12]=Q.x,J[13]=Q.y,J[14]=Q.z;else J[12]=Q,J[13]=$,J[14]=Z;return this}invert(){let Q=this.elements,$=Q[0],Z=Q[1],J=Q[2],K=Q[3],X=Q[4],Y=Q[5],W=Q[6],U=Q[7],q=Q[8],N=Q[9],F=Q[10],H=Q[11],G=Q[12],V=Q[13],k=Q[14],z=Q[15],E=$*Y-Z*X,_=$*W-J*X,I=$*U-K*X,P=Z*W-J*Y,A=Z*U-K*Y,C=J*U-K*W,L=q*V-N*G,M=q*k-F*G,j=q*z-H*G,x=N*k-F*V,B=N*z-H*V,w=F*z-H*k,v=E*w-_*B+I*x+P*j-A*M+C*L;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/v;return Q[0]=(Y*w-W*B+U*x)*y,Q[1]=(J*B-Z*w-K*x)*y,Q[2]=(V*C-k*A+z*P)*y,Q[3]=(F*A-N*C-H*P)*y,Q[4]=(W*j-X*w-U*M)*y,Q[5]=($*w-J*j+K*M)*y,Q[6]=(k*I-G*C-z*_)*y,Q[7]=(q*C-F*I+H*_)*y,Q[8]=(X*B-Y*j+U*L)*y,Q[9]=(Z*j-$*B-K*L)*y,Q[10]=(G*A-V*I+z*E)*y,Q[11]=(N*I-q*A-H*E)*y,Q[12]=(Y*M-X*x-W*L)*y,Q[13]=($*x-Z*M+J*L)*y,Q[14]=(V*_-G*P-k*E)*y,Q[15]=(q*P-N*_+F*E)*y,this}scale(Q){let $=this.elements,Z=Q.x,J=Q.y,K=Q.z;return $[0]*=Z,$[4]*=J,$[8]*=K,$[1]*=Z,$[5]*=J,$[9]*=K,$[2]*=Z,$[6]*=J,$[10]*=K,$[3]*=Z,$[7]*=J,$[11]*=K,this}getMaxScaleOnAxis(){let Q=this.elements,$=Q[0]*Q[0]+Q[1]*Q[1]+Q[2]*Q[2],Z=Q[4]*Q[4]+Q[5]*Q[5]+Q[6]*Q[6],J=Q[8]*Q[8]+Q[9]*Q[9]+Q[10]*Q[10];return Math.sqrt(Math.max($,Z,J))}makeTranslation(Q,$,Z){if(Q.isVector3)this.set(1,0,0,Q.x,0,1,0,Q.y,0,0,1,Q.z,0,0,0,1);else this.set(1,0,0,Q,0,1,0,$,0,0,1,Z,0,0,0,1);return this}makeRotationX(Q){let $=Math.cos(Q),Z=Math.sin(Q);return this.set(1,0,0,0,0,$,-Z,0,0,Z,$,0,0,0,0,1),this}makeRotationY(Q){let $=Math.cos(Q),Z=Math.sin(Q);return this.set($,0,Z,0,0,1,0,0,-Z,0,$,0,0,0,0,1),this}makeRotationZ(Q){let $=Math.cos(Q),Z=Math.sin(Q);return this.set($,-Z,0,0,Z,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(Q,$){let Z=Math.cos($),J=Math.sin($),K=1-Z,X=Q.x,Y=Q.y,W=Q.z,U=K*X,q=K*Y;return this.set(U*X+Z,U*Y-J*W,U*W+J*Y,0,U*Y+J*W,q*Y+Z,q*W-J*X,0,U*W-J*Y,q*W+J*X,K*W*W+Z,0,0,0,0,1),this}makeScale(Q,$,Z){return this.set(Q,0,0,0,0,$,0,0,0,0,Z,0,0,0,0,1),this}makeShear(Q,$,Z,J,K,X){return this.set(1,Z,K,0,Q,1,X,0,$,J,1,0,0,0,0,1),this}compose(Q,$,Z){let J=this.elements,K=$._x,X=$._y,Y=$._z,W=$._w,U=K+K,q=X+X,N=Y+Y,F=K*U,H=K*q,G=K*N,V=X*q,k=X*N,z=Y*N,E=W*U,_=W*q,I=W*N,P=Z.x,A=Z.y,C=Z.z;return J[0]=(1-(V+z))*P,J[1]=(H+I)*P,J[2]=(G-_)*P,J[3]=0,J[4]=(H-I)*A,J[5]=(1-(F+z))*A,J[6]=(k+E)*A,J[7]=0,J[8]=(G+_)*C,J[9]=(k-E)*C,J[10]=(1-(F+V))*C,J[11]=0,J[12]=Q.x,J[13]=Q.y,J[14]=Q.z,J[15]=1,this}decompose(Q,$,Z){let J=this.elements;Q.x=J[12],Q.y=J[13],Q.z=J[14];let K=this.determinantAffine();if(K===0)return Z.set(1,1,1),$.identity(),this;let X=FQ.set(J[0],J[1],J[2]).length(),Y=FQ.set(J[4],J[5],J[6]).length(),W=FQ.set(J[8],J[9],J[10]).length();if(K<0)X=-X;D9.copy(this);let U=1/X,q=1/Y,N=1/W;return D9.elements[0]*=U,D9.elements[1]*=U,D9.elements[2]*=U,D9.elements[4]*=q,D9.elements[5]*=q,D9.elements[6]*=q,D9.elements[8]*=N,D9.elements[9]*=N,D9.elements[10]*=N,$.setFromRotationMatrix(D9),Z.x=X,Z.y=Y,Z.z=W,this}makePerspective(Q,$,Z,J,K,X,Y=2000,W=!1){let U=this.elements,q=2*K/($-Q),N=2*K/(Z-J),F=($+Q)/($-Q),H=(Z+J)/(Z-J),G,V;if(W)G=K/(X-K),V=X*K/(X-K);else if(Y===2000)G=-(X+K)/(X-K),V=-2*X*K/(X-K);else if(Y===2001)G=-X/(X-K),V=-X*K/(X-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return U[0]=q,U[4]=0,U[8]=F,U[12]=0,U[1]=0,U[5]=N,U[9]=H,U[13]=0,U[2]=0,U[6]=0,U[10]=G,U[14]=V,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(Q,$,Z,J,K,X,Y=2000,W=!1){let U=this.elements,q=2/($-Q),N=2/(Z-J),F=-($+Q)/($-Q),H=-(Z+J)/(Z-J),G,V;if(W)G=1/(X-K),V=X/(X-K);else if(Y===2000)G=-2/(X-K),V=-(X+K)/(X-K);else if(Y===2001)G=-1/(X-K),V=-K/(X-K);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return U[0]=q,U[4]=0,U[8]=0,U[12]=F,U[1]=0,U[5]=N,U[9]=0,U[13]=H,U[2]=0,U[6]=0,U[10]=G,U[14]=V,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(Q){let $=this.elements,Z=Q.elements;for(let J=0;J<16;J++)if($[J]!==Z[J])return!1;return!0}fromArray(Q,$=0){for(let Z=0;Z<16;Z++)this.elements[Z]=Q[Z+$];return this}toArray(Q=[],$=0){let Z=this.elements;return Q[$]=Z[0],Q[$+1]=Z[1],Q[$+2]=Z[2],Q[$+3]=Z[3],Q[$+4]=Z[4],Q[$+5]=Z[5],Q[$+6]=Z[6],Q[$+7]=Z[7],Q[$+8]=Z[8],Q[$+9]=Z[9],Q[$+10]=Z[10],Q[$+11]=Z[11],Q[$+12]=Z[12],Q[$+13]=Z[13],Q[$+14]=Z[14],Q[$+15]=Z[15],Q}}var FQ=new T,D9=new S6,gF=new T(0,0,0),pF=new T(1,1,1),F7=new T,OZ=new T,a8=new T,SY=new S6,jY=new F9;class E8{constructor(Q=0,$=0,Z=0,J=E8.DEFAULT_ORDER){this.isEuler=!0,this._x=Q,this._y=$,this._z=Z,this._order=J}get x(){return this._x}set x(Q){this._x=Q,this._onChangeCallback()}get y(){return this._y}set y(Q){this._y=Q,this._onChangeCallback()}get z(){return this._z}set z(Q){this._z=Q,this._onChangeCallback()}get order(){return this._order}set order(Q){this._order=Q,this._onChangeCallback()}set(Q,$,Z,J=this._order){return this._x=Q,this._y=$,this._z=Z,this._order=J,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(Q){return this._x=Q._x,this._y=Q._y,this._z=Q._z,this._order=Q._order,this._onChangeCallback(),this}setFromRotationMatrix(Q,$=this._order,Z=!0){let J=Q.elements,K=J[0],X=J[4],Y=J[8],W=J[1],U=J[5],q=J[9],N=J[2],F=J[6],H=J[10];switch($){case"XYZ":if(this._y=Math.asin(V6(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-q,H),this._z=Math.atan2(-X,K);else this._x=Math.atan2(F,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-V6(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(Y,H),this._z=Math.atan2(W,U);else this._y=Math.atan2(-N,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(V6(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-N,H),this._z=Math.atan2(-X,U);else this._y=0,this._z=Math.atan2(W,K);break;case"ZYX":if(this._y=Math.asin(-V6(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(F,H),this._z=Math.atan2(W,K);else this._x=0,this._z=Math.atan2(-X,U);break;case"YZX":if(this._z=Math.asin(V6(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-q,U),this._y=Math.atan2(-N,K);else this._x=0,this._y=Math.atan2(Y,H);break;case"XZY":if(this._z=Math.asin(-V6(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(F,U),this._y=Math.atan2(Y,K);else this._x=Math.atan2(-q,H),this._y=0;break;default:$6("Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,Z===!0)this._onChangeCallback();return this}setFromQuaternion(Q,$,Z){return SY.makeRotationFromQuaternion(Q),this.setFromRotationMatrix(SY,$,Z)}setFromVector3(Q,$=this._order){return this.set(Q.x,Q.y,Q.z,$)}reorder(Q){return jY.setFromEuler(this),this.setFromQuaternion(jY,Q)}equals(Q){return Q._x===this._x&&Q._y===this._y&&Q._z===this._z&&Q._order===this._order}fromArray(Q){if(this._x=Q[0],this._y=Q[1],this._z=Q[2],Q[3]!==void 0)this._order=Q[3];return this._onChangeCallback(),this}toArray(Q=[],$=0){return Q[$]=this._x,Q[$+1]=this._y,Q[$+2]=this._z,Q[$+3]=this._order,Q}_onChange(Q){return this._onChangeCallback=Q,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}E8.DEFAULT_ORDER="XYZ";class x${constructor(){this.mask=1}set(Q){this.mask=(1<<Q|0)>>>0}enable(Q){this.mask|=1<<Q|0}enableAll(){this.mask=-1}toggle(Q){this.mask^=1<<Q|0}disable(Q){this.mask&=~(1<<Q|0)}disableAll(){this.mask=0}test(Q){return(this.mask&Q.mask)!==0}isEnabled(Q){return(this.mask&(1<<Q|0))!==0}}var mF=0,wY=new T,HQ=new F9,r9=new S6,MZ=new T,q$=new T,uF=new T,lF=new F9,vY=new T(1,0,0),yY=new T(0,1,0),fY=new T(0,0,1),hY={type:"added"},dF={type:"removed"},GQ={type:"childadded",child:null},hK={type:"childremoved",child:null},xK=!0,bK=!0;class L8 extends h9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:mF++}),this.uuid=X7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=L8.DEFAULT_UP.clone();let Q=new T,$=new E8,Z=new F9,J=new T(1,1,1);function K(){Z.setFromEuler($,!1)}function X(){$.setFromQuaternion(Z,void 0,!1)}$._onChange(K),Z._onChange(X),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:Q},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:J},modelViewMatrix:{value:new S6},normalMatrix:{value:new q6}}),this.matrix=new S6,this.matrixWorld=new S6,this.matrixAutoUpdate=xK,this.matrixWorldAutoUpdate=bK,this.matrixWorldNeedsUpdate=!1,this.layers=new x$,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(Q){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(Q),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(Q){return this.quaternion.premultiply(Q),this}setRotationFromAxisAngle(Q,$){this.quaternion.setFromAxisAngle(Q,$)}setRotationFromEuler(Q){this.quaternion.setFromEuler(Q,!0)}setRotationFromMatrix(Q){this.quaternion.setFromRotationMatrix(Q)}setRotationFromQuaternion(Q){this.quaternion.copy(Q)}rotateOnAxis(Q,$){return HQ.setFromAxisAngle(Q,$),this.quaternion.multiply(HQ),this}rotateOnWorldAxis(Q,$){return HQ.setFromAxisAngle(Q,$),this.quaternion.premultiply(HQ),this}rotateX(Q){return this.rotateOnAxis(vY,Q)}rotateY(Q){return this.rotateOnAxis(yY,Q)}rotateZ(Q){return this.rotateOnAxis(fY,Q)}translateOnAxis(Q,$){return wY.copy(Q).applyQuaternion(this.quaternion),this.position.add(wY.multiplyScalar($)),this}translateX(Q){return this.translateOnAxis(vY,Q)}translateY(Q){return this.translateOnAxis(yY,Q)}translateZ(Q){return this.translateOnAxis(fY,Q)}localToWorld(Q){return this.updateWorldMatrix(!0,!1),Q.applyMatrix4(this.matrixWorld)}worldToLocal(Q){return this.updateWorldMatrix(!0,!1),Q.applyMatrix4(r9.copy(this.matrixWorld).invert())}lookAt(Q,$,Z){if(Q.isVector3)MZ.copy(Q);else MZ.set(Q,$,Z);let J=this.parent;if(this.updateWorldMatrix(!0,!1),q$.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)r9.lookAt(q$,MZ,this.up);else r9.lookAt(MZ,q$,this.up);if(this.quaternion.setFromRotationMatrix(r9),J)r9.extractRotation(J.matrixWorld),HQ.setFromRotationMatrix(r9),this.quaternion.premultiply(HQ.invert())}add(Q){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(Q===this)return t0("Object3D.add: object can't be added as a child of itself.",Q),this;if(Q&&Q.isObject3D)Q.removeFromParent(),Q.parent=this,this.children.push(Q),Q.dispatchEvent(hY),GQ.child=Q,this.dispatchEvent(GQ),GQ.child=null;else t0("Object3D.add: object not an instance of THREE.Object3D.",Q);return this}remove(Q){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let $=this.children.indexOf(Q);if($!==-1)Q.parent=null,this.children.splice($,1),Q.dispatchEvent(dF),hK.child=Q,this.dispatchEvent(hK),hK.child=null;return this}removeFromParent(){let Q=this.parent;if(Q!==null)Q.remove(this);return this}clear(){return this.remove(...this.children)}attach(Q){if(this.updateWorldMatrix(!0,!1),r9.copy(this.matrixWorld).invert(),Q.parent!==null)Q.parent.updateWorldMatrix(!0,!1),r9.multiply(Q.parent.matrixWorld);return Q.applyMatrix4(r9),Q.removeFromParent(),Q.parent=this,this.children.push(Q),Q.updateWorldMatrix(!1,!0),Q.dispatchEvent(hY),GQ.child=Q,this.dispatchEvent(GQ),GQ.child=null,this}getObjectById(Q){return this.getObjectByProperty("id",Q)}getObjectByName(Q){return this.getObjectByProperty("name",Q)}getObjectByProperty(Q,$){if(this[Q]===$)return this;for(let Z=0,J=this.children.length;Z<J;Z++){let X=this.children[Z].getObjectByProperty(Q,$);if(X!==void 0)return X}return}getObjectsByProperty(Q,$,Z=[]){if(this[Q]===$)Z.push(this);let J=this.children;for(let K=0,X=J.length;K<X;K++)J[K].getObjectsByProperty(Q,$,Z);return Z}getWorldPosition(Q){return this.updateWorldMatrix(!0,!1),Q.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(Q){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(q$,Q,uF),Q}getWorldScale(Q){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(q$,lF,Q),Q}getWorldDirection(Q){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return Q.set($[8],$[9],$[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(Q){Q(this);let $=this.children;for(let Z=0,J=$.length;Z<J;Z++)$[Z].traverse(Q)}traverseVisible(Q){if(this.visible===!1)return;Q(this);let $=this.children;for(let Z=0,J=$.length;Z<J;Z++)$[Z].traverseVisible(Q)}traverseAncestors(Q){let $=this.parent;if($!==null)Q($),$.traverseAncestors(Q)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let Q=this.pivot;if(Q!==null){let{x:$,y:Z,z:J}=Q,K=this.matrix.elements;K[12]+=$-K[0]*$-K[4]*Z-K[8]*J,K[13]+=Z-K[1]*$-K[5]*Z-K[9]*J,K[14]+=J-K[2]*$-K[6]*Z-K[10]*J}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(Q){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Q){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Q=!0}let $=this.children;for(let Z=0,J=$.length;Z<J;Z++)$[Z].updateMatrixWorld(Q)}updateWorldMatrix(Q,$,Z=!1){let J=this.parent;if(Q===!0&&J!==null){if(J.updateWorldMatrix(!0,!1)===!0)Z=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Z){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Z=!0}if($===!0){let K=this.children;for(let X=0,Y=K.length;X<Y;X++)K[X].updateWorldMatrix(!1,!0,Z)}return Z}toJSON(Q){let $=Q===void 0||typeof Q==="string",Z={};if($)Q={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let J={};if(J.uuid=this.uuid,J.type=this.type,J.name=this.name,J.castShadow=this.castShadow,J.receiveShadow=this.receiveShadow,J.visible=this.visible,J.frustumCulled=this.frustumCulled,J.renderOrder=this.renderOrder,J.static=this.static,J.matrixAutoUpdate=this.matrixAutoUpdate,J.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)J.userData=this.userData;if(J.layers=this.layers.mask,J.matrix=this.matrix.toArray(),J.up=this.up.toArray(),this.pivot!==null)J.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)J.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)J.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)J.count=this.count;if(this.isInstancedMesh){if(J.type="InstancedMesh",J.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)J.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)J.morphTexture=this.morphTexture.toJSON(Q)}if(this.isBatchedMesh){if(J.type="BatchedMesh",J.perObjectFrustumCulled=this.perObjectFrustumCulled,J.sortObjects=this.sortObjects,J.drawRanges=this._drawRanges,J.reservedRanges=this._reservedRanges,J.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),J.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),J.availableInstanceIds=this._availableInstanceIds.slice(),J.availableGeometryIds=this._availableGeometryIds.slice(),J.nextIndexStart=this._nextIndexStart,J.nextVertexStart=this._nextVertexStart,J.geometryCount=this._geometryCount,J.maxInstanceCount=this._maxInstanceCount,J.maxVertexCount=this._maxVertexCount,J.maxIndexCount=this._maxIndexCount,J.geometryInitialized=this._geometryInitialized,J.matricesTexture=this._matricesTexture.toJSON(Q),J.indirectTexture=this._indirectTexture.toJSON(Q),this._colorsTexture!==null)J.colorsTexture=this._colorsTexture.toJSON(Q);if(this.boundingSphere!==null)J.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)J.boundingBox=this.boundingBox.toJSON()}function K(Y,W){if(Y[W.uuid]===void 0)Y[W.uuid]=W.toJSON(Q);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)J.background=this.background.toJSON();else if(this.background.isTexture)J.background=this.background.toJSON(Q).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)J.environment=this.environment.toJSON(Q).uuid}else if(this.isMesh||this.isLine||this.isPoints){J.geometry=K(Q.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let W=Y.shapes;if(Array.isArray(W))for(let U=0,q=W.length;U<q;U++){let N=W[U];K(Q.shapes,N)}else K(Q.shapes,W)}}if(this.isSkinnedMesh){if(J.bindMode=this.bindMode,J.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(Q.skeletons,this.skeleton),J.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let W=0,U=this.material.length;W<U;W++)Y.push(K(Q.materials,this.material[W]));J.material=Y}else J.material=K(Q.materials,this.material);if(this.children.length>0){J.children=[];for(let Y=0;Y<this.children.length;Y++)J.children.push(this.children[Y].toJSON(Q).object)}if(this.animations.length>0){J.animations=[];for(let Y=0;Y<this.animations.length;Y++){let W=this.animations[Y];J.animations.push(K(Q.animations,W))}}if($){let Y=X(Q.geometries),W=X(Q.materials),U=X(Q.textures),q=X(Q.images),N=X(Q.shapes),F=X(Q.skeletons),H=X(Q.animations),G=X(Q.nodes);if(Y.length>0)Z.geometries=Y;if(W.length>0)Z.materials=W;if(U.length>0)Z.textures=U;if(q.length>0)Z.images=q;if(N.length>0)Z.shapes=N;if(F.length>0)Z.skeletons=F;if(H.length>0)Z.animations=H;if(G.length>0)Z.nodes=G}return Z.object=J,Z;function X(Y){let W=[];for(let U in Y){let q=Y[U];delete q.metadata,W.push(q)}return W}}clone(Q){return new this.constructor().copy(this,Q)}copy(Q,$=!0){if(this.name=Q.name,this.up.copy(Q.up),this.position.copy(Q.position),this.rotation.order=Q.rotation.order,this.quaternion.copy(Q.quaternion),this.scale.copy(Q.scale),this.pivot=Q.pivot!==null?Q.pivot.clone():null,this.matrix.copy(Q.matrix),this.matrixWorld.copy(Q.matrixWorld),this.matrixAutoUpdate=Q.matrixAutoUpdate,this.matrixWorldAutoUpdate=Q.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=Q.matrixWorldNeedsUpdate,this.layers.mask=Q.layers.mask,this.visible=Q.visible,this.castShadow=Q.castShadow,this.receiveShadow=Q.receiveShadow,this.frustumCulled=Q.frustumCulled,this.renderOrder=Q.renderOrder,this.static=Q.static,this.animations=Q.animations.slice(),this.userData=JSON.parse(JSON.stringify(Q.userData)),$===!0)for(let Z=0;Z<Q.children.length;Z++){let J=Q.children[Z];this.add(J.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return v9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xK}static set DEFAULT_MATRIX_AUTO_UPDATE(Q){v9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xK=Q}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return v9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bK}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(Q){v9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bK=Q}}L8.DEFAULT_UP=new T(0,1,0);class X6 extends L8{constructor(){super();this.isGroup=!0,this.type="Group"}}var cF={type:"move"};class b${constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new X6,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new X6,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new X6,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(Q){if(this._targetRay!==null)this._targetRay.dispatchEvent(Q);if(this._grip!==null)this._grip.dispatchEvent(Q);if(this._hand!==null)this._hand.dispatchEvent(Q);return this}connect(Q){if(Q&&Q.hand){let $=this._hand;if($)for(let Z of Q.hand.values())this._getHandJoint($,Z)}return this.dispatchEvent({type:"connected",data:Q}),this}disconnect(Q){if(this.dispatchEvent({type:"disconnected",data:Q}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(Q,$,Z){let J=null,K=null,X=null,Y=this._targetRay,W=this._grip,U=this._hand;if(Q&&$.session.visibilityState!=="visible-blurred"){if(U&&Q.hand){X=!0;for(let V of Q.hand.values()){let k=$.getJointPose(V,Z),z=this._getHandJoint(U,V);if(k!==null)z.matrix.fromArray(k.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.matrixWorldNeedsUpdate=!0,z.jointRadius=k.radius;z.visible=k!==null}let q=U.joints["index-finger-tip"],N=U.joints["thumb-tip"],F=q.position.distanceTo(N.position),H=0.02,G=0.005;if(U.inputState.pinching&&F>H+G)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:Q.handedness,target:this});else if(!U.inputState.pinching&&F<=H-G)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:Q.handedness,target:this})}else if(W!==null&&Q.gripSpace){if(K=$.getPose(Q.gripSpace,Z),K!==null){if(W.matrix.fromArray(K.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,K.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(K.linearVelocity);else W.hasLinearVelocity=!1;if(K.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(K.angularVelocity);else W.hasAngularVelocity=!1;if(W.eventsEnabled)W.dispatchEvent({type:"gripUpdated",data:Q,target:this})}}if(Y!==null){if(J=$.getPose(Q.targetRaySpace,Z),J===null&&K!==null)J=K;if(J!==null){if(Y.matrix.fromArray(J.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,J.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(J.linearVelocity);else Y.hasLinearVelocity=!1;if(J.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(J.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(cF)}}}if(Y!==null)Y.visible=J!==null;if(W!==null)W.visible=K!==null;if(U!==null)U.visible=X!==null;return this}_getHandJoint(Q,$){if(Q.joints[$.jointName]===void 0){let Z=new X6;Z.matrixAutoUpdate=!1,Z.visible=!1,Q.joints[$.jointName]=Z,Q.add(Z)}return Q.joints[$.jointName]}}var HU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},B9={h:0,s:0,l:0},f7={h:0,s:0,l:0};function gK(Q,$,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return Q+($-Q)*6*Z;if(Z<0.5)return $;if(Z<0.6666666666666666)return Q+($-Q)*6*(0.6666666666666666-Z);return Q}class U6{constructor(Q,$,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(Q,$,Z)}set(Q,$,Z){if($===void 0&&Z===void 0){let J=Q;if(J&&J.isColor)this.copy(J);else if(typeof J==="number")this.setHex(J);else if(typeof J==="string")this.setStyle(J)}else this.setRGB(Q,$,Z);return this}setScalar(Q){return this.r=Q,this.g=Q,this.b=Q,this}setHex(Q,$="srgb"){return Q=Math.floor(Q),this.r=(Q>>16&255)/255,this.g=(Q>>8&255)/255,this.b=(Q&255)/255,I6.colorSpaceToWorking(this,$),this}setRGB(Q,$,Z,J=I6.workingColorSpace){return this.r=Q,this.g=$,this.b=Z,I6.colorSpaceToWorking(this,J),this}setHSL(Q,$,Z,J=I6.workingColorSpace){if(Q=NX(Q,1),$=V6($,0,1),Z=V6(Z,0,1),$===0)this.r=this.g=this.b=Z;else{let K=Z<=0.5?Z*(1+$):Z+$-Z*$,X=2*Z-K;this.r=gK(X,K,Q+0.3333333333333333),this.g=gK(X,K,Q),this.b=gK(X,K,Q-0.3333333333333333)}return I6.colorSpaceToWorking(this,J),this}setStyle(Q,$="srgb"){function Z(K){if(K===void 0)return;if(parseFloat(K)<1)$6("Color: Alpha component of "+Q+" will be ignored.")}let J;if(J=/^(\w+)\(([^\)]*)\)/.exec(Q)){let K,X=J[1],Y=J[2];switch(X){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return Z(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,$);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return Z(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,$);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return Z(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,$);break;default:$6("Color: Unknown color model "+Q)}}else if(J=/^\#([A-Fa-f\d]+)$/.exec(Q)){let K=J[1],X=K.length;if(X===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,$);else if(X===6)return this.setHex(parseInt(K,16),$);else $6("Color: Invalid hex color "+Q)}else if(Q&&Q.length>0)return this.setColorName(Q,$);return this}setColorName(Q,$="srgb"){let Z=HU[Q.toLowerCase()];if(Z!==void 0)this.setHex(Z,$);else $6("Color: Unknown color "+Q);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(Q){return this.r=Q.r,this.g=Q.g,this.b=Q.b,this}copySRGBToLinear(Q){return this.r=Z7(Q.r),this.g=Z7(Q.g),this.b=Z7(Q.b),this}copyLinearToSRGB(Q){return this.r=AQ(Q.r),this.g=AQ(Q.g),this.b=AQ(Q.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(Q="srgb"){return I6.workingToColorSpace(T8.copy(this),Q),Math.round(V6(T8.r*255,0,255))*65536+Math.round(V6(T8.g*255,0,255))*256+Math.round(V6(T8.b*255,0,255))}getHexString(Q="srgb"){return("000000"+this.getHex(Q).toString(16)).slice(-6)}getHSL(Q,$=I6.workingColorSpace){I6.workingToColorSpace(T8.copy(this),$);let{r:Z,g:J,b:K}=T8,X=Math.max(Z,J,K),Y=Math.min(Z,J,K),W,U,q=(Y+X)/2;if(Y===X)W=0,U=0;else{let N=X-Y;switch(U=q<=0.5?N/(X+Y):N/(2-X-Y),X){case Z:W=(J-K)/N+(J<K?6:0);break;case J:W=(K-Z)/N+2;break;case K:W=(Z-J)/N+4;break}W/=6}return Q.h=W,Q.s=U,Q.l=q,Q}getRGB(Q,$=I6.workingColorSpace){return I6.workingToColorSpace(T8.copy(this),$),Q.r=T8.r,Q.g=T8.g,Q.b=T8.b,Q}getStyle(Q="srgb"){I6.workingToColorSpace(T8.copy(this),Q);let{r:$,g:Z,b:J}=T8;if(Q!=="srgb")return`color(${Q} ${$.toFixed(3)} ${Z.toFixed(3)} ${J.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(Z*255)},${Math.round(J*255)})`}offsetHSL(Q,$,Z){return this.getHSL(B9),this.setHSL(B9.h+Q,B9.s+$,B9.l+Z)}add(Q){return this.r+=Q.r,this.g+=Q.g,this.b+=Q.b,this}addColors(Q,$){return this.r=Q.r+$.r,this.g=Q.g+$.g,this.b=Q.b+$.b,this}addScalar(Q){return this.r+=Q,this.g+=Q,this.b+=Q,this}sub(Q){return this.r=Math.max(0,this.r-Q.r),this.g=Math.max(0,this.g-Q.g),this.b=Math.max(0,this.b-Q.b),this}multiply(Q){return this.r*=Q.r,this.g*=Q.g,this.b*=Q.b,this}multiplyScalar(Q){return this.r*=Q,this.g*=Q,this.b*=Q,this}lerp(Q,$){return this.r+=(Q.r-this.r)*$,this.g+=(Q.g-this.g)*$,this.b+=(Q.b-this.b)*$,this}lerpColors(Q,$,Z){return this.r=Q.r+($.r-Q.r)*Z,this.g=Q.g+($.g-Q.g)*Z,this.b=Q.b+($.b-Q.b)*Z,this}lerpHSL(Q,$){if(this.getHSL(B9),Q.getHSL(f7),B9.s===0)B9.h=f7.h;if(f7.s===0)f7.h=B9.h;let Z=D$(B9.h,f7.h,$),J=D$(B9.s,f7.s,$),K=D$(B9.l,f7.l,$);return this.setHSL(Z,J,K),this}setFromVector3(Q){return this.r=Q.x,this.g=Q.y,this.b=Q.z,this}applyMatrix3(Q){let $=this.r,Z=this.g,J=this.b,K=Q.elements;return this.r=K[0]*$+K[3]*Z+K[6]*J,this.g=K[1]*$+K[4]*Z+K[7]*J,this.b=K[2]*$+K[5]*Z+K[8]*J,this}equals(Q){return Q.r===this.r&&Q.g===this.g&&Q.b===this.b}fromArray(Q,$=0){return this.r=Q[$],this.g=Q[$+1],this.b=Q[$+2],this}toArray(Q=[],$=0){return Q[$]=this.r,Q[$+1]=this.g,Q[$+2]=this.b,Q}fromBufferAttribute(Q,$){return this.r=Q.getX($),this.g=Q.getY($),this.b=Q.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var T8=new U6;U6.NAMES=HU;class bQ extends L8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new E8,this.environmentIntensity=1,this.environmentRotation=new E8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(Q,$){return super.copy(Q,$),this.background=Q.background!==null?Q.background.clone():null,this.environment=Q.environment!==null?Q.environment.clone():null,this.fog=Q.fog!==null?Q.fog.clone():null,this.backgroundBlurriness=Q.backgroundBlurriness,this.backgroundIntensity=Q.backgroundIntensity,this.backgroundRotation.copy(Q.backgroundRotation),this.environmentIntensity=Q.environmentIntensity,this.environmentRotation.copy(Q.environmentRotation),this.overrideMaterial=Q.overrideMaterial!==null?Q.overrideMaterial.clone():null,this.matrixAutoUpdate=Q.matrixAutoUpdate,this}toJSON(Q){let $=super.toJSON(Q);if(this.fog!==null)$.object.fog=this.fog.toJSON();return $.object.backgroundBlurriness=this.backgroundBlurriness,$.object.backgroundIntensity=this.backgroundIntensity,$.object.backgroundRotation=this.backgroundRotation.toArray(),$.object.environmentIntensity=this.environmentIntensity,$.object.environmentRotation=this.environmentRotation.toArray(),$}}var O9=new T,t9=new T,pK=new T,e9=new T,VQ=new T,zQ=new T,xY=new T,mK=new T,uK=new T,lK=new T,dK=new d6,cK=new d6,sK=new d6;class w9{constructor(Q=new T,$=new T,Z=new T){this.a=Q,this.b=$,this.c=Z}static getNormal(Q,$,Z,J){J.subVectors(Z,$),O9.subVectors(Q,$),J.cross(O9);let K=J.lengthSq();if(K>0)return J.multiplyScalar(1/Math.sqrt(K));return J.set(0,0,0)}static getBarycoord(Q,$,Z,J,K){O9.subVectors(J,$),t9.subVectors(Z,$),pK.subVectors(Q,$);let X=O9.dot(O9),Y=O9.dot(t9),W=O9.dot(pK),U=t9.dot(t9),q=t9.dot(pK),N=X*U-Y*Y;if(N===0)return K.set(0,0,0),null;let F=1/N,H=(U*W-Y*q)*F,G=(X*q-Y*W)*F;return K.set(1-H-G,G,H)}static containsPoint(Q,$,Z,J){if(this.getBarycoord(Q,$,Z,J,e9)===null)return!1;return e9.x>=0&&e9.y>=0&&e9.x+e9.y<=1}static getInterpolation(Q,$,Z,J,K,X,Y,W){if(this.getBarycoord(Q,$,Z,J,e9)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(K,e9.x),W.addScaledVector(X,e9.y),W.addScaledVector(Y,e9.z),W}static getInterpolatedAttribute(Q,$,Z,J,K,X){return dK.setScalar(0),cK.setScalar(0),sK.setScalar(0),dK.fromBufferAttribute(Q,$),cK.fromBufferAttribute(Q,Z),sK.fromBufferAttribute(Q,J),X.setScalar(0),X.addScaledVector(dK,K.x),X.addScaledVector(cK,K.y),X.addScaledVector(sK,K.z),X}static isFrontFacing(Q,$,Z,J){return O9.subVectors(Z,$),t9.subVectors(Q,$),O9.cross(t9).dot(J)<0}set(Q,$,Z){return this.a.copy(Q),this.b.copy($),this.c.copy(Z),this}setFromPointsAndIndices(Q,$,Z,J){return this.a.copy(Q[$]),this.b.copy(Q[Z]),this.c.copy(Q[J]),this}setFromAttributeAndIndices(Q,$,Z,J){return this.a.fromBufferAttribute(Q,$),this.b.fromBufferAttribute(Q,Z),this.c.fromBufferAttribute(Q,J),this}clone(){return new this.constructor().copy(this)}copy(Q){return this.a.copy(Q.a),this.b.copy(Q.b),this.c.copy(Q.c),this}getArea(){return O9.subVectors(this.c,this.b),t9.subVectors(this.a,this.b),O9.cross(t9).length()*0.5}getMidpoint(Q){return Q.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(Q){return w9.getNormal(this.a,this.b,this.c,Q)}getPlane(Q){return Q.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(Q,$){return w9.getBarycoord(Q,this.a,this.b,this.c,$)}getInterpolation(Q,$,Z,J,K){return w9.getInterpolation(Q,this.a,this.b,this.c,$,Z,J,K)}containsPoint(Q){return w9.containsPoint(Q,this.a,this.b,this.c)}isFrontFacing(Q){return w9.isFrontFacing(this.a,this.b,this.c,Q)}intersectsBox(Q){return Q.intersectsTriangle(this)}closestPointToPoint(Q,$){let Z=this.a,J=this.b,K=this.c,X,Y;VQ.subVectors(J,Z),zQ.subVectors(K,Z),mK.subVectors(Q,Z);let W=VQ.dot(mK),U=zQ.dot(mK);if(W<=0&&U<=0)return $.copy(Z);uK.subVectors(Q,J);let q=VQ.dot(uK),N=zQ.dot(uK);if(q>=0&&N<=q)return $.copy(J);let F=W*N-q*U;if(F<=0&&W>=0&&q<=0&&W-q>0)return X=W/(W-q),$.copy(Z).addScaledVector(VQ,X);lK.subVectors(Q,K);let H=VQ.dot(lK),G=zQ.dot(lK);if(G>=0&&H<=G)return $.copy(K);let V=H*U-W*G;if(V<=0&&U>=0&&G<=0)return Y=U/(U-G),$.copy(Z).addScaledVector(zQ,Y);let k=q*G-H*N;if(k<=0&&N-q>=0&&H-G>=0)return xY.subVectors(K,J),Y=(N-q)/(N-q+(H-G)),$.copy(J).addScaledVector(xY,Y);let z=1/(k+V+F);return X=V*z,Y=F*z,$.copy(Z).addScaledVector(VQ,X).addScaledVector(zQ,Y)}equals(Q){return Q.a.equals(this.a)&&Q.b.equals(this.b)&&Q.c.equals(this.c)}}class Y7{constructor(Q=new T(1/0,1/0,1/0),$=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=Q,this.max=$}set(Q,$){return this.min.copy(Q),this.max.copy($),this}setFromArray(Q){this.makeEmpty();for(let $=0,Z=Q.length;$<Z;$+=3)this.expandByPoint(M9.fromArray(Q,$));return this}setFromBufferAttribute(Q){this.makeEmpty();for(let $=0,Z=Q.count;$<Z;$++)this.expandByPoint(M9.fromBufferAttribute(Q,$));return this}setFromPoints(Q){this.makeEmpty();for(let $=0,Z=Q.length;$<Z;$++)this.expandByPoint(Q[$]);return this}setFromCenterAndSize(Q,$){let Z=M9.copy($).multiplyScalar(0.5);return this.min.copy(Q).sub(Z),this.max.copy(Q).add(Z),this}setFromObject(Q,$=!1){return this.makeEmpty(),this.expandByObject(Q,$)}clone(){return new this.constructor().copy(this)}copy(Q){return this.min.copy(Q.min),this.max.copy(Q.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(Q){return this.isEmpty()?Q.set(0,0,0):Q.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(Q){return this.isEmpty()?Q.set(0,0,0):Q.subVectors(this.max,this.min)}expandByPoint(Q){return this.min.min(Q),this.max.max(Q),this}expandByVector(Q){return this.min.sub(Q),this.max.add(Q),this}expandByScalar(Q){return this.min.addScalar(-Q),this.max.addScalar(Q),this}expandByObject(Q,$=!1){Q.updateWorldMatrix(!1,!1);let Z=Q.geometry;if(Z!==void 0){let K=Z.getAttribute("position");if($===!0&&K!==void 0&&Q.isInstancedMesh!==!0&&Q.isBatchedMesh!==!0)for(let X=0,Y=K.count;X<Y;X++){if(Q.isMesh===!0)Q.getVertexPosition(X,M9);else M9.fromBufferAttribute(K,X);M9.applyMatrix4(Q.matrixWorld),this.expandByPoint(M9)}else{if(Q.boundingBox!==void 0){if(Q.boundingBox===null)Q.computeBoundingBox();_Z.copy(Q.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();_Z.copy(Z.boundingBox)}_Z.applyMatrix4(Q.matrixWorld),this.union(_Z)}}let J=Q.children;for(let K=0,X=J.length;K<X;K++)this.expandByObject(J[K],$);return this}containsPoint(Q){return Q.x>=this.min.x&&Q.x<=this.max.x&&Q.y>=this.min.y&&Q.y<=this.max.y&&Q.z>=this.min.z&&Q.z<=this.max.z}containsBox(Q){return this.min.x<=Q.min.x&&Q.max.x<=this.max.x&&this.min.y<=Q.min.y&&Q.max.y<=this.max.y&&this.min.z<=Q.min.z&&Q.max.z<=this.max.z}getParameter(Q,$){return $.set((Q.x-this.min.x)/(this.max.x-this.min.x),(Q.y-this.min.y)/(this.max.y-this.min.y),(Q.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(Q){return Q.max.x>=this.min.x&&Q.min.x<=this.max.x&&Q.max.y>=this.min.y&&Q.min.y<=this.max.y&&Q.max.z>=this.min.z&&Q.min.z<=this.max.z}intersectsSphere(Q){if(Q.isEmpty())return!1;return this.clampPoint(Q.center,M9),M9.distanceToSquared(Q.center)<=Q.radius*Q.radius}intersectsPlane(Q){let $,Z;if(Q.normal.x>0)$=Q.normal.x*this.min.x,Z=Q.normal.x*this.max.x;else $=Q.normal.x*this.max.x,Z=Q.normal.x*this.min.x;if(Q.normal.y>0)$+=Q.normal.y*this.min.y,Z+=Q.normal.y*this.max.y;else $+=Q.normal.y*this.max.y,Z+=Q.normal.y*this.min.y;if(Q.normal.z>0)$+=Q.normal.z*this.min.z,Z+=Q.normal.z*this.max.z;else $+=Q.normal.z*this.max.z,Z+=Q.normal.z*this.min.z;return $<=-Q.constant&&Z>=-Q.constant}intersectsTriangle(Q){if(this.isEmpty())return!1;if(this.getCenter(N$),IZ.subVectors(this.max,N$),EQ.subVectors(Q.a,N$),LQ.subVectors(Q.b,N$),RQ.subVectors(Q.c,N$),!nK(sF,EQ,LQ,RQ,IZ))return!1;H7.subVectors(LQ,EQ),G7.subVectors(RQ,LQ),h7.subVectors(EQ,RQ);let $=[0,-H7.z,H7.y,0,-G7.z,G7.y,0,-h7.z,h7.y,H7.z,0,-H7.x,G7.z,0,-G7.x,h7.z,0,-h7.x,-H7.y,H7.x,0,-G7.y,G7.x,0,-h7.y,h7.x,0];if(!nK($,EQ,LQ,RQ,IZ))return!1;return PZ.crossVectors(H7,G7),$=[PZ.x,PZ.y,PZ.z],nK($,EQ,LQ,RQ,IZ)}clampPoint(Q,$){return $.copy(Q).clamp(this.min,this.max)}distanceToPoint(Q){return this.clampPoint(Q,M9).distanceTo(Q)}getBoundingSphere(Q){if(this.isEmpty())Q.makeEmpty();else this.getCenter(Q.center),Q.radius=this.getSize(M9).length()*0.5;return Q}intersect(Q){if(this.min.max(Q.min),this.max.min(Q.max),this.isEmpty())this.makeEmpty();return this}union(Q){return this.min.min(Q.min),this.max.max(Q.max),this}applyMatrix4(Q){if(this.isEmpty())return this;return Q7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(Q),Q7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(Q),Q7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(Q),Q7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(Q),Q7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(Q),Q7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(Q),Q7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(Q),Q7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(Q),this.setFromPoints(Q7),this}translate(Q){return this.min.add(Q),this.max.add(Q),this}equals(Q){return Q.min.equals(this.min)&&Q.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(Q){return this.min.fromArray(Q.min),this.max.fromArray(Q.max),this}}var Q7=[new T,new T,new T,new T,new T,new T,new T,new T],M9=new T,_Z=new Y7,EQ=new T,LQ=new T,RQ=new T,H7=new T,G7=new T,h7=new T,N$=new T,IZ=new T,PZ=new T,x7=new T,sF=[1,0,0,0,1,0,0,0,1];function nK(Q,$,Z,J,K){for(let X=0,Y=Q.length-3;X<=Y;X+=3){x7.fromArray(Q,X);let W=K.x*Math.abs(x7.x)+K.y*Math.abs(x7.y)+K.z*Math.abs(x7.z),U=$.dot(x7),q=Z.dot(x7),N=J.dot(x7);if(Math.max(-Math.max(U,q,N),Math.min(U,q,N))>W)return!1}return!0}var K8=new T,CZ=new e,nF=0;class z8 extends h9{constructor(Q,$,Z=!1){super();if(Array.isArray(Q))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nF++}),this.name="",this.array=Q,this.itemSize=$,this.count=Q!==void 0?Q.length/$:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=Q!==void 0?qJ(Q):void 0}onUploadCallback(){}set needsUpdate(Q){if(Q===!0)this.version++}setUsage(Q){return this.usage=Q,this}addUpdateRange(Q,$){this.updateRanges.push({start:Q,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(Q){return this.name=Q.name,this.array=new Q.array.constructor(Q.array),this.itemSize=Q.itemSize,this.count=Q.count,this.normalized=Q.normalized,this.usage=Q.usage,this.gpuType=Q.gpuType,this._normalizationScale=Q._normalizationScale,this}copyAt(Q,$,Z){Q*=this.itemSize,Z*=$.itemSize;for(let J=0,K=this.itemSize;J<K;J++)this.array[Q+J]=$.array[Z+J];return this}copyArray(Q){return this.array.set(Q),this}applyMatrix3(Q){if(this.itemSize===2)for(let $=0,Z=this.count;$<Z;$++)CZ.fromBufferAttribute(this,$),CZ.applyMatrix3(Q),this.setXY($,CZ.x,CZ.y);else if(this.itemSize===3)for(let $=0,Z=this.count;$<Z;$++)K8.fromBufferAttribute(this,$),K8.applyMatrix3(Q),this.setXYZ($,K8.x,K8.y,K8.z);return this}applyMatrix4(Q){for(let $=0,Z=this.count;$<Z;$++)K8.fromBufferAttribute(this,$),K8.applyMatrix4(Q),this.setXYZ($,K8.x,K8.y,K8.z);return this}applyNormalMatrix(Q){for(let $=0,Z=this.count;$<Z;$++)K8.fromBufferAttribute(this,$),K8.applyNormalMatrix(Q),this.setXYZ($,K8.x,K8.y,K8.z);return this}transformDirection(Q){for(let $=0,Z=this.count;$<Z;$++)K8.fromBufferAttribute(this,$),K8.transformDirection(Q),this.setXYZ($,K8.x,K8.y,K8.z);return this}set(Q,$=0){return this.array.set(Q,$),this}getComponent(Q,$){let Z=this.array[Q*this.itemSize+$];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(Q,$,Z){if(this.normalized)Z=this._normalize(Z);return this.array[Q*this.itemSize+$]=Z,this}getX(Q){let $=this.array[Q*this.itemSize];if(this.normalized)$=this._denormalize($);return $}setX(Q,$){if(this.normalized)$=this._normalize($);return this.array[Q*this.itemSize]=$,this}getY(Q){let $=this.array[Q*this.itemSize+1];if(this.normalized)$=this._denormalize($);return $}setY(Q,$){if(this.normalized)$=this._normalize($);return this.array[Q*this.itemSize+1]=$,this}getZ(Q){let $=this.array[Q*this.itemSize+2];if(this.normalized)$=this._denormalize($);return $}setZ(Q,$){if(this.normalized)$=this._normalize($);return this.array[Q*this.itemSize+2]=$,this}getW(Q){let $=this.array[Q*this.itemSize+3];if(this.normalized)$=this._denormalize($);return $}setW(Q,$){if(this.normalized)$=this._normalize($);return this.array[Q*this.itemSize+3]=$,this}setXY(Q,$,Z){if(Q*=this.itemSize,this.normalized)$=this._normalize($),Z=this._normalize(Z);return this.array[Q+0]=$,this.array[Q+1]=Z,this}setXYZ(Q,$,Z,J){if(Q*=this.itemSize,this.normalized)$=this._normalize($),Z=this._normalize(Z),J=this._normalize(J);return this.array[Q+0]=$,this.array[Q+1]=Z,this.array[Q+2]=J,this}setXYZW(Q,$,Z,J,K){if(Q*=this.itemSize,this.normalized)$=this._normalize($),Z=this._normalize(Z),J=this._normalize(J),K=this._normalize(K);return this.array[Q+0]=$,this.array[Q+1]=Z,this.array[Q+2]=J,this.array[Q+3]=K,this}onUpload(Q){return this.onUploadCallback=Q,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let Q={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return Q.name=this.name,Q.usage=this.usage,Q.gpuType=this.gpuType,Q}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(Q){let $=this._normalizationScale;return $!==void 0?Math.max(Q/$,-1):FX(Q,this.array)}_normalize(Q){let $=this._normalizationScale;return $!==void 0?Math.round(Q*$):HX(Q,this.array)}}class g$ extends z8{constructor(Q,$,Z){super(new Uint16Array(Q),$,Z)}}class p$ extends z8{constructor(Q,$,Z){super(new Uint32Array(Q),$,Z)}}class A6 extends z8{constructor(Q,$,Z){super(new Float32Array(Q),$,Z)}}var iF=new Y7,F$=new T,iK=new T;class D7{constructor(Q=new T,$=-1){this.isSphere=!0,this.center=Q,this.radius=$}set(Q,$){return this.center.copy(Q),this.radius=$,this}setFromPoints(Q,$){let Z=this.center;if($!==void 0)Z.copy($);else iF.setFromPoints(Q).getCenter(Z);let J=0;for(let K=0,X=Q.length;K<X;K++)J=Math.max(J,Z.distanceToSquared(Q[K]));return this.radius=Math.sqrt(J),this}copy(Q){return this.center.copy(Q.center),this.radius=Q.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(Q){return this.radius>=0&&Q.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(Q){return Q.distanceTo(this.center)-this.radius}intersectsSphere(Q){if(this.isEmpty()||Q.isEmpty())return!1;let $=this.radius+Q.radius;return Q.center.distanceToSquared(this.center)<=$*$}intersectsBox(Q){return Q.intersectsSphere(this)}intersectsPlane(Q){return Math.abs(Q.distanceToPoint(this.center))<=this.radius}clampPoint(Q,$){let Z=this.center.distanceToSquared(Q);if($.copy(Q),Z>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(Q){if(this.isEmpty())return Q.makeEmpty(),Q;return Q.set(this.center,this.center),Q.expandByScalar(this.radius),Q}applyMatrix4(Q){return this.center.applyMatrix4(Q),this.radius=this.radius*Q.getMaxScaleOnAxis(),this}translate(Q){return this.center.add(Q),this}expandByPoint(Q){if(this.isEmpty())return this.center.copy(Q),this.radius=0,this;F$.subVectors(Q,this.center);let $=F$.lengthSq();if($>this.radius*this.radius){let Z=Math.sqrt($),J=(Z-this.radius)*0.5;this.center.addScaledVector(F$,J/Z),this.radius+=J}return this}union(Q){if(Q.isEmpty())return this;if(this.isEmpty())return this.copy(Q),this;if(this.center.equals(Q.center)===!0)this.radius=Math.max(this.radius,Q.radius);else iK.subVectors(Q.center,this.center).setLength(Q.radius),this.expandByPoint(F$.copy(Q.center).add(iK)),this.expandByPoint(F$.copy(Q.center).sub(iK));return this}equals(Q){return Q.center.equals(this.center)&&Q.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(Q){return this.radius=Q.radius,this.center.fromArray(Q.center),this}}var oF=0,Y9=new S6,oK=new L8,kQ=new T,r8=new Y7,H$=new Y7,S9=new T,AZ=new T,TZ=new T;class t6 extends h9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oF++}),this.uuid=X7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(Q){if(Array.isArray(Q))this.index=new((RF(Q))?p$:g$)(Q,1);else this.index=Q;return this}setIndirect(Q,$=0){return this.indirect=Q,this.indirectOffset=$,this}getIndirect(){return this.indirect}getAttribute(Q){return this.attributes[Q]}setAttribute(Q,$){return this.attributes[Q]=$,this}deleteAttribute(Q){return delete this.attributes[Q],this}hasAttribute(Q){return this.attributes[Q]!==void 0}addGroup(Q,$,Z=0){this.groups.push({start:Q,count:$,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(Q,$){this.drawRange.start=Q,this.drawRange.count=$}applyMatrix4(Q){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(Q),$.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let K=new q6().getNormalMatrix(Q);Z.applyNormalMatrix(K),Z.needsUpdate=!0}let J=this.attributes.tangent;if(J!==void 0)J.transformDirection(Q),J.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(Q){return Y9.makeRotationFromQuaternion(Q),this.applyMatrix4(Y9),this}rotateX(Q){return Y9.makeRotationX(Q),this.applyMatrix4(Y9),this}rotateY(Q){return Y9.makeRotationY(Q),this.applyMatrix4(Y9),this}rotateZ(Q){return Y9.makeRotationZ(Q),this.applyMatrix4(Y9),this}translate(Q,$,Z){return Y9.makeTranslation(Q,$,Z),this.applyMatrix4(Y9),this}scale(Q,$,Z){return Y9.makeScale(Q,$,Z),this.applyMatrix4(Y9),this}lookAt(Q){return oK.lookAt(Q),oK.updateMatrix(),this.applyMatrix4(oK.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kQ).negate(),this.translate(kQ.x,kQ.y,kQ.z),this}setFromPoints(Q){let $=this.getAttribute("position");if($===void 0){let Z=[];for(let J=0,K=Q.length;J<K;J++){let X=Q[J];Z.push(X.x,X.y,X.z||0)}this.setAttribute("position",new A6(Z,3))}else{let Z=Math.min(Q.length,$.count);for(let J=0;J<Z;J++){let K=Q[J];$.setXYZ(J,K.x,K.y,K.z||0)}if(Q.length>$.count)$6("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");$.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Y7;let Q=this.attributes.position,$=this.morphAttributes.position;if(Q&&Q.isGLBufferAttribute){t0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(Q!==void 0){if(this.boundingBox.setFromBufferAttribute(Q),$)for(let Z=0,J=$.length;Z<J;Z++){let K=$[Z];if(r8.setFromBufferAttribute(K),this.morphTargetsRelative)AZ.addVectors(this.boundingBox.min,r8.min),TZ.addVectors(this.boundingBox.max,r8.max),this.boundingBox.expandByPoint(AZ),this.boundingBox.expandByPoint(TZ);else this.boundingBox.expandByPoint(r8.min),this.boundingBox.expandByPoint(r8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))t0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new D7;let Q=this.attributes.position,$=this.morphAttributes.position;if(Q&&Q.isGLBufferAttribute){t0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(Q){let Z=this.boundingSphere.center;if(r8.setFromBufferAttribute(Q),$)for(let K=0,X=$.length;K<X;K++){let Y=$[K];if(H$.setFromBufferAttribute(Y),this.morphTargetsRelative)AZ.addVectors(r8.min,H$.min),TZ.addVectors(r8.max,H$.max),r8.expandByPoint(AZ),r8.expandByPoint(TZ);else r8.expandByPoint(H$.min),r8.expandByPoint(H$.max)}r8.getCenter(Z);let J=0;for(let K=0,X=Q.count;K<X;K++)S9.fromBufferAttribute(Q,K),J=Math.max(J,Z.distanceToSquared(S9));if($)for(let K=0,X=$.length;K<X;K++){let Y=$[K],W=this.morphTargetsRelative;for(let U=0,q=Y.count;U<q;U++){if(S9.fromBufferAttribute(Y,U),W)kQ.fromBufferAttribute(Q,U),S9.add(kQ);J=Math.max(J,Z.distanceToSquared(S9))}}if(this.boundingSphere.radius=Math.sqrt(J),isNaN(this.boundingSphere.radius))t0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let Q=this.index,$=this.attributes;if(Q===null||$.position===void 0||$.normal===void 0||$.uv===void 0){t0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:J,uv:K}=$,X=this.getAttribute("tangent");if(X===void 0||X.count!==Z.count)X=new z8(new Float32Array(4*Z.count),4),this.setAttribute("tangent",X);let Y=[],W=[],U=new Uint8Array(Z.count);for(let M=0;M<Z.count;M++)Y[M]=new T,W[M]=new T;let q=new T,N=new T,F=new T,H=new e,G=new e,V=new e,k=new T,z=new T;function E(M,j,x){U[M]=U[j]=U[x]=1,q.fromBufferAttribute(Z,M),N.fromBufferAttribute(Z,j),F.fromBufferAttribute(Z,x),H.fromBufferAttribute(K,M),G.fromBufferAttribute(K,j),V.fromBufferAttribute(K,x),N.sub(q),F.sub(q),G.sub(H),V.sub(H);let B=1/(G.x*V.y-V.x*G.y);if(!isFinite(B))return;k.copy(N).multiplyScalar(V.y).addScaledVector(F,-G.y).multiplyScalar(B),z.copy(F).multiplyScalar(G.x).addScaledVector(N,-V.x).multiplyScalar(B),Y[M].add(k),Y[j].add(k),Y[x].add(k),W[M].add(z),W[j].add(z),W[x].add(z)}let _=this.groups;if(_.length===0)_=[{start:0,count:Q.count}];for(let M=0,j=_.length;M<j;++M){let x=_[M],B=x.start,w=x.count;for(let v=B,y=Math.min(Q.count,B+w);v<y;v+=3)E(Q.getX(v+0),Q.getX(v+1),Q.getX(v+2))}let I=new T,P=new T,A=new T,C=new T;function L(M){A.fromBufferAttribute(J,M),C.copy(A);let j=Y[M];if(I.copy(j),I.sub(A.multiplyScalar(A.dot(j))).normalize(),I.lengthSq()===0){if(Math.abs(C.x)<0.9)I.set(1,0,0);else I.set(0,1,0);I.crossVectors(C,I).normalize()}P.crossVectors(C,j);let B=P.dot(W[M])<0?-1:1;X.setXYZW(M,I.x,I.y,I.z,B)}for(let M=0,j=Z.count;M<j;++M)if(U[M])L(M);this._transformed=!0}computeVertexNormals(){let Q=this.index,$=this.getAttribute("position");if($!==void 0){let Z=this.getAttribute("normal");if(Z===void 0||Z.count!==$.count)Z=new z8(new Float32Array($.count*3),3),this.setAttribute("normal",Z);else for(let F=0,H=Z.count;F<H;F++)Z.setXYZ(F,0,0,0);let J=new T,K=new T,X=new T,Y=new T,W=new T,U=new T,q=new T,N=new T;if(Q)for(let F=0,H=Q.count;F<H;F+=3){let G=Q.getX(F+0),V=Q.getX(F+1),k=Q.getX(F+2);J.fromBufferAttribute($,G),K.fromBufferAttribute($,V),X.fromBufferAttribute($,k),q.subVectors(X,K),N.subVectors(J,K),q.cross(N),Y.fromBufferAttribute(Z,G),W.fromBufferAttribute(Z,V),U.fromBufferAttribute(Z,k),Y.add(q),W.add(q),U.add(q),Z.setXYZ(G,Y.x,Y.y,Y.z),Z.setXYZ(V,W.x,W.y,W.z),Z.setXYZ(k,U.x,U.y,U.z)}else for(let F=0,H=$.count;F<H;F+=3)J.fromBufferAttribute($,F+0),K.fromBufferAttribute($,F+1),X.fromBufferAttribute($,F+2),q.subVectors(X,K),N.subVectors(J,K),q.cross(N),Z.setXYZ(F+0,q.x,q.y,q.z),Z.setXYZ(F+1,q.x,q.y,q.z),Z.setXYZ(F+2,q.x,q.y,q.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let Q=this.attributes.normal;for(let $=0,Z=Q.count;$<Z;$++)S9.fromBufferAttribute(Q,$),S9.normalize(),Q.setXYZ($,S9.x,S9.y,S9.z)}toNonIndexed(){function Q(Y,W){let{array:U,itemSize:q,normalized:N}=Y,F=new U.constructor(W.length*q),H=0,G=0;for(let V=0,k=W.length;V<k;V++){if(Y.isInterleavedBufferAttribute)H=W[V]*Y.data.stride+Y.offset;else H=W[V]*q;for(let z=0;z<q;z++)F[G++]=U[H++]}return new z8(F,q,N)}if(this.index===null)return $6("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new t6,Z=this.index.array,J=this.attributes;for(let Y in J){let W=J[Y],U=Q(W,Z);$.setAttribute(Y,U)}let K=this.morphAttributes;for(let Y in K){let W=[],U=K[Y];for(let q=0,N=U.length;q<N;q++){let F=U[q],H=Q(F,Z);W.push(H)}$.morphAttributes[Y]=W}$.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;for(let Y=0,W=X.length;Y<W;Y++){let U=X[Y];$.addGroup(U.start,U.count,U.materialIndex)}return $}toJSON(){let Q={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,Q.name=this.name,Object.keys(this.userData).length>0)Q.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let W=this.parameters;for(let U in W)if(W[U]!==void 0)Q[U]=W[U];return Q}Q.data={attributes:{}};let $=this.index;if($!==null)Q.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let Z=this.attributes;for(let W in Z){let U=Z[W];Q.data.attributes[W]=U.toJSON(Q.data)}let J={},K=!1;for(let W in this.morphAttributes){let U=this.morphAttributes[W],q=[];for(let N=0,F=U.length;N<F;N++){let H=U[N];q.push(H.toJSON(Q.data))}if(q.length>0)J[W]=q,K=!0}if(K)Q.data.morphAttributes=J,Q.data.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;if(X.length>0)Q.data.groups=JSON.parse(JSON.stringify(X));let Y=this.boundingSphere;if(Y!==null)Q.data.boundingSphere=Y.toJSON();return Q}clone(){return new this.constructor().copy(this)}copy(Q){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=Q.name;let Z=Q.index;if(Z!==null)this.setIndex(Z.clone());let J=Q.attributes;for(let U in J){let q=J[U];this.setAttribute(U,q.clone($))}let K=Q.morphAttributes;for(let U in K){let q=[],N=K[U];for(let F=0,H=N.length;F<H;F++)q.push(N[F].clone($));this.morphAttributes[U]=q}this.morphTargetsRelative=Q.morphTargetsRelative;let X=Q.groups;for(let U=0,q=X.length;U<q;U++){let N=X[U];this.addGroup(N.start,N.count,N.materialIndex)}let Y=Q.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let W=Q.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=Q.drawRange.start,this.drawRange.count=Q.drawRange.count,this.userData=Q.userData,this._transformed=Q._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class FJ{constructor(Q,$){this.isInterleavedBuffer=!0,this.array=Q,this.stride=$,this.count=Q!==void 0?Q.length/$:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=X7()}onUploadCallback(){}set needsUpdate(Q){if(Q===!0)this.version++}setUsage(Q){return this.usage=Q,this}addUpdateRange(Q,$){this.updateRanges.push({start:Q,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(Q){return this.array=new Q.array.constructor(Q.array),this.count=Q.count,this.stride=Q.stride,this.usage=Q.usage,this}copyAt(Q,$,Z){Q*=this.stride,Z*=$.stride;for(let J=0,K=this.stride;J<K;J++)this.array[Q+J]=$.array[Z+J];return this}set(Q,$=0){return this.array.set(Q,$),this}clone(Q){if(Q.arrayBuffers===void 0)Q.arrayBuffers={};let $=bY(this.array);if(Q.arrayBuffers[$]===void 0)Q.arrayBuffers[$]=this.array.slice(0).buffer;let Z=new this.array.constructor(Q.arrayBuffers[$]),J=new this.constructor(Z,this.stride);return J.setUsage(this.usage),J}onUpload(Q){return this.onUploadCallback=Q,this}toJSON(Q){if(Q.arrayBuffers===void 0)Q.arrayBuffers={};let $=bY(this.array);if(Q.arrayBuffers[$]===void 0)Q.arrayBuffers[$]=Array.from(new Uint32Array(this.array.slice(0).buffer));let Z={uuid:this.uuid,buffer:$,type:this.array.constructor.name,stride:this.stride};return Z.usage=this.usage,Z}}function bY(Q){if(Q.buffer._uuid===void 0)Q.buffer._uuid=X7();if(Q.byteOffset===0&&Q.byteLength===Q.buffer.byteLength)return Q.buffer._uuid;return Q.buffer._uuid+":"+Q.byteOffset+":"+Q.byteLength}var p8=new T;class jQ{constructor(Q,$,Z,J=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=Q,this.itemSize=$,this.offset=Z,this.normalized=J,this._normalizationScale=Q!==void 0?qJ(Q.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(Q){this.data.needsUpdate=Q}applyMatrix4(Q){for(let $=0,Z=this.data.count;$<Z;$++)p8.fromBufferAttribute(this,$),p8.applyMatrix4(Q),this.setXYZ($,p8.x,p8.y,p8.z);return this}applyNormalMatrix(Q){for(let $=0,Z=this.count;$<Z;$++)p8.fromBufferAttribute(this,$),p8.applyNormalMatrix(Q),this.setXYZ($,p8.x,p8.y,p8.z);return this}transformDirection(Q){for(let $=0,Z=this.count;$<Z;$++)p8.fromBufferAttribute(this,$),p8.transformDirection(Q),this.setXYZ($,p8.x,p8.y,p8.z);return this}getComponent(Q,$){let Z=this.array[Q*this.data.stride+this.offset+$];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(Q,$,Z){if(this.normalized)Z=this._normalize(Z);return this.data.array[Q*this.data.stride+this.offset+$]=Z,this}setX(Q,$){if(this.normalized)$=this._normalize($);return this.data.array[Q*this.data.stride+this.offset]=$,this}setY(Q,$){if(this.normalized)$=this._normalize($);return this.data.array[Q*this.data.stride+this.offset+1]=$,this}setZ(Q,$){if(this.normalized)$=this._normalize($);return this.data.array[Q*this.data.stride+this.offset+2]=$,this}setW(Q,$){if(this.normalized)$=this._normalize($);return this.data.array[Q*this.data.stride+this.offset+3]=$,this}getX(Q){let $=this.data.array[Q*this.data.stride+this.offset];if(this.normalized)$=this._denormalize($);return $}getY(Q){let $=this.data.array[Q*this.data.stride+this.offset+1];if(this.normalized)$=this._denormalize($);return $}getZ(Q){let $=this.data.array[Q*this.data.stride+this.offset+2];if(this.normalized)$=this._denormalize($);return $}getW(Q){let $=this.data.array[Q*this.data.stride+this.offset+3];if(this.normalized)$=this._denormalize($);return $}setXY(Q,$,Z){if(Q=Q*this.data.stride+this.offset,this.normalized)$=this._normalize($),Z=this._normalize(Z);return this.data.array[Q+0]=$,this.data.array[Q+1]=Z,this}setXYZ(Q,$,Z,J){if(Q=Q*this.data.stride+this.offset,this.normalized)$=this._normalize($),Z=this._normalize(Z),J=this._normalize(J);return this.data.array[Q+0]=$,this.data.array[Q+1]=Z,this.data.array[Q+2]=J,this}setXYZW(Q,$,Z,J,K){if(Q=Q*this.data.stride+this.offset,this.normalized)$=this._normalize($),Z=this._normalize(Z),J=this._normalize(J),K=this._normalize(K);return this.data.array[Q+0]=$,this.data.array[Q+1]=Z,this.data.array[Q+2]=J,this.data.array[Q+3]=K,this}clone(Q){if(Q===void 0){_$("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Z=0;Z<this.count;Z++){let J=Z*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)$.push(this.data.array[J+K])}return new z8(new this.array.constructor($),this.itemSize,this.normalized)}else{if(Q.interleavedBuffers===void 0)Q.interleavedBuffers={};if(Q.interleavedBuffers[this.data.uuid]===void 0)Q.interleavedBuffers[this.data.uuid]=this.data.clone(Q);return new jQ(Q.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(Q){if(Q===void 0){_$("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Z=0;Z<this.count;Z++){let J=Z*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)$.push(this.data.array[J+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:$,normalized:this.normalized}}else{if(Q.interleavedBuffers===void 0)Q.interleavedBuffers={};if(Q.interleavedBuffers[this.data.uuid]===void 0)Q.interleavedBuffers[this.data.uuid]=this.data.toJSON(Q);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(Q){let $=this._normalizationScale;return $!==void 0?Math.max(Q/$,-1):FX(Q,this.data.array)}_normalize(Q){let $=this._normalizationScale;return $!==void 0?Math.round(Q*$):HX(Q,this.data.array)}}var aK=new T,aF=new T,rF=new q6;class W9{constructor(Q=new T(1,0,0),$=0){this.isPlane=!0,this.normal=Q,this.constant=$}set(Q,$){return this.normal.copy(Q),this.constant=$,this}setComponents(Q,$,Z,J){return this.normal.set(Q,$,Z),this.constant=J,this}setFromNormalAndCoplanarPoint(Q,$){return this.normal.copy(Q),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(Q,$,Z){let J=aK.subVectors(Z,$).cross(aF.subVectors(Q,$)).normalize();return this.setFromNormalAndCoplanarPoint(J,Q),this}copy(Q){return this.normal.copy(Q.normal),this.constant=Q.constant,this}normalize(){let Q=1/this.normal.length();return this.normal.multiplyScalar(Q),this.constant*=Q,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(Q){return this.normal.dot(Q)+this.constant}distanceToSphere(Q){return this.distanceToPoint(Q.center)-Q.radius}projectPoint(Q,$){return $.copy(Q).addScaledVector(this.normal,-this.distanceToPoint(Q))}intersectLine(Q,$,Z=!0){let J=Q.delta(aK),K=this.normal.dot(J);if(K===0){if(this.distanceToPoint(Q.start)===0)return $.copy(Q.start);return null}let X=-(Q.start.dot(this.normal)+this.constant)/K;if(Z===!0&&(X<0||X>1))return null;return $.copy(Q.start).addScaledVector(J,X)}intersectsLine(Q){let $=this.distanceToPoint(Q.start),Z=this.distanceToPoint(Q.end);return $<0&&Z>0||Z<0&&$>0}intersectsBox(Q){return Q.intersectsPlane(this)}intersectsSphere(Q){return Q.intersectsPlane(this)}coplanarPoint(Q){return Q.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(Q,$){let Z=$||rF.getNormalMatrix(Q),J=this.coplanarPoint(aK).applyMatrix4(Q),K=this.normal.applyMatrix3(Z).normalize();return this.constant=-J.dot(K),this}translate(Q){return this.constant-=Q.dot(this.normal),this}equals(Q){return Q.normal.equals(this.normal)&&Q.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(Q){return this.normal.fromArray(Q.normal),this.constant=Q.constant,this}}var tF=0;class x9 extends h9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:tF++}),this.uuid=X7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U6(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(Q){if(this._alphaTest>0!==Q>0)this.version++;this._alphaTest=Q}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(Q){if(Q===void 0)return;for(let $ in Q){let Z=Q[$];if(Z===void 0){$6(`Material: parameter '${$}' has value of undefined.`);continue}let J=this[$];if(J===void 0){$6(`Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(J&&J.isColor)J.set(Z);else if(J&&J.isVector2&&(Z&&Z.isVector2)||J&&J.isEuler&&(Z&&Z.isEuler)||J&&J.isVector3&&(Z&&Z.isVector3))J.copy(Z);else this[$]=Z}}toJSON(Q){let $=Q===void 0||typeof Q==="string";if($)Q={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,Z.blending=this.blending,Z.side=this.side,Z.shadowSide=this.shadowSide,Z.vertexColors=this.vertexColors,Z.opacity=this.opacity,Z.transparent=this.transparent,Z.blendSrc=this.blendSrc,Z.blendDst=this.blendDst,Z.blendEquation=this.blendEquation,Z.blendSrcAlpha=this.blendSrcAlpha,Z.blendDstAlpha=this.blendDstAlpha,Z.blendEquationAlpha=this.blendEquationAlpha,Z.blendColor=this.blendColor.getHex(),Z.blendAlpha=this.blendAlpha,Z.depthFunc=this.depthFunc,Z.depthTest=this.depthTest,Z.depthWrite=this.depthWrite,Z.colorWrite=this.colorWrite,Z.clipIntersection=this.clipIntersection,Z.clipShadows=this.clipShadows,Z.stencilWriteMask=this.stencilWriteMask,Z.stencilFunc=this.stencilFunc,Z.stencilRef=this.stencilRef,Z.stencilFuncMask=this.stencilFuncMask,Z.stencilFail=this.stencilFail,Z.stencilZFail=this.stencilZFail,Z.stencilZPass=this.stencilZPass,Z.stencilWrite=this.stencilWrite,Z.polygonOffset=this.polygonOffset,Z.polygonOffsetFactor=this.polygonOffsetFactor,Z.polygonOffsetUnits=this.polygonOffsetUnits,Z.dithering=this.dithering,Z.alphaTest=this.alphaTest,Z.alphaHash=this.alphaHash,Z.alphaToCoverage=this.alphaToCoverage,Z.premultipliedAlpha=this.premultipliedAlpha,Z.forceSinglePass=this.forceSinglePass,Z.allowOverride=this.allowOverride,Z.visible=this.visible,Z.toneMapped=this.toneMapped,Z.name=this.name,this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Z.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Z.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(Q).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(Q).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(Q).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(Q).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(Q).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(Q).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Z.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Z.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Z.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(Q).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(Q).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(Q).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(Q).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(Q).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(Q).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(Q).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(Q).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(Q).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(Q).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(Q).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(Q).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(Q).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(Q).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(Q).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(Q).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(Q).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(Q).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(Q).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(Q).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(Q).uuid;if(this.attenuationDistance!==void 0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Z.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)Z.rotation=this.rotation;if(this.depthPacking!==void 0)Z.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Z.linewidth=this.linewidth;if(this.linecap!==void 0)Z.linecap=this.linecap;if(this.linejoin!==void 0)Z.linejoin=this.linejoin;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.wireframe!==void 0)Z.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Z.flatShading=this.flatShading;if(this.fog!==void 0)Z.fog=this.fog;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function J(K){let X=[];for(let Y in K){let W=K[Y];delete W.metadata,X.push(W)}return X}if($){let K=J(Q.textures),X=J(Q.images);if(K.length>0)Z.textures=K;if(X.length>0)Z.images=X}return Z}fromJSON(Q,$){if(Q.uuid!==void 0)this.uuid=Q.uuid;if(Q.name!==void 0)this.name=Q.name;if(Q.color!==void 0&&this.color!==void 0)this.color.setHex(Q.color);if(Q.roughness!==void 0)this.roughness=Q.roughness;if(Q.metalness!==void 0)this.metalness=Q.metalness;if(Q.sheen!==void 0)this.sheen=Q.sheen;if(Q.sheenColor!==void 0)this.sheenColor=new U6().setHex(Q.sheenColor);if(Q.sheenRoughness!==void 0)this.sheenRoughness=Q.sheenRoughness;if(Q.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(Q.emissive);if(Q.specular!==void 0&&this.specular!==void 0)this.specular.setHex(Q.specular);if(Q.specularIntensity!==void 0)this.specularIntensity=Q.specularIntensity;if(Q.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(Q.specularColor);if(Q.shininess!==void 0)this.shininess=Q.shininess;if(Q.clearcoat!==void 0)this.clearcoat=Q.clearcoat;if(Q.clearcoatRoughness!==void 0)this.clearcoatRoughness=Q.clearcoatRoughness;if(Q.diffuseRoughness!==void 0)this.diffuseRoughness=Q.diffuseRoughness;if(Q.dispersion!==void 0)this.dispersion=Q.dispersion;if(Q.retroreflectivity!==void 0)this.retroreflectivity=Q.retroreflectivity;if(Q.iridescence!==void 0)this.iridescence=Q.iridescence;if(Q.iridescenceIOR!==void 0)this.iridescenceIOR=Q.iridescenceIOR;if(Q.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=Q.iridescenceThicknessMinimum;if(Q.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=Q.iridescenceThicknessMaximum;if(Q.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=Q.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=Q.iridescenceThicknessRange[1];if(Q.transmission!==void 0)this.transmission=Q.transmission;if(Q.thickness!==void 0)this.thickness=Q.thickness;if(Q.attenuationDistance!==void 0)this.attenuationDistance=Q.attenuationDistance===null?1/0:Q.attenuationDistance;if(Q.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(Q.attenuationColor);if(Q.anisotropy!==void 0)this.anisotropy=Q.anisotropy;if(Q.anisotropyRotation!==void 0)this.anisotropyRotation=Q.anisotropyRotation;if(Q.fog!==void 0)this.fog=Q.fog;if(Q.flatShading!==void 0)this.flatShading=Q.flatShading;if(Q.blending!==void 0)this.blending=Q.blending;if(Q.combine!==void 0)this.combine=Q.combine;if(Q.side!==void 0)this.side=Q.side;if(Q.shadowSide!==void 0)this.shadowSide=Q.shadowSide;if(Q.opacity!==void 0)this.opacity=Q.opacity;if(Q.transparent!==void 0)this.transparent=Q.transparent;if(Q.alphaTest!==void 0)this.alphaTest=Q.alphaTest;if(Q.alphaHash!==void 0)this.alphaHash=Q.alphaHash;if(Q.depthFunc!==void 0)this.depthFunc=Q.depthFunc;if(Q.depthTest!==void 0)this.depthTest=Q.depthTest;if(Q.depthWrite!==void 0)this.depthWrite=Q.depthWrite;if(Q.colorWrite!==void 0)this.colorWrite=Q.colorWrite;if(Q.clippingPlanes!==void 0)this.clippingPlanes=Q.clippingPlanes.map((Z)=>new W9().fromJSON(Z));if(Q.clipIntersection!==void 0)this.clipIntersection=Q.clipIntersection;if(Q.clipShadows!==void 0)this.clipShadows=Q.clipShadows;if(Q.depthPacking!==void 0)this.depthPacking=Q.depthPacking;if(Q.blendSrc!==void 0)this.blendSrc=Q.blendSrc;if(Q.blendDst!==void 0)this.blendDst=Q.blendDst;if(Q.blendEquation!==void 0)this.blendEquation=Q.blendEquation;if(Q.blendSrcAlpha!==void 0)this.blendSrcAlpha=Q.blendSrcAlpha;if(Q.blendDstAlpha!==void 0)this.blendDstAlpha=Q.blendDstAlpha;if(Q.blendEquationAlpha!==void 0)this.blendEquationAlpha=Q.blendEquationAlpha;if(Q.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(Q.blendColor);if(Q.blendAlpha!==void 0)this.blendAlpha=Q.blendAlpha;if(Q.stencilWriteMask!==void 0)this.stencilWriteMask=Q.stencilWriteMask;if(Q.stencilFunc!==void 0)this.stencilFunc=Q.stencilFunc;if(Q.stencilRef!==void 0)this.stencilRef=Q.stencilRef;if(Q.stencilFuncMask!==void 0)this.stencilFuncMask=Q.stencilFuncMask;if(Q.stencilFail!==void 0)this.stencilFail=Q.stencilFail;if(Q.stencilZFail!==void 0)this.stencilZFail=Q.stencilZFail;if(Q.stencilZPass!==void 0)this.stencilZPass=Q.stencilZPass;if(Q.stencilWrite!==void 0)this.stencilWrite=Q.stencilWrite;if(Q.wireframe!==void 0)this.wireframe=Q.wireframe;if(Q.wireframeLinewidth!==void 0)this.wireframeLinewidth=Q.wireframeLinewidth;if(Q.wireframeLinecap!==void 0)this.wireframeLinecap=Q.wireframeLinecap;if(Q.wireframeLinejoin!==void 0)this.wireframeLinejoin=Q.wireframeLinejoin;if(Q.rotation!==void 0)this.rotation=Q.rotation;if(Q.linewidth!==void 0)this.linewidth=Q.linewidth;if(Q.linecap!==void 0)this.linecap=Q.linecap;if(Q.linejoin!==void 0)this.linejoin=Q.linejoin;if(Q.dashSize!==void 0)this.dashSize=Q.dashSize;if(Q.gapSize!==void 0)this.gapSize=Q.gapSize;if(Q.scale!==void 0)this.scale=Q.scale;if(Q.polygonOffset!==void 0)this.polygonOffset=Q.polygonOffset;if(Q.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=Q.polygonOffsetFactor;if(Q.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=Q.polygonOffsetUnits;if(Q.dithering!==void 0)this.dithering=Q.dithering;if(Q.alphaToCoverage!==void 0)this.alphaToCoverage=Q.alphaToCoverage;if(Q.premultipliedAlpha!==void 0)this.premultipliedAlpha=Q.premultipliedAlpha;if(Q.forceSinglePass!==void 0)this.forceSinglePass=Q.forceSinglePass;if(Q.allowOverride!==void 0)this.allowOverride=Q.allowOverride;if(Q.visible!==void 0)this.visible=Q.visible;if(Q.toneMapped!==void 0)this.toneMapped=Q.toneMapped;if(Q.userData!==void 0)this.userData=Q.userData;if(Q.vertexColors!==void 0)if(typeof Q.vertexColors==="number")this.vertexColors=Q.vertexColors>0;else this.vertexColors=Q.vertexColors;if(Q.size!==void 0)this.size=Q.size;if(Q.sizeAttenuation!==void 0)this.sizeAttenuation=Q.sizeAttenuation;if(Q.map!==void 0)this.map=$[Q.map]||null;if(Q.matcap!==void 0)this.matcap=$[Q.matcap]||null;if(Q.alphaMap!==void 0)this.alphaMap=$[Q.alphaMap]||null;if(Q.bumpMap!==void 0)this.bumpMap=$[Q.bumpMap]||null;if(Q.bumpScale!==void 0)this.bumpScale=Q.bumpScale;if(Q.normalMap!==void 0)this.normalMap=$[Q.normalMap]||null;if(Q.normalMapType!==void 0)this.normalMapType=Q.normalMapType;if(Q.normalScale!==void 0){let Z=Q.normalScale;if(Array.isArray(Z)===!1)Z=[Z,Z];this.normalScale=new e().fromArray(Z)}if(Q.displacementMap!==void 0)this.displacementMap=$[Q.displacementMap]||null;if(Q.displacementScale!==void 0)this.displacementScale=Q.displacementScale;if(Q.displacementBias!==void 0)this.displacementBias=Q.displacementBias;if(Q.roughnessMap!==void 0)this.roughnessMap=$[Q.roughnessMap]||null;if(Q.metalnessMap!==void 0)this.metalnessMap=$[Q.metalnessMap]||null;if(Q.emissiveMap!==void 0)this.emissiveMap=$[Q.emissiveMap]||null;if(Q.emissiveIntensity!==void 0)this.emissiveIntensity=Q.emissiveIntensity;if(Q.specularMap!==void 0)this.specularMap=$[Q.specularMap]||null;if(Q.specularIntensityMap!==void 0)this.specularIntensityMap=$[Q.specularIntensityMap]||null;if(Q.specularColorMap!==void 0)this.specularColorMap=$[Q.specularColorMap]||null;if(Q.envMap!==void 0)this.envMap=$[Q.envMap]||null;if(Q.envMapRotation!==void 0)this.envMapRotation.fromArray(Q.envMapRotation);if(Q.envMapIntensity!==void 0)this.envMapIntensity=Q.envMapIntensity;if(Q.reflectivity!==void 0)this.reflectivity=Q.reflectivity;if(Q.refractionRatio!==void 0)this.refractionRatio=Q.refractionRatio;if(Q.lightMap!==void 0)this.lightMap=$[Q.lightMap]||null;if(Q.lightMapIntensity!==void 0)this.lightMapIntensity=Q.lightMapIntensity;if(Q.aoMap!==void 0)this.aoMap=$[Q.aoMap]||null;if(Q.aoMapIntensity!==void 0)this.aoMapIntensity=Q.aoMapIntensity;if(Q.gradientMap!==void 0)this.gradientMap=$[Q.gradientMap]||null;if(Q.clearcoatMap!==void 0)this.clearcoatMap=$[Q.clearcoatMap]||null;if(Q.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=$[Q.clearcoatRoughnessMap]||null;if(Q.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=$[Q.clearcoatNormalMap]||null;if(Q.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new e().fromArray(Q.clearcoatNormalScale);if(Q.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=$[Q.diffuseRoughnessMap]||null;if(Q.iridescenceMap!==void 0)this.iridescenceMap=$[Q.iridescenceMap]||null;if(Q.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=$[Q.iridescenceThicknessMap]||null;if(Q.transmissionMap!==void 0)this.transmissionMap=$[Q.transmissionMap]||null;if(Q.thicknessMap!==void 0)this.thicknessMap=$[Q.thicknessMap]||null;if(Q.anisotropyMap!==void 0)this.anisotropyMap=$[Q.anisotropyMap]||null;if(Q.sheenColorMap!==void 0)this.sheenColorMap=$[Q.sheenColorMap]||null;if(Q.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=$[Q.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(Q){this.name=Q.name,this.blending=Q.blending,this.side=Q.side,this.vertexColors=Q.vertexColors,this.opacity=Q.opacity,this.transparent=Q.transparent,this.blendSrc=Q.blendSrc,this.blendDst=Q.blendDst,this.blendEquation=Q.blendEquation,this.blendSrcAlpha=Q.blendSrcAlpha,this.blendDstAlpha=Q.blendDstAlpha,this.blendEquationAlpha=Q.blendEquationAlpha,this.blendColor.copy(Q.blendColor),this.blendAlpha=Q.blendAlpha,this.depthFunc=Q.depthFunc,this.depthTest=Q.depthTest,this.depthWrite=Q.depthWrite,this.stencilWriteMask=Q.stencilWriteMask,this.stencilFunc=Q.stencilFunc,this.stencilRef=Q.stencilRef,this.stencilFuncMask=Q.stencilFuncMask,this.stencilFail=Q.stencilFail,this.stencilZFail=Q.stencilZFail,this.stencilZPass=Q.stencilZPass,this.stencilWrite=Q.stencilWrite;let $=Q.clippingPlanes,Z=null;if($!==null){let J=$.length;Z=new Array(J);for(let K=0;K!==J;++K)Z[K]=$[K].clone()}return this.clippingPlanes=Z,this.clipIntersection=Q.clipIntersection,this.clipShadows=Q.clipShadows,this.shadowSide=Q.shadowSide,this.colorWrite=Q.colorWrite,this.precision=Q.precision,this.polygonOffset=Q.polygonOffset,this.polygonOffsetFactor=Q.polygonOffsetFactor,this.polygonOffsetUnits=Q.polygonOffsetUnits,this.dithering=Q.dithering,this.alphaTest=Q.alphaTest,this.alphaHash=Q.alphaHash,this.alphaToCoverage=Q.alphaToCoverage,this.premultipliedAlpha=Q.premultipliedAlpha,this.forceSinglePass=Q.forceSinglePass,this.allowOverride=Q.allowOverride,this.visible=Q.visible,this.toneMapped=Q.toneMapped,this.userData=JSON.parse(JSON.stringify(Q.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(Q){if(Q===!0)this.version++}}class m$ extends x9{constructor(Q){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new U6(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.alphaMap=Q.alphaMap,this.rotation=Q.rotation,this.sizeAttenuation=Q.sizeAttenuation,this.fog=Q.fog,this}}var DQ,G$=new T,BQ=new T,OQ=new T,MQ=new e,V$=new e,GU=new S6,SZ=new T,z$=new T,jZ=new T,gY=new e,rK=new e,pY=new e;class HJ extends L8{constructor(Q=new m$){super();if(this.isSprite=!0,this.type="Sprite",DQ===void 0){DQ=new t6;let $=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Z=new FJ($,5);DQ.setIndex([0,1,2,0,2,3]),DQ.setAttribute("position",new jQ(Z,3,0,!1)),DQ.setAttribute("uv",new jQ(Z,2,3,!1))}this.geometry=DQ,this.material=Q,this.center=new e(0.5,0.5),this.count=1}intersectsFrustum(Q){return Q.intersectsSprite(this)}raycast(Q,$){if(Q.camera===null)t0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(BQ.setFromMatrixScale(this.matrixWorld),GU.copy(Q.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(Q.camera.matrixWorldInverse,this.matrixWorld),OQ.setFromMatrixPosition(this.modelViewMatrix),Q.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)BQ.multiplyScalar(-OQ.z);let Z=this.material.rotation,J,K;if(Z!==0)K=Math.cos(Z),J=Math.sin(Z);let X=this.center;wZ(SZ.set(-0.5,-0.5,0),OQ,X,BQ,J,K),wZ(z$.set(0.5,-0.5,0),OQ,X,BQ,J,K),wZ(jZ.set(0.5,0.5,0),OQ,X,BQ,J,K),gY.set(0,0),rK.set(1,0),pY.set(1,1);let Y=Q.ray.intersectTriangle(SZ,z$,jZ,!1,G$);if(Y===null){if(wZ(z$.set(-0.5,0.5,0),OQ,X,BQ,J,K),rK.set(0,1),Y=Q.ray.intersectTriangle(SZ,jZ,z$,!1,G$),Y===null)return}let W=Q.ray.origin.distanceTo(G$);if(W<Q.near||W>Q.far)return;$.push({distance:W,point:G$.clone(),uv:w9.getInterpolation(G$,SZ,z$,jZ,gY,rK,pY,new e),face:null,object:this})}copy(Q,$){if(super.copy(Q,$),Q.center!==void 0)this.center.copy(Q.center);return this.material=Q.material,this.count=Q.count,this}toJSON(Q){let $=super.toJSON(Q);return $.object.center=this.center.toArray(),$.object.count=this.count,$}}function wZ(Q,$,Z,J,K,X){if(MQ.subVectors(Q,Z).addScalar(0.5).multiply(J),K!==void 0)V$.x=X*MQ.x-K*MQ.y,V$.y=K*MQ.x+X*MQ.y;else V$.copy(MQ);Q.copy($),Q.x+=V$.x,Q.y+=V$.y,Q.applyMatrix4(GU)}var $7=new T,tK=new T,vZ=new T,yZ=new T;class a7{constructor(Q=new T,$=new T(0,0,-1)){this.origin=Q,this.direction=$}set(Q,$){return this.origin.copy(Q),this.direction.copy($),this}copy(Q){return this.origin.copy(Q.origin),this.direction.copy(Q.direction),this}at(Q,$){return $.copy(this.origin).addScaledVector(this.direction,Q)}lookAt(Q){return this.direction.copy(Q).sub(this.origin).normalize(),this}recast(Q){return this.origin.copy(this.at(Q,$7)),this}closestPointToPoint(Q,$){$.subVectors(Q,this.origin);let Z=$.dot(this.direction);if(Z<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(Q){return Math.sqrt(this.distanceSqToPoint(Q))}distanceSqToPoint(Q){let $=$7.subVectors(Q,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(Q);return $7.copy(this.origin).addScaledVector(this.direction,$),$7.distanceToSquared(Q)}distanceSqToSegment(Q,$,Z,J){tK.copy(Q).add($).multiplyScalar(0.5),vZ.copy($).sub(Q).normalize(),yZ.copy(this.origin).sub(tK);let K=Q.distanceTo($)*0.5,X=-this.direction.dot(vZ),Y=yZ.dot(this.direction),W=-yZ.dot(vZ),U=yZ.lengthSq(),q=Math.abs(1-X*X),N,F,H,G;if(q>0)if(N=X*W-Y,F=X*Y-W,G=K*q,N>=0)if(F>=-G)if(F<=G){let V=1/q;N*=V,F*=V,H=N*(N+X*F+2*Y)+F*(X*N+F+2*W)+U}else F=K,N=Math.max(0,-(X*F+Y)),H=-N*N+F*(F+2*W)+U;else F=-K,N=Math.max(0,-(X*F+Y)),H=-N*N+F*(F+2*W)+U;else if(F<=-G)N=Math.max(0,-(-X*K+Y)),F=N>0?-K:Math.min(Math.max(-K,-W),K),H=-N*N+F*(F+2*W)+U;else if(F<=G)N=0,F=Math.min(Math.max(-K,-W),K),H=F*(F+2*W)+U;else N=Math.max(0,-(X*K+Y)),F=N>0?K:Math.min(Math.max(-K,-W),K),H=-N*N+F*(F+2*W)+U;else F=X>0?-K:K,N=Math.max(0,-(X*F+Y)),H=-N*N+F*(F+2*W)+U;if(Z)Z.copy(this.origin).addScaledVector(this.direction,N);if(J)J.copy(tK).addScaledVector(vZ,F);return H}intersectSphere(Q,$){if(Q.radius<0)return null;$7.subVectors(Q.center,this.origin);let Z=$7.dot(this.direction),J=$7.dot($7)-Z*Z,K=Q.radius*Q.radius;if(J>K)return null;let X=Math.sqrt(K-J),Y=Z-X,W=Z+X;if(W<0)return null;if(Y<0)return this.at(W,$);return this.at(Y,$)}intersectsSphere(Q){if(Q.radius<0)return!1;return this.distanceSqToPoint(Q.center)<=Q.radius*Q.radius}distanceToPlane(Q){let $=Q.normal.dot(this.direction);if($===0){if(Q.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(Q.normal)+Q.constant)/$;return Z>=0?Z:null}intersectPlane(Q,$){let Z=this.distanceToPlane(Q);if(Z===null)return null;return this.at(Z,$)}intersectsPlane(Q){let $=Q.distanceToPoint(this.origin);if($===0)return!0;if(Q.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(Q,$){let Z,J,K,X,Y,W,U=1/this.direction.x,q=1/this.direction.y,N=1/this.direction.z,F=this.origin;if(U>=0)Z=(Q.min.x-F.x)*U,J=(Q.max.x-F.x)*U;else Z=(Q.max.x-F.x)*U,J=(Q.min.x-F.x)*U;if(q>=0)K=(Q.min.y-F.y)*q,X=(Q.max.y-F.y)*q;else K=(Q.max.y-F.y)*q,X=(Q.min.y-F.y)*q;if(Z>X||K>J)return null;if(K>Z||isNaN(Z))Z=K;if(X<J||isNaN(J))J=X;if(N>=0)Y=(Q.min.z-F.z)*N,W=(Q.max.z-F.z)*N;else Y=(Q.max.z-F.z)*N,W=(Q.min.z-F.z)*N;if(Z>W||Y>J)return null;if(Y>Z||Z!==Z)Z=Y;if(W<J||J!==J)J=W;if(J<0)return null;return this.at(Z>=0?Z:J,$)}intersectsBox(Q){return this.intersectBox(Q,$7)!==null}intersectTriangle(Q,$,Z,J,K){let X=this.origin,Y=this.direction,W=Y.x,U=Y.y,q=Y.z,N=Q.x-X.x,F=Q.y-X.y,H=Q.z-X.z,G=$.x-X.x,V=$.y-X.y,k=$.z-X.z,z=Z.x-X.x,E=Z.y-X.y,_=Z.z-X.z,I=Math.abs(W),P=Math.abs(U),A=Math.abs(q),C,L,M,j,x,B,w,v,y,p,m,f;if(I>=P&&I>=A)if(M=W,B=N,y=G,f=z,W>=0)C=U,L=q,j=F,x=H,w=V,v=k,p=E,m=_;else C=q,L=U,j=H,x=F,w=k,v=V,p=_,m=E;else if(P>=A)if(M=U,B=F,y=V,f=E,U>=0)C=q,L=W,j=H,x=N,w=k,v=G,p=_,m=z;else C=W,L=q,j=N,x=H,w=G,v=k,p=z,m=_;else if(M=q,B=H,y=k,f=_,q>=0)C=W,L=U,j=N,x=F,w=G,v=V,p=z,m=E;else C=U,L=W,j=F,x=N,w=V,v=G,p=E,m=z;if(M===0)return null;let o=C/M,u=L/M,n=1/M,G0=j-o*B,F0=x-u*B,a=w-o*y,K0=v-u*y,T0=p-o*f,g0=m-u*f,n0=T0*K0-g0*a,w0=G0*g0-F0*T0,T6=a*F0-K0*G0;if(J){if(n0<0||w0<0||T6<0)return null}else if((n0<0||w0<0||T6<0)&&(n0>0||w0>0||T6>0))return null;let L6=n0+w0+T6;if(L6===0)return null;let Q6=n*(n0*B+w0*y+T6*f);if(L6>0?Q6<0:Q6>0)return null;return this.at(Q6/L6,K)}applyMatrix4(Q){return this.origin.applyMatrix4(Q),this.direction.transformDirection(Q),this}equals(Q){return Q.origin.equals(this.origin)&&Q.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class M8 extends x9{constructor(Q){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new U6(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new E8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.lightMap=Q.lightMap,this.lightMapIntensity=Q.lightMapIntensity,this.aoMap=Q.aoMap,this.aoMapIntensity=Q.aoMapIntensity,this.specularMap=Q.specularMap,this.alphaMap=Q.alphaMap,this.envMap=Q.envMap,this.envMapRotation.copy(Q.envMapRotation),this.combine=Q.combine,this.reflectivity=Q.reflectivity,this.refractionRatio=Q.refractionRatio,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.wireframeLinecap=Q.wireframeLinecap,this.wireframeLinejoin=Q.wireframeLinejoin,this.fog=Q.fog,this}}var mY=new S6,b7=new a7,fZ=new D7,uY=new T,hZ=new T,xZ=new T,bZ=new T,lY=new T,dY=new T,cY=new T,gZ=new e,pZ=new e,mZ=new e,eK=new d6,uZ=new d6,sY=new T,lZ=new T;class N0 extends L8{constructor(Q=new t6,$=new M8){super();this.isMesh=!0,this.type="Mesh",this.geometry=Q,this.material=$,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(Q,$){if(super.copy(Q,$),Q.morphTargetInfluences!==void 0)this.morphTargetInfluences=Q.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(Q.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},Q.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(Q.material)?Q.material.slice():Q.material,this.geometry=Q.geometry,this.count=Q.count,this}updateMorphTargets(){let $=this.geometry.morphAttributes,Z=Object.keys($);if(Z.length>0){let J=$[Z[0]];if(J!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=J.length;K<X;K++){let Y=J[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}getVertexPosition(Q,$){return this.getVertexAttribute("position",Q,$)}getVertexAttribute(Q,$,Z){let J=this.geometry,K=J.attributes[Q],X=J.morphAttributes[Q],Y=J.morphTargetsRelative;Z.fromBufferAttribute(K,$);let W=this.morphTargetInfluences;if(X&&W){uZ.setScalar(0);for(let U=0,q=X.length;U<q;U++){let N=W[U];if(N===0)continue;if(eK.fromBufferAttribute(X[U],$),Y)uZ.addScaledVector(eK,N);else uZ.addScaledVector(eK.sub(Z),N)}Z.add(uZ)}return Z}intersectsFrustum(Q){return Q.intersectsObject(this)}raycast(Q,$){let Z=this.geometry,J=this.material,K=this.matrixWorld;if(J===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(fZ.copy(Z.boundingSphere),fZ.applyMatrix4(K),b7.copy(Q.ray).recast(Q.near),fZ.containsPoint(b7.origin)===!1){if(b7.intersectSphere(fZ,uY)===null)return;if(b7.origin.distanceToSquared(uY)>(Q.far-Q.near)**2)return}if(mY.copy(K).invert(),b7.copy(Q.ray).applyMatrix4(mY),Z.boundingBox!==null){if(b7.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(Q,$,b7)}_computeIntersections(Q,$,Z){let J,K=this.geometry,X=this.material,Y=K.index,W=K.attributes.position,U=K.attributes.uv,q=K.attributes.uv1,N=K.attributes.normal,F=K.groups,H=K.drawRange;if(Y!==null)if(Array.isArray(X))for(let G=0,V=F.length;G<V;G++){let k=F[G],z=X[k.materialIndex],E=Math.max(k.start,H.start),_=Math.min(Y.count,Math.min(k.start+k.count,H.start+H.count));for(let I=E,P=_;I<P;I+=3){let A=Y.getX(I),C=Y.getX(I+1),L=Y.getX(I+2);if(J=dZ(this,z,Q,Z,U,q,N,A,C,L),J)J.faceIndex=Math.floor(I/3),J.face.materialIndex=k.materialIndex,$.push(J)}}else{let G=Math.max(0,H.start),V=Math.min(Y.count,H.start+H.count);for(let k=G,z=V;k<z;k+=3){let E=Y.getX(k),_=Y.getX(k+1),I=Y.getX(k+2);if(J=dZ(this,X,Q,Z,U,q,N,E,_,I),J)J.faceIndex=Math.floor(k/3),$.push(J)}}else if(W!==void 0)if(Array.isArray(X))for(let G=0,V=F.length;G<V;G++){let k=F[G],z=X[k.materialIndex],E=Math.max(k.start,H.start),_=Math.min(W.count,Math.min(k.start+k.count,H.start+H.count));for(let I=E,P=_;I<P;I+=3){let A=I,C=I+1,L=I+2;if(J=dZ(this,z,Q,Z,U,q,N,A,C,L),J)J.faceIndex=Math.floor(I/3),J.face.materialIndex=k.materialIndex,$.push(J)}}else{let G=Math.max(0,H.start),V=Math.min(W.count,H.start+H.count);for(let k=G,z=V;k<z;k+=3){let E=k,_=k+1,I=k+2;if(J=dZ(this,X,Q,Z,U,q,N,E,_,I),J)J.faceIndex=Math.floor(k/3),$.push(J)}}}}function eF(Q,$,Z,J,K,X,Y,W){let U;if($.side===1)U=J.intersectTriangle(Y,X,K,!0,W);else U=J.intersectTriangle(K,X,Y,$.side===0,W);if(U===null)return null;lZ.copy(W),lZ.applyMatrix4(Q.matrixWorld);let q=Z.ray.origin.distanceTo(lZ);if(q<Z.near||q>Z.far)return null;return{distance:q,point:lZ.clone(),object:Q}}function dZ(Q,$,Z,J,K,X,Y,W,U,q){Q.getVertexAttribute("position",W,hZ),Q.getVertexAttribute("position",U,xZ),Q.getVertexAttribute("position",q,bZ);let N=eF(Q,$,Z,J,hZ,xZ,bZ,sY);if(N){let F=new T;if(w9.getBarycoord(sY,hZ,xZ,bZ,F),K)Q.getVertexAttribute("uv",W,gZ),Q.getVertexAttribute("uv",U,pZ),Q.getVertexAttribute("uv",q,mZ),N.uv=new e().addScaledVector(gZ,F.x).addScaledVector(pZ,F.y).addScaledVector(mZ,F.z);if(X)Q.getVertexAttribute("uv1",W,gZ),Q.getVertexAttribute("uv1",U,pZ),Q.getVertexAttribute("uv1",q,mZ),N.uv1=new e().addScaledVector(gZ,F.x).addScaledVector(pZ,F.y).addScaledVector(mZ,F.z);if(Y){if(Q.getVertexAttribute("normal",W,lY),Q.getVertexAttribute("normal",U,dY),Q.getVertexAttribute("normal",q,cY),N.normal=new T().addScaledVector(lY,F.x).addScaledVector(dY,F.y).addScaledVector(cY,F.z),N.normal.dot(J.direction)>0)N.normal.multiplyScalar(-1)}let H={a:W,b:U,c:q,normal:new T,materialIndex:0};w9.getNormal(hZ,xZ,bZ,H.normal),N.face=H,N.barycoord=F}return N}class GJ extends O8{constructor(Q=null,$=1,Z=1,J,K,X,Y,W,U=1003,q=1003,N,F){super(null,X,Y,W,U,q,J,K,N,F);this.isDataTexture=!0,this.image={data:Q,width:$,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class I$ extends z8{constructor(Q,$,Z,J=1){super(Q,$,Z);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=J}copy(Q){return super.copy(Q),this.meshPerAttribute=Q.meshPerAttribute,this}toJSON(){let Q=super.toJSON();return Q.meshPerAttribute=this.meshPerAttribute,Q.isInstancedBufferAttribute=!0,Q}}var _Q=new S6,nY=new S6,cZ=[],iY=new Y7,QH=new S6,E$=new N0,L$=new D7;class VJ extends N0{constructor(Q,$,Z){super(Q,$);this.isInstancedMesh=!0,this.instanceMatrix=new I$(new Float32Array(Z*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=Z,this.boundingBox=null,this.boundingSphere=null;for(let J=0;J<Z;J++)this.setMatrixAt(J,QH)}computeBoundingBox(){let Q=this.geometry,$=this.count;if(this.boundingBox===null)this.boundingBox=new Y7;if(Q.boundingBox===null)Q.computeBoundingBox();this.boundingBox.makeEmpty();for(let Z=0;Z<$;Z++)this.getMatrixAt(Z,_Q),iY.copy(Q.boundingBox).applyMatrix4(_Q),this.boundingBox.union(iY)}computeBoundingSphere(){let Q=this.geometry,$=this.count;if(this.boundingSphere===null)this.boundingSphere=new D7;if(Q.boundingSphere===null)Q.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Z=0;Z<$;Z++)this.getMatrixAt(Z,_Q),L$.copy(Q.boundingSphere).applyMatrix4(_Q),this.boundingSphere.union(L$)}copy(Q,$){return super.copy(Q,$),this.instanceMatrix.copy(Q.instanceMatrix),this.morphTexture=Q.morphTexture!==null?Q.morphTexture.clone():null,this.instanceColor=Q.instanceColor!==null?Q.instanceColor.clone():null,this.count=Q.count,this.boundingBox=Q.boundingBox!==null?Q.boundingBox.clone():null,this.boundingSphere=Q.boundingSphere!==null?Q.boundingSphere.clone():null,this}getColorAt(Q,$){if(this.instanceColor===null)return $.setRGB(1,1,1);else return $.fromArray(this.instanceColor.array,Q*3)}getMatrixAt(Q,$){return $.fromArray(this.instanceMatrix.array,Q*16)}getMorphAt(Q,$){let Z=$.morphTargetInfluences,J=this.morphTexture.source.data.data,K=Z.length+1,X=Q*K+1;for(let Y=0;Y<Z.length;Y++)Z[Y]=J[X+Y]}raycast(Q,$){let Z=this.matrixWorld,J=this.count;if(E$.geometry=this.geometry,E$.material=this.material,E$.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(L$.copy(this.boundingSphere),L$.applyMatrix4(Z),Q.ray.intersectsSphere(L$)===!1)return;for(let K=0;K<J;K++){this.getMatrixAt(K,_Q),nY.multiplyMatrices(Z,_Q),E$.matrixWorld=nY,E$.raycast(Q,cZ);for(let X=0,Y=cZ.length;X<Y;X++){let W=cZ[X];W.instanceId=K,W.object=this,$.push(W)}cZ.length=0}}setColorAt(Q,$){if(this.instanceColor===null)this.instanceColor=new I$(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return $.toArray(this.instanceColor.array,Q*3),this}setMatrixAt(Q,$){return $.toArray(this.instanceMatrix.array,Q*16),this}setMorphAt(Q,$){let Z=$.morphTargetInfluences,J=Z.length+1;if(this.morphTexture===null)this.morphTexture=new GJ(new Float32Array(J*this.count),J,this.count,1028,1015);let K=this.morphTexture.source.data.data,X=0;for(let U=0;U<Z.length;U++)X+=Z[U];let Y=this.geometry.morphTargetsRelative?1:1-X,W=J*Q;return K[W]=Y,K.set(Z,W+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var g7=new D7,$H=new e(0.5,0.5),sZ=new T;class m7{constructor(Q=new W9,$=new W9,Z=new W9,J=new W9,K=new W9,X=new W9){this.planes=[Q,$,Z,J,K,X]}set(Q,$,Z,J,K,X){let Y=this.planes;return Y[0].copy(Q),Y[1].copy($),Y[2].copy(Z),Y[3].copy(J),Y[4].copy(K),Y[5].copy(X),this}copy(Q){let $=this.planes;for(let Z=0;Z<6;Z++)$[Z].copy(Q.planes[Z]);return this}setFromProjectionMatrix(Q,$=2000,Z=!1){let J=this.planes,K=Q.elements,X=K[0],Y=K[1],W=K[2],U=K[3],q=K[4],N=K[5],F=K[6],H=K[7],G=K[8],V=K[9],k=K[10],z=K[11],E=K[12],_=K[13],I=K[14],P=K[15];if(J[0].setComponents(U-X,H-q,z-G,P-E).normalize(),J[1].setComponents(U+X,H+q,z+G,P+E).normalize(),J[2].setComponents(U+Y,H+N,z+V,P+_).normalize(),J[3].setComponents(U-Y,H-N,z-V,P-_).normalize(),Z)J[4].setComponents(W,F,k,I).normalize(),J[5].setComponents(U-W,H-F,z-k,P-I).normalize();else if(J[4].setComponents(U-W,H-F,z-k,P-I).normalize(),$===2000)J[5].setComponents(U+W,H+F,z+k,P+I).normalize();else if($===2001)J[5].setComponents(W,F,k,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(Q){if(Q.boundingSphere!==void 0){if(Q.boundingSphere===null)Q.computeBoundingSphere();g7.copy(Q.boundingSphere).applyMatrix4(Q.matrixWorld)}else{let $=Q.geometry;if($.boundingSphere===null)$.computeBoundingSphere();g7.copy($.boundingSphere).applyMatrix4(Q.matrixWorld)}return this.intersectsSphere(g7)}intersectsSprite(Q){g7.center.set(0,0,0);let $=$H.distanceTo(Q.center);return g7.radius=0.7071067811865476+$,g7.applyMatrix4(Q.matrixWorld),this.intersectsSphere(g7)}intersectsSphere(Q){let $=this.planes,Z=Q.center,J=-Q.radius;for(let K=0;K<6;K++)if($[K].distanceToPoint(Z)<J)return!1;return!0}intersectsBox(Q){let $=this.planes;for(let Z=0;Z<6;Z++){let J=$[Z];if(sZ.x=J.normal.x>0?Q.max.x:Q.min.x,sZ.y=J.normal.y>0?Q.max.y:Q.min.y,sZ.z=J.normal.z>0?Q.max.z:Q.min.z,J.distanceToPoint(sZ)<0)return!1}return!0}containsPoint(Q){let $=this.planes;for(let Z=0;Z<6;Z++)if($[Z].distanceToPoint(Q)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var oY=new S6;class zJ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(Q){let $=Q.cameras,Z=this._frustums;for(let J=0;J<$.length;J++){let K=$[J];if(oY.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Z[J]===void 0)Z[J]=new m7;Z[J].setFromProjectionMatrix(oY,K.coordinateSystem,K.reversedDepth)}return this._count=$.length,this}getFrustum(Q){return this._frustums[Q]}intersectsObject(Q){let $=this._frustums;for(let Z=0;Z<this._count;Z++)if($[Z].intersectsObject(Q))return!0;return!1}intersectsSprite(Q){let $=this._frustums;for(let Z=0;Z<this._count;Z++)if($[Z].intersectsSprite(Q))return!0;return!1}intersectsSphere(Q){let $=this._frustums;for(let Z=0;Z<this._count;Z++)if($[Z].intersectsSphere(Q))return!0;return!1}intersectsBox(Q){let $=this._frustums;for(let Z=0;Z<this._count;Z++)if($[Z].intersectsBox(Q))return!0;return!1}containsPoint(Q){let $=this._frustums;for(let Z=0;Z<this._count;Z++)if($[Z].containsPoint(Q))return!0;return!1}copy(Q){this.coordinateSystem=Q.coordinateSystem;let $=this._frustums,Z=Q._frustums;for(let J=0;J<Q._count;J++){if($[J]===void 0)$[J]=new m7;$[J].copy(Z[J])}return this._count=Q._count,this}clone(){return new zJ().copy(this)}}class u$ extends x9{constructor(Q){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new U6(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.alphaMap=Q.alphaMap,this.size=Q.size,this.sizeAttenuation=Q.sizeAttenuation,this.fog=Q.fog,this}}var aY=new S6,K5=new a7,nZ=new D7,iZ=new T;class EJ extends L8{constructor(Q=new t6,$=new u$){super();this.isPoints=!0,this.type="Points",this.geometry=Q,this.material=$,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(Q,$){if(super.copy(Q,$),Q.morphTargetInfluences!==void 0)this.morphTargetInfluences=Q.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(Q.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},Q.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(Q.material)?Q.material.slice():Q.material,this.geometry=Q.geometry,this}intersectsFrustum(Q){return Q.intersectsObject(this)}raycast(Q,$){let Z=this.geometry,J=this.matrixWorld,K=Q.params.Points.threshold,X=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(nZ.copy(Z.boundingSphere),nZ.applyMatrix4(J),nZ.radius+=K,Q.ray.intersectsSphere(nZ)===!1)return;aY.copy(J).invert(),K5.copy(Q.ray).applyMatrix4(aY);let Y=K/J.getMaxScaleOnAxis(),W=Y*Y,U=Z.index,N=Z.attributes.position;if(U!==null){let F=Math.max(0,X.start),H=Math.min(U.count,X.start+X.count);for(let G=F,V=H;G<V;G++){let k=U.getX(G);iZ.fromBufferAttribute(N,k),rY(iZ,k,W,J,Q,$,this)}}else{let F=Math.max(0,X.start),H=Math.min(N.count,X.start+X.count);for(let G=F,V=H;G<V;G++)iZ.fromBufferAttribute(N,G),rY(iZ,G,W,J,Q,$,this)}}updateMorphTargets(){let $=this.geometry.morphAttributes,Z=Object.keys($);if(Z.length>0){let J=$[Z[0]];if(J!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=J.length;K<X;K++){let Y=J[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}}function rY(Q,$,Z,J,K,X,Y){let W=K5.distanceSqToPoint(Q);if(W<Z){let U=new T;K5.closestPointToPoint(Q,U),U.applyMatrix4(J);let q=K.ray.origin.distanceTo(U);if(q<K.near||q>K.far)return;X.push({distance:q,distanceToRay:Math.sqrt(W),point:U,index:$,face:null,faceIndex:null,barycoord:null,object:Y})}}class LJ extends O8{constructor(Q=[],$=301,Z,J,K,X,Y,W,U,q){super(Q,$,Z,J,K,X,Y,W,U,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(Q){this.image=Q}}class B7 extends O8{constructor(Q,$,Z,J,K,X,Y,W,U){super(Q,$,Z,J,K,X,Y,W,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class O7 extends O8{constructor(Q,$,Z=1014,J,K,X,Y=1003,W=1003,U,q=1026,N=1){if(q!==1026&&q!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let F={width:Q,height:$,depth:N};super(F,J,K,X,Y,W,q,Z,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(Q){return super.copy(Q),this.source=new h$(Object.assign({},Q.image)),this.compareFunction=Q.compareFunction,this}toJSON(Q){let $=super.toJSON(Q);return $.compareFunction=this.compareFunction,$}}class RJ extends O7{constructor(Q,$=1014,Z=301,J,K,X=1003,Y=1003,W,U=1026){let q={width:Q,height:Q,depth:1},N=[q,q,q,q,q,q];super(Q,Q,$,Z,J,K,X,Y,W,U);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(Q){this.image=Q}}class kJ extends O8{constructor(Q=null){super();this.sourceTexture=Q,this.isExternalTexture=!0}copy(Q){return super.copy(Q),this.sourceTexture=Q.sourceTexture,this}}class J6 extends t6{constructor(Q=1,$=1,Z=1,J=1,K=1,X=1){super();this.type="BoxGeometry",this.parameters={width:Q,height:$,depth:Z,widthSegments:J,heightSegments:K,depthSegments:X};let Y=this;J=Math.floor(J),K=Math.floor(K),X=Math.floor(X);let W=[],U=[],q=[],N=[],F=0,H=0;G("z","y","x",-1,-1,Z,$,Q,X,K,0),G("z","y","x",1,-1,Z,$,-Q,X,K,1),G("x","z","y",1,1,Q,Z,$,J,X,2),G("x","z","y",1,-1,Q,Z,-$,J,X,3),G("x","y","z",1,-1,Q,$,Z,J,K,4),G("x","y","z",-1,-1,Q,$,-Z,J,K,5),this.setIndex(W),this.setAttribute("position",new A6(U,3)),this.setAttribute("normal",new A6(q,3)),this.setAttribute("uv",new A6(N,2));function G(V,k,z,E,_,I,P,A,C,L,M){let j=I/C,x=P/L,B=I/2,w=P/2,v=A/2,y=C+1,p=L+1,m=0,f=0,o=new T;for(let u=0;u<p;u++){let n=u*x-w;for(let G0=0;G0<y;G0++){let F0=G0*j-B;o[V]=F0*E,o[k]=n*_,o[z]=v,U.push(o.x,o.y,o.z),o[V]=0,o[k]=0,o[z]=A>0?1:-1,q.push(o.x,o.y,o.z),N.push(G0/C),N.push(1-u/L),m+=1}}for(let u=0;u<L;u++)for(let n=0;n<C;n++){let G0=F+n+y*u,F0=F+n+y*(u+1),a=F+(n+1)+y*(u+1),K0=F+(n+1)+y*u;W.push(G0,F0,K0),W.push(F0,a,K0),f+=6}Y.addGroup(H,f,M),H+=f,F+=m}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new J6(Q.width,Q.height,Q.depth,Q.widthSegments,Q.heightSegments,Q.depthSegments)}}class l$ extends t6{constructor(Q=1,$=32,Z=0,J=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:Q,segments:$,thetaStart:Z,thetaLength:J},$=Math.max(3,$);let K=[],X=[],Y=[],W=[],U=new T,q=new e;X.push(0,0,0),Y.push(0,0,1),W.push(0.5,0.5);for(let N=0,F=3;N<=$;N++,F+=3){let H=Z+N/$*J;U.x=Q*Math.cos(H),U.y=Q*Math.sin(H),X.push(U.x,U.y,U.z),Y.push(0,0,1),q.x=(X[F]/Q+1)/2,q.y=(X[F+1]/Q+1)/2,W.push(q.x,q.y)}for(let N=1;N<=$;N++)K.push(N,N+1,0);this.setIndex(K),this.setAttribute("position",new A6(X,3)),this.setAttribute("normal",new A6(Y,3)),this.setAttribute("uv",new A6(W,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new l$(Q.radius,Q.segments,Q.thetaStart,Q.thetaLength)}}class M6 extends t6{constructor(Q=1,$=1,Z=1,J=32,K=1,X=!1,Y=0,W=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:Q,radiusBottom:$,height:Z,radialSegments:J,heightSegments:K,openEnded:X,thetaStart:Y,thetaLength:W};let U=this;J=Math.floor(J),K=Math.floor(K);let q=[],N=[],F=[],H=[],G=0,V=[],k=Z/2,z=0;if(E(),X===!1){if(Q>0)_(!0);if($>0)_(!1)}this.setIndex(q),this.setAttribute("position",new A6(N,3)),this.setAttribute("normal",new A6(F,3)),this.setAttribute("uv",new A6(H,2));function E(){let I=new T,P=new T,A=0,C=($-Q)/Z;for(let L=0;L<=K;L++){let M=[],j=L/K,x=j*($-Q)+Q;for(let B=0;B<=J;B++){let w=B/J,v=w*W+Y,y=Math.sin(v),p=Math.cos(v);P.x=x*y,P.y=-j*Z+k,P.z=x*p,N.push(P.x,P.y,P.z),I.set(y,C,p).normalize(),F.push(I.x,I.y,I.z),H.push(w,1-j),M.push(G++)}V.push(M)}for(let L=0;L<J;L++)for(let M=0;M<K;M++){let j=V[M][L],x=V[M+1][L],B=V[M+1][L+1],w=V[M][L+1];if(Q>0||M!==0)q.push(j,x,w),A+=3;if($>0||M!==K-1)q.push(x,B,w),A+=3}U.addGroup(z,A,0),z+=A}function _(I){let P=G,A=new e,C=new T,L=0,M=I===!0?Q:$,j=I===!0?1:-1;for(let B=1;B<=J;B++)N.push(0,k*j,0),F.push(0,j,0),H.push(0.5,0.5),G++;let x=G;for(let B=0;B<=J;B++){let v=B/J*W+Y,y=Math.cos(v),p=Math.sin(v);C.x=M*p,C.y=k*j,C.z=M*y,N.push(C.x,C.y,C.z),F.push(0,j,0),A.x=y*0.5+0.5,A.y=p*0.5*j+0.5,H.push(A.x,A.y),G++}for(let B=0;B<J;B++){let w=P+B,v=x+B;if(I===!0)q.push(v,v+1,w);else q.push(v+1,v,w);L+=3}U.addGroup(z,L,I===!0?1:2),z+=L}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new M6(Q.radiusTop,Q.radiusBottom,Q.height,Q.radialSegments,Q.heightSegments,Q.openEnded,Q.thetaStart,Q.thetaLength)}}class Z8 extends M6{constructor(Q=1,$=1,Z=32,J=1,K=!1,X=0,Y=Math.PI*2){super(0,Q,$,Z,J,K,X,Y);this.type="ConeGeometry",this.parameters={radius:Q,height:$,radialSegments:Z,heightSegments:J,openEnded:K,thetaStart:X,thetaLength:Y}}static fromJSON(Q){return new Z8(Q.radius,Q.height,Q.radialSegments,Q.heightSegments,Q.openEnded,Q.thetaStart,Q.thetaLength)}}class d$ extends t6{constructor(Q=[],$=[],Z=1,J=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:Q,indices:$,radius:Z,detail:J};let K=[],X=[];if(Y(J),U(Z),q(),this.setAttribute("position",new A6(K,3)),this.setAttribute("normal",new A6(K.slice(),3)),this.setAttribute("uv",new A6(X,2)),J===0)this.computeVertexNormals();else this.normalizeNormals();function Y(E){let _=new T,I=new T,P=new T;for(let A=0;A<$.length;A+=3)H($[A+0],_),H($[A+1],I),H($[A+2],P),W(_,I,P,E)}function W(E,_,I,P){let A=P+1,C=[];for(let L=0;L<=A;L++){C[L]=[];let M=E.clone().lerp(I,L/A),j=_.clone().lerp(I,L/A),x=A-L;for(let B=0;B<=x;B++)if(B===0&&L===A)C[L][B]=M;else C[L][B]=M.clone().lerp(j,B/x)}for(let L=0;L<A;L++)for(let M=0;M<2*(A-L)-1;M++){let j=Math.floor(M/2);if(M%2===0)F(C[L][j+1]),F(C[L+1][j]),F(C[L][j]);else F(C[L][j+1]),F(C[L+1][j+1]),F(C[L+1][j])}}function U(E){let _=new T;for(let I=0;I<K.length;I+=3)_.x=K[I+0],_.y=K[I+1],_.z=K[I+2],_.normalize().multiplyScalar(E),K[I+0]=_.x,K[I+1]=_.y,K[I+2]=_.z}function q(){let E=new T;for(let _=0;_<K.length;_+=3){E.x=K[_+0],E.y=K[_+1],E.z=K[_+2];let I=k(E)/2/Math.PI+0.5,P=z(E)/Math.PI+0.5;X.push(I,1-P)}G(),N()}function N(){for(let E=0;E<X.length;E+=6){let _=X[E+0],I=X[E+2],P=X[E+4],A=Math.max(_,I,P),C=Math.min(_,I,P);if(A>0.9&&C<0.1){if(_<0.2)X[E+0]+=1;if(I<0.2)X[E+2]+=1;if(P<0.2)X[E+4]+=1}}}function F(E){K.push(E.x,E.y,E.z)}function H(E,_){let I=E*3;_.x=Q[I+0],_.y=Q[I+1],_.z=Q[I+2]}function G(){let E=new T,_=new T,I=new T,P=new T,A=new e,C=new e,L=new e;for(let M=0,j=0;M<K.length;M+=9,j+=6){E.set(K[M+0],K[M+1],K[M+2]),_.set(K[M+3],K[M+4],K[M+5]),I.set(K[M+6],K[M+7],K[M+8]),A.set(X[j+0],X[j+1]),C.set(X[j+2],X[j+3]),L.set(X[j+4],X[j+5]),P.copy(E).add(_).add(I).divideScalar(3);let x=k(P);V(A,j+0,E,x),V(C,j+2,_,x),V(L,j+4,I,x)}}function V(E,_,I,P){if(P<0&&E.x===1)X[_]=E.x-1;if(I.x===0&&I.z===0)X[_]=P/2/Math.PI+0.5}function k(E){return Math.atan2(E.z,-E.x)}function z(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new d$(Q.vertices,Q.indices,Q.radius,Q.detail)}}class G9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$6("Curve: .getPoint() not implemented.")}getPointAt(Q,$){let Z=this.getUtoTmapping(Q);return this.getPoint(Z,$)}getPoints(Q=5){let $=[];for(let Z=0;Z<=Q;Z++)$.push(this.getPoint(Z/Q));return $}getSpacedPoints(Q=5){let $=[];for(let Z=0;Z<=Q;Z++)$.push(this.getPointAt(Z/Q));return $}getLength(){let Q=this.getLengths();return Q[Q.length-1]}getLengths(Q=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===Q+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let $=[],Z,J=this.getPoint(0),K=0;$.push(0);for(let X=1;X<=Q;X++)Z=this.getPoint(X/Q),K+=Z.distanceTo(J),$.push(K),J=Z;return this.cacheArcLengths=$,$}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(Q,$=null){let Z=this.getLengths(),J=0,K=Z.length,X;if($)X=$;else X=Q*Z[K-1];let Y=0,W=K-1,U;while(Y<=W)if(J=Math.floor(Y+(W-Y)/2),U=Z[J]-X,U<0)Y=J+1;else if(U>0)W=J-1;else{W=J;break}if(J=W,Z[J]===X)return J/(K-1);let q=Z[J],F=Z[J+1]-q,H=(X-q)/F;return(J+H)/(K-1)}getTangent(Q,$){let J=Q-0.0001,K=Q+0.0001;if(J<0)J=0;if(K>1)K=1;let X=this.getPoint(J),Y=this.getPoint(K),W=$||(X.isVector2?new e:new T);return W.copy(Y).sub(X).normalize(),W}getTangentAt(Q,$){let Z=this.getUtoTmapping(Q);return this.getTangent(Z,$)}computeFrenetFrames(Q,$=!1){let Z=new T,J=[],K=[],X=[],Y=new T,W=new S6;for(let H=0;H<=Q;H++){let G=H/Q;J[H]=this.getTangentAt(G,new T)}K[0]=new T,X[0]=new T;let U=Number.MAX_VALUE,q=Math.abs(J[0].x),N=Math.abs(J[0].y),F=Math.abs(J[0].z);if(q<=U)U=q,Z.set(1,0,0);if(N<=U)U=N,Z.set(0,1,0);if(F<=U)Z.set(0,0,1);Y.crossVectors(J[0],Z).normalize(),K[0].crossVectors(J[0],Y),X[0].crossVectors(J[0],K[0]);for(let H=1;H<=Q;H++){if(K[H]=K[H-1].clone(),X[H]=X[H-1].clone(),Y.crossVectors(J[H-1],J[H]),Y.length()>Number.EPSILON){Y.normalize();let G=Math.acos(V6(J[H-1].dot(J[H]),-1,1));K[H].applyMatrix4(W.makeRotationAxis(Y,G))}X[H].crossVectors(J[H],K[H])}if($===!0){let H=Math.acos(V6(K[0].dot(K[Q]),-1,1));if(H/=Q,J[0].dot(Y.crossVectors(K[0],K[Q]))>0)H=-H;for(let G=1;G<=Q;G++)K[G].applyMatrix4(W.makeRotationAxis(J[G],H*G)),X[G].crossVectors(J[G],K[G])}return{tangents:J,normals:K,binormals:X}}clone(){return new this.constructor().copy(this)}copy(Q){return this.arcLengthDivisions=Q.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let Q={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return Q.arcLengthDivisions=this.arcLengthDivisions,Q.type=this.type,Q}fromJSON(Q){return this.arcLengthDivisions=Q.arcLengthDivisions,this.cacheArcLengths=null,this}}class c$ extends G9{constructor(Q=0,$=0,Z=1,J=1,K=0,X=Math.PI*2,Y=!1,W=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=Q,this.aY=$,this.xRadius=Z,this.yRadius=J,this.aStartAngle=K,this.aEndAngle=X,this.aClockwise=Y,this.aRotation=W}getPoint(Q,$=new e){let Z=$,J=Math.PI*2,K=this.aEndAngle-this.aStartAngle,X=Math.abs(K)<Number.EPSILON;while(K<0)K+=J;while(K>J)K-=J;if(K<Number.EPSILON)if(X)K=0;else K=J;if(this.aClockwise===!0&&!X)if(K===J)K=-J;else K=K-J;let Y=this.aStartAngle+Q*K,W=this.aX+this.xRadius*Math.cos(Y),U=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let q=Math.cos(this.aRotation),N=Math.sin(this.aRotation),F=W-this.aX,H=U-this.aY;W=F*q-H*N+this.aX,U=F*N+H*q+this.aY}return Z.set(W,U)}copy(Q){return super.copy(Q),this.aX=Q.aX,this.aY=Q.aY,this.xRadius=Q.xRadius,this.yRadius=Q.yRadius,this.aStartAngle=Q.aStartAngle,this.aEndAngle=Q.aEndAngle,this.aClockwise=Q.aClockwise,this.aRotation=Q.aRotation,this}toJSON(){let Q=super.toJSON();return Q.aX=this.aX,Q.aY=this.aY,Q.xRadius=this.xRadius,Q.yRadius=this.yRadius,Q.aStartAngle=this.aStartAngle,Q.aEndAngle=this.aEndAngle,Q.aClockwise=this.aClockwise,Q.aRotation=this.aRotation,Q}fromJSON(Q){return super.fromJSON(Q),this.aX=Q.aX,this.aY=Q.aY,this.xRadius=Q.xRadius,this.yRadius=Q.yRadius,this.aStartAngle=Q.aStartAngle,this.aEndAngle=Q.aEndAngle,this.aClockwise=Q.aClockwise,this.aRotation=Q.aRotation,this}}class EX extends c${constructor(Q,$,Z,J,K,X){super(Q,$,Z,Z,J,K,X);this.isArcCurve=!0,this.type="ArcCurve"}}function LX(){let Q=0,$=0,Z=0,J=0;function K(X,Y,W,U){Q=X,$=W,Z=-3*X+3*Y-2*W-U,J=2*X-2*Y+W+U}return{initCatmullRom:function(X,Y,W,U,q){K(Y,W,q*(W-X),q*(U-Y))},initNonuniformCatmullRom:function(X,Y,W,U,q,N,F){let H=(Y-X)/q-(W-X)/(q+N)+(W-Y)/N,G=(W-Y)/N-(U-Y)/(N+F)+(U-W)/F;H*=N,G*=N,K(Y,W,H,G)},calc:function(X){let Y=X*X,W=Y*X;return Q+$*X+Z*Y+J*W}}}var tY=new T,eY=new T,Q5=new LX,$5=new LX,Z5=new LX;class RX extends G9{constructor(Q=[],$=!1,Z="centripetal",J=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=Q,this.closed=$,this.curveType=Z,this.tension=J}getPoint(Q,$=new T){let Z=$,J=this.points,K=J.length,X=(K-(this.closed?0:1))*Q,Y=Math.floor(X),W=X-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/K)+1)*K;else if(W===0&&Y===K-1)Y=K-2,W=1;let U,q;if(this.closed||Y>0)U=J[(Y-1)%K];else eY.subVectors(J[0],J[1]).add(J[0]),U=eY;let N=J[Y%K],F=J[(Y+1)%K];if(this.closed||Y+2<K)q=J[(Y+2)%K];else tY.subVectors(J[K-1],J[K-2]).add(J[K-1]),q=tY;if(this.curveType==="centripetal"||this.curveType==="chordal"){let H=this.curveType==="chordal"?0.5:0.25,G=Math.pow(U.distanceToSquared(N),H),V=Math.pow(N.distanceToSquared(F),H),k=Math.pow(F.distanceToSquared(q),H);if(V<0.0001)V=1;if(G<0.0001)G=V;if(k<0.0001)k=V;Q5.initNonuniformCatmullRom(U.x,N.x,F.x,q.x,G,V,k),$5.initNonuniformCatmullRom(U.y,N.y,F.y,q.y,G,V,k),Z5.initNonuniformCatmullRom(U.z,N.z,F.z,q.z,G,V,k)}else if(this.curveType==="catmullrom")Q5.initCatmullRom(U.x,N.x,F.x,q.x,this.tension),$5.initCatmullRom(U.y,N.y,F.y,q.y,this.tension),Z5.initCatmullRom(U.z,N.z,F.z,q.z,this.tension);return Z.set(Q5.calc(W),$5.calc(W),Z5.calc(W)),Z}copy(Q){super.copy(Q),this.points=[];for(let $=0,Z=Q.points.length;$<Z;$++){let J=Q.points[$];this.points.push(J.clone())}return this.closed=Q.closed,this.curveType=Q.curveType,this.tension=Q.tension,this}toJSON(){let Q=super.toJSON();Q.points=[];for(let $=0,Z=this.points.length;$<Z;$++){let J=this.points[$];Q.points.push(J.toArray())}return Q.closed=this.closed,Q.curveType=this.curveType,Q.tension=this.tension,Q}fromJSON(Q){super.fromJSON(Q),this.points=[];for(let $=0,Z=Q.points.length;$<Z;$++){let J=Q.points[$];this.points.push(new T().fromArray(J))}return this.closed=Q.closed,this.curveType=Q.curveType,this.tension=Q.tension,this}}function QW(Q,$,Z,J,K){let X=(J-$)*0.5,Y=(K-Z)*0.5,W=Q*Q,U=Q*W;return(2*Z-2*J+X+Y)*U+(-3*Z+3*J-2*X-Y)*W+X*Q+Z}function ZH(Q,$){let Z=1-Q;return Z*Z*$}function JH(Q,$){return 2*(1-Q)*Q*$}function KH(Q,$){return Q*Q*$}function B$(Q,$,Z,J){return ZH(Q,$)+JH(Q,Z)+KH(Q,J)}function XH(Q,$){let Z=1-Q;return Z*Z*Z*$}function YH(Q,$){let Z=1-Q;return 3*Z*Z*Q*$}function WH(Q,$){return 3*(1-Q)*Q*Q*$}function UH(Q,$){return Q*Q*Q*$}function O$(Q,$,Z,J,K){return XH(Q,$)+YH(Q,Z)+WH(Q,J)+UH(Q,K)}class DJ extends G9{constructor(Q=new e,$=new e,Z=new e,J=new e){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=Q,this.v1=$,this.v2=Z,this.v3=J}getPoint(Q,$=new e){let Z=$,J=this.v0,K=this.v1,X=this.v2,Y=this.v3;return Z.set(O$(Q,J.x,K.x,X.x,Y.x),O$(Q,J.y,K.y,X.y,Y.y)),Z}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this.v3.copy(Q.v3),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q.v3=this.v3.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this.v3.fromArray(Q.v3),this}}class kX extends G9{constructor(Q=new T,$=new T,Z=new T,J=new T){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=Q,this.v1=$,this.v2=Z,this.v3=J}getPoint(Q,$=new T){let Z=$,J=this.v0,K=this.v1,X=this.v2,Y=this.v3;return Z.set(O$(Q,J.x,K.x,X.x,Y.x),O$(Q,J.y,K.y,X.y,Y.y),O$(Q,J.z,K.z,X.z,Y.z)),Z}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this.v3.copy(Q.v3),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q.v3=this.v3.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this.v3.fromArray(Q.v3),this}}class BJ extends G9{constructor(Q=new e,$=new e){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=Q,this.v2=$}getPoint(Q,$=new e){let Z=$;if(Q===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(Q).add(this.v1);return Z}getPointAt(Q,$){return this.getPoint(Q,$)}getTangent(Q,$=new e){return $.subVectors(this.v2,this.v1).normalize()}getTangentAt(Q,$){return this.getTangent(Q,$)}copy(Q){return super.copy(Q),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class DX extends G9{constructor(Q=new T,$=new T){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=Q,this.v2=$}getPoint(Q,$=new T){let Z=$;if(Q===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(Q).add(this.v1);return Z}getPointAt(Q,$){return this.getPoint(Q,$)}getTangent(Q,$=new T){return $.subVectors(this.v2,this.v1).normalize()}getTangentAt(Q,$){return this.getTangent(Q,$)}copy(Q){return super.copy(Q),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class OJ extends G9{constructor(Q=new e,$=new e,Z=new e){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=Q,this.v1=$,this.v2=Z}getPoint(Q,$=new e){let Z=$,J=this.v0,K=this.v1,X=this.v2;return Z.set(B$(Q,J.x,K.x,X.x),B$(Q,J.y,K.y,X.y)),Z}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class BX extends G9{constructor(Q=new T,$=new T,Z=new T){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=Q,this.v1=$,this.v2=Z}getPoint(Q,$=new T){let Z=$,J=this.v0,K=this.v1,X=this.v2;return Z.set(B$(Q,J.x,K.x,X.x),B$(Q,J.y,K.y,X.y),B$(Q,J.z,K.z,X.z)),Z}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class MJ extends G9{constructor(Q=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=Q}getPoint(Q,$=new e){let Z=$,J=this.points,K=(J.length-1)*Q,X=Math.floor(K),Y=K-X,W=J[X===0?X:X-1],U=J[X],q=J[X>J.length-2?J.length-1:X+1],N=J[X>J.length-3?J.length-1:X+2];return Z.set(QW(Y,W.x,U.x,q.x,N.x),QW(Y,W.y,U.y,q.y,N.y)),Z}copy(Q){super.copy(Q),this.points=[];for(let $=0,Z=Q.points.length;$<Z;$++){let J=Q.points[$];this.points.push(J.clone())}return this}toJSON(){let Q=super.toJSON();Q.points=[];for(let $=0,Z=this.points.length;$<Z;$++){let J=this.points[$];Q.points.push(J.toArray())}return Q}fromJSON(Q){super.fromJSON(Q),this.points=[];for(let $=0,Z=Q.points.length;$<Z;$++){let J=Q.points[$];this.points.push(new e().fromArray(J))}return this}}var X5=Object.freeze({__proto__:null,ArcCurve:EX,CatmullRomCurve3:RX,CubicBezierCurve:DJ,CubicBezierCurve3:kX,EllipseCurve:c$,LineCurve:BJ,LineCurve3:DX,QuadraticBezierCurve:OJ,QuadraticBezierCurve3:BX,SplineCurve:MJ});class OX extends G9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(Q){this.curves.push(Q)}closePath(){let Q=this.curves[0].getPoint(0),$=this.curves[this.curves.length-1].getPoint(1);if(!Q.equals($)){let Z=Q.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new X5[Z]($,Q))}return this}getPoint(Q,$){let Z=Q*this.getLength(),J=this.getCurveLengths(),K=0;while(K<J.length){if(J[K]>=Z){let X=J[K]-Z,Y=this.curves[K],W=Y.getLength(),U=W===0?0:1-X/W;return Y.getPointAt(U,$)}K++}return null}getLength(){let Q=this.getCurveLengths();return Q[Q.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let Q=[],$=0;for(let Z=0,J=this.curves.length;Z<J;Z++)$+=this.curves[Z].getLength(),Q.push($);return this.cacheLengths=Q,Q}getSpacedPoints(Q=40){let $=[];for(let Z=0;Z<=Q;Z++)$.push(this.getPoint(Z/Q));if(this.autoClose)$.push($[0]);return $}getPoints(Q=12){let $=[],Z;for(let J=0,K=this.curves;J<K.length;J++){let X=K[J],Y=X.isEllipseCurve?Q*2:X.isLineCurve||X.isLineCurve3?1:X.isSplineCurve?Q*X.points.length:Q,W=X.getPoints(Y);for(let U=0;U<W.length;U++){let q=W[U];if(Z&&Z.equals(q))continue;$.push(q),Z=q}}if(this.autoClose&&$.length>1&&!$[$.length-1].equals($[0]))$.push($[0]);return $}copy(Q){super.copy(Q),this.curves=[];for(let $=0,Z=Q.curves.length;$<Z;$++){let J=Q.curves[$];this.curves.push(J.clone())}return this.autoClose=Q.autoClose,this.cacheLengths=null,this}toJSON(){let Q=super.toJSON();Q.autoClose=this.autoClose,Q.curves=[];for(let $=0,Z=this.curves.length;$<Z;$++){let J=this.curves[$];Q.curves.push(J.toJSON())}return Q}fromJSON(Q){super.fromJSON(Q),this.autoClose=Q.autoClose,this.curves=[];for(let $=0,Z=Q.curves.length;$<Z;$++){let J=Q.curves[$];this.curves.push(new X5[J.type]().fromJSON(J))}return this.cacheLengths=null,this}}class wQ extends OX{constructor(Q){super();if(this.type="Path",this.currentPoint=new e,Q)this.setFromPoints(Q)}setFromPoints(Q){this.moveTo(Q[0].x,Q[0].y);for(let $=1,Z=Q.length;$<Z;$++)this.lineTo(Q[$].x,Q[$].y);return this}moveTo(Q,$){return this.currentPoint.set(Q,$),this}lineTo(Q,$){let Z=new BJ(this.currentPoint.clone(),new e(Q,$));return this.curves.push(Z),this.currentPoint.set(Q,$),this}quadraticCurveTo(Q,$,Z,J){let K=new OJ(this.currentPoint.clone(),new e(Q,$),new e(Z,J));return this.curves.push(K),this.currentPoint.set(Z,J),this}bezierCurveTo(Q,$,Z,J,K,X){let Y=new DJ(this.currentPoint.clone(),new e(Q,$),new e(Z,J),new e(K,X));return this.curves.push(Y),this.currentPoint.set(K,X),this}splineThru(Q){let $=[this.currentPoint.clone()].concat(Q),Z=new MJ($);return this.curves.push(Z),this.currentPoint.copy(Q[Q.length-1]),this}arc(Q,$,Z,J,K,X){let Y=this.currentPoint.x,W=this.currentPoint.y;return this.absarc(Q+Y,$+W,Z,J,K,X),this}absarc(Q,$,Z,J,K,X){return this.absellipse(Q,$,Z,Z,J,K,X),this}ellipse(Q,$,Z,J,K,X,Y,W){let U=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(Q+U,$+q,Z,J,K,X,Y,W),this}absellipse(Q,$,Z,J,K,X,Y,W){let U=new c$(Q,$,Z,J,K,X,Y,W);if(this.curves.length>0){let N=U.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(U);let q=U.getPoint(1);return this.currentPoint.copy(q),this}copy(Q){return super.copy(Q),this.currentPoint.copy(Q.currentPoint),this}toJSON(){let Q=super.toJSON();return Q.currentPoint=this.currentPoint.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.currentPoint.fromArray(Q.currentPoint),this}}class M7 extends wQ{constructor(Q){super(Q);this.uuid=X7(),this.type="Shape",this.holes=[]}getPointsHoles(Q){let $=[];for(let Z=0,J=this.holes.length;Z<J;Z++)$[Z]=this.holes[Z].getPoints(Q);return $}extractPoints(Q){return{shape:this.getPoints(Q),holes:this.getPointsHoles(Q)}}copy(Q){super.copy(Q),this.holes=[];for(let $=0,Z=Q.holes.length;$<Z;$++){let J=Q.holes[$];this.holes.push(J.clone())}return this}toJSON(){let Q=super.toJSON();Q.uuid=this.uuid,Q.holes=[];for(let $=0,Z=this.holes.length;$<Z;$++){let J=this.holes[$];Q.holes.push(J.toJSON())}return Q}fromJSON(Q){super.fromJSON(Q),this.uuid=Q.uuid,this.holes=[];for(let $=0,Z=Q.holes.length;$<Z;$++){let J=Q.holes[$];this.holes.push(new wQ().fromJSON(J))}return this}}function qH(Q,$,Z=2){let J=$&&$.length,K=J?$[0]*Z:Q.length,X=VU(Q,0,K,Z,!0),Y=[];if(!X||X.next===X.prev)return Y;let W,U,q;if(J)X=VH(Q,$,X,Z);if(Q.length>80*Z){W=Q[0],U=Q[1];let N=W,F=U;for(let H=Z;H<K;H+=Z){let G=Q[H],V=Q[H+1];if(G<W)W=G;if(V<U)U=V;if(G>N)N=G;if(V>F)F=V}q=Math.max(N-W,F-U),q=q!==0?32767/q:0}return P$(X,Y,Z,W,U,q,0),Y}function VU(Q,$,Z,J,K){let X;if(K===IH(Q,$,Z,J)>0)for(let Y=$;Y<Z;Y+=J)X=$W(Y/J|0,Q[Y],Q[Y+1],X);else for(let Y=Z-J;Y>=$;Y-=J)X=$W(Y/J|0,Q[Y],Q[Y+1],X);if(X&&vQ(X,X.next))A$(X),X=X.next;return X}function u7(Q,$){if(!Q)return Q;if(!$)$=Q;let Z=Q,J;do if(J=!1,!Z.steiner&&(vQ(Z,Z.next)||o6(Z.prev,Z,Z.next)===0)){if(A$(Z),Z=$=Z.prev,Z===Z.next)break;J=!0}else Z=Z.next;while(J||Z!==$);return $}function P$(Q,$,Z,J,K,X,Y){if(!Q)return;if(!Y&&X)kH(Q,J,K,X);let W=Q;while(Q.prev!==Q.next){let{prev:U,next:q}=Q;if(X?FH(Q,J,K,X):NH(Q)){$.push(U.i,Q.i,q.i),A$(Q),Q=q.next,W=q.next;continue}if(Q=q,Q===W){if(!Y)P$(u7(Q),$,Z,J,K,X,1);else if(Y===1)Q=HH(u7(Q),$),P$(Q,$,Z,J,K,X,2);else if(Y===2)GH(Q,$,Z,J,K,X);break}}}function NH(Q){let $=Q.prev,Z=Q,J=Q.next;if(o6($,Z,J)>=0)return!1;let K=$.x,X=Z.x,Y=J.x,W=$.y,U=Z.y,q=J.y,N=Math.min(K,X,Y),F=Math.min(W,U,q),H=Math.max(K,X,Y),G=Math.max(W,U,q),V=J.next;while(V!==$){if(V.x>=N&&V.x<=H&&V.y>=F&&V.y<=G&&R$(K,W,X,U,Y,q,V.x,V.y)&&o6(V.prev,V,V.next)>=0)return!1;V=V.next}return!0}function FH(Q,$,Z,J){let K=Q.prev,X=Q,Y=Q.next;if(o6(K,X,Y)>=0)return!1;let W=K.x,U=X.x,q=Y.x,N=K.y,F=X.y,H=Y.y,G=Math.min(W,U,q),V=Math.min(N,F,H),k=Math.max(W,U,q),z=Math.max(N,F,H),E=Y5(G,V,$,Z,J),_=Y5(k,z,$,Z,J),I=Q.prevZ,P=Q.nextZ;while(I&&I.z>=E&&P&&P.z<=_){if(I.x>=G&&I.x<=k&&I.y>=V&&I.y<=z&&I!==K&&I!==Y&&R$(W,N,U,F,q,H,I.x,I.y)&&o6(I.prev,I,I.next)>=0)return!1;if(I=I.prevZ,P.x>=G&&P.x<=k&&P.y>=V&&P.y<=z&&P!==K&&P!==Y&&R$(W,N,U,F,q,H,P.x,P.y)&&o6(P.prev,P,P.next)>=0)return!1;P=P.nextZ}while(I&&I.z>=E){if(I.x>=G&&I.x<=k&&I.y>=V&&I.y<=z&&I!==K&&I!==Y&&R$(W,N,U,F,q,H,I.x,I.y)&&o6(I.prev,I,I.next)>=0)return!1;I=I.prevZ}while(P&&P.z<=_){if(P.x>=G&&P.x<=k&&P.y>=V&&P.y<=z&&P!==K&&P!==Y&&R$(W,N,U,F,q,H,P.x,P.y)&&o6(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function HH(Q,$){let Z=Q;do{let J=Z.prev,K=Z.next.next;if(!vQ(J,K)&&EU(J,Z,Z.next,K)&&C$(J,K)&&C$(K,J))$.push(J.i,Z.i,K.i),A$(Z),A$(Z.next),Z=Q=K;Z=Z.next}while(Z!==Q);return u7(Z)}function GH(Q,$,Z,J,K,X){let Y=Q;do{let W=Y.next.next;while(W!==Y.prev){if(Y.i!==W.i&&OH(Y,W)){let U=LU(Y,W);Y=u7(Y,Y.next),U=u7(U,U.next),P$(Y,$,Z,J,K,X,0),P$(U,$,Z,J,K,X,0);return}W=W.next}Y=Y.next}while(Y!==Q)}function VH(Q,$,Z,J){let K=[];for(let X=0,Y=$.length;X<Y;X++){let W=$[X]*J,U=X<Y-1?$[X+1]*J:Q.length,q=VU(Q,W,U,J,!1);if(q===q.next)q.steiner=!0;K.push(BH(q))}K.sort(zH);for(let X=0;X<K.length;X++)Z=EH(K[X],Z);return Z}function zH(Q,$){let Z=Q.x-$.x;if(Z===0){if(Z=Q.y-$.y,Z===0){let J=(Q.next.y-Q.y)/(Q.next.x-Q.x),K=($.next.y-$.y)/($.next.x-$.x);Z=J-K}}return Z}function EH(Q,$){let Z=LH(Q,$);if(!Z)return $;let J=LU(Z,Q);return u7(J,J.next),u7(Z,Z.next)}function LH(Q,$){let Z=$,J=Q.x,K=Q.y,X=-1/0,Y;if(vQ(Q,Z))return Z;do{if(vQ(Q,Z.next))return Z.next;else if(K<=Z.y&&K>=Z.next.y&&Z.next.y!==Z.y){let F=Z.x+(K-Z.y)*(Z.next.x-Z.x)/(Z.next.y-Z.y);if(F<=J&&F>X){if(X=F,Y=Z.x<Z.next.x?Z:Z.next,F===J)return Y}}Z=Z.next}while(Z!==$);if(!Y)return null;let W=Y,U=Y.x,q=Y.y,N=1/0;Z=Y;do{if(J>=Z.x&&Z.x>=U&&J!==Z.x&&zU(K<q?J:X,K,U,q,K<q?X:J,K,Z.x,Z.y)){let F=Math.abs(K-Z.y)/(J-Z.x);if(C$(Z,Q)&&(F<N||F===N&&(Z.x>Y.x||Z.x===Y.x&&RH(Y,Z))))Y=Z,N=F}Z=Z.next}while(Z!==W);return Y}function RH(Q,$){return o6(Q.prev,Q,$.prev)<0&&o6($.next,Q,Q.next)<0}function kH(Q,$,Z,J){let K=Q;do{if(K.z===0)K.z=Y5(K.x,K.y,$,Z,J);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==Q);K.prevZ.nextZ=null,K.prevZ=null,DH(K)}function DH(Q){let $,Z=1;do{let J=Q,K;Q=null;let X=null;$=0;while(J){$++;let Y=J,W=0;for(let q=0;q<Z;q++)if(W++,Y=Y.nextZ,!Y)break;let U=Z;while(W>0||U>0&&Y){if(W!==0&&(U===0||!Y||J.z<=Y.z))K=J,J=J.nextZ,W--;else K=Y,Y=Y.nextZ,U--;if(X)X.nextZ=K;else Q=K;K.prevZ=X,X=K}J=Y}X.nextZ=null,Z*=2}while($>1);return Q}function Y5(Q,$,Z,J,K){return Q=(Q-Z)*K|0,$=($-J)*K|0,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,$=($|$<<8)&16711935,$=($|$<<4)&252645135,$=($|$<<2)&858993459,$=($|$<<1)&1431655765,Q|$<<1}function BH(Q){let $=Q,Z=Q;do{if($.x<Z.x||$.x===Z.x&&$.y<Z.y)Z=$;$=$.next}while($!==Q);return Z}function zU(Q,$,Z,J,K,X,Y,W){return(K-Y)*($-W)>=(Q-Y)*(X-W)&&(Q-Y)*(J-W)>=(Z-Y)*($-W)&&(Z-Y)*(X-W)>=(K-Y)*(J-W)}function R$(Q,$,Z,J,K,X,Y,W){return!(Q===Y&&$===W)&&zU(Q,$,Z,J,K,X,Y,W)}function OH(Q,$){return Q.next.i!==$.i&&Q.prev.i!==$.i&&!MH(Q,$)&&(C$(Q,$)&&C$($,Q)&&_H(Q,$)&&(o6(Q.prev,Q,$.prev)||o6(Q,$.prev,$))||vQ(Q,$)&&o6(Q.prev,Q,Q.next)>0&&o6($.prev,$,$.next)>0)}function o6(Q,$,Z){return($.y-Q.y)*(Z.x-$.x)-($.x-Q.x)*(Z.y-$.y)}function vQ(Q,$){return Q.x===$.x&&Q.y===$.y}function EU(Q,$,Z,J){let K=aZ(o6(Q,$,Z)),X=aZ(o6(Q,$,J)),Y=aZ(o6(Z,J,Q)),W=aZ(o6(Z,J,$));if(K!==X&&Y!==W)return!0;if(K===0&&oZ(Q,Z,$))return!0;if(X===0&&oZ(Q,J,$))return!0;if(Y===0&&oZ(Z,Q,J))return!0;if(W===0&&oZ(Z,$,J))return!0;return!1}function oZ(Q,$,Z){return $.x<=Math.max(Q.x,Z.x)&&$.x>=Math.min(Q.x,Z.x)&&$.y<=Math.max(Q.y,Z.y)&&$.y>=Math.min(Q.y,Z.y)}function aZ(Q){return Q>0?1:Q<0?-1:0}function MH(Q,$){let Z=Q;do{if(Z.i!==Q.i&&Z.next.i!==Q.i&&Z.i!==$.i&&Z.next.i!==$.i&&EU(Z,Z.next,Q,$))return!0;Z=Z.next}while(Z!==Q);return!1}function C$(Q,$){return o6(Q.prev,Q,Q.next)<0?o6(Q,$,Q.next)>=0&&o6(Q,Q.prev,$)>=0:o6(Q,$,Q.prev)<0||o6(Q,Q.next,$)<0}function _H(Q,$){let Z=Q,J=!1,K=(Q.x+$.x)/2,X=(Q.y+$.y)/2;do{if(Z.y>X!==Z.next.y>X&&Z.next.y!==Z.y&&K<(Z.next.x-Z.x)*(X-Z.y)/(Z.next.y-Z.y)+Z.x)J=!J;Z=Z.next}while(Z!==Q);return J}function LU(Q,$){let Z=W5(Q.i,Q.x,Q.y),J=W5($.i,$.x,$.y),K=Q.next,X=$.prev;return Q.next=$,$.prev=Q,Z.next=K,K.prev=Z,J.next=Z,Z.prev=J,X.next=J,J.prev=X,J}function $W(Q,$,Z,J){let K=W5(Q,$,Z);if(!J)K.prev=K,K.next=K;else K.next=J.next,K.prev=J,J.next.prev=K,J.next=K;return K}function A$(Q){if(Q.next.prev=Q.prev,Q.prev.next=Q.next,Q.prevZ)Q.prevZ.nextZ=Q.nextZ;if(Q.nextZ)Q.nextZ.prevZ=Q.prevZ}function W5(Q,$,Z){return{i:Q,x:$,y:Z,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function IH(Q,$,Z,J){let K=0;for(let X=$,Y=Z-J;X<Z;X+=J)K+=(Q[Y]-Q[X])*(Q[X+1]+Q[Y+1]),Y=X;return K}class RU{static triangulate(Q,$,Z=2){return qH(Q,$,Z)}}class p7{static area(Q){let $=Q.length,Z=0;for(let J=$-1,K=0;K<$;J=K++)Z+=Q[J].x*Q[K].y-Q[K].x*Q[J].y;return Z*0.5}static isClockWise(Q){return p7.area(Q)<0}static triangulateShape(Q,$){let Z=[],J=[],K=[];ZW(Q),JW(Z,Q);let X=Q.length;$.forEach(ZW);for(let W=0;W<$.length;W++)J.push(X),X+=$[W].length,JW(Z,$[W]);let Y=RU.triangulate(Z,J);for(let W=0;W<Y.length;W+=3)K.push(Y.slice(W,W+3));return K}}function ZW(Q){let $=Q.length;if($>2&&Q[$-1].equals(Q[0]))Q.pop()}function JW(Q,$){for(let Z=0;Z<$.length;Z++)Q.push($[Z].x),Q.push($[Z].y)}class _7 extends t6{constructor(Q=new M7([new e(0.5,0.5),new e(-0.5,0.5),new e(-0.5,-0.5),new e(0.5,-0.5)]),$={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:Q,options:$},Q=Array.isArray(Q)?Q:[Q];let Z=this,J=[],K=[];for(let Y=0,W=Q.length;Y<W;Y++){let U=Q[Y];X(U)}this.setAttribute("position",new A6(J,3)),this.setAttribute("uv",new A6(K,2)),this.computeVertexNormals();function X(Y){let W=[],U=$.curveSegments!==void 0?$.curveSegments:12,q=$.steps!==void 0?$.steps:1,N=$.depth!==void 0?$.depth:1,F=$.bevelEnabled!==void 0?$.bevelEnabled:!0,H=$.bevelThickness!==void 0?$.bevelThickness:0.2,G=$.bevelSize!==void 0?$.bevelSize:H-0.1,V=$.bevelOffset!==void 0?$.bevelOffset:0,k=$.bevelSegments!==void 0?$.bevelSegments:3,z=$.extrudePath,E=$.UVGenerator!==void 0?$.UVGenerator:PH,_,I=!1,P,A,C,L;if(z){_=z.getSpacedPoints(q),I=!0,F=!1;let X0=z.isCatmullRomCurve3?z.closed:!1;P=z.computeFrenetFrames(q,X0),A=new T,C=new T,L=new T}if(!F)k=0,H=0,G=0,V=0;let M=Y.extractPoints(U),j=M.shape,x=M.holes;if(!p7.isClockWise(j))j=j.reverse();for(let X0=0,E0=x.length;X0<E0;X0++){let R0=x[X0];if(p7.isClockWise(R0))x[X0]=R0.reverse()}function w(X0){let v0=X0[0];for(let f0=1;f0<=X0.length;f0++){let i0=f0%X0.length,s0=X0[i0],B6=s0.x-v0.x,k6=s0.y-v0.y,v6=B6*B6+k6*k6,g=Math.max(Math.abs(s0.x),Math.abs(s0.y),Math.abs(v0.x),Math.abs(v0.y)),W8=0.000000000000000000010000000000000001*g*g;if(v6<=W8){X0.splice(i0,1),f0--;continue}v0=s0}}w(j),x.forEach(w);let v=x.length,y=j;for(let X0=0;X0<v;X0++){let E0=x[X0];j=j.concat(E0)}function p(X0,E0,R0){if(!E0)t0("ExtrudeGeometry: vec does not exist");return X0.clone().addScaledVector(E0,R0)}let m=j.length;function f(X0,E0,R0){let v0,f0,i0,s0=X0.x-E0.x,B6=X0.y-E0.y,k6=R0.x-X0.x,v6=R0.y-X0.y,g=s0*s0+B6*B6,W8=s0*v6-B6*k6;if(Math.abs(W8)>Number.EPSILON){let G6=Math.sqrt(g),$8=Math.sqrt(k6*k6+v6*v6),B0=E0.x-B6/G6,b6=E0.y+s0/G6,Z6=R0.x-v6/$8,W6=R0.y+k6/$8,U8=((Z6-B0)*v6-(W6-b6)*k6)/(s0*v6-B6*k6);v0=B0+s0*U8-X0.x,f0=b6+B6*U8-X0.y;let S=v0*v0+f0*f0;if(S<=2)return new e(v0,f0);else i0=Math.sqrt(S/2)}else{let G6=!1;if(s0>Number.EPSILON){if(k6>Number.EPSILON)G6=!0}else if(s0<-Number.EPSILON){if(k6<-Number.EPSILON)G6=!0}else if(Math.sign(B6)===Math.sign(v6))G6=!0;if(G6)v0=-B6,f0=s0,i0=Math.sqrt(g);else v0=s0,f0=B6,i0=Math.sqrt(g/2)}return new e(v0/i0,f0/i0)}let o=[];for(let X0=0,E0=y.length,R0=E0-1,v0=X0+1;X0<E0;X0++,R0++,v0++){if(R0===E0)R0=0;if(v0===E0)v0=0;o[X0]=f(y[X0],y[R0],y[v0])}let u=[],n,G0=o.concat();for(let X0=0,E0=v;X0<E0;X0++){let R0=x[X0];n=[];for(let v0=0,f0=R0.length,i0=f0-1,s0=v0+1;v0<f0;v0++,i0++,s0++){if(i0===f0)i0=0;if(s0===f0)s0=0;n[v0]=f(R0[v0],R0[i0],R0[s0])}u.push(n),G0=G0.concat(n)}let F0;if(k===0)F0=p7.triangulateShape(y,x);else{let X0=[],E0=[];for(let R0=0;R0<k;R0++){let v0=R0/k,f0=H*Math.cos(v0*Math.PI/2),i0=G*Math.sin(v0*Math.PI/2)+V;for(let s0=0,B6=y.length;s0<B6;s0++){let k6=p(y[s0],o[s0],i0);if(w0(k6.x,k6.y,-f0),v0===0)X0.push(k6)}for(let s0=0,B6=v;s0<B6;s0++){let k6=x[s0];n=u[s0];let v6=[];for(let g=0,W8=k6.length;g<W8;g++){let G6=p(k6[g],n[g],i0);if(w0(G6.x,G6.y,-f0),v0===0)v6.push(G6)}if(v0===0)E0.push(v6)}}F0=p7.triangulateShape(X0,E0)}let a=F0.length,K0=G+V;for(let X0=0;X0<m;X0++){let E0=F?p(j[X0],G0[X0],K0):j[X0];if(!I)w0(E0.x,E0.y,0);else C.copy(P.normals[0]).multiplyScalar(E0.x),A.copy(P.binormals[0]).multiplyScalar(E0.y),L.copy(_[0]).add(C).add(A),w0(L.x,L.y,L.z)}for(let X0=1;X0<=q;X0++)for(let E0=0;E0<m;E0++){let R0=F?p(j[E0],G0[E0],K0):j[E0];if(!I)w0(R0.x,R0.y,N/q*X0);else C.copy(P.normals[X0]).multiplyScalar(R0.x),A.copy(P.binormals[X0]).multiplyScalar(R0.y),L.copy(_[X0]).add(C).add(A),w0(L.x,L.y,L.z)}for(let X0=k-1;X0>=0;X0--){let E0=X0/k,R0=H*Math.cos(E0*Math.PI/2),v0=G*Math.sin(E0*Math.PI/2)+V;for(let f0=0,i0=y.length;f0<i0;f0++){let s0=p(y[f0],o[f0],v0);w0(s0.x,s0.y,N+R0)}for(let f0=0,i0=x.length;f0<i0;f0++){let s0=x[f0];n=u[f0];for(let B6=0,k6=s0.length;B6<k6;B6++){let v6=p(s0[B6],n[B6],v0);if(!I)w0(v6.x,v6.y,N+R0);else w0(v6.x,v6.y+_[q-1].y,_[q-1].x+R0)}}}T0(),g0();function T0(){let X0=J.length/3;if(F){let E0=0,R0=m*E0;for(let v0=0;v0<a;v0++){let f0=F0[v0];T6(f0[2]+R0,f0[1]+R0,f0[0]+R0)}E0=q+k*2,R0=m*E0;for(let v0=0;v0<a;v0++){let f0=F0[v0];T6(f0[0]+R0,f0[1]+R0,f0[2]+R0)}}else{for(let E0=0;E0<a;E0++){let R0=F0[E0];T6(R0[2],R0[1],R0[0])}for(let E0=0;E0<a;E0++){let R0=F0[E0];T6(R0[0]+m*q,R0[1]+m*q,R0[2]+m*q)}}Z.addGroup(X0,J.length/3-X0,0)}function g0(){let X0=J.length/3,E0=0;n0(y,E0),E0+=y.length;for(let R0=0,v0=x.length;R0<v0;R0++){let f0=x[R0];n0(f0,E0),E0+=f0.length}Z.addGroup(X0,J.length/3-X0,1)}function n0(X0,E0){let R0=X0.length;while(--R0>=0){let v0=R0,f0=R0-1;if(f0<0)f0=X0.length-1;for(let i0=0,s0=q+k*2;i0<s0;i0++){let B6=m*i0,k6=m*(i0+1),v6=E0+v0+B6,g=E0+f0+B6,W8=E0+f0+k6,G6=E0+v0+k6;L6(v6,g,W8,G6)}}}function w0(X0,E0,R0){W.push(X0),W.push(E0),W.push(R0)}function T6(X0,E0,R0){Q6(X0),Q6(E0),Q6(R0);let v0=J.length/3,f0=E.generateTopUV(Z,J,v0-3,v0-2,v0-1);C6(f0[0]),C6(f0[1]),C6(f0[2])}function L6(X0,E0,R0,v0){Q6(X0),Q6(E0),Q6(v0),Q6(E0),Q6(R0),Q6(v0);let f0=J.length/3,i0=E.generateSideWallUV(Z,J,f0-6,f0-3,f0-2,f0-1);C6(i0[0]),C6(i0[1]),C6(i0[3]),C6(i0[1]),C6(i0[2]),C6(i0[3])}function Q6(X0){J.push(W[X0*3+0]),J.push(W[X0*3+1]),J.push(W[X0*3+2])}function C6(X0){K.push(X0.x),K.push(X0.y)}}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}toJSON(){let Q=super.toJSON(),$=this.parameters.shapes,Z=this.parameters.options;return CH($,Z,Q)}static fromJSON(Q,$){let Z=[];for(let K=0,X=Q.shapes.length;K<X;K++){let Y=$[Q.shapes[K]];Z.push(Y)}let J=Q.options.extrudePath;if(J!==void 0)Q.options.extrudePath=new X5[J.type]().fromJSON(J);return new _7(Z,Q.options)}}var PH={generateTopUV:function(Q,$,Z,J,K){let X=$[Z*3],Y=$[Z*3+1],W=$[J*3],U=$[J*3+1],q=$[K*3],N=$[K*3+1];return[new e(X,Y),new e(W,U),new e(q,N)]},generateSideWallUV:function(Q,$,Z,J,K,X){let Y=$[Z*3],W=$[Z*3+1],U=$[Z*3+2],q=$[J*3],N=$[J*3+1],F=$[J*3+2],H=$[K*3],G=$[K*3+1],V=$[K*3+2],k=$[X*3],z=$[X*3+1],E=$[X*3+2];if(Math.abs(W-N)<Math.abs(Y-q))return[new e(Y,1-U),new e(q,1-F),new e(H,1-V),new e(k,1-E)];else return[new e(W,1-U),new e(N,1-F),new e(G,1-V),new e(z,1-E)]}};function CH(Q,$,Z){if(Z.shapes=[],Array.isArray(Q))for(let J=0,K=Q.length;J<K;J++){let X=Q[J];Z.shapes.push(X.uuid)}else Z.shapes.push(Q.uuid);if(Z.options=Object.assign({},$),$.extrudePath!==void 0)Z.options.extrudePath=$.extrudePath.toJSON();return Z}class I9 extends d${constructor(Q=1,$=0){let Z=(1+Math.sqrt(5))/2,J=[-1,Z,0,1,Z,0,-1,-Z,0,1,-Z,0,0,-1,Z,0,1,Z,0,-1,-Z,0,1,-Z,Z,0,-1,Z,0,1,-Z,0,-1,-Z,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(J,K,Q,$);this.type="IcosahedronGeometry",this.parameters={radius:Q,detail:$}}static fromJSON(Q){return new I9(Q.radius,Q.detail)}}class gQ extends t6{constructor(Q=[new e(0,-0.5),new e(0.5,0),new e(0,0.5)],$=12,Z=0,J=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:Q,segments:$,phiStart:Z,phiLength:J},$=Math.floor($),J=V6(J,0,Math.PI*2);let K=[],X=[],Y=[],W=[],U=[],q=1/$,N=new T,F=new e,H=new T,G=new T,V=new T,k=0,z=0;for(let E=0;E<=Q.length-1;E++)switch(E){case 0:k=Q[E+1].x-Q[E].x,z=Q[E+1].y-Q[E].y,H.x=z*1,H.y=-k,H.z=z*0,V.copy(H),H.normalize(),W.push(H.x,H.y,H.z);break;case Q.length-1:V.normalize(),W.push(V.x,V.y,V.z);break;default:k=Q[E+1].x-Q[E].x,z=Q[E+1].y-Q[E].y,H.x=z*1,H.y=-k,H.z=z*0,G.copy(H),H.x+=V.x,H.y+=V.y,H.z+=V.z,H.normalize(),W.push(H.x,H.y,H.z),V.copy(G)}for(let E=0;E<=$;E++){let _=Z+E*q*J,I=Math.sin(_),P=Math.cos(_);for(let A=0;A<=Q.length-1;A++){N.x=Q[A].x*I,N.y=Q[A].y,N.z=Q[A].x*P,X.push(N.x,N.y,N.z),F.x=E/$,F.y=A/(Q.length-1),Y.push(F.x,F.y);let C=W[3*A+0]*I,L=W[3*A+1],M=W[3*A+0]*P;U.push(C,L,M)}}for(let E=0;E<$;E++)for(let _=0;_<Q.length-1;_++){let I=_+E*Q.length,P=I,A=I+Q.length,C=I+Q.length+1,L=I+1;K.push(P,A,L),K.push(C,L,A)}this.setIndex(K),this.setAttribute("position",new A6(X,3)),this.setAttribute("uv",new A6(Y,2)),this.setAttribute("normal",new A6(U,3))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new gQ(Q.points,Q.segments,Q.phiStart,Q.phiLength)}}class r7 extends d${constructor(Q=1,$=0){let Z=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],J=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Z,J,Q,$);this.type="OctahedronGeometry",this.parameters={radius:Q,detail:$}}static fromJSON(Q){return new r7(Q.radius,Q.detail)}}class P9 extends t6{constructor(Q=1,$=1,Z=1,J=1){super();this.type="PlaneGeometry",this.parameters={width:Q,height:$,widthSegments:Z,heightSegments:J};let K=Q/2,X=$/2,Y=Math.floor(Z),W=Math.floor(J),U=Y+1,q=W+1,N=Q/Y,F=$/W,H=[],G=[],V=[],k=[];for(let z=0;z<q;z++){let E=z*F-X;for(let _=0;_<U;_++){let I=_*N-K;G.push(I,-E,0),V.push(0,0,1),k.push(_/Y),k.push(1-z/W)}}for(let z=0;z<W;z++)for(let E=0;E<Y;E++){let _=E+U*z,I=E+U*(z+1),P=E+1+U*(z+1),A=E+1+U*z;H.push(_,I,A),H.push(I,P,A)}this.setIndex(H),this.setAttribute("position",new A6(G,3)),this.setAttribute("normal",new A6(V,3)),this.setAttribute("uv",new A6(k,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new P9(Q.width,Q.height,Q.widthSegments,Q.heightSegments)}}class t7 extends t6{constructor(Q=0.5,$=1,Z=32,J=1,K=0,X=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:Q,outerRadius:$,thetaSegments:Z,phiSegments:J,thetaStart:K,thetaLength:X},Z=Math.max(3,Z),J=Math.max(1,J);let Y=[],W=[],U=[],q=[],N=Q,F=($-Q)/J,H=new T,G=new e;for(let V=0;V<=J;V++){for(let k=0;k<=Z;k++){let z=K+k/Z*X;H.x=N*Math.cos(z),H.y=N*Math.sin(z),W.push(H.x,H.y,H.z),U.push(0,0,1),G.x=(H.x/$+1)/2,G.y=(H.y/$+1)/2,q.push(G.x,G.y)}N+=F}for(let V=0;V<J;V++){let k=V*(Z+1);for(let z=0;z<Z;z++){let E=z+k,_=E,I=E+Z+1,P=E+Z+2,A=E+1;Y.push(_,I,A),Y.push(I,P,A)}}this.setIndex(Y),this.setAttribute("position",new A6(W,3)),this.setAttribute("normal",new A6(U,3)),this.setAttribute("uv",new A6(q,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new t7(Q.innerRadius,Q.outerRadius,Q.thetaSegments,Q.phiSegments,Q.thetaStart,Q.thetaLength)}}class P6 extends t6{constructor(Q=1,$=32,Z=16,J=0,K=Math.PI*2,X=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:Q,widthSegments:$,heightSegments:Z,phiStart:J,phiLength:K,thetaStart:X,thetaLength:Y},$=Math.max(3,Math.floor($)),Z=Math.max(2,Math.floor(Z));let W=Math.min(X+Y,Math.PI),U=0,q=[],N=new T,F=new T,H=[],G=[],V=[],k=[];for(let z=0;z<=Z;z++){let E=[],_=z/Z,I=X+_*Y,P=Q*Math.cos(I),A=Math.sqrt(Q*Q-P*P),C=0;if(z===0&&X===0)C=0.5/$;else if(z===Z&&W===Math.PI)C=-0.5/$;for(let L=0;L<=$;L++){let M=L/$,j=J+M*K;N.x=-A*Math.cos(j),N.y=P,N.z=A*Math.sin(j),G.push(N.x,N.y,N.z),F.copy(N).normalize(),V.push(F.x,F.y,F.z),k.push(M+C,1-_),E.push(U++)}q.push(E)}for(let z=0;z<Z;z++)for(let E=0;E<$;E++){let _=q[z][E+1],I=q[z][E],P=q[z+1][E],A=q[z+1][E+1];if(z!==0||X>0)H.push(_,I,A);if(z!==Z-1||W<Math.PI)H.push(I,P,A)}this.setIndex(H),this.setAttribute("position",new A6(G,3)),this.setAttribute("normal",new A6(V,3)),this.setAttribute("uv",new A6(k,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new P6(Q.radius,Q.widthSegments,Q.heightSegments,Q.phiStart,Q.phiLength,Q.thetaStart,Q.thetaLength)}}class a6 extends t6{constructor(Q=1,$=0.4,Z=12,J=48,K=Math.PI*2,X=0,Y=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:Q,tube:$,radialSegments:Z,tubularSegments:J,arc:K,thetaStart:X,thetaLength:Y},Z=Math.floor(Z),J=Math.floor(J);let W=[],U=[],q=[],N=[],F=new T,H=new T,G=new T;for(let V=0;V<=Z;V++){let k=X+V/Z*Y;for(let z=0;z<=J;z++){let E=z/J*K;H.x=(Q+$*Math.cos(k))*Math.cos(E),H.y=(Q+$*Math.cos(k))*Math.sin(E),H.z=$*Math.sin(k),U.push(H.x,H.y,H.z),F.x=Q*Math.cos(E),F.y=Q*Math.sin(E),G.subVectors(H,F).normalize(),q.push(G.x,G.y,G.z),N.push(z/J),N.push(V/Z)}}for(let V=1;V<=Z;V++)for(let k=1;k<=J;k++){let z=(J+1)*V+k-1,E=(J+1)*(V-1)+k-1,_=(J+1)*(V-1)+k,I=(J+1)*V+k;W.push(z,E,I),W.push(E,_,I)}this.setIndex(W),this.setAttribute("position",new A6(U,3)),this.setAttribute("normal",new A6(q,3)),this.setAttribute("uv",new A6(N,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new a6(Q.radius,Q.tube,Q.radialSegments,Q.tubularSegments,Q.arc,Q.thetaStart,Q.thetaLength)}}function e7(Q){let $={};for(let Z in Q){$[Z]={};for(let J in Q[Z]){let K=Q[Z][J];if(KW(K))if(K.isRenderTargetTexture)$6("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[Z][J]=null;else $[Z][J]=K.clone();else if(Array.isArray(K))if(KW(K[0])){let X=[];for(let Y=0,W=K.length;Y<W;Y++)X[Y]=K[Y].clone();$[Z][J]=X}else $[Z][J]=K.slice();else $[Z][J]=K}}return $}function j8(Q){let $={};for(let Z=0;Z<Q.length;Z++){let J=e7(Q[Z]);for(let K in J)$[K]=J[K]}return $}function KW(Q){return Q&&(Q.isColor||Q.isMatrix3||Q.isMatrix4||Q.isVector2||Q.isVector3||Q.isVector4||Q.isTexture||Q.isQuaternion)}function AH(Q){let $=[];for(let Z=0;Z<Q.length;Z++)$.push(Q[Z].clone());return $}function MX(Q){let $=Q.getRenderTarget();if($===null)return Q.outputColorSpace;if($.isXRRenderTarget===!0)return $.texture.colorSpace;return I6.workingColorSpace}var kU={clone:e7,merge:j8},TH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,SH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class W7 extends x9{constructor(Q){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TH,this.fragmentShader=SH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,Q!==void 0)this.setValues(Q)}copy(Q){return super.copy(Q),this.fragmentShader=Q.fragmentShader,this.vertexShader=Q.vertexShader,this.uniforms=e7(Q.uniforms),this.uniformsGroups=AH(Q.uniformsGroups),this.defines=Object.assign({},Q.defines),this.linewidth=Q.linewidth,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.fog=Q.fog,this.lights=Q.lights,this.clipping=Q.clipping,this.extensions=Object.assign({},Q.extensions),this.glslVersion=Q.glslVersion,this.defaultAttributeValues=Object.assign({},Q.defaultAttributeValues),this.index0AttributeName=Q.index0AttributeName,this.uniformsNeedUpdate=Q.uniformsNeedUpdate,this}toJSON(Q){let $=super.toJSON(Q);$.glslVersion=this.glslVersion,$.uniforms={};for(let J in this.uniforms){let X=this.uniforms[J].value;if(X&&X.isTexture)$.uniforms[J]={type:"t",value:X.toJSON(Q).uuid};else if(X&&X.isColor)$.uniforms[J]={type:"c",value:X.getHex()};else if(X&&X.isVector2)$.uniforms[J]={type:"v2",value:X.toArray()};else if(X&&X.isVector3)$.uniforms[J]={type:"v3",value:X.toArray()};else if(X&&X.isVector4)$.uniforms[J]={type:"v4",value:X.toArray()};else if(X&&X.isMatrix3)$.uniforms[J]={type:"m3",value:X.toArray()};else if(X&&X.isMatrix4)$.uniforms[J]={type:"m4",value:X.toArray()};else $.uniforms[J]={value:X}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let Z={};for(let J in this.extensions)if(this.extensions[J]===!0)Z[J]=!0;if(Object.keys(Z).length>0)$.extensions=Z;return $}fromJSON(Q,$){if(super.fromJSON(Q,$),Q.uniforms!==void 0)for(let Z in Q.uniforms){let J=Q.uniforms[Z];switch(this.uniforms[Z]={},J.type){case"t":this.uniforms[Z].value=$[J.value]||null;break;case"c":this.uniforms[Z].value=new U6().setHex(J.value);break;case"v2":this.uniforms[Z].value=new e().fromArray(J.value);break;case"v3":this.uniforms[Z].value=new T().fromArray(J.value);break;case"v4":this.uniforms[Z].value=new d6().fromArray(J.value);break;case"m3":this.uniforms[Z].value=new q6().fromArray(J.value);break;case"m4":this.uniforms[Z].value=new S6().fromArray(J.value);break;default:this.uniforms[Z].value=J.value}}if(Q.defines!==void 0)this.defines=Q.defines;if(Q.vertexShader!==void 0)this.vertexShader=Q.vertexShader;if(Q.fragmentShader!==void 0)this.fragmentShader=Q.fragmentShader;if(Q.glslVersion!==void 0)this.glslVersion=Q.glslVersion;if(Q.extensions!==void 0)for(let Z in Q.extensions)this.extensions[Z]=Q.extensions[Z];if(Q.lights!==void 0)this.lights=Q.lights;if(Q.clipping!==void 0)this.clipping=Q.clipping;return this}}class _X extends W7{constructor(Q){super(Q);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class q0 extends x9{constructor(Q){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new U6(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U6(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new E8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.defines={STANDARD:""},this.color.copy(Q.color),this.roughness=Q.roughness,this.metalness=Q.metalness,this.map=Q.map,this.lightMap=Q.lightMap,this.lightMapIntensity=Q.lightMapIntensity,this.aoMap=Q.aoMap,this.aoMapIntensity=Q.aoMapIntensity,this.emissive.copy(Q.emissive),this.emissiveMap=Q.emissiveMap,this.emissiveIntensity=Q.emissiveIntensity,this.bumpMap=Q.bumpMap,this.bumpScale=Q.bumpScale,this.normalMap=Q.normalMap,this.normalMapType=Q.normalMapType,this.normalScale.copy(Q.normalScale),this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this.roughnessMap=Q.roughnessMap,this.metalnessMap=Q.metalnessMap,this.alphaMap=Q.alphaMap,this.envMap=Q.envMap,this.envMapRotation.copy(Q.envMapRotation),this.envMapIntensity=Q.envMapIntensity,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.wireframeLinecap=Q.wireframeLinecap,this.wireframeLinejoin=Q.wireframeLinejoin,this.flatShading=Q.flatShading,this.fog=Q.fog,this}}class _J extends x9{constructor(Q){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new U6(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U6(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new E8,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.lightMap=Q.lightMap,this.lightMapIntensity=Q.lightMapIntensity,this.aoMap=Q.aoMap,this.aoMapIntensity=Q.aoMapIntensity,this.emissive.copy(Q.emissive),this.emissiveMap=Q.emissiveMap,this.emissiveIntensity=Q.emissiveIntensity,this.bumpMap=Q.bumpMap,this.bumpScale=Q.bumpScale,this.normalMap=Q.normalMap,this.normalMapType=Q.normalMapType,this.normalScale.copy(Q.normalScale),this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this.specularMap=Q.specularMap,this.alphaMap=Q.alphaMap,this.envMap=Q.envMap,this.envMapRotation.copy(Q.envMapRotation),this.combine=Q.combine,this.reflectivity=Q.reflectivity,this.envMapIntensity=Q.envMapIntensity,this.refractionRatio=Q.refractionRatio,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.wireframeLinecap=Q.wireframeLinecap,this.wireframeLinejoin=Q.wireframeLinejoin,this.flatShading=Q.flatShading,this.fog=Q.fog,this}}class IX extends x9{constructor(Q){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(Q)}copy(Q){return super.copy(Q),this.depthPacking=Q.depthPacking,this.map=Q.map,this.alphaMap=Q.alphaMap,this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this}}class PX extends x9{constructor(Q){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(Q)}copy(Q){return super.copy(Q),this.map=Q.map,this.alphaMap=Q.alphaMap,this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this}}function IQ(Q,$){if(!Q||Q.constructor===$)return Q;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(Q);return Array.prototype.slice.call(Q)}function rZ(Q){return Q!==void 0&&Q.inTangents!==void 0&&Q.outTangents!==void 0}class QQ{constructor(Q,$,Z,J){this.parameterPositions=Q,this._cachedIndex=0,this.resultBuffer=J!==void 0?J:new $.constructor(Z),this.sampleValues=$,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(Q){let $=this.parameterPositions,Z=this._cachedIndex,J=$[Z],K=$[Z-1];Z:{Q:{let X;$:{J:if(!(Q<J)){for(let Y=Z+2;;){if(J===void 0){if(Q<K)break J;return Z=$.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===Y)break;if(K=J,J=$[++Z],Q<J)break Q}X=$.length;break $}if(!(Q>=K)){let Y=$[1];if(Q<Y)Z=2,K=Y;for(let W=Z-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===W)break;if(J=K,K=$[--Z-1],Q>=K)break Q}X=Z,Z=0;break $}break Z}while(Z<X){let Y=Z+X>>>1;if(Q<$[Y])X=Y;else Z=Y+1}if(J=$[Z],K=$[Z-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(J===void 0)return Z=$.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,K,J)}return this.interpolate_(Z,K,Q,J)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(Q){let $=this.resultBuffer,Z=this.sampleValues,J=this.valueSize,K=Q*J;for(let X=0;X!==J;++X)$[X]=Z[K+X];return $}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class CX extends QQ{constructor(Q,$,Z,J){super(Q,$,Z,J);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(Q,$,Z){let J=this.parameterPositions,K=Q-2,X=Q+1,Y=J[K],W=J[X];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:K=Q,Y=2*$-Z;break;case 2402:K=J.length-2,Y=$+J[K]-J[K+1];break;default:K=Q,Y=Z}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:X=Q,W=2*Z-$;break;case 2402:X=1,W=Z+J[1]-J[0];break;default:X=Q-1,W=$}let U=(Z-$)*0.5,q=this.valueSize;this._weightPrev=U/($-Y),this._weightNext=U/(W-Z),this._offsetPrev=K*q,this._offsetNext=X*q}interpolate_(Q,$,Z,J){let K=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,W=Q*Y,U=W-Y,q=this._offsetPrev,N=this._offsetNext,F=this._weightPrev,H=this._weightNext,G=(Z-$)/(J-$),V=G*G,k=V*G,z=-F*k+2*F*V-F*G,E=(1+F)*k+(-1.5-2*F)*V+(-0.5+F)*G+1,_=(-1-H)*k+(1.5+H)*V+0.5*G,I=H*k-H*V;for(let P=0;P!==Y;++P)K[P]=z*X[q+P]+E*X[U+P]+_*X[W+P]+I*X[N+P];return K}}class AX extends QQ{constructor(Q,$,Z,J){super(Q,$,Z,J)}interpolate_(Q,$,Z,J){let K=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,W=Q*Y,U=W-Y,q=(Z-$)/(J-$),N=1-q;for(let F=0;F!==Y;++F)K[F]=X[U+F]*N+X[W+F]*q;return K}}class TX extends QQ{constructor(Q,$,Z,J){super(Q,$,Z,J)}interpolate_(Q){return this.copySampleValue_(Q-1)}}class SX extends QQ{interpolate_(Q,$,Z,J){let K=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,W=Q*Y,U=W-Y,q=this.inTangents,N=this.outTangents;if(!q||!N){let G=(Z-$)/(J-$),V=1-G;for(let k=0;k!==Y;++k)K[k]=X[U+k]*V+X[W+k]*G;return K}let F=Y*2,H=Q-1;for(let G=0;G!==Y;++G){let V=X[U+G],k=X[W+G],z=H*F+G*2,E=N[z],_=N[z+1],I=Q*F+G*2,P=q[I],A=q[I+1],C=wH(Z,$,E,P,J);K[G]=DU(C,V,_,A,k)}return K}}function DU(Q,$,Z,J,K){let X=1-Q;return X*X*X*$+3*X*X*Q*Z+3*X*Q*Q*J+Q*Q*Q*K}function jH(Q,$,Z,J,K){let X=1-Q;return 3*X*X*(Z-$)+6*X*Q*(J-Z)+3*Q*Q*(K-J)}function wH(Q,$,Z,J,K){let X=(Q-$)/(K-$);for(let Y=0;Y<8;Y++){let W=DU(X,$,Z,J,K)-Q;if(Math.abs(W)<0.0000000001)break;let U=jH(X,$,Z,J,K);if(Math.abs(U)<0.0000000001)break;X=Math.max(0,Math.min(1,X-W/U))}return X}class V9{constructor(Q,$,Z,J){if(Q===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+Q);this.name=Q,this.times=IQ($,this.TimeBufferType),this.values=IQ(Z,this.ValueBufferType),this.setInterpolation(J||this.DefaultInterpolation)}static toJSON(Q){let $=Q.constructor,Z;if($.toJSON!==this.toJSON)Z=$.toJSON(Q);else{Z={name:Q.name,times:IQ(Q.times,Array),values:IQ(Q.values,Array)};let J=Q.getInterpolation();if(J!==Q.DefaultInterpolation)Z.interpolation=J;if(rZ(Q.settings))Z.settings={inTangents:IQ(Q.settings.inTangents,Array),outTangents:IQ(Q.settings.outTangents,Array)}}return Z.type=Q.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(Q){return new TX(this.times,this.values,this.getValueSize(),Q)}InterpolantFactoryMethodLinear(Q){return new AX(this.times,this.values,this.getValueSize(),Q)}InterpolantFactoryMethodSmooth(Q){return new CX(this.times,this.values,this.getValueSize(),Q)}InterpolantFactoryMethodBezier(Q){let $=new SX(this.times,this.values,this.getValueSize(),Q);if(this.settings)$.inTangents=this.settings.inTangents,$.outTangents=this.settings.outTangents;return $}setInterpolation(Q){let $;switch(Q){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break;case 2303:$=this.InterpolantFactoryMethodBezier;break}if($===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(Q!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(Z);return $6("KeyframeTrack:",Z),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(Q){if(Q!==0){let $=this.times;for(let Z=0,J=$.length;Z!==J;++Z)$[Z]+=Q;if(rZ(this.settings))XW(this.settings.inTangents,Q),XW(this.settings.outTangents,Q)}return this}scale(Q){if(Q!==1){let $=this.times;for(let Z=0,J=$.length;Z!==J;++Z)$[Z]*=Q;if(rZ(this.settings))YW(this.settings.inTangents,Q),YW(this.settings.outTangents,Q)}return this}trim(Q,$){let Z=this.times,J=Z.length,K=0,X=J-1;while(K!==J&&Z[K]<Q)++K;while(X!==-1&&Z[X]>$)--X;if(++X,K!==0||X!==J){if(K>=X)X=Math.max(X,1),K=X-1;let Y=this.getValueSize();this.times=Z.slice(K,X),this.values=this.values.slice(K*Y,X*Y)}return this}validate(){let Q=!0,$=this.getValueSize();if($-Math.floor($)!==0)t0("KeyframeTrack: Invalid value size in track.",this),Q=!1;let Z=this.times,J=this.values,K=Z.length;if(K===0)t0("KeyframeTrack: Track is empty.",this),Q=!1;let X=null;for(let Y=0;Y!==K;Y++){let W=Z[Y];if(typeof W==="number"&&isNaN(W)){t0("KeyframeTrack: Time is not a valid number.",this,Y,W),Q=!1;break}if(X!==null&&X>W){t0("KeyframeTrack: Out of order keys.",this,Y,W,X),Q=!1;break}X=W}if(J!==void 0){if(DF(J))for(let Y=0,W=J.length;Y!==W;++Y){let U=J[Y];if(isNaN(U)){t0("KeyframeTrack: Value is not a valid number.",this,Y,U),Q=!1;break}}}return Q}optimize(){let Q=this.times.slice(),$=this.values.slice(),Z=this.getValueSize(),J=this.getInterpolation()===2302,K=Q.length-1,X=1;for(let Y=1;Y<K;++Y){let W=!1,U=Q[Y],q=Q[Y+1];if(U!==q&&(Y!==1||U!==Q[0]))if(!J){let N=Y*Z,F=N-Z,H=N+Z;for(let G=0;G!==Z;++G){let V=$[N+G];if(V!==$[F+G]||V!==$[H+G]){W=!0;break}}}else W=!0;if(W){if(Y!==X){Q[X]=Q[Y];let N=Y*Z,F=X*Z;for(let H=0;H!==Z;++H)$[F+H]=$[N+H]}++X}}if(K>0){Q[X]=Q[K];for(let Y=K*Z,W=X*Z,U=0;U!==Z;++U)$[W+U]=$[Y+U];++X}if(X!==Q.length)this.times=Q.slice(0,X),this.values=$.slice(0,X*Z);else this.times=Q,this.values=$;return this}clone(){let Q=this.times.slice(),$=this.values.slice(),J=new this.constructor(this.name,Q,$);if(J.createInterpolant=this.createInterpolant,rZ(this.settings))J.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return J}}function XW(Q,$){for(let Z=0,J=Q.length;Z!==J;Z+=2)Q[Z]+=$}function YW(Q,$){for(let Z=0,J=Q.length;Z!==J;Z+=2)Q[Z]*=$}V9.prototype.ValueTypeName="";V9.prototype.TimeBufferType=Float32Array;V9.prototype.ValueBufferType=Float32Array;V9.prototype.DefaultInterpolation=2301;class $Q extends V9{constructor(Q,$,Z){super(Q,$,Z)}}$Q.prototype.ValueTypeName="bool";$Q.prototype.ValueBufferType=Array;$Q.prototype.DefaultInterpolation=2300;$Q.prototype.InterpolantFactoryMethodLinear=void 0;$Q.prototype.InterpolantFactoryMethodSmooth=void 0;class jX extends V9{constructor(Q,$,Z,J){super(Q,$,Z,J)}}jX.prototype.ValueTypeName="color";class wX extends V9{constructor(Q,$,Z,J){super(Q,$,Z,J)}}wX.prototype.ValueTypeName="number";class vX extends QQ{constructor(Q,$,Z,J){super(Q,$,Z,J)}interpolate_(Q,$,Z,J){let K=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,W=(Z-$)/(J-$),U=Q*Y;for(let q=U+Y;U!==q;U+=4)F9.slerpFlat(K,0,X,U-Y,X,U,W);return K}}class IJ extends V9{constructor(Q,$,Z,J){super(Q,$,Z,J)}InterpolantFactoryMethodLinear(Q){return new vX(this.times,this.values,this.getValueSize(),Q)}}IJ.prototype.ValueTypeName="quaternion";IJ.prototype.InterpolantFactoryMethodSmooth=void 0;class ZQ extends V9{constructor(Q,$,Z){super(Q,$,Z)}}ZQ.prototype.ValueTypeName="string";ZQ.prototype.ValueBufferType=Array;ZQ.prototype.DefaultInterpolation=2300;ZQ.prototype.InterpolantFactoryMethodLinear=void 0;ZQ.prototype.InterpolantFactoryMethodSmooth=void 0;class yX extends V9{constructor(Q,$,Z,J){super(Q,$,Z,J)}}yX.prototype.ValueTypeName="vector";class fX{constructor(Q,$,Z){let J=this,K=!1,X=0,Y=0,W=void 0,U=[];this.onStart=void 0,this.onLoad=Q,this.onProgress=$,this.onError=Z,this._abortController=null,this.itemStart=function(q){if(Y++,K===!1){if(J.onStart!==void 0)J.onStart(q,X,Y)}K=!0},this.itemEnd=function(q){if(X++,J.onProgress!==void 0)J.onProgress(q,X,Y);if(X===Y){if(K=!1,J.onLoad!==void 0)J.onLoad()}},this.itemError=function(q){if(J.onError!==void 0)J.onError(q)},this.resolveURL=function(q){if(q=q.normalize("NFC"),W)return W(q);return q},this.setURLModifier=function(q){return W=q,this},this.addHandler=function(q,N){return U.push(q,N),this},this.removeHandler=function(q){let N=U.indexOf(q);if(N!==-1)U.splice(N,2);return this},this.getHandler=function(q){for(let N=0,F=U.length;N<F;N+=2){let H=U[N],G=U[N+1];if(H.global)H.lastIndex=0;if(H.test(q))return G}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var BU=new fX;class hX{constructor(Q){if(this.manager=Q!==void 0?Q:BU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(Q,$){let Z=this;return new Promise(function(J,K){Z.load(Q,J,$,K)})}parse(){}setCrossOrigin(Q){return this.crossOrigin=Q,this}setWithCredentials(Q){return this.withCredentials=Q,this}setPath(Q){return this.path=Q,this}setResourcePath(Q){return this.resourcePath=Q,this}setRequestHeader(Q){return this.requestHeader=Q,this}setPriority(Q){return this.priority=Q,this}setCache(Q){return this.cache=Q,this}abort(){return this}}hX.DEFAULT_MATERIAL_NAME="__DEFAULT";class s$ extends L8{static registerNode(Q){this.prototype._lightNode=Q}constructor(Q,$=1){super();this.isLight=!0,this.type="Light",this.color=new U6(Q),this.intensity=$}copy(Q,$){return super.copy(Q,$),this.color.copy(Q.color),this.intensity=Q.intensity,this}toJSON(Q){let $=super.toJSON(Q);return $.object.color=this.color.getHex(),$.object.intensity=this.intensity,$}}class PJ extends s${constructor(Q,$,Z){super(Q,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(L8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U6($)}copy(Q,$){return super.copy(Q,$),this.groundColor.copy(Q.groundColor),this}toJSON(Q){let $=super.toJSON(Q);return $.object.groundColor=this.groundColor.getHex(),$}}var J5=new S6,WW=new T,UW=new T;class CJ{constructor(Q){this.camera=Q,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new e(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new S6,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new m7,this._frameExtents=new e(1,1),this._viewportCount=1,this._viewports=[new d6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(Q){let $=this.camera;WW.setFromMatrixPosition(Q.matrixWorld),$.position.copy(WW),UW.setFromMatrixPosition(Q.target.matrixWorld),$.lookAt(UW),$.updateMatrixWorld(),this._updateMatrix($,this.matrix,this._frustum)}_updateMatrix(Q,$,Z,J){J5.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Z.setFromProjectionMatrix(J5,Q.coordinateSystem,Q.reversedDepth);let K=this._frameExtents,X=J?J.z/K.x:1,Y=J?J.w/K.y:1,W=J?J.x/K.x:0,U=J?J.y/K.y:0;if(Q.coordinateSystem===2001||Q.reversedDepth)$.set(0.5*X,0,0,0.5*X+W,0,0.5*Y,0,0.5*Y+U,0,0,1,0,0,0,0,1);else $.set(0.5*X,0,0,0.5*X+W,0,0.5*Y,0,0.5*Y+U,0,0,0.5,0.5,0,0,0,1);$.multiply(J5)}getViewport(Q){return this._viewports[Q]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(Q){return this.camera=Q.camera.clone(),this.intensity=Q.intensity,this.bias=Q.bias,this.radius=Q.radius,this.autoUpdate=Q.autoUpdate,this.needsUpdate=Q.needsUpdate,this.normalBias=Q.normalBias,this.blurSamples=Q.blurSamples,this.mapSize.copy(Q.mapSize),this.mapType=Q.mapType,this.biasNode=Q.biasNode,this.filterNode=Q.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let Q={};return Q.intensity=this.intensity,Q.bias=this.bias,Q.normalBias=this.normalBias,Q.radius=this.radius,Q.autoUpdate=this.autoUpdate,Q.blurSamples=this.blurSamples,Q.mapSize=this.mapSize.toArray(),Q.mapType=this.mapType,Q.camera=this.camera.toJSON(!1).object,delete Q.camera.matrix,Q}}var tZ=new T,eZ=new F9,j9=new T;class AJ extends L8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new S6,this.projectionMatrix=new S6,this.projectionMatrixInverse=new S6,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(Q,$){return super.copy(Q,$),this.matrixWorldInverse.copy(Q.matrixWorldInverse),this.projectionMatrix.copy(Q.projectionMatrix),this.projectionMatrixInverse.copy(Q.projectionMatrixInverse),this.coordinateSystem=Q.coordinateSystem,this}getWorldDirection(Q){return super.getWorldDirection(Q).negate()}updateMatrixWorld(Q){if(super.updateMatrixWorld(Q),this.matrixWorld.decompose(tZ,eZ,j9),j9.x===1&&j9.y===1&&j9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(tZ,eZ,j9.set(1,1,1)).invert()}updateWorldMatrix(Q,$,Z=!1){let J=super.updateWorldMatrix(Q,$,Z);if(this.matrixWorld.decompose(tZ,eZ,j9),j9.x===1&&j9.y===1&&j9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(tZ,eZ,j9.set(1,1,1)).invert();return J}clone(){return new this.constructor().copy(this)}}var V7=new T,qW=new e,NW=new e;class m8 extends AJ{constructor(Q=50,$=1,Z=0.1,J=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=Q,this.zoom=1,this.near=Z,this.far=J,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(Q,$){return super.copy(Q,$),this.fov=Q.fov,this.zoom=Q.zoom,this.near=Q.near,this.far=Q.far,this.focus=Q.focus,this.aspect=Q.aspect,this.view=Q.view===null?null:Object.assign({},Q.view),this.filmGauge=Q.filmGauge,this.filmOffset=Q.filmOffset,this}setFocalLength(Q){let $=0.5*this.getFilmHeight()/Q;this.fov=SQ*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let Q=Math.tan(k$*0.5*this.fov);return 0.5*this.getFilmHeight()/Q}getEffectiveFOV(){return SQ*2*Math.atan(Math.tan(k$*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(Q,$,Z){V7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(V7.x,V7.y).multiplyScalar(-Q/V7.z),V7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(V7.x,V7.y).multiplyScalar(-Q/V7.z)}getViewSize(Q,$){return this.getViewBounds(Q,qW,NW),$.subVectors(NW,qW)}setViewOffset(Q,$,Z,J,K,X){if(this.aspect=Q/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=Q,this.view.fullHeight=$,this.view.offsetX=Z,this.view.offsetY=J,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let Q=this.near,$=Q*Math.tan(k$*0.5*this.fov)/this.zoom,Z=2*$,J=this.aspect*Z,K=-0.5*J,X=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:U}=X;K+=X.offsetX*J/W,$-=X.offsetY*Z/U,J*=X.width/W,Z*=X.height/U}let Y=this.filmOffset;if(Y!==0)K+=Q*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+J,$,$-Z,Q,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(Q){let $=super.toJSON(Q);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}class OU extends CJ{constructor(){super(new m8(90,1,0.5,500));this.isPointLightShadow=!0}}class pQ extends s${constructor(Q,$,Z=0,J=2){super(Q,$);this.isPointLight=!0,this.type="PointLight",this.distance=Z,this.decay=J,this.shadow=new OU}get power(){return this.intensity*4*Math.PI}set power(Q){this.intensity=Q/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(Q,$){return super.copy(Q,$),this.distance=Q.distance,this.decay=Q.decay,this.shadow=Q.shadow.clone(),this}toJSON(Q){let $=super.toJSON(Q);return $.object.distance=this.distance,$.object.decay=this.decay,$.object.shadow=this.shadow.toJSON(),$}}class TJ extends AJ{constructor(Q=-1,$=1,Z=1,J=-1,K=0.1,X=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=Q,this.right=$,this.top=Z,this.bottom=J,this.near=K,this.far=X,this.updateProjectionMatrix()}copy(Q,$){return super.copy(Q,$),this.left=Q.left,this.right=Q.right,this.top=Q.top,this.bottom=Q.bottom,this.near=Q.near,this.far=Q.far,this.zoom=Q.zoom,this.view=Q.view===null?null:Object.assign({},Q.view),this}setViewOffset(Q,$,Z,J,K,X){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=Q,this.view.fullHeight=$,this.view.offsetX=Z,this.view.offsetY=J,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let Q=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,J=(this.top+this.bottom)/2,K=Z-Q,X=Z+Q,Y=J+$,W=J-$;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=U*this.view.offsetX,X=K+U*this.view.width,Y-=q*this.view.offsetY,W=Y-q*this.view.height}this.projectionMatrix.makeOrthographic(K,X,Y,W,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(Q){let $=super.toJSON(Q);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}class MU extends CJ{constructor(){super(new TJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class n$ extends s${constructor(Q,$){super(Q,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(L8.DEFAULT_UP),this.updateMatrix(),this.target=new L8,this.shadow=new MU}dispose(){super.dispose(),this.shadow.dispose()}copy(Q,$){return super.copy(Q,$),this.target=Q.target.clone(),this.shadow=Q.shadow.clone(),this}toJSON(Q){let $=super.toJSON(Q);return $.object.shadow=this.shadow.toJSON(),$.object.target=this.target.uuid,$}}var PQ=-90,CQ=1;class i$ extends L8{constructor(Q,$,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let J=new m8(PQ,CQ,Q,$);J.layers=this.layers,this.add(J);let K=new m8(PQ,CQ,Q,$);K.layers=this.layers,this.add(K);let X=new m8(PQ,CQ,Q,$);X.layers=this.layers,this.add(X);let Y=new m8(PQ,CQ,Q,$);Y.layers=this.layers,this.add(Y);let W=new m8(PQ,CQ,Q,$);W.layers=this.layers,this.add(W);let U=new m8(PQ,CQ,Q,$);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let Q=this.coordinateSystem,$=this.children.concat(),[Z,J,K,X,Y,W]=$;for(let U of $)this.remove(U);if(Q===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),J.up.set(0,1,0),J.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),X.up.set(0,0,1),X.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if(Q===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),J.up.set(0,-1,0),J.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),X.up.set(0,0,-1),X.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+Q);for(let U of $)this.add(U),U.updateMatrixWorld()}update(Q,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:J}=this;if(this.coordinateSystem!==Q.coordinateSystem)this.coordinateSystem=Q.coordinateSystem,this.updateCoordinateSystem();let[K,X,Y,W,U,q]=this.children,N=Q.getRenderTarget(),F=Q.getActiveCubeFace(),H=Q.getActiveMipmapLevel(),G=Q.xr.enabled;Q.xr.enabled=!1;let V=Z.texture.mipmapsAutoUpdate;Z.texture.mipmapsAutoUpdate=!1;let k=!1;if(Q.isWebGLRenderer===!0)k=Q.state.buffers.depth.getReversed();else k=Q.reversedDepthBuffer;if(Q.setRenderTarget(Z,0,J),k&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,K),Q.setRenderTarget(Z,1,J),k&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,X),Q.setRenderTarget(Z,2,J),k&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,Y),Q.setRenderTarget(Z,3,J),k&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,W),Q.setRenderTarget(Z,4,J),k&&Q.autoClear===!1)Q.clearDepth();if(Q.render($,U),Z.texture.mipmapsAutoUpdate=V,Q.setRenderTarget(Z,5,J),k&&Q.autoClear===!1)Q.clearDepth();Q.render($,q),Q.setRenderTarget(N,F,H),Q.xr.enabled=G,Z.texture.needsPMREMUpdate=!0}}class xX extends m8{constructor(Q=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=Q,this.perCameraFrustumCulled=!1}}var bX="\\[\\]\\.:\\/",vH=new RegExp("["+bX+"]","g"),gX="[^"+bX+"]",yH="[^"+bX.replace("\\.","")+"]",fH=/((?:WC+[\/:])*)/.source.replace("WC",gX),hH=/(WCOD+)?/.source.replace("WCOD",yH),xH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gX),bH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gX),gH=new RegExp("^"+fH+hH+xH+bH+"$"),pH=["material","materials","bones","map"],QJ=["__proto__","constructor","prototype"];class _U{constructor(Q,$,Z){let J=Z||g6.parseTrackName($);this._targetGroup=Q,this._bindings=Q.subscribe_($,J)}getValue(Q,$){this.bind();let Z=this._targetGroup.nCachedObjects_,J=this._bindings[Z];if(J!==void 0)J.getValue(Q,$)}setValue(Q,$){let Z=this._bindings;for(let J=this._targetGroup.nCachedObjects_,K=Z.length;J!==K;++J)Z[J].setValue(Q,$)}bind(){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=Q.length;$!==Z;++$)Q[$].bind()}unbind(){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=Q.length;$!==Z;++$)Q[$].unbind()}}class g6{constructor(Q,$,Z){this.path=$,this.parsedPath=Z||g6.parseTrackName($),this.node=g6.findNode(Q,this.parsedPath.nodeName),this.rootNode=Q,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(Q,$,Z){if(!(Q&&Q.isAnimationObjectGroup))return new g6(Q,$,Z);else return new g6.Composite(Q,$,Z)}static sanitizeNodeName(Q){return Q.replace(/\s/g,"_").replace(vH,"")}static parseTrackName(Q){let $=gH.exec(Q);if($===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+Q);let Z={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},J=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(J!==void 0&&J!==-1){let K=Z.nodeName.substring(J+1);if(pH.indexOf(K)!==-1)Z.nodeName=Z.nodeName.substring(0,J),Z.objectName=K}if(Z.propertyName===null||Z.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+Q);return Z}static findNode(Q,$){if($===void 0||$===""||$==="."||$===-1||$===Q.name||$===Q.uuid)return Q;if(Q.skeleton){let Z=Q.skeleton.getBoneByName($);if(Z!==void 0)return Z}if(Q.children){let Z=function(K){for(let X=0;X<K.length;X++){let Y=K[X];if(Y.name===$||Y.uuid===$)return Y;let W=Z(Y.children);if(W)return W}return null},J=Z(Q.children);if(J)return J}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(Q,$){Q[$]=this.targetObject[this.propertyName]}_getValue_array(Q,$){let Z=this.resolvedProperty;for(let J=0,K=Z.length;J!==K;++J)Q[$++]=Z[J]}_getValue_arrayElement(Q,$){Q[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(Q,$){this.resolvedProperty.toArray(Q,$)}_setValue_direct(Q,$){this.targetObject[this.propertyName]=Q[$]}_setValue_direct_setNeedsUpdate(Q,$){this.targetObject[this.propertyName]=Q[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(Q,$){this.targetObject[this.propertyName]=Q[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(Q,$){let Z=this.resolvedProperty;for(let J=0,K=Z.length;J!==K;++J)Z[J]=Q[$++]}_setValue_array_setNeedsUpdate(Q,$){let Z=this.resolvedProperty;for(let J=0,K=Z.length;J!==K;++J)Z[J]=Q[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(Q,$){let Z=this.resolvedProperty;for(let J=0,K=Z.length;J!==K;++J)Z[J]=Q[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(Q,$){this.resolvedProperty[this.propertyIndex]=Q[$]}_setValue_arrayElement_setNeedsUpdate(Q,$){this.resolvedProperty[this.propertyIndex]=Q[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(Q,$){this.resolvedProperty[this.propertyIndex]=Q[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(Q,$){this.resolvedProperty.fromArray(Q,$)}_setValue_fromArray_setNeedsUpdate(Q,$){this.resolvedProperty.fromArray(Q,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(Q,$){this.resolvedProperty.fromArray(Q,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(Q,$){this.bind(),this.getValue(Q,$)}_setValue_unbound(Q,$){this.bind(),this.setValue(Q,$)}bind(){let Q=this.node,$=this.parsedPath,Z=$.objectName,J=$.propertyName,K=$.propertyIndex;if(!Q)Q=g6.findNode(this.rootNode,$.nodeName),this.node=Q;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!Q){$6("PropertyBinding: No target node found for track: "+this.path+".");return}if(QJ.includes(Z)||QJ.includes($.objectIndex)||QJ.includes(J)||QJ.includes(K)){t0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(Z){let U=$.objectIndex;switch(Z){case"materials":if(!Q.material){t0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!Q.material.materials){t0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}Q=Q.material.materials;break;case"bones":if(!Q.skeleton){t0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}Q=Q.skeleton.bones;for(let q=0;q<Q.length;q++)if(Q[q].name===U){U=q;break}break;case"map":if("map"in Q){Q=Q.map;break}if(!Q.material){t0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!Q.material.map){t0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}Q=Q.material.map;break;default:if(Q[Z]===void 0){t0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}Q=Q[Z]}if(U!==void 0){if(Q[U]===void 0){t0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,Q);return}Q=Q[U]}}let X=Q[J];if(X===void 0){let U=$.nodeName;t0("PropertyBinding: Trying to update property for track: "+U+"."+J+" but it wasn't found.",Q);return}let Y=this.Versioning.None;if(this.targetObject=Q,Q.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(Q.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(K!==void 0){if(J==="morphTargetInfluences"){if(!Q.geometry){t0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!Q.geometry.morphAttributes){t0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(Q.morphTargetDictionary[K]!==void 0)K=Q.morphTargetDictionary[K]}if(X[K]===void 0){t0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",Q);return}W=this.BindingType.ArrayElement,this.resolvedProperty=X,this.propertyIndex=K}else if(X.fromArray!==void 0&&X.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=X;else if(Array.isArray(X))W=this.BindingType.EntireArray,this.resolvedProperty=X;else this.propertyName=J;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}g6.Composite=_U;g6.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};g6.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};g6.prototype.GetterByBindingType=[g6.prototype._getValue_direct,g6.prototype._getValue_array,g6.prototype._getValue_arrayElement,g6.prototype._getValue_toArray];g6.prototype.SetterByBindingTypeAndVersioning=[[g6.prototype._setValue_direct,g6.prototype._setValue_direct_setNeedsUpdate,g6.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[g6.prototype._setValue_array,g6.prototype._setValue_array_setNeedsUpdate,g6.prototype._setValue_array_setMatrixWorldNeedsUpdate],[g6.prototype._setValue_arrayElement,g6.prototype._setValue_arrayElement_setNeedsUpdate,g6.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[g6.prototype._setValue_fromArray,g6.prototype._setValue_fromArray_setNeedsUpdate,g6.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VR=new Float32Array(1);var FW=new S6;class SJ{constructor(Q,$,Z=0,J=1/0){this.ray=new a7(Q,$),this.near=Z,this.far=J,this.camera=null,this.layers=new x$,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(Q,$){this.ray.set(Q,$)}setFromCamera(Q,$){if($.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition($.matrixWorld),this.ray.direction.set(Q.x,Q.y,0.5).unproject($).sub(this.ray.origin).normalize(),this.camera=$;else if($.isOrthographicCamera)this.ray.origin.set(Q.x,Q.y,$.projectionMatrix.elements[14]).unproject($),this.ray.direction.set(0,0,-1).transformDirection($.matrixWorld),this.camera=$;else t0("Raycaster: Unsupported camera type: "+$.type)}setFromXRController(Q){return FW.identity().extractRotation(Q.matrixWorld),this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(FW),this}intersectObject(Q,$=!0,Z=[]){return U5(Q,this,Z,$),Z.sort(HW),Z}intersectObjects(Q,$=!0,Z=[]){for(let J=0,K=Q.length;J<K;J++)U5(Q[J],this,Z,$);return Z.sort(HW),Z}}function HW(Q,$){return Q.distance-$.distance}function U5(Q,$,Z,J){let K=!0;if(Q.layers.test($.layers)){if(Q.raycast($,Z)===!1)K=!1}if(K===!0&&J===!0){let X=Q.children;for(let Y=0,W=X.length;Y<W;Y++)U5(X[Y],$,Z,!0)}}class jJ{constructor(Q=!0){this.autoStart=Q,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,$6("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let Q=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let $=performance.now();Q=($-this.oldTime)/1000,this.oldTime=$,this.elapsedTime+=Q}return Q}}class o${constructor(Q=1,$=0,Z=0){this.radius=Q,this.phi=$,this.theta=Z}set(Q,$,Z){return this.radius=Q,this.phi=$,this.theta=Z,this}copy(Q){return this.radius=Q.radius,this.phi=Q.phi,this.theta=Q.theta,this}makeSafe(){return this.phi=V6(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(Q){return this.setFromCartesianCoords(Q.x,Q.y,Q.z)}setFromCartesianCoords(Q,$,Z){if(this.radius=Math.sqrt(Q*Q+$*$+Z*Z),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(Q,Z),this.phi=Math.acos(V6($/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class IU{static{this.prototype.isMatrix2=!0}constructor(Q,$,Z,J){if(this.elements=[1,0,0,1],Q!==void 0)this.set(Q,$,Z,J)}identity(){return this.set(1,0,0,1),this}fromArray(Q,$=0){for(let Z=0;Z<4;Z++)this.elements[Z]=Q[Z+$];return this}set(Q,$,Z,J){let K=this.elements;return K[0]=Q,K[2]=$,K[1]=Z,K[3]=J,this}}class wJ extends h9{constructor(Q,$=null){super();this.object=Q,this.domElement=$,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(Q){if(this.domElement!==null)this.disconnect();this.domElement=Q}disconnect(){}dispose(){}update(){}}function pX(Q,$,Z,J){let K=mH(J);switch(Z){case 1021:return Q*$;case 1028:return Q*$/K.components*K.byteLength;case 1029:return Q*$/K.components*K.byteLength;case 1030:return Q*$*2/K.components*K.byteLength;case 1031:return Q*$*2/K.components*K.byteLength;case 1022:return Q*$*3/K.components*K.byteLength;case 1023:return Q*$*4/K.components*K.byteLength;case 1033:return Q*$*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*8;case 33778:case 33779:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*16;case 35841:case 35843:return Math.max(Q,16)*Math.max($,8)/4;case 35840:case 35842:return Math.max(Q,8)*Math.max($,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*16;case 37808:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*16;case 37809:return Math.floor((Q+4)/5)*Math.floor(($+3)/4)*16;case 37810:return Math.floor((Q+4)/5)*Math.floor(($+4)/5)*16;case 37811:return Math.floor((Q+5)/6)*Math.floor(($+4)/5)*16;case 37812:return Math.floor((Q+5)/6)*Math.floor(($+5)/6)*16;case 37813:return Math.floor((Q+7)/8)*Math.floor(($+4)/5)*16;case 37814:return Math.floor((Q+7)/8)*Math.floor(($+5)/6)*16;case 37815:return Math.floor((Q+7)/8)*Math.floor(($+7)/8)*16;case 37816:return Math.floor((Q+9)/10)*Math.floor(($+4)/5)*16;case 37817:return Math.floor((Q+9)/10)*Math.floor(($+5)/6)*16;case 37818:return Math.floor((Q+9)/10)*Math.floor(($+7)/8)*16;case 37819:return Math.floor((Q+9)/10)*Math.floor(($+9)/10)*16;case 37820:return Math.floor((Q+11)/12)*Math.floor(($+9)/10)*16;case 37821:return Math.floor((Q+11)/12)*Math.floor(($+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(Q/4)*Math.ceil($/4)*16;case 36283:case 36284:return Math.ceil(Q/4)*Math.ceil($/4)*8;case 36285:case 36286:return Math.ceil(Q/4)*Math.ceil($/4)*16}throw new Error(`Unable to determine texture byte length for ${Z} format.`)}function mH(Q){switch(Q){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${Q}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window!=="undefined")if(window.__THREE__)$6("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function nU(){let Q=null,$=!1,Z=null,J=null;function K(X,Y){J=Q.requestAnimationFrame(K),Z(X,Y)}return{start:function(){if($===!0)return;if(Z===null)return;if(Q===null)return;J=Q.requestAnimationFrame(K),$=!0},stop:function(){if(Q!==null)Q.cancelAnimationFrame(J);$=!1},setAnimationLoop:function(X){Z=X},setContext:function(X){Q=X}}}function cH(Q){let $=new WeakMap;function Z(U,q){let{array:N,usage:F}=U,H=N.byteLength,G=Q.createBuffer();Q.bindBuffer(q,G),Q.bufferData(q,N,F),U.onUploadCallback();let V;if(N instanceof Float32Array)V=Q.FLOAT;else if(typeof Float16Array!=="undefined"&&N instanceof Float16Array)V=Q.HALF_FLOAT;else if(N instanceof Uint16Array)V=Q.UNSIGNED_SHORT;else if(N instanceof Int16Array)V=Q.SHORT;else if(N instanceof Uint32Array)V=Q.UNSIGNED_INT;else if(N instanceof Int32Array)V=Q.INT;else if(N instanceof Int8Array)V=Q.BYTE;else if(N instanceof Uint8Array)V=Q.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)V=Q.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:G,type:V,bytesPerElement:N.BYTES_PER_ELEMENT,version:U.version,size:H}}function J(U,q,N){let{array:F,updateRanges:H}=q;if(Q.bindBuffer(N,U),H.length===0)Q.bufferSubData(N,0,F);else{H.sort(K);let G=0;for(let V=1;V<H.length;V++){let k=H[G],z=H[V];if(z.start<=k.start+k.count+1)k.count=Math.max(k.count,z.start+z.count-k.start);else++G,H[G]=z}H.length=G+1;for(let V=0,k=H.length;V<k;V++){let z=H[V];Q.bufferSubData(N,z.start*F.BYTES_PER_ELEMENT,F,z.start,z.count)}q.clearUpdateRanges()}q.onUploadCallback()}function K(U,q){return U.start-q.start}function X(U){if(U.isInterleavedBufferAttribute)U=U.data;return $.get(U)}function Y(U){if(U.isInterleavedBufferAttribute)U=U.data;let q=$.get(U);if(q)Q.deleteBuffer(q.buffer),$.delete(U)}function W(U,q){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let F=$.get(U);if(!F||F.version<U.version)$.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let N=$.get(U);if(N===void 0)$.set(U,Z(U,q));else if(N.version<U.version){if(N.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");J(N.buffer,U,q),N.version=U.version}}return{get:X,remove:Y,update:W}}var sH=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nH=`#ifdef USE_ALPHAHASH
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
#endif`,iH=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oH=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aH=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rH=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tH=`#ifdef USE_AOMAP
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
#endif`,eH=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QG=`#ifdef USE_BATCHING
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
#endif`,$G=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZG=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JG=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KG=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XG=`#ifdef USE_IRIDESCENCE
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
#endif`,YG=`#ifdef USE_BUMPMAP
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
#endif`,WG=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,UG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NG=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,FG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,HG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,GG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,VG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zG=`#define PI 3.141592653589793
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
} // validated`,EG=`vec3 transformedNormal = objectNormal;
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
#endif`,LG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,RG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BG="gl_FragColor = linearToOutputTexel( gl_FragColor );",OG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,MG=`#ifdef USE_ENVMAP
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
#endif`,_G=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,IG=`#ifdef USE_ENVMAP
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
#endif`,PG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CG=`#ifdef USE_ENVMAP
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
#endif`,AG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wG=`#ifdef USE_GRADIENTMAP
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
}`,vG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hG=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xG=`#ifdef USE_ANISOTROPY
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
#endif`,bG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uG=`PhysicalMaterial material;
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
#endif`,lG=`uniform sampler2D dfgLUT;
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
}`,dG=`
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
#endif`,cG=`#if defined( RE_IndirectDiffuse )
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
#endif`,sG=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nG=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tG=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eG=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QV=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$V=`#if defined( USE_POINTS_UV )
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
#endif`,ZV=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JV=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KV=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XV=`#if defined( USE_MORPHCOLORS )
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
#endif`,YV=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WV=`#ifdef USE_MORPHTARGETS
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
#endif`,UV=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qV=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NV=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FV=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HV=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GV=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,VV=`#ifdef USE_NORMALMAP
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
#endif`,zV=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,EV=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LV=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RV=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kV=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DV=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BV=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,OV=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,MV=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_V=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IV=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PV=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CV=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AV=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TV=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SV=`float getShadowMask() {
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
}`,jV=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wV=`#ifdef USE_SKINNING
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
#endif`,vV=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yV=`#ifdef USE_SKINNING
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
#endif`,fV=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hV=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xV=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bV=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gV=`#ifdef USE_TRANSMISSION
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
#endif`,pV=`#ifdef USE_TRANSMISSION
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
#endif`,mV=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uV=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lV=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dV=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cV=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sV=`uniform sampler2D t2D;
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
}`,nV=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iV=`uniform float backgroundBlurriness;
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
}`,oV=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aV=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rV=`#include <common>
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
}`,tV=`#if DEPTH_PACKING == 3200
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
}`,eV=`#define DISTANCE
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
}`,Qz=`#define DISTANCE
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
}`,$z=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zz=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jz=`uniform float scale;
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
}`,Kz=`uniform vec3 diffuse;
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
}`,Xz=`#include <common>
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
}`,Yz=`uniform vec3 diffuse;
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
}`,Wz=`#define LAMBERT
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
}`,Uz=`#define LAMBERT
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
}`,qz=`#define MATCAP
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
}`,Nz=`#define MATCAP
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
}`,Fz=`#define NORMAL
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
}`,Hz=`#define NORMAL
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
}`,Gz=`#define PHONG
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
}`,Vz=`#define PHONG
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
}`,zz=`#define STANDARD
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
}`,Ez=`#define STANDARD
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
}`,Lz=`#define TOON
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
}`,Rz=`#define TOON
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
}`,kz=`uniform float size;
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
}`,Dz=`uniform vec3 diffuse;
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
}`,Bz=`#include <common>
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
}`,Oz=`uniform vec3 color;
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
}`,Mz=`uniform float rotation;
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
}`,_z=`uniform vec3 diffuse;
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
}`,R6={alphahash_fragment:sH,alphahash_pars_fragment:nH,alphamap_fragment:iH,alphamap_pars_fragment:oH,alphatest_fragment:aH,alphatest_pars_fragment:rH,aomap_fragment:tH,aomap_pars_fragment:eH,batching_pars_vertex:QG,batching_vertex:$G,begin_vertex:ZG,beginnormal_vertex:JG,bsdfs:KG,iridescence_fragment:XG,bumpmap_pars_fragment:YG,clipping_planes_fragment:WG,clipping_planes_pars_fragment:UG,clipping_planes_pars_vertex:qG,clipping_planes_vertex:NG,color_fragment:FG,color_pars_fragment:HG,color_pars_vertex:GG,color_vertex:VG,common:zG,defaultnormal_vertex:EG,displacementmap_pars_vertex:LG,displacementmap_vertex:RG,emissivemap_fragment:kG,emissivemap_pars_fragment:DG,colorspace_fragment:BG,colorspace_pars_fragment:OG,envmap_fragment:MG,envmap_common_pars_fragment:_G,envmap_pars_fragment:IG,envmap_pars_vertex:PG,envmap_physical_pars_fragment:xG,envmap_vertex:CG,fog_vertex:AG,fog_pars_vertex:TG,fog_fragment:SG,fog_pars_fragment:jG,gradientmap_pars_fragment:wG,lightmap_pars_fragment:vG,lights_lambert_fragment:yG,lights_lambert_pars_fragment:fG,lights_pars_begin:hG,lights_toon_fragment:bG,lights_toon_pars_fragment:gG,lights_phong_fragment:pG,lights_phong_pars_fragment:mG,lights_physical_fragment:uG,lights_physical_pars_fragment:lG,lights_fragment_begin:dG,lights_fragment_maps:cG,lights_fragment_end:sG,lightprobes_pars_fragment:nG,logdepthbuf_fragment:iG,logdepthbuf_pars_fragment:oG,logdepthbuf_pars_vertex:aG,logdepthbuf_vertex:rG,map_fragment:tG,map_pars_fragment:eG,map_particle_fragment:QV,map_particle_pars_fragment:$V,metalnessmap_fragment:ZV,metalnessmap_pars_fragment:JV,morphinstance_vertex:KV,morphcolor_vertex:XV,morphnormal_vertex:YV,morphtarget_pars_vertex:WV,morphtarget_vertex:UV,normal_fragment_begin:qV,normal_fragment_maps:NV,normal_pars_fragment:FV,normal_pars_vertex:HV,normal_vertex:GV,normalmap_pars_fragment:VV,clearcoat_normal_fragment_begin:zV,clearcoat_normal_fragment_maps:EV,clearcoat_pars_fragment:LV,iridescence_pars_fragment:RV,opaque_fragment:kV,packing:DV,premultiplied_alpha_fragment:BV,project_vertex:OV,dithering_fragment:MV,dithering_pars_fragment:_V,roughnessmap_fragment:IV,roughnessmap_pars_fragment:PV,shadowmap_pars_fragment:CV,shadowmap_pars_vertex:AV,shadowmap_vertex:TV,shadowmask_pars_fragment:SV,skinbase_vertex:jV,skinning_pars_vertex:wV,skinning_vertex:vV,skinnormal_vertex:yV,specularmap_fragment:fV,specularmap_pars_fragment:hV,tonemapping_fragment:xV,tonemapping_pars_fragment:bV,transmission_fragment:gV,transmission_pars_fragment:pV,uv_pars_fragment:mV,uv_pars_vertex:uV,uv_vertex:lV,worldpos_vertex:dV,background_vert:cV,background_frag:sV,backgroundCube_vert:nV,backgroundCube_frag:iV,cube_vert:oV,cube_frag:aV,depth_vert:rV,depth_frag:tV,distance_vert:eV,distance_frag:Qz,equirect_vert:$z,equirect_frag:Zz,linedashed_vert:Jz,linedashed_frag:Kz,meshbasic_vert:Xz,meshbasic_frag:Yz,meshlambert_vert:Wz,meshlambert_frag:Uz,meshmatcap_vert:qz,meshmatcap_frag:Nz,meshnormal_vert:Fz,meshnormal_frag:Hz,meshphong_vert:Gz,meshphong_frag:Vz,meshphysical_vert:zz,meshphysical_frag:Ez,meshtoon_vert:Lz,meshtoon_frag:Rz,points_vert:kz,points_frag:Dz,shadow_vert:Bz,shadow_frag:Oz,sprite_vert:Mz,sprite_frag:_z};class hJ extends H9{constructor(Q=1,$={}){super(Q,Q,$);this.isWebGLCubeRenderTarget=!0;let Z={width:Q,height:Q,depth:1},J=[Z,Z,Z,Z,Z,Z];this.texture=new LJ(J),this._setTextureOptions($),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(Q,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},J=new J6(5,5,5),K=new W7({name:"CubemapFromEquirect",uniforms:e7(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:S8,blending:d7});K.uniforms.tEquirect.value=$;let X=new N0(J,K),Y=$.minFilter;if($.minFilter===xQ)$.minFilter=U9;return new i$(1,10,this).update(Q,X),$.minFilter=Y,X.geometry.dispose(),X.material.dispose(),this}clear(Q,$=!0,Z=!0,J=!0){let K=Q.getRenderTarget();for(let X=0;X<6;X++)Q.setRenderTarget(this,X),Q.clear($,Z,J);Q.setRenderTarget(K)}}class dX{constructor(Q,$){this._renderer=Q,this._name=$,this._cubeCamera=new i$(1,10,null),this._boxMesh=new N0(new J6(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(Q,$){let Z;if(Q.mapping===c7||Q.mapping===L7){if(this._cubemapMaterial===null)this._cubemapMaterial=CU(this._name);Z=this._cubemapMaterial,Z.uniforms.flipEnvMap.value=Q.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=PU(this._name);Z=this._equirectMaterial}return Z.uniforms.envMap.value=Q,this.render($,0,Z),$}render(Q,$,Z){let J=this._boxMesh,K=this._cubeCamera;J.material=Z,K.renderTarget=Q,K.activeMipmapLevel=$;let X=Q.width>>$;Q.viewport.set(0,0,X,X),K.update(this._renderer,J),Q.viewport.set(0,0,Q.width,Q.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=CU(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=PU(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(Q){this._boxMesh.material=Q,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function fJ(Q,$,Z){return new hJ(Q,{minFilter:xQ,generateMipmaps:$,type:f9,colorSpace:JX,depthBuffer:Z})}function uQ(Q,$,Z){return new W7({name:Q,uniforms:$,vertexShader:R6.cube_vert,fragmentShader:Z,side:S8,blending:d7,depthTest:!1,depthWrite:!1})}function PU(Q){return uQ(Q+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function CU(Q){return uQ(Q+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Iz=256,AU=256,Pz=512;class iU{constructor(Q){this._cubeMapGenerator=new dX(Q,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(Q,$,Z=null){let J=$*9-1,K=(J<0?Math.max(J+1,0):Math.pow(2,J))/64,X=Math.min(Math.max(f$(6/K),16),Iz),Y=Math.min(2*X,AU),W=2/Y,U=2/X,q=Math.max(Math.sqrt(Math.max(K*K-U*U/3-W*W/6,0)),0.25*U);if(Z!==null&&Z.width!==X)Z.dispose(),Z=null;if(Z===null)Z=fJ(X,!1,!1),Z.texture.minFilter=U9;let N=this._getSourceTarget(Q);if(this._blurMaterial===null)this._blurMaterial=Cz();let F=this._blurMaterial.uniforms;return F.envMap.value=N.texture,F.falloff.value=-0.5/(q*q),F.level.value=Math.log2(N.width/Y),F.sourceSize.value=Y,F.radius.value=X>16?Math.ceil(4*q/W):0,this._cubeMapGenerator.render(Z,0,this._blurMaterial),Z}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(Q){let $=Q.image,J=Q.mapping===c7||Q.mapping===L7?$[0].width||$[0].image.width:$.width/8,K=Math.min(Math.max(f$(J),AU),Pz);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=fJ(K,!0,!1);return this._cubeMapGenerator.fromTexture(Q,this._sourceTarget),this._sourceTarget}}function Cz(){return uQ("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var C0={common:{diffuse:{value:new U6(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q6},alphaMap:{value:null},alphaMapTransform:{value:new q6},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q6}},envmap:{envMap:{value:null},envMapRotation:{value:new q6},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q6}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q6}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q6},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q6},normalScale:{value:new e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q6},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q6}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q6}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q6}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new U6(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U6(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q6},alphaTest:{value:0},uvTransform:{value:new q6}},sprite:{diffuse:{value:new U6(16777215)},opacity:{value:1},center:{value:new e(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q6},alphaMap:{value:null},alphaMapTransform:{value:new q6},alphaTest:{value:0}}},g9={basic:{uniforms:j8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.fog]),vertexShader:R6.meshbasic_vert,fragmentShader:R6.meshbasic_frag},lambert:{uniforms:j8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new U6(0)},envMapIntensity:{value:1}}]),vertexShader:R6.meshlambert_vert,fragmentShader:R6.meshlambert_frag},phong:{uniforms:j8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new U6(0)},specular:{value:new U6(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:R6.meshphong_vert,fragmentShader:R6.meshphong_frag},standard:{uniforms:j8([C0.common,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.roughnessmap,C0.metalnessmap,C0.fog,C0.lights,{emissive:{value:new U6(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:R6.meshphysical_vert,fragmentShader:R6.meshphysical_frag},toon:{uniforms:j8([C0.common,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.gradientmap,C0.fog,C0.lights,{emissive:{value:new U6(0)}}]),vertexShader:R6.meshtoon_vert,fragmentShader:R6.meshtoon_frag},matcap:{uniforms:j8([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,{matcap:{value:null}}]),vertexShader:R6.meshmatcap_vert,fragmentShader:R6.meshmatcap_frag},points:{uniforms:j8([C0.points,C0.fog]),vertexShader:R6.points_vert,fragmentShader:R6.points_frag},dashed:{uniforms:j8([C0.common,C0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:R6.linedashed_vert,fragmentShader:R6.linedashed_frag},depth:{uniforms:j8([C0.common,C0.displacementmap]),vertexShader:R6.depth_vert,fragmentShader:R6.depth_frag},normal:{uniforms:j8([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,{opacity:{value:1}}]),vertexShader:R6.meshnormal_vert,fragmentShader:R6.meshnormal_frag},sprite:{uniforms:j8([C0.sprite,C0.fog]),vertexShader:R6.sprite_vert,fragmentShader:R6.sprite_frag},background:{uniforms:{uvTransform:{value:new q6},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:R6.background_vert,fragmentShader:R6.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q6}},vertexShader:R6.backgroundCube_vert,fragmentShader:R6.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:R6.cube_vert,fragmentShader:R6.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:R6.equirect_vert,fragmentShader:R6.equirect_frag},distance:{uniforms:j8([C0.common,C0.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:R6.distance_vert,fragmentShader:R6.distance_frag},shadow:{uniforms:j8([C0.lights,C0.fog,{color:{value:new U6(0)},opacity:{value:1}}]),vertexShader:R6.shadow_vert,fragmentShader:R6.shadow_frag}};g9.physical={uniforms:j8([g9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q6},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q6},clearcoatNormalScale:{value:new e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q6},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q6},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q6},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q6},sheen:{value:0},sheenColor:{value:new U6(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q6},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q6},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q6},transmissionSamplerSize:{value:new e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q6},attenuationDistance:{value:0},attenuationColor:{value:new U6(0)},specularColor:{value:new U6(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q6},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q6},anisotropyVector:{value:new e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q6}}]),vertexShader:R6.meshphysical_vert,fragmentShader:R6.meshphysical_frag};var vJ={r:0,b:0,g:0},Az=new S6,oU=new q6;oU.set(-1,0,0,0,1,0,0,0,1);function Tz(Q,$,Z,J,K,X){let Y=new U6(0),W=K===!0?0:1,U,q,N=null,F=0,H=null,G=new WeakMap,V=null;function k(A){let C=A.isScene===!0?A.background:null;if(C&&C.isTexture){let L=C.mapping;if((L===c7||L===L7||L===j$||L===w$)&&A.backgroundBlurriness>0&&C.isPMREMTexture===!1)C=z(A);else C=$.get(C)}return C}function z(A){let C=A.background,L=G.get(A);if(L===void 0)L={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){L.texture.removeEventListener("dispose",L.onTextureDispose),L.texture=null,L.renderTarget.dispose(),L.renderTarget=null}},G.set(A,L);let M=A.backgroundBlurriness;if(L.texture!==C||L.version!==C.pmremVersion||L.blurriness!==M){let j=C.image;if(!(j&&(C.isCubeTexture===!0?j.length===6&&j.includes(void 0)===!1:j.height>0)))return null;if(V===null)V=new iU(Q);if(L.renderTarget=V.fromTexture(C,M,L.renderTarget),L.texture!==C){if(L.texture!==null)L.texture.removeEventListener("dispose",L.onTextureDispose);C.addEventListener("dispose",L.onTextureDispose),L.texture=C}L.version=C.pmremVersion,L.blurriness=M}return L.renderTarget.texture}function E(A){let C=!1,L=k(A);if(L===null)I(Y,W);else if(L&&L.isColor)I(L,1),C=!0;let M=Q.xr.getEnvironmentBlendMode();if(M==="additive")Z.buffers.color.setClear(0,0,0,1,X);else if(M==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,X);if(Q.autoClear||C)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Q.clear(Q.autoClearColor,Q.autoClearDepth,Q.autoClearStencil)}function _(A,C){let L=k(C);if(L&&L.isCubeTexture){if(q===void 0)q=new N0(new J6(1,1,1),new W7({name:"BackgroundCubeMaterial",uniforms:e7(g9.backgroundCube.uniforms),vertexShader:g9.backgroundCube.vertexShader,fragmentShader:g9.backgroundCube.fragmentShader,side:S8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(M,j,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),J.update(q);if(q.material.uniforms.envMap.value=L,q.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(Az.makeRotationFromEuler(C.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1)q.material.uniforms.backgroundRotation.value.premultiply(oU);if(q.material.toneMapped=I6.getTransfer(L.colorSpace)!==u6,N!==L||F!==L.version||H!==Q.toneMapping)q.material.needsUpdate=!0,N=L,F=L.version,H=Q.toneMapping;q.layers.enableAll(),A.unshift(q,q.geometry,q.material,0,0,null)}else if(L&&L.isTexture){if(U===void 0)U=new N0(new P9(2,2),new W7({name:"BackgroundMaterial",uniforms:e7(g9.background.uniforms),vertexShader:g9.background.vertexShader,fragmentShader:g9.background.fragmentShader,side:fQ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),J.update(U);if(U.material.uniforms.t2D.value=L,U.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,U.material.toneMapped=I6.getTransfer(L.colorSpace)!==u6,L.matrixAutoUpdate===!0)L.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(L.matrix),N!==L||F!==L.version||H!==Q.toneMapping)U.material.needsUpdate=!0,N=L,F=L.version,H=Q.toneMapping;U.layers.enableAll(),A.unshift(U,U.geometry,U.material,0,0,null)}}function I(A,C){A.getRGB(vJ,MX(Q)),Z.buffers.color.setClear(vJ.r,vJ.g,vJ.b,C,X)}function P(){if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(G=new WeakMap,V!==null)V.dispose(),V=null}return{getClearColor:function(){return Y},setClearColor:function(A,C=1){Y.set(A),W=C,I(Y,W)},getClearAlpha:function(){return W},setClearAlpha:function(A){W=A,I(Y,W)},render:E,addToRenderList:_,dispose:P}}function Sz(Q,$){let Z=Q.getParameter(Q.MAX_VERTEX_ATTRIBS),J={},K=H(null),X=K,Y=!1;function W(B,w,v,y,p){let m=!1,f=F(B,y,v,w);if(X!==f)X=f,q(X.object);if(m=G(B,y,v,p),m)V(B,y,v,p);if(p!==null)$.update(p,Q.ELEMENT_ARRAY_BUFFER);if(m||Y){if(Y=!1,P(B,w,v,y),p!==null)Q.bindBuffer(Q.ELEMENT_ARRAY_BUFFER,$.get(p).buffer)}}function U(){return Q.createVertexArray()}function q(B){return Q.bindVertexArray(B)}function N(B){return Q.deleteVertexArray(B)}function F(B,w,v,y){let p=y.wireframe===!0,m=J[w.id];if(m===void 0)m={},J[w.id]=m;let f=B.isInstancedMesh===!0?B.id:0,o=m[f];if(o===void 0)o={},m[f]=o;let u=o[v.id];if(u===void 0)u={},o[v.id]=u;let n=u[p];if(n===void 0)n=H(U()),u[p]=n;return n}function H(B){let w=[],v=[],y=[];for(let p=0;p<Z;p++)w[p]=0,v[p]=0,y[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:v,attributeDivisors:y,object:B,attributes:{},index:null}}function G(B,w,v,y){let p=X.attributes,m=w.attributes,f=0,o=v.getAttributes();for(let u in o)if(o[u].location>=0){let G0=p[u],F0=m[u];if(F0===void 0){if(u==="instanceMatrix"&&B.instanceMatrix)F0=B.instanceMatrix;if(u==="instanceColor"&&B.instanceColor)F0=B.instanceColor}if(G0===void 0)return!0;if(G0.attribute!==F0)return!0;if(F0&&G0.data!==F0.data)return!0;f++}if(X.attributesNum!==f)return!0;if(X.index!==y)return!0;return!1}function V(B,w,v,y){let p={},m=w.attributes,f=0,o=v.getAttributes();for(let u in o)if(o[u].location>=0){let G0=m[u];if(G0===void 0){if(u==="instanceMatrix"&&B.instanceMatrix)G0=B.instanceMatrix;if(u==="instanceColor"&&B.instanceColor)G0=B.instanceColor}let F0={};if(F0.attribute=G0,G0&&G0.data)F0.data=G0.data;p[u]=F0,f++}X.attributes=p,X.attributesNum=f,X.index=y}function k(){let B=X.newAttributes;for(let w=0,v=B.length;w<v;w++)B[w]=0}function z(B){E(B,0)}function E(B,w){let{newAttributes:v,enabledAttributes:y,attributeDivisors:p}=X;if(v[B]=1,y[B]===0)Q.enableVertexAttribArray(B),y[B]=1;if(p[B]!==w)Q.vertexAttribDivisor(B,w),p[B]=w}function _(){let{newAttributes:B,enabledAttributes:w}=X;for(let v=0,y=w.length;v<y;v++)if(w[v]!==B[v])Q.disableVertexAttribArray(v),w[v]=0}function I(B,w,v,y,p,m,f){if(f===!0)Q.vertexAttribIPointer(B,w,v,p,m);else Q.vertexAttribPointer(B,w,v,y,p,m)}function P(B,w,v,y){k();let p=y.attributes,m=v.getAttributes(),f=w.defaultAttributeValues;for(let o in m){let u=m[o];if(u.location>=0){let n=p[o];if(n===void 0){if(o==="instanceMatrix"&&B.instanceMatrix)n=B.instanceMatrix;if(o==="instanceColor"&&B.instanceColor)n=B.instanceColor}if(n!==void 0){let{normalized:G0,itemSize:F0}=n,a=$.get(n);if(a===void 0)continue;let{buffer:K0,type:T0,bytesPerElement:g0}=a,n0=T0===Q.INT||T0===Q.UNSIGNED_INT||n.gpuType===D5;if(n.isInterleavedBufferAttribute){let w0=n.data,T6=w0.isInterleavedBuffer===!0?w0.stride:w0.itemSize,L6=n.offset;if(w0.isInstancedInterleavedBuffer||w0.isInstancedBufferAttribute){for(let Q6=0;Q6<u.locationSize;Q6++)E(u.location+Q6,w0.meshPerAttribute);if(B.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=w0.meshPerAttribute*w0.count}else for(let Q6=0;Q6<u.locationSize;Q6++)z(u.location+Q6);Q.bindBuffer(Q.ARRAY_BUFFER,K0);for(let Q6=0;Q6<u.locationSize;Q6++)I(u.location+Q6,F0/u.locationSize,T0,G0,T6*g0,(L6+F0/u.locationSize*Q6)*g0,n0)}else{if(n.isInstancedBufferAttribute){for(let w0=0;w0<u.locationSize;w0++)E(u.location+w0,n.meshPerAttribute);if(B.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=n.meshPerAttribute*n.count}else for(let w0=0;w0<u.locationSize;w0++)z(u.location+w0);Q.bindBuffer(Q.ARRAY_BUFFER,K0);for(let w0=0;w0<u.locationSize;w0++)I(u.location+w0,F0/u.locationSize,T0,G0,F0*g0,F0/u.locationSize*w0*g0,n0)}}else if(f!==void 0){let G0=f[o];if(G0!==void 0)switch(G0.length){case 2:Q.vertexAttrib2fv(u.location,G0);break;case 3:Q.vertexAttrib3fv(u.location,G0);break;case 4:Q.vertexAttrib4fv(u.location,G0);break;default:Q.vertexAttrib1fv(u.location,G0)}}}}_()}function A(){j();for(let B in J){let w=J[B];for(let v in w){let y=w[v];for(let p in y){let m=y[p];for(let f in m)N(m[f].object),delete m[f];delete y[p]}}delete J[B]}}function C(B){if(J[B.id]===void 0)return;let w=J[B.id];for(let v in w){let y=w[v];for(let p in y){let m=y[p];for(let f in m)N(m[f].object),delete m[f];delete y[p]}}delete J[B.id]}function L(B){for(let w in J){let v=J[w];for(let y in v){let p=v[y];if(p[B.id]===void 0)continue;let m=p[B.id];for(let f in m)N(m[f].object),delete m[f];delete p[B.id]}}}function M(B){for(let w in J){let v=J[w],y=B.isInstancedMesh===!0?B.id:0,p=v[y];if(p===void 0)continue;for(let m in p){let f=p[m];for(let o in f)N(f[o].object),delete f[o];delete p[m]}if(delete v[y],Object.keys(v).length===0)delete J[w]}}function j(){if(x(),Y=!0,X===K)return;X=K,q(X.object)}function x(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:W,reset:j,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:L,initAttributes:k,enableAttribute:z,disableUnusedAttributes:_}}function jz(Q,$,Z){let J;function K(U){J=U}function X(U,q){Q.drawArrays(J,U,q),Z.update(q,J,1)}function Y(U,q,N){if(N===0)return;Q.drawArraysInstanced(J,U,q,N),Z.update(q,J,N)}function W(U,q,N){if(N===0)return;$.get("WEBGL_multi_draw").multiDrawArraysWEBGL(J,U,0,q,0,N);let H=0;for(let G=0;G<N;G++)H+=q[G];Z.update(H,J,1)}this.setMode=K,this.render=X,this.renderInstances=Y,this.renderMultiDraw=W}function wz(Q,$,Z,J){let K;function X(){if(K!==void 0)return K;if($.has("EXT_texture_filter_anisotropic")===!0){let L=$.get("EXT_texture_filter_anisotropic");K=Q.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function Y(L){if(L!==J7&&J.convert(L)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(L){let M=L===f9&&($.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float"));if(L!==_9&&L!==q9&&!M&&J.convert(L)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(L){if(L==="highp"){if(Q.getShaderPrecisionFormat(Q.VERTEX_SHADER,Q.HIGH_FLOAT).precision>0&&Q.getShaderPrecisionFormat(Q.FRAGMENT_SHADER,Q.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(Q.getShaderPrecisionFormat(Q.VERTEX_SHADER,Q.MEDIUM_FLOAT).precision>0&&Q.getShaderPrecisionFormat(Q.FRAGMENT_SHADER,Q.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=Z.precision!==void 0?Z.precision:"highp",N=U(q);if(N!==q)$6("WebGLRenderer:",q,"not supported, using",N,"instead."),q=N;let F=Z.reversedDepthBuffer===!0&&$.has("EXT_clip_control"),H=Z.logarithmicDepthBuffer===!0&&F===!1;if(Z.reversedDepthBuffer===!0&&F===!1)$6("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Z.logarithmicDepthBuffer===!0&&F===!0)$6("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let G=Q.getParameter(Q.MAX_TEXTURE_IMAGE_UNITS),V=Q.getParameter(Q.MAX_VERTEX_TEXTURE_IMAGE_UNITS),k=Q.getParameter(Q.MAX_TEXTURE_SIZE),z=Q.getParameter(Q.MAX_CUBE_MAP_TEXTURE_SIZE),E=Q.getParameter(Q.MAX_VERTEX_ATTRIBS),_=Q.getParameter(Q.MAX_VERTEX_UNIFORM_VECTORS),I=Q.getParameter(Q.MAX_VARYING_VECTORS),P=Q.getParameter(Q.MAX_FRAGMENT_UNIFORM_VECTORS),A=Q.getParameter(Q.MAX_SAMPLES),C=Q.getParameter(Q.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:X,getMaxPrecision:U,textureFormatReadable:Y,textureTypeReadable:W,precision:q,logarithmicDepthBuffer:H,reversedDepthBuffer:F,maxTextures:G,maxVertexTextures:V,maxTextureSize:k,maxCubemapSize:z,maxAttributes:E,maxVertexUniforms:_,maxVaryings:I,maxFragmentUniforms:P,maxSamples:A,samples:C}}function vz(Q){let $=this,Z=null,J=0,K=!1,X=!1,Y=new W9,W=new q6,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(F,H){let G=F.length!==0||H||J!==0||K;return K=H,J=F.length,G},this.beginShadows=function(){X=!0,N(null)},this.endShadows=function(){X=!1},this.setGlobalState=function(F,H){Z=N(F,H,0)},this.setState=function(F,H,G){let{clippingPlanes:V,clipIntersection:k,clipShadows:z}=F,E=Q.get(F);if(!K||V===null||V.length===0||X&&!z)if(X)N(null);else q();else{let _=X?0:J,I=_*4,P=E.clippingState||null;U.value=P,P=N(V,H,I,G);for(let A=0;A!==I;++A)P[A]=Z[A];E.clippingState=P,this.numIntersection=k?this.numPlanes:0,this.numPlanes+=_}};function q(){if(U.value!==Z)U.value=Z,U.needsUpdate=J>0;$.numPlanes=J,$.numIntersection=0}function N(F,H,G,V){let k=F!==null?F.length:0,z=null;if(k!==0){if(z=U.value,V!==!0||z===null){let E=G+k*4,_=H.matrixWorldInverse;if(W.getNormalMatrix(_),z===null||z.length<E)z=new Float32Array(E);for(let I=0,P=G;I!==k;++I,P+=4)Y.copy(F[I]).applyMatrix4(_,W),Y.normal.toArray(z,P),z[P+3]=Y.constant}U.value=z,U.needsUpdate=!0}return $.numPlanes=k,$.numIntersection=0,z}}var TU=256,yz=3,fz=20,aU=256,rU=16,hz=3,xz=new T,bz=new U6;class mQ{constructor(Q){this._renderer=Q,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dX(Q,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(Q,$=0,Z=0.1,J=100,K={}){let{size:X=256,position:Y=xz}=K,W=this._renderer;this._setSize(X);let U=this._allocateTarget(),q=this._getSourceTarget(!0);if($>0)q.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:F,autoClearDepth:H,autoClearStencil:G}=W,V=Q.background;if(W.autoClear=!0,W.autoClearColor=!0,W.autoClearDepth=!0,W.autoClearStencil=!0,V===null)Q.background=W.getClearColor(bz);let k=new i$(Z,J,q);if(k.position.copy(Y),k.update(W,Q),W.autoClear=N,W.autoClearColor=F,W.autoClearDepth=H,W.autoClearStencil=G,Q.background=V,$>0)q.texture.mipmapsAutoUpdate=!0,this._blur(U,$);return this._applyPMREM(U),U}fromEquirectangular(Q,$=null){return this._fromTexture(Q,$)}fromCubemap(Q,$=null){return this._fromTexture(Q,$)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(Q,$){return $>0?1-Math.sqrt(1-Q/$):0}_setSize(Q){this._cubeSize=Math.max(TU,f$(Q))}_fromTexture(Q,$){if(Q.mapping===c7||Q.mapping===L7)this._setSize(Q.image.length===0?TU:Q.image[0].width||Q.image[0].image.width);else this._setSize(Q.image.width/4);let Z=$||this._allocateTarget();return this._cubeMapGenerator.fromTexture(Q,this._getSourceTarget()),this._applyPMREM(Z),Z}_allocateTarget(){let Q=this._cubeSize,$=fJ(Q,!1,!1),Z=Math.log2(Q)-yz;for(let J=0;J<=Z;J++)$.texture.mipmaps.push({width:Q>>J,height:Q>>J});return $.texture.name="PMREM",$.texture.isPMREMTexture=!0,$}_getSourceTarget(Q=!1){let $=this._cubeSize,Z=this._sourceTarget;if(Z===null||Z.width!==$||Q&&Z.depthBuffer===!1){if(Z!==null)Z.dispose();this._sourceTarget=fJ($,!0,Q)}return this._sourceTarget}_applyPMREM(Q){if(this._ggxMaterial===null)this._ggxMaterial=gz(),this._integrationMaterial=pz();let $=this._cubeSize,Z=Q.texture.mipmaps.length-1,J=this._ggxMaterial.uniforms;J.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2($/rU);for(let X=0;X<=Z;X++){let Y=mQ.lodToRoughness(X,Z);if(X>Z-hz)K.roughness.value=Y,this._cubeMapGenerator.render(Q,X,this._integrationMaterial);else{let W=Y>0?Math.log2($)+0.5*Math.log2(6/(aU*Math.pow(Y,4)))+0.5:0;J.roughness.value=Y,J.lodBias.value=W,this._cubeMapGenerator.render(Q,X,this._ggxMaterial)}}}_blur(Q,$){if(this._blurMaterial===null)this._blurMaterial=mz();let Z=this._blurMaterial,J=Z.uniforms,K=this._sourceTarget;J.sigma.value=Math.min($,Math.PI)/Math.SQRT2,J.envMap.value=K.texture,this._cubeMapGenerator.render(Q,0,Z),J.envMap.value=Q.texture,this._cubeMapGenerator.render(K,0,Z)}}function gz(){return uQ("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${aU}u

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
	`)}function pz(){return uQ("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rU}},`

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
	`)}function mz(){return uQ("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fz}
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
	`)}function uz(Q){let $=new WeakMap,Z=new WeakMap,J=null;function K(H,G=!1){if(H===null||H===void 0)return null;if(G)return Y(H);return X(H)}function X(H){if(H&&H.isTexture){let G=H.mapping;if(G===j$||G===w$)if($.has(H)){let V=$.get(H).texture;return W(V,H.mapping)}else{let V=H.image;if(V&&V.height>0){let k=new hJ(V.height);return k.fromEquirectangularTexture(Q,H),$.set(H,k),H.addEventListener("dispose",q),W(k.texture,H.mapping)}else return null}}return H}function Y(H){if(H&&H.isTexture&&H.isPMREMTexture!==!0){let G=H.mapping,V=G===j$||G===w$,k=G===c7||G===L7;if(V||k){let z=Z.get(H),E=z!==void 0?z.texture.pmremVersion:0;if(H.isRenderTargetTexture&&H.pmremVersion!==E){if(J===null)J=new mQ(Q);return z=V?J.fromEquirectangular(H,z):J.fromCubemap(H,z),z.texture.pmremVersion=H.pmremVersion,Z.set(H,z),z.texture}else if(z!==void 0)return z.texture;else{let _=H.image;if(V&&_&&_.height>0||k&&_&&U(_)){if(J===null)J=new mQ(Q);return z=V?J.fromEquirectangular(H):J.fromCubemap(H),z.texture.pmremVersion=H.pmremVersion,Z.set(H,z),H.addEventListener("dispose",N),z.texture}else return null}}}return H}function W(H,G){if(G===j$)H.mapping=c7;else if(G===w$)H.mapping=L7;return H}function U(H){let G=0,V=6;for(let k=0;k<V;k++)if(H[k]!==void 0)G++;return G===V}function q(H){let G=H.target;G.removeEventListener("dispose",q);let V=$.get(G);if(V!==void 0)$.delete(G),V.dispose()}function N(H){let G=H.target;G.removeEventListener("dispose",N);let V=Z.get(G);if(V!==void 0)Z.delete(G),V.dispose()}function F(){if($=new WeakMap,Z=new WeakMap,J!==null)J.dispose(),J=null}return{get:K,dispose:F}}function lz(Q){let $={};function Z(J){if($[J]!==void 0)return $[J];let K=Q.getExtension(J);return $[J]=K,K}return{has:function(J){return Z(J)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(J){let K=Z(J);if(K===null)v9("WebGLRenderer: "+J+" extension not supported.");return K}}}function dz(Q,$,Z,J){let K={},X=new WeakMap,Y=new FinalizationRegistry((V)=>delete K[V]);function W(V){U(V.target)}function U(V){if(V.index!==null)$.remove(V.index);for(let z in V.attributes)$.remove(V.attributes[z]);V.removeEventListener("dispose",W),delete K[V.id],Y.unregister(V);let k=X.get(V);if(k)$.remove(k),X.delete(V);if(J.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Z.memory.geometries--}function q(V,k){if(K[k.id]!==void 0)return k;return k.addEventListener("dispose",W),K[k.id]=new WeakRef(k),Y.register(k,k.id,k),Z.memory.geometries++,k}function N(V){let k=V.attributes;for(let z in k)$.update(k[z],Q.ARRAY_BUFFER)}function F(V){let k=V.index,z=V.attributes.position,E=0;if(z===void 0)return;let _=k!==null?k.count:z.count-1,P=new(z.count>=65535?p$:g$)(Math.ceil(_/3)*6,1),A=P.array;if(k!==null){let L=k.array;E=k.version;for(let M=0,j=0;M<_;M+=3){let x=L[M+0],B=L[M+1],w=L[M+2];A[j++]=x,A[j++]=B,A[j++]=B,A[j++]=w,A[j++]=w,A[j++]=x}}else{E=z.version;for(let L=0,M=0;L<_;L+=3){let j=L+0,x=L+1,B=L+2;A[M++]=j,A[M++]=x,A[M++]=x,A[M++]=B,A[M++]=B,A[M++]=j}}P.version=E;let C=X.get(V);if(C)$.remove(C);X.set(V,P)}function H(V){let k=X.get(V);if(k){let z=V.index;if(z!==null){if(k.version<z.version)F(V)}}else F(V);return X.get(V)}function G(){for(let V in K){let k=K[V].deref();if(k!==void 0)U(k)}}return{get:q,update:N,getWireframeAttribute:H,dispose:G}}function cz(Q,$,Z){let J;function K(F){J=F}let X,Y;function W(F){X=F.type,Y=F.bytesPerElement}function U(F,H){Q.drawElements(J,H,X,F*Y),Z.update(H,J,1)}function q(F,H,G){if(G===0)return;Q.drawElementsInstanced(J,H,X,F*Y,G),Z.update(H,J,G)}function N(F,H,G){if(G===0)return;$.get("WEBGL_multi_draw").multiDrawElementsWEBGL(J,H,0,X,F,0,G);let k=0;for(let z=0;z<G;z++)k+=H[z];Z.update(k,J,1)}this.setMode=K,this.setIndex=W,this.render=U,this.renderInstances=q,this.renderMultiDraw=N}function sz(Q){let $={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function J(X,Y,W){switch(Z.calls++,Y){case Q.TRIANGLES:Z.triangles+=W*(X/3);break;case Q.LINES:Z.lines+=W*(X/2);break;case Q.LINE_STRIP:Z.lines+=W*(X-1);break;case Q.LINE_LOOP:Z.lines+=W*X;break;case Q.POINTS:Z.points+=W*X;break;default:t0("WebGLInfo: Unknown draw mode:",Y);break}}function K(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:$,render:Z,programs:null,autoReset:!0,reset:K,update:J}}function nz(Q,$,Z){let J=new WeakMap,K=new d6;function X(Y,W,U){let q=Y.morphTargetInfluences,N=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,F=N!==void 0?N.length:0,H=J.get(W);if(H===void 0||H.count!==F){let j=function(){L.dispose(),J.delete(W),W.removeEventListener("dispose",j)};if(H!==void 0)H.texture.dispose();let G=W.morphAttributes.position!==void 0,V=W.morphAttributes.normal!==void 0,k=W.morphAttributes.color!==void 0,z=W.morphAttributes.position||[],E=W.morphAttributes.normal||[],_=W.morphAttributes.color||[],I=0;if(G===!0)I=1;if(V===!0)I=2;if(k===!0)I=3;let P=W.attributes.position.count*I,A=1;if(P>$.maxTextureSize)A=Math.ceil(P/$.maxTextureSize),P=$.maxTextureSize;let C=new Float32Array(P*A*4*F),L=new NJ(C,P,A,F);L.type=q9,L.needsUpdate=!0;let M=I*4;for(let x=0;x<F;x++){let B=z[x],w=E[x],v=_[x],y=P*A*4*x;for(let p=0;p<B.count;p++){let m=p*M;if(G===!0)K.fromBufferAttribute(B,p),C[y+m+0]=K.x,C[y+m+1]=K.y,C[y+m+2]=K.z,C[y+m+3]=0;if(V===!0)K.fromBufferAttribute(w,p),C[y+m+4]=K.x,C[y+m+5]=K.y,C[y+m+6]=K.z,C[y+m+7]=0;if(k===!0)K.fromBufferAttribute(v,p),C[y+m+8]=K.x,C[y+m+9]=K.y,C[y+m+10]=K.z,C[y+m+11]=v.itemSize===4?K.w:1}}H={count:F,texture:L,size:new e(P,A)},J.set(W,H),W.addEventListener("dispose",j)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)U.getUniforms().setValue(Q,"morphTexture",Y.morphTexture,Z);else{let G=0;for(let k=0;k<q.length;k++)G+=q[k];let V=W.morphTargetsRelative?1:1-G;U.getUniforms().setValue(Q,"morphTargetBaseInfluence",V),U.getUniforms().setValue(Q,"morphTargetInfluences",q)}U.getUniforms().setValue(Q,"morphTargetsTexture",H.texture,Z),U.getUniforms().setValue(Q,"morphTargetsTextureSize",H.size)}return{update:X}}function iz(Q,$,Z,J,K){let X=new WeakMap;function Y(q){let N=K.render.frame,F=q.geometry,H=$.get(q,F);if(X.get(H)!==N)$.update(H),X.set(H,N);if(q.isInstancedMesh){if(q.hasEventListener("dispose",U)===!1)q.addEventListener("dispose",U);if(X.get(q)!==N){if(Z.update(q.instanceMatrix,Q.ARRAY_BUFFER),q.instanceColor!==null)Z.update(q.instanceColor,Q.ARRAY_BUFFER);X.set(q,N)}}if(q.isSkinnedMesh){let G=q.skeleton;if(X.get(G)!==N)G.update(),X.set(G,N)}return H}function W(){X=new WeakMap}function U(q){let N=q.target;if(N.removeEventListener("dispose",U),J.releaseStatesOfObject(N),Z.remove(N.instanceMatrix),N.instanceColor!==null)Z.remove(N.instanceColor)}return{update:Y,dispose:W}}var oz={[G5]:"LINEAR_TONE_MAPPING",[V5]:"REINHARD_TONE_MAPPING",[z5]:"CINEON_TONE_MAPPING",[S$]:"ACES_FILMIC_TONE_MAPPING",[L5]:"AGX_TONE_MAPPING",[R5]:"NEUTRAL_TONE_MAPPING",[E5]:"CUSTOM_TONE_MAPPING"};function az(Q,$,Z,J,K,X){let Y=new H9($,Z,{type:Q,depthBuffer:K,stencilBuffer:X,samples:J?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),W=null,U=null,q=null,N=new t6;N.setAttribute("position",new A6([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new A6([0,2,0,0,2,0],2));let F=new _X({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),H=new N0(N,F),G=new TJ(-1,1,1,-1,0,1),V=null,k=null,z=!1,E,_=null,I=[],P=!1,A=performance.now();this.setSize=function(C,L){if(Y.setSize(C,L),W!==null)W.setSize(C,L);if(U!==null)U.setSize(C,L);for(let M=0;M<I.length;M++){let j=I[M];if(j.setSize)j.setSize(C,L)}},this.setEffects=function(C){I=C,P=I.length>0&&I[0].isRenderPass===!0;let{width:L,height:M}=Y;if(I.length>0&&W===null)W=new H9(L,M,{type:f9,depthBuffer:!1,stencilBuffer:!1}),U=new H9(L,M,{type:f9,depthBuffer:!1,stencilBuffer:!1});let j=K===!0&&I.some((x)=>x.needsDepthTexture===!0);if(j!==(Y.depthTexture!==null)){if(j===!0&&q===null){if(q=new O7(L,M),X===!0)q.format=K7,q.type=s7}Y.dispose(),Y.depthTexture=j?q:null,Y.resolveDepthBuffer=j,Y.storeMultisampledDepthBuffer=j}for(let x=0;x<I.length;x++){let B=I[x];if(B.setSize)B.setSize(L,M);if(j&&B.needsDepthTexture===!0&&B.setDepthTexture)B.setDepthTexture(q)}},this.begin=function(C,L){if(z)return!1;if(C.toneMapping===y9&&I.length===0)return!1;if(_=L,L!==null){let{width:M,height:j}=L;if(Y.width!==M||Y.height!==j)this.setSize(M,j)}if(P===!1)C.setRenderTarget(Y);return E=C.toneMapping,C.toneMapping=y9,!0},this.hasRenderPass=function(){return P},this.end=function(C){C.toneMapping=E,z=!0;let L=performance.now(),M=(L-A)/1000;A=L;let j=Y,x=W;for(let B=0;B<I.length;B++){let w=I[B];if(w.enabled===!1)continue;if(w.render(C,x,j,M),w.needsSwap!==!1)j=x,x=x===W?U:W}if(V!==C.outputColorSpace||k!==C.toneMapping){if(V=C.outputColorSpace,k=C.toneMapping,F.defines={},I6.getTransfer(V)===u6)F.defines.SRGB_TRANSFER="";let B=oz[k];if(B)F.defines[B]="";F.needsUpdate=!0}F.uniforms.tDiffuse.value=j.texture,C.setRenderTarget(_),C.render(H,G),_=null,z=!1},this.isCompositing=function(){return z},this.dispose=function(){if(Y.dispose(),W!==null)W.dispose();if(U!==null)U.dispose();if(q!==null)q.dispose();N.dispose(),F.dispose()}}var tU=new O8,eU=new O7(1,1),Qq=new RJ(1),$q=new NJ,Zq=new zX,Jq=new LJ,SU=[],jU=[],wU=new Float32Array(16),vU=new Float32Array(9),yU=new Float32Array(4);function lQ(Q,$,Z){let J=Q[0];if(J<=0||J>0)return Q;let K=$*Z,X=SU[K];if(X===void 0)X=new Float32Array(K),SU[K]=X;if($!==0){J.toArray(X,0);for(let Y=1,W=0;Y!==$;++Y)W+=Z,Q[Y].toArray(X,W)}return X}function N8(Q,$){if(Q.length!==$.length)return!1;for(let Z=0,J=Q.length;Z<J;Z++)if(Q[Z]!==$[Z])return!1;return!0}function F8(Q,$){for(let Z=0,J=$.length;Z<J;Z++)Q[Z]=$[Z]}function xJ(Q,$){let Z=jU[$];if(Z===void 0)Z=new Int32Array($),jU[$]=Z;for(let J=0;J!==$;++J)Z[J]=Q.allocateTextureUnit();return Z}function rz(Q,$){let Z=this.cache;if(Z[0]===$)return;Q.uniform1f(this.addr,$),Z[0]=$}function tz(Q,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y)Q.uniform2f(this.addr,$.x,$.y),Z[0]=$.x,Z[1]=$.y}else{if(N8(Z,$))return;Q.uniform2fv(this.addr,$),F8(Z,$)}}function ez(Q,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z)Q.uniform3f(this.addr,$.x,$.y,$.z),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z}else if($.r!==void 0){if(Z[0]!==$.r||Z[1]!==$.g||Z[2]!==$.b)Q.uniform3f(this.addr,$.r,$.g,$.b),Z[0]=$.r,Z[1]=$.g,Z[2]=$.b}else{if(N8(Z,$))return;Q.uniform3fv(this.addr,$),F8(Z,$)}}function QE(Q,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z||Z[3]!==$.w)Q.uniform4f(this.addr,$.x,$.y,$.z,$.w),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z,Z[3]=$.w}else{if(N8(Z,$))return;Q.uniform4fv(this.addr,$),F8(Z,$)}}function $E(Q,$){let Z=this.cache,J=$.elements;if(J===void 0){if(N8(Z,$))return;Q.uniformMatrix2fv(this.addr,!1,$),F8(Z,$)}else{if(N8(Z,J))return;yU.set(J),Q.uniformMatrix2fv(this.addr,!1,yU),F8(Z,J)}}function ZE(Q,$){let Z=this.cache,J=$.elements;if(J===void 0){if(N8(Z,$))return;Q.uniformMatrix3fv(this.addr,!1,$),F8(Z,$)}else{if(N8(Z,J))return;vU.set(J),Q.uniformMatrix3fv(this.addr,!1,vU),F8(Z,J)}}function JE(Q,$){let Z=this.cache,J=$.elements;if(J===void 0){if(N8(Z,$))return;Q.uniformMatrix4fv(this.addr,!1,$),F8(Z,$)}else{if(N8(Z,J))return;wU.set(J),Q.uniformMatrix4fv(this.addr,!1,wU),F8(Z,J)}}function KE(Q,$){let Z=this.cache;if($=Number($),Z[0]===$)return;Q.uniform1i(this.addr,$),Z[0]=$}function XE(Q,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y)Q.uniform2i(this.addr,$.x,$.y),Z[0]=$.x,Z[1]=$.y}else{if(N8(Z,$))return;Q.uniform2iv(this.addr,$),F8(Z,$)}}function YE(Q,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z)Q.uniform3i(this.addr,$.x,$.y,$.z),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z}else{if(N8(Z,$))return;Q.uniform3iv(this.addr,$),F8(Z,$)}}function WE(Q,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z||Z[3]!==$.w)Q.uniform4i(this.addr,$.x,$.y,$.z,$.w),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z,Z[3]=$.w}else{if(N8(Z,$))return;Q.uniform4iv(this.addr,$),F8(Z,$)}}function UE(Q,$){let Z=this.cache;if(Z[0]===$)return;Q.uniform1ui(this.addr,$),Z[0]=$}function qE(Q,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y)Q.uniform2ui(this.addr,$.x,$.y),Z[0]=$.x,Z[1]=$.y}else{if(N8(Z,$))return;Q.uniform2uiv(this.addr,$),F8(Z,$)}}function NE(Q,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z)Q.uniform3ui(this.addr,$.x,$.y,$.z),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z}else{if(N8(Z,$))return;Q.uniform3uiv(this.addr,$),F8(Z,$)}}function FE(Q,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z||Z[3]!==$.w)Q.uniform4ui(this.addr,$.x,$.y,$.z,$.w),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z,Z[3]=$.w}else{if(N8(Z,$))return;Q.uniform4uiv(this.addr,$),F8(Z,$)}}function bJ(Q){if(Q.version===0)Q.compareFunction=WX,Q.needsUpdate=!0;return Q}function HE(Q,$,Z){let J=this.cache,K=Z.allocateTextureUnit();if(J[0]!==K)Q.uniform1i(this.addr,K),J[0]=K;let X;if(this.type===Q.SAMPLER_2D_SHADOW)X=bJ(eU);else X=tU;Z.setTexture2D($||X,K)}function GE(Q,$,Z){let J=this.cache,K=Z.allocateTextureUnit();if(J[0]!==K)Q.uniform1i(this.addr,K),J[0]=K;Z.setTexture3D($||Zq,K)}function VE(Q,$,Z){let J=this.cache,K=Z.allocateTextureUnit();if(J[0]!==K)Q.uniform1i(this.addr,K),J[0]=K;let X;if(this.type===Q.SAMPLER_CUBE_SHADOW)X=bJ(Qq);else X=Jq;Z.setTextureCube($||X,K)}function zE(Q,$,Z){let J=this.cache,K=Z.allocateTextureUnit();if(J[0]!==K)Q.uniform1i(this.addr,K),J[0]=K;Z.setTexture2DArray($||$q,K)}function EE(Q){switch(Q){case 5126:return rz;case 35664:return tz;case 35665:return ez;case 35666:return QE;case 35674:return $E;case 35675:return ZE;case 35676:return JE;case 5124:case 35670:return KE;case 35667:case 35671:return XE;case 35668:case 35672:return YE;case 35669:case 35673:return WE;case 5125:return UE;case 36294:return qE;case 36295:return NE;case 36296:return FE;case 35678:case 36198:case 36298:case 36306:case 35682:return HE;case 35679:case 36299:case 36307:return GE;case 35680:case 36300:case 36308:case 36293:return VE;case 36289:case 36303:case 36311:case 36292:return zE}}function LE(Q,$){Q.uniform1fv(this.addr,$)}function RE(Q,$){let Z=lQ($,this.size,2);Q.uniform2fv(this.addr,Z)}function kE(Q,$){let Z=lQ($,this.size,3);Q.uniform3fv(this.addr,Z)}function DE(Q,$){let Z=lQ($,this.size,4);Q.uniform4fv(this.addr,Z)}function BE(Q,$){let Z=lQ($,this.size,4);Q.uniformMatrix2fv(this.addr,!1,Z)}function OE(Q,$){let Z=lQ($,this.size,9);Q.uniformMatrix3fv(this.addr,!1,Z)}function ME(Q,$){let Z=lQ($,this.size,16);Q.uniformMatrix4fv(this.addr,!1,Z)}function _E(Q,$){Q.uniform1iv(this.addr,$)}function IE(Q,$){Q.uniform2iv(this.addr,$)}function PE(Q,$){Q.uniform3iv(this.addr,$)}function CE(Q,$){Q.uniform4iv(this.addr,$)}function AE(Q,$){Q.uniform1uiv(this.addr,$)}function TE(Q,$){Q.uniform2uiv(this.addr,$)}function SE(Q,$){Q.uniform3uiv(this.addr,$)}function jE(Q,$){Q.uniform4uiv(this.addr,$)}function wE(Q,$,Z){let J=this.cache,K=$.length,X=xJ(Z,K);if(!N8(J,X))Q.uniform1iv(this.addr,X),F8(J,X);let Y;if(this.type===Q.SAMPLER_2D_SHADOW)Y=bJ(eU);else Y=tU;for(let W=0;W!==K;++W)Z.setTexture2D($[W]||Y,X[W])}function vE(Q,$,Z){let J=this.cache,K=$.length,X=xJ(Z,K);if(!N8(J,X))Q.uniform1iv(this.addr,X),F8(J,X);for(let Y=0;Y!==K;++Y)Z.setTexture3D($[Y]||Zq,X[Y])}function yE(Q,$,Z){let J=this.cache,K=$.length,X=xJ(Z,K);if(!N8(J,X))Q.uniform1iv(this.addr,X),F8(J,X);let Y;if(this.type===Q.SAMPLER_CUBE_SHADOW)Y=bJ(Qq);else Y=Jq;for(let W=0;W!==K;++W)Z.setTextureCube($[W]||Y,X[W])}function fE(Q,$,Z){let J=this.cache,K=$.length,X=xJ(Z,K);if(!N8(J,X))Q.uniform1iv(this.addr,X),F8(J,X);for(let Y=0;Y!==K;++Y)Z.setTexture2DArray($[Y]||$q,X[Y])}function hE(Q){switch(Q){case 5126:return LE;case 35664:return RE;case 35665:return kE;case 35666:return DE;case 35674:return BE;case 35675:return OE;case 35676:return ME;case 5124:case 35670:return _E;case 35667:case 35671:return IE;case 35668:case 35672:return PE;case 35669:case 35673:return CE;case 5125:return AE;case 36294:return TE;case 36295:return SE;case 36296:return jE;case 35678:case 36198:case 36298:case 36306:case 35682:return wE;case 35679:case 36299:case 36307:return vE;case 35680:case 36300:case 36308:case 36293:return yE;case 36289:case 36303:case 36311:case 36292:return fE}}class Kq{constructor(Q,$,Z){this.id=Q,this.addr=Z,this.cache=[],this.type=$.type,this.setValue=EE($.type)}}class Xq{constructor(Q,$,Z){this.id=Q,this.addr=Z,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=hE($.type)}}class Yq{constructor(Q){this.id=Q,this.seq=[],this.map={}}setValue(Q,$,Z){let J=this.seq;for(let K=0,X=J.length;K!==X;++K){let Y=J[K];Y.setValue(Q,$[Y.id],Z)}}}var mX=/(\w+)(\])?(\[|\.)?/g;function fU(Q,$){Q.seq.push($),Q.map[$.id]=$}function xE(Q,$,Z){let J=Q.name,K=J.length;mX.lastIndex=0;while(!0){let X=mX.exec(J),Y=mX.lastIndex,W=X[1],U=X[2]==="]",q=X[3];if(U)W=W|0;if(q===void 0||q==="["&&Y+2===K){fU(Z,q===void 0?new Kq(W,Q,$):new Xq(W,Q,$));break}else{let F=Z.map[W];if(F===void 0)F=new Yq(W),fU(Z,F);Z=F}}}class t${constructor(Q,$){this.seq=[],this.map={};let Z=Q.getProgramParameter($,Q.ACTIVE_UNIFORMS);for(let X=0;X<Z;++X){let Y=Q.getActiveUniform($,X),W=Q.getUniformLocation($,Y.name);xE(Y,W,this)}let J=[],K=[];for(let X of this.seq)if(X.type===Q.SAMPLER_2D_SHADOW||X.type===Q.SAMPLER_CUBE_SHADOW||X.type===Q.SAMPLER_2D_ARRAY_SHADOW)J.push(X);else K.push(X);if(J.length>0)this.seq=J.concat(K)}setValue(Q,$,Z,J){let K=this.map[$];if(K!==void 0)K.setValue(Q,Z,J)}setOptional(Q,$,Z){let J=$[Z];if(J!==void 0)this.setValue(Q,Z,J)}static upload(Q,$,Z,J){for(let K=0,X=$.length;K!==X;++K){let Y=$[K],W=Z[Y.id];if(W.needsUpdate!==!1)Y.setValue(Q,W.value,J)}}static seqWithValue(Q,$){let Z=[];for(let J=0,K=Q.length;J!==K;++J){let X=Q[J];if(X.id in $)Z.push(X)}return Z}}function hU(Q,$,Z){let J=Q.createShader($);return Q.shaderSource(J,Z),Q.compileShader(J),J}var bE=37297,gE=0;function pE(Q,$){let Z=Q.split(`
`),J=[],K=Math.max($-6,0),X=Math.min($+6,Z.length);for(let Y=K;Y<X;Y++){let W=Y+1;J.push(`${W===$?">":" "} ${W}: ${Z[Y]}`)}return J.join(`
`)}var xU=new q6;function mE(Q){I6._getMatrix(xU,I6.workingColorSpace,Q);let $=`mat3( ${xU.elements.map((Z)=>Z.toFixed(4))} )`;switch(I6.getTransfer(Q)){case KX:return[$,"LinearTransferOETF"];case u6:return[$,"sRGBTransferOETF"];default:return $6("WebGLProgram: Unsupported color space: ",Q),[$,"LinearTransferOETF"]}}function bU(Q,$,Z){let J=Q.getShaderParameter($,Q.COMPILE_STATUS),X=(Q.getShaderInfoLog($)||"").trim();if(J&&X==="")return"";let Y=/ERROR: 0:(\d+)/.exec(X);if(Y){let W=parseInt(Y[1]);return Z.toUpperCase()+`

`+X+`

`+pE(Q.getShaderSource($),W)}else return X}function uE(Q,$){let Z=mE($);return[`vec4 ${Q}( vec4 value ) {`,`	return ${Z[1]}( vec4( ${Z[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lE={[G5]:"Linear",[V5]:"Reinhard",[z5]:"Cineon",[S$]:"ACESFilmic",[L5]:"AgX",[R5]:"Neutral",[E5]:"Custom"};function dE(Q,$){let Z=lE[$];if(Z===void 0)return $6("WebGLProgram: Unsupported toneMapping:",$),"vec3 "+Q+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+Q+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var yJ=new T;function cE(){I6.getLuminanceCoefficients(yJ);let Q=yJ.x.toFixed(4),$=yJ.y.toFixed(4),Z=yJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Q}, ${$}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function sE(Q){return[Q.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",Q.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(r$).join(`
`)}function nE(Q){let $=[];for(let Z in Q){let J=Q[Z];if(J===!1)continue;$.push("#define "+Z+" "+J)}return $.join(`
`)}function iE(Q,$){let Z={},J=Q.getProgramParameter($,Q.ACTIVE_ATTRIBUTES);for(let K=0;K<J;K++){let X=Q.getActiveAttrib($,K),Y=X.name,W=1;if(X.type===Q.FLOAT_MAT2)W=2;if(X.type===Q.FLOAT_MAT3)W=3;if(X.type===Q.FLOAT_MAT4)W=4;Z[Y]={type:X.type,location:Q.getAttribLocation($,Y),locationSize:W}}return Z}function r$(Q){return Q!==""}function gU(Q,$){let Z=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return Q.replace(/NUM_SUN_LIGHTS/g,$.numSunLights).replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,$.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,$.numLightProbeGrids)}function pU(Q,$){return Q.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var oE=/^[ \t]*#include +<([\w\d./]+)>/gm;function lX(Q){return Q.replace(oE,aE)}function aE(Q,$){let Z=R6[$];if(Z===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+$+">");return lX(Z)}var rE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mU(Q){return Q.replace(rE,tE)}function tE(Q,$,Z,J){let K="";for(let X=parseInt($);X<parseInt(Z);X++)K+=J.replace(/\[\s*i\s*\]/g,"[ "+X+" ]").replace(/UNROLLED_LOOP_INDEX/g,X);return K}function uU(Q){let $=`precision ${Q.precision} float;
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
#define LOW_PRECISION`;return $}var eE={[l7]:"SHADOWMAP_TYPE_PCF",[yQ]:"SHADOWMAP_TYPE_VSM"};function QL(Q){return eE[Q.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $L={[L7]:"ENVMAP_MODE_REFRACTION"};function ZL(Q){if(Q.envMap===!1)return"ENVMAP_MODE_REFLECTION";return $L[Q.envMapMode]||"ENVMAP_MODE_REFLECTION"}var JL={[dW]:"ENVMAP_BLENDING_MULTIPLY",[cW]:"ENVMAP_BLENDING_MIX",[sW]:"ENVMAP_BLENDING_ADD"};function KL(Q){if(Q.envMap===!1)return"ENVMAP_BLENDING_NONE";return JL[Q.combine]||"ENVMAP_BLENDING_NONE"}function XL(Q,$,Z,J){let K=Q.getContext(),X=Z.defines,Y=Z.vertexShader,W=Z.fragmentShader,U=QL(Z),q=Z.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=ZL(Z),F=KL(Z),H=sE(Z),G=nE(X),V=K.createProgram(),k,z,E=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(k=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,G].filter(r$).join(`
`),k.length>0)k+=`
`;if(z=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,G].filter(r$).join(`
`),z.length>0)z+=`
`}else k=[uU(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,G,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+N:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Z.diffuseRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexNormals?"#define HAS_NORMAL":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(r$).join(`
`),z=[uU(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,G,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+q:"",Z.envMap?"#define "+N:"",Z.envMap?"#define "+F:"",Z.envMapPMREM?"#define ENVMAP_MAX_LOD "+Z.envMapMaxLod+".0":"",Z.envMapPMREM?"#define ENVMAP_SIZE "+Z.envMapSize+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.retroreflection?"#define USE_RETROREFLECTION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas||Z.batchingColor?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==y9?"#define TONE_MAPPING":"",Z.toneMapping!==y9?R6.tonemapping_pars_fragment:"",Z.toneMapping!==y9?dE("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",R6.colorspace_pars_fragment,uE("linearToOutputTexel",Z.outputColorSpace),cE(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(r$).join(`
`);if(Y=lX(Y),Y=gU(Y,Z),Y=pU(Y,Z),W=lX(W),W=gU(W,Z),W=pU(W,Z),Y=mU(Y),W=mU(W),Z.isRawShaderMaterial!==!0)E=`#version 300 es
`,k=[H,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+k,z=["#define varying in",Z.glslVersion===UX?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===UX?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+z;let _=E+k+Y,I=E+z+W,P=hU(K,K.VERTEX_SHADER,_),A=hU(K,K.FRAGMENT_SHADER,I);if(K.attachShader(V,P),K.attachShader(V,A),Z.index0AttributeName!==void 0)K.bindAttribLocation(V,0,Z.index0AttributeName);else if(Z.hasPositionAttribute===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function C(x){if(Q.debug.checkShaderErrors){let B=K.getProgramInfoLog(V)||"",w=K.getShaderInfoLog(P)||"",v=K.getShaderInfoLog(A)||"",y=B.trim(),p=w.trim(),m=v.trim(),f=!0,o=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(f=!1,typeof Q.debug.onShaderError==="function")Q.debug.onShaderError(K,V,P,A);else{let u=bU(K,P,"vertex"),n=bU(K,A,"fragment");t0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+y+`
`+u+`
`+n)}else if(y!=="")$6("WebGLProgram: Program Info Log:",y);else if(p===""||m==="")o=!1;if(o)x.diagnostics={runnable:f,programLog:y,vertexShader:{log:p,prefix:k},fragmentShader:{log:m,prefix:z}}}K.deleteShader(P),K.deleteShader(A),L=new t$(K,V),M=iE(K,V)}let L;this.getUniforms=function(){if(L===void 0)C(this);return L};let M;this.getAttributes=function(){if(M===void 0)C(this);return M};let j=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(j===!1)j=K.getProgramParameter(V,bE);return j},this.destroy=function(){J.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=gE++,this.cacheKey=$,this.usedTimes=1,this.program=V,this.vertexShader=P,this.fragmentShader=A,this}var YL=0;class Wq{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(Q,$,Z){let J=this._getShaderCacheForMaterial(Q);if(J.has($)===!1)J.add($),$.usedTimes++;if(J.has(Z)===!1)J.add(Z),Z.usedTimes++;return this}remove(Q){let $=this.materialCache.get(Q);for(let Z of $)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(Q),this}getVertexShaderStage(Q){return this._getShaderStage(Q.vertexShader)}getFragmentShaderStage(Q){return this._getShaderStage(Q.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(Q){let $=this.materialCache,Z=$.get(Q);if(Z===void 0)Z=new Set,$.set(Q,Z);return Z}_getShaderStage(Q){let $=this.shaderCache,Z=$.get(Q);if(Z===void 0)Z=new Uq(Q),$.set(Q,Z);return Z}}class Uq{constructor(Q){this.id=YL++,this.code=Q,this.usedTimes=0}}function WL(Q){return Q===i7||Q===WJ||Q===UJ}function UL(Q,$,Z,J,K,X){let Y=new x$,W=new Wq,U=new Set,q=[],N=new Map,F=J.logarithmicDepthBuffer,H={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function G(L){if(U.add(L),L===0)return"uv";return`uv${L}`}function V(L,M,j,x,B,w){let v=x.fog,y=B.geometry,p=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?x.environment:null,m=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,f=$.get(L.envMap||p,m),o=H[L.type],u=J.precision;if(L.precision!==null){if(u=J.getMaxPrecision(L.precision),u!==L.precision)$6("WebGLProgram.getParameters:",L.precision,"not supported, using",u,"instead.")}let n=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,G0=n!==void 0?n.length:0,F0=0;if(y.morphAttributes.position!==void 0)F0=1;if(y.morphAttributes.normal!==void 0)F0=2;if(y.morphAttributes.color!==void 0)F0=3;let a,K0,T0,g0;if(o){let P0=g9[o];a=P0.vertexShader,K0=P0.fragmentShader}else{a=L.vertexShader,K0=L.fragmentShader;let P0=W.getVertexShaderStage(L),D6=W.getFragmentShaderStage(L);W.update(L,P0,D6),T0=P0.id,g0=D6.id}let n0=Q.getRenderTarget(),w0=Q.state.buffers.depth.getReversed(),T6=B.isInstancedMesh===!0,L6=B.isBatchedMesh===!0,Q6=!!L.map,C6=!!L.matcap,X0=!!f,E0=X0&&f.isPMREMTexture===!0,R0=!!L.aoMap,v0=!!L.lightMap,f0=!!L.bumpMap&&L.wireframe===!1,i0=!!L.normalMap,s0=!!L.displacementMap,B6=!!L.emissiveMap,k6=!!L.metalnessMap,v6=!!L.roughnessMap,g=L.anisotropy>0,W8=L.clearcoat>0,G6=L.diffuseRoughness>0,$8=L.dispersion>0,B0=L.retroreflectivity>0,b6=L.iridescence>0,Z6=L.sheen>0,W6=L.transmission>0,U8=g&&!!L.anisotropyMap,S=W8&&!!L.clearcoatMap,D=W8&&!!L.clearcoatNormalMap,d=W8&&!!L.clearcoatRoughnessMap,U0=G6&&!!L.diffuseRoughnessMap,J0=b6&&!!L.iridescenceMap,L0=b6&&!!L.iridescenceThicknessMap,O0=Z6&&!!L.sheenColorMap,t=Z6&&!!L.sheenRoughnessMap,$0=!!L.specularMap,D0=!!L.specularColorMap,o0=!!L.specularIntensityMap,h=W6&&!!L.transmissionMap,Q0=W6&&!!L.thicknessMap,Y0=!!L.gradientMap,z0=!!L.alphaMap,I0=L.alphaTest>0,S0=!!L.alphaHash,h0=!!L.extensions,k0=y9;if(L.toneMapped){if(n0===null||n0.isXRRenderTarget===!0)k0=Q.toneMapping}let E6=E0?f.isCompressedCubeTexture?f.image[0].mipmaps:f.mipmaps:null,c0={shaderID:o,shaderType:L.type,shaderName:L.name,vertexShader:a,fragmentShader:K0,defines:L.defines,customVertexShaderID:T0,customFragmentShaderID:g0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:u,batching:L6,batchingColor:L6&&B._colorsTexture!==null,instancing:T6,instancingColor:T6&&B.instanceColor!==null,instancingMorph:T6&&B.morphTexture!==null,outputColorSpace:n0===null?Q.outputColorSpace:n0.isXRRenderTarget===!0?n0.texture.colorSpace:I6.workingColorSpace,alphaToCoverage:!!L.alphaToCoverage,map:Q6,matcap:C6,envMap:X0,envMapMode:X0&&f.mapping,envMapPMREM:E0,envMapMaxLod:E0?E6.length-1:null,envMapSize:E0?E6[0].width:null,aoMap:R0,lightMap:v0,bumpMap:f0,normalMap:i0,displacementMap:s0,emissiveMap:B6,normalMapObjectSpace:i0&&L.normalMapType===ZU,normalMapTangentSpace:i0&&L.normalMapType===ZX,packedNormalMap:i0&&L.normalMapType===ZX&&WL(L.normalMap.format),metalnessMap:k6,roughnessMap:v6,anisotropy:g,anisotropyMap:U8,clearcoat:W8,clearcoatMap:S,clearcoatNormalMap:D,clearcoatRoughnessMap:d,diffuseRoughness:G6,diffuseRoughnessMap:U0,dispersion:$8,retroreflection:B0,iridescence:b6,iridescenceMap:J0,iridescenceThicknessMap:L0,sheen:Z6,sheenColorMap:O0,sheenRoughnessMap:t,specularMap:$0,specularColorMap:D0,specularIntensityMap:o0,transmission:W6,transmissionMap:h,thicknessMap:Q0,gradientMap:Y0,opaque:L.transparent===!1&&L.blending===T$&&L.alphaToCoverage===!1,alphaMap:z0,alphaTest:I0,alphaHash:S0,combine:L.combine,mapUv:Q6&&G(L.map.channel),aoMapUv:R0&&G(L.aoMap.channel),lightMapUv:v0&&G(L.lightMap.channel),bumpMapUv:f0&&G(L.bumpMap.channel),normalMapUv:i0&&G(L.normalMap.channel),displacementMapUv:s0&&G(L.displacementMap.channel),emissiveMapUv:B6&&G(L.emissiveMap.channel),metalnessMapUv:k6&&G(L.metalnessMap.channel),roughnessMapUv:v6&&G(L.roughnessMap.channel),anisotropyMapUv:U8&&G(L.anisotropyMap.channel),clearcoatMapUv:S&&G(L.clearcoatMap.channel),clearcoatNormalMapUv:D&&G(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:d&&G(L.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U0&&G(L.diffuseRoughnessMap.channel),iridescenceMapUv:J0&&G(L.iridescenceMap.channel),iridescenceThicknessMapUv:L0&&G(L.iridescenceThicknessMap.channel),sheenColorMapUv:O0&&G(L.sheenColorMap.channel),sheenRoughnessMapUv:t&&G(L.sheenRoughnessMap.channel),specularMapUv:$0&&G(L.specularMap.channel),specularColorMapUv:D0&&G(L.specularColorMap.channel),specularIntensityMapUv:o0&&G(L.specularIntensityMap.channel),transmissionMapUv:h&&G(L.transmissionMap.channel),thicknessMapUv:Q0&&G(L.thicknessMap.channel),alphaMapUv:z0&&G(L.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(i0||g),vertexNormals:!!y.attributes.normal,vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!y.attributes.uv&&(Q6||z0),fog:!!v,useFog:L.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:L.wireframe===!1&&(L.flatShading===!0||y.attributes.normal===void 0&&i0===!1&&(L.isMeshLambertMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isMeshPhysicalMaterial)),sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:F,reversedDepthBuffer:w0,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:G0,morphTextureStride:F0,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter((P0)=>P0.texture!==null).length,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:L.dithering,shadowMapEnabled:Q.shadowMap.enabled&&j.length>0,shadowMapType:Q.shadowMap.type,toneMapping:k0,decodeVideoTexture:Q6&&L.map.isVideoTexture===!0&&I6.getTransfer(L.map.colorSpace)===u6,decodeVideoTextureEmissive:B6&&L.emissiveMap.isVideoTexture===!0&&I6.getTransfer(L.emissiveMap.colorSpace)===u6,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===R8,flipSided:L.side===S8,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:h0&&L.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(h0&&L.extensions.multiDraw===!0||L6)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return c0.vertexUv1s=U.has(1),c0.vertexUv2s=U.has(2),c0.vertexUv3s=U.has(3),U.clear(),c0}function k(L){let M=[];if(L.shaderID)M.push(L.shaderID);else M.push(L.customVertexShaderID),M.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let j in L.defines)M.push(j),M.push(L.defines[j]);if(L.isRawShaderMaterial===!1)z(M,L),E(M,L);return M.push(L.customProgramCacheKey),M.join()}function z(L,M){L.push(M.precision),L.push(M.outputColorSpace),L.push(M.envMapMode),L.push(M.envMapPMREM),L.push(M.envMapMaxLod),L.push(M.envMapSize),L.push(M.mapUv),L.push(M.alphaMapUv),L.push(M.lightMapUv),L.push(M.aoMapUv),L.push(M.bumpMapUv),L.push(M.normalMapUv),L.push(M.displacementMapUv),L.push(M.emissiveMapUv),L.push(M.metalnessMapUv),L.push(M.roughnessMapUv),L.push(M.anisotropyMapUv),L.push(M.clearcoatMapUv),L.push(M.clearcoatNormalMapUv),L.push(M.clearcoatRoughnessMapUv),L.push(M.diffuseRoughnessMapUv),L.push(M.iridescenceMapUv),L.push(M.iridescenceThicknessMapUv),L.push(M.sheenColorMapUv),L.push(M.sheenRoughnessMapUv),L.push(M.specularMapUv),L.push(M.specularColorMapUv),L.push(M.specularIntensityMapUv),L.push(M.transmissionMapUv),L.push(M.thicknessMapUv),L.push(M.combine),L.push(M.fogExp2),L.push(M.sizeAttenuation),L.push(M.morphTargetsCount),L.push(M.numSunLights),L.push(M.numDirLights),L.push(M.numPointLights),L.push(M.numSpotLights),L.push(M.numSpotLightMaps),L.push(M.numHemiLights),L.push(M.numRectAreaLights),L.push(M.numSunLightShadows),L.push(M.numDirLightShadows),L.push(M.numPointLightShadows),L.push(M.numSpotLightShadows),L.push(M.numSpotLightShadowsWithMaps),L.push(M.numLightProbeGrids),L.push(M.shadowMapType),L.push(M.toneMapping),L.push(M.numClippingPlanes),L.push(M.numClipIntersection),L.push(M.depthPacking)}function E(L,M){if(Y.disableAll(),M.instancing)Y.enable(0);if(M.instancingColor)Y.enable(1);if(M.instancingMorph)Y.enable(2);if(M.matcap)Y.enable(3);if(M.envMap)Y.enable(4);if(M.normalMapObjectSpace)Y.enable(5);if(M.normalMapTangentSpace)Y.enable(6);if(M.clearcoat)Y.enable(7);if(M.iridescence)Y.enable(8);if(M.alphaTest)Y.enable(9);if(M.vertexColors)Y.enable(10);if(M.vertexAlphas)Y.enable(11);if(M.vertexUv1s)Y.enable(12);if(M.vertexUv2s)Y.enable(13);if(M.vertexUv3s)Y.enable(14);if(M.vertexTangents)Y.enable(15);if(M.anisotropy)Y.enable(16);if(M.alphaHash)Y.enable(17);if(M.batching)Y.enable(18);if(M.dispersion)Y.enable(19);if(M.retroreflection)Y.enable(24);if(M.diffuseRoughness)Y.enable(25);if(M.batchingColor)Y.enable(20);if(M.gradientMap)Y.enable(21);if(M.packedNormalMap)Y.enable(22);if(M.vertexNormals)Y.enable(23);if(L.push(Y.mask),Y.disableAll(),M.fog)Y.enable(0);if(M.useFog)Y.enable(1);if(M.flatShading)Y.enable(2);if(M.logarithmicDepthBuffer)Y.enable(3);if(M.reversedDepthBuffer)Y.enable(4);if(M.skinning)Y.enable(5);if(M.morphTargets)Y.enable(6);if(M.morphNormals)Y.enable(7);if(M.morphColors)Y.enable(8);if(M.premultipliedAlpha)Y.enable(9);if(M.shadowMapEnabled)Y.enable(10);if(M.doubleSided)Y.enable(11);if(M.flipSided)Y.enable(12);if(M.useDepthPacking)Y.enable(13);if(M.dithering)Y.enable(14);if(M.transmission)Y.enable(15);if(M.sheen)Y.enable(16);if(M.opaque)Y.enable(17);if(M.pointsUvs)Y.enable(18);if(M.decodeVideoTexture)Y.enable(19);if(M.decodeVideoTextureEmissive)Y.enable(20);if(M.alphaToCoverage)Y.enable(21);if(M.numLightProbeGrids>0)Y.enable(22);if(M.hasPositionAttribute)Y.enable(23);L.push(Y.mask)}function _(L){let M=H[L.type],j;if(M){let x=g9[M];j=kU.clone(x.uniforms)}else j=L.uniforms;return j}function I(L,M){let j=N.get(M);if(j!==void 0)++j.usedTimes;else j=new XL(Q,M,L,K),q.push(j),N.set(M,j);return j}function P(L){if(--L.usedTimes===0){let M=q.indexOf(L);q[M]=q[q.length-1],q.pop(),N.delete(L.cacheKey),L.destroy()}}function A(L){W.remove(L)}function C(){W.dispose()}return{getParameters:V,getProgramCacheKey:k,getUniforms:_,acquireProgram:I,releaseProgram:P,releaseShaderCache:A,programs:q,dispose:C}}function qL(){let Q=new WeakMap;function $(Y){return Q.has(Y)}function Z(Y){let W=Q.get(Y);if(W===void 0)W={},Q.set(Y,W);return W}function J(Y){Q.delete(Y)}function K(Y,W,U){Q.get(Y)[W]=U}function X(){Q=new WeakMap}return{has:$,get:Z,remove:J,update:K,dispose:X}}function NL(Q,$){if(Q.groupOrder!==$.groupOrder)return Q.groupOrder-$.groupOrder;else if(Q.renderOrder!==$.renderOrder)return Q.renderOrder-$.renderOrder;else if(Q.material.id!==$.material.id)return Q.material.id-$.material.id;else if(Q.materialVariant!==$.materialVariant)return Q.materialVariant-$.materialVariant;else if(Q.z!==$.z)return Q.z-$.z;else return Q.id-$.id}function lU(Q,$){if(Q.groupOrder!==$.groupOrder)return Q.groupOrder-$.groupOrder;else if(Q.renderOrder!==$.renderOrder)return Q.renderOrder-$.renderOrder;else if(Q.z!==$.z)return $.z-Q.z;else return Q.id-$.id}function dU(){let Q=[],$=0,Z=[],J=[],K=[];function X(){$=0,Z.length=0,J.length=0,K.length=0}function Y(H){let G=0;if(H.isInstancedMesh)G+=2;if(H.isSkinnedMesh)G+=1;return G}function W(H,G,V,k,z,E){let _=Q[$];if(_===void 0)_={id:H.id,object:H,geometry:G,material:V,materialVariant:Y(H),groupOrder:k,renderOrder:H.renderOrder,z,group:E},Q[$]=_;else _.id=H.id,_.object=H,_.geometry=G,_.material=V,_.materialVariant=Y(H),_.groupOrder=k,_.renderOrder=H.renderOrder,_.z=z,_.group=E;return $++,_}function U(H,G,V,k,z,E,_){if(_.reversedDepth===!0)z=-z;let I=W(H,G,V,k,z,E);if(V.transmission>0)J.push(I);else if(V.transparent===!0)K.push(I);else Z.push(I)}function q(H,G,V,k,z,E){let _=W(H,G,V,k,z,E);if(V.transmission>0)J.unshift(_);else if(V.transparent===!0)K.unshift(_);else Z.unshift(_)}function N(H,G){if(Z.length>1)Z.sort(H||NL);if(J.length>1)J.sort(G||lU);if(K.length>1)K.sort(G||lU)}function F(){for(let H=$,G=Q.length;H<G;H++){let V=Q[H];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:Z,transmissive:J,transparent:K,init:X,push:U,unshift:q,finish:F,sort:N}}function FL(){let Q=new WeakMap;function $(J,K){let X=Q.get(J),Y;if(X===void 0)Y=new dU,Q.set(J,[Y]);else if(K>=X.length)Y=new dU,X.push(Y);else Y=X[K];return Y}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}function HL(){let Q={};return{get:function($){if(Q[$.id]!==void 0)return Q[$.id];let Z;switch($.type){case"SunLight":case"DirectionalLight":Z={direction:new T,color:new U6};break;case"SpotLight":Z={position:new T,direction:new T,color:new U6,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new T,color:new U6,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new T,skyColor:new U6,groundColor:new U6};break;case"RectAreaLight":Z={color:new U6,position:new T,halfWidth:new T,halfHeight:new T};break}return Q[$.id]=Z,Z}}}function GL(){let Q={};return{get:function($){if(Q[$.id]!==void 0)return Q[$.id];let Z;switch($.type){case"SunLight":case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new e};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new e};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new e,shadowCameraNear:1,shadowCameraFar:1000};break}return Q[$.id]=Z,Z}}}var VL=0;function zL(Q,$){return($.castShadow?2:0)-(Q.castShadow?2:0)+($.map?1:0)-(Q.map?1:0)}function EL(Q){let $=new HL,Z=GL(),J={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new T,X=new S6,Y=new S6;function W(q){let N=0,F=0,H=0,G=0,V=0,k=0,z=0,E=0,_=0,I=0,P=0,A=0,C=0,L=0,M=0,j=0;q.sort(zL);for(let B=0,w=q.length;B<w;B++){let v=q[B],y=v.color,p=v.intensity,m=v.distance,f=null;if(v.shadow&&v.shadow.map)if(v.shadow.map.texture.format===i7)f=v.shadow.map.texture;else f=v.shadow.map.depthTexture||v.shadow.map.texture;if(v.isAmbientLight)N+=y.r*p,F+=y.g*p,H+=y.b*p;else if(v.isSunLight){let o=$.get(v);if(o.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let u=v.shadow,n=Z.get(v);n.shadowIntensity=u.intensity,n.shadowBias=u.bias,n.shadowNormalBias=u.normalBias,n.shadowRadius=u.radius,n.shadowMapSize.copy(u.mapSize).multiply(u.getFrameExtents()),J.sunShadow[V]=n,J.sunShadowMap[V]=f;let G0=u.getViewportCount();for(let F0=0;F0<G0;F0++)J.sunShadowMatrix[k+F0]=u.getMatrix(F0),J.sunShadowCascade[k+F0]=u._cascadeData[F0];k+=G0,V++}J.sun[G]=o,G++}else if(v.isDirectionalLight){let o=$.get(v);if(o.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let u=v.shadow,n=Z.get(v);n.shadowIntensity=u.intensity,n.shadowBias=u.bias,n.shadowNormalBias=u.normalBias,n.shadowRadius=u.radius,n.shadowMapSize=u.mapSize,J.directionalShadow[z]=n,J.directionalShadowMap[z]=f,J.directionalShadowMatrix[z]=v.shadow.matrix,A++}J.directional[z]=o,z++}else if(v.isSpotLight){let o=$.get(v);o.position.setFromMatrixPosition(v.matrixWorld),o.color.copy(y).multiplyScalar(p),o.distance=m,o.coneCos=Math.cos(v.angle),o.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),o.decay=v.decay,J.spot[_]=o;let u=v.shadow;if(v.map){if(J.spotLightMap[M]=v.map,M++,u.updateMatrices(v),v.castShadow)j++}if(J.spotLightMatrix[_]=u.matrix,v.castShadow){let n=Z.get(v);n.shadowIntensity=u.intensity,n.shadowBias=u.bias,n.shadowNormalBias=u.normalBias,n.shadowRadius=u.radius,n.shadowMapSize=u.mapSize,J.spotShadow[_]=n,J.spotShadowMap[_]=f,L++}_++}else if(v.isRectAreaLight){let o=$.get(v);o.color.copy(y).multiplyScalar(p),o.halfWidth.set(v.width*0.5,0,0),o.halfHeight.set(0,v.height*0.5,0),J.rectArea[I]=o,I++}else if(v.isPointLight){let o=$.get(v);if(o.color.copy(v.color).multiplyScalar(v.intensity),o.distance=v.distance,o.decay=v.decay,v.castShadow){let u=v.shadow,n=Z.get(v);n.shadowIntensity=u.intensity,n.shadowBias=u.bias,n.shadowNormalBias=u.normalBias,n.shadowRadius=u.radius,n.shadowMapSize=u.mapSize,n.shadowCameraNear=u.camera.near,n.shadowCameraFar=u.camera.far,J.pointShadow[E]=n,J.pointShadowMap[E]=f,J.pointShadowMatrix[E]=v.shadow.matrix,C++}J.point[E]=o,E++}else if(v.isHemisphereLight){let o=$.get(v);o.skyColor.copy(v.color).multiplyScalar(p),o.groundColor.copy(v.groundColor).multiplyScalar(p),J.hemi[P]=o,P++}}if(I>0)if(Q.has("OES_texture_float_linear")===!0)J.rectAreaLTC1=C0.LTC_FLOAT_1,J.rectAreaLTC2=C0.LTC_FLOAT_2;else J.rectAreaLTC1=C0.LTC_HALF_1,J.rectAreaLTC2=C0.LTC_HALF_2;J.ambient[0]=N,J.ambient[1]=F,J.ambient[2]=H;let x=J.hash;if(x.sunLength!==G||x.directionalLength!==z||x.pointLength!==E||x.spotLength!==_||x.rectAreaLength!==I||x.hemiLength!==P||x.numSunShadows!==V||x.numDirectionalShadows!==A||x.numPointShadows!==C||x.numSpotShadows!==L||x.numSpotMaps!==M)J.sun.length=G,J.directional.length=z,J.spot.length=_,J.rectArea.length=I,J.point.length=E,J.hemi.length=P,J.sunShadow.length=V,J.sunShadowMap.length=V,J.sunShadowMatrix.length=k,J.sunShadowCascade.length=k,J.directionalShadow.length=A,J.directionalShadowMap.length=A,J.directionalShadowMatrix.length=A,J.pointShadow.length=C,J.pointShadowMap.length=C,J.pointShadowMatrix.length=C,J.spotShadow.length=L,J.spotShadowMap.length=L,J.spotLightMatrix.length=L+M-j,J.spotLightMap.length=M,J.numSpotLightShadowsWithMaps=j,x.sunLength=G,x.directionalLength=z,x.pointLength=E,x.spotLength=_,x.rectAreaLength=I,x.hemiLength=P,x.numSunShadows=V,x.numDirectionalShadows=A,x.numPointShadows=C,x.numSpotShadows=L,x.numSpotMaps=M,J.version=VL++}function U(q,N){let F=0,H=0,G=0,V=0,k=0,z=0,E=N.matrixWorldInverse;for(let _=0,I=q.length;_<I;_++){let P=q[_];if(P.isSunLight){let A=J.sun[F];A.direction.setFromMatrixPosition(P.matrixWorld),A.direction.transformDirection(E),F++}else if(P.isDirectionalLight){let A=J.directional[H];A.direction.setFromMatrixPosition(P.matrixWorld),K.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(K),A.direction.transformDirection(E),H++}else if(P.isSpotLight){let A=J.spot[V];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(E),A.direction.setFromMatrixPosition(P.matrixWorld),K.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(K),A.direction.transformDirection(E),V++}else if(P.isRectAreaLight){let A=J.rectArea[k];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(E),Y.identity(),X.copy(P.matrixWorld),X.premultiply(E),Y.extractRotation(X),A.halfWidth.set(P.width*0.5,0,0),A.halfHeight.set(0,P.height*0.5,0),A.halfWidth.applyMatrix4(Y),A.halfHeight.applyMatrix4(Y),k++}else if(P.isPointLight){let A=J.point[G];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(E),G++}else if(P.isHemisphereLight){let A=J.hemi[z];A.direction.setFromMatrixPosition(P.matrixWorld),A.direction.transformDirection(E),z++}}}return{setup:W,setupView:U,state:J}}function cU(Q){let $=new EL(Q),Z=[],J=[],K=[];function X(F){N.camera=F,Z.length=0,J.length=0,K.length=0}function Y(F){if(F.isLightProbeGrid)K.push(F);else Z.push(F)}function W(F){J.push(F)}function U(){$.setup(Z),K.sort((F,H)=>F.priority-H.priority||F.id-H.id)}function q(F){$.setupView(Z,F)}let N={lightsArray:Z,shadowsArray:J,lightProbeGridArray:K,camera:null,lights:$,transmissionRenderTarget:{},textureUnits:0};return{init:X,state:N,setupLights:U,setupLightsView:q,pushLight:Y,pushShadow:W}}function LL(Q){let $=new WeakMap;function Z(K,X=0){let Y=$.get(K),W;if(Y===void 0)W=new cU(Q),$.set(K,[W]);else if(X>=Y.length)W=new cU(Q),Y.push(W);else W=Y[X];return W}function J(){$=new WeakMap}return{get:Z,dispose:J}}var RL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kL=`uniform sampler2D shadow_pass;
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
}`,DL=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],BL=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],sU=new S6,a$=new T,uX=new T;function OL(Q,$,Z){let J=new m7,K=new e,X=new e,Y=new d6,W=new IX,U=new PX,q={},N=Z.maxTextureSize,F={[fQ]:S8,[S8]:fQ,[R8]:R8},H=new W7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new e},radius:{value:4}},vertexShader:RL,fragmentShader:kL}),G=H.clone();G.defines.HORIZONTAL_PASS=1;let V=new t6;V.setAttribute("position",new z8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let k=new N0(V,H),z=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=l7;let E=this.type;this.render=function(C,L,M){if(z.enabled===!1)return;if(z.autoUpdate===!1&&z.needsUpdate===!1)return;if(C.length===0)return;if(this.type===EW)$6("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=l7;let j=Q.getRenderTarget(),x=Q.getActiveCubeFace(),B=Q.getActiveMipmapLevel(),w=Q.state;if(w.setBlending(d7),w.buffers.depth.getReversed()===!0)w.buffers.color.setClear(0,0,0,0);else w.buffers.color.setClear(1,1,1,1);w.buffers.depth.setTest(!0),w.setScissorTest(!1);let v=E!==this.type;if(v)L.traverse(function(y){if(y.material)if(Array.isArray(y.material))y.material.forEach((p)=>p.needsUpdate=!0);else y.material.needsUpdate=!0});for(let y=0,p=C.length;y<p;y++){let m=C[y],f=m.shadow;if(f===void 0){$6("WebGLShadowMap:",m,"has no shadow.");continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;K.copy(f.mapSize);let o=f.getFrameExtents();if(K.multiply(o),X.copy(f.mapSize),K.x>N||K.y>N){if(K.x>N)X.x=Math.floor(N/o.x),K.x=X.x*o.x,f.mapSize.x=X.x;if(K.y>N)X.y=Math.floor(N/o.y),K.y=X.y*o.y,f.mapSize.y=X.y}let u=Q.state.buffers.depth.getReversed();if(f.camera._reversedDepth=u,f.map===null||v===!0){if(f.map!==null){if(f.map.depthTexture!==null)f.map.depthTexture.dispose(),f.map.depthTexture=null;f.map.dispose()}if(this.type===yQ){if(m.isPointLight){$6("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}f.map=new H9(K.x,K.y,{format:i7,type:f9,minFilter:U9,magFilter:U9,generateMipmaps:!1}),f.map.texture.name=m.name+".shadowMap",f.map.depthTexture=new O7(K.x,K.y,q9),f.map.depthTexture.name=m.name+".shadowMapDepth",f.map.depthTexture.format=n7,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=e8,f.map.depthTexture.magFilter=e8}else{if(m.isPointLight)f.map=new hJ(K.x),f.map.depthTexture=new RJ(K.x,R7);else f.map=new H9(K.x,K.y),f.map.depthTexture=new O7(K.x,K.y,R7);if(f.map.depthTexture.name=m.name+".shadowMap",f.map.depthTexture.format=n7,this.type===l7)f.map.depthTexture.compareFunction=u?YX:XX,f.map.depthTexture.minFilter=U9,f.map.depthTexture.magFilter=U9;else f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=e8,f.map.depthTexture.magFilter=e8}f.camera.updateProjectionMatrix()}if(f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==K.x||f.map.height!==K.y))f.map.setSize(K.x,K.y);let n=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();if(m.isPointLight!==!0)f.updateMatrices(m,M);let G0=(f.camera.layers.mask&4294967294)!==0?f.camera.layers:M.layers;for(let F0=0;F0<n;F0++){let a=f.getCamera(F0);if(m.isPointLight){let{camera:K0,matrix:T0}=f,g0=m.distance||K0.far;if(g0!==K0.far)K0.far=g0,K0.updateProjectionMatrix();a$.setFromMatrixPosition(m.matrixWorld),K0.position.copy(a$),uX.copy(K0.position),uX.add(DL[F0]),K0.up.copy(BL[F0]),K0.lookAt(uX),K0.updateMatrixWorld(),T0.makeTranslation(-a$.x,-a$.y,-a$.z),sU.multiplyMatrices(K0.projectionMatrix,K0.matrixWorldInverse),f._frustum.setFromProjectionMatrix(sU,K0.coordinateSystem,K0.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)Q.setRenderTarget(f.map,F0),Q.clear();else{if(F0===0)Q.setRenderTarget(f.map),Q.clear();let K0=f.getViewport(F0);Y.set(X.x*K0.x,X.y*K0.y,X.x*K0.z,X.y*K0.w),w.viewport(Y)}J=f.getFrustum(F0),P(L,M,a,m,G0,this.type)}if(f.isPointLightShadow!==!0&&this.type===yQ)_(f,M);f.needsUpdate=!1}E=this.type,z.needsUpdate=!1,Q.setRenderTarget(j,x,B)};function _(C,L){let M=$.update(k);if(H.defines.VSM_SAMPLES!==C.blurSamples)H.defines.VSM_SAMPLES=C.blurSamples,G.defines.VSM_SAMPLES=C.blurSamples,H.needsUpdate=!0,G.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new H9(K.x,K.y,{format:i7,type:f9});else if(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)C.mapPass.setSize(C.map.width,C.map.height);H.uniforms.shadow_pass.value=C.map.depthTexture,H.uniforms.resolution.value.set(C.map.width,C.map.height),H.uniforms.radius.value=C.radius,Q.setRenderTarget(C.mapPass),Q.clear(),Q.renderBufferDirect(L,null,M,H,k,null),G.uniforms.shadow_pass.value=C.mapPass.texture,G.uniforms.resolution.value.set(C.map.width,C.map.height),G.uniforms.radius.value=C.radius,Q.setRenderTarget(C.map),Q.clear(),Q.renderBufferDirect(L,null,M,G,k,null)}function I(C,L,M,j){let x=null,B=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)x=B;else if(x=M.isPointLight===!0?U:W,Q.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let w=x.uuid,v=L.uuid,y=q[w];if(y===void 0)y={},q[w]=y;let p=y[v];if(p===void 0)p=x.clone(),y[v]=p,L.addEventListener("dispose",A);x=p}if(x.visible=L.visible,x.wireframe=L.wireframe,j===yQ)x.side=L.shadowSide!==null?L.shadowSide:L.side;else x.side=L.shadowSide!==null?L.shadowSide:F[L.side];if(x.alphaMap=L.alphaMap,x.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,x.map=L.map,x.clipShadows=L.clipShadows,x.clippingPlanes=L.clippingPlanes,x.clipIntersection=L.clipIntersection,x.displacementMap=L.displacementMap,x.displacementScale=L.displacementScale,x.displacementBias=L.displacementBias,x.wireframeLinewidth=L.wireframeLinewidth,x.linewidth=L.linewidth,M.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let w=Q.properties.get(x);w.light=M}return x}function P(C,L,M,j,x,B){if(C.visible===!1)return;if(C.layers.test(x)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&B===yQ)&&(!C.frustumCulled||C.intersectsFrustum(J))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let y=$.update(C),p=C.material;if(Array.isArray(p)){let m=y.groups;for(let f=0,o=m.length;f<o;f++){let u=m[f],n=p[u.materialIndex];if(n&&n.visible){let G0=I(C,n,j,B);C.onBeforeShadow(Q,C,L,M,y,G0,u),Q.renderBufferDirect(M,null,y,G0,C,u),C.onAfterShadow(Q,C,L,M,y,G0,u)}}}else if(p.visible){let m=I(C,p,j,B);C.onBeforeShadow(Q,C,L,M,y,m,null),Q.renderBufferDirect(M,null,y,m,C,null),C.onAfterShadow(Q,C,L,M,y,m,null)}}}let v=C.children;for(let y=0,p=v.length;y<p;y++)P(v[y],L,M,j,x,B)}function A(C){C.target.removeEventListener("dispose",A);for(let M in q){let j=q[M],x=C.target.uuid;if(x in j)j[x].dispose(),delete j[x]}}}function ML(Q,$){function Z(){let h=!1,Q0=new d6,Y0=null,z0=new d6(0,0,0,0);return{setMask:function(I0){if(Y0!==I0&&!h)Q.colorMask(I0,I0,I0,I0),Y0=I0},setLocked:function(I0){h=I0},setClear:function(I0,S0,h0,k0,E6){if(E6===!0)I0*=k0,S0*=k0,h0*=k0;if(Q0.set(I0,S0,h0,k0),z0.equals(Q0)===!1)Q.clearColor(I0,S0,h0,k0),z0.copy(Q0)},reset:function(){h=!1,Y0=null,z0.set(-1,0,0,0)}}}function J(){let h=!1,Q0=!1,Y0=null,z0=null,I0=null;return{setReversed:function(S0){if(Q0!==S0){let h0=$.get("EXT_clip_control");if(S0)h0.clipControlEXT(h0.LOWER_LEFT_EXT,h0.ZERO_TO_ONE_EXT);else h0.clipControlEXT(h0.LOWER_LEFT_EXT,h0.NEGATIVE_ONE_TO_ONE_EXT);Q0=S0;let k0=I0;I0=null,this.setClear(k0)}},getReversed:function(){return Q0},setTest:function(S0){if(S0)w0(Q.DEPTH_TEST);else T6(Q.DEPTH_TEST)},setMask:function(S0){if(Y0!==S0&&!h)Q.depthMask(S0),Y0=S0},setFunc:function(S0){if(Q0)S0=FU[S0];if(z0!==S0){switch(S0){case xW:Q.depthFunc(Q.NEVER);break;case bW:Q.depthFunc(Q.ALWAYS);break;case gW:Q.depthFunc(Q.LESS);break;case H5:Q.depthFunc(Q.LEQUAL);break;case pW:Q.depthFunc(Q.EQUAL);break;case mW:Q.depthFunc(Q.GEQUAL);break;case uW:Q.depthFunc(Q.GREATER);break;case lW:Q.depthFunc(Q.NOTEQUAL);break;default:Q.depthFunc(Q.LEQUAL)}z0=S0}},setLocked:function(S0){h=S0},setClear:function(S0){if(I0!==S0){if(I0=S0,Q0)S0=1-S0;Q.clearDepth(S0)}},reset:function(){h=!1,Y0=null,z0=null,I0=null,Q0=!1}}}function K(){let h=!1,Q0=null,Y0=null,z0=null,I0=null,S0=null,h0=null,k0=null,E6=null;return{setTest:function(c0){if(!h)if(c0)w0(Q.STENCIL_TEST);else T6(Q.STENCIL_TEST)},setMask:function(c0){if(Q0!==c0&&!h)Q.stencilMask(c0),Q0=c0},setFunc:function(c0,P0,D6){if(Y0!==c0||z0!==P0||I0!==D6)Q.stencilFunc(c0,P0,D6),Y0=c0,z0=P0,I0=D6},setOp:function(c0,P0,D6){if(S0!==c0||h0!==P0||k0!==D6)Q.stencilOp(c0,P0,D6),S0=c0,h0=P0,k0=D6},setLocked:function(c0){h=c0},setClear:function(c0){if(E6!==c0)Q.clearStencil(c0),E6=c0},reset:function(){h=!1,Q0=null,Y0=null,z0=null,I0=null,S0=null,h0=null,k0=null,E6=null}}}let X=new Z,Y=new J,W=new K,U={},q=new WeakMap,N={},F={},H={},G=new WeakMap,V=[],k=null,z=!1,E=null,_=null,I=null,P=null,A=null,C=null,L=null,M=new U6(0,0,0),j=0,x=!1,B=null,w=null,v=null,y=null,p=null,m=Q.getParameter(Q.MAX_COMBINED_TEXTURE_IMAGE_UNITS),f=!1,o=0,u=Q.getParameter(Q.VERSION);if(u.indexOf("WebGL")!==-1)o=parseFloat(/^WebGL (\d)/.exec(u)[1]),f=o>=1;else if(u.indexOf("OpenGL ES")!==-1)o=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),f=o>=2;let n=null,G0={},F0=Q.getParameter(Q.SCISSOR_BOX),a=Q.getParameter(Q.VIEWPORT),K0=new d6().fromArray(F0),T0=new d6().fromArray(a);function g0(h,Q0,Y0,z0){let I0=new Uint8Array(4),S0=Q.createTexture();Q.bindTexture(h,S0),Q.texParameteri(h,Q.TEXTURE_MIN_FILTER,Q.NEAREST),Q.texParameteri(h,Q.TEXTURE_MAG_FILTER,Q.NEAREST);for(let h0=0;h0<Y0;h0++)if(h===Q.TEXTURE_3D||h===Q.TEXTURE_2D_ARRAY)Q.texImage3D(Q0,0,Q.RGBA,1,1,z0,0,Q.RGBA,Q.UNSIGNED_BYTE,I0);else Q.texImage2D(Q0+h0,0,Q.RGBA,1,1,0,Q.RGBA,Q.UNSIGNED_BYTE,I0);return S0}let n0={};n0[Q.TEXTURE_2D]=g0(Q.TEXTURE_2D,Q.TEXTURE_2D,1),n0[Q.TEXTURE_CUBE_MAP]=g0(Q.TEXTURE_CUBE_MAP,Q.TEXTURE_CUBE_MAP_POSITIVE_X,6),n0[Q.TEXTURE_2D_ARRAY]=g0(Q.TEXTURE_2D_ARRAY,Q.TEXTURE_2D_ARRAY,1,1),n0[Q.TEXTURE_3D]=g0(Q.TEXTURE_3D,Q.TEXTURE_3D,1,1),X.setClear(0,0,0,1),Y.setClear(1),W.setClear(0),w0(Q.DEPTH_TEST),Y.setFunc(H5),i0(!1),s0(q5),w0(Q.CULL_FACE),v0(d7);function w0(h){if(N[h]!==!0)Q.enable(h),N[h]=!0}function T6(h){if(N[h]!==!1)Q.disable(h),N[h]=!1}function L6(h,Q0){if(h===Q.FRAMEBUFFER){if(H[Q.DRAW_FRAMEBUFFER]===Q0&&H[Q.READ_FRAMEBUFFER]===Q0)return!1;return Q.bindFramebuffer(Q.FRAMEBUFFER,Q0),H[Q.DRAW_FRAMEBUFFER]=Q0,H[Q.READ_FRAMEBUFFER]=Q0,!0}if(H[h]===Q0)return!1;return Q.bindFramebuffer(h,Q0),H[h]=Q0,!0}function Q6(h){if(h===Q.FRAMEBUFFER)h=Q.DRAW_FRAMEBUFFER;return H[h]||null}function C6(h,Q0){let Y0=V,z0=!1;if(h){if(Y0=G.get(Q0),Y0===void 0)Y0=[],G.set(Q0,Y0);let I0=h.textures;if(Y0.length!==I0.length||Y0[0]!==Q.COLOR_ATTACHMENT0){for(let S0=0,h0=I0.length;S0<h0;S0++)Y0[S0]=Q.COLOR_ATTACHMENT0+S0;Y0.length=I0.length,z0=!0}}else if(Y0[0]!==Q.BACK)Y0[0]=Q.BACK,z0=!0;if(z0)Q.drawBuffers(Y0)}function X0(h){if(k!==h)return Q.useProgram(h),k=h,!0;return!1}let E0={[hQ]:Q.FUNC_ADD,[RW]:Q.FUNC_SUBTRACT,[kW]:Q.FUNC_REVERSE_SUBTRACT};E0[DW]=Q.MIN,E0[BW]=Q.MAX;let R0={[OW]:Q.ZERO,[MW]:Q.ONE,[_W]:Q.SRC_COLOR,[PW]:Q.SRC_ALPHA,[wW]:Q.SRC_ALPHA_SATURATE,[SW]:Q.DST_COLOR,[AW]:Q.DST_ALPHA,[IW]:Q.ONE_MINUS_SRC_COLOR,[CW]:Q.ONE_MINUS_SRC_ALPHA,[jW]:Q.ONE_MINUS_DST_COLOR,[TW]:Q.ONE_MINUS_DST_ALPHA,[vW]:Q.CONSTANT_COLOR,[yW]:Q.ONE_MINUS_CONSTANT_COLOR,[fW]:Q.CONSTANT_ALPHA,[hW]:Q.ONE_MINUS_CONSTANT_ALPHA};function v0(h,Q0,Y0,z0,I0,S0,h0,k0,E6,c0){if(h===d7){if(z===!0)T6(Q.BLEND),z=!1;return}if(z===!1)w0(Q.BLEND),z=!0;if(h!==LW){if(h!==E||c0!==x){if(_!==hQ||A!==hQ)Q.blendEquation(Q.FUNC_ADD),_=hQ,A=hQ;if(c0)switch(h){case T$:Q.blendFuncSeparate(Q.ONE,Q.ONE_MINUS_SRC_ALPHA,Q.ONE,Q.ONE_MINUS_SRC_ALPHA);break;case t8:Q.blendFunc(Q.ONE,Q.ONE);break;case N5:Q.blendFuncSeparate(Q.ZERO,Q.ONE_MINUS_SRC_COLOR,Q.ZERO,Q.ONE);break;case F5:Q.blendFuncSeparate(Q.DST_COLOR,Q.ONE_MINUS_SRC_ALPHA,Q.ZERO,Q.ONE);break;default:t0("WebGLState: Invalid blending: ",h);break}else switch(h){case T$:Q.blendFuncSeparate(Q.SRC_ALPHA,Q.ONE_MINUS_SRC_ALPHA,Q.ONE,Q.ONE_MINUS_SRC_ALPHA);break;case t8:Q.blendFuncSeparate(Q.SRC_ALPHA,Q.ONE,Q.ONE,Q.ONE);break;case N5:t0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case F5:t0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t0("WebGLState: Invalid blending: ",h);break}I=null,P=null,C=null,L=null,M.set(0,0,0),j=0,E=h,x=c0}return}if(I0=I0||Q0,S0=S0||Y0,h0=h0||z0,Q0!==_||I0!==A)Q.blendEquationSeparate(E0[Q0],E0[I0]),_=Q0,A=I0;if(Y0!==I||z0!==P||S0!==C||h0!==L)Q.blendFuncSeparate(R0[Y0],R0[z0],R0[S0],R0[h0]),I=Y0,P=z0,C=S0,L=h0;if(k0.equals(M)===!1||E6!==j)Q.blendColor(k0.r,k0.g,k0.b,E6),M.copy(k0),j=E6;E=h,x=!1}function f0(h,Q0){h.side===R8?T6(Q.CULL_FACE):w0(Q.CULL_FACE);let Y0=h.side===S8;if(Q0)Y0=!Y0;i0(Y0),h.blending===T$&&h.transparent===!1?v0(d7):v0(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),Y.setFunc(h.depthFunc),Y.setTest(h.depthTest),Y.setMask(h.depthWrite),X.setMask(h.colorWrite);let z0=h.stencilWrite;if(W.setTest(z0),z0)W.setMask(h.stencilWriteMask),W.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),W.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass);k6(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?w0(Q.SAMPLE_ALPHA_TO_COVERAGE):T6(Q.SAMPLE_ALPHA_TO_COVERAGE)}function i0(h){if(B!==h){if(h)Q.frontFace(Q.CW);else Q.frontFace(Q.CCW);B=h}}function s0(h){if(h!==VW){if(w0(Q.CULL_FACE),h!==w)if(h===q5)Q.cullFace(Q.BACK);else if(h===zW)Q.cullFace(Q.FRONT);else Q.cullFace(Q.FRONT_AND_BACK)}else T6(Q.CULL_FACE);w=h}function B6(h){if(h!==v){if(f)Q.lineWidth(h);v=h}}function k6(h,Q0,Y0){if(h){if(w0(Q.POLYGON_OFFSET_FILL),y!==Q0||p!==Y0){if(y=Q0,p=Y0,Y.getReversed())Q0=-Q0,Y0=-Y0;Q.polygonOffset(Q0,Y0)}}else T6(Q.POLYGON_OFFSET_FILL)}function v6(h){if(h)w0(Q.SCISSOR_TEST);else T6(Q.SCISSOR_TEST)}function g(h){if(h===void 0)h=Q.TEXTURE0+m-1;if(n!==h)Q.activeTexture(h),n=h}function W8(h,Q0,Y0){if(Y0===void 0)if(n===null)Y0=Q.TEXTURE0+m-1;else Y0=n;let z0=G0[Y0];if(z0===void 0)z0={type:void 0,texture:void 0},G0[Y0]=z0;if(z0.type!==h||z0.texture!==Q0){if(n!==Y0)Q.activeTexture(Y0),n=Y0;Q.bindTexture(h,Q0||n0[h]),z0.type=h,z0.texture=Q0}}function G6(){let h=G0[n];if(h!==void 0&&h.type!==void 0)Q.bindTexture(h.type,null),h.type=void 0,h.texture=void 0}function $8(){try{Q.compressedTexImage2D(...arguments)}catch(h){t0("WebGLState:",h)}}function B0(){try{Q.compressedTexImage3D(...arguments)}catch(h){t0("WebGLState:",h)}}function b6(){try{Q.texSubImage2D(...arguments)}catch(h){t0("WebGLState:",h)}}function Z6(){try{Q.texSubImage3D(...arguments)}catch(h){t0("WebGLState:",h)}}function W6(){try{Q.compressedTexSubImage2D(...arguments)}catch(h){t0("WebGLState:",h)}}function U8(){try{Q.compressedTexSubImage3D(...arguments)}catch(h){t0("WebGLState:",h)}}function S(){try{Q.texStorage2D(...arguments)}catch(h){t0("WebGLState:",h)}}function D(){try{Q.texStorage3D(...arguments)}catch(h){t0("WebGLState:",h)}}function d(){try{Q.texImage2D(...arguments)}catch(h){t0("WebGLState:",h)}}function U0(){try{Q.texImage3D(...arguments)}catch(h){t0("WebGLState:",h)}}function J0(h){if(F[h]!==void 0)return F[h];else return Q.getParameter(h)}function L0(h,Q0){if(F[h]!==Q0)Q.pixelStorei(h,Q0),F[h]=Q0}function O0(h){if(K0.equals(h)===!1)Q.scissor(h.x,h.y,h.z,h.w),K0.copy(h)}function t(h){if(T0.equals(h)===!1)Q.viewport(h.x,h.y,h.z,h.w),T0.copy(h)}function $0(h,Q0){let Y0=q.get(Q0);if(Y0===void 0)Y0=new WeakMap,q.set(Q0,Y0);let z0=Y0.get(h);if(z0===void 0)z0=Q.getUniformBlockIndex(Q0,h.name),Q.uniformBlockBinding(Q0,z0,z0),Y0.set(h,z0)}function D0(h,Q0,Y0){let I0=q.get(Q0).get(h);if(U[I0]!==Y0)Q.bindBufferBase(Q.UNIFORM_BUFFER,I0,Y0),U[I0]=Y0}function o0(){Q.disable(Q.BLEND),Q.disable(Q.CULL_FACE),Q.disable(Q.DEPTH_TEST),Q.disable(Q.POLYGON_OFFSET_FILL),Q.disable(Q.SCISSOR_TEST),Q.disable(Q.STENCIL_TEST),Q.disable(Q.SAMPLE_ALPHA_TO_COVERAGE),Q.blendEquation(Q.FUNC_ADD),Q.blendFunc(Q.ONE,Q.ZERO),Q.blendFuncSeparate(Q.ONE,Q.ZERO,Q.ONE,Q.ZERO),Q.blendColor(0,0,0,0),Q.colorMask(!0,!0,!0,!0),Q.clearColor(0,0,0,0),Q.depthMask(!0),Q.depthFunc(Q.LESS),Y.setReversed(!1),Q.clearDepth(1),Q.stencilMask(4294967295),Q.stencilFunc(Q.ALWAYS,0,4294967295),Q.stencilOp(Q.KEEP,Q.KEEP,Q.KEEP),Q.clearStencil(0),Q.cullFace(Q.BACK),Q.frontFace(Q.CCW),Q.polygonOffset(0,0),Q.activeTexture(Q.TEXTURE0),Q.bindFramebuffer(Q.FRAMEBUFFER,null),Q.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null),Q.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Q.useProgram(null),Q.lineWidth(1),Q.scissor(0,0,Q.canvas.width,Q.canvas.height),Q.viewport(0,0,Q.canvas.width,Q.canvas.height),Q.pixelStorei(Q.PACK_ALIGNMENT,4),Q.pixelStorei(Q.UNPACK_ALIGNMENT,4),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,!1),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),Q.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q.BROWSER_DEFAULT_WEBGL),Q.pixelStorei(Q.PACK_ROW_LENGTH,0),Q.pixelStorei(Q.PACK_SKIP_PIXELS,0),Q.pixelStorei(Q.PACK_SKIP_ROWS,0),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,0),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,0),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,0),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,0),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,0),N={},F={},n=null,G0={},H={},U={},G=new WeakMap,V=[],k=null,z=!1,E=null,_=null,I=null,P=null,A=null,C=null,L=null,M=new U6(0,0,0),j=0,x=!1,B=null,w=null,v=null,y=null,p=null,K0.set(0,0,Q.canvas.width,Q.canvas.height),T0.set(0,0,Q.canvas.width,Q.canvas.height),X.reset(),Y.reset(),W.reset()}return{buffers:{color:X,depth:Y,stencil:W},enable:w0,disable:T6,bindFramebuffer:L6,getBoundFramebuffer:Q6,drawBuffers:C6,useProgram:X0,setBlending:v0,setMaterial:f0,setFlipSided:i0,setCullFace:s0,setLineWidth:B6,setPolygonOffset:k6,setScissorTest:v6,activeTexture:g,bindTexture:W8,unbindTexture:G6,compressedTexImage2D:$8,compressedTexImage3D:B0,texImage2D:d,texImage3D:U0,pixelStorei:L0,getParameter:J0,updateUBOMapping:$0,uniformBlockBinding:D0,texStorage2D:S,texStorage3D:D,texSubImage2D:b6,texSubImage3D:Z6,compressedTexSubImage2D:W6,compressedTexSubImage3D:U8,scissor:O0,viewport:t,reset:o0}}function _L(Q,$,Z,J,K,X,Y){let W=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new e,N=new WeakMap,F=new Set,H,G=new WeakMap,V=new Set,k=new FinalizationRegistry((S)=>V.delete(S)),z=!1;try{z=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function E(S,D){return z?new OffscreenCanvas(S,D):M$("canvas")}function _(S,D,d){let U0=1,J0=U8(S);if(J0.width>d||J0.height>d)U0=d/Math.max(J0.width,J0.height);if(U0<1)if(typeof HTMLImageElement!=="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&S instanceof VideoFrame){let L0=Math.floor(U0*J0.width),O0=Math.floor(U0*J0.height);if(H===void 0)H=E(L0,O0);let t=D?E(L0,O0):H;return t.width=L0,t.height=O0,t.getContext("2d").drawImage(S,0,0,L0,O0),$6("WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+L0+"x"+O0+")."),t}else{if("data"in S)$6("WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return S}return S}function I(S){if(S.type===q9&&($.has("OES_texture_float_linear")===!1||$.has("EXT_color_buffer_float")===!1))return!1;return S.generateMipmaps}function P(S){Q.generateMipmap(S)}function A(S){if(S.isWebGLCubeRenderTarget)return Q.TEXTURE_CUBE_MAP;if(S.isWebGL3DRenderTarget)return Q.TEXTURE_3D;if(S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture)return Q.TEXTURE_2D_ARRAY;return Q.TEXTURE_2D}function C(S,D,d,U0,J0,L0=!1){if(S!==null){if(Q[S]!==void 0)return Q[S];$6("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let O0;if(U0){if(O0=$.get("EXT_texture_norm16"),!O0)$6("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let t=D;if(D===Q.RED){if(d===Q.FLOAT)t=Q.R32F;if(d===Q.HALF_FLOAT)t=Q.R16F;if(d===Q.UNSIGNED_BYTE)t=Q.R8;if(d===Q.UNSIGNED_SHORT&&O0)t=O0.R16_EXT;if(d===Q.SHORT&&O0)t=O0.R16_SNORM_EXT}if(D===Q.RED_INTEGER){if(d===Q.UNSIGNED_BYTE)t=Q.R8UI;if(d===Q.UNSIGNED_SHORT)t=Q.R16UI;if(d===Q.UNSIGNED_INT)t=Q.R32UI;if(d===Q.BYTE)t=Q.R8I;if(d===Q.SHORT)t=Q.R16I;if(d===Q.INT)t=Q.R32I}if(D===Q.RG){if(d===Q.FLOAT)t=Q.RG32F;if(d===Q.HALF_FLOAT)t=Q.RG16F;if(d===Q.UNSIGNED_BYTE)t=Q.RG8;if(d===Q.UNSIGNED_SHORT&&O0)t=O0.RG16_EXT;if(d===Q.SHORT&&O0)t=O0.RG16_SNORM_EXT}if(D===Q.RG_INTEGER){if(d===Q.UNSIGNED_BYTE)t=Q.RG8UI;if(d===Q.UNSIGNED_SHORT)t=Q.RG16UI;if(d===Q.UNSIGNED_INT)t=Q.RG32UI;if(d===Q.BYTE)t=Q.RG8I;if(d===Q.SHORT)t=Q.RG16I;if(d===Q.INT)t=Q.RG32I}if(D===Q.RGB_INTEGER){if(d===Q.UNSIGNED_BYTE)t=Q.RGB8UI;if(d===Q.UNSIGNED_SHORT)t=Q.RGB16UI;if(d===Q.UNSIGNED_INT)t=Q.RGB32UI;if(d===Q.BYTE)t=Q.RGB8I;if(d===Q.SHORT)t=Q.RGB16I;if(d===Q.INT)t=Q.RGB32I}if(D===Q.RGBA_INTEGER){if(d===Q.UNSIGNED_BYTE)t=Q.RGBA8UI;if(d===Q.UNSIGNED_SHORT)t=Q.RGBA16UI;if(d===Q.UNSIGNED_INT)t=Q.RGBA32UI;if(d===Q.BYTE)t=Q.RGBA8I;if(d===Q.SHORT)t=Q.RGBA16I;if(d===Q.INT)t=Q.RGBA32I}if(D===Q.RGB){if(d===Q.UNSIGNED_SHORT&&O0)t=O0.RGB16_EXT;if(d===Q.SHORT&&O0)t=O0.RGB16_SNORM_EXT;if(d===Q.UNSIGNED_INT_5_9_9_9_REV)t=Q.RGB9_E5;if(d===Q.UNSIGNED_INT_10F_11F_11F_REV)t=Q.R11F_G11F_B10F}if(D===Q.RGBA){let $0=L0?KX:I6.getTransfer(J0);if(d===Q.FLOAT)t=Q.RGBA32F;if(d===Q.HALF_FLOAT)t=Q.RGBA16F;if(d===Q.UNSIGNED_BYTE)t=$0===u6?Q.SRGB8_ALPHA8:Q.RGBA8;if(d===Q.UNSIGNED_SHORT&&O0)t=O0.RGBA16_EXT;if(d===Q.SHORT&&O0)t=O0.RGBA16_SNORM_EXT;if(d===Q.UNSIGNED_SHORT_4_4_4_4)t=Q.RGBA4;if(d===Q.UNSIGNED_SHORT_5_5_5_1)t=Q.RGB5_A1}if(t===Q.R16F||t===Q.R32F||t===Q.RG16F||t===Q.RG32F||t===Q.RGBA16F||t===Q.RGBA32F)$.get("EXT_color_buffer_float");return t}function L(S,D){let d;if(S){if(D===null||D===R7||D===s7)d=Q.DEPTH24_STENCIL8;else if(D===q9)d=Q.DEPTH32F_STENCIL8;else if(D===y$)d=Q.DEPTH24_STENCIL8,$6("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(D===null||D===R7||D===s7)d=Q.DEPTH_COMPONENT24;else if(D===q9)d=Q.DEPTH_COMPONENT32F;else if(D===y$)d=Q.DEPTH_COMPONENT16;return d}function M(S,D){if(I(S)===!0||S.isFramebufferTexture&&S.minFilter!==e8&&S.minFilter!==U9)return Math.log2(Math.max(D.width,D.height))+1;else if(S.mipmaps.length>0)return S.mipmaps.length;else if(S.isCompressedTexture&&Array.isArray(S.image))return D.mipmaps.length;else return 1}function j(S){let D=new WeakRef(S);J.get(S).__ref=D,V.add(D),k.register(S,D,D)}function x(S){let D=J.get(S).__ref;if(D===void 0)return;V.delete(D),k.unregister(D)}function B(S){v(S.target)}function w(S){y(S.target)}function v(S){if(S.removeEventListener("dispose",B),x(S),m(S),S.isVideoTexture)N.delete(S);if(S.isHTMLTexture)F.delete(S)}function y(S){S.removeEventListener("dispose",w),x(S),o(S)}function p(){for(let S of V){let D=S.deref();if(D===void 0)continue;if(D.isRenderTarget===!0)y(D);else v(D)}V.clear(),F.clear()}function m(S){let D=J.get(S);if(D.__webglInit===void 0)return;let d=S.source,U0=G.get(d);if(U0){let J0=U0[D.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)f(S);if(Object.keys(U0).length===0)G.delete(d)}J.remove(S)}function f(S){let D=J.get(S);Q.deleteTexture(D.__webglTexture);let d=S.source,U0=G.get(d);delete U0[D.__cacheKey],Y.memory.textures--}function o(S){let D=J.get(S);if(D.__depthDisposeCallback)D.__depthDisposeCallback();let d=S.depthTexture;if(d&&d.renderTarget===S)v(d);if(S.isWebGLCubeRenderTarget)for(let J0=0;J0<6;J0++){if(Array.isArray(D.__webglFramebuffer[J0]))for(let L0=0;L0<D.__webglFramebuffer[J0].length;L0++)Q.deleteFramebuffer(D.__webglFramebuffer[J0][L0]);else Q.deleteFramebuffer(D.__webglFramebuffer[J0]);if(D.__webglDepthbuffer)Q.deleteRenderbuffer(D.__webglDepthbuffer[J0])}else{if(Array.isArray(D.__webglFramebuffer))for(let J0=0;J0<D.__webglFramebuffer.length;J0++)Q.deleteFramebuffer(D.__webglFramebuffer[J0]);else Q.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer)Q.deleteRenderbuffer(D.__webglDepthbuffer);if(D.__webglMultisampledFramebuffer)Q.deleteFramebuffer(D.__webglMultisampledFramebuffer);if(D.__webglColorRenderbuffer){for(let J0=0;J0<D.__webglColorRenderbuffer.length;J0++)if(D.__webglColorRenderbuffer[J0])Q.deleteRenderbuffer(D.__webglColorRenderbuffer[J0])}if(D.__webglDepthRenderbuffer)Q.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let U0=S.textures;for(let J0=0,L0=U0.length;J0<L0;J0++){let O0=J.get(U0[J0]);if(O0.__webglTexture)Q.deleteTexture(O0.__webglTexture),Y.memory.textures--;J.remove(U0[J0])}J.remove(S)}let u=0;function n(){u=0}function G0(){return u}function F0(S){u=S}function a(){let S=u;if(S>=K.maxTextures)$6("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+K.maxTextures);return u+=1,S}function K0(S){let D=[];return D.push(S.wrapS),D.push(S.wrapT),D.push(S.wrapR||0),D.push(S.magFilter),D.push(S.minFilter),D.push(S.anisotropy),D.push(S.internalFormat),D.push(S.format),D.push(S.type),D.push(S.generateMipmaps),D.push(S.mipmapsAutoUpdate),D.push(S.premultiplyAlpha),D.push(S.flipY),D.push(S.unpackAlignment),D.push(S.colorSpace),D.join()}function T0(S,D){let d=J.get(S);if(S.isVideoTexture)Z6(S);if(S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&d.__version!==S.version){let U0=S.image;if(U0===null)$6("WebGLRenderer: Texture marked for update but no image data found.");else if(U0.complete===!1)$6("WebGLRenderer: Texture marked for update but image is incomplete");else{v0(d,S,D);return}}else if(S.isExternalTexture)d.__webglTexture=S.sourceTexture?S.sourceTexture:null;Z.bindTexture(Q.TEXTURE_2D,d.__webglTexture,Q.TEXTURE0+D)}function g0(S,D){let d=J.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&d.__version!==S.version){v0(d,S,D);return}else if(S.isExternalTexture)d.__webglTexture=S.sourceTexture?S.sourceTexture:null;Z.bindTexture(Q.TEXTURE_2D_ARRAY,d.__webglTexture,Q.TEXTURE0+D)}function n0(S,D){let d=J.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&d.__version!==S.version){v0(d,S,D);return}Z.bindTexture(Q.TEXTURE_3D,d.__webglTexture,Q.TEXTURE0+D)}function w0(S,D){let d=J.get(S);if(S.version>0&&d.__version!==S.version){f0(d,S,D);return}Z.bindTexture(Q.TEXTURE_CUBE_MAP,d.__webglTexture,Q.TEXTURE0+D)}let T6={[v$]:Q.REPEAT,[$J]:Q.CLAMP_TO_EDGE,[nW]:Q.MIRRORED_REPEAT},L6={[e8]:Q.NEAREST,[ZJ]:Q.NEAREST_MIPMAP_NEAREST,[k5]:Q.NEAREST_MIPMAP_LINEAR,[U9]:Q.LINEAR,[iW]:Q.LINEAR_MIPMAP_NEAREST,[xQ]:Q.LINEAR_MIPMAP_LINEAR},Q6={[JU]:Q.NEVER,[WX]:Q.ALWAYS,[KU]:Q.LESS,[XX]:Q.LEQUAL,[XU]:Q.EQUAL,[YX]:Q.GEQUAL,[YU]:Q.GREATER,[WU]:Q.NOTEQUAL};function C6(S,D){let{magFilter:d,minFilter:U0}=D;if(D.type===q9&&D.format!==n7&&D.format!==K7&&$.has("OES_texture_float_linear")===!1){if(d!==e8||U0!==e8&&U0!==ZJ)v9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");d=e8,U0=U0!==e8&&U0!==U9&&D.mipmaps.length>0?ZJ:e8}if(Q.texParameteri(S,Q.TEXTURE_WRAP_S,T6[D.wrapS]),Q.texParameteri(S,Q.TEXTURE_WRAP_T,T6[D.wrapT]),S===Q.TEXTURE_3D||S===Q.TEXTURE_2D_ARRAY)Q.texParameteri(S,Q.TEXTURE_WRAP_R,T6[D.wrapR]);if(Q.texParameteri(S,Q.TEXTURE_MAG_FILTER,L6[d]),Q.texParameteri(S,Q.TEXTURE_MIN_FILTER,L6[U0]),D.compareFunction)Q.texParameteri(S,Q.TEXTURE_COMPARE_MODE,Q.COMPARE_REF_TO_TEXTURE),Q.texParameteri(S,Q.TEXTURE_COMPARE_FUNC,Q6[D.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===e8)return;if(D.minFilter!==k5&&D.minFilter!==xQ)return;if(D.type===q9&&$.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||J.get(D).__currentAnisotropy){let J0=$.get("EXT_texture_filter_anisotropic");Q.texParameterf(S,J0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,K.getMaxAnisotropy())),J.get(D).__currentAnisotropy=D.anisotropy}}}function X0(S,D){let d=!1;if(S.__webglInit===void 0)S.__webglInit=!0,D.addEventListener("dispose",B),j(D);let U0=D.source,J0=G.get(U0);if(J0===void 0)J0={},G.set(U0,J0);let L0=K0(D);if(L0!==S.__cacheKey){if(J0[L0]===void 0)J0[L0]={texture:Q.createTexture(),usedTimes:0},Y.memory.textures++,d=!0;J0[L0].usedTimes++;let O0=J0[S.__cacheKey];if(O0!==void 0){if(J0[S.__cacheKey].usedTimes--,O0.usedTimes===0)f(D)}S.__cacheKey=L0,S.__webglTexture=J0[L0].texture}return d}function E0(S,D,d){return Math.floor(Math.floor(S/d)/D)}function R0(S,D,d,U0){let L0=S.updateRanges;if(L0.length===0)Z.texSubImage2D(Q.TEXTURE_2D,0,0,0,D.width,D.height,d,U0,D.data);else{L0.sort((o0,h)=>o0.start-h.start);let O0=0;for(let o0=1;o0<L0.length;o0++){let h=L0[O0],Q0=L0[o0],Y0=h.start+h.count,z0=E0(Q0.start,D.width,4),I0=E0(h.start,D.width,4);if(Q0.start<=Y0+1&&z0===I0&&E0(Q0.start+Q0.count-1,D.width,4)===z0)h.count=Math.max(h.count,Q0.start+Q0.count-h.start);else++O0,L0[O0]=Q0}L0.length=O0+1;let t=Z.getParameter(Q.UNPACK_ROW_LENGTH),$0=Z.getParameter(Q.UNPACK_SKIP_PIXELS),D0=Z.getParameter(Q.UNPACK_SKIP_ROWS);Z.pixelStorei(Q.UNPACK_ROW_LENGTH,D.width);for(let o0=0,h=L0.length;o0<h;o0++){let Q0=L0[o0],Y0=Math.floor(Q0.start/4),z0=Math.ceil(Q0.count/4),I0=Y0%D.width,S0=Math.floor(Y0/D.width),h0=z0,k0=1;Z.pixelStorei(Q.UNPACK_SKIP_PIXELS,I0),Z.pixelStorei(Q.UNPACK_SKIP_ROWS,S0),Z.texSubImage2D(Q.TEXTURE_2D,0,I0,S0,h0,1,d,U0,D.data)}S.clearUpdateRanges(),Z.pixelStorei(Q.UNPACK_ROW_LENGTH,t),Z.pixelStorei(Q.UNPACK_SKIP_PIXELS,$0),Z.pixelStorei(Q.UNPACK_SKIP_ROWS,D0)}}function v0(S,D,d){let U0=Q.TEXTURE_2D;if(D.isDataArrayTexture||D.isCompressedArrayTexture)U0=Q.TEXTURE_2D_ARRAY;if(D.isData3DTexture)U0=Q.TEXTURE_3D;let J0=X0(S,D),L0=D.source;Z.bindTexture(U0,S.__webglTexture,Q.TEXTURE0+d);let O0=J.get(L0);if(L0.version!==O0.__version||J0===!0){if(Z.activeTexture(Q.TEXTURE0+d),(typeof ImageBitmap!=="undefined"&&D.image instanceof ImageBitmap)===!1){let k0=I6.getPrimaries(I6.workingColorSpace),E6=D.colorSpace===o7?null:I6.getPrimaries(D.colorSpace),c0=D.colorSpace===o7||k0===E6?Q.NONE:Q.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,D.flipY),Z.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Z.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL,c0)}Z.pixelStorei(Q.UNPACK_ALIGNMENT,D.unpackAlignment);let $0=_(D.image,!1,K.maxTextureSize);$0=W6(D,$0);let D0=X.convert(D.format,D.colorSpace),o0=X.convert(D.type),h=C(D.internalFormat,D0,o0,D.normalized,D.colorSpace,D.isVideoTexture);C6(U0,D);let Q0,Y0=D.mipmaps,z0=D.isVideoTexture!==!0,I0=O0.__version===void 0||J0===!0,S0=L0.dataReady,h0=M(D,$0);if(D.isDepthTexture){if(h=L(D.format===K7,D.type),I0)if(z0)Z.texStorage2D(Q.TEXTURE_2D,1,h,$0.width,$0.height);else Z.texImage2D(Q.TEXTURE_2D,0,h,$0.width,$0.height,0,D0,o0,null)}else if(D.isDataTexture)if(Y0.length>0){if(z0&&I0)Z.texStorage2D(Q.TEXTURE_2D,h0,h,Y0[0].width,Y0[0].height);for(let k0=0,E6=Y0.length;k0<E6;k0++)if(Q0=Y0[k0],z0){if(S0)Z.texSubImage2D(Q.TEXTURE_2D,k0,0,0,Q0.width,Q0.height,D0,o0,Q0.data)}else Z.texImage2D(Q.TEXTURE_2D,k0,h,Q0.width,Q0.height,0,D0,o0,Q0.data);D.generateMipmaps=!1}else if(z0){if(I0)Z.texStorage2D(Q.TEXTURE_2D,h0,h,$0.width,$0.height);if(S0)R0(D,$0,D0,o0)}else Z.texImage2D(Q.TEXTURE_2D,0,h,$0.width,$0.height,0,D0,o0,$0.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){if(z0&&I0)Z.texStorage3D(Q.TEXTURE_2D_ARRAY,h0,h,Y0[0].width,Y0[0].height,$0.depth);for(let k0=0,E6=Y0.length;k0<E6;k0++)if(Q0=Y0[k0],D.format!==J7)if(D0!==null)if(z0){if(S0)if(D.layerUpdates.size>0){let c0=pX(Q0.width,Q0.height,D.format,D.type);for(let P0 of D.layerUpdates){let D6=Q0.data.subarray(P0*c0/Q0.data.BYTES_PER_ELEMENT,(P0+1)*c0/Q0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(Q.TEXTURE_2D_ARRAY,k0,0,0,P0,Q0.width,Q0.height,1,D0,D6)}}else Z.compressedTexSubImage3D(Q.TEXTURE_2D_ARRAY,k0,0,0,0,Q0.width,Q0.height,$0.depth,D0,Q0.data)}else Z.compressedTexImage3D(Q.TEXTURE_2D_ARRAY,k0,h,Q0.width,Q0.height,$0.depth,0,Q0.data,0,0);else $6("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(z0){if(S0)Z.texSubImage3D(Q.TEXTURE_2D_ARRAY,k0,0,0,0,Q0.width,Q0.height,$0.depth,D0,o0,Q0.data)}else Z.texImage3D(Q.TEXTURE_2D_ARRAY,k0,h,Q0.width,Q0.height,$0.depth,0,D0,o0,Q0.data);if(D.layerUpdates.size>0)D.clearLayerUpdates()}else{if(z0&&I0)Z.texStorage2D(Q.TEXTURE_2D,h0,h,Y0[0].width,Y0[0].height);for(let k0=0,E6=Y0.length;k0<E6;k0++)if(Q0=Y0[k0],D.format!==J7)if(D0!==null)if(z0){if(S0)Z.compressedTexSubImage2D(Q.TEXTURE_2D,k0,0,0,Q0.width,Q0.height,D0,Q0.data)}else Z.compressedTexImage2D(Q.TEXTURE_2D,k0,h,Q0.width,Q0.height,0,Q0.data);else $6("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(z0){if(S0)Z.texSubImage2D(Q.TEXTURE_2D,k0,0,0,Q0.width,Q0.height,D0,o0,Q0.data)}else Z.texImage2D(Q.TEXTURE_2D,k0,h,Q0.width,Q0.height,0,D0,o0,Q0.data)}else if(D.isDataArrayTexture)if(z0){if(I0)Z.texStorage3D(Q.TEXTURE_2D_ARRAY,h0,h,$0.width,$0.height,$0.depth);if(S0)if(D.layerUpdates.size>0){let k0=pX($0.width,$0.height,D.format,D.type);for(let E6 of D.layerUpdates){let c0=$0.data.subarray(E6*k0/$0.data.BYTES_PER_ELEMENT,(E6+1)*k0/$0.data.BYTES_PER_ELEMENT);Z.texSubImage3D(Q.TEXTURE_2D_ARRAY,0,0,0,E6,$0.width,$0.height,1,D0,o0,c0)}D.clearLayerUpdates()}else Z.texSubImage3D(Q.TEXTURE_2D_ARRAY,0,0,0,0,$0.width,$0.height,$0.depth,D0,o0,$0.data)}else Z.texImage3D(Q.TEXTURE_2D_ARRAY,0,h,$0.width,$0.height,$0.depth,0,D0,o0,$0.data);else if(D.isData3DTexture)if(z0){if(I0)Z.texStorage3D(Q.TEXTURE_3D,h0,h,$0.width,$0.height,$0.depth);if(S0)Z.texSubImage3D(Q.TEXTURE_3D,0,0,0,0,$0.width,$0.height,$0.depth,D0,o0,$0.data)}else Z.texImage3D(Q.TEXTURE_3D,0,h,$0.width,$0.height,$0.depth,0,D0,o0,$0.data);else if(D.isFramebufferTexture){if(I0)if(z0)Z.texStorage2D(Q.TEXTURE_2D,h0,h,$0.width,$0.height);else{let{width:k0,height:E6}=$0;for(let c0=0;c0<h0;c0++)Z.texImage2D(Q.TEXTURE_2D,c0,h,k0,E6,0,D0,o0,null),k0>>=1,E6>>=1}}else if(D.isHTMLTexture){if(typeof Q.texElementSubImage2D==="function"){let k0=Q.canvas;if(k0.getAttribute("content")!=="drawable")k0.setAttribute("content","drawable");if(!$0.hasAttribute("drawable"))$0.setAttribute("drawable","");if($0.parentNode!==k0){k0.appendChild($0),F.add(D),k0.onpaint=(D6)=>{let J8=D6.changedElements;for(let X9 of F)if(J8.includes(X9.image))X9.needsUpdate=!0},k0.requestPaint();return}let E6;try{E6=k0.getElementImageDefaultSize($0)}catch(D6){if(D6.name!=="InvalidStateError")throw D6;k0.requestPaint();return}let c0=Math.ceil(E6.width),P0=Math.ceil(E6.height);if(c0===0||P0===0)return;if(I0||S.__width!==c0||S.__height!==P0)Z.texImage2D(Q.TEXTURE_2D,0,Q.RGBA8,c0,P0,0,Q.RGBA,Q.UNSIGNED_BYTE,null),S.__width=c0,S.__height=P0;Q.texElementSubImage2D(Q.TEXTURE_2D,0,0,0,$0,{width:c0,height:P0}),Q.texParameteri(Q.TEXTURE_2D,Q.TEXTURE_MIN_FILTER,Q.LINEAR),Q.texParameteri(Q.TEXTURE_2D,Q.TEXTURE_WRAP_S,Q.CLAMP_TO_EDGE),Q.texParameteri(Q.TEXTURE_2D,Q.TEXTURE_WRAP_T,Q.CLAMP_TO_EDGE)}}else if(Y0.length>0){if(z0&&I0){let k0=U8(Y0[0]);Z.texStorage2D(Q.TEXTURE_2D,h0,h,k0.width,k0.height)}for(let k0=0,E6=Y0.length;k0<E6;k0++)if(Q0=Y0[k0],z0){if(S0)Z.texSubImage2D(Q.TEXTURE_2D,k0,0,0,D0,o0,Q0)}else Z.texImage2D(Q.TEXTURE_2D,k0,h,D0,o0,Q0);D.generateMipmaps=!1}else if(z0){if(I0){let k0=U8($0);Z.texStorage2D(Q.TEXTURE_2D,h0,h,k0.width,k0.height)}if(S0)Z.texSubImage2D(Q.TEXTURE_2D,0,0,0,D0,o0,$0)}else Z.texImage2D(Q.TEXTURE_2D,0,h,D0,o0,$0);if(I(D)&&D.mipmapsAutoUpdate===!0)P(U0);if(O0.__version=L0.version,D.onUpdate)D.onUpdate(D)}S.__version=D.version}function f0(S,D,d){if(D.image.length!==6)return;let U0=X0(S,D),J0=D.source;Z.bindTexture(Q.TEXTURE_CUBE_MAP,S.__webglTexture,Q.TEXTURE0+d);let L0=J.get(J0);if(J0.version!==L0.__version||U0===!0){Z.activeTexture(Q.TEXTURE0+d);let O0=I6.getPrimaries(I6.workingColorSpace),t=D.colorSpace===o7?null:I6.getPrimaries(D.colorSpace),$0=D.colorSpace===o7||O0===t?Q.NONE:Q.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,D.flipY),Z.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Z.pixelStorei(Q.UNPACK_ALIGNMENT,D.unpackAlignment),Z.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL,$0);let D0=D.isCompressedTexture||D.image[0].isCompressedTexture,o0=D.image[0]&&D.image[0].isDataTexture,h=[];for(let P0=0;P0<6;P0++){if(!D0&&!o0)h[P0]=_(D.image[P0],!0,K.maxCubemapSize);else h[P0]=o0?D.image[P0].image:D.image[P0];h[P0]=W6(D,h[P0])}let Q0=h[0],Y0=X.convert(D.format,D.colorSpace),z0=X.convert(D.type),I0=C(D.internalFormat,Y0,z0,D.normalized,D.colorSpace),S0=D.isVideoTexture!==!0,h0=L0.__version===void 0||U0===!0,k0=J0.dataReady,E6=M(D,Q0);C6(Q.TEXTURE_CUBE_MAP,D);let c0;if(D.isDepthTexture){if(I0=L(D.format===K7,D.type),h0)if(S0)Z.texStorage2D(Q.TEXTURE_CUBE_MAP,1,I0,Q0.width,Q0.height);else for(let P0=0;P0<6;P0++)Z.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,I0,Q0.width,Q0.height,0,Y0,z0,null)}else if(D0){if(S0&&h0)Z.texStorage2D(Q.TEXTURE_CUBE_MAP,E6,I0,Q0.width,Q0.height);for(let P0=0;P0<6;P0++){c0=h[P0].mipmaps;for(let D6=0;D6<c0.length;D6++){let J8=c0[D6];if(D.format!==J7)if(Y0!==null)if(S0){if(k0)Z.compressedTexSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,D6,0,0,J8.width,J8.height,Y0,J8.data)}else Z.compressedTexImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,D6,I0,J8.width,J8.height,0,J8.data);else $6("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(S0){if(k0)Z.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,D6,0,0,J8.width,J8.height,Y0,z0,J8.data)}else Z.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,D6,I0,J8.width,J8.height,0,Y0,z0,J8.data)}}}else{if(c0=D.mipmaps,S0&&h0){if(c0.length>0)E6++;let P0=U8(h[0]);Z.texStorage2D(Q.TEXTURE_CUBE_MAP,E6,I0,P0.width,P0.height)}for(let P0=0;P0<6;P0++)if(o0){if(S0){if(k0)Z.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,0,0,h[P0].width,h[P0].height,Y0,z0,h[P0].data)}else Z.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,I0,h[P0].width,h[P0].height,0,Y0,z0,h[P0].data);for(let D6=0;D6<c0.length;D6++){let X9=c0[D6].image[P0].image;if(S0){if(k0)Z.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,D6+1,0,0,X9.width,X9.height,Y0,z0,X9.data)}else Z.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,D6+1,I0,X9.width,X9.height,0,Y0,z0,X9.data)}}else{if(S0){if(k0)Z.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,0,0,Y0,z0,h[P0])}else Z.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0,I0,Y0,z0,h[P0]);for(let D6=0;D6<c0.length;D6++){let J8=c0[D6];if(S0){if(k0)Z.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,D6+1,0,0,Y0,z0,J8.image[P0])}else Z.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+P0,D6+1,I0,Y0,z0,J8.image[P0])}}}if(I(D)&&D.mipmapsAutoUpdate===!0)P(Q.TEXTURE_CUBE_MAP);if(L0.__version=J0.version,D.onUpdate)D.onUpdate(D)}S.__version=D.version}function i0(S,D,d,U0,J0,L0){let O0=X.convert(d.format,d.colorSpace),t=X.convert(d.type),$0=C(d.internalFormat,O0,t,d.normalized,d.colorSpace),D0=J.get(D),o0=J.get(d);if(o0.__renderTarget=D,!D0.__hasExternalTextures){let h=Math.max(1,D.width>>L0),Q0=Math.max(1,D.height>>L0);if(J0===Q.TEXTURE_3D||J0===Q.TEXTURE_2D_ARRAY)Z.texImage3D(J0,L0,$0,h,Q0,D.depth,0,O0,t,null);else Z.texImage2D(J0,L0,$0,h,Q0,0,O0,t,null)}if(Z.bindFramebuffer(Q.FRAMEBUFFER,S),b6(D))W.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER,U0,J0,o0.__webglTexture,0,B0(D));else if(J0===Q.TEXTURE_2D||J0>=Q.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=Q.TEXTURE_CUBE_MAP_NEGATIVE_Z)Q.framebufferTexture2D(Q.FRAMEBUFFER,U0,J0,o0.__webglTexture,L0);Z.bindFramebuffer(Q.FRAMEBUFFER,null)}function s0(S,D,d){if(Q.bindRenderbuffer(Q.RENDERBUFFER,S),D.depthBuffer){let U0=D.depthTexture,J0=U0&&U0.isDepthTexture?U0.type:null,L0=L(D.stencilBuffer,J0),O0=D.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT;if(b6(D))W.renderbufferStorageMultisampleEXT(Q.RENDERBUFFER,B0(D),L0,D.width,D.height);else if(d)Q.renderbufferStorageMultisample(Q.RENDERBUFFER,B0(D),L0,D.width,D.height);else Q.renderbufferStorage(Q.RENDERBUFFER,L0,D.width,D.height);Q.framebufferRenderbuffer(Q.FRAMEBUFFER,O0,Q.RENDERBUFFER,S)}else{let U0=D.textures;for(let J0=0;J0<U0.length;J0++){let L0=U0[J0],O0=X.convert(L0.format,L0.colorSpace),t=X.convert(L0.type),$0=C(L0.internalFormat,O0,t,L0.normalized,L0.colorSpace);if(b6(D))W.renderbufferStorageMultisampleEXT(Q.RENDERBUFFER,B0(D),$0,D.width,D.height);else if(d)Q.renderbufferStorageMultisample(Q.RENDERBUFFER,B0(D),$0,D.width,D.height);else Q.renderbufferStorage(Q.RENDERBUFFER,$0,D.width,D.height)}}Q.bindRenderbuffer(Q.RENDERBUFFER,null)}function B6(S,D,d){let U0=D.isWebGLCubeRenderTarget===!0;if(Z.bindFramebuffer(Q.FRAMEBUFFER,S),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J0=J.get(D.depthTexture);J0.__renderTarget=D;let L0=U0?D.depthTexture.image[0]:D.depthTexture.image;if(!J0.__webglTexture||L0.width!==D.width||L0.height!==D.height)L0.width=D.width,L0.height=D.height,D.depthTexture.needsUpdate=!0;if(U0)w0(D.depthTexture,0);else T0(D.depthTexture,0);let O0=J0.__webglTexture,t=B0(D),$0=U0?Q.TEXTURE_CUBE_MAP_POSITIVE_X+d:Q.TEXTURE_2D,D0=D.depthTexture.format===K7?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT;if(D.depthTexture.format===n7)if(b6(D))W.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER,D0,$0,O0,0,t);else Q.framebufferTexture2D(Q.FRAMEBUFFER,D0,$0,O0,0);else if(D.depthTexture.format===K7)if(b6(D))W.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER,D0,$0,O0,0,t);else Q.framebufferTexture2D(Q.FRAMEBUFFER,D0,$0,O0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function k6(S){let D=J.get(S),d=S.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==S.depthTexture){let U0=S.depthTexture;if(D.__depthDisposeCallback)D.__depthDisposeCallback();if(U0){let J0=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,U0.removeEventListener("dispose",J0)};U0.addEventListener("dispose",J0),D.__depthDisposeCallback=J0}D.__boundDepthTexture=U0}if(S.depthTexture&&!D.__autoAllocateDepthBuffer)if(d)for(let U0=0;U0<6;U0++)B6(D.__webglFramebuffer[U0],S,U0);else if(S.texture.mipmaps.length>0)B6(D.__webglFramebuffer[0],S,0);else B6(D.__webglFramebuffer,S,0);else if(d){D.__webglDepthbuffer=[];for(let U0=0;U0<6;U0++)if(Z.bindFramebuffer(Q.FRAMEBUFFER,D.__webglFramebuffer[U0]),D.__webglDepthbuffer[U0]===void 0)D.__webglDepthbuffer[U0]=Q.createRenderbuffer(),s0(D.__webglDepthbuffer[U0],S,!1);else{let J0=S.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,L0=D.__webglDepthbuffer[U0];Q.bindRenderbuffer(Q.RENDERBUFFER,L0),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,J0,Q.RENDERBUFFER,L0)}}else{if(S.texture.mipmaps.length>0)Z.bindFramebuffer(Q.FRAMEBUFFER,D.__webglFramebuffer[0]);else Z.bindFramebuffer(Q.FRAMEBUFFER,D.__webglFramebuffer);if(D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=Q.createRenderbuffer(),s0(D.__webglDepthbuffer,S,!1);else{let J0=S.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,L0=D.__webglDepthbuffer;Q.bindRenderbuffer(Q.RENDERBUFFER,L0),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,J0,Q.RENDERBUFFER,L0)}}Z.bindFramebuffer(Q.FRAMEBUFFER,null)}function v6(S,D,d){let U0=J.get(S);if(D!==void 0)i0(U0.__webglFramebuffer,S,S.texture,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,0);if(d!==void 0)k6(S)}function g(S){let D=S.texture,d=J.get(S),U0=J.get(D);S.addEventListener("dispose",w),j(S);let J0=S.textures,L0=S.isWebGLCubeRenderTarget===!0,O0=J0.length>1;if(!O0){if(U0.__webglTexture===void 0)U0.__webglTexture=Q.createTexture();U0.__version=D.version,Y.memory.textures++}if(L0){d.__webglFramebuffer=[];for(let t=0;t<6;t++)if(D.mipmaps.length>0){d.__webglFramebuffer[t]=[];for(let $0=0;$0<D.mipmaps.length;$0++)d.__webglFramebuffer[t][$0]=Q.createFramebuffer()}else d.__webglFramebuffer[t]=Q.createFramebuffer()}else{if(D.mipmaps.length>0){d.__webglFramebuffer=[];for(let t=0;t<D.mipmaps.length;t++)d.__webglFramebuffer[t]=Q.createFramebuffer()}else d.__webglFramebuffer=Q.createFramebuffer();if(O0)for(let t=0,$0=J0.length;t<$0;t++){let D0=J.get(J0[t]);if(D0.__webglTexture===void 0)D0.__webglTexture=Q.createTexture(),Y.memory.textures++}if(S.samples>0&&b6(S)===!1){d.__webglMultisampledFramebuffer=Q.createFramebuffer(),d.__webglColorRenderbuffer=[],Z.bindFramebuffer(Q.FRAMEBUFFER,d.__webglMultisampledFramebuffer);for(let t=0;t<J0.length;t++){let $0=J0[t];d.__webglColorRenderbuffer[t]=Q.createRenderbuffer(),Q.bindRenderbuffer(Q.RENDERBUFFER,d.__webglColorRenderbuffer[t]);let D0=X.convert($0.format,$0.colorSpace),o0=X.convert($0.type),h=C($0.internalFormat,D0,o0,$0.normalized,$0.colorSpace,S.isXRRenderTarget===!0),Q0=B0(S);Q.renderbufferStorageMultisample(Q.RENDERBUFFER,Q0,h,S.width,S.height),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+t,Q.RENDERBUFFER,d.__webglColorRenderbuffer[t])}if(Q.bindRenderbuffer(Q.RENDERBUFFER,null),S.depthBuffer)d.__webglDepthRenderbuffer=Q.createRenderbuffer(),s0(d.__webglDepthRenderbuffer,S,!0);Z.bindFramebuffer(Q.FRAMEBUFFER,null)}}if(L0){Z.bindTexture(Q.TEXTURE_CUBE_MAP,U0.__webglTexture),C6(Q.TEXTURE_CUBE_MAP,D);for(let t=0;t<6;t++)if(D.mipmaps.length>0)for(let $0=0;$0<D.mipmaps.length;$0++)i0(d.__webglFramebuffer[t][$0],S,D,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+t,$0);else i0(d.__webglFramebuffer[t],S,D,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+t,0);if(I(D))P(Q.TEXTURE_CUBE_MAP);else if(D.mipmaps.length>0)Q.texParameteri(Q.TEXTURE_CUBE_MAP,Q.TEXTURE_MAX_LEVEL,D.mipmaps.length-1);Z.unbindTexture()}else if(O0){for(let t=0,$0=J0.length;t<$0;t++){let D0=J0[t],o0=J.get(D0),h=Q.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)h=S.isWebGL3DRenderTarget?Q.TEXTURE_3D:Q.TEXTURE_2D_ARRAY;if(Z.bindTexture(h,o0.__webglTexture),C6(h,D0),i0(d.__webglFramebuffer,S,D0,Q.COLOR_ATTACHMENT0+t,h,0),I(D0))P(h)}Z.unbindTexture()}else{let t=Q.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)t=S.isWebGL3DRenderTarget?Q.TEXTURE_3D:Q.TEXTURE_2D_ARRAY;if(Z.bindTexture(t,U0.__webglTexture),C6(t,D),D.mipmaps.length>0)for(let $0=0;$0<D.mipmaps.length;$0++)i0(d.__webglFramebuffer[$0],S,D,Q.COLOR_ATTACHMENT0,t,$0);else i0(d.__webglFramebuffer,S,D,Q.COLOR_ATTACHMENT0,t,0);if(I(D))P(t);else if(D.mipmaps.length>0)Q.texParameteri(t,Q.TEXTURE_MAX_LEVEL,D.mipmaps.length-1);Z.unbindTexture()}if(S.depthBuffer)k6(S)}function W8(S){let D=S.textures;for(let d=0,U0=D.length;d<U0;d++){let J0=D[d];if(I(J0)&&J0.mipmapsAutoUpdate===!0){let L0=A(S),O0=J.get(J0).__webglTexture;Z.bindTexture(L0,O0),P(L0),Z.unbindTexture()}}}let G6=[];function $8(S){if(S.samples>0){if(b6(S)===!1){let{textures:D,width:d,height:U0}=S,J0=Q.COLOR_BUFFER_BIT,L0=S.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,O0=J.get(S),t=D.length>1;if(t)for(let D0=0;D0<D.length;D0++)Z.bindFramebuffer(Q.FRAMEBUFFER,O0.__webglMultisampledFramebuffer),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+D0,Q.RENDERBUFFER,null),Z.bindFramebuffer(Q.FRAMEBUFFER,O0.__webglFramebuffer),Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0+D0,Q.TEXTURE_2D,null,0);if(Z.bindFramebuffer(Q.READ_FRAMEBUFFER,O0.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0)Z.bindFramebuffer(Q.DRAW_FRAMEBUFFER,O0.__webglFramebuffer[0]);else Z.bindFramebuffer(Q.DRAW_FRAMEBUFFER,O0.__webglFramebuffer);for(let D0=0;D0<D.length;D0++){if(S.resolveDepthBuffer){if(S.depthBuffer)J0|=Q.DEPTH_BUFFER_BIT;if(S.stencilBuffer&&S.resolveStencilBuffer)J0|=Q.STENCIL_BUFFER_BIT}if(t){Q.framebufferRenderbuffer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.RENDERBUFFER,O0.__webglColorRenderbuffer[D0]);let o0=J.get(D[D0]).__webglTexture;Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,o0,0)}if(Q.blitFramebuffer(0,0,d,U0,0,0,d,U0,J0,Q.NEAREST),U===!0){if(G6.length=0,G6.push(Q.COLOR_ATTACHMENT0+D0),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1)G6.push(L0);Q.invalidateFramebuffer(Q.READ_FRAMEBUFFER,G6)}}if(Z.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Z.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null),t)for(let D0=0;D0<D.length;D0++){Z.bindFramebuffer(Q.FRAMEBUFFER,O0.__webglMultisampledFramebuffer),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+D0,Q.RENDERBUFFER,O0.__webglColorRenderbuffer[D0]);let o0=J.get(D[D0]).__webglTexture;Z.bindFramebuffer(Q.FRAMEBUFFER,O0.__webglFramebuffer),Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0+D0,Q.TEXTURE_2D,o0,0)}Z.bindFramebuffer(Q.DRAW_FRAMEBUFFER,O0.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&U){let D=S.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT;Q.invalidateFramebuffer(Q.DRAW_FRAMEBUFFER,[D])}}}function B0(S){return Math.min(K.maxSamples,S.samples)}function b6(S){let D=J.get(S);return S.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Z6(S){let D=Y.render.frame;if(N.get(S)!==D)N.set(S,D),S.update()}function W6(S,D){let{colorSpace:d,format:U0,type:J0}=S;if(S.isCompressedTexture===!0||S.isVideoTexture===!0)return D;if(d!==JX&&d!==o7)if(I6.getTransfer(d)===u6){if(U0!==J7||J0!==_9)$6("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t0("WebGLTextures: Unsupported texture color space:",d);return D}function U8(S){if(typeof HTMLImageElement!=="undefined"&&S instanceof HTMLImageElement)q.width=S.naturalWidth||S.width,q.height=S.naturalHeight||S.height;else if(typeof VideoFrame!=="undefined"&&S instanceof VideoFrame)q.width=S.displayWidth,q.height=S.displayHeight;else q.width=S.width,q.height=S.height;return q}this.allocateTextureUnit=a,this.resetTextureUnits=n,this.getTextureUnits=G0,this.setTextureUnits=F0,this.setTexture2D=T0,this.setTexture2DArray=g0,this.setTexture3D=n0,this.setTextureCube=w0,this.rebindTextures=v6,this.setupRenderTarget=g,this.updateRenderTargetMipmap=W8,this.updateMultisampleRenderTarget=$8,this.setupDepthRenderbuffer=k6,this.setupFrameBufferTexture=i0,this.useMultisampledRTT=b6,this.dispose=p}function IL(Q,$){function Z(J,K=o7){let X,Y=I6.getTransfer(K);if(J===_9)return Q.UNSIGNED_BYTE;if(J===B5)return Q.UNSIGNED_SHORT_4_4_4_4;if(J===O5)return Q.UNSIGNED_SHORT_5_5_5_1;if(J===rW)return Q.UNSIGNED_INT_5_9_9_9_REV;if(J===tW)return Q.UNSIGNED_INT_10F_11F_11F_REV;if(J===oW)return Q.BYTE;if(J===aW)return Q.SHORT;if(J===y$)return Q.UNSIGNED_SHORT;if(J===D5)return Q.INT;if(J===R7)return Q.UNSIGNED_INT;if(J===q9)return Q.FLOAT;if(J===f9)return Q.HALF_FLOAT;if(J===eW)return Q.ALPHA;if(J===QU)return Q.RGB;if(J===J7)return Q.RGBA;if(J===n7)return Q.DEPTH_COMPONENT;if(J===K7)return Q.DEPTH_STENCIL;if(J===$U)return Q.RED;if(J===M5)return Q.RED_INTEGER;if(J===i7)return Q.RG;if(J===_5)return Q.RG_INTEGER;if(J===I5)return Q.RGBA_INTEGER;if(J===JJ||J===KJ||J===XJ||J===YJ)if(Y===u6)if(X=$.get("WEBGL_compressed_texture_s3tc_srgb"),X!==null){if(J===JJ)return X.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(J===KJ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(J===XJ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(J===YJ)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(X=$.get("WEBGL_compressed_texture_s3tc"),X!==null){if(J===JJ)return X.COMPRESSED_RGB_S3TC_DXT1_EXT;if(J===KJ)return X.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(J===XJ)return X.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(J===YJ)return X.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(J===P5||J===C5||J===A5||J===T5)if(X=$.get("WEBGL_compressed_texture_pvrtc"),X!==null){if(J===P5)return X.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(J===C5)return X.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(J===A5)return X.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(J===T5)return X.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(J===S5||J===j5||J===w5||J===v5||J===y5||J===WJ||J===f5)if(X=$.get("WEBGL_compressed_texture_etc"),X!==null){if(J===S5||J===j5)return Y===u6?X.COMPRESSED_SRGB8_ETC2:X.COMPRESSED_RGB8_ETC2;if(J===w5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:X.COMPRESSED_RGBA8_ETC2_EAC;if(J===v5)return X.COMPRESSED_R11_EAC;if(J===y5)return X.COMPRESSED_SIGNED_R11_EAC;if(J===WJ)return X.COMPRESSED_RG11_EAC;if(J===f5)return X.COMPRESSED_SIGNED_RG11_EAC}else return null;if(J===h5||J===x5||J===b5||J===g5||J===p5||J===m5||J===u5||J===l5||J===d5||J===c5||J===s5||J===n5||J===i5||J===o5)if(X=$.get("WEBGL_compressed_texture_astc"),X!==null){if(J===h5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:X.COMPRESSED_RGBA_ASTC_4x4_KHR;if(J===x5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:X.COMPRESSED_RGBA_ASTC_5x4_KHR;if(J===b5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:X.COMPRESSED_RGBA_ASTC_5x5_KHR;if(J===g5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:X.COMPRESSED_RGBA_ASTC_6x5_KHR;if(J===p5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:X.COMPRESSED_RGBA_ASTC_6x6_KHR;if(J===m5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:X.COMPRESSED_RGBA_ASTC_8x5_KHR;if(J===u5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:X.COMPRESSED_RGBA_ASTC_8x6_KHR;if(J===l5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:X.COMPRESSED_RGBA_ASTC_8x8_KHR;if(J===d5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:X.COMPRESSED_RGBA_ASTC_10x5_KHR;if(J===c5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:X.COMPRESSED_RGBA_ASTC_10x6_KHR;if(J===s5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:X.COMPRESSED_RGBA_ASTC_10x8_KHR;if(J===n5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:X.COMPRESSED_RGBA_ASTC_10x10_KHR;if(J===i5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:X.COMPRESSED_RGBA_ASTC_12x10_KHR;if(J===o5)return Y===u6?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:X.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(J===a5||J===r5||J===t5)if(X=$.get("EXT_texture_compression_bptc"),X!==null){if(J===a5)return Y===u6?X.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:X.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(J===r5)return X.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(J===t5)return X.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(J===e5||J===QX||J===UJ||J===$X)if(X=$.get("EXT_texture_compression_rgtc"),X!==null){if(J===e5)return X.COMPRESSED_RED_RGTC1_EXT;if(J===QX)return X.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(J===UJ)return X.COMPRESSED_RED_GREEN_RGTC2_EXT;if(J===$X)return X.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(J===s7)return Q.UNSIGNED_INT_24_8;return Q[J]!==void 0?Q[J]:null}return{convert:Z}}var PL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CL=`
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

}`;class qq{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(Q,$){if(this.texture===null){let Z=new kJ(Q.texture);if(Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(Q){if(this.texture!==null){if(this.mesh===null){let $=Q.cameras[0].viewport,Z=new W7({vertexShader:PL,fragmentShader:CL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:$.z},depthHeight:{value:$.w}}});this.mesh=new N0(new P9(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nq extends h9{constructor(Q,$){super();let Z=this,J=null,K=1,X=null,Y="local-floor",W=1,U=null,q=null,N=null,F=null,H=null,G=null,V=typeof XRWebGLBinding!=="undefined",k=new qq,z={},E=$.getContextAttributes(),_=null,I=null,P=[],A=[],C=new e,L=null,M=null,j=new m8;j.viewport=new d6;let x=new m8;x.viewport=new d6;let B=[j,x],w=new xX,v=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let K0=P[a];if(K0===void 0)K0=new b$,P[a]=K0;return K0.getTargetRaySpace()},this.getControllerGrip=function(a){let K0=P[a];if(K0===void 0)K0=new b$,P[a]=K0;return K0.getGripSpace()},this.getHand=function(a){let K0=P[a];if(K0===void 0)K0=new b$,P[a]=K0;return K0.getHandSpace()};function p(a){let K0=A.indexOf(a.inputSource);if(K0===-1)return;let T0=P[K0];if(T0!==void 0)T0.update(a.inputSource,a.frame,U||X),T0.dispatchEvent({type:a.type,data:a.inputSource})}function m(){J.removeEventListener("select",p),J.removeEventListener("selectstart",p),J.removeEventListener("selectend",p),J.removeEventListener("squeeze",p),J.removeEventListener("squeezestart",p),J.removeEventListener("squeezeend",p),J.removeEventListener("end",m),J.removeEventListener("inputsourceschange",f);for(let a=0;a<P.length;a++){let K0=A[a];if(K0===null)continue;A[a]=null,P[a].disconnect(K0)}v=null,y=null,k.reset();for(let a in z)delete z[a];if(Q.setRenderTarget(_),H=null,F=null,N=null,J=null,I=null,F0.stop(),Z.isPresenting=!1,Q.setPixelRatio(L),Q.setSize(C.width,C.height,!1),M!==null){let a=M.camera;a.fov=M.fov,a.zoom=M.zoom,a.updateProjectionMatrix(),M=null}Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(K=a,Z.isPresenting===!0)$6("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(Y=a,Z.isPresenting===!0)$6("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||X},this.setReferenceSpace=function(a){U=a},this.getBaseLayer=function(){return F!==null?F:H},this.getBinding=function(){if(N===null&&V)N=new XRWebGLBinding(J,$);return N},this.getFrame=function(){return G},this.getSession=function(){return J},this.setSession=async function(a){if(J=a,J!==null){if(_=Q.getRenderTarget(),J.addEventListener("select",p),J.addEventListener("selectstart",p),J.addEventListener("selectend",p),J.addEventListener("squeeze",p),J.addEventListener("squeezestart",p),J.addEventListener("squeezeend",p),J.addEventListener("end",m),J.addEventListener("inputsourceschange",f),E.xrCompatible!==!0)await $.makeXRCompatible();if(L=Q.getPixelRatio(),Q.getSize(C),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let T0={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:K};H=new XRWebGLLayer(J,$,T0),J.updateRenderState({baseLayer:H}),Q.setPixelRatio(1),Q.setSize(H.framebufferWidth,H.framebufferHeight,!1),I=new H9(H.framebufferWidth,H.framebufferHeight,{format:J7,type:_9,colorSpace:Q.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:H.ignoreDepthValues===!1,resolveStencilBuffer:H.ignoreDepthValues===!1,storeMultisampledDepthBuffer:H.ignoreDepthValues===!1,storeMultisampledStencilBuffer:H.ignoreDepthValues===!1})}else{let T0=null,g0=null,n0=null;if(E.depth)n0=E.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,T0=E.stencil?K7:n7,g0=E.stencil?s7:R7;let w0={colorFormat:$.RGBA8,depthFormat:n0,scaleFactor:K};N=this.getBinding(),F=N.createProjectionLayer(w0),J.updateRenderState({layers:[F]}),Q.setPixelRatio(1),Q.setSize(F.textureWidth,F.textureHeight,!1),I=new H9(F.textureWidth,F.textureHeight,{format:J7,type:_9,depthTexture:new O7(F.textureWidth,F.textureHeight,g0,void 0,void 0,void 0,void 0,void 0,void 0,T0),stencilBuffer:E.stencil,colorSpace:Q.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(W),U=null,X=await J.requestReferenceSpace(Y),F0.setContext(J),F0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(J!==null)return J.environmentBlendMode},this.getDepthTexture=function(){return k.getDepthTexture()};function f(a){for(let K0=0;K0<a.removed.length;K0++){let T0=a.removed[K0],g0=A.indexOf(T0);if(g0>=0)A[g0]=null,P[g0].disconnect(T0)}for(let K0=0;K0<a.added.length;K0++){let T0=a.added[K0],g0=A.indexOf(T0);if(g0===-1){for(let w0=0;w0<P.length;w0++)if(w0>=A.length){A.push(T0),g0=w0;break}else if(A[w0]===null){A[w0]=T0,g0=w0;break}if(g0===-1)break}let n0=P[g0];if(n0)n0.connect(T0)}}function o(a,K0){if(K0===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices(K0.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(J===null)return;let{near:K0,far:T0}=a;if(k.texture!==null){if(k.depthNear>0)K0=k.depthNear;if(k.depthFar>0)T0=k.depthFar}if(w.near=x.near=j.near=K0,w.far=x.far=j.far=T0,v!==w.near||y!==w.far)J.updateRenderState({depthNear:w.near,depthFar:w.far}),v=w.near,y=w.far;w.layers.mask=a.layers.mask|6,j.layers.mask=w.layers.mask&-5,x.layers.mask=w.layers.mask&-3;let g0=a.parent,n0=w.cameras;o(w,g0);for(let w0=0;w0<n0.length;w0++)o(n0[w0],g0);if(w.projectionMatrix.copy(j.projectionMatrix),w.projectionMatrixInverse.copy(j.projectionMatrixInverse),M===null&&a.isPerspectiveCamera)M={camera:a,fov:a.fov,zoom:a.zoom};u(a,w,g0)};function u(a,K0,T0){if(T0===null)a.matrix.copy(K0.matrixWorld);else a.matrix.copy(T0.matrixWorld),a.matrix.invert(),a.matrix.multiply(K0.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy(K0.projectionMatrix),a.projectionMatrixInverse.copy(K0.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=SQ*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return w},this.getFoveation=function(){if(F===null&&H===null)return;return W},this.setFoveation=function(a){if(W=a,F!==null)F.fixedFoveation=a;if(H!==null&&H.fixedFoveation!==void 0)H.fixedFoveation=a},this.hasDepthSensing=function(){return k.texture!==null},this.getDepthSensingMesh=function(){return k.getMesh(w)},this.getCameraTexture=function(a){return z[a]};let n=null;function G0(a,K0){if(q=K0.getViewerPose(U||X),G=K0,q!==null){let T0=q.views;if(H!==null)Q.setRenderTargetFramebuffer(I,H.framebuffer),Q.setRenderTarget(I);let g0=!1;if(T0.length!==w.cameras.length)w.cameras.length=0,g0=!0;for(let L6=0;L6<T0.length;L6++){let Q6=T0[L6],C6=null;if(H!==null)C6=H.getViewport(Q6);else{let E0=N.getViewSubImage(F,Q6);if(C6=E0.viewport,L6===0)Q.setRenderTargetTextures(I,E0.colorTexture,E0.depthStencilTexture),Q.setRenderTarget(I)}let X0=B[L6];if(X0===void 0)X0=new m8,X0.layers.enable(L6),X0.viewport=new d6,B[L6]=X0;if(X0.matrix.fromArray(Q6.transform.matrix),X0.matrix.decompose(X0.position,X0.quaternion,X0.scale),X0.projectionMatrix.fromArray(Q6.projectionMatrix),X0.projectionMatrixInverse.copy(X0.projectionMatrix).invert(),X0.viewport.set(C6.x,C6.y,C6.width,C6.height),L6===0)w.matrix.copy(X0.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale);if(g0===!0)w.cameras.push(X0)}let n0=J.enabledFeatures;if(n0&&n0.includes("depth-sensing")&&J.depthUsage=="gpu-optimized"&&V){N=Z.getBinding();let L6=N.getDepthInformation(T0[0]);if(L6&&L6.isValid&&L6.texture)k.init(L6,J.renderState)}if(n0&&n0.includes("camera-access")&&V){Q.state.unbindTexture(),N=Z.getBinding();for(let L6=0;L6<T0.length;L6++){let Q6=T0[L6].camera;if(Q6){let C6=z[Q6];if(!C6)C6=new kJ,z[Q6]=C6;let X0=N.getCameraImage(Q6);C6.sourceTexture=X0}}}}for(let T0=0;T0<P.length;T0++){let g0=A[T0],n0=P[T0];if(g0!==null&&n0!==void 0)n0.update(g0,K0,U||X)}if(n)n(a,K0);if(K0.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:K0});G=null}let F0=new nU;F0.setAnimationLoop(G0),this.setAnimationLoop=function(a){n=a},this.dispose=function(){}}}var AL=new S6,Fq=new q6;Fq.set(-1,0,0,0,1,0,0,0,1);function TL(Q,$){function Z(z,E){if(z.matrixAutoUpdate===!0)z.updateMatrix();E.value.copy(z.matrix)}function J(z,E){if(E.color.getRGB(z.fogColor.value,MX(Q)),E.isFog)z.fogNear.value=E.near,z.fogFar.value=E.far;else if(E.isFogExp2)z.fogDensity.value=E.density}function K(z,E,_,I,P){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)X(z,E);else if(E.isMeshLambertMaterial){if(X(z,E),E.envMap)z.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)X(z,E),F(z,E);else if(E.isMeshPhongMaterial){if(X(z,E),N(z,E),E.envMap)z.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(X(z,E),H(z,E),E.isMeshPhysicalMaterial)G(z,E,P)}else if(E.isMeshMatcapMaterial)X(z,E),V(z,E);else if(E.isMeshDepthMaterial)X(z,E);else if(E.isMeshDistanceMaterial)X(z,E),k(z,E);else if(E.isMeshNormalMaterial)X(z,E);else if(E.isLineBasicMaterial){if(Y(z,E),E.isLineDashedMaterial)W(z,E)}else if(E.isPointsMaterial)U(z,E,_,I);else if(E.isSpriteMaterial)q(z,E);else if(E.isShadowMaterial)z.color.value.copy(E.color),z.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function X(z,E){if(z.opacity.value=E.opacity,E.color)z.diffuse.value.copy(E.color);if(E.emissive)z.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)z.map.value=E.map,Z(E.map,z.mapTransform);if(E.alphaMap)z.alphaMap.value=E.alphaMap,Z(E.alphaMap,z.alphaMapTransform);if(E.bumpMap){if(z.bumpMap.value=E.bumpMap,Z(E.bumpMap,z.bumpMapTransform),z.bumpScale.value=E.bumpScale,E.side===S8)z.bumpScale.value*=-1}if(E.normalMap){if(z.normalMap.value=E.normalMap,Z(E.normalMap,z.normalMapTransform),z.normalScale.value.copy(E.normalScale),E.side===S8)z.normalScale.value.negate()}if(E.displacementMap)z.displacementMap.value=E.displacementMap,Z(E.displacementMap,z.displacementMapTransform),z.displacementScale.value=E.displacementScale,z.displacementBias.value=E.displacementBias;if(E.emissiveMap)z.emissiveMap.value=E.emissiveMap,Z(E.emissiveMap,z.emissiveMapTransform);if(E.specularMap)z.specularMap.value=E.specularMap,Z(E.specularMap,z.specularMapTransform);if(E.alphaTest>0)z.alphaTest.value=E.alphaTest;let _=$.get(E),I=_.envMap,P=_.envMapRotation;if(I){if(z.envMap.value=I,z.envMapRotation.value.setFromMatrix4(AL.makeRotationFromEuler(P)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)z.envMapRotation.value.premultiply(Fq);z.reflectivity.value=E.reflectivity,z.ior.value=E.ior,z.refractionRatio.value=E.refractionRatio}if(E.lightMap)z.lightMap.value=E.lightMap,z.lightMapIntensity.value=E.lightMapIntensity,Z(E.lightMap,z.lightMapTransform);if(E.aoMap)z.aoMap.value=E.aoMap,z.aoMapIntensity.value=E.aoMapIntensity,Z(E.aoMap,z.aoMapTransform)}function Y(z,E){if(z.diffuse.value.copy(E.color),z.opacity.value=E.opacity,E.map)z.map.value=E.map,Z(E.map,z.mapTransform)}function W(z,E){z.dashSize.value=E.dashSize,z.totalSize.value=E.dashSize+E.gapSize,z.scale.value=E.scale}function U(z,E,_,I){if(z.diffuse.value.copy(E.color),z.opacity.value=E.opacity,z.size.value=E.size*_,z.scale.value=I*0.5,E.map)z.map.value=E.map,Z(E.map,z.uvTransform);if(E.alphaMap)z.alphaMap.value=E.alphaMap,Z(E.alphaMap,z.alphaMapTransform);if(E.alphaTest>0)z.alphaTest.value=E.alphaTest}function q(z,E){if(z.diffuse.value.copy(E.color),z.opacity.value=E.opacity,z.rotation.value=E.rotation,E.map)z.map.value=E.map,Z(E.map,z.mapTransform);if(E.alphaMap)z.alphaMap.value=E.alphaMap,Z(E.alphaMap,z.alphaMapTransform);if(E.alphaTest>0)z.alphaTest.value=E.alphaTest}function N(z,E){z.specular.value.copy(E.specular),z.shininess.value=Math.max(E.shininess,0.0001)}function F(z,E){if(E.gradientMap)z.gradientMap.value=E.gradientMap}function H(z,E){if(z.metalness.value=E.metalness,E.metalnessMap)z.metalnessMap.value=E.metalnessMap,Z(E.metalnessMap,z.metalnessMapTransform);if(z.roughness.value=E.roughness,E.roughnessMap)z.roughnessMap.value=E.roughnessMap,Z(E.roughnessMap,z.roughnessMapTransform);if(E.envMap)z.envMapIntensity.value=E.envMapIntensity}function G(z,E,_){if(z.ior.value=E.ior,E.diffuseRoughness>0){if(z.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)z.diffuseRoughnessMap.value=E.diffuseRoughnessMap,Z(E.diffuseRoughnessMap,z.diffuseRoughnessMapTransform)}if(E.sheen>0){if(z.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),z.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)z.sheenColorMap.value=E.sheenColorMap,Z(E.sheenColorMap,z.sheenColorMapTransform);if(E.sheenRoughnessMap)z.sheenRoughnessMap.value=E.sheenRoughnessMap,Z(E.sheenRoughnessMap,z.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(z.clearcoat.value=E.clearcoat,z.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)z.clearcoatMap.value=E.clearcoatMap,Z(E.clearcoatMap,z.clearcoatMapTransform);if(E.clearcoatRoughnessMap)z.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,Z(E.clearcoatRoughnessMap,z.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(z.clearcoatNormalMap.value=E.clearcoatNormalMap,Z(E.clearcoatNormalMap,z.clearcoatNormalMapTransform),z.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===S8)z.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)z.dispersion.value=E.dispersion;if(E.retroreflectivity>0)z.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(z.iridescence.value=E.iridescence,z.iridescenceIOR.value=E.iridescenceIOR,z.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,z.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)z.iridescenceMap.value=E.iridescenceMap,Z(E.iridescenceMap,z.iridescenceMapTransform);if(E.iridescenceThicknessMap)z.iridescenceThicknessMap.value=E.iridescenceThicknessMap,Z(E.iridescenceThicknessMap,z.iridescenceThicknessMapTransform)}if(E.transmission>0){if(z.transmission.value=E.transmission,z.transmissionSamplerMap.value=_.texture,z.transmissionSamplerSize.value.set(_.width,_.height),E.transmissionMap)z.transmissionMap.value=E.transmissionMap,Z(E.transmissionMap,z.transmissionMapTransform);if(z.thickness.value=E.thickness,E.thicknessMap)z.thicknessMap.value=E.thicknessMap,Z(E.thicknessMap,z.thicknessMapTransform);z.attenuationDistance.value=E.attenuationDistance,z.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(z.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)z.anisotropyMap.value=E.anisotropyMap,Z(E.anisotropyMap,z.anisotropyMapTransform)}if(z.specularIntensity.value=E.specularIntensity,z.specularColor.value.copy(E.specularColor),E.specularColorMap)z.specularColorMap.value=E.specularColorMap,Z(E.specularColorMap,z.specularColorMapTransform);if(E.specularIntensityMap)z.specularIntensityMap.value=E.specularIntensityMap,Z(E.specularIntensityMap,z.specularIntensityMapTransform)}function V(z,E){if(E.matcap)z.matcap.value=E.matcap}function k(z,E){let _=$.get(E).light;z.referencePosition.value.setFromMatrixPosition(_.matrixWorld),z.nearDistance.value=_.shadow.camera.near,z.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:J,refreshMaterialUniforms:K}}function SL(Q,$,Z,J){let K={},X={};function Y(_,I){let P=I.program;J.uniformBlockBinding(_,P,K[_.id])}function W(_,I){let P=K[_.id];if(P===void 0)V(_),P=U(_),K[_.id]=P,_.addEventListener("dispose",z);let A=I.program;J.updateUBOMapping(_,A);let C=$.render.frame;if(X[_.id]!==C)q(_),X[_.id]=C}function U(_){let I=Q.createBuffer(),P=_.__size,A=_.usage;return Q.bindBuffer(Q.UNIFORM_BUFFER,I),Q.bufferData(Q.UNIFORM_BUFFER,P,A),Q.bindBuffer(Q.UNIFORM_BUFFER,null),I}function q(_){let I=K[_.id],P=_.uniforms,A=_.__cache;Q.bindBuffer(Q.UNIFORM_BUFFER,I);for(let C=0,L=P.length;C<L;C++){let M=P[C];if(Array.isArray(M))for(let j=0,x=M.length;j<x;j++)N(M[j],C,j,A);else N(M,C,0,A)}Q.bindBuffer(Q.UNIFORM_BUFFER,null)}function N(_,I,P,A){if(H(_,I,P,A)===!0){let{__offset:C,value:L}=_;if(Array.isArray(L)){let M=0;for(let j=0;j<L.length;j++){let x=L[j],B=k(x,!0);F(x,_.__data,M),M+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else F(L,_.__data,0);Q.bufferSubData(Q.UNIFORM_BUFFER,C,_.__data)}}function F(_,I,P){if(typeof _==="number"||typeof _==="boolean")I[P]=_;else if(_.isMatrix3)I[P]=_.elements[0],I[P+1]=_.elements[1],I[P+2]=_.elements[2],I[P+3]=0,I[P+4]=_.elements[3],I[P+5]=_.elements[4],I[P+6]=_.elements[5],I[P+7]=0,I[P+8]=_.elements[6],I[P+9]=_.elements[7],I[P+10]=_.elements[8],I[P+11]=0;else if(ArrayBuffer.isView(_))I.set(_.subarray(0,I.length-P),P);else _.toArray(I,P)}function H(_,I,P,A){let C=_.value,L=I+"_"+P;if(Array.isArray(C)){if(A[L]===void 0)A[L]=[];let M=A[L],j=!1;for(let x=0;x<C.length;x++)if(G(C[x],M,x)===!0)j=!0;return j}return G(C,A,L)}function G(_,I,P){if(I[P]===void 0){if(typeof _==="number"||typeof _==="boolean")I[P]=_;else if(ArrayBuffer.isView(_))I[P]=_.slice();else I[P]=_.clone();return!0}else{let A=I[P];if(typeof _==="number"||typeof _==="boolean"){if(A!==_)return I[P]=_,!0}else if(ArrayBuffer.isView(_))return!0;else if(A.equals(_)===!1)return A.copy(_),!0}return!1}function V(_){let I=_.uniforms,P=0,A=16;for(let L=0,M=I.length;L<M;L++){let j=Array.isArray(I[L])?I[L]:[I[L]];for(let x=0,B=j.length;x<B;x++){let w=j[x],v=Array.isArray(w.value)?w.value:[w.value],y=Array.isArray(I[L])||Array.isArray(w.value),p=P;for(let f=0,o=v.length;f<o;f++){let u=v[f],n=k(u,y),G0=P%A,F0=G0%n.boundary,a=G0+F0;if(P+=F0,a!==0&&A-a<n.storage)P+=A-a;if(f===0)p=P;P+=n.storage}let m=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new m((P-p)/Float32Array.BYTES_PER_ELEMENT),w.__offset=p}}let C=P%A;if(C>0)P+=A-C;return _.__size=P,_.__cache={},this}function k(_,I){let P={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")P.boundary=4,P.storage=4;else if(_.isVector2)P.boundary=8,P.storage=8;else if(_.isVector3||_.isColor)P.boundary=16,P.storage=12;else if(_.isVector4)P.boundary=16,P.storage=16;else if(_.isMatrix3)P.boundary=16,P.storage=48;else if(_.isMatrix4)P.boundary=16,P.storage=64;else if(_.isTexture)$6("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(_))P.boundary=16,P.storage=_.byteLength;else $6("WebGLRenderer: Unsupported uniform value type.",_);if(I===!0)P.boundary=16,P.storage=Math.ceil(P.storage/16)*16;return P}function z(_){let I=_.target;I.removeEventListener("dispose",z),Q.deleteBuffer(K[I.id]),delete K[I.id],delete X[I.id]}function E(){for(let _ in K)Q.deleteBuffer(K[_]);K={},X={}}return{bind:Y,update:W,dispose:E}}var jL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b9=null;function wL(){if(b9===null)b9=new GJ(jL,16,16,i7,f9),b9.name="DFG_LUT",b9.minFilter=U9,b9.magFilter=U9,b9.wrapS=$J,b9.wrapT=$J,b9.generateMipmaps=!1,b9.needsUpdate=!0;return b9}class cX{constructor(Q={}){let{canvas:$=UU(),context:Z=null,depth:J=!0,stencil:K=!1,alpha:X=!1,antialias:Y=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:U=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:F=!1,outputBufferType:H=_9}=Q;this.isWebGLRenderer=!0;let G;if(Z!==null){if(typeof WebGLRenderingContext!=="undefined"&&Z instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");G=Z.getContextAttributes().alpha}else G=X;let V=H,k=new Set([I5,_5,M5]),z=new Set([_9,R7,y$,s7,B5,O5]),E=new Uint32Array(4),_=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,A=null,C=[],L=[],M=null;this.domElement=$,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=y9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,x=!1,B=null,w=null,v=null,y=null;this._outputColorSpace=k7;let p=0,m=0,f=null,o=-1,u=null,n=new d6,G0=new d6,F0=null,a=new U6(0),K0=0,T0=$.width,g0=$.height,n0=1,w0=null,T6=null,L6=new d6(0,0,T0,g0),Q6=new d6(0,0,T0,g0),C6=!1,X0=new m7,E0=new zJ,R0=!1,v0=!1,f0=new S6,i0=new T,s0=new d6,B6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k6=!1;function v6(){return f===null?n0:1}let g=Z;function W8(O,b){return $.getContext(O,b)}let G6,$8,B0,b6,Z6,W6,U8,S,D,d,U0,J0,L0,O0,t,$0,D0,o0,h,Q0,Y0,z0,I0;try{let O={alpha:!0,depth:J,stencil:K,antialias:Y,premultipliedAlpha:W,preserveDrawingBuffer:U,powerPreference:q,failIfMajorPerformanceCaveat:N};if("setAttribute"in $)$.setAttribute("data-engine",`three.js r${GW}`);if($.addEventListener("webglcontextlost",k0,!1),$.addEventListener("webglcontextrestored",E6,!1),$.addEventListener("webglcontextcreationerror",c0,!1),g===null){if(g=W8("webgl2",O),g===null)if(W8("webgl2"))throw new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw new Error("THREE.WebGLRenderer: Error creating WebGL context.")}S0()}catch(O){throw $.removeEventListener("webglcontextlost",k0,!1),$.removeEventListener("webglcontextrestored",E6,!1),$.removeEventListener("webglcontextcreationerror",c0,!1),t0("WebGLRenderer: "+O.message),O}function S0(){if(G6=new lz(g),G6.init(),Y0=new IL(g,G6),$8=new wz(g,G6,Q,Y0),B0=new ML(g,G6),$8.reversedDepthBuffer&&F)B0.buffers.depth.setReversed(!0);w=g.createFramebuffer(),v=g.createFramebuffer(),y=g.createFramebuffer(),b6=new sz(g),Z6=new qL,W6=new _L(g,G6,B0,Z6,$8,Y0,b6),U8=new uz(j),S=new cH(g),z0=new Sz(g,S),D=new dz(g,S,b6,z0),d=new iz(g,D,S,z0,b6),o0=new nz(g,$8,W6),t=new vz(Z6),U0=new UL(j,U8,G6,$8,z0,t),J0=new TL(j,Z6),L0=new FL,O0=new LL(G6),D0=new Tz(j,U8,B0,d,G,W),$0=new OL(j,d,$8),I0=new SL(g,b6,$8,B0),h=new jz(g,G6,b6),Q0=new cz(g,G6,b6),b6.programs=U0.programs,j.capabilities=$8,j.extensions=G6,j.properties=Z6,j.renderLists=L0,j.shadowMap=$0,j.state=B0,j.info=b6}if(V!==_9)M=new az(V,$.width,$.height,Y,J,K);let h0=new Nq(j,g);this.xr=h0,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){let O=G6.get("WEBGL_lose_context");if(O)O.loseContext()},this.forceContextRestore=function(){let O=G6.get("WEBGL_lose_context");if(O)O.restoreContext()},this.getPixelRatio=function(){return n0},this.setPixelRatio=function(O){if(O===void 0||O===n0)return;n0=O,this.setSize(T0,g0,!1)},this.getSize=function(O){return O.set(T0,g0)},this.setSize=function(O,b,r=!0){if(h0.isPresenting){$6("WebGLRenderer: Can't change size while VR device is presenting.");return}if(T0=O,g0=b,$.width=Math.floor(O*n0),$.height=Math.floor(b*n0),r===!0)$.style.width=O+"px",$.style.height=b+"px";if(M!==null)M.setSize($.width,$.height);this.setViewport(0,0,O,b)},this.getDrawingBufferSize=function(O){return O.set(T0*n0,g0*n0).floor()},this.setDrawingBufferSize=function(O,b,r){if(T0=O,g0=b,n0=r,$.width=Math.floor(O*r),$.height=Math.floor(b*r),M!==null)M.setSize($.width,$.height);this.setViewport(0,0,O,b)},this.setEffects=function(O){if(V===_9){t0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let b=0;b<O.length;b++)if(O[b].isOutputPass===!0){$6("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(n)},this.getViewport=function(O){return O.copy(L6)},this.setViewport=function(O,b,r,c){if(O.isVector4)L6.set(O.x,O.y,O.z,O.w);else L6.set(O,b,r,c);B0.viewport(n.copy(L6).multiplyScalar(v6()).round())},this.getScissor=function(O){return O.copy(Q6)},this.setScissor=function(O,b,r,c){if(O.isVector4)Q6.set(O.x,O.y,O.z,O.w);else Q6.set(O,b,r,c);B0.scissor(G0.copy(Q6).multiplyScalar(v6()).round())},this.getScissorTest=function(){return C6},this.setScissorTest=function(O){B0.setScissorTest(C6=O)},this.setOpaqueSort=function(O){w0=O},this.setTransparentSort=function(O){T6=O},this.getClearColor=function(O){return O.copy(D0.getClearColor())},this.setClearColor=function(){D0.setClearColor(...arguments)},this.getClearAlpha=function(){return D0.getClearAlpha()},this.setClearAlpha=function(){D0.setClearAlpha(...arguments)},this.clear=function(O=!0,b=!0,r=!0){let c=0;if(O){let s=!1;if(f!==null){let M0=f.texture.format;s=k.has(M0)}if(s){let M0=f.texture.type,p0=z.has(M0),_0=D0.getClearColor(),j0=D0.getClearAlpha(),a0=_0.r,K6=_0.g,_6=_0.b;if(p0)E[0]=a0,E[1]=K6,E[2]=_6,E[3]=j0,g.clearBufferuiv(g.COLOR,0,E);else _[0]=a0,_[1]=K6,_[2]=_6,_[3]=j0,g.clearBufferiv(g.COLOR,0,_)}else c|=g.COLOR_BUFFER_BIT}if(b)c|=g.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(r)c|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(c!==0)g.clear(c)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),B=O},this.dispose=function(){if($.removeEventListener("webglcontextlost",k0,!1),$.removeEventListener("webglcontextrestored",E6,!1),$.removeEventListener("webglcontextcreationerror",c0,!1),M!==null)M.dispose();D0.dispose(),L0.dispose(),O0.dispose(),W6.dispose(),Z6.dispose(),U8.dispose(),d.dispose(),D.dispose(),z0.dispose(),I0.dispose(),U0.dispose(),h0.dispose(),h0.removeEventListener("sessionstart",VY),h0.removeEventListener("sessionend",zY),w7.stop()};function k0(O){O.preventDefault(),_$("WebGLRenderer: Context Lost."),x=!0}function E6(){_$("WebGLRenderer: Context Restored."),x=!1;let O=b6.autoReset,b=$0.enabled,r=$0.autoUpdate,c=$0.needsUpdate,s=$0.type;S0(),b6.autoReset=O,$0.enabled=b,$0.autoUpdate=r,$0.needsUpdate=c,$0.type=s}function c0(O){t0("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function P0(O){let b=O.target;b.removeEventListener("dispose",P0),D6(b)}function D6(O){J8(O),Z6.remove(O)}function J8(O){let b=Z6.get(O).programs;if(b!==void 0){if(b.forEach(function(r){U0.releaseProgram(r)}),O.isShaderMaterial||O.isNodeMaterial)U0.releaseShaderCache(O)}}this.renderBufferDirect=function(O,b,r,c,s,M0){if(b===null)b=B6;let p0=s.isMesh&&s.matrixWorld.determinantAffine()<0,_0=NF(O,b,r,c,s);B0.setMaterial(c,p0);let j0=r.index,a0=1;if(c.wireframe===!0){if(j0=D.getWireframeAttribute(r),j0===void 0)return;a0=2}let K6=r.drawRange,_6=r.attributes.position,d0=K6.start*a0,O6=(K6.start+K6.count)*a0;if(M0!==null)d0=Math.max(d0,M0.start*a0),O6=Math.min(O6,(M0.start+M0.count)*a0);if(j0!==null)d0=Math.max(d0,0),O6=Math.min(O6,j0.count);else if(_6!==void 0&&_6!==null)d0=Math.max(d0,0),O6=Math.min(O6,_6.count);let r6=O6-d0;if(r6<0||r6===1/0)return;z0.setup(s,c,_0,r,j0);let l6,m6=h;if(j0!==null)l6=S.get(j0),m6=Q0,m6.setIndex(l6);if(s.isMesh)if(c.wireframe===!0)B0.setLineWidth(c.wireframeLinewidth*v6()),m6.setMode(g.LINES);else m6.setMode(g.TRIANGLES);else if(s.isLine){let P8=c.linewidth;if(P8===void 0)P8=1;if(B0.setLineWidth(P8*v6()),s.isLineSegments)m6.setMode(g.LINES);else if(s.isLineLoop)m6.setMode(g.LINE_LOOP);else m6.setMode(g.LINE_STRIP)}else if(s.isPoints)m6.setMode(g.POINTS);else if(s.isSprite)m6.setMode(g.TRIANGLES);if(s.isBatchedMesh)if(!G6.get("WEBGL_multi_draw")){let{_multiDrawStarts:P8,_multiDrawCounts:m0,_multiDrawCount:g8}=s,y6=j0?S.get(j0).bytesPerElement:1,v7=Z6.get(c).currentProgram.getUniforms();for(let C8=0;C8<g8;C8++)v7.setValue(g,"_gl_DrawID",C8),m6.render(P8[C8]/y6,m0[C8])}else m6.renderMultiDraw(s._multiDrawStarts,s._multiDrawCounts,s._multiDrawCount);else if(s.isInstancedMesh)m6.renderInstances(d0,r6,s.count);else if(r.isInstancedBufferGeometry){let P8=r._maxInstanceCount!==void 0?r._maxInstanceCount:1/0,m0=Math.min(r.instanceCount,P8);m6.renderInstances(d0,r6,m0)}else m6.render(d0,r6)};function X9(O,b,r,c){if(B!==null&&O.isNodeMaterial)B.setObject(c,O);if(R0===!0)t.setState(O,r,!1);if(O.transparent===!0&&O.side===R8&&O.forceSinglePass===!1)O.side=S8,O.needsUpdate=!0,U$(O,b,c),O.side=fQ,O.needsUpdate=!0,U$(O,b,c),O.side=R8;else U$(O,b,c)}this.compile=function(O,b,r=null){if(r===null)r=O;if(B!==null)B.renderStart(O,b,r);if(A=O0.get(r),A.init(b),L.push(A),r.traverseVisible(function(s){if(s.isLight&&s.layers.test(b.layers)){if(A.pushLight(s),s.castShadow)A.pushShadow(s)}}),O!==r)O.traverseVisible(function(s){if(s.isLight&&s.layers.test(b.layers)){if(A.pushLight(s),s.castShadow)A.pushShadow(s)}});if(A.setupLights(),B!==null)B.updateLights(A.state.lightsArray);if(v0=this.localClippingEnabled,R0=t.init(this.clippingPlanes,v0),R0===!0)t.setGlobalState(this.clippingPlanes,b);if(B!==null)$0.render(A.state.shadowsArray,r,b);let c=new Set;if(O.traverse(function(s){if(!(s.isMesh||s.isPoints||s.isLine||s.isSprite))return;let M0=s.material;if(M0)if(Array.isArray(M0))for(let p0=0;p0<M0.length;p0++){let _0=M0[p0];X9(_0,r,b,s),c.add(_0)}else X9(M0,r,b,s),c.add(M0)}),A=L.pop(),B!==null)B.renderEnd();return c},this.compileAsync=function(O,b,r=null){let c=this.compile(O,b,r);return new Promise((s)=>{function M0(){if(c.forEach(function(p0){let j0=Z6.get(p0).currentProgram;if(j0===void 0||j0.isReady())c.delete(p0)}),c.size===0){s(O);return}setTimeout(M0,10)}if(G6.get("KHR_parallel_shader_compile")!==null)M0();else setTimeout(M0,10)})};let TK=null;function UF(O){if(TK)TK(O)}function VY(){w7.stop()}function zY(){w7.start()}let w7=new nU;if(w7.setAnimationLoop(UF),typeof self!=="undefined")w7.setContext(self);this.setAnimationLoop=function(O){TK=O,h0.setAnimationLoop(O),O===null?w7.stop():w7.start()},h0.addEventListener("sessionstart",VY),h0.addEventListener("sessionend",zY),this.render=function(O,b){if(b!==void 0&&b.isCamera!==!0){t0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(B!==null)B.renderStart(O,b);let r=h0.enabled===!0&&h0.isPresenting===!0,c=M!==null&&(f===null||r)&&M.begin(j,f);if(O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(b.parent===null&&b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(h0.enabled===!0&&h0.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(h0.cameraAutoUpdate===!0)h0.updateCamera(b);b=h0.getCamera()}if(O.isScene===!0)O.onBeforeRender(j,O,b,f);if(A=O0.get(O,L.length),A.init(b),A.state.textureUnits=W6.getTextureUnits(),L.push(A),f0.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera)E0.setFromArrayCamera(b);else X0.setFromProjectionMatrix(f0,qX,b.reversedDepth);if(v0=this.localClippingEnabled,R0=t.init(this.clippingPlanes,v0),P=L0.get(O,C.length),P.init(),C.push(P),this.info.render.frame++,h0.enabled===!0&&h0.isPresenting===!0){let p0=j.xr.getDepthSensingMesh();if(p0!==null)SK(p0,b,-1/0,j.sortObjects)}if(SK(O,b,0,j.sortObjects),P.finish(),B!==null)B.updateLights(A.state.lightsArray);if(j.sortObjects===!0)P.sort(w0,T6);if(k6=h0.enabled===!1||h0.isPresenting===!1||h0.hasDepthSensing()===!1,k6)D0.addToRenderList(P,O);if(this.info.autoReset===!0)this.info.reset();if(R0===!0)t.beginShadows();let s=A.state.shadowsArray;if($0.render(s,O,b),R0===!0)t.endShadows();if((c&&M.hasRenderPass())===!1){let{opaque:p0,transmissive:_0}=P;if(A.setupLights(),b.isArrayCamera){let j0=b.cameras;if(_0.length>0)for(let a0=0,K6=j0.length;a0<K6;a0++){let _6=j0[a0];LY(p0,_0,O,_6)}if(k6)D0.render(O);for(let a0=0,K6=j0.length;a0<K6;a0++){let _6=j0[a0];EY(P,O,_6,_6.viewport)}}else{if(_0.length>0)LY(p0,_0,O,b);if(k6)D0.render(O);EY(P,O,b)}}if(f!==null&&m===0)W6.updateMultisampleRenderTarget(f),W6.updateRenderTargetMipmap(f);if(c)M.end(j);if(O.isScene===!0)O.onAfterRender(j,O,b);if(z0.resetDefaultState(),o=-1,u=null,L.pop(),L.length>0){if(A=L[L.length-1],W6.setTextureUnits(A.state.textureUnits),R0===!0)t.setGlobalState(j.clippingPlanes,A.state.camera)}else A=null;if(C.pop(),C.length>0)P=C[C.length-1];else P=null;if(B!==null)B.renderEnd()};function SK(O,b,r,c){if(O.visible===!1)return;if(O.layers.test(b.layers)){if(O.isGroup)r=O.renderOrder;else if(O.isLOD){if(O.autoUpdate===!0)O.update(b)}else if(O.isLight){if(A.pushLight(O),O.castShadow)A.pushShadow(O)}else if(O.isSprite){let p0=b.isArrayCamera?E0:X0;if(!O.frustumCulled||O.intersectsFrustum(p0)){if(c)s0.setFromMatrixPosition(O.matrixWorld).applyMatrix4(f0);let _0=d.update(O),j0=O.material;if(j0.visible)P.push(O,_0,j0,r,s0.z,null,b)}}else if(O.isMesh||O.isLine||O.isPoints){let p0=b.isArrayCamera?E0:X0;if(!O.frustumCulled||O.intersectsFrustum(p0)){let _0=d.update(O),j0=O.material;if(c){if(O.boundingSphere!==void 0){if(O.boundingSphere===null)O.computeBoundingSphere();s0.copy(O.boundingSphere.center)}else{if(_0.boundingSphere===null)_0.computeBoundingSphere();s0.copy(_0.boundingSphere.center)}s0.applyMatrix4(O.matrixWorld).applyMatrix4(f0)}if(Array.isArray(j0)){let a0=_0.groups;for(let K6=0,_6=a0.length;K6<_6;K6++){let d0=a0[K6],O6=j0[d0.materialIndex];if(O6&&O6.visible)P.push(O,_0,O6,r,s0.z,d0,b)}}else if(j0.visible)P.push(O,_0,j0,r,s0.z,null,b)}}}let M0=O.children;for(let p0=0,_0=M0.length;p0<_0;p0++)SK(M0[p0],b,r,c)}function EY(O,b,r,c){let{opaque:s,transmissive:M0,transparent:p0}=O;if(A.setupLightsView(r),R0===!0)t.setGlobalState(j.clippingPlanes,r);if(c)B0.viewport(n.copy(c));if(s.length>0)kZ(s,b,r);if(M0.length>0)kZ(M0,b,r);if(p0.length>0)kZ(p0,b,r);B0.buffers.depth.setTest(!0),B0.buffers.depth.setMask(!0),B0.buffers.color.setMask(!0),B0.setPolygonOffset(!1)}function LY(O,b,r,c){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[c.id]===void 0){let d0=G6.has("EXT_color_buffer_half_float")||G6.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[c.id]=new H9(1,1,{generateMipmaps:!0,type:d0?f9:_9,minFilter:xQ,samples:Math.max(4,$8.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:I6.workingColorSpace})}let M0=A.state.transmissionRenderTarget[c.id],p0=c.viewport||n;M0.setSize(p0.z*j.transmissionResolutionScale,p0.w*j.transmissionResolutionScale);let _0=j.getRenderTarget(),j0=j.getActiveCubeFace(),a0=j.getActiveMipmapLevel();if(j.setRenderTarget(M0),j.getClearColor(a),K0=j.getClearAlpha(),K0<1)j.setClearColor(16777215,0.5);if(j.clear(),k6)D0.render(r);let K6=j.toneMapping;j.toneMapping=y9;let _6=c.viewport;if(c.viewport!==void 0)c.viewport=void 0;if(A.setupLightsView(c),R0===!0)t.setGlobalState(j.clippingPlanes,c);if(kZ(O,r,c),W6.updateMultisampleRenderTarget(M0),W6.updateRenderTargetMipmap(M0),G6.has("WEBGL_multisampled_render_to_texture")===!1){let d0=!1;for(let O6=0,r6=b.length;O6<r6;O6++){let l6=b[O6],{object:m6,geometry:P8,material:m0,group:g8}=l6;if(m0.side===R8&&m6.layers.test(c.layers)){let y6=m0.side;m0.side=S8,m0.needsUpdate=!0,RY(m6,r,c,P8,m0,g8),m0.side=y6,m0.needsUpdate=!0,d0=!0}}if(d0===!0)W6.updateMultisampleRenderTarget(M0),W6.updateRenderTargetMipmap(M0)}if(j.setRenderTarget(_0,j0,a0),j.setClearColor(a,K0),_6!==void 0)c.viewport=_6;j.toneMapping=K6}function kZ(O,b,r){let c=b.isScene===!0?b.overrideMaterial:null;for(let s=0,M0=O.length;s<M0;s++){let p0=O[s],{object:_0,geometry:j0,group:a0}=p0,K6=p0.material;if(K6.allowOverride===!0&&c!==null)K6=c;if(_0.layers.test(r.layers))RY(_0,b,r,j0,K6,a0)}}function RY(O,b,r,c,s,M0){if(B!==null&&s.isNodeMaterial)B.setObject(O,s);if(O.onBeforeRender(j,b,r,c,s,M0),O.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),s.onBeforeRender(j,b,r,c,O,M0),s.transparent===!0&&s.side===R8&&s.forceSinglePass===!1)s.side=S8,s.needsUpdate=!0,j.renderBufferDirect(r,b,c,s,O,M0),s.side=fQ,s.needsUpdate=!0,j.renderBufferDirect(r,b,c,s,O,M0),s.side=R8;else j.renderBufferDirect(r,b,c,s,O,M0);O.onAfterRender(j,b,r,c,s,M0)}function kY(O){let b=0;for(let r of O)if(r.texture!==null)b++;return b}function U$(O,b,r){if(b.isScene!==!0)b=B6;let c=Z6.get(O),s=A.state.lights,M0=A.state.shadowsArray,p0=s.state.version,_0=U0.getParameters(O,s.state,M0,b,r,A.state.lightProbeGridArray),j0=U0.getProgramCacheKey(_0),a0=c.programs;c.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?b.environment:null,c.fog=b.fog;let K6=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;if(c.envMap=U8.get(O.envMap||c.environment,K6),c.envMapRotation=c.environment!==null&&O.envMap===null?b.environmentRotation:O.envMapRotation,a0===void 0)O.addEventListener("dispose",P0),a0=new Map,c.programs=a0,c.programVariants=new Map;let _6=a0.get(j0);if(_6!==void 0){if(c.currentProgram===_6&&c.lightsStateVersion===p0)return BY(O,_0),_6}else{if(_0.uniforms=U0.getUniforms(O),B!==null&&O.isNodeMaterial)B.build(O,r,_0);O.onBeforeCompile(_0,j),_6=U0.acquireProgram(_0,j0),a0.set(j0,_6),c.uniforms=_0.uniforms}let d0=c.uniforms;if(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)d0.clippingPlanes=t.uniform;if(BY(O,_0),c.needsLights=HF(O),c.lightsStateVersion=p0,c.needsLights)d0.ambientLightColor.value=s.state.ambient,d0.sunLights.value=s.state.sun,d0.sunLightShadows.value=s.state.sunShadow,d0.directionalLights.value=s.state.directional,d0.directionalLightShadows.value=s.state.directionalShadow,d0.spotLights.value=s.state.spot,d0.spotLightShadows.value=s.state.spotShadow,d0.rectAreaLights.value=s.state.rectArea,d0.ltc_1.value=s.state.rectAreaLTC1,d0.ltc_2.value=s.state.rectAreaLTC2,d0.pointLights.value=s.state.point,d0.pointLightShadows.value=s.state.pointShadow,d0.hemisphereLights.value=s.state.hemi,d0.sunShadowMatrix.value=s.state.sunShadowMatrix,d0.sunShadowCascade.value=s.state.sunShadowCascade,d0.directionalShadowMatrix.value=s.state.directionalShadowMatrix,d0.spotLightMatrix.value=s.state.spotLightMatrix,d0.spotLightMap.value=s.state.spotLightMap,d0.pointShadowMatrix.value=s.state.pointShadowMatrix;return c.numLightProbeGrids=kY(A.state.lightProbeGridArray),c.currentProgram=_6,c.uniformsList=null,_6}function qF(O,b,r,c,s){let M0=Z6.get(O),p0=M0.currentProgram.id+","+c+","+s,_0=M0.programVariants.get(p0);if(_0===void 0)_0=U$(O,b,r),M0.programVariants.set(p0,_0);else M0.currentProgram=_0,M0.uniformsList=null,M0.outputColorSpace=c,M0.toneMapping=s;return _0}function DY(O){if(O.uniformsList===null){let b=O.currentProgram.getUniforms();O.uniformsList=t$.seqWithValue(b.seq,O.uniforms)}return O.uniformsList}function BY(O,b){let r=Z6.get(O);r.outputColorSpace=b.outputColorSpace,r.batching=b.batching,r.batchingColor=b.batchingColor,r.instancing=b.instancing,r.instancingColor=b.instancingColor,r.instancingMorph=b.instancingMorph,r.skinning=b.skinning,r.morphTargets=b.morphTargets,r.morphNormals=b.morphNormals,r.morphColors=b.morphColors,r.morphTargetsCount=b.morphTargetsCount,r.numClippingPlanes=b.numClippingPlanes,r.numIntersection=b.numClipIntersection,r.vertexAlphas=b.vertexAlphas,r.vertexTangents=b.vertexTangents,r.toneMapping=b.toneMapping}function NF(O,b,r,c,s){if(b.isScene!==!0)b=B6;W6.resetTextureUnits();let M0=b.fog,p0=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?b.environment:null,_0=f===null?j.outputColorSpace:f.isXRRenderTarget===!0?f.texture.colorSpace:I6.workingColorSpace,j0=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,a0=U8.get(c.envMap||p0,j0),K6=c.vertexColors===!0&&!!r.attributes.color&&r.attributes.color.itemSize===4,_6=!!r.attributes.tangent&&(!!c.normalMap||c.anisotropy>0),d0=!!r.morphAttributes.position,O6=!!r.morphAttributes.normal,r6=!!r.morphAttributes.color,l6=y9;if(c.toneMapped){if(f===null||f.isXRRenderTarget===!0)l6=j.toneMapping}let m6=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,P8=m6!==void 0?m6.length:0,m0=Z6.get(c),g8=A.state.lights;if(R0===!0){if(v0===!0||O!==u){let s6=O===u&&c.id===o;t.setState(c,O,s6)}}let y6=!1,v7=!1;if(c.version===m0.__version){if(m0.needsLights&&m0.lightsStateVersion!==g8.state.version)y6=!0;else if(s.isBatchedMesh&&m0.batching===!1)y6=!0;else if(!s.isBatchedMesh&&m0.batching===!0)y6=!0;else if(s.isBatchedMesh&&m0.batchingColor===!0&&s._colorsTexture===null)y6=!0;else if(s.isBatchedMesh&&m0.batchingColor===!1&&s._colorsTexture!==null)y6=!0;else if(s.isInstancedMesh&&m0.instancing===!1)y6=!0;else if(!s.isInstancedMesh&&m0.instancing===!0)y6=!0;else if(s.isSkinnedMesh&&m0.skinning===!1)y6=!0;else if(!s.isSkinnedMesh&&m0.skinning===!0)y6=!0;else if(s.isInstancedMesh&&m0.instancingColor===!0&&s.instanceColor===null)y6=!0;else if(s.isInstancedMesh&&m0.instancingColor===!1&&s.instanceColor!==null)y6=!0;else if(s.isInstancedMesh&&m0.instancingMorph===!0&&s.morphTexture===null)y6=!0;else if(s.isInstancedMesh&&m0.instancingMorph===!1&&s.morphTexture!==null)y6=!0;else if(m0.envMap!==a0)y6=!0;else if(c.fog===!0&&m0.fog!==M0)y6=!0;else if(m0.numClippingPlanes!==void 0&&(m0.numClippingPlanes!==t.numPlanes||m0.numIntersection!==t.numIntersection))y6=!0;else if(m0.vertexAlphas!==K6)y6=!0;else if(m0.vertexTangents!==_6)y6=!0;else if(m0.morphTargets!==d0)y6=!0;else if(m0.morphNormals!==O6)y6=!0;else if(m0.morphColors!==r6)y6=!0;else if(m0.morphTargetsCount!==P8)y6=!0;else if(m0.numLightProbeGrids!==kY(A.state.lightProbeGridArray))y6=!0;else if(m0.outputColorSpace!==_0||m0.toneMapping!==l6)v7=!0}else y6=!0,m0.__version=c.version;let C8=m0.currentProgram;if(y6===!0||v7===!0){if(C8=v7===!0?qF(c,b,s,_0,l6):U$(c,b,s),B&&c.isNodeMaterial)B.onUpdateProgram(c,C8,m0)}let DZ=!1,N7=!1,y7=!1,j6=C8.getUniforms(),V8=m0.uniforms;if(B0.useProgram(C8.program))DZ=!0,N7=!0,y7=!0;if(c.id!==o)o=c.id,N7=!0;if(DZ||u!==O){if(B0.buffers.depth.getReversed()&&O.reversedDepth!==!0)O._reversedDepth=!0,O.updateProjectionMatrix();j6.setValue(g,"projectionMatrix",O.projectionMatrix),j6.setValue(g,"viewMatrix",O.matrixWorldInverse);let q8=j6.map.cameraPosition;if(q8!==void 0)q8.setValue(g,i0.setFromMatrixPosition(O.matrixWorld));if($8.logarithmicDepthBuffer)j6.setValue(g,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2));if(c.isMeshPhongMaterial||c.isMeshToonMaterial||c.isMeshLambertMaterial||c.isMeshBasicMaterial||c.isMeshStandardMaterial||c.isShaderMaterial)j6.setValue(g,"isOrthographic",O.isOrthographicCamera===!0);if(u!==O)u=O,N7=!0,y7=!0}if(m0.needsLights){if(g8.state.sunShadowMap.length>0)j6.setValue(g,"sunShadowMap",g8.state.sunShadowMap,W6);if(g8.state.directionalShadowMap.length>0)j6.setValue(g,"directionalShadowMap",g8.state.directionalShadowMap,W6);if(g8.state.spotShadowMap.length>0)j6.setValue(g,"spotShadowMap",g8.state.spotShadowMap,W6);if(g8.state.pointShadowMap.length>0)j6.setValue(g,"pointShadowMap",g8.state.pointShadowMap,W6)}if(s.isSkinnedMesh){j6.setOptional(g,s,"bindMatrix"),j6.setOptional(g,s,"bindMatrixInverse");let s6=s.skeleton;if(s6){if(s6.boneTexture===null)s6.computeBoneTexture();j6.setValue(g,"boneTexture",s6.boneTexture,W6)}}if(s.isBatchedMesh){if(j6.setOptional(g,s,"batchingTexture"),j6.setValue(g,"batchingTexture",s._matricesTexture,W6),j6.setOptional(g,s,"batchingIdTexture"),j6.setValue(g,"batchingIdTexture",s._indirectTexture,W6),j6.setOptional(g,s,"batchingColorTexture"),s._colorsTexture!==null)j6.setValue(g,"batchingColorTexture",s._colorsTexture,W6)}let k9=r.morphAttributes;if(k9.position!==void 0||k9.normal!==void 0||k9.color!==void 0)o0.update(s,r,C8);if(N7||m0.receiveShadow!==s.receiveShadow)m0.receiveShadow=s.receiveShadow,j6.setValue(g,"receiveShadow",s.receiveShadow);if((c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial)&&c.envMap===null&&b.environment!==null)V8.envMapIntensity.value=b.environmentIntensity;if(V8.dfgLUT!==void 0)V8.dfgLUT.value=wL();if(N7){if(j6.setValue(g,"toneMappingExposure",j.toneMappingExposure),m0.needsLights)FF(V8,y7);if(M0&&c.fog===!0)J0.refreshFogUniforms(V8,M0);if(J0.refreshMaterialUniforms(V8,c,n0,g0,A.state.transmissionRenderTarget[O.id]),m0.needsLights&&m0.numLightProbeGrids>0){let s6=I,q8=0;for(let T9 of A.state.lightProbeGridArray){if(T9.texture===null)continue;s6.textures[q8]=T9.texture,s6.min[q8]=T9.boundingBox.min,s6.max[q8]=T9.boundingBox.max,s6.resolution[q8]=T9.resolution,s6.intensity[q8]=T9.intensity,q8++}for(let T9 in s6)s6[T9].length=q8;V8.probesSH.value=s6.textures,V8.probesMin.value=s6.min,V8.probesMax.value=s6.max,V8.probesResolution.value=s6.resolution,V8.probesIntensity.value=s6.intensity}t$.upload(g,DY(m0),V8,W6)}if(c.isShaderMaterial&&c.uniformsNeedUpdate===!0)t$.upload(g,DY(m0),V8,W6),c.uniformsNeedUpdate=!1;if(c.isSpriteMaterial)j6.setValue(g,"center",s.center);if(j6.setValue(g,"modelViewMatrix",s.modelViewMatrix),j6.setValue(g,"normalMatrix",s.normalMatrix),j6.setValue(g,"modelMatrix",s.matrixWorld),c.uniformsGroups!==void 0){let s6=c.uniformsGroups;for(let q8=0,T9=s6.length;q8<T9;q8++){let MY=s6[q8];I0.update(MY,C8),I0.bind(MY,C8)}}return C8}function FF(O,b){O.ambientLightColor.needsUpdate=b,O.sunLights.needsUpdate=b,O.sunLightShadows.needsUpdate=b,O.directionalLights.needsUpdate=b,O.directionalLightShadows.needsUpdate=b,O.pointLights.needsUpdate=b,O.pointLightShadows.needsUpdate=b,O.spotLights.needsUpdate=b,O.spotLightShadows.needsUpdate=b,O.rectAreaLights.needsUpdate=b,O.hemisphereLights.needsUpdate=b}function HF(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return p},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return f},this.setRenderTargetTextures=function(O,b,r){let c=Z6.get(O);if(c.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,c.__autoAllocateDepthBuffer===!1)c.__useRenderToTexture=!1;Z6.get(O.texture).__webglTexture=b,Z6.get(O.depthTexture).__webglTexture=c.__autoAllocateDepthBuffer?void 0:r,c.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,b){let r=Z6.get(O);r.__webglFramebuffer=b,r.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(O,b=0,r=0){f=O,p=b,m=r;let c=null,s=!1,M0=!1;if(O){let _0=Z6.get(O);if(_0.__useDefaultFramebuffer!==void 0){B0.bindFramebuffer(g.FRAMEBUFFER,_0.__webglFramebuffer),n.copy(O.viewport),G0.copy(O.scissor),F0=O.scissorTest,B0.viewport(n),B0.scissor(G0),B0.setScissorTest(F0),o=-1;return}else if(_0.__webglFramebuffer===void 0)W6.setupRenderTarget(O);else if(_0.__hasExternalTextures)W6.rebindTextures(O,Z6.get(O.texture).__webglTexture,Z6.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let K6=O.depthTexture;if(_0.__boundDepthTexture!==K6){if(K6!==null&&Z6.has(K6)&&(O.width!==K6.image.width||O.height!==K6.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W6.setupDepthRenderbuffer(O)}}let j0=O.texture;if(j0.isData3DTexture||j0.isDataArrayTexture||j0.isCompressedArrayTexture)M0=!0;let a0=Z6.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget){if(Array.isArray(a0[b]))c=a0[b][r];else c=a0[b];s=!0}else if(O.samples>0&&W6.useMultisampledRTT(O)===!1)c=Z6.get(O).__webglMultisampledFramebuffer;else if(Array.isArray(a0))c=a0[r];else c=a0;n.copy(O.viewport),G0.copy(O.scissor),F0=O.scissorTest}else n.copy(L6).multiplyScalar(n0).round(),G0.copy(Q6).multiplyScalar(n0).round(),F0=C6;if(r!==0)c=w;if(B0.bindFramebuffer(g.FRAMEBUFFER,c))B0.drawBuffers(O,c);if(B0.viewport(n),B0.scissor(G0),B0.setScissorTest(F0),s){let _0=Z6.get(O.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+b,_0.__webglTexture,r)}else if(M0){let _0=b;for(let j0=0;j0<O.textures.length;j0++){let a0=Z6.get(O.textures[j0]);g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+j0,a0.__webglTexture,r,_0)}}else if(O!==null&&r!==0){let _0=Z6.get(O.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,_0.__webglTexture,r)}o=-1};function OY(O){let b=Z6.get(O);if(b.__readFormat!==O.format||b.__readType!==O.type)b.__readFormat=O.format,b.__readType=O.type,b.__formatReadable=$8.textureFormatReadable(O.format),b.__typeReadable=$8.textureTypeReadable(O.type);return b}if(this.readRenderTargetPixels=function(O,b,r,c,s,M0,p0,_0=0){if(!(O&&O.isWebGLRenderTarget)){t0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j0=Z6.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&p0!==void 0)j0=j0[p0];if(Array.isArray(j0))j0=j0[0];if(j0){let a0=B0.getBoundFramebuffer(g.READ_FRAMEBUFFER);B0.bindFramebuffer(g.READ_FRAMEBUFFER,j0);try{let K6=O.textures[_0],_6=K6.format,d0=K6.type;if(O.textures.length>1)g.readBuffer(g.COLOR_ATTACHMENT0+_0);let O6=OY(K6);if(O6.__formatReadable===!1){t0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(O6.__typeReadable===!1){t0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(b>=0&&b<=O.width-c&&(r>=0&&r<=O.height-s))g.readPixels(b,r,c,s,Y0.convert(_6),Y0.convert(d0),M0)}finally{B0.bindFramebuffer(g.READ_FRAMEBUFFER,a0)}}},this.readRenderTargetPixelsAsync=async function(O,b,r,c,s,M0,p0,_0=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j0=Z6.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&p0!==void 0)j0=j0[p0];if(Array.isArray(j0))j0=j0[0];if(j0)if(b>=0&&b<=O.width-c&&(r>=0&&r<=O.height-s)){let a0=B0.getBoundFramebuffer(g.READ_FRAMEBUFFER);B0.bindFramebuffer(g.READ_FRAMEBUFFER,j0);let K6=O.textures[_0],_6=K6.format,d0=K6.type;if(O.textures.length>1)g.readBuffer(g.COLOR_ATTACHMENT0+_0);let O6=OY(K6);if(O6.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(O6.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let r6=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,r6),g.bufferData(g.PIXEL_PACK_BUFFER,M0.byteLength,g.STREAM_READ),g.readPixels(b,r,c,s,Y0.convert(_6),Y0.convert(d0),0),g.bindBuffer(g.PIXEL_PACK_BUFFER,null),B0.bindFramebuffer(g.READ_FRAMEBUFFER,a0);let l6=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);return g.flush(),await NU(g,l6,4),g.bindBuffer(g.PIXEL_PACK_BUFFER,r6),g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,M0),g.bindBuffer(g.PIXEL_PACK_BUFFER,null),g.deleteBuffer(r6),g.deleteSync(l6),M0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,b=null,r=0){let c=Math.pow(2,-r),s=Math.floor(O.image.width*c),M0=Math.floor(O.image.height*c),p0=b!==null?b.x:0,_0=b!==null?b.y:0;W6.setTexture2D(O,0),B0.activeTexture(g.TEXTURE0),g.copyTexSubImage2D(g.TEXTURE_2D,r,0,0,p0,_0,s,M0),B0.unbindTexture()},this.copyTextureToTexture=function(O,b,r=null,c=null,s=0,M0=0){let p0,_0,j0,a0,K6,_6,d0,O6,r6,l6=O.isCompressedTexture?O.mipmaps[M0]:O.image;if(r!==null)p0=r.max.x-r.min.x,_0=r.max.y-r.min.y,j0=r.isBox3?r.max.z-r.min.z:1,a0=r.min.x,K6=r.min.y,_6=r.isBox3?r.min.z:0;else{let j6=Math.pow(2,-s);if(p0=Math.floor(O.width*j6),_0=Math.floor(O.height*j6),O.isDataArrayTexture)j0=l6.depth;else if(O.isData3DTexture)j0=Math.floor(l6.depth*j6);else j0=1;a0=0,K6=0,_6=0}if(c!==null)d0=c.x,O6=c.y,r6=c.z;else d0=0,O6=0,r6=0;let m6=Y0.convert(b.format),P8=Y0.convert(b.type),m0;if(b.isData3DTexture)W6.setTexture3D(b,0),m0=g.TEXTURE_3D;else if(b.isDataArrayTexture||b.isCompressedArrayTexture)W6.setTexture2DArray(b,0),m0=g.TEXTURE_2D_ARRAY;else W6.setTexture2D(b,0),m0=g.TEXTURE_2D;B0.activeTexture(g.TEXTURE0),B0.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,b.flipY),B0.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),B0.pixelStorei(g.UNPACK_ALIGNMENT,b.unpackAlignment);let g8=B0.getParameter(g.UNPACK_ROW_LENGTH),y6=B0.getParameter(g.UNPACK_IMAGE_HEIGHT),v7=B0.getParameter(g.UNPACK_SKIP_PIXELS),C8=B0.getParameter(g.UNPACK_SKIP_ROWS),DZ=B0.getParameter(g.UNPACK_SKIP_IMAGES);B0.pixelStorei(g.UNPACK_ROW_LENGTH,l6.width),B0.pixelStorei(g.UNPACK_IMAGE_HEIGHT,l6.height),B0.pixelStorei(g.UNPACK_SKIP_PIXELS,a0),B0.pixelStorei(g.UNPACK_SKIP_ROWS,K6),B0.pixelStorei(g.UNPACK_SKIP_IMAGES,_6);let N7=O.isDataArrayTexture||O.isData3DTexture,y7=b.isDataArrayTexture||b.isData3DTexture;if(O.isDepthTexture){let j6=Z6.get(O),V8=Z6.get(b),k9=Z6.get(j6.__renderTarget),s6=Z6.get(V8.__renderTarget);B0.bindFramebuffer(g.READ_FRAMEBUFFER,k9.__webglFramebuffer),B0.bindFramebuffer(g.DRAW_FRAMEBUFFER,s6.__webglFramebuffer);for(let q8=0;q8<j0;q8++){if(N7)g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,Z6.get(O).__webglTexture,s,_6+q8),g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,Z6.get(b).__webglTexture,M0,r6+q8);g.blitFramebuffer(a0,K6,a0+p0,K6+_0,d0,O6,d0+p0,O6+_0,g.DEPTH_BUFFER_BIT,g.NEAREST)}B0.bindFramebuffer(g.READ_FRAMEBUFFER,null),B0.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else if(s!==0||O.isRenderTargetTexture||Z6.has(O)){let j6=Z6.get(O),V8=Z6.get(b);B0.bindFramebuffer(g.READ_FRAMEBUFFER,v),B0.bindFramebuffer(g.DRAW_FRAMEBUFFER,y);for(let k9=0;k9<j0;k9++){if(N7)g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,j6.__webglTexture,s,_6+k9);else g.framebufferTexture2D(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,j6.__webglTexture,s);if(y7)g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,V8.__webglTexture,M0,r6+k9);else g.framebufferTexture2D(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,V8.__webglTexture,M0);if(s!==0)g.blitFramebuffer(a0,K6,a0+p0,K6+_0,d0,O6,d0+p0,O6+_0,g.COLOR_BUFFER_BIT,g.NEAREST);else if(y7)g.copyTexSubImage3D(m0,M0,d0,O6,r6+k9,a0,K6,p0,_0);else g.copyTexSubImage2D(m0,M0,d0,O6,a0,K6,p0,_0)}B0.bindFramebuffer(g.READ_FRAMEBUFFER,null),B0.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else if(y7)if(O.isDataTexture||O.isData3DTexture)g.texSubImage3D(m0,M0,d0,O6,r6,p0,_0,j0,m6,P8,l6.data);else if(b.isCompressedArrayTexture)g.compressedTexSubImage3D(m0,M0,d0,O6,r6,l6.width,l6.height,j0,m6,l6.data);else g.texSubImage3D(m0,M0,d0,O6,r6,p0,_0,j0,m6,P8,l6);else if(O.isDataTexture)g.texSubImage2D(g.TEXTURE_2D,M0,d0,O6,p0,_0,m6,P8,l6.data);else if(O.isCompressedTexture)g.compressedTexSubImage2D(g.TEXTURE_2D,M0,d0,O6,l6.width,l6.height,m6,l6.data);else g.texSubImage2D(g.TEXTURE_2D,M0,d0,O6,p0,_0,m6,P8,l6);if(B0.pixelStorei(g.UNPACK_ROW_LENGTH,g8),B0.pixelStorei(g.UNPACK_IMAGE_HEIGHT,y6),B0.pixelStorei(g.UNPACK_SKIP_PIXELS,v7),B0.pixelStorei(g.UNPACK_SKIP_ROWS,C8),B0.pixelStorei(g.UNPACK_SKIP_IMAGES,DZ),M0===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0)g.generateMipmap(m0);B0.unbindTexture()},this.initRenderTarget=function(O){if(Z6.get(O).__webglFramebuffer===void 0)W6.setupRenderTarget(O)},this.initTexture=function(O){if(O.isCubeTexture)W6.setTextureCube(O,0);else if(O.isData3DTexture)W6.setTexture3D(O,0);else if(O.isDataArrayTexture||O.isCompressedArrayTexture)W6.setTexture2DArray(O,0);else W6.setTexture2D(O,0);B0.unbindTexture()},this.resetState=function(){p=0,m=0,f=null,B0.reset(),z0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qX}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(Q){this._outputColorSpace=Q;let $=this.getContext();$.drawingBufferColorSpace=I6._getDrawingBufferColorSpace(Q),$.unpackColorSpace=I6._getUnpackColorSpace()}}var H8={brown:{bg:"#8b4513",hex:9127187,text:"#ffffff",name:"Marrón"},skyblue:{bg:"#0ea5e9",hex:959977,text:"#ffffff",name:"Celeste"},pink:{bg:"#db2777",hex:14362487,text:"#ffffff",name:"Rosa"},orange:{bg:"#f97316",hex:16347926,text:"#ffffff",name:"Naranja"},red:{bg:"#dc2626",hex:14427686,text:"#ffffff",name:"Rojo"},yellow:{bg:"#eab308",hex:15381256,text:"#3b1d02",name:"Amarillo"},green:{bg:"#16a34a",hex:1483594,text:"#ffffff",name:"Verde"},darkblue:{bg:"#1d4ed8",hex:1920728,text:"#ffffff",name:"Azul Oscuro"},station:{bg:"#312e81",hex:4405450,text:"#fde047",name:"Estación Nocturna (3)"},utility:{bg:"#475569",hex:4674921,text:"#ffffff",name:"Servicio Público"}},l0=[{id:0,name:"SALIDA",sub:"Ayuntamiento · +ℳ 200",type:"go",icon:"\uD83C\uDFDB️",landmark:"ayuntamiento"},{id:1,name:"Los Montecillos",type:"property",group:"brown",price:60,houseCost:50,rents:[2,10,30,90,160,250]},{id:2,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:3,name:"Bda. Las Torres",type:"property",group:"brown",price:60,houseCost:50,rents:[4,20,60,180,320,450]},{id:4,name:"IBI Dos Hermanas",type:"tax",amount:200,icon:"\uD83D\uDCB8"},{id:5,name:"PRIVÉ",sub:"Estación 1/3",type:"station",group:"station",price:200,icon:"\uD83E\uDEA9",landmark:"prive"},{id:6,name:"Av. de Andalucía",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:7,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:8,name:"C/ Las Botijas",type:"property",group:"skyblue",price:100,houseCost:50,rents:[6,30,90,270,400,550]},{id:9,name:"La Moneda",type:"property",group:"skyblue",price:120,houseCost:50,rents:[8,40,100,300,450,600]},{id:10,name:"Gonzalo Nazareno",sub:"Cárcel / De Visita",type:"jail",icon:"\uD83C\uDFEB",landmark:"gonzalo"},{id:11,name:"C/ La Mina",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:12,name:"Luz Nazarena",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA1",landmark:"luz"},{id:13,name:"Pza. Emigrante",type:"property",group:"pink",price:140,houseCost:100,rents:[10,50,150,450,625,750]},{id:14,name:"La Almona",type:"property",group:"pink",price:160,houseCost:100,rents:[12,60,180,500,700,900],landmark:"almona"},{id:15,name:"LA B3",sub:"Estación 2/3",type:"station",group:"station",price:200,icon:"\uD83C\uDFA7",landmark:"b3"},{id:16,name:"Pza. del Arenal",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950],landmark:"arenal"},{id:17,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:18,name:"C/ Real Utrera",type:"property",group:"orange",price:180,houseCost:100,rents:[14,70,200,550,750,950]},{id:19,name:"C/ Ntra. Sra. Valme",type:"property",group:"orange",price:200,houseCost:100,rents:[16,80,220,600,800,1000]},{id:20,name:"La Alquería",sub:"Parking Gratuito",type:"parking",icon:"\uD83C\uDF33",landmark:"alqueria"},{id:21,name:"Parque Pinos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050],landmark:"pinos"},{id:22,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:23,name:"Av. Reyes Católicos",type:"property",group:"red",price:220,houseCost:150,rents:[18,90,250,700,875,1050]},{id:24,name:"Vistazul Feria",type:"property",group:"red",price:240,houseCost:150,rents:[20,100,300,750,925,1100],landmark:"feria"},{id:25,name:"CLUB KRISTAL",sub:"Estación 3/3",type:"station",group:"station",price:200,icon:"\uD83D\uDC8E",landmark:"kristal"},{id:26,name:"Sevilla Factory",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"mall"},{id:27,name:"WAY Dos Hermanas",type:"property",group:"yellow",price:260,houseCost:150,rents:[22,110,330,800,975,1150],landmark:"way"},{id:28,name:"Agua Emasesa",type:"utility",group:"utility",price:150,icon:"\uD83D\uDCA7",landmark:"agua"},{id:29,name:"Gran Hipódromo",type:"property",group:"yellow",price:280,houseCost:150,rents:[24,120,360,850,1025,1200],landmark:"hipodromo"},{id:30,name:"¡Al Gonzalo Nazareno!",sub:"Directo a Jefatura",type:"gojail",icon:"\uD83D\uDEA8",landmark:"gojail"},{id:31,name:"Av. de España",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:32,name:"Olivar Quintos",type:"property",group:"green",price:300,houseCost:200,rents:[26,130,390,900,1100,1275]},{id:33,name:"Caja Nazarena",type:"chest",icon:"\uD83C\uDFDB️"},{id:34,name:"Entrenúcleos",type:"property",group:"green",price:320,houseCost:200,rents:[28,150,450,1000,1200,1400],landmark:"entrenucleos"},{id:35,name:"Romería Valme",sub:"+ℳ 100 Fiesta",type:"festivity",bonus:100,icon:"\uD83C\uDF38",landmark:"valme"},{id:36,name:"Suerte",type:"chance",icon:"\uD83C\uDF40"},{id:37,name:"Montequinto",type:"property",group:"darkblue",price:350,houseCost:200,rents:[35,175,500,1100,1300,1500],landmark:"montequinto"},{id:38,name:"Tasa de Feria",type:"tax",amount:100,icon:"\uD83C\uDFA1"},{id:39,name:"Condequinto",type:"property",group:"darkblue",price:400,houseCost:200,rents:[50,200,600,1400,1700,2000],landmark:"condequinto"}],Hq=[0,50,100,200],e$=[{text:"¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra ℳ 200.",action:"moveTo",target:15},{text:"Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:5},{text:"Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras ℳ 200).",action:"moveTo",target:25},{text:"Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!",action:"jail"},{text:"Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!",action:"jailCard"},{text:"Vuelves a la Plaza de la Constitución (Salida) y cobras ℳ 200.",action:"moveTo",target:0},{text:"Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.",action:"moveTo",target:39},{text:"Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.",action:"moveBack",steps:3},{text:"¡Premio de la Lotería en la administración del Arenal! Cobras ℳ 150.",action:"gain",amount:150},{text:"Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas ℳ 75.",action:"pay",amount:75},{text:"Reforma obligatoria de fachadas: pagas ℳ 25 por cada casa y ℳ 100 por cada hotel.",action:"repairs",house:25,hotel:100},{text:"Te toca pagar la ronda de tapas en el centro: das ℳ 25 a cada jugador.",action:"payEach",amount:25}],QZ=[{text:"¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras ℳ 200.",action:"gain",amount:200},{text:"Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.",action:"jailCard"},{text:"Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!",action:"jail"},{text:"Encuentras un sobre paseando por el Parque de la Alquería. Cobras ℳ 100.",action:"gain",amount:100},{text:"Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas ℳ 50.",action:"pay",amount:50},{text:"Es tu cumpleaños y tu peña nazarena te hace bote: cobras ℳ 30 de cada jugador.",action:"collectEach",amount:30},{text:"Devolución de Hacienda local. Cobras ℳ 50.",action:"gain",amount:50},{text:"Gastos de comunidad en Montequinto. Pagas ℳ 100.",action:"pay",amount:100},{text:"Subvención cultural de La Almona. Cobras ℳ 100.",action:"gain",amount:100},{text:"Cuota del club en el Gran Hipódromo. Pagas ℳ 50.",action:"pay",amount:50},{text:"Mantenimiento de tus propiedades: ℳ 40 por casa y ℳ 115 por hotel.",action:"repairs",house:40,hotel:115},{text:"¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra ℳ 200.",action:"moveTo",target:0}],w8=[{id:"green",label:"Verde",color:"#2ca657",hex:2926167},{id:"blue",label:"Azul",color:"#4c8ed1",hex:5017297},{id:"purple",label:"Morado",color:"#7564b3",hex:7693491},{id:"pink",label:"Rosa",color:"#cc6690",hex:13395600},{id:"orange",label:"Naranja",color:"#df8330",hex:14648112},{id:"teal",label:"Turquesa",color:"#2ba0a3",hex:2859171}],v8=[{id:"tophat",emoji:"\uD83C\uDFA9",label:"Sombrero de Copa",color:"#2ca657",hex:2926167},{id:"dog",emoji:"\uD83D\uDC15",label:"Perrito Scottie",color:"#4c8ed1",hex:5017297},{id:"car",emoji:"\uD83C\uDFCE️",label:"Coche Clásico",color:"#7564b3",hex:7693491},{id:"ship",emoji:"\uD83D\uDEA2",label:"Barco Acorazado",color:"#cc6690",hex:13395600},{id:"boot",emoji:"\uD83E\uDD7E",label:"Bota Clásica",color:"#df8330",hex:14648112},{id:"thimble",emoji:"\uD83E\uDEA1",label:"Dedal de Plata",color:"#2ba0a3",hex:2859171},{id:"cat",emoji:"\uD83D\uDC08",label:"Gato",color:"#2ca657",hex:2926167},{id:"penguin",emoji:"\uD83D\uDC27",label:"Pingüino",color:"#4c8ed1",hex:5017297},{id:"duck",emoji:"\uD83E\uDD86",label:"Patito",color:"#7564b3",hex:7693491},{id:"dino",emoji:"\uD83E\uDD96",label:"T-Rex",color:"#cc6690",hex:13395600},{id:"olive",emoji:"\uD83E\uDED2",label:"Aceituna Nazarena",color:"#df8330",hex:14648112},{id:"disco",emoji:"\uD83E\uDEA9",label:"Bola Disco",color:"#2ba0a3",hex:2859171}];var Gq={type:"change"},nX={type:"start"},zq={type:"end"},gJ=new a7,Vq=new W9,vL=Math.cos(70*N9.DEG2RAD),G8=new T,d8=2*Math.PI,f6={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sX=0.000001;class iX extends wJ{constructor(Q,$=null){super(Q,$);if(this.state=f6.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:z7.ROTATE,MIDDLE:z7.DOLLY,RIGHT:z7.PAN},this.touches={ONE:E7.ROTATE,TWO:E7.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new F9,this._lastTargetPosition=new T,this._quat=new F9().setFromUnitVectors(Q.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new o$,this._sphericalDelta=new o$,this._scale=1,this._panOffset=new T,this._rotateStart=new e,this._rotateEnd=new e,this._rotateDelta=new e,this._panStart=new e,this._panEnd=new e,this._panDelta=new e,this._dollyStart=new e,this._dollyEnd=new e,this._dollyDelta=new e,this._dollyDirection=new T,this._mouse=new e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fL.bind(this),this._onPointerDown=yL.bind(this),this._onPointerUp=hL.bind(this),this._onContextMenu=lL.bind(this),this._onMouseWheel=gL.bind(this),this._onKeyDown=pL.bind(this),this._onTouchStart=mL.bind(this),this._onTouchMove=uL.bind(this),this._onMouseDown=xL.bind(this),this._onMouseMove=bL.bind(this),this._interceptControlDown=dL.bind(this),this._interceptControlUp=cL.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(Q){if(this._cursorStyle=Q,Q==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(Q){super.connect(Q),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=f6.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(Q){Q.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=Q}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Gq),this.update(),this.state=f6.NONE}pan(Q,$){this._pan(Q,$),this.update()}dollyIn(Q){this._dollyIn(Q),this.update()}dollyOut(Q){this._dollyOut(Q),this.update()}rotateLeft(Q){this._rotateLeft(Q),this.update()}rotateUp(Q){this._rotateUp(Q),this.update()}update(Q=null){let $=this.object.position;if(G8.copy($).sub(this.target),G8.applyQuaternion(this._quat),this._spherical.setFromVector3(G8),this.autoRotate&&this.state===f6.NONE)this._rotateLeft(this._getAutoRotationAngle(Q));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Z=this.minAzimuthAngle,J=this.maxAzimuthAngle;if(isFinite(Z)&&isFinite(J)){if(Z<-Math.PI)Z+=d8;else if(Z>Math.PI)Z-=d8;if(J<-Math.PI)J+=d8;else if(J>Math.PI)J-=d8;if(Z<=J)this._spherical.theta=Math.max(Z,Math.min(J,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Z+J)/2?Math.max(Z,this._spherical.theta):Math.min(J,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=X!=this._spherical.radius}if(G8.setFromSpherical(this._spherical),G8.applyQuaternion(this._quatInverse),$.copy(this.target).add(G8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let Y=G8.length();X=this._clampDistance(Y*this._scale);let W=Y-X;this.object.position.addScaledVector(this._dollyDirection,W),this.object.updateMatrixWorld(),K=!!W}else if(this.object.isOrthographicCamera){let Y=new T(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let W=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=W!==this.object.zoom;let U=new T(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(Y),this.object.updateMatrixWorld(),X=G8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(gJ.origin.copy(this.object.position),gJ.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gJ.direction))<vL)this.object.lookAt(this.target);else Vq.setFromNormalAndCoplanarPoint(this.object.up,this.target),gJ.intersectPlane(Vq,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>sX||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sX||this._lastTargetPosition.distanceToSquared(this.target)>sX)return this.dispatchEvent(Gq),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(Q){if(Q!==null)return d8/60*this.autoRotateSpeed*Q;else return d8/60/60*this.autoRotateSpeed}_getZoomScale(Q){let $=Math.abs(Q*0.01);return Math.pow(0.95,this.zoomSpeed*$)}_rotateLeft(Q){this._sphericalDelta.theta-=Q}_rotateUp(Q){this._sphericalDelta.phi-=Q}_panLeft(Q,$){G8.setFromMatrixColumn($,0),G8.multiplyScalar(-Q),this._panOffset.add(G8)}_panUp(Q,$){if(this.screenSpacePanning===!0)G8.setFromMatrixColumn($,1);else G8.setFromMatrixColumn($,0),G8.crossVectors(this.object.up,G8);G8.multiplyScalar(Q),this._panOffset.add(G8)}_pan(Q,$){let Z=this.domElement;if(this.object.isPerspectiveCamera){let J=this.object.position;G8.copy(J).sub(this.target);let K=G8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*Q*K/Z.clientHeight,this.object.matrix),this._panUp(2*$*K/Z.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(Q*(this.object.right-this.object.left)/this.object.zoom/Z.clientWidth,this.object.matrix),this._panUp($*(this.object.top-this.object.bottom)/this.object.zoom/Z.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(Q){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=Q;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(Q){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=Q;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(Q,$){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Z=this.domElement.getBoundingClientRect(),J=Q-Z.left,K=$-Z.top,X=Z.width,Y=Z.height;this._mouse.x=J/X*2-1,this._mouse.y=-(K/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(Q){return Math.max(this.minDistance,Math.min(this.maxDistance,Q))}_handleMouseDownRotate(Q){this._rotateStart.set(Q.clientX,Q.clientY)}_handleMouseDownDolly(Q){this._updateZoomParameters(Q.clientX,Q.clientY),this._dollyStart.set(Q.clientX,Q.clientY)}_handleMouseDownPan(Q){this._panStart.set(Q.clientX,Q.clientY)}_handleMouseMoveRotate(Q){this._rotateEnd.set(Q.clientX,Q.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let $=this.domElement;this._rotateLeft(d8*this._rotateDelta.x/$.clientHeight),this._rotateUp(d8*this._rotateDelta.y/$.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(Q){if(this._dollyEnd.set(Q.clientX,Q.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(Q){this._panEnd.set(Q.clientX,Q.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(Q){if(this._updateZoomParameters(Q.clientX,Q.clientY),Q.deltaY<0)this._dollyIn(this._getZoomScale(Q.deltaY));else if(Q.deltaY>0)this._dollyOut(this._getZoomScale(Q.deltaY));this.update()}_handleKeyDown(Q){let $=!1;switch(Q.code){case this.keys.UP:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate)this._rotateUp(d8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);$=!0;break;case this.keys.BOTTOM:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate)this._rotateUp(-d8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);$=!0;break;case this.keys.LEFT:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate)this._rotateLeft(d8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);$=!0;break;case this.keys.RIGHT:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate)this._rotateLeft(-d8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);$=!0;break}if($)Q.preventDefault(),this.update()}_handleTouchStartRotate(Q){if(this._pointers.length===1)this._rotateStart.set(Q.pageX,Q.pageY);else{let $=this._getSecondPointerPosition(Q),Z=0.5*(Q.pageX+$.x),J=0.5*(Q.pageY+$.y);this._rotateStart.set(Z,J)}}_handleTouchStartPan(Q){if(this._pointers.length===1)this._panStart.set(Q.pageX,Q.pageY);else{let $=this._getSecondPointerPosition(Q),Z=0.5*(Q.pageX+$.x),J=0.5*(Q.pageY+$.y);this._panStart.set(Z,J)}}_handleTouchStartDolly(Q){let $=this._getSecondPointerPosition(Q),Z=Q.pageX-$.x,J=Q.pageY-$.y,K=Math.sqrt(Z*Z+J*J);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(Q){if(this.enableZoom)this._handleTouchStartDolly(Q);if(this.enablePan)this._handleTouchStartPan(Q)}_handleTouchStartDollyRotate(Q){if(this.enableZoom)this._handleTouchStartDolly(Q);if(this.enableRotate)this._handleTouchStartRotate(Q)}_handleTouchMoveRotate(Q){if(this._pointers.length==1)this._rotateEnd.set(Q.pageX,Q.pageY);else{let Z=this._getSecondPointerPosition(Q),J=0.5*(Q.pageX+Z.x),K=0.5*(Q.pageY+Z.y);this._rotateEnd.set(J,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let $=this.domElement;this._rotateLeft(d8*this._rotateDelta.x/$.clientHeight),this._rotateUp(d8*this._rotateDelta.y/$.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(Q){if(this._pointers.length===1)this._panEnd.set(Q.pageX,Q.pageY);else{let $=this._getSecondPointerPosition(Q),Z=0.5*(Q.pageX+$.x),J=0.5*(Q.pageY+$.y);this._panEnd.set(Z,J)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(Q){let $=this._getSecondPointerPosition(Q),Z=Q.pageX-$.x,J=Q.pageY-$.y,K=Math.sqrt(Z*Z+J*J);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=(Q.pageX+$.x)*0.5,Y=(Q.pageY+$.y)*0.5;this._updateZoomParameters(X,Y)}_handleTouchMoveDollyPan(Q){if(this.enableZoom)this._handleTouchMoveDolly(Q);if(this.enablePan)this._handleTouchMovePan(Q)}_handleTouchMoveDollyRotate(Q){if(this.enableZoom)this._handleTouchMoveDolly(Q);if(this.enableRotate)this._handleTouchMoveRotate(Q)}_addPointer(Q){this._pointers.push(Q.pointerId)}_removePointer(Q){delete this._pointerPositions[Q.pointerId];for(let $=0;$<this._pointers.length;$++)if(this._pointers[$]==Q.pointerId){this._pointers.splice($,1);return}}_isTrackingPointer(Q){for(let $=0;$<this._pointers.length;$++)if(this._pointers[$]==Q.pointerId)return!0;return!1}_trackPointer(Q){let $=this._pointerPositions[Q.pointerId];if($===void 0)$=new e,this._pointerPositions[Q.pointerId]=$;$.set(Q.pageX,Q.pageY)}_getSecondPointerPosition(Q){let $=Q.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[$]}_customWheelEvent(Q){let $=Q.deltaMode,Z={clientX:Q.clientX,clientY:Q.clientY,deltaY:Q.deltaY};switch($){case 1:Z.deltaY*=16;break;case 2:Z.deltaY*=100;break}if(Q.ctrlKey&&!this._controlActive)Z.deltaY*=10;return Z}}function yL(Q){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(Q.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(Q))return;if(this._addPointer(Q),Q.pointerType==="touch")this._onTouchStart(Q);else this._onMouseDown(Q);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function fL(Q){if(this.enabled===!1)return;if(Q.pointerType==="touch")this._onTouchMove(Q);else this._onMouseMove(Q)}function hL(Q){switch(this._removePointer(Q),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(Q.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zq),this.state=f6.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let $=this._pointers[0],Z=this._pointerPositions[$];this._onTouchStart({pointerId:$,pageX:Z.x,pageY:Z.y});break}}function xL(Q){let $;switch(Q.button){case 0:$=this.mouseButtons.LEFT;break;case 1:$=this.mouseButtons.MIDDLE;break;case 2:$=this.mouseButtons.RIGHT;break;default:$=-1}switch($){case z7.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(Q),this.state=f6.DOLLY;break;case z7.ROTATE:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(Q),this.state=f6.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(Q),this.state=f6.ROTATE}break;case z7.PAN:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(Q),this.state=f6.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(Q),this.state=f6.PAN}break;default:this.state=f6.NONE}if(this.state!==f6.NONE)this.dispatchEvent(nX)}function bL(Q){switch(this.state){case f6.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(Q);break;case f6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(Q);break;case f6.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(Q);break}}function gL(Q){if(this.enabled===!1||this.enableZoom===!1||this.state!==f6.NONE)return;Q.preventDefault(),this.dispatchEvent(nX),this._handleMouseWheel(this._customWheelEvent(Q)),this.dispatchEvent(zq)}function pL(Q){if(this.enabled===!1)return;this._handleKeyDown(Q)}function mL(Q){switch(this._trackPointer(Q),this._pointers.length){case 1:switch(this.touches.ONE){case E7.ROTATE:if(this.enableRotate===!1){this.state=f6.NONE;break}this._handleTouchStartRotate(Q),this.state=f6.TOUCH_ROTATE;break;case E7.PAN:if(this.enablePan===!1){this.state=f6.NONE;break}this._handleTouchStartPan(Q),this.state=f6.TOUCH_PAN;break;default:this.state=f6.NONE}break;case 2:switch(this.touches.TWO){case E7.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(Q),this.state=f6.TOUCH_DOLLY_PAN;break;case E7.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(Q),this.state=f6.TOUCH_DOLLY_ROTATE;break;default:this.state=f6.NONE}break;default:this.state=f6.NONE}if(this.state!==f6.NONE)this.dispatchEvent(nX)}function uL(Q){switch(this._trackPointer(Q),this.state){case f6.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(Q),this.update();break;case f6.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(Q),this.update();break;case f6.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(Q),this.update();break;case f6.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(Q),this.update();break;default:this.state=f6.NONE}}function lL(Q){if(this.enabled===!1)return;Q.preventDefault()}function dL(Q){if(Q.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function cL(Q){if(Q.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class oX extends bQ{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let Q=new J6;Q.deleteAttribute("uv");let $=new q0({side:S8}),Z=new q0,J=new pQ(16777215,900,28,2);J.position.set(0.418,16.199,0.3),this.add(J);let K=new N0(Q,$);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let X=new VJ(Q,Z,6),Y=new L8;Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),Y.updateMatrix(),X.setMatrixAt(0,Y.matrix),Y.position.set(-5.607,-0.754,-0.758),Y.rotation.set(0,0.994,0),Y.scale.set(1.97,1.534,3.955),Y.updateMatrix(),X.setMatrixAt(1,Y.matrix),Y.position.set(6.167,0.857,7.803),Y.rotation.set(0,0.561,0),Y.scale.set(3.927,6.285,3.687),Y.updateMatrix(),X.setMatrixAt(2,Y.matrix),Y.position.set(-2.017,0.018,6.124),Y.rotation.set(0,0.333,0),Y.scale.set(2.002,4.566,2.064),Y.updateMatrix(),X.setMatrixAt(3,Y.matrix),Y.position.set(2.291,-0.756,-2.621),Y.rotation.set(0,-0.286,0),Y.scale.set(1.546,1.552,1.496),Y.updateMatrix(),X.setMatrixAt(4,Y.matrix),Y.position.set(-2.193,-0.369,-5.547),Y.rotation.set(0,0.516,0),Y.scale.set(3.875,3.487,2.986),Y.updateMatrix(),X.setMatrixAt(5,Y.matrix),this.add(X);let W=new N0(Q,cQ(50));W.position.set(-16.116,14.37,8.208),W.scale.set(0.1,2.428,2.739),this.add(W);let U=new N0(Q,cQ(50));U.position.set(-16.109,18.021,-8.207),U.scale.set(0.1,2.425,2.751),this.add(U);let q=new N0(Q,cQ(17));q.position.set(14.904,12.198,-1.832),q.scale.set(0.15,4.265,6.331),this.add(q);let N=new N0(Q,cQ(43));N.position.set(-0.462,8.89,14.52),N.scale.set(4.38,5.441,0.088),this.add(N);let F=new N0(Q,cQ(20));F.position.set(3.235,11.486,-12.541),F.scale.set(2.5,2,0.1),this.add(F);let H=new N0(Q,cQ(100));H.position.set(0,20,0),H.scale.set(1,0.1,1),this.add(H)}dispose(){super.dispose();let Q=new Set;this.traverse(($)=>{if($.isMesh)Q.add($.geometry),Q.add($.material)});for(let $ of Q)$.dispose()}}function cQ(Q){return new _J({color:0,emissive:16777215,emissiveIntensity:Q})}var $Z=new T;function z9(Q,$,Z,J,K,X){let Y=2*Math.PI*K/4,W=Math.max(X-2*K,0),U=Math.PI/4;$Z.copy($),$Z[J]=0,$Z.normalize();let q=0.5*Y/(Y+W),N=1-$Z.angleTo(Q)/U;if(Math.sign($Z[Z])===1)return N*q;else return W/(Y+W)+q+q*(1-N)}class e6 extends J6{constructor(Q=1,$=1,Z=1,J=2,K=0.1){let X=J*2+1;K=Math.min(Q/2,$/2,Z/2,K);super(1,1,1,X,X,X);if(this.type="RoundedBoxGeometry",this.parameters={width:Q,height:$,depth:Z,segments:J,radius:K},X===1)return;let Y=this.toNonIndexed();this.index=null,this.attributes.position=Y.attributes.position,this.attributes.normal=Y.attributes.normal,this.attributes.uv=Y.attributes.uv;let W=new T,U=new T,q=new T(Q,$,Z).divideScalar(2).subScalar(K),N=this.attributes.position.array,F=this.attributes.normal.array,H=this.attributes.uv.array,G=N.length/6,V=new T,k=0.5/X;for(let z=0,E=0;z<N.length;z+=3,E+=2)switch(W.fromArray(N,z),U.copy(W),U.x-=Math.sign(U.x)*k,U.y-=Math.sign(U.y)*k,U.z-=Math.sign(U.z)*k,U.normalize(),N[z+0]=q.x*Math.sign(W.x)+U.x*K,N[z+1]=q.y*Math.sign(W.y)+U.y*K,N[z+2]=q.z*Math.sign(W.z)+U.z*K,F[z+0]=U.x,F[z+1]=U.y,F[z+2]=U.z,Math.floor(z/G)){case 0:V.set(1,0,0),H[E+0]=z9(V,U,"z","y",K,Z),H[E+1]=1-z9(V,U,"y","z",K,$);break;case 1:V.set(-1,0,0),H[E+0]=1-z9(V,U,"z","y",K,Z),H[E+1]=1-z9(V,U,"y","z",K,$);break;case 2:V.set(0,1,0),H[E+0]=1-z9(V,U,"x","z",K,Q),H[E+1]=z9(V,U,"z","x",K,Z);break;case 3:V.set(0,-1,0),H[E+0]=1-z9(V,U,"x","z",K,Q),H[E+1]=1-z9(V,U,"z","x",K,Z);break;case 4:V.set(0,0,1),H[E+0]=1-z9(V,U,"x","y",K,Q),H[E+1]=1-z9(V,U,"y","x",K,$);break;case 5:V.set(0,0,-1),H[E+0]=z9(V,U,"x","y",K,Q),H[E+1]=1-z9(V,U,"y","x",K,$);break}}static fromJSON(Q){return new e6(Q.width,Q.height,Q.depth,Q.segments,Q.radius)}}function p9(Q,$){let Z=document.createElement("canvas");return Z.width=Q,Z.height=$,Z}function m9(Q,$=4,Z=1,J=1){let K=new B7(Q);if(K.colorSpace=k7,K.anisotropy=$,Z!==1||J!==1)K.wrapS=v$,K.wrapT=v$,K.repeat.set(Z,J);return K.needsUpdate=!0,K}function pJ(Q,$,Z,J,K,X,Y=3){let W=$.split(" "),U=[],q="";for(let H of W){let G=q?`${q} ${H}`:H;if(Q.measureText(G).width>K&&q)U.push(q),q=H;else q=G}if(q)U.push(q);let N=U.slice(0,Y),F=(N.length-1)*X;N.forEach((H,G)=>Q.fillText(H,Z,J-F/2+G*X))}function Eq(){let $=p9(128,128),Z=$.getContext("2d"),J=Z.createRadialGradient(64,64,10,64,64,61.44);return J.addColorStop(0,"rgba(10, 14, 12, 0.85)"),J.addColorStop(0.65,"rgba(10, 14, 12, 0.35)"),J.addColorStop(1,"rgba(10, 14, 12, 0.0)"),Z.fillStyle=J,Z.fillRect(0,0,128,128),m9($,2)}function Lq(){let $=p9(1024,1024),Z=$.getContext("2d");Z.scale(0.5,0.5);let J=Z.createRadialGradient(1024,1024,120,1024,1024,1474.56);J.addColorStop(0,"#ebe3d0"),J.addColorStop(0.6,"#ddd3be"),J.addColorStop(1,"#cfc3aa"),Z.fillStyle=J,Z.fillRect(0,0,2048,2048),Z.strokeStyle="rgba(100, 86, 65, 0.14)",Z.lineWidth=2;for(let W=0;W<=2048;W+=64)Z.beginPath(),Z.moveTo(W,0),Z.lineTo(W,2048),Z.stroke(),Z.beginPath(),Z.moveTo(0,W),Z.lineTo(2048,W),Z.stroke();Z.save(),Z.fillStyle="#4e8a38",Z.beginPath(),Z.roundRect(48,48,690,690,42),Z.fill(),Z.strokeStyle="#d6c7a7",Z.lineWidth=14,Z.stroke(),Z.strokeStyle="#e5d8bc",Z.lineWidth=54,Z.lineCap="round",Z.beginPath(),Z.moveTo(96,690),Z.quadraticCurveTo(390,410,690,120),Z.stroke(),Z.beginPath(),Z.moveTo(140,150),Z.quadraticCurveTo(380,390,670,660),Z.stroke(),Z.restore(),Z.save(),Z.fillStyle="#e8c474",Z.beginPath(),Z.roundRect(1310,48,690,690,42),Z.fill(),Z.strokeStyle="#c49844",Z.lineWidth=10,Z.stroke(),Z.fillStyle="#2f7a38",Z.beginPath(),Z.roundRect(1558,770,442,490,36),Z.fill(),Z.restore(),Z.save(),Z.fillStyle="#cad2da",Z.beginPath(),Z.roundRect(48,1310,690,690,42),Z.fill(),Z.strokeStyle="#94a3b8",Z.lineWidth=10,Z.stroke(),Z.fillStyle="#2d7052",Z.fillRect(104,1683,450,265),Z.strokeStyle="#ffffff",Z.lineWidth=6,Z.strokeRect(118,1697,422,237),Z.beginPath(),Z.moveTo(329,1697),Z.lineTo(329,1934),Z.stroke(),Z.beginPath(),Z.arc(329,1816,44,0,Math.PI*2),Z.stroke(),Z.fillStyle="#c25921",Z.fillRect(118,1773,68,86),Z.fillRect(472,1773,68,86),Z.strokeRect(118,1773,68,86),Z.strokeRect(472,1773,68,86),Z.restore(),Z.save(),Z.fillStyle="#efe5cf",Z.beginPath(),Z.roundRect(1310,1310,690,690,42),Z.fill(),Z.strokeStyle="#1d4ed8",Z.lineWidth=12,Z.stroke(),Z.strokeStyle="#d97706",Z.lineWidth=5,Z.beginPath(),Z.roundRect(1330,1330,650,650,32),Z.stroke(),Z.restore();let K=148;Z.fillStyle="#333a45",Z.fillRect(1024-K/2,240,K,1568),Z.fillRect(240,1024-K/2,1568,K),Z.beginPath(),Z.arc(1024,1024,452,0,Math.PI*2),Z.fillStyle="#333a45",Z.fill(),Z.strokeStyle="#f3ece0",Z.lineWidth=10,Z.beginPath(),Z.arc(1024,1024,458,0,Math.PI*2),Z.stroke(),Z.save(),Z.strokeStyle="rgba(255,255,255,0.68)",Z.lineWidth=6,Z.setLineDash([28,24]),Z.beginPath(),Z.arc(1024,1024,396,0,Math.PI*2),Z.stroke(),Z.restore(),Z.fillStyle="rgba(255,255,255,0.82)";let X=(W,U,q)=>{for(let N=-3;N<=3;N++)if(q)Z.fillRect(W+N*19-5,U-22,10,44);else Z.fillRect(W-22,U+N*19-5,44,10)};X(1024,532,!0),X(1024,1516,!0),X(532,1024,!1),X(1516,1024,!1),Z.save(),Z.beginPath(),Z.arc(1024,1024,332,0,Math.PI*2);let Y=Z.createRadialGradient(1024,1024,30,1024,1024,332);return Y.addColorStop(0,"#1e5b3f"),Y.addColorStop(0.75,"#133d2a"),Y.addColorStop(1,"#0b2619"),Z.fillStyle=Y,Z.fill(),Z.lineWidth=14,Z.strokeStyle="#d97706",Z.stroke(),Z.strokeStyle="rgba(251, 191, 36, 0.22)",Z.lineWidth=4,Z.beginPath(),Z.arc(1024,1024,278,0,Math.PI*2),Z.stroke(),Z.fillStyle="rgba(254, 243, 199, 0.28)",Z.textAlign="center",Z.textBaseline="middle",Z.font="900 44px system-ui, sans-serif",Z.fillText("DOS HERMANAS",1024,828),Z.font="800 24px system-ui, sans-serif",Z.fillText("EDICIÓN NAZARENA 3D",1024,1230),Z.restore(),Z.strokeStyle="#1e3a8a",Z.lineWidth=16,Z.strokeRect(12,12,2024,2024),Z.strokeStyle="#d97706",Z.lineWidth=6,Z.strokeRect(28,28,1992,1992),m9($,8)}function Rq(Q=3,$=2){let J=p9(256,256),K=J.getContext("2d");K.fillStyle="#9c3e23",K.fillRect(0,0,256,256);let X=8,Y=8,W=256/X,U=256/Y;for(let q=0;q<X;q++)for(let N=0;N<Y;N++){let F=N*U+(q%2?U*0.5:0),H=q*W,G=(q*7+N*13)%21-10,V=K.createLinearGradient(F,H,F+U,H);V.addColorStop(0,`rgb(${148+G}, ${58+G*0.4}, ${33+G*0.3})`),V.addColorStop(0.5,`rgb(${214+G}, ${98+G*0.4}, ${58+G*0.3})`),V.addColorStop(1,`rgb(${132+G}, ${47+G*0.3}, ${26+G*0.2})`),K.fillStyle=V,K.beginPath(),K.roundRect(F%256,H+1,U-1,W-2,4),K.fill(),K.fillStyle="rgba(38, 12, 5, 0.36)",K.fillRect(0,H+W-3,256,3)}return m9(J,4,Q,$)}function mJ(Q="#f7f1e3",$=2,Z=2){let K=p9(256,256),X=K.getContext("2d");X.fillStyle=Q,X.fillRect(0,0,256,256);for(let Y=0;Y<1600;Y++){let W=Math.random()*0.05;X.fillStyle=Math.random()>0.5?`rgba(255,255,255,${W})`:`rgba(92,70,45,${W})`,X.fillRect(Math.random()*256,Math.random()*256,3,3)}return m9(K,4,$,Z)}function kq(Q=3,$=2){let J=p9(256,256),K=J.getContext("2d");K.fillStyle="#ddd0bc",K.fillRect(0,0,256,256);let X=10,Y=5,W=256/X,U=256/Y;for(let q=0;q<X;q++)for(let N=-1;N<=Y;N++){let F=N*U+(q%2?U*0.5:0),H=q*W,G=(q*17+N*29)%24-12;K.fillStyle=`rgb(${178+G}, ${88+G*0.5}, ${58+G*0.4})`,K.fillRect(F+2,H+2,U-4,W-4)}return m9(J,4,Q,$)}function Dq(){let $=p9(256,256),Z=$.getContext("2d");Z.fillStyle="#dce4ee",Z.fillRect(0,0,256,256);for(let J=0;J<6;J++)for(let K=0;K<4;K++){let X=10+K*60,Y=10+J*41,W=Z.createLinearGradient(X,Y,X,Y+30);W.addColorStop(0,"#0f2942"),W.addColorStop(0.5,"#38bdf8"),W.addColorStop(1,"#0c4a6e"),Z.fillStyle=W,Z.fillRect(X,Y,48,30),Z.strokeStyle="#334155",Z.lineWidth=3,Z.strokeRect(X,Y,48,30)}return m9($,4)}function Bq(){let Q=p9(512,512),$=Q.getContext("2d");$.fillStyle="#4a2b17",$.fillRect(0,0,512,512);for(let Z=0;Z<512;Z+=2){let J=Math.sin(Z*0.06)*16+Math.sin(Z*0.2)*5+(Math.random()-0.5)*7;$.fillStyle=`rgb(${86+J}, ${50+J*0.55}, ${27+J*0.3})`,$.fillRect(0,Z,512,2)}return m9(Q,4,3,3)}function ZZ(Q,$,Z,J="#ffffff",K=""){let X=p9(512,160),Y=X.getContext("2d"),W=Y.createLinearGradient(0,0,512,160);if(W.addColorStop(0,$),W.addColorStop(1,"#090d16"),Y.fillStyle=W,Y.fillRect(0,0,512,160),Y.strokeStyle=J,Y.lineWidth=10,Y.strokeRect(8,8,496,144),Y.fillStyle=Z,Y.textAlign="center",Y.textBaseline="middle",Y.font=K?"900 46px system-ui, sans-serif":"900 54px system-ui, sans-serif",Y.fillText(Q,256,K?66:84,456),K)Y.fillStyle=J,Y.font="800 24px system-ui, sans-serif",Y.fillText(K,256,118,440);return m9(X,4)}function Oq(Q){let Z=Q.id%10===0?384:256,J=384,K=p9(Z,384),X=K.getContext("2d");if(Q.type==="station"){let Y=X.createLinearGradient(0,0,Z,384);Y.addColorStop(0,"#131029"),Y.addColorStop(1,"#2b1c54"),X.fillStyle=Y}else if(Q.type==="festivity"){let Y=X.createLinearGradient(0,0,0,384);Y.addColorStop(0,"#fff7ed"),Y.addColorStop(1,"#fed7aa"),X.fillStyle=Y}else if(Q.type==="go"){let Y=X.createLinearGradient(0,0,Z,384);Y.addColorStop(0,"#dcfce7"),Y.addColorStop(1,"#bbf7d0"),X.fillStyle=Y}else if(Q.type==="jail")X.fillStyle="#ebedf0";else if(Q.type==="parking"){let Y=X.createLinearGradient(0,0,Z,384);Y.addColorStop(0,"#ecfccb"),Y.addColorStop(1,"#fef08a"),X.fillStyle=Y}else if(Q.type==="gojail"){let Y=X.createLinearGradient(0,0,Z,384);Y.addColorStop(0,"#fee2e2"),Y.addColorStop(1,"#fecaca"),X.fillStyle=Y}else{let Y=X.createLinearGradient(0,0,0,384);Y.addColorStop(0,"#faf8f2"),Y.addColorStop(1,"#ede8dc"),X.fillStyle=Y}if(X.fillRect(0,0,Z,384),X.strokeStyle="#1e2c23",X.lineWidth=8,X.strokeRect(4,4,Z-8,376),X.strokeStyle="rgba(217, 119, 6, 0.28)",X.lineWidth=2,X.strokeRect(12,12,Z-24,360),X.textAlign="center",X.textBaseline="middle",Q.type==="property"){let Y=H8[Q.group];X.fillStyle=Y.bg,X.fillRect(8,8,Z-16,86),X.strokeStyle="#1e2c23",X.lineWidth=6,X.beginPath(),X.moveTo(8,94),X.lineTo(Z-8,94),X.stroke(),X.fillStyle="rgba(255,255,255,0.2)",X.fillRect(8,8,Z-16,26),X.fillStyle="#122017",X.font="800 30px system-ui, -apple-system, sans-serif",pJ(X,Q.name.toUpperCase(),Z/2,198,Z-28,34,3),X.strokeStyle="rgba(27,43,33,0.18)",X.lineWidth=3,X.beginPath(),X.moveTo(42,290),X.lineTo(Z-42,290),X.stroke(),X.fillStyle="#163020",X.font="900 38px system-ui, -apple-system, sans-serif",X.fillText(`ℳ ${Q.price}`,Z/2,336)}else if(Q.type==="station"){let Y=Q.id===5?"#f59e0b":Q.id===15?"#22d3ee":"#c084fc";X.strokeStyle=Y,X.lineWidth=8,X.strokeRect(14,14,Z-28,356),X.fillStyle=Y,X.font="800 20px system-ui, sans-serif",X.fillText(Q.sub.toUpperCase(),Z/2,54),X.font="68px serif",X.fillText(Q.icon,Z/2,142),X.fillStyle="#ffffff",X.font="900 34px system-ui, sans-serif",pJ(X,Q.name,Z/2,240,Z-32,38,2),X.fillStyle="#fde047",X.font="900 38px system-ui, sans-serif",X.fillText(`ℳ ${Q.price}`,Z/2,332)}else if(Q.type==="jail"){X.fillStyle="#ffedd5",X.fillRect(Z*0.26,8,Z*0.74-8,276.48),X.fillStyle="#c2410c";for(let Y=Z*0.3;Y<Z-16;Y+=26)X.fillRect(Y,8,7,276.48);X.strokeStyle="#1e2c23",X.lineWidth=7,X.strokeRect(Z*0.26,8,Z*0.74-8,276.48),X.fillStyle="rgba(255,247,237,0.96)",X.fillRect(Z*0.31,76.80000000000001,Z*0.62,128),X.strokeStyle="#9a3412",X.lineWidth=5,X.strokeRect(Z*0.31,76.80000000000001,Z*0.62,128),X.fillStyle="#7c2d12",X.font="900 28px system-ui, sans-serif",X.fillText("IES GONZALO",Z*0.62,111.35999999999999),X.fillText("NAZARENO",Z*0.62,145.92000000000002),X.fillStyle="#b91c1c",X.font="800 20px system-ui, sans-serif",X.fillText("CÁRCEL / JEFATURA",Z*0.62,180.48),X.fillStyle="#334155",X.font="900 24px system-ui, sans-serif",X.fillText("SOLO DE VISITA",Z*0.54,334.08)}else if(Q.type==="go")X.fillStyle="#14532d",X.font="900 48px system-ui, sans-serif",X.fillText("SALIDA",Z/2,118),X.fillStyle="#166534",X.font="700 24px system-ui, sans-serif",X.fillText("Pza. Constitución",Z/2,174),X.fillStyle="#dc2626",X.font="900 44px system-ui, sans-serif",X.fillText("COBRA ℳ 200",Z/2,245),X.font="900 54px system-ui, sans-serif",X.fillText("←",Z/2,322);else if(Q.type==="parking")X.fillStyle="#365314",X.font="74px serif",X.fillText("\uD83C\uDF33",Z/2,110),X.font="900 36px system-ui, sans-serif",X.fillText("LA ALQUERÍA",Z/2,215),X.fillStyle="#4d7c0f",X.font="800 26px system-ui, sans-serif",X.fillText("PARKING GRATIS",Z/2,278);else if(Q.type==="gojail")X.font="74px serif",X.fillText("\uD83D\uDEA8",Z/2,98),X.fillStyle="#991b1b",X.font="900 32px system-ui, sans-serif",pJ(X,"¡AL GONZALO NAZARENO!",Z/2,216,Z-38,38,3),X.fillStyle="#b91c1c",X.font="800 22px system-ui, sans-serif",X.fillText("SIN COBRAR ℳ 200",Z/2,326);else{X.font="76px serif",X.fillText(Q.icon||"\uD83D\uDCCD",Z/2,108),X.fillStyle=Q.type==="festivity"?"#7c2d12":"#14261c",X.font="900 30px system-ui, sans-serif",pJ(X,Q.name.toUpperCase(),Z/2,224,Z-26,35,3);let Y=Q.type==="tax"?`PAGA ℳ ${Q.amount}`:Q.type==="utility"?`ℳ ${Q.price}`:Q.type==="festivity"?`+ℳ ${Q.bonus}`:Q.type==="chance"?"ROBA CARTA":"COMUNIDAD";X.fillStyle=Q.type==="tax"?"#b91c1c":Q.type==="festivity"?"#c2410c":"#1e3a29",X.font="900 30px system-ui, sans-serif",X.fillText(Y,Z/2,330)}return m9(K,4)}function Mq(Q){let Z=p9(256,256),J=Z.getContext("2d"),K=J.createRadialGradient(89.6,81.92,16,128,128,184.32);K.addColorStop(0,"#ffffff"),K.addColorStop(1,"#eae3d3"),J.fillStyle=K,J.fillRect(0,0,256,256);let X={1:[[0.5,0.5]],2:[[0.28,0.28],[0.72,0.72]],3:[[0.28,0.28],[0.5,0.5],[0.72,0.72]],4:[[0.28,0.28],[0.72,0.28],[0.28,0.72],[0.72,0.72]],5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],6:[[0.28,0.24],[0.72,0.24],[0.28,0.5],[0.72,0.5],[0.28,0.76],[0.72,0.76]]};for(let[Y,W]of X[Q])J.beginPath(),J.arc(Y*256+2,W*256+3,24,0,Math.PI*2),J.fillStyle="rgba(0,0,0,0.2)",J.fill(),J.beginPath(),J.arc(Y*256,W*256,23,0,Math.PI*2),J.fillStyle=Q===1?"#b91c1c":"#111827",J.fill();return m9(Z,4)}function Iq(Q,$=!1){let Z=Q[0].index!==null,J=new Set(Object.keys(Q[0].attributes)),K=new Set(Object.keys(Q[0].morphAttributes)),X={},Y={},W=Q[0].morphTargetsRelative,U=new t6;U.morphTargetsRelative=W;let q=0;for(let N=0;N<Q.length;++N){let F=Q[N],H=0,G=0;if(Z!==(F.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let V in F.attributes){if(!J.has(V))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have compatible attributes; make sure "'+V+'" attribute exists among all geometries, or in none of them.'),null;if(X[V]===void 0)X[V]=[];X[V].push(F.attributes[V]),H++}if(H!==J.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of attributes."),null;if(W!==F.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let V in F.morphAttributes){if(!K.has(V))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+".  .morphAttributes must be consistent throughout all geometries."),null;if(F.morphAttributes[V].length!==Q[0].morphAttributes[V].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have the same number of morph targets for the "'+V+'" morph attribute.'),null;if(Y[V]===void 0)Y[V]=[];Y[V].push(F.morphAttributes[V]),G++}if(G!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of morph attributes."),null;if($){let V;if(Z)V=F.index.count;else if(F.attributes.position!==void 0)V=F.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". The geometry must have either an index or a position attribute"),null;U.addGroup(q,V,N),q+=V}}if(Z){let N=0,F=[];for(let H=0;H<Q.length;++H){let G=Q[H].index;for(let V=0;V<G.count;++V)F.push(G.getX(V)+N);N+=Q[H].attributes.position.count}U.setIndex(F)}for(let N in X){let F=_q(X[N]);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" attribute."),null;U.setAttribute(N,F)}for(let N in Y){let F=Y[N][0].length;if(F===0)continue;U.morphAttributes=U.morphAttributes||{},U.morphAttributes[N]=[];for(let H=0;H<F;++H){let G=[];for(let k=0;k<Y[N].length;++k)G.push(Y[N][k][H]);let V=_q(G);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" morphAttribute."),null;U.morphAttributes[N].push(V)}}return U}function _q(Q){let $,Z,J,K=-1,X=0;for(let q=0;q<Q.length;++q){let N=Q[q];if($===void 0)$=N.array.constructor;if($!==N.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Z===void 0)Z=N.itemSize;if(Z!==N.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(J===void 0)J=N.normalized;if(J!==N.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let F=N.isInterleavedBufferAttribute?q9:N.gpuType;if(K===-1)K=F;if(K!==F)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;X+=N.count*Z}let Y=new $(X),W=new z8(Y,Z,J),U=0;for(let q=0;q<Q.length;++q){let N=Q[q];if(N.isInterleavedBufferAttribute){let F=U/Z;for(let H=0,G=N.count;H<G;H++)for(let V=0;V<Z;V++){let k=N.getComponent(H,V);W.setComponent(H+F,V,k)}}else Y.set(N.array,U);U+=N.count*Z}if(K!==void 0)W.gpuType=K;return W}var sL=new Float64Array(1),TB=new Int32Array(sL.buffer);function E9(Q,$=!0,Z=!0){return Q.castShadow=$,Q.receiveShadow=Z,Q}function b0(Q,$,Z,J,K,X=0,Y=0,W=0){let U=Math.max(Q,$,Z),q=Math.min(Q,$,Z),N=U>=0.42&&q>=0.045,F=Math.min(J,Q*0.45,$*0.45,Z*0.45),H=N?new e6(Q,$,Z,1,F):new J6(Q,$,Z),G=U>=0.38&&$>=0.08,V=E9(new N0(H,K),G,U>=0.3);return V.position.set(X,Y,W),V}function X8(Q,$,Z,J,K,X=0,Y=0,W=0){let U=Math.max(Q,$)>=0.06&&Z>=0.16,q=E9(new N0(new M6(Q,$,Z,J),K),U,U);return q.position.set(X,Y,W),q}function sQ(Q,$,Z,J,K,X=0.68){let Y=new M7;Y.moveTo(-Q/2,0),Y.lineTo(Q/2,0),Y.lineTo(Q/2,$),Y.lineTo(-Q/2,$),Y.closePath();let W=Q/J,q=W*0.62/2,N=$*X,F=Math.max(0.04,N-q);for(let G=0;G<J;G++){let V=-Q/2+W*(G+0.5),k=new wQ;k.moveTo(V-q,0.01),k.lineTo(V-q,F),k.absarc(V,F,q,Math.PI,0,!0),k.lineTo(V+q,0.01),k.closePath(),Y.holes.push(k)}let H=new _7(Y,{depth:Z,bevelEnabled:!1,curveSegments:6});return H.translate(0,0,-Z/2),E9(new N0(H,K),!0,!0)}function JQ(Q,$,Z,J,K=null){let X=new X6,Y=new M7;Y.moveTo(-Q/2,0),Y.lineTo(Q/2,0),Y.lineTo(0,Z),Y.closePath();let W=new _7(Y,{depth:$,bevelEnabled:!1});W.translate(0,0,-$/2);let U=E9(new N0(W,J),!0,!0);if(X.add(U),K){let q=X8(0.025,0.025,$+0.05,6,K,0,Z+0.01,0);q.rotation.x=Math.PI/2,X.add(q)}return X}function Pq(Q,$,Z=1){let J=new X6,K=[new e(0,0),new e(0.46,0),new e(0.5,0.07),new e(0.48,0.16),new e(0.52,0.21),new e(0.43,0.21),new e(0.4,0.08),new e(0.14,0.08),new e(0.1,0.3),new e(0.24,0.36),new e(0.26,0.42),new e(0.19,0.42),new e(0.06,0.37),new e(0.05,0.56),new e(0,0.6)].map((U)=>U.multiplyScalar(Z)),X=E9(new N0(new gQ(K,16),Q),!0,!0);J.add(X);let Y=new N0(new M6(0.42*Z,0.42*Z,0.03*Z,16),$);Y.position.y=0.17*Z,J.add(Y);let W=new N0(new M6(0.2*Z,0.2*Z,0.025*Z,14),$);return W.position.y=0.4*Z,J.add(W),J}var u9={trunk:new q0({color:6110500,roughness:0.92}),cypress:new q0({color:1595186,roughness:0.85}),frond:new q0({color:2980406,roughness:0.72,side:R8}),foliage1:new q0({color:1993524,roughness:0.8}),foliage2:new q0({color:2984517,roughness:0.76}),orange:new q0({color:16347926,roughness:0.35})};function C9(Q=1,$="orange"){let Z=new X6,J=u9.trunk;if($==="cypress"){Z.add(X8(0.03*Q,0.05*Q,0.22*Q,6,J,0,0.11*Q,0));let X=[new e(0,0.18),new e(0.14,0.24),new e(0.17,0.44),new e(0.13,0.72),new e(0.06,0.94),new e(0,1.06)].map((Y)=>Y.multiplyScalar(Q));return Z.add(E9(new N0(new gQ(X,10),u9.cypress),!0,!1)),Z}if($==="palm"){for(let X=0;X<4;X++){let Y=X8(0.042*Q,0.055*Q,0.24*Q,6,J,Math.sin(X*0.28)*0.04*Q,(0.12+X*0.22)*Q,0);Z.add(Y)}for(let X=0;X<6;X++){let Y=X/6*Math.PI*2,W=new X6;W.position.set(0.02*Q,0.96*Q,0),W.rotation.y=Y;let U=new N0(new J6(0.1*Q,0.02*Q,0.32*Q),u9.frond);U.position.set(0,0.04*Q,0.15*Q),U.rotation.x=-0.22;let q=new N0(new J6(0.08*Q,0.018*Q,0.28*Q),u9.frond);q.position.set(0,-0.02*Q,0.38*Q),q.rotation.x=0.55,W.add(U,q),Z.add(W)}return Z}Z.add(X8(0.042*Q,0.068*Q,0.42*Q,6,J,0,0.21*Q,0));let K=[[0,0.54,0,0.24,u9.foliage1,!0],[0.14,0.48,0.08,0.17,u9.foliage2,!1],[-0.13,0.51,-0.07,0.18,u9.foliage2,!1],[0.03,0.65,-0.08,0.15,u9.foliage1,!1],[-0.08,0.47,0.12,0.15,u9.foliage1,!1]];for(let[X,Y,W,U,q,N]of K){let F=E9(new N0(new I9(U*Q,1),q),N,!1);F.position.set(X*Q,Y*Q,W*Q),Z.add(F)}if($==="orange")[[0.18,0.5,0.14],[-0.18,0.54,0.1],[0.05,0.68,-0.14],[-0.1,0.45,-0.17],[0.14,0.59,-0.12]].forEach(([X,Y,W])=>{Z.add(new N0(new r7(0.036*Q,0),u9.orange).translateX(X*Q).translateY(Y*Q).translateZ(W*Q))});return Z}var aX=null;function U7(Q,$,Z){if(!aX)aX=new M8({map:Z,transparent:!0,opacity:0.42,depthWrite:!1});let J=new N0(new P9(Q,$),aX);return J.rotation.x=-Math.PI/2,J.position.y=0.006,J}function Cq(Q){Q.updateMatrixWorld(!0);let $=new S6().copy(Q.matrixWorld).invert(),Z=(W)=>{let U=W;while(U&&U!==Q){if(U.userData&&U.userData.animated)return!0;U=U.parent}return!1},J=new Map,K=[];Q.traverse((W)=>{if(!W.isMesh||W.isSprite||!W.geometry||!W.material||Array.isArray(W.material))return;if(Z(W))return;let U=`${W.material.uuid}_${W.castShadow?1:0}_${W.receiveShadow?1:0}`;if(!J.has(U))J.set(U,{material:W.material,castShadow:W.castShadow,receiveShadow:W.receiveShadow,geos:[]});let q=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone(),N=new S6().multiplyMatrices($,W.matrixWorld);if(q.applyMatrix4(N),!q.attributes.normal)q.computeVertexNormals();if(!q.attributes.uv){let F=q.attributes.position.count;q.setAttribute("uv",new z8(new Float32Array(F*2),2))}for(let F of Object.keys(q.attributes))if(F!=="position"&&F!=="normal"&&F!=="uv")q.deleteAttribute(F);J.get(U).geos.push(q),K.push(W)});let X=[],Y=new Set;for(let W of J.values()){if(W.geos.length<2){W.geos.forEach((N)=>N.dispose());continue}let U=Iq(W.geos,!1);if(W.geos.forEach((N)=>N.dispose()),!U)continue;let q=new N0(U,W.material);q.castShadow=W.castShadow,q.receiveShadow=W.receiveShadow,q.matrixAutoUpdate=!1,q.updateMatrix(),X.push(q),Y.add(`${W.material.uuid}_${W.castShadow?1:0}_${W.receiveShadow?1:0}`)}for(let W of K){let U=`${W.material.uuid}_${W.castShadow?1:0}_${W.receiveShadow?1:0}`;if(!Y.has(U))continue;if(W.parent)W.parent.remove(W);W.geometry.dispose()}for(let W of X)Q.add(W)}var nL=new q0({color:14870768,metalness:0.85,roughness:0.2}),iL=new q0({color:1579035,metalness:0.78,roughness:0.28}),oL=new q0({color:1976635,metalness:0.8,roughness:0.12}),aL=new q0({color:1120295,roughness:0.85});function JZ(Q,$,Z,J,K){let X=new X6;X.add(X8(0.012,0.015,0.56,6,nL,0,0.28,0));let Y=new N0(new J6(0.19,0.11,0.012),new q0({color:Q,roughness:0.68}));return Y.position.set(0.1,0.49,0),Y.userData.animated=!0,X.add(Y),X.position.set($,Z,J),K.push((W)=>{Y.rotation.y=Math.sin(W*3.8+$*4+J)*0.24}),X}function rX(Q,$=1){let Z=new X6,J=iL;return Z.add(X8(0.032*$,0.055*$,0.1*$,6,J,0,0.05*$,0)),Z.add(X8(0.018*$,0.028*$,0.56*$,6,J,0,0.36*$,0)),Z.add(new N0(new r7(0.068*$,0),Q).translateY(0.68*$)),Z.add(new N0(new Z8(0.082*$,0.055*$,6),J).translateY(0.75*$)),Z}function rL(Q,$){let Z=new X6;Z.userData.animated=!0;let J=new q0({color:Q,metalness:0.52,roughness:0.24});Z.add(b0(0.2,0.085,0.38,0.03,J,0,0.075,0)),Z.add(b0(0.17,0.07,0.2,0.025,oL,0,0.145,-0.01)),[[-0.1,0.11],[0.1,0.11],[-0.1,-0.11],[0.1,-0.11]].forEach(([Y,W])=>{let U=new N0(new M6(0.042,0.042,0.032,8),aL);U.rotation.z=Math.PI/2,U.position.set(Y,0.042,W),Z.add(U)});let K=new q0({color:16776171,emissive:16707722,emissiveIntensity:0.3}),X=new q0({color:15680580,emissive:14427686,emissiveIntensity:0.3});return $.push({mat:K,day:0.15,night:2.6}),$.push({mat:X,day:0.15,night:2.2}),Z.add(b0(0.04,0.03,0.015,0.005,K,-0.06,0.082,0.195)),Z.add(b0(0.04,0.03,0.015,0.005,K,0.06,0.082,0.195)),Z.add(b0(0.04,0.028,0.015,0.005,X,-0.06,0.082,-0.195)),Z.add(b0(0.04,0.028,0.015,0.005,X,0.06,0.082,-0.195)),Z}var tL=new q0({color:14251782,metalness:0.85,roughness:0.22}),eL=new q0({color:16710888,roughness:0.7});function Aq(Q,$,Z,J,K){let X=new X6,Y=new q0({color:Q,roughness:0.45});X.add(b0(0.76,0.04,0.52,0.015,tL,0,0.02,0));for(let W=0;W<4;W++){let U=b0(0.66,0.024,0.42,0.008,W===3?Y:eL,0,0.05+W*0.025,0);U.rotation.y=(W-1.5)*0.03,X.add(U)}return X.position.set($,Z,J),X.rotation.y=K,X}function Tq(Q,$,Z,J){let K=new X6;K.position.y=$,Q.add(K);let X=Eq(),Y=new q0({map:mJ("#faf4e6",2,2),roughness:0.78}),W=new q0({map:mJ("#ebe0c9",2,2),roughness:0.74}),U=new q0({map:mJ("#e6a242",2,2),roughness:0.74}),q=new q0({map:kq(3,2),roughness:0.82}),N=new q0({map:Rq(3,2),roughness:0.72}),F=new q0({color:1976635,metalness:0.72,roughness:0.28}),H=new q0({color:14870768,metalness:0.94,roughness:0.1}),G=new q0({map:Dq(),metalness:0.65,roughness:0.12}),V=new q0({color:2372679,emissive:16765286,emissiveIntensity:0.15,roughness:0.18,metalness:0.45}),k=new q0({color:3718648,emissive:165063,emissiveIntensity:0.22,roughness:0.06,metalness:0.45}),z=new q0({color:16776171,emissive:16498468,emissiveIntensity:0.4});Z.push({mat:V,day:0.12,night:1.65}),Z.push({mat:z,day:0.28,night:2.8}),Z.push({mat:k,day:0.2,night:0.95});{let B=new X6;B.position.set(-3.18,0,2.52),B.add(U7(2.8,1.5,X)),B.add(b0(2.36,0.88,0.82,0.03,Y,0,0.44,0)),B.add(b0(2.42,0.18,0.88,0.02,q,0,0.09,0)),B.add(b0(0.56,0.78,0.58,0.025,Y,-0.9,0.39,0.52)),B.add(b0(0.56,0.78,0.58,0.025,Y,0.9,0.39,0.52));let w=JQ(0.96,2.48,0.34,N,U);w.rotation.y=Math.PI/2,w.position.set(0,0.87,0),B.add(w),[-0.9,0.9].forEach((m)=>{let f=JQ(0.68,0.66,0.24,N,U);f.position.set(m,0.77,0.52),B.add(f)});let v=sQ(0.86,0.42,0.16,3,U,0.72);v.position.set(0,0.02,0.46),B.add(v),B.add(b0(0.92,0.05,0.22,0.015,W,0,0.45,0.44));for(let m=-3;m<=3;m++){let f=m*0.29;B.add(b0(0.18,0.2,0.03,0.006,V,f,0.66,0.415)),B.add(b0(0.22,0.03,0.06,0.006,U,f,0.55,0.425)),B.add(b0(0.016,0.2,0.045,0.004,F,f-0.04,0.66,0.428)),B.add(b0(0.016,0.2,0.045,0.004,F,f+0.04,0.66,0.428))}[-0.9,0.9].forEach((m)=>{B.add(b0(0.32,0.22,0.03,0.006,V,m,0.52,0.815));for(let f=-0.1;f<=0.1;f+=0.065)B.add(b0(0.016,0.23,0.045,0.004,F,m+f,0.52,0.825))});let y=ZZ("IES GONZALO NAZARENO","#7c2d12","#fef3c7","#fb923c","CÁRCEL · JEFATURA"),p=new q0({map:y,emissive:16772565,emissiveMap:y,emissiveIntensity:0.35});Z.push({mat:p,day:0.28,night:1.7}),B.add(b0(1.88,0.38,0.07,0.015,p,0,1.32,0.08)),B.add(X8(0.02,0.02,0.25,6,F,-0.7,1.05,0.08)),B.add(X8(0.02,0.02,0.25,6,F,0.7,1.05,0.08)),[-0.98,0.68].forEach((m)=>{B.add(X8(0.018,0.022,0.42,6,F,m,0.21,1.32)),B.add(b0(0.025,0.16,0.22,0.006,W,m+(m<0?0.05:-0.05),0.38,1.32));let f=new N0(new a6(0.045,0.01,6,12),new q0({color:15357964}));f.rotation.x=Math.PI/2,f.position.set(m+(m<0?0.1:-0.1),0.34,1.32),B.add(f)}),B.add(JZ(14427686,-0.32,0,0.72,J)),B.add(JZ(1483594,-0.14,0,0.72,J)),B.add(JZ(1920728,0.04,0,0.72,J)),B.add(C9(0.58,"cypress").translateX(-1.35).translateZ(0.8)),B.add(C9(0.52,"orange").translateX(1.32).translateZ(1.15)),K.add(B)}{let B=new X6;B.position.set(0,0,3.74),B.add(U7(2.45,1.65,X));let w=new q0({color:1249564,metalness:0.52,roughness:0.22}),v=new q0({color:16096779,metalness:0.92,roughness:0.14,emissive:7877903,emissiveIntensity:0.22}),y=new q0({color:16708551,emissive:16096779,emissiveIntensity:0.75});Z.push({mat:v,day:0.18,night:1}),Z.push({mat:y,day:0.45,night:2.3}),B.add(b0(2.15,0.1,1.48,0.03,w,0,0.05,0.04)),B.add(b0(1.92,0.78,1,0.04,w,0,0.48,-0.14));let p=sQ(1.2,0.66,0.12,3,v,0.72);p.position.set(0,0.1,0.42),B.add(p),B.add(b0(0.86,0.56,0.05,0.015,y,0,0.38,0.36)),B.add(b0(2.04,0.09,1.24,0.03,v,0,0.89,-0.02)),B.add(b0(0.56,0.025,0.62,0.008,new q0({color:10033947,roughness:0.88}),0,0.11,0.6)),[-0.31,0.31].forEach((F0)=>{[0.52,0.78].forEach((a)=>{B.add(X8(0.015,0.02,0.18,8,v,F0,0.19,a))})});let m=new q0({color:16317180,roughness:0.65});B.add(b0(0.46,0.12,0.2,0.03,m,-0.58,0.99,0.06)),B.add(b0(0.46,0.12,0.2,0.03,m,0.58,0.99,0.06)),B.add(b0(0.36,0.16,0.18,0.025,y,0,1.01,-0.32)),B.add(C9(0.38,"palm").translateX(-0.82).translateY(0.93).translateZ(-0.4)),B.add(C9(0.38,"palm").translateX(0.82).translateY(0.93).translateZ(-0.4));let f=ZZ("★ PRIVÉ ★","#130e20","#fde047","#f59e0b","ESTACIÓN 1/3"),o=new q0({map:f,emissive:16638023,emissiveMap:f,emissiveIntensity:0.55});Z.push({mat:o,day:0.45,night:2.1}),B.add(b0(1.48,0.36,0.07,0.015,o,0,1.24,0.46));let u=new M8({color:16638023,transparent:!0,opacity:0.1,depthWrite:!1,blending:t8}),n=new N0(new Z8(0.34,2.2,10,1,!0),u);n.position.set(-0.65,2,-0.1),n.userData.animated=!0;let G0=new N0(new Z8(0.34,2.2,10,1,!0),u);G0.position.set(0.65,2,-0.1),G0.userData.animated=!0,B.add(n,G0),J.push((F0,a)=>{u.opacity=a?0.24:0.05,n.rotation.z=Math.sin(F0*1.5)*0.42,G0.rotation.z=-Math.sin(F0*1.5+1.1)*0.42}),K.add(B)}{let B=new X6;B.position.set(-3.76,0,0),B.rotation.y=Math.PI/2,B.add(U7(2.4,1.55,X));let w=new q0({color:988970,metalness:0.55,roughness:0.34}),v=new q0({color:2282478,emissive:440020,emissiveIntensity:0.85}),y=new q0({color:16020150,emissive:15485081,emissiveIntensity:0.85}),p=new q0({color:12616956,emissive:9647082,emissiveIntensity:0.85});Z.push({mat:v,day:0.65,night:2.5}),Z.push({mat:y,day:0.65,night:2.5}),Z.push({mat:p,day:0.65,night:2.4}),B.add(b0(2.1,0.82,1.06,0.04,w,0,0.41,-0.08)),B.add(b0(0.95,1.12,0.78,0.04,w,-0.5,0.56,-0.14)),B.add(b0(2.16,0.05,1.12,0.015,y,0,0.82,-0.08)),B.add(b0(2.16,0.045,1.12,0.015,v,0,0.16,-0.08)),B.add(b0(1.05,0.07,0.44,0.02,w,0.32,0.56,0.54)),B.add(b0(1.08,0.03,0.47,0.01,v,0.32,0.6,0.54));let m=[];for(let n=0;n<6;n++){let G0=n%3===0?v:n%3===1?y:p,F0=b0(0.07,0.42,0.04,0.01,G0,-0.82+n*0.16,0.46,0.47);F0.userData.animated=!0,B.add(F0),m.push(F0)}B.add(X8(0.025,0.025,0.55,6,H,-0.78,1.14,-0.08)),B.add(X8(0.025,0.025,0.55,6,H,0.78,1.14,-0.08)),B.add(b0(1.64,0.05,0.05,0.01,H,0,1.4,-0.08));let f=ZZ("LA B3 CLUB","#070b18","#22d3ee","#ec4899","ESTACIÓN 2/3"),o=new q0({map:f,emissive:6809849,emissiveMap:f,emissiveIntensity:0.65});Z.push({mat:o,day:0.5,night:2.3}),B.add(b0(1.56,0.4,0.08,0.015,o,0.12,1.24,0.36));let u=[2282478,15485081,11032055].map((n,G0)=>{let F0=new M8({color:n,transparent:!0,opacity:0.14,depthWrite:!1,blending:t8}),a=new N0(new Z8(0.32,2.4,10,1,!0),F0);return a.position.set(-0.52+G0*0.52,2.18,-0.08),a.userData.animated=!0,B.add(a),{cone:a,lm:F0,idx:G0}});J.push((n,G0)=>{let F0=0.78+Math.abs(Math.sin(n*6.5))*0.3;m.forEach((a,K0)=>{a.scale.y=0.38+Math.abs(Math.sin(n*7+K0*0.9))*0.9}),u.forEach(({cone:a,lm:K0,idx:T0})=>{K0.opacity=(G0?0.27:0.06)*F0,a.rotation.z=Math.sin(n*2.1+T0*1.6)*0.48,a.rotation.x=Math.cos(n*1.5+T0)*0.24})}),K.add(B)}{let B=new X6;B.position.set(0,0,-3.76),B.add(U7(2.2,2.2,X));let w=new q0({color:1973067,metalness:0.65,roughness:0.2}),v=new q0({color:12251903,emissive:6514417,emissiveIntensity:0.38,metalness:0.82,roughness:0.05,transparent:!0,opacity:0.68}),y=new q0({color:12616956,emissive:11032055,emissiveIntensity:1,roughness:0.12});Z.push({mat:v,day:0.3,night:1.45}),Z.push({mat:y,day:0.55,night:2.5}),B.add(X8(1.04,1.12,0.14,8,w,0,0.07,0)),B.add(X8(0.92,0.96,0.16,8,H,0,0.21,0)),B.add(X8(0.76,0.76,0.04,14,y,0,0.31,0));for(let n=0;n<8;n++){let G0=n/8*Math.PI*2,F0=E9(new N0(new J6(0.08,0.68,0.16),v),!1,!1);F0.position.set(Math.cos(G0)*0.84,0.62,Math.sin(G0)*0.84),F0.rotation.y=-G0,B.add(F0)}let p=E9(new N0(new I9(0.72,1),v),!0,!1);p.scale.set(1.06,0.84,1),p.position.set(0,0.84,0),p.userData.animated=!0,B.add(p);let m=new N0(new a6(0.42,0.035,6,20,Math.PI),H);m.position.set(0,1.38,0),B.add(m);let f=new N0(new I9(0.22,1),new q0({color:16777215,metalness:1,roughness:0.04,emissive:14202110,emissiveIntensity:0.45}));f.position.set(0,1.58,0),f.userData.animated=!0,B.add(f);let o=ZZ("CLUB KRISTAL","#1e1b4b","#e0e7ff","#c084fc","ESTACIÓN 3/3"),u=new q0({map:o,emissive:12616956,emissiveMap:o,emissiveIntensity:0.6});Z.push({mat:u,day:0.45,night:2.1}),B.add(b0(1.48,0.36,0.07,0.015,u,0,0.56,0.92)),J.push((n)=>{f.rotation.y=n*2.4,p.rotation.y=n*0.2}),K.add(B)}{let B=new X6;B.position.set(-3.15,0,-3.15);let w=new X6;w.position.set(-0.48,0,-0.52),w.rotation.y=Math.PI*0.25,w.add(U7(1.65,1.15,X)),w.add(b0(1.38,0.68,0.78,0.03,U,0,0.34,-0.06));let v=sQ(1.32,0.34,0.1,3,W,0.72);v.position.set(0,0.02,0.36),w.add(v),w.add(b0(1.42,0.06,0.88,0.02,W,0,0.7,-0.02));let y=JQ(0.92,1.48,0.3,N,U);y.rotation.y=Math.PI/2,y.position.set(0,0.72,-0.04),w.add(y),[-0.4,0,0.4].forEach((f)=>w.add(b0(0.16,0.2,0.03,0.005,V,f,0.52,0.34))),B.add(w);let p=Pq(W,k,0.95);p.position.set(0.55,0,0.52),B.add(p);let m=new N0(new Z8(0.08,0.4,8),new q0({color:14742270,transparent:!0,opacity:0.78}));m.position.set(0.55,0.7,0.52),m.userData.animated=!0,B.add(m),J.push((f)=>{m.scale.y=0.82+Math.sin(f*7.5)*0.22}),B.add(C9(0.85,"orange").translateX(-1.12).translateZ(0.82)),B.add(C9(0.88,"cypress").translateX(0.95).translateZ(-0.98)),B.add(C9(0.75,"cypress").translateX(0.68).translateZ(-1.12)),B.add(C9(0.78,"palm").translateX(-0.28).translateZ(0.95)),B.add(C9(0.72,"orange").translateX(1.05).translateZ(-0.12)),B.add(rX(z,0.92).translateX(1.12).translateZ(0.92)),K.add(B)}{let B=new X6;B.position.set(3.15,0,-3.15);let w=new q0({color:12131356,roughness:0.52}),v=new q0({color:16707722,emissive:16096779,emissiveIntensity:0.65});Z.push({mat:v,day:0.42,night:2.2});let y=new X6;y.position.set(-0.42,0,0.52),y.rotation.y=-Math.PI*0.25;let p=sQ(1.48,0.86,0.16,3,w,0.66);y.add(p),y.add(b0(1.56,0.14,0.2,0.02,v,0,0.92,0)),y.add(b0(0.68,0.24,0.18,0.02,W,0,1.1,0)),y.add(new N0(new Z8(0.22,0.26,6),v).translateY(1.34)),B.add(y);let m=new q0({color:1409085,roughness:0.68}),f=(a,K0,T0)=>{let g0=new X6;g0.position.set(a,0,K0),g0.add(U7(0.66,0.66,X)),g0.add(b0(0.54,0.42,0.54,0.02,Y,0,0.21,0)),g0.add(JQ(0.6,0.6,0.22,T0,v).translateY(0.41)),B.add(g0)};f(-0.98,-0.78,m),f(0.85,0.72,w);let o=new X6;o.position.set(0.42,0,-0.38),o.rotation.y=-Math.PI*0.25;let u=new X6;u.position.set(0,1.2,0),u.userData.animated=!0,u.add(new N0(new a6(0.78,0.03,6,24),v).translateZ(0.07)),u.add(new N0(new a6(0.78,0.03,6,24),v).translateZ(-0.07)),u.add(X8(0.12,0.12,0.22,10,w,0,0,0).rotateX(Math.PI/2));let n=[],G0=[15680580,2278750,3900150,16096779,15485081,440020,11032055,8702998,16347926,16436245],F0=new M6(0.01,0.01,1.56,5);for(let a=0;a<10;a++){let K0=a/10*Math.PI*2,T0=new N0(F0,H);T0.rotation.z=K0,u.add(T0);let g0=new X6;g0.position.set(Math.cos(K0)*0.78,Math.sin(K0)*0.78,0),g0.add(b0(0.13,0.14,0.14,0.02,new q0({color:G0[a],emissive:G0[a],emissiveIntensity:0.35}),0,-0.05,0)),u.add(g0),n.push(g0)}o.add(u),[-0.25,0.25].forEach((a)=>{let K0=X8(0.025,0.04,1.28,6,F,a,0.62,0);K0.rotation.z=a<0?-0.18:0.18,o.add(K0)}),B.add(o),J.push((a)=>{let K0=a*0.55;u.rotation.z=K0,n.forEach((T0)=>{T0.rotation.z=-K0})}),K.add(B)}{let B=new X6;B.position.set(3.75,0,-0.05),B.rotation.y=-Math.PI/2;let w=new X6;w.position.set(-0.42,0,0);let v=new N0(new a6(0.36,0.018,5,18),W);v.rotation.x=Math.PI/2,v.scale.set(1.55,0.85,1),v.position.set(0,0.07,0.12),w.add(v),w.add(b0(1.1,0.42,0.38,0.025,Y,0,0.21,-0.38));let y=b0(1.22,0.05,0.56,0.02,new q0({color:16317180,roughness:0.3}),0,0.64,-0.22);y.rotation.x=-0.2,w.add(y),[-0.45,0,0.45].forEach((f)=>w.add(X8(0.02,0.025,0.62,6,H,f,0.38,-0.46)));let p=[7877903,1841431,11817737].map((f,o)=>{let u=new X6;u.userData.animated=!0;let n=new q0({color:f,roughness:0.65});return u.add(b0(0.055,0.055,0.13,0.015,n,0,0.07,0)),u.add(b0(0.045,0.05,0.045,0.01,new q0({color:o===0?15680580:o===1?3718648:16436245}),0,0.12,-0.01)),w.add(u),{h:u,phase:o*2.1,r:0.34+o*0.05}});J.push((f)=>{p.forEach(({h:o,phase:u,r:n})=>{let G0=f*1.5+u;o.position.set(Math.cos(G0)*n*1.48,0.03+Math.abs(Math.sin(f*12+u))*0.035,0.12+Math.sin(G0)*n*0.78),o.rotation.y=-G0})}),B.add(w);let m=new X6;m.position.set(0.74,0,0),m.add(U7(1.05,0.9,X)),m.add(b0(0.54,1.42,0.54,0.025,G,-0.18,0.71,-0.08)),[0.36,0.68,1,1.32,1.46].forEach((f)=>m.add(b0(0.64,0.055,0.64,0.015,Y,-0.18,f,-0.08))),m.add(b0(0.46,1.02,0.46,0.025,G,0.34,0.51,0.12)),[0.34,0.64,0.94,1.06].forEach((f)=>m.add(b0(0.54,0.05,0.54,0.015,Y,0.34,f,0.12))),B.add(m),K.add(B)}{let B=new X6;B.position.set(3.15,0,3.15);let w=new X6;w.position.set(0.28,0,0.32),w.rotation.y=-Math.PI*0.75,w.add(U7(2.25,1.25,X)),w.add(b0(1.92,0.84,0.82,0.03,Y,0,0.42,-0.06));let v=sQ(1.86,0.38,0.12,5,U,0.72);v.position.set(0,0.02,0.36),w.add(v),w.add(b0(1.98,0.07,0.92,0.02,W,0,0.86,-0.02));let y=JQ(0.96,2.02,0.32,N,U);y.rotation.y=Math.PI/2,y.position.set(0,0.89,-0.04),w.add(y);for(let a=-2;a<=2;a++){let K0=a*0.36;w.add(b0(0.18,0.24,0.03,0.005,V,K0,0.64,0.36)),w.add(b0(0.25,0.03,0.1,0.008,W,K0,0.5,0.4)),w.add(b0(0.24,0.08,0.015,0.004,F,K0,0.56,0.44))}w.add(b0(0.56,0.76,0.56,0.025,Y,0,1.32,-0.06)),w.add(b0(0.64,0.07,0.64,0.02,U,0,1.72,-0.06));let p=E9(new N0(new Z8(0.42,0.38,4),N));p.rotation.y=Math.PI/4,p.position.set(0,1.94,-0.06),w.add(p);let m=new q0({color:16776171,emissive:16707722,emissiveIntensity:0.48});Z.push({mat:m,day:0.28,night:1.9}),w.add(new N0(new l$(0.17,18),m).translateY(1.4).translateZ(0.23)),w.add(JZ(14427686,-0.78,0,0.54,J)),w.add(JZ(1483594,0.78,0,0.54,J)),B.add(w);let f=new X6;f.position.set(-0.92,0,0.72),f.rotation.y=0.22;let o=new q0({color:7877903,roughness:0.8}),u=new q0({color:16774645,roughness:0.6}),n=new q0({color:16007006,emissive:12456508,emissiveIntensity:0.22});Z.push({mat:n,day:0.15,night:1}),f.add(b0(0.82,0.1,0.48,0.02,o,0,0.19,0));let G0=E9(new N0(new M6(0.26,0.26,0.78,14,1,!1,0,Math.PI),u));G0.rotation.z=Math.PI/2,G0.position.set(0,0.48,0),f.add(G0);for(let a=-0.32;a<=0.32;a+=0.16)f.add(new N0(new I9(0.065,0),n).translateX(a).translateY(0.76));B.add(f);let F0=new X6;F0.position.set(0.88,0,-0.92),F0.add(b0(0.86,0.48,0.52,0.025,Y,-0.06,0.24,-0.1)),F0.add(JQ(0.6,0.92,0.2,N,U).rotateY(Math.PI/2).translateY(0.47).translateZ(-0.1)),F0.add(b0(0.56,0.04,0.44,0.015,k,0.04,0.025,0.34)),B.add(F0),B.add(C9(0.72,"orange").translateX(-1.05).translateZ(-0.95)),B.add(rX(z,0.9).translateX(-0.75).translateZ(-0.65)),K.add(B)}K.add(Aq(14251782,-1.78,0,1.78,0.78)),K.add(Aq(1483594,1.78,0,-1.78,0.78));let E=(B)=>{let w=document.createElement("canvas");w.width=128,w.height=128;let v=w.getContext("2d"),y=v.createRadialGradient(64,64,4,64,64,62);y.addColorStop(0,B),y.addColorStop(0.35,B+"88"),y.addColorStop(1,B+"00"),v.fillStyle=y,v.fillRect(0,0,128,128);let p=new B7(w);return p.colorSpace=k7,p},_=[],I=(B,w,v,y,p,m=0,f=0.72)=>{let o=new m$({map:E(B),transparent:!0,opacity:m,depthWrite:!1,blending:t8}),u=new HJ(o);u.position.set(w,v,y),u.scale.set(p,p,1),K.add(u),_.push({mat:o,dayOp:m,nightOp:f})};[Math.PI*0.25,Math.PI*0.75,Math.PI*1.25,Math.PI*1.75].forEach((B)=>{let w=Math.cos(B)*1.62,v=Math.sin(B)*1.62,y=rX(z,0.92);y.position.set(w,0,v),K.add(y),I("#fbbf24",w,0.65,v,0.85,0,0.7)}),I("#f59e0b",0,1.3,4.15,2.2,0.08,0.75),I("#22d3ee",-3.4,1.3,0,2.4,0.08,0.78),I("#ec4899",-3.6,1.1,0.4,1.9,0.06,0.68),I("#c084fc",0,1.45,-3.55,2.3,0.08,0.78),I("#fb923c",-3.18,1.35,2.6,1.8,0,0.55),I("#facc15",3.45,1.25,-3.45,2.1,0,0.62),J.push((B,w)=>{_.forEach((v,y)=>{let p=w?v.nightOp*(0.9+Math.sin(B*3+y)*0.1):v.dayOp;v.mat.opacity+=(p-v.mat.opacity)*0.12})});let A=[14427686,2450411,16096779,1096065].map((B,w)=>{let v=rL(B,Z);return K.add(v),{car:v,offset:w/4*Math.PI*2}});J.push((B)=>{A.forEach(({car:v,offset:y})=>{let p=B*0.52+y;v.position.set(Math.cos(p)*1.92,0.005,Math.sin(p)*1.92),v.rotation.y=-p})});let C=new N0(new P6(0.058,10,8),new q0({color:15357964,roughness:0.45,emissive:10105874,emissiveIntensity:0.15}));C.castShadow=!1,C.userData.animated=!0,K.add(C);let L=new q0({color:16317180,roughness:0.5}),M=new J6(0.045,0.032,0.09),j=new J6(0.11,0.012,0.045),x=Array.from({length:5},(B,w)=>{let v=new X6;v.userData.animated=!0;let y=new N0(M,L),p=new N0(j,L);p.position.set(-0.055,0.01,0);let m=new N0(j,L);return m.position.set(0.055,0.01,0),v.add(y,p,m),K.add(v),{group:v,wingL:p,wingR:m,angleOff:w/5*Math.PI*2,radius:0.85+w%3*0.28,baseY:2.05+w%3*0.22,speed:0.55+w%2*0.14}});J.push((B)=>{let w=B*0.72%2,v=w<1?w:2-w,y=-3.72+v*1.08,p=3.84+Math.sin(v*Math.PI*2)*0.18,m=Math.abs(Math.sin(B*5.2))*0.34,f=Math.sin(v*Math.PI)*0.42;C.position.set(y,0.075+Math.max(m,f),p),C.rotation.z=-B*6,x.forEach((o,u)=>{let n=B*o.speed+o.angleOff;o.group.position.set(-2.45+Math.cos(n)*o.radius,o.baseY+Math.sin(B*2.2+u)*0.14,-2.35+Math.sin(n)*o.radius),o.group.rotation.y=-n;let G0=Math.sin(B*9.5+u*1.4)*0.58;o.wingL.rotation.z=G0,o.wingR.rotation.z=-G0})}),Cq(K)}function u8(Q){return Q.userData.shared=!0,Q}var _8=u8(new q0({color:14870768,metalness:0.86,roughness:0.2})),h6=u8(new q0({color:15857145,metalness:0.9,roughness:0.16})),L9=u8(new q0({color:6583435,metalness:0.78,roughness:0.34})),y8=u8(new q0({color:1976635,metalness:0.35,roughness:0.62})),nQ=u8(new q0({color:16498468,metalness:0.9,roughness:0.16})),uJ=u8(new q0({color:16347926,metalness:0.22,roughness:0.34})),tX=u8(new q0({color:16317180,metalness:0.12,roughness:0.3})),Q3=u8(new q0({color:9684477,metalness:0.78,roughness:0.12})),$3=u8(new q0({color:5078031,metalness:0.15,roughness:0.18})),Z3=u8(new q0({color:14427686,metalness:0.08,roughness:0.28})),J3=u8(new q0({color:2278750,metalness:0.08,roughness:0.38})),K3=u8(new q0({color:16777215,metalness:1,roughness:0.05,emissive:8141549,emissiveIntensity:0.35})),X3=u8(new M6(0.23,0.27,0.075,18)),Y3=u8(new a6(0.232,0.015,6,18));function W0(Q,$,Z,J=0,K=0,X=0,Y={}){let W=new N0($,Z);if(W.position.set(J,K,X),Y.rx)W.rotation.x=Y.rx;if(Y.ry)W.rotation.y=Y.ry;if(Y.rz)W.rotation.z=Y.rz;if(Y.sx||Y.sy||Y.sz)W.scale.set(Y.sx||1,Y.sy||1,Y.sz||1);if(Y.shadow)W.castShadow=!0;if(Y.spin)W.userData.spin=!0;return Q.add(W),W}var eX=null;function W3(){if(eX)return eX;let Q=new M7;Q.moveTo(0,0.27),Q.lineTo(0.085,0.11),Q.lineTo(0.095,-0.14),Q.lineTo(0.065,-0.24),Q.lineTo(-0.065,-0.24),Q.lineTo(-0.095,-0.14),Q.lineTo(-0.085,0.11),Q.closePath();let $=new _7(Q,{depth:0.095,bevelEnabled:!1});return $.rotateX(Math.PI/2),eX=u8($),$}function Sq(Q,$){let Z=v8[Q]||v8[0],J=new X6,K=new q0({color:$,metalness:0.45,roughness:0.24});W0(J,X3,K,0,0.038,0,{shadow:!0}),W0(J,Y3,h6,0,0.075,0,{rx:Math.PI/2});let X=Z.id;if(X==="tophat")W0(J,new M6(0.255,0.265,0.028,18),_8,0,0.095,0,{sx:0.96,sz:1.08,shadow:!0}),W0(J,new a6(0.248,0.018,6,18),h6,0,0.108,0,{rx:Math.PI/2,sx:0.96,sy:1.08}),W0(J,new M6(0.162,0.158,0.068,16),K,0,0.142,0),W0(J,new J6(0.055,0.042,0.022),nQ,0,0.142,0.162),W0(J,new M6(0.195,0.154,0.28,16),_8,0,0.305,0,{shadow:!0}),W0(J,new a6(0.19,0.013,6,16),h6,0,0.445,0,{rx:Math.PI/2}),W0(J,new M6(0.17,0.17,0.012,16),L9,0,0.446,0);else if(X==="dog"){W0(J,new e6(0.165,0.145,0.28,2,0.038),_8,0,0.225,-0.02,{shadow:!0});let Y=new M6(0.034,0.03,0.115,8);[[-0.054,0.08],[0.054,0.08],[-0.054,-0.11],[0.054,-0.11]].forEach(([U,q])=>{W0(J,Y,_8,U,0.132,q)}),W0(J,new M6(0.058,0.068,0.09,10),_8,0,0.3,0.095,{rx:0.25}),W0(J,new a6(0.066,0.018,6,12),K,0,0.295,0.1,{rx:Math.PI/2+0.22}),W0(J,new P6(0.022,8,6),nQ,0,0.27,0.165),W0(J,new e6(0.13,0.125,0.135,2,0.028),_8,0,0.375,0.12,{shadow:!0}),W0(J,new e6(0.088,0.088,0.135,2,0.024),h6,0,0.352,0.215),W0(J,new J6(0.075,0.042,0.085),L9,0,0.302,0.205),W0(J,new P6(0.022,8,6),y8,0,0.376,0.285);let W=new Z8(0.036,0.095,4);W0(J,W,h6,-0.046,0.468,0.105,{rz:0.14}),W0(J,W,h6,0.046,0.468,0.105,{rz:-0.14}),W0(J,new Z8(0.032,0.13,6),h6,0,0.325,-0.165,{rx:-0.28})}else if(X==="car"){W0(J,new e6(0.195,0.09,0.43,2,0.024),_8,0,0.165,0,{shadow:!0}),W0(J,new e6(0.148,0.085,0.205,2,0.022),h6,0,0.215,0.1),W0(J,new J6(0.11,0.078,0.022),L9,0,0.195,0.212),W0(J,new J6(0.046,0.014,0.39),K,0,0.26,0.01),W0(J,new P6(0.092,10,8),_8,0,0.205,-0.135,{sx:1,sy:0.85,sz:1.25}),W0(J,new J6(0.135,0.048,0.125),y8,0,0.212,-0.025),W0(J,new J6(0.148,0.075,0.016),Q3,0,0.275,0.032,{rx:-0.45});let Y=new M6(0.022,0.022,0.032,8);W0(J,Y,nQ,-0.068,0.205,0.205,{rx:Math.PI/2}),W0(J,Y,nQ,0.068,0.205,0.205,{rx:Math.PI/2});let W=new M6(0.062,0.062,0.046,12),U=new M6(0.034,0.034,0.052,10);[[-0.12,0.135],[0.12,0.135],[-0.12,-0.135],[0.12,-0.135]].forEach(([q,N])=>{W0(J,W,y8,q,0.136,N,{rz:Math.PI/2}),W0(J,U,h6,q,0.136,N,{rz:Math.PI/2})})}else if(X==="ship"){W0(J,W3(),_8,0,0.185,0,{shadow:!0}),W0(J,new J6(0.194,0.024,0.28),K,0,0.115,-0.02),W0(J,new J6(0.118,0.078,0.19),h6,0,0.222,-0.015,{shadow:!0}),W0(J,new J6(0.085,0.072,0.095),_8,0,0.292,0.02),W0(J,new M6(0.008,0.012,0.15,6),L9,0,0.39,0.03),W0(J,new J6(0.085,0.01,0.01),L9,0,0.425,0.03);let Y=new M6(0.024,0.028,0.12,10),W=new M6(0.026,0.026,0.026,10);[-0.035,-0.105].forEach((N)=>{W0(J,Y,L9,0,0.315,N,{rx:-0.16}),W0(J,W,K,0,0.355,N-0.007,{rx:-0.16})});let U=new M6(0.036,0.042,0.036,8),q=new M6(0.007,0.007,0.095,6);W0(J,U,L9,0,0.205,0.135),W0(J,q,y8,-0.012,0.215,0.185,{rx:Math.PI/2-0.15}),W0(J,q,y8,0.012,0.215,0.185,{rx:Math.PI/2-0.15}),W0(J,U,L9,0,0.205,-0.16),W0(J,q,y8,0,0.215,-0.205,{rx:Math.PI/2+0.15})}else if(X==="boot"){W0(J,new e6(0.165,0.042,0.35,2,0.014),L9,0,0.1,0.015),W0(J,new J6(0.152,0.048,0.12),y8,0,0.102,-0.1),W0(J,new P6(0.092,10,8),h6,0,0.162,0.088,{sx:0.94,sy:0.82,sz:1.32,shadow:!0}),W0(J,new e6(0.145,0.115,0.18,2,0.032),_8,0,0.175,-0.025),W0(J,new M6(0.082,0.074,0.245,12),_8,0,0.312,-0.062,{rx:-0.08,shadow:!0}),W0(J,new a6(0.082,0.022,6,12),K,0,0.428,-0.072,{rx:Math.PI/2-0.08});let Y=new J6(0.062,0.014,0.018);[0.23,0.28,0.33].forEach((W,U)=>{W0(J,Y,nQ,0,W,0.028-U*0.008)})}else if(X==="thimble"){W0(J,new a6(0.152,0.022,6,18),h6,0,0.098,0,{rx:Math.PI/2}),W0(J,new M6(0.145,0.154,0.048,16),K,0,0.132,0),W0(J,new M6(0.112,0.145,0.245,16),_8,0,0.275,0,{shadow:!0}),W0(J,new P6(0.112,14,10,0,Math.PI*2,0,Math.PI/2),h6,0,0.395,0);let Y=new P6(0.014,6,6);[[0.22,0.138,10],[0.3,0.126,9],[0.37,0.114,8]].forEach(([W,U,q],N)=>{for(let F=0;F<q;F++){let H=F/q*Math.PI*2+N*0.3;W0(J,Y,L9,Math.cos(H)*U,W,Math.sin(H)*U)}})}else if(X==="cat"){W0(J,new P6(0.122,12,10),_8,0,0.225,-0.02,{sx:0.94,sy:1.32,sz:0.98,shadow:!0});let Y=new P6(0.042,8,6);W0(J,Y,h6,-0.048,0.105,0.088,{sz:1.25}),W0(J,Y,h6,0.048,0.105,0.088,{sz:1.25}),W0(J,new a6(0.072,0.018,6,12),K,0,0.352,0.01,{rx:Math.PI/2}),W0(J,new P6(0.024,8,6),nQ,0,0.338,0.088),W0(J,new P6(0.095,12,10),h6,0,0.432,0.025,{shadow:!0}),W0(J,new P6(0.024,6,6),y8,0,0.422,0.118,{sx:1.1,sy:0.8});let W=new Z8(0.038,0.095,4);W0(J,W,h6,-0.056,0.525,0.018,{rz:0.22}),W0(J,W,h6,0.056,0.525,0.018,{rz:-0.22}),W0(J,new a6(0.125,0.022,6,14,Math.PI*1.15),h6,0.01,0.135,-0.025,{rx:Math.PI/2-0.18,rz:-0.4})}else if(X==="penguin"){W0(J,new P6(0.132,12,10),y8,0,0.265,0,{sx:0.94,sy:1.42,sz:0.94,shadow:!0}),W0(J,new P6(0.108,10,8),tX,0,0.245,0.058,{sx:0.84,sy:1.24,sz:0.62}),W0(J,new a6(0.084,0.02,6,12),K,0,0.392,0.005,{rx:Math.PI/2}),W0(J,new P6(0.092,12,10),y8,0,0.455,0.01,{shadow:!0}),W0(J,new Z8(0.035,0.095,6),uJ,0,0.445,0.125,{rx:Math.PI/2});let Y=new P6(0.016,6,6);W0(J,Y,tX,-0.042,0.478,0.078),W0(J,Y,tX,0.042,0.478,0.078);let W=new P6(0.068,8,6);W0(J,W,y8,-0.132,0.275,0.01,{sx:0.32,sy:1.5,sz:0.65,rz:0.32}),W0(J,W,y8,0.132,0.275,0.01,{sx:0.32,sy:1.5,sz:0.65,rz:-0.32});let U=new J6(0.068,0.025,0.105);W0(J,U,uJ,-0.056,0.092,0.055,{ry:0.18}),W0(J,U,uJ,0.056,0.092,0.055,{ry:-0.18})}else if(X==="duck"){W0(J,new P6(0.142,12,10),_8,0,0.205,-0.015,{sx:0.94,sy:0.84,sz:1.3,shadow:!0}),W0(J,new Z8(0.054,0.115,6),h6,0,0.265,-0.185,{rx:-0.78});let Y=new P6(0.078,8,6);W0(J,Y,h6,-0.132,0.225,-0.01,{sx:0.34,sy:0.72,sz:1.28,rz:-0.15}),W0(J,Y,h6,0.132,0.225,-0.01,{sx:0.34,sy:0.72,sz:1.28,rz:0.15}),W0(J,new a6(0.066,0.018,6,12),K,0,0.312,0.078,{rx:Math.PI/2}),W0(J,new P6(0.094,12,10),h6,0,0.392,0.095,{shadow:!0}),W0(J,new P6(0.054,10,8),uJ,0,0.374,0.202,{sx:1.16,sy:0.44,sz:1.32});let W=new P6(0.015,6,6);W0(J,W,y8,-0.052,0.418,0.162),W0(J,W,y8,0.052,0.418,0.162)}else if(X==="dino"){W0(J,new P6(0.112,10,8),_8,0,0.265,-0.01,{sx:0.86,sy:1.25,sz:1.15,rx:0.32,shadow:!0}),W0(J,new J6(0.032,0.038,0.12),K,0,0.365,-0.04,{rx:0.55}),W0(J,new Z8(0.072,0.29,8),h6,0,0.215,-0.195,{rx:-1.28});let Y=new P6(0.062,8,6),W=new M6(0.028,0.032,0.11,8),U=new J6(0.062,0.024,0.095);[-0.075,0.075].forEach((F)=>{W0(J,Y,h6,F,0.2,-0.02,{sx:0.72,sy:1.22,sz:1.05}),W0(J,W,L9,F,0.135,-0.015),W0(J,U,h6,F,0.092,0.018)}),W0(J,new M6(0.056,0.072,0.12,8),_8,0,0.375,0.055,{rx:0.35}),W0(J,new e6(0.125,0.108,0.205,2,0.024),h6,0,0.455,0.125,{shadow:!0}),W0(J,new J6(0.096,0.038,0.155),L9,0,0.388,0.132,{rx:0.14});let q=new P6(0.015,6,6);W0(J,q,y8,-0.062,0.478,0.145),W0(J,q,y8,0.062,0.478,0.145);let N=new J6(0.026,0.026,0.082);W0(J,N,h6,-0.065,0.305,0.105,{rx:0.35}),W0(J,N,h6,0.065,0.305,0.105,{rx:0.35})}else if(X==="olive")W0(J,new P6(0.175,16,12),$3,0,0.295,0,{sx:0.88,sy:1.24,sz:0.88,shadow:!0}),W0(J,new P6(0.062,10,8),Z3,0,0.475,0.045),W0(J,new P6(0.072,8,6),J3,0.075,0.495,-0.02,{sx:1.15,sy:0.24,sz:0.56,rz:-0.35});else W0(J,new M6(0.022,0.032,0.08,8),h6,0,0.115,0),W0(J,new I9(0.195,1),K3,0,0.325,0,{shadow:!0,spin:!0}),W0(J,new a6(0.228,0.014,6,20,Math.PI*1.2),h6,0,0.325,0,{rz:-Math.PI*0.6});return J}var l9=1.1,d9=1.65,lJ=1.65,KQ=2*d9+9*l9,U3=KQ/2,R9=U3-d9/2,x0=0.22;class Q1{constructor(Q,$,Z=null){this.container=Q,this.onTileClick=$,this.isNight=!1,this.cameraMode="auto",this.userInteracting=!1,this.lastUserDragTime=0,this.isTabHidden=document.hidden,this.lastRenderTime=0,this.lastBgAz=null,this.lastBgPol=null;let J=window.innerWidth<820||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4;this.quality=Z||(J?"eco":"normal"),this.nightEmissives=[],this.animatedCallbacks=[],this.tileMeshes=[],this.tileById={},this.tileOwnerBars={},this.tileMortgageOverlays={},this.houseGroups={},this.tokenMeshes={},this.particles=[],this.dropAnims=[],this.hopAnims=[],this.shockwaves=[],this.flyingBills=[],this.flyingCoins=[],this.tileBounces=[],this.tileFlips=[],this.bankruptAnims=[],this.diceAnim=null,this.cardAnim=null,this.clubPartyAnim=null,this.jailAnim=null,this.jailSirenTimer=0,this.activePlayerId=null,this.fxTimeouts=new Set,this.sharedFxGeos={particle:new J6(0.09,0.09,0.09),bill:new J6(0.32,0.014,0.16),coin:new M6(0.11,0.11,0.032,10),ring:new t7(0.22,0.34,22),card:new e6(0.95,0.04,0.62,1,0.01)},Object.values(this.sharedFxGeos).forEach((K)=>{K.userData.shared=!0}),this.sharedFxMats={coin:new q0({color:16436245,metalness:0.88,roughness:0.18,emissive:13273604,emissiveIntensity:0.25})},this.sharedFxMats.coin.userData.shared=!0,this.fxParticleMats=new Map,this.fxBillMats=new Map,this.camGoalPos=new T(0,16.2,14.8),this.camGoalTarget=new T(0,0.25,1.55),this.initRenderer(),this.initLightsAndEnvironment(),this.buildBoard(),Tq(this.scene,x0,this.nightEmissives,this.animatedCallbacks),this.buildDice(),this.buildActiveHalo(),this.buildJailEffects(),this.buildClubSpotlights(),this.initInteraction(),this.setQuality(this.quality),document.addEventListener("visibilitychange",()=>{if(this.isTabHidden=document.hidden,!this.isTabHidden)this.clock.getDelta(),this.lastRenderTime=0}),this.clock=new jJ,this.animate(0)}initRenderer(){this.scene=new bQ;let Q=this.container.clientWidth||window.innerWidth,$=this.container.clientHeight||window.innerHeight;this.camera=new m8(40,Q/$,0.2,140),this.camera.position.set(0,15.2,13.4),this.renderer=new cX({antialias:!0,alpha:!0,stencil:!1,powerPreference:"default"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.setSize(Q,$),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=l7,this.renderer.toneMapping=S$,this.renderer.toneMappingExposure=1.04,this.container.appendChild(this.renderer.domElement);let Z=new mQ(this.renderer),J=new oX;this.scene.environment=Z.fromScene(J,0.04).texture,this.scene.environmentIntensity=0.58,J.dispose(),Z.dispose(),this.controls=new iX(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=0.07,this.controls.minDistance=3.6,this.controls.maxDistance=28,this.controls.maxPolarAngle=Math.PI*0.45,this.controls.minPolarAngle=0.14,this.controls.target.set(0,0.3,0.1),this.controls.addEventListener("start",()=>{this.userInteracting=!0,this.lastUserDragTime=performance.now()}),this.controls.addEventListener("end",()=>{this.userInteracting=!1,this.lastUserDragTime=performance.now()}),window.addEventListener("resize",()=>{let K=this.container.clientWidth||window.innerWidth,X=this.container.clientHeight||window.innerHeight;this.camera.aspect=K/X,this.camera.updateProjectionMatrix(),this.renderer.setSize(K,X)})}setQuality(Q){this.quality=Q==="eco"||Q==="high"?Q:"normal";let $=window.devicePixelRatio||1;if(this.quality==="eco"){if(this.renderer.setPixelRatio(Math.min($,1)),this.renderer.shadowMap.enabled=!1,this.sunLight)this.sunLight.castShadow=!1}else if(this.quality==="high"){if(this.renderer.setPixelRatio(Math.min($,1.75)),this.renderer.shadowMap.enabled=!0,this.sunLight){if(this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.x!==1024){if(this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.map)this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null}}}else if(this.renderer.setPixelRatio(Math.min($,1.35)),this.renderer.shadowMap.enabled=!0,this.sunLight){if(this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.x!==512){if(this.sunLight.shadow.mapSize.set(512,512),this.sunLight.shadow.map)this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null}}if(this.ambientSparkles)this.ambientSparkles.visible=this.quality!=="eco"||this.theme==="galaxy"||this.theme==="night";this.renderer.shadowMap.needsUpdate=!0}createSparkleTexture(){let $=document.createElement("canvas");$.width=64,$.height=64;let Z=$.getContext("2d"),J=Z.createRadialGradient(32,32,1,32,32,29.44);J.addColorStop(0,"rgba(255,255,255,1)"),J.addColorStop(0.25,"rgba(255,255,255,0.85)"),J.addColorStop(0.55,"rgba(200,230,255,0.22)"),J.addColorStop(1,"rgba(255,255,255,0)"),Z.fillStyle=J,Z.fillRect(0,0,64,64),Z.strokeStyle="rgba(255,255,255,0.65)",Z.lineWidth=2,Z.beginPath(),Z.moveTo(32,6),Z.lineTo(32,58),Z.moveTo(6,32),Z.lineTo(58,32),Z.stroke();let K=new B7($);return K.colorSpace=k7,K}initLightsAndEnvironment(){this.theme="day",this.bgLayerEls={day:document.getElementById("bg-img-day"),sunset:document.getElementById("bg-img-sunset"),night:document.getElementById("bg-img-night"),galaxy:document.getElementById("bg-img-galaxy")};let Q=this.createSparkleTexture(),$=130,Z=new Float32Array($*3),J=new Float32Array($*3),K=[new U6(16777215),new U6(12248829),new U6(16707722),new U6(15235577),new U6(9684477)];for(let q=0;q<$;q++){let N=13.5+Math.random()*28,F=Math.random()*Math.PI*2,H=(Math.random()-0.35)*20;Z[q*3]=Math.cos(F)*N,Z[q*3+1]=H,Z[q*3+2]=Math.sin(F)*N;let G=K[q%K.length];J[q*3]=G.r,J[q*3+1]=G.g,J[q*3+2]=G.b}let X=new t6;X.setAttribute("position",new z8(Z,3)),X.setAttribute("color",new z8(J,3)),this.ambientSparklesMat=new u$({size:0.55,map:Q,vertexColors:!0,transparent:!0,opacity:0.32,depthWrite:!1,blending:t8,fog:!1}),this.ambientSparkles=new EJ(X,this.ambientSparklesMat),this.scene.add(this.ambientSparkles),this.shootingStars=[];let Y=new M6(0.004,0.045,2.8,5);Y.rotateZ(Math.PI/2);for(let q=0;q<2;q++){let N=new M8({color:q===1?12248829:16776171,transparent:!0,opacity:0,depthWrite:!1,blending:t8,fog:!1}),F=new N0(Y,N);this.scene.add(F),this.shootingStars.push({mesh:F,mat:N,timer:1.5+q*3.8,duration:1.1,start:new T,dir:new T})}this.cosmicAura=new N0(new t7(8.8,12.2,48),new M8({color:8490232,side:R8,transparent:!0,opacity:0.16,depthWrite:!1,blending:t8,fog:!1})),this.cosmicAura.rotation.x=-Math.PI/2,this.cosmicAura.position.y=-0.38,this.cosmicAura.visible=!1,this.scene.add(this.cosmicAura),this.hemiLight=new PJ(16120575,9138515,0.85),this.scene.add(this.hemiLight),this.sunLight=new n$(16773590,2.05),this.sunLight.position.set(12,22,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(512,512),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=48;let W=8.5;this.sunLight.shadow.camera.left=-W,this.sunLight.shadow.camera.right=W,this.sunLight.shadow.camera.top=W,this.sunLight.shadow.camera.bottom=-W,this.sunLight.shadow.bias=-0.0005,this.scene.add(this.sunLight),this.fillLight=new n$(9684477,0.42),this.fillLight.position.set(-14,10,-10),this.scene.add(this.fillLight),this.nightLights=[];let U=(q,N,F,H,G=12)=>{let V=new pQ(q,0,G,1.4);V.position.set(N,F,H),this.scene.add(V),this.nightLights.push(V)};U(16498468,0.5,2.8,1.2,13),U(11032055,-2,2.6,-2.2,12.5)}getTileTransform(Q){if(Q===0)return{x:R9,y:x0,z:R9,rotY:0,outX:0.7,outZ:0.7,w:d9,d:d9};if(Q<10)return{x:(4-(Q-1))*l9,y:x0,z:R9,rotY:0,outX:0,outZ:1,w:l9,d:lJ};if(Q===10)return{x:-R9,y:x0,z:R9,rotY:0,outX:-0.7,outZ:0.7,w:d9,d:d9};if(Q<20){let Z=Q-11;return{x:-R9,y:x0,z:(4-Z)*l9,rotY:-Math.PI/2,outX:-1,outZ:0,w:l9,d:lJ}}if(Q===20)return{x:-R9,y:x0,z:-R9,rotY:Math.PI,outX:-0.7,outZ:-0.7,w:d9,d:d9};if(Q<30)return{x:(Q-21-4)*l9,y:x0,z:-R9,rotY:Math.PI,outX:0,outZ:-1,w:l9,d:lJ};if(Q===30)return{x:R9,y:x0,z:-R9,rotY:Math.PI,outX:0.7,outZ:-0.7,w:d9,d:d9};let $=Q-31;return{x:R9,y:x0,z:($-4)*l9,rotY:Math.PI/2,outX:1,outZ:0,w:l9,d:lJ}}buildBoard(){let Q=new q0({map:Bq(),roughness:0.42,metalness:0.12}),$=new q0({color:14251782,metalness:0.88,roughness:0.22}),Z=new N0(new e6(KQ+1.15,0.54,KQ+1.15,4,0.14),Q);Z.position.y=-0.07,Z.castShadow=!0,Z.receiveShadow=!0,this.scene.add(Z);let J=new N0(new e6(KQ+0.34,0.24,KQ+0.34,3,0.05),$);J.position.y=0.09,J.receiveShadow=!0,this.scene.add(J);let K=new N0(new J6(KQ+0.08,0.16,KQ+0.08),new q0({color:1450523,roughness:0.5}));K.position.y=0.138,K.receiveShadow=!0,this.scene.add(K);let X=9*l9,Y=new N0(new P9(X,X),new q0({map:Lq(),roughness:0.72,metalness:0.04}));Y.rotation.x=-Math.PI/2,Y.position.y=x0,Y.receiveShadow=!0,this.scene.add(Y);let W=new N0(new a6(1.58,0.055,14,56),$);W.rotation.x=Math.PI/2,W.position.set(0,x0+0.03,0),W.castShadow=!0,this.scene.add(W),l0.forEach((U)=>{let q=this.getTileTransform(U.id),N=Oq(U),F=new q0({map:N,roughness:0.48,metalness:0.06}),H=new N0(new P9(q.w-0.015,q.d-0.015),F);if(H.rotation.order="YXZ",H.rotation.x=-Math.PI/2,H.rotation.y=q.rotY,H.position.set(q.x,x0+0.004,q.z),H.receiveShadow=!0,H.userData.tileId=U.id,this.scene.add(H),this.tileMeshes.push(H),this.tileById[U.id]=H,U.type==="property"||U.type==="station"||U.type==="utility"){let G=new N0(new e6(q.w*0.76,0.075,0.14,2,0.025),new q0({color:16777215,roughness:0.25,metalness:0.35}));G.position.set(q.x+q.outX*(q.d*0.46),x0+0.04,q.z+q.outZ*(q.d*0.46)),G.rotation.y=q.rotY,G.visible=!1,G.castShadow=!0,this.scene.add(G),this.tileOwnerBars[U.id]=G;let V=new N0(new P9(q.w-0.05,q.d-0.05),new M8({color:8330525,transparent:!0,opacity:0.38}));V.rotation.order="YXZ",V.rotation.x=-Math.PI/2,V.rotation.y=q.rotY,V.position.set(q.x,x0+0.01,q.z),V.visible=!1,this.scene.add(V),this.tileMortgageOverlays[U.id]=V;let k=new X6;k.position.set(q.x,x0,q.z),k.rotation.y=q.rotY,this.scene.add(k),this.houseGroups[U.id]=k}})}buildDice(){let $=[3,4,1,6,2,5].map((J)=>new q0({map:Mq(J),roughness:0.18,metalness:0.08})),Z=new J6(0.58,0.58,0.58);this.diceMeshes=[0,1].map((J)=>{let K=new N0(Z,$);return K.rotation.order="YXZ",K.castShadow=!0,K.receiveShadow=!0,K.position.set(J===0?-0.52:0.52,x0+0.29,0),this.scene.add(K),K}),this.setDieImmediate(0,5),this.setDieImmediate(1,2)}getEulerForDieFace(Q,$=0){switch(Q){case 1:return new E8(0,$,0,"YXZ");case 6:return new E8(Math.PI,$,0,"YXZ");case 2:return new E8(-Math.PI/2,$,0,"YXZ");case 5:return new E8(Math.PI/2,$,0,"YXZ");case 3:return new E8(0,$,Math.PI/2,"YXZ");case 4:return new E8(0,$,-Math.PI/2,"YXZ");default:return new E8(0,$,0,"YXZ")}}setDieImmediate(Q,$){this.diceMeshes[Q].rotation.copy(this.getEulerForDieFace($,Q===0?0.22:-0.3))}rollDice3D(Q,$,Z,J=0,K=1){if(this.cameraMode==="auto")this.setAutoCameraGoal(new T(0,8.6,7.6),new T(0,0.3,0));let X=[{pos:new T(-0.52,x0+0.29,0.12),num:Q,yaw:(Math.random()-0.5)*0.9},{pos:new T(0.52,x0+0.29,-0.1),num:$,yaw:(Math.random()-0.5)*0.9}],Y=(J%4+4)%4,W;if(Y===1)W=[new T(-3.8,3.6,-1.1),new T(-3.6,3.8,1.1)];else if(Y===2)W=[new T(-1.4,3.6,-3.7),new T(1.4,3.8,-3.5)];else if(Y===3)W=[new T(3.8,3.6,-1.1),new T(3.6,3.8,1.1)];else W=[new T(-1.8,3.6,3.2),new T(1.8,3.8,3.1)];let U=[new T(Math.random()*6,Math.random()*6,Math.random()*6),new T(Math.random()*6,Math.random()*6,Math.random()*6)],q=Math.max(0.5,K||1);this.diceAnim={elapsed:0,duration:1.55/q,starts:W,targets:X,startRots:U,onComplete:Z}}buildActiveHalo(){this.activeHalo=new N0(new t7(0.28,0.42,24),new M8({color:16436245,side:R8,transparent:!0,opacity:0.9})),this.activeHalo.rotation.x=-Math.PI/2,this.activeHalo.position.y=x0+0.025,this.activeHalo.visible=!1,this.scene.add(this.activeHalo)}buildJailEffects(){let Q=this.getTileTransform(10);this.jailBasePos=new T(Q.x+0.35,x0,Q.z-0.13);let $=new X6,Z=new q0({color:3359061,metalness:0.86,roughness:0.28}),J=new q0({color:16347926,emissive:15357964,emissiveIntensity:0.45,roughness:0.35}),K=0.92,X=0.92,Y=new M6(0.018,0.018,X,8),W=new J6(K+0.06,0.055,0.055),U=new J6(0.055,0.055,K+0.06);[0.03,X].forEach((G)=>{[-K/2,K/2].forEach((V)=>{let k=new N0(W,Z);k.position.set(0,G,V),k.castShadow=!0,$.add(k)}),[-K/2,K/2].forEach((V)=>{let k=new N0(U,Z);k.position.set(V,G,0),k.castShadow=!0,$.add(k)})}),[-K/2,-K/4,0,K/4,K/2].forEach((G)=>{[-K/2,K/2].forEach((V)=>{let k=new N0(Y,Z);if(k.position.set(G,X/2,V),k.castShadow=!0,$.add(k),Math.abs(G)<K/2-0.01){let z=new N0(Y,Z);z.position.set(V,X/2,G),z.castShadow=!0,$.add(z)}})});let N=new N0(new J6(0.54,0.07,0.14),J);N.position.set(0,X+0.06,K/2),$.add(N),this.jailSirenGroup=new X6,this.jailSirenGroup.position.set(0,X+0.16,0),this.jailDomeMatR=new q0({color:15680580,emissive:16720418,emissiveIntensity:3}),this.jailDomeMatB=new q0({color:3718648,emissive:959977,emissiveIntensity:3});let F=new N0(new P6(0.095,10,8),this.jailDomeMatR);F.position.x=-0.18;let H=new N0(new P6(0.095,10,8),this.jailDomeMatB);H.position.x=0.18,this.jailSirenGroup.add(F,H),this.jailSirenGroup.visible=!1,$.add(this.jailSirenGroup),$.position.copy(this.jailBasePos),$.visible=!1,this.scene.add($),this.jailCage=$}buildClubSpotlights(){let Q=new X6,$=new Z8(1.15,4.4,20,1,!0);$.translate(0,-2.2,0),this.clubBeamMat1=new M8({color:16436245,transparent:!0,opacity:0,side:R8,blending:t8,depthWrite:!1}),this.clubBeamMat2=new M8({color:15485081,transparent:!0,opacity:0,side:R8,blending:t8,depthWrite:!1}),this.clubBeam1=new N0($,this.clubBeamMat1),this.clubBeam1.position.set(-0.55,4.4,0),this.clubBeam2=new N0($,this.clubBeamMat2),this.clubBeam2.position.set(0.55,4.4,0),Q.add(this.clubBeam1,this.clubBeam2),Q.visible=!1,this.scene.add(Q),this.clubSpotlightGroup=Q}scheduleFxTimeout(Q,$){let Z=setTimeout(()=>{this.fxTimeouts.delete(Z),Q()},$);return this.fxTimeouts.add(Z),Z}disposeObject3D(Q){if(!Q)return;let $=new Set,Z=new Set;Q.traverse((J)=>{if(J.geometry&&!J.geometry.userData?.shared)$.add(J.geometry);if(J.material){let K=Array.isArray(J.material)?J.material:[J.material];for(let X of K)if(X&&!X.userData?.shared)Z.add(X)}}),$.forEach((J)=>J.dispose()),Z.forEach((J)=>J.dispose())}getFxParticleMat(Q){let $=this.fxParticleMats.get(Q);if(!$){if($=new M8({color:Q}),this.fxParticleMats.size<48)$.userData.shared=!0,this.fxParticleMats.set(Q,$)}return $}getFxBillMat(Q,$){let Z=`${Q}_${$?1:0}`,J=this.fxBillMats.get(Z);if(!J){if(J=new q0({color:$?16436245:Q,emissive:Q,emissiveIntensity:0.25,roughness:0.35}),this.fxBillMats.size<48)J.userData.shared=!0,this.fxBillMats.set(Z,J)}return J}clearHouseGroup(Q){if(!Q)return;if(this.dropAnims.length>0)this.dropAnims=this.dropAnims.filter(($)=>$.obj&&$.obj.parent!==Q);for(let $ of Q.children)this.disposeObject3D($);Q.clear(),Q.userData.count=0}resetMatch(){if(this.fxTimeouts)this.fxTimeouts.forEach((Q)=>clearTimeout(Q)),this.fxTimeouts.clear();if(this.diceAnim=null,this.diceMeshes&&this.diceMeshes.length>=2)this.diceMeshes[0].position.set(-0.52,x0+0.29,0),this.diceMeshes[1].position.set(0.52,x0+0.29,0),this.setDieImmediate(0,5),this.setDieImmediate(1,2);if(this.hopAnims=[],this.bankruptAnims=[],this.dropAnims=[],this.cardAnim&&this.cardAnim.mesh)this.scene.remove(this.cardAnim.mesh),this.disposeObject3D(this.cardAnim.mesh);if(this.cardAnim=null,this.clubPartyAnim=null,this.clubSpotlightGroup)this.clubSpotlightGroup.visible=!1;if(this.clubBeamMat1)this.clubBeamMat1.opacity=0;if(this.clubBeamMat2)this.clubBeamMat2.opacity=0;if(this.jailAnim=null,this.jailSirenTimer=0,this.jailSirenGroup)this.jailSirenGroup.visible=!1,this.jailSirenGroup.rotation.set(0,0,0);if(this.jailCage){if(this.jailCage.visible=!1,this.jailBasePos)this.jailCage.position.copy(this.jailBasePos);this.jailCage.rotation.set(0,0,0)}for(let Q of this.tileBounces)if(Q.mesh)Q.mesh.position.y=Q.baseY;this.tileBounces=[];for(let Q of this.tileFlips)if(Q.mesh)Q.mesh.position.y=Q.baseY,Q.mesh.rotation.x=Q.baseRotX;this.tileFlips=[];for(let Q of this.shockwaves)if(this.scene.remove(Q.mesh),Q.mesh.material&&!Q.mesh.material.userData?.shared)Q.mesh.material.dispose();this.shockwaves=[];for(let Q of this.particles)if(this.scene.remove(Q.mesh),Q.mesh.material&&!Q.mesh.material.userData?.shared)Q.mesh.material.dispose();this.particles=[];for(let Q of this.flyingBills)if(this.scene.remove(Q.mesh),Q.mesh.material&&!Q.mesh.material.userData?.shared)Q.mesh.material.dispose();this.flyingBills=[];for(let Q of this.flyingCoins)if(this.scene.remove(Q.mesh),Q.mesh.material&&!Q.mesh.material.userData?.shared)Q.mesh.material.dispose();if(this.flyingCoins=[],this.activePlayerId=null,this.activeHalo)this.activeHalo.visible=!1,this.activeHalo.scale.set(1,1,1);Object.values(this.tokenMeshes).forEach((Q)=>{this.scene.remove(Q),this.disposeObject3D(Q)}),this.tokenMeshes={},Object.values(this.houseGroups).forEach((Q)=>this.clearHouseGroup(Q)),Object.values(this.tileOwnerBars).forEach((Q)=>{Q.visible=!1}),Object.values(this.tileMortgageOverlays).forEach((Q)=>{Q.visible=!1})}triggerJailSlam(){if(this.jailCage.visible=!0,this.jailCage.position.set(this.jailBasePos.x,x0+4.4,this.jailBasePos.z),this.jailCage.rotation.set(0,0,0),this.jailAnim={mode:"slam",elapsed:0,duration:0.62},this.jailSirenTimer=2.8,this.jailSirenGroup.visible=!0,this.cameraMode==="auto")this.focusCameraOnTile(10)}triggerJailShake(){this.jailCage.visible=!0,this.jailAnim={mode:"shake",elapsed:0,duration:0.65},this.jailSirenTimer=Math.max(this.jailSirenTimer,1.1),this.jailSirenGroup.visible=!0}triggerJailEscape(Q=!1){if(this.spawnShockwave(this.jailBasePos,2278750,3),this.spawnBurst(new T(this.jailBasePos.x,x0+0.85,this.jailBasePos.z),16436245,26),!Q)this.jailAnim={mode:"lift",elapsed:0,duration:0.7}}triggerClubParty(Q){let $=this.getTileTransform(Q),Z={5:[16436245,16096779],15:[2282478,15485081],25:[12616956,3718648]},[J,K]=Z[Q]||[16436245,15485081];this.clubBeamMat1.color.setHex(J),this.clubBeamMat2.color.setHex(K),this.clubSpotlightGroup.position.set($.x,x0,$.z),this.clubSpotlightGroup.visible=!0,this.clubPartyAnim={elapsed:0,duration:2.8},this.spawnShockwave(new T($.x,x0,$.z),J,2.8),this.scheduleFxTimeout(()=>this.spawnShockwave(new T($.x,x0,$.z),K,3.2),220),this.spawnBurst(new T($.x,x0+0.7,$.z),J,20),this.spawnBurst(new T($.x,x0+0.9,$.z),K,16)}triggerCardDraw3D(Q,$){if(this.cardAnim&&this.cardAnim.mesh)this.scene.remove(this.cardAnim.mesh),this.disposeObject3D(this.cardAnim.mesh);let Z=Q?16347926:16436245,J=new N0(this.sharedFxGeos.card,new q0({color:Z,emissive:Z,emissiveIntensity:0.45,roughness:0.25})),K=new T(Q?2.2:-2.2,x0+0.28,Q?-2.2:2.2);J.position.copy(K),this.scene.add(J),this.spawnBurst(K.clone().add(new T(0,0.2,0)),Z,16),this.cardAnim={mesh:J,start:K,elapsed:0,duration:0.68,onDone:$}}spawnShockwave(Q,$=16436245,Z=2.4){let J=new N0(this.sharedFxGeos.ring,new M8({color:$,side:R8,transparent:!0,opacity:0.9}));J.rotation.x=-Math.PI/2,J.position.set(Q.x,x0+0.03,Q.z),this.scene.add(J),this.shockwaves.push({mesh:J,elapsed:0,duration:0.62,maxScale:Z})}bounceTile(Q,$=0){let Z=this.tileById[Q];if(!Z)return;this.tileBounces.push({mesh:Z,baseY:x0+0.004,elapsed:-$,duration:0.46})}celebratePurchase(Q,$){let Z=this.getTileTransform(Q),J=new T(Z.x,x0,Z.z);this.bounceTile(Q,0),this.spawnShockwave(J,$,2.5),this.spawnBurst(new T(Z.x,x0+0.55,Z.z),$,16)}celebrateMonopoly(Q,$){Q.forEach((Z,J)=>{this.bounceTile(Z,J*0.12),this.scheduleFxTimeout(()=>{let K=this.getTileTransform(Z);this.spawnShockwave(new T(K.x,x0,K.z),$,2.9),this.spawnBurst(new T(K.x,x0+0.65,K.z),16436245,16)},J*140)})}triggerMortgageFlip(Q,$){let Z=this.tileById[Q];if(!Z)return;let J=this.getTileTransform(Q),K=$?15680580:3718648;this.tileFlips.push({mesh:Z,baseY:x0+0.004,baseRotX:-Math.PI/2,elapsed:0,duration:0.56}),this.spawnShockwave(new T(J.x,x0,J.z),K,2.4),this.spawnBurst(new T(J.x,x0+0.35,J.z),K,12)}triggerHouseDemolish(Q){let $=this.getTileTransform(Q);this.bounceTile(Q,0),this.spawnShockwave(new T($.x,x0,$.z),9741240,2.1),this.spawnBurst(new T($.x,x0+0.35,$.z),13358561,12),this.spawnBurst(new T($.x,x0+0.25,$.z),9584654,6)}triggerBankruptcy(Q){let $=this.tokenMeshes[Q];if(!$)return;let Z=$.position.clone();if(this.cameraMode==="auto"){let J=Math.hypot(Z.x,Z.z)||1;this.setAutoCameraGoal(new T(Z.x*0.4+Z.x/J*8.2,7.6,Z.z*0.4+Z.z/J*8.2),new T(Z.x*0.6,0.5,Z.z*0.6))}this.spawnShockwave(Z,14427686,3.2),this.spawnBurst(Z.clone().add(new T(0,0.45,0)),4674921,18),this.spawnBurst(Z.clone().add(new T(0,0.55,0)),14427686,12),$.visible=!0,this.bankruptAnims.push({mesh:$,playerId:Q,startY:Z.y,elapsed:0,duration:1.05})}spawnMoneyTransfer(Q,$,Z=7,J=2278750){let K=this.quality==="eco"?Math.max(3,Math.ceil(Z*0.6)):Z,X=this.sharedFxGeos.bill;for(let Y=0;Y<K;Y++){let W=this.getFxBillMat(J,Y%3===0),U=new N0(X,W);U.position.copy(Q),U.visible=!1,this.scene.add(U),this.flyingBills.push({mesh:U,start:Q.clone().add(new T((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),end:$.clone().add(new T((Math.random()-0.5)*0.35,0.35,(Math.random()-0.5)*0.35)),peak:1.9+Math.random()*1.1,elapsed:-Y*0.065,duration:0.72+Math.random()*0.16,spinX:(Math.random()-0.5)*10,spinY:(Math.random()-0.5)*9,spinZ:(Math.random()-0.5)*10})}}spawnCoinFountain(Q,$=16){let Z=this.quality==="eco"?Math.max(6,Math.ceil($*0.5)):$,J=this.getTileTransform(Q),K=this.sharedFxGeos.coin,X=this.sharedFxMats.coin,Y=new T(J.x,x0+0.35,J.z);for(let W=0;W<Z;W++){let U=new N0(K,X);U.position.copy(Y),this.scene.add(U);let q=Math.random()*Math.PI*2,N=0.9+Math.random()*1.7;this.flyingCoins.push({mesh:U,vel:new T(Math.cos(q)*N,3.2+Math.random()*2.2,Math.sin(q)*N),life:0,maxLife:1.15+Math.random()*0.35})}this.spawnShockwave(new T(J.x,x0,J.z),16436245,2.7)}getPlayerWorldPos(Q){let $=this.tokenMeshes[Q];return $?$.position.clone():new T(0,x0+0.4,0)}getTileWorldPos(Q){let $=this.getTileTransform(Q);return new T($.x,x0+0.55,$.z)}projectToScreen(Q){let $=Q.clone().project(this.camera),Z=this.renderer.domElement.getBoundingClientRect();return{x:Z.left+($.x*0.5+0.5)*Z.width,y:Z.top+(-$.y*0.5+0.5)*Z.height}}createTokenMesh(Q,$){return Sq(Q,$)}syncPlayers(Q,$){this.activePlayerId=$;let Z=new Set(Q.map((Y)=>Y.id));Object.keys(this.tokenMeshes).forEach((Y)=>{if(!Z.has(Number(Y))){let W=this.tokenMeshes[Y];this.scene.remove(W),this.disposeObject3D(W),delete this.tokenMeshes[Y]}});let J={},K=!1;if(Q.forEach((Y)=>{if(Y.bankrupt){let U=this.bankruptAnims.some((q)=>q.playerId===Y.id);if(this.tokenMeshes[Y.id]&&!U)this.tokenMeshes[Y.id].visible=!1;return}if(Y.inJail)K=!0;if(!this.tokenMeshes[Y.id]){let U=this.createTokenMesh(Y.tokenIdx,Y.hex),q=this.getSlotPosition(Y.pos,Y.inJail,0);U.position.copy(q),U.userData.basePos=q.clone(),this.scene.add(U),this.tokenMeshes[Y.id]=U}this.tokenMeshes[Y.id].visible=!0,this.tokenMeshes[Y.id].userData.inJail=!!Y.inJail,this.tokenMeshes[Y.id].userData.playerId=Y.id;let W=`${Y.pos}_${Y.inJail?"J":"N"}`;if(!J[W])J[W]=[];J[W].push(Y)}),Object.values(J).forEach((Y)=>{Y.forEach((W,U)=>{let q=this.tokenMeshes[W.id];if(!this.isPlayerHopping(W.id)){let N=this.getSlotPosition(W.pos,W.inJail,U);if(q.userData.basePos=N.clone(),!W.inJail){if(q.position.lerp(N,0.35),q.position.distanceTo(N)<0.02)q.position.copy(N)}else q.position.x=N.x,q.position.z=N.z}})}),this.jailCage&&!this.jailAnim){if(this.jailCage.visible=K,K)this.jailCage.position.copy(this.jailBasePos)}let X=Q.find((Y)=>Y.id===$&&!Y.bankrupt);if(X&&this.tokenMeshes[X.id]){this.activeHalo.visible=!0,this.activeHalo.material.color.setHex(X.hex);let Y=this.tokenMeshes[X.id].position;this.activeHalo.position.set(Y.x,x0+0.028,Y.z)}else this.activeHalo.visible=!1}getSlotPosition(Q,$,Z){let J=this.getTileTransform(Q),X=Q===0||Q===20||Q===30?[[-0.36,-0.32],[0.36,-0.32],[-0.36,0.34],[0.36,0.34]]:[[-0.24,-0.18],[0.24,-0.18],[-0.24,0.24],[0.24,0.24]],[Y,W]=X[Z%4];if(Q===10){if($)Y=0.22+Z%2*0.26,W=-0.26+Math.floor(Z/2)*0.26;else Y=-0.46+Z%2*0.24,W=0.48;return new T(J.x+Y,x0,J.z+W)}let U=new T(Y,0,W);return U.applyAxisAngle(new T(0,1,0),J.rotY),new T(J.x+U.x,x0,J.z+U.z)}isPlayerHopping(Q){return this.hopAnims.some(($)=>$.playerId===Q)}animateTokenStep(Q,$,Z,J,K,X=!1,Y=1){let W=this.tokenMeshes[Q];if(!W){if(K)K();return}let U=W.position.clone(),q=this.getSlotPosition($,Z,J);if(this.cameraMode==="auto")this.focusCameraOnTile($);let N=U.distanceTo(q),F=X||Z||N>2.6,H=Math.max(0.5,Y||1),G=(F?0.85:0.36)/H,V=F?1.85:0.56,k=Math.atan2(q.x-U.x,q.z-U.z);this.hopAnims.push({playerId:Q,mesh:W,start:U,end:q,dirYaw:k,elapsed:0,duration:G,peak:V,onDone:K})}focusCameraOnTile(Q){let $=this.getTileTransform(Q),Z=new T($.x*0.52,0.45,$.z*0.52),J=Math.hypot($.x,$.z)||1;this.setAutoCameraGoal(new T($.x*0.35+$.x/J*9.2,8.8,$.z*0.35+$.z/J*9.2),Z)}setAutoCameraGoal(Q,$){this.camGoalPos.copy(Q),this.camGoalTarget.copy($)}setCameraPreset(Q,$=0){if(this.cameraMode=Q,this.lastUserDragTime=0,Q==="overview")this.setAutoCameraGoal(new T(0,16.2,14.8),new T(0,0.25,1.55));else if(Q==="street")this.setAutoCameraGoal(new T(-4.8,4.4,8.8),new T(0.4,0.9,-0.6));else this.focusCameraOnTile($)}setTheme(Q){this.theme=Q,this.lastBgAz=null,this.lastBgPol=null;let $=Q==="night"||Q==="galaxy",Z=Q==="sunset";if(this.isNight=$,this.bgLayerEls)Object.entries(this.bgLayerEls).forEach(([J,K])=>{if(K)K.classList.toggle("active",J===Q)});if(this.cosmicAura.visible=Q==="galaxy",this.ambientSparkles)this.ambientSparkles.visible=this.quality!=="eco"||$;if(Q==="galaxy")this.scene.environmentIntensity=0.35,this.ambientSparklesMat.opacity=0.85,this.ambientSparklesMat.size=0.55,this.hemiLight.color.setHex(8490232),this.hemiLight.groundColor.setHex(1973067),this.hemiLight.intensity=0.75,this.sunLight.color.setHex(12891645),this.sunLight.intensity=0.88,this.sunLight.position.set(12,22,11),this.nightLights.forEach((J)=>J.intensity=2.9),this.nightEmissives.forEach((J)=>J.mat.emissiveIntensity=J.night);else if(Q==="night")this.scene.environmentIntensity=0.28,this.ambientSparklesMat.opacity=0.68,this.ambientSparklesMat.size=0.44,this.hemiLight.color.setHex(3886476),this.hemiLight.groundColor.setHex(1120295),this.hemiLight.intensity=0.6,this.sunLight.color.setHex(9684477),this.sunLight.intensity=0.64,this.sunLight.position.set(12,22,11),this.nightLights.forEach((J)=>J.intensity=2.7),this.nightEmissives.forEach((J)=>J.mat.emissiveIntensity=J.night);else if(Z)this.scene.environmentIntensity=0.54,this.ambientSparklesMat.opacity=0.38,this.ambientSparklesMat.size=0.4,this.hemiLight.color.setHex(16765597),this.hemiLight.groundColor.setHex(7027246),this.hemiLight.intensity=0.88,this.sunLight.color.setHex(16755026),this.sunLight.intensity=1.92,this.sunLight.position.set(-14,13,-14),this.nightLights.forEach((J)=>J.intensity=1),this.nightEmissives.forEach((J)=>J.mat.emissiveIntensity=(J.day+J.night)*0.48);else this.scene.environmentIntensity=0.6,this.ambientSparklesMat.opacity=0.22,this.ambientSparklesMat.size=0.34,this.hemiLight.color.setHex(16120575),this.hemiLight.groundColor.setHex(9138515),this.hemiLight.intensity=0.85,this.sunLight.color.setHex(16773590),this.sunLight.intensity=2.05,this.sunLight.position.set(12,22,11),this.nightLights.forEach((J)=>J.intensity=0),this.nightEmissives.forEach((J)=>J.mat.emissiveIntensity=J.day)}setTimeOfDay(Q){this.setTheme(Q?"night":"day")}syncProperties(Q,$){l0.forEach((Z)=>{let J=Q[Z.id];if(!J)return;let K=this.tileOwnerBars[Z.id];if(K)if(J.owner!==null)K.visible=!0,K.material.color.setHex($[J.owner].hex);else K.visible=!1;let X=this.tileMortgageOverlays[Z.id];if(X)X.visible=!!J.mortgaged;let Y=this.houseGroups[Z.id];if(Y&&Z.type==="property"){let W=Y.userData.count||0;if(W!==J.houses){this.clearHouseGroup(Y),Y.userData.count=J.houses;let U=this.getTileTransform(Z.id),q=-U.d*0.37;if(J.houses===5){let N=this.createHotelMesh();N.position.set(0,0,q),Y.add(N),this.triggerDropAnim(N,0),this.bounceTile(Z.id,0),this.spawnShockwave(new T(U.x,x0,U.z),16436245,3),this.spawnBurst(new T(U.x,x0+0.55,U.z),14427686,20),this.spawnBurst(new T(U.x,x0+0.45,U.z),16436245,16)}else for(let N=0;N<J.houses;N++){let F=this.createHouseMesh();if(F.position.set(-0.34+N*0.225,0,q),Y.add(F),N>=W)this.triggerDropAnim(F,0),this.spawnBurst(new T(U.x,x0+0.35,U.z),2278750,10)}}}})}createHouseMesh(){let Q=new X6,$=new N0(new e6(0.18,0.17,0.18,2,0.015),new q0({color:16710127,roughness:0.68}));$.position.y=0.085,$.castShadow=!0,Q.add($);let Z=new N0(new Z8(0.16,0.12,4),new q0({color:1409085,roughness:0.48}));return Z.rotation.y=Math.PI/4,Z.position.y=0.23,Z.castShadow=!0,Q.add(Z),Q.add(new N0(new J6(0.04,0.08,0.04),new q0({color:12143148})).translateX(0.05).translateY(0.26).translateZ(-0.03)),Q.add(new N0(new J6(0.05,0.08,0.02),new q0({color:7877903})).translateX(-0.035).translateY(0.045).translateZ(0.09)),Q.add(new N0(new J6(0.05,0.05,0.02),new q0({color:16707722,emissive:16096779,emissiveIntensity:0.9})).translateX(0.045).translateY(0.1).translateZ(0.09)),Q}createHotelMesh(){let Q=new X6,$=new N0(new e6(0.46,0.44,0.26,2,0.02),new q0({color:12131356,roughness:0.38}));$.position.y=0.22,$.castShadow=!0,Q.add($);let Z=new q0({color:16436245,metalness:0.88,roughness:0.18}),J=new q0({color:16707722,emissive:16096779,emissiveIntensity:1});Q.add(new N0(new e6(0.5,0.06,0.3,2,0.015),Z).translateY(0.46)),Q.add(new N0(new e6(0.18,0.05,0.1,2,0.01),Z).translateY(0.12).translateZ(0.15));for(let K=0;K<2;K++)for(let X=-1;X<=1;X++)Q.add(new N0(new J6(0.08,0.07,0.02),J).translateX(X*0.13).translateY(0.24+K*0.12).translateZ(0.135));return Q}triggerDropAnim(Q,$){Q.position.y=$+1.8,this.dropAnims.push({obj:Q,startY:$+1.8,endY:$,elapsed:0,duration:0.42})}spawnBurst(Q,$=16436245,Z=20){let J=this.quality==="eco"?Math.max(5,Math.ceil(Z*0.45)):Math.ceil(Z*0.75),K=this.sharedFxGeos.particle,X=this.getFxParticleMat($);for(let Y=0;Y<J;Y++){let W=new N0(K,X);W.position.copy(Q),this.scene.add(W);let U=Math.random()*Math.PI*2,q=1.4+Math.random()*2.8;this.particles.push({mesh:W,vel:new T(Math.cos(U)*q,2.5+Math.random()*3.5,Math.sin(U)*q),life:0,maxLife:0.9+Math.random()*0.5})}}celebrateVictory(){let Q=[16436245,15680580,2278750,3718648,12616956];for(let $=0;$<6;$++)this.scheduleFxTimeout(()=>{this.spawnBurst(new T((Math.random()-0.5)*6,1.8,(Math.random()-0.5)*6),Q[$%Q.length],20)},$*240)}initInteraction(){let Q=new SJ,$=new e,Z=0,J=0;this.renderer.domElement.addEventListener("pointerdown",(K)=>{Z=K.clientX,J=K.clientY}),this.renderer.domElement.addEventListener("pointerup",(K)=>{if(Math.hypot(K.clientX-Z,K.clientY-J)>7)return;let X=this.renderer.domElement.getBoundingClientRect();$.x=(K.clientX-X.left)/X.width*2-1,$.y=-((K.clientY-X.top)/X.height)*2+1,Q.setFromCamera($,this.camera);let Y=Q.intersectObjects(this.tileMeshes,!1);if(Y.length>0&&this.onTileClick)this.onTileClick(Y[0].object.userData.tileId)})}isBusyAnimating(){return!!(this.userInteracting||this.diceAnim||this.cardAnim||this.jailAnim||this.clubPartyAnim||this.hopAnims.length>0||this.dropAnims.length>0||this.particles.length>0||this.flyingBills.length>0||this.flyingCoins.length>0||this.shockwaves.length>0||this.tileBounces.length>0||this.tileFlips.length>0||this.bankruptAnims.length>0||this.camera.position.distanceToSquared(this.camGoalPos)>0.04)}animate(Q=0){if(requestAnimationFrame((U)=>this.animate(U)),this.isTabHidden)return;let $=this.isBusyAnimating(),Z=0;if(this.quality==="eco")Z=$?32:42;else if(this.quality==="normal")Z=$?0:35;if(Z>0&&this.lastRenderTime>0&&Q-this.lastRenderTime<Z)return;this.lastRenderTime=Q;let J=Math.min(this.clock.getDelta(),0.065),K=this.clock.elapsedTime;for(let U of this.animatedCallbacks)U(K,this.isNight);let X=this.bgLayerEls&&this.bgLayerEls[this.theme];if(X){let U=this.controls.getAzimuthalAngle(),q=this.controls.getPolarAngle();if(this.lastBgAz===null||Math.abs(U-this.lastBgAz)>0.0008||Math.abs(q-this.lastBgPol)>0.0008){this.lastBgAz=U,this.lastBgPol=q;let N=Math.sin(U)*2.6,F=(q-0.72)*3.8;X.style.transform=`translate3d(${N.toFixed(2)}%, ${F.toFixed(2)}%, 0)`}}if(this.ambientSparkles.visible)this.ambientSparkles.rotation.y=K*0.016;let Y=this.theme==="galaxy"||this.theme==="night";if(this.shootingStars.forEach((U)=>{if(!Y){U.mat.opacity=0;return}if(U.timer-=J,U.timer<=0){let q=(Math.random()-0.5)*1.8;U.start.set(Math.sin(q)*26,6+Math.random()*14,-22-Math.random()*16),U.dir.set(14+Math.random()*8,-4-Math.random()*4,(Math.random()-0.5)*4),U.mesh.position.copy(U.start),U.mesh.lookAt(U.start.clone().add(U.dir)),U.mesh.rotateY(Math.PI/2),U.timer=4.5+Math.random()*5.5,U.age=0}if(U.age!==void 0&&U.age<U.duration){U.age+=J;let q=U.age/U.duration;U.mesh.position.copy(U.start).addScaledVector(U.dir,q),U.mat.opacity=Math.sin(q*Math.PI)*0.92}else U.mat.opacity=0}),Object.values(this.tokenMeshes).forEach((U)=>{if(U.children.forEach((N)=>{if(N.userData.spin)N.rotation.y=K*2.2}),!U.visible||this.isPlayerHopping(U.userData.playerId))return;let q=U.userData.basePos;if(U.userData.inJail&&q){let N=K*3.4+(U.userData.playerId||0)*1.7;U.position.x=q.x+Math.sin(N)*0.06,U.position.z=q.z+Math.cos(N*0.7)*0.04,U.position.y=x0+Math.max(0,Math.sin(N*2.2))*0.075,U.rotation.z=Math.sin(N*2.2)*0.14,U.rotation.y=Math.sin(N*0.8)*0.55}else if(U.userData.playerId===this.activePlayerId&&q)U.position.y=x0+(Math.sin(K*3.8)*0.5+0.5)*0.07,U.rotation.z=Math.sin(K*2.1)*0.045;else if(q)U.position.y=x0,U.rotation.z*=0.85}),this.activeHalo.visible){let U=1+Math.sin(K*5)*0.12;if(this.activeHalo.scale.set(U,U,1),this.activePlayerId!==null&&this.tokenMeshes[this.activePlayerId]){let q=this.tokenMeshes[this.activePlayerId].position;this.activeHalo.position.set(q.x,x0+0.028,q.z)}}if(this.jailAnim&&this.jailCage){let U=this.jailAnim;U.elapsed+=J;let q=Math.min(1,U.elapsed/U.duration);if(U.mode==="slam"){let N=q<0.72?Math.pow(q/0.72,2.2):1-Math.sin((q-0.72)/0.28*Math.PI)*0.08;if(this.jailCage.position.set(this.jailBasePos.x,N9.lerp(x0+4.4,x0,N),this.jailBasePos.z),q>=0.72&&!U.impacted)U.impacted=!0,this.spawnShockwave(this.jailBasePos,16347926,2.8),this.spawnBurst(new T(this.jailBasePos.x,x0+0.2,this.jailBasePos.z),16347926,14);if(q>=1)this.jailCage.position.copy(this.jailBasePos),this.jailAnim=null}else if(U.mode==="shake"){let N=1-q;if(this.jailCage.position.x=this.jailBasePos.x+Math.sin(q*Math.PI*12)*0.09*N,this.jailCage.rotation.z=Math.sin(q*Math.PI*12)*0.08*N,q>=1)this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}else if(U.mode==="lift"){let N=q*q;if(this.jailCage.position.y=x0+N*5.2,this.jailCage.rotation.y=N*1.4,q>=1)this.jailCage.visible=!1,this.jailCage.position.copy(this.jailBasePos),this.jailCage.rotation.set(0,0,0),this.jailAnim=null}}if(this.jailSirenTimer>0&&this.jailSirenGroup){this.jailSirenTimer=Math.max(0,this.jailSirenTimer-J),this.jailSirenGroup.rotation.y=K*9;let U=Math.sin(K*22)>0;if(this.jailDomeMatR)this.jailDomeMatR.emissiveIntensity=U?4.2:0.4;if(this.jailDomeMatB)this.jailDomeMatB.emissiveIntensity=U?0.4:4.2;if(this.jailSirenTimer<=0)this.jailSirenGroup.visible=!1}if(this.clubPartyAnim&&this.clubSpotlightGroup){this.clubPartyAnim.elapsed+=J;let U=Math.min(1,this.clubPartyAnim.elapsed/this.clubPartyAnim.duration),q=U<0.15?U/0.15:U>0.8?(1-U)/0.2:1;if(this.clubBeamMat1.opacity=q*0.34,this.clubBeamMat2.opacity=q*0.34,this.clubBeam1.rotation.z=Math.sin(K*5.2)*0.42,this.clubBeam1.rotation.x=Math.cos(K*3.8)*0.28,this.clubBeam2.rotation.z=-Math.sin(K*5.2+0.8)*0.42,this.clubBeam2.rotation.x=-Math.cos(K*3.8+0.8)*0.28,U>=1)this.clubSpotlightGroup.visible=!1,this.clubPartyAnim=null}if(this.cardAnim){let U=this.cardAnim;U.elapsed+=J;let q=Math.min(1,U.elapsed/U.duration),N=1-Math.pow(1-q,3);U.mesh.position.set(N9.lerp(U.start.x,0,N),x0+0.3+Math.sin(q*Math.PI*0.82)*3.8,N9.lerp(U.start.z,1.4,N)),U.mesh.rotation.y=N*Math.PI*3,U.mesh.rotation.x=N*Math.PI*0.45;let F=1+N*0.9;if(U.mesh.scale.set(F,F,F),q>=1){this.scene.remove(U.mesh),this.disposeObject3D(U.mesh);let H=U.onDone;if(this.cardAnim=null,H)H()}}for(let U=this.shockwaves.length-1;U>=0;U--){let q=this.shockwaves[U];q.elapsed+=J;let N=Math.min(1,q.elapsed/q.duration),H=0.7+(1-Math.pow(1-N,2.5))*q.maxScale;if(q.mesh.scale.set(H,H,1),q.mesh.material.opacity=(1-N)*0.85,N>=1){if(this.scene.remove(q.mesh),q.mesh.material&&!q.mesh.material.userData?.shared)q.mesh.material.dispose();this.shockwaves.splice(U,1)}}for(let U=this.tileBounces.length-1;U>=0;U--){let q=this.tileBounces[U];if(q.elapsed+=J,q.elapsed<0)continue;let N=Math.min(1,q.elapsed/q.duration);if(q.mesh.position.y=q.baseY+Math.sin(N*Math.PI)*0.24,N>=1)q.mesh.position.y=q.baseY,this.tileBounces.splice(U,1)}for(let U=this.tileFlips.length-1;U>=0;U--){let q=this.tileFlips[U];q.elapsed+=J;let N=Math.min(1,q.elapsed/q.duration);if(q.mesh.position.y=q.baseY+Math.sin(N*Math.PI)*0.42,q.mesh.rotation.x=q.baseRotX+Math.sin(N*Math.PI)*0.55,N>=1)q.mesh.position.y=q.baseY,q.mesh.rotation.x=q.baseRotX,this.tileFlips.splice(U,1)}for(let U=this.bankruptAnims.length-1;U>=0;U--){let q=this.bankruptAnims[U];q.elapsed+=J;let N=Math.min(1,q.elapsed/q.duration);q.mesh.position.y=q.startY+Math.sin(N*Math.PI*0.6)*0.9-N*0.25,q.mesh.rotation.y+=J*16;let F=Math.max(0.01,1-N*N);if(q.mesh.scale.set(F,F,F),N>=1)q.mesh.visible=!1,q.mesh.scale.set(1,1,1),this.bankruptAnims.splice(U,1)}for(let U=this.flyingBills.length-1;U>=0;U--){let q=this.flyingBills[U];if(q.elapsed+=J,q.elapsed<0)continue;q.mesh.visible=!0;let N=Math.min(1,q.elapsed/q.duration),F=N<0.5?2*N*N:1-Math.pow(-2*N+2,2)/2;if(q.mesh.position.lerpVectors(q.start,q.end,F),q.mesh.position.y+=Math.sin(N*Math.PI)*q.peak,q.mesh.rotation.x+=q.spinX*J,q.mesh.rotation.y+=q.spinY*J,q.mesh.rotation.z+=q.spinZ*J,N>=1){if(this.scene.remove(q.mesh),q.mesh.material&&!q.mesh.material.userData?.shared)q.mesh.material.dispose();this.flyingBills.splice(U,1)}}for(let U=this.flyingCoins.length-1;U>=0;U--){let q=this.flyingCoins[U];if(q.life+=J,q.vel.y-=10.5*J,q.mesh.position.addScaledVector(q.vel,J),q.mesh.rotation.x+=12*J,q.mesh.rotation.z+=7*J,q.mesh.position.y<x0+0.04)q.mesh.position.y=x0+0.04,q.vel.y*=-0.45,q.vel.x*=0.72,q.vel.z*=0.72;if(q.life>=q.maxLife){if(this.scene.remove(q.mesh),q.mesh.material&&!q.mesh.material.userData?.shared)q.mesh.material.dispose();this.flyingCoins.splice(U,1)}}if(this.diceAnim){let U=this.diceAnim;U.elapsed+=J;let q=Math.min(1,U.elapsed/U.duration),N=1-Math.pow(1-q,2.6),F=q<0.52?Math.sin(q/0.52*Math.PI)*2.15:q<0.8?Math.sin((q-0.52)/0.28*Math.PI)*0.68:Math.sin((q-0.8)/0.2*Math.PI)*0.16;if([0,1].forEach((H)=>{let G=this.diceMeshes[H];G.position.lerpVectors(U.starts[H],U.targets[H].pos,N),G.position.y=U.targets[H].pos.y+F;let V=this.getEulerForDieFace(U.targets[H].num,U.targets[H].yaw);if(q<0.74){let k=(1-q)*9.5;G.rotation.set(U.startRots[H].x+k,U.startRots[H].y+k*1.2,U.startRots[H].z+k*0.75,"YXZ")}else{let k=(q-0.74)/0.26;G.rotation.x=N9.lerp(G.rotation.x,V.x,k),G.rotation.y=N9.lerp(G.rotation.y,V.y,k),G.rotation.z=N9.lerp(G.rotation.z,V.z,k)}}),q>=1){[0,1].forEach((G)=>{this.diceMeshes[G].position.copy(U.targets[G].pos),this.diceMeshes[G].rotation.copy(this.getEulerForDieFace(U.targets[G].num,U.targets[G].yaw))});let H=U.onComplete;if(this.diceAnim=null,H)H()}}for(let U=this.hopAnims.length-1;U>=0;U--){let q=this.hopAnims[U];q.elapsed+=J;let N=Math.min(1,q.elapsed/q.duration),F=N<0.5?2*N*N:1-Math.pow(-2*N+2,2)/2;if(q.mesh.position.lerpVectors(q.start,q.end,F),q.mesh.position.y=x0+Math.sin(N*Math.PI)*q.peak,q.dirYaw!==void 0)q.mesh.rotation.y=q.dirYaw;q.mesh.rotation.x=Math.sin(N*Math.PI)*0.16;let H=1+Math.sin(N*Math.PI)*0.11;if(q.mesh.scale.set(1/Math.sqrt(H),H,1/Math.sqrt(H)),N>=1){if(q.mesh.position.copy(q.end),q.mesh.rotation.x=0,q.mesh.scale.set(1,1,1),this.spawnShockwave(q.end,16777215,1.05),this.hopAnims.splice(U,1),q.onDone)q.onDone()}}for(let U=this.dropAnims.length-1;U>=0;U--){let q=this.dropAnims[U];q.elapsed+=J;let N=Math.min(1,q.elapsed/q.duration),F=1-Math.abs(Math.cos(N*Math.PI*1.5))*(1-N);if(q.obj.position.y=N9.lerp(q.startY,q.endY,F),N>=1)q.obj.position.y=q.endY,this.dropAnims.splice(U,1)}for(let U=this.particles.length-1;U>=0;U--){let q=this.particles[U];if(q.life+=J,q.vel.y-=9.5*J,q.mesh.position.addScaledVector(q.vel,J),q.mesh.rotation.x+=5*J,q.mesh.rotation.y+=4*J,q.mesh.position.y<x0)q.mesh.position.y=x0,q.vel.y*=-0.35;if(q.life>=q.maxLife){if(this.scene.remove(q.mesh),q.mesh.material&&!q.mesh.material.userData?.shared)q.mesh.material.dispose();this.particles.splice(U,1)}}let W=performance.now()-this.lastUserDragTime;if(!this.userInteracting&&(W>4500||this.lastUserDragTime===0))this.camera.position.lerp(this.camGoalPos,0.045),this.controls.target.lerp(this.camGoalTarget,0.06);this.controls.update(),this.renderer.render(this.scene,this.camera)}}var z6={dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/></svg>',deeds:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="4" y="5" width="12" height="16" rx="2"/><path d="M8 5V3.5A1.5 1.5 0 0 1 9.5 2h9A1.5 1.5 0 0 1 20 3.5v13a1.5 1.5 0 0 1-1.5 1.5H16"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="14" x2="13" y2="14"/></svg>',trade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M7 10H20l-3.5-3.5"/><path d="M17 14H4l3.5 3.5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polyline points="20 6 9 17 4 12"/></svg>',arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',board:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',soundOn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',soundOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',house:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M12 3L2 11h3v9h14v-9h3L12 3z"/></svg>',hotel:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico-sm"><path d="M3 21V7l9-4 9 4v14H3zm5-9v2h2v-2H8zm6 0v2h2v-2h-2zm-6 4v2h2v-2H8zm6 0v2h2v-2h-2z"/></svg>',jail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="1.5"/><line x1="8" y1="4" x2="8" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="16" y1="4" x2="16" y2="20"/></svg>',bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><polygon points="12 2 2 7 22 7 12 2"/><line x1="5" y1="11" x2="5" y2="18"/><line x1="10" y1="11" x2="10" y2="18"/><line x1="14" y1="11" x2="14" y2="18"/><line x1="19" y1="11" x2="19" y2="18"/><line x1="2" y1="21" x2="22" y2="21"/></svg>',station:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><circle cx="12" cy="12" r="8"/><path d="M12 4a12 12 0 0 0 0 16"/><path d="M12 4a12 12 0 0 1 0 16"/><line x1="4" y1="12" x2="20" y2="12"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z"/></svg>',park:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M12 22v-7"/><path d="M12 3L6 11h4l-3 5h10l-3-5h4L12 3z"/></svg>',star:'<svg viewBox="0 0 24 24" fill="currentColor" class="mp-ico"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',question:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="18.5" r="0.8" fill="currentColor"/></svg>',chest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12h18"/><path d="M7 8V6a5 5 0 0 1 10 0v2"/><rect x="10.5" y="10.5" width="3" height="3.5" rx="0.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>',ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z"/><line x1="9" y1="5" x2="9" y2="19" stroke-dasharray="2 2"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/></svg>',backdrop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="M21 15l-5-4.5L7 20"/></svg>',chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mp-ico-sm"><polyline points="6 9 12 15 18 9"/></svg>',warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M10.3 3.6L1.8 18.4A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.6L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13.5"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="mp-ico"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>',monopolyM:'<svg viewBox="0 0 26 20" fill="none" class="mp-m-ico"><path d="M4.5 17.5V3.5L13 13.5L21.5 3.5V17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="2" y1="9.2" x2="24" y2="9.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="2" y1="13" x2="24" y2="13" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',dualDice:'<svg viewBox="0 0 46 24" fill="none" class="mp-dual-dice"><g transform="translate(2,2)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="5.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="6.5" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/><circle cx="5.5" cy="14.5" r="1.4" fill="#334155"/><circle cx="13.5" cy="14.5" r="1.4" fill="#334155"/></g><g transform="translate(23,1) rotate(10 10 10)"><rect x="1" y="2" width="17" height="17" rx="3.2" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="6" cy="7" r="1.4" fill="#334155"/><circle cx="13" cy="14" r="1.4" fill="#334155"/><circle cx="9.5" cy="10.5" r="1.4" fill="#334155"/></g></svg>',miniJailCard:'<svg viewBox="0 0 18 12" fill="none" class="mp-jail-slot-svg"><rect x="1" y="1" width="16" height="10" rx="1.8" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.16"/><line x1="4.5" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><polyline points="9 3.6 11.6 6 9 8.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'},jq={tophat:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.2 4.5h9.6l-.9 9.7H8.1L7.2 4.5zm.5 11h8.6v1.6H7.7v-1.6zm-4.7 2.2c0-.9.9-1.5 2.4-1.5h13.2c1.5 0 2.4.6 2.4 1.5s-.9 1.6-2.4 1.6H5.4c-1.5 0-2.4-.7-2.4-1.6z"/></svg>',dog:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 4.2l1.6 3.1 2.9 1.1c.6.2.8.9.5 1.5l-.8 1.5c-.3.5-.9.8-1.5.6l-1.9-.5v6.8h-2.5v-3.2H9.2v3.2H6.7v-6.1l-2.4-2.1 1.4-1.5 2.1 1.3h6.4l1.1-2.5-.8-2.6 2-.6z"/></svg>',car:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.2 14.2l1.8-3.8c.5-1 1.5-1.6 2.6-1.6h6.8c1.4 0 2.7.7 3.4 1.9l1.3 2.1 1.4.5c.6.2 1 .8 1 1.4V16c0 .6-.4 1-1 1h-1.6a2.3 2.3 0 0 1-4.6 0H9.7a2.3 2.3 0 0 1-4.6 0H3.8c-.6 0-1-.4-1-1v-1.1c0-.3.1-.5.4-.7zm4.3-3.6l-.8 2.2h6.8l-1-2.2H7.5z"/></svg>',ship:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 5h2.2v3h1.6V6.2h2V8h2.2v2.7h1.8l1.6 3.1-2.6 4.7H4.9L2.2 14l2.1-3.3h2.4V8h3.8V5zm-6 14.8c2 .7 4 .7 6 0 2 .7 4 .7 6 0 1.4.5 2.8.6 4.2.2v1.6c-1.5.4-3 .3-4.2-.2-2 .7-4 .7-6 0-2 .7-4 .7-6 0-1.1.4-2.3.5-3.5.3v-1.6c1.2.2 2.4.1 3.5-.3z"/></svg>',boot:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4h6.8v7.6l4.6 2.2c1.2.6 2 1.8 2 3.1V18H5.5V4h1zm-1.5 15h15.5v1.8H5V19z"/></svg>',thimble:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.6 5.2C8.4 4 10 3.3 12 3.3s3.6.7 4.4 1.9l2.1 11.9h-13L7.6 5.2zM4 18.2c0-.7.6-1.2 1.4-1.2h13.2c.8 0 1.4.5 1.4 1.2s-.6 1.3-1.4 1.3H5.4c-.8 0-1.4-.6-1.4-1.3z" fill-opacity="0.92"/><circle cx="10" cy="8.5" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="14" cy="8.5" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="12" cy="11.5" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="9.2" cy="14" r="0.9" fill="#0f172a" fill-opacity="0.55"/><circle cx="14.8" cy="14" r="0.9" fill="#0f172a" fill-opacity="0.55"/></svg>',cat:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 4l2.2 2.4c.9-.3 1.9-.3 2.8 0L14.7 4l.8 3.6c1 1 1.5 2.4 1.3 4l.8 4.4c.8-.2 1.6-.9 1.6-2 0-.6-.2-1.1-.6-1.5l1.3-1.1c.7.7 1.1 1.7 1.1 2.7 0 2.3-1.8 4.1-4.2 4.1h-.4l-.2 1.8H6.8l-.6-5.2c-.3-2.5.4-4.7 1.7-6.3L7.5 4z"/></svg>',penguin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2c2.5 0 4.3 1.8 4.5 4.2l2.1.9-2.1 1.1c1 1.7 1.6 3.8 1.5 6.2-.1 1.5-.9 2.8-2 3.5l1.3 1.1h-3.8l-.5-1.1h-2l-.5 1.1H6.7L8 19.1c-1.1-.7-1.9-2-2-3.5-.1-2.4.5-4.5 1.5-6.2-.1-3.5 1.8-6.2 4.5-6.2zm0 7.1c-1.6 0-2.7 2.1-2.7 4.4 0 1.8 1.1 3.1 2.7 3.1s2.7-1.3 2.7-3.1c0-2.3-1.1-4.4-2.7-4.4z"/></svg>',duck:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.3 4.8a3.2 3.2 0 0 1 3.2 3.1l2.8.8-2.6 1.5c-.2.9-.7 1.7-1.5 2.2 1.5.9 2.4 2.2 2.4 3.7 0 2.5-2.6 4.1-6.5 4.1-4.2 0-7.5-1.9-8.1-5.2l-.8-2.5 3.1 1.3c.7-1.2 2-2 3.7-2.2-.3-.6-.4-1.3-.4-2 0-2.7 2-4.8 4.7-4.8z"/></svg>',dino:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.2 4h6.1c.9 0 1.7.7 1.7 1.6v2.1c0 .9-.7 1.6-1.6 1.6H16v1.3l2.2.8-.6 1.4-2.1-.6c-.1 1.7-.7 3.2-1.8 4.3v3.5h-2.5v-2.6H9.4V20H6.9v-3.8c-1.7-.4-3.1-1.4-4.1-2.9l1.4-1.1c.8.8 1.9 1.2 3 1.1 1.3-.1 2.3-1 3-2.5L11.5 7c.3-1.7 1-3 1.7-3z"/></svg>',olive:'<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="13.2" rx="6.2" ry="7.6" transform="rotate(-18 12 13.2)"/><circle cx="14.2" cy="7.3" r="2.2" fill="#dc2626"/><path d="M12 4.5c2-2 5-2 6.5-.5-1.5 1.8-4 2.2-6.5.5z" fill="#bbf7d0"/></svg>',disco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.22"/><line x1="4.5" y1="12" x2="19.5" y2="12"/><line x1="5.8" y1="8.2" x2="18.2" y2="8.2"/><line x1="5.8" y1="15.8" x2="18.2" y2="15.8"/><ellipse cx="12" cy="12" rx="3.8" ry="8"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18l1.2-10-5.4 4.2L12 5l-4.8 7.2L1.8 8 3 18zm1 2.5h16v-1.5H4v1.5z"/></svg>',guitar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.8 3.2l2 2-1.8 1.8-1-1-3.9 3.9c.9 1.6.7 3.7-.7 5.1-1.3 1.3-3.1 1.6-4.6 1l-1.5 1.5c.8 1.6.5 3.6-.9 5-1.7 1.7-4.5 1.7-6.2 0s-1.7-4.5 0-6.2c1.4-1.4 3.4-1.7 5-.9l1.5-1.5c-.6-1.5-.3-3.3 1-4.6 1.4-1.4 3.5-1.6 5.1-.7l3.9-3.9-1-1 1.8-1.8z"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 5a3 3 0 0 1 6 0v1h1.5A3.5 3.5 0 0 1 20 9.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9.5A3.5 3.5 0 0 1 7.5 6H9V5zm2 1h2V5a1 1 0 1 0-2 0v1zm-3.5 7v4h9v-4h-9z"/></svg>'};function c8(Q){return jq[Q]||jq.tophat}function $1(Q){return`<svg viewBox="0 0 24 24" class="mp-die-svg"><rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>${({1:[[12,12]],2:[[7,7],[17,17]],3:[[7,7],[12,12],[17,17]],4:[[7,7],[17,7],[7,17],[17,17]],5:[[7,7],[17,7],[12,12],[7,17],[17,17]],6:[[7,6.5],[17,6.5],[7,12],[17,12],[7,17.5],[17,17.5]]}[Q]||[[12,12]]).map(([J,K])=>`<circle cx="${J}" cy="${K}" r="2.1" fill="${Q===1?"#dc2626":"#17202e"}"/>`).join("")}</svg>`}class wq{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(Q){this.flush(),this._parts.push(Q)}append(Q){this._pieces.push(Q)}flush(){if(this._pieces.length>0){let Q=new Uint8Array(this._pieces);this._parts.push(Q),this._pieces=[]}}toArrayBuffer(){let Q=[];for(let $ of this._parts)Q.push($);return q3(Q).buffer}}function q3(Q){let $=0;for(let K of Q)$+=K.byteLength;let Z=new Uint8Array($),J=0;for(let K of Q){let X=new Uint8Array(K.buffer,K.byteOffset,K.byteLength);Z.set(X,J),J+=K.byteLength}return Z}function Z1(Q){return new vq(Q).unpack()}function J1(Q){let $=new yq,Z=$.pack(Q);if(Z instanceof Promise)return Z.then(()=>$.getBuffer());return $.getBuffer()}class vq{constructor(Q){this.index=0,this.dataBuffer=Q,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let Q=this.unpack_uint8();if(Q<128)return Q;else if((Q^224)<32)return(Q^224)-32;let $;if(($=Q^160)<=15)return this.unpack_raw($);else if(($=Q^176)<=15)return this.unpack_string($);else if(($=Q^144)<=15)return this.unpack_array($);else if(($=Q^128)<=15)return this.unpack_map($);switch(Q){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return $=this.unpack_uint16(),this.unpack_string($);case 217:return $=this.unpack_uint32(),this.unpack_string($);case 218:return $=this.unpack_uint16(),this.unpack_raw($);case 219:return $=this.unpack_uint32(),this.unpack_raw($);case 220:return $=this.unpack_uint16(),this.unpack_array($);case 221:return $=this.unpack_uint32(),this.unpack_array($);case 222:return $=this.unpack_uint16(),this.unpack_map($);case 223:return $=this.unpack_uint32(),this.unpack_map($)}}unpack_uint8(){let Q=this.dataView[this.index]&255;return this.index++,Q}unpack_uint16(){let Q=this.read(2),$=(Q[0]&255)*256+(Q[1]&255);return this.index+=2,$}unpack_uint32(){let Q=this.read(4),$=((Q[0]*256+Q[1])*256+Q[2])*256+Q[3];return this.index+=4,$}unpack_uint64(){let Q=this.read(8),$=((((((Q[0]*256+Q[1])*256+Q[2])*256+Q[3])*256+Q[4])*256+Q[5])*256+Q[6])*256+Q[7];return this.index+=8,$}unpack_int8(){let Q=this.unpack_uint8();return Q<128?Q:Q-256}unpack_int16(){let Q=this.unpack_uint16();return Q<32768?Q:Q-65536}unpack_int32(){let Q=this.unpack_uint32();return Q<2147483648?Q:Q-4294967296}unpack_int64(){let Q=this.unpack_uint64();return Q<9223372036854776000?Q:Q-18446744073709552000}unpack_raw(Q){if(this.length<this.index+Q)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${Q} ${this.length}`);let $=this.dataBuffer.slice(this.index,this.index+Q);return this.index+=Q,$}unpack_string(Q){let $=this.read(Q),Z=0,J="",K,X;while(Z<Q){if(K=$[Z],K<160)X=K,Z++;else if((K^192)<32)X=(K&31)<<6|$[Z+1]&63,Z+=2;else if((K^224)<16)X=(K&15)<<12|($[Z+1]&63)<<6|$[Z+2]&63,Z+=3;else X=(K&7)<<18|($[Z+1]&63)<<12|($[Z+2]&63)<<6|$[Z+3]&63,Z+=4;J+=String.fromCodePoint(X)}return this.index+=Q,J}unpack_array(Q){let $=new Array(Q);for(let Z=0;Z<Q;Z++)$[Z]=this.unpack();return $}unpack_map(Q){let $={};for(let Z=0;Z<Q;Z++){let J=this.unpack();$[J]=this.unpack()}return $}unpack_float(){let Q=this.unpack_uint32(),$=Q>>31,Z=(Q>>23&255)-127,J=Q&8388607|8388608;return($===0?1:-1)*J*2**(Z-23)}unpack_double(){let Q=this.unpack_uint32(),$=this.unpack_uint32(),Z=Q>>31,J=(Q>>20&2047)-1023,X=(Q&1048575|1048576)*2**(J-20)+$*2**(J-52);return(Z===0?1:-1)*X}read(Q){let $=this.index;if($+Q<=this.length)return this.dataView.subarray($,$+Q);else throw new Error("BinaryPackFailure: read index out of range")}}class yq{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(Q){if(typeof Q==="string")this.pack_string(Q);else if(typeof Q==="number")if(Math.floor(Q)===Q)this.pack_integer(Q);else this.pack_double(Q);else if(typeof Q==="boolean"){if(Q===!0)this._bufferBuilder.append(195);else if(Q===!1)this._bufferBuilder.append(194)}else if(Q===void 0)this._bufferBuilder.append(192);else if(typeof Q==="object")if(Q===null)this._bufferBuilder.append(192);else{let $=Q.constructor;if(Q instanceof Array){let Z=this.pack_array(Q);if(Z instanceof Promise)return Z.then(()=>this._bufferBuilder.flush())}else if(Q instanceof ArrayBuffer)this.pack_bin(new Uint8Array(Q));else if("BYTES_PER_ELEMENT"in Q){let Z=Q;this.pack_bin(new Uint8Array(Z.buffer,Z.byteOffset,Z.byteLength))}else if(Q instanceof Date)this.pack_string(Q.toString());else if(Q instanceof Blob)return Q.arrayBuffer().then((Z)=>{this.pack_bin(new Uint8Array(Z)),this._bufferBuilder.flush()});else if($==Object||$.toString().startsWith("class")){let Z=this.pack_object(Q);if(Z instanceof Promise)return Z.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${$.toString()}" not yet supported`)}else throw new Error(`Type "${typeof Q}" not yet supported`);this._bufferBuilder.flush()}pack_bin(Q){let $=Q.length;if($<=15)this.pack_uint8(160+$);else if($<=65535)this._bufferBuilder.append(218),this.pack_uint16($);else if($<=4294967295)this._bufferBuilder.append(219),this.pack_uint32($);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(Q)}pack_string(Q){let $=this._textEncoder.encode(Q),Z=$.length;if(Z<=15)this.pack_uint8(176+Z);else if(Z<=65535)this._bufferBuilder.append(216),this.pack_uint16(Z);else if(Z<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(Z);else throw new Error("Invalid length");this._bufferBuilder.append_buffer($)}pack_array(Q){let $=Q.length;if($<=15)this.pack_uint8(144+$);else if($<=65535)this._bufferBuilder.append(220),this.pack_uint16($);else if($<=4294967295)this._bufferBuilder.append(221),this.pack_uint32($);else throw new Error("Invalid length");let Z=(J)=>{if(J<$){let K=this.pack(Q[J]);if(K instanceof Promise)return K.then(()=>Z(J+1));return Z(J+1)}};return Z(0)}pack_integer(Q){if(Q>=-32&&Q<=127)this._bufferBuilder.append(Q&255);else if(Q>=0&&Q<=255)this._bufferBuilder.append(204),this.pack_uint8(Q);else if(Q>=-128&&Q<=127)this._bufferBuilder.append(208),this.pack_int8(Q);else if(Q>=0&&Q<=65535)this._bufferBuilder.append(205),this.pack_uint16(Q);else if(Q>=-32768&&Q<=32767)this._bufferBuilder.append(209),this.pack_int16(Q);else if(Q>=0&&Q<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(Q);else if(Q>=-2147483648&&Q<=2147483647)this._bufferBuilder.append(210),this.pack_int32(Q);else if(Q>=-9223372036854776000&&Q<=9223372036854776000)this._bufferBuilder.append(211),this.pack_int64(Q);else if(Q>=0&&Q<=18446744073709552000)this._bufferBuilder.append(207),this.pack_uint64(Q);else throw new Error("Invalid integer")}pack_double(Q){let $=0;if(Q<0)$=1,Q=-Q;let Z=Math.floor(Math.log(Q)/Math.LN2),J=Q/2**Z-1,K=Math.floor(J*4503599627370496),X=4294967296,Y=$<<31|Z+1023<<20|K/X&1048575,W=K%X;this._bufferBuilder.append(203),this.pack_int32(Y),this.pack_int32(W)}pack_object(Q){let $=Object.keys(Q),Z=$.length;if(Z<=15)this.pack_uint8(128+Z);else if(Z<=65535)this._bufferBuilder.append(222),this.pack_uint16(Z);else if(Z<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(Z);else throw new Error("Invalid length");let J=(K)=>{if(K<$.length){let X=$[K];if(Q.hasOwnProperty(X)){this.pack(X);let Y=this.pack(Q[X]);if(Y instanceof Promise)return Y.then(()=>J(K+1))}return J(K+1)}};return J(0)}pack_uint8(Q){this._bufferBuilder.append(Q)}pack_uint16(Q){this._bufferBuilder.append(Q>>8),this._bufferBuilder.append(Q&255)}pack_uint32(Q){let $=Q&4294967295;this._bufferBuilder.append(($&4278190080)>>>24),this._bufferBuilder.append(($&16711680)>>>16),this._bufferBuilder.append(($&65280)>>>8),this._bufferBuilder.append($&255)}pack_uint64(Q){let $=Q/4294967296,Z=Q%4294967296;this._bufferBuilder.append(($&4278190080)>>>24),this._bufferBuilder.append(($&16711680)>>>16),this._bufferBuilder.append(($&65280)>>>8),this._bufferBuilder.append($&255),this._bufferBuilder.append((Z&4278190080)>>>24),this._bufferBuilder.append((Z&16711680)>>>16),this._bufferBuilder.append((Z&65280)>>>8),this._bufferBuilder.append(Z&255)}pack_int8(Q){this._bufferBuilder.append(Q&255)}pack_int16(Q){this._bufferBuilder.append((Q&65280)>>8),this._bufferBuilder.append(Q&255)}pack_int32(Q){this._bufferBuilder.append(Q>>>24&255),this._bufferBuilder.append((Q&16711680)>>>16),this._bufferBuilder.append((Q&65280)>>>8),this._bufferBuilder.append(Q&255)}pack_int64(Q){let $=Math.floor(Q/4294967296),Z=Q%4294967296;this._bufferBuilder.append(($&4278190080)>>>24),this._bufferBuilder.append(($&16711680)>>>16),this._bufferBuilder.append(($&65280)>>>8),this._bufferBuilder.append($&255),this._bufferBuilder.append((Z&4278190080)>>>24),this._bufferBuilder.append((Z&16711680)>>>16),this._bufferBuilder.append((Z&65280)>>>8),this._bufferBuilder.append(Z&255)}constructor(){this._bufferBuilder=new wq,this._textEncoder=new TextEncoder}}var hq=!0,xq=!0;function iQ(Q,$,Z){let J=Q.match($);return J&&J.length>=Z&&parseFloat(J[Z],10)}function c9(Q,$,Z){if(!Q.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){KZ("Unable to polyfill events");return}let K=Q.RTCPeerConnection.prototype,X=K.addEventListener;K.addEventListener=function(W,U){if(W!==$)return X.apply(this,arguments);let q=(N)=>{let F=Z(N);if(F)if(U.handleEvent)U.handleEvent(F);else U(F)};if(this._eventMap=this._eventMap||{},!this._eventMap[$])this._eventMap[$]=new Map;return this._eventMap[$].set(U,q),X.apply(this,[W,q])};let Y=K.removeEventListener;K.removeEventListener=function(W,U){if(W!==$||!this._eventMap||!this._eventMap[$])return Y.apply(this,arguments);if(!this._eventMap[$].has(U))return Y.apply(this,arguments);let q=this._eventMap[$].get(U);if(this._eventMap[$].delete(U),this._eventMap[$].size===0)delete this._eventMap[$];if(Object.keys(this._eventMap).length===0)delete this._eventMap;return Y.apply(this,[W,q])},Object.defineProperty(K,"on"+$,{get(){return this["_on"+$]},set(W){if(this["_on"+$])this.removeEventListener($,this["_on"+$]),delete this["_on"+$];if(W)this.addEventListener($,this["_on"+$]=W)},enumerable:!0,configurable:!0})}function bq(Q){if(typeof Q!=="boolean")return new Error("Argument type: "+typeof Q+". Please use a boolean.");return hq=Q,Q?"adapter.js logging disabled":"adapter.js logging enabled"}function gq(Q){if(typeof Q!=="boolean")return new Error("Argument type: "+typeof Q+". Please use a boolean.");return xq=!Q,"adapter.js deprecation warnings "+(Q?"disabled":"enabled")}function KZ(){if(typeof window==="object"){if(hq)return;if(typeof console!=="undefined"&&typeof console.log==="function")console.log.apply(console,arguments)}}function oQ(Q,$){if(!xq)return;console.warn(Q+" is deprecated, please use "+$+" instead.")}function pq(Q){let $={browser:null,version:null};if(typeof Q==="undefined"||!Q.navigator||!Q.navigator.userAgent)return $.browser="Not a browser.",$;let{navigator:Z}=Q;if(Z.userAgentData&&Z.userAgentData.brands){let J=Z.userAgentData.brands.find((K)=>{return K.brand==="Chromium"});if(J){let K=parseInt(J.version,10);if(K>=90)return{browser:"chrome",version:K}}}if(Z.mozGetUserMedia)$.browser="firefox",$.version=parseInt(iQ(Z.userAgent,/Firefox\/(\d+)\./,1));else if(Z.webkitGetUserMedia||Q.isSecureContext===!1&&Q.webkitRTCPeerConnection)$.browser="chrome",$.version=parseInt(iQ(Z.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(Q.RTCPeerConnection&&Z.userAgent.match(/AppleWebKit\/(\d+)\./))$.browser="safari",$.version=parseInt(iQ(Z.userAgent,/AppleWebKit\/(\d+)\./,1)),$.supportsUnifiedPlan=Q.RTCRtpTransceiver&&"currentDirection"in Q.RTCRtpTransceiver.prototype,$._safariVersion=iQ(Z.userAgent,/Version\/(\d+(\.?\d+))/,1);else return $.browser="Not a supported browser.",$;return $}function fq(Q){return Object.prototype.toString.call(Q)==="[object Object]"}function X1(Q){if(!fq(Q))return Q;return Object.keys(Q).reduce(function($,Z){let J=fq(Q[Z]),K=J?X1(Q[Z]):Q[Z],X=J&&!Object.keys(K).length;if(K===void 0||X)return $;return Object.assign($,{[Z]:K})},{})}function K1(Q,$,Z){if(!$||Z.has($.id))return;Z.set($.id,$),Object.keys($).forEach((J)=>{if(J.endsWith("Id"))K1(Q,Q.get($[J]),Z);else if(J.endsWith("Ids"))$[J].forEach((K)=>{K1(Q,Q.get(K),Z)})})}function Y1(Q,$,Z){let J=Z?"outbound-rtp":"inbound-rtp",K=new Map;if($===null)return K;let X=[];return Q.forEach((Y)=>{if(Y.type==="track"&&Y.trackIdentifier===$.id)X.push(Y)}),X.forEach((Y)=>{Q.forEach((W)=>{if(W.type===J&&W.trackId===Y.id)K1(Q,W,K)})}),K}var sJ={};BZ(sJ,{shimSenderReceiverGetStats:()=>N1,shimPeerConnection:()=>cJ,shimOnTrack:()=>U1,shimMediaStream:()=>W1,shimGetUserMedia:()=>dJ,shimGetSendersWithDtmf:()=>q1,shimAddTrackRemoveTrackWithNative:()=>uq,shimAddTrackRemoveTrack:()=>F1,fixNegotiationNeeded:()=>H1});var mq=KZ;function dJ(Q,$){if($.version>=64)return;let Z=Q&&Q.navigator;if(!Z.mediaDevices)return;let J=function(W){if(typeof W!=="object"||W.mandatory||W.optional)return W;let U={};if(Object.keys(W).forEach((q)=>{if(q==="require"||q==="advanced"||q==="mediaSource")return;let N=typeof W[q]==="object"?W[q]:{ideal:W[q]};if(N.exact!==void 0&&typeof N.exact==="number")N.min=N.max=N.exact;let F=function(H,G){if(H)return H+G.charAt(0).toUpperCase()+G.slice(1);return G==="deviceId"?"sourceId":G};if(N.ideal!==void 0){U.optional=U.optional||[];let H={};if(typeof N.ideal==="number")H[F("min",q)]=N.ideal,U.optional.push(H),H={},H[F("max",q)]=N.ideal,U.optional.push(H);else H[F("",q)]=N.ideal,U.optional.push(H)}if(N.exact!==void 0&&typeof N.exact!=="number")U.mandatory=U.mandatory||{},U.mandatory[F("",q)]=N.exact;else["min","max"].forEach((H)=>{if(N[H]!==void 0)U.mandatory=U.mandatory||{},U.mandatory[F(H,q)]=N[H]})}),W.advanced)U.optional=(U.optional||[]).concat(W.advanced);return U},K=function(W,U){if($.version>=61)return U(W);if(W=JSON.parse(JSON.stringify(W)),W&&typeof W.audio==="object"){let q=function(N,F,H){if(F in N&&!(H in N))N[H]=N[F],delete N[F]};W=JSON.parse(JSON.stringify(W)),q(W.audio,"autoGainControl","googAutoGainControl"),q(W.audio,"noiseSuppression","googNoiseSuppression"),W.audio=J(W.audio)}if(W&&typeof W.video==="object"){let q=W.video.facingMode;q=q&&(typeof q==="object"?q:{ideal:q});let N=$.version<66;if(q&&(q.exact==="user"||q.exact==="environment"||q.ideal==="user"||q.ideal==="environment")&&!(Z.mediaDevices.getSupportedConstraints&&Z.mediaDevices.getSupportedConstraints().facingMode&&!N)){delete W.video.facingMode;let F;if(q.exact==="environment"||q.ideal==="environment")F=["back","rear"];else if(q.exact==="user"||q.ideal==="user")F=["front"];if(F)return Z.mediaDevices.enumerateDevices().then((H)=>{H=H.filter((V)=>V.kind==="videoinput");let G=H.find((V)=>F.some((k)=>V.label.toLowerCase().includes(k)));if(!G&&H.length&&F.includes("back"))G=H[H.length-1];if(G)W.video.deviceId=q.exact?{exact:G.deviceId}:{ideal:G.deviceId};return W.video=J(W.video),mq("chrome: "+JSON.stringify(W)),U(W)})}W.video=J(W.video)}return mq("chrome: "+JSON.stringify(W)),U(W)},X=function(W){if($.version>=64)return W;return{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[W.name]||W.name,message:W.message,constraint:W.constraint||W.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},Y=function(W,U,q){K(W,(N)=>{Z.webkitGetUserMedia(N,U,(F)=>{if(q)q(X(F))})})};if(Z.getUserMedia=Y.bind(Z),Z.mediaDevices.getUserMedia){let W=Z.mediaDevices.getUserMedia.bind(Z.mediaDevices);Z.mediaDevices.getUserMedia=function(U){return K(U,(q)=>W(q).then((N)=>{if(q.audio&&!N.getAudioTracks().length||q.video&&!N.getVideoTracks().length)throw N.getTracks().forEach((F)=>{F.stop()}),new DOMException("","NotFoundError");return N},(N)=>Promise.reject(X(N))))}}}function W1(Q){Q.MediaStream=Q.MediaStream||Q.webkitMediaStream}function U1(Q,$){if($.version>102)return;if(typeof Q==="object"&&Q.RTCPeerConnection&&!("ontrack"in Q.RTCPeerConnection.prototype)){Object.defineProperty(Q.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(J){if(this._ontrack)this.removeEventListener("track",this._ontrack);this.addEventListener("track",this._ontrack=J)},enumerable:!0,configurable:!0});let Z=Q.RTCPeerConnection.prototype.setRemoteDescription;Q.RTCPeerConnection.prototype.setRemoteDescription=function J(){if(!this._ontrackpoly)this._ontrackpoly=(K)=>{K.stream.addEventListener("addtrack",(X)=>{let Y;if(Q.RTCPeerConnection.prototype.getReceivers)Y=this.getReceivers().find((U)=>U.track&&U.track.id===X.track.id);else Y={track:X.track};let W=new Event("track");W.track=X.track,W.receiver=Y,W.transceiver={receiver:Y},W.streams=[K.stream],this.dispatchEvent(W)}),K.stream.getTracks().forEach((X)=>{let Y;if(Q.RTCPeerConnection.prototype.getReceivers)Y=this.getReceivers().find((U)=>U.track&&U.track.id===X.id);else Y={track:X};let W=new Event("track");W.track=X,W.receiver=Y,W.transceiver={receiver:Y},W.streams=[K.stream],this.dispatchEvent(W)})},this.addEventListener("addstream",this._ontrackpoly);return Z.apply(this,arguments)}}else c9(Q,"track",(Z)=>{if(!Z.transceiver)Object.defineProperty(Z,"transceiver",{value:{receiver:Z.receiver}});return Z})}function q1(Q){if(typeof Q==="object"&&Q.RTCPeerConnection&&!("getSenders"in Q.RTCPeerConnection.prototype)&&"createDTMFSender"in Q.RTCPeerConnection.prototype){let $=function(K,X){return{track:X,get dtmf(){if(this._dtmf===void 0)if(X.kind==="audio")this._dtmf=K.createDTMFSender(X);else this._dtmf=null;return this._dtmf},_pc:K}};if(!Q.RTCPeerConnection.prototype.getSenders){Q.RTCPeerConnection.prototype.getSenders=function Y(){return this._senders=this._senders||[],this._senders.slice()};let K=Q.RTCPeerConnection.prototype.addTrack;Q.RTCPeerConnection.prototype.addTrack=function Y(W,U){let q=K.apply(this,arguments);if(!q)q=$(this,W),this._senders.push(q);return q};let X=Q.RTCPeerConnection.prototype.removeTrack;Q.RTCPeerConnection.prototype.removeTrack=function Y(W){X.apply(this,arguments);let U=this._senders.indexOf(W);if(U!==-1)this._senders.splice(U,1)}}let Z=Q.RTCPeerConnection.prototype.addStream;Q.RTCPeerConnection.prototype.addStream=function K(X){this._senders=this._senders||[],Z.apply(this,[X]),X.getTracks().forEach((Y)=>{this._senders.push($(this,Y))})};let J=Q.RTCPeerConnection.prototype.removeStream;Q.RTCPeerConnection.prototype.removeStream=function K(X){this._senders=this._senders||[],J.apply(this,[X]),X.getTracks().forEach((Y)=>{let W=this._senders.find((U)=>U.track===Y);if(W)this._senders.splice(this._senders.indexOf(W),1)})}}else if(typeof Q==="object"&&Q.RTCPeerConnection&&"getSenders"in Q.RTCPeerConnection.prototype&&"createDTMFSender"in Q.RTCPeerConnection.prototype&&Q.RTCRtpSender&&!("dtmf"in Q.RTCRtpSender.prototype)){let $=Q.RTCPeerConnection.prototype.getSenders;Q.RTCPeerConnection.prototype.getSenders=function Z(){let J=$.apply(this,[]);return J.forEach((K)=>K._pc=this),J},Object.defineProperty(Q.RTCRtpSender.prototype,"dtmf",{get(){if(this._dtmf===void 0)if(this.track.kind==="audio")this._dtmf=this._pc.createDTMFSender(this.track);else this._dtmf=null;return this._dtmf}})}}function N1(Q,$){if($.version>=67)return;if(!(typeof Q==="object"&&Q.RTCPeerConnection&&Q.RTCRtpSender&&Q.RTCRtpReceiver))return;if(!("getStats"in Q.RTCRtpSender.prototype)){let J=Q.RTCPeerConnection.prototype.getSenders;if(J)Q.RTCPeerConnection.prototype.getSenders=function X(){let Y=J.apply(this,[]);return Y.forEach((W)=>W._pc=this),Y};let K=Q.RTCPeerConnection.prototype.addTrack;if(K)Q.RTCPeerConnection.prototype.addTrack=function X(){let Y=K.apply(this,arguments);return Y._pc=this,Y};Q.RTCRtpSender.prototype.getStats=function X(){let Y=this;return this._pc.getStats().then((W)=>Y1(W,Y.track,!0))}}if(!("getStats"in Q.RTCRtpReceiver.prototype)){let J=Q.RTCPeerConnection.prototype.getReceivers;if(J)Q.RTCPeerConnection.prototype.getReceivers=function K(){let X=J.apply(this,[]);return X.forEach((Y)=>Y._pc=this),X};c9(Q,"track",(K)=>{return K.receiver._pc=K.srcElement,K}),Q.RTCRtpReceiver.prototype.getStats=function K(){let X=this;return this._pc.getStats().then((Y)=>Y1(Y,X.track,!1))}}if(!(("getStats"in Q.RTCRtpSender.prototype)&&("getStats"in Q.RTCRtpReceiver.prototype)))return;let Z=Q.RTCPeerConnection.prototype.getStats;Q.RTCPeerConnection.prototype.getStats=function J(){if(arguments.length>0&&arguments[0]instanceof Q.MediaStreamTrack){let K=arguments[0],X,Y,W;if(this.getSenders().forEach((U)=>{if(U.track===K)if(X)W=!0;else X=U}),this.getReceivers().forEach((U)=>{if(U.track===K)if(Y)W=!0;else Y=U;return U.track===K}),W||X&&Y)return Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError"));else if(X)return X.getStats();else if(Y)return Y.getStats();return Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return Z.apply(this,arguments)}}function uq(Q){Q.RTCPeerConnection.prototype.getLocalStreams=function X(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map((Y)=>this._shimmedLocalStreams[Y][0])};let $=Q.RTCPeerConnection.prototype.addTrack;Q.RTCPeerConnection.prototype.addTrack=function X(Y,W){if(!W)return $.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let U=$.apply(this,arguments);if(!this._shimmedLocalStreams[W.id])this._shimmedLocalStreams[W.id]=[W,U];else if(this._shimmedLocalStreams[W.id].indexOf(U)===-1)this._shimmedLocalStreams[W.id].push(U);return U};let Z=Q.RTCPeerConnection.prototype.addStream;Q.RTCPeerConnection.prototype.addStream=function X(Y){this._shimmedLocalStreams=this._shimmedLocalStreams||{},Y.getTracks().forEach((q)=>{if(this.getSenders().find((F)=>F.track===q))throw new DOMException("Track already exists.","InvalidAccessError")});let W=this.getSenders();Z.apply(this,arguments);let U=this.getSenders().filter((q)=>W.indexOf(q)===-1);this._shimmedLocalStreams[Y.id]=[Y].concat(U)};let J=Q.RTCPeerConnection.prototype.removeStream;Q.RTCPeerConnection.prototype.removeStream=function X(Y){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[Y.id],J.apply(this,arguments)};let K=Q.RTCPeerConnection.prototype.removeTrack;Q.RTCPeerConnection.prototype.removeTrack=function X(Y){if(this._shimmedLocalStreams=this._shimmedLocalStreams||{},Y)Object.keys(this._shimmedLocalStreams).forEach((W)=>{let U=this._shimmedLocalStreams[W].indexOf(Y);if(U!==-1)this._shimmedLocalStreams[W].splice(U,1);if(this._shimmedLocalStreams[W].length===1)delete this._shimmedLocalStreams[W]});return K.apply(this,arguments)}}function F1(Q,$){if(!Q.RTCPeerConnection)return;if(Q.RTCPeerConnection.prototype.addTrack&&$.version>=65)return uq(Q);let Z=Q.RTCPeerConnection.prototype.getLocalStreams;Q.RTCPeerConnection.prototype.getLocalStreams=function q(){let N=Z.apply(this);return this._reverseStreams=this._reverseStreams||{},N.map((F)=>this._reverseStreams[F.id])};let J=Q.RTCPeerConnection.prototype.addStream;Q.RTCPeerConnection.prototype.addStream=function q(N){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},N.getTracks().forEach((F)=>{if(this.getSenders().find((G)=>G.track===F))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[N.id]){let F=new Q.MediaStream(N.getTracks());this._streams[N.id]=F,this._reverseStreams[F.id]=N,N=F}J.apply(this,[N])};let K=Q.RTCPeerConnection.prototype.removeStream;Q.RTCPeerConnection.prototype.removeStream=function q(N){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},K.apply(this,[this._streams[N.id]||N]),delete this._reverseStreams[this._streams[N.id]?this._streams[N.id].id:N.id],delete this._streams[N.id]},Q.RTCPeerConnection.prototype.addTrack=function q(N,F){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let H=[].slice.call(arguments,1);if(H.length!==1||!H[0].getTracks().find((k)=>k===N))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find((k)=>k.track===N))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let V=this._streams[F.id];if(V)V.addTrack(N),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let k=new Q.MediaStream([N]);this._streams[F.id]=k,this._reverseStreams[k.id]=F,this.addStream(k)}return this.getSenders().find((k)=>k.track===N)};function X(q,N){let F=N.sdp;return Object.keys(q._reverseStreams||[]).forEach((H)=>{let G=q._reverseStreams[H],V=q._streams[G.id];F=F.replace(new RegExp(V.id,"g"),G.id)}),new RTCSessionDescription({type:N.type,sdp:F})}function Y(q,N){let F=N.sdp;return Object.keys(q._reverseStreams||[]).forEach((H)=>{let G=q._reverseStreams[H],V=q._streams[G.id];F=F.replace(new RegExp(G.id,"g"),V.id)}),new RTCSessionDescription({type:N.type,sdp:F})}["createOffer","createAnswer"].forEach(function(q){let N=Q.RTCPeerConnection.prototype[q],F={[q](){let H=arguments;if(arguments.length&&typeof arguments[0]==="function")return N.apply(this,[(V)=>{let k=X(this,V);H[0].apply(null,[k])},(V)=>{if(H[1])H[1].apply(null,V)},arguments[2]]);return N.apply(this,arguments).then((V)=>X(this,V))}};Q.RTCPeerConnection.prototype[q]=F[q]});let W=Q.RTCPeerConnection.prototype.setLocalDescription;Q.RTCPeerConnection.prototype.setLocalDescription=function q(){if(!arguments.length||!arguments[0].type)return W.apply(this,arguments);return arguments[0]=Y(this,arguments[0]),W.apply(this,arguments)};let U=Object.getOwnPropertyDescriptor(Q.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(Q.RTCPeerConnection.prototype,"localDescription",{get(){let q=U.get.apply(this);if(q.type==="")return q;return X(this,q)}}),Q.RTCPeerConnection.prototype.removeTrack=function q(N){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!N._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(N._pc!==this)throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let H;if(Object.keys(this._streams).forEach((G)=>{if(this._streams[G].getTracks().find((k)=>N.track===k))H=this._streams[G]}),H){if(H.getTracks().length===1)this.removeStream(this._reverseStreams[H.id]);else H.removeTrack(N.track);this.dispatchEvent(new Event("negotiationneeded"))}}}function cJ(Q,$){if(!Q.RTCPeerConnection&&Q.webkitRTCPeerConnection)Q.RTCPeerConnection=Q.webkitRTCPeerConnection;if(!Q.RTCPeerConnection)return;if($.version<53)["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(Z){let J=Q.RTCPeerConnection.prototype[Z],K={[Z](){return arguments[0]=new(Z==="addIceCandidate"?Q.RTCIceCandidate:Q.RTCSessionDescription)(arguments[0]),J.apply(this,arguments)}};Q.RTCPeerConnection.prototype[Z]=K[Z]})}function H1(Q,$){if($.version>102)return;c9(Q,"negotiationneeded",(Z)=>{let J=Z.target;if($.version<72||J.getConfiguration&&J.getConfiguration().sdpSemantics==="plan-b"){if(J.signalingState!=="stable")return}return Z})}var oJ={};BZ(oJ,{shimSenderGetStats:()=>z1,shimRemoveStream:()=>L1,shimReceiverGetStats:()=>E1,shimRTCDataChannel:()=>R1,shimPeerConnection:()=>iJ,shimOnTrack:()=>G1,shimGetUserMedia:()=>nJ,shimGetStats:()=>V1,shimGetParameters:()=>D1,shimGetDisplayMedia:()=>lq,shimCreateOffer:()=>B1,shimCreateAnswer:()=>O1,shimAddTransceiver:()=>k1});function nJ(Q,$){let Z=Q&&Q.navigator;if(!Z.mediaDevices)return;let J=Q&&Q.MediaStreamTrack;if(Z.getUserMedia=function(K,X,Y){oQ("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),Z.mediaDevices.getUserMedia(K).then(X,Y)},!($.version>55&&("autoGainControl"in Z.mediaDevices.getSupportedConstraints()))){let K=function(Y,W,U){if(W in Y&&!(U in Y))Y[U]=Y[W],delete Y[W]},X=Z.mediaDevices.getUserMedia.bind(Z.mediaDevices);if(Z.mediaDevices.getUserMedia=function(Y){if(typeof Y==="object"&&typeof Y.audio==="object")Y=JSON.parse(JSON.stringify(Y)),K(Y.audio,"autoGainControl","mozAutoGainControl"),K(Y.audio,"noiseSuppression","mozNoiseSuppression");return X(Y)},J&&J.prototype.getSettings){let Y=J.prototype.getSettings;J.prototype.getSettings=function(){let W=Y.apply(this,arguments);return K(W,"mozAutoGainControl","autoGainControl"),K(W,"mozNoiseSuppression","noiseSuppression"),W}}if(J&&J.prototype.applyConstraints){let Y=J.prototype.applyConstraints;J.prototype.applyConstraints=function(W){if(this.kind==="audio"&&typeof W==="object")W=JSON.parse(JSON.stringify(W)),K(W,"autoGainControl","mozAutoGainControl"),K(W,"noiseSuppression","mozNoiseSuppression");return Y.apply(this,[W])}}}}function lq(Q,$){if(!Q.navigator.mediaDevices)return;if(Q.navigator.mediaDevices&&"getDisplayMedia"in Q.navigator.mediaDevices)return;Q.navigator.mediaDevices.getDisplayMedia=function Z(J){if(!(J&&J.video)){let K=new DOMException("getDisplayMedia without video constraints is undefined");return K.name="NotFoundError",K.code=8,Promise.reject(K)}if(J.video===!0)J.video={mediaSource:$};else J.video.mediaSource=$;return Q.navigator.mediaDevices.getUserMedia(J)}}function G1(Q){if(typeof Q==="object"&&Q.RTCTrackEvent&&"receiver"in Q.RTCTrackEvent.prototype&&!("transceiver"in Q.RTCTrackEvent.prototype))Object.defineProperty(Q.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function iJ(Q,$){if(typeof Q!=="object"||!(Q.RTCPeerConnection||Q.mozRTCPeerConnection))return;if(!Q.RTCPeerConnection&&Q.mozRTCPeerConnection)Q.RTCPeerConnection=Q.mozRTCPeerConnection;if($.version<53)["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(Z){let J=Q.RTCPeerConnection.prototype[Z],K={[Z](){return arguments[0]=new(Z==="addIceCandidate"?Q.RTCIceCandidate:Q.RTCSessionDescription)(arguments[0]),J.apply(this,arguments)}};Q.RTCPeerConnection.prototype[Z]=K[Z]})}function V1(Q,$){if(typeof Q!=="object"||!(Q.RTCPeerConnection||Q.mozRTCPeerConnection))return;if($.version>=151)return;let Z={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},J=Q.RTCPeerConnection.prototype.getStats;Q.RTCPeerConnection.prototype.getStats=function K(){let[X,Y,W]=arguments;if(this.signalingState==="closed")return Promise.resolve(new Map);return J.apply(this,[X||null]).then((U)=>{if($.version<53&&!Y)try{U.forEach((q)=>{q.type=Z[q.type]||q.type})}catch(q){if(q.name!=="TypeError")throw q;U.forEach((N,F)=>{U.set(F,Object.assign({},N,{type:Z[N.type]||N.type}))})}return U}).then(Y,W)}}function z1(Q){if(!(typeof Q==="object"&&Q.RTCPeerConnection&&Q.RTCRtpSender))return;if(Q.RTCRtpSender&&"getStats"in Q.RTCRtpSender.prototype)return;let $=Q.RTCPeerConnection.prototype.getSenders;if($)Q.RTCPeerConnection.prototype.getSenders=function J(){let K=$.apply(this,[]);return K.forEach((X)=>X._pc=this),K};let Z=Q.RTCPeerConnection.prototype.addTrack;if(Z)Q.RTCPeerConnection.prototype.addTrack=function J(){let K=Z.apply(this,arguments);return K._pc=this,K};Q.RTCRtpSender.prototype.getStats=function J(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function E1(Q){if(!(typeof Q==="object"&&Q.RTCPeerConnection&&Q.RTCRtpSender))return;if(Q.RTCRtpSender&&"getStats"in Q.RTCRtpReceiver.prototype)return;let $=Q.RTCPeerConnection.prototype.getReceivers;if($)Q.RTCPeerConnection.prototype.getReceivers=function Z(){let J=$.apply(this,[]);return J.forEach((K)=>K._pc=this),J};c9(Q,"track",(Z)=>{return Z.receiver._pc=Z.srcElement,Z}),Q.RTCRtpReceiver.prototype.getStats=function Z(){return this._pc.getStats(this.track)}}function L1(Q){if(!Q.RTCPeerConnection||"removeStream"in Q.RTCPeerConnection.prototype)return;Q.RTCPeerConnection.prototype.removeStream=function $(Z){oQ("removeStream","removeTrack"),this.getSenders().forEach((J)=>{if(J.track&&Z.getTracks().includes(J.track))this.removeTrack(J)})}}function R1(Q){if(Q.DataChannel&&!Q.RTCDataChannel)Q.RTCDataChannel=Q.DataChannel}function k1(Q,$){if(!(typeof Q==="object"&&Q.RTCPeerConnection))return;if($.version>=110)return;let Z=Q.RTCPeerConnection.prototype.addTransceiver;if(Z)Q.RTCPeerConnection.prototype.addTransceiver=function J(){this.setParametersPromises=[];let K=arguments[1]&&arguments[1].sendEncodings;if(K===void 0)K=[];K=[...K];let X=K.length>0;if(X)K.forEach((W)=>{if("rid"in W){if(!/^[a-z0-9]{0,16}$/i.test(W.rid))throw new TypeError("Invalid RID value provided.")}if("scaleResolutionDownBy"in W){if(!(parseFloat(W.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0")}if("maxFramerate"in W){if(!(parseFloat(W.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")}});let Y=Z.apply(this,arguments);if(X){let{sender:W}=Y,U=W.getParameters();if(!("encodings"in U)||U.encodings.length===1&&Object.keys(U.encodings[0]).length===0)U.encodings=K,W.sendEncodings=K,this.setParametersPromises.push(W.setParameters(U).then(()=>{delete W.sendEncodings}).catch(()=>{delete W.sendEncodings}))}return Y}}function D1(Q,$){if(!(typeof Q==="object"&&Q.RTCRtpSender))return;if($.version>=110)return;let Z=Q.RTCRtpSender.prototype.getParameters;if(Z)Q.RTCRtpSender.prototype.getParameters=function J(){let K=Z.apply(this,arguments);if(!("encodings"in K))K.encodings=[].concat(this.sendEncodings||[{}]);return K}}function B1(Q,$){if(!(typeof Q==="object"&&Q.RTCPeerConnection))return;if($.version>=110)return;let Z=Q.RTCPeerConnection.prototype.createOffer;Q.RTCPeerConnection.prototype.createOffer=function J(){if(this.setParametersPromises&&this.setParametersPromises.length)return Promise.all(this.setParametersPromises).then(()=>{return Z.apply(this,arguments)}).finally(()=>{this.setParametersPromises=[]});return Z.apply(this,arguments)}}function O1(Q,$){if(!(typeof Q==="object"&&Q.RTCPeerConnection))return;if($.version>=110)return;let Z=Q.RTCPeerConnection.prototype.createAnswer;Q.RTCPeerConnection.prototype.createAnswer=function J(){if(this.setParametersPromises&&this.setParametersPromises.length)return Promise.all(this.setParametersPromises).then(()=>{return Z.apply(this,arguments)}).finally(()=>{this.setParametersPromises=[]});return Z.apply(this,arguments)}}var aJ={};BZ(aJ,{shimTrackEventTransceiver:()=>A1,shimRemoteStreamsAPI:()=>_1,shimRTCIceServerUrls:()=>C1,shimLocalStreamsAPI:()=>M1,shimGetUserMedia:()=>P1,shimCreateOfferLegacy:()=>T1,shimConstraints:()=>dq,shimCallbacksAPI:()=>I1,shimAudioContext:()=>S1});function M1(Q){if(typeof Q!=="object"||!Q.RTCPeerConnection)return;if(!("getLocalStreams"in Q.RTCPeerConnection.prototype))Q.RTCPeerConnection.prototype.getLocalStreams=function $(){if(!this._localStreams)this._localStreams=[];return this._localStreams};if(!("addStream"in Q.RTCPeerConnection.prototype)){let $=Q.RTCPeerConnection.prototype.addTrack;Q.RTCPeerConnection.prototype.addStream=function Z(J){if(!this._localStreams)this._localStreams=[];if(!this._localStreams.includes(J))this._localStreams.push(J);J.getAudioTracks().forEach((K)=>$.call(this,K,J)),J.getVideoTracks().forEach((K)=>$.call(this,K,J))},Q.RTCPeerConnection.prototype.addTrack=function Z(J,...K){if(K)K.forEach((X)=>{if(!this._localStreams)this._localStreams=[X];else if(!this._localStreams.includes(X))this._localStreams.push(X)});return $.apply(this,arguments)}}if(!("removeStream"in Q.RTCPeerConnection.prototype))Q.RTCPeerConnection.prototype.removeStream=function $(Z){if(!this._localStreams)this._localStreams=[];let J=this._localStreams.indexOf(Z);if(J===-1)return;this._localStreams.splice(J,1);let K=Z.getTracks();this.getSenders().forEach((X)=>{if(K.includes(X.track))this.removeTrack(X)})}}function _1(Q){if(typeof Q!=="object"||!Q.RTCPeerConnection)return;if(!("getRemoteStreams"in Q.RTCPeerConnection.prototype))Q.RTCPeerConnection.prototype.getRemoteStreams=function $(){return this._remoteStreams?this._remoteStreams:[]};if(!("onaddstream"in Q.RTCPeerConnection.prototype)){Object.defineProperty(Q.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(Z){if(this._onaddstream)this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly);this.addEventListener("addstream",this._onaddstream=Z),this.addEventListener("track",this._onaddstreampoly=(J)=>{J.streams.forEach((K)=>{if(!this._remoteStreams)this._remoteStreams=[];if(this._remoteStreams.includes(K))return;this._remoteStreams.push(K);let X=new Event("addstream");X.stream=K,this.dispatchEvent(X)})})}});let $=Q.RTCPeerConnection.prototype.setRemoteDescription;Q.RTCPeerConnection.prototype.setRemoteDescription=function Z(){let J=this;if(!this._onaddstreampoly)this.addEventListener("track",this._onaddstreampoly=function(K){K.streams.forEach((X)=>{if(!J._remoteStreams)J._remoteStreams=[];if(J._remoteStreams.indexOf(X)>=0)return;J._remoteStreams.push(X);let Y=new Event("addstream");Y.stream=X,J.dispatchEvent(Y)})});return $.apply(J,arguments)}}}function I1(Q){if(typeof Q!=="object"||!Q.RTCPeerConnection)return;let $=Q.RTCPeerConnection.prototype,Z=$.createOffer,J=$.createAnswer,K=$.setLocalDescription,X=$.setRemoteDescription,Y=$.addIceCandidate;$.createOffer=function U(q,N){let F=arguments.length>=2?arguments[2]:arguments[0],H=Z.apply(this,[F]);if(!N)return H;return H.then(q,N),Promise.resolve()},$.createAnswer=function U(q,N){let F=arguments.length>=2?arguments[2]:arguments[0],H=J.apply(this,[F]);if(!N)return H;return H.then(q,N),Promise.resolve()};let W=function(U,q,N){let F=K.apply(this,[U]);if(!N)return F;return F.then(q,N),Promise.resolve()};$.setLocalDescription=W,W=function(U,q,N){let F=X.apply(this,[U]);if(!N)return F;return F.then(q,N),Promise.resolve()},$.setRemoteDescription=W,W=function(U,q,N){let F=Y.apply(this,[U]);if(!N)return F;return F.then(q,N),Promise.resolve()},$.addIceCandidate=W}function P1(Q){let $=Q&&Q.navigator;if($.mediaDevices&&$.mediaDevices.getUserMedia){let Z=$.mediaDevices,J=Z.getUserMedia.bind(Z);$.mediaDevices.getUserMedia=(K)=>{return J(dq(K))}}if(!$.getUserMedia&&$.mediaDevices&&$.mediaDevices.getUserMedia)$.getUserMedia=function Z(J,K,X){$.mediaDevices.getUserMedia(J).then(K,X)}.bind($)}function dq(Q){if(Q&&Q.video!==void 0)return Object.assign({},Q,{video:X1(Q.video)});return Q}function C1(Q){if(!Q.RTCPeerConnection)return;let $=Q.RTCPeerConnection;if(Q.RTCPeerConnection=function Z(J,K){if(J&&J.iceServers){let X=[];for(let Y=0;Y<J.iceServers.length;Y++){let W=J.iceServers[Y];if(W.urls===void 0&&W.url)oQ("RTCIceServer.url","RTCIceServer.urls"),W=JSON.parse(JSON.stringify(W)),W.urls=W.url,delete W.url,X.push(W);else X.push(J.iceServers[Y])}J.iceServers=X}return new $(J,K)},Q.RTCPeerConnection.prototype=$.prototype,"generateCertificate"in $)Object.defineProperty(Q.RTCPeerConnection,"generateCertificate",{get(){return $.generateCertificate}})}function A1(Q){if(typeof Q==="object"&&Q.RTCTrackEvent&&"receiver"in Q.RTCTrackEvent.prototype&&!("transceiver"in Q.RTCTrackEvent.prototype))Object.defineProperty(Q.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function T1(Q){let $=Q.RTCPeerConnection.prototype.createOffer;Q.RTCPeerConnection.prototype.createOffer=function Z(J){if(J){if(typeof J.offerToReceiveAudio!=="undefined")J.offerToReceiveAudio=!!J.offerToReceiveAudio;let K=this.getTransceivers().find((Y)=>Y.receiver.track.kind==="audio");if(J.offerToReceiveAudio===!1&&K){if(K.direction==="sendrecv")if(K.setDirection)K.setDirection("sendonly");else K.direction="sendonly";else if(K.direction==="recvonly")if(K.setDirection)K.setDirection("inactive");else K.direction="inactive"}else if(J.offerToReceiveAudio===!0&&!K)this.addTransceiver("audio",{direction:"recvonly"});if(typeof J.offerToReceiveVideo!=="undefined")J.offerToReceiveVideo=!!J.offerToReceiveVideo;let X=this.getTransceivers().find((Y)=>Y.receiver.track.kind==="video");if(J.offerToReceiveVideo===!1&&X){if(X.direction==="sendrecv")if(X.setDirection)X.setDirection("sendonly");else X.direction="sendonly";else if(X.direction==="recvonly")if(X.setDirection)X.setDirection("inactive");else X.direction="inactive"}else if(J.offerToReceiveVideo===!0&&!X)this.addTransceiver("video",{direction:"recvonly"})}return $.apply(this,arguments)}}function S1(Q){if(typeof Q!=="object"||Q.AudioContext)return;Q.AudioContext=Q.webkitAudioContext}var v1={};BZ(v1,{shimSendThrowTypeError:()=>WZ,shimRTCIceCandidateRelayProtocol:()=>rJ,shimRTCIceCandidate:()=>XZ,shimParameterlessSetLocalDescription:()=>qZ,shimMaxMessageSize:()=>YZ,shimConnectionState:()=>tJ,shimAddIceCandidateNullOrEmpty:()=>UZ,removeExtmapAllowMixed:()=>eJ});var aQ=_Y(w1(),1);function XZ(Q){if(!Q.RTCIceCandidate||Q.RTCIceCandidate&&"foundation"in Q.RTCIceCandidate.prototype)return;let $=Q.RTCIceCandidate;Q.RTCIceCandidate=function Z(J){if(typeof J==="object"&&J.candidate&&J.candidate.indexOf("a=")===0)J=JSON.parse(JSON.stringify(J)),J.candidate=J.candidate.substring(2);if(J.candidate&&J.candidate.length){let K=new $(J),X=aQ.default.parseCandidate(J.candidate);for(let Y in X)if(!(Y in K))Object.defineProperty(K,Y,{value:X[Y]});return K.toJSON=function Y(){return{candidate:K.candidate,sdpMid:K.sdpMid,sdpMLineIndex:K.sdpMLineIndex,usernameFragment:K.usernameFragment}},K}return new $(J)},Q.RTCIceCandidate.prototype=$.prototype,c9(Q,"icecandidate",(Z)=>{if(Z.candidate)Object.defineProperty(Z,"candidate",{value:new Q.RTCIceCandidate(Z.candidate),writable:"false"});return Z})}function rJ(Q){if(!Q.RTCIceCandidate||Q.RTCIceCandidate&&"relayProtocol"in Q.RTCIceCandidate.prototype)return;c9(Q,"icecandidate",($)=>{if($.candidate){let Z=aQ.default.parseCandidate($.candidate.candidate);if(Z.type==="relay")$.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[Z.priority>>24]}return $})}function YZ(Q,$){if(!Q.RTCPeerConnection)return;if($.browser==="chrome"&&$.version>102)return;if($.browser==="firefox"&&$.version>=113)return;if(!("sctp"in Q.RTCPeerConnection.prototype))Object.defineProperty(Q.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp==="undefined"?null:this._sctp}});let Z=function(W){if(!W||!W.sdp)return!1;let U=aQ.default.splitSections(W.sdp);return U.shift(),U.some((q)=>{let N=aQ.default.parseMLine(q);return N&&N.kind==="application"&&N.protocol.indexOf("SCTP")!==-1})},J=function(W){let U=W.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(U===null||U.length<2)return-1;let q=parseInt(U[1],10);return q!==q?-1:q},K=function(W){let U=65536;if($.browser==="firefox")if($.version<57)if(W===-1)U=16384;else U=2147483637;else if($.version<60)U=$.version===57?65535:65536;else U=2147483637;return U},X=function(W,U){let q=65536;if($.browser==="firefox"&&$.version===57)q=65535;let N=aQ.default.matchPrefix(W.sdp,"a=max-message-size:");if(N.length>0)q=parseInt(N[0].substring(19),10);else if($.browser==="firefox"&&U!==-1)q=2147483637;return q},Y=Q.RTCPeerConnection.prototype.setRemoteDescription;Q.RTCPeerConnection.prototype.setRemoteDescription=function W(){if(this._sctp=null,$.browser==="chrome"&&$.version>=76){let{sdpSemantics:U}=this.getConfiguration();if(U==="plan-b")Object.defineProperty(this,"sctp",{get(){return typeof this._sctp==="undefined"?null:this._sctp},enumerable:!0,configurable:!0})}if(Z(arguments[0])){let U=J(arguments[0]),q=K(U),N=X(arguments[0],U),F;if(q===0&&N===0)F=Number.POSITIVE_INFINITY;else if(q===0||N===0)F=Math.max(q,N);else F=Math.min(q,N);let H={};Object.defineProperty(H,"maxMessageSize",{get(){return F}}),this._sctp=H}return Y.apply(this,arguments)}}function WZ(Q,$){if(!(Q.RTCPeerConnection&&("createDataChannel"in Q.RTCPeerConnection.prototype)))return;if($.browser==="chrome"&&$.version>=149)return;if($.browser==="firefox"&&$.version>60)return;function Z(K,X){let Y=K.send;K.send=function W(){let U=arguments[0],q=U.length||U.size||U.byteLength;if(K.readyState==="open"&&X.sctp&&q>X.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+X.sctp.maxMessageSize+" bytes)");return Y.apply(K,arguments)}}let J=Q.RTCPeerConnection.prototype.createDataChannel;Q.RTCPeerConnection.prototype.createDataChannel=function K(){let X=J.apply(this,arguments);return Z(X,this),X},c9(Q,"datachannel",(K)=>{return Z(K.channel,K.target),K})}function tJ(Q){if(!Q.RTCPeerConnection||"connectionState"in Q.RTCPeerConnection.prototype)return;let $=Q.RTCPeerConnection.prototype;Object.defineProperty($,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty($,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(Z){if(this._onconnectionstatechange)this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange;if(Z)this.addEventListener("connectionstatechange",this._onconnectionstatechange=Z)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach((Z)=>{let J=$[Z];$[Z]=function(){if(!this._connectionstatechangepoly)this._connectionstatechangepoly=(K)=>{let X=K.target;if(X._lastConnectionState!==X.connectionState){X._lastConnectionState=X.connectionState;let Y=new Event("connectionstatechange",K);X.dispatchEvent(Y)}return K},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly);return J.apply(this,arguments)}})}function eJ(Q,$){if(!Q.RTCPeerConnection)return;if($.browser==="chrome"&&$.version>=71)return;if($.browser==="safari"&&$._safariVersion>=13.1)return;let Z=Q.RTCPeerConnection.prototype.setRemoteDescription;Q.RTCPeerConnection.prototype.setRemoteDescription=function J(K){if(K&&K.sdp&&K.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let X=K.sdp.split(`
`).filter((Y)=>{return Y.trim()!=="a=extmap-allow-mixed"}).join(`
`);if(Q.RTCSessionDescription&&K instanceof Q.RTCSessionDescription)arguments[0]=new Q.RTCSessionDescription({type:K.type,sdp:X});else K.sdp=X}return Z.apply(this,arguments)}}function UZ(Q,$){if(!(Q.RTCPeerConnection&&Q.RTCPeerConnection.prototype))return;let Z=Q.RTCPeerConnection.prototype.addIceCandidate;if(!Z||Z.length===0)return;Q.RTCPeerConnection.prototype.addIceCandidate=function J(){if(!arguments[0]){if(arguments[1])arguments[1].apply(null);return Promise.resolve()}if(($.browser==="chrome"&&$.version<78||$.browser==="firefox"&&$.version<68||$.browser==="safari")&&arguments[0]&&arguments[0].candidate==="")return Promise.resolve();return Z.apply(this,arguments)}}function qZ(Q,$){if(!(Q.RTCPeerConnection&&Q.RTCPeerConnection.prototype))return;let Z=Q.RTCPeerConnection.prototype.setLocalDescription;if(!Z||Z.length===0)return;Q.RTCPeerConnection.prototype.setLocalDescription=function J(){let K=arguments[0]||{};if(typeof K!=="object"||K.type&&K.sdp)return Z.apply(this,arguments);if(K={type:K.type,sdp:K.sdp},!K.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":K.type="offer";break;default:K.type="answer";break}if(K.sdp||K.type!=="offer"&&K.type!=="answer")return Z.apply(this,[K]);return(K.type==="offer"?this.createOffer:this.createAnswer).apply(this).then((Y)=>Z.apply(this,[Y]))}}var N3=_Y(w1(),1);function cq({window:Q}={},$={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let Z=KZ,J=pq(Q),K={browserDetails:J,commonShim:v1,extractVersion:iQ,disableLog:bq,disableWarnings:gq,sdp:N3};switch(J.browser){case"chrome":if(!sJ||!cJ||!$.shimChrome)return Z("Chrome shim is not included in this adapter release."),K;if(J.version===null)return Z("Chrome shim can not determine version, not shimming."),K;Z("adapter.js shimming chrome."),K.browserShim=sJ,UZ(Q,J),qZ(Q,J),dJ(Q,J),W1(Q,J),cJ(Q,J),U1(Q,J),F1(Q,J),q1(Q,J),N1(Q,J),H1(Q,J),XZ(Q,J),rJ(Q,J),tJ(Q,J),YZ(Q,J),WZ(Q,J),eJ(Q,J);break;case"firefox":if(!oJ||!iJ||!$.shimFirefox)return Z("Firefox shim is not included in this adapter release."),K;Z("adapter.js shimming firefox."),K.browserShim=oJ,UZ(Q,J),qZ(Q,J),nJ(Q,J),iJ(Q,J),V1(Q,J),G1(Q,J),L1(Q,J),z1(Q,J),E1(Q,J),R1(Q,J),k1(Q,J),D1(Q,J),B1(Q,J),O1(Q,J),XZ(Q,J),tJ(Q,J),YZ(Q,J),WZ(Q,J);break;case"safari":if(!aJ||!$.shimSafari)return Z("Safari shim is not included in this adapter release."),K;Z("adapter.js shimming safari."),K.browserShim=aJ,UZ(Q,J),qZ(Q,J),C1(Q,J),T1(Q,J),I1(Q,J),M1(Q,J),_1(Q,J),A1(Q,J),P1(Q,J),S1(Q,J),XZ(Q,J),rJ(Q,J),YZ(Q,J),WZ(Q,J),eJ(Q,J);break;default:Z("Unsupported browser!");break}return K}var F3=cq({window:typeof window==="undefined"?void 0:window}),y1=F3;function YQ(Q,$,Z,J){Object.defineProperty(Q,$,{get:Z,set:J,enumerable:!0,configurable:!0})}class x1{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=(Q)=>{let $=[],Z=Q.byteLength,J=Math.ceil(Z/this.chunkedMTU),K=0,X=0;while(X<Z){let Y=Math.min(Z,X+this.chunkedMTU),W=Q.slice(X,Y),U={__peerData:this._dataCount,n:K,data:W,total:J};$.push(U),X=Y,K++}return this._dataCount++,$}}}function H3(Q){let $=0;for(let K of Q)$+=K.byteLength;let Z=new Uint8Array($),J=0;for(let K of Q)Z.set(K,J),J+=K.byteLength;return Z}var f1=y1.default||y1,NZ=new class{isWebRTCSupported(){return typeof RTCPeerConnection!=="undefined"}isBrowserSupported(){let Q=this.getBrowser(),$=this.getVersion();if(!this.supportedBrowsers.includes(Q))return!1;if(Q==="chrome")return $>=this.minChromeVersion;if(Q==="firefox")return $>=this.minFirefoxVersion;if(Q==="safari")return!this.isIOS&&$>=this.minSafariVersion;return!1}getBrowser(){return f1.browserDetails.browser}getVersion(){return f1.browserDetails.version||0}isUnifiedPlanSupported(){let Q=this.getBrowser(),$=f1.browserDetails.version||0;if(Q==="chrome"&&$<this.minChromeVersion)return!1;if(Q==="firefox"&&$>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let Z,J=!1;try{Z=new RTCPeerConnection,Z.addTransceiver("audio"),J=!0}catch(K){}finally{if(Z)Z.close()}return J}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator!=="undefined"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},G3=(Q)=>{return!Q||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(Q)},nq=()=>Math.random().toString(36).slice(2),sq={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class iq extends x1{noop(){}blobToArrayBuffer(Q,$){let Z=new FileReader;return Z.onload=function(J){if(J.target)$(J.target.result)},Z.readAsArrayBuffer(Q),Z}binaryStringToArrayBuffer(Q){let $=new Uint8Array(Q.length);for(let Z=0;Z<Q.length;Z++)$[Z]=Q.charCodeAt(Z)&255;return $.buffer}isSecure(){return location.protocol==="https:"}constructor(...Q){super(...Q),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=sq,this.browser=NZ.getBrowser(),this.browserVersion=NZ.getVersion(),this.pack=J1,this.unpack=Z1,this.supports=function(){let $={browser:NZ.isBrowserSupported(),webRTC:NZ.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!$.webRTC)return $;let Z;try{Z=new RTCPeerConnection(sq),$.audioVideo=!0;let J;try{J=Z.createDataChannel("_PEERJSTEST",{ordered:!0}),$.data=!0,$.reliable=!!J.ordered;try{J.binaryType="blob",$.binaryBlob=!NZ.isIOS}catch(K){}}catch(K){}finally{if(J)J.close()}}catch(J){}finally{if(Z)Z.close()}return $}(),this.validateId=G3,this.randomToken=nq}}var s8=new iq,V3="PeerJS: ";class oq{get logLevel(){return this._logLevel}set logLevel(Q){this._logLevel=Q}log(...Q){if(this._logLevel>=3)this._print(3,...Q)}warn(...Q){if(this._logLevel>=2)this._print(2,...Q)}error(...Q){if(this._logLevel>=1)this._print(1,...Q)}setLogFunction(Q){this._print=Q}_print(Q,...$){let Z=[V3,...$];for(let J in Z)if(Z[J]instanceof Error)Z[J]="("+Z[J].name+") "+Z[J].message;if(Q>=3)console.log(...Z);else if(Q>=2)console.warn("WARNING",...Z);else if(Q>=1)console.error("ERROR",...Z)}constructor(){this._logLevel=0}}var u0=new oq,b1={},z3=Object.prototype.hasOwnProperty,l8="~";function FZ(){}if(Object.create){if(FZ.prototype=Object.create(null),!new FZ().__proto__)l8=!1}function E3(Q,$,Z){this.fn=Q,this.context=$,this.once=Z||!1}function aq(Q,$,Z,J,K){if(typeof Z!=="function")throw new TypeError("The listener must be a function");var X=new E3(Z,J||Q,K),Y=l8?l8+$:$;if(!Q._events[Y])Q._events[Y]=X,Q._eventsCount++;else if(!Q._events[Y].fn)Q._events[Y].push(X);else Q._events[Y]=[Q._events[Y],X];return Q}function QK(Q,$){if(--Q._eventsCount===0)Q._events=new FZ;else delete Q._events[$]}function h8(){this._events=new FZ,this._eventsCount=0}h8.prototype.eventNames=function Q(){var $=[],Z,J;if(this._eventsCount===0)return $;for(J in Z=this._events)if(z3.call(Z,J))$.push(l8?J.slice(1):J);if(Object.getOwnPropertySymbols)return $.concat(Object.getOwnPropertySymbols(Z));return $};h8.prototype.listeners=function Q($){var Z=l8?l8+$:$,J=this._events[Z];if(!J)return[];if(J.fn)return[J.fn];for(var K=0,X=J.length,Y=new Array(X);K<X;K++)Y[K]=J[K].fn;return Y};h8.prototype.listenerCount=function Q($){var Z=l8?l8+$:$,J=this._events[Z];if(!J)return 0;if(J.fn)return 1;return J.length};h8.prototype.emit=function Q($,Z,J,K,X,Y){var W=l8?l8+$:$;if(!this._events[W])return!1;var U=this._events[W],q=arguments.length,N,F;if(U.fn){if(U.once)this.removeListener($,U.fn,void 0,!0);switch(q){case 1:return U.fn.call(U.context),!0;case 2:return U.fn.call(U.context,Z),!0;case 3:return U.fn.call(U.context,Z,J),!0;case 4:return U.fn.call(U.context,Z,J,K),!0;case 5:return U.fn.call(U.context,Z,J,K,X),!0;case 6:return U.fn.call(U.context,Z,J,K,X,Y),!0}for(F=1,N=new Array(q-1);F<q;F++)N[F-1]=arguments[F];U.fn.apply(U.context,N)}else{var H=U.length,G;for(F=0;F<H;F++){if(U[F].once)this.removeListener($,U[F].fn,void 0,!0);switch(q){case 1:U[F].fn.call(U[F].context);break;case 2:U[F].fn.call(U[F].context,Z);break;case 3:U[F].fn.call(U[F].context,Z,J);break;case 4:U[F].fn.call(U[F].context,Z,J,K);break;default:if(!N)for(G=1,N=new Array(q-1);G<q;G++)N[G-1]=arguments[G];U[F].fn.apply(U[F].context,N)}}}return!0};h8.prototype.on=function Q($,Z,J){return aq(this,$,Z,J,!1)};h8.prototype.once=function Q($,Z,J){return aq(this,$,Z,J,!0)};h8.prototype.removeListener=function Q($,Z,J,K){var X=l8?l8+$:$;if(!this._events[X])return this;if(!Z)return QK(this,X),this;var Y=this._events[X];if(Y.fn){if(Y.fn===Z&&(!K||Y.once)&&(!J||Y.context===J))QK(this,X)}else{for(var W=0,U=[],q=Y.length;W<q;W++)if(Y[W].fn!==Z||K&&!Y[W].once||J&&Y[W].context!==J)U.push(Y[W]);if(U.length)this._events[X]=U.length===1?U[0]:U;else QK(this,X)}return this};h8.prototype.removeAllListeners=function Q($){var Z;if($){if(Z=l8?l8+$:$,this._events[Z])QK(this,Z)}else this._events=new FZ,this._eventsCount=0;return this};h8.prototype.off=h8.prototype.removeListener;h8.prototype.addListener=h8.prototype.on;h8.prefixed=l8;h8.EventEmitter=h8;b1=h8;var WQ={};YQ(WQ,"ConnectionType",()=>P7);YQ(WQ,"PeerErrorType",()=>Y8);YQ(WQ,"BaseConnectionErrorType",()=>h1);YQ(WQ,"DataConnectionErrorType",()=>g1);YQ(WQ,"SerializationType",()=>KK);YQ(WQ,"SocketEventType",()=>I7);YQ(WQ,"ServerMessageType",()=>f8);var P7=function(Q){return Q.Data="data",Q.Media="media",Q}({}),Y8=function(Q){return Q.BrowserIncompatible="browser-incompatible",Q.Disconnected="disconnected",Q.InvalidID="invalid-id",Q.InvalidKey="invalid-key",Q.Network="network",Q.PeerUnavailable="peer-unavailable",Q.SslUnavailable="ssl-unavailable",Q.ServerError="server-error",Q.SocketError="socket-error",Q.SocketClosed="socket-closed",Q.UnavailableID="unavailable-id",Q.WebRTC="webrtc",Q}({}),h1=function(Q){return Q.NegotiationFailed="negotiation-failed",Q.ConnectionClosed="connection-closed",Q}({}),g1=function(Q){return Q.NotOpenYet="not-open-yet",Q.MessageToBig="message-too-big",Q}({}),KK=function(Q){return Q.Binary="binary",Q.BinaryUTF8="binary-utf8",Q.JSON="json",Q.None="raw",Q}({}),I7=function(Q){return Q.Message="message",Q.Disconnected="disconnected",Q.Error="error",Q.Close="close",Q}({}),f8=function(Q){return Q.Heartbeat="HEARTBEAT",Q.Candidate="CANDIDATE",Q.Offer="OFFER",Q.Answer="ANSWER",Q.Open="OPEN",Q.Error="ERROR",Q.IdTaken="ID-TAKEN",Q.InvalidKey="INVALID-KEY",Q.Leave="LEAVE",Q.Expire="EXPIRE",Q}({}),rq="1.5.5";class tq extends b1.EventEmitter{constructor(Q,$,Z,J,K,X=5000){super(),this.pingInterval=X,this._disconnected=!0,this._messagesQueue=[];let Y=Q?"wss://":"ws://";this._baseUrl=Y+$+":"+Z+J+"peerjs?key="+K}start(Q,$){this._id=Q;let Z=`${this._baseUrl}&id=${Q}&token=${$}`;if(!!this._socket||!this._disconnected)return;this._socket=new WebSocket(Z+"&version="+rq),this._disconnected=!1,this._socket.onmessage=(J)=>{let K;try{K=JSON.parse(J.data),u0.log("Server message received:",K)}catch(X){u0.log("Invalid server message",J.data);return}this.emit(I7.Message,K)},this._socket.onclose=(J)=>{if(this._disconnected)return;u0.log("Socket closed.",J),this._cleanup(),this._disconnected=!0,this.emit(I7.Disconnected)},this._socket.onopen=()=>{if(this._disconnected)return;this._sendQueuedMessages(),u0.log("Socket open"),this._scheduleHeartbeat()}}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){u0.log("Cannot send heartbeat, because socket closed");return}let Q=JSON.stringify({type:f8.Heartbeat});this._socket.send(Q),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let Q=[...this._messagesQueue];this._messagesQueue=[];for(let $ of Q)this.send($)}send(Q){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(Q);return}if(!Q.type){this.emit(I7.Error,"Invalid message");return}if(!this._wsOpen())return;let $=JSON.stringify(Q);this._socket.send($)}close(){if(this._disconnected)return;this._cleanup(),this._disconnected=!0}_cleanup(){if(this._socket)this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0;clearTimeout(this._wsPingTimer)}}class p1{constructor(Q){this.connection=Q}startConnection(Q){let $=this._startPeerConnection();if(this.connection.peerConnection=$,this.connection.type===P7.Media&&Q._stream)this._addTracksToConnection(Q._stream,$);if(Q.originator){let Z=this.connection,J={ordered:!!Q.reliable},K=$.createDataChannel(Z.label,J);Z._initializeDataChannel(K),this._makeOffer()}else this.handleSDP("OFFER",Q.sdp)}_startPeerConnection(){u0.log("Creating RTCPeerConnection.");let Q=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(Q),Q}_setupListeners(Q){let $=this.connection.peer,Z=this.connection.connectionId,J=this.connection.type,K=this.connection.provider;u0.log("Listening for ICE candidates."),Q.onicecandidate=(X)=>{if(!X.candidate||!X.candidate.candidate)return;u0.log(`Received ICE candidates for ${$}:`,X.candidate),K.socket.send({type:f8.Candidate,payload:{candidate:X.candidate,type:J,connectionId:Z},dst:$})},Q.oniceconnectionstatechange=()=>{switch(Q.iceConnectionState){case"failed":u0.log("iceConnectionState is failed, closing connections to "+$),this.connection.emitError(h1.NegotiationFailed,"Negotiation of connection to "+$+" failed."),this.connection.close();break;case"closed":u0.log("iceConnectionState is closed, closing connections to "+$),this.connection.emitError(h1.ConnectionClosed,"Connection to "+$+" closed."),this.connection.close();break;case"disconnected":u0.log("iceConnectionState changed to disconnected on the connection with "+$);break;case"completed":Q.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",Q.iceConnectionState)},u0.log("Listening for data channel"),Q.ondatachannel=(X)=>{u0.log("Received data channel");let Y=X.channel;K.getConnection($,Z)._initializeDataChannel(Y)},u0.log("Listening for remote stream"),Q.ontrack=(X)=>{u0.log("Received remote stream");let Y=X.streams[0],W=K.getConnection($,Z);if(W.type===P7.Media){let U=W;this._addStreamToMediaConnection(Y,U)}}}cleanup(){u0.log("Cleaning up PeerConnection to "+this.connection.peer);let Q=this.connection.peerConnection;if(!Q)return;this.connection.peerConnection=null,Q.onicecandidate=Q.oniceconnectionstatechange=Q.ondatachannel=Q.ontrack=()=>{};let $=Q.signalingState!=="closed",Z=!1,J=this.connection.dataChannel;if(J)Z=!!J.readyState&&J.readyState!=="closed";if($||Z)Q.close()}async _makeOffer(){let Q=this.connection.peerConnection,$=this.connection.provider;try{let Z=await Q.createOffer(this.connection.options.constraints);if(u0.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==="function")Z.sdp=this.connection.options.sdpTransform(Z.sdp)||Z.sdp;try{await Q.setLocalDescription(Z),u0.log("Set localDescription:",Z,`for:${this.connection.peer}`);let J={sdp:Z,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===P7.Data){let K=this.connection;J={...J,label:K.label,reliable:K.reliable,serialization:K.serialization}}$.socket.send({type:f8.Offer,payload:J,dst:this.connection.peer})}catch(J){if(J!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer")$.emitError(Y8.WebRTC,J),u0.log("Failed to setLocalDescription, ",J)}}catch(Z){$.emitError(Y8.WebRTC,Z),u0.log("Failed to createOffer, ",Z)}}async _makeAnswer(){let Q=this.connection.peerConnection,$=this.connection.provider;try{let Z=await Q.createAnswer();if(u0.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==="function")Z.sdp=this.connection.options.sdpTransform(Z.sdp)||Z.sdp;try{await Q.setLocalDescription(Z),u0.log("Set localDescription:",Z,`for:${this.connection.peer}`),$.socket.send({type:f8.Answer,payload:{sdp:Z,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(J){$.emitError(Y8.WebRTC,J),u0.log("Failed to setLocalDescription, ",J)}}catch(Z){$.emitError(Y8.WebRTC,Z),u0.log("Failed to create answer, ",Z)}}async handleSDP(Q,$){$=new RTCSessionDescription($);let Z=this.connection.peerConnection,J=this.connection.provider;u0.log("Setting remote description",$);let K=this;try{if(await Z.setRemoteDescription($),u0.log(`Set remoteDescription:${Q} for:${this.connection.peer}`),Q==="OFFER")await K._makeAnswer()}catch(X){J.emitError(Y8.WebRTC,X),u0.log("Failed to setRemoteDescription, ",X)}}async handleCandidate(Q){u0.log("handleCandidate:",Q);try{await this.connection.peerConnection.addIceCandidate(Q),u0.log(`Added ICE candidate for:${this.connection.peer}`)}catch($){this.connection.provider.emitError(Y8.WebRTC,$),u0.log("Failed to handleCandidate, ",$)}}_addTracksToConnection(Q,$){if(u0.log(`add tracks from stream ${Q.id} to peer connection`),!$.addTrack)return u0.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");Q.getTracks().forEach((Z)=>{$.addTrack(Z,Q)})}_addStreamToMediaConnection(Q,$){u0.log(`add stream ${Q.id} to media connection ${$.connectionId}`),$.addStream(Q)}}class m1 extends b1.EventEmitter{emitError(Q,$){u0.error("Error:",$),this.emit("error",new eq(`${Q}`,$))}}class eq extends Error{constructor(Q,$){if(typeof $==="string")super($);else{super();Object.assign(this,$)}this.type=Q}}class u1 extends m1{get open(){return this._open}constructor(Q,$,Z){super(),this.peer=Q,this.provider=$,this.options=Z,this._open=!1,this.metadata=Z.metadata}}class ZK extends u1{static#Q=this.ID_PREFIX="mc_";get type(){return P7.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(Q,$,Z){super(Q,$,Z);if(this._localStream=this.options._stream,this.connectionId=this.options.connectionId||ZK.ID_PREFIX+s8.randomToken(),this._negotiator=new p1(this),this._localStream)this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(Q){this.dataChannel=Q,this.dataChannel.onopen=()=>{u0.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{u0.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(Q){u0.log("Receiving stream",Q),this._remoteStream=Q,super.emit("stream",Q)}handleMessage(Q){let{type:$,payload:Z}=Q;switch(Q.type){case f8.Answer:this._negotiator.handleSDP($,Z.sdp),this._open=!0;break;case f8.Candidate:this._negotiator.handleCandidate(Z.candidate);break;default:u0.warn(`Unrecognized message type:${$} from peer:${this.peer}`);break}}answer(Q,$={}){if(this._localStream){u0.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}if(this._localStream=Q,$&&$.sdpTransform)this.options.sdpTransform=$.sdpTransform;this._negotiator.startConnection({...this.options._payload,_stream:Q});let Z=this.provider._getMessages(this.connectionId);for(let J of Z)this.handleMessage(J);this._open=!0}close(){if(this._negotiator)this._negotiator.cleanup(),this._negotiator=null;if(this._localStream=null,this._remoteStream=null,this.provider)this.provider._removeConnection(this),this.provider=null;if(this.options&&this.options._stream)this.options._stream=null;if(!this.open)return;this._open=!1,super.emit("close")}}class QN{constructor(Q){this._options=Q}_buildRequest(Q){let $=this._options.secure?"https":"http",{host:Z,port:J,path:K,key:X}=this._options,Y=new URL(`${$}://${Z}:${J}${K}${X}/${Q}`);return Y.searchParams.set("ts",`${Date.now()}${Math.random()}`),Y.searchParams.set("version",rq),fetch(Y.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let Q=await this._buildRequest("id");if(Q.status!==200)throw new Error(`Error. Status:${Q.status}`);return Q.text()}catch(Q){u0.error("Error retrieving ID",Q);let $="";if(this._options.path==="/"&&this._options.host!==s8.CLOUD_HOST)$=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer.";throw new Error("Could not get an ID from the server."+$)}}async listAllPeers(){try{let Q=await this._buildRequest("peers");if(Q.status!==200){if(Q.status===401){let $="";if(this._options.host===s8.CLOUD_HOST)$="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.";else $="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.";throw new Error("It doesn't look like you have permission to list peers IDs. "+$)}throw new Error(`Error. Status:${Q.status}`)}return Q.json()}catch(Q){throw u0.error("Error retrieving list peers",Q),new Error("Could not get list peers from the server."+Q)}}}class JK extends u1{static#Q=this.ID_PREFIX="dc_";static#$=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return P7.Data}constructor(Q,$,Z){super(Q,$,Z);this.connectionId=this.options.connectionId||JK.ID_PREFIX+nq(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new p1(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(Q){this.dataChannel=Q,this.dataChannel.onopen=()=>{u0.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=($)=>{u0.log(`DC#${this.connectionId} dc onmessage:`,$.data)},this.dataChannel.onclose=()=>{u0.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(Q){if(Q?.flush){this.send({__peerData:{type:"close"}});return}if(this._negotiator)this._negotiator.cleanup(),this._negotiator=null;if(this.provider)this.provider._removeConnection(this),this.provider=null;if(this.dataChannel)this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null;if(!this.open)return;this._open=!1,super.emit("close")}send(Q,$=!1){if(!this.open){this.emitError(g1.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(Q,$)}async handleMessage(Q){let $=Q.payload;switch(Q.type){case f8.Answer:await this._negotiator.handleSDP(Q.type,$.sdp);break;case f8.Candidate:await this._negotiator.handleCandidate($.candidate);break;default:u0.warn("Unrecognized message type:",Q.type,"from peer:",this.peer);break}}}class XK extends JK{get bufferSize(){return this._bufferSize}_initializeDataChannel(Q){super._initializeDataChannel(Q),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",($)=>this._handleDataMessage($))}_bufferedSend(Q){if(this._buffering||!this._trySend(Q))this._buffer.push(Q),this._bufferSize=this._buffer.length}_trySend(Q){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>JK.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(Q)}catch($){return u0.error(`DC#:${this.connectionId} Error when sending:`,$),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open)return;if(this._buffer.length===0)return;let Q=this._buffer[0];if(this._trySend(Q))this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer()}close(Q){if(Q?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...Q){super(...Q),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class $K extends XK{close(Q){super.close(Q),this._chunkedData={}}constructor(Q,$,Z){super(Q,$,Z),this.chunker=new x1,this.serialization=KK.Binary,this._chunkedData={}}_handleDataMessage({data:Q}){let $=Z1(Q),Z=$.__peerData;if(Z){if(Z.type==="close"){this.close();return}this._handleChunk($);return}this.emit("data",$)}_handleChunk(Q){let $=Q.__peerData,Z=this._chunkedData[$]||{data:[],count:0,total:Q.total};if(Z.data[Q.n]=new Uint8Array(Q.data),Z.count++,this._chunkedData[$]=Z,Z.total===Z.count){delete this._chunkedData[$];let J=H3(Z.data);this._handleDataMessage({data:J})}}_send(Q,$){let Z=J1(Q);if(Z instanceof Promise)return this._send_blob(Z);if(!$&&Z.byteLength>this.chunker.chunkedMTU){this._sendChunks(Z);return}this._bufferedSend(Z)}async _send_blob(Q){let $=await Q;if($.byteLength>this.chunker.chunkedMTU){this._sendChunks($);return}this._bufferedSend($)}_sendChunks(Q){let $=this.chunker.chunk(Q);u0.log(`DC#${this.connectionId} Try to send ${$.length} chunks...`);for(let Z of $)this.send(Z,!0)}}class $N extends XK{_handleDataMessage({data:Q}){super.emit("data",Q)}_send(Q,$){this._bufferedSend(Q)}constructor(...Q){super(...Q),this.serialization=KK.None}}class ZN extends XK{_handleDataMessage({data:Q}){let $=this.parse(this.decoder.decode(Q)),Z=$.__peerData;if(Z&&Z.type==="close"){this.close();return}this.emit("data",$)}_send(Q,$){let Z=this.encoder.encode(this.stringify(Q));if(Z.byteLength>=s8.chunkedMTU){this.emitError(g1.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(Z)}constructor(...Q){super(...Q),this.serialization=KK.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class YK extends m1{static#Q=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let Q=Object.create(null);for(let[$,Z]of this._connections)Q[$]=Z;return Q}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(Q,$){super(),this._serializers={raw:$N,json:ZN,binary:$K,"binary-utf8":$K,default:$K},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let Z;if(Q&&Q.constructor==Object)$=Q;else if(Q)Z=Q.toString();if($={debug:0,host:s8.CLOUD_HOST,port:s8.CLOUD_PORT,path:"/",key:YK.DEFAULT_KEY,token:s8.randomToken(),config:s8.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...$},this._options=$,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/")this._options.host=window.location.hostname;if(this._options.path){if(this._options.path[0]!=="/")this._options.path="/"+this._options.path;if(this._options.path[this._options.path.length-1]!=="/")this._options.path+="/"}if(this._options.secure===void 0&&this._options.host!==s8.CLOUD_HOST)this._options.secure=s8.isSecure();else if(this._options.host==s8.CLOUD_HOST)this._options.secure=!0;if(this._options.logFunction)u0.setLogFunction(this._options.logFunction);if(u0.logLevel=this._options.debug||0,this._api=new QN($),this._socket=this._createServerConnection(),!s8.supports.audioVideo&&!s8.supports.data){this._delayedAbort(Y8.BrowserIncompatible,"The current browser does not support WebRTC");return}if(!!Z&&!s8.validateId(Z)){this._delayedAbort(Y8.InvalidID,`ID "${Z}" is invalid`);return}if(Z)this._initialize(Z);else this._api.retrieveId().then((J)=>this._initialize(J)).catch((J)=>this._abort(Y8.ServerError,J))}_createServerConnection(){let Q=new tq(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return Q.on(I7.Message,($)=>{this._handleMessage($)}),Q.on(I7.Error,($)=>{this._abort(Y8.SocketError,$)}),Q.on(I7.Disconnected,()=>{if(this.disconnected)return;this.emitError(Y8.Network,"Lost connection to server."),this.disconnect()}),Q.on(I7.Close,()=>{if(this.disconnected)return;this._abort(Y8.SocketClosed,"Underlying socket is already closed.")}),Q}_initialize(Q){this._id=Q,this.socket.start(Q,this._options.token)}_handleMessage(Q){let{type:$,payload:Z,src:J}=Q;switch($){case f8.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case f8.Error:this._abort(Y8.ServerError,Z.msg);break;case f8.IdTaken:this._abort(Y8.UnavailableID,`ID "${this.id}" is taken`);break;case f8.InvalidKey:this._abort(Y8.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case f8.Leave:u0.log(`Received leave message from ${J}`),this._cleanupPeer(J),this._connections.delete(J);break;case f8.Expire:this.emitError(Y8.PeerUnavailable,`Could not connect to peer ${J}`);break;case f8.Offer:{let K=Z.connectionId,X=this.getConnection(J,K);if(X)X.close(),u0.warn(`Offer received for existing Connection ID:${K}`);if(Z.type===P7.Media){let W=new ZK(J,this,{connectionId:K,_payload:Z,metadata:Z.metadata});X=W,this._addConnection(J,X),this.emit("call",W)}else if(Z.type===P7.Data){let W=new this._serializers[Z.serialization](J,this,{connectionId:K,_payload:Z,metadata:Z.metadata,label:Z.label,serialization:Z.serialization,reliable:Z.reliable});X=W,this._addConnection(J,X),this.emit("connection",W)}else{u0.warn(`Received malformed connection type:${Z.type}`);return}let Y=this._getMessages(K);for(let W of Y)X.handleMessage(W);break}default:{if(!Z){u0.warn(`You received a malformed message from ${J} of type ${$}`);return}let K=Z.connectionId,X=this.getConnection(J,K);if(X&&X.peerConnection)X.handleMessage(Q);else if(K)this._storeMessage(K,Q);else u0.warn("You received an unrecognized message:",Q);break}}}_storeMessage(Q,$){if(!this._lostMessages.has(Q))this._lostMessages.set(Q,[]);this._lostMessages.get(Q).push($)}_getMessages(Q){let $=this._lostMessages.get(Q);if($)return this._lostMessages.delete(Q),$;return[]}connect(Q,$={}){if($={serialization:"default",...$},this.disconnected){u0.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Y8.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let Z=new this._serializers[$.serialization](Q,this,$);return this._addConnection(Q,Z),Z}call(Q,$,Z={}){if(this.disconnected){u0.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Y8.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!$){u0.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let J=new ZK(Q,this,{...Z,_stream:$});return this._addConnection(Q,J),J}_addConnection(Q,$){if(u0.log(`add connection ${$.type}:${$.connectionId} to peerId:${Q}`),!this._connections.has(Q))this._connections.set(Q,[]);this._connections.get(Q).push($)}_removeConnection(Q){let $=this._connections.get(Q.peer);if($){let Z=$.indexOf(Q);if(Z!==-1)$.splice(Z,1)}this._lostMessages.delete(Q.connectionId)}getConnection(Q,$){let Z=this._connections.get(Q);if(!Z)return null;for(let J of Z)if(J.connectionId===$)return J;return null}_delayedAbort(Q,$){setTimeout(()=>{this._abort(Q,$)},0)}_abort(Q,$){if(u0.error("Aborting!"),this.emitError(Q,$),!this._lastServerId)this.destroy();else this.disconnect()}destroy(){if(this.destroyed)return;u0.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close")}_cleanup(){for(let Q of this._connections.keys())this._cleanupPeer(Q),this._connections.delete(Q);this.socket.removeAllListeners()}_cleanupPeer(Q){let $=this._connections.get(Q);if(!$)return;for(let Z of $)Z.close()}disconnect(){if(this.disconnected)return;let Q=this.id;u0.log(`Disconnect peer with ID:${Q}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=Q,this._id=null,this.emit("disconnected",Q)}reconnect(){if(this.disconnected&&!this.destroyed)u0.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");else if(!this.disconnected&&!this.open)u0.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}listAllPeers(Q=($)=>{}){this._api.listAllPeers().then(($)=>Q($)).catch(($)=>this._abort(Y8.ServerError,$))}}var JN="dh-mono-dh2026-",KN="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",XN="monopoly_dh_online_cid_v1",YN={debug:0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]}};function WN(){let Q="";for(let $=0;$<4;$++)Q+=KN[Math.floor(Math.random()*KN.length)];return Q}function rQ(Q){let $=String(Q||"").trim();if(!$)return"";let Z=$.match(/[?&]sala=([A-Za-z0-9-]+)/i);if(Z&&Z[1])return Z[1].toUpperCase().replace(/^DH-/,"").replace(/[^A-Z0-9]/g,"").slice(0,6);let J=$.match(/\bDH-([A-Za-z0-9]{3,6})\b/i);if(J&&J[1])return J[1].toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);return $.toUpperCase().replace(/^DH-/,"").replace(/[^A-Z0-9]/g,"").slice(0,6)}function L3(){try{let Q=sessionStorage.getItem(XN);if(!Q)Q="c_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),sessionStorage.setItem(XN,Q);return Q}catch(Q){return"c_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36)}}function l1(Q){let $=rQ(Q);try{let Z=new URL(window.location.href);return Z.searchParams.set("sala",$),Z.toString()}catch(Z){return`?sala=${$}`}}function UN(Q,$=null){let Z=$||((j,x)=>new YK(j,x)),J="offline",K="idle",X="",Y="",W=null,U=L3(),q=new Map,N=null,F=null,H=0;function G(j,x=""){if(K=j,X=x,Q.onStatus)Q.onStatus({role:J,status:K,statusMsg:X,roomCode:Y,mySlotIdx:H})}function V(){k(),F=setInterval(()=>{if(J==="host"){let j=Date.now();q.forEach((x,B)=>{if(x.conn&&x.conn.open)try{x.conn.send({type:"PING",t:j})}catch(w){}if(j-x.lastSeen>18000&&x.connected!==!1){if(x.connected=!1,Q.onGuestDisconnect)Q.onGuestDisconnect(x.clientId,B)}})}else if(J==="guest"&&N&&N.open)try{N.send({type:"PING",t:Date.now()})}catch(j){}},5000)}function k(){if(F)clearInterval(F),F=null}function z(){if(k(),q.forEach((j)=>{try{j.conn&&j.conn.close()}catch(x){}}),q.clear(),N){try{N.close()}catch(j){}N=null}if(W){try{W.destroy()}catch(j){}W=null}J="offline",Y="",H=0,G("idle","")}function E(j=null){z(),J="host",H=0,Y=rQ(j)||WN(),G("connecting","Creando sala online…");let x=JN+Y,B;try{B=Z(x,YN)}catch(w){return J="offline",G("error","No se pudo iniciar la conexión P2P."),null}return W=B,B.on("open",()=>{if(W!==B)return;G("open",`Sala DH-${Y} lista`),V()}),B.on("connection",(w)=>{if(W!==B)return;let v=w.peer,y={conn:w,clientId:null,slotIdx:-1,lastSeen:Date.now(),connected:!0};q.set(v,y),w.on("data",(m)=>{if(W!==B||!m||typeof m!=="object")return;if(y.lastSeen=Date.now(),y.connected=!0,m.type==="PING"){try{w.send({type:"PONG",t:m.t})}catch(f){}return}if(m.type==="PONG")return;if(m.type==="HELLO"){if(y.clientId=String(m.clientId||v).slice(0,40),Q.onGuestHello){let f=Q.onGuestHello(y.clientId,v,m.profile||{});if(f&&f.ok){y.slotIdx=f.slotIdx;try{w.send({type:"WELCOME",ok:!0,slotIdx:f.slotIdx,roomCode:Y})}catch(o){}}else{try{w.send({type:"WELCOME",ok:!1,error:f&&f.error||"Sala llena"})}catch(o){}setTimeout(()=>{try{w.close()}catch(o){}},250)}}return}if(m.type==="PROFILE"&&y.clientId){if(Q.onGuestProfile)Q.onGuestProfile(y.clientId,m.profile||{});return}if(m.type==="ACTION"&&y.clientId){if(Q.onGuestAction)Q.onGuestAction(y.clientId,m.action,m.payload||{});return}});let p=()=>{if(q.get(v)!==y)return;if(y.connected=!1,q.delete(v),y.clientId&&Q.onGuestDisconnect)Q.onGuestDisconnect(y.clientId,v)};w.on("close",p),w.on("error",p)}),B.on("error",(w)=>{if(W!==B)return;let v=w&&w.type?w.type:"";if(v==="unavailable-id"&&!j){E(WN());return}G("error",v==="unavailable-id"?"Ese código de sala ya está en uso.":"Error de conexión. Reintenta con WiFi o recarga.")}),B.on("disconnected",()=>{if(W!==B)return;try{B.reconnect()}catch(w){}}),Y}function _(j,x={}){let B=rQ(j);if(!B||B.length<3)return G("error","Introduce un código de sala válido."),!1;z(),J="guest",Y=B,G("connecting",`Conectando a DH-${B}…`);let w;try{w=Z(void 0,YN)}catch(p){return J="offline",G("error","No se pudo iniciar la conexión P2P."),!1}W=w;let v=setTimeout(()=>{if(W===w&&K==="connecting")G("error","No se encuentra la sala. Comprueba el código o pide al anfitrión que no cierre la pestaña.")},12000),y=()=>{if(v)clearTimeout(v),v=null};return w.on("open",()=>{if(W!==w)return;let p=w.connect(JN+B,{reliable:!0});N=p,p.on("open",()=>{if(N!==p)return;try{p.send({type:"HELLO",clientId:U,profile:x})}catch(f){}V()}),p.on("data",(f)=>{if(N!==p||!f||typeof f!=="object")return;if(f.type==="PING"){try{p.send({type:"PONG",t:f.t})}catch(o){}return}if(f.type==="PONG")return;if(f.type==="WELCOME"){if(y(),!f.ok){G("error",f.error||"No se pudo entrar a la sala.");return}if(H=f.slotIdx,G("open",`Conectado a DH-${B}`),Q.onGuestWelcome)Q.onGuestWelcome(f.slotIdx,B);return}if(f.type==="LOBBY"){if(Q.onLobbySync)Q.onLobbySync(f.lobby);return}if(f.type==="SYNC"){if(Q.onGameSync)Q.onGameSync(f.snapshot);return}if(f.type==="AUCTION_TICK"){if(Q.onAuctionTick)Q.onAuctionTick(f.timeLeft);return}if(f.type==="EVENT"){if(Q.onGameEvent)Q.onGameEvent(f.event);return}if(f.type==="TOAST"){if(Q.onToast)Q.onToast(f.text);return}});let m=()=>{if(y(),N!==p)return;if(k(),G("closed","El anfitrión cerró la sala o se perdió la conexión."),Q.onHostDisconnect)Q.onHostDisconnect()};p.on("close",m),p.on("error",m)}),w.on("error",(p)=>{if(y(),W!==w)return;let m=p&&p.type?p.type:"";G("error",m==="peer-unavailable"?`Sala DH-${B} no encontrada.`:"No se pudo conectar (prueba con WiFi o revisa el código).")}),!0}function I(j){if(J!=="host")return;q.forEach((x)=>{if(x.conn&&x.conn.open)try{x.conn.send(j)}catch(B){}})}function P(j,x){if(J!=="host")return;q.forEach((B)=>{if(B.clientId===j&&B.conn&&B.conn.open)try{B.conn.send(x)}catch(w){}})}function A(j){if(J!=="guest"||!N||!N.open)return!1;try{return N.send(j),!0}catch(x){return!1}}function C(j,x={}){return A({type:"ACTION",action:j,payload:x})}function L(j){return A({type:"PROFILE",profile:j})}function M(j){if(J!=="host")return!0;for(let x of q.values())if(x.clientId===j&&x.conn&&x.conn.open&&x.connected!==!1)return!0;return!1}return{hostRoom:E,joinRoom:_,leave:z,broadcast:I,sendToClient:P,sendAction:C,sendProfile:L,isClientConnected:M,getRole:()=>J,getStatus:()=>K,getStatusMsg:()=>X,getRoomCode:()=>Y,getClientId:()=>U,getMySlotIdx:()=>H,isHost:()=>J==="host",isGuest:()=>J==="guest",isOnline:()=>J==="host"||J==="guest",getConnectedCount:()=>{let j=0;return q.forEach((x)=>{if(x.clientId&&x.conn&&x.conn.open&&x.connected!==!1)j++}),j}}}var Q$=!0,Z9=!1,tQ=null,UK=null,WK=0;function LN(Q=!1){if(!Q$&&!Q)return null;if(!tQ){let $=window.AudioContext||window.webkitAudioContext;if($)tQ=new $}if(tQ&&tQ.state==="suspended")tQ.resume();return tQ}function x6(Q,$=0.08,Z="sine",J=0.07,K=0,X=!1){let Y=LN(X);if(!Y)return;try{let W=Y.currentTime+K,U=Y.createOscillator(),q=Y.createGain();U.type=Z,U.frequency.setValueAtTime(Q,W),q.gain.setValueAtTime(J,W),q.gain.exponentialRampToValueAtTime(0.0008,W+$),U.connect(q),q.connect(Y.destination),U.start(W),U.stop(W+$)}catch(W){}}var qN=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[293.66,349.23,440,523.25],[196,246.94,293.66,349.23]],NN=[523.25,659.25,587.33,493.88,440,523.25,587.33,659.25];function r1(){if(VK(),!Z9)return;let Q=()=>{if(!Z9)return;if(LN(!0)){let Z=qN[Math.floor(WK/4)%qN.length];if(WK%4===0)Z.forEach((K,X)=>x6(K*0.5,1.65,"sine",0.015,X*0.03,!0));let J=NN[WK%NN.length];x6(J,0.34,"triangle",0.018,0.04,!0)}WK++};Q(),UK=setInterval(Q,680)}function VK(){if(UK)clearInterval(UK),UK=null}function RN(){[0.14,0.42,0.8,1.12,1.34].forEach((Q,$)=>{x6(210+$*42+Math.random()*50,0.06,"triangle",0.085-$*0.01,Q)})}function R3(){x6(520,0.045,"triangle",0.055)}function o9(){x6(660,0.09,"sine",0.08,0),x6(990,0.14,"sine",0.08,0.08)}function kN(){x6(280,0.1,"sawtooth",0.05,0),x6(210,0.15,"sawtooth",0.05,0.09)}function k3(){x6(95,0.18,"sine",0.14,0),x6(110,0.16,"sine",0.12,0.18),x6(440,0.12,"triangle",0.06,0.18)}function D3(){for(let Q=0;Q<6;Q++)x6(Q%2===0?1180:1040,0.07,"square",0.045,Q*0.07)}function B3(){D3(),x6(95,0.28,"sawtooth",0.14,0.36),x6(145,0.22,"square",0.08,0.38),x6(68,0.34,"triangle",0.16,0.4)}function O3(){[0,0.08,0.17,0.26,0.36].forEach((Q,$)=>{x6(320+$%2*90,0.055,"square",0.05,Q)})}function a9(){[523,659,784,1046].forEach((Q,$)=>x6(Q,0.14,"triangle",0.085,$*0.08))}function DN(){[523,659,784,1046,1318].forEach((Q,$)=>x6(Q,0.18,"triangle",0.09,$*0.075))}function zK(){x6(420,0.07,"sine",0.05,0),x6(680,0.11,"triangle",0.06,0.06)}function BN(){x6(340,0.07,"triangle",0.09,0),x6(510,0.12,"triangle",0.09,0.09)}function ON(){x6(150,0.11,"triangle",0.12,0),x6(110,0.14,"sine",0.1,0.05)}function FN(){x6(210,0.09,"sawtooth",0.07,0),x6(140,0.14,"sawtooth",0.07,0.07)}function MN(){x6(240,0.07,"triangle",0.12,0),x6(220,0.08,"triangle",0.12,0.14)}function M3(){[330,311,293,246].forEach((Q,$)=>x6(Q,0.24,"sawtooth",0.07,$*0.18))}var Z$={},C7={},s9={};function I8(Q,$,Z="",J=null,K=!1){let X=document.getElementById("mp-fx-layer");if(!X)return;let Y=X.querySelector(".mp-splash-banner");if(Y)Y.remove();let W=document.createElement("div");if(W.className=`mp-splash-banner ${K?"jail":""}`,J)W.style.setProperty("--splash-col",J);W.innerHTML=`
    <div class="mp-splash-inner">
      ${K?'<div class="mp-splash-bars"></div>':""}
      <div class="mp-splash-kicker">${i(Q)}</div>
      <div class="mp-splash-title">${i($)}</div>
      ${Z?`<div class="mp-splash-sub">${i(Z)}</div>`:""}
    </div>
  `,X.appendChild(W),setTimeout(()=>W.remove(),K?2550:2250)}function i6(Q,$,Z="info"){let J=document.getElementById("mp-fx-layer");if(!J||!Z0)return;let K=Z0.projectToScreen(Z0.getTileWorldPos(Q)),X=document.createElement("div");X.className=`mp-float-pop ${Z}`,X.textContent=$,X.style.left=`${Math.max(80,Math.min(window.innerWidth-80,K.x))}px`,X.style.top=`${Math.max(90,Math.min(window.innerHeight-160,K.y))}px`,J.appendChild(X),setTimeout(()=>X.remove(),1600)}function _3(Q,$){if(!$)return;let Z=document.getElementById("mp-fx-layer"),J=document.querySelector(`.mp-plus-card[data-pid="${Q}"]`);if(!Z||!J)return;let K=J.getBoundingClientRect(),X=document.createElement("div");X.className=`mp-card-delta ${$>0?"gain":"loss"}`,X.textContent=`${$>0?"+":"-"}ℳ ${Math.abs(Math.round($))}`;let Y=K.left+K.width/2,W=Math.max(40,K.top-14);X.style.left=`${Math.max(48,Math.min(window.innerWidth-48,Y))}px`,X.style.top=`${W}px`,Z.appendChild(X),setTimeout(()=>X.remove(),1400)}function qQ(Q,$){if($.type!=="property")return;if(T7(Q.id,$.group)){let Z=H8[$.group],J=B8($.group).map((K)=>K.id);DN(),Z0.celebrateMonopoly(J,Z.hex),I8("¡Monopolio completo!",Z.name,`${Q.name} ya puede construir casas 3D`,Z.bg)}}var t1="monopoly_dh_save_v1",I3=32,P3=12,Z0=null,R=null,n6=0,HZ=!1,qK=!1,V0=null,A0=null,Y6=null,F6=null,Q8=null,k8=null,J9="local",l=null,d1=null,FK=[],_N="",HK=-1,$$=null,n9={name:"Amigo",tokenIdx:4,colorIdx:4},D8=!1,NK="auto",Y$="day",C3=["setup-modal","decision-modal","auction-modal","bot-offer-modal","card-modal","tile-modal","props-modal","trade-modal","rules-modal","victory-modal","mobile-drawer","history-drawer"];function K9(Q,$){let Z=n6;return setTimeout(()=>{if(Z!==n6||!R)return;Q()},$)}function EK(){if(n6++,A0){if(A0.intervalId)clearInterval(A0.intervalId);if(A0.botTimer)clearTimeout(A0.botTimer);A0=null}if(Y6=null,F6=null,Q8=null,k8=null,FK=[],HK=-1,V0=null,R)R.pendingDebt=null;Object.values(s9).forEach((J)=>cancelAnimationFrame(J)),s9={},Z$={},C7={},HZ=!1,qK=!1,PK();let Q=document.getElementById("mp-fx-layer");if(Q)Q.innerHTML="";C3.forEach((J)=>{let K=document.getElementById(J);if(K)K.classList.add("hidden")});let $=document.getElementById("jail-bar");if($)$.classList.add("hidden");let Z=document.getElementById("debt-bar");if(Z)Z.classList.add("hidden");if(Z0)if(typeof Z0.resetMatch==="function")Z0.resetMatch();else{if(Object.values(Z0.tokenMeshes||{}).forEach((J)=>Z0.scene?.remove(J)),Z0.tokenMeshes={},Z0.jailCage)Z0.jailCage.visible=!1;Z0.jailAnim=null,Z0.jailSirenTimer=0}}var e1=["brown","skyblue","pink","orange","red","yellow","green","darkblue","station","utility"],N6={count:3,startMoney:1500,players:[{name:"Tú",isBot:!1,tokenIdx:0,colorIdx:0},{name:"Carmen",isBot:!0,tokenIdx:1,colorIdx:1},{name:"Manolo",isBot:!0,tokenIdx:2,colorIdx:2},{name:"Lucía",isBot:!0,tokenIdx:3,colorIdx:3}]};function J$(Q){for(let $=Q.length-1;$>0;$--){let Z=Math.floor(Math.random()*($+1));[Q[$],Q[Z]]=[Q[Z],Q[$]]}return Q}function i(Q){return String(Q).replace(/[&<>"']/g,($)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[$])}function y0(Q){return`ℳ ${Math.round(Q).toLocaleString("es-ES")}`}function VZ(Q){return Q&&Q.isBot&&R&&R.options&&R.options.fastBots?2:1}function i8(Q){return R&&R.options&&R.options.fastBots?Math.max(160,Math.round(Q*0.48)):Q}function i9(Q){return Math.floor(Q.price/2)}function K$(Q){return Math.ceil(i9(Q)/10)}function LK(Q){let $=i9(Q);return $+Math.ceil($/10)}function S7(Q){if(!Q)return;if(!Array.isArray(Q.jailCardDecks))Q.jailCardDecks=[];let $=Math.max(0,Math.floor(Q.jailCards||0));Q.jailCards=$;while(Q.jailCardDecks.length<$){let Z=R&&R.players?R.players.some((J)=>!J.bankrupt&&Array.isArray(J.jailCardDecks)&&J.jailCardDecks.includes("chance")):!1;Q.jailCardDecks.push(Z?"chest":"chance")}if(Q.jailCardDecks.length>$)Q.jailCardDecks.length=$}function A3(Q){if(!R)return!1;for(let $ of R.players){if($.bankrupt)continue;if(S7($),$.jailCardDecks.includes(Q))return!0}return!1}function IN(Q){if(!R)return;let $=Q==="chance",Z=$?R.chanceDeck:R.chestDeck,J=$?e$:QZ;if(!Array.isArray(Z))return;if(!Z.some((K)=>K.action==="jailCard")){let K=J.find((X)=>X.action==="jailCard");if(K)Z.push({...K})}}function PN(Q){if(S7(Q),Q.jailCards<=0)return;Q.jailCards--;let $=Q.jailCardDecks.pop()||"chance";IN($)}function T3(Q,$,Z){let J={};return l0.forEach((X)=>{if(X.type==="property"||X.type==="station"||X.type==="utility")J[X.id]={owner:null,houses:0,mortgaged:!1}}),{players:Q.map((X,Y)=>{let W=v8[X.tokenIdx]||v8[Y%v8.length],U=w8[X.colorIdx!==void 0?X.colorIdx:Y%w8.length]||w8[0];return{id:Y,name:X.name.trim()||`Jugador ${Y+1}`,isBot:X.isBot,tokenIdx:X.tokenIdx,tokenId:W.id,tokenLabel:W.label,colorIdx:X.colorIdx!==void 0?X.colorIdx:Y%w8.length,color:U.color,hex:U.hex,money:$,pos:0,inJail:!1,jailTurns:0,jailCards:0,jailCardDecks:[],bankrupt:!1,...X.onlineClientId?{onlineClientId:X.onlineClientId,onlineConnected:X.onlineConnected!==!1}:{}}}),props:J,turnIndex:0,turnNumber:1,phase:"PRE_ROLL",dice:[5,2],doublesCount:0,freeParkingPot:!!Z.freeParkingPot,options:{freeParkingPot:!!Z.freeParkingPot,auctions:!!Z.auctions,botTrades:!!Z.botTrades,autosave:!!Z.autosave,fastBots:!!Z.fastBots,music:!!Z.music},lastBotTradeTurn:{},pot:0,chanceDeck:J$([...e$]),chestDeck:J$([...QZ]),pendingDebt:null,log:[]}}function w6(){return R.players[R.turnIndex]}function o8(Q){return Object.keys(R.props).map(Number).filter(($)=>R.props[$].owner===Q).sort(($,Z)=>$-Z)}function B8(Q){return l0.filter(($)=>$.group===Q)}function T7(Q,$){let Z=B8($);return Z.length>0&&Z.every((J)=>R.props[J.id].owner===Q)}function S3(Q){return B8(Q).some(($)=>R.props[$.id].mortgaged)}function zZ(Q){return l0.filter(($)=>$.type==="station"&&R.props[$.id].owner===Q).length}function QY(Q){return l0.filter(($)=>$.type==="utility"&&R.props[$.id].owner===Q).length}function CN(){let Q=0,$=0;for(let Z of Object.keys(R.props)){let J=R.props[Z].houses;if(J===5)$++;else if(J>0)Q+=J}return{housesLeft:Math.max(0,I3-Q),hotelsLeft:Math.max(0,P3-$)}}function AN(Q,$){let Z=R.props[Q.id];if(!Z||Z.owner===null||Z.mortgaged)return 0;if(Q.type==="station")return Hq[zZ(Z.owner)]||50;if(Q.type==="utility")return $*(QY(Z.owner)>=2?10:4);if(Q.type==="property"){if(Z.houses>0)return Q.rents[Z.houses];let J=Q.rents[0];return T7(Z.owner,Q.group)?J*2:J}return 0}function RK(Q,$){let Z=l0[$];if(!Z||Z.type!=="property")return!1;let J=R.props[$];if(!J||J.owner!==Q||J.mortgaged||J.houses>=5)return!1;if(!T7(Q,Z.group)||S3(Z.group))return!1;if(R.players[Q].money<Z.houseCost)return!1;let K=Math.min(...B8(Z.group).map((W)=>R.props[W.id].houses));if(J.houses!==K)return!1;let{housesLeft:X,hotelsLeft:Y}=CN();if(J.houses===4)return Y>0;return X>0}function TN(Q){let $=R&&R.props&&R.props[Q];return!!($&&$.houses===5&&CN().housesLeft<4)}function kK(Q,$){let Z=l0[$];if(!Z||Z.type!=="property")return!1;let J=R.props[$];if(!J||J.owner!==Q||J.houses<=0)return!1;let K=Math.max(...B8(Z.group).map((X)=>R.props[X.id].houses));return J.houses===K}function DK(Q,$){let Z=l0[$],J=R.props[$];if(!Z||!J||J.owner!==Q||J.mortgaged)return!1;if(Z.type==="property"&&B8(Z.group).some((K)=>R.props[K.id].houses>0))return!1;return!0}function $Y(Q,$=!0){let Z=R.players[Q];if(!Z||Z.bankrupt)return 0;let J=Math.max(0,Z.money);for(let K of o8(Q)){let X=l0[K],Y=R.props[K];if(X.type==="property"&&Y.houses>0)J+=Y.houses*Math.floor(X.houseCost/2);if($&&!Y.mortgaged)J+=i9(X)}return J}function x8(){if(!R||R.phase==="GAME_OVER"||R.phase==="MOVING"||A0||Y6||F6)return null;if(R.phase==="DEBT"&&R.pendingDebt){let $=R.players[R.pendingDebt.debtorId??R.turnIndex];if(!$||$.isBot||$.bankrupt)return null;if(!D8&&!H6($))return null;return $}let Q=w6();if(!Q||Q.isBot||Q.bankrupt)return null;if(!D8&&!H6(Q))return null;return Q}function X$(){return!!(x8()&&(R.phase==="PRE_ROLL"||R.phase==="POST_ROLL"))}function A9(){return!!(x8()&&(R.phase==="PRE_ROLL"||R.phase==="POST_ROLL"||R.phase==="DEBT"))}function e0(Q,$){if(R.log.unshift({tag:Q,html:$}),R.log.length>70)R.log.pop()}function p6(Q){_N=Q;let $=document.getElementById("hud-banner");if($)$.innerHTML=Q}function j3(Q){return e1.map(($)=>{let Z=H8[$],J=$==="station"?"#111827":$==="utility"?"#475569":Z.bg;return`<div class="mp-plus-col">${B8($).map((Y)=>{let W=R.props[Y.id],U=W.owner===Q.id,q=["mp-plus-deed",U?"owned":"",U&&W.mortgaged?"mortgaged":"",U&&W.houses===5?"has-hotel":U&&W.houses>0?"has-houses":""].filter(Boolean).join(" "),N=U&&W.houses>0?` data-build="${W.houses===5?"H":W.houses}"`:"";if(U)return`<button type="button" class="${q}"${N} style="--g-color:${J}" title="${i(Y.name)} (${y0(Y.price)})" onclick="event.stopPropagation(); window.app.inspect(${Y.id});"></button>`;return`<span class="${q}" title="${i(Y.name)}"></span>`}).join("")}</div>`}).join("")}function w3(Q,$,Z){let J=C7[Q]!==void 0?C7[Q]:Z;if(s9[Q])cancelAnimationFrame(s9[Q]),delete s9[Q];if(Math.round(J)===Math.round(Z)){C7[Q]=Z,$.textContent=String(Math.round(Z));return}let K=performance.now(),X=420,Y=(W)=>{let U=Math.min(1,(W-K)/X),q=1-Math.pow(1-U,3),N=J+(Z-J)*q;if(C7[Q]=N,$.textContent=String(Math.round(N)),U<1)s9[Q]=requestAnimationFrame(Y);else C7[Q]=Z,$.textContent=String(Math.round(Z)),delete s9[Q]};s9[Q]=requestAnimationFrame(Y)}function BK(){let Q=document.getElementById("players-list-desktop");if(!Q||!R)return;C7={},Object.values(s9).forEach(($)=>cancelAnimationFrame($)),s9={},Q.innerHTML=R.players.map(($)=>`
    <div class="mp-plus-card" data-pid="${$.id}" style="--p-color:${$.color}">
      <div class="mp-plus-turn-bar"></div>
      <div class="mp-plus-name-bar">
        <span class="mp-plus-token">${c8($.tokenId)}</span>
        <span class="mp-plus-name">${i($.name)}</span>
        <span class="mp-plus-mini-tag jail hidden" data-role="jail-tag">IES</span>
        <span class="mp-plus-mini-tag hidden" data-role="ko-tag">KO</span>
      </div>
      <div class="mp-plus-cash-bar">
        <span class="mp-plus-money">${z6.monopolyM}<span data-role="cash-num">${Math.round($.money)}</span></span>
        <span class="mp-plus-jail-slots" data-role="jail-slots"></span>
      </div>
      <div class="mp-plus-grid" data-role="prop-grid"></div>
    </div>
  `).join(""),R.players.forEach(($)=>{C7[$.id]=$.money;let Z=Q.querySelector(`.mp-plus-card[data-pid="${$.id}"]`);if(!Z)return;Z.addEventListener("click",()=>{if(!R)return;let K=w6(),X=R.players[$.id],Y=x8(),W=Y&&X.id===Y.id&&A9(),U=H6(K)&&!X.bankrupt&&X.id!==K.id&&(R.phase==="PRE_ROLL"||R.phase==="POST_ROLL")&&!A0&&!Y6&&!F6;if(W)iN();else if(U)aN(X.id);else $F(!0)});let J=Z.querySelector(".mp-plus-turn-bar");if(J)J.addEventListener("click",(K)=>{if(!R)return;let X=w6();if(X.id===$.id&&H6(X)&&R.phase==="PRE_ROLL"&&!A0&&!Y6&&!F6)K.stopPropagation(),ZY()})})}function v3(){let Q=document.getElementById("players-list-desktop");if(!Q||!R)return;if(Q.children.length!==R.players.length)BK();let $=w6(),Z=x8(),J=A9();R.players.forEach((K)=>{let X=Q.querySelector(`.mp-plus-card[data-pid="${K.id}"]`);if(!X)return;let Y=K.id===R.turnIndex&&!K.bankrupt,W=Y&&H6(K)&&R.phase==="PRE_ROLL"&&!A0&&!Y6&&!F6,U=H6($)&&!K.bankrupt&&K.id!==$.id&&(R.phase==="PRE_ROLL"||R.phase==="POST_ROLL")&&!A0&&!Y6&&!F6;X.classList.toggle("is-active",Y),X.classList.toggle("is-bankrupt",!!K.bankrupt),X.style.setProperty("--p-color",K.color);let q=X.querySelector(".mp-plus-name");if(q){let z=!!(K.onlineClientId&&K.onlineConnected===!1&&!K.bankrupt);q.innerHTML=`${i(K.name)}${z?'<span class="mp-plus-offline-tag">OFF</span>':""}`}X.title=Z&&K.id===Z.id&&J?"Abrir tus propiedades":U?`Negociar con ${K.name}`:`Ver estado de ${K.name}`;let N=X.querySelector(".mp-plus-turn-bar");if(N){let z=K.inJail?"jail":"dice";if(N.dataset.mode!==z)N.dataset.mode=z,N.innerHTML=K.inJail?`<span class="mp-plus-turn-jail">${z6.jail}<span>IES</span></span>`:z6.dualDice;N.title=W?"Tirar dados":""}let F=X.querySelector('[data-role="jail-tag"]');if(F)F.classList.toggle("hidden",!(K.inJail&&!Y));let H=X.querySelector('[data-role="ko-tag"]');if(H)H.classList.toggle("hidden",!K.bankrupt);let G=X.querySelector('[data-role="cash-num"]');if(G)w3(K.id,G,K.money);let V=X.querySelector('[data-role="jail-slots"]');if(V&&V.dataset.cards!==String(K.jailCards)){V.dataset.cards=String(K.jailCards),V.title=`Justificantes IES Gonzalo Nazareno: ${K.jailCards}`;let z=z6.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${K.jailCards>=1?"owned":""}`),E=z6.miniJailCard.replace("mp-jail-slot-svg",`mp-jail-slot-svg ${K.jailCards>=2?"owned":""}`);V.innerHTML=z+E}let k=X.querySelector('[data-role="prop-grid"]');if(k){let z=j3(K);if(k.dataset.hash!==z)k.dataset.hash=z,k.innerHTML=z}})}var y3={brown:"Marrón",skyblue:"Celeste",pink:"Rosa",orange:"Naranja",red:"Rojo",yellow:"Amarillo",green:"Verde",darkblue:"Azul",station:"VIP (3)",utility:"Serv."},f3={COMPRA:"#169847",ALQUILER:"#d97706",DADOS:"#334155",SUERTE:"#ea580c",CAJA:"#1d4ed8",IES:"#dc2626",TRATO:"#7c3aed",SALIDA:"#ca8a04",BOTE:"#15803d",VALME:"#db2777",OBRA:"#0f766e",TASA:"#b91c1c",BANCA:"#0369a1",KO:"#991b1b",INICIO:"#dc1f26"};function i1(Q){let $=R.players[Q];if(!$||$.bankrupt)return 0;let Z=$.money;return o8(Q).forEach((J)=>{let K=l0[J],X=R.props[J];if(Z+=X.mortgaged?Math.floor(K.price/2):K.price,K.type==="property"&&X.houses>0)Z+=X.houses*K.houseCost}),Z}function h3(Q,$){let Z=Q.id===R.turnIndex&&!Q.bankrupt,J=w6(),K=o8(Q.id),X=i1(Q.id),Y=K.filter((H)=>l0[H].type==="station").length,W=x8(),U=!!(W&&Q.id===W.id&&A9()),q=!J.isBot&&!J.bankrupt&&!Q.bankrupt&&Q.id!==J.id&&(R.phase==="PRE_ROLL"||R.phase==="POST_ROLL")&&!A0&&!Y6,N=e1.map((H)=>{let G=H8[H],V=B8(H),z=V.filter((_)=>R.props[_.id].owner===Q.id).length===V.length&&H!=="utility",E=V.map((_)=>{let I=R.props[_.id],P=I.owner===Q.id,A=["mp-matrix-slot",P?"owned":"",P&&I.mortgaged?"mortgaged":"",P&&I.houses===5?"has-hotel":P&&I.houses>0?"has-houses":""].filter(Boolean).join(" ");if(P)return`<button type="button" class="${A}" style="background:${G.bg}" title="${i(_.name)} (${y0(_.price)})" onclick="event.stopPropagation(); window.app.inspect(${_.id});"></button>`;return`<span class="${A}" title="${i(_.name)}"></span>`}).join("");return`
      <div class="mp-matrix-group ${z?"complete":""}" style="border-top:3px solid ${G.bg};">
        <div class="mp-matrix-slots">${E}</div>
        <div class="mp-matrix-lbl">${y3[H]}</div>
      </div>
    `}).join(""),F="";if(!Q.bankrupt)if(W&&Q.id===W.id||Q.id===J.id&&!J.isBot)F=`
        <button type="button" ${U?"":"disabled"} onclick="window.app.toggleDrawer(false); window.app.openProps();" class="mp-btn mp-btn-green mp-btn-sm">
          ${z6.deeds} <span>Mis propiedades (${K.length})</span>
        </button>
      `;else if(q)F=`
        <button type="button" onclick="window.app.toggleDrawer(false); window.app.openTrade(${Q.id});" class="mp-btn mp-btn-ivory mp-btn-sm">
          ${z6.trade} <span>Negociar con ${i(Q.name)}</span>
        </button>
      `;else F=`
        <div style="font-size:11px;font-weight:700;color:#64748b;text-align:center;width:100%;padding:4px 0;">
          ${Q.isBot?"Controlado por la CPU":"Esperando su turno"}
        </div>
      `;else F='<div style="font-size:11px;font-weight:900;color:#dc2626;text-align:center;width:100%;padding:4px 0;text-transform:uppercase;">En bancarrota</div>';return`
    <div class="mp-hero-card ${Z?"is-active":""} ${Q.bankrupt?"is-bankrupt":""}">
      <div class="mp-hero-banner" style="background:${Q.color}">
        <div class="mp-hero-coin">${c8(Q.tokenId)}</div>
        <div class="mp-hero-id">
          <div class="mp-hero-name">${i(Q.name)}</div>
          <div class="mp-hero-tags">
            ${Z?'<span class="mp-hero-tag turn">Turno</span>':""}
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
          <span class="mp-fin-val cash">${y0(Q.money)}</span>
        </div>
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Patrimonio</span>
          <span class="mp-fin-val worth">${y0(X)}</span>
        </div>
      </div>

      <div class="mp-hero-status">
        <span class="mp-hero-status-loc">Casilla: <b>${i(l0[Q.pos].name)}</b></span>
        <span style="white-space:nowrap;">${Y>0?`VIP ${Y}/3 · `:""}${K.length} prop.</span>
      </div>

      <div class="mp-matrix-wrap">
        <div class="mp-matrix-head">
          <span>Mapa de Escrituras</span>
          <span>Toca para ver</span>
        </div>
        <div class="mp-matrix-grid">${N}</div>
      </div>

      <div class="mp-hero-actions">${F}</div>
    </div>
  `}function r0(){if(!R)return;let Q=w6();if(document.documentElement.style.setProperty("--turn-color",Q.color),Z0)Z0.syncPlayers(R.players,Q.id),Z0.syncProperties(R.props,R.players);let $=document.getElementById("hud-pot");if(R.freeParkingPot)$.classList.remove("hidden"),$.innerHTML=`${z6.park} <span>Alquería · ${y0(R.pot)}</span>`;else $.classList.add("hidden");document.getElementById("hud-dice").innerHTML=`
    ${$1(R.dice[0])}
    ${$1(R.dice[1])}
    <span style="margin-left:2px;">= ${R.dice[0]+R.dice[1]}</span>
  `,v3(),R.players.forEach((C)=>{let L=Z$[C.id];if(L!==void 0&&L!==C.money)_3(C.id,C.money-L);Z$[C.id]=C.money});let Z=[...R.players].sort((C,L)=>i1(L.id)-i1(C.id)),J={};Z.forEach((C,L)=>{J[C.id]=L+1}),document.getElementById("players-list-mobile").innerHTML=R.players.map((C)=>h3(C,J[C.id])).join("");let K=document.getElementById("active-player-chip");if(K)K.innerHTML=`
      <div class="mp-token-medallion" style="background:${Q.color}">
        ${c8(Q.tokenId)}
      </div>
      <span class="mp-active-chip-name">${i(Q.name)}</span>
      <span class="mp-active-chip-cash">${y0(Q.money)}</span>
    `;let Y=x8()||Q,W=o8(Y.id).length,U=document.getElementById("btn-props-count");if(U)U.textContent=String(W);let q=H6(Q)&&R.phase!=="GAME_OVER",N=document.getElementById("btn-roll"),F=document.getElementById("btn-roll-label"),H=document.getElementById("btn-end-turn");N.classList.toggle("hidden",!(q&&R.phase==="PRE_ROLL"&&!A0&&!Y6&&!F6)),F.textContent=Q.inJail?"Tirar dobles":"Tirar dados",H.classList.toggle("hidden",!(q&&R.phase==="POST_ROLL"&&!A0&&!Y6&&!F6));let G=A9(),V=q&&(R.phase==="PRE_ROLL"||R.phase==="POST_ROLL")&&!A0&&!Y6&&!F6;document.getElementById("btn-props").disabled=!G,document.getElementById("btn-trade").disabled=!V;let k=document.getElementById("jail-bar"),z=q&&R.phase==="PRE_ROLL"&&Q.inJail&&!A0&&!Y6&&!F6;if(k.classList.toggle("hidden",!z),z)document.getElementById("jail-status-txt").innerHTML=`${z6.jail} <span>IES Gonzalo Nazareno · Intento ${Q.jailTurns+1} de 3</span>`,document.getElementById("btn-jail-pay").disabled=Q.money<50,document.getElementById("btn-jail-card").classList.toggle("hidden",Q.jailCards<=0);let E=document.getElementById("debt-bar"),_=R.phase==="DEBT"&&R.pendingDebt?R.players[R.pendingDebt.debtorId??R.turnIndex]:null,I=!!(_&&H6(_)&&R.phase==="DEBT"&&R.pendingDebt);if(E.classList.toggle("hidden",!I),I){let C=_.id!==Q.id?`${i(_.name)} — `:"";document.getElementById("debt-txt").innerHTML=`${z6.warning} <span>${C}Deuda pendiente: ${y0(R.pendingDebt.amount)} (${i(R.pendingDebt.reason)})</span>`,document.getElementById("btn-pay-debt").disabled=_.money<R.pendingDebt.amount;let L=E.querySelector(".mp-btn-danger");if(L){let M=$Y(_.id,!0)>=R.pendingDebt.amount;L.disabled=M,L.title=M?"Aún puedes pagar vendiendo casas o hipotecando propiedades":""}}let P=document.getElementById("ov-log-count");if(P)P.textContent=String(R.log.length);let A=R.log.slice(0,50).map((C)=>{return`
      <div class="mp-chron-item">
        <span class="mp-chron-badge" style="background:${f3[C.tag]||"#334155"}">${i(C.tag)}</span>
        <span class="mp-chron-text">${C.html}</span>
      </div>
    `}).join("");if(document.getElementById("event-log-desktop").innerHTML=A,document.getElementById("event-log-mobile").innerHTML=A,l&&l.isHost())FY()}function ZY(){if(!R||R.phase!=="PRE_ROLL"||A0||Y6||F6)return;let Q=w6();if(!Q||Q.isBot||Q.bankrupt)return;if(l&&l.isGuest()){if(H6(Q))l.sendAction("roll");return}if(!D8&&!H6(Q))return;SN()}function SN(){let Q=w6(),$=n6;R.phase="MOVING";let Z=1+Math.floor(Math.random()*6),J=1+Math.floor(Math.random()*6),K=VZ(Q);RZ({type:"dice",d1:Z,d2:J,side:Math.floor(Q.pos/10),spd:K}),r0(),p6(`<b>${i(Q.name)}</b> lanza los dados...`),RN(),Z0.rollDice3D(Z,J,()=>{if($!==n6||!R)return;R.dice=[Z,J],r0(),p6(`<b>${i(Q.name)}</b> saca <b>${Z} + ${J} = ${Z+J}</b>${Z===J?" (¡Dobles!)":""}`),K9(()=>x3(Z,J),Q.isBot?i8(450):450)},Math.floor(Q.pos/10),K)}function x3(Q,$){if(!R||R.phase==="GAME_OVER")return;let Z=w6(),J=Q+$,K=Q===$;if(Z.inJail)if(K){Z.inJail=!1,Z.jailTurns=0,R.doublesCount=0;let X=R.players.some((Y)=>!Y.bankrupt&&Y.inJail);a9(),Z0.triggerJailEscape(X),I8("IES Gonzalo Nazareno","¡LIBRE CON DOBLES!",`${Z.name} saca ${Q}+${$} y sale de Jefatura`,Z.color),i6(10,"¡LIBRE!","gain"),e0("IES",`<b>${i(Z.name)}</b> saca dobles (${Q}+${$}) y sale libre del <b>IES Gonzalo Nazareno</b>.`),p6(`¡Dobles (${Q}+${$})! <b>${i(Z.name)}</b> sale del Gonzalo Nazareno.`),c1(Z,J,!1);return}else if(Z.jailTurns++,Z.jailTurns>=3){A7(Z,50,null,"Fianza del Gonzalo Nazareno",()=>{if(!R||R.phase==="GAME_OVER")return;if(!Z.bankrupt){Z.inJail=!1,Z.jailTurns=0;let X=R.players.some((Y)=>!Y.bankrupt&&Y.inJail);a9(),Z0.triggerJailEscape(X),I8("IES Gonzalo Nazareno","FIANZA PAGADA",`${Z.name} paga ℳ 50 y sale libre`,Z.color),e0("IES",`<b>${i(Z.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga ℳ 50 y sale (${Q}+${$}).`),c1(Z,J,!1)}else EZ()});return}else{O3(),Z0.triggerJailShake(),i6(10,`¡CASTIGADO! (${Z.jailTurns}/3)`,"loss"),e0("IES",`<b>${i(Z.name)}</b> saca ${Q}+${$} y continúa en el <b>Gonzalo Nazareno</b> (${Z.jailTurns}/3).`),p6(`${Q}+${$}: <b>${i(Z.name)}</b> sigue en Jefatura.`),R.phase="POST_ROLL",r0(),b8(),OK();return}if(K){if(R.doublesCount++,R.doublesCount>=3){e0("IES",`<b>${i(Z.name)}</b> saca 3 dobles seguidos. Directo al <b>IES Gonzalo Nazareno</b>.`),JY(Z,()=>c6(!1));return}I8("¡DOBLES!",`${Q} + ${$} = ${J}`,`${Z.name} tira otra vez al terminar`,Z.color),i6(Z.pos,"¡DOBLES!","info")}else R.doublesCount=0;e0("DADOS",`<b>${i(Z.name)}</b> saca <b>${Q} + ${$} = ${J}</b>${K?" (Dobles)":""}.`),p6(`<b>${i(Z.name)}</b> avanza ${J} casillas...`),c1(Z,J,K)}function c1(Q,$,Z){let J=n6;R.phase="MOVING";let K=$,X=VZ(Q),Y=()=>{if(J!==n6||!R)return;if(K<=0){K9(()=>KY(Q,Z),Q.isBot?i8(260):260);return}if(K--,Q.pos=(Q.pos+1)%40,R3(),Q.pos===0)Q.money+=200,o9(),Z0.spawnCoinFountain(0,16),Z0.spawnMoneyTransfer(new T(0,0.5,0),Z0.getTileWorldPos(0),6,2278750),i6(0,"+ℳ 200","gain"),e0("SALIDA",`<b>${i(Q.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+ℳ 200</b>.`);let W=R.players.filter((U)=>!U.bankrupt&&U.id!==Q.id&&U.pos===Q.pos&&!U.inJail).length;Z0.animateTokenStep(Q.id,Q.pos,!1,W,()=>{if(J!==n6||!R)return;if(r0(),K>0)K9(Y,Math.round(75/X));else Y()},!1,X)};Y()}function b3(Q,$,Z=!0,J=!1){let K=n6;R.phase="MOVING";let X=VZ(Q);if(Z&&$<Q.pos)Q.money+=200,o9(),Z0.spawnCoinFountain(0,14),i6(0,"+ℳ 200","gain"),e0("SALIDA",`<b>${i(Q.name)}</b> pasa por la Salida y cobra <b>+ℳ 200</b>.`);Q.pos=$,r0(),Z0.animateTokenStep(Q.id,$,!1,0,()=>{if(K!==n6||!R)return;r0(),K9(()=>KY(Q,J),Q.isBot?i8(260):260)},!0,X)}function JY(Q,$=null){let Z=n6;R.phase="MOVING",B3(),Q.pos=10,Q.inJail=!0,Q.jailTurns=0,R.doublesCount=0,I8("IES Gonzalo Nazareno","¡A JEFATURA!",`${Q.name} va directo a la cárcel`,"#dc2626",!0),p6(`Suena el timbre: <b>${i(Q.name)}</b> va directo al IES Gonzalo Nazareno.`),r0(),Z0.animateTokenStep(Q.id,10,!0,0,()=>{if(Z!==n6||!R)return;if(Z0.triggerJailSlam(),i6(10,"¡A JEFATURA!","loss"),r0(),$)$()},!0,VZ(Q))}function c6(Q){if(!R||R.phase==="GAME_OVER")return;let $=w6();if($.bankrupt){EZ();return}if(Q&&!$.inJail){if(R.phase="PRE_ROLL",p6(`¡Dobles! <b>${i($.name)}</b> tira de nuevo.`),r0(),b8(),$.isBot)K9(()=>LZ(),i8(750))}else R.phase="POST_ROLL",r0(),b8(),OK()}function KY(Q,$){if(!R||R.phase==="GAME_OVER")return;let Z=l0[Q.pos],J=R.dice[0]+R.dice[1];if(R.phase="ACTION",p6(`<b>${i(Q.name)}</b> cae en <b>${i(Z.name)}</b>`),Z0.cameraMode==="auto")Z0.focusCameraOnTile(Z.id);if(r0(),Z.type==="station"){k3(),Z0.triggerClubParty(Z.id);let X=Z.id===5?"#d97706":Z.id===15?"#db2777":"#7c3aed";I8("Estación Nocturna VIP",Z.name,"Noche de fiesta en Dos Hermanas",X)}if(Z.type==="go"){c6($);return}if(Z.type==="jail"){i6(10,"De visita","info"),e0("VISITA",`<b>${i(Q.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`),c6($);return}if(Z.type==="gojail"){e0("IES",`<b>${i(Q.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`),JY(Q,()=>c6(!1));return}if(Z.type==="parking"){if(R.freeParkingPot&&R.pot>0){let X=R.pot;R.pot=0,Q.money+=X,DN(),Z0.spawnCoinFountain(20,22),Z0.spawnMoneyTransfer(new T(0,0.6,0),Z0.getTileWorldPos(20),10,2278750),I8("Parque de la Alquería",`¡BOTE +${y0(X)}!`,`${Q.name} recoge el bote acumulado`,"#16a34a"),i6(20,`+ℳ ${X}`,"gain"),e0("BOTE",`<b>${i(Q.name)}</b> recoge el bote del Parque de la Alquería: <b>+${y0(X)}</b>.`),p6(`Bote del Parque de la Alquería: <b>+${y0(X)}</b> para ${i(Q.name)}`)}else e0("PARQUE",`<b>${i(Q.name)}</b> descansa en el Parque de la Alquería.`);c6($);return}if(Z.type==="festivity"){Q.money+=Z.bonus,o9(),Z0.spawnCoinFountain(35,16),Z0.spawnMoneyTransfer(new T(0,0.5,0),Z0.getTileWorldPos(35),6,16007006),I8("Romería de Valme",`+${y0(Z.bonus)}`,`¡Fiesta nazarena para ${Q.name}!`,"#db2777"),i6(35,`+ℳ ${Z.bonus}`,"gain"),e0("VALME",`<b>${i(Q.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${y0(Z.bonus)}</b>.`),p6(`Romería de Valme: <b>+${y0(Z.bonus)}</b> para ${i(Q.name)}`),c6($);return}if(Z.type==="tax"){e0("TASA",`<b>${i(Q.name)}</b> paga <b>${y0(Z.amount)}</b> por ${Z.name}.`),A7(Q,Z.amount,null,Z.name,()=>c6($));return}if(Z.type==="chance"||Z.type==="chest"){g3(Q,Z.type,$);return}let K=R.props[Z.id];if(K.owner===null)if(Q.isBot)l3(Q,Z,$);else p3(Q,Z,$);else if(K.owner===Q.id)e0("PROPIA",`<b>${i(Q.name)}</b> pasa por su propiedad (${Z.name}).`),c6($);else if(K.mortgaged)e0("HIPOT.",`${Z.name} está hipotecada. <b>${i(Q.name)}</b> no paga alquiler.`),c6($);else{let X=R.players[K.owner],Y=AN(Z,J),W=Z.type==="station"?` (${zZ(X.id)}/3 estaciones)`:"";e0("ALQUILER",`<b>${i(Q.name)}</b> paga <b>${y0(Y)}</b> a <b>${i(X.name)}</b> por ${Z.name}${W}.`),p6(`Alquiler en ${Z.name}: <b>${y0(Y)}</b> para ${i(X.name)}`),A7(Q,Y,X.id,`Alquiler de ${Z.name}`,()=>c6($))}}function o1(Q,$,Z,J=!0){let K=Z0.getPlayerWorldPos(Q.id),X=Z!==null?Z0.getPlayerWorldPos(Z):J&&R.freeParkingPot?Z0.getTileWorldPos(20):new T(0,0.5,0);if(Z0.spawnMoneyTransfer(K,X,Math.min(10,Math.max(4,Math.ceil($/45))),2278750),i6(Q.pos,`-ℳ ${$}`,"loss"),Z!==null)i6(R.players[Z].pos,`+ℳ ${$}`,"gain")}function A7(Q,$,Z,J,K,X={}){if(!R||R.phase==="GAME_OVER")return;let Y=X.toPot!==void 0?!!X.toPot:Z===null;if($<=0){if(K)K();return}if(Q.money>=$){if(Q.money-=$,kN(),o1(Q,$,Z,Y),Z!==null)R.players[Z].money+=$;else if(Y&&R.freeParkingPot)R.pot+=$;if(r0(),K)K();return}if(Q.isBot)if(c3(Q,$,Z),Q.money>=$){if(Q.money-=$,o1(Q,$,Z,Y),Z!==null)R.players[Z].money+=$;else if(Y&&R.freeParkingPot)R.pot+=$;if(r0(),K)K()}else vN(Q,Z,()=>{if(!R||R.phase==="GAME_OVER")return;if(r0(),K)K()});else R.phase="DEBT",R.pendingDebt={debtorId:Q.id,amount:$,creditorId:Z,reason:J,onResolved:K,toPot:Y},p6(`${i(Q.name)}: faltan ${y0($-Q.money)} para pagar <b>${i(J)}</b>.`),r0()}function jN(){if(!R||R.phase!=="DEBT"||!R.pendingDebt)return;let Q=R.pendingDebt,$=R.players[Q.debtorId??R.turnIndex];if(!$||$.isBot||$.bankrupt||$.money<Q.amount)return;if(l&&l.isGuest()){if(H6($))l.sendAction("retryPayDebt");return}if(!D8&&!H6($))return;if($.money-=Q.amount,kN(),o1($,Q.amount,Q.creditorId,Q.toPot),Q.creditorId!==null)R.players[Q.creditorId].money+=Q.amount;else if(Q.toPot&&R.freeParkingPot)R.pot+=Q.amount;let Z=Q.onResolved;if(R.pendingDebt=null,R.phase="ACTION",e0("PAGO",`<b>${i($.name)}</b> salda su deuda de ${y0(Q.amount)}.`),r0(),Z)Z()}function wN(){if(!R||R.phase!=="DEBT"||!R.pendingDebt)return;let Q=R.pendingDebt,$=R.players[Q.debtorId??R.turnIndex];if(!$||$.isBot||$.bankrupt)return;if(l&&l.isGuest()){if(H6($))l.sendAction("bankruptcy");return}if(!D8&&!H6($))return;if($Y($.id,!0)>=Q.amount)return;let{creditorId:Z,onResolved:J}=Q;R.pendingDebt=null,R.phase="ACTION",vN($,Z,()=>{if(!R||R.phase==="GAME_OVER")return;if(r0(),J)J();else if($.id===w6().id)EZ()})}function vN(Q,$,Z=null){let J=Q.inJail;if(Q.bankrupt=!0,Q.inJail=!1,Q.jailTurns=0,M3(),Z0){if(Z0.triggerBankruptcy(Q.id),J&&!R.players.some((X)=>!X.bankrupt&&X.inJail))Z0.triggerJailEscape(!1)}I8("BANCARROTA",Q.name,"Queda eliminado de Dos Hermanas","#dc2626");let K=Math.max(0,Q.money);if(Q.money=0,S7(Q),$!==null&&!R.players[$].bankrupt){let X=R.players[$];S7(X);let Y=0,W=[];o8(Q.id).forEach((q)=>{let N=l0[q],F=R.props[q];if(N.type==="property"&&F.houses>0)Y+=F.houses*Math.floor(N.houseCost/2),F.houses=0;if(F.owner=$,F.mortgaged)W.push(q)}),X.money+=K+Y,X.jailCards+=Q.jailCards,X.jailCardDecks.push(...Q.jailCardDecks),Q.jailCards=0,Q.jailCardDecks=[];let U=Y>0?` (incl. ${y0(Y)} por liquidación de edificios)`:"";if(e0("KO",`<b>${i(Q.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${i(X.name)}</b>${U}.`),r0(),HN())return;if(W.length>0){let q=W.reduce((N,F)=>N+K$(l0[F]),0);e0("BANCA",`<b>${i(X.name)}</b> paga tasa del 10% (${y0(q)}) por hipotecas heredadas.`),A7(X,q,null,"Tasa 10% hipotecas heredadas",Z,{toPot:!1});return}if(Z)Z()}else{Q.jailCardDecks.forEach((W)=>IN(W)),Q.jailCards=0,Q.jailCardDecks=[];let X=o8(Q.id);if(X.forEach((W)=>{R.props[W]={owner:null,houses:0,mortgaged:!1}}),e0("KO",`<b>${i(Q.name)}</b> cae en <b>bancarrota</b>.`),r0(),HN())return;let Y=R.players.filter((W)=>!W.bankrupt).length;if(R.options&&R.options.auctions&&X.length>0&&Y>=2){let W=0,U=()=>{if(!R||R.phase==="GAME_OVER")return;let q=R.players.filter((F)=>!F.bankrupt).length;if(W>=X.length||q<2){if(Z)Z();return}let N=l0[X[W++]];YY(N,!1,U)};U();return}if(Z)Z()}}function HN(){let Q=R.players.filter(($)=>!$.bankrupt);if(Q.length===1){R.phase="GAME_OVER",R.pendingDebt=null,a1();let $=Q[0];return o9(),Z0.celebrateVictory(),document.getElementById("victory-content").innerHTML=`
      <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
        <h2 class="mp-modal-title">${z6.trophy} <span>¡Victoria Nazarena!</span></h2>
      </div>
      <div class="mp-victory-box">
        <div class="mp-victory-crown" style="background:${$.color}">
          ${c8($.tokenId)}
        </div>
        <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">
          ${i($.name)} domina Dos Hermanas
        </div>
        <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">
          Termina con <b style="color:#fde047;">${y0($.money)}</b> y <b style="color:#ffffff;">${o8($.id).length} propiedades</b> en ${R.turnNumber} rondas.
        </div>
        <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">
          Jugar otra partida
        </button>
      </div>
    `,document.getElementById("victory-modal").classList.remove("hidden"),!0}return!1}function yN(){if(!R||R.phase!=="PRE_ROLL"||A0||Y6||F6)return;let Q=w6();if(!Q||Q.isBot||Q.bankrupt||!Q.inJail||Q.money<50)return;if(l&&l.isGuest()){if(H6(Q))l.sendAction("payJailFine");return}if(!D8&&!H6(Q))return;if(Q.money-=50,R.freeParkingPot)R.pot+=50;Q.inJail=!1,Q.jailTurns=0;let $=R.players.some((Z)=>!Z.bankrupt&&Z.inJail);a9(),Z0.triggerJailEscape($),Z0.spawnMoneyTransfer(Z0.getTileWorldPos(10),R.freeParkingPot?Z0.getTileWorldPos(20):new T(0,0.5,0),5,2278750),RZ({type:"jailEscape",othersInJail:$}),I8("IES Gonzalo Nazareno","¡LIBRE!",`${Q.name} paga ℳ 50 de fianza`,Q.color),i6(10,"¡LIBRE!","gain"),e0("IES",`<b>${i(Q.name)}</b> paga ℳ 50 y sale del <b>IES Gonzalo Nazareno</b>.`),p6("Saliste del Gonzalo Nazareno. ¡Tira los dados!"),r0(),b8()}function fN(){if(!R||R.phase!=="PRE_ROLL"||A0||Y6||F6)return;let Q=w6();if(!Q||Q.isBot||Q.bankrupt||!Q.inJail||Q.jailCards<=0)return;if(l&&l.isGuest()){if(H6(Q))l.sendAction("useJailCard");return}if(!D8&&!H6(Q))return;PN(Q),Q.inJail=!1,Q.jailTurns=0;let $=R.players.some((Z)=>!Z.bankrupt&&Z.inJail);a9(),Z0.triggerJailEscape($),RZ({type:"jailEscape",othersInJail:$}),I8("IES Gonzalo Nazareno","¡JUSTIFICANTE ACEPTADO!",`${Q.name} sale gratis de Jefatura`,Q.color),i6(10,"¡LIBRE!","gain"),e0("IES",`<b>${i(Q.name)}</b> presenta su justificante y sale del <b>IES Gonzalo Nazareno</b>.`),p6("Justificante aceptado. ¡Tira los dados!"),r0(),b8()}function g3(Q,$,Z){let J=n6,K=$==="chance";if((K?R.chanceDeck:R.chestDeck).length===0){let q=K?e$:QZ,F=A3($)?q.filter((H)=>H.action!=="jailCard"):q;if(K)R.chanceDeck=J$(F.map((H)=>({...H})));else R.chestDeck=J$(F.map((H)=>({...H})))}let Y=(K?R.chanceDeck:R.chestDeck).shift(),W=!1,U=()=>{if(W||J!==n6||!R)return;switch(W=!0,k8=null,document.getElementById("card-modal").classList.add("hidden"),e0(K?"SUERTE":"CAJA",`<b>${i(Q.name)}</b>: ${Y.text}`),Y.action){case"gain":Q.money+=Y.amount,o9(),Z0.spawnMoneyTransfer(new T(0,0.5,0),Z0.getPlayerWorldPos(Q.id),6,2278750),i6(Q.pos,`+ℳ ${Y.amount}`,"gain"),r0(),c6(Z);break;case"pay":A7(Q,Y.amount,null,K?"Suerte":"Caja Nazarena",()=>c6(Z));break;case"jail":JY(Q,()=>c6(!1));break;case"jailCard":S7(Q),Q.jailCards++,Q.jailCardDecks.push($),a9(),i6(Q.pos,"+Justificante","gain"),r0(),c6(Z);break;case"moveTo":b3(Q,Y.target,!0,Z);break;case"moveBack":R.phase="MOVING",Q.pos=(Q.pos-Y.steps+40)%40,r0(),Z0.animateTokenStep(Q.id,Q.pos,!1,0,()=>{if(J!==n6||!R)return;r0(),KY(Q,Z)},!1,VZ(Q));break;case"repairs":{let q=0;if(o8(Q.id).forEach((N)=>{let F=R.props[N].houses;if(F===5)q+=Y.hotel;else if(F>0)q+=F*Y.house}),q>0)A7(Q,q,null,"Reformas",()=>c6(Z));else c6(Z);break}case"payEach":{let q=[];for(let H=1;H<R.players.length;H++){let G=R.players[(Q.id+H)%R.players.length];if(!G.bankrupt)q.push(G)}let N=0,F=()=>{if(!R||R.phase==="GAME_OVER")return;if(Q.bankrupt){c6(Z);return}while(N<q.length&&q[N].bankrupt)N++;if(N>=q.length){c6(Z);return}let H=q[N++];A7(Q,Y.amount,H.id,`Ronda de tapas (${H.name})`,F,{toPot:!1})};F();break}case"collectEach":{let q=[];for(let H=1;H<R.players.length;H++){let G=R.players[(Q.id+H)%R.players.length];if(!G.bankrupt)q.push(G)}let N=0,F=()=>{if(!R||R.phase==="GAME_OVER")return;if(Q.bankrupt){c6(Z);return}while(N<q.length&&q[N].bankrupt)N++;if(N>=q.length){o9(),r0(),c6(Z);return}let H=q[N++];A7(H,Y.amount,Q.id,`Cumpleaños de ${Q.name}`,F,{toPot:!1})};F();break}}};zK(),RZ({type:"cardDraw",isChance:K}),Z0.triggerCardDraw3D(K,()=>{if(J!==n6||!R)return;if(Q.isBot)p6(`${K?"Suerte":"Caja Nazarena"}: ${Y.text}`),I8(K?"Suerte":"Caja Nazarena",Q.name,Y.text,K?"#ea580c":"#ca8a04"),K9(U,i8(1100));else if(k8={deckType:$,card:Y,playerId:Q.id,applyFn:U},H6(Q))document.getElementById("card-content").innerHTML=`
          <div class="mp-event-card ${K?"chance":"chest"}">
            <div class="mp-event-card-inner">
              <div class="mp-event-emblem">${K?z6.question:z6.chest}</div>
              <div class="mp-event-kicker">${K?"Suerte":"Caja Nazarena"}</div>
              <div class="mp-event-text">${i(Y.text)}</div>
              <button id="card-ok-btn" class="mp-btn ${K?"mp-btn-ivory":"mp-btn-green"}" style="width:100%;">Continuar</button>
            </div>
          </div>
        `,document.getElementById("card-modal").classList.remove("hidden"),document.getElementById("card-ok-btn").onclick=U;else p6(`<b>${i(Q.name)}</b> saca carta de <b>${K?"Suerte":"Caja Nazarena"}</b>...`),r0()})}function XY(Q,$,Z){let J=H8[Q.group],K=$?$.houses:0,X=$?$.mortgaged:!1,Y=Z&&Q.type==="property"&&T7(Z.id,Q.group),W=Z&&Q.type==="station"?zZ(Z.id):0,U=Z&&Q.type==="utility"?QY(Z.id):0,q="",N="";if(Q.type==="station")q=`
      <div style="font-size:11px;font-weight:800;text-align:center;color:#312e81;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.04em;">
        Red Nocturna · Privé · La B3 · Club Kristal
      </div>
      <div class="mp-deed-row ${!X&&W===1?"highlight":""}"><span>Alquiler (1 estación)</span><b>ℳ 50</b></div>
      <div class="mp-deed-row ${!X&&W===2?"highlight":""}"><span>Con 2 estaciones</span><b>ℳ 100</b></div>
      <div class="mp-deed-row ${!X&&W===3?"highlight":""}"><span>Con las 3 estaciones</span><b>ℳ 200</b></div>
    `,N=`<span>Valor escritura: ${y0(Q.price)}</span><span>Hipoteca: ${y0(i9(Q))}</span>`;else if(Q.type==="utility")q=`
      <div class="mp-deed-row ${!X&&U===1?"highlight":""}"><span>Si posees 1 servicio</span><b>4 × dados</b></div>
      <div class="mp-deed-row ${!X&&U===2?"highlight":""}"><span>Si posees Luz y Agua</span><b>10 × dados</b></div>
    `,N=`<span>Valor escritura: ${y0(Q.price)}</span><span>Hipoteca: ${y0(i9(Q))}</span>`;else q=`
      <div class="mp-deed-row ${!X&&Z&&K===0&&!Y?"highlight":""}"><span>Alquiler base</span><b>ℳ ${Q.rents[0]}</b></div>
      <div class="mp-deed-row ${!X&&Z&&K===0&&Y?"highlight":""}"><span>Con grupo completo</span><b>ℳ ${Q.rents[0]*2}</b></div>
      <div class="mp-deed-row ${!X&&K===1?"highlight":""}"><span>Con 1 casa</span><b>ℳ ${Q.rents[1]}</b></div>
      <div class="mp-deed-row ${!X&&K===2?"highlight":""}"><span>Con 2 casas</span><b>ℳ ${Q.rents[2]}</b></div>
      <div class="mp-deed-row ${!X&&K===3?"highlight":""}"><span>Con 3 casas</span><b>ℳ ${Q.rents[3]}</b></div>
      <div class="mp-deed-row ${!X&&K===4?"highlight":""}"><span>Con 4 casas</span><b>ℳ ${Q.rents[4]}</b></div>
      <div class="mp-deed-row ${!X&&K===5?"highlight":""}"><span>Con HOTEL</span><b>ℳ ${Q.rents[5]}</b></div>
    `,N=`<span>Casa / Hotel: ${y0(Q.houseCost)}</span><span>Hipoteca: ${y0(i9(Q))}</span>`;let F=Z!==void 0?`
    <div class="mp-deed-owner-row">
      <span style="color:#5a6878;">Propietario</span>
      <span style="display:inline-flex;align-items:center;gap:6px;">
        ${Z?`<span style="width:10px;height:10px;border-radius:99px;background:${Z.color};display:inline-block;"></span><b>${i(Z.name)}</b>`:'<b style="color:#169847;">Disponible en Banca</b>'}
        ${X?'<span class="mp-mort-stamp">Hipotecada</span>':""}
      </span>
    </div>
  `:"";return`
    <div class="mp-title-deed">
      <div class="mp-deed-frame">
        <div class="mp-deed-header" style="background:${J.bg};color:${J.text};">
          <div class="mp-deed-kicker">Escritura de Propiedad · ${J.name}</div>
          <div class="mp-deed-name">${i(Q.name)}</div>
        </div>
        <div class="mp-deed-body">
          ${F}
          <div class="mp-deed-table">${q}</div>
          <hr class="mp-deed-divider" />
          <div class="mp-deed-foot-meta">${N}</div>
        </div>
      </div>
    </div>
  `}function p3(Q,$,Z){let J=n6,K=Q.money>=$.price,X=Q.money-$.price,Y=!!(R.options&&R.options.auctions);document.getElementById("decision-content").innerHTML=`
    ${XY($,null,null)}
    <div class="mp-buy-tray">
      <div class="mp-buy-price-row">
        <div>
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Precio de compra</div>
          <div class="mp-buy-price-big">${y0($.price)}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Tu saldo</div>
          <div style="font-size:13px;font-weight:800;color:${K?"#4ade80":"#f87171"};">
            ${y0(Q.money)} ${K?`→ ${y0(X)}`:"(Insuficiente)"}
          </div>
        </div>
      </div>
      <div class="mp-buy-actions">
        <button id="btn-decline-buy" class="mp-btn mp-btn-ivory">${Y?"Subastar":"Pasar"}</button>
        <button id="btn-confirm-buy" ${K?"":"disabled"} class="mp-btn mp-btn-green">Comprar</button>
      </div>
    </div>
  `;let W=document.getElementById("decision-modal"),U=!1,q=()=>{if(U||J!==n6||!R||R.phase!=="ACTION")return;if(Q.money<$.price||R.props[$.id].owner!==null)return;U=!0,Q8=null,Q.money-=$.price,R.props[$.id].owner=Q.id,o9(),Z0.celebratePurchase($.id,Q.hex),Z0.spawnMoneyTransfer(Z0.getTileWorldPos($.id),new T(0,0.5,0),5,2278750),RZ({type:"purchase",tileId:$.id,colorHex:Q.hex}),i6($.id,`-ℳ ${$.price}`,"loss"),e0("COMPRA",`<b>${i(Q.name)}</b> compra <b>${$.name}</b> por <b>${y0($.price)}</b>.`),W.classList.add("hidden"),r0(),qQ(Q,$),c6(Z)},N=()=>{if(U||J!==n6||!R||R.phase!=="ACTION")return;if(U=!0,Q8=null,e0("PASAR",`<b>${i(Q.name)}</b> decide no comprar ${$.name}.`),W.classList.add("hidden"),Y)YY($,Z);else c6(Z)};if(Q8={tileId:$.id,playerId:Q.id,grantExtraRoll:Z,confirmFn:q,declineFn:N},H6(Q))W.classList.remove("hidden"),document.getElementById("btn-confirm-buy").onclick=q,document.getElementById("btn-decline-buy").onclick=N;else W.classList.add("hidden"),p6(`<b>${i(Q.name)}</b> decide si comprar <b>${i($.name)}</b>...`),r0()}function GN(Q,$){let Z=0.92;if($.type==="property"){let X=B8($.group),Y=X.filter((W)=>R.props[W.id].owner===Q.id).length;if(Y===X.length-1)Z=1.3;else if(Y>0)Z=1.1}else if($.type==="station"){let X=zZ(Q.id);Z=X>=2?1.35:X===1?1.12:0.95}let J=Q.money-60;if(J<10)return 0;let K=Math.round($.price*Z/10)*10;return Math.max(10,Math.min(K,J))}function YY(Q,$,Z=null){if(!R||R.phase==="GAME_OVER")return;if(A0){if(A0.intervalId)clearInterval(A0.intervalId);if(A0.botTimer)clearTimeout(A0.botTimer);A0=null}let J=R.players.filter((Y)=>!Y.bankrupt).map((Y)=>Y.id);if(J.length<2){if(Z)Z();else c6($);return}let K=n6,X={sessionId:K,tile:Q,grantExtraRoll:$,onFinished:Z,currentBid:0,highestBidder:null,folded:new Set,timeLeft:8,maxTime:8,intervalId:null,botTimer:null,selectedHumanId:J.find((Y)=>!R.players[Y].isBot)??null};A0=X,MN(),p6(`¡Subasta en vivo por <b>${i(Q.name)}</b>!`),W$(),document.getElementById("auction-modal").classList.remove("hidden"),X.intervalId=setInterval(()=>{if(K!==n6||!R||A0!==X){clearInterval(X.intervalId);return}if(X.timeLeft=Math.max(0,+(X.timeLeft-0.25).toFixed(2)),hN(),X.timeLeft<=0)bN()},250),UY()}function hN(){if(!A0)return;let Q=Math.ceil(A0.timeLeft),$=document.getElementById("auction-timer-txt");if($)$.textContent=`${Q}s`;let Z=document.getElementById("auction-timer-fill");if(Z)Z.style.width=`${Math.max(0,A0.timeLeft/A0.maxTime*100)}%`;if(l&&l.isHost()&&Q!==HK)HK=Q,l.broadcast({type:"AUCTION_TICK",timeLeft:Q})}function W$(){if(!A0)return;let Q=A0,$=H8[Q.tile.group],Z=Q.highestBidder!==null?R.players[Q.highestBidder]:null,J=R.players.filter((U)=>!U.bankrupt&&H6(U)&&!Q.folded.has(U.id));if(Q.selectedHumanId===null||Q.folded.has(Q.selectedHumanId)||!J.some((U)=>U.id===Q.selectedHumanId))Q.selectedHumanId=J.length?J[0].id:null;let K=Q.selectedHumanId!==null?R.players[Q.selectedHumanId]:null,X=Q.currentBid===0?10:Q.currentBid+10,Y=R.players.filter((U)=>!U.bankrupt).map((U)=>{let q=Q.folded.has(U.id),N=Q.highestBidder===U.id,F=H6(U)&&!q&&J.length>1;return`
      <div class="mp-auction-bidder ${N?"leading":""} ${q?"folded":""}"
        ${F?`style="cursor:pointer;${Q.selectedHumanId===U.id?"border-color:#ffffff;":""}" onclick="window.app.auctionSelectHuman(${U.id})"`:""}>
        <div class="mp-token-medallion" style="background:${U.color};width:24px;height:24px;">${c8(U.tokenId)}</div>
        <div style="min-width:0;flex:1;">
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${i(U.name)}</div>
          <div style="font-size:10px;color:${N?"#fde047":"rgba(226,236,245,0.72)"};">
            ${q?"Retirado":N?"En cabeza":y0(U.money)}
          </div>
        </div>
      </div>
    `}).join(""),W="";if(K){let U=Q.highestBidder===K.id,q=K.money>=X&&!U,N=K.money>=Q.currentBid+50&&!U,F=K.money>=Q.currentBid+100&&!U;W=`
      ${J.length>1?`<div style="font-size:11px;font-weight:800;text-align:center;color:#fde047;">Pujando como: ${i(K.name)} (toca otra tarjeta para cambiar)</div>`:""}
      <div class="mp-auction-controls">
        <button type="button" ${q?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${X})" class="mp-btn mp-btn-green">+ℳ ${Q.currentBid===0?10:10} (${y0(X)})</button>
        <button type="button" ${N?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${Q.currentBid+50})" class="mp-btn mp-btn-gold">+ℳ 50</button>
        <button type="button" ${F?"":"disabled"} onclick="window.app.auctionBid(${K.id}, ${Q.currentBid+100})" class="mp-btn mp-btn-gold">+ℳ 100</button>
        <button type="button" ${U?"disabled":""} onclick="window.app.auctionFold(${K.id})" class="mp-btn mp-btn-danger">Retirarse</button>
      </div>
    `}else W=`<div style="text-align:center;font-size:12px;font-weight:700;color:rgba(226,236,245,0.8);">${l&&l.isOnline()?"Esperando pujas de la sala…":"Resolviendo pujas de la CPU..."}</div>`;document.getElementById("auction-body").innerHTML=`
    <div class="mp-auction-prop">
      <div style="display:flex;align-items:center;gap:11px;">
        <div class="mp-auction-swatch" style="background:${$.bg}"></div>
        <div>
          <div style="font-size:10px;font-weight:900;text-transform:uppercase;color:rgba(226,236,245,0.75);">${$.name}</div>
          <div style="font-family:var(--font-cond);font-size:21px;font-weight:700;text-transform:uppercase;">${i(Q.tile.name)}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:10px;font-weight:800;color:rgba(226,236,245,0.72);">Valor oficial</div>
        <div style="font-family:var(--font-cond);font-size:18px;font-weight:700;">${y0(Q.tile.price)}</div>
      </div>
    </div>

    <div class="mp-auction-bid-box">
      <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:rgba(226,236,245,0.78);">Puja más alta</div>
      <div class="mp-auction-bid-big">${Q.currentBid>0?y0(Q.currentBid):"Sin pujas"}</div>
      <div style="font-size:12px;font-weight:800;color:#ffffff;">
        ${Z?`Lidera: <span style="color:${Z.color};">${i(Z.name)}</span>`:"Salida desde ℳ 10"}
      </div>
      <div class="mp-auction-timer-track"><div id="auction-timer-fill" class="mp-auction-timer-fill" style="width:${Q.timeLeft/Q.maxTime*100}%"></div></div>
    </div>

    <div class="mp-auction-bidders">${Y}</div>
    ${W}
  `,hN()}function WY(Q,$){if(!A0||!R)return;if(!Number.isFinite($)||$<=0)return;let Z=Math.floor($),J=R.players[Q];if(!J||J.bankrupt||A0.folded.has(Q))return;if(l&&l.isGuest()){if(H6(J))l.sendAction("auctionBid",{pid:Q,amount:Z});return}if(!J.isBot&&!D8&&!H6(J))return;if(A0.highestBidder===Q)return;if(Z<10||Z<=A0.currentBid||J.money<Z)return;if(A0.currentBid=Z,A0.highestBidder=Q,A0.timeLeft=5,A0.maxTime=5,HK=-1,x6(620,0.08,"triangle",0.08),W$(),l&&l.isHost())FY();if(!GK())UY()}function xN(Q){if(!A0||!R)return;if(A0.highestBidder===Q)return;let $=R.players[Q];if(!$||$.bankrupt)return;if(l&&l.isGuest()){if(H6($))l.sendAction("auctionFold",{pid:Q});return}if(!$.isBot&&!D8&&!H6($))return;if(A0.folded.add(Q),W$(),l&&l.isHost())FY();if(!GK())UY()}function GK(){if(!A0||!R)return!1;let Q=R.players.filter(($)=>!$.bankrupt&&!A0.folded.has($.id));if(Q.length===0||Q.length===1&&A0.highestBidder===Q[0].id)return bN(),!0;return!1}function UY(){if(!A0||!R)return;let Q=A0,$=Q.sessionId;if(Q.botTimer)clearTimeout(Q.botTimer);let Z=R.players.some((K)=>!K.bankrupt&&!K.isBot&&!Q.folded.has(K.id)),J=Z?i8(850):i8(220);Q.botTimer=setTimeout(()=>{if($!==n6||!R||A0!==Q)return;let K=R.players.filter((W)=>!W.bankrupt&&W.isBot&&!Q.folded.has(W.id)&&Q.highestBidder!==W.id);if(!K.length){GK();return}let X=Q.currentBid===0?10:Q.currentBid+10,Y=K.filter((W)=>GN(W,Q.tile)>=X&&W.money>=X);if(Y.length>0){let W=Y[Math.floor(Math.random()*Y.length)],U=GN(W,Q.tile),q=10;if(!Z&&U-Q.currentBid>=100)q=50;else if(U-Q.currentBid>=60&&(Math.random()<0.35||!Z))q=20;WY(W.id,Math.min(U,Q.currentBid===0?10:Q.currentBid+q))}else K.forEach((W)=>Q.folded.add(W.id)),W$(),GK()},J)}function bN(){if(!A0||!R)return;let Q=A0;if(Q.intervalId)clearInterval(Q.intervalId);if(Q.botTimer)clearTimeout(Q.botTimer);if(A0=null,document.getElementById("auction-modal").classList.add("hidden"),MN(),Q.highestBidder!==null&&Q.currentBid>0){let $=R.players[Q.highestBidder];if($&&!$.bankrupt&&$.money>=Q.currentBid&&R.props[Q.tile.id].owner===null)$.money-=Q.currentBid,R.props[Q.tile.id].owner=$.id,o9(),Z0.celebratePurchase(Q.tile.id,$.hex),Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos($.id),Z0.getTileWorldPos(Q.tile.id),5,2278750),i6(Q.tile.id,`¡SUBASTA ${y0(Q.currentBid)}!`,"gain"),I8("¡Adjudicado!",Q.tile.name,`${$.name} gana la subasta por ${y0(Q.currentBid)}`,$.color),e0("SUBASTA",`<b>${i($.name)}</b> gana la subasta de <b>${Q.tile.name}</b> por <b>${y0(Q.currentBid)}</b>.`),r0(),qQ($,Q.tile);else e0("SUBASTA",`Subasta anulada por <b>${Q.tile.name}</b>; vuelve a la Banca.`),r0()}else e0("SUBASTA",`Nadie pujó por <b>${Q.tile.name}</b>; vuelve a la Banca.`),r0();if(Q.onFinished)Q.onFinished();else c6(Q.grantExtraRoll)}function m3(Q,$){if(!R.options||!R.options.botTrades){$();return}if(R.turnNumber<2){$();return}let Z=R.lastBotTradeTurn[Q.id]||0;if(R.turnNumber-Z<3){$();return}let J=R.players.filter((k)=>!k.bankrupt&&!k.isBot);if(!J.length){$();return}let K=null;for(let k of J){let z=GZ(k.id);for(let E of z){let _=l0[E];if(_.type==="property"){let I=B8(_.group),P=I.filter((A)=>R.props[A.id].owner===Q.id).length;if(P>=1&&!T7(k.id,_.group)){let A=P===I.length-1?3:2;if(!K||A>K.priority)K={human:k,tile:_,priority:A}}}else if(_.type==="station"&&zZ(Q.id)>=1){if(!K||2>K.priority)K={human:k,tile:_,priority:2}}}}if(!K){$();return}let X=!!R.props[K.tile.id].mortgaged,Y=X?K.priority>=3?0.65:0.45:K.priority>=3?1.3:1.15,W=Math.max(10,Math.round(K.tile.price*Y/10)*10),U=X?K$(K.tile):0,q=null,N=W;if(Q.money-N-U<180){let k=GZ(Q.id).find((z)=>{let E=l0[z];return E.type==="property"&&B8(E.group).filter((_)=>R.props[_.id].owner===Q.id).length===1});if(k!==void 0){let z=R.props[k].mortgaged?Math.round(l0[k].price*0.45):l0[k].price;q=k,N=Math.max(0,Math.round((W-z)/10)*10)}}let F=q!==null&&R.props[q].mortgaged?K$(l0[q]):0;if(Q.money-N-U<150){$();return}if(K.human.money+N<F){$();return}R.lastBotTradeTurn[Q.id]=R.turnNumber,Y6={botId:Q.id,humanId:K.human.id,reqPropId:K.tile.id,offPropId:q,offCash:N,onDone:$};let H=H8[K.tile.group],G=q!==null?l0[q]:null,V=G?H8[G.group]:null;if(document.getElementById("bot-offer-body").innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;">
      <div class="mp-token-medallion" style="background:${Q.color};width:36px;height:36px;">${c8(Q.tokenId)}</div>
      <div>
        <div style="font-size:15px;font-weight:900;">${i(Q.name)} quiere negociar con ${i(K.human.name)}</div>
        <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Propuesta directa de intercambio</div>
      </div>
    </div>
    <div class="mp-offer-grid">
      <div class="mp-offer-box">
        <div class="mp-section-label">${i(Q.name)} te ofrece</div>
        ${N>0?`<div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${y0(N)}</div>`:""}
        ${G?`<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${V.bg};"></span>${i(G.name)}</span>`:""}
      </div>
      <div class="mp-offer-box">
        <div class="mp-section-label">A cambio de</div>
        <span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${H.bg};"></span>${i(K.tile.name)} (${y0(K.tile.price)})</span>
      </div>
    </div>
    <div class="mp-auction-controls">
      <button type="button" onclick="window.app.declineBotOffer()" class="mp-btn mp-btn-danger">Rechazar</button>
      <button type="button" onclick="window.app.counterBotOffer()" class="mp-btn mp-btn-ivory">Contraofertar</button>
      <button type="button" onclick="window.app.acceptBotOffer()" class="mp-btn mp-btn-green">${z6.check} Aceptar</button>
    </div>
  `,zK(),H6(K.human))document.getElementById("bot-offer-modal").classList.remove("hidden");else document.getElementById("bot-offer-modal").classList.add("hidden"),p6(`<b>${i(Q.name)}</b> envía una oferta de trato a <b>${i(K.human.name)}</b>...`);r0()}function gN(){if(!Y6||!R)return;let Q=Y6,$=R.players[Q.humanId];if(l&&l.isGuest()){if(H6($))l.sendAction("botOfferAccept");return}if(!D8&&!H6($))return;Y6=null,document.getElementById("bot-offer-modal").classList.add("hidden");let Z=MK({initiatorId:Q.botId,partnerId:Q.humanId,offMoney:Q.offCash,reqMoney:0,offProps:Q.offPropId!==null?new Set([Q.offPropId]):new Set,reqProps:new Set([Q.reqPropId]),offJail:0,reqJail:0});if(!Z.ok){if(e0("TRATO",`Oferta de trato cancelada (${i(Z.error)}).`),r0(),Q.onDone)Q.onDone();return}let J=R.players[Q.botId];if(J.money-=Q.offCash+Z.feeForInitiator,$.money+=Q.offCash-Z.feeForPartner,R.props[Q.reqPropId].owner=J.id,Q.offPropId!==null)R.props[Q.offPropId].owner=$.id;if(a9(),Q.offCash>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(J.id),Z0.getPlayerWorldPos($.id),6,2278750);if(Z0.bounceTile(Q.reqPropId,0),Q.offPropId!==null)Z0.bounceTile(Q.offPropId,0.12);if(I8("Negociación","¡TRATO ACEPTADO!",`${J.name} y ${$.name} cierran el acuerdo`,J.color),e0("TRATO",`<b>${i($.name)}</b> acepta el trato de <b>${i(J.name)}</b> por <b>${l0[Q.reqPropId].name}</b>.`),Z.feeForInitiator>0)e0("BANCA",`<b>${i(J.name)}</b> paga tasa del 10% (${y0(Z.feeForInitiator)}) por hipoteca recibida.`);if(Z.feeForPartner>0)e0("BANCA",`<b>${i($.name)}</b> paga tasa del 10% (${y0(Z.feeForPartner)}) por hipoteca recibida.`);if(r0(),qQ(J,l0[Q.reqPropId]),Q.offPropId!==null)qQ($,l0[Q.offPropId]);if(b8(),Q.onDone)Q.onDone()}function pN(){if(!Y6||!R)return;let Q=Y6,$=R.players[Q.humanId];if(l&&l.isGuest()){if(H6($))l.sendAction("botOfferDecline");return}if(!D8&&!H6($))return;if(Y6=null,document.getElementById("bot-offer-modal").classList.add("hidden"),e0("TRATO",`<b>${i($.name)}</b> rechaza la oferta de <b>${i(R.players[Q.botId].name)}</b>.`),r0(),Q.onDone)Q.onDone()}function u3(){if(!Y6||!R)return;let Q=Y6;Y6=null,document.getElementById("bot-offer-modal").classList.add("hidden"),V0={partnerId:Q.botId,initiatorId:Q.humanId,lockedPartner:!0,offMoney:0,reqMoney:Q.offCash,offProps:new Set([Q.reqPropId]),reqProps:Q.offPropId!==null?new Set([Q.offPropId]):new Set,offJail:0,reqJail:0,confirmMode:!1,error:"",onCloseCallback:Q.onDone},$9(),document.getElementById("trade-modal").classList.remove("hidden")}function EZ(){if(!R||R.phase==="GAME_OVER")return;let Q=(R.turnIndex+1)%R.players.length,$=0;while(R.players[Q].bankrupt&&$<R.players.length)Q=(Q+1)%R.players.length,$++;if(Q<=R.turnIndex)R.turnNumber++;R.turnIndex=Q,R.doublesCount=0,R.phase="PRE_ROLL";let Z=w6();if(p6(`Turno de <b>${i(Z.name)}</b>`),Z0.cameraMode==="auto")Z0.focusCameraOnTile(Z.pos);if(r0(),b8(),Z.isBot&&!Z.bankrupt)K9(()=>LZ(),i8(750))}function mN(){if(!R||R.phase!=="POST_ROLL")return;if(A0||Y6||F6||R.pendingDebt)return;let Q=w6();if(!Q||Q.isBot||Q.bankrupt)return;if(l&&l.isGuest()){if(H6(Q))l.sendAction("endTurn");return}if(!D8&&!H6(Q))return;EZ()}function OK(){if(!R||R.phase==="GAME_OVER")return;let Q=w6();if(!Q||!Q.isBot||Q.bankrupt)return;let $=Q.id;K9(()=>{if(!R||R.phase!=="POST_ROLL"||w6().id!==$||Q.bankrupt)return;uN(Q),r0(),K9(()=>{if(!R||R.phase!=="POST_ROLL"||w6().id!==$||Q.bankrupt)return;EZ()},i8(650))},i8(650))}function LZ(){if(!R||R.phase!=="PRE_ROLL"||A0||Y6)return;let Q=w6();if(!Q||!Q.isBot||Q.bankrupt)return;let $=n6;if(Q.inJail){if(Q.jailCards>0){PN(Q),Q.inJail=!1,Q.jailTurns=0;let Z=R.players.some((J)=>!J.bankrupt&&J.inJail);a9(),Z0.triggerJailEscape(Z),I8("IES Gonzalo Nazareno","¡JUSTIFICANTE!",`${Q.name} sale gratis de Jefatura`,Q.color),e0("IES",`<b>${i(Q.name)}</b> usa justificante en el Gonzalo Nazareno.`)}else if(Q.money>=320&&Q.jailTurns>=1){if(Q.money-=50,R.freeParkingPot)R.pot+=50;Q.inJail=!1,Q.jailTurns=0;let Z=R.players.some((J)=>!J.bankrupt&&J.inJail);a9(),Z0.triggerJailEscape(Z),I8("IES Gonzalo Nazareno","FIANZA PAGADA",`${Q.name} paga ℳ 50 y sale`,Q.color),e0("IES",`<b>${i(Q.name)}</b> paga ℳ 50 y sale del Gonzalo Nazareno.`)}}d3(Q),uN(Q),m3(Q,()=>{if($!==n6||!R||R.phase!=="PRE_ROLL"||w6().id!==Q.id||Q.bankrupt)return;SN()})}function l3(Q,$,Z){let J=Q.money>=$.price+($.type==="station"?40:120);K9(()=>{if(!R||R.phase!=="ACTION"||R.props[$.id].owner!==null)return;if(J&&Q.money>=$.price)Q.money-=$.price,R.props[$.id].owner=Q.id,o9(),Z0.celebratePurchase($.id,Q.hex),Z0.spawnMoneyTransfer(Z0.getTileWorldPos($.id),new T(0,0.5,0),5,2278750),i6($.id,`-ℳ ${$.price}`,"loss"),e0("COMPRA",`<b>${i(Q.name)}</b> compra <b>${$.name}</b> por <b>${y0($.price)}</b>.`),qQ(Q,$),r0(),c6(Z);else if(e0("PASAR",`<b>${i(Q.name)}</b> pasa de comprar ${$.name}.`),r0(),R.options&&R.options.auctions)YY($,Z);else c6(Z)},i8(550))}function uN(Q){let $=!0;while($){$=!1;for(let Z of l0)if(Z.type==="property"&&RK(Q.id,Z.id)&&Q.money-Z.houseCost>=220){Q.money-=Z.houseCost,R.props[Z.id].houses++,BN(),Z0.spawnShockwave(Z0.getTileWorldPos(Z.id),R.props[Z.id].houses===5?14427686:2278750,2.2),i6(Z.id,R.props[Z.id].houses===5?"¡HOTEL!":"+CASA","info"),e0("OBRA",`<b>${i(Q.name)}</b> construye en <b>${Z.name}</b>.`),$=!0;break}}}function d3(Q){for(let $ of o8(Q.id)){let Z=R.props[$],J=LK(l0[$]);if(Z.mortgaged&&Q.money-J>=260){if(Q.money-=J,Z.mortgaged=!1,Z0)Z0.triggerMortgageFlip($,!1);e0("BANCA",`<b>${i(Q.name)}</b> deshipoteca <b>${l0[$].name}</b>.`)}}}function c3(Q,$,Z=null){let J=$Y(Q.id,!0),K=!0;while(Q.money<$&&K){K=!1;for(let X of o8(Q.id))if(kK(Q.id,X)){let Y=l0[X];if(TN(X)){let W=0;B8(Y.group).forEach((U)=>{let q=R.props[U.id].houses;if(q>0){if(W+=q,R.props[U.id].houses=0,Z0)Z0.triggerHouseDemolish(U.id)}}),Q.money+=W*Math.floor(Y.houseCost/2)}else R.props[X].houses--,Q.money+=Math.floor(Y.houseCost/2);if(K=!0,Q.money>=$)break}}if(J<$&&Z!==null)return;for(let X of o8(Q.id)){if(Q.money>=$)break;if(DK(Q.id,X))R.props[X].mortgaged=!0,Q.money+=i9(l0[X])}}function lN(Q){if(l&&l.isGuest()){if(X$())l.sendAction("buildHouse",{tileId:Q});return}if(!X$())return;let $=x8();if(!$||!RK($.id,Q))return;let Z=l0[Q];$.money-=Z.houseCost,R.props[Q].houses++,BN(),Z0.spawnShockwave(Z0.getTileWorldPos(Q),R.props[Q].houses===5?14427686:2278750,2.3),i6(Q,R.props[Q].houses===5?"¡HOTEL!":"+CASA","info"),e0("OBRA",`<b>${i($.name)}</b> construye en <b>${Z.name}</b> (-${y0(Z.houseCost)}).`),r0(),b8()}function dN(Q){if(l&&l.isGuest()){if(A9())l.sendAction("sellHouse",{tileId:Q});return}if(!A9())return;let $=x8();if(!$||!kK($.id,Q))return;let Z=l0[Q],J=0;if(TN(Q)){let K=0;B8(Z.group).forEach((X)=>{let Y=R.props[X.id].houses;if(Y>0){if(K+=Y,R.props[X.id].houses=0,Z0)Z0.triggerHouseDemolish(X.id)}}),J=K*Math.floor(Z.houseCost/2),$.money+=J,FN(),i6(Q,`+ℳ ${J}`,"gain"),e0("OBRA",`<b>${i($.name)}</b> liquida los edificios del grupo ${H8[Z.group].name} por falta de casas en Banca (+${y0(J)}).`)}else{if(R.props[Q].houses--,J=Math.floor(Z.houseCost/2),$.money+=J,FN(),Z0)Z0.triggerHouseDemolish(Q);i6(Q,`+ℳ ${J}`,"gain"),e0("OBRA",`<b>${i($.name)}</b> vende una casa en <b>${Z.name}</b> (+${y0(J)}).`)}r0(),b8()}function cN(Q){if(l&&l.isGuest()){if(A9())l.sendAction("mortgage",{tileId:Q});return}if(!A9())return;let $=x8();if(!$||!DK($.id,Q))return;R.props[Q].mortgaged=!0;let Z=i9(l0[Q]);if($.money+=Z,ON(),Z0)Z0.triggerMortgageFlip(Q,!0);i6(Q,`HIPOTECADA +ℳ ${Z}`,"info"),e0("BANCA",`<b>${i($.name)}</b> hipoteca <b>${l0[Q].name}</b> (+${y0(Z)}).`),r0(),b8()}function sN(Q){if(l&&l.isGuest()){if(X$())l.sendAction("unmortgage",{tileId:Q});return}if(!X$())return;let $=x8();if(!$)return;let Z=R.props[Q],J=l0[Q];if(!J||!Z)return;let K=LK(J);if(Z.owner!==$.id||!Z.mortgaged||$.money<K)return;if($.money-=K,Z.mortgaged=!1,ON(),Z0)Z0.triggerMortgageFlip(Q,!1);i6(Q,`LIBRE -ℳ ${K}`,"loss"),e0("BANCA",`<b>${i($.name)}</b> deshipoteca <b>${J.name}</b> (-${y0(K)}).`),r0(),b8()}function nN(Q){if(!R)return;let $=l0[Q];if(!$)return;let Z=document.getElementById("tile-modal-content");if($.type==="property"||$.type==="station"||$.type==="utility"){let J=R.props[$.id],K=J.owner!==null?R.players[J.owner]:null,X=x8(),Y=!!(X&&K&&K.id===X.id&&A9()),W="";if(Y){let U=X$(),q=U&&RK(X.id,$.id),N=kK(X.id,$.id),F=DK(X.id,$.id),H=LK($),G=U&&J.mortgaged&&X.money>=H,V=J.houses===4?"Hotel":"Casa";W=`
        <div class="mp-prop-actions">
          ${$.type==="property"?`
            <button onclick="window.app.buildHouse(${$.id}); window.app.inspect(${$.id});" ${q?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${z6.plus} ${V} (ℳ ${$.houseCost})</button>
            <button onclick="window.app.sellHouse(${$.id}); window.app.inspect(${$.id});" ${N?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${z6.minus} Vender</button>
          `:""}
          ${!J.mortgaged?`
            <button onclick="window.app.mortgage(${$.id}); window.app.inspect(${$.id});" ${F?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${i9($)})</button>
          `:`
            <button onclick="window.app.unmortgage(${$.id}); window.app.inspect(${$.id});" ${G?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${H})</button>
          `}
        </div>
      `}Z.innerHTML=`
      ${XY($,J,K)}
      <div class="mp-buy-tray">
        ${W}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
      </div>
    `}else{let J={go:"Plaza de la Constitución (Ayuntamiento). Cobra ℳ 200 cada vez que pases o caigas aquí.",jail:"IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura: sal sacando dobles, pagando ℳ 50 o con un justificante.",parking:"Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos y multas.",gojail:"Te mandan directo a Jefatura del IES Gonzalo Nazareno sin cobrar la Salida.",chance:"Roba una carta de Suerte nazarena.",chest:"Roba una carta de Caja Nazarena.",tax:`Impuesto municipal de Dos Hermanas: ${y0($.amount)}.`,festivity:`¡Romería de Valme! Cobras +${y0($.bonus)} de celebración.`},K={go:z6.bank,jail:z6.jail,parking:z6.park,gojail:z6.warning,chance:z6.question,chest:z6.chest,tax:z6.bank,festivity:z6.star}[$.type]||z6.star;Z.innerHTML=`
      <div class="mp-modal-shell">
        <div class="mp-modal-head">
          <h3 class="mp-modal-title">${K} <span>${i($.name)}</span></h3>
        </div>
        <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
          <p style="margin:0;font-size:13px;font-weight:600;line-height:1.5;color:#f1f5f9;">${J[$.type]||""}</p>
          <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
        </div>
      </div>
    `}document.getElementById("tile-modal").classList.remove("hidden")}function iN(){if(!A9())return;oN(),document.getElementById("props-modal").classList.remove("hidden")}function oN(){if(!R)return;let Q=x8()||w6();if(!Q)return;let $=o8(Q.id),Z=document.getElementById("props-modal-body"),J=X$(),K=A9(),X=`
    <div class="mp-props-bar">
      <div style="display:flex;align-items:center;gap:9px;">
        <div class="mp-token-medallion" style="background:${Q.color};width:30px;height:30px;">${c8(Q.tokenId)}</div>
        <div>
          <div style="font-size:13px;font-weight:900;color:#ffffff;">${i(Q.name)}</div>
          <div style="font-size:11px;font-weight:700;color:rgba(226,236,245,0.74);">${$.length} escrituras en cartera</div>
        </div>
      </div>
      <div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${y0(Q.money)}</div>
    </div>
  `;if($.length===0){Z.innerHTML=`
      ${X}
      <div style="padding:36px 20px;text-align:center;color:rgba(226,236,245,0.78);font-size:13px;font-weight:700;">
        Todavía no tienes escrituras. Compra calles de Dos Hermanas o estaciones nocturnas (Privé, La B3, Club Kristal) al caer en ellas.
      </div>
    `;return}let Y=e1.map((W)=>{let U=$.filter((G)=>l0[G].group===W);if(!U.length)return"";let q=B8(W),N=H8[W],F=U.length===q.length&&W!=="utility"&&W!=="station",H=U.map((G)=>{let V=l0[G],k=R.props[G],z=J&&RK(Q.id,G),E=K&&kK(Q.id,G),_=K&&DK(Q.id,G),I=LK(V),P=J&&k.mortgaged&&Q.money>=I,A=k.houses===4?"Hotel":"Casa",C=V.type==="utility"?`${QY(Q.id)>=2?10:4} × dados`:y0(AN(V,7)),L=k.houses===5?`<span class="mp-hotel-chip" title="Hotel">${z6.hotel}</span>`:k.houses>0?Array(k.houses).fill(`<span class="mp-house-chip" title="Casa">${z6.house}</span>`).join(""):"";return`
        <div class="mp-prop-card ${k.mortgaged?"is-mortgaged":""}">
          <div class="mp-prop-card-top" style="background:${N.bg};color:${N.text};">
            <span class="mp-prop-card-name">${i(V.name)}</span>
            <span class="mp-houses-pips">${L}</span>
          </div>
          <div class="mp-prop-card-body">
            <div class="mp-prop-rent-line">
              <span>${k.mortgaged?'<span class="mp-mort-stamp">Hipotecada</span>':"Alquiler actual"}</span>
              <b>${k.mortgaged?"ℳ 0":C}</b>
            </div>
            <div class="mp-prop-actions">
              ${V.type==="property"?`
                <button onclick="window.app.buildHouse(${G}); window.app.renderProps();" ${z?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm">${z6.plus} ${A} (ℳ ${V.houseCost})</button>
                <button onclick="window.app.sellHouse(${G}); window.app.renderProps();" ${E?"":"disabled"} class="mp-btn mp-btn-gold mp-btn-sm">${z6.minus} Vender</button>
              `:""}
              ${!k.mortgaged?`
                <button onclick="window.app.mortgage(${G}); window.app.renderProps();" ${_?"":"disabled"} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${i9(V)})</button>
              `:`
                <button onclick="window.app.unmortgage(${G}); window.app.renderProps();" ${P?"":"disabled"} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${I})</button>
              `}
            </div>
          </div>
        </div>
      `}).join("");return`
      <div>
        <div class="mp-prop-group-head">
          <div class="mp-prop-group-title">
            <span class="mp-prop-group-swatch" style="background:${N.bg}"></span>
            <span>${N.name} (${U.length}/${q.length})</span>
          </div>
          ${F?'<span class="mp-monopoly-tag">Monopolio completo</span>':""}
        </div>
        <div class="mp-props-grid">${H}</div>
      </div>
    `}).join("");Z.innerHTML=`${X}<div class="mp-props-body mp-scroll">${Y}</div>`}function GZ(Q){return o8(Q).filter(($)=>{let Z=l0[$];return Z.type!=="property"||!B8(Z.group).some((J)=>R.props[J.id].houses>0)})}function q7(Q){if(typeof Q==="boolean")return Q?1:0;let $=Number(Q);if(!Number.isFinite($)||$<=0)return 0;return Math.floor($)}function eQ(){if(V0&&V0.initiatorId!==void 0)return R.players[V0.initiatorId];return w6()}function MK(Q){if(!R||!Q)return{ok:!1,error:"No hay trato activo."};if(R.phase==="MOVING"||R.phase==="GAME_OVER"||A0)return{ok:!1,error:"No se puede negociar en este momento."};let $=R.players[Q.initiatorId],Z=R.players[Q.partnerId];if(!$||!Z||$.id===Z.id||$.bankrupt||Z.bankrupt)return{ok:!1,error:"Jugadores no válidos para el trato."};let{offMoney:J,reqMoney:K}=Q;if(!Number.isFinite(J)||!Number.isFinite(K)||J<0||K<0||Math.floor(J)!==J||Math.floor(K)!==K)return{ok:!1,error:"Cantidad de efectivo no válida."};if(J>$.money)return{ok:!1,error:`${$.name} no tiene suficiente efectivo.`};if(K>Z.money)return{ok:!1,error:`${Z.name} no tiene suficiente efectivo.`};S7($),S7(Z);let X=q7(Q.offJail),Y=q7(Q.reqJail);if(X>$.jailCards)return{ok:!1,error:`${$.name} no tiene suficientes justificantes.`};if(Y>Z.jailCards)return{ok:!1,error:`${Z.name} no tiene suficientes justificantes.`};let W=Q.offProps instanceof Set?Q.offProps:new Set(Q.offProps||[]),U=Q.reqProps instanceof Set?Q.reqProps:new Set(Q.reqProps||[]);for(let V of W){let k=l0[V],z=R.props[V];if(!k||!z||z.owner!==$.id)return{ok:!1,error:"Alguna escritura ofrecida ya no pertenece al jugador."};if(k.type==="property"&&B8(k.group).some((E)=>R.props[E.id].houses>0))return{ok:!1,error:"No se pueden negociar calles en grupos con casas."};if(U.has(V))return{ok:!1,error:"Escritura duplicada en el trato."}}for(let V of U){let k=l0[V],z=R.props[V];if(!k||!z||z.owner!==Z.id)return{ok:!1,error:"Alguna escritura solicitada ya no pertenece al jugador."};if(k.type==="property"&&B8(k.group).some((E)=>R.props[E.id].houses>0))return{ok:!1,error:"No se pueden negociar calles en grupos con casas."}}let q=W.size>0||U.size>0,N=X>0||Y>0,F=J>0||K>0;if(!q&&!N&&!F)return{ok:!1,error:"Selecciona dinero o alguna escritura para negociar."};if(!q&&!N&&J===K)return{ok:!1,error:"Un intercambio de efectivo idéntico no tiene efecto."};let H=[...U].reduce((V,k)=>V+(R.props[k].mortgaged?K$(l0[k]):0),0),G=[...W].reduce((V,k)=>V+(R.props[k].mortgaged?K$(l0[k]):0),0);if($.money-J+K<H)return{ok:!1,error:`${$.name} necesita ${y0(H)} para la tasa del 10% por hipotecas.`};if(Z.money+J-K<G)return{ok:!1,error:`${Z.name} necesita ${y0(G)} para la tasa del 10% por hipotecas.`};return{ok:!0,cur:$,partner:Z,offM:J,reqM:K,offJail:X,reqJail:Y,offProps:W,reqProps:U,feeForInitiator:H,feeForPartner:G}}function aN(Q=null){if(!R)return;let $=w6();if(!$||!H6($)||A0||Y6||F6)return;if(R.phase!=="PRE_ROLL"&&R.phase!=="POST_ROLL")return;let Z=R.players.filter((K)=>!K.bankrupt&&K.id!==$.id);if(!Z.length)return;let J=Z.find((K)=>K.id===Q)||Z[0];rN(J.id,$.id,!1),$9(),document.getElementById("trade-modal").classList.remove("hidden")}function s3(){document.getElementById("trade-modal").classList.add("hidden");let Q=V0&&V0.onCloseCallback;if(V0=null,Q)Q()}function rN(Q,$=void 0,Z=!0){let J=V0?V0.onCloseCallback:null,K=Z&&V0?!!V0.lockedPartner:!1,X=$!==void 0?$:V0&&V0.initiatorId!==void 0?V0.initiatorId:w6().id;V0={partnerId:Q,initiatorId:X,lockedPartner:K,offMoney:0,reqMoney:0,offProps:new Set,reqProps:new Set,offJail:0,reqJail:0,confirmMode:!1,error:"",onCloseCallback:J}}function qY(){let Q=eQ(),$=R.players[V0.partnerId],Z=!!($&&$.isBot),J=(N,F,H,G)=>{let V=B8(F);return V.length>0&&V.every((k)=>{if(G.has(k.id))return!1;return R.props[k.id].owner===N||H.has(k.id)})},K=0;for(let N of V0.offProps){let F=l0[N],H=R.props[N];if(!F||!H)continue;let G=H.mortgaged?Math.max(0,Math.round(F.price*0.45)-K$(F)):Math.round(F.price*1.1);if(Z&&!H.mortgaged&&F.type==="property"&&!T7($.id,F.group)&&J($.id,F.group,V0.offProps,V0.reqProps))G+=Math.round(F.price*0.25);K+=G}let X=0;for(let N of V0.reqProps){let F=l0[N],H=R.props[N];if(!F||!H)continue;let G=H.mortgaged?Math.round(F.price*0.45):Math.round(F.price*1.1);if(Z&&F.type==="property"){if(T7($.id,F.group))G+=Math.round(F.price*0.6);else if(!T7(Q.id,F.group)&&J(Q.id,F.group,V0.reqProps,V0.offProps))G+=Math.round(F.price*0.4)}X+=G}let Y=Math.min(q7(V0.offJail),Q?Q.jailCards:0),W=Math.min(q7(V0.reqJail),$?$.jailCards:0),U=V0.offMoney+K+Y*50,q=V0.reqMoney+X+W*50;return{offTotal:U,reqTotal:q}}function VN(Q,$,Z,J,K,X){let Y=Q==="off",W=q7(K),U=X.length?X.map((N)=>{let F=l0[N],H=R.props[N],G=H8[F.group],V=J.has(N);return`
          <button type="button" onclick="window.app.tradeToggleProp('${Q}', ${N})" class="mp-mini-deed ${V?"selected":""}">
            <div class="mp-mini-deed-bar" style="background:${G.bg};color:${G.text};">
              <span>${F.type==="station"?"VIP":F.type==="utility"?"SERV.":G.name.slice(0,6)}</span>
            </div>
            <div class="mp-mini-deed-check">${z6.check}</div>
            <div class="mp-mini-deed-body">
              <div class="mp-mini-deed-name">${i(F.name)}</div>
              <div class="mp-mini-deed-price">
                <span>${y0(F.price)}</span>
                ${H.mortgaged?'<span class="mp-mort-stamp">Hip.</span>':""}
              </div>
            </div>
          </button>
        `}).join(""):'<div style="grid-column:1/-1;padding:18px 8px;text-align:center;font-size:11.5px;font-weight:700;color:#8c9aab;">Sin escrituras negociables</div>',q=$.jailCards>0?`
    <button type="button" onclick="window.app.tradeToggleJail('${Q}')" class="mp-jail-toggle ${W>0?"selected":""}">
      <span style="display:inline-flex;align-items:center;gap:6px;">${z6.ticket} Justificante IES (${$.jailCards})</span>
      <span>${W>0?$.jailCards>1?`×${W} incl.`:"Incluido":"Añadir"}</span>
    </button>
  `:"";return`
    <div class="mp-trade-side">
      <div class="mp-trade-side-head" style="background:${$.color}">
        <div>
          <div class="mp-trade-side-title">${Y?"Tú ofreces":"Pides a"}</div>
          <div class="mp-trade-side-player">${i($.name)}</div>
        </div>
        <div class="mp-trade-side-cash">${y0($.money)}</div>
      </div>
      <div class="mp-trade-side-body">
        <div class="mp-cash-box">
          <div class="mp-cash-top">
            <span class="mp-cash-label">Efectivo</span>
            <div class="mp-cash-input-wrap">
              <span class="mp-cash-euro" style="margin-left:0;margin-right:3px;">ℳ</span>
              <input type="number" min="0" max="${$.money}" value="${Z}"
                onchange="window.app.tradeSetMoney('${Q}', Number(this.value))"
                class="mp-cash-input" />
            </div>
          </div>
          <input type="range" min="0" max="${$.money}" step="10" value="${Z}"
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
        ${q}
        <div>
          <div class="mp-section-label" style="margin-bottom:6px;">Escrituras (${J.size} selec.)</div>
          <div class="mp-trade-deeds-grid mp-scroll">${U}</div>
        </div>
      </div>
    </div>
  `}function $9(){if(!V0||!R)return;let Q=eQ(),$=R.players.filter((k)=>!k.bankrupt&&k.id!==Q.id),Z=R.players[V0.partnerId]||$[0];if(!Z)return;V0.partnerId=Z.id;let J=document.getElementById("trade-modal-body"),K=q7(V0.offJail),X=q7(V0.reqJail);if(V0.confirmMode){let k=[...V0.offProps].map((E)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${H8[l0[E].group].bg};"></span>${i(l0[E].name)}</span>`).join(""),z=[...V0.reqProps].map((E)=>`<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${H8[l0[E].group].bg};"></span>${i(l0[E].name)}</span>`).join("");J.innerHTML=`
      <div style="padding:20px 18px;display:flex;flex-direction:column;gap:14px;">
        <div style="text-align:center;">
          <div style="font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:#fde047;">Decisión de ${i(Z.name)}</div>
          <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#ffffff;margin-top:2px;">
            ${i(Q.name)} te propone este intercambio
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
          <div class="mp-rules-box">
            <div class="mp-section-label">${i(Q.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${y0(V0.offMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${k||'<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${K>0?`<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ ${K} Justificante${K>1?"s":""} IES Gonzalo Nazareno</div>`:""}
          </div>
          <div class="mp-rules-box">
            <div class="mp-section-label">${i(Z.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${y0(V0.reqMoney)}</div>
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
    `;return}let Y=GZ(Q.id),W=GZ(Z.id),{offTotal:U,reqTotal:q}=qY(),N=V0.offMoney>0||V0.reqMoney>0||V0.offProps.size>0||V0.reqProps.size>0||K>0||X>0,F="neutral",H="Añade efectivo o escrituras";if(N)if(Z.isBot)if(q===0&&U>0)F="good",H=`${i(Z.name)} acepta el trato`;else if(U>=q*0.95)F="good",H=`Trato justo · ${i(Z.name)} aceptará`;else if(U>=q*0.78)F="warn",H="Un poco corto · Añade algo más";else F="bad",H=`${i(Z.name)} lo rechazará`;else F="good",H=`Listo para enviar a ${i(Z.name)}`;let V=(V0.lockedPartner?[Z]:$).map((k)=>`
    <button type="button" ${V0.lockedPartner?"disabled":""} onclick="window.app.tradeSelectPartner(${k.id})" class="mp-partner-tab ${k.id===Z.id?"active":""}">
      <div class="mp-token-medallion" style="background:${k.color}">${c8(k.tokenId)}</div>
      <div class="mp-partner-tab-info">
        <div class="mp-partner-tab-name">${i(k.name)}</div>
        <div class="mp-partner-tab-sub">${y0(k.money)} · ${o8(k.id).length} prop.</div>
      </div>
    </button>
  `).join("");J.innerHTML=`
    <div class="mp-trade-partners mp-scroll">
      <span class="mp-trade-partner-label">Negociar con</span>
      ${V}
    </div>

    <div class="mp-trade-grid mp-scroll">
      ${VN("off",Q,V0.offMoney,V0.offProps,K,Y)}

      <div class="mp-trade-center">
        <div class="mp-trade-arrows">${z6.trade}</div>
        <div class="mp-trade-val-card">
          <div class="mp-trade-val-row"><span>Ofreces</span><b>${y0(U)}</b></div>
          <div class="mp-trade-val-row"><span>Pides</span><b>${y0(q)}</b></div>
          <div class="mp-trade-mood ${F}">${H}</div>
        </div>
      </div>

      ${VN("req",Z,V0.reqMoney,V0.reqProps,X,W)}
    </div>

    <div class="mp-trade-footer">
      <div class="mp-trade-error">${i(V0.error||"")}</div>
      <div style="display:flex;gap:8px;margin-left:auto;">
        <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-ivory">Cancelar</button>
        <button type="button" onclick="window.app.proposeTrade()" ${N?"":"disabled"} class="mp-btn mp-btn-green">${z6.trade} Proponer trato</button>
      </div>
    </div>
  `}function n3(){if(!V0)return;let Q=MK(V0);if(!Q.ok){V0.error=Q.error,$9();return}let{cur:$,partner:Z,offM:J,reqM:K,offJail:X,reqJail:Y,offProps:W,reqProps:U,feeForPartner:q}=Q;if(l&&l.isGuest()){if(!H6($))return;l.sendAction("proposeTrade",{initiatorId:$.id,partnerId:Z.id,offMoney:J,reqMoney:K,offProps:[...W],reqProps:[...U],offJail:X,reqJail:Y}),document.getElementById("trade-modal").classList.add("hidden"),V0=null,Q9(`Oferta enviada a ${Z.name}`);return}let{offTotal:N,reqTotal:F}=qY();if(Z.isBot){if(K>J&&Z.money+J-K-q<120){V0.error=`${Z.name} rechaza el trato: necesita conservar liquidez.`,$9();return}if(N<F*0.95){V0.error=`${Z.name} rechaza el trato: considera que pierde valor.`,$9();return}_K()}else if(l&&l.isHost()&&Z.onlineClientId){if(Z.onlineConnected===!1){V0.error=`${Z.name} está desconectado ahora mismo.`,$9();return}F6={initiatorId:$.id,partnerId:Z.id,offMoney:J,reqMoney:K,offProps:[...W],reqProps:[...U],offJail:X,reqJail:Y,onCloseCallback:V0.onCloseCallback||null},document.getElementById("trade-modal").classList.add("hidden"),V0=null,p6(`<b>${i($.name)}</b> envía una oferta de trato a <b>${i(Z.name)}</b>...`),r0()}else V0.error="",V0.confirmMode=!0,$9()}function _K(){if(!V0)return;let Q=MK(V0);if(!Q.ok){V0.error=Q.error,V0.confirmMode=!1,$9();return}let{cur:$,partner:Z,offM:J,reqM:K,offJail:X,reqJail:Y,offProps:W,reqProps:U,feeForInitiator:q,feeForPartner:N}=Q;$.money=$.money-J+K-q,Z.money=Z.money+J-K-N;let F=[...W,...U],H=[...W],G=[...U];H.forEach((z)=>{R.props[z].owner=Z.id}),G.forEach((z)=>{R.props[z].owner=$.id});for(let z=0;z<X;z++){$.jailCards--,Z.jailCards++;let E=$.jailCardDecks.pop()||"chance";Z.jailCardDecks.push(E)}for(let z=0;z<Y;z++){Z.jailCards--,$.jailCards++;let E=Z.jailCardDecks.pop()||"chance";$.jailCardDecks.push(E)}if(a9(),J>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos($.id),Z0.getPlayerWorldPos(Z.id),7,2278750);if(K>0)Z0.spawnMoneyTransfer(Z0.getPlayerWorldPos(Z.id),Z0.getPlayerWorldPos($.id),7,2278750);if(F.forEach((z,E)=>Z0.bounceTile(z,E*0.1)),I8("Negociación","¡TRATO CERRADO!",`${$.name} y ${Z.name} sellan el acuerdo`,$.color),e0("TRATO",`Acuerdo cerrado entre <b>${i($.name)}</b> y <b>${i(Z.name)}</b>.`),q>0)e0("BANCA",`<b>${i($.name)}</b> paga tasa del 10% (${y0(q)}) por hipotecas recibidas.`);if(N>0)e0("BANCA",`<b>${i(Z.name)}</b> paga tasa del 10% (${y0(N)}) por hipotecas recibidas.`);p6(`Trato cerrado entre <b>${i($.name)}</b> y <b>${i(Z.name)}</b>`);let V=V0.onCloseCallback;document.getElementById("trade-modal").classList.add("hidden"),V0=null,r0();let k=new Set;if(H.forEach((z)=>{let E=l0[z],_=`${Z.id}:${E.group}`;if(E.type==="property"&&!k.has(_))k.add(_),qQ(Z,E)}),G.forEach((z)=>{let E=l0[z],_=`${$.id}:${E.group}`;if(E.type==="property"&&!k.has(_))k.add(_),qQ($,E)}),b8(),V)V()}function b8(){if(!R||!R.options||!R.options.autosave)return;if(R.phase==="GAME_OVER"||R.phase==="MOVING"||R.phase==="DEBT")return;try{let Q={version:1,savedAt:Date.now(),theme:Y$,state:{...R,pendingDebt:null}};localStorage.setItem(t1,JSON.stringify(Q))}catch(Q){}}function i3(Q){if(!Q||typeof Q!=="object")return!1;if(!Array.isArray(Q.players)||Q.players.length<2||Q.players.length>4)return!1;if(!Number.isInteger(Q.turnIndex)||Q.turnIndex<0||Q.turnIndex>=Q.players.length)return!1;if(Q.phase==="GAME_OVER")return!1;if(!Q.props||typeof Q.props!=="object")return!1;let $=0;for(let Z=0;Z<Q.players.length;Z++){let J=Q.players[Z];if(!J||typeof J!=="object")return!1;if(typeof J.name!=="string")return!1;if(!Number.isFinite(J.money)||J.money<0)return!1;if(!Number.isInteger(J.pos)||J.pos<0||J.pos>39)return!1;let K=J.jailTurns??0,X=J.jailCards??0;if(!Number.isInteger(K)||K<0||K>3)return!1;if(!Number.isInteger(X)||X<0)return!1;if(!J.bankrupt)$++}if($<2)return!1;for(let Z of l0){if(Z.type!=="property"&&Z.type!=="station"&&Z.type!=="utility")continue;let J=Q.props[Z.id];if(!J||typeof J!=="object")return!1;if(J.owner!==null){if(!Number.isInteger(J.owner)||J.owner<0||J.owner>=Q.players.length)return!1;if(Q.players[J.owner].bankrupt)return!1}if(!Number.isInteger(J.houses)||J.houses<0||J.houses>5)return!1;if(Z.type!=="property"&&J.houses!==0)return!1;if(typeof J.mortgaged!=="boolean")return!1;if(J.mortgaged&&J.houses>0)return!1;if(J.owner===null&&(J.houses>0||J.mortgaged))return!1}return!0}function tN(){try{let Q=localStorage.getItem(t1);if(!Q)return null;let $=JSON.parse(Q);if(!$||!i3($.state))return a1(),null;return $}catch(Q){return a1(),null}}function a1(){try{localStorage.removeItem(t1)}catch(Q){}}function o3(){let Q=tN();if(!Q)return;if(EK(),R=Q.state,R.pendingDebt=null,R.phase==="MOVING"||R.phase==="ACTION"||R.phase==="DEBT"||R.phase!=="PRE_ROLL"&&R.phase!=="POST_ROLL")R.phase="POST_ROLL";if(!Array.isArray(R.dice)||R.dice.length!==2||!Number.isInteger(R.dice[0])||R.dice[0]<1||R.dice[0]>6||!Number.isInteger(R.dice[1])||R.dice[1]<1||R.dice[1]>6)R.dice=[5,2];if(!Array.isArray(R.log))R.log=[];if(!Number.isFinite(R.pot)||R.pot<0)R.pot=0;if(!Number.isInteger(R.turnNumber)||R.turnNumber<1)R.turnNumber=1;if(!Number.isInteger(R.doublesCount)||R.doublesCount<0||R.doublesCount>2)R.doublesCount=0;if(!Array.isArray(R.chanceDeck))R.chanceDeck=J$([...e$]);if(!Array.isArray(R.chestDeck))R.chestDeck=J$([...QZ]);if(!R.options)R.options={freeParkingPot:!!R.freeParkingPot,auctions:!1,botTrades:!1,autosave:!0,fastBots:!1,music:!1};if(!R.lastBotTradeTurn)R.lastBotTradeTurn={};if(R.players.forEach((Z,J)=>{Z.id=J,S7(Z)}),R.players[R.turnIndex].bankrupt){let Z=(R.turnIndex+1)%R.players.length,J=0;while(R.players[Z].bankrupt&&J<R.players.length)Z=(Z+1)%R.players.length,J++;R.turnIndex=Z,R.phase="PRE_ROLL"}if(Z9=!!R.options.music,Z9)r1();else VK();if(Q.theme)IK(Q.theme,!1);if(Z0&&typeof Z0.setDieImmediate==="function")Z0.setDieImmediate(0,R.dice[0]),Z0.setDieImmediate(1,R.dice[1]);BK(),R.players.forEach((Z)=>{Z$[Z.id]=Z.money}),j7();let $=w6();if(p6(`Partida recuperada · Turno de <b>${i($.name)}</b>`),r0(),CK("auto"),$.isBot&&!$.bankrupt)if(R.phase==="PRE_ROLL")K9(()=>LZ(),i8(750));else OK()}function n8(){let Q=J9==="host",$=J9==="join";["local","host","join"].forEach((k)=>{let z=document.getElementById(`mode-${k}`);if(z)z.classList.toggle("active",J9===k)});let Z=document.getElementById("online-host-panel"),J=document.getElementById("online-join-panel"),K=document.getElementById("lobby-players-section"),X=document.getElementById("lobby-rules-box"),Y=document.getElementById("btn-start-game"),W=document.getElementById("btn-start-label");if(Z)Z.classList.toggle("hidden",!Q);if(J)J.classList.toggle("hidden",!$);if(K)K.classList.toggle("hidden",$);if(X)X.classList.toggle("hidden",$);if(Y){if(Y.classList.toggle("hidden",$),W)W.textContent=Q?"Empezar partida online":"Empezar partida"}if(Q&&l){let k=document.getElementById("online-room-code");if(k)k.textContent=l.getRoomCode()?`DH-${l.getRoomCode()}`:"DH-····";let z=document.getElementById("online-host-dot"),E=document.getElementById("online-host-status"),_=l.getStatus();if(z)z.className=`mp-online-dot ${_}`;if(E){let I=l.getConnectedCount()+1;E.textContent=_==="open"?`Sala lista · ${I}/${N6.count} jugadores conectados`:l.getStatusMsg()||"Creando sala…"}}if($)UQ();[2,3,4].forEach((k)=>{let z=document.getElementById(`cnt-${k}`);if(z)z.classList.toggle("active",N6.count===k)}),[1000,1500,2000].forEach((k)=>{let z=document.getElementById(`money-${k}`);if(z)z.classList.toggle("active",N6.startMoney===k)});let U=document.getElementById("setup-close-btn");if(U)U.classList.toggle("hidden",!R);let q=Q||$?null:tN(),N=document.getElementById("btn-continue-save"),F=document.getElementById("btn-continue-label");if(N){if(N.classList.toggle("hidden",!q),q&&F){let k=q.state.players[q.state.turnIndex];F.textContent=`Continuar partida (Ronda ${q.state.turnNumber} · ${k?k.name:""})`}}let H=document.getElementById("setup-players"),G=document.activeElement,V=G&&H.contains(G)&&G.classList.contains("mp-lobby-name")?{idx:Number(G.dataset.slotIdx),start:G.selectionStart,end:G.selectionEnd}:null;H.innerHTML="";for(let k=0;k<N6.count;k++){let z=N6.players[k],E=!!(Q&&z.onlineClientId),_=w8[z.colorIdx!==void 0?z.colorIdx:k%w8.length]||w8[0],I=document.createElement("div");I.className="mp-lobby-slot",I.dataset.slotIdx=String(k),I.style.borderColor=_.color;let P=v8[z.tokenIdx]||v8[0],A=v8.map((M,j)=>`
      <button type="button" ${E?"disabled":`onclick="window.app.setToken(${k}, ${j})"`}
        class="mp-token-opt ${z.tokenIdx===j?"active":""}"
        style="background:${_.color}" title="${i(M.label)}" aria-label="${i(M.label)}">
        ${c8(M.id)}
      </button>
    `).join(""),C=w8.map((M,j)=>`
      <button type="button" ${E?"disabled":`onclick="window.app.setColor(${k}, ${j})"`}
        class="mp-color-swatch ${z.colorIdx===j?"active":""}"
        style="background:${M.color}" title="${i(M.label)}" aria-label="${i(M.label)}"></button>
    `).join(""),L=E?`<span class="mp-role-pill ${z.onlineConnected!==!1?"online":"offline"}">${z.onlineConnected!==!1?"Online":"OFF"}</span>`:`<button type="button" onclick="window.app.toggleBot(${k})" class="mp-role-pill ${z.isBot?"":"human"}">${z.isBot?"CPU":"Humano"}</button>`;I.innerHTML=`
      <div class="mp-lobby-slot-top">
        <input type="text" data-slot-idx="${k}" value="${i(z.name)}" ${E?"readonly":`oninput="window.app.setName(${k}, this.value)"`}
          placeholder="Jugador ${k+1}" class="mp-lobby-name" />
        ${L}
      </div>
      <div class="mp-token-head">
        <span class="mp-token-head-k">Peón</span>
        <span class="mp-token-head-v">${i(P.label)}</span>
      </div>
      <div class="mp-token-picker">${A}</div>
      <div class="mp-color-picker">
        <span class="mp-color-label">Color</span>
        <div class="mp-color-dots">${C}</div>
      </div>
    `,H.appendChild(I)}if(V&&Number.isInteger(V.idx)){let k=H.querySelector(`.mp-lobby-name[data-slot-idx="${V.idx}"]`);if(k){k.focus();try{k.setSelectionRange(V.start,V.end)}catch(z){}}}if(Q&&l&&l.isHost())NY()}function eN(){if(R&&R.options){let Q=($,Z)=>{let J=document.getElementById($);if(J)J.checked=!!Z};Q("opt-free-parking",R.options.freeParkingPot),Q("opt-auctions",R.options.auctions),Q("opt-bot-trades",R.options.botTrades),Q("opt-autosave",R.options.autosave),Q("opt-fast-bots",R.options.fastBots),Q("opt-music",Z9)}n8(),document.getElementById("setup-modal").classList.remove("hidden")}function a3(){if(l&&l.isGuest()){Q9("Solo el anfitrión puede empezar la partida.");return}let Q={freeParkingPot:!!document.getElementById("opt-free-parking")?.checked,auctions:!!document.getElementById("opt-auctions")?.checked,botTrades:!!document.getElementById("opt-bot-trades")?.checked,autosave:!!document.getElementById("opt-autosave")?.checked,fastBots:!!document.getElementById("opt-fast-bots")?.checked,music:!!document.getElementById("opt-music")?.checked};EK();let $=N6.players.slice(0,N6.count).map((J)=>({...J,onlineClientId:l&&l.isHost()&&J.onlineClientId?J.onlineClientId:null,onlineConnected:l&&l.isHost()&&J.onlineClientId?J.onlineConnected!==!1:!0}));if(R=T3($,N6.startMoney,Q),Z9=Q.music,Z9)r1();else VK();e0("INICIO",l&&l.isHost()?`Arranca partida online <b>DH-${l.getRoomCode()}</b>. ¡Suerte!`:"Arranca <b>Monopoly Dos Hermanas 3D</b>. Estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>."),BK(),R.players.forEach((J)=>{Z$[J.id]=J.money}),j7();let Z=w6();if(p6(`Turno de <b>${i(Z.name)}</b> — Arrastra para rotar el tablero 3D`),r0(),CK("auto"),b8(),Z.isBot)K9(()=>LZ(),i8(800))}var zN={day:{label:"Tarde",dot:"#38bdf8"},sunset:{label:"Atardecer",dot:"#fb923c"},night:{label:"Noche",dot:"#1e3a8a"},galaxy:{label:"Galaxia",dot:"#7c3aed"}};function IK(Q,$=!0){Y$=Q,Z0.setTheme(Q);let Z=zN[Q]||zN.day,J=document.getElementById("theme-btn-label"),K=document.getElementById("theme-dot");if(J)J.textContent=Z.label;if(K)K.style.background=Z.dot;if(["day","sunset","night","galaxy"].forEach((X)=>{let Y=X===Q,W=document.getElementById(`th-${X}`);if(W)W.classList.toggle("active",Y);let U=document.getElementById(`setup-th-${X}`);if(U)U.classList.toggle("active",Y)}),PK(),$)b8()}function PK(){let Q=document.getElementById("theme-popover"),$=document.getElementById("menu-popover");if(Q)Q.classList.add("hidden");if($)$.classList.add("hidden")}function r3(){let Q=document.getElementById("theme-popover"),$=document.getElementById("menu-popover");if($)$.classList.add("hidden");if(Q)Q.classList.toggle("hidden")}function t3(){let Q=document.getElementById("menu-popover"),$=document.getElementById("theme-popover");if($)$.classList.add("hidden");if(Q)Q.classList.toggle("hidden");j7()}var EN={auto:"Auto",overview:"Tablero",street:"Calle"},s1=["auto","overview","street"];function CK(Q){NK=EN[Q]?Q:"auto";let $=R?w6().pos:0;if(Z0)Z0.setCameraPreset(NK,$);let Z=document.getElementById("cam-btn-label");if(Z)Z.textContent=EN[NK]}function e3(){let Q=(s1.indexOf(NK)+1)%s1.length;CK(s1[Q])}function QF(Q){let $=Q!=="log",Z=document.getElementById("ov-pane-players"),J=document.getElementById("ov-pane-log"),K=document.getElementById("ov-tab-players"),X=document.getElementById("ov-tab-log");if(Z)Z.classList.toggle("hidden",!$);if(J)J.classList.toggle("hidden",$);if(K)K.classList.toggle("active",$);if(X)X.classList.toggle("active",!$)}function $F(Q){if(HZ=typeof Q==="boolean"?Q:!HZ,HZ)QF("players");document.getElementById("mobile-drawer").classList.toggle("hidden",!HZ)}function QR(){qK=!qK,document.getElementById("history-drawer").classList.toggle("hidden",!qK)}var ZF="monopoly_dh_quality_v1",n1=["eco","normal","high"],$R={eco:"Eco",normal:"Normal",high:"Alto"};function j7(){let Q=document.getElementById("menu-quality-badge");if(Q&&Z0){let Y=Z0.quality||"normal";Q.textContent=$R[Y]||"Normal",Q.classList.add("on"),Q.dataset.tier=Y}let $=document.getElementById("menu-sound-ico"),Z=document.getElementById("menu-sound-badge");if($)$.innerHTML=Q$?z6.soundOn:z6.soundOff;if(Z)Z.textContent=Q$?"ON":"OFF",Z.classList.toggle("on",Q$);let J=document.getElementById("menu-music-badge");if(J)J.textContent=Z9?"ON":"OFF",J.classList.toggle("on",Z9);let K=!!(R&&R.options&&R.options.fastBots),X=document.getElementById("menu-fastbots-badge");if(X)X.textContent=K?"x2":"x1",X.classList.toggle("on",K)}function ZR(){if(!Z0)return;let Q=(n1.indexOf(Z0.quality)+1)%n1.length,$=n1[Q];Z0.setQuality($);try{localStorage.setItem(ZF,$)}catch(Z){}j7()}function JR(){if(Z9=!Z9,R&&R.options)R.options.music=Z9;if(Z9)r1();else VK();j7(),b8()}function KR(){if(!R||!R.options)return;R.options.fastBots=!R.options.fastBots,j7(),b8()}document.addEventListener("click",(Q)=>{if(!Q.target.closest(".mp-theme-wrap"))PK()});window.app={roll:ZY,endTurn:mN,payJailFine:yN,useJailCard:fN,retryPayDebt:jN,bankruptcy:wN,openProps:iN,renderProps:oN,openTrade:aN,closeTrade:s3,tradeSelectPartner:(Q)=>{if(!V0||V0.lockedPartner||!R)return;let $=R.players[Q];if(!$||$.bankrupt||$.id===eQ().id)return;rN(Q),$9()},tradeSetMoney:(Q,$)=>{if(!V0||!R)return;let Z=Q==="off"?eQ():R.players[V0.partnerId];if(!Z)return;let J=Number($),K=Number.isFinite(J)?Math.max(0,Math.min(Z.money,Math.round(J))):0;if(Q==="off")V0.offMoney=K;else V0.reqMoney=K;V0.error="",$9()},tradeAddMoney:(Q,$)=>{if(!V0)return;let Z=Q==="off"?V0.offMoney:V0.reqMoney;window.app.tradeSetMoney(Q,Z+$)},tradeToggleProp:(Q,$)=>{if(!V0||!R)return;let Z=Q==="off"?V0.offProps:V0.reqProps;if(Z.has($))Z.delete($);else{let J=Q==="off"?eQ():R.players[V0.partnerId];if(!J||!GZ(J.id).includes($))return;Z.add($)}V0.error="",$9()},tradeToggleJail:(Q)=>{if(!V0||!R)return;let $=Q==="off"?eQ():R.players[V0.partnerId],Z=$?Math.max(0,$.jailCards):0;if(Z===0)return;if(Q==="off")V0.offJail=(q7(V0.offJail)+1)%(Z+1);else V0.reqJail=(q7(V0.reqJail)+1)%(Z+1);V0.error="",$9()},tradeBack:()=>{if(V0)V0.confirmMode=!1,$9()},proposeTrade:n3,commitTrade:_K,auctionBid:WY,auctionFold:xN,auctionSelectHuman:(Q)=>{if(A0)A0.selectedHumanId=Q,W$()},acceptBotOffer:gN,declineBotOffer:pN,counterBotOffer:u3,inspect:nN,buildHouse:lN,sellHouse:dN,mortgage:cN,unmortgage:sN,openSetup:eN,setCount:(Q)=>{let $=Math.max(2,Math.min(4,Number(Q)||2)),Z=N6.players.filter((K,X)=>X>0&&K.onlineClientId).length,J=Math.max(2,1+Z);if($<J){N6.count=J,Q9(`Hay ${1+Z} jugadores conectados (no se puede bajar a ${$})`),n8();return}for(let K=$;K<N6.players.length;K++)if(N6.players[K].onlineClientId){let X=N6.players.findIndex((Y,W)=>W>0&&W<$&&!Y.onlineClientId);if(X!==-1){let Y=N6.players[X];N6.players[X]=N6.players[K],N6.players[K]=Y}}N6.count=$,n8()},setStartMoney:(Q)=>{N6.startMoney=Q,n8()},setToken:(Q,$)=>{N6.players[Q].tokenIdx=$,n8()},setColor:(Q,$)=>{N6.players[Q].colorIdx=$,n8()},setName:(Q,$)=>{if(N6.players[Q].name=$,J9==="host"&&l&&l.isHost())NY()},toggleBot:(Q)=>{N6.players[Q].isBot=!N6.players[Q].isBot,n8()},startNewGame:a3,continueSavedGame:o3,setTheme:IK,toggleThemeMenu:r3,toggleMainMenu:t3,closeMenus:PK,setCam:CK,cycleCam:e3,cycleQuality:ZR,toggleDrawer:$F,setOverviewTab:QF,toggleHistory:QR,toggleMusic:JR,toggleFastBots:KR,toggleSound:()=>{Q$=!Q$,j7()},setLobbyMode:qR,joinOnlineFromInput:NR,copyOnlineInvite:YF,shareOnlineInvite:FR,leaveOnlineRoom:HR,setGuestName:(Q)=>{if(n9.name=String(Q||"").slice(0,20),l&&l.isGuest())l.sendProfile({name:n9.name})},setGuestToken:(Q)=>{if(n9.tokenIdx=Q,UQ(!0),l&&l.isGuest())l.sendProfile({tokenIdx:Q})},setGuestColor:(Q)=>{if(n9.colorIdx=Q,UQ(!0),l&&l.isGuest())l.sendProfile({colorIdx:Q})},guestBuyConfirm:()=>{if(l&&l.isGuest())l.sendAction("buyConfirm")},guestBuyDecline:()=>{if(l&&l.isGuest())l.sendAction("buyDecline")},guestCardOk:()=>{if(l&&l.isGuest())l.sendAction("cardOk")},acceptOnlineTrade:JF,declineOnlineTrade:HY,takeOverDisconnectedPlayer:YR};function H6(Q){if(!Q||Q.isBot||Q.bankrupt)return!1;if(!l||!l.isOnline())return!0;if(l.isHost())return!Q.onlineClientId;return Q.onlineClientId===l.getClientId()}function Q9(Q,$=3200){let Z=document.getElementById("mp-online-toast");if(!Z)return;if(Z.textContent=Q,Z.classList.remove("hidden"),d1)clearTimeout(d1);d1=setTimeout(()=>{Z.classList.add("hidden")},$)}function RZ(Q){if(!l||!l.isHost())return;FK.push(Q)}function XR(Q){if(!Q)return null;return{players:Q.players.map(($)=>({...$,jailCardDecks:Array.isArray($.jailCardDecks)?[...$.jailCardDecks]:[]})),props:Q.props,turnIndex:Q.turnIndex,turnNumber:Q.turnNumber,phase:Q.phase,dice:[...Q.dice],doublesCount:Q.doublesCount,freeParkingPot:Q.freeParkingPot,options:{...Q.options},pot:Q.pot,pendingDebt:Q.pendingDebt?{debtorId:Q.pendingDebt.debtorId,amount:Q.pendingDebt.amount,creditorId:Q.pendingDebt.creditorId,reason:Q.pendingDebt.reason,toPot:Q.pendingDebt.toPot}:null,log:Q.log.slice(0,50)}}function NY(){if(!l||!l.isHost())return;l.broadcast({type:"LOBBY",lobby:{code:l.getRoomCode(),count:N6.count,startMoney:N6.startMoney,theme:Y$,slots:N6.players.slice(0,N6.count).map((Q,$)=>({slotIdx:$,name:Q.name,isBot:Q.isBot,tokenIdx:Q.tokenIdx,colorIdx:Q.colorIdx,onlineClientId:Q.onlineClientId||null,onlineConnected:Q.onlineConnected!==!1}))}})}function FY(){if(!l||!l.isHost()||!R)return;let Q=FK;FK=[];let $={state:XR(R),banner:_N,theme:Y$,activeDecision:Q8?{tileId:Q8.tileId,playerId:Q8.playerId,grantExtraRoll:Q8.grantExtraRoll}:null,activeCard:k8?{deckType:k8.deckType,card:k8.card,playerId:k8.playerId}:null,activeAuction:A0?{tileId:A0.tile.id,currentBid:A0.currentBid,highestBidder:A0.highestBidder,folded:[...A0.folded],timeLeft:A0.timeLeft,maxTime:A0.maxTime}:null,activeBotOffer:Y6?{botId:Y6.botId,humanId:Y6.humanId,reqPropId:Y6.reqPropId,offPropId:Y6.offPropId,offCash:Y6.offCash}:null,activeTradeProposal:F6?{initiatorId:F6.initiatorId,partnerId:F6.partnerId,offMoney:F6.offMoney,reqMoney:F6.reqMoney,offProps:[...F6.offProps],reqProps:[...F6.reqProps],offJail:F6.offJail,reqJail:F6.reqJail}:null,events:Q};l.broadcast({type:"SYNC",snapshot:$}),AK()}function AK(){let Q=document.getElementById("menu-online-section");if(!Q)return;let $=!!(l&&l.isOnline());if(Q.classList.toggle("hidden",!$),!$)return;let Z=document.getElementById("menu-online-code");if(Z)Z.textContent=`DH-${l.getRoomCode()}`;let J=document.getElementById("menu-online-badge");if(J){let X=R?R.players.filter((W)=>!W.isBot&&!W.bankrupt).length:l.getConnectedCount()+1,Y=l.isHost()?l.getConnectedCount()+1:X;J.textContent=l.isHost()?`${Y}/${Math.max(1,X)}`:"Online"}let K=document.getElementById("menu-online-drop-actions");if(K)if(l.isHost()&&R){let X=R.players.filter((Y)=>Y.onlineClientId&&Y.onlineConnected===!1&&!Y.bankrupt);K.innerHTML=X.map((Y)=>`
        <button type="button" onclick="window.app.takeOverDisconnectedPlayer(${Y.id}); window.app.closeMenus();" class="mp-pop-item" style="color:#fde047;">
          <span>Pasar <b>${i(Y.name)}</b> a CPU</span>
        </button>
      `).join("")}else K.innerHTML=""}function YR(Q){if(!l||!l.isHost()||!R)return;let $=R.players[Q];if(!$||$.bankrupt||!$.onlineClientId)return;if($.onlineClientId=null,$.onlineConnected=!1,$.isBot=!0,e0("ONLINE",`<b>${i($.name)}</b> pasa a control de la CPU.`),Q9(`${$.name} ahora es CPU`),r0(),R.turnIndex===$.id&&R.phase==="PRE_ROLL")K9(()=>LZ(),i8(600));else if(R.turnIndex===$.id&&R.phase==="POST_ROLL")OK();else if(R.phase==="ACTION"&&Q8&&Q8.playerId===$.id)Q8.declineFn?.();else if(R.phase==="ACTION"&&k8&&k8.playerId===$.id)k8.applyFn?.();else if(F6&&F6.partnerId===$.id){D8=!0;try{HY()}finally{D8=!1}}}function JF(){if(!F6||!R)return;let Q=F6,$=R.players[Q.partnerId];if(l&&l.isGuest()){if(H6($))l.sendAction("onlineTradeAccept");return}if(!D8&&!H6($))return;F6=null,document.getElementById("bot-offer-modal").classList.add("hidden"),V0={initiatorId:Q.initiatorId,partnerId:Q.partnerId,offMoney:Q.offMoney,reqMoney:Q.reqMoney,offProps:new Set(Q.offProps),reqProps:new Set(Q.reqProps),offJail:Q.offJail,reqJail:Q.reqJail,onCloseCallback:Q.onCloseCallback||null},_K()}function HY(){if(!F6||!R)return;let Q=F6,$=R.players[Q.partnerId];if(l&&l.isGuest()){if(H6($))l.sendAction("onlineTradeDecline");return}if(!D8&&!H6($))return;F6=null,document.getElementById("bot-offer-modal").classList.add("hidden");let Z=R.players[Q.initiatorId];if(e0("TRATO",`<b>${i($.name)}</b> rechaza la oferta de <b>${i(Z.name)}</b>.`),p6(`<b>${i($.name)}</b> rechaza el trato.`),l&&l.isHost()&&Z.onlineClientId)l.sendToClient(Z.onlineClientId,{type:"TOAST",text:`${$.name} rechazó tu trato.`});if(r0(),Q.onCloseCallback)Q.onCloseCallback()}function KF(Q){let $=R.players[Q.initiatorId],Z=R.players[Q.partnerId];if(!$||!Z)return;let J=(Q.offProps||[]).map((X)=>{let Y=l0[X];return`<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${H8[Y.group].bg};"></span>${i(Y.name)}</span>`}).join(""),K=(Q.reqProps||[]).map((X)=>{let Y=l0[X];return`<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${H8[Y.group].bg};"></span>${i(Y.name)}</span>`}).join("");document.getElementById("bot-offer-body").innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;">
      <div class="mp-token-medallion" style="background:${$.color};width:36px;height:36px;">${c8($.tokenId)}</div>
      <div>
        <div style="font-size:15px;font-weight:900;">${i($.name)} te propone un trato</div>
        <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Intercambio online en vivo</div>
      </div>
    </div>
    <div class="mp-offer-grid">
      <div class="mp-offer-box">
        <div class="mp-section-label">${i($.name)} ofrece</div>
        ${Q.offMoney>0?`<div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${y0(Q.offMoney)}</div>`:""}
        ${J}
        ${Q.offJail>0?`<span class="mp-offer-pill">${Q.offJail}× Justificante IES</span>`:""}
      </div>
      <div class="mp-offer-box">
        <div class="mp-section-label">Pide a cambio</div>
        ${Q.reqMoney>0?`<div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${y0(Q.reqMoney)}</div>`:""}
        ${K}
        ${Q.reqJail>0?`<span class="mp-offer-pill">${Q.reqJail}× Justificante IES</span>`:""}
      </div>
    </div>
    <div class="mp-auction-controls">
      <button type="button" onclick="window.app.declineOnlineTrade()" class="mp-btn mp-btn-danger">Rechazar</button>
      <button type="button" onclick="window.app.acceptOnlineTrade()" class="mp-btn mp-btn-green">${z6.check} Aceptar</button>
    </div>
  `,document.getElementById("bot-offer-modal").classList.remove("hidden")}function WR(Q,$,Z){if(!l||!l.isHost()||!R)return;let J=R.players.find((K)=>K.onlineClientId===Q&&!K.bankrupt);if(!J)return;D8=!0;try{switch($){case"roll":if(w6().id===J.id&&R.phase==="PRE_ROLL")ZY();break;case"endTurn":if(w6().id===J.id&&R.phase==="POST_ROLL")mN();break;case"payJailFine":if(w6().id===J.id)yN();break;case"useJailCard":if(w6().id===J.id)fN();break;case"retryPayDebt":if(R.phase==="DEBT"&&R.pendingDebt&&(R.pendingDebt.debtorId??R.turnIndex)===J.id)jN();break;case"bankruptcy":if(R.phase==="DEBT"&&R.pendingDebt&&(R.pendingDebt.debtorId??R.turnIndex)===J.id)wN();break;case"buyConfirm":if(Q8&&Q8.playerId===J.id)Q8.confirmFn?.();break;case"buyDecline":if(Q8&&Q8.playerId===J.id)Q8.declineFn?.();break;case"cardOk":if(k8&&k8.playerId===J.id)k8.applyFn?.();break;case"auctionBid":if(A0&&Number(Z.pid)===J.id)WY(J.id,Number(Z.amount));break;case"auctionFold":if(A0&&Number(Z.pid)===J.id)xN(J.id);break;case"botOfferAccept":if(Y6&&Y6.humanId===J.id)gN();break;case"botOfferDecline":if(Y6&&Y6.humanId===J.id)pN();break;case"onlineTradeAccept":if(F6&&F6.partnerId===J.id)JF();break;case"onlineTradeDecline":if(F6&&F6.partnerId===J.id)HY();break;case"buildHouse":if(x8()?.id===J.id)lN(Number(Z.tileId));break;case"sellHouse":if(x8()?.id===J.id)dN(Number(Z.tileId));break;case"mortgage":if(x8()?.id===J.id)cN(Number(Z.tileId));break;case"unmortgage":if(x8()?.id===J.id)sN(Number(Z.tileId));break;case"proposeTrade":{if(w6().id!==J.id)break;if(R.phase!=="PRE_ROLL"&&R.phase!=="POST_ROLL")break;if(A0||Y6||F6)break;let K={initiatorId:J.id,partnerId:Number(Z.partnerId),offMoney:Number(Z.offMoney)||0,reqMoney:Number(Z.reqMoney)||0,offProps:new Set(Array.isArray(Z.offProps)?Z.offProps.map(Number):[]),reqProps:new Set(Array.isArray(Z.reqProps)?Z.reqProps.map(Number):[]),offJail:Number(Z.offJail)||0,reqJail:Number(Z.reqJail)||0},X=MK(K);if(!X.ok){l.sendToClient(Q,{type:"TOAST",text:X.error});break}let Y=X.partner;if(Y.isBot){let W=V0;V0=K;let{offTotal:U,reqTotal:q}=qY();if(X.reqM>X.offM&&Y.money+X.offM-X.reqM-X.feeForPartner<120||U<q*0.95)V0=W,l.sendToClient(Q,{type:"TOAST",text:`${Y.name} rechaza el trato.`});else _K()}else{if(Y.onlineClientId&&Y.onlineConnected===!1){l.sendToClient(Q,{type:"TOAST",text:`${Y.name} está desconectado.`});break}if(F6={initiatorId:J.id,partnerId:Y.id,offMoney:X.offM,reqMoney:X.reqM,offProps:[...X.offProps],reqProps:[...X.reqProps],offJail:X.offJail,reqJail:X.reqJail,onCloseCallback:null},p6(`<b>${i(J.name)}</b> envía una oferta de trato a <b>${i(Y.name)}</b>...`),H6(Y))zK(),KF(F6);r0()}break}}}finally{D8=!1}}function UR(Q){if(!Q||!Q.state)return;let $=!R||document.getElementById("setup-modal")?.classList.contains("hidden")===!1;if($)EK(),document.getElementById("setup-modal").classList.add("hidden");if(R=Q.state,Q8=Q.activeDecision||null,k8=Q.activeCard||null,Y6=Q.activeBotOffer||null,F6=Q.activeTradeProposal||null,Q.activeAuction)A0={tile:l0[Q.activeAuction.tileId],currentBid:Q.activeAuction.currentBid,highestBidder:Q.activeAuction.highestBidder,folded:new Set(Q.activeAuction.folded||[]),timeLeft:Q.activeAuction.timeLeft,maxTime:Q.activeAuction.maxTime,selectedHumanId:null};else A0=null;if($)BK(),R.players.forEach((Y)=>{Z$[Y.id]=Y.money});if(Q.banner)p6(Q.banner);if(Q.theme&&Q.theme!==Y$)IK(Q.theme,!1);if(Array.isArray(Q.events)&&Z0)Q.events.forEach((Y)=>{if(Y.type==="dice")RN(),Z0.rollDice3D(Y.d1,Y.d2,null,Y.side,Y.spd);else if(Y.type==="jailEscape")a9(),Z0.triggerJailEscape(!!Y.othersInJail);else if(Y.type==="cardDraw")zK(),Z0.triggerCardDraw3D(!!Y.isChance,null);else if(Y.type==="purchase")o9(),Z0.celebratePurchase(Y.tileId,Y.colorHex)});r0(),AK();let Z=document.getElementById("decision-modal");if(Q8&&H6(R.players[Q8.playerId])){let Y=R.players[Q8.playerId],W=l0[Q8.tileId],U=Y.money>=W.price,q=!!(R.options&&R.options.auctions);document.getElementById("decision-content").innerHTML=`
      ${XY(W,null,null)}
      <div class="mp-buy-tray">
        <div class="mp-buy-price-row">
          <div>
            <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Precio de compra</div>
            <div class="mp-buy-price-big">${y0(W.price)}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Tu saldo</div>
            <div style="font-size:13px;font-weight:800;color:${U?"#4ade80":"#f87171"};">
              ${y0(Y.money)} ${U?`→ ${y0(Y.money-W.price)}`:"(Insuficiente)"}
            </div>
          </div>
        </div>
        <div class="mp-buy-actions">
          <button onclick="window.app.guestBuyDecline()" class="mp-btn mp-btn-ivory">${q?"Subastar":"Pasar"}</button>
          <button onclick="window.app.guestBuyConfirm()" ${U?"":"disabled"} class="mp-btn mp-btn-green">Comprar</button>
        </div>
      </div>
    `,Z.classList.remove("hidden")}else Z.classList.add("hidden");let J=document.getElementById("card-modal");if(k8&&H6(R.players[k8.playerId])){let Y=k8.deckType==="chance";document.getElementById("card-content").innerHTML=`
      <div class="mp-event-card ${Y?"chance":"chest"}">
        <div class="mp-event-card-inner">
          <div class="mp-event-emblem">${Y?z6.question:z6.chest}</div>
          <div class="mp-event-kicker">${Y?"Suerte":"Caja Nazarena"}</div>
          <div class="mp-event-text">${i(k8.card.text)}</div>
          <button onclick="window.app.guestCardOk()" class="mp-btn ${Y?"mp-btn-ivory":"mp-btn-green"}" style="width:100%;">Continuar</button>
        </div>
      </div>
    `,J.classList.remove("hidden")}else J.classList.add("hidden");let K=document.getElementById("auction-modal");if(A0)W$(),K.classList.remove("hidden");else K.classList.add("hidden");let X=document.getElementById("bot-offer-modal");if(F6&&H6(R.players[F6.partnerId]))KF(F6);else if(Y6&&H6(R.players[Y6.humanId])){let Y=R.players[Y6.botId],W=l0[Y6.reqPropId],U=H8[W.group],q=Y6.offPropId!==null?l0[Y6.offPropId]:null,N=q?H8[q.group]:null;document.getElementById("bot-offer-body").innerHTML=`
      <div style="display:flex;align-items:center;gap:10px;">
        <div class="mp-token-medallion" style="background:${Y.color};width:36px;height:36px;">${c8(Y.tokenId)}</div>
        <div>
          <div style="font-size:15px;font-weight:900;">${i(Y.name)} quiere negociar contigo</div>
          <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Propuesta directa de intercambio</div>
        </div>
      </div>
      <div class="mp-offer-grid">
        <div class="mp-offer-box">
          <div class="mp-section-label">${i(Y.name)} te ofrece</div>
          ${Y6.offCash>0?`<div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${y0(Y6.offCash)}</div>`:""}
          ${q?`<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${N.bg};"></span>${i(q.name)}</span>`:""}
        </div>
        <div class="mp-offer-box">
          <div class="mp-section-label">A cambio de</div>
          <span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${U.bg};"></span>${i(W.name)} (${y0(W.price)})</span>
        </div>
      </div>
      <div class="mp-auction-controls">
        <button type="button" onclick="window.app.declineBotOffer()" class="mp-btn mp-btn-danger">Rechazar</button>
        <button type="button" onclick="window.app.acceptBotOffer()" class="mp-btn mp-btn-green">${z6.check} Aceptar</button>
      </div>
    `,X.classList.remove("hidden")}else X.classList.add("hidden");if(R.phase==="GAME_OVER"){let Y=R.players.find((W)=>!W.bankrupt);if(Y)document.getElementById("victory-content").innerHTML=`
        <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
          <h2 class="mp-modal-title">${z6.trophy} <span>¡Victoria Nazarena!</span></h2>
        </div>
        <div class="mp-victory-box">
          <div class="mp-victory-crown" style="background:${Y.color}">${c8(Y.tokenId)}</div>
          <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">${i(Y.name)} domina Dos Hermanas</div>
          <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">Termina con <b style="color:#fde047;">${y0(Y.money)}</b> en ${R.turnNumber} rondas.</div>
          <button onclick="window.app.leaveOnlineRoom()" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">Volver al lobby</button>
        </div>
      `,document.getElementById("victory-modal").classList.remove("hidden")}}function XF(){let Q=document.getElementById("online-guest-waiting");if(!Q)return;if(!!(l&&l.isGuest()&&l.getStatus()==="open")){let J=($$&&Array.isArray($$.slots)?$$.slots:[]).map((K)=>`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;">
        <span><span style="display:inline-block;width:8px;height:8px;border-radius:99px;background:${(w8[K.colorIdx]||w8[0]).color};margin-right:6px;"></span>${i(K.name)}</span>
        <span style="color:${K.onlineClientId?"#86efac":"rgba(255,255,255,0.62)"};">${K.slotIdx===0?"Anfitrión":K.onlineClientId?"Online":"CPU"}</span>
      </div>
    `).join("");Q.innerHTML=`<div>Esperando a que el anfitrión empiece la partida…</div>${J}`,Q.classList.remove("hidden")}else Q.classList.add("hidden")}function UQ(Q=!1){let $=document.getElementById("online-join-dot"),Z=document.getElementById("online-join-status"),J=document.getElementById("btn-leave-join"),K=document.getElementById("online-join-form"),X=document.getElementById("online-guest-profile"),Y=!!(l&&l.isGuest()&&l.getStatus()==="open"),W=l?l.getStatus():"idle";if($)$.className=`mp-online-dot ${W}`;if(Z)Z.textContent=l&&l.getStatusMsg()||"Escribe el código que te ha pasado el anfitrión";if(J)J.classList.toggle("hidden",!l||!l.isGuest());if(K)K.classList.toggle("hidden",Y);if(X){let U=document.getElementById("guest-name-input"),q=!!(U&&document.activeElement===U);if(!U||Q&&!q){let N=w8[n9.colorIdx]||w8[0],F=v8[n9.tokenIdx]||v8[0],H=v8.map((V,k)=>`
        <button type="button" onclick="window.app.setGuestToken(${k})"
          class="mp-token-opt ${n9.tokenIdx===k?"active":""}"
          style="background:${N.color}" title="${i(V.label)}">${c8(V.id)}</button>
      `).join(""),G=w8.map((V,k)=>`
        <button type="button" onclick="window.app.setGuestColor(${k})"
          class="mp-color-swatch ${n9.colorIdx===k?"active":""}"
          style="background:${V.color}" title="${i(V.label)}"></button>
      `).join("");X.innerHTML=`
        <div class="mp-lobby-slot" style="border-color:${N.color};">
          <div class="mp-lobby-slot-top">
            <input id="guest-name-input" type="text" value="${i(n9.name)}" oninput="window.app.setGuestName(this.value)" placeholder="Tu nombre" class="mp-lobby-name" />
            <span id="guest-role-pill" class="mp-role-pill ${Y?"online":"human"}">${Y?"Listo":"Tú"}</span>
          </div>
          <div class="mp-token-head"><span class="mp-token-head-k">Tu peón</span><span class="mp-token-head-v">${i(F.label)}</span></div>
          <div class="mp-token-picker">${H}</div>
          <div class="mp-color-picker"><span class="mp-color-label">Color</span><div class="mp-color-dots">${G}</div></div>
        </div>
      `}else{let N=document.getElementById("guest-role-pill");if(N)N.className=`mp-role-pill ${Y?"online":"human"}`,N.textContent=Y?"Listo":"Tú"}}XF()}function GY(Q=null){return l=UN({onStatus:()=>{if(J9==="host")n8();else if(J9==="join")UQ(!1);AK()},onGuestHello:($,Z,J)=>{if(R){let Y=R.players.find((W)=>W.onlineClientId===$);if(Y)return Y.onlineConnected=!0,Q9(`${Y.name} se ha reconectado`),e0("ONLINE",`<b>${i(Y.name)}</b> se ha reconectado.`),r0(),{ok:!0,slotIdx:Y.id};return{ok:!1,error:"La partida ya está empezada."}}let K=N6.players.findIndex((Y,W)=>W>0&&Y.onlineClientId===$);if(K===-1)K=N6.players.findIndex((Y,W)=>W>0&&W<N6.count&&!Y.onlineClientId&&Y.isBot);if(K===-1)K=N6.players.findIndex((Y,W)=>W>0&&W<N6.count&&!Y.onlineClientId);if(K===-1&&N6.count<4)K=N6.count,N6.count++;if(K===-1||K>=4)return{ok:!1,error:"La sala está llena (máx. 4)."};let X=N6.players[K];if(X.onlineClientId=$,X.onlineConnected=!0,X.isBot=!1,J.name)X.name=String(J.name).trim().slice(0,20)||X.name;if(Number.isInteger(J.tokenIdx))X.tokenIdx=Math.max(0,Math.min(v8.length-1,J.tokenIdx));if(Number.isInteger(J.colorIdx))X.colorIdx=Math.max(0,Math.min(w8.length-1,J.colorIdx));return Q9(`${X.name} se ha unido a la sala`),n8(),{ok:!0,slotIdx:K}},onGuestProfile:($,Z)=>{let J=N6.players.findIndex((U)=>U.onlineClientId===$);if(J===-1||R)return;let K=N6.players[J],X=typeof Z.name==="string",Y=Number.isInteger(Z.tokenIdx)||Number.isInteger(Z.colorIdx);if(X)K.name=Z.name.trim().slice(0,20)||`Amigo ${J+1}`;if(Number.isInteger(Z.tokenIdx))K.tokenIdx=Math.max(0,Math.min(v8.length-1,Z.tokenIdx));if(Number.isInteger(Z.colorIdx))K.colorIdx=Math.max(0,Math.min(w8.length-1,Z.colorIdx));let W=document.querySelector(`#setup-players .mp-lobby-slot[data-slot-idx="${J}"]`);if(W&&!Y){let U=W.querySelector(".mp-lobby-name");if(U)U.value=K.name;NY()}else n8()},onGuestDisconnect:($)=>{if(R){let Z=R.players.find((J)=>J.onlineClientId===$);if(Z&&!Z.bankrupt)Z.onlineConnected=!1,Q9(`${Z.name} se desconectó (puedes pasarlo a CPU en Menú)`),e0("ONLINE",`<b>${i(Z.name)}</b> ha perdido la conexión.`),r0()}else{let Z=N6.players.findIndex((J)=>J.onlineClientId===$);if(Z>0)N6.players[Z].onlineClientId=null,N6.players[Z].onlineConnected=!0,N6.players[Z].isBot=!0,n8()}},onGuestAction:WR,onGuestWelcome:()=>{Q9("Conectado a la sala"),UQ(!1)},onLobbySync:($)=>{if($$=$,$&&$.theme&&$.theme!==Y$)IK($.theme,!1);XF()},onGameSync:UR,onAuctionTick:($)=>{if(!A0)return;A0.timeLeft=$;let Z=document.getElementById("auction-timer-txt");if(Z)Z.textContent=`${Math.ceil($)}s`;let J=document.getElementById("auction-timer-fill");if(J)J.style.width=`${Math.max(0,$/(A0.maxTime||8)*100)}%`},onToast:($)=>Q9($),onHostDisconnect:()=>{if(Q9("El anfitrión cerró la sala",5000),R)p6("Conexión perdida con el anfitrión.");UQ()}},Q),l}function qR(Q){if(Q===J9&&(Q!=="host"||l&&l.isHost())){n8();return}if(J9==="host"&&Q!=="host"&&l&&l.isHost())l.leave(),N6.players.forEach(($,Z)=>{if(Z>0&&$.onlineClientId)$.onlineClientId=null,$.isBot=!0});if(J9==="join"&&Q!=="join"&&l&&l.isGuest())l.leave(),$$=null;if(J9=Q,Q==="host"){if(!l)GY();l.hostRoom()}n8()}function NR(){let Q=document.getElementById("online-code-input"),$=rQ(Q?Q.value:"");if(!l)GY();J9="join",l.joinRoom($,n9),UQ()}function YF(){if(!l||!l.getRoomCode())return;let Q=l1(l.getRoomCode());if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(Q).then(()=>Q9("¡Enlace de sala copiado!"),()=>Q9(`Código: DH-${l.getRoomCode()}`));else Q9(`Código: DH-${l.getRoomCode()}`)}function FR(){if(!l||!l.getRoomCode())return;let Q=l.getRoomCode(),$=l1(Q),Z=`¡Únete a mi partida de Monopoly Dos Hermanas 3D! Código: DH-${Q}`;if(navigator.share)navigator.share({title:"Monopoly Dos Hermanas 3D",text:Z,url:$}).catch(()=>{});else{let J=`https://wa.me/?text=${encodeURIComponent(`${Z}
${$}`)}`;try{window.open(J,"_blank","noopener")}catch(K){YF()}}}function HR(){if(l)l.leave();N6.players.forEach((Q,$)=>{if($>0&&Q.onlineClientId)Q.onlineClientId=null,Q.onlineConnected=!0,Q.isBot=!0}),$$=null,J9="local",EK(),R=null,AK(),eN()}GY();var WF=null;try{WF=localStorage.getItem(ZF)}catch(Q){}Z0=new Q1(document.getElementById("canvas-root"),(Q)=>nN(Q),WF);j7();try{let Q=rQ(new URLSearchParams(window.location.search).get("sala"));if(Q&&Q.length>=3){J9="join";let $=document.getElementById("online-code-input");if($)$.value=Q}}catch(Q){}n8();
