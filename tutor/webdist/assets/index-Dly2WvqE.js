(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:ee}=Object,te=globalThis,ne=te.trustedTypes,re=ne?ne.emptyScript:``,m=te.reactiveElementPolyfillSupport,h=(e,t)=>e,ie={toAttribute(e,t){switch(t){case Boolean:e=e?re:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ae=(e,t)=>!l(e,t),oe={attribute:!0,type:String,converter:ie,reflect:!1,useDefault:!1,hasChanged:ae};Symbol.metadata??=Symbol(`metadata`),te.litPropertyMetadata??=new WeakMap;var se=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=oe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??oe}static _$Ei(){if(this.hasOwnProperty(h(`elementProperties`)))return;let e=ee(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(h(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(h(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?ie:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?ie:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ae)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};se.elementStyles=[],se.shadowRootOptions={mode:`open`},se[h(`elementProperties`)]=new Map,se[h(`finalized`)]=new Map,m?.({ReactiveElement:se}),(te.reactiveElementVersions??=[]).push(`2.1.2`);var ce=globalThis,le=e=>e,ue=ce.trustedTypes,de=ue?ue.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,fe=`$lit$`,pe=`lit$${Math.random().toFixed(9).slice(2)}$`,me=`?`+pe,he=`<${me}>`,ge=document,_e=()=>ge.createComment(``),et=e=>e===null||typeof e!=`object`&&typeof e!=`function`,tt=Array.isArray,nt=e=>tt(e)||typeof e?.[Symbol.iterator]==`function`,rt=`[ 	
\f\r]`,it=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,at=/-->/g,ot=/>/g,st=RegExp(`>|${rt}(?:([^\\s"'>=/]+)(${rt}*=${rt}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),ct=/'/g,lt=/"/g,ut=/^(?:script|style|textarea|title)$/i,dt=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),g=dt(1),_=dt(2),ft=Symbol.for(`lit-noChange`),v=Symbol.for(`lit-nothing`),pt=new WeakMap,mt=ge.createTreeWalker(ge,129);function ht(e,t){if(!tt(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return de===void 0?t:de.createHTML(t)}var gt=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=it;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===it?c[1]===`!--`?o=at:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=st):(ut.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=st):o=ot:o===st?c[0]===`>`?(o=i??it,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?st:c[3]===`"`?lt:ct):o===lt||o===ct?o=st:o===at||o===ot?o=it:(o=st,i=void 0);let d=o===st&&e[t+1].startsWith(`/>`)?` `:``;a+=o===it?n+he:l>=0?(r.push(s),n.slice(0,l)+fe+n.slice(l)+pe+d):n+pe+(l===-2?t:d)}return[ht(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},_t=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=gt(t,n);if(this.el=e.createElement(l,r),mt.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=mt.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(fe)){let t=u[o++],n=i.getAttribute(e).split(pe),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?an:r[1]===`?`?on:r[1]===`@`?sn:rn}),i.removeAttribute(e)}else e.startsWith(pe)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ut.test(i.tagName)){let e=i.textContent.split(pe),t=e.length-1;if(t>0){i.textContent=ue?ue.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],_e()),mt.nextNode(),c.push({type:2,index:++a});i.append(e[t],_e())}}}else if(i.nodeType===8){if(i.data===me)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(pe,e+1))!==-1;)c.push({type:7,index:a}),e+=pe.length-1}}a++}}static createElement(e,t){let n=ge.createElement(`template`);return n.innerHTML=e,n}};function en(e,t,n=e,r){if(t===ft)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=et(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=en(e,i._$AS(e,t.values),i,r)),t}var tn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??ge).importNode(t,!0);mt.currentNode=r;let i=mt.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new nn(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new cn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=mt.nextNode(),a++)}return mt.currentNode=ge,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},nn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=en(this,e,t),et(e)?e===v||e==null||e===``?(this._$AH!==v&&this._$AR(),this._$AH=v):e!==this._$AH&&e!==ft&&this._(e):e._$litType$===void 0?e.nodeType===void 0?nt(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==v&&et(this._$AH)?this._$AA.nextSibling.data=e:this.T(ge.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=_t.createElement(ht(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new tn(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=pt.get(e.strings);return t===void 0&&pt.set(e.strings,t=new _t(e)),t}k(t){tt(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(_e()),this.O(_e()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=le(e).nextSibling;le(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},rn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=v,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=v}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=en(this,e,t,0),(a=!et(e)||e!==this._$AH&&e!==ft)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=en(this,r[n+o],t,o))===ft&&(s=this._$AH[o]),a||=!et(s)||s!==this._$AH[o],s===v?e=v:e!==v&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},an=class extends rn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===v?void 0:e}},on=class extends rn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==v)}},sn=class extends rn{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=en(this,e,t,0)??v)===ft)return;let n=this._$AH,r=e===v&&n!==v||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==v&&(n===v||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},cn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){en(this,e)}},ln={M:fe,P:pe,A:me,C:1,L:gt,R:tn,D:nt,V:en,I:nn,H:rn,N:on,U:sn,B:an,F:cn};(0,ce.litHtmlPolyfillSupport)?.(_t,nn),(ce.litHtmlVersions??=[]).push(`3.3.3`);var un=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new nn(t.insertBefore(_e(),e),e,void 0,n??{})}return i._$AI(e),i},dn=globalThis,fn=class extends se{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=un(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ft}};fn._$litElement$=!0,fn.finalized=!0,dn.litElementHydrateSupport?.({LitElement:fn}),(0,dn.litElementPolyfillSupport)?.({LitElement:fn}),(dn.litElementVersions??=[]).push(`4.2.2`);var pn={background:`#f8fafc`,"on-background":`#0f172a`,surface:`#ffffff`,"surface-bright":`#ffffff`,"surface-dim":`#f1f5f9`,"surface-background":`#f8fafc`,"surface-container-low":`#f4f7fb`,"surface-container":`#f1f5f9`,"surface-container-high":`#e2e8f0`,"surface-container-highest":`#d5dee9`,"surface-accent":`#dbeafe`,"on-surface":`#0f172a`,"on-surface-control":`#0f172a`,"on-surface-variant":`#475569`,"on-surface-low":`rgba(15, 23, 42, 0.08)`,outline:`#64748b`,"outline-variant":`#cbd5e1`,primary:`#1d4ed8`,"on-primary":`#ffffff`,"primary-container":`#dbeafe`,"on-primary-container":`#1e3a8a`,accent:`#1d4ed8`,"on-accent":`#ffffff`,"accent-container":`#e0e7ff`,"on-accent-container":`#1e1b4b`,"user-bubble":`#dbeafe`,"accent-fixed":`#2563eb`,tertiary:`#0f766e`,"on-tertiary":`#ffffff`,"tertiary-container":`#ccfbf1`,"on-tertiary-container":`#134e4a`,positive:`#047857`,"on-positive":`#ffffff`,"positive-container":`#d1fae5`,"on-positive-container":`#065f46`,warning:`#b45309`,"on-warning":`#ffffff`,"warning-container":`#fef3c7`,"on-warning-container":`#92400e`,error:`#b91c1c`,"on-error":`#ffffff`,"error-container":`#fee2e2`,"on-error-container":`#991b1b`,white:`#ffffff`,black:`#000000`,"state-hover":`color-mix(in srgb, currentColor 8%, transparent)`,"state-pressed":`color-mix(in srgb, currentColor 13%, transparent)`,"state-focus":`color-mix(in srgb, currentColor 10%, transparent)`,"state-disabled":`rgba(15, 23, 42, 0.10)`,"state-disabled-label":`rgba(15, 23, 42, 0.38)`,scrim:`rgba(15, 23, 42, 0.32)`,"scrim-immersive":`rgba(10, 14, 23, 0.92)`,elevation1:`rgba(15, 23, 42, 0.07)`,elevation2:`rgba(15, 23, 42, 0.14)`,"category-cobalt":`#dbeafe`,"on-category-cobalt":`#1e40af`,"category-emerald":`#d1fae5`,"on-category-emerald":`#065f46`,"category-amber":`#fef3c7`,"on-category-amber":`#92400e`,"category-rose":`#ffe4e6`,"on-category-rose":`#9f1239`,"category-violet":`#ede9fe`,"on-category-violet":`#5b21b6`,"category-teal":`#ccfbf1`,"on-category-teal":`#115e59`,"code-background":`#0f172a`,"code-primary-text":`#f8fafc`,"code-comment":`rgba(248, 250, 252, 0.62)`,"code-outline":`rgba(248, 250, 252, 0.14)`,"code-grey-text":`#94a3b8`,"code-blue-text":`#60a5fa`,"code-pink-text":`#f472b6`,"code-yellow-text":`#fbbf24`,"code-green-text":`#34d399`,"code-red-text":`#f87171`,"code-purple-text":`#a78bfa`,"code-teal-text":`#2dd4bf`,data1:`#1d4ed8`,"data1-hover":`#3b82f6`,"data1-focus":`#3b82f6`,"data1-pressed":`#1e40af`,data2:`#0f766e`,"data2-hover":`#14b8a6`,"data2-focus":`#14b8a6`,"data2-pressed":`#115e59`,data3:`#6d28d9`,"data3-hover":`#8b5cf6`,"data3-focus":`#8b5cf6`,"data3-pressed":`#5b21b6`,data4:`#b45309`,"data4-hover":`#f59e0b`,"data4-focus":`#f59e0b`,"data4-pressed":`#92400e`,data5:`#be123c`,"data5-hover":`#f43f5e`,"data5-focus":`#f43f5e`,"data5-pressed":`#9f1239`},mn={background:`#0b0f17`,"on-background":`#e2e8f0`,surface:`#111827`,"surface-bright":`#1f2937`,"surface-dim":`#0d131f`,"surface-background":`#0b0f17`,"surface-container-low":`#151d2e`,"surface-container":`#1a2336`,"surface-container-high":`#232f46`,"surface-container-highest":`#2e3c56`,"surface-accent":`#172554`,"on-surface":`#f1f5f9`,"on-surface-control":`#f1f5f9`,"on-surface-variant":`#9aa9be`,"on-surface-low":`rgba(241, 245, 249, 0.10)`,outline:`#8496ae`,"outline-variant":`#334155`,primary:`#93c5fd`,"on-primary":`#0c2461`,"primary-container":`#1e3a8a`,"on-primary-container":`#dbeafe`,accent:`#60a5fa`,"on-accent":`#081226`,"accent-container":`#1e2b58`,"on-accent-container":`#e0e7ff`,"user-bubble":`#1e3a8a`,"accent-fixed":`#3b82f6`,tertiary:`#5eead4`,"on-tertiary":`#042f2e`,"tertiary-container":`#115e59`,"on-tertiary-container":`#ccfbf1`,positive:`#34d399`,"on-positive":`#022c22`,"positive-container":`#064e3b`,"on-positive-container":`#d1fae5`,warning:`#fbbf24`,"on-warning":`#451a03`,"warning-container":`#78350f`,"on-warning-container":`#fef3c7`,error:`#f87171`,"on-error":`#450a0a`,"error-container":`#7f1d1d`,"on-error-container":`#fee2e2`,"state-disabled":`rgba(241, 245, 249, 0.12)`,"state-disabled-label":`rgba(241, 245, 249, 0.38)`,scrim:`rgba(0, 0, 0, 0.56)`,"scrim-immersive":`rgba(8, 12, 20, 0.92)`,elevation1:`rgba(0, 0, 0, 0.36)`,elevation2:`rgba(0, 0, 0, 0.52)`,"category-cobalt":`#172554`,"on-category-cobalt":`#bfdbfe`,"category-emerald":`#064e3b`,"on-category-emerald":`#a7f3d0`,"category-amber":`#451a03`,"on-category-amber":`#fde68a`,"category-rose":`#4c0519`,"on-category-rose":`#fecdd3`,"category-violet":`#2e1065`,"on-category-violet":`#ddd6fe`,"category-teal":`#134e4a`,"on-category-teal":`#99f6e4`,"code-background":`#0d131f`,"code-primary-text":`#f1f5f9`,"code-comment":`rgba(241, 245, 249, 0.62)`,"code-outline":`rgba(241, 245, 249, 0.14)`,"code-grey-text":`#94a3b8`,"code-blue-text":`#93c5fd`,"code-pink-text":`#f9a8d4`,"code-yellow-text":`#fde047`,"code-green-text":`#6ee7b7`,"code-red-text":`#fca5a5`,"code-purple-text":`#c4b5fd`,"code-teal-text":`#5eead4`,data1:`#60a5fa`,"data1-hover":`#93c5fd`,"data1-focus":`#93c5fd`,"data1-pressed":`#3b82f6`,data2:`#2dd4bf`,"data2-hover":`#5eead4`,"data2-focus":`#5eead4`,"data2-pressed":`#14b8a6`,data3:`#a78bfa`,"data3-hover":`#c4b5fd`,"data3-focus":`#c4b5fd`,"data3-pressed":`#8b5cf6`,data4:`#fbbf24`,"data4-hover":`#fde68a`,"data4-focus":`#fde68a`,"data4-pressed":`#f59e0b`,data5:`#fb7185`,"data5-hover":`#fda4af`,"data5-focus":`#fda4af`,"data5-pressed":`#f43f5e`},hn={"backdrop-filter":`blur(36px) saturate(180%)`,background:`rgba(248, 250, 252, 0.78)`,"background-hover":`rgba(226, 232, 240, 0.86)`,"border-color":`rgba(15, 23, 42, 0.14)`,highlight:`rgba(255, 255, 255, 0.6)`},gn={"backdrop-filter":`blur(26px) saturate(180%)`,background:`rgba(17, 24, 39, 0.76)`,"background-hover":`rgba(31, 41, 55, 0.86)`,"border-color":`rgba(241, 245, 249, 0.16)`,highlight:`rgba(241, 245, 249, 0.18)`},_n={"on-surface":`#0f172a`,"on-surface-control":`#0f172a`,"on-surface-low":`rgba(15, 23, 42, 0.14)`,"on-surface-variant":`#0f172a`,"state-disabled":`transparent`,"state-focus":`rgba(15, 23, 42, 0.08)`,"state-hover":`rgba(15, 23, 42, 0.08)`,"state-pressed":`rgba(15, 23, 42, 0.14)`,surface:hn.background,"surface-bright":hn.background,"surface-container":`rgba(15, 23, 42, 0.08)`,"surface-container-high":`rgba(15, 23, 42, 0.14)`,"surface-container-highest":`rgba(15, 23, 42, 0.14)`,"surface-container-low":`transparent`,"surface-dim":`rgba(15, 23, 42, 0.14)`},er={elevation1:`0 1px 2px 0 rgba(15, 23, 42, 0.08), 0 4px 16px -2px rgba(15, 23, 42, 0.14)`,elevation2:`0 1.375rem 3.125rem rgba(15, 23, 42, 0.16), inset 0 0.0625rem 0.03125rem ${hn.highlight}`},tr={xs:`4px`,s:`8px`,m:`12px`,l:`16px`,xl:`20px`,"2xl":`24px`,"3xl":`32px`,"4xl":`48px`},nr={none:`0px`,xs:`4px`,s:`6px`,m:`10px`,l:`14px`,xl:`20px`,"2xl":`28px`,full:`9999px`},rr={base:`0`,modal:`30000`,dropdown:`40000`,tooltip:`50000`,snackbar:`60000`},ir={width:`2.5px`,offset:`2px`,"inset-offset":`-2.5px`},ar={display:`"Google Sans Flex", "Google Sans Display", "Google Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,body:`"Google Sans Flex", "Google Sans Text", "Google Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,sans:`"Google Sans Flex", "Google Sans Text", "Google Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,code:`"Google Sans Code", "Google Sans Mono", "Roboto Mono", ui-monospace, SFMono-Regular, Menlo, monospace`},y={mobile:`(max-width: 768px)`,aboveMobile:`(width > 768px)`,desktop:`(min-width: 769px)`,shellMobile:`(max-width: 959.98px)`,shellDesktop:`(min-width: 960px)`,reducedMotion:`(prefers-reduced-motion: reduce)`,forcedColors:`(forced-colors: active)`,darkMode:`(prefers-color-scheme: dark)`},or={"display-large":{family:`display`,size:`44px`,lineHeight:`52px`,weight:500,axes:`'wdth' 100, 'wght' 500, 'ROND' 25`,letterSpacing:`-0.02em`},"display-medium":{family:`display`,size:`36px`,lineHeight:`44px`,weight:500,axes:`'wdth' 100, 'wght' 500, 'ROND' 25`,letterSpacing:`-0.015em`},"display-small":{family:`display`,size:`30px`,lineHeight:`38px`,weight:520,axes:`'wdth' 100, 'wght' 520, 'ROND' 20`,letterSpacing:`-0.01em`},"headline-large":{family:`display`,size:`26px`,lineHeight:`34px`,weight:560,axes:`'wdth' 100, 'wght' 560, 'ROND' 10`,letterSpacing:`-0.01em`},"headline-medium":{family:`display`,size:`22px`,lineHeight:`28px`,weight:560,axes:`'wdth' 100, 'wght' 560, 'ROND' 10`,letterSpacing:`-0.005em`},"headline-small":{family:`display`,size:`18px`,lineHeight:`24px`,weight:600,axes:`'wdth' 98, 'wght' 600, 'ROND' 10`},"body-large":{family:`body`,size:`17px`,lineHeight:`26px`,weight:400,axes:`'wdth' 98, 'wght' 400, 'ROND' 0`},"body-large-emphasized":{family:`body`,size:`17px`,lineHeight:`26px`,weight:560,axes:`'wdth' 98, 'wght' 560, 'ROND' 0`},"body-medium":{family:`body`,size:`15px`,lineHeight:`22px`,weight:400,axes:`'wdth' 98, 'wght' 400, 'ROND' 0`},"body-medium-emphasized":{family:`body`,size:`15px`,lineHeight:`22px`,weight:560,axes:`'wdth' 98, 'wght' 560, 'ROND' 0`},"body-small":{family:`body`,size:`13px`,lineHeight:`18px`,weight:400,axes:`'wdth' 98, 'wght' 400, 'ROND' 0`},"body-small-emphasized":{family:`body`,size:`13px`,lineHeight:`18px`,weight:580,axes:`'wdth' 98, 'wght' 580, 'ROND' 0`},lead:{family:`display`,size:`20px`,lineHeight:`28px`,weight:430,axes:`'wdth' 99, 'wght' 430, 'ROND' 10`},blockquote:{family:`body`,size:`20px`,lineHeight:`30px`,italic:!0},callout:{family:`body`,size:`16px`,lineHeight:`24px`,weight:500,axes:`'wdth' 98, 'wght' 500, 'ROND' 0`},caption:{family:`body`,size:`12px`,lineHeight:`16px`,weight:450,axes:`'wdth' 98, 'wght' 450, 'ROND' 0`},code:{family:`code`,size:`14px`,lineHeight:`20px`,weight:400},overline:{family:`body`,size:`11px`,lineHeight:`16px`,weight:650,axes:`'wdth' 100, 'wght' 650, 'ROND' 0`,letterSpacing:`0.06em`,textTransform:`uppercase`}},sr={"display-large-size":`44px`,"display-large-line-height":`52px`,"display-medium-size":`36px`,"display-medium-line-height":`44px`,"display-small-size":`30px`,"display-small-line-height":`38px`,"headline-large-size":`26px`,"headline-large-line-height":`34px`,"headline-medium-size":`22px`,"headline-medium-line-height":`28px`,"headline-small-size":`18px`,"headline-small-line-height":`24px`,"body-large-size":`17px`,"body-large-line-height":`26px`,"body-medium-size":`15px`,"body-medium-line-height":`22px`,"body-small-size":`13px`,"body-small-line-height":`18px`,"lead-size":`20px`,"lead-line-height":`28px`,"callout-size":`16px`,"callout-line-height":`24px`,"caption-size":`12px`,"caption-line-height":`16px`,"overline-size":`11px`,"overline-line-height":`16px`},cr={"display-large-size":`36px`,"display-large-line-height":`44px`,"display-medium-size":`30px`,"display-medium-line-height":`38px`,"display-small-size":`26px`,"display-small-line-height":`34px`,"headline-large-size":`22px`,"headline-large-line-height":`28px`,"headline-medium-size":`18px`,"headline-medium-line-height":`24px`},lr={"display-large":`display-medium`,"display-medium":`display-small`,"display-small":`headline-large`,"headline-large":`headline-medium`,"headline-medium":`headline-small`},ur={m:`44px`,s:`36px`,xs:`28px`},dr={m:`44px`,s:`36px`,xs:`28px`},fr={xs:`16px`,s:`20px`,m:`24px`,l:`32px`,xl:`40px`},pr={labelSize:`13px`,labelLineHeight:`17px`,paddingInline:`8px`,contentGap:`8px`,badgePaddingInline:`8px`},mr={xs:16,s:20,m:24,l:32,xl:40},hr={xs:1.85,s:1.75,m:1.65,l:1.35,xl:1.3},b={instant:`0ms`,short50:`50ms`,short100:`100ms`,short150:`150ms`,short200:`200ms`,medium250:`250ms`,medium300:`300ms`,medium350:`350ms`,medium400:`400ms`,long450:`450ms`,long500:`500ms`,long600:`600ms`,extralong750:`750ms`,extralong1000:`1000ms`},x={standard:`cubic-bezier(0.2, 0, 0, 1)`,"standard-decelerate":`cubic-bezier(0, 0, 0, 1)`,"standard-accelerate":`cubic-bezier(0.3, 0, 1, 1)`,"standard-neutral":`cubic-bezier(0.62, 0, 0.33, 1)`,linear:`cubic-bezier(0, 0, 1, 1)`,emphasized:`cubic-bezier(0.35, 0, 0, 1)`,"emphasized-decelerate":`cubic-bezier(0.05, 0.7, 0.1, 1)`,"emphasized-accelerate":`cubic-bezier(0.3, 0, 0.8, 0.15)`,"spring-standard":`cubic-bezier(0.27, 1.06, 0.18, 1)`},gr={"fade-through":`${b.short50} ${x.linear}`,"fast-fade":`${b.short100} ${x.linear}`,fade:`${b.short150} ${x.linear}`,"scale-in":`${b.short150} ${x.standard}`,"scale-out":`${b.short100} ${x[`standard-neutral`]}`,lateral:`${b.medium350} ${x.standard}`,"shared-axis-x":`${b.medium350} ${x.standard}`,"shared-axis-y":`${b.medium350} ${x.standard}`,"fast-shared-axis-y":`${b.short200} ${x.standard}`,"bottom-enter":`${b.long450} ${x.emphasized}`,"bottom-exit":`${b.medium250} ${x[`standard-neutral`]}`,"container-transform-enter":`${b.long450} ${x.emphasized}`,"container-transform-exit":`${b.long450} ${x.emphasized}`,"fast-spatial":`${b.medium350} ${x[`spring-standard`]}`,"default-spatial":`${b.long500} ${x[`spring-standard`]}`,"slow-spatial":`${b.extralong750} ${x[`spring-standard`]}`},_r=e=>Object.entries(e).filter(([,e])=>e!==void 0).map(([e,t])=>`--lustrous-color-${e}: ${t};`).join(`
`),ei=(e,t)=>Object.entries(t).filter(([,e])=>e!==void 0).map(([t,n])=>`${e}${t}: ${n};`).join(`
`),ti=`
--lustrous-elevation-level1: 0 1px 2px 0 var(--lustrous-color-elevation1), 0 4px 12px -2px var(--lustrous-color-elevation1);
--lustrous-elevation-level2: 0 4px 8px -2px var(--lustrous-color-elevation1), 0 16px 32px -4px var(--lustrous-color-elevation2);
--lustrous-text-muted: var(--lustrous-color-on-surface-variant);
--lustrous-surface-control: var(--lustrous-color-surface-container-high);
--lustrous-button-accent-background: var(--lustrous-color-accent);
--lustrous-button-accent-foreground: var(--lustrous-color-on-accent);
--lustrous-button-accent-muted-foreground: var(--lustrous-color-on-accent);
--lustrous-focus-ring-color: var(--lustrous-color-on-surface);
`,ni=[ei(`--lustrous-platter-`,hn),ei(`--lustrous-platter-`,_n),`--lustrous-platter-elevation-level1: ${er.elevation1};`,`--lustrous-platter-elevation-level2: ${er.elevation2};`,`--lustrous-platter-submenu-open-bg: ${_n[`state-pressed`]};`].join(`
`),ri=Object.fromEntries(Object.keys(_n).map(e=>[e,mn[e]??pn[e]])),ii=[ei(`--lustrous-platter-`,gn),ei(`--lustrous-platter-`,ri),`--lustrous-platter-elevation-level1: 0 1px 2px 0 ${mn.elevation1}, 0 4px 12px -2px ${mn.elevation1};`,`--lustrous-platter-elevation-level2: 0 4px 8px -2px ${mn.elevation1}, 0 16px 32px -4px ${mn.elevation2};`,`--lustrous-platter-submenu-open-bg: ${gn[`background-hover`]};`].join(`
`),ai=[...Object.entries(tr).map(([e,t])=>`--lustrous-space-${e}: ${t};`),...Object.entries(nr).map(([e,t])=>`--lustrous-radius-${e}: ${t};`),...Object.entries(rr).map(([e,t])=>`--lustrous-z-${e}: ${t};`),...Object.entries(ar).map(([e,t])=>`--lustrous-font-${e}: ${t};`),ei(`--lustrous-type-scale-`,sr),ei(`--lustrous-button-size-`,ur),ei(`--lustrous-icon-button-size-`,dr),ei(`--lustrous-icon-size-`,fr),...Object.entries(ir).map(([e,t])=>`--lustrous-focus-ring-${e}: ${t};`),...Object.entries(b).map(([e,t])=>`--lustrous-duration-${e}: ${t};`),...Object.entries(x).map(([e,t])=>`--lustrous-easing-${e}: ${t};`),...Object.entries(gr).map(([e,t])=>`--lustrous-motion-${e}: ${t};`),`--lustrous-link-underline-color: currentColor;`,`--lustrous-link-underline-thickness: 0.08em;`,`--lustrous-snackbar-top-offset: 0px;`,`--lustrous-snackbar-bottom-offset: 0px;`,`--lustrous-tooltip-max-width: 200px;`,`--lustrous-menu-compact-label-size: ${pr.labelSize};`,`--lustrous-menu-compact-label-line-height: ${pr.labelLineHeight};`,`--lustrous-menu-compact-padding-inline: ${pr.paddingInline};`,`--lustrous-menu-compact-content-gap: ${pr.contentGap};`,`--lustrous-menu-compact-badge-padding-inline: ${pr.badgePaddingInline};`].join(`
`),oi=`${_r(pn)}
${ni}
${ti}
color-scheme: light;`,si=`${_r(mn)}
${ii}
${ti}
color-scheme: dark;`,ci=ei(`--lustrous-type-scale-`,cr),li={"display-large":[`display-large-size`,`display-large-line-height`],"display-medium":[`display-medium-size`,`display-medium-line-height`],"display-small":[`display-small-size`,`display-small-line-height`],"headline-large":[`headline-large-size`,`headline-large-line-height`],"headline-medium":[`headline-medium-size`,`headline-medium-line-height`],"headline-small":[`headline-small-size`,`headline-small-line-height`],"body-large":[`body-large-size`,`body-large-line-height`],"body-large-emphasized":[`body-large-size`,`body-large-line-height`],"body-medium":[`body-medium-size`,`body-medium-line-height`],"body-medium-emphasized":[`body-medium-size`,`body-medium-line-height`],"body-small":[`body-small-size`,`body-small-line-height`],"body-small-emphasized":[`body-small-size`,`body-small-line-height`],lead:[`lead-size`,`lead-line-height`],callout:[`callout-size`,`callout-line-height`],caption:[`caption-size`,`caption-line-height`],overline:[`overline-size`,`overline-line-height`]};function ui(e){let t=or[e],n=li[e],r=[`font-family: var(--lustrous-font-${t.family});`,`font-size: ${n?`var(--lustrous-type-scale-${n[0]})`:t.size};`,`line-height: ${n?`var(--lustrous-type-scale-${n[1]})`:t.lineHeight};`,`font-weight: ${t.weight??400};`,`font-style: ${t.italic?`italic`:`normal`};`,`font-variation-settings: ${t.axes??`normal`};`];return t.letterSpacing&&r.push(`letter-spacing: ${t.letterSpacing};`),t.textTransform&&r.push(`text-transform: ${t.textTransform};`),r.join(` `)}function S(e){return a(ui(e))}var di=[...Object.keys(or).map(e=>`.lustrous-${e} { ${ui(e)} }`),`@media ${y.mobile} {`,...Object.entries(lr).map(([e,t])=>`.lustrous-${e} { ${function(e){let t=or[e];return[`font-weight: ${t.weight??400};`,`font-variation-settings: ${t.axes??`normal`};`,`letter-spacing: ${t.letterSpacing??`normal`};`,`text-transform: ${t.textTransform??`none`};`].join(` `)}(t)} }`),`}`].join(`
`),fi=`@layer lustrous {
:root {
${oi}
${ai}
}
[data-theme="light"], [data-lustrous-theme="light"] {
${oi}
}
[data-theme="dark"], [data-lustrous-theme="dark"] {
${si}
}
@media ${y.mobile} {
  :root {
${ci}
  }
}
@media (prefers-color-scheme: dark) {
  [data-theme="system"], [data-lustrous-theme="system"] {
${si}
  }
}
.lustrous-root {
  background-color: var(--lustrous-color-background);
  color: var(--lustrous-color-on-background);
  font-family: var(--lustrous-font-body);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
${di}
}
`,pi=a(fi);a(di),a(si),a(oi);var mi=new WeakSet;function hi(e=globalThis.document){if(!e||mi.has(e))return;mi.add(e);let t=pi.styleSheet;if(t&&`adoptedStyleSheets`in e){e.adoptedStyleSheets=[...e.adoptedStyleSheets,t];return}let n=(e instanceof Document?e:e.ownerDocument).createElement(`style`);n.dataset.lustrousTheme=``,n.textContent=fi,(e instanceof Document?e.head:e).append(n)}function gi(e,t={}){let n=t.root??globalThis.document?.documentElement;if(n&&(n.dataset.theme=e,t.storageKey))try{globalThis.localStorage?.setItem(t.storageKey,e)}catch{}}function _i(e,t=`system`){try{let t=globalThis.localStorage?.getItem(e);if(t===`light`||t===`dark`||t===`system`)return t}catch{}return t}var ea=o`
  svg.lustrous-icon {
    display: inline-block;
    flex-shrink: 0;
    pointer-events: none;
    vertical-align: -0.16em;
  }
  svg.lustrous-icon-directional:dir(rtl) {
    transform: scaleX(-1);
  }
  svg.lustrous-icon-inline-end {
    transform: scaleX(-1);
  }
  svg.lustrous-icon-inline-end:dir(rtl) {
    transform: none;
  }
  :where(svg.lustrous-icon-xs) {
    width: var(--lustrous-icon-size-xs);
    height: var(--lustrous-icon-size-xs);
  }
  :where(svg.lustrous-icon-s) {
    width: var(--lustrous-icon-size-s);
    height: var(--lustrous-icon-size-s);
  }
  :where(svg.lustrous-icon-m) {
    width: var(--lustrous-icon-size-m);
    height: var(--lustrous-icon-size-m);
  }
  :where(svg.lustrous-icon-l) {
    width: var(--lustrous-icon-size-l);
    height: var(--lustrous-icon-size-l);
  }
  :where(svg.lustrous-icon-xl) {
    width: var(--lustrous-icon-size-xl);
    height: var(--lustrous-icon-size-xl);
  }
`,C=o`
  :host {
    box-sizing: border-box;
  }
  :host([hidden]) {
    display: none !important;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }
  ${ea}
`,ta=o`
  .state-layer.state-layer {
    position: relative;
    isolation: isolate;
  }
  .state-layer::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background-color: var(--lustrous-color-state-hover);
    opacity: 0;
    pointer-events: none;
    transition: opacity 150ms ease-in-out;
  }
  .state-layer:hover::after {
    opacity: 1;
  }
  .state-layer:focus-visible:not(:hover)::after {
    background-color: var(--lustrous-color-state-focus);
    opacity: 1;
  }
  .state-layer:active::after {
    background-color: var(--lustrous-color-state-pressed);
    opacity: 1;
  }
  .state-layer:disabled::after,
  .state-layer[aria-disabled="true"]::after {
    opacity: 0;
  }
  .state-layer[aria-disabled="true"]:not(:disabled):focus-visible::after {
    background-color: var(--lustrous-color-state-focus);
    opacity: 1;
  }
`,na=o`
  .focus-ring {
    outline: none;
  }
  .focus-ring:focus-visible {
    outline: var(--lustrous-focus-ring-width) solid var(--lustrous-focus-ring-color);
    outline-offset: var(--lustrous-focus-ring-offset);
  }
  @media (forced-colors: active) {
    .focus-ring:focus-visible {
      outline-color: Highlight;
    }
  }
`;function ra(e){let t=`s`;for(let n of Object.keys(mr))Math.abs(mr[n]-e)<Math.abs(mr[t]-e)&&(t=n);return t}function w(e,t){let n={get paths(){return e()}};return t?.filledPaths&&Object.defineProperty(n,"filledPaths",{enumerable:!0,get:t.filledPaths}),t?.directional&&(n.directional=!0),t?.inlineEnd&&(n.inlineEnd=!0),n}var ia=new Map,aa=new Map;function oa(e){for(let[t,n]of Object.entries(e))ia.set(t,n)}var sa=new Set([`arrowForward`,`arrowBack`,`backspace`,`chevronLeft`,`chevronRight`,`chevronRightAlt`,`arrowForwardIos`,`formatListBulleted`,`subdirectoryArrowRight`,`sideNav`,`send`,`redo`,`undo`]),ca=new Set([`collapseEnd`]),la=()=>_`<circle cx="12" cy="12" r="8" />`;function T(e,t=`s`,n,r=!1){let i=typeof t==`number`?t:mr[t],a=hr[typeof t==`number`?ra(t):t],o=aa.get(e)??ia.get(e),s=r?o?.filledPaths:void 0,c=[`lustrous-icon`];return typeof t==`string`&&Object.hasOwn(mr,t)&&c.push(`lustrous-icon-${t}`),function(e){let t=aa.get(e);return t?t.directional===!0:sa.has(e)}(e)?c.push(`lustrous-icon-directional`):function(e){let t=aa.get(e);return t?t.inlineEnd===!0:ca.has(e)}(e)&&c.push(`lustrous-icon-inline-end`),s&&c.push(`lustrous-icon-filled`),_`
    <svg
      class=${c.join(` `)}
      width=${i}
      height=${i}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width=${a}
      stroke-linecap="round"
      stroke-linejoin="round"
      role=${n?`img`:v}
      aria-label=${n||v}
      aria-hidden=${n?v:`true`}
    >
      ${s??o?.paths??la()}
    </svg>
  `}var ua=o`
  :host([muted]) {
    color: var(--lustrous-text-muted);
  }
  :host([tone="error"]) {
    color: var(--lustrous-color-error);
  }
  :host([tone="positive"]) {
    color: var(--lustrous-color-positive);
  }
  :host([tone="warning"]) {
    color: var(--lustrous-color-warning);
  }
  :host([tone="primary"]) {
    color: var(--lustrous-color-primary);
  }
  :host([tone="tertiary"]) {
    color: var(--lustrous-color-tertiary);
  }
`,da=w(()=>_`<line x1="12" y1="4.5" x2="12" y2="19" /><polyline points="6 13 12 19 18 13" />`),fa=w(()=>_`<line x1="4.5" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" />`,{directional:!0}),pa=w(()=>_`<line x1="12" y1="19.5" x2="12" y2="5" /><polyline points="6 11 12 5 18 11" />`),ma=w(()=>_`<path d="M10.5 5C10.9 8.6 13.4 11.1 17 11.5C13.4 11.9 10.9 14.4 10.5 18C10.1 14.4 7.6 11.9 4 11.5C7.6 11.1 10.1 8.6 10.5 5Z" /><path d="M18.5 3.5v4M16.5 5.5h4M18.5 16.5v3M17 18h3" />`),ha=w(()=>_`<polygon points="13 3 5.5 13.5 11.5 13.5 10.5 21 18.5 10.5 12.5 10.5" />`,{filledPaths:()=>_`<path d="M13.35 2.8 5.2 13.7h5.9l-1.1 7.5 8.8-10.9h-5.9l.45-7.5Z" fill="currentColor" stroke="none" />`}),ga=w(()=>_`<path d="M6 4h12a1 1 0 0 1 1 1v15.5l-7-4-7 4V5a1 1 0 0 1 1-1z" />`),_a=w(()=>_`<polyline points="20 6 9 17 4 12" />`),eo=w(()=>_`<polyline points="6 9 12 15 18 9" />`),to=w(()=>_`<line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />`),no=w(()=>_`<circle cx="12" cy="12" r="8.5" /><path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor" stroke="none" />`),ro=w(()=>_`<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />`),io=w(()=>_`<rect x="4.5" y="3" width="15" height="18" rx="2" /><line x1="8" y1="8" x2="16" y2="8" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="8" y1="16" x2="13" y2="16" />`),ao=w(()=>_`<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />`,{filledPaths:()=>_`<path d="M4.25 3.75h5.1l2.1 2.75h8.3A2 2 0 0 1 21.75 8.5v9.75a2 2 0 0 1-2 2h-15.5a2 2 0 0 1-2-2V5.75a2 2 0 0 1 2-2Z" fill="currentColor" stroke="none" />`}),oo=w(()=>_`<circle cx="12" cy="12" r="9" /><line x1="12" y1="16" x2="12" y2="11.5" /><circle cx="12" cy="8.25" r="0.85" fill="currentColor" stroke="none" />`,{filledPaths:()=>_`<path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm0 4.65a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm-.95 3.75h1.9v5.9h-1.9v-5.9Z" fill="currentColor" stroke="none" />`}),so=w(()=>_`<circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />`),co=w(()=>_`<rect x="9" y="3" width="6" height="11.5" rx="3" /><path d="M6 11.5a6 6 0 0 0 12 0" /><path d="M12 17.5V21" />`),lo=w(()=>_`<path d="M15 10.5V6a3 3 0 0 0-5.6-1.5" /><path d="M9 9v2.5a3 3 0 0 0 4.6 2.5" /><path d="M18 11.5a6 6 0 0 1-.7 2.8M6 11.5a6 6 0 0 0 9.4 4.9" /><path d="M12 17.5V21" /><line x1="4" y1="4" x2="20" y2="20" />`),uo=w(()=>_`<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="13" y2="17" />`),fo=w(()=>_`<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10-6.5a1 1 0 0 0 0-1.72l-10-6.5A1 1 0 0 0 8 5.5z" />`),po=w(()=>_`<path d="M21 12a9 9 0 1 1-9-9" />`);{let e={arrowDownward:da,arrowUpward:pa,autoAwesome:ma,bookmark:ga,contrast:no,darkMode:ro,docs:io,folder:ao,info:oo,lightMode:so,mic:co,micOff:lo,note:uo,play:fo,psychology:w(()=>_`<path d="M9 20.5v-2.2A5.5 5.5 0 0 1 5.5 13v-1a6.5 6.5 0 0 1 12.8-1.5l1.7 3h-2v2.5a2 2 0 0 1-2 2H14v2.5" /><circle cx="11.5" cy="10.5" r="2.2" />`),refresh:w(()=>_`<polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />`),send:w(()=>_`<path d="M3.5 19.5 20.5 12 3.5 4.5 6.5 12z" /><line x1="6.5" y1="12" x2="13.5" y2="12" />`,{directional:!0}),star:w(()=>_`<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />`,{filledPaths:()=>_`<polygon points="12 3.2 14.41 9.08 20.75 9.56 15.9 13.67 17.41 19.84 12 16.5 6.59 19.84 8.1 13.67 3.25 9.56 9.59 9.08" fill="currentColor" stroke="none" />`}),stop:w(()=>_`<rect x="6" y="6" width="12" height="12" rx="2" />`,{filledPaths:()=>_`<rect x="5.5" y="5.5" width="13" height="13" rx="2.25" fill="currentColor" stroke="none" />`}),trendingUp:w(()=>_`<polyline points="3 17 9.5 10.5 13.5 14.5 21 7" /><polyline points="15 7 21 7 21 13" />`),tts:w(()=>_`<path d="M4 7h7m-3.5 0v10m7-7.8a4.5 4.5 0 0 1 0 5.6m2.7-8a8 8 0 0 1 0 10.4" />`),warning:w(()=>_`<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><circle cx="12" cy="17" r="0.85" fill="currentColor" stroke="none" />`,{filledPaths:()=>_`<path fill-rule="evenodd" d="M10.45 4.05 2.55 18.1a1.8 1.8 0 0 0 1.56 2.7h15.78a1.8 1.8 0 0 0 1.56-2.7l-7.9-14.05a1.78 1.78 0 0 0-3.1 0Zm.65 4.85h1.8v5.2h-1.8V8.9Zm.9 6.65a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" fill="currentColor" stroke="none" />`})};for(let[t,n]of Object.entries(e))aa.set(t,n)}var mo=220,ho=180,go=.045,_o=.14,es=.05,ts=2e3,ns=`ga_debug_fmp4`,rs=class{constructor(e={}){this.hasReceivedVideo=!1,this.configuredCodec=`avc1.42C020, mp4a.40.2`,this.videoEl=null,this.mediaSource=null,this.sourceBuffer=null,this.bufferQueue=[],this.objectUrl=null,this.pendingTrimFuture=!1,this.preRollTimer=null,this.preRollHoldActive=!1,this.preRollBypassed=!1,this.turnEnded=!1,this.isWaitingForData=!1,this.playInFlight=!1,this.autoplayWarningSurfaced=!1,this.chunksAppended=0,this.waitingCount=0,this.stalledCount=0,this.seekingCount=0,this.gapJumpCount=0,this.preRollHoldCount=0,this.lastChunkAtMs=null,this.lastInterArrivalMs=0,this.maxInterArrivalMs=0,this.maxQueueDepth=0,this.debugTelemetryEnabled=!1,this.handleSourceOpen=()=>{this.initSourceBuffer()},this.handleSourceError=e=>{console.error(`MediaSource error:`,e),this.reportError(`Avatar MediaSource encountered an error.`,e)},this.handleSourceBufferUpdateEnd=()=>{this.onSourceBufferUpdateEnd()},this.handleSourceBufferError=e=>{console.error(`SourceBuffer error:`,e),this.reportError(`Avatar video SourceBuffer encountered an error.`,e)},this.handleVideoError=()=>{this.videoEl?.error&&(console.error(`HTMLVideoElement error:`,this.videoEl.error),this.reportError(`Avatar video playback failed (code ${this.videoEl.error.code}).`,this.videoEl.error))},this.handleVideoWaiting=()=>{this.waitingCount++,this.isWaitingForData=!0,this.emitTelemetry(`waiting`),this.syncPlayheadAndPlayback()},this.handleVideoStalled=()=>{this.stalledCount++,this.emitTelemetry(`stalled`),this.syncPlayheadAndPlayback()},this.handleVideoSeeking=()=>{this.seekingCount++,this.emitTelemetry(`seeking`)},this.handleVideoSeeked=()=>{this.syncPlayheadAndPlayback()},this.handleVideoPlaying=()=>{this.isWaitingForData=!1,this.autoplayWarningSurfaced=!1,this.emitTelemetry(`playing`)},this.handleVideoTimeUpdate=()=>{this.syncPlayheadAndPlayback()},this.handleStorage=e=>{this.callbacks.debugTelemetry||e.key!==ns&&e.key!==null||(this.debugTelemetryEnabled=e.key===ns?e.newValue===`1`:this.readDebugTelemetryEnabled())},this.callbacks=e,this.preRollMs=Math.max(0,e.preRollMs??mo),this.maxPreRollWaitMs=Math.max(20,e.maxPreRollWaitMs??ho),this.debugTelemetryEnabled=this.readDebugTelemetryEnabled()}get isAttached(){return this.videoEl!==null}attach(e){let t=this.videoEl===null&&this.bufferQueue.length>0?this.bufferQueue.slice():[],n=t.length>0&&this.hasReceivedVideo;this.destroy(),this.bufferQueue=t,this.hasReceivedVideo=n,this.resetTelemetry(),this.debugTelemetryEnabled=this.readDebugTelemetryEnabled(),typeof window<`u`&&window.addEventListener(`storage`,this.handleStorage),this.videoEl=e,this.videoEl.autoplay=!1,this.videoEl.addEventListener(`error`,this.handleVideoError),this.videoEl.addEventListener(`waiting`,this.handleVideoWaiting),this.videoEl.addEventListener(`stalled`,this.handleVideoStalled),this.videoEl.addEventListener(`seeking`,this.handleVideoSeeking),this.videoEl.addEventListener(`seeked`,this.handleVideoSeeked),this.videoEl.addEventListener(`playing`,this.handleVideoPlaying),this.videoEl.addEventListener(`timeupdate`,this.handleVideoTimeUpdate),typeof MediaSource>`u`?this.reportError(`Avatar video playback is unavailable: MediaSource Extensions (MSE) are not supported in this browser.`):(this.mediaSource=new MediaSource,this.mediaSource.addEventListener(`sourceopen`,this.handleSourceOpen),this.mediaSource.addEventListener(`error`,this.handleSourceError),this.objectUrl=URL.createObjectURL(this.mediaSource),this.videoEl.src=this.objectUrl)}setCodec(e){if(e&&e!==this.configuredCodec&&(this.configuredCodec=e,this.sourceBuffer&&typeof this.sourceBuffer.changeType==`function`)){let t=`video/mp4; codecs="${e}"`;if(MediaSource.isTypeSupported(t))try{this.sourceBuffer.changeType(t)}catch(e){console.warn(`SourceBuffer.changeType failed:`,e)}}}appendChunk(e){this.turnEnded&&(this.turnEnded=!1,this.preRollBypassed=!1,this.lastChunkAtMs=null);let t=performance.now();if(this.lastChunkAtMs!==null){let e=Math.max(0,t-this.lastChunkAtMs);e<=ts?(this.lastInterArrivalMs=Math.round(e*10)/10,this.lastInterArrivalMs>this.maxInterArrivalMs&&(this.maxInterArrivalMs=this.lastInterArrivalMs)):this.preRollBypassed=!1}this.lastChunkAtMs=t,this.chunksAppended++,this.bufferQueue.push(e),this.bufferQueue.length>this.maxQueueDepth&&(this.maxQueueDepth=this.bufferQueue.length),this.hasReceivedVideo||(this.hasReceivedVideo=!0,this.callbacks.onFirstChunk?.()),this.emitTelemetry(`chunk`),this.processBufferQueue()}notifyTurnComplete(){this.turnEnded=!0,this.lastChunkAtMs=null,this.preRollBypassed=!0,this.preRollHoldActive?(this.clearPreRollTimer(),this.preRollHoldActive=!1,this.emitTelemetry(`preroll_release`)):this.clearPreRollTimer(),this.syncPlayheadAndPlayback()}flushAndAbort(){if(this.bufferQueue=[],this.pendingTrimFuture=!1,this.clearPreRollTimer(),this.preRollHoldActive=!1,this.preRollBypassed=!1,this.turnEnded=!1,this.lastChunkAtMs=null,this.isWaitingForData=!1,this.videoEl&&!this.videoEl.paused&&this.videoEl.pause(),this.sourceBuffer){if(this.sourceBuffer.updating)try{this.sourceBuffer.abort()}catch(e){console.error(`Failed to abort SourceBuffer`,e)}this.sourceBuffer.updating?this.pendingTrimFuture=!0:this.trimFutureBufferedMedia()}this.emitTelemetry(`flush`)}getTelemetry(){let e=this.sourceBuffer?.buffered??null,t=this.videoEl?.currentTime??0,n=e?this.computeBufferedAheadAt(e,t):0;return{chunksAppended:this.chunksAppended,waitingCount:this.waitingCount,stalledCount:this.stalledCount,seekingCount:this.seekingCount,gapJumpCount:this.gapJumpCount,preRollHoldCount:this.preRollHoldCount,lastInterArrivalMs:this.lastInterArrivalMs,maxInterArrivalMs:this.maxInterArrivalMs,queueDepth:this.bufferQueue.length,maxQueueDepth:this.maxQueueDepth,bufferedAheadMs:Math.round(n*1e3),bufferedRanges:e?e.length:0}}resetTelemetry(){this.chunksAppended=0,this.waitingCount=0,this.stalledCount=0,this.seekingCount=0,this.gapJumpCount=0,this.preRollHoldCount=0,this.lastChunkAtMs=null,this.lastInterArrivalMs=0,this.maxInterArrivalMs=0,this.maxQueueDepth=0}destroy(){this.bufferQueue=[],this.pendingTrimFuture=!1,this.clearPreRollTimer(),this.preRollHoldActive=!1,this.preRollBypassed=!1,this.turnEnded=!1,this.lastChunkAtMs=null,this.isWaitingForData=!1,this.playInFlight=!1,this.autoplayWarningSurfaced=!1,typeof window<`u`&&window.removeEventListener(`storage`,this.handleStorage),this.sourceBuffer&&=(this.sourceBuffer.removeEventListener(`updateend`,this.handleSourceBufferUpdateEnd),this.sourceBuffer.removeEventListener(`error`,this.handleSourceBufferError),null),this.mediaSource&&=(this.mediaSource.removeEventListener(`sourceopen`,this.handleSourceOpen),this.mediaSource.removeEventListener(`error`,this.handleSourceError),null),this.videoEl&&=(this.videoEl.removeEventListener(`error`,this.handleVideoError),this.videoEl.removeEventListener(`waiting`,this.handleVideoWaiting),this.videoEl.removeEventListener(`stalled`,this.handleVideoStalled),this.videoEl.removeEventListener(`seeking`,this.handleVideoSeeking),this.videoEl.removeEventListener(`seeked`,this.handleVideoSeeked),this.videoEl.removeEventListener(`playing`,this.handleVideoPlaying),this.videoEl.removeEventListener(`timeupdate`,this.handleVideoTimeUpdate),this.videoEl.removeAttribute(`src`),this.videoEl.load(),null),this.objectUrl&&=(URL.revokeObjectURL(this.objectUrl),null)}clearPreRollTimer(){this.preRollTimer!==null&&(clearTimeout(this.preRollTimer),this.preRollTimer=null)}armPreRollTimer(){this.preRollTimer===null&&(this.preRollHoldActive||(this.preRollHoldActive=!0,this.preRollHoldCount++),this.preRollTimer=setTimeout(()=>{this.preRollTimer=null,this.preRollHoldActive=!1,this.preRollBypassed=!0,this.emitTelemetry(`preroll_release`),this.syncPlayheadAndPlayback()},this.maxPreRollWaitMs))}safePlay(){if(!this.videoEl||!this.videoEl.paused||this.playInFlight)return;let e=this.videoEl;this.playInFlight=!0,e.play().catch(t=>{if(this.videoEl===e&&(console.warn(`Autoplay wait:`,t),!this.autoplayWarningSurfaced)){this.autoplayWarningSurfaced=!0;let e=t instanceof DOMException&&t.name===`NotAllowedError`;this.reportWarning(e?`Browser blocked avatar video autoplay — interact with the page or unmute to start playback.`:`Avatar video playback could not start automatically.`)}}).finally(()=>{this.playInFlight=!1})}reportWarning(e){this.callbacks.onWarning?.(e)}reportError(e,t){this.callbacks.onError?.(t??Error(e),e),this.callbacks.onWarning?.(e)}readDebugTelemetryEnabled(){if(this.callbacks.debugTelemetry)return!0;try{return typeof localStorage<`u`&&localStorage.getItem(ns)===`1`}catch{return!1}}emitTelemetry(e){let t=this.debugTelemetryEnabled;if(!this.callbacks.onTelemetry&&!t)return;let n=this.getTelemetry();this.callbacks.onTelemetry?.(n,e),t&&console.debug(`[Fmp4Player] ${e}`,n)}computeContiguousAheadFromRange(e,t,n){if(t<0||t>=e.length)return 0;let r=Math.max(n,e.start(t)),i=e.end(t);for(let n=t+1;n<e.length&&e.start(n)-i<=es;n++)i=e.end(n);return Math.max(0,i-r)}computeBufferedAheadAt(e,t){for(let n=0;n<e.length;n++){let r=e.start(n),i=e.end(n);if(t>=r-es&&t<=i)return this.computeContiguousAheadFromRange(e,n,t)}return 0}trimFutureBufferedMedia(){if(this.sourceBuffer&&!this.sourceBuffer.updating&&this.mediaSource&&this.mediaSource.readyState===`open`)try{let e=this.sourceBuffer.buffered;if(e.length===0)return;let t=this.videoEl?this.videoEl.currentTime:0;e.end(e.length-1)>t+.05&&this.sourceBuffer.remove(Math.max(0,t),1/0)}catch(e){console.warn(`Failed to trim future SourceBuffer range:`,e)}}evictOldBufferedMedia(){if(!this.sourceBuffer||this.sourceBuffer.updating||!this.mediaSource||this.mediaSource.readyState!==`open`)return!1;try{let e=this.sourceBuffer.buffered;if(e.length===0)return!1;let t=e.start(0),n=this.videoEl?this.videoEl.currentTime:0,r=Math.max(t+1,n-5);if(r>t&&r<=e.end(e.length-1))return this.sourceBuffer.remove(t,r),!0}catch(e){console.warn(`Failed to evict old SourceBuffer range:`,e)}return!1}initSourceBuffer(){if(!this.mediaSource||this.mediaSource.readyState!==`open`||this.sourceBuffer)return;let e=`video/mp4; codecs="${this.configuredCodec}"`,t=`video/mp4; codecs="avc1.42E01E, mp4a.40.2"`,n=e;if(MediaSource.isTypeSupported(n)||(console.warn(`MIME type ${n} not supported, falling back to ${t}`),n=t),MediaSource.isTypeSupported(n))try{this.sourceBuffer=this.mediaSource.addSourceBuffer(n)}catch(e){console.error(`Failed to create SourceBuffer with target codec`,e);try{this.sourceBuffer=this.mediaSource.addSourceBuffer(`video/mp4`)}catch(e){console.error(`All SourceBuffer attempts failed`,e),this.reportError(`Failed to initialize fMP4 avatar video buffer (${this.configuredCodec}).`,e)}}else console.error(`Browser does not support fMP4 video playback`),this.reportError(`Browser does not support fMP4 avatar video codec (${this.configuredCodec}).`);this.sourceBuffer&&(this.sourceBuffer.addEventListener(`updateend`,this.handleSourceBufferUpdateEnd),this.sourceBuffer.addEventListener(`error`,this.handleSourceBufferError),this.processBufferQueue())}onSourceBufferUpdateEnd(){this.pendingTrimFuture&&(this.pendingTrimFuture=!1,this.trimFutureBufferedMedia(),this.sourceBuffer?.updating)||(this.processBufferQueue(),this.emitTelemetry(`updateend`),this.syncPlayheadAndPlayback())}syncPlayheadAndPlayback(){if(!this.sourceBuffer||!this.videoEl||this.sourceBuffer.buffered.length===0||this.videoEl.seeking)return;let e=this.sourceBuffer.buffered,t=this.videoEl.currentTime,n=this.videoEl.paused,r=this.preRollMs/1e3,i=-1,a=-1;for(let r=0;r<e.length;r++){let o=e.start(r),s=e.end(r);if(t<o-es){a=r;break}if(t<=s+go){!(s-t<=.02||!n&&s-t<=_o&&(this.isWaitingForData||this.videoEl.readyState<HTMLMediaElement.HAVE_FUTURE_DATA))&&s-t>.005?i=r:r+1<e.length&&(a=r+1);break}}if(i!==-1){let a=this.computeContiguousAheadFromRange(e,i,t);n?a>=r||this.preRollBypassed||r<=0?(this.clearPreRollTimer(),this.preRollHoldActive=!1,this.turnEnded||(this.preRollBypassed=!1),this.safePlay()):this.armPreRollTimer():(this.clearPreRollTimer(),this.preRollHoldActive=!1,this.turnEnded&&this.isWaitingForData&&this.videoEl.readyState<=HTMLMediaElement.HAVE_CURRENT_DATA&&a>_o&&(this.isWaitingForData=!1,this.videoEl.currentTime=t))}else if(a!==-1){let n=e.start(a);if(this.computeContiguousAheadFromRange(e,a,n)<r&&!this.preRollBypassed&&r>0){this.armPreRollTimer();return}this.clearPreRollTimer(),this.preRollHoldActive=!1,this.turnEnded||(this.preRollBypassed=!1),Math.abs(t-n)>.01&&(this.videoEl.currentTime=n,this.gapJumpCount++,this.isWaitingForData=!1,this.emitTelemetry(`gap_jump`)),this.videoEl.paused&&this.safePlay()}else this.turnEnded||(this.preRollBypassed=!1)}processBufferQueue(){if(this.sourceBuffer&&!this.sourceBuffer.updating&&this.bufferQueue.length>0){let e=this.bufferQueue.shift();try{this.sourceBuffer.appendBuffer(e)}catch(t){t instanceof DOMException&&t.name===`QuotaExceededError`?(this.bufferQueue.unshift(e),this.evictOldBufferedMedia()||this.bufferQueue.shift()):(console.error(`Error appending video buffer:`,t),this.reportError(`Failed to append avatar video fragment.`,t))}}}},is=/[\p{L}\p{N}]-$/u,as=/^[ \t]+[\p{L}\p{N}]/u;function os(e,t){return e?t?is.test(e)&&as.test(t)?e+t.replace(/^[ \t]+/,``):e+t:e:t}function ss(e){let t=typeof e.name==`string`?e.name:`tool`,n=typeof e.id==`string`?e.id:void 0,r=e.args&&typeof e.args==`object`?e.args:{},i=e.result&&typeof e.result==`object`&&!Array.isArray(e.result)?e.result:void 0,a=typeof r.title==`string`&&r.title.trim()?r.title.trim():t,o=typeof r.summary==`string`&&r.summary.trim()?r.summary.trim():JSON.stringify(r),s=typeof r.category==`string`&&r.category.trim()?r.category.trim():void 0,c=Array.isArray(r.items)?r.items.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>e.trim()):void 0;return{type:`tool`,text:`${a}: ${o}`,toolCard:{id:n,name:t,title:a,summary:o,category:s,items:c,result:i}}}var cs=class{constructor(){this.entries=[],this.activeStreams=new Map}reset(){return this.entries=[],this.activeStreams.clear(),this.entries}startStreamTurn(e,t){return e&&(this.activeStreams.has(e)||this.activeStreams.set(e,{role:t,entryIndex:null})),this.entries}appendStreamDelta(e,t,n={}){if(!e||!t)return this.entries;let r=this.activeStreams.get(e);r||(r={role:n.role??`assistant`,entryIndex:null},this.activeStreams.set(e,r));let i=n.isInterim===!0,a=[...this.entries];if(r.entryIndex===null||r.entryIndex>=a.length||a[r.entryIndex].streamId!==e){let n={type:r.role,text:i?``:t,isPartial:!0,streamId:e,...i?{interimText:t}:{}};r.entryIndex=a.length,a.push(n)}else{let n=a[r.entryIndex];if(i)a[r.entryIndex]={...n,isPartial:!0,interimText:t};else{let i={type:n.type,text:os(n.text,t),isPartial:!0,streamId:e};a[r.entryIndex]=i}}return this.entries=a,this.entries}stopStreamTurn(e){let t=this.activeStreams.get(e);if(!t)return this.entries;if(this.activeStreams.delete(e),t.entryIndex!==null&&t.entryIndex<this.entries.length&&this.entries[t.entryIndex].streamId===e){let n=this.entries[t.entryIndex],r=[...this.entries];r[t.entryIndex]={type:n.type,text:n.text,isPartial:!1,streamId:e},this.entries=r}return this.entries}addUserText(e){return this.entries=[...this.entries,{type:`user`,text:e}],this.entries}appendTurn(e,t,n,r){let i=this.entries.length-1;if(i>=0&&this.entries[i].type===e&&this.entries[i].isPartial){let a=[...this.entries];a[i]={type:e,text:r?a[i].text+t:t,isPartial:!n},this.entries=a}else this.entries=[...this.entries,{type:e,text:t,isPartial:!n}];return this.entries}addToolCall(e){return this.entries=[...this.entries,ss(e)],this.entries}cancelToolCalls(e){let t=new Set(e);return this.entries=this.entries.map(e=>e.type===`tool`&&e.toolCard?.id&&t.has(e.toolCard.id)?{...e,toolCard:{...e.toolCard,cancelled:!0}}:e),this.entries}markToolCallsCancelled(e){return this.cancelToolCalls(e)}markInterrupted(){if(this.entries.length===0)return!1;let e=this.entries[this.entries.length-1];if(e.type!==`assistant`||!e.isPartial)return!1;let t=[...this.entries];return t[t.length-1]={type:`assistant`,text:e.text+` —`,isPartial:!1},this.entries=t,!0}interruptPartialAssistantTurn(){return this.markInterrupted()}sealActiveTurns(){let e=!1,t=this.entries.map(t=>t.isPartial?(e=!0,{...t,isPartial:!1}):t);return e&&(this.entries=t),e}finalizeAssistantTurn(){return this.sealActiveTurns()}};function ls(e,t,n){let r=t?.trim()||``;return n.limitReachedAlreadySurfaced||r===`Session limit reached`?n.limitReachedAlreadySurfaced?null:{kind:`limit`,message:`10-minute session limit reached.`}:e===1007?{kind:`invalid_config`,message:r||`Invalid session configuration.`}:e===1009?{kind:`too_large`,message:r||`Message too large — session disconnected.`}:!n.isTerminating&&(e!==1e3||n.hadErrorEvent)?{kind:`abnormal`,message:r?`Session closed: ${r}`:`Connection to Gemini Live failed or was lost.`}:null}function us(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n.buffer}var ds=class{constructor(){this.status=`Idle`,this.isTerminating=!1,this.sessionMode=``,this.sessionModel=``,this.sessionLocation=``,this.interactionStatus=``,this.resumptionHandle=``,this.resumable=!1,this.transcriptAssembler=new cs,this.ws=null,this.options=null,this.terminateTimeoutId=null,this.hasNotifiedDisconnect=!1,this.limitReached=!1,this.hadErrorEvent=!1,this.upstreamReady=!1}get isConnected(){return this.ws!==null&&this.ws.readyState===WebSocket.OPEN}get transcript(){return this.transcriptAssembler.entries}connect(e){this.cleanup(),this.options=e,this.status=`Connecting...`,this.transcriptAssembler.reset(),this.isTerminating=!1,this.sessionMode=``,this.sessionModel=``,this.sessionLocation=``,this.interactionStatus=``,this.resumptionHandle=``,this.resumable=!1,this.hasNotifiedDisconnect=!1,this.limitReached=!1,this.hadErrorEvent=!1,this.upstreamReady=e.gateRealtimeMediaOnReady===!1,this.options.onStateChange?.();let t=e.url??this.resolveEndpointUrl(e.endpoint),n=new WebSocket(t);n.binaryType=`arraybuffer`,this.ws=n,n.onopen=()=>{this.ws===n&&(this.status=`Connected`,this.options?.onStateChange?.(),e.initialPayload!==void 0&&e.initialPayload!==null&&n.send(JSON.stringify(e.initialPayload)))},n.onmessage=t=>{if(this.ws===n){if(this.upstreamReady=!0,t.data instanceof ArrayBuffer)e.onBinaryFrame?.(t.data);else try{let e=JSON.parse(t.data);this.handleJsonMessage(e)}catch(e){console.error(`Error parsing WebSocket message JSON`,e)}}},n.onerror=e=>{this.ws===n&&(console.error(`WebSocket Error:`,e),this.hadErrorEvent=!0,this.status=`Error connecting`,this.options?.onStateChange?.())},n.onclose=e=>{if(this.ws!==n)return;this.status=`Disconnected`;let t=ls(e.code,e.reason,{limitReachedAlreadySurfaced:this.limitReached,isTerminating:this.isTerminating,hadErrorEvent:this.hadErrorEvent});this.cleanup(),t&&this.options?.onWarning?.(t.message),this.options?.onStateChange?.(),this.notifyDisconnect()}}sendPayload(e){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}sendAudioChunk(e){this.upstreamReady&&this.sendPayload({type:`audio`,mimeType:`audio/pcm;rate=16000`,data:e})}sendAudioStreamEnd(){return!this.upstreamReady||this.isTerminating||!this.isConnected?!1:(this.sendPayload({type:`audio_stream_end`}),!0)}sendVideoFrame(e,t=`image/jpeg`){this.upstreamReady&&this.sendPayload({type:`video`,mimeType:t,data:e})}sendText(e){let t=e.trim();return!t||!this.ws||this.ws.readyState!==WebSocket.OPEN?!1:(this.sendPayload({type:`text`,data:t}),this.transcriptAssembler.addUserText(t),this.options?.onStateChange?.(),!0)}sendToolResult(e,t,n,r){this.sendPayload({type:`tool_result`,id:e,name:t,result:n,...r?.imageDataUrl?{image:r.imageDataUrl}:{},...r?.execMs===void 0?{}:{execMs:r.execMs},...r?.scheduling===void 0?{}:{scheduling:r.scheduling},...r?.willContinue===void 0?{}:{willContinue:r.willContinue}})}sendContextUpdate(e){return!this.ws||this.ws.readyState!==WebSocket.OPEN||e.systemInstruction===void 0&&e.tools===void 0?!1:(this.sendPayload({type:`context_update`,...e.systemInstruction===void 0?{}:{systemInstruction:e.systemInstruction},...e.tools===void 0?{}:{tools:e.tools}}),!0)}terminate(){if(this.isTerminating)return;this.isTerminating=!0,this.status=`Disconnecting...`,this.options?.onStateChange?.(),this.options?.onBeforeTerminate?.();let e=this.options?.terminateTimeoutMs??15e3;this.ws&&this.ws.readyState===WebSocket.OPEN?(this.ws.send(JSON.stringify({type:`control`,action:`terminate`})),this.terminateTimeoutId=setTimeout(()=>{this.terminateTimeoutId=null,this.status=`Disconnected`,this.cleanup(),this.options?.onStateChange?.(),this.notifyDisconnect()},e)):(this.status=`Disconnected`,this.cleanup(),this.options?.onStateChange?.(),this.notifyDisconnect())}requestGracefulTermination(){this.terminate()}disconnect(){this.status=`Disconnected`,this.cleanup(),this.options?.onStateChange?.(),this.notifyDisconnect()}cleanup(){if(this.terminateTimeoutId!==null&&(clearTimeout(this.terminateTimeoutId),this.terminateTimeoutId=null),this.isTerminating=!1,this.upstreamReady=!1,this.options?.onBeforeTerminate?.(),this.ws){let e=this.ws;this.ws=null,(e.readyState===WebSocket.OPEN||e.readyState===WebSocket.CONNECTING)&&e.close()}}resolveEndpointUrl(e=`/ws`){return`${window.location.protocol===`https:`?`wss:`:`ws:`}//${window.location.host}${e}`}handleJsonMessage(e){let t=e.type;if(t===`session_info`){if(typeof e.mode==`string`&&e.mode&&(this.sessionMode=e.mode),typeof e.model==`string`&&e.model&&(this.sessionModel=e.model),typeof e.location==`string`&&e.location&&(this.sessionLocation=e.location),Array.isArray(e.rejectedOverrides)){let t=e.rejectedOverrides.filter(e=>typeof e==`string`&&e.length>0);t.length>0&&this.options?.onWarning?.(`Ignored disallowed session overrides: ${t.join(`, `)}`)}this.options?.onStateChange?.()}else if(t===`overrides_rejected`&&Array.isArray(e.fields)){let t=e.fields.filter(e=>typeof e==`string`&&e.length>0);t.length>0&&this.options?.onWarning?.(`Ignored disallowed session overrides: ${t.join(`, `)}`)}else if(t===`media_config`||t===`audio_config`)this.options?.onMediaConfig?.(e);else if(t===`audio`&&typeof e.data==`string`)this.options?.onBinaryFrame?.(us(e.data));else if(t===`transcript`||t===`output_transcript`){let n=e.finished===!0||e.finished===`true`||t===`transcript`,r=typeof e.text==`string`?e.text:``;this.transcriptAssembler.appendTurn(`assistant`,r,n,!0),this.options?.onStateChange?.()}else if(t===`input_transcript`){let t=e.finished===!0||e.finished===`true`,n=typeof e.text==`string`?e.text:``;this.transcriptAssembler.appendTurn(`user`,n,t,!1),this.options?.onStateChange?.()}else if(t===`tool_call`||t===`tool_execution`)this.transcriptAssembler.addToolCall(e),this.options?.onToolCall?.(e),this.options?.onStateChange?.();else if(t===`tool_call_cancellation`&&Array.isArray(e.ids)){let t=e.ids.filter(e=>typeof e==`string`);this.transcriptAssembler.cancelToolCalls(t),this.options?.onToolCallCancellation?.(t,e),this.options?.onStateChange?.()}else if(t===`interrupted`)this.options?.onInterrupted?.(),this.transcriptAssembler.markInterrupted()&&this.options?.onStateChange?.();else if(t===`turn_complete`)this.transcriptAssembler.sealActiveTurns()&&this.options?.onStateChange?.(),this.options?.onTurnComplete?.();else if(t===`thought`){let t=typeof e.text==`string`?e.text:``;this.options?.onThought?.(t)}else if(t===`interaction_status`&&typeof e.status==`string`)this.interactionStatus=e.status,this.options?.onInteractionStatus?.(e.status),this.options?.onStateChange?.();else if(t===`generation_complete`)this.options?.onGenerationComplete?.();else if(t===`session_resumption_update`){let t={resumable:e.resumable===!0,...typeof e.newHandle==`string`&&e.newHandle?{newHandle:e.newHandle}:{},...typeof e.lastConsumedClientMessageIndex==`number`?{lastConsumedClientMessageIndex:e.lastConsumedClientMessageIndex}:{}};this.resumable=t.resumable,t.newHandle!==void 0&&(this.resumptionHandle=t.newHandle),this.options?.onSessionResumptionUpdate?.(t),this.options?.onStateChange?.()}else if(t===`go_away`){let t=typeof e.timeLeftMs==`number`&&Number.isFinite(e.timeLeftMs)?e.timeLeftMs:0;this.options?.onGoAway?.(t)}else if(t===`proactive_alert`)this.options?.onProactiveAlert?.(e);else if(t===`tools_rejected`&&Array.isArray(e.tools)){let t=e.tools.filter(e=>typeof e==`string`&&e.length>0);t.length>0&&(this.options?.onToolsRejected?.(t),this.options?.onWarning?.(`Rejected page tools: ${t.join(`, `)}`))}else if(t===`tool_timing`){let t={id:typeof e.id==`string`?e.id:``,name:typeof e.name==`string`?e.name:``,...typeof e.roundTripMs==`number`?{roundTripMs:e.roundTripMs}:{},...typeof e.execMs==`number`?{execMs:e.execMs}:{}};this.options?.onToolTiming?this.options.onToolTiming(t):this.options?.onCustomMessage?.(e)}else if(t===`sandbox_step`){let t={jobId:typeof e.jobId==`string`?e.jobId:``,kind:typeof e.kind==`string`?e.kind:`sandbox`,detail:typeof e.detail==`string`?e.detail:``,...typeof e.interactionId==`string`&&e.interactionId?{interactionId:e.interactionId}:{},...typeof e.output==`string`&&e.output?{output:e.output}:{}};this.options?.onSandboxStep?this.options.onSandboxStep(t):this.options?.onCustomMessage?.(e)}else if(t===`sandbox_artifact`){let t={id:typeof e.id==`string`?e.id:``,jobId:typeof e.jobId==`string`?e.jobId:``,path:typeof e.path==`string`?e.path:``,mimeType:typeof e.mimeType==`string`?e.mimeType:``,url:typeof e.url==`string`?e.url:``,...typeof e.interactionId==`string`&&e.interactionId?{interactionId:e.interactionId}:{},...typeof e.environmentId==`string`&&e.environmentId?{environmentId:e.environmentId}:{}};this.options?.onSandboxArtifact?this.options.onSandboxArtifact(t):this.options?.onCustomMessage?.(e)}else t===`pong`?this.options?.onPong?.():t===`status`&&(e.error===`session_limit_reached`||e.message===`session_limit_reached`)?(this.limitReached=!0,this.status=`10m Session Limit Reached`,this.options?.onWarning?.(`10-minute session limit reached.`),this.options?.onStateChange?.()):this.options?.onCustomMessage?.(e)}notifyDisconnect(){this.hasNotifiedDisconnect||(this.hasNotifiedDisconnect=!0,this.options?.onDisconnected?.())}};async function fs(){let e=new AudioContext({sampleRate:16e3}),t=URL.createObjectURL(new Blob([`
      class PcmProcessor extends AudioWorkletProcessor {
        constructor() {
          super();
          this.bufferSize = 2048;
          this.buffer = new Int16Array(this.bufferSize);
          this.offset = 0;
        }

        process(inputs) {
          const input = inputs[0];
          if (input && input.length > 0) {
            const channel = input[0];
            for (let i = 0; i < channel.length; i++) {
              const s = Math.max(-1, Math.min(1, channel[i]));
              this.buffer[this.offset] = s < 0 ? s * 0x8000 : s * 0x7FFF;
              this.offset++;

              if (this.offset >= this.bufferSize) {
                this.port.postMessage(this.buffer);
                this.offset = 0;
              }
            }
          }
          return true;
        }
      }
      registerProcessor('pcm-processor', PcmProcessor);
    `],{type:`application/javascript`}));try{await e.audioWorklet.addModule(t)}catch(t){throw e.close().catch(()=>{}),t}finally{URL.revokeObjectURL(t)}return e}var ps=new Uint8Array(new Uint16Array([258]).buffer)[0]===2,ms=8192;function hs(e){if(ps)return new Uint8Array(e.buffer,e.byteOffset,e.byteLength);let t=new ArrayBuffer(e.byteLength),n=new DataView(t);for(let t=0;t<e.length;t++)n.setInt16(t*2,e[t],!0);return new Uint8Array(t)}function gs(e){let t=e.byteLength;if(t===0)return``;if(function(e){return typeof e.toBase64==`function`}(e))return e.toBase64();if(t<=ms)return btoa(String.fromCharCode.apply(null,e));let n=[];for(let r=0;r<t;r+=ms){let i=Math.min(r+ms,t);n.push(String.fromCharCode.apply(null,e.subarray(r,i)))}return btoa(n.join(``))}function _s(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n++){let r=e[n]/32768;t+=r*r}return Math.min(1,Math.sqrt(t/e.length))}var ec=class{constructor(e={}){this.isRecording=!1,this.isSoftMuted=!1,this.audioContext=null,this.audioWorkletNode=null,this.mediaStream=null,this.startToken=0,this.callbacks=e}setSoftMuted(e){let t=this.isRecording&&!this.isSoftMuted;this.isSoftMuted=e,e&&t&&(this.callbacks.onRmsLevel?.(0),this.callbacks.onAudioStreamEnd?.())}async toggle(e){this.isRecording?this.stop():await this.start(e)}async start(e){let t=++this.startToken;try{let n=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,sampleRate:16e3}});if(t!==this.startToken){n.getTracks().forEach(e=>e.stop());return}if(this.mediaStream&&this.mediaStream.getTracks().forEach(e=>e.stop()),this.mediaStream=n,!this.audioContext){let e=await fs();if(t!==this.startToken){e.close().catch(()=>{}),this.stop({emitAudioStreamEnd:!1});return}this.audioContext=e}if(this.audioContext.state===`suspended`&&(await this.audioContext.resume(),t!==this.startToken||!this.audioContext)){this.stop({emitAudioStreamEnd:!1});return}let r=this.audioContext.createMediaStreamSource(this.mediaStream);this.audioWorkletNode=new AudioWorkletNode(this.audioContext,`pcm-processor`),this.audioWorkletNode.port.onmessage=t=>{if(this.isSoftMuted){this.callbacks.onRmsLevel?.(0);return}let n=t.data;this.callbacks.onRmsLevel?.(_s(n)),e(gs(hs(n)))},r.connect(this.audioWorkletNode),this.isRecording=!0,this.callbacks.onStateChange?.(!0)}catch(e){this.stop({emitAudioStreamEnd:!1}),this.callbacks.onError?.(e)}}stop(e){let t=this.isRecording&&!this.isSoftMuted;this.startToken++,this.audioWorkletNode&&=(this.audioWorkletNode.port.onmessage=null,this.audioWorkletNode.disconnect(),null),this.mediaStream&&=(this.mediaStream.getTracks().forEach(e=>e.stop()),null),this.audioContext&&=(this.audioContext.close().catch(()=>{}),null),this.isRecording&&(this.isRecording=!1,this.callbacks.onStateChange?.(!1)),t&&e?.emitAudioStreamEnd!==!1&&this.callbacks.onAudioStreamEnd?.()}},tc=class{constructor(e={}){this.hasReceivedAudio=!1,this.isMuted=!1,this.sampleRate=24e3,this.audioContext=null,this.analyserNode=null,this.outputGainNode=null,this.audioQueue=[],this.activeSources=new Set,this.nextPlayTime=0,this.callbacks=e}get analyser(){return this.analyserNode}get context(){return this.audioContext}get isPlaying(){return this.activeSources.size>0}init(e=24e3){if(this.audioContext&&this.sampleRate===e){this.audioContext.state===`suspended`&&this.audioContext.resume().catch(()=>{});return}this.destroyContext(),this.sampleRate=e>0?e:24e3;let t=window.AudioContext||window.webkitAudioContext;this.audioContext=new t({sampleRate:this.sampleRate}),this.analyserNode=this.audioContext.createAnalyser(),this.analyserNode.fftSize=256,this.analyserNode.smoothingTimeConstant=.8,this.outputGainNode=this.audioContext.createGain(),this.outputGainNode.gain.value=+!this.isMuted,this.analyserNode.connect(this.outputGainNode),this.outputGainNode.connect(this.audioContext.destination),this.callbacks.onStateChange?.()}toggleMute(){this.setMuted(!this.isMuted)}setMuted(e){this.isMuted!==e&&(this.isMuted=e,this.outputGainNode&&(this.outputGainNode.gain.value=+!this.isMuted),this.callbacks.onStateChange?.())}deferPlayback(e){if(!this.audioContext||e<=0)return;let t=this.audioContext.currentTime+e;this.nextPlayTime<t&&(this.nextPlayTime=t)}feed(e){let t=e.byteLength&-2;if(t===0||(this.audioContext||this.init(this.sampleRate),!this.audioContext||!this.analyserNode))return;this.audioContext.state===`suspended`&&this.audioContext.resume().catch(()=>{}),this.hasReceivedAudio||(this.hasReceivedAudio=!0,this.callbacks.onStateChange?.());let n=t===e.byteLength?e:e.slice(0,t),r=new Int16Array(n),i=this.audioContext.createBuffer(1,r.length,this.sampleRate),a=i.getChannelData(0);for(let e=0;e<r.length;e++)a[e]=r[e]/32768;this.audioQueue.push(i),this.schedulePlayback()}flushAndInterrupt(){let e=this.activeSources.size>0;this.audioQueue=[];for(let e of this.activeSources)try{e.stop(),e.disconnect()}catch{}this.activeSources.clear(),this.nextPlayTime=0,e&&this.callbacks.onPlayingChange?.(!1)}destroy(){this.destroyContext(),this.hasReceivedAudio=!1}destroyContext(){this.flushAndInterrupt(),this.analyserNode=null,this.outputGainNode=null,this.audioContext&&this.audioContext.state!==`closed`&&this.audioContext.close().catch(()=>{}),this.audioContext=null}schedulePlayback(){if(!this.audioContext||!this.analyserNode||this.audioQueue.length===0)return;let e=this.activeSources.size===0,t=this.audioContext.currentTime;for(this.nextPlayTime<t&&(this.nextPlayTime=t);this.audioQueue.length>0;){let e=this.audioQueue.shift(),t=this.audioContext.createBufferSource();t.buffer=e,t.connect(this.analyserNode),t.onended=()=>{this.activeSources.delete(t),this.activeSources.size===0&&this.callbacks.onPlayingChange?.(!1)},this.activeSources.add(t),t.start(this.nextPlayTime),this.nextPlayTime+=e.duration}e&&this.activeSources.size>0&&this.callbacks.onPlayingChange?.(!0)}},nc=class{constructor(e={}){this.isCameraActive=!1,this.isScreenShareActive=!1,this.cameraStream=null,this.cameraIntervalId=null,this.cameraInternalVideo=null,this.screenStream=null,this.screenIntervalId=null,this.screenInternalVideo=null,this.cameraToken=0,this.screenToken=0,this.callbacks=e}stopAll(){this.stopCamera(),this.stopScreenShare()}async toggleCamera(e,t){this.isCameraActive?this.stopCamera():await this.startCamera(e,t)}async startCamera(e,t){this.isScreenShareActive&&this.stopScreenShare();let n=++this.cameraToken;try{let r=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480}}});if(n!==this.cameraToken){r.getTracks().forEach(e=>e.stop());return}this.cameraStream&&this.cameraStream.getTracks().forEach(e=>e.stop()),this.cameraStream=r,this.isCameraActive=!0,this.callbacks.onStateChange?.();let i=await t?.()??this.createHeadlessVideoElement(`camera`);if(n!==this.cameraToken||(i.srcObject=this.cameraStream,await i.play().catch(()=>{}),n!==this.cameraToken)){this.stopCamera();return}let a=document.createElement(`canvas`),o=a.getContext(`2d`),s=this.callbacks.intervalMs??1e3,c=this.callbacks.jpegQuality??.7;this.cameraIntervalId=setInterval(async()=>{let n=await t?.()??i;if(!n||!n.videoWidth||!n.videoHeight)return;a.width=n.videoWidth,a.height=n.videoHeight,o?.drawImage(n,0,0,a.width,a.height);let r=a.toDataURL(`image/jpeg`,c).split(`,`)[1];r&&e(r)},s)}catch(e){this.stopCamera(),this.callbacks.onError?.(`camera`,e)}}stopCamera(){this.cameraToken++,this.cameraIntervalId&&=(clearInterval(this.cameraIntervalId),null),this.cameraInternalVideo&&=(this.cameraInternalVideo.srcObject=null,null),this.cameraStream&&=(this.cameraStream.getTracks().forEach(e=>e.stop()),null),this.isCameraActive&&(this.isCameraActive=!1,this.callbacks.onStateChange?.())}async toggleScreenShare(e,t){this.isScreenShareActive?this.stopScreenShare():await this.startScreenShare(e,t)}async startScreenShare(e,t){this.isCameraActive&&this.stopCamera();let n=++this.screenToken;try{let r=await navigator.mediaDevices.getDisplayMedia({video:{width:{ideal:1280},height:{ideal:720}},audio:!1});if(n!==this.screenToken){r.getTracks().forEach(e=>e.stop());return}this.screenStream&&this.screenStream.getTracks().forEach(e=>e.stop()),this.screenStream=r,this.isScreenShareActive=!0,this.callbacks.onStateChange?.();let i=this.screenStream.getVideoTracks()[0];i&&(i.onended=()=>{this.stopScreenShare()});let a=await t?.()??this.createHeadlessVideoElement(`screen`);if(n!==this.screenToken||(a.srcObject=this.screenStream,await a.play().catch(()=>{}),n!==this.screenToken)){this.stopScreenShare();return}let o=document.createElement(`canvas`),s=o.getContext(`2d`),c=this.callbacks.intervalMs??1e3,l=this.callbacks.jpegQuality??.7,u=this.callbacks.maxScreenDimension??1280;this.screenIntervalId=setInterval(async()=>{let n=await t?.()??a;if(!n||!n.videoWidth||!n.videoHeight)return;let r=n.videoWidth,i=n.videoHeight;(r>u||i>u)&&(r>i?(i=Math.round(i*u/r),r=u):(r=Math.round(r*u/i),i=u)),o.width=r,o.height=i,s?.drawImage(n,0,0,r,i);let c=o.toDataURL(`image/jpeg`,l).split(`,`)[1];c&&e(c)},c)}catch(e){this.stopScreenShare(),this.callbacks.onError?.(`screen`,e)}}stopScreenShare(){this.screenToken++,this.screenIntervalId&&=(clearInterval(this.screenIntervalId),null),this.screenInternalVideo&&=(this.screenInternalVideo.srcObject=null,null),this.screenStream&&=(this.screenStream.getTracks().forEach(e=>{e.onended=null,e.stop()}),null),this.isScreenShareActive&&(this.isScreenShareActive=!1,this.callbacks.onStateChange?.())}createHeadlessVideoElement(e){let t=document.createElement(`video`);return t.muted=!0,t.playsInline=!0,e===`camera`?this.cameraInternalVideo=t:this.screenInternalVideo=t,t}},rc=`ticket`,ic=class extends Error{constructor(e,t,n){super(e),this.name=`WebSocketTicketError`,this.endpoint=t,this.status=n}};async function ac(e=`/api/ticket`,t){let n=e.trim();if(!n)throw new ic(`WebSocket ticket endpoint must be non-empty.`,e);let r=await fetch(n,{...t,method:t?.method??`POST`}),i;if(!r.ok)throw new ic(r.status===401||r.status===403?`WebSocket ticket authentication failed (${r.status}).`:`WebSocket ticket request failed (${r.status}).`,n,r.status);try{i=await r.json()}catch{throw new ic(`WebSocket ticket response was not valid JSON.`,n,r.status)}if(!i||typeof i!=`object`||Array.isArray(i))throw new ic(`WebSocket ticket response must be a JSON object.`,n,r.status);let a=i,o=typeof a.ticket==`string`?a.ticket.trim():``;if(!o)throw new ic(`WebSocket ticket response did not include a non-empty ticket.`,n,r.status);let s=typeof a.expiresAt==`string`&&a.expiresAt.trim()?a.expiresAt.trim():void 0;return s===void 0?{ticket:o}:{ticket:o,expiresAt:s}}function oc(e,t,n=rc){let r=t.trim();if(!r)throw Error(`WebSocket ticket must be non-empty.`);let i=n.trim()||`ticket`;if(/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(e)){let t=new URL(e);return t.searchParams.set(i,r),t.toString()}let a=new URL(e,`http://livebridge.invalid`);return a.searchParams.set(i,r),`${a.pathname}${a.search}${a.hash}`}var sc={soft:{cutoffHz:780,peakGain:.032,durationSec:.85,includeUpperFourth:!0},subtle:{cutoffHz:620,peakGain:.014,durationSec:.55,includeUpperFourth:!1}},cc=class{constructor(e=`soft`){this.mode=e}setMode(e){this.mode=e}cycleMode(){let e=[`soft`,`subtle`,`off`],t=e.indexOf(this.mode);return this.mode=e[(t+1)%e.length],this.mode}playAmbientCue(e){if(this.mode===`off`)return 0;let t=sc[this.mode],n=e.currentTime,r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.setValueAtTime(t.cutoffHz,n),r.Q.setValueAtTime(.7,n);let i=e.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(t.peakGain,n+.06),i.gain.exponentialRampToValueAtTime(1e-4,n+t.durationSec);let a=e.createOscillator();a.type=`sine`,a.frequency.setValueAtTime(392,n),a.connect(r);let o=null;if(t.includeUpperFourth){o=e.createOscillator();let t=e.createGain();o.type=`sine`,o.frequency.setValueAtTime(523.25,n),t.gain.setValueAtTime(.45,n),o.connect(t),t.connect(r)}return r.connect(i),i.connect(e.destination),a.start(n),a.stop(n+t.durationSec+.05),o&&(o.start(n+.03),o.stop(n+t.durationSec+.05)),t.durationSec}playTurnTone(e){if(this.mode===`off`)return 0;let t=e.currentTime,n=e.createOscillator(),r=e.createBiquadFilter(),i=e.createGain();n.type=`sine`,n.frequency.setValueAtTime(392,t),r.type=`lowpass`,r.frequency.setValueAtTime(680,t);let a=this.mode===`subtle`?.01:.02;return i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(a,t+.05),i.gain.exponentialRampToValueAtTime(1e-4,t+.4),n.connect(r),r.connect(i),i.connect(e.destination),n.start(t),n.stop(t+.45),.4}},lc=Object.freeze({transport:`websocket`,fullDuplex:!1,supportsTextInput:!0,supportsAvatar:!0,supportsContextUpdate:!0,supportsVisualHud:!1}),uc=class{constructor(e=new ds){this.kind=`websocket`,this.client=e}get capabilities(){return lc}get status(){return this.client.status}get isConnected(){return this.client.isConnected}get isTerminating(){return this.client.isTerminating}get sessionMode(){return this.client.sessionMode}get sessionModel(){return this.client.sessionModel}get sessionLocation(){return this.client.sessionLocation}get interactionStatus(){return this.client.interactionStatus}get resumptionHandle(){return this.client.resumptionHandle}get resumable(){return this.client.resumable}get transcript(){return this.client.transcript}connect(e){let t=e;this.client.connect(t)}sendPayload(e){this.client.sendPayload(e)}sendAudioChunk(e){this.client.sendAudioChunk(e)}sendAudioStreamEnd(){return this.client.sendAudioStreamEnd()}sendVideoFrame(e,t=`image/jpeg`){this.client.sendVideoFrame(e,t)}sendText(e){return this.client.sendText(e)}sendToolResult(e,t,n,r){this.client.sendToolResult(e,t,n,r)}sendContextUpdate(e){return this.client.sendContextUpdate(e)}terminate(){this.client.terminate()}disconnect(){this.client.disconnect()}cleanup(){this.client.cleanup()}};function dc(e){return e===`user`?`user`:`model`}var fc=class{constructor(e={}){this.openStreams=new Map,this.lastBySpeaker=new Map,this.rowList=[],this.historyList=[],this.nextRowId=1,this.maxRows=Math.max(1,e.maxRows??3),this.silenceSplitMs=Math.max(0,e.silenceSplitMs??900),this.maxWordsPerRow=Math.max(1,e.maxWordsPerRow??13),this.now=e.now??(()=>Date.now())}get rows(){return this.rowList.map(e=>({...e}))}get history(){return this.historyList.map(e=>({...e}))}reset(){this.openStreams.clear(),this.lastBySpeaker.clear(),this.rowList.length=0,this.historyList.length=0}handleEvent(e){let t=e?.event_type,n=e?.transcript_id;if(!t||!n)return this.rows;if(t===`output.transcript.start`)this.openStreams.set(n,{source:dc(e.source),parts:[]});else if(t===`output.transcript.delta`&&e.text){let t=this.openStreams.get(n);t||(t={source:dc(e.source),parts:[]},this.openStreams.set(n,t)),e.transcription_type===`interim`?this.setInterim(t.source,e.text):(t.parts.push(e.text),this.appendFinal(t.source,e.text))}else if(t===`output.transcript.stop`){let e=this.openStreams.get(n);if(e){let t=e.parts.reduce(os,``).trim();t&&this.historyList.push({timestampMs:this.now(),source:e.source,text:t}),this.openStreams.delete(n)}}return this.rows}appendFinal(e,t){let n=this.now(),r=this.lastBySpeaker.get(e),i=r?this.rowList.find(e=>e.id===r.rowId):void 0,a=i?i.text.trim().split(/\s+/).filter(Boolean).length:0;if(i&&r&&n-r.timestampMs<this.silenceSplitMs&&a<this.maxWordsPerRow)return i.text=os(i.text,t),i.interim=``,this.lastBySpeaker.set(e,{rowId:i.id,timestampMs:n}),i.id;let o={id:this.nextRowId++,source:e,text:t.trimStart(),interim:``};for(this.rowList.push(o);this.rowList.length>this.maxRows;)this.rowList.shift();return this.lastBySpeaker.set(e,{rowId:o.id,timestampMs:n}),o.id}setInterim(e,t){let n=this.now(),r=this.lastBySpeaker.get(e),i=r?this.rowList.find(e=>e.id===r.rowId):void 0;if(i)i.interim=t;else{let r={id:this.nextRowId++,source:e,text:``,interim:t};for(this.rowList.push(r);this.rowList.length>this.maxRows;)this.rowList.shift();this.lastBySpeaker.set(e,{rowId:r.id,timestampMs:n})}}};function pc(e){let t=e.endsWith(`==`)?2:+!!e.endsWith(`=`);return Math.floor(e.length*3/4)-t}function mc(e){return e.urgent===!0||e.kind===`alert`}function hc(e,t,n,r){let i=t.split(/\s+/).filter(Boolean),a=[],o=``;for(let t of i){let r=o?`${o} ${t}`:t;o&&e.measureText(r).width>n?(a.push(o),o=t):o=r}if(o&&a.push(o),a.length>r){let e=a.slice(0,r);return e[r-1]=e[r-1].replace(/\s*\S*$/,``)+`…`,e}return a}var gc=class{constructor(e,t={}){this.lastQuality=0,this.lastBytes=0,this.canvas=null,this.intervalId=null,this.burstToken=0,this.burstTimer=null,this.burstResolve=null,this.continuousCue=null,this.continuousFrame=null,this.sender=e,this.streamId=t.streamId??`hud`,this.width=t.width??640,this.height=t.height??360,this.maxBytes=t.maxBytes??46e3,this.intervalMs=t.intervalMs??1e3,this.qualities=t.jpegQualities&&t.jpegQualities.length>0?[...t.jpegQualities]:[.72,.5],this.onWarning=t.onWarning}get isActive(){return this.intervalId!==null}renderCanvas(e,t=1){this.canvas||=document.createElement(`canvas`);let n=this.canvas;n.width=Math.max(1,Math.round(this.width*t)),n.height=Math.max(1,Math.round(this.height*t));let r=n.getContext(`2d`);if(!r)return n;let i=mc(e);r.save(),r.scale(t,t);let a=this.width,o=this.height;r.fillStyle=i?`#b3001b`:`#0b1220`,r.fillRect(0,0,a,o),r.lineWidth=16,r.strokeStyle=i?`#ffd7dc`:`#4cc9f0`,r.strokeRect(8,8,a-16,o-16),r.textBaseline=`top`,r.fillStyle=i?`#ffffff`:`#9fe7ff`,r.font=`bold 28px sans-serif`;let s=(e.title??(i?`ALERT`:`CUE`)).toUpperCase();r.fillText(s,40,36),r.fillStyle=`#ffffff`,r.font=`bold 44px sans-serif`;let c=hc(r,e.text,a-80,4),l=86;for(let e of c)r.fillText(e,40,l),l+=54;if(e.detail){r.fillStyle=i?`#ffe3e6`:`#b8c4d8`,r.font=`26px sans-serif`;let t=hc(r,e.detail,a-80,1);r.fillText(t[0]??``,40,o-70)}return r.restore(),n}renderJpeg(e){let t=null;for(let n of[1,.5]){let r=this.renderCanvas(e,n),i=n===1?this.qualities:[this.qualities.at(-1)];for(let e of i){let n=r.toDataURL(`image/jpeg`,e),i=n.slice(n.indexOf(`,`)+1),a=pc(i);if(t={base64:i,bytes:a,quality:e},a<=this.maxBytes)return this.lastQuality=e,this.lastBytes=a,i}}return this.onWarning?.(`HUD card is ${t?.bytes??0} bytes, above the ${this.maxBytes} byte ceiling; frame dropped.`),null}sendOnce(e){let t=this.renderJpeg(e);return t!==null&&this.sender(t,this.streamId)===!0}async sendBurst(e,t={}){let n=Math.max(1,t.frames??3),r=Math.max(0,t.intervalMs??this.intervalMs);this.cancelBurst();let i=++this.burstToken,a=this.renderJpeg(e);if(a===null)return 0;let o=0;for(let e=0;e<n&&!(i!==this.burstToken||(this.sender(a,this.streamId)===!0&&o++,e<n-1&&!await new Promise(e=>{this.burstResolve=()=>e(!1),this.burstTimer=setTimeout(()=>{this.burstTimer=null,this.burstResolve=null,e(!0)},r)})));e++);return o}start(e){this.cancelBurst(),this.continuousCue=e,this.continuousFrame=this.renderJpeg(e),this.pushContinuous(),this.intervalId===null&&(this.intervalId=setInterval(()=>this.pushContinuous(),this.intervalMs))}stop(){this.intervalId!==null&&(clearInterval(this.intervalId),this.intervalId=null),this.continuousCue=null,this.continuousFrame=null,this.cancelBurst()}dispose(){this.stop()}pushContinuous(){this.continuousCue!==null&&this.continuousFrame!==null&&this.sender(this.continuousFrame,this.streamId)}cancelBurst(){if(this.burstToken++,this.burstTimer!==null&&(clearTimeout(this.burstTimer),this.burstTimer=null),this.burstResolve){let e=this.burstResolve;this.burstResolve=null,e()}}},_c=new TextDecoder(`utf-8`);function el(e){let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`),n=[];for(let e=0;e<t.length;e++){let r=t[e];if(e!==t.length-1||r!==``){if(r.startsWith(`a=candidate:`)){let t=r.slice(12),n=t.trim(),i=n.split(/\s+/),a=i[1]?.toLowerCase(),o=i[2]?.toLowerCase();if(a===`ssltcp`||o===`ssltcp`)continue;t.startsWith(` `)&&(a===`udp`||a===`tcp`)&&(r=`a=candidate:f${e} ${n}`)}n.push(r)}}return n.length>0?n.join(`\r
`)+`\r
`:``}async function tl(e){return typeof e==`string`?e:e instanceof ArrayBuffer?_c.decode(e):ArrayBuffer.isView(e)?_c.decode(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)):typeof Blob<`u`&&e instanceof Blob?await e.text():String(e)}function nl(e){let t=JSON.parse(e);if(!t||typeof t!=`object`||Array.isArray(t))return[];let n=t;return Array.isArray(n.events)?n.events.filter(e=>!!e&&typeof e==`object`&&!Array.isArray(e)):[n]}var rl=`gemini-live-duplex-1`,il=`X-Livebridge-Session`,al=65536,ol=.72,sl=1<<20;function cl(e){return e!==null&&(typeof e==`object`||typeof e==`function`)&&typeof e.then==`function`}function E(e){return typeof e==`string`?e:``}function ll(e){return typeof e==`number`&&Number.isFinite(e)?e:0}function ul(e){return e&&typeof e==`object`&&!Array.isArray(e)?e:null}function dl(){return{audioSeconds:0,audioVideoSeconds:0,inputTokens:0,outputTokens:0,thoughtTokens:0,googleSearches:0,legs:0}}function fl(e){return e instanceof Error?e.message:String(e)}var D=class{constructor(e={}){this.kind=`webrtc`,this.transcriptAssembler=new cs,this.rollingCaptions=new fc,this.status=`Idle`,this.isTerminating=!1,this.sessionMode=`voice`,this.sessionModel=``,this.sessionLocation=``,this.interactionStatus=``,this.resumptionHandle=``,this.resumable=!1,this.options={},this.session=null,this.pc=null,this.clientDC=null,this.generation=0,this.connectToken=0,this.inbox=Promise.resolve(),this.micStream=null,this.micTrack=null,this.micMuted=!1,this.audioContext=null,this.rmsTimer=null,this.audioEl=null,this.muted=!1,this.videoSender=null,this.videoTrack=null,this.committedUsage=dl(),this.legUsage=dl(),this.legCount=0,this.reconnecting=!1,this.tokenRevoked=!1,this.finalized=!1,this.notifiedDisconnect=!1,this.completionWaiter=null,this.terminateTimer=null,this.seenCalls=new Set,this.settings=e,e.audioElement&&(this.audioEl=e.audioElement)}get capabilities(){let e=this.sessionModel===rl;return{transport:`webrtc`,fullDuplex:e,supportsTextInput:!e,supportsAvatar:!1,supportsContextUpdate:!1,supportsVisualHud:!0}}get isConnected(){return this.clientDC!==null&&this.clientDC.readyState===`open`}get transcript(){return this.transcriptAssembler.entries}get usage(){let e=this.committedUsage,t=this.legUsage;return{audioSeconds:e.audioSeconds+t.audioSeconds,audioVideoSeconds:e.audioVideoSeconds+t.audioVideoSeconds,inputTokens:e.inputTokens+t.inputTokens,outputTokens:e.outputTokens+t.outputTokens,thoughtTokens:e.thoughtTokens+t.thoughtTokens,googleSearches:e.googleSearches+t.googleSearches,legs:this.legCount}}get interactionId(){return this.session?.interactionId??``}get isMuted(){return this.muted}get isMicMuted(){return this.micMuted}async connect(e){this.release(!1);let t=++this.connectToken;this.options=e,this.finalized=!1,this.notifiedDisconnect=!1,this.tokenRevoked=!1,this.isTerminating=!1,this.status=`Connecting...`,this.sessionModel=``,this.interactionStatus=``,this.resumptionHandle=``,this.resumable=!1,this.session=null,this.committedUsage=dl(),this.legUsage=dl(),this.legCount=0,this.seenCalls.clear(),this.transcriptAssembler.reset(),this.rollingCaptions.reset(),this.options.onStateChange?.();try{let n=e.endpoint??e.url;if(!n)throw Error(`LiveWebRTCTransport requires an endpoint.`);if(await this.openPeer(async t=>{let r=ul(e.initialPayload)??{},i=await this.resolveHeaders(),a=await this.postJson(n,{...r,offerSdp:t},i),o={interactionId:E(a.interactionId),model:E(a.model),sessionToken:E(a.sessionToken),toolEndpoint:E(a.toolEndpoint),reconnectEndpoint:E(a.reconnectEndpoint),closeEndpoint:E(a.closeEndpoint),serverTools:new Set(Array.isArray(a.serverTools)?a.serverTools.filter(e=>typeof e==`string`):[]),authToken:E(a.authToken),webrtcUrl:E(a.webrtcUrl)};if(this.session=o,this.sessionModel=o.model,this.resumptionHandle=o.interactionId,this.resumable=!!(o.reconnectEndpoint||o.authToken&&o.webrtcUrl),Array.isArray(a.warnings))for(let e of a.warnings)typeof e==`string`&&e&&this.options.onWarning?.(e);let s=E(a.answerSdp);if(s)return s;if(o.authToken&&o.webrtcUrl)return this.directAnswer(t,o);throw Error(`Broker response had no answerSdp or authToken.`)},t),t!==this.connectToken)return;this.legCount=1,this.status=this.isConnected?`Connected`:`Negotiating...`,this.options.onStateChange?.()}catch(e){if(t!==this.connectToken)return;this.status=`Error connecting`,this.options.onWarning?.(`WebRTC connection failed: ${fl(e)}`),this.finalize(`Error connecting`)}}async openPeer(e,t){let n=(this.settings.createPeerConnection??(e=>new RTCPeerConnection(e)))(this.settings.rtcConfiguration),r=++this.generation;this.pc=n,this.videoSender=null;let i=n.createDataChannel(`events`);if(this.clientDC=i,this.wireChannel(i,r,!0),n.addEventListener(`datachannel`,e=>{r===this.generation&&this.wireChannel(e.channel,r,!1)}),n.addEventListener(`track`,e=>{if(r!==this.generation||e.track.kind!==`audio`)return;let t=this.ensureAudioElement();t.srcObject=e.streams[0]??new MediaStream([e.track]),t.muted=this.muted,t.play?.().catch(()=>{})}),n.addEventListener(`connectionstatechange`,()=>{r===this.generation&&(n.connectionState===`failed`?this.handleUnexpectedDrop(`WebRTC connection failed.`):n.connectionState===`closed`&&this.handleUnexpectedDrop(`WebRTC connection closed.`))}),await this.attachMic(n),this.settings.videoTransceiver!==!1){let e=n.addTransceiver(`video`,{direction:`sendonly`});this.videoSender=e.sender,this.videoTrack&&await e.sender.replaceTrack(this.videoTrack)}let a=await n.createOffer();await n.setLocalDescription(a),await this.waitForIce(n);let o=await e(n.localDescription?.sdp??a.sdp??``);t===this.connectToken&&r===this.generation&&await n.setRemoteDescription({type:`answer`,sdp:el(o)})}async directAnswer(e,t){let n=new URL(t.webrtcUrl,globalThis.location?.href);n.searchParams.has(`auth_token`)||n.searchParams.set(`auth_token`,t.authToken);let r=await this.postJson(n.toString(),{offer_sdp:e}),i=E(r.answer_sdp)||E(r.answerSdp);if(!i)throw Error(`:webrtc response had no answer_sdp.`);return i}fetcher(){return this.settings.fetch??((e,t)=>globalThis.fetch(e,t))}resolveHeaders(e=this.settings.headers,t=this.options.headers){let n=typeof e==`function`?e():e,r=typeof t==`function`?t():t;return cl(n)||cl(r)?Promise.all([n,r]).then(([e,t])=>({...e??{},...t??{}})):{...n??{},...r??{}}}async postJson(e,t,n={}){let r=await this.fetcher()(e,{method:`POST`,headers:{...n,"Content-Type":`application/json`},body:JSON.stringify(t)});if(!r.ok){let e=``;try{e=(await r.text()).slice(0,200)}catch{}throw Error(`HTTP ${r.status}${e?`: ${e}`:``}`)}return ul(await r.json())??{}}waitForIce(e){return e.iceGatheringState===`complete`?Promise.resolve():new Promise(t=>{let n=()=>{clearTimeout(i),e.removeEventListener(`icegatheringstatechange`,r),t()},r=()=>{e.iceGatheringState===`complete`&&n()},i=setTimeout(n,this.settings.iceGatheringTimeoutMs??2500);e.addEventListener(`icegatheringstatechange`,r)})}wireChannel(e,t,n){e.binaryType=`arraybuffer`,e.addEventListener(`message`,e=>{t===this.generation&&this.enqueue(e.data)}),n&&e.addEventListener(`open`,()=>{t!==this.generation||this.finalized||(this.isTerminating||(this.status=`Connected`),this.options.onStateChange?.())}),e.addEventListener(`close`,()=>{t===this.generation&&this.handleUnexpectedDrop(`WebRTC DataChannel closed.`)}),e.addEventListener(`error`,e=>{if(t!==this.generation)return;let n=e.error,r=n?.message?`: ${n.message}`:``;this.handleUnexpectedDrop(`WebRTC DataChannel error${r}.`)})}handleUnexpectedDrop(e){this.finalized||this.reconnecting||(this.isTerminating||this.options.onWarning?.(e),this.finalize())}enqueue(e){this.inbox=this.inbox.then(async()=>{try{let t=await tl(e);for(let e of nl(t))this.handleEvent(e)}catch(e){console.error(`Error handling WebRTC event`,e)}})}handleEvent(e){let t=E(e.event_type);switch(t){case`output.transcript.start`:case`output.transcript.delta`:case`output.transcript.stop`:this.handleTranscript(t,e);break;case`function_call`:this.handleFunctionCall(e);break;case`usage`:this.handleUsage(e);break;case`step.delta`:(this.options.onStep??this.settings.onStep)?.(e);break;case`interaction.requires_reconnection`:this.warmReconnect();break;case`interaction.completed`:this.completionWaiter?.();break;case`interaction.status_update`:{let t=E(e.status);t&&(this.interactionStatus=t,this.options.onInteractionStatus?.(t),this.options.onStateChange?.());break}case`proactive_alert`:this.options.onProactiveAlert?.(e);break;case`error`:{let t=ul(e.error);this.options.onWarning?.(E(t?.message)||E(e.message)||`Live interaction error.`);break}case`step.start`:case`step.stop`:case`output.audio.start`:case`output.interrupted`:break;default:t&&this.options.onCustomMessage?.(e)}}handleTranscript(e,t){let n=E(t.transcript_id),r=t.source===`user`?`user`:`assistant`;n&&(e===`output.transcript.start`?this.transcriptAssembler.startStreamTurn(n,r):e===`output.transcript.delta`?this.transcriptAssembler.appendStreamDelta(n,E(t.text),{isInterim:t.transcription_type===`interim`,role:r}):this.transcriptAssembler.stopStreamTurn(n)),this.rollingCaptions.handleEvent(t),this.options.onStateChange?.()}handleUsage(e){let t=ul(e.usage)??e,n=(...e)=>{for(let n of e)if(typeof t[n]==`number`)return ll(t[n]);return 0};this.legUsage={audioSeconds:n(`total_audio_seconds`,`audio_seconds`),audioVideoSeconds:n(`total_audio_video_seconds`,`audio_video_seconds`),inputTokens:n(`total_input_tokens`,`input_tokens`),outputTokens:n(`total_output_tokens`,`output_tokens`),thoughtTokens:n(`total_thought_tokens`,`thought_tokens`),googleSearches:n(`total_google_searches`,`google_searches`,`total_google_search_calls`),legs:0};let r=this.usage;(this.options.onUsage??this.settings.onUsage)?.(r)}handleFunctionCall(e){let t=E(e.call_id)||E(e.id),n=E(e.name);if(!t||!n||this.seenCalls.has(t))return;this.seenCalls.add(t);let r=ul(e.arguments);if(!r&&typeof e.arguments==`string`)try{r=ul(JSON.parse(e.arguments))}catch{r=null}r??={},this.transcriptAssembler.addToolCall({id:t,name:n,args:r}),this.options.onStateChange?.();let i=this.session;i&&i.toolEndpoint&&i.serverTools.has(n)?this.relayServerTool(i,t,n,r):this.options.onToolCall?.({id:t,name:n,args:r})}async relayServerTool(e,t,n,r){let i;try{let a={...await this.resolveHeaders()};e.sessionToken&&(a[il]=e.sessionToken);let o=await this.postJson(e.toolEndpoint,{interactionId:e.interactionId,callId:t,name:n,args:r},a);i=ul(o.result)??o}catch(e){i={error:fl(e)}}this.sendToolResult(t,n,i)}sendToolResult(e,t,n,r){this.sendPayload({event_type:`function_result`,call_id:e,name:t,result:n})}sendPayload(e){this.sendJson(e)}sendJson(e){let t=this.clientDC;return!t||t.readyState!==`open`?!1:(t.send(JSON.stringify(e)),!0)}sendAudioChunk(e){}sendAudioStreamEnd(){return!1}sendVideoFrame(e,t=`image/jpeg`,n=`media`){this.trySendVideoFrame(e,t,n)}get maxVideoFrameBytes(){let e=this.pc?.sctp?.maxMessageSize??al;return Math.floor(e*ol)}trySendVideoFrame(e,t,n){let r=this.clientDC;if(!r||r.readyState!==`open`)return!1;let i=pc(e),a=this.maxVideoFrameBytes;return i>a?(this.options.onWarning?.(`Dropped ${n} video frame: ${i} bytes exceeds the ${a} byte DataChannel ceiling.`),!1):r.bufferedAmount>sl?!1:this.sendJson({event_type:`input.video.append`,stream_id:n,mime_type:t,data:e})}createHudChannel(e={}){let t=e.streamId??`hud`;return new gc((e,n)=>this.trySendVideoFrame(e,`image/jpeg`,n||t),{...e,streamId:t})}sendText(e){let t=e.trim();return!t||!this.capabilities.supportsTextInput||!this.sendJson({event_type:`input.text.append`,text:t})?!1:(this.transcriptAssembler.addUserText(t),this.options.onStateChange?.(),!0)}sendContextUpdate(e){return!1}async attachMic(e){if(this.settings.captureMic===!1)e.addTransceiver(`audio`,{direction:`recvonly`});else try{if(!this.micStream){let e=this.settings.getUserMedia??(e=>navigator.mediaDevices.getUserMedia(e));this.micStream=await e({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.micTrack=this.micStream.getAudioTracks()[0]??null,this.micTrack&&(this.micTrack.enabled=!this.micMuted,(typeof this.micTrack.getSettings==`function`?this.micTrack.getSettings():void 0)?.echoCancellation===!1&&this.options.onWarning?.(`Microphone track has echoCancellation disabled; speakerphone echo may leak into USER_ASR during the opening seconds before server-side AEC converges.`)),this.startMeter()}if(!this.micTrack)throw Error(`no audio track`);e.addTrack(this.micTrack,this.micStream)}catch(t){this.options.onWarning?.(`Microphone unavailable: ${fl(t)}`),e.addTransceiver(`audio`,{direction:`recvonly`})}}startMeter(){if(this.micStream&&this.rmsTimer===null)try{let e=new AudioContext;this.audioContext=e,e.resume().catch(()=>{});let t=e.createAnalyser();t.fftSize=1024,e.createMediaStreamSource(this.micStream).connect(t);let n=new Float32Array(t.fftSize);this.rmsTimer=setInterval(()=>{let e=0;if(!this.micMuted){t.getFloatTimeDomainData(n);let r=0;for(let e=0;e<n.length;e++)r+=n[e]*n[e];e=Math.min(1,Math.sqrt(r/n.length))}this.emitRms(e)},this.settings.rmsIntervalMs??50)}catch(e){this.options.onWarning?.(`Mic metering unavailable: ${fl(e)}`)}}setMicMuted(e){this.micMuted=e,this.micTrack&&(this.micTrack.enabled=!e),e&&this.emitRms(0)}emitRms(e){(this.options.onRmsLevel??this.settings.onRmsLevel)?.(e)}setMuted(e){this.muted=e,this.audioEl&&(this.audioEl.muted=e)}async setVideoTrack(e){let t=this.videoTrack;this.videoTrack=e,this.videoSender?await this.videoSender.replaceTrack(e):e&&this.options.onWarning?.(`No video transceiver is negotiated; the track will attach on the next connection.`),e===null&&t&&t.stop()}ensureAudioElement(){if(!this.audioEl){let e=document.createElement(`audio`);e.autoplay=!0,e.setAttribute(`playsinline`,``),this.audioEl=e}return this.audioEl}async warmReconnect(){let e=this.session;if(!e||this.reconnecting||this.isTerminating||this.finalized)return;this.reconnecting=!0;let t=this.connectToken;try{if(this.sendJson({event_type:`interaction.disconnect`}),this.commitLegUsage(),this.status=`Reconnecting...`,this.options.onStateChange?.(),this.closePeer(),await this.openPeer(async t=>{if(e.reconnectEndpoint){let n={...await this.resolveHeaders()};e.sessionToken&&(n[il]=e.sessionToken);let r=await this.postJson(e.reconnectEndpoint,{interactionId:e.interactionId,offerSdp:t},n),i=E(r.sessionToken);i&&(e.sessionToken=i);let a=E(r.answerSdp);if(!a)throw Error(`Reconnect response had no answerSdp.`);return a}if(e.authToken&&e.webrtcUrl)return this.directAnswer(t,e);throw Error(`No reconnect route available.`)},t),t!==this.connectToken)return;this.legCount++,this.status=this.isConnected?`Connected`:`Negotiating...`,this.options.onStateChange?.()}catch(e){if(t!==this.connectToken)return;this.options.onWarning?.(`WebRTC reconnect failed: ${fl(e)}`),this.finalize()}finally{this.reconnecting=!1}}commitLegUsage(){let e=this.committedUsage,t=this.legUsage;this.committedUsage={audioSeconds:e.audioSeconds+t.audioSeconds,audioVideoSeconds:e.audioVideoSeconds+t.audioVideoSeconds,inputTokens:e.inputTokens+t.inputTokens,outputTokens:e.outputTokens+t.outputTokens,thoughtTokens:e.thoughtTokens+t.thoughtTokens,googleSearches:e.googleSearches+t.googleSearches,legs:0},this.legUsage=dl()}terminate(){if(this.isTerminating||this.finalized)return;if(this.isTerminating=!0,this.status=`Disconnecting...`,this.options.onStateChange?.(),this.options.onBeforeTerminate?.(),this.micTrack&&(this.micTrack.enabled=!1),!this.sendJson({event_type:`interaction.complete`})){this.finalize();return}let e=this.options.terminateTimeoutMs??5e3,t=()=>{this.completionWaiter=null,this.terminateTimer!==null&&(clearTimeout(this.terminateTimer),this.terminateTimer=null),this.finalize()};this.completionWaiter=t,this.terminateTimer=setTimeout(t,e)}disconnect(){this.finalized||this.sendJson({event_type:`interaction.complete`}),this.finalize()}cleanup(){this.release()}finalize(e=`Disconnected`){this.release(),this.status=e,this.options.onStateChange?.(),this.notifiedDisconnect||(this.notifiedDisconnect=!0,this.options.onDisconnected?.())}release(e=!0){this.connectToken++,this.terminateTimer!==null&&(clearTimeout(this.terminateTimer),this.terminateTimer=null),this.completionWaiter=null,this.isTerminating=!1,this.finalized=!0,this.revokeSession(),e&&this.detachVideo(),this.closePeer(),this.releaseMic(),this.audioEl&&(this.audioEl.srcObject=null)}revokeSession(){let e=this.session;if(!e||this.tokenRevoked||!e.closeEndpoint)return;this.tokenRevoked=!0;let t=this.fetcher(),n=e.closeEndpoint,r=e.sessionToken,i=e=>{let i={...e};r&&(i[il]=r);try{Promise.resolve(t(n,{method:`DELETE`,headers:i,keepalive:!0})).catch(()=>{})}catch{}};try{let e=this.resolveHeaders();cl(e)?e.then(i,()=>{}):i(e)}catch{}}detachVideo(){let e=this.videoTrack;this.videoTrack=null,e&&(this.videoSender?.replaceTrack(null).catch(()=>{}),e.stop()),this.videoSender=null}closePeer(){this.generation++;let e=this.pc;if(this.pc=null,this.clientDC=null,e)try{e.close()}catch{}}releaseMic(){this.rmsTimer!==null&&(clearInterval(this.rmsTimer),this.rmsTimer=null,this.emitRms(0)),this.audioContext&&=(this.audioContext.close().catch(()=>{}),null),this.micStream&&this.micStream.getTracks().forEach(e=>e.stop()),this.micStream=null,this.micTrack=null}},pl=class extends EventTarget{constructor(e={}){super(),this.micRms=0,this.lastWarning=``,this.attachedVideoEl=null,this.inFlightPageTools=new Map,this.hudChannels=new Set,this.connectGeneration=0,this.ticketAbortController=null,this.initOpts=e,this.mode=e.mode??`audio`,e.transport?(this.activeTransport=e.transport,e.transport instanceof uc?(this.socket=e.transport.client,this.socketTransport=e.transport):(this.socket=new ds,this.socketTransport=new uc(this.socket))):(this.socket=new ds,this.socketTransport=new uc(this.socket),this.activeTransport=this.socketTransport),this.chime=new cc(e.chimePreset??`soft`),this.toolHost=e.toolHost??null,this.mic=new ec({onStateChange:()=>{this.mic.isRecording||(this.micRms=0),this.emitChange()},onRmsLevel:e=>{this.handleRmsLevel(e)},onError:e=>{this.initOpts.onError?.(`mic`,e)},onAudioStreamEnd:()=>{this.activeTransport.isConnected&&!this.activeTransport.isTerminating&&this.activeTransport.sendAudioStreamEnd()}}),this.pcmPlayer=new tc({onStateChange:()=>this.emitChange(),onPlayingChange:()=>this.emitChange()}),this.fmp4Player=new rs({onFirstChunk:()=>{this.onFirstVideoChunkCb?.(),this.emitChange()},onWarning:e=>{this.emitWarning(e)},onError:e=>{this.initOpts.onError?.(`video`,e)}}),this.vision=new nc({intervalMs:e.visionIntervalMs??1e3,onStateChange:()=>this.emitChange(),onError:(e,t)=>this.initOpts.onError?.(e,t)})}get transport(){return this.activeTransport}get capabilities(){return this.activeTransport.capabilities}get status(){return this.activeTransport.status}get isConnected(){return this.activeTransport.isConnected}get isTerminating(){return this.activeTransport.isTerminating}get transcript(){return this.activeTransport.transcript}get rollingCaptions(){return this.activeTransport instanceof D?this.activeTransport.rollingCaptions:null}get usage(){return this.activeTransport instanceof D?this.activeTransport.usage:null}get sessionModel(){return this.activeTransport.sessionModel}get sessionLocation(){return this.activeTransport.sessionLocation}get interactionStatus(){return this.activeTransport.interactionStatus}get resumptionHandle(){return this.activeTransport.resumptionHandle}get resumable(){return this.activeTransport.resumable}get isRecording(){return this.activeTransport instanceof D?this.activeTransport.isConnected&&!this.activeTransport.isMicMuted:this.mic.isRecording}get isMuted(){return this.activeTransport instanceof D?this.activeTransport.isMuted:this.mode===`avatar`?this.attachedVideoEl?.muted??!1:this.pcmPlayer.isMuted}get isCameraActive(){return this.vision.isCameraActive}get isScreenShareActive(){return this.vision.isScreenShareActive}attachVideoElement(e){this.attachedVideoEl=e,e?this.fmp4Player.attach(e):this.fmp4Player.destroy()}createHudChannel(e){if(this.activeTransport instanceof D){let t=this.activeTransport.createHudChannel(e);return this.hudChannels.add(t),t}return null}async setVideoTrack(e){this.activeTransport instanceof D&&(await this.activeTransport.setVideoTrack(e),this.emitChange())}resolveTransportKind(e){return e.transport===`webrtc`||e.transport===`websocket`?e.transport:e.transport===`auto`?e.duplex!==void 0||e.webrtc!==void 0||typeof e.endpoint==`string`&&e.endpoint.startsWith(`/api/`)||e.initialPayload?.liveModel===`gemini-live-duplex-1`?`webrtc`:`websocket`:this.initOpts.transport?.kind===`webrtc`?`webrtc`:`websocket`}handleRmsLevel(e){this.micRms=e,this.initOpts.onRmsLevel?.(e),this.dispatchEvent(new CustomEvent(`rms`,{detail:e}))}async connect(e={}){let t=++this.connectGeneration;this.abortTicketFetch(),this.abortInFlightTools(),e.mode&&(this.mode=e.mode),this.onFirstVideoChunkCb=e.onFirstVideoChunk;let n=t=>{e.webrtc?.onRmsLevel?.(t),this.handleRmsLevel(t)},r=t=>{e.webrtc?.onUsage?.(t),e.onUsage?.(t),this.dispatchEvent(new CustomEvent(`usage`,{detail:t})),this.emitChange()},i=t=>{e.webrtc?.onStep?.(t),e.onStep?.(t),this.dispatchEvent(new CustomEvent(`step`,{detail:t}))};this.resolveTransportKind(e)===`webrtc`?(this.activeTransport.kind!==`webrtc`||e.webrtc!==void 0)&&(this.activeTransport.cleanup(),this.activeTransport=new D({...e.webrtc,onRmsLevel:n,onUsage:r,onStep:i})):this.activeTransport.kind!==`websocket`&&(this.activeTransport.cleanup(),this.activeTransport=this.socketTransport);let a=this.activeTransport instanceof D?this.activeTransport:null;a&&(this.mic.stop({emitAudioStreamEnd:!1}),a.setMicMuted(e.autoStartMic===!1)),e.videoElement===void 0?!a&&this.mode===`avatar`&&this.attachedVideoEl&&this.fmp4Player.attach(this.attachedVideoEl):this.attachVideoElement(e.videoElement),!a&&this.mode===`audio`&&this.pcmPlayer.init(24e3);let o={};e.thinkingBudget!==void 0&&(o.thinkingBudget=e.thinkingBudget),e.thinkingLevel!==void 0&&(o.thinkingLevel=e.thinkingLevel),e.includeThoughts!==void 0&&(o.includeThoughts=e.includeThoughts),e.sessionResumption!==void 0&&(o.sessionResumption=e.sessionResumption),e.resumptionHandle!==void 0&&(o.resumptionHandle=e.resumptionHandle),e.resumptionTransparent!==void 0&&(o.resumptionTransparent=e.resumptionTransparent),e.turnCoverage!==void 0&&(o.turnCoverage=e.turnCoverage),e.mediaResolution!==void 0&&(o.mediaResolution=e.mediaResolution),e.duplex&&(e.duplex.backchannel&&(o.backchannel=e.duplex.backchannel),e.duplex.interruption&&(o.interruption=e.duplex.interruption),e.duplex.silentSeedInput!==void 0&&(o.silentSeedInput=e.duplex.silentSeedInput),e.duplex.enableVisualHud!==void 0&&(o.enableVisualHud=e.duplex.enableVisualHud),e.duplex.greetFirst!==void 0&&(o.greetFirst=e.duplex.greetFirst),e.duplex.standbyIdleTimeoutSeconds!==void 0&&(o.standbyIdleTimeoutSeconds=e.duplex.standbyIdleTimeoutSeconds));let s=e.initialPayload===null?Object.keys(o).length>0?{...o}:void 0:{...e.initialPayload??{},...o};if(e.advertisePageTools&&this.toolHost){let e=await this.toolHost.list();if(t!==this.connectGeneration)return;s={...s??{},tools:e}}let c=this.activeTransport.kind===`webrtc`?`/api/live/duplex`:this.mode===`avatar`?`/ws`:`/ws/live`,l=e.url,u=e.endpoint??c;if(this.activeTransport.kind===`websocket`&&(e.getTicket!==void 0||e.ticketEndpoint!==void 0)){let n=await this.acquireWebSocketTicket(e,t);if(n===null||t!==this.connectGeneration)return;let r=e.ticketQueryParam??`ticket`;l===void 0?u=oc(u,n,r):l=oc(l,n,r)}if(t!==this.connectGeneration)return;let d={url:l,endpoint:u,headers:e.headers,initialPayload:s,terminateTimeoutMs:e.terminateTimeoutMs,onRmsLevel:n,onUsage:r,onStep:i,onMediaConfig:e=>{if(e.mimeType===`video/mp4`)this.mode=`avatar`,this.attachedVideoEl&&!this.fmp4Player.isAttached&&this.fmp4Player.attach(this.attachedVideoEl),typeof e.codecs==`string`&&this.fmp4Player.setCodec(e.codecs);else if(typeof e.mimeType==`string`&&e.mimeType.startsWith(`audio/pcm`)){this.mode=`audio`;let t=typeof e.sampleRate==`number`?e.sampleRate:24e3;this.pcmPlayer.init(t)}this.emitChange()},onBinaryFrame:e=>{this.mode===`avatar`?this.fmp4Player.appendChunk(new Uint8Array(e)):this.pcmPlayer.feed(e)},onToolCall:t=>{e.onToolCall?.(t),this.maybeExecutePageTool(t)},onToolCallCancellation:e=>{for(let t of e)this.inFlightPageTools.get(t)?.abort(),this.inFlightPageTools.delete(t)},onToolsRejected:t=>{e.onToolsRejected?.(t),this.dispatchEvent(new CustomEvent(`toolsrejected`,{detail:t}))},...e.onToolTiming?{onToolTiming:t=>{e.onToolTiming?.(t),this.dispatchEvent(new CustomEvent(`tooltiming`,{detail:t}))}}:{},...e.onSandboxStep?{onSandboxStep:t=>{e.onSandboxStep?.(t),this.dispatchEvent(new CustomEvent(`sandboxstep`,{detail:t}))}}:{},...e.onSandboxArtifact?{onSandboxArtifact:t=>{e.onSandboxArtifact?.(t),this.dispatchEvent(new CustomEvent(`sandboxartifact`,{detail:t}))}}:{},onPong:e.onPong,onInterrupted:()=>{this.mode===`avatar`?this.fmp4Player.flushAndAbort():this.pcmPlayer.flushAndInterrupt()},onTurnComplete:()=>{this.mode===`avatar`&&this.fmp4Player.notifyTurnComplete(),e.onTurnComplete?.()},onThought:t=>{e.onThought?.(t),this.dispatchEvent(new CustomEvent(`thought`,{detail:t}))},onInteractionStatus:t=>{e.onInteractionStatus?.(t),this.dispatchEvent(new CustomEvent(`interactionstatus`,{detail:t}))},onGenerationComplete:()=>{e.onGenerationComplete?.(),this.dispatchEvent(new Event(`generationcomplete`))},onSessionResumptionUpdate:t=>{e.onSessionResumptionUpdate?.(t),this.dispatchEvent(new CustomEvent(`sessionresumptionupdate`,{detail:t}))},onGoAway:t=>{e.onGoAway?.(t),this.dispatchEvent(new CustomEvent(`goaway`,{detail:t}))},onProactiveAlert:t=>{if(this.mode===`audio`&&!(this.activeTransport instanceof D)&&(this.pcmPlayer.init(24e3),this.pcmPlayer.context)){let e=this.chime.playAmbientCue(this.pcmPlayer.context);this.pcmPlayer.deferPlayback(e)}e.onProactiveAlert?.(t),this.dispatchEvent(new CustomEvent(`alert`,{detail:t})),this.emitChange()},onCustomMessage:e.onCustomMessage,onBeforeTerminate:()=>{this.mic.stop({emitAudioStreamEnd:!1}),this.vision.stopAll(),this.stopHudChannels(),this.abortInFlightTools()},onWarning:e=>{this.emitWarning(e)},onStateChange:()=>{(this.activeTransport.sessionMode===`avatar`||this.activeTransport.sessionMode===`audio`)&&(this.mode=this.activeTransport.sessionMode),this.emitChange()},onDisconnected:()=>{this.mic.stop({emitAudioStreamEnd:!1}),this.micRms=0,this.vision.stopAll(),this.stopHudChannels(),this.abortInFlightTools(),this.pcmPlayer.destroy(),this.fmp4Player.destroy(),e.onDisconnected?.(),this.dispatchEvent(new Event(`disconnect`)),this.emitChange()}};await this.activeTransport.connect(d),t===this.connectGeneration&&!a&&e.autoStartMic!==!1&&await this.startMic()}async startMic(){this.activeTransport instanceof D?(this.activeTransport.setMicMuted(!1),this.emitChange()):await this.mic.start(e=>this.activeTransport.sendAudioChunk(e))}stopMic(){this.activeTransport instanceof D?(this.activeTransport.setMicMuted(!0),this.emitChange()):this.mic.stop()}async toggleMic(){this.activeTransport instanceof D?(this.activeTransport.setMicMuted(!this.activeTransport.isMicMuted),this.emitChange()):await this.mic.toggle(e=>this.activeTransport.sendAudioChunk(e))}setMuted(e){this.activeTransport instanceof D&&this.activeTransport.setMuted(e),this.pcmPlayer.setMuted(e),this.attachedVideoEl&&(this.attachedVideoEl.muted=e),this.emitChange()}toggleMute(){this.setMuted(!this.isMuted)}async toggleCamera(e){await this.vision.toggleCamera(e=>this.activeTransport.sendVideoFrame(e),e)}async toggleScreenShare(e){await this.vision.toggleScreenShare(e=>this.activeTransport.sendVideoFrame(e),e)}stopVision(){this.vision.stopAll()}sendText(e){return this.activeTransport.sendText(e)}sendPayload(e){this.activeTransport.sendPayload(e)}updateContext(e){return this.activeTransport.sendContextUpdate(e)}sendAudioStreamEnd(){return this.activeTransport.sendAudioStreamEnd()}terminate(){this.connectGeneration++,this.abortTicketFetch(),this.stopHudChannels(),this.activeTransport.terminate()}disconnect(){this.connectGeneration++,this.abortTicketFetch(),this.stopHudChannels(),this.activeTransport.disconnect()}async acquireWebSocketTicket(e,t){let n=new AbortController;this.ticketAbortController=n;let r=e.ticketFetchInit?.signal,i=()=>{n.abort(r?.reason)};r&&(r.aborted?n.abort(r.reason):r.addEventListener(`abort`,i,{once:!0}));try{let r;if(r=e.getTicket?await e.getTicket():(await ac(e.ticketEndpoint,{...e.ticketFetchInit,signal:n.signal})).ticket,t!==this.connectGeneration||n.signal.aborted)return null;let i=typeof r==`string`?r.trim():``;if(!i)throw Error(`WebSocket ticket provider returned an empty ticket.`);return i}catch(e){if(t!==this.connectGeneration||n.signal.aborted)return null;let r=e instanceof Error&&e.message?e.message:`Failed to acquire WebSocket authentication ticket.`;throw this.emitWarning(r),e}finally{r&&r.removeEventListener(`abort`,i),this.ticketAbortController===n&&(this.ticketAbortController=null)}}abortTicketFetch(){this.ticketAbortController&&=(this.ticketAbortController.abort(),null)}async maybeExecutePageTool(e){if(!this.toolHost||e.result!==void 0)return;let t=typeof e.id==`string`?e.id:``,n=typeof e.name==`string`?e.name:``;if(!n||!this.toolHost.isRegistered(n))return;let r=e.args&&typeof e.args==`object`&&!Array.isArray(e.args)?e.args:{},i=new AbortController;t&&(this.inFlightPageTools.get(t)?.abort(),this.inFlightPageTools.set(t,i));let a=performance.now(),o=await this.toolHost.callWithOutput(n,r,i.signal,`live`);i.signal.aborted||(!t||this.inFlightPageTools.delete(t))&&this.activeTransport.sendToolResult(t,n,o.result,{imageDataUrl:o.imageDataUrl,execMs:Math.round(performance.now()-a),...o.scheduling===void 0?{}:{scheduling:o.scheduling},...o.willContinue===void 0?{}:{willContinue:o.willContinue}})}stopHudChannels(){for(let e of this.hudChannels)e.stop();this.hudChannels.clear()}abortInFlightTools(){for(let e of this.inFlightPageTools.values())e.abort();this.inFlightPageTools.clear()}emitWarning(e){this.lastWarning=e,this.initOpts.onWarning?.(e),this.dispatchEvent(new CustomEvent(`warning`,{detail:e})),this.emitChange()}emitChange(){this.initOpts.onStateChange?.(),this.dispatchEvent(new Event(`change`))}},ml=class{constructor(e,t={}){this.host=e,this.session=new pl({...t,onStateChange:()=>{t.onStateChange?.(),this.host.requestUpdate()},onWarning:e=>{t.onWarning?.(e),this.host.requestUpdate()}}),e.addController(this)}get capabilities(){return this.session.capabilities}get status(){return this.session.status}get isConnected(){return this.session.isConnected}get isTerminating(){return this.session.isTerminating}get transcript(){return this.session.transcript}get rollingCaptions(){return this.session.rollingCaptions}get usage(){return this.session.usage}get sessionModel(){return this.session.sessionModel}get sessionLocation(){return this.session.sessionLocation}get interactionStatus(){return this.session.interactionStatus}get resumptionHandle(){return this.session.resumptionHandle}get resumable(){return this.session.resumable}get isRecording(){return this.session.isRecording}get isMuted(){return this.session.isMuted}get isCameraActive(){return this.session.isCameraActive}get isScreenShareActive(){return this.session.isScreenShareActive}get micRms(){return this.session.micRms}get lastWarning(){return this.session.lastWarning}hostConnected(){}hostDisconnected(){this.session.disconnect()}async connect(e){await this.session.connect(e)}attachVideoElement(e){this.session.attachVideoElement(e)}createHudChannel(e){return this.session.createHudChannel(e)}async setVideoTrack(e){await this.session.setVideoTrack(e)}async toggleMic(){await this.session.toggleMic()}toggleMute(){this.session.toggleMute()}async toggleCamera(e){await this.session.toggleCamera(e)}async toggleScreenShare(e){await this.session.toggleScreenShare(e)}sendText(e){return this.session.sendText(e)}updateContext(e){return this.session.updateContext(e)}sendAudioStreamEnd(){return this.session.sendAudioStreamEnd()}terminate(){this.session.terminate()}disconnect(){this.session.disconnect()}},O=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},hl={attribute:!0,type:String,converter:ie,reflect:!1,hasChanged:ae},gl=(e=hl,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function k(e){return(t,n)=>typeof n==`object`?gl(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function A(e){return k({...e,state:!0,attribute:!1})}var _l=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function eu(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return _l(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return _l(n,r,{get(){return a(this)}})}}var tu,nu=/\bAppleWebKit\//i,ru=/\b(?:Chrome|Chromium|HeadlessChrome|EdgA?|OPR|Android)\b/i,iu=/(?:^|[\s(])(?:(?:min|max)-)?width(?=\s*[:<>=)])/i,au=e=>function(e){let t=e?.userAgent;return typeof t!=`string`||t.length===0?!1:nu.test(t)&&!ru.test(t)}(e.navigator),ou=new WeakMap,su=new WeakMap,cu=new WeakMap,lu=new WeakMap;function uu(e){for(let t=0;t<e.length;t++){let n=e[t];if(typeof CSSMediaRule<`u`&&n instanceof CSSMediaRule){let e=n.conditionText||n.media?.mediaText||``;if(iu.test(e))return!0}let r=n.cssRules;if(r&&r.length>0&&uu(r))return!0}return!1}function du(e){let t=ou.get(e);if(t!==void 0)return t;let n=!1;try{n=uu(e.cssRules)}catch{}return ou.set(e,n),n}function fu(e){let t=su.get(e);if(t!==void 0)return t;if(typeof CSSStyleSheet>`u`)return[];let n=e.elementStyles;if(!n||n.length===0)return su.set(e,[]),[];let r=new Set;for(let e of n){let t=e instanceof CSSStyleSheet?e:e?.styleSheet;t&&!r.has(t)&&du(t)&&r.add(t)}let i=r.size>0?[...r]:[];return su.set(e,i),i}function pu(e){try{let t=e.insertRule(`@media all {}`,e.cssRules.length);e.deleteRule(t)}catch{}}function mu(e){e.flushScheduled=!1,e.mqlMobile&&e.mqlShellMobile&&(e.lastMatches=[e.mqlMobile.matches===!0,e.mqlShellMobile.matches===!0]),e.epoch+=1;let t=e.epoch;for(let n of e.activeSheets.keys())pu(n),e.sheetEpochs.set(n,t)}function hu(e,t){if(t.onChange||typeof e.matchMedia!=`function`)return;let n=e.matchMedia(y.mobile),r=e.matchMedia(y.shellMobile);if(!n||!r)return;let i=[n.matches===!0,r.matches===!0];t.lastMatches&&(t.lastMatches[0]!==i[0]||t.lastMatches[1]!==i[1])&&(t.epoch+=1),t.lastMatches=i;let a=()=>{let e=[n.matches===!0,r.matches===!0];t.lastMatches&&t.lastMatches[0]===e[0]&&t.lastMatches[1]===e[1]||(t.lastMatches=e,t.flushScheduled||(t.flushScheduled=!0,queueMicrotask(()=>mu(t))))};t.mqlMobile=n,t.mqlShellMobile=r,t.onChange=a,n.addEventListener?.(`change`,a),r.addEventListener?.(`change`,a)}function gu(e){if(!e.onChange)return;let{mqlMobile:t,mqlShellMobile:n,onChange:r}=e;t&&n&&(e.lastMatches=[t.matches===!0,n.matches===!0]),t?.removeEventListener?.(`change`,r),n?.removeEventListener?.(`change`,r),e.mqlMobile=void 0,e.mqlShellMobile=void 0,e.onChange=void 0}function _u(e,t){var n;if(lu.has(e)&&ed(e),!au(t)||typeof t.matchMedia!=`function`)return;let r=fu(e.constructor);if(r.length===0)return;let i=((n=cu.get(t))||(n={epoch:0,connectedCount:0,activeSheets:new Map,sheetEpochs:new WeakMap,flushScheduled:!1},cu.set(t,n)),n);i.connectedCount+=1,i.connectedCount===1&&hu(t,i);for(let e of r){let t=i.activeSheets.get(e)??0;i.activeSheets.set(e,t+1);let n=i.sheetEpochs.get(e);n===void 0?(i.epoch>0&&pu(e),i.sheetEpochs.set(e,i.epoch)):n<i.epoch&&(pu(e),i.sheetEpochs.set(e,i.epoch))}lu.set(e,{win:t,sheets:r})}function ed(e){let t=lu.get(e);if(!t)return;lu.delete(e);let n=cu.get(t.win);if(n){for(let e of t.sheets){let t=(n.activeSheets.get(e)??0)-1;t<=0?n.activeSheets.delete(e):n.activeSheets.set(e,t)}n.connectedCount=Math.max(0,n.connectedCount-1),n.connectedCount===0&&gu(n)}}var j=class extends fn{constructor(){super(...arguments),this.lustrousHydrated=!!this.shadowRoot}connectedCallback(){hi(this.ownerDocument);let e=this.ownerDocument.defaultView;e&&_u(this,e),super.connectedCallback()}disconnectedCallback(){ed(this),super.disconnectedCallback()}firstUpdated(e){if(super.firstUpdated(e),this.lustrousHydrated)for(let e of this.renderRoot.querySelectorAll(`slot`))e.dispatchEvent(new Event(`slotchange`,{bubbles:!0}))}},td=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},nd=class extends j{constructor(){super(...arguments),this.tone=`default`,this.variant=`default`,this.size=`default`}static{this.styles=[C,o`
      :host {
        display: inline-flex;
      }
      .pill {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--lustrous-space-xs);
        height: 24px;
        padding: 0 var(--lustrous-space-s);
        border-radius: var(--lustrous-radius-full);
        white-space: nowrap;
        ${S(`body-small-emphasized`)}
      }
      .tone-default {
        background: var(--lustrous-color-surface-container-high);
        color: var(--lustrous-color-on-surface);
      }
      .tone-default.variant-inverse {
        background-color: var(--lustrous-color-on-surface);
        color: var(--lustrous-color-surface);
        --lustrous-text-muted: color-mix(in srgb, var(--lustrous-color-surface) 72%, var(--lustrous-color-on-surface));
      }
      .pill.size-compact {
        height: auto;
        min-height: 12px;
        padding-block: 2px;
        padding-inline: var(--lustrous-space-xs);
        box-sizing: border-box;
        font-family: var(--lustrous-font-body);
        font-size: 8px;
        font-weight: 700;
        font-variation-settings: "wdth" 100, "slnt" 0, "ROND" 0, "wght" 700;
        letter-spacing: 0.03em;
        line-height: 1;
        text-transform: uppercase;
      }
      .compact-label {
        display: block;
        text-box-trim: trim-both;
        text-box-edge: cap alphabetic;
      }
      .tone-accent {
        background: var(--lustrous-color-accent-container);
        color: var(--lustrous-color-on-accent-container);
      }
      .tone-positive {
        background: var(--lustrous-color-positive-container);
        color: var(--lustrous-color-on-positive-container);
      }
      .tone-warning {
        background: var(--lustrous-color-warning-container);
        color: var(--lustrous-color-on-warning-container);
      }
      .tone-error {
        background: var(--lustrous-color-error-container);
        color: var(--lustrous-color-on-error-container);
      }
      .tone-cobalt {
        background: var(--lustrous-color-category-cobalt);
        color: var(--lustrous-color-on-category-cobalt);
      }
      .tone-emerald {
        background: var(--lustrous-color-category-emerald);
        color: var(--lustrous-color-on-category-emerald);
      }
      .tone-amber {
        background: var(--lustrous-color-category-amber);
        color: var(--lustrous-color-on-category-amber);
      }
      .tone-rose {
        background: var(--lustrous-color-category-rose);
        color: var(--lustrous-color-on-category-rose);
      }
      .tone-violet {
        background: var(--lustrous-color-category-violet);
        color: var(--lustrous-color-on-category-violet);
      }
      .tone-teal {
        background: var(--lustrous-color-category-teal);
        color: var(--lustrous-color-on-category-teal);
      }
      @media (forced-colors: active) {
        .pill {
          outline: 1px solid currentColor;
          outline-offset: -1px;
        }
      }
    `]}render(){let e=this.size===`compact`;return g`
      <span part="badge" class="pill tone-${this.tone} variant-${this.variant} size-${this.size}">
        ${this.icon?T(this.icon,e?10:13):v}
        ${e?g`<span class="compact-label"><slot></slot></span>`:g`<slot></slot>`}
      </span>
    `}};td([k({reflect:!0})],nd.prototype,`tone`,void 0),td([k({reflect:!0})],nd.prototype,`variant`,void 0),td([k({reflect:!0})],nd.prototype,`size`,void 0),td([k({reflect:!0})],nd.prototype,`icon`,void 0),nd=td([O(`lustrous-badge`)],nd);function M(e,t,n=``){return Object.entries(t).map(([t,r])=>`:host([${e}="${t}"])${n?` ${n}`:``} { ${r} }`).join(`
`)}function rd(...e){return a(e.join(`
`))}var id=Object.keys(tr);function ad(){let e={none:`0px`,0:`0px`};for(let t of id)e[t]=`var(--lustrous-space-${t})`;return e}function od(){let e={...ad(),auto:`auto`};for(let t of id)e[`-${t}`]=`calc(-1 * var(--lustrous-space-${t}))`;return e}var sd=[[``,e=>[e]],[`-block`,e=>[`${e}-block`]],[`-inline`,e=>[`${e}-inline`]],[`-top`,e=>[`${e}-top`]],[`-bottom`,e=>[`${e}-bottom`]],[`-start`,e=>[`${e}-inline-start`]],[`-end`,e=>[`${e}-inline-end`]]],cd=new Set([``,`-block`,`-inline`]);function ld(e,t=``){let n=e===`padding`?ad():od();return sd.map(([r,i])=>{let a=Object.fromEntries(Object.entries(n).map(([t,n])=>[t,i(e).map(e=>`${e}: ${n};`).join(` `)])),o=M(`${e}${r}`,a,t);return e!==`padding`||!cd.has(r)?o:`${o}
@media ${y.mobile} {
${M(`mobile-${e}${r}`,a,t)}
}`}).join(`
`)}function N(e,t,n){return M(e,Object.fromEntries(n.map(e=>[e,`${t}: ${e};`])))}var ud={mobile:`mobile`,desktop:`desktop`,"shell-mobile":`shellMobile`,"shell-desktop":`shellDesktop`};function dd(e,t){if(e!=null&&e!==``)return typeof e==`number`||/^-?\d+(\.\d+)?$/.test(e)?`${e}px`:e===`full`?`100%`:e===`viewport`?t===`x`?`100vw`:`100vh`:e}function fd(e,t,n){e.style&&(n===void 0?e.style.removeProperty(t):e.style.setProperty(t,n))}var pd={close:`Close`,dismiss:`Dismiss`,notificationBanner:`Notification banner`,notifications:`Notifications`,backToMainMenu:`Back to main menu`,continue:`Continue`,expandSheet:`Expand sheet`,collapseSheet:`Collapse sheet`};function md(){return pd}var hd=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a};oa({chevronDown:eo});var gd=o`
  .lustrous-chevron {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    line-height: 0;
    pointer-events: none;
    transition: transform 200ms cubic-bezier(0.2, 0, 0, 1);
  }
  .lustrous-chevron.down:not(.expanded) {
    transform: scaleY(1);
  }
  .lustrous-chevron.down.expanded {
    transform: scaleY(-1);
  }
  .lustrous-chevron.end:not(.expanded) {
    transform: rotate(-90deg);
  }
  .lustrous-chevron.end:not(.expanded):dir(rtl) {
    transform: rotate(90deg);
  }
  @media (prefers-reduced-motion: reduce) {
    .lustrous-chevron {
      transition: none;
    }
  }
`;function _d(e,t=`s`,n=`down`,r,i=!1){return g`<span class="lustrous-chevron ${n} ${e?`expanded`:``}">${T(`chevronDown`,t,r,i)}</span>`}var ef=class extends j{constructor(){super(...arguments),this.expanded=!1,this.direction=`down`,this.size=`s`,this.filled=!1,this.muted=!1,this.label=``}static{this.styles=[C,gd,ua,o`
      :host {
        display: inline-flex;
        flex-shrink: 0;
        line-height: 0;
        pointer-events: none;
      }
    `]}render(){return _d(this.expanded,this.size,this.direction,this.label||void 0,this.filled)}};hd([k({type:Boolean,reflect:!0})],ef.prototype,`expanded`,void 0),hd([k({reflect:!0})],ef.prototype,`direction`,void 0),hd([k({reflect:!0})],ef.prototype,`size`,void 0),hd([k({type:Boolean,reflect:!0})],ef.prototype,`filled`,void 0),hd([k({reflect:!0})],ef.prototype,`tone`,void 0),hd([k({type:Boolean,reflect:!0})],ef.prototype,`muted`,void 0),hd([k()],ef.prototype,`label`,void 0),ef=hd([O(`lustrous-chevron-icon`)],ef);var P=e=>e??v,tf=`position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; border: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap;`,nf=a(`.sr-only { ${tf} }`),rf=new Set([`http:`,`https:`,`mailto:`,`tel:`,`blob:`]),af=/[\u0000-\u001F\u007F]+/g,of=/^[\\/]{2}/,sf=`https://lustrous.invalid`;function cf(e){if(typeof e!=`string`)return;let t=e.replace(af,``).trim();if(t.length!==0&&!of.test(t))try{let e=new URL(t,sf);return rf.has(e.protocol)?t:void 0}catch{}}function lf(e,t){return t??(typeof e==`string`&&e.toLowerCase()===`_blank`?`noopener noreferrer`:void 0)}var uf=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},df=[C,na,ta,nf,o`
    :host {
      display: inline-flex;
      vertical-align: middle;
    }
    .btn {
      all: unset;
      box-sizing: border-box;
      position: relative;
      isolation: isolate;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--lustrous-space-s);
      width: 100%;
      min-width: 0;
      border-radius: var(--lustrous-radius-m);
      cursor: pointer;
      user-select: none;
      white-space: nowrap;
      text-decoration: none;
      transition:
        border-radius 180ms ease,
        box-shadow 180ms ease,
        background-color 180ms ease,
        border-color 180ms ease,
        color 180ms ease;
      ${S(`body-medium-emphasized`)}
    }
    .btn ::slotted(*) {
      min-width: 0;
    }
    .shape-pill {
      border-radius: var(--lustrous-radius-full);
    }

    .variant-primary {
      --lustrous-text-muted: color-mix(in srgb, var(--lustrous-color-on-primary) 80%, transparent);
      background-color: var(--lustrous-color-primary);
      color: var(--lustrous-color-on-primary);
    }
    .variant-accent {
      --lustrous-text-muted: var(--lustrous-button-accent-muted-foreground);
      background-color: var(--lustrous-button-accent-background);
      color: var(--lustrous-button-accent-foreground);
    }
    .variant-tonal {
      --lustrous-text-muted: var(--lustrous-color-on-surface-variant);
      background-color: var(--lustrous-surface-control);
      color: var(--lustrous-color-on-surface);
    }
    .variant-outline {
      --lustrous-text-muted: var(--lustrous-color-on-surface-variant);
      background-color: transparent;
      border: 1px solid var(--lustrous-color-outline);
      color: var(--lustrous-color-on-surface);
    }
    .variant-bright {
      --lustrous-text-muted: var(--lustrous-color-on-surface-variant);
      background-color: var(--lustrous-color-surface-bright);
      color: var(--lustrous-color-on-surface);
      box-shadow: var(--lustrous-elevation-level1);
    }
    .variant-on-surface {
      background-color: transparent;
      color: inherit;
    }
    .variant-on-surface-variant {
      background-color: transparent;
      color: var(--lustrous-color-on-surface-variant);
    }
    .variant-translucent {
      --lustrous-text-muted: var(--lustrous-color-on-surface-variant);
      background-color: color-mix(in srgb, var(--lustrous-color-surface) 65%, transparent);
      color: var(--lustrous-color-on-surface);
      backdrop-filter: blur(32px);
    }

    .btn.selected {
      background-color: var(--lustrous-color-accent-container);
      color: var(--lustrous-color-on-accent-container);
    }

    .btn.muted:not(.disabled):not(.aria-disabled) {
      color: var(--lustrous-text-muted);
    }

    .btn:is(.disabled, .aria-disabled) {
      --lustrous-text-muted: var(--lustrous-color-state-disabled-label);
      cursor: default;
      color: var(--lustrous-color-state-disabled-label);
      box-shadow: none;
    }
    .btn.disabled {
      pointer-events: none;
    }
    .btn.aria-disabled:not(:disabled):focus-visible::after {
      background-color: var(--lustrous-color-state-focus);
      opacity: 1;
    }
    .btn:is(.disabled, .aria-disabled):is(.variant-primary, .variant-accent, .variant-tonal, .variant-bright, .selected) {
      background-color: var(--lustrous-color-state-disabled);
    }
    .btn:is(.disabled, .aria-disabled).variant-outline {
      border-color: var(--lustrous-color-state-disabled);
    }

    @media (forced-colors: active) {
      .btn::before {
        content: "";
        position: absolute;
        inset: 0;
        border: 1px solid currentColor;
        border-radius: inherit;
        pointer-events: none;
      }
      .btn.selected {
        background-color: Highlight;
        color: HighlightText;
        forced-color-adjust: none;
      }
      .btn.selected::before {
        border-color: Highlight;
      }
      .btn:is(.disabled, .aria-disabled),
      .btn:is(.disabled, .aria-disabled).selected {
        background-color: Canvas;
        color: GrayText;
      }
      .btn:is(.disabled, .aria-disabled)::before {
        border-color: GrayText;
      }
    }
  `,gd],ff=[`aria-label`,`aria-expanded`,`aria-haspopup`,`aria-disabled`],F=class extends j{constructor(){super(...arguments),this.disabled=!1,this.type=`button`,this.ariaDescription=null,this.internals=typeof this.attachInternals==`function`?this.attachInternals():void 0}static{this.formAssociated=!0}static{this.shadowRootOptions={...j.shadowRootOptions,delegatesFocus:!0}}static get observedAttributes(){return[...super.observedAttributes,...ff]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),ff.includes(e)&&this.requestUpdate()}get label(){return this.getAttribute(`aria-label`)}get isAriaDisabled(){return this.getAttribute(`aria-disabled`)===`true`}get isVisuallyDisabled(){return this.disabled||this.isAriaDisabled}get form(){return this.internals?.form??null}activate(e){let t=this.form;t&&!this.href&&(this.type===`submit`?(this.name&&this.internals?.setFormValue(this.value??``),t.requestSubmit()):this.type===`reset`&&t.reset())}handleClick(e){this.disabled?(e.preventDefault(),e.stopImmediatePropagation()):this.isAriaDisabled?e.preventDefault():this.activate(e)}buttonAriaPressed(){}buttonAriaDescribedBy(){}renderControl(e,t){let n=`btn focus-ring state-layer ${e} ${this.disabled?`disabled`:this.isAriaDisabled?`aria-disabled`:``}`,r=(this.ariaDescription??this.getAttribute(`aria-description`))?.trim()||``,i=r?g`<span id="btn-desc" class="sr-only">${r}</span>`:v,a=[this.buttonAriaDescribedBy()?.trim(),r?`btn-desc`:void 0].filter(Boolean),o=a.length?a.join(` `):v;return this.href?g`<a
          part="button"
          class=${n}
          href=${P(this.disabled?void 0:cf(this.href))}
          target=${P(this.target)}
          rel=${P(lf(this.target,this.rel))}
          download=${P(this.download)}
          role=${this.disabled?`link`:v}
          aria-disabled=${this.disabled||this.isAriaDisabled?`true`:this.getAttribute(`aria-disabled`)??v}
          aria-label=${this.label||v}
          aria-describedby=${o}
          tabindex=${this.disabled?`-1`:v}
          @click=${this.handleClick}
          >${t}</a
        >${i}`:g`<button
        part="button"
        class=${n}
        type="button"
        ?disabled=${this.disabled}
        aria-disabled=${this.disabled?this.isAriaDisabled?`true`:v:this.getAttribute(`aria-disabled`)??v}
        aria-label=${this.label||v}
        aria-describedby=${o}
        aria-pressed=${P(this.buttonAriaPressed())}
        aria-expanded=${P(this.expanded===void 0?this.getAttribute(`aria-expanded`)??void 0:String(this.expanded))}
        aria-haspopup=${P(this.getAttribute(`aria-haspopup`)??void 0)}
        @click=${this.handleClick}
      >
        ${t}</button
      >${i}`}};uf([k({type:Boolean,reflect:!0})],F.prototype,`disabled`,void 0),uf([k({reflect:!0})],F.prototype,`type`,void 0),uf([k({reflect:!0})],F.prototype,`name`,void 0),uf([k({reflect:!0})],F.prototype,`value`,void 0),uf([k({reflect:!0})],F.prototype,`href`,void 0),uf([k({reflect:!0})],F.prototype,`target`,void 0),uf([k({reflect:!0})],F.prototype,`rel`,void 0),uf([k({reflect:!0})],F.prototype,`download`,void 0),uf([k({reflect:!0,converter:{fromAttribute:e=>e===null?void 0:e!==`false`,toAttribute:e=>e===void 0?null:e?``:`false`}})],F.prototype,`expanded`,void 0),uf([k({attribute:`aria-description`,reflect:!0})],F.prototype,`ariaDescription`,void 0);var pf=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},mf=class extends F{constructor(){super(...arguments),this.variant=`accent`,this.size=`m`,this.shape=`rounded`,this.collapsedDirection=`down`,this.muted=!1}static{this.styles=[...df,o`
      .size-m {
        height: var(--lustrous-button-size-m);
        padding-inline: var(--lustrous-space-l);
      }
      .size-s {
        height: var(--lustrous-button-size-s);
        padding-inline: var(--lustrous-space-m);
      }
      .size-xs {
        height: var(--lustrous-button-size-xs);
        padding-inline: var(--lustrous-space-s);
        gap: var(--lustrous-space-xs);
        ${S(`body-small-emphasized`)}
      }
      .size-m.has-icon {
        padding-inline: var(--lustrous-space-m) var(--lustrous-space-l);
      }
      .size-s.has-icon {
        padding-inline: var(--lustrous-space-s) var(--lustrous-space-m);
      }
      .size-xs.has-icon {
        padding-inline: var(--lustrous-space-xs) var(--lustrous-space-s);
      }
      .size-m.has-trailing {
        padding-inline: var(--lustrous-space-l) var(--lustrous-space-m);
      }
      .size-s.has-trailing {
        padding-inline: var(--lustrous-space-m) var(--lustrous-space-s);
      }
      .size-xs.has-trailing {
        padding-inline: var(--lustrous-space-s) var(--lustrous-space-xs);
      }
      .size-m.has-icon.has-trailing {
        padding-inline: var(--lustrous-space-m);
      }
      .size-s.has-icon.has-trailing {
        padding-inline: var(--lustrous-space-s);
      }
      .size-xs.has-icon.has-trailing {
        padding-inline: var(--lustrous-space-xs);
      }
      @media (max-width: 768px) {
        .size-s {
          min-width: var(--_lustrous-compact-s-min-target, 44px);
          min-height: var(--_lustrous-compact-s-min-target, 44px);
        }
      }
    `]}stateClasses(){return``}render(){let e=this.size===`xs`?`xs`:`s`,t=[`variant-${this.variant}`,`size-${this.size}`,`shape-${this.shape}`,this.icon?`has-icon`:``,this.trailingIcon||this.expanded!==void 0?`has-trailing`:``,this.muted?`muted`:``,this.stateClasses()].join(` `);return this.renderControl(t,g`
        ${this.icon?T(this.icon,e):v}
        <slot></slot>
        ${this.expanded===void 0?this.trailingIcon?T(this.trailingIcon,e):v:_d(this.expanded,e,this.collapsedDirection)}
      `)}};pf([k({reflect:!0})],mf.prototype,`variant`,void 0),pf([k({reflect:!0})],mf.prototype,`size`,void 0),pf([k({reflect:!0})],mf.prototype,`shape`,void 0),pf([k({reflect:!0})],mf.prototype,`icon`,void 0),pf([k({reflect:!0,attribute:`trailing-icon`})],mf.prototype,`trailingIcon`,void 0),pf([k({reflect:!0,attribute:`collapsed-direction`})],mf.prototype,`collapsedDirection`,void 0),pf([k({type:Boolean,reflect:!0})],mf.prototype,`muted`,void 0),mf=pf([O(`lustrous-button`)],mf);var hf=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},gf=class extends j{constructor(){super(...arguments),this.label=null}static{this.styles=[C,o`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        pointer-events: none;
      }
      .dot {
        width: 8px;
        height: 8px;
        border-radius: var(--lustrous-radius-full);
        background-color: var(--lustrous-color-accent-fixed);
      }
      @media (forced-colors: active) {
        .dot {
          background-color: Highlight;
          forced-color-adjust: none;
        }
      }
    `]}connectedCallback(){super.connectedCallback(),this.syncA11y()}updated(){this.syncA11y()}syncA11y(){this.label||this.hasAttribute(`aria-labelledby`)?(this.removeAttribute(`aria-hidden`),this.hasAttribute(`role`)||this.setAttribute(`role`,`img`)):(this.getAttribute(`role`)===`img`&&this.removeAttribute(`role`),this.setAttribute(`aria-hidden`,`true`))}render(){return g`<span part="dot" class="dot"></span>`}};hf([k({attribute:`aria-label`})],gf.prototype,`label`,void 0),gf=hf([O(`lustrous-badge-indicator`)],gf);var _f=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a};oa({bolt:ha});var ep={m:`m`,s:`s`,xs:`xs`},tp=class extends F{constructor(){super(...arguments),this.icon=`bolt`,this.collapsedDirection=`down`,this.variant=`on-surface`,this.size=`m`,this.iconFilled=!1,this.muted=!1,this.badge=!1}static{this.styles=[...df,o`
      :host {
        flex-shrink: 0;
      }
      .btn {
        padding: 0;
        gap: 0;
        border-radius: var(--lustrous-radius-full);
      }
      .size-m {
        width: var(--lustrous-icon-button-size-m);
        height: var(--lustrous-icon-button-size-m);
      }
      .size-s {
        width: var(--lustrous-icon-button-size-s);
        height: var(--lustrous-icon-button-size-s);
      }
      .size-xs {
        width: var(--lustrous-icon-button-size-xs);
        height: var(--lustrous-icon-button-size-xs);
      }
      .badge {
        position: absolute;
        z-index: 1;
        top: var(--_badge-offset);
        inset-inline-end: var(--_badge-offset);
      }
      .size-m .badge {
        --_badge-offset: 0px;
      }
      .size-s .badge {
        --_badge-offset: -4px;
      }
      .size-xs .badge {
        --_badge-offset: -6px;
      }
      @media (max-width: 768px) {
        .size-s {
          min-width: var(--_lustrous-compact-s-min-target, 44px);
          min-height: var(--_lustrous-compact-s-min-target, 44px);
        }
      }
    `]}stateClasses(){return``}firstUpdated(e){super.firstUpdated(e),this.label||console.warn(`<lustrous-icon-button> requires an aria-label attribute.`,this)}render(){return this.renderControl(`variant-${this.variant} size-${this.size} ${this.muted?`muted`:``} ${this.stateClasses()}`,g`${this.expanded===void 0?T(this.icon,ep[this.size],void 0,this.iconFilled):_d(this.expanded,ep[this.size],this.collapsedDirection)}${this.badge?g`<lustrous-badge-indicator class="badge" part="badge"></lustrous-badge-indicator>`:v}`)}};_f([k({reflect:!0})],tp.prototype,`icon`,void 0),_f([k({reflect:!0,attribute:`collapsed-direction`})],tp.prototype,`collapsedDirection`,void 0),_f([k({reflect:!0})],tp.prototype,`variant`,void 0),_f([k({reflect:!0})],tp.prototype,`size`,void 0),_f([k({type:Boolean,reflect:!0,attribute:`icon-filled`})],tp.prototype,`iconFilled`,void 0),_f([k({type:Boolean,reflect:!0})],tp.prototype,`muted`,void 0),_f([k({type:Boolean,reflect:!0})],tp.prototype,`badge`,void 0),tp=_f([O(`lustrous-icon-button`)],tp);var I=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},np;oa({close:to});var L=class extends j{constructor(){super(...arguments),this.heading=``,this.headingLevel=3,this.description=``,this.imageUrl=``,this.imageAlt=``,this.badge=``,this.mediaPlacement=`separate`,this.variant=`overlay`,this.layout=`auto`,this.rowAlignment=`center`,this.primaryAction=``,this.secondaryAction=``,this.secondaryActionVariant=`on-surface`,this.primaryActionDescription=``,this.secondaryActionDescription=``,this.clickable=!1,this.dismissible=!1,this.closeLabel=``,this.hasSlotted=!1,this.hasLeadingMediaSlot=!1,this.arrivedWithShadowRoot=!!this.shadowRoot}static{np=this}static{this.styles=[C,na,ta,o`
      :host {
        display: block;
      }
      [hidden] {
        display: none !important;
      }
      .banner {
        box-sizing: border-box;
        position: relative;
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-l);
        width: 100%;
        padding: var(--lustrous-space-xl);
        border-radius: var(--lustrous-radius-xl);
        background-color: var(--lustrous-color-surface-bright);
        color: var(--lustrous-color-on-surface);
        box-shadow: var(--lustrous-elevation-level1);
        --lustrous-text-muted: var(--lustrous-color-on-surface-variant);
        --lustrous-surface-control: var(--lustrous-color-surface-container-high);
      }
      :host([variant="inline"]) .banner {
        background-color: var(--lustrous-color-surface-dim);
        --lustrous-surface-control: var(--lustrous-color-surface-bright);
        box-shadow: none;
      }
      :host([variant="info"]) .banner {
        background-color: var(--lustrous-color-primary-container);
        color: var(--lustrous-color-on-primary-container);
        --lustrous-text-muted: var(--lustrous-color-on-primary-container);
        --lustrous-surface-control: var(--lustrous-color-surface-bright);
        box-shadow: none;
      }
      :host([variant="positive"]) .banner {
        background-color: var(--lustrous-color-positive-container);
        color: var(--lustrous-color-on-positive-container);
        --lustrous-text-muted: var(--lustrous-color-on-positive-container);
        --lustrous-surface-control: var(--lustrous-color-surface-bright);
        box-shadow: none;
      }
      :host([variant="warning"]) .banner {
        background-color: var(--lustrous-color-warning-container);
        color: var(--lustrous-color-on-warning-container);
        --lustrous-text-muted: var(--lustrous-color-on-warning-container);
        --lustrous-surface-control: var(--lustrous-color-surface-bright);
        box-shadow: none;
      }
      :host([variant="error"]) .banner {
        background-color: var(--lustrous-color-error-container);
        color: var(--lustrous-color-on-error-container);
        --lustrous-text-muted: var(--lustrous-color-on-error-container);
        --lustrous-surface-control: var(--lustrous-color-surface-bright);
        box-shadow: none;
      }
      .banner.row {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }
      .banner.row.edges {
        align-items: stretch;
        gap: var(--lustrous-space-s);
      }
      .top {
        display: flex;
        align-items: flex-start;
        gap: var(--lustrous-space-l);
        min-width: 0;
      }
      .banner.row .top {
        align-items: center;
        flex: 1 1 auto;
        min-width: 0;
      }
      .banner.row.edges .top {
        align-items: flex-start;
      }
      .media {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .media img {
        display: block;
        border-radius: var(--lustrous-radius-m);
        object-fit: cover;
      }
      :host([image-border-radius="none"]) .media img {
        object-fit: contain;
      }
      .text {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-xs);
        flex: 1 1 auto;
        min-width: 0;
      }
      .column.dismissible .text {
        padding-inline-end: 40px;
      }
      .title-row {
        display: flex;
        align-items: center;
        gap: var(--lustrous-space-s);
      }
      .title-badge {
        margin-inline-start: auto;
        flex-shrink: 0;
      }
      .heading {
        margin: 0;
        ${S(`body-medium-emphasized`)}
      }
      .description {
        margin: 0;
        ${S(`body-medium`)}
      }
      .has-heading .description {
        color: var(--lustrous-text-muted);
      }
      .actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: var(--lustrous-space-s);
        flex-shrink: 0;
        flex-wrap: wrap;
        max-width: 100%;
        align-self: flex-end;
      }
      .banner.single-row .actions {
        align-self: center;
        justify-content: flex-start;
        max-width: none;
        flex-wrap: nowrap;
      }
      .banner.responsive-row .actions {
        align-self: center;
        justify-content: flex-end;
        max-width: none;
        flex-wrap: nowrap;
      }
      .banner.single-row.edges .actions,
      .banner.responsive-row.edges .actions {
        align-self: flex-end;
      }
      .close {
        flex-shrink: 0;
      }
      .column > .close {
        position: absolute;
        top: var(--lustrous-space-m);
        inset-inline-end: var(--lustrous-space-m);
        z-index: 1;
      }
      .row > .close {
        position: static;
        align-self: center;
      }
      .row.edges > .close {
        align-self: flex-start;
      }
      .banner.clickable {
        padding: 0;
        gap: 0;
      }
      .surface-btn {
        all: unset;
        box-sizing: border-box;
        position: relative;
        isolation: isolate;
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-l);
        width: 100%;
        padding: var(--lustrous-space-xl);
        border-radius: inherit;
        color: inherit;
        text-align: start;
        cursor: pointer;
      }
      .banner.clickable.row .surface-btn {
        flex-direction: row;
        align-items: center;
      }
      .banner.clickable.row.edges .surface-btn {
        align-items: stretch;
        gap: var(--lustrous-space-s);
      }
      .banner.clickable.row.dismissible .surface-btn {
        padding-inline-end: 52px;
      }
      .banner.clickable.row > .close {
        position: absolute;
        top: 50%;
        inset-inline-end: var(--lustrous-space-m);
        transform: translateY(-50%);
        z-index: 1;
      }
      .banner.clickable.row.edges > .close {
        top: var(--lustrous-space-m);
        transform: none;
      }
      @media ${a(y.mobile)} {
        .banner.responsive-row,
        .banner.responsive-row.edges {
          flex-direction: column;
          justify-content: flex-start;
          align-items: stretch;
          gap: var(--lustrous-space-l);
        }
        .banner.clickable.responsive-row,
        .banner.clickable.responsive-row.edges {
          gap: 0;
        }
        .banner.clickable.responsive-row .surface-btn,
        .banner.clickable.responsive-row.edges .surface-btn {
          flex-direction: column;
          align-items: stretch;
          gap: var(--lustrous-space-l);
        }
        .banner.clickable.responsive-row.dismissible .surface-btn {
          padding-inline-end: var(--lustrous-space-xl);
        }
        .banner.responsive-row .top {
          align-items: flex-start;
          flex-grow: 0;
        }
        .banner.responsive-row.dismissible .text {
          padding-inline-end: 40px;
        }
        .banner.responsive-row .actions,
        .banner.responsive-row.edges .actions {
          flex-wrap: wrap;
          max-width: 100%;
          align-self: flex-end;
        }
        .banner.responsive-row > .close,
        .banner.responsive-row.edges > .close,
        .banner.clickable.responsive-row > .close,
        .banner.clickable.responsive-row.edges > .close {
          position: absolute;
          top: var(--lustrous-space-m);
          inset-inline-end: var(--lustrous-space-m);
          transform: none;
          z-index: 1;
        }
      }
      @media (forced-colors: active) {
        .banner {
          border: 1px solid CanvasText;
        }
        .surface-btn:focus-visible {
          outline-color: Highlight;
        }
      }
    `,rd(M(`image-border-radius`,Object.fromEntries(Object.keys(nr).map(e=>[e,`border-radius: var(--lustrous-radius-${e});`])),`.media img`))]}static hasMeaningfulNodes(e,t){for(let n of e)if(n.nodeType===1){let e=n.getAttribute?.(`slot`)??``;if(t===`default-raw`){if(!e)return!0}else if(t===`leading-raw`){if(e===`leading-media`)return!0}else return!0}else if(n.nodeType===3&&(n.textContent?.trim()??``)!==``&&t!==`leading-raw`)return!0;return!1}syncDefaultSlot(e){let t=e??(this.shadowRoot?this.renderRoot.querySelector(`slot:not([name])`):null);t&&typeof t.assignedNodes==`function`?this.hasSlotted=np.hasMeaningfulNodes(t.assignedNodes({flatten:!0}),`assigned`):this.childNodes&&typeof this.childNodes[Symbol.iterator]==`function`&&(this.hasSlotted=np.hasMeaningfulNodes(this.childNodes,`default-raw`))}syncLeadingMediaSlot(e){let t=e??(this.shadowRoot?this.renderRoot.querySelector(`slot[name="leading-media"]`):null);t&&typeof t.assignedNodes==`function`?this.hasLeadingMediaSlot=np.hasMeaningfulNodes(t.assignedNodes({flatten:!0}),`assigned`):this.childNodes&&typeof this.childNodes[Symbol.iterator]==`function`&&(this.hasLeadingMediaSlot=np.hasMeaningfulNodes(this.childNodes,`leading-raw`))}syncSlots(){this.syncDefaultSlot(),this.syncLeadingMediaSlot()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.syncSlots()}willUpdate(e){super.willUpdate(e),!this.hasUpdated&&!this.arrivedWithShadowRoot&&this.isConnected&&this.syncSlots()}firstUpdated(e){super.firstUpdated(e),this.isConnected&&!this.arrivedWithShadowRoot&&this.syncSlots()}resolveLiveSlot(e,t){let n=e.currentTarget,r=n?.isConnected&&n.getRootNode()===this.renderRoot?n:this.renderRoot.querySelector(t);return r?.isConnected&&r.getRootNode()===this.renderRoot?r:null}onDefaultSlotChange(e){if(!this.isConnected)return;let t=this.resolveLiveSlot(e,`slot:not([name])`);t&&this.syncDefaultSlot(t)}onLeadingMediaSlotChange(e){if(!this.isConnected)return;let t=this.resolveLiveSlot(e,`slot[name="leading-media"]`);t&&this.syncLeadingMediaSlot(t)}onAction(e){this.dispatchEvent(new CustomEvent(`lustrous-action`,{detail:{action:e},bubbles:!0,composed:!0,cancelable:!0}))}onSurfaceClick(){this.dispatchEvent(new CustomEvent(`lustrous-click`,{bubbles:!0,composed:!0}))}onClose(e){e.stopPropagation();let t=new CustomEvent(`lustrous-close-request`,{detail:{reason:`dismiss`},bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(t)&&(this.hidden=!0)}renderMedia(e){if(this.imageUrl){let t=this.imageSize??(e?24:72);return g`<img src=${this.imageUrl} alt=${this.imageAlt} width=${t} height=${t} />`}return this.icon?T(this.icon,e?`m`:`l`):v}renderHeading(){switch(this.titleAs){case`h2`:return g`<h2 id="heading" class="heading">${this.heading}</h2>`;case`h3`:return g`<h3 id="heading" class="heading">${this.heading}</h3>`;case`h4`:return g`<h4 id="heading" class="heading">${this.heading}</h4>`;case`p`:return g`<p id="heading" class="heading">${this.heading}</p>`;case`div`:return g`<div id="heading" class="heading">${this.heading}</div>`;default:return g`<div id="heading" class="heading" role="heading" aria-level=${this.headingLevel}>
          ${this.heading}
        </div>`}}render(){let e=md(),t=!this.clickable&&!!(this.primaryAction||this.secondaryAction),n=this.layout===`auto`&&!this.description&&!t&&!this.hasSlotted,r=this.layout===`row`||n,i=r&&this.mobileLayout===`column`,a=r&&!i,o=r&&this.rowAlignment===`edges`,s=this.hasLeadingMediaSlot||!!(this.icon||this.imageUrl),c=this.mediaPlacement===`separate`||r,l=this.hasLeadingMediaSlot&&c,u=this.hasLeadingMediaSlot&&!c&&!!(this.heading||this.badge),d=g`<slot name="leading-media" @slotchange=${this.onLeadingMediaSlotChange}></slot>`,f=this.variant!==`overlay`,p=!!this.heading.trim(),ee=!!this.description.trim(),te=!this.hasLeadingMediaSlot&&!!this.imageUrl&&this.imageAlt.trim().length>0&&(r||c||p||!!this.badge),ne=this.hasLeadingMediaSlot&&(r||c||p||!!this.badge),re=p||!!this.badge.trim()||ee||this.hasSlotted||te||ne,m=[`banner`,r?`row`:`column`,a?`single-row`:``,i?`responsive-row`:``,o?`edges`:``,this.dismissible?`dismissible`:``,this.heading?`has-heading`:``,this.clickable?`clickable`:``].filter(Boolean).join(` `),h=g`<div class="top">
      ${s&&c?g`<span class="media">${l?d:this.renderMedia(!1)}</span>`:v}
      ${!l&&!u?g`<slot name="leading-media" hidden @slotchange=${this.onLeadingMediaSlotChange}></slot>`:v}
      <div class="text">
        ${this.heading||this.badge?g`<div class="title-row">
              ${s&&!c?g`<span class="media">${u?d:this.renderMedia(!0)}</span>`:v}
              ${this.heading?this.renderHeading():v}
              ${this.badge?g`<lustrous-badge class="title-badge">${this.badge}</lustrous-badge>`:v}
            </div>`:v}
        ${this.description?g`<p id="description" class="description">${this.description}</p>`:v}
        <slot @slotchange=${this.onDefaultSlotChange}></slot>
      </div>
    </div>`,ie=this.dismissible?g`<lustrous-icon-button
          class="close"
          size="s"
          icon="close"
          variant=${f?`bright`:`tonal`}
          aria-label=${this.closeLabel||e.dismiss}
          @click=${this.onClose}
        ></lustrous-icon-button>`:v;if(this.clickable)return g`<section part="banner" class=${m} aria-label=${this.heading||e.notificationBanner}>
        <button
          type="button"
          part="surface"
          class="surface-btn state-layer focus-ring"
          aria-label=${re?v:e.notificationBanner}
          @click=${this.onSurfaceClick}
        >
          ${h}
        </button>
        ${ie}
      </section>`;let ae=this.primaryActionDescription.trim(),oe=this.secondaryActionDescription.trim(),se=this.primaryActionVariant??(f?`bright`:`tonal`);return g`<section part="banner" class=${m} aria-label=${this.heading||e.notificationBanner}>
      ${h}
      ${t?g`<div class="actions">
            ${this.secondaryAction?g`<lustrous-button
                  size="m"
                  variant=${this.secondaryActionVariant}
                  aria-description=${oe||v}
                  @click=${()=>this.onAction(`secondary`)}
                  >${this.secondaryAction}</lustrous-button
                >`:v}
            ${this.primaryAction?g`<lustrous-button
                  size="m"
                  variant=${se}
                  aria-description=${ae||v}
                  @click=${()=>this.onAction(`primary`)}
                  >${this.primaryAction}</lustrous-button
                >`:v}
          </div>`:v}
      ${ie}
    </section>`}};I([k()],L.prototype,`heading`,void 0),I([k({type:Number,attribute:`heading-level`})],L.prototype,`headingLevel`,void 0),I([k({attribute:`title-as`})],L.prototype,`titleAs`,void 0),I([k()],L.prototype,`description`,void 0),I([k({reflect:!0})],L.prototype,`icon`,void 0),I([k({attribute:`image-url`})],L.prototype,`imageUrl`,void 0),I([k({type:Number,attribute:`image-size`})],L.prototype,`imageSize`,void 0),I([k({attribute:`image-alt`})],L.prototype,`imageAlt`,void 0),I([k({reflect:!0,attribute:`image-border-radius`})],L.prototype,`imageBorderRadius`,void 0),I([k()],L.prototype,`badge`,void 0),I([k({reflect:!0,attribute:`media-placement`})],L.prototype,`mediaPlacement`,void 0),I([k({reflect:!0})],L.prototype,`variant`,void 0),I([k({reflect:!0})],L.prototype,`layout`,void 0),I([k({reflect:!0,attribute:`mobile-layout`})],L.prototype,`mobileLayout`,void 0),I([k({reflect:!0,attribute:`row-alignment`})],L.prototype,`rowAlignment`,void 0),I([k({attribute:`primary-action`})],L.prototype,`primaryAction`,void 0),I([k({attribute:`secondary-action`})],L.prototype,`secondaryAction`,void 0),I([k({attribute:`primary-action-variant`})],L.prototype,`primaryActionVariant`,void 0),I([k({attribute:`secondary-action-variant`})],L.prototype,`secondaryActionVariant`,void 0),I([k({attribute:`primary-action-description`})],L.prototype,`primaryActionDescription`,void 0),I([k({attribute:`secondary-action-description`})],L.prototype,`secondaryActionDescription`,void 0),I([k({type:Boolean,reflect:!0})],L.prototype,`clickable`,void 0),I([k({type:Boolean,reflect:!0})],L.prototype,`dismissible`,void 0),I([k({attribute:`close-label`})],L.prototype,`closeLabel`,void 0),I([A()],L.prototype,`hasSlotted`,void 0),I([A()],L.prototype,`hasLeadingMediaSlot`,void 0),L=np=I([O(`lustrous-banner`)],L);var rp=`cubic-bezier(0, 0, 0.2, 1)`,R=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},z=(e,t=`var(--lustrous-color-on-surface)`,n=`var(--lustrous-color-on-surface-variant)`,r)=>`background-color: ${e}; color: ${t}; --lustrous-text-muted: ${n};${r?` --lustrous-surface-control: ${r};`:``}`,ip=e=>z(`var(--lustrous-color-${e}-container)`,`var(--lustrous-color-on-${e}-container)`,`var(--lustrous-color-on-${e}-container)`),ap=M(`background`,{none:`background-color: transparent;`,code:`${z(`var(--lustrous-color-code-background)`,`var(--lustrous-color-code-primary-text)`,`var(--lustrous-color-code-grey-text)`)} --lustrous-focus-ring-color: var(--lustrous-color-code-primary-text);`,surface:z(`var(--lustrous-color-surface)`,void 0,void 0,`var(--lustrous-color-surface-container-high)`),"surface-accent":z(`var(--lustrous-color-surface-accent)`,void 0,void 0,`var(--lustrous-color-surface-bright)`),"surface-bright":z(`var(--lustrous-color-surface-bright)`,void 0,void 0,`var(--lustrous-color-surface-container-high)`),"surface-dim":z(`var(--lustrous-color-surface-dim)`,void 0,void 0,`var(--lustrous-color-surface-bright)`),"surface-inverted":`${z(`var(--lustrous-color-on-surface)`,`var(--lustrous-color-surface)`,`color-mix(in srgb, var(--lustrous-color-surface) 74%, var(--lustrous-color-on-surface))`)} --lustrous-focus-ring-color: var(--lustrous-color-surface);`,"surface-container":z(`var(--lustrous-color-surface-container)`,void 0,void 0,`var(--lustrous-color-surface-bright)`),"surface-container-low":z(`var(--lustrous-color-surface-container-low)`,void 0,void 0,`var(--lustrous-color-surface-container-high)`),"surface-container-high":z(`var(--lustrous-color-surface-container-high)`,void 0,void 0,`var(--lustrous-color-surface-bright)`),"surface-container-highest":z(`var(--lustrous-color-surface-container-highest)`,void 0,void 0,`var(--lustrous-color-surface-bright)`),"user-bubble":z(`var(--lustrous-color-user-bubble)`,`var(--lustrous-color-on-surface)`,`color-mix(in srgb, var(--lustrous-color-on-surface) 72%, transparent)`,`var(--lustrous-color-surface-bright)`),"primary-container":ip(`primary`),"tertiary-container":ip(`tertiary`),"error-container":ip(`error`),"positive-container":ip(`positive`),"warning-container":ip(`warning`),"accent-container":z(`var(--lustrous-color-accent-container)`,`var(--lustrous-color-on-accent-container)`),"on-surface-low":z(`var(--lustrous-color-on-surface-low)`)}),op=`1px solid var(--lustrous-color-outline-variant)`,sp=`
:host([border]:not([border="false"])) { border: ${op}; }
:host([border-block]) { border-block: ${op}; }
:host([border-inline]) { border-inline: ${op}; }
:host([border-top]) { border-top: ${op}; }
:host([border-bottom]) { border-bottom: ${op}; }
:host([border-start]) { border-inline-start: ${op}; }
:host([border-end]) { border-inline-end: ${op}; }
`,cp=`
:host([focus-ring]) {
  outline: none;
}
:host([focus-ring]:not([focus-ring="false"]):focus-visible) {
  outline: var(--lustrous-focus-ring-width) solid var(--lustrous-focus-ring-color);
}
:host([focus-ring]:not([focus-ring="false"]):not([focus-ring="inset"]):focus-visible) {
  outline-offset: var(--lustrous-focus-ring-offset);
}
:host(:is([background="code"], [background="surface-inverted"])[focus-ring]:not([focus-ring="false"]):not([focus-ring="inset"]):focus-visible) {
  outline-color: var(--lustrous-color-on-surface);
}
:host([focus-ring="inset"]:focus-visible) {
  outline-offset: var(--lustrous-focus-ring-inset-offset);
}
:host([focus-ring="false"]:focus-visible) {
  outline: none;
}
@media ${y.forcedColors} {
  :host([focus-ring]:not([focus-ring="false"]):focus-visible),
  :host(:is([background="code"], [background="surface-inverted"])[focus-ring]:not([focus-ring="false"]):not([focus-ring="inset"]):focus-visible) {
    outline-color: Highlight;
  }
}
`,lp=[`auto`,`clip`,`hidden`,`scroll`,`visible`],up=new Set([`top`,`bottom`,`left`,`right`,`start`,`end`,`inset`]),dp=new Set(Object.keys(tr));function fp(e,t){if(typeof e==`string`){if(e===`none`)return`0`;if(dp.has(e))return`var(--lustrous-space-${e})`;if(e.startsWith(`-`)&&dp.has(e.slice(1)))return`calc(-1 * var(--lustrous-space-${e.slice(1)}))`}return dd(e,t)}var pp=[[`width`,`width`,`x`],[`height`,`height`,`y`],[`min-width`,`min-width`,`x`],[`min-height`,`min-height`,`y`],[`max-width`,`max-width`,`x`],[`max-height`,`max-height`,`y`],[`top`,`top`,`y`],[`bottom`,`bottom`,`y`],[`left`,`left`,`x`],[`right`,`right`,`x`],[`start`,`inset-inline-start`,`x`],[`end`,`inset-inline-end`,`x`],[`inset`,`inset`,`x`]],mp=[`block`,`flex`,`inline-block`,`inline-flex`,`none`,`grid`,`inline-grid`,`inline`],hp=`@media ${y.mobile} {
${N(`mobile-display`,`display`,mp)}
${M(`mobile-width`,Object.fromEntries(Object.entries({full:`100%`,auto:`auto`,"fit-content":`fit-content`,"min-content":`min-content`,"max-content":`max-content`}).map(([e,t])=>[e,`width: ${t};`])))}
}`,gp=[function(e,t=`var(--_lustrous-transform-origin, center)`){return`
@keyframes lustrous-expand-in {
  from { opacity: 0; transform: scale(0.85); }
  to { opacity: 1; transform: scale(1); }
}
${e} {${t?`
  transform-origin: ${t};`:``}
  animation: lustrous-expand-in 150ms ${rp};
}
@media (prefers-reduced-motion: reduce) {
  ${e} { animation: none; }
}`}(`:host([animate]:not([animate="false"])${[`fade-through`,`fast-fade`,`fade`,`scale`,`shared-axis-x`,`shared-axis-y`,`fast-shared-axis-y`,`bottom-sheet`,`container-transform`].map(e=>`:not([animate="${e}"])`).join(``)})`,null),`:host([animate]) { transform-origin: var(--_lustrous-transform-origin, center); }`,...Object.entries({center:[`center`],top:[`top center`],bottom:[`bottom center`],start:[`center left`,`center right`],end:[`center right`,`center left`],"top-start":[`top left`,`top right`],"top-end":[`top right`,`top left`],"bottom-start":[`bottom left`,`bottom right`],"bottom-end":[`bottom right`,`bottom left`]}).map(([e,[t,n]])=>`:host([animate="${e}"]) { transform-origin: ${t}; }${n?`
:host([animate="${e}"]:dir(rtl)) { transform-origin: ${n}; }`:``}`),`
@keyframes lustrous-anim-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes lustrous-anim-fade-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes lustrous-anim-scale-in { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
@keyframes lustrous-anim-shared-axis-x-start { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: translateX(0); } }
@keyframes lustrous-anim-shared-axis-x-end { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
@keyframes lustrous-anim-shared-axis-y { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes lustrous-anim-bottom-enter { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
@keyframes lustrous-anim-container-transform { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }

:host([animate="fade-through"]) { animation: lustrous-anim-fade-in var(--lustrous-duration-short50) var(--lustrous-easing-linear) both; }
:host([animate="fast-fade"]) { animation: lustrous-anim-fade-in var(--lustrous-duration-short100) var(--lustrous-easing-linear) both; }
:host([animate="fade"]) { animation: lustrous-anim-fade-in var(--lustrous-duration-short150) var(--lustrous-easing-linear) both; }
:host([animate="fade"][data-ending-style]) {
  animation-name: lustrous-anim-fade-out;
  animation-duration: var(--lustrous-duration-short100);
}
@media (prefers-reduced-motion: reduce) {
  :host([animate="fade"]),
  :host([animate="fade"][data-ending-style]) {
    animation-name: none;
  }
}
:host([animate="scale"]) { animation: lustrous-anim-scale-in var(--lustrous-duration-short150) var(--lustrous-easing-standard) both; }
:host([animate="shared-axis-x"]) { animation: lustrous-anim-shared-axis-x-start var(--lustrous-duration-medium350) var(--lustrous-easing-standard) both; }
:host([animate="shared-axis-x"]:dir(rtl)) { animation-name: lustrous-anim-shared-axis-x-end; }
:host([animate="shared-axis-y"]) { animation: lustrous-anim-shared-axis-y var(--lustrous-duration-medium350) var(--lustrous-easing-standard) both; }
:host([animate="fast-shared-axis-y"]) { animation: lustrous-anim-shared-axis-y var(--lustrous-duration-short200) var(--lustrous-easing-standard) both; }
:host([animate="bottom-sheet"]) { animation: lustrous-anim-bottom-enter var(--lustrous-duration-long450) var(--lustrous-easing-emphasized) both; }
:host([animate="container-transform"]) { animation: lustrous-anim-container-transform var(--lustrous-duration-long450) var(--lustrous-easing-emphasized) both; }
  `].join(`
`),_p=`
:host([transition]:not([transition="false"])${[`fade-through`,`fast-fade`,`fade`,`scale`,`lateral`,`shared-axis-x`,`shared-axis-y`,`fast-shared-axis-y`,`bottom`,`container-transform`,`fast-spatial`,`default-spatial`,`slow-spatial`].map(e=>`:not([transition="${e}"])`).join(``)}) {
  transition-duration: var(--lustrous-duration-short150);
  transition-property: opacity, background-color, border-color, color, fill, stroke, box-shadow;
  transition-timing-function: var(--lustrous-easing-linear);
}
:host([transition="fade-through"]) { transition-duration: var(--lustrous-duration-short50); transition-property: opacity, background-color, border-color, color, box-shadow; transition-timing-function: var(--lustrous-easing-linear); }
:host([transition="fast-fade"]) { transition-duration: var(--lustrous-duration-short100); transition-property: opacity, background-color, border-color, color, box-shadow; transition-timing-function: var(--lustrous-easing-linear); }
:host([transition="fade"]) { transition-duration: var(--lustrous-duration-short150); transition-property: opacity, background-color, border-color, color, box-shadow; transition-timing-function: var(--lustrous-easing-linear); }
:host([transition="scale"]) { transition-duration: var(--lustrous-duration-short150); transition-property: transform, opacity, background-color, box-shadow; transition-timing-function: var(--lustrous-easing-standard); }
:host([transition="lateral"]) { transition-duration: var(--lustrous-duration-medium350); transition-property: transform, width, height, max-width, max-height, flex-grow, inset-inline-start, inset-inline-end, opacity, background-color; transition-timing-function: var(--lustrous-easing-standard); }
:host([transition="shared-axis-x"]), :host([transition="shared-axis-y"]) { transition-duration: var(--lustrous-duration-medium350); transition-property: transform, opacity; transition-timing-function: var(--lustrous-easing-standard); }
:host([transition="fast-shared-axis-y"]) { transition-duration: var(--lustrous-duration-short200); transition-property: transform, opacity; transition-timing-function: var(--lustrous-easing-standard); }
:host([transition="bottom"]) { transition-duration: var(--lustrous-duration-long450); transition-property: transform, opacity; transition-timing-function: var(--lustrous-easing-emphasized); }
:host([transition="container-transform"]) { transition-duration: var(--lustrous-duration-long450); transition-property: transform, width, height, border-radius, opacity, background-color, box-shadow; transition-timing-function: var(--lustrous-easing-emphasized); }
:host([transition="fast-spatial"]) { transition-duration: var(--lustrous-duration-medium350); transition-property: transform, width, height, opacity, background-color, border-color, box-shadow; transition-timing-function: var(--lustrous-easing-spring-standard); }
:host([transition="default-spatial"]) { transition-duration: var(--lustrous-duration-long500); transition-property: transform, width, height, opacity, background-color, border-color, box-shadow; transition-timing-function: var(--lustrous-easing-spring-standard); }
:host([transition="slow-spatial"]) { transition-duration: var(--lustrous-duration-extralong750); transition-property: transform, width, height, opacity, background-color, border-color, box-shadow; transition-timing-function: var(--lustrous-easing-spring-standard); }
@media (prefers-reduced-motion: reduce) {
  :host([transition]) {
    transition-duration: var(--lustrous-duration-instant);
    transition-property: none;
  }
}
`,em=pp.map(([e,t])=>`:host([${e}]) { ${t}: var(--_lustrous-${e}); }`).join(`
`),tm=[C,o`
    :host {
      display: block;
      min-width: 0;
    }
    :host([align]:not([text-align])) {
      text-align: inherit;
    }
  `,rd(N(`display`,`display`,mp),N(`position`,`position`,[`relative`,`absolute`,`fixed`,`sticky`,`static`]),ld(`padding`),ld(`margin`),ap,sp,M(`border-radius`,Object.fromEntries(Object.keys(nr).map(e=>[e,`border-radius: var(--lustrous-radius-${e});`]))),`
:host([shadow]:not([shadow="false"]):not([shadow="2"])) { box-shadow: var(--lustrous-elevation-level1); }
:host([shadow="2"]) { box-shadow: var(--lustrous-elevation-level2); }
`,cp,N(`cursor`,`cursor`,[`default`,`pointer`,`not-allowed`,`text`,`move`]),N(`overflow`,`overflow`,lp),N(`overflow-x`,`overflow-x`,lp),N(`overflow-y`,`overflow-y`,lp),M(`z-index`,{...Object.fromEntries(Object.keys(rr).map(e=>[e,`z-index: var(--lustrous-z-${e});`])),1:`z-index: 1;`}),N(`text-align`,`text-align`,[`start`,`end`,`center`,`justify`,`inherit`]),N(`white-space`,`white-space`,[`normal`,`nowrap`,`pre`,`pre-wrap`,`pre-line`]),N(`overflow-wrap`,`overflow-wrap`,[`normal`,`break-word`,`anywhere`]),em,hp,Object.entries(ud).map(([e,t])=>{let n=y[t];return`@media ${n} { :host([hidden-on="${e}"]) { display: none !important; } }
@media not all and ${n} { :host([shown-on="${e}"]) { display: none !important; } }`}).join(`
`),gp,_p)],B=class extends j{constructor(){super(...arguments),this.border=!1,this.borderBlock=!1,this.borderInline=!1,this.borderTop=!1,this.borderBottom=!1,this.borderStart=!1,this.borderEnd=!1}static{this.styles=tm}willUpdate(e){super.willUpdate(e);for(let[t,,n]of pp){let r=t.replace(/-([a-z])/g,(e,t)=>t.toUpperCase());if(e.has(r)){let e=this[r];fd(this,`--_lustrous-${t}`,up.has(t)?fp(e,n):dd(e,n))}}}render(){return g`<slot></slot>`}};R([k({reflect:!0})],B.prototype,`padding`,void 0),R([k({reflect:!0,attribute:`padding-block`})],B.prototype,`paddingBlock`,void 0),R([k({reflect:!0,attribute:`padding-inline`})],B.prototype,`paddingInline`,void 0),R([k({reflect:!0,attribute:`padding-top`})],B.prototype,`paddingTop`,void 0),R([k({reflect:!0,attribute:`padding-bottom`})],B.prototype,`paddingBottom`,void 0),R([k({reflect:!0,attribute:`padding-start`})],B.prototype,`paddingStart`,void 0),R([k({reflect:!0,attribute:`padding-end`})],B.prototype,`paddingEnd`,void 0),R([k({reflect:!0,attribute:`mobile-padding`})],B.prototype,`mobilePadding`,void 0),R([k({reflect:!0,attribute:`mobile-padding-block`})],B.prototype,`mobilePaddingBlock`,void 0),R([k({reflect:!0,attribute:`mobile-padding-inline`})],B.prototype,`mobilePaddingInline`,void 0),R([k({reflect:!0})],B.prototype,`margin`,void 0),R([k({reflect:!0,attribute:`margin-block`})],B.prototype,`marginBlock`,void 0),R([k({reflect:!0,attribute:`margin-inline`})],B.prototype,`marginInline`,void 0),R([k({reflect:!0,attribute:`margin-top`})],B.prototype,`marginTop`,void 0),R([k({reflect:!0,attribute:`margin-bottom`})],B.prototype,`marginBottom`,void 0),R([k({reflect:!0,attribute:`margin-start`})],B.prototype,`marginStart`,void 0),R([k({reflect:!0,attribute:`margin-end`})],B.prototype,`marginEnd`,void 0),R([k({reflect:!0})],B.prototype,`display`,void 0),R([k({reflect:!0,attribute:`mobile-display`})],B.prototype,`mobileDisplay`,void 0),R([k({reflect:!0})],B.prototype,`position`,void 0),R([k({reflect:!0})],B.prototype,`background`,void 0),R([k({type:Boolean,reflect:!0})],B.prototype,`border`,void 0),R([k({type:Boolean,reflect:!0,attribute:`border-block`})],B.prototype,`borderBlock`,void 0),R([k({type:Boolean,reflect:!0,attribute:`border-inline`})],B.prototype,`borderInline`,void 0),R([k({type:Boolean,reflect:!0,attribute:`border-top`})],B.prototype,`borderTop`,void 0),R([k({type:Boolean,reflect:!0,attribute:`border-bottom`})],B.prototype,`borderBottom`,void 0),R([k({type:Boolean,reflect:!0,attribute:`border-start`})],B.prototype,`borderStart`,void 0),R([k({type:Boolean,reflect:!0,attribute:`border-end`})],B.prototype,`borderEnd`,void 0),R([k({reflect:!0,attribute:`border-radius`})],B.prototype,`borderRadius`,void 0),R([k({reflect:!0})],B.prototype,`shadow`,void 0),R([k({reflect:!0,attribute:`focus-ring`,converter:{fromAttribute:e=>e===null?void 0:e===`false`?!1:e===``||e===`true`||e,toAttribute:e=>e==null?null:e===!1?`false`:e===!0?``:String(e)}})],B.prototype,`focusRing`,void 0),R([k({reflect:!0})],B.prototype,`cursor`,void 0),R([k({reflect:!0})],B.prototype,`overflow`,void 0),R([k({reflect:!0,attribute:`overflow-x`})],B.prototype,`overflowX`,void 0),R([k({reflect:!0,attribute:`overflow-y`})],B.prototype,`overflowY`,void 0),R([k({reflect:!0,attribute:`z-index`})],B.prototype,`zIndex`,void 0),R([k({reflect:!0,attribute:`text-align`})],B.prototype,`textAlign`,void 0),R([k({reflect:!0,attribute:`white-space`})],B.prototype,`whiteSpace`,void 0),R([k({reflect:!0,attribute:`overflow-wrap`})],B.prototype,`overflowWrap`,void 0),R([k({reflect:!0})],B.prototype,`width`,void 0),R([k({reflect:!0,attribute:`mobile-width`})],B.prototype,`mobileWidth`,void 0),R([k({reflect:!0})],B.prototype,`height`,void 0),R([k({reflect:!0,attribute:`min-width`})],B.prototype,`minWidth`,void 0),R([k({reflect:!0,attribute:`min-height`})],B.prototype,`minHeight`,void 0),R([k({reflect:!0,attribute:`max-width`})],B.prototype,`maxWidth`,void 0),R([k({reflect:!0,attribute:`max-height`})],B.prototype,`maxHeight`,void 0),R([k({reflect:!0})],B.prototype,`top`,void 0),R([k({reflect:!0})],B.prototype,`bottom`,void 0),R([k({reflect:!0})],B.prototype,`left`,void 0),R([k({reflect:!0})],B.prototype,`right`,void 0),R([k({reflect:!0})],B.prototype,`start`,void 0),R([k({reflect:!0})],B.prototype,`end`,void 0),R([k({reflect:!0})],B.prototype,`inset`,void 0),R([k({reflect:!0,attribute:`animate`,converter:{fromAttribute:e=>e===null||e===`false`?void 0:e===``||e===`true`?`auto`:e,toAttribute:e=>e==null||e===!1?null:e===!0||e===`auto`?``:String(e)}})],B.prototype,`animateFrom`,void 0),R([k({reflect:!0,attribute:`transition`,converter:{fromAttribute:e=>e===null||e===`false`?void 0:e===``||e===`true`||e,toAttribute:e=>e==null||e===!1?null:e===!0?``:String(e)}})],B.prototype,`transition`,void 0),R([k({reflect:!0,attribute:`hidden-on`})],B.prototype,`hiddenOn`,void 0),R([k({reflect:!0,attribute:`shown-on`})],B.prototype,`shownOn`,void 0),B=R([O(`lustrous-box`)],B);var nm=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},rm=`lustrous.card.open.`,V=class extends j{constructor(){super(...arguments),this.heading=``,this.headingLevel=3,this.subtitle=``,this.badge=``,this.badgeTone=`accent`,this.storageKey=``,this.open=!0,this.hasActions=!1}static{this.styles=[gd,C,na,ta,o`
      :host {
        display: block;
      }
      .card {
        background-color: var(--lustrous-color-surface-bright);
        color: var(--lustrous-color-on-surface);
        border: 1px solid var(--lustrous-color-on-surface-low);
        border-radius: var(--lustrous-radius-m);
        box-shadow: var(--lustrous-elevation-level1);
        --lustrous-text-muted: var(--lustrous-color-on-surface-variant);
      }
      .header {
        display: flex;
        align-items: center;
      }
      .header.has-actions {
        gap: var(--lustrous-space-s);
        padding-inline-end: var(--lustrous-space-m);
      }
      .heading {
        flex: 1 1 auto;
        min-width: 0;
        margin: 0;
      }
      .toggle {
        all: unset;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: var(--lustrous-space-s);
        width: 100%;
        min-height: 48px;
        padding: var(--lustrous-space-m) var(--lustrous-space-l);
        border-radius: var(--lustrous-radius-m);
        cursor: pointer;
        user-select: none;
      }
      .title {
        display: inline-flex;
        align-items: center;
        gap: var(--lustrous-space-s);
        min-width: 0;
        ${S(`body-medium-emphasized`)}
      }
      .title-icon,
      .chevron {
        display: inline-flex;
        flex-shrink: 0;
        color: var(--lustrous-color-on-surface-variant);
      }
      .chevron {
        margin-inline-start: auto;
      }
      .badge {
        flex-shrink: 0;
      }
      .subtitle {
        color: var(--lustrous-color-on-surface-variant);
        ${S(`body-small`)}
      }
      .actions {
        display: flex;
        align-items: center;
        gap: var(--lustrous-space-s);
        flex-shrink: 0;
      }
      .body {
        padding: var(--lustrous-space-m) var(--lustrous-space-l) var(--lustrous-space-l);
        border-top: 1px solid var(--lustrous-color-on-surface-low);
      }
      .body[hidden] {
        display: none;
      }
      @media (forced-colors: active) {
        .card {
          border-color: CanvasText;
        }
      }
    `]}connectedCallback(){super.connectedCallback(),this.children&&(this.hasActions=[...this.children].some(e=>e.getAttribute(`slot`)===`actions`))}willUpdate(e){if(super.willUpdate(e),e.has(`storageKey`)&&this.storageKey)try{let e=globalThis.localStorage?.getItem(rm+this.storageKey);(e===`true`||e===`false`)&&(this.open=e===`true`)}catch{}}toggle(e){if(this.open=e??!this.open,this.storageKey)try{globalThis.localStorage?.setItem(rm+this.storageKey,String(this.open))}catch{}this.dispatchEvent(new CustomEvent(`lustrous-toggle`,{detail:{open:this.open},bubbles:!0,composed:!0}))}onActionsSlotChange(e){this.hasActions=e.target.assignedElements({flatten:!0}).length>0}render(){let e=Math.min(6,Math.max(2,Math.trunc(Number(this.headingLevel)||3)));return g`
      <div part="card" class="card">
        <div part="header" class=${this.hasActions?`header has-actions`:`header`}>
          <div class="heading" role="heading" aria-level=${e}>
            <button
              part="toggle"
              class="toggle focus-ring state-layer"
              type="button"
              aria-expanded=${this.open?`true`:`false`}
              aria-controls="body"
              @click=${()=>this.toggle()}
            >
              <span class="title">
                ${this.icon?g`<span class="title-icon">${T(this.icon,`s`)}</span>`:v}
                <slot name="heading">${this.heading}</slot>
              </span>
              ${this.badge?g`<lustrous-badge part="badge" class="badge" tone=${this.badgeTone}>${this.badge}</lustrous-badge>`:v}
              ${this.subtitle?g`<span class="subtitle">${this.subtitle}</span>`:v}
              <span class="chevron">${_d(this.open,`s`)}</span>
            </button>
          </div>
          <div class="actions"><slot name="actions" @slotchange=${this.onActionsSlotChange}></slot></div>
        </div>
        <div part="body" class="body" id="body" ?hidden=${!this.open}><slot></slot></div>
      </div>
    `}};nm([k()],V.prototype,`heading`,void 0),nm([k({type:Number,attribute:`heading-level`})],V.prototype,`headingLevel`,void 0),nm([k()],V.prototype,`subtitle`,void 0),nm([k({reflect:!0})],V.prototype,`icon`,void 0),nm([k()],V.prototype,`badge`,void 0),nm([k({reflect:!0,attribute:`badge-tone`})],V.prototype,`badgeTone`,void 0),nm([k({attribute:`storage-key`})],V.prototype,`storageKey`,void 0),nm([k({type:Boolean,reflect:!0})],V.prototype,`open`,void 0),nm([A()],V.prototype,`hasActions`,void 0),V=nm([O(`lustrous-collapsible-card`)],V);var im=.4,am=`\\p{Script=Hebrew}\\p{Script=Arabic}\\p{Script=Syriac}\\p{Script=Thaana}\\p{Script=Nko}\\p{Script=Adlam}\\p{Script=Mandaic}\\p{Script=Samaritan}\\uFB1D-\\uFDFF\\uFE70-\\uFEFC`,om=RegExp(`(?!\\p{Nd})[${am}]`,`u`),H=RegExp(`(?![${am}])\\p{L}`,`u`),sm=/^\p{M}$/u,cm=/[\u200B-\u200F\u202A-\u202E\u2060\u2066-\u2069\uFEFF]/gu,lm=/\b(?:https?:\/\/|mailto:|www\.)\S+/giu,um=/(?<![A-Za-z0-9_.+-])[A-Za-z0-9_.+-]+@(?:[A-Za-z0-9_-]+\.)+[A-Za-z]{2,}(?![A-Za-z0-9_-])/gu,dm=/(?:^|(?<=[\s([{"'\u2010-\u2015\u05BE-]))(?:~|\.\.?)?\/[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)+/gu,fm=/(?<![A-Za-z0-9_.-])[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+){2,}(?![A-Za-z0-9_.-])/gu,pm=/\b[A-Za-z]:\\[A-Za-z0-9_.\\-]+/gu,mm=/[-\u05BE\u2010-\u2015/]+/u,hm=/\/+/u;function gm(e){if(!e)return{rtlWords:0,ltrWords:0};let t=e.replace(cm,``).replace(lm,` `).replace(um,` `).replace(pm,` `).replace(dm,` `).replace(fm,` `).trim();if(!t)return{rtlWords:0,ltrWords:0};let n=0,r=0;for(let e of t.split(/\s+/u)){if(!e)continue;let t=e.includes(`/`)?e.split(hm):[e];for(let e of t){if(!e)continue;let t=om.test(e),i=H.test(e);if(t&&i)for(let t of e.split(mm))t&&(om.test(t)&&(n+=1),H.test(t)&&(r+=1));else t?n+=1:i&&(r+=1)}}return{rtlWords:n,ltrWords:r}}function _m(e){let{rtlWords:t,ltrWords:n}=gm(e);return function(e,t){let n=e+t;return n<=0?`neutral`:e/n>=im?`rtl`:`ltr`}(t,n)}function eh(e,t){return e===`ltr`||e===`rtl`?e:t??(globalThis.document!==void 0&&(globalThis.document.documentElement?.getAttribute(`dir`))?.toLowerCase()===`rtl`?`rtl`:`ltr`)}function U(e,t){let n=e.codePointAt(t);return n===void 0?``:String.fromCodePoint(n)}function th(e){return e===` `||e===`	`}function nh(e){return e>=`0`&&e<=`9`}function rh(e,t){if(t===0)return!0;let n=e[t-1]??``,r=e[t]??``;return n===` `||n===`	`||n===`
`||n===`\r`||n===`(`||n===`[`||n===`{`||n===`"`||n===`'`||r!==`-`&&(n===`-`||n===`־`||n>=`‐`&&n<=`―`)}function ih(e){return e===`@`||e===`#`||e===`$`||e===`/`||e===`~`||e===`.`||e===`-`||e===`_`||e===`*`||e===`&`}function ah(e){return e===`+`||e===`#`||e===`$`||e===`*`||e===`&`||e===`=`||e===`~`||e===`^`||e===`\\`}function oh(e){return e===`.`||e===`-`||e===`:`||e===`@`||e===`?`||e===`'`||e===`’`}function sh(e){return!!e&&(H.test(e)||nh(e)||e===`/`||e===`:`||e===`_`||e===`-`)}function ch(e,t){if(e[t]!==`<`)return t;let n=(e[t+1]??``)===`/`?t+2:t+1,r=U(e,n);if(!r||!H.test(r))return t;let i=n+r.length;for(;i<e.length;){let n=U(e,i);if(!n||n===`
`||n===`\r`||n===`<`||om.test(n))return t;if(n===`>`)return i+1;i+=n.length}return t}function lh(e,t){if(!ih(U(e,t))||!rh(e,t))return!1;let n=t;for(;n<e.length;){let r=U(e,n);if(!ih(r)){if(r===`{`&&e[t]===`$`){let t=U(e,n+1);return!!t&&H.test(t)}return!!r&&H.test(r)}n+=r.length}return!1}function uh(e,t){if(!nh(e[t]??``)||!rh(e,t))return!1;let n=t;for(;n<e.length&&nh(e[n]??``);)n+=1;let r=e[n]??``;if(r!==`-`&&r!==`_`)return!1;let i=U(e,n+1);return!!i&&H.test(i)}function dh(e,t){let n=U(e,t);return n?H.test(n)||n===`<`&&ch(e,t)>t||lh(e,t)?!0:uh(e,t):!1}function fh(e){let t=e.length,n=new Int32Array(t).fill(-1),r=new Int32Array(t).fill(t),i=new Uint8Array(t),a=[],o=[],s=[],c=[],l=[],u=!1,d=()=>{for(let e of a)l.push(e);for(let e of o)l.push(e);for(let e of s)l.push(e);for(let e of c)l.push(e);a.length=0,o.length=0,s.length=0,c.length=0,u=!1},f=0;for(;f<t;){let t=U(e,f);if(!t)break;if(t===`
`||t===`\r`||om.test(t)){d(),f+=t.length;continue}if(H.test(t)){u=!0,f+=t.length;continue}let r=a.length+o.length+s.length+c.length;if(t===`(`)a.push(f);else if(t===`[`)o.push(f);else if(t===`{`)s.push(f);else if(t===`<`)u||r>0?c.push(f):l.push(f);else if(t===`)`){let e=a.pop();e===void 0?l.push(f):n[e]=f}else if(t===`]`){let e=o.pop();e===void 0?l.push(f):n[e]=f}else if(t===`}`){let e=s.pop();e===void 0?l.push(f):n[e]=f}else if(t===`>`){let e=c.pop();e===void 0?l.push(f):n[e]=f}f+=t.length}if(d(),l.length>0){for(let e of l)r[e]=e;let e=t;for(let n=t-1;n>=0;--n){let t=r[n];t<e?e=t:r[n]=e}}return{matchingClose:n,nextUnmatched:r,invalidTokenOpen:i}}function ph(e,t,n){if(e.invalidTokenOpen[t])return!1;let r=e.matchingClose[t]??-1;return r>=0&&r<n&&r<=(e.nextUnmatched[t]??n)}function mh(e,t,n,r=e.length){let i=ch(e,t);if(i>t&&i<=r)return{end:i,isTechnical:!0};let a=t,o=!1,s=!1,c=!1,l=!1;if(lh(e,t))for(o=!0;a<r;){let t=U(e,a);if(!ih(t))break;a+=t.length}else uh(e,t)&&(s=!0);let u=0,d=0,f=0,p=0,ee=[],te=[],ne=[],re=[],m=-1,h=-1;for(;a<r;){let t=U(e,a);if(!t||t===`
`||t===`\r`||om.test(t))break;let i=u+d+f+p;if(H.test(t))l=!0,a+=t.length;else if(sm.test(t)||nh(t)||t===`_`)a+=t.length;else if(ah(t))c=!0,a+=t.length;else if(t===`(`){if(!ph(n,a,r))break;i===0&&(m=a),ee.push(a),u+=1,a+=1}else if(t===`[`){if(!ph(n,a,r))break;i===0&&(m=a),te.push(a),d+=1,a+=1}else if(t===`{`){if(!ph(n,a,r))break;i===0&&(m=a),ne.push(a),f+=1,a+=1}else if(t===`<`&&(l||i>0)){if(!ph(n,a,r))break;i===0&&(m=a),re.push(a),p+=1,a+=1}else if(t===`)`){if(u===0)break;ee.pop(),--u,a+=1,u+d+f+p===0&&(m=-1,h=a)}else if(t===`]`){if(d===0)break;te.pop(),--d,a+=1,u+d+f+p===0&&(m=-1,h=a)}else if(t===`}`){if(f===0)break;ne.pop(),--f,a+=1,u+d+f+p===0&&(m=-1,h=a)}else if(t===`>`){if(p===0)break;re.pop(),--p,a+=1,u+d+f+p===0&&(m=-1,h=a)}else if(i>0)a+=t.length;else if(t===`-`&&a+1<r&&e[a+1]===`-`)for(c=!0;a<r&&e[a]===`-`;)a+=1;else{if(t===`/`){let t=a+1<r?U(e,a+1):``;if(sh(t)){a+=1;continue}(!t||!om.test(t)&&t!==`
`&&t!==`\r`)&&(a+=1);break}if(oh(t)&&sh(a+t.length<r?U(e,a+t.length):``))a+=t.length;else break}}if(u+d+f+p>0&&m>=t){for(let e of ee)n.invalidTokenOpen[e]=1;for(let e of te)n.invalidTokenOpen[e]=1;for(let e of ne)n.invalidTokenOpen[e]=1;for(let e of re)n.invalidTokenOpen[e]=1;a=m}if(!l||a<=t)return{end:t,isTechnical:!1};let ie=e.slice(t,a),ae=o||s||h>t&&h<=a||c||ie.endsWith(`/`)||ie.endsWith(`_`);return{end:a,isTechnical:ae}}var hh=8;function gh(e,t,n,r){let i=e[t];if(i!==`(`&&i!==`[`)return{end:t,isTechnical:!1};let a=n.matchingClose[t]??-1;if(a<0)return{end:t,isTechnical:!1};let o=e.slice(t+1,a),s=H.test(o),c=s&&r<hh&&tg(o,r+1).length>0;return s||o.length>0&&/^[0-9.\-_ ]+$/u.test(o)?{end:a+1,isTechnical:s?c:!1}:{end:t,isTechnical:!1}}function _h(e,t){if(!nh(e[t]??``))return t;let n=t;for(;n<e.length;){let t=e[n]??``;if(nh(t))n+=1;else if((t===`.`||t===`-`)&&nh(e[n+1]??``))n+=1;else break}let r=U(e,n);return r&&(om.test(r)||H.test(r))?t:n}function eg(e,t,n,r){let i=mh(e,t,n);if(i.end<=t)return{end:t,isTechnical:!1};let a=i.end,o=i.isTechnical;for(;a<e.length;){let t=a;for(;t<e.length&&th(e[t]??``);)t+=1;if(t===a||t>=e.length)break;if(dh(e,t)){let r=mh(e,t,n);if(r.end>t){a=r.end,o||=r.isTechnical;continue}}let i=e[t];if(i===`(`||i===`[`){let i=gh(e,t,n,r);if(i.end>t){a=i.end,o||=i.isTechnical;continue}}let s=_h(e,t);if(s>t)a=s;else break}return{end:a,isTechnical:o}}function tg(e,t){if(!e||!H.test(e))return[];let n=fh(e),r=[],i=0;for(;i<e.length;){if(dh(e,i)){let a=eg(e,i,n,t);if(a.end>i){a.isTechnical&&r.push({start:i,end:a.end}),i=a.end;continue}}let a=U(e,i);i+=a.length||1}return r}function ng(e,t){if(!e)return v;if(t!==`rtl`)return e;let n=function(e){return tg(e,0)}(e);if(n.length===0)return e;let r=[],i=0;for(let t of n)t.start>i&&r.push(e.slice(i,t.start)),r.push(g`<bdi dir="ltr">${e.slice(t.start,t.end)}</bdi>`),i=t.end;return i<e.length&&r.push(e.slice(i)),r}var rg=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a};oa({arrowForward:fa});var ig=class extends j{constructor(){super(...arguments),this.heading=``,this.headingLevel=3,this.items=[],this.buttonText=``,this.buttonAriaLabel=``,this.buttonIcon=`arrowForward`,this.itemIcon=`arrowForward`,this.warnedSingleWithItems=!1,this.warnedUnlabeledSingleButton=!1}static{this.styles=[C,na,ta,o`
      :host {
        display: block;
        width: 100%;
      }
      .heading {
        margin: 0 0 var(--lustrous-space-l);
        ${S(`headline-small`)}
      }
      .single {
        display: flex;
        justify-content: flex-end;
      }
      .grid {
        display: grid;
        gap: var(--lustrous-space-s);
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .grid.multiple {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
      .card {
        all: unset;
        box-sizing: border-box;
        position: relative;
        isolation: isolate;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--lustrous-space-s);
        padding: var(--lustrous-space-l);
        border-radius: var(--lustrous-radius-xl);
        background-color: var(--lustrous-color-surface-dim);
        color: var(--lustrous-color-on-surface);
        text-align: start;
        cursor: pointer;
      }
      .label {
        width: 100%;
        flex-grow: 1;
        overflow-wrap: break-word;
        ${S(`body-medium`)}
      }
      .icon {
        display: inline-flex;
        flex-shrink: 0;
        align-self: flex-start;
      }
      @media (forced-colors: active) {
        .card {
          border: 1px solid ButtonBorder;
        }
        .card:hover,
        .card:focus-visible {
          border-color: Highlight;
        }
      }
    `,rd(`@media ${y.mobile} {
      .grid.multiple { grid-template-columns: minmax(0, 1fr); }
      .grid.multiple .card { flex-direction: row; align-items: center; gap: var(--lustrous-space-l); }
      .grid.multiple .label { width: auto; }
      .grid.multiple .icon { align-self: center; }
    }`)]}get effectiveVariant(){return this.variant?this.variant:this.items.length>0?this.items.length===2?`binary`:`multiple`:`single`}get resolvedSingleButtonAriaLabel(){let e=this.buttonAriaLabel.trim();if(e)return e;if(!this.buttonText.trim())return this.heading.trim()||md().continue}updated(e){super.updated(e),this.variant===`single`&&this.items.length>0&&!this.warnedSingleWithItems&&(this.warnedSingleWithItems=!0,console.warn(`<lustrous-elicitation>: variant="single" ignores .items; omit variant or set variant="binary" or "multiple" to render choice cards.`,this)),this.variant!==`single`||this.buttonText.trim()||this.buttonAriaLabel.trim()||this.warnedUnlabeledSingleButton||(this.warnedUnlabeledSingleButton=!0,console.warn(`<lustrous-elicitation>: variant="single" has empty button-text and no button-aria-label; falling back to an accessible label. Provide button-text or button-aria-label.`,this))}choose(e){this.dispatchEvent(new CustomEvent(`lustrous-select`,{detail:{index:e,item:this.items[e]},bubbles:!0,composed:!0}))}handlePrimaryAction(){this.dispatchEvent(new CustomEvent(`lustrous-action`,{detail:{action:`primary`},bubbles:!0,composed:!0}))}renderHeading(){if(!this.heading)return v;let e=eh(_m(this.heading)),t=ng(this.heading,e);switch(Math.min(6,Math.max(2,Math.trunc(Number(this.headingLevel)||3)))){case 2:return g`<h2 class="heading" dir=${e}>${t}</h2>`;case 4:return g`<h4 class="heading" dir=${e}>${t}</h4>`;case 5:return g`<h5 class="heading" dir=${e}>${t}</h5>`;case 6:return g`<h6 class="heading" dir=${e}>${t}</h6>`;default:return g`<h3 class="heading" dir=${e}>${t}</h3>`}}render(){let e=this.effectiveVariant;return g`${this.renderHeading()}
    ${e===`single`?g`<div class="single">
          <lustrous-button
            variant="tonal"
            icon=${this.buttonIcon||v}
            aria-label=${this.resolvedSingleButtonAriaLabel??v}
            @click=${this.handlePrimaryAction}
          >
            ${this.buttonText}
          </lustrous-button>
        </div>`:g`<div class=${e===`multiple`?`grid multiple`:`grid`}>
          ${this.items.map((e,t)=>{let n=eh(_m(e.label));return g`<button part="card" class="card state-layer focus-ring" type="button" @click=${()=>this.choose(t)}>
              <span class="label" dir=${n}>${ng(e.label,n)}</span>
              <span class="icon" aria-hidden="true">${T(e.icon??this.itemIcon,`s`)}</span>
            </button>`})}
        </div>`}`}};rg([k({reflect:!0})],ig.prototype,`variant`,void 0),rg([k()],ig.prototype,`heading`,void 0),rg([k({type:Number,attribute:`heading-level`})],ig.prototype,`headingLevel`,void 0),rg([k({attribute:!1})],ig.prototype,`items`,void 0),rg([k({attribute:`button-text`})],ig.prototype,`buttonText`,void 0),rg([k({attribute:`button-aria-label`})],ig.prototype,`buttonAriaLabel`,void 0),rg([k({attribute:`button-icon`})],ig.prototype,`buttonIcon`,void 0),rg([k({attribute:`item-icon`})],ig.prototype,`itemIcon`,void 0),ig=rg([O(`lustrous-elicitation`)],ig);var W=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ag=[`stretch`,`flex-start`,`center`,`flex-end`,`baseline`],og=rd(`:host([grow]) { flex-grow: var(--_lustrous-grow); }
   :host([shrink]) { flex-shrink: var(--_lustrous-shrink); }
   :host([basis]) { flex-basis: var(--_lustrous-basis); }
   :host([order]) { order: var(--_lustrous-order); }`,N(`align-self`,`align-self`,ag)),sg=(e,t)=>e==null||e===!1||e===`false`?e===!1||e===`false`?`0`:void 0:e===!0||e===``||e===`true`?t:String(e),cg=class extends B{static{this.styles=[...tm,og]}willUpdate(e){if(super.willUpdate(e),e.has(`grow`)&&fd(this,`--_lustrous-grow`,sg(this.grow,`1`)),e.has(`shrink`)&&fd(this,`--_lustrous-shrink`,sg(this.shrink,`1`)),e.has(`basis`)){let e=this.basis;fd(this,`--_lustrous-basis`,e===void 0?void 0:typeof e==`number`||/^\d+$/.test(e)?`${e}px`:e)}e.has(`order`)&&fd(this,`--_lustrous-order`,this.order===void 0?void 0:String(this.order))}};W([k({reflect:!0})],cg.prototype,`grow`,void 0),W([k({reflect:!0})],cg.prototype,`shrink`,void 0),W([k({reflect:!0})],cg.prototype,`basis`,void 0),W([k({reflect:!0,attribute:`align-self`})],cg.prototype,`alignSelf`,void 0),W([k({type:Number,reflect:!0})],cg.prototype,`order`,void 0),cg=W([O(`lustrous-flex-item`)],cg);var lg=[`row`,`column`,`row-reverse`,`column-reverse`],ug=[`flex-start`,`center`,`flex-end`,`space-between`,`space-around`,`space-evenly`],dg=[o`
    :host {
      display: flex;
    }
    :host([inline]) {
      display: inline-flex;
    }
  `,rd(N(`direction`,`flex-direction`,lg),N(`wrap`,`flex-wrap`,[`nowrap`,`wrap`,`wrap-reverse`]),N(`align`,`align-items`,ag),N(`justify`,`justify-content`,ug),function(){let e=ad(),t=t=>Object.fromEntries(Object.entries(e).map(([e,n])=>[e,`${t}: ${n};`]));return[M(`gap`,t(`gap`)),`@media ${y.mobile} {
${M(`mobile-gap`,t(`gap`))}
}`,M(`row-gap`,t(`row-gap`)),M(`column-gap`,t(`column-gap`))].join(`
`)}(),`@media ${y.mobile} {
${M(`mobile-direction`,Object.fromEntries(lg.map(e=>[e,`flex-direction: ${e};`])))}
${M(`mobile-align`,Object.fromEntries(ag.map(e=>[e,`align-items: ${e};`])))}
${M(`mobile-justify`,Object.fromEntries(ug.map(e=>[e,`justify-content: ${e};`])))}
}`)],G=class extends cg{constructor(){super(...arguments),this.inline=!1}static{this.styles=[...tm,og,...dg]}};W([k({reflect:!0})],G.prototype,`direction`,void 0),W([k({reflect:!0,attribute:`mobile-direction`})],G.prototype,`mobileDirection`,void 0),W([k({reflect:!0})],G.prototype,`align`,void 0),W([k({reflect:!0,attribute:`mobile-align`})],G.prototype,`mobileAlign`,void 0),W([k({reflect:!0})],G.prototype,`justify`,void 0),W([k({reflect:!0,attribute:`mobile-justify`})],G.prototype,`mobileJustify`,void 0),W([k({reflect:!0})],G.prototype,`wrap`,void 0),W([k({reflect:!0})],G.prototype,`gap`,void 0),W([k({reflect:!0,attribute:`mobile-gap`})],G.prototype,`mobileGap`,void 0),W([k({reflect:!0,attribute:`row-gap`})],G.prototype,`rowGap`,void 0),W([k({reflect:!0,attribute:`column-gap`})],G.prototype,`columnGap`,void 0),W([k({type:Boolean,reflect:!0})],G.prototype,`inline`,void 0),G=W([O(`lustrous-flex`)],G);var fg=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a};oa({bolt:ha});var pg=class extends j{constructor(){super(...arguments),this.name=`bolt`,this.muted=!1,this.size=`s`,this.filled=!1,this.label=``}static{this.styles=[ea,o`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: inherit;
        line-height: 0;
        flex-shrink: 0;
        pointer-events: none;
      }
      svg.lustrous-icon {
        vertical-align: 0;
      }
    `,ua]}render(){return g`${T(this.name,this.size,this.label||void 0,this.filled)}`}};fg([k({reflect:!0})],pg.prototype,`name`,void 0),fg([k({reflect:!0})],pg.prototype,`tone`,void 0),fg([k({type:Boolean,reflect:!0})],pg.prototype,`muted`,void 0),fg([k({reflect:!0})],pg.prototype,`size`,void 0),fg([k({type:Boolean,reflect:!0})],pg.prototype,`filled`,void 0),fg([k()],pg.prototype,`label`,void 0),pg=fg([O(`lustrous-icon`)],pg);var mg=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},hg=100,gg=class extends j{constructor(){super(...arguments),this.message=``,this.announcementKey=``,this.regionRole=``,this.announced=null}static{this.styles=[C,nf,o`
      :host {
        ${a(tf)}
      }
    `]}get normalizedMessage(){return typeof this.message==`string`?this.message.trim():``}get normalizedKey(){return this.announcementKey===void 0||this.announcementKey===null?``:String(this.announcementKey)}get normalizedClearAfterMs(){return typeof this.clearAfterMs==`number`&&Number.isFinite(this.clearAfterMs)&&this.clearAfterMs>0?this.clearAfterMs:void 0}clearTimers(){this.announceTimer!==void 0&&(window.clearTimeout(this.announceTimer),this.announceTimer=void 0),this.clearTimer!==void 0&&(window.clearTimeout(this.clearTimer),this.clearTimer=void 0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.lastScheduled===void 0&&this.normalizedMessage&&this.requestUpdate()}disconnectedCallback(){this.clearTimers(),this.announced=null,this.lastScheduled=void 0,super.disconnectedCallback()}willUpdate(e){super.willUpdate(e);let t=this.normalizedMessage,n=this.normalizedKey;this.announced!==null&&(this.announced.message!==t||this.announced.key!==n)&&(this.announced=null)}updated(e){if(super.updated(e),!this.isConnected)return;let t=this.normalizedMessage,n=this.normalizedKey,r=this.normalizedClearAfterMs,i=this.lastScheduled;(i===void 0||i.message!==t||i.key!==n||i.clearAfterMs!==r)&&(this.clearTimers(),this.lastScheduled={message:t,key:n,clearAfterMs:r},t&&(this.announceTimer=window.setTimeout(()=>{this.announceTimer=void 0,this.isConnected&&(this.announced={message:t,key:n},r!==void 0&&(this.clearTimer=window.setTimeout(()=>{this.clearTimer=void 0,this.isConnected&&(this.announced=null,this.dispatchEvent(new CustomEvent(`lustrous-clear`,{bubbles:!0,composed:!0})))},r)))},hg)))}render(){let e=this.normalizedMessage,t=this.normalizedKey,n=e&&this.announced!==null&&this.announced.message===e&&this.announced.key===t?this.announced.message:``;return g`<span
      part="region"
      class="sr-only"
      aria-live="polite"
      aria-atomic="true"
      role=${this.regionRole===`status`?`status`:v}
      >${n}</span
    >`}};mg([k()],gg.prototype,`message`,void 0),mg([k({attribute:`announcement-key`})],gg.prototype,`announcementKey`,void 0),mg([k({type:Number,attribute:`clear-after-ms`})],gg.prototype,`clearAfterMs`,void 0),mg([k({reflect:!0,attribute:`region-role`})],gg.prototype,`regionRole`,void 0),mg([A()],gg.prototype,`announced`,void 0),gg=mg([O(`lustrous-live-region`)],gg);var _g=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},e_=class extends j{constructor(){super(...arguments),this.value=0,this.label=``,this.tone=`default`,this.decorative=!1,this.internals=typeof this.attachInternals==`function`?this.attachInternals():void 0}static{this.styles=[C,o`
      :host {
        display: block;
        width: 100%;
      }
      .track {
        height: 10px;
        width: 100%;
        overflow: hidden;
        border-radius: var(--lustrous-radius-full);
        background-color: var(--lustrous-color-surface-container-high);
      }
      .fill {
        display: block;
        height: 100%;
        width: var(--_lustrous-progress, 0%);
        border-radius: var(--lustrous-radius-full);
        background-color: var(--lustrous-color-primary);
        transition: width 250ms cubic-bezier(0.2, 0, 0, 1);
      }
      :host([tone="accent"]) .fill {
        background-color: var(--lustrous-color-accent);
      }
      :host([tone="positive"]) .fill {
        background-color: var(--lustrous-color-positive);
      }
      :host([tone="warning"]) .fill {
        background-color: var(--lustrous-color-warning);
      }
      :host([tone="error"]) .fill {
        background-color: var(--lustrous-color-error);
      }
      @media (forced-colors: active) {
        .track {
          border: 1px solid ButtonText;
        }
        .fill,
        :host([tone="accent"]) .fill,
        :host([tone="positive"]) .fill,
        :host([tone="warning"]) .fill,
        :host([tone="error"]) .fill {
          forced-color-adjust: none;
          border: 1px solid Highlight;
          background-color: Highlight;
        }
      }
    `]}get clampedValue(){let e=Number(this.value);return Number.isFinite(e)?Math.min(100,Math.max(0,e)):0}willUpdate(e){super.willUpdate(e);let t=this.clampedValue;fd(this,`--_lustrous-progress`,`${t}%`);let n=this.internals;n&&(this.decorative?(n.role=null,n.ariaHidden=`true`,n.ariaValueNow=n.ariaValueMin=n.ariaValueMax=n.ariaLabel=null):(n.role=`progressbar`,n.ariaHidden=null,n.ariaValueMin=`0`,n.ariaValueMax=`100`,n.ariaValueNow=String(t),n.ariaLabel=this.label||null))}render(){return g`<div part="track" class="track"><span part="fill" class="fill"></span></div>`}};_g([k({type:Number})],e_.prototype,`value`,void 0),_g([k()],e_.prototype,`label`,void 0),_g([k({reflect:!0})],e_.prototype,`tone`,void 0),_g([k({type:Boolean,reflect:!0})],e_.prototype,`decorative`,void 0),e_=_g([O(`lustrous-progress-bar`)],e_);var t_=Object.freeze({canScrollX:!1,canScrollY:!1,maxX:0,maxY:0});function n_(e){return e===`auto`||e===`scroll`}var r_=class{constructor(e,t){this.observed=new Set,this.measureRaf=0,this.host=e,this.options=t,this.keys=Object.keys(t.targets);let n={};for(let e of this.keys)n[e]=t_;this.states=n,this.host.addController(this)}canScrollX(e){return this.states[e]?.canScrollX??!1}canScrollY(e){return this.states[e]?.canScrollY??!1}isScrollable(e){let t=this.states[e];return!!(t&&(t.canScrollX||t.canScrollY))}tabIndex(e){return this.isScrollable(e)?`0`:v}getState(e){return this.states[e]??t_}hostUpdated(){this.measure()}hostDisconnected(){this.cancelScheduledMeasure(),this.ro?.disconnect(),this.ro=void 0,this.observed.clear()}scheduleMeasure(){typeof requestAnimationFrame==`function`&&(this.measureRaf||=requestAnimationFrame(()=>{this.measureRaf=0,this.measure()}))}measure(){if(typeof getComputedStyle!=`function`)return;this.syncObservedElements();let e=this.resolveThreshold(),t=!1;for(let n of this.keys){let r=this.resolveElement(this.options.targets[n]),i=this.states[n],a=t_;if(r&&r.isConnected){let t=getComputedStyle(r),n=n_(t.overflowY),i=n_(t.overflowX),o=Math.max(0,r.scrollHeight-r.clientHeight),s=Math.max(0,r.scrollWidth-r.clientWidth);a={canScrollX:i&&s>e,canScrollY:n&&o>e,maxX:s,maxY:o}}(a.canScrollX!==i.canScrollX||a.canScrollY!==i.canScrollY)&&(t=!0),this.states[n]=a}this.options.onMeasure?.(this.states),t&&this.host.requestUpdate()}cancelScheduledMeasure(){this.measureRaf&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(this.measureRaf),this.measureRaf=0}resolveThreshold(){let e=typeof this.options.threshold==`function`?this.options.threshold():this.options.threshold;return e===void 0||!Number.isFinite(e)?1:Math.max(0,e)}resolveElement(e){return typeof e==`function`?e():e.getElement()}syncObservedElements(){if(typeof ResizeObserver!=`function`)return;let e=new Set;for(let t of this.keys){let n=this.options.targets[t],r=this.resolveElement(n);if(r&&r.isConnected){if(e.add(r),typeof n!=`function`&&n.getContentElements)for(let t of n.getContentElements())t&&t.isConnected&&e.add(t);for(let t of r.children)if(typeof HTMLSlotElement<`u`&&t instanceof HTMLSlotElement)for(let n of t.assignedElements({flatten:!0}))n.isConnected&&e.add(n);else t.isConnected&&e.add(t)}}if(e.size===0)this.ro&&(this.ro.disconnect(),this.ro=void 0,this.observed.clear());else{this.ro||=new ResizeObserver(()=>this.measure());for(let t of this.observed)e.has(t)||(this.ro.unobserve(t),this.observed.delete(t));for(let t of e)this.observed.has(t)||(this.ro.observe(t),this.observed.add(t))}}},K=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},i_=`lustrous-sticky-start`;function a_(e,t){for(let n=t;n;){if(n===e)return!0;n=(n instanceof Element?n.assignedSlot:null)??n.parentNode??n.host??null}return!1}function o_(e){if(e==null)return`auto`;if(typeof e==`number`)return Number.isFinite(e)?`${e}px`:`auto`;let t=e.trim();return t?/^-?\d+(?:\.\d+)?$/.test(t)?`${t}px`:t:`auto`}var s_=`var(--_lustrous-scrim-size, 36px)`,c_=(e,t)=>`linear-gradient(to bottom, ${e?`transparent 0, black min(${s_}, var(--_ys, 0px))`:`black 0`}, ${t?`black calc(100% - min(${s_}, var(--_ye, 0px))), transparent 100%`:`black 100%`})`,q=(e,t)=>`linear-gradient(to var(--_x-dir, right), ${e?`transparent 0, black min(${s_}, var(--_xs, 0px))`:`black 0`}, ${t?`black calc(100% - min(${s_}, var(--_xe, 0px))), transparent 100%`:`black 100%`})`,l_=[`auto`,`hidden`,`scroll`,`visible`],J=class extends B{constructor(){super(...arguments),this.scrim=`both`,this.scrimSize=36,this.overflowEdgeThreshold=2,this.suppressStartScrim=!1,this.scrollbar=`hover`,this.compact=!1,this.label=``,this.stickyStartActive=!1,this.internals=typeof this.attachInternals==`function`?this.attachInternals():void 0,this.stickySources=new Set,this.hasSlottedStickyStart=!1,this.scrollRaf=0,this.lastYs=NaN,this.lastYe=NaN,this.lastXs=NaN,this.lastXe=NaN,this.scrollFocus=new r_(this,{targets:{viewport:{getElement:()=>this.viewport,getContentElements:()=>[this.contentEl]}},threshold:()=>this.edgeThreshold,onMeasure:e=>{this.scrollRaf&&=(cancelAnimationFrame(this.scrollRaf),0);let t=this.viewport;t?.style&&(this.syncStickyStartState(),this.updateScrimOffsets(t,this.edgeThreshold,e.viewport.maxY,e.viewport.maxX))}}),this.syncViewportFocusVisible=()=>{let e=this.viewport;this.setViewportFocusVisible(!!(e&&e.matches(`:focus-visible`)))},this.onViewportBlur=()=>{this.setViewportFocusVisible(!1)},this.onStickyStartChange=e=>{let t=e;t.stopPropagation();let n=t.detail?.source??(e.target instanceof Element?e.target:null);n&&(t.detail.active&&n.isConnected?this.stickySources.add(n):this.stickySources.delete(n),this.syncStickyStartState())},this.onSlotChange=e=>{this.scanSlottedStickyStart(e.currentTarget),this.scrollFocus.measure()}}static{this.styles=[...tm,o`
      :host {
        display: flex !important;
        flex-direction: column;
        overflow: hidden !important;
        padding: 0 !important;
        min-height: 0;
      }
      .viewport {
        --_lustrous-scrim-size: 36px;
        --_x-dir: right;
        --_scroll-pad-top: auto;
        --_scroll-pad-bottom: auto;
        scroll-padding-top: var(--_scroll-pad-top);
        scroll-padding-bottom: var(--_scroll-pad-bottom);
        flex: 1 1 auto;
        min-height: 0;
        width: 100%;
        overflow-x: hidden;
        overflow-y: auto;
        overscroll-behavior: contain;
        outline: none;
        scrollbar-width: thin;
        scrollbar-color: transparent transparent;
        transition: scrollbar-color 150ms ease-in-out;
        border-radius: inherit;
      }
      .viewport.scrim-responsive {
        --_lustrous-scrim-size: var(--_lustrous-scrim-size-desktop, 36px);
      }
      @media ${a(y.mobile)} {
        .viewport.scrim-responsive {
          --_lustrous-scrim-size: var(--_lustrous-scrim-size-mobile, 36px);
        }
      }
      /* Route focus-ring to the outer host when the scrollable viewport matches :focus-visible
         so dynamic edge scrims on .viewport never fade the ring. Enabled by default (inset)
         unless focus-ring="false"; focus-ring="outset" (or boolean focus-ring) uses outset offset. */
      :host(:not([focus-ring="false"]):state(viewport-focus-visible)) {
        outline: var(--lustrous-focus-ring-width) solid var(--lustrous-focus-ring-color);
        outline-offset: var(--lustrous-focus-ring-inset-offset);
      }
      :host([focus-ring]:not([focus-ring="false"]):not([focus-ring="inset"]):state(viewport-focus-visible)) {
        outline-offset: var(--lustrous-focus-ring-offset);
      }
      :host(:is([background="code"], [background="surface-inverted"])[focus-ring]:not([focus-ring="false"]):not([focus-ring="inset"]):state(viewport-focus-visible)) {
        outline-color: var(--lustrous-color-on-surface);
      }
      :host([focus-ring="false"]:state(viewport-focus-visible)) {
        outline: none;
      }
      :host(:hover) .viewport,
      .viewport:focus-within,
      :host([scrollbar="always"]) .viewport {
        scrollbar-color: var(--lustrous-color-surface-container-highest) transparent;
      }
      .viewport:active {
        scrollbar-color: var(--lustrous-color-outline) transparent;
      }
      :host([scrollbar="hidden"]) .viewport {
        scrollbar-width: none;
      }
      :host([scrollbar="hidden"]) .viewport::-webkit-scrollbar {
        display: none;
      }
      .content {
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        min-height: 100%;
        width: 100%;
      }
      :host([overflow-x="auto"]) .content,
      :host([overflow-x="scroll"]) .content,
      :host([overflow="auto"]) .content,
      :host([overflow="scroll"]) .content,
      .scroll-x .content {
        min-width: fit-content;
      }
      :host(:dir(rtl)) .viewport {
        --_x-dir: left;
      }
      :host([dir="ltr"]) .viewport {
        --_x-dir: right;
      }
      :host([dir="rtl"]) .viewport {
        --_x-dir: left;
      }
      @media (forced-colors: active) {
        .viewport {
          scrollbar-color: auto;
        }
        :host(:not([focus-ring="false"]):state(viewport-focus-visible)),
        :host(:is([background="code"], [background="surface-inverted"])[focus-ring]:not([focus-ring="false"]):not([focus-ring="inset"]):state(viewport-focus-visible)) {
          outline-color: Highlight;
        }
      }
    `,rd(N(`overflow`,`overflow`,l_).replaceAll(`) {`,`) .viewport {`),N(`overflow-x`,`overflow-x`,l_).replaceAll(`) {`,`) .viewport {`),N(`overflow-y`,`overflow-y`,l_).replaceAll(`) {`,`) .viewport {`),ld(`padding`,`.content`),`.viewport.scrim-y-both { mask-image: ${c_(!0,!0)}; }
       .viewport.scrim-y-start { mask-image: ${c_(!0,!1)}; }
       .viewport.scrim-y-end { mask-image: ${c_(!1,!0)}; }
       .viewport.scrim-x-both { mask-image: ${q(!0,!0)}; }
       .viewport.scrim-x-start { mask-image: ${q(!0,!1)}; }
       .viewport.scrim-x-end { mask-image: ${q(!1,!0)}; }
       .viewport.scrim-xy-both { mask-image: ${c_(!0,!0)}, ${q(!0,!0)}; mask-composite: intersect; }
       .viewport.scrim-xy-start { mask-image: ${c_(!0,!1)}, ${q(!0,!1)}; mask-composite: intersect; }
       .viewport.scrim-xy-end { mask-image: ${c_(!1,!0)}, ${q(!1,!0)}; mask-composite: intersect; }
       .viewport.scrim-y-both.sticky-start { mask-image: ${c_(!1,!0)}; }
       .viewport.scrim-y-start.sticky-start { mask-image: none; }
       .viewport.scrim-xy-both.sticky-start { mask-image: ${c_(!1,!0)}, ${q(!0,!0)}; mask-composite: intersect; }
       .viewport.scrim-xy-start.sticky-start { mask-image: ${q(!0,!1)}; mask-composite: add; }
       @media (max-height: 480px) {
         .viewport.scrim-y-both,
         .viewport.scrim-y-both.sticky-start,
         .viewport.scrim-y-start,
         .viewport.scrim-y-start.sticky-start,
         .viewport.scrim-y-end { mask-image: none; }
         .viewport.scrim-xy-both,
         .viewport.scrim-xy-both.sticky-start { mask-image: ${q(!0,!0)}; mask-composite: add; }
         .viewport.scrim-xy-start,
         .viewport.scrim-xy-start.sticky-start { mask-image: ${q(!0,!1)}; mask-composite: add; }
         .viewport.scrim-xy-end { mask-image: ${q(!1,!0)}; mask-composite: add; }
       }`)]}static get observedAttributes(){return[...super.observedAttributes,`dir`]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`dir`&&t!==n&&this.scrollFocus.measure()}setViewportFocusVisible(e){let t=this.internals?.states;t&&(e?t.add(`viewport-focus-visible`):t.delete(`viewport-focus-visible`))}get scrollElement(){return this.viewport}containsOwnStickyAttr(e){if(e.hasAttribute(`data-lustrous-sticky-start`))return!0;if(e.tagName===`LUSTROUS-SCROLLABLE-BOX`)return!1;for(let t of e.children)if(this.containsOwnStickyAttr(t))return!0;return!1}syncStickyStartState(){for(let e of this.stickySources)e.isConnected&&a_(this,e)||this.stickySources.delete(e);this.stickyStartActive=this.stickySources.size>0||this.hasSlottedStickyStart}scanSlottedStickyStart(e){let t=e?.assignedElements({flatten:!0})??[];this.hasSlottedStickyStart=t.some(e=>this.containsOwnStickyAttr(e)),this.syncStickyStartState()}syncScrimVars(){let e=this.viewport;if(!e?.style)return;let t=Number.isFinite(this.scrimSize)?Math.max(0,this.scrimSize):36;if(this.mobileScrimSize!==void 0&&Number.isFinite(this.mobileScrimSize)){let n=Math.max(0,this.mobileScrimSize);e.style.removeProperty(`--_lustrous-scrim-size`),e.style.setProperty(`--_lustrous-scrim-size-desktop`,`${t}px`),e.style.setProperty(`--_lustrous-scrim-size-mobile`,`${n}px`)}else e.style.removeProperty(`--_lustrous-scrim-size-desktop`),e.style.removeProperty(`--_lustrous-scrim-size-mobile`),e.style.setProperty(`--_lustrous-scrim-size`,`${t}px`)}connectedCallback(){super.connectedCallback(),this.addEventListener(i_,this.onStickyStartChange)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(i_,this.onStickyStartChange),this.setViewportFocusVisible(!1),this.scrollRaf&&=(cancelAnimationFrame(this.scrollRaf),0)}firstUpdated(e){super.firstUpdated(e),this.syncScrimVars(),this.scanSlottedStickyStart(this.renderRoot.querySelector(`slot:not([name])`))}updated(e){super.updated(e),(e.has(`scrimSize`)||e.has(`mobileScrimSize`))&&this.viewport&&this.syncScrimVars(),e.has(`scrollPaddingTop`)&&this.viewport?.style&&this.viewport.style.setProperty(`--_scroll-pad-top`,o_(this.scrollPaddingTop)),e.has(`scrollPaddingBottom`)&&this.viewport?.style&&this.viewport.style.setProperty(`--_scroll-pad-bottom`,o_(this.scrollPaddingBottom))}get maxScrimSize(){let e=Number.isFinite(this.scrimSize)?Math.max(0,this.scrimSize):36,t=this.mobileScrimSize!==void 0&&Number.isFinite(this.mobileScrimSize)?Math.max(0,this.mobileScrimSize):0;return Math.max(e,t)}get edgeThreshold(){return Math.max(0,Number.isFinite(this.overflowEdgeThreshold)?this.overflowEdgeThreshold:2)}onScroll(){this.stickySources.size>0&&this.syncStickyStartState(),this.isConnected&&this.scrimMode!==`none`&&!this.scrollRaf&&(this.scrollRaf=requestAnimationFrame(()=>{this.scrollRaf=0,this.updateScrimOffsets()})),this.dispatchEvent(new Event(`scroll`))}updateScrimOffsets(e=this.viewport,t=this.edgeThreshold,n,r){if(!e?.style||this.scrimMode===`none`)return;let i=n??e.scrollHeight-e.clientHeight,a=r??e.scrollWidth-e.clientWidth,o=this.maxScrimSize,s=e=>e<=t?0:Math.min(o,e),c=Math.max(0,e.scrollTop),l=Math.abs(e.scrollLeft),u=s(c),d=s(Math.max(0,i-c)),f=s(l),p=s(Math.max(0,a-l));u!==this.lastYs&&(this.lastYs=u,e.style.setProperty(`--_ys`,`${u}px`)),d!==this.lastYe&&(this.lastYe=d,e.style.setProperty(`--_ye`,`${d}px`)),f!==this.lastXs&&(this.lastXs=f,e.style.setProperty(`--_xs`,`${f}px`)),p!==this.lastXe&&(this.lastXe=p,e.style.setProperty(`--_xe`,`${p}px`))}get scrimMode(){return this.scrim===`true`?`both`:this.scrim===`false`?`none`:this.scrim}render(){let e=this.scrimMode,t=this.scrollFocus.canScrollX(`viewport`),n=this.scrollFocus.canScrollY(`viewport`),r=`${t?`x`:``}${n?`y`:``}`,i=e!==`none`&&r?`scrim-${r}-${e}`:``,a=this.mobileScrimSize!==void 0&&Number.isFinite(this.mobileScrimSize)?`scrim-responsive`:``,o=this.suppressStartScrim||this.stickyStartActive?`sticky-start`:``,s=!!this.label;return g`<div
      part="viewport"
      class="viewport ${i} ${a} ${o} ${t?`scroll-x`:``}"
      role=${s?`region`:v}
      aria-label=${s?this.label:v}
      tabindex=${this.scrollFocus.tabIndex(`viewport`)}
      @scroll=${this.onScroll}
      @focus=${this.syncViewportFocusVisible}
      @blur=${this.onViewportBlur}
      @keydown=${this.syncViewportFocusVisible}
      @pointerdown=${this.syncViewportFocusVisible}
    >
      <div part="content" class="content"><slot @slotchange=${this.onSlotChange}></slot></div>
    </div>`}};K([k({reflect:!0})],J.prototype,`scrim`,void 0),K([k({type:Number,reflect:!0,attribute:`scrim-size`})],J.prototype,`scrimSize`,void 0),K([k({type:Number,reflect:!0,attribute:`mobile-scrim-size`})],J.prototype,`mobileScrimSize`,void 0),K([k({type:Number,attribute:`overflow-edge-threshold`})],J.prototype,`overflowEdgeThreshold`,void 0),K([k({attribute:`scroll-padding-top`})],J.prototype,`scrollPaddingTop`,void 0),K([k({attribute:`scroll-padding-bottom`})],J.prototype,`scrollPaddingBottom`,void 0),K([k({type:Boolean,reflect:!0,attribute:`suppress-start-scrim`})],J.prototype,`suppressStartScrim`,void 0),K([k({reflect:!0})],J.prototype,`scrollbar`,void 0),K([k({type:Boolean,reflect:!0})],J.prototype,`compact`,void 0),K([k()],J.prototype,`label`,void 0),K([eu(`.viewport`)],J.prototype,`viewport`,void 0),K([eu(`.content`)],J.prototype,`contentEl`,void 0),K([A()],J.prototype,`stickyStartActive`,void 0),J=K([O(`lustrous-scrollable-box`)],J);var u_=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},d_=class extends j{constructor(){super(...arguments),this.options=[],this.value=``,this.label=``,this.variant=`default`,this.size=`s`}static{this.styles=[C,na,o`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .track {
        position: relative;
        isolation: isolate;
        display: inline-grid;
        grid-auto-columns: minmax(0, 1fr);
        grid-auto-flow: column;
        align-items: center;
        width: 100%;
        padding: 2px;
        border-radius: var(--lustrous-radius-full);
        color: var(--lustrous-color-on-surface);
      }
      :host(:not([variant="transparent"])) .track {
        background-color: light-dark(var(--lustrous-color-surface-dim), var(--lustrous-color-surface-container));
      }
      .indicator {
        position: absolute;
        z-index: 0;
        top: 2px;
        bottom: 2px;
        left: calc(2px + var(--_lustrous-i, 0) * (100% - 4px) / var(--_lustrous-n, 1));
        width: calc((100% - 4px) / var(--_lustrous-n, 1));
        border-radius: var(--lustrous-radius-full);
        background-color: light-dark(
          var(--lustrous-color-surface-bright),
          var(--lustrous-color-surface-container-highest)
        );
        box-shadow: 0 1px 3px 0 light-dark(var(--lustrous-color-elevation1), transparent);
        outline: 1px solid light-dark(var(--lustrous-color-outline-variant), var(--lustrous-color-on-surface-low));
        outline-offset: -1px;
        pointer-events: none;
        transition:
          left 260ms cubic-bezier(0.2, 0, 0, 1),
          width 260ms cubic-bezier(0.2, 0, 0, 1);
      }
      .indicator:dir(rtl) {
        left: auto;
        right: calc(2px + var(--_lustrous-i, 0) * (100% - 4px) / var(--_lustrous-n, 1));
        transition:
          right 260ms cubic-bezier(0.2, 0, 0, 1),
          width 260ms cubic-bezier(0.2, 0, 0, 1);
      }
      .indicator[hidden] {
        display: none;
      }
      .seg {
        all: unset;
        box-sizing: border-box;
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--lustrous-space-xs);
        height: 28px;
        min-width: 0;
        padding-inline: var(--lustrous-space-m);
        border-radius: var(--lustrous-radius-full);
        cursor: pointer;
        white-space: nowrap;
        user-select: none;
        color: var(--lustrous-color-on-surface-variant);
        transition: color 180ms ease;
        ${S(`body-small-emphasized`)}
      }
      :host([size="m"]) .seg {
        height: 36px;
        ${S(`body-medium-emphasized`)}
      }
      .seg:hover:not([aria-selected="true"]):not(:disabled) {
        color: var(--lustrous-color-on-surface);
      }
      .seg[aria-selected="true"] {
        color: var(--lustrous-color-on-surface);
      }
      .seg[aria-selected="true"]::after,
      .seg[aria-selected="true"]:hover::after,
      .seg[aria-selected="true"]:active::after {
        transition: none;
        opacity: 0;
      }
      .seg:disabled {
        cursor: default;
        color: var(--lustrous-color-state-disabled-label);
      }
      @media (max-width: 768px) {
        .seg::before {
          content: "";
          position: absolute;
          inset-inline: 0;
          top: 50%;
          height: 44px;
          transform: translateY(-50%);
        }
      }
      .badge {
        font-family: var(--lustrous-font-code);
        font-size: 11px;
        line-height: 14px;
        padding: 0 5px;
        border-radius: var(--lustrous-radius-full);
        background-color: var(--lustrous-color-on-surface-low);
        font-variant-numeric: tabular-nums;
      }
      @media (prefers-reduced-motion: reduce) {
        .indicator,
        .indicator:dir(rtl) {
          transition: none;
        }
      }
      @media (forced-colors: active) {
        .track {
          border: 1px solid CanvasText;
        }
        .indicator {
          forced-color-adjust: none;
          border: 2px solid Highlight;
          background-color: Canvas;
          box-shadow: none;
          outline: none;
        }
        .seg[aria-selected="true"] {
          color: CanvasText;
        }
        .seg:disabled {
          color: GrayText;
        }
      }
    `]}willUpdate(e){super.willUpdate(e),(e.has(`options`)||e.has(`value`))&&(fd(this,`--_lustrous-n`,String(Math.max(1,this.options.length))),fd(this,`--_lustrous-i`,String(Math.max(0,this.options.findIndex(e=>e.value===this.value)))))}select(e){e!==this.value&&(this.value=e,this.dispatchEvent(new CustomEvent(`lustrous-change`,{detail:{value:e},bubbles:!0,composed:!0})))}onKeydown(e){let t=this.options.filter(e=>!e.disabled);if(!t.length)return;let n=getComputedStyle(this).direction===`rtl`,r=Math.max(0,t.findIndex(e=>e.value===this.value)),i;switch(e.key){case`ArrowRight`:i=r+(n?-1:1);break;case`ArrowLeft`:i=r+(n?1:-1);break;case`Home`:i=0;break;case`End`:i=t.length-1;break;default:return}e.preventDefault();let a=t[(i+t.length)%t.length];this.select(a.value),this.updateComplete.then(()=>{[...this.buttons].find(e=>e.dataset.value===a.value)?.focus()})}render(){let e=this.options.some(e=>e.value===this.value&&!e.disabled),t=this.options.find(e=>!e.disabled)?.value;return g`
      <div part="track" class="track" role="tablist" aria-label=${this.label||v} @keydown=${this.onKeydown}>
        <span part="indicator" class="indicator" ?hidden=${!e} aria-hidden="true"></span>
        ${this.options.map(n=>{let r=n.value===this.value,i=r||!e&&n.value===t;return g`
            <button
              part=${r?`segment segment-selected`:`segment`}
              class="seg focus-ring"
              role="tab"
              type="button"
              data-value=${n.value}
              aria-selected=${r?`true`:`false`}
              tabindex=${i?`0`:`-1`}
              ?disabled=${n.disabled}
              @click=${()=>this.select(n.value)}
            >
              ${n.icon?T(n.icon,`xs`):v}
              <span>${n.label}</span>
              ${n.badge===void 0?v:g`<span class="badge">${n.badge}</span>`}
            </button>
          `})}
      </div>
    `}};u_([k({type:Array,attribute:!1})],d_.prototype,`options`,void 0),u_([k({reflect:!0})],d_.prototype,`value`,void 0),u_([k()],d_.prototype,`label`,void 0),u_([k({reflect:!0})],d_.prototype,`variant`,void 0),u_([k({reflect:!0})],d_.prototype,`size`,void 0),u_([function(e){return(t,n)=>_l(t,n,{get(){return(this.renderRoot??(tu??=document.createDocumentFragment())).querySelectorAll(e)}})}(`button.seg`)],d_.prototype,`buttons`,void 0),d_=u_([O(`lustrous-segmented-control`)],d_);var Y=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},f_=`linear-gradient(90deg, #000 0%, #000 38%, rgba(0, 0, 0, 0.55) 44%, rgba(0, 0, 0, 0.35) 50%, rgba(0, 0, 0, 0.55) 56%, #000 62%, #000 100%)`,p_=`
@keyframes lustrous-text-shimmer-sweep {
  0% {
    mask-position: 100% 0;
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    mask-position: 100% 0;
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    mask-position: 50% 0;
  }
  100% {
    mask-position: 0% 0;
  }
}
@keyframes lustrous-text-shimmer-sweep-rtl {
  0% {
    mask-position: 0% 0;
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    mask-position: 0% 0;
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    mask-position: 50% 0;
  }
  100% {
    mask-position: 100% 0;
  }
}
`;function m_(e,t){return`${p_}
${e} {
  animation-name: lustrous-text-shimmer-sweep;
  animation-duration: 2s;
  animation-timing-function: var(--lustrous-easing-linear);
  animation-delay: -400ms;
  animation-iteration-count: infinite;
  mask-image: ${f_};
  mask-position: 100% 0;
  mask-repeat: no-repeat;
  mask-size: 260% 100%;
}
${t} {
  animation-name: lustrous-text-shimmer-sweep-rtl;
  mask-position: 0% 0;
}
@media ${y.reducedMotion} {
  ${e},
  ${t} {
    animation: none;
    mask-image: none;
  }
}
@media ${y.forcedColors} {
  ${e},
  ${t} {
    animation: none;
    mask-image: none;
  }
}
`}a(m_(`.lustrous-text-shimmer`,`.lustrous-text-shimmer:dir(rtl)`));var h_=m_(`:host([shimmer])`,`:host([shimmer]:dir(rtl))`);function g_(e){let t=or[e];return[`font-weight: ${t.weight??400};`,`font-variation-settings: ${t.axes??`normal`};`,`letter-spacing: ${t.letterSpacing??`normal`};`,`text-transform: ${t.textTransform??`none`};`].join(` `)}var __=M(`variant`,Object.fromEntries(Object.keys(or).map(e=>[e,ui(e)]))),e1=M(`tone`,{default:`color: inherit;`,error:`color: var(--lustrous-color-error);`,positive:`color: var(--lustrous-color-positive);`,warning:`color: var(--lustrous-color-warning);`,primary:`color: var(--lustrous-color-primary);`,tertiary:`color: var(--lustrous-color-tertiary);`}),X=class extends j{constructor(){super(...arguments),this.variant=`body-medium`,this.muted=!1,this.shimmer=!1,this.block=!1,this.visuallyHidden=!1,this.internals=typeof this.attachInternals==`function`?this.attachInternals():void 0,this.managedHeadingRole=!1,this.managedAriaLevel=!1}static{this.styles=[C,rd(`:host { display: inline; margin: 0; ${ui(`body-medium`)} }`,__,e1,`:host([muted]) { color: var(--lustrous-text-muted); }`,h_,`:host([block]), :host([heading]) { display: block; }`,M(`wrap`,{wrap:`white-space: normal;`,nowrap:`white-space: nowrap;`,"pre-wrap":`white-space: pre-wrap;`,truncate:`display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`}),`:host([max-lines]) { display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden; -webkit-line-clamp: var(--_lustrous-max-lines); line-clamp: var(--_lustrous-max-lines); }`,M(`max-lines`,{1:`--_lustrous-max-lines: 1;`,2:`--_lustrous-max-lines: 2;`,3:`--_lustrous-max-lines: 3;`}),N(`text-align`,`text-align`,[`start`,`end`,`center`,`justify`]),N(`overflow-wrap`,`overflow-wrap`,[`normal`,`break-word`,`anywhere`]),ld(`padding`),ld(`margin`),`@media ${y.mobile} {
${M(`variant`,Object.fromEntries(Object.entries(lr).map(([e,t])=>[e,g_(t)])))}
${M(`mobile-variant`,Object.fromEntries(Object.keys(or).map(e=>[e,ui(e)])))}
}`,`:host([visually-hidden]) { ${tf} }`)]}willUpdate(e){if(super.willUpdate(e),e.has(`heading`)){let e=this.heading,t=typeof e==`number`&&Number.isInteger(e)&&e>=1&&e<=6?e:void 0,n=typeof this.hasAttribute==`function`&&this.hasAttribute(`role`)&&this.getAttribute(`role`)!==`heading`;if(this.internals&&(this.internals.role=t&&!n?`heading`:null,this.internals.ariaLevel=t&&!n?String(t):null),typeof this.setAttribute==`function`){if(t){if(!n){this.getAttribute(`role`)!==`heading`&&this.setAttribute(`role`,`heading`),this.managedHeadingRole=!0;let e=String(t);this.getAttribute(`aria-level`)!==e&&this.setAttribute(`aria-level`,e),this.managedAriaLevel=!0}}else this.managedHeadingRole&&this.getAttribute(`role`)===`heading`&&this.removeAttribute(`role`),this.managedHeadingRole=!1,this.managedAriaLevel&&this.removeAttribute(`aria-level`),this.managedAriaLevel=!1}}}render(){return g`<slot></slot>`}};Y([k({reflect:!0})],X.prototype,`variant`,void 0),Y([k({reflect:!0,attribute:`mobile-variant`})],X.prototype,`mobileVariant`,void 0),Y([k({reflect:!0})],X.prototype,`tone`,void 0),Y([k({type:Boolean,reflect:!0})],X.prototype,`muted`,void 0),Y([k({type:Boolean,reflect:!0})],X.prototype,`shimmer`,void 0),Y([k({reflect:!0})],X.prototype,`wrap`,void 0),Y([k({type:Number,reflect:!0,attribute:`max-lines`})],X.prototype,`maxLines`,void 0),Y([k({reflect:!0,attribute:`text-align`})],X.prototype,`textAlign`,void 0),Y([k({reflect:!0,attribute:`overflow-wrap`})],X.prototype,`overflowWrap`,void 0),Y([k({type:Boolean,reflect:!0})],X.prototype,`block`,void 0),Y([k({type:Boolean,reflect:!0,attribute:`visually-hidden`})],X.prototype,`visuallyHidden`,void 0),Y([k({type:Number,reflect:!0})],X.prototype,`heading`,void 0),Y([k({reflect:!0})],X.prototype,`padding`,void 0),Y([k({reflect:!0,attribute:`mobile-padding`})],X.prototype,`mobilePadding`,void 0),Y([k({reflect:!0})],X.prototype,`margin`,void 0),X=Y([O(`lustrous-text`)],X);var t1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},n1=e=>(...t)=>({_$litDirective$:e,values:t}),r1=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:i1}=ln,a1=e=>e.strings===void 0,o1={},s1=(e,t=o1)=>e._$AH=t,c1=n1(class extends r1{constructor(e){if(super(e),e.type!==t1.PROPERTY&&e.type!==t1.ATTRIBUTE&&e.type!==t1.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!a1(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===ft||t===v)return t;let n=e.element,r=e.name;if(e.type===t1.PROPERTY){if(t===n[r])return ft}else if(e.type===t1.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return ft}else if(e.type===t1.ATTRIBUTE&&n.getAttribute(r)===t+``)return ft;return s1(e),t}}),l1=[`aria-invalid`,`aria-describedby`],u1=nf,d1=class{constructor(e,t){this.mirroredText=``,this.observedNodes=[],this.host=e,this.descriptionId=t,e.addController(this)}handleAttributeChange(e){e===`aria-invalid`?this.host.requestUpdate():e===`aria-describedby`&&(this.sync(!1),this.host.requestUpdate())}hostConnected(){this.sync(!0)}hostUpdated(){this.sync(!0)}hostDisconnected(){this.disconnectObserver()}get hostDescriptionText(){return this.mirroredText}resolveAriaInvalid(e=!1){if(e)return`true`;let t=this.host.getAttribute(`aria-invalid`)?.trim();if(t&&t!==`false`)return t}resolveAriaDescribedBy(e){let t=[];for(let n of e)n&&!t.includes(n)&&t.push(n);return this.mirroredText&&!t.includes(this.descriptionId)&&t.push(this.descriptionId),t.length>0?t.join(` `):void 0}renderMirroredDescription(){return this.mirroredText?g`<span id=${this.descriptionId} class="sr-only">${this.mirroredText}</span>`:v}sync(e=!0){if(!this.host.isConnected)return;let t=this.host.getAttribute(`aria-describedby`)?.trim()??``;if(!t){this.disconnectObserver(),this.mirroredText!==``&&(this.mirroredText=``,e&&this.host.requestUpdate());return}let n=this.host.getRootNode(),r=n&&`getElementById`in n&&typeof n.getElementById==`function`?e=>n.getElementById(e):null,i=new Set,a=[],o=[];if(r)for(let e of t.split(/\s+/)){if(!e||i.has(e))continue;i.add(e);let t=r(e);if(!t)continue;a.push(t);let n=(t.textContent??``).trim().replace(/\s+/g,` `);n&&o.push(n)}this.updateObservedNodes(a);let s=o.join(` `);s!==this.mirroredText&&(this.mirroredText=s,e&&this.host.requestUpdate())}updateObservedNodes(e){if(!(e.length===this.observedNodes.length&&e.every((e,t)=>e===this.observedNodes[t]))&&(this.disconnectObserver(),e.length!==0&&typeof MutationObserver<`u`)){this.observer=new MutationObserver(()=>this.sync(!0));for(let t of e)this.observer.observe(t,{childList:!0,subtree:!0,characterData:!0});this.observedNodes=e}}disconnectObserver(){this.observer?.disconnect(),this.observer=void 0,this.observedNodes=[]}},f1=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a};oa({progressActivity:po});var p1=class extends j{constructor(){super(...arguments),this.variant=`icon`,this.size=`s`,this.tone=`primary`,this.muted=!1,this.speed=`default`,this.label=``,this.internals=typeof this.attachInternals==`function`?this.attachInternals():void 0}static{this.styles=[C,ua,o`
      :host {
        position: relative;
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        line-height: 0;
        vertical-align: middle;
      }
      :host([muted][muted]) {
        color: var(--lustrous-text-muted);
      }
      :host([variant="ring"][variant="ring"]) {
        width: 32px;
        height: 32px;
        color: inherit;
      }
      .spin {
        display: inline-flex;
        animation: lustrous-spinner-turn 0.9s linear infinite;
      }
      :host([speed="slow"]) .spin {
        animation-duration: 1.8s;
      }
      .ring {
        position: absolute;
        inset: 0;
        border: 2px solid var(--lustrous-color-outline-variant);
        border-top-color: var(--lustrous-color-primary);
        border-radius: var(--lustrous-radius-full);
      }
      @keyframes lustrous-spinner-turn {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .spin,
        :host([speed="slow"]) .spin {
          animation: none;
        }
      }
      @media (forced-colors: active) {
        .ring {
          border-color: GrayText;
          border-top-color: Highlight;
        }
      }
    `]}willUpdate(e){super.willUpdate(e),e.has(`label`)&&this.internals&&(this.internals.role=this.label?`status`:null,this.internals.ariaLabel=this.label||null,this.internals.ariaHidden=this.label?null:`true`)}render(){return this.variant===`ring`?g`<span part="spinner" class="ring spin"></span>${this.icon?T(this.icon,this.size):v}`:g`<span part="spinner" class="spin">${T(`progressActivity`,this.size)}</span>`}};f1([k({reflect:!0})],p1.prototype,`variant`,void 0),f1([k({reflect:!0})],p1.prototype,`size`,void 0),f1([k({reflect:!0})],p1.prototype,`tone`,void 0),f1([k({type:Boolean,reflect:!0})],p1.prototype,`muted`,void 0),f1([k({reflect:!0})],p1.prototype,`icon`,void 0),f1([k({reflect:!0})],p1.prototype,`speed`,void 0),f1([k()],p1.prototype,`label`,void 0),p1=f1([O(`lustrous-spinner`)],p1);var Z=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a};oa({check:_a});var m1=0,h1=(e,t)=>t?`linear-gradient(to ${e}, transparent 0, black 24px, black 100%)`:`linear-gradient(to ${e}, black 0, black calc(100% - 24px), transparent 100%)`,g1=(e,t)=>`linear-gradient(to bottom, ${e}), linear-gradient(to ${t}, black 12px, transparent 12px)`,_1=`transparent 0, black 18px, black calc(100% - 18px), transparent 100%`,e0=`black 0, black calc(100% - 18px), transparent 100%`,t0=`transparent 0, black 18px, black 100%`,n0=`
.control.scrim-x-both { mask-image: linear-gradient(to right, transparent 0, black 24px, black calc(100% - 24px), transparent 100%); }
.control.scrim-x-end { mask-image: ${h1(`right`,!1)}; }
.control.scrim-x-end:dir(rtl) { mask-image: ${h1(`left`,!1)}; }
.control.scrim-x-start { mask-image: ${h1(`right`,!0)}; }
.control.scrim-x-start:dir(rtl) { mask-image: ${h1(`left`,!0)}; }
.control.scrim-y-both { mask-image: ${g1(_1,`left`)}; }
.control.scrim-y-both:dir(rtl) { mask-image: ${g1(_1,`right`)}; }
.control.scrim-y-end { mask-image: ${g1(e0,`left`)}; }
.control.scrim-y-end:dir(rtl) { mask-image: ${g1(e0,`right`)}; }
.control.scrim-y-start { mask-image: ${g1(t0,`left`)}; }
.control.scrim-y-start:dir(rtl) { mask-image: ${g1(t0,`right`)}; }
`,Q=class extends j{constructor(){super(...arguments),this.label=``,this.caption=``,this.value=``,this.type=`text`,this.size=`m`,this.placeholder=``,this.supportingText=``,this.error=null,this.validationState=`default`,this.leadingText=``,this.trailingText=``,this.characterCount=!1,this.disabled=!1,this.required=!1,this.readonly=!1,this.focused=!1,this.hasTrailingSlot=!1,this.hasLeadingSlot=!1,this.hasCaptionSlot=!1,this.formDisabled=!1,this.scrim=``,this.counterAnnouncement=``,this.internals=typeof this.attachInternals==`function`?this.attachInternals():void 0,this.uid=`lustrous-ti-${++m1}`,this.formAria=new d1(this,`${this.uid}-host-desc`),this.lastCounterThreshold=-1}static{this.formAssociated=!0}static{this.shadowRootOptions={...j.shadowRootOptions,delegatesFocus:!0}}static{this.styles=[C,u1,o`
      :host {
        display: block;
        min-width: 0;
      }
      [hidden] {
        display: none !important;
      }
      .root {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-xs);
        width: 100%;
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--lustrous-space-s);
        color: var(--lustrous-color-on-surface-variant);
        ${S(`body-small`)}
      }
      label {
        flex-grow: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--lustrous-color-on-surface);
        ${S(`body-small-emphasized`)}
      }
      .disabled label,
      .disabled .caption {
        color: var(--lustrous-color-state-disabled-label);
      }
      .required {
        margin-inline-start: var(--lustrous-space-xs);
        color: var(--lustrous-color-error);
      }
      .caption {
        text-align: end;
        white-space: nowrap;
      }

      .field {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
        min-height: 44px;
        padding: 0 var(--lustrous-space-xs);
        border: 1px solid var(--lustrous-color-outline);
        border-radius: var(--lustrous-radius-m);
        background-color: var(--lustrous-color-surface);
        color: var(--lustrous-color-on-surface);
        cursor: text;
        transition:
          border-color 150ms cubic-bezier(0.2, 0, 0, 1),
          background-color 150ms cubic-bezier(0.2, 0, 0, 1);
      }
      .size-s .field {
        min-height: 36px;
      }
      .root:not(.focused):not(.error):not(.disabled):not(.readonly) .field:hover {
        border-color: var(--lustrous-color-on-surface);
      }
      .focused:not(.error):not(.disabled):not(.readonly) .field {
        border-color: var(--lustrous-color-primary);
        outline: 2px solid var(--lustrous-color-primary);
        outline-offset: -2px;
      }
      .focused.success:not(.error):not(.disabled):not(.readonly) .field {
        border-color: var(--lustrous-color-positive);
        outline: 2px solid var(--lustrous-color-positive);
        outline-offset: -2px;
      }
      .error:not(.disabled):not(.readonly) .field {
        border-color: var(--lustrous-color-error);
      }
      .focused.error:not(.disabled):not(.readonly) .field {
        border-color: var(--lustrous-color-error);
        outline: 2px solid var(--lustrous-color-error);
        outline-offset: -2px;
      }
      .readonly .field {
        border-color: var(--lustrous-color-outline-variant);
        background-color: var(--lustrous-color-surface-dim);
        cursor: default;
      }
      .focused.readonly:not(.disabled) .field {
        outline: 2px solid var(--lustrous-focus-ring-color);
        outline-offset: -2px;
      }
      .disabled .field {
        border-color: var(--lustrous-color-state-disabled);
        background-color: var(--lustrous-color-surface-dim);
        color: var(--lustrous-color-state-disabled-label);
        cursor: not-allowed;
      }

      .slot {
        display: flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
      }
      .size-s .slot {
        width: 28px;
        height: 28px;
      }
      .muted {
        color: var(--lustrous-color-on-surface-variant);
      }
      .disabled .slot {
        color: var(--lustrous-color-state-disabled-label);
      }
      .error:not(.disabled) .slot.trailing.muted {
        color: var(--lustrous-color-error);
      }
      .slot.success {
        color: var(--lustrous-color-positive);
      }
      .disabled .slot.success {
        color: var(--lustrous-color-state-disabled-label);
      }

      .affix {
        display: flex;
        flex-shrink: 0;
        align-items: center;
        height: 36px;
        color: var(--lustrous-color-on-surface-variant);
        white-space: nowrap;
        ${S(`body-medium`)}
      }
      .size-s .affix {
        height: 28px;
        ${S(`body-small`)}
      }
      .disabled .affix {
        color: var(--lustrous-color-state-disabled-label);
      }
      .affix.leading-text {
        padding-inline-start: var(--lustrous-space-s);
      }
      .affix.trailing-text {
        padding-inline-end: var(--lustrous-space-s);
      }
      .has-leading-icon .affix.leading-text,
      .has-trailing-slot .affix.trailing-text {
        padding-inline: 0;
      }

      .control-wrap {
        display: flex;
        flex-grow: 1;
        align-items: center;
        min-width: 0;
        height: 32px;
        padding-inline: var(--lustrous-space-s);
        ${S(`body-medium`)}
      }
      .size-s .control-wrap {
        height: 26px;
        ${S(`body-small`)}
      }
      .control {
        all: unset;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        min-width: 0;
        color: inherit;
        caret-color: var(--lustrous-color-on-surface);
      }
      .error .control {
        caret-color: var(--lustrous-color-error);
      }
      .control::placeholder {
        color: var(--lustrous-color-on-surface-variant);
        opacity: 1;
      }
      .control::-webkit-search-cancel-button {
        display: none;
      }
      .disabled .control,
      .disabled .control::placeholder {
        cursor: not-allowed;
        color: var(--lustrous-color-state-disabled-label);
      }

      .supporting {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--lustrous-space-s);
        color: var(--lustrous-color-on-surface-variant);
        ${S(`body-small`)}
      }
      .message {
        flex-grow: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .message.is-error {
        color: var(--lustrous-color-error);
      }
      .counter {
        flex-shrink: 0;
        margin-inline-start: auto;
        text-align: end;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .counter.over {
        color: var(--lustrous-color-error);
      }

      @media (forced-colors: active) {
        .field,
        .readonly .field {
          border-color: ButtonBorder;
          background-color: Field;
          color: FieldText;
        }
        .root:not(.focused):not(.error):not(.disabled):not(.readonly) .field:hover,
        .focused:not(.disabled):not(.readonly) .field,
        .error:not(.disabled):not(.readonly) .field {
          border-color: Highlight;
        }
        .focused:not(.disabled):not(.readonly) .field,
        .focused.readonly:not(.disabled) .field {
          outline-color: Highlight;
        }
        .disabled .field {
          border-color: GrayText;
          color: GrayText;
        }
        .control {
          caret-color: FieldText;
        }
        .disabled .control,
        .disabled label,
        .disabled .caption {
          color: GrayText;
        }
      }
    `,a(n0),a(M(`border-radius`,Object.fromEntries(Object.keys(nr).map(e=>[e,`border-radius: var(--lustrous-radius-${e});`])),`.field`))]}static get observedAttributes(){return[...super.observedAttributes,`aria-label`,`dir`,...l1]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===`aria-label`||e===`dir`)&&this.requestUpdate(),this.formAria.handleAttributeChange(e)}get isDisabled(){return this.disabled||this.formDisabled}get errorMessage(){return this.error&&this.error!==`true`&&this.error!==`false`?this.error:``}get isError(){return this.error!==null&&this.error!==`false`||this.validationState===`error`}get scrimAxis(){return`x`}connectedCallback(){super.connectedCallback(),this.hasTrailingSlot=!!this.querySelector(`:scope > [slot=trailing]`),this.hasLeadingSlot=!!this.querySelector(`:scope > [slot=leading]`),this.hasCaptionSlot=!!this.querySelector(`:scope > [slot=caption]`),this.scrimObserver&&this.input&&this.scrimObserver.observe(this.input)}disconnectedCallback(){super.disconnectedCallback(),this.scrimObserver?.disconnect(),clearTimeout(this.counterTimer),this.counterTimer=void 0}firstUpdated(e){super.firstUpdated(e),typeof ResizeObserver<`u`&&this.input&&(this.scrimObserver=new ResizeObserver(()=>this.updateOverflow()),this.scrimObserver.observe(this.input))}updateOverflow(){let e=this.input;if(!e)return;let t=this.scrimAxis===`y`,n=t?e.scrollTop:Math.abs(e.scrollLeft),r=t?e.scrollHeight-e.clientHeight:e.scrollWidth-e.clientWidth,i=r>1&&n>1,a=r>1&&r-n>1,o=i&&a?`both`:i?`start`:a?`end`:``;o!==this.scrim&&(this.scrim=o)}get scrimClass(){return this.scrim?`scrim-${this.scrimAxis}-${this.scrim}`:``}onInput(){this.value=this.input.value}onChange(){this.dispatchEvent(new Event(`change`,{bubbles:!0}))}onFocus(){this.focused=!0}onBlur(){this.focused=!1,this.scrimAxis===`x`&&this.input&&(this.input.scrollLeft=0),this.updateOverflow()}onFieldClick(e){if(!this.isDisabled&&this.input){for(let t of e.composedPath()){if(t===this.input||t===e.currentTarget)break;if(t instanceof Element&&t.matches(`button, a, [role="button"], input, textarea, lustrous-button, lustrous-icon-button`))return}this.input.focus()}}syncValidity(){if(!this.internals||!this.input)return;this.internals.setFormValue(this.isDisabled?null:this.value);let e=this.input.validity;this.isDisabled||e.valid?this.internals.setValidity({}):this.internals.setValidity(e,this.input.validationMessage||`Invalid value.`,this.input)}syncLayout(e){return!1}getCounterThreshold(e){return this.maxlength===void 0||this.maxlength<=0?0:e>this.maxlength?3:e===this.maxlength?2:+(e/this.maxlength>=.8)}formatCounterAnnouncement(e){return this.maxlength===void 0?`${e} ${e===1?`character`:`characters`}`:e>this.maxlength?`${e} of ${this.maxlength} characters, ${e-this.maxlength} over limit`:e===this.maxlength?`${e} of ${this.maxlength} characters, limit reached`:`${e} of ${this.maxlength} characters, ${this.maxlength-e} remaining`}scheduleCounterAnnouncement(){let e=this.value.length,t=this.getCounterThreshold(e);clearTimeout(this.counterTimer),this.counterTimer=void 0,t!==this.lastCounterThreshold&&t>0?(this.lastCounterThreshold=t,this.counterAnnouncement=this.formatCounterAnnouncement(e)):(this.lastCounterThreshold=t,this.counterTimer=setTimeout(()=>{this.counterTimer=void 0,this.counterAnnouncement=this.formatCounterAnnouncement(this.value.length)},500))}willUpdate(e){super.willUpdate(e),this.characterCount?this.lastCounterThreshold===-1?this.lastCounterThreshold=this.getCounterThreshold(this.value.length):(e.has(`value`)||e.has(`maxlength`))&&this.scheduleCounterAnnouncement():(clearTimeout(this.counterTimer),this.counterTimer=void 0,this.lastCounterThreshold=-1,this.counterAnnouncement&&=``)}updated(e){super.updated(e),this.syncValidity(),(this.syncLayout(e)||e.has(`value`)||e.has(`placeholder`)||e.has(`size`))&&this.updateOverflow()}formResetCallback(){this.value=this.getAttribute(`value`)??``}formStateRestoreCallback(e){typeof e==`string`&&(this.value=e)}formDisabledCallback(e){this.formDisabled=e}get form(){return this.internals?.form??null}get validity(){return this.internals?.validity}get validationMessage(){return this.internals?.validationMessage??``}checkValidity(){return this.internals?.checkValidity()??!0}reportValidity(){return this.internals?.reportValidity()??!0}select(){this.input?.select()}get controlAriaLabel(){return!this.label&&this.getAttribute(`aria-label`)?this.getAttribute(`aria-label`):void 0}get controlDir(){return this.getAttribute(`dir`)||(this.value?`auto`:void 0)}get hasCaption(){return!!this.caption||this.hasCaptionSlot}describedBy(e=this.errorMessage||this.supportingText){return this.formAria.resolveAriaDescribedBy([this.leadingText?`${this.uid}-leading-text`:void 0,this.trailingText?`${this.uid}-trailing-text`:void 0,this.hasCaption?`${this.uid}-caption`:void 0,e?`${this.uid}-msg`:void 0,this.characterCount?`${this.uid}-counter`:void 0])}renderControl(e){return g`<span class="control-wrap"
      ><input
        part="input"
        class="control ${this.scrimClass}"
        id="input"
        .value=${c1(this.value)}
        type=${this.type}
        dir=${this.controlDir??v}
        placeholder=${this.placeholder||v}
        ?disabled=${this.isDisabled}
        ?required=${this.required}
        ?readonly=${this.readonly}
        maxlength=${P(this.maxlength)}
        minlength=${P(this.minlength)}
        pattern=${P(this.pattern)}
        autocomplete=${P(this.autocomplete)}
        inputmode=${P(this.inputmode)}
        aria-label=${this.controlAriaLabel??v}
        aria-invalid=${this.formAria.resolveAriaInvalid(this.isError)??v}
        aria-busy=${this.validationState===`validating`?`true`:v}
        aria-describedby=${this.describedBy(e)??v}
        @input=${this.onInput}
        @change=${this.onChange}
        @scroll=${this.updateOverflow}
        @focus=${this.onFocus}
        @blur=${this.onBlur}
    /></span>`}rootClasses(){return``}renderTrailing(e){return this.trailingIcon?g`<span part="trailing" class="slot trailing muted" aria-hidden="true">${T(this.trailingIcon,e)}</span>`:this.validationState===`validating`?g`<span part="trailing" class="slot trailing muted" aria-hidden="true"
        ><lustrous-spinner size="xs" ?muted=${this.isDisabled}></lustrous-spinner
      ></span>`:this.validationState===`success`&&!this.isError?g`<span part="trailing" class="slot trailing success" aria-hidden="true">${T(`check`,e)}</span>`:v}render(){let e=this.size===`s`?`xs`:`s`,t=this.errorMessage||this.supportingText,n=this.characterCount?this.value.length:void 0,r=n!==void 0&&this.maxlength!==void 0&&n>this.maxlength,i=this.hasCaption,a=this.hasTrailingSlot?v:this.renderTrailing(e),o=this.hasLeadingSlot||!!this.leadingIcon,s=this.hasTrailingSlot||a!==v;return g`<div class=${[`root`,`size-${this.size}`,this.focused?`focused`:``,this.isError?`error`:``,this.validationState===`success`?`success`:``,this.isDisabled?`disabled`:``,this.readonly?`readonly`:``,o?`has-leading-icon`:``,o||this.leadingText?`has-leading`:``,s?`has-trailing-slot`:``,s||this.trailingText?`has-trailing`:``,this.rootClasses()].join(` `)}>
      <div part="header" class="header" ?hidden=${!this.label&&!i}>
        ${this.label?g`<label part="label" for="input"
              >${this.label}${this.required?g`<span class="required" aria-hidden="true">*</span>`:v}</label
            >`:g`<span></span>`}
        <span part="caption" id="${this.uid}-caption" class="caption" ?hidden=${!i}
          ><slot
            name="caption"
            @slotchange=${e=>this.hasCaptionSlot=e.target.assignedElements().length>0}
            >${this.caption}</slot
          ></span
        >
      </div>
      <div part="field" class="field" @click=${this.onFieldClick}>
        <span
          part="leading"
          class="slot leading ${this.hasLeadingSlot?``:`muted`}"
          ?hidden=${!o}
          aria-hidden=${this.hasLeadingSlot?v:`true`}
          ><slot
            name="leading"
            @slotchange=${e=>this.hasLeadingSlot=e.target.assignedElements().length>0}
            >${this.leadingIcon?T(this.leadingIcon,e):v}</slot
          ></span
        >
        ${this.leadingText?g`<span id="${this.uid}-leading-text" class="affix leading-text">${this.leadingText}</span>`:v}
        ${this.renderControl(t)}
        ${this.trailingText?g`<span id="${this.uid}-trailing-text" class="affix trailing-text">${this.trailingText}</span>`:v}
        ${a}
        <span class="slot trailing action" ?hidden=${!this.hasTrailingSlot}
          ><slot
            name="trailing"
            @slotchange=${e=>this.hasTrailingSlot=e.target.assignedElements().length>0}
          ></slot
        ></span>
      </div>
      ${t||n!==void 0?g`<div part="supporting" class="supporting">
            ${t?g`<span
                  id="${this.uid}-msg"
                  class="message ${this.errorMessage?`is-error`:``}"
                  role=${this.errorMessage?`alert`:v}
                  >${t}</span
                >`:g`<span></span>`}
            ${n===void 0?v:g`<span part="counter" id="${this.uid}-counter" class="counter ${r?`over`:``}"
                  >${this.maxlength===void 0?n:`${n}/${this.maxlength}`}</span
                >`}
          </div>`:v}
      ${this.characterCount?g`<span class="sr-only" role="status" aria-live="polite" aria-atomic="true">${this.counterAnnouncement}</span>`:v}
      ${this.formAria.renderMirroredDescription()}
    </div>`}};Z([k()],Q.prototype,`label`,void 0),Z([k()],Q.prototype,`caption`,void 0),Z([k()],Q.prototype,`value`,void 0),Z([k()],Q.prototype,`type`,void 0),Z([k({reflect:!0})],Q.prototype,`size`,void 0),Z([k({reflect:!0,attribute:`border-radius`})],Q.prototype,`borderRadius`,void 0),Z([k()],Q.prototype,`placeholder`,void 0),Z([k({attribute:`supporting-text`})],Q.prototype,`supportingText`,void 0),Z([k()],Q.prototype,`error`,void 0),Z([k({reflect:!0,attribute:`validation-state`})],Q.prototype,`validationState`,void 0),Z([k({reflect:!0,attribute:`leading-icon`})],Q.prototype,`leadingIcon`,void 0),Z([k({reflect:!0,attribute:`trailing-icon`})],Q.prototype,`trailingIcon`,void 0),Z([k({attribute:`leading-text`})],Q.prototype,`leadingText`,void 0),Z([k({attribute:`trailing-text`})],Q.prototype,`trailingText`,void 0),Z([k({type:Boolean,attribute:`character-count`})],Q.prototype,`characterCount`,void 0),Z([k({type:Boolean,reflect:!0})],Q.prototype,`disabled`,void 0),Z([k({type:Boolean,reflect:!0})],Q.prototype,`required`,void 0),Z([k({type:Boolean,reflect:!0})],Q.prototype,`readonly`,void 0),Z([k({reflect:!0})],Q.prototype,`name`,void 0),Z([k({type:Number})],Q.prototype,`maxlength`,void 0),Z([k({type:Number})],Q.prototype,`minlength`,void 0),Z([k()],Q.prototype,`pattern`,void 0),Z([k()],Q.prototype,`autocomplete`,void 0),Z([k()],Q.prototype,`inputmode`,void 0),Z([A()],Q.prototype,`focused`,void 0),Z([A()],Q.prototype,`hasTrailingSlot`,void 0),Z([A()],Q.prototype,`hasLeadingSlot`,void 0),Z([A()],Q.prototype,`hasCaptionSlot`,void 0),Z([A()],Q.prototype,`formDisabled`,void 0),Z([A()],Q.prototype,`scrim`,void 0),Z([A()],Q.prototype,`counterAnnouncement`,void 0),Z([eu(`.control`)],Q.prototype,`input`,void 0),Q=Z([O(`lustrous-text-input`)],Q);var r0=`progress.md`,i0=new Set([`list_documents`,`read_document`]),a0=new Set([`update_skill_map`,`record_session_checkpoint`]),o0=new Set([`create_document`,`edit_document`]);function s0(e){return typeof e==`object`&&e&&!Array.isArray(e)?e:null}function c0(e){if(typeof e!=`string`)return;let t=e.trim();if(t)return t.replace(/\\/g,`/`).replace(/^(\.\/)+/,``)||void 0}function l0(){return{needsState:!1,needsDocs:!1,reloadSelectedDoc:!1}}function u0(e){return e.needsState||e.needsDocs||e.reloadSelectedDoc}function d0(e,t){return{needsState:e.needsState||t.needsState,needsDocs:e.needsDocs||t.needsDocs,reloadSelectedDoc:e.reloadSelectedDoc||t.reloadSelectedDoc}}function f0(e,t){let n=typeof e.name==`string`?e.name.trim():``;if(i0.has(n))return l0();if(a0.has(n))return{needsState:!0,needsDocs:!t.docs.some(e=>e.path===r0),reloadSelectedDoc:t.selectedDoc===r0};if(o0.has(n)){let n=function(e){return c0(s0(e.result)?.path)||c0(s0(e.args)?.path)||c0(e.path)}(e),r=t.selectedDoc!==``&&t.docs.some(e=>e.path===t.selectedDoc);return{needsState:!1,needsDocs:!0,reloadSelectedDoc:!n||n===t.selectedDoc||!r}}return{needsState:!0,needsDocs:!0,reloadSelectedDoc:!0}}function p0(e){return!e||typeof e!=`object`?!1:e.name===`AbortError`}var m0=class{constructor(e,t=30){this.pending=l0(),this.timer=null,this.onFlush=e,this.delayMs=t}schedule(e){u0(e)&&(this.pending=d0(this.pending,e),this.timer===null&&(this.timer=setTimeout(()=>{this.flushNow()},this.delayMs)))}flushNow(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null);let e=this.pending;this.pending=l0(),u0(e)&&this.onFlush(e)}cancel(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null),this.pending=l0()}},h0=class{constructor(){this.controller=null,this.seq=0}begin(){this.controller&&this.controller.abort(),this.seq+=1;let e=new AbortController;return this.controller=e,{seq:this.seq,controller:e,signal:e.signal}}isCurrent(e,t){return e===this.seq&&!t.aborted}finish(e){this.controller===e&&(this.controller=null)}abort(){this.seq+=1,this.controller&&=(this.controller.abort(),null)}};function g0(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var _0=`socratic.tutor.theme`,ev=[{label:`Show progress`,icon:`trendingUp`,command:`show progress`},{label:`Harder`,icon:`arrowUpward`,command:`harder`},{label:`Easier`,icon:`arrowDownward`,command:`easier`},{label:`Save checkpoint`,icon:`bookmark`,command:`save state`}],$=class extends j{constructor(...e){super(...e),this.live=new ml(this,{mode:`audio`}),this.info=null,this.topicState=null,this.docs=[],this.selectedDoc=`concepts.md`,this.selectedDocContent=``,this.promptDraft=``,this.warningMessage=``,this.announcement=``,this.announcementSeq=0,this.theme=`system`,this.lastTranscriptKey=``,this.stateGuard=new h0,this.docsGuard=new h0,this.docGuard=new h0,this.toolRefreshCoalescer=new m0(e=>{this.executeRefreshPlan(e)}),this.handleWarning=e=>{let t=String(e.detail??``);t&&(this.warningMessage=t,this.announce(t))}}static{this.styles=[C,na,o`
      :host {
        display: block;
        min-height: 100vh;
      }

      .shell {
        max-width: 1240px;
        margin-inline: auto;
        padding: var(--lustrous-space-l);
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-l);
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: var(--lustrous-space-m);
      }

      .cluster {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: var(--lustrous-space-s);
      }

      .grid {
        display: grid;
        grid-template-columns: minmax(0, 1.35fr) minmax(320px, 1fr);
        gap: var(--lustrous-space-l);
        align-items: start;
      }

      .card {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-m);
        padding: var(--lustrous-space-l);
        border: 1px solid var(--lustrous-color-outline-variant);
        border-radius: var(--lustrous-radius-xl);
        background-color: var(--lustrous-color-surface-bright);
        box-shadow: var(--lustrous-elevation-level1);
      }

      .sidebar {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-m);
      }

      .transcript-pane {
        height: 420px;
      }

      .transcript-list {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-s);
      }

      .turn {
        max-width: 88%;
        align-self: flex-start;
        overflow-wrap: anywhere;
      }

      .turn.user {
        align-self: flex-end;
      }

      .turn.tool {
        max-width: 100%;
        align-self: stretch;
      }

      .turn-tool-text {
        font-family: var(--lustrous-font-code);
        ${S(`body-small`)}
        white-space: pre-wrap;
      }

      .prompt-form {
        display: flex;
        align-items: flex-end;
        gap: var(--lustrous-space-s);
      }

      .prompt-field {
        flex: 1 1 auto;
        min-width: 0;
      }

      .skill-row {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-xs);
        padding: var(--lustrous-space-s);
        border: 1px solid var(--lustrous-color-outline-variant);
        border-radius: var(--lustrous-radius-m);
      }

      .doc-chips {
        display: flex;
        flex-wrap: wrap;
        gap: var(--lustrous-space-xs);
      }

      .doc-chip {
        display: inline-flex;
        align-items: center;
        gap: var(--lustrous-space-xs);
        padding: var(--lustrous-space-xs) var(--lustrous-space-s);
        border: 1px solid var(--lustrous-color-outline-variant);
        border-radius: var(--lustrous-radius-full);
        background-color: var(--lustrous-color-surface);
        color: var(--lustrous-color-on-surface);
        cursor: pointer;
        ${S(`body-small`)}
      }

      .doc-chip.selected {
        border-color: var(--lustrous-color-primary);
        background-color: var(--lustrous-color-accent-container);
        color: var(--lustrous-color-on-accent-container);
      }

      .doc-preview {
        margin: 0;
        padding: var(--lustrous-space-s);
        max-height: 240px;
        font-family: var(--lustrous-font-code);
        ${S(`body-small`)}
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      @media (max-width: 959.98px) {
        .grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }

      @media (forced-colors: active) {
        .card,
        .skill-row,
        .doc-chip {
          border-color: CanvasText;
        }
      }
    `]}connectedCallback(){super.connectedCallback(),this.theme=_i(_0,`system`),gi(this.theme,{storageKey:_0}),this.live.session.addEventListener(`warning`,this.handleWarning),this.bootstrap()}disconnectedCallback(){this.toolRefreshCoalescer.cancel(),this.stateGuard.abort(),this.docsGuard.abort(),this.docGuard.abort(),this.live.session.removeEventListener(`warning`,this.handleWarning),super.disconnectedCallback()}updated(){let e=this.live.transcript,t=`${e.length}:${e.at(-1)?.text.length??0}`;if(t!==this.lastTranscriptKey){this.lastTranscriptKey=t;let e=this.renderRoot.querySelector(`.transcript-pane`)?.scrollElement;e&&(e.scrollTop=e.scrollHeight)}}announce(e){e.trim()&&(this.announcement=e,this.announcementSeq+=1)}async bootstrap(){try{let e=await fetch(`/api/info`);e.ok&&(this.info=await e.json())}catch{}await this.refreshSidebar()}async refreshSidebar(){this.toolRefreshCoalescer.cancel(),await Promise.all([this.refreshState(),this.refreshDocs({reloadSelected:!0})])}async executeRefreshPlan(e){let t=[];e.needsState&&t.push(this.refreshState()),e.needsDocs?t.push(this.refreshDocs({reloadSelected:e.reloadSelectedDoc})):e.reloadSelectedDoc&&this.selectedDoc&&t.push(this.loadDoc(this.selectedDoc)),t.length>0&&await Promise.all(t)}async refreshState(){let{seq:e,controller:t,signal:n}=this.stateGuard.begin();try{let t=await fetch(`/api/state`,{signal:n});if(!t.ok||!this.stateGuard.isCurrent(e,n))return;let r=await t.json();if(!this.stateGuard.isCurrent(e,n))return;this.topicState=r}catch(e){if(n.aborted||p0(e))return}finally{this.stateGuard.finish(t)}}async refreshDocs(e){let t=e?.reloadSelected??!0,{seq:n,controller:r,signal:i}=this.docsGuard.begin(),a=``;try{let e=await fetch(`/api/docs`,{signal:i});if(!e.ok||!this.docsGuard.isCurrent(n,i))return;let r=await e.json();if(!this.docsGuard.isCurrent(n,i))return;this.docs=r;let o=this.selectedDoc!==``&&r.some(e=>e.path===this.selectedDoc),s=o?this.selectedDoc:r[0]?.path??``;s&&(t||!o)&&(a=s)}catch(e){if(i.aborted||p0(e))return}finally{this.docsGuard.finish(r)}a&&this.docsGuard.isCurrent(n,i)&&await this.loadDoc(a)}async loadDoc(e){this.selectedDoc=e;let{seq:t,controller:n,signal:r}=this.docGuard.begin();try{let n=await fetch(`/api/doc?path=${encodeURIComponent(e)}`,{signal:r});if(!n.ok||!this.docGuard.isCurrent(t,r))return;let i=await n.json();if(!this.docGuard.isCurrent(t,r))return;this.selectedDocContent=i.content}catch(n){if(r.aborted||p0(n)||!this.docGuard.isCurrent(t,r))return;this.selectedDocContent=`Unable to load ${e}`}finally{this.docGuard.finish(n)}}async connectTutor(){this.warningMessage=``,this.announce(`Connecting to Socratic tutor.`),await this.live.connect({mode:`audio`,endpoint:`/ws/live`,sessionResumption:!0,autoStartMic:!0,onToolCall:e=>{let t=typeof e.name==`string`?e.name:``;t&&this.announce(`Tool completed: ${t.replace(/_/g,` `)}.`);let n=f0(e,{docs:this.docs,selectedDoc:this.selectedDoc});u0(n)&&this.toolRefreshCoalescer.schedule(n)},onDisconnected:()=>{this.announce(`Tutor session ended.`),this.refreshSidebar()}})}endSession(){this.live.isConnected&&(this.announce(`Wrapping up session and saving progress.`),this.live.terminate())}sendPrompt(){let e=this.promptDraft.trim();e&&this.live.sendText(e)&&(this.promptDraft=``)}handleQuickCommand(e){let t=ev[e.detail.index];t&&(this.live.sendText(t.command),this.announce(`Sent command: ${t.label}.`))}handleThemeChange(e){let t=e.detail.value;(t===`system`||t===`light`||t===`dark`)&&(this.theme=t,gi(t,{storageKey:_0}))}render(){let e=this.live.isConnected&&!this.live.isTerminating,t=this.live.isConnected||this.live.isTerminating,n=this.topicState?.skillMap?.subskills??[],r=this.topicState?.skillMap?.overall??0,i=this.topicState?.sessions??[];return g`
      <lustrous-live-region
        region-role="status"
        .message=${this.announcement}
        .announcementKey=${String(this.announcementSeq)}
        clear-after-ms="5000"
        @lustrous-clear=${()=>{this.announcement=``}}
      ></lustrous-live-region>

      <div class="shell">
        <header class="header">
          <div class="cluster">
            <lustrous-icon name="psychology" size="m" tone="primary"></lustrous-icon>
            <lustrous-text variant="headline-medium" heading="1">
              Socratic Live Tutor
            </lustrous-text>
            <lustrous-badge tone="cobalt" icon="autoAwesome">
              ${this.info?.model||`gemini-live-1`}
            </lustrous-badge>
            <lustrous-badge tone="default" icon="tts">
              ${this.info?.voice||`Fola`}
            </lustrous-badge>
            <lustrous-badge tone=${e?`positive`:`default`}>
              ${this.live.status}
            </lustrous-badge>
          </div>

          <lustrous-segmented-control
            label="Color theme"
            size="s"
            .options=${[{value:`system`,label:`System`,icon:`contrast`},{value:`light`,label:`Light`,icon:`lightMode`},{value:`dark`,label:`Dark`,icon:`darkMode`}]}
            .value=${this.theme}
            @lustrous-change=${this.handleThemeChange}
          ></lustrous-segmented-control>
        </header>

        <main class="grid">
          <section class="card" aria-label="Live conversation">
            <lustrous-flex align="center" justify="space-between" gap="s" wrap="wrap">
              <lustrous-text variant="headline-small" heading="2">
                Live Conversation
              </lustrous-text>
              <lustrous-badge tone="accent" icon="folder">
                ${this.info?.topic||`ontologies`}
              </lustrous-badge>
            </lustrous-flex>

            <lustrous-flex gap="s" wrap="wrap">
              <lustrous-button
                variant="accent"
                icon="play"
                ?disabled=${t}
                @click=${()=>void this.connectTutor()}
              >
                Connect Tutor
              </lustrous-button>
              <lustrous-button
                variant="outline"
                icon=${this.live.isRecording?`mic`:`micOff`}
                ?disabled=${!e}
                @click=${()=>void this.live.toggleMic()}
              >
                ${this.live.isRecording?`Mute Mic`:`Unmute Mic`}
              </lustrous-button>
              <lustrous-button
                variant="outline"
                icon="stop"
                ?disabled=${!e}
                @click=${()=>this.endSession()}
              >
                End Session
              </lustrous-button>
            </lustrous-flex>

            ${this.warningMessage?g`
                  <lustrous-banner
                    variant="warning"
                    icon="warning"
                    dismissible
                    description=${this.warningMessage}
                    @lustrous-close-request=${()=>{this.warningMessage=``}}
                  ></lustrous-banner>
                `:v}

            <lustrous-scrollable-box
              class="transcript-pane"
              scrim="both"
              label="Conversation transcript"
              background="surface-dim"
              border
              border-radius="l"
              padding="m"
            >
              <div
                class="transcript-list"
                role="log"
                aria-label="Conversation transcript"
                aria-relevant="additions text"
              >
                ${this.live.transcript.length===0?g`
                      <lustrous-text variant="body-small" muted>
                        Click <strong>Connect Tutor</strong> to start a live Socratic voice session
                        grounded in your starter notes.
                      </lustrous-text>
                    `:this.live.transcript.map(e=>{let t=e.text.trimStart(),n=e.type===`user`?`primary-container`:e.type===`tool`?`code`:`surface-container`;return g`
                        <lustrous-box
                          class="turn ${e.type}"
                          padding="s"
                          padding-inline="m"
                          border-radius="m"
                          background=${n}
                          ?border=${e.type===`tool`}
                        >${e.type===`tool`?g`<span class="turn-tool-text">${t}</span>`:g`<lustrous-text variant="body-medium" wrap="pre-wrap" block>${t}</lustrous-text>`}</lustrous-box>
                      `})}
              </div>
            </lustrous-scrollable-box>

            <form
              class="prompt-form"
              @submit=${e=>{e.preventDefault(),this.sendPrompt()}}
            >
              <div class="prompt-field">
                <lustrous-text-input
                  size="s"
                  aria-label="Message to tutor"
                  placeholder="Speak or type (e.g. 'Quiz me on OWL vs SHACL')"
                  .value=${this.promptDraft}
                  ?disabled=${!e}
                  @input=${e=>{this.promptDraft=e.currentTarget.value}}
                ></lustrous-text-input>
              </div>
              <lustrous-button
                type="submit"
                variant="accent"
                size="s"
                icon="send"
                ?disabled=${!e||!this.promptDraft.trim()}
              >
                Send
              </lustrous-button>
            </form>

            ${e?g`
                  <lustrous-elicitation
                    variant="multiple"
                    heading="Quick Socratic commands"
                    .items=${ev}
                    @lustrous-select=${this.handleQuickCommand}
                  ></lustrous-elicitation>
                `:v}
          </section>

          <aside class="sidebar" aria-label="Skill map and documents">
            <lustrous-collapsible-card
              heading="Skill Map"
              icon="trendingUp"
              badge="${r}%"
              badge-tone="cobalt"
              open
            >
              <lustrous-flex direction="column" gap="s">
                ${n.length===0?g`
                      <lustrous-text variant="body-small" muted>
                        Run a short diagnostic with your tutor to populate your 0–5 skill map.
                      </lustrous-text>
                    `:n.map(e=>g`
                        <div class="skill-row">
                          <lustrous-flex align="center" justify="space-between" gap="xs">
                            <lustrous-text variant="body-small-emphasized">${e.name}</lustrous-text>
                            <lustrous-flex align="center" gap="xs">
                              ${e.focus?g`<lustrous-badge tone="accent" icon="star" size="s">Focus</lustrous-badge>`:v}
                              <lustrous-badge tone="default" size="s">${e.level}/5</lustrous-badge>
                            </lustrous-flex>
                          </lustrous-flex>
                          <lustrous-progress-bar
                            .value=${e.level*20}
                            label="${e.name} mastery"
                          ></lustrous-progress-bar>
                        </div>
                      `)}
                ${i.length>0?g`
                      <lustrous-text variant="caption" muted>
                        Last checkpoint: ${i[i.length-1].summary}
                      </lustrous-text>
                    `:v}
              </lustrous-flex>
            </lustrous-collapsible-card>

            <lustrous-collapsible-card
              heading="Workspace Documents"
              icon="docs"
              badge="${this.docs.length}"
              badge-tone="default"
              open
            >
              <lustrous-icon-button
                slot="actions"
                icon="refresh"
                size="s"
                variant="on-surface-variant"
                aria-label="Refresh workspace documents"
                @click=${()=>void this.refreshDocs()}
              ></lustrous-icon-button>

              <lustrous-flex direction="column" gap="s">
                <div class="doc-chips" role="group" aria-label="Topic documents">
                  ${this.docs.map(e=>g`
                      <button
                        type="button"
                        class="doc-chip focus-ring ${e.path===this.selectedDoc?`selected`:``}"
                        aria-pressed=${e.path===this.selectedDoc?`true`:`false`}
                        @click=${()=>void this.loadDoc(e.path)}
                      >
                        <lustrous-icon name="note" size="xs"></lustrous-icon>
                        <span>${e.path}</span>
                      </button>
                    `)}
                </div>

                ${this.selectedDoc?g`
                      <lustrous-scrollable-box
                        label="Document preview"
                        background="surface-dim"
                        border
                        border-radius="m"
                      >
                        <pre class="doc-preview">${this.selectedDocContent}</pre>
                      </lustrous-scrollable-box>
                    `:v}
              </lustrous-flex>
            </lustrous-collapsible-card>
          </aside>
        </main>
      </div>
    `}};g0([A()],$.prototype,`info`,void 0),g0([A()],$.prototype,`topicState`,void 0),g0([A()],$.prototype,`docs`,void 0),g0([A()],$.prototype,`selectedDoc`,void 0),g0([A()],$.prototype,`selectedDocContent`,void 0),g0([A()],$.prototype,`promptDraft`,void 0),g0([A()],$.prototype,`warningMessage`,void 0),g0([A()],$.prototype,`announcement`,void 0),g0([A()],$.prototype,`announcementSeq`,void 0),g0([A()],$.prototype,`theme`,void 0),$=g0([O(`tutor-app`)],$);