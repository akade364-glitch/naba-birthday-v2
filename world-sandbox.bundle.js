var fn=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var hy=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function uy(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function fy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Po(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hg(){let s=Po("canvas");return s.style.display="block",s}function Ua(...s){let e="THREE."+s.shift();Io?Io("log",e,...s):console.log(e,...s)}function ug(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Mt(...s){s=ug(s);let e="THREE."+s.shift();if(Io)Io("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function wt(...s){s=ug(s);let e="THREE."+s.shift();if(Io)Io("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Hi(...s){let e=s.join(" ");e in Cm||(Cm[e]=!0,Mt(...s))}function dg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ts(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ui[s&255]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]+"-"+ui[e&255]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[t&63|128]+ui[t>>8&255]+"-"+ui[t>>16&255]+ui[t>>24&255]+ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]).toLowerCase()}function Dt(s,e,t){return Math.max(e,Math.min(t,s))}function Lf(s,e){return(s%e+e)%e}function py(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function my(s,e,t){return s!==e?(t-s)/(e-s):0}function Ia(s,e,t){return(1-t)*s+t*e}function gy(s,e,t,n){return Ia(s,e,1-Math.exp(-t*n))}function _y(s,e=1){return e-Math.abs(Lf(s,e*2)-e)}function xy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function yy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function My(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ey(s,e){return s+Math.random()*(e-s)}function vy(s){return s*(.5-Math.random())}function Ty(s){s!==void 0&&(Pm=s);let e=Pm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sy(s){return s*Pa}function wy(s){return s*Ir}function by(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Ry(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Il(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ay(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:Mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _u(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Df(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=_u(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Nf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=_u(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function Cy(){let s={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ln&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ln&&(i.r=bo(i.r),i.g=bo(i.g),i.b=bo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?Fa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ri]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:Lm,fromXYZ:Dm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:ln,toXYZ:Lm,fromXYZ:Dm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}function Cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function bd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ch.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}function Id(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function Hd(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Tr.fromArray(s,r);let a=i.x*Math.abs(Tr.x)+i.y*Math.abs(Tr.y)+i.z*Math.abs(Tr.z),l=e.dot(Tr),c=t.dot(Tr),h=n.dot(Tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Gm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ts()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function Cc(s,e,t,n,i,r){Eo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ea.x=r*Eo.x-i*Eo.y,Ea.y=i*Eo.x+r*Eo.y):Ea.copy(Eo),s.copy(e),s.x+=Ea.x,s.y+=Ea.y,s.applyMatrix4(mg)}function qy(s,e,t,n,i,r,o,a){let l;if(e.side===zn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===fs,a),l===null)return null;kc.copy(a),kc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(kc);return c<t.near||c>t.far?null:{distance:c,point:kc.clone(),object:s}}function zc(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Dc),s.getVertexAttribute("position",l,Nc),s.getVertexAttribute("position",c,Fc);let h=qy(s,e,t,n,Dc,Nc,Fc,Jm);if(h){let u=new A;Fo.getBarycoord(Jm,Dc,Nc,Fc,u),i&&(s.getVertexAttribute("uv",a,Uc),s.getVertexAttribute("uv",l,Bc),s.getVertexAttribute("uv",c,Oc),h.uv=new le().addScaledVector(Uc,u.x).addScaledVector(Bc,u.y).addScaledVector(Oc,u.z)),r&&(s.getVertexAttribute("uv1",a,Uc),s.getVertexAttribute("uv1",l,Bc),s.getVertexAttribute("uv1",c,Oc),h.uv1=new le().addScaledVector(Uc,u.x).addScaledVector(Bc,u.y).addScaledVector(Oc,u.z)),o&&(s.getVertexAttribute("normal",a,Ym),s.getVertexAttribute("normal",l,Zm),s.getVertexAttribute("normal",c,Km),h.normal=new A().addScaledVector(Ym,u.x).addScaledVector(Zm,u.y).addScaledVector(Km,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};Fo.getNormal(Dc,Nc,Fc,d.normal),h.face=d,h.barycoord=u}return h}function qc(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(fh.fromBufferAttribute(a,i),ph.fromBufferAttribute(a,r),t.distanceSqToSegment(fh,ph,Zd,o0)>n)return;Zd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Zd);if(!(c<e.near||c>e.far))return{distance:c,point:o0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function h0(s,e,t,n,i,r,o){let a=nf.distanceSqToPoint(s);if(a<t){let l=new A;nf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Ff(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}function f0(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Jy(s,e){let t=1-s;return t*t*e}function $y(s,e){return 2*(1-s)*s*e}function jy(s,e){return s*s*e}function La(s,e,t,n){return Jy(s,e)+$y(s,t)+jy(s,n)}function Qy(s,e){let t=1-s;return t*t*t*e}function eM(s,e){let t=1-s;return 3*t*t*s*e}function tM(s,e){return 3*(1-s)*s*s*e}function nM(s,e){return s*s*s*e}function Da(s,e,t,n,i){return Qy(s,e)+eM(s,t)+tM(s,n)+nM(s,i)}function iM(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=gg(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=lM(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return tl(r,o,t,a,l,c,0),o}function gg(s,e,t,n,i){let r;if(i===yM(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=p0(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=p0(o/n|0,s[o],s[o+1],r);return r&&zo(r,r.next)&&(il(r),r=r.next),r}function Fr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(zo(t,t.next)||An(t.prev,t,t.next)===0)){if(il(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function tl(s,e,t,n,i,r,o){if(!s)return;!o&&r&&fM(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?rM(s,n,i,r):sM(s)){e.push(l.i,s.i,c.i),il(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=oM(Fr(s),e),tl(s,e,t,n,i,r,2)):o===2&&aM(s,e,t,n,i,r):tl(Fr(s),e,t,n,i,r,1);break}}}function sM(s){let e=s.prev,t=s,n=s.next;if(An(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Aa(i,a,r,l,o,c,p.x,p.y)&&An(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rM(s,e,t,n){let i=s.prev,r=s,o=s.next;if(An(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),_=sf(f,p,e,t,n),v=sf(x,m,e,t,n),T=s.prevZ,E=s.nextZ;for(;T&&T.z>=_&&E&&E.z<=v;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==i&&T!==o&&Aa(a,h,l,u,c,d,T.x,T.y)&&An(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=f&&E.x<=x&&E.y>=p&&E.y<=m&&E!==i&&E!==o&&Aa(a,h,l,u,c,d,E.x,E.y)&&An(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=_;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==i&&T!==o&&Aa(a,h,l,u,c,d,T.x,T.y)&&An(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=v;){if(E.x>=f&&E.x<=x&&E.y>=p&&E.y<=m&&E!==i&&E!==o&&Aa(a,h,l,u,c,d,E.x,E.y)&&An(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function oM(s,e){let t=s;do{let n=t.prev,i=t.next.next;!zo(n,i)&&xg(n,t,t.next,i)&&nl(n,i)&&nl(i,n)&&(e.push(n.i,t.i,i.i),il(t),il(t.next),t=s=i),t=t.next}while(t!==s);return Fr(t)}function aM(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gM(o,a)){let l=yg(o,a);o=Fr(o,o.next),l=Fr(l,l.next),tl(o,e,t,n,i,r,0),tl(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function lM(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=gg(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(mM(c))}i.sort(cM);for(let r=0;r<i.length;r++)t=hM(i[r],t);return t}function cM(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function hM(s,e){let t=uM(s,e);if(!t)return e;let n=yg(t,s);return Fr(n,n.next),Fr(t,t.next)}function uM(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(zo(s,t))return t;do{if(zo(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&_g(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);nl(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&dM(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function dM(s,e){return An(s.prev,s,e.prev)<0&&An(e.next,s,s.next)<0}function fM(s,e,t,n){let i=s;do i.z===0&&(i.z=sf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,pM(i)}function pM(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function sf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function mM(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function _g(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Aa(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&_g(s,e,t,n,i,r,o,a)}function gM(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!_M(s,e)&&(nl(s,e)&&nl(e,s)&&xM(s,e)&&(An(s.prev,s,e.prev)||An(s,e.prev,e))||zo(s,e)&&An(s.prev,s,s.next)>0&&An(e.prev,e,e.next)>0)}function An(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function zo(s,e){return s.x===e.x&&s.y===e.y}function xg(s,e,t,n){let i=Jc(An(s,e,t)),r=Jc(An(s,e,n)),o=Jc(An(t,n,s)),a=Jc(An(t,n,e));return!!(i!==r&&o!==a||i===0&&Kc(s,t,e)||r===0&&Kc(s,n,e)||o===0&&Kc(t,s,n)||a===0&&Kc(t,e,n))}function Kc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Jc(s){return s>0?1:s<0?-1:0}function _M(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&xg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function nl(s,e){return An(s.prev,s,s.next)<0?An(s,e,s.next)>=0&&An(s,s.prev,e)>=0:An(s,e,s.prev)<0||An(s,s.next,e)<0}function xM(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function yg(s,e){let t=rf(s.i,s.x,s.y),n=rf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function p0(s,e,t,n){let i=rf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function il(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function rf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yM(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function m0(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function g0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function EM(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Zr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(_0(i))i.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(_0(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function mi(s){let e={};for(let t=0;t<s.length;t++){let n=Zr(s[t]);for(let i in n)e[i]=n[i]}return e}function _0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function vM(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Uf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}function nr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ca(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function wM(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function x0(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function bM(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Mg(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function RM(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function AM(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Mg(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=RM(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function y0(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function M0(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}function CM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Us;case"vector":case"vector2":case"vector3":case"vector4":return lr;case"color":return al;case"quaternion":return Bs;case"bool":case"boolean":return Fs;case"string":return Os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function PM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=CM(s.type);if(s.times===void 0){let n=[],i=[];bM(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Ca(s.settings)&&(t.settings={inTangents:nr(s.settings.inTangents,Float32Array),outTangents:nr(s.settings.outTangents,Float32Array)}),t}function E0(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function IM(){this._document.hidden===!1&&this.reset()}function R0(s,e){return s.distance-e.distance}function df(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)df(r[o],e,t,!0)}}function zM(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function GM(s){Math.abs(s)>65504&&Mt("DataUtils.toHalfFloat(): Value out of range."),s=Dt(s,-65504,65504),As.floatView[0]=s;let e=As.uint32View[0],t=e>>23&511;return As.baseTable[t]+((e&8388607)>>As.shiftTable[t])}function VM(s){let e=s>>10;return As.uint32View[0]=As.mantissaTable[As.offsetTable[e]+(s&1023)]+As.exponentTable[e],As.floatView[0]}function Hf(s,e,t,n){let i=WM(n);switch(t){case Sf:return s*e;case Uh:return s*e/i.components*i.byteLength;case Bh:return s*e/i.components*i.byteLength;case fr:return s*e*2/i.components*i.byteLength;case Oh:return s*e*2/i.components*i.byteLength;case wf:return s*e*3/i.components*i.byteLength;case zi:return s*e*4/i.components*i.byteLength;case Hh:return s*e*4/i.components*i.byteLength;case Tl:case Sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wl:case bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zh:case Vh:return Math.max(s,16)*Math.max(e,8)/4;case kh:case Gh:return Math.max(s,8)*Math.max(e,8)/2;case Wh:case Xh:case Yh:case Zh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qh:case Rl:case Kh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case jh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case eu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case tu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case nu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case iu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case su:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ru:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ou:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case au:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case lu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case cu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case hu:case uu:case du:return Math.ceil(s/4)*Math.ceil(e/4)*16;case fu:case pu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Al:case mu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function WM(s){switch(s){case bi:case Mf:return{byteLength:1,components:1};case Ko:case Ef:case Pn:return{byteLength:2,components:1};case Nh:case Fh:return{byteLength:2,components:4};case Qi:case Dh:case Jn:return{byteLength:4,components:1};case vf:case Tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var hr,$i,A0,pf,C0,Vr,P0,Yo,fs,zn,Wt,zs,ur,tn,mf,gf,I0,Wr,L0,D0,N0,F0,U0,B0,O0,H0,_f,xf,k0,z0,G0,V0,W0,X0,q0,Y0,Z0,nh,ih,sh,Ro,rh,oh,ah,lh,Ih,K0,J0,ps,ml,gl,_l,xl,yl,Xr,Ml,ef,$0,yf,Gs,dr,qr,El,vn,Ti,Ao,Tn,Zo,vl,wn,Lh,ji,bi,Mf,Ef,Ko,Dh,Qi,Jn,Pn,Nh,Fh,Yr,vf,Tf,Sf,wf,zi,hs,ms,Uh,Bh,fr,Oh,Hh,Tl,Sl,wl,bl,kh,zh,Gh,Vh,Wh,Xh,qh,Yh,Zh,Rl,Kh,Jh,$h,jh,Qh,eu,tu,nu,iu,su,ru,ou,au,lu,cu,hu,uu,du,fu,pu,Al,mu,j0,Q0,eg,Cr,Pr,eh,tf,br,Rr,Na,gu,tg,bf,Cl,Jo,ng,Pl,ig,es,Vt,ri,Fa,ln,th,sg,rg,og,ag,Rf,lg,cg,Af,Cf,Pf,If,Oi,Co,dy,Cm,Io,fg,ki,ui,Pm,Pa,Ir,et,le,Ft,A,Sd,Im,It,wd,Lm,Dm,Gt,ao,ch,Py,Lo,Iy,Rd,Zn,rn,hh,kn,Ba,uh,At,lo,qi,Ly,Dy,js,yc,Pi,Nm,Fm,Li,Do,Ny,Um,co,vs,Mc,ga,Fy,Uy,Bm,Om,Hm,km,By,ho,Ad,Cd,Pd,yn,ht,Oy,No,pg,Yi,Er,_e,di,Oa,Lr,Zi,Ts,Ld,Ss,uo,fo,zm,Dd,Nd,Fd,Ud,Bd,Od,Fo,Kn,ws,Ki,Ec,po,mo,go,Qs,er,vr,_a,vc,Tc,Tr,Hy,Wn,Sc,ky,jt,Uo,Bo,Nt,zy,xa,kd,Si,Gy,Bi,zd,_o,Ii,ya,as,wc,bc,qt,Dr,gi,ir,Gd,Vy,Wy,_i,Xy,fi,bn,xo,Ma,yo,Mo,Eo,Ea,mg,Rc,va,Ac,Vm,Vd,Wm,Nn,bs,Wd,Pc,Ic,us,Qt,Xm,Sr,Lc,qm,Dc,Nc,Fc,Ym,Zm,Km,Uc,Bc,Oc,Xd,Hc,Jm,kc,K,Ta,$m,jm,Qm,Sa,Gc,qd,e0,Yd,Ha,Oo,sr,t0,Yy,ka,Ps,vo,n0,Vc,i0,Zy,wa,ba,Xn,wr,Ky,Wc,rr,s0,dh,or,fh,ph,r0,Ra,Xc,Zd,o0,Is,a0,l0,za,Ga,xi,c0,nf,Yc,Zc,pi,Va,pn,Ls,Wa,Xa,Pt,qa,Nr,bt,yi,Ya,Za,Di,Ho,mh,u0,d0,Kd,Jd,$d,Ds,Ka,gh,Ja,_h,$a,ja,Qa,xh,yh,el,ko,of,Ar,sl,MM,Ns,Ur,mn,en,Cn,ar,Vs,TM,SM,Rn,Go,rt,on,rl,Mh,Eh,ds,vh,ol,Th,Sh,wi,Fs,al,Us,wh,Bs,Os,lr,Br,cs,bh,Eg,Ji,Rs,af,Or,To,Rh,ll,Hr,kr,cl,jd,v0,T0,Vo,$c,jc,ls,hl,tr,S0,w0,Yn,lf,ul,cf,si,Hs,hf,zr,ks,Qd,dl,So,wo,Wo,Ah,Gr,Ch,Bf,LM,Of,DM,NM,FM,UM,BM,OM,HM,Qc,uf,_n,Ph,kM,Xo,b0,fl,qo,ff,pl,As,cr,kf=fn(()=>{hr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},A0=0,pf=1,C0=2,Vr=1,P0=2,Yo=3,fs=0,zn=1,Wt=2,zs=0,ur=1,tn=2,mf=3,gf=4,I0=5,Wr=100,L0=101,D0=102,N0=103,F0=104,U0=200,B0=201,O0=202,H0=203,_f=204,xf=205,k0=206,z0=207,G0=208,V0=209,W0=210,X0=211,q0=212,Y0=213,Z0=214,nh=0,ih=1,sh=2,Ro=3,rh=4,oh=5,ah=6,lh=7,Ih=0,K0=1,J0=2,ps=0,ml=1,gl=2,_l=3,xl=4,yl=5,Xr=6,Ml=7,ef="attached",$0="detached",yf=300,Gs=301,dr=302,qr=303,El=304,vn=1e3,Ti=1001,Ao=1002,Tn=1003,Zo=1004,vl=1005,wn=1006,Lh=1007,ji=1008,bi=1009,Mf=1010,Ef=1011,Ko=1012,Dh=1013,Qi=1014,Jn=1015,Pn=1016,Nh=1017,Fh=1018,Yr=1020,vf=35902,Tf=35899,Sf=1021,wf=1022,zi=1023,hs=1026,ms=1027,Uh=1028,Bh=1029,fr=1030,Oh=1031,Hh=1033,Tl=33776,Sl=33777,wl=33778,bl=33779,kh=35840,zh=35841,Gh=35842,Vh=35843,Wh=36196,Xh=37492,qh=37496,Yh=37488,Zh=37489,Rl=37490,Kh=37491,Jh=37808,$h=37809,jh=37810,Qh=37811,eu=37812,tu=37813,nu=37814,iu=37815,su=37816,ru=37817,ou=37818,au=37819,lu=37820,cu=37821,hu=36492,uu=36494,du=36495,fu=36283,pu=36284,Al=36285,mu=36286,j0=2200,Q0=2201,eg=2202,Cr=2300,Pr=2301,eh=2302,tf=2303,br=2400,Rr=2401,Na=2402,gu=2500,tg=2501,bf=0,Cl=1,Jo=2,ng=3200,Pl=0,ig=1,es="",Vt="srgb",ri="srgb-linear",Fa="linear",ln="srgb",th=7680,sg=519,rg=512,og=513,ag=514,Rf=515,lg=516,cg=517,Af=518,Cf=519,Pf=35044,If="300 es",Oi=2e3,Co=2001;dy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dy.Float16Array=Float16Array);Cm={},Io=null;fg={[nh]:nh,[sh]:ah,[rh]:rh,[Ro]:oh,[ih]:ih,[ah]:sh,[lh]:lh,[oh]:Ro},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pm=1234567,Pa=Math.PI/180,Ir=180/Math.PI;et={DEG2RAD:Pa,RAD2DEG:Ir,generateUUID:ts,clamp:Dt,euclideanModulo:Lf,mapLinear:py,inverseLerp:my,lerp:Ia,damp:gy,pingpong:_y,smoothstep:xy,smootherstep:yy,randInt:My,randFloat:Ey,randFloatSpread:vy,seededRandom:Ty,degToRad:Sy,radToDeg:wy,isPowerOfTwo:by,ceilPowerOfTwo:Ry,floorPowerOfTwo:Il,setQuaternionFromProperEuler:Ay,normalize:Nf,denormalize:Df},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);_=Math.sin(_*v)/T,a=Math.sin(a*v)/T,l=l*_+d*a,c=c*_+f*a,h=h*_+p*a,u=u*_+x*a}else{l=l*_+d*a,c=c*_+f*a,h=h*_+p*a,u=u*_+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Im.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Im.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sd=new A,Im=new Ft,It=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],_=i[6],v=i[1],T=i[4],E=i[7],w=i[2],y=i[5],g=i[8];return r[0]=o*x+a*v+l*w,r[3]=o*m+a*T+l*y,r[6]=o*_+a*E+l*g,r[1]=c*x+h*v+u*w,r[4]=c*m+h*T+u*y,r[7]=c*_+h*E+u*g,r[2]=d*x+f*v+p*w,r[5]=d*m+f*T+p*y,r[8]=d*_+f*E+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wd.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wd.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wd=new It,Lm=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dm=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Gt=Cy();ch=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ao===void 0&&(ao=Po("canvas")),ao.width=e.width,ao.height=e.height;let i=ao.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ao}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cs(t[n]/255)*255):t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Py=0,Lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(bd(i[o].image)):r.push(bd(i[o]))}else r=bd(i);n.url=r}return t||(e.images[this.uuid]=n),n}};Iy=0,Rd=new A,Zn=class s extends ki{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ti,i=Ti,r=wn,o=ji,a=zi,l=bi,c=s.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=ts(),this.name="",this.source=new Lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rd).x}get height(){return this.source.getSize(Rd).y}get depth(){return this.source.getSize(Rd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Mt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=yf;Zn.DEFAULT_ANISOTROPY=1;rn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(f+1)/2,w=(_+1)/2,y=(h+d)/4,g=(u+x)/4,M=(p+m)/4;return T>E&&T>w?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=y/n,r=g/n):E>w?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=y/i,r=M/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=g/r,i=M/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hh=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Zn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Lo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends hh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ba=class extends Zn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},uh=class extends Zn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},At=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,x,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=p,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/lo.setFromMatrixColumn(e,0).length(),r=1/lo.setFromMatrixColumn(e,1).length(),o=1/lo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ly,e,Dy)}lookAt(e,t,n){let i=this.elements;return Pi.subVectors(e,t),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),js.crossVectors(n,Pi),js.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),js.crossVectors(n,Pi)),js.normalize(),yc.crossVectors(Pi,js),i[0]=js.x,i[4]=yc.x,i[8]=Pi.x,i[1]=js.y,i[5]=yc.y,i[9]=Pi.y,i[2]=js.z,i[6]=yc.z,i[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],_=n[14],v=n[3],T=n[7],E=n[11],w=n[15],y=i[0],g=i[4],M=i[8],L=i[12],C=i[1],U=i[5],P=i[9],N=i[13],F=i[2],W=i[6],G=i[10],H=i[14],fe=i[3],z=i[7],se=i[11],Se=i[15];return r[0]=o*y+a*C+l*F+c*fe,r[4]=o*g+a*U+l*W+c*z,r[8]=o*M+a*P+l*G+c*se,r[12]=o*L+a*N+l*H+c*Se,r[1]=h*y+u*C+d*F+f*fe,r[5]=h*g+u*U+d*W+f*z,r[9]=h*M+u*P+d*G+f*se,r[13]=h*L+u*N+d*H+f*Se,r[2]=p*y+x*C+m*F+_*fe,r[6]=p*g+x*U+m*W+_*z,r[10]=p*M+x*P+m*G+_*se,r[14]=p*L+x*N+m*H+_*Se,r[3]=v*y+T*C+E*F+w*fe,r[7]=v*g+T*U+E*W+w*z,r[11]=v*M+T*P+E*G+w*se,r[15]=v*L+T*N+E*H+w*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],_=e[15],v=l*f-c*d,T=a*f-c*u,E=a*d-l*u,w=o*f-c*h,y=o*d-l*h,g=o*u-a*h;return t*(x*v-m*T+_*E)-n*(p*v-m*w+_*y)+i*(p*T-x*w+_*g)-r*(p*E-x*y+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],_=e[15],v=t*a-n*o,T=t*l-i*o,E=t*c-r*o,w=n*l-i*a,y=n*c-r*a,g=i*c-r*l,M=h*x-u*p,L=h*m-d*p,C=h*_-f*p,U=u*m-d*x,P=u*_-f*x,N=d*_-f*m,F=v*N-T*P+E*U+w*C-y*L+g*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/F;return e[0]=(a*N-l*P+c*U)*W,e[1]=(i*P-n*N-r*U)*W,e[2]=(x*g-m*y+_*w)*W,e[3]=(d*y-u*g-f*w)*W,e[4]=(l*C-o*N-c*L)*W,e[5]=(t*N-i*C+r*L)*W,e[6]=(m*E-p*g-_*T)*W,e[7]=(h*g-d*E+f*T)*W,e[8]=(o*P-a*C+c*M)*W,e[9]=(n*C-t*P-r*M)*W,e[10]=(p*y-x*E+_*v)*W,e[11]=(u*E-h*y-f*v)*W,e[12]=(a*L-o*U-l*M)*W,e[13]=(t*U-n*L+i*M)*W,e[14]=(x*T-p*w-m*v)*W,e[15]=(h*w-u*T+d*v)*W,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,_=a*u,v=l*c,T=l*h,E=l*u,w=n.x,y=n.y,g=n.z;return i[0]=(1-(x+_))*w,i[1]=(f+E)*w,i[2]=(p-T)*w,i[3]=0,i[4]=(f-E)*y,i[5]=(1-(d+_))*y,i[6]=(m+v)*y,i[7]=0,i[8]=(p+T)*g,i[9]=(m-v)*g,i[10]=(1-(d+x))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=lo.set(i[0],i[1],i[2]).length(),a=lo.set(i[4],i[5],i[6]).length(),l=lo.set(i[8],i[9],i[10]).length();r<0&&(o=-o),qi.copy(this);let c=1/o,h=1/a,u=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,t.setFromRotationMatrix(qi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Oi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Oi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Co)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Oi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Oi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Co)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lo=new A,qi=new At,Ly=new A(0,0,0),Dy=new A(1,1,1),js=new A,yc=new A,Pi=new A,Nm=new At,Fm=new Ft,Li=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fm.setFromEuler(this),this.setFromQuaternion(Fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";Do=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ny=0,Um=new A,co=new Ft,vs=new At,Mc=new A,ga=new A,Fy=new A,Uy=new Ft,Bm=new A(1,0,0),Om=new A(0,1,0),Hm=new A(0,0,1),km={type:"added"},By={type:"removed"},ho={type:"childadded",child:null},Ad={type:"childremoved",child:null},Cd=!0,Pd=!0,yn=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new Li,n=new Ft,i=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new It}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Cd,this.matrixWorldAutoUpdate=Pd,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(Bm,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(Hm,e)}translateOnAxis(e,t){return Um.copy(e).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bm,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(Hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mc.copy(e):Mc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(ga,Mc,this.up):vs.lookAt(Mc,ga,this.up),this.quaternion.setFromRotationMatrix(vs),i&&(vs.extractRotation(i.matrixWorld),co.setFromRotationMatrix(vs),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(km),ho.child=e,this.dispatchEvent(ho),ho.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(By),Ad.child=e,this.dispatchEvent(Ad),Ad.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(km),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,Fy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,Uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pd=e}};yn.DEFAULT_UP=new A(0,1,0);ht=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oy={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Er={h:0,s:0,l:0};_e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Gt.workingColorSpace){if(e=Lf(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Id(o,r,e+1/3),this.g=Id(o,r,e),this.b=Id(o,r,e-1/3)}return Gt.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Mt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=pg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Gt.workingToColorSpace(di.copy(this),e),Math.round(Dt(di.r*255,0,255))*65536+Math.round(Dt(di.g*255,0,255))*256+Math.round(Dt(di.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(di.copy(this),t);let n=di.r,i=di.g,r=di.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=Vt){Gt.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,i=di.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Er),Yi.s===0&&(Yi.h=Er.h),Er.s===0&&(Er.h=Yi.h);let n=Ia(Yi.h,Er.h,t),i=Ia(Yi.s,Er.s,t),r=Ia(Yi.l,Er.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new _e;_e.NAMES=pg;Oa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Lr=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new A,Ts=new A,Ld=new A,Ss=new A,uo=new A,fo=new A,zm=new A,Dd=new A,Nd=new A,Fd=new A,Ud=new rn,Bd=new rn,Od=new rn,Fo=class s{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zi.subVectors(e,t),i.cross(Zi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Zi.subVectors(i,t),Ts.subVectors(n,t),Ld.subVectors(e,t);let o=Zi.dot(Zi),a=Zi.dot(Ts),l=Zi.dot(Ld),c=Ts.dot(Ts),h=Ts.dot(Ld),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ud.setScalar(0),Bd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(e,t),Bd.fromBufferAttribute(e,n),Od.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ud,r.x),o.addScaledVector(Bd,r.y),o.addScaledVector(Od,r.z),o}static isFrontFacing(e,t,n,i){return Zi.subVectors(n,t),Ts.subVectors(e,t),Zi.cross(Ts).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Zi.cross(Ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;uo.subVectors(i,n),fo.subVectors(r,n),Dd.subVectors(e,n);let l=uo.dot(Dd),c=fo.dot(Dd);if(l<=0&&c<=0)return t.copy(n);Nd.subVectors(e,i);let h=uo.dot(Nd),u=fo.dot(Nd);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(uo,o);Fd.subVectors(e,r);let f=uo.dot(Fd),p=fo.dot(Fd);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(fo,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return zm.subVectors(r,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(zm,a);let _=1/(m+x+d);return o=x*_,a=d*_,t.copy(n).addScaledVector(uo,o).addScaledVector(fo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ki):Ki.fromBufferAttribute(r,o),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ec.copy(n.boundingBox)),Ec.applyMatrix4(e.matrixWorld),this.union(Ec)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),vc.subVectors(this.max,_a),po.subVectors(e.a,_a),mo.subVectors(e.b,_a),go.subVectors(e.c,_a),!Hd(Hy,po,mo,go,vc)))return!1;Qs.subVectors(mo,po),er.subVectors(go,mo),vr.subVectors(po,go);let t=[0,-Qs.z,Qs.y,0,-er.z,er.y,0,-vr.z,vr.y,Qs.z,0,-Qs.x,er.z,0,-er.x,vr.z,0,-vr.x,-Qs.y,Qs.x,0,-er.y,er.x,0,-vr.y,vr.x,0];return Hd(t,po,mo,go,vc)?(Tc.crossVectors(Qs,er),t=[Tc.x,Tc.y,Tc.z],Hd(t,po,mo,go,vc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ws=[new A,new A,new A,new A,new A,new A,new A,new A],Ki=new A,Ec=new Kn,po=new A,mo=new A,go=new A,Qs=new A,er=new A,vr=new A,_a=new A,vc=new A,Tc=new A,Tr=new A,Hy=[1,0,0,0,1,0,0,0,1];Wn=new A,Sc=new le,ky=0,jt=class extends ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ky++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?_u(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix3(e),this.setXY(t,Sc.x,Sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix3(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.array)}},Uo=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Bo=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Nt=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zy=new Kn,xa=new A,kd=new A,Si=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zy.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(xa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(kd)),this.expandByPoint(xa.copy(e.center).sub(kd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gy=0,Bi=new At,zd=new yn,_o=new A,Ii=new Kn,ya=new Kn,as=new A,wc=new A,bc=new A,qt=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uy(e)?Bo:Uo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,n){return Bi.makeTranslation(e,t,n),this.applyMatrix4(Bi),this}scale(e,t,n){return Bi.makeScale(e,t,n),this.applyMatrix4(Bi),this}lookAt(e){return zd.lookAt(e),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(wc.addVectors(this.boundingBox.min,Ii.min),bc.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(wc),this.boundingBox.expandByPoint(bc)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(wc.addVectors(Ii.min,ya.min),bc.addVectors(Ii.max,ya.max),Ii.expandByPoint(wc),Ii.expandByPoint(bc)):(Ii.expandByPoint(ya.min),Ii.expandByPoint(ya.max))}Ii.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)as.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(as));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)as.fromBufferAttribute(a,c),l&&(_o.fromBufferAttribute(e,c),as.add(_o)),i=Math.max(i,n.distanceToSquared(as))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new A,l[L]=new A;let h=new A,u=new A,d=new A,f=new le,p=new le,x=new le,m=new A,_=new A;function v(L,C,U){c[L]=c[C]=c[U]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,U),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(P),_.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(P),a[L].add(m),a[C].add(m),a[U].add(m),l[L].add(_),l[C].add(_),l[U].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,C=T.length;L<C;++L){let U=T[L],P=U.start,N=U.count;for(let F=P,W=Math.min(e.count,P+N);F<W;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let E=new A,w=new A,y=new A,g=new A;function M(L){y.fromBufferAttribute(i,L),g.copy(y);let C=a[L];E.copy(C),E.sub(y.multiplyScalar(y.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),w.crossVectors(g,C);let P=w.dot(l[L])<0?-1:1;o.setXYZW(L,E.x,E.y,E.z,P)}for(let L=0,C=n.count;L<C;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)as.fromBufferAttribute(e,t),as.normalize(),e.setXYZ(t,as.x,as.y,as.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let _=0;_<h;_++)d[p++]=c[f++]}return new jt(d,h,u)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pf,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};gi=new A,ir=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?_u(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix4(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.applyNormalMatrix(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.transformDirection(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Df(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.data.array)}},Gd=new A,Vy=new A,Wy=new It,_i=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gd.subVectors(n,t).cross(Vy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Gd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wy.getNormalMatrix(e),i=this.coplanarPoint(Gd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xy=0,fi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=ur,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=xf,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=th,this.stencilZFail=th,this.stencilZPass=th,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Mt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bn=class extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ma=new A,yo=new A,Mo=new A,Eo=new le,Ea=new le,mg=new At,Rc=new A,va=new A,Ac=new A,Vm=new le,Vd=new le,Wm=new le,Nn=class extends yn{constructor(e=new bn){if(super(),this.isSprite=!0,this.type="Sprite",xo===void 0){xo=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dr(t,5);xo.setIndex([0,1,2,0,2,3]),xo.setAttribute("position",new ir(n,3,0,!1)),xo.setAttribute("uv",new ir(n,2,3,!1))}this.geometry=xo,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yo.setFromMatrixScale(this.matrixWorld),mg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yo.multiplyScalar(-Mo.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Cc(Rc.set(-.5,-.5,0),Mo,o,yo,i,r),Cc(va.set(.5,-.5,0),Mo,o,yo,i,r),Cc(Ac.set(.5,.5,0),Mo,o,yo,i,r),Vm.set(0,0),Vd.set(1,0),Wm.set(1,1);let a=e.ray.intersectTriangle(Rc,va,Ac,!1,Ma);if(a===null&&(Cc(va.set(-.5,.5,0),Mo,o,yo,i,r),Vd.set(0,1),a=e.ray.intersectTriangle(Rc,Ac,va,!1,Ma),a===null))return;let l=e.ray.origin.distanceTo(Ma);l<e.near||l>e.far||t.push({distance:l,point:Ma.clone(),uv:Fo.getInterpolation(Ma,Rc,va,Ac,Vm,Vd,Wm,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};bs=new A,Wd=new A,Pc=new A,Ic=new A,us=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Wd.copy(e).add(t).multiplyScalar(.5),Pc.copy(t).sub(e).normalize(),Ic.copy(this.origin).sub(Wd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Pc),a=Ic.dot(this.direction),l=-Ic.dot(Pc),c=Ic.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Wd).addScaledVector(Pc,d),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),i=bs.dot(bs)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,_=n.x-o.x,v=n.y-o.y,T=n.z-o.z,E=Math.abs(l),w=Math.abs(c),y=Math.abs(h),g,M,L,C,U,P,N,F,W,G,H,fe;if(E>=w&&E>=y?(L=l,P=u,W=p,fe=_,l>=0?(g=c,M=h,C=d,U=f,N=x,F=m,G=v,H=T):(g=h,M=c,C=f,U=d,N=m,F=x,G=T,H=v)):w>=y?(L=c,P=d,W=x,fe=v,c>=0?(g=h,M=l,C=f,U=u,N=m,F=p,G=T,H=_):(g=l,M=h,C=u,U=f,N=p,F=m,G=_,H=T)):(L=h,P=f,W=m,fe=T,h>=0?(g=l,M=c,C=u,U=d,N=p,F=x,G=_,H=v):(g=c,M=l,C=d,U=u,N=x,F=p,G=v,H=_)),L===0)return null;let z=g/L,se=M/L,Se=1/L,Ne=C-z*P,he=U-se*P,k=N-z*W,ie=F-se*W,Me=G-z*fe,ae=H-se*fe,pe=Me*ie-ae*k,Fe=Ne*ae-he*Me,mt=k*he-ie*Ne;if(i){if(pe<0||Fe<0||mt<0)return null}else if((pe<0||Fe<0||mt<0)&&(pe>0||Fe>0||mt>0))return null;let Be=pe+Fe+mt;if(Be===0)return null;let Xe=Se*(pe*P+Fe*W+mt*fe);return(Be>0?Xe<0:Xe>0)?null:this.at(Xe/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xm=new At,Sr=new us,Lc=new Si,qm=new A,Dc=new A,Nc=new A,Fc=new A,Ym=new A,Zm=new A,Km=new A,Uc=new le,Bc=new le,Oc=new le,Xd=new rn,Hc=new rn,Jm=new A,kc=new A,K=class extends yn{constructor(e=new qt,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Hc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Xd.fromBufferAttribute(o[c],t),a?Hc.addScaledVector(Xd,u):Hc.addScaledVector(Xd.sub(n),u))}n.add(Hc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(r),Sr.copy(e.ray).recast(e.near),!(Lc.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Lc,qm)===null||Sr.origin.distanceToSquared(qm)>(e.far-e.near)**2))&&(Xm.copy(r).invert(),Sr.copy(e.ray).applyMatrix4(Xm),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,w=T;E<w;E+=3){let y=a.getX(E),g=a.getX(E+1),M=a.getX(E+2);i=zc(this,_,e,n,c,h,u,y,g,M),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){let v=a.getX(m),T=a.getX(m+1),E=a.getX(m+2);i=zc(this,o,e,n,c,h,u,v,T,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,w=T;E<w;E+=3){let y=E,g=E+1,M=E+2;i=zc(this,_,e,n,c,h,u,y,g,M),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){let v=m,T=m+1,E=m+2;i=zc(this,o,e,n,c,h,u,v,T,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};Ta=new rn,$m=new rn,jm=new rn,Qm=new rn,Sa=new rn,Gc=new A,qd=new Si,e0=new At,Yd=new us,Ha=class extends K{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ef,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Si),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingSphere.expandByPoint(Gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qd.copy(this.boundingSphere),qd.applyMatrix4(i),e.ray.intersectsSphere(qd)!==!1&&(e0.copy(i).invert(),Yd.copy(e.ray).applyMatrix4(e0),!(this.boundingBox!==null&&Yd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Sa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Sa),n.x=Sa.x,n.y=Sa.y,n.z=Sa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rn,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ef?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Mt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;$m.fromBufferAttribute(i.attributes.skinIndex,e),jm.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ta.copy(t),t.set(0,0,0,0)):(Ta.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ta.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=jm.getComponent(r);if(o!==0){let a=$m.getComponent(r);Qm.copy(Ta).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Qm,o)}}return t.isVector4&&(t.w=Ta.w),t.applyMatrix4(this.bindMatrixInverse)}},Oo=class extends yn{constructor(){super(),this.isBone=!0,this.type="Bone"}},sr=class extends Zn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Tn,h=Tn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},t0=new At,Yy=new At,ka=class s{constructor(e=[],t=[]){this.uuid=ts(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Mt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new At;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yy;t0.multiplyMatrices(a,t[r]),t0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new sr(t,e,e,zi,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Mt("Skeleton: No bone found with UUID:",r),o=new Oo),this.bones.push(o),this.boneInverses.push(new At().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ps=class extends jt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vo=new At,n0=new At,Vc=[],i0=new Kn,Zy=new At,wa=new K,ba=new Si,Xn=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vo),i0.copy(e.boundingBox).applyMatrix4(vo),this.boundingBox.union(i0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vo),ba.copy(e.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vo),n0.multiplyMatrices(n,vo),wa.matrixWorld=n0,wa.raycast(e,Vc);for(let o=0,a=Vc.length;o<a;o++){let l=Vc[o];l.instanceId=r,l.object=this,t.push(l)}Vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(i*this.count),i,this.count,Uh,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wr=new Si,Ky=new le(.5,.5),Wc=new A,rr=class{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,o=new _i){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],_=r[11],v=r[12],T=r[13],E=r[14],w=r[15];if(i[0].setComponents(c-o,f-h,_-p,w-v).normalize(),i[1].setComponents(c+o,f+h,_+p,w+v).normalize(),i[2].setComponents(c+a,f+u,_+x,w+T).normalize(),i[3].setComponents(c-a,f-u,_-x,w-T).normalize(),n)i[4].setComponents(l,d,m,E).normalize(),i[5].setComponents(c-l,f-d,_-m,w-E).normalize();else if(i[4].setComponents(c-l,f-d,_-m,w-E).normalize(),t===Oi)i[5].setComponents(c+l,f+d,_+m,w+E).normalize();else if(t===Co)i[5].setComponents(l,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=Ky.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wc.x=i.normal.x>0?e.max.x:e.min.x,Wc.y=i.normal.y>0?e.max.y:e.min.y,Wc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s0=new At,dh=class s{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];s0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new rr),n[i].setFromProjectionMatrix(s0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new rr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}},or=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fh=new A,ph=new A,r0=new At,Ra=new us,Xc=new Si,Zd=new A,o0=new A,Is=class extends yn{constructor(e=new qt,t=new or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)fh.fromBufferAttribute(t,i-1),ph.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=fh.distanceTo(ph);e.setAttribute("lineDistance",new Nt(n,1))}else Mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(i),Xc.radius+=r,e.ray.intersectsSphere(Xc)===!1)return;r0.copy(i).invert(),Ra.copy(e.ray).applyMatrix4(r0);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let _=h.getX(x),v=h.getX(x+1),T=qc(this,e,Ra,l,_,v,x);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),_=qc(this,e,Ra,l,x,m,p-1);_&&t.push(_)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let _=qc(this,e,Ra,l,x,x+1,x);_&&t.push(_)}if(this.isLineLoop){let x=qc(this,e,Ra,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};a0=new A,l0=new A,za=class extends Is{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)a0.fromBufferAttribute(t,i),l0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+a0.distanceTo(l0);e.setAttribute("lineDistance",new Nt(n,1))}else Mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ga=class extends Is{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xi=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},c0=new At,nf=new us,Yc=new Si,Zc=new A,pi=class extends yn{constructor(e=new qt,t=new xi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(i),Yc.radius+=r,e.ray.intersectsSphere(Yc)===!1)return;c0.copy(i).invert(),nf.copy(e.ray).applyMatrix4(c0);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Zc.fromBufferAttribute(u,m),h0(Zc,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Zc.fromBufferAttribute(u,p),h0(Zc,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Va=class extends Zn{constructor(e=[],t=Gs,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pn=class extends Zn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ls=class extends Zn{constructor(e,t,n=Qi,i,r,o,a=Tn,l=Tn,c,h=hs,u=1){if(h!==hs&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wa=class extends Ls{constructor(e,t=Qi,n=Gs,i,r,o=Tn,a=Tn,l,c=hs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xa=class extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pt=class s extends qt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function p(x,m,_,v,T,E,w,y,g,M,L){let C=E/g,U=w/M,P=E/2,N=w/2,F=y/2,W=g+1,G=M+1,H=0,fe=0,z=new A;for(let se=0;se<G;se++){let Se=se*U-N;for(let Ne=0;Ne<W;Ne++){let he=Ne*C-P;z[x]=he*v,z[m]=Se*T,z[_]=F,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[_]=y>0?1:-1,h.push(z.x,z.y,z.z),u.push(Ne/g),u.push(1-se/M),H+=1}}for(let se=0;se<M;se++)for(let Se=0;Se<g;Se++){let Ne=d+Se+W*se,he=d+Se+W*(se+1),k=d+(Se+1)+W*(se+1),ie=d+(Se+1)+W*se;l.push(Ne,he,ie),l.push(he,k,ie),fe+=6}a.addGroup(f,fe,L),f+=fe,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qa=class s extends qt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,x=i+1,m=new A,_=new A;for(let v=0;v<=p;v++){let T=0,E=0,w=0,y=0;if(v<=n){let L=v/n,C=L*Math.PI/2;E=-h-e*Math.cos(C),w=e*Math.sin(C),y=-e*Math.cos(C),T=L*u}else if(v<=n+r){let L=(v-n)/r;E=-h+L*t,w=e,y=0,T=u+L*d}else{let L=(v-n-r)/n,C=L*Math.PI/2;E=h+e*Math.sin(C),w=e*Math.cos(C),y=e*Math.sin(C),T=u+d+L*u}let g=Math.max(0,Math.min(1,T/f)),M=0;v===0?M=-.5/i:v===p&&(M=.5/i);for(let L=0;L<=i;L++){let C=L/i,U=C*Math.PI*2,P=Math.sin(U),N=Math.cos(U);_.x=-w*N,_.y=E,_.z=w*P,a.push(_.x,_.y,_.z),m.set(-w*N,y,w*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+M,g)}if(v>0){let L=(v-1)*x;for(let C=0;C<i;C++){let U=L+C,P=L+C+1,N=v*x+C,F=v*x+C+1;o.push(U,P,N),o.push(P,F,N)}}}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Nr=class s extends qt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new A,h=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class s extends qt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,_=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function v(){let E=new A,w=new A,y=0,g=(t-e)/n;for(let M=0;M<=r;M++){let L=[],C=M/r,U=C*(t-e)+e;for(let P=0;P<=i;P++){let N=P/i,F=N*l+a,W=Math.sin(F),G=Math.cos(F);w.x=U*W,w.y=-C*n+m,w.z=U*G,u.push(w.x,w.y,w.z),E.set(W,g,G).normalize(),d.push(E.x,E.y,E.z),f.push(N,1-C),L.push(p++)}x.push(L)}for(let M=0;M<i;M++)for(let L=0;L<r;L++){let C=x[L][M],U=x[L+1][M],P=x[L+1][M+1],N=x[L][M+1];(e>0||L!==0)&&(h.push(C,U,N),y+=3),(t>0||L!==r-1)&&(h.push(U,P,N),y+=3)}c.addGroup(_,y,0),_+=y}function T(E){let w=p,y=new le,g=new A,M=0,L=E===!0?e:t,C=E===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let U=p;for(let P=0;P<=i;P++){let F=P/i*l+a,W=Math.cos(F),G=Math.sin(F);g.x=L*G,g.y=m*C,g.z=L*W,u.push(g.x,g.y,g.z),d.push(0,C,0),y.x=W*.5+.5,y.y=G*.5*C+.5,f.push(y.x,y.y),p++}for(let P=0;P<i;P++){let N=w+P,F=U+P;E===!0?h.push(F,F+1,N):h.push(F+1,F,N),M+=3}c.addGroup(_,M,E===!0?1:2),_+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yi=class s extends bt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ya=class s extends qt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new A,E=new A,w=new A;for(let y=0;y<t.length;y+=3)f(t[y+0],T),f(t[y+1],E),f(t[y+2],w),l(T,E,w,v)}function l(v,T,E,w){let y=w+1,g=[];for(let M=0;M<=y;M++){g[M]=[];let L=v.clone().lerp(E,M/y),C=T.clone().lerp(E,M/y),U=y-M;for(let P=0;P<=U;P++)P===0&&M===y?g[M][P]=L:g[M][P]=L.clone().lerp(C,P/U)}for(let M=0;M<y;M++)for(let L=0;L<2*(y-M)-1;L++){let C=Math.floor(L/2);L%2===0?(d(g[M][C+1]),d(g[M+1][C]),d(g[M][C])):(d(g[M][C+1]),d(g[M+1][C+1]),d(g[M+1][C]))}}function c(v){let T=new A;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(v),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function h(){let v=new A;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let E=m(v)/2/Math.PI+.5,w=_(v)/Math.PI+.5;o.push(E,1-w)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let T=o[v+0],E=o[v+2],w=o[v+4],y=Math.max(T,E,w),g=Math.min(T,E,w);y>.9&&g<.1&&(T<.2&&(o[v+0]+=1),E<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,T){let E=v*3;T.x=e[E+0],T.y=e[E+1],T.z=e[E+2]}function p(){let v=new A,T=new A,E=new A,w=new A,y=new le,g=new le,M=new le;for(let L=0,C=0;L<r.length;L+=9,C+=6){v.set(r[L+0],r[L+1],r[L+2]),T.set(r[L+3],r[L+4],r[L+5]),E.set(r[L+6],r[L+7],r[L+8]),y.set(o[C+0],o[C+1]),g.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),w.copy(v).add(T).add(E).divideScalar(3);let U=m(w);x(y,C+0,v,U),x(g,C+2,T,U),x(M,C+4,E,U)}}function x(v,T,E,w){w<0&&v.x===1&&(o[T]=v.x-1),E.x===0&&E.z===0&&(o[T]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Za=class s extends Ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new le:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,i=[],r=[],o=[],a=new A,l=new At;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Dt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ho=class extends Di{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mh=class extends Ho{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};u0=new A,d0=new A,Kd=new Ff,Jd=new Ff,$d=new Ff,Ds=class extends Di{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(d0.subVectors(i[0],i[1]).add(i[0]),c=d0);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(u0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=u0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Kd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Jd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),$d.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Kd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Jd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),$d.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Kd.calc(l),Jd.calc(l),$d.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ka=class extends Di{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Da(e,i.x,r.x,o.x,a.x),Da(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gh=class extends Di{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Da(e,i.x,r.x,o.x,a.x),Da(e,i.y,r.y,o.y,a.y),Da(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends Di{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_h=class extends Di{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Di{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(La(e,i.x,r.x,o.x),La(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Di{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(La(e,i.x,r.x,o.x),La(e,i.y,r.y,o.y),La(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(f0(a,l.x,c.x,h.x,u.x),f0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},xh=Object.freeze({__proto__:null,ArcCurve:mh,CatmullRomCurve3:Ds,CubicBezierCurve:Ka,CubicBezierCurve3:gh,EllipseCurve:Ho,LineCurve:Ja,LineCurve3:_h,QuadraticBezierCurve:$a,QuadraticBezierCurve3:ja,SplineCurve:Qa}),yh=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new xh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},el=class extends yh{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ja(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new $a(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ka(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Ho(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ko=class extends el{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new el().fromJSON(i))}return this}};of=class{static triangulate(e,t,n=2){return iM(e,t,n)}},Ar=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];m0(e),g0(n,e);let o=e.length;t.forEach(m0);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,g0(n,t[l]);let a=of.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};sl=class s extends qt{constructor(e=new ko([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Nt(i,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:MM,T,E=!1,w,y,g,M;if(_){T=_.getSpacedPoints(h),E=!0,d=!1;let re=_.isCatmullRomCurve3?_.closed:!1;w=_.computeFrenetFrames(h,re),y=new A,g=new A,M=new A}d||(m=0,f=0,p=0,x=0);let L=a.extractPoints(c),C=L.shape,U=L.holes;!Ar.isClockWise(C)&&(C=C.reverse());for(let re=0,Ce=U.length;re<Ce;re++){let Le=U[re];Ar.isClockWise(Le)&&(U[re]=Le.reverse())}function N(re){let Le=10000000000000001e-36,Z=re[0];for(let te=1;te<=re.length;te++){let be=te%re.length,ne=re[be],He=ne.x-Z.x,Ke=ne.y-Z.y,$=He*He+Ke*Ke,B=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(Z.x),Math.abs(Z.y)),_t=Le*B*B;if($<=_t){re.splice(be,1),te--;continue}Z=ne}}N(C),U.forEach(N);let F=U.length,W=C;for(let re=0;re<F;re++){let Ce=U[re];C=C.concat(Ce)}function G(re,Ce,Le){return Ce||wt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Ce,Le)}let H=C.length;function fe(re,Ce,Le){let Z,te,be,ne=re.x-Ce.x,He=re.y-Ce.y,Ke=Le.x-re.x,$=Le.y-re.y,B=ne*ne+He*He,_t=ne*$-He*Ke;if(Math.abs(_t)>Number.EPSILON){let lt=Math.sqrt(B),Ee=Math.sqrt(Ke*Ke+$*$),De=Ce.x-He/lt,xt=Ce.y+ne/lt,nt=Le.x-$/Ee,yt=Le.y+Ke/Ee,I=((nt-De)*$-(yt-xt)*Ke)/(ne*$-He*Ke);Z=De+ne*I-re.x,te=xt+He*I-re.y;let S=Z*Z+te*te;if(S<=2)return new le(Z,te);be=Math.sqrt(S/2)}else{let lt=!1;ne>Number.EPSILON?Ke>Number.EPSILON&&(lt=!0):ne<-Number.EPSILON?Ke<-Number.EPSILON&&(lt=!0):Math.sign(He)===Math.sign($)&&(lt=!0),lt?(Z=-He,te=ne,be=Math.sqrt(B)):(Z=ne,te=He,be=Math.sqrt(B/2))}return new le(Z/be,te/be)}let z=[];for(let re=0,Ce=W.length,Le=Ce-1,Z=re+1;re<Ce;re++,Le++,Z++)Le===Ce&&(Le=0),Z===Ce&&(Z=0),z[re]=fe(W[re],W[Le],W[Z]);let se=[],Se,Ne=z.concat();for(let re=0,Ce=F;re<Ce;re++){let Le=U[re];Se=[];for(let Z=0,te=Le.length,be=te-1,ne=Z+1;Z<te;Z++,be++,ne++)be===te&&(be=0),ne===te&&(ne=0),Se[Z]=fe(Le[Z],Le[be],Le[ne]);se.push(Se),Ne=Ne.concat(Se)}let he;if(m===0)he=Ar.triangulateShape(W,U);else{let re=[],Ce=[];for(let Le=0;Le<m;Le++){let Z=Le/m,te=f*Math.cos(Z*Math.PI/2),be=p*Math.sin(Z*Math.PI/2)+x;for(let ne=0,He=W.length;ne<He;ne++){let Ke=G(W[ne],z[ne],be);Fe(Ke.x,Ke.y,-te),Z===0&&re.push(Ke)}for(let ne=0,He=F;ne<He;ne++){let Ke=U[ne];Se=se[ne];let $=[];for(let B=0,_t=Ke.length;B<_t;B++){let lt=G(Ke[B],Se[B],be);Fe(lt.x,lt.y,-te),Z===0&&$.push(lt)}Z===0&&Ce.push($)}}he=Ar.triangulateShape(re,Ce)}let k=he.length,ie=p+x;for(let re=0;re<H;re++){let Ce=d?G(C[re],Ne[re],ie):C[re];E?(g.copy(w.normals[0]).multiplyScalar(Ce.x),y.copy(w.binormals[0]).multiplyScalar(Ce.y),M.copy(T[0]).add(g).add(y),Fe(M.x,M.y,M.z)):Fe(Ce.x,Ce.y,0)}for(let re=1;re<=h;re++)for(let Ce=0;Ce<H;Ce++){let Le=d?G(C[Ce],Ne[Ce],ie):C[Ce];E?(g.copy(w.normals[re]).multiplyScalar(Le.x),y.copy(w.binormals[re]).multiplyScalar(Le.y),M.copy(T[re]).add(g).add(y),Fe(M.x,M.y,M.z)):Fe(Le.x,Le.y,u/h*re)}for(let re=m-1;re>=0;re--){let Ce=re/m,Le=f*Math.cos(Ce*Math.PI/2),Z=p*Math.sin(Ce*Math.PI/2)+x;for(let te=0,be=W.length;te<be;te++){let ne=G(W[te],z[te],Z);Fe(ne.x,ne.y,u+Le)}for(let te=0,be=U.length;te<be;te++){let ne=U[te];Se=se[te];for(let He=0,Ke=ne.length;He<Ke;He++){let $=G(ne[He],Se[He],Z);E?Fe($.x,$.y+T[h-1].y,T[h-1].x+Le):Fe($.x,$.y,u+Le)}}}Me(),ae();function Me(){let re=i.length/3;if(d){let Ce=0,Le=H*Ce;for(let Z=0;Z<k;Z++){let te=he[Z];mt(te[2]+Le,te[1]+Le,te[0]+Le)}Ce=h+m*2,Le=H*Ce;for(let Z=0;Z<k;Z++){let te=he[Z];mt(te[0]+Le,te[1]+Le,te[2]+Le)}}else{for(let Ce=0;Ce<k;Ce++){let Le=he[Ce];mt(Le[2],Le[1],Le[0])}for(let Ce=0;Ce<k;Ce++){let Le=he[Ce];mt(Le[0]+H*h,Le[1]+H*h,Le[2]+H*h)}}n.addGroup(re,i.length/3-re,0)}function ae(){let re=i.length/3,Ce=0;pe(W,Ce),Ce+=W.length;for(let Le=0,Z=U.length;Le<Z;Le++){let te=U[Le];pe(te,Ce),Ce+=te.length}n.addGroup(re,i.length/3-re,1)}function pe(re,Ce){let Le=re.length;for(;--Le>=0;){let Z=Le,te=Le-1;te<0&&(te=re.length-1);for(let be=0,ne=h+m*2;be<ne;be++){let He=H*be,Ke=H*(be+1),$=Ce+Z+He,B=Ce+te+He,_t=Ce+te+Ke,lt=Ce+Z+Ke;Be($,B,_t,lt)}}}function Fe(re,Ce,Le){l.push(re),l.push(Ce),l.push(Le)}function mt(re,Ce,Le){Xe(re),Xe(Ce),Xe(Le);let Z=i.length/3,te=v.generateTopUV(n,i,Z-3,Z-2,Z-1);tt(te[0]),tt(te[1]),tt(te[2])}function Be(re,Ce,Le,Z){Xe(re),Xe(Ce),Xe(Z),Xe(Ce),Xe(Le),Xe(Z);let te=i.length/3,be=v.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);tt(be[0]),tt(be[1]),tt(be[3]),tt(be[1]),tt(be[2]),tt(be[3])}function Xe(re){i.push(l[re*3+0]),i.push(l[re*3+1]),i.push(l[re*3+2])}function tt(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return EM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new xh[i.type]().fromJSON(i)),new s(n,e.options)}},MM={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new le(r,o),new le(a,l),new le(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],_=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-u),new le(d,1-p),new le(x,1-_)]:[new le(a,1-l),new le(h,1-u),new le(f,1-p),new le(m,1-_)]}};Ns=class s extends qt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Dt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new A,d=new le,f=new A,p=new A,x=new A,m=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,f.x=_*1,f.y=-m,f.z=_*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,f.x=_*1,f.y=-m,f.z=_*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=t;v++){let T=n+v*h*i,E=Math.sin(T),w=Math.cos(T);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*E,u.y=e[y].y,u.z=e[y].x*w,o.push(u.x,u.y,u.z),d.x=v/t,d.y=y/(e.length-1),a.push(d.x,d.y);let g=l[3*y+0]*E,M=l[3*y+1],L=l[3*y+0]*w;c.push(g,M,L)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let E=T+v*e.length,w=E,y=E+e.length,g=E+e.length+1,M=E+1;r.push(w,y,M),r.push(g,M,y)}this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ur=class s extends Ya{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},mn=class s extends qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let _=0;_<h;_++){let v=_*d-o;for(let T=0;T<c;T++){let E=T*u-r;p.push(E,-v,0),x.push(0,0,1),m.push(T/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let T=v+c*_,E=v+c*(_+1),w=v+1+c*(_+1),y=v+1+c*_;f.push(T,E,y),f.push(E,w,y)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},en=class s extends qt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,d=new A,f=[],p=[],x=[],m=[];for(let _=0;_<=n;_++){let v=[],T=_/n,E=o+T*a,w=e*Math.cos(E),y=Math.sqrt(e*e-w*w),g=0;_===0&&o===0?g=.5/t:_===n&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let L=M/t,C=i+L*r;u.x=-y*Math.cos(C),u.y=w,u.z=y*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(L+g,1-T),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<t;v++){let T=h[_][v+1],E=h[_][v],w=h[_+1][v],y=h[_+1][v+1];(_!==0||o>0)&&f.push(T,E,y),(_!==n-1||l<Math.PI)&&f.push(E,w,y)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Cn=class s extends qt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new A,f=new A,p=new A;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let _=0;_<=i;_++){let v=_/i*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(_/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let _=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,T=(i+1)*(x-1)+m,E=(i+1)*x+m;l.push(_,v,E),l.push(v,T,E)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ar=class s extends qt{constructor(e=new ja(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new le,h=new A,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function x(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),v(),_()}function m(T){h=e.getPointAt(T/t,h);let E=o.normals[T],w=o.binormals[T];for(let y=0;y<=i;y++){let g=y/i*Math.PI*2,M=Math.sin(g),L=-Math.cos(g);l.x=L*E.x+M*w.x,l.y=L*E.y+M*w.y,l.z=L*E.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function _(){for(let T=1;T<=t;T++)for(let E=1;E<=i;E++){let w=(i+1)*(T-1)+(E-1),y=(i+1)*T+(E-1),g=(i+1)*T+E,M=(i+1)*(T-1)+E;p.push(w,y,M),p.push(y,g,M)}}function v(){for(let T=0;T<=t;T++)for(let E=0;E<=i;E++)c.x=T/t,c.y=E/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new xh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Vs={clone:Zr,merge:mi},TM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,SM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TM,this.fragmentShader=SM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=vM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(i.value);break;case"v2":this.uniforms[n].value=new le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new A().fromArray(i.value);break;case"v4":this.uniforms[n].value=new rn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new It().fromArray(i.value);break;case"m4":this.uniforms[n].value=new At().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Go=class extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rt=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},on=class extends rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},rl=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mh=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eh=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ds=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vh=class extends ds{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:br,endingEnd:br}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rr:r=e,a=2*t-n;break;case Na:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rr:o=e,l=2*n-t;break;case Na:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,_=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*x+.5*p,E=f*m-f*x;for(let w=0;w!==a;++w)r[w]=_*o[h+w]+v*o[c+w]+T*o[l+w]+E*o[u+w];return r}},ol=class extends ds{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Th=class extends ds{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Sh=class extends ds{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],_=f*d+p*2,v=u[_],T=u[_+1],E=e*d+p*2,w=h[E],y=h[E+1],g=AM(n,t,v,w,i);r[p]=Mg(g,x,T,y,m)}return r}};wi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ca(e.settings)&&(n.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case Pr:t=this.InterpolantFactoryMethodLinear;break;case eh:t=this.InterpolantFactoryMethodSmooth;break;case tf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Pr;case this.InterpolantFactoryMethodSmooth:return eh;case this.InterpolantFactoryMethodBezier:return tf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ca(this.settings)&&(y0(this.settings.inTangents,e),y0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ca(this.settings)&&(M0(this.settings.inTangents,e),M0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(wt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(wt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){wt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){wt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&fy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){wt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===eh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ca(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Pr;Fs=class extends wi{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Cr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;al=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}};al.prototype.ValueTypeName="color";Us=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}};Us.prototype.ValueTypeName="number";wh=class extends ds{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ft.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bs=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;Os=class extends wi{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Cr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;lr=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}};lr.prototype.ValueTypeName="vector";Br=class{constructor(e="",t=-1,n=[],i=gu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ts(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(PM(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(wi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=wM(l);l=x0(l,1,h),c=x0(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Us(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};cs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(E0(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!E0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};bh=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eg=new bh,Ji=class{constructor(e){this.manager=e!==void 0?e:Eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";Rs={},af=class extends Error{constructor(e,t){super(e),this.response=t}},Or=class extends Ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=cs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Rs[e]!==void 0){Rs[e].push({onLoad:t,onProgress:n,onError:i});return}Rs[e]=[],Rs[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Mt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Rs[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(_){v();function v(){u.read().then(({done:T,value:E})=>{if(T)_.close();else{x+=E.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let y=0,g=h.length;y<g;y++){let M=h[y];M.onProgress&&M.onProgress(w)}_.enqueue(E),v()}},T=>{_.error(T)})}}});return new Response(m)}else throw new af(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{cs.add(`file:${e}`,c);let h=Rs[e];delete Rs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Rs[e];if(h===void 0)throw this.manager.itemError(e),c;delete Rs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},To=new WeakMap,Rh=class extends Ji{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=cs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=To.get(o);u===void 0&&(u=[],To.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Po("img");function l(){h(),t&&t(this);let u=To.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}To.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),cs.remove(`image:${e}`);let d=To.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}To.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),cs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},ll=class extends Ji{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new sr,a=new Or(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):wt(h);return}r._applyTexData(o,c),t&&t(o,c)},n,i),o}createDataTexture(e){let t=new sr;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Ti,e.wrapT=t.wrapT!==void 0?t.wrapT:Ti,e.magFilter=t.magFilter!==void 0?t.magFilter:wn,e.minFilter=t.minFilter!==void 0?t.minFilter:wn,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ji),t.mipmapCount===1&&(e.minFilter=wn),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Hr=class extends Ji{constructor(e){super(e)}load(e,t,n,i){let r=new Zn,o=new Rh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},kr=class extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cl=class extends kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jd=new At,v0=new A,T0=new A,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;v0.setFromMatrixPosition(e.matrixWorld),t.position.copy(v0),T0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(T0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){jd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Co||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(jd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$c=new A,jc=new Ft,ls=new A,hl=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($c,jc,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,jc,ls.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($c,jc,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,jc,ls.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},tr=new A,S0=new le,w0=new le,Yn=class extends hl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,S0,w0),t.subVectors(w0,S0)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lf=class extends Vo{constructor(){super(new Yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ir*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ul=class extends kr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cf=class extends Vo{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}},si=class extends kr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends hl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hf=class extends Vo{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new hf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ks=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Qd=new WeakMap,dl=class extends Ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Mt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Mt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=cs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Qd.has(o)===!0?(i&&i(Qd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return cs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Qd.set(l,c),cs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});cs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},So=-90,wo=1,Wo=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Yn(So,wo,e,t);i.layers=this.layers,this.add(i);let r=new Yn(So,wo,e,t);r.layers=this.layers,this.add(r);let o=new Yn(So,wo,e,t);o.layers=this.layers,this.add(o);let a=new Yn(So,wo,e,t);a.layers=this.layers,this.add(a);let l=new Yn(So,wo,e,t);l.layers=this.layers,this.add(l);let c=new Yn(So,wo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ah=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Gr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=IM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Ch=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ft.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Ft.multiplyQuaternionsFlat(e,o,e,t,e,n),Ft.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Bf="\\[\\]\\.:\\/",LM=new RegExp("["+Bf+"]","g"),Of="[^"+Bf+"]",DM="[^"+Bf.replace("\\.","")+"]",NM=/((?:WC+[\/:])*)/.source.replace("WC",Of),FM=/(WCOD+)?/.source.replace("WCOD",DM),UM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Of),BM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Of),OM=new RegExp("^"+NM+FM+UM+BM+"$"),HM=["material","materials","bones","map"],Qc=["__proto__","constructor","prototype"],uf=class{constructor(e,t,n){let i=n||_n.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_n=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(LM,"")}static parseTrackName(e){let t=OM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);HM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qc.includes(n)||Qc.includes(t.objectIndex)||Qc.includes(i)||Qc.includes(r)){wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;wt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=uf;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Ph=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:br,endingEnd:br};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Q0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case tg:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case gu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===eg;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===j0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,o=i.endingEnd;if(n?(i.endingStart=Rr,i.endingEnd=Rr):(e?i.endingStart=this.zeroSlopeAtStart?Rr:br:i.endingStart=Na,t?i.endingEnd=this.zeroSlopeAtEnd?Rr:br:i.endingEnd=Na),i.endingStart!==r||i.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},kM=new Float32Array(1),Xo=class extends ki{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=i[u],f=d.name,p=h.get(f);if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new Ch(_n.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i.get(t);o===void 0&&(o=new Map,i.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ol(new Float32Array(2),new Float32Array(2),1,kM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Br.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=gu),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Ph(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Br.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},b0=new At,fl=class{constructor(e,t,n=0,i=1/0){this.ray=new us(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Do,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return b0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(b0),this}intersectObject(e,t=!0,n=[]){return df(e,this,n,t),n.sort(R0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)df(e[i],this,n,t);return n.sort(R0),n}};qo=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ff=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},pl=class extends ki{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},As=zM();cr=class{static toHalfFloat(e){return GM(e)}static fromHalfFloat(e){return VM(e)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Vg(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function qM(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function Eu(s,e,t){return new Nl(s,{minFilter:ji,generateMipmaps:e,type:Pn,colorSpace:ri,depthBuffer:t})}function Qo(s,e,t){return new Rn({name:s,uniforms:e,vertexShader:Yt.cube_vert,fragmentShader:t,side:zn,blending:zs,depthTest:!1,depthWrite:!1})}function vg(s){return Qo(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tg(s){return Qo(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function AT(){return Qo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function PT(s,e,t,n,i,r){let o=new _e(0),a=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Gs||g===dr||g===qr||g===El)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(w):y=e.get(y)}return y}function m(w){let y=w.background,g=f.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(w,g));let M=w.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==M){let L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Vf(s)),g.renderTarget=p.fromTexture(y,M,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function _(w){let y=!1,g=x(w);g===null?T(o,a):g&&g.isColor&&(T(g,1),y=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,y){let g=x(y);g&&g.isCubeTexture?(c===void 0&&(c=new K(new Pt(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Zr(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(CT.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wg),c.material.toneMapped=Gt.getTransfer(g.colorSpace)!==ln,(h!==g||u!==g.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new K(new mn(2,2),new Rn({name:"BackgroundMaterial",uniforms:Zr(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(g.colorSpace)!==ln,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,y){w.getRGB(xu,Uf(s)),t.buffers.color.setClear(xu.r,xu.g,xu.b,y,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,T(o,a)},render:_,addToRenderList:v,dispose:E}}function IT(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(U,P,N,F,W){let G=!1,H=u(U,F,N,P);r!==H&&(r=H,c(r.object)),G=f(U,F,N,W),G&&p(U,F,N,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,E(U,P,N,F),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,P,N,F){let W=F.wireframe===!0,G=n[P.id];G===void 0&&(G={},n[P.id]=G);let H=U.isInstancedMesh===!0?U.id:0,fe=G[H];fe===void 0&&(fe={},G[H]=fe);let z=fe[N.id];z===void 0&&(z={},fe[N.id]=z);let se=z[W];return se===void 0&&(se=d(l()),z[W]=se),se}function d(U){let P=[],N=[],F=[];for(let W=0;W<t;W++)P[W]=0,N[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:F,object:U,attributes:{},index:null}}function f(U,P,N,F){let W=r.attributes,G=P.attributes,H=0,fe=N.getAttributes();for(let z in fe)if(fe[z].location>=0){let Se=W[z],Ne=G[z];if(Ne===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(Ne=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(Ne=U.instanceColor)),Se===void 0||Se.attribute!==Ne||Ne&&Se.data!==Ne.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function p(U,P,N,F){let W={},G=P.attributes,H=0,fe=N.getAttributes();for(let z in fe)if(fe[z].location>=0){let Se=G[z];Se===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(Se=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(Se=U.instanceColor));let Ne={};Ne.attribute=Se,Se&&Se.data&&(Ne.data=Se.data),W[z]=Ne,H++}r.attributes=W,r.attributesNum=H,r.index=F}function x(){let U=r.newAttributes;for(let P=0,N=U.length;P<N;P++)U[P]=0}function m(U){_(U,0)}function _(U,P){let N=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;N[U]=1,F[U]===0&&(s.enableVertexAttribArray(U),F[U]=1),W[U]!==P&&(s.vertexAttribDivisor(U,P),W[U]=P)}function v(){let U=r.newAttributes,P=r.enabledAttributes;for(let N=0,F=P.length;N<F;N++)P[N]!==U[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function T(U,P,N,F,W,G,H){H===!0?s.vertexAttribIPointer(U,P,N,W,G):s.vertexAttribPointer(U,P,N,F,W,G)}function E(U,P,N,F){x();let W=F.attributes,G=N.getAttributes(),H=P.defaultAttributeValues;for(let fe in G){let z=G[fe];if(z.location>=0){let se=W[fe];if(se===void 0&&(fe==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),fe==="instanceColor"&&U.instanceColor&&(se=U.instanceColor)),se!==void 0){let Se=se.normalized,Ne=se.itemSize,he=e.get(se);if(he===void 0)continue;let k=he.buffer,ie=he.type,Me=he.bytesPerElement,ae=ie===s.INT||ie===s.UNSIGNED_INT||se.gpuType===Dh;if(se.isInterleavedBufferAttribute){let pe=se.data,Fe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,mt=se.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Be=0;Be<z.locationSize;Be++)_(z.location+Be,pe.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Be=0;Be<z.locationSize;Be++)m(z.location+Be);s.bindBuffer(s.ARRAY_BUFFER,k);for(let Be=0;Be<z.locationSize;Be++)T(z.location+Be,Ne/z.locationSize,ie,Se,Fe*Me,(mt+Ne/z.locationSize*Be)*Me,ae)}else{if(se.isInstancedBufferAttribute){for(let pe=0;pe<z.locationSize;pe++)_(z.location+pe,se.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let pe=0;pe<z.locationSize;pe++)m(z.location+pe);s.bindBuffer(s.ARRAY_BUFFER,k);for(let pe=0;pe<z.locationSize;pe++)T(z.location+pe,Ne/z.locationSize,ie,Se,Ne*Me,Ne/z.locationSize*pe*Me,ae)}}else if(H!==void 0){let Se=H[fe];if(Se!==void 0)switch(Se.length){case 2:s.vertexAttrib2fv(z.location,Se);break;case 3:s.vertexAttrib3fv(z.location,Se);break;case 4:s.vertexAttrib4fv(z.location,Se);break;default:s.vertexAttrib1fv(z.location,Se)}}}}v()}function w(){L();for(let U in n){let P=n[U];for(let N in P){let F=P[N];for(let W in F){let G=F[W];for(let H in G)h(G[H].object),delete G[H];delete F[W]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;let P=n[U.id];for(let N in P){let F=P[N];for(let W in F){let G=F[W];for(let H in G)h(G[H].object),delete G[H];delete F[W]}}delete n[U.id]}function g(U){for(let P in n){let N=n[P];for(let F in N){let W=N[F];if(W[U.id]===void 0)continue;let G=W[U.id];for(let H in G)h(G[H].object),delete G[H];delete W[U.id]}}}function M(U){for(let P in n){let N=n[P],F=U.isInstancedMesh===!0?U.id:0,W=N[F];if(W!==void 0){for(let G in W){let H=W[G];for(let fe in H)h(H[fe].object),delete H[fe];delete W[G]}delete N[F],Object.keys(N).length===0&&delete n[P]}}}function L(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function LT(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function DT(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==zi&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==bi&&g!==Jn&&!M&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Mt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:E,maxSamples:w,samples:y}}function NT(s){let e=this,t=null,n=0,i=!1,r=!1,o=new _i,a=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,_=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,T=v*4,E=_.clippingState||null;l.value=E,E=h(p,d,T,f);for(let w=0;w!==T;++w)E[w]=t[w];_.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let _=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let T=0,E=f;T!==x;++T,E+=4)o.copy(u[T]).applyMatrix4(v,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function kT(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xg}u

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
	`)}function zT(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qg}},`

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
	`)}function GT(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UT}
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
	`)}function VT(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===qr||f===El)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Nl(p.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===qr||f===El,x=f===Gs||f===dr;if(p||x){let m=t.get(d),_=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new jo(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new jo(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===qr?d.mapping=Gs:f===El&&(d.mapping=dr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function WT(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Hi("WebGLRenderer: "+n+" extension not supported."),i}}}function XT(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,T=m.count>=65535?Bo:Uo,E=new T(Math.ceil(v/3)*6,1),w=E.array;if(x!==null){let g=x.array;_=x.version;for(let M=0,L=0;M<v;M+=3){let C=g[M+0],U=g[M+1],P=g[M+2];w[L++]=C,w[L++]=U,w[L++]=U,w[L++]=P,w[L++]=P,w[L++]=C}}else{_=m.version;for(let g=0,M=0;g<v;g+=3){let L=g+0,C=g+1,U=g+2;w[M++]=L,w[M++]=C,w[M++]=C,w[M++]=U,w[M++]=U,w[M++]=L}}E.version=_;let y=r.get(p);y&&e.remove(y),r.set(p,E)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function qT(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function YT(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ZT(s,e,t){let n=new WeakMap,i=new rn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let L=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let E=a.attributes.position.count*T,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let y=new Float32Array(E*w*4*u),g=new Ba(y,E,w,u);g.type=Jn,g.needsUpdate=!0;let M=T*4;for(let C=0;C<u;C++){let U=m[C],P=_[C],N=v[C],F=E*w*4*C;for(let W=0;W<U.count;W++){let G=W*M;f===!0&&(i.fromBufferAttribute(U,W),y[F+G+0]=i.x,y[F+G+1]=i.y,y[F+G+2]=i.z,y[F+G+3]=0),p===!0&&(i.fromBufferAttribute(P,W),y[F+G+4]=i.x,y[F+G+5]=i.y,y[F+G+6]=i.z,y[F+G+7]=0),x===!0&&(i.fromBufferAttribute(N,W),y[F+G+8]=i.x,y[F+G+9]=i.y,y[F+G+10]=i.z,y[F+G+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new le(E,w)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function KT(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function $T(s,e,t,n,i,r){let o=new kn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new qt;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let u=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new K(h,u),f=new Hs(-1,1,1,-1,0,1),p=null,x=null,m=!1,_,v=null,T=[],E=!1,w=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let M=0;M<T.length;M++){let L=T[M];L.setSize&&L.setSize(y,g)}},this.setEffects=function(y){T=y,E=T.length>0&&T[0].isRenderPass===!0;let g=o.width,M=o.height;T.length>0&&a===null&&(a=new kn(g,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new kn(g,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&T.some(C=>C.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ls(g,M),r===!0&&(c.format=ms,c.type=Yr)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let C=0;C<T.length;C++){let U=T[C];U.setSize&&U.setSize(g,M),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===ps&&T.length===0)return!1;if(v=g,g!==null){let M=g.width,L=g.height;(o.width!==M||o.height!==L)&&this.setSize(M,L)}return E===!1&&y.setRenderTarget(o),_=y.toneMapping,y.toneMapping=ps,!0},this.hasRenderPass=function(){return E},this.end=function(y){y.toneMapping=_,m=!0;let g=performance.now(),M=(g-w)/1e3;w=g;let L=o,C=a;for(let U=0;U<T.length;U++){let P=T[U];P.enabled!==!1&&(P.render(y,C,L,M),P.needsSwap!==!1&&(L=C,C=C===a?l:a))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,u.defines={},Gt.getTransfer(p)===ln&&(u.defines.SRGB_TRANSFER="");let U=JT[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(v),y.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function ea(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=bg[i];if(r===void 0&&(r=new Float32Array(i),bg[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function $n(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Tu(s,e){let t=Rg[e];t===void 0&&(t=new Int32Array(e),Rg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function jT(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function QT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($n(t,e))return;s.uniform2fv(this.addr,e),jn(t,e)}}function eS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($n(t,e))return;s.uniform3fv(this.addr,e),jn(t,e)}}function tS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($n(t,e))return;s.uniform4fv(this.addr,e),jn(t,e)}}function nS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($n(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jn(t,e)}else{if($n(t,n))return;Pg.set(n),s.uniformMatrix2fv(this.addr,!1,Pg),jn(t,n)}}function iS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($n(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jn(t,e)}else{if($n(t,n))return;Cg.set(n),s.uniformMatrix3fv(this.addr,!1,Cg),jn(t,n)}}function sS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($n(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jn(t,e)}else{if($n(t,n))return;Ag.set(n),s.uniformMatrix4fv(this.addr,!1,Ag),jn(t,n)}}function rS(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function oS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($n(t,e))return;s.uniform2iv(this.addr,e),jn(t,e)}}function aS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($n(t,e))return;s.uniform3iv(this.addr,e),jn(t,e)}}function lS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($n(t,e))return;s.uniform4iv(this.addr,e),jn(t,e)}}function cS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($n(t,e))return;s.uniform2uiv(this.addr,e),jn(t,e)}}function uS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($n(t,e))return;s.uniform3uiv(this.addr,e),jn(t,e)}}function dS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($n(t,e))return;s.uniform4uiv(this.addr,e),jn(t,e)}}function Su(s){return s.version===0&&(s.compareFunction=Cf,s.needsUpdate=!0),s}function fS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Su(Zg):r=Yg,t.setTexture2D(e||r,i)}function pS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$g,i)}function mS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Su(Kg):r=jg,t.setTextureCube(e||r,i)}function gS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jg,i)}function _S(s){switch(s){case 5126:return jT;case 35664:return QT;case 35665:return eS;case 35666:return tS;case 35674:return nS;case 35675:return iS;case 35676:return sS;case 5124:case 35670:return rS;case 35667:case 35671:return oS;case 35668:case 35672:return aS;case 35669:case 35673:return lS;case 5125:return cS;case 36294:return hS;case 36295:return uS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return fS;case 35679:case 36299:case 36307:return pS;case 35680:case 36300:case 36308:case 36293:return mS;case 36289:case 36303:case 36311:case 36292:return gS}}function xS(s,e){s.uniform1fv(this.addr,e)}function yS(s,e){let t=ea(e,this.size,2);s.uniform2fv(this.addr,t)}function MS(s,e){let t=ea(e,this.size,3);s.uniform3fv(this.addr,t)}function ES(s,e){let t=ea(e,this.size,4);s.uniform4fv(this.addr,t)}function vS(s,e){let t=ea(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function TS(s,e){let t=ea(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function SS(s,e){let t=ea(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function wS(s,e){s.uniform1iv(this.addr,e)}function bS(s,e){s.uniform2iv(this.addr,e)}function RS(s,e){s.uniform3iv(this.addr,e)}function AS(s,e){s.uniform4iv(this.addr,e)}function CS(s,e){s.uniform1uiv(this.addr,e)}function PS(s,e){s.uniform2uiv(this.addr,e)}function IS(s,e){s.uniform3uiv(this.addr,e)}function LS(s,e){s.uniform4uiv(this.addr,e)}function DS(s,e,t){let n=this.cache,i=e.length,r=Tu(t,i);$n(n,r)||(s.uniform1iv(this.addr,r),jn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Su(Zg):o=Yg;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function NS(s,e,t){let n=this.cache,i=e.length,r=Tu(t,i);$n(n,r)||(s.uniform1iv(this.addr,r),jn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$g,r[o])}function FS(s,e,t){let n=this.cache,i=e.length,r=Tu(t,i);$n(n,r)||(s.uniform1iv(this.addr,r),jn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Su(Kg):o=jg;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function US(s,e,t){let n=this.cache,i=e.length,r=Tu(t,i);$n(n,r)||(s.uniform1iv(this.addr,r),jn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Jg,r[o])}function BS(s){switch(s){case 5126:return xS;case 35664:return yS;case 35665:return MS;case 35666:return ES;case 35674:return vS;case 35675:return TS;case 35676:return SS;case 5124:case 35670:return wS;case 35667:case 35671:return bS;case 35668:case 35672:return RS;case 35669:case 35673:return AS;case 5125:return CS;case 36294:return PS;case 36295:return IS;case 36296:return LS;case 35678:case 36198:case 36298:case 36306:case 35682:return DS;case 35679:case 36299:case 36307:return NS;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return US}}function Ig(s,e){s.seq.push(e),s.map[e.id]=e}function OS(s,e,t){let n=s.name,i=n.length;for(zf.lastIndex=0;;){let r=zf.exec(n),o=zf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ig(t,c===void 0?new Wf(a,s,e):new Xf(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new qf(a),Ig(t,u)),t=u}}}function Lg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function zS(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function GS(s){Gt._getMatrix(Dg,Gt.workingColorSpace,s);let e=`mat3( ${Dg.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(s)){case Fa:return[e,"LinearTransferOETF"];case ln:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ng(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zS(s.getShaderSource(e),a)}else return r}function VS(s,e){let t=GS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function XS(s,e){let t=WS[e];return t===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function qS(){Gt.getLuminanceCoefficients(yu);let s=yu.x.toFixed(4),e=yu.y.toFixed(4),t=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function ZS(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function KS(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Dl(s){return s!==""}function Fg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ug(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Yf(s){return s.replace(JS,$S)}function $S(s,e){let t=Yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yf(t)}function Bg(s){return s.replace(jS,QS)}function QS(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Og(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t1(s){return e1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function i1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":n1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function r1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":s1[s.combine]||"ENVMAP_BLENDING_NONE"}function o1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=t1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i1(t),u=r1(t),d=YS(t),f=ZS(r),p=i.createProgram(),x,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Dl).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Dl).join(`
`),m.length>0&&(m+=`
`)):(x=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),m=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?Yt.tonemapping_pars_fragment:"",t.toneMapping!==ps?XS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,VS("linearToOutputTexel",t.outputColorSpace),qS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dl).join(`
`)),o=Yf(o),o=Fg(o,t),o=Ug(o,t),a=Yf(a),a=Fg(a,t),a=Ug(a,t),o=Bg(o),a=Bg(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===If?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===If?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+x+o,T=_+m+a,E=Lg(i,i.VERTEX_SHADER,v),w=Lg(i,i.FRAGMENT_SHADER,T);i.attachShader(p,E),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function y(C){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(E)||"",N=i.getShaderInfoLog(w)||"",F=U.trim(),W=P.trim(),G=N.trim(),H=!0,fe=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,E,w);else{let z=Ng(i,E,"vertex"),se=Ng(i,w,"fragment");wt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+z+`
`+se)}else F!==""?Mt("WebGLProgram: Program Info Log:",F):(W===""||G==="")&&(fe=!1);fe&&(C.diagnostics={runnable:H,programLog:F,vertexShader:{log:W,prefix:x},fragmentShader:{log:G,prefix:m}})}i.deleteShader(E),i.deleteShader(w),g=new $o(i,p),M=KS(i,p)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(p,HS)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=w,this}function l1(s){return s===fr||s===Rl||s===Al}function c1(s,e,t,n,i,r){let o=new Do,a=new Zf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,M,L,C,U,P){let N=C.fog,F=U.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||W,G),fe=d[g.type],z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&Mt("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let se=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Se=se!==void 0?se.length:0,Ne=0;F.morphAttributes.position!==void 0&&(Ne=1),F.morphAttributes.normal!==void 0&&(Ne=2),F.morphAttributes.color!==void 0&&(Ne=3);let he,k,ie,Me;if(fe){let j=_s[fe];he=j.vertexShader,k=j.fragmentShader}else{he=g.vertexShader,k=g.fragmentShader;let j=a.getVertexShaderStage(g),me=a.getFragmentShaderStage(g);a.update(g,j,me),ie=j.id,Me=me.id}let ae=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Fe=U.isInstancedMesh===!0,mt=U.isBatchedMesh===!0,Be=!!g.map,Xe=!!g.matcap,tt=!!H,re=tt&&H.isPMREMTexture===!0,Ce=!!g.aoMap,Le=!!g.lightMap,Z=!!g.bumpMap&&g.wireframe===!1,te=!!g.normalMap,be=!!g.displacementMap,ne=!!g.emissiveMap,He=!!g.metalnessMap,Ke=!!g.roughnessMap,$=g.anisotropy>0,B=g.clearcoat>0,_t=g.diffuseRoughness>0,lt=g.dispersion>0,Ee=g.retroreflectivity>0,De=g.iridescence>0,xt=g.sheen>0,nt=g.transmission>0,yt=$&&!!g.anisotropyMap,I=B&&!!g.clearcoatMap,S=B&&!!g.clearcoatNormalMap,J=B&&!!g.clearcoatRoughnessMap,Ae=_t&&!!g.diffuseRoughnessMap,Re=De&&!!g.iridescenceMap,ke=De&&!!g.iridescenceThicknessMap,Ye=xt&&!!g.sheenColorMap,ge=xt&&!!g.sheenRoughnessMap,ue=!!g.specularMap,Ze=!!g.specularColorMap,Pe=!!g.specularIntensityMap,O=nt&&!!g.transmissionMap,de=nt&&!!g.thicknessMap,V=!!g.gradientMap,xe=!!g.alphaMap,Ie=g.alphaTest>0,Te=!!g.alphaHash,it=!!g.extensions,ve=ps;g.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ve=s.toneMapping);let Je=re?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ue={shaderID:fe,shaderType:g.type,shaderName:g.name,vertexShader:he,fragmentShader:k,defines:g.defines,customVertexShaderID:ie,customFragmentShaderID:Me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:mt,batchingColor:mt&&U._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&U.instanceColor!==null,instancingMorph:Fe&&U.morphTexture!==null,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Be,matcap:Xe,envMap:tt,envMapMode:tt&&H.mapping,envMapPMREM:re,envMapMaxLod:re?Je.length-1:null,envMapSize:re?Je[0].width:null,aoMap:Ce,lightMap:Le,bumpMap:Z,normalMap:te,displacementMap:be,emissiveMap:ne,normalMapObjectSpace:te&&g.normalMapType===ig,normalMapTangentSpace:te&&g.normalMapType===Pl,packedNormalMap:te&&g.normalMapType===Pl&&l1(g.normalMap.format),metalnessMap:He,roughnessMap:Ke,anisotropy:$,anisotropyMap:yt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:J,diffuseRoughness:_t,diffuseRoughnessMap:Ae,dispersion:lt,retroreflection:Ee,iridescence:De,iridescenceMap:Re,iridescenceThicknessMap:ke,sheen:xt,sheenColorMap:Ye,sheenRoughnessMap:ge,specularMap:ue,specularColorMap:Ze,specularIntensityMap:Pe,transmission:nt,transmissionMap:O,thicknessMap:de,gradientMap:V,opaque:g.transparent===!1&&g.blending===ur&&g.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ie,alphaHash:Te,combine:g.combine,mapUv:Be&&f(g.map.channel),aoMapUv:Ce&&f(g.aoMap.channel),lightMapUv:Le&&f(g.lightMap.channel),bumpMapUv:Z&&f(g.bumpMap.channel),normalMapUv:te&&f(g.normalMap.channel),displacementMapUv:be&&f(g.displacementMap.channel),emissiveMapUv:ne&&f(g.emissiveMap.channel),metalnessMapUv:He&&f(g.metalnessMap.channel),roughnessMapUv:Ke&&f(g.roughnessMap.channel),anisotropyMapUv:yt&&f(g.anisotropyMap.channel),clearcoatMapUv:I&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Re&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ge&&f(g.sheenRoughnessMap.channel),specularMapUv:ue&&f(g.specularMap.channel),specularColorMapUv:Ze&&f(g.specularColorMap.channel),specularIntensityMapUv:Pe&&f(g.specularIntensityMap.channel),transmissionMapUv:O&&f(g.transmissionMap.channel),thicknessMapUv:de&&f(g.thicknessMap.channel),alphaMapUv:xe&&f(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(te||$),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Be||xe),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&te===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ne,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(j=>j.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:Be&&g.map.isVideoTexture===!0&&Gt.getTransfer(g.map.colorSpace)===ln,decodeVideoTextureEmissive:ne&&g.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(g.emissiveMap.colorSpace)===ln,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Wt,flipSided:g.side===zn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:it&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&g.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)M.push(L),M.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(M,g),_(M,g)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function _(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let M=d[g.type],L;if(M){let C=_s[M];L=Vs.clone(C.uniforms)}else L=g.uniforms;return L}function T(g,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new o1(s,M,g,i),c.push(L),h.set(M,L)),L}function E(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:y}}function h1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function u1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Hg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function kg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,_){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:_},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=_),e++,v}function l(d,f,p,x,m,_,v){v.reversedDepth===!0&&(m=-m);let T=a(d,f,p,x,m,_);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):t.push(T)}function c(d,f,p,x,m,_){let v=a(d,f,p,x,m,_);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||u1),n.length>1&&n.sort(f||Hg),i.length>1&&i.sort(f||Hg)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function d1(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new kg,s.set(n,[o])):i>=r.length?(o=new kg,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function f1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new _e};break;case"SpotLight":t={position:new A,direction:new A,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function p1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function g1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function _1(s){let e=new f1,t=p1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new A,r=new At,o=new At;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,_=0,v=0,T=0,E=0,w=0,y=0,g=0,M=0,L=0;c.sort(g1);for(let U=0,P=c.length;U<P;U++){let N=c[U],F=N.color,W=N.intensity,G=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===fr?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=F.r*W,u+=F.g*W,d+=F.b*W;else if(N.isSunLight){let fe=e.get(N);if(fe.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,se=t.get(N);se.shadowIntensity=z.intensity,se.shadowBias=z.bias,se.shadowNormalBias=z.normalBias,se.shadowRadius=z.radius,se.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=se,n.sunShadowMap[p]=H;let Se=z.getViewportCount();for(let Ne=0;Ne<Se;Ne++)n.sunShadowMatrix[x+Ne]=z.getMatrix(Ne),n.sunShadowCascade[x+Ne]=z._cascadeData[Ne];x+=Se,p++}n.sun[f]=fe,f++}else if(N.isDirectionalLight){let fe=e.get(N);if(fe.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,se=t.get(N);se.shadowIntensity=z.intensity,se.shadowBias=z.bias,se.shadowNormalBias=z.normalBias,se.shadowRadius=z.radius,se.shadowMapSize=z.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=N.shadow.matrix,w++}n.directional[m]=fe,m++}else if(N.isSpotLight){let fe=e.get(N);fe.position.setFromMatrixPosition(N.matrixWorld),fe.color.copy(F).multiplyScalar(W),fe.distance=G,fe.coneCos=Math.cos(N.angle),fe.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),fe.decay=N.decay,n.spot[v]=fe;let z=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,z.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[v]=z.matrix,N.castShadow){let se=t.get(N);se.shadowIntensity=z.intensity,se.shadowBias=z.bias,se.shadowNormalBias=z.normalBias,se.shadowRadius=z.radius,se.shadowMapSize=z.mapSize,n.spotShadow[v]=se,n.spotShadowMap[v]=H,g++}v++}else if(N.isRectAreaLight){let fe=e.get(N);fe.color.copy(F).multiplyScalar(W),fe.halfWidth.set(N.width*.5,0,0),fe.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=fe,T++}else if(N.isPointLight){let fe=e.get(N);if(fe.color.copy(N.color).multiplyScalar(N.intensity),fe.distance=N.distance,fe.decay=N.decay,N.castShadow){let z=N.shadow,se=t.get(N);se.shadowIntensity=z.intensity,se.shadowBias=z.bias,se.shadowNormalBias=z.normalBias,se.shadowRadius=z.radius,se.shadowMapSize=z.mapSize,se.shadowCameraNear=z.camera.near,se.shadowCameraFar=z.camera.far,n.pointShadow[_]=se,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=N.shadow.matrix,y++}n.point[_]=fe,_++}else if(N.isHemisphereLight){let fe=e.get(N);fe.skyColor.copy(N.color).multiplyScalar(W),fe.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[E]=fe,E++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==_||C.spotLength!==v||C.rectAreaLength!==T||C.hemiLength!==E||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==y||C.numSpotShadows!==g||C.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=_,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=m,C.pointLength=_,C.spotLength=v,C.rectAreaLength=T,C.hemiLength=E,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=y,C.numSpotShadows=g,C.numSpotMaps=M,n.version=m1++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,_=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let E=c[v];if(E.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(_),u++}else if(E.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(_),d++}else if(E.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(_),p++}else if(E.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(_),o.identity(),r.copy(E.matrixWorld),r.premultiply(_),o.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(_),f++}else if(E.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function zg(s){let e=new _1(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function x1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new zg(s),e.set(i,[a])):r>=o.length?(a=new zg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function T1(s,e,t){let n=new rr,i=new le,r=new le,o=new rn,a=new Mh,l=new Eh,c={},h=t.maxTextureSize,u={[fs]:zn,[zn]:fs,[Wt]:Wt},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:y1,fragmentShader:M1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new qt;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new K(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let _=this.type;this.render=function(y,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===P0&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let L=s.getRenderTarget(),C=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),P=s.state;P.setBlending(zs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=_!==this.type;N&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=y.length;F<W;F++){let G=y[F],H=G.shadow;if(H===void 0){Mt("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let fe=H.getFrameExtents();i.multiply(fe),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/fe.x),i.x=r.x*fe.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/fe.y),i.y=r.y*fe.y,H.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Yo){if(G.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new kn(i.x,i.y,{format:fr,type:Pn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new Ls(i.x,i.y,Jn),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=hs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Tn,H.map.depthTexture.magFilter=Tn}else G.isPointLight?(H.map=new Nl(i.x),H.map.depthTexture=new Wa(i.x,Qi)):(H.map=new kn(i.x,i.y),H.map.depthTexture=new Ls(i.x,i.y,Qi)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=hs,this.type===Vr?(H.map.depthTexture.compareFunction=z?Af:Rf,H.map.depthTexture.minFilter=wn,H.map.depthTexture.magFilter=wn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Tn,H.map.depthTexture.magFilter=Tn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let se=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,M);let Se=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Ne=0;Ne<se;Ne++){let he=H.getCamera(Ne);if(G.isPointLight){let k=H.camera,ie=H.matrix,Me=G.distance||k.far;Me!==k.far&&(k.far=Me,k.updateProjectionMatrix()),Ll.setFromMatrixPosition(G.matrixWorld),k.position.copy(Ll),Gf.copy(k.position),Gf.add(E1[Ne]),k.up.copy(v1[Ne]),k.lookAt(Gf),k.updateMatrixWorld(),ie.makeTranslation(-Ll.x,-Ll.y,-Ll.z),Gg.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Gg,k.coordinateSystem,k.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Ne),s.clear();else{Ne===0&&(s.setRenderTarget(H.map),s.clear());let k=H.getViewport(Ne);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),P.viewport(o)}n=H.getFrustum(Ne),E(g,M,he,G,Se,this.type)}H.isPointLightShadow!==!0&&this.type===Yo&&v(H,M),H.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(L,C,U)};function v(y,g){let M=e.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new kn(i.x,i.y,{format:fr,type:Pn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(g,null,M,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(g,null,M,f,x,null)}function T(y,g,M,L){let C=null,U=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)C=U;else if(C=M.isPointLight===!0?l:a,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=C.uuid,N=g.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let W=F[N];W===void 0&&(W=C.clone(),F[N]=W,g.addEventListener("dispose",w)),C=W}if(C.visible=g.visible,C.wireframe=g.wireframe,L===Yo?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=s.properties.get(C);P.light=M}return C}function E(y,g,M,L,C,U){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===Yo)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let F=e.update(y),W=y.material;if(Array.isArray(W)){let G=F.groups;for(let H=0,fe=G.length;H<fe;H++){let z=G[H],se=W[z.materialIndex];if(se&&se.visible){let Se=T(y,se,L,U);y.onBeforeShadow(s,y,g,M,F,Se,z),s.renderBufferDirect(M,null,F,Se,y,z),y.onAfterShadow(s,y,g,M,F,Se,z)}}}else if(W.visible){let G=T(y,W,L,U);y.onBeforeShadow(s,y,g,M,F,G,null),s.renderBufferDirect(M,null,F,G,y,null),y.onAfterShadow(s,y,g,M,F,G,null)}}let N=y.children;for(let F=0,W=N.length;F<W;F++)E(N[F],g,M,L,C,U)}function w(y){y.target.removeEventListener("dispose",w);for(let M in c){let L=c[M],C=y.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function S1(s,e){function t(){let O=!1,de=new rn,V=null,xe=new rn(0,0,0,0);return{setMask:function(Ie){V!==Ie&&!O&&(s.colorMask(Ie,Ie,Ie,Ie),V=Ie)},setLocked:function(Ie){O=Ie},setClear:function(Ie,Te,it,ve,Je){Je===!0&&(Ie*=ve,Te*=ve,it*=ve),de.set(Ie,Te,it,ve),xe.equals(de)===!1&&(s.clearColor(Ie,Te,it,ve),xe.copy(de))},reset:function(){O=!1,V=null,xe.set(-1,0,0,0)}}}function n(){let O=!1,de=!1,V=null,xe=null,Ie=null;return{setReversed:function(Te){if(de!==Te){let it=e.get("EXT_clip_control");Te?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),de=Te;let ve=Ie;Ie=null,this.setClear(ve)}},getReversed:function(){return de},setTest:function(Te){Te?pe(s.DEPTH_TEST):Fe(s.DEPTH_TEST)},setMask:function(Te){V!==Te&&!O&&(s.depthMask(Te),V=Te)},setFunc:function(Te){if(de&&(Te=fg[Te]),xe!==Te){switch(Te){case nh:s.depthFunc(s.NEVER);break;case ih:s.depthFunc(s.ALWAYS);break;case sh:s.depthFunc(s.LESS);break;case Ro:s.depthFunc(s.LEQUAL);break;case rh:s.depthFunc(s.EQUAL);break;case oh:s.depthFunc(s.GEQUAL);break;case ah:s.depthFunc(s.GREATER);break;case lh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=Te}},setLocked:function(Te){O=Te},setClear:function(Te){Ie!==Te&&(Ie=Te,de&&(Te=1-Te),s.clearDepth(Te))},reset:function(){O=!1,V=null,xe=null,Ie=null,de=!1}}}function i(){let O=!1,de=null,V=null,xe=null,Ie=null,Te=null,it=null,ve=null,Je=null;return{setTest:function(Ue){O||(Ue?pe(s.STENCIL_TEST):Fe(s.STENCIL_TEST))},setMask:function(Ue){de!==Ue&&!O&&(s.stencilMask(Ue),de=Ue)},setFunc:function(Ue,j,me){(V!==Ue||xe!==j||Ie!==me)&&(s.stencilFunc(Ue,j,me),V=Ue,xe=j,Ie=me)},setOp:function(Ue,j,me){(Te!==Ue||it!==j||ve!==me)&&(s.stencilOp(Ue,j,me),Te=Ue,it=j,ve=me)},setLocked:function(Ue){O=Ue},setClear:function(Ue){Je!==Ue&&(s.clearStencil(Ue),Je=Ue)},reset:function(){O=!1,de=null,V=null,xe=null,Ie=null,Te=null,it=null,ve=null,Je=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,_=null,v=null,T=null,E=null,w=null,y=null,g=null,M=new _e(0,0,0),L=0,C=!1,U=null,P=null,N=null,F=null,W=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,fe=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=fe>=1):z.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=fe>=2);let se=null,Se={},Ne=s.getParameter(s.SCISSOR_BOX),he=s.getParameter(s.VIEWPORT),k=new rn().fromArray(Ne),ie=new rn().fromArray(he);function Me(O,de,V,xe){let Ie=new Uint8Array(4),Te=s.createTexture();s.bindTexture(O,Te),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<V;it++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(de+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return Te}let ae={};ae[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(s.DEPTH_TEST),o.setFunc(Ro),te(!1),be(pf),pe(s.CULL_FACE),Le(zs);function pe(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Fe(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function mt(O,de){return O===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===de&&d[s.READ_FRAMEBUFFER]===de?!1:(s.bindFramebuffer(s.FRAMEBUFFER,de),d[s.DRAW_FRAMEBUFFER]=de,d[s.READ_FRAMEBUFFER]=de,!0):d[O]===de?!1:(s.bindFramebuffer(O,de),d[O]=de,!0)}function Be(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),d[O]||null}function Xe(O,de){let V=p,xe=!1;if(O){V=f.get(de),V===void 0&&(V=[],f.set(de,V));let Ie=O.textures;if(V.length!==Ie.length||V[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,it=Ie.length;Te<it;Te++)V[Te]=s.COLOR_ATTACHMENT0+Te;V.length=Ie.length,xe=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,xe=!0);xe&&s.drawBuffers(V)}function tt(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let re={[Wr]:s.FUNC_ADD,[L0]:s.FUNC_SUBTRACT,[D0]:s.FUNC_REVERSE_SUBTRACT};re[N0]=s.MIN,re[F0]=s.MAX;let Ce={[U0]:s.ZERO,[B0]:s.ONE,[O0]:s.SRC_COLOR,[_f]:s.SRC_ALPHA,[W0]:s.SRC_ALPHA_SATURATE,[G0]:s.DST_COLOR,[k0]:s.DST_ALPHA,[H0]:s.ONE_MINUS_SRC_COLOR,[xf]:s.ONE_MINUS_SRC_ALPHA,[V0]:s.ONE_MINUS_DST_COLOR,[z0]:s.ONE_MINUS_DST_ALPHA,[X0]:s.CONSTANT_COLOR,[q0]:s.ONE_MINUS_CONSTANT_COLOR,[Y0]:s.CONSTANT_ALPHA,[Z0]:s.ONE_MINUS_CONSTANT_ALPHA};function Le(O,de,V,xe,Ie,Te,it,ve,Je,Ue){if(O===zs){m===!0&&(Fe(s.BLEND),m=!1);return}if(m===!1&&(pe(s.BLEND),m=!0),O!==I0){if(O!==_||Ue!==C){if((v!==Wr||w!==Wr)&&(s.blendEquation(s.FUNC_ADD),v=Wr,w=Wr),Ue)switch(O){case ur:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tn:s.blendFunc(s.ONE,s.ONE);break;case mf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:wt("WebGLState: Invalid blending: ",O);break}else switch(O){case ur:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mf:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gf:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",O);break}T=null,E=null,y=null,g=null,M.set(0,0,0),L=0,_=O,C=Ue}return}Ie=Ie||de,Te=Te||V,it=it||xe,(de!==v||Ie!==w)&&(s.blendEquationSeparate(re[de],re[Ie]),v=de,w=Ie),(V!==T||xe!==E||Te!==y||it!==g)&&(s.blendFuncSeparate(Ce[V],Ce[xe],Ce[Te],Ce[it]),T=V,E=xe,y=Te,g=it),(ve.equals(M)===!1||Je!==L)&&(s.blendColor(ve.r,ve.g,ve.b,Je),M.copy(ve),L=Je),_=O,C=!1}function Z(O,de){O.side===Wt?Fe(s.CULL_FACE):pe(s.CULL_FACE);let V=O.side===zn;de&&(V=!V),te(V),O.blending===ur&&O.transparent===!1?Le(zs):Le(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let xe=O.stencilWrite;a.setTest(xe),xe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),He(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):Fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function te(O){U!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),U=O)}function be(O){O!==A0?(pe(s.CULL_FACE),O!==P&&(O===pf?s.cullFace(s.BACK):O===C0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Fe(s.CULL_FACE),P=O}function ne(O){O!==N&&(H&&s.lineWidth(O),N=O)}function He(O,de,V){O?(pe(s.POLYGON_OFFSET_FILL),(F!==de||W!==V)&&(F=de,W=V,o.getReversed()&&(de=-de,V=-V),s.polygonOffset(de,V))):Fe(s.POLYGON_OFFSET_FILL)}function Ke(O){O?pe(s.SCISSOR_TEST):Fe(s.SCISSOR_TEST)}function $(O){O===void 0&&(O=s.TEXTURE0+G-1),se!==O&&(s.activeTexture(O),se=O)}function B(O,de,V){V===void 0&&(se===null?V=s.TEXTURE0+G-1:V=se);let xe=Se[V];xe===void 0&&(xe={type:void 0,texture:void 0},Se[V]=xe),(xe.type!==O||xe.texture!==de)&&(se!==V&&(s.activeTexture(V),se=V),s.bindTexture(O,de||ae[O]),xe.type=O,xe.texture=de)}function _t(){let O=Se[se];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function lt(){try{s.compressedTexImage2D(...arguments)}catch(O){wt("WebGLState:",O)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(O){wt("WebGLState:",O)}}function De(){try{s.texSubImage2D(...arguments)}catch(O){wt("WebGLState:",O)}}function xt(){try{s.texSubImage3D(...arguments)}catch(O){wt("WebGLState:",O)}}function nt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){wt("WebGLState:",O)}}function yt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){wt("WebGLState:",O)}}function I(){try{s.texStorage2D(...arguments)}catch(O){wt("WebGLState:",O)}}function S(){try{s.texStorage3D(...arguments)}catch(O){wt("WebGLState:",O)}}function J(){try{s.texImage2D(...arguments)}catch(O){wt("WebGLState:",O)}}function Ae(){try{s.texImage3D(...arguments)}catch(O){wt("WebGLState:",O)}}function Re(O){return u[O]!==void 0?u[O]:s.getParameter(O)}function ke(O,de){u[O]!==de&&(s.pixelStorei(O,de),u[O]=de)}function Ye(O){k.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),k.copy(O))}function ge(O){ie.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ie.copy(O))}function ue(O,de){let V=c.get(de);V===void 0&&(V=new WeakMap,c.set(de,V));let xe=V.get(O);xe===void 0&&(xe=s.getUniformBlockIndex(de,O.name),s.uniformBlockBinding(de,xe,xe),V.set(O,xe))}function Ze(O,de,V){let Ie=c.get(de).get(O);l[Ie]!==V&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ie,V),l[Ie]=V)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},se=null,Se={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,_=null,v=null,T=null,E=null,w=null,y=null,g=null,M=new _e(0,0,0),L=0,C=!1,U=null,P=null,N=null,F=null,W=null,k.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:Fe,bindFramebuffer:mt,getBoundFramebuffer:Be,drawBuffers:Xe,useProgram:tt,setBlending:Le,setMaterial:Z,setFlipSided:te,setCullFace:be,setLineWidth:ne,setPolygonOffset:He,setScissorTest:Ke,activeTexture:$,bindTexture:B,unbindTexture:_t,compressedTexImage2D:lt,compressedTexImage3D:Ee,texImage2D:J,texImage3D:Ae,pixelStorei:ke,getParameter:Re,updateUBOMapping:ue,uniformBlockBinding:Ze,texStorage2D:I,texStorage3D:S,texSubImage2D:De,texSubImage3D:xt,compressedTexSubImage2D:nt,compressedTexSubImage3D:yt,scissor:Ye,viewport:ge,reset:Pe}}function w1(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,S){return m?new OffscreenCanvas(I,S):Po("canvas")}function v(I,S,J){let Ae=1,Re=yt(I);if((Re.width>J||Re.height>J)&&(Ae=J/Math.max(Re.width,Re.height)),Ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ke=Math.floor(Ae*Re.width),Ye=Math.floor(Ae*Re.height);d===void 0&&(d=_(ke,Ye));let ge=S?_(ke,Ye):d;return ge.width=ke,ge.height=Ye,ge.getContext("2d").drawImage(I,0,0,ke,Ye),Mt("WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+ke+"x"+Ye+")."),ge}else return"data"in I&&Mt("WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),I;return I}function T(I){return I.type===Jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function E(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,S,J,Ae,Re,ke=!1){if(I!==null){if(s[I]!==void 0)return s[I];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ye;Ae&&(Ye=e.get("EXT_texture_norm16"),Ye||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=S;if(S===s.RED&&(J===s.FLOAT&&(ge=s.R32F),J===s.HALF_FLOAT&&(ge=s.R16F),J===s.UNSIGNED_BYTE&&(ge=s.R8),J===s.UNSIGNED_SHORT&&Ye&&(ge=Ye.R16_EXT),J===s.SHORT&&Ye&&(ge=Ye.R16_SNORM_EXT)),S===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.R8UI),J===s.UNSIGNED_SHORT&&(ge=s.R16UI),J===s.UNSIGNED_INT&&(ge=s.R32UI),J===s.BYTE&&(ge=s.R8I),J===s.SHORT&&(ge=s.R16I),J===s.INT&&(ge=s.R32I)),S===s.RG&&(J===s.FLOAT&&(ge=s.RG32F),J===s.HALF_FLOAT&&(ge=s.RG16F),J===s.UNSIGNED_BYTE&&(ge=s.RG8),J===s.UNSIGNED_SHORT&&Ye&&(ge=Ye.RG16_EXT),J===s.SHORT&&Ye&&(ge=Ye.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.RG8UI),J===s.UNSIGNED_SHORT&&(ge=s.RG16UI),J===s.UNSIGNED_INT&&(ge=s.RG32UI),J===s.BYTE&&(ge=s.RG8I),J===s.SHORT&&(ge=s.RG16I),J===s.INT&&(ge=s.RG32I)),S===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),J===s.UNSIGNED_INT&&(ge=s.RGB32UI),J===s.BYTE&&(ge=s.RGB8I),J===s.SHORT&&(ge=s.RGB16I),J===s.INT&&(ge=s.RGB32I)),S===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),J===s.UNSIGNED_INT&&(ge=s.RGBA32UI),J===s.BYTE&&(ge=s.RGBA8I),J===s.SHORT&&(ge=s.RGBA16I),J===s.INT&&(ge=s.RGBA32I)),S===s.RGB&&(J===s.UNSIGNED_SHORT&&Ye&&(ge=Ye.RGB16_EXT),J===s.SHORT&&Ye&&(ge=Ye.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(ge=s.R11F_G11F_B10F)),S===s.RGBA){let ue=ke?Fa:Gt.getTransfer(Re);J===s.FLOAT&&(ge=s.RGBA32F),J===s.HALF_FLOAT&&(ge=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ge=ue===ln?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Ye&&(ge=Ye.RGBA16_EXT),J===s.SHORT&&Ye&&(ge=Ye.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function g(I,S){let J;return I?S===null||S===Qi||S===Yr?J=s.DEPTH24_STENCIL8:S===Jn?J=s.DEPTH32F_STENCIL8:S===Ko&&(J=s.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qi||S===Yr?J=s.DEPTH_COMPONENT24:S===Jn?J=s.DEPTH_COMPONENT32F:S===Ko&&(J=s.DEPTH_COMPONENT16),J}function M(I,S){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Tn&&I.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function L(I){let S=new WeakRef(I);n.get(I).__ref=S,p.add(S),x.register(I,S,S)}function C(I){let S=n.get(I).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function U(I){N(I.target)}function P(I){F(I.target)}function N(I){I.removeEventListener("dispose",U),C(I),G(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function F(I){I.removeEventListener("dispose",P),C(I),fe(I)}function W(){for(let I of p){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):N(S))}p.clear(),u.clear()}function G(I){let S=n.get(I);if(S.__webglInit===void 0)return;let J=I.source,Ae=f.get(J);if(Ae){let Re=Ae[S.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&H(I),Object.keys(Ae).length===0&&f.delete(J)}n.remove(I)}function H(I){let S=n.get(I);s.deleteTexture(S.__webglTexture);let J=I.source,Ae=f.get(J);delete Ae[S.__cacheKey],o.memory.textures--}function fe(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let J=I.depthTexture;if(J&&J.renderTarget===I&&N(J),I.isWebGLCubeRenderTarget)for(let Re=0;Re<6;Re++){if(Array.isArray(S.__webglFramebuffer[Re]))for(let ke=0;ke<S.__webglFramebuffer[Re].length;ke++)s.deleteFramebuffer(S.__webglFramebuffer[Re][ke]);else s.deleteFramebuffer(S.__webglFramebuffer[Re]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Re])}else{if(Array.isArray(S.__webglFramebuffer))for(let Re=0;Re<S.__webglFramebuffer.length;Re++)s.deleteFramebuffer(S.__webglFramebuffer[Re]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Re=0;Re<S.__webglColorRenderbuffer.length;Re++)S.__webglColorRenderbuffer[Re]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Re]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Ae=I.textures;for(let Re=0,ke=Ae.length;Re<ke;Re++){let Ye=n.get(Ae[Re]);Ye.__webglTexture&&(s.deleteTexture(Ye.__webglTexture),o.memory.textures--),n.remove(Ae[Re])}n.remove(I)}let z=0;function se(){z=0}function Se(){return z}function Ne(I){z=I}function he(){let I=z;return I>=i.maxTextures&&Mt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,I}function k(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function ie(I,S){let J=n.get(I);if(I.isVideoTexture&&xt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let Ae=I.image;if(Ae===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(J,I,S);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+S)}function Me(I,S){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){Le(J,I,S);return}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+S)}function ae(I,S){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){Le(J,I,S);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+S)}function pe(I,S){let J=n.get(I);if(I.version>0&&J.__version!==I.version){Z(J,I,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+S)}let Fe={[vn]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[Ao]:s.MIRRORED_REPEAT},mt={[Tn]:s.NEAREST,[Zo]:s.NEAREST_MIPMAP_NEAREST,[vl]:s.NEAREST_MIPMAP_LINEAR,[wn]:s.LINEAR,[Lh]:s.LINEAR_MIPMAP_NEAREST,[ji]:s.LINEAR_MIPMAP_LINEAR},Be={[rg]:s.NEVER,[Cf]:s.ALWAYS,[og]:s.LESS,[Rf]:s.LEQUAL,[ag]:s.EQUAL,[Af]:s.GEQUAL,[lg]:s.GREATER,[cg]:s.NOTEQUAL};function Xe(I,S){let J=S.magFilter,Ae=S.minFilter;if(S.type===Jn&&S.format!==hs&&S.format!==ms&&e.has("OES_texture_float_linear")===!1&&((J!==Tn||Ae!==Tn&&Ae!==Zo)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Tn,Ae=Ae!==Tn&&Ae!==wn&&S.mipmaps.length>0?Zo:Tn),s.texParameteri(I,s.TEXTURE_WRAP_S,Fe[S.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Fe[S.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Fe[S.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,mt[J]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,mt[Ae]),S.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Tn||S.minFilter!==vl&&S.minFilter!==ji||S.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Re=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function tt(I,S){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",U),L(S));let Ae=S.source,Re=f.get(Ae);Re===void 0&&(Re={},f.set(Ae,Re));let ke=k(S);if(ke!==I.__cacheKey){Re[ke]===void 0&&(Re[ke]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Re[ke].usedTimes++;let Ye=Re[I.__cacheKey];Ye!==void 0&&(Re[I.__cacheKey].usedTimes--,Ye.usedTimes===0&&H(S)),I.__cacheKey=ke,I.__webglTexture=Re[ke].texture}return J}function re(I,S,J){return Math.floor(Math.floor(I/J)/S)}function Ce(I,S,J,Ae){let ke=I.updateRanges;if(ke.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,J,Ae,S.data);else{ke.sort((Pe,O)=>Pe.start-O.start);let Ye=0;for(let Pe=1;Pe<ke.length;Pe++){let O=ke[Ye],de=ke[Pe],V=O.start+O.count,xe=re(de.start,S.width,4),Ie=re(O.start,S.width,4);de.start<=V+1&&xe===Ie&&re(de.start+de.count-1,S.width,4)===xe?O.count=Math.max(O.count,de.start+de.count-O.start):(++Ye,ke[Ye]=de)}ke.length=Ye+1;let ge=t.getParameter(s.UNPACK_ROW_LENGTH),ue=t.getParameter(s.UNPACK_SKIP_PIXELS),Ze=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let Pe=0,O=ke.length;Pe<O;Pe++){let de=ke[Pe],V=Math.floor(de.start/4),xe=Math.ceil(de.count/4),Ie=V%S.width,Te=Math.floor(V/S.width),it=xe,ve=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(s.TEXTURE_2D,0,Ie,Te,it,ve,J,Ae,S.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ge),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ze)}}function Le(I,S,J){let Ae=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Ae=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Ae=s.TEXTURE_3D);let Re=tt(I,S),ke=S.source;t.bindTexture(Ae,I.__webglTexture,s.TEXTURE0+J);let Ye=n.get(ke);if(ke.version!==Ye.__version||Re===!0){if(t.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ve=Gt.getPrimaries(Gt.workingColorSpace),Je=S.colorSpace===es?null:Gt.getPrimaries(S.colorSpace),Ue=S.colorSpace===es||ve===Je?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let ue=v(S.image,!1,i.maxTextureSize);ue=nt(S,ue);let Ze=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),O=y(S.internalFormat,Ze,Pe,S.normalized,S.colorSpace,S.isVideoTexture);Xe(Ae,S);let de,V=S.mipmaps,xe=S.isVideoTexture!==!0,Ie=Ye.__version===void 0||Re===!0,Te=ke.dataReady,it=M(S,ue);if(S.isDepthTexture)O=g(S.format===ms,S.type),Ie&&(xe?t.texStorage2D(s.TEXTURE_2D,1,O,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,O,ue.width,ue.height,0,Ze,Pe,null));else if(S.isDataTexture)if(V.length>0){xe&&Ie&&t.texStorage2D(s.TEXTURE_2D,it,O,V[0].width,V[0].height);for(let ve=0,Je=V.length;ve<Je;ve++)de=V[ve],xe?Te&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,de.width,de.height,Ze,Pe,de.data):t.texImage2D(s.TEXTURE_2D,ve,O,de.width,de.height,0,Ze,Pe,de.data);S.generateMipmaps=!1}else xe?(Ie&&t.texStorage2D(s.TEXTURE_2D,it,O,ue.width,ue.height),Te&&Ce(S,ue,Ze,Pe)):t.texImage2D(s.TEXTURE_2D,0,O,ue.width,ue.height,0,Ze,Pe,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xe&&Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,O,V[0].width,V[0].height,ue.depth);for(let ve=0,Je=V.length;ve<Je;ve++)if(de=V[ve],S.format!==zi)if(Ze!==null)if(xe){if(Te)if(S.layerUpdates.size>0){let Ue=Hf(de.width,de.height,S.format,S.type);for(let j of S.layerUpdates){let me=de.data.subarray(j*Ue/de.data.BYTES_PER_ELEMENT,(j+1)*Ue/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,j,de.width,de.height,1,Ze,me)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,de.width,de.height,ue.depth,Ze,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,O,de.width,de.height,ue.depth,0,de.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,de.width,de.height,ue.depth,Ze,Pe,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,O,de.width,de.height,ue.depth,0,Ze,Pe,de.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xe&&Ie&&t.texStorage2D(s.TEXTURE_2D,it,O,V[0].width,V[0].height);for(let ve=0,Je=V.length;ve<Je;ve++)de=V[ve],S.format!==zi?Ze!==null?xe?Te&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,de.width,de.height,Ze,de.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,O,de.width,de.height,0,de.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Te&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,de.width,de.height,Ze,Pe,de.data):t.texImage2D(s.TEXTURE_2D,ve,O,de.width,de.height,0,Ze,Pe,de.data)}else if(S.isDataArrayTexture)if(xe){if(Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,O,ue.width,ue.height,ue.depth),Te)if(S.layerUpdates.size>0){let ve=Hf(ue.width,ue.height,S.format,S.type);for(let Je of S.layerUpdates){let Ue=ue.data.subarray(Je*ve/ue.data.BYTES_PER_ELEMENT,(Je+1)*ve/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Je,ue.width,ue.height,1,Ze,Pe,Ue)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ze,Pe,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,ue.width,ue.height,ue.depth,0,Ze,Pe,ue.data);else if(S.isData3DTexture)xe?(Ie&&t.texStorage3D(s.TEXTURE_3D,it,O,ue.width,ue.height,ue.depth),Te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ze,Pe,ue.data)):t.texImage3D(s.TEXTURE_3D,0,O,ue.width,ue.height,ue.depth,0,Ze,Pe,ue.data);else if(S.isFramebufferTexture){if(Ie)if(xe)t.texStorage2D(s.TEXTURE_2D,it,O,ue.width,ue.height);else{let ve=ue.width,Je=ue.height;for(let Ue=0;Ue<it;Ue++)t.texImage2D(s.TEXTURE_2D,Ue,O,ve,Je,0,Ze,Pe,null),ve>>=1,Je>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ve=s.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==ve){ve.appendChild(ue),u.add(S),ve.onpaint=me=>{let ze=me.changedElements;for(let we of u)ze.includes(we.image)&&(we.needsUpdate=!0)},ve.requestPaint();return}let Je;try{Je=ve.getElementImageDefaultSize(ue)}catch(me){if(me.name!=="InvalidStateError")throw me;ve.requestPaint();return}let Ue=Math.ceil(Je.width),j=Math.ceil(Je.height);if(Ue===0||j===0)return;(Ie||I.__width!==Ue||I.__height!==j)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ue,j,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Ue,I.__height=j),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ue,{width:Ue,height:j}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(V.length>0){if(xe&&Ie){let ve=yt(V[0]);t.texStorage2D(s.TEXTURE_2D,it,O,ve.width,ve.height)}for(let ve=0,Je=V.length;ve<Je;ve++)de=V[ve],xe?Te&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,Ze,Pe,de):t.texImage2D(s.TEXTURE_2D,ve,O,Ze,Pe,de);S.generateMipmaps=!1}else if(xe){if(Ie){let ve=yt(ue);t.texStorage2D(s.TEXTURE_2D,it,O,ve.width,ve.height)}Te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ze,Pe,ue)}else t.texImage2D(s.TEXTURE_2D,0,O,Ze,Pe,ue);T(S)&&S.mipmapsAutoUpdate===!0&&E(Ae),Ye.__version=ke.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Z(I,S,J){if(S.image.length!==6)return;let Ae=tt(I,S),Re=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+J);let ke=n.get(Re);if(Re.version!==ke.__version||Ae===!0){t.activeTexture(s.TEXTURE0+J);let Ye=Gt.getPrimaries(Gt.workingColorSpace),ge=S.colorSpace===es?null:Gt.getPrimaries(S.colorSpace),ue=S.colorSpace===es||Ye===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ze=S.isCompressedTexture||S.image[0].isCompressedTexture,Pe=S.image[0]&&S.image[0].isDataTexture,O=[];for(let j=0;j<6;j++)!Ze&&!Pe?O[j]=v(S.image[j],!0,i.maxCubemapSize):O[j]=Pe?S.image[j].image:S.image[j],O[j]=nt(S,O[j]);let de=O[0],V=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),Ie=y(S.internalFormat,V,xe,S.normalized,S.colorSpace),Te=S.isVideoTexture!==!0,it=ke.__version===void 0||Ae===!0,ve=Re.dataReady,Je=M(S,de);Xe(s.TEXTURE_CUBE_MAP,S);let Ue;if(S.isDepthTexture){if(Ie=g(S.format===ms,S.type),it)if(Te)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ie,de.width,de.height);else for(let j=0;j<6;j++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ie,de.width,de.height,0,V,xe,null)}else if(Ze){Te&&it&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,Ie,de.width,de.height);for(let j=0;j<6;j++){Ue=O[j].mipmaps;for(let me=0;me<Ue.length;me++){let ze=Ue[me];S.format!==zi?V!==null?Te?ve&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,0,0,ze.width,ze.height,V,ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,Ie,ze.width,ze.height,0,ze.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,0,0,ze.width,ze.height,V,xe,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,me,Ie,ze.width,ze.height,0,V,xe,ze.data)}}}else{if(Ue=S.mipmaps,Te&&it){Ue.length>0&&Je++;let j=yt(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,Ie,j.width,j.height)}for(let j=0;j<6;j++)if(Pe){Te?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,O[j].width,O[j].height,V,xe,O[j].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ie,O[j].width,O[j].height,0,V,xe,O[j].data);for(let me=0;me<Ue.length;me++){let we=Ue[me].image[j].image;Te?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,0,0,we.width,we.height,V,xe,we.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,Ie,we.width,we.height,0,V,xe,we.data)}}else{Te?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,V,xe,O[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ie,V,xe,O[j]);for(let me=0;me<Ue.length;me++){let ze=Ue[me];Te?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,0,0,V,xe,ze.image[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,me+1,Ie,V,xe,ze.image[j])}}}T(S)&&S.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),ke.__version=Re.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function te(I,S,J,Ae,Re,ke){let Ye=r.convert(J.format,J.colorSpace),ge=r.convert(J.type),ue=y(J.internalFormat,Ye,ge,J.normalized,J.colorSpace),Ze=n.get(S),Pe=n.get(J);if(Pe.__renderTarget=S,!Ze.__hasExternalTextures){let O=Math.max(1,S.width>>ke),de=Math.max(1,S.height>>ke);Re===s.TEXTURE_3D||Re===s.TEXTURE_2D_ARRAY?t.texImage3D(Re,ke,ue,O,de,S.depth,0,Ye,ge,null):t.texImage2D(Re,ke,ue,O,de,0,Ye,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),De(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ae,Re,Pe.__webglTexture,0,Ee(S)):(Re===s.TEXTURE_2D||Re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Ae,Re,Pe.__webglTexture,ke),t.bindFramebuffer(s.FRAMEBUFFER,null)}function be(I,S,J){if(s.bindRenderbuffer(s.RENDERBUFFER,I),S.depthBuffer){let Ae=S.depthTexture,Re=Ae&&Ae.isDepthTexture?Ae.type:null,ke=g(S.stencilBuffer,Re),Ye=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;De(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(S),ke,S.width,S.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(S),ke,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ke,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ye,s.RENDERBUFFER,I)}else{let Ae=S.textures;for(let Re=0;Re<Ae.length;Re++){let ke=Ae[Re],Ye=r.convert(ke.format,ke.colorSpace),ge=r.convert(ke.type),ue=y(ke.internalFormat,Ye,ge,ke.normalized,ke.colorSpace);De(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(S),ue,S.width,S.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(S),ue,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ue,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ne(I,S,J){let Ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Re=n.get(S.depthTexture);Re.__renderTarget=S;let ke=Ae?S.depthTexture.image[0]:S.depthTexture.image;(!Re.__webglTexture||ke.width!==S.width||ke.height!==S.height)&&(ke.width=S.width,ke.height=S.height,S.depthTexture.needsUpdate=!0),Ae?pe(S.depthTexture,0):ie(S.depthTexture,0);let Ye=Re.__webglTexture,ge=Ee(S),ue=Ae?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Ze=S.depthTexture.format===ms?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===hs)De(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ze,ue,Ye,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,Ze,ue,Ye,0);else if(S.depthTexture.format===ms)De(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ze,ue,Ye,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,Ze,ue,Ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(I){let S=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Ae=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Ae){let Re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Ae.removeEventListener("dispose",Re)};Ae.addEventListener("dispose",Re),S.__depthDisposeCallback=Re}S.__boundDepthTexture=Ae}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let Ae=0;Ae<6;Ae++)ne(S.__webglFramebuffer[Ae],I,Ae);else I.texture.mipmaps.length>0?ne(S.__webglFramebuffer[0],I,0):ne(S.__webglFramebuffer,I,0);else if(J){S.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Ae]),S.__webglDepthbuffer[Ae]===void 0)S.__webglDepthbuffer[Ae]=s.createRenderbuffer(),be(S.__webglDepthbuffer[Ae],I,!1);else{let Re=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ke=S.__webglDepthbuffer[Ae];s.bindRenderbuffer(s.RENDERBUFFER,ke),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,ke)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),be(S.__webglDepthbuffer,I,!1);else{let Re=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ke=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ke),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,ke)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(I,S,J){let Ae=n.get(I);S!==void 0&&te(Ae.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&He(I)}function $(I){let S=I.texture,J=n.get(I),Ae=n.get(S);I.addEventListener("dispose",P),L(I);let Re=I.textures,ke=I.isWebGLCubeRenderTarget===!0,Ye=Re.length>1;if(Ye||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture()),Ae.__version=S.version,o.memory.textures++),ke){J.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(S.mipmaps.length>0){J.__webglFramebuffer[ge]=[];for(let ue=0;ue<S.mipmaps.length;ue++)J.__webglFramebuffer[ge][ue]=s.createFramebuffer()}else J.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(S.mipmaps.length>0){J.__webglFramebuffer=[];for(let ge=0;ge<S.mipmaps.length;ge++)J.__webglFramebuffer[ge]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Ye)for(let ge=0,ue=Re.length;ge<ue;ge++){let Ze=n.get(Re[ge]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&De(I)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ge=0;ge<Re.length;ge++){let ue=Re[ge];J.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[ge]);let Ze=r.convert(ue.format,ue.colorSpace),Pe=r.convert(ue.type),O=y(ue.internalFormat,Ze,Pe,ue.normalized,ue.colorSpace,I.isXRRenderTarget===!0),de=Ee(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,de,O,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,J.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),be(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ke){t.bindTexture(s.TEXTURE_CUBE_MAP,Ae.__webglTexture),Xe(s.TEXTURE_CUBE_MAP,S);for(let ge=0;ge<6;ge++)if(S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)te(J.__webglFramebuffer[ge][ue],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ue);else te(J.__webglFramebuffer[ge],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);T(S)?E(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Ye){for(let ge=0,ue=Re.length;ge<ue;ge++){let Ze=Re[ge],Pe=n.get(Ze),O=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,Pe.__webglTexture),Xe(O,Ze),te(J.__webglFramebuffer,I,Ze,s.COLOR_ATTACHMENT0+ge,O,0),T(Ze)&&E(O)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,Ae.__webglTexture),Xe(ge,S),S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)te(J.__webglFramebuffer[ue],I,S,s.COLOR_ATTACHMENT0,ge,ue);else te(J.__webglFramebuffer,I,S,s.COLOR_ATTACHMENT0,ge,0);T(S)?E(ge):S.mipmaps.length>0&&s.texParameteri(ge,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&He(I)}function B(I){let S=I.textures;for(let J=0,Ae=S.length;J<Ae;J++){let Re=S[J];if(T(Re)&&Re.mipmapsAutoUpdate===!0){let ke=w(I),Ye=n.get(Re).__webglTexture;t.bindTexture(ke,Ye),E(ke),t.unbindTexture()}}}let _t=[];function lt(I){if(I.samples>0){if(De(I)===!1){let S=I.textures,J=I.width,Ae=I.height,Re=s.COLOR_BUFFER_BIT,ke=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ye=n.get(I),ge=S.length>1;if(ge)for(let Ze=0;Ze<S.length;Ze++)t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ze,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ze,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Ze=0;Ze<S.length;Ze++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Re|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Re|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ze]);let Pe=n.get(S[Ze]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,J,Ae,0,0,J,Ae,Re,s.NEAREST),l===!0&&(_t.length=0,_t.push(s.COLOR_ATTACHMENT0+Ze),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_t.push(ke),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Ze=0;Ze<S.length;Ze++){t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ze,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ze]);let Pe=n.get(S[Ze]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ze,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Ee(I){return Math.min(i.maxSamples,I.samples)}function De(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function nt(I,S){let J=I.colorSpace,Ae=I.format,Re=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==ri&&J!==es&&(Gt.getTransfer(J)===ln?(Ae!==zi||Re!==bi)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",J)),S}function yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=se,this.getTextureUnits=Se,this.setTextureUnits=Ne,this.setTexture2D=ie,this.setTexture2DArray=Me,this.setTexture3D=ae,this.setTextureCube=pe,this.rebindTextures=Ke,this.setupRenderTarget=$,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=te,this.useMultisampledRTT=De,this.dispose=W}function b1(s,e){function t(n,i=es){let r,o=Gt.getTransfer(i);if(n===bi)return s.UNSIGNED_BYTE;if(n===Nh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mf)return s.BYTE;if(n===Ef)return s.SHORT;if(n===Ko)return s.UNSIGNED_SHORT;if(n===Dh)return s.INT;if(n===Qi)return s.UNSIGNED_INT;if(n===Jn)return s.FLOAT;if(n===Pn)return s.HALF_FLOAT;if(n===Sf)return s.ALPHA;if(n===wf)return s.RGB;if(n===zi)return s.RGBA;if(n===hs)return s.DEPTH_COMPONENT;if(n===ms)return s.DEPTH_STENCIL;if(n===Uh)return s.RED;if(n===Bh)return s.RED_INTEGER;if(n===fr)return s.RG;if(n===Oh)return s.RG_INTEGER;if(n===Hh)return s.RGBA_INTEGER;if(n===Tl||n===Sl||n===wl||n===bl)if(o===ln)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kh||n===zh||n===Gh||n===Vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wh||n===Xh||n===qh||n===Yh||n===Zh||n===Rl||n===Kh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wh||n===Xh)return o===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yh)return r.COMPRESSED_R11_EAC;if(n===Zh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rl)return r.COMPRESSED_RG11_EAC;if(n===Kh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jh||n===$h||n===jh||n===Qh||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$h)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===iu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===su)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ru)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ou)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===au)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hu||n===uu||n===du)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hu)return o===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===du)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fu||n===pu||n===Al||n===mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function P1(s,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Uf(s)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,v,T,E){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),u(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),d(m,_),_.isMeshPhysicalMaterial&&f(m,_,E)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),x(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,T):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===zn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===zn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=e.get(_),T=v.envMap,E=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qg),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,T){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=T*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function u(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function d(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===zn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){let v=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function I1(s,e,t,n){let i={},r={};function o(v,T){let E=T.program;n.uniformBlockBinding(v,E,i[v.id])}function a(v,T){let E=i[v.id];E===void 0&&(p(v),E=l(v),i[v.id]=E,v.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(v,w);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let T=s.createBuffer(),E=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(v){let T=i[v.id],E=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let y=0,g=E.length;y<g;y++){let M=E[y];if(Array.isArray(M))for(let L=0,C=M.length;L<C;L++)h(M[L],y,L,w);else h(M,y,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,T,E,w){if(d(v,T,E,w)===!0){let y=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let L=0;L<g.length;L++){let C=g[L],U=x(C,!0);u(C,v.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,v.__data)}}function u(v,T,E){typeof v=="number"||typeof v=="boolean"?T[E]=v:v.isMatrix3?(T[E]=v.elements[0],T[E+1]=v.elements[1],T[E+2]=v.elements[2],T[E+3]=0,T[E+4]=v.elements[3],T[E+5]=v.elements[4],T[E+6]=v.elements[5],T[E+7]=0,T[E+8]=v.elements[6],T[E+9]=v.elements[7],T[E+10]=v.elements[8],T[E+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-E),E):v.toArray(T,E)}function d(v,T,E,w){let y=v.value,g=T+"_"+E;if(Array.isArray(y)){w[g]===void 0&&(w[g]=[]);let M=w[g],L=!1;for(let C=0;C<y.length;C++)f(y[C],M,C)===!0&&(L=!0);return L}return f(y,w,g)}function f(v,T,E){if(T[E]===void 0)return typeof v=="number"||typeof v=="boolean"?T[E]=v:ArrayBuffer.isView(v)?T[E]=v.slice():T[E]=v.clone(),!0;{let w=T[E];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let T=v.uniforms,E=0,w=16;for(let g=0,M=T.length;g<M;g++){let L=Array.isArray(T[g])?T[g]:[T[g]];for(let C=0,U=L.length;C<U;C++){let P=L[C],N=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(T[g])||Array.isArray(P.value),W=E;for(let H=0,fe=N.length;H<fe;H++){let z=N[H],se=x(z,F),Se=E%w,Ne=Se%se.boundary,he=Se+Ne;E+=Ne,he!==0&&w-he<se.storage&&(E+=w-he),H===0&&(W=E),E+=se.storage}let G=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new G((E-W)/Float32Array.BYTES_PER_ELEMENT),P.__offset=W}}let y=E%w;return y>0&&(E+=w-y),v.__size=E,v.__cache={},this}function x(v,T){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(v){let T=v.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function _(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:_}}function D1(){return gs===null&&(gs=new sr(L1,16,16,fr,Pn),gs.name="DFG_LUT",gs.minFilter=wn,gs.magFilter=wn,gs.wrapS=Ti,gs.wrapT=Ti,gs.generateMipmaps=!1,gs.needsUpdate=!0),gs}var YM,ZM,KM,JM,$M,jM,QM,eE,tE,nE,iE,sE,rE,oE,aE,lE,cE,hE,uE,dE,fE,pE,mE,gE,_E,xE,yE,ME,EE,vE,TE,SE,wE,bE,RE,AE,CE,PE,IE,LE,DE,NE,FE,UE,BE,OE,HE,kE,zE,GE,VE,WE,XE,qE,YE,ZE,KE,JE,$E,jE,QE,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,dv,fv,pv,mv,gv,_v,xv,yv,Mv,Ev,vv,Tv,Sv,wv,bv,Rv,Av,Cv,Pv,Iv,Lv,Dv,Nv,Fv,Uv,Bv,Ov,Hv,kv,zv,Gv,Vv,Wv,Xv,qv,Yv,Zv,Kv,Jv,$v,jv,Qv,eT,tT,nT,iT,sT,rT,oT,aT,lT,cT,hT,uT,dT,fT,pT,mT,gT,_T,xT,yT,MT,ET,vT,TT,ST,wT,Yt,Nl,Mu,bT,Sg,RT,Vf,at,_s,xu,CT,Wg,wg,FT,UT,Xg,qg,BT,OT,HT,jo,JT,Yg,Zg,Kg,Jg,$g,jg,bg,Rg,Ag,Cg,Pg,Wf,Xf,qf,zf,$o,HS,kS,Dg,WS,yu,JS,jS,e1,n1,s1,a1,Zf,Kf,m1,y1,M1,E1,v1,Gg,Ll,Gf,R1,A1,Jf,$f,C1,Qg,L1,gs,vu,Fn=fn(()=>{kf();kf();YM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZM=`#ifdef USE_ALPHAHASH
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
#endif`,KM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$M=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,QM=`#ifdef USE_AOMAP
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
#endif`,eE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tE=`#ifdef USE_BATCHING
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
#endif`,nE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oE=`#ifdef USE_IRIDESCENCE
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
#endif`,aE=`#ifdef USE_BUMPMAP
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
#endif`,lE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gE=`#define PI 3.141592653589793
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
} // validated`,_E=`vec3 transformedNormal = objectNormal;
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
#endif`,xE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ME=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vE="gl_FragColor = linearToOutputTexel( gl_FragColor );",TE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,SE=`#ifdef USE_ENVMAP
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
#endif`,wE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bE=`#ifdef USE_ENVMAP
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
#endif`,RE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AE=`#ifdef USE_ENVMAP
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
#endif`,CE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DE=`#ifdef USE_GRADIENTMAP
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
}`,NE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,OE=`#ifdef USE_ANISOTROPY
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
#endif`,HE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VE=`PhysicalMaterial material;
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
#endif`,WE=`uniform sampler2D dfgLUT;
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
}`,XE=`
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
#endif`,qE=`#if defined( RE_IndirectDiffuse )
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
#endif`,YE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,KE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$E=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,Uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`uniform float backgroundBlurriness;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,eT=`#define DISTANCE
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
}`,tT=`#define DISTANCE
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
}`,nT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sT=`uniform float scale;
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
}`,rT=`uniform vec3 diffuse;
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
}`,oT=`#include <common>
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
}`,aT=`uniform vec3 diffuse;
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
}`,lT=`#define LAMBERT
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
}`,cT=`#define LAMBERT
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
}`,hT=`#define MATCAP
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
}`,uT=`#define MATCAP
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
}`,dT=`#define NORMAL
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
}`,fT=`#define NORMAL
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
}`,pT=`#define PHONG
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
}`,mT=`#define PHONG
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
}`,gT=`#define STANDARD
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
}`,_T=`#define STANDARD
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
}`,xT=`#define TOON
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
}`,yT=`#define TOON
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
}`,MT=`uniform float size;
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
}`,ET=`uniform vec3 diffuse;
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
}`,vT=`#include <common>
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
}`,TT=`uniform vec3 color;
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
}`,ST=`uniform float rotation;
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
}`,wT=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:YM,alphahash_pars_fragment:ZM,alphamap_fragment:KM,alphamap_pars_fragment:JM,alphatest_fragment:$M,alphatest_pars_fragment:jM,aomap_fragment:QM,aomap_pars_fragment:eE,batching_pars_vertex:tE,batching_vertex:nE,begin_vertex:iE,beginnormal_vertex:sE,bsdfs:rE,iridescence_fragment:oE,bumpmap_pars_fragment:aE,clipping_planes_fragment:lE,clipping_planes_pars_fragment:cE,clipping_planes_pars_vertex:hE,clipping_planes_vertex:uE,color_fragment:dE,color_pars_fragment:fE,color_pars_vertex:pE,color_vertex:mE,common:gE,defaultnormal_vertex:_E,displacementmap_pars_vertex:xE,displacementmap_vertex:yE,emissivemap_fragment:ME,emissivemap_pars_fragment:EE,colorspace_fragment:vE,colorspace_pars_fragment:TE,envmap_fragment:SE,envmap_common_pars_fragment:wE,envmap_pars_fragment:bE,envmap_pars_vertex:RE,envmap_physical_pars_fragment:OE,envmap_vertex:AE,fog_vertex:CE,fog_pars_vertex:PE,fog_fragment:IE,fog_pars_fragment:LE,gradientmap_pars_fragment:DE,lightmap_pars_fragment:NE,lights_lambert_fragment:FE,lights_lambert_pars_fragment:UE,lights_pars_begin:BE,lights_toon_fragment:HE,lights_toon_pars_fragment:kE,lights_phong_fragment:zE,lights_phong_pars_fragment:GE,lights_physical_fragment:VE,lights_physical_pars_fragment:WE,lights_fragment_begin:XE,lights_fragment_maps:qE,lights_fragment_end:YE,lightprobes_pars_fragment:ZE,logdepthbuf_fragment:KE,logdepthbuf_pars_fragment:JE,logdepthbuf_pars_vertex:$E,logdepthbuf_vertex:jE,map_fragment:QE,map_pars_fragment:ev,map_particle_fragment:tv,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:dv,normal_pars_vertex:fv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:xv,iridescence_pars_fragment:yv,opaque_fragment:Mv,packing:Ev,premultiplied_alpha_fragment:vv,project_vertex:Tv,dithering_fragment:Sv,dithering_pars_fragment:wv,roughnessmap_fragment:bv,roughnessmap_pars_fragment:Rv,shadowmap_pars_fragment:Av,shadowmap_pars_vertex:Cv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Iv,skinbase_vertex:Lv,skinning_pars_vertex:Dv,skinning_vertex:Nv,skinnormal_vertex:Fv,specularmap_fragment:Uv,specularmap_pars_fragment:Bv,tonemapping_fragment:Ov,tonemapping_pars_fragment:Hv,transmission_fragment:kv,transmission_pars_fragment:zv,uv_pars_fragment:Gv,uv_pars_vertex:Vv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:qv,background_frag:Yv,backgroundCube_vert:Zv,backgroundCube_frag:Kv,cube_vert:Jv,cube_frag:$v,depth_vert:jv,depth_frag:Qv,distance_vert:eT,distance_frag:tT,equirect_vert:nT,equirect_frag:iT,linedashed_vert:sT,linedashed_frag:rT,meshbasic_vert:oT,meshbasic_frag:aT,meshlambert_vert:lT,meshlambert_frag:cT,meshmatcap_vert:hT,meshmatcap_frag:uT,meshnormal_vert:dT,meshnormal_frag:fT,meshphong_vert:pT,meshphong_frag:mT,meshphysical_vert:gT,meshphysical_frag:_T,meshtoon_vert:xT,meshtoon_frag:yT,points_vert:MT,points_frag:ET,shadow_vert:vT,shadow_frag:TT,sprite_vert:ST,sprite_frag:wT},Nl=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Va(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pt(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:zs});r.uniforms.tEquirect.value=t;let o=new K(i,r),a=t.minFilter;return t.minFilter===ji&&(t.minFilter=wn),new Wo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Mu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wo(1,10,null),this._boxMesh=new K(new Pt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gs||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};bT=256,Sg=256,RT=512,Vf=class{constructor(e){this._cubeMapGenerator=new Mu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Il(6/r),16),bT),a=Math.min(2*o,Sg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Eu(o,!1,!1),n.texture.minFilter=wn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=AT());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Gs||e.mapping===dr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Il(i),Sg),RT);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};at={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},_s={basic:{uniforms:mi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:mi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:mi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:mi([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:mi([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new _e(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:mi([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:mi([at.points,at.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:mi([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:mi([at.common,at.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:mi([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:mi([at.sprite,at.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:mi([at.common,at.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:mi([at.lights,at.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};_s.physical={uniforms:mi([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};xu={r:0,b:0,g:0},CT=new At,Wg=new It;Wg.set(-1,0,0,0,1,0,0,0,1);wg=256,FT=3,UT=20,Xg=256,qg=16,BT=3,OT=new A,HT=new _e,jo=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=OT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(HT));let m=new Wo(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wg,Il(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===dr?this._setSize(e.image.length===0?wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eu(e,!1,!1),n=Math.log2(e)-FT;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kT(),this._integrationMaterial=zT());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qg);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-BT)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Xg*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=GT());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};JT={[ml]:"LINEAR_TONE_MAPPING",[gl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[xl]:"ACES_FILMIC_TONE_MAPPING",[Xr]:"AGX_TONE_MAPPING",[Ml]:"NEUTRAL_TONE_MAPPING",[yl]:"CUSTOM_TONE_MAPPING"};Yg=new Zn,Zg=new Ls(1,1),Kg=new Wa(1),Jg=new Ba,$g=new uh,jg=new Va,bg=[],Rg=[],Ag=new Float32Array(16),Cg=new Float32Array(9),Pg=new Float32Array(4);Wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_S(t.type)}},Xf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=BS(t.type)}},qf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},zf=/(\w+)(\])?(\[|\.)?/g;$o=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);OS(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};HS=37297,kS=0;Dg=new It;WS={[ml]:"Linear",[gl]:"Reinhard",[_l]:"Cineon",[xl]:"ACESFilmic",[Xr]:"AgX",[Ml]:"Neutral",[yl]:"Custom"};yu=new A;JS=/^[ \t]*#include +<([\w\d./]+)>/gm;jS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;e1={[Vr]:"SHADOWMAP_TYPE_PCF",[Yo]:"SHADOWMAP_TYPE_VSM"};n1={[dr]:"ENVMAP_MODE_REFRACTION"};s1={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[K0]:"ENVMAP_BLENDING_MIX",[J0]:"ENVMAP_BLENDING_ADD"};a1=0,Zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kf(e),t.set(e,n)),n}},Kf=class{constructor(e){this.id=a1++,this.code=e,this.usedTimes=0}};m1=0;y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`,E1=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],v1=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Gg=new At,Ll=new A,Gf=new A;R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:R1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends ki{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Jf,_={},v=t.getContextAttributes(),T=null,E=null,w=[],y=[],g=new le,M=null,L=null,C=new Yn;C.viewport=new rn;let U=new Yn;U.viewport=new rn;let P=[C,U],N=new Ah,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ie=w[k];return ie===void 0&&(ie=new No,w[k]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(k){let ie=w[k];return ie===void 0&&(ie=new No,w[k]=ie),ie.getGripSpace()},this.getHand=function(k){let ie=w[k];return ie===void 0&&(ie=new No,w[k]=ie),ie.getHandSpace()};function G(k){let ie=y.indexOf(k.inputSource);if(ie===-1)return;let Me=w[ie];Me!==void 0&&(Me.update(k.inputSource,k.frame,c||o),Me.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",fe);for(let k=0;k<w.length;k++){let ie=y[k];ie!==null&&(y[k]=null,w[k].disconnect(ie))}F=null,W=null,m.reset();for(let k in _)delete _[k];if(e.setRenderTarget(T),f=null,d=null,u=null,i=null,E=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),L!==null){let k=L.camera;k.fov=L.fov,k.zoom=L.zoom,k.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",H),i.addEventListener("inputsourceschange",fe),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ae=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?ms:hs,ae=v.stencil?Yr:Qi);let Fe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new kn(d.textureWidth,d.textureHeight,{format:zi,type:bi,depthTexture:new Ls(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new kn(f.framebufferWidth,f.framebufferHeight,{format:zi,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function fe(k){for(let ie=0;ie<k.removed.length;ie++){let Me=k.removed[ie],ae=y.indexOf(Me);ae>=0&&(y[ae]=null,w[ae].disconnect(Me))}for(let ie=0;ie<k.added.length;ie++){let Me=k.added[ie],ae=y.indexOf(Me);if(ae===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=y.length){y.push(Me),ae=Fe;break}else if(y[Fe]===null){y[Fe]=Me,ae=Fe;break}if(ae===-1)break}let pe=w[ae];pe&&pe.connect(Me)}}function z(k,ie){ie===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ie.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let ie=k.near,Me=k.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),N.near=U.near=C.near=ie,N.far=U.far=C.far=Me,(F!==N.near||W!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,W=N.far),N.layers.mask=k.layers.mask|6,C.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let ae=k.parent,pe=N.cameras;z(N,ae);for(let Fe=0;Fe<pe.length;Fe++)z(pe[Fe],ae);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&k.isPerspectiveCamera&&(L={camera:k,fov:k.fov,zoom:k.zoom}),se(k,N,ae)};function se(k,ie,Me){Me===null?k.matrix.copy(ie.matrixWorld):(k.matrix.copy(Me.matrixWorld),k.matrix.invert(),k.matrix.multiply(ie.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ie.projectionMatrix),k.projectionMatrixInverse.copy(ie.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ir*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(k){return _[k]};let Se=null;function Ne(k,ie){if(h=ie.getViewerPose(c||o),p=ie,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let ae=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,ae=!0);for(let Be=0;Be<Me.length;Be++){let Xe=Me[Be],tt=null;if(f!==null)tt=f.getViewport(Xe);else{let Ce=u.getViewSubImage(d,Xe);tt=Ce.viewport,Be===0&&(e.setRenderTargetTextures(E,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(E))}let re=P[Be];re===void 0&&(re=new Yn,re.layers.enable(Be),re.viewport=new rn,P[Be]=re),re.matrix.fromArray(Xe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Xe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(tt.x,tt.y,tt.width,tt.height),Be===0&&(N.matrix.copy(re.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ae===!0&&N.cameras.push(re)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Be=u.getDepthInformation(Me[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,i.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Be=0;Be<Me.length;Be++){let Xe=Me[Be].camera;if(Xe){let tt=_[Xe];tt||(tt=new Xa,_[Xe]=tt);let re=u.getCameraImage(Xe);tt.sourceTexture=re}}}}for(let Me=0;Me<w.length;Me++){let ae=y[Me],pe=w[Me];ae!==null&&pe!==void 0&&pe.update(ae,ie,c||o)}Se&&Se(k,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let he=new Vg;he.setAnimationLoop(Ne),this.setAnimationLoop=function(k){Se=k},this.dispose=function(){}}},C1=new At,Qg=new It;Qg.set(-1,0,0,0,1,0,0,0,1);L1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gs=null;vu=class{constructor(e={}){let{canvas:t=hg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Hh,Oh,Bh]),_=new Set([bi,Qi,Ko,Yr,Nh,Fh]),v=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,g=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,P=null,N=null,F=null,W=null;this._outputColorSpace=Vt;let G=0,H=0,fe=null,z=-1,se=null,Se=new rn,Ne=new rn,he=null,k=new _e(0),ie=0,Me=t.width,ae=t.height,pe=1,Fe=null,mt=null,Be=new rn(0,0,Me,ae),Xe=new rn(0,0,Me,ae),tt=!1,re=new rr,Ce=new dh,Le=!1,Z=!1,te=new At,be=new A,ne=new rn,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function $(){return fe===null?pe:1}let B=n;function _t(b,X){return t.getContext(b,X)}let lt,Ee,De,xt,nt,yt,I,S,J,Ae,Re,ke,Ye,ge,ue,Ze,Pe,O,de,V,xe,Ie,Te;try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",j,!1),B===null){let X="webgl2";if(B=_t(X,b),B===null)throw _t(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(b){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",j,!1),wt("WebGLRenderer: "+b.message),b}function it(){lt=new WT(B),lt.init(),xe=new b1(B,lt),Ee=new DT(B,lt,e,xe),De=new S1(B,lt),Ee.reversedDepthBuffer&&d&&De.buffers.depth.setReversed(!0),N=B.createFramebuffer(),F=B.createFramebuffer(),W=B.createFramebuffer(),xt=new YT(B),nt=new h1,yt=new w1(B,lt,De,nt,Ee,xe,xt),I=new VT(C),S=new qM(B),Ie=new IT(B,S),J=new XT(B,S,xt,Ie),Ae=new KT(B,J,S,Ie,xt),O=new ZT(B,Ee,yt),ue=new NT(nt),Re=new c1(C,I,lt,Ee,Ie,ue),ke=new P1(C,nt),Ye=new d1,ge=new x1(lt),Pe=new PT(C,I,De,Ae,p,l),Ze=new T1(C,Ae,Ee),Te=new I1(B,xt,Ee,De),de=new LT(B,lt,xt),V=new qT(B,lt,xt),xt.programs=Re.programs,C.capabilities=Ee,C.extensions=lt,C.properties=nt,C.renderLists=Ye,C.shadowMap=Ze,C.state=De,C.info=xt}x!==bi&&(L=new $T(x,t.width,t.height,a,i,r));let ve=new $f(C,B);this.xr=ve,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(b){b===void 0||b===pe||(pe=b,this.setSize(Me,ae,!1))},this.getSize=function(b){return b.set(Me,ae)},this.setSize=function(b,X,q=!0){if(ve.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=b,ae=X,t.width=Math.floor(b*pe),t.height=Math.floor(X*pe),q===!0&&(t.style.width=b+"px",t.style.height=X+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(Me*pe,ae*pe).floor()},this.setDrawingBufferSize=function(b,X,q){Me=b,ae=X,pe=q,t.width=Math.floor(b*q),t.height=Math.floor(X*q),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,X)},this.setEffects=function(b){if(x===bi){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let X=0;X<b.length;X++)if(b[X].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Se)},this.getViewport=function(b){return b.copy(Be)},this.setViewport=function(b,X,q,Y){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,X,q,Y),De.viewport(Se.copy(Be).multiplyScalar($()).round())},this.getScissor=function(b){return b.copy(Xe)},this.setScissor=function(b,X,q,Y){b.isVector4?Xe.set(b.x,b.y,b.z,b.w):Xe.set(b,X,q,Y),De.scissor(Ne.copy(Xe).multiplyScalar($()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(b){De.setScissorTest(tt=b)},this.setOpaqueSort=function(b){Fe=b},this.setTransparentSort=function(b){mt=b},this.getClearColor=function(b){return b.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,q=!0){let Y=0;if(b){let ee=!1;if(fe!==null){let qe=fe.texture.format;ee=m.has(qe)}if(ee){let qe=fe.texture.type,ct=_.has(qe),je=Pe.getClearColor(),st=Pe.getClearAlpha(),vt=je.r,Tt=je.g,Xt=je.b;ct?(v[0]=vt,v[1]=Tt,v[2]=Xt,v[3]=st,B.clearBufferuiv(B.COLOR,0,v)):(T[0]=vt,T[1]=Tt,T[2]=Xt,T[3]=st,B.clearBufferiv(B.COLOR,0,T))}else Y|=B.COLOR_BUFFER_BIT}X&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",j,!1),L!==null&&L.dispose(),Pe.dispose(),Ye.dispose(),ge.dispose(),yt.dispose(),nt.dispose(),I.dispose(),Ae.dispose(),J.dispose(),Ie.dispose(),Te.dispose(),Re.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Jt),ve.removeEventListener("sessionend",Zt),Ot.stop()};function Je(b){b.preventDefault(),Ua("WebGLRenderer: Context Lost."),U=!0}function Ue(){Ua("WebGLRenderer: Context Restored."),U=!1;let b=xt.autoReset,X=Ze.enabled,q=Ze.autoUpdate,Y=Ze.needsUpdate,ee=Ze.type;it(),xt.autoReset=b,Ze.enabled=X,Ze.autoUpdate=q,Ze.needsUpdate=Y,Ze.type=ee}function j(b){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function me(b){let X=b.target;X.removeEventListener("dispose",me),ze(X)}function ze(b){we(b),nt.remove(b)}function we(b){let X=nt.get(b).programs;X!==void 0&&(X.forEach(function(q){Re.releaseProgram(q)}),(b.isShaderMaterial||b.isNodeMaterial)&&Re.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,q,Y,ee,qe){X===null&&(X=He);let ct=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,je=ns(b,X,q,Y,ee);De.setMaterial(Y,ct);let st=q.index,vt=1;if(Y.wireframe===!0){if(st=J.getWireframeAttribute(q),st===void 0)return;vt=2}let Tt=q.drawRange,Xt=q.attributes.position,gt=Tt.start*vt,zt=(Tt.start+Tt.count)*vt;qe!==null&&(gt=Math.max(gt,qe.start*vt),zt=Math.min(zt,(qe.start+qe.count)*vt)),st!==null?(gt=Math.max(gt,0),zt=Math.min(zt,st.count)):Xt!=null&&(gt=Math.max(gt,0),zt=Math.min(zt,Xt.count));let Sn=zt-gt;if(Sn<0||Sn===1/0)return;Ie.setup(ee,Y,je,q,st);let gn,hn=de;if(st!==null&&(gn=S.get(st),hn=V,hn.setIndex(gn)),ee.isMesh)Y.wireframe===!0?(De.setLineWidth(Y.wireframeLinewidth*$()),hn.setMode(B.LINES)):hn.setMode(B.TRIANGLES);else if(ee.isLine){let Un=Y.linewidth;Un===void 0&&(Un=1),De.setLineWidth(Un*$()),ee.isLineSegments?hn.setMode(B.LINES):ee.isLineLoop?hn.setMode(B.LINE_LOOP):hn.setMode(B.LINE_STRIP)}else ee.isPoints?hn.setMode(B.POINTS):ee.isSprite&&hn.setMode(B.TRIANGLES);if(ee.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))hn.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Un=ee._multiDrawStarts,dt=ee._multiDrawCounts,Bn=ee._multiDrawCount,Ut=st?S.get(st).bytesPerElement:1,is=nt.get(Y).currentProgram.getUniforms();for(let ni=0;ni<Bn;ni++)is.setValue(B,"_gl_DrawID",ni),hn.render(Un[ni]/Ut,dt[ni])}else if(ee.isInstancedMesh)hn.renderInstances(gt,Sn,ee.count);else if(q.isInstancedBufferGeometry){let Un=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,dt=Math.min(q.instanceCount,Un);hn.renderInstances(gt,Sn,dt)}else hn.render(gt,Sn)};function Oe(b,X,q,Y){P!==null&&b.isNodeMaterial&&P.setObject(Y,b),Le===!0&&ue.setState(b,q,!1),b.transparent===!0&&b.side===Wt&&b.forceSinglePass===!1?(b.side=zn,b.needsUpdate=!0,kt(b,X,Y),b.side=fs,b.needsUpdate=!0,kt(b,X,Y),b.side=Wt):kt(b,X,Y)}this.compile=function(b,X,q=null){q===null&&(q=b),P!==null&&P.renderStart(b,X,q),y=ge.get(q),y.init(X),M.push(y),q.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(y.pushLight(ee),ee.castShadow&&y.pushShadow(ee))}),b!==q&&b.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(y.pushLight(ee),ee.castShadow&&y.pushShadow(ee))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),Z=this.localClippingEnabled,Le=ue.init(this.clippingPlanes,Z),Le===!0&&ue.setGlobalState(this.clippingPlanes,X),P!==null&&Ze.render(y.state.shadowsArray,q,X);let Y=new Set;return b.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let qe=ee.material;if(qe)if(Array.isArray(qe))for(let ct=0;ct<qe.length;ct++){let je=qe[ct];Oe(je,q,X,ee),Y.add(je)}else Oe(qe,q,X,ee),Y.add(qe)}),y=M.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(b,X,q=null){let Y=this.compile(b,X,q);return new Promise(ee=>{function qe(){if(Y.forEach(function(ct){let st=nt.get(ct).currentProgram;(st===void 0||st.isReady())&&Y.delete(ct)}),Y.size===0){ee(b);return}setTimeout(qe,10)}lt.get("KHR_parallel_shader_compile")!==null?qe():setTimeout(qe,10)})};let $e=null;function Et(b){$e&&$e(b)}function Jt(){Ot.stop()}function Zt(){Ot.start()}let Ot=new Vg;Ot.setAnimationLoop(Et),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(b){$e=b,ve.setAnimationLoop(b),b===null?Ot.stop():Ot.start()},ve.addEventListener("sessionstart",Jt),ve.addEventListener("sessionend",Zt),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;P!==null&&P.renderStart(b,X);let q=ve.enabled===!0&&ve.isPresenting===!0,Y=L!==null&&(fe===null||q)&&L.begin(C,fe);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(X),X=ve.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,X,fe),y=ge.get(b,M.length),y.init(X),y.state.textureUnits=yt.getTextureUnits(),M.push(y),te.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ce.setFromArrayCamera(X):re.setFromProjectionMatrix(te,Oi,X.reversedDepth),Z=this.localClippingEnabled,Le=ue.init(this.clippingPlanes,Z),w=Ye.get(b,g.length),w.init(),g.push(w),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let ct=C.xr.getDepthSensingMesh();ct!==null&&xn(ct,X,-1/0,C.sortObjects)}xn(b,X,0,C.sortObjects),w.finish(),P!==null&&P.updateLights(y.state.lightsArray),C.sortObjects===!0&&w.sort(Fe,mt),Ke=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Ke&&Pe.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),Le===!0&&ue.beginShadows();let ee=y.state.shadowsArray;if(Ze.render(ee,b,X),Le===!0&&ue.endShadows(),(Y&&L.hasRenderPass())===!1){let ct=w.opaque,je=w.transmissive;if(y.setupLights(),X.isArrayCamera){let st=X.cameras;if(je.length>0)for(let vt=0,Tt=st.length;vt<Tt;vt++){let Xt=st[vt];Ge(ct,je,b,Xt)}Ke&&Pe.render(b);for(let vt=0,Tt=st.length;vt<Tt;vt++){let Xt=st[vt];oe(w,b,Xt,Xt.viewport)}}else je.length>0&&Ge(ct,je,b,X),Ke&&Pe.render(b),oe(w,b,X)}fe!==null&&H===0&&(yt.updateMultisampleRenderTarget(fe),yt.updateRenderTargetMipmap(fe)),Y&&L.end(C),b.isScene===!0&&b.onAfterRender(C,b,X),Ie.resetDefaultState(),z=-1,se=null,M.pop(),M.length>0?(y=M[M.length-1],yt.setTextureUnits(y.state.textureUnits),Le===!0&&ue.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,P!==null&&P.renderEnd()};function xn(b,X,q,Y){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)y.pushLight(b),b.castShadow&&y.pushShadow(b);else if(b.isSprite){let ct=X.isArrayCamera?Ce:re;if(!b.frustumCulled||b.intersectsFrustum(ct)){Y&&ne.setFromMatrixPosition(b.matrixWorld).applyMatrix4(te);let je=Ae.update(b),st=b.material;st.visible&&w.push(b,je,st,q,ne.z,null,X)}}else if(b.isMesh||b.isLine||b.isPoints){let ct=X.isArrayCamera?Ce:re;if(!b.frustumCulled||b.intersectsFrustum(ct)){let je=Ae.update(b),st=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ne.copy(b.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),ne.copy(je.boundingSphere.center)),ne.applyMatrix4(b.matrixWorld).applyMatrix4(te)),Array.isArray(st)){let vt=je.groups;for(let Tt=0,Xt=vt.length;Tt<Xt;Tt++){let gt=vt[Tt],zt=st[gt.materialIndex];zt&&zt.visible&&w.push(b,je,zt,q,ne.z,gt,X)}}else st.visible&&w.push(b,je,st,q,ne.z,null,X)}}}let qe=b.children;for(let ct=0,je=qe.length;ct<je;ct++)xn(qe[ct],X,q,Y)}function oe(b,X,q,Y){let{opaque:ee,transmissive:qe,transparent:ct}=b;y.setupLightsView(q),Le===!0&&ue.setGlobalState(C.clippingPlanes,q),Y&&De.viewport(Se.copy(Y)),ee.length>0&&ut(ee,X,q),qe.length>0&&ut(qe,X,q),ct.length>0&&ut(ct,X,q),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Ge(b,X,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){let gt=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new kn(1,1,{generateMipmaps:!0,type:gt?Pn:bi,minFilter:ji,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let qe=y.state.transmissionRenderTarget[Y.id],ct=Y.viewport||Se;qe.setSize(ct.z*C.transmissionResolutionScale,ct.w*C.transmissionResolutionScale);let je=C.getRenderTarget(),st=C.getActiveCubeFace(),vt=C.getActiveMipmapLevel();C.setRenderTarget(qe),C.getClearColor(k),ie=C.getClearAlpha(),ie<1&&C.setClearColor(16777215,.5),C.clear(),Ke&&Pe.render(q);let Tt=C.toneMapping;C.toneMapping=ps;let Xt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),Le===!0&&ue.setGlobalState(C.clippingPlanes,Y),ut(b,q,Y),yt.updateMultisampleRenderTarget(qe),yt.updateRenderTargetMipmap(qe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let zt=0,Sn=X.length;zt<Sn;zt++){let gn=X[zt],{object:hn,geometry:Un,material:dt,group:Bn}=gn;if(dt.side===Wt&&hn.layers.test(Y.layers)){let Ut=dt.side;dt.side=zn,dt.needsUpdate=!0,ft(hn,q,Y,Un,dt,Bn),dt.side=Ut,dt.needsUpdate=!0,gt=!0}}gt===!0&&(yt.updateMultisampleRenderTarget(qe),yt.updateRenderTargetMipmap(qe))}C.setRenderTarget(je,st,vt),C.setClearColor(k,ie),Xt!==void 0&&(Y.viewport=Xt),C.toneMapping=Tt}function ut(b,X,q){let Y=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,qe=b.length;ee<qe;ee++){let ct=b[ee],{object:je,geometry:st,group:vt}=ct,Tt=ct.material;Tt.allowOverride===!0&&Y!==null&&(Tt=Y),je.layers.test(q.layers)&&ft(je,X,q,st,Tt,vt)}}function ft(b,X,q,Y,ee,qe){P!==null&&ee.isNodeMaterial&&P.setObject(b,ee),b.onBeforeRender(C,X,q,Y,ee,qe),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ee.onBeforeRender(C,X,q,Y,b,qe),ee.transparent===!0&&ee.side===Wt&&ee.forceSinglePass===!1?(ee.side=zn,ee.needsUpdate=!0,C.renderBufferDirect(q,X,Y,ee,b,qe),ee.side=fs,ee.needsUpdate=!0,C.renderBufferDirect(q,X,Y,ee,b,qe),ee.side=Wt):C.renderBufferDirect(q,X,Y,ee,b,qe),b.onAfterRender(C,X,q,Y,ee,qe)}function Ht(b){let X=0;for(let q of b)q.texture!==null&&X++;return X}function kt(b,X,q){X.isScene!==!0&&(X=He);let Y=nt.get(b),ee=y.state.lights,qe=y.state.shadowsArray,ct=ee.state.version,je=Re.getParameters(b,ee.state,qe,X,q,y.state.lightProbeGridArray),st=Re.getProgramCacheKey(je),vt=Y.programs;Y.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,Y.fog=X.fog;let Tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Y.envMap=I.get(b.envMap||Y.environment,Tt),Y.envMapRotation=Y.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,vt===void 0&&(b.addEventListener("dispose",me),vt=new Map,Y.programs=vt,Y.programVariants=new Map);let Xt=vt.get(st);if(Xt!==void 0){if(Y.currentProgram===Xt&&Y.lightsStateVersion===ct)return Mi(b,je),Xt}else je.uniforms=Re.getUniforms(b),P!==null&&b.isNodeMaterial&&P.build(b,q,je),b.onBeforeCompile(je,C),Xt=Re.acquireProgram(je,st),vt.set(st,Xt),Y.uniforms=je.uniforms;let gt=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(gt.clippingPlanes=ue.uniform),Mi(b,je),Y.needsLights=pt(b),Y.lightsStateVersion=ct,Y.needsLights&&(gt.ambientLightColor.value=ee.state.ambient,gt.sunLights.value=ee.state.sun,gt.sunLightShadows.value=ee.state.sunShadow,gt.directionalLights.value=ee.state.directional,gt.directionalLightShadows.value=ee.state.directionalShadow,gt.spotLights.value=ee.state.spot,gt.spotLightShadows.value=ee.state.spotShadow,gt.rectAreaLights.value=ee.state.rectArea,gt.ltc_1.value=ee.state.rectAreaLTC1,gt.ltc_2.value=ee.state.rectAreaLTC2,gt.pointLights.value=ee.state.point,gt.pointLightShadows.value=ee.state.pointShadow,gt.hemisphereLights.value=ee.state.hemi,gt.sunShadowMatrix.value=ee.state.sunShadowMatrix,gt.sunShadowCascade.value=ee.state.sunShadowCascade,gt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,gt.spotLightMatrix.value=ee.state.spotLightMatrix,gt.spotLightMap.value=ee.state.spotLightMap,gt.pointShadowMatrix.value=ee.state.pointShadowMatrix),Y.numLightProbeGrids=Ht(y.state.lightProbeGridArray),Y.currentProgram=Xt,Y.uniformsList=null,Xt}function Mn(b,X,q,Y,ee){let qe=nt.get(b),ct=qe.currentProgram.id+","+Y+","+ee,je=qe.programVariants.get(ct);return je===void 0?(je=kt(b,X,q),qe.programVariants.set(ct,je)):(qe.currentProgram=je,qe.uniformsList=null,qe.outputColorSpace=Y,qe.toneMapping=ee),je}function ti(b){if(b.uniformsList===null){let X=b.currentProgram.getUniforms();b.uniformsList=$o.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function Mi(b,X){let q=nt.get(b);q.outputColorSpace=X.outputColorSpace,q.batching=X.batching,q.batchingColor=X.batchingColor,q.instancing=X.instancing,q.instancingColor=X.instancingColor,q.instancingMorph=X.instancingMorph,q.skinning=X.skinning,q.morphTargets=X.morphTargets,q.morphNormals=X.morphNormals,q.morphColors=X.morphColors,q.morphTargetsCount=X.morphTargetsCount,q.numClippingPlanes=X.numClippingPlanes,q.numIntersection=X.numClipIntersection,q.vertexAlphas=X.vertexAlphas,q.vertexTangents=X.vertexTangents,q.toneMapping=X.toneMapping}function ns(b,X,q,Y,ee){X.isScene!==!0&&(X=He),yt.resetTextureUnits();let qe=X.fog,ct=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?X.environment:null,je=fe===null?C.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Gt.workingColorSpace,st=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,vt=I.get(Y.envMap||ct,st),Tt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),gt=!!q.morphAttributes.position,zt=!!q.morphAttributes.normal,Sn=!!q.morphAttributes.color,gn=ps;Y.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(gn=C.toneMapping);let hn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Un=hn!==void 0?hn.length:0,dt=nt.get(Y),Bn=y.state.lights;if(Le===!0&&(Z===!0||b!==se)){let En=b===se&&Y.id===z;ue.setState(Y,b,En)}let Ut=!1,is=!1;Y.version===dt.__version?dt.needsLights&&dt.lightsStateVersion!==Bn.state.version||ee.isBatchedMesh&&dt.batching===!1||!ee.isBatchedMesh&&dt.batching===!0||ee.isBatchedMesh&&dt.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&dt.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&dt.instancing===!1||!ee.isInstancedMesh&&dt.instancing===!0||ee.isSkinnedMesh&&dt.skinning===!1||!ee.isSkinnedMesh&&dt.skinning===!0||ee.isInstancedMesh&&dt.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&dt.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&dt.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&dt.instancingMorph===!1&&ee.morphTexture!==null||dt.envMap!==vt||Y.fog===!0&&dt.fog!==qe||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==ue.numPlanes||dt.numIntersection!==ue.numIntersection)||dt.vertexAlphas!==Tt||dt.vertexTangents!==Xt||dt.morphTargets!==gt||dt.morphNormals!==zt||dt.morphColors!==Sn||dt.morphTargetsCount!==Un||dt.numLightProbeGrids!==Ht(y.state.lightProbeGridArray)?Ut=!0:(dt.outputColorSpace!==je||dt.toneMapping!==gn)&&(is=!0):(Ut=!0,dt.__version=Y.version);let ni=dt.currentProgram;(Ut===!0||is===!0)&&(ni=is===!0?Mn(Y,X,ee,je,gn):kt(Y,X,ee),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,ni,dt));let On=!1,ss=!1,Vi=!1,$t=ni.getUniforms(),nn=dt.uniforms;if(De.useProgram(ni.program)&&(On=!0,ss=!0,Vi=!0),Y.id!==z&&(z=Y.id,ss=!0),On||se!==b){De.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),$t.setValue(B,"projectionMatrix",b.projectionMatrix),$t.setValue(B,"viewMatrix",b.matrixWorldInverse);let Hn=$t.map.cameraPosition;Hn!==void 0&&Hn.setValue(B,be.setFromMatrixPosition(b.matrixWorld)),Ee.logarithmicDepthBuffer&&$t.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&$t.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),se!==b&&(se=b,ss=!0,Vi=!0)}if(dt.needsLights&&(Bn.state.sunShadowMap.length>0&&$t.setValue(B,"sunShadowMap",Bn.state.sunShadowMap,yt),Bn.state.directionalShadowMap.length>0&&$t.setValue(B,"directionalShadowMap",Bn.state.directionalShadowMap,yt),Bn.state.spotShadowMap.length>0&&$t.setValue(B,"spotShadowMap",Bn.state.spotShadowMap,yt),Bn.state.pointShadowMap.length>0&&$t.setValue(B,"pointShadowMap",Bn.state.pointShadowMap,yt)),ee.isSkinnedMesh){$t.setOptional(B,ee,"bindMatrix"),$t.setOptional(B,ee,"bindMatrixInverse");let En=ee.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),$t.setValue(B,"boneTexture",En.boneTexture,yt))}ee.isBatchedMesh&&($t.setOptional(B,ee,"batchingTexture"),$t.setValue(B,"batchingTexture",ee._matricesTexture,yt),$t.setOptional(B,ee,"batchingIdTexture"),$t.setValue(B,"batchingIdTexture",ee._indirectTexture,yt),$t.setOptional(B,ee,"batchingColorTexture"),ee._colorsTexture!==null&&$t.setValue(B,"batchingColorTexture",ee._colorsTexture,yt));let li=q.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&O.update(ee,q,ni),(ss||dt.receiveShadow!==ee.receiveShadow)&&(dt.receiveShadow=ee.receiveShadow,$t.setValue(B,"receiveShadow",ee.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&X.environment!==null&&(nn.envMapIntensity.value=X.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=D1()),ss){if($t.setValue(B,"toneMappingExposure",C.toneMappingExposure),dt.needsLights&&Es(nn,Vi),qe&&Y.fog===!0&&ke.refreshFogUniforms(nn,qe),ke.refreshMaterialUniforms(nn,Y,pe,ae,y.state.transmissionRenderTarget[b.id]),dt.needsLights&&dt.numLightProbeGrids>0){let En=E,Hn=0;for(let Fi of y.state.lightProbeGridArray)Fi.texture!==null&&(En.textures[Hn]=Fi.texture,En.min[Hn]=Fi.boundingBox.min,En.max[Hn]=Fi.boundingBox.max,En.resolution[Hn]=Fi.resolution,En.intensity[Hn]=Fi.intensity,Hn++);for(let Fi in En)En[Fi].length=Hn;nn.probesSH.value=En.textures,nn.probesMin.value=En.min,nn.probesMax.value=En.max,nn.probesResolution.value=En.resolution,nn.probesIntensity.value=En.intensity}$o.upload(B,ti(dt),nn,yt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&($o.upload(B,ti(dt),nn,yt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&$t.setValue(B,"center",ee.center),$t.setValue(B,"modelViewMatrix",ee.modelViewMatrix),$t.setValue(B,"normalMatrix",ee.normalMatrix),$t.setValue(B,"modelMatrix",ee.matrixWorld),Y.uniformsGroups!==void 0){let En=Y.uniformsGroups;for(let Hn=0,Fi=En.length;Hn<Fi;Hn++){let ha=En[Hn];Te.update(ha,ni),Te.bind(ha,ni)}}return ni}function Es(b,X){b.ambientLightColor.needsUpdate=X,b.sunLights.needsUpdate=X,b.sunLightShadows.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function pt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(b,X,q){let Y=nt.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),nt.get(b.texture).__webglTexture=X,nt.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){let q=nt.get(b);q.__webglFramebuffer=X,q.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(b,X=0,q=0){fe=b,G=X,H=q;let Y=null,ee=!1,qe=!1;if(b){let je=nt.get(b);if(je.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(B.FRAMEBUFFER,je.__webglFramebuffer),Se.copy(b.viewport),Ne.copy(b.scissor),he=b.scissorTest,De.viewport(Se),De.scissor(Ne),De.setScissorTest(he),z=-1;return}else if(je.__webglFramebuffer===void 0)yt.setupRenderTarget(b);else if(je.__hasExternalTextures)yt.rebindTextures(b,nt.get(b.texture).__webglTexture,nt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Tt=b.depthTexture;if(je.__boundDepthTexture!==Tt){if(Tt!==null&&nt.has(Tt)&&(b.width!==Tt.image.width||b.height!==Tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(b)}}let st=b.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(qe=!0);let vt=nt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(vt[X])?Y=vt[X][q]:Y=vt[X],ee=!0):b.samples>0&&yt.useMultisampledRTT(b)===!1?Y=nt.get(b).__webglMultisampledFramebuffer:Array.isArray(vt)?Y=vt[q]:Y=vt,Se.copy(b.viewport),Ne.copy(b.scissor),he=b.scissorTest}else Se.copy(Be).multiplyScalar(pe).round(),Ne.copy(Xe).multiplyScalar(pe).round(),he=tt;if(q!==0&&(Y=N),De.bindFramebuffer(B.FRAMEBUFFER,Y)&&De.drawBuffers(b,Y),De.viewport(Se),De.scissor(Ne),De.setScissorTest(he),ee){let je=nt.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,je.__webglTexture,q)}else if(qe){let je=X;for(let st=0;st<b.textures.length;st++){let vt=nt.get(b.textures[st]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+st,vt.__webglTexture,q,je)}}else if(b!==null&&q!==0){let je=nt.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,je.__webglTexture,q)}z=-1};function Lt(b){let X=nt.get(b);return(X.__readFormat!==b.format||X.__readType!==b.type)&&(X.__readFormat=b.format,X.__readType=b.type,X.__formatReadable=Ee.textureFormatReadable(b.format),X.__typeReadable=Ee.textureTypeReadable(b.type)),X}this.readRenderTargetPixels=function(b,X,q,Y,ee,qe,ct,je=0){if(!(b&&b.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(st=st[ct]),Array.isArray(st)&&(st=st[0]),st){let vt=De.getBoundFramebuffer(B.READ_FRAMEBUFFER);De.bindFramebuffer(B.READ_FRAMEBUFFER,st);try{let Tt=b.textures[je],Xt=Tt.format,gt=Tt.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+je);let zt=Lt(Tt);if(zt.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-Y&&q>=0&&q<=b.height-ee&&B.readPixels(X,q,Y,ee,xe.convert(Xt),xe.convert(gt),qe)}finally{De.bindFramebuffer(B.READ_FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(b,X,q,Y,ee,qe,ct,je=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(st=st[ct]),Array.isArray(st)&&(st=st[0]),st)if(X>=0&&X<=b.width-Y&&q>=0&&q<=b.height-ee){let vt=De.getBoundFramebuffer(B.READ_FRAMEBUFFER);De.bindFramebuffer(B.READ_FRAMEBUFFER,st);let Tt=b.textures[je],Xt=Tt.format,gt=Tt.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+je);let zt=Lt(Tt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Sn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Sn),B.bufferData(B.PIXEL_PACK_BUFFER,qe.byteLength,B.STREAM_READ),B.readPixels(X,q,Y,ee,xe.convert(Xt),xe.convert(gt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),De.bindFramebuffer(B.READ_FRAMEBUFFER,vt);let gn=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await dg(B,gn,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Sn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,qe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Sn),B.deleteSync(gn),qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,q=0){let Y=Math.pow(2,-q),ee=Math.floor(b.image.width*Y),qe=Math.floor(b.image.height*Y),ct=X!==null?X.x:0,je=X!==null?X.y:0;yt.setTexture2D(b,0),De.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,ct,je,ee,qe),De.unbindTexture()},this.copyTextureToTexture=function(b,X,q=null,Y=null,ee=0,qe=0){let ct,je,st,vt,Tt,Xt,gt,zt,Sn,gn=b.isCompressedTexture?b.mipmaps[qe]:b.image;if(q!==null)ct=q.max.x-q.min.x,je=q.max.y-q.min.y,st=q.isBox3?q.max.z-q.min.z:1,vt=q.min.x,Tt=q.min.y,Xt=q.isBox3?q.min.z:0;else{let $t=Math.pow(2,-ee);ct=Math.floor(b.width*$t),je=Math.floor(b.height*$t),b.isDataArrayTexture?st=gn.depth:b.isData3DTexture?st=Math.floor(gn.depth*$t):st=1,vt=0,Tt=0,Xt=0}Y!==null?(gt=Y.x,zt=Y.y,Sn=Y.z):(gt=0,zt=0,Sn=0);let hn=xe.convert(X.format),Un=xe.convert(X.type),dt;X.isData3DTexture?(yt.setTexture3D(X,0),dt=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(yt.setTexture2DArray(X,0),dt=B.TEXTURE_2D_ARRAY):(yt.setTexture2D(X,0),dt=B.TEXTURE_2D),De.activeTexture(B.TEXTURE0),De.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),De.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),De.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);let Bn=De.getParameter(B.UNPACK_ROW_LENGTH),Ut=De.getParameter(B.UNPACK_IMAGE_HEIGHT),is=De.getParameter(B.UNPACK_SKIP_PIXELS),ni=De.getParameter(B.UNPACK_SKIP_ROWS),On=De.getParameter(B.UNPACK_SKIP_IMAGES);De.pixelStorei(B.UNPACK_ROW_LENGTH,gn.width),De.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gn.height),De.pixelStorei(B.UNPACK_SKIP_PIXELS,vt),De.pixelStorei(B.UNPACK_SKIP_ROWS,Tt),De.pixelStorei(B.UNPACK_SKIP_IMAGES,Xt);let ss=b.isDataArrayTexture||b.isData3DTexture,Vi=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){let $t=nt.get(b),nn=nt.get(X),li=nt.get($t.__renderTarget),En=nt.get(nn.__renderTarget);De.bindFramebuffer(B.READ_FRAMEBUFFER,li.__webglFramebuffer),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let Hn=0;Hn<st;Hn++)ss&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nt.get(b).__webglTexture,ee,Xt+Hn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nt.get(X).__webglTexture,qe,Sn+Hn)),B.blitFramebuffer(vt,Tt,vt+ct,Tt+je,gt,zt,gt+ct,zt+je,B.DEPTH_BUFFER_BIT,B.NEAREST);De.bindFramebuffer(B.READ_FRAMEBUFFER,null),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ee!==0||b.isRenderTargetTexture||nt.has(b)){let $t=nt.get(b),nn=nt.get(X);De.bindFramebuffer(B.READ_FRAMEBUFFER,F),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let li=0;li<st;li++)ss?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.__webglTexture,ee,Xt+li):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,$t.__webglTexture,ee),Vi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nn.__webglTexture,qe,Sn+li):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,nn.__webglTexture,qe),ee!==0?B.blitFramebuffer(vt,Tt,vt+ct,Tt+je,gt,zt,gt+ct,zt+je,B.COLOR_BUFFER_BIT,B.NEAREST):Vi?B.copyTexSubImage3D(dt,qe,gt,zt,Sn+li,vt,Tt,ct,je):B.copyTexSubImage2D(dt,qe,gt,zt,vt,Tt,ct,je);De.bindFramebuffer(B.READ_FRAMEBUFFER,null),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Vi?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(dt,qe,gt,zt,Sn,ct,je,st,hn,Un,gn.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(dt,qe,gt,zt,Sn,gn.width,gn.height,st,hn,gn.data):B.texSubImage3D(dt,qe,gt,zt,Sn,ct,je,st,hn,Un,gn):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,qe,gt,zt,ct,je,hn,Un,gn.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,qe,gt,zt,gn.width,gn.height,hn,gn.data):B.texSubImage2D(B.TEXTURE_2D,qe,gt,zt,ct,je,hn,Un,gn);De.pixelStorei(B.UNPACK_ROW_LENGTH,Bn),De.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ut),De.pixelStorei(B.UNPACK_SKIP_PIXELS,is),De.pixelStorei(B.UNPACK_SKIP_ROWS,ni),De.pixelStorei(B.UNPACK_SKIP_IMAGES,On),qe===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&B.generateMipmap(dt),De.unbindTexture()},this.initRenderTarget=function(b){nt.get(b).__webglFramebuffer===void 0&&yt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?yt.setTextureCube(b,0):b.isData3DTexture?yt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?yt.setTexture2DArray(b,0):yt.setTexture2D(b,0),De.unbindTexture()},this.resetState=function(){G=0,H=0,fe=null,De.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}}});function F1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function U1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function B1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(n_),this.state=cn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function O1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case hr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=cn.DOLLY;break;case hr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=cn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=cn.ROTATE}break;case hr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=cn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=cn.PAN}break;default:this.state=cn.NONE}this.state!==cn.NONE&&this.dispatchEvent(Qf)}function H1(s){switch(this.state){case cn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case cn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case cn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function k1(s){this.enabled===!1||this.enableZoom===!1||this.state!==cn.NONE||(s.preventDefault(),this.dispatchEvent(Qf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(n_))}function z1(s){this.enabled!==!1&&this._handleKeyDown(s)}function G1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case $i.ROTATE:if(this.enableRotate===!1){this.state=cn.NONE;break}this._handleTouchStartRotate(s),this.state=cn.TOUCH_ROTATE;break;case $i.PAN:if(this.enablePan===!1){this.state=cn.NONE;break}this._handleTouchStartPan(s),this.state=cn.TOUCH_PAN;break;default:this.state=cn.NONE}break;case 2:switch(this.touches.TWO){case $i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=cn.TOUCH_DOLLY_PAN;break;case $i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=cn.TOUCH_DOLLY_ROTATE;break;default:this.state=cn.NONE}break;default:this.state=cn.NONE}this.state!==cn.NONE&&this.dispatchEvent(Qf)}function V1(s){switch(this._trackPointer(s),this.state){case cn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case cn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case cn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case cn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=cn.NONE}}function W1(s){this.enabled!==!1&&s.preventDefault()}function X1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function q1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var e_,Qf,n_,wu,t_,N1,Qn,Ri,cn,jf,bu,i_=fn(()=>{Fn();e_={type:"change"},Qf={type:"start"},n_={type:"end"},wu=new us,t_=new _i,N1=Math.cos(70*et.DEG2RAD),Qn=new A,Ri=2*Math.PI,cn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jf=1e-6,bu=class extends pl{constructor(e,t=null){super(e,t),this.state=cn.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hr.ROTATE,MIDDLE:hr.DOLLY,RIGHT:hr.PAN},this.touches={ONE:$i.ROTATE,TWO:$i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Ft,this._lastTargetPosition=new A,this._quat=new Ft().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qo,this._sphericalDelta=new qo,this._scale=1,this._panOffset=new A,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new A,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=U1.bind(this),this._onPointerDown=F1.bind(this),this._onPointerUp=B1.bind(this),this._onContextMenu=W1.bind(this),this._onMouseWheel=k1.bind(this),this._onKeyDown=z1.bind(this),this._onTouchStart=G1.bind(this),this._onTouchMove=V1.bind(this),this._onMouseDown=O1.bind(this),this._onMouseMove=H1.bind(this),this._interceptControlDown=X1.bind(this),this._interceptControlUp=q1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=cn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(e_),this.update(),this.state=cn.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Qn.copy(t).sub(this.target),Qn.applyQuaternion(this._quat),this._spherical.setFromVector3(Qn),this.autoRotate&&this.state===cn.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ri:n>Math.PI&&(n-=Ri),i<-Math.PI?i+=Ri:i>Math.PI&&(i-=Ri),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Qn.setFromSpherical(this._spherical),Qn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Qn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Qn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(wu.origin.copy(this.object.position),wu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wu.direction))<N1?this.object.lookAt(this.target):(t_.setFromNormalAndCoplanarPoint(this.object.up,this.target),wu.intersectPlane(t_,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>jf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jf||this._lastTargetPosition.distanceToSquared(this.target)>jf?(this.dispatchEvent(e_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ri/60*this.autoRotateSpeed*e:Ri/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qn.setFromMatrixColumn(t,0),Qn.multiplyScalar(-e),this._panOffset.add(Qn)}_panUp(e,t){this.screenSpacePanning===!0?Qn.setFromMatrixColumn(t,1):(Qn.setFromMatrixColumn(t,0),Qn.crossVectors(this.object.up,Qn)),Qn.multiplyScalar(e),this._panOffset.add(Qn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Qn.copy(i).sub(this.target);let r=Qn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var Ru,s_=fn(()=>{Fn();Ru=class extends ll{constructor(e){super(e),this.type=Pn}parse(e){let o=function(M,L){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(L||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(L||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(L||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(L||""))}},u=function(M,L,C){L=L||1024;let P=M.pos,N=-1,F=0,W="",G=String.fromCharCode.apply(null,new Uint16Array(M.subarray(P,P+128)));for(;0>(N=G.indexOf(`
`))&&F<L&&P<M.byteLength;)W+=G,F+=G.length,P+=128,G=String.fromCharCode.apply(null,new Uint16Array(M.subarray(P,P+128)));return-1<N?(C!==!1&&(M.pos+=F+N+1),W+G.slice(0,N)):!1},d=function(M){let L=/^#\?(\S+)/,C=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,F={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},W,G;for((M.pos>=M.byteLength||!(W=u(M)))&&o(1,"no header found"),(G=W.match(L))||o(3,"bad initial token"),F.valid|=1,F.programtype=G[1],F.string+=W+`
`;W=u(M),W!==!1;){if(F.string+=W+`
`,W.charAt(0)==="#"){F.comments+=W+`
`;continue}if((G=W.match(C))&&(F.gamma=parseFloat(G[1])),(G=W.match(U))&&(F.exposure=parseFloat(G[1])),(G=W.match(P))&&(F.valid|=2,F.format=G[1]),(G=W.match(N))&&(F.valid|=4,F.height=parseInt(G[1],10),F.width=parseInt(G[2],10)),F.valid&2&&F.valid&4)break}return F.valid&2||o(3,"missing format specifier"),F.valid&4||o(3,"missing image size specifier"),F},f=function(M,L,C){let U=L;if(U<8||U>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);U!==(M[2]<<8|M[3])&&o(3,"wrong scanline width");let P=new Uint8Array(4*L*C);P.length||o(4,"unable to allocate buffer space");let N=0,F=0,W=4*U,G=new Uint8Array(4),H=new Uint8Array(W),fe=C;for(;fe>0&&F<M.byteLength;){F+4>M.byteLength&&o(1),G[0]=M[F++],G[1]=M[F++],G[2]=M[F++],G[3]=M[F++],(G[0]!=2||G[1]!=2||(G[2]<<8|G[3])!=U)&&o(3,"bad rgbe scanline format");let z=0,se;for(;z<W&&F<M.byteLength;){se=M[F++];let Ne=se>128;if(Ne&&(se-=128),(se===0||z+se>W)&&o(3,"bad scanline data"),Ne){let he=M[F++];for(let k=0;k<se;k++)H[z++]=he}else H.set(M.subarray(F,F+se),z),z+=se,F+=se}let Se=U;for(let Ne=0;Ne<Se;Ne++){let he=0;P[N]=H[Ne+he],he+=U,P[N+1]=H[Ne+he],he+=U,P[N+2]=H[Ne+he],he+=U,P[N+3]=H[Ne+he],N+=4}fe--}return P},p=function(M,L,C,U){let P=M[L+3],N=Math.pow(2,P-128)/255;C[U+0]=M[L+0]*N,C[U+1]=M[L+1]*N,C[U+2]=M[L+2]*N,C[U+3]=1},x=function(M,L,C,U){let P=M[L+3],N=Math.pow(2,P-128)/255;C[U+0]=cr.toHalfFloat(Math.min(M[L+0]*N,65504)),C[U+1]=cr.toHalfFloat(Math.min(M[L+1]*N,65504)),C[U+2]=cr.toHalfFloat(Math.min(M[L+2]*N,65504)),C[U+3]=cr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let _=d(m),v=_.width,T=_.height,E=f(m.subarray(m.pos),v,T),w,y,g;switch(this.type){case Jn:g=E.length/4;let M=new Float32Array(g*4);for(let C=0;C<g;C++)p(E,C*4,M,C*4);w=M,y=Jn;break;case Pn:g=E.length/4;let L=new Uint16Array(g*4);for(let C=0;C<g;C++)x(E,C*4,L,C*4);w=L,y=Pn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:T,data:w,header:_.string,gamma:_.gamma,exposure:_.exposure,type:y,colorSpace:ri,minFilter:wn,magFilter:wn,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}});function ta(s){return new rl({color:0,emissive:16777215,emissiveIntensity:s})}var Au,r_=fn(()=>{Fn();Au=class extends Lr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Pt;e.deleteAttribute("uv");let t=new rt({side:zn}),n=new rt,i=new si(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new K(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Xn(e,n,6),a=new yn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new K(e,ta(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new K(e,ta(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new K(e,ta(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new K(e,ta(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new K(e,ta(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new K(e,ta(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});var na,ep=fn(()=>{na={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var Ni,Y1,tp,Z1,pr,ia=fn(()=>{Fn();Ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Y1=new Hs(-1,1,1,-1,0,1),tp=class extends qt{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}},Z1=new tp,pr=class{constructor(e){this._mesh=new K(Z1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Y1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Cu,o_=fn(()=>{Fn();ia();Cu=class extends Ni{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vs.clone(e.uniforms),this.material=new Rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new pr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Fl,Pu,a_=fn(()=>{ia();Fl=class extends Ni{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Pu=class extends Ni{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Iu,l_=fn(()=>{Fn();ep();o_();a_();Iu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cu(na),this.copyPass.material.blending=zs,this.timer=new Gr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fl!==void 0&&(o instanceof Fl?n=!0:o instanceof Pu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Lu,c_=fn(()=>{Fn();ia();Lu=class extends Ni{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _e}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}});var h_,u_=fn(()=>{Fn();h_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var sa,d_=fn(()=>{Fn();ia();ep();u_();sa=class s extends Ni{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new _e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new kn(r,o,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new kn(r,o,{type:Pn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new kn(r,o,{type:Pn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=h_;this.highPassUniforms=Vs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vs.clone(na.uniforms),this.blendMaterial=new Rn({uniforms:this.copyUniforms,vertexShader:na.vertexShader,fragmentShader:na.fragmentShader,premultipliedAlpha:!0,blending:tn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _e,this._oldClearAlpha=1,this._basic=new Qt,this._fsQuad=new pr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new Rn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};sa.BlurDirectionX=new le(1,0);sa.BlurDirectionY=new le(0,1)});var Ul,f_=fn(()=>{Ul={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var Du,p_=fn(()=>{Fn();ia();f_();Du=class extends Ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vs.clone(Ul.uniforms),this.material=new Go({name:Ul.name,uniforms:this.uniforms,vertexShader:Ul.vertexShader,fragmentShader:Ul.fragmentShader}),this._fsQuad=new pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Gt.getTransfer(this._outputColorSpace)===ln&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ml?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Ai,m_,np=fn(()=>{Ai={orangery:{id:"orangery",swatch:"#E5B973",skyZenith:"#05070E",skyMid:"#0D1220",skyHorizon:"#1D1824",fogColor:"#111420",fogDensity:.0165,groundColor:"#0E1915",groundAlt:"#172821",moonCore:"#FAF4E8",moonTint:"#DFD6C7",moonLightColor:"#DCE3F0",moonLightIntensity:.88,hemiSky:"#687898",hemiGround:"#2B201C",hemiIntensity:.42,candleColor:"#FFB95C",candleIntensity:5.2,pavilionFrame:"#2A2528",pavilionTrim:"#8A7352",pavilionGlass:"#9FB0C4",floorTint:"#6E4C3D",tableTint:"#6A4738",runnerColor:"#EFE6D8",curtainColor:"#DDD0C0",pathStone:"#786F66",mistColor:"#D8CFC2",pondDeep:"#0B131E",pondReflect:"#F4E8D4",cakeTier1:"#EFE8DC",cakeTier2:"#F8F3EA",cakeAccent:"#D48A9B",cakeFoil:"#E5B973",envelopeColor:"#4A2033",waxSeal:"#E5B973",giftColor:"#E8DAC6",giftRibbon:"#D48A9B",lanternColor:"#FFD28E",fireflyColor:"#FFD88A",stemColor:"#2E5247",tulips:["#F4EFE6","#D48A9B","#E5B973","#E8CEC4","#C6A8BE"],balloons:["#F2EBE1","#E5B973","#D48A9B","#D8C8D4","#E8C5A0","#C47D8F"],butterflyTint:"#F2D8B8"},courtyard:{id:"courtyard",swatch:"#D46674",skyZenith:"#0B0610",skyMid:"#1C0E1E",skyHorizon:"#3B1E2A",fogColor:"#1A0E1B",fogDensity:.0165,groundColor:"#141712",groundAlt:"#21261C",moonCore:"#FCE8CE",moonTint:"#E5BE96",moonLightColor:"#F0D5BC",moonLightIntensity:.86,hemiSky:"#8E6278",hemiGround:"#331E1E",hemiIntensity:.44,candleColor:"#FFA442",candleIntensity:5.6,pavilionFrame:"#8E7868",pavilionTrim:"#C99658",pavilionGlass:"#CFA998",floorTint:"#7C6254",tableTint:"#725648",runnerColor:"#F0DDD0",curtainColor:"#9E4B5A",pathStone:"#9E8978",mistColor:"#E2B4A6",pondDeep:"#1A0F1D",pondReflect:"#FADBB8",cakeTier1:"#F4E3D6",cakeTier2:"#FBF1E8",cakeAccent:"#B84A62",cakeFoil:"#F0A854",envelopeColor:"#6E2136",waxSeal:"#D49A5E",giftColor:"#541B2D",giftRibbon:"#F0A854",lanternColor:"#FFB662",fireflyColor:"#FFBA64",stemColor:"#3C4F3E",tulips:["#F6DFD2","#E39582","#B84A62","#F0A854","#9B4F6C"],balloons:["#F0A854","#B84A62","#F2C6B4","#D97B7A","#E8C594","#8A344D"],butterflyTint:"#F8CAA0"},botanical:{id:"botanical",swatch:"#5FA686",skyZenith:"#050E0B",skyMid:"#0C1E18",skyHorizon:"#1B3025",fogColor:"#0D1C17",fogDensity:.0165,groundColor:"#0B1912",groundAlt:"#152B1E",moonCore:"#FCEEC8",moonTint:"#DFC58E",moonLightColor:"#DCE8D2",moonLightIntensity:.86,hemiSky:"#668C7D",hemiGround:"#2D2016",hemiIntensity:.44,candleColor:"#F5BA54",candleIntensity:5.3,pavilionFrame:"#5C3C28",pavilionTrim:"#C9A462",pavilionGlass:"#9CC0B0",floorTint:"#5E3F2C",tableTint:"#5C3A28",runnerColor:"#F2EADE",curtainColor:"#C8D0C2",pathStone:"#706E60",mistColor:"#B8D4C2",pondDeep:"#091814",pondReflect:"#F8E3AE",cakeTier1:"#F4ECDD",cakeTier2:"#FCF8F0",cakeAccent:"#DE8A78",cakeFoil:"#E8B464",envelopeColor:"#193B2F",waxSeal:"#E8B464",giftColor:"#EFE6D6",giftRibbon:"#2E5E4B",lanternColor:"#FFD27A",fireflyColor:"#FFE07A",stemColor:"#254E3A",tulips:["#F7F1E5","#DE8A78","#E8B464","#E8A49E","#7AB098"],balloons:["#E8B464","#DE8A78","#F7F1E5","#7AB098","#F0C9A0","#C97A68"],butterflyTint:"#F5E2B4"}},m_=["orangery","courtyard","botanical"]});function Ci(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function ra(s){let e=s>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}async function g_(s=4){let e=new Hr,t=Math.min(Math.max(1,s),8),n=(l,c,h=1,u=1)=>new Promise((d,f)=>{e.load(l,p=>{p.wrapS=vn,p.wrapT=vn,p.repeat.set(h,u),p.anisotropy=t,p.colorSpace=c?Vt:es,p.needsUpdate=!0,d(p)},void 0,p=>f(p))}),i=async(l,c,h)=>{let[u,d,f]=await Promise.all([n(`world-assets/${l}_diff.webp`,!0,c,h),n(`world-assets/${l}_nor.webp`,!1,c,h),n(`world-assets/${l}_rough.webp`,!1,c,h)]);return{map:u,normalMap:d,roughnessMap:f}},[r,o,a]=await Promise.all([i("walnut",2,2),i("stone",4,4),i("velvet",2,2)]);return{walnut:r,stone:o,velvet:a}}function __(s,e,t){let n=i=>{let r=i.clone();return r.repeat.set(e,t),r.wrapS=vn,r.wrapT=vn,r.needsUpdate=!0,r};return{map:n(s.map),normalMap:n(s.normalMap),roughnessMap:n(s.roughnessMap)}}function x_(){let t=Ci(512,256),n=t.getContext("2d"),i=Ci(512,256),r=i.getContext("2d"),o=ra(1101);n.fillStyle="#E8E2D8",n.fillRect(0,0,512,256),r.fillStyle="#808080",r.fillRect(0,0,512,256);for(let c=0;c<28;c++){let h=o()*512,u=30+o()*196,d=20+o()*58,f=14+o()*34,p=n.createRadialGradient(h,u,2,h,u,d),x=Math.floor(145+o()*42);p.addColorStop(0,`rgba(${x}, ${x-4}, ${x-10}, 0.34)`),p.addColorStop(1,"rgba(200,194,185,0)"),n.save(),n.translate(h,u),n.scale(1,f/d),n.fillStyle=p,n.beginPath(),n.arc(0,0,d,0,Math.PI*2),n.fill(),n.restore()}for(let c=0;c<190;c++){let h=o()*512,u=14+o()*228,d=1.5+Math.pow(o(),2.2)*14;n.fillStyle=`rgba(120,115,108,${(.08+o()*.14).toFixed(3)})`,n.beginPath(),n.arc(h,u,d,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255,250,240,0.3)",n.lineWidth=Math.max(.6,d*.12),n.beginPath(),n.arc(h,u,d*.9,0,Math.PI*2),n.stroke(),r.fillStyle="rgba(70,70,70,0.28)",r.beginPath(),r.arc(h,u,d,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(220,220,220,0.32)",r.lineWidth=Math.max(.8,d*.18),r.beginPath(),r.arc(h,u,d*.94,0,Math.PI*2),r.stroke()}let a=new pn(t);a.colorSpace=Vt,a.wrapS=vn;let l=new pn(i);return l.wrapS=vn,{map:a,bumpMap:l}}function y_(){let e=Ci(256,256),t=e.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,256,256);let n=ra(3003);for(let r=0;r<256;r+=6){t.strokeStyle=`rgba(210,210,210,${(.18+n()*.24).toFixed(3)})`,t.lineWidth=3+n()*2.5,t.beginPath();let o=n()*Math.PI*2;for(let a=0;a<=256;a+=8){let l=r+Math.sin(a*.049+o)*3.2;a===0?t.moveTo(a,l):t.lineTo(a,l)}t.stroke(),t.strokeStyle="rgba(65,65,65,0.22)",t.lineWidth=1.6,t.beginPath();for(let a=0;a<=256;a+=8){let l=r+2.4+Math.sin(a*.049+o)*3.2;a===0?t.moveTo(a,l):t.lineTo(a,l)}t.stroke()}let i=new pn(e);return i.wrapS=vn,i.wrapT=vn,i.repeat.set(3,1),i}function M_(){let e=Ci(512,512),t=e.getContext("2d"),n=Ci(512,512),i=n.getContext("2d"),r=ra(4404);t.fillStyle="#c8cec4",t.fillRect(0,0,512,512),i.fillStyle="#787878",i.fillRect(0,0,512,512);for(let l=0;l<160;l++){let c=r()*512,h=r()*512,u=18+r()*52,d=r()<.52,f=d?`rgba(92,102,88,${(.14+r()*.14).toFixed(3)})`:`rgba(218,224,208,${(.12+r()*.12).toFixed(3)})`,p=d?"rgba(55,55,55,0.18)":"rgba(195,195,195,0.16)";for(let x of[-512,0,512])for(let m of[-512,0,512]){if(c+x+u<0||c+x-u>512||h+m+u<0||h+m-u>512)continue;let _=t.createRadialGradient(c+x,h+m,2,c+x,h+m,u);_.addColorStop(0,f),_.addColorStop(1,"rgba(180,190,175,0)"),t.fillStyle=_,t.beginPath(),t.arc(c+x,h+m,u,0,Math.PI*2),t.fill();let v=i.createRadialGradient(c+x,h+m,2,c+x,h+m,u);v.addColorStop(0,p),v.addColorStop(1,"rgba(120,120,120,0)"),i.fillStyle=v,i.beginPath(),i.arc(c+x,h+m,u,0,Math.PI*2),i.fill()}}for(let l=0;l<2600;l++){let c=r()*512,h=r()*512,u=r()*Math.PI*2,d=5+r()*14,f=Math.cos(u)*d,p=Math.sin(u)*d,x=Math.floor(135+r()*105);t.strokeStyle=`rgba(${x-6},${x},${x-12},${(.24+r()*.25).toFixed(3)})`,t.lineWidth=.9+r()*1.1,i.strokeStyle=`rgba(${x},${x},${x},0.35)`,i.lineWidth=1;for(let m of[-512,0,512])for(let _ of[-512,0,512]){let v=c+m,T=h+_;v<-18||v>530||T<-18||T>530||(t.beginPath(),t.moveTo(v,T),t.lineTo(v+f,T+p),t.stroke(),i.beginPath(),i.moveTo(v,T),i.lineTo(v+f,T+p),i.stroke())}}let o=new pn(e);o.colorSpace=Vt,o.wrapS=vn,o.wrapT=vn,o.repeat.set(16,16);let a=new pn(n);return a.wrapS=vn,a.wrapT=vn,a.repeat.set(16,16),{map:o,bumpMap:a}}function E_(){let e=Ci(256,256),t=e.getContext("2d");t.clearRect(0,0,256,256),[()=>{t.beginPath(),t.moveTo(6,126),t.bezierCurveTo(22,28,148,2,232,42),t.bezierCurveTo(256,58,246,92,218,108),t.bezierCurveTo(192,124,152,134,106,132),t.lineTo(14,130),t.closePath()},()=>{t.beginPath(),t.moveTo(10,132),t.bezierCurveTo(92,130,174,144,178,182),t.bezierCurveTo(182,206,154,218,142,224),t.bezierCurveTo(132,244,104,250,92,234),t.bezierCurveTo(68,244,38,210,10,132),t.closePath()}].forEach((o,a)=>{t.save(),o();let l=t.createRadialGradient(34,a===0?114:148,8,122,a===0?86:186,198);l.addColorStop(0,"rgba(255, 252, 246, 0.96)"),l.addColorStop(.45,"rgba(250, 228, 222, 0.86)"),l.addColorStop(.78,"rgba(232, 192, 186, 0.80)"),l.addColorStop(1,"rgba(130, 88, 92, 0.86)"),t.fillStyle=l,t.fill(),t.clip(),o(),t.strokeStyle="rgba(116, 74, 80, 0.82)",t.lineWidth=10,t.stroke(),o(),t.strokeStyle="rgba(255, 244, 224, 0.56)",t.lineWidth=2.4,t.setLineDash([4,7]),t.stroke(),t.setLineDash([]),t.strokeStyle="rgba(244, 208, 148, 0.68)",t.lineWidth=1.5,(a===0?[[10,126,98,42,218,44],[12,126,118,66,232,74],[12,128,114,92,208,102],[12,128,88,112,152,124]]:[[12,134,96,154,168,178],[12,136,78,178,142,214],[12,136,52,192,96,228]]).forEach(([h,u,d,f,p,x])=>{t.beginPath(),t.moveTo(h,u),t.quadraticCurveTo(d,f,p,x),t.stroke()}),t.restore()}),t.fillStyle="rgba(255, 250, 242, 0.88)",[[212,54,3.8],[224,74,3.2],[202,98,2.8],[156,178,3.2],[126,214,2.8],[94,228,2.4]].forEach(([o,a,l])=>{t.beginPath(),t.arc(o,a,l,0,Math.PI*2),t.fill()});let r=new pn(e);return r.colorSpace=Vt,r}function v_(){let e=Ci(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);let n=128/2,i=t.createRadialGradient(n,n,0,n,n,128*.24);i.addColorStop(0,"rgba(255, 255, 255, 1.0)"),i.addColorStop(.22,"rgba(255, 246, 220, 0.86)"),i.addColorStop(.55,"rgba(255, 228, 175, 0.16)"),i.addColorStop(1,"rgba(255, 220, 160, 0.0)"),t.fillStyle=i,t.beginPath(),t.arc(n,n,128*.24,0,Math.PI*2),t.fill();let r=(a,l,c,h)=>{let u=t.createLinearGradient(n,n,n+a*c,n+l*c);u.addColorStop(0,"rgba(255, 252, 240, 0.96)"),u.addColorStop(.35,"rgba(255, 236, 192, 0.42)"),u.addColorStop(1,"rgba(255, 228, 170, 0.0)"),t.fillStyle=u,t.beginPath(),t.moveTo(n-l*h,n+a*h),t.lineTo(n+a*c,n+l*c),t.lineTo(n+l*h,n-a*h),t.closePath(),t.fill()};r(1,0,56,2.4),r(-1,0,56,2.4),r(0,1,56,2.4),r(0,-1,56,2.4),r(.707,.707,26,1.2),r(-.707,.707,26,1.2),r(.707,-.707,26,1.2),r(-.707,-.707,26,1.2);let o=new pn(e);return o.colorSpace=Vt,o}function T_(){let t=Ci(256,128),n=t.getContext("2d"),i=ra(6161);n.fillStyle="#FBF6EE",n.fillRect(0,0,256,128);for(let l=0;l<12;l++){let c=i()*256,h=i()*128,u=18+i()*34,d=n.createRadialGradient(c,h,2,c,h,u),f=i()<.65;d.addColorStop(0,f?"rgba(232, 118, 72, 0.78)":"rgba(248, 226, 168, 0.65)"),d.addColorStop(1,"rgba(255, 246, 232, 0)"),n.fillStyle=d,n.beginPath(),n.arc(c,h,u,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(196, 146, 108, 0.28)",n.lineWidth=1.2;let r=14,o=10;for(let l=-1;l<128/o+2;l++){let c=l%2*(r*.5);for(let h=-1;h<256/r+2;h++)n.beginPath(),n.arc(h*r+c,l*o,7.5,Math.PI*.12,Math.PI*.88),n.stroke()}let a=new pn(t);return a.colorSpace=Vt,a.wrapS=vn,a.wrapT=vn,a}function S_(){let e=Ci(256,256),t=e.getContext("2d"),n=ra(2727);t.fillStyle="#F7EFE4",t.fillRect(0,0,256,256);let i=(a,l)=>{t.fillStyle="#ECCD9B",t.fillRect(10,a,236,l);for(let c=0;c<420;c++){let h=12+n()*232,u=a+2+n()*(l-4);t.fillStyle=n()<.5?"rgba(202, 152, 92, 0.34)":"rgba(255, 240, 206, 0.36)",t.fillRect(h,u,2+n()*2.5,2+n()*2)}},r=(a,l,c)=>{t.fillStyle=c,t.fillRect(10,a,236,l)};i(22,62),r(84,16,"#FBF6EE"),r(100,12,"#C85E74"),i(112,64),r(176,14,"#FBF6EE"),r(190,10,"#D46E82"),i(200,44);let o=new pn(e);return o.colorSpace=Vt,o}function w_(){let t=Ci(512,192),n=t.getContext("2d"),i=n.createLinearGradient(0,0,512,192);i.addColorStop(0,"#EFE0BE"),i.addColorStop(.5,"#E7CFA1"),i.addColorStop(1,"#DFC292"),n.fillStyle=i,n.fillRect(0,0,512,192),n.strokeStyle="#8C6326",n.lineWidth=6,n.strokeRect(12,12,488,168),n.lineWidth=1.6,n.strokeRect(22,22,468,148),n.fillStyle="#8C6326",[[32,32],[480,32],[32,160],[480,160]].forEach(([o,a])=>{n.beginPath(),n.arc(o,a,4,0,Math.PI*2),n.fill()}),n.direction="rtl",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#2B1707",n.font='bold 46px "Amiri", "Noto Naskh Arabic", Georgia, serif',n.fillText("\u0625\u0644\u0649 \u0646\u0628\u0623",512/2,78),n.fillStyle="#4F3212",n.font='600 26px "Amiri", "Noto Naskh Arabic", Georgia, serif',n.fillText("\u0661 / \u0661 / \u0662\u0660\u0662\u0667",512/2,132);let r=new pn(t);return r.colorSpace=Vt,r}function b_(){let e=Ci(128,128),t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,1.0)"),n.addColorStop(.24,"rgba(255,248,232,0.72)"),n.addColorStop(.55,"rgba(255,235,200,0.20)"),n.addColorStop(1,"rgba(255,220,175,0.0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new pn(e);return i.colorSpace=Vt,i}function R_(){let e=Ci(256,256),t=e.getContext("2d"),n=Ci(256,256),i=n.getContext("2d");t.clearRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256);let r=c=>{c.beginPath(),c.moveTo(128,248),c.bezierCurveTo(68,224,18,152,26,86),c.bezierCurveTo(34,34,80,12,128,10),c.bezierCurveTo(176,12,222,34,230,86),c.bezierCurveTo(238,152,188,224,128,248),c.closePath()};t.save(),r(t);let o=t.createLinearGradient(0,248,0,10);o.addColorStop(0,"rgba(186, 180, 174, 1.0)"),o.addColorStop(.24,"rgba(226, 223, 218, 1.0)"),o.addColorStop(.66,"rgba(250, 248, 245, 1.0)"),o.addColorStop(1,"rgba(255, 254, 252, 1.0)"),t.fillStyle=o,t.fill(),t.clip(),t.strokeStyle="rgba(196, 192, 188, 0.36)",t.lineWidth=1.6,i.strokeStyle="rgba(198, 198, 198, 0.44)",i.lineWidth=2;for(let c=-5;c<=5;c++){let h=c*19;t.beginPath(),t.moveTo(128+c*3.5,248),t.bezierCurveTo(128+h*.72,170,128+h*1.15,92,128+h*.58,16),t.stroke(),i.beginPath(),i.moveTo(128+c*3.5,248),i.bezierCurveTo(128+h*.72,170,128+h*1.15,92,128+h*.58,16),i.stroke()}t.restore();let a=new pn(e);a.colorSpace=Vt;let l=new pn(n);return{map:a,bumpMap:l}}function A_(){let e=Ci(256,256),t=e.getContext("2d"),n=ra(8123);t.clearRect(0,0,256,256);for(let r=0;r<64;r++){let o=n()*Math.PI*2,a=Math.pow(n(),.7)*76,l=128+Math.cos(o)*a,c=128+Math.sin(o)*a*.96,h=18+n()*22,u=10+n()*14,d=Math.floor(150+n()*90);t.save(),t.translate(l,c),t.rotate(n()*Math.PI*2),t.fillStyle=`rgba(${d-8}, ${d}, ${d-10}, 0.95)`,t.beginPath(),t.ellipse(0,0,h,u,0,0,Math.PI*2),t.fill(),t.restore()}let i=new pn(e);return i.colorSpace=Vt,i}var Nu=fn(()=>{Fn()});function Kr(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new qt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=C_(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=C_(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function C_(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Jn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new jt(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function ip(s,e){if(e===bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Jo||e===Cl){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Jo)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var K1,BA,sp=fn(()=>{Fn();K1=new Float64Array(1),BA=new Int32Array(K1.buffer)});function P_(s){return new Rn({side:zn,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uZenith:{value:new _e(s.skyZenith)},uMid:{value:new _e(s.skyMid)},uHorizon:{value:new _e(s.skyHorizon)},uMoonDir:{value:new A(11,22,-46).normalize()},uMoonTint:{value:new _e(s.moonCore)}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uMoonDir;
      uniform vec3 uMoonTint;
      varying vec3 vWorldDir;

      // Hash-based PRNG (zero sine-hash banding)
      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }

      float starLayer(vec3 d, float scale, float density) {
        vec3 p = d * scale;
        vec3 cell = floor(p);
        vec3 f = fract(p) - 0.5;
        float h = hash31(cell);
        if (h < density) return 0.0;
        vec3 jitter = vec3(hash31(cell + 1.7), hash31(cell + 5.3), hash31(cell + 9.1)) - 0.5;
        float dist = length(f - jitter * 0.52);
        float twinkle = 0.68 + 0.32 * sin(uTime * (1.2 + h * 2.4) + h * 40.0);
        return smoothstep(0.11, 0.015, dist) * twinkle * smoothstep(0.02, 0.24, d.y);
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
        float elev = clamp(d.y, 0.0, 1.0);

        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.28, elev));
        col = mix(col, uZenith, smoothstep(0.18, 0.85, elev));

        // Tight physically realistic lunar Mie halo (keeps night sky velvet-deep)
        float mu = max(dot(d, uMoonDir), 0.0);
        col += uMoonTint * (pow(mu, 28.0) * 0.032 + pow(mu, 180.0) * 0.16);

        // Subtle tilted celestial veil (Milky Way whisper)
        float bd = (d.x * 0.62 + d.y * 0.45 - d.z * 0.22 - 0.18) * 3.8;
        float band = exp(-(bd * bd));
        float shimmer = 0.5 + 0.5 * sin(d.x * 9.0 + d.z * 7.0);
        col += mix(uMid, uMoonTint, 0.35) * band * (0.012 + shimmer * 0.007) * smoothstep(0.04, 0.35, elev);

        // Three crisp twinkling star layers
        float s1 = starLayer(d, 72.0, 0.968);
        float s2 = starLayer(d, 138.0, 0.982) * 0.72;
        float s3 = starLayer(d, 205.0, 0.986) * 0.52;
        vec3 starCol = mix(vec3(1.0, 0.92, 0.80), vec3(0.92, 0.96, 1.0), h);
        col += starCol * (s1 + s2 + s3) * 1.95;

        // Ground-bounce darkening slightly below horizon
        if (d.y < 0.0) {
          col = mix(uHorizon * 0.45, uZenith * 0.35, smoothstep(0.0, -0.35, d.y));
        }

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Fu(){return new Rn({transparent:!0,depthWrite:!1,side:Wt,blending:tn,uniforms:{uTime:{value:0},uLit:{value:1},uSeed:{value:0},uWindLean:{value:.03}},vertexShader:`
      uniform float uTime;
      uniform float uSeed;
      uniform float uWindLean;
      uniform float uLit;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float sway = sin(uTime * 8.5 + uSeed * 6.2831) * 0.008 + sin(uTime * 15.0 + uSeed * 11.0) * 0.004;
        float tip = smoothstep(0.0, 1.0, uv.y);
        pos.x += (sway + uWindLean) * tip;
        pos.z += cos(uTime * 7.2 + uSeed * 4.1) * 0.005 * tip;
        pos *= max(0.001, uLit);
        pos.y *= (0.94 + 0.08 * sin(uTime * 12.0 + uSeed * 9.0));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uLit;
      varying vec2 vUv;
      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        float y = vUv.y;
        float halfW = mix(0.95, 0.06, pow(clamp(y, 0.0, 1.0), 1.35)) * sqrt(max(0.0, 1.0 - pow(max(0.0, 0.25 - y), 2.0) * 4.0));
        float dist = abs(x) / max(0.04, halfW);
        float alpha = smoothstep(1.0, 0.15, dist) * smoothstep(0.0, 0.12, y) * smoothstep(1.0, 0.72, y);

        vec3 baseBlue = vec3(0.28, 0.56, 1.15);
        vec3 coreWhite = vec3(2.8, 2.35, 1.55);
        vec3 tipAmber = vec3(1.9, 0.72, 0.14);

        vec3 col = mix(baseBlue, coreWhite, smoothstep(0.04, 0.34, y));
        col = mix(col, tipAmber, smoothstep(0.45, 0.96, y));
        col *= mix(1.25, 0.75, smoothstep(0.0, 0.9, dist));

        gl_FragColor = vec4(col * alpha * uLit, alpha * uLit);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function I_(s){return new Rn({transparent:!0,depthWrite:!1,side:Wt,uniforms:{uTime:{value:0},uColor:{value:new _e(s.mistColor)},uOpacity:{value:.22}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * vnoise(p);
          p *= 2.03;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        float n = fbm(uv * 3.8 + vec2(uTime * 0.035, -uTime * 0.02));
        float n2 = fbm(uv * 2.2 - vec2(uTime * 0.025, uTime * 0.018));
        float radial = smoothstep(0.52, 0.14, length(uv - 0.5));
        float alpha = smoothstep(0.32, 0.78, (n + n2) * 0.52) * radial * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function L_(s){return new Rn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uDeep:{value:new _e(s.pondDeep)},uReflect:{value:new _e(s.pondReflect)},uRippleCenter:{value:new le(.5,.5)},uRippleTime:{value:-10}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uReflect;
      uniform vec2 uRippleCenter;
      uniform float uRippleTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec2 c = vUv - 0.5;
        float r = length(c);
        float edgeAlpha = smoothstep(0.50, 0.41, r);

        // Ambient calm wave ripples
        float w1 = sin(vUv.x * 26.0 + uTime * 1.1) * cos(vUv.y * 22.0 - uTime * 0.85);
        float w2 = sin((vUv.x + vUv.y) * 34.0 - uTime * 1.45);
        float ripple = (w1 * 0.5 + w2 * 0.5) * 0.5 + 0.5;

        // Interactive tap ripple ring
        float age = max(0.0, uTime - uRippleTime);
        float tapDist = length(vUv - uRippleCenter);
        float ring = sin((tapDist - age * 0.38) * 58.0) * exp(-abs(tapDist - age * 0.38) * 18.0) * exp(-age * 1.2);

        vec3 N = normalize(vec3((w1 + ring * 2.6) * 0.055, 1.0, (w2 + ring * 2.6) * 0.055));
        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(max(0.0, 1.0 - max(dot(N, V), 0.0)), 3.2);

        // Soft silk moon reflection glint (strictly below UnrealBloomPass threshold)
        vec3 moonDir = normalize(vec3(0.32, 0.52, -0.82));
        vec3 H = normalize(moonDir + V);
        float glint = pow(max(dot(N, H), 0.0), 115.0) * (0.65 + 0.30 * ripple);

        vec3 col = mix(uDeep * 0.72, uReflect * 0.20, clamp(fresnel * 0.34 + 0.04, 0.0, 1.0));
        col += uReflect * (glint * 0.34 + max(0.0, ring) * 0.32);
        col = min(col, vec3(0.72));

        gl_FragColor = vec4(col, edgeAlpha * 0.56);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function D_(s,e){return new Rn({transparent:!0,depthWrite:!1,blending:tn,uniforms:{uTime:{value:0},uColor:{value:new _e(s.fireflyColor)},uSprite:{value:e},uTouchPos:{value:new A(0,1.5,4)},uTouchStrength:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      attribute float aPhase;
      attribute float aScale;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform vec3 uTouchPos;
      uniform float uTouchStrength;
      varying float vPulse;

      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.45 + aPhase * 6.2831) * 0.55;
        p.y += sin(uTime * 0.62 + aPhase * 11.4) * 0.34;
        p.z += cos(uTime * 0.38 + aPhase * 8.1) * 0.55;

        // Gentle swirl response toward user touch/pointer in 3D
        vec3 toTouch = uTouchPos - p;
        float dist = length(toTouch);
        float pull = smoothstep(3.6, 0.2, dist) * uTouchStrength;
        p += toTouch * pull * 0.32;

        vPulse = 0.25 + 0.75 * pow(max(0.0001, 0.5 + 0.5 * sin(uTime * (1.5 + aScale) + aPhase * 19.0)), 2.2);
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp((36.0 * aScale * uPixelRatio) / max(0.8, -mvPosition.z), 2.0, 26.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform sampler2D uSprite;
      varying float vPulse;
      void main() {
        vec4 s = texture2D(uSprite, gl_PointCoord);
        float a = s.a * vPulse;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor * (1.35 * s.rgb), a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}var rp=fn(()=>{Fn()});function Q1(s){let e=s>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function xs(s){let e=s.index?s.toNonIndexed():s.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new jt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function oa(s,e){let t=Math.abs(s)<5.8&&e>-9.6&&e<4.7,n=Math.abs(s)<1.85&&e>=4&&e<=14.5,i=Math.hypot(s- -3.2,e-8.9),r=Math.hypot(s- -.3,e- -14.2);if(i<1.78)return-.22*(1-et.smoothstep(i,1.25,1.78));if(t||n||i<2.25||r<2.65)return 0;let o=Math.max(0,Math.max(Math.abs(s)-5.8,e<-9.6?-9.6-e:e>4.7?e-4.7:0)),a=e>=4&&e<=14.5?Math.max(0,Math.abs(s)-1.85):10,l=Math.max(0,i-2.25),c=Math.min(et.smoothstep(o,0,2.8),et.smoothstep(a,0,1.8),et.smoothstep(l,0,1.5),et.smoothstep(r,2.65,4.2)),h=Math.sin(s*.14)*Math.cos(e*.11)*.42+Math.sin(s*.07-e*.09)*.55,u=Math.pow(Math.min(1,Math.hypot(s,e)/26),2)*1.4;return(h+u)*c}function ew(s,e){return Math.abs(s)<=4.8&&e>=-8.4&&e<=4.4?.24:Math.abs(s)<=1.95&&e>4.4&&e<=5.05?.24*(1-(e-4.4)/.65):oa(s,e)}function Bl(s,e,t,n,i){let r=new mn(s,e,3,4),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getY(a)+e*.5,h=l/(s*.5),u=c/e,d=Math.cos(h*Math.PI*.5)*t*Math.sin(u*Math.PI),f=u>.6?Math.pow((u-.6)/.4,2)*n:0;o.setY(a,c),o.setZ(a,d+f)}return r.computeVertexNormals(),r.rotateX(i),r}function tw(){let s=new Ds([new A(0,0,0),new A(.015,.2,.008),new A(.009,.4,-.006),new A(0,.57,0)]),e=new ar(s,6,.011,5,!1),t=(c,h,u)=>{let d=new mn(.082,.46*u,2,4),f=d.attributes.position;for(let p=0;p<f.count;p++){let x=f.getX(p),m=f.getY(p)+.23*u,_=m/(.46*u),v=Math.sin(Math.pow(Math.max(0,_),.72)*Math.PI),T=(1-Math.abs(x)/.041)*-.012;f.setX(p,x*Math.max(.08,v)),f.setY(p,m),f.setZ(p,T+_*_*.075)}return d.computeVertexNormals(),d.rotateX(h),d.rotateY(c),d.translate(0,.015,0),d},n=Kr([xs(e),xs(t(.45,.28,.94)),xs(t(Math.PI+.25,.34,.84))],!1);n.computeVertexNormals();let i=[];for(let c=0;c<3;c++){let h=Bl(.088,.168,.024,.018,.24);h.translate(0,.56,.012),h.rotateY(c/3*Math.PI*2),i.push(xs(h));let u=Bl(.098,.178,.028,.036,.44);u.translate(0,.558,.016),u.rotateY(c/3*Math.PI*2+Math.PI/3),i.push(xs(u))}let r=Kr(i,!1);r.computeVertexNormals();let o=[],a=new yi(.008,.056,5);a.translate(0,.6,0),o.push(xs(a));for(let c=0;c<3;c++){let h=c/3*Math.PI*2+.35,u=new en(.0085,5,4);u.scale(.8,1.5,.8),u.translate(Math.cos(h)*.022,.625,Math.sin(h)*.022),o.push(xs(u))}let l=Kr(o,!1);return l.computeVertexNormals(),e.dispose(),{foliageGeo:n,blossomGeo:r,stamenGeo:l}}function Uu(s,e){s.onBeforeCompile=t=>{t.uniforms.uWindTime=e,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
         uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         float wH = clamp(position.y, 0.0, 0.8);
         float instPhase = 0.0;
         #ifdef USE_INSTANCING
           instPhase = instanceMatrix[3][0] * 0.42 + instanceMatrix[3][2] * 0.37;
         #endif
         float sway = sin(uWindTime * 1.15 + instPhase) * 0.045 + sin(uWindTime * 2.1 + instPhase * 1.7) * 0.015;
         transformed.x += sway * wH * wH;
         transformed.z += cos(uWindTime * 0.92 + instPhase * 1.3) * 0.025 * wH * wH;`)},s.customProgramCacheKey=()=>"tulip-wind-sway-v1"}function N_({scene:s,pbr:e=null,initialPresetId:t="orangery"}){let n=Ai[t],i={value:0},r=Q1(20270101),o=[],a=[];function l(R,D,Q,ye,We=!0){a.push({mat:R,setKey:D,rx:Q,ry:ye,includeRoughness:We})}let c=y_(),h=M_(),u=x_(),d=E_(),f=R_(),p=A_(),x=b_(),m=v_(),_=S_(),v=w_();s.fog=new Oa(n.fogColor,n.fogDensity);let T=P_(n),E=new K(new en(78,36,24),T);s.add(E);let w=new ht;w.position.set(11,22,-46);let y=new rt({map:u.map,bumpMap:u.bumpMap,bumpScale:.14,color:new _e(n.moonCore),emissive:new _e(n.moonCore),emissiveMap:u.map,emissiveIntensity:1.45,roughness:.92,fog:!1}),g=new K(new en(3.4,40,32),y);w.add(g);let M=new bn({map:x,color:new _e(n.moonTint),transparent:!0,opacity:.24,depthWrite:!1,blending:tn,fog:!1}),L=new Nn(M);L.scale.set(11.5,11.5,1),w.add(L),s.add(w);let C=new cl(n.hemiSky,n.hemiGround,n.hemiIntensity);s.add(C);let U=new zr(n.moonLightColor,n.moonLightIntensity);U.position.set(11,22,-26),U.castShadow=!0,U.shadow.mapSize.set(1024,1024),U.shadow.camera.left=-12,U.shadow.camera.right=12,U.shadow.camera.top=14,U.shadow.camera.bottom=-12,U.shadow.camera.near=2,U.shadow.camera.far=55,U.shadow.normalBias=.03,U.shadow.bias=-2e-4,s.add(U);let P=new bt(52,58,7.5,96,3,!0),N=P.attributes.position;for(let R=0;R<N.count;R++){let D=N.getY(R);if(D>0){let Q=Math.atan2(N.getZ(R),N.getX(R)),ye=Math.sin(Q*4)*1.4+Math.cos(Q*7+1.2)*.9+Math.sin(Q*11)*.45;N.setY(R,D+ye)}}P.computeVertexNormals();let F=new Qt({color:new _e(n.fogColor).lerp(new _e(n.skyHorizon),.45),side:zn,fog:!0}),W=new K(P,F);W.position.y=.6,s.add(W);let G=new mn(110,110,96,96);G.rotateX(-Math.PI/2);let H=G.attributes.position,fe=new Float32Array(H.count*3),z=new _e(n.groundColor),se=new _e(n.groundAlt),Se=new _e(n.fogColor),Ne=new _e;for(let R=0;R<H.count;R++){let D=H.getX(R),Q=H.getZ(R),ye=oa(D,Q);H.setY(R,ye);let We=et.clamp((Math.sin(D*.45)*Math.cos(Q*.45)+1)*.5,0,1),ot=et.smoothstep(Math.hypot(D,Q),20,52);Ne.copy(z).lerp(se,We).lerp(Se,ot),fe[R*3]=Ne.r,fe[R*3+1]=Ne.g,fe[R*3+2]=Ne.b}G.setAttribute("color",new jt(fe,3)),G.computeVertexNormals();let he=new rt({vertexColors:!0,map:h.map,bumpMap:h.bumpMap,bumpScale:.06,roughness:.92,metalness:0,envMapIntensity:.25}),k=new K(G,he);k.receiveShadow=!0,s.add(k);let ie=new ht;ie.position.set(-3.2,.055,8.9);let Me=new K(new Nr(1.76,36),new rt({color:"#050810",roughness:.96}));Me.rotation.x=-Math.PI/2,Me.position.y=-.21,ie.add(Me);let ae=L_(n),pe=new K(new Nr(1.8,48),ae);pe.rotation.x=-Math.PI/2,pe.userData={interact:"pond"},ie.add(pe),o.push(pe);let Fe=new rt({color:new _e(n.pathStone),roughness:.85});l(Fe,"stone",1.4,1.4,!0);let mt=new Za(.155,1);for(let R=0;R<22;R++){let D=R/22*Math.PI*2,Q=1.72+Math.sin(R*3.1)*.09,ye=new K(mt,Fe);ye.scale.set(.92+r()*.38,.22+r()*.14,.72+r()*.32),ye.position.set(Math.cos(D)*Q,.005,Math.sin(D)*Q),ye.rotation.y=D+r()*.5,ye.receiveShadow=!0,ie.add(ye)}let Be=["#FBEAEF","#FFF4E4","#F2E4FA"],Xe=["#E49EB0","#E8BD7C","#C4A2DC"],tt=new rt({color:"#F8D47C",emissive:"#F5BD58",emissiveIntensity:.68,roughness:.3}),re=new rt({color:n.stemColor,roughness:.62,side:Wt}),Ce=Bl(.08,.13,.022,.022,.92),Le=Bl(.062,.104,.02,.014,.48),Z=[],te=[],be=new en(.32,10,8),ne=new Qt({visible:!1});[[-.5,.36],[.6,-.4],[.18,.72]].forEach(([R,D],Q)=>{let ye=new K(new Nr(.21,18,.24,Math.PI*2-.48),re);ye.rotation.x=-Math.PI/2,ye.rotation.z=Q*1.9+.4,ye.position.set(R,.016,D);let We=new rt({color:Be[Q],emissive:new _e(Xe[Q]),emissiveIntensity:.28,map:f.map,alphaTest:.22,roughness:.42,side:Wt}),ot=new rt({color:"#FFF9F4",emissive:new _e(Xe[Q]),emissiveIntensity:.32,map:f.map,alphaTest:.22,roughness:.36,side:Wt});te.push(We);let Rt=new ht;Rt.position.set(R,.022,D);for(let hi=0;hi<8;hi++){let ce=hi/8*Math.PI*2,Qe=new K(Ce,We);Qe.position.set(Math.sin(ce)*.018,.008,Math.cos(ce)*.018),Qe.rotation.y=ce,Rt.add(Qe);let Bt=ce+Math.PI/8,an=new K(Le,ot);an.position.set(Math.sin(Bt)*.018,.012,Math.cos(Bt)*.018),an.rotation.y=Bt,Rt.add(an)}let St=new K(new en(.032,10,8),tt);St.scale.set(1,.65,1),St.position.y=.036,Rt.add(St);let dn=new bn({map:m,color:new _e(Xe[Q]),transparent:!0,opacity:.2,depthWrite:!1,blending:tn}),sn=new Nn(dn);sn.position.y=.14,sn.scale.set(.32,.32,1),Rt.add(sn);let Vn=new K(be,ne);Vn.position.set(R,.14,D),Vn.userData={interact:"lotus",idx:Q},ie.add(ye,Rt,Vn),o.push(Vn),Z.push({group:Rt,baseY:.022,phase:Q*1.7,haloMat:dn,halo:sn,outerMat:We,opened:!1,bloomScale:1})});let He=[],Ke=new bn({map:m,color:"#FFEBC4",transparent:!0,opacity:0,depthWrite:!1,blending:tn});for(let R=0;R<14;R++){let D=new Nn(Ke.clone());D.scale.set(.11,.11,1),ie.add(D),He.push({sprite:D,angle:R/14*Math.PI*2,originX:0,originZ:0,age:99,speed:.42+R%4*.12})}s.add(ie);let $=new ht,B=new bt(.62,.66,.032,14);B.scale(1.18,1,.72);for(let R=0;R<7;R++){let D=new K(B,Fe);D.position.set(R%2===0?-.14:.14,.012,12.2-R*1.12),D.rotation.y=(r()-.5)*.24,D.receiveShadow=!0,$.add(D)}let _t=new rt({color:new _e(n.pathStone),roughness:.78});l(_t,"stone",3.2,2,!0);let lt=new K(new Pt(3.9,.12,.56),_t);lt.position.set(0,.06,4.72),lt.receiveShadow=!0;let Ee=new K(new Pt(3.5,.12,.42),_t);Ee.position.set(0,.18,4.35),Ee.receiveShadow=!0,$.add(lt,Ee);let De=new rt({color:new _e(n.pavilionFrame),metalness:.55,roughness:.42}),xt=new rt({color:"#FFF4DC",emissive:new _e(n.candleColor),emissiveIntensity:2.2,roughness:.2});[6,8.6,11.2].forEach((R,D)=>{if([-1.48,1.48].forEach(Q=>{let ye=new K(new bt(.032,.045,.58,8),De);ye.position.set(Q,.29,R);let We=new K(new yi(.11,.09,6),De);We.position.set(Q,.67,R);let ot=new K(new en(.055,10,8),xt);ot.position.set(Q,.58,R),$.add(ye,We,ot)}),D===1){let Q=new si(n.candleColor,3.2,8.5,1.6);Q.position.set(0,.9,R),$.add(Q),$.userData.pathLight=Q}}),s.add($);let nt=I_(n);nt.uniforms.uOpacity.value=.05;let yt=[];[[4.6,.28,10.6,15,12],[-8.5,.34,2,14,18],[8.5,.34,2,14,18],[0,.24,-13.5,34,16]].forEach(([R,D,Q,ye,We])=>{let ot=new K(new mn(ye,We),nt);ot.rotation.x=-Math.PI/2,ot.position.set(R,D,Q),s.add(ot),yt.push(ot)});let{foliageGeo:I,blossomGeo:S,stamenGeo:J}=tw(),Ae=new rt({color:new _e(n.stemColor),roughness:.72,side:Wt}),Re=new rt({color:"#FFFFFF",map:f.map,bumpMap:f.bumpMap,bumpScale:.012,alphaTest:.22,roughness:.42,metalness:.02,side:Wt}),ke=new rt({color:"#F2C058",emissive:"#E69F30",emissiveIntensity:.35,roughness:.45});Uu(Ae,i),Uu(Re,i),Uu(ke,i);let Ye=880,ge=new Xn(I,Ae,Ye),ue=new Xn(S,Re,Ye),Ze=new Xn(J,ke,Ye);ge.frustumCulled=!1,ue.frustumCulled=!1,Ze.frustumCulled=!1,ge.receiveShadow=!0,ue.receiveShadow=!0;let Pe=new yn,O=new Uint8Array(Ye),de=0,V=0;for(;de<Ye&&V<18e3;){V++;let R,D,Q=de%10;if(Q<5){if(R=(r()-.5)*23,D=4.6+r()*10.9,Math.abs(R)>11.5)continue}else Q<7?(R=(r()<.5?-1:1)*(5.6+r()*7.8),D=-8.2+r()*13.5):(R=(r()-.5)*28,D=-8.8-r()*9.2);if(Math.abs(R)<1.45&&D>=3.8&&D<=14.5||Math.abs(R)<5.75&&D>-8.9&&D<4.7||Math.hypot(R- -3.2,D-8.9)<2||Math.hypot(R- -.3,D- -14.2)<2.25)continue;let ye=oa(R,D)-.02,We=.85+r()*.45;Pe.position.set(R,ye,D),Pe.rotation.set((r()-.5)*.14,r()*Math.PI*2,(r()-.5)*.14),Pe.scale.set(We,We*(.88+r()*.28),We),Pe.updateMatrix(),ge.setMatrixAt(de,Pe.matrix),ue.setMatrixAt(de,Pe.matrix),Ze.setMatrixAt(de,Pe.matrix);let ot=Math.floor(r()*5);O[de]=ot,ue.setColorAt(de,new _e(n.tulips[ot])),de++}ge.count=de,ue.count=de,Ze.count=de,ge.instanceMatrix.needsUpdate=!0,ue.instanceMatrix.needsUpdate=!0,Ze.instanceMatrix.needsUpdate=!0,ue.instanceColor.needsUpdate=!0,s.add(ge,ue,Ze);let xe=[];for(let R=0;R<3;R++){let D=R===1?.34:.25+R*.03,Q=new mn(.044,D,1,2),ye=Q.attributes.position;for(let We=0;We<ye.count;We++){let ot=ye.getY(We)+D*.5,Rt=ot/D;ye.setX(We,ye.getX(We)*(1-Rt*.88)),ye.setY(We,ot),ye.setZ(We,Rt*Rt*.055)}Q.rotateZ((R-1)*.22),Q.rotateY(R/3*Math.PI*2+.35),Q.computeVertexNormals(),xe.push(xs(Q))}let Ie=Kr(xe,!1);Ie.computeVertexNormals();let Te=new rt({color:new _e(n.stemColor),roughness:.8,metalness:0,side:Wt});Uu(Te,i);let it=900,ve=new Xn(Ie,Te,it);ve.frustumCulled=!1,ve.receiveShadow=!0;let Je=0,Ue=0;for(;Je<it&&Ue<18e3;){Ue++;let R,D,Q=Je%10;if(Q<5?(R=(r()-.5)*24,D=4.4+r()*12.2):Q<7?(R=(r()<.5?-1:1)*(5.4+r()*8.6),D=-8.6+r()*14):(R=(r()-.5)*28,D=-8.8-r()*9.8),Math.abs(R)<1.25&&D>=4&&D<=14.5||Math.abs(R)<5.55&&D>-8.6&&D<4.55||Math.hypot(R- -3.2,D-8.9)<1.92||Math.hypot(R- -.3,D- -14.2)<2.25)continue;let ye=oa(R,D)-.015,We=.72+r()*.88;Pe.position.set(R,ye,D),Pe.rotation.set(0,r()*Math.PI*2,0),Pe.scale.set(We,We*(.85+r()*.45),We),Pe.updateMatrix(),ve.setMatrixAt(Je,Pe.matrix),Je++}ve.count=Je,ve.instanceMatrix.needsUpdate=!0,s.add(ve);let j=new ht;j.position.copy(j1);let me=new rt({color:"#F3E1DA",roughness:.9,metalness:.02});l(me,"velvet",2.4,2.4,!0);let ze=new K(new bt(1.55,1.62,.036,32),me);ze.position.y=.018,ze.receiveShadow=!0,j.add(ze);let we=new rt({color:"#DFB66E",roughness:.42,metalness:.62}),Oe=new K(new Cn(1.56,.015,8,48),we);Oe.rotation.x=Math.PI/2,Oe.position.y=.032,j.add(Oe);let $e=new en(.32,18,12);$e.scale(1.18,.34,1.04);let Et=new rt({color:"#E8B2BD",roughness:.88}),Jt=new rt({color:"#F4E4CC",roughness:.88}),Zt=new K($e,Et);Zt.position.set(-.68,.11,.55),Zt.rotation.y=.25,Zt.receiveShadow=!0;let Ot=new K($e,Jt);Ot.position.set(.68,.11,.6),Ot.rotation.y=-.32,Ot.receiveShadow=!0,j.add(Zt,Ot);let xn=new ht;xn.position.set(1.15,.032,-.55);let oe=new rt({color:"#C89B54",metalness:.78,roughness:.28}),Ge=new K(new bt(.11,.13,.05,8),oe);Ge.position.y=.025;let ut=new K(new bt(.085,.09,.24,8),new rt({color:"#FFF2CE",emissive:"#FFBE68",emissiveIntensity:1.55,roughness:.25}));ut.position.y=.17;let ft=new K(new yi(.13,.1,8),oe);ft.position.y=.34,xn.add(Ge,ut,ft),j.add(xn);let Ht=new rt({color:"#5A3E2B",roughness:.9}),kt=new Ds([new A(-1.45,0,-2.62),new A(-1.3,.95,-2.6),new A(-.58,1.5,-2.58),new A(.05,1.38,-2.6),new A(.28,.85,-2.62)]),Mn=new K(new ar(kt,20,.042,8,!1),Ht),ti=new K(new bt(.036,.048,1,7),Ht);ti.position.set(-1.45,.5,-2.62);let Mi=new K(new bt(.032,.044,.92,7),Ht);Mi.position.set(.28,.46,-2.62);let ns=new K(new bt(.018,.024,.56,6),Ht);ns.rotation.z=Math.PI/2,ns.position.set(-.58,1.5,-2.6),j.add(Mn,ti,Mi,ns);let Es=[];for(let R=0;R<8;R++){let D=R<3?0:1,Q=R/(D===0?3:5)*Math.PI*2+D*.55,We=Bl(D===0?.068:.088,D===0?.072:.092,.02,.012,D===0?.36:.78);We.rotateY(Q),We.translate(Math.sin(Q)*(D===0?.012:.024),D===0?.016:.008,Math.cos(Q)*(D===0?.012:.024)),Es.push(xs(We))}let pt=Kr(Es,!1);pt.computeVertexNormals();let Lt=new bt(.008,.011,.44,5);Lt.translate(0,.22,0);let b=new mn(.11,.14);b.rotateX(-.95);let X=new rt({color:"#3F6349",roughness:.72,side:Wt}),q=new rt({color:"#FFFFFF",map:f.map,alphaTest:.2,roughness:.44,side:Wt}),Y=["#F2A8B8","#FCEFE3","#DC7488","#F6C8C4"],ee=36,qe=new Xn(Lt,X,ee),ct=new Xn(pt,q,ee),je=new Xn(b,X,ee*2);for(let R=0;R<ee;R++){let D,Q,ye,We;if(R<10){let ot=.08+R/10*.84,Rt=kt.getPoint(ot);D=Rt.x+(r()-.5)*.16,Q=Rt.y+(r()-.5)*.1,ye=Rt.z+(r()-.5)*.16,We=.92+r()*.36,Pe.position.set(D,Q,ye),Pe.rotation.set(.3+(r()-.5)*.5,r()*Math.PI*2,(r()-.5)*.4),Pe.scale.setScalar(We),Pe.updateMatrix(),ct.setMatrixAt(R,Pe.matrix),qe.setMatrixAt(R,new At().makeScale(0,0,0))}else{let ot=(R-10)/(ee-10)*Math.PI*2+(r()-.5)*.2,Rt=1.78+r()*2.15;D=Math.cos(ot)*Rt,ye=Math.sin(ot)*Rt,Q=0,We=1.05+r()*.48,Pe.position.set(D,Q,ye),Pe.rotation.set((r()-.5)*.15,r()*Math.PI*2,(r()-.5)*.15),Pe.scale.set(We,We,We),Pe.updateMatrix(),qe.setMatrixAt(R,Pe.matrix),Pe.position.set(D,Q+.44*We,ye),Pe.updateMatrix(),ct.setMatrixAt(R,Pe.matrix)}ct.setColorAt(R,new _e(Y[R%Y.length]));for(let ot=0;ot<2;ot++)Pe.position.set(D+(ot===0?.06:-.06),Q+(R<10?0:.22*We),ye+(r()-.5)*.08),Pe.rotation.set(.2,r()*Math.PI*2,ot===0?.45:-.45),Pe.scale.setScalar(We*.9),Pe.updateMatrix(),je.setMatrixAt(R*2+ot,Pe.matrix)}qe.instanceMatrix.needsUpdate=!0,ct.instanceMatrix.needsUpdate=!0,ct.instanceColor.needsUpdate=!0,je.instanceMatrix.needsUpdate=!0,j.add(qe,ct,je);let st=65,vt=new Xn(I,Ae,st),Tt=new Xn(S,Re,st),Xt=new Xn(J,ke,st);for(let R=0;R<st;R++){let D=R/st*Math.PI*2+(r()-.5)*.14,Q=1.88+r()*2.85,ye=Math.cos(D)*Q,We=Math.sin(D)*Q,ot=.95+r()*.46;Pe.position.set(ye,-.02,We),Pe.rotation.set((r()-.5)*.14,r()*Math.PI*2,(r()-.5)*.14),Pe.scale.set(ot,ot*(.9+r()*.28),ot),Pe.updateMatrix(),vt.setMatrixAt(R,Pe.matrix),Tt.setMatrixAt(R,Pe.matrix),Xt.setMatrixAt(R,Pe.matrix),Tt.setColorAt(R,new _e(n.tulips[R%n.tulips.length]))}vt.instanceMatrix.needsUpdate=!0,Tt.instanceMatrix.needsUpdate=!0,Xt.instanceMatrix.needsUpdate=!0,Tt.instanceColor.needsUpdate=!0,j.add(vt,Tt,Xt),s.add(j);let gt=new bt(.11,.24,3.2,7);gt.translate(0,1.6,0);let zt=[];for(let R=0;R<5;R++){let D=1.65-R*.25,Q=2.6+R*.92;for(let ye=0;ye<3;ye++){let We=new mn(D*1.9,D*1.75);We.rotateY(ye/3*Math.PI+R*.42),We.rotateX((ye-1)*.22),We.translate((r()-.5)*.28,Q,(r()-.5)*.28),zt.push(xs(We))}}let Sn=Kr(zt,!1);Sn.computeVertexNormals();let gn=new rt({color:"#241C18",roughness:.95}),hn=new rt({map:p,color:new _e(n.stemColor).multiplyScalar(.95),emissive:new _e("#14221C"),emissiveIntensity:.35,alphaTest:.35,roughness:.88,side:Wt}),Un=26,dt=new Xn(gt,gn,Un),Bn=new Xn(Sn,hn,Un),Ut=0;[[-6.8,-14.8,1.05],[6.8,-14.8,1.12],[-9.2,-17.5,1.24],[9.2,-17.5,1.18],[-8.8,-19.8,1.05],[8.8,-19.8,1.05]].forEach(([R,D,Q])=>{let ye=oa(R,D)-.08;Pe.position.set(R,ye,D),Pe.rotation.set(0,r()*Math.PI*2,0),Pe.scale.set(Q,Q*1.08,Q),Pe.updateMatrix(),dt.setMatrixAt(Ut,Pe.matrix),Bn.setMatrixAt(Ut,Pe.matrix),Ut++});let is=0;for(;Ut<Un&&is<600;){is++;let R=Ut/Un*Math.PI*2+(r()-.5)*.26,D=14.5+r()*9.5,Q=Math.cos(R)*D,ye=Math.sin(R)*D;if(Math.abs(Q)<11.5&&ye>-10.5&&ye<16||Math.abs(Q)<6.5&&ye>12||Math.hypot(Q- -.3,ye- -14.2)<6.4||Math.abs(Q)<5.5&&ye<-10&&ye>-26)continue;let We=oa(Q,ye)-.08,ot=.85+r()*.58;Pe.position.set(Q,We,ye),Pe.rotation.set(0,r()*Math.PI*2,0),Pe.scale.set(ot,ot*(.9+r()*.35),ot),Pe.updateMatrix(),dt.setMatrixAt(Ut,Pe.matrix),Bn.setMatrixAt(Ut,Pe.matrix),Ut++}dt.count=Ut,Bn.count=Ut,dt.instanceMatrix.needsUpdate=!0,Bn.instanceMatrix.needsUpdate=!0,s.add(dt,Bn);function ni(R,D){let Q=new ht;for(let ye=0;ye<R;ye++){let We=new ht,ot=new K(I,Ae),Rt=new rt({color:new _e(D[ye%D.length]),map:f.map,bumpMap:f.bumpMap,bumpScale:.012,alphaTest:.22,roughness:.4,side:Wt}),St=new K(S,Rt),dn=new K(J,ke);We.add(ot,St,dn);let sn=ye/Math.max(1,R)*Math.PI*2,Vn=R>1?.038:0;We.position.set(Math.cos(sn)*Vn,0,Math.sin(sn)*Vn),We.rotation.set(Math.sin(sn)*.16,sn,-Math.cos(sn)*.18),We.scale.setScalar(.88+ye%3*.08),Q.add(We)}return Q}let On=new ht,ss=new Pt(9.6,.24,12.8),Vi=new on({color:new _e(n.floorTint),roughness:.36,clearcoat:.22,clearcoatRoughness:.42});l(Vi,"walnut",3.5,4.5,!0);let $t=new K(ss,Vi);$t.position.set(0,.12,-2),$t.receiveShadow=!0,On.add($t);let nn=new rt({color:new _e(n.pavilionTrim),metalness:.78,roughness:.28}),li=new on({color:new _e(n.pavilionGlass),transparent:!0,opacity:.16,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.06,side:Wt,depthWrite:!1});[[-4.5,4],[4.5,4],[-4.5,1.3],[4.5,1.3],[-4.5,-1.3],[4.5,-1.3],[-4.5,-4],[4.5,-4],[-1.7,4],[1.7,4],[-1.7,-4],[1.7,-4]].forEach(([R,D])=>{let Q=Math.abs(R)<2,ye=4,We=new K(new bt(Q?.14:.16,Q?.17:.2,ye,14),De);We.position.set(R,.24+ye/2,D),We.castShadow=!0,We.receiveShadow=!0;let ot=new K(new Pt(.46,.22,.46),nn);ot.position.set(R,.35,D);let Rt=new K(new Pt(.48,.18,.48),nn);Rt.position.set(R,.24+ye,D),On.add(We,ot,Rt)});let Hn=new Pt(.24,.26,8.2);[-4.5,4.5].forEach(R=>{let D=new K(Hn,De);D.position.set(R,4.28,0),On.add(D)});let Fi=new Pt(9.2,.26,.26);[4,-4].forEach(R=>{let D=new K(Fi,De);D.position.set(0,4.28,R),On.add(D)});let ha=5;for(let R=0;R<ha;R++){let D=-4+R/(ha-1)*8,Q=new K(new Cn(4.5,.085,8,28,Math.PI),De);Q.position.set(0,4.28,D),Q.scale.set(1,.36,1),On.add(Q)}let Yp=new K(new Pt(.16,.16,8.2),nn);Yp.position.set(0,4.28+4.5*.36,0),On.add(Yp);let dx=new mn(7.9,3.8);[-4.5,4.5].forEach(R=>{let D=new K(dx,li);D.rotation.y=Math.PI/2,D.position.set(R,2.22,0),On.add(D)});let Zp=new bt(4.46,4.46,8,24,1,!0,-Math.PI/2,Math.PI);Zp.rotateX(-Math.PI/2);let qu=new K(Zp,li);qu.scale.set(1,.358,1),qu.position.set(0,4.28,0),On.add(qu);let fx=[];[-1.62,1.62].forEach((R,D)=>{let Q=new ht;Q.position.set(R,.24,4);let ye=D===0?1:-1,We=new K(new mn(1.32,3.4),li);We.position.set(ye*.76,1.88,.045);let ot=new K(new Pt(1.36,.06,.1),nn);ot.position.set(ye*.76,1.15,0);let Rt=new K(new en(.055,10,8),nn);Rt.position.set(ye*1.38,1.18,.08),Q.add(We,ot,Rt);let St=new K(new Pt(.1,3.7,.08),De);St.position.set(ye*.05,1.85,0);let dn=new K(new Pt(.1,3.7,.08),De);dn.position.set(ye*1.47,1.85,0);let sn=new K(new Pt(1.52,.12,.08),De);sn.position.set(ye*.76,3.64,0);let Vn=new K(new Pt(1.52,.24,.08),De);Vn.position.set(ye*.76,.12,0),Q.add(St,dn,sn,Vn),Q.rotation.y=ye===1?-1.12:1.12,On.add(Q),fx.push(Q)});let kl=new on({color:new _e(n.curtainColor),roughness:.85,sheen:.9,sheenRoughness:.55,sheenColor:new _e(n.cakeFoil),side:Wt});l(kl,"velvet",1.5,3.2,!0);let Yu=new mn(.95,3.9,10,14),zl=Yu.attributes.position;for(let R=0;R<zl.count;R++){let D=zl.getX(R),Q=zl.getY(R);zl.setZ(R,Math.sin(D*14)*.08*(1-Q*.12))}Yu.computeVertexNormals();let Kp=[];[[-2.25,3.84],[2.25,3.84],[-2.25,-3.84],[2.25,-3.84]].forEach(([R,D])=>{let Q=new K(Yu,kl);Q.position.set(R,2.22,D),Q.castShadow=!0,On.add(Q),Kp.push(Q)});let Jp=[],Gl=new rt({color:"#FFF6DE",emissive:new _e(n.lanternColor),emissiveIntensity:1.9,roughness:.18});[[-3.3,2.5],[3.3,2.5],[-3.3,-2.5],[3.3,-2.5]].forEach(([R,D],Q)=>{let ye=new ht;ye.position.set(R,4.25,D);let We=new K(new bt(.015,.015,.95,6),nn);We.position.y=-.475;let ot=new K(new bt(.16,.12,.34,8),Gl);ot.position.y=-1.08;let Rt=new K(new yi(.22,.14,8),nn);Rt.position.y=-.88;let St=new K(new bt(.14,.06,.08,8),nn);St.position.y=-1.28,ye.add(We,ot,Rt,St),ye.userData.phase=Q*1.6,On.add(ye),Jp.push(ye)}),[-2.25,2.25].forEach(R=>{let D=new K(new Pt(.42,.44,.42),_t);D.position.set(R,.46,4.35),D.castShadow=!0,D.receiveShadow=!0;let Q=new K(new Pt(.46,.05,.46),nn);Q.position.set(R,.665,4.35),On.add(D,Q)});let $p=new K(new Pt(9.4,.12,.28),_t);$p.position.set(0,1.05,-8.12),On.add($p);for(let R=-4.2;R<=4.2;R+=.7){let D=new K(new bt(.055,.075,.78,8),_t);D.position.set(R,.63,-8.12),On.add(D)}[-4.45,4.45].forEach(R=>{let D=new K(new Pt(.38,1.15,.38),_t);D.position.set(R,.81,-8.12);let Q=new K(new en(.16,16,12),Gl);Q.position.set(R,1.54,-8.12);let ye=new K(new yi(.19,.12,8),nn);ye.position.set(R,1.72,-8.12),On.add(D,Q,ye)}),s.add(On);let eo=new ht;eo.position.set(0,.24,0);let ua=new on({color:new _e(n.tableTint),roughness:.26,clearcoat:.42,clearcoatRoughness:.28});l(ua,"walnut",1.5,.9,!0);let Vl=new K(new Pt(2.74,.07,1.52),ua);Vl.position.y=.745,Vl.castShadow=!0,Vl.receiveShadow=!0,eo.add(Vl);let jp=new K(new Pt(2.42,.1,1.24),ua);jp.position.y=.66,eo.add(jp),[[-1.12,-.56],[1.12,-.56],[-1.12,.56],[1.12,.56]].forEach(([R,D])=>{let Q=new K(new bt(.065,.048,.72,12),ua);Q.position.set(R,.36,D),Q.castShadow=!0;let ye=new K(new bt(.056,.062,.06,12),nn);ye.position.set(R,.03,D),eo.add(Q,ye)});let Zu=new on({color:new _e(n.runnerColor),roughness:.88,sheen:.65});l(Zu,"velvet",1.2,1.2,!1);let Ku=new K(new Pt(2.46,.008,.72),Zu);Ku.position.y=.784,Ku.receiveShadow=!0,eo.add(Ku),s.add(eo);let Wl=1.028,Ui=new ht;Ui.position.set(0,Wl,-.04);let px=[new le(.001,0),new le(.16,0),new le(.14,.025),new le(.06,.06),new le(.055,.11),new le(.39,.135),new le(.42,.148),new le(.39,.155),new le(.001,.14)],Qp=new on({color:"#F5F0E6",roughness:.16,clearcoat:.85}),Ju=new K(new Ns(px,36),Qp);Ju.castShadow=!0,Ju.receiveShadow=!0,Ui.add(Ju);let $u=new K(new Cn(.405,.008,10,48),nn);$u.rotation.x=Math.PI/2,$u.position.y=.149,Ui.add($u);let Xl=new on({color:new _e(n.cakeTier1),bumpMap:c,bumpScale:.012,roughness:.56,sheen:.25}),qs=new on({color:new _e(n.cakeTier2),bumpMap:c,bumpScale:.011,roughness:.52,sheen:.28}),to=new on({color:new _e(n.cakeAccent),roughness:.28,clearcoat:.55}),mx=new rt({map:_,roughness:.78,side:Wt}),no=new rt({color:new _e(n.cakeFoil),metalness:.85,roughness:.24}),ql=new en(.022,10,8);function Ys(R,D,Q,ye,We){let ot=new K(new mn(D,Q),mx);ot.position.set(D*.5*Math.sin(We),ye,D*.5*Math.cos(We)),ot.rotation.y=We-Math.PI/2,R.add(ot)}let Wi=new ht,Yl=new K(new bt(.34,.345,.24,40),Xl);Yl.position.y=.265,Yl.castShadow=!0,Yl.receiveShadow=!0;let Zl=new K(new bt(.23,.235,.2,36),qs);Zl.position.y=.485,Zl.castShadow=!0,Zl.receiveShadow=!0,Wi.add(Yl,Zl);for(let R=0;R<22;R++){let D=R/22*Math.PI*2,Q=new K(ql,R%4===0?no:qs);Q.position.set(Math.sin(D)*.335,.382,Math.cos(D)*.335),Wi.add(Q)}for(let R=0;R<16;R++){let D=R/16*Math.PI*2,Q=new K(ql,R%3===0?to:qs);Q.scale.setScalar(.82),Q.position.set(Math.sin(D)*.228,.582,Math.cos(D)*.228),Wi.add(Q)}for(let R=0;R<8;R++){let D=R/8*Math.PI*2+.2,Q=new K(new en(.026,12,10),to);Q.position.set(Math.sin(D)*.285,.402,Math.cos(D)*.285),Wi.add(Q)}Ui.add(Wi);let qn=.35,ci=new ht;ci.visible=!1;let Kl=new K(new bt(.34,.345,.24,36,1,!1,qn,Math.PI*2-qn*2),Xl);Kl.position.y=.265,Kl.castShadow=!0,Kl.receiveShadow=!0;let Jl=new K(new bt(.23,.235,.2,32,1,!1,qn,Math.PI*2-qn*2),qs);Jl.position.y=.485,Jl.castShadow=!0,Jl.receiveShadow=!0,ci.add(Kl,Jl),Ys(ci,.342,.238,.265,qn),Ys(ci,.342,.238,.265,-qn),Ys(ci,.232,.198,.485,qn),Ys(ci,.232,.198,.485,-qn);for(let R=0;R<22;R++){let D=R/22*Math.PI*2,Q=Math.atan2(Math.sin(D),Math.cos(D));if(Math.abs(Q)<qn+.08)continue;let ye=new K(ql,R%4===0?no:qs);ye.position.set(Math.sin(D)*.335,.382,Math.cos(D)*.335),ci.add(ye)}for(let R=0;R<16;R++){let D=R/16*Math.PI*2,Q=Math.atan2(Math.sin(D),Math.cos(D));if(Math.abs(Q)<qn+.12)continue;let ye=new K(ql,R%3===0?to:qs);ye.scale.setScalar(.82),ye.position.set(Math.sin(D)*.228,.582,Math.cos(D)*.228),ci.add(ye)}for(let R=0;R<8;R++){let D=R/8*Math.PI*2+.2,Q=Math.atan2(Math.sin(D),Math.cos(D));if(Math.abs(Q)<qn+.12)continue;let ye=new K(new en(.026,12,10),to);ye.position.set(Math.sin(D)*.285,.402,Math.cos(D)*.285),ci.add(ye)}Ui.add(ci);let un=new ht;un.visible=!1;let ju=new K(new bt(.334,.339,.236,12,1,!1,-qn+.01,(qn-.01)*2),Xl);ju.position.y=.265,ju.castShadow=!0;let Qu=new K(new bt(.224,.229,.196,10,1,!1,-qn+.01,(qn-.01)*2),qs);Qu.position.y=.485,Qu.castShadow=!0,un.add(ju,Qu),Ys(un,.335,.235,.265,qn-.01),Ys(un,.335,.235,.265,-(qn-.01)),Ys(un,.225,.195,.485,qn-.01),Ys(un,.225,.195,.485,-(qn-.01));let em=new K(new en(.026,12,10),to);em.position.set(0,.402,.28),un.add(em),Ui.add(un);let ed=new ht;ed.position.set(0,.004,.62);let gx=new bt(.198,.148,.022,28),$l=new K(gx,Qp);$l.position.y=.011,$l.receiveShadow=!0,$l.castShadow=!0;let td=new K(new Cn(.196,.0045,8,32),no);td.rotation.x=Math.PI/2,td.position.y=.021,ed.add($l,td),Ui.add(ed);let Ei=new ht;Ei.visible=!1;let _x=new rt({color:"#F0ECE6",metalness:.92,roughness:.16}),xx=new rt({color:"#DDA29E",metalness:.62,roughness:.28}),tm=new K(new Pt(.008,.042,.24),_x);tm.position.set(0,0,-.02);let nd=new K(new bt(.013,.016,.14,12),xx);nd.rotation.x=Math.PI/2,nd.position.set(0,.006,.17);let nm=new K(new en(.017,10,8),no);nm.position.set(0,.006,.24),Ei.add(tm,nd,nm),Ui.add(Ei);let im=[],yx=[],id=[],Mx=new rt({color:"#FAF3E6",roughness:.44});[-.12,-.06,0,.06,.12].forEach((R,D)=>{let Q=Math.abs(R)*-.22-.04,ye=D===2?.2:.18,We=new K(new bt(.014,.015,ye,12),Mx);We.position.set(R,.585+ye/2,Q),We.castShadow=!0;let ot=new K(new Cn(.015,.003,6,16),no);ot.rotation.x=Math.PI/2,ot.position.set(R,.585+ye*.55,Q);let Rt=new K(new bt(.002,.002,.02,6),new Qt({color:"#1F1B1A"}));Rt.position.set(R,.585+ye+.01,Q);let St=Fu();St.uniforms.uSeed.value=D*1.37;let dn=new K(new mn(.048,.088),St);dn.position.set(R,.585+ye+.048,Q);let sn=dn.clone();sn.rotation.y=Math.PI/2;let Vn=new bn({map:x,color:"#D8DEE8",transparent:!0,opacity:0,depthWrite:!1}),hi=new Nn(Vn);hi.position.set(R,.585+ye+.04,Q),hi.scale.set(.06,.06,1),Ui.add(We,ot,Rt,dn,sn,hi),im.push(St),yx.push(dn,sn),id.push({sprite:hi,baseY:.585+ye+.04,baseX:R,baseZ:Q,age:99})});let rs=new si(n.candleColor,n.candleIntensity,13,1.5);rs.position.set(0,.96,.04),rs.castShadow=!0,rs.shadow.mapSize.set(512,512),rs.shadow.camera.near=.12,rs.shadow.camera.far=4.6,rs.shadow.normalBias=.02,rs.shadow.bias=-.002,Ui.add(rs);let jl=new K(new bt(.42,.42,.92,16),new Qt({visible:!1}));jl.position.y=.46,jl.userData={interact:"cake"},Ui.add(jl),o.push(jl),s.add(Ui);let Mr=new ht;Mr.position.set(-.68,Wl+.015,.34),Mr.rotation.y=.28;let Ql=new on({color:new _e(n.envelopeColor),roughness:.85,sheen:.95,sheenRoughness:.5});l(Ql,"velvet",1.2,1.2,!0);let sd=new K(new Pt(.38,.026,.25),Ql);sd.castShadow=!0,sd.receiveShadow=!0,Mr.add(sd);let ec=new K(new Pt(.46,.14,.36),new Qt({visible:!1}));ec.position.y=.04,ec.userData={interact:"envelope"},Mr.add(ec),o.push(ec);let Ex=new rt({color:"#FBF6EE",emissive:"#EEDCC0",emissiveIntensity:.12,roughness:.78}),da=new K(new Pt(.33,.008,.21),Ex);da.position.set(0,.016,0),Mr.add(da);let tc=new ht;tc.position.set(0,.016,-.125);let fa=new ko;fa.moveTo(-.19,0),fa.lineTo(.19,0),fa.lineTo(0,-.145),fa.closePath();let sm=new sl(fa,{depth:.006,bevelEnabled:!1});sm.rotateX(-Math.PI/2);let vx=new K(sm,Ql),rm=new rt({color:new _e(n.waxSeal),metalness:.75,roughness:.28}),om=new K(new bt(.036,.04,.014,18),rm);om.position.set(0,.009,.135),tc.add(vx,om),Mr.add(tc),s.add(Mr);let nc=new ht;nc.position.set(.66,Wl,.32);let Tx=[new le(.001,0),new le(.12,0),new le(.14,.03),new le(.14,.23),new le(.095,.29),new le(.095,.34),new le(.11,.355),new le(.09,.355)],Sx=new on({color:"#E6E2DC",transparent:!0,opacity:.22,roughness:.14,metalness:.06,clearcoat:.65,clearcoatRoughness:.05,side:Wt,depthWrite:!1}),wx=new K(new Ns(Tx,24),Sx),bx=new rt({color:"#9E734E",roughness:.92}),ic=new K(new bt(.088,.078,.068,16),bx);ic.position.y=.365;let sc=new si(n.fireflyColor,.14,1.8,2);sc.position.y=.26;let am=[],Rx=new en(.0085,6,6),rd=new rt({color:new _e(n.fireflyColor),emissive:new _e(n.fireflyColor),emissiveIntensity:2.2,roughness:.2});for(let R=0;R<18;R++){let D=new K(Rx,rd);D.userData={angle:r()*Math.PI*2,rad:.03+r()*.075,baseY:.05+r()*.2,speed:1.4+r()*1.8,burstPhase:r()},nc.add(D),am.push(D)}let rc=new K(new bt(.145,.145,.44,12),new Qt({visible:!1}));rc.position.y=.21,rc.userData={interact:"jar"},nc.add(wx,ic,sc,rc),o.push(rc),s.add(nc);let Zs=new ht;Zs.position.set(1.02,Wl,-.24),Zs.rotation.y=-.34;let oc=new on({color:new _e(n.giftColor),roughness:.82,sheen:.88});l(oc,"velvet",1.2,1.2,!1);let io=new on({color:new _e(n.giftRibbon),roughness:.26,clearcoat:.55,sheen:.4}),ac=new K(new Pt(.32,.24,.32),oc);ac.position.y=.12,ac.castShadow=!0,ac.receiveShadow=!0;let lm=new K(new Pt(.326,.244,.048),io);lm.position.y=.12;let cm=new K(new Pt(.048,.244,.326),io);cm.position.y=.12,Zs.add(ac,lm,cm);let lc=new ht;lc.position.set(0,.24,-.16);let od=new K(new Pt(.345,.055,.345),oc);od.position.set(0,.028,.16),od.castShadow=!0;let hm=new K(new Pt(.35,.056,.05),io);hm.position.set(0,.031,.16);let um=new K(new Pt(.05,.056,.35),io);um.position.set(0,.031,.16);let Ax=new rt({map:v,roughness:.62,metalness:.08,emissiveIntensity:0,side:Wt}),ad=new K(new mn(.24,.09),Ax);ad.position.set(0,-.008,.255),ad.rotation.x=Math.PI/2;let cc=new K(new Cn(.055,.016,8,18),io);cc.position.set(-.052,.088,.16),cc.rotation.set(.3,.2,.55);let ld=cc.clone();ld.position.x=.052,ld.rotation.z=-.55,lc.add(od,hm,um,ad,cc,ld),Zs.add(lc);let dm=new K(new Pt(.295,.018,.295),new rt({color:"#F6E8DE",roughness:.88}));dm.position.y=.232,Zs.add(dm);let Xi=new ht;Xi.position.set(0,.08,0),Xi.scale.setScalar(.001),Xi.visible=!0;let Cx=new rt({color:new _e("#FAF3E6"),roughness:.22,metalness:.12}),Ks=new rt({color:new _e(n.cakeFoil),metalness:.88,roughness:.2,emissive:new _e(n.cakeFoil),emissiveIntensity:.22}),cd=new K(new bt(.112,.128,.082,32),Cx);cd.position.y=.041,cd.castShadow=!0;let hd=new K(new Cn(.126,.008,8,32),Ks);hd.rotation.x=Math.PI/2,hd.position.y=.008;let ud=new K(new Cn(.12,.0045,6,32),Ks);ud.rotation.x=Math.PI/2,ud.position.y=.042;let dd=new K(new Cn(.112,.007,8,32),Ks);dd.rotation.x=Math.PI/2,dd.position.y=.082;let hc=new ht;hc.position.set(.128,.042,0);let fd=new K(new bt(.006,.006,.046,8),Ks);fd.rotation.z=Math.PI/2,fd.position.x=.023;let pd=new K(new Cn(.015,.004,6,16),Ks);pd.position.set(.048,.012,0);let fm=pd.clone();fm.position.y=-.012,hc.add(fd,pd,fm);let so=new ht;so.position.y=.086;let md=new rt({color:new _e("#E0849A"),emissive:new _e("#C9647E"),emissiveIntensity:.28,map:f.map,alphaTest:.22,roughness:.36,side:Wt}),Px=new K(I,Ae),Ix=new K(S,md),Lx=new K(J,ke),uc=new ht;uc.add(Px,Ix,Lx),uc.scale.setScalar(.21),uc.position.set(0,0,0),so.add(uc);let gd=new K(new Cn(.056,.0068,8,28,Math.PI*1.18),Ks);gd.position.set(.008,.118,-.012),gd.rotation.z=-2.02,so.add(gd);let Dx=new en(.0052,6,6),Nx=new Qt({color:"#FFF0C2"}),pm=[];for(let R=0;R<12;R++){let D=new K(Dx,Nx);so.add(D),pm.push({mesh:D,ang:R/12*Math.PI*2,rad:.052+R%3*.015,y:.04+R%5*.028})}let _d=[];for(let R=0;R<6;R++){let D=new bn({map:m,color:R%2===0?"#FFE9B5":"#F8C4D4",transparent:!0,opacity:0,depthWrite:!1,blending:tn}),Q=new Nn(D);Q.scale.set(.048,.048,1),Xi.add(Q),_d.push({sprite:Q,mat:D,phase:R/6,ang:R/6*Math.PI*2})}let Fx=new on({color:"#FFF9F0",transparent:!0,opacity:.24,roughness:.06,metalness:.04,clearcoat:.8,clearcoatRoughness:.05,depthWrite:!1}),xd=new K(new en(.106,24,16,0,Math.PI*2,0,Math.PI*.56),Fx);xd.position.y=.08,xd.scale.set(1,1.62,1);let dc=new si(n.cakeFoil,0,1.8,2);dc.position.set(0,.44,0),Xi.add(cd,hd,ud,dd,hc,so,xd),Zs.add(Xi,dc);let fc=new K(new Pt(.64,.56,.64),new Qt({visible:!1}));fc.position.y=.2,fc.userData={interact:"gift"},Zs.add(fc),o.push(fc),s.add(Zs);let Ux=[],Bx=[new le(.001,-.26),new le(.025,-.23),new le(.1,-.15),new le(.21,-.02),new le(.24,.1),new le(.2,.21),new le(.1,.28),new le(.001,.3)],Ox=new Ns(Bx,24),pc=[];[[-2.45,-.95,2.28],[2.45,-.95,2.38],[-2.65,1.25,2.2],[2.65,1.25,2.32],[-2.2,-3.1,2.48],[3.85,-.45,2.44]].forEach(([R,D,Q],ye)=>{let We=new on({color:new _e(n.balloons[ye]),roughness:.2,metalness:.08,clearcoat:.78,clearcoatRoughness:.16,sheen:.45}),ot=new K(Ox,We);ot.castShadow=!1,ot.userData={interact:"balloon",idx:ye};let Rt=new K(new bt(.06,.08,.07,12),nn);Rt.position.set(R,.275,D);let St=new Is(new qt().setFromPoints([new A,new A,new A]),new or({color:"#EAE0D2",transparent:!0,opacity:.65}));s.add(Rt,St,ot),o.push(ot),pc.push({mesh:ot,mat:We,line:St,anchor:new A(R,.31,D),restY:Q,pos:new A(R,Q,D),vel:new A,phase:ye*1.13})});let mc=[],pa=new mn(.19,.2,3,2);pa.translate(.095,0,0);let yd=pa.attributes.position;for(let R=0;R<yd.count;R++)yd.setZ(R,Math.sin(yd.getX(R)*13)*.018);pa.computeVertexNormals();let Md=["#F9DCE2","#F7E0B8","#E9D6F4","#FFF2E6"].map(R=>new rt({map:d,color:new _e(R),emissive:new _e(R),emissiveIntensity:.44,transparent:!0,alphaTest:.04,side:Wt,roughness:.36})),Bw=Md[0],Hx=new bt(.0014,8e-4,.056,4),kx=new en(.0032,6,6),mm=new Qt({color:"#F5DFC0"}),zx=new en(.24,6,6),Gx=new Qt({visible:!1}),Ed=[];for(let R=0;R<12;R++){let D=new bn({map:m,color:R%2===0?"#FFE8B0":"#F9C4D4",transparent:!0,opacity:0,depthWrite:!1,blending:tn}),Q=new Nn(D);Q.scale.set(.14,.14,1),s.add(Q),Ed.push({sprite:Q,mat:D,age:99,ox:0,oy:0,oz:0,ang:R/12*Math.PI*2})}for(let R=0;R<22;R++){let D=new ht,Q=Md[R%Md.length],ye=new K(new qa(.0075,.058,4,6),De);ye.rotation.x=Math.PI/2,[-1,1].forEach(hi=>{let ce=new K(Hx,mm);ce.position.set(hi*.012,.014,.046),ce.rotation.set(.95,0,-hi*.35);let Qe=new K(kx,mm);Qe.position.set(hi*.022,.03,.068),D.add(ce,Qe)});let We=new K(pa,Q),ot=new K(pa,Q);ot.scale.x=-1,We.rotation.x=Math.PI/2,ot.rotation.x=Math.PI/2;let Rt=new K(zx,Gx);Rt.userData={interact:"butterfly",idx:R},o.push(Rt),D.add(ye,We,ot,Rt);let St,dn,sn;R<5?(St=(r()-.5)*6.8,dn=.85+r()*1.65,sn=6.2+r()*4.8):R<10?(St=(r()-.5)*4.6,dn=1.5+r()*1.35,sn=-2.2+r()*4.8):R<16?(St=-2.2+r()*4.4,dn=.85+r()*1.45,sn=-13-r()*4.5):(St=(r()-.5)*7.8,dn=1.2+r()*2.1,sn=-5.2-r()*4.8),D.position.set(St,dn,sn);let Vn=.9+r()*.52;D.scale.setScalar(Vn),s.add(D),mc.push({group:D,wL:ot,wR:We,home:new A(St,dn,sn),phase:r()*Math.PI*2,speed:.5+r()*.5,flapHz:7+r()*3,radius:.85+r()*1.25,flutterTimer:0,finaleSlot:R})}let Vx=new bt(.2,.14,.42,10,1,!0),vd=new rt({color:new _e(n.lanternColor),emissive:new _e(n.lanternColor),emissiveIntensity:1.15,roughness:.7,transparent:!0,opacity:.94,side:Wt}),Wx=new rt({color:"#4A3122",roughness:.8}),gm=new bn({map:x,color:new _e(n.lanternColor),transparent:!0,opacity:.18,depthWrite:!1,blending:tn}),_m=new bn({map:x,color:new _e(n.lanternColor),transparent:!0,opacity:.26,depthWrite:!1,blending:tn}),Js=[];function xm(R,D,Q,ye=!1){let We=new ht,ot=new K(Vx,vd),Rt=new K(new Cn(.14,.012,6,12),Wx);Rt.rotation.x=Math.PI/2,Rt.position.y=-.2;let St=new Nn(ye?gm:_m);St.scale.set(ye?.72:.92,ye?.72:.92,1),We.add(ot,Rt,St),We.position.set(R,D,Q);let dn=ye?.75+r()*.55:.95+r()*.3;if(We.scale.setScalar(dn),s.add(We),Js.push({group:We,halo:St,isAmbient:ye,vx:(r()-.5)*.22,vy:ye?.25+r()*.28:.68+r()*.32,vz:ye?(r()-.5)*.14:-.28-r()*.2,phase:r()*Math.PI*2,baseY:D}),!ye&&Js.length>44){let sn=Js.findIndex(Vn=>!Vn.isAmbient);sn!==-1&&(s.remove(Js[sn].group),Js.splice(sn,1))}}for(let R=0;R<22;R++)xm((r()-.5)*32,1.5+r()*16,-12-r()*24,!0);let gc=220,_c=new Float32Array(gc*3),ym=new Float32Array(gc),Mm=new Float32Array(gc);for(let R=0;R<gc;R++)_c[R*3]=(r()-.5)*24,_c[R*3+1]=.4+r()*4.8,_c[R*3+2]=-12+r()*26,ym[R]=r(),Mm[R]=.65+r()*1.1;let xc=new qt;xc.setAttribute("position",new jt(_c,3)),xc.setAttribute("aPhase",new jt(ym,1)),xc.setAttribute("aScale",new jt(Mm,1));let ro=D_(n,x),Em=new pi(xc,ro);Em.frustumCulled=!1,s.add(Em);let Ve={presetId:t,candlesLit:!0,litFactor:1,dimTarget:0,dimFactor:0,cakeCut:!1,cutting:!1,cutStartMs:0,breathLean:0,envOpen:!1,envFactor:0,giftOpen:!1,giftFactor:0,mbBoost:0,jarBurst:0,bfFinale:!1,bfAttractPos:new A,bfAttractTimer:0,touchPos:new A(0,1.5,4),touchStrength:0},$s={color:new _e},ma=new A,vm=new A,Td=new A,Tm=new A,oo=new A(0,7.6,-18);function Ct(R,D,Q){$s.color.set(D),R.lerp($s.color,Q)}function Sm(R,D){Ct(T.uniforms.uZenith.value,R.skyZenith,D),Ct(T.uniforms.uMid.value,R.skyMid,D),Ct(T.uniforms.uHorizon.value,R.skyHorizon,D),Ct(T.uniforms.uMoonTint.value,R.moonCore,D),Ct(s.fog.color,R.fogColor,D),Ct(nt.uniforms.uColor.value,R.mistColor,D),Ct(ae.uniforms.uDeep.value,R.pondDeep,D),Ct(ae.uniforms.uReflect.value,R.pondReflect,D),Ct(ro.uniforms.uColor.value,R.fireflyColor,D),Ct(y.color,R.moonCore,D),Ct(y.emissive,R.moonCore,D),Ct(M.color,R.moonTint,D),Ct(C.color,R.hemiSky,D),Ct(C.groundColor,R.hemiGround,D),Ct(U.color,R.moonLightColor,D),Ct(rs.color,R.candleColor,D),$.userData.pathLight&&Ct($.userData.pathLight.color,R.candleColor,D),Ct(De.color,R.pavilionFrame,D),Ct(nn.color,R.pavilionTrim,D),Ct(li.color,R.pavilionGlass,D),Ct(Vi.color,R.floorTint,D),Ct(ua.color,R.tableTint,D),Ct(Zu.color,R.runnerColor,D),Ct(kl.color,R.curtainColor,D),Ct(kl.sheenColor,R.cakeFoil,D),Ct(Fe.color,R.pathStone,D),Ct(_t.color,R.pathStone,D),$s.color.set(R.fogColor).lerp(Ne.set(R.skyHorizon),.45),F.color.lerp($s.color,D),Ct(Ae.color,R.stemColor,D),Ct(Te.color,R.stemColor,D),$s.color.set(R.stemColor).multiplyScalar(.95),hn.color.lerp($s.color,D),Ct(Xl.color,R.cakeTier1,D),Ct(qs.color,R.cakeTier2,D),Ct(to.color,R.cakeAccent,D),Ct(no.color,R.cakeFoil,D),Ct(Ks.color,R.cakeFoil,D),Ct(Ks.emissive,R.cakeFoil,D),Ct(dc.color,R.cakeFoil,D),Ct(Ql.color,R.envelopeColor,D),Ct(rm.color,R.waxSeal,D),Ct(oc.color,R.giftColor,D),Ct(io.color,R.giftRibbon,D),Ct(Gl.emissive,R.lanternColor,D),Ct(vd.color,R.lanternColor,D),Ct(vd.emissive,R.lanternColor,D),Ct(gm.color,R.lanternColor,D),Ct(_m.color,R.lanternColor,D),Ct(xt.emissive,R.candleColor,D),te.forEach((Q,ye)=>{$s.color.set(Xe[ye]).lerp(Ne.set(R.cakeAccent),.28),Q.emissive.lerp($s.color,D)}),Ct(rd.color,R.fireflyColor,D),Ct(rd.emissive,R.fireflyColor,D),Ct(sc.color,R.fireflyColor,D)}function Xx(R,D=!1){let Q=Ai[R];if(!Q)return;Ve.presetId=R;for(let St=0;St<de;St++)ue.setColorAt(St,new _e(Q.tulips[O[St]]));ue.instanceColor.needsUpdate=!0;for(let St=0;St<st;St++)Tt.setColorAt(St,new _e(Q.tulips[St%Q.tulips.length]));Tt.instanceColor.needsUpdate=!0,md.color.set(Q.tulips[1]),md.emissive.set(Q.tulips[1]),Ux.forEach((St,dn)=>St.color.set(Q.tulips[dn])),pc.forEach((St,dn)=>St.mat.color.set(Q.balloons[dn]));let ye=new _e(Q.groundColor),We=new _e(Q.groundAlt),ot=new _e(Q.fogColor),Rt=G.attributes.color;for(let St=0;St<Rt.count;St++){let dn=H.getX(St),sn=H.getZ(St),Vn=et.clamp((Math.sin(dn*.45)*Math.cos(sn*.45)+1)*.5,0,1),hi=et.smoothstep(Math.hypot(dn,sn),20,52);Ne.copy(ye).lerp(We,Vn).lerp(ot,hi),Rt.setXYZ(St,Ne.r,Ne.g,Ne.b)}Rt.needsUpdate=!0,D&&Sm(Q,1)}function wm(R){R&&a.forEach(({mat:D,setKey:Q,rx:ye,ry:We,includeRoughness:ot})=>{let Rt=R[Q];if(!Rt)return;let St=__(Rt,ye,We);D.map=St.map,D.normalMap=St.normalMap,ot&&(D.roughnessMap=St.roughnessMap),D.needsUpdate=!0})}e&&wm(e);function qx(R,D){i.value=R,T.uniforms.uTime.value=R,nt.uniforms.uTime.value=R,ae.uniforms.uTime.value=R,ro.uniforms.uTime.value=R,ro.uniforms.uTouchPos.value.copy(Ve.touchPos),ro.uniforms.uTouchStrength.value=Ve.touchStrength,Ve.touchStrength=Math.max(0,Ve.touchStrength-D*.85),Ve.bfAttractTimer>0&&(Ve.bfAttractTimer=Math.max(0,Ve.bfAttractTimer-D));let Q=Ai[Ve.presetId],ye=1-Math.exp(-3.4*D);Sm(Q,ye),Z.forEach(ce=>{ce.group.position.y=ce.baseY+Math.sin(R*1.4+ce.phase)*.008,ce.group.rotation.y=Math.sin(R*.35+ce.phase)*.08;let Qe=ce.opened?1.14:1;ce.bloomScale+=(Qe-ce.bloomScale)*(1-Math.exp(-2.8*D)),ce.group.scale.setScalar(ce.bloomScale);let Bt=.85+.15*Math.sin(R*2.2+ce.phase),an=(ce.opened?.68:.22)*Bt;ce.haloMat.opacity+=(an-ce.haloMat.opacity)*(1-Math.exp(-2.4*D));let Dn=(ce.opened?.44:.32)*(.94+.08*Bt);ce.halo.scale.set(Dn,Dn,1)}),He.forEach(ce=>{if(ce.age<3.8){ce.age+=D;let Qe=ce.age/3.8,Bt=.08+Qe*ce.speed*1.45;ce.sprite.position.set(ce.originX+Math.cos(ce.angle)*Bt,.08+Math.sin(Qe*Math.PI)*.32,ce.originZ+Math.sin(ce.angle)*Bt),ce.sprite.material.opacity=Math.sin(Qe*Math.PI)*.88}else ce.sprite.material.opacity=0});let We=.5+.5*Math.cos(R*.72);L.scale.setScalar(11+We*1.4),M.opacity=.2+We*.06,Ve.dimFactor+=(Ve.dimTarget-Ve.dimFactor)*(1-Math.exp(-1.5*D));let ot=et.clamp(1-Ve.dimFactor*.82,.14,1.24),Rt=et.clamp(1-Ve.dimFactor*.65,.3,1.22),St=Ve.candlesLit?1:0;Ve.litFactor+=(St-Ve.litFactor)*(1-Math.exp(-3.4*D));let dn=.92+Math.sin(R*11.3)*.05+Math.cos(R*19.7)*.03;rs.intensity=Q.candleIntensity*(Ve.dimFactor>.2?.82:1)*Ve.litFactor*dn,U.intensity=et.lerp(Q.moonLightIntensity*1.42,Q.moonLightIntensity,Ve.litFactor)*Rt,C.intensity=et.lerp(Q.hemiIntensity*1.18,Q.hemiIntensity,Ve.litFactor)*ot,$.userData.pathLight&&($.userData.pathLight.intensity=3.2*et.clamp(1-Ve.dimFactor*.88,.12,1.2)),Gl.emissiveIntensity=et.clamp(.95*ot,.14,1.25),Ve.breathLean=Math.max(0,Ve.breathLean-D*1.1);let sn=Math.sin(R*1.15)*.02+Ve.breathLean*.14;if(im.forEach(ce=>{ce.uniforms.uTime.value=R,ce.uniforms.uLit.value=Ve.litFactor,ce.uniforms.uWindLean.value=sn}),id.forEach(ce=>{if(ce.age<5){ce.age+=D;let Qe=ce.age/5;ce.sprite.position.y=ce.baseY+Qe*.78,ce.sprite.position.x=ce.baseX+Math.sin(R*2.1+ce.baseZ*10)*.065*Qe,ce.sprite.scale.setScalar(.06+Qe*.3),ce.sprite.material.opacity=(1-Qe)*.44}else ce.sprite.material.opacity=0}),Ve.cutting){let ce=Math.max(0,(performance.now()-Ve.cutStartMs)/1e3);if(Ei.visible=!0,ce<1.1){let Qe=ce/1.1,Bt=Qe*Qe*(3-2*Qe);Wi.visible=!0,ci.visible=!1,un.visible=!1,Ei.position.set(.06,et.lerp(1.06,.86,Bt),.24),Ei.rotation.set(.2,.32,0)}else if(ce<2.45){let Qe=(ce-1.1)/1.35,Bt=Qe*Qe*(3-2*Qe);Wi.visible=!1,ci.visible=!0,un.visible=!0,Ei.position.set(.06,et.lerp(.86,.22,Bt),.24),Ei.rotation.set(.18,.32,0),un.position.set(0,0,0),un.rotation.y=0,un.scale.setScalar(1)}else if(ce<4.55){let Qe=(ce-2.45)/2.1,Bt=Qe*Qe*(3-2*Qe);Wi.visible=!1,ci.visible=!0,un.visible=!0;let an=et.lerp(0,-.1,Bt),Dn=Math.sin(Qe*Math.PI)*.16+et.lerp(0,-.088,Bt),vi=et.lerp(0,.52,Bt);un.position.set(an,Dn,vi),un.rotation.y=Bt*.85,un.scale.setScalar(et.lerp(1,.78,Bt)),Ei.position.set(an+.18,Dn+.15,vi+.18),Ei.rotation.set(.05,.22,0)}else if(ce<5.6){let Qe=(ce-4.55)/1.05,Bt=Qe*Qe*(3-2*Qe);Wi.visible=!1,ci.visible=!0,un.visible=!0,un.position.set(-.1,-.088,.52),un.rotation.y=.85,un.scale.setScalar(.78),Ei.position.set(et.lerp(.08,.44,Bt),et.lerp(.03,.08,Bt),et.lerp(.66,.72,Bt)),Ei.rotation.set(0,.65,-.06)}else Wi.visible=!1,ci.visible=!0,un.visible=!0,un.position.set(-.1,-.088,.52),un.rotation.y=.85,un.scale.setScalar(.78),Ei.visible=!1,Ve.cutting=!1}Kp.forEach((ce,Qe)=>{ce.rotation.x=Math.sin(R*.85+Qe*1.3)*.045}),Jp.forEach(ce=>{ce.rotation.z=Math.sin(R*.9+ce.userData.phase)*.045,ce.rotation.x=Math.cos(R*.72+ce.userData.phase)*.03});let Vn=Ve.envOpen?1:0;Ve.envFactor+=(Vn-Ve.envFactor)*(1-Math.exp(-2.4*D)),tc.rotation.x=Ve.envFactor*-2.25,da.position.z=Ve.envFactor*-.18,da.position.y=.016+Ve.envFactor*.06,da.rotation.x=Ve.envFactor*.24;let hi=Ve.giftOpen?1:0;if(Ve.giftFactor+=(hi-Ve.giftFactor)*(1-Math.exp(-2.1*D)),lc.rotation.x=Ve.giftFactor*-1.95,Ve.mbBoost>0&&(Ve.mbBoost=Math.max(0,Ve.mbBoost-D*.85)),Xi.visible=!0,Ve.giftFactor<=.015)Xi.position.y=.08,Xi.scale.setScalar(.001),_d.forEach(ce=>{ce.mat.opacity=0});else{Xi.position.y=.03+Ve.giftFactor*.22,Xi.scale.setScalar(.68+Ve.giftFactor*.36);let ce=1+Ve.mbBoost*2.4;hc.rotation.x=R*2.1*ce,so.rotation.y=R*.9*ce,pm.forEach((Qe,Bt)=>{let an=Qe.ang+R*(.95+Bt%3*.25)*ce;Qe.mesh.position.set(Math.cos(an)*Qe.rad,Qe.y+Math.sin(R*2.2+Bt)*.012,Math.sin(an)*Qe.rad)}),_d.forEach((Qe,Bt)=>{let an=(R*.36+Qe.phase)%1,Dn=.06+an*.08,vi=Qe.ang+an*2.6;Qe.sprite.position.set(Math.cos(vi)*Dn,.24+an*.24,Math.sin(vi)*Dn),Qe.mat.opacity=Math.sin(an*Math.PI)*.85*Ve.giftFactor;let ii=.032+Math.sin(an*Math.PI)*.024;Qe.sprite.scale.set(ii,ii,1)})}dc.intensity=(.14+Ve.mbBoost*.16)*Ve.giftFactor,Ve.jarBurst>0&&(Ve.jarBurst=Math.max(0,Ve.jarBurst-D*.18)),ic.position.y=.365+Math.sin(Ve.jarBurst*Math.PI)*.28,ic.rotation.z=Ve.jarBurst*.55,am.forEach(ce=>{let Qe=ce.userData,Bt=R*Qe.speed+Qe.angle+Ve.jarBurst*6,an=Ve.jarBurst>0?Math.sin(Ve.jarBurst*Math.PI)*(.55+Qe.burstPhase*.65):0,Dn=Qe.rad+an*.42;ce.position.set(Math.cos(Bt)*Dn,Qe.baseY+an+Math.sin(R*2+Qe.angle)*.02,Math.sin(Bt)*Dn)}),sc.intensity=.14+Ve.jarBurst*1.35,pc.forEach(ce=>{let Qe=ce.anchor.x+Math.sin(R*.72+ce.phase)*.22,Bt=ce.restY+Math.cos(R*.9+ce.phase)*.11,an=ce.anchor.z+Math.cos(R*.65+ce.phase)*.18,Dn=6.5,vi=.88;ce.vel.x=(ce.vel.x+(Qe-ce.pos.x)*Dn*D)*Math.pow(vi,D*60),ce.vel.y=(ce.vel.y+(Bt-ce.pos.y)*Dn*D)*Math.pow(vi,D*60),ce.vel.z=(ce.vel.z+(an-ce.pos.z)*Dn*D)*Math.pow(vi,D*60),ce.pos.addScaledVector(ce.vel,D),ce.mesh.position.copy(ce.pos),ce.mesh.rotation.z=-(ce.pos.x-ce.anchor.x)*.45,ce.mesh.rotation.x=(ce.pos.z-ce.anchor.z)*.45,ma.addVectors(ce.anchor,ce.pos).multiplyScalar(.5),ma.x+=Math.sin(R*1.1+ce.phase)*.06;let ii=ce.line.geometry.attributes.position.array;ii[0]=ce.anchor.x,ii[1]=ce.anchor.y,ii[2]=ce.anchor.z,ii[3]=ma.x,ii[4]=ma.y,ii[5]=ma.z,ii[6]=ce.pos.x,ii[7]=ce.pos.y-.25,ii[8]=ce.pos.z,ce.line.geometry.attributes.position.needsUpdate=!0}),mc.forEach(ce=>{let Qe=R*ce.speed+ce.phase,Bt=ce.home.x+Math.sin(Qe)*ce.radius,an=ce.home.y+Math.sin(Qe*1.7)*.35,Dn=ce.home.z+Math.cos(Qe*.85)*ce.radius,vi=!1;if(ce.flutterTimer>0){ce.flutterTimer=Math.max(0,ce.flutterTimer-D),vi=!0;let os=R*4.8+ce.phase;Bt=ce.group.position.x+Math.cos(os)*.55,an=ce.home.y+.55+Math.sin(R*3.8+ce.phase)*.32,Dn=ce.group.position.z+Math.sin(os)*.55}else if(Ve.bfFinale&&ce.finaleSlot<12){let os=R*.85+ce.finaleSlot/12*Math.PI*2,ly=4.6+ce.finaleSlot%3*.9,cy=1.9+ce.finaleSlot%2*.7;Bt=oo.x+Math.cos(os)*ly,an=oo.y+Math.sin(os*1.5)*cy,Dn=oo.z+Math.sin(os)*2.2}else if(Ve.bfAttractTimer>0){let os=R*1.6+ce.phase;Bt=Ve.bfAttractPos.x+Math.cos(os)*.95,an=Ve.bfAttractPos.y+.35+Math.sin(os*1.3)*.35,Dn=Ve.bfAttractPos.z+Math.sin(os)*.95}else Ve.touchStrength>.08&&ce.group.position.distanceTo(Ve.touchPos)<5&&(Bt=et.lerp(Bt,Ve.touchPos.x,.55),an=et.lerp(an,Ve.touchPos.y+.25,.55),Dn=et.lerp(Dn,Ve.touchPos.z,.55));vm.set(Bt,an,Dn);let ii=ce.group.position;Td.copy(ii),ii.lerp(vm,1-Math.exp(-(vi?4.4:Ve.bfFinale?2.6:1.8)*D)),ii.distanceToSquared(Td)>1e-5&&(Tm.subVectors(ii,Td).add(ii),ce.group.lookAt(Tm));let ay=vi?16:ce.flapHz,Am=Math.sin(R*ay*Math.PI*.65+ce.phase)*(vi?1.05:.92);ce.wR.rotation.y=Am,ce.wL.rotation.y=-Am}),Ed.forEach(ce=>{if(ce.age<1.6){ce.age+=D;let Qe=ce.age/1.6,Bt=.08+Qe*.85;ce.sprite.position.set(ce.ox+Math.cos(ce.ang+Qe*2.2)*Bt,ce.oy+Qe*.55+Math.sin(Qe*Math.PI)*.22,ce.oz+Math.sin(ce.ang+Qe*2.2)*Bt);let an=.16*Math.sin(Qe*Math.PI)+.04;ce.sprite.scale.set(an,an,1),ce.mat.opacity=Math.sin(Qe*Math.PI)*.92}else ce.mat.opacity=0});for(let ce=Js.length-1;ce>=0;ce--){let Qe=Js[ce];Qe.group.position.x+=(Qe.vx+Math.sin(R*.5+Qe.phase)*.14)*D,Qe.group.position.y+=Qe.vy*D,Qe.group.position.z+=Qe.vz*D,Qe.group.rotation.z=Math.sin(R*.8+Qe.phase)*.08,Qe.isAmbient&&Qe.group.position.y>26?(Qe.group.position.y=1.2,Qe.group.position.x=(r()-.5)*32):!Qe.isAmbient&&Qe.group.position.y>30&&(s.remove(Qe.group),Js.splice(ce,1))}}function bm(){return Ve.candlesLit=!1,Ve.breathLean=0,id.forEach((R,D)=>{R.age=D*.06}),!1}function Rm(){return Ve.candlesLit=!0,Ve.breathLean=0,!0}function Yx(){return Ve.candlesLit?bm():Rm()}function Zx(R=0){return Ve.dimTarget=et.clamp(Number(R)||0,-.25,1),Ve.dimTarget}function Kx(){if(Ve.cutting||Ve.cakeCut)if(Ve.cakeCut)un.position.set(0,0,0);else return!1;return Ve.cakeCut=!0,Ve.cutting=!0,Ve.cutStartMs=performance.now(),!0}function Jx(){Ve.cakeCut=!1,Ve.cutting=!1,Wi.visible=!0,ci.visible=!1,un.visible=!1,un.position.set(0,0,0),un.rotation.y=0,un.scale.setScalar(1),Ei.visible=!1}function $x(R){Ve.breathLean=Math.max(0,Math.min(1,Number(R)||0))}function jx(R,D){let Q=pc[R];Q&&Q.vel.add(D||new A((Math.random()-.5)*2.2,2.2,(Math.random()-.5)*2.2))}function Qx(R,D=null){R&&ae.uniforms.uRippleCenter.value.copy(R),ae.uniforms.uRippleTime.value=i.value;let Q=D?D.x-ie.position.x:0,ye=D?D.z-ie.position.z:0;He.forEach(We=>{We.originX=et.clamp(Q,-1.2,1.2),We.originZ=et.clamp(ye,-1.2,1.2),We.age=0})}function ey(R){Ve.bfFinale=!!R}function ty(){Ve.bfFinale=!0;let R=i.value;mc.forEach(D=>{if(D.finaleSlot<12){let Q=R*.85+D.finaleSlot/12*Math.PI*2,ye=4.6+D.finaleSlot%3*.9,We=1.9+D.finaleSlot%2*.7;D.group.position.set(oo.x+Math.cos(Q)*ye,oo.y+Math.sin(Q*1.5)*We,oo.z+Math.sin(Q)*2.2)}})}function ny(R,D=4){R&&(Ve.bfAttractPos.copy(R),Ve.bfAttractTimer=Math.max(.5,D))}function iy(){Ve.mbBoost=1}function sy(R){let D=Z[R];if(!D)return;D.opened=!0;let Q=D.group.position;He.forEach(ye=>{ye.originX=et.clamp(Q.x,-1.2,1.2),ye.originZ=et.clamp(Q.z,-1.2,1.2),ye.age=0})}function ry(R){let D=mc[R];if(!D)return null;D.flutterTimer=2.6;let Q=D.group.position;return Ed.forEach((ye,We)=>{ye.ox=Q.x,ye.oy=Q.y,ye.oz=Q.z,ye.age=We*.04}),Q.clone()}function oy(R,D=1){R&&Ve.touchPos.copy(R),Ve.touchStrength=Math.max(Ve.touchStrength,D)}return{interactive:o,state:Ve,update:qx,setPreset:Xx,applyPBRMaps:wm,toggleCandles:Yx,extinguishCandles:bm,relightCandles:Rm,setCeremonyDim:Zx,triggerCakeCut:Kx,isCakeCut:()=>Ve.cakeCut,resetCakeCut:Jx,setBreathLean:$x,toggleEnvelope:()=>Ve.envOpen=!Ve.envOpen,triggerJar:()=>{Ve.jarBurst=1},toggleGift:()=>Ve.giftOpen=!Ve.giftOpen,setGiftOpen:R=>{Ve.giftOpen=!!R},cycleMusicBoxSpin:iy,openAllProps:()=>{Ve.envOpen=!0,Ve.giftOpen=!0,Ve.jarBurst=.85},nudgeBalloon:jx,triggerPondRipple:Qx,markLotusOpened:sy,flutterButterfly:ry,setButterflyFinale:ey,snapButterfliesToFinale:ty,attractButterfliesToPoint:ny,launchLantern:(R,D,Q)=>xm(R,D,Q,!1),setTouchPoint:oy,setPixelRatioUniform:R=>{ro.uniforms.uPixelRatio.value=R},catAnchorPoints:$1,createHeroTulipBouquet:ni,glowTex:x,sparkleTex:m,getGroundY:ew}}var $1,j1,F_=fn(()=>{Fn();sp();np();Nu();rp();$1={garden:new A(.48,0,7.6),pond:new A(-1.85,0,8.55),entrance:new A(-.68,.24,3.25),table:new A(-.92,.24,1.85),tableSide:new A(-.92,.24,1.85),cake:new A(-.62,.24,.85),starmap:new A(1.95,.24,-2.35),lectern:new A(1.95,.24,-2.35),terrace:new A(.62,.24,-7.25),sanctuary:new A(-.22,.04,-14.55)},j1=new A(-.3,0,-14.2)});function U_(){let s=null,e=null,t=null,n=!1,i=!1,r=null,o=0,a=!1,l=[[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,659.25,783.99,1046.5,987.77,880,783.99,659.25,587.33],[392,493.88,587.33,783.99,659.25,587.33,493.88,523.25,440,523.25,659.25,880,783.99,659.25,587.33,493.88],[659.25,783.99,880,783.99,1046.5,880,783.99,659.25,587.33,659.25,783.99,659.25,523.25,587.33,659.25,523.25]],c=0;function h(){if(s)return s;let he=window.AudioContext||window.webkitAudioContext;return he?(s=new he,e=s.createGain(),e.gain.value=1e-4,e.connect(s.destination),t=s.createGain(),t.gain.value=.14,t.connect(e),s):null}function u(){if(!s||i)return;i=!0;let he=s.createBiquadFilter();he.type="lowpass",he.frequency.value=420,he.connect(t),[174.61,220,261.63,329.63].forEach((k,ie)=>{let Me=s.createOscillator(),ae=s.createGain();Me.type=ie%2===0?"sine":"triangle",Me.frequency.value=k,Me.detune.value=(ie-1.5)*4,ae.gain.value=ie===0?.22:.1,Me.connect(ae),ae.connect(he),Me.start()})}function d(){r&&(clearInterval(r),r=null)}function f(he){if(!n||!s)return;let k=s.currentTime,ie=s.createOscillator(),Me=s.createOscillator(),ae=s.createGain(),pe=s.createGain();ie.type="sine",Me.type="triangle",ie.frequency.setValueAtTime(he,k),Me.frequency.setValueAtTime(he*2,k),ae.gain.setValueAtTime(1e-4,k),ae.gain.exponentialRampToValueAtTime(.11,k+.01),ae.gain.exponentialRampToValueAtTime(1e-4,k+1.55),pe.gain.setValueAtTime(1e-4,k),pe.gain.exponentialRampToValueAtTime(.025,k+.008),pe.gain.exponentialRampToValueAtTime(1e-4,k+.65),ie.connect(ae),ae.connect(e),Me.connect(pe),pe.connect(e),ie.start(k),Me.start(k),ie.stop(k+1.6),Me.stop(k+.7)}function p(){return l[c]||l[0]}function x(){if(d(),!n||!a)return;let he=p();f(he[o%he.length]),o++,r=setInterval(()=>{if(!n||!a||document.hidden)return;let k=p();f(k[o%k.length]),o++},520)}function m(he){return c=((Number(he)||0)%l.length+l.length)%l.length,o=0,a&&n&&x(),c}function _(he){a=!!he,a?n&&x():d()}function v(he){if(h(),!s)return!1;s.state==="suspended"&&s.resume().catch(()=>{}),n=!!he,n?(u(),a&&x()):d();let k=s.currentTime;return e.gain.cancelScheduledValues(k),e.gain.setValueAtTime(Math.max(1e-4,e.gain.value),k),e.gain.exponentialRampToValueAtTime(n?.55:1e-4,k+.35),n}function T(){return v(!0)}function E(){return v(!n)}function w(he=587.33){if(!n||!s)return;let k=s.currentTime,ie=s.createOscillator(),Me=s.createGain();ie.type="sine",ie.frequency.setValueAtTime(he,k),Me.gain.setValueAtTime(1e-4,k),Me.gain.exponentialRampToValueAtTime(.16,k+.015),Me.gain.exponentialRampToValueAtTime(1e-4,k+1.35),ie.connect(Me),Me.connect(e),ie.start(k),ie.stop(k+1.45)}function y(){!n||!s||[0,.14].forEach((he,k)=>{let ie=s.currentTime+he,Me=s.createOscillator(),ae=s.createGain();Me.type="sine",Me.frequency.setValueAtTime(k===0?1560:1960,ie),Me.frequency.exponentialRampToValueAtTime(k===0?2120:2460,ie+.09),ae.gain.setValueAtTime(1e-4,ie),ae.gain.exponentialRampToValueAtTime(.1,ie+.015),ae.gain.exponentialRampToValueAtTime(1e-4,ie+.13),Me.connect(ae),ae.connect(e),Me.start(ie),Me.stop(ie+.15)})}function g(){if(!n||!s)return;let he=s.currentTime,k=Math.floor(s.sampleRate*.7),ie=s.createBuffer(1,k,s.sampleRate),Me=ie.getChannelData(0);for(let mt=0;mt<k;mt++)Me[mt]=(Math.random()*2-1)*.45;let ae=s.createBufferSource();ae.buffer=ie;let pe=s.createBiquadFilter();pe.type="bandpass",pe.Q.value=1.6,pe.frequency.setValueAtTime(900,he),pe.frequency.exponentialRampToValueAtTime(220,he+.65);let Fe=s.createGain();Fe.gain.setValueAtTime(1e-4,he),Fe.gain.exponentialRampToValueAtTime(.24,he+.08),Fe.gain.exponentialRampToValueAtTime(1e-4,he+.68),ae.connect(pe),pe.connect(Fe),Fe.connect(e),ae.start(he),ae.stop(he+.7)}function M(){!n||!s||[349.23,440,523.25,659.25].forEach((he,k)=>{setTimeout(()=>w(he),k*75)})}function L(he=0){if(!n||!s)return;let k=[659.25,783.99,880,1046.5,1174.66,1318.51],ie=k[Math.abs(Math.floor(he))%k.length],Me=s.currentTime,ae=s.createOscillator(),pe=s.createGain();ae.type="sine",ae.frequency.setValueAtTime(ie,Me),pe.gain.setValueAtTime(1e-4,Me),pe.gain.exponentialRampToValueAtTime(.065,Me+.008),pe.gain.exponentialRampToValueAtTime(1e-4,Me+.72),ae.connect(pe),pe.connect(e),ae.start(Me),ae.stop(Me+.75)}function C(){if(!n||!s)return;let he=s.currentTime,k=s.createOscillator(),ie=s.createGain();k.type="triangle",k.frequency.setValueAtTime(1480,he),k.frequency.exponentialRampToValueAtTime(980,he+.12),ie.gain.setValueAtTime(1e-4,he),ie.gain.exponentialRampToValueAtTime(.09,he+.01),ie.gain.exponentialRampToValueAtTime(1e-4,he+.34),k.connect(ie),ie.connect(e),k.start(he),k.stop(he+.36),setTimeout(()=>w(523.25),90),setTimeout(()=>w(659.25),180)}function U(he=!1){if(!n||!s)return;let k=s.currentTime,ie=s.createOscillator(),Me=s.createGain();ie.type="sine",ie.frequency.setValueAtTime(he?140:118,k),ie.frequency.exponentialRampToValueAtTime(34,k+(he?.58:.36)),Me.gain.setValueAtTime(1e-4,k),Me.gain.exponentialRampToValueAtTime(he?.28:.18,k+.015),Me.gain.exponentialRampToValueAtTime(1e-4,k+(he?.64:.42)),ie.connect(Me),Me.connect(e),ie.start(k),ie.stop(k+.68);let ae=he?1.05:.56,pe=Math.floor(s.sampleRate*ae),Fe=s.createBuffer(1,pe,s.sampleRate),mt=Fe.getChannelData(0);for(let re=0;re<pe;re++)mt[re]=(Math.random()*2-1)*Math.exp(-re/(pe*.34));let Be=s.createBufferSource();Be.buffer=Fe;let Xe=s.createBiquadFilter();Xe.type="bandpass",Xe.frequency.value=he?1850:1400,Xe.Q.value=.8;let tt=s.createGain();tt.gain.value=he?.16:.09,Be.connect(Xe),Xe.connect(tt),tt.connect(e),Be.start(k),he&&[523.25,659.25,783.99,1046.5,1318.51].forEach((re,Ce)=>{setTimeout(()=>w(re),140+Ce*140)})}function P(){if(!n||!s)return;let he=s.currentTime,k=s.createOscillator(),ie=s.createGain();k.type="sine",k.frequency.setValueAtTime(130.81,he),k.frequency.exponentialRampToValueAtTime(174.61,he+1.8),ie.gain.setValueAtTime(1e-4,he),ie.gain.linearRampToValueAtTime(.14,he+.65),ie.gain.exponentialRampToValueAtTime(1e-4,he+2.8),k.connect(ie),ie.connect(e),k.start(he),k.stop(he+2.9),[261.63,392,493.88,587.33,659.25,783.99].forEach((Me,ae)=>{setTimeout(()=>f(Me),180+ae*145)})}function N(){!n||!s||(w(523.25),setTimeout(()=>w(659.25),160))}function F(){!n||!s||[1318.51,1174.66,987.77,1046.5,1567.98].forEach((he,k)=>{setTimeout(()=>L(k+1),k*95)})}function W(){if(!n||!s)return;let he=s.currentTime;[1174.66,1479.98].forEach((k,ie)=>{let Me=s.createOscillator(),ae=s.createGain();Me.type="sine",Me.frequency.setValueAtTime(k,he+ie*.085),Me.frequency.exponentialRampToValueAtTime(k*1.06,he+ie*.085+.14),ae.gain.setValueAtTime(1e-4,he+ie*.085),ae.gain.exponentialRampToValueAtTime(.055,he+ie*.085+.015),ae.gain.exponentialRampToValueAtTime(1e-4,he+ie*.085+.34),Me.connect(ae),ae.connect(e),Me.start(he+ie*.085),Me.stop(he+ie*.085+.36)})}let G=!1,H=null,fe=null,z=null;function se(){if(H&&(clearTimeout(H),H=null),!G||!n||document.hidden)return;let he=4500+Math.random()*4e3;H=setTimeout(()=>{if(!G||!n||document.hidden||!s)return;let k=1650+Math.random()*520;(Math.random()<.5?[0,.19,.41]:[0,.22]).forEach((Me,ae)=>{let pe=s.currentTime+Me,Fe=s.createOscillator(),mt=s.createGain();Fe.type="sine";let Be=k*(ae===1?1.18:ae===2?1.06:1);Fe.frequency.setValueAtTime(Be,pe),Fe.frequency.exponentialRampToValueAtTime(Be*(ae===2?.9:1.14),pe+.14),mt.gain.setValueAtTime(1e-4,pe),mt.gain.exponentialRampToValueAtTime(.032,pe+.025),mt.gain.exponentialRampToValueAtTime(1e-4,pe+.18),Fe.connect(mt),mt.connect(e),Fe.start(pe),Fe.stop(pe+.2)}),se()},he)}function Se(){if(!s||fe)return;let he=s.sampleRate*3,k=s.createBuffer(1,he,s.sampleRate),ie=k.getChannelData(0),Me=0;for(let Fe=0;Fe<he;Fe++)Me=(Me+.03*(Math.random()*2-1))/1.03,ie[Fe]=Me*1.4;let ae=s.createBufferSource();ae.buffer=k,ae.loop=!0;let pe=s.createBiquadFilter();pe.type="lowpass",pe.frequency.value=340,z=s.createGain(),z.gain.value=1e-4,ae.connect(pe),pe.connect(z),z.connect(e),ae.start(),fe=ae}function Ne(he){if(G=!!he,H&&(clearTimeout(H),H=null),!!s){if(Se(),z){let k=s.currentTime;z.gain.cancelScheduledValues(k),z.gain.setValueAtTime(Math.max(1e-4,z.gain.value),k),z.gain.exponentialRampToValueAtTime(G&&n?.12:1e-4,k+.8)}G&&n&&!document.hidden&&se()}}return document.addEventListener("visibilitychange",()=>{s&&(document.hidden?(d(),H&&(clearTimeout(H),H=null),s.state==="running"&&s.suspend().catch(()=>{})):n&&(s.state==="suspended"&&s.resume().catch(()=>{}),a&&x(),G&&se()))}),{enable:T,toggle:E,isEnabled:()=>n,playChime:w,playWhoosh:g,playLanternArp:M,playBirdChirp:y,playMusicBox:_,setMusicBoxMelody:m,getMusicBoxMelody:()=>c,playFireworkBurst:U,playSliceSound:C,playStarSparkle:L,playDramaticArrival:P,playHeartChime:N,playMeteorWish:F,playButterflyFlutter:W,setSanctuaryAmbience:Ne}}function B_({onIntensity:s,onBlowComplete:e,onDenied:t}){let n=null,i=null,r=0,o=!1,a=!1,l=0,c=0;function h(){if(o=!1,a=!1,l=0,r&&(cancelAnimationFrame(r),r=0),n&&(n.getTracks().forEach(d=>{try{d.stop()}catch{}}),n=null),i){try{i.close().catch(()=>{})}catch{}i=null}s&&s(0)}async function u(){if(o||a)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return t&&t(),!1;a=!0;try{if(n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}),!a)return h(),!1;let d=window.AudioContext||window.webkitAudioContext;i=new d,i.state==="suspended"&&await i.resume().catch(()=>{});let f=i.createMediaStreamSource(n),p=i.createAnalyser();p.fftSize=256,p.smoothingTimeConstant=.65,f.connect(p);let x=new Uint8Array(p.frequencyBinCount);o=!0,a=!1,l=0,c=performance.now();let m=_=>{if(!o)return;let v=Math.min(.05,Math.max(.001,(_-c)/1e3));c=_,p.getByteFrequencyData(x);let T=0,E=Math.min(48,x.length);for(let g=2;g<E;g++)T+=x[g];let w=T/Math.max(1,E-2),y=Math.min(1,Math.max(0,(w-24)/110));if(s&&s(y),y>.28){if(l+=v,l>=.65){h(),e&&e();return}}else l=Math.max(0,l-v*.6);r=requestAnimationFrame(m)};return r=requestAnimationFrame(m),!0}catch{return h(),t&&t(),!1}}return document.addEventListener("visibilitychange",()=>{document.hidden&&(o||a)&&h()}),{start:u,stop:h,isActive:()=>o}}var O_=fn(()=>{});function H_(s){let e=new Map,t=new Map,n=s.clone();return k_(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function k_(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)k_(s.children[n],e.children[n],t)}var z_=fn(()=>{});function nw(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function In(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function rw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fs})),s.DefaultMaterial}function Jr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ys(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ow(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function aw(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lw(s){let e,t=s.extensions&&s.extensions[Kt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lp(t.attributes):e=s.indices+":"+lp(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+lp(s.targets[n]);return e}function lp(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Dp(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function uw(s,e,t){let n=e.attributes,i=new Kn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let h=Dp(aa[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,l=new A;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Dp(aa[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Si;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function X_(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Lp[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Gt.workingColorSpace!==ri&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Gt.workingColorSpace}" not supported.`),ys(s,e),uw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ow(s,e.targets,t):s})}var gr,Kt,cp,hp,up,dp,fp,pp,mp,gp,_p,xp,yp,Mp,Ep,vp,Tp,Sp,wp,Bu,bp,q_,Ol,G_,Rp,Ap,Cp,Pp,Ou,iw,Ip,Gi,aa,V_,W_,op,Lp,mr,sw,ap,hw,Np,Hu=fn(()=>{Fn();sp();z_();gr=class extends Ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new Bu(t,Kt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bu(t,Kt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bp(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ks.extractUrlBase(e);o=ks.resolveURL(c,this.path)}else o=ks.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Or(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===q_){try{o[Kt.KHR_BINARY_GLTF]=new Rp(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Kt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Np(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Kt.KHR_MATERIALS_UNLIT:o[u]=new hp;break;case Kt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ap(r,this.dracoLoader);break;case Kt.KHR_TEXTURE_TRANSFORM:o[u]=new Cp;break;case Kt.KHR_MESH_QUANTIZATION:o[u]=new Pp;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};Kt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cp=class{constructor(e){this.parser=e,this.name=Kt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new _e(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ri);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new si(h),c.distance=u;break;case"spot":c=new ul(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ys(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},hp=class{constructor(){this.name=Kt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){let i=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ri),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(i)}},up=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},dp=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(i)}},fp=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},pp=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},mp=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},gp=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_SHEEN}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ri)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},_p=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},xp=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_VOLUME}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(r[0],r[1],r[2],ri),Promise.all(i)}},yp=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_IOR}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mp=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(r[0],r[1],r[2],ri),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(i)}},Ep=class{constructor(e){this.parser=e,this.name=Kt.EXT_MATERIALS_BUMP}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},vp=class{constructor(e){this.parser=e,this.name=Kt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return In(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Tp=class{constructor(e){this.parser=e,this.name=Kt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Sp=class{constructor(e){this.parser=e,this.name=Kt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},wp=class{constructor(e){this.parser=e,this.name=Kt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Bu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},bp=class{constructor(e){this.name=Kt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Gi.TRIANGLES&&c.mode!==Gi.TRIANGLE_STRIP&&c.mode!==Gi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new At,m=new A,_=new Ft,v=new A(1,1,1),T=new Xn(p.geometry,p.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),T.setMatrixAt(w,x.compose(m,_,v));let E=null;for(let w in l)if(w==="_COLOR_0"){let y=l[w];T.instanceColor=new Ps(y.array,y.itemSize,y.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(E===null){let g=T.geometry;E=new qt,E.name=g.name;for(let M in g.attributes)E.setAttribute(M,g.attributes[M]);for(let M in g.morphAttributes)E.morphAttributes[M]=g.morphAttributes[M];g.index!==null&&E.setIndex(g.index),E.morphTargetsRelative=g.morphTargetsRelative;for(let M of g.groups)E.addGroup(M.start,M.count,M.materialIndex);g.boundingBox!==null&&(E.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(E.boundingSphere=g.boundingSphere.clone()),E.drawRange.start=g.drawRange.start,E.drawRange.count=g.drawRange.count,E.userData=Object.assign({},g.userData),T.geometry=E}let y=l[w];E.setAttribute(w,new Ps(y.array,y.itemSize,y.normalized))}yn.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},q_="glTF",Ol=12,G_={JSON:1313821514,BIN:5130562},Rp=class{constructor(e){this.name=Kt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ol),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==q_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ol,r=new DataView(e,Ol),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===G_.JSON){let c=new Uint8Array(e,Ol+o,a);this.content=n.decode(c)}else if(l===G_.BIN){let c=Ol+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ap=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Kt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Lp[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Lp[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=aa[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(f)},a,c,ri,d)})})}},Cp=class{constructor(){this.name=Kt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Pp=class{constructor(){this.name=Kt.KHR_MESH_QUANTIZATION}},Ou=class extends ds{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,m=-2*f+3*d,_=f-d,v=1-m,T=_-d+u;for(let E=0;E!==a;E++){let w=o[x+E+a],y=o[x+E+l]*h,g=o[p+E+a],M=o[p+E]*h;r[E]=v*w+T*y+m*g+_*M}return r}},iw=new Ft,Ip=class extends Ou{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return iw.fromArray(r).normalize().toArray(r),r}},Gi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},aa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},V_={9728:Tn,9729:wn,9984:Zo,9985:Lh,9986:vl,9987:ji},W_={33071:Ti,33648:Ao,10497:vn},op={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sw={CUBICSPLINE:void 0,LINEAR:Pr,STEP:Cr},ap={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};hw=new At,Np=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Hr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new dl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Jr(r,a,i),ys(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Kt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ks.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=op[i.type],a=aa[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new jt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=op[i.type],c=aa[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(f&&f!==u){let _=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,T=t.cache.get(v);T||(x=new c(a,_*f,i.count*f/h),T=new Dr(x,f/h),t.cache.add(v,T)),m=new ir(T,l,d%f/h,p)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new jt(x,l,p);if(i.sparse!==void 0){let _=op.SCALAR,v=aa[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,w=new v(o[1],T,i.sparse.count*_),y=new c(o[2],E,i.sparse.count*l);a!==null&&(m=new jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,M=w.length;g<M;g++){let L=w[g];if(m.setX(L,y[g*l]),l>=2&&m.setY(L,y[g*l+1]),l>=3&&m.setZ(L,y[g*l+2]),l>=4&&m.setW(L,y[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=V_[d.magFilter]||wn,h.minFilter=V_[d.minFilter]||ji,h.wrapS=W_[d.wrapS]||vn,h.wrapT=W_[d.wrapT]||vn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tn&&h.minFilter!==wn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let _=new Zn(m);_.needsUpdate=!0,f(_)}),t.load(ks.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),ys(d,o),d.userData.mimeType=o.mimeType||cw(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Kt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Kt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Kt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new xi,fi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new or,fi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Kt.KHR_MATERIALS_UNLIT]){let u=i[Kt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],ri),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wt);let h=r.alphaMode||ap.OPAQUE;if(h===ap.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ap.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Qt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qt){let u=r.emissiveFactor;a.emissive=new _e().setRGB(u[0],u[1],u[2],ri)}return r.emissiveTexture!==void 0&&o!==Qt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ys(u,r),t.associations.set(u,{materials:e}),r.extensions&&Jr(i,u,r),u})}createUniqueName(e){let t=_n.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Kt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return X_(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=lw(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Kt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=X_(new qt,c,t),c.mode===Gi.TRIANGLE_STRIP?d=d.then(f=>ip(f,Cl)):c.mode===Gi.TRIANGLE_FAN&&(d=d.then(f=>ip(f,Jo))),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?rw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=o[f],_,v=c[f];if(m.mode===Gi.TRIANGLES||m.mode===Gi.TRIANGLE_STRIP||m.mode===Gi.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,E=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");T&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=T&&E?new Ha(x,v):new K(x,v),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(m.mode===Gi.LINES)_=new za(x,v);else if(m.mode===Gi.LINE_STRIP)_=new Is(x,v);else if(m.mode===Gi.LINE_LOOP)_=new Ga(x,v);else if(m.mode===Gi.POINTS)_=new pi(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&aw(_,r),_.name=t.createUniqueName(r.name||"mesh_"+e),ys(_,r),m.extensions&&Jr(i,_,m),t.assignFinalMaterial(_),u.push(_)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Jr(i,u[0],r),u[0];let d=new ht;r.extensions&&Jr(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yn(et.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Hs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ys(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new At;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ka(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,m=x.node,_=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],m=u[4],_=[];for(let T=0,E=d.length;T<E;T++){let w=d[T],y=f[T],g=p[T],M=x[T],L=m[T];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let C=n._createAnimationTracks(w,y,g,M,L);if(C)for(let U=0;U<C.length;U++)_.push(C[U])}let v=new Br(r,void 0,_);return ys(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,hw)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new A().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Oo:c.length>1?h=new ht:c.length===1?h=c[0]:h=new yn,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ys(h,r),r.extensions&&Jr(n,h,r),r.matrix!==void 0){let u=new At;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ht;n.name&&(r.name=i.createUniqueName(n.name)),ys(r,n),n.extensions&&Jr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(H_(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof fi||d instanceof Zn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}mr[r.path]===mr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(mr[r.path]){case mr.weights:h=Us;break;case mr.rotation:h=Bs;break;case mr.translation:case mr.scale:h=lr;break;default:n.itemSize===1?h=Us:h=lr;break}let u=i.interpolation!==void 0?sw[i.interpolation]:Pr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+mr[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dp(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Bs?Ip:Ou;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Y_({scene:s,preset:e,createHeroTulipBouquet:t,maxAnisotropy:n=4,autoStart:i=!1}){let r=new gr,o=Math.min(Math.max(1,n),8),a=new A(2.75,1.08,-2.85),l=1.8,c=new si(e.candleColor,0,10.5,1.6);c.position.set(0,4.1,0),s.add(c);let h={started:!1,loaded:!1,loadedCount:0,chandelierPivot:null,chandelierLight:c,chandelierReady:0,chandelierReadyTarget:0,dimTarget:0,dimCurrent:0,flameMats:[]},u=new _e,d=null,f=new Promise(w=>{d=w});function p(w){w.traverse(y=>{if(!y.isMesh)return;y.castShadow=!0,y.receiveShadow=!0;let g=Array.isArray(y.material)?y.material:[y.material];for(let M of g)M.map&&(M.map.anisotropy=o),M.normalMap&&(M.normalMap.anisotropy=o),M.roughnessMap&&(M.roughnessMap.anisotropy=o)})}function x(w,y){let g=new ht,M=w;M.updateMatrixWorld(!0);let L=new Kn().setFromObject(M),C=new A,U=new A;L.getSize(C),L.getCenter(U);let P=y/Math.max(.001,C.y);return M.scale.setScalar(P),M.position.set(-U.x*P,-L.min.y*P,-U.z*P),g.add(M),g.updateMatrixWorld(!0),{wrapper:g,topY:C.y*P}}function m(w,y){let g=new ht,M=w;M.updateMatrixWorld(!0);let L=new Kn().setFromObject(M),C=new A,U=new A;L.getSize(C),L.getCenter(U);let P=Math.max(C.x,C.z,.001),N=y/P;return M.scale.setScalar(N),M.position.set(-U.x*N,-L.max.y*N,-U.z*N),g.add(M),g.updateMatrixWorld(!0),{wrapper:g,height:C.y*N,radius:P*N*.42}}function _(){if(h.started)return f;h.started=!0;let w=r.loadAsync("world-assets/models/chandelier/Chandelier_02_1k.gltf").then(M=>{p(M.scene);let{wrapper:L,height:C,radius:U}=m(M.scene,1.45),P=new ht;P.position.set(0,5.12,0);let N=new K(new bt(.014,.014,.84,8),new rt({color:e.pavilionTrim,metalness:.82,roughness:.26}));N.position.y=.42,P.add(N,L);let F=new mn(.042,.072),W=Math.min(.56,Math.max(.32,U*.85)),G=-C*.62;for(let H=0;H<6;H++){let fe=H/6*Math.PI*2,z=Fu();z.uniforms.uSeed.value=3.1+H*1.1;let se=new K(F,z);se.position.set(Math.cos(fe)*W,G,Math.sin(fe)*W);let Se=se.clone();Se.rotation.y=Math.PI/2,P.add(se,Se),h.flameMats.push(z)}c.position.set(0,-C-.08,0),P.add(c),s.add(P),h.chandelierPivot=P,h.chandelierReadyTarget=1,h.loadedCount++}),y=r.loadAsync("world-assets/models/vase/antique_ceramic_vase_01_1k.gltf").then(M=>{p(M.scene),[{pos:[-2.25,.68,4.35],height:.56,tulips:5,bouquetScale:.72},{pos:[2.25,.68,4.35],height:.56,tulips:5,bouquetScale:.72},{pos:[-1.05,1.028,-.26],height:.3,tulips:3,bouquetScale:.48}].forEach((C,U)=>{let P=M.scene.clone(!0),{wrapper:N,topY:F}=x(P,C.height);if(N.position.set(C.pos[0],C.pos[1],C.pos[2]),N.rotation.y=U*1.1,t){let W=t(C.tulips,e.tulips);W.scale.setScalar(C.bouquetScale),W.position.y=Math.max(.05,F*.56),N.add(W)}s.add(N)}),h.loadedCount++}),g=r.loadAsync("world-assets/models/console/ClassicConsole_01_1k.gltf").then(M=>{p(M.scene);let{wrapper:L,topY:C}=x(M.scene,.84);L.position.set(2.75,.24,-2.85),L.rotation.y=-.55,s.add(L),a.set(2.75,.24+C,-2.85),h.loadedCount++});return Promise.allSettled([w,y,g]).then(M=>{h.loaded=h.loadedCount>0,M.forEach((L,C)=>{L.status==="rejected"&&console.warn(`Decor model ${C} skipped:`,L.reason?.message||L.reason)}),d&&d(h)}),f}i&&_();function v(w,y=1){u.set(w.candleColor),h.chandelierLight.color.lerp(u,y)}function T(w=0){h.dimTarget=et.clamp(Number(w)||0,-.25,1)}function E(w,y=.016){h.chandelierPivot&&(h.chandelierPivot.rotation.z=Math.sin(w*.52)*.018,h.chandelierPivot.rotation.x=Math.cos(w*.41)*.012),h.chandelierReady+=(h.chandelierReadyTarget-h.chandelierReady)*(1-Math.exp(-2.8*Math.max(.001,y))),h.dimCurrent+=(h.dimTarget-h.dimCurrent)*(1-Math.exp(-1.5*Math.max(.001,y)));let g=et.clamp(1-h.dimCurrent*.85,.14,1.25);h.chandelierLight.intensity=l*g*h.chandelierReady;let M=Math.sin(w*1.15)*.016,L=et.clamp(1-h.dimCurrent*.72,.22,1.1);for(let C=0;C<h.flameMats.length;C++)h.flameMats[C].uniforms.uTime.value=w,h.flameMats[C].uniforms.uWindLean.value=M,h.flameMats[C].uniforms.uLit.value=L}return{ready:f,startLoading:_,update:E,setPreset:v,setDimFactor:T,consoleTopAnchor:a,isLoaded:()=>h.loaded,getLoadedCount:()=>h.loadedCount}}var Z_=fn(()=>{Fn();Hu();rp()});function pw(s){let e=(s%1+1)%1,t=.72;if(e<t)return{z:.105-.21*e/t,lift:0,stance:!0};let n=(e-t)/(1-t);return{z:-.105+.21*fw(n),lift:.056*Math.sin(Math.PI*n),stance:!1}}function mw(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d");t.clearRect(0,0,64,64),t.fillStyle="#F6A6B8",t.shadowColor="rgba(246, 166, 184, 0.75)",t.shadowBlur=6,t.beginPath(),t.moveTo(32,52),t.bezierCurveTo(10,38,6,18,20,14),t.bezierCurveTo(27,12,32,18,32,23),t.bezierCurveTo(32,18,37,12,44,14),t.bezierCurveTo(58,18,54,38,32,52),t.closePath(),t.fill();let n=new pn(e);return n.colorSpace=Vt,n}function gw(){let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d");e.fillStyle="#5f5f5f",e.fillRect(0,0,128,128);let t=document.createElement("canvas");t.width=128,t.height=128;let n=t.getContext("2d");n.fillStyle="#b95871",n.fillRect(0,0,128,128);for(let o=0;o<128;o+=10){let a=Math.floor(o/20)%2===0;for(let l=0;l<128;l+=8)e.strokeStyle="#efefef",e.lineWidth=2.6,e.beginPath(),e.moveTo(l+1,o+1),e.lineTo(l+4,o+8),e.lineTo(l+7,o+1),e.stroke(),n.strokeStyle=a?"#e39bae":"#cf7088",n.lineWidth=2.5,n.beginPath(),n.moveTo(l+1,o+1),n.lineTo(l+4,o+8),n.lineTo(l+7,o+1),n.stroke()}let i=new pn(t);i.wrapS=i.wrapT=vn,i.repeat.set(7,2),i.colorSpace=Vt;let r=new pn(s);return r.wrapS=r.wrapT=vn,r.repeat.set(7,2),{map:i,bump:r}}function _w(){let s=new ht,{map:e,bump:t}=gw(),n=new rt({map:e,color:16777215,roughness:.95,bumpMap:t,bumpScale:.0045}),i=new K(new Cn(.058,.0115,14,34),n);i.rotation.x=Math.PI/2,i.scale.set(.96,1.12,1),i.castShadow=!0,s.add(i);let r=new K(new Cn(.0585,.0032,8,34),new rt({color:16049127,roughness:.96}));r.rotation.x=Math.PI/2,r.scale.set(.96,1.12,1),r.position.y=-.006,s.add(r);let o=new K(new en(.0135,10,8),n);o.scale.set(1.15,.88,.82),o.position.set(.014,-.015,.06),s.add(o);let a=new ht;a.position.set(.014,-.018,.064);let l=new K(new Pt(.026,.068,.007),n);return l.position.set(0,-.032,.003),l.rotation.x=-.28,a.add(l),s.add(a),{group:s,tailPivot:a}}function xw(){let s=new ht,e=new rt({color:14463060,metalness:.86,roughness:.22}),t=new rt({color:16775408,roughness:.18,metalness:.08}),n=new on({color:13188957,roughness:.14,clearcoat:.8}),i=new K(new Cn(.024,.0038,10,28),e);i.rotation.x=Math.PI/2,i.position.y=.0035,s.add(i);let r=new K(new bt(.022,.024,.006,16),new rt({color:8003896,roughness:.8}));r.position.y=.004,s.add(r);for(let a=0;a<6;a++){let l=a/6*ku,c=a===0?.026:.019,h=new K(new yi(.0068,c,4),e);h.position.set(Math.sin(l)*.023,.006+c*.45,Math.cos(l)*.023),h.rotation.y=l,s.add(h);let u=new K(new en(.0032,8,6),t);u.position.set(Math.sin(l)*.0235,.006+c*.92,Math.cos(l)*.0235),s.add(u)}let o=new K(new Ur(.0046,0),n);return o.position.set(0,.006,.0275),s.add(o),s}function yw(s){let e=null,t={purr:null,meow:null},n={purr:!1,meow:!1},i=null,r=null;function o(){if(!s||!s())return null;try{if(!e){let u=window.AudioContext||window.webkitAudioContext;if(!u)return null;e=new u}return e.state==="suspended"&&e.resume().catch(()=>{}),e}catch{return null}}function a(u,d,f){!f||t[u]||n[u]||(n[u]=!0,(async()=>{for(let p of d)try{let x=await fetch(p);if(!x.ok)continue;let m=await x.arrayBuffer();t[u]=await f.decodeAudioData(m),n[u]=!1;return}catch{}n[u]=!1})())}function l(){if(i&&(clearTimeout(i),i=null),r&&e){try{let u=e.currentTime;r.gain.gain.cancelScheduledValues(u),r.gain.gain.setValueAtTime(Math.max(1e-4,r.gain.gain.value),u),r.gain.gain.exponentialRampToValueAtTime(1e-4,u+.25),r.src.stop(u+.28)}catch{}r=null}}function c(u=2200){let d=o();if(d&&(a("purr",["world-assets/cat_purr.ogg","world-assets/cat_purr.mp3"],d),!(r||!t.purr)))try{let f=d.currentTime,p=d.createGain();p.gain.setValueAtTime(1e-4,f),p.gain.linearRampToValueAtTime(.45,f+.2);let x=d.createBufferSource();x.buffer=t.purr,x.loop=!0,x.connect(p),p.connect(d.destination),x.start(f),r={src:x,gain:p},i=setTimeout(l,u)}catch{}}function h(){let u=o();if(u){if(a("meow",["world-assets/cat_meow.ogg","world-assets/cat_meow.mp3"],u),t.meow)try{let d=u.createGain();d.gain.value=.45;let f=u.createBufferSource();f.buffer=t.meow,f.playbackRate.value=.96+Math.random()*.08,f.connect(d),d.connect(u.destination),f.start(u.currentTime);return}catch{}try{let d=u.currentTime,f=u.createOscillator(),p=u.createGain();f.type="triangle",f.frequency.setValueAtTime(520,d),f.frequency.exponentialRampToValueAtTime(750,d+.14),f.frequency.exponentialRampToValueAtTime(480,d+.48),p.gain.setValueAtTime(1e-4,d),p.gain.linearRampToValueAtTime(.09,d+.06),p.gain.exponentialRampToValueAtTime(1e-4,d+.52),f.connect(p),p.connect(u.destination),f.start(d),f.stop(d+.55)}catch{}}}return{playPurr:c,playMeow:h,preload:()=>{let u=o();u&&(a("purr",["world-assets/cat_purr.ogg","world-assets/cat_purr.mp3"],u),a("meow",["world-assets/cat_meow.ogg","world-assets/cat_meow.mp3"],u))}}}function K_({scene:s,interactive:e,getGroundY:t,initialPos:n,maxAnisotropy:i=4,isAudioEnabled:r}){let o=new ht;n&&o.position.copy(n),o.rotation.y=.25,s.add(o);let a=new ht;a.scale.setScalar(Fp),o.add(a);let l=new K(new Pt(.48,.48,.76),new Qt({visible:!1}));l.position.set(0,.24,0),l.userData={interact:"cat"},o.add(l),e.push(l);let c=mw(),h=[];for(let V=0;V<8;V++){let xe=new bn({map:c,color:V%2===0?"#F9AFC2":"#FFE4AE",transparent:!0,opacity:0,depthWrite:!1}),Ie=new Nn(xe);Ie.scale.set(.11,.11,1),s.add(Ie),h.push({sprite:Ie,mat:xe,age:99,ox:0,oy:0,oz:0,vx:0,phase:V*1.3})}function u(V=5){let xe=Math.min(h.length,V);for(let Ie=0;Ie<xe;Ie++){let Te=h[Ie];Te.ox=o.position.x+(Math.random()-.5)*.28,Te.oy=o.position.y+.42,Te.oz=o.position.z+(Math.random()-.5)*.24,Te.vx=(Math.random()-.5)*.18,Te.age=-Ie*.12}}let d=yw(r),f=new Map,p=[],x=new Map,m=[],_=[],v=null,T=null,E=null,w=null,y=null,g=null,M=0,L=!1,C={value:1},U=new A(0,0,1),P="SIT",N="SIT",F="curious",W=35,G=0,H=0,fe=0,z=!1,se=new A().copy(o.position),Se=new A(.95,2.25,13.9),Ne=1.75,he=Ne,k=2.6+Math.random()*2.2,ie=-1,Me=3.4+Math.random()*3,ae=-1,pe=11.5+Math.random()*6.5,Fe=0,mt=0,Be=0,Xe=0,tt=0,re=new ht;re.visible=!1;let Ce=new rt({color:"#FFE5AD",emissive:"#F8A9B8",emissiveIntensity:1.45,roughness:.22,metalness:.4}),Le=new K(new en(.058,12,10),Ce),Z=new bn({map:c,color:"#FFE4AE",transparent:!0,opacity:.42,depthWrite:!1,blending:tn}),te=new Nn(Z);te.scale.set(.24,.24,1),re.add(Le,te),s.add(re);let be={active:!1,phase:"idle",t:0,dur:.72,from:new A,to:new A};function ne(V=0){return W=Gn(W+V,0,100),W}function He(V){return F=V||"curious",F}let Ke={active:!1,t:0,dur:.62},$={walk:0,sit:1,pet:0,meow:0,wind:0,dance:0,stretch:0,groom:0,jump:0,eat:0,sleep:0},B=V=>{for(let[xe,Ie]of f)if(xe.startsWith(V))return Ie;return null},_t=V=>a.worldToLocal(V.getWorldPosition(ei())),lt=(V,xe)=>{V.position.copy(V.parent.worldToLocal(a.localToWorld(xe.clone()))),V.updateMatrixWorld(!0)},Ee=(V,xe,Ie=0,Te=0)=>{if(!V)return;V.updateWorldMatrix(!0,!1);let it=a.getWorldQuaternion(new Ft),ve=new Ft().setFromEuler(new Li(xe,Ie,Te,"YXZ"));ve.premultiply(it).multiply(it.clone().invert());let Je=V.getWorldQuaternion(new Ft).premultiply(ve);V.quaternion.copy(V.parent.getWorldQuaternion(new Ft).invert().multiply(Je)),V.updateMatrixWorld(!0)},De=(V,xe,Ie=0,Te=0,it=0)=>{if(!V)return;V.updateWorldMatrix(!0,!1);let ve=a.getWorldQuaternion(new Ft).multiply(new Ft().setFromAxisAngle(ei(0,1,0),it)),Je=new Ft().setFromEuler(new Li(xe,Ie,Te,"YXZ"));Je.premultiply(ve).multiply(ve.clone().invert());let Ue=V.getWorldQuaternion(new Ft).premultiply(Je);V.quaternion.copy(V.parent.getWorldQuaternion(new Ft).invert().multiply(Ue)),V.updateMatrixWorld(!0)},xt=(V,xe,Ie)=>{let Te=V.getWorldPosition(ei()),it=xe.getWorldPosition(ei()).sub(Te).normalize(),ve=Ie.clone().sub(Te).normalize();if(it.lengthSq()<1e-6||ve.lengthSq()<1e-6)return;let Je=new Ft().setFromUnitVectors(it,ve).multiply(V.getWorldQuaternion(new Ft));V.quaternion.copy(V.parent.getWorldQuaternion(new Ft).invert().multiply(Je)),V.updateMatrixWorld(!0)},nt=(V,xe,Ie=0)=>{let Te=V.footOffset.length(),it=ei(0,-.022,Te),ve=V.footOffset.clone().lerp(it,Gn(Ie,0,1)).normalize().multiplyScalar(Te),Je=a.localToWorld(xe.clone().sub(ve)),Ue=V.upper.getWorldPosition(ei()),j=V.knee.getWorldPosition(ei()),me=V.ankle.getWorldPosition(ei()),ze=Ue.distanceTo(j),we=j.distanceTo(me),Oe=Je.clone().sub(Ue),$e=Gn(Oe.length(),Math.abs(ze-we)+5e-4,ze+we-5e-4);Oe.normalize();let Et=ei(V.side*.12,0,V.hind?1:-1).transformDirection(a.matrixWorld);Et.addScaledVector(Oe,-Et.dot(Oe)).normalize();let Jt=(ze*ze-we*we+$e*$e)/(2*$e),Zt=Math.sqrt(Math.max(0,ze*ze-Jt*Jt)),Ot=Ue.clone().addScaledVector(Oe,Jt).addScaledVector(Et,Zt);xt(V.upper,V.knee,Ot),xt(V.knee,V.ankle,Ue.clone().addScaledVector(Oe,$e));let xn=new Ft().setFromUnitVectors(V.footOffset.clone().normalize(),ve.clone().normalize()),oe=a.getWorldQuaternion(new Ft).multiply(xn).multiply(V.footQ);V.ankle.quaternion.copy(V.ankle.parent.getWorldQuaternion(new Ft).invert().multiply(oe)),V.ankle.updateMatrixWorld(!0)};function yt(V,xe,Ie,Te,it){let ve=Gn(V,0,1.5),Je=Gn(Ie,0,1.3),Ue=Gn(Te,0,1),j=Gn(it,0,1);if(ve>.001){let Oe=new Ft().setFromAxisAngle(U,ve*.34);["Jaw_M_","LipDn_M_M_","LipDn1_R_L_","LipDn1_R_R_","LipDn2_R_L_","LipDn2_R_R_","LipDn3_R_L_","LipDn3_R_R_"].forEach($e=>{let Et=B($e);if(!Et)return;let Jt=$e.slice(0,-1);_r[Jt]&&Et.position.addScaledVector(_r[Jt],ve),Et.quaternion.premultiply(Oe)}),["LipUp_M_M_","LipUp1_R_L_","LipUp1_R_R_","LipUp2_R_L_","LipUp2_R_R_","LipUp3_R_L_","LipUp3_R_R_"].forEach($e=>{let Et=B($e),Jt=$e.slice(0,-1);Et&&_r[Jt]&&Et.position.addScaledVector(_r[Jt],ve)})}let me=Gn(xe,0,1);me>.001&&["Tongue1_M_M_","Tongue2_M_M_","Tongue3_M_M_"].forEach((Oe,$e)=>{let Et=B(Oe);Et&&(Et.quaternion.premultiply(new Ft().setFromAxisAngle(U,($e===0?.24:.14+$e*.04)*me)),$e===0&&(Et.position.y+=.006*me))});let ze=Gn(Je*1.18+j*.45+Ue*.42,0,1.38),we=Gn(Je*.92+Ue*1.18+j*.25,0,1.45);["EyeLidUp1_R_L","EyeLidUp1_R_R","EyeLidUp2_R_L","EyeLidUp2_R_R"].forEach(Oe=>{let $e=B(Oe+"_");$e&&_r[Oe]&&$e.position.addScaledVector(_r[Oe],ze)}),["EyeLidDn1_R_L","EyeLidDn1_R_R","EyeLidDn2_R_L","EyeLidDn2_R_R"].forEach(Oe=>{let $e=B(Oe+"_");$e&&_r[Oe]&&$e.position.addScaledVector(_r[Oe],we)})}let S=new gr().loadAsync("world-assets/cat_rigged_3d.glb").then(V=>{let xe=V.scene;a.add(xe),xe.traverse(Je=>{if(Je.isBone&&f.set(Je.name,Je),!Je.isMesh)return;Je.castShadow=!0,Je.receiveShadow=!0,Je.frustumCulled=!1;let Ue=Array.isArray(Je.material)?Je.material:[Je.material];for(let j of Ue)j.metalness=0,j.roughness=.88,j.map&&(j.map.anisotropy=Math.min(8,i)),j.onBeforeCompile=me=>{me.uniforms.uCoatGinger=C,me.fragmentShader=`uniform float uCoatGinger;
`+me.fragmentShader,me.fragmentShader=me.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            vec3 rawCol = diffuseColor.rgb;
            float lum = dot(rawCol, vec3(0.2126, 0.7152, 0.0722));
            float eyeMask = smoothstep(0.02, 0.09, rawCol.g - rawCol.r * 0.96) * smoothstep(0.02, 0.14, rawCol.g - rawCol.b);
            float pinkMask = smoothstep(0.09, 0.22, rawCol.r - rawCol.g) * smoothstep(0.06, 0.18, rawCol.r - rawCol.b);
            float preserve = clamp(max(eyeMask, pinkMask), 0.0, 1.0);
            vec3 ginger = vec3(
              pow(max(lum, 0.0001), 0.82) * 1.18 + 0.12,
              pow(max(lum, 0.0001), 0.96) * 0.75 + 0.05,
              pow(max(lum, 0.0001), 1.24) * 0.36 + 0.02
            );
            float belly = smoothstep(0.35, 0.75, lum);
            ginger = mix(ginger, vec3(0.95, 0.84, 0.69), belly * 0.42);
            diffuseColor.rgb = mix(rawCol, clamp(ginger, 0.0, 1.0), uCoatGinger * (1.0 - preserve));`),me.fragmentShader=me.fragmentShader.replace("#include <dithering_fragment>",`vec3 vN = normalize(normal);
            vec3 vV = normalize(vViewPosition);
            float rimF = pow(max(0.0, 1.0 - max(dot(vN, vV), 0.0)), 3.0);
            gl_FragColor.rgb += rimF * 0.26 * vec3(1.0, 0.86, 0.66);
            #include <dithering_fragment>`)},j.customProgramCacheKey=()=>"naba-shared-cat-ginger-v3",j.needsUpdate=!0}),o.updateMatrixWorld(!0),v=B("Root_M_"),T=B("Neck_M_"),E=B("Neck1_M_"),w=B("Head_M_"),_=["Tail0_M_","Tail16_M_","Tail17_M_","Tail18_M_","Tail19_M_","Tail20_M_"].map(B).filter(Boolean),p=[...f.values()].map(Je=>({bone:Je,p:Je.position.clone(),q:Je.quaternion.clone(),s:Je.scale.clone()}));for(let Je of[-1,1])for(let Ue of[!1,!0]){let j=Je===-1?"R_":"L_",me=B((Ue?"Hip_":"Shoulder_")+j),ze=B((Ue?"Knee_":"Elbow_")+j),we=B((Ue?"Ankle_":"Wrist_")+j),Oe=B((Ue?"Toes1_":"Fingers1_")+j);if(!me||!ze||!we||!Oe)continue;let $e=_t(Oe);$e.x=Je*(Ue?.056:.052),$e.y=Ue?.032:.028,$e.z=Ue?-.25:.23,m.push({upper:me,knee:ze,ankle:we,toe:Oe,side:Je,hind:Ue,home:$e,offset:Ue?Je===1?0:.5:Je===1?.25:.75,footOffset:_t(Oe).sub(_t(we)),footQ:a.getWorldQuaternion(new Ft).invert().multiply(we.getWorldQuaternion(new Ft))})}let Ie=B("Ear1_R_L_"),Te=B("Ear1_R_R_"),it=B("Eye_L_"),ve=B("Eye_R_");if(w&&Ie&&Te&&it&&ve){let Je=w.getWorldPosition(ei()),Ue=Ie.getWorldPosition(ei()),j=Te.getWorldPosition(ei()),me=it.getWorldPosition(ei()).add(ve.getWorldPosition(ei())).multiplyScalar(.5),ze=Ue.clone().add(j).multiplyScalar(.5),we=me.sub(Je).normalize();M=Math.atan2(we.x,we.z);let Oe=Ue.clone().sub(j).normalize(),$e=new A().crossVectors(we,Oe).normalize();$e.y<0&&$e.negate();let Et=new A().crossVectors(Oe,$e).normalize(),Jt=new At().makeBasis(Oe,$e,Et),Zt=new ht;Zt.position.copy(w.worldToLocal(ze.addScaledVector($e,.011).addScaledVector(Et,.003)));let Ot=w.getWorldQuaternion(new Ft);Zt.quaternion.copy(Ot.invert().multiply(new Ft().setFromRotationMatrix(Jt)));let xn=w.getWorldScale(ei());if(Zt.scale.set(1/(xn.x||1),1/(xn.y||1),1/(xn.z||1)),Zt.add(xw()),w.add(Zt),T&&E){let oe=_w();g=oe.group,y=oe.tailPivot;let Ge=T.getWorldPosition(ei()),ut=E.getWorldPosition(ei()),ft=Je.sub(Ge).normalize();g.position.copy(E.worldToLocal(ut.addScaledVector(ft,.004)));let Ht=new A().crossVectors(ei(1,0,0),ft).normalize(),kt=new A().crossVectors(ft,Ht).normalize(),Mn=new At().makeBasis(kt,ft,Ht),ti=E.getWorldQuaternion(new Ft);g.quaternion.copy(ti.invert().multiply(new Ft().setFromRotationMatrix(Mn)));let Mi=E.getWorldScale(ei());g.scale.set(1/(Mi.x||1),1/(Mi.y||1),1/(Mi.z||1)),E.add(g)}}return L=!0,!0}).catch(V=>(console.warn("3D cat failed to load:",V),!1));function J(V){P=V,G=0,V==="PETTING"&&(F="affectionate",ne(6),d.playPurr(2800),u(5)),V==="MEOW"&&d.playMeow(),V==="JUMP"&&(Ke.active=!0,Ke.t=0,u(4)),V==="DANCE"&&(F="joyful",u(6))}function Ae(V,xe="SIT",Ie=null,Te=Ne){V&&(se.copy(V),N=xe,he=Te,Ie&&Se.copy(Ie),z=!0,P="WALK",G=0)}function Re(V,xe=null){V&&(F="curious",d.playMeow(),Ke.active=!0,Ke.t=0,u(4),Ae(V,"MEOW",xe))}function ke(){z=!1,be.active=!1,re.visible=!1,J("PETTING")}function Ye(V=null){F="playful",ne(7);let xe=o.position.clone(),Ie=t?t(xe.x,xe.z):xe.y;xe.y=Ie+.14;let Te;if(V)Te=V.clone();else{let it=o.rotation.y+(Math.random()-.5)*1.1,ve=1.15+Math.random()*.45;Te=new A(Gn(xe.x+Math.sin(it)*ve,-4.1,4.1),0,Gn(xe.z+Math.cos(it)*ve,-14.8,11.4))}return Te.y=(t?t(Te.x,Te.z):0)+.06,be.active=!0,be.phase="toss",be.t=0,be.from.copy(xe),be.to.copy(Te),re.position.copy(xe),re.visible=!0,d.playMeow(),Ke.active=!0,Ke.t=0,u(4),Ae(Te,"DANCE",Te,1.35),Te}function ge(){z=!1,be.active=!1,re.visible=!1,F="affectionate",ne(8),d.playPurr(3e3),u(6),J("EAT")}function ue(V,xe=null){F="cozy",be.active=!1,re.visible=!1,V?Ae(V,"SLEEP",xe,1.25):J("SLEEP")}function Ze(){z=!1,F="awed",J("WIND_BLOWN")}function Pe(){z=!1,F="joyful",ne(5),J("DANCE")}function O(V){V&&Se.copy(V)}function de(V){if(h.forEach(q=>{if(q.age<2.8){if(q.age+=V,q.age>0){let Y=q.age/2.8;q.sprite.position.set(q.ox+q.vx*Y+Math.sin(H*3+q.phase)*.08*Y,q.oy+Y*.85,q.oz+Math.cos(H*2.2+q.phase)*.06*Y),q.mat.opacity=Math.sin(Y*Math.PI)*.94;let ee=.095+Math.sin(Y*Math.PI)*.05;q.sprite.scale.set(ee,ee,1)}}else q.mat.opacity=0}),be.active)if(be.phase==="toss"){be.t+=V/be.dur;let q=Math.min(1,be.t);re.position.lerpVectors(be.from,be.to,q),re.position.y+=Math.abs(Math.sin(q*Math.PI*1.5))*.42*(1-q*.35),Le.rotation.y+=V*5,q>=1&&(be.phase="rest",re.position.copy(be.to))}else re.position.y=be.to.y+Math.sin(H*6)*.025,Le.rotation.y+=V*3;if(!L)return;if(H+=V,G+=V,P==="PETTING"&&G>3.6&&J("SIT"),P==="MEOW"&&G>2&&J("SIT"),P==="WIND_BLOWN"&&G>2&&J("DANCE"),P==="DANCE"&&G>4.2&&J("SIT"),P==="STRETCH"&&G>4.4&&J("SIT"),P==="GROOM"&&G>3.8&&J("SIT"),P==="EAT"&&G>5&&J("SIT"),P==="SLEEP"&&G>9.5&&J("STRETCH"),!z&&P==="SIT"&&H>=pe){pe=H+11+Math.random()*7;let q=Math.random();q<.34?J("STRETCH"):q<.68?J("GROOM"):q<.88?J("JUMP"):J("SLEEP")}Ke.active&&(Ke.t+=V/Ke.dur,Ke.t>=1&&(Ke.active=!1,P==="JUMP"&&J("SIT")));let xe=!1;if(z){let q=se.x-o.position.x,Y=se.z-o.position.z,ee=Math.hypot(q,Y);if(ee>.08){xe=!0;let qe=Math.atan2(q,Y),ct=Math.atan2(Math.sin(qe-o.rotation.y),Math.cos(qe-o.rotation.y));o.rotation.y+=ct*(1-Math.exp(-7.5*V));let je=Math.min(ee,he*V);o.position.x+=q/ee*je,o.position.z+=Y/ee*je,fe+=je/(.21*Fp/.72)}else z=!1,be.active&&(be.active=!1,re.visible=!1,Ke.active=!0,Ke.t=0,u(6)),J(N)}else if(Se&&P!=="SLEEP"){let q=Se.x-o.position.x,Y=Se.z-o.position.z;if(q*q+Y*Y>.04){let ee=Math.atan2(q,Y),qe=Math.atan2(Math.sin(ee-o.rotation.y),Math.cos(ee-o.rotation.y));o.rotation.y+=qe*(1-Math.exp(-3.8*V))}}let Ie=Ke.active?Math.sin(Gn(Ke.t,0,1)*Math.PI)*.24:0;if(t){let q=t(o.position.x,o.position.z)+Ie;o.position.y=oi(o.position.y,q,Ke.active?22:12,V)}let Te=7.2;$.walk=oi($.walk,xe?1:0,Te,V),$.sit=oi($.sit,P==="SIT"||P==="GROOM"?1:0,Te,V),$.pet=oi($.pet,P==="PETTING"?1:0,Te,V),$.meow=oi($.meow,P==="MEOW"?1:0,12,V),$.wind=oi($.wind,P==="WIND_BLOWN"?1:0,Te,V),$.dance=oi($.dance,P==="DANCE"?1:0,Te,V),$.stretch=oi($.stretch,P==="STRETCH"?1:0,5.5,V),$.groom=oi($.groom,P==="GROOM"?1:0,6.2,V),$.jump=oi($.jump,Ke.active?1:0,12,V),$.eat=oi($.eat,P==="EAT"?1:0,6.2,V),$.sleep=oi($.sleep,P==="SLEEP"?1:0,3.8,V);for(let q of p)q.bone.position.copy(q.p),q.bone.quaternion.copy(q.q),q.bone.scale.copy(q.s);a.position.set(0,0,0),a.rotation.set(0,0,0),o.updateMatrixWorld(!0),H>=k&&ie<0&&(ie=0,k=H+2.6+Math.random()*2.5);let it=0;ie>=0&&(ie+=V/.16,ie>=1?ie=-1:it=Math.sin(ie*Math.PI)),H>=Me&&ae<0&&(ae=0,Me=H+3.2+Math.random()*3);let ve=ae>=0?(ae+=V/.24,ae>=1?(ae=-1,0):Math.sin(ae*Math.PI*2)*.22):0,Je=G%4/4,Ue=$.stretch*Math.sin(Gn(Je/.85,0,1)*Math.PI),j=$.stretch*Math.max(0,Math.sin(Gn((Je-.18)/.45,0,1)*Math.PI)),me=Math.sin(H*7.8)*.5+.5,ze=Math.max(0,Math.sin(H*9.5)),we=Math.sin(H*6.8)*.5+.5,Oe=H*7.2,$e=Math.abs(Math.sin(Oe))*$.dance,Et=Math.sin(Oe*.5)*$.dance,Jt=$.sleep>.3?1.65:2.3,Zt=$.sleep>.3?.0085:.004,Ot=Math.sin(H*Jt)*Zt;if(v){let q=_t(v);q.y-=$.sleep*.255+$.sit*.22+$.wind*.08+$.eat*.04,q.y-=Ue*.025,q.y+=Ot+Math.sin(fe*ku*2)*.009*$.walk+$e*.055,lt(v,q);let Y=Ke.active?1-2*Gn(Ke.t,0,1):0,ee=-$.sit*.36+$.sleep*.05+Ue*.34+$.eat*.08-$.jump*Y*.32,qe=Math.sin(fe*ku)*.025*$.walk+$.sleep*-.04+Et*.09;Ee(v,ee,$.sleep*.14,qe)}["RootPart1_M_","RootPart2_M_","Spine1_M_","Spine2_M_","Spine3_M_"].forEach((q,Y)=>{let ee=B(q),qe=Ot*1.6*(Y===2||Y===3?1:.4),ct=-$.sit*.02+Ue*(Y<2?.04:.09)+$.meow*-.055+$.eat*.045+$.sleep*.03-qe+$.pet*-.035,je=$.sleep*.075+Math.sin(fe*ku-Y*.4)*.02*$.walk+Et*.05;Ee(ee,ct,je,0)});let xn=$.sleep*(.14+.075*5),oe=$.sit*.26+$.eat*(.5+me*.08)+$.groom*(.34+we*.08)+$.sleep*.56+Ue*-.26+$.pet*-.14+$.wind*.22+Math.sin(H*.8)*.02,Ge=-M*.55+$.sleep*.2+$.groom*.18+Et*.12;De(T,oe*.65,Ge*.6,0,xn),De(E,oe*.42,Ge*.4,$.pet*.12,xn+Ge*.6);let ut=$.sit*.14+$.eat*(.26+me*.12)+$.groom*(.28+we*.12)+$.sleep*.3+Ue*-.18+$.pet*(-.12+Math.sin(H*3.8)*.06)+$.meow*-.16,ft=-M*.48+$.sleep*.18+Et*-.16,Ht=$.pet*.18+Et*.15+$.sleep*-.22;De(w,ut,ft,Ht,xn+Ge);let kt=Gn($.sleep+$.sit*.78,0,1),Mn=[-1.04,-.25,-.55,-.12,.42,0];_.forEach((q,Y)=>{let ee=($.pet*-.11+Ue*-.14+$.wind*.24)*(1-kt)+(Mn[Y]||0)*kt;Ee(q,ee,0,0)}),_.forEach((q,Y)=>{let ee=Math.sin(H*($.pet>.3||$.dance>.3?4.8:1.55)-Y*.48);Ee(q,0,ee*(.08+$.pet*.14+$.dance*.18)-$.sit*.2,0)});let ti=$.wind*.55,Mi=$.meow*-.16+$.pet*.1+$.eat*.08;Ee(B("Ear1_R_L_"),-ti+Mi,ve*-.9,-$.wind*.2),Ee(B("Ear1_R_R_"),-ti+Mi,ve*.8,$.wind*.2);let ns=Gn($.sit*.5+$.sleep*.85,0,1);for(let q of m){let Y=q.home.clone(),ee=pw(fe+q.offset);if(Y.z+=ee.z*$.walk,Y.y+=ee.lift*$.walk,q.hind)Y.x+=q.side*($.sit*.025+$.sleep*.03),Y.z+=$.sit*.08+$.sleep*.1;else if(Y.z-=$.sit*.045,$.stretch>.02&&(Y.z+=Ue*.16,Y.y-=Ue*.015),$.groom>.02&&q.side===1&&(Y.y+=$.groom*(.14+we*.05),Y.z+=$.groom*.08,Y.x-=$.groom*.03),$.dance>.02){let qe=Math.max(0,Math.sin(Oe+(q.side===1?0:Math.PI)));Y.y+=$.dance*qe*.14,Y.z+=$.dance*qe*.08}nt(q,Y,q.hind?ns:$.sleep*.72)}let Es=Math.max($.meow*(.95*Math.sin(Gn(G/.85,0,1)*Math.PI)),j*1.15,$.eat*me*.42),pt=Math.max(j*.75,$.eat*ze*.65,$.groom*we*.55),Lt=Math.max(it,$.wind*.48,$.sleep*1,j*.7),b=Gn($.pet*1+$.dance*.88+$.groom*.35+$.eat*.4,0,1);Fe=oi(Fe,Es,14,V),mt=oi(mt,pt,14,V),Be=oi(Be,Lt,18,V),Xe=oi(Xe,b,10,V),tt=oi(tt,$.wind*.4,10,V),yt(Fe,mt,Be,Xe,tt),y&&g&&(y.rotation.z=Math.sin(H*2.5)*.06+Et*.35,y.rotation.x=$.wind*.95+$.walk*.25);let X=1-Math.exp(-20*V);for(let q of p){let Y=x.get(q.bone);Y&&(q.bone.quaternion.slerpQuaternions(Y.q,q.bone.quaternion.clone(),X),q.bone.position.lerpVectors(Y.p,q.bone.position,X)),x.set(q.bone,{p:q.bone.position.clone(),q:q.bone.quaternion.clone()})}o.updateMatrixWorld(!0)}return{ready:S,root:o,isLoaded:()=>L,setState:J,walkTo:Ae,guideTo:Re,pet:ke,playWithStarToy:Ye,feedTreat:ge,cozyRest:ue,setMood:He,getMood:()=>F,getAffection:()=>W,addAffection:ne,celebrate:Pe,spawnHearts:u,reactToWind:Ze,lookAt:O,preloadAudio:()=>d.preload(),update:de,getPosition:()=>o.position.clone(),getState:()=>P,getDebugInfo:()=>({loaded:L,state:P,mood:F,affection:W,walking:z,scale:Fp,boneCount:f.size,pos:o.position.toArray().map(V=>Number(V.toFixed(2)))})}}var ku,Fp,ei,Gn,dw,oi,fw,_r,J_=fn(()=>{Fn();Hu();ku=Math.PI*2,Fp=1.05,ei=(s=0,e=0,t=0)=>new A(s,e,t),Gn=(s,e,t)=>s<e?e:s>t?t:s,dw=(s,e,t)=>s+(e-s)*t,oi=(s,e,t,n)=>dw(s,e,1-Math.exp(-t*n)),fw=s=>{let e=Gn(s,0,1);return e*e*(3-2*e)};_r={Jaw_M:new A(-.0019,-.004,0),LipDn_M_M:new A(-.0211,-.0031,0),LipDn1_R_L:new A(-.0182,-.0033,0),LipDn1_R_R:new A(-.0178,-.0035,0),LipDn2_R_L:new A(-.0158,-.0035,0),LipDn2_R_R:new A(-.0158,-.0035,0),LipDn3_R_L:new A(-.0138,-.0031,0),LipDn3_R_R:new A(-.0138,-.0031,0),LipUp_M_M:new A(.0018,-3e-4,0),LipUp1_R_L:new A(.0016,2e-4,0),LipUp1_R_R:new A(.0016,2e-4,0),LipUp2_R_L:new A(.0016,-2e-4,0),LipUp2_R_R:new A(.0016,-2e-4,0),LipUp3_R_L:new A(.0038,-2e-4,0),LipUp3_R_R:new A(.0042,-2e-4,0),EyeLidUp1_R_L:new A(-.0044,9e-4,-5e-4),EyeLidUp1_R_R:new A(-.0042,9e-4,-5e-4),EyeLidUp2_R_L:new A(-.0036,.0034,-4e-4),EyeLidUp2_R_R:new A(-.0034,.0033,-4e-4),EyeLidDn1_R_L:new A(.0058,.0034,0),EyeLidDn1_R_R:new A(.0058,.0034,0),EyeLidDn2_R_L:new A(.0112,.0028,4e-4),EyeLidDn2_R_R:new A(.0116,.0026,4e-4)}});function Mw(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,128,128);let n=t.createRadialGradient(64,68,4,64,68,56);n.addColorStop(0,"rgba(255, 232, 168, 0.85)"),n.addColorStop(.55,"rgba(244, 198, 112, 0.25)"),n.addColorStop(1,"rgba(244, 198, 112, 0)"),t.fillStyle=n,t.fillRect(0,0,128,128),t.fillStyle="rgba(255, 240, 192, 0.96)",t.beginPath(),t.ellipse(64,78,22,18,0,0,Math.PI*2),t.fill(),[[38,48,10,13,-.35],[56,36,9,13,-.12],[74,36,9,13,.12],[90,49,10,13,.35]].forEach(([r,o,a,l,c])=>{t.save(),t.translate(r,o),t.rotate(c),t.beginPath(),t.ellipse(0,0,a,l,0,0,Math.PI*2),t.fill(),t.restore()});let i=new pn(e);return i.colorSpace=Vt,i}function Ew(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d");t.clearRect(0,0,64,64),t.fillStyle="#FFE9B5",t.strokeStyle="#FFE9B5",t.lineWidth=4,t.lineCap="round",t.beginPath(),t.ellipse(24,46,9,7,-.35,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(31,44),t.lineTo(31,14),t.quadraticCurveTo(46,18,44,30),t.stroke();let n=new pn(e);return n.colorSpace=Vt,n}function vw(){let s=[new le(.001,-.135),new le(.012,-.11),new le(.022,-.075),new le(.036,-.03),new le(.044,.022),new le(.045,.056),new le(.036,.092),new le(.019,.118),new le(.001,.13)],e=new Ns(s,24);return e.rotateX(Math.PI/2),e.scale(.68,.9,1),e.computeVertexNormals(),e}function Tw(){let s=new mn(.088,.118,4,4);s.translate(0,-.059,0);let e=s.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=Math.max(0,-e.getY(t))/.118,r=.55+Math.pow(i,.75)*.85,o=Math.pow(Math.min(1,Math.abs(n)/.044),1.4)*i*.025;e.setX(t,n*r),e.setY(t,e.getY(t)+o),e.setZ(t,Math.sin(i*Math.PI)*.012*Math.sign(n))}return s.computeVertexNormals(),s}function Sw(){let s=new mn(.072,.044,3,2);s.translate(.036,0,0);let e=s.attributes.position;for(let t=0;t<e.count;t++){let n=Math.max(0,e.getX(t))/.072,i=e.getY(t);e.setY(t,i*(.45+Math.sin(n*Math.PI*.85)*.92)),e.setZ(t,-Math.pow(n,1.4)*.016)}return s.computeVertexNormals(),s}function ww(){let s=new mn(.11,.036,4,1);s.translate(0,.018,0);let e=s.attributes.position;for(let t=0;t<e.count;t++){let n=et.clamp((e.getX(t)+.055)/.11,0,1);e.setY(t,e.getY(t)*(.35+Math.sin(n*Math.PI)*.82))}return s.computeVertexNormals(),s}function $_(s,e=.72,t=[.98,.95,.89]){let n=s.geometry?.attributes?.color;if(n){for(let i=0;i<n.count;i++){let r=n.getX(i),o=n.getY(i),a=n.getZ(i);n.setXYZ(i,et.lerp(r,t[0],e),et.lerp(o,t[1],e),et.lerp(a,t[2],e))}n.needsUpdate=!0}s.material=new rt({vertexColors:!!n,color:n?"#FFFFFF":new _e(t[0],t[1],t[2]),emissive:"#EDE0CA",emissiveIntensity:.26,roughness:.5,metalness:.06}),s.castShadow=!0,s.receiveShadow=!0}function j_({scene:s,interactive:e,preset:t,glowTex:n,sparkleTex:i,getGroundY:r}){let o=new A,a=new A,l=new _e,c=new gr,h=T_(),u=vw(),d=Tw(),f=Sw(),p=ww(),x=new bt(.0014,6e-4,.028,4),m=new en(.0052,6,6),_=new Qt({color:"#141216"}),v=["#F3A26A","#FBF5EA","#EC8D96","#F2CC7C"],T=[];for(let Z=0;Z<4;Z++){let te=new ht,be=new rt({map:h,color:v[Z],emissive:v[Z],emissiveIntensity:.24,roughness:.28,metalness:.08}),ne=new rt({color:"#FFF8F0",emissive:v[Z],emissiveIntensity:.18,roughness:.35,transparent:!0,opacity:.78,side:Wt}),He=new K(u,be),Ke=new K(p,ne);Ke.rotation.y=Math.PI/2,Ke.position.set(0,.032,.005);let $=new ht;$.position.set(0,0,-.118);let B=new K(d,ne);B.rotation.x=Math.PI/2,B.rotation.y=Math.PI/2,$.add(B);let _t=new K(f,ne);_t.rotation.x=-Math.PI/2,_t.position.set(.028,-.006,.042),_t.rotation.z=-.32;let lt=_t.clone();lt.scale.x=-1,lt.position.x=-.028,lt.rotation.z=.32;let Ee=new K(m,_);Ee.position.set(.022,.012,.092);let De=Ee.clone();De.position.x=-.022;let xt=new K(x,ne);xt.position.set(.016,-.004,.125),xt.rotation.set(.6,0,-.65);let nt=xt.clone();nt.position.x=-.016,nt.rotation.z=.65,te.add(He,Ke,$,_t,lt,Ee,De,xt,nt),te.scale.setScalar(.96+Z%2*.24),s.add(te),T.push({group:te,tailPivot:$,pL:_t,pR:lt,angle:Z/4*Math.PI*2,rx:.5+Z%3*.33,rz:.44+(Z+1)%3*.31,speed:.36+Z*.08,phase:Z*1.9,dir:Z%2===0?1:-1})}let E=null,w=0,y=new ht;y.position.copy(Ms[0]),y.rotation.y=-.85,s.add(y);let g=new K(new en(.46,10,8),new Qt({visible:!1}));g.position.set(0,.18,0),g.userData={interact:"bird"},y.add(g),e.push(g);let M=null,L=null,C=!1;c.loadAsync("world-assets/models/bird/Parrot.glb").then(Z=>{let te=Z.scene;te.traverse(B=>{B.isMesh&&$_(B,.72,[.99,.96,.9])});let be=new Kn().setFromObject(te),ne=new A,He=new A;be.getSize(ne),be.getCenter(He);let $=.68/Math.max(ne.x,ne.y,ne.z,.001);te.scale.setScalar($),te.position.set(-He.x*$,-be.min.y*$,-He.z*$),y.add(te),Z.animations&&Z.animations.length>0&&(M=new Xo(te),L=M.clipAction(Z.animations[0]),L.play(),M.timeScale=.08),C=!0}).catch(Z=>console.warn("Parrot.glb skipped:",Z?.message||Z));let U=new ht;s.add(U);let P=null,N=!1;c.loadAsync("world-assets/models/bird/Stork.glb").then(Z=>{let te=Z.scene;te.traverse(B=>{B.isMesh&&$_(B,.8,[.97,.95,.99])});let be=new Kn().setFromObject(te),ne=new A,He=new A;be.getSize(ne),be.getCenter(He);let $=2.2/Math.max(ne.x,ne.z,.001);te.scale.setScalar($),te.position.set(-He.x*$,-He.y*$,-He.z*$),U.add(te),Z.animations&&Z.animations.length>0&&(P=new Xo(te),P.clipAction(Z.animations[0]).play(),P.timeScale=.85),N=!0}).catch(Z=>console.warn("Stork.glb skipped:",Z?.message||Z));let F=Ew(),W=[];for(let Z=0;Z<6;Z++){let te=new bn({map:F,color:Z%2===0?"#FFE8B4":"#F8C4D2",transparent:!0,opacity:0,depthWrite:!1}),be=new Nn(te);be.scale.set(.18,.18,1),s.add(be),W.push({sprite:be,mat:te,age:99,ox:0,oy:0,oz:0,phase:Z*1.1})}let G=0,H={active:!1,t:0,dur:4.2,from:Ms[0].clone(),to:Ms[1].clone()},fe=new ht,z=new A(-1.85,.58,8.55);fe.position.copy(z);let se=new rt({color:"#FFF4D0",emissive:new _e(t.fireflyColor),emissiveIntensity:2.2,roughness:.2}),Se=new K(new en(.032,12,10),se),Ne=new bn({map:i||n,color:new _e(t.fireflyColor),transparent:!0,opacity:.65,depthWrite:!1,blending:tn}),he=new Nn(Ne);he.scale.set(.42,.42,1),fe.add(Se,he);let k=[],ie=new en(.0085,6,6);for(let Z=0;Z<8;Z++){let te=new K(ie,se);te.userData={angle:Z/8*Math.PI*2,rad:.08+Z%3*.045,speed:1.9+Z*.22},fe.add(te),k.push(te)}s.add(fe);let Me=Mw(),ae=new mn(.18,.18);ae.rotateX(-Math.PI/2);let pe=[];for(let Z=0;Z<7;Z++){let te=new Qt({map:Me,color:"#FFE6AC",transparent:!0,opacity:0,depthWrite:!1,blending:tn}),be=new K(ae,te);be.visible=!1,s.add(be),pe.push({mesh:be,mat:te,age:99,delay:Z*.18})}function Fe(Z,te){if(!Z||!te)return;let be=te.x-Z.x,ne=te.z-Z.z,He=Math.max(.01,Math.hypot(be,ne)),Ke=-ne/He,$=be/He,B=Math.atan2(be,ne);pe.forEach((_t,lt)=>{let Ee=(lt+1)/(pe.length+1),De=et.lerp(Z.x,te.x,Ee)+Ke*(lt%2===0?.09:-.09),xt=et.lerp(Z.z,te.z,Ee)+$*(lt%2===0?.09:-.09),nt=(r?r(De,xt):0)+.025;_t.mesh.position.set(De,nt,xt),_t.mesh.rotation.y=B,_t.mesh.visible=!0,_t.age=0,_t.delay=lt*.22,_t.mat.opacity=0})}function mt(){W.forEach((Z,te)=>{Z.ox=y.position.x+(Math.random()-.5)*.28,Z.oy=y.position.y+.24,Z.oz=y.position.z+(Math.random()-.5)*.28,Z.age=-te*.22})}function Be(Z){if(!Z)return;E=E||new A,E.copy(Z),E.y=xr.y;let te=E.x-xr.x,be=E.z-xr.z,ne=Math.hypot(te,be);ne>1.28&&(E.x=xr.x+te/ne*1.28,E.z=xr.z+be/ne*1.28),w=6.5}function Xe(Z,te=!1){let be=((Number(Z)||0)%Ms.length+Ms.length)%Ms.length;if(!(be===G&&!H.active&&!te)){if(G=be,te){H.active=!1,y.position.copy(Ms[be]),M&&(M.timeScale=.08);return}H.from.copy(y.position),H.to.copy(Ms[be]),H.t=0,H.active=!0,mt()}}function tt(){mt(),!H.active&&Xe((G+1)%Ms.length,!1)}function re(Z){Z&&(Array.isArray(Z)?z.set(Z[0],Z[1],Z[2]):z.copy(Z))}function Ce(Z,te=1){l.set(Z.fireflyColor),se.emissive.lerp(l,te),Ne.color.lerp(l,te)}function Le(Z,te){if(w>0&&(w=Math.max(0,w-te)),T.forEach((ne,He)=>{let Ke=Z*ne.speed*ne.dir+ne.angle,$=xr.x+Math.cos(Ke)*ne.rx,B=xr.z+Math.sin(Ke*.92)*ne.rz;if(w>0&&E&&He<2){let xt=Math.min(1,w/1.8)*.72;$=et.lerp($,E.x+(He===0?.14:-.14),xt),B=et.lerp(B,E.z+(He===0?.08:-.1),xt)}a.set($,xr.y,B),o.copy(ne.group.position),ne.group.position.lengthSq()<.01?ne.group.position.copy(a):ne.group.position.lerp(a,1-Math.exp(-2.1*te));let _t=ne.group.position.x-o.x,lt=ne.group.position.z-o.z;_t*_t+lt*lt>1e-7&&(ne.group.rotation.y=Math.atan2(_t,lt));let Ee=w>0&&He<2?9:5.2,De=Math.sin(Z*Ee+ne.phase);ne.tailPivot.rotation.y=De*.42,ne.pL.rotation.z=-.32+De*.16,ne.pR.rotation.z=.32-De*.16}),H.active){H.t+=te/H.dur;let ne=Math.min(1,H.t),He=ne*ne*(3-2*ne);o.lerpVectors(H.from,H.to,He),o.y+=Math.sin(ne*Math.PI)*2.6,o.x+=Math.sin(ne*Math.PI*2)*.9,y.position.copy(o);let Ke=H.to.x-H.from.x,$=H.to.z-H.from.z;y.rotation.y=Math.atan2(Ke,$),M&&(M.timeScale=1.65),ne>=1&&(H.active=!1,y.position.copy(H.to),M&&(M.timeScale=.08),mt())}else{let ne=G===0?-.85:G===1?.45:.72;y.rotation.y=ne+Math.sin(Z*.75)*.24,y.position.y=Ms[G].y+Math.sin(Z*2.1)*.01,M&&(M.timeScale=.08)}if(M&&M.update(te),N){let ne=Z*.22,He=Math.sin(ne)*9,Ke=-19+Math.sin(ne*2)*4,$=6+Math.cos(ne*1.5)*.8;U.position.set(He,$,Ke);let B=Math.cos(ne)*9,_t=Math.cos(ne*2)*8;U.rotation.y=Math.atan2(B,_t),U.rotation.z=Math.cos(ne*2)*.14,P&&P.update(te)}W.forEach(ne=>{if(ne.age<3.8){if(ne.age+=te,ne.age>0){let He=ne.age/3.8;ne.sprite.position.set(ne.ox+Math.sin(Z*2.4+ne.phase)*.22*He,ne.oy+He*1.15,ne.oz+Math.cos(Z*2+ne.phase)*.14*He),ne.mat.opacity=Math.sin(He*Math.PI)*.94}}else ne.mat.opacity=0}),pe.forEach(ne=>{if(ne.age<6.2){ne.age+=te;let He=ne.age-ne.delay;if(He<0)ne.mat.opacity=0;else if(He<4.4){let Ke=He/4.4;ne.mat.opacity=Math.sin(Math.min(1,Ke*3.2)*Math.PI*.5)*Math.max(0,1-Ke)*.88}else ne.mat.opacity=0,ne.mesh.visible=!1}}),a.set(z.x+Math.sin(Z*1.1)*.12,z.y+Math.sin(Z*1.7)*.08,z.z+Math.cos(Z*.9)*.12),fe.position.lerp(a,1-Math.exp(-2.6*te));let be=.38+.12*Math.sin(Z*3.2);he.scale.setScalar(be),Ne.opacity=.5+.14*Math.sin(Z*3.2),k.forEach((ne,He)=>{let Ke=ne.userData,$=Z*Ke.speed+Ke.angle;ne.position.set(Math.cos($)*Ke.rad,Math.sin(Z*2.3+He)*.05,Math.sin($)*Ke.rad)})}return{update:Le,setPreset:Ce,attractKoiToPondPoint:Be,hopBird:tt,flyBirdToPerch:Xe,showPawTrail:Fe,setGuideTarget:re,getBirdPosition:()=>y.position.clone(),getGuidePosition:()=>fe.position.clone(),getDebugInfo:()=>({parrotLoaded:C,storkLoaded:N,birdPerch:G})}}var xr,Ms,Q_=fn(()=>{Fn();Hu();Nu();xr=new A(-3.2,-.035,8.9),Ms=[new A(1.48,.72,8.6),new A(-.72,1.15,-7.85),new A(-.88,1.52,-16.8)]});function Up(s,e=1){let t=s.getContext("2d"),n=s.width;t.clearRect(0,0,n,n);let i=t.createRadialGradient(n/2,n/2,20,n/2,n/2,n*.72);i.addColorStop(0,"#FCF6E9"),i.addColorStop(.72,"#EFE0C4"),i.addColorStop(1,"#DCC49E"),t.fillStyle=i,t.fillRect(0,0,n,n),t.strokeStyle="rgba(168, 122, 48, 0.75)",t.lineWidth=4,t.strokeRect(20,20,n-40,n-40),t.lineWidth=1.4,t.strokeRect(30,30,n-60,n-60);let r=n/2,o=n/2;t.save(),t.strokeStyle="rgba(176, 132, 58, 0.40)",t.lineWidth=1.4,t.beginPath(),t.arc(r,o,n*.4,0,Math.PI*2*Math.min(1,e*1.4)),t.stroke(),t.setLineDash([4,6]),t.beginPath(),t.arc(r,o,n*.16,0,Math.PI*2*Math.min(1,e*1.25)),t.stroke(),t.setLineDash([]),t.fillStyle="rgba(196, 148, 62, 0.72)",t.beginPath(),t.arc(r,o,18,0,Math.PI*2),t.fill(),t.fillStyle="#F7ECDA",t.beginPath(),t.arc(r+6,o-4,15,0,Math.PI*2),t.fill(),e>.12&&(t.globalAlpha=Math.min(1,(e-.12)*2.2),t.fillStyle="#8F6320",t.font='bold 24px "Amiri", "Noto Naskh Arabic", Georgia, serif',t.textAlign="center",t.fillText("\u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0627\u0642 \u2014 \u0661/\u0661/\u0662\u0660\u0662\u0667",r,n-48)),t.restore();let a=0;Bp.forEach(h=>{a+=h.links.length});let l=e*a,c=0;Bp.forEach(h=>{h.links.forEach(([u,d])=>{let f=et.clamp(l-c,0,1);if(c++,f<=0)return;let p=h.stars[u],x=h.stars[d],m=p[0]*n,_=p[1]*n,v=m+(x[0]*n-m)*f,T=_+(x[1]*n-_)*f;t.strokeStyle="rgba(186, 130, 38, 0.85)",t.lineWidth=1.9,t.beginPath(),t.moveTo(m,_),t.lineTo(v,T),t.stroke()}),h.stars.forEach(([u,d],f)=>{if(e<.08+f*.03)return;let p=u*n,x=d*n;t.fillStyle="#D99E36",t.beginPath(),t.arc(p,x,f===0?4.8:3.4,0,Math.PI*2),t.fill(),t.fillStyle="#FFF9E8",t.beginPath(),t.arc(p,x,1.7,0,Math.PI*2),t.fill()})})}function ex(s,e=4.6,t=24){let n=document.createElement("canvas");n.width=320,n.height=64;let i=n.getContext("2d");i.clearRect(0,0,320,64),i.font=`600 ${t}px "Amiri", "Noto Naskh Arabic", Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.direction="rtl",i.shadowColor="rgba(10, 8, 6, 0.90)",i.shadowBlur=8,i.fillStyle="#F6E2B8",i.fillText(s,160,32);let r=new pn(n);r.colorSpace=Vt;let o=new bn({map:r,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!0}),a=new Nn(o);return a.scale.set(e,e*.2,1),{sprite:a,mat:o}}function bw(s){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,"#FFE4A8"),n.addColorStop(.55,"#FFD382"),n.addColorStop(1,"#F2AE52"),t.fillStyle=n,t.fillRect(0,0,512,256),t.fillStyle="rgba(130, 74, 24, 0.55)",t.fillRect(0,12,512,6),t.fillRect(0,238,512,6);let i=(s||"").trim().slice(0,88);t.fillStyle="#3C1E0B",t.font='bold 28px "Amiri", "Vazirmatn", Georgia, serif',t.textAlign="center",t.textBaseline="middle",t.direction="rtl";let r=i.split(/\s+/),o=[],a="";for(let h of r){let u=a?a+" "+h:h;t.measureText(u).width>220&&a?(o.push(a),a=h):a=u}a&&o.push(a);let l=o.slice(0,3);[128,384].forEach(h=>{let u=128-(l.length-1)*34/2;l.forEach((d,f)=>t.fillText(d,h,u+f*34))});let c=new pn(e);return c.colorSpace=Vt,c}function Rw(){let s=new ht,e=new rt({color:"#FFF9EE",emissive:"#FFE4A8",emissiveIntensity:.72,roughness:.52,metalness:.05,flatShading:!0,side:Wt}),t=new Ur(.11,0);t.scale(.95,.58,1.55);let n=new K(t,e),i=new K(new yi(.036,.22,4),e);i.position.set(0,.11,.18),i.rotation.x=.68;let r=new K(new yi(.022,.09,3),e);r.position.set(0,.175,.28),r.rotation.x=1.9;let o=new K(new yi(.038,.24,4),e);o.position.set(0,.1,-.2),o.rotation.x=-.82;let a=new qt,l=new Float32Array([0,0,.12,0,0,-.1,.42,.06,-.02]);a.setAttribute("position",new jt(l,3)),a.computeVertexNormals();let c=new ht;c.position.set(.06,.02,0),c.add(new K(a,e));let h=new ht;h.position.set(-.06,.02,0);let u=new K(a,e);return u.scale.x=-1,h.add(u),s.add(n,i,r,o,c,h),s.scale.setScalar(1.35),{group:s,wLPivot:h,wRPivot:c,paperMat:e}}function tx({scene:s,interactive:e,preset:t,glowTex:n,sparkleTex:i,consoleTopAnchor:r,onStarIgnite:o}){let a=new _e,l=new A(0,1,0),c=i||n,h=new ht;h.position.copy(r),h.rotation.y=-.55;let u=new rt({color:new _e(t.envelopeColor),roughness:.85,metalness:.08}),d=new rt({color:new _e(t.cakeFoil),metalness:.84,roughness:.24}),f=new K(new Pt(.38,.048,.3),u);f.position.y=.024,f.castShadow=!0,f.receiveShadow=!0,h.add(f);let p=document.createElement("canvas");p.width=512,p.height=512,Up(p,.08);let x=new pn(p);x.colorSpace=Vt;let m=new rt({map:x,emissive:"#FFD982",emissiveMap:x,emissiveIntensity:.16,roughness:.72}),_=new K(new mn(.34,.26),m);_.rotation.x=-Math.PI/2,_.position.y=.05,h.add(_);let v=new ht;v.position.set(-.19,.052,0);let T=new K(new Pt(.38,.014,.3),u);T.position.set(.19,.007,0),T.castShadow=!0;let E=new K(new Cn(.055,.006,8,24),d);E.rotation.x=Math.PI/2,E.position.set(.19,.016,0),v.add(T,E),h.add(v);let w=new si("#FFD480",0,2.8,1.8);w.position.set(0,.38,0),h.add(w);let y=new K(new Pt(.92,.56,.78),new Qt({visible:!1}));y.position.y=.16,y.userData={interact:"starmap"},h.add(y),e.push(y),s.add(h);let g=new Qt({map:x,color:"#FFE6AA",transparent:!0,opacity:0,blending:ur,depthWrite:!1,side:Wt,fog:!1}),M=new K(new mn(.36,.28),g);M.visible=!1,s.add(M);let L=60,C=new Float32Array(L*3),U=new qt;U.setAttribute("position",new jt(C,3));let P=new xi({map:c,color:"#FFE8B0",size:.34,transparent:!0,opacity:0,depthWrite:!1,blending:tn,fog:!1,toneMapped:!0}),N=new pi(U,P);N.frustumCulled=!1,s.add(N);let F=Array.from({length:L},(j,me)=>({angle:me/L*Math.PI*6,rad:.15+me%7*.24,lag:me/L*.55,endX:-6+me*19%100/100*18,endY:6.5+me*31%100/100*11,endZ:-20-me*13%100/100*12})),W=new ht,G=new A(11,22,-46).normalize(),H=new A().crossVectors(l,G).normalize(),fe=new A().crossVectors(G,H).normalize(),z=(j,me)=>{let ze=(j-.5)*.58,we=(.5-me)*.44+.02;return G.clone().addScaledVector(H,ze).addScaledVector(fe,we).normalize().multiplyScalar(39)},se=new Qt({color:"#F4D68E",transparent:!0,opacity:.72,depthWrite:!1,fog:!1,toneMapped:!0}),Se=new Qt({color:"#EAD096",transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!0}),Ne=new bt(.018,.018,1,5,1,!0);Ne.translate(0,.5,0);let he=[],k=[],ie=[],Me=0;Bp.forEach(j=>{let me=j.stars.map(([we,Oe])=>z(we,Oe)),ze=new A;if(me.forEach((we,Oe)=>{ze.add(we);let $e=new bn({map:c,color:Oe===0?"#FFF7DF":"#FBE4B4",transparent:!0,opacity:0,blending:tn,depthWrite:!1,fog:!1,toneMapped:!0}),Et=new Nn($e);Et.position.copy(we);let Jt=Oe===0?1.05:.68;Et.scale.set(Jt,Jt,1),W.add(Et),he.push({sprite:Et,mat:$e,baseScale:Jt,index:Me++,phase:Oe*1.1})}),ze.divideScalar(me.length),j.links.forEach(([we,Oe])=>{let $e=me[we],Et=me[Oe],Jt=new A().subVectors(Et,$e),Zt=Jt.length();if(Zt<.01)return;let Ot=new K(Ne,se);Ot.position.copy($e),Ot.quaternion.setFromUnitVectors(l,Jt.normalize()),Ot.scale.set(1,.001,1),Ot.visible=!1,W.add(Ot),k.push({mesh:Ot,len:Zt})}),j.ar){let{sprite:we,mat:Oe}=ex(j.ar,4.4,24);we.position.copy(ze).addScaledVector(fe,-1.65),W.add(we),ie.push(Oe)}});let ae=(j,me,ze)=>{let we=[];for(let Oe=0;Oe<64;Oe++){let $e=Oe/64*Math.PI*2;we.push(z(.5+Math.cos($e)*j,.5+Math.sin($e)*me))}return new K(new ar(new Ds(we,!0),72,ze,5,!0),Se)};W.add(ae(.16,.24,.016)),W.add(ae(.39,.42,.014));let pe=ex("\u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0627\u0642 \u2014 \u0661/\u0661/\u0662\u0660\u0662\u0667",7.4,26);pe.sprite.position.copy(z(.5,.85)),W.add(pe.sprite),ie.push(pe.mat),s.add(W);let Fe="closed",mt=0,Be=-1,Xe=0,tt=0,re=0,Ce=!1,Le=0,Z=!1,te=new ht;s.add(te);let be=document.createElement("canvas");be.width=16,be.height=64;let ne=be.getContext("2d"),He=ne.createLinearGradient(0,0,0,64);He.addColorStop(0,"rgba(255,255,255,0.98)"),He.addColorStop(.22,"rgba(255,255,255,0.58)"),He.addColorStop(.65,"rgba(255,255,255,0.14)"),He.addColorStop(1,"rgba(255,255,255,0.0)"),ne.fillStyle=He,ne.fillRect(0,0,16,64);let Ke=new pn(be),$=new bt(.045,.004,4.4,5,1,!0);$.translate(0,-2.2,0);let B=new en(2.4,8,8),_t=new Qt({visible:!1}),lt=[];for(let j=0;j<4;j++){let me=new ht;me.visible=!1;let ze=new bn({map:c,color:"#FFF6DE",transparent:!0,opacity:0,blending:tn,depthWrite:!1,fog:!1,toneMapped:!0}),we=new Nn(ze);we.scale.set(1.05,1.05,1);let Oe=new Qt({color:"#F8DC9E",alphaMap:Ke,transparent:!0,opacity:0,blending:tn,depthWrite:!1,fog:!1,side:Wt,toneMapped:!0}),$e=new K($,Oe),Et=new K(B,_t);Et.userData={interact:"meteor",idx:j},e.push(Et),me.add(we,$e,Et),te.add(me),lt.push({group:me,head:we,headMat:ze,tail:$e,tailMat:Oe,active:!1,age:0,dur:2.2,from:new A,to:new A,dir:new A})}let Ee=24,De=new Float32Array(Ee*3),xt=new qt;xt.setAttribute("position",new jt(De,3));let nt=new xi({map:c,color:"#FFE0BA",size:.72,transparent:!0,opacity:0,blending:tn,depthWrite:!1,fog:!1,toneMapped:!0}),yt=new pi(xt,nt);yt.frustumCulled=!1,s.add(yt);let I=Array.from({length:Ee},(j,me)=>{let ze=me/Ee*Math.PI*2,we=2+me%4*1.1;return[Math.cos(ze)*we,Math.sin(ze)*we,Math.sin(me*2.1)*.8]}),S=new A,J=99,Ae=0,Re=4.2;function ke(j=null,me=null,ze=2.4){let we=lt.find(Oe=>!Oe.active)||lt[0];if(j&&me)we.from.copy(j),we.to.copy(me);else{let Oe=-12+Math.random()*14,$e=17+Math.random()*5,Et=-28-Math.random()*8;we.from.set(Oe,$e,Et),we.to.set(Oe+13+Math.random()*7,$e-7.5-Math.random()*3.5,Et-2)}return we.dir.subVectors(we.to,we.from).normalize(),we.tail.quaternion.setFromUnitVectors(l,we.dir),we.age=0,we.dur=ze,we.active=!0,we.group.position.copy(we.from),we.group.visible=!0,we.headMat.opacity=0,we.tailMat.opacity=0,we}function Ye(j=3){for(let me=0;me<j;me++)setTimeout(()=>{ke(new A(-10+me*4.5,19.5+me%2*2,-30-me*2),new A(6+me*4,10.5+me%2*1.5,-32-me*2),2.6+me*.25)},me*520)}function ge(j){let me=lt[j];return!me||!me.active?!1:(S.copy(me.group.position),J=0,me.active=!1,me.group.visible=!1,me.headMat.opacity=0,me.tailMat.opacity=0,!0)}function ue(){let j=ke(new A(-3.5,17.8,-29),new A(9.5,10.2,-31),3.8);j.age=1.35;let me=j.age/j.dur;j.group.position.lerpVectors(j.from,j.to,me),j.headMat.opacity=1,j.tailMat.opacity=.85}function Ze(j,me=!1){Ce=!!j,me&&(Le=Ce?1:0)}function Pe(j){Z=!!j,Z&&(Re=Math.min(Re,Ae+2))}function O(){mt=performance.now(),Be=-1,Xe=0,tt=0,re=0;let j=Fe==="sky";return he.forEach(me=>{me.mat.opacity=0,me.sprite.scale.setScalar(.01)}),k.forEach(me=>{me.mesh.visible=!1,me.mesh.scale.y=.001}),ie.forEach(me=>{me.opacity=0}),Se.opacity=0,Fe="playing",j?"replay":"start"}function de(){M.visible=!1,g.opacity=0,P.opacity=0,Fe==="playing"&&(Fe="sky",v.rotation.z=2.15,w.intensity=.85,Be<1&&(Be=1,Up(p,1),x.needsUpdate=!0),m.emissiveIntensity=.92,he.forEach(j=>{j.mat.opacity=.95,j.sprite.scale.set(j.baseScale,j.baseScale,1)}),k.forEach(j=>{j.mesh.visible=!0,j.mesh.scale.y=j.len}),re=.72,tt=1)}function V(j){j&&h.position.copy(j)}let xe=[],Ie=new en(.016,6,6),Te=new Qt({color:"#FFE08A",transparent:!0,opacity:.85,blending:tn,depthWrite:!1});function it(j){s.remove(j.group),j.disposables&&j.disposables.forEach(me=>{me&&me.dispose&&me.dispose()})}function ve({text:j,mode:me="lantern",startPos:ze}){for(;xe.length>=12;)it(xe.shift());let we=ze?ze.clone():new A((Math.random()-.5)*2.2,1.85,-8.8),Oe=new ht;Oe.position.copy(we);let $e=[],Et=null;if(me==="crane")Et=Rw(),Oe.add(Et.group),$e.push(Et.paperMat);else{let Zt=bw(j),Ot=new bt(.25,.18,.52,14,1,!0),xn=new rt({map:Zt,emissive:"#FFD07A",emissiveMap:Zt,emissiveIntensity:1.05,roughness:.65,transparent:!0,opacity:.96,side:Wt}),oe=new K(Ot,xn),Ge=new K(new Cn(.18,.014,6,16),new rt({color:"#4A2C1A",roughness:.8}));Ge.rotation.x=Math.PI/2,Ge.position.y=-.25;let ut=new bn({map:n,color:"#FFD07A",transparent:!0,opacity:.34,depthWrite:!1,blending:tn}),ft=new Nn(ut);ft.scale.set(1.25,1.25,1),Oe.add(oe,Ge,ft),$e.push(Zt,Ot,xn,ut)}let Jt=[];for(let Zt=0;Zt<8;Zt++){let Ot=new K(Ie,Te);Ot.position.set((Math.random()-.5)*.28,-.18-Zt*.12,(Math.random()-.5)*.28),Oe.add(Ot),Jt.push({mesh:Ot,phase:Zt*.9})}s.add(Oe),xe.push({group:Oe,mode:me,crane:Et,trail:Jt,disposables:$e,start:we.clone(),age:0,phase:Math.random()*Math.PI*2})}function Je(j,me=1){a.set(j.envelopeColor),u.color.lerp(a,me),a.set(j.cakeFoil),d.color.lerp(a,me)}function Ue(j,me){if(Fe==="playing"){let ze=Math.max(0,(performance.now()-mt)/1e3),we=et.clamp(ze/1.6,0,1),Oe=we*we*(3-2*we);v.rotation.z=Oe*2.15,w.intensity=Oe*1.35;let $e=et.clamp((ze-1.1)/2.7,0,1);if((Math.abs($e-Be)>.03||$e===1&&Be!==1)&&(Be=$e,Up(p,$e),x.needsUpdate=!0),m.emissiveIntensity=.16+$e*.78,ze>=3.6&&ze<6.45){let Ge=et.clamp((ze-3.6)/2.6,0,1),ut=Ge*Ge*(3-2*Ge);M.visible=Ge<.85,M.position.set(et.lerp(h.position.x,4.2,ut),et.lerp(h.position.y+.08,7.2,ut),et.lerp(h.position.z,-14,ut)),M.rotation.set(et.lerp(-Math.PI/2,-.32,ut),et.lerp(h.rotation.y,0,ut),0),M.scale.setScalar(1+ut*1.4),g.opacity=Math.sin(Math.min(1,Ge/.85)*Math.PI)*.62;let ft=U.attributes.position.array;for(let Ht=0;Ht<L;Ht++){let kt=F[Ht],Mn=et.clamp((ze-3.7-kt.lag)/2,0,1),ti=kt.rad*(1+Mn*3.5)*Math.sin(Mn*Math.PI);ft[Ht*3]=et.lerp(h.position.x,kt.endX,Mn)+Math.cos(kt.angle+Mn*5)*ti,ft[Ht*3+1]=et.lerp(h.position.y+.14,kt.endY,Mn),ft[Ht*3+2]=et.lerp(h.position.z,kt.endZ,Mn)+Math.sin(kt.angle+Mn*5)*ti}U.attributes.position.needsUpdate=!0,P.opacity=Math.sin(et.clamp((ze-3.6)/2.85,0,1)*Math.PI)*.9}else M.visible=!1,g.opacity=0,P.opacity=0;let Et=et.clamp((ze-5.6)/3.8,0,1),Jt=he.length,Zt=Math.floor(Et*Jt+.001);Zt>Xe&&(o&&Xe%2===0&&o(Xe),Xe=Zt),he.forEach((Ge,ut)=>{let ft=et.clamp((Et*Jt-ut)*1.4,0,1),Ht=ft*ft*(3-2*ft),kt=.88+.12*Math.sin(j*2.8+Ge.phase);Ge.mat.opacity=Ht*.95*kt;let Mn=Ge.baseScale*(.25+Ht*.75+Math.sin(ft*Math.PI)*.25);Ge.sprite.scale.set(Mn,Mn,1)});let Ot=et.clamp((ze-9)/3.8,0,1),xn=k.length;k.forEach((Ge,ut)=>{let ft=et.clamp(Ot*xn-ut,0,1);ft>.001?(Ge.mesh.visible=!0,Ge.mesh.scale.y=Math.max(.001,Ge.len*ft)):Ge.mesh.visible=!1}),re=Ot>0?.72:0,tt=et.clamp((ze-12.2)/2.3,0,1),ze>=14.55&&(M.visible=!1,g.opacity=0,P.opacity=0,Fe="sky",re=.72,tt=1,ke()),se.opacity=re,Se.opacity=tt*.18;let oe=tt*.86;for(let Ge=0;Ge<ie.length;Ge++)ie[Ge].opacity=oe}else if(Fe==="sky"){v.rotation.z=et.lerp(v.rotation.z,2.15,1-Math.exp(-3*me)),w.intensity=.85+Math.sin(j*1.6)*.14,re=.66+Math.sin(j*.9)*.06,tt=et.lerp(tt,.95,1-Math.exp(-2.5*me)),he.forEach(we=>{let Oe=.85+.15*Math.sin(j*2.4+we.phase);we.mat.opacity=Oe,we.sprite.scale.set(we.baseScale,we.baseScale,1)}),se.opacity=re,Se.opacity=tt*.18;let ze=tt*.86;for(let we=0;we<ie.length;we++)ie[we].opacity=ze}else if(Le+=((Ce?1:0)-Le)*(1-Math.exp(-2.2*me)),Le>.008){he.forEach(Oe=>{let $e=.82+.18*Math.sin(j*2.1+Oe.phase);Oe.mat.opacity=.58*Le*$e,Oe.sprite.scale.set(Oe.baseScale*.88,Oe.baseScale*.88,1)}),k.forEach(Oe=>{Oe.mesh.visible=!0,Oe.mesh.scale.y=Oe.len}),se.opacity=.36*Le,Se.opacity=.11*Le;let we=.58*Le;for(let Oe=0;Oe<ie.length;Oe++)ie[Oe].opacity=we}else{se.opacity=0,Se.opacity=0;for(let we=0;we<ie.length;we++)ie[we].opacity=0}if(Ae+=me,Ae>=Re&&(lt.reduce((Oe,$e)=>Oe+($e.active?1:0),0)<(Z?2:1)&&ke(),Re=Ae+(Z?3.2+Math.random()*2.2:5.4+Math.random()*3)),lt.forEach(ze=>{if(!ze.active)return;ze.age+=me;let we=ze.age/ze.dur;if(we>=1){ze.active=!1,ze.group.visible=!1,ze.headMat.opacity=0,ze.tailMat.opacity=0;return}ze.group.position.lerpVectors(ze.from,ze.to,we);let Oe=Math.sin(we*Math.PI);ze.headMat.opacity=Math.min(1,Oe*1.45),ze.tailMat.opacity=Oe*.78}),J<1.6){J+=me;let ze=J/1.6,we=xt.attributes.position.array;for(let Oe=0;Oe<Ee;Oe++){let $e=I[Oe];we[Oe*3]=S.x+$e[0]*ze,we[Oe*3+1]=S.y+$e[1]*ze-ze*ze*1.6,we[Oe*3+2]=S.z+$e[2]*ze}xt.attributes.position.needsUpdate=!0,nt.opacity=Math.max(0,1-ze)*.96}else nt.opacity=0;for(let ze=xe.length-1;ze>=0;ze--){let we=xe[ze];if(we.age+=me,we.mode==="crane"&&we.crane){let Oe=Math.min(2.6,.55+we.age*.28),$e=we.age*.58+we.phase;we.group.position.x=we.start.x+Math.sin($e)*Oe,we.group.position.y=we.start.y+we.age*.48,we.group.position.z=we.start.z-we.age*.5+(Math.cos($e)-1)*.55,we.group.rotation.y=Math.atan2(Math.cos($e)*Oe,-.5-Math.sin($e)*.55);let Et=Math.sin(j*7.2+we.phase)*.72;we.crane.wRPivot.rotation.z=Et,we.crane.wLPivot.rotation.z=-Et}else we.group.position.x+=Math.sin(j*.45+we.phase)*.18*me,we.group.position.y+=.42*me,we.group.position.z-=.28*me,we.group.rotation.y+=.12*me;we.trail.forEach(Oe=>{let $e=(j*.95+Oe.phase)%1;Oe.mesh.position.y=-.18-$e*.75,Oe.mesh.scale.setScalar(1-$e*.65)}),we.group.position.y>32&&(it(we),xe.splice(ze,1))}}return{update:Ue,setPreset:Je,syncConsoleAnchor:V,triggerStarMap:O,finishRisingPaper:de,setAmbientSkyPreview:Ze,setSanctuaryMode:Pe,spawnShootingStar:ke,triggerMeteorShower:Ye,catchMeteor:ge,debugSpawnHeroMeteor:ue,isStarMapOpen:()=>Fe!=="closed",getStarMapState:()=>Fe,getActiveMeteorCount:()=>lt.filter(j=>j.active).length,launchWish:ve}}var Bp,nx=fn(()=>{Fn();Bp=[{name:"Orion",ar:"\u0627\u0644\u062C\u0628\u0651\u0627\u0631",stars:[[.18,.24],[.27,.26],[.2,.35],[.23,.34],[.26,.33],[.18,.45],[.28,.44]],links:[[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[5,6]]},{name:"Pleiades",ar:"\u0627\u0644\u062B\u0631\u064A\u0651\u0627",stars:[[.33,.14],[.35,.12],[.38,.14],[.37,.18],[.32,.18],[.4,.16]],links:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,5]]},{name:"Sirius",ar:"\u0627\u0644\u0634\u0639\u0631\u0649",stars:[[.27,.61],[.33,.68],[.23,.72]],links:[[0,1],[0,2],[1,2]]},{name:"Cassiopeia",ar:"\u0630\u0627\u062A \u0627\u0644\u0643\u0631\u0633\u064A",stars:[[.66,.22],[.7,.16],[.75,.23],[.79,.15],[.84,.21]],links:[[0,1],[1,2],[2,3],[3,4]]},{name:"UrsaMajor",ar:"\u0627\u0644\u062F\u0628 \u0627\u0644\u0623\u0643\u0628\u0631",stars:[[.67,.56],[.72,.59],[.76,.62],[.79,.67],[.86,.68],[.85,.74],[.78,.73]],links:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]}]});function Aw(s="\u0646\u0628\u0623",e=6.8,t=3.4,n=460){let o=document.createElement("canvas");o.width=512,o.height=256;let a=o.getContext("2d");a.clearRect(0,0,512,256),a.fillStyle="#FFFFFF",a.textAlign="center",a.textBaseline="middle",a.direction="rtl",a.font='bold 162px "Amiri", "Noto Naskh Arabic", "FreeSerif", "DejaVu Sans", Georgia, serif',a.fillText(s,512/2,256/2+6);let l=a.getImageData(0,0,512,256).data,c=[];for(let w=0;w<256;w+=3)for(let y=0;y<512;y+=3)l[(w*512+y)*4+3]>128&&c.push([y,w]);if(c.length<40)for(let w=0;w<160;w++){let y=w/160*Math.PI*2;c.push([512/2+Math.cos(y)*140,256/2+Math.sin(y)*60])}let h=512,u=0,d=256,f=0;for(let w=0;w<c.length;w++){let[y,g]=c[w];y<h&&(h=y),y>u&&(u=y),g<d&&(d=g),g>f&&(f=g)}let p=Math.max(1,u-h),x=Math.max(1,f-d),m=Math.min(e/p,t/x),_=(h+u)*.5,v=(d+f)*.5,T=[],E=Math.max(1,c.length/n);for(let w=0;w<c.length&&T.length<n;w+=E){let[y,g]=c[Math.floor(w)];T.push([(y-_)*m,(v-g)*m,Math.sin(w*1.7)*.1])}return T}function ix({scene:s,glowTex:e,sparkleTex:t,onBurstAudio:n,onNameFormed:i}){let r=new ht;s.add(r);let o=t||e,a=new si("#FFE2B0",0,32,1.4);a.position.set(0,7.8,-17.5),r.add(a);let c=[{launchAt:0,flightDur:1.35,from:[-4.4,.8,-16.8],apex:[-4.2,7.2,-18.4],count:140,color:ai[0],color2:ai[2]},{launchAt:1.5,flightDur:1.35,from:[4.2,.8,-16.6],apex:[4,7.6,-18.2],count:140,color:ai[1],color2:ai[2]},{launchAt:3.1,flightDur:1.3,from:[-2.2,.8,-17.2],apex:[-2.4,9.2,-19],count:140,color:ai[4],color2:ai[0]},{launchAt:4.7,flightDur:1.25,from:[2.8,.8,-17],apex:[2.9,8.8,-18.6],count:140,color:ai[3],color2:ai[1]},{launchAt:8.4,flightDur:1.3,from:[-5.6,.8,-17],apex:[-5.4,8.2,-18.5],count:130,color:ai[0],color2:ai[1]},{launchAt:11.4,flightDur:1.3,from:[5.6,.8,-17],apex:[5.4,8.4,-18.5],count:130,color:ai[0],color2:ai[2]}].map(ae=>{let pe=new Float32Array(66),Fe=new qt;Fe.setAttribute("position",new jt(pe,3));let mt=new xi({map:e,color:"#FFE5B4",size:.42,transparent:!0,opacity:0,depthWrite:!1,blending:tn,fog:!1}),Be=new pi(Fe,mt);Be.frustumCulled=!1,r.add(Be);let Xe=ae.count,tt=new Float32Array(Xe*3),re=new Float32Array(Xe*3),Ce=[],Le=[];for(let ne=0;ne<Xe;ne++){let He=Math.acos(1-2*(ne+.5)/Xe),Ke=Math.PI*(1+Math.sqrt(5))*ne,$=2.6+(Math.sin(ne*12.9898)*.5+.5)*2.2;Ce.push([Math.sin(He)*Math.cos(Ke)*$,Math.cos(He)*$,Math.sin(He)*Math.sin(Ke)*$*.72]),Le.push((Math.sin(ne*78.233)*.5+.5)*Math.PI*2);let B=ne%3===0?ae.color2:ae.color;re[ne*3]=B.r,re[ne*3+1]=B.g,re[ne*3+2]=B.b}let Z=new qt;Z.setAttribute("position",new jt(tt,3)),Z.setAttribute("color",new jt(re,3));let te=new xi({map:o,size:.52,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:tn,fog:!1,toneMapped:!0}),be=new pi(Z,te);return be.frustumCulled=!1,r.add(be),{spec:ae,rocketGeo:Fe,rocketMat:mt,rocketPts:Be,geo:Z,mat:te,pts:be,vel:Ce,seeds:Le,burstPlayed:!1}}),h=[0,7.8,-18.2],u=5.6,d=1.6,f=u+d,p=Aw("\u0646\u0628\u0623",7,3.6,460),x=p.length,m=new Float32Array(78),_=new qt;_.setAttribute("position",new jt(m,3));let v=new xi({map:e,color:"#FFEBC4",size:.5,transparent:!0,opacity:0,depthWrite:!1,blending:tn,fog:!1}),T=new pi(_,v);T.frustumCulled=!1,r.add(T);let E=new Float32Array(x*3),w=new Float32Array(x*3),y=new Float32Array(x);for(let ae=0;ae<x;ae++){let pe=ae/Math.max(1,x-1),Fe=pe<.35?ai[0]:pe<.72?ai[1]:ai[2];w[ae*3]=Fe.r,w[ae*3+1]=Fe.g,w[ae*3+2]=Fe.b,y[ae]=ae*.6180339%1}let g=new qt;g.setAttribute("position",new jt(E,3)),g.setAttribute("color",new jt(w,3));let M=new xi({map:o,size:.56,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:tn,fog:!1,toneMapped:!0}),L=new pi(g,M);L.frustumCulled=!1,r.add(L);let C=96,U=new Float32Array(C*3),P=new Float32Array(C*3),N=[];for(let ae=0;ae<C;ae++){let pe=ae/C*Math.PI*2,Fe=2.8+ae%5*.85;N.push([Math.cos(pe)*Fe*1.4,Math.sin(pe)*Fe*.85,Math.sin(ae*3.1)*.6]);let mt=ae%2===0?ai[0]:ai[1];P[ae*3]=mt.r,P[ae*3+1]=mt.g,P[ae*3+2]=mt.b}let F=new qt;F.setAttribute("position",new jt(U,3)),F.setAttribute("color",new jt(P,3));let W=new xi({map:e,size:.36,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:tn,fog:!1}),G=new pi(F,W);G.frustumCulled=!1,r.add(G);let H=!1,fe=0,z=!1,se=!1,Se="idle",Ne=0;function he(){c.forEach(ae=>{ae.rocketMat.opacity=0,ae.mat.opacity=0,ae.burstPlayed=!1}),v.opacity=0,M.opacity=0,W.opacity=0,a.intensity=0,z=!1,se=!1}function k(){he(),H=!0,fe=performance.now(),Se="launching",Ne=0}function ie(ae){if(!H)return;let pe=Math.max(0,(performance.now()-fe)/1e3);Ne=pe;let Fe=0;c.forEach(Be=>{let Xe=Be.spec,tt=pe-Xe.launchAt;if(tt<0){Be.rocketMat.opacity=0,Be.mat.opacity=0;return}if(tt<Xe.flightDur){let Ce=tt/Xe.flightDur,Le=1-Math.pow(Math.max(0,1-Ce),1.8),Z=Be.rocketGeo.attributes.position.array;for(let te=0;te<22;te++){let be=te*.018,ne=Math.max(0,Ce-be),He=1-Math.pow(Math.max(0,1-ne),1.8);Z[te*3]=et.lerp(Xe.from[0],Xe.apex[0],ne)+Math.sin(te*4.1+ae*10)*.03,Z[te*3+1]=et.lerp(Xe.from[1],Xe.apex[1],He),Z[te*3+2]=et.lerp(Xe.from[2],Xe.apex[2],ne)}Be.rocketGeo.attributes.position.needsUpdate=!0,Be.rocketMat.opacity=.85*Math.sin(Math.min(1,Ce)*Math.PI),Be.mat.opacity=0;return}Be.rocketMat.opacity=0,Be.burstPlayed||(Be.burstPlayed=!0,n&&n(!1));let re=tt-Xe.flightDur;if(re<4.2){let Ce=1-Math.exp(-re*1.15),Le=Be.geo.attributes.position.array;for(let be=0;be<Xe.count;be++){let ne=Be.vel[be];Le[be*3]=Xe.apex[0]+ne[0]*Ce*.96,Le[be*3+1]=Xe.apex[1]+ne[1]*Ce*.96-re*re*.24,Le[be*3+2]=Xe.apex[2]+ne[2]*Ce*.96}Be.geo.attributes.position.needsUpdate=!0;let Z=Math.max(0,1-re/4.2),te=.84+.16*Math.sin(ae*14+Xe.launchAt*7);Be.mat.opacity=Z*Z*.95*te,re<.55&&(Fe=Math.max(Fe,(1-re/.55)*3))}else Be.mat.opacity=0});let mt=pe-u;if(mt>=0&&mt<d){Se="hero_launch";let Be=mt/d,Xe=_.attributes.position.array;for(let tt=0;tt<26;tt++){let re=Math.max(0,Be-tt*.015),Ce=1-Math.pow(Math.max(0,1-re),1.85);Xe[tt*3]=Math.sin(ae*14+tt*.5)*.04,Xe[tt*3+1]=et.lerp(.8,h[1],Ce),Xe[tt*3+2]=h[2]}_.attributes.position.needsUpdate=!0,v.opacity=.95,M.opacity=0,W.opacity=0}else if(pe>=f){v.opacity=0,z||(z=!0,n&&n(!0));let Be=pe-f;Be>=.75&&!se&&(se=!0,i&&i()),Be<.7&&(Fe=Math.max(Fe,(1-Be/.7)*3.8));let Xe=g.attributes.position.array,tt=F.attributes.position.array;if(Be<14.6){Be<1.4?Se="hero_forming":Be<11.4?Se="hero_holding":Se="hero_cascading";let re=1-Math.pow(Math.max(0,1-Math.min(1,Be/1.4)),3),Ce=Math.max(0,Be-11.4),Le=Be<11.4?1:Math.max(0,1-Ce/3.2);for(let te=0;te<x;te++){let be=p[te],ne=y[te],He=1+Math.sin(ae*2+ne*6.28)*.016,Ke=Math.sin(ae*2.8+ne*12)*.045,$=Ce*Ce*(.36+ne*.45),B=Ce*Math.sin(ne*20+ae*1.2)*.35;Xe[te*3]=h[0]+be[0]*re*He+B,Xe[te*3+1]=h[1]+be[1]*re*He+Ke-$,Xe[te*3+2]=h[2]+be[2]*re}g.attributes.position.needsUpdate=!0,M.opacity=Math.min(1,Be*3.2)*Le*(.88+.12*Math.sin(ae*10));let Z=1-Math.exp(-Be*.85);for(let te=0;te<C;te++){let be=N[te];tt[te*3]=h[0]+be[0]*Z,tt[te*3+1]=h[1]+be[1]*Z-Be*Be*.06,tt[te*3+2]=h[2]+be[2]*Z}F.attributes.position.needsUpdate=!0,W.opacity=Math.max(0,1-Be/4.8)*.72}else M.opacity=0,W.opacity=0,H=!1,Se="done"}a.intensity=Fe}function Me(ae=9.6){he(),H=!0,fe=performance.now()-Math.max(0,Number(ae)||0)*1e3,ie(0)}return{launch:k,debugSeek:Me,update:ie,isActive:()=>H,getPhase:()=>Se,getDebugInfo:()=>({active:H,phase:Se,time:Number(Ne.toFixed(2)),namePoints:x})}}var ai,sx=fn(()=>{Fn();ai=[new _e("#F9DF9B"),new _e("#F6B3C2"),new _e("#FFF7EA"),new _e("#EAC6A8"),new _e("#E3C8F4")]});function Vp(s){return String(s).replace(/\d/g,e=>Cw[Number(e)])}var Op,la,$r,Xs,zu,Gu,r2,Hp,kp,zp,yr,Gp,Hl,Ln,Cw,Wp=fn(()=>{Op={date:"\u0644\u064A\u0644\u0629 \u0661 / \u0661 / \u0662\u0660\u0662\u0667",prelude:"\u062D\u064A\u0646 \u062A\u0647\u062F\u0623 \u0627\u0644\u062F\u0646\u064A\u0627 \u0639\u0646\u062F \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644\u2026",greeting:"\u0646\u0628\u0623",subtitle:"\u062B\u0645\u0629 \u0639\u0627\u0644\u0645\u064C \u0623\u064F\u0648\u0642\u062F \u0646\u0648\u0631\u0647 \u0644\u0623\u062C\u0644\u0643\u0650 \u0648\u062D\u062F\u0643\u0650",whisper:"\u0644\u0627 \u062A\u062A\u0639\u062C\u0644\u064A\u2026 \u062E\u0630\u064A \u0646\u0641\u0633\u0627\u064B \u0647\u0627\u062F\u0626\u0627\u064B\u060C \u0641\u0643\u0644 \u062E\u0637\u0648\u0629\u064D \u0647\u0646\u0627 \u062A\u062D\u0645\u0644 \u0644\u0643\u0650 \u0634\u0639\u0648\u0631\u0627\u064B \u0645\u062E\u062A\u0644\u0641\u0627\u064B.",loadingBtn:"\u062A\u064F\u0636\u0627\u0621 \u0627\u0644\u0646\u062C\u0648\u0645 \u0627\u0644\u0622\u0646\u2026",enterBtn:"\u0627\u0641\u062A\u062D\u064A \u0628\u0627\u0628 \u0627\u0644\u0644\u064A\u0644\u0629"},la=["\u0631\u0642\u0635\u0629 \u0627\u0644\u0642\u0645\u0631","\u0646\u062C\u0648\u0645 \u0643\u0627\u0646\u0648\u0646","\u0648\u0631\u062F\u0629 \u0646\u0628\u0623"],$r=[{badge:"\u0632\u0647\u0631\u0629 \u0627\u0644\u0644\u0648\u062A\u0633 \u0627\u0644\u0623\u0648\u0644\u0649 \u2022 \u0661 \u0645\u0646 \u0663",title:"\u062F\u0641\u0621 \u062D\u0636\u0648\u0631\u0643\u0650",body:"\u0641\u064A \u0632\u062D\u0645\u0629 \u0627\u0644\u0623\u064A\u0627\u0645\u060C \u062B\u0645\u0629 \u0623\u0634\u062E\u0627\u0635 \u062D\u0636\u0648\u0631\u0647\u0645 \u0648\u062D\u062F\u0647 \u064A\u0631\u062A\u0651\u0628 \u0627\u0644\u0642\u0644\u0628 \u0648\u064A\u0645\u0646\u062D\u0647 \u0647\u062F\u0648\u0621\u0627\u064B \u064A\u0634\u0628\u0647 \u0644\u064A\u0644\u0629\u064B \u0635\u0627\u0641\u064A\u0629. \u0623\u0646\u062A\u0650 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u0646\u0648\u0639 \u0627\u0644\u0646\u0627\u062F\u0631 \u064A\u0627 \u0646\u0628\u0623\u061B \u0648\u062C\u0648\u062F\u0643\u0650 \u064A\u062A\u0631\u0643 \u0623\u062B\u0631\u0627\u064B \u062F\u0627\u0641\u0626\u0627\u064B \u0641\u064A \u0643\u0644 \u0645\u0643\u0627\u0646 \u062A\u0645\u0631\u0651\u064A\u0646 \u0628\u0647."},{badge:"\u0632\u0647\u0631\u0629 \u0627\u0644\u0644\u0648\u062A\u0633 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u2022 \u0662 \u0645\u0646 \u0663",title:"\u0623\u0635\u0627\u0644\u062A\u0643\u0650 \u0648\u0631\u0642\u062A\u0643\u0650",body:"\u0631\u0642\u062A\u0643\u0650 \u0648\u0623\u0635\u0627\u0644\u062A\u0643\u0650 \u0627\u0644\u0643\u0631\u062F\u064A\u0629 \u0644\u0627 \u062A\u0634\u0628\u0647 \u0623\u062D\u062F\u0627\u064B\u061B \u0645\u0632\u064A\u062C\u064C \u0645\u0646 \u0627\u0644\u0647\u062F\u0648\u0621 \u0648\u0627\u0644\u0637\u064A\u0628\u0629 \u0648\u0627\u0644\u0648\u0642\u0627\u0631 \u0627\u0644\u0647\u0627\u062F\u0626\u060C \u0643\u0632\u0647\u0631\u0629 \u0644\u0648\u062A\u0633 \u062A\u0637\u0641\u0648 \u0639\u0644\u0649 \u0645\u0627\u0621\u064D \u0633\u0627\u0643\u0646 \u0648\u062A\u0636\u064A\u0621 \u0645\u0627 \u062D\u0648\u0644\u0647\u0627 \u062A\u062D\u062A \u0636\u0648\u0621 \u0627\u0644\u0642\u0645\u0631 \u062F\u0648\u0646 \u062A\u0643\u0644\u0651\u0641."},{badge:"\u0632\u0647\u0631\u0629 \u0627\u0644\u0644\u0648\u062A\u0633 \u0627\u0644\u062B\u0627\u0644\u062B\u0629 \u2022 \u0663 \u0645\u0646 \u0663",title:"\u062F\u0639\u0648\u0629\u064C \u0644\u0642\u0644\u0628\u0643\u0650 \u0641\u064A \u0661/\u0661",body:"\u0645\u0639 \u0645\u0637\u0644\u0639 \u0661/\u0661/\u0662\u0660\u0662\u0667\u060C \u0623\u062A\u0645\u0646\u0649 \u0644\u0643\u0650 \u0642\u0644\u0628\u0627\u064B \u0645\u0637\u0645\u0626\u0646\u0627\u064B \u0644\u0627 \u064A\u0636\u064A\u0642\u060C \u0648\u0623\u064A\u0627\u0645\u0627\u064B \u062A\u0634\u0628\u0647 \u0644\u0637\u0641\u0643\u0650 \u0641\u064A \u0635\u062F\u0642\u0647\u0627 \u0648\u0644\u064A\u0646\u0647\u0627\u060C \u0648\u0623\u0646 \u062A\u064F\u062D\u064A\u0637\u0643\u0650 \u0627\u0644\u0633\u0639\u0627\u062F\u0629 \u0648\u0627\u0644\u0623\u0645\u0627\u0646 \u0641\u064A \u0643\u0644 \u062E\u0637\u0648\u0629\u064D \u062A\u062E\u0637\u064A\u0646\u0647\u0627 \u0647\u0630\u0627 \u0627\u0644\u0639\u0627\u0645."}],Xs={title:"\u0631\u0633\u0627\u0644\u0629 \u0661/\u0661 \u0644\u0646\u0628\u0623",subtitle:"\u0645\u062E\u062A\u0648\u0645\u0629 \u0628\u0627\u0644\u0634\u0645\u0639 \u0627\u0644\u0630\u0647\u0628\u064A",body:["\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F \u0645\u0628\u0627\u0631\u0643 \u0646\u0628\u0623\u060C","\u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A\u0650 \u0628\u0623\u0644\u0641 \u062E\u064A\u0631\u060C","\u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A\u0650 \u0645\u0648\u062C\u0648\u062F\u0629 \u0645\u0639\u0646\u0627\u060C \u0648\u0645\u0628\u062A\u0633\u0645\u0629 \u062F\u0627\u0626\u0645\u0627\u064B\u060C","\u0648\u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A\u0650 \u062A\u0639\u064A\u0634\u064A\u0646 \u0623\u062C\u0645\u0644 \u0644\u062D\u0638\u0627\u062A \u062D\u064A\u0627\u062A\u0643\u0650.","\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F \u0633\u0639\u064A\u062F\u060C \u0648\u0639\u0645\u0631 \u0637\u0648\u064A\u0644\u060C","\u0648\u0623\u062A\u0645\u0646\u0649 \u0644\u0643\u0650 \u0639\u0627\u0645\u0627\u064B \u062C\u0645\u064A\u0644\u0627\u064B \u0648\u0633\u0639\u064A\u062F\u0627\u064B \u064A\u0634\u0628\u0647\u0643\u0650.","","\u0623\u064F\u0639\u0650\u062F\u0651\u062A \u0647\u0630\u0647 \u0627\u0644\u0644\u064A\u0644\u0629 \u0627\u0644\u0647\u0627\u062F\u0626\u0629 \u0644\u062A\u064F\u0630\u0643\u0651\u0631\u0643\u0650 \u0628\u0623\u0646 \u0648\u062C\u0648\u062F\u0643\u0650 \u0641\u0627\u0631\u0642\u064C \u0648\u063A\u0627\u0644\u064A \u0623\u0643\u062B\u0631 \u0645\u0645\u0627 \u062A\u0638\u0646\u064A\u0646. \u062E\u0630\u064A \u0648\u0642\u062A\u0643\u0650 \u0641\u064A \u0643\u0644 \u0632\u0627\u0648\u064A\u0629\u064D \u0647\u0646\u0627\u060C \u0627\u0633\u062A\u0645\u0639\u064A \u0644\u0644\u0623\u0644\u062D\u0627\u0646\u060C \u0648\u062F\u0644\u0651\u0644\u064A \u0627\u0644\u0642\u0637\u0629\u2026 \u0641\u0643\u0644 \u0634\u064A\u0621\u064D \u0635\u064F\u0646\u0650\u0639 \u0644\u064A\u0645\u0646\u062D\u0643\u0650 \u0644\u062D\u0638\u0629 \u062F\u0641\u0621\u064D \u062E\u0627\u0644\u0635\u0629."].join(`
`)},zu=["\u0623\u062A\u0645\u0646\u0649 \u0623\u0646 \u064A\u062D\u0645\u0644 \u0644\u0643\u0650 \u0647\u0630\u0627 \u0627\u0644\u0639\u0627\u0645 \u0623\u064A\u0627\u0645\u0627\u064B \u062F\u0627\u0641\u0626\u0629 \u062A\u0634\u0628\u0647 \u0644\u0637\u0641 \u0642\u0644\u0628\u0643\u0650.","\u0627\u0628\u062A\u0633\u0627\u0645\u062A\u0643\u0650 \u062A\u062C\u0639\u0644 \u0623\u0628\u0633\u0637 \u0627\u0644\u0644\u062D\u0638\u0627\u062A \u0623\u062C\u0645\u0644\u060C \u0644\u0627 \u062A\u063A\u064A\u0628\u064A\u0647\u0627 \u0623\u0628\u062F\u0627\u064B.","\u0641\u064A \u0643\u0644 \u0628\u062F\u0627\u064A\u0629 \u0639\u0627\u0645 (\u0661/\u0661)\u060C \u0623\u0646\u062A\u0650 \u0623\u062C\u0645\u0644 \u0645\u0627 \u064A\u064F\u062D\u062A\u0641\u0644 \u0628\u0647.","\u0647\u062F\u0648\u0624\u0643\u0650 \u0648\u0635\u0648\u062A\u0643\u0650 \u0627\u0644\u062C\u0645\u064A\u0644 \u0646\u0639\u0645\u0629 \u0644\u0643\u0644 \u0645\u0646 \u062D\u0648\u0644\u0643\u0650.","\u062A\u0633\u062A\u062D\u0642\u064A\u0646 \u0631\u0627\u062D\u0629 \u0627\u0644\u0628\u0627\u0644\u060C \u0648\u0643\u0644 \u0627\u0644\u062F\u0644\u0627\u0644\u060C \u0648\u0623\u062C\u0645\u0644 \u0627\u0644\u0645\u0641\u0627\u062C\u0622\u062A \u0627\u0644\u0633\u0639\u064A\u062F\u0629.","\u0644\u064A\u0643\u0646 \u0639\u0627\u0645\u0643\u0650 \u0627\u0644\u062C\u062F\u064A\u062F \u0645\u0644\u064A\u0626\u0627\u064B \u0628\u0627\u0644\u0637\u0645\u0623\u0646\u064A\u0646\u0629\u060C \u0648\u0627\u0644\u0636\u062D\u0643 \u0627\u0644\u0635\u0627\u062F\u0642\u060C \u0648\u0627\u0644\u0623\u0645\u0646\u064A\u0627\u062A \u0627\u0644\u0645\u062D\u0642\u0642\u0629.","\u0623\u0646\u062A\u0650 \u0646\u0627\u062F\u0631\u0629 \u0628\u0644\u0637\u0641\u0643\u0650 \u0648\u062D\u0636\u0648\u0631\u0643\u0650\u060C \u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A\u0650 \u0628\u062E\u064A\u0631 \u064A\u0627 \u0646\u0628\u0623.","\u0645\u0647\u0645\u0627 \u0647\u062F\u0623 \u0627\u0644\u0644\u064A\u0644\u060C \u064A\u0628\u0642\u0649 \u0642\u0644\u0628\u0643\u0650 \u0627\u0644\u0637\u064A\u0628 \u0623\u062F\u0641\u0623 \u0636\u0648\u0621\u064D \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u0643\u0627\u0646."],Gu=["\u0627\u0628\u062A\u0633\u0627\u0645\u062A\u0643\u0650 \u062A\u062C\u0639\u0644 \u0623\u0628\u0633\u0637 \u0627\u0644\u0644\u062D\u0638\u0627\u062A \u0623\u062C\u0645\u0644\u060C \u0644\u0627 \u062A\u063A\u064A\u0628\u064A\u0647\u0627 \u0623\u0628\u062F\u0627\u064B.","\u0644\u0643\u0650 \u0636\u062D\u0643\u0629\u064C \u062A\u062E\u0641\u0651\u0641 \u062B\u0642\u0644 \u0627\u0644\u0623\u064A\u0627\u0645 \u0648\u062A\u0639\u064A\u062F \u0644\u0644\u0646\u0641\u0633 \u0631\u0627\u062D\u062A\u0647\u0627.","\u062A\u0633\u062A\u062D\u0642\u064A\u0646 \u0623\u0646 \u064A\u064F\u062D\u062A\u0641\u0649 \u0628\u062A\u0641\u0627\u0635\u064A\u0644\u0643\u0650 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0642\u0628\u0644 \u0627\u0644\u0643\u0628\u064A\u0631\u0629.","\u062D\u0636\u0648\u0631\u0643\u0650 \u0627\u0644\u0647\u0627\u062F\u0626 \u064A\u062A\u0631\u0643 \u0641\u064A \u0627\u0644\u0630\u0627\u0643\u0631\u0629 \u0623\u062B\u0631\u0627\u064B \u0644\u0627 \u064A\u064F\u0646\u0633\u0649.","\u0641\u064A \u0661/\u0661/\u0662\u0660\u0662\u0667\u060C \u062A\u0628\u062F\u0623 \u0623\u062C\u0645\u0644 \u0635\u0641\u062D\u0627\u062A\u0643\u0650 \u0628\u0625\u0630\u0646 \u0627\u0644\u0644\u0647.","\u062A\u0633\u062A\u062D\u0642\u064A\u0646 \u0644\u064A\u0644\u0629\u064B \u0644\u0637\u064A\u0641\u0629\u064B \u062A\u0634\u0628\u0647 \u0635\u0641\u0627\u0621 \u0642\u0644\u0628\u0643\u0650."],r2=Gu[0],Hp=["\u0633\u0642\u0637 \u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0627\u0628 \u0644\u064A\u062D\u0645\u0644 \u0623\u0645\u0646\u064A\u062A\u0643\u0650 \u0625\u0644\u0649 \u0623\u0639\u0644\u0649 \u0633\u0645\u0627\u0621 \u0661/\u0661.","\u0643\u0644 \u0646\u062C\u0645\u0629\u064D \u0639\u0627\u0628\u0631\u0629 \u062A\u0634\u0647\u062F \u0623\u0646\u0643\u0650 \u062A\u0633\u062A\u062D\u0642\u064A\u0646 \u0637\u0645\u0623\u0646\u064A\u0646\u0629\u064B \u0644\u0627 \u062A\u0646\u0642\u0637\u0639.","\u062A\u0645\u0646\u0651\u064A \u0634\u064A\u0626\u0627\u064B \u064A\u0634\u0628\u0647 \u0642\u0644\u0628\u0643\u0650\u2026 \u0646\u0642\u064A\u0627\u064B\u060C \u0647\u0627\u062F\u0626\u0627\u064B\u060C \u0648\u0645\u0644\u064A\u0626\u0627\u064B \u0628\u0627\u0644\u062E\u064A\u0631.","\u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0644\u062D\u0638\u0629 \u0627\u0644\u0633\u0627\u0643\u0646\u0629\u060C \u0623\u064F\u0631\u0633\u0644\u062A \u0644\u0643\u0650 \u062F\u0639\u0648\u0629\u064C \u0635\u0627\u062F\u0642\u0629 \u0628\u0641\u0631\u062D\u064D \u062F\u0627\u0626\u0645.","\u0644\u0627 \u0628\u0623\u0633 \u0623\u0646 \u062A\u0628\u062A\u0633\u0645\u064A \u0627\u0644\u0622\u0646\u061B \u0628\u0639\u0636 \u0627\u0644\u0623\u0645\u0627\u0646\u064A \u062A\u0628\u062F\u0623 \u0645\u0646 \u0644\u062D\u0638\u0629\u064D \u0635\u063A\u064A\u0631\u0629 \u0643\u0647\u0630\u0647.","\u0644\u064A\u0643\u0646 \u0639\u0627\u0645\u0643\u0650 \u0627\u0644\u062C\u062F\u064A\u062F \u0623\u0648\u0633\u0639 \u0645\u0646 \u0623\u062D\u0644\u0627\u0645\u0643\u0650 \u0648\u0623\u0644\u0637\u0641 \u0645\u0645\u0627 \u062A\u062A\u0648\u0642\u0639\u064A\u0646."],kp=["\u0631\u0641\u0631\u0641\u062A \u0627\u0644\u0641\u0631\u0627\u0634\u0629 \u0641\u0631\u062D\u0627\u064B\u2026 \u0643\u0623\u0646\u0647\u0627 \u062A\u0647\u0645\u0633: \u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A\u0650 \u0628\u062E\u064A\u0631.","\u0623\u064A\u0646\u0645\u0627 \u062D\u0644\u0651 \u0644\u0637\u0641\u0643\u0650\u060C \u062A\u0628\u0639\u062A\u0643\u0650 \u0627\u0644\u0641\u0631\u0627\u0634\u0627\u062A \u0648\u0627\u0644\u0636\u0648\u0621.","\u0644\u062D\u0638\u0629\u064C \u062E\u0641\u064A\u0641\u0629 \u0645\u0646 \u0627\u0644\u0628\u0647\u062C\u0629 \u0644\u0642\u0644\u0628\u0643\u0650 \u064A\u0627 \u0646\u0628\u0623.","\u062A\u062F\u0648\u0631 \u062D\u0648\u0644\u0643\u0650 \u0643\u0645\u0627 \u062A\u062F\u0648\u0631 \u0627\u0644\u0630\u0643\u0631\u064A\u0627\u062A \u0627\u0644\u062C\u0645\u064A\u0644\u0629 \u062D\u0648\u0644 \u0627\u0644\u0628\u0627\u0644."],zp={curious:"\u0641\u0636\u0648\u0644\u064A\u0629",affectionate:"\u0645\u064F\u062D\u0628\u0651\u0629",playful:"\u0645\u0631\u062D\u0629",awed:"\u0645\u0646\u062F\u0647\u0634\u0629",cozy:"\u0645\u0637\u0645\u0626\u0646\u0629",joyful:"\u0633\u0639\u064A\u062F\u0629"},yr={welcome:["\u0645\u064A\u0627\u0648\u2026 \u0643\u0646\u062A\u064F \u0623\u0646\u062A\u0638\u0631\u0643\u0650 \u0639\u0646\u062F \u0628\u0627\u0628 \u0627\u0644\u062D\u062F\u064A\u0642\u0629. \u0644\u0646\u0643\u062A\u0634\u0641 \u0623\u0633\u0631\u0627\u0631 \u0627\u0644\u0644\u064A\u0644\u0629 \u0645\u0639\u0627\u064B!","\u0627\u0642\u062A\u0631\u0628\u064A \u062D\u064A\u0646 \u062A\u0631\u062A\u0627\u062D\u064A\u0646\u2026 \u064A\u0645\u0643\u0646\u0646\u0627 \u0627\u0644\u0644\u0639\u0628 \u0623\u0648 \u0645\u0644\u0627\u062D\u0642\u0629 \u0627\u0644\u0641\u0631\u0627\u0634\u0627\u062A \u0623\u0648 \u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0628\u0631\u0643\u0629."],pet:["\u062E\u064E\u0631\u062E\u064E\u0631\u0629 \u062F\u0627\u0641\u0626\u0629\u2026 \u0623\u0634\u0639\u0631 \u0628\u0627\u0644\u0637\u0645\u0623\u0646\u064A\u0646\u0629 \u062D\u064A\u0646 \u062A\u0645\u0633\u062D\u064A\u0646 \u0639\u0644\u0649 \u0631\u0623\u0633\u064A.","\u0645\u064A\u0627\u0648 \u0644\u0637\u064A\u0641! \u0633\u0623\u0628\u0642\u0649 \u0628\u062C\u0627\u0646\u0628\u0643\u0650 \u0637\u0648\u0627\u0644 \u0647\u0630\u0647 \u0627\u0644\u0644\u064A\u0644\u0629 \u0627\u0644\u062C\u0645\u064A\u0644\u0629.","\u0642\u0644\u0648\u0628\u064C \u0635\u063A\u064A\u0631\u0629 \u062A\u062A\u0635\u0627\u0639\u062F \u0644\u0623\u0646\u0643\u0650 \u062F\u0644\u0651\u0644\u062A\u0650\u0646\u064A\u2026 \u0623\u0646\u062A\u0650 \u0623\u0631\u0642\u0651 \u0635\u062F\u064A\u0642\u0629."],play:["\u0643\u0631\u0629 \u0627\u0644\u0646\u062C\u0645\u0629! \u0633\u0623\u0644\u062D\u0642 \u0628\u0647\u0627 \u0642\u0628\u0644 \u0623\u0646 \u062A\u0647\u0631\u0628 \u0628\u064A\u0646 \u0627\u0644\u062A\u0648\u0644\u064A\u0628.","\u0647\u0630\u0647 \u0623\u062C\u0645\u0644 \u0644\u0639\u0628\u0629! \u0647\u0644 \u0646\u0639\u064A\u062F \u0631\u0645\u064A\u0647\u0627 \u0645\u0631\u0629\u064B \u0623\u062E\u0631\u0649\u061F","\u0642\u0641\u0632\u0629\u064C \u0633\u0631\u064A\u0639\u0629 \u0648\u0623\u0645\u0633\u0643\u062A\u064F \u0628\u0647\u0627! \u0623\u0639\u0634\u0642 \u0627\u0644\u0644\u0639\u0628 \u0645\u0639\u0643\u0650 \u064A\u0627 \u0646\u0628\u0623."],treat:["\u062D\u0644\u0648\u0649 \u0644\u064A\u0644\u0629 \u0661/\u0661! \u0647\u0630\u0647 \u0623\u0644\u0630 \u0644\u062D\u0638\u0629 \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u0621\u2026 \u0634\u0643\u0631\u0627\u064B \u0644\u0643\u0650.","\u0645\u064A\u0627\u0648 \u0633\u0639\u064A\u062F! \u0635\u0631\u062A\u064F \u0623\u062D\u0628\u0643\u0650 \u0623\u0643\u062B\u0631 \u0627\u0644\u0622\u0646."],letterReaction:["\u0623\u064F\u062D\u0633\u0651 \u0628\u062F\u0641\u0621 \u0647\u0630\u0647 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0641\u064A \u0642\u0644\u0628\u064A\u2026 \u062A\u0633\u062A\u062D\u0642\u064A\u0646 \u0643\u0644 \u0633\u0637\u0631\u064D \u0645\u0646\u0647\u0627.","\u064A\u0627 \u0644\u062C\u0645\u0627\u0644 \u0647\u0630\u0647 \u0627\u0644\u0631\u0633\u0627\u0644\u0629\u2026 \u0633\u0623\u062D\u0631\u0633\u0647\u0627 \u0644\u0643\u0650 \u0628\u064A\u0646 \u0627\u0644\u0630\u0643\u0631\u064A\u0627\u062A."],pondReaction:["\u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A \u062C\u0645\u0639\u062A \u0644\u0643\u0650 \u062B\u0644\u0627\u062B \u0631\u0633\u0627\u0626\u0644 \u0628\u064A\u0646 \u0627\u0644\u0644\u0648\u062A\u0633\u2026 \u0644\u0627 \u062A\u062A\u0631\u0643\u064A \u0648\u0627\u062D\u062F\u0629\u064B \u0645\u063A\u0644\u0642\u0629!","\u0627\u0644\u0645\u0627\u0621 \u064A\u0639\u0643\u0633 \u0627\u0644\u0642\u0645\u0631 \u0628\u0647\u062F\u0648\u0621\u2026 \u0644\u0645\u0633\u064A \u0643\u0644 \u0632\u0647\u0631\u0629 \u0644\u0648\u062A\u0633 \u064A\u0641\u062A\u062D \u0633\u0631\u0627\u064B \u062C\u062F\u064A\u062F\u0627\u064B."],sanctuaryReaction:["\u0645\u0627 \u0623\u0647\u062F\u0623 \u0647\u0630\u0647 \u0627\u0644\u062C\u0644\u0633\u0629 \u0628\u064A\u0646 \u0627\u0644\u062A\u0648\u0644\u064A\u0628 \u0648\u0627\u0644\u0648\u0631\u062F\u2026 \u0633\u0623\u063A\u0641\u0648 \u0642\u0631\u0628\u0643\u0650 \u062A\u062D\u062A \u0627\u0644\u0634\u0647\u0628.","\u0627\u0644\u0642\u0645\u0631 \u0648\u0627\u0644\u0646\u062C\u0648\u0645 \u0648\u0627\u0644\u0637\u064A\u0648\u0631 \u0643\u0644\u0647\u0627 \u0647\u0627\u062F\u0626\u0629 \u0645\u0639\u0646\u0627 \u0627\u0644\u0644\u064A\u0644\u0629\u2026 \u062E\u0630\u064A \u0646\u0641\u0633\u0627\u064B \u0639\u0645\u064A\u0642\u0627\u064B."],meteorReaction:["\u0623\u0648\u0647! \u0647\u0644 \u0631\u0623\u064A\u062A\u0650 \u0627\u0644\u0634\u0647\u0627\u0628\u061F \u0623\u063A\u0645\u0636\u064A \u0639\u064A\u0646\u064A\u0643\u0650 \u0648\u062A\u0645\u0646\u0651\u064A \u0623\u0645\u0646\u064A\u0629\u064B \u062C\u0645\u064A\u0644\u0629.","\u0634\u0647\u0627\u0628\u064C \u064A\u0645\u0631\u0651 \u0641\u0648\u0642\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629\u064B\u2026 \u0633\u0623\u0631\u0633\u0644 \u0645\u0639\u0647\u064F \u0623\u0645\u0646\u064A\u062A\u064A \u0644\u0633\u0639\u0627\u062F\u062A\u0643\u0650."]},Gp="\u0639\u0627\u0645 \u0647\u0627\u062F\u0626 \u0648\u0645\u0644\u064A\u0621 \u0628\u0627\u0644\u0637\u0645\u0623\u0646\u064A\u0646\u0629 \u064A\u0627 \u0646\u0628\u0623",Hl=[{id:"lotus",title:"\u0633\u0631\u0651 \u0627\u0644\u0628\u0631\u0643\u0629 \u0627\u0644\u0642\u0645\u0631\u064A\u0629",animal:"cat",animalLabel:"\u0627\u0644\u0642\u0637\u0629 \u0648\u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A",hint:"\u062A\u0639\u0627\u0644\u064A \u0645\u0639\u064A \u0625\u0644\u0649 \u0627\u0644\u0628\u0631\u0643\u0629\u2026 \u062B\u0644\u0627\u062B \u0632\u0647\u0631\u0627\u062A \u0644\u0648\u062A\u0633 \u062A\u062D\u0645\u0644 \u0643\u0644\u064C\u0651 \u0645\u0646\u0647\u0627 \u0631\u0633\u0627\u0644\u0629 \u0645\u062E\u062A\u0644\u0641\u0629 \u0644\u0643\u0650.",note:$r[0].body,vistaIndex:1,guideAnchor:[-1.85,0,8.55]},{id:"envelope",title:"\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0645\u062E\u062A\u0648\u0645\u0629",animal:"cat",animalLabel:"\u0627\u0644\u0642\u0637\u0629",hint:"\u0639\u0644\u0649 \u064A\u0633\u0627\u0631 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 \u0638\u0631\u0641 \u0645\u062E\u0645\u0644\u064A \u0645\u062E\u062A\u0648\u0645 \u0628\u0627\u0644\u0634\u0645\u0639 \u0627\u0644\u0630\u0647\u0628\u064A \u064A\u062D\u0645\u0644 \u0631\u0633\u0627\u0644\u062A\u0643\u0650 \u0627\u0644\u0623\u0648\u0644\u0649.",note:Xs.body,vistaIndex:2,guideAnchor:[-.92,.24,1.85]},{id:"jar",title:"\u0631\u0633\u0627\u0626\u0644 \u062C\u0631\u0629 \u0627\u0644\u064A\u0631\u0627\u0639\u0627\u062A",animal:"butterfly",animalLabel:"\u0627\u0644\u0641\u0631\u0627\u0634\u0629",hint:"\u062C\u0631\u0629 \u0627\u0644\u064A\u0631\u0627\u0639\u0627\u062A \u0648\u0627\u0644\u0628\u0627\u0644\u0648\u0646\u0627\u062A \u062A\u062E\u0628\u0651\u0626 \u0643\u0644\u0645\u0627\u062A \u062F\u0627\u0641\u0626\u0629\u2026 \u0627\u0644\u0645\u064E\u0633\u064A \u0627\u0644\u062C\u0631\u0629 \u0644\u062A\u062A\u0637\u0627\u064A\u0631 \u0627\u0644\u064A\u0631\u0627\u0639\u0627\u062A \u0648\u062A\u0643\u0634\u0641 \u0631\u0633\u0627\u0644\u0629.",note:zu[0],vistaIndex:2,guideAnchor:[.66,1.52,.32]},{id:"musicbox",title:"\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0627\u0644\u0642\u0645\u0631\u064A",animal:"cat",animalLabel:"\u0627\u0644\u0642\u0637\u0629",hint:"\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0639\u0644\u0628\u0629 \u0627\u0644\u0645\u062E\u0645\u0644\u064A\u0629 \u0639\u0644\u0649 \u064A\u0645\u064A\u0646 \u0627\u0644\u0637\u0627\u0648\u0644\u0629\u2026 \u0628\u062F\u0627\u062E\u0644\u0647\u0627 \u0647\u062F\u064A\u0629 \u0642\u0645\u0631\u064A\u0651\u0629 \u062A\u0639\u0632\u0641 \u0644\u0643\u0650.",note:"\u062A\u0633\u062A\u062D\u0642\u064A\u0646 \u0631\u0627\u062D\u0629 \u0627\u0644\u0628\u0627\u0644\u060C \u0648\u0643\u0644 \u0627\u0644\u062F\u0644\u0627\u0644\u060C \u0648\u0623\u062C\u0645\u0644 \u0627\u0644\u0645\u0641\u0627\u062C\u0622\u062A \u0627\u0644\u0633\u0639\u064A\u062F\u0629.",vistaIndex:2,guideAnchor:[1.02,1.48,-.24]},{id:"candles",title:"\u0623\u0645\u0646\u064A\u0629 \u0627\u0644\u0634\u0645\u0648\u0639 \u0648\u0627\u0644\u0643\u0639\u0643\u0629",animal:"cat",animalLabel:"\u0627\u0644\u0642\u0637\u0629",hint:"\u0627\u0642\u062A\u0631\u0628\u064A \u0645\u0646 \u0627\u0644\u0643\u0639\u0643\u0629 \u0644\u062A\u0646\u062E\u0641\u0636 \u0627\u0644\u0623\u0636\u0648\u0627\u0621\u2026 \u062A\u0645\u0646\u0651\u064A \u0623\u0645\u0646\u064A\u062A\u0643\u0650 \u0648\u0623\u0637\u0641\u0626\u064A \u0627\u0644\u0634\u0645\u0648\u0639 \u0627\u0644\u062E\u0645\u0633 \u062B\u0645 \u0627\u0642\u0637\u0639\u064A \u0623\u0648\u0644 \u0642\u0637\u0639\u0629.",note:"\u0627\u0646\u0637\u0641\u0623\u062A \u0627\u0644\u0634\u0645\u0648\u0639 \u0648\u0639\u0627\u062F\u062A \u0627\u0644\u0623\u0636\u0648\u0627\u0621 \u0644\u062A\u062D\u062A\u0641\u0644 \u0628\u0643\u0650 \u0628\u0647\u062F\u0648\u0621. \u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \xAB\u0627\u0642\u0637\u0639\u064A \u0627\u0644\u0643\u0639\u0643\u0629\xBB \u062B\u0645 \u0634\u0627\u0647\u062F\u064A \u0627\u0644\u0633\u0645\u0627\u0621.",vistaIndex:3,guideAnchor:[-.62,.24,.85]},{id:"starmap",title:"\u062E\u0631\u064A\u0637\u0629 \u0633\u0645\u0627\u0621 \u0661/\u0661/\u0662\u0660\u0662\u0667",animal:"bird",animalLabel:"\u0637\u0627\u0626\u0631 \u0627\u0644\u0642\u0645\u0631",hint:"\u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629 \u0643\u062A\u0627\u0628 \u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0633\u0645\u0627\u0621\u2026 \u0627\u0641\u062A\u062D\u064A\u0647 \u0644\u062A\u0646\u062B\u0631 \u0646\u062C\u0648\u0645 \u0661/\u0661 \u0641\u064A \u0627\u0644\u0633\u0645\u0627\u0621 \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629.",note:"\u0641\u064A \u0645\u0646\u062A\u0635\u0641 \u0644\u064A\u0644 \u0661/\u0661/\u0662\u0660\u0662\u0667\u060C \u0627\u0635\u0637\u0641\u062A \u0643\u0648\u0643\u0628\u0627\u062A \u0627\u0644\u062C\u0628\u0651\u0627\u0631 \u0648\u0627\u0644\u062B\u0631\u064A\u0651\u0627 \u0648\u0627\u0644\u0634\u0639\u0631\u0649 \u0641\u0648\u0642 \u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0627\u0642 \u0644\u062A\u062D\u062A\u0641\u0644 \u0628\u0643\u0650 \u0623\u0646\u062A\u0650.",vistaIndex:4,guideAnchor:[1.95,.24,-2.35]}],Ln={micBtn:"\u0627\u0646\u0641\u062E\u064A \u0628\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646",micListening:"\u0627\u0646\u0641\u062E\u064A \u0628\u0647\u062F\u0648\u0621 \u0646\u062D\u0648 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646\u2026",tapBlowBtn:"\u0623\u0637\u0641\u0626\u064A \u0628\u0627\u0644\u0644\u0645\u0633",cutCakeBtn:"\u0627\u0642\u0637\u0639\u064A \u0627\u0644\u0643\u0639\u0643\u0629",relightBtn:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0644",launchFireworksBtn:"\u0623\u0637\u0644\u0642\u064A \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0646\u0627\u0631\u064A\u0629",openWishBtn:"\u0627\u0643\u062A\u0628\u064A \u0623\u0645\u0646\u064A\u0629",followCatBtn:"\u0627\u062A\u0628\u0639\u064A \u0627\u0644\u0642\u0637\u0629",catPetBtn:"\u062F\u0644\u0651\u0644\u064A\u0647\u0627",catPlayBtn:"\u0627\u0644\u0639\u0628\u064A \u0645\u0639\u0647\u0627",catTreatBtn:"\u062D\u0644\u0648\u0649",catGuideBtn:"\u062F\u0644\u0651\u064A\u0646\u064A",heartReactBtn:"\u0623\u062D\u0628\u0628\u062A\u064F \u0647\u0630\u0647 \u0627\u0644\u0643\u0644\u0645\u0627\u062A",heartReactDone:"\u062D\u064F\u0641\u0638\u062A \u0641\u064A \u0627\u0644\u0642\u0644\u0628",sanctuaryMeteorBtn:"\u062A\u0645\u0646\u0651\u064A \u0645\u0639 \u0634\u0647\u0627\u0628",openGiftQuickBtn:"\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0647\u062F\u064A\u0629",openLetterQuickBtn:"\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0645\u062E\u062A\u0648\u0645\u0629",switchMelodyBtn:"\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0644\u062D\u0646",closeGiftBtn:"\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0639\u0644\u0628\u0629",micDenied:"\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u062D\u0627\u0644\u064A\u0627\u064B\u060C \u064A\u0645\u0643\u0646\u0643\u0650 \u0625\u0637\u0641\u0627\u0621 \u0627\u0644\u0634\u0645\u0648\u0639 \u0628\u0627\u0644\u0644\u0645\u0633.",wishPlaceholder:"\u0627\u0643\u062A\u0628\u064A \u0623\u0645\u0646\u064A\u062A\u0643\u0650 \u0644\u0644\u064A\u0644\u0629 \u0661/\u0661\u2026",carrierLantern:"\u0641\u0627\u0646\u0648\u0633 \u0633\u0645\u0627\u0648\u064A",carrierCrane:"\u0637\u0627\u0626\u0631 \u0648\u0631\u0642\u064A \u0645\u0636\u064A\u0621",launchBtn:"\u0623\u0637\u0644\u0642\u064A \u0644\u0644\u0633\u0645\u0627\u0621",closeBtn:"\u0625\u063A\u0644\u0627\u0642",journalTitle:"\u0623\u0633\u0631\u0627\u0631 \u0644\u064A\u0644\u0629 \u0661/\u0661",journalAllDone:"\u0627\u0643\u062A\u0634\u0641\u062A\u0650 \u0643\u0644 \u0627\u0644\u0623\u0633\u0631\u0627\u0631 \u0627\u0644\u0633\u062A\u0629. \u0627\u0633\u062A\u0645\u062A\u0639\u064A \u0628\u0627\u0644\u062C\u0644\u0633\u0629 \u062A\u062D\u062A \u0627\u0644\u0642\u0645\u0631 \u0623\u0648 \u0623\u0637\u0644\u0642\u064A \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0646\u0627\u0631\u064A\u0629 \u0645\u062A\u0649 \u0634\u0626\u062A\u0650.",pondWhisper:"\u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A \u062A\u0642\u062A\u0631\u0628\u2026 \u062B\u0644\u0627\u062B \u0632\u0647\u0631\u0627\u062A \u0644\u0648\u062A\u0633 \u062A\u0646\u062A\u0638\u0631\u0643\u0650 \u0628\u0631\u0633\u0627\u0626\u0644 \u0645\u062E\u062A\u0644\u0641\u0629.",lotusAllFound:"\u0642\u0631\u0623\u062A\u0650 \u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u0644\u0648\u062A\u0633 \u0627\u0644\u062B\u0644\u0627\u062B \u0643\u0627\u0645\u0644\u0629\u064B\u2026 \u0645\u0627 \u0623\u0631\u0642\u0651 \u0647\u0630\u0647 \u0627\u0644\u0644\u062D\u0638\u0629.",sanctuaryWhisper:"\u062C\u0644\u0633\u0629\u064C \u0647\u0627\u062F\u0626\u0629 \u0628\u064A\u0646 \u0627\u0644\u062A\u0648\u0644\u064A\u0628 \u0648\u0627\u0644\u0648\u0631\u062F \u062A\u062D\u062A \u0627\u0644\u0642\u0645\u0631\u2026 \u0627\u0633\u0645\u0639\u064A \u0627\u0644\u0637\u064A\u0648\u0631 \u0648\u0627\u0646\u062A\u0638\u0631\u064A \u0627\u0644\u0634\u0647\u0628 \u0623\u0648 \u0627\u0644\u0645\u0633\u0650\u064A \u0625\u062D\u062F\u0627\u0647\u0627.",birdWishHint:"\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0646\u0627\u0631\u064A\u0629 \u0623\u0648 \u0627\u0643\u062A\u0628\u064A \u0623\u0645\u0646\u064A\u0629 \u0623\u0648 \u0627\u0646\u062A\u0642\u0644\u064A \u0625\u0644\u0649 \u0627\u0644\u062C\u0644\u0633\u0629 \u062A\u062D\u062A \u0627\u0644\u0642\u0645\u0631.",cakeCutWhisper:"\u0623\u0648\u0644 \u0642\u0637\u0639\u0629 \u0644\u0643\u0650 \u064A\u0627 \u0646\u0628\u0623\u2026 \u064A\u0645\u0643\u0646\u0643\u0650 \u0627\u0644\u0622\u0646 \u0625\u0637\u0644\u0627\u0642 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0646\u0627\u0631\u064A\u0629 \u0628\u0627\u0633\u0645\u0643\u0650.",fireworksWhisper:"\u0627\u0646\u0638\u0631\u064A \u0625\u0644\u0649 \u0627\u0644\u0633\u0645\u0627\u0621 \u0639\u0644\u0649 \u0645\u0647\u0644\u2026 \u0647\u0630\u0647 \u0627\u0644\u0644\u064A\u0644\u0629 \u0628\u0627\u0633\u0645\u0643\u0650.",starMapRising:"\u062A\u0630\u0648\u0628 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0625\u0644\u0649 \u063A\u0628\u0627\u0631 \u0646\u062C\u0648\u0645 \u0648\u062A\u064F\u0631\u0633\u0645 \u0643\u0648\u0643\u0628\u0627\u062A \u0661/\u0661 \u0641\u0648\u0642 \u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0627\u0642 \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629\u2026",wishLaunchedLantern:"\u0623\u064F\u0637\u0644\u0642 \u0641\u0627\u0646\u0648\u0633 \u0623\u0645\u0646\u064A\u062A\u0643\u0650 \u0646\u062D\u0648 \u0627\u0644\u0642\u0645\u0631.",wishLaunchedCrane:"\u062D\u0644\u0651\u0642 \u0637\u0627\u0626\u0631 \u0627\u0644\u0646\u0648\u0631 \u0627\u0644\u0648\u0631\u0642\u064A \u0628\u0623\u0645\u0646\u064A\u062A\u0643\u0650 \u0641\u0648\u0642 \u0627\u0644\u062D\u062F\u064A\u0642\u0629.",catGuideIntro:"\u0627\u0645\u0634\u064A \u062E\u0644\u0641\u064A\u2026 \u0633\u0623\u0631\u064A\u0643\u0650 \u0623\u062B\u0631 \u0627\u0644\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u0645\u0636\u064A\u0626\u0629 \u0646\u062D\u0648 \u0627\u0644\u0633\u0631\u0651 \u0627\u0644\u0642\u0627\u062F\u0645.",melodyChangedPrefix:"\u064A\u064F\u0639\u0632\u0641 \u0627\u0644\u0622\u0646: "},Cw=["\u0660","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669"]});function rx({onEnterWorld:s,onFollowCat:e,onCatPet:t,onCatPlay:n,onCatTreat:i,onCatGuide:r,onHeartNote:o,onQuickOpenGift:a,onQuickOpenLetter:l,onSummonMeteor:c,onBlowMic:h,onBlowTap:u,onCutCake:d,onRelightCandles:f,onLaunchFireworks:p,onOpenWish:x,onLaunchWish:m,onSwitchMelody:_,onCloseGift:v,onOpenSecretFromJournal:T,onOpenStarMap:E}){let w=document.getElementById("welcome-gate"),y=document.getElementById("btn-enter-world"),g=document.getElementById("zoom-dock"),M=document.getElementById("btn-follow-cat"),L=document.getElementById("cat-pill-label"),C=document.getElementById("cat-bar"),U=document.getElementById("btn-cat-pet"),P=document.getElementById("btn-cat-play"),N=document.getElementById("btn-cat-treat"),F=document.getElementById("btn-cat-guide"),W=document.getElementById("table-bar"),G=document.getElementById("btn-quick-gift"),H=document.getElementById("btn-quick-letter"),fe=document.getElementById("sanctuary-bar"),z=document.getElementById("btn-summon-meteor"),se=document.getElementById("btn-sanctuary-wish"),Se=document.getElementById("animal-whisper"),Ne=document.getElementById("whisper-animal"),he=document.getElementById("whisper-text"),k=document.getElementById("btn-journal"),ie=document.getElementById("journal-count"),Me=document.getElementById("journal-modal"),ae=document.getElementById("journal-list"),pe=document.getElementById("note-modal"),Fe=document.getElementById("note-badge"),mt=document.getElementById("note-title"),Be=document.getElementById("note-body"),Xe=document.getElementById("note-heart-btn"),tt=document.getElementById("note-heart-label"),re=document.getElementById("candle-bar"),Ce=document.getElementById("btn-mic-blow"),Le=document.getElementById("mic-blow-label"),Z=document.getElementById("mic-level-fill"),te=document.getElementById("btn-tap-blow"),be=document.getElementById("cake-cut-bar"),ne=document.getElementById("btn-cut-cake"),He=document.getElementById("btn-cut-fireworks"),Ke=document.getElementById("btn-relight"),$=document.getElementById("gift-bar"),B=document.getElementById("btn-switch-melody"),_t=document.getElementById("melody-label"),lt=document.getElementById("btn-close-gift"),Ee=document.getElementById("starmap-bar"),De=document.getElementById("btn-open-starmap"),xt=document.getElementById("starmap-label"),nt=document.getElementById("fireworks-bar"),yt=document.getElementById("btn-launch-fireworks"),I=document.getElementById("btn-open-wish"),S=document.getElementById("wish-drawer"),J=document.getElementById("wish-input"),Ae=document.getElementById("wish-submit"),Re=Array.from(document.querySelectorAll("[data-carrier]")),ke=null,Ye="lantern",ge=!!(w&&!w.hidden),ue=!1,Ze=!1,Pe=!1,O=!1,de="",V=()=>({secrets:[],discovered:new Set,nextSecret:null});function xe(){return!!(pe?.open||Me?.open||S?.open)}function Ie(){if(!g)return;let pt=ge||Ze||xe();g.classList.toggle("is-auto-hidden",pt)}function Te(){let pt=re&&!re.hidden||be&&!be.hidden||$&&!$.hidden||Ee&&!Ee.hidden||nt&&!nt.hidden||W&&!W.hidden||fe&&!fe.hidden,Lt=ge||Ze||xe()||pt;if(M){M.hidden=Lt;let b=!Lt&&Pe;M.setAttribute("aria-expanded",String(b)),M.classList.toggle("is-active",b)}C&&(C.hidden=Lt||!Pe)}if(!("closedBy"in HTMLDialogElement.prototype)){let pt=(Lt,b)=>{let X=b.getBoundingClientRect();return Lt.clientX<X.left||Lt.clientX>X.right||Lt.clientY<X.top||Lt.clientY>X.bottom};for(let Lt of document.querySelectorAll('dialog[closedby="any"]')){let b=!1;Lt.addEventListener("pointerdown",X=>{b=pt(X,Lt)}),Lt.addEventListener("pointerup",X=>{b&&pt(X,Lt)&&Lt.close()})}}[pe,Me,S].forEach(pt=>{pt&&pt.addEventListener("close",()=>{pt.returnValue="",Ie(),Te()})});function it(pt){ue=!!pt,y&&(y.disabled=!ue,y.dataset.ready=String(ue),y.textContent=ue?Op.enterBtn:Op.loadingBtn)}function ve(){w&&(ge=!1,document.body.classList.remove("is-gate-open"),w.classList.add("is-leaving"),setTimeout(()=>{w.classList.contains("is-leaving")&&(w.hidden=!0)},1220),Ie(),Te())}function Je(pt,Lt,b=6400){!Se||ge||(ke&&clearTimeout(ke),Ne.textContent=pt||"",he.textContent=Lt||"",Se.hidden=!1,Se.classList.add("is-visible"),ke=setTimeout(()=>{Se.classList.remove("is-visible"),ke=setTimeout(()=>{Se.classList.contains("is-visible")||(Se.hidden=!0)},280)},b))}function Ue(){O=!1,Xe&&(Xe.classList.remove("is-liked"),Xe.setAttribute("aria-pressed","false")),tt&&(tt.textContent=Ln.heartReactBtn)}function j({badge:pt="",title:Lt="",body:b=""}){pe&&(de=Lt||"",Ue(),Fe.textContent=pt,Fe.hidden=!pt,mt.textContent=Lt,Be.textContent=b,pe.open||pe.showModal(),Ie(),Te())}function me(){pe?.open&&pe.close()}function ze(pt,Lt=6){ie&&(ie.textContent=`${Vp(pt)}/${Vp(Lt)}`)}function we(pt="curious",Lt=35){if(!L)return;let b=zp[pt]||zp.curious;L.textContent=`\u0627\u0644\u0642\u0637\u0629 \u2022 ${b}`}function Oe(pt){Pe=!!pt,Te()}function $e(){if(!ae)return;let{secrets:pt,discovered:Lt,nextSecret:b}=V();ae.innerHTML="";let X=document.createElement("div");if(X.className="journal-next-hint",b){let q=document.createElement("strong");q.textContent=`${b.animalLabel}: `,X.appendChild(q),X.appendChild(document.createTextNode(b.hint))}else X.textContent=Ln.journalAllDone;ae.appendChild(X),pt.forEach(q=>{let Y=document.createElement("button");Y.type="button",Y.className="journal-item"+(Lt.has(q.id)?" is-found":"");let ee=document.createElement("span");ee.className="journal-item-title",ee.textContent=q.title;let qe=document.createElement("span");qe.className="journal-item-status",qe.textContent=Lt.has(q.id)?"\u0645\u0641\u062A\u0648\u062D":q.animalLabel,Y.append(ee,qe),Y.addEventListener("click",()=>{Jt(),T&&T(q)}),ae.appendChild(Y)})}function Et(){Me&&($e(),Me.open||Me.showModal(),Ie(),Te())}function Jt(){Me?.open&&Me.close()}function Zt(pt){W&&(W.hidden=!pt),Te()}function Ot(pt){fe&&(fe.hidden=!pt),Te()}function xn(pt){re&&(re.hidden=!pt),Te()}function oe(pt,Lt=!1){be&&(be.hidden=!pt),He&&(He.hidden=!Lt),ne&&(ne.querySelector("span").textContent=Lt?"\u0623\u0639\u064A\u062F\u064A \u0627\u0644\u0642\u0637\u0639":Ln.cutCakeBtn),Te()}function Ge(pt,Lt=0){$&&($.hidden=!pt),_t&&(_t.textContent=la[Lt%la.length]||Ln.switchMelodyBtn),Te()}function ut(pt,Lt=!1){Ee&&(Ee.hidden=!pt),xt&&(xt.textContent=Lt?"\u0623\u0639\u064A\u062F\u064A \u0639\u0631\u0636 \u0627\u0644\u062E\u0631\u064A\u0637\u0629":"\u0627\u0641\u062A\u062D\u064A \u062E\u0631\u064A\u0637\u0629 \u0633\u0645\u0627\u0621 \u0661/\u0661"),Te()}function ft(pt){nt&&(nt.hidden=!pt),Te()}function Ht(pt){Ze=!!pt,Ie(),Te()}function kt(pt){Ce&&(Ce.classList.toggle("is-active",!!pt),Ce.setAttribute("aria-pressed",String(!!pt)),Le&&(Le.textContent=pt?Ln.micListening:Ln.micBtn))}function Mn(pt){Z&&(Z.style.transform=`scaleX(${Math.max(0,Math.min(1,pt))})`)}function ti(pt){Ye=pt==="crane"?"crane":"lantern",Re.forEach(Lt=>{let b=Lt.dataset.carrier===Ye;Lt.classList.toggle("is-active",b),Lt.setAttribute("aria-pressed",String(b))})}function Mi(){S&&(S.open||S.showModal(),Ie(),Te())}function ns(){S?.open&&S.close()}function Es(){let pt=J?J.value.trim():"";m&&m({text:pt,mode:Ye}),J&&(J.value=""),ns()}return y&&y.addEventListener("click",()=>{ue&&(ve(),s&&s())}),M&&M.addEventListener("click",()=>{Oe(!Pe)}),U&&U.addEventListener("click",()=>{t&&t()}),P&&P.addEventListener("click",()=>{n&&n()}),N&&N.addEventListener("click",()=>{i&&i()}),F&&F.addEventListener("click",()=>{Oe(!1),r?r():e&&e()}),G&&G.addEventListener("click",()=>{a&&a()}),H&&H.addEventListener("click",()=>{l&&l()}),z&&z.addEventListener("click",()=>{c&&c()}),se&&se.addEventListener("click",()=>{x&&x()}),Xe&&Xe.addEventListener("click",()=>{O||(O=!0,Xe.classList.add("is-liked"),Xe.setAttribute("aria-pressed","true"),tt&&(tt.textContent=Ln.heartReactDone),o&&o(de))}),k&&k.addEventListener("click",Et),Ce&&Ce.addEventListener("click",()=>{h&&h()}),te&&te.addEventListener("click",()=>{u&&u()}),ne&&ne.addEventListener("click",()=>{d&&d()}),He&&He.addEventListener("click",()=>{p&&p()}),Ke&&Ke.addEventListener("click",()=>{f&&f()}),B&&B.addEventListener("click",()=>{_&&_()}),lt&&lt.addEventListener("click",()=>{v&&v()}),De&&De.addEventListener("click",()=>{E&&E()}),yt&&yt.addEventListener("click",()=>{p&&p()}),I&&I.addEventListener("click",()=>{x&&x()}),Re.forEach(pt=>pt.addEventListener("click",()=>ti(pt.dataset.carrier))),Ae&&Ae.addEventListener("click",Es),J&&J.addEventListener("keydown",pt=>{pt.key==="Enter"&&(pt.preventDefault(),Es())}),{setWorldReady:it,hideWelcomeGate:ve,isWelcomeOpen:()=>ge,showWhisper:Je,openNote:j,closeNote:me,setJournalProvider:pt=>{V=pt},updateDiscoveryCount:ze,updateCatMood:we,setCatBarVisible:Oe,setTableBarVisible:Zt,setSanctuaryBarVisible:Ot,setCandleBarVisible:xn,setCakeCutBarVisible:oe,setGiftBarVisible:Ge,setStarMapBarVisible:ut,setFireworksBarVisible:ft,setCutsceneActive:Ht,setMicActive:kt,setMicLevel:Mn,openWishDrawer:Mi,closeWishDrawer:ns,isModalOpen:()=>ge||xe()}}var ox=fn(()=>{Wp()});var Dw=hy(()=>{Fn();i_();s_();r_();l_();c_();d_();p_();np();Nu();F_();O_();Z_();J_();Q_();nx();sx();ox();Wp();var Qr=[{portrait:{pos:[.65,2.05,12.2],target:[0,1.35,6.2]},landscape:{pos:[.75,2.05,11.4],target:[0,1.35,6]},limits:{minDist:2.8,maxDist:9.2,minAz:-.78,maxAz:.78,minPol:.62,maxPol:1.52}},{portrait:{pos:[-1.15,2.68,11.45],target:[-3.35,.08,8.9]},landscape:{pos:[-1.55,2.15,11.4],target:[-3.1,.2,8.8]},limits:{minDist:2,maxDist:6.8,minAz:-1.15,maxAz:1.15,minPol:.42,maxPol:1.4}},{portrait:{pos:[.04,2.44,4.45],target:[0,1.24,-.02]},landscape:{pos:[.15,2.08,2.95],target:[0,1.24,-.02]},limits:{minDist:1.8,maxDist:6.8,minAz:-.95,maxAz:.95,minPol:.6,maxPol:1.5}},{portrait:{pos:[.02,1.98,2.02],target:[0,1.28,.06]},landscape:{pos:[.04,1.92,1.72],target:[0,1.28,.06]},limits:{minDist:1,maxDist:3.6,minAz:-1.35,maxAz:1.35,minPol:.5,maxPol:1.48}},{portrait:{pos:[1.25,2.18,-1.15],target:[2.75,1.15,-2.85]},landscape:{pos:[1.45,2.02,-1.45],target:[2.75,1.15,-2.85]},limits:{minDist:1.25,maxDist:18,minAz:-1.8,maxAz:1.2,minPol:.3,maxPol:2.24}},{portrait:{pos:[.05,1.82,-4.18],target:[.55,2.38,-16]},landscape:{pos:[.05,1.85,-4.35],target:[.55,2.38,-16]},limits:{minDist:5.5,maxDist:18.5,minAz:-.68,maxAz:.68,minPol:.55,maxPol:2.24}},{portrait:{pos:[-.15,1.85,-8.45],target:[1.05,2.75,-21]},landscape:{pos:[-.15,1.78,-8.55],target:[1.05,2.6,-21]},limits:{minDist:4.5,maxDist:17.5,minAz:-1.15,maxAz:1.15,minPol:.45,maxPol:2.18}}],ax={pos:[2.4,6.8,19.2],target:[0,2,3.8]},Vu={pos:[.95,1.62,.62],target:[1.02,1.24,-.24]},ca={pos:[.1,2.05,-4.5],target:[4,9.6,-18]},Wu={pos:[0,2.05,-4.4],target:[0,6.2,-16]},lx={pos:[8.8,8.6,17.2],target:[-.2,1.2,2.2]},cx=.72,hx=24,Xp=new A(0,1.4,-.04),Pw=new A(2.75,1.1,-2.85),Xu=new A(1.6,2,-16),Iw=new A(.25,2,-8.8);function ux(s){return s<.72?58:s<1?52:46}function qp(s,e){let t=Qr[s]||Qr[0];return e<.75?t.portrait:t.landscape}function jr(s,e=0){return!Array.isArray(s)||s.length===0?"":s[Math.abs(e)%s.length]}async function Lw(){let s=document.getElementById("world-canvas"),e=document.getElementById("context-lost-btn"),t=document.getElementById("btn-audio"),n=document.getElementById("btn-context"),i=document.getElementById("btn-zoom-in"),r=document.getElementById("btn-zoom-out"),o=document.getElementById("btn-reset-view"),a=document.getElementById("btn-overview"),l=Array.from(document.querySelectorAll("[data-preset]")),c=Array.from(document.querySelectorAll("[data-vista]")),h=U_(),u=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),f=u/d,p=Math.min(window.devicePixelRatio||1,u<900?1.75:2),x=new vu({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1});x.setPixelRatio(p),x.setSize(u,d,!1),x.toneMapping=Xr,x.toneMappingExposure=.96,x.shadowMap.enabled=!0,x.shadowMap.type=Vr;let m=new Lr;m.background=new _e(Ai.orangery.skyZenith);let _=new jo(x),v=new Au,T=_.fromScene(v,.04);v.dispose(),m.environment=T.texture,m.environmentIntensity=.2,_.dispose();let E=new Yn(ux(f),f,.1,140),w=qp(0,f);E.position.set(...w.pos);let y=new bu(E,s);y.target.set(...w.target),y.enableDamping=!0,y.dampingFactor=.08,y.enableRotate=!0,y.rotateSpeed=.4,y.enableZoom=!0,y.zoomSpeed=.78,y.enablePan=!1,y.minDistance=2.8,y.maxDistance=9.2,y.minPolarAngle=.62,y.maxPolarAngle=Math.PI*.72,y.touches={ONE:$i.ROTATE,TWO:$i.DOLLY_ROTATE},y.update();let g=new kn(u,d,{type:Pn,samples:x.capabilities.isWebGL2&&p<1.5?2:0}),M=new Iu(x,g);M.setPixelRatio(p),M.setSize(u,d),M.addPass(new Lu(m,E));let L=new sa(new le(u,d),.2,.38,.98);M.addPass(L),M.addPass(new Du);let C=!1,U=x.capabilities.getMaxAnisotropy(),P=N_({scene:m,pbr:null,initialPresetId:"orangery"});P.setPixelRatioUniform(p),g_(U).then(oe=>{P.applyPBRMaps(oe)}).catch(()=>{});let N=Y_({scene:m,preset:Ai.orangery,createHeroTulipBouquet:P.createHeroTulipBouquet,maxAnisotropy:U,autoStart:!1}),F=K_({scene:m,interactive:P.interactive,getGroundY:P.getGroundY,initialPos:P.catAnchorPoints.garden,maxAnisotropy:U,isAudioEnabled:()=>h.isEnabled()}),W=j_({scene:m,interactive:P.interactive,preset:Ai.orangery,glowTex:P.glowTex,sparkleTex:P.sparkleTex,getGroundY:P.getGroundY});W.flyBirdToPerch(0,!0);let G=tx({scene:m,interactive:P.interactive,preset:Ai.orangery,glowTex:P.glowTex,sparkleTex:P.sparkleTex,consoleTopAnchor:N.consoleTopAnchor,onStarIgnite:oe=>h.playStarSparkle(oe)}),H=ix({scene:m,glowTex:P.glowTex,sparkleTex:P.sparkleTex,onBurstAudio:oe=>h.playFireworkBurst(oe),onNameFormed:()=>P.setButterflyFinale(!0)});N.ready.then(()=>{G.syncConsoleAnchor(N.consoleTopAnchor)});function fe(){N.startLoading(),new Ru().load("world-assets/aarfontein_night_1k.hdr",Ge=>{Ge.mapping=qr,m.environment=Ge,m.environmentIntensity=.34,T&&(T.dispose(),T=null),C=!0},void 0,()=>{})}let z=0,se=!1,Se=!1,Ne=!1,he=0,k=0,ie=0,Me=0,ae=0,pe=0,Fe=0,mt=0,Be=0,Xe=0,tt=0,re=new Set,Ce=new Set,Le=new Map(Hl.map(oe=>[oe.id,oe])),Z={active:!1,startMs:0,dur:4e3,fromPos:new A,fromTarget:new A,toPos:new A,toTarget:new A},te=new A().copy(E.position),be=new A().copy(y.target),ne=new A,He=new A,Ke=new fl,$=new le,B=new _i,_t=new A,lt=new A,Ee=null,De=null;function xt(oe,Ge=!1){if(Ge||se){y.minDistance=cx,y.maxDistance=hx,y.minAzimuthAngle=-1/0,y.maxAzimuthAngle=1/0,y.minPolarAngle=.14,y.maxPolarAngle=Math.PI*.72;return}let ut=(Qr[oe]||Qr[0]).limits;y.minDistance=ut.minDist,y.maxDistance=ut.maxDist,y.minAzimuthAngle=ut.minAz,y.maxAzimuthAngle=ut.maxAz,y.minPolarAngle=ut.minPol,y.maxPolarAngle=ut.maxPol}function nt(oe,Ge,ut=!1){te.set(oe[0],oe[1],oe[2]),be.set(Ge[0],Ge[1],Ge[2]),ut?(Ne=!1,E.position.copy(te),y.target.copy(be),y.update()):Ne=!0}function yt(){Ne=!1,xt(0,!0);let oe=qp(0,E.aspect);Z.fromPos.set(...ax.pos),Z.fromTarget.set(...ax.target),Z.toPos.set(...oe.pos),Z.toTarget.set(...oe.target),Z.startMs=performance.now(),Z.active=!0,E.position.copy(Z.fromPos),y.target.copy(Z.fromTarget),y.update()}function I(){Ee&&Ee.updateCatMood(F.getMood(),F.getAffection())}function S(){return Hl.find(oe=>!Ce.has(oe.id))||null}function J(){let oe=S();W.setGuideTarget(oe?oe.guideAnchor:null),Ee&&Ee.updateDiscoveryCount(Ce.size,Hl.length)}function Ae(oe){if(!Le.has(oe))return!1;let Ge=!Ce.has(oe);return Ge&&(Ce.add(oe),J()),Ge}function Re(oe=0){let Ge=((Number(oe)||0)%$r.length+$r.length)%$r.length,ut=$r[Ge];return P.markLotusOpened(Ge),re.add(Ge),Ae("lotus"),h.playChime(659.25+Ge*75),F.setMood("affectionate"),F.addAffection(4),I(),Ee&&ut&&(Ee.openNote({badge:ut.badge,title:ut.title,body:ut.body}),re.size===$r.length?Ee.showWhisper("\u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A",Ln.lotusAllFound,6800):Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629 \u0648\u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A",jr(yr.pondReaction,Ge),5600)),ut}function ke(){let oe=h.isEnabled();t.classList.toggle("is-active",oe),t.setAttribute("aria-pressed",String(oe))}function Ye(){De&&De.stop(),Ee&&(Ee.setMicActive(!1),Ee.setMicLevel(0))}function ge(){z===3&&!se&&!Se&&P.state.candlesLit?(P.setCeremonyDim(.86),N.setDimFactor(.86)):(P.setCeremonyDim(0),N.setDimFactor(0))}function ue(){if(!P.state.candlesLit)return!1;P.extinguishCandles(),Ye(),h.playWhoosh(),F.reactToWind(),I(),ie&&clearTimeout(ie),P.setCeremonyDim(-.2),N.setDimFactor(-.2),ie=setTimeout(()=>{P.setCeremonyDim(0),N.setDimFactor(0)},3800);let oe=Le.get("candles");return Ae("candles"),Ee&&oe&&Ee.showWhisper(oe.animalLabel,oe.note,6800),Ue(),!0}function Ze(){z!==3&&j(3,!1),P.state.candlesLit&&ue(),P.triggerCakeCut(),h.playSliceSound(),F.walkTo(P.catAnchorPoints.cake,"EAT",Xp),F.spawnHearts(6),I(),Ee&&Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629",Ln.cakeCutWhisper,6800),Ue()}function Pe(){Me&&clearTimeout(Me),Z.active=!1,Se=!1,P.setGiftOpen(!1),h.playMusicBox(!1),z=5,se=!1,P.setCeremonyDim(.18),N.setDimFactor(.18),h.setSanctuaryAmbience(!1),G.setAmbientSkyPreview(!1,!1),G.setSanctuaryMode(!1),W.flyBirdToPerch(1,!1),xt(5,!0),nt(Wu.pos,Wu.target,!1),F.walkTo(P.catAnchorPoints.terrace,"DANCE",Xu),F.celebrate(),I(),P.setButterflyFinale(!1),H.launch(),Ee&&(Ee.setCutsceneActive(!0),Ee.showWhisper("\u0633\u0645\u0627\u0621 \u0644\u064A\u0644\u0629 \u0661/\u0661",Ln.fireworksWhisper,6800)),Ue(),Me=setTimeout(()=>{P.setButterflyFinale(!1),P.setCeremonyDim(0),N.setDimFactor(0),Ee&&Ee.setCutsceneActive(!1)},22e3)}function O(oe=!1){Z.active=!1,Se=!0,P.setGiftOpen(!0),oe&&(P.state.giftFactor=1),h.playMusicBox(!0),h.playLanternArp(),xt(2,!0),nt(Vu.pos,Vu.target,oe);let Ge=Le.get("musicbox");Ae("musicbox"),Ee&&Ge&&Ee.showWhisper(Ge.animalLabel,Ge.note,6400),Ue()}function de(){Se=!1,P.setGiftOpen(!1),h.playMusicBox(!1),j(2,!1)}function V(){P.state.envOpen=!0,h.playChime(587.33),Ae("envelope"),Ee&&Ee.openNote({badge:Xs.subtitle,title:Xs.title,body:Xs.body})}function xe(){G.triggerStarMap(),h.playLanternArp();let oe=Le.get("starmap");Ae("starmap"),Ee&&(Ee.setCutsceneActive(!0),Ee.showWhisper(oe?oe.animalLabel:"\u0637\u0627\u0626\u0631 \u0627\u0644\u0642\u0645\u0631",Ln.starMapRising,7800)),Ue(),k&&clearTimeout(k),k=setTimeout(()=>{z===4&&!se&&(xt(4,!0),nt(ca.pos,ca.target,!1)),setTimeout(()=>{Ee&&Ee.setCutsceneActive(!1)},11500)},3500)}function Ie({text:oe,mode:Ge}){let ut=(oe||"").trim()||Gp,ft=Ge==="crane"?"crane":"lantern";z!==5&&z!==6&&j(5,!1),G.launchWish({text:ut,mode:ft,startPos:Iw}),h.playLanternArp(),Ee&&Ee.showWhisper(ft==="crane"?Ln.carrierCrane:Ln.carrierLantern,ft==="crane"?Ln.wishLaunchedCrane:Ln.wishLaunchedLantern,5800)}function Te(){let oe=S();if(!oe){j(6,!1),F.celebrate(),I(),Ee&&Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629",Ln.journalAllDone,6200);return}Ee&&Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629",oe.hint,6800),j(oe.vistaIndex,!1),lt.set(oe.guideAnchor[0],oe.guideAnchor[1],oe.guideAnchor[2]);let Ge=oe.id==="lotus"?P.catAnchorPoints.pond:oe.id==="candles"?P.catAnchorPoints.cake:oe.id==="starmap"?P.catAnchorPoints.starmap:P.catAnchorPoints.table;W.showPawTrail(F.getPosition(),Ge),F.guideTo(Ge,lt),P.attractButterfliesToPoint(lt,4.5)}function it(){F.pet(),h.playChime(783.99),I(),Ee&&Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629",jr(yr.pet,ae++),5800)}function ve(){let oe=F.playWithStarToy();h.playChime(698.46),oe&&P.attractButterfliesToPoint(oe,4.5),I(),Ee&&Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629",jr(yr.play,pe++),5800)}function Je(){F.feedTreat(),h.playHeartChime(),I(),Ee&&Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629",jr(yr.treat,Fe++),5800)}De=B_({onIntensity:oe=>{P.setBreathLean(oe),Ee&&Ee.setMicLevel(oe)},onBlowComplete:()=>ue(),onDenied:()=>{Ye(),Ee&&Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629",Ln.micDenied,5600)}}),Ee=rx({onEnterWorld:()=>{h.enable(),h.playDramaticArrival(),h.setSanctuaryAmbience(!0),F.preloadAudio(),ke(),yt(),G.triggerMeteorShower(1),F.spawnHearts(6),F.walkTo(P.catAnchorPoints.garden,"DANCE",E.position),I(),setTimeout(()=>{z===0&&!Ee.isModalOpen()&&Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629",jr(yr.welcome,0),6800)},4200)},onFollowCat:Te,onCatPet:it,onCatPlay:ve,onCatTreat:Je,onCatGuide:Te,onHeartNote:()=>{h.playHeartChime(),F.setMood("affectionate"),F.addAffection(6),F.spawnHearts(6),I(),Ee.showWhisper("\u0627\u0644\u0642\u0637\u0629",jr(yr.letterReaction,mt++),5600)},onQuickOpenGift:()=>O(!1),onQuickOpenLetter:V,onSummonMeteor:()=>{G.triggerMeteorShower(2),h.playMeteorWish(),F.setMood("awed"),I(),Ee.showWhisper("\u0634\u0647\u0627\u0628 \u0661/\u0661",jr(yr.meteorReaction,tt++),6200)},onBlowMic:async()=>{if(!P.state.candlesLit)return;if(De.isActive()){Ye();return}Ee.setMicActive(!0),await De.start()||Ee.setMicActive(!1)},onBlowTap:ue,onCutCake:Ze,onRelightCandles:()=>{P.relightCandles(),P.resetCakeCut(),h.playChime(659.25),ge(),Ue()},onLaunchFireworks:Pe,onOpenWish:()=>Ee.openWishDrawer(),onLaunchWish:Ie,onSwitchMelody:()=>{let oe=(h.getMusicBoxMelody()+1)%la.length;h.setMusicBoxMelody(oe),P.cycleMusicBoxSpin(),Ee.setGiftBarVisible(!0,oe),Ee.showWhisper("\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649",`${Ln.melodyChangedPrefix}${la[oe]}`,4200)},onCloseGift:de,onOpenSecretFromJournal:oe=>{oe&&(j(oe.vistaIndex,!1),Ce.has(oe.id)?Ee.openNote({badge:oe.animalLabel,title:oe.title,body:oe.id==="envelope"?Xs.body:oe.note}):Ee.showWhisper(oe.animalLabel,oe.hint,6800))},onOpenStarMap:xe}),Ee.setJournalProvider(()=>({secrets:Hl,discovered:Ce,nextSecret:S()})),J(),y.addEventListener("start",()=>{Ne=!1,Z.active&&(Z.active=!1,!se&&!Se&&xt(z,!1)),k&&(clearTimeout(k),k=0)});function Ue(){l.forEach(Ge=>{let ut=Ge.dataset.preset===P.state.presetId;Ge.classList.toggle("is-active",ut),Ge.setAttribute("aria-pressed",String(ut))}),c.forEach(Ge=>{let ut=Number(Ge.dataset.vista),ft=!se&&ut===z;Ge.classList.toggle("is-active",ft),Ge.setAttribute("aria-pressed",String(ft))}),a.classList.toggle("is-active",se),a.setAttribute("aria-pressed",String(se));let oe=!se&&z===3;n.dataset.mode=oe?"candles":"lantern",n.setAttribute("aria-label",oe?"\u0625\u0637\u0641\u0627\u0621 \u0623\u0648 \u0625\u0634\u0639\u0627\u0644 \u0627\u0644\u0634\u0645\u0648\u0639":"\u0625\u0637\u0644\u0627\u0642 \u0623\u0645\u0646\u064A\u0629 \u0644\u0644\u0633\u0645\u0627\u0621"),n.classList.toggle("is-candles-out",oe&&!P.state.candlesLit),Ee&&(Ee.setTableBarVisible(!se&&z===2&&!Se),Ee.setSanctuaryBarVisible(!se&&z===6&&!Se),Ee.setCandleBarVisible(oe&&P.state.candlesLit&&!Se),Ee.setCakeCutBarVisible(oe&&!P.state.candlesLit&&!Se,P.isCakeCut()),Ee.setGiftBarVisible(Se,h.getMusicBoxMelody()),Ee.setStarMapBarVisible(!se&&z===4&&!Se,G.isStarMapOpen()),Ee.setFireworksBarVisible(!se&&z===5&&!Se))}function j(oe,Ge=!1){Z.active=!1,k&&(clearTimeout(k),k=0),z=(oe%Qr.length+Qr.length)%Qr.length,se=!1,z!==2&&Se&&(Se=!1,P.setGiftOpen(!1),h.playMusicBox(!1)),z!==3&&Ye(),z!==4&&G.finishRisingPaper(),Ee&&Ee.setCutsceneActive(!1),xt(z,!1);let ut=qp(z,E.aspect);nt(ut.pos,ut.target,Ge),h.setSanctuaryAmbience(!se&&(z===6||z===0)),G.setAmbientSkyPreview(!se&&z===6,Ge),G.setSanctuaryMode(!se&&z===6);let ft=P.catAnchorPoints;z===0?(W.flyBirdToPerch(0,Ge),F.walkTo(ft.garden,"SIT",E.position)):z===1?F.walkTo(ft.pond,"SIT",new A(-3.2,.2,8.9)):z===2?F.walkTo(ft.table,"SIT",Xp):z===3?F.walkTo(ft.cake,"SIT",Xp):z===4?F.walkTo(ft.starmap,"SIT",Pw):z===5?(W.flyBirdToPerch(1,Ge),F.walkTo(ft.terrace,"SIT",Xu)):z===6&&(W.flyBirdToPerch(2,Ge),F.cozyRest(ft.sanctuary,Xu),I(),!Ge&&Ee&&!Ee.isWelcomeOpen()&&Ee.showWhisper("\u0627\u0644\u062C\u0644\u0633\u0629 \u062A\u062D\u062A \u0627\u0644\u0642\u0645\u0631",Ln.sanctuaryWhisper,7e3)),ge(),Ue()}function me(oe=!1){Z.active=!1,se=!0,Se=!1,Ye(),h.setSanctuaryAmbience(!1),G.setAmbientSkyPreview(!1,oe),G.setSanctuaryMode(!1),P.setCeremonyDim(0),N.setDimFactor(0),xt(z,!0),nt(lx.pos,lx.target,oe),Ue()}function ze(oe,Ge=!1){Z.active=!1,ne.subVectors(E.position,y.target);let ut=Math.max(.01,ne.length()),ft=et.clamp(ut*oe,y.minDistance,y.maxDistance);ne.normalize().multiplyScalar(ft),be.copy(y.target),te.copy(y.target).add(ne),te.y=Math.max(.45,te.y),Ge?(Ne=!1,E.position.copy(te),y.update()):Ne=!0}function we(oe,Ge=!0){Z.active=!1;let ut=et.clamp(oe,cx,hx);ne.subVectors(E.position,y.target),ne.lengthSq()<1e-4&&ne.set(0,.35,1),ne.normalize().multiplyScalar(ut),be.copy(y.target),te.copy(y.target).add(ne),te.y=Math.max(.45,te.y),Ge?(Ne=!1,E.position.copy(te),y.update()):Ne=!0}function Oe(oe,Ge=!1){Ai[oe]&&(P.setPreset(oe,Ge),Ge&&(N.setPreset(Ai[oe],1),W.setPreset(Ai[oe],1),G.setPreset(Ai[oe],1)),Ue())}l.forEach(oe=>{oe.addEventListener("click",()=>{Oe(oe.dataset.preset,!1),h.playChime(oe.dataset.preset==="orangery"?523.25:oe.dataset.preset==="courtyard"?440:587.33)})}),c.forEach(oe=>{oe.addEventListener("click",()=>{j(Number(oe.dataset.vista),!1),h.playChime(493.88)})}),i.addEventListener("click",()=>ze(.68)),r.addEventListener("click",()=>ze(1.42)),o&&o.addEventListener("click",()=>{Se?nt(Vu.pos,Vu.target,!1):j(z,!1),h.playChime(440)}),a.addEventListener("click",()=>{se?j(z,!1):me(!1),h.playChime(392)}),t.addEventListener("click",()=>{h.toggle()&&(F.preloadAudio(),h.setSanctuaryAmbience(!se&&(z===6||z===0))),ke()}),n.addEventListener("click",()=>{!se&&z===3?P.state.candlesLit?ue():(P.relightCandles(),P.resetCakeCut(),h.playChime(659.25),ge(),Ue()):Ee.openWishDrawer()});let $e=null;function Et(oe,Ge){let ut=s.getBoundingClientRect();$.x=(oe-ut.left)/ut.width*2-1,$.y=-((Ge-ut.top)/ut.height)*2+1}s.addEventListener("pointerdown",oe=>{if(!oe.isPrimary){$e=null;return}$e={x:oe.clientX,y:oe.clientY,t:performance.now()}}),s.addEventListener("pointermove",oe=>{oe.isPrimary&&(Et(oe.clientX,oe.clientY),Ke.setFromCamera($,E),E.getWorldDirection(_t),B.setFromNormalAndCoplanarPoint(_t,y.target),Ke.ray.intersectPlane(B,He)&&P.setTouchPoint(He,.72))}),s.addEventListener("pointerup",oe=>{if(!oe.isPrimary||!$e||oe.target!==s||Ee.isModalOpen()){$e=null;return}let Ge=Math.hypot(oe.clientX-$e.x,oe.clientY-$e.y);if($e=null,Ge>=18)return;Et(oe.clientX,oe.clientY),Ke.setFromCamera($,E);let ut=Ke.intersectObjects(P.interactive,!1);if(ut.length>0){let ft=ut[0],Ht=ft.object.userData.interact;if(P.setTouchPoint(ft.point,1),Ht==="cake")P.state.candlesLit?ue():P.isCakeCut()?(P.relightCandles(),P.resetCakeCut(),h.playChime(659.25),ge(),Ue()):Ze();else if(Ht==="cat")it();else if(Ht==="bird"){W.hopBird(),h.playBirdChirp();let kt=Le.get("starmap");!Ce.has("starmap")&&kt?Ee.showWhisper(kt.animalLabel,kt.hint,6400):Ee.showWhisper("\u0637\u0627\u0626\u0631 \u0627\u0644\u0642\u0645\u0631",Ln.birdWishHint,6e3)}else if(Ht==="envelope"){let kt=P.toggleEnvelope();h.playChime(587.33),kt&&(Ae("envelope"),Ee.openNote({badge:Xs.subtitle,title:Xs.title,body:Xs.body}))}else if(Ht==="jar"){P.triggerJar(),h.playChime(783.99);let kt=zu[he%zu.length];he++,Ae("jar"),Ee.openNote({badge:"\u062C\u0631\u0629 \u0627\u0644\u064A\u0631\u0627\u0639\u0627\u062A",title:"\u0631\u0633\u0627\u0644\u0629 \u062F\u0627\u0641\u0626\u0629",body:kt})}else if(Ht==="gift")P.state.giftOpen?de():O(!1);else if(Ht==="starmap")xe();else if(Ht==="balloon"){let kt=Number(ft.object.userData.idx)||0;P.nudgeBalloon(kt),h.playChime(523.25+kt%4*55),Ee.showWhisper("\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0628\u0627\u0644\u0648\u0646",Gu[kt%Gu.length],5800)}else Ht==="lotus"?(P.triggerPondRipple(ft.uv,ft.point),W.attractKoiToPondPoint(ft.point),P.attractButterfliesToPoint(ft.point,4.5),Re(ft.object.userData.idx)):Ht==="pond"?(P.triggerPondRipple(ft.uv,ft.point),W.attractKoiToPondPoint(ft.point),h.playChime(392),Ee.showWhisper("\u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A",Ln.pondWhisper,5400)):Ht==="butterfly"?(P.flutterButterfly(ft.object.userData.idx),h.playButterflyFlutter(),F.addAffection(2),I(),Ee.showWhisper("\u0627\u0644\u0641\u0631\u0627\u0634\u0629",kp[Be++%kp.length],5400)):Ht==="meteor"&&G.catchMeteor(ft.object.userData.idx)&&(h.playMeteorWish(),F.setMood("awed"),F.addAffection(3),I(),Ee.showWhisper("\u0634\u0647\u0627\u0628 \u0661/\u0661",Hp[Xe++%Hp.length],6400));return}Ke.ray.at(9.5,He),P.setTouchPoint(He,1),(z===5||z===6)&&He.y>1.4?Ee.openWishDrawer():He.y>1.8&&(P.launchLantern(He.x,Math.max(1.6,He.y),He.z),h.playLanternArp())}),s.addEventListener("pointercancel",()=>{$e=null}),window.addEventListener("resize",()=>{let oe=Math.max(1,window.innerWidth),Ge=Math.max(1,window.innerHeight),ut=oe/Ge;p=Math.min(window.devicePixelRatio||1,oe<900?1.75:2),E.aspect=ut,E.fov=ux(ut),E.updateProjectionMatrix(),x.setPixelRatio(p),x.setSize(oe,Ge,!1),M.setPixelRatio(p),M.setSize(oe,Ge),L.setSize(oe,Ge),P.setPixelRatioUniform(p)});let Jt=!1;s.addEventListener("webglcontextlost",oe=>{oe.preventDefault(),Jt=!0,e.hidden=!1}),s.addEventListener("webglcontextrestored",()=>{Jt=!1,e.hidden=!0}),e.addEventListener("click",()=>window.location.reload()),xt(0,!1),Ue();try{await x.compileAsync(m,E)}finally{Ee.setWorldReady(!0),I(),setTimeout(fe,250)}let Zt=new Gr;Zt.connect(document);let Ot=performance.now();function xn(){if(requestAnimationFrame(xn),Jt)return;Zt.update();let oe=Math.min(Zt.getDelta(),.05),Ge=performance.now(),ut=Math.min(.35,Math.max(.001,(Ge-Ot)/1e3));Ot=Ge;let ft=Zt.getElapsed();if(Z.active){let Mn=Math.min(1,(Ge-Z.startMs)/Z.dur),ti=1-Math.pow(1-Mn,3);E.position.lerpVectors(Z.fromPos,Z.toPos,ti),y.target.lerpVectors(Z.fromTarget,Z.toTarget,ti),Mn>=1&&(Z.active=!1,xt(0,!1))}else if(Ne){let Mn=1-Math.exp(-4.4*ut);E.position.lerp(te,Mn),y.target.lerp(be,Mn),E.position.distanceTo(te)<.015&&y.target.distanceTo(be)<.015&&(E.position.copy(te),y.target.copy(be),Ne=!1)}y.update(),y.target.x=et.clamp(y.target.x,-11,11),y.target.y=et.clamp(y.target.y,.12,14),y.target.z=et.clamp(y.target.z,-26,14),E.position.y=Math.max(.45,E.position.y);let Ht=Ai[P.state.presetId],kt=1-Math.exp(-3.4*oe);P.update(ft,oe),N.setPreset(Ht,kt),W.setPreset(Ht,kt),G.setPreset(Ht,kt),N.update(ft,oe),G.update(ft,oe),H.update(ft,oe),F.update(oe),W.update(ft,oe),M.render()}requestAnimationFrame(xn),window.__WORLD_DEBUG__={enterWorld:()=>{Z.active=!1,Ee.hideWelcomeGate(),j(0,!0),h.enable(),F.preloadAudio(),ke(),I()},setVista:(oe,Ge=!0)=>j(oe,Ge),setPreset:(oe,Ge=!0)=>Oe(oe,Ge),setZoom:oe=>we(oe,!0),setOverview:(oe=!0)=>me(oe),openGiftMacro:(oe=!0)=>{z=2,O(oe)},closeGift:()=>de(),tapLotus:(oe=0)=>Re(oe),playWithCat:()=>{Ee.setCatBarVisible(!0);let oe=F.playWithStarToy();oe&&P.attractButterfliesToPoint(oe,4.5),I()},previewSanctuaryWithMeteor:()=>{j(6,!0),F.root.position.copy(P.catAnchorPoints.sanctuary),F.cozyRest(null,Xu),I(),G.debugSpawnHeroMeteor()},toggleCandles:()=>(P.state.candlesLit?ue():(P.relightCandles(),P.resetCakeCut(),ge(),Ue()),P.state.candlesLit),extinguishCandles:()=>ue(),cutCake:()=>Ze(),launchFireworks:()=>Pe(),previewFireworksNaba:()=>{Z.active=!1,z=5,se=!1,P.setCeremonyDim(.18),N.setDimFactor(.18),h.setSanctuaryAmbience(!1),G.setAmbientSkyPreview(!1,!0),G.setSanctuaryMode(!1),xt(5,!0),nt(Wu.pos,Wu.target,!0),P.snapButterfliesToFinale(),H.debugSeek(9.6),Ue()},triggerStarMap:()=>xe(),finishStarMapInstant:()=>{G.triggerStarMap(),G.finishRisingPaper(),z=4,xt(4,!0),nt(ca.pos,ca.target,!0),Ae("starmap"),Ue()},showSkyMapPose:()=>{xt(4,!0),nt(ca.pos,ca.target,!0)},launchWish:(oe=Gp,Ge="lantern")=>Ie({text:oe,mode:Ge}),openAllProps:()=>P.openAllProps(),followCat:()=>Te(),getPresets:()=>[...m_],getStats:()=>({drawCalls:x.info.render.calls,triangles:x.info.render.triangles,geometries:x.info.memory.geometries,textures:x.info.memory.textures,preset:P.state.presetId,vista:z,overview:se,giftOpen:P.state.giftOpen,candlesLit:P.state.candlesLit,cakeCut:P.isCakeCut(),dimFactor:Number(P.state.dimFactor.toFixed(2)),discoveredCount:Ce.size,foundLotusesCount:re.size,meteorCount:G.getActiveMeteorCount(),starMapOpen:G.isStarMapOpen(),starMapState:G.getStarMapState(),fireworks:H.getDebugInfo(),companions:W.getDebugInfo(),hdrLoaded:C,catLoaded:F.isLoaded(),catMood:F.getMood(),catAffection:F.getAffection(),catDebug:F.getDebugInfo(),decorLoaded:N.isLoaded(),decorCount:N.getLoadedCount(),welcomeOpen:Ee.isWelcomeOpen(),cameraDistance:Number(E.position.distanceTo(y.target).toFixed(2)),viewport:[window.innerWidth,window.innerHeight]})}}Lw().catch(s=>{console.error("3D world init failed:",s);let e=document.getElementById("btn-enter-world");e&&(e.disabled=!1,e.dataset.ready="true")})});export default Dw();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
