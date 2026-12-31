var ac=Object.defineProperty;var oc=(e,t,n)=>t in e?ac(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var S=(e,t,n)=>(oc(e,typeof t!="symbol"?t+"":t,n),n),Yi=(e,t,n)=>{if(!t.has(e))throw TypeError("Cannot "+n)};var g=(e,t,n)=>(Yi(e,t,"read from private field"),n?n.call(e):t.get(e)),C=(e,t,n)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,n)},ye=(e,t,n,r)=>(Yi(e,t,"write to private field"),r?r.call(e,n):t.set(e,n),n);var I=(e,t,n)=>(Yi(e,t,"access private method"),n);var za=Array.isArray,lc=Array.prototype.indexOf,Wn=Array.prototype.includes,sc=Array.from,Wr=Object.keys,qn=Object.defineProperty,Jt=Object.getOwnPropertyDescriptor,cc=Object.getOwnPropertyDescriptors,uc=Object.prototype,fc=Array.prototype,Qo=Object.getPrototypeOf,Co=Object.isExtensible;const an=()=>{};function dc(e){for(var t=0;t<e.length;t++)e[t]()}function hc(){var e,t,n=new Promise((r,i)=>{e=r,t=i});return{promise:n,resolve:e,reject:t}}const Y=2,Rn=4,Ua=8,el=1<<24,ct=16,st=32,Et=64,tl=128,Fa=256,xe=512,$e=1024,ke=2048,Oe=4096,Qe=8192,Ie=16384,Ht=32768,ur=1<<25,sn=65536,Xr=1<<17,vc=1<<18,Xn=1<<19,gc=1<<20,Jr=1<<25,Gn=1<<21,nn=1<<22,Fe=1<<23,pc=1<<27,et=1<<26,zn=Symbol("$state"),nl=Symbol("component"),mc=Symbol("legacy props"),Br=Symbol("attributes"),aa=Symbol("class"),oa=Symbol("style"),rr=Symbol("text"),lr=Symbol("form reset");var Xo;const wi=!!((Xo=globalThis.document)!=null&&Xo.contentType)&&globalThis.document.contentType.includes("xml"),$r=3,Rr=8;function rl(e){return e===this.v}function il(e,t){return e!=e?t==t:e!==t||e!==null&&typeof e=="object"||typeof e=="function"}function bc(e){return!il(e,this.v)}function yc(e){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function wc(e){throw new Error("https://svelte.dev/e/effect_in_teardown")}function _c(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function kc(e){throw new Error("https://svelte.dev/e/effect_orphan")}function xc(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Ec(){throw new Error("https://svelte.dev/e/hydration_failed")}function al(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function Sc(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function Cc(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function Tc(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function Ac(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}function $c(){console.warn("https://svelte.dev/e/derived_inert")}function Ir(e){console.warn("https://svelte.dev/e/hydration_mismatch")}function Rc(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function Ic(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}let Ha=!1;let Va=!1;const Pc=1,Ba="[",Lc="[!",la="[?",ol="]",Vt={},Ae=Symbol("uninitialized"),ja="http://www.w3.org/1999/xhtml",Oc="http://www.w3.org/2000/svg",Mc="http://www.w3.org/1998/Math/MathML",Nc="@attach";let yn=[];function ll(){var e=yn;yn=[],dc(e)}function _i(e){if(yn.length===0&&!sr){var t=yn;queueMicrotask(()=>{t===yn&&ll()})}yn.push(e)}function Dc(){for(;yn.length>0;)ll()}let M=!1;function ot(e){M=e}let j;function Ve(e){if(e===null)throw Ir(),Vt;return j=e}function In(){return Ve(At(j))}function de(e){if(M){if(At(j)!==null)throw Ir(),Vt;j=e}}function Ka(e=1){if(M){for(var t=e,n=j;t--;)n=At(n);j=n}}function sl(e=!0){for(var t=0,n=j;;){if($t(n)===Rr){var r=cn(n)??"";if(r===ol){if(t===0)return n;t-=1}else(r===Ba||r===Lc||r.startsWith(la)||r[0]==="["&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=At(n);e&&Wa(n),n=i}}function Ya(e){if(!e||$t(e)!==Rr)throw Ir(),Vt;return cn(e)??""}function qi(e){return((D==null?void 0:D.get(e))??e).v}function To(e){var t=Rt&&e.wv<=Ci?q==null?void 0:q.reverted_values.get(e):void 0;return(t??(D==null?void 0:D.get(e))??e).v}function xt(e){if(typeof e!="object"||e===null||zn in e||nl in e)return e;const t=Qo(e);if(t!==uc&&t!==fc)return e;var n=new Map,r=za(e),i=H(0),a=Tn,l=f=>{if(Tn===a)return f();var c=K,d=Tn;Tt(null),Mo(a);var h=f();return Tt(c),Mo(d),h};r&&n.set("length",H(e.length));var s=(f,c)=>l(()=>{var d=c!=null&&c.writable?c.value:Ae,h=H(d);try{h.v=xt(d)}catch{}return h});return new Proxy(e,{defineProperty(f,c,d){(!("value"in d)||d.configurable===!1||d.enumerable===!1||d.writable===!1)&&Sc(),Yr(i);var h=n.get(c);return h===void 0?l(()=>{var p=H(d.value);return n.set(c,p),p}):Wt(h,d.value,!0),!0},deleteProperty(f,c){Yr(i);var d=n.get(c);return d===void 0&&c in f&&(d=s(c,Jt(f,c)),n.set(c,d)),d!==void 0&&(Wt(d,Ae),Io(i)),!0},get(f,c,d){var b;if(c===zn)return e;var h=n.get(c),p=c in f;if(h===void 0&&(!p||(b=Jt(f,c))!=null&&b.writable)&&(h=l(()=>{var k=xt(p?f[c]:Ae),T=H(k);return T}),n.set(c,h)),h!==void 0){var m=o(h);return m===Ae?void 0:m}return Reflect.get(f,c,d)},getOwnPropertyDescriptor(f,c){var m;(m=this.has)==null||m.call(this,f,c);var d=Reflect.getOwnPropertyDescriptor(f,c),h=n.get(c);if(h!==void 0){var p=o(h);if(p===Ae)return;if(d&&"value"in d)d.value=p;else return{enumerable:!0,configurable:!0,value:p,writable:!0}}return d},has(f,c){var m;if(c===zn)return!0;var d=n.get(c),h=d===void 0&&Reflect.has(f,c);if(d!==void 0||(X!==null||K!==null)&&(!h||(m=Jt(f,c))!=null&&m.writable)){d===void 0&&(d=l(()=>{var b=h?xt(f[c]):Ae,k=H(b);return k}),n.set(c,d));var p=o(d);return p!==Ae}return h},set(f,c,d,h){Yr(i);var p=n.get(c),m=c in f;if(r&&c==="length")for(var b=d;b<qi(p);b+=1){var k=n.get(b+"");k===void 0&&b in f&&(k=s(b+"",Jt(f,b)),n.set(b+"",k)),k!==void 0&&Wt(k,Ae)}var T=Jt(f,c);if(p===void 0)(!m||T!=null&&T.writable)&&(p=s(c,T),Wt(p,xt(d)),n.set(c,p));else{m=qi(p)!==Ae;var O=l(()=>xt(d));Wt(p,O)}if(T!=null&&T.set&&T.set.call(h,d),!m){if(r&&typeof c=="string"){var x=n.get("length"),U=Number(c);Number.isInteger(U)&&U>=qi(x)&&Wt(x,U+1)}Io(i)}return!0},ownKeys(f){o(i);var c=Reflect.ownKeys(f).filter(p=>{var m=n.get(p);return m===void 0||To(m)!==Ae});for(var[d,h]of n)To(h)!==Ae&&!(d in f)&&c.push(d);return c},setPrototypeOf(){Cc()}})}function Ao(e){try{if(e!==null&&typeof e=="object"&&zn in e)return e[zn]}catch{}return e}function cl(e,t){return Object.is(Ao(e),Ao(t))}let mt=null;var kt,sa,ul=al,fl=al;function zc(){if(kt===void 0){kt=window,sa=document;var e=Element.prototype,t=Node.prototype,n=Text.prototype;ul=Jt(t,"firstChild").get,fl=Jt(t,"nextSibling").get,Co(e)&&(e[aa]=void 0,e[Br]=null,e[oa]=void 0,e.__e=void 0),Co(n)&&(n[rr]=void 0)}}function Uc(e){return document.createTextNode(e)}function fr(){return document.createTextNode("")}function Zr(){return document.createTextNode("")}function Me(e){return ul.call(e)}function At(e){return fl.call(e)}function pe(e,t){if(!M)return Me(e);var n=Me(j);if(n===null)n=Pn(j,fr());else if(t&&$t(n)!==$r){var r=fr();return Bt(n,r),Ve(r),r}return t&&ki(n),Ve(n),n}function mn(e,t=!1){if(!M){var n=Me(e);return Bc(n)&&cn(n)===""?At(n):n}if(t){if($t(j)!==$r){var r=fr();return j&&Bt(j,r),Ve(r),r}ki(j)}return j}function bn(e,t=!1){if(!M)return Me(e);var n=pe(e,t);return de(e),n}function se(e,t=1,n=!1){let r=M?j:e;for(var i;t--;)i=r,r=At(r);if(!M)return r;if(n){if($t(r)!==$r){var a=fr();return r===null?i&&Kc(i,a):Bt(r,a),Ve(a),a}ki(r)}return Ve(r),r}function Fc(e){e.textContent=""}function Hc(){if(Je===null)return!1;var e=X.f;return(e&Ht)!==0}function qa(e,t,n){return t==null||t===ja?document.createElement(e):document.createElementNS(t,e)}function ca(){return document.createDocumentFragment()}function Vc(e=""){return document.createComment(e)}function Ga(e,t,n=""){if(t.startsWith("xlink:")){e.setAttributeNS("http://www.w3.org/1999/xlink",t,n);return}return e.setAttribute(t,n)}function ki(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&$t(t)===$r;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function Bc(e){return e instanceof Comment}function $t(e){if(e!=null)return e.nodeType}function rn(e){return e.nodeName}function Qr(e){return e.lastChild}function jc(e){return e.parentNode}function Pn(e,t){return e.appendChild(t)}function Bt(e,t){e.before(t)}function Kc(e,t){e.after(t)}function Wa(e){e.remove()}function Yc(e,t){return e.removeChild(t)}function qc(e,t){e.nodeValue=t}function cn(e){return e.nodeValue}function ua(e,t){e.value=t??""}function Gc(e,t){e.checked=t}function Wc(e,t){const n=e.value;e.defaultValue=t,e.value=n}function Xc(e,t){const n=e.checked;e.defaultChecked=t,e.checked=n}function xi(e,t){return e.getAttribute(t)}function Cn(e,t){e.removeAttribute(t)}function ei(e,t){return e.hasAttribute(t)}function fa(e,t){e.innerHTML=t}function dl(e,t){return document.importNode(e,t)}function hl(e,t,n,r){e.addEventListener(t,n,r)}function vl(e,t,n,r){e.removeEventListener(t,n,r)}function Jc(e,t,n,r){e.style.setProperty(t,n,r)}function Zc(e,t){e.style.removeProperty(t)}function Qc(e,t){e.style.cssText=t}function eu(e,t,n){e.classList.toggle(t,n)}function tu(e){var t=X;if(t===null)return e;if(!(t.f&Ht)&&!(t.f&Rn))throw e;Ei(e,t)}function Ei(e,t){if(e===Vt)throw e;if(!(t!==null&&t.f&Ie)){for(;t!==null;){if(t.f&tl&&!(t.f&(Ie|ur))){if(!(t.f&Ht))throw e;try{t.b.error(e);return}catch(n){e=n}}t=t.parent}throw e}}const nu=-7169;function Ze(e,t){e.f=e.f&nu|t}function Pr(e){e.f&xe||e.edges===null?Ze(e,$e):Ze(e,Oe)}let Pe=null;function ti(e){Pe=e}function Kt(e,t=!1,n){Pe={p:Pe,i:!1,c:null,e:null,s:e,x:null,r:X,l:null}}function Yt(e){var t=Pe,n=t.e;if(n!==null){t.e=null;for(var r of n)Vl(r)}return e!==void 0&&(t.x=e),t.i=!0,Pe=t.p,Xa(e)}function Xa(e={}){return qn(e,nl,{value:!0}),e}function gl(){return!0}function pl(e,t,n,r){var i=t.map(Ja);{r(i);return}}function ru(e){for(;e.merged!==null;)e=e.merged;return e}let on=null,Nn=null,W=null,Ur=null,q=null;function da(e){q=e}function ni(e){var t=q={reverted_values:new Map(q==null?void 0:q.reverted_values),derived_cache:new Map,parent:q};for(const[n,r]of e??[])t.reverted_values.set(n,r);return t}function ml(e){for(var t=q;t!==null;t=t.parent)t.reverted_values.delete(e),t.derived_cache.clear()}let D=null,ze=null,he=null,ha=null;var Gi=new Set;let sr=!1,cr=null,jr=null;var $o=0,gn=null,Wi=0;let iu=1,Xi=null;var pr,mr,We,bt,Fn,nt,rt,Qt,en,Ia,li,br,va,Hn,Kr,si,bl,yr,ga,ci,yl,Pa,au,ui,wl,fi,_l,di,kl,wr,pa,kn,ir,zt,pn,La,ou,_r,ma,kr,ba,xr,ya,Oa,lu,xn,ar;const hi=class hi{constructor(){C(this,br);C(this,Hn);C(this,si);C(this,yr);C(this,ci);C(this,Pa);C(this,ui);C(this,fi);C(this,di);C(this,wr);C(this,kn);C(this,zt);C(this,La);C(this,_r);C(this,kr);C(this,xr);C(this,Oa);C(this,xn);S(this,"id",iu++);S(this,"started",!1);S(this,"linked",!0);S(this,"prev",null);S(this,"next",null);S(this,"async_deriveds",new Map);S(this,"current",new Map);S(this,"previous",new Map);S(this,"records",null);S(this,"folded",[]);C(this,pr,new Map);C(this,mr,new Map);C(this,We,new Map);C(this,bt,[]);C(this,Fn,null);C(this,nt,new Map);C(this,rt,[]);C(this,Qt,new Set);C(this,en,new Set);S(this,"is_fork",!1);S(this,"merged",null);S(this,"merge_requests",new Set);C(this,Ia,!1);C(this,li,!1);Nn===null?on=Nn=this:(Nn.next=this,this.prev=Nn),Nn=this}is_skipped(t){for(var n=t;n!==null;n=n.parent)if(I(this,Hn,Kr).call(this,n))return!0;return!1}is_blocked_by(t,n=null){return!1}is_boundary_ready(t){return!0}skip_effect(t){g(this,Qt).add(t),g(this,en).delete(t)}unskip_effect(t){(g(this,Qt).delete(t)||!g(this,en).has(t)&&(t.f&Jr||this.folded.some(n=>g(n,Qt).has(t))))&&this.revalidate_branch(t),g(this,en).add(t)}unskip_new_effect(t){g(this,en).add(t)}revalidate_branch(t){for(var n=t.first;n!==null;n=n.next){var r=n.f;!(r&(Ie|Qe))&&!I(this,Hn,Kr).call(this,n)&&(!(r&(st|Et|Xr))&&n.fn!==null&&this.schedule(n,Oe),this.revalidate_branch(n))}}capture(t,n,r,i=!1,a=null){var l=this.previous.get(t),s=fu(this,t);l===void 0&&(l=s==null?void 0:s.previous.get(t),l===void 0&&(t.v!==Ae||!(t.f&(Y|nn)))&&(l={v:t.v,wv:t.wv,e:(t.f&Fe)!==0,assigned:(t.f&et)!==0}),l!==void 0&&this.previous.set(t,l)),Rt?ml(t):l!==void 0&&(q==null||q.reverted_values.set(t,l),q==null||q.derived_cache.clear());var f={v:n,wv:r?t.wv:Qa(),e:i,assigned:(t.f&Y)!==0,async:(t.f&nn)!==0};this.current.set(t,f),Fr&&(Zt??(Zt=new Set)).add(t),D==null||D.set(t,f),r&&Za(),ze==null||ze.delete(t),!this.is_fork&&s!==null&&s.previous.set(t,f),!this.is_fork&&!r&&s===null&&du(t,f),r||(gn=null,Wi=0,this.mark(t,ke,a),gn=null)}deactivate(){W=Ur=D=ze=he=null}flush(){var n;var t=ni(this.previous);try{if(I(this,yr,ga).call(this),Gi.size>0)for(const r of Gi)Gi.delete(r),r.linked&&!g(r,li)&&I(n=r,yr,ga).call(n)}finally{$o=0,ha=null,cr=null,jr=null,q=t.parent,this.deactivate()}}discard(){var t;I(this,_r,ma).call(this,g(this,mr));for(const n of this.async_deriveds.values())n.reject(Po);I(this,xn,ar).call(this),(t=g(this,Fn))==null||t.resolve()}commit_writes(){}increment(t){}decrement(t){}oncommit(t){g(this,pr).set(t,Je!=null&&Je.size?Je:null)}ondiscard(t){g(this,mr).set(t,Je!=null&&Je.size?Je:null)}settled(){return(g(this,Fn)??ye(this,Fn,hc())).promise}static ensure(){if(W===null){const t=W=new hi;Ur===null&&!sr&&_i(()=>{t.started||t.flush()})}return W}activate(){W=this,he=this,Xi!==this.id&&(Xi=null);{D=ze=null;return}}get_record(t){var i,a;for(var n=(i=this.records)==null?void 0:i.get(t),r=this.folded.length;n===void 0&&r--;)n=(a=this.folded[r].records)==null?void 0:a.get(t);return n}mark(t,n,r=null){var i=t.reactions;if(i!==null){var a=i.length;if(Wi+=a,Wi>1e5&&gn===null&&(gn=new Set),gn!==null){if(gn.has(t))return;gn.add(t)}for(var l=0;l<a;l++){var s=i[l],f=s.f,c=(f&ke)===0;if(f&Y){c&&Ze(s,n);var d=s;ze==null||ze.delete(d),this.mark(d,Oe,r)}else if(c){var h=s;f&ct&&De!==null&&(Ze(h,n),De.add(h)),r!==null?(Ze(h,n),r.push(h)):this.schedule(h,n)}}}}schedule(t,n){if(ha=t,he!==null&&he!==this&&t!==K){I(this,kn,ir).call(this,t,t.f&Gn?n:Oe);return}if(Ur!==this&&K===null){if(this.prev!==null||this.next!==null||this.is_fork){I(this,kn,ir).call(this,t,Oe);return}n=Oe}I(this,kr,ba).call(this,t,n)}};pr=new WeakMap,mr=new WeakMap,We=new WeakMap,bt=new WeakMap,Fn=new WeakMap,nt=new WeakMap,rt=new WeakMap,Qt=new WeakMap,en=new WeakMap,Ia=new WeakMap,li=new WeakMap,br=new WeakSet,va=function(){return!1},Hn=new WeakSet,Kr=function(t){return g(this,Qt).has(t)||(t.f&Jr)!==0&&!g(this,en).has(t)},si=new WeakSet,bl=function(){var t=[];for(const a of g(this,rt))if(!(a.f&Ie||!(a.f&(ke|Oe)))){for(var n=a,r=!1;n.parent!==null;){n=n.parent;var i=n.f;if(i&(Et|st)){if(!(i&$e)){r=!0;break}n.f^=$e}}r||t.push(n)}return ye(this,rt,[]),t},yr=new WeakSet,ga=function(){var n;for(var t=this;t!==null;)t=I(n=t,ci,yl).call(n)},ci=new WeakSet,yl=function(){var b,k,T,O;if(W=Ur=this,g(this,bt).length>0){for(const x of g(this,bt)){var t=g(this,We).get(x)??0;t<=1?g(this,We).delete(x):g(this,We).set(x,t-1)}g(this,bt).length=0}if(q==null||q.derived_cache.clear(),this.started=!0,Xi=this.id,g(this,nt).size>0){for(const[x,U]of g(this,nt))I(this,kr,ba).call(this,x,U);g(this,nt).clear()}this.activate();for(var n=cr=[],r=[],i=jr=[];g(this,rt).length>0;){$o++>1e3&&(I(this,xn,ar).call(this),cu());for(const x of I(this,si,bl).call(this))try{I(this,ui,wl).call(this,x,n,r)}catch(U){throw wa(x,!0),I(this,br,va).call(this)||this.discard(),U}if(g(this,rt).length>0){for(const x of r)g(this,rt).push(x);for(const x of n)g(this,rt).push(x);r.length=0,n.length=0}}if(W=null,i.length>0){var a=hi.ensure();for(const x of i)x.f&$e||a.schedule(x,Oe)}if(cr=null,jr=null,this.merge_requests.size>0){const x=Array.from(this.merge_requests,ru).filter(U=>U!==this&&U.linked&&!U.is_fork).sort((U,le)=>U.id-le.id);if(this.merge_requests.clear(),x.length>0){I(this,zt,pn).call(this,r),I(this,zt,pn).call(this,n);for(var l=this,s=x.length;s--;){var f=x[s];f!==l&&(I(b=f,wr,pa).call(b,l),l=f)}return l}}if(I(this,br,va).call(this)){I(this,zt,pn).call(this,r),I(this,zt,pn).call(this,n);for(const x of g(this,Qt))wa(x);return i.length>0?W:null}const c=I(this,fi,_l).call(this);if(c)return I(this,zt,pn).call(this,r),I(this,zt,pn).call(this,n),I(k=c,wr,pa).call(k,this),c;I(this,xr,ya).call(this,!0),I(this,_r,ma).call(this,g(this,pr));var d=Fr,h=Zt;try{Fr=!0;var p=Ro(r);Ro(n,p)}finally{Fr=d,Zt=h}(T=g(this,Fn))==null||T.resolve();var m=W;if(g(this,We).size===0&&(g(this,rt).length===0||m!==null)&&I(this,xn,ar).call(this),m!==null&&q!==null)for(const[x,U]of q.reverted_values)((O=m.previous.get(x))==null?void 0:O.wv)!==U.wv&&q.reverted_values.delete(x);return m},Pa=new WeakSet,au=function(t){},ui=new WeakSet,wl=function(t,n,r){t.f^=$e;for(var i=t.first;i!==null;){var a=i.f,l=(a&(st|Et))!==0,s=l&&(a&$e)!==0,f=s||(a&(Qe|Xr))!==0||I(this,Hn,Kr).call(this,i);if(!f&&i.fn!==null){l?i.f^=$e:a&Rn?n.push(i):to(i)&&gr(i);var c=i.first;if(c!==null){i=c;continue}}for(;i!==null;){var d=i.next;if(d!==null){i=d;break}i=i.parent}}},fi=new WeakSet,_l=function(){for(var t=this.prev;t!==null;t=t.prev)if(!t.is_fork&&I(this,di,kl).call(this,t))return t;return null},di=new WeakSet,kl=function(t){for(const n of this.current.keys())if(t.current.has(n))return!0;return!1},wr=new WeakSet,pa=function(t){var r,i,a;for(const l of t.merge_requests)this.merge_requests.add(l);t.merge_requests.clear();for(const[l,s]of t.current){if(!this.previous.has(l)){const f=t.previous.get(l);f&&this.previous.set(l,f)}this.current.set(l,s)}for(const[l,s]of t.async_deriveds){const f=this.async_deriveds.get(l);f&&f!==s&&s.promise.then(f.resolve,f.reject),this.async_deriveds.set(l,s)}for(const[l,s]of t.records??[])l.f&ct||((r=this.records)==null||r.get(l),(this.records??(this.records=new Map)).set(l,s),(i=t.records)==null||i.delete(l));if(t.async_deriveds.clear(),g(t,We).size>0){for(const[l,s]of g(t,We))g(this,We).set(l,(g(this,We).get(l)??0)+s);g(t,We).clear()}if(g(t,bt).length>0){for(const l of g(t,bt))g(this,bt).push(l);g(t,bt).length=0}if(g(t,nt).size>0){for(const[l,s]of g(t,nt))I(this,kn,ir).call(this,l,s);g(t,nt).clear()}const n=()=>t.discard();this.oncommit(n),this.ondiscard(n),t.merged=this,I(a=t,xn,ar).call(a)},kn=new WeakSet,ir=function(t,n){(n===ke||g(this,nt).get(t)!==ke)&&g(this,nt).set(t,n)},zt=new WeakSet,pn=function(t){for(var n=0;n<t.length;n+=1){var r=t[n],i=r.f&(ke|Oe);i!==0&&(I(this,kn,ir).call(this,r,r.dv===null?Oe:i),Ze(r,$e))}},La=new WeakSet,ou=function(){},_r=new WeakSet,ma=function(t){Lr(()=>{for(const[r,i]of t){if(i===null){r(this);continue}var n=ni();for(const[a,l]of i)n.reverted_values.has(a)&&n.reverted_values.set(a,l);try{r(this)}finally{q=n.parent}}}),t.clear()},kr=new WeakSet,ba=function(t,n){t.f&ke||Ze(t,n),g(this,rt).push(t)},xr=new WeakSet,ya=function(t=!1){var i,a;var n=this.records;if(n!==null){this.records=null;for(const[l,s]of n)if(!(l.f&(Y|Ie))){var r=(l.f&nn)!==0&&No(s)&&!No(l);if(t&&!r&&(Nl(l,s),l.f&nn))for(let f=on;f!==null;f=f.next)f!==this&&!((i=f.records)!=null&&i.has(l))&&((a=f.async_deriveds.get(l))==null||a.reject(Po));Cu(l)}}},Oa=new WeakSet,lu=function(){},xn=new WeakSet,ar=function(){if(this.linked){var t=this.prev,n=this.next;t===null?on=n:t.next=n,n===null?Nn=t:n.prev=t,this.linked=!1,I(this,xr,ya).call(this)}};let jt=hi,su=null;function ee(e){var t=sr,n=he!==W?he:null;sr=!0;try{for(var r;;){if(Dc(),W===null)return r;W.flush()}}finally{sr=t,he=n}}function cu(){try{xc()}catch(e){Ei(e,ha)}}var Fr=!1,Zt=null;let De=null,Je=null;function uu(e){if((e.f&(Rn|Ht))!==Rn)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function Ro(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&(Ie|Qe))&&!(W!=null&&W.is_skipped(i))&&!uu(i)&&to(i)){De=new Set;var a=hr;if(gr(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&Yl(i),(De==null?void 0:De.size)>0){var l=q;t!==null&&ni(t);var s=Je;Je=new Map(t);try{for(const c of De){if(c.f&(Ie|Qe)||W!=null&&W.is_skipped(c))continue;const d=[c];let h=c.parent;for(;h!==null;)De.has(h)&&(De.delete(h),d.push(h)),h=h.parent;for(let p=d.length-1;p>=0;p--){const m=d[p];m.f&(Ie|Qe)||W!=null&&W.is_skipped(m)||gr(m)}}}finally{Je=s,De==null||De.clear(),q=l}}if(hr!==a&&W!==null&&Zt!==null)for(const c of Zt){var f=W.current.get(c);f!==void 0&&f.wv>a&&(t??(t=new Map)).set(c,f)}}Zt==null||Zt.clear()}return De=null,t}function fu(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}function du(e,t){Za(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|Fe:e.f&~Fe,e.f&Y&&(e.f|=et,Pr(e))}function wa(e,t=!1){if(!(!t&&e.f&st&&e.f&$e)){Ze(e,$e);for(var n=e.first;n!==null;)wa(n,t),n=n.next}}function xl(e,t){var n={f:0,v:e,reactions:null,equals:rl,rv:0,wv:0};return n}function H(e,t){const n=xl(e);return $l(n),n}function El(e,t=!1,n=!0){const r=xl(e);return t||(r.equals=bc),r}function Yr(e){K!==null&&(!lt||K.f&Xr)&&gl()&&K.f&(Y|ct|nn|Xr)&&(St===null||!St.has(e))&&Tc()}function $(e,t,n=!1){return Yr(e),Wt(e,t,n)}function Wt(e,t,n=!1){let r=n?xt(t):t;return hu(e,r,jr)}function hu(e,t,n=null){var r=e.equals(t)&&(e.f&Fe)===0,i=D==null?void 0:D.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=jt.ensure();(e.f&(Y|ke|et))===(Y|ke)&&Si(e),a.capture(e,t,r,!1,n),X!==null&&X.f&$e&&!(X.f&(st|Et))&&(Ge===null?bu([e]):Ge.push(e))}else Rt&&ml(e);return t}function Io(e){Wt(e,e.v+1)}function Ja(e){var t=Y|ke;return X!==null&&(X.f|=Xn),{ctx:Pe,deps:null,dv:null,edges:null,effects:null,equals:rl,f:t,fn:e,reactions:null,rv:0,v:Ae,wv:0,parent:X,ac:null}}const Po=Symbol("obsolete");function me(e){const t=Ja(e);return $l(t),t}function vu(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)Be(t[n])}}function Si(e){var t=X,n=e.parent;if(!Rt&&n!==null&&e.v!==Ae&&n.f&(Ie|Qe))return $c(),Pr(e),e.v;un(n);try{return vu(e),Ll(e)}finally{un(t)}}function dr(e){var t=e;if(to(t)){var n=he==null?void 0:he.records,r=n==null?void 0:n.get(t);r!==void 0&&ii(r.deps,r.dv)?(n.delete(t),Nl(t,r)):Si(t)}}function ri(e){var c;var t=ze,n=t.get(e);if(n!==void 0||Re!==null&&!(e.f&xe)&&(n=wu(e),n!==void 0))return n;var r=vr,i=he,a=D.get(e),l=a??e,s=a===void 0?(e.f&et)!==0:a.assigned,f=i.get_record(e);return s&&!eo((f??e).deps,l.wv)?n=l:f!==void 0&&ii(f.deps,f.dv)?n=f:a===void 0&&!s&&e.dv!==null&&ii(e.deps,e.dv)?n=e:(Si(e),n=((c=i.records)==null?void 0:c.get(e))??e),e.f&xe?t.set(e,n):Re!==null&&_u(e,n,r),n}function gu(e){var t;if(e.effects!==null)for(const n of e.effects)(n.teardown||n.f&pc)&&((t=n.teardown)==null||t.call(n),n.fn!==null&&(n.teardown=an),no(n),oo(n))}function Sl(e){if(e.effects!==null)for(const t of e.effects)t.teardown&&t.fn!==null&&gr(t)}function pu(e,t){if(t){const n=document.body;e.autofocus=!0,_i(()=>{document.activeElement===n&&e.focus()})}}let Lo=!1;function Cl(){Lo||(Lo=!0,hl(document,"reset",e=>{Promise.resolve().then(()=>{var t;if(!e.defaultPrevented)for(const n of e.target.elements)(t=n[lr])==null||t.call(n)})},{capture:!0}))}function Tl(e){var t=K,n=X;Tt(null),un(null);try{return e()}finally{Tt(t),un(n)}}function mu(e,t,n,r=n){e.addEventListener(t,()=>Tl(n));const i=e[lr];i?e[lr]=()=>{i(),r(!0)}:e[lr]=()=>r(!0),Cl()}let Rt=!1,Ci=0;function Oo(e,t=hr){Rt=e,Ci=t}let Al={v:void 0,wv:0,e:!1,assigned:!1},K=null,lt=!1;function Tt(e){K=e}let X=null;function un(e){X=e}let St=null;function $l(e){K!==null&&(K.f&Gn||K.f&Y)&&(St??(St=new Set)).add(e)}let ve=null,Ue=0,ln=null,Ge=null;function bu(e){Ge=e}let hr=1,wn=0,Tn=wn;function Mo(e){Tn=e}let Ct=0,Re=null,vr=0;function Za(){Ct!==0&&(Re==null||Re.clear(),vr++)}function yu(){Ct=0,Re=null}function wu(e){if(Re!==null){var t=Re.get(e);if(t&&t.entry.wv===t.wv)return t.entry}}function _u(e,t,n){Re!==null&&n===vr&&Re.set(e,{entry:t,wv:t.wv})}function Qa(e=!1){return e||Za(),++hr}function Rl(e){return D===null?(dr(e),e.wv):e.f&Y?ri(e).wv:(D.get(e)??e).wv}function ii(e,t){if(e!==null){Ct!==0&&D!==null&&(Ct+=t.length,Ct>1e5&&(Re??(Re=new Map)));for(var n=0;n<t.length;n++)if(Rl(e[n])!==t[n])return!1}return!0}function eo(e,t,n=null){if(e!==null)for(var r=0;r<e.length;r++){var i=e[r];if(!(i.f&Y)){if(Rl(i)>t)return!0;continue}var a=i;if(D===null?dr(i):a=ri(i),a.wv>t){var l=a===i?(i.f&et)!==0:!("dv"in a);if(l)return!0;if(n===null)n=new Set;else if(n.has(a))continue;if(eo(a.deps,t,n))return!0;n.add(a)}}return!1}function Il(e){return(e.f&(ct|nn))!==0&&(he==null?void 0:he.get_record(e))||e}function to(e){var t=e.f;if(!(t&(ke|Oe)))return!1;if(t&et){if(eo(e.deps,e.wv))return!0}else{if(t&ke)return!0;var n=Il(e),r=n.deps,i=n.dv;if(i===null)return!0;if(D===null){var a=Ct!==0,l=vr;if(a&&(Ct+=i.length,Ct>1e5&&(Re??(Re=new Map),!(t&xe)&&Re.get(e)===null)))return!1;for(var s=0,f=i.length;s<f;s++){var c=r[s];if(dr(c),c.wv!==i[s])return!0}a&&(t&(xe|Y))===Y&&l===vr&&(Re==null||Re.set(e,null))}else if(!ii(r,i))return!0}return t&xe&&Ze(e,$e),!1}function Pl(e,t,n){var r=e.reactions;if(r!==null&&!(St!==null&&St.has(e)))for(var i=0;i<r.length;i++){var a=r[i];if(a.f&Y){var l=a;if(n??(n=new Set),n.has(l))continue;n.add(l),Pl(l,t,n)}else if(t===a){var s=W;s.schedule(t,n===void 0?ke:Oe)}}}let Xt=null;function No({deps:e,dv:t}){return t===null||t.some((n,r)=>e[r].wv!==n)}function ku(e){return!(e&nn)&&(e&(ct|Ht))!==(ct|Ht)?!1:he!==null&&he===W}function Ll(e){var t=ve,n=Ue,r=ln,i=Ge,a=K,l=St,s=Pe,f=lt,c=Tn,d=e.f;ve=null,Ue=0,ln=null,Ge=null,K=d&(st|Et)?null:e,St=null,ti(e.ctx),lt=!1,Tn=++wn;var h=Xt;Xt=null;try{e.f|=Gn;var p=e.fn,m=p();if(e.f|=Ht,Do(e,d,m,!1),gl()&&Ge!==null&&!lt&&(ve!==null||Ue>0)&&!(e.f&(Y|Oe|ke)))for(var b=0;b<Ge.length;b++)Pl(Ge[b],e);if(a!==null&&a!==e){if(wn++,a.deps!==null)for(let T=0;T<n;T+=1)a.deps[T].rv=wn;if(t!==null)for(const T of t)T.rv=wn;Ge!==null&&(i===null?i=Ge:i.push(...Ge))}return m}catch(T){var k=T;try{k=tu(T)}finally{Do(e,d,k,k===T)}return k}finally{Xt==null||Xt.signal,e.f^=Gn,ve=t,Ue=n,ln=r,Ge=i,K=a,St=l,ti(s),lt=f,Tn=c,Xt=h}}function Do(e,t,n,r){var i=e.deps,a=Ue+(ve===null?0:ve.length),l=e.dv;if(!(e.f&Ie)){if(t&Y&&Rt){for(var s=0,f=0;f<a;f++){var c=f<Ue?i[f]:ve[f-Ue];s=Math.max(s,Hl(c))}Al={v:n,wv:s,e:r,assigned:(t&et)!==0};return}if(t&Y&&D===null&&on!==null&&on.next!==null&&Ml(e,t),ve===null&&D===null&&l!==null&&a===(i==null?void 0:i.length)&&e.edges===i&&!(t&(ct|nn))){for(var d=0;d<a;d++)l[d]=i[d].wv;l.length!==a&&(l.length=a),t&Y&&Ol(e,n,r);return}xu(e,t,a,n,r)}}function Ol(e,t,n){var r=e.f&~et;(n||r&Fe||!e.equals(t))&&(e.v=t,e.wv=Qa(!0),r=n?r|Fe:r&~Fe),e.f=r,Pr(e)}function xu(e,t,n,r,i){var U,le,J;var a=ku(t);if(D!==null&&t&Y){var l=D.get(e);l!==void 0&&l.wv!==e.wv&&(a=!0)}var s=e.deps,f=s;(ve!==null||Ue!==(s==null?void 0:s.length))&&(f=Ue===0?ve:s.slice(0,Ue).concat(ve??[]));for(var c=!a&&D===null&&e.dv!==null?e.dv:[],d=0;d<n;d++){var h=f[d];c[d]=Eu(h),D!==null&&t&Y&&(c[d]!==h.wv||(h.f&(Y|$e))===Y)&&(a=!0)}c.length!==n&&(c.length=n),!a&&D!==null&&t&Y&&Ml(e,t);var p=a||Dl(e),m=Ru()&&(e.f&xe)!==0,b=e.edges;if(a&&b!==null){if(ve!==null){e.edges=b=b.slice();for(h of ve)Wn.call(b,h)||(b.push(h),m&&(h.reactions??(h.reactions=[])).push(e))}}else if(!p&&b===s){if(b!==null)for(d=Ue;d<b.length;d++)ai(e,b[d]);if(m&&ve!==null)for(h of ve)(h.reactions??(h.reactions=[])).push(e);e.edges=f}else{var k=new Set(f);if(p)for(var T=on;T!==null;T=T.next)for(h of((le=(U=T.records)==null?void 0:U.get(e))==null?void 0:le.deps)??[])k.add(h);var O=p?Array.from(k):f;for(h of b??[])k.delete(h)||ai(e,h);if(m)for(h of k)(h.reactions??(h.reactions=[])).push(e);e.edges=O}if(a){var x=he;(x.records??(x.records=new Map)).set(e,t&Y?{deps:f,dv:c,v:r,e:i,wv:Su(e,x,r,i),ac:Xt}:{deps:f,dv:c,ac:Xt})}else e.deps=f,e.dv=c,t&Y&&(Ol(e,r,i),(J=he==null?void 0:he.records)==null||J.delete(e))}function Ml(e,t){var a;var n=e.dv;if(!(n===null||n.length===0||t&et))for(var r,i=on;i!==null;i=i.next)i!==he&&!((a=i.records)!=null&&a.has(e))&&(r??(r={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&Fe)!==0}),(i.records??(i.records=new Map)).set(e,r))}function Eu(e){if(D===null)return e.wv;if(e.f&Y){var t=ze,n=t.get(e);return n!==void 0?n.wv:(ln==null?void 0:ln.get(e))??-1}return(D.get(e)??e).wv}function Su(e,t,n,r){if(!r){var i=t.get_record(e);if(i!==void 0&&!i.e&&e.equals.call(i,n))return i.wv;if(!(e.f&Fe)&&e.equals(n))return e.wv}return Qa(!0)}function Nl(e,t){if(e.deps=t.deps,e.dv=e.f&Y?t.dv.slice():t.dv,e.f&Y){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|Fe:n.f&~Fe)&~et,Pr(n)}e.ac=t.ac??null,t.ac=null}function Dl(e){var n;for(var t=on;t!==null;t=t.next)if((n=t.records)!=null&&n.has(e))return!0;return!1}function Cu(e){var t=e.edges,n=e.deps;if(!(t===n||Dl(e))){for(var r of t)(n===null||!Wn.call(n,r))&&ai(e,r);e.edges=n}}function zl(e,t){var n=e.reactions??(e.reactions=[]);Wn.call(n,t)||n.push(t)}function ai(e,t){let n=t.reactions;if(n!==null){var r=lc.call(n,e);if(r!==-1){var i=n.length-1;i===0?n=t.reactions=null:(n[r]=n[i],n.pop())}}if(n===null&&t.f&Y&&(ve===null||!Wn.call(ve,t))){var a=t;a.f&xe&&(a.f^=xe,ze==null||ze.delete(a)),a.v!==Ae&&Pr(a),gu(a),no(a)}}function no(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)ai(e,t[n])}function gr(e){var t=e.f;if(!(t&Ie)){Ze(e,$e);var n=X;X=e;try{t&(ct|el)?Lu(e):oo(e),jl(e);var r=Ll(e);e.teardown=typeof r=="function"?r:null,e.wv=hr;var i}finally{X=n}}}async function Un(){await Promise.resolve(),ee()}function o(e){var t=e.f,n=(t&Y)!==0,r=!1,i=null;if(K!==null&&!lt){var a=X!==null&&(X.f&Ie)!==0;if(!a&&(St===null||!St.has(e))){r=n&&(e.f&xe)===0&&(K.f&xe)!==0;var l=K.deps;if(K.f&Gn)e.rv<wn&&(e.rv=wn,ve===null&&l!==null&&l[Ue]===e?Ue++:ve===null?ve=[e]:ve.push(e));else{i=K;var s=K.edges;(s===null||!Wn.call(s,e))&&(K.edges=s===null?[e]:[...s,e]),zl(e,K)}}}if(Rt){var f=Fl(e);if(f!==void 0){if(f.e)throw f.v;return f.v}}var c;if(n){var d=e,h=(d.f&Ht)===0;if(r&&(d.f|=xe),!(t&xe)&&!h&&Ct===0){Ct=1;try{D===null?dr(d):c=ri(d)}finally{yu()}}else D===null?dr(d):c=ri(d);if(c!==void 0&&!(d.f&xe)&&K!==null&&!lt&&K.f&Gn){var p=(ln??(ln=new Map)).get(d);ln.set(d,p===void 0||p===c.wv?c.wv:-1)}r&&!h&&(Sl(d),Ul(d))}else D!==null&&(c=D.get(e));if(i!==null&&Tu(i,e,c===void 0?e.wv:c.wv),c!==void 0&&c!==e){if(c.e)throw c.v;return c.v}if(e.f&Fe)throw e.v;return e.v}function Tu(e,t,n){var r=Il(e),i=r.deps;r.dv!==null&&(i===null||!Wn.call(i,t))&&(r.deps=i===null?[t]:[...i,t],r.dv.push(n))}function Ul(e){if(e.f|=xe,e.edges!==null)for(const t of e.edges)zl(t,e),t.f&Y&&!(t.f&xe)&&(Sl(t),Ul(t))}function Fl(e){var t=e.wv>Ci||q==null?void 0:q.reverted_values.get(e);if(!(e.f&Y))return t;var n=e,r=(q??ni()).derived_cache,i=r.get(n);if(i!==void 0)return i;var a=t??(D==null?void 0:D.get(n)),l=a===void 0?(n.f&et)!==0:a.assigned,s=a===void 0&&!l?n.dv:null,f=n.deps??[],c=l||s!==null,d=(s==null?void 0:s.length)??f.length;a??(a={v:n.v,wv:n.wv,e:(n.f&Fe)!==0,assigned:(n.f&et)!==0});for(var h=0;c&&h<d;h++){var p=Hl(f[h]);c=s===null?p<=a.wv:p===s[h]}return c?i=a:(Si(n),i=Al,a.wv<i.wv&&!a.e&&!i.e&&n.equals.call(a,i.v)&&(i.wv=a.wv)),r.set(n,i),i}function Hl(e){return(Fl(e)??(D==null?void 0:D.get(e))??e).wv}function Lr(e){var t=lt;try{return lt=!0,e()}finally{lt=t}}function Au(e){X===null&&(K===null&&kc(),_c()),Rt&&wc()}function $u(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}function It(e,t){var n=X;n!==null&&n.f&Qe&&(e|=Qe);var r={ctx:Pe,deps:null,dv:null,edges:null,nodes:null,f:e|ke|xe,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:mt},i=r;if(e&Rn)cr!==null?cr.push(r):jt.ensure().schedule(r,ke);else if(t!==null){try{gr(r)}catch(l){throw Be(r),l}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&Xn)&&(i=i.first,e&ct&&e&sn&&i!==null&&(i.f|=sn))}if(i!==null&&(i.parent=n,n!==null&&$u(i,n),K!==null&&K.f&Y&&!(e&Et))){var a=K;(a.effects??(a.effects=[])).push(i)}return r}function Ru(){return K!==null&&!lt}function ro(e){const t=It(Ua,null);return Ze(t,$e),t.teardown=e,t}function Le(e){Au();var t=X.f,n=!K&&(t&st)!==0&&Pe!==null&&!Pe.i;if(n){var r=Pe;(r.e??(r.e=[])).push(e)}else return Vl(e)}function Vl(e){return It(Rn|gc,e)}function Iu(e){jt.ensure();const t=It(Et|Xn,e);return()=>{Be(t)}}function Pu(e){jt.ensure();const t=It(Et|Xn,e);return(n={})=>new Promise(r=>{n.outro?oi(t,()=>{Be(t),r(void 0)}):(Be(t),r(void 0))})}function io(e){return It(Rn,e)}function ao(e,t=0){return It(Ua|t,e)}function be(e,t=[],n=[],r=[]){pl(r,t,n,i=>{It(Ua,()=>{e(...i.map(o))})})}function Or(e,t=0){var n=It(ct|t,e);return n}function Bl(e,t=0){var n=It(el|t,e);return n}function An(e){return It(st|Xn,e)}function jl(e){var t=e.teardown;if(t!==null){const n=Rt,r=Ci,i=q,a=K;Oo(!0),Tt(null);try{t.call(null)}catch(l){Ei(l,e.parent)}finally{Oo(n,r),da(i),Tt(a)}}}function oo(e,t=!1){var n=e.first;for(e.first=e.last=null;n!==null;){var r=n.next;n.f&Et?n.parent=null:Be(n,t),n=r}}function Lu(e){for(var t=e.first;t!==null;){var n=t.next;t.f&st||Be(t),t=n}}function Be(e,t=!0){var n=!1;try{(t||e.f&vc)&&e.nodes!==null&&e.nodes.end!==null&&(Kl(e.nodes.start,e.nodes.end),n=!0),e.f|=ur,oo(e,t&&!n),no(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(const a of r)a.stop();jl(e)}finally{}e.f^=ur,e.f|=Ie;var i=e.parent;i!==null&&i.first!==null&&Yl(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function Kl(e,t){for(;e!==null;){var n=e===t?null:At(e);Wa(e),e=n}}function Yl(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function oi(e,t,n=!0){var r=[];e.f|=Fa,ql(e,r,!0);var i=()=>{n&&Be(e),t&&t()},a=r.length;if(a>0){var l=q,s=()=>{if(!--a){var c=q;try{l&&(l.derived_cache.clear(),da(l)),i()}finally{l&&da(c)}}};for(var f of r)f.out(s)}else i()}function ql(e,t,n){if(!(e.f&Qe)){e.f^=Qe;var r=e.nodes&&e.nodes.t;if(r!==null)for(const s of r)(s.is_global||n)&&t.push(s);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&Et)){var l=(i.f&sn)!==0||(i.f&st)!==0&&(e.f&ct)!==0;ql(i,t,l?n:!1)}i=a}}}function zo(e){e.f&=~Fa,Gl(e,!0)}function Gl(e,t){if(!(e.f&Fa)&&e.f&Qe){e.f^=Qe;var n=Ha;(!(e.f&$e)||n)&&jt.ensure().schedule(e,Oe);for(var r=e.first;r!==null;){var i=r.next,a=(r.f&sn)!==0||(r.f&st)!==0;Gl(r,a?t:!1),r=i}var l=e.nodes&&e.nodes.t;if(l!==null)for(const s of l)(s.is_global||t)&&s.in()}}function Ou(e,t){if(e.nodes)try{for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:At(n);Pn(t,n),n=i}}finally{}}function Wl(e,t,n){if(e==null)return t(void 0),an;const r=Lr(()=>e.subscribe(t,n));return r.unsubscribe?()=>r.unsubscribe():r}const Dn=[];function Mu(e,t=an){let n=null;const r=new Set;function i(s){if(il(e,s)&&(e=s,n)){const f=!Dn.length;for(const c of r)c[1](),Dn.push(c,e);if(f){for(let c=0;c<Dn.length;c+=2)Dn[c][0](Dn[c+1]);Dn.length=0}}}function a(s){i(s(e))}function l(s,f=an){const c=[s,f];return r.add(c),r.size===1&&(n=t(i,a)||an),s(e),()=>{r.delete(c),r.size===0&&n&&(n(),n=null)}}return{set:i,update:a,subscribe:l}}function or(e){let t;return Wl(e,n=>t=n)(),t}function Uo(e){const t={get:n=>or(t.store)[n],set:(n,r)=>{typeof n=="string"?Object.assign(or(t.store),{[n]:r}):Object.assign(or(t.store),n),t.store.set(or(t.store))},store:Mu(e)};return t}globalThis.$altcha=globalThis.$altcha||{algorithms:new Map,defaults:Uo({}),i18n:Uo({}),instances:new Set,plugins:new Set};const Nu={ariaLinkLabel:"Altcha (official website, opens in new tab)",audioError:"The audio could not be played. Get a new code to try again.",cancel:"Cancel",close:"Close verification window",codeImageAlt:"CAPTCHA image of the code to enter",enterCode:"Enter code",enterCodeAria:"Enter the code from the image. Press Space to hear the code.",enterCodeFromImage:"To confirm you’re not a robot, enter the code from the image below.",error:"Verification failed. Try again later.",expired:"Verification expired. Try again.",footer:'Protected by <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (official website, opens in new tab)">ALTCHA</a>',getAudioChallenge:"Play the code audio",label:"I’m not a robot",loading:"Loading...",reload:"Get a new code",verify:"Verify",verificationRequired:"Verification required!",verified:"Verified",verifying:"Verifying...",waitAlert:"Verifying... please wait."};globalThis.$altcha.i18n.set("en",Nu);typeof window<"u"&&zc();const Du="5";var Jo;typeof window<"u"&&((Jo=globalThis.__svelte??(globalThis.__svelte={})).v??(Jo.v=new Set)).add(Du);function zu(e){return e.endsWith("capture")&&e!=="gotpointercapture"&&e!=="lostpointercapture"}const Uu=["beforeinput","click","change","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"];function Fu(e){return Uu.includes(e)}const Hu={formnovalidate:"formNoValidate",ismap:"isMap",nomodule:"noModule",playsinline:"playsInline",readonly:"readOnly",defaultvalue:"defaultValue",defaultchecked:"defaultChecked",srcobject:"srcObject",novalidate:"noValidate",allowfullscreen:"allowFullscreen",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback"};function Vu(e){return e=e.toLowerCase(),Hu[e]??e}const Bu=["touchstart","touchmove"];function ju(e){return Bu.includes(e)}const _n=Symbol("events"),qr=Symbol("propagation stopped at"),Xl=new Set,_a=new Set;function Jl(e,t,n,r={}){function i(...a){var l=a[0];if(r.capture||ka.call(t,l),r.capture||l[qr]!==t)return Tl(()=>n==null?void 0:n.call(this,l))}return hl(t,e,i,r),i}function ge(e,t,n,r,i){var a={capture:r,passive:i},l=Jl(e,t,n,a);(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&ro(()=>{vl(t,e,l,a)})}function Ti(e,t,n){(t[_n]??(t[_n]={}))[e]=n}function Ai(e){for(var t=0;t<e.length;t++)Xl.add(e[t]);for(var n of _a)n(e)}const Hr=new Map;function Ku(e){var t=new Set,n=r=>{for(var i=0;i<r.length;i++){var a=r[i];if(!t.has(a)){t.add(a);var l=ju(a);for(const c of[e,document]){var s=Hr.get(c);s===void 0&&(s=new Map,Hr.set(c,s));var f=s.get(a);f===void 0?(c.addEventListener(a,ka,{passive:l}),s.set(a,1)):s.set(a,f+1)}}}};return n(sc(Xl)),_a.add(n),()=>{for(var r of t)for(const l of[e,document]){var i=Hr.get(l),a=i.get(r);--a==0?(l.removeEventListener(r,ka),i.delete(r),i.size===0&&Hr.delete(l)):i.set(r,a)}_a.delete(n)}}let Ji=null,Zi=!1;function ka(e){var T,O;var t=this,n=e.cancelBubble;if(!(n&&e[qr]===t)){n||delete e[qr];var r=t.ownerDocument,i=e.type,a=((T=e.composedPath)==null?void 0:T.call(e))||[],l=a[0]||e.target;Ji=e,Zi||(Zi=!0,setTimeout(()=>{Zi=!1,Ji=null}));var s=0,f=Ji===e&&e[_n];if(f){var c=a.indexOf(f);if(c!==-1&&(t===document||t===window)){e[_n]=t;return}var d=a.indexOf(t);if(d===-1)return;c<=d&&(s=c)}if(l=a[s]||e.target,l!==t){qn(e,"currentTarget",{configurable:!0,get(){return l||r}});var h=K,p=X;Tt(null),un(null);try{for(var m,b=[];l!==null&&l!==t;){try{var k=(O=l[_n])==null?void 0:O[i];k!=null&&(!l.disabled||e.target===l)&&k.call(l,e)}catch(x){m?b.push(x):m=x}if(e.cancelBubble){n||(e[qr]=t);break}s++,l=s<a.length?a[s]:null}if(m){for(let x of b)queueMicrotask(()=>{throw x});throw m}}finally{l=null,e[_n]=t,delete e.currentTarget,Tt(h),un(p)}}}}var Zo;const Qi=((Zo=globalThis==null?void 0:globalThis.window)==null?void 0:Zo.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:e=>e});function Yu(e){return(Qi==null?void 0:Qi.createHTML(e))??e}function Zl(e){var t=qa("template");return fa(t,Yu(e.replaceAll("<!>","<!---->"))),t.content}function He(e,t){var n=X;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function oe(e,t){var n=(t&Pc)!==0,r,i=!e.startsWith("<!>");return()=>{if(M)return He(j,null),j;r===void 0&&(r=Zl(i?e:"<!>"+e),n||(r=Me(r)));var a=dl(r,!0);if(n){var l=Me(a),s=Qr(a);He(l,s)}else He(a,a);return a}}function qu(e,t,n="svg"){var r=!e.startsWith("<!>"),i=`<${n}>${r?e:"<!>"+e}</${n}>`,a;return()=>{if(M)return He(j,null),j;if(!a){var l=Zl(i),s=Me(l);a=Me(s)}var f=dl(a,!0);return He(f,f),f}}function $i(e,t){return qu(e,t,"svg")}function Vr(e=""){if(!M){var t=Uc(e+"");return He(t,t),t}var n=j;return $t(n)!==$r?(Bt(n,n=fr()),Ve(n)):ki(n),He(n,n),n}function Fo(){if(M)return He(j,null),j;var e=ca(),t=Vc(""),n=Zr();return Pn(e,t),Pn(e,n),He(t,n),e}function z(e,t){if(M){var n=X;(!(n.f&Ht)||n.nodes.end===null)&&(n.nodes.end=j),In();return}e!==null&&Bt(e,t)}var Gu=sn|Xn,Ut,vi,tn,Vn,yt,Bn,jn,En,Kn,Ma,Yn,gi,Ql,pi,es,mi,ts,Er,xa,Na,Xu,Sr,Ea,bi,ns,Da,Ju;class Wu{constructor(t,n,r,i){C(this,gi);C(this,pi);C(this,mi);C(this,Er);C(this,Na);C(this,Sr);C(this,bi);C(this,Da);S(this,"parent");S(this,"is_pending",!1);S(this,"transform_error");C(this,Ut,void 0);C(this,vi,M?j:null);C(this,tn,void 0);C(this,Vn,void 0);C(this,yt,void 0);C(this,Bn,null);C(this,jn,null);C(this,En,null);C(this,Kn,null);S(this,"local_pending_count",0);C(this,Ma,!1);C(this,Yn,[]);S(this,"effect_pending",null);S(this,"effect_pending_subscriber",null);var a;ye(this,Ut,t),ye(this,tn,n),ye(this,Vn,l=>{var s=X;s.b=this,s.f|=tl,r(l)}),this.parent=X.b,this.transform_error=i??((a=this.parent)==null?void 0:a.transform_error)??(l=>l),ye(this,yt,Or(()=>{if(M){const l=Ya(g(this,vi));if(In(),l.startsWith(la)){const f=JSON.parse(l.slice(la.length));I(this,pi,es).call(this,f)}else I(this,gi,Ql).call(this)}else I(this,Sr,Ea).call(this)},Gu)),M&&ye(this,Ut,j)}defer_effect(t){g(this,Yn).push(t)}is_ready(t){return t.is_boundary_ready(g(this,Bn))}reveal(){if(this.is_pending=!1,g(this,jn)&&oi(g(this,jn),()=>{ye(this,jn,null)}),g(this,Kn))try{Bt(g(this,Ut),g(this,Kn)),ye(this,Kn,null)}finally{}}queue_effects(t){for(const n of g(this,Yn))Ze(n,ke),t.push(n);g(this,Yn).length=0}update_effect_pending(t){}error(t){throw t}}Ut=new WeakMap,vi=new WeakMap,tn=new WeakMap,Vn=new WeakMap,yt=new WeakMap,Bn=new WeakMap,jn=new WeakMap,En=new WeakMap,Kn=new WeakMap,Ma=new WeakMap,Yn=new WeakMap,gi=new WeakSet,Ql=function(){var t=M;try{ye(this,Bn,An(()=>g(this,Vn).call(this,g(this,Ut))))}catch(n){t&&ot(!0),this.error(n)}},pi=new WeakSet,es=function(t){const n=g(this,tn).failed,{reset:r,invoke_onerror:i}=I(this,mi,ts).call(this,t);_i(i),n&&ye(this,En,An(()=>{n(g(this,Ut),()=>t,()=>r)}))},mi=new WeakSet,ts=function(t){var n=!1,r=!1;const i=()=>{if(!I(this,Er,xa).call(this)){if(n){Ic();return}n=!0,r&&Ac(),g(this,En)!==null&&oi(g(this,En),()=>{ye(this,En,null)}),I(this,bi,ns).call(this,()=>{I(this,Sr,Ea).call(this)})}};return{reset:i,invoke_onerror:()=>{var l,s;if(!I(this,Er,xa).call(this))try{r=!0,(s=(l=g(this,tn)).onerror)==null||s.call(l,t,i),r=!1}catch(f){Ei(f,g(this,yt)&&g(this,yt).parent)}}}},Er=new WeakSet,xa=function(){return(g(this,yt).f&(Ie|ur))!==0},Na=new WeakSet,Xu=function(){g(this,tn).pending},Sr=new WeakSet,Ea=function(){try{this.local_pending_count=0,ye(this,Bn,An(()=>{g(this,Vn).call(this,g(this,Ut))}));const r=Ha?g(this,tn).pending:void 0;var t=jt.ensure(),n;r&&this.is_ready(t)}catch(r){this.error(r)}},bi=new WeakSet,ns=function(t){var n=X,r=K,i=Pe;un(g(this,yt)),Tt(g(this,yt)),ti(g(this,yt).ctx);try{return jt.ensure(),t()}finally{un(n),Tt(r),ti(i)}},Da=new WeakSet,Ju=function(t){};function at(e,t){var n=t==null?"":typeof t=="object"?`${t}`:t;n!==(e[rr]??(e[rr]=cn(e)))&&(e[rr]=n,qc(e,`${n}`))}function rs(e,t){return is(e,t)}function Zu(e,t){t.intro=t.intro??!1;const n=t.target,r=M,i=j;try{for(var a=Me(n);a&&($t(a)!==Rr||cn(a)!==Ba);)a=At(a);if(!a)throw Vt;ot(!0),Ve(a);const l=is(e,{...t,anchor:a});return ot(!1),l}catch(l){if(l instanceof Error&&l.message.split(`
`).some(s=>s.startsWith("https://svelte.dev/e/")))throw l;return l!==Vt&&console.warn("Failed to hydrate: ",l),t.recover===!1&&Ec(),Fc(n),ot(!1),rs(e,t)}finally{ot(r),Ve(i)}}function is(e,t){return Qu(e,t)}function Qu(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:l=!0,transformError:s,renderer:f}){var c=void 0,d=Pu(()=>{var h=n??Pn(t,Zr());new Wu(h,{pending:()=>{}},m=>{Kt({});var b=Pe;if(a&&(b.c=a),i&&(r.$$events=i),M&&He(m,null),c=e(m,r)||Xa(),M&&(X.nodes.end=j,j===null||$t(j)!==Rr||cn(j)!==ol))throw Ir(),Vt;Yt()},s);var p=f?null:Ku(t);return()=>{if(p==null||p(),h!==n){var m=jc(h);m&&Yc(m,h)}}});return Sa.set(c,d),c}let Sa=new WeakMap;function ef(e,t){const n=Sa.get(e);return n?(Sa.delete(e),n(t)):Promise.resolve()}var wt,_t,it,Sn,Cr,yi,Tr,Ar;class Ri{constructor(t,n=!0){S(this,"anchor");C(this,wt,new Map);C(this,_t,new Map);C(this,it,new Map);C(this,Sn,new Set);C(this,Cr,!0);C(this,yi,null);C(this,Tr,t=>{if(g(this,wt).has(t))try{var n=g(this,wt).get(t),r=g(this,_t).get(n);if(r)zo(r),g(this,Sn).delete(n);else{var i=g(this,it).get(n);i&&(zo(i.effect),g(this,_t).set(n,i.effect),g(this,it).delete(n),Wa(Qr(i.fragment)),Bt(this.anchor,i.fragment),r=i.effect,r.f&=~Jr)}g(this,Ar).call(this,t);for(const[a,l]of g(this,_t)){if(a===n||g(this,Sn).has(a))continue;const s=()=>{if(Array.from(g(this,wt).values()).includes(a)){var c=ca();Ou(l,c),Pn(c,Zr()),g(this,it).set(a,{effect:l,fragment:c})}else Be(l);g(this,Sn).delete(a),g(this,_t).delete(a)};g(this,Cr)||!r?(g(this,Sn).add(a),oi(l,s,!1)):s()}}finally{}});C(this,Ar,t=>{for(const r of g(this,wt).keys())(r===t||!r.linked)&&g(this,wt).delete(r);const n=Array.from(g(this,wt).values());for(const[r,i]of g(this,it))n.includes(r)||(Be(i.effect),g(this,it).delete(r))});this.anchor=t,ye(this,Cr,n),ye(this,yi,mt)}ensure(t,n){var r=W,i=Hc();if(n&&!g(this,_t).has(t)&&!g(this,it).has(t))if(i){var a=ca(),l=Zr();Pn(a,l);var s=An(()=>n(l));s.f|=Jr,r.unskip_new_effect(s),g(this,it).set(t,{effect:s,fragment:a})}else g(this,_t).set(t,An(()=>n(this.anchor)));if(g(this,wt).set(r,t),i){for(const[f,c]of g(this,_t))f===t?r.unskip_effect(c):r.skip_effect(c);for(const[f,c]of g(this,it))f===t?r.unskip_effect(c.effect):r.skip_effect(c.effect);r.oncommit(g(this,Tr)),r.ondiscard(g(this,Ar))}else M&&(this.anchor=j),g(this,Tr).call(this,r)}}wt=new WeakMap,_t=new WeakMap,it=new WeakMap,Sn=new WeakMap,Cr=new WeakMap,yi=new WeakMap,Tr=new WeakMap,Ar=new WeakMap;function tf(e,t,...n){var r=new Ri(e);Or(()=>{const i=t()??null;r.ensure(i,i&&(a=>i(a,...n)))},sn)}function lo(e){Pe===null&&yc(),Le(()=>{const t=Lr(e);if(typeof t=="function")return t})}function fe(e,t,n=!1){var r;M&&(r=j,In());var i=new Ri(e),a=n?sn:0;function l(s,f){if(M){var c=Ya(r);if(s!==parseInt(c.substring(1))){var d=sl();Ve(d),i.anchor=d,ot(!1),i.ensure(s,f),ot(!0);return}}i.ensure(s,f)}Or(()=>{var s=!1;t((f,c=0)=>{s=!0,l(c,f)}),s||l(-1,null)},a)}const nf=Symbol("NaN");function rf(e,t,n){M&&In();var r=new Ri(e);Or(()=>{var i=t();i!==i&&(i=nf),r.ensure(i,n)})}function as(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=as(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function af(){for(var e,t,n=0,r="",i=arguments.length;n<i;n++)(e=arguments[n])&&(t=as(e))&&(r&&(r+=" "),r+=t);return r}function of(e){return typeof e=="object"?af(e):e??""}const Ho=[...` 	
\r\f \v\uFEFF`];function lf(e,t,n){var r=e==null?"":""+e;if(n){for(var i of Object.keys(n))if(n[i])r=r?r+" "+i:i;else if(r.length)for(var a=i.length,l=0;(l=r.indexOf(i,l))>=0;){var s=l+a;(l===0||Ho.includes(r[l-1]))&&(s===r.length||Ho.includes(r[s]))?r=(l===0?"":r.substring(0,l))+r.substring(s+1):l=s}}return r===""?null:r}function Vo(e,t=!1){var n=t?" !important;":";",r="";for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==""&&(r+=" "+i+": "+a+n)}return r}function ea(e){return e[0]!=="-"||e[1]!=="-"?e.toLowerCase():e}function sf(e,t){if(t){var n="",r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,"").trim();var a=!1,l=0,s=!1,f=[];r&&f.push(...Object.keys(r).map(ea)),i&&f.push(...Object.keys(i).map(ea));var c=0,d=-1;const k=e.length;for(var h=0;h<k;h++){var p=e[h];if(s?p==="/"&&e[h-1]==="*"&&(s=!1):a?a===p&&(a=!1):p==="/"&&e[h+1]==="*"?s=!0:p==='"'||p==="'"?a=p:p==="("?l++:p===")"&&l--,!s&&a===!1&&l===0){if(p===":"&&d===-1)d=h;else if(p===";"||h===k-1){if(d!==-1){var m=ea(e.substring(c,d).trim());if(!f.includes(m)){p!==";"&&h++;var b=e.substring(c,h).trim();n+=" "+b+";"}}c=h+1,d=-1}}}}return r&&(n+=Vo(r)),i&&(n+=Vo(i,!0)),n=n.trim(),n===""?null:n}return e==null?null:String(e)}function os(e,t,n=!1,r=!1,i=!1,a=!1,l){var s=e,f="";if(n){var c=e;M&&(s=Ve(Me(c)))}be(()=>{var d=X;if(f===(f=t()??"")){M&&In();return}if(n&&!M){d.nodes=null,fa(c,f),f!==""&&He(Me(c),Qr(c));return}if(d.nodes!==null&&(Kl(d.nodes.start,d.nodes.end),d.nodes=null),f!==""){if(M){cn(j);for(var h=In(),p=h;h!==null&&($t(h)!==Rr||cn(h)!=="");)p=h,h=At(h);if(h===null)throw Ir(),Vt;He(j,p),s=Ve(h);return}var m=r?Oc:i?Mc:void 0,b=qa(r?"svg":i?"math":"template",m);fa(b,f);var k=r||i?b:b.content;if(He(Me(k),Qr(k)),r||i)for(;Me(k);)Bt(s,Me(k));else Bt(s,k)}})}function cf(e,t,n){var r;M&&(r=j,In());var i=new Ri(e);Or(()=>{var a=t()??null;if(M){var l=Ya(r),s=l===Ba,f=a!==null;if(s!==f){var c=sl();Ve(c),i.anchor=c,ot(!1),i.ensure(a,a&&(d=>n(d,a))),ot(!0);return}}i.ensure(a,a&&(d=>n(d,a)))},sn)}function uf(e,t){var n=void 0,r;Bl(()=>{n!==(n=t())&&(r&&(Be(r),r=null),n&&(r=An(()=>{io(()=>n(e))})))})}function ff(e,t,n,r,i,a){var l=e[aa];if(M||l!==n||l===void 0||Va){var s=lf(n,r,a);(!M||s!==xi(e,"class"))&&(s==null?Cn(e,"class"):t?e.className=s:Ga(e,"class",s)),e[aa]=n}else if(a&&i!==a)for(var f in a){var c=!!a[f];(i==null||c!==!!i[f])&&eu(e,f,c)}return a}function ta(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?Zc(e,i):Jc(e,i,a,r))}}function df(e,t,n,r){var i=e[oa];if(M||i!==t||Va){var a=sf(t,r);(!M||a!==xi(e,"style"))&&(a==null?Cn(e,"style"):Qc(e,a)),e[oa]=t}else r&&(Array.isArray(r)?(ta(e,n==null?void 0:n[0],r[0]),ta(e,n==null?void 0:n[1],r[1],"important")):ta(e,n,r));return r}function ls(e,t){t?ei(e,"selected")||Ga(e,"selected",""):Cn(e,"selected")}function Bo(e,t){var n=!("__defaultValue"in e);!n&&e.__defaultValue===t||(e.__defaultValue=t,ss(e,!n||"__value"in e))}function ss(e,t){var n=e.__defaultValue,r=e.multiple,i=r?n??[]:null;if(!(r&&!za(i))){var a=e.selectedIndex,l=t&&r?new Set(e.selectedOptions):null;for(var s of e.options){var f=Ta(s);ls(s,r?i.includes(f):cl(f,n))}if(t)if(l!==null)for(s of e.options){var c=l.has(s);s.selected!==c&&(s.selected=c)}else e.selectedIndex!==a&&(e.selectedIndex=a)}}function Ca(e,t,n=!1){if(e.multiple){if(t==null)return;if(!za(t))return Rc();for(var r of e.options)r.selected=t.includes(Ta(r));return}for(r of e.options){var i=Ta(r);if(cl(i,t)){r.selected=!0;return}}(!n||t!==void 0)&&(e.selectedIndex=-1)}function hf(e){var t=new MutationObserver(n=>{n.every(vf)||("__defaultValue"in e&&ss(e,!1),"__value"in e&&Ca(e,e.__value))});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),ro(()=>{t.disconnect()})}function Ta(e){return"__value"in e?e.__value:e.value}function vf(e){if(e.target.closest("selectedcontent")!==null)return!0;if(e.type==="childList"){var t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(n=>n.nodeName==="SELECTEDCONTENT")}return!1}const tr=Symbol("class"),nr=Symbol("style"),cs=Symbol("is custom element"),us=Symbol("is html"),gf=wi?"link":"LINK",jo=wi?"input":"INPUT",pf=wi?"option":"OPTION",fs=wi?"select":"SELECT";function so(e){if(M){var t=!1,n=()=>{if(!t){if(t=!0,ei(e,"value")){var r=e.value;B(e,"value",null),e.value=r}if(ei(e,"checked")){var i=e.checked;B(e,"checked",null),e.checked=i}}};e[lr]=n,_i(n),Cl()}}function mf(e,t){var n=co(e);n.value===(n.value=t??void 0)||typeof t=="string"&&e.value===t||ua(e,t)}function B(e,t,n,r){var i=co(e);if(!(M&&(i[t]=xi(e,t),t==="src"||t==="srcset"||t==="href"&&rn(e)===gf))){var a=i[t];a!==(i[t]=n)&&(n==null?Cn(e,t):typeof n!="string"&&ds(e).has(t)?e[t]=n:M&&(typeof n=="number"||typeof n=="boolean")&&a===String(n)||Ga(e,t,n))}}function bf(e,t,n,r,i=!1,a=!1){M&&i&&rn(e)===jo&&("defaultValue"in n||"defaultChecked"in n||so(e));var l=co(e),s=l[cs],f=!l[us];let c=M&&s;c&&ot(!1);var d=t||{},h=rn(e)===pf,p=rn(e)===fs;try{for(var m in t)!(m in n)&&m[0]+m[1]!=="$$"&&(n[m]=null);n.class?n.class=of(n.class):(r||n[tr])&&(n.class=null),n[nr]&&(n.style??(n.style=null));var b=ds(e);if(mt==null&&rn(e)===jo&&"type"in n&&("value"in n||"__value"in n)){var k=n.type;(k!==d.type||k===void 0&&e.hasAttribute("type"))&&(d.type=k,B(e,"type",k,a))}for(const A in n){let V=n[A];if(h&&A==="value"&&V==null){e.value=e.__value="",d[A]=V;continue}if(A==="class"){var T=mt==null&&e.namespaceURI===ja;ff(e,T,V,r,t==null?void 0:t[tr],n[tr]),d[A]=V,d[tr]=n[tr];continue}if(A==="style"){df(e,V,t==null?void 0:t[nr],n[nr]),d[A]=V,d[nr]=n[nr];continue}var O=d[A];if(!(V===O&&!(V===void 0&&ei(e,A)))){d[A]=V;var x=A[0]+A[1];if(x!=="$$"&&!(x!=="on"&&A.length>2&&x.toLowerCase()==="on"))if(x==="on"){const ue={},te="$$"+A;let Z=A.slice(2);var U=mt==null&&Fu(Z);if(zu(Z)&&(Z=Z.slice(0,-7),ue.capture=!0),!U&&O){if(V!=null)continue;vl(e,Z,d[te],ue),d[te]=null}if(U)Ti(Z,e,V),Ai([Z]);else if(V!=null){let je=function(...Ke){d[A].apply(this,Ke)};var le=je;d[te]=Jl(Z,e,je,ue)}}else if(A==="style")B(e,A,V);else if(A==="autofocus")mt==null&&pu(e,!!V);else if(!s&&(A==="__value"||A==="value"&&V!=null))e.__value=V,(O==null||mt!=null||typeof V!="string"||e.value!==V)&&ua(e,V);else if(A==="selected"&&h)ls(e,V);else{var J=A;f||(J=Vu(J));var tt=J==="defaultValue"||J==="defaultChecked";if(p&&J==="defaultValue")continue;if(V==null&&!s&&!tt)if(l[A]=null,(J==="value"||J==="checked")&&mt==null){let ue=e;const te=t===void 0;if(J==="value"){let Z=ue.defaultValue;Cn(ue,J),Wc(ue,Z),ua(ue,ue.__value=te?Z:null)}else{let Z=ue.defaultChecked;Cn(ue,J),Xc(ue,Z),Gc(ue,te?Z:!1)}}else Cn(e,A),J==="value"&&(e.__value=null);else tt&&mt!=null||(tt||(s||typeof V!="string")&&b.has(J)?(e[J]=V,J in l&&(l[J]=Ae)):(mt!=null||typeof V!="function")&&B(e,J,V,a))}}}}finally{c&&ot(!0)}return d}function Ii(e,t,n=[],r=[],i=[],a,l=!1,s=!1){pl(i,n,r,f=>{var c=void 0,d={},h=rn(e)===fs,p=!1;if(Bl(()=>{var b=t(...f.map(o)),k=bf(e,c,b,a,l,s);if(p&&h){var T=e;"defaultValue"in b&&Bo(T,b.defaultValue),"value"in b&&Ca(T,b.value)}for(let x of Object.getOwnPropertySymbols(d))b[x]||Be(d[x]);for(let x of Object.getOwnPropertySymbols(b)){var O=b[x];x.description===Nc&&(!c||O!==c[x])&&(d[x]&&Be(d[x]),d[x]=An(()=>uf(e,()=>O))),k[x]=O}c=k}),h){var m=e;io(()=>{var b=c;"defaultValue"in b&&Bo(m,b.defaultValue),Ca(m,b.value,!0),hf(m)})}p=!0})}function co(e){return e[Br]??(e[Br]={[cs]:rn(e).includes("-"),[us]:e.namespaceURI===ja})}var Ko=new Map;function ds(e){var t=xi(e,"is"),n=t||rn(e),r=Ko.get(n);if(r)return r;r=new Set,(!customElements||!(t||n.includes("-"))||customElements.get(t||n.toLowerCase()))&&Ko.set(n,r);for(var i,a=e,l=Element.prototype;l!==a;){i=cc(a);for(var s in i)i[s].set&&s!=="innerHTML"&&s!=="textContent"&&s!=="innerText"&&r.add(s);a=Qo(a)}return r}function yf(e,t,n=t){var r=new WeakSet;mu(e,"input",async i=>{var a=i?e.defaultValue:e.value;if(a=na(e)?ra(a):a,n(a),W!==null&&r.add(W),await Un(),a!==(a=t())){var l=e.selectionStart,s=e.selectionEnd,f=e.value.length;if(e.value=a??"",s!==null){var c=e.value.length;l===s&&s===f&&c>f?(e.selectionStart=c,e.selectionEnd=c):(e.selectionStart=l,e.selectionEnd=Math.min(s,c))}}}),(M&&e.defaultValue!==e.value||Lr(t)==null&&e.value)&&(n(na(e)?ra(e.value):e.value),W!==null&&r.add(W)),ao(()=>{var i=t();e===document.activeElement&&r.has(he)||na(e)&&i===ra(e.value)||e.type==="date"&&!i&&!e.value||i!==e.value&&(e.value=i??"")})}function na(e){var t=e.type;return t==="number"||t==="range"}function ra(e){return e===""?null:+e}function ia(e,t){return e===t||(e==null?void 0:e[zn])===t}function $n(e=Xa(),t,n,r){var i=Pe.r,a=X;return io(()=>{var l,s;return ao(()=>{l=s,s=[],Lr(()=>{ia(n(...s),e)||(t(e,...s),l&&ia(n(...l),e)&&t(null,...l))})}),()=>{let f=a;for(;f!==i&&f.parent!==null&&f.parent.f&ur;)f=f.parent;const c=()=>{s&&ia(n(...s),e)&&t(null,...s)},d=f.teardown;f.teardown=()=>{c(),d==null||d()}}}),e}let Aa=Symbol("unmounted");function Yo(e,t,n){const r=n[t]??(n[t]={store:null,source:El(void 0),unsubscribe:an});if(r.store!==e&&!(Aa in n))if(r.unsubscribe(),r.store=e??null,e==null)r.source.v=void 0,r.unsubscribe=an;else{var i=!0;r.unsubscribe=Wl(e,a=>{i?r.source.v=a:$(r.source,a)}),i=!1}return e&&Aa in n?or(e):o(r.source)}function wf(){const e={};function t(){ro(()=>{for(var n in e)e[n].unsubscribe();qn(e,Aa,{enumerable:!1,value:!0})})}return[e,t]}const _f={get(e,t){if(!e.exclude.has(t))return e.props[t]},set(e,t){return!1},getOwnPropertyDescriptor(e,t){if(!e.exclude.has(t)&&t in e.props)return{enumerable:!0,configurable:!0,value:e.props[t]}},has(e,t){return e.exclude.has(t)?!1:t in e.props},ownKeys(e){return Reflect.ownKeys(e.props).filter(t=>!e.exclude.has(t))}};function Pi(e,t,n){return new Proxy({props:e,exclude:t},_f)}function ne(e,t,n,r){var i=r,a=!0,l=()=>(a&&(a=!1,i=r),i),s;s=e[t],s===void 0&&r!==void 0&&(s=l());var f;f=()=>{var p=e[t];return p===void 0?l():(a=!0,p)};var c=!1,d=Ja(()=>(c=!1,f())),h=X;return function(p,m){if(arguments.length>0){const b=m?o(d):p;return $(d,b),c=!0,i!==void 0&&(i=b),p}return Rt&&c||h.f&Ie?d.v:o(d)}}function kf(e){return new xf(e)}var Ft,Xe;class xf{constructor(t){C(this,Ft,void 0);C(this,Xe,void 0);var l;var n=new Map,r=(s,f)=>{var c=El(f,!1,!1);return n.set(s,c),c};const i=new Proxy({...t.props||{},$$events:{}},{get(s,f){return o(n.get(f)??r(f,Reflect.get(s,f)))},has(s,f){return f===mc?!0:(o(n.get(f)??r(f,Reflect.get(s,f))),Reflect.has(s,f))},set(s,f,c){return $(n.get(f)??r(f,c),c),Reflect.set(s,f,c)}}),a={target:t.target,anchor:t.anchor,props:i,context:t.context,intro:t.intro??!1,recover:t.recover,transformError:t.transformError};ye(this,Xe,t.hydrate?Zu(t.component,a):rs(t.component,a)),(!((l=t==null?void 0:t.props)!=null&&l.$$host)||t.sync===!1)&&ee(),ye(this,Ft,i.$$events);for(const s of Object.keys(g(this,Xe)))s==="$set"||s==="$destroy"||s==="$on"||qn(this,s,{get(){return g(this,Xe)[s]},set(f){g(this,Xe)[s]=f},enumerable:!0});g(this,Xe).$set=s=>{Object.assign(i,s)},g(this,Xe).$destroy=()=>{ef(g(this,Xe))}}$set(t){g(this,Xe).$set(t)}$on(t,n){g(this,Ft)[t]=g(this,Ft)[t]||[];const r=(...i)=>n.call(this,...i);return g(this,Ft)[t].push(r),()=>{g(this,Ft)[t]=g(this,Ft)[t].filter(i=>i!==r)}}$destroy(){g(this,Xe).$destroy()}}Ft=new WeakMap,Xe=new WeakMap;let hs=class{};typeof HTMLElement=="function"&&(hs=class extends HTMLElement{constructor(t,n,r){super();S(this,"$$ctor");S(this,"$$s");S(this,"$$c");S(this,"$$cn",!1);S(this,"$$d",{});S(this,"$$r",!1);S(this,"$$p_d",{});S(this,"$$l",{});S(this,"$$l_u",new Map);S(this,"$$me");S(this,"$$shadowRoot",null);this.$$ctor=t,this.$$s=n,r&&(this.$$shadowRoot=this.attachShadow(r))}addEventListener(t,n,r){if(this.$$l[t]=this.$$l[t]||[],this.$$l[t].push(n),this.$$c){const i=this.$$c.$on(t,n);this.$$l_u.set(n,i)}super.addEventListener(t,n,r)}removeEventListener(t,n,r){if(super.removeEventListener(t,n,r),this.$$c){const i=this.$$l_u.get(n);i&&(i(),this.$$l_u.delete(n))}}async connectedCallback(){if(this.$$cn=!0,!this.$$c){let t=function(i){return a=>{const l=qa("slot");i!=="default"&&(l.name=i),z(a,l)}};if(await Promise.resolve(),!this.$$cn||this.$$c)return;const n={},r=Ef(this);for(const i of this.$$s)i in r&&(i==="default"&&!this.$$d.children?(this.$$d.children=t(i),n.default=!0):n[i]=t(i));for(const i of this.attributes){const a=this.$$g_p(i.name);a in this.$$d||(this.$$d[a]=Gr(a,i.value,this.$$p_d,"toProp"))}for(const i in this.$$p_d)!(i in this.$$d)&&this[i]!==void 0&&(this.$$d[i]=this[i],delete this[i]);this.$$c=kf({component:this.$$ctor,target:this.$$shadowRoot||this,props:{...this.$$d,$$slots:n,$$host:this}}),this.$$me=Iu(()=>{ao(()=>{var i;this.$$r=!0;for(const a of Wr(this.$$c)){if(!((i=this.$$p_d[a])!=null&&i.reflect))continue;this.$$d[a]=this.$$c[a];const l=Gr(a,this.$$d[a],this.$$p_d,"toAttribute");l==null?this.removeAttribute(this.$$p_d[a].attribute||a):this.setAttribute(this.$$p_d[a].attribute||a,l)}this.$$r=!1})});for(const i in this.$$l)for(const a of this.$$l[i]){const l=this.$$c.$on(i,a);this.$$l_u.set(a,l)}this.$$l={}}}attributeChangedCallback(t,n,r){var i;this.$$r||(t=this.$$g_p(t),this.$$d[t]=Gr(t,r,this.$$p_d,"toProp"),(i=this.$$c)==null||i.$set({[t]:this.$$d[t]}))}disconnectedCallback(){this.$$cn=!1,Promise.resolve().then(()=>{!this.$$cn&&this.$$c&&(this.$$c.$destroy(),this.$$me(),this.$$c=void 0)})}$$g_p(t){return Wr(this.$$p_d).find(n=>this.$$p_d[n].attribute===t||!this.$$p_d[n].attribute&&n.toLowerCase()===t)||t}});function Gr(e,t,n,r){var a;const i=(a=n[e])==null?void 0:a.type;if(t=i==="Boolean"&&typeof t!="boolean"?t!=null:t,!r||!n[e])return t;if(r==="toAttribute")switch(i){case"Object":case"Array":return t==null?null:JSON.stringify(t);case"Boolean":return t?"":null;case"Number":return t??null;default:return t}else switch(i){case"Object":case"Array":return t&&JSON.parse(t);case"Boolean":return t;case"Number":return t!=null?+t:t;default:return t}}function Ef(e){const t={};return e.childNodes.forEach(n=>{t[n.slot||"default"]=!0}),t}function fn(e,t,n,r,i,a){let l=class extends hs{constructor(){super(e,n,i),this.$$p_d=t}static get observedAttributes(){return Wr(t).map(s=>(t[s].attribute||s).toLowerCase())}};return Wr(t).forEach(s=>{qn(l.prototype,s,{get(){return this.$$c&&s in this.$$c?this.$$c[s]:this.$$d[s]},set(f){var h;f=Gr(s,f,t),this.$$d[s]=f;var c=this.$$c;if(c){var d=(h=Jt(c,s))==null?void 0:h.get;d?c[s]=f:c.$set({[s]:f})}}})}),r.forEach(s=>{qn(l.prototype,s,{get(){var f;return(f=this.$$c)==null?void 0:f[s]}})}),e.element=l,l}var Sf=new Set(["$$slots","$$events","$$legacy","$$host","loading"]),Cf=oe('<div class="altcha-checkbox"><input/> <svg aria-hidden="true" width="12" height="9" viewBox="0 0 12 9"><polyline points="1 5 4 8 11 1"></polyline></svg> <div class="altcha-spinner altcha-checkbox-spinner" aria-hidden="true"></div></div>');function vs(e,t){Kt(t,!0);let n=ne(t,"loading"),r=Pi(t,Sf);var i={get loading(){return n()},set loading(s){n(s),ee()}},a=Cf(),l=pe(a);return Ii(l,()=>({type:"checkbox",...r}),void 0,void 0,void 0,void 0,!0),Ka(4),de(a),be(()=>B(a,"data-loading",n())),z(e,a),Yt(i)}fn(vs,{loading:{}},[],[],{mode:"open"});var Tf=new Set(["$$slots","$$events","$$legacy","$$host","loading"]),Af=oe('<div class="altcha-checkbox-native"><input/> <div class="altcha-spinner altcha-checkbox-native-spinner"></div></div>');function gs(e,t){Kt(t,!0);let n=ne(t,"loading"),r=Pi(t,Tf);var i={get loading(){return n()},set loading(s){n(s),ee()}},a=Af(),l=pe(a);return Ii(l,()=>({type:"checkbox",...r}),void 0,void 0,void 0,void 0,!0),Ka(2),de(a),be(()=>B(a,"data-loading",n())),z(e,a),Yt(i)}fn(gs,{loading:{}},[],[],{mode:"open"});const qo=e=>{var t=$f();z(e,t)};var $f=$i('<svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z" fill="currentColor"></path><path d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z" fill="currentColor"></path><path d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z" fill="currentColor"></path></svg>'),Rf=oe('<a target="_blank" rel="noopener" class="altcha-logo"><!></a>'),If=oe('<span class="altcha-logo" aria-hidden="true"><!></span>'),Pf=oe("<div><!></div>");function uo(e,t){Kt(t,!0);let n=ne(t,"link",7,!1),r=ne(t,"strings");const i="https://altcha.org";var a={get link(){return n()},set link(d=!1){n(d),ee()},get strings(){return r()},set strings(d){r(d),ee()}},l=Pf(),s=pe(l);{var f=d=>{var h=Rf();B(h,"href",i);var p=pe(h);qo(p),de(h),be(()=>B(h,"aria-label",r().ariaLinkLabel)),z(d,h)},c=d=>{var h=If(),p=pe(h);qo(p),de(h),z(d,h)};fe(s,d=>{n()?d(f):d(c,-1)})}return de(l),z(e,l),Yt(a)}fn(uo,{link:{},strings:{}},[],[],{mode:"open"});var Lf=oe('<div class="altcha-footer"><p></p> <!></div>');function $a(e,t){Kt(t,!0);let n=ne(t,"logo"),r=ne(t,"strings");var i={get logo(){return n()},set logo(c){n(c),ee()},get strings(){return r()},set strings(c){r(c),ee()}},a=Lf(),l=pe(a);os(l,()=>r().footer,!0),de(l);var s=se(l,2);{var f=c=>{uo(c,{get strings(){return r()}})};fe(s,c=>{n()&&c(f)})}return de(a),z(e,a),Yt(i)}fn($a,{logo:{},strings:{}},[],[],{mode:"open"});var Of=new Set(["$$slots","$$events","$$legacy","$$host","loading"]),Mf=oe('<div class="altcha-switch"><input/> <div class="altcha-switch-toggle"><div class="altcha-spinner altcha-switch-spinner"></div></div></div>');function ps(e,t){Kt(t,!0);let n=ne(t,"loading"),r=Pi(t,Of);var i={get loading(){return n()},set loading(s){n(s),ee()}},a=Mf(),l=pe(a);return Ii(l,()=>({type:"checkbox",...r}),void 0,void 0,void 0,void 0,!0),Ka(2),de(a),be(()=>B(a,"data-loading",n())),z(e,a),Yt(i)}fn(ps,{loading:{}},[],[],{mode:"open"});var _e=(e=>(e.ERROR="error",e.LOADING="loading",e.PLAYING="playing",e.PAUSED="paused",e.READY="ready",e))(_e||{}),ms=(e=>(e.SHA_256="SHA-256",e.SHA_384="SHA-384",e.SHA_512="SHA-512",e))(ms||{}),G=(e=>(e.CODE="code",e.ERROR="error",e.VERIFIED="verified",e.VERIFYING="verifying",e.UNVERIFIED="unverified",e.EXPIRED="expired",e))(G||{}),Nf=oe('<div class="altcha-spinner"></div>'),Df=$i('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg>'),zf=$i('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 7C15 6.44772 15.4477 6 16 6C16.5523 6 17 6.44772 17 7V17C17 17.5523 16.5523 18 16 18C15.4477 18 15 17.5523 15 17V7ZM7 7C7 6.44772 7.44772 6 8 6C8.55228 6 9 6.44772 9 7V17C9 17.5523 8.55228 18 8 18C7.44772 18 7 17.5523 7 17V7Z"></path></svg>'),Uf=$i('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path></svg>'),Ff=oe('<button type="button" class="altcha-button altcha-button-secondary"><!></button>'),Hf=oe('<!> <button type="button" class="altcha-button altcha-button-secondary"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2V4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 9.25022 5.38734 6.82447 7.50024 5.38451L7.5 8H9.5V2L3.5 2V4L5.99918 3.99989C3.57075 5.82434 2 8.72873 2 12Z"></path></svg></button>',1),Vf=oe('<div class="altcha-code-challenge-title" role="heading" aria-level="2"> </div>'),Bf=oe('<audio hidden="" autoplay=""></audio>'),jf=oe('<div class="altcha-code-challenge"><form data-code-challenge="true"><!> <p class="altcha-code-challenge-text"> </p> <img class="altcha-code-challenge-image"/> <div class="altcha-sr-only" role="status"> </div> <div class="altcha-code-challenge-row"><!> <input type="text" class="altcha-input" autocomplete="off" name="" required=""/> <!></div> <div class="altcha-code-challenge-buttons"><button type="submit" class="altcha-button"> </button> <button type="button" class="altcha-button altcha-button-secondary"> </button></div></form> <!></div>');function bs(e,t){Kt(t,!0);let n=ne(t,"audioUrl"),r=ne(t,"codeChallenge"),i=ne(t,"config"),a=ne(t,"imageUrl"),l=ne(t,"onCancel"),s=ne(t,"onReload"),f=ne(t,"onSubmit"),c=ne(t,"strings"),d=ne(t,"titleId"),h=H(void 0),p=H(void 0),m=H(void 0),b=H(void 0),k=H(!1),T=H(""),O=H(!1);lo(()=>(i().disableAutoFocus||Un().then(()=>{var N;(N=i().codeChallengeButtonsPlacement==="start"&&o(m)?o(m):o(b))==null||N.focus()}),()=>{o(p)&&(o(p).pause(),$(p,void 0))}));function x(){$(h,_e.PAUSED,!0)}function U(N){$(h,_e.ERROR,!0)}function le(){$(h,_e.READY,!0)}function J(){$(h,_e.LOADING,!0)}function tt(){$(h,_e.PLAYING,!0)}function A(){o(h)!==_e.ERROR&&$(h,_e.PAUSED,!0)}function V(N){N.code==="Space"&&r().audio&&(N.preventDefault(),N.stopPropagation(),Z())}function ue(N){var L;N.preventDefault(),N.stopPropagation(),(L=f())==null||L(o(T))}function te(N){N.play().catch(L=>{if(!(L instanceof DOMException&&(L.name==="AbortError"||L.name==="NotSupportedError")))throw L})}function Z(){o(p)?o(h)===_e.LOADING||(o(p).paused?(n()&&o(p).src!==n()&&(o(p).src=n()),o(p).currentTime=0,te(o(p))):o(p).pause()):($(O,!0),requestAnimationFrame(()=>{o(p)&&n()&&(o(p).src=n(),te(o(p)))}))}var je={get audioUrl(){return n()},set audioUrl(N){n(N),ee()},get codeChallenge(){return r()},set codeChallenge(N){r(N),ee()},get config(){return i()},set config(N){i(N),ee()},get imageUrl(){return a()},set imageUrl(N){a(N),ee()},get onCancel(){return l()},set onCancel(N){l(N),ee()},get onReload(){return s()},set onReload(N){s(N),ee()},get onSubmit(){return f()},set onSubmit(N){f(N),ee()},get strings(){return c()},set strings(N){c(N),ee()},get titleId(){return d()},set titleId(N){d(N),ee()}},Ke=jf(),Ee=pe(Ke);{const N=L=>{var ht=Hf(),Ln=mn(ht);{var Mi=Mt=>{var vt=Ff(),Ni=pe(vt);{var Zn=Ce=>{var gt=Nf();z(Ce,gt)},Di=Ce=>{var gt=Df();z(Ce,gt)},zi=Ce=>{var gt=zf();z(Ce,gt)},Ui=Ce=>{var gt=Uf();z(Ce,gt)};fe(Ni,Ce=>{o(h)===_e.LOADING?Ce(Zn):o(h)===_e.ERROR?Ce(Di,1):o(h)===_e.PLAYING?Ce(zi,2):Ce(Ui,-1)})}de(vt),$n(vt,Ce=>$(m,Ce),()=>o(m)),be(()=>{B(vt,"title",c().getAudioChallenge),B(vt,"aria-disabled",o(h)===_e.LOADING||o(h)===_e.ERROR?"true":void 0),B(vt,"aria-label",c().getAudioChallenge)}),ge("click",vt,()=>{o(h)!==_e.ERROR&&Z()},!0),z(Mt,vt)};fe(Ln,Mt=>{r().audio&&Mt(Mi)})}var On=se(Ln,2);be(()=>{B(On,"title",c().reload),B(On,"aria-label",c().reload)}),ge("click",On,()=>{var Mt;return(Mt=s())==null?void 0:Mt()},!0),z(L,ht)};var ut=pe(Ee);{var Ye=L=>{var ht=Vf(),Ln=bn(ht,!0);be(()=>{B(ht,"id",d()),at(Ln,c().verificationRequired)}),z(L,ht)};fe(ut,L=>{i().codeChallengeDisplay!=="standard"&&L(Ye)})}var re=se(ut,2),ft=bn(re,!0),dt=se(re,2),Pt=se(dt,2),Lt=bn(Pt,!0),y=se(Pt,2),qt=pe(y);{var E=L=>{N(L)};fe(qt,L=>{i().codeChallengeButtonsPlacement==="start"&&L(E)})}var P=se(qt,2);so(P),P.disabled=o(k),$n(P,L=>$(b,L),()=>o(b));var ie=se(P,2);{var Ne=L=>{N(L)};fe(ie,L=>{i().codeChallengeButtonsPlacement!=="start"&&L(Ne)})}de(y);var Ot=se(y,2),dn=pe(Ot),Jn=bn(dn,!0),hn=se(dn,2),Se=bn(hn,!0);de(Ot),de(Ee),be(()=>{at(ft,c().enterCodeFromImage),B(dt,"src",a()),B(dt,"alt",c().codeImageAlt),at(Lt,o(h)===_e.LOADING?c().loading:o(h)===_e.ERROR?c().audioError:""),B(P,"minlength",r().length||1),B(P,"maxlength",r().length),B(P,"placeholder",c().enterCode),B(P,"aria-label",r().audio?c().enterCodeAria:void 0),B(dn,"aria-label",c().verify),at(Jn,c().verify),B(hn,"aria-label",c().cancel),at(Se,c().cancel)}),Ti("keydown",P,V),yf(P,()=>o(T),L=>$(T,L)),ge("click",hn,()=>{var L;return(L=l())==null?void 0:L()},!0)}var Li=se(Ee,2);{var Oi=N=>{var L=Bf();$n(L,ht=>$(p,ht),()=>o(p)),ge("error",L,U),ge("loadstart",L,J),ge("canplay",L,le),ge("pause",L,A),ge("playing",L,tt),ge("ended",L,x),z(N,L)};fe(Li,N=>{o(O)&&N(Oi)})}return de(Ke),ge("submit",Ee,ue,!0),z(e,Ke),Yt(je)}Ai(["keydown"]);fn(bs,{audioUrl:{},codeChallenge:{},config:{},imageUrl:{},onCancel:{},onReload:{},onSubmit:{},strings:{},titleId:{}},[],[],{mode:"open"});var Kf=new Set(["$$slots","$$events","$$legacy","$$host","anchor","children","closeLabel","display","backdrop","onClickOutside","onClickOutsideDelay","onClose","placement","updateUISignal","variant"]),Yf=oe('<div class="altcha-popover-backdrop" data-backdrop=""></div>'),qf=oe('<div class="altcha-popover-arrow"></div>'),Gf=oe('<button type="button" class="altcha-popover-close">&times;</button>'),Wf=oe('<!> <div><!> <!> <div class="altcha-popover-content"><!></div></div>',1);function Ra(e,t){Kt(t,!0);let n=ne(t,"anchor"),r=ne(t,"children"),i=ne(t,"closeLabel"),a=ne(t,"display",7,"standard"),l=ne(t,"backdrop",7,!1),s=ne(t,"onClickOutside"),f=ne(t,"onClickOutsideDelay",7,600),c=ne(t,"onClose"),d=ne(t,"placement",7,"auto"),h=ne(t,"updateUISignal"),p=ne(t,"variant",7,"neutral"),m=Pi(t,Kf),b=H(void 0),k=H(void 0),T=H(!1),O=H(0),x=!1;const U=me(()=>a()!=="standard");Le(()=>{d()!=="auto"&&$(T,d()==="top")}),Le(()=>{h()&&je()}),lo(()=>{const E=a()==="bottomsheet"||a()==="overlay",P=document.activeElement;return E&&(o(k)&&document.body.append(o(k)),o(b)&&document.body.append(o(b))),je(),Un().then(()=>{$(O,Date.now(),!0)}),()=>{var Ne,Ot;const ie=document.activeElement;x&&(!ie||ie===document.body||(Ne=o(b))!=null&&Ne.contains(ie))&&P instanceof HTMLElement&&P.isConnected&&!((Ot=o(b))!=null&&Ot.contains(P))&&P.focus(),E&&(o(k)&&document.body.removeChild(o(k)),o(b)&&document.body.removeChild(o(b)))}});function le(E){return[...E.querySelectorAll("a[href], button, input, select, textarea, [tabindex]")].filter(P=>P.tabIndex>=0&&!P.matches(":disabled")&&P.getClientRects().length>0)}function J(){var E;(E=c())==null||E()}function tt(E){var ie,Ne;const P=E.target;!((ie=o(b))!=null&&ie.contains(P))&&(!f()||o(O)+f()<Date.now())&&((Ne=s())==null||Ne())}function A(E){var P;x=!!((P=o(b))!=null&&P.contains(E.target))}function V(E){var P;(P=o(b))!=null&&P.contains(E.target)||(x=!1)}function ue(E){if(!o(b)||E.defaultPrevented)return;const P=o(b).contains(document.activeElement);if(E.key==="Escape"&&c()&&(o(U)||P))E.preventDefault(),c()();else if(E.key==="Tab"&&o(U)){const ie=le(o(b));if(!ie.length)return;const Ne=P?ie.indexOf(document.activeElement):-1;(Ne===-1||(E.shiftKey?Ne===0:Ne===ie.length-1))&&(E.preventDefault(),ie[E.shiftKey?ie.length-1:0].focus())}}function te(){je()}function Z(){je()}function je(){if(n()&&d()==="auto"&&o(b)){const E=n().getBoundingClientRect(),ie=document.documentElement.clientHeight-(E.top+E.height)<o(b).clientHeight;o(T)!==ie&&$(T,ie)}}var Ke={get anchor(){return n()},set anchor(E){n(E),ee()},get children(){return r()},set children(E){r(E),ee()},get closeLabel(){return i()},set closeLabel(E){i(E),ee()},get display(){return a()},set display(E="standard"){a(E),ee()},get backdrop(){return l()},set backdrop(E=!1){l(E),ee()},get onClickOutside(){return s()},set onClickOutside(E){s(E),ee()},get onClickOutsideDelay(){return f()},set onClickOutsideDelay(E=600){f(E),ee()},get onClose(){return c()},set onClose(E){c(E),ee()},get placement(){return d()},set placement(E="auto"){d(E),ee()},get updateUISignal(){return h()},set updateUISignal(E){h(E),ee()},get variant(){return p()},set variant(E="neutral"){p(E),ee()}},Ee=Wf();ge("click",kt,tt,!0),ge("focusin",kt,A,!0),ge("pointerdown",kt,V,!0),ge("keydown",kt,ue),ge("resize",kt,te),ge("scroll",kt,Z);var ut=mn(Ee);{var Ye=E=>{var P=Yf();$n(P,ie=>$(k,ie),()=>o(k)),z(E,P)};fe(ut,E=>{l()&&E(Ye)})}var re=se(ut,2);Ii(re,()=>({...m,class:`altcha-popover ${(t.class||"")??""}`,"aria-modal":o(U)?"true":void 0,"data-popover":!0,"data-variant":p(),"data-top":o(T),"data-display":a()}));var ft=pe(re);{var dt=E=>{var P=qf();z(E,P)};fe(ft,E=>{a()==="standard"&&E(dt)})}var Pt=se(ft,2);{var Lt=E=>{var P=Gf();be(()=>B(P,"aria-label",i())),Ti("click",P,J),z(E,P)};fe(Pt,E=>{a()!=="standard"&&E(Lt)})}var y=se(Pt,2),qt=pe(y);return tf(qt,()=>r()??an),de(y),de(re),$n(re,E=>$(b,E),()=>o(b)),z(e,Ee),Yt(Ke)}Ai(["click"]);fn(Ra,{anchor:{},children:{},closeLabel:{},display:{},backdrop:{},onClickOutside:{},onClickOutsideDelay:{},onClose:{},placement:{},updateUISignal:{},variant:{}},[],[],{mode:"open"});class Go extends Error{constructor(){super(...arguments);S(this,"name","RequestError")}}function Xf(e){return Array.from(new Uint8Array(e)).map(t=>t.toString(16).padStart(2,"0")).join("")}function Jf(e,t="altcha-css",n){var r,i;if(typeof document<"u"&&document&&!document.getElementById(t)){const a=document.createElement("style");a.id=t,a.textContent=e;const l=((r=document.currentScript)==null?void 0:r.nonce)??((i=document.querySelector('meta[name="csp-nonce"]'))==null?void 0:i.content);l&&(a.nonce=l),document.head.appendChild(a)}}Object.values(ms);async function ys(e){var p;const{challenge:t,concurrency:n=navigator.hardwareConcurrency,controller:r=new AbortController,createWorker:i,onOutOfMemory:a=m=>m>1?Math.floor(m/2):0,counterMode:l,timeout:s}=e,f=Math.min(16,Math.max(1,n)),c=[],d=()=>{for(const m of c)m.terminate()};for(let m=0;m<f;m++)c.push(await i(t.parameters.algorithm));let h=null;try{h=await Promise.race(c.map((m,b)=>(r.signal.addEventListener("abort",()=>{m.postMessage({type:"abort"})}),new Promise((k,T)=>{m.addEventListener("error",O=>{T(O)}),m.addEventListener("message",O=>{if(O.data){for(const x of c)x!==m&&x.postMessage({type:"abort"});if(O.data.error)return T(new Error(O.data.error))}k(O.data)}),m.postMessage({challenge:t,counterMode:l,counterStart:b,counterStep:f,timeout:s,type:"work"})}))))}catch(m){if(m instanceof Error&&!!((p=m==null?void 0:m.message)!=null&&p.includes("Out of memory"))&&a){d();const k=a(f);if(k)return ys({...e,challenge:t,controller:r,concurrency:k,createWorker:i})}throw m}finally{d()}return r.signal.aborted?null:h||null}class Zf{constructor(t={}){S(this,"TAG_CODES",{INPUT:1,TEXTAREA:2,SELECT:3,BUTTON:4,A:5,DETAILS:6,SUMMARY:7,IFRAME:8,VIDEO:9,AUDIO:10});S(this,"POINTER_TYPES",{mouse:0,pen:1,touch:2});S(this,"maxSamples");S(this,"sampleInterval");S(this,"target");S(this,"focusStartTime",0);S(this,"focusInteraction",0);S(this,"focusInteractionTimer");S(this,"lastPointerSample",0);S(this,"lastTouchSample",0);S(this,"lastScrollSample",0);S(this,"pendingClick",null);S(this,"keysDown",new Map);S(this,"moveTimes",[]);S(this,"untrusted",0);S(this,"click",[]);S(this,"focus",[]);S(this,"key",[]);S(this,"pointer",[]);S(this,"scroll",[]);S(this,"touch",[]);S(this,"markTime",null);S(this,"markUntrusted",0);S(this,"onFocus",t=>{if(!t.isTrusted){this.untrusted++;return}if(this.focusInteraction===2)return;const n=t.target;if(!(n instanceof Element))return;const r=performance.now();this.focusStartTime===0&&(this.focusStartTime=r),this.focus.push([Math.round(r-this.focusStartTime),n.tabIndex,this.TAG_CODES[n.tagName]??0,this.focusInteraction?1:0]),this.evict(this.focus)});S(this,"onKeyDown",t=>{if(!t.isTrusted){this.untrusted++;return}if(this.setInteraction(1),t.repeat)return;const n=t.timeStamp||performance.now(),r=[Math.round(n),-1];this.key.push(r),this.evict(this.key),this.keysDown.set(t.code,{sample:r,down:n})});S(this,"onKeyUp",t=>{if(!t.isTrusted){this.untrusted++;return}const n=this.keysDown.get(t.code);if(n){const r=t.timeStamp||performance.now();n.sample[1]=Math.round(r-n.down),this.keysDown.delete(t.code)}});S(this,"onPointerDown",t=>{if(!t.isTrusted){this.untrusted++;return}this.setInteraction(2);const n=t.timeStamp||performance.now(),r=t.target instanceof Element?t.target.getBoundingClientRect():null;let i=0;for(const l of this.moveTimes)l>=n-500&&l<n&&i++;const a=[Math.round(t.clientX),Math.round(t.clientY),Math.round(n),-1,r?Math.round(t.clientX-(r.left+r.width/2)):0,r?Math.round(t.clientY-(r.top+r.height/2)):0,this.POINTER_TYPES[t.pointerType]??3,i];this.click.push(a),this.evict(this.click),this.pendingClick={sample:a,down:n}});S(this,"onPointerUp",t=>{if(!t.isTrusted){this.untrusted++;return}if(this.pendingClick){const n=t.timeStamp||performance.now();this.pendingClick.sample[3]=Math.round(n-this.pendingClick.down),this.pendingClick=null}});S(this,"onPointer",t=>{if(!t.isTrusted){this.untrusted++;return}if(t.pointerType==="touch")return;const n=t.timeStamp||performance.now();this.moveTimes.push(n),this.moveTimes.length>32&&this.moveTimes.shift(),n-this.lastPointerSample>=this.sampleInterval&&(this.pointer.push([Math.round(t.clientX),Math.round(t.clientY),Math.round(n)]),this.lastPointerSample=n,this.evict(this.pointer))});S(this,"onScroll",t=>{if(!t.isTrusted){this.untrusted++;return}const n=performance.now();n-this.lastScrollSample<this.sampleInterval||(this.scroll.push([Math.round(window.scrollY),Math.round(n)]),this.lastScrollSample=n,this.evict(this.scroll))});S(this,"onTouchMove",t=>{if(!t.isTrusted){this.untrusted++;return}const n=t.timeStamp||performance.now(),r=t.touches[0];r&&n-this.lastTouchSample>=this.sampleInterval&&(this.touch.push([Math.round(r.clientX),Math.round(r.clientY),Math.round(n),Math.round(r.force*1e3)/1e3,Math.round(r.radiusX||0),Math.round(r.radiusY||0)]),this.lastTouchSample=n,this.evict(this.touch))});const{maxSamples:n=60,sampleInterval:r=50,target:i=window}=t;this.maxSamples=n,this.sampleInterval=r,this.target=i,this.attach()}destroy(){const t={capture:!0};this.target.removeEventListener("focusin",this.onFocus,t),this.target.removeEventListener("keydown",this.onKeyDown,t),this.target.removeEventListener("keyup",this.onKeyUp,t),this.target.removeEventListener("pointerdown",this.onPointerDown,t),this.target.removeEventListener("pointerup",this.onPointerUp,t),this.target.removeEventListener("pointermove",this.onPointer,t),this.target.removeEventListener("scroll",this.onScroll,t),this.target.removeEventListener("touchmove",this.onTouchMove,t)}export(){return{click:this.click,focus:this.focus,key:this.key,maxTouchPoints:navigator.maxTouchPoints||0,pointer:this.pointer,scroll:this.scroll,time:Date.now(),touch:this.touch,untrusted:this.untrusted,v:2,webdriver:navigator.webdriver===!0}}mark(){this.markTime=performance.now(),this.markUntrusted=this.untrusted}exportSinceMark(){var a;const t=this.export(),n=this.markTime;if(n===null)return t;const r=this.focus.filter(l=>this.focusStartTime+l[0]>=n),i=((a=r[0])==null?void 0:a[0])??0;return{...t,click:this.click.filter(l=>l[2]>=n),focus:r.map(l=>[l[0]-i,l[1],l[2],l[3]]),key:this.key.filter(l=>l[0]>=n),pointer:this.pointer.filter(l=>l[2]>=n),scroll:this.scroll.filter(l=>l[1]>=n),touch:this.touch.filter(l=>l[2]>=n),untrusted:this.untrusted-this.markUntrusted}}attach(){const t={passive:!0,capture:!0};this.target.addEventListener("focusin",this.onFocus,t),this.target.addEventListener("keydown",this.onKeyDown,t),this.target.addEventListener("keyup",this.onKeyUp,t),this.target.addEventListener("pointerdown",this.onPointerDown,t),this.target.addEventListener("pointerup",this.onPointerUp,t),this.target.addEventListener("pointermove",this.onPointer,t),this.target.addEventListener("scroll",this.onScroll,t),this.target.addEventListener("touchmove",this.onTouchMove,t)}evict(t){t.length>this.maxSamples&&t.splice(0,t.length-this.maxSamples)}setInteraction(t){this.focusInteraction=t,clearTimeout(this.focusInteractionTimer),this.focusInteractionTimer=setTimeout(()=>{this.focusInteraction=0},100)}}var Qf=oe('<div class="altcha-overlay-backdrop" data-backdrop=""></div>'),ed=oe('<div class="altcha-overlay-content"></div>'),td=oe('<button type="button" class="altcha-overlay-close">&times;</button> <!>',1),nd=oe('<div class="altcha-floating-arrow"></div>'),rd=oe('<input type="hidden"/>'),id=oe('<div class="altcha-error">Secure context (HTTPS) required.</div>'),Wo=oe('<div class="altcha-error"> </div>'),ad=oe("<!> <!>",1),od=oe('<!> <div class="altcha"><!> <div class="altcha-main"><div><div class="altcha-checkbox-wrap"><!> <label><!></label></div> <!></div> <!> <!> <!></div> <!></div>',1);function ld(e,t){Kt(t,!0);const n=()=>Yo(d,"$altchaDefaults",i),r=()=>Yo(b,"$altchaI18nStore",i),[i,a]=wf(),l='input[type="text"]:not([data-no-spamfilter]), input[type="email"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])',s='input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])',f=["ar","fa","he","ur"],{isSecureContext:c}=globalThis,{store:d}=globalThis.$altcha.defaults,h=navigator.hardwareConcurrency||2,p=navigator.deviceMemory||0,m=p&&p<=4?Math.min(4,h):h,b=globalThis.$altcha.i18n.store,k=t.$$host,T=(u,v)=>{Un().then(()=>{k==null||k.dispatchEvent(new CustomEvent(u,{detail:v}))})};let O=null,x=H(xt(new URL(location.origin))),U=H(!1),le=H(null),J=H(null),tt=H(null),A=H(xt(G.UNVERIFIED)),V=H(void 0),ue=H(void 0),te=H(null),Z=H(void 0),je=H(null),Ke=!1,Ee=H(null),ut=H(null),Ye=H(null),re=H(null),ft=H(xt([])),dt=H(0),Pt=H(xt({})),Lt=H(!0);const y=me(()=>({fetch:(u,v)=>fetch(u,v),audioChallengeLanguage:"",auto:"off",barPlacement:"bottom",challenge:"",codeChallenge:null,codeChallengeButtonsPlacement:"end",codeChallengeDisplay:"standard",credentials:null,debug:!1,disableAutoFocus:!1,display:"standard",floatingAnchor:"",floatingOffset:8,floatingPersist:!1,floatingPlacement:"auto",formatError:null,hideFooter:!1,hideLogo:!1,humanInteractionSignature:!0,language:"",mockError:!1,minDuration:500,overlayContent:"",name:"altcha",popoverPlacement:"auto",retryOnOutOfMemoryError:!0,setCookie:null,serverVerificationFields:!1,serverVerificationFieldNames:[],serverVerificationFieldsSelector:l,serverVerificationTimeZone:!1,test:!1,timeout:9e4,type:"checkbox",validationMessage:"",verifyFunction:null,verifyUrl:"",workers:m,...n(),...o(Pt)})),qt=me(()=>`altcha-checkbox-${t.id||Math.floor(Math.random()*1e12).toString(16)}`),E=`altcha-code-challenge-title-${Math.floor(Math.random()*1e12).toString(16)}`,P=me(()=>Di(o(y).type)),ie=me(()=>o(y).auto),Ne=me(()=>o(A)===G.VERIFYING),Ot=me(()=>!o(y).hideFooter),dn=me(()=>!o(y).hideLogo&&o(y).display!=="bar"),Jn=me(()=>zi(r(),[o(y).language,document.documentElement.lang,...navigator.languages])),hn=me(()=>f.includes(o(Jn).language)?"rtl":void 0),Se=me(()=>({...o(Jn).strings})),Li=me(()=>{var u,v,_;return(v=(u=o(le))==null?void 0:u.audio)!=null&&v.match(/^(https?:)?\//)?Mr(o(le).audio,o(x),{language:o(y).audioChallengeLanguage||o(Jn).language}).toString():(_=o(le))==null?void 0:_.audio}),Oi=me(()=>{var u,v,_;return(v=(u=o(le))==null?void 0:u.image)!=null&&v.match(/^(https?:)?\//)?Mr(o(le).image,o(x)):(_=o(le))==null?void 0:_.image});Le(()=>{Qn({auto:t.auto,challenge:t.challenge,display:t.display,language:t.language,name:t.name,type:t.type,workers:t.workers})}),Le(()=>{t.theme?k==null||k.setAttribute("theme",t.theme):k==null||k.removeAttribute("theme")}),Le(()=>{if(t.configuration)try{Qn(JSON.parse(t.configuration))}catch{ae("unable to parse the `configuration` attribute (JSON expected)")}}),Le(()=>{o(tt)!==o(y).display&&Nr(o(y).display)}),Le(()=>{o(U)&&o(A)===G.VERIFYING&&$(U,!1)}),Le(()=>{!o(U)&&o(A)===G.VERIFIED&&$(U,!0)}),Le(()=>{if(!o(U)){const u=Zn();u&&u.checked&&(u.checked=!1)}}),Le(()=>{var u;o(A)===G.VERIFIED&&((u=Zn())==null||u.setCustomValidity(""))}),Le(()=>{if(o(ie)==="onload"){const u=setTimeout(()=>{Mn()},10);return()=>{u&&clearTimeout(u)}}}),Le(()=>{o(Ee)&&ae("error:",o(Ee))}),Le(()=>{o(re)&&o(y).setCookie&&Ns(o(re),o(y).setCookie)}),lo(()=>{var u,v;return ae("mounted","3.9.2"),k&&globalThis.$altcha.instances.add(k),$(te,Ce(),!0),(u=o(te))==null||u.addEventListener("reset",go),(v=o(te))==null||v.addEventListener("submit",po,{capture:!0}),document.addEventListener("focusin",vo),N(),o(y).humanInteractionSignature&&(ae("human interaction signature enabled"),O=new Zf),T("load"),c||ae("secure context (HTTPS) required"),()=>{var _,w;ht(),k&&globalThis.$altcha.instances.delete(k),o(Ye)&&clearTimeout(o(Ye)),(_=o(te))==null||_.removeEventListener("reset",go),(w=o(te))==null||w.removeEventListener("submit",po,{capture:!0}),document.removeEventListener("focusin",vo),O==null||O.destroy()}});function N(){$(ft,[...globalThis.$altcha.plugins].map(u=>new u(k)),!0),ae("activating plugins",o(ft).map(u=>u.constructor.name));for(const u of o(ft))u.activate()}async function L(u,...v){let _;for(const w of o(ft))_=await w[u].call(w,...v);return _}function ht(){for(const u of o(ft))u.destroy()}function Ln(u){const[v,_]=u.salt.split("?"),w={};if(_)try{Object.assign(w,Object.fromEntries(new URLSearchParams(_).entries()))}catch{}const F={codeChallenge:u.codeChallenge,parameters:{algorithm:u.algorithm,cost:1,data:w,expiresAt:w!=null&&w.expires?parseInt(w.expires,10):void 0,keyLength:u.algorithm==="SHA-512"?64:u.algorithm==="SHA-384"?48:32,nonce:Xf(new TextEncoder().encode(u.salt)),keyPrefix:u.challenge,salt:""},signature:u.signature};return Object.defineProperties(F,{_originalSalt:{enumerable:!1,value:u.salt,writable:!1},_version:{enumerable:!1,value:1,writable:!1}}),F}function Mi(u,v){return{algorithm:u.parameters.algorithm,challenge:u.parameters.keyPrefix,number:v.counter,salt:"_originalSalt"in u?u._originalSalt:u.parameters.nonce,signature:u.signature,took:v.time||0}}async function On(u){await new Promise(v=>setTimeout(v,u))}async function Mt(u=o(y).challenge,v){const _=await L("onFetchChallenge",u);let w=null;if(_!==void 0)return _;if(typeof u=="string")if(u.startsWith("{")){ae("parsing JSON challenge");try{w=JSON.parse(u)}catch{throw new Error("Unable to parse JSON challenge.")}}else{ae("fetching challenge from",(v==null?void 0:v.method)||"GET",u),$(x,new URL(u,location.origin),!0);const{headers:F,json:R}=await bo(u,{credentials:o(y).credentials||void 0,...v}),Q=F.get("x-altcha-config");if(Q&&Ps(Q),R&&"his"in R&&R.his){if(ae("requested HIS"),!O)throw new Error("Server requested HIS data but collector is disabled.");const we=O.export();return O.mark(),Mt(Mr(R.his.url,o(x)),{body:JSON.stringify({his:we}),headers:{"content-type":"application/json"},method:"POST"})}R&&"hisResult"in R&&R.hisResult&&ae("HIS result",R.hisResult),w=R}else if(u&&typeof u=="object")try{w=JSON.parse(JSON.stringify(u))}catch{throw new Error("Unable to parse JSON challenge.")}if(vt(w)&&(w=Ln(w)),!Ni(w))throw new Error("Challenge validation failed.");return w}function vt(u){return u!==null&&typeof u=="object"&&"challenge"in u}function Ni(u){return!!u&&typeof u=="object"&&"parameters"in u&&!!u.parameters&&typeof u.parameters=="object"&&"algorithm"in u.parameters&&"nonce"in u.parameters&&"salt"in u.parameters&&"keyPrefix"in u.parameters}function Zn(){return document.getElementById(o(qt))}function Di(u){switch(u){case"checkbox":return vs;case"switch":return ps;case"native":default:return gs}}function zi(u,v){const _=Object.keys(u).map(F=>F.toLowerCase());let w=v.reduce((F,R)=>(R=R.toLowerCase(),F||(u[R]?R:null)||_.find(Q=>R.split("-")[0]===Q.split("-")[0])||null),null);return u[w||""]||(w="en"),{language:w,strings:u[w]}}function Ui(u){switch(u){case"bar":return o(y).barPlacement||"bottom";case"floating":return o(y).floatingPlacement||"auto";default:return}}function Ce(){var u,v;if(t.form){const _=k==null?void 0:k.getRootNode(),w=(u=_==null?void 0:_.getElementById)==null?void 0:u.call(_,t.form);return w instanceof HTMLFormElement?w:null}return((v=o(Z))==null?void 0:v.closest("form"))??null}function gt(u){return o(te)?Array.from(o(te).elements).filter(v=>v.matches(u)):[]}function ks(){const u=o(y).serverVerificationFieldNames,v=u!=null&&u.length?u.map(w=>`[name="${CSS.escape(w)}"]`).join(", "):o(y).serverVerificationFieldsSelector;return v?gt(v).reduce((w,F)=>{const R=F.name,Q=F.value;return R&&Q&&(w[R]=/\n/.test(Q)?Q.replace(/\r?\n/g,`\r
`):Q),w},{}):{}}function xs(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}}function Mr(u,v,_){const w=new URL(u,v);if(w.search||(w.search=v.search),_)for(const F in _)_[F]!==void 0&&_[F]!==null&&w.searchParams.set(F,_[F]);return w.toString()}function Es(u){!o(U)&&u.currentTarget.checked?(u.preventDefault(),u.currentTarget.checked=!1,o(A)!==G.VERIFYING&&Mn()):u.currentTarget.checked||(u.preventDefault(),qe())}function Ss(u){u.currentTarget.focus()}function Cs(u){o(A)===G.VERIFYING?u.currentTarget.setCustomValidity(o(Se).waitAlert):o(y).validationMessage&&u.currentTarget.setCustomValidity(o(y).validationMessage)}function Ts(){Nr(o(y).display),qe()}function As(){Dr()}function $s(u){const v=u.target;o(y).display==="floating"&&v&&!(k!=null&&k.contains(v))&&!v.hasAttribute("data-backdrop")&&!v.closest("[data-popover]")&&o(A)!==G.VERIFIED&&!o(y).floatingPersist&&Fi()}function vo(u){const v=u.target;o(ie)==="onfocus"&&o(A)===G.UNVERIFIED&&o(te)&&v instanceof Element&&(o(te).contains(v)||v.form===o(te))&&Mn()}function go(){Nr(o(y).display),qe()}function po(u){const v=u.target;(v==null?void 0:v.getAttribute("data-code-challenge"))!=="true"&&o(ie)==="onsubmit"&&o(A)===G.UNVERIFIED&&(u.preventDefault(),u.stopPropagation(),$(je,u.submitter,!0),Ke=!0,Hi(),Mn().then(_=>{_&&!o(le)&&mo()}))}function mo(){Ke&&(Ke=!1,Un().then(()=>{Ms(o(je))}))}function Rs(u){u.persisted&&(Nr(o(y).display),qe())}function Is(){Dr()}function Ps(u){var v,_;try{const w=JSON.parse(u);w&&typeof w=="object"&&Qn({serverVerificationFields:(v=w==null?void 0:w.sentinel)==null?void 0:v.fields,serverVerificationTimeZone:(_=w==null?void 0:w.sentinel)==null?void 0:_.timeZone,verifyUrl:w.verifyurl,...w})}catch(w){ae("unable to configure from x-altcha-config header",w)}}function Ls(u=20){if(!o(Z))return;const v=o(y).floatingPlacement;if(!o(ue)&&($(ue,(o(y).floatingAnchor instanceof HTMLElement?o(y).floatingAnchor:o(y).floatingAnchor?document.querySelector(o(y).floatingAnchor):gt(s)[0])||o(te),!0),!o(ue))){ae("unable to find floating anchor element");return}const _=parseInt(o(y).floatingOffset,10)||12,w=o(ue).getBoundingClientRect(),F=o(Z).getBoundingClientRect(),R=document.documentElement.clientHeight,Q=document.documentElement.clientWidth,we=!v||v==="auto"?w.bottom+F.height+_+u>R:v==="top",ce=Math.max(u,Math.min(Q-u-F.width,w.left+w.width/2-F.width/2));if(o(Z).style.setProperty("--altcha-floating-left",`${ce}px`),o(Z).style.setProperty("--altcha-floating-top",we?`${w.top-(F.height+_)}px`:`${w.bottom+_}px`),o(Z).setAttribute("data-floating-position",we?"top":"bottom"),o(V)){const Te=o(V).getBoundingClientRect();o(V).style.left=w.left-ce+w.width/2-Te.width/2+"px"}}async function Os(u,v){var F;const _=await L("onRequestServerVerification",u,v);if(_!==void 0)return _;if(ae("requesting server verification from",o(y).verifyUrl),!o(y).verifyUrl)throw new Error("Parameter verifyUrl must be set for server verification.");const{json:w}=await bo(Mr(o(y).verifyUrl,o(x)),{body:JSON.stringify({code:v,fields:o(y).serverVerificationFields?ks():void 0,his:(F=o(le))!=null&&F.his&&O?O.exportSinceMark():void 0,payload:u,timeZone:o(y).serverVerificationTimeZone?xs():void 0}),credentials:o(y).credentials||void 0,headers:{"Content-Type":"application/json"},method:"POST"});return w&&typeof w=="object"&&"payload"in w&&w.payload&&T("serververification",w),w}function Ms(u){var v;o(te)&&"requestSubmit"in o(te)?o(te).requestSubmit(u):(v=o(te))!=null&&v.reportValidity()&&(u?u.click():o(te).submit())}function Ns(u,v={}){const{domain:_,name:w=o(y).name,maxAge:F,path:R,sameSite:Q,secure:we}=v;let ce=`${encodeURIComponent(w)}=${encodeURIComponent(u)}`;_&&(ce+=`; Domain=${_}`),F!=null&&(ce+=`; Max-Age=${F}`),R&&(ce+=`; Path=${R}`),Q&&(ce+=`; SameSite=${Q}`),we&&(ce+="; Secure"),document.cookie=ce}function Nr(u){switch(u){case"bar":case"floating":case"overlay":Fi(),(!o(ie)||o(ie)==="off")&&(o(Pt).auto="onsubmit");break;case"standard":Hi()}o(tt)!==u&&$(tt,u,!0)}function Ds(u){o(Ye)&&clearTimeout(o(Ye));const v=()=>{o(A)!==G.UNVERIFIED?($(U,!1),Nt(G.EXPIRED)):qe(),T("expired")},_=u*1e3-Date.now();_>=1?$(Ye,setTimeout(v,_),!0):v()}async function bo(u,v){try{const _=await o(y).fetch(u,v);return await zs(_),{headers:_.headers,json:await _.json()}}catch(_){throw new Go(_ instanceof Error?_.message:String(_))}}async function zs(u){var _;if(u.status>=400){if((_=u.headers.get("content-type"))!=null&&_.includes("/json")){let w;try{w=await u.json()}catch{}if(w&&"error"in w)throw new Error(`Server responded with ${u.status} - ${w.error}`)}throw new Error(`Server responded with ${u.status}.`)}const v=u.headers.get("content-type");if(!v||!v.includes("/json"))throw new Error(`Server responded with invalid content-type. Expected application/json, received ${v}.`)}async function yo(u){var _;if(!o(re)){er(new Error("Cannot verify code challenge without PoW payload."));return}Nt(G.VERIFYING);let v=null;if(o(y).verifyUrl)v=await Os(o(re),u);else if(o(y).verifyFunction)v=await o(y).verifyFunction(o(re),u);else{er(new Error("Parameter verifyUrl or verifyFunction is required for code challenge verification."));return}v!=null&&v.payload&&($(re,v.payload,!0),ae("server payload",o(re))),(v==null?void 0:v.verified)===!0?(ae("verified"),Nt(G.VERIFIED),T("verified",{payload:o(re)}),mo()):er(new Error((v==null?void 0:v.reason)||"Verification failed.")),o(y).disableAutoFocus||(_=Zn())==null||_.focus()}function Qn(u){Object.assign(o(Pt),{...Object.fromEntries(Object.entries(u).filter(([v,_])=>_!==void 0))})}function Us(){return{...o(y)}}function Fs(){return o(A)}function Fi(){$(Lt,!1)}function ae(...u){(o(y).debug||u.some(v=>v instanceof Error))&&console[u[0]instanceof Error?"error":"log"]("ALTCHA",`[name=${o(y).name}]`,...u)}function qe(u=G.UNVERIFIED,v=null){$(U,!1),$(Ee,v,!0),$(re,null),o(J)&&o(J).abort(),o(Ye)&&(clearTimeout(o(Ye)),$(Ye,null)),Nt(u)}function er(u){const v=u instanceof Error?u:new Error(String(u));Nt(G.ERROR,String(v)),o(y).formatError?$(ut,o(y).formatError(v)||null,!0):v instanceof Go&&$(ut,`Error: ${v.message}`)}function Nt(u,v=null){(u===G.UNVERIFIED||u===G.ERROR||u===G.EXPIRED)&&(Ke=!1),$(A,u,!0),$(Ee,v,!0),$(ut,null),T("statechange",{payload:o(re),state:o(A)})}function Hi(){$(Lt,!0),Un().then(()=>{Dr()})}function Dr(){switch(o(y).display){case"floating":return Ls()}$(dt,o(dt)+1)}async function Mn(u={}){var Te,Dt;const{concurrency:v=Math.max(1,o(y).workers),controller:_=new AbortController,minDuration:w=o(y).minDuration}=u,F=performance.now();let R=null,Q=null,we=!1;const ce=await L("onVerify",u);if(ce!==void 0)return ce;qe(G.VERIFYING),$(J,_,!0);try{if(!c)throw new Error("Secure context (HTTPS) required.");if(o(y).mockError)throw new Error("Mock error.");if(o(y).test)return ae("running test mode with null challenge"),await On(Math.max(0,w-(performance.now()-F))),(Te=o(J))!=null&&Te.signal.aborted?(qe(),null):($(re,btoa(JSON.stringify({challenge:null,solution:null,test:!0})),!0),ae("verified"),Nt(G.VERIFIED),T("verified",{payload:o(re)}),{payload:o(re)});if(R=await Mt(),!R)throw new Error("Failed to fetch challenge.");ae("challenge",R),"configuration"in R&&(ae("re-configuring from challenge",R.configuration),Qn(R.configuration)),R.parameters.expiresAt&&Ds(R.parameters.expiresAt),we="_version"in R&&R._version===1;const vn=globalThis.$altcha.algorithms.get(R.parameters.algorithm);if(!vn)throw new Error(`Unsupported algorithm ${R.parameters.algorithm}.`);if(Q=await ys({challenge:R,concurrency:v,controller:_,createWorker:vn,counterMode:we?"string":"uint32",onOutOfMemory:zr=>{if(ae("out of memory error received"),T("outofmemory"),o(y).retryOnOutOfMemoryError&&zr>1){const Gt=Math.floor(zr/2);return ae(`retrying with ${Gt} workers...`),Gt}},timeout:o(y).timeout}),(Dt=o(J))!=null&&Dt.signal.aborted)return qe(),null;if(!Q)throw new Error("Failed to find solution.");ae("solution",Q),await On(Math.max(0,w-(performance.now()-F))),$(le,R.codeChallenge||o(y).codeChallenge||null,!0),we?$(re,btoa(JSON.stringify(Mi(R,Q))),!0):$(re,btoa(JSON.stringify({challenge:{parameters:R.parameters,signature:R.signature},solution:Q})),!0),o(le)?(ae("requesting code verification"),Nt(G.CODE),T("codechallenge",{codeChallenge:o(le)})):o(y).verifyUrl||o(y).verifyFunction?await yo():(ae("verified"),Nt(G.VERIFIED),T("verified",{payload:o(re)}))}catch(vn){return ae("verification failed",vn),er(vn),null}finally{$(J,null)}return{challenge:R,payload:o(re),solution:Q}}var Hs={configure:Qn,getConfiguration:Us,getState:Fs,hide:Fi,log:ae,reset:qe,setState:Nt,show:Hi,updateUI:Dr,verify:Mn},wo=od();ge("scroll",sa,As),ge("click",sa,$s),ge("pageshow",kt,Rs),ge("resize",kt,Is);var _o=mn(wo);{var Vs=u=>{var v=Qf();z(u,v)};fe(_o,u=>{o(y).display==="overlay"&&o(Lt)&&u(Vs)})}var pt=se(_o,2),ko=pe(pt);{var Bs=u=>{var v=td(),_=mn(v),w=se(_,2);{var F=R=>{var Q=ed();os(Q,()=>{var we;return(we=document.querySelector(o(y).overlayContent))==null?void 0:we.innerHTML},!0),de(Q),z(R,Q)};fe(w,R=>{o(y).overlayContent&&R(F)})}be(()=>B(_,"aria-label",o(Se).close)),Ti("click",_,Ts),z(u,v)};fe(ko,u=>{o(y).display==="overlay"&&o(Lt)&&u(Bs)})}var Vi=se(ko,2),Bi=pe(Vi),ji=pe(Bi),xo=pe(ji);{let u=me(()=>o(y).display==="standard"&&o(ie)!=="onsubmit"||o(A)===G.VERIFYING);cf(xo,()=>o(P),(v,_)=>{_(v,{get id(){return o(qt)},get form(){return t.form},name:"",get required(){return o(u)},get loading(){return o(Ne)},get checked(){return o(U)},onchange:Es,onclick:Ss,oninvalid:Cs})})}var Ki=se(xo,2),js=pe(Ki);{var Ks=u=>{var v=Vr();be(()=>at(v,o(Se).verificationRequired)),z(u,v)},Ys=u=>{var v=Vr();be(()=>at(v,o(Se).verifying)),z(u,v)},qs=u=>{var v=Vr();be(()=>at(v,o(Se).verified)),z(u,v)},Gs=u=>{var v=Vr();be(()=>at(v,o(Se).label)),z(u,v)};fe(js,u=>{o(A)===G.CODE&&o(le)?u(Ks):o(A)===G.VERIFYING?u(Ys,1):o(A)===G.VERIFIED?u(qs,2):u(Gs,-1)})}de(Ki),de(ji);var Ws=se(ji,2);{var Xs=u=>{{let v=me(()=>!o(Ot));uo(u,{get link(){return o(v)},get strings(){return o(Se)}})}};fe(Ws,u=>{o(dn)&&u(Xs)})}de(Bi);var Eo=se(Bi,2);{var Js=u=>{{let v=me(()=>o(y).display==="bar"&&o(dn));$a(u,{get logo(){return o(v)},get strings(){return o(Se)}})}};fe(Eo,u=>{o(Ot)&&u(Js)})}var So=se(Eo,2);{var Zs=u=>{var v=nd();$n(v,_=>$(V,_),()=>o(V)),z(u,v)};fe(So,u=>{o(y).display==="floating"&&u(Zs)})}var Qs=se(So,2);{var ec=u=>{var v=rd();so(v),be(()=>{B(v,"form",t.form),B(v,"name",o(y).name),mf(v,o(re))}),z(u,v)};fe(Qs,u=>{o(y).setCookie||u(ec)})}de(Vi);var tc=se(Vi,2);{var nc=u=>{Ra(u,{get anchor(){return o(Z)},onClickOutside:()=>{c&&qe()},get placement(){return o(y).popoverPlacement},role:"alert",variant:"error",get dir(){return o(hn)},get updateUISignal(){return o(dt)},children:(v,_)=>{var w=Fo(),F=mn(w);{var R=ce=>{var Te=id();z(ce,Te)},Q=ce=>{var Te=Wo(),Dt=bn(Te,!0);be(()=>at(Dt,o(Se).expired)),z(ce,Te)},we=ce=>{var Te=Wo(),Dt=bn(Te,!0);be(()=>{B(Te,"title",o(Ee)),at(Dt,o(ut)||o(Se).error)}),z(ce,Te)};fe(F,ce=>{!o(Ee)&&!c?ce(R):!o(Ee)&&o(A)===G.EXPIRED?ce(Q,1):ce(we,-1)})}z(v,w)},$$slots:{default:!0}})},rc=u=>{var v=Fo(),_=mn(v);rf(_,()=>o(le),w=>{{let F=me(()=>o(y).codeChallengeDisplay!=="standard"),R=me(()=>o(y).codeChallengeDisplay==="standard"?o(Se).verificationRequired:void 0),Q=me(()=>o(y).codeChallengeDisplay==="standard"?void 0:E);Ra(w,{get anchor(){return o(Z)},get backdrop(){return o(F)},get closeLabel(){return o(Se).close},get display(){return o(y).codeChallengeDisplay},onClose:()=>{qe()},get placement(){return o(y).popoverPlacement},role:"dialog",get"aria-label"(){return o(R)},get"aria-labelledby"(){return o(Q)},get dir(){return o(hn)},get updateUISignal(){return o(dt)},children:(we,ce)=>{var Te=ad(),Dt=mn(Te);bs(Dt,{get audioUrl(){return o(Li)},get imageUrl(){return o(Oi)},onCancel:()=>qe(),onReload:()=>Mn(),onSubmit:Gt=>yo(Gt).catch(er),get codeChallenge(){return o(le)},get config(){return o(y)},get strings(){return o(Se)},get titleId(){return E}});var vn=se(Dt,2);{var zr=Gt=>{$a(Gt,{get logo(){return o(dn)},get strings(){return o(Se)}})};fe(vn,Gt=>{o(Ot)&&o(y).codeChallengeDisplay!=="standard"&&Gt(zr)})}z(we,Te)},$$slots:{default:!0}})}}),z(u,v)};fe(tc,u=>{o(Ee)||o(A)===G.EXPIRED||!c?u(nc):o(le)&&o(A)===G.CODE&&u(rc,1)})}de(pt),$n(pt,u=>$(Z,u),()=>o(Z)),be(u=>{B(pt,"data-state",o(A)),B(pt,"data-display",o(y).display||void 0),B(pt,"data-placement",u),B(pt,"data-visible",o(Lt)||void 0),B(pt,"dir",o(hn)),B(Ki,"for",o(qt)),pt.dir=pt.dir},[()=>Ui(o(y).display)]),z(e,wo);var ic=Yt(Hs);return a(),ic}Ai(["click"]);typeof window<"u"&&window.customElements&&!customElements.get("altcha-widget")&&customElements.define("altcha-widget",fn(ld,{auto:{type:"String"},challenge:{type:"String"},configuration:{type:"String"},display:{type:"String"},form:{type:"String"},language:{type:"String"},name:{type:"String"},theme:{type:"String"},type:{type:"String"},workers:{type:"Number"}},[],["configure","getConfiguration","getState","hide","log","reset","setState","show","updateUI","verify"]));const ws=`(function() {
  "use strict";
  function assertAlgorithm(algorithm, allowed) {
    if (!allowed.includes(algorithm)) {
      throw new Error(
        \`Unsupported algorithm: \${String(algorithm)}. Expected one of: \${allowed.join(", ")}.\`
      );
    }
  }
  function bufferStartsWith(buffer, prefix) {
    if (prefix.length > buffer.length) {
      return false;
    }
    for (let i = 0; i < prefix.length; i++) {
      if (buffer[i] !== prefix[i]) {
        return false;
      }
    }
    return true;
  }
  function bufferToHex(buffer) {
    return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function concatBuffers(a, b) {
    const out = new Uint8Array(a.length + b.length);
    out.set(a, 0);
    out.set(b, a.length);
    return out;
  }
  function hexToBuffer(hex) {
    if (hex.length % 2 !== 0) {
      throw new Error(\`Hex string must have an even length. Got: \${hex}\`);
    }
    if (!/^[0-9a-fA-F]*$/.test(hex)) {
      throw new Error("Hex string contains non-hex characters.");
    }
    const buffer = new Uint8Array(hex.length / 2);
    for (let i = 0; i < buffer.length; i++) {
      buffer[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
    }
    return buffer;
  }
  async function delay(ms) {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }
  function timeDuration(start) {
    return Math.floor((performance.now() - start) * 10) / 10;
  }
  var HmacAlgorithm = /* @__PURE__ */ ((HmacAlgorithm2) => {
    HmacAlgorithm2["SHA_256"] = "SHA-256";
    HmacAlgorithm2["SHA_384"] = "SHA-384";
    HmacAlgorithm2["SHA_512"] = "SHA-512";
    return HmacAlgorithm2;
  })(HmacAlgorithm || {});
  Object.values(HmacAlgorithm);
  const MAX_COUNTER = {
    string: Number.MAX_SAFE_INTEGER,
    uint32: 4294967295
  };
  function isValidCounter(n, mode) {
    return Number.isInteger(n) && n >= 0 && n <= MAX_COUNTER[mode];
  }
  class PasswordBuffer {
    constructor(nonce, mode = "uint32") {
      this.nonce = nonce;
      this.mode = mode;
      this.buffer = new Uint8Array(this.nonce.length + this.COUNTER_BYTES);
      this.buffer.set(this.nonce, 0);
      this.dataView = new DataView(this.buffer.buffer);
    }
    nonce;
    mode;
    COUNTER_BYTES = 4;
    buffer;
    dataView;
    encoder = new TextEncoder();
    /**
     * Appends the counter to the nonce buffer.
     * In 'string' mode, encodes the counter as a UTF-8 string.
     * In 'uint32' mode, writes the counter as a big-endian 32-bit integer.
     * Throws a RangeError unless the counter is an integer the mode encodes exactly.
     */
    setCounter(n) {
      if (!isValidCounter(n, this.mode)) {
        throw new RangeError(
          \`counter must be an integer from 0 to \${MAX_COUNTER[this.mode]}. Got: \${n}\`
        );
      }
      if (this.mode === "string") {
        return concatBuffers(this.nonce, this.encoder.encode(n.toString()));
      }
      this.dataView.setUint32(this.nonce.length, n, false);
      return this.buffer;
    }
  }
  function assertKeyPrefix(keyPrefix, keyLength) {
    if (typeof keyPrefix !== "string" || !/^[0-9a-fA-F]+$/.test(keyPrefix)) {
      throw new Error("keyPrefix must be a non-empty hex string.");
    }
    if (keyPrefix.length > keyLength * 2) {
      throw new Error(
        \`keyPrefix (\${keyPrefix.length} hex characters) must not be longer than the key (keyLength: \${keyLength} bytes).\`
      );
    }
  }
  async function solveChallenge(options) {
    const {
      challenge,
      controller,
      counterMode = "uint32",
      counterStart = 0,
      counterStep = 1,
      deriveKey: deriveKey2,
      timeout = 9e4
    } = options;
    const { nonce, keyLength = 32, keyPrefix, salt } = challenge.parameters;
    assertKeyPrefix(keyPrefix, keyLength);
    const nonceBuf = hexToBuffer(nonce);
    const saltBuf = hexToBuffer(salt);
    const keyPrefixHex = keyPrefix.toLowerCase();
    const keyPrefixBuf = keyPrefix.length % 2 === 0 ? hexToBuffer(keyPrefix) : null;
    const password = new PasswordBuffer(nonceBuf, counterMode);
    const start = performance.now();
    let counter = counterStart;
    let iterations = 0;
    let derivedKeyHex = "";
    let lastYield = start;
    while (true) {
      if (controller?.signal.aborted || timeout && iterations % 10 === 0 && performance.now() - start > timeout) {
        return null;
      }
      const { derivedKey } = await deriveKey2(
        challenge.parameters,
        saltBuf,
        password.setCounter(counter)
      );
      if (iterations % 10 === 0 && performance.now() - lastYield > 200) {
        await delay(0);
        lastYield = performance.now();
      }
      if (keyPrefixBuf ? bufferStartsWith(derivedKey, keyPrefixBuf) : bufferToHex(derivedKey).startsWith(keyPrefixHex)) {
        derivedKeyHex = bufferToHex(derivedKey);
        break;
      }
      counter = counter + counterStep;
      iterations = iterations + 1;
    }
    return {
      counter,
      derivedKey: derivedKeyHex,
      time: timeDuration(start)
    };
  }
  function handler(options) {
    const { deriveKey: deriveKey2 } = options;
    let controller = void 0;
    self.onmessage = async (message) => {
      const { challenge, counterMode, counterStart, counterStep, timeout, type } = message.data;
      if (type === "abort") {
        controller?.abort();
      } else if (type === "work") {
        controller = new AbortController();
        let solution;
        try {
          solution = await solveChallenge({
            challenge,
            controller,
            counterStart,
            counterStep,
            deriveKey: deriveKey2,
            counterMode,
            timeout
          });
        } catch (err) {
          return self.postMessage({ error: err });
        }
        self.postMessage(solution);
      }
    };
  }
  async function deriveKey(parameters, salt, password) {
    const { algorithm, cost, keyLength = 32 } = parameters;
    assertAlgorithm(algorithm, ["PBKDF2/SHA-256", "PBKDF2/SHA-384", "PBKDF2/SHA-512"]);
    const passwordKey = await crypto.subtle.importKey(
      "raw",
      password,
      { name: "PBKDF2" },
      false,
      ["deriveBits"]
    );
    const derivedBits = await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt,
        iterations: cost,
        hash: algorithm.slice("PBKDF2/".length)
      },
      passwordKey,
      keyLength * 8
    );
    return {
      parameters: {},
      derivedKey: new Uint8Array(derivedBits)
    };
  }
  handler({
    deriveKey
  });
})();
`,sd=()=>typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",ws],{type:"text/javascript;charset=utf-8"});function fo(e){const t=sd();let n;try{if(n=t&&(self.URL||self.webkitURL).createObjectURL(t),!n)throw"";const r=new Worker(n,{name:e==null?void 0:e.name});return r.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(n)}),r}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(ws),{name:e==null?void 0:e.name})}}const _s=`(function() {
  "use strict";
  function assertAlgorithm(algorithm, allowed) {
    if (!allowed.includes(algorithm)) {
      throw new Error(
        \`Unsupported algorithm: \${String(algorithm)}. Expected one of: \${allowed.join(", ")}.\`
      );
    }
  }
  function bufferStartsWith(buffer, prefix) {
    if (prefix.length > buffer.length) {
      return false;
    }
    for (let i = 0; i < prefix.length; i++) {
      if (buffer[i] !== prefix[i]) {
        return false;
      }
    }
    return true;
  }
  function bufferToHex(buffer) {
    return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function concatBuffers(a, b) {
    const out = new Uint8Array(a.length + b.length);
    out.set(a, 0);
    out.set(b, a.length);
    return out;
  }
  function hexToBuffer(hex) {
    if (hex.length % 2 !== 0) {
      throw new Error(\`Hex string must have an even length. Got: \${hex}\`);
    }
    if (!/^[0-9a-fA-F]*$/.test(hex)) {
      throw new Error("Hex string contains non-hex characters.");
    }
    const buffer = new Uint8Array(hex.length / 2);
    for (let i = 0; i < buffer.length; i++) {
      buffer[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
    }
    return buffer;
  }
  async function delay(ms) {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }
  function timeDuration(start) {
    return Math.floor((performance.now() - start) * 10) / 10;
  }
  var HmacAlgorithm = /* @__PURE__ */ ((HmacAlgorithm2) => {
    HmacAlgorithm2["SHA_256"] = "SHA-256";
    HmacAlgorithm2["SHA_384"] = "SHA-384";
    HmacAlgorithm2["SHA_512"] = "SHA-512";
    return HmacAlgorithm2;
  })(HmacAlgorithm || {});
  Object.values(HmacAlgorithm);
  const MAX_COUNTER = {
    string: Number.MAX_SAFE_INTEGER,
    uint32: 4294967295
  };
  function isValidCounter(n, mode) {
    return Number.isInteger(n) && n >= 0 && n <= MAX_COUNTER[mode];
  }
  class PasswordBuffer {
    constructor(nonce, mode = "uint32") {
      this.nonce = nonce;
      this.mode = mode;
      this.buffer = new Uint8Array(this.nonce.length + this.COUNTER_BYTES);
      this.buffer.set(this.nonce, 0);
      this.dataView = new DataView(this.buffer.buffer);
    }
    nonce;
    mode;
    COUNTER_BYTES = 4;
    buffer;
    dataView;
    encoder = new TextEncoder();
    /**
     * Appends the counter to the nonce buffer.
     * In 'string' mode, encodes the counter as a UTF-8 string.
     * In 'uint32' mode, writes the counter as a big-endian 32-bit integer.
     * Throws a RangeError unless the counter is an integer the mode encodes exactly.
     */
    setCounter(n) {
      if (!isValidCounter(n, this.mode)) {
        throw new RangeError(
          \`counter must be an integer from 0 to \${MAX_COUNTER[this.mode]}. Got: \${n}\`
        );
      }
      if (this.mode === "string") {
        return concatBuffers(this.nonce, this.encoder.encode(n.toString()));
      }
      this.dataView.setUint32(this.nonce.length, n, false);
      return this.buffer;
    }
  }
  function assertKeyPrefix(keyPrefix, keyLength) {
    if (typeof keyPrefix !== "string" || !/^[0-9a-fA-F]+$/.test(keyPrefix)) {
      throw new Error("keyPrefix must be a non-empty hex string.");
    }
    if (keyPrefix.length > keyLength * 2) {
      throw new Error(
        \`keyPrefix (\${keyPrefix.length} hex characters) must not be longer than the key (keyLength: \${keyLength} bytes).\`
      );
    }
  }
  async function solveChallenge(options) {
    const {
      challenge,
      controller,
      counterMode = "uint32",
      counterStart = 0,
      counterStep = 1,
      deriveKey: deriveKey2,
      timeout = 9e4
    } = options;
    const { nonce, keyLength = 32, keyPrefix, salt } = challenge.parameters;
    assertKeyPrefix(keyPrefix, keyLength);
    const nonceBuf = hexToBuffer(nonce);
    const saltBuf = hexToBuffer(salt);
    const keyPrefixHex = keyPrefix.toLowerCase();
    const keyPrefixBuf = keyPrefix.length % 2 === 0 ? hexToBuffer(keyPrefix) : null;
    const password = new PasswordBuffer(nonceBuf, counterMode);
    const start = performance.now();
    let counter = counterStart;
    let iterations = 0;
    let derivedKeyHex = "";
    let lastYield = start;
    while (true) {
      if (controller?.signal.aborted || timeout && iterations % 10 === 0 && performance.now() - start > timeout) {
        return null;
      }
      const { derivedKey } = await deriveKey2(
        challenge.parameters,
        saltBuf,
        password.setCounter(counter)
      );
      if (iterations % 10 === 0 && performance.now() - lastYield > 200) {
        await delay(0);
        lastYield = performance.now();
      }
      if (keyPrefixBuf ? bufferStartsWith(derivedKey, keyPrefixBuf) : bufferToHex(derivedKey).startsWith(keyPrefixHex)) {
        derivedKeyHex = bufferToHex(derivedKey);
        break;
      }
      counter = counter + counterStep;
      iterations = iterations + 1;
    }
    return {
      counter,
      derivedKey: derivedKeyHex,
      time: timeDuration(start)
    };
  }
  function handler(options) {
    const { deriveKey: deriveKey2 } = options;
    let controller = void 0;
    self.onmessage = async (message) => {
      const { challenge, counterMode, counterStart, counterStep, timeout, type } = message.data;
      if (type === "abort") {
        controller?.abort();
      } else if (type === "work") {
        controller = new AbortController();
        let solution;
        try {
          solution = await solveChallenge({
            challenge,
            controller,
            counterStart,
            counterStep,
            deriveKey: deriveKey2,
            counterMode,
            timeout
          });
        } catch (err) {
          return self.postMessage({ error: err });
        }
        self.postMessage(solution);
      }
    };
  }
  async function deriveKey(parameters, salt, password) {
    const { algorithm, keyLength = 32 } = parameters;
    assertAlgorithm(algorithm, ["SHA-256", "SHA-384", "SHA-512"]);
    const iterations = Math.max(1, parameters.cost);
    let derivedKey = concatBuffers(salt, password);
    for (let i = 0; i < iterations; i++) {
      derivedKey = new Uint8Array(await crypto.subtle.digest(algorithm, derivedKey));
    }
    return {
      parameters: {},
      derivedKey: derivedKey.slice(0, keyLength)
    };
  }
  handler({
    deriveKey
  });
})();
`,cd=()=>typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",_s],{type:"text/javascript;charset=utf-8"});function ho(e){const t=cd();let n;try{if(n=t&&(self.URL||self.webkitURL).createObjectURL(t),!n)throw"";const r=new Worker(n,{name:e==null?void 0:e.name});return r.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(n)}),r}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(_s),{name:e==null?void 0:e.name})}}const ud=`:root {
  --altcha-border-color: var(--altcha-color-neutral);
  --altcha-border-width: 1px;
  --altcha-border-radius: 6px;
  --altcha-color-base: light-dark(oklch(100% 0.00011 271.152), oklch(20.904% 0.00002 271.152));
  --altcha-color-base-content: light-dark(
  	oklch(20.904% 0.00002 271.152),
  	oklch(100% 0.00011 271.152)
  );
  --altcha-color-error: oklch(51.284% 0.20527 28.678);
  --altcha-color-error-content: oklch(100% 0.00011 271.152);
  --altcha-color-neutral: light-dark(oklch(83.591% 0.0001 271.152), oklch(46.04% 0.00005 271.152));
  --altcha-color-neutral-content: light-dark(
  	oklch(46.76% 0.00005 271.152),
  	oklch(100% 0.00011 271.152)
  );
  --altcha-color-primary: oklch(40.279% 0.2449 268.131);
  --altcha-color-primary-content: oklch(100% 0.00011 271.152);
  --altcha-color-success: oklch(55.748% 0.18968 142.511);
  --altcha-color-success-content: oklch(100% 0.00011 271.152);
  --altcha-checkbox-border-color: light-dark(
  	oklch(66.494% 0.00233 15.434),
  	oklch(51.028% 0.00006 271.152)
  );
  --altcha-checkbox-border-radius: 5px;
  --altcha-checkbox-border-width: var(--altcha-border-width);
  --altcha-checkbox-native-accent-color: auto;
  --altcha-checkbox-outline: 2px solid var(--altcha-checkbox-outline-color);
  --altcha-checkbox-outline-color: -webkit-focus-ring-color;
  --altcha-checkbox-outline-offset: 2px;
  --altcha-checkbox-size: 22px;
  --altcha-checkbox-transition-duration: var(--altcha-transition-duration);
  --altcha-input-background-color: var(--altcha-color-base);
  --altcha-input-border-radius: 3px;
  --altcha-input-border-width: 1px;
  --altcha-input-color: var(--altcha-color-base-content);
  --altcha-input-placeholder-color: light-dark(
  	oklch(46.76% 0.00005 271.152),
  	oklch(70% 0.00005 271.152)
  );
  --altcha-max-width: 320px;
  --altcha-padding: 0.75rem;
  --altcha-popover-arrow-size: 6px;
  --altcha-popover-color: var(--altcha-border-color);
  --altcha-shadow: drop-shadow(3px 3px 6px oklch(0% 0 0 / 0.2));
  --altcha-spinner-color: var(--altcha-color-base-content);
  --altcha-switch-background-color: var(--altcha-color-neutral);
  --altcha-switch-border-radius: 9999px;
  --altcha-switch-height: var(--altcha-checkbox-size);
  --altcha-switch-padding: 0.25rem;
  --altcha-switch-width: calc(var(--altcha-checkbox-size) * 1.75);
  --altcha-switch-toggle-border-radius: 100%;
  --altcha-switch-toggle-color: var(--altcha-color-neutral-content);
  --altcha-switch-toggle-size: calc(
  	var(--altcha-switch-height) - calc(var(--altcha-switch-padding) * 2)
  );
  --altcha-transition-duration: 0.6s;
  --altcha-z-index: 99999999;
  --altcha-z-index-popover: 999999999;
}

@supports (-moz-appearance: none) {
  :root {
    --altcha-checkbox-outline-color: var(--altcha-color-primary);
  }
}
.altcha {
  all: revert-layer;
  writing-mode: horizontal-tb;
  display: none;
  font-family: inherit;
  font-size: inherit;
  position: relative;
}
.altcha[data-visible] {
  display: block;
}
.altcha-popover, .altcha-popover * {
  all: revert-layer;
  writing-mode: horizontal-tb;
  box-sizing: border-box;
  font-family: inherit;
  font-size: inherit;
  line-height: 1.25;
}
.altcha * {
  all: revert-layer;
  box-sizing: border-box;
  font-family: inherit;
  font-size: inherit;
  line-height: 1.25;
}
.altcha a, .altcha-popover a {
  color: currentColor;
  text-decoration: none;
}
.altcha a:hover, .altcha-popover a:hover {
  color: currentColor;
}
.altcha-main {
  align-items: start;
  background-color: var(--altcha-color-base);
  border: var(--altcha-border-width, 1px) solid var(--altcha-border-color);
  border-radius: var(--altcha-border-radius, 0);
  color: var(--altcha-color-base-content);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  justify-content: space-between;
  padding: var(--altcha-padding);
  max-inline-size: var(--altcha-max-width, 100%);
}
.altcha-main > * {
  display: flex;
  inline-size: 100%;
}
.altcha-main > *:first-child {
  flex-grow: 1;
  gap: 0.5rem;
}
.altcha-checkbox-wrap {
  align-items: center;
  display: flex;
  flex-direction: row;
  flex-grow: 1;
  gap: 0.5rem;
}
.altcha-checkbox-wrap > * {
  display: flex;
}
.altcha-logo {
  opacity: 0.7;
}
.altcha-footer {
  align-items: center;
  display: flex;
  flex-grow: 1;
  gap: 0.5rem;
  justify-content: flex-end;
  font-size: 0.7rem;
  opacity: 0.7;
}
.altcha-footer p {
  margin: 0;
  padding: 0;
}
.altcha-error {
  font-size: 0.85rem;
}
.altcha-button {
  align-items: center;
  background: var(--altcha-color-primary);
  border: var(--altcha-input-border-width) solid var(--altcha-color-primary);
  border-radius: var(--altcha-input-border-radius);
  color: var(--altcha-color-primary-content);
  cursor: pointer;
  display: flex;
  font-size: 0.9rem;
  gap: 0.5rem;
  padding: 0.35rem;
}
.altcha-button:focus {
  border-color: var(--altcha-color-primary);
  outline: var(--altcha-checkbox-outline);
  outline-offset: var(--altcha-checkbox-outline-offset);
}
.altcha-button > .altcha-spinner, .altcha-button > svg {
  block-size: 20px;
  inline-size: 20px;
}
.altcha-button-secondary {
  background: transparent;
  border-color: var(--altcha-color-neutral);
  color: var(--altcha-color-neutral-content);
}
.altcha-input {
  background: var(--altcha-input-background-color);
  border: var(--altcha-input-border-width) solid var(--altcha-input-border-color, var(--altcha-checkbox-border-color));
  border-radius: var(--altcha-input-border-radius);
  color: var(--altcha-input-color);
  flex-grow: 1;
  font-size: 1rem;
  min-inline-size: 0;
  padding: 0.25rem;
  inline-size: auto;
}
.altcha-input::placeholder {
  color: var(--altcha-input-placeholder-color);
  opacity: 1;
}
.altcha-input:focus {
  border-color: var(--altcha-color-primary);
  outline: var(--altcha-checkbox-outline);
  outline-offset: var(--altcha-checkbox-outline-offset);
}
.altcha-spinner {
  animation: altcha-rotate 0.6s linear infinite;
  border-radius: 100%;
  border: var(--altcha-checkbox-border-width) solid var(--altcha-spinner-color);
  border-block-end-color: transparent;
  border-inline-end-color: transparent;
  opacity: 0.7;
}
.altcha-popover {
  background-color: var(--altcha-color-base);
  border: var(--altcha-border-width) solid var(--altcha-border-color);
  border-radius: var(--altcha-border-radius);
  color: var(--altcha-color-base-content);
  filter: var(--altcha-shadow);
  position: absolute;
  inset-inline-start: calc(var(--altcha-padding) / 2);
  max-inline-size: calc(var(--altcha-max-width) - var(--altcha-padding));
  inset-block-start: calc(var(--altcha-padding) + var(--altcha-checkbox-size) + var(--altcha-popover-arrow-size));
  z-index: var(--altcha-z-index-popover);
}
.altcha-popover-arrow {
  border: var(--altcha-popover-arrow-size) solid transparent;
  border-block-end-color: var(--altcha-popover-color);
  content: "";
  block-size: 0;
  inset-inline-start: calc(var(--altcha-checkbox-size) / 2);
  position: absolute;
  inset-block-start: calc(var(--altcha-popover-arrow-size) * -2);
  inline-size: 0;
}
.altcha-popover-content {
  max-block-size: 100dvh;
  overflow: auto;
  padding: var(--altcha-padding);
}
.altcha-popover[data-top=true][data-display=standard] {
  inset-block-end: calc(100% - (var(--altcha-padding) - var(--altcha-popover-arrow-size)));
  inset-block-start: auto;
}
.altcha-popover[data-top=true][data-display=standard] .altcha-popover-arrow {
  border-block-end-color: transparent;
  border-block-start-color: var(--altcha-popover-color);
  inset-block-end: calc(var(--altcha-popover-arrow-size) * -2);
  inset-block-start: auto;
}
.altcha-popover[data-variant=error] {
  --altcha-popover-color: var(--altcha-color-error);
  background-color: var(--altcha-color-error);
  border-color: var(--altcha-color-error);
  color: var(--altcha-color-error-content);
}
.altcha-popover[data-variant=error] .altcha-popover-content {
  padding: calc(var(--altcha-padding) / 1.5) var(--altcha-padding);
}
.altcha-popover[data-display=overlay] {
  animation: altcha-overlay-slidein 0.5s forwards;
  left: 50%;
  position: fixed;
  inset-block-start: 45%;
  transform: translate(-50%, -50%);
  inline-size: var(--altcha-max-width);
  z-index: var(--altcha-z-index);
}
.altcha-popover[data-display=bottomsheet] {
  animation: altcha-bottomsheet-slideup 0.5s forwards;
  border-end-start-radius: 0;
  border-end-end-radius: 0;
  border-block-end: 0;
  inset-block-end: -100%;
  left: 50%;
  position: fixed;
  inset-block-start: auto;
  transform: translate(-50%, 0);
  inline-size: var(--altcha-max-width);
  z-index: var(--altcha-z-index);
}
.altcha-popover[data-display=bottomsheet] .altcha-popover-content {
  padding-block-end: calc(var(--altcha-padding) * 2);
}
.altcha-popover-backdrop {
  background: var(--altcha-color-base-content);
  inset: 0;
  opacity: 0.1;
  position: fixed;
  transition: opacity 0.5s;
  z-index: var(--altcha-z-index);
}
.altcha-popover-close {
  background: none;
  border: 0;
  color: var(--altcha-color-base-content);
  cursor: pointer;
  display: inline-block;
  font-size: 1rem;
  block-size: 1.25rem;
  line-height: 0.95;
  padding: 0;
  position: absolute;
  inset-inline-end: 0;
  text-align: center;
  text-shadow: 0 0 1px var(--altcha-color-base);
  inset-block-start: -1.5rem;
  inline-size: 1.25rem;
  z-index: var(--altcha-z-index);
}
.altcha-popover-close:focus-visible {
  outline: var(--altcha-checkbox-outline);
  outline-offset: 0;
}
.altcha-popover[data-display=bottomsheet] .altcha-footer, .altcha-popover[data-display=overlay] .altcha-footer {
  align-items: center;
  justify-content: center;
  padding-block-start: 1rem;
  gap: 0.5rem;
}
.altcha-popover[data-display=bottomsheet] .altcha-footer svg, .altcha-popover[data-display=overlay] .altcha-footer svg {
  block-size: 18px;
  inline-size: 18px;
  vertical-align: middle;
}
.altcha-code-challenge > form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.altcha-code-challenge-title {
  font-weight: 600;
}
.altcha-code-challenge-image {
  background: white;
  border: var(--altcha-input-border-width) solid var(--altcha-color-neutral);
  border-radius: var(--altcha-input-border-radius);
  object-fit: contain;
  block-size: 50px;
}
.altcha-code-challenge-row {
  display: flex;
  gap: 0.5rem;
}
.altcha-code-challenge-buttons {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-block-start: var(--altcha-padding);
  justify-content: space-between;
}
.altcha-code-challenge-buttons button {
  justify-content: center;
  inline-size: 100%;
}
.altcha-popover .altcha-code-challenge-text {
  color: inherit;
  font-size: 0.85rem;
  line-height: 1.25;
  margin: 0;
  padding: 0;
}
.altcha-popover .altcha-sr-only {
  block-size: 1px;
  clip-path: inset(50%);
  inline-size: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
}
.altcha-checkbox {
  cursor: pointer;
  flex-shrink: 0;
  block-size: var(--altcha-checkbox-size);
  position: relative;
  inline-size: var(--altcha-checkbox-size);
}
.altcha-checkbox input {
  appearance: none;
  background: var(--altcha-input-background-color);
  border: var(--altcha-checkbox-border-width, 2px) solid var(--altcha-checkbox-border-color);
  border-radius: var(--altcha-checkbox-border-radius);
  cursor: pointer;
  block-size: var(--altcha-checkbox-size);
  inset-inline-start: 0;
  margin: 0;
  padding: 0;
  position: absolute;
  inset-block-start: 0;
  inline-size: var(--altcha-checkbox-size);
}
@supports (hanging-punctuation: first) and (font: -apple-system-body) and (-webkit-appearance: none) {
  .altcha-checkbox input {
    /* Safari-only: fixes focus outline (focus-visible: no ring after mouse click) */
  }
  .altcha-checkbox input:focus-visible {
    outline-width: 2px;
    outline-style: solid;
  }
}
.altcha-checkbox input:before {
  border-radius: var(--altcha-checkbox-border-radius);
  content: "";
  inline-size: 100%;
  block-size: 100%;
  background: var(--altcha-color-neutral);
  display: block;
  transform: scale(0);
}
.altcha-checkbox input:checked {
  background-color: var(--altcha-color-success);
  border-color: var(--altcha-color-success);
}
.altcha-checkbox input:checked::before {
  background-color: var(--altcha-color-success);
  opacity: 0;
  transform: scale(2.2);
  transition: all var(--altcha-checkbox-transition-duration) ease;
  transition-delay: 0.1s;
}
.altcha-checkbox svg {
  --altcha-radio-svg-size: calc(var(--altcha-checkbox-size) * 0.5);
  --altcha-radio-svg-offset: calc(var(--altcha-checkbox-size) * 0.25);
  fill: none;
  inset-inline-start: var(--altcha-radio-svg-offset);
  block-size: var(--altcha-radio-svg-size);
  opacity: 0;
  pointer-events: none;
  position: absolute;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 16px;
  stroke-dashoffset: 16px;
  inset-block-start: var(--altcha-radio-svg-offset);
  transform: translate3d(0, 0, 0);
  inline-size: var(--altcha-radio-svg-size);
}
.altcha-checkbox input:checked + svg {
  color: var(--altcha-color-success-content);
  opacity: 1;
  stroke-dashoffset: 0;
  transition: all var(--altcha-checkbox-transition-duration) ease;
  transition-delay: 0.1s;
}
.altcha-checkbox-spinner {
  display: none;
  inset-inline-start: 0;
  block-size: var(--altcha-checkbox-size);
  position: absolute;
  inset-block-start: 0;
  inline-size: var(--altcha-checkbox-size);
}
.altcha-checkbox[data-loading=true] input {
  appearance: none;
  opacity: 0;
  pointer-events: none;
}
.altcha-checkbox[data-loading=true] .altcha-checkbox-spinner {
  display: block;
}
.altcha-checkbox-native {
  flex-shrink: 0;
  block-size: var(--altcha-checkbox-size);
  position: relative;
  inline-size: var(--altcha-checkbox-size);
}
.altcha-checkbox-native input {
  accent-color: var(--altcha-checkbox-native-accent-color);
  block-size: var(--altcha-checkbox-size);
  margin: 0;
  inline-size: var(--altcha-checkbox-size);
}
.altcha-checkbox-native-spinner {
  display: none;
  inset-inline-start: 0;
  block-size: var(--altcha-checkbox-size);
  position: absolute;
  inset-block-start: 0;
  inline-size: var(--altcha-checkbox-size);
}
.altcha-checkbox-native[data-loading=true] input {
  appearance: none;
  opacity: 0;
  pointer-events: none;
}
.altcha-checkbox-native[data-loading=true] .altcha-checkbox-native-spinner {
  display: block;
}
.altcha-switch {
  align-items: center;
  border-radius: var(--altcha-switch-border-radius);
  background-color: var(--altcha-switch-background-color);
  display: flex;
  block-size: var(--altcha-switch-height);
  padding: var(--altcha-switch-padding);
  position: relative;
  inline-size: var(--altcha-switch-width);
}
.altcha-switch:focus-within {
  outline: var(--altcha-checkbox-outline);
  outline-offset: var(--altcha-checkbox-outline-offset);
}
.altcha-switch input {
  appearance: none;
  cursor: pointer;
  block-size: 100%;
  inset-inline-start: 0;
  opacity: 0;
  position: absolute;
  inset-block-start: 0;
  inline-size: 100%;
}
.altcha-switch-toggle {
  align-items: center;
  background-color: var(--altcha-switch-toggle-color);
  border-radius: var(--altcha-switch-toggle-border-radius);
  cursor: pointer;
  display: flex;
  block-size: var(--altcha-switch-toggle-size);
  justify-content: center;
  inset-inline-start: var(--altcha-switch-padding);
  pointer-events: none;
  position: absolute;
  transition: inline-size 150ms ease-out, inset-inline-start 150ms ease-out;
  inline-size: var(--altcha-switch-toggle-size);
}
.altcha-switch-spinner {
  display: none;
  block-size: var(--altcha-switch-toggle-size);
  inline-size: var(--altcha-switch-toggle-size);
}
.altcha-switch[data-loading=true] {
  pointer-events: none;
}
.altcha-switch[data-loading=true] .altcha-switch-spinner {
  display: block;
}
.altcha-switch[data-loading=true] .altcha-switch-toggle {
  background-color: transparent;
  inset-inline-start: calc(50% - var(--altcha-switch-toggle-size) / 2);
}
[data-state=verified] .altcha-switch {
  --altcha-switch-background-color: var(--altcha-color-success);
}
[data-state=verified] .altcha-switch-toggle {
  background-color: var(--altcha-color-success-content);
  inset-inline-start: calc(100% - var(--altcha-switch-height) + var(--altcha-switch-padding));
}
.altcha-floating-arrow {
  border: 6px solid transparent;
  border-block-end-color: var(--altcha-border-color);
  content: "";
  block-size: 0;
  left: 12px;
  position: absolute;
  inset-block-start: -12px;
  inline-size: 0;
}
.altcha-overlay-backdrop {
  inset: 0;
  position: fixed;
  transition: opacity var(--altcha-transition-duration);
  z-index: var(--altcha-z-index);
}
.altcha-overlay-close {
  background: none;
  border: 0;
  display: inline-block;
  color: currentColor;
  cursor: pointer;
  font-size: 1rem;
  block-size: 1rem;
  line-height: 0.85;
  padding: 0;
  position: absolute;
  inset-inline-end: 0;
  text-align: center;
  text-shadow: 0 0 1px var(--altcha-color-base);
  inset-block-start: -1.5rem;
  inline-size: 1rem;
  z-index: var(--altcha-z-index);
}
.altcha-overlay-close:focus-visible {
  outline: var(--altcha-checkbox-outline);
  outline-offset: 0;
}
.altcha[data-display=overlay] {
  animation: altcha-overlay-slidein var(--altcha-transition-duration) forwards;
  filter: var(--altcha-shadow);
  left: 50%;
  opacity: 0;
  position: fixed;
  inset-block-start: 45%;
  transform: translate(-50%, -50%);
  z-index: var(--altcha-z-index);
}
.altcha[data-display=overlay] .altcha-main {
  inline-size: var(--altcha-max-width);
}
.altcha[data-display=floating] {
  display: none;
  filter: var(--altcha-shadow);
  left: var(--altcha-floating-left, -100%);
  position: fixed;
  top: var(--altcha-floating-top, -100%);
  z-index: var(--altcha-z-index);
}
.altcha[data-display=floating] .altcha-main {
  inline-size: var(--altcha-max-width);
}
.altcha[data-display=floating][data-floating-position=top] .altcha-floating-arrow {
  border-block-end-color: transparent;
  border-block-start-color: var(--altcha-border-color);
  inset-block-end: -12px;
  inset-block-start: auto;
}
.altcha[data-display=floating][data-visible] {
  display: flex;
}
.altcha[data-display=bar] {
  inset-block-end: 0;
  filter: var(--altcha-shadow);
  inset-inline: 0;
  position: fixed;
  transform: translateY(100%);
  transition: transform var(--altcha-transition-duration), visibility var(--altcha-transition-duration);
  visibility: hidden;
  z-index: var(--altcha-z-index);
}
.altcha[data-display=bar] .altcha-main {
  align-items: center;
  border-radius: 0;
  border-block-width: var(--altcha-border-width) 0;
  border-inline-width: 0;
  flex-direction: row;
  max-inline-size: 100% !important;
}
.altcha[data-display=bar] .altcha-main > * {
  inline-size: auto;
}
.altcha[data-display=bar][data-placement=top] {
  inset-block-end: auto;
  inset-block-start: 0;
  transform: translateY(-100%);
}
.altcha[data-display=bar][data-placement=top] .altcha-main {
  border-block-width: 0 var(--altcha-border-width);
}
.altcha[data-display=bar]:not([data-state=unverified]) {
  transform: none;
  visibility: visible;
}
.altcha[data-display=invisible] {
  display: none;
}

@keyframes altcha-rotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes altcha-bottomsheet-slideup {
  100% {
    inset-block-end: 0;
  }
}
@keyframes altcha-overlay-slidein {
  100% {
    opacity: 1;
    inset-block-start: 50%;
  }
}`;Jf(ud);$altcha.algorithms.set("SHA-256",()=>new ho);$altcha.algorithms.set("SHA-384",()=>new ho);$altcha.algorithms.set("SHA-512",()=>new ho);$altcha.algorithms.set("PBKDF2/SHA-256",()=>new fo);$altcha.algorithms.set("PBKDF2/SHA-384",()=>new fo);$altcha.algorithms.set("PBKDF2/SHA-512",()=>new fo);document.addEventListener("expired",({target:e})=>{var t;(t=e.matches)!=null&&t.call(e,"altcha-widget")&&e.verify()},!0);
//# sourceMappingURL=main.js.map
