import{n as b,r as e,t as ti}from"./index-DgpemdAN.js";var ni=Symbol.for(`yaml.alias`),i=Symbol.for(`yaml.document`),a=Symbol.for(`yaml.map`),o=Symbol.for(`yaml.pair`),s=Symbol.for(`yaml.scalar`),c=Symbol.for(`yaml.seq`),l=Symbol.for(`yaml.node.type`),u=e=>!!e&&typeof e==`object`&&e[l]===ni,d=e=>!!e&&typeof e==`object`&&e[l]===i,f=e=>!!e&&typeof e==`object`&&e[l]===a,p=e=>!!e&&typeof e==`object`&&e[l]===o,m=e=>!!e&&typeof e==`object`&&e[l]===s,h=e=>!!e&&typeof e==`object`&&e[l]===c;function g(e){if(e&&typeof e==`object`)switch(e[l]){case a:case c:return!0}return!1}function _(e){if(e&&typeof e==`object`)switch(e[l]){case ni:case a:case s:case c:return!0}return!1}var v=e=>(m(e)||g(e))&&!!e.anchor,y=Symbol(`break visit`),t=Symbol(`skip children`),x=Symbol(`remove node`);function S(e,t){let n=E(t);d(e)?C(null,e.contents,n,Object.freeze([e]))===x&&(e.contents=null):C(null,e,n,Object.freeze([]))}function C(e,t,n,r){let i=ee(e,t,n,r);if(_(i)||p(i))return te(e,r,i),C(e,i,n,r);if(typeof i!=`symbol`){if(g(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=C(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===y)return y;else i===x&&(t.items.splice(e,1),--e)}}else if(p(t)){r=Object.freeze(r.concat(t));let e=C(`key`,t.key,n,r);if(e===y)return y;e===x&&(t.key=null);let i=C(`value`,t.value,n,r);if(i===y)return y;i===x&&(t.value=null)}}return i}async function w(e,t){let n=E(t);d(e)?await T(null,e.contents,n,Object.freeze([e]))===x&&(e.contents=null):await T(null,e,n,Object.freeze([]))}S.BREAK=y,S.SKIP=t,S.REMOVE=x,w.BREAK=y,w.SKIP=t,w.REMOVE=x;async function T(e,t,n,r){let i=await ee(e,t,n,r);if(_(i)||p(i))return te(e,r,i),T(e,i,n,r);if(typeof i!=`symbol`){if(g(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=await T(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===y)return y;else i===x&&(t.items.splice(e,1),--e)}}else if(p(t)){r=Object.freeze(r.concat(t));let e=await T(`key`,t.key,n,r);if(e===y)return y;e===x&&(t.key=null);let i=await T(`value`,t.value,n,r);if(i===y)return y;i===x&&(t.value=null)}}return i}function E(e){return typeof e==`object`&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function ee(e,t,n,r){if(typeof n==`function`)return n(e,t,r);if(f(t))return n.Map?.(e,t,r);if(h(t))return n.Seq?.(e,t,r);if(p(t))return n.Pair?.(e,t,r);if(m(t))return n.Scalar?.(e,t,r);if(u(t))return n.Alias?.(e,t,r)}function te(e,t,n){let r=t[t.length-1];if(g(r))r.items[e]=n;else if(p(r))e===`key`?r.key=n:r.value=n;else if(d(r))r.contents=n;else{let e=u(r)?`alias`:`scalar`;throw Error(`Cannot replace node with ${e} parent`)}}var ne={"!":`%21`,",":`%2C`,"[":`%5B`,"]":`%5D`,"{":`%7B`,"}":`%7D`},re=e=>e.replace(/[!,[\]{}]/g,e=>ne[e]),D=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case`1.1`:this.atNextDocument=!0;break;case`1.2`:this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:`1.2`},this.tags=Object.assign({},e.defaultTags)}return t}add(t,n){this.atNextDocument&&=(this.yaml={explicit:e.defaultYaml.explicit,version:`1.1`},this.tags=Object.assign({},e.defaultTags),!1);let r=t.trim().split(/[ \t]+/),i=r.shift();switch(i){case`%TAG`:{if(r.length!==2&&(n(0,`%TAG directive should contain exactly two parts`),r.length<2))return!1;let[e,t]=r;return this.tags[e]=t,!0}case`%YAML`:{if(this.yaml.explicit=!0,r.length!==1)return n(0,`%YAML directive should contain exactly one part`),!1;let[e]=r;if(e===`1.1`||e===`1.2`)return this.yaml.version=e,!0;{let t=/^\d+\.\d+$/.test(e);return n(6,`Unsupported YAML version ${e}`,t),!1}}default:return n(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e===`!`)return`!`;if(e[0]!==`!`)return t(`Not a valid tag: ${e}`),null;if(e[1]===`<`){let n=e.slice(2,-1);return n===`!`||n===`!!`?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==`>`&&t(`Verbatim tags must end with a >`),n)}let[,n,r]=e.match(/^(.*!)([^!]*)$/s);r||t(`The ${e} tag has no suffix`);let i=this.tags[n];if(i)try{return i+decodeURIComponent(r)}catch(e){return t(String(e)),null}return n===`!`?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(let[t,n]of Object.entries(this.tags))if(e.startsWith(n))return t+re(e.substring(n.length));return e[0]===`!`?e:`!<${e}>`}toString(e){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||`1.2`}`]:[],n=Object.entries(this.tags),r;if(e&&n.length>0&&_(e.contents)){let t={};S(e.contents,(e,n)=>{_(n)&&n.tag&&(t[n.tag]=!0)}),r=Object.keys(t)}else r=[];for(let[i,a]of n)i===`!!`&&a===`tag:yaml.org,2002:`||e&&!r.some(e=>e.startsWith(a))||t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};D.defaultYaml={explicit:!1,version:`1.2`},D.defaultTags={"!!":`tag:yaml.org,2002:`};function ie(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw Error(t)}return!0}function ae(e){let t=new Set;return S(e,{Value(e,n){n.anchor&&t.add(n.anchor)}}),t}function oe(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function O(e,t,n,r){if(r&&typeof r==`object`){if(Array.isArray(r))for(let t=0,n=r.length;t<n;++t){let n=r[t],i=O(e,r,String(t),n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}else if(r instanceof Map)for(let t of Array.from(r.keys())){let n=r.get(t),i=O(e,r,t,n);i===void 0?r.delete(t):i!==n&&r.set(t,i)}else if(r instanceof Set)for(let t of Array.from(r)){let n=O(e,r,t,t);n===void 0?r.delete(t):n!==t&&(r.delete(t),r.add(n))}else for(let[t,n]of Object.entries(r)){let i=O(e,r,t,n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}}return e.call(t,n,r)}function k(e,t,n){if(Array.isArray(e))return e.map((e,t)=>k(e,String(t),n));if(e&&typeof e.toJSON==`function`){if(!n||!v(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=e=>{r.res=e,delete n.onCreate};let i=e.toJSON(t,n);return n.onCreate&&n.onCreate(i),i}return typeof e==`bigint`&&!n?.keep?Number(e):e}var se=class{constructor(e){Object.defineProperty(this,l,{value:e})}clone(){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:n,onAnchor:r,reviver:i}={}){if(!d(e))throw TypeError(`A document argument is required`);let a={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof n==`number`?n:100},o=k(this,``,a);if(typeof r==`function`)for(let{count:e,res:t}of a.anchors.values())r(t,e);return typeof i==`function`?O(i,{"":o},``,o):o}},ce=class extends se{constructor(e){super(ni),this.source=e,Object.defineProperty(this,"tag",{set(){throw Error(`Alias nodes cannot have tags`)}})}resolve(e,t){if(t?.maxAliasCount===0)throw ReferenceError(`Alias resolution is disabled`);let n,r;t?.aliasResolveCache?n=t.aliasResolveCache:(n=[],S(e,{Node:(e,t)=>{(u(t)||v(t))&&n.push(t)}}),t&&(t.aliasResolveCache=n));for(let e of n){if(e===this)break;e.anchor===this.source&&(r=e)}if(r&&t){let{anchors:e,doc:n,maxAliasCount:i}=t,a=e.get(r);if((a||=(k(r,null,t),e.get(r)))?.res===void 0)throw ReferenceError(`This should not happen: Alias anchor was not resolved?`);if(i>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=le(n,r,e)),a.count*a.aliasCount>i))throw ReferenceError(`Excessive alias count indicates a resource exhaustion attack`)}return r}toJSON(e,t){if(!t)return{source:this.source};let n=this.resolve(t.doc,t);if(!n){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw ReferenceError(e)}return t.anchors.get(n).res}toString(e,t,n){let r=`*${this.source}`;if(e){if(ie(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw Error(e)}if(e.implicitKey)return`${r} `}return r}};function le(e,t,n){if(u(t)){let r=t.resolve(e),i=n&&r&&n.get(r);return i?i.count*i.aliasCount:0}if(g(t)){let r=0;for(let i of t.items){let t=le(e,i,n);t>r&&(r=t)}return r}if(p(t)){let r=le(e,t.key,n),i=le(e,t.value,n);return Math.max(r,i)}return 1}var ue=e=>!e||typeof e!=`function`&&typeof e!=`object`,A=class extends se{constructor(e){super(s),this.value=e}toJSON(e,t){return t?.keep?this.value:k(this.value,e,t)}toString(){return String(this.value)}};A.BLOCK_FOLDED=`BLOCK_FOLDED`,A.BLOCK_LITERAL=`BLOCK_LITERAL`,A.PLAIN=`PLAIN`,A.QUOTE_DOUBLE=`QUOTE_DOUBLE`,A.QUOTE_SINGLE=`QUOTE_SINGLE`;var de=`tag:yaml.org,2002:`;function j(e,t,n){if(d(e)&&(e=e.contents),_(e))return e;if(p(e)){let t=n.schema[a].createNode?.(n.schema,null,n);return t.items.push(e),t}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<`u`&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:i,onTagObj:o,schema:s,sourceObjects:l}=n,u;if(r&&e&&typeof e==`object`){if(u=l.get(e))return u.anchor??(u.anchor=i(e)),new ce(u.anchor);u={anchor:null,node:null},l.set(e,u)}t?.startsWith(`!!`)&&(t=de+t.slice(2));let f=function(e,t,n){if(t){let e=n.filter(e=>e.tag===t),r=e.find(e=>!e.format)??e[0];if(!r)throw Error(`Tag ${t} not found`);return r}return n.find(t=>t.identify?.(e)&&!t.format)}(e,t,s.tags);if(!f){if(e&&typeof e.toJSON==`function`&&(e=e.toJSON()),!e||typeof e!=`object`){let t=new A(e);return u&&(u.node=t),t}f=e instanceof Map?s[a]:Symbol.iterator in Object(e)?s[c]:s[a]}o&&(o(f),delete n.onTagObj);let m=f?.createNode?f.createNode(n.schema,e,n):typeof f?.nodeClass?.from==`function`?f.nodeClass.from(n.schema,e,n):new A(e);return t?m.tag=t:f.default||(m.tag=f.tag),u&&(u.node=m),m}function et(e,t,n){let r=n;for(let e=t.length-1;e>=0;--e){let n=t[e];if(typeof n==`number`&&Number.isInteger(n)&&n>=0){let e=[];e[n]=r,r=e}else r=new Map([[n,r]])}return j(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw Error(`This should not happen, please report a bug.`)},schema:e,sourceObjects:new Map})}var tt=e=>e==null||typeof e==`object`&&!!e[Symbol.iterator]().next().done,nt=class extends se{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(t=>_(t)||p(t)?t.clone(e):t),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(tt(e))this.add(t);else{let[n,...r]=e,i=this.get(n,!0);if(g(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(n,et(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}deleteIn(e){let[t,...n]=e;if(n.length===0)return this.delete(t);let r=this.get(t,!0);if(g(r))return r.deleteIn(n);throw Error(`Expected YAML collection at ${t}. Remaining path: ${n}`)}getIn(e,t){let[n,...r]=e,i=this.get(n,!0);return r.length===0?!t&&m(i)?i.value:i:g(i)?i.getIn(r,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!p(t))return!1;let n=t.value;return n==null||e&&m(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(e){let[t,...n]=e;if(n.length===0)return this.has(t);let r=this.get(t,!0);return g(r)?r.hasIn(n):!1}setIn(e,t){let[n,...r]=e;if(r.length===0)this.set(n,t);else{let e=this.get(n,!0);if(g(e))e.setIn(r,t);else if(e===void 0&&this.schema)this.set(n,et(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}},rt=e=>e.replace(/^(?!$)(?: $)?/gm,`#`);function M(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var N=(e,t,n)=>e.endsWith(`
`)?M(n,t):n.includes(`
`)?`
`+M(n,t):(e.endsWith(` `)?``:` `)+n,it=`flow`,at=`block`,ot=`quoted`;function st(e,t,n=`flow`,{indentAtStart:r,lineWidth:i=80,minContentWidth:a=20,onFold:o,onOverflow:s}={}){if(!i||i<0)return e;i<a&&(a=0);let c=Math.max(1+a,1+i-t.length);if(e.length<=c)return e;let l=[],u={},d=i-t.length;typeof r==`number`&&(r>i-Math.max(2,a)?l.push(0):d=i-r);let f,p,m=!1,h=-1,g=-1,_=-1;n===`block`&&(h=ct(e,h,t.length))!==-1&&(d=h+c);for(let r;r=e[h+=1];){if(n===`quoted`&&r===`\\`){switch(g=h,e[h+1]){case`x`:h+=3;break;case`u`:h+=5;break;case`U`:h+=9;break;default:h+=1}_=h}if(r===`
`)n===`block`&&(h=ct(e,h,t.length)),d=h+t.length+c,f=void 0;else{if(r===` `&&p&&p!==` `&&p!==`
`&&p!==`	`){let t=e[h+1];t&&t!==` `&&t!==`
`&&t!==`	`&&(f=h)}if(h>=d){if(f)l.push(f),d=f+c,f=void 0;else if(n===`quoted`){for(;p===` `||p===`	`;)p=r,r=e[h+=1],m=!0;let t=h>_+1?h-2:g-1;if(u[t])return e;l.push(t),u[t]=!0,d=t+c,f=void 0}else m=!0}}p=r}if(m&&s&&s(),l.length===0)return e;o&&o();let v=e.slice(0,l[0]);for(let r=0;r<l.length;++r){let i=l[r],a=l[r+1]||e.length;i===0?v=`
${t}${e.slice(0,a)}`:(n===`quoted`&&u[i]&&(v+=`${e[i]}\\`),v+=`
${t}${e.slice(i+1,a)}`)}return v}function ct(e,t,n){let r=t,i=t+1,a=e[i];for(;a===` `||a===`	`;)if(t<i+n)a=e[++t];else{do a=e[++t];while(a&&a!==`
`);r=t,i=t+1,a=e[i]}return r}var lt=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),ut=e=>/^(%|---|\.\.\.)/m.test(e);function dt(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,i=t.options.doubleQuotedMinMultiLineLength,a=t.indent||(ut(e)?`  `:``),o=``,s=0;for(let e=0,t=n[e];t;t=n[++e])if(t===` `&&n[e+1]===`\\`&&n[e+2]===`n`&&(o+=n.slice(s,e)+`\\ `,s=e+=1,t=`\\`),t===`\\`)switch(n[e+1]){case`u`:{o+=n.slice(s,e);let t=n.substr(e+2,4);switch(t){case`0000`:o+=`\\0`;break;case`0007`:o+=`\\a`;break;case`000b`:o+=`\\v`;break;case`001b`:o+=`\\e`;break;case`0085`:o+=`\\N`;break;case`00a0`:o+=`\\_`;break;case`2028`:o+=`\\L`;break;case`2029`:o+=`\\P`;break;default:t.substr(0,2)===`00`?o+=`\\x`+t.substr(2):o+=n.substr(e,6)}e+=5,s=e+1}break;case`n`:if(r||n[e+2]===`"`||n.length<i)e+=1;else{for(o+=n.slice(s,e)+`

`;n[e+2]===`\\`&&n[e+3]===`n`&&n[e+4]!==`"`;)o+=`
`,e+=2;o+=a,n[e+2]===` `&&(o+=`\\`),e+=1,s=e+1}break;default:e+=1}return o=s?o+n.slice(s):n,r?o:st(o,a,ot,lt(t,!1))}function en(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return dt(e,t);let n=t.indent||(ut(e)?`  `:``),r=`'`+e.replace(/'/g,`''`).replace(/\n+/g,`$&
${n}`)+`'`;return t.implicitKey?r:st(r,n,it,lt(t,!1))}function P(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=dt;else{let t=e.includes(`"`),i=e.includes(`'`);r=t&&!i?en:i&&!t?dt:n?en:dt}return r(e,t)}var tn;try{tn=RegExp(`(^|(?<!
))
+(?!
|$)`,`g`)}catch{tn=/\n+(?!\n|$)/g}function nn({comment:e,type:t,value:n},r,i,a){let{blockQuote:o,commentString:s,lineWidth:c}=r.options;if(!o||/\n[\t ]+$/.test(n))return P(n,r);let l=r.indent||(r.forceBlockIndent||ut(n)?`  `:``),u=o===`literal`?!0:o===`folded`||t===A.BLOCK_FOLDED?!1:t===A.BLOCK_LITERAL||!function(e,t,n){if(!t||t<0)return!1;let r=t-n,i=e.length;if(i<=r)return!1;for(let t=0,n=0;t<i;++t)if(e[t]===`
`){if(t-n>r)return!0;if(n=t+1,i-n<=r)return!1}return!0}(n,c,l.length),d,f;if(!n)return u?`|
`:`>
`;for(f=n.length;f>0;--f){let e=n[f-1];if(e!==`
`&&e!==`	`&&e!==` `)break}let p=n.substring(f),m=p.indexOf(`
`);m===-1?d=`-`:n===p||m!==p.length-1?(d=`+`,a&&a()):d=``,p&&=(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p.replace(tn,`$&${l}`));let h=!1,g,_=-1;for(g=0;g<n.length;++g){let e=n[g];if(e===` `)h=!0;else if(e===`
`)_=g;else break}let v=n.substring(0,_<g?_+1:g);v&&=(n=n.substring(v.length),v.replace(/\n+/g,`$&${l}`));let y=(h?l?`2`:`1`:``)+d;if(e&&(y+=` `+s(e.replace(/ ?[\r\n]+/g,` `)),i&&i()),!u){let e=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,`$1$2`).replace(/\n+/g,`$&${l}`),i=!1,a=lt(r,!0);o!==`folded`&&t!==A.BLOCK_FOLDED&&(a.onOverflow=()=>{i=!0});let s=st(`${v}${e}${p}`,l,at,a);if(!i)return`>${y}
${l}${s}`}return n=n.replace(/\n+/g,`$&${l}`),`|${y}
${l}${v}${n}${p}`}function rn(e,t,n,r){let{type:i,value:a}=e,{actualString:o,implicitKey:s,indent:c,indentStep:l,inFlow:u}=t;if(s&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return P(a,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return s||u||!a.includes(`
`)?P(a,t):nn(e,t,n,r);if(!s&&!u&&i!==A.PLAIN&&a.includes(`
`))return nn(e,t,n,r);if(ut(a)){if(c===``)return t.forceBlockIndent=!0,nn(e,t,n,r);if(s&&c===l)return P(a,t)}let d=a.replace(/\n+/g,`$&
${c}`);if(o){let e=e=>e.default&&e.tag!==`tag:yaml.org,2002:str`&&e.test?.test(d),{compat:n,tags:r}=t.doc.schema;if(r.some(e)||n?.some(e))return P(a,t)}return s?d:st(d,c,it,lt(t,!1))}function an(e,t,n,r){let{implicitKey:i,inFlow:a}=t,o=typeof e.value==`string`?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==A.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=A.QUOTE_DOUBLE);let c=e=>{switch(e){case A.BLOCK_FOLDED:case A.BLOCK_LITERAL:return i||a?P(o.value,t):nn(o,t,n,r);case A.QUOTE_DOUBLE:return dt(o.value,t);case A.QUOTE_SINGLE:return en(o.value,t);case A.PLAIN:return rn(o,t,n,r);default:return null}},l=c(s);if(l===null){let{defaultKeyType:e,defaultStringType:n}=t.options,r=i&&e||n;if((l=c(r))===null)throw Error(`Unsupported default string type ${r}`)}return l}function on(e,t){let n=Object.assign({blockQuote:!0,commentString:rt,defaultKeyType:null,defaultStringType:`PLAIN`,directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:`false`,flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:`null`,simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:`true`,verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case`block`:r=!1;break;case`flow`:r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?` `:``,indent:``,indentStep:typeof n.indent==`number`?` `.repeat(n.indent):`  `,inFlow:r,options:n}}function sn(e,t,{anchors:n,doc:r}){if(!r.directives)return``;let i=[],a=(m(e)||g(e))&&e.anchor;a&&ie(a)&&(n.add(a),i.push(`&${a}`));let o=e.tag??(t.default?null:t.tag);return o&&i.push(r.directives.tagString(o)),i.join(` `)}function F(e,t,n,r){if(p(e))return e.toString(t,n,r);if(u(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw TypeError(`Cannot stringify circular structure without alias nodes`);t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let i,a=_(e)?e:t.doc.createNode(e,{onTagObj:e=>i=e});i??=function(e,t){if(t.tag){let n=e.filter(e=>e.tag===t.tag);if(n.length>0)return n.find(e=>e.format===t.format)??n[0]}let n,r;if(m(t)){r=t.value;let i=e.filter(e=>e.identify?.(r));if(i.length>1){let e=i.filter(e=>e.test);e.length>0&&(i=e)}n=i.find(e=>e.format===t.format)??i.find(e=>!e.format)}else r=t,n=e.find(e=>e.nodeClass&&r instanceof e.nodeClass);if(!n){let e=r?.constructor?.name??(r===null?`null`:typeof r);throw Error(`Tag not resolved for ${e} value`)}return n}(t.doc.schema.tags,a);let o=sn(a,i,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof i.stringify==`function`?i.stringify(a,t,n,r):m(a)?an(a,t,n,r):a.toString(t,n,r);return o?m(a)||s[0]===`{`||s[0]===`[`?`${o} ${s}`:`${o}
${t.indent}${s}`:s}function cn({key:e,value:t},n,r,i){let{allNullValues:a,doc:o,indent:s,indentStep:c,options:{commentString:l,indentSeq:u,simpleKeys:d}}=n,f=_(e)&&e.comment||null;if(d){if(f)throw Error(`With simple keys, key nodes cannot have comments`);if(g(e)||!_(e)&&typeof e==`object`)throw Error(`With simple keys, collection cannot be used as a key value`)}let p=!d&&(!e||f&&t==null&&!n.inFlow||g(e)||(m(e)?e.type===A.BLOCK_FOLDED||e.type===A.BLOCK_LITERAL:typeof e==`object`));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(d||!a),indent:s+c});let v=!1,y=!1,b=F(e,n,()=>v=!0,()=>y=!0),x,S,C;if(!p&&!n.inFlow&&b.length>1024){if(d)throw Error(`With simple keys, single line scalar must not span more than 1024 characters`);p=!0}if(n.inFlow){if(a||t==null)return v&&r&&r(),b===``?`?`:p?`? ${b}`:b}else if(a&&!d||t==null&&p)return b=`? ${b}`,f&&!v?b+=N(b,n.indent,l(f)):y&&i&&i(),b;v&&(f=null),p?(f&&(b+=N(b,n.indent,l(f))),b=`? ${b}
${s}:`):(b=`${b}:`,f&&(b+=N(b,n.indent,l(f)))),_(t)?(x=!!t.spaceBefore,S=t.commentBefore,C=t.comment):(x=!1,C=S=null,t&&typeof t==`object`&&(t=o.createNode(t))),n.implicitKey=!1,!p&&!f&&m(t)&&(n.indentAtStart=b.length+1),y=!1,!u&&c.length>=2&&!n.inFlow&&!p&&h(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let w=!1,T=F(t,n,()=>w=!0,()=>y=!0),E=` `;if(f||x||S){if(E=x?`
`:``,S){let e=l(S);E+=`
${M(e,n.indent)}`}T===``&&!n.inFlow?E===`
`&&C&&(E=`

`):E+=`
${n.indent}`}else if(!p&&g(t)){let e=T[0],r=T.indexOf(`
`),i=r!==-1,a=n.inFlow??t.flow??t.items.length===0;if(i||!a){let t=!1;if(i&&(e===`&`||e===`!`)){let n=T.indexOf(` `);e===`&`&&n!==-1&&n<r&&T[n+1]===`!`&&(n=T.indexOf(` `,n+1)),(n===-1||r<n)&&(t=!0)}t||(E=`
${n.indent}`)}}else(T===``||T[0]===`
`)&&(E=``);return b+=E+T,n.inFlow?w&&r&&r():C&&!w?b+=N(b,n.indent,l(C)):y&&i&&i(),b}function ln(e,t){(e===`debug`||e===`warn`)&&console.warn(t)}var un=`<<`,I={identify:e=>e===un||typeof e==`symbol`&&e.description===un,default:`key`,tag:`tag:yaml.org,2002:merge`,test:/^<<$/,resolve:()=>Object.assign(new A(Symbol(un)),{addToJSMap:er}),stringify:()=>un},dn=(e,t)=>(I.identify(t)||m(t)&&(!t.type||t.type===A.PLAIN)&&I.identify(t.value))&&e?.doc.schema.tags.some(e=>e.tag===I.tag&&e.default);function er(e,t,n){let r=nr(e,n);if(h(r))for(let n of r.items)tr(e,t,n);else if(Array.isArray(r))for(let n of r)tr(e,t,n);else tr(e,t,r)}function tr(e,t,n){let r=nr(e,n);if(!f(r))throw Error(`Merge sources must be maps or map aliases`);let i=r.toJSON(null,e,Map);for(let[e,n]of i)t instanceof Map?t.has(e)||t.set(e,n):t instanceof Set?t.add(e):Object.prototype.hasOwnProperty.call(t,e)||Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0});return t}function nr(e,t){return e&&u(t)?t.resolve(e.doc,e):t}function rr(e,t,{key:n,value:r}){if(_(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(dn(e,n))er(e,t,r);else{let i=k(n,``,e);if(t instanceof Map)t.set(i,k(r,i,e));else if(t instanceof Set)t.add(i);else{let a=function(e,t,n){if(t===null)return``;if(typeof t!=`object`)return String(t);if(_(e)&&n?.doc){let t=on(n.doc,{});t.anchors=new Set;for(let e of n.anchors.keys())t.anchors.add(e.anchor);t.inFlow=!0,t.inStringifyKey=!0;let r=e.toString(t);if(!n.mapKeyWarned){let e=JSON.stringify(r);e.length>40&&(e=e.substring(0,36)+`..."`),ln(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}(n,i,e),o=k(r,a,e);a in t?Object.defineProperty(t,a,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[a]=o}}return t}function ir(e,t,n){return new L(j(e,void 0,n),j(t,void 0,n))}var L=class e{constructor(e,t=null){Object.defineProperty(this,l,{value:o}),this.key=e,this.value=t}clone(t){let{key:n,value:r}=this;return _(n)&&(n=n.clone(t)),_(r)&&(r=r.clone(t)),new e(n,r)}toJSON(e,t){return rr(t,t?.mapAsMap?new Map:{},this)}toString(e,t,n){return e?.doc?cn(this,e,t,n):JSON.stringify(this)}};function ar(e,t,n){return(t.inFlow??e.flow?sr:or)(e,t,n)}function or({comment:e,items:t},n,{blockItemPrefix:r,flowChars:i,itemIndent:a,onChompKeep:o,onComment:s}){let{indent:c,options:{commentString:l}}=n,u=Object.assign({},n,{indent:a,type:null}),d=!1,f=[],m;for(let e=0;e<t.length;++e){let i=t[e],o=null;if(_(i))!d&&i.spaceBefore&&f.push(``),cr(n,f,i.commentBefore,d),i.comment&&(o=i.comment);else if(p(i)){let e=_(i.key)?i.key:null;e&&(!d&&e.spaceBefore&&f.push(``),cr(n,f,e.commentBefore,d))}d=!1;let s=F(i,u,()=>o=null,()=>d=!0);o&&(s+=N(s,a,l(o))),d&&o&&(d=!1),f.push(r+s)}if(f.length===0)m=i.start+i.end;else{m=f[0];for(let e=1;e<f.length;++e){let t=f[e];m+=t?`
${c}${t}`:`
`}}return e?(m+=`
`+M(l(e),c),s&&s()):d&&o&&o(),m}function sr({items:e},t,{flowChars:n,itemIndent:r}){let{indent:i,indentStep:a,flowCollectionPadding:o,options:{commentString:s}}=t;r+=a;let c=Object.assign({},t,{indent:r,inFlow:!0,type:null}),l=!1,u=0,d=[];for(let n=0;n<e.length;++n){let i=e[n],a=null;if(_(i))i.spaceBefore&&d.push(``),cr(t,d,i.commentBefore,!1),i.comment&&(a=i.comment);else if(p(i)){let e=_(i.key)?i.key:null;e&&(e.spaceBefore&&d.push(``),cr(t,d,e.commentBefore,!1),e.comment&&(l=!0));let n=_(i.value)?i.value:null;n?(n.comment&&(a=n.comment),n.commentBefore&&(l=!0)):i.value==null&&e?.comment&&(a=e.comment)}a&&(l=!0);let o=F(i,c,()=>a=null);l||=d.length>u||o.includes(`
`),n<e.length-1?o+=`,`:t.options.trailingComma&&(t.options.lineWidth>0&&(l||=d.reduce((e,t)=>e+t.length+2,2)+(o.length+2)>t.options.lineWidth),l&&(o+=`,`)),a&&(o+=N(o,r,s(a))),d.push(o),u=d.length}let{start:f,end:m}=n;if(d.length===0)return f+m;if(!l){let e=d.reduce((e,t)=>e+t.length+2,2);l=t.options.lineWidth>0&&e>t.options.lineWidth}if(l){let e=f;for(let t of d)e+=t?`
${a}${i}${t}`:`
`;return`${e}
${i}${m}`}return`${f}${o}${d.join(` `)}${o}${m}`}function cr({indent:e,options:{commentString:t}},n,r,i){if(r&&i&&(r=r.replace(/^\n+/,``)),r){let i=M(t(r),e);n.push(i.trimStart())}}function R(e,t){let n=m(t)?t.value:t;for(let r of e)if(p(r)&&(r.key===t||r.key===n||m(r.key)&&r.key.value===n))return r}var z=class extends nt{static get tagName(){return`tag:yaml.org,2002:map`}constructor(e){super(a,e),this.items=[]}static from(e,t,n){let{keepUndefined:r,replacer:i}=n,a=new this(e),o=(e,o)=>{if(typeof i==`function`)o=i.call(t,e,o);else if(Array.isArray(i)&&!i.includes(e))return;(o!==void 0||r)&&a.items.push(ir(e,o,n))};if(t instanceof Map)for(let[e,n]of t)o(e,n);else if(t&&typeof t==`object`)for(let e of Object.keys(t))o(e,t[e]);return typeof e.sortMapEntries==`function`&&a.items.sort(e.sortMapEntries),a}add(e,t){let n;n=p(e)?e:!e||typeof e!=`object`||!(`key`in e)?new L(e,e?.value):new L(e.key,e.value);let r=R(this.items,n.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw Error(`Key ${n.key} already set`);m(r.value)&&ue(n.value)?r.value.value=n.value:r.value=n.value}else if(i){let e=this.items.findIndex(e=>i(n,e)<0);e===-1?this.items.push(n):this.items.splice(e,0,n)}else this.items.push(n)}delete(e){let t=R(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){let n=R(this.items,e)?.value;return(!t&&m(n)?n.value:n)??void 0}has(e){return!!R(this.items,e)}set(e,t){this.add(new L(e,t),!0)}toJSON(e,t,n){let r=n?new n:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let e of this.items)rr(t,r,e);return r}toString(e,t,n){if(!e)return JSON.stringify(this);for(let e of this.items)if(!p(e))throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),ar(this,e,{blockItemPrefix:``,flowChars:{start:`{`,end:`}`},itemIndent:e.indent||``,onChompKeep:n,onComment:t})}},B={collection:`map`,default:!0,nodeClass:z,tag:`tag:yaml.org,2002:map`,resolve(e,t){return f(e)||t(`Expected a mapping for this tag`),e},createNode:(e,t,n)=>z.from(e,t,n)},V=class extends nt{static get tagName(){return`tag:yaml.org,2002:seq`}constructor(e){super(c,e),this.items=[]}add(e){this.items.push(e)}delete(e){let t=lr(e);return typeof t==`number`&&this.items.splice(t,1).length>0}get(e,t){let n=lr(e);if(typeof n!=`number`)return;let r=this.items[n];return!t&&m(r)?r.value:r}has(e){let t=lr(e);return typeof t==`number`&&t<this.items.length}set(e,t){let n=lr(e);if(typeof n!=`number`)throw Error(`Expected a valid index, not ${e}.`);let r=this.items[n];m(r)&&ue(t)?r.value=t:this.items[n]=t}toJSON(e,t){let n=[];t?.onCreate&&t.onCreate(n);let r=0;for(let e of this.items)n.push(k(e,String(r++),t));return n}toString(e,t,n){return e?ar(this,e,{blockItemPrefix:`- `,flowChars:{start:`[`,end:`]`},itemIndent:(e.indent||``)+`  `,onChompKeep:n,onComment:t}):JSON.stringify(this)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t)){let e=0;for(let a of t){if(typeof r==`function`){let n=t instanceof Set?a:String(e++);a=r.call(t,n,a)}i.items.push(j(a,void 0,n))}}return i}};function lr(e){let t=m(e)?e.value:e;return t&&typeof t==`string`&&(t=Number(t)),typeof t==`number`&&Number.isInteger(t)&&t>=0?t:null}var H={collection:`seq`,default:!0,nodeClass:V,tag:`tag:yaml.org,2002:seq`,resolve(e,t){return h(e)||t(`Expected a sequence for this tag`),e},createNode:(e,t,n)=>V.from(e,t,n)},ur={identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),an(e,t,n,r)}},dr={identify:e=>e==null,createNode:()=>new A(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new A(null),stringify:({source:e},t)=>typeof e==`string`&&dr.test.test(e)?e:t.options.nullStr},ei={identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new A(e[0]===`t`||e[0]===`T`),stringify({source:e,value:t},n){return e&&ei.test.test(e)&&t===(e[0]===`t`||e[0]===`T`)?e:t?n.options.trueStr:n.options.falseStr}};function U({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r==`bigint`)return String(r);let i=typeof r==`number`?r:Number(r);if(!isFinite(i))return isNaN(i)?`.nan`:i<0?`-.inf`:`.inf`;let a=Object.is(r,-0)?`-0`:JSON.stringify(r);if(!e&&t&&(!n||n===`tag:yaml.org,2002:float`)&&/^-?\d/.test(a)&&!a.includes(`e`)){let e=a.indexOf(`.`);e<0&&(e=a.length,a+=`.`);let n=t-(a.length-e-1);for(;n-->0;)a+=`0`}return a}var n={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:U},r={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():U(e)}},ri={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new A(parseFloat(e)),n=e.indexOf(`.`);return n!==-1&&e[e.length-1]===`0`&&(t.minFractionDigits=e.length-n-1),t},stringify:U},ii=e=>typeof e==`bigint`||Number.isInteger(e),ai=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function oi(e,t,n){let{value:r}=e;return ii(r)&&r>=0?n+r.toString(t):U(e)}var si={identify:e=>ii(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^0o[0-7]+$/,resolve:(e,t,n)=>ai(e,2,8,n),stringify:e=>oi(e,8,`0o`)},ci={identify:ii,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>ai(e,0,10,n),stringify:U},li={identify:e=>ii(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>ai(e,2,16,n),stringify:e=>oi(e,16,`0x`)},ui=[B,H,ur,dr,ei,si,ci,li,n,r,ri];function di(e){return typeof e==`bigint`||Number.isInteger(e)}var ea=({value:e})=>JSON.stringify(e),ta=[{identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify:ea},{identify:e=>e==null,createNode:()=>new A(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^null$/,resolve:()=>null,stringify:ea},{identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^true$|^false$/,resolve:e=>e===`true`,stringify:ea},{identify:di,default:!0,tag:`tag:yaml.org,2002:int`,test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>di(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:ea}],na=[B,H].concat(ta,{default:!0,tag:``,test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}}),ra={identify:e=>e instanceof Uint8Array,default:!1,tag:`tag:yaml.org,2002:binary`,resolve(e,t){if(typeof atob==`function`){let t=atob(e.replace(/[\n\r]/g,``)),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n[e]=t.charCodeAt(e);return n}return t(`This environment does not support reading binary tags; either Buffer or atob is required`),e},stringify({comment:e,type:t,value:n},r,i,a){if(!n)return``;let o;if(typeof btoa==`function`){let e=``;for(let t=0;t<n.length;++t)e+=String.fromCharCode(n[t]);o=btoa(e)}else throw Error(`This environment does not support writing binary tags; either Buffer or btoa is required`);if((t??=A.BLOCK_LITERAL)!==A.QUOTE_DOUBLE){let e=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),n=Math.ceil(o.length/e),i=Array(n);for(let t=0,r=0;t<n;++t,r+=e)i[t]=o.substr(r,e);o=i.join(t===A.BLOCK_LITERAL?`
`:` `)}return an({comment:e,type:t,value:o},r,i,a)}};function ia(e,t){if(h(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!p(r)){if(f(r)){r.items.length>1&&t(`Each pair must have its own sequence indicator`);let e=r.items[0]||new L(new A(null));if(r.commentBefore&&(e.key.commentBefore=e.key.commentBefore?`${r.commentBefore}
${e.key.commentBefore}`:r.commentBefore),r.comment){let t=e.value??e.key;t.comment=t.comment?`${r.comment}
${t.comment}`:r.comment}r=e}e.items[n]=p(r)?r:new L(r)}}else t(`Expected a sequence for this tag`);return e}function aa(e,t,n){let{replacer:r}=n,i=new V(e);i.tag=`tag:yaml.org,2002:pairs`;let a=0;if(t&&Symbol.iterator in Object(t))for(let e of t){typeof r==`function`&&(e=r.call(t,String(a++),e));let o,s;if(Array.isArray(e)){if(e.length===2)o=e[0],s=e[1];else throw TypeError(`Expected [key, value] tuple: ${e}`)}else if(e&&e instanceof Object){let t=Object.keys(e);if(t.length===1)o=t[0],s=e[o];else throw TypeError(`Expected tuple with one key, not ${t.length} keys`)}else o=e;i.items.push(ir(o,s,n))}return i}var oa={collection:`seq`,default:!1,tag:`tag:yaml.org,2002:pairs`,resolve:ia,createNode:aa},sa=class e extends V{constructor(){super(),this.add=z.prototype.add.bind(this),this.delete=z.prototype.delete.bind(this),this.get=z.prototype.get.bind(this),this.has=z.prototype.has.bind(this),this.set=z.prototype.set.bind(this),this.tag=e.tag}toJSON(e,t){if(!t)return super.toJSON(e);let n=new Map;t?.onCreate&&t.onCreate(n);for(let e of this.items){let r,i;if(p(e)?(r=k(e.key,``,t),i=k(e.value,r,t)):r=k(e,``,t),n.has(r))throw Error(`Ordered maps must not include duplicate keys`);n.set(r,i)}return n}static from(e,t,n){let r=aa(e,t,n),i=new this;return i.items=r.items,i}};sa.tag=`tag:yaml.org,2002:omap`;var ca={collection:`seq`,identify:e=>e instanceof Map,nodeClass:sa,default:!1,tag:`tag:yaml.org,2002:omap`,resolve(e,t){let n=ia(e,t),r=[];for(let{key:e}of n.items)m(e)&&(r.includes(e.value)?t(`Ordered maps must not include duplicate keys: ${e.value}`):r.push(e.value));return Object.assign(new sa,n)},createNode:(e,t,n)=>sa.from(e,t,n)};function la({value:e,source:t},n){return t&&(e?ua:da).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var ua={identify:e=>e===!0,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new A(!0),stringify:la},da={identify:e=>e===!1,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new A(!1),stringify:la},eo={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:U},to={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,``)),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():U(e)}},no={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new A(parseFloat(e.replace(/_/g,``))),n=e.indexOf(`.`);if(n!==-1){let r=e.substring(n+1).replace(/_/g,``);r[r.length-1]===`0`&&(t.minFractionDigits=r.length)}return t},stringify:U},ro=e=>typeof e==`bigint`||Number.isInteger(e);function io(e,t,n,{intAsBigInt:r}){let i=e[0];if((i===`-`||i===`+`)&&(t+=1),e=e.substring(t).replace(/_/g,``),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`}let t=BigInt(e);return i===`-`?BigInt(-1)*t:t}let a=parseInt(e,n);return i===`-`?-1*a:a}function ao(e,t,n){let{value:r}=e;if(ro(r)){let e=r.toString(t);return r<0?`-`+n+e.substr(1):n+e}return U(e)}var oo={identify:ro,default:!0,tag:`tag:yaml.org,2002:int`,format:`BIN`,test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>io(e,2,2,n),stringify:e=>ao(e,2,`0b`)},so={identify:ro,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>io(e,1,8,n),stringify:e=>ao(e,8,`0`)},co={identify:ro,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>io(e,0,10,n),stringify:U},lo={identify:ro,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>io(e,2,16,n),stringify:e=>ao(e,16,`0x`)},uo=class e extends z{constructor(t){super(t),this.tag=e.tag}add(e){let t;t=p(e)?e:e&&typeof e==`object`&&`key`in e&&`value`in e&&e.value===null?new L(e.key,null):new L(e,null),R(this.items,t.key)||this.items.push(t)}get(e,t){let n=R(this.items,e);return!t&&p(n)?m(n.key)?n.key.value:n.key:n}set(e,t){if(typeof t!=`boolean`)throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let n=R(this.items,e);n&&!t?this.items.splice(this.items.indexOf(n),1):!n&&t&&this.items.push(new L(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,n){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,n);throw Error(`Set items must all have null values`)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t))for(let e of t)typeof r==`function`&&(e=r.call(t,e,e)),i.items.push(ir(e,null,n));return i}};uo.tag=`tag:yaml.org,2002:set`;var es={collection:`map`,identify:e=>e instanceof Set,nodeClass:uo,default:!1,tag:`tag:yaml.org,2002:set`,createNode:(e,t,n)=>uo.from(e,t,n),resolve(e,t){if(f(e)){if(e.hasAllNullValues(!0))return Object.assign(new uo,e);t(`Set items must all have null values`)}else t(`Expected a mapping for this tag`);return e}};function ts(e,t){let n=e[0],r=n===`-`||n===`+`?e.substring(1):e,i=e=>t?BigInt(e):Number(e),a=r.replace(/_/g,``).split(`:`).reduce((e,t)=>e*i(60)+i(t),i(0));return n===`-`?i(-1)*a:a}function ns(e){let{value:t}=e,n=e=>e;if(typeof t==`bigint`)n=e=>BigInt(e);else if(isNaN(t)||!isFinite(t))return U(e);let r=``;t<0&&(r=`-`,t*=n(-1));let i=n(60),a=[t%i];return t<60?a.unshift(0):(t=(t-a[0])/i,a.unshift(t%i),t>=60&&(t=(t-a[0])/i,a.unshift(t))),r+a.map(e=>String(e).padStart(2,`0`)).join(`:`).replace(/000000\d*$/,``)}var rs={identify:e=>typeof e==`bigint`||Number.isInteger(e),default:!0,tag:`tag:yaml.org,2002:int`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>ts(e,n),stringify:ns},is={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>ts(e,!1),stringify:ns},as={identify:e=>e instanceof Date,default:!0,tag:`tag:yaml.org,2002:timestamp`,test:RegExp(`^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$`),resolve(e){let t=e.match(as.test);if(!t)throw Error(`!!timestamp expects a date, starting with yyyy-mm-dd`);let[,n,r,i,a,o,s]=t.map(Number),c=t[7]?Number((t[7]+`00`).substr(1,3)):0,l=Date.UTC(n,r-1,i,a||0,o||0,s||0,c),u=t[8];if(u&&u!==`Z`){let e=ts(u,!1);Math.abs(e)<30&&(e*=60),l-=6e4*e}return new Date(l)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,``)??``},os=[B,H,ur,dr,ua,da,oo,so,co,lo,eo,to,no,ra,I,ca,oa,es,rs,is,as],ss=new Map([[`core`,ui],[`failsafe`,[B,H,ur]],[`json`,na],[`yaml11`,os],[`yaml-1.1`,os]]),cs={binary:ra,bool:ei,float:ri,floatExp:r,floatNaN:n,floatTime:is,int:ci,intHex:li,intOct:si,intTime:rs,map:B,merge:I,null:dr,omap:ca,pairs:oa,seq:H,set:es,timestamp:as},ls={"tag:yaml.org,2002:binary":ra,"tag:yaml.org,2002:merge":I,"tag:yaml.org,2002:omap":ca,"tag:yaml.org,2002:pairs":oa,"tag:yaml.org,2002:set":es,"tag:yaml.org,2002:timestamp":as};function us(e,t,n){let r=ss.get(t);if(r&&!e)return n&&!r.includes(I)?r.concat(I):r.slice();let i=r;if(!i){if(Array.isArray(e))i=[];else{let e=Array.from(ss.keys()).filter(e=>e!==`yaml11`).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`)}}if(Array.isArray(e))for(let t of e)i=i.concat(t);else typeof e==`function`&&(i=e(i.slice()));return n&&(i=i.concat(I)),i.reduce((e,t)=>{let n=typeof t==`string`?cs[t]:t;if(!n){let e=JSON.stringify(t),n=Object.keys(cs).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown custom tag ${e}; use one of ${n}`)}return e.includes(n)||e.push(n),e},[])}var ds=(e,t)=>e.key<t.key?-1:+(e.key>t.key),ec=class e{constructor({compat:e,customTags:t,merge:n,resolveKnownTags:r,schema:i,sortMapEntries:o,toStringDefaults:l}){this.compat=Array.isArray(e)?us(e,`compat`):e?us(null,e):null,this.name=typeof i==`string`&&i||`core`,this.knownTags=r?ls:{},this.tags=us(t,this.name,n),this.toStringOptions=l??null,Object.defineProperty(this,a,{value:B}),Object.defineProperty(this,s,{value:ur}),Object.defineProperty(this,c,{value:H}),this.sortMapEntries=typeof o==`function`?o:o===!0?ds:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}},tc=class e{constructor(e,t,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,l,{value:i});let r=null;typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t,t=void 0);let a=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:`warn`,prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:`1.2`},n);this.options=a;let{version:o}=a;n?._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(o=this.directives.yaml.version)):this.directives=new D({version:o}),this.setSchema(o,n),this.contents=e===void 0?null:this.createNode(e,r,n)}clone(){let t=Object.create(e.prototype,{[l]:{value:i}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=_(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(e){W(this.contents)&&this.contents.add(e)}addIn(e,t){W(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){let n=ae(this);e.anchor=!t||n.has(t)?oe(t||`a`,n):t}return new ce(e.anchor)}createNode(e,t,n){let r;if(typeof t==`function`)e=t.call({"":e},``,e),r=t;else if(Array.isArray(t)){let e=t.filter(e=>typeof e==`number`||e instanceof String||e instanceof Number).map(String);e.length>0&&(t=t.concat(e)),r=t}else n===void 0&&t&&(n=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:o,keepUndefined:s,onTagObj:c,tag:l}=n??{},{onAnchor:u,setAnchors:d,sourceObjects:f}=function(e,t){let n=[],r=new Map,i=null;return{onAnchor:r=>{n.push(r),i??=ae(e);let a=oe(t,i);return i.add(a),a},setAnchors:()=>{for(let e of n){let t=r.get(e);if(typeof t==`object`&&t.anchor&&(m(t.node)||g(t.node)))t.node.anchor=t.anchor;else{let t=Error(`Failed to resolve repeated object (this should not happen)`);throw t.source=e,t}}},sourceObjects:r}}(this,a||`a`),p={aliasDuplicateObjects:i??!0,keepUndefined:s??!1,onAnchor:u,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:f},h=j(e,l,p);return o&&g(h)&&(h.flow=!0),d(),h}createPair(e,t,n={}){return new L(this.createNode(e,null,n),this.createNode(t,null,n))}delete(e){return W(this.contents)?this.contents.delete(e):!1}deleteIn(e){return tt(e)?this.contents!=null&&(this.contents=null,!0):W(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return g(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return tt(e)?!t&&m(this.contents)?this.contents.value:this.contents:g(this.contents)?this.contents.getIn(e,t):void 0}has(e){return g(this.contents)?this.contents.has(e):!1}hasIn(e){return tt(e)?this.contents!==void 0:g(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=et(this.schema,[e],t):W(this.contents)&&this.contents.set(e,t)}setIn(e,t){tt(e)?this.contents=t:this.contents==null?this.contents=et(this.schema,Array.from(e),t):W(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e==`number`&&(e=String(e));let n;switch(e){case`1.1`:this.directives?this.directives.yaml.version=`1.1`:this.directives=new D({version:`1.1`}),n={resolveKnownTags:!1,schema:`yaml-1.1`};break;case`1.2`:case`next`:this.directives?this.directives.yaml.version=e:this.directives=new D({version:e}),n={resolveKnownTags:!0,schema:`core`};break;case null:this.directives&&delete this.directives,n=null;break;default:{let t=JSON.stringify(e);throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(n)this.schema=new ec(Object.assign(n,t));else throw Error(`With a null YAML version, the { schema: Schema } option is required`)}toJS({json:e,jsonArg:t,mapAsMap:n,maxAliasCount:r,onAnchor:i,reviver:a}={}){let o={anchors:new Map,doc:this,keep:!e,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r==`number`?r:100},s=k(this.contents,t??``,o);if(typeof i==`function`)for(let{count:e,res:t}of o.anchors.values())i(t,e);return typeof a==`function`?O(a,{"":s},``,s):s}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw Error(`Document with errors cannot be stringified`);if(`indent`in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){let t=JSON.stringify(e.indent);throw Error(`"indent" option must be a positive integer, not ${t}`)}return function(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let t=e.directives.toString(e);t?(n.push(t),r=!0):e.directives.docStart&&(r=!0)}r&&n.push(`---`);let i=on(e,t),{commentString:a}=i.options;if(e.commentBefore){n.length!==1&&n.unshift(``);let t=a(e.commentBefore);n.unshift(M(t,``))}let o=!1,s=null;if(e.contents){if(_(e.contents)){if(e.contents.spaceBefore&&r&&n.push(``),e.contents.commentBefore){let t=a(e.contents.commentBefore);n.push(M(t,``))}i.forceBlockIndent=!!e.comment,s=e.contents.comment}let t=s?void 0:()=>o=!0,c=F(e.contents,i,()=>s=null,t);s&&(c+=N(c,``,a(s))),(c[0]===`|`||c[0]===`>`)&&n[n.length-1]===`---`?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(F(e.contents,i));if(e.directives?.docEnd){if(e.comment){let t=a(e.comment);t.includes(`
`)?(n.push(`...`),n.push(M(t,``))):n.push(`... ${t}`)}else n.push(`...`)}else{let t=e.comment;t&&o&&(t=t.replace(/^\n+/,``)),t&&((!o||s)&&n[n.length-1]!==``&&n.push(``),n.push(M(a(t),``)))}return n.join(`
`)+`
`}(this,e)}};function W(e){if(g(e))return!0;throw Error(`Expected a YAML collection as document contents`)}var nc=class extends Error{constructor(e,t,n,r){super(),this.name=e,this.code=n,this.message=r,this.pos=t}},G=class extends nc{constructor(e,t,n){super(`YAMLParseError`,e,t,n)}},rc=class extends nc{constructor(e,t,n){super(`YAMLWarning`,e,t,n)}},ic=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(e=>t.linePos(e));let{line:r,col:i}=n.linePos[0];n.message+=` at line ${r}, column ${i}`;let a=i-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,``);if(a>=60&&o.length>80){let e=Math.min(a-39,o.length-79);o=`…`+o.substring(e),a-=e-1}if(o.length>80&&(o=o.substring(0,79)+`…`),r>1&&/^ *$/.test(o.substring(0,a))){let n=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);n.length>80&&(n=n.substring(0,79)+`…
`),o=n+o}if(/[^ ]/.test(o)){let e=1,t=n.linePos[1];t?.line===r&&t.col>i&&(e=Math.max(1,Math.min(t.col-i,80-a)));let s=` `.repeat(a)+`^`.repeat(e);n.message+=`:

${o}
${s}
`}};function K(e,{flow:t,indicator:n,next:r,offset:i,onError:a,parentIndent:o,startOnNewline:s}){let c=!1,l=s,u=s,d=``,f=``,p=!1,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null;for(let i of e)switch(m&&=(i.type!==`space`&&i.type!==`newline`&&i.type!==`comma`&&a(i.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),!1),h&&=(l&&i.type!==`comment`&&i.type!==`newline`&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),null),i.type){case`space`:!t&&(n!==`doc-start`||r?.type!==`flow-collection`)&&i.source.includes(`	`)&&(h=i),u=!0;break;case`comment`:{u||a(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let e=i.source.substring(1)||` `;d?d+=f+e:d=e,f=``,l=!1;break}case`newline`:l?d?d+=i.source:b&&n===`seq-item-ind`||(c=!0):f+=i.source,p=l=!0,(g||_)&&(v=i),u=!0;break;case`anchor`:g&&a(i,`MULTIPLE_ANCHORS`,`A node can have at most one anchor`),i.source.endsWith(`:`)&&a(i.offset+i.source.length-1,`BAD_ALIAS`,`Anchor ending in : is ambiguous`,!0),g=i,x??=i.offset,u=l=!1,m=!0;break;case`tag`:_&&a(i,`MULTIPLE_TAGS`,`A node can have at most one tag`),_=i,x??=i.offset,u=l=!1,m=!0;break;case n:(g||_)&&a(i,`BAD_PROP_ORDER`,`Anchors and tags must be after the ${i.source} indicator`),b&&a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.source} in ${t??`collection`}`),b=i,l=n===`seq-item-ind`||n===`explicit-key-ind`,u=!1;break;case`comma`:if(t){y&&a(i,`UNEXPECTED_TOKEN`,`Unexpected , in ${t}`),y=i,u=l=!1;break}default:a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.type} token`),u=l=!1}let S=e[e.length-1],C=S?S.offset+S.source.length:i;return m&&r&&r.type!==`space`&&r.type!==`newline`&&r.type!==`comma`&&(r.type!==`scalar`||r.source!==``)&&a(r.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),h&&(l&&h.indent<=o||r?.type===`block-map`||r?.type===`block-seq`)&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),{comma:y,found:b,spaceBefore:c,comment:d,hasNewline:p,anchor:g,tag:_,newlineAfterProp:v,end:C,start:x??C}}function ac(e){if(!e)return null;switch(e.type){case`alias`:case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type===`newline`)return!0}return!1;case`flow-collection`:for(let t of e.items){for(let e of t.start)if(e.type===`newline`)return!0;if(t.sep){for(let e of t.sep)if(e.type===`newline`)return!0}if(ac(t.key)||ac(t.value))return!0}return!1;default:return!0}}function oc(e,t,n){if(t?.type===`flow-collection`){let r=t.end[0];r.indent===e&&(r.source===`]`||r.source===`}`)&&ac(t)&&n(r,`BAD_INDENT`,`Flow end indicator should be more indented than parent`,!0)}}function sc(e,t,n){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let i=typeof r==`function`?r:(e,t)=>e===t||m(e)&&m(t)&&e.value===t.value;return t.some(e=>i(e.key,n))}var cc=`All mapping items must start at the same column`;function lc({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??z)(n.schema);n.atRoot&&=!1;let s=r.offset,c=null;for(let a of r.items){let{start:l,key:u,sep:d,value:f}=a,p=K(l,{indicator:`explicit-key-ind`,next:u??d?.[0],offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0}),m=!p.found;if(m){if(u&&(u.type===`block-seq`?i(s,`BLOCK_AS_IMPLICIT_KEY`,`A block sequence may not be used as an implicit map key`):`indent`in u&&u.indent!==r.indent&&i(s,`BAD_INDENT`,cc)),!p.anchor&&!p.tag&&!d){c=p.end,p.comment&&(o.comment?o.comment+=`
`+p.comment:o.comment=p.comment);continue}(p.newlineAfterProp||ac(u))&&i(u??l[l.length-1],`MULTILINE_IMPLICIT_KEY`,`Implicit keys need to be on a single line`)}else p.found?.indent!==r.indent&&i(s,`BAD_INDENT`,cc);n.atKey=!0;let h=p.end,g=u?e(n,u,p,i):t(n,h,l,null,p,i);n.schema.compat&&oc(r.indent,u,i),n.atKey=!1,sc(n,o.items,g)&&i(h,`DUPLICATE_KEY`,`Map keys must be unique`);let _=K(d??[],{indicator:`map-value-ind`,next:f,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!u||u.type===`block-scalar`});if(s=_.end,_.found){m&&(f?.type===`block-map`&&!_.hasNewline&&i(s,`BLOCK_AS_IMPLICIT_KEY`,`Nested mappings are not allowed in compact mappings`),n.options.strict&&p.start<_.found.offset-1024&&i(g.range,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit block mapping key`));let c=f?e(n,f,_,i):t(n,s,d,null,_,i);n.schema.compat&&oc(r.indent,f,i),s=c.range[2];let l=new L(g,c);n.options.keepSourceTokens&&(l.srcToken=a),o.items.push(l)}else{m&&i(g.range,`MISSING_CHAR`,`Implicit map keys need to be followed by map values`),_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let e=new L(g);n.options.keepSourceTokens&&(e.srcToken=a),o.items.push(e)}}return c&&c<s&&i(c,`IMPOSSIBLE`,`Map comment with trailing content`),o.range=[r.offset,s,c??s],o}function uc({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??V)(n.schema);n.atRoot&&=!1,n.atKey&&=!1;let s=r.offset,c=null;for(let{start:a,value:l}of r.items){let u=K(a,{indicator:`seq-item-ind`,next:l,offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0});if(!u.found){if(u.anchor||u.tag||l)l?.type===`block-seq`?i(u.end,`BAD_INDENT`,`All sequence items must start at the same column`):i(s,`MISSING_CHAR`,`Sequence item without - indicator`);else{c=u.end,u.comment&&(o.comment=u.comment);continue}}let d=l?e(n,l,u,i):t(n,u.end,a,null,u,i);n.schema.compat&&oc(r.indent,l,i),s=d.range[2],o.items.push(d)}return o.range=[r.offset,s,c??s],o}function dc(e,t,n,r){let i=``;if(e){let a=!1,o=``;for(let s of e){let{source:e,type:c}=s;switch(c){case`space`:a=!0;break;case`comment`:{n&&!a&&r(s,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let t=e.substring(1)||` `;i?i+=o+t:i=t,o=``;break}case`newline`:i&&(o+=e),a=!0;break;default:r(s,`UNEXPECTED_TOKEN`,`Unexpected ${c} at node end`)}t+=e.length}}return{comment:i,offset:t}}var el=`Block collections are not allowed within flow collections`,tl=e=>e&&(e.type===`block-map`||e.type===`block-seq`);function nl({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=r.start.source===`{`,s=o?`flow map`:`flow sequence`,c=new((a?.nodeClass)??(o?z:V))(n.schema);c.flow=!0;let l=n.atRoot;l&&(n.atRoot=!1),n.atKey&&=!1;let u=r.offset+r.start.source.length;for(let a=0;a<r.items.length;++a){let l=r.items[a],{start:d,key:f,sep:m,value:h}=l,g=K(d,{flow:s,indicator:`explicit-key-ind`,next:f??m?.[0],offset:u,onError:i,parentIndent:r.indent,startOnNewline:!1});if(!g.found){if(!g.anchor&&!g.tag&&!m&&!h){a===0&&g.comma?i(g.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`):a<r.items.length-1&&i(g.start,`UNEXPECTED_TOKEN`,`Unexpected empty item in ${s}`),g.comment&&(c.comment?c.comment+=`
`+g.comment:c.comment=g.comment),u=g.end;continue}!o&&n.options.strict&&ac(f)&&i(f,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`)}if(a===0)g.comma&&i(g.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`);else if(g.comma||i(g.start,`MISSING_CHAR`,`Missing , between ${s} items`),g.comment){let e=``;e:for(let t of d)switch(t.type){case`comma`:case`space`:break;case`comment`:e=t.source.substring(1);break e;default:break e}if(e){let t=c.items[c.items.length-1];p(t)&&(t=t.value??t.key),t.comment?t.comment+=`
`+e:t.comment=e,g.comment=g.comment.substring(e.length+1)}}if(!o&&!m&&!g.found){let r=h?e(n,h,g,i):t(n,g.end,m,null,g,i);c.items.push(r),u=r.range[2],tl(h)&&i(r.range,`BLOCK_IN_FLOW`,el)}else{n.atKey=!0;let a=g.end,p=f?e(n,f,g,i):t(n,a,d,null,g,i);tl(f)&&i(p.range,`BLOCK_IN_FLOW`,el),n.atKey=!1;let _=K(m??[],{flow:s,indicator:`map-value-ind`,next:h,offset:p.range[2],onError:i,parentIndent:r.indent,startOnNewline:!1});if(_.found){if(!o&&!g.found&&n.options.strict){if(m)for(let e of m){if(e===_.found)break;if(e.type===`newline`){i(e,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`);break}}g.start<_.found.offset-1024&&i(_.found,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit flow sequence key`)}}else h&&(`source`in h&&h.source?.[0]===`:`?i(h,`MISSING_CHAR`,`Missing space after : in ${s}`):i(_.start,`MISSING_CHAR`,`Missing , or : between ${s} items`));let v=h?e(n,h,_,i):_.found?t(n,_.end,m,null,_,i):null;v?tl(h)&&i(v.range,`BLOCK_IN_FLOW`,el):_.comment&&(p.comment?p.comment+=`
`+_.comment:p.comment=_.comment);let y=new L(p,v);if(n.options.keepSourceTokens&&(y.srcToken=l),o)sc(n,c.items,p)&&i(a,`DUPLICATE_KEY`,`Map keys must be unique`),c.items.push(y);else{let e=new z(n.schema);e.flow=!0,e.items.push(y);let t=(v??p).range;e.range=[p.range[0],t[1],t[2]],c.items.push(e)}u=v?v.range[2]:_.end}}let d=o?`}`:`]`,[f,...m]=r.end,h=u;if(f?.source===d)h=f.offset+f.source.length;else{let e=s[0].toUpperCase()+s.substring(1),t=l?`${e} must end with a ${d}`:`${e} in block collection must be sufficiently indented and end with a ${d}`;i(u,l?`MISSING_CHAR`:`BAD_INDENT`,t),f&&f.source.length!==1&&m.unshift(f)}if(m.length>0){let e=dc(m,h,n.options.strict,i);e.comment&&(c.comment?c.comment+=`
`+e.comment:c.comment=e.comment),c.range=[r.offset,h,e.offset]}else c.range=[r.offset,h,h];return c}function rl(e,t,n,r,i,a){let o=n.type===`block-map`?lc(e,t,n,r,a):n.type===`block-seq`?uc(e,t,n,r,a):nl(e,t,n,r,a),s=o.constructor;return i===`!`||i===s.tagName?o.tag=s.tagName:i&&(o.tag=i),o}function il(e,t,n,r,i){let a=r.tag,o=a?t.directives.tagName(a.source,e=>i(a,`TAG_RESOLVE_FAILED`,e)):null;if(n.type===`block-seq`){let{anchor:e,newlineAfterProp:t}=r,n=e&&a?e.offset>a.offset?e:a:e??a;n&&(!t||t.offset<n.offset)&&i(n,`MISSING_CHAR`,`Missing newline after block sequence props`)}let s=n.type===`block-map`?`map`:n.type===`block-seq`?`seq`:n.start.source===`{`?`map`:`seq`;if(!a||!o||o===`!`||o===z.tagName&&s===`map`||o===V.tagName&&s===`seq`)return rl(e,t,n,i,o);let c=t.schema.tags.find(e=>e.tag===o&&e.collection===s);if(!c){let r=t.schema.knownTags[o];if(r?.collection===s)t.schema.tags.push(Object.assign({},r,{default:!1})),c=r;else return r?i(a,`BAD_COLLECTION_TYPE`,`${r.tag} used for ${s} collection, but expects ${r.collection??`scalar`}`,!0):i(a,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${o}`,!0),rl(e,t,n,i,o)}let l=rl(e,t,n,i,o,c),u=c.resolve?.(l,e=>i(a,`TAG_RESOLVE_FAILED`,e),t.options)??l,d=_(u)?u:new A(u);return d.range=l.range,d.tag=o,c?.format&&(d.format=c.format),d}function al(e,t,n){let r=t.offset,i=ol(t,e.options.strict,n);if(!i)return{value:``,type:null,comment:``,range:[r,r,r]};let a=i.mode===`>`?A.BLOCK_FOLDED:A.BLOCK_LITERAL,o=t.source?function(e){let t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),i=[r?.[1]?[r[1],n.slice(r[1].length)]:[``,n]];for(let e=1;e<t.length;e+=2)i.push([t[e],t[e+1]]);return i}(t.source):[],s=o.length;for(let e=o.length-1;e>=0;--e){let t=o[e][1];if(t===``||t===`\r`)s=e;else break}if(s===0){let e=i.chomp===`+`&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):``,n=r+i.length;return t.source&&(n+=t.source.length),{value:e,type:a,comment:i.comment,range:[r,n,n]}}let c=t.indent+i.indent,l=t.offset+i.length,u=0;for(let t=0;t<s;++t){let[r,a]=o[t];if(a===``||a===`\r`)i.indent===0&&r.length>c&&(c=r.length);else{r.length<c&&n(l+r.length,`MISSING_CHAR`,`Block scalars with more-indented leading empty lines must use an explicit indentation indicator`),i.indent===0&&(c=r.length),u=t,c===0&&!e.atRoot&&n(l,`BAD_INDENT`,`Block scalar values in collections must be indented`);break}l+=r.length+a.length+1}for(let e=o.length-1;e>=s;--e)o[e][0].length>c&&(s=e+1);let d=``,f=``,p=!1;for(let e=0;e<u;++e)d+=o[e][0].slice(c)+`
`;for(let e=u;e<s;++e){let[t,r]=o[e];l+=t.length+r.length+1;let s=r[r.length-1]===`\r`;if(s&&(r=r.slice(0,-1)),r&&t.length<c){let e=`Block scalar lines must not be less indented than their ${i.indent?`explicit indentation indicator`:`first line`}`;n(l-r.length-(s?2:1),`BAD_INDENT`,e),t=``}a===A.BLOCK_LITERAL?(d+=f+t.slice(c)+r,f=`
`):t.length>c||r[0]===`	`?(f===` `?f=`
`:!p&&f===`
`&&(f=`

`),d+=f+t.slice(c)+r,f=`
`,p=!0):r===``?f===`
`?d+=`
`:f=`
`:(d+=f+r,f=` `,p=!1)}switch(i.chomp){case`-`:break;case`+`:for(let e=s;e<o.length;++e)d+=`
`+o[e][0].slice(c);d[d.length-1]!==`
`&&(d+=`
`);break;default:d+=`
`}let m=r+i.length+t.source.length;return{value:d,type:a,comment:i.comment,range:[r,m,m]}}function ol({offset:e,props:t},n,r){if(t[0].type!==`block-scalar-header`)return r(t[0],`IMPOSSIBLE`,`Block scalar header not found`),null;let{source:i}=t[0],a=i[0],o=0,s=``,c=-1;for(let t=1;t<i.length;++t){let n=i[t];if(!s&&(n===`-`||n===`+`))s=n;else{let r=Number(n);!o&&r?o=r:c===-1&&(c=e+t)}}c!==-1&&r(c,`UNEXPECTED_TOKEN`,`Block scalar header includes extra characters: ${i}`);let l=!1,u=``,d=i.length;for(let e=1;e<t.length;++e){let i=t[e];switch(i.type){case`space`:l=!0;case`newline`:d+=i.source.length;break;case`comment`:n&&!l&&r(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`),d+=i.source.length,u=i.source.substring(1);break;case`error`:r(i,`UNEXPECTED_TOKEN`,i.message),d+=i.source.length;break;default:{r(i,`UNEXPECTED_TOKEN`,`Unexpected token in block scalar header: ${i.type}`);let e=i.source;e&&typeof e==`string`&&(d+=e.length)}}}return{mode:a,indent:o,chomp:s,comment:u,length:d}}function sl(e,t,n){let{offset:r,type:i,source:a,end:o}=e,s,c,l=(e,t,i)=>n(r+e,t,i);switch(i){case`scalar`:s=A.PLAIN,c=cl(a,l);break;case`single-quoted-scalar`:s=A.QUOTE_SINGLE,c=ll(a,l);break;case`double-quoted-scalar`:s=A.QUOTE_DOUBLE,c=dl(a,l);break;default:return n(e,`UNEXPECTED_TOKEN`,`Expected a flow scalar value, but found: ${i}`),{value:``,type:null,comment:``,range:[r,r+a.length,r+a.length]}}let u=r+a.length,d=dc(o,u,t,n);return{value:c,type:s,comment:d.comment,range:[r,u,d.offset]}}function cl(e,t){let n=``;switch(e[0]){case`	`:n=`a tab character`;break;case`,`:n=`flow indicator character ,`;break;case`%`:n=`directive indicator character %`;break;case`|`:case`>`:n=`block scalar indicator ${e[0]}`;break;case`@`:case"`":n=`reserved character ${e[0]}`}return n&&t(0,`BAD_SCALAR_START`,`Plain value cannot start with ${n}`),ul(e)}function ll(e,t){return(e[e.length-1]!==`'`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing 'quote`),ul(e.slice(1,-1)).replace(/''/g,`'`)}function ul(e){let t=/(.*?)\r?\n/sy,n=t.exec(e),r,i;if(!n)return e;try{r=RegExp(`(?<![ 	])[ 	]+$`),i=RegExp(`^[ 	]+|(?<![ 	])[ 	]+$`,`g`)}catch{r=/[ \t]+$/,i=/^[ \t]+|[ \t]+$/g}let a=n[1].replace(r,``),o=` `,s=t.lastIndex;for(;n=t.exec(e);){let e=n[1].replace(i,``);e===``?o===`
`?a+=o:o=`
`:(a+=o+e,o=` `),s=t.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=s,n=c.exec(e),a+o+(n?.[1]??``)}function dl(e,t){let n=``;for(let r=1;r<e.length-1;++r){let i=e[r];if(i!==`\r`||e[r+1]!==`
`){if(i===`
`){let{fold:t,offset:i}=eu(e,r);n+=t,r=i}else if(i===`\\`){let i=e[++r],a=tu[i];if(a)n+=a;else if(i===`
`)for(i=e[r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`\r`&&e[r+1]===`
`)for(i=e[++r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`x`||i===`u`||i===`U`){let a=i===`x`?2:i===`u`?4:8;n+=nu(e,r+1,a,t),r+=a}else{let i=e.substr(r-1,2);t(r-1,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),n+=i}}else if(i===` `||i===`	`){let t=r,a=e[r+1];for(;a===` `||a===`	`;)a=e[++r+1];a!==`
`&&(a!==`\r`||e[r+2]!==`
`)&&(n+=r>t?e.slice(t,r+1):i)}else n+=i}}return(e[e.length-1]!==`"`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing "quote`),n}function eu(e,t){let n=``,r=e[t+1];for(;(r===` `||r===`	`||r===`
`||r===`\r`)&&(r!==`\r`||e[t+2]===`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||=` `,{fold:n,offset:t}}var tu={0:`\0`,a:`\x07`,b:`\b`,e:`\x1B`,f:`\f`,n:`
`,r:`\r`,t:`	`,v:`\v`,N:``,_:`\xA0`,L:`\u2028`,P:`\u2029`," ":` `,'"':`"`,"/":`/`,"\\":`\\`,"	":`	`};function nu(e,t,n,r){let i=e.substr(t,n),a=i.length===n&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;try{return String.fromCodePoint(a)}catch{let i=e.substr(t-2,n+2);return r(t-2,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),i}}function ru(e,t,n,r){let{value:i,type:a,comment:o,range:c}=t.type===`block-scalar`?al(e,t,r):sl(t,e.options.strict,r),l=n?e.directives.tagName(n.source,e=>r(n,`TAG_RESOLVE_FAILED`,e)):null,u,d;u=e.options.stringKeys&&e.atKey?e.schema[s]:l?function(e,t,n,r,i){if(n===`!`)return e[s];let a=[];for(let t of e.tags)if(!t.collection&&t.tag===n){if(t.default&&t.test)a.push(t);else return t}for(let e of a)if(e.test?.test(t))return e;let o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(i(r,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${n}`,n!==`tag:yaml.org,2002:str`),e[s])}(e.schema,i,l,n,r):t.type===`scalar`?iu(e,i,t,r):e.schema[s];try{let a=u.resolve(i,e=>r(n??t,`TAG_RESOLVE_FAILED`,e),e.options);d=m(a)?a:new A(a)}catch(e){let a=e instanceof Error?e.message:String(e);r(n??t,`TAG_RESOLVE_FAILED`,a),d=new A(i)}return d.range=c,d.source=i,a&&(d.type=a),l&&(d.tag=l),u.format&&(d.format=u.format),o&&(d.comment=o),d}function iu({atKey:e,directives:t,schema:n},r,i,a){let o=n.tags.find(t=>(t.default===!0||e&&t.default===`key`)&&t.test?.test(r))||n[s];if(n.compat){let e=n.compat.find(e=>e.default&&e.test?.test(r))??n[s];o.tag!==e.tag&&a(i,`TAG_RESOLVE_FAILED`,`Value may be parsed as either ${t.tagString(o.tag)} or ${t.tagString(e.tag)}`,!0)}return o}var au={composeNode:ou,composeEmptyNode:su};function ou(e,t,n,r){let i=e.atKey,{spaceBefore:a,comment:o,anchor:s,tag:c}=n,l,u=!0;switch(t.type){case`alias`:l=cu(e,t,r),(s||c)&&r(t,`ALIAS_PROPS`,`An alias node must not specify any properties`);break;case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`block-scalar`:l=ru(e,t,c,r),s&&(l.anchor=s.source.substring(1));break;case`block-map`:case`block-seq`:case`flow-collection`:try{l=il(au,e,t,n,r),s&&(l.anchor=s.source.substring(1))}catch(e){r(t,`RESOURCE_EXHAUSTION`,e instanceof Error?e.message:String(e))}break;default:r(t,`UNEXPECTED_TOKEN`,t.type===`error`?t.message:`Unsupported token (type: ${t.type})`),u=!1}return l??=su(e,t.offset,void 0,null,n,r),s&&l.anchor===``&&r(s,`BAD_ALIAS`,`Anchor cannot be an empty string`),i&&e.options.stringKeys&&(!m(l)||typeof l.value!=`string`||l.tag&&l.tag!==`tag:yaml.org,2002:str`)&&r(c??t,`NON_STRING_KEY`,`With stringKeys, all keys must be strings`),a&&(l.spaceBefore=!0),o&&(t.type===`scalar`&&t.source===``?l.comment=o:l.commentBefore=o),e.options.keepSourceTokens&&u&&(l.srcToken=t),l}function su(e,t,n,r,{spaceBefore:i,comment:a,anchor:o,tag:s,end:c},l){let u=ru(e,{type:`scalar`,offset:function(e,t,n){if(t){n??=t.length;for(let r=n-1;r>=0;--r){let n=t[r];switch(n.type){case`space`:case`comment`:case`newline`:e-=n.source.length;continue}for(n=t[++r];n?.type===`space`;)e+=n.source.length,n=t[++r];break}}return e}(t,n,r),indent:-1,source:``},s,l);return o&&(u.anchor=o.source.substring(1),u.anchor===``&&l(o,`BAD_ALIAS`,`Anchor cannot be an empty string`)),i&&(u.spaceBefore=!0),a&&(u.comment=a,u.range[2]=c),u}function cu({options:e},{offset:t,source:n,end:r},i){let a=new ce(n.substring(1));a.source===``&&i(t,`BAD_ALIAS`,`Alias cannot be an empty string`),a.source.endsWith(`:`)&&i(t+n.length-1,`BAD_ALIAS`,`Alias ending in : is ambiguous`,!0);let o=t+n.length,s=dc(r,o,e.strict,i);return a.range=[t,o,s.offset],s.comment&&(a.comment=s.comment),a}function lu(e,t,{offset:n,start:r,value:i,end:a},o){let s=new tc(void 0,Object.assign({_directives:t},e)),c={atKey:!1,atRoot:!0,directives:s.directives,options:s.options,schema:s.schema},l=K(r,{indicator:`doc-start`,next:i??a?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});l.found&&(s.directives.docStart=!0,i&&(i.type===`block-map`||i.type===`block-seq`)&&!l.hasNewline&&o(l.end,`MISSING_CHAR`,`Block collection cannot start on same line with directives-end marker`)),s.contents=i?ou(c,i,l,o):su(c,l.end,r,null,l,o);let u=s.contents.range[2],d=dc(a,u,!1,o);return d.comment&&(s.comment=d.comment),s.range=[n,u,d.offset],s}function uu(e){if(typeof e==`number`)return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n==`string`?n.length:1)]}function du(e){let t=``,n=!1,r=!1;for(let i=0;i<e.length;++i){let a=e[i];switch(a[0]){case`#`:t+=(t===``?``:r?`

`:`
`)+(a.substring(1)||` `),n=!0,r=!1;break;case`%`:e[i+1]?.[0]!==`#`&&(i+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}var ed=class{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(e,t,n,r)=>{let i=uu(e);r?this.warnings.push(new rc(i,t,n)):this.errors.push(new G(i,t,n))},this.directives=new D({version:e.version||`1.2`}),this.options=e}decorate(e,t){let{comment:n,afterEmptyLine:r}=du(this.prelude);if(n){let i=e.contents;if(t)e.comment=e.comment?`${e.comment}
${n}`:n;else if(r||e.directives.docStart||!i)e.commentBefore=n;else if(g(i)&&!i.flow&&i.items.length>0){let e=i.items[0];p(e)&&(e=e.key);let t=e.commentBefore;e.commentBefore=t?`${n}
${t}`:n}else{let e=i.commentBefore;i.commentBefore=e?`${n}
${e}`:n}}if(t){for(let t=0;t<this.errors.length;++t)e.errors.push(this.errors[t]);for(let t=0;t<this.warnings.length;++t)e.warnings.push(this.warnings[t])}else e.errors=this.errors,e.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:du(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,n=-1){for(let t of e)yield*this.next(t);yield*this.end(t,n)}*next(e){switch(e.type){case`directive`:this.directives.add(e.source,(t,n,r)=>{let i=uu(e);i[0]+=t,this.onError(i,`BAD_DIRECTIVE`,n,r)}),this.prelude.push(e.source),this.atDirectives=!0;break;case`document`:{let t=lu(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,`MISSING_CHAR`,`Missing directives-end/doc-start indicator line`),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case`byte-order-mark`:case`space`:break;case`comment`:case`newline`:this.prelude.push(e.source);break;case`error`:{let t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,n=new G(uu(e),`UNEXPECTED_TOKEN`,t);this.atDirectives||!this.doc?this.errors.push(n):this.doc.errors.push(n);break}case`doc-end`:{if(!this.doc){this.errors.push(new G(uu(e),`UNEXPECTED_TOKEN`,`Unexpected doc-end without preceding document`));break}this.doc.directives.docEnd=!0;let t=dc(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let e=this.doc.comment;this.doc.comment=e?`${e}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new G(uu(e),`UNEXPECTED_TOKEN`,`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){let e=new tc(void 0,Object.assign({_directives:this.directives},this.options));this.atDirectives&&this.onError(t,`MISSING_CHAR`,`Missing directives-end indicator line`),e.range=[0,t,t],this.decorate(e,!1),yield e}}};function td(e,t=!0,n){if(e){let r=(e,t,r)=>{let i=typeof e==`number`?e:Array.isArray(e)?e[0]:e.offset;if(n)n(i,t,r);else throw new G([i,i+1],t,r)};switch(e.type){case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return sl(e,t,r);case`block-scalar`:return al({options:{strict:t}},e,r)}}return null}function nd(e,t){let{implicitKey:n=!1,indent:r,inFlow:i=!1,offset:a=-1,type:o=`PLAIN`}=t,s=an({type:o,value:e},{implicitKey:n,indent:r>0?` `.repeat(r):``,inFlow:i,options:{blockQuote:!0,lineWidth:-1}}),c=t.end??[{type:`newline`,offset:-1,indent:r,source:`
`}];switch(s[0]){case`|`:case`>`:{let e=s.indexOf(`
`),t=s.substring(0,e),n=s.substring(e+1)+`
`,i=[{type:`block-scalar-header`,offset:a,indent:r,source:t}];return ad(i,c)||i.push({type:`newline`,offset:-1,indent:r,source:`
`}),{type:`block-scalar`,offset:a,indent:r,props:i,source:n}}case`"`:return{type:`double-quoted-scalar`,offset:a,indent:r,source:s,end:c};case`'`:return{type:`single-quoted-scalar`,offset:a,indent:r,source:s,end:c};default:return{type:`scalar`,offset:a,indent:r,source:s,end:c}}}function rd(e,t,n={}){let{afterKey:r=!1,implicitKey:i=!1,inFlow:a=!1,type:o}=n,s=`indent`in e?e.indent:null;if(r&&typeof s==`number`&&(s+=2),!o)switch(e.type){case`single-quoted-scalar`:o=`QUOTE_SINGLE`;break;case`double-quoted-scalar`:o=`QUOTE_DOUBLE`;break;case`block-scalar`:{let t=e.props[0];if(t.type!==`block-scalar-header`)throw Error(`Invalid block scalar header`);o=t.source[0]===`>`?`BLOCK_FOLDED`:`BLOCK_LITERAL`;break}default:o=`PLAIN`}let c=an({type:o,value:t},{implicitKey:i||s===null,indent:s!==null&&s>0?` `.repeat(s):``,inFlow:a,options:{blockQuote:!0,lineWidth:-1}});switch(c[0]){case`|`:case`>`:id(e,c);break;case`"`:od(e,c,`double-quoted-scalar`);break;case`'`:od(e,c,`single-quoted-scalar`);break;default:od(e,c,`scalar`)}}function id(e,t){let n=t.indexOf(`
`),r=t.substring(0,n),i=t.substring(n+1)+`
`;if(e.type===`block-scalar`){let t=e.props[0];if(t.type!==`block-scalar-header`)throw Error(`Invalid block scalar header`);t.source=r,e.source=i}else{let{offset:t}=e,n=`indent`in e?e.indent:-1,a=[{type:`block-scalar-header`,offset:t,indent:n,source:r}];ad(a,`end`in e?e.end:void 0)||a.push({type:`newline`,offset:-1,indent:n,source:`
`});for(let t of Object.keys(e))t!==`type`&&t!==`offset`&&delete e[t];Object.assign(e,{type:`block-scalar`,indent:n,props:a,source:i})}}function ad(e,t){if(t)for(let n of t)switch(n.type){case`space`:case`comment`:e.push(n);break;case`newline`:return e.push(n),!0}return!1}function od(e,t,n){switch(e.type){case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:e.type=n,e.source=t;break;case`block-scalar`:{let r=e.props.slice(1),i=t.length;e.props[0].type===`block-scalar-header`&&(i-=e.props[0].source.length);for(let e of r)e.offset+=i;delete e.props,Object.assign(e,{type:n,source:t,end:r});break}case`block-map`:case`block-seq`:{let r={type:`newline`,offset:e.offset+t.length,indent:e.indent,source:`
`};delete e.items,Object.assign(e,{type:n,source:t,end:[r]});break}default:{let r=`indent`in e?e.indent:-1,i=`end`in e&&Array.isArray(e.end)?e.end.filter(e=>e.type===`space`||e.type===`comment`||e.type===`newline`):[];for(let t of Object.keys(e))t!==`type`&&t!==`offset`&&delete e[t];Object.assign(e,{type:n,indent:r,source:t,end:i})}}}var sd=e=>`type`in e?cd(e):ld(e);function cd(e){switch(e.type){case`block-scalar`:{let t=``;for(let n of e.props)t+=cd(n);return t+e.source}case`block-map`:case`block-seq`:{let t=``;for(let n of e.items)t+=ld(n);return t}case`flow-collection`:{let t=e.start.source;for(let n of e.items)t+=ld(n);for(let n of e.end)t+=n.source;return t}case`document`:{let t=ld(e);if(e.end)for(let n of e.end)t+=n.source;return t}default:{let t=e.source;if(`end`in e&&e.end)for(let n of e.end)t+=n.source;return t}}}function ld({start:e,key:t,sep:n,value:r}){let i=``;for(let t of e)i+=t.source;if(t&&(i+=cd(t)),n)for(let e of n)i+=e.source;return r&&(i+=cd(r)),i}var ud=Symbol(`break visit`),dd=Symbol(`skip children`),ef=Symbol(`remove item`);function q(e,t){`type`in e&&e.type===`document`&&(e={start:e.start,value:e.value}),tf(Object.freeze([]),e,t)}q.BREAK=ud,q.SKIP=dd,q.REMOVE=ef,q.itemAtPath=(e,t)=>{let n=e;for(let[e,r]of t){let t=n?.[e];if(t&&`items`in t)n=t.items[r];else return}return n},q.parentCollection=(e,t)=>{let n=q.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],i=n?.[r];if(i&&`items`in i)return i;throw Error(`Parent collection not found`)};function tf(e,t,n){let r=n(t,e);if(typeof r==`symbol`)return r;for(let i of[`key`,`value`]){let a=t[i];if(a&&`items`in a){for(let t=0;t<a.items.length;++t){let r=tf(Object.freeze(e.concat([[i,t]])),a.items[t],n);if(typeof r==`number`)t=r-1;else if(r===ud)return ud;else r===ef&&(a.items.splice(t,1),--t)}typeof r==`function`&&i===`key`&&(r=r(t,e))}}return typeof r==`function`?r(t,e):r}var nf=e({BOM:()=>`﻿`,DOCUMENT:()=>``,FLOW_END:()=>``,SCALAR:()=>``,createScalarToken:()=>nd,isCollection:()=>rf,isScalar:()=>af,prettyToken:()=>of,resolveAsScalar:()=>td,setScalarValue:()=>rd,stringify:()=>sd,tokenType:()=>sf,visit:()=>q}),rf=e=>!!e&&`items`in e,af=e=>!!e&&(e.type===`scalar`||e.type===`single-quoted-scalar`||e.type===`double-quoted-scalar`||e.type===`block-scalar`);function of(e){switch(e){case`﻿`:return`<BOM>`;case``:return`<DOC>`;case``:return`<FLOW_END>`;case``:return`<SCALAR>`;default:return JSON.stringify(e)}}function sf(e){switch(e){case`﻿`:return`byte-order-mark`;case``:return`doc-mode`;case``:return`flow-error-end`;case``:return`scalar`;case`---`:return`doc-start`;case`...`:return`doc-end`;case``:case`
`:case`\r
`:return`newline`;case`-`:return`seq-item-ind`;case`?`:return`explicit-key-ind`;case`:`:return`map-value-ind`;case`{`:return`flow-map-start`;case`}`:return`flow-map-end`;case`[`:return`flow-seq-start`;case`]`:return`flow-seq-end`;case`,`:return`comma`}switch(e[0]){case` `:case`	`:return`space`;case`#`:return`comment`;case`%`:return`directive-line`;case`*`:return`alias`;case`&`:return`anchor`;case`!`:return`tag`;case`'`:return`single-quoted-scalar`;case`"`:return`double-quoted-scalar`;case`|`:case`>`:return`block-scalar-header`}return null}function J(e){switch(e){case void 0:case` `:case`
`:case`\r`:case`	`:return!0;default:return!1}}var cf=new Set(`0123456789ABCDEFabcdef`),lf=new Set(`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()`),uf=new Set(`,[]{}`),df=new Set(` ,[]{}
\r	`),ep=e=>!e||df.has(e),tp=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer=``,this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!=`string`)throw TypeError(`source is not a string`);this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let n=this.next??`stream`;for(;n&&(t||this.hasChars(1));)n=yield*this.parseNext(n)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===` `||t===`	`;)t=this.buffer[++e];return!t||t===`#`||t===`
`||t===`\r`&&this.buffer[e+1]===`
`}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let n=0;for(;t===` `;)t=this.buffer[++n+e];if(t===`\r`){let t=this.buffer[n+e+1];if(t===`
`||!t&&!this.atEnd)return e+n+1}return t===`
`||n>=this.indentNext||!t&&!this.atEnd?e+n:-1}if(t===`-`||t===`.`){let t=this.buffer.substr(e,3);if((t===`---`||t===`...`)&&J(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!=`number`||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]===`\r`&&--e,this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case`stream`:return yield*this.parseStream();case`line-start`:return yield*this.parseLineStart();case`block-start`:return yield*this.parseBlockStart();case`doc`:return yield*this.parseDocument();case`flow`:return yield*this.parseFlowCollection();case`quoted-scalar`:return yield*this.parseQuotedScalar();case`block-scalar`:return yield*this.parseBlockScalar();case`plain-scalar`:return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext(`stream`);if(e[0]===`﻿`&&(yield*this.pushCount(1),e=e.substring(1)),e[0]===`%`){let t=e.length,n=e.indexOf(`#`);for(;n!==-1;){let r=e[n-1];if(r===` `||r===`	`){t=n-1;break}n=e.indexOf(`#`,n+1)}for(;;){let n=e[t-1];if(n===` `||n===`	`)--t;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-r),this.pushNewline(),`stream`}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),`stream`}return yield``,yield*this.parseLineStart()}*parseLineStart(){let e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext(`line-start`);if(e===`-`||e===`.`){if(!this.atEnd&&!this.hasChars(4))return this.setNext(`line-start`);let e=this.peek(3);if((e===`---`||e===`...`)&&J(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,e===`---`?`doc`:`stream`}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!J(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext(`block-start`);if((e===`-`||e===`?`||e===`:`)&&J(t)){let e=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=e,`block-start`}return`doc`}*parseDocument(){yield*this.pushSpaces(!0);let e=this.getLine();if(e===null)return this.setNext(`doc`);let t=yield*this.pushIndicators();switch(e[t]){case`#`:yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),`doc`;case`*`:return yield*this.pushUntil(ep),`doc`;case`"`:case`'`:return yield*this.parseQuotedScalar();case`|`:case`>`:return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,n=-1;do(e=yield*this.pushNewline())>0?(t=yield*this.pushSpaces(!1),this.indentValue=n=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);let r=this.getLine();if(r===null)return this.setNext(`flow`);if((n!==-1&&n<this.indentNext&&r[0]!==`#`||n===0&&(r.startsWith(`---`)||r.startsWith(`...`))&&J(r[3]))&&(n!==this.indentNext-1||this.flowLevel!==1||r[0]!==`]`&&r[0]!==`}`))return this.flowLevel=0,yield``,yield*this.parseLineStart();let i=0;for(;r[i]===`,`;)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return`flow`;case`#`:return yield*this.pushCount(r.length-i),`flow`;case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),this.flowKey=!0,--this.flowLevel,this.flowLevel?`flow`:`doc`;case`*`:return yield*this.pushUntil(ep),`flow`;case`"`:case`'`:return this.flowKey=!0,yield*this.parseQuotedScalar();case`:`:{let e=this.charAt(1);if(this.flowKey||J(e)||e===`,`)return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),`flow`}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let e=this.charAt(0),t=this.buffer.indexOf(e,this.pos+1);if(e===`'`)for(;t!==-1&&this.buffer[t+1]===`'`;)t=this.buffer.indexOf(`'`,t+2);else for(;t!==-1;){let e=0;for(;this.buffer[t-1-e]===`\\`;)e+=1;if(e%2==0)break;t=this.buffer.indexOf(`"`,t+1)}let n=this.buffer.substring(0,t),r=n.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let e=this.continueScalar(r+1);if(e===-1)break;r=n.indexOf(`
`,e)}r!==-1&&(t=r-(n[r-1]===`\r`?2:1))}if(t===-1){if(!this.atEnd)return this.setNext(`quoted-scalar`);t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?`flow`:`doc`}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){let t=this.buffer[++e];if(t===`+`)this.blockScalarKeep=!0;else if(t>`0`&&t<=`9`)this.blockScalarIndent=Number(t)-1;else if(t!==`-`)break}return yield*this.pushUntil(e=>J(e)||e===`#`)}*parseBlockScalar(){let e=this.pos-1,t=0,n;e:for(let r=this.pos;n=this.buffer[r];++r)switch(n){case` `:t+=1;break;case`
`:e=r,t=0;break;case`\r`:{let e=this.buffer[r+1];if(!e&&!this.atEnd)return this.setNext(`block-scalar`);if(e===`
`)break}default:break e}if(!n&&!this.atEnd)return this.setNext(`block-scalar`);if(t>=this.indentNext){this.indentNext=this.blockScalarIndent===-1?t:this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let t=this.continueScalar(e+1);if(t===-1)break;e=this.buffer.indexOf(`
`,t)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext(`block-scalar`);e=this.buffer.length}}let r=e+1;for(n=this.buffer[r];n===` `;)n=this.buffer[++r];if(n===`	`){for(;n===`	`||n===` `||n===`\r`||n===`
`;)n=this.buffer[++r];e=r-1}else if(!this.blockScalarKeep)do{let n=e-1,r=this.buffer[n];r===`\r`&&(r=this.buffer[--n]);let i=n;for(;r===` `;)r=this.buffer[--n];if(r===`
`&&n>=this.pos&&n+1+t>i)e=n;else break}while(1);return yield``,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let e=this.flowLevel>0,t=this.pos-1,n=this.pos-1,r;for(;r=this.buffer[++n];)if(r===`:`){let r=this.buffer[n+1];if(J(r)||e&&uf.has(r))break;t=n}else if(J(r)){let i=this.buffer[n+1];if(r===`\r`&&(i===`
`?(n+=1,r=`
`,i=this.buffer[n+1]):t=n),i===`#`||e&&uf.has(i))break;if(r===`
`){let e=this.continueScalar(n+1);if(e===-1)break;n=Math.max(n,e-2)}}else{if(e&&uf.has(r))break;t=n}return!r&&!this.atEnd?this.setNext(`plain-scalar`):(yield``,yield*this.pushToIndex(t+1,!0),e?`flow`:`doc`)}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){let n=this.buffer.slice(this.pos,e);return n?(yield n,this.pos+=n.length,n.length):(t&&(yield``),0)}*pushIndicators(){let e=0;for(;;){switch(this.charAt(0)){case`!`:e+=yield*this.pushTag(),e+=yield*this.pushSpaces(!0);continue;case`&`:e+=yield*this.pushUntil(ep),e+=yield*this.pushSpaces(!0);continue;case`-`:case`?`:case`:`:{let t=this.flowLevel>0,n=this.charAt(1);if(J(n)||t&&uf.has(n)){t?this.flowKey&&=!1:this.indentNext=this.indentValue+1,e+=yield*this.pushCount(1),e+=yield*this.pushSpaces(!0);continue}}}break}return e}*pushTag(){if(this.charAt(1)===`<`){let e=this.pos+2,t=this.buffer[e];for(;!J(t)&&t!==`>`;)t=this.buffer[++e];return yield*this.pushToIndex(t===`>`?e+1:e,!1)}{let e=this.pos+1,t=this.buffer[e];for(;t;)if(lf.has(t))t=this.buffer[++e];else if(t===`%`&&cf.has(this.buffer[e+1])&&cf.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){let e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e===`\r`&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,n;do n=this.buffer[++t];while(n===` `||e&&n===`	`);let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(e){let t=this.pos,n=this.buffer[t];for(;!e(n);)n=this.buffer[++t];return yield*this.pushToIndex(t,!1)}},np=class{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,n=this.lineStarts.length;for(;t<n;){let r=t+n>>1;this.lineStarts[r]<e?t=r+1:n=r}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};let r=this.lineStarts[t-1];return{line:t,col:e-r+1}}}};function Y(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function rp(e){for(let t=0;t<e.length;++t)switch(e[t].type){case`space`:case`comment`:case`newline`:break;default:return t}return-1}function ip(e){switch(e?.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`flow-collection`:return!0;default:return!1}}function ap(e){switch(e.type){case`document`:return e.start;case`block-map`:{let t=e.items[e.items.length-1];return t.sep??t.start}case`block-seq`:return e.items[e.items.length-1].start;default:return[]}}function X(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case`doc-start`:case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:case`newline`:break e}for(;e[++t]?.type===`space`;);return e.splice(t,e.length)}function op(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function sp(e){if(e.start.type===`flow-seq-start`)for(let t of e.items)t.sep&&!t.value&&!Y(t.start,`explicit-key-ind`)&&!Y(t.sep,`map-value-ind`)&&(t.key&&(t.value=t.key),delete t.key,ip(t.value)?t.value.end?op(t.value.end,t.sep):t.value.end=t.sep:op(t.start,t.sep),delete t.sep)}var cp=class{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source=``,this.type=``,this.lexer=new tp,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let n of this.lexer.lex(e,t))yield*this.next(n);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}let t=sf(e);if(!t){let t=`Not a YAML token: ${e}`;yield*this.pop({type:`error`,offset:this.offset,message:t,source:e}),this.offset+=e.length}else if(t===`scalar`)this.atNewLine=!1,this.atScalar=!0,this.type=`scalar`;else{switch(this.type=t,yield*this.step(),t){case`newline`:this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case`space`:this.atNewLine&&e[0]===` `&&(this.indent+=e.length);break;case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:this.atNewLine&&(this.indent+=e.length);break;case`doc-mode`:case`flow-error-end`:return;default:this.atNewLine=!1}this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let e=this.peek(1);if(this.type===`doc-end`&&e?.type!==`doc-end`){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:`doc-end`,offset:this.offset,source:this.source})}else{if(!e)return yield*this.stream();switch(e.type){case`document`:return yield*this.document(e);case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return yield*this.scalar(e);case`block-scalar`:return yield*this.blockScalar(e);case`block-map`:return yield*this.blockMap(e);case`block-seq`:return yield*this.blockSequence(e);case`flow-collection`:return yield*this.flowCollection(e);case`doc-end`:return yield*this.documentEnd(e)}yield*this.pop()}}peek(e){return this.stack[this.stack.length-e]}*pop(e){let t=e??this.stack.pop();if(!t)yield{type:`error`,offset:this.offset,source:``,message:`Tried to pop an empty stack`};else if(this.stack.length===0)yield t;else{let e=this.peek(1);switch(t.type===`block-scalar`?t.indent=`indent`in e?e.indent:0:t.type===`flow-collection`&&e.type===`document`&&(t.indent=0),t.type===`flow-collection`&&sp(t),e.type){case`document`:e.value=t;break;case`block-scalar`:e.props.push(t);break;case`block-map`:{let n=e.items[e.items.length-1];if(n.value){e.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}if(n.sep)n.value=t;else{Object.assign(n,{key:t,sep:[]}),this.onKeyLine=!n.explicitKey;return}break}case`block-seq`:{let n=e.items[e.items.length-1];n.value?e.items.push({start:[],value:t}):n.value=t;break}case`flow-collection`:{let n=e.items[e.items.length-1];!n||n.value?e.items.push({start:[],key:t,sep:[]}):n.sep?n.value=t:Object.assign(n,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((e.type===`document`||e.type===`block-map`||e.type===`block-seq`)&&(t.type===`block-map`||t.type===`block-seq`)){let n=t.items[t.items.length-1];n&&!n.sep&&!n.value&&n.start.length>0&&rp(n.start)===-1&&(t.indent===0||n.start.every(e=>e.type!==`comment`||e.indent<t.indent))&&(e.type===`document`?e.end=n.start:e.items.push({start:n.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case`directive-line`:yield{type:`directive`,offset:this.offset,source:this.source};return;case`byte-order-mark`:case`space`:case`comment`:case`newline`:yield this.sourceToken;return;case`doc-mode`:case`doc-start`:{let e={type:`document`,offset:this.offset,start:[]};this.type===`doc-start`&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case`doc-start`:rp(e.start)===-1?e.start.push(this.sourceToken):(yield*this.pop(),yield*this.step());return;case`anchor`:case`tag`:case`space`:case`comment`:case`newline`:e.start.push(this.sourceToken);return}let t=this.startBlockValue(e);t?this.stack.push(t):yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type===`map-value-ind`){let t=X(ap(this.peek(2))),n;e.end?(n=e.end,n.push(this.sourceToken),delete e.end):n=[this.sourceToken];let r={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:t,key:e,sep:n}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=r}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case`space`:case`comment`:case`newline`:e.props.push(this.sourceToken);return;case`scalar`:if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(this.onKeyLine=!1,t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){op(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){let n=!this.onKeyLine&&this.indent===e.indent,r=n&&(t.sep||t.explicitKey)&&this.type!==`seq-item-ind`,i=[];if(r&&t.sep&&!t.value){let n=[];for(let r=0;r<t.sep.length;++r){let i=t.sep[r];switch(i.type){case`newline`:n.push(r);break;case`space`:break;case`comment`:i.indent>e.indent&&(n.length=0);break;default:n.length=0}}n.length>=2&&(i=t.sep.splice(n[1]))}switch(this.type){case`anchor`:case`tag`:r||t.value?(i.push(this.sourceToken),e.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`explicit-key-ind`:!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),e.items.push({start:i,explicitKey:!0})):this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case`map-value-ind`:if(t.explicitKey){if(!t.sep){if(Y(t.start,`newline`))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let e=X(t.start);this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:null,sep:[this.sourceToken]}]})}}else if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(Y(t.sep,`map-value-ind`))this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(ip(t.key)&&!Y(t.sep,`newline`)){let e=X(t.start),n=t.key,r=t.sep;r.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:n,sep:r}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken)}else t.sep?t.value||r?e.items.push({start:i,key:null,sep:[this.sourceToken]}):Y(t.sep,`map-value-ind`)?this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);r||t.value?(e.items.push({start:i,key:n,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(n):(Object.assign(t,{key:n,sep:[]}),this.onKeyLine=!0);return}default:{let r=this.startBlockValue(e);if(r){if(r.type===`block-seq`){if(!t.explicitKey&&t.sep&&!Y(t.sep,`newline`)){yield*this.pop({type:`error`,offset:this.offset,message:`Unexpected block-seq-ind on same line with key`,source:this.source});return}}else n&&e.items.push({start:i});this.stack.push(r);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){op(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case`anchor`:case`tag`:if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case`seq-item-ind`:if(this.indent!==e.indent)break;t.value||Y(t.start,`seq-item-ind`)?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){let t=this.startBlockValue(e);if(t){this.stack.push(t);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){let t=e.items[e.items.length-1];if(this.type===`flow-error-end`){let e;do yield*this.pop(),e=this.peek(1);while(e?.type===`flow-collection`)}else if(e.end.length===0){switch(this.type){case`comma`:case`explicit-key-ind`:!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case`map-value-ind`:!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case`space`:case`comment`:case`newline`:case`anchor`:case`tag`:!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:n,sep:[]}):t.sep?this.stack.push(n):Object.assign(t,{key:n,sep:[]});return}case`flow-map-end`:case`flow-seq-end`:e.end.push(this.sourceToken);return}let n=this.startBlockValue(e);n?this.stack.push(n):(yield*this.pop(),yield*this.step())}else{let t=this.peek(2);if(t.type===`block-map`&&(this.type===`map-value-ind`&&t.indent===e.indent||this.type===`newline`&&!t.items[t.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type===`map-value-ind`&&t.type!==`flow-collection`){let n=X(ap(t));sp(e);let r=e.end.splice(1,e.end.length);r.push(this.sourceToken);let i={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:n,key:e,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return this.flowScalar(this.type);case`block-scalar-header`:return{type:`block-scalar`,offset:this.offset,indent:this.indent,props:[this.sourceToken],source:``};case`flow-map-start`:case`flow-seq-start`:return{type:`flow-collection`,offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case`seq-item-ind`:return{type:`block-seq`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case`explicit-key-ind`:{this.onKeyLine=!0;let t=X(ap(e));return t.push(this.sourceToken),{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,explicitKey:!0}]}}case`map-value-ind`:{this.onKeyLine=!0;let t=X(ap(e));return{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!==`comment`||this.indent<=t?!1:e.every(e=>e.type===`newline`||e.type===`space`)}*documentEnd(e){this.type!==`doc-mode`&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case`comma`:case`doc-start`:case`doc-end`:case`flow-seq-end`:case`flow-map-end`:case`map-value-ind`:yield*this.pop(),yield*this.step();break;case`newline`:this.onKeyLine=!1;default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop())}}};function lp(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new np||null,prettyErrors:t}}function up(e,t={}){let{lineCounter:n,prettyErrors:r}=lp(t),i=new cp(n?.addNewLine),a=new ed(t),o=Array.from(a.compose(i.parse(e)));if(r&&n)for(let t of o)t.errors.forEach(ic(e,n)),t.warnings.forEach(ic(e,n));return o.length>0?o:Object.assign([],{empty:!0},a.streamInfo())}function dp(e,t={}){let{lineCounter:n,prettyErrors:r}=lp(t),i=new cp(n?.addNewLine),a=new ed(t),o=null;for(let t of a.compose(i.parse(e),!0,e.length))if(!o)o=t;else if(o.options.logLevel!==`silent`){o.errors.push(new G(t.range.slice(0,2),`MULTIPLE_DOCS`,`Source contains multiple documents; please use YAML.parseAllDocuments()`));break}return r&&n&&(o.errors.forEach(ic(e,n)),o.warnings.forEach(ic(e,n))),o}function em(e,t,n){let r;typeof t==`function`?r=t:n===void 0&&t&&typeof t==`object`&&(n=t);let i=dp(e,n);if(!i)return null;if(i.warnings.forEach(e=>ln(i.options.logLevel,e)),i.errors.length>0){if(i.options.logLevel!==`silent`)throw i.errors[0];i.errors=[]}return i.toJS(Object.assign({reviver:r},n))}function tm(e,t,n){let r=null;if(typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t),typeof n==`string`&&(n=n.length),typeof n==`number`){let e=Math.round(n);n=e<1?void 0:e>8?{indent:8}:{indent:e}}if(e===void 0){let{keepUndefined:e}=n??t??{};if(!e)return}return d(e)&&!r?e.toString(n):new tc(e,r,n).toString(n)}var nm=e({Alias:()=>ce,CST:()=>nf,Composer:()=>ed,Document:()=>tc,Lexer:()=>tp,LineCounter:()=>np,Pair:()=>L,Parser:()=>cp,Scalar:()=>A,Schema:()=>ec,YAMLError:()=>nc,YAMLMap:()=>z,YAMLParseError:()=>G,YAMLSeq:()=>V,YAMLWarning:()=>rc,isAlias:()=>u,isCollection:()=>g,isDocument:()=>d,isMap:()=>f,isNode:()=>_,isPair:()=>p,isScalar:()=>m,isSeq:()=>h,parse:()=>em,parseAllDocuments:()=>up,parseDocument:()=>dp,stringify:()=>tm,visit:()=>S,visitAsync:()=>w});function rm(e){return[...e].sort((e,t)=>(e.order??99)-(t.order??99)).map(({lessons:e,...t})=>({...t,lessons:(e??[]).map(e=>({id:e.id,title:e.title,question:e.question,duration:e.duration,skills:e.skills??[],exerciseIds:(e.apply??[]).map(e=>e.id)}))}))}function im(e){return[...e].sort((e,t)=>(e.order??99)-(t.order??99)).map(({steps:e,...t})=>({...t,stepIds:(e??[]).map(e=>e.id)}))}function am({daily:e,weekly:t},n=new Date){let r=function(e){let t=Date.UTC(e.getUTCFullYear(),0,0);return Math.floor((e.getTime()-t)/864e5)}(n),i=Math.floor(r/7);return{date:n.toISOString().slice(0,10),week:`${n.getUTCFullYear()}-S${String(i).padStart(2,`0`)}`,daily:e.length?e[r%e.length]:null,weekly:t.length?t[i%t.length]:null}}var om=`demo@humancode.app`,sm=`humancode`,cm=`Inês Demo`,lm={onboarded:!0,area:`Sociologia`,role:`Investigador/a`,experience:`none`,mathComfort:2,interests:[`texto`,`inqueritos`],goal:`Analisar respostas abertas de um inquérito sobre habitação`,diagnosticScore:2,recommendedStart:`pensamento-computacional`,level:`Iniciação`};function um(e=new Date().toISOString()){let t=[],n=(n,r)=>{for(let e of r)t.push({kind:`exercise`,key:`pensamento-computacional/${n}/${e}`,data:{passed:!0}});t.push({kind:`lesson`,key:`pensamento-computacional/${n}`,data:{status:`completed`,completedAt:e}})};return n(`o-que-e-programar`,[`quiz-programar`,`primeiro-print`]),n(`pensar-como-programador`,[`decompor`,`ordem-passos`]),t.push({kind:`reflection`,key:`pensamento-computacional/o-que-e-programar`,data:{text:`Programar obriga-me a tornar explícitas decisões que normalmente ficam implícitas na minha análise.`}}),t.push({kind:`lesson`,key:`pensamento-computacional/algoritmos`,data:{status:`started`}}),t}var dm=`

---
_Tutor em modo offline: respostas baseadas em regras. Configura \`ANTHROPIC_API_KEY\` no servidor para ativar o tutor de IA completo._`,eh=[{keys:[`variável`,`variavel`,`variáveis`],text:'Uma **variável** é um nome que guarda um valor — como a etiqueta numa caixa de arquivo. `regiao = "Lisboa"` cria a etiqueta `regiao` e guarda lá o texto "Lisboa". Atenção: em programação, "variável" é um contentor; em estatística, é uma característica medida nos casos. As duas ideias cruzam-se quando cada coluna de um inquérito é guardada numa variável.'},{keys:[`lista`,`listas`],text:'Uma **lista** é uma sequência ordenada de valores: `respostas = ["sim", "não", "sim"]`. Pensa nela como uma coluna de uma folha de cálculo ou uma pasta de documentos numerados — a contagem começa em 0.'},{keys:[`dicionário`,`dicionario`,`dict`],text:'Um **dicionário** associa chaves a valores: `codigos = {"renda": "Custo", "bairro": "Comunidade"}`. É muito parecido com um livro de códigos (codebook) em análise qualitativa: a cada termo corresponde uma categoria.'},{keys:[`ciclo`,`for`,`loop`,`repetir`],text:'Um **ciclo `for`** repete instruções para cada elemento de uma coleção: `for resposta in respostas:` lê "para cada resposta na lista de respostas…". É o equivalente a percorrer, uma a uma, as fichas de um arquivo aplicando o mesmo procedimento.'},{keys:[`if`,`condição`,`condicao`,`condições`],text:"Uma **condição (`if`)** executa instruções apenas quando algo é verdadeiro: `if idade >= 65:`. É como um critério de inclusão num estudo: só os casos que o satisfazem entram nesta parte da análise."},{keys:[`função`,`funcao`,`funções`,`def`],text:"Uma **função** é um procedimento com nome que podes reutilizar: `def limpar(texto): ...`. Corresponde a um protocolo metodológico explícito — escrito uma vez, aplicado de forma consistente a todos os casos."},{keys:[`string`,`texto`,`str`],text:"Um **texto (string)** é uma sequência de caracteres entre aspas. Tem métodos úteis para investigação: `.lower()` (minúsculas), `.split()` (dividir em palavras), `.replace()`, `.count()`."},{keys:[`csv`],text:"Um ficheiro **CSV** é uma tabela em texto simples: cada linha é um caso e as colunas estão separadas por vírgulas. Em Python, `csv.DictReader` lê cada linha como um dicionário em que as chaves são os nomes das colunas."},{keys:[`counter`,`contar`,`frequência`,`frequencia`],text:"`collections.Counter` conta ocorrências: `Counter(palavras).most_common(10)` devolve as dez palavras mais frequentes. Lembra-te: frequência é um indício, não uma interpretação."},{keys:[`algoritmo`],text:`Um **algoritmo** é uma sequência finita e precisa de instruções para resolver um problema. Um protocolo de codificação de entrevistas, se for suficientemente explícito, já é um algoritmo.`}],th={python:`Python`,javascript:`JavaScript`,sql:`SQL`,xml:`XML`,xpath:`XPath`};function nh(e,t=`python`){let n=e.trim();if(!n)return null;if(t===`sql`)return function(e){let t=e.toUpperCase();return e.startsWith(`--`)?`Comentário: uma nota para humanos, ignorada pela base de dados.`:t.startsWith(`SELECT`)?`Escolhe as colunas a mostrar (${e.slice(6).replace(/;$/,``).trim()||`…`}). \`*\` significa todas.`:t.startsWith(`FROM`)?`Indica a tabela de onde vêm os registos: \`${e.slice(4).replace(/;$/,``).trim()}\`.`:/^(LEFT |INNER )?JOIN/.test(t)?`Junta outra tabela, emparelhando registos relacionados — como cruzar duas fichas de arquivo pelo mesmo número.`:t.startsWith(`ON`)?`Condição do cruzamento: que colunas devem coincidir entre as duas tabelas.`:t.startsWith(`WHERE`)?`Filtra: só ficam os registos em que \`${e.slice(5).replace(/;$/,``).trim()}\` é verdadeiro.`:t.startsWith(`GROUP BY`)?`Agrupa os registos com o mesmo valor, para contar ou somar por grupo (por exemplo, cartas por língua).`:t.startsWith(`HAVING`)?"Filtra os grupos depois de agregados (o `WHERE` dos grupos).":t.startsWith(`ORDER BY`)?`Ordena o resultado${/DESC/.test(t)?` por ordem decrescente`:``}.`:t.startsWith(`LIMIT`)?`Mostra apenas as primeiras linhas do resultado.`:/^(CREATE|INSERT|UPDATE|DELETE)/.test(t)?`Altera a estrutura ou o conteúdo da base de dados (aqui, numa cópia temporária).`:`Continua a instrução anterior.`}(n);if(t===`javascript`)return function(e){if(e.startsWith(`//`))return`Comentário: uma nota para humanos, ignorada pelo JavaScript.`;let t=e.match(/^(const|let|var)\s+(\w+)\s*=\s*(.+?);?$/);return t?`Cria a variável \`${t[2]}\`${t[1]===`const`?` (constante: não muda de valor)`:``} com o valor \`${t[3]}\`.`:/^function (\w+)/.test(e)?`Define a função \`${e.match(/^function (\w+)/)[1]}\`; o bloco entre chavetas é o procedimento.`:/^for\s*\(\s*(const|let)\s+(\w+)\s+of\s+(.+)\)/.test(e)?(t=e.match(/^for\s*\(\s*(const|let)\s+(\w+)\s+of\s+(.+)\)/),`Ciclo: para cada elemento de \`${t[3]}\`, guarda-o em \`${t[2]}\` e executa o bloco.`):/^if\s*\(/.test(e)?`Condição: executa o bloco só se a expressão entre parênteses for verdadeira.`:/^}?\s*else/.test(e)?`Caso contrário, executa este bloco.`:/^return\b/.test(e)?`Devolve o resultado da função.`:/console\.log\(/.test(e)?`Mostra um valor na área de resultado.`:/\.filter\(/.test(e)?"`filter` fica apenas com os elementos que cumprem a condição.":/\.map\(/.test(e)?"`map` transforma cada elemento e devolve uma lista nova.":/^}/.test(e)?`Fecha o bloco aberto acima.`:`Executa esta instrução.`}(n);if(t===`xpath`)return n.startsWith(`(:`)?null:"Expressão XPath: `//` procura em todo o documento, `/` desce um nível, `[…]` filtra e `@` lê um atributo.";if(t===`xml`)return null;if(n.startsWith(`#`))return`Comentário: uma nota para humanos, ignorada pelo Python. Boa prática para documentar decisões metodológicas.`;if(/^import |^from .* import /.test(n))return`Importa ferramentas de uma biblioteca (${n.replace(/^from |^import /,``).split(` `)[0]}) para usar no código.`;if(/^def (\w+)\((.*)\):/.test(n)){let e=n.match(/^def (\w+)\((.*)\):/);return`Define uma função chamada \`${e[1]}\`${e[2]?` que recebe ${e[2].split(`,`).map(e=>"`"+e.trim()+"`").join(`, `)}`:``}. O bloco recuado abaixo é o procedimento que ela executa.`}if(/^for (.+) in (.+):/.test(n)){let e=n.match(/^for (.+) in (.+):/);return`Ciclo: para cada elemento de \`${e[2]}\`, guarda-o em \`${e[1]}\` e executa o bloco recuado abaixo.`}if(/^while (.+):/.test(n))return"Ciclo `while`: repete o bloco enquanto a condição for verdadeira. Garante que ela muda, senão o ciclo nunca termina.";if(/^if (.+):/.test(n))return`Condição: executa o bloco seguinte apenas se \`${n.slice(3,-1).trim()}\` for verdadeiro.`;if(/^elif (.+):/.test(n))return`Caso contrário, testa uma nova condição.`;if(/^else:/.test(n))return`Caso nenhuma das condições anteriores seja verdadeira, executa este bloco.`;if(/^return\b/.test(n))return`Devolve o resultado da função: \`${n.slice(6).trim()||`nada`}\`.`;if(/^print\(/.test(n))return`Mostra um resultado na área de saída — útil para verificar o que o programa está a fazer.`;if(/^with open\(/.test(n))return`Abre um ficheiro de forma segura (é fechado automaticamente no fim do bloco).`;if(/^(\w+)\s*\+=/.test(n))return`Acrescenta ao valor atual de \`${n.split(`+=`)[0].trim()}\` (por exemplo, para ir somando uma contagem).`;if(/^(\w+)\.append\(/.test(n))return`Acrescenta um elemento ao fim da lista \`${n.split(`.`)[0]}\`.`;if(/^(\w+)\s*=[^=]/.test(n)){let[e,...t]=n.split(`=`);return`Cria (ou atualiza) a variável \`${e.trim()}\` com o valor \`${t.join(`=`).trim()}\`.`}return`Executa esta instrução.`}function rh(e,t=dm){let n=e.context??{},r=e.messages[e.messages.length-1]?.content??``;if(e.mode===`fix`){if(n.error){let e=b(n.error),r=ti(e.type,n.language),i=n.language??`python`,a=(n.code??``).split(`
`),o=e.line&&a[e.line-1]!==void 0?`

O erro foi detetado na **linha ${e.line}**:

\`\`\`${i}
${a[e.line-1]}
\`\`\``:``;return`### ${r.title} (\`${e.type}\`)

${r.explanation}${o}

Mensagem do ${th[i]??`Python`}: \`${e.message}\`

**Vamos corrigir juntos:**
${r.questions.map(e=>`- ${e}`).join(`
`)}

Depois de alterares o código, executa-o novamente e diz-me o que aconteceu.${t}`}return n.code?`Não vejo nenhum erro na última execução. Se o resultado não é o esperado, experimenta este método de depuração:

1. Escreve, numa frase, o que esperavas obter.
2. Mostra valores intermédios (\`print()\` em Python, \`console.log()\` em JavaScript, consultas mais simples em SQL) para ver o que o programa está realmente a fazer.
3. Compara o resultado com o enunciado, passo a passo.

Onde é que o comportamento começa a divergir do esperado?${t}`:`Executa o teu código primeiro; se surgir um erro, explico-te o que significa e como chegar à correção.${t}`}if(e.mode===`help`){let r=e.messages.filter(e=>e.role===`assistant`).length,i=n.hints??[];if(i.length){let e=Math.min(r,i.length-1),n=e<i.length-1?`

Se precisares, pede-me a pista seguinte.`:`

Esta é a última pista: estás muito perto!`;return`**Pista ${e+1} de ${i.length}:** ${i[e]}${n}${t}`}return`Vamos decompor o problema:

1. **Que dados tens?** Identifica a estrutura (texto, lista, tabela).
2. **Que resultado queres?** Descreve-o como se o explicasses a um colega.
3. **Que passos intermédios** levam de um ao outro? Escreve-os primeiro em português, como comentários (\`# passo 1: ...\`).
4. Traduz cada passo numa ou duas linhas de código e executa com frequência.

Qual destes passos te parece mais difícil?${t}`}let i=r.toLowerCase(),a=eh.find(e=>e.keys.some(e=>i.includes(e)));return(/linha|código|codigo|explica.*(isto|este)|o que faz/.test(i)||!a&&n.code)&&n.code?`### O teu código, linha a linha

${n.code.split(`
`).map((e,t)=>({n:t+1,l:e,e:nh(e,n.language)})).filter(e=>e.e).slice(0,25).map(e=>`${e.n}. \`${e.l.trim()}\` — ${e.e}`).join(`
`)}

**Na investigação:** cada linha corresponde a uma decisão explícita e verificável — é isso que torna uma análise computacional reprodutível.${t}`:a?`${a.text}${t}`:`Boa pergunta. Consigo explicar conceitos como variáveis, listas, dicionários, ciclos, condições, funções, texto, CSV e contagens, ou explicar o teu código linha a linha (escreve "explica o código"). O que queres compreender melhor?${t}`}var ih=[{id:`texto`,label:`Análise computacional de texto`,keywords:`entrevista.entrevistas.texto.textos.discurso.discursos.respostas abertas.resposta aberta.jornal.jornais.imprensa.notícia.notícias.narrativa.narrativas.corpus.palavra.palavras.conteúdo.tema.temas.carta.cartas.diário.diários.literatura.romance.poema.comentários.transcrição.transcrições.manifesto.parlamento`.split(`.`),reframing:`O teu material é sobretudo linguagem. Computacionalmente, isto torna-se um corpus: um conjunto de documentos que pode ser limpo, segmentado, contado e codificado — sem substituir a leitura interpretativa.`,languages:[`Python`],tools:[`Python (str, collections, re)`,`pandas`,`spaCy / NLTK para português`,`Voyant Tools para exploração rápida`],paths:[`pensamento-computacional`,`python-csh`,`humanidades-digitais`],steps:[`Reunir os documentos num formato legível por máquina (txt ou csv), com metadados (data, autor, contexto).`,`Anonimizar dados pessoais antes de qualquer análise.`,`Normalizar o texto (minúsculas, pontuação) e decidir o que conta como 'palavra'.`,`Explorar frequências e palavras-chave em contexto (concordâncias).`,`Construir um livro de códigos (codebook) e aplicar codificação assistida por computador.`,`Voltar aos excertos: validar qualitativamente o que os números sugerem.`],cautions:[`Frequência não é importância: um tema raro pode ser analiticamente central.`,`Listas de palavras (stopwords, dicionários) incorporam decisões teóricas — documenta-as.`,`Entrevistas exigem consentimento informado e anonimização rigorosa (RGPD).`]},{id:`inquerito`,label:`Análise de inquéritos e dados quantitativos`,keywords:`inquérito.inquéritos.questionário.questionários.estatística.percentagem.percentagens.amostra.desigualdade.desigualdades.rendimento.salário.censos.censo.indicador.indicadores.taxa.variável.variáveis.correlação.regressão.média.dados sociais.ine.pordata.eurostat.satisfação.escala`.split(`.`),reframing:`A tua pergunta envolve medir e comparar. Computacionalmente, trabalharás com uma tabela (casos × variáveis), produzindo distribuições, cruzamentos e visualizações — e interrogando sempre como as categorias foram construídas.`,languages:[`Python`,`R`],tools:[`pandas (Python) ou tidyverse (R)`,`statistics / scipy`,`ggplot2 ou matplotlib`,`Quarto para relatórios reproduzíveis`],paths:[`pensamento-computacional`,`python-csh`,`r-investigacao-social`],steps:[`Obter o ficheiro de dados e o respetivo dicionário de variáveis.`,`Limpar e recodificar categorias (valores em falta, 'NS/NR', escalas).`,`Descrever: frequências, percentagens, médias e medianas.`,`Cruzar variáveis (por exemplo, situação habitacional × região).`,`Visualizar com rigor: eixos honestos, bases de percentagem explícitas.`,`Só depois avançar para inferência ou modelos, conhecendo os seus pressupostos.`],cautions:[`Verifica a representatividade da amostra antes de generalizar.`,`Categorias como 'género' ou 'etnia' são construções sociais: discute como foram medidas.`,`Correlação não implica causalidade.`]},{id:`arquivo`,label:`Bases de dados e organização de arquivos`,keywords:[`arquivo`,`arquivos`,`coleção`,`coleções`,`acervo`,`registos`,`registo`,`catálogo`,`inventário`,`documentos históricos`,`paroquial`,`paroquiais`,`fontes`,`museu`,`biblioteca`,`fichas`,`metadados`,`base de dados`,`prosopografia`,`genealogia`,`notarial`],reframing:`Estás a lidar com muitas entidades relacionadas (pessoas, documentos, lugares, datas). Uma base de dados relacional permite organizá-las, interrogá-las e cruzá-las com precisão.`,languages:[`SQL`,`Python`],tools:[`SQLite / DB Browser for SQLite`,`SQL`,`OpenRefine para limpeza`,`Normas de metadados (Dublin Core)`],paths:[`pensamento-computacional`,`sql-bases-dados`,`patrimonio-digital`],steps:[`Identificar as entidades (pessoa, documento, lugar) e as relações entre elas.`,`Desenhar tabelas e definir identificadores únicos.`,`Transcrever/normalizar os registos (datas, nomes, grafias antigas).`,`Interrogar a base com consultas SQL (filtros, contagens, junções).`,`Exportar resultados para análise e visualização.`],cautions:[`Normalizar grafias históricas apaga variação que pode ser significativa: guarda sempre a forma original.`,`Os silêncios do arquivo (quem não foi registado) não aparecem nas consultas.`]},{id:`espaco`,label:`Cartografia e análise espacial`,keywords:[`mapa`,`mapas`,`território`,`territorial`,`territoriais`,`cidade`,`cidades`,`bairro`,`bairros`,`região`,`regiões`,`concelho`,`concelhos`,`freguesia`,`freguesias`,`espacial`,`geográfico`,`geografia`,`localização`,`urbano`,`urbana`,`segregação`,`gentrificação`,`mobilidade`],reframing:`A tua pergunta tem uma dimensão espacial. Ligarás dados a unidades territoriais (freguesias, concelhos) ou coordenadas e produzirás mapas que tornam visíveis padrões e desigualdades.`,languages:[`Python`,`R`,`JavaScript`],tools:[`QGIS`,`geopandas (Python) ou sf (R)`,`Leaflet (JavaScript) para mapas interativos`,`Dados abertos: INE, dados.gov.pt`],paths:[`pensamento-computacional`,`python-csh`,`humanidades-digitais`],steps:[`Obter limites administrativos (ex.: CAOP) e dados por unidade territorial.`,`Juntar dados e geometria através de um código comum.`,`Escolher classes e cores com cuidado (mapas coropléticos).`,`Interpretar padrões e testar se dependem da escala escolhida.`],cautions:[`O problema da unidade de área modificável: mudar a escala pode mudar as conclusões.`,`Mapas de pontos com moradas podem identificar pessoas — agrega ou desfoca.`]},{id:`redes`,label:`Análise de redes`,keywords:[`rede`,`redes`,`relação`,`relações`,`ligação`,`ligações`,`organizações`,`atores`,`actores`,`colaboração`,`parcerias`,`influência`,`elite`,`elites`,`comunidade`,`comunidades`,`correspondência`,`interlocking`,`conexões`],reframing:`O teu foco está nas relações. Representarás atores como nós e relações como arestas, o que permite medir centralidade, detetar comunidades e visualizar estruturas.`,languages:[`Python`,`R`],tools:[`networkx (Python)`,`igraph (R/Python)`,`Gephi para visualização`],paths:[`pensamento-computacional`,`python-csh`,`humanidades-digitais`],steps:[`Definir o que é um nó e o que conta como ligação (e com que peso).`,`Construir uma lista de arestas (quem — liga a — quem).`,`Calcular métricas (grau, intermediação) e detetar comunidades.`,`Visualizar e regressar ao contexto qualitativo das relações.`],cautions:[`As fronteiras da rede (quem incluis) determinam os resultados.`,`Uma ligação nos dados não equivale necessariamente a uma relação social significativa.`]},{id:`web`,label:`Recolha de dados digitais (web e plataformas)`,keywords:[`redes sociais`,`twitter`,`instagram`,`facebook`,`tiktok`,`youtube`,`website`,`websites`,`sites`,`online`,`scraping`,`plataforma`,`plataformas`,`fórum`,`fóruns`,`digital`,`internet`,`hashtag`,`influencers`,`reddit`],reframing:`Os teus dados estão na web. Aprenderás a recolhê-los de forma automatizada (APIs, web scraping), respeitando a lei, os termos de utilização e a ética de investigação.`,languages:[`Python`],tools:[`requests + BeautifulSoup`,`APIs oficiais das plataformas`,`pandas para organizar os dados recolhidos`],paths:[`pensamento-computacional`,`python-csh`],steps:[`Verificar os termos de utilização, o robots.txt e a existência de uma API oficial.`,`Avaliar implicações éticas e de proteção de dados (RGPD).`,`Recolher uma amostra pequena e documentar o processo.`,`Guardar os dados com metadados de recolha (data, consulta, versão).`],cautions:[`Dados públicos não são automaticamente dados eticamente utilizáveis.`,`As plataformas mudam algoritmos e acessos: a reprodutibilidade é frágil.`]},{id:`narrativa`,label:`Narrativas digitais e visualização interativa`,keywords:[`storytelling`,`narrativa digital`,`exposição`,`exposições`,`interativa`,`interativo`,`visualização interativa`,`website`,`público`,`divulgação`,`museu virtual`,`linha do tempo`,`cronologia`,`jornalismo de dados`,`multimédia`],reframing:`Queres comunicar resultados de forma interativa. JavaScript e ferramentas web permitem criar visualizações, cronologias e narrativas exploráveis pelo público.`,languages:[`JavaScript`,`HTML/CSS`],tools:[`HTML/CSS/JavaScript`,`D3.js ou Observable Plot`,`TimelineJS / StoryMapJS`,`Leaflet`],paths:[`pensamento-computacional`,`interfaces-web`,`humanidades-digitais`],steps:[`Definir a história e o público antes da tecnologia.`,`Preparar os dados num formato simples (CSV/JSON).`,`Prototipar a visualização e testá-la com leitores reais.`,`Garantir acessibilidade (texto alternativo, contraste, navegação por teclado).`],cautions:[`Toda a visualização é uma argumentação: torna explícitas as escolhas de enquadramento.`]},{id:`edicao`,label:`Edição digital e codificação de fontes textuais`,keywords:[`edição`,`edição crítica`,`edição digital`,`manuscrito`,`manuscritos`,`transcrever`,`tei`,`xml`,`codificação`,`codificar`,`anotar`,`anotação`,`epistolário`,`correspondência`,`fontes textuais`,`património textual`,`paleografia`,`variantes`,`testemunhos`,`abreviaturas`,`marginália`,`diplomática`],reframing:`Trabalhas com fontes textuais cuja forma importa. Codificá-las em XML/TEI torna explícitas as tuas decisões editoriais (abreviaturas, rasuras, entidades) e permite interrogar e publicar o texto sem perder a fidelidade à fonte.`,languages:[`XML/TEI`,`XPath`],tools:[`Diretrizes TEI P5`,`Oxygen XML Editor ou VS Code`,`XPath/XSLT`,`TEI Publisher ou EVT para publicação`],paths:[`pensamento-computacional`,`edicao-digital`,`sql-bases-dados`],steps:[`Definir os critérios de transcrição e edição (desdobrar abreviaturas? regularizar grafias?).`,`Codificar o cabeçalho TEI com a proveniência da fonte.`,`Marcar a estrutura do texto e os fenómenos relevantes (pessoas, lugares, datas, rasuras).`,`Interrogar o documento ou o corpus com XPath.`,`Publicar versões diplomática e interpretativa a partir do mesmo ficheiro.`],cautions:[`A marcação é interpretação: documenta os critérios para que outros possam discordar com conhecimento de causa.`,`Uma codificação inconsistente produz contagens silenciosamente erradas.`]},{id:`ia`,label:`Inteligência artificial e classificação automática`,keywords:[`inteligência artificial`,`ia`,`machine learning`,`aprendizagem automática`,`classificar`,`classificação`,`automatizar`,`automatização`,`modelo de linguagem`,`modelos de linguagem`,`chatgpt`,`llm`,`algoritmo`,`algoritmos`,`enviesamento`,`previsão`,`prever`],reframing:`A tua pergunta envolve automatizar julgamentos (classificar, prever, resumir). Aprenderás a usar modelos de IA como instrumentos — avaliando a sua validade, enviesamentos e transparência.`,languages:[`Python`],tools:[`Python`,`scikit-learn`,`APIs de modelos de linguagem`,`Anotação manual para validação`],paths:[`pensamento-computacional`,`python-csh`,`ia-metodos-computacionais`],steps:[`Definir categorias com clareza teórica e anotar manualmente uma amostra.`,`Testar a classificação automática contra essa anotação (validação).`,`Medir a concordância e analisar os erros sistemáticos.`,`Documentar o modelo, a versão e as instruções usadas (reprodutibilidade).`],cautions:[`Os modelos reproduzem enviesamentos dos dados de treino.`,`Sem validação humana, uma classificação automática não é um resultado científico.`]}],ah={"pensamento-computacional":`Pensamento Computacional`,"edicao-digital":`Edição Digital e Codificação de Texto`,"interfaces-web":`Interfaces Web e Visualização`,"patrimonio-digital":`Património Cultural e Tecnologias Digitais`,"python-csh":`Python para Ciências Sociais e Humanidades`,"r-investigacao-social":`R para Investigação Social`,"sql-bases-dados":`SQL e Bases de Dados`,"humanidades-digitais":`Humanidades Digitais`,"ia-metodos-computacionais":`Inteligência Artificial e Métodos Computacionais`},oh=new Set([`pensamento-computacional`,`python-csh`,`sql-bases-dados`,`edicao-digital`,`interfaces-web`]);function sh(e){let t=function(e){return` `+e.toLowerCase().replace(/[.,;:!?()"'«»]/g,` `).replace(/\s+/g,` `)+` `}(e),n=ih.map(e=>{let n=e.keywords.filter(e=>t.includes(` `+e+` `)||e.length>6&&t.includes(e));return{m:e,hits:n,score:n.length}}).filter(e=>e.score>0).sort((e,t)=>t.score-e.score),r=n.length?n.slice(0,2):[{m:ih[0],hits:[],score:0}],i=n.length===0,a=e.match(/(\d[\d.\s]*)\s*(entrevistas|respostas|documentos|textos|discursos|cartas|notícias|artigos|registos|casos|pessoas|inquiridos)/i),o=null;if(a){let e=parseInt(a[1].replace(/[.\s]/g,``),10),t=a[2].toLowerCase();o=e<30?`Com ${e} ${t}, a leitura integral continua viável. A programação ajuda sobretudo a organizar, pesquisar e documentar a análise.`:e<=1e3?`Com ${e} ${t}, a escala justifica apoio computacional (contagens, codificação assistida, pesquisa), mas uma leitura atenta de uma amostra continua essencial.`:`Com ${e} ${t}, a leitura integral torna-se impraticável: métodos computacionais (text mining, amostragem sistemática, classificação) passam a ser centrais — e a validação também.`}let s=[...new Set(r.flatMap(e=>e.m.paths))].map(e=>({id:e,title:ah[e]??e,available:oh.has(e)}));return{question:e,generic:i,methods:r.map(e=>({id:e.m.id,label:e.m.label,matched:e.hits,reframing:e.m.reframing})),scale:o,languages:[...new Set(r.flatMap(e=>e.m.languages))],tools:[...new Set(r.flatMap(e=>e.m.tools))],paths:s,steps:r[0].m.steps,cautions:[...new Set(r.flatMap(e=>e.m.cautions))],firstStep:s.find(e=>e.available)??s[0]}}var ch=e=>Object.keys(e).sort().map(t=>nm.parse(e[t])),lh=ch(Object.assign({"/content/courses/01-pensamento-computacional.yaml":`id: pensamento-computacional
order: 1
title: Pensamento Computacional
subtitle: Pensar como um programador sem deixar de pensar como cientista social
description: >
  Uma introdução aos conceitos fundamentais da programação — algoritmos, variáveis,
  condições, ciclos, funções e estruturas de dados — sempre a partir de problemas
  reais de investigação. Não é preciso saber matemática nem ter escrito código antes.
level: Introdutório
language: Python (conceitos)
hours: 6
skills_summary: [logica, dados, metodo]
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: o-que-e-programar
    title: O que é programar?
    duration: 20
    skills: [logica, metodo]
    question: >
      Se tivesses de explicar a um assistente de investigação, passo a passo,
      como organizar 500 respostas a um inquérito, o que lhe dirias?
    intro: >
      Programar é escrever instruções suficientemente precisas para que uma máquina
      as execute. Para quem investiga, é sobretudo uma forma de tornar explícito —
      e reprodutível — aquilo que fazemos com os dados.
    learn:
      - type: text
        md: |
          ## Instruções para um leitor literal

          Imagina que pedes a um colega: *"Vê quais respostas falam de habitação."*
          Ele compreende-te, porque partilha contigo contexto, intuição e a capacidade
          de interpretar. Um computador não. O computador é um **leitor absolutamente
          literal**: faz exatamente o que lhe dizes — nem mais, nem menos.

          Programar é, por isso, um exercício de **precisão**. Que palavras contam
          como "falar de habitação"? *Casa*, *renda*, *senhorio*? E *lar*? E respostas
          irónicas? Ao escrever um programa, estas decisões — que normalmente ficam
          implícitas na nossa análise — têm de ser tornadas explícitas.

      - type: callout
        variant: method
        title: Programar como gesto metodológico
        md: |
          Na investigação qualitativa fala-se de *auditabilidade*: outra pessoa deve
          conseguir perceber como chegámos às conclusões. Um programa é um protocolo
          metodológico executável — pode ser lido, discutido, criticado e repetido.

      - type: text
        md: |
          ## A tua primeira instrução

          Em Python, a instrução \`print()\` mostra uma mensagem no ecrã. O texto
          vai entre aspas, para o Python saber que é texto literal e não uma instrução.

      - type: code
        runnable: true
        caption: Carrega em "Executar" para ver o resultado.
        code: |
          print("Olá! Vamos investigar com código.")
          print("Cada linha é uma instrução, executada de cima para baixo.")

      - type: text
        md: |
          ## O que a programação não faz por ti

          A programação **não substitui** a interpretação, a teoria ou o conhecimento
          do contexto. Um programa pode contar quantas vezes a palavra *renda* aparece
          — mas não decide se isso é relevante, nem o que significa. Neste percurso,
          vais aprender as duas coisas em paralelo: a escrever código e a pensar
          criticamente sobre o que o código produz.

    experiment:
      md: |
        Altera o texto entre aspas e acrescenta novas linhas com \`print()\`.
        O que acontece se te esqueceres de fechar as aspas? Experimenta — errar
        aqui não estraga nada, e as mensagens de erro também ensinam.
      code: |
        print("A minha área é: Sociologia")
        print("Uma pergunta que me interessa:")
        print("Como é que os jovens vivem a crise da habitação?")
      suggestions:
        - Troca "Sociologia" pela tua área disciplinar.
        - Remove uma das aspas e lê a mensagem de erro.
        - Experimenta print(2 + 3) sem aspas. E com aspas?

    apply:
      - id: quiz-programar
        type: quiz
        question: Qual destas descrições se aproxima mais do que é programar?
        options:
          - text: Pedir ao computador que interprete os dados por nós.
            feedback: O computador não interpreta — executa instruções. A interpretação continua a ser trabalho teu.
          - text: Escrever instruções precisas e explícitas que uma máquina executa literalmente.
            correct: true
            feedback: Exatamente. E essa precisão obriga-nos a explicitar decisões que normalmente ficam implícitas.
          - text: Uma competência exclusivamente matemática.
            feedback: A programação envolve lógica, mas grande parte do trabalho em CSH é organizar, limpar e descrever texto e dados.
      - id: primeiro-print
        type: code
        title: Apresenta a tua investigação
        prompt: |
          Escreve um programa que mostre **pelo menos duas linhas**:
          a tua área disciplinar e uma pergunta de investigação que te interesse.
        starter: |
          # Escreve aqui as tuas instruções print()

        tests: |
          linhas = [l for l in __saida__.strip().split("\\n") if l.strip()]
          assert len(linhas) >= 2, "O programa deve mostrar pelo menos duas linhas. Usa print() duas vezes."
        hints:
          - Cada print() mostra uma linha.
          - 'O texto tem de estar entre aspas, por exemplo: print("História")'
        solution: |
          print("Área: Antropologia")
          print("Como se transmitem saberes artesanais entre gerações?")
    reflection:
      question: >
        Que partes do teu trabalho de investigação já seguem "algoritmos" implícitos
        (procedimentos que repetes sempre da mesma forma)? O que se ganha — e o que
        se perde — ao torná-los explícitos?
      prompts:
        - Pensa na forma como transcreves, codificas ou organizas fontes.
        - Há decisões interpretativas que resistem a ser escritas como regras?

  # -------------------------------------------------------------------------
  - id: pensar-como-programador
    title: Pensar como programador sem deixar de pensar como cientista social
    duration: 25
    skills: [logica, metodo]
    question: >
      Como transformar a pergunta "de que falam os inquiridos quando falam de
      habitação?" num problema que um computador consiga ajudar a resolver?
    intro: >
      O pensamento computacional assenta em quatro operações — decomposição,
      reconhecimento de padrões, abstração e algoritmos. Todas têm paralelos
      profundos com a prática de investigação.
    learn:
      - type: text
        md: |
          ## Quatro operações do pensamento computacional

          | Operação | Em programação | Na investigação social |
          |---|---|---|
          | **Decomposição** | Dividir um problema em partes menores | Operacionalizar um conceito em dimensões e indicadores |
          | **Reconhecimento de padrões** | Identificar repetições e semelhanças | Identificar temas recorrentes em entrevistas |
          | **Abstração** | Ignorar detalhes irrelevantes para o problema | Construir categorias analíticas e tipologias |
          | **Algoritmo** | Sequência de passos precisa e finita | Protocolo de recolha ou de codificação |

          Repara: não estás a aprender uma forma de pensar estranha às Ciências
          Sociais e Humanidades. Estás a reconhecer, numa linguagem nova, operações
          que já fazes.

      - type: callout
        variant: ethics
        title: O que fica de fora da abstração?
        md: |
          Toda a abstração simplifica. Quando reduzimos uma entrevista a "menciona
          renda: sim/não", ganhamos comparabilidade e perdemos nuance, tom e contexto.
          Pensar como cientista social é manter essa perda sempre visível.

      - type: text
        md: |
          ## Um exemplo decomposto

          A pergunta *"quantos inquiridos falam do custo da habitação?"* pode ser
          decomposta assim:

          1. Ter as respostas guardadas numa lista.
          2. Decidir que palavras indicam "custo" (uma decisão teórica!).
          3. Percorrer cada resposta e verificar se contém alguma dessas palavras.
          4. Contar as que contêm.

          Ainda não precisas de perceber todo o código abaixo — repara apenas
          como cada passo da decomposição corresponde a umas poucas linhas.

      - type: code
        runnable: true
        code: |
          # 1. As respostas
          respostas = [
              "A renda leva metade do meu salário.",
              "Gosto muito do meu bairro e dos vizinhos.",
              "O preço das casas é impossível para jovens.",
              "Moro longe do trabalho.",
          ]
          # 2. Palavras que indicam custo (decisão teórica)
          palavras_custo = ["renda", "preço", "caro", "salário"]
          # 3 e 4. Percorrer e contar
          contagem = 0
          for resposta in respostas:
              texto = resposta.lower()
              if any(p in texto for p in palavras_custo):
                  contagem = contagem + 1
          print("Respostas sobre custo:", contagem, "de", len(respostas))

    experiment:
      md: |
        Este é o mesmo programa. Acrescenta palavras à lista \`palavras_custo\`
        (por exemplo, "pagar") ou novas respostas, e observa como o resultado
        muda. Que palavras escolherias tu — e porquê?
      code: |
        respostas = [
            "A renda leva metade do meu salário.",
            "Gosto muito do meu bairro e dos vizinhos.",
            "O preço das casas é impossível para jovens.",
            "Moro longe do trabalho.",
            "Não consigo pagar uma casa sozinho.",
        ]
        palavras_custo = ["renda", "preço"]
        contagem = 0
        for resposta in respostas:
            if any(p in resposta.lower() for p in palavras_custo):
                contagem = contagem + 1
                print("✓", resposta)
        print("Total:", contagem)
      suggestions:
        - Acrescenta "pagar" à lista. Quantas respostas passam a contar?
        - A resposta "Moro longe do trabalho" fala de custo? Indiretamente? Como o saberias?

    apply:
      - id: decompor
        type: quiz
        question: >
          Uma investigadora agrupa 40 profissões em "manuais", "intelectuais" e
          "de serviços". Que operação do pensamento computacional está a realizar?
        options:
          - text: Decomposição
            feedback: A decomposição divide um problema em partes. Aqui trata-se de agrupar casos em categorias.
          - text: Abstração
            correct: true
            feedback: Sim — cria categorias que retêm o que é relevante para a análise e ignoram outros detalhes.
          - text: Algoritmo
            feedback: Um algoritmo é uma sequência de passos. A categorização em si é uma abstração.
      - id: ordem-passos
        type: order
        prompt: Ordena os passos para descobrir que temas aparecem num conjunto de entrevistas.
        items:
          - Anonimizar as transcrições
          - Ler uma amostra e propor categorias iniciais
          - Definir palavras e critérios para cada categoria
          - Aplicar os critérios a todas as entrevistas
          - Rever casos ambíguos e ajustar as categorias
        explanation: >
          Repara que o processo é iterativo: a revisão final pode levar-te de volta à
          definição de critérios. Algoritmos de investigação raramente são lineares.
    reflection:
      question: >
        Escolhe um conceito da tua área (por exemplo, "precariedade", "memória",
        "participação"). Como o decomporias em elementos observáveis? O que ficaria
        de fora?
      prompts:
        - Que indicadores escolherias?
        - Que dimensões do conceito resistem à operacionalização?

  # -------------------------------------------------------------------------
  - id: algoritmos
    title: Algoritmos e instruções
    duration: 25
    skills: [logica]
    question: >
      Como escrever um protocolo de anonimização de entrevistas tão preciso que
      qualquer pessoa — ou máquina — o aplique da mesma forma?
    intro: >
      Um algoritmo é uma sequência finita de instruções precisas. A ordem importa,
      e a ambiguidade é o seu principal inimigo.
    learn:
      - type: text
        md: |
          ## Precisão e ordem

          Um algoritmo tem três propriedades essenciais:

          - **Precisão** — cada passo tem uma única interpretação possível.
          - **Ordem** — os passos são executados numa sequência definida.
          - **Finitude** — termina ao fim de um número finito de passos.

          Compara duas instruções:

          > *"Retira os nomes das entrevistas."*

          > *"Para cada entrevista, substitui cada nome próprio de pessoa por um código
          > (P1, P2…), regista a correspondência numa tabela guardada separadamente
          > e verifica também alcunhas e nomes de locais que permitam identificar alguém."*

          A segunda é muito mais próxima de um algoritmo. Ainda assim, "nome que permita
          identificar alguém" exige julgamento: é aí que o investigador continua
          indispensável.

      - type: text
        md: |
          ## O Python executa de cima para baixo

          Num programa, as instruções são executadas pela ordem em que aparecem.
          Uma instrução só pode usar algo que já tenha sido criado antes.
          Vê a animação abaixo, passo a passo.

      - type: animation
        title: Execução passo a passo
        code: |
          entrevistas = 12
          anonimizadas = 5
          em_falta = entrevistas - anonimizadas
          print("Faltam", em_falta)
        frames:
          - line: 1
            vars: { entrevistas: 12 }
            note: Cria-se a variável entrevistas com o valor 12.
          - line: 2
            vars: { entrevistas: 12, anonimizadas: 5 }
            note: Cria-se a variável anonimizadas.
          - line: 3
            vars: { entrevistas: 12, anonimizadas: 5, em_falta: 7 }
            note: O Python calcula 12 - 5 e guarda o resultado em em_falta.
          - line: 4
            vars: { entrevistas: 12, anonimizadas: 5, em_falta: 7 }
            out: Faltam 7
            note: print() mostra o resultado.

      - type: callout
        variant: tip
        title: Pseudocódigo
        md: |
          Antes de escrever código, escreve os passos em português, como comentários
          (linhas que começam por \`#\`). Este "pseudocódigo" é uma ponte entre o teu
          raciocínio metodológico e a linguagem de programação.

    experiment:
      md: |
        Troca a ordem das linhas 1 e 3 e executa. Lê a mensagem de erro:
        o Python queixa-se de um nome que ainda não conhece. Depois repõe a ordem.
      code: |
        total_documentos = 120
        digitalizados = 85
        percentagem = digitalizados / total_documentos * 100
        print("Digitalizado:", round(percentagem, 1), "%")
      suggestions:
        - Move a linha do print() para o início. O que acontece?
        - Altera o número de documentos digitalizados.

    apply:
      - id: ambiguidade
        type: quiz
        question: Qual destas instruções é menos ambígua (mais próxima de um algoritmo)?
        options:
          - text: Seleciona as respostas mais interessantes.
            feedback: '"Interessante" depende de quem lê — não é um critério operacional.'
          - text: Seleciona as respostas que tenham mais de 20 palavras e mencionem "renda" ou "senhorio".
            correct: true
            feedback: Critérios explícitos e verificáveis. Outra pessoa obteria a mesma seleção.
          - text: Seleciona algumas respostas representativas.
            feedback: '"Algumas" e "representativas" exigem definição (quantas? segundo que critério?).'
      - id: reordenar
        type: code
        title: Repor a ordem
        prompt: |
          As linhas deste programa estão fora de ordem e por isso dá erro.
          Reordena-as para que o programa calcule e mostre quantas cartas de um
          arquivo ainda estão por catalogar. No fim, a variável \`por_catalogar\`
          deve valer \`340\`.
        starter: |
          print("Cartas por catalogar:", por_catalogar)
          por_catalogar = total_cartas - catalogadas
          total_cartas = 1200
          catalogadas = 860
        tests: |
          assert "por_catalogar" in dir(), "A variável por_catalogar não foi criada."
          assert por_catalogar == 340, f"por_catalogar deveria ser 340, mas é {por_catalogar}."
          assert "340" in __saida__, "O programa deve mostrar o resultado com print()."
        hints:
          - Uma variável só pode ser usada depois de ser criada.
          - Primeiro os dados (total_cartas, catalogadas), depois o cálculo, por fim o print().
        solution: |
          total_cartas = 1200
          catalogadas = 860
          por_catalogar = total_cartas - catalogadas
          print("Cartas por catalogar:", por_catalogar)
    reflection:
      question: >
        Escreve, em 4 a 6 passos, o "algoritmo" de um procedimento que usas na tua
        investigação. Onde é que a precisão se torna difícil?
      prompts:
        - Que passos exigem julgamento humano?
        - Como documentarias esse julgamento para que outros o compreendam?

  # -------------------------------------------------------------------------
  - id: variaveis
    title: Variáveis e tipos de dados
    duration: 30
    skills: [logica, dados]
    question: >
      Como guardar a informação de um inquirido — idade, região, rendimento,
      satisfação — de forma que o computador a possa tratar corretamente?
    intro: >
      Variáveis são nomes que guardam valores. Cada valor tem um tipo (texto,
      número inteiro, número decimal, verdadeiro/falso) — e o tipo determina
      o que podemos fazer com ele.
    learn:
      - type: text
        md: |
          ## Uma etiqueta numa caixa de arquivo

          Uma variável funciona como uma etiqueta colada numa caixa. Escrevemos o
          nome à esquerda, o sinal \`=\` e o valor à direita:

          \`\`\`python
          regiao = "Porto"
          idade = 34
          \`\`\`

          O sinal \`=\` **não** significa igualdade matemática: significa *"guarda
          na caixa com esta etiqueta"*. Por isso podemos escrever \`contagem = contagem + 1\`
          (pega no valor atual, soma 1, guarda de novo).

      - type: animation
        title: Atribuir e atualizar
        code: |
          entrevistas = 0
          entrevistas = entrevistas + 1
          entrevistas = entrevistas + 1
          print(entrevistas)
        frames:
          - line: 1
            vars: { entrevistas: 0 }
            note: A caixa "entrevistas" recebe o valor 0.
          - line: 2
            vars: { entrevistas: 1 }
            note: Lê-se o valor atual (0), soma-se 1 e guarda-se o resultado.
          - line: 3
            vars: { entrevistas: 2 }
            note: O mesmo procedimento — é assim que se fazem contagens.
          - line: 4
            vars: { entrevistas: 2 }
            out: "2"

      - type: text
        md: |
          ## Tipos de dados

          | Tipo | Exemplo | Uso típico em CSH |
          |---|---|---|
          | \`str\` (texto) | \`"Lisboa"\` | respostas abertas, nomes, categorias |
          | \`int\` (inteiro) | \`34\` | idades, contagens, anos |
          | \`float\` (decimal) | \`1250.5\` | rendimentos, percentagens |
          | \`bool\` (lógico) | \`True\` / \`False\` | "tem contrato?", "respondeu?" |

          A função \`type()\` diz-te o tipo de um valor. E podes converter:
          \`int("34")\` transforma o texto \`"34"\` no número \`34\`.

      - type: code
        runnable: true
        code: |
          nome = "P07"            # código anonimizado
          idade = 34
          rendimento = 1250.50
          tem_contrato = False
          print(type(nome), type(idade), type(rendimento), type(tem_contrato))
          # f-strings: texto com valores inseridos entre chavetas
          print(f"O inquirido {nome} tem {idade} anos.")

      - type: callout
        variant: method
        title: Tipo de dados ≠ nível de medida
        md: |
          Uma escala de satisfação de 1 a 5 é guardada como \`int\`, mas é uma variável
          **ordinal**: a distância entre 1 e 2 não é necessariamente igual à distância
          entre 4 e 5. O Python deixa-te calcular a média — a decisão sobre se essa
          média faz sentido é metodológica, não técnica.

      - type: callout
        variant: tip
        title: Os dados chegam muitas vezes como texto
        md: |
          Quando lês um ficheiro, os números vêm como texto (\`"1250"\`). Somar
          \`"1250" + "800"\` dá \`"1250800"\` — junta os textos! Converte primeiro com
          \`int()\` ou \`float()\`.

    experiment:
      md: |
        Experimenta somar texto com texto, número com número e texto com número.
        Lê com atenção os erros: dizem-te exatamente que tipos estão em conflito.
      code: |
        rendimento_texto = "1250"
        subsidio = 200
        # Descomenta (remove o #) uma linha de cada vez:
        # print(rendimento_texto + subsidio)
        # print(rendimento_texto + "200")
        print(int(rendimento_texto) + subsidio)
      suggestions:
        - Remove o # da primeira linha comentada. Que erro aparece?
        - Experimenta float("1250,50") — com vírgula. Porque falha? (Dica - o Python usa ponto decimal.)

    apply:
      - id: tipo-escala
        type: quiz
        question: >
          A variável "satisfação com a habitação" (1 = muito insatisfeito, 5 = muito
          satisfeito) é guardada como número inteiro. Qual a afirmação correta?
        options:
          - text: Como é um int, a média é sempre a medida mais adequada.
            feedback: O tipo técnico não determina o nível de medida. Para dados ordinais, a mediana e a distribuição são frequentemente mais adequadas.
          - text: É uma variável ordinal guardada como inteiro; calcular a média exige justificação.
            correct: true
            feedback: Exato. O Python calcula a média — a interpretação é responsabilidade tua.
          - text: Devia ser guardada como texto para evitar cálculos.
            feedback: Guardar como texto dificultaria ordenar e comparar. O importante é usar os números com consciência.
      - id: ficha-inquirido
        type: code
        title: Ficha de um inquirido
        prompt: |
          Cria quatro variáveis para descrever um inquirido:

          - \`codigo\` com o texto \`"R12"\`
          - \`idade\` com o número inteiro \`27\`
          - \`regiao\` com o texto \`"Algarve"\`
          - \`rendimento\` com o número decimal \`980.0\`

          Depois mostra a frase: \`R12 tem 27 anos e vive no Algarve.\` usando uma f-string.
        starter: |
          # Cria as variáveis aqui


          # Mostra a frase com uma f-string

        tests: |
          assert codigo == "R12", "codigo deve ser o texto 'R12'."
          assert isinstance(idade, int) and idade == 27, "idade deve ser o número inteiro 27 (sem aspas)."
          assert regiao == "Algarve", "regiao deve ser o texto 'Algarve'."
          assert isinstance(rendimento, float) and rendimento == 980.0, "rendimento deve ser o decimal 980.0."
          assert "R12 tem 27 anos e vive no Algarve." in __saida__, "A frase mostrada não corresponde ao pedido. Confirma espaços e pontuação."
        hints:
          - 'Texto entre aspas: codigo = "R12". Números sem aspas: idade = 27.'
          - 'Uma f-string começa com f antes das aspas: print(f"{codigo} tem ...")'
        solution: |
          codigo = "R12"
          idade = 27
          regiao = "Algarve"
          rendimento = 980.0
          print(f"{codigo} tem {idade} anos e vive no {regiao}.")
      - id: rendimento-anual
        type: code
        title: Do texto ao número
        prompt: |
          Num ficheiro, o rendimento mensal chegou como texto: \`"1150"\`.
          Em Portugal, muitos salários são pagos 14 vezes por ano.
          Converte o valor para número e guarda o rendimento anual na variável
          \`rendimento_anual\`. Mostra-o com \`print()\`.
        starter: |
          rendimento_mensal = "1150"

        tests: |
          assert "rendimento_anual" in dir(), "Cria a variável rendimento_anual."
          assert rendimento_anual == 16100, f"O rendimento anual deveria ser 16100, mas obtiveste {rendimento_anual!r}. Converteste o texto para número?"
          assert "16100" in __saida__, "Mostra o resultado com print()."
        hints:
          - Usa int() para converter o texto em número.
          - Multiplica por 14 com o operador *.
        solution: |
          rendimento_mensal = "1150"
          rendimento_anual = int(rendimento_mensal) * 14
          print(rendimento_anual)
    reflection:
      question: >
        Pensa numa variável que uses (ou que gostarias de usar) na tua investigação.
        Que tipo de dados teria? E que nível de medida? Há tensões entre as duas classificações?
      prompts:
        - Exemplos - escolaridade, classe social, religião, ano de publicação.
        - Que informação se perde ao codificar uma categoria como número?

  # -------------------------------------------------------------------------
  - id: condicoes-ciclos
    title: Condições e ciclos
    duration: 35
    skills: [logica, dados]
    question: >
      Como percorrer automaticamente centenas de respostas e aplicar a cada uma
      o mesmo critério de classificação?
    intro: >
      Condições permitem tomar decisões (se… então…). Ciclos permitem repetir um
      procedimento para cada elemento de um conjunto. Juntos, são o coração da
      automatização.
    learn:
      - type: text
        md: |
          ## Condições: critérios explícitos

          \`\`\`python
          if idade < 30:
              print("Jovem adulto")
          elif idade < 65:
              print("Adulto")
          else:
              print("Sénior")
          \`\`\`

          Repara em três detalhes de gramática: os **dois pontos** no fim da linha
          da condição, o **recuo** (4 espaços) das linhas que pertencem ao bloco, e
          a palavra \`elif\` (abreviatura de *else if*).

          Operadores de comparação: \`==\` (igual), \`!=\` (diferente), \`<\`, \`>\`, \`<=\`, \`>=\`.
          Para texto, \`in\` verifica se um texto contém outro: \`"renda" in resposta\`.
          Podes combinar condições com \`and\` e \`or\`.

      - type: callout
        variant: method
        title: Quem define os cortes?
        md: |
          Porquê 30 anos e não 35? Os limites de uma classificação são decisões
          teóricas (ou institucionais, como as do INE). O código torna-os visíveis —
          e, por isso, discutíveis. Isto é uma vantagem, não um problema.

      - type: text
        md: |
          ## Ciclos: o mesmo procedimento, muitos casos

          Um ciclo \`for\` lê-se como *"para cada… em…"*:

          \`\`\`python
          for resposta in respostas:
              print(resposta)
          \`\`\`

          Um padrão muito comum é o **acumulador**: uma variável que começa em zero e
          vai sendo atualizada dentro do ciclo.

      - type: animation
        title: O padrão acumulador
        code: |
          idades = [22, 41, 27]
          jovens = 0
          for idade in idades:
              if idade < 30:
                  jovens = jovens + 1
          print(jovens)
        frames:
          - line: 1
            vars: { idades: "[22, 41, 27]" }
          - line: 2
            vars: { idades: "[22, 41, 27]", jovens: 0 }
            note: O acumulador começa em zero.
          - line: 3
            vars: { idades: "[22, 41, 27]", jovens: 0, idade: 22 }
            note: Primeira volta do ciclo - idade = 22.
          - line: 5
            vars: { idades: "[22, 41, 27]", jovens: 1, idade: 22 }
            note: 22 < 30 é verdadeiro, logo soma-se 1.
          - line: 3
            vars: { idades: "[22, 41, 27]", jovens: 1, idade: 41 }
            note: Segunda volta - idade = 41.
          - line: 4
            vars: { idades: "[22, 41, 27]", jovens: 1, idade: 41 }
            note: 41 < 30 é falso; o bloco do if é ignorado.
          - line: 3
            vars: { idades: "[22, 41, 27]", jovens: 1, idade: 27 }
            note: Terceira volta - idade = 27.
          - line: 5
            vars: { idades: "[22, 41, 27]", jovens: 2, idade: 27 }
            note: 27 < 30, soma-se 1.
          - line: 6
            vars: { idades: "[22, 41, 27]", jovens: 2, idade: 27 }
            out: "2"
            note: O ciclo terminou; mostra-se o resultado.

      - type: callout
        variant: tip
        title: Cuidado com ciclos infinitos
        md: |
          Existe também o ciclo \`while\` ("enquanto"), que repete enquanto uma condição
          for verdadeira. Se a condição nunca mudar, o ciclo nunca termina. Neste
          ambiente, a execução é interrompida automaticamente ao fim de alguns segundos.

    experiment:
      md: |
        Este programa classifica respostas como mencionando (ou não) o tema
        "transportes". Altera as palavras-chave e as respostas. Consegues criar
        uma resposta que fala de transportes mas escapa ao critério?
      code: |
        respostas = [
            "Perco duas horas por dia em transportes.",
            "O comboio à noite é raro e inseguro.",
            "A renda subiu muito este ano.",
            "Dependo do carro para tudo.",
        ]
        chaves = ["transporte", "comboio", "autocarro", "metro"]
        for r in respostas:
            texto = r.lower()
            menciona = False
            for chave in chaves:
                if chave in texto:
                    menciona = True
            if menciona:
                print("[TRANSPORTES]", r)
            else:
                print("[ -- ]", r)
      suggestions:
        - '"Dependo do carro para tudo" fala de mobilidade? Acrescenta "carro" às chaves.'
        - Escreve uma resposta como "Vou a pé para o trabalho". Devia contar?

    apply:
      - id: contar-jovens
        type: code
        title: Quantos inquiridos têm menos de 30 anos?
        prompt: |
          Usando um ciclo \`for\` e o padrão acumulador, conta quantas idades da lista
          \`idades\` são **inferiores a 30**. Guarda o resultado na variável \`jovens\`
          e mostra-o.
        starter: |
          idades = [24, 37, 29, 52, 19, 30, 45, 22, 61, 28]
          jovens = 0
          # percorre as idades aqui

          print(jovens)
        tests: |
          assert jovens == 5, f"Deviam ser 5 inquiridos com menos de 30 anos, mas obtiveste {jovens}. Atenção: 30 não é inferior a 30."
          assert "for" in __codigo__, "Usa um ciclo for para percorrer a lista."
        hints:
          - 'Começa com: for idade in idades:'
          - 'Dentro do ciclo (com recuo), testa: if idade < 30:'
          - Dentro do if (com mais recuo), atualiza o acumulador - jovens = jovens + 1
        solution: |
          idades = [24, 37, 29, 52, 19, 30, 45, 22, 61, 28]
          jovens = 0
          for idade in idades:
              if idade < 30:
                  jovens = jovens + 1
          print(jovens)
      - id: mencoes-renda
        type: code
        title: Respostas que mencionam a renda
        prompt: |
          Percorre a lista \`respostas\` e conta quantas mencionam a palavra **"renda"**,
          independentemente de maiúsculas ou minúsculas. Guarda o total em \`total_renda\`.
          Mostra cada resposta que menciona a renda.
        starter: |
          respostas = [
              "A Renda leva metade do salário.",
              "Gosto do meu bairro.",
              "Pago uma renda antiga que me protege.",
              "O senhorio não faz obras.",
              "RENDA, transportes, tudo caro!",
          ]
          total_renda = 0

          print("Total:", total_renda)
        tests: |
          assert total_renda == 3, f"Deviam ser 3 respostas, obtiveste {total_renda}. Usaste .lower() para ignorar maiúsculas?"
        hints:
          - O método .lower() converte um texto para minúsculas - "RENDA".lower() dá "renda".
          - 'Testa: if "renda" in resposta.lower():'
        solution: |
          respostas = [
              "A Renda leva metade do salário.",
              "Gosto do meu bairro.",
              "Pago uma renda antiga que me protege.",
              "O senhorio não faz obras.",
              "RENDA, transportes, tudo caro!",
          ]
          total_renda = 0
          for resposta in respostas:
              if "renda" in resposta.lower():
                  total_renda += 1
                  print(resposta)
          print("Total:", total_renda)
      - id: quiz-limites
        type: quiz
        question: >
          Um programa classifica como "precário" quem tem contrato inferior a 12 meses.
          Qual é a crítica metodológica mais pertinente?
        options:
          - text: O código está errado porque devia usar while em vez de if.
            feedback: Não se trata de uma questão técnica — if é adequado.
          - text: A precariedade é multidimensional; um único corte na duração do contrato pode esconder outras formas de precariedade.
            correct: true
            feedback: Sim. A solução é tecnicamente correta, mas a operacionalização do conceito é discutível.
          - text: Não há crítica possível, porque o computador é objetivo.
            feedback: O computador executa critérios definidos por pessoas. A "objetividade" é a das escolhas que lá pusemos.
    reflection:
      question: >
        Os critérios que escreveste nos exercícios (palavras-chave, cortes de idade)
        são simples. Em que casos reais falhariam? Como poderias detetar esses falhanços?
      prompts:
        - Pensa em ironia, negações ("não pago renda"), sinónimos, erros ortográficos.
        - Qual o papel da leitura qualitativa de uma amostra?

  # -------------------------------------------------------------------------
  - id: funcoes
    title: Funções
    duration: 30
    skills: [logica, metodo]
    question: >
      Como garantir que o mesmo procedimento de classificação é aplicado de forma
      idêntica a todos os casos — hoje, daqui a um ano, e por outra investigadora?
    intro: >
      Uma função é um procedimento com nome, que recebe dados de entrada e devolve
      um resultado. É o equivalente computacional de um protocolo metodológico.
    learn:
      - type: text
        md: |
          ## Definir uma função

          \`\`\`python
          def faixa_etaria(idade):
              if idade < 30:
                  return "Jovem"
              return "Não jovem"
          \`\`\`

          - \`def\` anuncia a definição de uma função.
          - \`faixa_etaria\` é o nome; \`idade\` é o **parâmetro** (o dado de entrada).
          - \`return\` devolve o resultado e termina a função.

          Depois de definida, usa-se assim: \`faixa_etaria(24)\` devolve \`"Jovem"\`.

          Já usaste funções feitas por outras pessoas: \`print()\`, \`len()\`, \`int()\`,
          \`type()\`. Agora vais escrever as tuas.

      - type: animation
        title: Chamar uma função
        code: |
          def percentagem(parte, total):
              return parte / total * 100

          p = percentagem(15, 60)
          print(p)
        frames:
          - line: 1
            vars: {}
            note: A função é definida, mas ainda não executada.
          - line: 4
            vars: {}
            note: A função é chamada com parte = 15 e total = 60.
          - line: 2
            vars: { parte: 15, total: 60 }
            note: Dentro da função, calcula-se 15 / 60 * 100.
          - line: 4
            vars: { p: 25.0 }
            note: O valor devolvido (25.0) é guardado em p.
          - line: 5
            vars: { p: 25.0 }
            out: "25.0"

      - type: callout
        variant: method
        title: Funções e reprodutibilidade
        md: |
          Se a regra de classificação estiver escrita uma única vez numa função,
          qualquer alteração (mudar o corte de 30 para 35 anos) aplica-se a todos os
          casos de uma só vez — e fica registada. Escreve uma linha de documentação
          (docstring) a explicar a decisão.

      - type: code
        runnable: true
        code: |
          def limpar(texto):
              """Normaliza uma resposta: minúsculas e sem espaços nas pontas."""
              return texto.lower().strip()

          respostas = ["  Renda Cara ", "BAIRRO tranquilo", "transportes  "]
          for r in respostas:
              print(repr(limpar(r)))

    experiment:
      md: |
        Esta função classifica o tipo de vínculo laboral a partir da duração do contrato.
        Altera os cortes e acrescenta uma nova categoria. Repara como só precisas
        de mudar um sítio para alterar todas as classificações.
      code: |
        def vinculo(meses):
            """Classifica o vínculo pela duração do contrato (0 = sem contrato)."""
            if meses == 0:
                return "Sem contrato"
            elif meses < 12:
                return "Contrato curto"
            else:
                return "Contrato longo"

        contratos = [0, 6, 24, 3, 36, 0, 12]
        for m in contratos:
            print(m, "meses ->", vinculo(m))
      suggestions:
        - Acrescenta a categoria "Efetivo" para contratos de 999 meses (sem termo).
        - O que muda se o corte for 6 meses em vez de 12?

    apply:
      - id: funcao-faixa
        type: code
        title: Escrever faixa_etaria()
        prompt: |
          Escreve uma função \`faixa_etaria(idade)\` que devolva:

          - \`"18-29"\` para idades até 29,
          - \`"30-44"\` para idades de 30 a 44,
          - \`"45-64"\` para idades de 45 a 64,
          - \`"65+"\` para 65 ou mais.

          A função deve **devolver** o texto com \`return\` (não basta fazer \`print\`).
        starter: |
          def faixa_etaria(idade):
              # escreve aqui as condições
              pass

          print(faixa_etaria(24), faixa_etaria(44), faixa_etaria(50), faixa_etaria(70))
        tests: |
          assert faixa_etaria(18) == "18-29", "faixa_etaria(18) deveria devolver '18-29'."
          assert faixa_etaria(29) == "18-29", "faixa_etaria(29) deveria devolver '18-29'."
          assert faixa_etaria(30) == "30-44", "faixa_etaria(30) deveria devolver '30-44'."
          assert faixa_etaria(44) == "30-44", "faixa_etaria(44) deveria devolver '30-44'."
          assert faixa_etaria(45) == "45-64", "faixa_etaria(45) deveria devolver '45-64'."
          assert faixa_etaria(64) == "45-64", "faixa_etaria(64) deveria devolver '45-64'."
          assert faixa_etaria(65) == "65+", "faixa_etaria(65) deveria devolver '65+'."
          assert faixa_etaria(90) == "65+", "faixa_etaria(90) deveria devolver '65+'."
        hints:
          - Usa if / elif / else, do grupo mais novo para o mais velho.
          - '"Até 29" pode escrever-se idade < 30 ou idade <= 29.'
          - Cada ramo termina com return e o texto da faixa.
        solution: |
          def faixa_etaria(idade):
              if idade < 30:
                  return "18-29"
              elif idade < 45:
                  return "30-44"
              elif idade < 65:
                  return "45-64"
              else:
                  return "65+"
      - id: funcao-palavras
        type: code
        title: Quantas palavras tem uma resposta?
        prompt: |
          Escreve a função \`contar_palavras(texto)\` que devolve o número de palavras
          de um texto. Usa o método \`.split()\`, que divide um texto nos espaços e
          devolve uma lista, e a função \`len()\`.
        starter: |
          def contar_palavras(texto):
              pass

          print(contar_palavras("A renda leva metade do meu salário"))
        tests: |
          assert contar_palavras("A renda leva metade do meu salário") == 7, "A frase de exemplo tem 7 palavras."
          assert contar_palavras("habitação") == 1, "Uma única palavra deve devolver 1."
          assert contar_palavras("  muitos   espaços  aqui ") == 3, "O .split() sem argumentos ignora espaços repetidos — devia devolver 3."
        hints:
          - texto.split() devolve uma lista de palavras.
          - len(lista) devolve o número de elementos.
        solution: |
          def contar_palavras(texto):
              return len(texto.split())
    reflection:
      question: >
        Se tivesses de partilhar com outra investigadora a tua função de classificação,
        que informação incluirias na documentação para que ela compreendesse — e
        pudesse contestar — as tuas decisões?
      prompts:
        - Fontes dos critérios (literatura, INE, decisão própria).
        - Casos-limite e como foram tratados.

  # -------------------------------------------------------------------------
  - id: estruturas-dados
    title: Estruturas de dados
    duration: 35
    skills: [dados, logica]
    question: >
      Como organizar um catálogo de cartas de um arquivo — com autor, destinatário,
      ano e local — para depois o pesquisar e cruzar?
    intro: >
      Listas guardam sequências; dicionários associam chaves a valores; uma lista
      de dicionários é, na prática, uma tabela. Escolher a estrutura certa é
      escolher como pensar os dados.
    learn:
      - type: text
        md: |
          ## Listas

          \`\`\`python
          anos = [1885, 1891, 1902, 1910]
          anos[0]        # 1885 — a contagem começa no 0!
          len(anos)      # 4
          anos.append(1923)
          \`\`\`

          ## Dicionários: o livro de códigos

          Um dicionário associa **chaves** a **valores**, como um livro de códigos
          (codebook) na análise qualitativa:

          \`\`\`python
          codebook = {
              "renda": "Custo da habitação",
              "senhorio": "Relação com proprietários",
              "bairro": "Comunidade e território",
          }
          codebook["renda"]   # "Custo da habitação"
          \`\`\`

          ## Uma lista de dicionários é uma tabela

          Cada dicionário é uma linha (um caso); as chaves são as colunas (as variáveis).

      - type: code
        runnable: true
        code: |
          cartas = [
              {"autor": "Maria", "destinatario": "António", "ano": 1889, "local": "Porto"},
              {"autor": "António", "destinatario": "Maria", "ano": 1890, "local": "Rio de Janeiro"},
              {"autor": "Maria", "destinatario": "Irmã Luísa", "ano": 1902, "local": "Braga"},
          ]
          for carta in cartas:
              print(carta["ano"], "-", carta["autor"], "escreve de", carta["local"])

      - type: text
        md: |
          ## Contar com um dicionário

          Um uso muito frequente: contar quantas vezes aparece cada categoria.

          \`\`\`python
          contagem = {}
          for local in ["Porto", "Braga", "Porto"]:
              contagem[local] = contagem.get(local, 0) + 1
          # {'Porto': 2, 'Braga': 1}
          \`\`\`

          \`contagem.get(local, 0)\` devolve o valor atual — ou 0 se a chave ainda não existir.

      - type: callout
        variant: ethics
        title: A estrutura também é uma teoria
        md: |
          Um campo "género" com apenas duas opções, ou um campo "profissão" que
          regista só a ocupação do chefe de família, inscrevem na estrutura dos dados
          uma visão do mundo. Nos arquivos históricos, estas escolhas foram muitas
          vezes feitas por outros — conhecê-las faz parte da crítica das fontes.

    experiment:
      md: |
        Explora o catálogo: filtra as cartas por local, conta autores, acrescenta
        novas cartas. Os conjuntos (\`set\`) dão-te os valores únicos.
      code: |
        cartas = [
            {"autor": "Maria", "ano": 1889, "local": "Porto"},
            {"autor": "António", "ano": 1890, "local": "Rio de Janeiro"},
            {"autor": "Maria", "ano": 1902, "local": "Braga"},
            {"autor": "Joaquim", "ano": 1895, "local": "Rio de Janeiro"},
            {"autor": "Maria", "ano": 1911, "local": "Porto"},
        ]
        autores_unicos = set(c["autor"] for c in cartas)
        print("Autores:", autores_unicos)

        por_local = {}
        for c in cartas:
            por_local[c["local"]] = por_local.get(c["local"], 0) + 1
        print("Cartas por local:", por_local)
      suggestions:
        - Mostra só as cartas escritas antes de 1900.
        - Conta cartas por autor em vez de por local.

    apply:
      - id: contar-situacoes
        type: code
        title: Contar categorias com um dicionário
        prompt: |
          Conta quantos inquiridos há em cada situação habitacional e guarda o
          resultado no dicionário \`contagem\` (chave = situação, valor = número de casos).
        starter: |
          situacoes = ["Arrendamento", "Casa própria", "Arrendamento", "Casa dos pais",
                       "Arrendamento", "Quarto partilhado", "Casa própria", "Arrendamento"]
          contagem = {}

          print(contagem)
        tests: |
          esperado = {"Arrendamento": 4, "Casa própria": 2, "Casa dos pais": 1, "Quarto partilhado": 1}
          assert contagem == esperado, f"Esperava {esperado}, obtive {contagem}."
        hints:
          - Percorre a lista com for situacao in situacoes.
          - contagem[situacao] = contagem.get(situacao, 0) + 1
        solution: |
          situacoes = ["Arrendamento", "Casa própria", "Arrendamento", "Casa dos pais",
                       "Arrendamento", "Quarto partilhado", "Casa própria", "Arrendamento"]
          contagem = {}
          for situacao in situacoes:
              contagem[situacao] = contagem.get(situacao, 0) + 1
          print(contagem)
      - id: filtrar-cartas
        type: code
        title: Pesquisar no arquivo
        prompt: |
          Cria uma lista \`autores_seculo_xix\` com o **autor** de cada carta escrita
          **antes de 1900**, pela ordem em que aparecem no catálogo.
        starter: |
          cartas = [
              {"autor": "Maria", "ano": 1889, "local": "Porto"},
              {"autor": "António", "ano": 1890, "local": "Rio de Janeiro"},
              {"autor": "Maria", "ano": 1902, "local": "Braga"},
              {"autor": "Joaquim", "ano": 1895, "local": "Rio de Janeiro"},
              {"autor": "Luísa", "ano": 1900, "local": "Lisboa"},
          ]
          autores_seculo_xix = []

          print(autores_seculo_xix)
        tests: |
          assert autores_seculo_xix == ["Maria", "António", "Joaquim"], f"Esperava ['Maria', 'António', 'Joaquim'], obtive {autores_seculo_xix}. (1900 não é antes de 1900.)"
        hints:
          - Percorre as cartas e testa carta["ano"] < 1900.
          - Usa autores_seculo_xix.append(carta["autor"]).
        solution: |
          cartas = [
              {"autor": "Maria", "ano": 1889, "local": "Porto"},
              {"autor": "António", "ano": 1890, "local": "Rio de Janeiro"},
              {"autor": "Maria", "ano": 1902, "local": "Braga"},
              {"autor": "Joaquim", "ano": 1895, "local": "Rio de Janeiro"},
              {"autor": "Luísa", "ano": 1900, "local": "Lisboa"},
          ]
          autores_seculo_xix = []
          for carta in cartas:
              if carta["ano"] < 1900:
                  autores_seculo_xix.append(carta["autor"])
          print(autores_seculo_xix)
      - id: quiz-estrutura
        type: quiz
        question: Qual a estrutura mais adequada para um livro de códigos que associa palavras-chave a temas?
        options:
          - text: Uma lista de números.
            feedback: Uma lista guarda uma sequência; não associa diretamente termos a temas.
          - text: Um dicionário (chave = palavra-chave, valor = tema).
            correct: true
            feedback: Sim. Permite consultar rapidamente o tema de qualquer palavra-chave.
          - text: Uma única string com tudo escrito.
            feedback: Seria difícil de consultar e manter.
    reflection:
      question: >
        Pensa numa fonte com que trabalhas (entrevistas, processos, fotografias,
        jornais). Que "colunas" terias de criar para a organizar numa tabela? Que
        aspetos da fonte não cabem nessa estrutura?
      prompts:
        - Que identificador único usarias para cada caso?
        - Como lidarias com informação incerta (datas aproximadas, autoria duvidosa)?

  # -------------------------------------------------------------------------
  - id: resolucao-problemas
    title: Resolução de problemas
    duration: 40
    skills: [logica, texto, metodo]
    question: >
      Dado um conjunto de respostas abertas e um livro de códigos, como produzir
      — e validar — uma primeira codificação temática automática?
    intro: >
      Nesta lição juntas tudo: decompor o problema, escolher estruturas de dados,
      escrever funções e ciclos, testar com casos pequenos e ler os erros com calma.
    learn:
      - type: text
        md: |
          ## Um método em cinco passos

          1. **Compreender** — o que tenho? o que quero obter? Escreve um exemplo do resultado esperado.
          2. **Decompor** — escreve os passos em português, como comentários.
          3. **Começar pequeno** — testa com 2 ou 3 casos que consegues verificar à mão.
          4. **Construir aos poucos** — executa o código frequentemente; usa \`print()\` para ver valores intermédios.
          5. **Validar** — compara o resultado com a tua leitura dos dados. Os números fazem sentido?

      - type: callout
        variant: tip
        title: Ler mensagens de erro
        md: |
          A última linha de uma mensagem de erro diz o **tipo** de erro e a causa;
          a referência \`line N\` diz **onde**. Os erros mais comuns no início:
          \`SyntaxError\` (gramática), \`IndentationError\` (recuo), \`NameError\` (nome
          desconhecido) e \`TypeError\` (tipos incompatíveis). O botão
          **"Corrige comigo"** do tutor explica-te qualquer erro.

      - type: text
        md: |
          ## Codificação temática assistida

          Uma resposta pode tocar em **vários temas** ao mesmo tempo. Por isso, em vez
          de atribuir um único tema, verificamos cada tema do livro de códigos
          separadamente.

      - type: code
        runnable: true
        code: |
          codebook = {
              "Custo": ["renda", "preço", "caro", "pagar"],
              "Mobilidade": ["transporte", "comboio", "carro"],
          }
          resposta = "A renda é cara e perco horas no comboio."

          def temas_de(texto, codebook):
              texto = texto.lower()
              encontrados = []
              for tema, palavras in codebook.items():
                  for p in palavras:
                      if p in texto:
                          encontrados.append(tema)
                          break   # basta uma palavra para o tema contar
              return encontrados

          print(temas_de(resposta, codebook))

      - type: callout
        variant: method
        title: Validação
        md: |
          Uma codificação automática é uma **hipótese de trabalho**. Lê uma amostra
          das respostas codificadas — e das não codificadas — para identificar
          falsos positivos ("não pago renda") e falsos negativos (sinónimos que
          não previste). Em equipa, pode medir-se a concordância entre a codificação
          automática e a humana.

    experiment:
      md: |
        Aplica o livro de códigos a várias respostas. Encontra pelo menos um
        falso positivo e um falso negativo, e ajusta o livro de códigos.
      code: |
        codebook = {
            "Custo": ["renda", "preço", "caro"],
            "Condições da casa": ["humidade", "frio", "bolor", "obras"],
            "Comunidade": ["bairro", "vizinhos"],
        }
        respostas = [
            "A renda é cara e o senhorio não faz obras.",
            "Não tenho problemas com a renda, mas a casa é fria.",
            "Os vizinhos antigos saíram todos.",
            "Pago 900 euros por um T1.",
        ]
        for r in respostas:
            texto = r.lower()
            temas = [t for t, ps in codebook.items() if any(p in texto for p in ps)]
            print(temas, "<-", r)
      suggestions:
        - '"Não tenho problemas com a renda" é codificada como Custo. É um falso positivo?'
        - '"Pago 900 euros por um T1" fala de custo mas não é detetada. Que palavra acrescentarias?'
        - '"fria" não é apanhada por "frio". Como resolverias?'

    apply:
      - id: codificar-temas
        type: code
        title: Contagem de temas
        prompt: |
          Usando o \`codebook\` e a lista \`respostas\`, cria o dicionário \`contagem_temas\`
          com o **número de respostas** em que cada tema aparece. Uma resposta conta no
          máximo uma vez por tema, mas pode contar para vários temas.
          Ignora diferenças entre maiúsculas e minúsculas.
        starter: |
          codebook = {
              "Custo": ["renda", "preço", "caro", "pagar"],
              "Precariedade": ["contrato", "recibos verdes", "prazo"],
              "Comunidade": ["bairro", "vizinhos"],
          }
          respostas = [
              "A renda é cara e o contrato é a prazo.",
              "Gosto do meu bairro e dos vizinhos.",
              "Trabalho a recibos verdes e não consigo pagar casa.",
              "O preço das casas expulsou os vizinhos do bairro.",
              "Estou satisfeita com a minha casa.",
          ]
          contagem_temas = {}

          print(contagem_temas)
        tests: |
          esperado = {"Custo": 3, "Precariedade": 2, "Comunidade": 2}
          obtido = {k: v for k, v in contagem_temas.items() if v}
          assert obtido == esperado, f"Esperava {esperado}, obtive {contagem_temas}. Uma resposta conta no máximo uma vez por tema."
        hints:
          - Começa por inicializar cada tema a zero - for tema in codebook - contagem_temas[tema] = 0
          - Para cada resposta e cada tema, verifica se alguma palavra do tema está na resposta (usa any()).
          - any(p in texto for p in palavras) devolve True se pelo menos uma palavra aparecer.
        solution: |
          codebook = {
              "Custo": ["renda", "preço", "caro", "pagar"],
              "Precariedade": ["contrato", "recibos verdes", "prazo"],
              "Comunidade": ["bairro", "vizinhos"],
          }
          respostas = [
              "A renda é cara e o contrato é a prazo.",
              "Gosto do meu bairro e dos vizinhos.",
              "Trabalho a recibos verdes e não consigo pagar casa.",
              "O preço das casas expulsou os vizinhos do bairro.",
              "Estou satisfeita com a minha casa.",
          ]
          contagem_temas = {tema: 0 for tema in codebook}
          for r in respostas:
              texto = r.lower()
              for tema, palavras in codebook.items():
                  if any(p in texto for p in palavras):
                      contagem_temas[tema] += 1
          print(contagem_temas)
      - id: depurar
        type: order
        prompt: O teu programa produz um resultado estranho, mas não dá erro. Ordena uma boa estratégia de depuração.
        items:
          - Escrever qual era o resultado esperado
          - Reduzir o problema a 2 ou 3 casos verificáveis à mão
          - Acrescentar print() a valores intermédios
          - Identificar a primeira linha onde o valor diverge do esperado
          - Corrigir e voltar a testar com todos os casos
        explanation: >
          Depurar é investigar: formular hipóteses, recolher evidência (prints) e
          testá-las. A estratégia de reduzir o problema é especialmente poderosa.
      - id: quiz-validacao
        type: quiz
        question: A codificação automática atribuiu o tema "Custo" a 70% das respostas. O que fazes a seguir?
        options:
          - text: Reporto o resultado — o computador não se engana.
            feedback: O computador aplica fielmente os critérios — mas os critérios podem estar errados.
          - text: Leio uma amostra das respostas codificadas e não codificadas para procurar falsos positivos e negativos.
            correct: true
            feedback: Exato. A validação qualitativa é parte do método, não um extra.
          - text: Retiro palavras ao livro de códigos até o valor descer.
            feedback: Ajustar critérios para obter um resultado desejado é um enviesamento.
    reflection:
      question: >
        Chegaste ao fim do percurso de Pensamento Computacional. Que pergunta da tua
        investigação poderias agora decompor num problema computacional? Descreve os
        passos e os riscos interpretativos.
      prompts:
        - Que dados terias? Que estrutura usarias?
        - Onde entraria a leitura qualitativa e a validação?
`,"/content/courses/02-python-csh.yaml":`id: python-csh
order: 2
title: Python para Ciências Sociais e Humanidades
subtitle: Textos, inquéritos e dados para responder a perguntas de investigação
description: >
  Um curso introdutório de Python aplicado: ler entrevistas e ficheiros de dados,
  limpar e organizar informação, analisar inquéritos, fazer estatística descritiva,
  análise de conteúdo e visualizações — com dados reais de habitação, trabalho e
  discurso político.
level: Introdutório
language: Python
hours: 8
prerequisite: pensamento-computacional
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: introducao-python
    title: Introdução ao Python
    duration: 25
    skills: [logica, dados]
    question: >
      Num inquérito com 60 respostas, 28 pessoas vivem em casa arrendada.
      Como passar destas contagens para resultados comunicáveis — percentagens,
      frases, tabelas?
    intro: >
      O Python é hoje uma das linguagens mais usadas nas Ciências Sociais
      computacionais e nas Humanidades Digitais. Começamos pelo essencial:
      operações, texto formatado e a lógica de um script de análise.
    learn:
      - type: text
        md: |
          ## Porquê Python?

          - **Legível**: a sintaxe aproxima-se da linguagem natural.
          - **Comunidade científica**: bibliotecas como *pandas* (tabelas), *spaCy*
            (linguagem natural), *networkx* (redes) ou *geopandas* (mapas).
          - **Reprodutível**: um script documenta cada passo da análise.

          Neste curso usamos a **biblioteca padrão** do Python (que vem sempre
          instalada) a correr diretamente no teu navegador. Os conceitos transferem-se
          tal e qual para as bibliotecas especializadas que vais usar mais tarde.

          ## Python como calculadora

          | Operação | Símbolo | Exemplo |
          |---|---|---|
          | soma / subtração | \`+\` \`-\` | \`28 + 13\` |
          | multiplicação | \`*\` | \`60 * 0.25\` |
          | divisão | \`/\` | \`28 / 60\` |
          | divisão inteira / resto | \`//\` \`%\` | \`60 // 7\`, \`60 % 7\` |
          | potência | \`**\` | \`2 ** 10\` |

      - type: code
        runnable: true
        code: |
          arrendamento = 28
          total = 60
          pct = arrendamento / total * 100
          print(pct)
          print(round(pct, 1))
          print(f"{pct:.1f}% dos inquiridos vivem em casa arrendada (n = {total}).")

      - type: callout
        variant: method
        title: Reporta sempre a base
        md: |
          Uma percentagem sem o número de casos (*n*) é difícil de avaliar:
          47% de 60 pessoas e 47% de 6000 pessoas não têm o mesmo peso.
          Boa prática: escrever sempre \`(n = …)\`.

    experiment:
      md: |
        Muda os valores e o número de casas decimais. Experimenta a formatação
        \`{valor:.2f}\` (duas casas) ou \`{valor:,}\` (separador de milhares).
      code: |
        respostas_validas = 57
        total = 60
        nao_resposta = total - respostas_validas
        taxa = respostas_validas / total * 100
        print(f"Taxa de resposta: {taxa:.1f}% ({respostas_validas} de {total})")
        print(f"Não respostas: {nao_resposta}")
      suggestions:
        - Calcula a taxa de não resposta em percentagem.
        - 'Experimenta print(f"{1234567:,}")'

    apply:
      - id: percentagem-situacao
        type: code
        title: Calcular uma percentagem
        prompt: |
          Dos 60 inquiridos, **13** vivem em casa própria. Calcula a percentagem,
          arredondada a uma casa decimal, e guarda-a em \`pct_propria\`. Depois mostra
          a frase: \`Casa própria: 21.7% (n = 60)\`.
        starter: |
          casa_propria = 13
          total = 60

        tests: |
          assert abs(pct_propria - 21.7) < 0.01, f"pct_propria deveria ser 21.7, mas é {pct_propria}. Usaste round(..., 1)?"
          assert "Casa própria: 21.7% (n = 60)" in __saida__, "A frase não corresponde exatamente ao pedido."
        hints:
          - A percentagem é parte / total * 100.
          - round(valor, 1) arredonda a uma casa decimal.
          - 'Na f-string: f"Casa própria: {pct_propria}% (n = {total})"'
        solution: |
          casa_propria = 13
          total = 60
          pct_propria = round(casa_propria / total * 100, 1)
          print(f"Casa própria: {pct_propria}% (n = {total})")
      - id: quiz-base
        type: quiz
        question: Um relatório diz "75% dos jovens entrevistados vivem com os pais". Que informação falta para avaliar este resultado?
        options:
          - text: O número de jovens entrevistados e como foram selecionados.
            correct: true
            feedback: Sem a base (n) e o método de amostragem não sabemos se 75% representa 3 em 4 pessoas ou 750 em 1000 — nem se pode ser generalizado.
          - text: A cor do gráfico.
            feedback: A apresentação importa, mas não é o que falta para avaliar o resultado.
          - text: Nada; uma percentagem é sempre comparável.
            feedback: Percentagens com bases muito diferentes não têm o mesmo peso.
    reflection:
      question: >
        Que números costumas encontrar (ou produzir) na tua área? Como poderiam ser
        apresentados de forma mais transparente?
      prompts:
        - Pensa em relatórios, notícias ou artigos que leste recentemente.

  # -------------------------------------------------------------------------
  - id: textos
    title: Trabalhar com textos
    duration: 35
    skills: [texto]
    question: >
      Como ler quatro entrevistas sobre precariedade laboral e localizar, em cada
      uma, as passagens que falam de contratos?
    intro: >
      Grande parte dos dados das Ciências Sociais e Humanidades é texto. Em Python,
      texto é uma \`str\` — e as strings têm métodos poderosos para normalizar,
      dividir, procurar e contar.
    learn:
      - type: text
        md: |
          ## Métodos essenciais de texto

          | Método | O que faz | Exemplo |
          |---|---|---|
          | \`.lower()\` | minúsculas | \`"Renda".lower()\` → \`"renda"\` |
          | \`.strip()\` | remove espaços nas pontas | \`" Porto ".strip()\` |
          | \`.replace(a, b)\` | substitui | \`"recibos-verdes".replace("-", " ")\` |
          | \`.split()\` | divide em lista | \`"a b c".split()\` → \`["a","b","c"]\` |
          | \`.count(x)\` | conta ocorrências | \`texto.count("contrato")\` |
          | \`x in texto\` | contém? | \`"bolsa" in texto\` |
          | \`"sep".join(lista)\` | junta lista | \`" ".join(palavras)\` |

          Podes também extrair partes com **índices**: \`texto[0:50]\` são os primeiros
          50 caracteres.

      - type: text
        md: |
          ## Ler um ficheiro de texto

          \`\`\`python
          with open("dados/entrevistas_precariedade.txt", encoding="utf-8") as f:
              texto = f.read()
          \`\`\`

          \`with\` abre o ficheiro e fecha-o automaticamente. Indica sempre
          \`encoding="utf-8"\` para preservar acentos.

      - type: code
        runnable: true
        code: |
          with open("dados/entrevistas_precariedade.txt", encoding="utf-8") as f:
              texto = f.read()

          blocos = texto.split("### ")[1:]   # cada entrevista começa por "### "
          print("Número de entrevistas:", len(blocos))
          for bloco in blocos:
              cabecalho = bloco.split("\\n")[0]
              corpo = bloco.lower()
              print(cabecalho, "| menções a 'contrato':", corpo.count("contrato"))

      - type: callout
        variant: ethics
        title: Dados de entrevistas
        md: |
          As entrevistas deste curso são fictícias. Com dados reais, trabalha sempre
          com versões anonimizadas, guarda as tabelas de correspondência separadamente
          e respeita o que foi acordado no consentimento informado.

    experiment:
      md: |
        Explora as entrevistas: procura outras palavras ("bolsa", "algoritmo",
        "contrato", "incerteza"), conta palavras por entrevista, mostra excertos.
      code: |
        with open("dados/entrevistas_precariedade.txt", encoding="utf-8") as f:
            texto = f.read()

        palavra = "contrato"
        for bloco in texto.split("### ")[1:]:
            nome = bloco.split("\\n")[0].split(",")[0]
            for frase in bloco.replace("\\n", " ").split(". "):
                if palavra in frase.lower():
                    print(f"[{nome}] ...{frase.strip()}...")
      suggestions:
        - Muda a palavra para "incerteza" ou "algoritmo".
        - Mostra também quantas palavras tem cada entrevista (len(bloco.split())).

    apply:
      - id: contar-palavras-entrevista
        type: code
        title: Extensão de uma entrevista
        prompt: |
          A variável \`excerto\` contém parte de uma entrevista. Calcula:

          - \`n_palavras\`: o número de palavras;
          - \`n_bolsa\`: quantas vezes aparece a palavra "bolsa" (em minúsculas ou maiúsculas).
        starter: |
          excerto = "Trabalho há seis anos com bolsas sucessivas. Cada Bolsa dura um ou dois anos. Quando a bolsa acaba, não tenho subsídio."

          print(n_palavras, n_bolsa)
        tests: |
          assert n_palavras == 21, f"O excerto tem 21 palavras; obtiveste {n_palavras}."
          assert n_bolsa == 3, f"'bolsa' aparece 3 vezes (incluindo 'bolsas' e 'Bolsa'); obtiveste {n_bolsa}. Converteste para minúsculas antes de contar?"
        hints:
          - len(excerto.split()) dá o número de palavras.
          - excerto.lower().count("bolsa") conta ignorando maiúsculas. Repara que "bolsas" também contém "bolsa".
        solution: |
          excerto = "Trabalho há seis anos com bolsas sucessivas. Cada Bolsa dura um ou dois anos. Quando a bolsa acaba, não tenho subsídio."
          n_palavras = len(excerto.split())
          n_bolsa = excerto.lower().count("bolsa")
          print(n_palavras, n_bolsa)
      - id: entrevistas-contrato
        type: code
        title: Que entrevistas falam de contratos?
        prompt: |
          Lê o ficheiro \`dados/entrevistas_precariedade.txt\`, divide-o em entrevistas
          (separador \`"### "\`) e cria a lista \`com_contrato\` com o **número** de cada
          entrevista (1, 2, 3 ou 4) que menciona a palavra "contrato".
        starter: |
          with open("dados/entrevistas_precariedade.txt", encoding="utf-8") as f:
              texto = f.read()
          entrevistas = texto.split("### ")[1:]
          com_contrato = []
          # dica: enumerate(entrevistas, start=1) dá-te o número e o texto

          print(com_contrato)
        tests: |
          assert com_contrato == [1, 4], f"Esperava [1, 4], obtive {com_contrato}."
        hints:
          - 'for numero, entrevista in enumerate(entrevistas, start=1):'
          - Testa se "contrato" in entrevista.lower() e acrescenta o número à lista.
        solution: |
          with open("dados/entrevistas_precariedade.txt", encoding="utf-8") as f:
              texto = f.read()
          entrevistas = texto.split("### ")[1:]
          com_contrato = []
          for numero, entrevista in enumerate(entrevistas, start=1):
              if "contrato" in entrevista.lower():
                  com_contrato.append(numero)
          print(com_contrato)
      - id: quiz-contrato
        type: quiz
        question: >
          A entrevista 2 (estafeta de plataforma) não menciona a palavra "contrato".
          O que podemos concluir?
        options:
          - text: Que o entrevistado não vive uma situação de precariedade contratual.
            feedback: A ausência de uma palavra não equivale à ausência de um fenómeno. Ele descreve a dependência de um algoritmo e a falta de proteção.
          - text: Que a pesquisa por palavra-chave capta formas de dizer, não necessariamente fenómenos — é preciso ler.
            correct: true
            feedback: Exato. O vocabulário dos entrevistados varia; a leitura qualitativa revela o que a pesquisa literal não vê.
          - text: Que a entrevista deve ser excluída.
            feedback: Excluir casos que não encaixam nos critérios enviesaria a análise.
    reflection:
      question: >
        Que "palavras" do teu objeto de estudo têm múltiplos sentidos, sinónimos ou
        formas indiretas de ser ditas? Como lidarias com isso numa análise computacional?
      prompts:
        - Pensa em eufemismos, gíria, termos técnicos ou históricos.

  # -------------------------------------------------------------------------
  - id: limpar-dados
    title: Organizar e limpar dados
    duration: 35
    skills: [dados, metodo]
    question: >
      Num inquérito, a região aparece escrita como "Lisboa", "lisboa ", "LISBOA" e "Lx".
      Como harmonizar os dados sem apagar informação relevante?
    intro: >
      A limpeza de dados ocupa frequentemente a maior parte do tempo de uma análise.
      Não é uma tarefa menor: cada decisão de limpeza é uma decisão metodológica
      e deve ficar documentada.
    learn:
      - type: text
        md: |
          ## Problemas típicos

          - **Variações de escrita**: maiúsculas, espaços, abreviaturas ("Lx").
          - **Categorias equivalentes**: "F", "Feminino", "Mulher".
          - **Valores em falta**: células vazias, "NS/NR" (não sabe / não responde).
          - **Tipos errados**: números guardados como texto.

          ## Estratégia

          1. Inspecionar: que valores existem? (\`set(...)\` mostra os valores únicos)
          2. Normalizar: \`.strip()\`, \`.lower()\`, \`.title()\`.
          3. Recodificar com um **dicionário de correspondência**.
          4. Tratar valores em falta explicitamente (por exemplo, com \`None\`).
          5. Documentar todas as decisões.

      - type: code
        runnable: true
        code: |
          import csv
          with open("dados/inquerito_bruto.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

          print("Valores de região:", set(l["regiao"] for l in linhas))
          print("Valores de género:", set(l["genero"] for l in linhas))
          print("Idades:", [l["idade"] for l in linhas])

      - type: text
        md: |
          ## Recodificar com um dicionário

          \`\`\`python
          RECODIFICAR_GENERO = {"f": "Feminino", "feminino": "Feminino", "mulher": "Feminino",
                                "m": "Masculino", "masculino": "Masculino", "homem": "Masculino"}

          def limpar_genero(valor):
              chave = valor.strip().lower()
              return RECODIFICAR_GENERO.get(chave, valor.strip())
          \`\`\`

          Repara no \`.get(chave, valor.strip())\`: se aparecer um valor que não
          previste (como "Não binário"), ele é **mantido**, em vez de ser forçado
          numa categoria errada.

      - type: callout
        variant: ethics
        title: Limpar não é apagar
        md: |
          Recodificar "Mulher" em "Feminino" parece inofensivo, mas outras recodificações
          apagam diferenças significativas (identidades de género, grafias históricas,
          variantes dialetais). Guarda sempre os dados originais e um registo das
          transformações.

    experiment:
      md: |
        Limpa a coluna região do ficheiro bruto. Repara no "Lx": é uma abreviatura
        que exige conhecimento do contexto — nenhum método genérico a resolveria.
      code: |
        import csv
        with open("dados/inquerito_bruto.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))

        ABREVIATURAS = {"Lx": "Lisboa"}

        def limpar_regiao(valor):
            v = valor.strip().title()
            return ABREVIATURAS.get(v, v)

        antes = set(l["regiao"] for l in linhas)
        depois = set(limpar_regiao(l["regiao"]) for l in linhas)
        print("Antes:", len(antes), sorted(antes))
        print("Depois:", len(depois), sorted(depois))
      suggestions:
        - Retira "Lx" das abreviaturas e observa o resultado.
        - Escreve uma função semelhante para o género.

    apply:
      - id: funcao-regiao
        type: code
        title: Normalizar regiões
        prompt: |
          Escreve a função \`normalizar_regiao(valor)\` que:

          1. remove espaços nas pontas e põe a primeira letra maiúscula (\`.strip().title()\`);
          2. converte a abreviatura \`"Lx"\` em \`"Lisboa"\`.
        starter: |
          def normalizar_regiao(valor):
              pass

          for v in ["lisboa", " Porto", "ALGARVE ", "Lx", "centro"]:
              print(repr(v), "->", normalizar_regiao(v))
        tests: |
          casos = {"lisboa": "Lisboa", " Porto": "Porto", "ALGARVE ": "Algarve", "Lx": "Lisboa", "lx": "Lisboa", "centro": "Centro"}
          for entrada, esperado in casos.items():
              obtido = normalizar_regiao(entrada)
              assert obtido == esperado, f"normalizar_regiao({entrada!r}) devolveu {obtido!r}; esperava {esperado!r}."
        hints:
          - Começa por v = valor.strip().title()
          - Repara que "lx".title() dá "Lx" — por isso basta testar se v == "Lx".
        solution: |
          def normalizar_regiao(valor):
              v = valor.strip().title()
              if v == "Lx":
                  return "Lisboa"
              return v
      - id: idades-validas
        type: code
        title: Tratar valores em falta
        prompt: |
          A lista \`idades_brutas\` tem números em texto, células vazias e "NS/NR".
          Cria a lista \`idades\` em que os valores válidos são convertidos para \`int\`
          e os inválidos passam a \`None\`. Depois guarda em \`n_validas\` o número de
          idades válidas.
        starter: |
          idades_brutas = ["34", "NS/NR", "27", "", "51", "19", "NS/NR", "45"]
          idades = []

          n_validas = 0
          print(idades, n_validas)
        tests: |
          assert idades == [34, None, 27, None, 51, 19, None, 45], f"Esperava [34, None, 27, None, 51, 19, None, 45], obtive {idades}."
          assert n_validas == 5, f"Deviam ser 5 idades válidas, obtiveste {n_validas}."
        hints:
          - O método .isdigit() diz se um texto só tem algarismos - "34".isdigit() é True.
          - Para cada valor, se v.isdigit() acrescenta int(v), senão acrescenta None.
          - 'Para contar as válidas: len([i for i in idades if i is not None])'
        solution: |
          idades_brutas = ["34", "NS/NR", "27", "", "51", "19", "NS/NR", "45"]
          idades = []
          for v in idades_brutas:
              if v.isdigit():
                  idades.append(int(v))
              else:
                  idades.append(None)
          n_validas = len([i for i in idades if i is not None])
          print(idades, n_validas)
    reflection:
      question: >
        Descreve uma decisão de limpeza de dados que tomaste (ou terias de tomar) na
        tua investigação. Que alternativas existiam? Como a documentarias?
      prompts:
        - Que valores trataste como "em falta"? "NS/NR" é o mesmo que uma célula vazia?

  # -------------------------------------------------------------------------
  - id: ficheiros-csv
    title: Trabalhar com ficheiros CSV
    duration: 35
    skills: [dados]
    question: >
      Como abrir o ficheiro de um inquérito sobre habitação, selecionar os inquiridos
      de uma região e calcular o seu rendimento médio?
    intro: >
      O CSV é o formato universal para tabelas: texto simples, uma linha por caso,
      colunas separadas por vírgulas. Excel, SPSS, R e Python leem e escrevem CSV.
    learn:
      - type: text
        md: |
          ## Ler um CSV com \`csv.DictReader\`

          \`\`\`python
          import csv
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          \`\`\`

          \`linhas\` é uma **lista de dicionários**: cada elemento é um inquirido, e as
          chaves são os nomes das colunas. Colunas deste ficheiro: \`id\`, \`idade\`,
          \`genero\`, \`regiao\`, \`situacao\`, \`rendimento\`, \`satisfacao\`, \`resposta\`.

          > Atenção: **todos os valores chegam como texto**. Converte com \`int()\` ou
          > \`float()\` antes de fazer contas.

      - type: code
        runnable: true
        code: |
          import csv
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

          print("Número de inquiridos:", len(linhas))
          print("Colunas:", list(linhas[0].keys()))
          print("Primeiro caso:", linhas[0])

      - type: text
        md: |
          ## Filtrar e calcular

          \`\`\`python
          porto = [l for l in linhas if l["regiao"] == "Porto"]
          rendimentos = [int(l["rendimento"]) for l in porto]
          media = sum(rendimentos) / len(rendimentos)
          \`\`\`

          A construção \`[... for l in linhas if ...]\` chama-se **compreensão de lista**:
          é uma forma compacta de escrever um ciclo que constrói uma lista.

      - type: callout
        variant: tip
        title: Excel e CSV
        md: |
          No Excel, usa "Guardar como → CSV UTF-8" para preservar acentos. Em
          configurações portuguesas, o Excel pode usar \`;\` como separador: nesse caso
          lê com \`csv.DictReader(f, delimiter=";")\`.

      - type: code
        runnable: true
        caption: O módulo humancode mostra tabelas formatadas.
        code: |
          import csv
          from humancode import tabela
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          tabela(linhas[:5], colunas=["id", "idade", "regiao", "situacao", "rendimento"])

    experiment:
      md: |
        Explora o inquérito: filtra por região ou situação, calcula médias, mostra
        respostas abertas de um subgrupo.
      code: |
        import csv
        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))

        grupo = [l for l in linhas if l["situacao"] == "Quarto partilhado"]
        print(f"Quarto partilhado: {len(grupo)} inquiridos")
        idades = [int(l["idade"]) for l in grupo]
        print("Idade média:", round(sum(idades) / len(idades), 1))
        for l in grupo[:3]:
            print("-", l["resposta"])
      suggestions:
        - Muda o grupo para "Casa própria". A idade média é diferente?
        - Filtra por duas condições - região "Lisboa" e situação "Arrendamento".

    apply:
      - id: contar-lisboa
        type: code
        title: Inquiridos de Lisboa
        prompt: |
          Lê o ficheiro \`dados/inquerito_habitacao.csv\` e guarda em \`n_lisboa\` o
          número de inquiridos cuja região é \`"Lisboa"\`.
        starter: |
          import csv

          print(n_lisboa)
        tests: |
          import csv as _csv
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as _f:
              _esperado = sum(1 for _l in _csv.DictReader(_f) if _l["regiao"] == "Lisboa")
          assert n_lisboa == _esperado, f"Esperava {_esperado}, obtive {n_lisboa}."
        hints:
          - Abre o ficheiro com with open(..., encoding="utf-8") as f e usa list(csv.DictReader(f)).
          - Filtra as linhas com l["regiao"] == "Lisboa" e conta-as com len().
        solution: |
          import csv
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          n_lisboa = len([l for l in linhas if l["regiao"] == "Lisboa"])
          print(n_lisboa)
      - id: rendimento-medio
        type: code
        title: Rendimento médio de quem arrenda
        prompt: |
          Calcula o rendimento médio dos inquiridos em situação de \`"Arrendamento"\` e
          guarda-o, arredondado às unidades, em \`media_arrendamento\`.
        starter: |
          import csv
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

          print(media_arrendamento)
        tests: |
          _r = [int(l["rendimento"]) for l in linhas if l["situacao"] == "Arrendamento"]
          _esperado = round(sum(_r) / len(_r))
          assert media_arrendamento == _esperado, f"Esperava {_esperado}, obtive {media_arrendamento}. Converteste os rendimentos para int?"
        hints:
          - Cria a lista de rendimentos - [int(l["rendimento"]) for l in linhas if l["situacao"] == "Arrendamento"]
          - A média é sum(lista) / len(lista); arredonda com round().
        solution: |
          import csv
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          rend = [int(l["rendimento"]) for l in linhas if l["situacao"] == "Arrendamento"]
          media_arrendamento = round(sum(rend) / len(rend))
          print(media_arrendamento)
    reflection:
      question: >
        Os dados do inquérito chegam-te já em tabela. Que decisões foram tomadas
        antes (na construção do questionário, na recolha, na codificação) que não
        estão visíveis no ficheiro?
      prompts:
        - Quem definiu as categorias de "situação"? Que situações podem não caber nelas?

  # -------------------------------------------------------------------------
  - id: analisar-inqueritos
    title: Analisar inquéritos
    duration: 40
    skills: [dados, metodo]
    question: >
      A satisfação com a habitação varia consoante a situação habitacional?
      Como construir tabelas de frequências e cruzamentos para o investigar?
    intro: >
      Frequências, percentagens e tabelas cruzadas são as ferramentas base da análise
      de inquéritos. Com \`collections.Counter\` e dicionários, consegues construí-las
      de raiz — e perceber o que as bibliotecas fazem por ti.
    learn:
      - type: text
        md: |
          ## Frequências com \`Counter\`

          \`\`\`python
          from collections import Counter
          freq = Counter(l["situacao"] for l in linhas)
          freq.most_common()   # lista ordenada (categoria, contagem)
          \`\`\`

          ## Percentagens

          \`\`\`python
          total = sum(freq.values())
          for categoria, n in freq.most_common():
              print(f"{categoria}: {n} ({n/total*100:.1f}%)")
          \`\`\`

      - type: code
        runnable: true
        code: |
          import csv
          from collections import Counter
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

          freq = Counter(l["situacao"] for l in linhas)
          total = sum(freq.values())
          for situacao, n in freq.most_common():
              print(f"{situacao:<20} {n:>3}  {n/total*100:5.1f}%")
          print(f"{'Total':<20} {total:>3}  100.0%")

      - type: text
        md: |
          ## Tabelas cruzadas

          Para cruzar duas variáveis, usa um dicionário de \`Counter\`s:

          \`\`\`python
          cruz = {}
          for l in linhas:
              cruz.setdefault(l["regiao"], Counter())[l["situacao"]] += 1
          \`\`\`

          E para comparar médias entre grupos, agrupa os valores em listas:

          \`\`\`python
          por_grupo = {}
          for l in linhas:
              por_grupo.setdefault(l["situacao"], []).append(int(l["satisfacao"]))
          \`\`\`

      - type: callout
        variant: method
        title: Percentagens em linha ou em coluna?
        md: |
          Numa tabela cruzada, a pergunta determina a base da percentagem.
          "Qual a situação habitacional de quem vive em Lisboa?" → percentagens
          por região. "Onde vivem os que arrendam?" → percentagens por situação.
          Escolher mal a base é um dos erros mais comuns na leitura de inquéritos.

    experiment:
      md: |
        Cruza região e situação habitacional. Mostra percentagens por região.
        Atenção às regiões com poucos casos.
      code: |
        import csv
        from collections import Counter
        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))

        cruz = {}
        for l in linhas:
            cruz.setdefault(l["regiao"], Counter())[l["situacao"]] += 1

        for regiao, cont in sorted(cruz.items()):
            n = sum(cont.values())
            partes = ", ".join(f"{s}: {c/n*100:.0f}%" for s, c in cont.most_common())
            print(f"{regiao} (n={n}) -> {partes}")
      suggestions:
        - Inverte o cruzamento - percentagens por situação em vez de por região.
        - Que regiões têm menos de 10 casos? Que cuidado exige isso?

    apply:
      - id: distribuicao-situacao
        type: code
        title: Distribuição percentual
        prompt: |
          Cria o dicionário \`pct_situacao\` em que a chave é a situação habitacional e o
          valor é a **percentagem** de inquiridos nessa situação, arredondada a 1 casa decimal.
        starter: |
          import csv
          from collections import Counter
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

          print(pct_situacao)
        tests: |
          from collections import Counter as _C
          _f = _C(l["situacao"] for l in linhas)
          _t = sum(_f.values())
          _esp = {k: round(v / _t * 100, 1) for k, v in _f.items()}
          assert isinstance(pct_situacao, dict), "pct_situacao deve ser um dicionário."
          assert set(pct_situacao) == set(_esp), f"As chaves deviam ser {sorted(_esp)}."
          for k in _esp:
              assert abs(pct_situacao[k] - _esp[k]) < 0.051, f"Percentagem de {k}: esperava {_esp[k]}, obtive {pct_situacao[k]}."
        hints:
          - Começa por freq = Counter(l["situacao"] for l in linhas) e total = sum(freq.values()).
          - 'Constrói o dicionário: {s: round(n / total * 100, 1) for s, n in freq.items()}'
        solution: |
          import csv
          from collections import Counter
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          freq = Counter(l["situacao"] for l in linhas)
          total = sum(freq.values())
          pct_situacao = {s: round(n / total * 100, 1) for s, n in freq.items()}
          print(pct_situacao)
      - id: satisfacao-grupo
        type: code
        title: Satisfação média por situação
        prompt: |
          Cria o dicionário \`satisfacao_media\` com a satisfação média (arredondada a
          2 casas decimais) para cada situação habitacional. Qual o grupo mais satisfeito?
        starter: |
          import csv
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          por_grupo = {}

          satisfacao_media = {}
          print(satisfacao_media)
        tests: |
          _g = {}
          for l in linhas:
              _g.setdefault(l["situacao"], []).append(int(l["satisfacao"]))
          _esp = {k: round(sum(v) / len(v), 2) for k, v in _g.items()}
          assert set(satisfacao_media) == set(_esp), f"As chaves deviam ser as situações: {sorted(_esp)}."
          for k in _esp:
              assert abs(satisfacao_media[k] - _esp[k]) < 0.006, f"Média de {k}: esperava {_esp[k]}, obtive {satisfacao_media[k]}."
        hints:
          - Agrupa - por_grupo.setdefault(l["situacao"], []).append(int(l["satisfacao"]))
          - Depois, para cada grupo, calcula round(sum(valores) / len(valores), 2).
        solution: |
          import csv
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          por_grupo = {}
          for l in linhas:
              por_grupo.setdefault(l["situacao"], []).append(int(l["satisfacao"]))
          satisfacao_media = {s: round(sum(v) / len(v), 2) for s, v in por_grupo.items()}
          print(satisfacao_media)
      - id: quiz-cruzamento
        type: quiz
        question: >
          Quem vive em casa própria tem satisfação média mais alta. Qual a interpretação
          mais prudente?
        options:
          - text: Ter casa própria causa maior satisfação.
            feedback: Uma diferença entre grupos não estabelece causalidade — idade e rendimento, por exemplo, podem explicar ambas.
          - text: Há uma associação, que pode refletir outras variáveis (idade, rendimento) e deve ser explorada com cautela, sobretudo com amostras pequenas.
            correct: true
            feedback: Sim. E com 60 casos (e grupos de 9 ou 10 pessoas), as diferenças podem ser frágeis.
          - text: O resultado deve ser ignorado porque a satisfação é subjetiva.
            feedback: A subjetividade não invalida a medida; exige interpretá-la como perceção.
    reflection:
      question: >
        Que cruzamento entre variáveis gostarias de fazer num inquérito da tua área?
        Que variáveis de controlo considerarias para não tirar conclusões apressadas?
      prompts:
        - Pensa em idade, classe social, território, género, escolaridade.

  # -------------------------------------------------------------------------
  - id: estatistica
    title: Introdução à estatística
    duration: 35
    skills: [dados, metodo]
    question: >
      O rendimento "típico" dos inquiridos é melhor descrito pela média ou pela
      mediana? E o que nos diz a dispersão?
    intro: >
      A estatística descritiva resume distribuições: medidas de tendência central
      (média, mediana, moda) e de dispersão (desvio-padrão, amplitude, quartis).
      Sem fórmulas assustadoras — o módulo \`statistics\` faz as contas.
    learn:
      - type: text
        md: |
          ## Tendência central

          - **Média**: soma a dividir pelo número de casos. Sensível a valores extremos.
          - **Mediana**: o valor do meio quando os dados estão ordenados. Robusta a extremos.
          - **Moda**: o valor mais frequente. Útil para variáveis categoriais.

          Em rendimentos, alguns valores muito altos "puxam" a média para cima — por
          isso relatórios sobre rendimento usam frequentemente a mediana.

      - type: code
        runnable: true
        code: |
          import statistics as st
          rendimentos = [700, 820, 900, 950, 1000, 1100, 1200, 6500]
          print("Média:  ", round(st.mean(rendimentos)))
          print("Mediana:", st.median(rendimentos))
          print("Desvio-padrão:", round(st.stdev(rendimentos)))
          print("Quartis:", st.quantiles(rendimentos, n=4))

      - type: text
        md: |
          ## Dispersão

          Duas regiões podem ter a mesma média e realidades muito diferentes.
          O **desvio-padrão** mede o afastamento típico em relação à média;
          os **quartis** dividem os casos ordenados em quatro partes iguais.

      - type: callout
        variant: method
        title: Escalas ordinais
        md: |
          Para a satisfação (1 a 5), a **mediana** e a **distribuição** completa são
          mais seguras do que a média. Se reportares médias, explica porquê e mostra
          também as frequências.

    experiment:
      md: |
        Compara média e mediana do rendimento por região no inquérito.
        Em que regiões as duas medidas divergem mais? Porquê?
      code: |
        import csv, statistics as st
        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))

        por_regiao = {}
        for l in linhas:
            por_regiao.setdefault(l["regiao"], []).append(int(l["rendimento"]))

        print(f"{'Região':<10}{'n':>4}{'Média':>8}{'Mediana':>9}{'DP':>7}")
        for r, v in sorted(por_regiao.items()):
            dp = st.stdev(v) if len(v) > 1 else 0
            print(f"{r:<10}{len(v):>4}{st.mean(v):>8.0f}{st.median(v):>9.0f}{dp:>7.0f}")
      suggestions:
        - Acrescenta uma coluna com o rendimento mínimo e máximo (min(v), max(v)).
        - Calcula as mesmas medidas para a idade.

    apply:
      - id: mediana-regiao
        type: code
        title: Mediana do rendimento por região
        prompt: |
          Cria o dicionário \`mediana_regiao\` com a mediana do rendimento para cada região.
          Usa \`statistics.median\`.
        starter: |
          import csv, statistics as st
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

          print(mediana_regiao)
        tests: |
          import statistics as _st
          _g = {}
          for l in linhas:
              _g.setdefault(l["regiao"], []).append(int(l["rendimento"]))
          _esp = {k: _st.median(v) for k, v in _g.items()}
          assert set(mediana_regiao) == set(_esp), f"As chaves deviam ser as regiões: {sorted(_esp)}."
          for k in _esp:
              assert abs(mediana_regiao[k] - _esp[k]) < 0.01, f"Mediana de {k}: esperava {_esp[k]}, obtive {mediana_regiao[k]}."
        hints:
          - Agrupa os rendimentos por região num dicionário de listas (como na lição anterior).
          - '{r: st.median(v) for r, v in por_regiao.items()}'
        solution: |
          import csv, statistics as st
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          por_regiao = {}
          for l in linhas:
              por_regiao.setdefault(l["regiao"], []).append(int(l["rendimento"]))
          mediana_regiao = {r: st.median(v) for r, v in por_regiao.items()}
          print(mediana_regiao)
      - id: quiz-media-mediana
        type: quiz
        question: Numa freguesia, o rendimento médio é 2100 € e a mediana é 980 €. O que isto sugere?
        options:
          - text: Que a maioria das pessoas ganha cerca de 2100 €.
            feedback: Se a mediana é 980 €, metade das pessoas ganha menos do que isso.
          - text: Uma distribuição assimétrica, com alguns rendimentos muito altos a puxar a média para cima.
            correct: true
            feedback: Exato. A diferença entre média e mediana é, ela própria, um indicador de desigualdade.
          - text: Um erro nos dados, porque média e mediana deviam ser iguais.
            feedback: Só são iguais (ou próximas) em distribuições simétricas.
    reflection:
      question: >
        Que medida de resumo usarias para descrever o fenómeno que estudas? Que
        informação se perde ao resumir uma distribuição num único número?
      prompts:
        - Pensa em quem fica "invisível" quando se apresenta apenas a média.

  # -------------------------------------------------------------------------
  - id: analise-conteudo
    title: Análise de conteúdo
    duration: 45
    skills: [texto, metodo]
    question: >
      Como mudou o vocabulário de discursos parlamentares entre 1976 e 2024?
      Que palavras emergem — e quais desaparecem?
    intro: >
      A análise de conteúdo assistida por computador combina contagens (frequências,
      palavras-chave) com a leitura em contexto. Vais aprender a tokenizar textos,
      remover palavras vazias e construir concordâncias.
    learn:
      - type: text
        md: |
          ## Do texto às palavras (tokenização)

          Tokenizar é dividir um texto em unidades — normalmente palavras.
          O \`.split()\` é um começo, mas deixa a pontuação colada ("habitação,").
          As **expressões regulares** (módulo \`re\`) permitem extrair só palavras:

          \`\`\`python
          import re
          palavras = re.findall(r"\\w+", texto.lower())
          \`\`\`

          ## Palavras vazias (stopwords)

          Palavras como "a", "de", "que", "e" são as mais frequentes em qualquer texto
          português — e dizem pouco sobre o conteúdo. Costumam ser removidas com uma
          lista de *stopwords*.

      - type: code
        runnable: true
        code: |
          import csv, re
          from collections import Counter

          STOPWORDS = {"a", "o", "as", "os", "de", "da", "do", "das", "dos", "e", "é",
                       "em", "no", "na", "nos", "nas", "um", "uma", "para", "por", "com",
                       "que", "não", "se", "ao", "à", "são", "mas", "há", "pode", "sem"}

          with open("dados/discursos_parlamentares.csv", encoding="utf-8") as f:
              discursos = list(csv.DictReader(f))

          todas = []
          for d in discursos:
              todas += [p for p in re.findall(r"\\w+", d["excerto"].lower()) if p not in STOPWORDS]
          print(Counter(todas).most_common(10))

      - type: text
        md: |
          ## Palavras em contexto (concordância / KWIC)

          Uma contagem diz *quantas vezes*; uma concordância (*keyword in context*)
          mostra *como* uma palavra é usada:

      - type: code
        runnable: true
        code: |
          import csv
          with open("dados/discursos_parlamentares.csv", encoding="utf-8") as f:
              discursos = list(csv.DictReader(f))

          def kwic(palavra, textos, janela=30):
              for d in textos:
                  t = d["excerto"]
                  i = t.lower().find(palavra)
                  if i >= 0:
                      esq = t[max(0, i - janela):i]
                      dir_ = t[i + len(palavra):i + len(palavra) + janela]
                      print(f"{d['ano']} {d['partido']}: ...{esq}[{t[i:i+len(palavra)]}]{dir_}...")

          kwic("emprego", discursos)

      - type: callout
        variant: method
        title: As stopwords são uma decisão teórica
        md: |
          Retirar "não" pode inverter o sentido de uma frase; retirar "nós" e "eles"
          apaga marcadores de identidade política — fundamentais numa análise de
          discurso. Revê sempre a lista de stopwords à luz da tua pergunta.

      - type: callout
        variant: ethics
        title: Corpus pedagógico
        md: |
          Os discursos deste curso são **fictícios**, criados para fins pedagógicos,
          e os partidos são designados genericamente (A e B).

    experiment:
      md: |
        Compara o vocabulário por década. Que palavras aparecem só nos discursos
        mais recentes?
      code: |
        import csv, re
        from collections import Counter
        STOP = {"a","o","as","os","de","da","do","das","dos","e","é","em","no","na",
                "um","uma","para","por","com","que","não","se","ao","à","são","mas","há"}
        with open("dados/discursos_parlamentares.csv", encoding="utf-8") as f:
            discursos = list(csv.DictReader(f))

        por_ano = {}
        for d in discursos:
            palavras = [p for p in re.findall(r"\\w+", d["excerto"].lower()) if p not in STOP]
            por_ano.setdefault(d["ano"], Counter()).update(palavras)

        for ano, c in sorted(por_ano.items()):
            print(ano, [p for p, n in c.most_common(5)])
      suggestions:
        - Usa a função kwic com "habitação" ou "democracia".
        - Remove "não" da lista de stopwords. Muda alguma coisa?

    apply:
      - id: top-palavras
        type: code
        title: As palavras mais frequentes
        prompt: |
          Escreve a função \`palavras_frequentes(texto, stopwords, n)\` que devolve a lista
          das \`n\` palavras mais frequentes (só as palavras, sem as contagens), ignorando
          maiúsculas, pontuação e stopwords. Em caso de empate, mantém a ordem do \`Counter.most_common\`.
        starter: |
          import re
          from collections import Counter

          def palavras_frequentes(texto, stopwords, n):
              pass

          texto = "A habitação é um direito. A crise da habitação afeta os jovens; os jovens saem do centro."
          print(palavras_frequentes(texto, {"a", "é", "um", "da", "os", "do"}, 2))
        tests: |
          _t = "A habitação é um direito. A crise da habitação afeta os jovens; os jovens saem do centro."
          _r = palavras_frequentes(_t, {"a", "é", "um", "da", "os", "do"}, 2)
          assert isinstance(_r, list), "A função deve devolver uma lista."
          assert _r == ["habitação", "jovens"], f"Esperava ['habitação', 'jovens'], obtive {_r}."
          _r2 = palavras_frequentes("Renda, renda, RENDA! Casa casa bairro.", set(), 3)
          assert _r2 == ["renda", "casa", "bairro"], f"Para o segundo teste esperava ['renda', 'casa', 'bairro'], obtive {_r2}."
        hints:
          - re.findall(r"\\w+", texto.lower()) devolve a lista de palavras sem pontuação.
          - Filtra as stopwords com uma compreensão de lista.
          - Counter(palavras).most_common(n) devolve pares (palavra, contagem); fica só com a palavra.
        solution: |
          import re
          from collections import Counter

          def palavras_frequentes(texto, stopwords, n):
              palavras = [p for p in re.findall(r"\\w+", texto.lower()) if p not in stopwords]
              return [p for p, c in Counter(palavras).most_common(n)]
      - id: emergencia-termo
        type: code
        title: Quando surge um tema?
        prompt: |
          Usando \`discursos_parlamentares.csv\`, cria a lista \`anos_habitacao\` com os anos
          (como números inteiros, sem repetições, por ordem crescente) em que algum
          excerto menciona a palavra **"habitação"**.
        starter: |
          import csv
          with open("dados/discursos_parlamentares.csv", encoding="utf-8") as f:
              discursos = list(csv.DictReader(f))

          print(anos_habitacao)
        tests: |
          assert anos_habitacao == [2016, 2024], f"Esperava [2016, 2024], obtive {anos_habitacao}. Converteste os anos para int e removeste repetições?"
        hints:
          - Testa "habitação" in d["excerto"].lower() para cada discurso.
          - Usa um set para evitar repetições e sorted() para ordenar.
        solution: |
          import csv
          with open("dados/discursos_parlamentares.csv", encoding="utf-8") as f:
              discursos = list(csv.DictReader(f))
          anos_habitacao = sorted({int(d["ano"]) for d in discursos if "habitação" in d["excerto"].lower()})
          print(anos_habitacao)
      - id: quiz-frequencia
        type: quiz
        question: >
          A palavra mais frequente num corpus de discursos é "desenvolvimento".
          O que é metodologicamente mais adequado afirmar?
        options:
          - text: O desenvolvimento é o tema mais importante para os deputados.
            feedback: Frequência não é sinónimo de importância — pode ser um termo ritual, polissémico ou usado com sentidos opostos.
          - text: É o termo mais usado neste corpus; é preciso analisar os contextos de uso (concordâncias) para interpretar o seu sentido.
            correct: true
            feedback: Exato. A contagem é o ponto de partida para a leitura, não o seu fim.
          - text: Os discursos são repetitivos.
            feedback: Uma única palavra frequente não permite essa conclusão.
    reflection:
      question: >
        Num corpus da tua área, que palavras incluirias ou retirarias da lista de stopwords?
        Que "silêncios" (temas ausentes) seriam tão significativos quanto as palavras frequentes?
      prompts:
        - Os textos que não estão no corpus também contam uma história.

  # -------------------------------------------------------------------------
  - id: visualizacao
    title: Visualização de dados
    duration: 35
    skills: [visualizacao, dados, metodo]
    question: >
      Como mostrar, de forma honesta e legível, a distribuição das situações
      habitacionais e a satisfação de cada grupo?
    intro: >
      Uma visualização é um argumento visual. Vais aprender a produzir gráficos de
      barras, linhas e tabelas — e a reconhecer as escolhas que tornam um gráfico
      claro, ou enganador.
    learn:
      - type: text
        md: |
          ## O módulo \`humancode\`

          Neste ambiente tens um pequeno módulo de visualização:

          \`\`\`python
          from humancode import grafico_barras, grafico_linhas, tabela
          grafico_barras({"A": 10, "B": 4}, titulo="Título", unidade="pessoas")
          grafico_linhas({1976: 2, 1986: 5, 1996: 3}, titulo="Evolução")
          tabela(lista_de_dicionarios, colunas=["col1", "col2"])
          \`\`\`

          Quando avançares para o teu computador, o equivalente é o *matplotlib*,
          o *seaborn* ou o *plotly* (Python), ou o *ggplot2* (R). Os princípios são os mesmos.

      - type: code
        runnable: true
        code: |
          import csv
          from collections import Counter
          from humancode import grafico_barras

          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

          freq = Counter(l["situacao"] for l in linhas)
          grafico_barras(freq, titulo="Situação habitacional dos inquiridos (n = 60)", unidade="inquiridos")

      - type: text
        md: |
          ## Princípios de uma visualização honesta

          1. **Eixos a partir de zero** em gráficos de barras — senão diferenças pequenas parecem enormes.
          2. **Ordenar** as categorias (por valor) quando não têm ordem natural.
          3. **Explicitar a base** (n) e a fonte no título ou na nota.
          4. **Percentagens ou contagens?** Percentagens para comparar grupos de tamanhos diferentes.
          5. **Menos é mais**: evita efeitos 3D, cores desnecessárias e gráficos circulares com muitas fatias.

      - type: code
        runnable: true
        caption: Evolução de termos ao longo do tempo
        code: |
          import csv
          from humancode import grafico_linhas
          with open("dados/discursos_parlamentares.csv", encoding="utf-8") as f:
              discursos = list(csv.DictReader(f))

          termos = ["emprego", "habitação", "desenvolvimento"]
          series = {t: {} for t in termos}
          for d in discursos:
              for t in termos:
                  ano = int(d["ano"])
                  series[t][ano] = series[t].get(ano, 0) + d["excerto"].lower().count(t)
          grafico_linhas(series, titulo="Menções por ano (corpus fictício)")

      - type: callout
        variant: ethics
        title: Visualizar pessoas
        md: |
          Por detrás de cada barra estão pessoas. Grupos muito pequenos num gráfico
          podem permitir identificar indivíduos; categorias agregadas podem invisibilizar
          minorias. A escolha do que mostrar é também uma escolha ética.

    experiment:
      md: |
        Produz um gráfico de barras com a satisfação média por região — e depois
        um com a distribuição de respostas (1 a 5). Qual comunica melhor?
      code: |
        import csv
        from collections import Counter
        from humancode import grafico_barras

        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))

        dist = Counter(int(l["satisfacao"]) for l in linhas)
        rotulos = {1: "1 Muito insatisfeito", 2: "2", 3: "3", 4: "4", 5: "5 Muito satisfeito"}
        grafico_barras({rotulos[k]: dist.get(k, 0) for k in range(1, 6)},
                       titulo="Satisfação com a habitação (n = 60)", ordenar=False)
      suggestions:
        - Porque é que aqui usamos ordenar=False?
        - Faz um gráfico da situação habitacional apenas para Lisboa.

    apply:
      - id: grafico-regioes
        type: code
        title: Inquiridos por região
        prompt: |
          Produz um gráfico de barras com o **número de inquiridos por região**, usando
          \`grafico_barras\`. O título deve incluir o texto \`"n = 60"\`.
        starter: |
          import csv
          from collections import Counter
          from humancode import grafico_barras

          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

        tests: |
          import humancode as _hc
          assert _hc._historico, "Não foi produzido nenhum gráfico. Chama grafico_barras(...)."
          _g = _hc._historico[-1]
          assert _g["kind"] == "bar", "Usa grafico_barras para este exercício."
          from collections import Counter as _C
          _esp = _C(l["regiao"] for l in linhas)
          _obt = {k: v for k, v in _g["data"]}
          assert _obt == {k: float(v) for k, v in _esp.items()}, f"Os dados do gráfico não correspondem à contagem por região."
          assert "n = 60" in _g["title"], "O título deve incluir 'n = 60'."
        hints:
          - Conta as regiões com Counter(l["regiao"] for l in linhas).
          - grafico_barras(contagem, titulo="Inquiridos por região (n = 60)")
        solution: |
          import csv
          from collections import Counter
          from humancode import grafico_barras
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          grafico_barras(Counter(l["regiao"] for l in linhas), titulo="Inquiridos por região (n = 60)")
      - id: quiz-eixo
        type: quiz
        question: >
          Um gráfico de barras mostra a taxa de desemprego de duas regiões (8,1% e 8,9%)
          com o eixo vertical a começar em 8%. Qual o problema?
        options:
          - text: Nenhum; o gráfico é mais legível assim.
            feedback: A legibilidade ganha-se à custa de uma impressão visual enganadora.
          - text: A diferença de 0,8 pontos parece enorme (a segunda barra fica quase 10 vezes maior).
            correct: true
            feedback: Em gráficos de barras, a altura codifica o valor — o eixo deve começar em zero.
          - text: As barras deviam ser circulares.
            feedback: Gráficos circulares são piores para comparar valores próximos.
    reflection:
      question: >
        Pensa num gráfico que viste recentemente na imprensa ou num relatório.
        Que escolhas (escala, categorias, título) moldavam a mensagem? Como o
        redesenharias?
      prompts:
        - O que o gráfico mostrava? O que deixava de fora?
`,"/content/courses/03-sql-arquivos.yaml":`id: sql-arquivos
order: 3
title: SQL para Arquivos e Património Digital
subtitle: Organizar, interrogar e cruzar registos de arquivos, coleções e correspondência
description: >
  Um curso de bases de dados relacionais pensado para quem trabalha com fontes:
  transformar fichas de arquivo em tabelas, filtrar e contar registos, cruzar
  pessoas, cartas e lugares, e reconstruir uma rede de correspondência — sempre
  com atenção aos silêncios do arquivo. Inspirado nas unidades "Edição Digital e
  Arquivo Digital" e "Património e Tecnologias Digitais" do Mestrado em
  Humanidades Digitais da Universidade do Minho.
level: Introdutório
language: SQL
runtime: sql
database: arquivo.sql
hours: 5
prerequisite: pensamento-computacional
certificate: true

lessons:
  - id: do-arquivo-a-tabela
    title: Do arquivo à base de dados
    duration: 30
    skills: [arquivos, dados]
    question: >
      Como transformar as fichas de um arquivo epistolar — quem escreveu a quem,
      quando, de onde e sobre quê — numa estrutura que se possa interrogar?
    intro: >
      Uma base de dados relacional organiza a informação em tabelas ligadas entre
      si. Cada tabela descreve um tipo de entidade (pessoas, cartas, lugares,
      objetos); cada linha é um registo; cada coluna, uma variável. SQL é a
      linguagem para perguntar coisas a essas tabelas.
    learn:
      - type: text
        md: |
          ## Fichas, tabelas e identificadores

          Imagina o fichário de um arquivo. Cada ficha de **pessoa** tem um número,
          um nome, uma profissão. Cada ficha de **carta** diz quem a enviou e quem a
          recebeu — mas, em vez de repetir o nome completo, aponta para o **número**
          da ficha da pessoa. É exatamente assim que funciona uma base de dados
          relacional:

          | Conceito | No arquivo | Na base de dados |
          |---|---|---|
          | Entidade | tipo de ficha | **tabela** (\`pessoas\`, \`cartas\`) |
          | Registo | uma ficha | **linha** |
          | Variável | um campo da ficha | **coluna** (\`nome\`, \`data\`) |
          | Cota | número único da ficha | **chave primária** (\`id\`) |
          | Remissão | "ver ficha n.º 3" | **chave estrangeira** (\`remetente_id\`) |

          A base de dados deste curso, \`arquivo.sql\`, é fictícia: 12 pessoas,
          48 cartas (1878–1915), 8 lugares e 36 objetos de uma pequena casa-museu.
      - type: text
        md: |
          ## A primeira consulta

          \`\`\`sql
          SELECT nome, profissao
          FROM pessoas
          LIMIT 5;
          \`\`\`

          - \`SELECT\` escolhe as **colunas** (\`*\` significa todas);
          - \`FROM\` indica a **tabela**;
          - \`LIMIT\` mostra só as primeiras linhas — útil para espreitar uma tabela grande;
          - o ponto e vírgula termina a instrução.

          As palavras-chave em maiúsculas são uma convenção (o SQL não distingue),
          mas tornam as consultas mais fáceis de ler.
      - type: code
        runnable: true
        code: |
          -- Que tabelas existem e como estão definidas?
          SELECT name AS tabela, sql AS definicao
          FROM sqlite_master
          WHERE type = 'table';
      - type: code
        runnable: true
        code: |
          SELECT * FROM cartas LIMIT 5;
      - type: callout
        variant: method
        title: Modelar é interpretar
        md: |
          Decidir que entidades existem e que campos têm é uma decisão teórica, não
          apenas técnica. Uma coluna \`genero\` com dois valores, uma data obrigatória
          ou um "assunto" único por carta são simplificações que moldam as perguntas
          que poderás fazer depois. Documenta-as.
    experiment:
      md: |
        Espreita as outras tabelas. Muda o nome da tabela, escolhe colunas
        diferentes e altera o \`LIMIT\`.
      code: |
        SELECT id, titulo, tipo, seculo, colecao
        FROM objetos
        LIMIT 8;
      suggestions:
        - Mostra todas as colunas da tabela \`lugares\` (\`SELECT * FROM lugares;\`).
        - Mostra apenas o nome e o ano de nascimento das pessoas.
        - Experimenta \`SELECT COUNT(*) FROM cartas;\` para contar os registos.
    apply:
      - id: sql-pessoas-colunas
        type: code
        title: Ficha resumida de cada pessoa
        prompt: |
          Escreve uma consulta que mostre **apenas** as colunas \`nome\`, \`profissao\`
          e \`nascimento\` de **todas** as pessoas, por esta ordem de colunas.
        starter: |
          SELECT *
          FROM pessoas;
        tests: |
          assert(colunas.length === 3, \`A consulta devolve \${colunas.length} colunas; pedem-se 3 (nome, profissao, nascimento).\`);
          assert(mesmoResultado("SELECT nome, profissao, nascimento FROM pessoas"), "Os valores não coincidem. Confirma a ordem das colunas: nome, profissao, nascimento.");
        hints:
          - Substitui o \`*\` pela lista de colunas, separadas por vírgulas.
          - "\`SELECT nome, profissao, nascimento FROM pessoas;\`"
        solution: |
          SELECT nome, profissao, nascimento
          FROM pessoas;
      - id: sql-contar-objetos
        type: code
        title: Quantos objetos tem a coleção?
        prompt: |
          Usa \`COUNT(*)\` para obter, numa única linha, o número total de registos
          da tabela \`objetos\`.
        starter: |
          SELECT * FROM objetos LIMIT 3;
        tests: |
          assert(linhas.length === 1, "O resultado deve ter uma única linha, com a contagem.");
          assert(linhas[0][0] === 36, \`Esperava 36 objetos; obtive \${linhas[0][0]}.\`);
        hints:
          - "\`COUNT(*)\` conta as linhas de uma tabela: \`SELECT COUNT(*) FROM tabela;\`"
        solution: |
          SELECT COUNT(*) AS total FROM objetos;
      - id: quiz-chave-primaria
        type: quiz
        question: >
          Duas cartas foram escritas por "Rosa Teixeira". Porque é que a tabela
          \`cartas\` guarda \`remetente_id = 3\` em vez do nome?
        options:
          - text: Porque os números ocupam menos espaço e isso é o mais importante.
            feedback: O espaço é uma vantagem menor. A razão principal é outra.
          - text: Para que cada pessoa seja descrita uma única vez e as cartas apontem para essa descrição, evitando grafias divergentes e permitindo cruzar tabelas.
            correct: true
            feedback: Exato. É o princípio da normalização — como uma remissão para a ficha n.º 3 em vez de copiar o nome em cada carta.
          - text: Porque o SQL não consegue guardar texto.
            feedback: Consegue (veja-se a coluna \`nome\`). A escolha é de organização, não de limitação técnica.
    reflection:
      question: >
        Se tivesses de transformar as tuas fontes numa base de dados, que tabelas
        criarias? Que informação ficaria de fora porque não cabe numa coluna?

  - id: filtrar-ordenar
    title: Filtrar e ordenar registos
    duration: 35
    skills: [arquivos, dados]
    question: >
      Que cartas foram escritas em francês antes de 1900? E que objetos do século
      XVIII precisam de intervenção de conservação?
    intro: >
      Raramente queremos ver uma tabela inteira. \`WHERE\` filtra os registos que
      cumprem uma condição e \`ORDER BY\` ordena o resultado — o equivalente a
      folhear o fichário só nas gavetas certas, pela ordem certa.
    learn:
      - type: text
        md: |
          ## WHERE: só os registos que interessam

          \`\`\`sql
          SELECT data, assunto, palavras
          FROM cartas
          WHERE lingua = 'fr';
          \`\`\`

          | Operador | Significado | Exemplo |
          |---|---|---|
          | \`=\` / \`<>\` | igual / diferente | \`lingua = 'pt'\` |
          | \`<\` \`>\` \`<=\` \`>=\` | comparações | \`seculo >= 18\` |
          | \`AND\` / \`OR\` | combinar condições | \`seculo = 18 AND estado = 'frágil'\` |
          | \`BETWEEN a AND b\` | intervalo | \`ano BETWEEN 1700 AND 1799\` |
          | \`IN (...)\` | um de vários | \`assunto IN ('saúde', 'família')\` |
          | \`LIKE\` | padrão de texto (\`%\` = qualquer coisa) | \`titulo LIKE 'Mapa%'\` |
          | \`IS NULL\` | campo vazio | \`lugar_id IS NULL\` |

          Os textos vão entre **aspas simples**. As datas estão no formato
          \`AAAA-MM-DD\`, que tem uma vantagem preciosa: a ordem alfabética coincide
          com a ordem cronológica, por isso \`data < '1900-01-01'\` funciona.
      - type: text
        md: |
          ## ORDER BY: a ordem do resultado

          \`\`\`sql
          SELECT data, assunto FROM cartas
          WHERE lingua = 'fr'
          ORDER BY data;          -- crescente (ASC) por omissão
          \`\`\`

          Usa \`DESC\` para ordem decrescente e várias colunas para desempatar:
          \`ORDER BY seculo DESC, titulo\`.
      - type: code
        runnable: true
        code: |
          SELECT data, lingua, assunto, palavras
          FROM cartas
          WHERE lingua <> 'pt'
          ORDER BY data;
      - type: callout
        variant: tip
        title: A ordem das cláusulas importa
        md: |
          \`SELECT … FROM … WHERE … ORDER BY … LIMIT …\` — por esta ordem. Trocá-las
          dá um erro de sintaxe.
    experiment:
      md: |
        Combina condições. Procura cartas sobre um assunto numa década, objetos de
        uma coleção, títulos com uma palavra.
      code: |
        SELECT titulo, tipo, seculo, estado, colecao
        FROM objetos
        WHERE estado = 'frágil'
        ORDER BY seculo, titulo;
      suggestions:
        - Acrescenta \`AND colecao = 'Arquivo Diocesano'\`.
        - Procura títulos que contenham "Carta" com \`titulo LIKE '%Carta%'\`.
        - "Cartas entre 1890 e 1899: \`WHERE data BETWEEN '1890-01-01' AND '1899-12-31'\`."
    apply:
      - id: sql-cartas-frances
        type: code
        title: Cartas em francês antes de 1900
        prompt: |
          Mostra a \`data\`, o \`assunto\` e o número de \`palavras\` das cartas escritas
          em francês (\`lingua = 'fr'\`) **antes de 1900**, da mais antiga para a mais
          recente.
        starter: |
          SELECT data, assunto, palavras
          FROM cartas
          WHERE lingua = 'fr';
        tests: |
          assert(linhas.length > 0, "A consulta não devolveu nenhuma carta.");
          assert(mesmoResultado("SELECT data, assunto, palavras FROM cartas WHERE lingua = 'fr' AND data < '1900-01-01' ORDER BY data"), "Ainda não coincide. Confirma as duas condições (língua e data) e a ordenação por data.");
        hints:
          - Junta uma segunda condição com \`AND\`.
          - "Como as datas são \`AAAA-MM-DD\`, podes escrever \`data < '1900-01-01'\`."
          - Termina com \`ORDER BY data\`.
        solution: |
          SELECT data, assunto, palavras
          FROM cartas
          WHERE lingua = 'fr' AND data < '1900-01-01'
          ORDER BY data;
      - id: sql-objetos-conservacao
        type: code
        title: Prioridades de conservação
        prompt: |
          A conservadora quer a lista dos objetos em estado \`'frágil'\` **ou**
          \`'razoável'\` anteriores ao século XIX (\`seculo < 19\`). Mostra \`titulo\`,
          \`tipo\` e \`seculo\`, ordenados por século (mais antigos primeiro) e, dentro
          do mesmo século, por título.
        starter: |
          SELECT titulo, tipo, seculo
          FROM objetos
          WHERE estado = 'frágil' OR estado = 'razoável' AND seculo < 19;
        tests: |
          assert(mesmoResultado("SELECT titulo, tipo, seculo FROM objetos WHERE estado IN ('frágil', 'razoável') AND seculo < 19 ORDER BY seculo, titulo"), "O resultado ainda não coincide. Atenção: AND tem prioridade sobre OR — usa parênteses ou IN (...). E não te esqueças do ORDER BY.");
        hints:
          - "Sem parênteses, \`a OR b AND c\` lê-se \`a OR (b AND c)\`."
          - "Escreve \`(estado = 'frágil' OR estado = 'razoável') AND seculo < 19\`, ou usa \`estado IN ('frágil', 'razoável')\`."
          - Ordena com \`ORDER BY seculo, titulo\`.
        solution: |
          SELECT titulo, tipo, seculo
          FROM objetos
          WHERE estado IN ('frágil', 'razoável') AND seculo < 19
          ORDER BY seculo, titulo;
      - id: quiz-datas-texto
        type: quiz
        question: >
          Uma colega guardou as datas como \`12/05/1891\` (dia/mês/ano). O que acontece
          a \`ORDER BY data\`?
        options:
          - text: Funciona igual, o SQL reconhece datas automaticamente.
            feedback: Numa coluna de texto, o SQL ordena carácter a carácter. "01/12/1915" viria antes de "12/05/1891".
          - text: Ordena alfabeticamente pelo dia, o que não corresponde à cronologia — por isso o formato AAAA-MM-DD (ISO 8601) é preferível.
            correct: true
            feedback: Exato. Normalizar datas para ISO 8601 é uma das primeiras tarefas ao digitalizar um arquivo (guardando a forma original noutra coluna).
          - text: Dá um erro de sintaxe.
            feedback: "Não dá erro — e é isso que torna o problema perigoso: o resultado parece correto."
    reflection:
      question: >
        Que datas das tuas fontes são incertas, aproximadas ou expressas noutros
        calendários? Como as representarias numa coluna sem apagar essa incerteza?

  - id: contar-agrupar
    title: Contar e agrupar
    duration: 35
    skills: [arquivos, dados]
    question: >
      Sobre que assuntos se escrevia mais nesta correspondência? As cartas em
      francês são mais longas do que as em português?
    intro: >
      As funções de agregação resumem muitos registos num só valor; \`GROUP BY\`
      calcula esse resumo para cada grupo. É a passagem da ficha individual para
      o padrão — e também o momento de lembrar o que o padrão esconde.
    learn:
      - type: text
        md: |
          ## Funções de agregação

          | Função | Devolve |
          |---|---|
          | \`COUNT(*)\` | número de linhas |
          | \`COUNT(DISTINCT coluna)\` | número de valores diferentes |
          | \`SUM(coluna)\` | soma |
          | \`AVG(coluna)\` | média |
          | \`MIN(coluna)\` / \`MAX(coluna)\` | menor / maior valor |

          \`\`\`sql
          SELECT MIN(data), MAX(data), COUNT(*) FROM cartas;
          \`\`\`
      - type: text
        md: |
          ## GROUP BY: um resumo por grupo

          \`\`\`sql
          SELECT lingua, COUNT(*) AS n
          FROM cartas
          GROUP BY lingua
          ORDER BY n DESC;
          \`\`\`

          Lê-se: "agrupa as cartas por língua e, para cada grupo, mostra a língua e
          quantas cartas tem". \`AS n\` dá um nome (alias) à coluna calculada, que
          depois podes usar no \`ORDER BY\`.

          Para filtrar **grupos** (e não registos) usa \`HAVING\`:
          \`GROUP BY assunto HAVING COUNT(*) >= 5\`.
      - type: code
        runnable: true
        code: |
          SELECT assunto, COUNT(*) AS cartas, ROUND(AVG(palavras)) AS media_palavras
          FROM cartas
          GROUP BY assunto
          ORDER BY cartas DESC;
      - type: callout
        variant: ethics
        title: Contar o que sobreviveu
        md: |
          Estas contagens descrevem o **arquivo**, não necessariamente o passado.
          Se as cartas de negócios foram guardadas com mais cuidado do que as de
          família, a distribuição dos assuntos reflete políticas de conservação.
          Interpreta frequências como indícios a explicar, não como factos sobre a
          época.
    experiment:
      md: |
        Agrupa por outras colunas e experimenta outras funções.
      code: |
        SELECT substr(data, 1, 3) || '0' AS decada, COUNT(*) AS cartas
        FROM cartas
        GROUP BY decada
        ORDER BY decada;
      suggestions:
        - Conta os objetos por \`tipo\` e por \`colecao\`.
        - "Usa \`HAVING COUNT(*) >= 5\` para mostrar só os assuntos com cinco ou mais cartas."
        - Qual é a carta mais longa? (\`MAX(palavras)\`)
    apply:
      - id: sql-cartas-por-assunto
        type: code
        title: Assuntos mais frequentes
        prompt: |
          Conta as cartas por \`assunto\`. O resultado deve ter duas colunas — o
          assunto e o número de cartas — ordenadas da maior para a menor contagem
          e, em caso de empate, por ordem alfabética do assunto.
        starter: |
          SELECT assunto
          FROM cartas;
        tests: |
          assert(colunas.length === 2, "O resultado deve ter duas colunas: o assunto e a contagem.");
          assert(mesmoResultado("SELECT assunto, COUNT(*) AS n FROM cartas GROUP BY assunto ORDER BY n DESC, assunto"), "Ainda não coincide. Usaste GROUP BY assunto e ORDER BY contagem DESC, assunto?");
        hints:
          - "\`SELECT assunto, COUNT(*) AS n FROM cartas GROUP BY assunto\`"
          - "Ordena com \`ORDER BY n DESC, assunto\`."
        solution: |
          SELECT assunto, COUNT(*) AS n
          FROM cartas
          GROUP BY assunto
          ORDER BY n DESC, assunto;
      - id: sql-media-palavras-lingua
        type: code
        title: Extensão média por língua
        prompt: |
          Calcula, para cada \`lingua\`, o número de cartas e a média de \`palavras\`
          arredondada às unidades (\`ROUND(AVG(palavras))\`). Ordena por língua.
          As colunas devem ser: língua, número de cartas, média.
        starter: |
          SELECT lingua, AVG(palavras)
          FROM cartas;
        tests: |
          assert(colunas.length === 3, "Pedem-se três colunas: língua, número de cartas e média.");
          assert(mesmoResultado("SELECT lingua, COUNT(*), ROUND(AVG(palavras)) FROM cartas GROUP BY lingua ORDER BY lingua"), "Ainda não coincide. Sem GROUP BY, AVG calcula uma só média para toda a tabela.");
        hints:
          - Falta \`GROUP BY lingua\`.
          - "\`SELECT lingua, COUNT(*), ROUND(AVG(palavras)) FROM cartas GROUP BY lingua ORDER BY lingua;\`"
        solution: |
          SELECT lingua, COUNT(*) AS cartas, ROUND(AVG(palavras)) AS media
          FROM cartas
          GROUP BY lingua
          ORDER BY lingua;
      - id: quiz-pequenos-grupos
        type: quiz
        question: >
          Há apenas uma carta em alemão, com 1054 palavras. A média das cartas em
          alemão é, portanto, a mais alta. O que concluir?
        options:
          - text: Que os correspondentes alemães escreviam cartas mais longas.
            feedback: Com um único caso, a "média" é esse caso. Não permite generalizar.
          - text: Nada de geral — um grupo com n = 1 não sustenta comparações; mostra sempre a contagem ao lado da média.
            correct: true
            feedback: Exato. Por isso a consulta pede o número de cartas e a média lado a lado.
          - text: Que houve um erro na base de dados.
            feedback: "Não há erro: o problema é interpretativo, não técnico."
    reflection:
      question: >
        Que contagens costumas apresentar nos teus trabalhos? Indicas sempre o
        número de casos em que se baseiam?

  - id: cruzar-tabelas
    title: Cruzar tabelas com JOIN
    duration: 40
    skills: [arquivos, dados]
    question: >
      Quem escreveu cada carta, de que cidade, e quais são as cidades de onde
      partiu mais correspondência?
    intro: >
      A força das bases de dados relacionais está em cruzar tabelas. \`JOIN\`
      emparelha os registos de duas tabelas através de uma coluna comum — como
      seguir a remissão de uma ficha de carta para a ficha da pessoa.
    learn:
      - type: text
        md: |
          ## JOIN … ON

          \`\`\`sql
          SELECT c.data, p.nome AS remetente, c.assunto
          FROM cartas AS c
          JOIN pessoas AS p ON p.id = c.remetente_id
          ORDER BY c.data
          LIMIT 10;
          \`\`\`

          - \`AS c\` e \`AS p\` são **aliases**: nomes curtos para as tabelas;
          - \`ON p.id = c.remetente_id\` diz que registos combinam: a pessoa cujo \`id\`
            é igual ao \`remetente_id\` da carta;
          - \`c.data\` significa "a coluna \`data\` da tabela \`c\`" — necessário quando
            duas tabelas têm colunas com o mesmo nome (como \`id\` ou \`lugar_id\`).
      - type: text
        md: |
          ## A mesma tabela duas vezes

          Cada carta tem um remetente **e** um destinatário, ambos na tabela
          \`pessoas\`. Juntamos essa tabela duas vezes, com aliases diferentes:

          \`\`\`sql
          SELECT r.nome AS de, d.nome AS para, c.data
          FROM cartas AS c
          JOIN pessoas AS r ON r.id = c.remetente_id
          JOIN pessoas AS d ON d.id = c.destinatario_id;
          \`\`\`
      - type: code
        runnable: true
        code: |
          SELECT c.data, r.nome AS de, d.nome AS para, l.nome AS escrita_em
          FROM cartas AS c
          JOIN pessoas AS r ON r.id = c.remetente_id
          JOIN pessoas AS d ON d.id = c.destinatario_id
          JOIN lugares AS l ON l.id = c.lugar_id
          ORDER BY c.data
          LIMIT 12;
      - type: callout
        variant: tip
        title: JOIN e LEFT JOIN
        md: |
          \`JOIN\` só mostra os pares que combinam. \`LEFT JOIN\` mantém **todos** os
          registos da tabela da esquerda, mesmo sem correspondência (com \`NULL\` nas
          colunas da direita) — essencial para encontrar ausências, como pessoas que
          nunca escreveram.
    experiment:
      md: |
        Cruza objetos com lugares, ou cartas com lugares, e agrupa o resultado.
      code: |
        SELECT l.nome AS lugar, COUNT(*) AS objetos
        FROM objetos AS o
        JOIN lugares AS l ON l.id = o.lugar_id
        GROUP BY l.nome
        ORDER BY objetos DESC;
      suggestions:
        - Mostra o nome do destinatário das cartas em francês.
        - "Quem nunca enviou uma carta? \`SELECT p.nome FROM pessoas p LEFT JOIN cartas c ON c.remetente_id = p.id WHERE c.id IS NULL;\`"
    apply:
      - id: sql-cartas-remetente
        type: code
        title: Cartas com o nome do remetente
        prompt: |
          Lista as cartas sobre \`'saúde'\` com três colunas: a \`data\`, o **nome** do
          remetente e o **nome** do destinatário, por ordem cronológica.
        starter: |
          SELECT data, remetente_id, destinatario_id
          FROM cartas
          WHERE assunto = 'saúde'
          ORDER BY data;
        tests: |
          assert(colunas.length === 3, "Pedem-se três colunas: data, remetente e destinatário.");
          assert(mesmoResultado("SELECT c.data, r.nome, d.nome FROM cartas c JOIN pessoas r ON r.id = c.remetente_id JOIN pessoas d ON d.id = c.destinatario_id WHERE c.assunto = 'saúde' ORDER BY c.data"), "Ainda não coincide. Juntaste a tabela pessoas duas vezes (uma para o remetente, outra para o destinatário)?");
        hints:
          - Precisas de dois JOIN com a tabela \`pessoas\`, cada um com o seu alias (por exemplo \`r\` e \`d\`).
          - "\`JOIN pessoas AS r ON r.id = c.remetente_id\` e \`JOIN pessoas AS d ON d.id = c.destinatario_id\`."
          - Com aliases, escreve \`c.data\`, \`c.assunto\`, \`r.nome\`, \`d.nome\`.
        solution: |
          SELECT c.data, r.nome AS remetente, d.nome AS destinatario
          FROM cartas AS c
          JOIN pessoas AS r ON r.id = c.remetente_id
          JOIN pessoas AS d ON d.id = c.destinatario_id
          WHERE c.assunto = 'saúde'
          ORDER BY c.data;
      - id: sql-cartas-por-cidade
        type: code
        title: De onde partiam as cartas?
        prompt: |
          Conta as cartas por **nome** do lugar onde foram escritas
          (\`cartas.lugar_id\` → \`lugares\`). Duas colunas: nome do lugar e número de
          cartas, da maior para a menor contagem; em caso de empate, por nome.
        starter: |
          SELECT lugar_id, COUNT(*) AS n
          FROM cartas
          GROUP BY lugar_id;
        tests: |
          assert(mesmoResultado("SELECT l.nome, COUNT(*) AS n FROM cartas c JOIN lugares l ON l.id = c.lugar_id GROUP BY l.nome ORDER BY n DESC, l.nome"), "Ainda não coincide. Junta a tabela lugares, agrupa pelo nome do lugar e ordena por contagem decrescente e nome.");
        hints:
          - "\`FROM cartas AS c JOIN lugares AS l ON l.id = c.lugar_id\`"
          - "Agrupa com \`GROUP BY l.nome\` e ordena com \`ORDER BY n DESC, l.nome\`."
        solution: |
          SELECT l.nome AS lugar, COUNT(*) AS n
          FROM cartas AS c
          JOIN lugares AS l ON l.id = c.lugar_id
          GROUP BY l.nome
          ORDER BY n DESC, l.nome;
      - id: order-join
        type: order
        prompt: Ordena as partes de uma consulta que conta as cartas enviadas por cada profissão.
        items:
          - SELECT p.profissao, COUNT(*) AS cartas
          - FROM cartas AS c
          - JOIN pessoas AS p ON p.id = c.remetente_id
          - GROUP BY p.profissao
          - ORDER BY cartas DESC;
        explanation: >
          A ordem é fixa: escolher colunas, indicar a tabela principal, juntar a
          segunda, agrupar e, por fim, ordenar o resultado agregado.
    reflection:
      question: >
        Nas tuas fontes, que entidades se ligam a outras (pessoas a lugares,
        documentos a instituições)? Que perguntas só consegues responder cruzando-as?

  - id: rede-correspondencia
    title: Da base de dados à rede de correspondência
    duration: 40
    skills: [arquivos, metodo]
    question: >
      Quem está no centro desta rede epistolar — e quem quase não aparece? O que
      a estrutura da base de dados nos deixa (ou não) ver?
    intro: >
      Uma tabela de cartas é também uma lista de ligações entre pessoas. Com SQL
      podemos extrair essa rede — pares remetente → destinatário com o número de
      cartas — e prepará-la para análise de redes ou visualização. É também a
      altura de pensar nos silêncios.
    learn:
      - type: text
        md: |
          ## Arestas de uma rede

          Na análise de redes, as pessoas são **nós** e as cartas são **arestas**
          (ligações dirigidas, de quem escreve para quem recebe). Contar as cartas
          por par dá o **peso** de cada ligação:

          \`\`\`sql
          SELECT r.nome AS origem, d.nome AS destino, COUNT(*) AS peso
          FROM cartas c
          JOIN pessoas r ON r.id = c.remetente_id
          JOIN pessoas d ON d.id = c.destinatario_id
          GROUP BY origem, destino
          ORDER BY peso DESC;
          \`\`\`

          Esta tabela pode ser exportada para ferramentas como o Gephi ou
          visualizada numa página web (como vais fazer no curso de JavaScript).
      - type: text
        md: |
          ## Subconsultas: perguntas dentro de perguntas

          Uma consulta pode usar o resultado de outra entre parênteses:

          \`\`\`sql
          -- Pessoas que escreveram mais cartas do que a média por remetente
          SELECT remetente_id, COUNT(*) AS n FROM cartas
          GROUP BY remetente_id
          HAVING n > (SELECT COUNT(*) * 1.0 / COUNT(DISTINCT remetente_id) FROM cartas);
          \`\`\`
      - type: code
        runnable: true
        code: |
          -- Grau de cada pessoa: cartas enviadas e recebidas
          SELECT p.nome,
                 (SELECT COUNT(*) FROM cartas WHERE remetente_id = p.id) AS enviadas,
                 (SELECT COUNT(*) FROM cartas WHERE destinatario_id = p.id) AS recebidas
          FROM pessoas p
          ORDER BY enviadas + recebidas DESC;
      - type: callout
        variant: ethics
        title: Os silêncios do arquivo
        md: |
          Uma pessoa com poucas ligações pode ter sido periférica — ou ter tido as
          suas cartas destruídas, dispersas ou nunca catalogadas. As mulheres, as
          pessoas não alfabetizadas e os grupos subalternos estão muitas vezes
          sub-representados nos arquivos. Uma rede construída a partir de um fundo
          documental é a rede **desse fundo**, não necessariamente a das pessoas.
    experiment:
      md: |
        Explora a rede: pares mais fortes, ligações recíprocas, pessoas isoladas.
      code: |
        SELECT r.nome AS origem, d.nome AS destino, COUNT(*) AS peso
        FROM cartas c
        JOIN pessoas r ON r.id = c.remetente_id
        JOIN pessoas d ON d.id = c.destinatario_id
        GROUP BY origem, destino
        ORDER BY peso DESC, origem;
      suggestions:
        - Filtra só as ligações com peso 3 ou mais (\`HAVING peso >= 3\`).
        - Restringe a rede a uma década com \`WHERE c.data LIKE '189%'\`.
    apply:
      - id: sql-arestas
        type: code
        title: A tabela de arestas
        prompt: |
          Produz a lista de ligações da rede: **nome** do remetente, **nome** do
          destinatário e número de cartas (peso), ordenada por peso decrescente e,
          em caso de empate, pelo nome do remetente e depois do destinatário.
        starter: |
          SELECT remetente_id, destinatario_id
          FROM cartas;
        tests: |
          assert(colunas.length === 3, "Pedem-se três colunas: origem, destino e peso.");
          assert(mesmoResultado("SELECT r.nome AS o, d.nome AS de, COUNT(*) AS peso FROM cartas c JOIN pessoas r ON r.id = c.remetente_id JOIN pessoas d ON d.id = c.destinatario_id GROUP BY o, de ORDER BY peso DESC, o, de"), "Ainda não coincide. Precisas de dois JOIN com pessoas, GROUP BY pelos dois nomes e ORDER BY peso DESC, origem, destino.");
        hints:
          - Começa pelos dois JOIN da lição anterior.
          - Agrupa pelos dois nomes e conta com \`COUNT(*)\`.
          - "\`ORDER BY peso DESC, origem, destino\`"
        solution: |
          SELECT r.nome AS origem, d.nome AS destino, COUNT(*) AS peso
          FROM cartas AS c
          JOIN pessoas AS r ON r.id = c.remetente_id
          JOIN pessoas AS d ON d.id = c.destinatario_id
          GROUP BY origem, destino
          ORDER BY peso DESC, origem, destino;
      - id: sql-nunca-escreveram
        type: code
        title: Quem nunca escreveu?
        prompt: |
          Usa \`LEFT JOIN\` para listar, por ordem alfabética, o \`nome\` das pessoas
          que **não enviaram nenhuma carta** neste fundo documental.
        starter: |
          SELECT p.nome
          FROM pessoas AS p
          JOIN cartas AS c ON c.remetente_id = p.id
          ORDER BY p.nome;
        tests: |
          assert(mesmoResultado("SELECT p.nome FROM pessoas p WHERE p.id NOT IN (SELECT remetente_id FROM cartas) ORDER BY p.nome"), "Ainda não coincide. Com LEFT JOIN, as pessoas sem cartas ficam com c.id a NULL: filtra com WHERE c.id IS NULL.");
          assert(/left\\s+join/i.test(consulta), "O resultado está certo, mas o exercício pede que uses LEFT JOIN.");
        hints:
          - Troca \`JOIN\` por \`LEFT JOIN\`.
          - "Acrescenta \`WHERE c.id IS NULL\` antes do \`ORDER BY\`."
        solution: |
          SELECT p.nome
          FROM pessoas AS p
          LEFT JOIN cartas AS c ON c.remetente_id = p.id
          WHERE c.id IS NULL
          ORDER BY p.nome;
      - id: quiz-rede-arquivo
        type: quiz
        question: >
          Na rede, Clara Vasconcelos tem apenas ligações com Henrique Lacerda. Qual
          é a interpretação mais prudente?
        options:
          - text: Clara Vasconcelos tinha uma vida social muito restrita.
            feedback: É uma afirmação sobre a pessoa que os dados não sustentam — só conhecemos as cartas que este arquivo conservou.
          - text: No fundo documental conservado, Clara aparece apenas ligada a Henrique; é preciso saber como o fundo foi constituído antes de interpretar.
            correct: true
            feedback: Exato. A história custodial do arquivo (quem guardou, doou, selecionou) faz parte da interpretação.
          - text: A base de dados está incompleta e deve ser descartada.
            feedback: Todas as fontes são parciais. O que importa é explicitar essa parcialidade.
    reflection:
      question: >
        Como foi constituído o arquivo ou o corpus com que trabalhas? Que vozes
        ficaram de fora e como podes torná-lo explícito nos teus resultados?
`,"/content/courses/04-edicao-digital-tei.yaml":`id: edicao-digital-tei
order: 4
title: Edição Digital de Texto com XML/TEI
subtitle: Codificar, descrever e interrogar fontes textuais com XML, TEI e XPath
description: >
  Da transcrição à edição digital: marcar um texto em XML, estruturar um
  documento segundo as diretrizes da Text Encoding Initiative (TEI), codificar
  abreviaturas, rasuras e intervenções editoriais, e interrogar documentos e
  corpora com XPath. Inspirado nas unidades "Edição Digital e Arquivo Digital",
  "Edição de Património Textual" e "Corpora nas Humanidades Digitais" do Mestrado
  em Humanidades Digitais da Universidade do Minho.
level: Introdutório
language: XML/TEI · XPath
runtime: xml
hours: 5
prerequisite: pensamento-computacional
certificate: true

lessons:
  - id: marcar-um-texto
    title: Marcar um texto com XML
    duration: 30
    skills: [edicao, texto]
    question: >
      Como tornar explícito, para uma máquina, que "Rosa" é uma pessoa, "Braga" um
      lugar e "12 de Maio de 1891" uma data — sem alterar o texto da fonte?
    intro: >
      XML é uma linguagem de marcação: acrescenta ao texto etiquetas que dizem o
      que cada parte é. Não executa nada — descreve. É a base da edição digital
      académica, porque separa o texto da sua interpretação e da sua apresentação.
    learn:
      - type: text
        md: |
          ## Elementos, atributos e texto

          \`\`\`xml
          <carta>
            <p>Recebi a tua carta de <date when="1891-04-28">28 do mez passado</date>.</p>
            <p>Um abraço da tua <persName>Amélia</persName>.</p>
          </carta>
          \`\`\`

          | Peça | Exemplo | Função |
          |---|---|---|
          | **Elemento** | \`<persName>Amélia</persName>\` | marca uma porção de texto |
          | Etiqueta de abertura / fecho | \`<p>\` … \`</p>\` | delimitam o elemento |
          | **Atributo** | \`when="1891-04-28"\` | informação sobre o elemento |
          | Elemento vazio | \`<lb/>\` | marca um ponto (ex.: quebra de linha) |

          Repara no atributo \`when\`: o texto conserva a forma da fonte ("28 do mez
          passado") e o atributo guarda a interpretação normalizada. **Transcrição e
          interpretação coexistem.**
      - type: text
        md: |
          ## Boa formação: as regras que não se negociam

          Um documento XML só é legível por máquinas se estiver **bem-formado**:

          1. Há **um único** elemento raiz que contém todos os outros.
          2. Cada elemento aberto é **fechado** (\`<p>…</p>\` ou \`<lb/>\`).
          3. Os elementos **encaixam** sem se cruzar: \`<p><hi>…</hi></p>\` ✓, \`<p><hi>…</p></hi>\` ✗.
          4. Os valores dos atributos vão **entre aspas**.
          5. Maiúsculas contam: \`<P>\` e \`<p>\` são elementos diferentes.

          Neste curso, quando executas um documento, o HumanCode verifica a boa
          formação e mostra que elementos usaste.
      - type: code
        runnable: true
        code: |
          <carta>
            <p>Em <placeName>Braga</placeName>, a <date when="1891-05-12">12 de Maio de 1891</date>.</p>
            <p>Minha querida <persName>Rosa</persName>, recebi a tua carta.</p>
          </carta>
      - type: callout
        variant: method
        title: Marcar é interpretar
        md: |
          Decidir que "Madame Duval" é uma pessoa (e qual) já é um ato
          interpretativo. A grande vantagem da marcação explícita é que essas
          decisões ficam visíveis, discutíveis e reutilizáveis por outros
          investigadores.
    experiment:
      md: |
        Edita o documento: marca mais nomes e lugares, acrescenta atributos e
        experimenta "estragar" a boa formação para ver a mensagem de erro.
      code: |
        <carta>
          <p>O Sr. Joaquim Ferraz prometeu levar os exemplares para o Porto
            na próxima semana.</p>
          <p>Escreve-me sobre Madame Duval e a tradução para Paris.</p>
        </carta>
      suggestions:
        - Marca "Joaquim Ferraz" e "Madame Duval" com \`<persName>\`.
        - Marca "Porto" e "Paris" com \`<placeName>\`.
        - Apaga um \`</p>\` e executa — lê a mensagem de erro.
    apply:
      - id: xml-corrigir-boa-formacao
        type: code
        title: Corrigir um documento mal formado
        prompt: |
          Este documento tem **dois** problemas de boa formação: um atributo sem
          aspas e elementos que se cruzam. Corrige-os sem alterar o texto.
        starter: |
          <carta>
            <p>Escrevo de <placeName>Coimbra</placeName> a <date when=1892-02-03>3 de Fevereiro</date>.</p>
            <p>Cumprimentos ao <persName>Dr. Lacerda</p></persName>
          </carta>
        tests: |
          assert(texto("//date/@when") === "1892-02-03", "O atributo when deve valer 1892-02-03 (entre aspas).");
          assert(contar("//p/persName") === 1, "O <persName> deve estar dentro do segundo <p>.");
          assert(texto("//persName") === "Dr. Lacerda", "O texto do <persName> deve ser 'Dr. Lacerda'.");
        hints:
          - "Os valores dos atributos vão entre aspas: \`when=\\"1892-02-03\\"\`."
          - "Fecha primeiro o elemento que abriste por último: \`<persName>…</persName></p>\`."
        solution: |
          <carta>
            <p>Escrevo de <placeName>Coimbra</placeName> a <date when="1892-02-03">3 de Fevereiro</date>.</p>
            <p>Cumprimentos ao <persName>Dr. Lacerda</persName></p>
          </carta>
      - id: xml-marcar-entidades
        type: code
        title: Marcar pessoas e lugares
        prompt: |
          Marca com \`<persName>\` as **duas** pessoas e com \`<placeName>\` os **dois**
          lugares mencionados nesta frase. Não alteres o texto.
        starter: |
          <carta>
            <p>A Luísa Meireles tirou o retrato em Lisboa e Ernesto Valadares levou-o para o Funchal.</p>
          </carta>
        tests: |
          assert(contar("//persName") === 2, \`Encontrei \${contar("//persName")} elementos <persName>; esperava 2.\`);
          assert(contar("//placeName") === 2, \`Encontrei \${contar("//placeName")} elementos <placeName>; esperava 2.\`);
          const nomes = xpath("//persName").join("|");
          assert(nomes.includes("Luísa Meireles") && nomes.includes("Ernesto Valadares"), "Os <persName> devem conter 'Luísa Meireles' e 'Ernesto Valadares'.");
          const lugares = xpath("//placeName").join("|");
          assert(lugares.includes("Lisboa") && lugares.includes("Funchal"), "Os <placeName> devem conter 'Lisboa' e 'Funchal'.");
          assert(texto("//p").replace(/\\s+/g, " ") === "A Luísa Meireles tirou o retrato em Lisboa e Ernesto Valadares levou-o para o Funchal.", "O texto da frase foi alterado: a marcação deve envolvê-lo sem o mudar.");
        hints:
          - "Envolve cada nome: \`<persName>Luísa Meireles</persName>\`."
          - "Faz o mesmo para os lugares: \`<placeName>Lisboa</placeName>\`. Repara que \\"o Funchal\\" — o artigo fica fora da marcação."
        solution: |
          <carta>
            <p>A <persName>Luísa Meireles</persName> tirou o retrato em <placeName>Lisboa</placeName> e <persName>Ernesto Valadares</persName> levou-o para o <placeName>Funchal</placeName>.</p>
          </carta>
      - id: quiz-atributo-when
        type: quiz
        question: >
          Porque se escreve \`<date when="1891-04-28">28 do mez passado</date>\` em vez
          de substituir o texto por "1891-04-28"?
        options:
          - text: Porque o XML não aceita números no texto.
            feedback: Aceita. A razão é editorial.
          - text: Para preservar a forma da fonte (grafia e expressão originais) e, ao mesmo tempo, registar uma interpretação normalizada e pesquisável.
            correct: true
            feedback: Exato. É um princípio central da edição digital — fidelidade à fonte e interpretação explícita, lado a lado.
          - text: Por razões estéticas de apresentação.
            feedback: A apresentação é tratada à parte (por exemplo com CSS ou XSLT). Aqui trata-se de informação.
    reflection:
      question: >
        Que elementos das tuas fontes gostarias de marcar (pessoas, lugares,
        datas, conceitos, falas)? Que decisões interpretativas isso implicaria?

  - id: estrutura-tei
    title: A estrutura de um documento TEI
    duration: 35
    skills: [edicao, metodo]
    question: >
      Como descrever, no próprio ficheiro, de onde vem uma carta, quem a
      transcreveu e onde está o original?
    intro: >
      A TEI (Text Encoding Initiative) é o padrão internacional para codificar
      textos nas Humanidades. Define um vocabulário comum de elementos e obriga a
      separar os metadados (o \`teiHeader\`) do texto (\`text\`).
    learn:
      - type: text
        md: |
          ## O esqueleto mínimo

          \`\`\`xml
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>
              <fileDesc>
                <titleStmt><title>…</title></titleStmt>
                <publicationStmt><p>…</p></publicationStmt>
                <sourceDesc><p>…</p></sourceDesc>
              </fileDesc>
            </teiHeader>
            <text>
              <body>
                <p>…</p>
              </body>
            </text>
          </TEI>
          \`\`\`

          - \`xmlns\` declara que os elementos pertencem ao vocabulário TEI;
          - \`titleStmt\`: título e responsabilidades (autor, transcritor);
          - \`publicationStmt\`: quem publica a edição digital e em que condições;
          - \`sourceDesc\`: a **fonte** — o manuscrito, a sua cota, o arquivo;
          - \`body\`: o texto propriamente dito.
      - type: text
        md: |
          ## Cartas: \`correspDesc\` e a estrutura da carta

          Para correspondência, a TEI tem elementos próprios: no cabeçalho,
          \`correspDesc\` com uma \`correspAction type="sent"\` (quem, onde, quando) e
          outra \`type="received"\`; no corpo, \`opener\` (data tópica e saudação),
          \`closer\` (despedida e assinatura) e \`postscript\`.

          \`\`\`xml
          <correspAction type="sent">
            <persName ref="#AS">Amélia Sarmento</persName>
            <placeName>Braga</placeName>
            <date when="1891-05-12"/>
          </correspAction>
          \`\`\`

          O atributo \`ref="#AS"\` liga o nome a um identificador único da pessoa —
          tal como a chave estrangeira no curso de SQL.
      - type: code
        runnable: true
        code: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>
              <fileDesc>
                <titleStmt>
                  <title>Bilhete de Joaquim Ferraz a Amélia Sarmento</title>
                  <author>Joaquim Ferraz</author>
                </titleStmt>
                <publicationStmt><p>Edição de exercício (fictícia).</p></publicationStmt>
                <sourceDesc>
                  <msDesc>
                    <msIdentifier>
                      <repository>Casa-Museu Sarmento</repository>
                      <idno>CMS-CART-0017</idno>
                    </msIdentifier>
                  </msDesc>
                </sourceDesc>
              </fileDesc>
            </teiHeader>
            <text>
              <body>
                <div type="letter">
                  <opener><salute>Exma. Senhora,</salute></opener>
                  <p>Envio as caixas de papel pedidas e a conta do mez de Fevereiro.</p>
                  <closer><signed>Joaquim Ferraz</signed></closer>
                </div>
              </body>
            </text>
          </TEI>
      - type: callout
        variant: method
        title: Metadados são parte da edição
        md: |
          Um texto sem \`sourceDesc\` é um texto sem proveniência. Indicar o arquivo,
          a cota e quem transcreveu é o que permite verificar, citar e reutilizar
          uma edição digital — os princípios FAIR (Findable, Accessible,
          Interoperable, Reusable) começam aqui.
    experiment:
      md: |
        Completa o cabeçalho deste bilhete e acrescenta \`correspDesc\` dentro de um
        \`profileDesc\` (a seguir ao \`fileDesc\`).
      code: |
        <TEI xmlns="http://www.tei-c.org/ns/1.0">
          <teiHeader>
            <fileDesc>
              <titleStmt><title>Bilhete</title></titleStmt>
              <publicationStmt><p>Exercício.</p></publicationStmt>
              <sourceDesc><p>Fonte por identificar.</p></sourceDesc>
            </fileDesc>
          </teiHeader>
          <text>
            <body>
              <p>Chego amanhã no comboio das 5. — H.</p>
            </body>
          </text>
        </TEI>
      suggestions:
        - Acrescenta \`<author>Henrique Lacerda</author>\` ao \`titleStmt\`.
        - Substitui o \`<p>\` de \`sourceDesc\` por um \`msDesc\` com \`repository\` e \`idno\`.
        - Acrescenta um \`profileDesc\` com \`correspDesc\` e duas \`correspAction\`.
    apply:
      - id: tei-completar-header
        type: code
        title: Completar o cabeçalho TEI
        prompt: |
          Completa o \`teiHeader\`:

          - no \`titleStmt\`, acrescenta um \`<author>\` com o valor \`Rosa Teixeira\`;
          - no \`sourceDesc\`, substitui o parágrafo por um \`<msDesc>\` com
            \`<msIdentifier>\`, que contenha \`<repository>Casa-Museu Sarmento</repository>\`
            e \`<idno>CMS-CART-0071</idno>\`.
        starter: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>
              <fileDesc>
                <titleStmt>
                  <title>Carta de Rosa Teixeira a Ernesto Valadares</title>
                </titleStmt>
                <publicationStmt><p>Edição de exercício.</p></publicationStmt>
                <sourceDesc><p>Carta manuscrita.</p></sourceDesc>
              </fileDesc>
            </teiHeader>
            <text>
              <body>
                <p>Li o seu artigo sobre as escolas operárias e concordo com quase tudo.</p>
              </body>
            </text>
          </TEI>
        tests: |
          assert(existe("/tei:TEI"), "O elemento raiz deve ser <TEI> com xmlns=\\"http://www.tei-c.org/ns/1.0\\".");
          assert(texto("//tei:titleStmt/tei:author") === "Rosa Teixeira", "Falta <author>Rosa Teixeira</author> dentro do <titleStmt>.");
          assert(texto("//tei:sourceDesc/tei:msDesc/tei:msIdentifier/tei:repository") === "Casa-Museu Sarmento", "Falta o <repository> dentro de sourceDesc/msDesc/msIdentifier.");
          assert(texto("//tei:sourceDesc/tei:msDesc/tei:msIdentifier/tei:idno") === "CMS-CART-0071", "Falta o <idno>CMS-CART-0071</idno> dentro do <msIdentifier>.");
        hints:
          - "\`<author>\` vai logo a seguir ao \`<title>\`, dentro de \`<titleStmt>\`."
          - "Estrutura: \`<sourceDesc><msDesc><msIdentifier><repository>…</repository><idno>…</idno></msIdentifier></msDesc></sourceDesc>\`."
        solution: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>
              <fileDesc>
                <titleStmt>
                  <title>Carta de Rosa Teixeira a Ernesto Valadares</title>
                  <author>Rosa Teixeira</author>
                </titleStmt>
                <publicationStmt><p>Edição de exercício.</p></publicationStmt>
                <sourceDesc>
                  <msDesc>
                    <msIdentifier>
                      <repository>Casa-Museu Sarmento</repository>
                      <idno>CMS-CART-0071</idno>
                    </msIdentifier>
                  </msDesc>
                </sourceDesc>
              </fileDesc>
            </teiHeader>
            <text>
              <body>
                <p>Li o seu artigo sobre as escolas operárias e concordo com quase tudo.</p>
              </body>
            </text>
          </TEI>
      - id: tei-corresp-desc
        type: code
        title: Descrever o envio e a receção
        prompt: |
          Acrescenta ao cabeçalho um \`<profileDesc>\` (a seguir ao \`</fileDesc>\`) com
          um \`<correspDesc>\` que contenha:

          - uma \`<correspAction type="sent">\` com \`<persName>Marie Duval</persName>\`,
            \`<placeName>Paris</placeName>\` e \`<date when="1893-11-20"/>\`;
          - uma \`<correspAction type="received">\` com \`<persName>Rosa Teixeira</persName>\`.
        starter: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>
              <fileDesc>
                <titleStmt><title>Carta de Marie Duval a Rosa Teixeira</title></titleStmt>
                <publicationStmt><p>Edição de exercício.</p></publicationStmt>
                <sourceDesc><p>Casa-Museu Sarmento, CMS-CART-0058.</p></sourceDesc>
              </fileDesc>
            </teiHeader>
            <text>
              <body>
                <p xml:lang="fr">La traduction avance lentement, mais l'éditeur est patient.</p>
              </body>
            </text>
          </TEI>
        tests: |
          const base = "//tei:teiHeader/tei:profileDesc/tei:correspDesc";
          assert(existe(base), "Falta <profileDesc><correspDesc>…</correspDesc></profileDesc> dentro do <teiHeader>.");
          assert(texto(base + "/tei:correspAction[@type='sent']/tei:persName") === "Marie Duval", "A correspAction type=\\"sent\\" deve conter <persName>Marie Duval</persName>.");
          assert(texto(base + "/tei:correspAction[@type='sent']/tei:placeName") === "Paris", "A correspAction type=\\"sent\\" deve conter <placeName>Paris</placeName>.");
          assert(texto(base + "/tei:correspAction[@type='sent']/tei:date/@when") === "1893-11-20", "A data de envio deve ser <date when=\\"1893-11-20\\"/>.");
          assert(texto(base + "/tei:correspAction[@type='received']/tei:persName") === "Rosa Teixeira", "A correspAction type=\\"received\\" deve conter <persName>Rosa Teixeira</persName>.");
        hints:
          - "\`<profileDesc>\` fica dentro de \`<teiHeader>\`, depois de \`</fileDesc>\`."
          - "\`<correspAction type=\\"sent\\">…</correspAction>\` e \`<correspAction type=\\"received\\">…</correspAction>\` vão dentro de \`<correspDesc>\`."
        solution: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>
              <fileDesc>
                <titleStmt><title>Carta de Marie Duval a Rosa Teixeira</title></titleStmt>
                <publicationStmt><p>Edição de exercício.</p></publicationStmt>
                <sourceDesc><p>Casa-Museu Sarmento, CMS-CART-0058.</p></sourceDesc>
              </fileDesc>
              <profileDesc>
                <correspDesc>
                  <correspAction type="sent">
                    <persName>Marie Duval</persName>
                    <placeName>Paris</placeName>
                    <date when="1893-11-20"/>
                  </correspAction>
                  <correspAction type="received">
                    <persName>Rosa Teixeira</persName>
                  </correspAction>
                </correspDesc>
              </profileDesc>
            </teiHeader>
            <text>
              <body>
                <p xml:lang="fr">La traduction avance lentement, mais l'éditeur est patient.</p>
              </body>
            </text>
          </TEI>
      - id: order-tei
        type: order
        prompt: Ordena os elementos do topo para o fundo de um documento TEI mínimo.
        items:
          - "<TEI xmlns=\\"http://www.tei-c.org/ns/1.0\\">"
          - <teiHeader> com <fileDesc> (título, publicação, fonte)
          - <profileDesc> (por exemplo, correspDesc)
          - <text> com <body>
          - </TEI>
        explanation: >
          Primeiro os metadados (teiHeader: descrição do ficheiro e, depois, do
          perfil do texto), só então o texto. A raiz TEI envolve tudo.
    reflection:
      question: >
        Que informação de proveniência das tuas fontes costumas perder quando as
        transcreves para um processador de texto? Onde a colocarias num teiHeader?

  - id: fenomenos-textuais
    title: Codificar abreviaturas, rasuras e intervenções
    duration: 40
    skills: [edicao, texto]
    question: >
      Como registar, numa edição digital, que a autora escreveu "prox." e
      queria dizer "próxima", que riscou uma palavra, ou que se enganou ao
      escrever?
    intro: >
      Uma edição crítica não é uma simples cópia: regista as particularidades da
      fonte e as intervenções do editor. A TEI tem elementos para isso, e
      \`<choice>\` permite guardar várias leituras ao mesmo tempo.
    learn:
      - type: text
        md: |
          ## Leituras alternativas com \`<choice>\`

          | Fenómeno | Codificação TEI |
          |---|---|
          | Abreviatura e desdobramento | \`<choice><abbr>prox.</abbr><expan>próxima</expan></choice>\` |
          | Erro e correção do editor | \`<choice><sic>Mandote</sic><corr>Mando-te</corr></choice>\` |
          | Grafia antiga e regularização | \`<choice><orig>mez</orig><reg>mês</reg></choice>\` |
          | Palavra riscada pelo autor | \`<del rend="strikethrough">Não sei</del>\` |
          | Palavra acrescentada pelo autor | \`<add place="above">Ainda não sei</add>\` |
          | Nota do editor | \`<note type="editorial">…</note>\` |
          | Trecho ilegível | \`<unclear>…</unclear>\` ou \`<gap reason="illegible"/>\` |

          Com \`<choice>\`, a mesma edição pode ser apresentada de forma
          **diplomática** (como está na fonte: "prox.", "Mandote") ou
          **interpretativa** (regularizada: "próxima", "Mando-te"). O XML guarda as
          duas; a apresentação escolhe.
      - type: code
        runnable: true
        code: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader><fileDesc>
              <titleStmt><title>Excerto</title></titleStmt>
              <publicationStmt><p>Exercício.</p></publicationStmt>
              <sourceDesc><p>Carta CMS-CART-0042 (excerto).</p></sourceDesc>
            </fileDesc></teiHeader>
            <text><body>
              <p>levar os exemplares na <choice><abbr>prox.</abbr><expan>próxima</expan></choice> semana.
                <del rend="strikethrough">Não sei</del><add place="above">Ainda não sei</add> se o inspector nos dará os livros.</p>
              <postscript><p>P.S. — <choice><sic>Mandote</sic><corr>Mando-te</corr></choice> o retrato.</p></postscript>
            </body></text>
          </TEI>
      - type: callout
        variant: method
        title: Critérios de edição
        md: |
          Que abreviaturas desdobrar? Regularizar a ortografia ou não? Estas opções
          devem constar dos critérios de edição (por exemplo, num \`encodingDesc\` /
          \`editorialDecl\` do cabeçalho) e ser aplicadas de forma consistente. Um
          corpus codificado de forma inconsistente produz contagens enganadoras.
    experiment:
      md: |
        Codifica os fenómenos deste excerto fictício: uma abreviatura ("Sr."), uma
        grafia antiga ("mez"), uma palavra riscada e uma nota editorial.
      code: |
        <TEI xmlns="http://www.tei-c.org/ns/1.0">
          <teiHeader><fileDesc>
            <titleStmt><title>Excerto para codificar</title></titleStmt>
            <publicationStmt><p>Exercício.</p></publicationStmt>
            <sourceDesc><p>Fictícia.</p></sourceDesc>
          </fileDesc></teiHeader>
          <text><body>
            <p>O Sr. Brandão diz que o livro sai no fim do mez, se o papel chegar a tempo.</p>
          </body></text>
        </TEI>
      suggestions:
        - "Desdobra \\"Sr.\\" com \`<choice><abbr>Sr.</abbr><expan>Senhor</expan></choice>\`."
        - "Regulariza \\"mez\\" com \`<choice><orig>mez</orig><reg>mês</reg></choice>\`."
        - "Acrescenta uma nota: \`<note type=\\"editorial\\">António Brandão, tipógrafo.</note>\`."
    apply:
      - id: tei-choice-abreviaturas
        type: code
        title: Desdobrar abreviaturas
        prompt: |
          Codifica as **duas** abreviaturas do parágrafo com
          \`<choice><abbr>…</abbr><expan>…</expan></choice>\`:
          "Exma." → "Excelentíssima" e "Snra." → "Senhora".
        starter: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader><fileDesc>
              <titleStmt><title>Saudação</title></titleStmt>
              <publicationStmt><p>Exercício.</p></publicationStmt>
              <sourceDesc><p>Fictícia.</p></sourceDesc>
            </fileDesc></teiHeader>
            <text><body>
              <p>Exma. Snra. D. Amélia Sarmento</p>
            </body></text>
          </TEI>
        tests: |
          assert(contar("//tei:choice") === 2, \`Encontrei \${contar("//tei:choice")} elementos <choice>; esperava 2.\`);
          assert(contar("//tei:choice[tei:abbr and tei:expan]") === 2, "Cada <choice> deve conter um <abbr> e um <expan>.");
          const pares = xpath("//tei:choice").map((_, i) => texto(\`(//tei:choice)[\${i + 1}]/tei:abbr\`) + "=" + texto(\`(//tei:choice)[\${i + 1}]/tei:expan\`));
          assert(pares.includes("Exma.=Excelentíssima"), "Falta o par <abbr>Exma.</abbr> / <expan>Excelentíssima</expan>.");
          assert(pares.includes("Snra.=Senhora"), "Falta o par <abbr>Snra.</abbr> / <expan>Senhora</expan>.");
        hints:
          - "Substitui \\"Exma.\\" por \`<choice><abbr>Exma.</abbr><expan>Excelentíssima</expan></choice>\`."
          - O mesmo para "Snra." — o espaço entre as duas abreviaturas fica fora dos elementos.
        solution: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader><fileDesc>
              <titleStmt><title>Saudação</title></titleStmt>
              <publicationStmt><p>Exercício.</p></publicationStmt>
              <sourceDesc><p>Fictícia.</p></sourceDesc>
            </fileDesc></teiHeader>
            <text><body>
              <p><choice><abbr>Exma.</abbr><expan>Excelentíssima</expan></choice> <choice><abbr>Snra.</abbr><expan>Senhora</expan></choice> D. Amélia Sarmento</p>
            </body></text>
          </TEI>
      - id: tei-del-add
        type: code
        title: Rasura e acrescento
        prompt: |
          Na fonte, a autora riscou "segunda" e escreveu por cima "terça". Codifica a
          palavra riscada com \`<del rend="strikethrough">\` e a palavra acrescentada
          com \`<add place="above">\`. Depois, acrescenta no fim do parágrafo uma
          \`<note type="editorial">\` (com qualquer texto) a explicar a intervenção.
        starter: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader><fileDesc>
              <titleStmt><title>Aviso</title></titleStmt>
              <publicationStmt><p>Exercício.</p></publicationStmt>
              <sourceDesc><p>Fictícia.</p></sourceDesc>
            </fileDesc></teiHeader>
            <text><body>
              <p>A escola reabre na segunda terça-feira de Outubro.</p>
            </body></text>
          </TEI>
        tests: |
          assert(texto("//tei:del") === "segunda", "O <del> deve conter exatamente a palavra riscada: 'segunda'.");
          assert(texto("//tei:del/@rend") === "strikethrough", "O <del> deve ter rend=\\"strikethrough\\".");
          assert(texto("//tei:add") === "terça", "O <add> deve conter exatamente 'terça'.");
          assert(texto("//tei:add/@place") === "above", "O <add> deve ter place=\\"above\\".");
          assert(existe("//tei:p/tei:note[@type='editorial']"), "Falta uma <note type=\\"editorial\\"> dentro do parágrafo.");
        hints:
          - "\`<del rend=\\"strikethrough\\">segunda</del>\` envolve a palavra riscada."
          - "\\"terça-feira\\": só \\"terça\\" foi acrescentado — \`<add place=\\"above\\">terça</add>-feira\`."
          - "No fim do parágrafo, antes de \`</p>\`: \`<note type=\\"editorial\\">…</note>\`."
        solution: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader><fileDesc>
              <titleStmt><title>Aviso</title></titleStmt>
              <publicationStmt><p>Exercício.</p></publicationStmt>
              <sourceDesc><p>Fictícia.</p></sourceDesc>
            </fileDesc></teiHeader>
            <text><body>
              <p>A escola reabre na <del rend="strikethrough">segunda</del> <add place="above">terça</add>-feira de Outubro.<note type="editorial">A autora riscou "segunda" e escreveu "terça" na entrelinha superior.</note></p>
            </body></text>
          </TEI>
      - id: quiz-diplomatica
        type: quiz
        question: >
          Uma edição digital codifica \`<choice><sic>Mandote</sic><corr>Mando-te</corr></choice>\`.
          Qual destas afirmações é correta?
        options:
          - text: O editor apagou o erro da autora, que deixa de estar documentado.
            feedback: Pelo contrário — o erro fica registado em <sic>, ao lado da correção.
          - text: A mesma codificação permite apresentar uma versão diplomática (Mandote) e uma interpretativa (Mando-te).
            correct: true
            feedback: Exato. A separação entre codificação e apresentação é uma das grandes vantagens da edição digital.
          - text: <sic> e <corr> são sinónimos e podem ser usados indiferentemente.
            feedback: "Não: <sic> marca o que está na fonte; <corr> a correção proposta pelo editor."
    reflection:
      question: >
        Nas tuas fontes, que particularidades (grafias, abreviaturas, rasuras,
        marginália) costumam desaparecer nas transcrições? Que se perde com isso?

  - id: interrogar-xpath
    title: Interrogar documentos com XPath
    duration: 35
    skills: [edicao, texto]
    runtime: xpath
    document: carta_tei.xml
    question: >
      Que pessoas são mencionadas na carta de Amélia Sarmento? Em que data foi
      enviada e que abreviaturas o editor desdobrou?
    intro: >
      Depois de codificado, um documento TEI pode ser interrogado com XPath: uma
      linguagem para apontar para partes de um documento XML, como um endereço.
      Nesta lição consultas o ficheiro \`carta_tei.xml\` — uma carta completa e
      codificada (podes ver a sua estrutura no primeiro exemplo).
    learn:
      - type: text
        md: |
          ## Caminhos

          | Expressão | Seleciona |
          |---|---|
          | \`/tei:TEI/tei:teiHeader\` | o cabeçalho (caminho absoluto) |
          | \`//tei:persName\` | **todos** os \`persName\`, em qualquer nível |
          | \`//tei:body//tei:persName\` | os \`persName\` dentro do corpo do texto |
          | \`//tei:date/@when\` | o **atributo** \`when\` de cada \`date\` |
          | \`//tei:title/text()\` | o texto do título |
          | \`//tei:correspAction[@type='sent']\` | só as ações de envio (**predicado**) |
          | \`count(//tei:placeName)\` | o número de \`placeName\` |

          Como os elementos TEI pertencem ao espaço de nomes TEI, escreve-se o
          prefixo \`tei:\` antes de cada nome.

          No editor desta lição escreves **uma expressão por linha**; o resultado de
          cada uma aparece numa tabela. Linhas começadas por \`(:\` são comentários.
      - type: code
        runnable: true
        code: |
          (: Elementos de topo e título :)
          /tei:TEI/*
          //tei:titleStmt/tei:title
          //tei:sourceDesc//tei:idno
      - type: code
        runnable: true
        code: |
          //tei:body//tei:persName
          //tei:body//tei:persName/@ref
          count(//tei:body//tei:placeName)
      - type: callout
        variant: tip
        title: Predicados
        md: |
          Os parênteses retos filtram: \`//tei:date[@when > '1891']\` não funciona em
          XPath 1.0 com texto, mas \`//tei:persName[@ref='#AS']\`,
          \`//tei:p[contains(., 'escola')]\` ou \`(//tei:p)[1]\` (o primeiro parágrafo)
          sim.
    experiment:
      md: |
        Explora a carta: saudações, notas editoriais, abreviaturas e respetivos
        desdobramentos, rasuras e acrescentos.
      code: |
        //tei:opener/tei:salute
        //tei:choice/tei:abbr
        //tei:choice/tei:expan
        //tei:note[@type='editorial']
      suggestions:
        - "Que texto foi riscado? \`//tei:del\`"
        - "Em que parágrafos aparece a palavra \\"escola\\"? \`//tei:p[contains(., 'escola')]\`"
        - "Quantos elementos tem o documento? \`count(//*)\`"
    apply:
      - id: xpath-pessoas-corpo
        type: code
        title: Pessoas mencionadas no texto
        prompt: |
          Escreve uma expressão XPath que devolva o texto de todos os \`persName\`
          que aparecem **no corpo** da carta (dentro de \`body\`), mas não no
          cabeçalho.
        starter: |
          //tei:persName
        tests: |
          const esperado = xpath("//tei:body//tei:persName");
          assert(resultados.length === esperado.length, \`A expressão devolve \${resultados.length} resultados; no corpo da carta há \${esperado.length} persName.\`);
          assert(JSON.stringify(resultados) === JSON.stringify(esperado), "Os resultados não coincidem com os persName do corpo da carta.");
        hints:
          - "\`//tei:persName\` procura no documento inteiro, incluindo o teiHeader."
          - "Começa pelo corpo: \`//tei:body\` e depois \`//tei:persName\` dentro dele."
        solution: |
          //tei:body//tei:persName
      - id: xpath-data-envio
        type: code
        title: Data de envio
        prompt: |
          Escreve uma expressão que devolva o valor do atributo \`when\` da data que
          está dentro da \`correspAction\` de **envio** (\`type="sent"\`).
        starter: |
          //tei:date/@when
        tests: |
          assert(resultados.length === 1, \`A expressão devolve \${resultados.length} resultados; esperava apenas 1 (a data de envio).\`);
          assert(resultados[0] === "1891-05-12", \`Esperava 1891-05-12; obtive \${resultados[0]}.\`);
        hints:
          - "Filtra a correspAction com um predicado: \`//tei:correspAction[@type='sent']\`."
          - "Depois desce até à data e ao atributo: \`/tei:date/@when\`."
        solution: |
          //tei:correspAction[@type='sent']/tei:date/@when
      - id: xpath-contar-abreviaturas
        type: code
        title: Quantas intervenções editoriais?
        prompt: |
          Usa \`count()\` para contar **todos** os elementos \`choice\` da carta.
        starter: |
          //tei:choice
        tests: |
          assert(/count\\s*\\(/.test(expressao), "Usa a função count() na última expressão.");
          assert(resultados[0] === String(contar("//tei:choice")), \`O documento tem \${contar("//tei:choice")} elementos choice; a tua expressão devolveu \${resultados[0]}.\`);
        hints:
          - "\`count(expressão)\` devolve o número de nós selecionados."
        solution: |
          count(//tei:choice)
    reflection:
      question: >
        Que perguntas gostarias de fazer às tuas fontes se estivessem codificadas
        em TEI? Que marcação seria necessária para as responder?

  - id: do-documento-ao-corpus
    title: Do documento ao corpus
    duration: 35
    skills: [edicao, metodo]
    runtime: xpath
    document: correspondencia_tei.xml
    question: >
      Num pequeno corpus de cartas codificadas, que cartas foram escritas em
      francês, quem as enviou e sobre que assuntos?
    intro: >
      Quando muitos documentos seguem a mesma codificação, as perguntas passam a
      ser feitas ao corpus inteiro. Nesta lição consultas \`correspondencia_tei.xml\`:
      um \`teiCorpus\` com quatro cartas, cada uma com o seu cabeçalho (incluindo
      língua e palavras-chave).
    learn:
      - type: text
        md: |
          ## Um corpus TEI

          \`\`\`xml
          <teiCorpus xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>…cabeçalho do corpus…</teiHeader>
            <TEI xml:id="CMS-CART-0017">
              <teiHeader>…correspDesc, textClass, langUsage…</teiHeader>
              <text>…</text>
            </TEI>
            <TEI xml:id="CMS-CART-0042">…</TEI>
          </teiCorpus>
          \`\`\`

          A consistência é tudo: se todas as cartas registam a língua em
          \`langUsage/language/@ident\`, uma única expressão responde por todas.
      - type: text
        md: |
          ## Predicados que olham para dentro

          Um predicado pode testar descendentes. Esta expressão devolve o
          identificador das cartas cujo cabeçalho diz que estão em francês:

          \`\`\`
          //tei:TEI[.//tei:language/@ident = 'fr']/@xml:id
          \`\`\`

          E esta, o remetente de cada carta sobre "negócios":

          \`\`\`
          //tei:TEI[.//tei:term = 'negócios']//tei:correspAction[@type='sent']/tei:persName
          \`\`\`
      - type: code
        runnable: true
        code: |
          //tei:TEI/@xml:id
          //tei:correspAction[@type='sent']/tei:persName
          //tei:keywords/tei:term
      - type: callout
        variant: ethics
        title: Pequenos corpora, grandes cuidados
        md: |
          Um corpus de quatro cartas é útil para aprender, mas qualquer conclusão
          sobre "a correspondência da época" exigiria saber como as cartas foram
          selecionadas. Documenta os critérios de constituição do corpus no seu
          cabeçalho.
    experiment:
      md: |
        Interroga o corpus: datas de envio, lugares de origem, cartas por pessoa.
      code: |
        //tei:correspAction[@type='sent']/tei:date/@when
        //tei:correspAction[@type='sent']/tei:placeName
        count(//tei:TEI)
      suggestions:
        - "Cartas recebidas por Rosa Teixeira: \`//tei:TEI[.//tei:correspAction[@type='received']/tei:persName = 'Rosa Teixeira']/@xml:id\`"
        - "Cartas anteriores a 1890: \`//tei:TEI[starts-with(.//tei:date/@when, '188')]/@xml:id\`"
    apply:
      - id: xpath-cartas-frances
        type: code
        title: Cartas em francês
        prompt: |
          Escreve uma expressão que devolva o \`xml:id\` das cartas (\`TEI\`) cujo
          cabeçalho indica a língua francesa (\`language/@ident = 'fr'\`).
        starter: |
          //tei:TEI/@xml:id
        tests: |
          const esperado = xpath("//tei:TEI[.//tei:language/@ident='fr']/@xml:id");
          assert(JSON.stringify(resultados) === JSON.stringify(esperado), \`Esperava \${JSON.stringify(esperado)}; obtive \${JSON.stringify(resultados)}.\`);
        hints:
          - "Acrescenta um predicado a \`//tei:TEI\`: \`[.//tei:language/@ident = 'fr']\`."
          - "O ponto (\`.\`) no início do predicado significa \\"a partir deste TEI\\"."
        solution: |
          //tei:TEI[.//tei:language/@ident = 'fr']/@xml:id
      - id: xpath-remetentes-rosa
        type: code
        title: Quem escreveu a Rosa Teixeira?
        prompt: |
          Escreve uma expressão que devolva o **nome do remetente** (\`persName\` da
          \`correspAction\` de envio) de cada carta **recebida** por Rosa Teixeira.
        starter: |
          //tei:correspAction[@type='sent']/tei:persName
        tests: |
          const esperado = xpath("//tei:TEI[.//tei:correspAction[@type='received']/tei:persName='Rosa Teixeira']//tei:correspAction[@type='sent']/tei:persName");
          assert(JSON.stringify(resultados) === JSON.stringify(esperado), \`Esperava \${JSON.stringify(esperado)}; obtive \${JSON.stringify(resultados)}.\`);
        hints:
          - "Primeiro seleciona as cartas recebidas por Rosa: \`//tei:TEI[.//tei:correspAction[@type='received']/tei:persName = 'Rosa Teixeira']\`."
          - "Depois desce até ao remetente: \`//tei:correspAction[@type='sent']/tei:persName\`."
        solution: |
          //tei:TEI[.//tei:correspAction[@type='received']/tei:persName = 'Rosa Teixeira']//tei:correspAction[@type='sent']/tei:persName
      - id: quiz-corpus-consistencia
        type: quiz
        question: >
          Numa das cartas, a língua foi registada como \`<language ident="FR"/>\` (em
          maiúsculas). O que acontece à consulta \`[.//tei:language/@ident = 'fr']\`?
        options:
          - text: Encontra-a na mesma, o XPath ignora maiúsculas.
            feedback: Não ignora — a comparação de texto é exata.
          - text: A carta fica de fora sem qualquer aviso — por isso a codificação deve seguir critérios consistentes (e ser validada).
            correct: true
            feedback: Exato. Esquemas (ODD, RelaxNG) e validação automática ajudam a evitar estas inconsistências silenciosas.
          - text: Dá um erro de sintaxe.
            feedback: A expressão é válida; simplesmente não encontra essa carta.
    reflection:
      question: >
        Se constituísses um corpus a partir das tuas fontes, que metadados
        registarias de forma sistemática em cada documento, e porquê?
`,"/content/courses/05-javascript-interfaces.yaml":`id: javascript-interfaces
order: 5
title: JavaScript para Interfaces Web e Visualização
subtitle: Dados, páginas e visualizações para comunicar investigação na web
description: >
  A linguagem da web aplicada às Humanidades: variáveis e tipos, coleções de
  registos em JSON, funções e transformações (filter, map, reduce), geração de
  páginas HTML acessíveis e visualização de uma coleção patrimonial. Inspirado
  nas unidades "Interfaces Web", "Introdução à Programação para Artes Mediáticas"
  e "Visualização de Dados e Informação" do Mestrado em Humanidades Digitais da
  Universidade do Minho.
level: Introdutório
language: JavaScript
runtime: javascript
hours: 5
prerequisite: pensamento-computacional
certificate: true

lessons:
  - id: primeiros-passos-js
    title: Primeiros passos em JavaScript
    duration: 30
    skills: [web, logica]
    question: >
      Quantos anos tinha Amélia Sarmento quando escreveu a carta de 1891 — e como
      escrever essa frase automaticamente para cada correspondente?
    intro: >
      JavaScript é a linguagem que corre em todos os navegadores: é com ela que
      se constroem interfaces, mapas, cronologias e visualizações interativas. Se
      já conheces Python, vais reconhecer as ideias — muda sobretudo a escrita.
    learn:
      - type: text
        md: |
          ## Variáveis e tipos

          \`\`\`javascript
          const nome = "Amélia Sarmento";   // texto (string)
          const nascimento = 1858;          // número
          let digitalizada = false;         // booleano
          console.log(nome, 1891 - nascimento);
          \`\`\`

          - \`const\` cria uma variável que não muda de valor; \`let\`, uma que pode mudar;
          - cada instrução termina (opcionalmente) com \`;\`;
          - comentários começam por \`//\`;
          - \`console.log(...)\` mostra valores no resultado (como \`print\` em Python).

          | Python | JavaScript |
          |---|---|
          | \`print(x)\` | \`console.log(x)\` |
          | \`True\` / \`False\` / \`None\` | \`true\` / \`false\` / \`null\` |
          | \`f"Olá {nome}"\` | \`\` \`Olá \${nome}\` \`\` |
          | \`len(texto)\` | \`texto.length\` |
          | \`texto.upper()\` | \`texto.toUpperCase()\` |
          | \`and\` / \`or\` / \`not\` | \`&&\` / \`\\|\\|\` / \`!\` |
      - type: text
        md: |
          ## Texto com modelos (template literals)

          Entre acentos graves (\`\` \` \`\`), \`\${...}\` insere o valor de uma expressão:

          \`\`\`javascript
          const idade = 1891 - nascimento;
          console.log(\`\${nome} tinha \${idade} anos em 1891.\`);
          \`\`\`
      - type: code
        runnable: true
        code: |
          const nome = "Amélia Sarmento";
          const nascimento = 1858;
          const anoCarta = 1891;
          const idade = anoCarta - nascimento;
          console.log(\`\${nome} tinha \${idade} anos quando escreveu a carta.\`);
          console.log(nome.toUpperCase(), nome.length, "caracteres");
      - type: callout
        variant: tip
        title: Comparar com ===
        md: |
          Em JavaScript compara-se com \`===\` (igual) e \`!==\` (diferente). O \`==\`
          antigo faz conversões automáticas surpreendentes (\`"1" == 1\` é verdadeiro)
          — evita-o.
    experiment:
      md: |
        Muda os valores, experimenta outros métodos de texto e condições.
      code: |
        const titulo = "Carta de Amélia Sarmento a Rosa Teixeira";
        console.log(titulo.length);
        console.log(titulo.includes("Rosa"));
        console.log(titulo.split(" "));
        const ano = 1891;
        if (ano < 1900) {
          console.log("Século XIX");
        } else {
          console.log("Século XX ou posterior");
        }
      suggestions:
        - "Experimenta \`titulo.toLowerCase()\` e \`titulo.slice(0, 5)\`."
        - Muda o ano para 1905 e vê o resultado da condição.
    apply:
      - id: js-idade-frase
        type: code
        title: Uma frase automática
        prompt: |
          Cria a variável \`idade\` (o ano da carta menos o ano de nascimento) e a
          variável \`frase\` com o texto exato:
          \`Joaquim Ferraz tinha 33 anos em 1884.\` — construída com um template
          literal a partir das variáveis. Mostra-a com \`console.log\`.
        starter: |
          const nome = "Joaquim Ferraz";
          const nascimento = 1851;
          const anoCarta = 1884;

          console.log(frase);
        tests: |
          assert(typeof idade !== "undefined" && idade === 33, "A variável idade deve valer anoCarta - nascimento (33).");
          assert(frase === "Joaquim Ferraz tinha 33 anos em 1884.", \`A frase deve ser exatamente "Joaquim Ferraz tinha 33 anos em 1884."; obtive "\${frase}".\`);
          assert(__codigo__.includes("\${"), "Constrói a frase com um template literal (\`...\${variavel}...\`), sem escrever os valores à mão.");
          assert(__saida__.includes("Joaquim Ferraz tinha 33 anos em 1884."), "Mostra a frase com console.log.");
        hints:
          - "\`const idade = anoCarta - nascimento;\`"
          - "\`const frase = \`\${nome} tinha \${idade} anos em \${anoCarta}.\`;\` (com acentos graves)."
        solution: |
          const nome = "Joaquim Ferraz";
          const nascimento = 1851;
          const anoCarta = 1884;
          const idade = anoCarta - nascimento;
          const frase = \`\${nome} tinha \${idade} anos em \${anoCarta}.\`;
          console.log(frase);
      - id: js-seculo
        type: code
        title: Em que século?
        prompt: |
          Escreve a função \`seculo(ano)\` que devolve o século de um ano (1900 → 19,
          1901 → 20). Dica: \`Math.ceil(ano / 100)\` arredonda para cima.
        starter: |
          function seculo(ano) {
            // escreve aqui
          }

          console.log(seculo(1755), seculo(1900), seculo(1901));
        tests: |
          for (const [a, s] of [[1755, 18], [1900, 19], [1901, 20], [2024, 21], [1, 1], [100, 1]]) {
            assert(seculo(a) === s, \`seculo(\${a}) deveria ser \${s}; obtive \${seculo(a)}.\`);
          }
        hints:
          - Uma função devolve um valor com \`return\`.
          - "\`return Math.ceil(ano / 100);\`"
        solution: |
          function seculo(ano) {
            return Math.ceil(ano / 100);
          }

          console.log(seculo(1755), seculo(1900), seculo(1901));
      - id: quiz-const-let
        type: quiz
        question: >
          Escreves \`const total = 0;\` e, mais abaixo, \`total = total + 1;\`. O que acontece?
        options:
          - text: total passa a valer 1.
            feedback: "Não: uma variável declarada com const não pode receber outro valor."
          - text: Dá um erro (TypeError), porque const não permite reatribuir — para um contador usa let.
            correct: true
            feedback: Exato. Usa const por omissão e let apenas para valores que mudam, como contadores.
          - text: total passa a ser o texto "01".
            feedback: Isso aconteceria se total fosse texto. Aqui o problema é a reatribuição.
    reflection:
      question: >
        Que informação dos teus projetos gostarias de mostrar numa página web
        (fichas, cronologias, mapas, citações)?

  - id: colecoes-objetos
    title: Arrays e objetos — os registos de uma coleção
    duration: 35
    skills: [web, dados]
    question: >
      Quantos objetos de uma coleção patrimonial já estão digitalizados, e de que
      tipos são?
    intro: >
      Na web, os dados viajam quase sempre em JSON: listas (arrays) de objetos com
      pares nome: valor. É o equivalente às listas e dicionários de Python — e às
      linhas de uma tabela.
    learn:
      - type: text
        md: |
          ## Objetos e arrays

          \`\`\`javascript
          const objeto = {
            id: "OBJ-001",
            titulo: "Painel de figura avulsa",
            ano: 1735,
            digitalizado: true,
            tags: ["azulejo", "faiança"],
          };
          console.log(objeto.titulo, objeto.tags[0]);

          const anos = [1735, 1890, 1612];
          console.log(anos.length, anos[0]);
          \`\`\`

          - \`objeto.campo\` lê um campo (ou \`objeto["campo"]\`);
          - os índices dos arrays começam em 0;
          - \`array.push(x)\` acrescenta um elemento ao fim.
      - type: text
        md: |
          ## Percorrer uma coleção

          \`\`\`javascript
          const { objetos } = dados.json("colecao.json");   // 36 registos
          let n = 0;
          for (const o of objetos) {
            if (o.digitalizado) n += 1;
          }
          console.log(n, "digitalizados");
          \`\`\`

          No HumanCode, \`dados.json(nome)\` lê um ficheiro JSON da pasta de dados
          (numa página real usarias \`fetch\`). \`const { objetos } = …\` extrai o campo
          \`objetos\` do ficheiro (desestruturação).
      - type: code
        runnable: true
        code: |
          const { fonte, objetos } = dados.json("colecao.json");
          console.log(fonte);
          console.log(objetos.length, "objetos");
          console.log(objetos[0]);
          tabela(objetos.slice(0, 6), ["id", "titulo", "tipo", "ano", "lugar", "estado"]);
      - type: callout
        variant: method
        title: JSON e interoperabilidade
        md: |
          JSON é hoje um dos formatos mais usados para partilhar dados de coleções
          (por exemplo, nas APIs de museus e bibliotecas e no IIIF). Escolher nomes
          de campos claros e documentá-los é tão importante como os próprios dados.
    experiment:
      md: |
        Explora a coleção: conta por tipo, por lugar, por estado.
      code: |
        const { objetos } = dados.json("colecao.json");
        const porTipo = {};
        for (const o of objetos) {
          porTipo[o.tipo] = (porTipo[o.tipo] ?? 0) + 1;
        }
        console.log(porTipo);
      suggestions:
        - Conta por \`lugar\` em vez de \`tipo\`.
        - Mostra o título dos objetos do século 16.
        - "\`objetos.map(o => o.ano)\` dá a lista de anos."
    apply:
      - id: js-contar-digitalizados
        type: code
        title: Quantos estão digitalizados?
        prompt: |
          Percorre \`objetos\` e guarda em \`digitalizados\` o número de objetos com
          \`digitalizado\` verdadeiro.
        starter: |
          const { objetos } = dados.json("colecao.json");
          let digitalizados = 0;

          console.log(digitalizados);
        tests: |
          const certo = dados.json("colecao.json").objetos.filter((o) => o.digitalizado).length;
          assert(digitalizados === certo, \`Esperava \${certo} objetos digitalizados; obtive \${digitalizados}.\`);
        hints:
          - "\`for (const o of objetos) { ... }\`"
          - "Dentro do ciclo: \`if (o.digitalizado) digitalizados += 1;\`"
        solution: |
          const { objetos } = dados.json("colecao.json");
          let digitalizados = 0;
          for (const o of objetos) {
            if (o.digitalizado) digitalizados += 1;
          }
          console.log(digitalizados);
      - id: js-contar-por-colecao
        type: code
        title: Objetos por coleção
        prompt: |
          Constrói o objeto \`porColecao\` em que cada chave é o nome de uma coleção
          (campo \`colecao\`) e o valor é o número de objetos dessa coleção.
        starter: |
          const { objetos } = dados.json("colecao.json");
          const porColecao = {};

          console.log(porColecao);
        tests: |
          const certo = {};
          for (const o of dados.json("colecao.json").objetos) certo[o.colecao] = (certo[o.colecao] ?? 0) + 1;
          for (const [k, v] of Object.entries(certo)) {
            assert(porColecao[k] === v, \`Para "\${k}" esperava \${v}; obtive \${porColecao[k]}.\`);
          }
          assert(Object.keys(porColecao).length === Object.keys(certo).length, "porColecao tem chaves a mais ou a menos.");
        hints:
          - Para cada objeto, soma 1 à contagem da sua coleção.
          - "\`porColecao[o.colecao] = (porColecao[o.colecao] ?? 0) + 1;\` — \`??\` usa 0 quando a chave ainda não existe."
        solution: |
          const { objetos } = dados.json("colecao.json");
          const porColecao = {};
          for (const o of objetos) {
            porColecao[o.colecao] = (porColecao[o.colecao] ?? 0) + 1;
          }
          console.log(porColecao);
      - id: quiz-json
        type: quiz
        question: >
          Num registo JSON, \`"ano": "1735"\` e \`"ano": 1735\` são equivalentes?
        options:
          - text: Sim, são exatamente iguais.
            feedback: "Não: o primeiro é texto, o segundo é um número. \\"1735\\" + 1 dá \\"17351\\"."
          - text: Não — um é texto e o outro número; os tipos determinam o que se pode calcular, por isso devem ser consistentes em toda a coleção.
            correct: true
            feedback: Exato. Tipos inconsistentes são uma das causas mais comuns de erros silenciosos em visualizações.
          - text: Depende do navegador.
            feedback: O comportamento é definido pela linguagem e é o mesmo em todos os navegadores.
    reflection:
      question: >
        Que campos teria uma ficha JSON de um objeto, documento ou entrevista do teu
        projeto? Que campos seriam difíceis de normalizar?

  - id: funcoes-transformacoes
    title: Funções, filter, map e reduce
    duration: 35
    skills: [web, logica]
    question: >
      Como obter rapidamente os títulos dos objetos frágeis, os anos de uma
      coleção ou o objeto mais antigo — com instruções curtas e legíveis?
    intro: >
      As coleções em JavaScript têm métodos que recebem funções: \`filter\` escolhe
      elementos, \`map\` transforma-os, \`reduce\` resume-os. São a base do
      processamento de dados para a web.
    learn:
      - type: text
        md: |
          ## Funções flecha

          \`\`\`javascript
          function dobro(x) { return x * 2; }   // forma clássica
          const dobro2 = (x) => x * 2;           // função flecha
          \`\`\`

          ## filter, map, reduce, sort

          \`\`\`javascript
          const frageis = objetos.filter((o) => o.estado === "frágil");
          const titulos = frageis.map((o) => o.titulo);
          const soma = objetos.reduce((acc, o) => acc + o.ano, 0);
          const porAno = [...objetos].sort((a, b) => a.ano - b.ano);
          \`\`\`

          | Método | Devolve |
          |---|---|
          | \`filter(f)\` | os elementos para os quais \`f\` é verdadeiro |
          | \`map(f)\` | um array novo com \`f\` aplicada a cada elemento |
          | \`reduce(f, inicial)\` | um único valor acumulado |
          | \`sort(f)\` | o array ordenado (altera-o — por isso copiamos com \`[...objetos]\`) |
          | \`find(f)\` | o primeiro elemento que cumpre \`f\` |
          | \`some(f)\` / \`every(f)\` | se algum / todos cumprem \`f\` |
      - type: code
        runnable: true
        code: |
          const { objetos } = dados.json("colecao.json");
          const frageis = objetos.filter((o) => o.estado === "frágil");
          console.log(frageis.length, "objetos frágeis");
          console.log(frageis.map((o) => \`\${o.titulo} (\${o.ano})\`));

          const maisAntigo = [...objetos].sort((a, b) => a.ano - b.ano)[0];
          console.log("Mais antigo:", maisAntigo.titulo, maisAntigo.ano);
      - type: callout
        variant: tip
        title: Encadear
        md: |
          Os métodos podem encadear-se, lendo-se como uma frase:
          \`objetos.filter(o => o.seculo === 18).map(o => o.titulo).sort()\` —
          "dos objetos do século 18, os títulos, por ordem alfabética".
    experiment:
      md: |
        Combina filter, map e sort para responder a perguntas sobre a coleção.
      code: |
        const { objetos } = dados.json("colecao.json");
        const azulejos = objetos
          .filter((o) => o.tipo === "Azulejo")
          .map((o) => ({ titulo: o.titulo, ano: o.ano, lugar: o.lugar }))
          .sort((a, b) => a.ano - b.ano);
        tabela(azulejos);
      suggestions:
        - Troca "Azulejo" por "Fotografia".
        - "Calcula o ano médio: \`objetos.reduce((s, o) => s + o.ano, 0) / objetos.length\`."
        - "Há algum objeto do século 16 digitalizado? Usa \`some\`."
    apply:
      - id: js-titulos-seculo
        type: code
        title: Títulos de um século
        prompt: |
          Escreve a função \`titulosDoSeculo(objetos, seculo)\` que devolve um array
          com os **títulos** dos objetos desse século, **por ordem alfabética**.
          Usa \`filter\`, \`map\` e \`sort\`.
        starter: |
          const { objetos } = dados.json("colecao.json");

          function titulosDoSeculo(objetos, seculo) {
            return objetos;
          }

          console.log(titulosDoSeculo(objetos, 17));
        tests: |
          const todos = dados.json("colecao.json").objetos;
          for (const s of [16, 17, 18, 19]) {
            const certo = todos.filter((o) => o.seculo === s).map((o) => o.titulo).sort();
            const obtido = titulosDoSeculo(todos, s);
            assert(Array.isArray(obtido), "A função deve devolver um array.");
            assert(JSON.stringify(obtido) === JSON.stringify(certo), \`Para o século \${s} esperava \${JSON.stringify(certo)}; obtive \${JSON.stringify(obtido)}.\`);
          }
        hints:
          - "\`objetos.filter((o) => o.seculo === seculo)\` fica com os objetos do século."
          - Depois \`.map((o) => o.titulo)\` e, por fim, \`.sort()\`.
        solution: |
          const { objetos } = dados.json("colecao.json");

          function titulosDoSeculo(objetos, seculo) {
            return objetos
              .filter((o) => o.seculo === seculo)
              .map((o) => o.titulo)
              .sort();
          }

          console.log(titulosDoSeculo(objetos, 17));
      - id: js-intervalo-anos
        type: code
        title: Âmbito cronológico
        prompt: |
          Calcula \`maisAntigo\` e \`maisRecente\`: o **ano** mínimo e máximo da
          coleção. Podes usar \`map\` com \`Math.min(...anos)\` e \`Math.max(...anos)\`,
          ou \`reduce\`.
        starter: |
          const { objetos } = dados.json("colecao.json");
          const anos = objetos.map((o) => o.ano);

          console.log(\`De \${maisAntigo} a \${maisRecente}\`);
        tests: |
          const anosCertos = dados.json("colecao.json").objetos.map((o) => o.ano);
          assert(maisAntigo === Math.min(...anosCertos), \`O ano mais antigo é \${Math.min(...anosCertos)}; obtive \${maisAntigo}.\`);
          assert(maisRecente === Math.max(...anosCertos), \`O ano mais recente é \${Math.max(...anosCertos)}; obtive \${maisRecente}.\`);
        hints:
          - "\`Math.min(...anos)\` — os três pontos \\"espalham\\" o array como argumentos."
          - "\`const maisAntigo = Math.min(...anos);\`"
        solution: |
          const { objetos } = dados.json("colecao.json");
          const anos = objetos.map((o) => o.ano);
          const maisAntigo = Math.min(...anos);
          const maisRecente = Math.max(...anos);
          console.log(\`De \${maisAntigo} a \${maisRecente}\`);
      - id: order-encadear
        type: order
        prompt: Ordena as linhas para obter, por ordem cronológica, os títulos dos objetos frágeis.
        items:
          - const { objetos } = dados.json("colecao.json");
          - const frageis = objetos.filter((o) => o.estado === "frágil");
          - const ordenados = [...frageis].sort((a, b) => a.ano - b.ano);
          - const titulos = ordenados.map((o) => o.titulo);
          - console.log(titulos);
        explanation: >
          Ler, filtrar, ordenar (enquanto ainda temos o ano) e só então transformar
          em títulos — depois do map, o ano já não está disponível para ordenar.
    reflection:
      question: >
        Que operações de filtragem e ordenação fazes manualmente nas tuas fontes
        (por exemplo numa folha de cálculo) que poderias descrever assim?

  - id: gerar-html
    title: Do dado à página — gerar HTML
    duration: 40
    skills: [web, metodo]
    question: >
      Como transformar os registos de uma coleção em fichas de uma página web —
      legíveis, acessíveis e seguras?
    intro: >
      Uma interface web é texto HTML. Com JavaScript podemos gerá-lo a partir dos
      dados: uma ficha por objeto, uma linha por carta. No HumanCode, \`html(...)\`
      mostra uma pré-visualização isolada da página gerada.
    learn:
      - type: text
        md: |
          ## HTML em 60 segundos

          \`\`\`html
          <article class="ficha">
            <h3>Painel de figura avulsa</h3>
            <p>Azulejo · 1735 · Braga</p>
            <img src="obj-001.jpg" alt="Painel de azulejo azul e branco com figura de pássaro">
          </article>
          \`\`\`

          - \`<h1>\`…\`<h6>\` são títulos (a hierarquia importa para leitores de ecrã);
          - \`<p>\` parágrafo, \`<ul>\`/\`<li>\` listas, \`<a href="…">\` ligações;
          - \`<article>\`, \`<section>\`, \`<nav>\` dão significado à estrutura;
          - \`alt\` descreve imagens para quem não as vê — obrigatório.
      - type: text
        md: |
          ## Gerar HTML com template literals

          \`\`\`javascript
          function ficha(o) {
            return \`<article><h3>\${o.titulo}</h3><p>\${o.tipo} · \${o.ano}</p></article>\`;
          }
          html(objetos.slice(0, 4).map(ficha).join(""));
          \`\`\`

          \`join("")\` junta as fichas numa única string.
      - type: code
        runnable: true
        code: |
          const { objetos } = dados.json("colecao.json");

          function ficha(o) {
            const estado = o.estado === "frágil" ? " — <strong>frágil</strong>" : "";
            return \`<article>
              <h3>\${o.titulo}</h3>
              <p>\${o.tipo} · \${o.ano} · \${o.lugar}\${estado}</p>
            </article>\`;
          }

          html(\`<h2>Coleção (amostra)</h2>\${objetos.slice(0, 5).map(ficha).join("")}\`, "Fichas da coleção");
      - type: callout
        variant: ethics
        title: Segurança e acessibilidade
        md: |
          Inserir texto de terceiros diretamente em HTML pode permitir ataques
          (*cross-site scripting*): um "título" com \`<script>\` seria executado.
          Escapa sempre os caracteres \`<\`, \`>\` e \`&\` de dados que não controlas.
          E pensa em quem lê com leitores de ecrã, ampliação ou só teclado: títulos
          hierárquicos, texto alternativo e contraste suficiente não são opcionais.
    experiment:
      md: |
        Muda o aspeto das fichas: acrescenta listas, ligações e etiquetas.
      code: |
        const { objetos } = dados.json("colecao.json");
        const itens = objetos
          .filter((o) => o.digitalizado)
          .slice(0, 8)
          .map((o) => \`<li><b>\${o.titulo}</b> (\${o.ano}) <small>\${o.tags.join(", ")}</small></li>\`)
          .join("");
        html(\`<h2>Objetos digitalizados</h2><ul>\${itens}</ul>\`);
      suggestions:
        - Mostra só os objetos de uma coleção.
        - "Usa uma tabela HTML: \`<table><tr><td>…</td></tr></table>\`."
    apply:
      - id: js-escapar-html
        type: code
        title: Escapar texto para HTML
        prompt: |
          Escreve a função \`escapar(texto)\` que substitui \`&\` por \`&amp;\`, \`<\` por
          \`&lt;\` e \`>\` por \`&gt;\` (o \`&\` deve ser substituído **primeiro**). Usa
          \`texto.replaceAll(de, para)\`.
        starter: |
          function escapar(texto) {
            return texto;
          }

          console.log(escapar("Cartas & <bilhetes>"));
        tests: |
          assert(escapar("Cartas & <bilhetes>") === "Cartas &amp; &lt;bilhetes&gt;", \`escapar("Cartas & <bilhetes>") devolveu "\${escapar("Cartas & <bilhetes>")}".\`);
          assert(escapar("<script>alert(1)<\/script>") === "&lt;script&gt;alert(1)&lt;/script&gt;", "As etiquetas <script> devem ficar inofensivas.");
          assert(escapar("A & B") === "A &amp; B", "Substitui o & primeiro, senão os &lt; ficam &amp;lt;.");
          assert(escapar("sem nada") === "sem nada", "Texto sem caracteres especiais deve ficar igual.");
        hints:
          - "\`texto.replaceAll(\\"&\\", \\"&amp;\\")\` devolve um texto novo."
          - "Encadeia: \`texto.replaceAll(\\"&\\", \\"&amp;\\").replaceAll(\\"<\\", \\"&lt;\\").replaceAll(\\">\\", \\"&gt;\\")\`."
        solution: |
          function escapar(texto) {
            return texto.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
          }

          console.log(escapar("Cartas & <bilhetes>"));
      - id: js-ficha-html
        type: code
        title: Uma ficha por objeto
        prompt: |
          Escreve a função \`ficha(o)\` que devolve uma string com um \`<article>\` que
          contenha um \`<h3>\` com o título e um \`<p>\` com o tipo e o ano. Depois, usa
          \`html(...)\` para mostrar as fichas dos **6 primeiros** objetos.
        starter: |
          const { objetos } = dados.json("colecao.json");

          function ficha(o) {
            return "";
          }

          // html(...)
        tests: |
          const o = { titulo: "Retrato de estúdio", tipo: "Fotografia", ano: 1899 };
          const f = ficha(o);
          assert(typeof f === "string" && f.includes("<article") && f.includes("</article>"), "ficha(o) deve devolver um <article>…</article>.");
          assert(/<h3[^>]*>\\s*Retrato de estúdio\\s*<\\/h3>/.test(f), "O título deve estar num <h3>.");
          assert(/<p[^>]*>[^<]*Fotografia[^<]*1899[^<]*<\\/p>/.test(f), "O <p> deve conter o tipo e o ano.");
          const previa = __graficos__.find((g) => g.kind === "html");
          assert(previa, "Usa html(...) para mostrar as fichas.");
          assert((previa.html.match(/<article/g) || []).length === 6, "A pré-visualização deve ter 6 fichas (<article>).");
        hints:
          - "\`return \`<article><h3>\${o.titulo}</h3><p>\${o.tipo} · \${o.ano}</p></article>\`;\`"
          - "\`html(objetos.slice(0, 6).map(ficha).join(\\"\\"));\`"
        solution: |
          const { objetos } = dados.json("colecao.json");

          function ficha(o) {
            return \`<article><h3>\${o.titulo}</h3><p>\${o.tipo} · \${o.ano}</p></article>\`;
          }

          html(objetos.slice(0, 6).map(ficha).join(""), "Fichas");
      - id: quiz-alt
        type: quiz
        question: >
          Qual é o melhor texto alternativo para a fotografia digitalizada de um
          painel de azulejos numa página de coleção?
        options:
          - text: alt="imagem"
            feedback: Não acrescenta informação a quem não vê a imagem.
          - text: alt="Painel de azulejo azul e branco com uma cena de caça, século XVIII"
            correct: true
            feedback: Exato. Descreve o que a imagem mostra e o que importa no contexto da coleção.
          - text: Sem atributo alt, porque o título já está na página.
            feedback: Sem alt, os leitores de ecrã leem muitas vezes o nome do ficheiro. Se a imagem fosse decorativa usar-se-ia alt="", mas aqui não é.
    reflection:
      question: >
        Quem são os públicos de uma interface para o teu projeto? Que barreiras
        (técnicas, linguísticas, de acessibilidade) poderiam encontrar?

  - id: visualizar-colecao
    title: Visualizar uma coleção
    duration: 40
    skills: [web, visualizacao]
    question: >
      Como se distribui a coleção no tempo, e que história conta — ou esconde —
      um gráfico?
    intro: >
      Visualizar é agregar e escolher. Com os métodos das lições anteriores
      preparamos os dados; \`grafico.barras\` e \`grafico.linhas\` desenham-nos. Numa
      página real usarias bibliotecas como D3.js ou Observable Plot — a lógica de
      preparação dos dados é a mesma.
    learn:
      - type: text
        md: |
          ## Preparar e desenhar

          \`\`\`javascript
          const porSeculo = {};
          for (const o of objetos) porSeculo[o.seculo] = (porSeculo[o.seculo] ?? 0) + 1;
          grafico.barras(porSeculo, "Objetos por século");
          \`\`\`

          | Função | Recebe |
          |---|---|
          | \`grafico.barras(dados, titulo, unidade)\` | um objeto \`{categoria: valor}\` ou uma lista de pares \`[categoria, valor]\` |
          | \`grafico.linhas(series, titulo)\` | \`{ "Série A": [[x, y], …], "Série B": … }\` |
          | \`tabela(linhas, colunas)\` | uma lista de objetos |

          A **ordem** das barras é a ordem das chaves (ou dos pares): ordena-os de
          propósito — por cronologia ou por valor, conforme a pergunta.
      - type: code
        runnable: true
        code: |
          const { objetos } = dados.json("colecao.json");
          const porSeculo = {};
          for (const o of objetos) {
            const chave = \`séc. \${o.seculo}\`;
            porSeculo[chave] = (porSeculo[chave] ?? 0) + 1;
          }
          const pares = Object.entries(porSeculo).sort((a, b) => a[0].localeCompare(b[0]));
          grafico.barras(pares, "Objetos por século (n = 36)", "objetos");
      - type: callout
        variant: method
        title: Toda a visualização é um argumento
        md: |
          Escolher agrupar por século (e não por década), mostrar valores absolutos
          (e não percentagens) ou omitir os objetos sem data são decisões que
          moldam a leitura. Indica sempre o n, a fonte e as categorias excluídas.
    experiment:
      md: |
        Visualiza outras dimensões: estados de conservação, coleções, tipos por
        século.
      code: |
        const { objetos } = dados.json("colecao.json");
        const series = {};
        for (const o of objetos) {
          series[o.colecao] ??= {};
          series[o.colecao][o.seculo] = (series[o.colecao][o.seculo] ?? 0) + 1;
        }
        const linhas = {};
        for (const [colecao, contagens] of Object.entries(series)) {
          linhas[colecao] = Object.entries(contagens).map(([s, n]) => [Number(s), n]).sort((a, b) => a[0] - b[0]);
        }
        grafico.linhas(linhas, "Objetos por século, por coleção");
      suggestions:
        - "Gráfico de barras por estado de conservação."
        - Ordena as barras por valor decrescente em vez de alfabeticamente.
    apply:
      - id: js-por-seculo
        type: code
        title: Distribuição cronológica
        prompt: |
          Constrói \`porSeculo\`: uma **lista de pares** \`[seculo, contagem]\`
          (o século como número), ordenada por século crescente. Depois desenha-a
          com \`grafico.barras(porSeculo, "Objetos por século")\`.
        starter: |
          const { objetos } = dados.json("colecao.json");
          const contagens = {};
          for (const o of objetos) {
            contagens[o.seculo] = (contagens[o.seculo] ?? 0) + 1;
          }
          const porSeculo = Object.entries(contagens);

          grafico.barras(porSeculo, "Objetos por século");
        tests: |
          const c = {};
          for (const o of dados.json("colecao.json").objetos) c[o.seculo] = (c[o.seculo] ?? 0) + 1;
          const certo = Object.keys(c).map(Number).sort((a, b) => a - b).map((s) => [s, c[s]]);
          assert(Array.isArray(porSeculo), "porSeculo deve ser uma lista de pares.");
          assert(JSON.stringify(porSeculo) === JSON.stringify(certo), \`Esperava \${JSON.stringify(certo)}; obtive \${JSON.stringify(porSeculo)}. O século deve ser um número (Number(s)).\`);
          assert(__graficos__.some((g) => g.kind === "bar"), "Desenha o gráfico com grafico.barras(...).");
        hints:
          - "\`Object.entries\` devolve as chaves como texto: converte com \`.map(([s, n]) => [Number(s), n])\`."
          - "Ordena com \`.sort((a, b) => a[0] - b[0])\`."
        solution: |
          const { objetos } = dados.json("colecao.json");
          const contagens = {};
          for (const o of objetos) {
            contagens[o.seculo] = (contagens[o.seculo] ?? 0) + 1;
          }
          const porSeculo = Object.entries(contagens)
            .map(([s, n]) => [Number(s), n])
            .sort((a, b) => a[0] - b[0]);

          grafico.barras(porSeculo, "Objetos por século");
      - id: js-percentagem-frageis
        type: code
        title: Percentagem de objetos frágeis por tipo
        prompt: |
          Para cada \`tipo\`, calcula a percentagem de objetos em estado \`"frágil"\`,
          arredondada às unidades (\`Math.round\`). Guarda o resultado no objeto
          \`pctFrageis\` (\`{tipo: percentagem}\`) e desenha-o com \`grafico.barras\`.
        starter: |
          const { objetos } = dados.json("colecao.json");
          const pctFrageis = {};

          grafico.barras(pctFrageis, "Objetos frágeis por tipo", "%");
        tests: |
          const tot = {}, fr = {};
          for (const o of dados.json("colecao.json").objetos) {
            tot[o.tipo] = (tot[o.tipo] ?? 0) + 1;
            if (o.estado === "frágil") fr[o.tipo] = (fr[o.tipo] ?? 0) + 1;
          }
          for (const t of Object.keys(tot)) {
            const certo = Math.round(((fr[t] ?? 0) / tot[t]) * 100);
            assert(pctFrageis[t] === certo, \`Para "\${t}" esperava \${certo}%; obtive \${pctFrageis[t]}.\`);
          }
          assert(__graficos__.some((g) => g.kind === "bar" && g.data.length > 0), "Desenha o gráfico com grafico.barras(pctFrageis, ...).");
        hints:
          - Precisas de duas contagens por tipo: o total e os frágeis.
          - "Depois: \`pctFrageis[t] = Math.round((frageis[t] ?? 0) / total[t] * 100);\`"
          - Atenção aos tipos sem nenhum objeto frágil — a percentagem é 0.
        solution: |
          const { objetos } = dados.json("colecao.json");
          const total = {};
          const frageis = {};
          for (const o of objetos) {
            total[o.tipo] = (total[o.tipo] ?? 0) + 1;
            if (o.estado === "frágil") frageis[o.tipo] = (frageis[o.tipo] ?? 0) + 1;
          }
          const pctFrageis = {};
          for (const t of Object.keys(total)) {
            pctFrageis[t] = Math.round(((frageis[t] ?? 0) / total[t]) * 100);
          }

          grafico.barras(pctFrageis, "Objetos frágeis por tipo", "%");
      - id: quiz-percentagens
        type: quiz
        question: >
          O gráfico mostra que 40% das fotografias estão frágeis e só 20% dos mapas.
          Há 5 fotografias e 5 mapas. O que deve acompanhar o gráfico?
        options:
          - text: Nada, as percentagens falam por si.
            feedback: Com grupos tão pequenos, um único objeto muda a percentagem em 20 pontos — a diferença é de um objeto.
          - text: O número de objetos de cada tipo (n), para que o leitor perceba que as percentagens assentam em poucos casos.
            correct: true
            feedback: Exato. Percentagens sem n escondem a fragilidade da comparação.
          - text: Uma escala logarítmica.
            feedback: Não resolve o problema de fundo, que é o tamanho dos grupos.
    reflection:
      question: >
        Que visualização dos teus dados seria mais útil para o teu público — e que
        decisões de agregação estariam escondidas nela?
`})),uh=ch(Object.assign({"/content/projects/01-inquerito-habitacao.yaml":`id: inquerito-habitacao
order: 1
status: available
title: Analisar respostas abertas a um inquérito
subtitle: O que dizem 60 pessoas sobre a sua situação habitacional?
area: Sociologia · Estudos Urbanos
duration: 2–3 horas
level: Introdutório
problem: >
  Um inquérito sobre habitação incluiu uma pergunta aberta: "Descreva, por palavras
  suas, a sua situação habitacional atual." As 60 respostas são ricas mas
  heterogéneas. Como identificar os temas dominantes, compará-los entre grupos
  (por situação habitacional) e fazê-lo de forma transparente, sem perder a
  voz dos inquiridos?
data:
  - file: dados/inquerito_habitacao.csv
    description: 60 inquiridos — id, idade, género, região, situação, rendimento, satisfação (1–5) e resposta aberta. Dados fictícios.
skills:
  - Ler ficheiros CSV
  - Normalizar e tokenizar texto
  - Contar frequências
  - Construir e aplicar um livro de códigos
  - Cruzar temas com variáveis
  - Visualizar resultados
  - Validar qualitativamente
prerequisites: [pensamento-computacional]
expected_result: >
  Uma tabela e um gráfico com a prevalência de cada tema, um cruzamento dos temas
  com a situação habitacional, excertos ilustrativos por tema e uma reflexão
  crítica sobre os limites da codificação automática.

steps:
  - id: conhecer
    title: 1. Conhecer os dados
    instructions: |
      Antes de qualquer contagem, **lê**. Carrega o ficheiro, confirma o número de
      respostas e mostra algumas respostas completas. Toma notas mentais: que temas
      te parecem recorrentes?

      **Tarefa:** guarda as respostas abertas numa lista chamada \`respostas\` e mostra
      as primeiras cinco.
    starter: |
      import csv
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))

      print("Inquiridos:", len(linhas))
      # Cria a lista respostas com o texto da coluna "resposta"
      respostas = []

      for r in respostas[:5]:
          print("-", r)
    tests: |
      assert isinstance(respostas, list) and len(respostas) == 60, f"respostas deve ser uma lista com 60 textos; tem {len(respostas) if isinstance(respostas, list) else '?'}."
      assert all(isinstance(r, str) for r in respostas), "Cada elemento de respostas deve ser um texto."
      assert respostas[0].startswith("A renda leva"), "A lista deve seguir a ordem do ficheiro."
    hints:
      - 'Usa uma compreensão de lista: [l["resposta"] for l in linhas]'
    expected: Uma lista com 60 respostas e as primeiras 5 impressas.
    solution: |
      import csv
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))
      print("Inquiridos:", len(linhas))
      respostas = [l["resposta"] for l in linhas]
      for r in respostas[:5]:
          print("-", r)

  - id: preparar
    title: 2. Preparar o texto
    instructions: |
      Para contar palavras, precisamos de um procedimento de normalização explícito.
      Escreve a função \`tokenizar(texto)\` que:

      1. converte para minúsculas;
      2. extrai apenas palavras (sem pontuação) com \`re.findall(r"\\w+", ...)\`;
      3. remove as palavras da lista \`STOPWORDS\`;
      4. remove palavras com menos de 3 letras.

      Repara que a lista de stopwords é tua: podes (e deves) ajustá-la.
    starter: |
      import csv, re
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))
      respostas = [l["resposta"] for l in linhas]

      STOPWORDS = {"a", "o", "as", "os", "de", "da", "do", "das", "dos", "e", "é", "em",
                   "no", "na", "nos", "nas", "um", "uma", "para", "por", "com", "que", "não",
                   "se", "ao", "à", "mas", "meu", "minha", "meus", "minhas", "me", "eu",
                   "mais", "muito", "há", "são", "foi", "tem", "tenho", "também", "quando"}

      def tokenizar(texto):
          pass

      print(tokenizar(respostas[0]))
    tests: |
      _t = tokenizar("A renda é CARA, muito cara! Eu pago e não consigo.")
      assert isinstance(_t, list), "tokenizar deve devolver uma lista."
      assert _t == ["renda", "cara", "cara", "pago", "consigo"], f"Para o texto de teste esperava ['renda', 'cara', 'cara', 'pago', 'consigo'], obtive {_t}."
    hints:
      - palavras = re.findall(r"\\w+", texto.lower())
      - 'Filtra: [p for p in palavras if p not in STOPWORDS and len(p) >= 3]'
    expected: Uma função que transforma uma resposta numa lista de palavras significativas.
    solution: |
      import csv, re
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))
      respostas = [l["resposta"] for l in linhas]
      STOPWORDS = {"a", "o", "as", "os", "de", "da", "do", "das", "dos", "e", "é", "em",
                   "no", "na", "nos", "nas", "um", "uma", "para", "por", "com", "que", "não",
                   "se", "ao", "à", "mas", "meu", "minha", "meus", "minhas", "me", "eu",
                   "mais", "muito", "há", "são", "foi", "tem", "tenho", "também", "quando"}

      def tokenizar(texto):
          palavras = re.findall(r"\\w+", texto.lower())
          return [p for p in palavras if p not in STOPWORDS and len(p) >= 3]

      print(tokenizar(respostas[0]))

  - id: frequencias
    title: 3. Explorar frequências
    instructions: |
      Conta as palavras de todas as respostas e mostra as 15 mais frequentes num
      gráfico de barras. Guarda o \`Counter\` na variável \`freq\`.

      Olha para o resultado com olhos de investigador: que palavras são substantivas?
      Quais são ruído que deverias acrescentar às stopwords?
    starter: |
      import csv, re
      from collections import Counter
      from humancode import grafico_barras

      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))
      respostas = [l["resposta"] for l in linhas]
      STOPWORDS = {"a", "o", "as", "os", "de", "da", "do", "das", "dos", "e", "é", "em",
                   "no", "na", "nos", "nas", "um", "uma", "para", "por", "com", "que", "não",
                   "se", "ao", "à", "mas", "meu", "minha", "meus", "minhas", "me", "eu",
                   "mais", "muito", "há", "são", "foi", "tem", "tenho", "também", "quando"}

      def tokenizar(texto):
          return [p for p in re.findall(r"\\w+", texto.lower()) if p not in STOPWORDS and len(p) >= 3]

      freq = Counter()
      # percorre as respostas e atualiza freq

      print(freq.most_common(15))
    tests: |
      from collections import Counter as _C
      assert isinstance(freq, _C) and sum(freq.values()) > 300, "freq deve ser um Counter com as palavras de todas as respostas. Usa freq.update(tokenizar(r))."
      import humancode as _hc
      assert _hc._historico and _hc._historico[-1]["kind"] == "bar", "Mostra as palavras mais frequentes com grafico_barras(...)."
      assert len(_hc._historico[-1]["data"]) == 15, "O gráfico deve mostrar exatamente 15 palavras (freq.most_common(15))."
    hints:
      - 'for r in respostas: freq.update(tokenizar(r))'
      - grafico_barras(dict(freq.most_common(15)), titulo="Palavras mais frequentes")
    expected: Um gráfico com as 15 palavras mais frequentes.
    solution: |
      import csv, re
      from collections import Counter
      from humancode import grafico_barras
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))
      respostas = [l["resposta"] for l in linhas]
      STOPWORDS = {"a", "o", "as", "os", "de", "da", "do", "das", "dos", "e", "é", "em",
                   "no", "na", "nos", "nas", "um", "uma", "para", "por", "com", "que", "não",
                   "se", "ao", "à", "mas", "meu", "minha", "meus", "minhas", "me", "eu",
                   "mais", "muito", "há", "são", "foi", "tem", "tenho", "também", "quando"}

      def tokenizar(texto):
          return [p for p in re.findall(r"\\w+", texto.lower()) if p not in STOPWORDS and len(p) >= 3]

      freq = Counter()
      for r in respostas:
          freq.update(tokenizar(r))
      print(freq.most_common(15))
      grafico_barras(dict(freq.most_common(15)), titulo="Palavras mais frequentes (60 respostas)")

  - id: codebook
    title: 4. Construir um livro de códigos
    instructions: |
      A partir da leitura e das frequências, define temas e palavras-chave. Já tens
      um livro de códigos inicial; **acrescenta pelo menos um tema novo** (por exemplo,
      "Turismo" ou "Precariedade laboral") e as respetivas palavras.

      Depois cria a função \`codificar(resposta)\` que devolve a lista de temas
      presentes numa resposta, e o dicionário \`prevalencia\` com o número de respostas
      por tema. Mostra-o num gráfico.

      Dica: usar o início das palavras ("arrend", "precari") apanha variantes
      ("arrendar", "arrendamento", "precário").
    starter: |
      import csv
      from humancode import grafico_barras

      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))

      CODEBOOK = {
          "Custo da habitação": ["renda", "preço", "pagar", "pago", "caro", "euros", "prestação", "juros"],
          "Condições da casa": ["humidade", "frio", "fria", "bolor", "obras", "isolamento", "degradad"],
          "Comunidade e bairro": ["bairro", "vizinh", "comunidade"],
          "Mobilidade": ["transporte", "comboio", "carro", "longe", "periferia"],
          # acrescenta aqui pelo menos um tema
      }

      def codificar(resposta):
          texto = resposta.lower()
          temas = []
          # para cada tema, verifica se alguma palavra-chave aparece no texto
          return temas

      prevalencia = {tema: 0 for tema in CODEBOOK}
      # conta quantas respostas têm cada tema

      print(prevalencia)
    tests: |
      assert len(CODEBOOK) >= 5, "Acrescenta pelo menos um tema novo ao CODEBOOK."
      _t = codificar("A renda é cara e o bairro mudou.")
      assert "Custo da habitação" in _t and "Comunidade e bairro" in _t, f"codificar('A renda é cara e o bairro mudou.') devia incluir 'Custo da habitação' e 'Comunidade e bairro'; devolveu {_t}."
      assert len(_t) == len(set(_t)), "Cada tema deve aparecer no máximo uma vez por resposta."
      _esp = {t: sum(1 for l in linhas if t in codificar(l["resposta"])) for t in CODEBOOK}
      assert prevalencia == _esp, f"prevalencia não corresponde à aplicação de codificar() a todas as respostas. Esperava {_esp}."
      import humancode as _hc
      assert _hc._historico and _hc._historico[-1]["kind"] == "bar", "Mostra a prevalência dos temas com grafico_barras(...)."
    hints:
      - 'Dentro de codificar: for tema, palavras in CODEBOOK.items(): if any(p in texto for p in palavras): temas.append(tema)'
      - 'Para a prevalência: for l in linhas: for tema in codificar(l["resposta"]): prevalencia[tema] += 1'
      - 'Exemplo de tema novo: "Turismo": ["turismo", "turistas", "alojamento local"]'
    expected: Um livro de códigos com pelo menos 5 temas e um gráfico com a sua prevalência.
    solution: |
      import csv
      from humancode import grafico_barras
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))

      CODEBOOK = {
          "Custo da habitação": ["renda", "preço", "pagar", "pago", "caro", "euros", "prestação", "juros"],
          "Condições da casa": ["humidade", "frio", "fria", "bolor", "obras", "isolamento", "degradad"],
          "Comunidade e bairro": ["bairro", "vizinh", "comunidade"],
          "Mobilidade": ["transporte", "comboio", "carro", "longe", "periferia"],
          "Turismo": ["turismo", "turistas", "alojamento local"],
          "Precariedade laboral": ["contrato", "recibos verdes", "precári", "bolsa", "salário mínimo", "emprego"],
      }

      def codificar(resposta):
          texto = resposta.lower()
          temas = []
          for tema, palavras in CODEBOOK.items():
              if any(p in texto for p in palavras):
                  temas.append(tema)
          return temas

      prevalencia = {tema: 0 for tema in CODEBOOK}
      for l in linhas:
          for tema in codificar(l["resposta"]):
              prevalencia[tema] += 1
      print(prevalencia)
      grafico_barras(prevalencia, titulo="Respostas por tema (n = 60)", unidade="respostas")

  - id: cruzar
    title: 5. Cruzar temas com perfis
    instructions: |
      Os temas variam consoante a situação habitacional? Calcula, para cada situação,
      a **percentagem** de respostas que menciona o tema "Custo da habitação".
      Guarda o resultado em \`pct_custo\` (chave = situação, valor = percentagem com 1 casa decimal)
      e mostra-o num gráfico, indicando o n de cada grupo no título ou nos rótulos.
    starter: |
      import csv
      from humancode import grafico_barras

      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))

      CUSTO = ["renda", "preço", "pagar", "pago", "caro", "euros", "prestação", "juros"]

      def menciona_custo(resposta):
          return any(p in resposta.lower() for p in CUSTO)

      pct_custo = {}
      # para cada situação: número de respostas que mencionam custo / total do grupo * 100

      print(pct_custo)
    tests: |
      _g = {}
      for l in linhas:
          _g.setdefault(l["situacao"], []).append(menciona_custo(l["resposta"]))
      _esp = {s: round(sum(v) / len(v) * 100, 1) for s, v in _g.items()}
      assert set(pct_custo) == set(_esp), f"As chaves de pct_custo deviam ser as situações: {sorted(_esp)}."
      for s in _esp:
          assert abs(pct_custo[s] - _esp[s]) < 0.051, f"{s}: esperava {_esp[s]}%, obtive {pct_custo[s]}."
      import humancode as _hc
      assert _hc._historico, "Mostra o resultado com grafico_barras(...)."
    hints:
      - 'Agrupa: grupos.setdefault(l["situacao"], []).append(menciona_custo(l["resposta"]))'
      - Numa lista de True/False, sum(lista) conta os True.
      - pct_custo[s] = round(sum(v) / len(v) * 100, 1)
    expected: Percentagens de menção ao custo por situação habitacional, num gráfico.
    solution: |
      import csv
      from humancode import grafico_barras
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))
      CUSTO = ["renda", "preço", "pagar", "pago", "caro", "euros", "prestação", "juros"]

      def menciona_custo(resposta):
          return any(p in resposta.lower() for p in CUSTO)

      grupos = {}
      for l in linhas:
          grupos.setdefault(l["situacao"], []).append(menciona_custo(l["resposta"]))
      pct_custo = {s: round(sum(v) / len(v) * 100, 1) for s, v in grupos.items()}
      print(pct_custo)
      grafico_barras({f"{s} (n={len(grupos[s])})": p for s, p in pct_custo.items()},
                     titulo="Menciona o custo da habitação, por situação (%)", unidade="%")

  - id: validar
    title: 6. Voltar aos textos
    instructions: |
      Uma codificação automática é uma hipótese. Escreve a função
      \`exemplos(tema_palavras, n)\` que devolve as primeiras \`n\` respostas que contêm
      alguma das palavras indicadas. Lê os excertos: há **falsos positivos**
      (codificados mas fora do tema)? E respostas sobre o tema que escaparam?
    starter: |
      import csv
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))

      def exemplos(tema_palavras, n):
          resultado = []
          # percorre as linhas e guarda as respostas que contêm alguma das palavras
          return resultado

      for r in exemplos(["renda", "pagar"], 5):
          print("-", r)
    tests: |
      _r = exemplos(["humidade", "bolor"], 3)
      assert isinstance(_r, list), "exemplos deve devolver uma lista."
      _esp = [l["resposta"] for l in linhas if any(p in l["resposta"].lower() for p in ["humidade", "bolor"])][:3]
      assert _r == _esp, f"Para ['humidade', 'bolor'] esperava {len(_esp)} respostas pela ordem do ficheiro; obtive {len(_r)}."
      assert len(exemplos(["renda"], 2)) == 2, "O parâmetro n deve limitar o número de respostas devolvidas."
    hints:
      - Verifica cada resposta com any(p in resposta.lower() for p in tema_palavras).
      - Para quando len(resultado) == n, ou devolve resultado[:n].
    expected: Excertos ilustrativos por tema, usados para validar a codificação.
    solution: |
      import csv
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))

      def exemplos(tema_palavras, n):
          resultado = []
          for l in linhas:
              if any(p in l["resposta"].lower() for p in tema_palavras):
                  resultado.append(l["resposta"])
          return resultado[:n]

      for r in exemplos(["renda", "pagar"], 5):
          print("-", r)

reflection:
  - question: O que mostram os resultados? Descreve, em poucas frases, os principais temas e diferenças entre grupos.
  - question: Que pressupostos estão incorporados no teu livro de códigos? Que temas poderão estar sub ou sobrerrepresentados por causa das palavras-chave escolhidas?
  - question: Encontraste falsos positivos ou negativos? Como alterariam as conclusões?
  - question: Que limitações decorrem da amostra (60 respostas, dados fictícios) e da forma como a pergunta foi feita?
  - question: Que parte desta análise exigiu leitura e interpretação humana — e porquê é que isso não é um defeito do método?
`,"/content/projects/02-em-preparacao.yaml":`id: projetos-em-preparacao
order: 99
status: catalog
title: Projetos em preparação
items:
  - id: precariedade-laboral
    title: Analisar entrevistas sobre precariedade laboral
    area: Sociologia do Trabalho
    problem: Como emergem diferentes experiências de precariedade em entrevistas a trabalhadores de plataformas, bolseiros e professores contratados?
    skills: [Leitura de ficheiros de texto, Segmentação de entrevistas, Codificação temática, Concordâncias]
  - id: mapa-desigualdades
    title: Criar um mapa de desigualdades territoriais
    area: Geografia · Estudos Urbanos
    problem: Como se distribuem o rendimento e o custo da habitação pelas freguesias de uma cidade?
    skills: [Dados por unidade territorial, Junção de tabelas, Mapas coropléticos, Escolha de classes]
  - id: discursos-politicos
    title: Analisar discursos políticos
    area: Ciência Política
    problem: Como mudou o vocabulário sobre "Europa" nos discursos parlamentares desde 1986?
    skills: [Corpus por período, Frequências relativas, Palavras-chave, Visualização temporal]
  - id: base-historica
    title: Construir uma base de dados histórica
    area: História
    problem: Como organizar registos paroquiais de batismo para estudar redes de apadrinhamento no século XIX?
    skills: [Modelação de entidades, SQL, Normalização de nomes, Consultas e junções]
  - id: migracoes
    title: Criar uma visualização sobre migrações
    area: Demografia · Estudos de Migrações
    problem: Como comunicar ao público a evolução dos fluxos migratórios entre Portugal e o Brasil?
    skills: [Séries temporais, Visualização interativa, Narrativa de dados]
  - id: genero-media
    title: Representação de género nos meios de comunicação
    area: Ciências da Comunicação
    problem: Quem tem voz nas notícias? Uma análise das fontes citadas em peças jornalísticas.
    skills: [Anotação de corpus, Classificação, Fiabilidade intercodificadores, Ética algorítmica]
`})),dh=Object.assign({"/content/catalog.yaml":`# Catálogo de percursos. Os percursos com "course" apontam para um curso em content/courses.
# Os restantes aparecem na biblioteca como "em preparação", com o programa previsto.
paths:
  - id: pensamento-computacional
    number: 1
    title: Pensamento Computacional
    course: pensamento-computacional
    summary: Pensar como um programador sem deixar de pensar como cientista social.
    modules:
      - O que é programar?
      - Pensar como programador sem deixar de pensar como cientista social
      - Algoritmos e instruções
      - Variáveis e tipos de dados
      - Condições e ciclos
      - Funções
      - Estruturas de dados
      - Resolução de problemas

  - id: python-csh
    number: 2
    title: Python para Ciências Sociais e Humanidades
    course: python-csh
    summary: Trabalhar com textos, inquéritos e ficheiros de dados para responder a perguntas de investigação.
    modules:
      - Introdução ao Python
      - Trabalhar com textos
      - Organizar e limpar dados
      - Trabalhar com ficheiros CSV
      - Analisar inquéritos
      - Introdução à estatística
      - Análise de conteúdo
      - Visualização de dados
      - Processamento de linguagem natural (em preparação)
      - Web scraping responsável (em preparação)

  - id: r-investigacao-social
    number: 3
    title: R para Investigação Social
    summary: Estatística, análise de inquéritos e relatórios reproduzíveis com R e o tidyverse.
    language: R
    modules:
      - Introdução ao R e RStudio
      - Importação e organização de dados
      - Estatística descritiva
      - Análise de inquéritos
      - Visualização com ggplot2
      - Análise exploratória
      - Regressão e inferência estatística
      - Produção de relatórios reproduzíveis

  - id: sql-bases-dados
    number: 4
    title: SQL e Bases de Dados
    course: sql-arquivos
    summary: Organizar, interrogar e cruzar arquivos, coleções e registos históricos.
    modules:
      - Do arquivo à base de dados
      - Filtrar e ordenar registos
      - Contar e agrupar
      - Cruzar tabelas com JOIN
      - Da base de dados à rede de correspondência
      - Modelação de dados e normas de metadados (em preparação)

  - id: humanidades-digitais
    number: 5
    title: Humanidades Digitais
    summary: Text mining, redes, cartografia e narrativas digitais — o percurso que junta Python, SQL, TEI e JavaScript.
    language: Python · SQL · TEI · JavaScript
    modules:
      - Introdução às Humanidades Digitais
      - Corpora e análise computacional de textos
      - Text mining e linguística de corpus
      - Análise de redes sociais
      - Digitalização e organização de arquivos (ver percurso 4)
      - Edição digital de texto (ver percurso 7)
      - Cartografia e sistemas de informação geográfica
      - Narrativas digitais e storytelling (ver percurso 8)

  - id: ia-metodos-computacionais
    number: 6
    title: Inteligência Artificial e Métodos Computacionais
    summary: Usar IA como instrumento de investigação — com validação, transparência e sentido crítico.
    language: Python
    modules:
      - Como funcionam os modelos de IA?
      - Utilizar IA como assistente de programação
      - Automatização de tarefas de investigação
      - Classificação e análise de textos
      - Modelos de linguagem
      - Limitações, enviesamentos e ética algorítmica
      - Reprodutibilidade e transparência científica

  - id: edicao-digital
    number: 7
    title: Edição Digital e Codificação de Texto
    course: edicao-digital-tei
    summary: Transcrever, codificar e interrogar fontes textuais com XML, TEI e XPath — da carta manuscrita ao corpus digital.
    modules:
      - Marcar um texto com XML
      - A estrutura de um documento TEI
      - Codificar abreviaturas, rasuras e intervenções
      - Interrogar documentos com XPath
      - Do documento ao corpus
      - Transformação e publicação com XSLT (em preparação)

  - id: interfaces-web
    number: 8
    title: Interfaces Web e Visualização
    course: javascript-interfaces
    summary: JavaScript, JSON e HTML para criar páginas, fichas de coleção e visualizações que comunicam investigação.
    modules:
      - Primeiros passos em JavaScript
      - Arrays e objetos — os registos de uma coleção
      - Funções, filter, map e reduce
      - Do dado à página — gerar HTML
      - Visualizar uma coleção
      - Mapas e cronologias interativos (em preparação)

  - id: patrimonio-digital
    number: 9
    title: Património Cultural e Tecnologias Digitais
    summary: Digitalização, modelos 3D, ambientes virtuais e gestão de projetos de património — com base nas unidades optativas do mestrado da UMinho.
    language: Python · JavaScript
    modules:
      - Património e tecnologias digitais
      - Criação de conteúdos em ambientes virtuais
      - Localização e produção digital multilingue
      - Terminologia e lexicografia computacional
      - Gestão de projetos em Humanidades Digitais
      - Direitos de propriedade intelectual e licenças abertas

research_questions:
  - Como analisar 500 respostas abertas a um inquérito?
  - Como identificar os temas mais frequentes em entrevistas?
  - Como estudar a evolução de palavras num conjunto de jornais históricos?
  - Como visualizar desigualdades sociais numa cidade?
  - Como identificar relações entre organizações numa rede?
  - Como organizar e pesquisar um arquivo histórico?
  - Como analisar discursos políticos ao longo do tempo?
  - Como transformar dados de um inquérito numa visualização interativa?
`,"/content/challenges.yaml":`# Desafios curtos. O desafio diário roda por dia do ano; o semanal por semana.
daily:
  - id: d-iniciais
    title: Anonimizar com iniciais
    context: Ética de investigação
    prompt: |
      Escreve a função \`iniciais(nome)\` que transforma um nome completo nas suas
      iniciais com pontos: \`"Maria do Carmo Silva"\` → \`"M.C.S."\`. Ignora as
      partículas "de", "da", "do", "das", "dos" e "e".
    starter: |
      def iniciais(nome):
          pass

      print(iniciais("Maria do Carmo Silva"))
    tests: |
      assert iniciais("Maria do Carmo Silva") == "M.C.S.", f"Esperava 'M.C.S.', obtive {iniciais('Maria do Carmo Silva')!r}."
      assert iniciais("João Pedro dos Santos e Costa") == "J.P.S.C.", "Para 'João Pedro dos Santos e Costa' esperava 'J.P.S.C.'."
      assert iniciais("ana") == "A.", "As iniciais devem estar em maiúsculas."
    hints:
      - nome.split() dá a lista de palavras.
      - p[0].upper() + "." dá a inicial de uma palavra.
    solution: |
      def iniciais(nome):
          particulas = {"de", "da", "do", "das", "dos", "e"}
          return "".join(p[0].upper() + "." for p in nome.split() if p.lower() not in particulas)

  - id: d-seculo
    title: Em que século?
    context: História
    prompt: |
      Escreve \`seculo(ano)\` que devolve o século de um ano como número inteiro.
      Atenção: o ano 1900 pertence ao século XIX (19) e 1901 ao século XX (20).
    starter: |
      def seculo(ano):
          pass

      print(seculo(1755), seculo(1900), seculo(1901), seculo(2024))
    tests: |
      for _a, _s in [(1755, 18), (1900, 19), (1901, 20), (2000, 20), (2024, 21), (1, 1), (100, 1), (101, 2)]:
          assert seculo(_a) == _s, f"seculo({_a}) deveria ser {_s}, obtive {seculo(_a)}."
    hints:
      - Pensa na divisão inteira (//) e no caso especial dos anos terminados em 00.
      - (ano - 1) // 100 + 1 resolve todos os casos.
    solution: |
      def seculo(ano):
          return (ano - 1) // 100 + 1

  - id: d-taxa-variacao
    title: Taxa de variação
    context: Demografia
    prompt: |
      Uma freguesia tinha 12 400 habitantes em 2011 e 10 850 em 2021.
      Calcula a taxa de variação em percentagem (arredondada a 1 casa decimal)
      e guarda-a em \`taxa\`.
    starter: |
      pop_2011 = 12400
      pop_2021 = 10850

      print(taxa)
    tests: |
      assert abs(taxa - (-12.5)) < 0.05, f"A taxa deveria ser -12.5, obtive {taxa}."
    hints:
      - Taxa de variação = (valor final - valor inicial) / valor inicial * 100.
    solution: |
      pop_2011 = 12400
      pop_2021 = 10850
      taxa = round((pop_2021 - pop_2011) / pop_2011 * 100, 1)
      print(taxa)

  - id: d-palavra-longa
    title: A palavra mais longa
    context: Estudos literários
    prompt: |
      Escreve \`mais_longa(texto)\` que devolve a palavra mais longa de um texto
      (sem pontuação). Em caso de empate, devolve a primeira.
    starter: |
      import re
      def mais_longa(texto):
          pass

      print(mais_longa("No meio do caminho tinha uma pedra, inesquecivelmente."))
    tests: |
      assert mais_longa("No meio do caminho tinha uma pedra, inesquecivelmente.") == "inesquecivelmente", "Esperava 'inesquecivelmente'."
      assert mais_longa("casa lar sala") == "casa", "Em caso de empate, devolve a primeira palavra mais longa."
    hints:
      - re.findall(r"\\w+", texto) extrai as palavras.
      - max(palavras, key=len) devolve a primeira mais longa.
    solution: |
      import re
      def mais_longa(texto):
          return max(re.findall(r"\\w+", texto), key=len)

  - id: d-escala-likert
    title: Recodificar uma escala
    context: Inquéritos
    prompt: |
      Converte as respostas textuais de uma escala em números, guardando-as em
      \`numeros\`: "Discordo totalmente" = 1, "Discordo" = 2, "Nem concordo nem discordo" = 3,
      "Concordo" = 4, "Concordo totalmente" = 5. Respostas fora da escala passam a \`None\`.
    starter: |
      respostas = ["Concordo", "Discordo totalmente", "Não sei", "Concordo totalmente", "Discordo"]

      print(numeros)
    tests: |
      assert numeros == [4, 1, None, 5, 2], f"Esperava [4, 1, None, 5, 2], obtive {numeros}."
    hints:
      - Cria um dicionário com a correspondência texto → número.
      - escala.get(r) devolve None se r não estiver no dicionário.
    solution: |
      respostas = ["Concordo", "Discordo totalmente", "Não sei", "Concordo totalmente", "Discordo"]
      escala = {"Discordo totalmente": 1, "Discordo": 2, "Nem concordo nem discordo": 3,
                "Concordo": 4, "Concordo totalmente": 5}
      numeros = [escala.get(r) for r in respostas]
      print(numeros)

  - id: d-datas
    title: Datas de um arquivo
    context: Arquivística
    prompt: |
      As datas de um catálogo estão no formato \`"dia/mês/ano"\`. Escreve \`ano_de(data)\`
      que devolve o ano como número inteiro.
    starter: |
      def ano_de(data):
          pass

      print(ano_de("12/03/1887"))
    tests: |
      assert ano_de("12/03/1887") == 1887, "ano_de('12/03/1887') deveria devolver 1887."
      assert ano_de("1/1/1910") == 1910, "ano_de('1/1/1910') deveria devolver 1910."
    hints:
      - data.split("/") divide a data em partes.
      - O ano é a última parte; converte com int().
    solution: |
      def ano_de(data):
          return int(data.split("/")[-1])

  - id: d-proporcao
    title: Índice de feminização
    context: Estudos de género
    prompt: |
      Numa universidade há 1840 docentes, 712 dos quais mulheres. Calcula o
      número de mulheres por cada 100 homens (arredondado às unidades) e guarda em \`indice\`.
    starter: |
      docentes = 1840
      mulheres = 712

      print(indice)
    tests: |
      assert indice == 63, f"O índice deveria ser 63, obtive {indice}."
    hints:
      - Primeiro calcula o número de homens.
      - Índice = mulheres / homens * 100.
    solution: |
      docentes = 1840
      mulheres = 712
      homens = docentes - mulheres
      indice = round(mulheres / homens * 100)
      print(indice)

weekly:
  - id: s-concordancia
    title: Uma concordância completa
    context: Análise de discurso
    prompt: |
      Escreve a função \`concordancia(texto, palavra, janela)\` que devolve uma **lista**
      de excertos no formato \`"...esquerda [palavra] direita..."\` para **todas** as
      ocorrências da palavra (ignorando maiúsculas), com \`janela\` caracteres de cada lado.
    starter: |
      def concordancia(texto, palavra, janela=20):
          resultados = []

          return resultados

      t = "A casa é cara. Sem casa não há futuro. Uma CASA é um direito."
      for linha in concordancia(t, "casa", 10):
          print(linha)
    tests: |
      _t = "A casa é cara. Sem casa não há futuro. Uma CASA é um direito."
      _r = concordancia(_t, "casa", 10)
      assert isinstance(_r, list) and len(_r) == 3, f"Deviam ser encontradas 3 ocorrências; obtive {len(_r) if isinstance(_r, list) else _r}."
      assert _r[0] == "...A [casa] é cara. S...", f"Primeiro excerto inesperado: {_r[0]!r}"
      assert "[CASA]" in _r[2], "Mantém a forma original da palavra dentro dos parênteses retos."
    hints:
      - Usa texto.lower().find(palavra, inicio) num ciclo while, atualizando inicio.
      - O excerto esquerdo é texto[max(0, i - janela):i].
    solution: |
      def concordancia(texto, palavra, janela=20):
          resultados = []
          baixo = texto.lower()
          i = baixo.find(palavra)
          while i >= 0:
              esq = texto[max(0, i - janela):i]
              dir_ = texto[i + len(palavra):i + len(palavra) + janela]
              resultados.append(f"...{esq}[{texto[i:i + len(palavra)]}]{dir_}...")
              i = baixo.find(palavra, i + 1)
          return resultados

  - id: s-coocorrencia
    title: Temas que andam juntos
    context: Análise qualitativa
    prompt: |
      Dado um dicionário \`codificacao\` (resposta → lista de temas), cria o dicionário
      \`pares\` que conta quantas vezes cada **par de temas** aparece na mesma resposta.
      Usa tuplos ordenados alfabeticamente como chave, por exemplo \`("Custo", "Mobilidade")\`.
    starter: |
      codificacao = {
          "r1": ["Custo", "Mobilidade"],
          "r2": ["Custo", "Comunidade"],
          "r3": ["Mobilidade", "Custo", "Comunidade"],
          "r4": ["Comunidade"],
      }
      pares = {}

      print(pares)
    tests: |
      _esp = {("Custo", "Mobilidade"): 2, ("Comunidade", "Custo"): 2, ("Comunidade", "Mobilidade"): 1}
      assert pares == _esp, f"Esperava {_esp}, obtive {pares}."
    hints:
      - Para cada lista de temas, ordena-a com sorted().
      - Percorre todos os pares (i < j) com dois ciclos, ou usa itertools.combinations(temas, 2).
    solution: |
      from itertools import combinations
      codificacao = {
          "r1": ["Custo", "Mobilidade"],
          "r2": ["Custo", "Comunidade"],
          "r3": ["Mobilidade", "Custo", "Comunidade"],
          "r4": ["Comunidade"],
      }
      pares = {}
      for temas in codificacao.values():
          for par in combinations(sorted(temas), 2):
              pares[par] = pares.get(par, 0) + 1
      print(pares)

  - id: s-crosstab
    title: Uma tabela cruzada com percentagens
    context: Inquéritos
    prompt: |
      Com o inquérito de habitação, cria o dicionário \`tab\` em que \`tab[regiao][situacao]\`
      é a percentagem (1 casa decimal) de inquiridos daquela região naquela situação.
      As percentagens de cada região devem somar (aproximadamente) 100.
    starter: |
      import csv
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))
      tab = {}

      print(tab["Lisboa"])
    tests: |
      _c = {}
      for l in linhas:
          _c.setdefault(l["regiao"], {}).setdefault(l["situacao"], 0)
          _c[l["regiao"]][l["situacao"]] += 1
      for _r, _d in _c.items():
          _n = sum(_d.values())
          for _s, _v in _d.items():
              assert abs(tab[_r][_s] - round(_v / _n * 100, 1)) < 0.051, f"tab[{_r!r}][{_s!r}] incorreto."
    hints:
      - Primeiro conta (região, situação) num dicionário de dicionários.
      - Depois divide cada contagem pelo total da região.
    solution: |
      import csv
      with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
          linhas = list(csv.DictReader(f))
      cont = {}
      for l in linhas:
          d = cont.setdefault(l["regiao"], {})
          d[l["situacao"]] = d.get(l["situacao"], 0) + 1
      tab = {}
      for r, d in cont.items():
          n = sum(d.values())
          tab[r] = {s: round(v / n * 100, 1) for s, v in d.items()}
      print(tab["Lisboa"])
`}),eg=nm.parse(dh[`/content/catalog.yaml`]??`paths: []`),tg=nm.parse(dh[`/content/challenges.yaml`]??`{daily: [], weekly: []}`),ng=`humancode-demo-v1`,rg=null;function ig(){if(rg)return rg;try{let e=localStorage.getItem(ng);e&&(rg=JSON.parse(e))}catch{}return rg??={users:[],progress:{},session:null,nextId:1}}function Z(){try{localStorage.setItem(ng,JSON.stringify(rg))}catch{}}var ag=()=>new Date().toISOString().replace(`T`,` `).slice(0,19);async function og(e,t){let n=new TextEncoder().encode(`humancode:${t}:${e}`);try{let e=await crypto.subtle.digest(`SHA-256`,n);return Array.from(new Uint8Array(e),e=>e.toString(16).padStart(2,`0`)).join(``)}catch{return`plain:${e}`}}function sg(e){return{id:e.id,email:e.email,name:e.name,profile:e.profile,createdAt:e.createdAt}}function cg(e,t,n,r,i=!0){let a=ig(),o=(a.progress[e]??={})[t]??={},s=o[n],c=i&&s?{...s.data,...r}:r;return o[n]={data:c,updatedAt:ag()},c}function lg(e,t){cg(e,`event`,t,{count:(ig().progress[e]?.event?.[t]?.data?.count??0)+1},!1)}var ug=null;function dg(){return ug??=(async()=>{let e=ig();if(e.users.some(e=>e.email===`demo@humancode.app`))return;let t={id:e.nextId++,email:om,name:cm,passHash:await og(sm,om),profile:{...lm},createdAt:ag()};e.users.push(t);for(let e of um())cg(t.id,e.kind,e.key,e.data);Z()})()}function e_(){let e=ig();return e.users.find(t=>t.id===e.session)??null}var t_=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,n_=/^[\w\-:./]{1,200}$/,r_=new Set([`exercise`,`lesson`,`reflection`,`project_step`,`project`,`challenge`,`playground`]),Q=(e,t=200)=>({status:t,body:e}),$=(e,t)=>({status:e,body:{error:t}});async function i_(e,t,n={}){await dg();let r=ig(),i=e_(),a=`${e} ${t.split(`?`)[0]}`,o;switch(a){case`GET /config`:return Q({aiEnabled:!1,staticDemo:!0});case`GET /auth/me`:return Q({user:i?sg(i):null});case`POST /auth/register`:{let{name:e,email:t,password:i}=n;if(typeof e!=`string`||e.trim().length<2)return $(400,`Indica o teu nome (pelo menos 2 caracteres).`);if(typeof t!=`string`||!t_.test(t))return $(400,`Indica um email válido.`);if(typeof i!=`string`||i.length<8)return $(400,`A palavra-passe deve ter pelo menos 8 caracteres.`);let a=t.toLowerCase();if(r.users.some(e=>e.email===a))return $(409,`Já existe uma conta com este email.`);let o={id:r.nextId++,email:a,name:e.trim(),passHash:await og(i,a),profile:{},createdAt:ag()};return r.users.push(o),r.session=o.id,Z(),Q({user:sg(o)},201)}case`POST /auth/login`:{let e=String(n.email??``).toLowerCase(),t=r.users.find(t=>t.email===e);return!t||t.passHash!==await og(String(n.password??``),e)?$(401,`Email ou palavra-passe incorretos.`):(r.session=t.id,Z(),Q({user:sg(t)}))}case`POST /auth/logout`:return r.session=null,Z(),Q({ok:!0});case`PUT /profile`:return i?(n.profile&&typeof n.profile==`object`&&(i.profile={...i.profile,...n.profile}),typeof n.name==`string`&&n.name.trim().length>=2&&(i.name=n.name.trim()),Z(),Q({user:sg(i)})):$(401,`Precisas de iniciar sessão.`);case`GET /catalog`:return Q(eg);case`GET /courses`:return Q(rm(lh));case`GET /projects`:return Q(im(uh));case`GET /challenges/today`:return Q(am(tg));case`GET /progress`:{if(!i)return $(401,`Precisas de iniciar sessão.`);let e={};for(let[t,n]of Object.entries(r.progress[i.id]??{})){e[t]={};for(let[r,i]of Object.entries(n))e[t][r]={...i.data,updatedAt:i.updatedAt}}return Q(e)}case`POST /progress`:{if(!i)return $(401,`Precisas de iniciar sessão.`);let{kind:e,key:t,data:r}=n;if(!r_.has(e)||typeof t!=`string`||!n_.test(t)||typeof r!=`object`||!r)return $(400,`Pedido de progresso inválido.`);if(JSON.stringify(r).length>1e5)return $(413,`Dados demasiado grandes.`);let a=cg(i.id,e,t,r);return Z(),Q({kind:e,key:t,data:a})}case`POST /recommend`:{let e=String(n.question??``).trim();return e.length<8?$(400,`Descreve a tua pergunta com um pouco mais de detalhe.`):(i&&(lg(i.id,`recommend`),cg(i.id,`event`,`last_question`,{question:e.slice(0,500)},!1),Z()),Q(sh(e.slice(0,2e3))))}}if(e===`GET`&&(o=t.match(/^\/courses\/([^/?]+)$/))){let e=lh.find(e=>e.id===decodeURIComponent(o[1]));return e?Q(e):$(404,`Curso não encontrado.`)}if(e===`GET`&&(o=t.match(/^\/projects\/([^/?]+)$/))){let e=uh.find(e=>e.id===decodeURIComponent(o[1]));return e?Q(e):$(404,`Projeto não encontrado.`)}return $(404,`Rota inexistente.`)}var a_=`

---
_Versão de demonstração: o tutor responde com regras pedagógicas, sem IA. Na aplicação instalada com uma chave da API, o tutor usa o Claude._`;async function o_(e,t,n,r){if(await dg(),!e_())throw Object.assign(Error(`Precisas de iniciar sessão.`),{status:401});if(!e||![`explain`,`help`,`fix`].includes(e.mode)||!e.messages?.length)throw Object.assign(Error(`Pedido inválido ao tutor.`),{status:400});lg(e_().id,`tutor_${e.mode}`),Z(),n({offline:!0});let i=rh(e,a_),a=i.match(/\S+\s*/g)??[i];for(let e=0;e<a.length;e+=4){if(r?.aborted)return;t(a.slice(e,e+4).join(``)),await new Promise(e=>setTimeout(e,12))}}export{i_ as staticApi,o_ as staticTutor};