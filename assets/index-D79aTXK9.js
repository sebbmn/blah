(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=Array.isArray,t=Array.prototype.indexOf,n=Array.prototype.includes,r=Array.from,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyDescriptors,s=Object.prototype,c=Array.prototype,l=Object.getPrototypeOf,u=Object.isExtensible,d=()=>{};function f(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}var p=1024,m=2048,h=4096,g=8192,_=16384,v=32768,ee=1<<25,y=65536,b=1<<19,te=1<<25,ne=1<<21,re=1<<22,x=1<<23,ie=1<<26,ae=Symbol(`$state`),oe=Symbol(`component`),se=Symbol(`legacy props`),ce=Symbol(`attributes`),le=Symbol(`class`),ue=Symbol(`style`),de=Symbol(`text`),fe=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`),pe={},me=Symbol(`uninitialized`);function he(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}function ge(){console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}var S=!1;function _e(e){S=e}var C;function et(e){if(e===null)throw he(),pe;return C=e}function tt(){return et(ma(C))}function w(e){if(S){if(ma(C)!==null)throw he(),pe;C=e}}function nt(e=1){if(S){for(var t=e,n=C;t--;)n=ma(n);C=n}}function rt(e=!0){for(var t=0,n=C;;){if(ao(n)===8){var r=po(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=ma(n);e&&fo(n),n=i}}function it(e){if(!e||ao(e)!==8)throw he(),pe;return po(e)??``}function at(e){return e===this.v}function ot(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}function st(e){return!ot(e,this.v)}function ct(){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function lt(){throw Error(`https://svelte.dev/e/invalid_bundler_config`)}function ut(){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}var dt=!1,ft=[];function pt(){var e=ft;ft=[],function(e){for(var t=0;t<e.length;t++)e[t]()}(e)}function mt(e){if(ft.length===0&&!cr){var t=ft;queueMicrotask(()=>{t===ft&&pt()})}ft.push(e)}var ht=~(m|h|p);function gt(e,t){e.f=e.f&ht|t}function _t(e){e.f&512||e.edges===null?gt(e,p):gt(e,h)}var T=null;function en(e){T=e}function tn(e,t=!1,n){T={p:T,i:!1,c:null,e:null,s:e,x:null,r:P,l:dt&&!t?{s:null,u:null,$:[]}:null}}function nn(e){var t=T,n=t.e;if(n!==null){t.e=null;for(var r of n)os(r)}return e!==void 0&&(t.x=e),t.i=!0,T=t.p,rn(e)}function rn(e={}){return i(e,oe,{value:!0}),e}function an(){return!dt||T!==null&&T.l===null}var on=null;function sn(e){for(;e.merged!==null;)e=e.merged;return e}function cn(e){var t=2|m;return P!==null&&(P.f|=b),{ctx:T,deps:null,dv:null,edges:null,effects:null,equals:at,f:t,fn:e,reactions:null,rv:0,v:me,wv:0,parent:P,ac:null}}function ln(e){let t=cn(e);return _c(t),t}function un(e){let t=cn(e);return t.equals=st,t}function dn(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)gs(t[n])}}function fn(e){var t=P,n=e.parent;if(!cc&&n!==null&&e.v!==me&&n.f&24576)return console.warn(`https://svelte.dev/e/derived_inert`),_t(e),e.v;hc(n);try{return dn(e),iu(e)}finally{hc(t)}}function pn(e){var t=e;if(tu(t)){var n=or?.records,r=n?.get(t),i=r===void 0?null:_l(t);if(r!==void 0&&ml(r.deps,r.dv,i)){if(eu(i))return;n.delete(t),uu(t,r)}else fn(t)}}function mn(e){return e}function hn(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&gu(t)}var gn=null,_n=null,er=null,tr=null,E=null;function nr(e){E=e}function rr(e){var t=E={reverted_values:new Map(E?.reverted_values),derived_cache:new Map,parent:E};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function ir(e){for(var t=E;t!==null;t=t.parent)t.reverted_values.delete(e),t.derived_cache.clear()}var D=null,ar=null,or=null,sr=null,cr=!1,lr=null,ur=null,dr=0,fr=null,pr=0,mr=1,hr=null,gr=0,_r=[],ei=[],ti=class e{id=mr++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#e=null;#t=null;#n=new Map;#r=[];#i=null;#a=new Map;#o=[];#s=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;constructor(){_n===null?gn=_n=this:(_n.next=this,this.prev=_n),_n=this}#l(){return!1}#u(e){if(this.#s.has(e))return!0;if(this.#c.has(e))return!1;if(e.f&33554432)return!0;for(var t=this.folded.length-1;t>=0;t--){var n=this.folded[t];if(n.#s.has(e))return!0;if(n.#c.has(e))return!1}return!1}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#u(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#s.add(e),this.#c.delete(e)}unskip_effect(e){(this.#s.delete(e)||!this.#c.has(e)&&e.f&33554432)&&this.revalidate_branch(e),this.#c.add(e)}get has_skipped_branches(){return this.#s.size>0}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#u(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,h),this.revalidate_branch(t))}}#d(e){var t=[];for(let i of this.#o)if(!(i.f&24576||!(i.f&6144))){for(var n=i,r=!1;n.parent!==null;)if((n=n.parent).f&96){if(n.wv===e){r=!0;break}n.wv=e}r||t.push(n)}return this.#o=[],t}#f(){for(var e=this;e!==null;)e=e.#p()}#p(){if(er=tr=this,this.#r.length>0){for(let e of this.#r){var t=this.#n.get(e)??0;t<=1?this.#n.delete(e):this.#n.set(e,t-1)}this.#r.length=0}if(E?.derived_cache.clear(),this.started=!0,hr=this.id,this.#a.size>0){for(let[e,t]of this.#a)this.#x(e,t);this.#a.clear()}this.activate();var n=lr=[],r=[],i=ur=[];for(gr+1;this.#o.length>0;){dr++>1e3&&(this.#C(),ni());var a=++gr,o=this.#d(a);_r.push(o),ei.push(a);try{for(let e=0;e<o.length;e++){var s=o[e];s.f&16384||this.#m(s,n,r,a)}}catch(e){let t=this.#l();if(t)this.#y(r),this.#y(n),this.#y(this.#o),this.#y(i);else{for(let e of this.#o)gt(e,p);for(let e of i)gt(e,p)}this.#o=[];for(let e of o)fi(e,0);throw t||this.discard(),e}finally{_r.pop(),ei.pop()}if(this.#o.length>0){for(let e of r)this.#o.push(e);for(let e of n)this.#o.push(e);r.length=0,n.length=0}}if(er=null,i.length>0){var c=e.ensure();for(let e of i)e.f&1024||c.schedule(e,h)}if(ur=lr=null,this.merge_requests.size>0){let e=Array.from(this.merge_requests,sn).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#y(r),this.#y(n);for(var l=this,u=e.length;u--;){var d=e[u];d!==l&&(d.#_(l),l=d)}return l}}let f=this.#h();if(f)return this.#y(r),this.#y(n),f.#_(this),f;this.#S(!0),this.#b(this.#e);var m=ri,g=ii;try{ri=!0,ci(n,ci(r))}finally{ri=m,ii=g}this.#i?.resolve();var _=er;if(this.#n.size===0&&(this.#o.length===0||_!==null)&&this.#C(),_!==null&&E!==null)for(let[e,t]of E.reverted_values)_.previous.get(e)?.wv!==t.wv&&E.reverted_values.delete(e);return _}#m(e,t,n,r){e.wv=r-1;for(var i=e.first;i!==null;){var a=i.f,o=!!(a&96);if(!(o&&i.wv<r||a&139264||this.#u(i))&&i.fn!==null){o?a&64&&(i.wv=r-1):a&4?t.push(i):a&1048576?n.push(i):tu(i)&&gu(i);var s=i.first;if(s!==null){i=s;continue}}for(;i!==null;){var c=i.next;if(c!==null){i=c;break}i=i.parent}}}#h(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#g(e))return e;return null}#g(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#_(e){for(let t of e.merge_requests)this.merge_requests.add(t);e.merge_requests.clear();for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[t,n]of e.records??[])t.f&16||(this.records?.get(t),(this.records??=new Map).set(t,n),e.records?.delete(t));if(e.#r.length>0){for(let t of e.#r)this.#r.push(t);e.#r.length=0}if(e.#a.size>0){for(let[t,n]of e.#a)this.#v(t,n);e.#a.clear()}let t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#C()}#v(e,t){(t===2048||this.#a.get(e)!==2048)&&this.#a.set(e,t)}#y(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(m|h);r!==0&&(this.#v(n,n.dv===null?h:r),gt(n,p))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=li(this,e);a===void 0&&((a=o?.previous.get(e))!==void 0||e.v===me&&e.f&4194306||(a={v:e.v,wv:e.wv,e:(e.f&x)!==0,assigned:(e.f&ie)!==0}),a!==void 0&&this.previous.set(e,a)),cc?ir(e):a!==void 0&&(E?.reverted_values.set(e,a),E?.derived_cache.clear());var s={v:t,wv:n?e.wv:fl(),e:r,assigned:!!(e.f&2),async:(e.f&re)!==0};this.current.set(e,s),ri&&(ii??=new Set).add(e),D?.set(e,s),n&&ul(),ar?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&ui(e,s),n||(fr=null,pr=0,this.mark(e,m,i),fr=null,ss&&pi.size>0&&mi===0&&na())}deactivate(){er=tr=D=ar=or=null}flush(){var e=rr(this.previous);try{this.#f()}finally{dr=0,ur=lr=sr=null,E=e.parent,this.deactivate()}}discard(){this.#b(this.#t),this.#C(),this.#i?.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#e??=new Map).set(e,oi?.size?oi:null)}ondiscard(e){(this.#t??=new Map).set(e,oi?.size?oi:null)}#b(e){e!==null&&e.size!==0&&(nd(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=rr();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{E=t.parent}}}),e.clear())}settled(){return(this.#i??=f()).promise}static ensure(){if(er===null){let t=er=new e;tr===null&&mt(()=>{t.started||t.flush()})}return er}activate(){er=this,or=this,hr!==this.id&&(hr=null),D=ar=null}with_view(e){return or===this?e():di(()=>(this.activate(),e()))}get_record(e){return this.records?.get(e)}mark(e,t,n=null){var r=e.reactions;if(r!==null){var i=an(),a=r.length;if((pr+=a)>1e5&&fr===null&&(fr=new Set),fr!==null){if(fr.has(e))return;fr.add(e)}for(var o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==P){var l=(c&m)===0;if(ss&&c&131072)this.is_fork||(l&&gt(s,t),pi.add(s));else if(c&2){l&&gt(s,t);var u=s;ar?.delete(u),this.mark(u,h,n)}else if(l){var d=s;c&16&&ai!==null&&(gt(d,t),ai.add(d)),n===null?this.schedule(d,t):(gt(d,t),n.push(d))}}}}}schedule(e,t){sr=e,tr===this||!this.started&&!this.is_fork&&e===N||!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&or===null?this.#x(e,t):(e.f&2097152||(t=h),this.#v(e,t))}#x(e,t){e.f&2048||gt(e,t),this.#o.push(e)}#S(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[n,r]of t)n.f&16386||(e&&uu(n,r),fu(n))}}#C(){if(this.linked){var e=this.prev,t=this.next;e===null?gn=t:e.next=t,t===null?_n=e:t.prev=e,this.linked=!1,this.#S()}}};function ni(){try{ct()}catch(e){ts(e,sr)}}var ri=!1,ii=null,ai=null,oi=null;function si(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function ci(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!er?.is_skipped(i)&&!si(i)&&tu(i)){ai=new Set;var a=rl;if(gu(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&ec(i),ai?.size>0){var o=E;t!==null&&rr(t);var s=oi;oi=new Map(t);try{for(let e of ai){if(e.f&24576||er?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)ai.has(n)&&(ai.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||er?.is_skipped(n)||gu(n)}}}finally{oi=s,ai?.clear(),E=o}}if(rl!==a&&er!==null&&ii!==null)for(let e of ii){var c=er.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}ii?.clear()}return ai=null,t}function li(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}function ui(e,t){ul(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|x:e.f&~x,e.f&2&&(e.f|=ie,_t(e))}function di(e){var t=D,n=ar,r=or;D=ar=or=null;try{return e()}finally{D=t,ar=n,or=r}}function fi(e,t){if(!(t!==0&&e.f&32&&e.wv<t)){gt(e,p);for(var n=e.first;n!==null;)fi(n,t),n=n.next}}var pi=new Set,mi=0;function hi(e,t){return{f:0,v:e,reactions:null,equals:at,rv:0,wv:0}}function O(e,t){let n=hi(e,t);return _c(n),n}function gi(e,t=!1,n=!0){let r=hi(e);return t||(r.equals=st),dt&&n&&T!==null&&T.l!==null&&(T.l.s??=[]).push(r),r}function _i(e){N!==null&&(!pc||N.f&131072)&&an()&&N.f&4325394&&(gc===null||!gc.has(e))&&function(){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}()}function k(e,t,n=!1){return _i(e),ea(e,t,n)}function ea(e,t,n=!1){return ta(e,n?sa(t):t,ur)}function ta(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=D?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=ti.ensure();(e.f&67110914)==2050&&fn(e),a.capture(e,t,r,!1,n),an()&&P!==null&&P.f&1024&&!(P.f&96)&&(nl===null?function(e){nl=e}([e]):nl.push(e))}else cc&&ir(e);return t}function na(){di(ra)}function ra(){for(let e of pi){e.f&1024&&gt(e,h);let t;try{t=tu(e)}catch{t=!0}t&&gu(e)}pi.clear()}function ia(e){ea(e,e.v+1)}function aa(e){return(D?.get(e)??e).v}function oa(e){return((cc&&e.wv<=lc?E?.reverted_values.get(e):void 0)??D?.get(e)??e).v}function sa(t){if(typeof t!=`object`||!t||ae in t||oe in t)return t;let n=l(t);if(n!==s&&n!==c)return t;var r=new Map,i=e(t),o=O(0),u=null,d=al,f=e=>{if(al===d)return e();var t=N,n=al;mc(null),ol(d);var r=e();return mc(t),ol(n),r};i&&r.set(`length`,O(t.length,u));var p=(e,t)=>f(()=>{var e=t?.writable?t.value:me,n=O(e,u);try{n.v=sa(e)}catch{}return n});return new Proxy(t,{defineProperty(e,t,n){`value`in n&&n.configurable!==!1&&n.enumerable!==!1&&n.writable!==!1||function(){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}(),_i(o);var i=r.get(t);return i===void 0?f(()=>{var e=O(n.value,u);return r.set(t,e),e}):ea(i,n.value,!0),!0},deleteProperty(e,t){_i(o);var n=r.get(t);return n===void 0&&t in e&&(n=p(t,a(e,t)),r.set(t,n)),n!==void 0&&(ea(n,me),ia(o)),!0},get(e,n,i){if(n===ae)return t;var o=r.get(n),s=n in e;if(o===void 0&&(!s||a(e,n)?.writable)&&(o=f(()=>O(sa(s?e[n]:me),u)),r.set(n,o)),o!==void 0){var c=I(o);return c===me?void 0:c}return Reflect.get(e,n,i)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var n=Reflect.getOwnPropertyDescriptor(e,t),i=r.get(t);if(i!==void 0){var a=I(i);if(a===me)return;if(n&&`value`in n)n.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return n},has(e,t){if(t===ae)return!0;var n=r.get(t),i=n===void 0&&Reflect.has(e,t);return n!==void 0||(P!==null||N!==null)&&(!i||a(e,t)?.writable)?(n===void 0&&(n=f(()=>O(i?sa(e[t]):me,u)),r.set(t,n)),I(n)!==me):i},set(e,t,n,s){_i(o);var c=r.get(t),l=t in e;if(i&&t===`length`)for(var u=n;u<aa(c);u+=1){var d=r.get(u+``);d===void 0&&u in e&&(d=p(u+``,a(e,u)),r.set(u+``,d)),d!==void 0&&ea(d,me)}var m=a(e,t);if(c===void 0)(!l||m?.writable)&&(c=p(t,m),ea(c,sa(n)),r.set(t,c));else{l=aa(c)!==me;var h=f(()=>sa(n));ea(c,h)}if(m?.set&&m.set.call(s,n),!l){if(i&&typeof t==`string`){var g=r.get(`length`),_=Number(t);Number.isInteger(_)&&_>=aa(g)&&ea(g,_+1)}ia(o)}return!0},ownKeys(e){I(o);var t=Reflect.ownKeys(e).filter(e=>{var t=r.get(e);return t===void 0||oa(t)!==me});for(var[n,i]of r)oa(i)!==me&&!(n in e)&&t.push(n);return t},setPrototypeOf(){throw Error(`https://svelte.dev/e/state_prototype_fixed`)}})}var ca,la=lt,ua=lt;function da(){return document.createTextNode(``)}function fa(){return document.createTextNode(``)}function pa(e){return la.call(e)}function ma(e){return ua.call(e)}function A(e,t){if(!S)return pa(e);var n=pa(C);if(n===null)n=lo(C,da());else if(t&&ao(n)!==3){var r=da();return uo(n,r),et(r),r}return t&&io(n),et(n),n}function ha(e,t=!1){if(!S){var n=pa(e);return n instanceof Comment&&po(n)===``?ma(n):n}if(t){if(ao(C)!==3){var r=da();return C&&uo(C,r),et(r),r}io(C)}return C}function ga(e,t=!1){if(!S)return pa(e);var n=A(e,t);return w(e),n}function j(e,t=1,n=!1){let r=S?C:e;for(var i;t--;)i=r,r=ma(r);if(!S)return r;if(n){if(ao(r)!==3){var a=da();return r===null?i&&function(e,t){e.after(t)}(i,a):uo(r,a),et(a),a}io(r)}return et(r),r}function _a(){return oi!==null&&(P.f&v)!==0}function eo(e,t,n){return t==null||t===`http://www.w3.org/1999/xhtml`?n?document.createElement(e,{is:n}):document.createElement(e):n?document.createElementNS(t,e,{is:n}):document.createElementNS(t,e)}function to(){return document.createDocumentFragment()}function no(e=``){return document.createComment(e)}function ro(e,t,n=``){if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function io(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&ao(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function ao(e){if(e!=null)return e.nodeType}function oo(e){return e.nodeName}function so(e){return e.lastChild}function co(e){return e.parentNode}function lo(e,t){return e.appendChild(t)}function uo(e,t){e.before(t)}function fo(e){e.remove()}function po(e){return e.nodeValue}function mo(e,t){return e.getAttribute(t)}function ho(e,t){e.removeAttribute(t)}function go(e,t){return document.importNode(e,t)}function _o(e,t,n){e.classList.toggle(t,n)}function es(e){var t=P;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;ts(e,t)}function ts(e,t){if(e===pe)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}function ns(e){P===null&&(N===null&&function(e){throw Error(`https://svelte.dev/e/effect_orphan`)}(e),function(){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}()),cc&&function(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}(e)}function rs(e,t){var n=P;n!==null&&n.f&8192&&(e|=g);var r={ctx:T,deps:null,dv:null,edges:null,nodes:null,f:e|m|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:on},i=r;if(e&4)lr===null?ti.ensure().schedule(r,m):lr.push(r);else if(t!==null){try{gu(r)}catch(e){throw gs(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=y))}if(i!==null&&(i.parent=n,n!==null&&function(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}(i,n),N!==null&&N.f&2&&!(e&64))){var a=N;(a.effects??=[]).push(i)}return r}function is(e){let t=rs(8,null);return gt(t,p),t.teardown=e,t}function as(e){ns(`$effect`);var t=P.f;if(!N&&t&32&&T!==null&&!T.i){var n=T;(n.e??=[]).push(e)}else return os(e)}function os(e){return rs(4,e)}var ss=!1;function cs(e){ti.ensure();let t=rs(64|b,e);return(e={})=>new Promise(n=>{e.outro?tc(t,()=>{gs(t),n(void 0)}):(gs(t),n(void 0))})}function ls(e,t=0){return rs(8|t,e)}function M(e,t=[],n=[],r=[]){(function(e,t,n,r){r(t.map(an()?cn:un))})(r,t,n,t=>{rs(8,()=>{e(...t.map(I))})})}function us(e,t=0){return rs(16|t,e)}function ds(e){return rs(32|b,e)}function fs(e){var t=e.teardown;if(t!==null){e.teardown=null;let n=cc,r=lc,i=E,a=N;uc(!0),mc(null);try{t.call(null)}catch(t){ts(t,e.parent)}finally{uc(n,r),nr(i),mc(a)}}}function ps(e,t=!1,n=null){var r=n===null?e.first:n.next;for(n===null&&(e.first=e.last=null);r!==null;){var i=r.next;r.f&64?(n!==null&&ec(r),hs(r)):gs(r,t),r=i}}function ms(e){for(var t=e.first;t!==null;){var n=t.next;t.f&64?(ec(t),hs(t)):t.f&32||gs(t),t=n}}function hs(e){e.parent=e.prev=e.next=null,function(e){for(let t=ei.length-1;t>=0;t--)e.wv>=ei[t]&&_r[t].push(e)}(e)}function gs(e,t=!0){var n=!1;try{(t||e.f&262144)&&e.nodes!==null&&e.nodes.end!==null&&(_s(e.nodes.start,e.nodes.end),n=!0),e.f|=ee,ps(e,t&&!n),hu(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();fs(e)}finally{}e.f^=ee,e.f|=_;var i=e.parent;i!==null&&i.first!==null&&ec(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function _s(e,t){for(;e!==null;){var n=e===t?null:ma(e);fo(e),e=n}}function ec(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function tc(e,t,n=!0){var r=[];e.f|=256,nc(e,r,!0);var i=()=>{n&&gs(e),t&&t()},a=r.length;if(a>0){var o=E,s=()=>{if(!--a){var e=E;try{o&&(o.derived_cache.clear(),nr(o)),i()}finally{o&&nr(e)}}};for(var c of r)c.out(s)}else i()}function nc(e,t,n){if(!(e.f&8192)){e.f^=g;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&33554496)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);nc(i,t,o?n:!1)}i=a}}}function rc(e){if(e.f&8448){var t=(e.f&te)===0;t&&(e.f&=-257),ic(e,!0,t)}}function ic(e,t,n){e.f&=~g,e.f&1024||ti.ensure().schedule(e,h);for(var r=e.first;r!==null;){var i=r.next,a=!!(r.f&65536)||!!(r.f&32);r.f&33554752||ic(r,a?t:!1,n),r=i}var o=e.nodes&&e.nodes.t;if(n&&o!==null)for(let e of o)(e.is_global||t)&&e.in()}function ac(e,t){if(e.nodes)try{for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:ma(n);lo(t,n),n=i}}finally{}}var oc=null;function sc(e){var t=N,n=P;mc(null),hc(null);try{return e()}finally{mc(t),hc(n)}}var cc=!1,lc=0;function uc(e,t=rl){cc=e,lc=t}var dc={v:void 0,wv:0,e:!1,assigned:!1},N=null,fc=null,pc=!1;function mc(e){N=e}var P=null;function hc(e){P=e}var gc=null;function _c(e){N!==null&&(N.f&2097152||N.f&2)&&(gc??=new Set).add(e)}var F=null,el=0,tl=null,nl=null,rl=1,il=0,al=il;function ol(e){al=e}var sl=0,cl=null,ll=0;function ul(){sl!==0&&(cl?.clear(),ll++)}function dl(){sl=0,cl=null}function fl(e=!1){return e||ul(),++rl}function pl(e){return D===null?(pn(e),e.wv):e.f&2?mn(e).wv:(D.get(e)??e).wv}function ml(e,t,n=null){if(e!==null){sl!==0&&D!==null&&(sl+=t.length)>1e5&&(cl??=new Map);for(var r=0;r<t.length;r++){var i=pl(e[r]);if(eu(n))return!0;if(i!==t[r])return!1}}return!0}function hl(e,t,n=null,r=null){if(e!==null)for(var i=0;i<e.length;i++){if(eu(n))return!1;var a=e[i];if(a.f&2){var o=a;if(D===null?pn(a):o=mn(a),eu(n))return!1;if(o.wv>t){if(o===a?a.f&67108864:!(`dv`in o))return!0;if(r===null)r=new Set;else if(r.has(o))continue;if(hl(o.deps,t,n,r))return!0;r.add(o)}}else if(pl(a)>t)return!0}return!1}function gl(e){return!!(e.f&4194320)&&or?.get_record(e)||e}function _l(e){var t=e.f&2?e.parent:e;return eu(t)?null:t}function eu(e){return e!==null&&!!(e.f&16384)}function tu(e){var t=e.f;if(!(t&6144))return!1;if((t&67110912)==2048)return!0;var n=_l(e);if(t&67108864){if(hl(e.deps,e.wv,n))return!0}else{var r=gl(e),i=r.deps,a=r.dv;if(a===null)return!0;if(D===null){var o=sl!==0,s=ll;if(o&&(sl+=a.length)>1e5&&(cl??=new Map,!(t&512)&&cl.get(e)===null))return!1;if(!ml(i,a,n))return!0;o&&(t&514)==2&&s===ll&&!eu(n)&&cl?.set(e,null)}else if(!ml(i,a,n))return!0}return eu(n)||t&512&&gt(e,p),!1}function nu(e,t,n){var r=e.reactions;if(r!==null&&!(gc!==null&&gc.has(e)))for(var i=n===void 0?m:h,a=0;a<r.length;a++){var o=r[a];if(o.f&2){var s=o;if((n??=new Set).has(s))continue;n.add(s),nu(s,t,n)}else t===o&&ti.ensure().schedule(t,i)}}var ru=null;function iu(e){var t=F,n=el,r=tl,i=nl,a=N,o=fc,s=gc,c=T,l=pc,u=al,d=e.f;F=null,el=0,nl=tl=null,N=d&96?null:e,gc=null,fc=e,en(e.ctx),pc=!1,al=++il;var f=ru;ru=null;try{e.f|=ne;var p=(0,e.fn)();if(e.f|=v,au(e,d,p,!1),an()&&nl!==null&&!pc&&(F!==null||el>0)&&!(e.f&6146))for(var m=0;m<nl.length;m++)nu(nl[m],e);return a!==null&&a!==e&&nl!==null&&(i===null?i=nl:i.push(...nl)),p}catch(t){var h=t;try{h=es(t)}finally{au(e,d,h,h===t)}return h}finally{if(ru?.signal,o!==null&&o!==e){if(il++,o.deps!==null)for(let e=0;e<n;e+=1)o.deps[e].rv=il;if(t!==null)for(let e of t)e.rv=il}e.f^=ne,F=t,el=n,tl=r,nl=i,N=a,fc=o,gc=s,en(c),pc=l,al=u,ru=f}}function au(e,t,n,r){var i=e.deps,a=el+(F===null?0:F.length),o=e.dv;if(!(e.f&16384)){if(t&2&&cc){for(var s=0,c=0;c<a;c++){var l=c<el?i[c]:F[c-el];s=Math.max(s,td(l))}dc={v:n,wv:s,e:r,assigned:(t&ie)!==0}}else if(t&2&&D===null&&gn!==null&&gn.next!==null&&cu(e,t),F===null&&D===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var u=0;u<a;u++)o[u]=i[u].wv;o.length!==a&&(o.length=a),t&2&&ou(e,n,r)}else su(e,t,a,n,r)}}function ou(e,t,n){var r=e.f&~ie;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=fl(!0),r=n?r|x:r&~x),e.f=r,_t(e)}function su(e,t,r,i,a){var o=!(t&4194304)&&(t&32784)!=32784?!1:or!==null&&or===er;if(D!==null&&t&2){var s=D.get(e);s!==void 0&&s.wv!==e.wv&&(o=!0)}var c=e.deps,l=c;(F!==null||el!==c?.length)&&(l=el===0?F:c.slice(0,el).concat(F??[]));for(var u=!o&&D===null&&e.dv!==null?e.dv:[],d=0;d<r;d++){var f=l[d];u[d]=lu(f),D!==null&&t&2&&(u[d]!==f.wv||(f.f&1026)==2)&&(o=!0)}u.length!==r&&(u.length=r),!o&&D!==null&&t&2&&cu(e,t);var p=o||du(e),m=N!==null&&!pc&&!!(e.f&512),h=e.edges;if(o&&h!==null){if(F!==null){e.edges=h=h.slice();for(f of F)n.call(h,f)||(h.push(f),m&&(f.reactions??=[]).push(e))}}else if(!p&&h===c){if(h!==null)for(d=el;d<h.length;d++)mu(e,h[d]);if(m&&F!==null)for(f of F)(f.reactions??=[]).push(e);e.edges=l}else{var g=new Set(l);if(p)for(var _=gn;_!==null;_=_.next)for(f of _.records?.get(e)?.deps??[])g.add(f);var v=p?Array.from(g):l;for(f of h??[])g.delete(f)||mu(e,f);if(m)for(f of g)(f.reactions??=[]).push(e);e.edges=v}if(o){var ee=or;(ee.records??=new Map).set(e,t&2?{deps:l,dv:u,v:i,e:a,wv:function(e,t,n,r){return e.wv}(e,ee,i,a),ac:ru}:{deps:l,dv:u,ac:ru})}else e.deps=l,e.dv=u,t&2&&(ou(e,i,a),or?.records?.delete(e))}function cu(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864))for(var r,i=gn;i!==null;i=i.next)i!==or&&!i.records?.has(e)&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&x)!==0},(i.records??=new Map).set(e,r))}function lu(e){if(D===null)return e.wv;if(e.f&2){var t=ar.get(e);return t===void 0?tl?.get(e)??-1:t.wv}return(D.get(e)??e).wv}function uu(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|x:n.f&~x)&~ie,_t(n)}e.ac=t.ac??null,t.ac=null}function du(e){for(var t=gn;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function fu(e){var t=e.edges,r=e.deps;if(!(t===r||du(e))){for(var i of t)r!==null&&n.call(r,i)||mu(e,i);e.edges=r}}function pu(e,t){var r=e.reactions??=[];n.call(r,t)||r.push(t)}function mu(e,r){let i=r.reactions;if(i!==null){var a=t.call(i,e);if(a!==-1){var o=i.length-1;o===0?i=r.reactions=null:(i[a]=i[o],i.pop())}}if(i===null&&r.f&2&&(F===null||!n.call(F,r))){var s=r;s.f&512&&(s.f^=512,ar?.delete(s)),s.v!==me&&_t(s),function(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&0x8000000)&&(t.teardown?.(),t.fn!==null&&(t.teardown=d),hu(t),ps(t))}(s),hu(s)}}function hu(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)mu(e,t[n])}function gu(e){var t=e.f;if(!(t&16384)){gt(e,p);var n=P;P=e;try{if(t&16777232?ms(e):ps(e),fs(e),e.f&16384)return;var r=iu(e);e.teardown=typeof r==`function`?r:null,t&96||(e.wv=rl)}finally{P=n}}}function I(e){var t=e.f,r=!!(t&2),i=!1;oc?.add(e);var a=null;if(N!==null&&!pc&&!(P!==null&&P.f&16384)&&(gc===null||!gc.has(e))){i=r&&!(e.f&512)&&!!(N.f&512);var o=N.deps;if(N.f&2097152)e.rv<il&&(e.rv=il,F===null&&o!==null&&o[el]===e?el++:F===null?F=[e]:F.push(e));else{a=N;var s=N.edges;s!==null&&n.call(s,e)||(N.edges=s===null?[e]:[...s,e]),pu(e,N)}}if(cc){var c=ed(e);if(c!==void 0){if(c.e)throw c.v;return c.v}}var l;if(r){var u=e,d=(u.f&v)===0;if(i&&(u.f|=512),!(t&512)&&!d&&sl===0){sl=1;try{D===null?pn(u):l=mn(u)}finally{dl()}}else D===null?pn(u):l=mn(u);if(l!==void 0&&!(u.f&512)&&N!==null&&!pc&&N.f&2097152){var f=(tl??=new Map).get(u);tl.set(u,f===void 0||f===l.wv?l.wv:-1)}i&&!d&&(hn(u),_u(u))}else D!==null&&(l=D.get(e));if(a!==null&&function(e,t,r){var i=gl(e),a=i.deps;i.dv===null||a!==null&&n.call(a,t)||(i.deps=a===null?[t]:[...a,t],i.dv.push(r))}(a,e,l===void 0?e.wv:l.wv),l!==void 0&&l!==e){if(l.e)throw l.v;return l.v}if(e.f&8388608)throw e.v;return e.v}function _u(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)pu(t,e),t.f&2&&!(t.f&512)&&(hn(t),_u(t))}function ed(e){var t=e.wv>lc?void 0:E?.reverted_values.get(e);if(!(e.f&2))return t;var n=e,r=(E??rr()).derived_cache,i=r.get(n);if(i!==void 0)return i;var a=t??D?.get(n),o=a===void 0?(n.f&ie)!==0:a.assigned,s=a===void 0&&!o?n.dv:null,c=n.deps??[],l=o||s!==null,u=s?.length??c.length;a??={v:n.v,wv:n.wv,e:(n.f&x)!==0,assigned:(n.f&ie)!==0};for(var d=0;l&&d<u;d++){var f=td(c[d]);l=s===null?f<=a.wv:f===s[d]}return l?i=a:(fn(n),i=dc,a.wv<i.wv&&!a.e&&!i.e&&n.equals.call(a,i.v)&&(i.wv=a.wv)),r.set(n,i),i}function td(e){return(ed(e)??D?.get(e)??e).wv}function nd(e){var t=pc;try{return pc=!0,e()}finally{pc=t}}[...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`)];var rd=[`touchstart`,`touchmove`];function id(e){return rd.includes(e)}var ad=Symbol(`events`),od=Symbol(`propagation stopped at`),sd=new Set,cd=new Set;function ld(e){if(!S)return;ho(e,`onload`),ho(e,`onerror`);let t=e.__e;t!==void 0&&(e.__e=void 0,queueMicrotask(()=>{e.isConnected&&function(e,t){return e.dispatchEvent(t)}(e,t)}))}function ud(e,t,n,r={}){var i=on!=null;function a(...e){if(i)return sc(()=>n?.apply(this,e));var a=e[0];if(r.capture||_d.call(t,a),r.capture||a[od]!==t)return sc(()=>n?.call(this,a))}return function(e,t,n,r){e.addEventListener(t,n,r)}(t,e,a,r),a}function dd(e,t,n,r,i){var a={capture:r,passive:i},o=ud(e,t,n,a);on==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&is(()=>{{let n=t,r=e,i=o,s=a;n.removeEventListener(r,i,s)}})}function L(e,t,n){(t[ad]??={})[e]=n}function fd(e){for(var t=0;t<e.length;t++)sd.add(e[t]);for(var n of cd)n(e)}var pd=new Map;function md(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=id(i);for(let t of[e,document]){var o=pd.get(t);o===void 0&&(o=new Map,pd.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,_d,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(r(sd)),cd.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=pd.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,_d),i.delete(r),i.size===0&&pd.delete(t)):i.set(r,a)}cd.delete(n)}}var hd=null,gd=!1;function _d(e){var t=this,n=e.cancelBubble;if(!(n&&e[od]===t)){n||delete e[od];var r=t.ownerDocument,a=e.type,o=e.composedPath?.()||[],s=o[0]||e.target;hd=e,gd||(gd=!0,setTimeout(()=>{gd=!1,hd=null}));var c=0,l=hd===e&&e[ad];if(l){var u=o.indexOf(l);if(u!==-1&&(t===document||t===window)){e[ad]=t;return}var d=o.indexOf(t);if(d===-1)return;u<=d&&(c=u)}if((s=o[c]||e.target)!==t){i(e,`currentTarget`,{configurable:!0,get(){return s||r}});var f=N,p=P;mc(null),hc(null);try{for(var m,h=[];s!==null&&s!==t;){try{var g=s[ad]?.[a];g==null||s.disabled&&e.target!==s||g.call(s,e)}catch(e){m?h.push(e):m=e}if(e.cancelBubble){n||(e[od]=t);break}c++,s=c<o.length?o[c]:null}if(m){for(let e of h)queueMicrotask(()=>{throw e});throw m}}finally{s=null,e[ad]=t,delete e.currentTarget,mc(f),hc(p)}}}}var ef=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function tf(e){var t,n=eo(`template`);return function(e,t){e.innerHTML=t}(n,(t=e.replaceAll(`<!>`,`<!---->`),ef?.createHTML(t)??t)),n.content}function nf(e,t){var n=P;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function R(e,t){var n=!!(t&1),r,i=!e.startsWith(`<!>`);return()=>{if(S)return nf(C,null),C;r===void 0&&(r=tf(i?e:`<!>`+e),n||(r=pa(r)));var t=go(r,!0);return n?nf(pa(t),so(t)):nf(t,t),t}}function rf(e,t,n=`svg`){var r=!e.startsWith(`<!>`),i=!!(t&1),a=`<${n}>${r?e:`<!>`+e}</${n}>`,o;return()=>{if(S)return nf(C,null),C;if(!o){var e=pa(tf(a));if(i)for(o=to();pa(e);)lo(o,pa(e));else o=pa(e)}var t=go(o,!0);return i?nf(pa(t),so(t)):nf(t,t),t}}function af(e,t){return rf(e,t,`svg`)}function of(){if(S)return nf(C,null),C;var e=to(),t=no(``),n=fa();return lo(e,t),lo(e,n),nf(t,n),e}function z(e,t){if(S){var n=P;n.f&32768&&n.nodes.end!==null||(n.nodes.end=C),tt()}else e!==null&&uo(e,t)}var sf=y|b,cf=class{parent;is_pending=!1;transform_error;#e;#t=S?C:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;local_pending_count=0;#l=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=P;t.b=this,t.f|=128,n(e)},this.parent=P.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=us(()=>{if(S){let e=it(this.#t);if(tt(),e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#d(t)}else this.#u()}else this.#m()},sf),S&&(this.#e=C)}#u(){var e=S;try{this.#a=ds(()=>this.#r(this.#e))}catch(t){e&&_e(!0),this.error(t)}}#d(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#f(e);mt(r),t&&(this.#s=ds(()=>{t(this.#e,()=>e,()=>n)}))}#f(e){var t=!1,n=!1;let r=()=>{this.#p()||(t?ge():(t=!0,n&&ut(),this.#s!==null&&tc(this.#s,()=>{this.#s=null}),this.#h(()=>{this.#m()})))};return{reset:r,invoke_onerror:()=>{if(!this.#p())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){ts(e,this.#i&&this.#i.parent)}}}}#p(){return(this.#i.f&(_|ee))!==0}#m(){try{this.local_pending_count=0,this.#a=ds(()=>{this.#r(this.#e)}),ti.ensure()}catch(e){this.error(e)}}defer_effect(e){this.#l.push(e)}#h(e){var t=P,n=N,r=T;hc(this.#i),mc(this.#i),en(this.#i.ctx);try{return ti.ensure().with_view(e)}finally{hc(t),mc(n),en(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){if(this.is_pending=!1,this.#o&&tc(this.#o,()=>{this.#o=null}),this.#c)try{uo(this.#e,this.#c),this.#c=null}finally{}}queue_effects(e){for(let t of this.#l)gt(t,m),e.push(t);this.#l.length=0}update_effect_pending(e){}error(e){throw e}};function lf(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[de]??=po(e))&&(e[de]=n,function(e,t){e.nodeValue=t}(e,`${n}`))}function uf(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=cs(()=>{var o=n??lo(t,fa());new cf(o,{pending:()=>{}},t=>{tn({});var n=T;if(a&&(n.c=a),i&&(r.$$events=i),S&&nf(t,null),l=e(t,r)||rn(),S&&(P.nodes.end=C,C===null||ao(C)!==8||po(C)!==`]`))throw he(),pe;nn()},s);var u=c?null:md(t);return()=>{if(u?.(),o!==n){var e=co(o);e&&function(e,t){return e.removeChild(t)}(e,o)}}});return df.set(l,u),l}var df=new WeakMap,ff=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=on}#o=e=>{if(this.#e.has(e))try{var t=this.#e.get(e),n=this.#t.get(t);if(n)rc(n),this.#r.delete(t);else{var r=this.#n.get(t);r&&(this.#t.set(t,r.effect),this.#n.delete(t),fo(so(r.fragment)),uo(this.anchor,r.fragment),n=r.effect,n.f&=~te,rc(n))}this.#s(e);for(let[e,r]of this.#t){if(e===t||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var t=to();ac(r,t),r.f|=te,rc(r),lo(t,fa()),this.#n.set(e,{effect:r,fragment:t})}else gs(r);this.#r.delete(e),this.#t.delete(e)};this.#i||!n?(this.#r.add(e),tc(r,i,!1)):i()}}finally{}};#s=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(gs(n.effect),this.#n.delete(e))};ensure(e,t){var n=er,r=_a();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=to(),a=fa();lo(i,a);var o=ds(()=>t(a));o.f|=te,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,ds(()=>t(this.anchor)))}if(this.#e.set(n,e),S&&(this.anchor=C),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);n.oncommit(this.#o),n.ondiscard(this.#s)}else if(this.#o(n),n!==null&&n.has_skipped_branches){var s=this.#t.get(e);s!==void 0&&n.unskip_effect(s)}}};function pf(e,t,n=!1){var r;S&&(r=C,tt());var i=new ff(e);function a(e,t){if(S){var n=it(r);if(e!==parseInt(n.substring(1))){var a=rt();et(a),i.anchor=a,_e(!1),i.ensure(e,t),_e(!0);return}}i.ensure(e,t)}us(()=>{var e=!1;t((t,n=0)=>{e=!0,a(n,t)}),e||a(-1,null)},n?y:0)}function mf(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=mf(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function hf(e){return typeof e==`object`?function(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=mf(e))&&(r&&(r+=` `),r+=t);return r}(e):e??``}var gf=[...` 	
\r\f\xA0\v﻿`];function _f(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n){for(var i of Object.keys(n))if(n[i])r=r?r+` `+i:i;else if(r.length)for(var a=i.length,o=0;(o=r.indexOf(i,o))>=0;){var s=o+a;(o===0||gf.includes(r[o-1]))&&(s===r.length||gf.includes(r[s]))?r=(o===0?``:r.substring(0,o))+r.substring(s+1):o=s}}return r===``?null:r}function ep(e,t,n){for(var i=[],a=t.length,o,s=0;s<a;s++){let n=t[s];tc(n,()=>{if(o){if(o.pending.delete(n),o.done.add(n),o.pending.size===0){var t=e.outrogroups;np(e,r(o.done)),t.delete(o),t.size===0&&(e.outrogroups=null)}}else i.push(n)},!1)}if(i.length===a){var c=n!==null&&e.pending.size===0;if(c){var l=n,u=co(l);(function(e){e.textContent=``})(u),lo(u,l),e.items.clear()}np(e,t,!c)}else{o={pending:new Set(t),done:new Set(i)};for(let e of i)o.pending.delete(e);(e.outrogroups??=new Set).add(o)}}function tp(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function np(e,t,n=!0){for(var r=e.pending.size>0?tp(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=te,ac(a,to()),rc(a),a!==e.effect.last&&(fp(e,a.prev,a.next),fp(e,e.effect.last,a),fp(e,a,null))):gs(t[i],n)}}function rp(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}var ip=new WeakMap,ap={};function op(){var e=ip.get(on??ap);if(e)return e;var t=fa();return ip.set(on??ap,t),t}function sp(t,n,i,a,o,s=null){var c=t,l=new Map;if(n&4){var u=t;c=S?et(pa(u)):lo(u,fa())}S&&tt();var d=null,f=un(()=>{var t=i();return e(t)?t:t==null?[]:r(t)}),p=new Map,m=0;function h(e){if(!(v.effect.f&16384)){try{if(v.pending.delete(e),m===1)return;var t=I(f);v.fallback=d,lp(v,t,c,n,a),d!==null&&(t.length===0?d.f&33554432?(d.f^=te,dp(d,null,c)):rc(d):tc(d,()=>{d=null}))}finally{}_()}}function g(e){v.pending.delete(e),v.effect.f&16384||_()}function _(){for(var e,t=v.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==d){if(!(t.f&33554432))break;!(e??=tp(v)).has(t)&&!rp(v,t)&&gs(t)}t=n}}var v={effect:us(()=>{var e=++m===1,t=I(f),r=t.length;let u=!1;S&&it(c)===`[!`!=(r===0)&&(c=rt(),et(c),_e(!1),u=!0);for(var _=new Set,v=er,ee=_a()||!1,y=0;y<r;y+=1){S&&ao(C)===8&&po(C)===`]`&&(c=C,u=!0,_e(!1));var b=t[y],ne=a(b,y),re=e?null:l.get(ne);re?(re.v&&ta(re.v,b),re.i&&ta(re.i,y),ee&&v.unskip_effect(re.e)):(re=up(l,e?c:op(),b,ne,y,o,n,i),e||(re.e.f|=te),ee&&v.unskip_new_effect(re.e),l.set(ne,re)),_.add(ne)}if(r===0&&s&&!d&&(e?d=ds(()=>s(c)):(d=ds(()=>s(op())),d.f|=te,ee&&v.unskip_new_effect(d))),ee&&d!==null&&(r===0?v.unskip_effect(d):v.skip_effect(d)),r>_.size&&function(e,t,n){throw Error(`https://svelte.dev/e/each_key_duplicate`)}(``,``,``),S&&r>0&&et(rt()),!e||ee){if(p.set(v,_),ee){if(l.size!==_.size)for(let[e,t]of l)_.has(e)||v.skip_effect(t.e);v.oncommit(h),v.ondiscard(g)}else if(h(v),v!==null&&v.has_skipped_branches){for(let e of _){var x=l.get(e);x!==void 0&&v.unskip_effect(x.e)}r===0&&d!==null&&v.unskip_effect(d)}}u&&_e(!0),I(f)}),flags:n,items:l,pending:p,outrogroups:null,fallback:d};S&&(c=C)}function cp(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function lp(e,t,n,i,a){var o=!!(i&8),s=t.length,c=e.items,l=cp(e.effect.first),u,d=null,f,p=[],m=[],h,g,_,v;if(o)for(v=0;v<s;v+=1)h=t[v],g=a(h,v),(_=c.get(g).e).f&33554432||(_.nodes?.a?.measure(),(f??=new Set).add(_));for(v=0;v<s;v+=1){if(h=t[v],g=a(h,v),_=c.get(g).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(_),t.done.delete(_);if(_.f&8192&&(rc(_),o&&(_.nodes?.a?.unfix(),(f??=new Set).delete(_))),_.f&33554432){if(_.f^=te,o&&_.nodes?.a?.unfix(),_===l)dp(_,null,n),rc(_);else{var ee=d?d.next:l;_===e.effect.last&&(e.effect.last=_.prev),_.prev&&(_.prev.next=_.next),_.next&&(_.next.prev=_.prev),fp(e,d,_),fp(e,_,ee),dp(_,ee,n),rc(_),d=_,p=[],m=[],l=cp(d.next);continue}}if(_!==l){if(u!==void 0&&u.has(_)){if(p.length<m.length){var y=m[0],b;d=y.prev;var ne=p[0],re=p[p.length-1];for(b=0;b<p.length;b+=1)dp(p[b],y,n);for(b=0;b<m.length;b+=1)u.delete(m[b]);fp(e,ne.prev,re.next),fp(e,d,ne),fp(e,re,y),l=y,d=re,--v,p=[],m=[]}else u.delete(_),dp(_,l,n),fp(e,_.prev,_.next),fp(e,_,d===null?e.effect.first:d.next),fp(e,d,_),d=_;continue}for(p=[],m=[];l!==null&&l!==_;)(u??=new Set).add(l),m.push(l),l=cp(l.next);if(l===null)continue}_.f&33554432||p.push(_),d=_,l=cp(_.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(np(e,r(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||u!==void 0){var x=[];if(u!==void 0)for(_ of u)_.f&8192||x.push(_);for(;l!==null;)!(l.f&33562624)&&l!==e.fallback&&x.push(l),l=cp(l.next);var ie=x.length;if(ie>0){var ae=i&4&&s===0?n:null;if(o){for(v=0;v<ie;v+=1){var oe=x[v].nodes?.a;oe?.measure(),oe?.capture_size()}for(v=0;v<ie;v+=1)x[v].nodes?.a?.set_position();for(v=0;v<ie;v+=1)x[v].nodes?.a?.set_transform()}ep(e,x,ae)}}o&&mt(()=>{if(f!==void 0)for(_ of f)_.nodes?.a?.apply()})}function up(e,t,n,r,i,a,o,s){var c=o&1?o&16?hi(n):gi(n,!1,!1):null,l=o&2?hi(i):null;return{v:c,i:l,e:ds(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function dp(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&33554432)?t.nodes.start:n;r!==null;){var o=ma(r);if(uo(a,r),r===i)return;r=o}}function fp(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function B(e,t,n,r,i,a){var o=e[le];if(S||o!==n||o===void 0){var s=_f(n,r,a);S&&s===mo(e,`class`)||(s==null?ho(e,`class`):t?e.className=s:ro(e,`class`,s)),e[le]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&_o(e,c,l)}return a}var pp=Symbol(`is custom element`),mp=Symbol(`is html`),hp=fe?`link`:`LINK`;function gp(e,t,n,r){var i=e,a=i[ce]??={[pp]:oo(i).includes(`-`),[mp]:on==null&&i.namespaceURI===`http://www.w3.org/1999/xhtml`};if(!(S&&(a[t]=mo(e,t),t===`src`||t===`srcset`||t===`href`&&oo(e)===hp))){var o=a[t];o!==(a[t]=n)&&(n==null?ho(e,t):typeof n!=`string`&&em(e).has(t)?e[t]=n:(!S||typeof n!=`number`&&typeof n!=`boolean`||o!==String(n))&&ro(e,t,n))}}function V(e,t,n){var r=N,i=P;let a=S;S&&_e(!1),mc(null),hc(null);try{t!==`style`&&(_p.has(mo(e,`is`)||oo(e))||!customElements||customElements.get(mo(e,`is`)||oo(e).toLowerCase())?em(e).has(t):n&&typeof n==`object`)?e[t]=n:gp(e,t,n==null?n:String(n))}finally{mc(r),hc(i),a&&_e(!0)}}var _p=new Map;function em(e){var t=mo(e,`is`),n=t||oo(e),r=_p.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||_p.set(n,r);for(var i,a=e,s=Element.prototype;s!==a;){for(var c in i=o(a))i[c].set&&c!==`innerHTML`&&c!==`textContent`&&c!==`innerText`&&r.add(c);a=l(a)}return r}function tm(e,t){return e===t||e?.[ae]===t}function nm(e=rn(),t,n,r){var i=T.r,a=P;return function(e){return rs(4,e)}(()=>{var o,s;return ls(()=>{o=s,s=r?.()||[],nd(()=>{tm(n(...s),e)||(t(e,...s),o&&tm(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&tm(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}function rm(e,t,n){if(e==null)return t(void 0),n&&n(void 0),d;let r=nd(()=>e.subscribe(t,n));return r.unsubscribe?()=>r.unsubscribe():r}var im=[];function am(e,t=d){let n=null,r=new Set;function i(t){if(ot(e,t)&&(e=t,n)){let t=!im.length;for(let t of r)t[1](),im.push(t,e);if(t){for(let e=0;e<im.length;e+=2)im[e][0](im[e+1]);im.length=0}}}function a(t){i(t(e))}return{set:i,update:a,subscribe:function(o,s=d){let c=[o,s];return r.add(c),r.size===1&&(n=t(i,a)||d),o(e),()=>{r.delete(c),r.size===0&&n&&(n(),n=null)}}}}function om(e){let t;return rm(e,e=>t=e)(),t}var sm=!1,cm=Symbol(`unmounted`);function lm(e,t,n){let r=n[t]??={store:null,source:gi(void 0),unsubscribe:d};if(r.store!==e&&!(cm in n)){if(r.unsubscribe(),r.store=e??null,e==null)r.source.v=void 0,r.unsubscribe=d;else{var i=!0;r.unsubscribe=rm(e,e=>{i?r.source.v=e:k(r.source,e)}),i=!1}}return e&&cm in n?om(e):I(r.source)}function um(){let e={};return[e,function(){is(()=>{for(var t in e)e[t].unsubscribe();i(e,cm,{enumerable:!1,value:!0})})}]}function dm(e){var t=sm;try{return sm=!1,[e(),sm]}finally{sm=t}}function fm(e,t,n,r){var i=!dt||!!(n&2),o=!!(n&8),s=!!(n&16),c=r,l=!0,u=void 0,d=()=>s&&i?(u??=cn(r),I(u)):(l&&(l=!1,c=s?nd(r):r),c);let f;if(o){var p=ae in e||se in e;f=a(e,t)?.set??(p&&t in e?n=>e[t]=n:void 0)}var m,h=!1;o?[m,h]=dm(()=>e[t]):m=e[t],m===void 0&&r!==void 0&&(m=d(),f&&(i&&function(e){throw Error(`https://svelte.dev/e/props_invalid_value`)}(t),f(m)));var g=i?()=>{var n=e[t];return n===void 0?d():(l=!0,n)}:()=>{var n=e[t];return n!==void 0&&(c=void 0),n===void 0?c:n};if(i&&!(n&4))return g;if(f){var _=e.$$legacy;return(function(e,t){return arguments.length>0?((!i||!t||_||h)&&f(t?g():e),e):g()})}var v=(n&1?cn:un)(g);o&&I(v);var ee=P;return(function(e,t){if(arguments.length>0){let n=t?I(v):i&&o?sa(e):e;return k(v,n),c!==void 0&&(c=n),e}return ee.f&16384?v.v:I(v)})}(function(){if(ca===void 0){ca=window;var e=Element.prototype,t=Node.prototype,n=Text.prototype;la=a(t,`firstChild`).get,ua=a(t,`nextSibling`).get,u(e)&&(e[le]=void 0,e[ce]=null,e[ue]=void 0,e.__e=void 0),u(n)&&(n[de]=void 0)}})(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`);var pm=am([]),mm=am([]),hm=am([]),gm=am([]),_m=am({}),eh=am({}),th=am({}),nh={users:{usr1:{name:`Avon Barksdale`,avatar:`https://upload.wikimedia.org/wikipedia/en/9/97/Avon_Barksdale.jpg`,groups:[`grp1`,`grp2`],contacts:[`usr2`,`usr3`,`usr4`]},usr2:{name:`Stringer Bell`,avatar:`https://upload.wikimedia.org/wikipedia/en/b/b9/Stringer_Bell.jpg`,groups:[`grp1`,`grp2`,`grp3`,`grp4`],contacts:[`usr1`,`usr3`,`usr4`]},usr3:{name:`Wee-Bey`,avatar:`https://upload.wikimedia.org/wikipedia/en/8/85/Wee-Bey_Brice.jpg`,groups:[`grp1`,`grp3`],contacts:[`usr1`,`usr2`,`usr4`]},usr4:{name:`Omar Little`,avatar:`https://upload.wikimedia.org/wikipedia/en/b/b7/Omar_Little.png`,groups:[`grp4`],contacts:[]}},groups:{grp1:{name:`Barksdale Organization`,description:`Drug-dealing gang in West Baltimore`,avatar:`https://upload.wikimedia.org/wikipedia/commons/7/72/Barksdale2.jpg`,groupType:`group`,lastMessage:`There’s always gonna be a Marlo, man. No Marlo, no game`,members:{usr1:`admin`,usr2:`admin`,usr3:`member`}},grp2:{name:`conversation`,description:`private chat`,avatar:``,groupType:`dialog`,lastMessage:`Yeah. They saw your ghetto ass comin' from miles away, n***a! You got a f***in' beef with them? That shit is on YOU!`,members:{usr1:`admin`,usr2:`admin`}},grp3:{name:`conversation`,description:`private chat`,avatar:``,groupType:`dialog`,lastMessage:`My word is still my word. In here, in Baltimore, in any place you can think of calling home, it'll be my word that finds you.`,members:{usr2:`admin`,usr3:`admin`}},grp4:{name:`conversation`,description:`private chat`,avatar:``,groupType:`dialog`,lastMessage:`You come at the king, you best not miss`,members:{usr2:`admin`,usr4:`admin`}}},chats:{grp1:{msg1:{user:`usr1`,message:`There’s always gonna be a Marlo, man. No Marlo, no game`,timestamp:0x153c8bf0589}},grp2:{msg4:{user:`usr2`,message:`That n***a took our money, man`,timestamp:0},msg5:{user:`usr1`,message:`I seen it comin`,timestamp:0},msg6:{user:`usr2`,message:`Well, he gotta go`,timestamp:0},msg7:{user:`usr1`,message:`Naw, you a f***in' businessman, you wanna handle it like that! You don't wanna get all gangsta-wild with it and s**t, right? What I tell you about playin' them f***in' away games?`,timestamp:0},msg8:{user:`usr1`,message:`Yeah. They saw your ghetto ass comin' from miles away, n***a! You got a f***in' beef with them? That shit is on YOU!`,timestamp:0}},grp3:{msg10:{user:`usr3`,message:`My word is still my word. In here, in Baltimore, in any place you can think of calling home, it'll be my word that finds you.`,timestamp:0}},grp4:{msg9:{user:`usr4`,message:`You come at the king, you best not miss`,timestamp:0}}}},rh=nh.users,ih=nh.groups,ah=nh.chats;function oh(e){return e&&Object.prototype.hasOwnProperty.call(rh,e)?rh[e]:void 0}function sh(e){return e&&Object.prototype.hasOwnProperty.call(ih,e)?ih[e]:void 0}function ch(e){let t=oh(e);return t?{...t,id:e}:{}}function lh(e,t){let n=oh(e),r=Array.isArray(n?.groups)&&n.groups.includes(t),i=t&&Object.prototype.hasOwnProperty.call(ah,t)?ah[t]:void 0,a={id:t??``,messages:[]};if(!r||!i)return a;for(let[e,t]of Object.entries(i))t&&a.messages.push({id:e,...t,user:ch(t.user)});return a}function uh(e,t,n){let r=n.members?{...n.members}:{},i;if(n.groupType!==`dialog`)return{id:t,...n,members:r};for(let t of Object.keys(r))t!==e&&(i=oh(t));return{id:t,...n,members:r,name:i?.name||``,avatar:i?.avatar||``}}var dh={getUser:ch,getUsers:function(e){let t=oh(e),n=Array.isArray(t?.groups)?t.groups:[],r=new Set;for(let t of n){let n=sh(t);if(n&&n.members)for(let t of Object.keys(n.members))t!==e&&r.add(t)}let i=[];for(let e of r){let t=oh(e);t&&i.push({...t,id:e})}return i},getContacts:function(e){let t=oh(e),n=Array.isArray(t?.contacts)?t.contacts:[],r=[];for(let e of n){let t=oh(e);t&&r.push({...t,id:e})}return r},getGroups:function(e){let t=oh(e),n=Array.isArray(t?.groups)?t.groups:[],r=[];for(let t of n){let n=sh(t);n&&r.push(uh(e,t,n))}return r},getGroup:function(e,t){let n=oh(e),r=Array.isArray(n?.groups)&&n.groups.includes(t),i=sh(t);return!r||!i?{}:uh(e,t,i)},getChats:function(e){let t=oh(e),n=Array.isArray(t?.groups)?t.groups:[],r=[];for(let t of n)r.push(lh(e,t));return r},getChat:lh},fh={getUser:dh.getUser,getUsers:dh.getUsers,getContacts:dh.getContacts,getGroup:dh.getGroup,getGroups:dh.getGroups,getChats:dh.getChats,getChat:dh.getChat};function ph(e){return om(hm).find(t=>t.id===e)||{id:e,messages:[]}}var mh={fetchData:function(e){mm.set(fh.getGroups(e)),hm.set(fh.getChats(e)),gm.set(fh.getContacts(e)),pm.set(fh.getUsers(e))},setCurrentUser:function(e){_m.set(fh.getUser(e))},flushCurrentUser:function(){_m.set({}),mm.set([]),hm.set([]),gm.set([]),pm.set([]),eh.set({}),th.set({})},setCurrentGroup:function(e){if(!e){eh.set({}),th.set({});return}let t=function(e){return om(mm).find(t=>t.id===e)||{}}(e);eh.set(t),th.set(t.id?ph(e):{})},newMessage:function(e,t){if(!e||!t)return;let n=ph(e),r=t.message??``,i={...t,id:t.id||crypto.randomUUID(),user:t.user??{},message:r,timestamp:t.timestamp||Date.now()},a={...n,id:e,messages:[...n?.messages??[],i]};hm.update(t=>t.some(t=>t.id===e)?t.map(t=>t.id===e?a:t):[...t,a]),mm.update(t=>t.map(t=>t.id===e?{...t,lastMessage:r}:t));let o=om(eh);o?.id===e&&(eh.set({...o,lastMessage:r}),th.set(a))},newGroup:function(e){let t=crypto.randomUUID(),n={...e,id:t,name:e.name??``,description:e.description??``,avatar:e.avatar??``,groupType:e.groupType??`group`,lastMessage:e.lastMessage??``,members:e.members?{...e.members}:{}},r={id:t,messages:[]};return hm.update(e=>[...e,r]),mm.update(e=>[...e,n]),n},newContact:function(e){if(!e||function(e){return om(gm).find(t=>t.id===e)||{}}(e).id)return;let t=function(e){return fh.getUser(e)}(e);t.id&&gm.update(e=>[...e,t])}};function hh(e){if(!e||typeof e!=`string`)return`/`;let t=e.startsWith(`#`)?e.slice(1):e,n=t.startsWith(`/`)?t:`/${t}`;return n.length>1?n.replace(/\/+$/,``)||`/`:n}function gh(e){if(e===`/login`)return{path:e,name:`login`,params:{}};let t=/^\/group\/([^/]+)$/.exec(e);return t&&t[1]?{path:e,name:`group`,params:{id:function(e){try{return decodeURIComponent(e)}catch{return e}}(t[1])}}:{path:e,name:`home`,params:{}}}var _h=O(sa(gh(typeof window>`u`?`/`:hh(window.location.hash))));function eg(e){let t=gh(e);(t.path!==I(_h).path||t.name!==I(_h).name||t.params.id!==I(_h).params.id)&&k(_h,t,!0)}typeof window<`u`&&window.addEventListener(`hashchange`,()=>{eg(hh(window.location.hash))});var tg={get path(){return I(_h).path},get name(){return I(_h).name},get params(){return I(_h).params}};function ng(e,t={}){let{replace:n=!1}=t,r=hh(e);if(typeof window<`u`){let e=`#${r}`;n?window.history.replaceState(null,``,e):window.location.hash!==e&&(window.location.hash=e)}eg(r)}dt=!0;var rg=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ig=Symbol(),ag=new Map,og=class{constructor(e,t){if(this._$cssResult$=!0,t!==ig)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e}get styleSheet(){let e=ag.get(this.cssText);return rg&&e===void 0&&(ag.set(this.cssText,e=new CSSStyleSheet),e.replaceSync(this.cssText)),e}toString(){return this.cssText}},sg=e=>new og(typeof e==`string`?e:e+``,ig),H=(e,...t)=>new og(e.length===1?e[0]:t.reduce(((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1]),e[0]),ig),cg=(e,t)=>{rg?e.adoptedStyleSheets=t.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet)):t.forEach((t=>{let n=document.createElement(`style`),r=window.litNonce;r!==void 0&&n.setAttribute(`nonce`,r),n.textContent=t.cssText,e.appendChild(n)}))},lg=rg?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return sg(t)})(e):e,ug=window.reactiveElementPolyfillSupport,dg={toAttribute(e,t){switch(t){case Boolean:e=e?``:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},fg=(e,t)=>t!==e&&(t==t||e==e),pg={attribute:!0,type:String,converter:dg,reflect:!1,hasChanged:fg},mg=class extends HTMLElement{constructor(){super(),this._$Et=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Ei=null,this.o()}static addInitializer(e){this.l??=[],this.l.push(e)}static get observedAttributes(){this.finalize();let e=[];return this.elementProperties.forEach(((t,n)=>{let r=this._$Eh(n,t);r!==void 0&&(this._$Eu.set(r,n),e.push(r))})),e}static createProperty(e,t=pg){if(t.state&&(t.attribute=!1),this.finalize(),this.elementProperties.set(e,t),!t.noAccessor&&!this.prototype.hasOwnProperty(e)){let n=typeof e==`symbol`?Symbol():`__`+e,r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Object.defineProperty(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){return{get(){return this[t]},set(r){let i=this[e];this[t]=r,this.requestUpdate(e,i,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)||pg}static finalize(){if(this.hasOwnProperty(`finalized`))return!1;this.finalized=!0;let e=Object.getPrototypeOf(this);if(e.finalize(),this.elementProperties=new Map(e.elementProperties),this._$Eu=new Map,this.hasOwnProperty(`properties`)){let e=this.properties,t=[...Object.getOwnPropertyNames(e),...Object.getOwnPropertySymbols(e)];for(let n of t)this.createProperty(n,e[n])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(lg(e))}else e!==void 0&&t.push(lg(e));return t}static _$Eh(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}o(){var e;this._$Ev=new Promise((e=>this.enableUpdating=e)),this._$AL=new Map,this._$Ep(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach((e=>e(this)))}addController(e){var t;(this._$Em??=[]).push(e),this.renderRoot!==void 0&&this.isConnected&&((t=e.hostConnected)==null||t.call(e))}removeController(e){var t;(t=this._$Em)==null||t.splice(this._$Em.indexOf(e)>>>0,1)}_$Ep(){this.constructor.elementProperties.forEach(((e,t)=>{this.hasOwnProperty(t)&&(this._$Et.set(t,this[t]),delete this[t])}))}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return cg(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$Em)==null||e.forEach((e=>e.hostConnected?.call(e)))}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$Em)==null||e.forEach((e=>e.hostDisconnected?.call(e)))}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$Eg(e,t,n=pg){let r=this.constructor._$Eh(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute??dg.toAttribute)(t,n.type);this._$Ei=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Ei=null}}_$AK(e,t){let n=this.constructor,r=n._$Eu.get(e);if(r!==void 0&&this._$Ei!==r){let e=n.getPropertyOptions(r),i=e.converter,a=i?.fromAttribute??(typeof i==`function`?i:null)??dg.fromAttribute;this._$Ei=r,this[r]=a(t,e.type),this._$Ei=null}}requestUpdate(e,t,n){let r=!0;e!==void 0&&(((n||=this.constructor.getPropertyOptions(e)).hasChanged||fg)(this[e],t)?(this._$AL.has(e)||this._$AL.set(e,t),!0===n.reflect&&this._$Ei!==e&&(this._$ES===void 0&&(this._$ES=new Map),this._$ES.set(e,n))):r=!1),!this.isUpdatePending&&r&&(this._$Ev=this._$EC())}async _$EC(){this.isUpdatePending=!0;try{await this._$Ev}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var e;if(!this.isUpdatePending)return;this.hasUpdated,this._$Et&&=(this._$Et.forEach(((e,t)=>this[t]=e)),void 0);let t=!1,n=this._$AL;try{(t=this.shouldUpdate(n))?(this.willUpdate(n),(e=this._$Em)==null||e.forEach((e=>e.hostUpdate?.call(e))),this.update(n)):this._$EU()}catch(e){throw t=!1,this._$EU(),e}t&&this._$AE(n)}willUpdate(e){}_$AE(e){var t;(t=this._$Em)==null||t.forEach((e=>e.hostUpdated?.call(e))),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EU(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$Ev}shouldUpdate(e){return!0}update(e){this._$ES!==void 0&&(this._$ES.forEach(((e,t)=>this._$Eg(t,this[t],e))),this._$ES=void 0),this._$EU()}updated(e){}firstUpdated(e){}};mg.finalized=!0,mg.elementProperties=new Map,mg.elementStyles=[],mg.shadowRootOptions={mode:`open`},ug?.({ReactiveElement:mg}),(globalThis.reactiveElementVersions??(globalThis.reactiveElementVersions=[])).push(`1.0.1`);var hg=globalThis.trustedTypes,gg=hg?hg.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,_g=`lit$${(Math.random()+``).slice(9)}$`,e_=`?`+_g,t_=`<${e_}>`,n_=document,r_=(e=``)=>n_.createComment(e),i_=e=>e===null||typeof e!=`object`&&typeof e!=`function`,a_=Array.isArray,o_=e=>a_(e)||typeof e?.[Symbol.iterator]==`function`,s_=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,c_=/-->/g,l_=/>/g,u_=/>|[ 	\n\r](?:([^\s"'>=/]+)([ 	\n\r]*=[ 	\n\r]*(?:[^ 	\n\r"'`<>=]|("|')|))|$)/g,d_=/'/g,f_=/"/g,p_=/^(?:script|style|textarea)$/i,U=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),m_=Symbol.for(`lit-noChange`),W=Symbol.for(`lit-nothing`),h_=new WeakMap,g_=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new i1(t.insertBefore(r_(),e),e,void 0,n??{})}return i._$AI(e),i},__=n_.createTreeWalker(n_,129,null,!1),e1=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:``,o=s_;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===s_?c[1]===`!--`?o=c_:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=u_):(p_.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=u_):o=l_:o===u_?c[0]===`>`?(o=i??s_,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?u_:c[3]===`"`?f_:d_):o===f_||o===d_?o=u_:o===c_||o===l_?o=s_:(o=u_,i=void 0);let d=o===u_&&e[t+1].startsWith(`/>`)?` `:``;a+=o===s_?n+t_:l>=0?(r.push(s),n.slice(0,l)+`$lit$`+n.slice(l)+_g+d):n+_g+(l===-2?(r.push(void 0),t):d)}let s=a+(e[n]||`<?>`)+(t===2?`</svg>`:``);return[gg===void 0?s:gg.createHTML(s),r]},t1=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=e1(t,n);if(this.el=e.createElement(l,r),__.currentNode=this.el.content,n===2){let e=this.el.content,t=e.firstChild;t.remove(),e.append(...t.childNodes)}for(;(i=__.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes()){let e=[];for(let t of i.getAttributeNames())if(t.endsWith(`$lit$`)||t.startsWith(_g)){let n=u[o++];if(e.push(t),n!==void 0){let e=i.getAttribute(n.toLowerCase()+`$lit$`).split(_g),t=/([.?@])?(.*)/.exec(n);c.push({type:1,index:a,name:t[2],strings:e,ctor:t[1]===`.`?o1:t[1]===`?`?s1:t[1]===`@`?c1:a1})}else c.push({type:6,index:a})}for(let t of e)i.removeAttribute(t)}if(p_.test(i.tagName)){let e=i.textContent.split(_g),t=e.length-1;if(t>0){i.textContent=hg?hg.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],r_()),__.nextNode(),c.push({type:2,index:++a});i.append(e[t],r_())}}}else if(i.nodeType===8){if(i.data===e_)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(_g,e+1))!==-1;)c.push({type:7,index:a}),e+=_g.length-1}}a++}}static createElement(e,t){let n=n_.createElement(`template`);return n.innerHTML=e,n}};function n1(e,t,n=e,r){var i,a;if(t===m_)return t;let o=r===void 0?n._$Cu:n._$Cl?.[r],s=i_(t)?void 0:t._$litDirective$;return o?.constructor!==s&&((i=o?._$AO)==null||i.call(o,!1),s===void 0?o=void 0:(o=new s(e))._$AT(e,n,r),r===void 0?n._$Cu=o:((a=n)._$Cl??(a._$Cl=[]))[r]=o),o!==void 0&&(t=n1(e,o._$AS(e,t.values),o,r)),t}var r1=class{constructor(e,t){this.v=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}p(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??n_).importNode(t,!0);__.currentNode=r;let i=__.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new i1(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new l1(i,this,e)),this.v.push(t),s=n[++o]}a!==s?.index&&(i=__.nextNode(),a++)}return r}m(e){let t=0;for(let n of this.v)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},i1=class e{constructor(e,t,n,r){var i;this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cg=(i=r?.isConnected)==null||i}get _$AU(){return this._$AM?._$AU??this._$Cg}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=n1(this,e,t),i_(e)?e===W||e==null||e===``?(this._$AH!==W&&this._$AR(),this._$AH=W):e!==this._$AH&&e!==m_&&this.$(e):e._$litType$===void 0?e.nodeType===void 0?o_(e)?this.M(e):this.$(e):this.S(e):this.T(e)}A(e,t=this._$AB){return this._$AA.parentNode.insertBefore(e,t)}S(e){this._$AH!==e&&(this._$AR(),this._$AH=this.A(e))}$(e){this._$AH!==W&&i_(this._$AH)?this._$AA.nextSibling.data=e:this.S(n_.createTextNode(e)),this._$AH=e}T(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=t1.createElement(n.h,this.options)),n);if(this._$AH?._$AD===r)this._$AH.m(t);else{let e=new r1(r,this),n=e.p(this.options);e.m(t),this.S(n),this._$AH=e}}_$AC(e){let t=h_.get(e.strings);return t===void 0&&h_.set(e.strings,t=new t1(e)),t}M(t){a_(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.A(r_()),this.A(r_()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){var n;for((n=this._$AP)==null||n.call(this,!1,!0,t);e&&e!==this._$AB;){let t=e.nextSibling;e.remove(),e=t}}setConnected(e){var t;this._$AM===void 0&&(this._$Cg=e,(t=this._$AP)==null||t.call(this,e))}},a1=class{constructor(e,t,n,r,i){this.type=1,this._$AH=W,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=W}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=n1(this,e,t,0),(a=!i_(e)||e!==this._$AH&&e!==m_)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=n1(this,r[n+o],t,o))===m_&&(s=this._$AH[o]),a||=!i_(s)||s!==this._$AH[o],s===W?e=W:e!==W&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.k(e)}k(e){e===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},o1=class extends a1{constructor(){super(...arguments),this.type=3}k(e){this.element[this.name]=e===W?void 0:e}},s1=class extends a1{constructor(){super(...arguments),this.type=4}k(e){e&&e!==W?this.element.setAttribute(this.name,``):this.element.removeAttribute(this.name)}},c1=class extends a1{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=n1(this,e,t,0)??W)===m_)return;let n=this._$AH,r=e===W&&n!==W||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==W&&(n===W||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},l1=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){n1(this,e)}};(0,window.litHtmlPolyfillSupport)?.(t1,i1),(globalThis.litHtmlVersions??(globalThis.litHtmlVersions=[])).push(`2.0.1`);var u1,d1=class extends mg{constructor(){super(...arguments),this.renderOptions={host:this},this._$Dt=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Dt=g_(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Dt)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Dt)==null||e.setConnected(!1)}render(){return m_}};d1.finalized=!0,d1._$litElement$=!0,(u1=globalThis.litElementHydrateSupport)==null||u1.call(globalThis,{LitElement:d1}),(0,globalThis.litElementPolyfillSupport)?.({LitElement:d1}),(globalThis.litElementVersions??(globalThis.litElementVersions=[])).push(`3.0.1`);var G=e=>t=>typeof t==`function`?((e,t)=>(window.customElements.define(e,t),t))(e,t):((e,t)=>{let{kind:n,elements:r}=t;return{kind:n,elements:r,finisher(t){window.customElements.define(e,t)}}})(e,t),f1=(e,t)=>t.kind===`method`&&t.descriptor&&!(`value`in t.descriptor)?{...t,finisher(n){n.createProperty(t.key,e)}}:{kind:`field`,key:Symbol(),placement:`own`,descriptor:{},originalKey:t.key,initializer(){typeof t.initializer==`function`&&(this[t.key]=t.initializer.call(this))},finisher(n){n.createProperty(t.key,e)}};function K(e){return(t,n)=>n===void 0?f1(e,t):((e,t,n)=>{t.constructor.createProperty(n,e)})(e,t,n)}var p1=({finisher:e,descriptor:t})=>(n,r)=>{if(r===void 0){let r=n.originalKey??n.key,i=t==null?{...n,key:r}:{kind:`method`,placement:`prototype`,key:r,descriptor:t(n.key)};return e!=null&&(i.finisher=function(t){e(t,r)}),i}{let i=n.constructor;t!==void 0&&Object.defineProperty(n,r,t(r)),e?.(i,r)}};function q(e,t){return p1({descriptor:n=>{let r={get(){return this.renderRoot?.querySelector(e)??null},enumerable:!0,configurable:!0};if(t){let t=typeof n==`symbol`?Symbol():`__`+n;r.get=function(){return this[t]===void 0&&(this[t]=this.renderRoot?.querySelector(e)??null),this[t]}}return r}})}var m1=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},h1=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},J=H`
:host {
  opacity: 0;
}
:host(.wired-rendered) {
  opacity: 1;
}
#overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}
svg {
  display: block;
}
path {
  stroke: currentColor;
  stroke-width: 0.7;
  fill: transparent;
}
.hidden {
  display: none !important;
}
`,Y=class extends d1{constructor(){super(...arguments),this.lastSize=[0,0],this.seed=Math.floor(Math.random()*2**31)}updated(e){this.wiredRender()}wiredRender(e=!1){if(this.svg){let t=this.canvasSize();if(!e&&t[0]===this.lastSize[0]&&t[1]===this.lastSize[1])return;for(;this.svg.hasChildNodes();)this.svg.removeChild(this.svg.lastChild);this.svg.setAttribute(`width`,`${t[0]}`),this.svg.setAttribute(`height`,`${t[1]}`),this.draw(this.svg,t),this.lastSize=t,this.classList.add(`wired-rendered`)}}fire(e,t){_1(this,e,t)}};m1([q(`svg`),h1(`design:type`,SVGSVGElement)],Y.prototype,`svg`,void 0);function g1(){return Math.floor(Math.random()*2**31)}function _1(e,t,n){e.dispatchEvent(new CustomEvent(t,{composed:!0,bubbles:!0,detail:n}))}function e0(e,t,n){if(e&&e.length){let[r,i]=t,a=Math.PI/180*n,o=Math.cos(a),s=Math.sin(a);e.forEach(e=>{let[t,n]=e;e[0]=(t-r)*o-(n-i)*s+r,e[1]=(t-r)*s+(n-i)*o+i})}}function t0(e){let t=e[0],n=e[1];return Math.sqrt((t[0]-n[0])**2+(t[1]-n[1])**2)}function n0(e,t,n,r){let i=t[1]-e[1],a=e[0]-t[0],o=i*e[0]+a*e[1],s=r[1]-n[1],c=n[0]-r[0],l=s*n[0]+c*n[1],u=i*c-s*a;return u?[(c*o-a*l)/u,(i*l-s*o)/u]:null}function r0(e,t,n){let r=e.length;if(r<3)return!1;let i=[2**53-1,n],a=[t,n],o=0;for(let t=0;t<r;t++){let n=e[t],s=e[(t+1)%r];if(o0(n,s,a,i)){if(a0(n,a,s)===0)return i0(n,a,s);o++}}return o%2==1}function i0(e,t,n){return t[0]<=Math.max(e[0],n[0])&&t[0]>=Math.min(e[0],n[0])&&t[1]<=Math.max(e[1],n[1])&&t[1]>=Math.min(e[1],n[1])}function a0(e,t,n){let r=(t[1]-e[1])*(n[0]-t[0])-(t[0]-e[0])*(n[1]-t[1]);return r===0?0:r>0?1:2}function o0(e,t,n,r){let i=a0(e,t,n),a=a0(e,t,r),o=a0(n,r,e),s=a0(n,r,t);return!!(i!==a&&o!==s||i===0&&i0(e,n,t)||a===0&&i0(e,r,t)||o===0&&i0(n,e,r)||s===0&&i0(n,t,r))}function s0(e,t){let n=[0,0],r=Math.round(t.hachureAngle+90);r&&e0(e,n,r);let i=c0(e,t);return r&&(e0(e,n,-r),function(e,t,n){let r=[];e.forEach(e=>r.push(...e)),e0(r,t,n)}(i,n,-r)),i}function c0(e,t){let n=[...e];n[0].join(`,`)!==n[n.length-1].join(`,`)&&n.push([n[0][0],n[0][1]]);let r=[];if(n&&n.length>2){let e=t.hachureGap;e<0&&(e=t.strokeWidth*4),e=Math.max(e,.1);let i=[];for(let e=0;e<n.length-1;e++){let t=n[e],r=n[e+1];if(t[1]!==r[1]){let e=Math.min(t[1],r[1]);i.push({ymin:e,ymax:Math.max(t[1],r[1]),x:e===t[1]?t[0]:r[0],islope:(r[0]-t[0])/(r[1]-t[1])})}}if(i.sort((e,t)=>e.ymin<t.ymin?-1:e.ymin>t.ymin?1:e.x<t.x?-1:e.x>t.x?1:e.ymax===t.ymax?0:(e.ymax-t.ymax)/Math.abs(e.ymax-t.ymax)),!i.length)return r;let a=[],o=i[0].ymin;for(;a.length||i.length;){if(i.length){let e=-1;for(let t=0;t<i.length&&!(i[t].ymin>o);t++)e=t;i.splice(0,e+1).forEach(e=>{a.push({s:o,edge:e})})}if(a=a.filter(e=>!(e.edge.ymax<=o)),a.sort((e,t)=>e.edge.x===t.edge.x?0:(e.edge.x-t.edge.x)/Math.abs(e.edge.x-t.edge.x)),a.length>1)for(let e=0;e<a.length;e+=2){let t=e+1;if(t>=a.length)break;let n=a[e].edge,i=a[t].edge;r.push([[Math.round(n.x),o],[Math.round(i.x),o]])}o+=e,a.forEach(t=>{t.edge.x=t.edge.x+e*t.edge.islope})}}return r}var l0=class{constructor(e){this.helper=e}fillPolygon(e,t){return this._fillPolygon(e,t)}_fillPolygon(e,t,n=!1){let r=s0(e,t);if(n){let t=this.connectingLines(e,r);r=r.concat(t)}return{type:`fillSketch`,ops:this.renderLines(r,t)}}renderLines(e,t){let n=[];for(let r of e)n.push(...this.helper.doubleLineOps(r[0][0],r[0][1],r[1][0],r[1][1],t));return n}connectingLines(e,t){let n=[];if(t.length>1)for(let r=1;r<t.length;r++){let i=t[r-1];if(t0(i)<3)continue;let a=[t[r][0],i[1]];if(t0(a)>3){let t=this.splitOnIntersections(e,a);n.push(...t)}}return n}midPointInPolygon(e,t){return r0(e,(t[0][0]+t[1][0])/2,(t[0][1]+t[1][1])/2)}splitOnIntersections(e,t){let n=Math.max(5,t0(t)*.1),r=[];for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length];if(o0(a,o,...t)){let e=n0(a,o,t[0],t[1]);if(e){let i=t0([e,t[0]]),a=t0([e,t[1]]);i>n&&a>n&&r.push({point:e,distance:i})}}}if(r.length>1){let n=r.sort((e,t)=>e.distance-t.distance).map(e=>e.point);if(r0(e,...t[0])||n.shift(),r0(e,...t[1])||n.pop(),n.length<=1)return this.midPointInPolygon(e,t)?[t]:[];let i=[t[0],...n,t[1]],a=[];for(let t=0;t<i.length-1;t+=2){let n=[i[t],i[t+1]];this.midPointInPolygon(e,n)&&a.push(n)}return a}return this.midPointInPolygon(e,t)?[t]:[]}},u0=class extends l0{fillPolygon(e,t){return this._fillPolygon(e,t,!0)}},d0=class{constructor(e){this.seed=e}next(){return this.seed?(2**31-1&(this.seed=Math.imul(48271,this.seed)))/2**31:Math.random()}};function f0(e,t,n,r,i){return{type:`path`,ops:nv(e,t,n,r,i)}}function p0(e,t,n){let r=(e||[]).length;if(r>2){let i=[];for(let t=0;t<r-1;t++)i.push(...nv(e[t][0],e[t][1],e[t+1][0],e[t+1][1],n));return t&&i.push(...nv(e[r-1][0],e[r-1][1],e[0][0],e[0][1],n)),{type:`path`,ops:i}}return r===2?f0(e[0][0],e[0][1],e[1][0],e[1][1],n):{type:`path`,ops:[]}}function m0(e,t){return p0(e,!0,t)}function h0(e,t,n,r,i){return _0(e,t,i,g0(n,r,i)).opset}function g0(e,t,n){let r=Math.sqrt(Math.PI*2*Math.sqrt(((e/2)**2+(t/2)**2)/2)),i=Math.max(n.curveStepCount,n.curveStepCount/Math.sqrt(200)*r),a=Math.PI*2/i,o=Math.abs(e/2),s=Math.abs(t/2),c=1-n.curveFitting;return o+=X(o*c,n),s+=X(s*c,n),{increment:a,rx:o,ry:s}}function _0(e,t,n,r){let[i,a]=av(r.increment,e,t,r.rx,r.ry,1,r.increment*tv(.1,tv(.4,1,n),n),n),o=iv(i,null,n);if(!n.disableMultiStroke){let[i]=av(r.increment,e,t,r.rx,r.ry,1.5,0,n),a=iv(i,null,n);o=o.concat(a)}return{estimatedPoints:a,opset:{type:`path`,ops:o}}}function ev(e){return e.randomizer||=new d0(e.seed||0),e.randomizer.next()}function tv(e,t,n,r=1){return n.roughness*r*(ev(n)*(t-e)+e)}function X(e,t,n=1){return tv(-e,e,t,n)}function nv(e,t,n,r,i,a=!1){let o=a?i.disableMultiStrokeFill:i.disableMultiStroke,s=rv(e,t,n,r,i,!0,!1);if(o)return s;let c=rv(e,t,n,r,i,!0,!0);return s.concat(c)}function rv(e,t,n,r,i,a,o){let s=(e-n)**2+(t-r)**2,c=Math.sqrt(s),l=1;l=c<200?1:c>500?.4:-.0016668*c+1.233334;let u=i.maxRandomnessOffset||0;u*u*100>s&&(u=c/10);let d=u/2,f=.2+ev(i)*.2,p=i.bowing*i.maxRandomnessOffset*(r-t)/200,m=i.bowing*i.maxRandomnessOffset*(e-n)/200;p=X(p,i,l),m=X(m,i,l);let h=[],g=()=>X(d,i,l),_=()=>X(u,i,l),v=i.preserveVertices;return a&&(o?h.push({op:`move`,data:[e+(v?0:g()),t+(v?0:g())]}):h.push({op:`move`,data:[e+(v?0:X(u,i,l)),t+(v?0:X(u,i,l))]})),o?h.push({op:`bcurveTo`,data:[p+e+(n-e)*f+g(),m+t+(r-t)*f+g(),p+e+2*(n-e)*f+g(),m+t+2*(r-t)*f+g(),n+(v?0:g()),r+(v?0:g())]}):h.push({op:`bcurveTo`,data:[p+e+(n-e)*f+_(),m+t+(r-t)*f+_(),p+e+2*(n-e)*f+_(),m+t+2*(r-t)*f+_(),n+(v?0:_()),r+(v?0:_())]}),h}function iv(e,t,n){let r=e.length,i=[];if(r>3){let a=[],o=1-n.curveTightness;i.push({op:`move`,data:[e[1][0],e[1][1]]});for(let t=1;t+2<r;t++){let n=e[t];a[0]=[n[0],n[1]],a[1]=[n[0]+(o*e[t+1][0]-o*e[t-1][0])/6,n[1]+(o*e[t+1][1]-o*e[t-1][1])/6],a[2]=[e[t+1][0]+(o*e[t][0]-o*e[t+2][0])/6,e[t+1][1]+(o*e[t][1]-o*e[t+2][1])/6],a[3]=[e[t+1][0],e[t+1][1]],i.push({op:`bcurveTo`,data:[a[1][0],a[1][1],a[2][0],a[2][1],a[3][0],a[3][1]]})}if(t&&t.length===2){let e=n.maxRandomnessOffset;i.push({op:`lineTo`,data:[t[0]+X(e,n),t[1]+X(e,n)]})}}else r===3?(i.push({op:`move`,data:[e[1][0],e[1][1]]}),i.push({op:`bcurveTo`,data:[e[1][0],e[1][1],e[2][0],e[2][1],e[2][0],e[2][1]]})):r===2&&i.push(...nv(e[0][0],e[0][1],e[1][0],e[1][1],n));return i}function av(e,t,n,r,i,a,o,s){let c=[],l=[],u=X(.5,s)-Math.PI/2;l.push([X(a,s)+t+.9*r*Math.cos(u-e),X(a,s)+n+.9*i*Math.sin(u-e)]);for(let o=u;o<Math.PI*2+u-.01;o+=e){let e=[X(a,s)+t+r*Math.cos(o),X(a,s)+n+i*Math.sin(o)];c.push(e),l.push(e)}return l.push([X(a,s)+t+r*Math.cos(u+Math.PI*2+o*.5),X(a,s)+n+i*Math.sin(u+Math.PI*2+o*.5)]),l.push([X(a,s)+t+.98*r*Math.cos(u+o),X(a,s)+n+.98*i*Math.sin(u+o)]),l.push([X(a,s)+t+.9*r*Math.cos(u+o*.5),X(a,s)+n+.9*i*Math.sin(u+o*.5)]),[l,c]}var ov={randOffset(e,t){return e},randOffsetWithRange(e,t,n){return(e+t)/2},ellipse(e,t,n,r,i){return h0(e,t,n,r,i)},doubleLineOps(e,t,n,r,i){return function(e,t,n,r,i){return nv(e,t,n,r,i,!0)}(e,t,n,r,i)}};function sv(e){return{maxRandomnessOffset:2,roughness:1,bowing:.85,stroke:`#000`,strokeWidth:1.5,curveTightness:0,curveFitting:.95,curveStepCount:9,fillStyle:`hachure`,fillWeight:3.5,hachureAngle:-41,hachureGap:5,dashOffset:-1,dashGap:-1,zigzagOffset:0,combineNestedSvgPaths:!1,disableMultiStroke:!1,disableMultiStrokeFill:!1,seed:e}}function cv(e,t){let n=``;for(let r of e.ops){let e=r.data;switch(r.op){case`move`:if(t&&n)break;n+=`M${e[0]} ${e[1]} `;break;case`bcurveTo`:n+=`C${e[0]} ${e[1]}, ${e[2]} ${e[3]}, ${e[4]} ${e[5]} `;break;case`lineTo`:n+=`L${e[0]} ${e[1]} `}}return n.trim()}function lv(e,t){let n=document.createElementNS(`http://www.w3.org/2000/svg`,e);if(t)for(let e in t)n.setAttributeNS(null,e,t[e]);return n}function uv(e,t,n=!1){let r=lv(`path`,{d:cv(e,n)});return t&&t.appendChild(r),r}function dv(e,t,n,r,i,a){return uv(function(e,t,n,r,i){return m0([[e,t],[e+n,t],[e+n,t+r],[e,t+r]],i)}(t+2,n+2,r-4,i-4,sv(a)),e)}function Z(e,t,n,r,i,a){return uv(f0(t,n,r,i,sv(a)),e)}function fv(e,t,n){return uv(m0(t,sv(n)),e,!0)}function pv(e,t,n,r,i,a){return r=Math.max(r>10?r-4:r-1,1),i=Math.max(i>10?i-4:i-1,1),uv(h0(t,n,r,i,sv(a)),e)}function mv(e,t){return uv(new u0(ov).fillPolygon(e,sv(t)),null)}function hv(e,t,n,r,i){let a=g0(n,r,sv(i)),o=[],s=0;for(;s<=Math.PI*2;)o.push([e+a.rx*Math.cos(s),t+a.ry*Math.sin(s)]),s+=a.increment;return mv(o,i)}var gv=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},_v=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},ey=class extends Y{constructor(){super(),this.elevation=1,this.disabled=!1,this.roAttached=!1,window.ResizeObserver&&(this.ro=new window.ResizeObserver(()=>{this.svg&&this.wiredRender(!0)}))}static get styles(){return[J,H`
        :host {
          display: inline-block;
          font-size: 14px;
        }
        path {
          transition: transform 0.05s ease;
        }
        button {
          position: relative;
          user-select: none;
          border: none;
          background: none;
          font-family: inherit;
          font-size: inherit;
          cursor: pointer;
          letter-spacing: 1.25px;
          text-transform: uppercase;
          text-align: center;
          padding: 10px;
          color: inherit;
          outline: none;
        }
        button[disabled] {
          opacity: 0.6 !important;
          background: rgba(0, 0, 0, 0.07);
          cursor: default;
          pointer-events: none;
        }
        button:active path {
          transform: scale(0.97) translate(1.5%, 1.5%);
        }
        button:focus path {
          stroke-width: 1.5;
        }
        button::-moz-focus-inner {
          border: 0;
        }
      `]}render(){return U`
    <button ?disabled="${this.disabled}">
      <slot @slotchange="${this.wiredRender}"></slot>
      <div id="overlay">
        <svg></svg>
      </div>
    </button>
    `}focus(){this.button?this.button.focus():super.focus()}canvasSize(){if(this.button){let e=this.button.getBoundingClientRect(),t=Math.min(Math.max(1,this.elevation),5);return[e.width+(t-1)*2,e.height+(t-1)*2]}return this.lastSize}draw(e,t){let n=Math.min(Math.max(1,this.elevation),5),r={width:t[0]-(n-1)*2,height:t[1]-(n-1)*2};dv(e,0,0,r.width,r.height,this.seed);for(let t=1;t<n;t++)Z(e,t*2,r.height+t*2,r.width+t*2,r.height+t*2,this.seed).style.opacity=`${(75-t*10)/100}`,Z(e,r.width+t*2,r.height+t*2,r.width+t*2,t*2,this.seed).style.opacity=`${(75-t*10)/100}`,Z(e,t*2,r.height+t*2,r.width+t*2,r.height+t*2,this.seed).style.opacity=`${(75-t*10)/100}`,Z(e,r.width+t*2,r.height+t*2,r.width+t*2,t*2,this.seed).style.opacity=`${(75-t*10)/100}`}updated(){super.updated(),this.roAttached||this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.button&&this.ro&&(this.ro.observe(this.button),this.roAttached=!0)}detachResizeListener(){this.button&&this.ro&&this.ro.unobserve(this.button),this.roAttached=!1}};gv([K({type:Number}),_v(`design:type`,Object)],ey.prototype,`elevation`,void 0),gv([K({type:Boolean,reflect:!0}),_v(`design:type`,Object)],ey.prototype,`disabled`,void 0),gv([q(`button`),_v(`design:type`,HTMLButtonElement)],ey.prototype,`button`,void 0),ey=gv([G(`wired-button`),_v(`design:paramtypes`,[])],ey);var ty=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ny=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},ry=class extends Y{constructor(){super(),this.elevation=1,this.roAttached=!1,window.ResizeObserver&&(this.resizeObserver=new window.ResizeObserver(()=>{this.svg&&this.wiredRender()}))}static get styles(){return[J,H`
        :host {
          display: inline-block;
          position: relative;
          padding: 10px;
        }
        path.cardFill {
          stroke-width: 3.5;
          stroke: var(--wired-card-background-fill);
        }
        path {
          stroke: var(--wired-card-background-fill, currentColor);
        }
      `]}render(){return U`
    <div id="overlay"><svg></svg></div>
    <div style="position: relative;">
      <slot @slotchange="${this.wiredRender}"></slot>
    </div>
    `}updated(e){let t=e.has(`fill`);this.wiredRender(t),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.roAttached||=(this.resizeObserver?this.resizeObserver.observe(this):this.windowResizeHandler||(this.windowResizeHandler=()=>this.wiredRender(),window.addEventListener(`resize`,this.windowResizeHandler,{passive:!0})),!0)}detachResizeListener(){this.resizeObserver&&this.resizeObserver.unobserve(this),this.windowResizeHandler&&window.removeEventListener(`resize`,this.windowResizeHandler),this.roAttached=!1}canvasSize(){let e=this.getBoundingClientRect(),t=Math.min(Math.max(1,this.elevation),5);return[e.width+(t-1)*2,e.height+(t-1)*2]}draw(e,t){let n=Math.min(Math.max(1,this.elevation),5),r={width:t[0]-(n-1)*2,height:t[1]-(n-1)*2};if(this.fill&&this.fill.trim()){let t=mv([[2,2],[r.width-4,2],[r.width-2,r.height-4],[2,r.height-4]],this.seed);t.classList.add(`cardFill`),e.style.setProperty(`--wired-card-background-fill`,this.fill.trim()),e.appendChild(t)}dv(e,2,2,r.width-4,r.height-4,this.seed);for(let t=1;t<n;t++)Z(e,t*2,r.height-4+t*2,r.width-4+t*2,r.height-4+t*2,this.seed).style.opacity=`${(85-t*10)/100}`,Z(e,r.width-4+t*2,r.height-4+t*2,r.width-4+t*2,t*2,this.seed).style.opacity=`${(85-t*10)/100}`,Z(e,t*2,r.height-4+t*2,r.width-4+t*2,r.height-4+t*2,this.seed).style.opacity=`${(85-t*10)/100}`,Z(e,r.width-4+t*2,r.height-4+t*2,r.width-4+t*2,t*2,this.seed).style.opacity=`${(85-t*10)/100}`}};ty([K({type:Number}),ny(`design:type`,Object)],ry.prototype,`elevation`,void 0),ty([K({type:String}),ny(`design:type`,String)],ry.prototype,`fill`,void 0),ry=ty([G(`wired-card`),ny(`design:paramtypes`,[])],ry);var iy=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ay=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},oy=class extends Y{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.focused=!1}static get styles(){return[J,H`
      :host {
        display: inline-block;
        font-family: inherit;
      }
      :host([disabled]) {
        opacity: 0.6 !important;
        cursor: default;
        pointer-events: none;
      }
      :host([disabled]) svg {
        background: rgba(0, 0, 0, 0.07);
      }

      #container {
        display: flex;
        flex-direction: row;
        position: relative;
        user-select: none;
        min-height: 24px;
        cursor: pointer;
      }
      span {
        margin-left: 1.5ex;
        line-height: 24px;
      }
      input {
        opacity: 0;
      }
      path {
        stroke: var(--wired-checkbox-icon-color, currentColor);
        stroke-width: var(--wired-checkbox-default-swidth, 0.7);
      }
      g path {
        stroke-width: 2.5;
      }
      #container.focused {
        --wired-checkbox-default-swidth: 1.5;
      }
      `]}focus(){this.input?this.input.focus():super.focus()}wiredRender(e=!1){super.wiredRender(e),this.refreshCheckVisibility()}render(){return U`
    <label id="container" class="${this.focused?`focused`:``}">
      <input type="checkbox" .checked="${this.checked}" ?disabled="${this.disabled}" 
        @change="${this.onChange}"
        @focus="${()=>this.focused=!0}"
        @blur="${()=>this.focused=!1}">
      <span><slot></slot></span>
      <div id="overlay"><svg></svg></div>
    </label>
    `}onChange(){this.checked=this.input.checked,this.refreshCheckVisibility(),this.fire(`change`,{checked:this.checked})}canvasSize(){return[24,24]}draw(e,t){dv(e,0,0,t[0],t[1],this.seed),this.svgCheck=lv(`g`),e.appendChild(this.svgCheck),Z(this.svgCheck,t[0]*.3,t[1]*.4,t[0]*.5,t[1]*.7,this.seed),Z(this.svgCheck,t[0]*.5,t[1]*.7,t[0]+5,-5,this.seed)}refreshCheckVisibility(){this.svgCheck&&(this.svgCheck.style.display=this.checked?``:`none`)}};iy([K({type:Boolean}),ay(`design:type`,Object)],oy.prototype,`checked`,void 0),iy([K({type:Boolean,reflect:!0}),ay(`design:type`,Object)],oy.prototype,`disabled`,void 0),iy([K({state:!0}),ay(`design:type`,Object)],oy.prototype,`focused`,void 0),iy([q(`input`),ay(`design:type`,HTMLInputElement)],oy.prototype,`input`,void 0),oy=iy([G(`wired-checkbox`)],oy);var sy=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},cy=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},ly=class extends Y{constructor(){super(...arguments),this.value=``,this.name=``,this.selected=!1}static get styles(){return[J,H`
      :host {
        display: inline-block;
        font-size: 14px;
        text-align: left;
      }
      button {
        cursor: pointer;
        outline: none;
        overflow: hidden;
        color: inherit;
        user-select: none;
        position: relative;
        font-family: inherit;
        text-align: inherit;
        font-size: inherit;
        letter-spacing: 1.25px;
        padding: 1px 10px;
        min-height: 36px;
        text-transform: inherit;
        background: none;
        border: none;
        transition: background-color 0.3s ease, color 0.3s ease;
        width: 100%;
        box-sizing: border-box;
        white-space: nowrap;
      }
      button.selected {
        color: var(--wired-item-selected-color, #fff);
      }
      button::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: currentColor;
        opacity: 0;
      }
      button span {
        display: inline-block;
        transition: transform 0.2s ease;
        position: relative;
      }
      button:active span {
        transform: scale(1.02);
      }
      #overlay {
        display: none;
      }
      button.selected #overlay {
        display: block;
      }
      svg path {
        stroke: var(--wired-item-selected-bg, #000);
        stroke-width: 2.75;
        fill: transparent;
        transition: transform 0.05s ease;
      }
      @media (hover: hover) {
        button:hover::before {
          opacity: 0.05;
        }
      }
      `]}render(){return U`
    <button class="${this.selected?`selected`:``}">
      <div id="overlay"><svg></svg></div>
      <span><slot></slot></span>
    </button>`}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){let n=mv([[0,0],[t[0],0],[t[0],t[1]],[0,t[1]]],this.seed);e.appendChild(n)}};sy([K(),cy(`design:type`,Object)],ly.prototype,`value`,void 0),sy([K(),cy(`design:type`,Object)],ly.prototype,`name`,void 0),sy([K({type:Boolean}),cy(`design:type`,Object)],ly.prototype,`selected`,void 0),ly=sy([G(`wired-item`)],ly);var uy=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},dy=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},fy=class extends d1{constructor(){super(...arguments),this.disabled=!1,this.seed=g1(),this.cardShowing=!1,this.itemNodes=[]}static get styles(){return H`
      :host {
        display: inline-block;
        font-family: inherit;
        position: relative;
        outline: none;
        opacity: 0;
      }
    
      :host(.wired-disabled) {
        opacity: 0.5 !important;
        cursor: default;
        pointer-events: none;
        background: rgba(0, 0, 0, 0.02);
      }
      
      :host(.wired-rendered) {
        opacity: 1;
      }
  
      :host(:focus) path {
        stroke-width: 1.5;
      }
    
      #container {
        white-space: nowrap;
        position: relative;
      }
    
      .inline {
        display: inline-block;
        vertical-align: top
      }
    
      #textPanel {
        min-width: 90px;
        min-height: 18px;
        padding: 8px;
      }
    
      #dropPanel {
        width: 34px;
        cursor: pointer;
      }
    
      .overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        pointer-events: none;
      }
    
      svg {
        display: block;
      }
    
      path {
        stroke: currentColor;
        stroke-width: 0.7;
        fill: transparent;
      }
    
      #card {
        display: block;
        position: absolute;
        background: var(--wired-combo-popup-bg, white);
        z-index: 1;
        box-shadow: 1px 5px 15px -6px rgba(0, 0, 0, 0.8);
        padding: 8px;
      }
  
      ::slotted(wired-item) {
        display: block;
      }
    `}render(){return U`
    <div id="container" @click="${this.onCombo}">
      <div id="textPanel" class="inline">
        <span>${this.value&&this.value.text}</span>
      </div>
      <div id="dropPanel" class="inline"></div>
      <div class="overlay">
        <svg></svg>
      </div>
    </div>
    <wired-card id="card" tabindex="-1" role="listbox" @mousedown="${this.onItemClick}" @touchstart="${this.onItemClick}" style="display: none;">
      <slot id="slot"></slot>
    </wired-card>
    `}refreshDisabledState(){this.disabled?this.classList.add(`wired-disabled`):this.classList.remove(`wired-disabled`),this.tabIndex=this.disabled?-1:+(this.getAttribute(`tabindex`)||0)}firstUpdated(){this.setAttribute(`role`,`combobox`),this.setAttribute(`aria-haspopup`,`listbox`),this.refreshSelection(),this.addEventListener(`blur`,()=>{this.cardShowing&&this.setCardShowing(!1)}),this.addEventListener(`keydown`,e=>{switch(e.keyCode){case 37:case 38:e.preventDefault(),this.selectPrevious();break;case 39:case 40:e.preventDefault(),this.selectNext();break;case 27:e.preventDefault(),this.cardShowing&&this.setCardShowing(!1);break;case 13:e.preventDefault(),this.setCardShowing(!this.cardShowing);break;case 32:e.preventDefault(),this.cardShowing||this.setCardShowing(!0)}})}updated(e){e.has(`disabled`)&&this.refreshDisabledState();let t=this.svg;for(;t.hasChildNodes();)t.removeChild(t.lastChild);let n=this.shadowRoot.getElementById(`container`).getBoundingClientRect();t.setAttribute(`width`,`${n.width}`),t.setAttribute(`height`,`${n.height}`);let r=this.shadowRoot.getElementById(`textPanel`).getBoundingClientRect();this.shadowRoot.getElementById(`dropPanel`).style.minHeight=r.height+`px`,dv(t,0,0,r.width,r.height,this.seed);let i=r.width-4;dv(t,i,0,34,r.height,this.seed);let a=Math.max(0,Math.abs((r.height-24)/2)),o=fv(t,[[i+8,5+a],[i+26,5+a],[i+17,a+Math.min(r.height,18)]],this.seed);if(o.style.fill=`currentColor`,o.style.pointerEvents=this.disabled?`none`:`auto`,o.style.cursor=`pointer`,this.classList.add(`wired-rendered`),this.setAttribute(`aria-expanded`,`${this.cardShowing}`),!this.itemNodes.length){this.itemNodes=[];let e=this.shadowRoot.getElementById(`slot`).assignedNodes();if(e&&e.length)for(let t=0;t<e.length;t++){let n=e[t];n.tagName===`WIRED-ITEM`&&(n.setAttribute(`role`,`option`),this.itemNodes.push(n))}}}refreshSelection(){this.lastSelectedItem&&(this.lastSelectedItem.selected=!1,this.lastSelectedItem.removeAttribute(`aria-selected`));let e=this.shadowRoot.getElementById(`slot`).assignedNodes();if(e){let t=null;for(let n=0;n<e.length;n++){let r=e[n];if(r.tagName===`WIRED-ITEM`){let e=r.value||r.getAttribute(`value`)||``;if(this.selected&&e===this.selected){t=r;break}}}this.lastSelectedItem=t||void 0,this.lastSelectedItem&&(this.lastSelectedItem.selected=!0,this.lastSelectedItem.setAttribute(`aria-selected`,`true`)),this.value=t?{value:t.value||``,text:t.textContent||``}:void 0}}setCardShowing(e){this.card&&(this.cardShowing=e,this.card.style.display=e?``:`none`,e&&setTimeout(()=>{this.shadowRoot.getElementById(`slot`).assignedNodes().filter(e=>e.nodeType===Node.ELEMENT_NODE).forEach(e=>{let t=e;t.requestUpdate&&t.requestUpdate()})},10),this.setAttribute(`aria-expanded`,`${this.cardShowing}`))}onItemClick(e){e.stopPropagation(),this.selected=e.target.value,this.refreshSelection(),this.fireSelected(),setTimeout(()=>{this.setCardShowing(!1)})}fireSelected(){_1(this,`selected`,{selected:this.selected})}selectPrevious(){let e=this.itemNodes;if(e.length){let t=-1;for(let n=0;n<e.length;n++)if(e[n]===this.lastSelectedItem){t=n;break}t<0?t=0:t===0?t=e.length-1:t--,this.selected=e[t].value||``,this.refreshSelection(),this.fireSelected()}}selectNext(){let e=this.itemNodes;if(e.length){let t=-1;for(let n=0;n<e.length;n++)if(e[n]===this.lastSelectedItem){t=n;break}t<0||t>=e.length-1?t=0:t++,this.selected=e[t].value||``,this.refreshSelection(),this.fireSelected()}}onCombo(e){e.stopPropagation(),this.setCardShowing(!this.cardShowing)}};uy([K({type:Object}),dy(`design:type`,Object)],fy.prototype,`value`,void 0),uy([K({type:String,reflect:!0}),dy(`design:type`,String)],fy.prototype,`selected`,void 0),uy([K({type:Boolean,reflect:!0}),dy(`design:type`,Object)],fy.prototype,`disabled`,void 0),uy([q(`svg`),dy(`design:type`,SVGSVGElement)],fy.prototype,`svg`,void 0),uy([q(`#card`),dy(`design:type`,HTMLDivElement)],fy.prototype,`card`,void 0),fy=uy([G(`wired-combo`)],fy);var py=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},my=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},hy=class extends d1{constructor(){super(...arguments),this.elevation=5,this.open=!1}static get styles(){return H`
      #container {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        pointer-events: none;
        z-index: var(--wired-dialog-z-index, 100);
      }
      #container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.4);
        opacity: 0;
        transition: opacity 0.5s ease;
      }
      #overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        opacity: 0;
        transform: translateY(150px);
        transition: transform 0.5s ease, opacity 0.5s ease;
      }
      .layout.vertical {
        display: -ms-flexbox;
        display: -webkit-flex;
        display: flex;
        -ms-flex-direction: column;
        -webkit-flex-direction: column;
        flex-direction: column;
      }
      .flex {
        -ms-flex: 1 1 0.000000001px;
        -webkit-flex: 1;
        flex: 1;
        -webkit-flex-basis: 0.000000001px;
        flex-basis: 0.000000001px;
      }
      wired-card {
        display: inline-block;
        background: white;
        text-align: left;
      }

      :host([open]) #container {
        pointer-events: auto;
      }
      :host([open]) #container::before {
        opacity: 1;
      }
      :host([open]) #overlay {
        opacity: 1;
        transform: none;
      }
    `}render(){return U`
    <div id="container">
      <div id="overlay" class="vertical layout">
        <div class="flex"></div>
        <div style="text-align: center; padding: 5px;">
          <wired-card .elevation="${this.elevation}"><slot></slot></wired-card>
        </div>
        <div class="flex"></div>
      </div>
    </div>
    `}updated(){this.card&&this.card.wiredRender(!0)}};py([K({type:Number}),my(`design:type`,Object)],hy.prototype,`elevation`,void 0),py([K({type:Boolean,reflect:!0}),my(`design:type`,Object)],hy.prototype,`open`,void 0),py([q(`wired-card`),my(`design:type`,ry)],hy.prototype,`card`,void 0),hy=py([G(`wired-dialog`)],hy);var gy=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},_y=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},e2=class extends Y{constructor(){super(...arguments),this.elevation=1,this.roAttached=!1}static get styles(){return[J,H`
        :host {
          display: block;
          position: relative;
        }
      `]}render(){return U`<svg></svg>`}canvasSize(){let e=this.getBoundingClientRect(),t=Math.min(Math.max(1,this.elevation),5);return[e.width,t*6]}draw(e,t){let n=Math.min(Math.max(1,this.elevation),5);for(let r=0;r<n;r++)Z(e,0,r*6+3,t[0],r*6+3,this.seed)}updated(){super.updated(),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.roAttached||=(this.resizeObserver?this.resizeObserver.observe(this):this.windowResizeHandler||(this.windowResizeHandler=()=>this.wiredRender(),window.addEventListener(`resize`,this.windowResizeHandler,{passive:!0})),!0)}detachResizeListener(){this.resizeObserver&&this.resizeObserver.unobserve(this),this.windowResizeHandler&&window.removeEventListener(`resize`,this.windowResizeHandler),this.roAttached=!1}};gy([K({type:Number}),_y(`design:type`,Object)],e2.prototype,`elevation`,void 0),e2=gy([G(`wired-divider`)],e2);var t2=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},n2=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},r2=class extends Y{constructor(){super(...arguments),this.disabled=!1}static get styles(){return[J,H`
        :host {
          display: inline-block;
          font-size: 14px;
          color: #fff;
        }
        button {
          position: relative;
          user-select: none;
          border: none;
          background: none;
          font-family: inherit;
          font-size: inherit;
          cursor: pointer;
          letter-spacing: 1.25px;
          text-transform: uppercase;
          text-align: center;
          padding: 16px;
          color: inherit;
          outline: none;
          border-radius: 50%;
        }
        button[disabled] {
          opacity: 0.6 !important;
          background: rgba(0, 0, 0, 0.07);
          cursor: default;
          pointer-events: none;
        }
        button::-moz-focus-inner {
          border: 0;
        }
        button ::slotted(*) {
          position: relative;
          font-size: var(--wired-icon-size, 24px);
          transition: transform 0.2s ease, opacity 0.2s ease;
          opacity: 0.85;
        }
        path {
          stroke: var(--wired-fab-bg-color, #018786);
          stroke-width: 3;
          fill: transparent;
        }

        button:focus ::slotted(*) {
          opacity: 1;
        }
        button:active ::slotted(*) {
          opacity: 1;
          transform: scale(1.15);
        }
      `]}render(){return U`
    <button ?disabled="${this.disabled}">
      <div id="overlay">
        <svg></svg>
      </div>
      <slot @slotchange="${this.wiredRender}"></slot>
    </button>
    `}canvasSize(){if(this.button){let e=this.button.getBoundingClientRect();return[e.width,e.height]}return this.lastSize}draw(e,t){let n=Math.min(t[0],t[1]),r=hv(n/2,n/2,n,n,this.seed);e.appendChild(r)}};t2([K({type:Boolean,reflect:!0}),n2(`design:type`,Object)],r2.prototype,`disabled`,void 0),t2([q(`button`),n2(`design:type`,HTMLButtonElement)],r2.prototype,`button`,void 0),r2=t2([G(`wired-fab`)],r2);var i2=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},a2=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},o2=class extends Y{constructor(){super(...arguments),this.disabled=!1}static get styles(){return[J,H`
        :host {
          display: inline-block;
          font-size: 14px;
        }
        path {
          transition: transform 0.05s ease;
        }
        button {
          position: relative;
          user-select: none;
          border: none;
          background: none;
          font-family: inherit;
          font-size: inherit;
          cursor: pointer;
          letter-spacing: 1.25px;
          text-transform: uppercase;
          text-align: center;
          padding: 10px;
          color: inherit;
          outline: none;
          border-radius: 50%;
        }
        button[disabled] {
          opacity: 0.6 !important;
          background: rgba(0, 0, 0, 0.07);
          cursor: default;
          pointer-events: none;
        }
        button:active path {
          transform: scale(0.97) translate(1.5%, 1.5%);
        }
        button:focus path {
          stroke-width: 1.5;
        }
        button::-moz-focus-inner {
          border: 0;
        }
        button ::slotted(*) {
          position: relative;
          font-size: var(--wired-icon-size, 24px);
        }
      `]}render(){return U`
    <button ?disabled="${this.disabled}">
      <slot @slotchange="${this.wiredRender}"></slot>
      <div id="overlay">
        <svg></svg>
      </div>
    </button>
    `}canvasSize(){if(this.button){let e=this.button.getBoundingClientRect();return[e.width,e.height]}return this.lastSize}draw(e,t){let n=Math.min(t[0],t[1]);e.setAttribute(`width`,`${n}`),e.setAttribute(`height`,`${n}`),pv(e,n/2,n/2,n,n,this.seed)}};i2([K({type:Boolean,reflect:!0}),a2(`design:type`,Object)],o2.prototype,`disabled`,void 0),i2([q(`button`),a2(`design:type`,HTMLButtonElement)],o2.prototype,`button`,void 0),o2=i2([G(`wired-icon-button`)],o2);var s2=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},c2=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},l2=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=`,u2=class extends Y{constructor(){super(),this.elevation=1,this.src=l2,this.roAttached=!1,window.ResizeObserver&&(this.resizeObserver=new window.ResizeObserver(()=>{this.svg&&this.wiredRender()}))}static get styles(){return[J,H`
        :host {
          display: inline-block;
          position: relative;
          line-height: 1;
          padding: 3px;
        }
        img {
          display: block;
          box-sizing: border-box;
          max-width: 100%;
          max-height: 100%;
        }
        path {
          stroke-width: 1;
        }
      `]}render(){return U`
    <img src="${this.src}">
    <div id="overlay"><svg></svg></div>
    `}updated(){super.updated(),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.roAttached||=(this.resizeObserver&&this.resizeObserver.observe?this.resizeObserver.observe(this):this.windowResizeHandler||(this.windowResizeHandler=()=>this.wiredRender(),window.addEventListener(`resize`,this.windowResizeHandler,{passive:!0})),!0)}detachResizeListener(){this.resizeObserver&&this.resizeObserver.unobserve&&this.resizeObserver.unobserve(this),this.windowResizeHandler&&window.removeEventListener(`resize`,this.windowResizeHandler),this.roAttached=!1}canvasSize(){let e=this.getBoundingClientRect(),t=Math.min(Math.max(1,this.elevation),5);return[e.width+(t-1)*2,e.height+(t-1)*2]}draw(e,t){let n=Math.min(Math.max(1,this.elevation),5),r={width:t[0]-(n-1)*2,height:t[1]-(n-1)*2};dv(e,2,2,r.width-4,r.height-4,this.seed);for(let t=1;t<n;t++)Z(e,t*2,r.height-4+t*2,r.width-4+t*2,r.height-4+t*2,this.seed).style.opacity=`${(85-t*10)/100}`,Z(e,r.width-4+t*2,r.height-4+t*2,r.width-4+t*2,t*2,this.seed).style.opacity=`${(85-t*10)/100}`,Z(e,t*2,r.height-4+t*2,r.width-4+t*2,r.height-4+t*2,this.seed).style.opacity=`${(85-t*10)/100}`,Z(e,r.width-4+t*2,r.height-4+t*2,r.width-4+t*2,t*2,this.seed).style.opacity=`${(85-t*10)/100}`}};s2([K({type:Number}),c2(`design:type`,Object)],u2.prototype,`elevation`,void 0),s2([K({type:String}),c2(`design:type`,String)],u2.prototype,`src`,void 0),u2=s2([G(`wired-image`),c2(`design:paramtypes`,[])],u2);var Q=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},d2=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},$=class extends Y{constructor(){super(),this.disabled=!1,this.placeholder=``,this.type=`text`,this.autocomplete=``,this.autocapitalize=``,this.autocorrect=``,this.required=!1,this.autofocus=!1,this.readonly=!1,this.roAttached=!1,window.ResizeObserver&&(this.resizeObserver=new window.ResizeObserver(()=>{this.svg&&this.wiredRender(!0)}))}static get styles(){return[J,H`
        :host {
          display: inline-block;
          position: relative;
          padding: 5px;
          font-family: sans-serif;
          width: 150px;
          outline: none;
        }
        :host([disabled]) {
          opacity: 0.6 !important;
          cursor: default;
          pointer-events: none;
        }
        :host([disabled]) svg {
          background: rgba(0, 0, 0, 0.07);
        }
        input {
          display: block;
          width: 100%;
          box-sizing: border-box;
          outline: none;
          border: none;
          font-family: inherit;
          font-size: inherit;
          font-weight: inherit;
          color: inherit;
          padding: 6px;
        }
        input:focus + div path {
          stroke-width: 1.5;
        }
      `]}render(){return U`
    <input name="${this.name}" type="${this.type}" placeholder="${this.placeholder}" ?disabled="${this.disabled}"
      ?required="${this.required}" autocomplete="${this.autocomplete}" ?autofocus="${this.autofocus}" minlength="${this.minlength}"
      maxlength="${this.maxlength}" min="${this.min}" max="${this.max}" step="${this.step}" ?readonly="${this.readonly}"
      size="${this.size}" autocapitalize="${this.autocapitalize}" autocorrect="${this.autocorrect}" 
      @change="${this.refire}" @input="${this.refire}">
    <div id="overlay">
      <svg></svg>
    </div>
    `}get input(){return this.textInput}get value(){let e=this.input;return e&&e.value||``}set value(e){if(this.shadowRoot){let t=this.input;if(t){t.value=e;return}}this.pendingValue=e}firstUpdated(){this.value=this.pendingValue||this.value||this.getAttribute(`value`)||``,delete this.pendingValue}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){dv(e,2,2,t[0]-2,t[1]-2,this.seed)}refire(e){e.stopPropagation(),this.fire(e.type,{sourceEvent:e})}focus(){this.textInput?this.textInput.focus():super.focus()}updated(){super.updated(),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.roAttached||=(this.textInput&&this.resizeObserver&&this.resizeObserver.observe(this.textInput),!0)}detachResizeListener(){this.textInput&&this.resizeObserver&&this.resizeObserver.unobserve(this.textInput),this.roAttached=!1}};Q([K({type:Boolean,reflect:!0}),d2(`design:type`,Object)],$.prototype,`disabled`,void 0),Q([K({type:String}),d2(`design:type`,Object)],$.prototype,`placeholder`,void 0),Q([K({type:String}),d2(`design:type`,String)],$.prototype,`name`,void 0),Q([K({type:String}),d2(`design:type`,String)],$.prototype,`min`,void 0),Q([K({type:String}),d2(`design:type`,String)],$.prototype,`max`,void 0),Q([K({type:String}),d2(`design:type`,String)],$.prototype,`step`,void 0),Q([K({type:String}),d2(`design:type`,Object)],$.prototype,`type`,void 0),Q([K({type:String}),d2(`design:type`,Object)],$.prototype,`autocomplete`,void 0),Q([K({type:String}),d2(`design:type`,Object)],$.prototype,`autocapitalize`,void 0),Q([K({type:String}),d2(`design:type`,Object)],$.prototype,`autocorrect`,void 0),Q([K({type:Boolean}),d2(`design:type`,Object)],$.prototype,`required`,void 0),Q([K({type:Boolean}),d2(`design:type`,Object)],$.prototype,`autofocus`,void 0),Q([K({type:Boolean}),d2(`design:type`,Object)],$.prototype,`readonly`,void 0),Q([K({type:Number}),d2(`design:type`,Number)],$.prototype,`minlength`,void 0),Q([K({type:Number}),d2(`design:type`,Number)],$.prototype,`maxlength`,void 0),Q([K({type:Number}),d2(`design:type`,Number)],$.prototype,`size`,void 0),Q([q(`input`),d2(`design:type`,HTMLInputElement)],$.prototype,`textInput`,void 0),$=Q([G(`wired-input`),d2(`design:paramtypes`,[])],$);var f2=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},p2=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},m2=class extends Y{constructor(){super(...arguments),this.elevation=1}static get styles(){return[J,H`
        :host {
          display: inline-block;
          position: relative;
        }
        a, a:hover, a:visited {
          color: inherit;
          outline: none;
          display: inline-block;
          white-space: nowrap;
          text-decoration: none;
          border: none;
        }
        path {
          stroke: var(--wired-link-decoration-color, blue);
          stroke-opacity: 0.45;
        }
        a:focus path {
          stroke-opacity: 1;
        }
      `]}render(){return U`
    <a href="${this.href}" target="${this.target||``}">
      <slot></slot>
      <div id="overlay"><svg></svg></div>
    </a>
    `}focus(){this.anchor?this.anchor.focus():super.focus()}canvasSize(){if(this.anchor){let e=this.anchor.getBoundingClientRect(),t=Math.min(Math.max(1,this.elevation),5);return[e.width,e.height+(t-1)*2]}return this.lastSize}draw(e,t){let n=Math.min(Math.max(1,this.elevation),5),r={width:t[0],height:t[1]-(n-1)*2};for(let t=0;t<n;t++)Z(e,0,r.height+t*2-2,r.width,r.height+t*2-2,this.seed),Z(e,0,r.height+t*2-2,r.width,r.height+t*2-2,this.seed)}};f2([K({type:Number}),p2(`design:type`,Object)],m2.prototype,`elevation`,void 0),f2([K({type:String}),p2(`design:type`,String)],m2.prototype,`href`,void 0),f2([K({type:String}),p2(`design:type`,String)],m2.prototype,`target`,void 0),f2([q(`a`),p2(`design:type`,HTMLAnchorElement)],m2.prototype,`anchor`,void 0),m2=f2([G(`wired-link`)],m2);var h2=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},g2=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},_2=class extends Y{constructor(){super(...arguments),this.horizontal=!1,this.itemNodes=[],this.itemClickHandler=this.onItemClick.bind(this)}static get styles(){return[J,H`
      :host {
        display: inline-block;
        font-family: inherit;
        position: relative;
        padding: 5px;
        outline: none;
      }
      :host(:focus) path {
        stroke-width: 1.5;
      }
      ::slotted(wired-item) {
        display: block;
      }
      :host(.wired-horizontal) ::slotted(wired-item) {
        display: inline-block;
      }
      `]}render(){return U`
    <slot id="slot" @slotchange="${()=>this.requestUpdate()}"></slot>
    <div id="overlay">
      <svg id="svg"></svg>
    </div>
    `}firstUpdated(){this.setAttribute(`role`,`listbox`),this.tabIndex=+(this.getAttribute(`tabindex`)||0),this.refreshSelection(),this.addEventListener(`click`,this.itemClickHandler),this.addEventListener(`keydown`,e=>{switch(e.keyCode){case 37:case 38:e.preventDefault(),this.selectPrevious();break;case 39:case 40:e.preventDefault(),this.selectNext()}})}updated(){if(super.updated(),this.horizontal?this.classList.add(`wired-horizontal`):this.classList.remove(`wired-horizontal`),!this.itemNodes.length){this.itemNodes=[];let e=this.shadowRoot.getElementById(`slot`).assignedNodes();if(e&&e.length)for(let t=0;t<e.length;t++){let n=e[t];n.tagName===`WIRED-ITEM`&&(n.setAttribute(`role`,`option`),this.itemNodes.push(n))}}}onItemClick(e){e.stopPropagation(),this.selected=e.target.value,this.refreshSelection(),this.fireSelected()}refreshSelection(){this.lastSelectedItem&&(this.lastSelectedItem.selected=!1,this.lastSelectedItem.removeAttribute(`aria-selected`));let e=this.shadowRoot.getElementById(`slot`).assignedNodes();if(e){let t=null;for(let n=0;n<e.length;n++){let r=e[n];if(r.tagName===`WIRED-ITEM`){let e=r.value||``;if(this.selected&&e===this.selected){t=r;break}}}this.lastSelectedItem=t||void 0,this.lastSelectedItem&&(this.lastSelectedItem.selected=!0,this.lastSelectedItem.setAttribute(`aria-selected`,`true`)),this.value=t?{value:t.value||``,text:t.textContent||``}:void 0}}fireSelected(){this.fire(`selected`,{selected:this.selected})}selectPrevious(){let e=this.itemNodes;if(e.length){let t=-1;for(let n=0;n<e.length;n++)if(e[n]===this.lastSelectedItem){t=n;break}t<0?t=0:t===0?t=e.length-1:t--,this.selected=e[t].value||``,this.refreshSelection(),this.fireSelected()}}selectNext(){let e=this.itemNodes;if(e.length){let t=-1;for(let n=0;n<e.length;n++)if(e[n]===this.lastSelectedItem){t=n;break}t<0||t>=e.length-1?t=0:t++,this.selected=e[t].value||``,this.refreshSelection(),this.fireSelected()}}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){dv(e,0,0,t[0],t[1],this.seed)}};h2([K({type:Object}),g2(`design:type`,Object)],_2.prototype,`value`,void 0),h2([K({type:String}),g2(`design:type`,String)],_2.prototype,`selected`,void 0),h2([K({type:Boolean}),g2(`design:type`,Object)],_2.prototype,`horizontal`,void 0),_2=h2([G(`wired-listbox`)],_2);var e4=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},t4=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},n4=class extends Y{constructor(){super(...arguments),this.value=0,this.min=0,this.max=100,this.percentage=!1}static get styles(){return[J,H`
      :host {
        display: inline-block;
        position: relative;
        width: 400px;
        height: 42px;
        font-family: sans-serif;
      }
      .labelContainer {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .progressLabel {
        color: var(--wired-progress-label-color, #000);
        font-size: var(--wired-progress-font-size, 14px);
        background: var(--wired-progress-label-background, rgba(255,255,255,0.9));
        padding: 2px 6px;
        border-radius: 4px;
        letter-spacing: 1.25px;
      }
      path.progbox {
        stroke: var(--wired-progress-color, rgba(0, 0, 200, 0.8));
        stroke-width: 2.75;
        fill: none;
      }
      .overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        pointer-events: none;
      }
      `]}render(){return U`
    <div id="overlay" class="overlay">
      <svg></svg>
    </div>
    <div class="overlay labelContainer">
      <div class="progressLabel">${this.getProgressLabel()}</div>
    </div>
    `}getProgressLabel(){return this.percentage?this.max===this.min?`%`:Math.floor((this.value-this.min)/(this.max-this.min)*100)+`%`:``+this.value}wiredRender(e=!1){super.wiredRender(e),this.refreshProgressFill()}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){dv(e,2,2,t[0]-2,t[1]-2,this.seed)}refreshProgressFill(){if(this.progBox&&=(this.progBox.parentElement&&this.progBox.parentElement.removeChild(this.progBox),void 0),this.svg){let e=0,t=this.getBoundingClientRect();if(this.max>this.min){e=(this.value-this.min)/(this.max-this.min);let n=t.width*Math.max(0,Math.min(e,100));this.progBox=mv([[0,0],[n,0],[n,t.height],[0,t.height]],this.seed),this.svg.appendChild(this.progBox),this.progBox.classList.add(`progbox`)}}}};e4([K({type:Number}),t4(`design:type`,Object)],n4.prototype,`value`,void 0),e4([K({type:Number}),t4(`design:type`,Object)],n4.prototype,`min`,void 0),e4([K({type:Number}),t4(`design:type`,Object)],n4.prototype,`max`,void 0),e4([K({type:Boolean}),t4(`design:type`,Object)],n4.prototype,`percentage`,void 0),n4=e4([G(`wired-progress`)],n4);var r4=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},i4=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},a4=class extends Y{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.focused=!1}static get styles(){return[J,H`
      :host {
        display: inline-block;
        font-family: inherit;
      }
      :host([disabled]) {
        opacity: 0.6 !important;
        cursor: default;
        pointer-events: none;
      }
      :host([disabled]) svg {
        background: rgba(0, 0, 0, 0.07);
      }

      #container {
        display: flex;
        flex-direction: row;
        position: relative;
        user-select: none;
        min-height: 24px;
        cursor: pointer;
      }
      span {
        margin-left: 1.5ex;
        line-height: 24px;
      }
      input {
        opacity: 0;
      }
      path {
        stroke: var(--wired-radio-icon-color, currentColor);
        stroke-width: var(--wired-radio-default-swidth, 0.7);
      }
      g path {
        stroke-width: 0;
        fill: var(--wired-radio-icon-color, currentColor);
      }
      #container.focused {
        --wired-radio-default-swidth: 1.5;
      }
      `]}focus(){this.input?this.input.focus():super.focus()}wiredRender(e=!1){super.wiredRender(e),this.refreshCheckVisibility()}render(){return U`
    <label id="container" class="${this.focused?`focused`:``}">
      <input type="checkbox" .checked="${this.checked}" ?disabled="${this.disabled}" 
        @change="${this.onChange}"
        @focus="${()=>this.focused=!0}"
        @blur="${()=>this.focused=!1}">
      <span><slot></slot></span>
      <div id="overlay"><svg></svg></div>
    </label>
    `}onChange(){this.checked=this.input.checked,this.refreshCheckVisibility(),this.fire(`change`,{checked:this.checked})}canvasSize(){return[24,24]}draw(e,t){pv(e,t[0]/2,t[1]/2,t[0],t[1],this.seed),this.svgCheck=lv(`g`),e.appendChild(this.svgCheck);let n=Math.max(t[0]*.6,5),r=Math.max(t[1]*.6,5);pv(this.svgCheck,t[0]/2,t[1]/2,n,r,this.seed)}refreshCheckVisibility(){this.svgCheck&&(this.svgCheck.style.display=this.checked?``:`none`)}};r4([K({type:Boolean}),i4(`design:type`,Object)],a4.prototype,`checked`,void 0),r4([K({type:Boolean,reflect:!0}),i4(`design:type`,Object)],a4.prototype,`disabled`,void 0),r4([K({type:String}),i4(`design:type`,String)],a4.prototype,`name`,void 0),r4([K(),i4(`design:type`,Object)],a4.prototype,`focused`,void 0),r4([q(`input`),i4(`design:type`,HTMLInputElement)],a4.prototype,`input`,void 0),a4=r4([G(`wired-radio`)],a4);var o4=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},s4=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},c4=class extends d1{constructor(){super(...arguments),this.radioNodes=[],this.checkListener=this.handleChecked.bind(this)}static get styles(){return H`
      :host {
        display: inline-block;
        font-family: inherit;
        outline: none;
      }
      :host ::slotted(*) {
        padding: var(--wired-radio-group-item-padding, 5px);
      }
    `}render(){return U`<slot id="slot" @slotchange="${this.slotChange}"></slot>`}connectedCallback(){super.connectedCallback(),this.addEventListener(`change`,this.checkListener)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`change`,this.checkListener)}handleChecked(e){let t=e.detail.checked,n=e.target,r=n.name||``;t?(this.selected=t&&r||``,this.fireSelected()):n.checked=!0}slotChange(){this.requestUpdate()}firstUpdated(){this.setAttribute(`role`,`radiogroup`),this.tabIndex=+(this.getAttribute(`tabindex`)||0),this.addEventListener(`keydown`,e=>{switch(e.keyCode){case 37:case 38:e.preventDefault(),this.selectPrevious();break;case 39:case 40:e.preventDefault(),this.selectNext()}})}updated(){let e=this.shadowRoot.getElementById(`slot`).assignedNodes();if(this.radioNodes=[],e&&e.length)for(let t=0;t<e.length;t++){let n=e[t];if(n.tagName===`WIRED-RADIO`){this.radioNodes.push(n);let e=n.name||``;n.checked=!!(this.selected&&e===this.selected)}}}selectPrevious(){let e=this.radioNodes;if(e.length){let t=null,n=-1;if(this.selected){for(let t=0;t<e.length;t++)if(e[t].name===this.selected){n=t;break}n<0?t=e[0]:(--n<0&&(n=e.length-1),t=e[n])}else t=e[0];t&&(t.focus(),this.selected=t.name,this.fireSelected())}}selectNext(){let e=this.radioNodes;if(e.length){let t=null,n=-1;if(this.selected){for(let t=0;t<e.length;t++)if(e[t].name===this.selected){n=t;break}n<0?t=e[0]:(++n>=e.length&&(n=0),t=e[n])}else t=e[0];t&&(t.focus(),this.selected=t.name,this.fireSelected())}}fireSelected(){_1(this,`selected`,{selected:this.selected})}};o4([K({type:String}),s4(`design:type`,String)],c4.prototype,`selected`,void 0),c4=o4([G(`wired-radio-group`)],c4);var l4=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},u4=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},d4=class extends Y{constructor(){super(...arguments),this.disabled=!1,this.placeholder=``,this.autocomplete=``,this.autocorrect=``,this.autofocus=!1}static get styles(){return[J,H`
        :host {
          display: inline-block;
          position: relative;
          padding: 10px 40px 10px 5px;
          font-family: sans-serif;
          width: 180px;
          outline: none;
        }
        :host([disabled]) {
          opacity: 0.6 !important;
          cursor: default;
          pointer-events: none;
        }
        :host([disabled]) svg {
          background: rgba(0, 0, 0, 0.07);
        }
        input {
          display: block;
          width: 100%;
          box-sizing: border-box;
          outline: none;
          border: none;
          font-family: inherit;
          font-size: inherit;
          font-weight: inherit;
          color: inherit;
          padding: 6px;
        }
        
        input[type=search]::-ms-clear {  display: none; width : 0; height: 0; }
        input[type=search]::-ms-reveal {  display: none; width : 0; height: 0; }
        input[type="search"]::-webkit-search-decoration,
        input[type="search"]::-webkit-search-cancel-button,
        input[type="search"]::-webkit-search-results-button,
        input[type="search"]::-webkit-search-results-decoration {
          display: none;
        }

        .thicker path {
          stroke-width: 1.5;
        }

        button {
          position: absolute;
          top: 0;
          right: 2px;
          width: 32px;
          height: 100%;
          box-sizing: border-box;
          background: none;
          border: none;
          cursor: pointer;
          outline: none;
          opacity: 0;
        }
      `]}render(){return U`
    <input type="search" placeholder="${this.placeholder}" ?disabled="${this.disabled}"
      autocomplete="${this.autocomplete}" ?autofocus="${this.autofocus}" 
      autocapitalize="${this.autocapitalize}" autocorrect="${this.autocorrect}" 
      @change="${this.refire}" @input="${this.refire}">
    <div id="overlay">
      <svg></svg>
    </div>
    <button @click="${()=>this.value=``}"></button>
    `}get input(){return this.textInput}get value(){let e=this.input;return e&&e.value||``}set value(e){if(this.shadowRoot){let t=this.input;t&&(t.value=e),this.refreshIconState()}else this.pendingValue=e}wiredRender(e=!1){super.wiredRender(e),this.refreshIconState()}firstUpdated(){this.value=this.pendingValue||this.value||this.getAttribute(`value`)||``,delete this.pendingValue}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){dv(e,2,2,t[0]-2,t[1]-2,this.seed),this.searchIcon=lv(`g`),this.searchIcon.classList.add(`thicker`),e.appendChild(this.searchIcon),pv(this.searchIcon,t[0]-30,(t[1]-30)/2+10,20,20,this.seed),Z(this.searchIcon,t[0]-10,(t[1]-30)/2+30,t[0]-25,(t[1]-30)/2+15,this.seed),this.closeIcon=lv(`g`),this.closeIcon.classList.add(`thicker`),e.appendChild(this.closeIcon),Z(this.closeIcon,t[0]-33,(t[1]-30)/2+2,t[0]-7,(t[1]-30)/2+28,this.seed),Z(this.closeIcon,t[0]-7,(t[1]-30)/2+2,t[0]-33,(t[1]-30)/2+28,this.seed)}refreshIconState(){this.searchIcon&&this.closeIcon&&(this.searchIcon.style.display=this.value.trim()?`none`:``,this.closeIcon.style.display=this.value.trim()?``:`none`)}refire(e){this.refreshIconState(),e.stopPropagation(),this.fire(e.type,{sourceEvent:e})}};l4([K({type:Boolean,reflect:!0}),u4(`design:type`,Object)],d4.prototype,`disabled`,void 0),l4([K({type:String}),u4(`design:type`,Object)],d4.prototype,`placeholder`,void 0),l4([K({type:String}),u4(`design:type`,Object)],d4.prototype,`autocomplete`,void 0),l4([K({type:String}),u4(`design:type`,Object)],d4.prototype,`autocorrect`,void 0),l4([K({type:Boolean}),u4(`design:type`,Object)],d4.prototype,`autofocus`,void 0),l4([q(`input`),u4(`design:type`,HTMLInputElement)],d4.prototype,`textInput`,void 0),d4=l4([G(`wired-search-input`)],d4);var f4=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},p4=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},m4=class extends Y{constructor(){super(...arguments),this.min=0,this.max=100,this.step=1,this.disabled=!1,this.canvasWidth=300}static get styles(){return[J,H`
      :host {
        display: inline-block;
        position: relative;
        width: 300px;
        box-sizing: border-box;
      }
      :host([disabled]) {
        opacity: 0.45 !important;
        cursor: default;
        pointer-events: none;
        background: rgba(0, 0, 0, 0.07);
        border-radius: 5px;
      }
      input[type=range] {
        width: 100%;
        height: 40px;
        box-sizing: border-box;
        margin: 0;
        -webkit-appearance: none;
        background: transparent;
        outline: none;
        position: relative;
      }
      input[type=range]:focus {
        outline: none;
      }
      input[type=range]::-ms-track {
        width: 100%;
        cursor: pointer;
        background: transparent;
        border-color: transparent;
        color: transparent;
      }
      input[type=range]::-moz-focus-outer {
        outline: none;
        border: 0;
      }
      input[type=range]::-moz-range-thumb {
        border-radius: 50px;
        background: none;
        cursor: pointer;
        border: none;
        margin: 0;
        height: 20px;
        width: 20px;
        line-height: 1;
      }
      input[type=range]::-webkit-slider-thumb {
        -webkit-appearance: none;
        border-radius: 50px;
        background: none;
        cursor: pointer;
        border: none;
        height: 20px;
        width: 20px;
        margin: 0;
        line-height: 1;
      }
      .knob{
        fill: var(--wired-slider-knob-color, rgb(51, 103, 214));
        stroke: var(--wired-slider-knob-color, rgb(51, 103, 214));
      }
      .bar {
        stroke: var(--wired-slider-bar-color, rgb(0, 0, 0));
      }
      input:focus + div svg .knob {
        stroke: var(--wired-slider-knob-outline-color, #000);
        fill-opacity: 0.8;
      }
      `]}get value(){return this.input?+this.input.value:this.min}set value(e){this.input?this.input.value=`${e}`:this.pendingValue=e,this.updateThumbPosition()}firstUpdated(){this.value=this.pendingValue||+(this.getAttribute(`value`)||this.value||this.min),delete this.pendingValue}render(){return U`
    <div id="container">
      <input type="range" 
        min="${this.min}"
        max="${this.max}"
        step="${this.step}"
        ?disabled="${this.disabled}"
        @input="${this.onInput}">
      <div id="overlay">
        <svg></svg>
      </div>
    </div>
    `}focus(){this.input?this.input.focus():super.focus()}onInput(e){e.stopPropagation(),this.updateThumbPosition(),this.input&&this.fire(`change`,{value:+this.input.value})}wiredRender(e=!1){super.wiredRender(e),this.updateThumbPosition()}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){this.canvasWidth=t[0];let n=Math.round(t[1]/2);Z(e,0,n,t[0],n,this.seed).classList.add(`bar`),this.knob=pv(e,10,n,20,20,this.seed),this.knob.classList.add(`knob`)}updateThumbPosition(){if(this.input){let e=+this.input.value,t=Math.max(this.step,this.max-this.min),n=(e-this.min)/t;this.knob&&(this.knob.style.transform=`translateX(${n*(this.canvasWidth-20)}px)`)}}};f4([K({type:Number}),p4(`design:type`,Object)],m4.prototype,`min`,void 0),f4([K({type:Number}),p4(`design:type`,Object)],m4.prototype,`max`,void 0),f4([K({type:Number}),p4(`design:type`,Object)],m4.prototype,`step`,void 0),f4([K({type:Boolean,reflect:!0}),p4(`design:type`,Object)],m4.prototype,`disabled`,void 0),f4([q(`input`),p4(`design:type`,HTMLInputElement)],m4.prototype,`input`,void 0),m4=f4([G(`wired-slider`)],m4);var h4=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},g4=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},_4=class extends Y{constructor(){super(...arguments),this.spinning=!1,this.duration=1500,this.value=0,this.timerstart=0,this.frame=0}static get styles(){return[J,H`
        :host {
          display: inline-block;
          position: relative;
        }
        path {
          stroke: currentColor;
          stroke-opacity: 0.65;
          stroke-width: 1.5;
          fill: none;
        }
        .knob {
          stroke-width: 2.8 !important;
          stroke-opacity: 1;
        }
      `]}render(){return U`<svg></svg>`}canvasSize(){return[76,76]}draw(e,t){pv(e,t[0]/2,t[1]/2,Math.floor(t[0]*.8),Math.floor(.8*t[1]),this.seed),this.knob=hv(0,0,20,20,this.seed),this.knob.classList.add(`knob`),e.appendChild(this.knob),this.updateCursor()}updateCursor(){if(this.knob){let e=[Math.round(38+25*Math.cos(this.value*Math.PI*2)),Math.round(38+25*Math.sin(this.value*Math.PI*2))];this.knob.style.transform=`translate3d(${e[0]}px, ${e[1]}px, 0) rotateZ(${Math.round(this.value*360*2)}deg)`}}updated(){super.updated(),this.spinning?this.startSpinner():this.stopSpinner()}startSpinner(){this.stopSpinner(),this.value=0,this.timerstart=0,this.nextTick()}stopSpinner(){this.frame&&=(window.cancelAnimationFrame(this.frame),0)}nextTick(){this.frame=window.requestAnimationFrame(e=>this.tick(e))}tick(e){this.spinning?(this.timerstart||=e,this.value=Math.min(1,(e-this.timerstart)/this.duration),this.updateCursor(),this.value>=1&&(this.value=0,this.timerstart=0),this.nextTick()):this.frame=0}};h4([K({type:Boolean}),g4(`design:type`,Object)],_4.prototype,`spinning`,void 0),h4([K({type:Number}),g4(`design:type`,Object)],_4.prototype,`duration`,void 0),_4=h4([G(`wired-spinner`)],_4);var e3=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},t3=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},n3=class extends Y{constructor(){super(),this.name=``,this.label=``,window.ResizeObserver&&(this.resizeObserver=new window.ResizeObserver(()=>{this.svg&&this.wiredRender()}))}static get styles(){return[J,H`
        :host {
          display: inline-block;
          position: relative;
          padding: 10px;
        }
      `]}render(){return U`
    <div>
      <slot @slotchange="${this.wiredRender}"></slot>
    </div>
    <div id="overlay"><svg></svg></div>
    `}updated(){super.updated(),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.resizeObserver&&this.resizeObserver.observe?this.resizeObserver.observe(this):this.windowResizeHandler||(this.windowResizeHandler=()=>this.wiredRender(),window.addEventListener(`resize`,this.windowResizeHandler,{passive:!0}))}detachResizeListener(){this.resizeObserver&&this.resizeObserver.unobserve&&this.resizeObserver.unobserve(this),this.windowResizeHandler&&window.removeEventListener(`resize`,this.windowResizeHandler)}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){dv(e,2,2,t[0]-4,t[1]-4,this.seed)}};e3([K({type:String}),t3(`design:type`,Object)],n3.prototype,`name`,void 0),e3([K({type:String}),t3(`design:type`,Object)],n3.prototype,`label`,void 0),n3=e3([G(`wired-tab`),t3(`design:paramtypes`,[])],n3);var r3=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},i3=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},a3=class extends d1{constructor(){super(...arguments),this.pages=[],this.pageMap=new Map}static get styles(){return[J,H`
        :host {
          display: block;
          opacity: 1;
        }
        ::slotted(.hidden) {
          display: none !important;
        }
    
        :host ::slotted(.hidden) {
          display: none !important;
        }
        #bar {
          display: -ms-flexbox;
          display: -webkit-flex;
          display: flex;
          -ms-flex-direction: row;
          -webkit-flex-direction: row;
          flex-direction: row;
        }
      `]}render(){return U`
    <div id="bar">
      ${this.pages.map(e=>U`
      <wired-item role="tab" .value="${e.name}" .selected="${e.name===this.selected}" ?aria-selected="${e.name===this.selected}"
        @click="${()=>this.selected=e.name}">${e.label||e.name}</wired-item>
      `)}
    </div>
    <div>
      <slot @slotchange="${this.mapPages}"></slot>
    </div>
    `}mapPages(){if(this.pages=[],this.pageMap.clear(),this.slotElement){let e=this.slotElement.assignedNodes();if(e&&e.length){for(let t=0;t<e.length;t++){let n=e[t];if(n.nodeType===Node.ELEMENT_NODE&&n.tagName.toLowerCase()===`wired-tab`){let e=n;this.pages.push(e);let t=e.getAttribute(`name`)||``;t&&t.trim().split(` `).forEach(t=>{t&&this.pageMap.set(t,e)})}}this.selected||this.pages.length&&(this.selected=this.pages[0].name),this.requestUpdate()}}}firstUpdated(){this.mapPages(),this.tabIndex=+(this.getAttribute(`tabindex`)||0),this.addEventListener(`keydown`,e=>{switch(e.keyCode){case 37:case 38:e.preventDefault(),this.selectPrevious();break;case 39:case 40:e.preventDefault(),this.selectNext()}})}updated(){let e=this.getElement();for(let t=0;t<this.pages.length;t++){let n=this.pages[t];n===e?n.classList.remove(`hidden`):n.classList.add(`hidden`)}this.current=e||void 0,this.current&&this.current.wiredRender&&requestAnimationFrame(()=>requestAnimationFrame(()=>this.current.wiredRender()))}getElement(){let e;return this.selected&&(e=this.pageMap.get(this.selected)),(e||=this.pages[0])||null}selectPrevious(){let e=this.pages;if(e.length){let t=-1;for(let n=0;n<e.length;n++)if(e[n]===this.current){t=n;break}t<0?t=0:t===0?t=e.length-1:t--,this.selected=e[t].name||``}}selectNext(){let e=this.pages;if(e.length){let t=-1;for(let n=0;n<e.length;n++)if(e[n]===this.current){t=n;break}t<0||t>=e.length-1?t=0:t++,this.selected=e[t].name||``}}};r3([K({type:String}),i3(`design:type`,String)],a3.prototype,`selected`,void 0),r3([q(`slot`),i3(`design:type`,HTMLSlotElement)],a3.prototype,`slotElement`,void 0),a3=r3([G(`wired-tabs`)],a3);var o3=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},s3=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},c3=class extends Y{constructor(){super(...arguments),this.disabled=!1,this.rows=2,this.maxrows=0,this.autocomplete=``,this.autofocus=!1,this.inputmode=``,this.placeholder=``,this.required=!1,this.readonly=!1}static get styles(){return[J,H`
        :host {
          display: inline-block;
          position: relative;
          font-family: sans-serif;
          width: 400px;
          outline: none;
          padding: 4px;
        }
        :host([disabled]) {
          opacity: 0.6 !important;
          cursor: default;
          pointer-events: none;
        }
        :host([disabled]) svg {
          background: rgba(0, 0, 0, 0.07);
        }
        textarea {
          position: relative;
          outline: none;
          border: none;
          resize: none;
          background: inherit;
          color: inherit;
          width: 100%;
          font-size: inherit;
          font-family: inherit;
          line-height: inherit;
          text-align: inherit;
          padding: 10px;
          box-sizing: border-box;
        }
      `]}render(){return U`
    <textarea id="textarea" autocomplete="${this.autocomplete}" ?autofocus="${this.autofocus}" inputmode="${this.inputmode}"
      placeholder="${this.placeholder}" ?readonly="${this.readonly}" ?required="${this.required}" ?disabled="${this.disabled}"
      rows="${this.rows}" minlength="${this.minlength}" maxlength="${this.maxlength}"
      @change="${this.refire}" @input="${this.refire}"></textarea>
    <div id="overlay">
      <svg></svg>
    </div>
    `}get textarea(){return this.textareaInput}get value(){let e=this.textarea;return e&&e.value||``}set value(e){if(this.shadowRoot){let t=this.textarea;if(t){t.value=e;return}}this.pendingValue=e}firstUpdated(){this.value=this.pendingValue||this.value||this.getAttribute(`value`)||``,delete this.pendingValue}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){dv(e,4,4,t[0]-4,t[1]-4,this.seed)}refire(e){e.stopPropagation(),this.fire(e.type,{sourceEvent:e})}};o3([K({type:Boolean,reflect:!0}),s3(`design:type`,Object)],c3.prototype,`disabled`,void 0),o3([K({type:Number}),s3(`design:type`,Object)],c3.prototype,`rows`,void 0),o3([K({type:Number}),s3(`design:type`,Object)],c3.prototype,`maxrows`,void 0),o3([K({type:String}),s3(`design:type`,Object)],c3.prototype,`autocomplete`,void 0),o3([K({type:Boolean}),s3(`design:type`,Object)],c3.prototype,`autofocus`,void 0),o3([K({type:String}),s3(`design:type`,Object)],c3.prototype,`inputmode`,void 0),o3([K({type:String}),s3(`design:type`,Object)],c3.prototype,`placeholder`,void 0),o3([K({type:Boolean}),s3(`design:type`,Object)],c3.prototype,`required`,void 0),o3([K({type:Boolean}),s3(`design:type`,Object)],c3.prototype,`readonly`,void 0),o3([K({type:Number}),s3(`design:type`,Number)],c3.prototype,`minlength`,void 0),o3([K({type:Number}),s3(`design:type`,Number)],c3.prototype,`maxlength`,void 0),o3([q(`textarea`),s3(`design:type`,HTMLTextAreaElement)],c3.prototype,`textareaInput`,void 0),c3=o3([G(`wired-textarea`)],c3);var l3=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},u3=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},d3=class extends Y{constructor(){super(...arguments),this.checked=!1,this.disabled=!1}static get styles(){return[J,H`
      :host {
        display: inline-block;
        cursor: pointer;
        position: relative;
        outline: none;
      }
      :host([disabled]) {
        opacity: 0.4 !important;
        cursor: default;
        pointer-events: none;
      }
      :host([disabled]) svg {
        background: rgba(0, 0, 0, 0.07);
      }
      input {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        cursor: pointer;
        opacity: 0;
      }
      .knob {
        transition: transform 0.3s ease;
      }
      .knob path {
        stroke-width: 0.7;
      }
      .knob.checked {
        transform: translateX(48px);
      }
      path.knobfill {
        stroke-width: 3 !important;
        fill: transparent;
      }
      .knob.unchecked path.knobfill {
        stroke: var(--wired-toggle-off-color, gray);
      }
      .knob.checked path.knobfill {
        stroke: var(--wired-toggle-on-color, rgb(63, 81, 181));
      }
      `]}render(){return U`
    <div style="position: relative;">
      <svg></svg>
      <input type="checkbox" .checked="${this.checked}" ?disabled="${this.disabled}"  @change="${this.onChange}">
    </div>
    `}focus(){this.input?this.input.focus():super.focus()}wiredRender(e=!1){super.wiredRender(e),this.refreshKnob()}onChange(){this.checked=this.input.checked,this.refreshKnob(),this.fire(`change`,{checked:this.checked})}canvasSize(){return[80,34]}draw(e,t){dv(e,16,8,t[0]-32,18,this.seed).classList.add(`toggle-bar`),this.knob=lv(`g`),this.knob.classList.add(`knob`),e.appendChild(this.knob);let n=hv(16,16,32,32,this.seed);n.classList.add(`knobfill`),this.knob.appendChild(n),pv(this.knob,16,16,32,32,this.seed)}refreshKnob(){if(this.knob){let e=this.knob.classList;this.checked?(e.remove(`unchecked`),e.add(`checked`)):(e.remove(`checked`),e.add(`unchecked`))}}};l3([K({type:Boolean}),u3(`design:type`,Object)],d3.prototype,`checked`,void 0),l3([K({type:Boolean,reflect:!0}),u3(`design:type`,Object)],d3.prototype,`disabled`,void 0),l3([q(`input`),u3(`design:type`,HTMLInputElement)],d3.prototype,`input`,void 0),d3=l3([G(`wired-toggle`)],d3);var f3=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},p3=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},m3=class extends Y{constructor(){super(),this.src=``,this.autoplay=!1,this.loop=!1,this.muted=!1,this.playsinline=!1,this.playing=!1,this.timeDisplay=``,window.ResizeObserver&&(this.resizeObserver=new window.ResizeObserver(()=>{this.svg&&this.wiredRender()}))}static get styles(){return[J,H`
        :host {
          display: inline-block;
          position: relative;
          line-height: 1;
          padding: 3px 3px 68px;
          --wired-progress-color: var(--wired-video-highlight-color, rgb(51, 103, 214));
          --wired-slider-knob-color: var(--wired-video-highlight-color, rgb(51, 103, 214));
        }
        video {
          display: block;
          box-sizing: border-box;
          max-width: 100%;
          max-height: 100%;
        }
        path {
          stroke-width: 1;
        }
        #controls {
          position: absolute;
          pointer-events: auto;
          left: 0;
          bottom: 0;
          width: 100%;
          box-sizing: border-box;
          height: 70px;
        }
        .layout.horizontal {
          display: -ms-flexbox;
          display: -webkit-flex;
          display: flex;
          -ms-flex-direction: row;
          -webkit-flex-direction: row;
          flex-direction: row;
          -ms-flex-align: center;
          -webkit-align-items: center;
          align-items: center;
          padding: 5px 10px;
        }
        .flex {
          -ms-flex: 1 1 0.000000001px;
          -webkit-flex: 1;
          flex: 1;
          -webkit-flex-basis: 0.000000001px;
          flex-basis: 0.000000001px;
        }
        wired-progress {
          display: block;
          width: 100%;
          box-sizing: border-box;
          height: 20px;
          --wired-progress-label-color: transparent;
          --wired-progress-label-background: transparent;
        }
        wired-icon-button span {
          font-size: 16px;
          line-height: 16px;
          width: 16px;
          height: 16px;
          padding: 0px;
          font-family: sans-serif;
          display: inline-block;
        }
        #timeDisplay {
          padding: 0 20px 0 8px;
          font-size: 13px;
        }
        wired-slider {
          display: block;
          max-width: 200px;
          margin: 0 6px 0 auto;
        }
      `]}render(){return U`
    <video 
      .autoplay="${this.autoplay}"
      .loop="${this.loop}"
      .muted="${this.muted}"
      .playsinline="${this.playsinline}"
      src="${this.src}"
      @play="${()=>this.playing=!0}"
      @pause="${()=>this.playing=!1}"
      @canplay="${this.canPlay}"
      @timeupdate="${this.updateTime}">
    </video>
    <div id="overlay">
      <svg></svg>
    </div>
    <div id="controls">
      <wired-progress></wired-progress>
      <div class="horizontal layout center">
        <wired-icon-button @click="${this.togglePause}">
          <span>${this.playing?`||`:`▶`}</span>
        </wired-icon-button>
        <div id="timeDisplay">${this.timeDisplay}</div>
        <div class="flex">
          <wired-slider @change="${this.volumeChange}"></wired-slider>
        </div>
        <div style="width: 24px; height: 24px;">
          <svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" focusable="false" style="pointer-events: none; display: block; width: 100%; height: 100%;"><g><path style="stroke: none; fill: currentColor;" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path></g></svg>
        </div>
      </div>
    </div>
    `}updated(){super.updated(),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.resizeObserver&&this.resizeObserver.observe?this.resizeObserver.observe(this):this.windowResizeHandler||(this.windowResizeHandler=()=>this.wiredRender(),window.addEventListener(`resize`,this.windowResizeHandler,{passive:!0}))}detachResizeListener(){this.resizeObserver&&this.resizeObserver.unobserve&&this.resizeObserver.unobserve(this),this.windowResizeHandler&&window.removeEventListener(`resize`,this.windowResizeHandler)}wiredRender(){super.wiredRender(),this.progressBar&&this.progressBar.wiredRender(!0)}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){dv(e,2,2,t[0]-4,t[1]-4,this.seed)}updateTime(){this.video&&this.progressBar&&(this.progressBar.value=this.video.duration?Math.round(this.video.currentTime/this.video.duration*100):0,this.timeDisplay=`${this.getTimeDisplay(this.video.currentTime)} / ${this.getTimeDisplay(this.video.duration)}`)}getTimeDisplay(e){let t=Math.floor(e/60);return`${t}:${Math.round(e-t*60)}`}togglePause(){this.video&&(this.playing?this.video.pause():this.video.play())}volumeChange(){this.video&&this.slider&&(this.video.volume=this.slider.value/100)}canPlay(){this.slider&&this.video&&(this.slider.value=this.video.volume*100)}};f3([K({type:String}),p3(`design:type`,Object)],m3.prototype,`src`,void 0),f3([K({type:Boolean}),p3(`design:type`,Object)],m3.prototype,`autoplay`,void 0),f3([K({type:Boolean}),p3(`design:type`,Object)],m3.prototype,`loop`,void 0),f3([K({type:Boolean}),p3(`design:type`,Object)],m3.prototype,`muted`,void 0),f3([K({type:Boolean}),p3(`design:type`,Object)],m3.prototype,`playsinline`,void 0),f3([K(),p3(`design:type`,Object)],m3.prototype,`playing`,void 0),f3([K(),p3(`design:type`,Object)],m3.prototype,`timeDisplay`,void 0),f3([q(`wired-progress`),p3(`design:type`,n4)],m3.prototype,`progressBar`,void 0),f3([q(`wired-slider`),p3(`design:type`,m4)],m3.prototype,`slider`,void 0),f3([q(`video`),p3(`design:type`,HTMLVideoElement)],m3.prototype,`video`,void 0),m3=f3([G(`wired-video`),p3(`design:paramtypes`,[])],m3);var h3=R(`<img class="blah-avatar svelte-1ryaa46" referrerpolicy="no-referrer"/>`),g3=R(`<span class="blah-avatar blah-avatar--fallback svelte-1ryaa46" role="img"> </span>`);function _3(e,t){tn(t,!0);let n=fm(t,`image`,19,()=>({})),r=O(!1),i=ln(()=>typeof n()?.src==`string`?n().src.trim():``),a=ln(()=>n()?.alt??``),o=ln(()=>{let e=I(a).trim().split(/\s+/).filter(Boolean);return e.length===0?`?`:e.length===1?e[0].slice(0,2).toUpperCase():`${e[0][0]}${e[1][0]}`.toUpperCase()});as(()=>{I(i),k(r,!1)});var s=of(),c=ha(s),l=e=>{var t=h3();M(()=>{gp(t,`src`,I(i)),gp(t,`alt`,I(a))}),dd(`error`,t,()=>k(r,!0)),ld(t),z(e,t)},u=e=>{var t=g3(),n=ga(t,!0);M(()=>{gp(t,`aria-label`,I(a)||`Avatar`),lf(n,I(o))}),z(e,t)};pf(c,e=>{I(i)&&!I(r)?e(l):e(u,-1)}),z(e,s),nn()}var e6=af(`<path></path>`),t6=af(`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><!></svg>`);function n6(e,t){let n={add:`M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z`,arrow_back:`M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z`,send:`M2.01 21L23 12 2.01 3 2 10l15 2-15 2z`,group:`M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z`},r=fm(t,`size`,3,24),i=fm(t,`class`,3,``);var a=t6(),o=A(a),s=e=>{var r=e6();M(()=>gp(r,`d`,n[t.name])),z(e,r)};pf(o,e=>{n[t.name]&&e(s)}),w(a),M(()=>{gp(a,`width`,r()),gp(a,`height`,r()),B(a,0,hf(i()),`svelte-186tu3i`)}),z(e,a)}var r6=R(`<wired-item><span class="blah-group-list__item-content svelte-1346m9a"><!> <span> </span></span></wired-item>`),i6=R(`<wired-card><h2 class="blah-group-list__heading svelte-1346m9a">Chats</h2> <wired-icon-button><!></wired-icon-button> <wired-listbox></wired-listbox></wired-card>`);function a6(e,t){tn(t,!0);let n=fm(t,`groupList`,19,()=>[]);var r=i6();V(r,`elevation`,`2`),B(r,1,`blah-group-list svelte-1346m9a`);var i=j(A(r),2);B(i,1,`blah-group-list__add-group svelte-1346m9a`),V(i,`aria-label`,`New chat or group`),n6(A(i),{name:`add`}),w(i);var a=j(i,2);B(a,1,`blah-group-list__listbox svelte-1346m9a`),sp(a,21,n,e=>e.id,(e,n)=>{var r=r6();B(r,1,`blah-group-list__item svelte-1346m9a`),M(()=>V(r,`value`,I(n).id)),V(r,`role`,`option`),V(r,`aria-selected`,!1),V(r,`tabindex`,`0`);var i=A(r),a=A(i);{let e=ln(()=>({src:I(n).avatar,alt:I(n).name}));_3(a,{get image(){return I(e)}})}var o=ga(j(a,2),!0);w(i),w(r),M(()=>lf(o,I(n).name)),dd(`click`,r,()=>t.onSelectGroup?.(I(n).id),!0),L(`keydown`,r,e=>function(e,n){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t.onSelectGroup?.(n))}(e,I(n).id)),z(e,r)}),w(a),w(r),L(`click`,i,()=>t.onNewGroup?.()),z(e,r),nn()}fd([`click`,`keydown`]);var o6=R(`<wired-listbox><wired-item>Log out</wired-item></wired-listbox>`),s6=R(`<wired-card><div class="blah-main-menubar__container svelte-1hu1hre"><button type="button" class="blah-main-menubar__avatar svelte-1hu1hre" aria-haspopup="menu" aria-label="User menu"><!></button> <p class="blah-main-menubar__name svelte-1hu1hre"> </p> <!></div></wired-card>`);function c6(e,t){tn(t,!0);let n=fm(t,`user`,19,()=>({})),r=O(!1),i=O(null);function a(){k(r,!1),t.onLogout?.()}function o(e){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),a())}as(()=>{if(!I(r))return;function e(e){e.key===`Escape`&&k(r,!1)}function t(e){I(i)&&!e.composedPath().includes(I(i))&&k(r,!1)}return window.addEventListener(`keydown`,e),window.addEventListener(`pointerdown`,t),()=>{window.removeEventListener(`keydown`,e),window.removeEventListener(`pointerdown`,t)}});var s=s6();V(s,`elevation`,`2`),B(s,1,`blah-main-menubar svelte-1hu1hre`);var c=A(s),l=A(c),u=A(l);{let e=ln(()=>({src:n()?.avatar,alt:n()?.name}));_3(u,{get image(){return I(e)}})}w(l);var d=j(l,2),f=ga(d,!0),p=j(d,2),m=e=>{var t=o6();B(t,1,`blah-main-menubar__user-menu svelte-1hu1hre`),V(t,`role`,`menu`);var n=A(t);B(n,1,`blah-main-menubar__user-menu-item svelte-1hu1hre`),V(n,`value`,`log out`),V(n,`role`,`menuitem`),V(n,`tabindex`,`0`),w(t),dd(`click`,n,a,!0),L(`keydown`,n,o),z(e,t)};pf(p,e=>{I(r)&&e(m)}),w(c),nm(c,e=>k(i,e),()=>I(i)),w(s),M(()=>{gp(l,`aria-expanded`,I(r)),lf(f,n()?.name??``)}),L(`click`,l,function(){k(r,!I(r))}),z(e,s),nn()}fd([`click`,`keydown`]);var l6=R(`<h3 class="blah-contact-list__heading svelte-1ds77mv"> </h3>`),u6=R(`<wired-item><span class="blah-contact-list__item-content svelte-1ds77mv"><!> <span> </span></span></wired-item>`),d6=R(`<div class="blah-contact-list svelte-1ds77mv"><!> <wired-listbox></wired-listbox></div>`);function f6(e,t){tn(t,!0);let n=fm(t,`contactList`,19,()=>[]),r=fm(t,`heading`,3,`Contacts`);var i=d6(),a=A(i),o=e=>{var t=l6(),n=ga(t,!0);M(()=>lf(n,r())),z(e,t)};pf(a,e=>{r()&&e(o)});var s=j(a,2);B(s,1,`blah-contact-list__listbox svelte-1ds77mv`),sp(s,21,n,e=>e.id,(e,n)=>{var r=u6();B(r,1,`blah-contact-list__item svelte-1ds77mv`),M(()=>V(r,`value`,I(n).id)),V(r,`role`,`option`),V(r,`aria-selected`,!1),V(r,`tabindex`,`0`);var i=A(r),a=A(i);{let e=ln(()=>({src:I(n).avatar,alt:I(n).name}));_3(a,{get image(){return I(e)}})}var o=ga(j(a,2),!0);w(i),w(r),M(()=>lf(o,I(n).name)),dd(`click`,r,()=>t.onSelectContact?.(I(n)),!0),L(`keydown`,r,e=>function(e,n){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t.onSelectContact?.(n))}(e,I(n))),z(e,r)}),w(s),w(i),z(e,i),nn()}fd([`keydown`]);var p6=R(`<p class="blah-new-group__error svelte-o6pkme" role="alert"> </p>`),m6=R(`<span class="blah-new-group__member-chip svelte-o6pkme"><span> </span> <button type="button" class="blah-new-group__remove-member svelte-o6pkme">×</button></span>`),h6=R(`<p class="blah-new-group__members-empty svelte-o6pkme">Add members to the list...</p>`),g6=R(`<form class="blah-new-group svelte-o6pkme"><div class="blah-new-group__field svelte-o6pkme"><span class="blah-new-group__label svelte-o6pkme">Group name</span> <wired-input></wired-input></div> <div class="blah-new-group__field svelte-o6pkme"><span class="blah-new-group__label svelte-o6pkme">Description</span> <wired-input></wired-input></div> <div class="blah-new-group__field svelte-o6pkme"><span class="blah-new-group__label svelte-o6pkme">Avatar URL (https)</span> <wired-input></wired-input></div> <!> <div class="blah-new-group__members svelte-o6pkme"></div> <!> <wired-button>Create</wired-button></form>`);function _6(e,t){tn(t,!0);let n=fm(t,`contacts`,19,()=>[]),r=fm(t,`currentUser`,19,()=>({})),i=O(``),a=O(``),o=O(``),s=O(sa([])),c=O(``);function l(e){if(!e)return!0;try{return new URL(e).protocol===`https:`}catch{return!1}}function u(e){e?.preventDefault();let n=I(i).trim(),u=I(a).trim(),d=I(o).trim();if(!n){k(c,`Please enter a group name.`);return}if(!l(d)){k(c,`Avatar URL must use https://.`);return}k(c,``);let f={};r()?.id&&(f[r().id]=`admin`);for(let e of I(s))e?.id&&e.id!==r()?.id&&(f[e.id]=`member`);t.onNewGroup?.({name:n,description:u,avatar:d,groupType:`group`,lastMessage:``,members:f})}var d=g6(),f=A(d),p=j(A(f),2);B(p,1,`blah-new-group__input svelte-o6pkme`),V(p,`aria-label`,`Group name`),V(p,`placeholder`,`Enter name`),M(()=>V(p,`value`,I(i))),w(f);var m=j(f,2),h=j(A(m),2);B(h,1,`blah-new-group__input svelte-o6pkme`),V(h,`aria-label`,`Group description`),V(h,`placeholder`,`Enter description`),M(()=>V(h,`value`,I(a))),w(m);var g=j(m,2),_=j(A(g),2);B(_,1,`blah-new-group__input svelte-o6pkme`),V(_,`aria-label`,`Group avatar URL`),V(_,`placeholder`,`https://...`),M(()=>V(_,`value`,I(o))),w(g);var v=j(g,2),ee=e=>{var t=p6(),n=ga(t,!0);M(()=>lf(n,I(c))),z(e,t)};pf(v,e=>{I(c)&&e(ee)});var y=j(v,2);sp(y,21,()=>I(s),e=>e.id,(e,t)=>{var n=m6(),r=A(n),i=ga(r,!0),a=j(r,2);w(n),M(()=>{lf(i,I(t).name),gp(a,`aria-label`,`Remove ${I(t).name}`)}),L(`click`,a,()=>function(e){k(s,I(s).filter(t=>t.id!==e),!0)}(I(t).id)),z(e,n)},e=>{z(e,h6())}),w(y);var b=j(y,2);f6(b,{get contactList(){return n()},heading:`Add members`,onSelectContact:function(e){e?.id&&(I(s).some(t=>t.id===e.id)||k(s,[...I(s),e],!0))}});var te=j(b,2);B(te,1,`blah-new-group__submit svelte-o6pkme`),w(d),dd(`submit`,d,u),L(`input`,p,e=>k(i,e.currentTarget.value??``,!0)),L(`input`,h,e=>k(a,e.currentTarget.value??``,!0)),L(`input`,_,e=>k(o,e.currentTarget.value??``,!0)),L(`click`,te,u),z(e,d),nn()}fd([`input`,`click`]);var eb=R(`<wired-button><span class="blah-new__card-content svelte-16ddp8a"><!> <span class="blah-new__card-label svelte-16ddp8a">New group</span></span></wired-button> <!>`,1),tb=R(`<wired-card><wired-icon-button><!></wired-icon-button> <h2 class="blah-new__heading svelte-16ddp8a"> </h2> <!></wired-card>`);function nb(e,t){tn(t,!0);let n=()=>lm(mm,`$groups`,a),r=()=>lm(_m,`$currentUser`,a),i=()=>lm(gm,`$contacts`,a),[a,o]=um(),s=O(!1);function c(e){let i=n().find(t=>t.groupType===`dialog`&&!!t.members?.[e.id]);if(!i){let t=`${r().id}`,n=`${e.id}`,a={avatar:e.avatar,description:`private chat`,groupType:`dialog`,lastMessage:``,members:{[t]:`admin`,[n]:`admin`},name:e.name};i=mh.newGroup(a)}t.onNavigateTo?.(i.id)}function l(e){k(s,!1);let n=mh.newGroup(e);t.onNavigateTo?.(n.id)}var u=tb();V(u,`elevation`,`2`),B(u,1,`blah-new svelte-16ddp8a`);var d=A(u);B(d,1,`blah-new__back-button svelte-16ddp8a`),V(d,`aria-label`,`Go back`),n6(A(d),{name:`arrow_back`}),w(d);var f=j(d,2),p=ga(f,!0),m=j(f,2),h=e=>{var t=eb(),n=ha(t);V(n,`elevation`,`2`),B(n,1,`blah-new__new-group-button svelte-16ddp8a`);var r=A(n);n6(A(r),{name:`group`}),nt(2),w(r),w(n),f6(j(n,2),{get contactList(){return i()},onSelectContact:c}),L(`click`,n,()=>k(s,!0)),z(e,t)},g=e=>{_6(e,{get contacts(){return i()},get currentUser(){return r()},onNewGroup:l})};pf(m,e=>{I(s)?e(g,-1):e(h)}),w(u),M(()=>lf(p,I(s)?`New Group`:`New Chat`)),L(`click`,d,function(){I(s)?k(s,!1):t.onNavigateTo?.()}),z(e,u),nn(),o()}fd([`click`]);var rb=R(`<div class="blah-sidebar svelte-1n7pbvf"><div class="blah-sidebar__top svelte-1n7pbvf"><!></div> <div class="blah-sidebar__middle svelte-1n7pbvf"><!></div></div>`);function ib(e,t){tn(t,!0);let n=()=>lm(_m,`$currentUser`,i),r=()=>lm(mm,`$groups`,i),[i,a]=um(),o=O(!1);function s(e){mh.setCurrentGroup(e),ng(`/group/${e}`)}function c(e){k(o,!1),e&&s(e)}var l=rb(),u=A(l);c6(A(u),{get user(){return n()},onLogout:function(){mh.flushCurrentUser(),ng(`/login`,{replace:!0})}}),w(u);var d=j(u,2),f=A(d),p=e=>{nb(e,{onNavigateTo:c})},m=e=>{a6(e,{get groupList(){return r()},onNewGroup:()=>k(o,!0),onSelectGroup:s})};pf(f,e=>{I(o)?e(p):e(m,-1)}),w(d),w(l),z(e,l),nn(),a()}var ab=R(`<div class="blah-group-menubar__dialog-media svelte-1i9ytiu"><img class="blah-group-menubar__dialog-image svelte-1i9ytiu" referrerpolicy="no-referrer"/></div>`),ob=R(`<wired-icon-button><!></wired-icon-button>`),sb=R(`<wired-dialog><div class="blah-group-menubar__group-info svelte-1i9ytiu"><h3 class="blah-group-menubar__dialog-title svelte-1i9ytiu"> </h3> <!> <div class="blah-group-menubar__dialog-actions svelte-1i9ytiu"><wired-button>Close</wired-button></div></div></wired-dialog> <wired-card><div class="blah-group-menubar__container svelte-1i9ytiu"><!> <button type="button" class="blah-group-menubar__info svelte-1i9ytiu" title="Group info" aria-label="Group info"><span class="blah-group-menubar__avatar svelte-1i9ytiu"><!></span> <span class="blah-group-menubar__name svelte-1i9ytiu"> </span></button></div></wired-card>`,1);function cb(e,t){tn(t,!0);let n=fm(t,`group`,19,()=>({})),r=fm(t,`isMobile`,3,!1),i=O(!1),a=O(null),o=ln(()=>typeof n()?.avatar==`string`?n().avatar.trim():``);function s(){k(i,!I(i))}as(()=>{if(!I(i))return;function e(e){e.key===`Escape`&&k(i,!1)}return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)});var c=sb(),l=ha(c);M(()=>V(l,`open`,I(i)));var u=A(l),d=A(u),f=ga(d,!0),p=j(d,2),m=e=>{var t=ab(),r=ga(t);M(()=>{gp(r,`src`,I(o)),gp(r,`alt`,n()?.name??`Group`)}),z(e,t)};pf(p,e=>{I(o)&&e(m)});var h=ga(j(p,2));w(u),nm(u,e=>k(a,e),()=>I(a)),w(l);var g=j(l,2);V(g,`elevation`,`2`),B(g,1,`blah-group-menubar svelte-1i9ytiu`);var _=A(g),v=A(_),ee=e=>{var n=ob();B(n,1,`blah-group-menubar__back svelte-1i9ytiu`),V(n,`aria-label`,`Back to chats`),n6(A(n),{name:`arrow_back`}),w(n),L(`click`,n,()=>t.onNavigateBack?.()),z(e,n)};pf(v,e=>{r()&&e(ee)});var y=j(v,2),b=A(y),te=A(b);{let e=ln(()=>({src:n()?.avatar,alt:n()?.name}));_3(te,{get image(){return I(e)}})}w(b);var ne=ga(j(b,2),!0);w(y),w(_),w(g),M(()=>{lf(f,n()?.name??``),lf(ne,n()?.name??``)}),L(`click`,l,function(e){I(i)&&I(a)&&!e.composedPath().includes(I(a))&&k(i,!1)}),L(`click`,h,s),L(`click`,y,s),z(e,c),nn()}fd([`click`]);var lb=R(`<div><p class="blah-chat__sender svelte-1roe1v9"><strong class="blah-chat__sender-name svelte-1roe1v9"> </strong></p> <wired-card> </wired-card></div>`),ub=R(`<div class="blah-chat svelte-1roe1v9" aria-live="polite"><p class="blah-chat__intro svelte-1roe1v9">Start of the conversation</p> <!></div>`);function db(e,t){tn(t,!0);let n=fm(t,`chat`,19,()=>({})),r=fm(t,`currentUser`,19,()=>({})),i=O(null),a=!0,o=null,s=ln(()=>n()?.messages??[]);(function(e){return ns(`$effect.pre`),rs(8,e)})(()=>{let e=n()?.id??null;I(s).length,e===o?I(i)&&(a=I(i).scrollHeight-I(i).scrollTop-I(i).clientHeight<=48):(a=!0,o=e)}),as(()=>{if(n()?.id,I(s).length,!a||!I(i))return;let e=requestAnimationFrame(()=>{I(i)&&(I(i).scrollTop=I(i).scrollHeight)});return()=>cancelAnimationFrame(e)});var c=ub();sp(j(A(c),2),19,()=>I(s),(e,t)=>e?.id||t,(e,t)=>{let n=ln(()=>!!(I(t)?.user?.id&&r()?.id&&I(t).user.id===r().id)),i=ln(()=>I(n)?`Me`:I(t)?.user?.name??`Unknown`);var a=lb(),o=A(a),s=ga(A(o),!0);w(o);var c=ga(j(o,2),!0);w(a),M(()=>{B(a,1,hf(I(n)?`blah-chat__message-self`:`blah-chat__message-other`),`svelte-1roe1v9`),lf(s,I(i)),lf(c,I(t)?.message??``)}),z(e,a)}),w(c),nm(c,e=>k(i,e),()=>I(i)),z(e,c),nn()}var fb=R(`<wired-card><form class="blah-message-input__form svelte-mpwcqy"><wired-input></wired-input> <wired-icon-button><!></wired-icon-button></form></wired-card>`);function pb(e,t){tn(t,!0);let n=O(``);function r(){let e=I(n).trim();e&&(t.onNewMessage?.(e),k(n,``))}var i=fb();V(i,`elevation`,`2`),B(i,1,`blah-message-input svelte-mpwcqy`);var a=A(i),o=A(a);B(o,1,`blah-message-input__input svelte-mpwcqy`),V(o,`aria-label`,`Message`),V(o,`placeholder`,`Enter message...`),M(()=>V(o,`value`,I(n)));var s=j(o,2);B(s,1,`blah-message-input__send svelte-mpwcqy`),V(s,`aria-label`,`Send message`),n6(A(s),{name:`send`}),w(s),w(a),w(i),dd(`submit`,a,function(e){e.preventDefault(),r()}),L(`input`,o,e=>k(n,e.currentTarget.value??``,!0)),L(`keydown`,o,function(e){e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),r())}),L(`click`,s,r),z(e,i),nn()}fd([`input`,`keydown`,`click`]);var mb=R(`<div class="blah-chat-view svelte-1mg2b0j"><div class="blah-chat-view__top svelte-1mg2b0j"><!></div> <div class="blah-chat-view__middle svelte-1mg2b0j"><!></div> <div class="blah-chat-view__bottom svelte-1mg2b0j"><!></div></div>`);function hb(e,t){tn(t,!0);let n=()=>lm(mm,`$groups`,o),r=()=>lm(eh,`$currentGroup`,o),i=()=>lm(_m,`$currentUser`,o),a=()=>lm(th,`$currentChat`,o),[o,s]=um(),c=fm(t,`isMobile`,3,!1),l=fm(t,`dataLoaded`,3,!1);as(()=>{if(tg.name!==`group`)return;let e=tg.params.id;e?l()&&(n().find(t=>t.id===e)?r()?.id!==e&&mh.setCurrentGroup(e):ng(`/`,{replace:!0})):ng(`/`,{replace:!0})});function u(e){r()?.id&&mh.newMessage(r().id,{message:e,user:i()})}var d=of(),f=ha(d),p=e=>{var t=mb(),n=A(t);cb(A(n),{get group(){return r()},get isMobile(){return c()},onNavigateBack:()=>ng(`/`)}),w(n);var o=j(n,2);db(A(o),{get chat(){return a()},get currentUser(){return i()}}),w(o);var s=j(o,2);pb(A(s),{onNewMessage:u}),w(s),w(t),z(e,t)};pf(f,e=>{tg.name===`group`&&r()?.id&&e(p)}),z(e,d),nn(),s()}function gb(e,t){tn(t,!0);let n=fm(t,`dataLoaded`,3,!1);var r=of(),i=ha(r),a=e=>{hb(e,{get dataLoaded(){return n()},isMobile:!0})},o=e=>{ib(e,{})};pf(i,e=>{tg.name===`group`?e(a):e(o,-1)}),z(e,r),nn()}var _b=R(`<wired-item> </wired-item>`),e8=R(`<wired-card><h1 class="blah-login__heading svelte-15ijoy3">LOGIN</h1> <wired-listbox></wired-listbox></wired-card>`);function t8(e,t){tn(t,!0);let n=()=>lm(_m,`$currentUser`,r),[r,i]=um(),a=[`usr1`,`usr2`,`usr3`,`usr4`];function o(e){mh.setCurrentUser(e),ng(`/`)}as(()=>{n()?.id&&ng(`/`,{replace:!0})});var s=e8();V(s,`elevation`,`2`),B(s,1,`blah-login svelte-15ijoy3`);var c=j(A(s),2);B(c,1,`blah-login__listbox svelte-15ijoy3`),sp(c,20,()=>a,e=>e,(e,t)=>{var n=_b();B(n,1,`blah-login__item svelte-15ijoy3`),M(()=>V(n,`value`,t)),V(n,`role`,`option`),V(n,`aria-selected`,!1),V(n,`tabindex`,`0`);var r=ga(n,!0);M(()=>lf(r,t)),dd(`click`,n,()=>o(t),!0),L(`keydown`,n,e=>function(e,t){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),o(t))}(e,t)),z(e,n)}),w(c),w(s),z(e,s),nn(),i()}fd([`keydown`]);var n8=R(`<div id="blah-layout" class="svelte-1n46o8q"><!></div>`),r8=R(`<div id="blah-layout" class="svelte-1n46o8q"><div class="blah-layout-mobile svelte-1n46o8q"><!></div></div>`),i8=R(`<div id="blah-layout" class="svelte-1n46o8q"><div class="blah-layout-left svelte-1n46o8q"><!></div> <div class="blah-layout-center-extended svelte-1n46o8q"><!></div></div>`),a8=R(`<main class="svelte-1n46o8q"><!></main>`),o8=document.getElementById(`app`);if(!o8)throw Error(`Missing #app mount element`);(function(e,t){return function(e,t){return uf(e,t)}(e,t)})(function(e,t){tn(t,!0);let n=()=>lm(_m,`$currentUser`,r),[r,i]=um(),a=O(sa(typeof window<`u`&&window.matchMedia(`(max-width: 700px)`).matches)),o=O(null);as(()=>{let e=window.matchMedia(`(max-width: 700px)`),t=e=>{k(a,e.matches,!0)};return k(a,e.matches,!0),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)}),as(()=>{let e=n()?.id;e?nd(()=>I(o))!==e&&(mh.fetchData(e),k(o,e,!0)):(k(o,null),tg.name!==`login`&&ng(`/login`,{replace:!0}))}),as(()=>{n()?.id&&tg.name===`login`&&ng(`/`,{replace:!0})});let s=ln(()=>!!n()?.id&&I(o)===n().id);var c=a8(),l=A(c),u=e=>{var t=n8();t8(A(t),{}),w(t),z(e,t)},d=e=>{var t=r8(),n=A(t);gb(A(n),{get dataLoaded(){return I(s)}}),w(n),w(t),z(e,t)},f=e=>{var t=i8(),n=A(t);(function(e){ib(e,{})})(A(n),{}),w(n);var r=j(n,2);(function(e,t){let n=fm(t,`dataLoaded`,3,!1);hb(e,{get dataLoaded(){return n()},isMobile:!1})})(A(r),{get dataLoaded(){return I(s)}}),w(r),w(t),z(e,t)};pf(l,e=>{n()?.id?I(a)?e(d,1):e(f,-1):e(u)}),w(c),z(e,c),nn(),i()},{target:o8});