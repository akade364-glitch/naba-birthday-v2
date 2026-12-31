var Zt=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var _x=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function xx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Mx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function mo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function w0(){let s=mo("canvas");return s.style.display="block",s}function Ta(...s){let e="THREE."+s.shift();go?go("log",e,...s):console.log(e,...s)}function b0(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function dt(...s){s=b0(s);let e="THREE."+s.shift();if(go)go("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function mt(...s){s=b0(s);let e="THREE."+s.shift();if(go)go("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Pi(...s){let e=s.join(" ");e in Wp||(Wp[e]=!0,dt(...s))}function R0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Xi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[s&255]+$n[s>>8&255]+$n[s>>16&255]+$n[s>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function Tt(s,e,t){return Math.max(e,Math.min(t,s))}function of(s,e){return(s%e+e)%e}function Ex(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function vx(s,e,t){return s!==e?(t-s)/(e-s):0}function xa(s,e,t){return(1-t)*s+t*e}function Tx(s,e,t,n){return xa(s,e,1-Math.exp(-t*n))}function Sx(s,e=1){return e-Math.abs(of(s,e*2)-e)}function wx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function bx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Rx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ax(s,e){return s+Math.random()*(e-s)}function Cx(s){return s*(.5-Math.random())}function Px(s){s!==void 0&&(Xp=s);let e=Xp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ix(s){return s*_a}function Lx(s){return s*xr}function Dx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Nx(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function xl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Fx(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Yh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function lf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function Ux(){let s={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Vt&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(i.r=ho(i.r),i.g=ho(i.g),i.b=ho(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wi?va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xn]:{primaries:e,whitePoint:n,transfer:va,toXYZ:Yp,fromXYZ:Zp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:Yp,fromXYZ:Zp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),s}function ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ho(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function ed(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}function rd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function fd(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){hr.fromArray(s,r);let a=i.x*Math.abs(hr.x)+i.y*Math.abs(hr.y)+i.z*Math.abs(hr.z),l=e.dot(hr),c=t.dot(hr),h=n.dot(hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function im(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Xi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function rc(s,e,t,n,i,r){ro.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(la.x=r*ro.x-i*ro.y,la.y=i*ro.x+r*ro.y):la.copy(ro),s.copy(e),s.x+=la.x,s.y+=la.y,s.applyMatrix4(P0)}function Qx(s,e,t,n,i,r,o,a){let l;if(e.side===En?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===es,a),l===null)return null;gc.copy(a),gc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(gc);return c<t.near||c>t.far?null:{distance:c,point:gc.clone(),object:s}}function _c(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,cc),s.getVertexAttribute("position",l,hc),s.getVertexAttribute("position",c,uc);let h=Qx(s,e,t,n,cc,hc,uc,um);if(h){let u=new A;Mo.getBarycoord(um,cc,hc,uc,u),i&&(s.getVertexAttribute("uv",a,dc),s.getVertexAttribute("uv",l,fc),s.getVertexAttribute("uv",c,pc),h.uv=new re().addScaledVector(dc,u.x).addScaledVector(fc,u.y).addScaledVector(pc,u.z)),r&&(s.getVertexAttribute("uv1",a,dc),s.getVertexAttribute("uv1",l,fc),s.getVertexAttribute("uv1",c,pc),h.uv1=new re().addScaledVector(dc,u.x).addScaledVector(fc,u.y).addScaledVector(pc,u.z)),o&&(s.getVertexAttribute("normal",a,lm),s.getVertexAttribute("normal",l,cm),s.getVertexAttribute("normal",c,hm),h.normal=new A().addScaledVector(lm,u.x).addScaledVector(cm,u.y).addScaledVector(hm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};Mo.getNormal(cc,hc,uc,d.normal),h.face=d,h.barycoord=u}return h}function vc(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Vc.fromBufferAttribute(a,i),Wc.fromBufferAttribute(a,r),t.distanceSqToSegment(Vc,Wc,vd,Em)>n)return;vd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(vd);if(!(c<e.near||c>e.far))return{distance:c,point:Em.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function wm(s,e,t,n,i,r,o){let a=Pd.distanceSqToPoint(s);if(a<t){let l=new A;Pd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function cf(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}function Am(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function iy(s,e){let t=1-s;return t*t*e}function sy(s,e){return 2*(1-s)*s*e}function ry(s,e){return s*s*e}function ya(s,e,t,n){return iy(s,e)+sy(s,t)+ry(s,n)}function oy(s,e){let t=1-s;return t*t*t*e}function ay(s,e){let t=1-s;return 3*t*t*s*e}function ly(s,e){return 3*(1-s)*s*s*e}function cy(s,e){return s*s*s*e}function Ma(s,e,t,n,i){return oy(s,e)+ay(s,t)+ly(s,n)+cy(s,i)}function hy(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=I0(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=my(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let d=t;d<i;d+=t){let f=s[d],m=s[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ga(r,o,t,a,l,c,0),o}function I0(s,e,t,n,i){let r;if(i===by(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Cm(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Cm(o/n|0,s[o],s[o+1],r);return r&&bo(r,r.next)&&(Wa(r),r=r.next),r}function vr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(bo(t,t.next)||fn(t.prev,t,t.next)===0)){if(Wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ga(s,e,t,n,i,r,o){if(!s)return;!o&&r&&My(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?dy(s,n,i,r):uy(s)){e.push(l.i,s.i,c.i),Wa(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=fy(vr(s),e),Ga(s,e,t,n,i,r,2)):o===2&&py(s,e,t,n,i,r):Ga(vr(s),e,t,n,i,r,1);break}}}function uy(s){let e=s.prev,t=s,n=s.next;if(fn(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ma(i,a,r,l,o,c,m.x,m.y)&&fn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dy(s,e,t,n){let i=s.prev,r=s,o=s.next;if(fn(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),_=Id(f,m,e,t,n),E=Id(x,g,e,t,n),w=s.prevZ,M=s.nextZ;for(;w&&w.z>=_&&M&&M.z<=E;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=g&&w!==i&&w!==o&&ma(a,h,l,u,c,d,w.x,w.y)&&fn(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&ma(a,h,l,u,c,d,M.x,M.y)&&fn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=_;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=g&&w!==i&&w!==o&&ma(a,h,l,u,c,d,w.x,w.y)&&fn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=E;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&ma(a,h,l,u,c,d,M.x,M.y)&&fn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fy(s,e){let t=s;do{let n=t.prev,i=t.next.next;!bo(n,i)&&D0(n,t,t.next,i)&&Va(n,i)&&Va(i,n)&&(e.push(n.i,t.i,i.i),Wa(t),Wa(t.next),t=s=i),t=t.next}while(t!==s);return vr(t)}function py(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ty(o,a)){let l=N0(o,a);o=vr(o,o.next),l=vr(l,l.next),Ga(o,e,t,n,i,r,0),Ga(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function my(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=I0(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(vy(c))}i.sort(gy);for(let r=0;r<i.length;r++)t=_y(i[r],t);return t}function gy(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function _y(s,e){let t=xy(s,e);if(!t)return e;let n=N0(t,s);return vr(n,n.next),vr(t,t.next)}function xy(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(bo(s,t))return t;do{if(bo(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&L0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Va(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&yy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function yy(s,e){return fn(s.prev,s,e.prev)<0&&fn(e.next,s,s.next)<0}function My(s,e,t,n){let i=s;do i.z===0&&(i.z=Id(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ey(i)}function Ey(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Id(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function vy(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function L0(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ma(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&L0(s,e,t,n,i,r,o,a)}function Ty(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Sy(s,e)&&(Va(s,e)&&Va(e,s)&&wy(s,e)&&(fn(s.prev,s,e.prev)||fn(s,e.prev,e))||bo(s,e)&&fn(s.prev,s,s.next)>0&&fn(e.prev,e,e.next)>0)}function fn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function bo(s,e){return s.x===e.x&&s.y===e.y}function D0(s,e,t,n){let i=bc(fn(s,e,t)),r=bc(fn(s,e,n)),o=bc(fn(t,n,s)),a=bc(fn(t,n,e));return!!(i!==r&&o!==a||i===0&&wc(s,t,e)||r===0&&wc(s,n,e)||o===0&&wc(t,s,n)||a===0&&wc(t,e,n))}function wc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function bc(s){return s>0?1:s<0?-1:0}function Sy(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&D0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Va(s,e){return fn(s.prev,s,s.next)<0?fn(s,e,s.next)>=0&&fn(s,s.prev,e)>=0:fn(s,e,s.prev)<0||fn(s,s.next,e)<0}function wy(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function N0(s,e){let t=Ld(s.i,s.x,s.y),n=Ld(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cm(s,e,t,n){let i=Ld(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Wa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ld(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function by(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function Pm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Im(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function Ay(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Ur(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Lm(i))i.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Lm(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ei(s){let e={};for(let t=0;t<s.length;t++){let n=Ur(s[t]);for(let i in n)e[i]=n[i]}return e}function Lm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Cy(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function hf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}function ks(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ga(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Ly(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Dm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Dy(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function F0(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Ny(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Fy(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=F0(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Ny(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Nm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Fm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}function Uy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ms;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return Za;case"quaternion":return Es;case"bool":case"boolean":return ys;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function By(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Uy(s.type);if(s.times===void 0){let n=[],i=[];Dy(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ga(s.settings)&&(t.settings={inTangents:ks(s.settings.inTangents,Float32Array),outTangents:ks(s.settings.outTangents,Float32Array)}),t}function Um(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Oy(){this._document.hidden===!1&&this.reset()}function Gm(s,e){return s.distance-e.distance}function Hd(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Hd(r[o],e,t,!0)}}function Zy(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Ky(s){Math.abs(s)>65504&&dt("DataUtils.toHalfFloat(): Value out of range."),s=Tt(s,-65504,65504),fs.floatView[0]=s;let e=fs.uint32View[0],t=e>>23&511;return fs.baseTable[t]+((e&8388607)>>fs.shiftTable[t])}function Jy(s){let e=s>>10;return fs.uint32View[0]=fs.mantissaTable[fs.offsetTable[e]+(s&1023)]+fs.exponentTable[e],fs.floatView[0]}function ff(s,e,t,n){let i=$y(n);switch(t){case $d:return s*e;case dh:return s*e/i.components*i.byteLength;case fh:return s*e/i.components*i.byteLength;case $s:return s*e*2/i.components*i.byteLength;case ph:return s*e*2/i.components*i.byteLength;case jd:return s*e*3/i.components*i.byteLength;case Li:return s*e*4/i.components*i.byteLength;case mh:return s*e*4/i.components*i.byteLength;case hl:case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dl:case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _h:case yh:return Math.max(s,16)*Math.max(e,8)/4;case gh:case xh:return Math.max(s,8)*Math.max(e,8)/2;case Mh:case Eh:case Th:case Sh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vh:case pl:case wh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case kh:case zh:case Gh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Vh:case Wh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ml:case Xh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $y(s){switch(s){case fi:case Yd:return{byteLength:1,components:1};case No:case Zd:case pn:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case Vi:case ch:case Dn:return{byteLength:4,components:1};case Kd:case Jd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Zs,zi,Vm,zd,Wm,Ir,Xm,Lo,es,En,Bt,ws,Ks,rn,Gd,Vd,qm,Lr,Ym,Zm,Km,Jm,$m,jm,Qm,e0,Wd,Xd,t0,n0,i0,s0,r0,o0,a0,l0,c0,Lc,Dc,Nc,uo,Fc,Uc,Bc,Oc,ah,h0,u0,ts,nl,il,sl,rl,ol,Dr,al,Ad,d0,qd,bs,Js,Nr,ll,cn,ai,fo,hn,Do,cl,un,lh,Gi,fi,Yd,Zd,No,ch,Vi,Dn,pn,hh,uh,Fr,Kd,Jd,$d,jd,Li,$i,ns,dh,fh,$s,ph,mh,hl,ul,dl,fl,gh,_h,xh,yh,Mh,Eh,vh,Th,Sh,pl,wh,bh,Rh,Ah,Ch,Ph,Ih,Lh,Dh,Nh,Fh,Uh,Bh,Oh,Hh,kh,zh,Gh,Vh,Wh,ml,Xh,f0,p0,m0,gr,_r,Pc,Cd,fr,pr,Ea,qh,g0,Qd,gl,Fo,_0,_l,x0,Wi,Pt,Xn,va,Vt,Ic,y0,M0,E0,v0,ef,T0,S0,tf,nf,sf,rf,Ci,po,yx,Wp,go,A0,Ii,$n,Xp,_a,xr,$e,re,bt,A,ju,qp,Et,Qu,Yp,Zp,Ct,qr,Hc,Bx,_o,Ox,td,In,Gt,kc,Mn,Sa,zc,yt,Yr,Ui,Hx,kx,Us,Kl,yi,Kp,Jp,Ei,xo,zx,$p,Zr,as,Jl,ia,Gx,Vx,jp,Qp,em,tm,Wx,Kr,nd,id,sd,an,ot,Xx,yo,C0,Bi,lr,xe,jn,wa,yr,Oi,ls,od,cs,Jr,$r,nm,ad,ld,cd,hd,ud,dd,Mo,Ln,hs,Hi,$l,jr,Qr,eo,Bs,Os,cr,sa,jl,Ql,hr,qx,wn,ec,Yx,Ot,Eo,vo,St,Zx,ra,pd,li,Kx,Ai,md,to,Mi,oa,Zi,tc,nc,Ft,Mr,si,zs,gd,Jx,$x,ri,jx,Qn,bn,no,aa,io,so,ro,la,P0,ic,ca,sc,sm,_d,rm,zn,us,xd,oc,ac,ji,kt,om,ur,lc,am,cc,hc,uc,lm,cm,hm,dc,fc,pc,yd,mc,um,gc,J,ha,dm,fm,pm,ua,xc,Md,mm,Ed,ba,To,Gs,gm,ey,Ra,ms,oo,_m,yc,xm,ty,da,fa,ci,dr,ny,Mc,Vs,ym,Gc,Ws,Vc,Wc,Mm,pa,Ec,vd,Em,gs,vm,Tm,Aa,Ca,hi,Sm,Pd,Tc,Sc,oi,Pa,$t,_s,Ia,La,Mt,Da,Er,vt,ui,Na,Fa,vi,So,Xc,bm,Rm,Td,Sd,wd,Xs,Ua,qc,Ba,Yc,Oa,Ha,ka,Zc,Kc,za,wo,Dd,mr,Xa,Ry,xs,Tr,jt,Wt,_n,Sr,Rs,Py,Iy,dn,Ro,at,Ht,qa,Jc,$c,Qi,jc,Ya,Qc,eh,di,ys,Za,Ms,th,Es,vs,qs,wr,Ji,nh,U0,ki,ds,Nd,br,ao,ih,Ka,Rr,Ar,Ja,bd,Bm,Om,Ao,Rc,Ac,Ki,$a,Hs,Hm,km,Pn,Fd,ja,Ud,Gn,Ts,Bd,Cr,Ss,Rd,Qa,lo,co,Co,sh,Pr,rh,uf,Hy,df,ky,zy,Gy,Vy,Wy,Xy,qy,Cc,Od,sn,oh,Yy,Po,zm,el,Io,kd,tl,fs,Ys,pf=Zt(()=>{Zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vm=0,zd=1,Wm=2,Ir=1,Xm=2,Lo=3,es=0,En=1,Bt=2,ws=0,Ks=1,rn=2,Gd=3,Vd=4,qm=5,Lr=100,Ym=101,Zm=102,Km=103,Jm=104,$m=200,jm=201,Qm=202,e0=203,Wd=204,Xd=205,t0=206,n0=207,i0=208,s0=209,r0=210,o0=211,a0=212,l0=213,c0=214,Lc=0,Dc=1,Nc=2,uo=3,Fc=4,Uc=5,Bc=6,Oc=7,ah=0,h0=1,u0=2,ts=0,nl=1,il=2,sl=3,rl=4,ol=5,Dr=6,al=7,Ad="attached",d0="detached",qd=300,bs=301,Js=302,Nr=303,ll=304,cn=1e3,ai=1001,fo=1002,hn=1003,Do=1004,cl=1005,un=1006,lh=1007,Gi=1008,fi=1009,Yd=1010,Zd=1011,No=1012,ch=1013,Vi=1014,Dn=1015,pn=1016,hh=1017,uh=1018,Fr=1020,Kd=35902,Jd=35899,$d=1021,jd=1022,Li=1023,$i=1026,ns=1027,dh=1028,fh=1029,$s=1030,ph=1031,mh=1033,hl=33776,ul=33777,dl=33778,fl=33779,gh=35840,_h=35841,xh=35842,yh=35843,Mh=36196,Eh=37492,vh=37496,Th=37488,Sh=37489,pl=37490,wh=37491,bh=37808,Rh=37809,Ah=37810,Ch=37811,Ph=37812,Ih=37813,Lh=37814,Dh=37815,Nh=37816,Fh=37817,Uh=37818,Bh=37819,Oh=37820,Hh=37821,kh=36492,zh=36494,Gh=36495,Vh=36283,Wh=36284,ml=36285,Xh=36286,f0=2200,p0=2201,m0=2202,gr=2300,_r=2301,Pc=2302,Cd=2303,fr=2400,pr=2401,Ea=2402,qh=2500,g0=2501,Qd=0,gl=1,Fo=2,_0=3200,_l=0,x0=1,Wi="",Pt="srgb",Xn="srgb-linear",va="linear",Vt="srgb",Ic=7680,y0=519,M0=512,E0=513,v0=514,ef=515,T0=516,S0=517,tf=518,nf=519,sf=35044,rf="300 es",Ci=2e3,po=2001;yx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yx.Float16Array=Float16Array);Wp={},go=null;A0={[Lc]:Lc,[Nc]:Bc,[Fc]:Fc,[uo]:Uc,[Dc]:Dc,[Bc]:Nc,[Oc]:Oc,[Uc]:uo},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xp=1234567,_a=Math.PI/180,xr=180/Math.PI;$e={DEG2RAD:_a,RAD2DEG:xr,generateUUID:Xi,clamp:Tt,euclideanModulo:of,mapLinear:Ex,inverseLerp:vx,lerp:xa,damp:Tx,pingpong:Sx,smoothstep:wx,smootherstep:bx,randInt:Rx,randFloat:Ax,randFloatSpread:Cx,seededRandom:Px,degToRad:Ix,radToDeg:Lx,isPowerOfTwo:Dx,ceilPowerOfTwo:Nx,floorPowerOfTwo:xl,setQuaternionFromProperEuler:Fx,normalize:lf,denormalize:af},re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let _=1-a;if(g<.9995){let E=Math.acos(g),w=Math.sin(E);_=Math.sin(_*E)/w,a=Math.sin(a*E)/w,l=l*_+d*a,c=c*_+f*a,h=h*_+m*a,u=u*_+x*a}else{l=l*_+d*a,c=c*_+f*a,h=h*_+m*a,u=u*_+x*a;let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ju.copy(this).projectOnVector(e),this.sub(ju)}reflect(e){return this.sub(ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ju=new A,qp=new bt,Et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],_=i[6],E=i[1],w=i[4],M=i[7],S=i[2],v=i[5],p=i[8];return r[0]=o*x+a*E+l*S,r[3]=o*g+a*w+l*v,r[6]=o*_+a*M+l*p,r[1]=c*x+h*E+u*S,r[4]=c*g+h*w+u*v,r[7]=c*_+h*M+u*p,r[2]=d*x+f*E+m*S,r[5]=d*g+f*w+m*v,r[8]=d*_+f*M+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qu.makeScale(e,t)),this}rotate(e){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qu.makeRotation(-e)),this}translate(e,t){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qu=new Et,Yp=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zp=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct=Ux();Hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qr===void 0&&(qr=mo("canvas")),qr.width=e.width,qr.height=e.height;let i=qr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bx=0,_o=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ed(i[o].image)):r.push(ed(i[o]))}else r=ed(i);n.url=r}return t||(e.images[this.uuid]=n),n}};Ox=0,td=new A,In=class s extends Ii{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ai,i=ai,r=un,o=Gi,a=Li,l=fi,c=s.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Xi(),this.name="",this.source=new _o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(td).x}get height(){return this.source.getSize(td).y}get depth(){return this.source.getSize(td).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cn:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cn:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=qd;In.DEFAULT_ANISOTROPY=1;Gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(f+1)/2,S=(_+1)/2,v=(h+d)/4,p=(u+x)/4,y=(m+g)/4;return w>M&&w>S?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=v/n,r=p/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=v/i,r=y/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=p/r,i=y/r),this.set(n,i,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-x)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new _o(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sa=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},zc=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,x,g)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,x,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=m,_[11]=x,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),o=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hx,e,kx)}lookAt(e,t,n){let i=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Us.crossVectors(n,yi),Us.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Us.crossVectors(n,yi)),Us.normalize(),Kl.crossVectors(yi,Us),i[0]=Us.x,i[4]=Kl.x,i[8]=yi.x,i[1]=Us.y,i[5]=Kl.y,i[9]=yi.y,i[2]=Us.z,i[6]=Kl.z,i[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],_=n[14],E=n[3],w=n[7],M=n[11],S=n[15],v=i[0],p=i[4],y=i[8],D=i[12],C=i[1],B=i[5],N=i[9],F=i[13],R=i[2],U=i[6],G=i[10],z=i[14],ne=i[3],j=i[7],pe=i[11],de=i[15];return r[0]=o*v+a*C+l*R+c*ne,r[4]=o*p+a*B+l*U+c*j,r[8]=o*y+a*N+l*G+c*pe,r[12]=o*D+a*F+l*z+c*de,r[1]=h*v+u*C+d*R+f*ne,r[5]=h*p+u*B+d*U+f*j,r[9]=h*y+u*N+d*G+f*pe,r[13]=h*D+u*F+d*z+f*de,r[2]=m*v+x*C+g*R+_*ne,r[6]=m*p+x*B+g*U+_*j,r[10]=m*y+x*N+g*G+_*pe,r[14]=m*D+x*F+g*z+_*de,r[3]=E*v+w*C+M*R+S*ne,r[7]=E*p+w*B+M*U+S*j,r[11]=E*y+w*N+M*G+S*pe,r[15]=E*D+w*F+M*z+S*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],_=e[15],E=l*f-c*d,w=a*f-c*u,M=a*d-l*u,S=o*f-c*h,v=o*d-l*h,p=o*u-a*h;return t*(x*E-g*w+_*M)-n*(m*E-g*S+_*v)+i*(m*w-x*S+_*p)-r*(m*M-x*v+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],_=e[15],E=t*a-n*o,w=t*l-i*o,M=t*c-r*o,S=n*l-i*a,v=n*c-r*a,p=i*c-r*l,y=h*x-u*m,D=h*g-d*m,C=h*_-f*m,B=u*g-d*x,N=u*_-f*x,F=d*_-f*g,R=E*F-w*N+M*B+S*C-v*D+p*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return e[0]=(a*F-l*N+c*B)*U,e[1]=(i*N-n*F-r*B)*U,e[2]=(x*p-g*v+_*S)*U,e[3]=(d*v-u*p-f*S)*U,e[4]=(l*C-o*F-c*D)*U,e[5]=(t*F-i*C+r*D)*U,e[6]=(g*M-m*p-_*w)*U,e[7]=(h*p-d*M+f*w)*U,e[8]=(o*N-a*C+c*y)*U,e[9]=(n*C-t*N-r*y)*U,e[10]=(m*v-x*M+_*E)*U,e[11]=(u*M-h*v-f*E)*U,e[12]=(a*D-o*B-l*y)*U,e[13]=(t*B-n*D+i*y)*U,e[14]=(x*w-m*S-g*E)*U,e[15]=(h*S-u*w+d*E)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,x=o*h,g=o*u,_=a*u,E=l*c,w=l*h,M=l*u,S=n.x,v=n.y,p=n.z;return i[0]=(1-(x+_))*S,i[1]=(f+M)*S,i[2]=(m-w)*S,i[3]=0,i[4]=(f-M)*v,i[5]=(1-(d+_))*v,i[6]=(g+E)*v,i[7]=0,i[8]=(m+w)*p,i[9]=(g-E)*p,i[10]=(1-(d+x))*p,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Yr.set(i[0],i[1],i[2]).length(),a=Yr.set(i[4],i[5],i[6]).length(),l=Yr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ui.copy(this);let c=1/o,h=1/a,u=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,t.setFromRotationMatrix(Ui),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Ci,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Ci)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===po)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ci,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Ci)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===po)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yr=new A,Ui=new yt,Hx=new A(0,0,0),kx=new A(1,1,1),Us=new A,Kl=new A,yi=new A,Kp=new yt,Jp=new bt,Ei=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jp.setFromEuler(this),this.setFromQuaternion(Jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zx=0,$p=new A,Zr=new bt,as=new yt,Jl=new A,ia=new A,Gx=new A,Vx=new bt,jp=new A(1,0,0),Qp=new A(0,1,0),em=new A(0,0,1),tm={type:"added"},Wx={type:"removed"},Kr={type:"childadded",child:null},nd={type:"childremoved",child:null},id=!0,sd=!0,an=class s extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new Ei,n=new bt,i=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new Et}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=id,this.matrixWorldAutoUpdate=sd,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(jp,e)}rotateY(e){return this.rotateOnAxis(Qp,e)}rotateZ(e){return this.rotateOnAxis(em,e)}translateOnAxis(e,t){return $p.copy(e).applyQuaternion(this.quaternion),this.position.add($p.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jp,e)}translateY(e){return this.translateOnAxis(Qp,e)}translateZ(e){return this.translateOnAxis(em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jl.copy(e):Jl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(ia,Jl,this.up):as.lookAt(Jl,ia,this.up),this.quaternion.setFromRotationMatrix(as),i&&(as.extractRotation(i.matrixWorld),Zr.setFromRotationMatrix(as),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tm),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wx),nd.child=e,this.dispatchEvent(nd),nd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tm),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,Gx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,Vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd=e}};an.DEFAULT_UP=new A(0,1,0);ot=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),_=this._getHandJoint(c,x);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},C0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},lr={h:0,s:0,l:0};xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ct.workingColorSpace){if(e=of(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rd(o,r,e+1/3),this.g=rd(o,r,e),this.b=rd(o,r,e-1/3)}return Ct.colorSpaceToWorking(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=C0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Ct.workingToColorSpace(jn.copy(this),e),Math.round(Tt(jn.r*255,0,255))*65536+Math.round(Tt(jn.g*255,0,255))*256+Math.round(Tt(jn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(jn.copy(this),t);let n=jn.r,i=jn.g,r=jn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=Pt){Ct.workingToColorSpace(jn.copy(this),e);let t=jn.r,n=jn.g,i=jn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(lr),Bi.s===0&&(Bi.h=lr.h),lr.s===0&&(lr.h=Bi.h);let n=xa(Bi.h,lr.h,t),i=xa(Bi.s,lr.s,t),r=xa(Bi.l,lr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new xe;xe.NAMES=C0;wa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},yr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=new A,ls=new A,od=new A,cs=new A,Jr=new A,$r=new A,nm=new A,ad=new A,ld=new A,cd=new A,hd=new Gt,ud=new Gt,dd=new Gt,Mo=class s{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Oi.subVectors(e,t),i.cross(Oi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Oi.subVectors(i,t),ls.subVectors(n,t),od.subVectors(e,t);let o=Oi.dot(Oi),a=Oi.dot(ls),l=Oi.dot(od),c=ls.dot(ls),h=ls.dot(od),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return hd.setScalar(0),ud.setScalar(0),dd.setScalar(0),hd.fromBufferAttribute(e,t),ud.fromBufferAttribute(e,n),dd.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(hd,r.x),o.addScaledVector(ud,r.y),o.addScaledVector(dd,r.z),o}static isFrontFacing(e,t,n,i){return Oi.subVectors(n,t),ls.subVectors(e,t),Oi.cross(ls).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Oi.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Jr.subVectors(i,n),$r.subVectors(r,n),ad.subVectors(e,n);let l=Jr.dot(ad),c=$r.dot(ad);if(l<=0&&c<=0)return t.copy(n);ld.subVectors(e,i);let h=Jr.dot(ld),u=$r.dot(ld);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Jr,o);cd.subVectors(e,r);let f=Jr.dot(cd),m=$r.dot(cd);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector($r,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return nm.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(nm,a);let _=1/(g+x+d);return o=x*_,a=d*_,t.copy(n).addScaledVector(Jr,o).addScaledVector($r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$l.copy(n.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sa),jl.subVectors(this.max,sa),jr.subVectors(e.a,sa),Qr.subVectors(e.b,sa),eo.subVectors(e.c,sa),!fd(qx,jr,Qr,eo,jl)))return!1;Bs.subVectors(Qr,jr),Os.subVectors(eo,Qr),cr.subVectors(jr,eo);let t=[0,-Bs.z,Bs.y,0,-Os.z,Os.y,0,-cr.z,cr.y,Bs.z,0,-Bs.x,Os.z,0,-Os.x,cr.z,0,-cr.x,-Bs.y,Bs.x,0,-Os.y,Os.x,0,-cr.y,cr.x,0];return fd(t,jr,Qr,eo,jl)?(Ql.crossVectors(Bs,Os),t=[Ql.x,Ql.y,Ql.z],fd(t,jr,Qr,eo,jl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new A,new A,new A,new A,new A,new A,new A,new A],Hi=new A,$l=new Ln,jr=new A,Qr=new A,eo=new A,Bs=new A,Os=new A,cr=new A,sa=new A,jl=new A,Ql=new A,hr=new A,qx=[1,0,0,0,1,0,0,0,1];wn=new A,ec=new re,Yx=0,Ot=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lf(e,this.array)}},Eo=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vo=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}},St=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zx=new Ln,ra=new A,pd=new A,li=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ra,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(pd)),this.expandByPoint(ra.copy(e.center).sub(pd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kx=0,Ai=new yt,md=new an,to=new A,Mi=new Ln,oa=new Ln,Zi=new A,tc=new A,nc=new A,Ft=class s extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xx(e)?vo:Eo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(tc.addVectors(this.boundingBox.min,Mi.min),nc.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(tc),this.boundingBox.expandByPoint(nc)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];oa.setFromBufferAttribute(a),this.morphTargetsRelative?(tc.addVectors(Mi.min,oa.min),nc.addVectors(Mi.max,oa.max),Mi.expandByPoint(tc),Mi.expandByPoint(nc)):(Mi.expandByPoint(oa.min),Mi.expandByPoint(oa.max))}Mi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Zi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Zi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Zi.fromBufferAttribute(a,c),l&&(to.fromBufferAttribute(e,c),Zi.add(to)),i=Math.max(i,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new A,l[D]=new A;let h=new A,u=new A,d=new A,f=new re,m=new re,x=new re,g=new A,_=new A;function E(D,C,B){c[D]=c[C]=c[B]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,B),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,B),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(N),_.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(N),a[D].add(g),a[C].add(g),a[B].add(g),l[D].add(_),l[C].add(_),l[B].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,C=w.length;D<C;++D){let B=w[D],N=B.start,F=B.count;for(let R=N,U=Math.min(e.count,N+F);R<U;R+=3)E(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new A,S=new A,v=new A,p=new A;function y(D){v.fromBufferAttribute(i,D),p.copy(v);let C=a[D];M.copy(C),M.sub(v.multiplyScalar(v.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),S.crossVectors(p,C);let N=S.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,N)}for(let D=0,C=n.count;D<C;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zi.fromBufferAttribute(e,t),Zi.normalize(),e.setXYZ(t,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let _=0;_<h;_++)d[m++]=c[f++]}return new Ot(d,h,u)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sf,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=im(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=im(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};si=new A,zs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lf(e,this.data.array)}},gd=new A,Jx=new A,$x=new Et,ri=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=gd.subVectors(n,t).cross(Jx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(gd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$x.getNormalMatrix(e),i=this.coplanarPoint(gd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jx=0,Qn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Ks,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=Xd,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ic,this.stencilZFail=Ic,this.stencilZPass=Ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bn=class extends Qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},aa=new A,io=new A,so=new A,ro=new re,la=new re,P0=new yt,ic=new A,ca=new A,sc=new A,sm=new re,_d=new re,rm=new re,zn=class extends an{constructor(e=new bn){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mr(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new zs(n,3,0,!1)),no.setAttribute("uv",new zs(n,2,3,!1))}this.geometry=no,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),P0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;rc(ic.set(-.5,-.5,0),so,o,io,i,r),rc(ca.set(.5,-.5,0),so,o,io,i,r),rc(sc.set(.5,.5,0),so,o,io,i,r),sm.set(0,0),_d.set(1,0),rm.set(1,1);let a=e.ray.intersectTriangle(ic,ca,sc,!1,aa);if(a===null&&(rc(ca.set(-.5,.5,0),so,o,io,i,r),_d.set(0,1),a=e.ray.intersectTriangle(ic,sc,ca,!1,aa),a===null))return;let l=e.ray.origin.distanceTo(aa);l<e.near||l>e.far||t.push({distance:l,point:aa.clone(),uv:Mo.getInterpolation(aa,ic,ca,sc,sm,_d,rm,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};us=new A,xd=new A,oc=new A,ac=new A,ji=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){xd.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),ac.copy(this.origin).sub(xd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oc),a=ac.dot(this.direction),l=-ac.dot(oc),c=ac.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xd).addScaledVector(oc,d),f}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),i=us.dot(us)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,x=t.y-o.y,g=t.z-o.z,_=n.x-o.x,E=n.y-o.y,w=n.z-o.z,M=Math.abs(l),S=Math.abs(c),v=Math.abs(h),p,y,D,C,B,N,F,R,U,G,z,ne;if(M>=S&&M>=v?(D=l,N=u,U=m,ne=_,l>=0?(p=c,y=h,C=d,B=f,F=x,R=g,G=E,z=w):(p=h,y=c,C=f,B=d,F=g,R=x,G=w,z=E)):S>=v?(D=c,N=d,U=x,ne=E,c>=0?(p=h,y=l,C=f,B=u,F=g,R=m,G=w,z=_):(p=l,y=h,C=u,B=f,F=m,R=g,G=_,z=w)):(D=h,N=f,U=g,ne=w,h>=0?(p=l,y=c,C=u,B=d,F=m,R=x,G=_,z=E):(p=c,y=l,C=d,B=u,F=x,R=m,G=E,z=_)),D===0)return null;let j=p/D,pe=y/D,de=1/D,Ee=C-j*N,ke=B-pe*N,se=F-j*U,Be=R-pe*U,ze=G-j*ne,Ie=z-pe*ne,Ae=ze*Be-Ie*se,Le=Ee*Ie-ke*ze,ut=se*ke-Be*Ee;if(i){if(Ae<0||Le<0||ut<0)return null}else if((Ae<0||Le<0||ut<0)&&(Ae>0||Le>0||ut>0))return null;let ye=Ae+Le+ut;if(ye===0)return null;let X=de*(Ae*N+Le*U+ut*ne);return(ye>0?X<0:X>0)?null:this.at(X/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},om=new yt,ur=new ji,lc=new li,am=new A,cc=new A,hc=new A,uc=new A,lm=new A,cm=new A,hm=new A,dc=new re,fc=new re,pc=new re,yd=new Gt,mc=new Gt,um=new A,gc=new A,J=class extends an{constructor(e=new Ft,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){mc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(yd.fromBufferAttribute(o[c],t),a?mc.addScaledVector(yd,u):mc.addScaledVector(yd.sub(n),u))}n.add(mc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),ur.copy(e.ray).recast(e.near),!(lc.containsPoint(ur.origin)===!1&&(ur.intersectSphere(lc,am)===null||ur.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(om.copy(r).invert(),ur.copy(e.ray).applyMatrix4(om),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],_=o[g.materialIndex],E=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,S=w;M<S;M+=3){let v=a.getX(M),p=a.getX(M+1),y=a.getX(M+2);i=_c(this,_,e,n,c,h,u,v,p,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,_=x;g<_;g+=3){let E=a.getX(g),w=a.getX(g+1),M=a.getX(g+2);i=_c(this,o,e,n,c,h,u,E,w,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],_=o[g.materialIndex],E=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,S=w;M<S;M+=3){let v=M,p=M+1,y=M+2;i=_c(this,_,e,n,c,h,u,v,p,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,_=x;g<_;g+=3){let E=g,w=g+1,M=g+2;i=_c(this,o,e,n,c,h,u,E,w,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};ha=new Gt,dm=new Gt,fm=new Gt,pm=new Gt,ua=new Gt,xc=new A,Md=new li,mm=new yt,Ed=new ji,ba=class extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ad,this.bindMatrix=new yt,this.bindMatrixInverse=new yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xc),this.boundingBox.expandByPoint(xc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xc),this.boundingSphere.expandByPoint(xc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Md.copy(this.boundingSphere),Md.applyMatrix4(i),e.ray.intersectsSphere(Md)!==!1&&(mm.copy(i).invert(),Ed.copy(e.ray).applyMatrix4(mm),!(this.boundingBox!==null&&Ed.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ed)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ua.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ua),n.x=ua.x,n.y=ua.y,n.z=ua.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ad?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===d0?this.bindMatrixInverse.copy(this.bindMatrix).invert():dt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;dm.fromBufferAttribute(i.attributes.skinIndex,e),fm.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ha.copy(t),t.set(0,0,0,0)):(ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=fm.getComponent(r);if(o!==0){let a=dm.getComponent(r);pm.copy(ha).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(pm,o)}}return t.isVector4&&(t.w=ha.w),t.applyMatrix4(this.bindMatrixInverse)}},To=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gs=class extends In{constructor(e=null,t=1,n=1,i,r,o,a,l,c=hn,h=hn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gm=new yt,ey=new yt,Ra=class s{constructor(e=[],t=[]){this.uuid=Xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){dt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new yt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new yt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ey;gm.multiplyMatrices(a,t[r]),gm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gs(t,e,e,Li,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(dt("Skeleton: No bone found with UUID:",r),o=new To),this.bones.push(o),this.boneInverses.push(new yt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ms=class extends Ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oo=new yt,_m=new yt,yc=[],xm=new Ln,ty=new yt,da=new J,fa=new li,ci=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ty)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),xm.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(xm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),fa.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,oo),_m.multiplyMatrices(n,oo),da.matrixWorld=_m,da.raycast(e,yc);for(let o=0,a=yc.length;o<a;o++){let l=yc[o];l.instanceId=r,l.object=this,t.push(l)}yc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(i*this.count),i,this.count,dh,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dr=new li,ny=new re(.5,.5),Mc=new A,Vs=class{constructor(e=new ri,t=new ri,n=new ri,i=new ri,r=new ri,o=new ri){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],_=r[11],E=r[12],w=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-o,f-h,_-m,S-E).normalize(),i[1].setComponents(c+o,f+h,_+m,S+E).normalize(),i[2].setComponents(c+a,f+u,_+x,S+w).normalize(),i[3].setComponents(c-a,f-u,_-x,S-w).normalize(),n)i[4].setComponents(l,d,g,M).normalize(),i[5].setComponents(c-l,f-d,_-g,S-M).normalize();else if(i[4].setComponents(c-l,f-d,_-g,S-M).normalize(),t===Ci)i[5].setComponents(c+l,f+d,_+g,S+M).normalize();else if(t===po)i[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=ny.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Mc.x=i.normal.x>0?e.max.x:e.min.x,Mc.y=i.normal.y>0?e.max.y:e.min.y,Mc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ym=new yt,Gc=class s{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];ym.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Vs),n[i].setFromProjectionMatrix(ym,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Vs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}},Ws=class extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vc=new A,Wc=new A,Mm=new yt,pa=new ji,Ec=new li,vd=new A,Em=new A,gs=class extends an{constructor(e=new Ft,t=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Vc.fromBufferAttribute(t,i-1),Wc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vc.distanceTo(Wc);e.setAttribute("lineDistance",new St(n,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(i),Ec.radius+=r,e.ray.intersectsSphere(Ec)===!1)return;Mm.copy(i).invert(),pa.copy(e.ray).applyMatrix4(Mm);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let _=h.getX(x),E=h.getX(x+1),w=vc(this,e,pa,l,_,E,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),_=vc(this,e,pa,l,x,g,m-1);_&&t.push(_)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let _=vc(this,e,pa,l,x,x+1,x);_&&t.push(_)}if(this.isLineLoop){let x=vc(this,e,pa,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};vm=new A,Tm=new A,Aa=class extends gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)vm.fromBufferAttribute(t,i),Tm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vm.distanceTo(Tm);e.setAttribute("lineDistance",new St(n,1))}else dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ca=class extends gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hi=class extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sm=new yt,Pd=new ji,Tc=new li,Sc=new A,oi=class extends an{constructor(e=new Ft,t=new hi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(i),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;Sm.copy(i).invert(),Pd.copy(e.ray).applyMatrix4(Sm);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);Sc.fromBufferAttribute(u,g),wm(Sc,g,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Sc.fromBufferAttribute(u,m),wm(Sc,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Pa=class extends In{constructor(e=[],t=bs,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$t=class extends In{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_s=class extends In{constructor(e,t,n=Vi,i,r,o,a=hn,l=hn,c,h=$i,u=1){if(h!==$i&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends _s{constructor(e,t=Vi,n=bs,i,r,o=hn,a=hn,l,c=$i){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mt=class s extends Ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function m(x,g,_,E,w,M,S,v,p,y,D){let C=M/p,B=S/y,N=M/2,F=S/2,R=v/2,U=p+1,G=y+1,z=0,ne=0,j=new A;for(let pe=0;pe<G;pe++){let de=pe*B-F;for(let Ee=0;Ee<U;Ee++){let ke=Ee*C-N;j[x]=ke*E,j[g]=de*w,j[_]=R,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[_]=v>0?1:-1,h.push(j.x,j.y,j.z),u.push(Ee/p),u.push(1-pe/y),z+=1}}for(let pe=0;pe<y;pe++)for(let de=0;de<p;de++){let Ee=d+de+U*pe,ke=d+de+U*(pe+1),se=d+(de+1)+U*(pe+1),Be=d+(de+1)+U*pe;l.push(Ee,ke,Be),l.push(ke,se,Be),ne+=6}a.addGroup(f,ne,D),f+=ne,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Da=class s extends Ft{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,x=i+1,g=new A,_=new A;for(let E=0;E<=m;E++){let w=0,M=0,S=0,v=0;if(E<=n){let D=E/n,C=D*Math.PI/2;M=-h-e*Math.cos(C),S=e*Math.sin(C),v=-e*Math.cos(C),w=D*u}else if(E<=n+r){let D=(E-n)/r;M=-h+D*t,S=e,v=0,w=u+D*d}else{let D=(E-n-r)/n,C=D*Math.PI/2;M=h+e*Math.sin(C),S=e*Math.cos(C),v=e*Math.sin(C),w=u+d+D*u}let p=Math.max(0,Math.min(1,w/f)),y=0;E===0?y=-.5/i:E===m&&(y=.5/i);for(let D=0;D<=i;D++){let C=D/i,B=C*Math.PI*2,N=Math.sin(B),F=Math.cos(B);_.x=-S*F,_.y=M,_.z=S*N,a.push(_.x,_.y,_.z),g.set(-S*F,v,S*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+y,p)}if(E>0){let D=(E-1)*x;for(let C=0;C<i;C++){let B=D+C,N=D+C+1,F=E*x+C,R=E*x+C+1;o.push(B,N,F),o.push(N,R,F)}}}this.setIndex(o),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Er=class s extends Ft{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new A,h=new re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vt=class s extends Ft{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,_=0;E(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(f,2));function E(){let M=new A,S=new A,v=0,p=(t-e)/n;for(let y=0;y<=r;y++){let D=[],C=y/r,B=C*(t-e)+e;for(let N=0;N<=i;N++){let F=N/i,R=F*l+a,U=Math.sin(R),G=Math.cos(R);S.x=B*U,S.y=-C*n+g,S.z=B*G,u.push(S.x,S.y,S.z),M.set(U,p,G).normalize(),d.push(M.x,M.y,M.z),f.push(F,1-C),D.push(m++)}x.push(D)}for(let y=0;y<i;y++)for(let D=0;D<r;D++){let C=x[D][y],B=x[D+1][y],N=x[D+1][y+1],F=x[D][y+1];(e>0||D!==0)&&(h.push(C,B,F),v+=3),(t>0||D!==r-1)&&(h.push(B,N,F),v+=3)}c.addGroup(_,v,0),_+=v}function w(M){let S=m,v=new re,p=new A,y=0,D=M===!0?e:t,C=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),m++;let B=m;for(let N=0;N<=i;N++){let R=N/i*l+a,U=Math.cos(R),G=Math.sin(R);p.x=D*G,p.y=g*C,p.z=D*U,u.push(p.x,p.y,p.z),d.push(0,C,0),v.x=U*.5+.5,v.y=G*.5*C+.5,f.push(v.x,v.y),m++}for(let N=0;N<i;N++){let F=S+N,R=B+N;M===!0?h.push(R,R+1,F):h.push(R+1,R,F),y+=3}c.addGroup(_,y,M===!0?1:2),_+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ui=class s extends vt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Na=class s extends Ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let w=new A,M=new A,S=new A;for(let v=0;v<t.length;v+=3)f(t[v+0],w),f(t[v+1],M),f(t[v+2],S),l(w,M,S,E)}function l(E,w,M,S){let v=S+1,p=[];for(let y=0;y<=v;y++){p[y]=[];let D=E.clone().lerp(M,y/v),C=w.clone().lerp(M,y/v),B=v-y;for(let N=0;N<=B;N++)N===0&&y===v?p[y][N]=D:p[y][N]=D.clone().lerp(C,N/B)}for(let y=0;y<v;y++)for(let D=0;D<2*(v-y)-1;D++){let C=Math.floor(D/2);D%2===0?(d(p[y][C+1]),d(p[y+1][C]),d(p[y][C])):(d(p[y][C+1]),d(p[y+1][C+1]),d(p[y+1][C]))}}function c(E){let w=new A;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(E),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let E=new A;for(let w=0;w<r.length;w+=3){E.x=r[w+0],E.y=r[w+1],E.z=r[w+2];let M=g(E)/2/Math.PI+.5,S=_(E)/Math.PI+.5;o.push(M,1-S)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){let w=o[E+0],M=o[E+2],S=o[E+4],v=Math.max(w,M,S),p=Math.min(w,M,S);v>.9&&p<.1&&(w<.2&&(o[E+0]+=1),M<.2&&(o[E+2]+=1),S<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function f(E,w){let M=E*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function m(){let E=new A,w=new A,M=new A,S=new A,v=new re,p=new re,y=new re;for(let D=0,C=0;D<r.length;D+=9,C+=6){E.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),v.set(o[C+0],o[C+1]),p.set(o[C+2],o[C+3]),y.set(o[C+4],o[C+5]),S.copy(E).add(w).add(M).divideScalar(3);let B=g(S);x(v,C+0,E,B),x(p,C+2,w,B),x(y,C+4,M,B)}}function x(E,w,M,S){S<0&&E.x===1&&(o[w]=E.x-1),M.x===0&&M.z===0&&(o[w]=S/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function _(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Fa=class s extends Na{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new re:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,i=[],r=[],o=[],a=new A,l=new yt;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Tt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Tt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},So=class extends vi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends So{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};bm=new A,Rm=new A,Td=new cf,Sd=new cf,wd=new cf,Xs=class extends vi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Rm.subVectors(i[0],i[1]).add(i[0]),c=Rm);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(bm.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=bm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Td.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Sd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),wd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Td.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Td.calc(l),Sd.calc(l),wd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ua=class extends vi{constructor(e=new re,t=new re,n=new re,i=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ma(e,i.x,r.x,o.x,a.x),Ma(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qc=class extends vi{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ma(e,i.x,r.x,o.x,a.x),Ma(e,i.y,r.y,o.y,a.y),Ma(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends vi{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends vi{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends vi{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ya(e,i.x,r.x,o.x),ya(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends vi{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ya(e,i.x,r.x,o.x),ya(e,i.y,r.y,o.y),ya(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Am(a,l.x,c.x,h.x,u.x),Am(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new re().fromArray(i))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:Xs,CubicBezierCurve:Ua,CubicBezierCurve3:qc,EllipseCurve:So,LineCurve:Ba,LineCurve3:Yc,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Ha,SplineCurve:ka}),Kc=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Zc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},za=class extends Kc{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ba(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Oa(this.currentPoint.clone(),new re(e,t),new re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ua(this.currentPoint.clone(),new re(e,t),new re(n,i),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ka(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new So(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wo=class extends za{constructor(e){super(e),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new za().fromJSON(i))}return this}};Dd=class{static triangulate(e,t,n=2){return hy(e,t,n)}},mr=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Pm(e),Im(n,e);let o=e.length;t.forEach(Pm);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Im(n,t[l]);let a=Dd.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Xa=class s extends Ft{constructor(e=new wo([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new St(i,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Ry,w,M=!1,S,v,p,y;if(_){w=_.getSpacedPoints(h),M=!0,d=!1;let te=_.isCatmullRomCurve3?_.closed:!1;S=_.computeFrenetFrames(h,te),v=new A,p=new A,y=new A}d||(g=0,f=0,m=0,x=0);let D=a.extractPoints(c),C=D.shape,B=D.holes;!mr.isClockWise(C)&&(C=C.reverse());for(let te=0,Se=B.length;te<Se;te++){let Y=B[te];mr.isClockWise(Y)&&(B[te]=Y.reverse())}function F(te){let Y=10000000000000001e-36,me=te[0];for(let _e=1;_e<=te.length;_e++){let ce=_e%te.length,K=te[ce],Ge=K.x-me.x,He=K.y-me.y,Ve=Ge*Ge+He*He,k=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(me.x),Math.abs(me.y)),Ye=Y*k*k;if(Ve<=Ye){te.splice(ce,1),_e--;continue}me=K}}F(C),B.forEach(F);let R=B.length,U=C;for(let te=0;te<R;te++){let Se=B[te];C=C.concat(Se)}function G(te,Se,Y){return Se||mt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(Se,Y)}let z=C.length;function ne(te,Se,Y){let me,_e,ce,K=te.x-Se.x,Ge=te.y-Se.y,He=Y.x-te.x,Ve=Y.y-te.y,k=K*K+Ge*Ge,Ye=K*Ve-Ge*He;if(Math.abs(Ye)>Number.EPSILON){let Pe=Math.sqrt(k),ct=Math.sqrt(He*He+Ve*Ve),ae=Se.x-Ge/Pe,We=Se.y+K/Pe,qe=Y.x-Ve/ct,Z=Y.y+He/ct,P=((qe-ae)*Ve-(Z-We)*He)/(K*Ve-Ge*He);me=ae+K*P-te.x,_e=We+Ge*P-te.y;let T=me*me+_e*_e;if(T<=2)return new re(me,_e);ce=Math.sqrt(T/2)}else{let Pe=!1;K>Number.EPSILON?He>Number.EPSILON&&(Pe=!0):K<-Number.EPSILON?He<-Number.EPSILON&&(Pe=!0):Math.sign(Ge)===Math.sign(Ve)&&(Pe=!0),Pe?(me=-Ge,_e=K,ce=Math.sqrt(k)):(me=K,_e=Ge,ce=Math.sqrt(k/2))}return new re(me/ce,_e/ce)}let j=[];for(let te=0,Se=U.length,Y=Se-1,me=te+1;te<Se;te++,Y++,me++)Y===Se&&(Y=0),me===Se&&(me=0),j[te]=ne(U[te],U[Y],U[me]);let pe=[],de,Ee=j.concat();for(let te=0,Se=R;te<Se;te++){let Y=B[te];de=[];for(let me=0,_e=Y.length,ce=_e-1,K=me+1;me<_e;me++,ce++,K++)ce===_e&&(ce=0),K===_e&&(K=0),de[me]=ne(Y[me],Y[ce],Y[K]);pe.push(de),Ee=Ee.concat(de)}let ke;if(g===0)ke=mr.triangulateShape(U,B);else{let te=[],Se=[];for(let Y=0;Y<g;Y++){let me=Y/g,_e=f*Math.cos(me*Math.PI/2),ce=m*Math.sin(me*Math.PI/2)+x;for(let K=0,Ge=U.length;K<Ge;K++){let He=G(U[K],j[K],ce);Le(He.x,He.y,-_e),me===0&&te.push(He)}for(let K=0,Ge=R;K<Ge;K++){let He=B[K];de=pe[K];let Ve=[];for(let k=0,Ye=He.length;k<Ye;k++){let Pe=G(He[k],de[k],ce);Le(Pe.x,Pe.y,-_e),me===0&&Ve.push(Pe)}me===0&&Se.push(Ve)}}ke=mr.triangulateShape(te,Se)}let se=ke.length,Be=m+x;for(let te=0;te<z;te++){let Se=d?G(C[te],Ee[te],Be):C[te];M?(p.copy(S.normals[0]).multiplyScalar(Se.x),v.copy(S.binormals[0]).multiplyScalar(Se.y),y.copy(w[0]).add(p).add(v),Le(y.x,y.y,y.z)):Le(Se.x,Se.y,0)}for(let te=1;te<=h;te++)for(let Se=0;Se<z;Se++){let Y=d?G(C[Se],Ee[Se],Be):C[Se];M?(p.copy(S.normals[te]).multiplyScalar(Y.x),v.copy(S.binormals[te]).multiplyScalar(Y.y),y.copy(w[te]).add(p).add(v),Le(y.x,y.y,y.z)):Le(Y.x,Y.y,u/h*te)}for(let te=g-1;te>=0;te--){let Se=te/g,Y=f*Math.cos(Se*Math.PI/2),me=m*Math.sin(Se*Math.PI/2)+x;for(let _e=0,ce=U.length;_e<ce;_e++){let K=G(U[_e],j[_e],me);Le(K.x,K.y,u+Y)}for(let _e=0,ce=B.length;_e<ce;_e++){let K=B[_e];de=pe[_e];for(let Ge=0,He=K.length;Ge<He;Ge++){let Ve=G(K[Ge],de[Ge],me);M?Le(Ve.x,Ve.y+w[h-1].y,w[h-1].x+Y):Le(Ve.x,Ve.y,u+Y)}}}ze(),Ie();function ze(){let te=i.length/3;if(d){let Se=0,Y=z*Se;for(let me=0;me<se;me++){let _e=ke[me];ut(_e[2]+Y,_e[1]+Y,_e[0]+Y)}Se=h+g*2,Y=z*Se;for(let me=0;me<se;me++){let _e=ke[me];ut(_e[0]+Y,_e[1]+Y,_e[2]+Y)}}else{for(let Se=0;Se<se;Se++){let Y=ke[Se];ut(Y[2],Y[1],Y[0])}for(let Se=0;Se<se;Se++){let Y=ke[Se];ut(Y[0]+z*h,Y[1]+z*h,Y[2]+z*h)}}n.addGroup(te,i.length/3-te,0)}function Ie(){let te=i.length/3,Se=0;Ae(U,Se),Se+=U.length;for(let Y=0,me=B.length;Y<me;Y++){let _e=B[Y];Ae(_e,Se),Se+=_e.length}n.addGroup(te,i.length/3-te,1)}function Ae(te,Se){let Y=te.length;for(;--Y>=0;){let me=Y,_e=Y-1;_e<0&&(_e=te.length-1);for(let ce=0,K=h+g*2;ce<K;ce++){let Ge=z*ce,He=z*(ce+1),Ve=Se+me+Ge,k=Se+_e+Ge,Ye=Se+_e+He,Pe=Se+me+He;ye(Ve,k,Ye,Pe)}}}function Le(te,Se,Y){l.push(te),l.push(Se),l.push(Y)}function ut(te,Se,Y){X(te),X(Se),X(Y);let me=i.length/3,_e=E.generateTopUV(n,i,me-3,me-2,me-1);Oe(_e[0]),Oe(_e[1]),Oe(_e[2])}function ye(te,Se,Y,me){X(te),X(Se),X(me),X(Se),X(Y),X(me);let _e=i.length/3,ce=E.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);Oe(ce[0]),Oe(ce[1]),Oe(ce[3]),Oe(ce[1]),Oe(ce[2]),Oe(ce[3])}function X(te){i.push(l[te*3+0]),i.push(l[te*3+1]),i.push(l[te*3+2])}function Oe(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ay(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Zc[i.type]().fromJSON(i)),new s(n,e.options)}},Ry={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new re(r,o),new re(a,l),new re(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],_=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new re(o,1-l),new re(c,1-u),new re(d,1-m),new re(x,1-_)]:[new re(a,1-l),new re(h,1-u),new re(f,1-m),new re(g,1-_)]}};xs=class s extends Ft{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Tt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new A,d=new re,f=new A,m=new A,x=new A,g=0,_=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:g=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,f.x=_*1,f.y=-g,f.z=_*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,f.x=_*1,f.y=-g,f.z=_*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let E=0;E<=t;E++){let w=n+E*h*i,M=Math.sin(w),S=Math.cos(w);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*M,u.y=e[v].y,u.z=e[v].x*S,o.push(u.x,u.y,u.z),d.x=E/t,d.y=v/(e.length-1),a.push(d.x,d.y);let p=l[3*v+0]*M,y=l[3*v+1],D=l[3*v+0]*S;c.push(p,y,D)}}for(let E=0;E<t;E++)for(let w=0;w<e.length-1;w++){let M=w+E*e.length,S=M,v=M+e.length,p=M+e.length+1,y=M+1;r.push(S,v,y),r.push(p,y,v)}this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(a,2)),this.setAttribute("normal",new St(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Tr=class s extends Na{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},jt=class s extends Ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],x=[],g=[];for(let _=0;_<h;_++){let E=_*d-o;for(let w=0;w<c;w++){let M=w*u-r;m.push(M,-E,0),x.push(0,0,1),g.push(w/a),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let E=0;E<a;E++){let w=E+c*_,M=E+c*(_+1),S=E+1+c*(_+1),v=E+1+c*_;f.push(w,M,v),f.push(M,S,v)}this.setIndex(f),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Wt=class s extends Ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,d=new A,f=[],m=[],x=[],g=[];for(let _=0;_<=n;_++){let E=[],w=_/n,M=o+w*a,S=e*Math.cos(M),v=Math.sqrt(e*e-S*S),p=0;_===0&&o===0?p=.5/t:_===n&&l===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let D=y/t,C=i+D*r;u.x=-v*Math.cos(C),u.y=S,u.z=v*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(D+p,1-w),E.push(c++)}h.push(E)}for(let _=0;_<n;_++)for(let E=0;E<t;E++){let w=h[_][E+1],M=h[_][E],S=h[_+1][E],v=h[_+1][E+1];(_!==0||o>0)&&f.push(w,M,v),(_!==n-1||l<Math.PI)&&f.push(M,S,v)}this.setIndex(f),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_n=class s extends Ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new A,f=new A,m=new A;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let _=0;_<=i;_++){let E=_/i*r;f.x=(e+t*Math.cos(g))*Math.cos(E),f.y=(e+t*Math.cos(g))*Math.sin(E),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(E),d.y=e*Math.sin(E),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(_/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let _=(i+1)*x+g-1,E=(i+1)*(x-1)+g-1,w=(i+1)*(x-1)+g,M=(i+1)*x+g;l.push(_,E,M),l.push(E,w,M)}this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Sr=class s extends Ft{constructor(e=new Ha(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new re,h=new A,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(f,2));function x(){for(let w=0;w<t;w++)g(w);g(r===!1?t:0),E(),_()}function g(w){h=e.getPointAt(w/t,h);let M=o.normals[w],S=o.binormals[w];for(let v=0;v<=i;v++){let p=v/i*Math.PI*2,y=Math.sin(p),D=-Math.cos(p);l.x=D*M.x+y*S.x,l.y=D*M.y+y*S.y,l.z=D*M.z+y*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function _(){for(let w=1;w<=t;w++)for(let M=1;M<=i;M++){let S=(i+1)*(w-1)+(M-1),v=(i+1)*w+(M-1),p=(i+1)*w+M,y=(i+1)*(w-1)+M;m.push(S,v,y),m.push(v,p,y)}}function E(){for(let w=0;w<=t;w++)for(let M=0;M<=i;M++)c.x=w/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Zc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Rs={clone:Ur,merge:ei},Py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Py,this.fragmentShader=Iy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Cy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(i.value);break;case"v2":this.uniforms[n].value=new re().fromArray(i.value);break;case"v3":this.uniforms[n].value=new A().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Gt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ro=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},at=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ht=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},qa=class extends Qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=ah,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jc=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends Qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fr,endingEnd:fr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case pr:r=e,a=2*t-n;break;case Ea:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pr:o=e,l=2*n-t;break;case Ea:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,_=-d*g+2*d*x-d*m,E=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,w=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let S=0;S!==a;++S)r[S]=_*o[h+S]+E*o[c+S]+w*o[l+S]+M*o[u+S];return r}},Ya=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Qc=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},eh=class extends Qi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(i-t),x=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let x=o[c+m],g=o[l+m],_=f*d+m*2,E=u[_],w=u[_+1],M=e*d+m*2,S=h[M],v=h[M+1],p=Fy(n,t,E,S,i);r[m]=F0(p,x,w,v,g)}return r}};di=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ga(e.settings)&&(n.settings={inTangents:ks(e.settings.inTangents,Array),outTangents:ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case Pc:t=this.InterpolantFactoryMethodSmooth;break;case Cd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return Pc;case this.InterpolantFactoryMethodBezier:return Cd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ga(this.settings)&&(Nm(this.settings.inTangents,e),Nm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ga(this.settings)&&(Fm(this.settings.inTangents,e),Fm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){mt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Mx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ga(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=_r;ys=class extends di{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=gr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;Za=class extends di{constructor(e,t,n,i){super(e,t,n,i)}};Za.prototype.ValueTypeName="color";Ms=class extends di{constructor(e,t,n,i){super(e,t,n,i)}};Ms.prototype.ValueTypeName="number";th=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)bt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Es=class extends di{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};Es.prototype.ValueTypeName="quaternion";Es.prototype.InterpolantFactoryMethodSmooth=void 0;vs=class extends di{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=gr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;qs=class extends di{constructor(e,t,n,i){super(e,t,n,i)}};qs.prototype.ValueTypeName="vector";wr=class{constructor(e="",t=-1,n=[],i=qh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(By(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(di.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Ly(l);l=Dm(l,1,h),c=Dm(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ms(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Ji={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Um(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Um(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};nh=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U0=new nh,ki=class{constructor(e){this.manager=e!==void 0?e:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";ds={},Nd=class extends Error{constructor(e,t){super(e),this.response=t}},br=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ji.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ds[e]!==void 0){ds[e].push({onLoad:t,onProgress:n,onError:i});return}ds[e]=[],ds[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&dt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ds[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(_){E();function E(){u.read().then(({done:w,value:M})=>{if(w)_.close();else{x+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let v=0,p=h.length;v<p;v++){let y=h[v];y.onProgress&&y.onProgress(S)}_.enqueue(M),E()}},w=>{_.error(w)})}}});return new Response(g)}else throw new Nd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ji.add(`file:${e}`,c);let h=ds[e];delete ds[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ds[e];if(h===void 0)throw this.manager.itemError(e),c;delete ds[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ao=new WeakMap,ih=class extends ki{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ji.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ao.get(o);u===void 0&&(u=[],ao.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=mo("img");function l(){h(),t&&t(this);let u=ao.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ao.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Ji.remove(`image:${e}`);let d=ao.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}ao.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ji.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},Ka=class extends ki{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Gs,a=new br(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):mt(h);return}r._applyTexData(o,c),t&&t(o,c)},n,i),o}createDataTexture(e){let t=new Gs;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:ai,e.wrapT=t.wrapT!==void 0?t.wrapT:ai,e.magFilter=t.magFilter!==void 0?t.magFilter:un,e.minFilter=t.minFilter!==void 0?t.minFilter:un,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Gi),t.mipmapCount===1&&(e.minFilter=un),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Rr=class extends ki{constructor(e){super(e)}load(e,t,n,i){let r=new In,o=new ih(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ar=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ja=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bd=new yt,Bm=new A,Om=new A,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),Om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){bd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===po||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rc=new A,Ac=new bt,Ki=new A,$a=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rc,Ac,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Ac,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Rc,Ac,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Ac,Ki.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Hs=new A,Hm=new re,km=new re,Pn=class extends $a{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,Hm,km),t.subVectors(km,Hm)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fd=class extends Ao{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ja=class extends Ar{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ud=class extends Ao{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},Gn=class extends Ar{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ud}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends $a{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bd=class extends Ao{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Bd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Rd=new WeakMap,Qa=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&dt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&dt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ji.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Rd.has(o)===!0?(i&&i(Rd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ji.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Rd.set(l,c),Ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ji.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},lo=-90,co=1,Co=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pn(lo,co,e,t);i.layers=this.layers,this.add(i);let r=new Pn(lo,co,e,t);r.layers=this.layers,this.add(r);let o=new Pn(lo,co,e,t);o.layers=this.layers,this.add(o);let a=new Pn(lo,co,e,t);a.layers=this.layers,this.add(a);let l=new Pn(lo,co,e,t);l.layers=this.layers,this.add(l);let c=new Pn(lo,co,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},sh=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Pr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Oy.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};rh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){bt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;bt.multiplyQuaternionsFlat(e,o,e,t,e,n),bt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},uf="\\[\\]\\.:\\/",Hy=new RegExp("["+uf+"]","g"),df="[^"+uf+"]",ky="[^"+uf.replace("\\.","")+"]",zy=/((?:WC+[\/:])*)/.source.replace("WC",df),Gy=/(WCOD+)?/.source.replace("WCOD",ky),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",df),Wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",df),Xy=new RegExp("^"+zy+Gy+Vy+Wy+"$"),qy=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],Od=class{constructor(e,t,n){let i=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hy,"")}static parseTrackName(e){let t=Xy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(n)||Cc.includes(t.objectIndex)||Cc.includes(i)||Cc.includes(r)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Od;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];oh=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:fr,endingEnd:fr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=p0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case g0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case qh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===m0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===f0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,o=i.endingEnd;if(n?(i.endingStart=pr,i.endingEnd=pr):(e?i.endingStart=this.zeroSlopeAtStart?pr:fr:i.endingStart=Ea,t?i.endingEnd=this.zeroSlopeAtEnd?pr:fr:i.endingEnd=Ea),i.endingStart!==r||i.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Yy=new Float32Array(1),Po=class extends Ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=i[u],f=d.name,m=h.get(f);if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new rh(sn.create(n,f,x),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i.get(t);o===void 0&&(o=new Map,i.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ya(new Float32Array(2),new Float32Array(2),1,Yy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?wr.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=qh),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new oh(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?wr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},zm=new yt,el=class{constructor(e,t,n=0,i=1/0){this.ray=new ji(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zm),this}intersectObject(e,t=!0,n=[]){return Hd(e,this,n,t),n.sort(Gm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Hd(e[i],this,n,t);return n.sort(Gm),n}};Io=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},kd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},tl=class extends Ii{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},fs=Zy();Ys=class{static toHalfFloat(e){return Ky(e)}static fromHalfFloat(e){return Jy(e)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function sg(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qy(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let m=1;m<d.length;m++){let x=d[f],g=d[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let g=d[m];s.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function $h(s,e,t){return new El(s,{minFilter:Gi,generateMipmaps:e,type:pn,colorSpace:Xn,depthBuffer:t})}function Oo(s,e,t){return new dn({name:s,uniforms:e,vertexShader:Dt.cube_vert,fragmentShader:t,side:En,blending:ws,depthTest:!1,depthWrite:!1})}function B0(s){return Oo(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O0(s){return Oo(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Fv(){return Oo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Bv(s,e,t,n,i,r){let o=new xe(0),a=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function x(S){let v=S.isScene===!0?S.background:null;if(v&&v.isTexture){let p=v.mapping;(p===bs||p===Js||p===Nr||p===ll)&&S.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(S):v=e.get(v)}return v}function g(S){let v=S.background,p=f.get(S);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(S,p));let y=S.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==y){let D=v.image;if(!(D&&(v.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new _f(s)),p.renderTarget=m.fromTexture(v,y,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function _(S){let v=!1,p=x(S);p===null?w(o,a):p&&p.isColor&&(w(p,1),v=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function E(S,v){let p=x(v);p&&p.isCubeTexture?(c===void 0&&(c=new J(new Mt(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ur(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rg),c.material.toneMapped=Ct.getTransfer(p.colorSpace)!==Vt,(h!==p||u!==p.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new J(new jt(2,2),new dn({name:"BackgroundMaterial",uniforms:Ur(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(p.colorSpace)!==Vt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function w(S,v){S.getRGB(Zh,hf(s)),t.buffers.color.setClear(Zh.r,Zh.g,Zh.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),a=v,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,w(o,a)},render:_,addToRenderList:E,dispose:M}}function Ov(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(B,N,F,R,U){let G=!1,z=u(B,R,F,N);r!==z&&(r=z,c(r.object)),G=f(B,R,F,U),G&&m(B,R,F,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(B,N,F,R),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(B){return s.bindVertexArray(B)}function h(B){return s.deleteVertexArray(B)}function u(B,N,F,R){let U=R.wireframe===!0,G=n[N.id];G===void 0&&(G={},n[N.id]=G);let z=B.isInstancedMesh===!0?B.id:0,ne=G[z];ne===void 0&&(ne={},G[z]=ne);let j=ne[F.id];j===void 0&&(j={},ne[F.id]=j);let pe=j[U];return pe===void 0&&(pe=d(l()),j[U]=pe),pe}function d(B){let N=[],F=[],R=[];for(let U=0;U<t;U++)N[U]=0,F[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:R,object:B,attributes:{},index:null}}function f(B,N,F,R){let U=r.attributes,G=N.attributes,z=0,ne=F.getAttributes();for(let j in ne)if(ne[j].location>=0){let de=U[j],Ee=G[j];if(Ee===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(Ee=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(Ee=B.instanceColor)),de===void 0||de.attribute!==Ee||Ee&&de.data!==Ee.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function m(B,N,F,R){let U={},G=N.attributes,z=0,ne=F.getAttributes();for(let j in ne)if(ne[j].location>=0){let de=G[j];de===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(de=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(de=B.instanceColor));let Ee={};Ee.attribute=de,de&&de.data&&(Ee.data=de.data),U[j]=Ee,z++}r.attributes=U,r.attributesNum=z,r.index=R}function x(){let B=r.newAttributes;for(let N=0,F=B.length;N<F;N++)B[N]=0}function g(B){_(B,0)}function _(B,N){let F=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;F[B]=1,R[B]===0&&(s.enableVertexAttribArray(B),R[B]=1),U[B]!==N&&(s.vertexAttribDivisor(B,N),U[B]=N)}function E(){let B=r.newAttributes,N=r.enabledAttributes;for(let F=0,R=N.length;F<R;F++)N[F]!==B[F]&&(s.disableVertexAttribArray(F),N[F]=0)}function w(B,N,F,R,U,G,z){z===!0?s.vertexAttribIPointer(B,N,F,U,G):s.vertexAttribPointer(B,N,F,R,U,G)}function M(B,N,F,R){x();let U=R.attributes,G=F.getAttributes(),z=N.defaultAttributeValues;for(let ne in G){let j=G[ne];if(j.location>=0){let pe=U[ne];if(pe===void 0&&(ne==="instanceMatrix"&&B.instanceMatrix&&(pe=B.instanceMatrix),ne==="instanceColor"&&B.instanceColor&&(pe=B.instanceColor)),pe!==void 0){let de=pe.normalized,Ee=pe.itemSize,ke=e.get(pe);if(ke===void 0)continue;let se=ke.buffer,Be=ke.type,ze=ke.bytesPerElement,Ie=Be===s.INT||Be===s.UNSIGNED_INT||pe.gpuType===ch;if(pe.isInterleavedBufferAttribute){let Ae=pe.data,Le=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,ut=pe.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let ye=0;ye<j.locationSize;ye++)_(j.location+ye,Ae.meshPerAttribute);B.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ye=0;ye<j.locationSize;ye++)g(j.location+ye);s.bindBuffer(s.ARRAY_BUFFER,se);for(let ye=0;ye<j.locationSize;ye++)w(j.location+ye,Ee/j.locationSize,Be,de,Le*ze,(ut+Ee/j.locationSize*ye)*ze,Ie)}else{if(pe.isInstancedBufferAttribute){for(let Ae=0;Ae<j.locationSize;Ae++)_(j.location+Ae,pe.meshPerAttribute);B.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<j.locationSize;Ae++)g(j.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,se);for(let Ae=0;Ae<j.locationSize;Ae++)w(j.location+Ae,Ee/j.locationSize,Be,de,Ee*ze,Ee/j.locationSize*Ae*ze,Ie)}}else if(z!==void 0){let de=z[ne];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(j.location,de);break;case 3:s.vertexAttrib3fv(j.location,de);break;case 4:s.vertexAttrib4fv(j.location,de);break;default:s.vertexAttrib1fv(j.location,de)}}}}E()}function S(){D();for(let B in n){let N=n[B];for(let F in N){let R=N[F];for(let U in R){let G=R[U];for(let z in G)h(G[z].object),delete G[z];delete R[U]}}delete n[B]}}function v(B){if(n[B.id]===void 0)return;let N=n[B.id];for(let F in N){let R=N[F];for(let U in R){let G=R[U];for(let z in G)h(G[z].object),delete G[z];delete R[U]}}delete n[B.id]}function p(B){for(let N in n){let F=n[N];for(let R in F){let U=F[R];if(U[B.id]===void 0)continue;let G=U[B.id];for(let z in G)h(G[z].object),delete G[z];delete U[B.id]}}}function y(B){for(let N in n){let F=n[N],R=B.isInstancedMesh===!0?B.id:0,U=F[R];if(U!==void 0){for(let G in U){let z=U[G];for(let ne in z)h(z[ne].object),delete z[ne];delete U[G]}delete F[R],Object.keys(F).length===0&&delete n[N]}}}function D(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function Hv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(p){return!(p!==Li&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==fi&&p!==Dn&&!y&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),v=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:M,maxSamples:S,samples:v}}function zv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ri,a=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,_=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,w=E*4,M=_.clippingState||null;l.value=M,M=h(m,d,w,f);for(let S=0;S!==w;++S)M[S]=t[S];_.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let _=f+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<_)&&(g=new Float32Array(_));for(let w=0,M=f;w!==x;++w,M+=4)o.copy(u[w]).applyMatrix4(E,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Yv(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${og}u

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
	`)}function Zv(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ag}},`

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
	`)}function Kv(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vv}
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
	`)}function Jv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Nr||f===ll)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new El(m.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Nr||f===ll,x=f===bs||f===Js;if(m||x){let g=t.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Bo(s)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let E=d.image;return m&&E&&E.height>0||x&&E&&l(E)?(n===null&&(n=new Bo(s)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Nr?d.mapping=bs:f===ll&&(d.mapping=Js),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function $v(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Pi("WebGLRenderer: "+n+" extension not supported."),i}}}function jv(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],s.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let E=x!==null?x.count:g.count-1,w=g.count>=65535?vo:Eo,M=new w(Math.ceil(E/3)*6,1),S=M.array;if(x!==null){let p=x.array;_=x.version;for(let y=0,D=0;y<E;y+=3){let C=p[y+0],B=p[y+1],N=p[y+2];S[D++]=C,S[D++]=B,S[D++]=B,S[D++]=N,S[D++]=N,S[D++]=C}}else{_=g.version;for(let p=0,y=0;p<E;p+=3){let D=p+0,C=p+1,B=p+2;S[y++]=D,S[y++]=C,S[y++]=C,S[y++]=B,S[y++]=B,S[y++]=D}}M.version=_;let v=r.get(m);v&&e.remove(v),r.set(m,M)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in i){let x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Qv(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function eT(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function tT(s,e,t){let n=new WeakMap,i=new Gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let D=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let M=a.attributes.position.count*w,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*S*4*u),p=new Sa(v,M,S,u);p.type=Dn,p.needsUpdate=!0;let y=w*4;for(let C=0;C<u;C++){let B=g[C],N=_[C],F=E[C],R=M*S*4*C;for(let U=0;U<B.count;U++){let G=U*y;f===!0&&(i.fromBufferAttribute(B,U),v[R+G+0]=i.x,v[R+G+1]=i.y,v[R+G+2]=i.z,v[R+G+3]=0),m===!0&&(i.fromBufferAttribute(N,U),v[R+G+4]=i.x,v[R+G+5]=i.y,v[R+G+6]=i.z,v[R+G+7]=0),x===!0&&(i.fromBufferAttribute(F,U),v[R+G+8]=i.x,v[R+G+9]=i.y,v[R+G+10]=i.z,v[R+G+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:p,size:new re(M,S)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function nT(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function sT(s,e,t,n,i,r){let o=new Mn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ft;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let u=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new J(h,u),f=new Ts(-1,1,1,-1,0,1),m=null,x=null,g=!1,_,E=null,w=[],M=!1,S=performance.now();this.setSize=function(v,p){o.setSize(v,p),a!==null&&a.setSize(v,p),l!==null&&l.setSize(v,p);for(let y=0;y<w.length;y++){let D=w[y];D.setSize&&D.setSize(v,p)}},this.setEffects=function(v){w=v,M=w.length>0&&w[0].isRenderPass===!0;let p=o.width,y=o.height;w.length>0&&a===null&&(a=new Mn(p,y,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(p,y,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&w.some(C=>C.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new _s(p,y),r===!0&&(c.format=ns,c.type=Fr)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let C=0;C<w.length;C++){let B=w[C];B.setSize&&B.setSize(p,y),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(v,p){if(g||v.toneMapping===ts&&w.length===0)return!1;if(E=p,p!==null){let y=p.width,D=p.height;(o.width!==y||o.height!==D)&&this.setSize(y,D)}return M===!1&&v.setRenderTarget(o),_=v.toneMapping,v.toneMapping=ts,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=_,g=!0;let p=performance.now(),y=(p-S)/1e3;S=p;let D=o,C=a;for(let B=0;B<w.length;B++){let N=w[B];N.enabled!==!1&&(N.render(v,C,D,y),N.needsSwap!==!1&&(D=C,C=C===a?l:a))}if(m!==v.outputColorSpace||x!==v.toneMapping){m=v.outputColorSpace,x=v.toneMapping,u.defines={},Ct.getTransfer(m)===Vt&&(u.defines.SRGB_TRANSFER="");let B=iT[x];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,v.setRenderTarget(E),v.render(d,f),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Ho(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=z0[i];if(r===void 0&&(r=new Float32Array(i),z0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Fn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qh(s,e){let t=G0[e];t===void 0&&(t=new Int32Array(e),G0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function rT(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function oT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;s.uniform2fv(this.addr,e),Fn(t,e)}}function aT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;s.uniform3fv(this.addr,e),Fn(t,e)}}function lT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;s.uniform4fv(this.addr,e),Fn(t,e)}}function cT(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Nn(t,n))return;X0.set(n),s.uniformMatrix2fv(this.addr,!1,X0),Fn(t,n)}}function hT(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Nn(t,n))return;W0.set(n),s.uniformMatrix3fv(this.addr,!1,W0),Fn(t,n)}}function uT(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Nn(t,n))return;V0.set(n),s.uniformMatrix4fv(this.addr,!1,V0),Fn(t,n)}}function dT(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function fT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;s.uniform2iv(this.addr,e),Fn(t,e)}}function pT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;s.uniform3iv(this.addr,e),Fn(t,e)}}function mT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;s.uniform4iv(this.addr,e),Fn(t,e)}}function gT(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _T(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;s.uniform2uiv(this.addr,e),Fn(t,e)}}function xT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;s.uniform3uiv(this.addr,e),Fn(t,e)}}function yT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;s.uniform4uiv(this.addr,e),Fn(t,e)}}function eu(s){return s.version===0&&(s.compareFunction=nf,s.needsUpdate=!0),s}function MT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=eu(cg):r=lg,t.setTexture2D(e||r,i)}function ET(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||dg,i)}function vT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=eu(hg):r=fg,t.setTextureCube(e||r,i)}function TT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ug,i)}function ST(s){switch(s){case 5126:return rT;case 35664:return oT;case 35665:return aT;case 35666:return lT;case 35674:return cT;case 35675:return hT;case 35676:return uT;case 5124:case 35670:return dT;case 35667:case 35671:return fT;case 35668:case 35672:return pT;case 35669:case 35673:return mT;case 5125:return gT;case 36294:return _T;case 36295:return xT;case 36296:return yT;case 35678:case 36198:case 36298:case 36306:case 35682:return MT;case 35679:case 36299:case 36307:return ET;case 35680:case 36300:case 36308:case 36293:return vT;case 36289:case 36303:case 36311:case 36292:return TT}}function wT(s,e){s.uniform1fv(this.addr,e)}function bT(s,e){let t=Ho(e,this.size,2);s.uniform2fv(this.addr,t)}function RT(s,e){let t=Ho(e,this.size,3);s.uniform3fv(this.addr,t)}function AT(s,e){let t=Ho(e,this.size,4);s.uniform4fv(this.addr,t)}function CT(s,e){let t=Ho(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function PT(s,e){let t=Ho(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function IT(s,e){let t=Ho(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function LT(s,e){s.uniform1iv(this.addr,e)}function DT(s,e){s.uniform2iv(this.addr,e)}function NT(s,e){s.uniform3iv(this.addr,e)}function FT(s,e){s.uniform4iv(this.addr,e)}function UT(s,e){s.uniform1uiv(this.addr,e)}function BT(s,e){s.uniform2uiv(this.addr,e)}function OT(s,e){s.uniform3uiv(this.addr,e)}function HT(s,e){s.uniform4uiv(this.addr,e)}function kT(s,e,t){let n=this.cache,i=e.length,r=Qh(t,i);Nn(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=eu(cg):o=lg;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function zT(s,e,t){let n=this.cache,i=e.length,r=Qh(t,i);Nn(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||dg,r[o])}function GT(s,e,t){let n=this.cache,i=e.length,r=Qh(t,i);Nn(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=eu(hg):o=fg;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function VT(s,e,t){let n=this.cache,i=e.length,r=Qh(t,i);Nn(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ug,r[o])}function WT(s){switch(s){case 5126:return wT;case 35664:return bT;case 35665:return RT;case 35666:return AT;case 35674:return CT;case 35675:return PT;case 35676:return IT;case 5124:case 35670:return LT;case 35667:case 35671:return DT;case 35668:case 35672:return NT;case 35669:case 35673:return FT;case 5125:return UT;case 36294:return BT;case 36295:return OT;case 36296:return HT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return zT;case 35680:case 36300:case 36308:case 36293:return GT;case 36289:case 36303:case 36311:case 36292:return VT}}function q0(s,e){s.seq.push(e),s.map[e.id]=e}function XT(s,e,t){let n=s.name,i=n.length;for(mf.lastIndex=0;;){let r=mf.exec(n),o=mf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){q0(t,c===void 0?new xf(a,s,e):new yf(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Mf(a),q0(t,u)),t=u}}}function Y0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function ZT(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function KT(s){Ct._getMatrix(Z0,Ct.workingColorSpace,s);let e=`mat3( ${Z0.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case va:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function K0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ZT(s.getShaderSource(e),a)}else return r}function JT(s,e){let t=KT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function jT(s,e){let t=$T[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function QT(){Ct.getLuminanceCoefficients(Kh);let s=Kh.x.toFixed(4),e=Kh.y.toFixed(4),t=Kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function tS(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nS(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ml(s){return s!==""}function J0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ef(s){return s.replace(iS,sS)}function sS(s,e){let t=Dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ef(t)}function j0(s){return s.replace(rS,oS)}function oS(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Q0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function lS(s){return aS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function hS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":cS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function dS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":uS[s.combine]||"ENVMAP_BLENDING_NONE"}function fS(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=lS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hS(t),u=dS(t),d=eS(t),f=tS(r),m=i.createProgram(),x,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ml).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ml).join(`
`),g.length>0&&(g+=`
`)):(x=[Q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),g=[Q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?Dt.tonemapping_pars_fragment:"",t.toneMapping!==ts?jT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,JT("linearToOutputTexel",t.outputColorSpace),QT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ml).join(`
`)),o=Ef(o),o=J0(o,t),o=$0(o,t),a=Ef(a),a=J0(a,t),a=$0(a,t),o=j0(o),a=j0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=_+x+o,w=_+g+a,M=Y0(i,i.VERTEX_SHADER,E),S=Y0(i,i.FRAGMENT_SHADER,w);i.attachShader(m,M),i.attachShader(m,S),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function v(C){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(m)||"",N=i.getShaderInfoLog(M)||"",F=i.getShaderInfoLog(S)||"",R=B.trim(),U=N.trim(),G=F.trim(),z=!0,ne=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,S);else{let j=K0(i,M,"vertex"),pe=K0(i,S,"fragment");mt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+j+`
`+pe)}else R!==""?dt("WebGLProgram: Program Info Log:",R):(U===""||G==="")&&(ne=!1);ne&&(C.diagnostics={runnable:z,programLog:R,vertexShader:{log:U,prefix:x},fragmentShader:{log:G,prefix:g}})}i.deleteShader(M),i.deleteShader(S),p=new Uo(i,m),y=nS(i,m)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(m,qT)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=YT++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}function mS(s){return s===$s||s===pl||s===ml}function gS(s,e,t,n,i,r){let o=new xo,a=new vf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,y,D,C,B,N){let F=C.fog,R=B.geometry,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||U,G),ne=d[p.type],j=n.precision;p.precision!==null&&(j=n.getMaxPrecision(p.precision),j!==p.precision&&dt("WebGLProgram.getParameters:",p.precision,"not supported, using",j,"instead."));let pe=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,de=pe!==void 0?pe.length:0,Ee=0;R.morphAttributes.position!==void 0&&(Ee=1),R.morphAttributes.normal!==void 0&&(Ee=2),R.morphAttributes.color!==void 0&&(Ee=3);let ke,se,Be,ze;if(ne){let Te=ss[ne];ke=Te.vertexShader,se=Te.fragmentShader}else{ke=p.vertexShader,se=p.fragmentShader;let Te=a.getVertexShaderStage(p),rt=a.getFragmentShaderStage(p);a.update(p,Te,rt),Be=Te.id,ze=rt.id}let Ie=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,ut=B.isBatchedMesh===!0,ye=!!p.map,X=!!p.matcap,Oe=!!z,te=Oe&&z.isPMREMTexture===!0,Se=!!p.aoMap,Y=!!p.lightMap,me=!!p.bumpMap&&p.wireframe===!1,_e=!!p.normalMap,ce=!!p.displacementMap,K=!!p.emissiveMap,Ge=!!p.metalnessMap,He=!!p.roughnessMap,Ve=p.anisotropy>0,k=p.clearcoat>0,Ye=p.diffuseRoughness>0,Pe=p.dispersion>0,ct=p.retroreflectivity>0,ae=p.iridescence>0,We=p.sheen>0,qe=p.transmission>0,Z=Ve&&!!p.anisotropyMap,P=k&&!!p.clearcoatMap,T=k&&!!p.clearcoatNormalMap,V=k&&!!p.clearcoatRoughnessMap,Me=Ye&&!!p.diffuseRoughnessMap,le=ae&&!!p.iridescenceMap,he=ae&&!!p.iridescenceThicknessMap,ue=We&&!!p.sheenColorMap,$=We&&!!p.sheenRoughnessMap,ee=!!p.specularMap,we=!!p.specularColorMap,De=!!p.specularIntensityMap,I=qe&&!!p.transmissionMap,W=qe&&!!p.thicknessMap,Q=!!p.gradientMap,ve=!!p.alphaMap,Ce=p.alphaTest>0,Xe=!!p.alphaHash,tt=!!p.extensions,O=ts;p.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(O=s.toneMapping);let Ne=te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ue={shaderID:ne,shaderType:p.type,shaderName:p.name,vertexShader:ke,fragmentShader:se,defines:p.defines,customVertexShaderID:Be,customFragmentShaderID:ze,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:j,batching:ut,batchingColor:ut&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,outputColorSpace:Ie===null?s.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ye,matcap:X,envMap:Oe,envMapMode:Oe&&z.mapping,envMapPMREM:te,envMapMaxLod:te?Ne.length-1:null,envMapSize:te?Ne[0].width:null,aoMap:Se,lightMap:Y,bumpMap:me,normalMap:_e,displacementMap:ce,emissiveMap:K,normalMapObjectSpace:_e&&p.normalMapType===x0,normalMapTangentSpace:_e&&p.normalMapType===_l,packedNormalMap:_e&&p.normalMapType===_l&&mS(p.normalMap.format),metalnessMap:Ge,roughnessMap:He,anisotropy:Ve,anisotropyMap:Z,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Ye,diffuseRoughnessMap:Me,dispersion:Pe,retroreflection:ct,iridescence:ae,iridescenceMap:le,iridescenceThicknessMap:he,sheen:We,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:ee,specularColorMap:we,specularIntensityMap:De,transmission:qe,transmissionMap:I,thicknessMap:W,gradientMap:Q,opaque:p.transparent===!1&&p.blending===Ks&&p.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ce,alphaHash:Xe,combine:p.combine,mapUv:ye&&f(p.map.channel),aoMapUv:Se&&f(p.aoMap.channel),lightMapUv:Y&&f(p.lightMap.channel),bumpMapUv:me&&f(p.bumpMap.channel),normalMapUv:_e&&f(p.normalMap.channel),displacementMapUv:ce&&f(p.displacementMap.channel),emissiveMapUv:K&&f(p.emissiveMap.channel),metalnessMapUv:Ge&&f(p.metalnessMap.channel),roughnessMapUv:He&&f(p.roughnessMap.channel),anisotropyMapUv:Z&&f(p.anisotropyMap.channel),clearcoatMapUv:P&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(p.sheenRoughnessMap.channel),specularMapUv:ee&&f(p.specularMap.channel),specularColorMapUv:we&&f(p.specularColorMap.channel),specularIntensityMapUv:De&&f(p.specularIntensityMap.channel),transmissionMapUv:I&&f(p.transmissionMap.channel),thicknessMapUv:W&&f(p.thicknessMap.channel),alphaMapUv:ve&&f(p.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(_e||Ve),vertexNormals:!!R.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!R.attributes.uv&&(ye||ve),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||R.attributes.normal===void 0&&_e===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ee,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:O,decodeVideoTexture:ye&&p.map.isVideoTexture===!0&&Ct.getTransfer(p.map.colorSpace)===Vt,decodeVideoTextureEmissive:K&&p.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(p.emissiveMap.colorSpace)===Vt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Bt,flipSided:p.side===En,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:tt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&p.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)y.push(D),y.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(g(y,p),_(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function _(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function E(p){let y=d[p.type],D;if(y){let C=ss[y];D=Rs.clone(C.uniforms)}else D=p.uniforms;return D}function w(p,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new fS(s,y,p,i),c.push(D),h.set(y,D)),D}function M(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function S(p){a.remove(p)}function v(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:E,acquireProgram:w,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:v}}function _S(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function xS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function eg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function tg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,x,g,_){let E=s[e];return E===void 0?(E={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:_},s[e]=E):(E.id=d.id,E.object=d,E.geometry=f,E.material=m,E.materialVariant=o(d),E.groupOrder=x,E.renderOrder=d.renderOrder,E.z=g,E.group=_),e++,E}function l(d,f,m,x,g,_,E){E.reversedDepth===!0&&(g=-g);let w=a(d,f,m,x,g,_);m.transmission>0?n.push(w):m.transparent===!0?i.push(w):t.push(w)}function c(d,f,m,x,g,_){let E=a(d,f,m,x,g,_);m.transmission>0?n.unshift(E):m.transparent===!0?i.unshift(E):t.unshift(E)}function h(d,f){t.length>1&&t.sort(d||xS),n.length>1&&n.sort(f||eg),i.length>1&&i.sort(f||eg)}function u(){for(let d=e,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function yS(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new tg,s.set(n,[o])):i>=r.length?(o=new tg,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function MS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new xe};break;case"SpotLight":t={position:new A,direction:new A,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function ES(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function TS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function SS(s){let e=new MS,t=ES(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new A,r=new yt,o=new yt;function a(c){let h=0,u=0,d=0,f=0,m=0,x=0,g=0,_=0,E=0,w=0,M=0,S=0,v=0,p=0,y=0,D=0;c.sort(TS);for(let B=0,N=c.length;B<N;B++){let F=c[B],R=F.color,U=F.intensity,G=F.distance,z=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===$s?z=F.shadow.map.texture:z=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=R.r*U,u+=R.g*U,d+=R.b*U;else if(F.isSunLight){let ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,pe=t.get(F);pe.shadowIntensity=j.intensity,pe.shadowBias=j.bias,pe.shadowNormalBias=j.normalBias,pe.shadowRadius=j.radius,pe.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=pe,n.sunShadowMap[m]=z;let de=j.getViewportCount();for(let Ee=0;Ee<de;Ee++)n.sunShadowMatrix[x+Ee]=j.getMatrix(Ee),n.sunShadowCascade[x+Ee]=j._cascadeData[Ee];x+=de,m++}n.sun[f]=ne,f++}else if(F.isDirectionalLight){let ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,pe=t.get(F);pe.shadowIntensity=j.intensity,pe.shadowBias=j.bias,pe.shadowNormalBias=j.normalBias,pe.shadowRadius=j.radius,pe.shadowMapSize=j.mapSize,n.directionalShadow[g]=pe,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=F.shadow.matrix,S++}n.directional[g]=ne,g++}else if(F.isSpotLight){let ne=e.get(F);ne.position.setFromMatrixPosition(F.matrixWorld),ne.color.copy(R).multiplyScalar(U),ne.distance=G,ne.coneCos=Math.cos(F.angle),ne.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ne.decay=F.decay,n.spot[E]=ne;let j=F.shadow;if(F.map&&(n.spotLightMap[y]=F.map,y++,j.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[E]=j.matrix,F.castShadow){let pe=t.get(F);pe.shadowIntensity=j.intensity,pe.shadowBias=j.bias,pe.shadowNormalBias=j.normalBias,pe.shadowRadius=j.radius,pe.shadowMapSize=j.mapSize,n.spotShadow[E]=pe,n.spotShadowMap[E]=z,p++}E++}else if(F.isRectAreaLight){let ne=e.get(F);ne.color.copy(R).multiplyScalar(U),ne.halfWidth.set(F.width*.5,0,0),ne.halfHeight.set(0,F.height*.5,0),n.rectArea[w]=ne,w++}else if(F.isPointLight){let ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),ne.distance=F.distance,ne.decay=F.decay,F.castShadow){let j=F.shadow,pe=t.get(F);pe.shadowIntensity=j.intensity,pe.shadowBias=j.bias,pe.shadowNormalBias=j.normalBias,pe.shadowRadius=j.radius,pe.shadowMapSize=j.mapSize,pe.shadowCameraNear=j.camera.near,pe.shadowCameraFar=j.camera.far,n.pointShadow[_]=pe,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=F.shadow.matrix,v++}n.point[_]=ne,_++}else if(F.isHemisphereLight){let ne=e.get(F);ne.skyColor.copy(F.color).multiplyScalar(U),ne.groundColor.copy(F.groundColor).multiplyScalar(U),n.hemi[M]=ne,M++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qe.LTC_FLOAT_1,n.rectAreaLTC2=Qe.LTC_FLOAT_2):(n.rectAreaLTC1=Qe.LTC_HALF_1,n.rectAreaLTC2=Qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==_||C.spotLength!==E||C.rectAreaLength!==w||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==S||C.numPointShadows!==v||C.numSpotShadows!==p||C.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=E,n.rectArea.length=w,n.point.length=_,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=g,C.pointLength=_,C.spotLength=E,C.rectAreaLength=w,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=S,C.numPointShadows=v,C.numSpotShadows=p,C.numSpotMaps=y,n.version=vS++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=0,_=h.matrixWorldInverse;for(let E=0,w=c.length;E<w;E++){let M=c[E];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(_),u++}else if(M.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(_),d++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(_),m++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),o.identity(),r.copy(M.matrixWorld),r.premultiply(_),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(_),g++}}}return{setup:a,setupView:l,state:n}}function ng(s){let e=new SS(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wS(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new ng(s),e.set(i,[a])):r>=o.length?(a=new ng(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function PS(s,e,t){let n=new Vs,i=new re,r=new re,o=new Gt,a=new Jc,l=new $c,c={},h=t.maxTextureSize,u={[es]:En,[En]:es,[Bt]:Bt},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:bS,fragmentShader:RS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ft;m.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new J(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let _=this.type;this.render=function(v,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Xm&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let D=s.getRenderTarget(),C=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ws),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=_!==this.type;F&&p.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=v.length;R<U;R++){let G=v[R],z=G.shadow;if(z===void 0){dt("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let ne=z.getFrameExtents();i.multiply(ne),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ne.x),i.x=r.x*ne.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ne.y),i.y=r.y*ne.y,z.mapSize.y=r.y));let j=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=j,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Lo){if(G.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Mn(i.x,i.y,{format:$s,type:pn,minFilter:un,magFilter:un,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new _s(i.x,i.y,Dn),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=$i,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn}else G.isPointLight?(z.map=new El(i.x),z.map.depthTexture=new Ia(i.x,Vi)):(z.map=new Mn(i.x,i.y),z.map.depthTexture=new _s(i.x,i.y,Vi)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=$i,this.type===Ir?(z.map.depthTexture.compareFunction=j?tf:ef,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let pe=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,y);let de=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Ee=0;Ee<pe;Ee++){let ke=z.getCamera(Ee);if(G.isPointLight){let se=z.camera,Be=z.matrix,ze=G.distance||se.far;ze!==se.far&&(se.far=ze,se.updateProjectionMatrix()),yl.setFromMatrixPosition(G.matrixWorld),se.position.copy(yl),gf.copy(se.position),gf.add(AS[Ee]),se.up.copy(CS[Ee]),se.lookAt(gf),se.updateMatrixWorld(),Be.makeTranslation(-yl.x,-yl.y,-yl.z),ig.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ig,se.coordinateSystem,se.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,Ee),s.clear();else{Ee===0&&(s.setRenderTarget(z.map),s.clear());let se=z.getViewport(Ee);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),N.viewport(o)}n=z.getFrustum(Ee),M(p,y,ke,G,de,this.type)}z.isPointLightShadow!==!0&&this.type===Lo&&E(z,y),z.needsUpdate=!1}_=this.type,g.needsUpdate=!1,s.setRenderTarget(D,C,B)};function E(v,p){let y=e.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Mn(i.x,i.y,{format:$s,type:pn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(p,null,y,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(p,null,y,f,x,null)}function w(v,p,y,D){let C=null,B=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(B!==void 0)C=B;else if(C=y.isPointLight===!0?l:a,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let N=C.uuid,F=p.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let U=R[F];U===void 0&&(U=C.clone(),R[F]=U,p.addEventListener("dispose",S)),C=U}if(C.visible=p.visible,C.wireframe=p.wireframe,D===Lo?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:u[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=s.properties.get(C);N.light=y}return C}function M(v,p,y,D,C,B){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&B===Lo)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let R=e.update(v),U=v.material;if(Array.isArray(U)){let G=R.groups;for(let z=0,ne=G.length;z<ne;z++){let j=G[z],pe=U[j.materialIndex];if(pe&&pe.visible){let de=w(v,pe,D,B);v.onBeforeShadow(s,v,p,y,R,de,j),s.renderBufferDirect(y,null,R,de,v,j),v.onAfterShadow(s,v,p,y,R,de,j)}}}else if(U.visible){let G=w(v,U,D,B);v.onBeforeShadow(s,v,p,y,R,G,null),s.renderBufferDirect(y,null,R,G,v,null),v.onAfterShadow(s,v,p,y,R,G,null)}}let F=v.children;for(let R=0,U=F.length;R<U;R++)M(F[R],p,y,D,C,B)}function S(v){v.target.removeEventListener("dispose",S);for(let y in c){let D=c[y],C=v.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function IS(s,e){function t(){let I=!1,W=new Gt,Q=null,ve=new Gt(0,0,0,0);return{setMask:function(Ce){Q!==Ce&&!I&&(s.colorMask(Ce,Ce,Ce,Ce),Q=Ce)},setLocked:function(Ce){I=Ce},setClear:function(Ce,Xe,tt,O,Ne){Ne===!0&&(Ce*=O,Xe*=O,tt*=O),W.set(Ce,Xe,tt,O),ve.equals(W)===!1&&(s.clearColor(Ce,Xe,tt,O),ve.copy(W))},reset:function(){I=!1,Q=null,ve.set(-1,0,0,0)}}}function n(){let I=!1,W=!1,Q=null,ve=null,Ce=null;return{setReversed:function(Xe){if(W!==Xe){let tt=e.get("EXT_clip_control");Xe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),W=Xe;let O=Ce;Ce=null,this.setClear(O)}},getReversed:function(){return W},setTest:function(Xe){Xe?Ae(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(Xe){Q!==Xe&&!I&&(s.depthMask(Xe),Q=Xe)},setFunc:function(Xe){if(W&&(Xe=A0[Xe]),ve!==Xe){switch(Xe){case Lc:s.depthFunc(s.NEVER);break;case Dc:s.depthFunc(s.ALWAYS);break;case Nc:s.depthFunc(s.LESS);break;case uo:s.depthFunc(s.LEQUAL);break;case Fc:s.depthFunc(s.EQUAL);break;case Uc:s.depthFunc(s.GEQUAL);break;case Bc:s.depthFunc(s.GREATER);break;case Oc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=Xe}},setLocked:function(Xe){I=Xe},setClear:function(Xe){Ce!==Xe&&(Ce=Xe,W&&(Xe=1-Xe),s.clearDepth(Xe))},reset:function(){I=!1,Q=null,ve=null,Ce=null,W=!1}}}function i(){let I=!1,W=null,Q=null,ve=null,Ce=null,Xe=null,tt=null,O=null,Ne=null;return{setTest:function(Ue){I||(Ue?Ae(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(Ue){W!==Ue&&!I&&(s.stencilMask(Ue),W=Ue)},setFunc:function(Ue,Te,rt){(Q!==Ue||ve!==Te||Ce!==rt)&&(s.stencilFunc(Ue,Te,rt),Q=Ue,ve=Te,Ce=rt)},setOp:function(Ue,Te,rt){(Xe!==Ue||tt!==Te||O!==rt)&&(s.stencilOp(Ue,Te,rt),Xe=Ue,tt=Te,O=rt)},setLocked:function(Ue){I=Ue},setClear:function(Ue){Ne!==Ue&&(s.clearStencil(Ue),Ne=Ue)},reset:function(){I=!1,W=null,Q=null,ve=null,Ce=null,Xe=null,tt=null,O=null,Ne=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,g=!1,_=null,E=null,w=null,M=null,S=null,v=null,p=null,y=new xe(0,0,0),D=0,C=!1,B=null,N=null,F=null,R=null,U=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ne=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=ne>=1):j.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=ne>=2);let pe=null,de={},Ee=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),se=new Gt().fromArray(Ee),Be=new Gt().fromArray(ke);function ze(I,W,Q,ve){let Ce=new Uint8Array(4),Xe=s.createTexture();s.bindTexture(I,Xe),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<Q;tt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(W,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,Ce):s.texImage2D(W+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ce);return Xe}let Ie={};Ie[s.TEXTURE_2D]=ze(s.TEXTURE_2D,s.TEXTURE_2D,1),Ie[s.TEXTURE_CUBE_MAP]=ze(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[s.TEXTURE_2D_ARRAY]=ze(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ie[s.TEXTURE_3D]=ze(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ae(s.DEPTH_TEST),o.setFunc(uo),_e(!1),ce(zd),Ae(s.CULL_FACE),Y(ws);function Ae(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Le(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function ut(I,W){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===W&&d[s.READ_FRAMEBUFFER]===W?!1:(s.bindFramebuffer(s.FRAMEBUFFER,W),d[s.DRAW_FRAMEBUFFER]=W,d[s.READ_FRAMEBUFFER]=W,!0):d[I]===W?!1:(s.bindFramebuffer(I,W),d[I]=W,!0)}function ye(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function X(I,W){let Q=m,ve=!1;if(I){Q=f.get(W),Q===void 0&&(Q=[],f.set(W,Q));let Ce=I.textures;if(Q.length!==Ce.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Xe=0,tt=Ce.length;Xe<tt;Xe++)Q[Xe]=s.COLOR_ATTACHMENT0+Xe;Q.length=Ce.length,ve=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,ve=!0);ve&&s.drawBuffers(Q)}function Oe(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let te={[Lr]:s.FUNC_ADD,[Ym]:s.FUNC_SUBTRACT,[Zm]:s.FUNC_REVERSE_SUBTRACT};te[Km]=s.MIN,te[Jm]=s.MAX;let Se={[$m]:s.ZERO,[jm]:s.ONE,[Qm]:s.SRC_COLOR,[Wd]:s.SRC_ALPHA,[r0]:s.SRC_ALPHA_SATURATE,[i0]:s.DST_COLOR,[t0]:s.DST_ALPHA,[e0]:s.ONE_MINUS_SRC_COLOR,[Xd]:s.ONE_MINUS_SRC_ALPHA,[s0]:s.ONE_MINUS_DST_COLOR,[n0]:s.ONE_MINUS_DST_ALPHA,[o0]:s.CONSTANT_COLOR,[a0]:s.ONE_MINUS_CONSTANT_COLOR,[l0]:s.CONSTANT_ALPHA,[c0]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(I,W,Q,ve,Ce,Xe,tt,O,Ne,Ue){if(I===ws){g===!0&&(Le(s.BLEND),g=!1);return}if(g===!1&&(Ae(s.BLEND),g=!0),I!==qm){if(I!==_||Ue!==C){if((E!==Lr||S!==Lr)&&(s.blendEquation(s.FUNC_ADD),E=Lr,S=Lr),Ue)switch(I){case Ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rn:s.blendFunc(s.ONE,s.ONE);break;case Gd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:mt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gd:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vd:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",I);break}w=null,M=null,v=null,p=null,y.set(0,0,0),D=0,_=I,C=Ue}return}Ce=Ce||W,Xe=Xe||Q,tt=tt||ve,(W!==E||Ce!==S)&&(s.blendEquationSeparate(te[W],te[Ce]),E=W,S=Ce),(Q!==w||ve!==M||Xe!==v||tt!==p)&&(s.blendFuncSeparate(Se[Q],Se[ve],Se[Xe],Se[tt]),w=Q,M=ve,v=Xe,p=tt),(O.equals(y)===!1||Ne!==D)&&(s.blendColor(O.r,O.g,O.b,Ne),y.copy(O),D=Ne),_=I,C=!1}function me(I,W){I.side===Bt?Le(s.CULL_FACE):Ae(s.CULL_FACE);let Q=I.side===En;W&&(Q=!Q),_e(Q),I.blending===Ks&&I.transparent===!1?Y(ws):Y(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ve=I.stencilWrite;a.setTest(ve),ve&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ge(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ae(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(I){B!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),B=I)}function ce(I){I!==Vm?(Ae(s.CULL_FACE),I!==N&&(I===zd?s.cullFace(s.BACK):I===Wm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),N=I}function K(I){I!==F&&(z&&s.lineWidth(I),F=I)}function Ge(I,W,Q){I?(Ae(s.POLYGON_OFFSET_FILL),(R!==W||U!==Q)&&(R=W,U=Q,o.getReversed()&&(W=-W,Q=-Q),s.polygonOffset(W,Q))):Le(s.POLYGON_OFFSET_FILL)}function He(I){I?Ae(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function Ve(I){I===void 0&&(I=s.TEXTURE0+G-1),pe!==I&&(s.activeTexture(I),pe=I)}function k(I,W,Q){Q===void 0&&(pe===null?Q=s.TEXTURE0+G-1:Q=pe);let ve=de[Q];ve===void 0&&(ve={type:void 0,texture:void 0},de[Q]=ve),(ve.type!==I||ve.texture!==W)&&(pe!==Q&&(s.activeTexture(Q),pe=Q),s.bindTexture(I,W||Ie[I]),ve.type=I,ve.texture=W)}function Ye(){let I=de[pe];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Pe(){try{s.compressedTexImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function ct(){try{s.compressedTexImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function ae(){try{s.texSubImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function We(){try{s.texSubImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function qe(){try{s.compressedTexSubImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function Z(){try{s.compressedTexSubImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function P(){try{s.texStorage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function T(){try{s.texStorage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function V(){try{s.texImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function Me(){try{s.texImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function le(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function he(I,W){u[I]!==W&&(s.pixelStorei(I,W),u[I]=W)}function ue(I){se.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),se.copy(I))}function $(I){Be.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Be.copy(I))}function ee(I,W){let Q=c.get(W);Q===void 0&&(Q=new WeakMap,c.set(W,Q));let ve=Q.get(I);ve===void 0&&(ve=s.getUniformBlockIndex(W,I.name),s.uniformBlockBinding(W,ve,ve),Q.set(I,ve))}function we(I,W,Q){let Ce=c.get(W).get(I);l[Ce]!==Q&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ce,Q),l[Ce]=Q)}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},pe=null,de={},d={},l={},f=new WeakMap,m=[],x=null,g=!1,_=null,E=null,w=null,M=null,S=null,v=null,p=null,y=new xe(0,0,0),D=0,C=!1,B=null,N=null,F=null,R=null,U=null,se.set(0,0,s.canvas.width,s.canvas.height),Be.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ae,disable:Le,bindFramebuffer:ut,getBoundFramebuffer:ye,drawBuffers:X,useProgram:Oe,setBlending:Y,setMaterial:me,setFlipSided:_e,setCullFace:ce,setLineWidth:K,setPolygonOffset:Ge,setScissorTest:He,activeTexture:Ve,bindTexture:k,unbindTexture:Ye,compressedTexImage2D:Pe,compressedTexImage3D:ct,texImage2D:V,texImage3D:Me,pixelStorei:he,getParameter:le,updateUBOMapping:ee,uniformBlockBinding:we,texStorage2D:P,texStorage3D:T,texSubImage2D:ae,texSubImage3D:We,compressedTexSubImage2D:qe,compressedTexSubImage3D:Z,scissor:ue,viewport:$,reset:De}}function LS(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return g?new OffscreenCanvas(P,T):mo("canvas")}function E(P,T,V){let Me=1,le=Z(P);if((le.width>V||le.height>V)&&(Me=V/Math.max(le.width,le.height)),Me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let he=Math.floor(Me*le.width),ue=Math.floor(Me*le.height);d===void 0&&(d=_(he,ue));let $=T?_(he,ue):d;return $.width=he,$.height=ue,$.getContext("2d").drawImage(P,0,0,he,ue),dt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+he+"x"+ue+")."),$}else return"data"in P&&dt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function w(P){return P.type===Dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,T,V,Me,le,he=!1){if(P!==null){if(s[P]!==void 0)return s[P];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ue;Me&&(ue=e.get("EXT_texture_norm16"),ue||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===s.RED&&(V===s.FLOAT&&($=s.R32F),V===s.HALF_FLOAT&&($=s.R16F),V===s.UNSIGNED_BYTE&&($=s.R8),V===s.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),V===s.SHORT&&ue&&($=ue.R16_SNORM_EXT)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.R8UI),V===s.UNSIGNED_SHORT&&($=s.R16UI),V===s.UNSIGNED_INT&&($=s.R32UI),V===s.BYTE&&($=s.R8I),V===s.SHORT&&($=s.R16I),V===s.INT&&($=s.R32I)),T===s.RG&&(V===s.FLOAT&&($=s.RG32F),V===s.HALF_FLOAT&&($=s.RG16F),V===s.UNSIGNED_BYTE&&($=s.RG8),V===s.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),V===s.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RG8UI),V===s.UNSIGNED_SHORT&&($=s.RG16UI),V===s.UNSIGNED_INT&&($=s.RG32UI),V===s.BYTE&&($=s.RG8I),V===s.SHORT&&($=s.RG16I),V===s.INT&&($=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGB8UI),V===s.UNSIGNED_SHORT&&($=s.RGB16UI),V===s.UNSIGNED_INT&&($=s.RGB32UI),V===s.BYTE&&($=s.RGB8I),V===s.SHORT&&($=s.RGB16I),V===s.INT&&($=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGBA8UI),V===s.UNSIGNED_SHORT&&($=s.RGBA16UI),V===s.UNSIGNED_INT&&($=s.RGBA32UI),V===s.BYTE&&($=s.RGBA8I),V===s.SHORT&&($=s.RGBA16I),V===s.INT&&($=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),V===s.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),T===s.RGBA){let ee=he?va:Ct.getTransfer(le);V===s.FLOAT&&($=s.RGBA32F),V===s.HALF_FLOAT&&($=s.RGBA16F),V===s.UNSIGNED_BYTE&&($=ee===Vt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),V===s.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function p(P,T){let V;return P?T===null||T===Vi||T===Fr?V=s.DEPTH24_STENCIL8:T===Dn?V=s.DEPTH32F_STENCIL8:T===No&&(V=s.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===Fr?V=s.DEPTH_COMPONENT24:T===Dn?V=s.DEPTH_COMPONENT32F:T===No&&(V=s.DEPTH_COMPONENT16),V}function y(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function D(P){let T=new WeakRef(P);n.get(P).__ref=T,m.add(T),x.register(P,T,T)}function C(P){let T=n.get(P).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function B(P){F(P.target)}function N(P){R(P.target)}function F(P){P.removeEventListener("dispose",B),C(P),G(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function R(P){P.removeEventListener("dispose",N),C(P),ne(P)}function U(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):F(T))}m.clear(),u.clear()}function G(P){let T=n.get(P);if(T.__webglInit===void 0)return;let V=P.source,Me=f.get(V);if(Me){let le=Me[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&z(P),Object.keys(Me).length===0&&f.delete(V)}n.remove(P)}function z(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let V=P.source,Me=f.get(V);delete Me[T.__cacheKey],o.memory.textures--}function ne(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&F(V),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let he=0;he<T.__webglFramebuffer[le].length;he++)s.deleteFramebuffer(T.__webglFramebuffer[le][he]);else s.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)s.deleteFramebuffer(T.__webglFramebuffer[le]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Me=P.textures;for(let le=0,he=Me.length;le<he;le++){let ue=n.get(Me[le]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(Me[le])}n.remove(P)}let j=0;function pe(){j=0}function de(){return j}function Ee(P){j=P}function ke(){let P=j;return P>=i.maxTextures&&dt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),j+=1,P}function se(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Be(P,T){let V=n.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let Me=P.image;if(Me===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,P,T);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function ze(P,T){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Y(V,P,T);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function Ie(P,T){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Y(V,P,T);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function Ae(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){me(V,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}let Le={[cn]:s.REPEAT,[ai]:s.CLAMP_TO_EDGE,[fo]:s.MIRRORED_REPEAT},ut={[hn]:s.NEAREST,[Do]:s.NEAREST_MIPMAP_NEAREST,[cl]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[lh]:s.LINEAR_MIPMAP_NEAREST,[Gi]:s.LINEAR_MIPMAP_LINEAR},ye={[M0]:s.NEVER,[nf]:s.ALWAYS,[E0]:s.LESS,[ef]:s.LEQUAL,[v0]:s.EQUAL,[tf]:s.GEQUAL,[T0]:s.GREATER,[S0]:s.NOTEQUAL};function X(P,T){let V=T.magFilter,Me=T.minFilter;if(T.type===Dn&&T.format!==$i&&T.format!==ns&&e.has("OES_texture_float_linear")===!1&&((V!==hn||Me!==hn&&Me!==Do)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=hn,Me=Me!==hn&&Me!==un&&T.mipmaps.length>0?Do:hn),s.texParameteri(P,s.TEXTURE_WRAP_S,Le[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Le[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Le[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ut[V]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ut[Me]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==cl&&T.minFilter!==Gi||T.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",B),D(T));let Me=T.source,le=f.get(Me);le===void 0&&(le={},f.set(Me,le));let he=se(T);if(he!==P.__cacheKey){le[he]===void 0&&(le[he]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),le[he].usedTimes++;let ue=le[P.__cacheKey];ue!==void 0&&(le[P.__cacheKey].usedTimes--,ue.usedTimes===0&&z(T)),P.__cacheKey=he,P.__webglTexture=le[he].texture}return V}function te(P,T,V){return Math.floor(Math.floor(P/V)/T)}function Se(P,T,V,Me){let he=P.updateRanges;if(he.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,Me,T.data);else{he.sort((De,I)=>De.start-I.start);let ue=0;for(let De=1;De<he.length;De++){let I=he[ue],W=he[De],Q=I.start+I.count,ve=te(W.start,T.width,4),Ce=te(I.start,T.width,4);W.start<=Q+1&&ve===Ce&&te(W.start+W.count-1,T.width,4)===ve?I.count=Math.max(I.count,W.start+W.count-I.start):(++ue,he[ue]=W)}he.length=ue+1;let $=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),we=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let De=0,I=he.length;De<I;De++){let W=he[De],Q=Math.floor(W.start/4),ve=Math.ceil(W.count/4),Ce=Q%T.width,Xe=Math.floor(Q/T.width),tt=ve,O=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(s.TEXTURE_2D,0,Ce,Xe,tt,O,V,Me,T.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function Y(P,T,V){let Me=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Me=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Me=s.TEXTURE_3D);let le=Oe(P,T),he=T.source;t.bindTexture(Me,P.__webglTexture,s.TEXTURE0+V);let ue=n.get(he);if(he.version!==ue.__version||le===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let O=Ct.getPrimaries(Ct.workingColorSpace),Ne=T.colorSpace===Wi?null:Ct.getPrimaries(T.colorSpace),Ue=T.colorSpace===Wi||O===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=E(T.image,!1,i.maxTextureSize);ee=qe(T,ee);let we=r.convert(T.format,T.colorSpace),De=r.convert(T.type),I=v(T.internalFormat,we,De,T.normalized,T.colorSpace,T.isVideoTexture);X(Me,T);let W,Q=T.mipmaps,ve=T.isVideoTexture!==!0,Ce=ue.__version===void 0||le===!0,Xe=he.dataReady,tt=y(T,ee);if(T.isDepthTexture)I=p(T.format===ns,T.type),Ce&&(ve?t.texStorage2D(s.TEXTURE_2D,1,I,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,I,ee.width,ee.height,0,we,De,null));else if(T.isDataTexture)if(Q.length>0){ve&&Ce&&t.texStorage2D(s.TEXTURE_2D,tt,I,Q[0].width,Q[0].height);for(let O=0,Ne=Q.length;O<Ne;O++)W=Q[O],ve?Xe&&t.texSubImage2D(s.TEXTURE_2D,O,0,0,W.width,W.height,we,De,W.data):t.texImage2D(s.TEXTURE_2D,O,I,W.width,W.height,0,we,De,W.data);T.generateMipmaps=!1}else ve?(Ce&&t.texStorage2D(s.TEXTURE_2D,tt,I,ee.width,ee.height),Xe&&Se(T,ee,we,De)):t.texImage2D(s.TEXTURE_2D,0,I,ee.width,ee.height,0,we,De,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,I,Q[0].width,Q[0].height,ee.depth);for(let O=0,Ne=Q.length;O<Ne;O++)if(W=Q[O],T.format!==Li)if(we!==null)if(ve){if(Xe)if(T.layerUpdates.size>0){let Ue=ff(W.width,W.height,T.format,T.type);for(let Te of T.layerUpdates){let rt=W.data.subarray(Te*Ue/W.data.BYTES_PER_ELEMENT,(Te+1)*Ue/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,Te,W.width,W.height,1,we,rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,W.width,W.height,ee.depth,we,W.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,O,I,W.width,W.height,ee.depth,0,W.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Xe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,W.width,W.height,ee.depth,we,De,W.data):t.texImage3D(s.TEXTURE_2D_ARRAY,O,I,W.width,W.height,ee.depth,0,we,De,W.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&Ce&&t.texStorage2D(s.TEXTURE_2D,tt,I,Q[0].width,Q[0].height);for(let O=0,Ne=Q.length;O<Ne;O++)W=Q[O],T.format!==Li?we!==null?ve?Xe&&t.compressedTexSubImage2D(s.TEXTURE_2D,O,0,0,W.width,W.height,we,W.data):t.compressedTexImage2D(s.TEXTURE_2D,O,I,W.width,W.height,0,W.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Xe&&t.texSubImage2D(s.TEXTURE_2D,O,0,0,W.width,W.height,we,De,W.data):t.texImage2D(s.TEXTURE_2D,O,I,W.width,W.height,0,we,De,W.data)}else if(T.isDataArrayTexture)if(ve){if(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,I,ee.width,ee.height,ee.depth),Xe)if(T.layerUpdates.size>0){let O=ff(ee.width,ee.height,T.format,T.type);for(let Ne of T.layerUpdates){let Ue=ee.data.subarray(Ne*O/ee.data.BYTES_PER_ELEMENT,(Ne+1)*O/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ne,ee.width,ee.height,1,we,De,Ue)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,we,De,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,I,ee.width,ee.height,ee.depth,0,we,De,ee.data);else if(T.isData3DTexture)ve?(Ce&&t.texStorage3D(s.TEXTURE_3D,tt,I,ee.width,ee.height,ee.depth),Xe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,we,De,ee.data)):t.texImage3D(s.TEXTURE_3D,0,I,ee.width,ee.height,ee.depth,0,we,De,ee.data);else if(T.isFramebufferTexture){if(Ce)if(ve)t.texStorage2D(s.TEXTURE_2D,tt,I,ee.width,ee.height);else{let O=ee.width,Ne=ee.height;for(let Ue=0;Ue<tt;Ue++)t.texImage2D(s.TEXTURE_2D,Ue,I,O,Ne,0,we,De,null),O>>=1,Ne>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let O=s.canvas;if(O.getAttribute("content")!=="drawable"&&O.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==O){O.appendChild(ee),u.add(T),O.onpaint=rt=>{let xt=rt.changedElements;for(let yn of u)xt.includes(yn.image)&&(yn.needsUpdate=!0)},O.requestPaint();return}let Ne;try{Ne=O.getElementImageDefaultSize(ee)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;O.requestPaint();return}let Ue=Math.ceil(Ne.width),Te=Math.ceil(Ne.height);if(Ue===0||Te===0)return;(Ce||P.__width!==Ue||P.__height!==Te)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ue,Te,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Ue,P.__height=Te),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ee,{width:Ue,height:Te}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Q.length>0){if(ve&&Ce){let O=Z(Q[0]);t.texStorage2D(s.TEXTURE_2D,tt,I,O.width,O.height)}for(let O=0,Ne=Q.length;O<Ne;O++)W=Q[O],ve?Xe&&t.texSubImage2D(s.TEXTURE_2D,O,0,0,we,De,W):t.texImage2D(s.TEXTURE_2D,O,I,we,De,W);T.generateMipmaps=!1}else if(ve){if(Ce){let O=Z(ee);t.texStorage2D(s.TEXTURE_2D,tt,I,O.width,O.height)}Xe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,De,ee)}else t.texImage2D(s.TEXTURE_2D,0,I,we,De,ee);w(T)&&T.mipmapsAutoUpdate===!0&&M(Me),ue.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function me(P,T,V){if(T.image.length!==6)return;let Me=Oe(P,T),le=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);let he=n.get(le);if(le.version!==he.__version||Me===!0){t.activeTexture(s.TEXTURE0+V);let ue=Ct.getPrimaries(Ct.workingColorSpace),$=T.colorSpace===Wi?null:Ct.getPrimaries(T.colorSpace),ee=T.colorSpace===Wi||ue===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let we=T.isCompressedTexture||T.image[0].isCompressedTexture,De=T.image[0]&&T.image[0].isDataTexture,I=[];for(let Te=0;Te<6;Te++)!we&&!De?I[Te]=E(T.image[Te],!0,i.maxCubemapSize):I[Te]=De?T.image[Te].image:T.image[Te],I[Te]=qe(T,I[Te]);let W=I[0],Q=r.convert(T.format,T.colorSpace),ve=r.convert(T.type),Ce=v(T.internalFormat,Q,ve,T.normalized,T.colorSpace),Xe=T.isVideoTexture!==!0,tt=he.__version===void 0||Me===!0,O=le.dataReady,Ne=y(T,W);X(s.TEXTURE_CUBE_MAP,T);let Ue;if(T.isDepthTexture){if(Ce=p(T.format===ns,T.type),tt)if(Xe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ce,W.width,W.height);else for(let Te=0;Te<6;Te++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ce,W.width,W.height,0,Q,ve,null)}else if(we){Xe&&tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,Ce,W.width,W.height);for(let Te=0;Te<6;Te++){Ue=I[Te].mipmaps;for(let rt=0;rt<Ue.length;rt++){let xt=Ue[rt];T.format!==Li?Q!==null?Xe?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,0,0,xt.width,xt.height,Q,xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,Ce,xt.width,xt.height,0,xt.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,0,0,xt.width,xt.height,Q,ve,xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,Ce,xt.width,xt.height,0,Q,ve,xt.data)}}}else{if(Ue=T.mipmaps,Xe&&tt){Ue.length>0&&Ne++;let Te=Z(I[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,Ce,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(De){Xe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,I[Te].width,I[Te].height,Q,ve,I[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ce,I[Te].width,I[Te].height,0,Q,ve,I[Te].data);for(let rt=0;rt<Ue.length;rt++){let yn=Ue[rt].image[Te].image;Xe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,0,0,yn.width,yn.height,Q,ve,yn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,Ce,yn.width,yn.height,0,Q,ve,yn.data)}}else{Xe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Q,ve,I[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ce,Q,ve,I[Te]);for(let rt=0;rt<Ue.length;rt++){let xt=Ue[rt];Xe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,0,0,Q,ve,xt.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,Ce,Q,ve,xt.image[Te])}}}w(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),he.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _e(P,T,V,Me,le,he){let ue=r.convert(V.format,V.colorSpace),$=r.convert(V.type),ee=v(V.internalFormat,ue,$,V.normalized,V.colorSpace),we=n.get(T),De=n.get(V);if(De.__renderTarget=T,!we.__hasExternalTextures){let I=Math.max(1,T.width>>he),W=Math.max(1,T.height>>he);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,he,ee,I,W,T.depth,0,ue,$,null):t.texImage2D(le,he,ee,I,W,0,ue,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ae(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,le,De.__webglTexture,0,ct(T)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Me,le,De.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(P,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let Me=T.depthTexture,le=Me&&Me.isDepthTexture?Me.type:null,he=p(T.stencilBuffer,le),ue=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ae(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(T),he,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(T),he,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,he,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,P)}else{let Me=T.textures;for(let le=0;le<Me.length;le++){let he=Me[le],ue=r.convert(he.format,he.colorSpace),$=r.convert(he.type),ee=v(he.internalFormat,ue,$,he.normalized,he.colorSpace);ae(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(T),ee,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(T),ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function K(P,T,V){let Me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(T.depthTexture);le.__renderTarget=T;let he=Me?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||he.width!==T.width||he.height!==T.height)&&(he.width=T.width,he.height=T.height,T.depthTexture.needsUpdate=!0),Me?Ae(T.depthTexture,0):Be(T.depthTexture,0);let ue=le.__webglTexture,$=ct(T),ee=Me?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,we=T.depthTexture.format===ns?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===$i)ae(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,ee,ue,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,we,ee,ue,0);else if(T.depthTexture.format===ns)ae(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,ee,ue,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,we,ee,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(P){let T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Me=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Me){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Me.removeEventListener("dispose",le)};Me.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=Me}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let Me=0;Me<6;Me++)K(T.__webglFramebuffer[Me],P,Me);else P.texture.mipmaps.length>0?K(T.__webglFramebuffer[0],P,0):K(T.__webglFramebuffer,P,0);else if(V){T.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Me]),T.__webglDepthbuffer[Me]===void 0)T.__webglDepthbuffer[Me]=s.createRenderbuffer(),ce(T.__webglDepthbuffer[Me],P,!1);else{let le=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[Me];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,he)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ce(T.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,he)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(P,T,V){let Me=n.get(P);T!==void 0&&_e(Me.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ge(P)}function Ve(P){let T=P.texture,V=n.get(P),Me=n.get(T);P.addEventListener("dispose",N),D(P);let le=P.textures,he=P.isWebGLCubeRenderTarget===!0,ue=le.length>1;if(ue||(Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture()),Me.__version=T.version,o.memory.textures++),he){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let ee=0;ee<T.mipmaps.length;ee++)V.__webglFramebuffer[$][ee]=s.createFramebuffer()}else V.__webglFramebuffer[$]=s.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)V.__webglFramebuffer[$]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ue)for(let $=0,ee=le.length;$<ee;$++){let we=n.get(le[$]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ae(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<le.length;$++){let ee=le[$];V.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let we=r.convert(ee.format,ee.colorSpace),De=r.convert(ee.type),I=v(ee.internalFormat,we,De,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),W=ct(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,W,I,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,V.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),X(s.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)_e(V.__webglFramebuffer[$][ee],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else _e(V.__webglFramebuffer[$],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let $=0,ee=le.length;$<ee;$++){let we=le[$],De=n.get(we),I=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(I=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(I,De.__webglTexture),X(I,we),_e(V.__webglFramebuffer,P,we,s.COLOR_ATTACHMENT0+$,I,0),w(we)&&M(I)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,Me.__webglTexture),X($,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)_e(V.__webglFramebuffer[ee],P,T,s.COLOR_ATTACHMENT0,$,ee);else _e(V.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,$,0);w(T)?M($):T.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ge(P)}function k(P){let T=P.textures;for(let V=0,Me=T.length;V<Me;V++){let le=T[V];if(w(le)&&le.mipmapsAutoUpdate===!0){let he=S(P),ue=n.get(le).__webglTexture;t.bindTexture(he,ue),M(he),t.unbindTexture()}}}let Ye=[];function Pe(P){if(P.samples>0){if(ae(P)===!1){let T=P.textures,V=P.width,Me=P.height,le=s.COLOR_BUFFER_BIT,he=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=n.get(P),$=T.length>1;if($)for(let we=0;we<T.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let we=0;we<T.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ue.__webglColorRenderbuffer[we]);let De=n.get(T[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,V,Me,0,0,V,Me,le,s.NEAREST),l===!0&&(Ye.length=0,Ye.push(s.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ye.push(he),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let we=0;we<T.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,ue.__webglColorRenderbuffer[we]);let De=n.get(T[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ct(P){return Math.min(i.maxSamples,P.samples)}function ae(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function qe(P,T){let V=P.colorSpace,Me=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Xn&&V!==Wi&&(Ct.getTransfer(V)===Vt?(Me!==Li||le!==fi)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",V)),T}function Z(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=pe,this.getTextureUnits=de,this.setTextureUnits=Ee,this.setTexture2D=Be,this.setTexture2DArray=ze,this.setTexture3D=Ie,this.setTextureCube=Ae,this.rebindTextures=He,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ae,this.dispose=U}function DS(s,e){function t(n,i=Wi){let r,o=Ct.getTransfer(i);if(n===fi)return s.UNSIGNED_BYTE;if(n===hh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yd)return s.BYTE;if(n===Zd)return s.SHORT;if(n===No)return s.UNSIGNED_SHORT;if(n===ch)return s.INT;if(n===Vi)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===pn)return s.HALF_FLOAT;if(n===$d)return s.ALPHA;if(n===jd)return s.RGB;if(n===Li)return s.RGBA;if(n===$i)return s.DEPTH_COMPONENT;if(n===ns)return s.DEPTH_STENCIL;if(n===dh)return s.RED;if(n===fh)return s.RED_INTEGER;if(n===$s)return s.RG;if(n===ph)return s.RG_INTEGER;if(n===mh)return s.RGBA_INTEGER;if(n===hl||n===ul||n===dl||n===fl)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===_h||n===xh||n===yh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mh||n===Eh||n===vh||n===Th||n===Sh||n===pl||n===wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mh||n===Eh)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Th)return r.COMPRESSED_R11_EAC;if(n===Sh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pl)return r.COMPRESSED_RG11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bh||n===Rh||n===Ah||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Fh||n===Uh||n===Bh||n===Oh||n===Hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ah)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ph)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ih)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kh||n===zh||n===Gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kh)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vh||n===Wh||n===ml||n===Xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function BS(s,e){function t(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,hf(s)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function i(g,_,E,w,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),u(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&f(g,_,M)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),x(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(o(g,_),_.isLineDashedMaterial&&a(g,_)):_.isPointsMaterial?l(g,_,E,w):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,t(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===En&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,t(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===En&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,t(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,t(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let E=e.get(_),w=E.envMap,M=E.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(US.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pg),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,g.aoMapTransform))}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform))}function a(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,E,w){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*E,g.scale.value=w*.5,_.map&&(g.map.value=_.map,t(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function u(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,E){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===En&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function x(g,_){let E=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function OS(s,e,t,n){let i={},r={};function o(E,w){let M=w.program;n.uniformBlockBinding(E,M,i[E.id])}function a(E,w){let M=i[E.id];M===void 0&&(m(E),M=l(E),i[E.id]=M,E.addEventListener("dispose",g));let S=w.program;n.updateUBOMapping(E,S);let v=e.render.frame;r[E.id]!==v&&(c(E),r[E.id]=v)}function l(E){let w=s.createBuffer(),M=E.__size,S=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(E){let w=i[E.id],M=E.uniforms,S=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let v=0,p=M.length;v<p;v++){let y=M[v];if(Array.isArray(y))for(let D=0,C=y.length;D<C;D++)h(y[D],v,D,S);else h(y,v,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(E,w,M,S){if(d(E,w,M,S)===!0){let v=E.__offset,p=E.value;if(Array.isArray(p)){let y=0;for(let D=0;D<p.length;D++){let C=p[D],B=x(C,!0);u(C,E.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,E.__data)}}function u(E,w,M){typeof E=="number"||typeof E=="boolean"?w[M]=E:E.isMatrix3?(w[M]=E.elements[0],w[M+1]=E.elements[1],w[M+2]=E.elements[2],w[M+3]=0,w[M+4]=E.elements[3],w[M+5]=E.elements[4],w[M+6]=E.elements[5],w[M+7]=0,w[M+8]=E.elements[6],w[M+9]=E.elements[7],w[M+10]=E.elements[8],w[M+11]=0):ArrayBuffer.isView(E)?w.set(E.subarray(0,w.length-M),M):E.toArray(w,M)}function d(E,w,M,S){let v=E.value,p=w+"_"+M;if(Array.isArray(v)){S[p]===void 0&&(S[p]=[]);let y=S[p],D=!1;for(let C=0;C<v.length;C++)f(v[C],y,C)===!0&&(D=!0);return D}return f(v,S,p)}function f(E,w,M){if(w[M]===void 0)return typeof E=="number"||typeof E=="boolean"?w[M]=E:ArrayBuffer.isView(E)?w[M]=E.slice():w[M]=E.clone(),!0;{let S=w[M];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return w[M]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function m(E){let w=E.uniforms,M=0,S=16;for(let p=0,y=w.length;p<y;p++){let D=Array.isArray(w[p])?w[p]:[w[p]];for(let C=0,B=D.length;C<B;C++){let N=D[C],F=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(w[p])||Array.isArray(N.value),U=M;for(let z=0,ne=F.length;z<ne;z++){let j=F[z],pe=x(j,R),de=M%S,Ee=de%pe.boundary,ke=de+Ee;M+=Ee,ke!==0&&S-ke<pe.storage&&(M+=S-ke),z===0&&(U=M),M+=pe.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((M-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let v=M%S;return v>0&&(M+=S-v),E.__size=M,E.__cache={},this}function x(E,w){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=16,M.storage=48):E.isMatrix4?(M.boundary=16,M.storage=64):E.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(M.boundary=16,M.storage=E.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",E),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(E){let w=E.target;w.removeEventListener("dispose",g),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function _(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:o,update:a,dispose:_}}function kS(){return is===null&&(is=new Gs(HS,16,16,$s,pn),is.name="DFG_LUT",is.minFilter=un,is.magFilter=un,is.wrapS=ai,is.wrapT=ai,is.generateMipmaps=!1,is.needsUpdate=!0),is}var eM,tM,nM,iM,sM,rM,oM,aM,lM,cM,hM,uM,dM,fM,pM,mM,gM,_M,xM,yM,MM,EM,vM,TM,SM,wM,bM,RM,AM,CM,PM,IM,LM,DM,NM,FM,UM,BM,OM,HM,kM,zM,GM,VM,WM,XM,qM,YM,ZM,KM,JM,$M,jM,QM,eE,tE,nE,iE,sE,rE,oE,aE,lE,cE,hE,uE,dE,fE,pE,mE,gE,_E,xE,yE,ME,EE,vE,TE,SE,wE,bE,RE,AE,CE,PE,IE,LE,DE,NE,FE,UE,BE,OE,HE,kE,zE,GE,VE,WE,XE,qE,YE,ZE,KE,JE,$E,jE,QE,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,dv,fv,pv,mv,gv,_v,xv,yv,Mv,Ev,vv,Tv,Sv,wv,bv,Rv,Av,Cv,Pv,Iv,Lv,Dt,El,Jh,Dv,H0,Nv,_f,Qe,ss,Zh,Uv,rg,k0,Gv,Vv,og,ag,Wv,Xv,qv,Bo,iT,lg,cg,hg,ug,dg,fg,z0,G0,V0,W0,X0,xf,yf,Mf,mf,Uo,qT,YT,Z0,$T,Kh,iS,rS,aS,cS,uS,pS,vf,Tf,vS,bS,RS,AS,CS,ig,yl,gf,NS,FS,Sf,wf,US,pg,HS,is,jh,xn=Zt(()=>{pf();pf();eM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tM=`#ifdef USE_ALPHAHASH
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
#endif`,nM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oM=`#ifdef USE_AOMAP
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
#endif`,aM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lM=`#ifdef USE_BATCHING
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
#endif`,cM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fM=`#ifdef USE_IRIDESCENCE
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
#endif`,pM=`#ifdef USE_BUMPMAP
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
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,MM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,EM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,TM=`#define PI 3.141592653589793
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
} // validated`,SM=`vec3 transformedNormal = objectNormal;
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
#endif`,wM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CM="gl_FragColor = linearToOutputTexel( gl_FragColor );",PM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IM=`#ifdef USE_ENVMAP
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
#endif`,LM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,DM=`#ifdef USE_ENVMAP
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
#endif`,NM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FM=`#ifdef USE_ENVMAP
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
#endif`,UM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,BM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kM=`#ifdef USE_GRADIENTMAP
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
}`,zM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,XM=`#ifdef USE_ANISOTROPY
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
#endif`,qM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,KM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,JM=`PhysicalMaterial material;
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
#endif`,$M=`uniform sampler2D dfgLUT;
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
}`,jM=`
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
#endif`,QM=`#if defined( RE_IndirectDiffuse )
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
#endif`,eE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cE=`#if defined( USE_POINTS_UV )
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
#endif`,hE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fE=`#if defined( USE_MORPHCOLORS )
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
#endif`,pE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mE=`#ifdef USE_MORPHTARGETS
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
#endif`,gE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_E=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ME=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vE=`#ifdef USE_NORMALMAP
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
#endif`,TE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OE=`float getShadowMask() {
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
}`,HE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kE=`#ifdef USE_SKINNING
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
#endif`,zE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GE=`#ifdef USE_SKINNING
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
#endif`,VE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YE=`#ifdef USE_TRANSMISSION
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
#endif`,ZE=`#ifdef USE_TRANSMISSION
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
#endif`,KE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform float backgroundBlurriness;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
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
}`,_v=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,yv=`#define NORMAL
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
}`,Mv=`#define NORMAL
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
}`,Ev=`#define PHONG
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
}`,vv=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,bv=`#define TOON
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
}`,Rv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:eM,alphahash_pars_fragment:tM,alphamap_fragment:nM,alphamap_pars_fragment:iM,alphatest_fragment:sM,alphatest_pars_fragment:rM,aomap_fragment:oM,aomap_pars_fragment:aM,batching_pars_vertex:lM,batching_vertex:cM,begin_vertex:hM,beginnormal_vertex:uM,bsdfs:dM,iridescence_fragment:fM,bumpmap_pars_fragment:pM,clipping_planes_fragment:mM,clipping_planes_pars_fragment:gM,clipping_planes_pars_vertex:_M,clipping_planes_vertex:xM,color_fragment:yM,color_pars_fragment:MM,color_pars_vertex:EM,color_vertex:vM,common:TM,defaultnormal_vertex:SM,displacementmap_pars_vertex:wM,displacementmap_vertex:bM,emissivemap_fragment:RM,emissivemap_pars_fragment:AM,colorspace_fragment:CM,colorspace_pars_fragment:PM,envmap_fragment:IM,envmap_common_pars_fragment:LM,envmap_pars_fragment:DM,envmap_pars_vertex:NM,envmap_physical_pars_fragment:XM,envmap_vertex:FM,fog_vertex:UM,fog_pars_vertex:BM,fog_fragment:OM,fog_pars_fragment:HM,gradientmap_pars_fragment:kM,lightmap_pars_fragment:zM,lights_lambert_fragment:GM,lights_lambert_pars_fragment:VM,lights_pars_begin:WM,lights_toon_fragment:qM,lights_toon_pars_fragment:YM,lights_phong_fragment:ZM,lights_phong_pars_fragment:KM,lights_physical_fragment:JM,lights_physical_pars_fragment:$M,lights_fragment_begin:jM,lights_fragment_maps:QM,lights_fragment_end:eE,lightprobes_pars_fragment:tE,logdepthbuf_fragment:nE,logdepthbuf_pars_fragment:iE,logdepthbuf_pars_vertex:sE,logdepthbuf_vertex:rE,map_fragment:oE,map_pars_fragment:aE,map_particle_fragment:lE,map_particle_pars_fragment:cE,metalnessmap_fragment:hE,metalnessmap_pars_fragment:uE,morphinstance_vertex:dE,morphcolor_vertex:fE,morphnormal_vertex:pE,morphtarget_pars_vertex:mE,morphtarget_vertex:gE,normal_fragment_begin:_E,normal_fragment_maps:xE,normal_pars_fragment:yE,normal_pars_vertex:ME,normal_vertex:EE,normalmap_pars_fragment:vE,clearcoat_normal_fragment_begin:TE,clearcoat_normal_fragment_maps:SE,clearcoat_pars_fragment:wE,iridescence_pars_fragment:bE,opaque_fragment:RE,packing:AE,premultiplied_alpha_fragment:CE,project_vertex:PE,dithering_fragment:IE,dithering_pars_fragment:LE,roughnessmap_fragment:DE,roughnessmap_pars_fragment:NE,shadowmap_pars_fragment:FE,shadowmap_pars_vertex:UE,shadowmap_vertex:BE,shadowmask_pars_fragment:OE,skinbase_vertex:HE,skinning_pars_vertex:kE,skinning_vertex:zE,skinnormal_vertex:GE,specularmap_fragment:VE,specularmap_pars_fragment:WE,tonemapping_fragment:XE,tonemapping_pars_fragment:qE,transmission_fragment:YE,transmission_pars_fragment:ZE,uv_pars_fragment:KE,uv_pars_vertex:JE,uv_vertex:$E,worldpos_vertex:jE,background_vert:QE,background_frag:ev,backgroundCube_vert:tv,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:ov,distance_vert:av,distance_frag:lv,equirect_vert:cv,equirect_frag:hv,linedashed_vert:uv,linedashed_frag:dv,meshbasic_vert:fv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:_v,meshmatcap_frag:xv,meshnormal_vert:yv,meshnormal_frag:Mv,meshphong_vert:Ev,meshphong_frag:vv,meshphysical_vert:Tv,meshphysical_frag:Sv,meshtoon_vert:wv,meshtoon_frag:bv,points_vert:Rv,points_frag:Av,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},El=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Pa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mt(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:ws});r.uniforms.tEquirect.value=t;let o=new J(i,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=un),new Co(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Jh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Co(1,10,null),this._boxMesh=new J(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===bs||e.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=B0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Dv=256,H0=256,Nv=512,_f=class{constructor(e){this._cubeMapGenerator=new Jh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(xl(6/r),16),Dv),a=Math.min(2*o,H0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=$h(o,!1,!1),n.texture.minFilter=un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===bs||e.mapping===Js?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xl(i),H0),Nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$h(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Qe={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},ss={basic:{uniforms:ei([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:ei([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:ei([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:ei([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:ei([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new xe(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:ei([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:ei([Qe.points,Qe.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:ei([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:ei([Qe.common,Qe.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:ei([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:ei([Qe.sprite,Qe.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:ei([Qe.common,Qe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:ei([Qe.lights,Qe.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};ss.physical={uniforms:ei([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};Zh={r:0,b:0,g:0},Uv=new yt,rg=new Et;rg.set(-1,0,0,0,1,0,0,0,1);k0=256,Gv=3,Vv=20,og=256,ag=16,Wv=3,Xv=new A,qv=new xe,Bo=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Xv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(qv));let g=new Co(n,i,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(k0,xl(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===Js?this._setSize(e.image.length===0?k0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$h(e,!1,!1),n=Math.log2(e)-Gv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$h(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yv(),this._integrationMaterial=Zv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ag);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Wv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(og*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};iT={[nl]:"LINEAR_TONE_MAPPING",[il]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[Dr]:"AGX_TONE_MAPPING",[al]:"NEUTRAL_TONE_MAPPING",[ol]:"CUSTOM_TONE_MAPPING"};lg=new In,cg=new _s(1,1),hg=new Ia(1),ug=new Sa,dg=new zc,fg=new Pa,z0=[],G0=[],V0=new Float32Array(16),W0=new Float32Array(9),X0=new Float32Array(4);xf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ST(t.type)}},yf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WT(t.type)}},Mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},mf=/(\w+)(\])?(\[|\.)?/g;Uo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);XT(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};qT=37297,YT=0;Z0=new Et;$T={[nl]:"Linear",[il]:"Reinhard",[sl]:"Cineon",[rl]:"ACESFilmic",[Dr]:"AgX",[al]:"Neutral",[ol]:"Custom"};Kh=new A;iS=/^[ \t]*#include +<([\w\d./]+)>/gm;rS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;aS={[Ir]:"SHADOWMAP_TYPE_PCF",[Lo]:"SHADOWMAP_TYPE_VSM"};cS={[Js]:"ENVMAP_MODE_REFRACTION"};uS={[ah]:"ENVMAP_BLENDING_MULTIPLY",[h0]:"ENVMAP_BLENDING_MIX",[u0]:"ENVMAP_BLENDING_ADD"};pS=0,vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tf(e),t.set(e,n)),n}},Tf=class{constructor(e){this.id=pS++,this.code=e,this.usedTimes=0}};vS=0;bS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RS=`uniform sampler2D shadow_pass;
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
}`,AS=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],CS=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],ig=new yt,yl=new A,gf=new A;NS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FS=`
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

}`,Sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:NS,fragmentShader:FS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wf=class extends Ii{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Sf,_={},E=t.getContextAttributes(),w=null,M=null,S=[],v=[],p=new re,y=null,D=null,C=new Pn;C.viewport=new Gt;let B=new Pn;B.viewport=new Gt;let N=[C,B],F=new sh,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let Be=S[se];return Be===void 0&&(Be=new yo,S[se]=Be),Be.getTargetRaySpace()},this.getControllerGrip=function(se){let Be=S[se];return Be===void 0&&(Be=new yo,S[se]=Be),Be.getGripSpace()},this.getHand=function(se){let Be=S[se];return Be===void 0&&(Be=new yo,S[se]=Be),Be.getHandSpace()};function G(se){let Be=v.indexOf(se.inputSource);if(Be===-1)return;let ze=S[Be];ze!==void 0&&(ze.update(se.inputSource,se.frame,c||o),ze.dispatchEvent({type:se.type,data:se.inputSource}))}function z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",ne);for(let se=0;se<S.length;se++){let Be=v[se];Be!==null&&(v[se]=null,S[se].disconnect(Be))}R=null,U=null,g.reset();for(let se in _)delete _[se];if(e.setRenderTarget(w),f=null,d=null,u=null,i=null,M=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),D!==null){let se=D.camera;se.fov=D.fov,se.zoom=D.zoom,se.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",z),i.addEventListener("inputsourceschange",ne),E.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Ie=null,Ae=null;E.depth&&(Ae=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=E.stencil?ns:$i,Ie=E.stencil?Fr:Vi);let Le={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Mn(d.textureWidth,d.textureHeight,{format:Li,type:fi,depthTexture:new _s(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ze={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ze),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Li,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(se){for(let Be=0;Be<se.removed.length;Be++){let ze=se.removed[Be],Ie=v.indexOf(ze);Ie>=0&&(v[Ie]=null,S[Ie].disconnect(ze))}for(let Be=0;Be<se.added.length;Be++){let ze=se.added[Be],Ie=v.indexOf(ze);if(Ie===-1){for(let Le=0;Le<S.length;Le++)if(Le>=v.length){v.push(ze),Ie=Le;break}else if(v[Le]===null){v[Le]=ze,Ie=Le;break}if(Ie===-1)break}let Ae=S[Ie];Ae&&Ae.connect(ze)}}function j(se,Be){Be===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(Be.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let Be=se.near,ze=se.far;g.texture!==null&&(g.depthNear>0&&(Be=g.depthNear),g.depthFar>0&&(ze=g.depthFar)),F.near=B.near=C.near=Be,F.far=B.far=C.far=ze,(R!==F.near||U!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),R=F.near,U=F.far),F.layers.mask=se.layers.mask|6,C.layers.mask=F.layers.mask&-5,B.layers.mask=F.layers.mask&-3;let Ie=se.parent,Ae=F.cameras;j(F,Ie);for(let Le=0;Le<Ae.length;Le++)j(Ae[Le],Ie);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&se.isPerspectiveCamera&&(D={camera:se,fov:se.fov,zoom:se.zoom}),pe(se,F,Ie)};function pe(se,Be,ze){ze===null?se.matrix.copy(Be.matrixWorld):(se.matrix.copy(ze.matrixWorld),se.matrix.invert(),se.matrix.multiply(Be.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(Be.projectionMatrix),se.projectionMatrixInverse.copy(Be.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=xr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(se){return _[se]};let de=null;function Ee(se,Be){if(h=Be.getViewerPose(c||o),m=Be,h!==null){let ze=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ie=!1;ze.length!==F.cameras.length&&(F.cameras.length=0,Ie=!0);for(let ye=0;ye<ze.length;ye++){let X=ze[ye],Oe=null;if(f!==null)Oe=f.getViewport(X);else{let Se=u.getViewSubImage(d,X);Oe=Se.viewport,ye===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let te=N[ye];te===void 0&&(te=new Pn,te.layers.enable(ye),te.viewport=new Gt,N[ye]=te),te.matrix.fromArray(X.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(X.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),ye===0&&(F.matrix.copy(te.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ie===!0&&F.cameras.push(te)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ye=u.getDepthInformation(ze[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,i.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ye=0;ye<ze.length;ye++){let X=ze[ye].camera;if(X){let Oe=_[X];Oe||(Oe=new La,_[X]=Oe);let te=u.getCameraImage(X);Oe.sourceTexture=te}}}}for(let ze=0;ze<S.length;ze++){let Ie=v[ze],Ae=S[ze];Ie!==null&&Ae!==void 0&&Ae.update(Ie,Be,c||o)}de&&de(se,Be),Be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Be}),m=null}let ke=new sg;ke.setAnimationLoop(Ee),this.setAnimationLoop=function(se){de=se},this.dispose=function(){}}},US=new yt,pg=new Et;pg.set(-1,0,0,0,1,0,0,0,1);HS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;jh=class{constructor(e={}){let{canvas:t=w0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,g=new Set([mh,ph,fh]),_=new Set([fi,Vi,No,Fr,hh,uh]),E=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,v=null,p=[],y=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,N=null,F=null,R=null,U=null;this._outputColorSpace=Pt;let G=0,z=0,ne=null,j=-1,pe=null,de=new Gt,Ee=new Gt,ke=null,se=new xe(0),Be=0,ze=t.width,Ie=t.height,Ae=1,Le=null,ut=null,ye=new Gt(0,0,ze,Ie),X=new Gt(0,0,ze,Ie),Oe=!1,te=new Vs,Se=new Gc,Y=!1,me=!1,_e=new yt,ce=new A,K=new Gt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ve(){return ne===null?Ae:1}let k=n;function Ye(b,q){return t.getContext(b,q)}let Pe,ct,ae,We,qe,Z,P,T,V,Me,le,he,ue,$,ee,we,De,I,W,Q,ve,Ce,Xe;try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Te,!1),k===null){let q="webgl2";if(k=Ye(q,b),k===null)throw Ye(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(b){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),mt("WebGLRenderer: "+b.message),b}function tt(){Pe=new $v(k),Pe.init(),ve=new DS(k,Pe),ct=new kv(k,Pe,e,ve),ae=new IS(k,Pe),ct.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),F=k.createFramebuffer(),R=k.createFramebuffer(),U=k.createFramebuffer(),We=new eT(k),qe=new _S,Z=new LS(k,Pe,ae,qe,ct,ve,We),P=new Jv(C),T=new Qy(k),Ce=new Ov(k,T),V=new jv(k,T,We,Ce),Me=new nT(k,V,T,Ce,We),I=new tT(k,ct,Z),ee=new zv(qe),le=new gS(C,P,Pe,ct,Ce,ee),he=new BS(C,qe),ue=new yS,$=new wS(Pe),De=new Bv(C,P,ae,Me,m,l),we=new PS(C,Me,ct),Xe=new OS(k,We,ct,ae),W=new Hv(k,Pe,We),Q=new Qv(k,Pe,We),We.programs=le.programs,C.capabilities=ct,C.extensions=Pe,C.properties=qe,C.renderLists=ue,C.shadowMap=we,C.state=ae,C.info=We}x!==fi&&(D=new sT(x,t.width,t.height,a,i,r));let O=new wf(C,k);this.xr=O,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=Pe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Pe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(b){b===void 0||b===Ae||(Ae=b,this.setSize(ze,Ie,!1))},this.getSize=function(b){return b.set(ze,Ie)},this.setSize=function(b,q,ge=!0){if(O.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=b,Ie=q,t.width=Math.floor(b*Ae),t.height=Math.floor(q*Ae),ge===!0&&(t.style.width=b+"px",t.style.height=q+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,q)},this.getDrawingBufferSize=function(b){return b.set(ze*Ae,Ie*Ae).floor()},this.setDrawingBufferSize=function(b,q,ge){ze=b,Ie=q,Ae=ge,t.width=Math.floor(b*ge),t.height=Math.floor(q*ge),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,q)},this.setEffects=function(b){if(x===fi){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let q=0;q<b.length;q++)if(b[q].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(de)},this.getViewport=function(b){return b.copy(ye)},this.setViewport=function(b,q,ge,ie){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,q,ge,ie),ae.viewport(de.copy(ye).multiplyScalar(Ve()).round())},this.getScissor=function(b){return b.copy(X)},this.setScissor=function(b,q,ge,ie){b.isVector4?X.set(b.x,b.y,b.z,b.w):X.set(b,q,ge,ie),ae.scissor(Ee.copy(X).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(b){ae.setScissorTest(Oe=b)},this.setOpaqueSort=function(b){Le=b},this.setTransparentSort=function(b){ut=b},this.getClearColor=function(b){return b.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(b=!0,q=!0,ge=!0){let ie=0;if(b){let oe=!1;if(ne!==null){let Ke=ne.texture.format;oe=g.has(Ke)}if(oe){let Ke=ne.texture.type,it=_.has(Ke),Ze=De.getClearColor(),je=De.getClearAlpha(),ft=Ze.r,pt=Ze.g,Nt=Ze.b;it?(E[0]=ft,E[1]=pt,E[2]=Nt,E[3]=je,k.clearBufferuiv(k.COLOR,0,E)):(w[0]=ft,w[1]=pt,w[2]=Nt,w[3]=je,k.clearBufferiv(k.COLOR,0,w))}else ie|=k.COLOR_BUFFER_BIT}q&&(ie|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(ie|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&k.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),D!==null&&D.dispose(),De.dispose(),ue.dispose(),$.dispose(),Z.dispose(),qe.dispose(),P.dispose(),Me.dispose(),V.dispose(),Ce.dispose(),Xe.dispose(),le.dispose(),O.dispose(),O.removeEventListener("sessionstart",ir),O.removeEventListener("sessionend",os),ti.stop()};function Ne(b){b.preventDefault(),Ta("WebGLRenderer: Context Lost."),B=!0}function Ue(){Ta("WebGLRenderer: Context Restored."),B=!1;let b=We.autoReset,q=we.enabled,ge=we.autoUpdate,ie=we.needsUpdate,oe=we.type;tt(),We.autoReset=b,we.enabled=q,we.autoUpdate=ge,we.needsUpdate=ie,we.type=oe}function Te(b){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function rt(b){let q=b.target;q.removeEventListener("dispose",rt),xt(q)}function xt(b){yn(b),qe.remove(b)}function yn(b){let q=qe.get(b).programs;q!==void 0&&(q.forEach(function(ge){le.releaseProgram(ge)}),(b.isShaderMaterial||b.isNodeMaterial)&&le.releaseShaderCache(b))}this.renderBufferDirect=function(b,q,ge,ie,oe,Ke){q===null&&(q=Ge);let it=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Ze=gp(b,q,ge,ie,oe);ae.setMaterial(ie,it);let je=ge.index,ft=1;if(ie.wireframe===!0){if(je=V.getWireframeAttribute(ge),je===void 0)return;ft=2}let pt=ge.drawRange,Nt=ge.attributes.position,st=pt.start*ft,wt=(pt.start+pt.count)*ft;Ke!==null&&(st=Math.max(st,Ke.start*ft),wt=Math.min(wt,(Ke.start+Ke.count)*ft)),je!==null?(st=Math.max(st,0),wt=Math.min(wt,je.count)):Nt!=null&&(st=Math.max(st,0),wt=Math.min(wt,Nt.count));let on=wt-st;if(on<0||on===1/0)return;Ce.setup(oe,ie,Ze,ge,je);let Kt,qt=W;if(je!==null&&(Kt=T.get(je),qt=Q,qt.setIndex(Kt)),oe.isMesh)ie.wireframe===!0?(ae.setLineWidth(ie.wireframeLinewidth*Ve()),qt.setMode(k.LINES)):qt.setMode(k.TRIANGLES);else if(oe.isLine){let vn=ie.linewidth;vn===void 0&&(vn=1),ae.setLineWidth(vn*Ve()),oe.isLineSegments?qt.setMode(k.LINES):oe.isLineLoop?qt.setMode(k.LINE_LOOP):qt.setMode(k.LINE_STRIP)}else oe.isPoints?qt.setMode(k.POINTS):oe.isSprite&&qt.setMode(k.TRIANGLES);if(oe.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))qt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let vn=oe._multiDrawStarts,nt=oe._multiDrawCounts,Qt=oe._multiDrawCount,zt=je?T.get(je).bytesPerElement:1,Yi=qe.get(ie).currentProgram.getUniforms();for(let Tn=0;Tn<Qt;Tn++)Yi.setValue(k,"_gl_DrawID",Tn),qt.render(vn[Tn]/zt,nt[Tn])}else if(oe.isInstancedMesh)qt.renderInstances(st,on,oe.count);else if(ge.isInstancedBufferGeometry){let vn=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,nt=Math.min(ge.instanceCount,vn);qt.renderInstances(st,on,nt)}else qt.render(st,on)};function qi(b,q,ge,ie){N!==null&&b.isNodeMaterial&&N.setObject(ie,b),Y===!0&&ee.setState(b,ge,!1),b.transparent===!0&&b.side===Bt&&b.forceSinglePass===!1?(b.side=En,b.needsUpdate=!0,wi(b,q,ie),b.side=es,b.needsUpdate=!0,wi(b,q,ie),b.side=Bt):wi(b,q,ie)}this.compile=function(b,q,ge=null){ge===null&&(ge=b),N!==null&&N.renderStart(b,q,ge),v=$.get(ge),v.init(q),y.push(v),ge.traverseVisible(function(oe){oe.isLight&&oe.layers.test(q.layers)&&(v.pushLight(oe),oe.castShadow&&v.pushShadow(oe))}),b!==ge&&b.traverseVisible(function(oe){oe.isLight&&oe.layers.test(q.layers)&&(v.pushLight(oe),oe.castShadow&&v.pushShadow(oe))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),me=this.localClippingEnabled,Y=ee.init(this.clippingPlanes,me),Y===!0&&ee.setGlobalState(this.clippingPlanes,q),N!==null&&we.render(v.state.shadowsArray,ge,q);let ie=new Set;return b.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Ke=oe.material;if(Ke)if(Array.isArray(Ke))for(let it=0;it<Ke.length;it++){let Ze=Ke[it];qi(Ze,ge,q,oe),ie.add(Ze)}else qi(Ke,ge,q,oe),ie.add(Ke)}),v=y.pop(),N!==null&&N.renderEnd(),ie},this.compileAsync=function(b,q,ge=null){let ie=this.compile(b,q,ge);return new Promise(oe=>{function Ke(){if(ie.forEach(function(it){let je=qe.get(it).currentProgram;(je===void 0||je.isReady())&&ie.delete(it)}),ie.size===0){oe(b);return}setTimeout(Ke,10)}Pe.get("KHR_parallel_shader_compile")!==null?Ke():setTimeout(Ke,10)})};let _i=null;function $o(b){_i&&_i(b)}function ir(){ti.stop()}function os(){ti.start()}let ti=new sg;ti.setAnimationLoop($o),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(b){_i=b,O.setAnimationLoop(b),b===null?ti.stop():ti.start()},O.addEventListener("sessionstart",ir),O.addEventListener("sessionend",os),this.render=function(b,q){if(q!==void 0&&q.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;N!==null&&N.renderStart(b,q);let ge=O.enabled===!0&&O.isPresenting===!0,ie=D!==null&&(ne===null||ge)&&D.begin(C,ne);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(O.cameraAutoUpdate===!0&&O.updateCamera(q),q=O.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,q,ne),v=$.get(b,y.length),v.init(q),v.state.textureUnits=Z.getTextureUnits(),y.push(v),_e.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Se.setFromArrayCamera(q):te.setFromProjectionMatrix(_e,Ci,q.reversedDepth),me=this.localClippingEnabled,Y=ee.init(this.clippingPlanes,me),S=ue.get(b,p.length),S.init(),p.push(S),this.info.render.frame++,O.enabled===!0&&O.isPresenting===!0){let it=C.xr.getDepthSensingMesh();it!==null&&Ni(it,q,-1/0,C.sortObjects)}Ni(b,q,0,C.sortObjects),S.finish(),N!==null&&N.updateLights(v.state.lightsArray),C.sortObjects===!0&&S.sort(Le,ut),He=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,He&&De.addToRenderList(S,b),this.info.autoReset===!0&&this.info.reset(),Y===!0&&ee.beginShadows();let oe=v.state.shadowsArray;if(we.render(oe,b,q),Y===!0&&ee.endShadows(),(ie&&D.hasRenderPass())===!1){let it=S.opaque,Ze=S.transmissive;if(v.setupLights(),q.isArrayCamera){let je=q.cameras;if(Ze.length>0)for(let ft=0,pt=je.length;ft<pt;ft++){let Nt=je[ft];et(it,Ze,b,Nt)}He&&De.render(b);for(let ft=0,pt=je.length;ft<pt;ft++){let Nt=je[ft];Yn(S,b,Nt,Nt.viewport)}}else Ze.length>0&&et(it,Ze,b,q),He&&De.render(b),Yn(S,b,q)}ne!==null&&z===0&&(Z.updateMultisampleRenderTarget(ne),Z.updateRenderTargetMipmap(ne)),ie&&D.end(C),b.isScene===!0&&b.onAfterRender(C,b,q),Ce.resetDefaultState(),j=-1,pe=null,y.pop(),y.length>0?(v=y[y.length-1],Z.setTextureUnits(v.state.textureUnits),Y===!0&&ee.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?S=p[p.length-1]:S=null,N!==null&&N.renderEnd()};function Ni(b,q,ge,ie){if(b.visible===!1)return;if(b.layers.test(q.layers)){if(b.isGroup)ge=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(q);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let it=q.isArrayCamera?Se:te;if(!b.frustumCulled||b.intersectsFrustum(it)){ie&&K.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_e);let Ze=Me.update(b),je=b.material;je.visible&&S.push(b,Ze,je,ge,K.z,null,q)}}else if(b.isMesh||b.isLine||b.isPoints){let it=q.isArrayCamera?Se:te;if(!b.frustumCulled||b.intersectsFrustum(it)){let Ze=Me.update(b),je=b.material;if(ie&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),K.copy(b.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),K.copy(Ze.boundingSphere.center)),K.applyMatrix4(b.matrixWorld).applyMatrix4(_e)),Array.isArray(je)){let ft=Ze.groups;for(let pt=0,Nt=ft.length;pt<Nt;pt++){let st=ft[pt],wt=je[st.materialIndex];wt&&wt.visible&&S.push(b,Ze,wt,ge,K.z,st,q)}}else je.visible&&S.push(b,Ze,je,ge,K.z,null,q)}}}let Ke=b.children;for(let it=0,Ze=Ke.length;it<Ze;it++)Ni(Ke[it],q,ge,ie)}function Yn(b,q,ge,ie){let{opaque:oe,transmissive:Ke,transparent:it}=b;v.setupLightsView(ge),Y===!0&&ee.setGlobalState(C.clippingPlanes,ge),ie&&ae.viewport(de.copy(ie)),oe.length>0&&gt(oe,q,ge),Ke.length>0&&gt(Ke,q,ge),it.length>0&&gt(it,q,ge),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function et(b,q,ge,ie){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[ie.id]===void 0){let st=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[ie.id]=new Mn(1,1,{generateMipmaps:!0,type:st?pn:fi,minFilter:Gi,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Ke=v.state.transmissionRenderTarget[ie.id],it=ie.viewport||de;Ke.setSize(it.z*C.transmissionResolutionScale,it.w*C.transmissionResolutionScale);let Ze=C.getRenderTarget(),je=C.getActiveCubeFace(),ft=C.getActiveMipmapLevel();C.setRenderTarget(Ke),C.getClearColor(se),Be=C.getClearAlpha(),Be<1&&C.setClearColor(16777215,.5),C.clear(),He&&De.render(ge);let pt=C.toneMapping;C.toneMapping=ts;let Nt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),v.setupLightsView(ie),Y===!0&&ee.setGlobalState(C.clippingPlanes,ie),gt(b,ge,ie),Z.updateMultisampleRenderTarget(Ke),Z.updateRenderTargetMipmap(Ke),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let wt=0,on=q.length;wt<on;wt++){let Kt=q[wt],{object:qt,geometry:vn,material:nt,group:Qt}=Kt;if(nt.side===Bt&&qt.layers.test(ie.layers)){let zt=nt.side;nt.side=En,nt.needsUpdate=!0,At(qt,ge,ie,vn,nt,Qt),nt.side=zt,nt.needsUpdate=!0,st=!0}}st===!0&&(Z.updateMultisampleRenderTarget(Ke),Z.updateRenderTargetMipmap(Ke))}C.setRenderTarget(Ze,je,ft),C.setClearColor(se,Be),Nt!==void 0&&(ie.viewport=Nt),C.toneMapping=pt}function gt(b,q,ge){let ie=q.isScene===!0?q.overrideMaterial:null;for(let oe=0,Ke=b.length;oe<Ke;oe++){let it=b[oe],{object:Ze,geometry:je,group:ft}=it,pt=it.material;pt.allowOverride===!0&&ie!==null&&(pt=ie),Ze.layers.test(ge.layers)&&At(Ze,q,ge,je,pt,ft)}}function At(b,q,ge,ie,oe,Ke){N!==null&&oe.isNodeMaterial&&N.setObject(b,oe),b.onBeforeRender(C,q,ge,ie,oe,Ke),b.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),oe.onBeforeRender(C,q,ge,ie,b,Ke),oe.transparent===!0&&oe.side===Bt&&oe.forceSinglePass===!1?(oe.side=En,oe.needsUpdate=!0,C.renderBufferDirect(ge,q,ie,oe,b,Ke),oe.side=es,oe.needsUpdate=!0,C.renderBufferDirect(ge,q,ie,oe,b,Ke),oe.side=Bt):C.renderBufferDirect(ge,q,ie,oe,b,Ke),b.onAfterRender(C,q,ge,ie,oe,Ke)}function Zn(b){let q=0;for(let ge of b)ge.texture!==null&&q++;return q}function wi(b,q,ge){q.isScene!==!0&&(q=Ge);let ie=qe.get(b),oe=v.state.lights,Ke=v.state.shadowsArray,it=oe.state.version,Ze=le.getParameters(b,oe.state,Ke,q,ge,v.state.lightProbeGridArray),je=le.getProgramCacheKey(Ze),ft=ie.programs;ie.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?q.environment:null,ie.fog=q.fog;let pt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ie.envMap=P.get(b.envMap||ie.environment,pt),ie.envMapRotation=ie.environment!==null&&b.envMap===null?q.environmentRotation:b.envMapRotation,ft===void 0&&(b.addEventListener("dispose",rt),ft=new Map,ie.programs=ft,ie.programVariants=new Map);let Nt=ft.get(je);if(Nt!==void 0){if(ie.currentProgram===Nt&&ie.lightsStateVersion===it)return sr(b,Ze),Nt}else Ze.uniforms=le.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,ge,Ze),b.onBeforeCompile(Ze,C),Nt=le.acquireProgram(Ze,je),ft.set(je,Nt),ie.uniforms=Ze.uniforms;let st=ie.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(st.clippingPlanes=ee.uniform),sr(b,Ze),ie.needsLights=Tu(b),ie.lightsStateVersion=it,ie.needsLights&&(st.ambientLightColor.value=oe.state.ambient,st.sunLights.value=oe.state.sun,st.sunLightShadows.value=oe.state.sunShadow,st.directionalLights.value=oe.state.directional,st.directionalLightShadows.value=oe.state.directionalShadow,st.spotLights.value=oe.state.spot,st.spotLightShadows.value=oe.state.spotShadow,st.rectAreaLights.value=oe.state.rectArea,st.ltc_1.value=oe.state.rectAreaLTC1,st.ltc_2.value=oe.state.rectAreaLTC2,st.pointLights.value=oe.state.point,st.pointLightShadows.value=oe.state.pointShadow,st.hemisphereLights.value=oe.state.hemi,st.sunShadowMatrix.value=oe.state.sunShadowMatrix,st.sunShadowCascade.value=oe.state.sunShadowCascade,st.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,st.spotLightMatrix.value=oe.state.spotLightMatrix,st.spotLightMap.value=oe.state.spotLightMap,st.pointShadowMatrix.value=oe.state.pointShadowMatrix),ie.numLightProbeGrids=Zn(v.state.lightProbeGridArray),ie.currentProgram=Nt,ie.uniformsList=null,Nt}function Fi(b,q,ge,ie,oe){let Ke=qe.get(b),it=Ke.currentProgram.id+","+ie+","+oe,Ze=Ke.programVariants.get(it);return Ze===void 0?(Ze=wi(b,q,ge),Ke.programVariants.set(it,Ze)):(Ke.currentProgram=Ze,Ke.uniformsList=null,Ke.outputColorSpace=ie,Ke.toneMapping=oe),Ze}function Wn(b){if(b.uniformsList===null){let q=b.currentProgram.getUniforms();b.uniformsList=Uo.seqWithValue(q.seq,b.uniforms)}return b.uniformsList}function sr(b,q){let ge=qe.get(b);ge.outputColorSpace=q.outputColorSpace,ge.batching=q.batching,ge.batchingColor=q.batchingColor,ge.instancing=q.instancing,ge.instancingColor=q.instancingColor,ge.instancingMorph=q.instancingMorph,ge.skinning=q.skinning,ge.morphTargets=q.morphTargets,ge.morphNormals=q.morphNormals,ge.morphColors=q.morphColors,ge.morphTargetsCount=q.morphTargetsCount,ge.numClippingPlanes=q.numClippingPlanes,ge.numIntersection=q.numClipIntersection,ge.vertexAlphas=q.vertexAlphas,ge.vertexTangents=q.vertexTangents,ge.toneMapping=q.toneMapping}function gp(b,q,ge,ie,oe){q.isScene!==!0&&(q=Ge),Z.resetTextureUnits();let Ke=q.fog,it=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?q.environment:null,Ze=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ct.workingColorSpace,je=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,ft=P.get(ie.envMap||it,je),pt=ie.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,Nt=!!ge.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),st=!!ge.morphAttributes.position,wt=!!ge.morphAttributes.normal,on=!!ge.morphAttributes.color,Kt=ts;ie.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Kt=C.toneMapping);let qt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,vn=qt!==void 0?qt.length:0,nt=qe.get(ie),Qt=v.state.lights;if(Y===!0&&(me===!0||b!==pe)){let Yt=b===pe&&ie.id===j;ee.setState(ie,b,Yt)}let zt=!1,Yi=!1;ie.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==Qt.state.version||oe.isBatchedMesh&&nt.batching===!1||!oe.isBatchedMesh&&nt.batching===!0||oe.isBatchedMesh&&nt.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&nt.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&nt.instancing===!1||!oe.isInstancedMesh&&nt.instancing===!0||oe.isSkinnedMesh&&nt.skinning===!1||!oe.isSkinnedMesh&&nt.skinning===!0||oe.isInstancedMesh&&nt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&nt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&nt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&nt.instancingMorph===!1&&oe.morphTexture!==null||nt.envMap!==ft||ie.fog===!0&&nt.fog!==Ke||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==ee.numPlanes||nt.numIntersection!==ee.numIntersection)||nt.vertexAlphas!==pt||nt.vertexTangents!==Nt||nt.morphTargets!==st||nt.morphNormals!==wt||nt.morphColors!==on||nt.morphTargetsCount!==vn||nt.numLightProbeGrids!==Zn(v.state.lightProbeGridArray)?zt=!0:(nt.outputColorSpace!==Ze||nt.toneMapping!==Kt)&&(Yi=!0):(zt=!0,nt.__version=ie.version);let Tn=nt.currentProgram;(zt===!0||Yi===!0)&&(Tn=Yi===!0?Fi(ie,q,oe,Ze,Kt):wi(ie,q,oe),N&&ie.isNodeMaterial&&N.onUpdateProgram(ie,Tn,nt));let Ps=!1,xi=!1,Kn=!1,It=Tn.getUniforms(),Sn=nt.uniforms;if(ae.useProgram(Tn.program)&&(Ps=!0,xi=!0,Kn=!0),ie.id!==j&&(j=ie.id,xi=!0),Ps||pe!==b){ae.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(k,"projectionMatrix",b.projectionMatrix),It.setValue(k,"viewMatrix",b.matrixWorldInverse);let en=It.map.cameraPosition;en!==void 0&&en.setValue(k,ce.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&It.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&It.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),pe!==b&&(pe=b,xi=!0,Kn=!0)}if(nt.needsLights&&(Qt.state.sunShadowMap.length>0&&It.setValue(k,"sunShadowMap",Qt.state.sunShadowMap,Z),Qt.state.directionalShadowMap.length>0&&It.setValue(k,"directionalShadowMap",Qt.state.directionalShadowMap,Z),Qt.state.spotShadowMap.length>0&&It.setValue(k,"spotShadowMap",Qt.state.spotShadowMap,Z),Qt.state.pointShadowMap.length>0&&It.setValue(k,"pointShadowMap",Qt.state.pointShadowMap,Z)),oe.isSkinnedMesh){It.setOptional(k,oe,"bindMatrix"),It.setOptional(k,oe,"bindMatrixInverse");let Yt=oe.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),It.setValue(k,"boneTexture",Yt.boneTexture,Z))}oe.isBatchedMesh&&(It.setOptional(k,oe,"batchingTexture"),It.setValue(k,"batchingTexture",oe._matricesTexture,Z),It.setOptional(k,oe,"batchingIdTexture"),It.setValue(k,"batchingIdTexture",oe._indirectTexture,Z),It.setOptional(k,oe,"batchingColorTexture"),oe._colorsTexture!==null&&It.setValue(k,"batchingColorTexture",oe._colorsTexture,Z));let On=ge.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&I.update(oe,ge,Tn),(xi||nt.receiveShadow!==oe.receiveShadow)&&(nt.receiveShadow=oe.receiveShadow,It.setValue(k,"receiveShadow",oe.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&q.environment!==null&&(Sn.envMapIntensity.value=q.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=kS()),xi){if(It.setValue(k,"toneMappingExposure",C.toneMappingExposure),nt.needsLights&&vu(Sn,Kn),Ke&&ie.fog===!0&&he.refreshFogUniforms(Sn,Ke),he.refreshMaterialUniforms(Sn,ie,Ae,Ie,v.state.transmissionRenderTarget[b.id]),nt.needsLights&&nt.numLightProbeGrids>0){let Yt=M,en=0;for(let Hn of v.state.lightProbeGridArray)Hn.texture!==null&&(Yt.textures[en]=Hn.texture,Yt.min[en]=Hn.boundingBox.min,Yt.max[en]=Hn.boundingBox.max,Yt.resolution[en]=Hn.resolution,Yt.intensity[en]=Hn.intensity,en++);for(let Hn in Yt)Yt[Hn].length=en;Sn.probesSH.value=Yt.textures,Sn.probesMin.value=Yt.min,Sn.probesMax.value=Yt.max,Sn.probesResolution.value=Yt.resolution,Sn.probesIntensity.value=Yt.intensity}Uo.upload(k,Wn(nt),Sn,Z)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Uo.upload(k,Wn(nt),Sn,Z),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&It.setValue(k,"center",oe.center),It.setValue(k,"modelViewMatrix",oe.modelViewMatrix),It.setValue(k,"normalMatrix",oe.normalMatrix),It.setValue(k,"modelMatrix",oe.matrixWorld),ie.uniformsGroups!==void 0){let Yt=ie.uniformsGroups;for(let en=0,Hn=Yt.length;en<Hn;en++){let rr=Yt[en];Xe.update(rr,Tn),Xe.bind(rr,Tn)}}return Tn}function vu(b,q){b.ambientLightColor.needsUpdate=q,b.sunLights.needsUpdate=q,b.sunLightShadows.needsUpdate=q,b.directionalLights.needsUpdate=q,b.directionalLightShadows.needsUpdate=q,b.pointLights.needsUpdate=q,b.pointLightShadows.needsUpdate=q,b.spotLights.needsUpdate=q,b.spotLightShadows.needsUpdate=q,b.rectAreaLights.needsUpdate=q,b.hemisphereLights.needsUpdate=q}function Tu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(b,q,ge){let ie=qe.get(b);ie.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),qe.get(b.texture).__webglTexture=q,qe.get(b.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ge,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,q){let ge=qe.get(b);ge.__webglFramebuffer=q,ge.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(b,q=0,ge=0){ne=b,G=q,z=ge;let ie=null,oe=!1,Ke=!1;if(b){let Ze=qe.get(b);if(Ze.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(k.FRAMEBUFFER,Ze.__webglFramebuffer),de.copy(b.viewport),Ee.copy(b.scissor),ke=b.scissorTest,ae.viewport(de),ae.scissor(Ee),ae.setScissorTest(ke),j=-1;return}else if(Ze.__webglFramebuffer===void 0)Z.setupRenderTarget(b);else if(Ze.__hasExternalTextures)Z.rebindTextures(b,qe.get(b.texture).__webglTexture,qe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let pt=b.depthTexture;if(Ze.__boundDepthTexture!==pt){if(pt!==null&&qe.has(pt)&&(b.width!==pt.image.width||b.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(b)}}let je=b.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ke=!0);let ft=qe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ft[q])?ie=ft[q][ge]:ie=ft[q],oe=!0):b.samples>0&&Z.useMultisampledRTT(b)===!1?ie=qe.get(b).__webglMultisampledFramebuffer:Array.isArray(ft)?ie=ft[ge]:ie=ft,de.copy(b.viewport),Ee.copy(b.scissor),ke=b.scissorTest}else de.copy(ye).multiplyScalar(Ae).round(),Ee.copy(X).multiplyScalar(Ae).round(),ke=Oe;if(ge!==0&&(ie=F),ae.bindFramebuffer(k.FRAMEBUFFER,ie)&&ae.drawBuffers(b,ie),ae.viewport(de),ae.scissor(Ee),ae.setScissorTest(ke),oe){let Ze=qe.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ze.__webglTexture,ge)}else if(Ke){let Ze=q;for(let je=0;je<b.textures.length;je++){let ft=qe.get(b.textures[je]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+je,ft.__webglTexture,ge,Ze)}}else if(b!==null&&ge!==0){let Ze=qe.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ze.__webglTexture,ge)}j=-1};function jo(b){let q=qe.get(b);return(q.__readFormat!==b.format||q.__readType!==b.type)&&(q.__readFormat=b.format,q.__readType=b.type,q.__formatReadable=ct.textureFormatReadable(b.format),q.__typeReadable=ct.textureTypeReadable(b.type)),q}this.readRenderTargetPixels=function(b,q,ge,ie,oe,Ke,it,Ze=0){if(!(b&&b.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&it!==void 0&&(je=je[it]),Array.isArray(je)&&(je=je[0]),je){let ft=ae.getBoundFramebuffer(k.READ_FRAMEBUFFER);ae.bindFramebuffer(k.READ_FRAMEBUFFER,je);try{let pt=b.textures[Ze],Nt=pt.format,st=pt.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ze);let wt=jo(pt);if(wt.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=b.width-ie&&ge>=0&&ge<=b.height-oe&&k.readPixels(q,ge,ie,oe,ve.convert(Nt),ve.convert(st),Ke)}finally{ae.bindFramebuffer(k.READ_FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(b,q,ge,ie,oe,Ke,it,Ze=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&it!==void 0&&(je=je[it]),Array.isArray(je)&&(je=je[0]),je)if(q>=0&&q<=b.width-ie&&ge>=0&&ge<=b.height-oe){let ft=ae.getBoundFramebuffer(k.READ_FRAMEBUFFER);ae.bindFramebuffer(k.READ_FRAMEBUFFER,je);let pt=b.textures[Ze],Nt=pt.format,st=pt.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ze);let wt=jo(pt);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,on),k.bufferData(k.PIXEL_PACK_BUFFER,Ke.byteLength,k.STREAM_READ),k.readPixels(q,ge,ie,oe,ve.convert(Nt),ve.convert(st),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(k.READ_FRAMEBUFFER,ft);let Kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await R0(k,Kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,on),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ke),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(on),k.deleteSync(Kt),Ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,q=null,ge=0){let ie=Math.pow(2,-ge),oe=Math.floor(b.image.width*ie),Ke=Math.floor(b.image.height*ie),it=q!==null?q.x:0,Ze=q!==null?q.y:0;Z.setTexture2D(b,0),ae.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ge,0,0,it,Ze,oe,Ke),ae.unbindTexture()},this.copyTextureToTexture=function(b,q,ge=null,ie=null,oe=0,Ke=0){let it,Ze,je,ft,pt,Nt,st,wt,on,Kt=b.isCompressedTexture?b.mipmaps[Ke]:b.image;if(ge!==null)it=ge.max.x-ge.min.x,Ze=ge.max.y-ge.min.y,je=ge.isBox3?ge.max.z-ge.min.z:1,ft=ge.min.x,pt=ge.min.y,Nt=ge.isBox3?ge.min.z:0;else{let It=Math.pow(2,-oe);it=Math.floor(b.width*It),Ze=Math.floor(b.height*It),b.isDataArrayTexture?je=Kt.depth:b.isData3DTexture?je=Math.floor(Kt.depth*It):je=1,ft=0,pt=0,Nt=0}ie!==null?(st=ie.x,wt=ie.y,on=ie.z):(st=0,wt=0,on=0);let qt=ve.convert(q.format),vn=ve.convert(q.type),nt;q.isData3DTexture?(Z.setTexture3D(q,0),nt=k.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Z.setTexture2DArray(q,0),nt=k.TEXTURE_2D_ARRAY):(Z.setTexture2D(q,0),nt=k.TEXTURE_2D),ae.activeTexture(k.TEXTURE0),ae.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,q.flipY),ae.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ae.pixelStorei(k.UNPACK_ALIGNMENT,q.unpackAlignment);let Qt=ae.getParameter(k.UNPACK_ROW_LENGTH),zt=ae.getParameter(k.UNPACK_IMAGE_HEIGHT),Yi=ae.getParameter(k.UNPACK_SKIP_PIXELS),Tn=ae.getParameter(k.UNPACK_SKIP_ROWS),Ps=ae.getParameter(k.UNPACK_SKIP_IMAGES);ae.pixelStorei(k.UNPACK_ROW_LENGTH,Kt.width),ae.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Kt.height),ae.pixelStorei(k.UNPACK_SKIP_PIXELS,ft),ae.pixelStorei(k.UNPACK_SKIP_ROWS,pt),ae.pixelStorei(k.UNPACK_SKIP_IMAGES,Nt);let xi=b.isDataArrayTexture||b.isData3DTexture,Kn=q.isDataArrayTexture||q.isData3DTexture;if(b.isDepthTexture){let It=qe.get(b),Sn=qe.get(q),On=qe.get(It.__renderTarget),Yt=qe.get(Sn.__renderTarget);ae.bindFramebuffer(k.READ_FRAMEBUFFER,On.__webglFramebuffer),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let en=0;en<je;en++)xi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(b).__webglTexture,oe,Nt+en),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(q).__webglTexture,Ke,on+en)),k.blitFramebuffer(ft,pt,ft+it,pt+Ze,st,wt,st+it,wt+Ze,k.DEPTH_BUFFER_BIT,k.NEAREST);ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(oe!==0||b.isRenderTargetTexture||qe.has(b)){let It=qe.get(b),Sn=qe.get(q);ae.bindFramebuffer(k.READ_FRAMEBUFFER,R),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let On=0;On<je;On++)xi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,oe,Nt+On):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,It.__webglTexture,oe),Kn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Sn.__webglTexture,Ke,on+On):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Sn.__webglTexture,Ke),oe!==0?k.blitFramebuffer(ft,pt,ft+it,pt+Ze,st,wt,st+it,wt+Ze,k.COLOR_BUFFER_BIT,k.NEAREST):Kn?k.copyTexSubImage3D(nt,Ke,st,wt,on+On,ft,pt,it,Ze):k.copyTexSubImage2D(nt,Ke,st,wt,ft,pt,it,Ze);ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Kn?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(nt,Ke,st,wt,on,it,Ze,je,qt,vn,Kt.data):q.isCompressedArrayTexture?k.compressedTexSubImage3D(nt,Ke,st,wt,on,Kt.width,Kt.height,je,qt,Kt.data):k.texSubImage3D(nt,Ke,st,wt,on,it,Ze,je,qt,vn,Kt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ke,st,wt,it,Ze,qt,vn,Kt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ke,st,wt,Kt.width,Kt.height,qt,Kt.data):k.texSubImage2D(k.TEXTURE_2D,Ke,st,wt,it,Ze,qt,vn,Kt);ae.pixelStorei(k.UNPACK_ROW_LENGTH,Qt),ae.pixelStorei(k.UNPACK_IMAGE_HEIGHT,zt),ae.pixelStorei(k.UNPACK_SKIP_PIXELS,Yi),ae.pixelStorei(k.UNPACK_SKIP_ROWS,Tn),ae.pixelStorei(k.UNPACK_SKIP_IMAGES,Ps),Ke===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&k.generateMipmap(nt),ae.unbindTexture()},this.initRenderTarget=function(b){qe.get(b).__webglFramebuffer===void 0&&Z.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Z.setTextureCube(b,0):b.isData3DTexture?Z.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Z.setTexture2DArray(b,0):Z.setTexture2D(b,0),ae.unbindTexture()},this.resetState=function(){G=0,z=0,ne=null,ae.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}});function GS(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function VS(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function WS(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_g),this.state=Xt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function XS(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Xt.DOLLY;break;case Zs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Xt.ROTATE}break;case Zs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Xt.PAN}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Rf)}function qS(s){switch(this.state){case Xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function YS(s){this.enabled===!1||this.enableZoom===!1||this.state!==Xt.NONE||(s.preventDefault(),this.dispatchEvent(Rf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(_g))}function ZS(s){this.enabled!==!1&&this._handleKeyDown(s)}function KS(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case zi.ROTATE:if(this.enableRotate===!1){this.state=Xt.NONE;break}this._handleTouchStartRotate(s),this.state=Xt.TOUCH_ROTATE;break;case zi.PAN:if(this.enablePan===!1){this.state=Xt.NONE;break}this._handleTouchStartPan(s),this.state=Xt.TOUCH_PAN;break;default:this.state=Xt.NONE}break;case 2:switch(this.touches.TWO){case zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Xt.TOUCH_DOLLY_PAN;break;case zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Xt.TOUCH_DOLLY_ROTATE;break;default:this.state=Xt.NONE}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Rf)}function JS(s){switch(this._trackPointer(s),this.state){case Xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Xt.NONE}}function $S(s){this.enabled!==!1&&s.preventDefault()}function jS(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function QS(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var mg,Rf,_g,tu,gg,zS,Un,pi,Xt,bf,nu,xg=Zt(()=>{xn();mg={type:"change"},Rf={type:"start"},_g={type:"end"},tu=new ji,gg=new ri,zS=Math.cos(70*$e.DEG2RAD),Un=new A,pi=2*Math.PI,Xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bf=1e-6,nu=class extends tl{constructor(e,t=null){super(e,t),this.state=Xt.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zs.ROTATE,MIDDLE:Zs.DOLLY,RIGHT:Zs.PAN},this.touches={ONE:zi.ROTATE,TWO:zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new bt,this._lastTargetPosition=new A,this._quat=new bt().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Io,this._sphericalDelta=new Io,this._scale=1,this._panOffset=new A,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new A,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VS.bind(this),this._onPointerDown=GS.bind(this),this._onPointerUp=WS.bind(this),this._onContextMenu=$S.bind(this),this._onMouseWheel=YS.bind(this),this._onKeyDown=ZS.bind(this),this._onTouchStart=KS.bind(this),this._onTouchMove=JS.bind(this),this._onMouseDown=XS.bind(this),this._onMouseMove=qS.bind(this),this._interceptControlDown=jS.bind(this),this._interceptControlUp=QS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Xt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(mg),this.update(),this.state=Xt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Un.copy(t).sub(this.target),Un.applyQuaternion(this._quat),this._spherical.setFromVector3(Un),this.autoRotate&&this.state===Xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=pi:n>Math.PI&&(n-=pi),i<-Math.PI?i+=pi:i>Math.PI&&(i-=pi),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Un.setFromSpherical(this._spherical),Un.applyQuaternion(this._quatInverse),t.copy(this.target).add(Un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Un.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(tu.origin.copy(this.object.position),tu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tu.direction))<zS?this.object.lookAt(this.target):(gg.setFromNormalAndCoplanarPoint(this.object.up,this.target),tu.intersectPlane(gg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bf||this._lastTargetPosition.distanceToSquared(this.target)>bf?(this.dispatchEvent(mg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?pi/60*this.autoRotateSpeed*e:pi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Un.setFromMatrixColumn(t,0),Un.multiplyScalar(-e),this._panOffset.add(Un)}_panUp(e,t){this.screenSpacePanning===!0?Un.setFromMatrixColumn(t,1):(Un.setFromMatrixColumn(t,0),Un.crossVectors(this.object.up,Un)),Un.multiplyScalar(e),this._panOffset.add(Un)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Un.copy(i).sub(this.target);let r=Un.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/t.clientHeight),this._rotateUp(pi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/t.clientHeight),this._rotateUp(pi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var iu,yg=Zt(()=>{xn();iu=class extends Ka{constructor(e){super(e),this.type=pn}parse(e){let o=function(y,D){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(D||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(D||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(D||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(D||""))}},u=function(y,D,C){D=D||1024;let N=y.pos,F=-1,R=0,U="",G=String.fromCharCode.apply(null,new Uint16Array(y.subarray(N,N+128)));for(;0>(F=G.indexOf(`
`))&&R<D&&N<y.byteLength;)U+=G,R+=G.length,N+=128,G=String.fromCharCode.apply(null,new Uint16Array(y.subarray(N,N+128)));return-1<F?(C!==!1&&(y.pos+=R+F+1),U+G.slice(0,F)):!1},d=function(y){let D=/^#\?(\S+)/,C=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,B=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,R={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,G;for((y.pos>=y.byteLength||!(U=u(y)))&&o(1,"no header found"),(G=U.match(D))||o(3,"bad initial token"),R.valid|=1,R.programtype=G[1],R.string+=U+`
`;U=u(y),U!==!1;){if(R.string+=U+`
`,U.charAt(0)==="#"){R.comments+=U+`
`;continue}if((G=U.match(C))&&(R.gamma=parseFloat(G[1])),(G=U.match(B))&&(R.exposure=parseFloat(G[1])),(G=U.match(N))&&(R.valid|=2,R.format=G[1]),(G=U.match(F))&&(R.valid|=4,R.height=parseInt(G[1],10),R.width=parseInt(G[2],10)),R.valid&2&&R.valid&4)break}return R.valid&2||o(3,"missing format specifier"),R.valid&4||o(3,"missing image size specifier"),R},f=function(y,D,C){let B=D;if(B<8||B>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);B!==(y[2]<<8|y[3])&&o(3,"wrong scanline width");let N=new Uint8Array(4*D*C);N.length||o(4,"unable to allocate buffer space");let F=0,R=0,U=4*B,G=new Uint8Array(4),z=new Uint8Array(U),ne=C;for(;ne>0&&R<y.byteLength;){R+4>y.byteLength&&o(1),G[0]=y[R++],G[1]=y[R++],G[2]=y[R++],G[3]=y[R++],(G[0]!=2||G[1]!=2||(G[2]<<8|G[3])!=B)&&o(3,"bad rgbe scanline format");let j=0,pe;for(;j<U&&R<y.byteLength;){pe=y[R++];let Ee=pe>128;if(Ee&&(pe-=128),(pe===0||j+pe>U)&&o(3,"bad scanline data"),Ee){let ke=y[R++];for(let se=0;se<pe;se++)z[j++]=ke}else z.set(y.subarray(R,R+pe),j),j+=pe,R+=pe}let de=B;for(let Ee=0;Ee<de;Ee++){let ke=0;N[F]=z[Ee+ke],ke+=B,N[F+1]=z[Ee+ke],ke+=B,N[F+2]=z[Ee+ke],ke+=B,N[F+3]=z[Ee+ke],F+=4}ne--}return N},m=function(y,D,C,B){let N=y[D+3],F=Math.pow(2,N-128)/255;C[B+0]=y[D+0]*F,C[B+1]=y[D+1]*F,C[B+2]=y[D+2]*F,C[B+3]=1},x=function(y,D,C,B){let N=y[D+3],F=Math.pow(2,N-128)/255;C[B+0]=Ys.toHalfFloat(Math.min(y[D+0]*F,65504)),C[B+1]=Ys.toHalfFloat(Math.min(y[D+1]*F,65504)),C[B+2]=Ys.toHalfFloat(Math.min(y[D+2]*F,65504)),C[B+3]=Ys.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let _=d(g),E=_.width,w=_.height,M=f(g.subarray(g.pos),E,w),S,v,p;switch(this.type){case Dn:p=M.length/4;let y=new Float32Array(p*4);for(let C=0;C<p;C++)m(M,C*4,y,C*4);S=y,v=Dn;break;case pn:p=M.length/4;let D=new Uint16Array(p*4);for(let C=0;C<p;C++)x(M,C*4,D,C*4);S=D,v=pn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:E,height:w,data:S,header:_.string,gamma:_.gamma,exposure:_.exposure,type:v,colorSpace:Xn,minFilter:un,magFilter:un,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}});function ko(s){return new qa({color:0,emissive:16777215,emissiveIntensity:s})}var su,Mg=Zt(()=>{xn();su=class extends yr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Mt;e.deleteAttribute("uv");let t=new at({side:En}),n=new at,i=new Gn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new J(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ci(e,n,6),a=new an;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new J(e,ko(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new J(e,ko(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new J(e,ko(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new J(e,ko(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new J(e,ko(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new J(e,ko(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});var zo,Af=Zt(()=>{zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Ti,e1,Cf,t1,js,Go=Zt(()=>{xn();Ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},e1=new Ts(-1,1,1,-1,0,1),Cf=class extends Ft{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}},t1=new Cf,js=class{constructor(e){this._mesh=new J(t1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,e1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var ru,Eg=Zt(()=>{xn();Go();ru=class extends Ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rs.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new js(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var vl,ou,vg=Zt(()=>{Go();vl=class extends Ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},ou=class extends Ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var au,Tg=Zt(()=>{xn();Af();Eg();vg();au=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ru(zo),this.copyPass.material.blending=ws,this.timer=new Pr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}vl!==void 0&&(o instanceof vl?n=!0:o instanceof ou&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var lu,Sg=Zt(()=>{xn();Go();lu=class extends Ti{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}});var wg,bg=Zt(()=>{xn();wg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Vo,Rg=Zt(()=>{xn();Go();Af();bg();Vo=class s extends Ti{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,o,{type:pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Mn(r,o,{type:pn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Mn(r,o,{type:pn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=wg;this.highPassUniforms=Rs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new re(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Rs.clone(zo.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader,premultipliedAlpha:!0,blending:rn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new kt,this._fsQuad=new js(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new re(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new dn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Vo.BlurDirectionX=new re(1,0);Vo.BlurDirectionY=new re(0,1)});var Tl,Ag=Zt(()=>{Tl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var cu,Cg=Zt(()=>{xn();Go();Ag();cu=class extends Ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=Rs.clone(Tl.uniforms),this.material=new Ro({name:Tl.name,uniforms:this.uniforms,vertexShader:Tl.vertexShader,fragmentShader:Tl.fragmentShader}),this._fsQuad=new js(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===il?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===al?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var mi,Pg,Pf=Zt(()=>{mi={orangery:{id:"orangery",swatch:"#E5B973",skyZenith:"#05070E",skyMid:"#0D1220",skyHorizon:"#1D1824",fogColor:"#111420",fogDensity:.0165,groundColor:"#0E1915",groundAlt:"#172821",moonCore:"#FAF4E8",moonTint:"#DFD6C7",moonLightColor:"#DCE3F0",moonLightIntensity:.88,hemiSky:"#687898",hemiGround:"#2B201C",hemiIntensity:.42,candleColor:"#FFB95C",candleIntensity:5.2,pavilionFrame:"#2A2528",pavilionTrim:"#8A7352",pavilionGlass:"#9FB0C4",floorTint:"#6E4C3D",tableTint:"#6A4738",runnerColor:"#EFE6D8",curtainColor:"#DDD0C0",pathStone:"#786F66",mistColor:"#D8CFC2",pondDeep:"#0B131E",pondReflect:"#F4E8D4",cakeTier1:"#EFE8DC",cakeTier2:"#F8F3EA",cakeAccent:"#D48A9B",cakeFoil:"#E5B973",envelopeColor:"#4A2033",waxSeal:"#E5B973",giftColor:"#E8DAC6",giftRibbon:"#D48A9B",lanternColor:"#FFD28E",fireflyColor:"#FFD88A",stemColor:"#2E5247",tulips:["#F4EFE6","#D48A9B","#E5B973","#E8CEC4","#C6A8BE"],balloons:["#F2EBE1","#E5B973","#D48A9B","#D8C8D4","#E8C5A0","#C47D8F"],butterflyTint:"#F2D8B8"},courtyard:{id:"courtyard",swatch:"#D46674",skyZenith:"#0B0610",skyMid:"#1C0E1E",skyHorizon:"#3B1E2A",fogColor:"#1A0E1B",fogDensity:.0165,groundColor:"#141712",groundAlt:"#21261C",moonCore:"#FCE8CE",moonTint:"#E5BE96",moonLightColor:"#F0D5BC",moonLightIntensity:.86,hemiSky:"#8E6278",hemiGround:"#331E1E",hemiIntensity:.44,candleColor:"#FFA442",candleIntensity:5.6,pavilionFrame:"#8E7868",pavilionTrim:"#C99658",pavilionGlass:"#CFA998",floorTint:"#7C6254",tableTint:"#725648",runnerColor:"#F0DDD0",curtainColor:"#9E4B5A",pathStone:"#9E8978",mistColor:"#E2B4A6",pondDeep:"#1A0F1D",pondReflect:"#FADBB8",cakeTier1:"#F4E3D6",cakeTier2:"#FBF1E8",cakeAccent:"#B84A62",cakeFoil:"#F0A854",envelopeColor:"#6E2136",waxSeal:"#D49A5E",giftColor:"#541B2D",giftRibbon:"#F0A854",lanternColor:"#FFB662",fireflyColor:"#FFBA64",stemColor:"#3C4F3E",tulips:["#F6DFD2","#E39582","#B84A62","#F0A854","#9B4F6C"],balloons:["#F0A854","#B84A62","#F2C6B4","#D97B7A","#E8C594","#8A344D"],butterflyTint:"#F8CAA0"},botanical:{id:"botanical",swatch:"#5FA686",skyZenith:"#050E0B",skyMid:"#0C1E18",skyHorizon:"#1B3025",fogColor:"#0D1C17",fogDensity:.0165,groundColor:"#0B1912",groundAlt:"#152B1E",moonCore:"#FCEEC8",moonTint:"#DFC58E",moonLightColor:"#DCE8D2",moonLightIntensity:.86,hemiSky:"#668C7D",hemiGround:"#2D2016",hemiIntensity:.44,candleColor:"#F5BA54",candleIntensity:5.3,pavilionFrame:"#5C3C28",pavilionTrim:"#C9A462",pavilionGlass:"#9CC0B0",floorTint:"#5E3F2C",tableTint:"#5C3A28",runnerColor:"#F2EADE",curtainColor:"#C8D0C2",pathStone:"#706E60",mistColor:"#B8D4C2",pondDeep:"#091814",pondReflect:"#F8E3AE",cakeTier1:"#F4ECDD",cakeTier2:"#FCF8F0",cakeAccent:"#DE8A78",cakeFoil:"#E8B464",envelopeColor:"#193B2F",waxSeal:"#E8B464",giftColor:"#EFE6D6",giftRibbon:"#2E5E4B",lanternColor:"#FFD27A",fireflyColor:"#FFE07A",stemColor:"#254E3A",tulips:["#F7F1E5","#DE8A78","#E8B464","#E8A49E","#7AB098"],balloons:["#E8B464","#DE8A78","#F7F1E5","#7AB098","#F0C9A0","#C97A68"],butterflyTint:"#F5E2B4"}},Pg=["orangery","courtyard","botanical"]});function gi(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function Wo(s){let e=s>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}async function Ig(s=4){let e=new Rr,t=Math.min(Math.max(1,s),8),n=(l,c,h=1,u=1)=>new Promise((d,f)=>{e.load(l,m=>{m.wrapS=cn,m.wrapT=cn,m.repeat.set(h,u),m.anisotropy=t,m.colorSpace=c?Pt:Wi,m.needsUpdate=!0,d(m)},void 0,m=>f(m))}),i=async(l,c,h)=>{let[u,d,f]=await Promise.all([n(`world-assets/${l}_diff.webp`,!0,c,h),n(`world-assets/${l}_nor.webp`,!1,c,h),n(`world-assets/${l}_rough.webp`,!1,c,h)]);return{map:u,normalMap:d,roughnessMap:f}},[r,o,a]=await Promise.all([i("walnut",2,2),i("stone",4,4),i("velvet",2,2)]);return{walnut:r,stone:o,velvet:a}}function Br(s,e,t){let n=i=>{let r=i.clone();return r.repeat.set(e,t),r.wrapS=cn,r.wrapT=cn,r.needsUpdate=!0,r};return{map:n(s.map),normalMap:n(s.normalMap),roughnessMap:n(s.roughnessMap)}}function Lg(){let t=gi(512,256),n=t.getContext("2d"),i=gi(512,256),r=i.getContext("2d"),o=Wo(1101);n.fillStyle="#E8E2D8",n.fillRect(0,0,512,256),r.fillStyle="#808080",r.fillRect(0,0,512,256);for(let c=0;c<28;c++){let h=o()*512,u=30+o()*196,d=20+o()*58,f=14+o()*34,m=n.createRadialGradient(h,u,2,h,u,d),x=Math.floor(145+o()*42);m.addColorStop(0,`rgba(${x}, ${x-4}, ${x-10}, 0.34)`),m.addColorStop(1,"rgba(200,194,185,0)"),n.save(),n.translate(h,u),n.scale(1,f/d),n.fillStyle=m,n.beginPath(),n.arc(0,0,d,0,Math.PI*2),n.fill(),n.restore()}for(let c=0;c<190;c++){let h=o()*512,u=14+o()*228,d=1.5+Math.pow(o(),2.2)*14;n.fillStyle=`rgba(120,115,108,${(.08+o()*.14).toFixed(3)})`,n.beginPath(),n.arc(h,u,d,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255,250,240,0.3)",n.lineWidth=Math.max(.6,d*.12),n.beginPath(),n.arc(h,u,d*.9,0,Math.PI*2),n.stroke(),r.fillStyle="rgba(70,70,70,0.28)",r.beginPath(),r.arc(h,u,d,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(220,220,220,0.32)",r.lineWidth=Math.max(.8,d*.18),r.beginPath(),r.arc(h,u,d*.94,0,Math.PI*2),r.stroke()}let a=new $t(t);a.colorSpace=Pt,a.wrapS=cn;let l=new $t(i);return l.wrapS=cn,{map:a,bumpMap:l}}function Dg(){let e=gi(256,256),t=e.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,256,256);let n=Wo(3003);for(let r=0;r<256;r+=6){t.strokeStyle=`rgba(210,210,210,${(.18+n()*.24).toFixed(3)})`,t.lineWidth=3+n()*2.5,t.beginPath();let o=n()*Math.PI*2;for(let a=0;a<=256;a+=8){let l=r+Math.sin(a*.049+o)*3.2;a===0?t.moveTo(a,l):t.lineTo(a,l)}t.stroke(),t.strokeStyle="rgba(65,65,65,0.22)",t.lineWidth=1.6,t.beginPath();for(let a=0;a<=256;a+=8){let l=r+2.4+Math.sin(a*.049+o)*3.2;a===0?t.moveTo(a,l):t.lineTo(a,l)}t.stroke()}let i=new $t(e);return i.wrapS=cn,i.wrapT=cn,i.repeat.set(3,1),i}function Ng(){let e=gi(512,512),t=e.getContext("2d"),n=gi(512,512),i=n.getContext("2d"),r=Wo(4404);t.fillStyle="#c8cec4",t.fillRect(0,0,512,512),i.fillStyle="#787878",i.fillRect(0,0,512,512);for(let l=0;l<160;l++){let c=r()*512,h=r()*512,u=18+r()*52,d=r()<.52,f=d?`rgba(92,102,88,${(.14+r()*.14).toFixed(3)})`:`rgba(218,224,208,${(.12+r()*.12).toFixed(3)})`,m=d?"rgba(55,55,55,0.18)":"rgba(195,195,195,0.16)";for(let x of[-512,0,512])for(let g of[-512,0,512]){if(c+x+u<0||c+x-u>512||h+g+u<0||h+g-u>512)continue;let _=t.createRadialGradient(c+x,h+g,2,c+x,h+g,u);_.addColorStop(0,f),_.addColorStop(1,"rgba(180,190,175,0)"),t.fillStyle=_,t.beginPath(),t.arc(c+x,h+g,u,0,Math.PI*2),t.fill();let E=i.createRadialGradient(c+x,h+g,2,c+x,h+g,u);E.addColorStop(0,m),E.addColorStop(1,"rgba(120,120,120,0)"),i.fillStyle=E,i.beginPath(),i.arc(c+x,h+g,u,0,Math.PI*2),i.fill()}}for(let l=0;l<2600;l++){let c=r()*512,h=r()*512,u=r()*Math.PI*2,d=5+r()*14,f=Math.cos(u)*d,m=Math.sin(u)*d,x=Math.floor(135+r()*105);t.strokeStyle=`rgba(${x-6},${x},${x-12},${(.24+r()*.25).toFixed(3)})`,t.lineWidth=.9+r()*1.1,i.strokeStyle=`rgba(${x},${x},${x},0.35)`,i.lineWidth=1;for(let g of[-512,0,512])for(let _ of[-512,0,512]){let E=c+g,w=h+_;E<-18||E>530||w<-18||w>530||(t.beginPath(),t.moveTo(E,w),t.lineTo(E+f,w+m),t.stroke(),i.beginPath(),i.moveTo(E,w),i.lineTo(E+f,w+m),i.stroke())}}let o=new $t(e);o.colorSpace=Pt,o.wrapS=cn,o.wrapT=cn,o.repeat.set(16,16);let a=new $t(n);return a.wrapS=cn,a.wrapT=cn,a.repeat.set(16,16),{map:o,bumpMap:a}}function Fg(){let e=gi(256,256),t=e.getContext("2d");t.clearRect(0,0,256,256),[()=>{t.beginPath(),t.moveTo(6,126),t.bezierCurveTo(22,28,148,2,232,42),t.bezierCurveTo(256,58,246,92,218,108),t.bezierCurveTo(192,124,152,134,106,132),t.lineTo(14,130),t.closePath()},()=>{t.beginPath(),t.moveTo(10,132),t.bezierCurveTo(92,130,174,144,178,182),t.bezierCurveTo(182,206,154,218,142,224),t.bezierCurveTo(132,244,104,250,92,234),t.bezierCurveTo(68,244,38,210,10,132),t.closePath()}].forEach((o,a)=>{t.save(),o();let l=t.createRadialGradient(34,a===0?114:148,8,122,a===0?86:186,198);l.addColorStop(0,"rgba(255, 252, 246, 0.96)"),l.addColorStop(.45,"rgba(250, 228, 222, 0.86)"),l.addColorStop(.78,"rgba(232, 192, 186, 0.80)"),l.addColorStop(1,"rgba(130, 88, 92, 0.86)"),t.fillStyle=l,t.fill(),t.clip(),o(),t.strokeStyle="rgba(116, 74, 80, 0.82)",t.lineWidth=10,t.stroke(),o(),t.strokeStyle="rgba(255, 244, 224, 0.56)",t.lineWidth=2.4,t.setLineDash([4,7]),t.stroke(),t.setLineDash([]),t.strokeStyle="rgba(244, 208, 148, 0.68)",t.lineWidth=1.5,(a===0?[[10,126,98,42,218,44],[12,126,118,66,232,74],[12,128,114,92,208,102],[12,128,88,112,152,124]]:[[12,134,96,154,168,178],[12,136,78,178,142,214],[12,136,52,192,96,228]]).forEach(([h,u,d,f,m,x])=>{t.beginPath(),t.moveTo(h,u),t.quadraticCurveTo(d,f,m,x),t.stroke()}),t.restore()}),t.fillStyle="rgba(255, 250, 242, 0.88)",[[212,54,3.8],[224,74,3.2],[202,98,2.8],[156,178,3.2],[126,214,2.8],[94,228,2.4]].forEach(([o,a,l])=>{t.beginPath(),t.arc(o,a,l,0,Math.PI*2),t.fill()});let r=new $t(e);return r.colorSpace=Pt,r}function Ug(){let e=gi(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);let n=128/2,i=t.createRadialGradient(n,n,0,n,n,128*.24);i.addColorStop(0,"rgba(255, 255, 255, 1.0)"),i.addColorStop(.22,"rgba(255, 246, 220, 0.86)"),i.addColorStop(.55,"rgba(255, 228, 175, 0.16)"),i.addColorStop(1,"rgba(255, 220, 160, 0.0)"),t.fillStyle=i,t.beginPath(),t.arc(n,n,128*.24,0,Math.PI*2),t.fill();let r=(a,l,c,h)=>{let u=t.createLinearGradient(n,n,n+a*c,n+l*c);u.addColorStop(0,"rgba(255, 252, 240, 0.96)"),u.addColorStop(.35,"rgba(255, 236, 192, 0.42)"),u.addColorStop(1,"rgba(255, 228, 170, 0.0)"),t.fillStyle=u,t.beginPath(),t.moveTo(n-l*h,n+a*h),t.lineTo(n+a*c,n+l*c),t.lineTo(n+l*h,n-a*h),t.closePath(),t.fill()};r(1,0,56,2.4),r(-1,0,56,2.4),r(0,1,56,2.4),r(0,-1,56,2.4),r(.707,.707,26,1.2),r(-.707,.707,26,1.2),r(.707,-.707,26,1.2),r(-.707,-.707,26,1.2);let o=new $t(e);return o.colorSpace=Pt,o}function Bg(){let t=gi(256,128),n=t.getContext("2d"),i=Wo(6161);n.fillStyle="#FBF6EE",n.fillRect(0,0,256,128);for(let l=0;l<12;l++){let c=i()*256,h=i()*128,u=18+i()*34,d=n.createRadialGradient(c,h,2,c,h,u),f=i()<.65;d.addColorStop(0,f?"rgba(232, 118, 72, 0.78)":"rgba(248, 226, 168, 0.65)"),d.addColorStop(1,"rgba(255, 246, 232, 0)"),n.fillStyle=d,n.beginPath(),n.arc(c,h,u,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(196, 146, 108, 0.28)",n.lineWidth=1.2;let r=14,o=10;for(let l=-1;l<128/o+2;l++){let c=l%2*(r*.5);for(let h=-1;h<256/r+2;h++)n.beginPath(),n.arc(h*r+c,l*o,7.5,Math.PI*.12,Math.PI*.88),n.stroke()}let a=new $t(t);return a.colorSpace=Pt,a.wrapS=cn,a.wrapT=cn,a}function Og(){let e=gi(256,256),t=e.getContext("2d"),n=Wo(2727);t.fillStyle="#F7EFE4",t.fillRect(0,0,256,256);let i=(a,l)=>{t.fillStyle="#ECCD9B",t.fillRect(10,a,236,l);for(let c=0;c<420;c++){let h=12+n()*232,u=a+2+n()*(l-4);t.fillStyle=n()<.5?"rgba(202, 152, 92, 0.34)":"rgba(255, 240, 206, 0.36)",t.fillRect(h,u,2+n()*2.5,2+n()*2)}},r=(a,l,c)=>{t.fillStyle=c,t.fillRect(10,a,236,l)};i(22,62),r(84,16,"#FBF6EE"),r(100,12,"#C85E74"),i(112,64),r(176,14,"#FBF6EE"),r(190,10,"#D46E82"),i(200,44);let o=new $t(e);return o.colorSpace=Pt,o}function Hg(){let t=gi(512,192),n=t.getContext("2d"),i=n.createLinearGradient(0,0,512,192);i.addColorStop(0,"#EFE0BE"),i.addColorStop(.5,"#E7CFA1"),i.addColorStop(1,"#DFC292"),n.fillStyle=i,n.fillRect(0,0,512,192),n.strokeStyle="#8C6326",n.lineWidth=6,n.strokeRect(12,12,488,168),n.lineWidth=1.6,n.strokeRect(22,22,468,148),n.fillStyle="#8C6326",[[32,32],[480,32],[32,160],[480,160]].forEach(([o,a])=>{n.beginPath(),n.arc(o,a,4,0,Math.PI*2),n.fill()}),n.direction="rtl",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#2B1707",n.font='bold 46px "Amiri", "Noto Naskh Arabic", Georgia, serif',n.fillText("\u0625\u0644\u0649 \u0646\u0628\u0623",512/2,78),n.fillStyle="#4F3212",n.font='600 26px "Amiri", "Noto Naskh Arabic", Georgia, serif',n.fillText("\u0661 / \u0661 / \u0662\u0660\u0662\u0667",512/2,132);let r=new $t(t);return r.colorSpace=Pt,r}function kg(){let e=gi(128,128),t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,1.0)"),n.addColorStop(.24,"rgba(255,248,232,0.72)"),n.addColorStop(.55,"rgba(255,235,200,0.20)"),n.addColorStop(1,"rgba(255,220,175,0.0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new $t(e);return i.colorSpace=Pt,i}function zg(){let e=gi(256,256),t=e.getContext("2d"),n=gi(256,256),i=n.getContext("2d");t.clearRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256);let r=c=>{c.beginPath(),c.moveTo(128,248),c.bezierCurveTo(68,224,18,152,26,86),c.bezierCurveTo(34,34,80,12,128,10),c.bezierCurveTo(176,12,222,34,230,86),c.bezierCurveTo(238,152,188,224,128,248),c.closePath()};t.save(),r(t);let o=t.createLinearGradient(0,248,0,10);o.addColorStop(0,"rgba(186, 180, 174, 1.0)"),o.addColorStop(.24,"rgba(226, 223, 218, 1.0)"),o.addColorStop(.66,"rgba(250, 248, 245, 1.0)"),o.addColorStop(1,"rgba(255, 254, 252, 1.0)"),t.fillStyle=o,t.fill(),t.clip(),t.strokeStyle="rgba(196, 192, 188, 0.36)",t.lineWidth=1.6,i.strokeStyle="rgba(198, 198, 198, 0.44)",i.lineWidth=2;for(let c=-5;c<=5;c++){let h=c*19;t.beginPath(),t.moveTo(128+c*3.5,248),t.bezierCurveTo(128+h*.72,170,128+h*1.15,92,128+h*.58,16),t.stroke(),i.beginPath(),i.moveTo(128+c*3.5,248),i.bezierCurveTo(128+h*.72,170,128+h*1.15,92,128+h*.58,16),i.stroke()}t.restore();let a=new $t(e);a.colorSpace=Pt;let l=new $t(n);return{map:a,bumpMap:l}}function Gg(){let e=gi(256,256),t=e.getContext("2d"),n=Wo(8123);t.clearRect(0,0,256,256);for(let r=0;r<64;r++){let o=n()*Math.PI*2,a=Math.pow(n(),.7)*76,l=128+Math.cos(o)*a,c=128+Math.sin(o)*a*.96,h=18+n()*22,u=10+n()*14,d=Math.floor(150+n()*90);t.save(),t.translate(l,c),t.rotate(n()*Math.PI*2),t.fillStyle=`rgba(${d-8}, ${d}, ${d-10}, 0.95)`,t.beginPath(),t.ellipse(0,0,h,u,0,0,Math.PI*2),t.fill(),t.restore()}let i=new $t(e);return i.colorSpace=Pt,i}var hu=Zt(()=>{xn()});function Xo(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Vg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Vg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Vg(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Dn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ot(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function If(s,e){if(e===Qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Fo||e===gl){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Fo)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var n1,VR,Lf=Zt(()=>{xn();n1=new Float64Array(1),VR=new Int32Array(n1.buffer)});function Wg(s){return new dn({side:En,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uZenith:{value:new xe(s.skyZenith)},uMid:{value:new xe(s.skyMid)},uHorizon:{value:new xe(s.skyHorizon)},uMoonDir:{value:new A(11,22,-46).normalize()},uMoonTint:{value:new xe(s.moonCore)}},vertexShader:`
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
    `})}function uu(){return new dn({transparent:!0,depthWrite:!1,side:Bt,blending:rn,uniforms:{uTime:{value:0},uLit:{value:1},uSeed:{value:0},uWindLean:{value:.03}},vertexShader:`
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
    `})}function Xg(s){return new dn({transparent:!0,depthWrite:!1,side:Bt,uniforms:{uTime:{value:0},uColor:{value:new xe(s.mistColor)},uOpacity:{value:.22}},vertexShader:`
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
    `})}function qg(s){return new dn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uDeep:{value:new xe(s.pondDeep)},uReflect:{value:new xe(s.pondReflect)},uRippleCenter:{value:new re(.5,.5)},uRippleTime:{value:-10}},vertexShader:`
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
    `})}function Yg(s,e){return new dn({transparent:!0,depthWrite:!1,blending:rn,uniforms:{uTime:{value:0},uColor:{value:new xe(s.fireflyColor)},uSprite:{value:e},uTouchPos:{value:new A(0,1.5,4)},uTouchStrength:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
    `})}var Df=Zt(()=>{xn()});function r1(s){let e=s>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Cs(s){let e=s.index?s.toNonIndexed():s.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new Ot(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function qo(s,e){let t=Math.abs(s)<5.8&&e>-9.6&&e<4.7,n=Math.abs(s)<1.85&&e>=4&&e<=14.5,i=Math.hypot(s- -3.2,e-8.9);if(i<1.78)return-.22*(1-$e.smoothstep(i,1.25,1.78));if(t||n||i<2.25)return 0;let r=Math.max(0,Math.max(Math.abs(s)-5.8,e<-9.6?-9.6-e:e>4.7?e-4.7:0)),o=e>=4&&e<=14.5?Math.max(0,Math.abs(s)-1.85):10,a=Math.max(0,i-2.25),l=Math.min($e.smoothstep(r,0,2.8),$e.smoothstep(o,0,1.8),$e.smoothstep(a,0,1.5)),c=Math.sin(s*.14)*Math.cos(e*.11)*.42+Math.sin(s*.07-e*.09)*.55,h=Math.pow(Math.min(1,Math.hypot(s,e)/26),2)*1.4;return(c+h)*l}function o1(s,e){return Math.abs(s)<=4.8&&e>=-8.4&&e<=4.4?.24:Math.abs(s)<=1.95&&e>4.4&&e<=5.05?.24*(1-(e-4.4)/.65):qo(s,e)}function fu(s,e,t,n,i){let r=new jt(s,e,3,4),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getY(a)+e*.5,h=l/(s*.5),u=c/e,d=Math.cos(h*Math.PI*.5)*t*Math.sin(u*Math.PI),f=u>.6?Math.pow((u-.6)/.4,2)*n:0;o.setY(a,c),o.setZ(a,d+f)}return r.computeVertexNormals(),r.rotateX(i),r}function a1(){let s=new Xs([new A(0,0,0),new A(.015,.2,.008),new A(.009,.4,-.006),new A(0,.57,0)]),e=new Sr(s,6,.011,5,!1),t=(c,h,u)=>{let d=new jt(.082,.46*u,2,4),f=d.attributes.position;for(let m=0;m<f.count;m++){let x=f.getX(m),g=f.getY(m)+.23*u,_=g/(.46*u),E=Math.sin(Math.pow(Math.max(0,_),.72)*Math.PI),w=(1-Math.abs(x)/.041)*-.012;f.setX(m,x*Math.max(.08,E)),f.setY(m,g),f.setZ(m,w+_*_*.075)}return d.computeVertexNormals(),d.rotateX(h),d.rotateY(c),d.translate(0,.015,0),d},n=Xo([Cs(e),Cs(t(.45,.28,.94)),Cs(t(Math.PI+.25,.34,.84))],!1);n.computeVertexNormals();let i=[];for(let c=0;c<3;c++){let h=fu(.088,.168,.024,.018,.24);h.translate(0,.56,.012),h.rotateY(c/3*Math.PI*2),i.push(Cs(h));let u=fu(.098,.178,.028,.036,.44);u.translate(0,.558,.016),u.rotateY(c/3*Math.PI*2+Math.PI/3),i.push(Cs(u))}let r=Xo(i,!1);r.computeVertexNormals();let o=[],a=new ui(.008,.056,5);a.translate(0,.6,0),o.push(Cs(a));for(let c=0;c<3;c++){let h=c/3*Math.PI*2+.35,u=new Wt(.0085,5,4);u.scale(.8,1.5,.8),u.translate(Math.cos(h)*.022,.625,Math.sin(h)*.022),o.push(Cs(u))}let l=Xo(o,!1);return l.computeVertexNormals(),e.dispose(),{foliageGeo:n,blossomGeo:r,stamenGeo:l}}function du(s,e){s.onBeforeCompile=t=>{t.uniforms.uWindTime=e,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
         uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         float wH = clamp(position.y, 0.0, 0.8);
         float instPhase = 0.0;
         #ifdef USE_INSTANCING
           instPhase = instanceMatrix[3][0] * 0.42 + instanceMatrix[3][2] * 0.37;
         #endif
         float sway = sin(uWindTime * 1.15 + instPhase) * 0.045 + sin(uWindTime * 2.1 + instPhase * 1.7) * 0.015;
         transformed.x += sway * wH * wH;
         transformed.z += cos(uWindTime * 0.92 + instPhase * 1.3) * 0.025 * wH * wH;`)},s.customProgramCacheKey=()=>"tulip-wind-sway-v1"}function Zg({scene:s,pbr:e,initialPresetId:t="orangery"}){let n=mi[t],i={value:0},r=r1(20270101),o=[],a=Br(e.walnut,3.5,4.5),l=Br(e.walnut,1.5,.9),c=Br(e.stone,1.4,1.4),h=Br(e.stone,3.2,2),u=Br(e.velvet,1.2,1.2),d=Br(e.velvet,1.5,3.2),f=Dg(),m=Ng(),x=Lg(),g=Fg(),_=zg(),E=Gg(),w=kg(),M=Ug(),S=Og(),v=Hg();s.fog=new wa(n.fogColor,n.fogDensity);let p=Wg(n),y=new J(new Wt(78,36,24),p);s.add(y);let D=new ot;D.position.set(11,22,-46);let C=new at({map:x.map,bumpMap:x.bumpMap,bumpScale:.14,color:new xe(n.moonCore),emissive:new xe(n.moonCore),emissiveMap:x.map,emissiveIntensity:1.45,roughness:.92,fog:!1}),B=new J(new Wt(3.4,40,32),C);D.add(B);let N=new bn({map:w,color:new xe(n.moonTint),transparent:!0,opacity:.24,depthWrite:!1,blending:rn,fog:!1}),F=new zn(N);F.scale.set(11.5,11.5,1),D.add(F),s.add(D);let R=new Ja(n.hemiSky,n.hemiGround,n.hemiIntensity);s.add(R);let U=new Cr(n.moonLightColor,n.moonLightIntensity);U.position.set(11,22,-26),U.castShadow=!0,U.shadow.mapSize.set(1024,1024),U.shadow.camera.left=-12,U.shadow.camera.right=12,U.shadow.camera.top=14,U.shadow.camera.bottom=-12,U.shadow.camera.near=2,U.shadow.camera.far=55,U.shadow.normalBias=.03,U.shadow.bias=-2e-4,s.add(U);let G=new vt(52,58,7.5,96,3,!0),z=G.attributes.position;for(let L=0;L<z.count;L++){let H=z.getY(L);if(H>0){let fe=Math.atan2(z.getZ(L),z.getX(L)),Re=Math.sin(fe*4)*1.4+Math.cos(fe*7+1.2)*.9+Math.sin(fe*11)*.45;z.setY(L,H+Re)}}G.computeVertexNormals();let ne=new kt({color:new xe(n.fogColor).lerp(new xe(n.skyHorizon),.45),side:En,fog:!0}),j=new J(G,ne);j.position.y=.6,s.add(j);let pe=new jt(110,110,96,96);pe.rotateX(-Math.PI/2);let de=pe.attributes.position,Ee=new Float32Array(de.count*3),ke=new xe(n.groundColor),se=new xe(n.groundAlt),Be=new xe(n.fogColor),ze=new xe;for(let L=0;L<de.count;L++){let H=de.getX(L),fe=de.getZ(L),Re=qo(H,fe);de.setY(L,Re);let Je=$e.clamp((Math.sin(H*.45)*Math.cos(fe*.45)+1)*.5,0,1),ht=$e.smoothstep(Math.hypot(H,fe),20,52);ze.copy(ke).lerp(se,Je).lerp(Be,ht),Ee[L*3]=ze.r,Ee[L*3+1]=ze.g,Ee[L*3+2]=ze.b}pe.setAttribute("color",new Ot(Ee,3)),pe.computeVertexNormals();let Ie=new at({vertexColors:!0,map:m.map,bumpMap:m.bumpMap,bumpScale:.06,roughness:.92,metalness:0,envMapIntensity:.25}),Ae=new J(pe,Ie);Ae.receiveShadow=!0,s.add(Ae);let Le=new ot;Le.position.set(-3.2,.055,8.9);let ut=new J(new Er(1.76,36),new at({color:"#050810",roughness:.96}));ut.rotation.x=-Math.PI/2,ut.position.y=-.21,Le.add(ut);let ye=qg(n),X=new J(new Er(1.8,48),ye);X.rotation.x=-Math.PI/2,X.userData={interact:"pond"},Le.add(X),o.push(X);let Oe=new at({map:c.map,normalMap:c.normalMap,roughnessMap:c.roughnessMap,color:new xe(n.pathStone),roughness:.85}),te=new Fa(.155,1);for(let L=0;L<22;L++){let H=L/22*Math.PI*2,fe=1.72+Math.sin(L*3.1)*.09,Re=new J(te,Oe);Re.scale.set(.92+r()*.38,.22+r()*.14,.72+r()*.32),Re.position.set(Math.cos(H)*fe,.005,Math.sin(H)*fe),Re.rotation.y=H+r()*.5,Re.receiveShadow=!0,Le.add(Re)}let Se=new at({color:"#FBEAEF",emissive:new xe(n.cakeAccent),emissiveIntensity:.26,map:_.map,alphaTest:.22,roughness:.42,side:Bt}),Y=new at({color:"#FFF6F4",emissive:"#F2BAC4",emissiveIntensity:.28,map:_.map,alphaTest:.22,roughness:.36,side:Bt}),me=new at({color:"#F8D47C",emissive:"#F5BD58",emissiveIntensity:.65,roughness:.3}),_e=new at({color:n.stemColor,roughness:.62,side:Bt}),ce=fu(.08,.13,.022,.022,.92),K=fu(.062,.104,.02,.014,.48),Ge=[],He=new Wt(.28,10,8),Ve=new kt({visible:!1});[[-.5,.36],[.6,-.4],[.18,.72]].forEach(([L,H],fe)=>{let Re=new J(new Er(.21,18,.24,Math.PI*2-.48),_e);Re.rotation.x=-Math.PI/2,Re.rotation.z=fe*1.9+.4,Re.position.set(L,.016,H);let Je=new ot;Je.position.set(L,.022,H);for(let Rt=0;Rt<8;Rt++){let tn=Rt/8*Math.PI*2,nn=new J(ce,Se);nn.position.set(Math.sin(tn)*.018,.008,Math.cos(tn)*.018),nn.rotation.y=tn,Je.add(nn);let Cn=tn+Math.PI/8,Jn=new J(K,Y);Jn.position.set(Math.sin(Cn)*.018,.012,Math.cos(Cn)*.018),Jn.rotation.y=Cn,Je.add(Jn)}let ht=new J(new Wt(.032,10,8),me);ht.scale.set(1,.65,1),ht.position.y=.036,Je.add(ht);let Lt=new J(He,Ve);Lt.position.set(L,.14,H),Lt.userData={interact:"lotus",idx:fe},Le.add(Re,Je,Lt),o.push(Lt),Ge.push({group:Je,baseY:.022,phase:fe*1.7})});let k=[],Ye=new bn({map:M,color:"#FFEBC4",transparent:!0,opacity:0,depthWrite:!1,blending:rn});for(let L=0;L<14;L++){let H=new zn(Ye.clone());H.scale.set(.11,.11,1),Le.add(H),k.push({sprite:H,angle:L/14*Math.PI*2,originX:0,originZ:0,age:99,speed:.42+L%4*.12})}s.add(Le);let Pe=new ot,ct=new vt(.62,.66,.032,14);ct.scale(1.18,1,.72);for(let L=0;L<7;L++){let H=new J(ct,Oe);H.position.set(L%2===0?-.14:.14,.012,12.2-L*1.12),H.rotation.y=(r()-.5)*.24,H.receiveShadow=!0,Pe.add(H)}let ae=new at({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,color:new xe(n.pathStone),roughness:.78}),We=new J(new Mt(3.9,.12,.56),ae);We.position.set(0,.06,4.72),We.receiveShadow=!0;let qe=new J(new Mt(3.5,.12,.42),ae);qe.position.set(0,.18,4.35),qe.receiveShadow=!0,Pe.add(We,qe);let Z=new at({color:new xe(n.pavilionFrame),metalness:.55,roughness:.42}),P=new at({color:"#FFF4DC",emissive:new xe(n.candleColor),emissiveIntensity:2.2,roughness:.2});[6,8.6,11.2].forEach((L,H)=>{if([-1.48,1.48].forEach(fe=>{let Re=new J(new vt(.032,.045,.58,8),Z);Re.position.set(fe,.29,L);let Je=new J(new ui(.11,.09,6),Z);Je.position.set(fe,.67,L);let ht=new J(new Wt(.055,10,8),P);ht.position.set(fe,.58,L),Pe.add(Re,Je,ht)}),H===1){let fe=new Gn(n.candleColor,3.2,8.5,1.6);fe.position.set(0,.9,L),Pe.add(fe),Pe.userData.pathLight=fe}}),s.add(Pe);let T=Xg(n);T.uniforms.uOpacity.value=.05;let V=[];[[4.6,.28,10.6,15,12],[-8.5,.34,2,14,18],[8.5,.34,2,14,18],[0,.24,-13.5,34,16]].forEach(([L,H,fe,Re,Je])=>{let ht=new J(new jt(Re,Je),T);ht.rotation.x=-Math.PI/2,ht.position.set(L,H,fe),s.add(ht),V.push(ht)});let{foliageGeo:Me,blossomGeo:le,stamenGeo:he}=a1(),ue=new at({color:new xe(n.stemColor),roughness:.72,side:Bt}),$=new at({color:"#FFFFFF",map:_.map,bumpMap:_.bumpMap,bumpScale:.012,alphaTest:.22,roughness:.42,metalness:.02,side:Bt}),ee=new at({color:"#F2C058",emissive:"#E69F30",emissiveIntensity:.35,roughness:.45});du(ue,i),du($,i),du(ee,i);let we=880,De=new ci(Me,ue,we),I=new ci(le,$,we),W=new ci(he,ee,we);De.frustumCulled=!1,I.frustumCulled=!1,W.frustumCulled=!1,De.receiveShadow=!0,I.receiveShadow=!0;let Q=new an,ve=new Uint8Array(we),Ce=0,Xe=0;for(;Ce<we&&Xe<18e3;){Xe++;let L,H,fe=Ce%10;if(fe<5){if(L=(r()-.5)*23,H=4.6+r()*10.9,Math.abs(L)>11.5)continue}else fe<7?(L=(r()<.5?-1:1)*(5.6+r()*7.8),H=-8.2+r()*13.5):(L=(r()-.5)*28,H=-8.8-r()*9.2);if(Math.abs(L)<1.45&&H>=3.8&&H<=14.5||Math.abs(L)<5.75&&H>-8.9&&H<4.7||Math.hypot(L- -3.2,H-8.9)<2)continue;let Re=qo(L,H)-.02,Je=.85+r()*.45;Q.position.set(L,Re,H),Q.rotation.set((r()-.5)*.14,r()*Math.PI*2,(r()-.5)*.14),Q.scale.set(Je,Je*(.88+r()*.28),Je),Q.updateMatrix(),De.setMatrixAt(Ce,Q.matrix),I.setMatrixAt(Ce,Q.matrix),W.setMatrixAt(Ce,Q.matrix);let ht=Math.floor(r()*5);ve[Ce]=ht,I.setColorAt(Ce,new xe(n.tulips[ht])),Ce++}De.count=Ce,I.count=Ce,W.count=Ce,De.instanceMatrix.needsUpdate=!0,I.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0,I.instanceColor.needsUpdate=!0,s.add(De,I,W);let tt=[];for(let L=0;L<3;L++){let H=L===1?.34:.25+L*.03,fe=new jt(.044,H,1,2),Re=fe.attributes.position;for(let Je=0;Je<Re.count;Je++){let ht=Re.getY(Je)+H*.5,Lt=ht/H;Re.setX(Je,Re.getX(Je)*(1-Lt*.88)),Re.setY(Je,ht),Re.setZ(Je,Lt*Lt*.055)}fe.rotateZ((L-1)*.22),fe.rotateY(L/3*Math.PI*2+.35),fe.computeVertexNormals(),tt.push(Cs(fe))}let O=Xo(tt,!1);O.computeVertexNormals();let Ne=new at({color:new xe(n.stemColor),roughness:.8,metalness:0,side:Bt});du(Ne,i);let Ue=900,Te=new ci(O,Ne,Ue);Te.frustumCulled=!1,Te.receiveShadow=!0;let rt=0,xt=0;for(;rt<Ue&&xt<18e3;){xt++;let L,H,fe=rt%10;if(fe<5?(L=(r()-.5)*24,H=4.4+r()*12.2):fe<7?(L=(r()<.5?-1:1)*(5.4+r()*8.6),H=-8.6+r()*14):(L=(r()-.5)*28,H=-8.8-r()*9.8),Math.abs(L)<1.25&&H>=4&&H<=14.5||Math.abs(L)<5.55&&H>-8.6&&H<4.55||Math.hypot(L- -3.2,H-8.9)<1.92)continue;let Re=qo(L,H)-.015,Je=.72+r()*.88;Q.position.set(L,Re,H),Q.rotation.set(0,r()*Math.PI*2,0),Q.scale.set(Je,Je*(.85+r()*.45),Je),Q.updateMatrix(),Te.setMatrixAt(rt,Q.matrix),rt++}Te.count=rt,Te.instanceMatrix.needsUpdate=!0,s.add(Te);let yn=new vt(.11,.24,3.2,7);yn.translate(0,1.6,0);let qi=[];for(let L=0;L<5;L++){let H=1.65-L*.25,fe=2.6+L*.92;for(let Re=0;Re<3;Re++){let Je=new jt(H*1.9,H*1.75);Je.rotateY(Re/3*Math.PI+L*.42),Je.rotateX((Re-1)*.22),Je.translate((r()-.5)*.28,fe,(r()-.5)*.28),qi.push(Cs(Je))}}let _i=Xo(qi,!1);_i.computeVertexNormals();let $o=new at({color:"#241C18",roughness:.95}),ir=new at({map:E,color:new xe(n.stemColor).multiplyScalar(.95),emissive:new xe("#14221C"),emissiveIntensity:.35,alphaTest:.35,roughness:.88,side:Bt}),os=26,ti=new ci(yn,$o,os),Ni=new ci(_i,ir,os),Yn=0;[[-6.4,-14.5,1.05],[6.4,-14.5,1.12],[-8.8,-17.5,1.24],[8.8,-17.5,1.18],[-8.6,-19.8,1.05],[8.6,-19.8,1.05]].forEach(([L,H,fe])=>{let Re=qo(L,H)-.08;Q.position.set(L,Re,H),Q.rotation.set(0,r()*Math.PI*2,0),Q.scale.set(fe,fe*1.08,fe),Q.updateMatrix(),ti.setMatrixAt(Yn,Q.matrix),Ni.setMatrixAt(Yn,Q.matrix),Yn++});let et=0;for(;Yn<os&&et<600;){et++;let L=Yn/os*Math.PI*2+(r()-.5)*.26,H=14.5+r()*9.5,fe=Math.cos(L)*H,Re=Math.sin(L)*H;if(Math.abs(fe)<11.5&&Re>-10.5&&Re<16||Math.abs(fe)<6.5&&Re>12)continue;let Je=qo(fe,Re)-.08,ht=.85+r()*.58;Q.position.set(fe,Je,Re),Q.rotation.set(0,r()*Math.PI*2,0),Q.scale.set(ht,ht*(.9+r()*.35),ht),Q.updateMatrix(),ti.setMatrixAt(Yn,Q.matrix),Ni.setMatrixAt(Yn,Q.matrix),Yn++}ti.count=Yn,Ni.count=Yn,ti.instanceMatrix.needsUpdate=!0,Ni.instanceMatrix.needsUpdate=!0,s.add(ti,Ni);function gt(L,H){let fe=new ot;for(let Re=0;Re<L;Re++){let Je=new ot,ht=new J(Me,ue),Lt=new at({color:new xe(H[Re%H.length]),map:_.map,bumpMap:_.bumpMap,bumpScale:.012,alphaTest:.22,roughness:.4,side:Bt}),Rt=new J(le,Lt),tn=new J(he,ee);Je.add(ht,Rt,tn);let nn=Re/Math.max(1,L)*Math.PI*2,Cn=L>1?.038:0;Je.position.set(Math.cos(nn)*Cn,0,Math.sin(nn)*Cn),Je.rotation.set(Math.sin(nn)*.16,nn,-Math.cos(nn)*.18),Je.scale.setScalar(.88+Re%3*.08),fe.add(Je)}return fe}let At=new ot,Zn=new Mt(9.6,.24,12.8),wi=new Ht({map:a.map,normalMap:a.normalMap,roughnessMap:a.roughnessMap,color:new xe(n.floorTint),roughness:.36,clearcoat:.22,clearcoatRoughness:.42}),Fi=new J(Zn,wi);Fi.position.set(0,.12,-2),Fi.receiveShadow=!0,At.add(Fi);let Wn=new at({color:new xe(n.pavilionTrim),metalness:.78,roughness:.28}),sr=new Ht({color:new xe(n.pavilionGlass),transparent:!0,opacity:.16,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.06,side:Bt,depthWrite:!1});[[-4.5,4],[4.5,4],[-4.5,1.3],[4.5,1.3],[-4.5,-1.3],[4.5,-1.3],[-4.5,-4],[4.5,-4],[-1.7,4],[1.7,4],[-1.7,-4],[1.7,-4]].forEach(([L,H])=>{let fe=Math.abs(L)<2,Re=4,Je=new J(new vt(fe?.14:.16,fe?.17:.2,Re,14),Z);Je.position.set(L,.24+Re/2,H),Je.castShadow=!0,Je.receiveShadow=!0;let ht=new J(new Mt(.46,.22,.46),Wn);ht.position.set(L,.35,H);let Lt=new J(new Mt(.48,.18,.48),Wn);Lt.position.set(L,.24+Re,H),At.add(Je,ht,Lt)});let vu=new Mt(.24,.26,8.2);[-4.5,4.5].forEach(L=>{let H=new J(vu,Z);H.position.set(L,4.28,0),At.add(H)});let Tu=new Mt(9.2,.26,.26);[4,-4].forEach(L=>{let H=new J(Tu,Z);H.position.set(0,4.28,L),At.add(H)});let jo=5;for(let L=0;L<jo;L++){let H=-4+L/(jo-1)*8,fe=new J(new _n(4.5,.085,8,28,Math.PI),Z);fe.position.set(0,4.28,H),fe.scale.set(1,.36,1),At.add(fe)}let b=new J(new Mt(.16,.16,8.2),Wn);b.position.set(0,4.28+4.5*.36,0),At.add(b);let q=new jt(7.9,3.8);[-4.5,4.5].forEach(L=>{let H=new J(q,sr);H.rotation.y=Math.PI/2,H.position.set(L,2.22,0),At.add(H)});let ge=new vt(4.46,4.46,8,24,1,!0,-Math.PI/2,Math.PI);ge.rotateX(-Math.PI/2);let ie=new J(ge,sr);ie.scale.set(1,.358,1),ie.position.set(0,4.28,0),At.add(ie);let oe=[];[-1.62,1.62].forEach((L,H)=>{let fe=new ot;fe.position.set(L,.24,4);let Re=H===0?1:-1,Je=new J(new jt(1.32,3.4),sr);Je.position.set(Re*.76,1.88,.045);let ht=new J(new Mt(1.36,.06,.1),Wn);ht.position.set(Re*.76,1.15,0);let Lt=new J(new Wt(.055,10,8),Wn);Lt.position.set(Re*1.38,1.18,.08),fe.add(Je,ht,Lt);let Rt=new J(new Mt(.1,3.7,.08),Z);Rt.position.set(Re*.05,1.85,0);let tn=new J(new Mt(.1,3.7,.08),Z);tn.position.set(Re*1.47,1.85,0);let nn=new J(new Mt(1.52,.12,.08),Z);nn.position.set(Re*.76,3.64,0);let Cn=new J(new Mt(1.52,.24,.08),Z);Cn.position.set(Re*.76,.12,0),fe.add(Rt,tn,nn,Cn),fe.rotation.y=Re===1?-1.12:1.12,At.add(fe),oe.push(fe)});let Ke=new Ht({map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,color:new xe(n.curtainColor),roughness:.85,sheen:.9,sheenRoughness:.55,sheenColor:new xe(n.cakeFoil),side:Bt}),it=new jt(.95,3.9,10,14),Ze=it.attributes.position;for(let L=0;L<Ze.count;L++){let H=Ze.getX(L),fe=Ze.getY(L);Ze.setZ(L,Math.sin(H*14)*.08*(1-fe*.12))}it.computeVertexNormals();let je=[];[[-2.25,3.84],[2.25,3.84],[-2.25,-3.84],[2.25,-3.84]].forEach(([L,H])=>{let fe=new J(it,Ke);fe.position.set(L,2.22,H),fe.castShadow=!0,At.add(fe),je.push(fe)});let ft=[],pt=new at({color:"#FFF6DE",emissive:new xe(n.lanternColor),emissiveIntensity:1.9,roughness:.18});[[-3.3,2.5],[3.3,2.5],[-3.3,-2.5],[3.3,-2.5]].forEach(([L,H],fe)=>{let Re=new ot;Re.position.set(L,4.25,H);let Je=new J(new vt(.015,.015,.95,6),Wn);Je.position.y=-.475;let ht=new J(new vt(.16,.12,.34,8),pt);ht.position.y=-1.08;let Lt=new J(new ui(.22,.14,8),Wn);Lt.position.y=-.88;let Rt=new J(new vt(.14,.06,.08,8),Wn);Rt.position.y=-1.28,Re.add(Je,ht,Lt,Rt),Re.userData.phase=fe*1.6,At.add(Re),ft.push(Re)}),[-2.25,2.25].forEach(L=>{let H=new J(new Mt(.42,.44,.42),ae);H.position.set(L,.46,4.35),H.castShadow=!0,H.receiveShadow=!0;let fe=new J(new Mt(.46,.05,.46),Wn);fe.position.set(L,.665,4.35),At.add(H,fe)});let Nt=new J(new Mt(9.4,.12,.28),ae);Nt.position.set(0,1.05,-8.12),At.add(Nt);for(let L=-4.2;L<=4.2;L+=.7){let H=new J(new vt(.055,.075,.78,8),ae);H.position.set(L,.63,-8.12),At.add(H)}[-4.45,4.45].forEach(L=>{let H=new J(new Mt(.38,1.15,.38),ae);H.position.set(L,.81,-8.12);let fe=new J(new Wt(.16,16,12),pt);fe.position.set(L,1.54,-8.12);let Re=new J(new ui(.19,.12,8),Wn);Re.position.set(L,1.72,-8.12),At.add(H,fe,Re)}),s.add(At);let st=new ot;st.position.set(0,.24,0);let wt=new Ht({map:l.map,normalMap:l.normalMap,roughnessMap:l.roughnessMap,color:new xe(n.tableTint),roughness:.26,clearcoat:.42,clearcoatRoughness:.28}),on=new J(new Mt(2.74,.07,1.52),wt);on.position.y=.745,on.castShadow=!0,on.receiveShadow=!0,st.add(on);let Kt=new J(new Mt(2.42,.1,1.24),wt);Kt.position.y=.66,st.add(Kt),[[-1.12,-.56],[1.12,-.56],[-1.12,.56],[1.12,.56]].forEach(([L,H])=>{let fe=new J(new vt(.065,.048,.72,12),wt);fe.position.set(L,.36,H),fe.castShadow=!0;let Re=new J(new vt(.056,.062,.06,12),Wn);Re.position.set(L,.03,H),st.add(fe,Re)});let qt=new Ht({map:u.map,normalMap:u.normalMap,color:new xe(n.runnerColor),roughness:.88,sheen:.65}),vn=new J(new Mt(2.46,.008,.72),qt);vn.position.y=.784,vn.receiveShadow=!0,st.add(vn),s.add(st);let nt=1.028,Qt=new ot;Qt.position.set(0,nt,-.04);let zt=[new re(.001,0),new re(.16,0),new re(.14,.025),new re(.06,.06),new re(.055,.11),new re(.39,.135),new re(.42,.148),new re(.39,.155),new re(.001,.14)],Yi=new Ht({color:"#F5F0E6",roughness:.16,clearcoat:.85}),Tn=new J(new xs(zt,36),Yi);Tn.castShadow=!0,Tn.receiveShadow=!0,Qt.add(Tn);let Ps=new J(new _n(.405,.008,10,48),Wn);Ps.rotation.x=Math.PI/2,Ps.position.y=.149,Qt.add(Ps);let xi=new Ht({color:new xe(n.cakeTier1),bumpMap:f,bumpScale:.012,roughness:.56,sheen:.25}),Kn=new Ht({color:new xe(n.cakeTier2),bumpMap:f,bumpScale:.011,roughness:.52,sheen:.28}),It=new Ht({color:new xe(n.cakeAccent),roughness:.28,clearcoat:.55}),Sn=new at({map:S,roughness:.78,side:Bt}),On=new at({color:new xe(n.cakeFoil),metalness:.85,roughness:.24}),Yt=new Wt(.022,10,8);function en(L,H,fe,Re,Je){let ht=new J(new jt(H,fe),Sn);ht.position.set(H*.5*Math.sin(Je),Re,H*.5*Math.cos(Je)),ht.rotation.y=Je-Math.PI/2,L.add(ht)}let Hn=new ot,rr=new J(new vt(.34,.345,.24,40),xi);rr.position.y=.265,rr.castShadow=!0,rr.receiveShadow=!0;let Rl=new J(new vt(.23,.235,.2,36),Kn);Rl.position.y=.485,Rl.castShadow=!0,Rl.receiveShadow=!0,Hn.add(rr,Rl);for(let L=0;L<22;L++){let H=L/22*Math.PI*2,fe=new J(Yt,L%4===0?On:Kn);fe.position.set(Math.sin(H)*.335,.382,Math.cos(H)*.335),Hn.add(fe)}for(let L=0;L<16;L++){let H=L/16*Math.PI*2,fe=new J(Yt,L%3===0?It:Kn);fe.scale.setScalar(.82),fe.position.set(Math.sin(H)*.228,.582,Math.cos(H)*.228),Hn.add(fe)}for(let L=0;L<8;L++){let H=L/8*Math.PI*2+.2,fe=new J(new Wt(.026,12,10),It);fe.position.set(Math.sin(H)*.285,.402,Math.cos(H)*.285),Hn.add(fe)}Qt.add(Hn);let An=.35,bi=new ot;bi.visible=!1;let Al=new J(new vt(.34,.345,.24,36,1,!1,An,Math.PI*2-An*2),xi);Al.position.y=.265,Al.castShadow=!0,Al.receiveShadow=!0;let Cl=new J(new vt(.23,.235,.2,32,1,!1,An,Math.PI*2-An*2),Kn);Cl.position.y=.485,Cl.castShadow=!0,Cl.receiveShadow=!0,bi.add(Al,Cl),en(bi,.342,.238,.265,An),en(bi,.342,.238,.265,-An),en(bi,.232,.198,.485,An),en(bi,.232,.198,.485,-An);for(let L=0;L<22;L++){let H=L/22*Math.PI*2,fe=Math.atan2(Math.sin(H),Math.cos(H));if(Math.abs(fe)<An+.08)continue;let Re=new J(Yt,L%4===0?On:Kn);Re.position.set(Math.sin(H)*.335,.382,Math.cos(H)*.335),bi.add(Re)}for(let L=0;L<16;L++){let H=L/16*Math.PI*2,fe=Math.atan2(Math.sin(H),Math.cos(H));if(Math.abs(fe)<An+.12)continue;let Re=new J(Yt,L%3===0?It:Kn);Re.scale.setScalar(.82),Re.position.set(Math.sin(H)*.228,.582,Math.cos(H)*.228),bi.add(Re)}for(let L=0;L<8;L++){let H=L/8*Math.PI*2+.2,fe=Math.atan2(Math.sin(H),Math.cos(H));if(Math.abs(fe)<An+.12)continue;let Re=new J(new Wt(.026,12,10),It);Re.position.set(Math.sin(H)*.285,.402,Math.cos(H)*.285),bi.add(Re)}Qt.add(bi);let ln=new ot;ln.visible=!1;let Su=new J(new vt(.334,.339,.236,12,1,!1,-An+.01,(An-.01)*2),xi);Su.position.y=.265,Su.castShadow=!0;let wu=new J(new vt(.224,.229,.196,10,1,!1,-An+.01,(An-.01)*2),Kn);wu.position.y=.485,wu.castShadow=!0,ln.add(Su,wu),en(ln,.335,.235,.265,An-.01),en(ln,.335,.235,.265,-(An-.01)),en(ln,.225,.195,.485,An-.01),en(ln,.225,.195,.485,-(An-.01));let _p=new J(new Wt(.026,12,10),It);_p.position.set(0,.402,.28),ln.add(_p),Qt.add(ln);let bu=new ot;bu.position.set(0,.004,.62);let A_=new vt(.198,.148,.022,28),Pl=new J(A_,Yi);Pl.position.y=.011,Pl.receiveShadow=!0,Pl.castShadow=!0;let Ru=new J(new _n(.196,.0045,8,32),On);Ru.rotation.x=Math.PI/2,Ru.position.y=.021,bu.add(Pl,Ru),Qt.add(bu);let Ri=new ot;Ri.visible=!1;let C_=new at({color:"#F0ECE6",metalness:.92,roughness:.16}),P_=new at({color:"#DDA29E",metalness:.62,roughness:.28}),xp=new J(new Mt(.008,.042,.24),C_);xp.position.set(0,0,-.02);let Au=new J(new vt(.013,.016,.14,12),P_);Au.rotation.x=Math.PI/2,Au.position.set(0,.006,.17);let yp=new J(new Wt(.017,10,8),On);yp.position.set(0,.006,.24),Ri.add(xp,Au,yp),Qt.add(Ri);let Mp=[],I_=[],Cu=[],L_=new at({color:"#FAF3E6",roughness:.44});[-.12,-.06,0,.06,.12].forEach((L,H)=>{let fe=Math.abs(L)*-.22-.04,Re=H===2?.2:.18,Je=new J(new vt(.014,.015,Re,12),L_);Je.position.set(L,.585+Re/2,fe),Je.castShadow=!0;let ht=new J(new _n(.015,.003,6,16),On);ht.rotation.x=Math.PI/2,ht.position.set(L,.585+Re*.55,fe);let Lt=new J(new vt(.002,.002,.02,6),new kt({color:"#1F1B1A"}));Lt.position.set(L,.585+Re+.01,fe);let Rt=uu();Rt.uniforms.uSeed.value=H*1.37;let tn=new J(new jt(.048,.088),Rt);tn.position.set(L,.585+Re+.048,fe);let nn=tn.clone();nn.rotation.y=Math.PI/2;let Cn=new bn({map:w,color:"#D8DEE8",transparent:!0,opacity:0,depthWrite:!1}),Jn=new zn(Cn);Jn.position.set(L,.585+Re+.04,fe),Jn.scale.set(.06,.06,1),Qt.add(Je,ht,Lt,tn,nn,Jn),Mp.push(Rt),I_.push(tn,nn),Cu.push({sprite:Jn,baseY:.585+Re+.04,baseX:L,baseZ:fe,age:99})});let Is=new Gn(n.candleColor,n.candleIntensity,13,1.5);Is.position.set(0,.96,.04),Is.castShadow=!0,Is.shadow.mapSize.set(1024,1024),Is.shadow.normalBias=.02,Is.shadow.bias=-2e-4,Qt.add(Is);let Il=new J(new vt(.42,.42,.92,16),new kt({visible:!1}));Il.position.y=.46,Il.userData={interact:"cake"},Qt.add(Il),o.push(Il),s.add(Qt);let or=new ot;or.position.set(-.68,nt+.015,.34),or.rotation.y=.28;let Pu=new Ht({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,color:new xe(n.envelopeColor),roughness:.85,sheen:.95,sheenRoughness:.5}),Iu=new J(new Mt(.38,.026,.25),Pu);Iu.castShadow=!0,Iu.receiveShadow=!0,or.add(Iu);let Ll=new J(new Mt(.46,.14,.36),new kt({visible:!1}));Ll.position.y=.04,Ll.userData={interact:"envelope"},or.add(Ll),o.push(Ll);let D_=new at({color:"#FBF6EE",emissive:"#EEDCC0",emissiveIntensity:.12,roughness:.78}),Qo=new J(new Mt(.33,.008,.21),D_);Qo.position.set(0,.016,0),or.add(Qo);let Dl=new ot;Dl.position.set(0,.016,-.125);let ea=new wo;ea.moveTo(-.19,0),ea.lineTo(.19,0),ea.lineTo(0,-.145),ea.closePath();let Ep=new Xa(ea,{depth:.006,bevelEnabled:!1});Ep.rotateX(-Math.PI/2);let N_=new J(Ep,Pu),vp=new at({color:new xe(n.waxSeal),metalness:.75,roughness:.28}),Tp=new J(new vt(.036,.04,.014,18),vp);Tp.position.set(0,.009,.135),Dl.add(N_,Tp),or.add(Dl),s.add(or);let Nl=new ot;Nl.position.set(.66,nt,.32);let F_=[new re(.001,0),new re(.12,0),new re(.14,.03),new re(.14,.23),new re(.095,.29),new re(.095,.34),new re(.11,.355),new re(.09,.355)],U_=new Ht({color:"#E6E2DC",transparent:!0,opacity:.22,roughness:.14,metalness:.06,clearcoat:.65,clearcoatRoughness:.05,side:Bt,depthWrite:!1}),B_=new J(new xs(F_,24),U_),O_=new at({color:"#9E734E",roughness:.92}),Fl=new J(new vt(.088,.078,.068,16),O_);Fl.position.y=.365;let Ul=new Gn(n.fireflyColor,.14,1.8,2);Ul.position.y=.26;let Sp=[],H_=new Wt(.0085,6,6),Lu=new at({color:new xe(n.fireflyColor),emissive:new xe(n.fireflyColor),emissiveIntensity:2.2,roughness:.2});for(let L=0;L<18;L++){let H=new J(H_,Lu);H.userData={angle:r()*Math.PI*2,rad:.03+r()*.075,baseY:.05+r()*.2,speed:1.4+r()*1.8,burstPhase:r()},Nl.add(H),Sp.push(H)}let Bl=new J(new vt(.145,.145,.44,12),new kt({visible:!1}));Bl.position.y=.21,Bl.userData={interact:"jar"},Nl.add(B_,Fl,Ul,Bl),o.push(Bl),s.add(Nl);let Ls=new ot;Ls.position.set(1.02,nt,-.24),Ls.rotation.y=-.34;let Du=new Ht({map:u.map,normalMap:u.normalMap,color:new xe(n.giftColor),roughness:.82,sheen:.88}),kr=new Ht({color:new xe(n.giftRibbon),roughness:.26,clearcoat:.55,sheen:.4}),Ol=new J(new Mt(.32,.24,.32),Du);Ol.position.y=.12,Ol.castShadow=!0,Ol.receiveShadow=!0;let wp=new J(new Mt(.326,.244,.048),kr);wp.position.y=.12;let bp=new J(new Mt(.048,.244,.326),kr);bp.position.y=.12,Ls.add(Ol,wp,bp);let Hl=new ot;Hl.position.set(0,.24,-.16);let Nu=new J(new Mt(.345,.055,.345),Du);Nu.position.set(0,.028,.16),Nu.castShadow=!0;let Rp=new J(new Mt(.35,.056,.05),kr);Rp.position.set(0,.031,.16);let Ap=new J(new Mt(.05,.056,.35),kr);Ap.position.set(0,.031,.16);let k_=new at({map:v,roughness:.62,metalness:.08,emissiveIntensity:0,side:Bt}),Fu=new J(new jt(.24,.09),k_);Fu.position.set(0,-.008,.255),Fu.rotation.x=Math.PI/2;let kl=new J(new _n(.055,.016,8,18),kr);kl.position.set(-.052,.088,.16),kl.rotation.set(.3,.2,.55);let Uu=kl.clone();Uu.position.x=.052,Uu.rotation.z=-.55,Hl.add(Nu,Rp,Ap,Fu,kl,Uu),Ls.add(Hl);let Cp=new J(new Mt(.295,.018,.295),new at({color:"#F6E8DE",roughness:.88}));Cp.position.y=.232,Ls.add(Cp);let Ds=new ot;Ds.position.set(0,.04,0),Ds.visible=!1;let z_=new Ht({color:new xe("#FAF3E6"),roughness:.14,metalness:.05,clearcoat:.95,clearcoatRoughness:.1}),Ns=new at({color:new xe(n.cakeFoil),metalness:.88,roughness:.2,emissive:new xe(n.cakeFoil),emissiveIntensity:.22}),Bu=new J(new vt(.112,.128,.082,32),z_);Bu.position.y=.041,Bu.castShadow=!0;let Ou=new J(new _n(.126,.008,8,32),Ns);Ou.rotation.x=Math.PI/2,Ou.position.y=.008;let Hu=new J(new _n(.12,.0045,6,32),Ns);Hu.rotation.x=Math.PI/2,Hu.position.y=.042;let ku=new J(new _n(.112,.007,8,32),Ns);ku.rotation.x=Math.PI/2,ku.position.y=.082;let zl=new ot;zl.position.set(.128,.042,0);let zu=new J(new vt(.006,.006,.046,8),Ns);zu.rotation.z=Math.PI/2,zu.position.x=.023;let Gu=new J(new _n(.015,.004,6,16),Ns);Gu.position.set(.048,.012,0);let Pp=Gu.clone();Pp.position.y=-.012,zl.add(zu,Gu,Pp);let zr=new ot;zr.position.y=.086;let Vu=new Ht({color:new xe("#E0849A"),emissive:new xe("#C9647E"),emissiveIntensity:.24,map:_.map,alphaTest:.22,roughness:.34,sheen:.65,side:Bt}),G_=new J(Me,ue),V_=new J(le,Vu),W_=new J(he,ee),Gl=new ot;Gl.add(G_,V_,W_),Gl.scale.setScalar(.21),Gl.position.set(0,0,0),zr.add(Gl);let Wu=new J(new _n(.056,.0068,8,28,Math.PI*1.18),Ns);Wu.position.set(.008,.118,-.012),Wu.rotation.z=-2.02,zr.add(Wu);let X_=new Wt(.0052,6,6),q_=new kt({color:"#FFF0C2"}),Ip=[];for(let L=0;L<12;L++){let H=new J(X_,q_);zr.add(H),Ip.push({mesh:H,ang:L/12*Math.PI*2,rad:.052+L%3*.015,y:.04+L%5*.028})}let Xu=[];for(let L=0;L<6;L++){let H=new bn({map:M,color:L%2===0?"#FFE9B5":"#F8C4D4",transparent:!0,opacity:0,depthWrite:!1,blending:rn}),fe=new zn(H);fe.scale.set(.048,.048,1),Ds.add(fe),Xu.push({sprite:fe,mat:H,phase:L/6,ang:L/6*Math.PI*2})}let Y_=new Ht({color:"#FFF9F0",transparent:!0,opacity:.24,roughness:.05,metalness:.04,clearcoat:1,clearcoatRoughness:.04,depthWrite:!1}),qu=new J(new Wt(.106,28,20,0,Math.PI*2,0,Math.PI*.56),Y_);qu.position.y=.08,qu.scale.set(1,1.62,1);let Vl=new Gn(n.cakeFoil,0,1.8,2);Vl.position.set(0,.2,0),Ds.add(Bu,Ou,Hu,ku,zl,zr,qu,Vl),Ls.add(Ds);let Wl=new J(new Mt(.52,.46,.52),new kt({visible:!1}));Wl.position.y=.18,Wl.userData={interact:"gift"},Ls.add(Wl),o.push(Wl),s.add(Ls);let Z_=[],K_=[new re(.001,-.26),new re(.025,-.23),new re(.1,-.15),new re(.21,-.02),new re(.24,.1),new re(.2,.21),new re(.1,.28),new re(.001,.3)],J_=new xs(K_,24),Xl=[];[[-2.45,-.95,2.28],[2.45,-.95,2.38],[-2.65,1.25,2.2],[2.65,1.25,2.32],[-2.2,-3.1,2.48],[3.85,-.45,2.44]].forEach(([L,H,fe],Re)=>{let Je=new Ht({color:new xe(n.balloons[Re]),roughness:.2,metalness:.08,clearcoat:.78,clearcoatRoughness:.16,sheen:.45}),ht=new J(J_,Je);ht.castShadow=!0,ht.userData={interact:"balloon",idx:Re};let Lt=new J(new vt(.06,.08,.07,12),Wn);Lt.position.set(L,.275,H);let Rt=new gs(new Ft().setFromPoints([new A,new A,new A]),new Ws({color:"#EAE0D2",transparent:!0,opacity:.65}));s.add(Lt,Rt,ht),o.push(ht),Xl.push({mesh:ht,mat:Je,line:Rt,anchor:new A(L,.31,H),restY:fe,pos:new A(L,fe,H),vel:new A,phase:Re*1.13})});let Yu=[],ta=new jt(.15,.16,3,2);ta.translate(.075,0,0);let Zu=ta.attributes.position;for(let L=0;L<Zu.count;L++)Zu.setZ(L,Math.sin(Zu.getX(L)*16)*.015);ta.computeVertexNormals();let Ku=["#F9DCE2","#F7E0B8","#E9D6F4","#FFF2E6"].map(L=>new at({map:g,color:new xe(L),emissive:new xe(L),emissiveIntensity:.24,transparent:!0,alphaTest:.04,side:Bt,roughness:.4})),V1=Ku[0],$_=new vt(.0014,8e-4,.056,4),j_=new Wt(.0032,6,6),Lp=new kt({color:"#F5DFC0"});for(let L=0;L<16;L++){let H=new ot,fe=Ku[L%Ku.length],Re=new J(new Da(.0075,.058,4,6),Z);Re.rotation.x=Math.PI/2,[-1,1].forEach(Jn=>{let Xr=new J($_,Lp);Xr.position.set(Jn*.012,.014,.046),Xr.rotation.set(.95,0,-Jn*.35);let be=new J(j_,Lp);be.position.set(Jn*.022,.03,.068),H.add(Xr,be)});let Je=new J(ta,fe),ht=new J(ta,fe);ht.scale.x=-1,Je.rotation.x=Math.PI/2,ht.rotation.x=Math.PI/2,H.add(Re,Je,ht);let Lt=L<6?"garden":L<11?"pavilion":"terrace",Rt=(r()-.5)*(Lt==="pavilion"?4.8:9),tn=Lt==="pavilion"?1.55+r()*1.4:.9+r()*2.2,nn=Lt==="garden"?5.5+r()*6.5:Lt==="pavilion"?-2.8+r()*5.6:-5-r()*5.5;H.position.set(Rt,tn,nn);let Cn=.85+r()*.52;H.scale.setScalar(Cn),s.add(H),Yu.push({group:H,wL:ht,wR:Je,home:new A(Rt,tn,nn),phase:r()*Math.PI*2,speed:.55+r()*.55,flapHz:7+r()*3,radius:1+r()*1.4,finaleSlot:L})}let Q_=new vt(.2,.14,.42,10,1,!0),Ju=new at({color:new xe(n.lanternColor),emissive:new xe(n.lanternColor),emissiveIntensity:1.15,roughness:.7,transparent:!0,opacity:.94,side:Bt}),ex=new at({color:"#4A3122",roughness:.8}),Dp=new bn({map:w,color:new xe(n.lanternColor),transparent:!0,opacity:.18,depthWrite:!1,blending:rn}),Np=new bn({map:w,color:new xe(n.lanternColor),transparent:!0,opacity:.26,depthWrite:!1,blending:rn}),Fs=[];function Fp(L,H,fe,Re=!1){let Je=new ot,ht=new J(Q_,Ju),Lt=new J(new _n(.14,.012,6,12),ex);Lt.rotation.x=Math.PI/2,Lt.position.y=-.2;let Rt=new zn(Re?Dp:Np);Rt.scale.set(Re?.72:.92,Re?.72:.92,1),Je.add(ht,Lt,Rt),Je.position.set(L,H,fe);let tn=Re?.75+r()*.55:.95+r()*.3;if(Je.scale.setScalar(tn),s.add(Je),Fs.push({group:Je,halo:Rt,isAmbient:Re,vx:(r()-.5)*.22,vy:Re?.25+r()*.28:.68+r()*.32,vz:Re?(r()-.5)*.14:-.28-r()*.2,phase:r()*Math.PI*2,baseY:H}),!Re&&Fs.length>44){let nn=Fs.findIndex(Cn=>!Cn.isAmbient);nn!==-1&&(s.remove(Fs[nn].group),Fs.splice(nn,1))}}for(let L=0;L<22;L++)Fp((r()-.5)*32,1.5+r()*16,-12-r()*24,!0);let ql=220,Yl=new Float32Array(ql*3),Up=new Float32Array(ql),Bp=new Float32Array(ql);for(let L=0;L<ql;L++)Yl[L*3]=(r()-.5)*24,Yl[L*3+1]=.4+r()*4.8,Yl[L*3+2]=-12+r()*26,Up[L]=r(),Bp[L]=.65+r()*1.1;let Zl=new Ft;Zl.setAttribute("position",new Ot(Yl,3)),Zl.setAttribute("aPhase",new Ot(Up,1)),Zl.setAttribute("aScale",new Ot(Bp,1));let Gr=Yg(n,w),Op=new oi(Zl,Gr);Op.frustumCulled=!1,s.add(Op);let Fe={presetId:t,candlesLit:!0,litFactor:1,dimTarget:0,dimFactor:0,cakeCut:!1,cutting:!1,cutStartMs:0,breathLean:0,envOpen:!1,envFactor:0,giftOpen:!1,giftFactor:0,mbBoost:0,jarBurst:0,bfFinale:!1,bfAttractPos:new A,bfAttractTimer:0,touchPos:new A(0,1.5,4),touchStrength:0},Vr={color:new xe},na=new A,Hp=new A,$u=new A,kp=new A,Wr=new A(0,7.6,-18);function _t(L,H,fe){Vr.color.set(H),L.lerp(Vr.color,fe)}function zp(L,H){_t(p.uniforms.uZenith.value,L.skyZenith,H),_t(p.uniforms.uMid.value,L.skyMid,H),_t(p.uniforms.uHorizon.value,L.skyHorizon,H),_t(p.uniforms.uMoonTint.value,L.moonCore,H),_t(s.fog.color,L.fogColor,H),_t(T.uniforms.uColor.value,L.mistColor,H),_t(ye.uniforms.uDeep.value,L.pondDeep,H),_t(ye.uniforms.uReflect.value,L.pondReflect,H),_t(Gr.uniforms.uColor.value,L.fireflyColor,H),_t(C.color,L.moonCore,H),_t(C.emissive,L.moonCore,H),_t(N.color,L.moonTint,H),_t(R.color,L.hemiSky,H),_t(R.groundColor,L.hemiGround,H),_t(U.color,L.moonLightColor,H),_t(Is.color,L.candleColor,H),Pe.userData.pathLight&&_t(Pe.userData.pathLight.color,L.candleColor,H),_t(Z.color,L.pavilionFrame,H),_t(Wn.color,L.pavilionTrim,H),_t(sr.color,L.pavilionGlass,H),_t(wi.color,L.floorTint,H),_t(wt.color,L.tableTint,H),_t(qt.color,L.runnerColor,H),_t(Ke.color,L.curtainColor,H),_t(Ke.sheenColor,L.cakeFoil,H),_t(Oe.color,L.pathStone,H),_t(ae.color,L.pathStone,H),Vr.color.set(L.fogColor).lerp(ze.set(L.skyHorizon),.45),ne.color.lerp(Vr.color,H),_t(ue.color,L.stemColor,H),_t(Ne.color,L.stemColor,H),Vr.color.set(L.stemColor).multiplyScalar(.95),ir.color.lerp(Vr.color,H),_t(xi.color,L.cakeTier1,H),_t(Kn.color,L.cakeTier2,H),_t(It.color,L.cakeAccent,H),_t(On.color,L.cakeFoil,H),_t(Ns.color,L.cakeFoil,H),_t(Ns.emissive,L.cakeFoil,H),_t(Vl.color,L.cakeFoil,H),_t(Pu.color,L.envelopeColor,H),_t(vp.color,L.waxSeal,H),_t(Du.color,L.giftColor,H),_t(kr.color,L.giftRibbon,H),_t(pt.emissive,L.lanternColor,H),_t(Ju.color,L.lanternColor,H),_t(Ju.emissive,L.lanternColor,H),_t(Dp.color,L.lanternColor,H),_t(Np.color,L.lanternColor,H),_t(P.emissive,L.candleColor,H),_t(Se.emissive,L.cakeAccent,H),_t(Lu.color,L.fireflyColor,H),_t(Lu.emissive,L.fireflyColor,H),_t(Ul.color,L.fireflyColor,H)}function tx(L,H=!1){let fe=mi[L];if(!fe)return;Fe.presetId=L;for(let Rt=0;Rt<Ce;Rt++)I.setColorAt(Rt,new xe(fe.tulips[ve[Rt]]));I.instanceColor.needsUpdate=!0,Vu.color.set(fe.tulips[1]),Vu.emissive.set(fe.tulips[1]),Z_.forEach((Rt,tn)=>Rt.color.set(fe.tulips[tn])),Xl.forEach((Rt,tn)=>Rt.mat.color.set(fe.balloons[tn]));let Re=new xe(fe.groundColor),Je=new xe(fe.groundAlt),ht=new xe(fe.fogColor),Lt=pe.attributes.color;for(let Rt=0;Rt<Lt.count;Rt++){let tn=de.getX(Rt),nn=de.getZ(Rt),Cn=$e.clamp((Math.sin(tn*.45)*Math.cos(nn*.45)+1)*.5,0,1),Jn=$e.smoothstep(Math.hypot(tn,nn),20,52);ze.copy(Re).lerp(Je,Cn).lerp(ht,Jn),Lt.setXYZ(Rt,ze.r,ze.g,ze.b)}Lt.needsUpdate=!0,H&&zp(fe,1)}function nx(L,H){i.value=L,p.uniforms.uTime.value=L,T.uniforms.uTime.value=L,ye.uniforms.uTime.value=L,Gr.uniforms.uTime.value=L,Gr.uniforms.uTouchPos.value.copy(Fe.touchPos),Gr.uniforms.uTouchStrength.value=Fe.touchStrength,Fe.touchStrength=Math.max(0,Fe.touchStrength-H*.85),Fe.bfAttractTimer>0&&(Fe.bfAttractTimer=Math.max(0,Fe.bfAttractTimer-H));let fe=mi[Fe.presetId],Re=1-Math.exp(-3.4*H);zp(fe,Re),Ge.forEach(be=>{be.group.position.y=be.baseY+Math.sin(L*1.4+be.phase)*.008,be.group.rotation.y=Math.sin(L*.35+be.phase)*.08}),k.forEach(be=>{if(be.age<1.8){be.age+=H;let lt=be.age/1.8,Jt=.08+lt*be.speed;be.sprite.position.set(be.originX+Math.cos(be.angle)*Jt,.08+Math.sin(lt*Math.PI)*.22,be.originZ+Math.sin(be.angle)*Jt),be.sprite.material.opacity=Math.sin(lt*Math.PI)*.88}else be.sprite.material.opacity=0});let Je=.5+.5*Math.cos(L*.72);F.scale.setScalar(11+Je*1.4),N.opacity=.2+Je*.06,Fe.dimFactor+=(Fe.dimTarget-Fe.dimFactor)*(1-Math.exp(-3.2*H));let ht=$e.clamp(1-Fe.dimFactor*.82,.14,1.24),Lt=$e.clamp(1-Fe.dimFactor*.65,.3,1.22),Rt=Fe.candlesLit?1:0;Fe.litFactor+=(Rt-Fe.litFactor)*(1-Math.exp(-5*H));let tn=.92+Math.sin(L*11.3)*.05+Math.cos(L*19.7)*.03;Is.intensity=fe.candleIntensity*(Fe.dimFactor>.2?.82:1)*Fe.litFactor*tn,U.intensity=$e.lerp(fe.moonLightIntensity*1.42,fe.moonLightIntensity,Fe.litFactor)*Lt,R.intensity=$e.lerp(fe.hemiIntensity*1.18,fe.hemiIntensity,Fe.litFactor)*ht,Pe.userData.pathLight&&(Pe.userData.pathLight.intensity=3.2*$e.clamp(1-Fe.dimFactor*.88,.12,1.2)),pt.emissiveIntensity=$e.clamp(.95*ht,.14,1.25),Fe.breathLean=Math.max(0,Fe.breathLean-H*1.4);let nn=Math.sin(L*1.15)*.02+Fe.breathLean*.14;if(Mp.forEach(be=>{be.uniforms.uTime.value=L,be.uniforms.uLit.value=Fe.litFactor,be.uniforms.uWindLean.value=nn}),Cu.forEach(be=>{if(be.age<2.4){be.age+=H;let lt=be.age/2.4;be.sprite.position.y=be.baseY+lt*.48,be.sprite.position.x=be.baseX+Math.sin(L*2.5+be.baseZ*10)*.04*lt,be.sprite.scale.setScalar(.06+lt*.24),be.sprite.material.opacity=(1-lt)*.42}else be.sprite.material.opacity=0}),Fe.cutting){let be=Math.max(0,(performance.now()-Fe.cutStartMs)/1e3);if(Hn.visible=!1,bi.visible=!0,ln.visible=!0,Ri.visible=!0,be<.9){let lt=be/.9,Jt=lt*lt*(3-2*lt);Ri.position.set(.06,$e.lerp(.88,.22,Jt),.24),Ri.rotation.set(.18,.32,0),ln.position.set(0,0,0),ln.rotation.y=0,ln.scale.setScalar(1)}else if(be<2.1){let lt=(be-.9)/1.2,Jt=lt*lt*(3-2*lt),gn=$e.lerp(0,-.1,Jt),kn=Math.sin(lt*Math.PI)*.14+$e.lerp(0,-.088,Jt),ni=$e.lerp(0,.52,Jt);ln.position.set(gn,kn,ni),ln.rotation.y=Jt*.85,ln.scale.setScalar($e.lerp(1,.78,Jt)),Ri.position.set(gn+.18,kn+.15,ni+.18),Ri.rotation.set(.05,.22,0)}else if(be<2.65){let lt=(be-2.1)/.55,Jt=lt*lt*(3-2*lt);ln.position.set(-.1,-.088,.52),ln.rotation.y=.85,ln.scale.setScalar(.78),Ri.position.set($e.lerp(.08,.42,Jt),$e.lerp(.03,.08,Jt),$e.lerp(.66,.72,Jt)),Ri.rotation.set(0,.65,-.06)}else ln.position.set(-.1,-.088,.52),ln.rotation.y=.85,ln.scale.setScalar(.78),Ri.visible=!1,Fe.cutting=!1}je.forEach((be,lt)=>{be.rotation.x=Math.sin(L*.85+lt*1.3)*.045}),ft.forEach(be=>{be.rotation.z=Math.sin(L*.9+be.userData.phase)*.045,be.rotation.x=Math.cos(L*.72+be.userData.phase)*.03});let Cn=Fe.envOpen?1:0;Fe.envFactor+=(Cn-Fe.envFactor)*(1-Math.exp(-5*H)),Dl.rotation.x=Fe.envFactor*-2.25,Qo.position.z=Fe.envFactor*-.18,Qo.position.y=.016+Fe.envFactor*.06,Qo.rotation.x=Fe.envFactor*.24;let Jn=Fe.giftOpen?1:0;Fe.giftFactor+=(Jn-Fe.giftFactor)*(1-Math.exp(-4.5*H)),Hl.rotation.x=Fe.giftFactor*-1.95,Fe.mbBoost>0&&(Fe.mbBoost=Math.max(0,Fe.mbBoost-H*1.1));let Xr=Fe.giftFactor>.03;if(Ds.visible=Xr,Xr){Ds.position.y=.03+Fe.giftFactor*.22,Ds.scale.setScalar(.68+Fe.giftFactor*.36);let be=1+Fe.mbBoost*2.4;zl.rotation.x=L*2.1*be,zr.rotation.y=L*.9*be,Ip.forEach((lt,Jt)=>{let gn=lt.ang+L*(.95+Jt%3*.25)*be;lt.mesh.position.set(Math.cos(gn)*lt.rad,lt.y+Math.sin(L*2.2+Jt)*.012,Math.sin(gn)*lt.rad)}),Xu.forEach((lt,Jt)=>{let gn=(L*.38+lt.phase)%1,kn=.06+gn*.08,ni=lt.ang+gn*2.6;lt.sprite.position.set(Math.cos(ni)*kn,.24+gn*.24,Math.sin(ni)*kn),lt.mat.opacity=Math.sin(gn*Math.PI)*.85*Fe.giftFactor;let ii=.032+Math.sin(gn*Math.PI)*.024;lt.sprite.scale.set(ii,ii,1)})}else Xu.forEach(be=>{be.mat.opacity=0});Vl.intensity=(.14+Fe.mbBoost*.16)*Fe.giftFactor,Fe.jarBurst>0&&(Fe.jarBurst=Math.max(0,Fe.jarBurst-H*.42)),Fl.position.y=.365+Math.sin(Fe.jarBurst*Math.PI)*.28,Fl.rotation.z=Fe.jarBurst*.55,Sp.forEach(be=>{let lt=be.userData,Jt=L*lt.speed+lt.angle+Fe.jarBurst*6,gn=Fe.jarBurst>0?Math.sin(Fe.jarBurst*Math.PI)*(.55+lt.burstPhase*.65):0,kn=lt.rad+gn*.42;be.position.set(Math.cos(Jt)*kn,lt.baseY+gn+Math.sin(L*2+lt.angle)*.02,Math.sin(Jt)*kn)}),Ul.intensity=.14+Fe.jarBurst*1.35,Xl.forEach(be=>{let lt=be.anchor.x+Math.sin(L*.72+be.phase)*.22,Jt=be.restY+Math.cos(L*.9+be.phase)*.11,gn=be.anchor.z+Math.cos(L*.65+be.phase)*.18,kn=6.5,ni=.88;be.vel.x=(be.vel.x+(lt-be.pos.x)*kn*H)*Math.pow(ni,H*60),be.vel.y=(be.vel.y+(Jt-be.pos.y)*kn*H)*Math.pow(ni,H*60),be.vel.z=(be.vel.z+(gn-be.pos.z)*kn*H)*Math.pow(ni,H*60),be.pos.addScaledVector(be.vel,H),be.mesh.position.copy(be.pos),be.mesh.rotation.z=-(be.pos.x-be.anchor.x)*.45,be.mesh.rotation.x=(be.pos.z-be.anchor.z)*.45,na.addVectors(be.anchor,be.pos).multiplyScalar(.5),na.x+=Math.sin(L*1.1+be.phase)*.06;let ii=be.line.geometry.attributes.position.array;ii[0]=be.anchor.x,ii[1]=be.anchor.y,ii[2]=be.anchor.z,ii[3]=na.x,ii[4]=na.y,ii[5]=na.z,ii[6]=be.pos.x,ii[7]=be.pos.y-.25,ii[8]=be.pos.z,be.line.geometry.attributes.position.needsUpdate=!0}),Yu.forEach(be=>{let lt=L*be.speed+be.phase,Jt=be.home.x+Math.sin(lt)*be.radius,gn=be.home.y+Math.sin(lt*1.7)*.35,kn=be.home.z+Math.cos(lt*.85)*be.radius;if(Fe.bfFinale&&be.finaleSlot<12){let ar=L*.85+be.finaleSlot/12*Math.PI*2,mx=4.6+be.finaleSlot%3*.9,gx=1.9+be.finaleSlot%2*.7;Jt=Wr.x+Math.cos(ar)*mx,gn=Wr.y+Math.sin(ar*1.5)*gx,kn=Wr.z+Math.sin(ar)*2.2}else if(Fe.bfAttractTimer>0){let ar=L*1.6+be.phase;Jt=Fe.bfAttractPos.x+Math.cos(ar)*.95,gn=Fe.bfAttractPos.y+.35+Math.sin(ar*1.3)*.35,kn=Fe.bfAttractPos.z+Math.sin(ar)*.95}else Fe.touchStrength>.08&&be.group.position.distanceTo(Fe.touchPos)<5&&(Jt=$e.lerp(Jt,Fe.touchPos.x,.55),gn=$e.lerp(gn,Fe.touchPos.y+.25,.55),kn=$e.lerp(kn,Fe.touchPos.z,.55));Hp.set(Jt,gn,kn);let ni=be.group.position;$u.copy(ni),ni.lerp(Hp,1-Math.exp(-(Fe.bfFinale?2.6:1.8)*H)),ni.distanceToSquared($u)>1e-5&&(kp.subVectors(ni,$u).add(ni),be.group.lookAt(kp));let ii=Math.sin(L*be.flapHz*Math.PI*.65+be.phase)*.92;be.wR.rotation.y=ii,be.wL.rotation.y=-ii});for(let be=Fs.length-1;be>=0;be--){let lt=Fs[be];lt.group.position.x+=(lt.vx+Math.sin(L*.5+lt.phase)*.14)*H,lt.group.position.y+=lt.vy*H,lt.group.position.z+=lt.vz*H,lt.group.rotation.z=Math.sin(L*.8+lt.phase)*.08,lt.isAmbient&&lt.group.position.y>26?(lt.group.position.y=1.2,lt.group.position.x=(r()-.5)*32):!lt.isAmbient&&lt.group.position.y>30&&(s.remove(lt.group),Fs.splice(be,1))}}function Gp(){return Fe.candlesLit=!1,Fe.breathLean=0,Cu.forEach((L,H)=>{L.age=H*.06}),!1}function Vp(){return Fe.candlesLit=!0,Fe.breathLean=0,!0}function ix(){return Fe.candlesLit?Gp():Vp()}function sx(L=0){return Fe.dimTarget=$e.clamp(Number(L)||0,-.25,1),Fe.dimTarget}function rx(){if(Fe.cutting||Fe.cakeCut)if(Fe.cakeCut)ln.position.set(0,0,0);else return!1;return Fe.cakeCut=!0,Fe.cutting=!0,Fe.cutStartMs=performance.now(),!0}function ox(){Fe.cakeCut=!1,Fe.cutting=!1,Hn.visible=!0,bi.visible=!1,ln.visible=!1,ln.position.set(0,0,0),ln.rotation.y=0,ln.scale.setScalar(1),Ri.visible=!1}function ax(L){Fe.breathLean=Math.max(0,Math.min(1,Number(L)||0))}function lx(L,H){let fe=Xl[L];fe&&fe.vel.add(H||new A((Math.random()-.5)*2.2,2.2,(Math.random()-.5)*2.2))}function cx(L,H=null){L&&ye.uniforms.uRippleCenter.value.copy(L),ye.uniforms.uRippleTime.value=i.value;let fe=H?H.x-Le.position.x:0,Re=H?H.z-Le.position.z:0;k.forEach(Je=>{Je.originX=$e.clamp(fe,-1.2,1.2),Je.originZ=$e.clamp(Re,-1.2,1.2),Je.age=0})}function hx(L){Fe.bfFinale=!!L}function ux(){Fe.bfFinale=!0;let L=i.value;Yu.forEach(H=>{if(H.finaleSlot<12){let fe=L*.85+H.finaleSlot/12*Math.PI*2,Re=4.6+H.finaleSlot%3*.9,Je=1.9+H.finaleSlot%2*.7;H.group.position.set(Wr.x+Math.cos(fe)*Re,Wr.y+Math.sin(fe*1.5)*Je,Wr.z+Math.sin(fe)*2.2)}})}function dx(L,H=4){L&&(Fe.bfAttractPos.copy(L),Fe.bfAttractTimer=Math.max(.5,H))}function fx(){Fe.mbBoost=1}function px(L,H=1){L&&Fe.touchPos.copy(L),Fe.touchStrength=Math.max(Fe.touchStrength,H)}return{interactive:o,state:Fe,update:nx,setPreset:tx,toggleCandles:ix,extinguishCandles:Gp,relightCandles:Vp,setCeremonyDim:sx,triggerCakeCut:rx,isCakeCut:()=>Fe.cakeCut,resetCakeCut:ox,setBreathLean:ax,toggleEnvelope:()=>Fe.envOpen=!Fe.envOpen,triggerJar:()=>{Fe.jarBurst=1},toggleGift:()=>Fe.giftOpen=!Fe.giftOpen,setGiftOpen:L=>{Fe.giftOpen=!!L},cycleMusicBoxSpin:fx,openAllProps:()=>{Fe.envOpen=!0,Fe.giftOpen=!0,Fe.jarBurst=.85},nudgeBalloon:lx,triggerPondRipple:cx,setButterflyFinale:hx,snapButterfliesToFinale:ux,attractButterfliesToPoint:dx,launchLantern:(L,H,fe)=>Fp(L,H,fe,!1),setTouchPoint:px,setPixelRatioUniform:L=>{Gr.uniforms.uPixelRatio.value=L},catAnchorPoints:s1,createHeroTulipBouquet:gt,glowTex:w,sparkleTex:M,getGroundY:o1}}var s1,Kg=Zt(()=>{xn();Lf();Pf();hu();Df();s1={garden:new A(.35,0,6.4),pond:new A(-1.32,0,8.35),entrance:new A(-.68,.24,3.25),table:new A(.42,.24,1.18),tableSide:new A(.42,.24,1.18),cake:new A(-.42,.24,1.08),starmap:new A(1.55,.24,-2.55),lectern:new A(1.55,.24,-2.55),terrace:new A(.52,.24,-7.65)}});function Jg(){let s=null,e=null,t=null,n=!1,i=!1,r=null,o=0,a=!1,l=[[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,659.25,783.99,1046.5,987.77,880,783.99,659.25,587.33],[392,493.88,587.33,783.99,659.25,587.33,493.88,523.25,440,523.25,659.25,880,783.99,659.25,587.33,493.88],[659.25,783.99,880,783.99,1046.5,880,783.99,659.25,587.33,659.25,783.99,659.25,523.25,587.33,659.25,523.25]],c=0;function h(){if(s)return s;let N=window.AudioContext||window.webkitAudioContext;return N?(s=new N,e=s.createGain(),e.gain.value=1e-4,e.connect(s.destination),t=s.createGain(),t.gain.value=.14,t.connect(e),s):null}function u(){if(!s||i)return;i=!0;let N=s.createBiquadFilter();N.type="lowpass",N.frequency.value=420,N.connect(t),[174.61,220,261.63,329.63].forEach((F,R)=>{let U=s.createOscillator(),G=s.createGain();U.type=R%2===0?"sine":"triangle",U.frequency.value=F,U.detune.value=(R-1.5)*4,G.gain.value=R===0?.22:.1,U.connect(G),G.connect(N),U.start()})}function d(){r&&(clearInterval(r),r=null)}function f(N){if(!n||!s)return;let F=s.currentTime,R=s.createOscillator(),U=s.createOscillator(),G=s.createGain(),z=s.createGain();R.type="sine",U.type="triangle",R.frequency.setValueAtTime(N,F),U.frequency.setValueAtTime(N*2,F),G.gain.setValueAtTime(1e-4,F),G.gain.exponentialRampToValueAtTime(.11,F+.01),G.gain.exponentialRampToValueAtTime(1e-4,F+1.55),z.gain.setValueAtTime(1e-4,F),z.gain.exponentialRampToValueAtTime(.025,F+.008),z.gain.exponentialRampToValueAtTime(1e-4,F+.65),R.connect(G),G.connect(e),U.connect(z),z.connect(e),R.start(F),U.start(F),R.stop(F+1.6),U.stop(F+.7)}function m(){return l[c]||l[0]}function x(){if(d(),!n||!a)return;let N=m();f(N[o%N.length]),o++,r=setInterval(()=>{if(!n||!a||document.hidden)return;let F=m();f(F[o%F.length]),o++},520)}function g(N){return c=((Number(N)||0)%l.length+l.length)%l.length,o=0,a&&n&&x(),c}function _(N){a=!!N,a?n&&x():d()}function E(N){if(h(),!s)return!1;s.state==="suspended"&&s.resume().catch(()=>{}),n=!!N,n?(u(),a&&x()):d();let F=s.currentTime;return e.gain.cancelScheduledValues(F),e.gain.setValueAtTime(Math.max(1e-4,e.gain.value),F),e.gain.exponentialRampToValueAtTime(n?.55:1e-4,F+.35),n}function w(){return E(!0)}function M(){return E(!n)}function S(N=587.33){if(!n||!s)return;let F=s.currentTime,R=s.createOscillator(),U=s.createGain();R.type="sine",R.frequency.setValueAtTime(N,F),U.gain.setValueAtTime(1e-4,F),U.gain.exponentialRampToValueAtTime(.16,F+.015),U.gain.exponentialRampToValueAtTime(1e-4,F+1.35),R.connect(U),U.connect(e),R.start(F),R.stop(F+1.45)}function v(){!n||!s||[0,.14].forEach((N,F)=>{let R=s.currentTime+N,U=s.createOscillator(),G=s.createGain();U.type="sine",U.frequency.setValueAtTime(F===0?1560:1960,R),U.frequency.exponentialRampToValueAtTime(F===0?2120:2460,R+.09),G.gain.setValueAtTime(1e-4,R),G.gain.exponentialRampToValueAtTime(.1,R+.015),G.gain.exponentialRampToValueAtTime(1e-4,R+.13),U.connect(G),G.connect(e),U.start(R),U.stop(R+.15)})}function p(){if(!n||!s)return;let N=s.currentTime,F=Math.floor(s.sampleRate*.7),R=s.createBuffer(1,F,s.sampleRate),U=R.getChannelData(0);for(let j=0;j<F;j++)U[j]=(Math.random()*2-1)*.45;let G=s.createBufferSource();G.buffer=R;let z=s.createBiquadFilter();z.type="bandpass",z.Q.value=1.6,z.frequency.setValueAtTime(900,N),z.frequency.exponentialRampToValueAtTime(220,N+.65);let ne=s.createGain();ne.gain.setValueAtTime(1e-4,N),ne.gain.exponentialRampToValueAtTime(.24,N+.08),ne.gain.exponentialRampToValueAtTime(1e-4,N+.68),G.connect(z),z.connect(ne),ne.connect(e),G.start(N),G.stop(N+.7)}function y(){!n||!s||[349.23,440,523.25,659.25].forEach((N,F)=>{setTimeout(()=>S(N),F*75)})}function D(N=0){if(!n||!s)return;let F=[659.25,783.99,880,1046.5,1174.66,1318.51],R=F[Math.abs(Math.floor(N))%F.length],U=s.currentTime,G=s.createOscillator(),z=s.createGain();G.type="sine",G.frequency.setValueAtTime(R,U),z.gain.setValueAtTime(1e-4,U),z.gain.exponentialRampToValueAtTime(.065,U+.008),z.gain.exponentialRampToValueAtTime(1e-4,U+.72),G.connect(z),z.connect(e),G.start(U),G.stop(U+.75)}function C(){if(!n||!s)return;let N=s.currentTime,F=s.createOscillator(),R=s.createGain();F.type="triangle",F.frequency.setValueAtTime(1480,N),F.frequency.exponentialRampToValueAtTime(980,N+.12),R.gain.setValueAtTime(1e-4,N),R.gain.exponentialRampToValueAtTime(.09,N+.01),R.gain.exponentialRampToValueAtTime(1e-4,N+.34),F.connect(R),R.connect(e),F.start(N),F.stop(N+.36),setTimeout(()=>S(523.25),90),setTimeout(()=>S(659.25),180)}function B(N=!1){if(!n||!s)return;let F=s.currentTime,R=s.createOscillator(),U=s.createGain();R.type="sine",R.frequency.setValueAtTime(N?140:118,F),R.frequency.exponentialRampToValueAtTime(34,F+(N?.52:.34)),U.gain.setValueAtTime(1e-4,F),U.gain.exponentialRampToValueAtTime(N?.28:.18,F+.015),U.gain.exponentialRampToValueAtTime(1e-4,F+(N?.56:.38)),R.connect(U),U.connect(e),R.start(F),R.stop(F+.6);let G=N?.85:.52,z=Math.floor(s.sampleRate*G),ne=s.createBuffer(1,z,s.sampleRate),j=ne.getChannelData(0);for(let ke=0;ke<z;ke++)j[ke]=(Math.random()*2-1)*Math.exp(-ke/(z*.32));let pe=s.createBufferSource();pe.buffer=ne;let de=s.createBiquadFilter();de.type="bandpass",de.frequency.value=N?1850:1400,de.Q.value=.8;let Ee=s.createGain();Ee.gain.value=N?.16:.09,pe.connect(de),de.connect(Ee),Ee.connect(e),pe.start(F),N&&[523.25,659.25,783.99,1046.5,1318.51].forEach((ke,se)=>{setTimeout(()=>S(ke),110+se*95)})}return document.addEventListener("visibilitychange",()=>{s&&(document.hidden?(d(),s.state==="running"&&s.suspend().catch(()=>{})):n&&(s.state==="suspended"&&s.resume().catch(()=>{}),a&&x()))}),{enable:w,toggle:M,isEnabled:()=>n,playChime:S,playWhoosh:p,playLanternArp:y,playBirdChirp:v,playMusicBox:_,setMusicBoxMelody:g,getMusicBoxMelody:()=>c,playFireworkBurst:B,playSliceSound:C,playStarSparkle:D}}function $g({onIntensity:s,onBlowComplete:e,onDenied:t}){let n=null,i=null,r=0,o=!1,a=!1,l=0,c=0;function h(){if(o=!1,a=!1,l=0,r&&(cancelAnimationFrame(r),r=0),n&&(n.getTracks().forEach(d=>{try{d.stop()}catch{}}),n=null),i){try{i.close().catch(()=>{})}catch{}i=null}s&&s(0)}async function u(){if(o||a)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return t&&t(),!1;a=!0;try{if(n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}),!a)return h(),!1;let d=window.AudioContext||window.webkitAudioContext;i=new d,i.state==="suspended"&&await i.resume().catch(()=>{});let f=i.createMediaStreamSource(n),m=i.createAnalyser();m.fftSize=256,m.smoothingTimeConstant=.65,f.connect(m);let x=new Uint8Array(m.frequencyBinCount);o=!0,a=!1,l=0,c=performance.now();let g=_=>{if(!o)return;let E=Math.min(.05,Math.max(.001,(_-c)/1e3));c=_,m.getByteFrequencyData(x);let w=0,M=Math.min(48,x.length);for(let p=2;p<M;p++)w+=x[p];let S=w/Math.max(1,M-2),v=Math.min(1,Math.max(0,(S-24)/110));if(s&&s(v),v>.28){if(l+=E,l>=.65){h(),e&&e();return}}else l=Math.max(0,l-E*.6);r=requestAnimationFrame(g)};return r=requestAnimationFrame(g),!0}catch{return h(),t&&t(),!1}}return document.addEventListener("visibilitychange",()=>{document.hidden&&(o||a)&&h()}),{start:u,stop:h,isActive:()=>o}}var jg=Zt(()=>{});function Qg(s){let e=new Map,t=new Map,n=s.clone();return e_(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function e_(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)e_(s.children[n],e.children[n],t)}var t_=Zt(()=>{});function l1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function mn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function u1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:es})),s.DefaultMaterial}function Or(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function rs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function d1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function f1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function p1(s){let e,t=s.extensions&&s.extensions[Ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uf(t.attributes):e=s.indices+":"+Uf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Uf(s.targets[n]);return e}function Uf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ap(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function m1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function _1(s,e,t){let n=e.attributes,i=new Ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let h=ap(Yo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,l=new A;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=ap(Yo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new li;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function r_(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=op[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ct.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),rs(s,e),_1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?d1(s,e.targets,t):s})}var er,Ut,Bf,Of,Hf,kf,zf,Gf,Vf,Wf,Xf,qf,Yf,Zf,Kf,Jf,$f,jf,Qf,pu,ep,o_,Sl,n_,tp,np,ip,sp,mu,c1,rp,Di,Yo,i_,s_,Nf,op,Qs,h1,Ff,g1,lp,gu=Zt(()=>{xn();Lf();t_();er=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new pu(t,Ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new pu(t,Ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ep(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ss.extractUrlBase(e);o=Ss.resolveURL(c,this.path)}else o=Ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new br(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===o_){try{o[Ut.KHR_BINARY_GLTF]=new tp(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ut.KHR_MATERIALS_UNLIT:o[u]=new Of;break;case Ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new np(r,this.dracoLoader);break;case Ut.KHR_TEXTURE_TRANSFORM:o[u]=new ip;break;case Ut.KHR_MESH_QUANTIZATION:o[u]=new sp;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};Ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bf=class{constructor(e){this.parser=e,this.name=Ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Xn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Cr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gn(h),c.distance=u;break;case"spot":c=new ja(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),rs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Of=class{constructor(){this.name=Ut.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let i=[];e.color=new xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(i)}},Hf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},kf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(r,r)}return Promise.all(i)}},zf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Gf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Wf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Xf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},qf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(r[0],r[1],r[2],Xn),Promise.all(i)}},Yf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_IOR}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(i)}},Kf=class{constructor(e){this.parser=e,this.name=Ut.EXT_MATERIALS_BUMP}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Jf=class{constructor(e){this.parser=e,this.name=Ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return mn(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},$f=class{constructor(e){this.parser=e,this.name=Ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},jf=class{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Qf=class{constructor(e){this.parser=e,this.name=Ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},pu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},ep=class{constructor(e){this.name=Ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Di.TRIANGLES&&c.mode!==Di.TRIANGLE_STRIP&&c.mode!==Di.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let x=new yt,g=new A,_=new bt,E=new A(1,1,1),w=new ci(m.geometry,m.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,S),l.SCALE&&E.fromBufferAttribute(l.SCALE,S),w.setMatrixAt(S,x.compose(g,_,E));let M=null;for(let S in l)if(S==="_COLOR_0"){let v=l[S];w.instanceColor=new ms(v.array,v.itemSize,v.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(M===null){let p=w.geometry;M=new Ft,M.name=p.name;for(let y in p.attributes)M.setAttribute(y,p.attributes[y]);for(let y in p.morphAttributes)M.morphAttributes[y]=p.morphAttributes[y];p.index!==null&&M.setIndex(p.index),M.morphTargetsRelative=p.morphTargetsRelative;for(let y of p.groups)M.addGroup(y.start,y.count,y.materialIndex);p.boundingBox!==null&&(M.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(M.boundingSphere=p.boundingSphere.clone()),M.drawRange.start=p.drawRange.start,M.drawRange.count=p.drawRange.count,M.userData=Object.assign({},p.userData),w.geometry=M}let v=l[S];M.setAttribute(S,new ms(v.array,v.itemSize,v.normalized))}an.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},o_="glTF",Sl=12,n_={JSON:1313821514,BIN:5130562},tp=class{constructor(e){this.name=Ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Sl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==o_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Sl,r=new DataView(e,Sl),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===n_.JSON){let c=new Uint8Array(e,Sl+o,a);this.content=n.decode(c)}else if(l===n_.BIN){let c=Sl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},np=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=op[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=op[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Yo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(f)},a,c,Xn,d)})})}},ip=class{constructor(){this.name=Ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},sp=class{constructor(){this.name=Ut.KHR_MESH_QUANTIZATION}},mu=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,x=m-c,g=-2*f+3*d,_=f-d,E=1-g,w=_-d+u;for(let M=0;M!==a;M++){let S=o[x+M+a],v=o[x+M+l]*h,p=o[m+M+a],y=o[m+M]*h;r[M]=E*S+w*v+g*p+_*y}return r}},c1=new bt,rp=class extends mu{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return c1.fromArray(r).normalize().toArray(r),r}},Di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},i_={9728:hn,9729:un,9984:Do,9985:lh,9986:cl,9987:Gi},s_={33071:ai,33648:fo,10497:cn},Nf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},op={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h1={CUBICSPLINE:void 0,LINEAR:_r,STEP:gr},Ff={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};g1=new yt,lp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Rr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new br(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Or(r,a,i),rs(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ss.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Nf[i.type],a=Yo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ot(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Nf[i.type],c=Yo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let _=Math.floor(d/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,w=t.cache.get(E);w||(x=new c(a,_*f,i.count*f/h),w=new Mr(x,f/h),t.cache.add(E,w)),g=new zs(w,l,d%f/h,m)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),g=new Ot(x,l,m);if(i.sparse!==void 0){let _=Nf.SCALAR,E=Yo[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,S=new E(o[1],w,i.sparse.count*_),v=new c(o[2],M,i.sparse.count*l);a!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let p=0,y=S.length;p<y;p++){let D=S[p];if(g.setX(D,v[p*l]),l>=2&&g.setY(D,v[p*l+1]),l>=3&&g.setZ(D,v[p*l+2]),l>=4&&g.setW(D,v[p*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=i_[d.magFilter]||un,h.minFilter=i_[d.minFilter]||Gi,h.wrapS=s_[d.wrapS]||cn,h.wrapT=s_[d.wrapT]||cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hn&&h.minFilter!==un,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let _=new In(g);_.needsUpdate=!0,f(_)}),t.load(Ss.resolveURL(d,r.path),x,void 0,m)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),rs(d,o),d.userData.mimeType=o.mimeType||m1(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new hi,Qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ws,Qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return at}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ut.KHR_MATERIALS_UNLIT]){let u=i[Ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Xn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Bt);let h=r.alphaMode||Ff.OPAQUE;if(h===Ff.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ff.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==kt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==kt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==kt){let u=r.emissiveFactor;a.emissive=new xe().setRGB(u[0],u[1],u[2],Xn)}return r.emissiveTexture!==void 0&&o!==kt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),rs(u,r),t.associations.set(u,{materials:e}),r.extensions&&Or(i,u,r),u})}createUniqueName(e){let t=sn.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return r_(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=p1(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Ut.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=r_(new Ft,c,t),c.mode===Di.TRIANGLE_STRIP?d=d.then(f=>If(f,gl)):c.mode===Di.TRIANGLE_FAN&&(d=d.then(f=>If(f,Fo))),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?u1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],_,E=c[f];if(g.mode===Di.TRIANGLES||g.mode===Di.TRIANGLE_STRIP||g.mode===Di.TRIANGLE_FAN||g.mode===void 0){let w=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");w&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=w&&M?new ba(x,E):new J(x,E),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(g.mode===Di.LINES)_=new Aa(x,E);else if(g.mode===Di.LINE_STRIP)_=new gs(x,E);else if(g.mode===Di.LINE_LOOP)_=new Ca(x,E);else if(g.mode===Di.POINTS)_=new oi(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(_.geometry.morphAttributes).length>0&&f1(_,r),_.name=t.createUniqueName(r.name||"mesh_"+e),rs(_,r),g.extensions&&Or(i,_,g),t.assignFinalMaterial(_),u.push(_)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Or(i,u[0],r),u[0];let d=new ot;r.extensions&&Or(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pn($e.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ts(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new yt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ra(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,_=i.parameters!==void 0?i.parameters[m.input]:m.input,E=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",E)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],_=[];for(let w=0,M=d.length;w<M;w++){let S=d[w],v=f[w],p=m[w],y=x[w],D=g[w];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,v,p,y,D);if(C)for(let B=0;B<C.length;B++)_.push(C[B])}let E=new wr(r,void 0,_);return rs(E,i),E})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,g1)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new A().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new To:c.length>1?h=new ot:c.length===1?h=c[0]:h=new an,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),rs(h,r),r.extensions&&Or(n,h,r),r.matrix!==void 0){let u=new yt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ot;n.name&&(r.name=i.createUniqueName(n.name)),rs(r,n),n.extensions&&Or(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Qg(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Qn||d instanceof In)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Qs[r.path]===Qs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Qs[r.path]){case Qs.weights:h=Ms;break;case Qs.rotation:h=Es;break;case Qs.translation:case Qs.scale:h=qs;break;default:n.itemSize===1?h=Ms:h=qs;break}let u=i.interpolation!==void 0?h1[i.interpolation]:_r,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let x=new h(l[f]+"."+Qs[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ap(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Es?rp:mu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function a_({scene:s,preset:e,createHeroTulipBouquet:t,maxAnisotropy:n=4}){let i=new er,r=Math.min(Math.max(1,n),8),o=new A(2.75,1.08,-2.85),a=1.8,l={loaded:!1,loadedCount:0,chandelierPivot:null,chandelierLight:null,dimTarget:0,dimCurrent:0,flameMats:[]},c=new xe;function h(M){M.traverse(S=>{if(!S.isMesh)return;S.castShadow=!0,S.receiveShadow=!0;let v=Array.isArray(S.material)?S.material:[S.material];for(let p of v)p.map&&(p.map.anisotropy=r),p.normalMap&&(p.normalMap.anisotropy=r),p.roughnessMap&&(p.roughnessMap.anisotropy=r)})}function u(M,S){let v=new ot,p=M;p.updateMatrixWorld(!0);let y=new Ln().setFromObject(p),D=new A,C=new A;y.getSize(D),y.getCenter(C);let B=S/Math.max(.001,D.y);return p.scale.setScalar(B),p.position.set(-C.x*B,-y.min.y*B,-C.z*B),v.add(p),v.updateMatrixWorld(!0),{wrapper:v,topY:D.y*B}}function d(M,S){let v=new ot,p=M;p.updateMatrixWorld(!0);let y=new Ln().setFromObject(p),D=new A,C=new A;y.getSize(D),y.getCenter(C);let B=Math.max(D.x,D.z,.001),N=S/B;return p.scale.setScalar(N),p.position.set(-C.x*N,-y.max.y*N,-C.z*N),v.add(p),v.updateMatrixWorld(!0),{wrapper:v,height:D.y*N,radius:B*N*.42}}let f=i.loadAsync("world-assets/models/chandelier/Chandelier_02_1k.gltf").then(M=>{h(M.scene);let{wrapper:S,height:v,radius:p}=d(M.scene,1.45),y=new ot;y.position.set(0,5.12,0);let D=new J(new vt(.014,.014,.84,8),new at({color:e.pavilionTrim,metalness:.82,roughness:.26}));D.position.y=.42,y.add(D,S);let C=new jt(.042,.072),B=Math.min(.56,Math.max(.32,p*.85)),N=-v*.62;for(let R=0;R<6;R++){let U=R/6*Math.PI*2,G=uu();G.uniforms.uSeed.value=3.1+R*1.1;let z=new J(C,G);z.position.set(Math.cos(U)*B,N,Math.sin(U)*B);let ne=z.clone();ne.rotation.y=Math.PI/2,y.add(z,ne),l.flameMats.push(G)}let F=new Gn(e.candleColor,1.8,10.5,1.6);F.position.set(0,-v-.08,0),y.add(F),s.add(y),l.chandelierPivot=y,l.chandelierLight=F,l.loadedCount++}),m=i.loadAsync("world-assets/models/vase/antique_ceramic_vase_01_1k.gltf").then(M=>{h(M.scene),[{pos:[-2.25,.68,4.35],height:.56,tulips:5,bouquetScale:.72},{pos:[2.25,.68,4.35],height:.56,tulips:5,bouquetScale:.72},{pos:[-1.05,1.028,-.26],height:.3,tulips:3,bouquetScale:.48}].forEach((v,p)=>{let y=M.scene.clone(!0),{wrapper:D,topY:C}=u(y,v.height);if(D.position.set(v.pos[0],v.pos[1],v.pos[2]),D.rotation.y=p*1.1,t){let B=t(v.tulips,e.tulips);B.scale.setScalar(v.bouquetScale),B.position.y=Math.max(.05,C*.56),D.add(B)}s.add(D)}),l.loadedCount++}),x=i.loadAsync("world-assets/models/console/ClassicConsole_01_1k.gltf").then(M=>{h(M.scene);let{wrapper:S,topY:v}=u(M.scene,.84);S.position.set(2.75,.24,-2.85),S.rotation.y=-.55,s.add(S),o.set(2.75,.24+v,-2.85),l.loadedCount++}),g=Promise.allSettled([f,m,x]).then(M=>(l.loaded=l.loadedCount>0,M.forEach((S,v)=>{S.status==="rejected"&&console.warn(`Decor model ${v} skipped:`,S.reason?.message||S.reason)}),l));function _(M,S=1){l.chandelierLight&&(c.set(M.candleColor),l.chandelierLight.color.lerp(c,S))}function E(M=0){l.dimTarget=$e.clamp(Number(M)||0,-.25,1)}function w(M,S=.016){l.chandelierPivot&&(l.chandelierPivot.rotation.z=Math.sin(M*.52)*.018,l.chandelierPivot.rotation.x=Math.cos(M*.41)*.012),l.dimCurrent+=(l.dimTarget-l.dimCurrent)*(1-Math.exp(-3.2*Math.max(.001,S)));let v=$e.clamp(1-l.dimCurrent*.85,.14,1.25);l.chandelierLight&&(l.chandelierLight.intensity=a*v);let p=Math.sin(M*1.15)*.016,y=$e.clamp(1-l.dimCurrent*.72,.22,1.1);for(let D=0;D<l.flameMats.length;D++)l.flameMats[D].uniforms.uTime.value=M,l.flameMats[D].uniforms.uWindLean.value=p,l.flameMats[D].uniforms.uLit.value=y}return{ready:g,update:w,setPreset:_,setDimFactor:E,consoleTopAnchor:o,isLoaded:()=>l.loaded,getLoadedCount:()=>l.loadedCount}}var l_=Zt(()=>{xn();gu();Df()});function M1(s){let e=(s%1+1)%1,t=.72;if(e<t)return{z:.105-.21*e/t,lift:0,stance:!0};let n=(e-t)/(1-t);return{z:-.105+.21*y1(n),lift:.056*Math.sin(Math.PI*n),stance:!1}}function E1(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d");t.clearRect(0,0,64,64),t.fillStyle="#F6A6B8",t.shadowColor="rgba(246, 166, 184, 0.75)",t.shadowBlur=6,t.beginPath(),t.moveTo(32,52),t.bezierCurveTo(10,38,6,18,20,14),t.bezierCurveTo(27,12,32,18,32,23),t.bezierCurveTo(32,18,37,12,44,14),t.bezierCurveTo(58,18,54,38,32,52),t.closePath(),t.fill();let n=new $t(e);return n.colorSpace=Pt,n}function v1(){let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d");e.fillStyle="#5f5f5f",e.fillRect(0,0,128,128);let t=document.createElement("canvas");t.width=128,t.height=128;let n=t.getContext("2d");n.fillStyle="#b95871",n.fillRect(0,0,128,128);for(let o=0;o<128;o+=10){let a=Math.floor(o/20)%2===0;for(let l=0;l<128;l+=8)e.strokeStyle="#efefef",e.lineWidth=2.6,e.beginPath(),e.moveTo(l+1,o+1),e.lineTo(l+4,o+8),e.lineTo(l+7,o+1),e.stroke(),n.strokeStyle=a?"#e39bae":"#cf7088",n.lineWidth=2.5,n.beginPath(),n.moveTo(l+1,o+1),n.lineTo(l+4,o+8),n.lineTo(l+7,o+1),n.stroke()}let i=new $t(t);i.wrapS=i.wrapT=cn,i.repeat.set(7,2),i.colorSpace=Pt;let r=new $t(s);return r.wrapS=r.wrapT=cn,r.repeat.set(7,2),{map:i,bump:r}}function T1(){let s=new ot,{map:e,bump:t}=v1(),n=new at({map:e,color:16777215,roughness:.95,bumpMap:t,bumpScale:.0045}),i=new J(new _n(.058,.0115,14,34),n);i.rotation.x=Math.PI/2,i.scale.set(.96,1.12,1),i.castShadow=!0,s.add(i);let r=new J(new _n(.0585,.0032,8,34),new at({color:16049127,roughness:.96}));r.rotation.x=Math.PI/2,r.scale.set(.96,1.12,1),r.position.y=-.006,s.add(r);let o=new J(new Wt(.0135,10,8),n);o.scale.set(1.15,.88,.82),o.position.set(.014,-.015,.06),s.add(o);let a=new ot;a.position.set(.014,-.018,.064);let l=new J(new Mt(.026,.068,.007),n);return l.position.set(0,-.032,.003),l.rotation.x=-.28,a.add(l),s.add(a),{group:s,tailPivot:a}}function S1(){let s=new ot,e=new at({color:14463060,metalness:.86,roughness:.22}),t=new at({color:16775408,roughness:.18,metalness:.08}),n=new Ht({color:13188957,roughness:.14,clearcoat:.8}),i=new J(new _n(.024,.0038,10,28),e);i.rotation.x=Math.PI/2,i.position.y=.0035,s.add(i);let r=new J(new vt(.022,.024,.006,16),new at({color:8003896,roughness:.8}));r.position.y=.004,s.add(r);for(let a=0;a<6;a++){let l=a/6*_u,c=a===0?.026:.019,h=new J(new ui(.0068,c,4),e);h.position.set(Math.sin(l)*.023,.006+c*.45,Math.cos(l)*.023),h.rotation.y=l,s.add(h);let u=new J(new Wt(.0032,8,6),t);u.position.set(Math.sin(l)*.0235,.006+c*.92,Math.cos(l)*.0235),s.add(u)}let o=new J(new Tr(.0046,0),n);return o.position.set(0,.006,.0275),s.add(o),s}function w1(s){let e=null,t={purr:null,meow:null},n={purr:!1,meow:!1},i=null,r=null;function o(){if(!s||!s())return null;try{if(!e){let u=window.AudioContext||window.webkitAudioContext;if(!u)return null;e=new u}return e.state==="suspended"&&e.resume().catch(()=>{}),e}catch{return null}}function a(u,d,f){!f||t[u]||n[u]||(n[u]=!0,(async()=>{for(let m of d)try{let x=await fetch(m);if(!x.ok)continue;let g=await x.arrayBuffer();t[u]=await f.decodeAudioData(g),n[u]=!1;return}catch{}n[u]=!1})())}function l(){if(i&&(clearTimeout(i),i=null),r&&e){try{let u=e.currentTime;r.gain.gain.cancelScheduledValues(u),r.gain.gain.setValueAtTime(Math.max(1e-4,r.gain.gain.value),u),r.gain.gain.exponentialRampToValueAtTime(1e-4,u+.25),r.src.stop(u+.28)}catch{}r=null}}function c(u=2200){let d=o();if(d&&(a("purr",["world-assets/cat_purr.ogg","world-assets/cat_purr.mp3"],d),!(r||!t.purr)))try{let f=d.currentTime,m=d.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.linearRampToValueAtTime(.45,f+.2);let x=d.createBufferSource();x.buffer=t.purr,x.loop=!0,x.connect(m),m.connect(d.destination),x.start(f),r={src:x,gain:m},i=setTimeout(l,u)}catch{}}function h(){let u=o();if(u){if(a("meow",["world-assets/cat_meow.ogg","world-assets/cat_meow.mp3"],u),t.meow)try{let d=u.createGain();d.gain.value=.45;let f=u.createBufferSource();f.buffer=t.meow,f.playbackRate.value=.96+Math.random()*.08,f.connect(d),d.connect(u.destination),f.start(u.currentTime);return}catch{}try{let d=u.currentTime,f=u.createOscillator(),m=u.createGain();f.type="triangle",f.frequency.setValueAtTime(520,d),f.frequency.exponentialRampToValueAtTime(750,d+.14),f.frequency.exponentialRampToValueAtTime(480,d+.48),m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(.09,d+.06),m.gain.exponentialRampToValueAtTime(1e-4,d+.52),f.connect(m),m.connect(u.destination),f.start(d),f.stop(d+.55)}catch{}}}return{playPurr:c,playMeow:h,preload:()=>{let u=o();u&&(a("purr",["world-assets/cat_purr.ogg","world-assets/cat_purr.mp3"],u),a("meow",["world-assets/cat_meow.ogg","world-assets/cat_meow.mp3"],u))}}}function c_({scene:s,interactive:e,getGroundY:t,initialPos:n,maxAnisotropy:i=4,isAudioEnabled:r}){let o=new ot;n&&o.position.copy(n),o.rotation.y=.25,s.add(o);let a=new ot;a.scale.setScalar(cp),o.add(a);let l=new J(new Mt(.48,.48,.76),new kt({visible:!1}));l.position.set(0,.24,0),l.userData={interact:"cat"},o.add(l),e.push(l);let c=E1(),h=[];for(let Z=0;Z<8;Z++){let P=new bn({map:c,color:Z%2===0?"#F9AFC2":"#FFE4AE",transparent:!0,opacity:0,depthWrite:!1}),T=new zn(P);T.scale.set(.11,.11,1),s.add(T),h.push({sprite:T,mat:P,age:99,ox:0,oy:0,oz:0,vx:0,phase:Z*1.3})}function u(Z=5){let P=Math.min(h.length,Z);for(let T=0;T<P;T++){let V=h[T];V.ox=o.position.x+(Math.random()-.5)*.28,V.oy=o.position.y+.42,V.oz=o.position.z+(Math.random()-.5)*.24,V.vx=(Math.random()-.5)*.18,V.age=-T*.12}}let d=w1(r),f=new Map,m=[],x=new Map,g=[],_=[],E=null,w=null,M=null,S=null,v=null,p=null,y=0,D=!1,C={value:1},B=new A(0,0,1),N="SIT",F="SIT",R=0,U=0,G=0,z=!1,ne=new A().copy(o.position),j=new A(.95,2.25,13.9),pe=1.75,de=2.6+Math.random()*2.2,Ee=-1,ke=3.4+Math.random()*3,se=-1,Be=11.5+Math.random()*6.5,ze=0,Ie=0,Ae=0,Le=0,ut=0,ye={active:!1,t:0,dur:.62},X={walk:0,sit:1,pet:0,meow:0,wind:0,dance:0,stretch:0,groom:0,jump:0,eat:0,sleep:0},Oe=Z=>{for(let[P,T]of f)if(P.startsWith(Z))return T;return null},te=Z=>a.worldToLocal(Z.getWorldPosition(Bn())),Se=(Z,P)=>{Z.position.copy(Z.parent.worldToLocal(a.localToWorld(P.clone()))),Z.updateMatrixWorld(!0)},Y=(Z,P,T=0,V=0)=>{if(!Z)return;Z.updateWorldMatrix(!0,!1);let Me=a.getWorldQuaternion(new bt),le=new bt().setFromEuler(new Ei(P,T,V,"YXZ"));le.premultiply(Me).multiply(Me.clone().invert());let he=Z.getWorldQuaternion(new bt).premultiply(le);Z.quaternion.copy(Z.parent.getWorldQuaternion(new bt).invert().multiply(he)),Z.updateMatrixWorld(!0)},me=(Z,P,T=0,V=0,Me=0)=>{if(!Z)return;Z.updateWorldMatrix(!0,!1);let le=a.getWorldQuaternion(new bt).multiply(new bt().setFromAxisAngle(Bn(0,1,0),Me)),he=new bt().setFromEuler(new Ei(P,T,V,"YXZ"));he.premultiply(le).multiply(le.clone().invert());let ue=Z.getWorldQuaternion(new bt).premultiply(he);Z.quaternion.copy(Z.parent.getWorldQuaternion(new bt).invert().multiply(ue)),Z.updateMatrixWorld(!0)},_e=(Z,P,T)=>{let V=Z.getWorldPosition(Bn()),Me=P.getWorldPosition(Bn()).sub(V).normalize(),le=T.clone().sub(V).normalize();if(Me.lengthSq()<1e-6||le.lengthSq()<1e-6)return;let he=new bt().setFromUnitVectors(Me,le).multiply(Z.getWorldQuaternion(new bt));Z.quaternion.copy(Z.parent.getWorldQuaternion(new bt).invert().multiply(he)),Z.updateMatrixWorld(!0)},ce=(Z,P,T=0)=>{let V=Z.footOffset.length(),Me=Bn(0,-.022,V),le=Z.footOffset.clone().lerp(Me,Vn(T,0,1)).normalize().multiplyScalar(V),he=a.localToWorld(P.clone().sub(le)),ue=Z.upper.getWorldPosition(Bn()),$=Z.knee.getWorldPosition(Bn()),ee=Z.ankle.getWorldPosition(Bn()),we=ue.distanceTo($),De=$.distanceTo(ee),I=he.clone().sub(ue),W=Vn(I.length(),Math.abs(we-De)+5e-4,we+De-5e-4);I.normalize();let Q=Bn(Z.side*.12,0,Z.hind?1:-1).transformDirection(a.matrixWorld);Q.addScaledVector(I,-Q.dot(I)).normalize();let ve=(we*we-De*De+W*W)/(2*W),Ce=Math.sqrt(Math.max(0,we*we-ve*ve)),Xe=ue.clone().addScaledVector(I,ve).addScaledVector(Q,Ce);_e(Z.upper,Z.knee,Xe),_e(Z.knee,Z.ankle,ue.clone().addScaledVector(I,W));let tt=new bt().setFromUnitVectors(Z.footOffset.clone().normalize(),le.clone().normalize()),O=a.getWorldQuaternion(new bt).multiply(tt).multiply(Z.footQ);Z.ankle.quaternion.copy(Z.ankle.parent.getWorldQuaternion(new bt).invert().multiply(O)),Z.ankle.updateMatrixWorld(!0)};function K(Z,P,T,V,Me){let le=Vn(Z,0,1.5),he=Vn(T,0,1.3),ue=Vn(V,0,1),$=Vn(Me,0,1);if(le>.001){let I=new bt().setFromAxisAngle(B,le*.34);["Jaw_M_","LipDn_M_M_","LipDn1_R_L_","LipDn1_R_R_","LipDn2_R_L_","LipDn2_R_R_","LipDn3_R_L_","LipDn3_R_R_"].forEach(W=>{let Q=Oe(W);if(!Q)return;let ve=W.slice(0,-1);tr[ve]&&Q.position.addScaledVector(tr[ve],le),Q.quaternion.premultiply(I)}),["LipUp_M_M_","LipUp1_R_L_","LipUp1_R_R_","LipUp2_R_L_","LipUp2_R_R_","LipUp3_R_L_","LipUp3_R_R_"].forEach(W=>{let Q=Oe(W),ve=W.slice(0,-1);Q&&tr[ve]&&Q.position.addScaledVector(tr[ve],le)})}let ee=Vn(P,0,1);ee>.001&&["Tongue1_M_M_","Tongue2_M_M_","Tongue3_M_M_"].forEach((I,W)=>{let Q=Oe(I);Q&&(Q.quaternion.premultiply(new bt().setFromAxisAngle(B,(W===0?.24:.14+W*.04)*ee)),W===0&&(Q.position.y+=.006*ee))});let we=Vn(he*1.18+$*.45+ue*.42,0,1.38),De=Vn(he*.92+ue*1.18+$*.25,0,1.45);["EyeLidUp1_R_L","EyeLidUp1_R_R","EyeLidUp2_R_L","EyeLidUp2_R_R"].forEach(I=>{let W=Oe(I+"_");W&&tr[I]&&W.position.addScaledVector(tr[I],we)}),["EyeLidDn1_R_L","EyeLidDn1_R_R","EyeLidDn2_R_L","EyeLidDn2_R_R"].forEach(I=>{let W=Oe(I+"_");W&&tr[I]&&W.position.addScaledVector(tr[I],De)})}let He=new er().loadAsync("world-assets/cat_rigged_3d.glb").then(Z=>{let P=Z.scene;a.add(P),P.traverse(he=>{if(he.isBone&&f.set(he.name,he),!he.isMesh)return;he.castShadow=!0,he.receiveShadow=!0,he.frustumCulled=!1;let ue=Array.isArray(he.material)?he.material:[he.material];for(let $ of ue)$.metalness=0,$.roughness=.88,$.map&&($.map.anisotropy=Math.min(8,i)),$.onBeforeCompile=ee=>{ee.uniforms.uCoatGinger=C,ee.fragmentShader=`uniform float uCoatGinger;
`+ee.fragmentShader,ee.fragmentShader=ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
            diffuseColor.rgb = mix(rawCol, clamp(ginger, 0.0, 1.0), uCoatGinger * (1.0 - preserve));`),ee.fragmentShader=ee.fragmentShader.replace("#include <dithering_fragment>",`vec3 vN = normalize(normal);
            vec3 vV = normalize(vViewPosition);
            float rimF = pow(max(0.0, 1.0 - max(dot(vN, vV), 0.0)), 3.0);
            gl_FragColor.rgb += rimF * 0.26 * vec3(1.0, 0.86, 0.66);
            #include <dithering_fragment>`)},$.customProgramCacheKey=()=>"naba-shared-cat-ginger-v3",$.needsUpdate=!0}),o.updateMatrixWorld(!0),E=Oe("Root_M_"),w=Oe("Neck_M_"),M=Oe("Neck1_M_"),S=Oe("Head_M_"),_=["Tail0_M_","Tail16_M_","Tail17_M_","Tail18_M_","Tail19_M_","Tail20_M_"].map(Oe).filter(Boolean),m=[...f.values()].map(he=>({bone:he,p:he.position.clone(),q:he.quaternion.clone(),s:he.scale.clone()}));for(let he of[-1,1])for(let ue of[!1,!0]){let $=he===-1?"R_":"L_",ee=Oe((ue?"Hip_":"Shoulder_")+$),we=Oe((ue?"Knee_":"Elbow_")+$),De=Oe((ue?"Ankle_":"Wrist_")+$),I=Oe((ue?"Toes1_":"Fingers1_")+$);if(!ee||!we||!De||!I)continue;let W=te(I);W.x=he*(ue?.056:.052),W.y=ue?.032:.028,W.z=ue?-.25:.23,g.push({upper:ee,knee:we,ankle:De,toe:I,side:he,hind:ue,home:W,offset:ue?he===1?0:.5:he===1?.25:.75,footOffset:te(I).sub(te(De)),footQ:a.getWorldQuaternion(new bt).invert().multiply(De.getWorldQuaternion(new bt))})}let T=Oe("Ear1_R_L_"),V=Oe("Ear1_R_R_"),Me=Oe("Eye_L_"),le=Oe("Eye_R_");if(S&&T&&V&&Me&&le){let he=S.getWorldPosition(Bn()),ue=T.getWorldPosition(Bn()),$=V.getWorldPosition(Bn()),ee=Me.getWorldPosition(Bn()).add(le.getWorldPosition(Bn())).multiplyScalar(.5),we=ue.clone().add($).multiplyScalar(.5),De=ee.sub(he).normalize();y=Math.atan2(De.x,De.z);let I=ue.clone().sub($).normalize(),W=new A().crossVectors(De,I).normalize();W.y<0&&W.negate();let Q=new A().crossVectors(I,W).normalize(),ve=new yt().makeBasis(I,W,Q),Ce=new ot;Ce.position.copy(S.worldToLocal(we.addScaledVector(W,.011).addScaledVector(Q,.003)));let Xe=S.getWorldQuaternion(new bt);Ce.quaternion.copy(Xe.invert().multiply(new bt().setFromRotationMatrix(ve)));let tt=S.getWorldScale(Bn());if(Ce.scale.set(1/(tt.x||1),1/(tt.y||1),1/(tt.z||1)),Ce.add(S1()),S.add(Ce),w&&M){let O=T1();p=O.group,v=O.tailPivot;let Ne=w.getWorldPosition(Bn()),Ue=M.getWorldPosition(Bn()),Te=he.sub(Ne).normalize();p.position.copy(M.worldToLocal(Ue.addScaledVector(Te,.004)));let rt=new A().crossVectors(Bn(1,0,0),Te).normalize(),xt=new A().crossVectors(Te,rt).normalize(),yn=new yt().makeBasis(xt,Te,rt),qi=M.getWorldQuaternion(new bt);p.quaternion.copy(qi.invert().multiply(new bt().setFromRotationMatrix(yn)));let _i=M.getWorldScale(Bn());p.scale.set(1/(_i.x||1),1/(_i.y||1),1/(_i.z||1)),M.add(p)}}return D=!0,!0}).catch(Z=>(console.warn("3D cat failed to load:",Z),!1));function Ve(Z){N=Z,R=0,Z==="PETTING"&&(d.playPurr(2200),u(5)),Z==="MEOW"&&d.playMeow(),Z==="JUMP"&&(ye.active=!0,ye.t=0,u(4)),Z==="DANCE"&&u(6)}function k(Z,P="SIT",T=null){Z&&(ne.copy(Z),F=P,T&&j.copy(T),z=!0,N="WALK",R=0)}function Ye(Z,P=null){Z&&(d.playMeow(),ye.active=!0,ye.t=0,u(4),k(Z,"MEOW",P))}function Pe(){z=!1,Ve("PETTING")}function ct(){z=!1,Ve("WIND_BLOWN")}function ae(){z=!1,Ve("DANCE")}function We(Z){Z&&j.copy(Z)}function qe(Z){if(h.forEach(et=>{if(et.age<2.2){if(et.age+=Z,et.age>0){let gt=et.age/2.2;et.sprite.position.set(et.ox+et.vx*gt+Math.sin(U*3.4+et.phase)*.08*gt,et.oy+gt*.72,et.oz+Math.cos(U*2.5+et.phase)*.06*gt),et.mat.opacity=Math.sin(gt*Math.PI)*.92;let At=.09+Math.sin(gt*Math.PI)*.045;et.sprite.scale.set(At,At,1)}}else et.mat.opacity=0}),!D)return;if(U+=Z,R+=Z,N==="PETTING"&&R>2.4&&Ve("SIT"),N==="MEOW"&&R>1.35&&Ve("SIT"),N==="WIND_BLOWN"&&R>1.65&&Ve("DANCE"),N==="DANCE"&&R>3.2&&Ve("SIT"),N==="STRETCH"&&R>3.8&&Ve("SIT"),N==="GROOM"&&R>3.2&&Ve("SIT"),N==="EAT"&&R>4.2&&Ve("SIT"),N==="SLEEP"&&R>7.5&&Ve("STRETCH"),!z&&N==="SIT"&&U>=Be){Be=U+11+Math.random()*7;let et=Math.random();et<.34?Ve("STRETCH"):et<.68?Ve("GROOM"):et<.88?Ve("JUMP"):Ve("SLEEP")}ye.active&&(ye.t+=Z/ye.dur,ye.t>=1&&(ye.active=!1,N==="JUMP"&&Ve("SIT")));let P=!1;if(z){let et=ne.x-o.position.x,gt=ne.z-o.position.z,At=Math.hypot(et,gt);if(At>.06){P=!0;let Zn=Math.atan2(et,gt),wi=Math.atan2(Math.sin(Zn-o.rotation.y),Math.cos(Zn-o.rotation.y));o.rotation.y+=wi*(1-Math.exp(-7.5*Z));let Fi=Math.min(At,pe*Z);o.position.x+=et/At*Fi,o.position.z+=gt/At*Fi,G+=Fi/(.21*cp/.72)}else z=!1,Ve(F)}else if(j&&N!=="SLEEP"){let et=j.x-o.position.x,gt=j.z-o.position.z;if(et*et+gt*gt>.04){let At=Math.atan2(et,gt),Zn=Math.atan2(Math.sin(At-o.rotation.y),Math.cos(At-o.rotation.y));o.rotation.y+=Zn*(1-Math.exp(-3.8*Z))}}let T=ye.active?Math.sin(Vn(ye.t,0,1)*Math.PI)*.24:0;if(t){let et=t(o.position.x,o.position.z)+T;o.position.y=qn(o.position.y,et,ye.active?22:12,Z)}let V=7.2;X.walk=qn(X.walk,P?1:0,V,Z),X.sit=qn(X.sit,N==="SIT"||N==="GROOM"?1:0,V,Z),X.pet=qn(X.pet,N==="PETTING"?1:0,V,Z),X.meow=qn(X.meow,N==="MEOW"?1:0,12,Z),X.wind=qn(X.wind,N==="WIND_BLOWN"?1:0,V,Z),X.dance=qn(X.dance,N==="DANCE"?1:0,V,Z),X.stretch=qn(X.stretch,N==="STRETCH"?1:0,5.5,Z),X.groom=qn(X.groom,N==="GROOM"?1:0,6.2,Z),X.jump=qn(X.jump,ye.active?1:0,12,Z),X.eat=qn(X.eat,N==="EAT"?1:0,6.2,Z),X.sleep=qn(X.sleep,N==="SLEEP"?1:0,3.8,Z);for(let et of m)et.bone.position.copy(et.p),et.bone.quaternion.copy(et.q),et.bone.scale.copy(et.s);a.position.set(0,0,0),a.rotation.set(0,0,0),o.updateMatrixWorld(!0),U>=de&&Ee<0&&(Ee=0,de=U+2.6+Math.random()*2.5);let Me=0;Ee>=0&&(Ee+=Z/.16,Ee>=1?Ee=-1:Me=Math.sin(Ee*Math.PI)),U>=ke&&se<0&&(se=0,ke=U+3.2+Math.random()*3);let le=se>=0?(se+=Z/.24,se>=1?(se=-1,0):Math.sin(se*Math.PI*2)*.22):0,he=R%4/4,ue=X.stretch*Math.sin(Vn(he/.85,0,1)*Math.PI),$=X.stretch*Math.max(0,Math.sin(Vn((he-.18)/.45,0,1)*Math.PI)),ee=Math.sin(U*7.8)*.5+.5,we=Math.max(0,Math.sin(U*9.5)),De=Math.sin(U*6.8)*.5+.5,I=U*7.2,W=Math.abs(Math.sin(I))*X.dance,Q=Math.sin(I*.5)*X.dance,ve=X.sleep>.3?1.65:2.3,Ce=X.sleep>.3?.0085:.004,Xe=Math.sin(U*ve)*Ce;if(E){let et=te(E);et.y-=X.sleep*.255+X.sit*.22+X.wind*.08+X.eat*.04,et.y-=ue*.025,et.y+=Xe+Math.sin(G*_u*2)*.009*X.walk+W*.055,Se(E,et);let gt=ye.active?1-2*Vn(ye.t,0,1):0,At=-X.sit*.36+X.sleep*.05+ue*.34+X.eat*.08-X.jump*gt*.32,Zn=Math.sin(G*_u)*.025*X.walk+X.sleep*-.04+Q*.09;Y(E,At,X.sleep*.14,Zn)}["RootPart1_M_","RootPart2_M_","Spine1_M_","Spine2_M_","Spine3_M_"].forEach((et,gt)=>{let At=Oe(et),Zn=Xe*1.6*(gt===2||gt===3?1:.4),wi=-X.sit*.02+ue*(gt<2?.04:.09)+X.meow*-.055+X.eat*.045+X.sleep*.03-Zn+X.pet*-.035,Fi=X.sleep*.075+Math.sin(G*_u-gt*.4)*.02*X.walk+Q*.05;Y(At,wi,Fi,0)});let tt=X.sleep*(.14+.075*5),O=X.sit*.26+X.eat*(.5+ee*.08)+X.groom*(.34+De*.08)+X.sleep*.56+ue*-.26+X.pet*-.14+X.wind*.22+Math.sin(U*.8)*.02,Ne=-y*.55+X.sleep*.2+X.groom*.18+Q*.12;me(w,O*.65,Ne*.6,0,tt),me(M,O*.42,Ne*.4,X.pet*.12,tt+Ne*.6);let Ue=X.sit*.14+X.eat*(.26+ee*.12)+X.groom*(.28+De*.12)+X.sleep*.3+ue*-.18+X.pet*(-.12+Math.sin(U*3.8)*.06)+X.meow*-.16,Te=-y*.48+X.sleep*.18+Q*-.16,rt=X.pet*.18+Q*.15+X.sleep*-.22;me(S,Ue,Te,rt,tt+Ne);let xt=Vn(X.sleep+X.sit*.78,0,1),yn=[-1.04,-.25,-.55,-.12,.42,0];_.forEach((et,gt)=>{let At=(X.pet*-.11+ue*-.14+X.wind*.24)*(1-xt)+(yn[gt]||0)*xt;Y(et,At,0,0)}),_.forEach((et,gt)=>{let At=Math.sin(U*(X.pet>.3||X.dance>.3?4.8:1.55)-gt*.48);Y(et,0,At*(.08+X.pet*.14+X.dance*.18)-X.sit*.2,0)});let qi=X.wind*.55,_i=X.meow*-.16+X.pet*.1+X.eat*.08;Y(Oe("Ear1_R_L_"),-qi+_i,le*-.9,-X.wind*.2),Y(Oe("Ear1_R_R_"),-qi+_i,le*.8,X.wind*.2);let $o=Vn(X.sit*.5+X.sleep*.85,0,1);for(let et of g){let gt=et.home.clone(),At=M1(G+et.offset);if(gt.z+=At.z*X.walk,gt.y+=At.lift*X.walk,et.hind)gt.x+=et.side*(X.sit*.025+X.sleep*.03),gt.z+=X.sit*.08+X.sleep*.1;else if(gt.z-=X.sit*.045,X.stretch>.02&&(gt.z+=ue*.16,gt.y-=ue*.015),X.groom>.02&&et.side===1&&(gt.y+=X.groom*(.14+De*.05),gt.z+=X.groom*.08,gt.x-=X.groom*.03),X.dance>.02){let Zn=Math.max(0,Math.sin(I+(et.side===1?0:Math.PI)));gt.y+=X.dance*Zn*.14,gt.z+=X.dance*Zn*.08}ce(et,gt,et.hind?$o:X.sleep*.72)}let ir=Math.max(X.meow*(.95*Math.sin(Vn(R/.85,0,1)*Math.PI)),$*1.15,X.eat*ee*.42),os=Math.max($*.75,X.eat*we*.65,X.groom*De*.55),ti=Math.max(Me,X.wind*.48,X.sleep*1,$*.7),Ni=Vn(X.pet*1+X.dance*.88+X.groom*.35+X.eat*.4,0,1);ze=qn(ze,ir,14,Z),Ie=qn(Ie,os,14,Z),Ae=qn(Ae,ti,18,Z),Le=qn(Le,Ni,10,Z),ut=qn(ut,X.wind*.4,10,Z),K(ze,Ie,Ae,Le,ut),v&&p&&(v.rotation.z=Math.sin(U*2.5)*.06+Q*.35,v.rotation.x=X.wind*.95+X.walk*.25);let Yn=1-Math.exp(-20*Z);for(let et of m){let gt=x.get(et.bone);gt&&(et.bone.quaternion.slerpQuaternions(gt.q,et.bone.quaternion.clone(),Yn),et.bone.position.lerpVectors(gt.p,et.bone.position,Yn)),x.set(et.bone,{p:et.bone.position.clone(),q:et.bone.quaternion.clone()})}o.updateMatrixWorld(!0)}return{ready:He,root:o,isLoaded:()=>D,setState:Ve,walkTo:k,guideTo:Ye,pet:Pe,celebrate:ae,spawnHearts:u,reactToWind:ct,lookAt:We,preloadAudio:()=>d.preload(),update:qe,getPosition:()=>o.position.clone(),getState:()=>N,getDebugInfo:()=>({loaded:D,state:N,walking:z,scale:cp,boneCount:f.size,pos:o.position.toArray().map(Z=>Number(Z.toFixed(2)))})}}var _u,cp,Bn,Vn,x1,qn,y1,tr,h_=Zt(()=>{xn();gu();_u=Math.PI*2,cp=1.05,Bn=(s=0,e=0,t=0)=>new A(s,e,t),Vn=(s,e,t)=>s<e?e:s>t?t:s,x1=(s,e,t)=>s+(e-s)*t,qn=(s,e,t,n)=>x1(s,e,1-Math.exp(-t*n)),y1=s=>{let e=Vn(s,0,1);return e*e*(3-2*e)};tr={Jaw_M:new A(-.0019,-.004,0),LipDn_M_M:new A(-.0211,-.0031,0),LipDn1_R_L:new A(-.0182,-.0033,0),LipDn1_R_R:new A(-.0178,-.0035,0),LipDn2_R_L:new A(-.0158,-.0035,0),LipDn2_R_R:new A(-.0158,-.0035,0),LipDn3_R_L:new A(-.0138,-.0031,0),LipDn3_R_R:new A(-.0138,-.0031,0),LipUp_M_M:new A(.0018,-3e-4,0),LipUp1_R_L:new A(.0016,2e-4,0),LipUp1_R_R:new A(.0016,2e-4,0),LipUp2_R_L:new A(.0016,-2e-4,0),LipUp2_R_R:new A(.0016,-2e-4,0),LipUp3_R_L:new A(.0038,-2e-4,0),LipUp3_R_R:new A(.0042,-2e-4,0),EyeLidUp1_R_L:new A(-.0044,9e-4,-5e-4),EyeLidUp1_R_R:new A(-.0042,9e-4,-5e-4),EyeLidUp2_R_L:new A(-.0036,.0034,-4e-4),EyeLidUp2_R_R:new A(-.0034,.0033,-4e-4),EyeLidDn1_R_L:new A(.0058,.0034,0),EyeLidDn1_R_R:new A(.0058,.0034,0),EyeLidDn2_R_L:new A(.0112,.0028,4e-4),EyeLidDn2_R_R:new A(.0116,.0026,4e-4)}});function b1(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,128,128);let n=t.createRadialGradient(64,68,4,64,68,56);n.addColorStop(0,"rgba(255, 232, 168, 0.85)"),n.addColorStop(.55,"rgba(244, 198, 112, 0.25)"),n.addColorStop(1,"rgba(244, 198, 112, 0)"),t.fillStyle=n,t.fillRect(0,0,128,128),t.fillStyle="rgba(255, 240, 192, 0.96)",t.beginPath(),t.ellipse(64,78,22,18,0,0,Math.PI*2),t.fill(),[[38,48,10,13,-.35],[56,36,9,13,-.12],[74,36,9,13,.12],[90,49,10,13,.35]].forEach(([r,o,a,l,c])=>{t.save(),t.translate(r,o),t.rotate(c),t.beginPath(),t.ellipse(0,0,a,l,0,0,Math.PI*2),t.fill(),t.restore()});let i=new $t(e);return i.colorSpace=Pt,i}function R1(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d");t.clearRect(0,0,64,64),t.fillStyle="#FFE9B5",t.strokeStyle="#FFE9B5",t.lineWidth=4,t.lineCap="round",t.beginPath(),t.ellipse(24,46,9,7,-.35,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(31,44),t.lineTo(31,14),t.quadraticCurveTo(46,18,44,30),t.stroke();let n=new $t(e);return n.colorSpace=Pt,n}function A1(){let s=[new re(.001,-.135),new re(.012,-.11),new re(.022,-.075),new re(.036,-.03),new re(.044,.022),new re(.045,.056),new re(.036,.092),new re(.019,.118),new re(.001,.13)],e=new xs(s,24);return e.rotateX(Math.PI/2),e.scale(.68,.9,1),e.computeVertexNormals(),e}function C1(){let s=new jt(.088,.118,4,4);s.translate(0,-.059,0);let e=s.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=Math.max(0,-e.getY(t))/.118,r=.55+Math.pow(i,.75)*.85,o=Math.pow(Math.min(1,Math.abs(n)/.044),1.4)*i*.025;e.setX(t,n*r),e.setY(t,e.getY(t)+o),e.setZ(t,Math.sin(i*Math.PI)*.012*Math.sign(n))}return s.computeVertexNormals(),s}function P1(){let s=new jt(.072,.044,3,2);s.translate(.036,0,0);let e=s.attributes.position;for(let t=0;t<e.count;t++){let n=Math.max(0,e.getX(t))/.072,i=e.getY(t);e.setY(t,i*(.45+Math.sin(n*Math.PI*.85)*.92)),e.setZ(t,-Math.pow(n,1.4)*.016)}return s.computeVertexNormals(),s}function I1(){let s=new jt(.11,.036,4,1);s.translate(0,.018,0);let e=s.attributes.position;for(let t=0;t<e.count;t++){let n=$e.clamp((e.getX(t)+.055)/.11,0,1);e.setY(t,e.getY(t)*(.35+Math.sin(n*Math.PI)*.82))}return s.computeVertexNormals(),s}function u_(s,e=.72,t=[.98,.95,.89]){let n=s.geometry?.attributes?.color;if(n){for(let i=0;i<n.count;i++){let r=n.getX(i),o=n.getY(i),a=n.getZ(i);n.setXYZ(i,$e.lerp(r,t[0],e),$e.lerp(o,t[1],e),$e.lerp(a,t[2],e))}n.needsUpdate=!0}s.material=new at({vertexColors:!!n,color:n?"#FFFFFF":new xe(t[0],t[1],t[2]),emissive:"#EDE0CA",emissiveIntensity:.16,roughness:.54,metalness:.06}),s.castShadow=!0,s.receiveShadow=!0}function d_({scene:s,interactive:e,preset:t,glowTex:n,sparkleTex:i,getGroundY:r}){let o=new A,a=new A,l=new xe,c=new er,h=Bg(),u=A1(),d=C1(),f=P1(),m=I1(),x=new vt(.0014,6e-4,.028,4),g=new Wt(.0052,6,6),_=new kt({color:"#141216"}),E=["#F3A26A","#FBF5EA","#EC8D96","#F2CC7C"],w=[];for(let Y=0;Y<4;Y++){let me=new ot,_e=new at({map:h,color:E[Y],emissive:E[Y],emissiveIntensity:.24,roughness:.28,metalness:.08}),ce=new at({color:"#FFF8F0",emissive:E[Y],emissiveIntensity:.18,roughness:.35,transparent:!0,opacity:.78,side:Bt}),K=new J(u,_e),Ge=new J(m,ce);Ge.rotation.y=Math.PI/2,Ge.position.set(0,.032,.005);let He=new ot;He.position.set(0,0,-.118);let Ve=new J(d,ce);Ve.rotation.x=Math.PI/2,Ve.rotation.y=Math.PI/2,He.add(Ve);let k=new J(f,ce);k.rotation.x=-Math.PI/2,k.position.set(.028,-.006,.042),k.rotation.z=-.32;let Ye=k.clone();Ye.scale.x=-1,Ye.position.x=-.028,Ye.rotation.z=.32;let Pe=new J(g,_);Pe.position.set(.022,.012,.092);let ct=Pe.clone();ct.position.x=-.022;let ae=new J(x,ce);ae.position.set(.016,-.004,.125),ae.rotation.set(.6,0,-.65);let We=ae.clone();We.position.x=-.016,We.rotation.z=.65,me.add(K,Ge,He,k,Ye,Pe,ct,ae,We),me.scale.setScalar(.96+Y%2*.24),s.add(me),w.push({group:me,tailPivot:He,pL:k,pR:Ye,angle:Y/4*Math.PI*2,rx:.5+Y%3*.33,rz:.44+(Y+1)%3*.31,speed:.36+Y*.08,phase:Y*1.9,dir:Y%2===0?1:-1})}let M=null,S=0,v=new ot;v.position.copy(wl),v.rotation.y=.45,s.add(v);let p=new J(new Wt(.32,10,8),new kt({visible:!1}));p.position.set(0,.12,0),p.userData={interact:"bird"},v.add(p),e.push(p);let y=null,D=null,C=!1;c.loadAsync("world-assets/models/bird/Parrot.glb").then(Y=>{let me=Y.scene;me.traverse(Ve=>{Ve.isMesh&&u_(Ve,.72,[.99,.96,.9])});let _e=new Ln().setFromObject(me),ce=new A,K=new A;_e.getSize(ce),_e.getCenter(K);let He=.44/Math.max(ce.x,ce.y,ce.z,.001);me.scale.setScalar(He),me.position.set(-K.x*He,-_e.min.y*He,-K.z*He),v.add(me),Y.animations&&Y.animations.length>0&&(y=new Po(me),D=y.clipAction(Y.animations[0]),D.play(),y.timeScale=.08),C=!0}).catch(Y=>console.warn("Parrot.glb skipped:",Y?.message||Y));let B=new ot;s.add(B);let N=null,F=!1;c.loadAsync("world-assets/models/bird/Stork.glb").then(Y=>{let me=Y.scene;me.traverse(Ve=>{Ve.isMesh&&u_(Ve,.8,[.95,.94,.98])});let _e=new Ln().setFromObject(me),ce=new A,K=new A;_e.getSize(ce),_e.getCenter(K);let He=1.65/Math.max(ce.x,ce.z,.001);me.scale.setScalar(He),me.position.set(-K.x*He,-K.y*He,-K.z*He),B.add(me),Y.animations&&Y.animations.length>0&&(N=new Po(me),N.clipAction(Y.animations[0]).play(),N.timeScale=.92),F=!0}).catch(Y=>console.warn("Stork.glb skipped:",Y?.message||Y));let R=R1(),U=[];for(let Y=0;Y<6;Y++){let me=new bn({map:R,color:Y%2===0?"#FFE8B4":"#F8C4D2",transparent:!0,opacity:0,depthWrite:!1}),_e=new zn(me);_e.scale.set(.14,.14,1),s.add(_e),U.push({sprite:_e,mat:me,age:99,ox:0,oy:0,oz:0,phase:Y*1.1})}let G=0,z={active:!1,t:0,dur:2.55,from:wl.clone(),to:xu.clone()},ne=new ot,j=new A(-3.2,.58,8.9);ne.position.copy(j);let pe=new at({color:"#FFF4D0",emissive:new xe(t.fireflyColor),emissiveIntensity:2.2,roughness:.2}),de=new J(new Wt(.032,12,10),pe),Ee=new bn({map:i||n,color:new xe(t.fireflyColor),transparent:!0,opacity:.65,depthWrite:!1,blending:rn}),ke=new zn(Ee);ke.scale.set(.42,.42,1),ne.add(de,ke);let se=[],Be=new Wt(.0085,6,6);for(let Y=0;Y<8;Y++){let me=new J(Be,pe);me.userData={angle:Y/8*Math.PI*2,rad:.08+Y%3*.045,speed:1.9+Y*.22},ne.add(me),se.push(me)}s.add(ne);let ze=b1(),Ie=new jt(.18,.18);Ie.rotateX(-Math.PI/2);let Ae=[];for(let Y=0;Y<7;Y++){let me=new kt({map:ze,color:"#FFE6AC",transparent:!0,opacity:0,depthWrite:!1,blending:rn}),_e=new J(Ie,me);_e.visible=!1,s.add(_e),Ae.push({mesh:_e,mat:me,age:99,delay:Y*.18})}function Le(Y,me){if(!Y||!me)return;let _e=me.x-Y.x,ce=me.z-Y.z,K=Math.max(.01,Math.hypot(_e,ce)),Ge=-ce/K,He=_e/K,Ve=Math.atan2(_e,ce);Ae.forEach((k,Ye)=>{let Pe=(Ye+1)/(Ae.length+1),ct=$e.lerp(Y.x,me.x,Pe)+Ge*(Ye%2===0?.09:-.09),ae=$e.lerp(Y.z,me.z,Pe)+He*(Ye%2===0?.09:-.09),We=(r?r(ct,ae):0)+.025;k.mesh.position.set(ct,We,ae),k.mesh.rotation.y=Ve,k.mesh.visible=!0,k.age=0,k.delay=Ye*.16,k.mat.opacity=0})}function ut(){U.forEach((Y,me)=>{Y.ox=v.position.x+(Math.random()-.5)*.25,Y.oy=v.position.y+.18,Y.oz=v.position.z+(Math.random()-.5)*.25,Y.age=-me*.14})}function ye(Y){if(!Y)return;M=M||new A,M.copy(Y),M.y=nr.y;let me=M.x-nr.x,_e=M.z-nr.z,ce=Math.hypot(me,_e);ce>1.28&&(M.x=nr.x+me/ce*1.28,M.z=nr.z+_e/ce*1.28),S=3.8}function X(){ut(),!z.active&&(z.from.copy(G===0?wl:xu),G=G===0?1:0,z.to.copy(G===0?wl:xu),z.t=0,z.active=!0)}function Oe(Y){Y&&(Array.isArray(Y)?j.set(Y[0],Y[1],Y[2]):j.copy(Y))}function te(Y,me=1){l.set(Y.fireflyColor),pe.emissive.lerp(l,me),Ee.color.lerp(l,me)}function Se(Y,me){if(S>0&&(S=Math.max(0,S-me)),w.forEach((ce,K)=>{let Ge=Y*ce.speed*ce.dir+ce.angle,He=nr.x+Math.cos(Ge)*ce.rx,Ve=nr.z+Math.sin(Ge*.92)*ce.rz;if(S>0&&M&&K<2){let ae=Math.min(1,S/1.5)*.72;He=$e.lerp(He,M.x+(K===0?.14:-.14),ae),Ve=$e.lerp(Ve,M.z+(K===0?.08:-.1),ae)}a.set(He,nr.y,Ve),o.copy(ce.group.position),ce.group.position.lengthSq()<.01?ce.group.position.copy(a):ce.group.position.lerp(a,1-Math.exp(-2.1*me));let k=ce.group.position.x-o.x,Ye=ce.group.position.z-o.z;k*k+Ye*Ye>1e-7&&(ce.group.rotation.y=Math.atan2(k,Ye));let Pe=S>0&&K<2?9.5:5.4,ct=Math.sin(Y*Pe+ce.phase);ce.tailPivot.rotation.y=ct*.42,ce.pL.rotation.z=-.32+ct*.16,ce.pR.rotation.z=.32-ct*.16}),z.active){z.t+=me/z.dur;let ce=Math.min(1,z.t),K=ce*ce*(3-2*ce);o.lerpVectors(z.from,z.to,K),o.y+=Math.sin(ce*Math.PI)*2.45,o.x+=Math.sin(ce*Math.PI*2)*.85,v.position.copy(o);let Ge=z.to.x-z.from.x,He=z.to.z-z.from.z;v.rotation.y=Math.atan2(Ge,He),y&&(y.timeScale=1.65),ce>=1&&(z.active=!1,v.position.copy(z.to),y&&(y.timeScale=.08))}else v.rotation.y=(G===0?.38:-2.65)+Math.sin(Y*.8)*.24,v.position.y=(G===0?wl.y:xu.y)+Math.sin(Y*2.2)*.008,y&&(y.timeScale=.08);if(y&&y.update(me),F){let ce=Y*.16,K=13.5,Ge=12.2,He=Math.cos(ce)*K,Ve=-4+Math.sin(ce)*Ge,k=8.4+Math.sin(ce*2)*.72;B.position.set(He,k,Ve);let Ye=-Math.sin(ce)*K,Pe=Math.cos(ce)*Ge;B.rotation.y=Math.atan2(Ye,Pe),B.rotation.z=.12,N&&N.update(me)}U.forEach(ce=>{if(ce.age<2.2){if(ce.age+=me,ce.age>0){let K=ce.age/2.2;ce.sprite.position.set(ce.ox+Math.sin(Y*3+ce.phase)*.18*K,ce.oy+K*.95,ce.oz+Math.cos(Y*2.4+ce.phase)*.12*K),ce.mat.opacity=Math.sin(K*Math.PI)*.92}}else ce.mat.opacity=0}),Ae.forEach(ce=>{if(ce.age<4.8){ce.age+=me;let K=ce.age-ce.delay;if(K<0)ce.mat.opacity=0;else if(K<3.6){let Ge=K/3.6;ce.mat.opacity=Math.sin(Math.min(1,Ge*3.2)*Math.PI*.5)*Math.max(0,1-Ge)*.88}else ce.mat.opacity=0,ce.mesh.visible=!1}}),a.set(j.x+Math.sin(Y*1.1)*.12,j.y+Math.sin(Y*1.7)*.08,j.z+Math.cos(Y*.9)*.12),ne.position.lerp(a,1-Math.exp(-2.6*me));let _e=.38+.12*Math.sin(Y*3.2);ke.scale.setScalar(_e),Ee.opacity=.5+.14*Math.sin(Y*3.2),se.forEach((ce,K)=>{let Ge=ce.userData,He=Y*Ge.speed+Ge.angle;ce.position.set(Math.cos(He)*Ge.rad,Math.sin(Y*2.3+K)*.05,Math.sin(He)*Ge.rad)})}return{update:Se,setPreset:te,attractKoiToPondPoint:ye,hopBird:X,showPawTrail:Le,setGuideTarget:Oe,getBirdPosition:()=>v.position.clone(),getGuidePosition:()=>ne.position.clone(),getDebugInfo:()=>({parrotLoaded:C,storkLoaded:F,birdPerch:G})}}var nr,wl,xu,f_=Zt(()=>{xn();gu();hu();nr=new A(-3.2,-.035,8.9),wl=new A(-.18,1.14,-8.12),xu=new A(1.7,4.44,4)});function hp(s,e=1){let t=s.getContext("2d"),n=s.width;t.clearRect(0,0,n,n);let i=t.createRadialGradient(n/2,n/2,20,n/2,n/2,n*.72);i.addColorStop(0,"#FCF6E9"),i.addColorStop(.72,"#EFE0C4"),i.addColorStop(1,"#DCC49E"),t.fillStyle=i,t.fillRect(0,0,n,n),t.strokeStyle="rgba(168, 122, 48, 0.75)",t.lineWidth=4,t.strokeRect(20,20,n-40,n-40),t.lineWidth=1.4,t.strokeRect(30,30,n-60,n-60);let r=n/2,o=n/2;t.save(),t.strokeStyle="rgba(176, 132, 58, 0.40)",t.lineWidth=1.4,t.beginPath(),t.arc(r,o,n*.4,0,Math.PI*2*Math.min(1,e*1.4)),t.stroke(),t.setLineDash([4,6]),t.beginPath(),t.arc(r,o,n*.16,0,Math.PI*2*Math.min(1,e*1.25)),t.stroke(),t.setLineDash([]),t.fillStyle="rgba(196, 148, 62, 0.72)",t.beginPath(),t.arc(r,o,18,0,Math.PI*2),t.fill(),t.fillStyle="#F7ECDA",t.beginPath(),t.arc(r+6,o-4,15,0,Math.PI*2),t.fill(),e>.12&&(t.globalAlpha=Math.min(1,(e-.12)*2.2),t.fillStyle="#8F6320",t.font='bold 24px "Amiri", "Noto Naskh Arabic", Georgia, serif',t.textAlign="center",t.fillText("\u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0627\u0642 \u2014 \u0661/\u0661/\u0662\u0660\u0662\u0667",r,n-48)),t.restore();let a=0;up.forEach(h=>{a+=h.links.length});let l=e*a,c=0;up.forEach(h=>{h.links.forEach(([u,d])=>{let f=$e.clamp(l-c,0,1);if(c++,f<=0)return;let m=h.stars[u],x=h.stars[d],g=m[0]*n,_=m[1]*n,E=g+(x[0]*n-g)*f,w=_+(x[1]*n-_)*f;t.strokeStyle="rgba(186, 130, 38, 0.85)",t.lineWidth=1.9,t.beginPath(),t.moveTo(g,_),t.lineTo(E,w),t.stroke()}),h.stars.forEach(([u,d],f)=>{if(e<.08+f*.03)return;let m=u*n,x=d*n;t.fillStyle="#D99E36",t.beginPath(),t.arc(m,x,f===0?4.8:3.4,0,Math.PI*2),t.fill(),t.fillStyle="#FFF9E8",t.beginPath(),t.arc(m,x,1.7,0,Math.PI*2),t.fill()})})}function p_(s,e=4.6,t=24){let n=document.createElement("canvas");n.width=320,n.height=64;let i=n.getContext("2d");i.clearRect(0,0,320,64),i.font=`600 ${t}px "Amiri", "Noto Naskh Arabic", Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.direction="rtl",i.shadowColor="rgba(10, 8, 6, 0.90)",i.shadowBlur=8,i.fillStyle="#F6E2B8",i.fillText(s,160,32);let r=new $t(n);r.colorSpace=Pt;let o=new bn({map:r,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!0}),a=new zn(o);return a.scale.set(e,e*.2,1),{sprite:a,mat:o}}function L1(s){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,"#FFE4A8"),n.addColorStop(.55,"#FFD382"),n.addColorStop(1,"#F2AE52"),t.fillStyle=n,t.fillRect(0,0,512,256),t.fillStyle="rgba(130, 74, 24, 0.55)",t.fillRect(0,12,512,6),t.fillRect(0,238,512,6);let i=(s||"").trim().slice(0,88);t.fillStyle="#3C1E0B",t.font='bold 28px "Amiri", "Vazirmatn", Georgia, serif',t.textAlign="center",t.textBaseline="middle",t.direction="rtl";let r=i.split(/\s+/),o=[],a="";for(let h of r){let u=a?a+" "+h:h;t.measureText(u).width>220&&a?(o.push(a),a=h):a=u}a&&o.push(a);let l=o.slice(0,3);[128,384].forEach(h=>{let u=128-(l.length-1)*34/2;l.forEach((d,f)=>t.fillText(d,h,u+f*34))});let c=new $t(e);return c.colorSpace=Pt,c}function D1(){let s=new ot,e=new at({color:"#FFF9EE",emissive:"#FFE4A8",emissiveIntensity:.72,roughness:.52,metalness:.05,flatShading:!0,side:Bt}),t=new Tr(.11,0);t.scale(.95,.58,1.55);let n=new J(t,e),i=new J(new ui(.036,.22,4),e);i.position.set(0,.11,.18),i.rotation.x=.68;let r=new J(new ui(.022,.09,3),e);r.position.set(0,.175,.28),r.rotation.x=1.9;let o=new J(new ui(.038,.24,4),e);o.position.set(0,.1,-.2),o.rotation.x=-.82;let a=new Ft,l=new Float32Array([0,0,.12,0,0,-.1,.42,.06,-.02]);a.setAttribute("position",new Ot(l,3)),a.computeVertexNormals();let c=new ot;c.position.set(.06,.02,0),c.add(new J(a,e));let h=new ot;h.position.set(-.06,.02,0);let u=new J(a,e);return u.scale.x=-1,h.add(u),s.add(n,i,r,o,c,h),s.scale.setScalar(1.35),{group:s,wLPivot:h,wRPivot:c,paperMat:e}}function m_({scene:s,interactive:e,preset:t,glowTex:n,sparkleTex:i,consoleTopAnchor:r,onStarIgnite:o}){let a=new xe,l=new A(0,1,0),c=i||n,h=new ot;h.position.copy(r),h.rotation.y=-.55;let u=new at({color:new xe(t.envelopeColor),roughness:.85,metalness:.08}),d=new at({color:new xe(t.cakeFoil),metalness:.84,roughness:.24}),f=new J(new Mt(.38,.048,.3),u);f.position.y=.024,f.castShadow=!0,f.receiveShadow=!0,h.add(f);let m=document.createElement("canvas");m.width=512,m.height=512,hp(m,.08);let x=new $t(m);x.colorSpace=Pt;let g=new at({map:x,emissive:"#FFD982",emissiveMap:x,emissiveIntensity:.16,roughness:.72}),_=new J(new jt(.34,.26),g);_.rotation.x=-Math.PI/2,_.position.y=.05,h.add(_);let E=new ot;E.position.set(-.19,.052,0);let w=new J(new Mt(.38,.014,.3),u);w.position.set(.19,.007,0),w.castShadow=!0;let M=new J(new _n(.055,.006,8,24),d);M.rotation.x=Math.PI/2,M.position.set(.19,.016,0),E.add(w,M),h.add(E);let S=new Gn("#FFD480",0,2.8,1.8);S.position.set(0,.38,0),h.add(S);let v=new J(new Mt(.92,.56,.78),new kt({visible:!1}));v.position.y=.16,v.userData={interact:"starmap"},h.add(v),e.push(v),s.add(h);let p=new kt({map:x,color:"#FFE6AA",transparent:!0,opacity:0,blending:Ks,depthWrite:!1,side:Bt,fog:!1}),y=new J(new jt(.36,.28),p);y.visible=!1,s.add(y);let D=60,C=new Float32Array(D*3),B=new Ft;B.setAttribute("position",new Ot(C,3));let N=new hi({map:c,color:"#FFE8B0",size:.34,transparent:!0,opacity:0,depthWrite:!1,blending:rn,fog:!1,toneMapped:!0}),F=new oi(B,N);F.frustumCulled=!1,s.add(F);let R=Array.from({length:D},(Ye,Pe)=>({angle:Pe/D*Math.PI*6,rad:.15+Pe%7*.24,lag:Pe/D*.55,endX:-6+Pe*19%100/100*18,endY:6.5+Pe*31%100/100*11,endZ:-20-Pe*13%100/100*12})),U=new ot,G=new A(11,22,-46).normalize(),z=new A().crossVectors(l,G).normalize(),ne=new A().crossVectors(G,z).normalize(),j=(Ye,Pe)=>{let ct=(Ye-.5)*.58,ae=(.5-Pe)*.44+.02;return G.clone().addScaledVector(z,ct).addScaledVector(ne,ae).normalize().multiplyScalar(39)},pe=new kt({color:"#F4D68E",transparent:!0,opacity:.72,depthWrite:!1,fog:!1,toneMapped:!0}),de=new kt({color:"#EAD096",transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!0}),Ee=new vt(.018,.018,1,5,1,!0);Ee.translate(0,.5,0);let ke=[],se=[],Be=[],ze=0;up.forEach(Ye=>{let Pe=Ye.stars.map(([ae,We])=>j(ae,We)),ct=new A;if(Pe.forEach((ae,We)=>{ct.add(ae);let qe=new bn({map:c,color:We===0?"#FFF7DF":"#FBE4B4",transparent:!0,opacity:0,blending:rn,depthWrite:!1,fog:!1,toneMapped:!0}),Z=new zn(qe);Z.position.copy(ae);let P=We===0?1.05:.68;Z.scale.set(P,P,1),U.add(Z),ke.push({sprite:Z,mat:qe,baseScale:P,index:ze++,phase:We*1.1})}),ct.divideScalar(Pe.length),Ye.links.forEach(([ae,We])=>{let qe=Pe[ae],Z=Pe[We],P=new A().subVectors(Z,qe),T=P.length();if(T<.01)return;let V=new J(Ee,pe);V.position.copy(qe),V.quaternion.setFromUnitVectors(l,P.normalize()),V.scale.set(1,.001,1),V.visible=!1,U.add(V),se.push({mesh:V,len:T})}),Ye.ar){let{sprite:ae,mat:We}=p_(Ye.ar,4.4,24);ae.position.copy(ct).addScaledVector(ne,-1.65),U.add(ae),Be.push(We)}});let Ie=(Ye,Pe,ct)=>{let ae=[];for(let We=0;We<64;We++){let qe=We/64*Math.PI*2;ae.push(j(.5+Math.cos(qe)*Ye,.5+Math.sin(qe)*Pe))}return new J(new Sr(new Xs(ae,!0),72,ct,5,!0),de)};U.add(Ie(.16,.24,.016)),U.add(Ie(.39,.42,.014));let Ae=p_("\u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0627\u0642 \u2014 \u0661/\u0661/\u0662\u0660\u0662\u0667",7.4,26);Ae.sprite.position.copy(j(.5,.85)),U.add(Ae.sprite),Be.push(Ae.mat),s.add(U);let Le="closed",ut=0,ye=-1,X=0,Oe=0,te=0;function Se(){ut=performance.now(),ye=-1,X=0,Oe=0,te=0;let Ye=Le==="sky";return ke.forEach(Pe=>{Pe.mat.opacity=0,Pe.sprite.scale.setScalar(.01)}),se.forEach(Pe=>{Pe.mesh.visible=!1,Pe.mesh.scale.y=.001}),Be.forEach(Pe=>{Pe.opacity=0}),de.opacity=0,Le="playing",Ye?"replay":"start"}function Y(){y.visible=!1,p.opacity=0,N.opacity=0,Le==="playing"&&(Le="sky",E.rotation.z=2.15,S.intensity=.85,ye<1&&(ye=1,hp(m,1),x.needsUpdate=!0),g.emissiveIntensity=.92,ke.forEach(Ye=>{Ye.mat.opacity=.95,Ye.sprite.scale.set(Ye.baseScale,Ye.baseScale,1)}),se.forEach(Ye=>{Ye.mesh.visible=!0,Ye.mesh.scale.y=Ye.len}),te=.72,Oe=1)}function me(Ye){Ye&&h.position.copy(Ye)}let _e=[],ce=new Wt(.016,6,6),K=new kt({color:"#FFE08A",transparent:!0,opacity:.85,blending:rn,depthWrite:!1});function Ge(Ye){s.remove(Ye.group),Ye.disposables&&Ye.disposables.forEach(Pe=>{Pe&&Pe.dispose&&Pe.dispose()})}function He({text:Ye,mode:Pe="lantern",startPos:ct}){for(;_e.length>=12;)Ge(_e.shift());let ae=ct?ct.clone():new A((Math.random()-.5)*2.2,1.85,-8.8),We=new ot;We.position.copy(ae);let qe=[],Z=null;if(Pe==="crane")Z=D1(),We.add(Z.group),qe.push(Z.paperMat);else{let T=L1(Ye),V=new vt(.25,.18,.52,14,1,!0),Me=new at({map:T,emissive:"#FFD07A",emissiveMap:T,emissiveIntensity:1.05,roughness:.65,transparent:!0,opacity:.96,side:Bt}),le=new J(V,Me),he=new J(new _n(.18,.014,6,16),new at({color:"#4A2C1A",roughness:.8}));he.rotation.x=Math.PI/2,he.position.y=-.25;let ue=new bn({map:n,color:"#FFD07A",transparent:!0,opacity:.34,depthWrite:!1,blending:rn}),$=new zn(ue);$.scale.set(1.25,1.25,1),We.add(le,he,$),qe.push(T,V,Me,ue)}let P=[];for(let T=0;T<8;T++){let V=new J(ce,K);V.position.set((Math.random()-.5)*.28,-.18-T*.12,(Math.random()-.5)*.28),We.add(V),P.push({mesh:V,phase:T*.9})}s.add(We),_e.push({group:We,mode:Pe,crane:Z,trail:P,disposables:qe,start:ae.clone(),age:0,phase:Math.random()*Math.PI*2})}function Ve(Ye,Pe=1){a.set(Ye.envelopeColor),u.color.lerp(a,Pe),a.set(Ye.cakeFoil),d.color.lerp(a,Pe)}function k(Ye,Pe){if(Le==="playing"){let ae=Math.max(0,(performance.now()-ut)/1e3),We=$e.clamp(ae/.8,0,1),qe=We*We*(3-2*We);E.rotation.z=qe*2.15,S.intensity=qe*1.35;let Z=$e.clamp((ae-.5)/1.5,0,1);if((Math.abs(Z-ye)>.03||Z===1&&ye!==1)&&(ye=Z,hp(m,Z),x.needsUpdate=!0),g.emissiveIntensity=.16+Z*.78,ae>=1.9&&ae<3.45){let he=$e.clamp((ae-1.9)/1.4,0,1),ue=he*he*(3-2*he);y.visible=he<.85,y.position.set($e.lerp(h.position.x,4.2,ue),$e.lerp(h.position.y+.08,7.2,ue),$e.lerp(h.position.z,-14,ue)),y.rotation.set($e.lerp(-Math.PI/2,-.32,ue),$e.lerp(h.rotation.y,0,ue),0),y.scale.setScalar(1+ue*1.4),p.opacity=Math.sin(Math.min(1,he/.85)*Math.PI)*.62;let $=B.attributes.position.array;for(let ee=0;ee<D;ee++){let we=R[ee],De=$e.clamp((ae-2-we.lag)/1.15,0,1),I=we.rad*(1+De*3.5)*Math.sin(De*Math.PI),W=$e.lerp(h.position.x,we.endX,De)+Math.cos(we.angle+De*5)*I,Q=$e.lerp(h.position.y+.14,we.endY,De),ve=$e.lerp(h.position.z,we.endZ,De)+Math.sin(we.angle+De*5)*I;$[ee*3]=W,$[ee*3+1]=Q,$[ee*3+2]=ve}B.attributes.position.needsUpdate=!0,N.opacity=Math.sin($e.clamp((ae-1.9)/1.55,0,1)*Math.PI)*.9}else y.visible=!1,p.opacity=0,N.opacity=0;let P=$e.clamp((ae-3)/2,0,1),T=ke.length,V=Math.floor(P*T+.001);V>X&&(o&&X%2===0&&o(X),X=V),ke.forEach((he,ue)=>{let $=$e.clamp((P*T-ue)*1.4,0,1),ee=$*$*(3-2*$),we=.88+.12*Math.sin(Ye*2.8+he.phase);he.mat.opacity=ee*.95*we;let De=he.baseScale*(.25+ee*.75+Math.sin($*Math.PI)*.25);he.sprite.scale.set(De,De,1)});let Me=$e.clamp((ae-4.8)/2.4,0,1),le=se.length;se.forEach((he,ue)=>{let $=$e.clamp(Me*le-ue,0,1);$>.001?(he.mesh.visible=!0,he.mesh.scale.y=Math.max(.001,he.len*$)):he.mesh.visible=!1}),te=Me>0?.72:0,Oe=$e.clamp((ae-6.8)/1.2,0,1),ae>=8.05&&(y.visible=!1,p.opacity=0,N.opacity=0,Le="sky",te=.72,Oe=1)}else Le==="sky"&&(E.rotation.z=$e.lerp(E.rotation.z,2.15,1-Math.exp(-3*Pe)),S.intensity=.85+Math.sin(Ye*1.6)*.14,te=.66+Math.sin(Ye*.9)*.06,Oe=$e.lerp(Oe,.95,1-Math.exp(-2.5*Pe)),ke.forEach(ae=>{let We=.85+.15*Math.sin(Ye*2.4+ae.phase);ae.mat.opacity=We,ae.sprite.scale.set(ae.baseScale,ae.baseScale,1)}));pe.opacity=te,de.opacity=Oe*.18;let ct=Oe*.86;for(let ae=0;ae<Be.length;ae++)Be[ae].opacity=ct;for(let ae=_e.length-1;ae>=0;ae--){let We=_e[ae];if(We.age+=Pe,We.mode==="crane"&&We.crane){let qe=Math.min(2.6,.55+We.age*.36),Z=We.age*.72+We.phase;We.group.position.x=We.start.x+Math.sin(Z)*qe,We.group.position.y=We.start.y+We.age*.88,We.group.position.z=We.start.z-We.age*.75+(Math.cos(Z)-1)*.65,We.group.rotation.y=Math.atan2(Math.cos(Z)*qe,-.75-Math.sin(Z)*.65);let P=Math.sin(Ye*8.5+We.phase)*.72;We.crane.wRPivot.rotation.z=P,We.crane.wLPivot.rotation.z=-P}else We.group.position.x+=Math.sin(Ye*.6+We.phase)*.22*Pe,We.group.position.y+=.78*Pe,We.group.position.z-=.42*Pe,We.group.rotation.y+=.16*Pe;We.trail.forEach(qe=>{let Z=(Ye*1.3+qe.phase)%1;qe.mesh.position.y=-.18-Z*.75,qe.mesh.scale.setScalar(1-Z*.65)}),We.group.position.y>32&&(Ge(We),_e.splice(ae,1))}}return{update:k,setPreset:Ve,syncConsoleAnchor:me,triggerStarMap:Se,finishRisingPaper:Y,isStarMapOpen:()=>Le!=="closed",getStarMapState:()=>Le,launchWish:He}}var up,g_=Zt(()=>{xn();up=[{name:"Orion",ar:"\u0627\u0644\u062C\u0628\u0651\u0627\u0631",stars:[[.18,.24],[.27,.26],[.2,.35],[.23,.34],[.26,.33],[.18,.45],[.28,.44]],links:[[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[5,6]]},{name:"Pleiades",ar:"\u0627\u0644\u062B\u0631\u064A\u0651\u0627",stars:[[.33,.14],[.35,.12],[.38,.14],[.37,.18],[.32,.18],[.4,.16]],links:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,5]]},{name:"Sirius",ar:"\u0627\u0644\u0634\u0639\u0631\u0649",stars:[[.27,.61],[.33,.68],[.23,.72]],links:[[0,1],[0,2],[1,2]]},{name:"Cassiopeia",ar:"\u0630\u0627\u062A \u0627\u0644\u0643\u0631\u0633\u064A",stars:[[.66,.22],[.7,.16],[.75,.23],[.79,.15],[.84,.21]],links:[[0,1],[1,2],[2,3],[3,4]]},{name:"UrsaMajor",ar:"\u0627\u0644\u062F\u0628 \u0627\u0644\u0623\u0643\u0628\u0631",stars:[[.67,.56],[.72,.59],[.76,.62],[.79,.67],[.86,.68],[.85,.74],[.78,.73]],links:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]}]});function N1(s="\u0646\u0628\u0623",e=6.8,t=3.4,n=460){let o=document.createElement("canvas");o.width=512,o.height=256;let a=o.getContext("2d");a.clearRect(0,0,512,256),a.fillStyle="#FFFFFF",a.textAlign="center",a.textBaseline="middle",a.direction="rtl",a.font='bold 162px "Amiri", "Noto Naskh Arabic", "FreeSerif", "DejaVu Sans", Georgia, serif',a.fillText(s,512/2,256/2+6);let l=a.getImageData(0,0,512,256).data,c=[];for(let S=0;S<256;S+=3)for(let v=0;v<512;v+=3)l[(S*512+v)*4+3]>128&&c.push([v,S]);if(c.length<40)for(let S=0;S<160;S++){let v=S/160*Math.PI*2;c.push([512/2+Math.cos(v)*140,256/2+Math.sin(v)*60])}let h=512,u=0,d=256,f=0;for(let S=0;S<c.length;S++){let[v,p]=c[S];v<h&&(h=v),v>u&&(u=v),p<d&&(d=p),p>f&&(f=p)}let m=Math.max(1,u-h),x=Math.max(1,f-d),g=Math.min(e/m,t/x),_=(h+u)*.5,E=(d+f)*.5,w=[],M=Math.max(1,c.length/n);for(let S=0;S<c.length&&w.length<n;S+=M){let[v,p]=c[Math.floor(S)];w.push([(v-_)*g,(E-p)*g,Math.sin(S*1.7)*.1])}return w}function __({scene:s,glowTex:e,sparkleTex:t,onBurstAudio:n,onNameFormed:i}){let r=new ot;s.add(r);let o=t||e,a=new Gn("#FFE2B0",0,32,1.4);a.position.set(0,7.8,-17.5),r.add(a);let c=[{launchAt:0,flightDur:1.05,from:[-4.4,.8,-16.8],apex:[-4.2,7.2,-18.4],count:140,color:Si[0],color2:Si[2]},{launchAt:.85,flightDur:1.05,from:[4.2,.8,-16.6],apex:[4,7.6,-18.2],count:140,color:Si[1],color2:Si[2]},{launchAt:1.75,flightDur:1,from:[-2.2,.8,-17.2],apex:[-2.4,9.2,-19],count:140,color:Si[4],color2:Si[0]},{launchAt:2.55,flightDur:.95,from:[2.8,.8,-17],apex:[2.9,8.8,-18.6],count:140,color:Si[3],color2:Si[1]}].map(Ie=>{let Ae=new Float32Array(66),Le=new Ft;Le.setAttribute("position",new Ot(Ae,3));let ut=new hi({map:e,color:"#FFE5B4",size:.42,transparent:!0,opacity:0,depthWrite:!1,blending:rn,fog:!1}),ye=new oi(Le,ut);ye.frustumCulled=!1,r.add(ye);let X=Ie.count,Oe=new Float32Array(X*3),te=new Float32Array(X*3),Se=[],Y=[];for(let K=0;K<X;K++){let Ge=Math.acos(1-2*(K+.5)/X),He=Math.PI*(1+Math.sqrt(5))*K,Ve=2.6+(Math.sin(K*12.9898)*.5+.5)*2.2;Se.push([Math.sin(Ge)*Math.cos(He)*Ve,Math.cos(Ge)*Ve,Math.sin(Ge)*Math.sin(He)*Ve*.72]),Y.push((Math.sin(K*78.233)*.5+.5)*Math.PI*2);let k=K%3===0?Ie.color2:Ie.color;te[K*3]=k.r,te[K*3+1]=k.g,te[K*3+2]=k.b}let me=new Ft;me.setAttribute("position",new Ot(Oe,3)),me.setAttribute("color",new Ot(te,3));let _e=new hi({map:o,size:.52,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:rn,fog:!1,toneMapped:!0}),ce=new oi(me,_e);return ce.frustumCulled=!1,r.add(ce),{spec:Ie,rocketGeo:Le,rocketMat:ut,rocketPts:ye,geo:me,mat:_e,pts:ce,vel:Se,seeds:Y,burstPlayed:!1}}),h=[0,7.8,-18.2],u=2.6,d=1.15,f=u+d,m=N1("\u0646\u0628\u0623",7,3.6,460),x=m.length,g=new Float32Array(78),_=new Ft;_.setAttribute("position",new Ot(g,3));let E=new hi({map:e,color:"#FFEBC4",size:.5,transparent:!0,opacity:0,depthWrite:!1,blending:rn,fog:!1}),w=new oi(_,E);w.frustumCulled=!1,r.add(w);let M=new Float32Array(x*3),S=new Float32Array(x*3),v=new Float32Array(x);for(let Ie=0;Ie<x;Ie++){let Ae=Ie/Math.max(1,x-1),Le=Ae<.35?Si[0]:Ae<.72?Si[1]:Si[2];S[Ie*3]=Le.r,S[Ie*3+1]=Le.g,S[Ie*3+2]=Le.b,v[Ie]=Ie*.6180339%1}let p=new Ft;p.setAttribute("position",new Ot(M,3)),p.setAttribute("color",new Ot(S,3));let y=new hi({map:o,size:.56,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:rn,fog:!1,toneMapped:!0}),D=new oi(p,y);D.frustumCulled=!1,r.add(D);let C=96,B=new Float32Array(C*3),N=new Float32Array(C*3),F=[];for(let Ie=0;Ie<C;Ie++){let Ae=Ie/C*Math.PI*2,Le=2.8+Ie%5*.85;F.push([Math.cos(Ae)*Le*1.4,Math.sin(Ae)*Le*.85,Math.sin(Ie*3.1)*.6]);let ut=Ie%2===0?Si[0]:Si[1];N[Ie*3]=ut.r,N[Ie*3+1]=ut.g,N[Ie*3+2]=ut.b}let R=new Ft;R.setAttribute("position",new Ot(B,3)),R.setAttribute("color",new Ot(N,3));let U=new hi({map:e,size:.36,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:rn,fog:!1}),G=new oi(R,U);G.frustumCulled=!1,r.add(G);let z=!1,ne=0,j=!1,pe=!1,de="idle",Ee=0;function ke(){c.forEach(Ie=>{Ie.rocketMat.opacity=0,Ie.mat.opacity=0,Ie.burstPlayed=!1}),E.opacity=0,y.opacity=0,U.opacity=0,a.intensity=0,j=!1,pe=!1}function se(){ke(),z=!0,ne=performance.now(),de="launching",Ee=0}function Be(Ie){if(!z)return;let Ae=Math.max(0,(performance.now()-ne)/1e3);Ee=Ae;let Le=0;c.forEach(ye=>{let X=ye.spec,Oe=Ae-X.launchAt;if(Oe<0){ye.rocketMat.opacity=0,ye.mat.opacity=0;return}if(Oe<X.flightDur){let Se=Oe/X.flightDur,Y=1-Math.pow(Math.max(0,1-Se),1.8),me=$e.lerp(X.from[0],X.apex[0],Se),_e=$e.lerp(X.from[1],X.apex[1],Y),ce=$e.lerp(X.from[2],X.apex[2],Se),K=ye.rocketGeo.attributes.position.array;for(let Ge=0;Ge<22;Ge++){let He=Ge*.018,Ve=Math.max(0,Se-He),k=1-Math.pow(Math.max(0,1-Ve),1.8);K[Ge*3]=$e.lerp(X.from[0],X.apex[0],Ve)+Math.sin(Ge*4.1+Ie*10)*.03,K[Ge*3+1]=$e.lerp(X.from[1],X.apex[1],k),K[Ge*3+2]=$e.lerp(X.from[2],X.apex[2],Ve)}ye.rocketGeo.attributes.position.needsUpdate=!0,ye.rocketMat.opacity=.85*Math.sin(Math.min(1,Se)*Math.PI),ye.mat.opacity=0;return}ye.rocketMat.opacity=0,ye.burstPlayed||(ye.burstPlayed=!0,n&&n(!1));let te=Oe-X.flightDur;if(te<2.6){let Se=1-Math.exp(-te*1.45),Y=ye.geo.attributes.position.array;for(let ce=0;ce<X.count;ce++){let K=ye.vel[ce];Y[ce*3]=X.apex[0]+K[0]*Se*.92,Y[ce*3+1]=X.apex[1]+K[1]*Se*.92-te*te*.42,Y[ce*3+2]=X.apex[2]+K[2]*Se*.92}ye.geo.attributes.position.needsUpdate=!0;let me=Math.max(0,1-te/2.6),_e=.82+.18*Math.sin(Ie*18+X.launchAt*7);ye.mat.opacity=me*me*.95*_e,te<.45&&(Le=Math.max(Le,(1-te/.45)*3.4))}else ye.mat.opacity=0});let ut=Ae-u;if(ut>=0&&ut<d){de="hero_launch";let ye=ut/d,X=1-Math.pow(Math.max(0,1-ye),1.85),Oe=_.attributes.position.array;for(let te=0;te<26;te++){let Se=Math.max(0,ye-te*.015),Y=1-Math.pow(Math.max(0,1-Se),1.85);Oe[te*3]=Math.sin(Ie*14+te*.5)*.04,Oe[te*3+1]=$e.lerp(.8,h[1],Y),Oe[te*3+2]=h[2]}_.attributes.position.needsUpdate=!0,E.opacity=.95,y.opacity=0,U.opacity=0}else if(Ae>=f){E.opacity=0,j||(j=!0,n&&n(!0));let ye=Ae-f;ye>=.55&&!pe&&(pe=!0,i&&i()),ye<.55&&(Le=Math.max(Le,(1-ye/.55)*4.2));let X=p.attributes.position.array,Oe=R.attributes.position.array;if(ye<9.4){ye<.95?de="hero_forming":ye<6.8?de="hero_holding":de="hero_cascading";let te=1-Math.pow(Math.max(0,1-Math.min(1,ye/.95)),3),Se=Math.max(0,ye-6.8),Y=ye<6.8?1:Math.max(0,1-Se/2.6);for(let _e=0;_e<x;_e++){let ce=m[_e],K=v[_e],Ge=1+Math.sin(Ie*2.2+K*6.28)*.015,He=Math.sin(Ie*3.1+K*12)*.045,Ve=Se*Se*(.42+K*.55),k=Se*Math.sin(K*20+Ie*1.4)*.35;X[_e*3]=h[0]+ce[0]*te*Ge+k,X[_e*3+1]=h[1]+ce[1]*te*Ge+He-Ve,X[_e*3+2]=h[2]+ce[2]*te}p.attributes.position.needsUpdate=!0,y.opacity=Math.min(1,ye*4.5)*Y*(.88+.12*Math.sin(Ie*12));let me=1-Math.exp(-ye*1.15);for(let _e=0;_e<C;_e++){let ce=F[_e];Oe[_e*3]=h[0]+ce[0]*me,Oe[_e*3+1]=h[1]+ce[1]*me-ye*ye*.12,Oe[_e*3+2]=h[2]+ce[2]*me}R.attributes.position.needsUpdate=!0,U.opacity=Math.max(0,1-ye/3.2)*.72}else y.opacity=0,U.opacity=0,z=!1,de="done"}a.intensity=Le}function ze(Ie=5){ke(),z=!0,ne=performance.now()-Math.max(0,Number(Ie)||0)*1e3,Be(0)}return{launch:se,debugSeek:ze,update:Be,isActive:()=>z,getPhase:()=>de,getDebugInfo:()=>({active:z,phase:de,time:Number(Ee.toFixed(2)),namePoints:x})}}var Si,x_=Zt(()=>{xn();Si=[new xe("#F9DF9B"),new xe("#F6B3C2"),new xe("#FFF7EA"),new xe("#EAC6A8"),new xe("#E3C8F4")]});function fp(s){return String(s).replace(/\d/g,e=>F1[Number(e)])}var Zo,Ko,yu,y_,dp,bl,Rn,F1,pp=Zt(()=>{Zo=["\u0631\u0642\u0635\u0629 \u0627\u0644\u0642\u0645\u0631","\u0646\u062C\u0648\u0645 \u0643\u0627\u0646\u0648\u0646","\u0648\u0631\u062F\u0629 \u0646\u0628\u0623"],Ko={title:"\u0631\u0633\u0627\u0644\u0629 \u0661/\u0661 \u0644\u0646\u0628\u0623",subtitle:"\u0645\u062E\u062A\u0648\u0645\u0629 \u0628\u0627\u0644\u0634\u0645\u0639 \u0627\u0644\u0630\u0647\u0628\u064A",body:["\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F \u0645\u0628\u0627\u0631\u0643 \u0646\u0628\u0623\u060C","\u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A\u0650 \u0628\u0623\u0644\u0641 \u062E\u064A\u0631\u060C","\u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A\u0650 \u0645\u0648\u062C\u0648\u062F\u0629 \u0645\u0639\u0646\u0627\u060C \u0648\u0645\u0628\u062A\u0633\u0645\u0629 \u062F\u0627\u0626\u0645\u0627\u064B\u060C","\u0648\u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A\u0650 \u062A\u0639\u064A\u0634\u064A\u0646 \u0623\u062C\u0645\u0644 \u0644\u062D\u0638\u0627\u062A \u062D\u064A\u0627\u062A\u0643\u0650.","\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F \u0633\u0639\u064A\u062F\u060C \u0648\u0639\u0645\u0631 \u0637\u0648\u064A\u0644\u060C","\u0648\u0623\u062A\u0645\u0646\u0649 \u0644\u0643\u0650 \u0639\u0627\u0645\u0627\u064B \u062C\u0645\u064A\u0644\u0627\u064B \u0648\u0633\u0639\u064A\u062F\u0627\u064B \u064A\u0634\u0628\u0647\u0643\u0650."].join(`
`)},yu=["\u0623\u062A\u0645\u0646\u0649 \u0623\u0646 \u064A\u062D\u0645\u0644 \u0644\u0643\u0650 \u0647\u0630\u0627 \u0627\u0644\u0639\u0627\u0645 \u0623\u064A\u0627\u0645\u0627\u064B \u062F\u0627\u0641\u0626\u0629 \u062A\u0634\u0628\u0647 \u0644\u0637\u0641 \u0642\u0644\u0628\u0643\u0650.","\u0627\u0628\u062A\u0633\u0627\u0645\u062A\u0643\u0650 \u062A\u062C\u0639\u0644 \u0623\u0628\u0633\u0637 \u0627\u0644\u0644\u062D\u0638\u0627\u062A \u0623\u062C\u0645\u0644\u060C \u0644\u0627 \u062A\u063A\u064A\u0628\u064A\u0647\u0627 \u0623\u0628\u062F\u0627\u064B.","\u0641\u064A \u0643\u0644 \u0628\u062F\u0627\u064A\u0629 \u0639\u0627\u0645 (\u0661/\u0661)\u060C \u0623\u0646\u062A\u0650 \u0623\u062C\u0645\u0644 \u0645\u0627 \u064A\u064F\u062D\u062A\u0641\u0644 \u0628\u0647.","\u0647\u062F\u0648\u0624\u0643\u0650 \u0648\u0635\u0648\u062A\u0643\u0650 \u0627\u0644\u062C\u0645\u064A\u0644 \u0646\u0639\u0645\u0629 \u0644\u0643\u0644 \u0645\u0646 \u062D\u0648\u0644\u0643\u0650.","\u062A\u0633\u062A\u062D\u0642\u064A\u0646 \u0631\u0627\u062D\u0629 \u0627\u0644\u0628\u0627\u0644\u060C \u0648\u0643\u0644 \u0627\u0644\u062F\u0644\u0627\u0644\u060C \u0648\u0623\u062C\u0645\u0644 \u0627\u0644\u0645\u0641\u0627\u062C\u0622\u062A \u0627\u0644\u0633\u0639\u064A\u062F\u0629.","\u0644\u064A\u0643\u0646 \u0639\u0627\u0645\u0643\u0650 \u0627\u0644\u062C\u062F\u064A\u062F \u0645\u0644\u064A\u0626\u0627\u064B \u0628\u0627\u0644\u0637\u0645\u0623\u0646\u064A\u0646\u0629\u060C \u0648\u0627\u0644\u0636\u062D\u0643 \u0627\u0644\u0635\u0627\u062F\u0642\u060C \u0648\u0627\u0644\u0623\u0645\u0646\u064A\u0627\u062A \u0627\u0644\u0645\u062D\u0642\u0642\u0629.","\u0623\u0646\u062A\u0650 \u0646\u0627\u062F\u0631\u0629 \u0628\u0644\u0637\u0641\u0643\u0650 \u0648\u062D\u0636\u0648\u0631\u0643\u0650\u060C \u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A\u0650 \u0628\u062E\u064A\u0631 \u064A\u0627 \u0646\u0628\u0623."],y_="\u0627\u0628\u062A\u0633\u0627\u0645\u062A\u0643\u0650 \u062A\u062C\u0639\u0644 \u0623\u0628\u0633\u0637 \u0627\u0644\u0644\u062D\u0638\u0627\u062A \u0623\u062C\u0645\u0644\u060C \u0644\u0627 \u062A\u063A\u064A\u0628\u064A\u0647\u0627 \u0623\u0628\u062F\u0627\u064B.",dp="\u0639\u0627\u0645 \u0647\u0627\u062F\u0626 \u0648\u0645\u0644\u064A\u0621 \u0628\u0627\u0644\u0637\u0645\u0623\u0646\u064A\u0646\u0629 \u064A\u0627 \u0646\u0628\u0623",bl=[{id:"lotus",title:"\u0633\u0631\u0651 \u0627\u0644\u0628\u0631\u0643\u0629 \u0627\u0644\u0642\u0645\u0631\u064A\u0629",animal:"cat",animalLabel:"\u0627\u0644\u0642\u0637\u0629 \u0648\u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A",hint:"\u062A\u0639\u0627\u0644\u064A \u0645\u0639\u064A \u0625\u0644\u0649 \u0627\u0644\u0628\u0631\u0643\u0629\u2026 \u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A \u062A\u062E\u0628\u0651\u0626 \u0644\u0643\u0650 \u0633\u0631\u0627\u064B \u0628\u064A\u0646 \u0632\u0647\u0648\u0631 \u0627\u0644\u0644\u0648\u062A\u0633 \u0627\u0644\u0645\u0636\u064A\u0626\u0629.",note:"\u0631\u0642\u062A\u0643\u0650 \u0648\u0623\u0635\u0627\u0644\u062A\u0643\u0650 \u0627\u0644\u0643\u0631\u062F\u064A\u0629 \u0644\u0627 \u062A\u0634\u0628\u0647 \u0623\u062D\u062F\u0627\u064B\u060C \u0643\u0632\u0647\u0631\u0629 \u0647\u0627\u062F\u0626\u0629 \u062A\u0636\u064A\u0621 \u0627\u0644\u0645\u0627\u0621 \u062A\u062D\u062A \u0627\u0644\u0642\u0645\u0631.",vistaIndex:1,guideAnchor:[-1.75,0,8.1]},{id:"envelope",title:"\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0645\u062E\u062A\u0648\u0645\u0629",animal:"cat",animalLabel:"\u0627\u0644\u0642\u0637\u0629",hint:"\u0639\u0644\u0649 \u064A\u0633\u0627\u0631 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 \u0638\u0631\u0641 \u0645\u062E\u0645\u0644\u064A \u0645\u062E\u062A\u0648\u0645 \u0628\u0627\u0644\u0634\u0645\u0639 \u0627\u0644\u0630\u0647\u0628\u064A \u064A\u062D\u0645\u0644 \u0631\u0633\u0627\u0644\u062A\u0643\u0650 \u0627\u0644\u0623\u0648\u0644\u0649.",note:Ko.body,vistaIndex:2,guideAnchor:[.42,.24,1.18]},{id:"jar",title:"\u0631\u0633\u0627\u0626\u0644 \u062C\u0631\u0629 \u0627\u0644\u064A\u0631\u0627\u0639\u0627\u062A",animal:"butterfly",animalLabel:"\u0627\u0644\u0641\u0631\u0627\u0634\u0629",hint:"\u062C\u0631\u0629 \u0627\u0644\u064A\u0631\u0627\u0639\u0627\u062A \u0648\u0627\u0644\u0628\u0627\u0644\u0648\u0646\u0627\u062A \u062A\u062E\u0628\u0651\u0626 \u0643\u0644\u0645\u0627\u062A \u062F\u0627\u0641\u0626\u0629\u2026 \u0627\u0644\u0645\u064E\u0633\u064A \u0627\u0644\u062C\u0631\u0629 \u0644\u062A\u062A\u0637\u0627\u064A\u0631 \u0627\u0644\u064A\u0631\u0627\u0639\u0627\u062A \u0648\u062A\u0643\u0634\u0641 \u0631\u0633\u0627\u0644\u0629.",note:yu[0],vistaIndex:2,guideAnchor:[.66,1.52,.32]},{id:"musicbox",title:"\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0627\u0644\u0642\u0645\u0631\u064A",animal:"cat",animalLabel:"\u0627\u0644\u0642\u0637\u0629",hint:"\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0639\u0644\u0628\u0629 \u0627\u0644\u0645\u062E\u0645\u0644\u064A\u0629 \u0639\u0644\u0649 \u064A\u0645\u064A\u0646 \u0627\u0644\u0637\u0627\u0648\u0644\u0629\u2026 \u0628\u062F\u0627\u062E\u0644\u0647\u0627 \u0647\u062F\u064A\u0629 \u0642\u0645\u0631\u064A\u0651\u0629 \u062A\u0639\u0632\u0641 \u0644\u0643\u0650.",note:"\u062A\u0633\u062A\u062D\u0642\u064A\u0646 \u0631\u0627\u062D\u0629 \u0627\u0644\u0628\u0627\u0644\u060C \u0648\u0643\u0644 \u0627\u0644\u062F\u0644\u0627\u0644\u060C \u0648\u0623\u062C\u0645\u0644 \u0627\u0644\u0645\u0641\u0627\u062C\u0622\u062A \u0627\u0644\u0633\u0639\u064A\u062F\u0629.",vistaIndex:2,guideAnchor:[1.02,1.48,-.24]},{id:"candles",title:"\u0623\u0645\u0646\u064A\u0629 \u0627\u0644\u0634\u0645\u0648\u0639 \u0648\u0627\u0644\u0643\u0639\u0643\u0629",animal:"cat",animalLabel:"\u0627\u0644\u0642\u0637\u0629",hint:"\u0627\u0642\u062A\u0631\u0628\u064A \u0645\u0646 \u0627\u0644\u0643\u0639\u0643\u0629 \u0644\u062A\u0646\u062E\u0641\u0636 \u0627\u0644\u0623\u0636\u0648\u0627\u0621\u2026 \u062A\u0645\u0646\u0651\u064A \u0623\u0645\u0646\u064A\u062A\u0643\u0650 \u0648\u0623\u0637\u0641\u0626\u064A \u0627\u0644\u0634\u0645\u0648\u0639 \u0627\u0644\u062E\u0645\u0633 \u062B\u0645 \u0627\u0642\u0637\u0639\u064A \u0623\u0648\u0644 \u0642\u0637\u0639\u0629.",note:"\u0627\u0646\u0637\u0641\u0623\u062A \u0627\u0644\u0634\u0645\u0648\u0639 \u0648\u0639\u0627\u062F\u062A \u0627\u0644\u0623\u0636\u0648\u0627\u0621 \u0644\u062A\u062D\u062A\u0641\u0644 \u0628\u0643\u0650. \u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \xAB\u0627\u0642\u0637\u0639\u064A \u0627\u0644\u0643\u0639\u0643\u0629\xBB \u062B\u0645 \u0634\u0627\u0647\u062F\u064A \u0627\u0644\u0633\u0645\u0627\u0621.",vistaIndex:3,guideAnchor:[-.42,.24,1.08]},{id:"starmap",title:"\u062E\u0631\u064A\u0637\u0629 \u0633\u0645\u0627\u0621 \u0661/\u0661/\u0662\u0660\u0662\u0667",animal:"bird",animalLabel:"\u0637\u0627\u0626\u0631 \u0627\u0644\u0642\u0645\u0631",hint:"\u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629 \u0643\u062A\u0627\u0628 \u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0633\u0645\u0627\u0621\u2026 \u0627\u0641\u062A\u062D\u064A\u0647 \u0644\u062A\u0646\u062B\u0631 \u0646\u062C\u0648\u0645 \u0661/\u0661 \u0641\u064A \u0627\u0644\u0633\u0645\u0627\u0621 \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629.",note:"\u0641\u064A \u0645\u0646\u062A\u0635\u0641 \u0644\u064A\u0644 \u0661/\u0661/\u0662\u0660\u0662\u0667\u060C \u0627\u0635\u0637\u0641\u062A \u0643\u0648\u0643\u0628\u0627\u062A \u0627\u0644\u062C\u0628\u0651\u0627\u0631 \u0648\u0627\u0644\u062B\u0631\u064A\u0651\u0627 \u0648\u0627\u0644\u0634\u0639\u0631\u0649 \u0641\u0648\u0642 \u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0627\u0642 \u0644\u062A\u062D\u062A\u0641\u0644 \u0628\u0643\u0650 \u0623\u0646\u062A\u0650.",vistaIndex:4,guideAnchor:[1.55,.24,-2.55]}],Rn={micBtn:"\u0627\u0646\u0641\u062E\u064A \u0628\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646",micListening:"\u0627\u0646\u0641\u062E\u064A \u0628\u0647\u062F\u0648\u0621 \u0646\u062D\u0648 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646\u2026",tapBlowBtn:"\u0623\u0637\u0641\u0626\u064A \u0628\u0627\u0644\u0644\u0645\u0633",cutCakeBtn:"\u0627\u0642\u0637\u0639\u064A \u0627\u0644\u0643\u0639\u0643\u0629",relightBtn:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0644",launchFireworksBtn:"\u0623\u0637\u0644\u0642\u064A \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0646\u0627\u0631\u064A\u0629",openWishBtn:"\u0627\u0643\u062A\u0628\u064A \u0623\u0645\u0646\u064A\u0629",followCatBtn:"\u0627\u062A\u0628\u0639\u064A \u0627\u0644\u0642\u0637\u0629",switchMelodyBtn:"\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0644\u062D\u0646",closeGiftBtn:"\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0639\u0644\u0628\u0629",micDenied:"\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u062D\u0627\u0644\u064A\u0627\u064B\u060C \u064A\u0645\u0643\u0646\u0643\u0650 \u0625\u0637\u0641\u0627\u0621 \u0627\u0644\u0634\u0645\u0648\u0639 \u0628\u0627\u0644\u0644\u0645\u0633.",wishPlaceholder:"\u0627\u0643\u062A\u0628\u064A \u0623\u0645\u0646\u064A\u062A\u0643\u0650 \u0644\u0644\u064A\u0644\u0629 \u0661/\u0661\u2026",carrierLantern:"\u0641\u0627\u0646\u0648\u0633 \u0633\u0645\u0627\u0648\u064A",carrierCrane:"\u0637\u0627\u0626\u0631 \u0648\u0631\u0642\u064A \u0645\u0636\u064A\u0621",launchBtn:"\u0623\u0637\u0644\u0642\u064A \u0644\u0644\u0633\u0645\u0627\u0621",closeBtn:"\u0625\u063A\u0644\u0627\u0642",journalTitle:"\u0623\u0633\u0631\u0627\u0631 \u0644\u064A\u0644\u0629 \u0661/\u0661",journalAllDone:"\u0627\u0643\u062A\u0634\u0641\u062A\u0650 \u0643\u0644 \u0627\u0644\u0623\u0633\u0631\u0627\u0631 \u0627\u0644\u0633\u062A\u0629. \u064A\u0645\u0643\u0646\u0643\u0650 \u0625\u0637\u0644\u0627\u0642 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0646\u0627\u0631\u064A\u0629 \u0623\u0648 \u0623\u0645\u0646\u064A\u0629 \u062C\u062F\u064A\u062F\u0629 \u0645\u062A\u0649 \u0634\u0626\u062A\u0650.",pondWhisper:"\u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A \u062A\u0642\u062A\u0631\u0628\u2026 \u0627\u0644\u0645\u064E\u0633\u064A \u0625\u062D\u062F\u0649 \u0632\u0647\u0648\u0631 \u0627\u0644\u0644\u0648\u062A\u0633 \u0627\u0644\u0645\u0636\u064A\u0626\u0629 \u0644\u062A\u0642\u0631\u0626\u064A \u0645\u0627 \u062A\u062E\u0628\u0651\u0626\u0647.",birdWishHint:"\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0632\u0631 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0646\u0627\u0631\u064A\u0629 \u0623\u0648 \u0627\u0643\u062A\u0628\u064A \u0623\u0645\u0646\u064A\u0629 \u0644\u062A\u0637\u064A\u0631 \u0641\u064A \u0633\u0645\u0627\u0621 \u0627\u0644\u0644\u064A\u0644\u0629.",cakeCutWhisper:"\u0623\u0648\u0644 \u0642\u0637\u0639\u0629 \u0644\u0643\u0650 \u064A\u0627 \u0646\u0628\u0623\u2026 \u064A\u0645\u0643\u0646\u0643\u0650 \u0627\u0644\u0622\u0646 \u0625\u0637\u0644\u0627\u0642 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0646\u0627\u0631\u064A\u0629 \u0641\u064A \u0627\u0644\u0634\u0631\u0641\u0629.",fireworksWhisper:"\u0627\u0646\u0638\u0631\u064A \u0625\u0644\u0649 \u0627\u0644\u0633\u0645\u0627\u0621\u2026 \u0647\u0630\u0647 \u0627\u0644\u0644\u064A\u0644\u0629 \u0628\u0627\u0633\u0645\u0643\u0650.",starMapRising:"\u062A\u0630\u0648\u0628 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0625\u0644\u0649 \u063A\u0628\u0627\u0631 \u0646\u062C\u0648\u0645 \u0648\u062A\u064F\u0631\u0633\u0645 \u0643\u0648\u0643\u0628\u0627\u062A \u0661/\u0661 \u0641\u0648\u0642 \u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0627\u0642\u2026",wishLaunchedLantern:"\u0623\u064F\u0637\u0644\u0642 \u0641\u0627\u0646\u0648\u0633 \u0623\u0645\u0646\u064A\u062A\u0643\u0650 \u0646\u062D\u0648 \u0627\u0644\u0642\u0645\u0631.",wishLaunchedCrane:"\u062D\u0644\u0651\u0642 \u0637\u0627\u0626\u0631 \u0627\u0644\u0646\u0648\u0631 \u0627\u0644\u0648\u0631\u0642\u064A \u0628\u0623\u0645\u0646\u064A\u062A\u0643\u0650 \u0641\u0648\u0642 \u0627\u0644\u062D\u062F\u064A\u0642\u0629.",catGuideIntro:"\u0627\u0645\u0634\u064A \u062E\u0644\u0641\u064A\u2026 \u0633\u0623\u0631\u064A\u0643\u0650 \u0623\u062B\u0631 \u0627\u0644\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u0645\u0636\u064A\u0626\u0629 \u0646\u062D\u0648 \u0627\u0644\u0633\u0631\u0651 \u0627\u0644\u0642\u0627\u062F\u0645.",melodyChangedPrefix:"\u064A\u064F\u0639\u0632\u0641 \u0627\u0644\u0622\u0646: "},F1=["\u0660","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669"]});function M_({onEnterWorld:s,onFollowCat:e,onBlowMic:t,onBlowTap:n,onCutCake:i,onRelightCandles:r,onLaunchFireworks:o,onOpenWish:a,onLaunchWish:l,onSwitchMelody:c,onCloseGift:h,onOpenSecretFromJournal:u,onOpenStarMap:d}){let f=document.getElementById("welcome-gate"),m=document.getElementById("btn-enter-world"),x=document.getElementById("zoom-dock"),g=document.getElementById("btn-follow-cat"),_=document.getElementById("animal-whisper"),E=document.getElementById("whisper-animal"),w=document.getElementById("whisper-text"),M=document.getElementById("btn-journal"),S=document.getElementById("journal-count"),v=document.getElementById("journal-modal"),p=document.getElementById("journal-list"),y=document.getElementById("note-modal"),D=document.getElementById("note-badge"),C=document.getElementById("note-title"),B=document.getElementById("note-body"),N=document.getElementById("candle-bar"),F=document.getElementById("btn-mic-blow"),R=document.getElementById("mic-blow-label"),U=document.getElementById("mic-level-fill"),G=document.getElementById("btn-tap-blow"),z=document.getElementById("cake-cut-bar"),ne=document.getElementById("btn-cut-cake"),j=document.getElementById("btn-cut-fireworks"),pe=document.getElementById("btn-relight"),de=document.getElementById("gift-bar"),Ee=document.getElementById("btn-switch-melody"),ke=document.getElementById("melody-label"),se=document.getElementById("btn-close-gift"),Be=document.getElementById("starmap-bar"),ze=document.getElementById("btn-open-starmap"),Ie=document.getElementById("starmap-label"),Ae=document.getElementById("fireworks-bar"),Le=document.getElementById("btn-launch-fireworks"),ut=document.getElementById("btn-open-wish"),ye=document.getElementById("wish-drawer"),X=document.getElementById("wish-input"),Oe=document.getElementById("wish-submit"),te=Array.from(document.querySelectorAll("[data-carrier]")),Se=null,Y="lantern",me=!!(f&&!f.hidden),_e=!1,ce=()=>({secrets:[],discovered:new Set,nextSecret:null});function K(){return!!(y?.open||v?.open||ye?.open)}function Ge(){if(!x)return;let I=me||_e||K();x.classList.toggle("is-auto-hidden",I)}function He(){if(!g)return;let I=N&&!N.hidden||z&&!z.hidden||de&&!de.hidden||Be&&!Be.hidden||Ae&&!Ae.hidden;g.hidden=me||_e||K()||I}if(!("closedBy"in HTMLDialogElement.prototype)){let I=(W,Q)=>{let ve=Q.getBoundingClientRect();return W.clientX<ve.left||W.clientX>ve.right||W.clientY<ve.top||W.clientY>ve.bottom};for(let W of document.querySelectorAll('dialog[closedby="any"]')){let Q=!1;W.addEventListener("pointerdown",ve=>{Q=I(ve,W)}),W.addEventListener("pointerup",ve=>{Q&&I(ve,W)&&W.close()})}}[y,v,ye].forEach(I=>{I&&I.addEventListener("close",()=>{I.returnValue="",Ge(),He()})});function Ve(){f&&(me=!1,document.body.classList.remove("is-gate-open"),f.classList.add("is-leaving"),setTimeout(()=>{f.classList.contains("is-leaving")&&(f.hidden=!0)},750),Ge(),He())}function k(I,W,Q=5600){!_||me||(Se&&clearTimeout(Se),E.textContent=I||"",w.textContent=W||"",_.hidden=!1,_.classList.add("is-visible"),Se=setTimeout(()=>{_.classList.remove("is-visible"),Se=setTimeout(()=>{_.classList.contains("is-visible")||(_.hidden=!0)},280)},Q))}function Ye({badge:I="",title:W="",body:Q=""}){y&&(D.textContent=I,D.hidden=!I,C.textContent=W,B.textContent=Q,y.open||y.showModal(),Ge(),He())}function Pe(){y?.open&&y.close()}function ct(I,W=6){S&&(S.textContent=`${fp(I)}/${fp(W)}`)}function ae(){if(!p)return;let{secrets:I,discovered:W,nextSecret:Q}=ce();p.innerHTML="";let ve=document.createElement("div");if(ve.className="journal-next-hint",Q){let Ce=document.createElement("strong");Ce.textContent=`${Q.animalLabel}: `,ve.appendChild(Ce),ve.appendChild(document.createTextNode(Q.hint))}else ve.textContent=Rn.journalAllDone;p.appendChild(ve),I.forEach(Ce=>{let Xe=document.createElement("button");Xe.type="button",Xe.className="journal-item"+(W.has(Ce.id)?" is-found":"");let tt=document.createElement("span");tt.className="journal-item-title",tt.textContent=Ce.title;let O=document.createElement("span");O.className="journal-item-status",O.textContent=W.has(Ce.id)?"\u0645\u0641\u062A\u0648\u062D":Ce.animalLabel,Xe.append(tt,O),Xe.addEventListener("click",()=>{qe(),u&&u(Ce)}),p.appendChild(Xe)})}function We(){v&&(ae(),v.open||v.showModal(),Ge(),He())}function qe(){v?.open&&v.close()}function Z(I){N&&(N.hidden=!I),He()}function P(I,W=!1){z&&(z.hidden=!I),j&&(j.hidden=!W),ne&&(ne.querySelector("span").textContent=W?"\u0623\u0639\u064A\u062F\u064A \u0627\u0644\u0642\u0637\u0639":Rn.cutCakeBtn),He()}function T(I,W=0){de&&(de.hidden=!I),ke&&(ke.textContent=Zo[W%Zo.length]||Rn.switchMelodyBtn),He()}function V(I,W=!1){Be&&(Be.hidden=!I),Ie&&(Ie.textContent=W?"\u0623\u0639\u064A\u062F\u064A \u0639\u0631\u0636 \u0627\u0644\u062E\u0631\u064A\u0637\u0629":"\u0627\u0641\u062A\u062D\u064A \u062E\u0631\u064A\u0637\u0629 \u0633\u0645\u0627\u0621 \u0661/\u0661"),He()}function Me(I){Ae&&(Ae.hidden=!I),He()}function le(I){_e=!!I,Ge(),He()}function he(I){F&&(F.classList.toggle("is-active",!!I),F.setAttribute("aria-pressed",String(!!I)),R&&(R.textContent=I?Rn.micListening:Rn.micBtn))}function ue(I){U&&(U.style.transform=`scaleX(${Math.max(0,Math.min(1,I))})`)}function $(I){Y=I==="crane"?"crane":"lantern",te.forEach(W=>{let Q=W.dataset.carrier===Y;W.classList.toggle("is-active",Q),W.setAttribute("aria-pressed",String(Q))})}function ee(){ye&&(ye.open||ye.showModal(),Ge(),He())}function we(){ye?.open&&ye.close()}function De(){let I=X?X.value.trim():"";l&&l({text:I,mode:Y}),X&&(X.value=""),we()}return m&&m.addEventListener("click",()=>{Ve(),s&&s()}),g&&g.addEventListener("click",()=>{e&&e()}),M&&M.addEventListener("click",We),F&&F.addEventListener("click",()=>{t&&t()}),G&&G.addEventListener("click",()=>{n&&n()}),ne&&ne.addEventListener("click",()=>{i&&i()}),j&&j.addEventListener("click",()=>{o&&o()}),pe&&pe.addEventListener("click",()=>{r&&r()}),Ee&&Ee.addEventListener("click",()=>{c&&c()}),se&&se.addEventListener("click",()=>{h&&h()}),ze&&ze.addEventListener("click",()=>{d&&d()}),Le&&Le.addEventListener("click",()=>{o&&o()}),ut&&ut.addEventListener("click",()=>{a&&a()}),te.forEach(I=>I.addEventListener("click",()=>$(I.dataset.carrier))),Oe&&Oe.addEventListener("click",De),X&&X.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),De())}),{hideWelcomeGate:Ve,isWelcomeOpen:()=>me,showWhisper:k,openNote:Ye,closeNote:Pe,setJournalProvider:I=>{ce=I},updateDiscoveryCount:ct,setCandleBarVisible:Z,setCakeCutBarVisible:P,setGiftBarVisible:T,setStarMapBarVisible:V,setFireworksBarVisible:Me,setCutsceneActive:le,setMicActive:he,setMicLevel:ue,openWishDrawer:ee,closeWishDrawer:we,isModalOpen:()=>me||K()}}var E_=Zt(()=>{pp()});var H1=_x(()=>{xn();xg();yg();Mg();Tg();Sg();Rg();Cg();Pf();hu();Kg();jg();l_();h_();f_();g_();x_();E_();pp();var Hr=[{portrait:{pos:[.65,2.05,12.2],target:[0,1.35,6.2]},landscape:{pos:[.75,2.05,11.4],target:[0,1.35,6]},limits:{minDist:2.8,maxDist:9.2,minAz:-.78,maxAz:.78,minPol:.62,maxPol:1.52}},{portrait:{pos:[-1.15,2.68,11.45],target:[-3.35,.08,8.9]},landscape:{pos:[-1.55,2.15,11.4],target:[-3.1,.2,8.8]},limits:{minDist:2,maxDist:6.8,minAz:-1.15,maxAz:1.15,minPol:.42,maxPol:1.4}},{portrait:{pos:[.04,2.44,4.45],target:[0,1.24,-.02]},landscape:{pos:[.15,2.08,2.95],target:[0,1.24,-.02]},limits:{minDist:1.8,maxDist:6.8,minAz:-.95,maxAz:.95,minPol:.6,maxPol:1.5}},{portrait:{pos:[.02,1.98,2.02],target:[0,1.28,.06]},landscape:{pos:[.04,1.92,1.72],target:[0,1.28,.06]},limits:{minDist:1,maxDist:3.6,minAz:-1.35,maxAz:1.35,minPol:.5,maxPol:1.48}},{portrait:{pos:[1.25,2.18,-1.15],target:[2.75,1.15,-2.85]},landscape:{pos:[1.45,2.02,-1.45],target:[2.75,1.15,-2.85]},limits:{minDist:1.25,maxDist:18,minAz:-1.8,maxAz:1.2,minPol:.3,maxPol:2.24}},{portrait:{pos:[.05,1.82,-4.18],target:[.55,2.38,-16]},landscape:{pos:[.05,1.85,-4.35],target:[.55,2.38,-16]},limits:{minDist:5.5,maxDist:18.5,minAz:-.68,maxAz:.68,minPol:.55,maxPol:2.24}}],Mu={pos:[.95,1.62,.62],target:[1.02,1.24,-.24]},Jo={pos:[.1,2.05,-4.5],target:[4,9.6,-18]},Eu={pos:[0,2.05,-4.4],target:[0,6.2,-16]},v_={pos:[8.8,8.6,17.2],target:[-.2,1.2,2.2]},T_=.72,S_=24,mp=new A(0,1.4,-.04),U1=new A(2.75,1.1,-2.85),w_=new A(1.6,2,-16),B1=new A(.25,2,-8.8);function b_(s){return s<.72?58:s<1?52:46}function R_(s,e){let t=Hr[s]||Hr[0];return e<.75?t.portrait:t.landscape}async function O1(){let s=document.getElementById("world-canvas"),e=document.getElementById("loading-veil"),t=document.getElementById("context-lost-btn"),n=document.getElementById("btn-audio"),i=document.getElementById("btn-context"),r=document.getElementById("btn-zoom-in"),o=document.getElementById("btn-zoom-out"),a=document.getElementById("btn-reset-view"),l=document.getElementById("btn-overview"),c=Array.from(document.querySelectorAll("[data-preset]")),h=Array.from(document.querySelectorAll("[data-vista]")),u=Jg(),d=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),m=d/f,x=Math.min(window.devicePixelRatio||1,2),g=new jh({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1});g.setPixelRatio(x),g.setSize(d,f,!1),g.toneMapping=Dr,g.toneMappingExposure=.96,g.shadowMap.enabled=!0,g.shadowMap.type=Ir;let _=new yr;_.background=new xe(mi.orangery.skyZenith);let E=new Bo(g),w=new su,M=E.fromScene(w,.04);w.dispose(),_.environment=M.texture,_.environmentIntensity=.2,E.dispose();let S=new Pn(b_(m),m,.1,140),v=R_(0,m);S.position.set(...v.pos);let p=new nu(S,s);p.target.set(...v.target),p.enableDamping=!0,p.dampingFactor=.08,p.enableRotate=!0,p.rotateSpeed=.4,p.enableZoom=!0,p.zoomSpeed=.78,p.enablePan=!1,p.minDistance=2.8,p.maxDistance=9.2,p.minPolarAngle=.62,p.maxPolarAngle=Math.PI*.72,p.touches={ONE:zi.ROTATE,TWO:zi.DOLLY_ROTATE},p.update();let y=new Mn(d,f,{type:pn,samples:g.capabilities.isWebGL2?2:0}),D=new au(g,y);D.setPixelRatio(x),D.setSize(d,f),D.addPass(new lu(_,S));let C=new Vo(new re(d,f),.2,.38,.98);D.addPass(C),D.addPass(new cu);let B=!1,N=g.capabilities.getMaxAnisotropy(),F=await Ig(N),R=Zg({scene:_,pbr:F,initialPresetId:"orangery"});R.setPixelRatioUniform(x);let U=a_({scene:_,preset:mi.orangery,createHeroTulipBouquet:R.createHeroTulipBouquet,maxAnisotropy:N}),G=c_({scene:_,interactive:R.interactive,getGroundY:R.getGroundY,initialPos:R.catAnchorPoints.garden,maxAnisotropy:N,isAudioEnabled:()=>u.isEnabled()}),z=d_({scene:_,interactive:R.interactive,preset:mi.orangery,glowTex:R.glowTex,sparkleTex:R.sparkleTex,getGroundY:R.getGroundY}),ne=m_({scene:_,interactive:R.interactive,preset:mi.orangery,glowTex:R.glowTex,sparkleTex:R.sparkleTex,consoleTopAnchor:U.consoleTopAnchor,onStarIgnite:O=>u.playStarSparkle(O)}),j=__({scene:_,glowTex:R.glowTex,sparkleTex:R.sparkleTex,onBurstAudio:O=>u.playFireworkBurst(O),onNameFormed:()=>R.setButterflyFinale(!0)});U.ready.then(()=>{ne.syncConsoleAnchor(U.consoleTopAnchor)}),new iu().load("world-assets/aarfontein_night_1k.hdr",O=>{O.mapping=Nr,_.environment=O,_.environmentIntensity=.34,M&&(M.dispose(),M=null),B=!0},void 0,()=>{});let de=0,Ee=!1,ke=!1,se=!1,Be=0,ze=0,Ie=0,Ae=0,Le=new Set,ut=new Map(bl.map(O=>[O.id,O])),ye=new A().copy(S.position),X=new A().copy(p.target),Oe=new A,te=new A,Se=new el,Y=new re,me=new ri,_e=new A,ce=new A,K=null,Ge=null;function He(O,Ne=!1){if(Ne||Ee){p.minDistance=T_,p.maxDistance=S_,p.minAzimuthAngle=-1/0,p.maxAzimuthAngle=1/0,p.minPolarAngle=.14,p.maxPolarAngle=Math.PI*.72;return}let Ue=(Hr[O]||Hr[0]).limits;p.minDistance=Ue.minDist,p.maxDistance=Ue.maxDist,p.minAzimuthAngle=Ue.minAz,p.maxAzimuthAngle=Ue.maxAz,p.minPolarAngle=Ue.minPol,p.maxPolarAngle=Ue.maxPol}function Ve(O,Ne,Ue=!1){ye.set(O[0],O[1],O[2]),X.set(Ne[0],Ne[1],Ne[2]),Ue?(se=!1,S.position.copy(ye),p.target.copy(X),p.update()):se=!0}function k(){return bl.find(O=>!Le.has(O.id))||null}function Ye(){let O=k();z.setGuideTarget(O?O.guideAnchor:null),K&&K.updateDiscoveryCount(Le.size,bl.length)}function Pe(O){if(!ut.has(O))return!1;let Ne=!Le.has(O);return Ne&&(Le.add(O),Ye()),Ne}function ct(){let O=u.isEnabled();n.classList.toggle("is-active",O),n.setAttribute("aria-pressed",String(O))}function ae(){Ge&&Ge.stop(),K&&(K.setMicActive(!1),K.setMicLevel(0))}function We(){de===3&&!Ee&&!ke&&R.state.candlesLit?(R.setCeremonyDim(.86),U.setDimFactor(.86)):(R.setCeremonyDim(0),U.setDimFactor(0))}function qe(){if(!R.state.candlesLit)return!1;R.extinguishCandles(),ae(),u.playWhoosh(),G.reactToWind(),Ie&&clearTimeout(Ie),R.setCeremonyDim(-.2),U.setDimFactor(-.2),Ie=setTimeout(()=>{R.setCeremonyDim(0),U.setDimFactor(0)},1900);let O=ut.get("candles");return Pe("candles"),K&&O&&K.showWhisper(O.animalLabel,O.note,6400),ue(),!0}function Z(){de!==3&&$(3,!1),R.state.candlesLit&&qe(),R.triggerCakeCut(),u.playSliceSound(),G.walkTo(R.catAnchorPoints.cake,"EAT",mp),G.spawnHearts(6),K&&K.showWhisper("\u0627\u0644\u0642\u0637\u0629",Rn.cakeCutWhisper,6400),ue()}function P(){Ae&&clearTimeout(Ae),ke=!1,R.setGiftOpen(!1),u.playMusicBox(!1),de=5,Ee=!1,R.setCeremonyDim(.18),U.setDimFactor(.18),He(5,!0),Ve(Eu.pos,Eu.target,!1),G.walkTo(R.catAnchorPoints.terrace,"DANCE",w_),G.celebrate(),R.setButterflyFinale(!1),j.launch(),K&&(K.setCutsceneActive(!0),K.showWhisper("\u0633\u0645\u0627\u0621 \u0644\u064A\u0644\u0629 \u0661/\u0661",Rn.fireworksWhisper,5800)),ue(),Ae=setTimeout(()=>{R.setButterflyFinale(!1),R.setCeremonyDim(0),U.setDimFactor(0),K&&K.setCutsceneActive(!1)},12600)}function T(O=!1){ke=!0,R.setGiftOpen(!0),u.playMusicBox(!0),u.playLanternArp(),He(2,!0),Ve(Mu.pos,Mu.target,O);let Ne=ut.get("musicbox");Pe("musicbox"),K&&Ne&&K.showWhisper(Ne.animalLabel,Ne.note,5800),ue()}function V(){ke=!1,R.setGiftOpen(!1),u.playMusicBox(!1),$(2,!1)}function Me(){ne.triggerStarMap(),u.playLanternArp();let O=ut.get("starmap");Pe("starmap"),K&&(K.setCutsceneActive(!0),K.showWhisper(O?O.animalLabel:"\u0637\u0627\u0626\u0631 \u0627\u0644\u0642\u0645\u0631",Rn.starMapRising,7200)),ue(),ze&&clearTimeout(ze),ze=setTimeout(()=>{de===4&&!Ee&&(He(4,!0),Ve(Jo.pos,Jo.target,!1)),setTimeout(()=>{K&&K.setCutsceneActive(!1)},5800)},2050)}function le({text:O,mode:Ne}){let Ue=(O||"").trim()||dp,Te=Ne==="crane"?"crane":"lantern";de!==5&&$(5,!1),ne.launchWish({text:Ue,mode:Te,startPos:B1}),u.playLanternArp(),K&&K.showWhisper(Te==="crane"?Rn.carrierCrane:Rn.carrierLantern,Te==="crane"?Rn.wishLaunchedCrane:Rn.wishLaunchedLantern,5200)}function he(){let O=k();if(!O){$(5,!1),G.celebrate(),K&&K.showWhisper("\u0627\u0644\u0642\u0637\u0629",Rn.journalAllDone,5600);return}K&&K.showWhisper("\u0627\u0644\u0642\u0637\u0629",O.hint,6400),$(O.vistaIndex,!1),ce.set(O.guideAnchor[0],O.guideAnchor[1],O.guideAnchor[2]);let Ne=O.id==="lotus"?R.catAnchorPoints.pond:O.id==="candles"?R.catAnchorPoints.cake:O.id==="starmap"?R.catAnchorPoints.starmap:R.catAnchorPoints.table;z.showPawTrail(G.getPosition(),Ne),G.guideTo(Ne,ce),R.attractButterfliesToPoint(ce,4)}Ge=$g({onIntensity:O=>{R.setBreathLean(O),K&&K.setMicLevel(O)},onBlowComplete:()=>qe(),onDenied:()=>{ae(),K&&K.showWhisper("\u0627\u0644\u0642\u0637\u0629",Rn.micDenied,5200)}}),K=M_({onEnterWorld:()=>{u.enable(),G.preloadAudio(),ct(),u.playLanternArp(),G.spawnHearts(4),setTimeout(()=>{let O=k();O&&de===0&&!K.isModalOpen()&&K.showWhisper(O.animalLabel,O.hint,6400)},850)},onFollowCat:he,onBlowMic:async()=>{if(!R.state.candlesLit)return;if(Ge.isActive()){ae();return}K.setMicActive(!0),await Ge.start()||K.setMicActive(!1)},onBlowTap:qe,onCutCake:Z,onRelightCandles:()=>{R.relightCandles(),R.resetCakeCut(),u.playChime(659.25),We(),ue()},onLaunchFireworks:P,onOpenWish:()=>K.openWishDrawer(),onLaunchWish:le,onSwitchMelody:()=>{let O=(u.getMusicBoxMelody()+1)%Zo.length;u.setMusicBoxMelody(O),R.cycleMusicBoxSpin(),K.setGiftBarVisible(!0,O),K.showWhisper("\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649",`${Rn.melodyChangedPrefix}${Zo[O]}`,3800)},onCloseGift:V,onOpenSecretFromJournal:O=>{O&&($(O.vistaIndex,!1),Le.has(O.id)?K.openNote({badge:O.animalLabel,title:O.title,body:O.id==="envelope"?Ko.body:O.note}):K.showWhisper(O.animalLabel,O.hint,6400))},onOpenStarMap:Me}),K.setJournalProvider(()=>({secrets:bl,discovered:Le,nextSecret:k()})),Ye(),p.addEventListener("start",()=>{se=!1,ze&&(clearTimeout(ze),ze=0)});function ue(){c.forEach(Ne=>{let Ue=Ne.dataset.preset===R.state.presetId;Ne.classList.toggle("is-active",Ue),Ne.setAttribute("aria-pressed",String(Ue))}),h.forEach(Ne=>{let Ue=Number(Ne.dataset.vista),Te=!Ee&&Ue===de;Ne.classList.toggle("is-active",Te),Ne.setAttribute("aria-pressed",String(Te))}),l.classList.toggle("is-active",Ee),l.setAttribute("aria-pressed",String(Ee));let O=!Ee&&de===3;i.dataset.mode=O?"candles":"lantern",i.setAttribute("aria-label",O?"\u0625\u0637\u0641\u0627\u0621 \u0623\u0648 \u0625\u0634\u0639\u0627\u0644 \u0627\u0644\u0634\u0645\u0648\u0639":"\u0625\u0637\u0644\u0627\u0642 \u0623\u0645\u0646\u064A\u0629 \u0644\u0644\u0633\u0645\u0627\u0621"),i.classList.toggle("is-candles-out",O&&!R.state.candlesLit),K&&(K.setCandleBarVisible(O&&R.state.candlesLit&&!ke),K.setCakeCutBarVisible(O&&!R.state.candlesLit&&!ke,R.isCakeCut()),K.setGiftBarVisible(ke,u.getMusicBoxMelody()),K.setStarMapBarVisible(!Ee&&de===4&&!ke,ne.isStarMapOpen()),K.setFireworksBarVisible(!Ee&&de===5&&!ke))}function $(O,Ne=!1){ze&&(clearTimeout(ze),ze=0),de=(O%Hr.length+Hr.length)%Hr.length,Ee=!1,de!==2&&ke&&(ke=!1,R.setGiftOpen(!1),u.playMusicBox(!1)),de!==3&&ae(),de!==4&&ne.finishRisingPaper(),K&&K.setCutsceneActive(!1),He(de,!1);let Ue=R_(de,S.aspect);Ve(Ue.pos,Ue.target,Ne);let Te=R.catAnchorPoints;de===0?G.walkTo(Te.garden,"SIT",S.position):de===1?G.walkTo(Te.pond,"SIT",new A(-3.2,.2,8.9)):de===2?G.walkTo(Te.table,"SIT",mp):de===3?G.walkTo(Te.cake,"SIT",mp):de===4?G.walkTo(Te.starmap,"SIT",U1):de===5&&G.walkTo(Te.terrace,"SIT",w_),We(),ue()}function ee(O=!1){Ee=!0,ke=!1,ae(),R.setCeremonyDim(0),U.setDimFactor(0),He(de,!0),Ve(v_.pos,v_.target,O),ue()}function we(O,Ne=!1){Oe.subVectors(S.position,p.target);let Ue=Math.max(.01,Oe.length()),Te=$e.clamp(Ue*O,p.minDistance,p.maxDistance);Oe.normalize().multiplyScalar(Te),X.copy(p.target),ye.copy(p.target).add(Oe),ye.y=Math.max(.45,ye.y),Ne?(se=!1,S.position.copy(ye),p.update()):se=!0}function De(O,Ne=!0){let Ue=$e.clamp(O,T_,S_);Oe.subVectors(S.position,p.target),Oe.lengthSq()<1e-4&&Oe.set(0,.35,1),Oe.normalize().multiplyScalar(Ue),X.copy(p.target),ye.copy(p.target).add(Oe),ye.y=Math.max(.45,ye.y),Ne?(se=!1,S.position.copy(ye),p.update()):se=!0}function I(O,Ne=!1){mi[O]&&(R.setPreset(O,Ne),Ne&&(U.setPreset(mi[O],1),z.setPreset(mi[O],1),ne.setPreset(mi[O],1)),ue())}c.forEach(O=>{O.addEventListener("click",()=>{I(O.dataset.preset,!1),u.playChime(O.dataset.preset==="orangery"?523.25:O.dataset.preset==="courtyard"?440:587.33)})}),h.forEach(O=>{O.addEventListener("click",()=>{$(Number(O.dataset.vista),!1),u.playChime(493.88)})}),r.addEventListener("click",()=>we(.68)),o.addEventListener("click",()=>we(1.42)),a&&a.addEventListener("click",()=>{ke?Ve(Mu.pos,Mu.target,!1):$(de,!1),u.playChime(440)}),l.addEventListener("click",()=>{Ee?$(de,!1):ee(!1),u.playChime(392)}),n.addEventListener("click",()=>{u.toggle()&&G.preloadAudio(),ct()}),i.addEventListener("click",()=>{!Ee&&de===3?R.state.candlesLit?qe():(R.relightCandles(),R.resetCakeCut(),u.playChime(659.25),We(),ue()):K.openWishDrawer()});let W=null;function Q(O,Ne){let Ue=s.getBoundingClientRect();Y.x=(O-Ue.left)/Ue.width*2-1,Y.y=-((Ne-Ue.top)/Ue.height)*2+1}s.addEventListener("pointerdown",O=>{if(!O.isPrimary){W=null;return}W={x:O.clientX,y:O.clientY,t:performance.now()}}),s.addEventListener("pointermove",O=>{O.isPrimary&&(Q(O.clientX,O.clientY),Se.setFromCamera(Y,S),S.getWorldDirection(_e),me.setFromNormalAndCoplanarPoint(_e,p.target),Se.ray.intersectPlane(me,te)&&R.setTouchPoint(te,.72))}),s.addEventListener("pointerup",O=>{if(!O.isPrimary||!W||O.target!==s||K.isModalOpen()){W=null;return}let Ne=Math.hypot(O.clientX-W.x,O.clientY-W.y);if(W=null,Ne>=18)return;Q(O.clientX,O.clientY),Se.setFromCamera(Y,S);let Ue=Se.intersectObjects(R.interactive,!1);if(Ue.length>0){let Te=Ue[0],rt=Te.object.userData.interact;if(R.setTouchPoint(Te.point,1),rt==="cake")R.state.candlesLit?qe():R.isCakeCut()?(R.relightCandles(),R.resetCakeCut(),u.playChime(659.25),We(),ue()):Z();else if(rt==="cat"){G.pet(),u.playChime(783.99);let xt=k();xt?K.showWhisper(xt.animalLabel,xt.hint,6e3):K.showWhisper("\u0627\u0644\u0642\u0637\u0629",Rn.journalAllDone,5200)}else if(rt==="bird"){z.hopBird(),u.playBirdChirp();let xt=ut.get("starmap");!Le.has("starmap")&&xt?K.showWhisper(xt.animalLabel,xt.hint,6200):K.showWhisper("\u0637\u0627\u0626\u0631 \u0627\u0644\u0642\u0645\u0631",Rn.birdWishHint,5800)}else if(rt==="envelope"){let xt=R.toggleEnvelope();u.playChime(587.33),xt&&(Pe("envelope"),K.openNote({badge:Ko.subtitle,title:Ko.title,body:Ko.body}))}else if(rt==="jar"){R.triggerJar(),u.playChime(783.99);let xt=yu[Be%yu.length];Be++,Pe("jar"),K.openNote({badge:"\u062C\u0631\u0629 \u0627\u0644\u064A\u0631\u0627\u0639\u0627\u062A",title:"\u0631\u0633\u0627\u0644\u0629 \u062F\u0627\u0641\u0626\u0629",body:xt})}else if(rt==="gift")R.state.giftOpen?V():T(!1);else if(rt==="starmap")Me();else if(rt==="balloon")R.nudgeBalloon(Te.object.userData.idx),u.playChime(523.25+Te.object.userData.idx%4*55),K.showWhisper("\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0628\u0627\u0644\u0648\u0646",y_,5400);else if(rt==="lotus"){R.triggerPondRipple(Te.uv,Te.point),z.attractKoiToPondPoint(Te.point),R.attractButterfliesToPoint(Te.point,3.8),u.playChime(659.25);let xt=ut.get("lotus");Pe("lotus"),xt&&K.openNote({badge:xt.animalLabel,title:xt.title,body:xt.note})}else rt==="pond"&&(R.triggerPondRipple(Te.uv,Te.point),z.attractKoiToPondPoint(Te.point),u.playChime(392),K.showWhisper("\u0633\u0645\u0643\u0627\u062A \u0627\u0644\u0643\u0648\u064A",Rn.pondWhisper,4800));return}Se.ray.at(9.5,te),R.setTouchPoint(te,1),de===5&&te.y>1.4?K.openWishDrawer():te.y>1.8&&(R.launchLantern(te.x,Math.max(1.6,te.y),te.z),u.playLanternArp())}),s.addEventListener("pointercancel",()=>{W=null}),window.addEventListener("resize",()=>{let O=Math.max(1,window.innerWidth),Ne=Math.max(1,window.innerHeight),Ue=O/Ne;x=Math.min(window.devicePixelRatio||1,2),S.aspect=Ue,S.fov=b_(Ue),S.updateProjectionMatrix(),g.setPixelRatio(x),g.setSize(O,Ne,!1),D.setPixelRatio(x),D.setSize(O,Ne),C.setSize(O,Ne),R.setPixelRatioUniform(x)});let ve=!1;s.addEventListener("webglcontextlost",O=>{O.preventDefault(),ve=!0,t.hidden=!1}),s.addEventListener("webglcontextrestored",()=>{ve=!1,t.hidden=!0}),t.addEventListener("click",()=>window.location.reload()),He(0,!1),ue();try{await g.compileAsync(_,S)}finally{e.classList.add("is-hidden"),e.dataset.ready="true"}let Ce=new Pr;Ce.connect(document);let Xe=performance.now();function tt(){if(requestAnimationFrame(tt),ve)return;Ce.update();let O=Math.min(Ce.getDelta(),.05),Ne=performance.now(),Ue=Math.min(.35,Math.max(.001,(Ne-Xe)/1e3));Xe=Ne;let Te=Ce.getElapsed();if(se){let yn=1-Math.exp(-4.4*Ue);S.position.lerp(ye,yn),p.target.lerp(X,yn),S.position.distanceTo(ye)<.015&&p.target.distanceTo(X)<.015&&(S.position.copy(ye),p.target.copy(X),se=!1)}p.update(),p.target.x=$e.clamp(p.target.x,-11,11),p.target.y=$e.clamp(p.target.y,.12,14),p.target.z=$e.clamp(p.target.z,-20,14),S.position.y=Math.max(.45,S.position.y);let rt=mi[R.state.presetId],xt=1-Math.exp(-3.4*O);R.update(Te,O),U.setPreset(rt,xt),z.setPreset(rt,xt),ne.setPreset(rt,xt),U.update(Te,O),ne.update(Te,O),j.update(Te,O),G.update(O),z.update(Te,O),D.render()}requestAnimationFrame(tt),window.__WORLD_DEBUG__={enterWorld:()=>{K.hideWelcomeGate(),u.enable(),G.preloadAudio(),ct()},setVista:(O,Ne=!0)=>$(O,Ne),setPreset:(O,Ne=!0)=>I(O,Ne),setZoom:O=>De(O,!0),setOverview:(O=!0)=>ee(O),openGiftMacro:(O=!0)=>{de=2,T(O)},closeGift:()=>V(),toggleCandles:()=>(R.state.candlesLit?qe():(R.relightCandles(),R.resetCakeCut(),We(),ue()),R.state.candlesLit),extinguishCandles:()=>qe(),cutCake:()=>Z(),launchFireworks:()=>P(),previewFireworksNaba:()=>{de=5,Ee=!1,R.setCeremonyDim(.18),U.setDimFactor(.18),He(5,!0),Ve(Eu.pos,Eu.target,!0),R.snapButterfliesToFinale(),j.debugSeek(5.2),ue()},triggerStarMap:()=>Me(),finishStarMapInstant:()=>{ne.triggerStarMap(),ne.finishRisingPaper(),de=4,He(4,!0),Ve(Jo.pos,Jo.target,!0),Pe("starmap"),ue()},showSkyMapPose:()=>{He(4,!0),Ve(Jo.pos,Jo.target,!0)},launchWish:(O=dp,Ne="lantern")=>le({text:O,mode:Ne}),openAllProps:()=>R.openAllProps(),followCat:()=>he(),getPresets:()=>[...Pg],getStats:()=>({drawCalls:g.info.render.calls,triangles:g.info.render.triangles,geometries:g.info.memory.geometries,textures:g.info.memory.textures,preset:R.state.presetId,vista:de,overview:Ee,giftOpen:R.state.giftOpen,candlesLit:R.state.candlesLit,cakeCut:R.isCakeCut(),dimFactor:Number(R.state.dimFactor.toFixed(2)),discoveredCount:Le.size,starMapOpen:ne.isStarMapOpen(),starMapState:ne.getStarMapState(),fireworks:j.getDebugInfo(),companions:z.getDebugInfo(),hdrLoaded:B,catLoaded:G.isLoaded(),catDebug:G.getDebugInfo(),decorLoaded:U.isLoaded(),decorCount:U.getLoadedCount(),welcomeOpen:K.isWelcomeOpen(),cameraDistance:Number(S.position.distanceTo(p.target).toFixed(2)),viewport:[window.innerWidth,window.innerHeight]})}}O1().catch(s=>{console.error("3D world init failed:",s);let e=document.getElementById("loading-veil");e&&e.classList.add("is-hidden")})});export default H1();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
