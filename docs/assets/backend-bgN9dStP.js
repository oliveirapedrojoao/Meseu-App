import{i,n as S,r as ri,t as ii,u as e}from"./index-Cn-l6oR3.js";var a=Symbol.for(`yaml.alias`),o=Symbol.for(`yaml.document`),s=Symbol.for(`yaml.map`),c=Symbol.for(`yaml.pair`),l=Symbol.for(`yaml.scalar`),u=Symbol.for(`yaml.seq`),d=Symbol.for(`yaml.node.type`),f=e=>!!e&&typeof e==`object`&&e[d]===a,p=e=>!!e&&typeof e==`object`&&e[d]===o,m=e=>!!e&&typeof e==`object`&&e[d]===s,h=e=>!!e&&typeof e==`object`&&e[d]===c,g=e=>!!e&&typeof e==`object`&&e[d]===l,_=e=>!!e&&typeof e==`object`&&e[d]===u;function v(e){if(e&&typeof e==`object`)switch(e[d]){case s:case u:return!0}return!1}function y(e){if(e&&typeof e==`object`)switch(e[d]){case a:case s:case l:case u:return!0}return!1}var b=e=>(g(e)||v(e))&&!!e.anchor,x=Symbol(`break visit`),t=Symbol(`skip children`),C=Symbol(`remove node`);function w(e,t){let n=ee(t);p(e)?T(null,e.contents,n,Object.freeze([e]))===C&&(e.contents=null):T(null,e,n,Object.freeze([]))}function T(e,t,n,r){let i=te(e,t,n,r);if(y(i)||h(i))return ne(e,r,i),T(e,i,n,r);if(typeof i!=`symbol`){if(v(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=T(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===x)return x;else i===C&&(t.items.splice(e,1),--e)}}else if(h(t)){r=Object.freeze(r.concat(t));let e=T(`key`,t.key,n,r);if(e===x)return x;e===C&&(t.key=null);let i=T(`value`,t.value,n,r);if(i===x)return x;i===C&&(t.value=null)}}return i}async function E(e,t){let n=ee(t);p(e)?await D(null,e.contents,n,Object.freeze([e]))===C&&(e.contents=null):await D(null,e,n,Object.freeze([]))}w.BREAK=x,w.SKIP=t,w.REMOVE=C,E.BREAK=x,E.SKIP=t,E.REMOVE=C;async function D(e,t,n,r){let i=await te(e,t,n,r);if(y(i)||h(i))return ne(e,r,i),D(e,i,n,r);if(typeof i!=`symbol`){if(v(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=await D(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===x)return x;else i===C&&(t.items.splice(e,1),--e)}}else if(h(t)){r=Object.freeze(r.concat(t));let e=await D(`key`,t.key,n,r);if(e===x)return x;e===C&&(t.key=null);let i=await D(`value`,t.value,n,r);if(i===x)return x;i===C&&(t.value=null)}}return i}function ee(e){return typeof e==`object`&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function te(e,t,n,r){if(typeof n==`function`)return n(e,t,r);if(m(t))return n.Map?.(e,t,r);if(_(t))return n.Seq?.(e,t,r);if(h(t))return n.Pair?.(e,t,r);if(g(t))return n.Scalar?.(e,t,r);if(f(t))return n.Alias?.(e,t,r)}function ne(e,t,n){let r=t[t.length-1];if(v(r))r.items[e]=n;else if(h(r))e===`key`?r.key=n:r.value=n;else if(p(r))r.contents=n;else{let e=f(r)?`alias`:`scalar`;throw Error(`Cannot replace node with ${e} parent`)}}var re={"!":`%21`,",":`%2C`,"[":`%5B`,"]":`%5D`,"{":`%7B`,"}":`%7D`},ie=e=>e.replace(/[!,[\]{}]/g,e=>re[e]),O=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case`1.1`:this.atNextDocument=!0;break;case`1.2`:this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:`1.2`},this.tags=Object.assign({},e.defaultTags)}return t}add(t,n){this.atNextDocument&&=(this.yaml={explicit:e.defaultYaml.explicit,version:`1.1`},this.tags=Object.assign({},e.defaultTags),!1);let r=t.trim().split(/[ \t]+/),i=r.shift();switch(i){case`%TAG`:{if(r.length!==2&&(n(0,`%TAG directive should contain exactly two parts`),r.length<2))return!1;let[e,t]=r;return this.tags[e]=t,!0}case`%YAML`:{if(this.yaml.explicit=!0,r.length!==1)return n(0,`%YAML directive should contain exactly one part`),!1;let[e]=r;if(e===`1.1`||e===`1.2`)return this.yaml.version=e,!0;{let t=/^\d+\.\d+$/.test(e);return n(6,`Unsupported YAML version ${e}`,t),!1}}default:return n(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e===`!`)return`!`;if(e[0]!==`!`)return t(`Not a valid tag: ${e}`),null;if(e[1]===`<`){let n=e.slice(2,-1);return n===`!`||n===`!!`?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==`>`&&t(`Verbatim tags must end with a >`),n)}let[,n,r]=e.match(/^(.*!)([^!]*)$/s);r||t(`The ${e} tag has no suffix`);let i=this.tags[n];if(i)try{return i+decodeURIComponent(r)}catch(e){return t(String(e)),null}return n===`!`?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(let[t,n]of Object.entries(this.tags))if(e.startsWith(n))return t+ie(e.substring(n.length));return e[0]===`!`?e:`!<${e}>`}toString(e){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||`1.2`}`]:[],n=Object.entries(this.tags),r;if(e&&n.length>0&&y(e.contents)){let t={};w(e.contents,(e,n)=>{y(n)&&n.tag&&(t[n.tag]=!0)}),r=Object.keys(t)}else r=[];for(let[i,a]of n)i===`!!`&&a===`tag:yaml.org,2002:`||e&&!r.some(e=>e.startsWith(a))||t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};O.defaultYaml={explicit:!1,version:`1.2`},O.defaultTags={"!!":`tag:yaml.org,2002:`};function ae(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw Error(t)}return!0}function oe(e){let t=new Set;return w(e,{Value(e,n){n.anchor&&t.add(n.anchor)}}),t}function se(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function k(e,t,n,r){if(r&&typeof r==`object`){if(Array.isArray(r))for(let t=0,n=r.length;t<n;++t){let n=r[t],i=k(e,r,String(t),n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}else if(r instanceof Map)for(let t of Array.from(r.keys())){let n=r.get(t),i=k(e,r,t,n);i===void 0?r.delete(t):i!==n&&r.set(t,i)}else if(r instanceof Set)for(let t of Array.from(r)){let n=k(e,r,t,t);n===void 0?r.delete(t):n!==t&&(r.delete(t),r.add(n))}else for(let[t,n]of Object.entries(r)){let i=k(e,r,t,n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}}return e.call(t,n,r)}function A(e,t,n){if(Array.isArray(e))return e.map((e,t)=>A(e,String(t),n));if(e&&typeof e.toJSON==`function`){if(!n||!b(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=e=>{r.res=e,delete n.onCreate};let i=e.toJSON(t,n);return n.onCreate&&n.onCreate(i),i}return typeof e==`bigint`&&!n?.keep?Number(e):e}var ce=class{constructor(e){Object.defineProperty(this,d,{value:e})}clone(){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:n,onAnchor:r,reviver:i}={}){if(!p(e))throw TypeError(`A document argument is required`);let a={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof n==`number`?n:100},o=A(this,``,a);if(typeof r==`function`)for(let{count:e,res:t}of a.anchors.values())r(t,e);return typeof i==`function`?k(i,{"":o},``,o):o}},le=class extends ce{constructor(e){super(a),this.source=e,Object.defineProperty(this,"tag",{set(){throw Error(`Alias nodes cannot have tags`)}})}resolve(e,t){if(t?.maxAliasCount===0)throw ReferenceError(`Alias resolution is disabled`);let n,r;t?.aliasResolveCache?n=t.aliasResolveCache:(n=[],w(e,{Node:(e,t)=>{(f(t)||b(t))&&n.push(t)}}),t&&(t.aliasResolveCache=n));for(let e of n){if(e===this)break;e.anchor===this.source&&(r=e)}if(r&&t){let{anchors:e,doc:n,maxAliasCount:i}=t,a=e.get(r);if((a||=(A(r,null,t),e.get(r)))?.res===void 0)throw ReferenceError(`This should not happen: Alias anchor was not resolved?`);if(i>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=ue(n,r,e)),a.count*a.aliasCount>i))throw ReferenceError(`Excessive alias count indicates a resource exhaustion attack`)}return r}toJSON(e,t){if(!t)return{source:this.source};let n=this.resolve(t.doc,t);if(!n){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw ReferenceError(e)}return t.anchors.get(n).res}toString(e,t,n){let r=`*${this.source}`;if(e){if(ae(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw Error(e)}if(e.implicitKey)return`${r} `}return r}};function ue(e,t,n){if(f(t)){let r=t.resolve(e),i=n&&r&&n.get(r);return i?i.count*i.aliasCount:0}if(v(t)){let r=0;for(let i of t.items){let t=ue(e,i,n);t>r&&(r=t)}return r}if(h(t)){let r=ue(e,t.key,n),i=ue(e,t.value,n);return Math.max(r,i)}return 1}var de=e=>!e||typeof e!=`function`&&typeof e!=`object`,j=class extends ce{constructor(e){super(l),this.value=e}toJSON(e,t){return t?.keep?this.value:A(this.value,e,t)}toString(){return String(this.value)}};j.BLOCK_FOLDED=`BLOCK_FOLDED`,j.BLOCK_LITERAL=`BLOCK_LITERAL`,j.PLAIN=`PLAIN`,j.QUOTE_DOUBLE=`QUOTE_DOUBLE`,j.QUOTE_SINGLE=`QUOTE_SINGLE`;var et=`tag:yaml.org,2002:`;function tt(e,t,n){if(p(e)&&(e=e.contents),y(e))return e;if(h(e)){let t=n.schema[s].createNode?.(n.schema,null,n);return t.items.push(e),t}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<`u`&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:i,onTagObj:a,schema:o,sourceObjects:c}=n,l;if(r&&e&&typeof e==`object`){if(l=c.get(e))return l.anchor??(l.anchor=i(e)),new le(l.anchor);l={anchor:null,node:null},c.set(e,l)}t?.startsWith(`!!`)&&(t=et+t.slice(2));let d=function(e,t,n){if(t){let e=n.filter(e=>e.tag===t),r=e.find(e=>!e.format)??e[0];if(!r)throw Error(`Tag ${t} not found`);return r}return n.find(t=>t.identify?.(e)&&!t.format)}(e,t,o.tags);if(!d){if(e&&typeof e.toJSON==`function`&&(e=e.toJSON()),!e||typeof e!=`object`){let t=new j(e);return l&&(l.node=t),t}d=e instanceof Map?o[s]:Symbol.iterator in Object(e)?o[u]:o[s]}a&&(a(d),delete n.onTagObj);let f=d?.createNode?d.createNode(n.schema,e,n):typeof d?.nodeClass?.from==`function`?d.nodeClass.from(n.schema,e,n):new j(e);return t?f.tag=t:d.default||(f.tag=d.tag),l&&(l.node=f),f}function nt(e,t,n){let r=n;for(let e=t.length-1;e>=0;--e){let n=t[e];if(typeof n==`number`&&Number.isInteger(n)&&n>=0){let e=[];e[n]=r,r=e}else r=new Map([[n,r]])}return tt(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw Error(`This should not happen, please report a bug.`)},schema:e,sourceObjects:new Map})}var rt=e=>e==null||typeof e==`object`&&!!e[Symbol.iterator]().next().done,it=class extends ce{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(t=>y(t)||h(t)?t.clone(e):t),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(rt(e))this.add(t);else{let[n,...r]=e,i=this.get(n,!0);if(v(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(n,nt(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}deleteIn(e){let[t,...n]=e;if(n.length===0)return this.delete(t);let r=this.get(t,!0);if(v(r))return r.deleteIn(n);throw Error(`Expected YAML collection at ${t}. Remaining path: ${n}`)}getIn(e,t){let[n,...r]=e,i=this.get(n,!0);return r.length===0?!t&&g(i)?i.value:i:v(i)?i.getIn(r,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!h(t))return!1;let n=t.value;return n==null||e&&g(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(e){let[t,...n]=e;if(n.length===0)return this.has(t);let r=this.get(t,!0);return v(r)?r.hasIn(n):!1}setIn(e,t){let[n,...r]=e;if(r.length===0)this.set(n,t);else{let e=this.get(n,!0);if(v(e))e.setIn(r,t);else if(e===void 0&&this.schema)this.set(n,nt(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}},at=e=>e.replace(/^(?!$)(?: $)?/gm,`#`);function M(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var N=(e,t,n)=>e.endsWith(`
`)?M(n,t):n.includes(`
`)?`
`+M(n,t):(e.endsWith(` `)?``:` `)+n,ot=`flow`,st=`block`,ct=`quoted`;function lt(e,t,n=`flow`,{indentAtStart:r,lineWidth:i=80,minContentWidth:a=20,onFold:o,onOverflow:s}={}){if(!i||i<0)return e;i<a&&(a=0);let c=Math.max(1+a,1+i-t.length);if(e.length<=c)return e;let l=[],u={},d=i-t.length;typeof r==`number`&&(r>i-Math.max(2,a)?l.push(0):d=i-r);let f,p,m=!1,h=-1,g=-1,_=-1;n===`block`&&(h=ut(e,h,t.length))!==-1&&(d=h+c);for(let r;r=e[h+=1];){if(n===`quoted`&&r===`\\`){switch(g=h,e[h+1]){case`x`:h+=3;break;case`u`:h+=5;break;case`U`:h+=9;break;default:h+=1}_=h}if(r===`
`)n===`block`&&(h=ut(e,h,t.length)),d=h+t.length+c,f=void 0;else{if(r===` `&&p&&p!==` `&&p!==`
`&&p!==`	`){let t=e[h+1];t&&t!==` `&&t!==`
`&&t!==`	`&&(f=h)}if(h>=d){if(f)l.push(f),d=f+c,f=void 0;else if(n===`quoted`){for(;p===` `||p===`	`;)p=r,r=e[h+=1],m=!0;let t=h>_+1?h-2:g-1;if(u[t])return e;l.push(t),u[t]=!0,d=t+c,f=void 0}else m=!0}}p=r}if(m&&s&&s(),l.length===0)return e;o&&o();let v=e.slice(0,l[0]);for(let r=0;r<l.length;++r){let i=l[r],a=l[r+1]||e.length;i===0?v=`
${t}${e.slice(0,a)}`:(n===`quoted`&&u[i]&&(v+=`${e[i]}\\`),v+=`
${t}${e.slice(i+1,a)}`)}return v}function ut(e,t,n){let r=t,i=t+1,a=e[i];for(;a===` `||a===`	`;)if(t<i+n)a=e[++t];else{do a=e[++t];while(a&&a!==`
`);r=t,i=t+1,a=e[i]}return r}var dt=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),en=e=>/^(%|---|\.\.\.)/m.test(e);function tn(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,i=t.options.doubleQuotedMinMultiLineLength,a=t.indent||(en(e)?`  `:``),o=``,s=0;for(let e=0,t=n[e];t;t=n[++e])if(t===` `&&n[e+1]===`\\`&&n[e+2]===`n`&&(o+=n.slice(s,e)+`\\ `,s=e+=1,t=`\\`),t===`\\`)switch(n[e+1]){case`u`:{o+=n.slice(s,e);let t=n.substr(e+2,4);switch(t){case`0000`:o+=`\\0`;break;case`0007`:o+=`\\a`;break;case`000b`:o+=`\\v`;break;case`001b`:o+=`\\e`;break;case`0085`:o+=`\\N`;break;case`00a0`:o+=`\\_`;break;case`2028`:o+=`\\L`;break;case`2029`:o+=`\\P`;break;default:t.substr(0,2)===`00`?o+=`\\x`+t.substr(2):o+=n.substr(e,6)}e+=5,s=e+1}break;case`n`:if(r||n[e+2]===`"`||n.length<i)e+=1;else{for(o+=n.slice(s,e)+`

`;n[e+2]===`\\`&&n[e+3]===`n`&&n[e+4]!==`"`;)o+=`
`,e+=2;o+=a,n[e+2]===` `&&(o+=`\\`),e+=1,s=e+1}break;default:e+=1}return o=s?o+n.slice(s):n,r?o:lt(o,a,ct,dt(t,!1))}function nn(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return tn(e,t);let n=t.indent||(en(e)?`  `:``),r=`'`+e.replace(/'/g,`''`).replace(/\n+/g,`$&
${n}`)+`'`;return t.implicitKey?r:lt(r,n,ot,dt(t,!1))}function P(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=tn;else{let t=e.includes(`"`),i=e.includes(`'`);r=t&&!i?nn:i&&!t?tn:n?nn:tn}return r(e,t)}var rn;try{rn=RegExp(`(^|(?<!
))
+(?!
|$)`,`g`)}catch{rn=/\n+(?!\n|$)/g}function an({comment:e,type:t,value:n},r,i,a){let{blockQuote:o,commentString:s,lineWidth:c}=r.options;if(!o||/\n[\t ]+$/.test(n))return P(n,r);let l=r.indent||(r.forceBlockIndent||en(n)?`  `:``),u=o===`literal`?!0:o===`folded`||t===j.BLOCK_FOLDED?!1:t===j.BLOCK_LITERAL||!function(e,t,n){if(!t||t<0)return!1;let r=t-n,i=e.length;if(i<=r)return!1;for(let t=0,n=0;t<i;++t)if(e[t]===`
`){if(t-n>r)return!0;if(n=t+1,i-n<=r)return!1}return!0}(n,c,l.length),d,f;if(!n)return u?`|
`:`>
`;for(f=n.length;f>0;--f){let e=n[f-1];if(e!==`
`&&e!==`	`&&e!==` `)break}let p=n.substring(f),m=p.indexOf(`
`);m===-1?d=`-`:n===p||m!==p.length-1?(d=`+`,a&&a()):d=``,p&&=(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p.replace(rn,`$&${l}`));let h=!1,g,_=-1;for(g=0;g<n.length;++g){let e=n[g];if(e===` `)h=!0;else if(e===`
`)_=g;else break}let v=n.substring(0,_<g?_+1:g);v&&=(n=n.substring(v.length),v.replace(/\n+/g,`$&${l}`));let y=(h?l?`2`:`1`:``)+d;if(e&&(y+=` `+s(e.replace(/ ?[\r\n]+/g,` `)),i&&i()),!u){let e=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,`$1$2`).replace(/\n+/g,`$&${l}`),i=!1,a=dt(r,!0);o!==`folded`&&t!==j.BLOCK_FOLDED&&(a.onOverflow=()=>{i=!0});let s=lt(`${v}${e}${p}`,l,st,a);if(!i)return`>${y}
${l}${s}`}return n=n.replace(/\n+/g,`$&${l}`),`|${y}
${l}${v}${n}${p}`}function on(e,t,n,r){let{type:i,value:a}=e,{actualString:o,implicitKey:s,indent:c,indentStep:l,inFlow:u}=t;if(s&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return P(a,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return s||u||!a.includes(`
`)?P(a,t):an(e,t,n,r);if(!s&&!u&&i!==j.PLAIN&&a.includes(`
`))return an(e,t,n,r);if(en(a)){if(c===``)return t.forceBlockIndent=!0,an(e,t,n,r);if(s&&c===l)return P(a,t)}let d=a.replace(/\n+/g,`$&
${c}`);if(o){let e=e=>e.default&&e.tag!==`tag:yaml.org,2002:str`&&e.test?.test(d),{compat:n,tags:r}=t.doc.schema;if(r.some(e)||n?.some(e))return P(a,t)}return s?d:lt(d,c,ot,dt(t,!1))}function sn(e,t,n,r){let{implicitKey:i,inFlow:a}=t,o=typeof e.value==`string`?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==j.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=j.QUOTE_DOUBLE);let c=e=>{switch(e){case j.BLOCK_FOLDED:case j.BLOCK_LITERAL:return i||a?P(o.value,t):an(o,t,n,r);case j.QUOTE_DOUBLE:return tn(o.value,t);case j.QUOTE_SINGLE:return nn(o.value,t);case j.PLAIN:return on(o,t,n,r);default:return null}},l=c(s);if(l===null){let{defaultKeyType:e,defaultStringType:n}=t.options,r=i&&e||n;if((l=c(r))===null)throw Error(`Unsupported default string type ${r}`)}return l}function cn(e,t){let n=Object.assign({blockQuote:!0,commentString:at,defaultKeyType:null,defaultStringType:`PLAIN`,directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:`false`,flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:`null`,simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:`true`,verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case`block`:r=!1;break;case`flow`:r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?` `:``,indent:``,indentStep:typeof n.indent==`number`?` `.repeat(n.indent):`  `,inFlow:r,options:n}}function ln(e,t,{anchors:n,doc:r}){if(!r.directives)return``;let i=[],a=(g(e)||v(e))&&e.anchor;a&&ae(a)&&(n.add(a),i.push(`&${a}`));let o=e.tag??(t.default?null:t.tag);return o&&i.push(r.directives.tagString(o)),i.join(` `)}function F(e,t,n,r){if(h(e))return e.toString(t,n,r);if(f(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw TypeError(`Cannot stringify circular structure without alias nodes`);t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let i,a=y(e)?e:t.doc.createNode(e,{onTagObj:e=>i=e});i??=function(e,t){if(t.tag){let n=e.filter(e=>e.tag===t.tag);if(n.length>0)return n.find(e=>e.format===t.format)??n[0]}let n,r;if(g(t)){r=t.value;let i=e.filter(e=>e.identify?.(r));if(i.length>1){let e=i.filter(e=>e.test);e.length>0&&(i=e)}n=i.find(e=>e.format===t.format)??i.find(e=>!e.format)}else r=t,n=e.find(e=>e.nodeClass&&r instanceof e.nodeClass);if(!n){let e=r?.constructor?.name??(r===null?`null`:typeof r);throw Error(`Tag not resolved for ${e} value`)}return n}(t.doc.schema.tags,a);let o=ln(a,i,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof i.stringify==`function`?i.stringify(a,t,n,r):g(a)?sn(a,t,n,r):a.toString(t,n,r);return o?g(a)||s[0]===`{`||s[0]===`[`?`${o} ${s}`:`${o}
${t.indent}${s}`:s}function un({key:e,value:t},n,r,i){let{allNullValues:a,doc:o,indent:s,indentStep:c,options:{commentString:l,indentSeq:u,simpleKeys:d}}=n,f=y(e)&&e.comment||null;if(d){if(f)throw Error(`With simple keys, key nodes cannot have comments`);if(v(e)||!y(e)&&typeof e==`object`)throw Error(`With simple keys, collection cannot be used as a key value`)}let p=!d&&(!e||f&&t==null&&!n.inFlow||v(e)||(g(e)?e.type===j.BLOCK_FOLDED||e.type===j.BLOCK_LITERAL:typeof e==`object`));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(d||!a),indent:s+c});let m=!1,h=!1,b=F(e,n,()=>m=!0,()=>h=!0),x,S,C;if(!p&&!n.inFlow&&b.length>1024){if(d)throw Error(`With simple keys, single line scalar must not span more than 1024 characters`);p=!0}if(n.inFlow){if(a||t==null)return m&&r&&r(),b===``?`?`:p?`? ${b}`:b}else if(a&&!d||t==null&&p)return b=`? ${b}`,f&&!m?b+=N(b,n.indent,l(f)):h&&i&&i(),b;m&&(f=null),p?(f&&(b+=N(b,n.indent,l(f))),b=`? ${b}
${s}:`):(b=`${b}:`,f&&(b+=N(b,n.indent,l(f)))),y(t)?(x=!!t.spaceBefore,S=t.commentBefore,C=t.comment):(x=!1,C=S=null,t&&typeof t==`object`&&(t=o.createNode(t))),n.implicitKey=!1,!p&&!f&&g(t)&&(n.indentAtStart=b.length+1),h=!1,!u&&c.length>=2&&!n.inFlow&&!p&&_(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let w=!1,T=F(t,n,()=>w=!0,()=>h=!0),E=` `;if(f||x||S){if(E=x?`
`:``,S){let e=l(S);E+=`
${M(e,n.indent)}`}T===``&&!n.inFlow?E===`
`&&C&&(E=`

`):E+=`
${n.indent}`}else if(!p&&v(t)){let e=T[0],r=T.indexOf(`
`),i=r!==-1,a=n.inFlow??t.flow??t.items.length===0;if(i||!a){let t=!1;if(i&&(e===`&`||e===`!`)){let n=T.indexOf(` `);e===`&`&&n!==-1&&n<r&&T[n+1]===`!`&&(n=T.indexOf(` `,n+1)),(n===-1||r<n)&&(t=!0)}t||(E=`
${n.indent}`)}}else(T===``||T[0]===`
`)&&(E=``);return b+=E+T,n.inFlow?w&&r&&r():C&&!w?b+=N(b,n.indent,l(C)):h&&i&&i(),b}function dn(e,t){(e===`debug`||e===`warn`)&&console.warn(t)}var er=`<<`,I={identify:e=>e===er||typeof e==`symbol`&&e.description===er,default:`key`,tag:`tag:yaml.org,2002:merge`,test:/^<<$/,resolve:()=>Object.assign(new j(Symbol(er)),{addToJSMap:nr}),stringify:()=>er},tr=(e,t)=>(I.identify(t)||g(t)&&(!t.type||t.type===j.PLAIN)&&I.identify(t.value))&&e?.doc.schema.tags.some(e=>e.tag===I.tag&&e.default);function nr(e,t,n){let r=ir(e,n);if(_(r))for(let n of r.items)rr(e,t,n);else if(Array.isArray(r))for(let n of r)rr(e,t,n);else rr(e,t,r)}function rr(e,t,n){let r=ir(e,n);if(!m(r))throw Error(`Merge sources must be maps or map aliases`);let i=r.toJSON(null,e,Map);for(let[e,n]of i)t instanceof Map?t.has(e)||t.set(e,n):t instanceof Set?t.add(e):Object.prototype.hasOwnProperty.call(t,e)||Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0});return t}function ir(e,t){return e&&f(t)?t.resolve(e.doc,e):t}function ar(e,t,{key:n,value:r}){if(y(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(tr(e,n))nr(e,t,r);else{let i=A(n,``,e);if(t instanceof Map)t.set(i,A(r,i,e));else if(t instanceof Set)t.add(i);else{let a=function(e,t,n){if(t===null)return``;if(typeof t!=`object`)return String(t);if(y(e)&&n?.doc){let t=cn(n.doc,{});t.anchors=new Set;for(let e of n.anchors.keys())t.anchors.add(e.anchor);t.inFlow=!0,t.inStringifyKey=!0;let r=e.toString(t);if(!n.mapKeyWarned){let e=JSON.stringify(r);e.length>40&&(e=e.substring(0,36)+`..."`),dn(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}(n,i,e),o=A(r,a,e);a in t?Object.defineProperty(t,a,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[a]=o}}return t}function or(e,t,n){return new L(tt(e,void 0,n),tt(t,void 0,n))}var L=class e{constructor(e,t=null){Object.defineProperty(this,d,{value:c}),this.key=e,this.value=t}clone(t){let{key:n,value:r}=this;return y(n)&&(n=n.clone(t)),y(r)&&(r=r.clone(t)),new e(n,r)}toJSON(e,t){return ar(t,t?.mapAsMap?new Map:{},this)}toString(e,t,n){return e?.doc?un(this,e,t,n):JSON.stringify(this)}};function sr(e,t,n){return(t.inFlow??e.flow?lr:cr)(e,t,n)}function cr({comment:e,items:t},n,{blockItemPrefix:r,flowChars:i,itemIndent:a,onChompKeep:o,onComment:s}){let{indent:c,options:{commentString:l}}=n,u=Object.assign({},n,{indent:a,type:null}),d=!1,f=[],p;for(let e=0;e<t.length;++e){let i=t[e],o=null;if(y(i))!d&&i.spaceBefore&&f.push(``),ur(n,f,i.commentBefore,d),i.comment&&(o=i.comment);else if(h(i)){let e=y(i.key)?i.key:null;e&&(!d&&e.spaceBefore&&f.push(``),ur(n,f,e.commentBefore,d))}d=!1;let s=F(i,u,()=>o=null,()=>d=!0);o&&(s+=N(s,a,l(o))),d&&o&&(d=!1),f.push(r+s)}if(f.length===0)p=i.start+i.end;else{p=f[0];for(let e=1;e<f.length;++e){let t=f[e];p+=t?`
${c}${t}`:`
`}}return e?(p+=`
`+M(l(e),c),s&&s()):d&&o&&o(),p}function lr({items:e},t,{flowChars:n,itemIndent:r}){let{indent:i,indentStep:a,flowCollectionPadding:o,options:{commentString:s}}=t;r+=a;let c=Object.assign({},t,{indent:r,inFlow:!0,type:null}),l=!1,u=0,d=[];for(let n=0;n<e.length;++n){let i=e[n],a=null;if(y(i))i.spaceBefore&&d.push(``),ur(t,d,i.commentBefore,!1),i.comment&&(a=i.comment);else if(h(i)){let e=y(i.key)?i.key:null;e&&(e.spaceBefore&&d.push(``),ur(t,d,e.commentBefore,!1),e.comment&&(l=!0));let n=y(i.value)?i.value:null;n?(n.comment&&(a=n.comment),n.commentBefore&&(l=!0)):i.value==null&&e?.comment&&(a=e.comment)}a&&(l=!0);let o=F(i,c,()=>a=null);l||=d.length>u||o.includes(`
`),n<e.length-1?o+=`,`:t.options.trailingComma&&(t.options.lineWidth>0&&(l||=d.reduce((e,t)=>e+t.length+2,2)+(o.length+2)>t.options.lineWidth),l&&(o+=`,`)),a&&(o+=N(o,r,s(a))),d.push(o),u=d.length}let{start:f,end:p}=n;if(d.length===0)return f+p;if(!l){let e=d.reduce((e,t)=>e+t.length+2,2);l=t.options.lineWidth>0&&e>t.options.lineWidth}if(l){let e=f;for(let t of d)e+=t?`
${a}${i}${t}`:`
`;return`${e}
${i}${p}`}return`${f}${o}${d.join(` `)}${o}${p}`}function ur({indent:e,options:{commentString:t}},n,r,i){if(r&&i&&(r=r.replace(/^\n+/,``)),r){let i=M(t(r),e);n.push(i.trimStart())}}function R(e,t){let n=g(t)?t.value:t;for(let r of e)if(h(r)&&(r.key===t||r.key===n||g(r.key)&&r.key.value===n))return r}var z=class extends it{static get tagName(){return`tag:yaml.org,2002:map`}constructor(e){super(s,e),this.items=[]}static from(e,t,n){let{keepUndefined:r,replacer:i}=n,a=new this(e),o=(e,o)=>{if(typeof i==`function`)o=i.call(t,e,o);else if(Array.isArray(i)&&!i.includes(e))return;(o!==void 0||r)&&a.items.push(or(e,o,n))};if(t instanceof Map)for(let[e,n]of t)o(e,n);else if(t&&typeof t==`object`)for(let e of Object.keys(t))o(e,t[e]);return typeof e.sortMapEntries==`function`&&a.items.sort(e.sortMapEntries),a}add(e,t){let n;n=h(e)?e:!e||typeof e!=`object`||!(`key`in e)?new L(e,e?.value):new L(e.key,e.value);let r=R(this.items,n.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw Error(`Key ${n.key} already set`);g(r.value)&&de(n.value)?r.value.value=n.value:r.value=n.value}else if(i){let e=this.items.findIndex(e=>i(n,e)<0);e===-1?this.items.push(n):this.items.splice(e,0,n)}else this.items.push(n)}delete(e){let t=R(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){let n=R(this.items,e)?.value;return(!t&&g(n)?n.value:n)??void 0}has(e){return!!R(this.items,e)}set(e,t){this.add(new L(e,t),!0)}toJSON(e,t,n){let r=n?new n:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let e of this.items)ar(t,r,e);return r}toString(e,t,n){if(!e)return JSON.stringify(this);for(let e of this.items)if(!h(e))throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),sr(this,e,{blockItemPrefix:``,flowChars:{start:`{`,end:`}`},itemIndent:e.indent||``,onChompKeep:n,onComment:t})}},B={collection:`map`,default:!0,nodeClass:z,tag:`tag:yaml.org,2002:map`,resolve(e,t){return m(e)||t(`Expected a mapping for this tag`),e},createNode:(e,t,n)=>z.from(e,t,n)},V=class extends it{static get tagName(){return`tag:yaml.org,2002:seq`}constructor(e){super(u,e),this.items=[]}add(e){this.items.push(e)}delete(e){let t=dr(e);return typeof t==`number`&&this.items.splice(t,1).length>0}get(e,t){let n=dr(e);if(typeof n!=`number`)return;let r=this.items[n];return!t&&g(r)?r.value:r}has(e){let t=dr(e);return typeof t==`number`&&t<this.items.length}set(e,t){let n=dr(e);if(typeof n!=`number`)throw Error(`Expected a valid index, not ${e}.`);let r=this.items[n];g(r)&&de(t)?r.value=t:this.items[n]=t}toJSON(e,t){let n=[];t?.onCreate&&t.onCreate(n);let r=0;for(let e of this.items)n.push(A(e,String(r++),t));return n}toString(e,t,n){return e?sr(this,e,{blockItemPrefix:`- `,flowChars:{start:`[`,end:`]`},itemIndent:(e.indent||``)+`  `,onChompKeep:n,onComment:t}):JSON.stringify(this)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t)){let e=0;for(let a of t){if(typeof r==`function`){let n=t instanceof Set?a:String(e++);a=r.call(t,n,a)}i.items.push(tt(a,void 0,n))}}return i}};function dr(e){let t=g(e)?e.value:e;return t&&typeof t==`string`&&(t=Number(t)),typeof t==`number`&&Number.isInteger(t)&&t>=0?t:null}var H={collection:`seq`,default:!0,nodeClass:V,tag:`tag:yaml.org,2002:seq`,resolve(e,t){return _(e)||t(`Expected a sequence for this tag`),e},createNode:(e,t,n)=>V.from(e,t,n)},ei={identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),sn(e,t,n,r)}},ti={identify:e=>e==null,createNode:()=>new j(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new j(null),stringify:({source:e},t)=>typeof e==`string`&&ti.test.test(e)?e:t.options.nullStr},ni={identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new j(e[0]===`t`||e[0]===`T`),stringify({source:e,value:t},n){return e&&ni.test.test(e)&&t===(e[0]===`t`||e[0]===`T`)?e:t?n.options.trueStr:n.options.falseStr}};function U({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r==`bigint`)return String(r);let i=typeof r==`number`?r:Number(r);if(!isFinite(i))return isNaN(i)?`.nan`:i<0?`-.inf`:`.inf`;let a=Object.is(r,-0)?`-0`:JSON.stringify(r);if(!e&&t&&(!n||n===`tag:yaml.org,2002:float`)&&/^-?\d/.test(a)&&!a.includes(`e`)){let e=a.indexOf(`.`);e<0&&(e=a.length,a+=`.`);let n=t-(a.length-e-1);for(;n-->0;)a+=`0`}return a}var n={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:U},r={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():U(e)}},ai={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new j(parseFloat(e)),n=e.indexOf(`.`);return n!==-1&&e[e.length-1]===`0`&&(t.minFractionDigits=e.length-n-1),t},stringify:U},oi=e=>typeof e==`bigint`||Number.isInteger(e),si=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function ci(e,t,n){let{value:r}=e;return oi(r)&&r>=0?n+r.toString(t):U(e)}var li={identify:e=>oi(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^0o[0-7]+$/,resolve:(e,t,n)=>si(e,2,8,n),stringify:e=>ci(e,8,`0o`)},ui={identify:oi,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>si(e,0,10,n),stringify:U},di={identify:e=>oi(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>si(e,2,16,n),stringify:e=>ci(e,16,`0x`)},ea=[B,H,ei,ti,ni,li,ui,di,n,r,ai];function ta(e){return typeof e==`bigint`||Number.isInteger(e)}var na=({value:e})=>JSON.stringify(e),ra=[{identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify:na},{identify:e=>e==null,createNode:()=>new j(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^null$/,resolve:()=>null,stringify:na},{identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^true$|^false$/,resolve:e=>e===`true`,stringify:na},{identify:ta,default:!0,tag:`tag:yaml.org,2002:int`,test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>ta(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:na}],ia=[B,H].concat(ra,{default:!0,tag:``,test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}}),aa={identify:e=>e instanceof Uint8Array,default:!1,tag:`tag:yaml.org,2002:binary`,resolve(e,t){if(typeof atob==`function`){let t=atob(e.replace(/[\n\r]/g,``)),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n[e]=t.charCodeAt(e);return n}return t(`This environment does not support reading binary tags; either Buffer or atob is required`),e},stringify({comment:e,type:t,value:n},r,i,a){if(!n)return``;let o;if(typeof btoa==`function`){let e=``;for(let t=0;t<n.length;++t)e+=String.fromCharCode(n[t]);o=btoa(e)}else throw Error(`This environment does not support writing binary tags; either Buffer or btoa is required`);if((t??=j.BLOCK_LITERAL)!==j.QUOTE_DOUBLE){let e=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),n=Math.ceil(o.length/e),i=Array(n);for(let t=0,r=0;t<n;++t,r+=e)i[t]=o.substr(r,e);o=i.join(t===j.BLOCK_LITERAL?`
`:` `)}return sn({comment:e,type:t,value:o},r,i,a)}};function oa(e,t){if(_(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!h(r)){if(m(r)){r.items.length>1&&t(`Each pair must have its own sequence indicator`);let e=r.items[0]||new L(new j(null));if(r.commentBefore&&(e.key.commentBefore=e.key.commentBefore?`${r.commentBefore}
${e.key.commentBefore}`:r.commentBefore),r.comment){let t=e.value??e.key;t.comment=t.comment?`${r.comment}
${t.comment}`:r.comment}r=e}e.items[n]=h(r)?r:new L(r)}}else t(`Expected a sequence for this tag`);return e}function sa(e,t,n){let{replacer:r}=n,i=new V(e);i.tag=`tag:yaml.org,2002:pairs`;let a=0;if(t&&Symbol.iterator in Object(t))for(let e of t){typeof r==`function`&&(e=r.call(t,String(a++),e));let o,s;if(Array.isArray(e)){if(e.length===2)o=e[0],s=e[1];else throw TypeError(`Expected [key, value] tuple: ${e}`)}else if(e&&e instanceof Object){let t=Object.keys(e);if(t.length===1)o=t[0],s=e[o];else throw TypeError(`Expected tuple with one key, not ${t.length} keys`)}else o=e;i.items.push(or(o,s,n))}return i}var ca={collection:`seq`,default:!1,tag:`tag:yaml.org,2002:pairs`,resolve:oa,createNode:sa},la=class e extends V{constructor(){super(),this.add=z.prototype.add.bind(this),this.delete=z.prototype.delete.bind(this),this.get=z.prototype.get.bind(this),this.has=z.prototype.has.bind(this),this.set=z.prototype.set.bind(this),this.tag=e.tag}toJSON(e,t){if(!t)return super.toJSON(e);let n=new Map;t?.onCreate&&t.onCreate(n);for(let e of this.items){let r,i;if(h(e)?(r=A(e.key,``,t),i=A(e.value,r,t)):r=A(e,``,t),n.has(r))throw Error(`Ordered maps must not include duplicate keys`);n.set(r,i)}return n}static from(e,t,n){let r=sa(e,t,n),i=new this;return i.items=r.items,i}};la.tag=`tag:yaml.org,2002:omap`;var ua={collection:`seq`,identify:e=>e instanceof Map,nodeClass:la,default:!1,tag:`tag:yaml.org,2002:omap`,resolve(e,t){let n=oa(e,t),r=[];for(let{key:e}of n.items)g(e)&&(r.includes(e.value)?t(`Ordered maps must not include duplicate keys: ${e.value}`):r.push(e.value));return Object.assign(new la,n)},createNode:(e,t,n)=>la.from(e,t,n)};function da({value:e,source:t},n){return t&&(e?eo:to).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var eo={identify:e=>e===!0,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new j(!0),stringify:da},to={identify:e=>e===!1,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new j(!1),stringify:da},no={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:U},ro={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,``)),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():U(e)}},io={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new j(parseFloat(e.replace(/_/g,``))),n=e.indexOf(`.`);if(n!==-1){let r=e.substring(n+1).replace(/_/g,``);r[r.length-1]===`0`&&(t.minFractionDigits=r.length)}return t},stringify:U},ao=e=>typeof e==`bigint`||Number.isInteger(e);function oo(e,t,n,{intAsBigInt:r}){let i=e[0];if((i===`-`||i===`+`)&&(t+=1),e=e.substring(t).replace(/_/g,``),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`}let t=BigInt(e);return i===`-`?BigInt(-1)*t:t}let a=parseInt(e,n);return i===`-`?-1*a:a}function so(e,t,n){let{value:r}=e;if(ao(r)){let e=r.toString(t);return r<0?`-`+n+e.substr(1):n+e}return U(e)}var co={identify:ao,default:!0,tag:`tag:yaml.org,2002:int`,format:`BIN`,test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>oo(e,2,2,n),stringify:e=>so(e,2,`0b`)},lo={identify:ao,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>oo(e,1,8,n),stringify:e=>so(e,8,`0`)},uo={identify:ao,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>oo(e,0,10,n),stringify:U},es={identify:ao,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>oo(e,2,16,n),stringify:e=>so(e,16,`0x`)},ts=class e extends z{constructor(t){super(t),this.tag=e.tag}add(e){let t;t=h(e)?e:e&&typeof e==`object`&&`key`in e&&`value`in e&&e.value===null?new L(e.key,null):new L(e,null),R(this.items,t.key)||this.items.push(t)}get(e,t){let n=R(this.items,e);return!t&&h(n)?g(n.key)?n.key.value:n.key:n}set(e,t){if(typeof t!=`boolean`)throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let n=R(this.items,e);n&&!t?this.items.splice(this.items.indexOf(n),1):!n&&t&&this.items.push(new L(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,n){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,n);throw Error(`Set items must all have null values`)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t))for(let e of t)typeof r==`function`&&(e=r.call(t,e,e)),i.items.push(or(e,null,n));return i}};ts.tag=`tag:yaml.org,2002:set`;var ns={collection:`map`,identify:e=>e instanceof Set,nodeClass:ts,default:!1,tag:`tag:yaml.org,2002:set`,createNode:(e,t,n)=>ts.from(e,t,n),resolve(e,t){if(m(e)){if(e.hasAllNullValues(!0))return Object.assign(new ts,e);t(`Set items must all have null values`)}else t(`Expected a mapping for this tag`);return e}};function rs(e,t){let n=e[0],r=n===`-`||n===`+`?e.substring(1):e,i=e=>t?BigInt(e):Number(e),a=r.replace(/_/g,``).split(`:`).reduce((e,t)=>e*i(60)+i(t),i(0));return n===`-`?i(-1)*a:a}function is(e){let{value:t}=e,n=e=>e;if(typeof t==`bigint`)n=e=>BigInt(e);else if(isNaN(t)||!isFinite(t))return U(e);let r=``;t<0&&(r=`-`,t*=n(-1));let i=n(60),a=[t%i];return t<60?a.unshift(0):(t=(t-a[0])/i,a.unshift(t%i),t>=60&&(t=(t-a[0])/i,a.unshift(t))),r+a.map(e=>String(e).padStart(2,`0`)).join(`:`).replace(/000000\d*$/,``)}var as={identify:e=>typeof e==`bigint`||Number.isInteger(e),default:!0,tag:`tag:yaml.org,2002:int`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>rs(e,n),stringify:is},os={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>rs(e,!1),stringify:is},ss={identify:e=>e instanceof Date,default:!0,tag:`tag:yaml.org,2002:timestamp`,test:RegExp(`^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$`),resolve(e){let t=e.match(ss.test);if(!t)throw Error(`!!timestamp expects a date, starting with yyyy-mm-dd`);let[,n,r,i,a,o,s]=t.map(Number),c=t[7]?Number((t[7]+`00`).substr(1,3)):0,l=Date.UTC(n,r-1,i,a||0,o||0,s||0,c),u=t[8];if(u&&u!==`Z`){let e=rs(u,!1);Math.abs(e)<30&&(e*=60),l-=6e4*e}return new Date(l)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,``)??``},cs=[B,H,ei,ti,eo,to,co,lo,uo,es,no,ro,io,aa,I,ua,ca,ns,as,os,ss],ls=new Map([[`core`,ea],[`failsafe`,[B,H,ei]],[`json`,ia],[`yaml11`,cs],[`yaml-1.1`,cs]]),us={binary:aa,bool:ni,float:ai,floatExp:r,floatNaN:n,floatTime:os,int:ui,intHex:di,intOct:li,intTime:as,map:B,merge:I,null:ti,omap:ua,pairs:ca,seq:H,set:ns,timestamp:ss},ds={"tag:yaml.org,2002:binary":aa,"tag:yaml.org,2002:merge":I,"tag:yaml.org,2002:omap":ua,"tag:yaml.org,2002:pairs":ca,"tag:yaml.org,2002:set":ns,"tag:yaml.org,2002:timestamp":ss};function ec(e,t,n){let r=ls.get(t);if(r&&!e)return n&&!r.includes(I)?r.concat(I):r.slice();let i=r;if(!i){if(Array.isArray(e))i=[];else{let e=Array.from(ls.keys()).filter(e=>e!==`yaml11`).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`)}}if(Array.isArray(e))for(let t of e)i=i.concat(t);else typeof e==`function`&&(i=e(i.slice()));return n&&(i=i.concat(I)),i.reduce((e,t)=>{let n=typeof t==`string`?us[t]:t;if(!n){let e=JSON.stringify(t),n=Object.keys(us).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown custom tag ${e}; use one of ${n}`)}return e.includes(n)||e.push(n),e},[])}var tc=(e,t)=>e.key<t.key?-1:+(e.key>t.key),nc=class e{constructor({compat:e,customTags:t,merge:n,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:o}){this.compat=Array.isArray(e)?ec(e,`compat`):e?ec(null,e):null,this.name=typeof i==`string`&&i||`core`,this.knownTags=r?ds:{},this.tags=ec(t,this.name,n),this.toStringOptions=o??null,Object.defineProperty(this,s,{value:B}),Object.defineProperty(this,l,{value:ei}),Object.defineProperty(this,u,{value:H}),this.sortMapEntries=typeof a==`function`?a:a===!0?tc:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}},rc=class e{constructor(e,t,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,d,{value:o});let r=null;typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:`warn`,prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:`1.2`},n);this.options=i;let{version:a}=i;n?._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new O({version:a}),this.setSchema(a,n),this.contents=e===void 0?null:this.createNode(e,r,n)}clone(){let t=Object.create(e.prototype,{[d]:{value:o}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=y(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(e){W(this.contents)&&this.contents.add(e)}addIn(e,t){W(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){let n=oe(this);e.anchor=!t||n.has(t)?se(t||`a`,n):t}return new le(e.anchor)}createNode(e,t,n){let r;if(typeof t==`function`)e=t.call({"":e},``,e),r=t;else if(Array.isArray(t)){let e=t.filter(e=>typeof e==`number`||e instanceof String||e instanceof Number).map(String);e.length>0&&(t=t.concat(e)),r=t}else n===void 0&&t&&(n=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:o,keepUndefined:s,onTagObj:c,tag:l}=n??{},{onAnchor:u,setAnchors:d,sourceObjects:f}=function(e,t){let n=[],r=new Map,i=null;return{onAnchor:r=>{n.push(r),i??=oe(e);let a=se(t,i);return i.add(a),a},setAnchors:()=>{for(let e of n){let t=r.get(e);if(typeof t==`object`&&t.anchor&&(g(t.node)||v(t.node)))t.node.anchor=t.anchor;else{let t=Error(`Failed to resolve repeated object (this should not happen)`);throw t.source=e,t}}},sourceObjects:r}}(this,a||`a`),p={aliasDuplicateObjects:i??!0,keepUndefined:s??!1,onAnchor:u,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:f},m=tt(e,l,p);return o&&v(m)&&(m.flow=!0),d(),m}createPair(e,t,n={}){return new L(this.createNode(e,null,n),this.createNode(t,null,n))}delete(e){return W(this.contents)?this.contents.delete(e):!1}deleteIn(e){return rt(e)?this.contents!=null&&(this.contents=null,!0):W(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return v(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return rt(e)?!t&&g(this.contents)?this.contents.value:this.contents:v(this.contents)?this.contents.getIn(e,t):void 0}has(e){return v(this.contents)?this.contents.has(e):!1}hasIn(e){return rt(e)?this.contents!==void 0:v(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=nt(this.schema,[e],t):W(this.contents)&&this.contents.set(e,t)}setIn(e,t){rt(e)?this.contents=t:this.contents==null?this.contents=nt(this.schema,Array.from(e),t):W(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e==`number`&&(e=String(e));let n;switch(e){case`1.1`:this.directives?this.directives.yaml.version=`1.1`:this.directives=new O({version:`1.1`}),n={resolveKnownTags:!1,schema:`yaml-1.1`};break;case`1.2`:case`next`:this.directives?this.directives.yaml.version=e:this.directives=new O({version:e}),n={resolveKnownTags:!0,schema:`core`};break;case null:this.directives&&delete this.directives,n=null;break;default:{let t=JSON.stringify(e);throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(n)this.schema=new nc(Object.assign(n,t));else throw Error(`With a null YAML version, the { schema: Schema } option is required`)}toJS({json:e,jsonArg:t,mapAsMap:n,maxAliasCount:r,onAnchor:i,reviver:a}={}){let o={anchors:new Map,doc:this,keep:!e,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r==`number`?r:100},s=A(this.contents,t??``,o);if(typeof i==`function`)for(let{count:e,res:t}of o.anchors.values())i(t,e);return typeof a==`function`?k(a,{"":s},``,s):s}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw Error(`Document with errors cannot be stringified`);if(`indent`in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){let t=JSON.stringify(e.indent);throw Error(`"indent" option must be a positive integer, not ${t}`)}return function(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let t=e.directives.toString(e);t?(n.push(t),r=!0):e.directives.docStart&&(r=!0)}r&&n.push(`---`);let i=cn(e,t),{commentString:a}=i.options;if(e.commentBefore){n.length!==1&&n.unshift(``);let t=a(e.commentBefore);n.unshift(M(t,``))}let o=!1,s=null;if(e.contents){if(y(e.contents)){if(e.contents.spaceBefore&&r&&n.push(``),e.contents.commentBefore){let t=a(e.contents.commentBefore);n.push(M(t,``))}i.forceBlockIndent=!!e.comment,s=e.contents.comment}let t=s?void 0:()=>o=!0,c=F(e.contents,i,()=>s=null,t);s&&(c+=N(c,``,a(s))),(c[0]===`|`||c[0]===`>`)&&n[n.length-1]===`---`?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(F(e.contents,i));if(e.directives?.docEnd){if(e.comment){let t=a(e.comment);t.includes(`
`)?(n.push(`...`),n.push(M(t,``))):n.push(`... ${t}`)}else n.push(`...`)}else{let t=e.comment;t&&o&&(t=t.replace(/^\n+/,``)),t&&((!o||s)&&n[n.length-1]!==``&&n.push(``),n.push(M(a(t),``)))}return n.join(`
`)+`
`}(this,e)}};function W(e){if(v(e))return!0;throw Error(`Expected a YAML collection as document contents`)}var ic=class extends Error{constructor(e,t,n,r){super(),this.name=e,this.code=n,this.message=r,this.pos=t}},G=class extends ic{constructor(e,t,n){super(`YAMLParseError`,e,t,n)}},ac=class extends ic{constructor(e,t,n){super(`YAMLWarning`,e,t,n)}},oc=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(e=>t.linePos(e));let{line:r,col:i}=n.linePos[0];n.message+=` at line ${r}, column ${i}`;let a=i-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,``);if(a>=60&&o.length>80){let e=Math.min(a-39,o.length-79);o=`…`+o.substring(e),a-=e-1}if(o.length>80&&(o=o.substring(0,79)+`…`),r>1&&/^ *$/.test(o.substring(0,a))){let n=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);n.length>80&&(n=n.substring(0,79)+`…
`),o=n+o}if(/[^ ]/.test(o)){let e=1,t=n.linePos[1];t?.line===r&&t.col>i&&(e=Math.max(1,Math.min(t.col-i,80-a)));let s=` `.repeat(a)+`^`.repeat(e);n.message+=`:

${o}
${s}
`}};function K(e,{flow:t,indicator:n,next:r,offset:i,onError:a,parentIndent:o,startOnNewline:s}){let c=!1,l=s,u=s,d=``,f=``,p=!1,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null;for(let i of e)switch(m&&=(i.type!==`space`&&i.type!==`newline`&&i.type!==`comma`&&a(i.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),!1),h&&=(l&&i.type!==`comment`&&i.type!==`newline`&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),null),i.type){case`space`:!t&&(n!==`doc-start`||r?.type!==`flow-collection`)&&i.source.includes(`	`)&&(h=i),u=!0;break;case`comment`:{u||a(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let e=i.source.substring(1)||` `;d?d+=f+e:d=e,f=``,l=!1;break}case`newline`:l?d?d+=i.source:b&&n===`seq-item-ind`||(c=!0):f+=i.source,p=l=!0,(g||_)&&(v=i),u=!0;break;case`anchor`:g&&a(i,`MULTIPLE_ANCHORS`,`A node can have at most one anchor`),i.source.endsWith(`:`)&&a(i.offset+i.source.length-1,`BAD_ALIAS`,`Anchor ending in : is ambiguous`,!0),g=i,x??=i.offset,u=l=!1,m=!0;break;case`tag`:_&&a(i,`MULTIPLE_TAGS`,`A node can have at most one tag`),_=i,x??=i.offset,u=l=!1,m=!0;break;case n:(g||_)&&a(i,`BAD_PROP_ORDER`,`Anchors and tags must be after the ${i.source} indicator`),b&&a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.source} in ${t??`collection`}`),b=i,l=n===`seq-item-ind`||n===`explicit-key-ind`,u=!1;break;case`comma`:if(t){y&&a(i,`UNEXPECTED_TOKEN`,`Unexpected , in ${t}`),y=i,u=l=!1;break}default:a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.type} token`),u=l=!1}let S=e[e.length-1],C=S?S.offset+S.source.length:i;return m&&r&&r.type!==`space`&&r.type!==`newline`&&r.type!==`comma`&&(r.type!==`scalar`||r.source!==``)&&a(r.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),h&&(l&&h.indent<=o||r?.type===`block-map`||r?.type===`block-seq`)&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),{comma:y,found:b,spaceBefore:c,comment:d,hasNewline:p,anchor:g,tag:_,newlineAfterProp:v,end:C,start:x??C}}function sc(e){if(!e)return null;switch(e.type){case`alias`:case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type===`newline`)return!0}return!1;case`flow-collection`:for(let t of e.items){for(let e of t.start)if(e.type===`newline`)return!0;if(t.sep){for(let e of t.sep)if(e.type===`newline`)return!0}if(sc(t.key)||sc(t.value))return!0}return!1;default:return!0}}function cc(e,t,n){if(t?.type===`flow-collection`){let r=t.end[0];r.indent===e&&(r.source===`]`||r.source===`}`)&&sc(t)&&n(r,`BAD_INDENT`,`Flow end indicator should be more indented than parent`,!0)}}function lc(e,t,n){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let i=typeof r==`function`?r:(e,t)=>e===t||g(e)&&g(t)&&e.value===t.value;return t.some(e=>i(e.key,n))}var uc=`All mapping items must start at the same column`;function dc({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??z)(n.schema);n.atRoot&&=!1;let s=r.offset,c=null;for(let a of r.items){let{start:l,key:u,sep:d,value:f}=a,p=K(l,{indicator:`explicit-key-ind`,next:u??d?.[0],offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0}),m=!p.found;if(m){if(u&&(u.type===`block-seq`?i(s,`BLOCK_AS_IMPLICIT_KEY`,`A block sequence may not be used as an implicit map key`):`indent`in u&&u.indent!==r.indent&&i(s,`BAD_INDENT`,uc)),!p.anchor&&!p.tag&&!d){c=p.end,p.comment&&(o.comment?o.comment+=`
`+p.comment:o.comment=p.comment);continue}(p.newlineAfterProp||sc(u))&&i(u??l[l.length-1],`MULTILINE_IMPLICIT_KEY`,`Implicit keys need to be on a single line`)}else p.found?.indent!==r.indent&&i(s,`BAD_INDENT`,uc);n.atKey=!0;let h=p.end,g=u?e(n,u,p,i):t(n,h,l,null,p,i);n.schema.compat&&cc(r.indent,u,i),n.atKey=!1,lc(n,o.items,g)&&i(h,`DUPLICATE_KEY`,`Map keys must be unique`);let _=K(d??[],{indicator:`map-value-ind`,next:f,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!u||u.type===`block-scalar`});if(s=_.end,_.found){m&&(f?.type===`block-map`&&!_.hasNewline&&i(s,`BLOCK_AS_IMPLICIT_KEY`,`Nested mappings are not allowed in compact mappings`),n.options.strict&&p.start<_.found.offset-1024&&i(g.range,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit block mapping key`));let c=f?e(n,f,_,i):t(n,s,d,null,_,i);n.schema.compat&&cc(r.indent,f,i),s=c.range[2];let l=new L(g,c);n.options.keepSourceTokens&&(l.srcToken=a),o.items.push(l)}else{m&&i(g.range,`MISSING_CHAR`,`Implicit map keys need to be followed by map values`),_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let e=new L(g);n.options.keepSourceTokens&&(e.srcToken=a),o.items.push(e)}}return c&&c<s&&i(c,`IMPOSSIBLE`,`Map comment with trailing content`),o.range=[r.offset,s,c??s],o}function el({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??V)(n.schema);n.atRoot&&=!1,n.atKey&&=!1;let s=r.offset,c=null;for(let{start:a,value:l}of r.items){let u=K(a,{indicator:`seq-item-ind`,next:l,offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0});if(!u.found){if(u.anchor||u.tag||l)l?.type===`block-seq`?i(u.end,`BAD_INDENT`,`All sequence items must start at the same column`):i(s,`MISSING_CHAR`,`Sequence item without - indicator`);else{c=u.end,u.comment&&(o.comment=u.comment);continue}}let d=l?e(n,l,u,i):t(n,u.end,a,null,u,i);n.schema.compat&&cc(r.indent,l,i),s=d.range[2],o.items.push(d)}return o.range=[r.offset,s,c??s],o}function tl(e,t,n,r){let i=``;if(e){let a=!1,o=``;for(let s of e){let{source:e,type:c}=s;switch(c){case`space`:a=!0;break;case`comment`:{n&&!a&&r(s,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let t=e.substring(1)||` `;i?i+=o+t:i=t,o=``;break}case`newline`:i&&(o+=e),a=!0;break;default:r(s,`UNEXPECTED_TOKEN`,`Unexpected ${c} at node end`)}t+=e.length}}return{comment:i,offset:t}}var nl=`Block collections are not allowed within flow collections`,rl=e=>e&&(e.type===`block-map`||e.type===`block-seq`);function il({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=r.start.source===`{`,s=o?`flow map`:`flow sequence`,c=new((a?.nodeClass)??(o?z:V))(n.schema);c.flow=!0;let l=n.atRoot;l&&(n.atRoot=!1),n.atKey&&=!1;let u=r.offset+r.start.source.length;for(let a=0;a<r.items.length;++a){let l=r.items[a],{start:d,key:f,sep:p,value:m}=l,g=K(d,{flow:s,indicator:`explicit-key-ind`,next:f??p?.[0],offset:u,onError:i,parentIndent:r.indent,startOnNewline:!1});if(!g.found){if(!g.anchor&&!g.tag&&!p&&!m){a===0&&g.comma?i(g.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`):a<r.items.length-1&&i(g.start,`UNEXPECTED_TOKEN`,`Unexpected empty item in ${s}`),g.comment&&(c.comment?c.comment+=`
`+g.comment:c.comment=g.comment),u=g.end;continue}!o&&n.options.strict&&sc(f)&&i(f,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`)}if(a===0)g.comma&&i(g.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`);else if(g.comma||i(g.start,`MISSING_CHAR`,`Missing , between ${s} items`),g.comment){let e=``;e:for(let t of d)switch(t.type){case`comma`:case`space`:break;case`comment`:e=t.source.substring(1);break e;default:break e}if(e){let t=c.items[c.items.length-1];h(t)&&(t=t.value??t.key),t.comment?t.comment+=`
`+e:t.comment=e,g.comment=g.comment.substring(e.length+1)}}if(!o&&!p&&!g.found){let r=m?e(n,m,g,i):t(n,g.end,p,null,g,i);c.items.push(r),u=r.range[2],rl(m)&&i(r.range,`BLOCK_IN_FLOW`,nl)}else{n.atKey=!0;let a=g.end,h=f?e(n,f,g,i):t(n,a,d,null,g,i);rl(f)&&i(h.range,`BLOCK_IN_FLOW`,nl),n.atKey=!1;let _=K(p??[],{flow:s,indicator:`map-value-ind`,next:m,offset:h.range[2],onError:i,parentIndent:r.indent,startOnNewline:!1});if(_.found){if(!o&&!g.found&&n.options.strict){if(p)for(let e of p){if(e===_.found)break;if(e.type===`newline`){i(e,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`);break}}g.start<_.found.offset-1024&&i(_.found,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit flow sequence key`)}}else m&&(`source`in m&&m.source?.[0]===`:`?i(m,`MISSING_CHAR`,`Missing space after : in ${s}`):i(_.start,`MISSING_CHAR`,`Missing , or : between ${s} items`));let v=m?e(n,m,_,i):_.found?t(n,_.end,p,null,_,i):null;v?rl(m)&&i(v.range,`BLOCK_IN_FLOW`,nl):_.comment&&(h.comment?h.comment+=`
`+_.comment:h.comment=_.comment);let y=new L(h,v);if(n.options.keepSourceTokens&&(y.srcToken=l),o)lc(n,c.items,h)&&i(a,`DUPLICATE_KEY`,`Map keys must be unique`),c.items.push(y);else{let e=new z(n.schema);e.flow=!0,e.items.push(y);let t=(v??h).range;e.range=[h.range[0],t[1],t[2]],c.items.push(e)}u=v?v.range[2]:_.end}}let d=o?`}`:`]`,[f,...p]=r.end,m=u;if(f?.source===d)m=f.offset+f.source.length;else{let e=s[0].toUpperCase()+s.substring(1),t=l?`${e} must end with a ${d}`:`${e} in block collection must be sufficiently indented and end with a ${d}`;i(u,l?`MISSING_CHAR`:`BAD_INDENT`,t),f&&f.source.length!==1&&p.unshift(f)}if(p.length>0){let e=tl(p,m,n.options.strict,i);e.comment&&(c.comment?c.comment+=`
`+e.comment:c.comment=e.comment),c.range=[r.offset,m,e.offset]}else c.range=[r.offset,m,m];return c}function al(e,t,n,r,i,a){let o=n.type===`block-map`?dc(e,t,n,r,a):n.type===`block-seq`?el(e,t,n,r,a):il(e,t,n,r,a),s=o.constructor;return i===`!`||i===s.tagName?o.tag=s.tagName:i&&(o.tag=i),o}function ol(e,t,n,r,i){let a=r.tag,o=a?t.directives.tagName(a.source,e=>i(a,`TAG_RESOLVE_FAILED`,e)):null;if(n.type===`block-seq`){let{anchor:e,newlineAfterProp:t}=r,n=e&&a?e.offset>a.offset?e:a:e??a;n&&(!t||t.offset<n.offset)&&i(n,`MISSING_CHAR`,`Missing newline after block sequence props`)}let s=n.type===`block-map`?`map`:n.type===`block-seq`?`seq`:n.start.source===`{`?`map`:`seq`;if(!a||!o||o===`!`||o===z.tagName&&s===`map`||o===V.tagName&&s===`seq`)return al(e,t,n,i,o);let c=t.schema.tags.find(e=>e.tag===o&&e.collection===s);if(!c){let r=t.schema.knownTags[o];if(r?.collection===s)t.schema.tags.push(Object.assign({},r,{default:!1})),c=r;else return r?i(a,`BAD_COLLECTION_TYPE`,`${r.tag} used for ${s} collection, but expects ${r.collection??`scalar`}`,!0):i(a,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${o}`,!0),al(e,t,n,i,o)}let l=al(e,t,n,i,o,c),u=c.resolve?.(l,e=>i(a,`TAG_RESOLVE_FAILED`,e),t.options)??l,d=y(u)?u:new j(u);return d.range=l.range,d.tag=o,c?.format&&(d.format=c.format),d}function sl(e,t,n){let r=t.offset,i=cl(t,e.options.strict,n);if(!i)return{value:``,type:null,comment:``,range:[r,r,r]};let a=i.mode===`>`?j.BLOCK_FOLDED:j.BLOCK_LITERAL,o=t.source?function(e){let t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),i=[r?.[1]?[r[1],n.slice(r[1].length)]:[``,n]];for(let e=1;e<t.length;e+=2)i.push([t[e],t[e+1]]);return i}(t.source):[],s=o.length;for(let e=o.length-1;e>=0;--e){let t=o[e][1];if(t===``||t===`\r`)s=e;else break}if(s===0){let e=i.chomp===`+`&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):``,n=r+i.length;return t.source&&(n+=t.source.length),{value:e,type:a,comment:i.comment,range:[r,n,n]}}let c=t.indent+i.indent,l=t.offset+i.length,u=0;for(let t=0;t<s;++t){let[r,a]=o[t];if(a===``||a===`\r`)i.indent===0&&r.length>c&&(c=r.length);else{r.length<c&&n(l+r.length,`MISSING_CHAR`,`Block scalars with more-indented leading empty lines must use an explicit indentation indicator`),i.indent===0&&(c=r.length),u=t,c===0&&!e.atRoot&&n(l,`BAD_INDENT`,`Block scalar values in collections must be indented`);break}l+=r.length+a.length+1}for(let e=o.length-1;e>=s;--e)o[e][0].length>c&&(s=e+1);let d=``,f=``,p=!1;for(let e=0;e<u;++e)d+=o[e][0].slice(c)+`
`;for(let e=u;e<s;++e){let[t,r]=o[e];l+=t.length+r.length+1;let s=r[r.length-1]===`\r`;if(s&&(r=r.slice(0,-1)),r&&t.length<c){let e=`Block scalar lines must not be less indented than their ${i.indent?`explicit indentation indicator`:`first line`}`;n(l-r.length-(s?2:1),`BAD_INDENT`,e),t=``}a===j.BLOCK_LITERAL?(d+=f+t.slice(c)+r,f=`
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
`}let m=r+i.length+t.source.length;return{value:d,type:a,comment:i.comment,range:[r,m,m]}}function cl({offset:e,props:t},n,r){if(t[0].type!==`block-scalar-header`)return r(t[0],`IMPOSSIBLE`,`Block scalar header not found`),null;let{source:i}=t[0],a=i[0],o=0,s=``,c=-1;for(let t=1;t<i.length;++t){let n=i[t];if(!s&&(n===`-`||n===`+`))s=n;else{let r=Number(n);!o&&r?o=r:c===-1&&(c=e+t)}}c!==-1&&r(c,`UNEXPECTED_TOKEN`,`Block scalar header includes extra characters: ${i}`);let l=!1,u=``,d=i.length;for(let e=1;e<t.length;++e){let i=t[e];switch(i.type){case`space`:l=!0;case`newline`:d+=i.source.length;break;case`comment`:n&&!l&&r(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`),d+=i.source.length,u=i.source.substring(1);break;case`error`:r(i,`UNEXPECTED_TOKEN`,i.message),d+=i.source.length;break;default:{r(i,`UNEXPECTED_TOKEN`,`Unexpected token in block scalar header: ${i.type}`);let e=i.source;e&&typeof e==`string`&&(d+=e.length)}}}return{mode:a,indent:o,chomp:s,comment:u,length:d}}function ll(e,t,n){let{offset:r,type:i,source:a,end:o}=e,s,c,l=(e,t,i)=>n(r+e,t,i);switch(i){case`scalar`:s=j.PLAIN,c=ul(a,l);break;case`single-quoted-scalar`:s=j.QUOTE_SINGLE,c=dl(a,l);break;case`double-quoted-scalar`:s=j.QUOTE_DOUBLE,c=tu(a,l);break;default:return n(e,`UNEXPECTED_TOKEN`,`Expected a flow scalar value, but found: ${i}`),{value:``,type:null,comment:``,range:[r,r+a.length,r+a.length]}}let u=r+a.length,d=tl(o,u,t,n);return{value:c,type:s,comment:d.comment,range:[r,u,d.offset]}}function ul(e,t){let n=``;switch(e[0]){case`	`:n=`a tab character`;break;case`,`:n=`flow indicator character ,`;break;case`%`:n=`directive indicator character %`;break;case`|`:case`>`:n=`block scalar indicator ${e[0]}`;break;case`@`:case"`":n=`reserved character ${e[0]}`}return n&&t(0,`BAD_SCALAR_START`,`Plain value cannot start with ${n}`),eu(e)}function dl(e,t){return(e[e.length-1]!==`'`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing 'quote`),eu(e.slice(1,-1)).replace(/''/g,`'`)}function eu(e){let t=/(.*?)\r?\n/sy,n=t.exec(e),r,i;if(!n)return e;try{r=RegExp(`(?<![ 	])[ 	]+$`),i=RegExp(`^[ 	]+|(?<![ 	])[ 	]+$`,`g`)}catch{r=/[ \t]+$/,i=/^[ \t]+|[ \t]+$/g}let a=n[1].replace(r,``),o=` `,s=t.lastIndex;for(;n=t.exec(e);){let e=n[1].replace(i,``);e===``?o===`
`?a+=o:o=`
`:(a+=o+e,o=` `),s=t.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=s,n=c.exec(e),a+o+(n?.[1]??``)}function tu(e,t){let n=``;for(let r=1;r<e.length-1;++r){let i=e[r];if(i!==`\r`||e[r+1]!==`
`){if(i===`
`){let{fold:t,offset:i}=nu(e,r);n+=t,r=i}else if(i===`\\`){let i=e[++r],a=ru[i];if(a)n+=a;else if(i===`
`)for(i=e[r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`\r`&&e[r+1]===`
`)for(i=e[++r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`x`||i===`u`||i===`U`){let a=i===`x`?2:i===`u`?4:8;n+=iu(e,r+1,a,t),r+=a}else{let i=e.substr(r-1,2);t(r-1,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),n+=i}}else if(i===` `||i===`	`){let t=r,a=e[r+1];for(;a===` `||a===`	`;)a=e[++r+1];a!==`
`&&(a!==`\r`||e[r+2]!==`
`)&&(n+=r>t?e.slice(t,r+1):i)}else n+=i}}return(e[e.length-1]!==`"`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing "quote`),n}function nu(e,t){let n=``,r=e[t+1];for(;(r===` `||r===`	`||r===`
`||r===`\r`)&&(r!==`\r`||e[t+2]===`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||=` `,{fold:n,offset:t}}var ru={0:`\0`,a:`\x07`,b:`\b`,e:`\x1B`,f:`\f`,n:`
`,r:`\r`,t:`	`,v:`\v`,N:``,_:`\xA0`,L:`\u2028`,P:`\u2029`," ":` `,'"':`"`,"/":`/`,"\\":`\\`,"	":`	`};function iu(e,t,n,r){let i=e.substr(t,n),a=i.length===n&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;try{return String.fromCodePoint(a)}catch{let i=e.substr(t-2,n+2);return r(t-2,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),i}}function au(e,t,n,r){let{value:i,type:a,comment:o,range:s}=t.type===`block-scalar`?sl(e,t,r):ll(t,e.options.strict,r),c=n?e.directives.tagName(n.source,e=>r(n,`TAG_RESOLVE_FAILED`,e)):null,u,d;u=e.options.stringKeys&&e.atKey?e.schema[l]:c?function(e,t,n,r,i){if(n===`!`)return e[l];let a=[];for(let t of e.tags)if(!t.collection&&t.tag===n){if(t.default&&t.test)a.push(t);else return t}for(let e of a)if(e.test?.test(t))return e;let o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(i(r,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${n}`,n!==`tag:yaml.org,2002:str`),e[l])}(e.schema,i,c,n,r):t.type===`scalar`?ou(e,i,t,r):e.schema[l];try{let a=u.resolve(i,e=>r(n??t,`TAG_RESOLVE_FAILED`,e),e.options);d=g(a)?a:new j(a)}catch(e){let a=e instanceof Error?e.message:String(e);r(n??t,`TAG_RESOLVE_FAILED`,a),d=new j(i)}return d.range=s,d.source=i,a&&(d.type=a),c&&(d.tag=c),u.format&&(d.format=u.format),o&&(d.comment=o),d}function ou({atKey:e,directives:t,schema:n},r,i,a){let o=n.tags.find(t=>(t.default===!0||e&&t.default===`key`)&&t.test?.test(r))||n[l];if(n.compat){let e=n.compat.find(e=>e.default&&e.test?.test(r))??n[l];o.tag!==e.tag&&a(i,`TAG_RESOLVE_FAILED`,`Value may be parsed as either ${t.tagString(o.tag)} or ${t.tagString(e.tag)}`,!0)}return o}var su={composeNode:cu,composeEmptyNode:lu};function cu(e,t,n,r){let i=e.atKey,{spaceBefore:a,comment:o,anchor:s,tag:c}=n,l,u=!0;switch(t.type){case`alias`:l=uu(e,t,r),(s||c)&&r(t,`ALIAS_PROPS`,`An alias node must not specify any properties`);break;case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`block-scalar`:l=au(e,t,c,r),s&&(l.anchor=s.source.substring(1));break;case`block-map`:case`block-seq`:case`flow-collection`:try{l=ol(su,e,t,n,r),s&&(l.anchor=s.source.substring(1))}catch(e){r(t,`RESOURCE_EXHAUSTION`,e instanceof Error?e.message:String(e))}break;default:r(t,`UNEXPECTED_TOKEN`,t.type===`error`?t.message:`Unsupported token (type: ${t.type})`),u=!1}return l??=lu(e,t.offset,void 0,null,n,r),s&&l.anchor===``&&r(s,`BAD_ALIAS`,`Anchor cannot be an empty string`),i&&e.options.stringKeys&&(!g(l)||typeof l.value!=`string`||l.tag&&l.tag!==`tag:yaml.org,2002:str`)&&r(c??t,`NON_STRING_KEY`,`With stringKeys, all keys must be strings`),a&&(l.spaceBefore=!0),o&&(t.type===`scalar`&&t.source===``?l.comment=o:l.commentBefore=o),e.options.keepSourceTokens&&u&&(l.srcToken=t),l}function lu(e,t,n,r,{spaceBefore:i,comment:a,anchor:o,tag:s,end:c},l){let u=au(e,{type:`scalar`,offset:function(e,t,n){if(t){n??=t.length;for(let r=n-1;r>=0;--r){let n=t[r];switch(n.type){case`space`:case`comment`:case`newline`:e-=n.source.length;continue}for(n=t[++r];n?.type===`space`;)e+=n.source.length,n=t[++r];break}}return e}(t,n,r),indent:-1,source:``},s,l);return o&&(u.anchor=o.source.substring(1),u.anchor===``&&l(o,`BAD_ALIAS`,`Anchor cannot be an empty string`)),i&&(u.spaceBefore=!0),a&&(u.comment=a,u.range[2]=c),u}function uu({options:e},{offset:t,source:n,end:r},i){let a=new le(n.substring(1));a.source===``&&i(t,`BAD_ALIAS`,`Alias cannot be an empty string`),a.source.endsWith(`:`)&&i(t+n.length-1,`BAD_ALIAS`,`Alias ending in : is ambiguous`,!0);let o=t+n.length,s=tl(r,o,e.strict,i);return a.range=[t,o,s.offset],s.comment&&(a.comment=s.comment),a}function du(e,t,{offset:n,start:r,value:i,end:a},o){let s=new rc(void 0,Object.assign({_directives:t},e)),c={atKey:!1,atRoot:!0,directives:s.directives,options:s.options,schema:s.schema},l=K(r,{indicator:`doc-start`,next:i??a?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});l.found&&(s.directives.docStart=!0,i&&(i.type===`block-map`||i.type===`block-seq`)&&!l.hasNewline&&o(l.end,`MISSING_CHAR`,`Block collection cannot start on same line with directives-end marker`)),s.contents=i?cu(c,i,l,o):lu(c,l.end,r,null,l,o);let u=s.contents.range[2],d=tl(a,u,!1,o);return d.comment&&(s.comment=d.comment),s.range=[n,u,d.offset],s}function ed(e){if(typeof e==`number`)return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n==`string`?n.length:1)]}function td(e){let t=``,n=!1,r=!1;for(let i=0;i<e.length;++i){let a=e[i];switch(a[0]){case`#`:t+=(t===``?``:r?`

`:`
`)+(a.substring(1)||` `),n=!0,r=!1;break;case`%`:e[i+1]?.[0]!==`#`&&(i+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}var nd=class{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(e,t,n,r)=>{let i=ed(e);r?this.warnings.push(new ac(i,t,n)):this.errors.push(new G(i,t,n))},this.directives=new O({version:e.version||`1.2`}),this.options=e}decorate(e,t){let{comment:n,afterEmptyLine:r}=td(this.prelude);if(n){let i=e.contents;if(t)e.comment=e.comment?`${e.comment}
${n}`:n;else if(r||e.directives.docStart||!i)e.commentBefore=n;else if(v(i)&&!i.flow&&i.items.length>0){let e=i.items[0];h(e)&&(e=e.key);let t=e.commentBefore;e.commentBefore=t?`${n}
${t}`:n}else{let e=i.commentBefore;i.commentBefore=e?`${n}
${e}`:n}}if(t){for(let t=0;t<this.errors.length;++t)e.errors.push(this.errors[t]);for(let t=0;t<this.warnings.length;++t)e.warnings.push(this.warnings[t])}else e.errors=this.errors,e.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:td(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,n=-1){for(let t of e)yield*this.next(t);yield*this.end(t,n)}*next(e){switch(e.type){case`directive`:this.directives.add(e.source,(t,n,r)=>{let i=ed(e);i[0]+=t,this.onError(i,`BAD_DIRECTIVE`,n,r)}),this.prelude.push(e.source),this.atDirectives=!0;break;case`document`:{let t=du(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,`MISSING_CHAR`,`Missing directives-end/doc-start indicator line`),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case`byte-order-mark`:case`space`:break;case`comment`:case`newline`:this.prelude.push(e.source);break;case`error`:{let t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,n=new G(ed(e),`UNEXPECTED_TOKEN`,t);this.atDirectives||!this.doc?this.errors.push(n):this.doc.errors.push(n);break}case`doc-end`:{if(!this.doc){this.errors.push(new G(ed(e),`UNEXPECTED_TOKEN`,`Unexpected doc-end without preceding document`));break}this.doc.directives.docEnd=!0;let t=tl(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let e=this.doc.comment;this.doc.comment=e?`${e}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new G(ed(e),`UNEXPECTED_TOKEN`,`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){let e=new rc(void 0,Object.assign({_directives:this.directives},this.options));this.atDirectives&&this.onError(t,`MISSING_CHAR`,`Missing directives-end indicator line`),e.range=[0,t,t],this.decorate(e,!1),yield e}}};function rd(e,t=!0,n){if(e){let r=(e,t,r)=>{let i=typeof e==`number`?e:Array.isArray(e)?e[0]:e.offset;if(n)n(i,t,r);else throw new G([i,i+1],t,r)};switch(e.type){case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return ll(e,t,r);case`block-scalar`:return sl({options:{strict:t}},e,r)}}return null}function id(e,t){let{implicitKey:n=!1,indent:r,inFlow:i=!1,offset:a=-1,type:o=`PLAIN`}=t,s=sn({type:o,value:e},{implicitKey:n,indent:r>0?` `.repeat(r):``,inFlow:i,options:{blockQuote:!0,lineWidth:-1}}),c=t.end??[{type:`newline`,offset:-1,indent:r,source:`
`}];switch(s[0]){case`|`:case`>`:{let e=s.indexOf(`
`),t=s.substring(0,e),n=s.substring(e+1)+`
`,i=[{type:`block-scalar-header`,offset:a,indent:r,source:t}];return sd(i,c)||i.push({type:`newline`,offset:-1,indent:r,source:`
`}),{type:`block-scalar`,offset:a,indent:r,props:i,source:n}}case`"`:return{type:`double-quoted-scalar`,offset:a,indent:r,source:s,end:c};case`'`:return{type:`single-quoted-scalar`,offset:a,indent:r,source:s,end:c};default:return{type:`scalar`,offset:a,indent:r,source:s,end:c}}}function ad(e,t,n={}){let{afterKey:r=!1,implicitKey:i=!1,inFlow:a=!1,type:o}=n,s=`indent`in e?e.indent:null;if(r&&typeof s==`number`&&(s+=2),!o)switch(e.type){case`single-quoted-scalar`:o=`QUOTE_SINGLE`;break;case`double-quoted-scalar`:o=`QUOTE_DOUBLE`;break;case`block-scalar`:{let t=e.props[0];if(t.type!==`block-scalar-header`)throw Error(`Invalid block scalar header`);o=t.source[0]===`>`?`BLOCK_FOLDED`:`BLOCK_LITERAL`;break}default:o=`PLAIN`}let c=sn({type:o,value:t},{implicitKey:i||s===null,indent:s!==null&&s>0?` `.repeat(s):``,inFlow:a,options:{blockQuote:!0,lineWidth:-1}});switch(c[0]){case`|`:case`>`:od(e,c);break;case`"`:cd(e,c,`double-quoted-scalar`);break;case`'`:cd(e,c,`single-quoted-scalar`);break;default:cd(e,c,`scalar`)}}function od(e,t){let n=t.indexOf(`
`),r=t.substring(0,n),i=t.substring(n+1)+`
`;if(e.type===`block-scalar`){let t=e.props[0];if(t.type!==`block-scalar-header`)throw Error(`Invalid block scalar header`);t.source=r,e.source=i}else{let{offset:t}=e,n=`indent`in e?e.indent:-1,a=[{type:`block-scalar-header`,offset:t,indent:n,source:r}];sd(a,`end`in e?e.end:void 0)||a.push({type:`newline`,offset:-1,indent:n,source:`
`});for(let t of Object.keys(e))t!==`type`&&t!==`offset`&&delete e[t];Object.assign(e,{type:`block-scalar`,indent:n,props:a,source:i})}}function sd(e,t){if(t)for(let n of t)switch(n.type){case`space`:case`comment`:e.push(n);break;case`newline`:return e.push(n),!0}return!1}function cd(e,t,n){switch(e.type){case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:e.type=n,e.source=t;break;case`block-scalar`:{let r=e.props.slice(1),i=t.length;e.props[0].type===`block-scalar-header`&&(i-=e.props[0].source.length);for(let e of r)e.offset+=i;delete e.props,Object.assign(e,{type:n,source:t,end:r});break}case`block-map`:case`block-seq`:{let r={type:`newline`,offset:e.offset+t.length,indent:e.indent,source:`
`};delete e.items,Object.assign(e,{type:n,source:t,end:[r]});break}default:{let r=`indent`in e?e.indent:-1,i=`end`in e&&Array.isArray(e.end)?e.end.filter(e=>e.type===`space`||e.type===`comment`||e.type===`newline`):[];for(let t of Object.keys(e))t!==`type`&&t!==`offset`&&delete e[t];Object.assign(e,{type:n,indent:r,source:t,end:i})}}}var ld=e=>`type`in e?ud(e):dd(e);function ud(e){switch(e.type){case`block-scalar`:{let t=``;for(let n of e.props)t+=ud(n);return t+e.source}case`block-map`:case`block-seq`:{let t=``;for(let n of e.items)t+=dd(n);return t}case`flow-collection`:{let t=e.start.source;for(let n of e.items)t+=dd(n);for(let n of e.end)t+=n.source;return t}case`document`:{let t=dd(e);if(e.end)for(let n of e.end)t+=n.source;return t}default:{let t=e.source;if(`end`in e&&e.end)for(let n of e.end)t+=n.source;return t}}}function dd({start:e,key:t,sep:n,value:r}){let i=``;for(let t of e)i+=t.source;if(t&&(i+=ud(t)),n)for(let e of n)i+=e.source;return r&&(i+=ud(r)),i}var ef=Symbol(`break visit`),tf=Symbol(`skip children`),nf=Symbol(`remove item`);function q(e,t){`type`in e&&e.type===`document`&&(e={start:e.start,value:e.value}),rf(Object.freeze([]),e,t)}q.BREAK=ef,q.SKIP=tf,q.REMOVE=nf,q.itemAtPath=(e,t)=>{let n=e;for(let[e,r]of t){let t=n?.[e];if(t&&`items`in t)n=t.items[r];else return}return n},q.parentCollection=(e,t)=>{let n=q.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],i=n?.[r];if(i&&`items`in i)return i;throw Error(`Parent collection not found`)};function rf(e,t,n){let r=n(t,e);if(typeof r==`symbol`)return r;for(let i of[`key`,`value`]){let a=t[i];if(a&&`items`in a){for(let t=0;t<a.items.length;++t){let r=rf(Object.freeze(e.concat([[i,t]])),a.items[t],n);if(typeof r==`number`)t=r-1;else if(r===ef)return ef;else r===nf&&(a.items.splice(t,1),--t)}typeof r==`function`&&i===`key`&&(r=r(t,e))}}return typeof r==`function`?r(t,e):r}var af=e({BOM:()=>`﻿`,DOCUMENT:()=>``,FLOW_END:()=>``,SCALAR:()=>``,createScalarToken:()=>id,isCollection:()=>of,isScalar:()=>sf,prettyToken:()=>cf,resolveAsScalar:()=>rd,setScalarValue:()=>ad,stringify:()=>ld,tokenType:()=>lf,visit:()=>q}),of=e=>!!e&&`items`in e,sf=e=>!!e&&(e.type===`scalar`||e.type===`single-quoted-scalar`||e.type===`double-quoted-scalar`||e.type===`block-scalar`);function cf(e){switch(e){case`﻿`:return`<BOM>`;case``:return`<DOC>`;case``:return`<FLOW_END>`;case``:return`<SCALAR>`;default:return JSON.stringify(e)}}function lf(e){switch(e){case`﻿`:return`byte-order-mark`;case``:return`doc-mode`;case``:return`flow-error-end`;case``:return`scalar`;case`---`:return`doc-start`;case`...`:return`doc-end`;case``:case`
`:case`\r
`:return`newline`;case`-`:return`seq-item-ind`;case`?`:return`explicit-key-ind`;case`:`:return`map-value-ind`;case`{`:return`flow-map-start`;case`}`:return`flow-map-end`;case`[`:return`flow-seq-start`;case`]`:return`flow-seq-end`;case`,`:return`comma`}switch(e[0]){case` `:case`	`:return`space`;case`#`:return`comment`;case`%`:return`directive-line`;case`*`:return`alias`;case`&`:return`anchor`;case`!`:return`tag`;case`'`:return`single-quoted-scalar`;case`"`:return`double-quoted-scalar`;case`|`:case`>`:return`block-scalar-header`}return null}function J(e){switch(e){case void 0:case` `:case`
`:case`\r`:case`	`:return!0;default:return!1}}var uf=new Set(`0123456789ABCDEFabcdef`),df=new Set(`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()`),ep=new Set(`,[]{}`),tp=new Set(` ,[]{}
\r	`),np=e=>!e||tp.has(e),rp=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer=``,this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!=`string`)throw TypeError(`source is not a string`);this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let n=this.next??`stream`;for(;n&&(t||this.hasChars(1));)n=yield*this.parseNext(n)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===` `||t===`	`;)t=this.buffer[++e];return!t||t===`#`||t===`
`||t===`\r`&&this.buffer[e+1]===`
`}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let n=0;for(;t===` `;)t=this.buffer[++n+e];if(t===`\r`){let t=this.buffer[n+e+1];if(t===`
`||!t&&!this.atEnd)return e+n+1}return t===`
`||n>=this.indentNext||!t&&!this.atEnd?e+n:-1}if(t===`-`||t===`.`){let t=this.buffer.substr(e,3);if((t===`---`||t===`...`)&&J(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!=`number`||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]===`\r`&&--e,this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case`stream`:return yield*this.parseStream();case`line-start`:return yield*this.parseLineStart();case`block-start`:return yield*this.parseBlockStart();case`doc`:return yield*this.parseDocument();case`flow`:return yield*this.parseFlowCollection();case`quoted-scalar`:return yield*this.parseQuotedScalar();case`block-scalar`:return yield*this.parseBlockScalar();case`plain-scalar`:return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext(`stream`);if(e[0]===`﻿`&&(yield*this.pushCount(1),e=e.substring(1)),e[0]===`%`){let t=e.length,n=e.indexOf(`#`);for(;n!==-1;){let r=e[n-1];if(r===` `||r===`	`){t=n-1;break}n=e.indexOf(`#`,n+1)}for(;;){let n=e[t-1];if(n===` `||n===`	`)--t;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-r),this.pushNewline(),`stream`}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),`stream`}return yield``,yield*this.parseLineStart()}*parseLineStart(){let e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext(`line-start`);if(e===`-`||e===`.`){if(!this.atEnd&&!this.hasChars(4))return this.setNext(`line-start`);let e=this.peek(3);if((e===`---`||e===`...`)&&J(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,e===`---`?`doc`:`stream`}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!J(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext(`block-start`);if((e===`-`||e===`?`||e===`:`)&&J(t)){let e=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=e,`block-start`}return`doc`}*parseDocument(){yield*this.pushSpaces(!0);let e=this.getLine();if(e===null)return this.setNext(`doc`);let t=yield*this.pushIndicators();switch(e[t]){case`#`:yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),`doc`;case`*`:return yield*this.pushUntil(np),`doc`;case`"`:case`'`:return yield*this.parseQuotedScalar();case`|`:case`>`:return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,n=-1;do(e=yield*this.pushNewline())>0?(t=yield*this.pushSpaces(!1),this.indentValue=n=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);let r=this.getLine();if(r===null)return this.setNext(`flow`);if((n!==-1&&n<this.indentNext&&r[0]!==`#`||n===0&&(r.startsWith(`---`)||r.startsWith(`...`))&&J(r[3]))&&(n!==this.indentNext-1||this.flowLevel!==1||r[0]!==`]`&&r[0]!==`}`))return this.flowLevel=0,yield``,yield*this.parseLineStart();let i=0;for(;r[i]===`,`;)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return`flow`;case`#`:return yield*this.pushCount(r.length-i),`flow`;case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),this.flowKey=!0,--this.flowLevel,this.flowLevel?`flow`:`doc`;case`*`:return yield*this.pushUntil(np),`flow`;case`"`:case`'`:return this.flowKey=!0,yield*this.parseQuotedScalar();case`:`:{let e=this.charAt(1);if(this.flowKey||J(e)||e===`,`)return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),`flow`}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let e=this.charAt(0),t=this.buffer.indexOf(e,this.pos+1);if(e===`'`)for(;t!==-1&&this.buffer[t+1]===`'`;)t=this.buffer.indexOf(`'`,t+2);else for(;t!==-1;){let e=0;for(;this.buffer[t-1-e]===`\\`;)e+=1;if(e%2==0)break;t=this.buffer.indexOf(`"`,t+1)}let n=this.buffer.substring(0,t),r=n.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let e=this.continueScalar(r+1);if(e===-1)break;r=n.indexOf(`
`,e)}r!==-1&&(t=r-(n[r-1]===`\r`?2:1))}if(t===-1){if(!this.atEnd)return this.setNext(`quoted-scalar`);t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?`flow`:`doc`}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){let t=this.buffer[++e];if(t===`+`)this.blockScalarKeep=!0;else if(t>`0`&&t<=`9`)this.blockScalarIndent=Number(t)-1;else if(t!==`-`)break}return yield*this.pushUntil(e=>J(e)||e===`#`)}*parseBlockScalar(){let e=this.pos-1,t=0,n;e:for(let r=this.pos;n=this.buffer[r];++r)switch(n){case` `:t+=1;break;case`
`:e=r,t=0;break;case`\r`:{let e=this.buffer[r+1];if(!e&&!this.atEnd)return this.setNext(`block-scalar`);if(e===`
`)break}default:break e}if(!n&&!this.atEnd)return this.setNext(`block-scalar`);if(t>=this.indentNext){this.indentNext=this.blockScalarIndent===-1?t:this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let t=this.continueScalar(e+1);if(t===-1)break;e=this.buffer.indexOf(`
`,t)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext(`block-scalar`);e=this.buffer.length}}let r=e+1;for(n=this.buffer[r];n===` `;)n=this.buffer[++r];if(n===`	`){for(;n===`	`||n===` `||n===`\r`||n===`
`;)n=this.buffer[++r];e=r-1}else if(!this.blockScalarKeep)do{let n=e-1,r=this.buffer[n];r===`\r`&&(r=this.buffer[--n]);let i=n;for(;r===` `;)r=this.buffer[--n];if(r===`
`&&n>=this.pos&&n+1+t>i)e=n;else break}while(1);return yield``,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let e=this.flowLevel>0,t=this.pos-1,n=this.pos-1,r;for(;r=this.buffer[++n];)if(r===`:`){let r=this.buffer[n+1];if(J(r)||e&&ep.has(r))break;t=n}else if(J(r)){let i=this.buffer[n+1];if(r===`\r`&&(i===`
`?(n+=1,r=`
`,i=this.buffer[n+1]):t=n),i===`#`||e&&ep.has(i))break;if(r===`
`){let e=this.continueScalar(n+1);if(e===-1)break;n=Math.max(n,e-2)}}else{if(e&&ep.has(r))break;t=n}return!r&&!this.atEnd?this.setNext(`plain-scalar`):(yield``,yield*this.pushToIndex(t+1,!0),e?`flow`:`doc`)}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){let n=this.buffer.slice(this.pos,e);return n?(yield n,this.pos+=n.length,n.length):(t&&(yield``),0)}*pushIndicators(){let e=0;for(;;){switch(this.charAt(0)){case`!`:e+=yield*this.pushTag(),e+=yield*this.pushSpaces(!0);continue;case`&`:e+=yield*this.pushUntil(np),e+=yield*this.pushSpaces(!0);continue;case`-`:case`?`:case`:`:{let t=this.flowLevel>0,n=this.charAt(1);if(J(n)||t&&ep.has(n)){t?this.flowKey&&=!1:this.indentNext=this.indentValue+1,e+=yield*this.pushCount(1),e+=yield*this.pushSpaces(!0);continue}}}break}return e}*pushTag(){if(this.charAt(1)===`<`){let e=this.pos+2,t=this.buffer[e];for(;!J(t)&&t!==`>`;)t=this.buffer[++e];return yield*this.pushToIndex(t===`>`?e+1:e,!1)}{let e=this.pos+1,t=this.buffer[e];for(;t;)if(df.has(t))t=this.buffer[++e];else if(t===`%`&&uf.has(this.buffer[e+1])&&uf.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){let e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e===`\r`&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,n;do n=this.buffer[++t];while(n===` `||e&&n===`	`);let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(e){let t=this.pos,n=this.buffer[t];for(;!e(n);)n=this.buffer[++t];return yield*this.pushToIndex(t,!1)}},ip=class{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,n=this.lineStarts.length;for(;t<n;){let r=t+n>>1;this.lineStarts[r]<e?t=r+1:n=r}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};let r=this.lineStarts[t-1];return{line:t,col:e-r+1}}}};function Y(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function ap(e){for(let t=0;t<e.length;++t)switch(e[t].type){case`space`:case`comment`:case`newline`:break;default:return t}return-1}function op(e){switch(e?.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`flow-collection`:return!0;default:return!1}}function sp(e){switch(e.type){case`document`:return e.start;case`block-map`:{let t=e.items[e.items.length-1];return t.sep??t.start}case`block-seq`:return e.items[e.items.length-1].start;default:return[]}}function X(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case`doc-start`:case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:case`newline`:break e}for(;e[++t]?.type===`space`;);return e.splice(t,e.length)}function cp(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function lp(e){if(e.start.type===`flow-seq-start`)for(let t of e.items)t.sep&&!t.value&&!Y(t.start,`explicit-key-ind`)&&!Y(t.sep,`map-value-ind`)&&(t.key&&(t.value=t.key),delete t.key,op(t.value)?t.value.end?cp(t.value.end,t.sep):t.value.end=t.sep:cp(t.start,t.sep),delete t.sep)}var up=class{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source=``,this.type=``,this.lexer=new rp,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let n of this.lexer.lex(e,t))yield*this.next(n);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}let t=lf(e);if(!t){let t=`Not a YAML token: ${e}`;yield*this.pop({type:`error`,offset:this.offset,message:t,source:e}),this.offset+=e.length}else if(t===`scalar`)this.atNewLine=!1,this.atScalar=!0,this.type=`scalar`;else{switch(this.type=t,yield*this.step(),t){case`newline`:this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case`space`:this.atNewLine&&e[0]===` `&&(this.indent+=e.length);break;case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:this.atNewLine&&(this.indent+=e.length);break;case`doc-mode`:case`flow-error-end`:return;default:this.atNewLine=!1}this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let e=this.peek(1);if(this.type===`doc-end`&&e?.type!==`doc-end`){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:`doc-end`,offset:this.offset,source:this.source})}else{if(!e)return yield*this.stream();switch(e.type){case`document`:return yield*this.document(e);case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return yield*this.scalar(e);case`block-scalar`:return yield*this.blockScalar(e);case`block-map`:return yield*this.blockMap(e);case`block-seq`:return yield*this.blockSequence(e);case`flow-collection`:return yield*this.flowCollection(e);case`doc-end`:return yield*this.documentEnd(e)}yield*this.pop()}}peek(e){return this.stack[this.stack.length-e]}*pop(e){let t=e??this.stack.pop();if(!t)yield{type:`error`,offset:this.offset,source:``,message:`Tried to pop an empty stack`};else if(this.stack.length===0)yield t;else{let e=this.peek(1);switch(t.type===`block-scalar`?t.indent=`indent`in e?e.indent:0:t.type===`flow-collection`&&e.type===`document`&&(t.indent=0),t.type===`flow-collection`&&lp(t),e.type){case`document`:e.value=t;break;case`block-scalar`:e.props.push(t);break;case`block-map`:{let n=e.items[e.items.length-1];if(n.value){e.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}if(n.sep)n.value=t;else{Object.assign(n,{key:t,sep:[]}),this.onKeyLine=!n.explicitKey;return}break}case`block-seq`:{let n=e.items[e.items.length-1];n.value?e.items.push({start:[],value:t}):n.value=t;break}case`flow-collection`:{let n=e.items[e.items.length-1];!n||n.value?e.items.push({start:[],key:t,sep:[]}):n.sep?n.value=t:Object.assign(n,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((e.type===`document`||e.type===`block-map`||e.type===`block-seq`)&&(t.type===`block-map`||t.type===`block-seq`)){let n=t.items[t.items.length-1];n&&!n.sep&&!n.value&&n.start.length>0&&ap(n.start)===-1&&(t.indent===0||n.start.every(e=>e.type!==`comment`||e.indent<t.indent))&&(e.type===`document`?e.end=n.start:e.items.push({start:n.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case`directive-line`:yield{type:`directive`,offset:this.offset,source:this.source};return;case`byte-order-mark`:case`space`:case`comment`:case`newline`:yield this.sourceToken;return;case`doc-mode`:case`doc-start`:{let e={type:`document`,offset:this.offset,start:[]};this.type===`doc-start`&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case`doc-start`:ap(e.start)===-1?e.start.push(this.sourceToken):(yield*this.pop(),yield*this.step());return;case`anchor`:case`tag`:case`space`:case`comment`:case`newline`:e.start.push(this.sourceToken);return}let t=this.startBlockValue(e);t?this.stack.push(t):yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type===`map-value-ind`){let t=X(sp(this.peek(2))),n;e.end?(n=e.end,n.push(this.sourceToken),delete e.end):n=[this.sourceToken];let r={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:t,key:e,sep:n}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=r}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case`space`:case`comment`:case`newline`:e.props.push(this.sourceToken);return;case`scalar`:if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(this.onKeyLine=!1,t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){cp(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){let n=!this.onKeyLine&&this.indent===e.indent,r=n&&(t.sep||t.explicitKey)&&this.type!==`seq-item-ind`,i=[];if(r&&t.sep&&!t.value){let n=[];for(let r=0;r<t.sep.length;++r){let i=t.sep[r];switch(i.type){case`newline`:n.push(r);break;case`space`:break;case`comment`:i.indent>e.indent&&(n.length=0);break;default:n.length=0}}n.length>=2&&(i=t.sep.splice(n[1]))}switch(this.type){case`anchor`:case`tag`:r||t.value?(i.push(this.sourceToken),e.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`explicit-key-ind`:!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),e.items.push({start:i,explicitKey:!0})):this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case`map-value-ind`:if(t.explicitKey){if(!t.sep){if(Y(t.start,`newline`))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let e=X(t.start);this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:null,sep:[this.sourceToken]}]})}}else if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(Y(t.sep,`map-value-ind`))this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(op(t.key)&&!Y(t.sep,`newline`)){let e=X(t.start),n=t.key,r=t.sep;r.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:n,sep:r}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken)}else t.sep?t.value||r?e.items.push({start:i,key:null,sep:[this.sourceToken]}):Y(t.sep,`map-value-ind`)?this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);r||t.value?(e.items.push({start:i,key:n,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(n):(Object.assign(t,{key:n,sep:[]}),this.onKeyLine=!0);return}default:{let r=this.startBlockValue(e);if(r){if(r.type===`block-seq`){if(!t.explicitKey&&t.sep&&!Y(t.sep,`newline`)){yield*this.pop({type:`error`,offset:this.offset,message:`Unexpected block-seq-ind on same line with key`,source:this.source});return}}else n&&e.items.push({start:i});this.stack.push(r);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){cp(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case`anchor`:case`tag`:if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case`seq-item-ind`:if(this.indent!==e.indent)break;t.value||Y(t.start,`seq-item-ind`)?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){let t=this.startBlockValue(e);if(t){this.stack.push(t);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){let t=e.items[e.items.length-1];if(this.type===`flow-error-end`){let e;do yield*this.pop(),e=this.peek(1);while(e?.type===`flow-collection`)}else if(e.end.length===0){switch(this.type){case`comma`:case`explicit-key-ind`:!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case`map-value-ind`:!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case`space`:case`comment`:case`newline`:case`anchor`:case`tag`:!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:n,sep:[]}):t.sep?this.stack.push(n):Object.assign(t,{key:n,sep:[]});return}case`flow-map-end`:case`flow-seq-end`:e.end.push(this.sourceToken);return}let n=this.startBlockValue(e);n?this.stack.push(n):(yield*this.pop(),yield*this.step())}else{let t=this.peek(2);if(t.type===`block-map`&&(this.type===`map-value-ind`&&t.indent===e.indent||this.type===`newline`&&!t.items[t.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type===`map-value-ind`&&t.type!==`flow-collection`){let n=X(sp(t));lp(e);let r=e.end.splice(1,e.end.length);r.push(this.sourceToken);let i={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:n,key:e,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return this.flowScalar(this.type);case`block-scalar-header`:return{type:`block-scalar`,offset:this.offset,indent:this.indent,props:[this.sourceToken],source:``};case`flow-map-start`:case`flow-seq-start`:return{type:`flow-collection`,offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case`seq-item-ind`:return{type:`block-seq`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case`explicit-key-ind`:{this.onKeyLine=!0;let t=X(sp(e));return t.push(this.sourceToken),{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,explicitKey:!0}]}}case`map-value-ind`:{this.onKeyLine=!0;let t=X(sp(e));return{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!==`comment`||this.indent<=t?!1:e.every(e=>e.type===`newline`||e.type===`space`)}*documentEnd(e){this.type!==`doc-mode`&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case`comma`:case`doc-start`:case`doc-end`:case`flow-seq-end`:case`flow-map-end`:case`map-value-ind`:yield*this.pop(),yield*this.step();break;case`newline`:this.onKeyLine=!1;default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop())}}};function dp(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new ip||null,prettyErrors:t}}function em(e,t={}){let{lineCounter:n,prettyErrors:r}=dp(t),i=new up(n?.addNewLine),a=new nd(t),o=Array.from(a.compose(i.parse(e)));if(r&&n)for(let t of o)t.errors.forEach(oc(e,n)),t.warnings.forEach(oc(e,n));return o.length>0?o:Object.assign([],{empty:!0},a.streamInfo())}function tm(e,t={}){let{lineCounter:n,prettyErrors:r}=dp(t),i=new up(n?.addNewLine),a=new nd(t),o=null;for(let t of a.compose(i.parse(e),!0,e.length))if(!o)o=t;else if(o.options.logLevel!==`silent`){o.errors.push(new G(t.range.slice(0,2),`MULTIPLE_DOCS`,`Source contains multiple documents; please use YAML.parseAllDocuments()`));break}return r&&n&&(o.errors.forEach(oc(e,n)),o.warnings.forEach(oc(e,n))),o}function nm(e,t,n){let r;typeof t==`function`?r=t:n===void 0&&t&&typeof t==`object`&&(n=t);let i=tm(e,n);if(!i)return null;if(i.warnings.forEach(e=>dn(i.options.logLevel,e)),i.errors.length>0){if(i.options.logLevel!==`silent`)throw i.errors[0];i.errors=[]}return i.toJS(Object.assign({reviver:r},n))}function rm(e,t,n){let r=null;if(typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t),typeof n==`string`&&(n=n.length),typeof n==`number`){let e=Math.round(n);n=e<1?void 0:e>8?{indent:8}:{indent:e}}if(e===void 0){let{keepUndefined:e}=n??t??{};if(!e)return}return p(e)&&!r?e.toString(n):new rc(e,r,n).toString(n)}var im=e({Alias:()=>le,CST:()=>af,Composer:()=>nd,Document:()=>rc,Lexer:()=>rp,LineCounter:()=>ip,Pair:()=>L,Parser:()=>up,Scalar:()=>j,Schema:()=>nc,YAMLError:()=>ic,YAMLMap:()=>z,YAMLParseError:()=>G,YAMLSeq:()=>V,YAMLWarning:()=>ac,isAlias:()=>f,isCollection:()=>v,isDocument:()=>p,isMap:()=>m,isNode:()=>y,isPair:()=>h,isScalar:()=>g,isSeq:()=>_,parse:()=>nm,parseAllDocuments:()=>em,parseDocument:()=>tm,stringify:()=>rm,visit:()=>w,visitAsync:()=>E});function am(e){return[...e].sort((e,t)=>(e.order??99)-(t.order??99)).map(({lessons:e,...t})=>({...t,lessons:(e??[]).map(e=>({id:e.id,title:e.title,method:e.method,question:e.question,duration:e.duration,skills:e.skills??[],exerciseIds:(e.apply??[]).map(e=>e.id)}))}))}function om(e){return[...e].sort((e,t)=>(e.order??99)-(t.order??99)).map(({steps:e,...t})=>({...t,stepIds:(e??[]).map(e=>e.id)}))}function sm({daily:e,weekly:t},n=new Date){let r=function(e){let t=Date.UTC(e.getUTCFullYear(),0,0);return Math.floor((e.getTime()-t)/864e5)}(n),i=Math.floor(r/7);return{date:n.toISOString().slice(0,10),week:`${n.getUTCFullYear()}-S${String(i).padStart(2,`0`)}`,daily:e.length?e[r%e.length]:null,weekly:t.length?t[i%t.length]:null}}var cm=`demo@humancode.app`,lm=`humancode`,um=`Inês Demo`,dm={onboarded:!0,area:`Sociologia`,role:`Investigador/a`,experience:`none`,mathComfort:2,interests:[`texto`,`inqueritos`],goal:`Analisar respostas abertas de um inquérito sobre habitação`,diagnosticScore:2,recommendedStart:`pensamento-computacional`,level:`Iniciação`};function eh(e=new Date().toISOString()){let t=[],n=(n,r)=>{for(let e of r)t.push({kind:`exercise`,key:`pensamento-computacional/${n}/${e}`,data:{passed:!0}});t.push({kind:`lesson`,key:`pensamento-computacional/${n}`,data:{status:`completed`,completedAt:e}})};n(`o-que-e-programar`,[`quiz-programar`,`primeiro-print`]),n(`pensar-como-programador`,[`decompor`,`ordem-passos`]),t.push({kind:`reflection`,key:`pensamento-computacional/o-que-e-programar`,data:{text:`Programar obriga-me a tornar explícitas decisões que normalmente ficam implícitas na minha análise.`}}),t.push({kind:`lesson`,key:`pensamento-computacional/algoritmos`,data:{status:`started`}});let r=S(new Date(e));return[35,20,45,30,0,15,40].forEach((e,n)=>{e&&t.push({kind:`day`,key:ii(r,-1-(n>3?n+1:n)),data:{xp:e,lessons:Math.ceil(e/20),perfect:+(e>30),correct:e/2,practice:1,code:0,combo:6,claimed:[]}})}),t.push({kind:`game`,key:`state`,data:{gems:140,freezes:1,goal:30,course:`pensamento-computacional`}}),t.push({kind:`srs`,key:`pensamento-computacional/o-que-e-programar`,data:{items:{m2:{b:0,d:r},m3:{b:1,d:r},m4:{b:1,d:r}}}}),t}var th=`

---
_Tutor em modo offline: respostas baseadas em regras. Configura \`ANTHROPIC_API_KEY\` no servidor para ativar o tutor de IA completo._`,nh=[{keys:[`variável`,`variavel`,`variáveis`],text:'Uma **variável** é um nome que guarda um valor — como a etiqueta numa caixa de arquivo. `regiao = "Lisboa"` cria a etiqueta `regiao` e guarda lá o texto "Lisboa". Atenção: em programação, "variável" é um contentor; em estatística, é uma característica medida nos casos. As duas ideias cruzam-se quando cada coluna de um inquérito é guardada numa variável.'},{keys:[`lista`,`listas`],text:'Uma **lista** é uma sequência ordenada de valores: `respostas = ["sim", "não", "sim"]`. Pensa nela como uma coluna de uma folha de cálculo ou uma pasta de documentos numerados — a contagem começa em 0.'},{keys:[`dicionário`,`dicionario`,`dict`],text:'Um **dicionário** associa chaves a valores: `codigos = {"renda": "Custo", "bairro": "Comunidade"}`. É muito parecido com um livro de códigos (codebook) em análise qualitativa: a cada termo corresponde uma categoria.'},{keys:[`ciclo`,`for`,`loop`,`repetir`],text:'Um **ciclo `for`** repete instruções para cada elemento de uma coleção: `for resposta in respostas:` lê "para cada resposta na lista de respostas…". É o equivalente a percorrer, uma a uma, as fichas de um arquivo aplicando o mesmo procedimento.'},{keys:[`if`,`condição`,`condicao`,`condições`],text:"Uma **condição (`if`)** executa instruções apenas quando algo é verdadeiro: `if idade >= 65:`. É como um critério de inclusão num estudo: só os casos que o satisfazem entram nesta parte da análise."},{keys:[`função`,`funcao`,`funções`,`def`],text:"Uma **função** é um procedimento com nome que podes reutilizar: `def limpar(texto): ...`. Corresponde a um protocolo metodológico explícito — escrito uma vez, aplicado de forma consistente a todos os casos."},{keys:[`string`,`texto`,`str`],text:"Um **texto (string)** é uma sequência de caracteres entre aspas. Tem métodos úteis para investigação: `.lower()` (minúsculas), `.split()` (dividir em palavras), `.replace()`, `.count()`."},{keys:[`csv`],text:"Um ficheiro **CSV** é uma tabela em texto simples: cada linha é um caso e as colunas estão separadas por vírgulas. Em Python, `csv.DictReader` lê cada linha como um dicionário em que as chaves são os nomes das colunas."},{keys:[`counter`,`contar`,`frequência`,`frequencia`],text:"`collections.Counter` conta ocorrências: `Counter(palavras).most_common(10)` devolve as dez palavras mais frequentes. Lembra-te: frequência é um indício, não uma interpretação."},{keys:[`algoritmo`],text:`Um **algoritmo** é uma sequência finita e precisa de instruções para resolver um problema. Um protocolo de codificação de entrevistas, se for suficientemente explícito, já é um algoritmo.`}],rh={python:`Python`,javascript:`JavaScript`,sql:`SQL`,xml:`XML`,xpath:`XPath`};function ih(e,t=`python`){let n=e.trim();if(!n)return null;if(t===`sql`)return function(e){let t=e.toUpperCase();return e.startsWith(`--`)?`Comentário: uma nota para humanos, ignorada pela base de dados.`:t.startsWith(`SELECT`)?`Escolhe as colunas a mostrar (${e.slice(6).replace(/;$/,``).trim()||`…`}). \`*\` significa todas.`:t.startsWith(`FROM`)?`Indica a tabela de onde vêm os registos: \`${e.slice(4).replace(/;$/,``).trim()}\`.`:/^(LEFT |INNER )?JOIN/.test(t)?`Junta outra tabela, emparelhando registos relacionados — como cruzar duas fichas de arquivo pelo mesmo número.`:t.startsWith(`ON`)?`Condição do cruzamento: que colunas devem coincidir entre as duas tabelas.`:t.startsWith(`WHERE`)?`Filtra: só ficam os registos em que \`${e.slice(5).replace(/;$/,``).trim()}\` é verdadeiro.`:t.startsWith(`GROUP BY`)?`Agrupa os registos com o mesmo valor, para contar ou somar por grupo (por exemplo, cartas por língua).`:t.startsWith(`HAVING`)?"Filtra os grupos depois de agregados (o `WHERE` dos grupos).":t.startsWith(`ORDER BY`)?`Ordena o resultado${/DESC/.test(t)?` por ordem decrescente`:``}.`:t.startsWith(`LIMIT`)?`Mostra apenas as primeiras linhas do resultado.`:/^(CREATE|INSERT|UPDATE|DELETE)/.test(t)?`Altera a estrutura ou o conteúdo da base de dados (aqui, numa cópia temporária).`:`Continua a instrução anterior.`}(n);if(t===`javascript`)return function(e){if(e.startsWith(`//`))return`Comentário: uma nota para humanos, ignorada pelo JavaScript.`;let t=e.match(/^(const|let|var)\s+(\w+)\s*=\s*(.+?);?$/);return t?`Cria a variável \`${t[2]}\`${t[1]===`const`?` (constante: não muda de valor)`:``} com o valor \`${t[3]}\`.`:/^function (\w+)/.test(e)?`Define a função \`${e.match(/^function (\w+)/)[1]}\`; o bloco entre chavetas é o procedimento.`:/^for\s*\(\s*(const|let)\s+(\w+)\s+of\s+(.+)\)/.test(e)?(t=e.match(/^for\s*\(\s*(const|let)\s+(\w+)\s+of\s+(.+)\)/),`Ciclo: para cada elemento de \`${t[3]}\`, guarda-o em \`${t[2]}\` e executa o bloco.`):/^if\s*\(/.test(e)?`Condição: executa o bloco só se a expressão entre parênteses for verdadeira.`:/^}?\s*else/.test(e)?`Caso contrário, executa este bloco.`:/^return\b/.test(e)?`Devolve o resultado da função.`:/console\.log\(/.test(e)?`Mostra um valor na área de resultado.`:/\.filter\(/.test(e)?"`filter` fica apenas com os elementos que cumprem a condição.":/\.map\(/.test(e)?"`map` transforma cada elemento e devolve uma lista nova.":/^}/.test(e)?`Fecha o bloco aberto acima.`:`Executa esta instrução.`}(n);if(t===`xpath`)return n.startsWith(`(:`)?null:"Expressão XPath: `//` procura em todo o documento, `/` desce um nível, `[…]` filtra e `@` lê um atributo.";if(t===`xml`)return null;if(n.startsWith(`#`))return`Comentário: uma nota para humanos, ignorada pelo Python. Boa prática para documentar decisões metodológicas.`;if(/^import |^from .* import /.test(n))return`Importa ferramentas de uma biblioteca (${n.replace(/^from |^import /,``).split(` `)[0]}) para usar no código.`;if(/^def (\w+)\((.*)\):/.test(n)){let e=n.match(/^def (\w+)\((.*)\):/);return`Define uma função chamada \`${e[1]}\`${e[2]?` que recebe ${e[2].split(`,`).map(e=>"`"+e.trim()+"`").join(`, `)}`:``}. O bloco recuado abaixo é o procedimento que ela executa.`}if(/^for (.+) in (.+):/.test(n)){let e=n.match(/^for (.+) in (.+):/);return`Ciclo: para cada elemento de \`${e[2]}\`, guarda-o em \`${e[1]}\` e executa o bloco recuado abaixo.`}if(/^while (.+):/.test(n))return"Ciclo `while`: repete o bloco enquanto a condição for verdadeira. Garante que ela muda, senão o ciclo nunca termina.";if(/^if (.+):/.test(n))return`Condição: executa o bloco seguinte apenas se \`${n.slice(3,-1).trim()}\` for verdadeiro.`;if(/^elif (.+):/.test(n))return`Caso contrário, testa uma nova condição.`;if(/^else:/.test(n))return`Caso nenhuma das condições anteriores seja verdadeira, executa este bloco.`;if(/^return\b/.test(n))return`Devolve o resultado da função: \`${n.slice(6).trim()||`nada`}\`.`;if(/^print\(/.test(n))return`Mostra um resultado na área de saída — útil para verificar o que o programa está a fazer.`;if(/^with open\(/.test(n))return`Abre um ficheiro de forma segura (é fechado automaticamente no fim do bloco).`;if(/^(\w+)\s*\+=/.test(n))return`Acrescenta ao valor atual de \`${n.split(`+=`)[0].trim()}\` (por exemplo, para ir somando uma contagem).`;if(/^(\w+)\.append\(/.test(n))return`Acrescenta um elemento ao fim da lista \`${n.split(`.`)[0]}\`.`;if(/^(\w+)\s*=[^=]/.test(n)){let[e,...t]=n.split(`=`);return`Cria (ou atualiza) a variável \`${e.trim()}\` com o valor \`${t.join(`=`).trim()}\`.`}return`Executa esta instrução.`}function ah(e,t=th){let n=e.context??{},r=e.messages[e.messages.length-1]?.content??``;if(e.mode===`fix`){if(n.error){let e=i(n.error),r=ri(e.type,n.language),a=n.language??`python`,o=(n.code??``).split(`
`),s=e.line&&o[e.line-1]!==void 0?`

O erro foi detetado na **linha ${e.line}**:

\`\`\`${a}
${o[e.line-1]}
\`\`\``:``;return`### ${r.title} (\`${e.type}\`)

${r.explanation}${s}

Mensagem do ${rh[a]??`Python`}: \`${e.message}\`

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

Qual destes passos te parece mais difícil?${t}`}let a=r.toLowerCase(),o=nh.find(e=>e.keys.some(e=>a.includes(e)));return(/linha|código|codigo|explica.*(isto|este)|o que faz/.test(a)||!o&&n.code)&&n.code?`### O teu código, linha a linha

${n.code.split(`
`).map((e,t)=>({n:t+1,l:e,e:ih(e,n.language)})).filter(e=>e.e).slice(0,25).map(e=>`${e.n}. \`${e.l.trim()}\` — ${e.e}`).join(`
`)}

**Na investigação:** cada linha corresponde a uma decisão explícita e verificável — é isso que torna uma análise computacional reprodutível.${t}`:o?`${o.text}${t}`:`Boa pergunta. Consigo explicar conceitos como variáveis, listas, dicionários, ciclos, condições, funções, texto, CSV e contagens, ou explicar o teu código linha a linha (escreve "explica o código"). O que queres compreender melhor?${t}`}var oh=[{id:`texto`,label:`Análise computacional de texto`,keywords:`entrevista.entrevistas.texto.textos.discurso.discursos.respostas abertas.resposta aberta.jornal.jornais.imprensa.notícia.notícias.narrativa.narrativas.corpus.palavra.palavras.conteúdo.tema.temas.carta.cartas.diário.diários.literatura.romance.poema.comentários.transcrição.transcrições.manifesto.parlamento`.split(`.`),reframing:`O teu material é sobretudo linguagem. Computacionalmente, isto torna-se um corpus: um conjunto de documentos que pode ser limpo, segmentado, contado e codificado — sem substituir a leitura interpretativa.`,languages:[`Python`],tools:[`Python (str, collections, re)`,`pandas`,`spaCy / NLTK para português`,`Voyant Tools para exploração rápida`],paths:[`python-csh`,`texto-leitura-computacional`,`humanidades-digitais`],steps:[`Reunir os documentos num formato legível por máquina (txt ou csv), com metadados (data, autor, contexto).`,`Anonimizar dados pessoais antes de qualquer análise.`,`Normalizar o texto (minúsculas, pontuação) e decidir o que conta como 'palavra'.`,`Explorar frequências e palavras-chave em contexto (concordâncias).`,`Construir um livro de códigos (codebook) e aplicar codificação assistida por computador.`,`Voltar aos excertos: validar qualitativamente o que os números sugerem.`],cautions:[`Frequência não é importância: um tema raro pode ser analiticamente central.`,`Listas de palavras (stopwords, dicionários) incorporam decisões teóricas — documenta-as.`,`Entrevistas exigem consentimento informado e anonimização rigorosa (RGPD).`]},{id:`inquerito`,label:`Análise de inquéritos e dados quantitativos`,keywords:`inquérito.inquéritos.questionário.questionários.estatística.percentagem.percentagens.amostra.desigualdade.desigualdades.rendimento.salário.censos.censo.indicador.indicadores.taxa.variável.variáveis.correlação.regressão.média.dados sociais.ine.pordata.eurostat.satisfação.escala`.split(`.`),reframing:`A tua pergunta envolve medir e comparar. Computacionalmente, trabalharás com uma tabela (casos × variáveis), produzindo distribuições, cruzamentos e visualizações — e interrogando sempre como as categorias foram construídas.`,languages:[`Python`,`R`],tools:[`pandas (Python) ou tidyverse (R)`,`statistics / scipy`,`ggplot2 ou matplotlib`,`Quarto para relatórios reproduzíveis`],paths:[`python-csh`,`historia-quantitativa-modelacao`,`r-investigacao-social`],steps:[`Obter o ficheiro de dados e o respetivo dicionário de variáveis.`,`Limpar e recodificar categorias (valores em falta, 'NS/NR', escalas).`,`Descrever: frequências, percentagens, médias e medianas.`,`Cruzar variáveis (por exemplo, situação habitacional × região).`,`Visualizar com rigor: eixos honestos, bases de percentagem explícitas.`,`Só depois avançar para inferência ou modelos, conhecendo os seus pressupostos.`],cautions:[`Verifica a representatividade da amostra antes de generalizar.`,`Categorias como 'género' ou 'etnia' são construções sociais: discute como foram medidas.`,`Correlação não implica causalidade.`]},{id:`arquivo`,label:`Bases de dados e organização de arquivos`,keywords:[`arquivo`,`arquivos`,`coleção`,`coleções`,`acervo`,`registos`,`registo`,`catálogo`,`inventário`,`documentos históricos`,`paroquial`,`paroquiais`,`fontes`,`museu`,`biblioteca`,`fichas`,`metadados`,`base de dados`,`prosopografia`,`genealogia`,`notarial`],reframing:`Estás a lidar com muitas entidades relacionadas (pessoas, documentos, lugares, datas). Uma base de dados relacional permite organizá-las, interrogá-las e cruzá-las com precisão.`,languages:[`SQL`,`Python`],tools:[`SQLite / DB Browser for SQLite`,`SQL`,`OpenRefine para limpeza`,`Normas de metadados (Dublin Core)`],paths:[`sql-bases-dados`,`arquivos-preservacao-curadoria`,`patrimonio-digital`],steps:[`Identificar as entidades (pessoa, documento, lugar) e as relações entre elas.`,`Desenhar tabelas e definir identificadores únicos.`,`Transcrever/normalizar os registos (datas, nomes, grafias antigas).`,`Interrogar a base com consultas SQL (filtros, contagens, junções).`,`Exportar resultados para análise e visualização.`],cautions:[`Normalizar grafias históricas apaga variação que pode ser significativa: guarda sempre a forma original.`,`Os silêncios do arquivo (quem não foi registado) não aparecem nas consultas.`]},{id:`espaco`,label:`Cartografia e análise espacial`,keywords:[`mapa`,`mapas`,`território`,`territorial`,`territoriais`,`cidade`,`cidades`,`bairro`,`bairros`,`região`,`regiões`,`concelho`,`concelhos`,`freguesia`,`freguesias`,`espacial`,`geográfico`,`geografia`,`localização`,`urbano`,`urbana`,`segregação`,`gentrificação`,`mobilidade`],reframing:`A tua pergunta tem uma dimensão espacial. Ligarás dados a unidades territoriais (freguesias, concelhos) ou coordenadas e produzirás mapas que tornam visíveis padrões e desigualdades.`,languages:[`Python`,`R`,`JavaScript`],tools:[`QGIS`,`geopandas (Python) ou sf (R)`,`Leaflet (JavaScript) para mapas interativos`,`Dados abertos: INE, dados.gov.pt`],paths:[`python-csh`,`humanidades-espaciais`,`humanidades-digitais`],steps:[`Obter limites administrativos (ex.: CAOP) e dados por unidade territorial.`,`Juntar dados e geometria através de um código comum.`,`Escolher classes e cores com cuidado (mapas coropléticos).`,`Interpretar padrões e testar se dependem da escala escolhida.`],cautions:[`O problema da unidade de área modificável: mudar a escala pode mudar as conclusões.`,`Mapas de pontos com moradas podem identificar pessoas — agrega ou desfoca.`]},{id:`redes`,label:`Análise de redes`,keywords:[`rede`,`redes`,`relação`,`relações`,`ligação`,`ligações`,`organizações`,`atores`,`actores`,`colaboração`,`parcerias`,`influência`,`elite`,`elites`,`comunidade`,`comunidades`,`correspondência`,`interlocking`,`conexões`],reframing:`O teu foco está nas relações. Representarás atores como nós e relações como arestas, o que permite medir centralidade, detetar comunidades e visualizar estruturas.`,languages:[`Python`,`R`],tools:[`networkx (Python)`,`igraph (R/Python)`,`Gephi para visualização`],paths:[`python-csh`,`redes-visualizacao`,`sql-bases-dados`],steps:[`Definir o que é um nó e o que conta como ligação (e com que peso).`,`Construir uma lista de arestas (quem — liga a — quem).`,`Calcular métricas (grau, intermediação) e detetar comunidades.`,`Visualizar e regressar ao contexto qualitativo das relações.`],cautions:[`As fronteiras da rede (quem incluis) determinam os resultados.`,`Uma ligação nos dados não equivale necessariamente a uma relação social significativa.`]},{id:`web`,label:`Recolha de dados digitais (web e plataformas)`,keywords:[`redes sociais`,`twitter`,`instagram`,`facebook`,`tiktok`,`youtube`,`website`,`websites`,`sites`,`online`,`scraping`,`plataforma`,`plataformas`,`fórum`,`fóruns`,`digital`,`internet`,`hashtag`,`influencers`,`reddit`],reframing:`Os teus dados estão na web. Aprenderás a recolhê-los de forma automatizada (APIs, web scraping), respeitando a lei, os termos de utilização e a ética de investigação.`,languages:[`Python`],tools:[`requests + BeautifulSoup`,`APIs oficiais das plataformas`,`pandas para organizar os dados recolhidos`],paths:[`python-csh`,`humanidades-publicas-criticas`],steps:[`Verificar os termos de utilização, o robots.txt e a existência de uma API oficial.`,`Avaliar implicações éticas e de proteção de dados (RGPD).`,`Recolher uma amostra pequena e documentar o processo.`,`Guardar os dados com metadados de recolha (data, consulta, versão).`],cautions:[`Dados públicos não são automaticamente dados eticamente utilizáveis.`,`As plataformas mudam algoritmos e acessos: a reprodutibilidade é frágil.`]},{id:`narrativa`,label:`Narrativas digitais e visualização interativa`,keywords:[`storytelling`,`narrativa digital`,`exposição`,`exposições`,`interativa`,`interativo`,`visualização interativa`,`website`,`público`,`divulgação`,`museu virtual`,`linha do tempo`,`cronologia`,`jornalismo de dados`,`multimédia`],reframing:`Queres comunicar resultados de forma interativa. JavaScript e ferramentas web permitem criar visualizações, cronologias e narrativas exploráveis pelo público.`,languages:[`JavaScript`,`HTML/CSS`],tools:[`HTML/CSS/JavaScript`,`D3.js ou Observable Plot`,`TimelineJS / StoryMapJS`,`Leaflet`],paths:[`interfaces-web`,`humanidades-publicas-criticas`,`redes-visualizacao`],steps:[`Definir a história e o público antes da tecnologia.`,`Preparar os dados num formato simples (CSV/JSON).`,`Prototipar a visualização e testá-la com leitores reais.`,`Garantir acessibilidade (texto alternativo, contraste, navegação por teclado).`],cautions:[`Toda a visualização é uma argumentação: torna explícitas as escolhas de enquadramento.`]},{id:`edicao`,label:`Edição digital e codificação de fontes textuais`,keywords:[`edição`,`edição crítica`,`edição digital`,`manuscrito`,`manuscritos`,`transcrever`,`tei`,`xml`,`codificação`,`codificar`,`anotar`,`anotação`,`epistolário`,`correspondência`,`fontes textuais`,`património textual`,`paleografia`,`variantes`,`testemunhos`,`abreviaturas`,`marginália`,`diplomática`],reframing:`Trabalhas com fontes textuais cuja forma importa. Codificá-las em XML/TEI torna explícitas as tuas decisões editoriais (abreviaturas, rasuras, entidades) e permite interrogar e publicar o texto sem perder a fidelidade à fonte.`,languages:[`XML/TEI`,`XPath`],tools:[`Diretrizes TEI P5`,`Oxygen XML Editor ou VS Code`,`XPath/XSLT`,`TEI Publisher ou EVT para publicação`],paths:[`edicao-digital`,`edicao-conhecimento`,`sql-bases-dados`],steps:[`Definir os critérios de transcrição e edição (desdobrar abreviaturas? regularizar grafias?).`,`Codificar o cabeçalho TEI com a proveniência da fonte.`,`Marcar a estrutura do texto e os fenómenos relevantes (pessoas, lugares, datas, rasuras).`,`Interrogar o documento ou o corpus com XPath.`,`Publicar versões diplomática e interpretativa a partir do mesmo ficheiro.`],cautions:[`A marcação é interpretação: documenta os critérios para que outros possam discordar com conhecimento de causa.`,`Uma codificação inconsistente produz contagens silenciosamente erradas.`]},{id:`ia`,label:`Inteligência artificial e classificação automática`,keywords:[`inteligência artificial`,`ia`,`machine learning`,`aprendizagem automática`,`classificar`,`classificação`,`automatizar`,`automatização`,`modelo de linguagem`,`modelos de linguagem`,`chatgpt`,`llm`,`algoritmo`,`algoritmos`,`enviesamento`,`previsão`,`prever`],reframing:`A tua pergunta envolve automatizar julgamentos (classificar, prever, resumir). Aprenderás a usar modelos de IA como instrumentos — avaliando a sua validade, enviesamentos e transparência.`,languages:[`Python`],tools:[`Python`,`scikit-learn`,`APIs de modelos de linguagem`,`Anotação manual para validação`],paths:[`python-csh`,`historia-quantitativa-modelacao`,`imagem-reconhecimento`,`ia-metodos-computacionais`],steps:[`Definir categorias com clareza teórica e anotar manualmente uma amostra.`,`Testar a classificação automática contra essa anotação (validação).`,`Medir a concordância e analisar os erros sistemáticos.`,`Documentar o modelo, a versão e as instruções usadas (reprodutibilidade).`],cautions:[`Os modelos reproduzem enviesamentos dos dados de treino.`,`Sem validação humana, uma classificação automática não é um resultado científico.`]},{id:`imagem`,label:`Imagens, digitalização e reconhecimento automático`,keywords:[`imagem`,`imagens`,`fotografia`,`fotografias`,`ocr`,`htr`,`digitalizado`,`digitalizados`,`digitalização`,`pintura`,`pinturas`,`cartaz`,`cartazes`,`visual`,`visuais`,`manuscritos digitalizados`,`reconhecimento`,`ilustrações`,`postais`,`cinema`,`filme`,`filmes`,`multimodal`],reframing:`O teu material é visual ou está em imagens digitalizadas. Aprenderás a extrair texto (OCR/HTR), a medir propriedades visuais e a classificar imagens — avaliando sempre a qualidade do reconhecimento.`,languages:[`Python`],tools:[`Tesseract / Kraken (OCR)`,`Transkribus / eScriptorium (HTR)`,`Pillow, scikit-image ou OpenCV`,`Anotação manual para validação`],paths:[`imagem-reconhecimento`,`texto-leitura-computacional`],steps:[`Digitalizar com qualidade e registar metadados técnicos (resolução, formato).`,`Preparar as imagens: binarização, recorte, segmentação de linhas.`,`Reconhecer texto ou extrair medidas visuais.`,`Avaliar com uma amostra transcrita ou anotada (CER, WER, exatidão).`,`Só então analisar em escala, declarando a taxa de erro.`],cautions:[`Erros de OCR/HTR distorcem pesquisas e contagens: mede-os e reporta-os.`,`Classificar pessoas em imagens levanta problemas éticos sérios.`]},{id:`historia-quantitativa`,label:`Séries históricas, estatística e modelação`,keywords:[`série`,`séries`,`demografia`,`demográfico`,`mortalidade`,`natalidade`,`preços`,`epidemia`,`epidemias`,`peste`,`crise`,`crises`,`simulação`,`simular`,`modelo`,`modelos`,`modelar`,`agentes`,`evolução`,`tendência`,`tendências`,`longo prazo`,`conjuntura`,`quantitativa`,`quantitativo`],reframing:`A tua pergunta pede medir mudanças no tempo ou explorar cenários. Transformarás fontes seriais em séries numéricas e, se fizer sentido, construirás modelos que tornam explícitas as tuas hipóteses.`,languages:[`Python`,`R`],tools:[`Python (statistics, pandas)`,`statsmodels para séries temporais`,`Mesa ou NetLogo para modelos de agentes`],paths:[`historia-quantitativa-modelacao`,`python-csh`,`r-investigacao-social`],steps:[`Fazer a crítica da fonte serial (lacunas, mudanças de registo).`,`Construir a série e descrever tendência, sazonalidade e anomalias.`,`Medir relações com cuidado (correlação não é causalidade).`,`Se útil, modelar o processo e comparar o modelo com as fontes.`],cautions:[`Uma série reflete também a forma como a fonte foi produzida.`,`Um modelo explora hipóteses; não prova o que aconteceu.`]},{id:`conhecimento`,label:`Ontologias, grafos de conhecimento e dados ligados`,keywords:[`ontologia`,`ontologias`,`grafo`,`grafos`,`wikidata`,`linked data`,`dados ligados`,`dados abertos`,`web semântica`,`rdf`,`sparql`,`vocabulário`,`vocabulários`,`autoridades`,`interoperabilidade`,`cidoc`,`metadados ligados`],reframing:`Queres representar entidades e relações de forma explícita e reutilizável. Triplos, ontologias e URI permitem ligar os teus dados a autoridades como o Wikidata e fazer perguntas com vários saltos.`,languages:[`Python`,`RDF/SPARQL`],tools:[`rdflib (Python)`,`Wikidata e o seu serviço SPARQL`,`CIDOC CRM, FOAF, Dublin Core`,`OpenRefine (reconciliação)`],paths:[`edicao-conhecimento`,`arquivos-preservacao-curadoria`],steps:[`Escrever perguntas de competência.`,`Reutilizar vocabulários existentes antes de criar classes novas.`,`Converter os dados em triplos com URI estáveis.`,`Ligar entidades a autoridades externas e publicar com licença aberta.`],cautions:[`Abrir dados sobre pessoas exige cuidado com o RGPD e com as comunidades representadas.`]},{id:`participacao`,label:`Humanidades públicas, participativas e crowdsourcing`,keywords:[`participação`,`participativa`,`participativo`,`comunidade local`,`voluntários`,`crowdsourcing`,`memória`,`memórias`,`co-criação`,`cidadãos`,`transcrição colaborativa`,`etnografia`,`etnográfico`,`ativismo`,`moradores`],reframing:`A tua investigação envolve públicos ou comunidades. Computacionalmente, trabalharás com contributos de muitas pessoas — e com a responsabilidade de avaliar quem participa, como validar e como devolver resultados.`,languages:[`Python`,`JavaScript`],tools:[`Zooniverse / FromThePage`,`Omeka para exposições`,`Python para consenso e análise de participação`],paths:[`humanidades-publicas-criticas`,`interfaces-web`],steps:[`Definir com a comunidade as perguntas e os modos de participação.`,`Desenhar tarefas claras e redundantes (várias pessoas por tarefa).`,`Combinar contributos (consenso) e rever os casos difíceis.`,`Avaliar quem participou e quem ficou de fora.`,`Devolver e creditar os resultados.`],cautions:[`Participação não é trabalho gratuito: reconhece e compensa.`,`Dados de comunidades exigem consentimento e anonimização.`]}],sh={"pensamento-computacional":`Pensamento Computacional`,"edicao-digital":`Edição Digital e Codificação de Texto`,"interfaces-web":`Interfaces Web e Visualização`,"patrimonio-digital":`Património Cultural e Tecnologias Digitais`,"python-csh":`Python para Ciências Sociais e Humanidades`,"r-investigacao-social":`R para Investigação Social`,"sql-bases-dados":`SQL e Bases de Dados`,"humanidades-digitais":`Humanidades Digitais`,"ia-metodos-computacionais":`Inteligência Artificial e Métodos Computacionais`,"texto-leitura-computacional":`Texto, Linguagem e Leitura Computacional`,"imagem-reconhecimento":`Imagem, Reconhecimento e Análise Cultural`,"historia-quantitativa-modelacao":`História Quantitativa, Estatística e Modelação`,"redes-visualizacao":`Redes e Visualização`,"humanidades-espaciais":`Humanidades Espaciais e Cartografia Digital`,"edicao-conhecimento":`Edição Crítica, TEI e Representação do Conhecimento`,"arquivos-preservacao-curadoria":`Arquivística Digital, Preservação e Curadoria`,"humanidades-publicas-criticas":`Humanidades Públicas, Participativas e Críticas`},ch=new Set([`pensamento-computacional`,`python-csh`,`sql-bases-dados`,`edicao-digital`,`interfaces-web`,`texto-leitura-computacional`,`imagem-reconhecimento`,`historia-quantitativa-modelacao`,`redes-visualizacao`,`humanidades-espaciais`,`edicao-conhecimento`,`arquivos-preservacao-curadoria`,`humanidades-publicas-criticas`]);function lh(e){let t=function(e){return` `+e.toLowerCase().replace(/[.,;:!?()"'«»]/g,` `).replace(/\s+/g,` `)+` `}(e),n=oh.map(e=>{let n=e.keywords.filter(e=>t.includes(` `+e+` `)||e.length>6&&t.includes(e));return{m:e,hits:n,score:n.length}}).filter(e=>e.score>0).sort((e,t)=>t.score-e.score),r=n.length?n.slice(0,2):[{m:oh[0],hits:[],score:0}],i=n.length===0,a=e.match(/(\d[\d.\s]*)\s*(entrevistas|respostas|documentos|textos|discursos|cartas|notícias|artigos|registos|casos|pessoas|inquiridos)/i),o=null;if(a){let e=parseInt(a[1].replace(/[.\s]/g,``),10),t=a[2].toLowerCase();o=e<30?`Com ${e} ${t}, a leitura integral continua viável. A programação ajuda sobretudo a organizar, pesquisar e documentar a análise.`:e<=1e3?`Com ${e} ${t}, a escala justifica apoio computacional (contagens, codificação assistida, pesquisa), mas uma leitura atenta de uma amostra continua essencial.`:`Com ${e} ${t}, a leitura integral torna-se impraticável: métodos computacionais (text mining, amostragem sistemática, classificação) passam a ser centrais — e a validação também.`}let s=[...new Set(r.flatMap(e=>e.m.paths))].map(e=>({id:e,title:sh[e]??e,available:ch.has(e)}));return{question:e,generic:i,methods:r.map(e=>({id:e.m.id,label:e.m.label,matched:e.hits,reframing:e.m.reframing})),scale:o,languages:[...new Set(r.flatMap(e=>e.m.languages))],tools:[...new Set(r.flatMap(e=>e.m.tools))],paths:s,steps:r[0].m.steps,cautions:[...new Set(r.flatMap(e=>e.m.cautions))],firstStep:s.find(e=>e.available)??s[0]}}var uh=e=>Object.keys(e).sort().map(t=>im.parse(e[t])),dh=function(e,t){let n=new Map(t.map(e=>[e.course,e.lessons]));return e.map(e=>({...e,lessons:(e.lessons??[]).map(t=>({...t,micro:n.get(e.id)?.[t.id]??[]}))}))}(uh(Object.assign({"/content/courses/01-pensamento-computacional.yaml":`id: pensamento-computacional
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
`,"/content/courses/06-texto-leitura-computacional.yaml":`id: texto-leitura-computacional
order: 6
title: Texto, Linguagem e Leitura Computacional
subtitle: Da mineração de texto à hermenêutica digital — ler muitos textos e ler melhor um texto
description: >
  Oito metodologias para trabalhar com texto nas Ciências Sociais e Humanidades:
  mineração de texto, processamento de linguagem natural, modelação de tópicos,
  análise de sentimentos, análise de conteúdo, leitura distante, leitura
  aprofundada e hermenêutica digital. Usamos um corpus fictício de 60 notícias
  (1976–2023) e um conto curto, sempre com Python a correr no navegador.
level: Intermédio
language: Python
runtime: python
hours: 8
prerequisite: python-csh
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: mineracao-texto
    title: Mineração de texto
    method: Text Mining (Mineração de Texto)
    duration: 30
    skills: [texto, dados]
    question: >
      Num arquivo de 60 notícias sobre a cidade, que palavras dominam os textos
      sobre habitação — e o que é que essa contagem diz (e não diz)?
    intro: >
      A mineração de texto transforma textos em dados contáveis: divide-os em
      palavras (tokens), retira o ruído e procura padrões de frequência e
      coocorrência. É o primeiro passo de quase todos os métodos deste curso.
    learn:
      - type: text
        md: |
          ## Do texto à tabela de frequências

          1. **Tokenizar**: partir o texto em unidades (normalmente palavras).
          2. **Normalizar**: minúsculas, pontuação fora.
          3. **Filtrar palavras vazias** (*stopwords*): "de", "que", "o"… são muito
             frequentes e dizem pouco sobre o tema.
          4. **Contar** com \`collections.Counter\`.

          O ficheiro \`dados/corpus_imprensa.csv\` tem as colunas \`id\`, \`ano\`,
          \`jornal\`, \`tema\`, \`titulo\` e \`texto\`. A lista de palavras vazias está em
          \`dados/stopwords_pt.txt\`.
      - type: code
        runnable: true
        code: |
          import csv, re
          from collections import Counter

          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))
          vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())

          def tokens(texto):
              return re.findall(r"\\w+(?:-\\w+)*", texto.lower())

          todas = Counter()
          for a in artigos:
              todas.update(p for p in tokens(a["texto"]) if p not in vazias)

          print(len(artigos), "artigos;", sum(todas.values()), "palavras com conteúdo")
          print(todas.most_common(10))
      - type: callout
        variant: method
        title: A frequência não é o significado
        md: |
          Uma palavra frequente pode ser apenas um tique do género jornalístico.
          A mineração de texto **gera pistas**, que depois têm de ser lidas no
          contexto (ver *leitura aprofundada*).
    experiment:
      md: |
        Muda o tema filtrado e compara as palavras mais frequentes. O que acontece
        se não retirares as palavras vazias?
      code: |
        import csv, re
        from collections import Counter
        from humancode import grafico_barras

        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            artigos = list(csv.DictReader(f))
        vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())

        tema = "turismo"
        c = Counter()
        for a in artigos:
            if a["tema"] == tema:
                c.update(p for p in re.findall(r"\\w+", a["texto"].lower()) if p not in vazias)
        grafico_barras(dict(c.most_common(12)), titulo=f"Palavras mais frequentes — {tema}", unidade="ocorrências")
      suggestions:
        - Troca o tema para "ambiente" ou "educação".
        - Retira o filtro "if p not in vazias" e vê o resultado.
    apply:
      - id: top-habitacao
        type: code
        title: As palavras da habitação
        prompt: |
          Guarda em \`top_habitacao\` as **5 palavras mais frequentes** nos artigos
          com \`tema\` igual a \`"habitação"\`, sem palavras vazias, como lista de pares
          \`(palavra, contagem)\` — o resultado de \`Counter.most_common(5)\`.
          Usa a mesma tokenização: \`re.findall(r"\\w+(?:-\\w+)*", texto.lower())\`.
        starter: |
          import csv, re
          from collections import Counter

          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))
          vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())

        tests: |
          import csv, re
          from collections import Counter
          _c = Counter()
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              for a in csv.DictReader(f):
                  if a["tema"] == "habitação":
                      _c.update(p for p in re.findall(r"\\w+(?:-\\w+)*", a["texto"].lower()) if p not in vazias)
          assert len(top_habitacao) == 5, "top_habitacao deve ter 5 pares (palavra, contagem)."
          assert [n for _, n in top_habitacao] == [n for _, n in _c.most_common(5)], "As contagens não correspondem às 5 palavras mais frequentes. Filtraste pelo tema e retiraste as palavras vazias?"
          assert all(_c[p] == n for p, n in top_habitacao), "Há uma palavra com a contagem errada."
        hints:
          - Filtra com if a["tema"] == "habitação".
          - c.update(...) acrescenta as palavras de um artigo ao contador.
          - c.most_common(5) devolve a lista pedida.
        solution: |
          import csv, re
          from collections import Counter

          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))
          vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())

          c = Counter()
          for a in artigos:
              if a["tema"] == "habitação":
                  c.update(p for p in re.findall(r"\\w+(?:-\\w+)*", a["texto"].lower()) if p not in vazias)
          top_habitacao = c.most_common(5)
          print(top_habitacao)
      - id: quiz-stopwords
        type: quiz
        question: Porque se retiram as palavras vazias antes de contar?
        options:
          - text: Porque são tão frequentes em todos os textos que escondem as palavras que distinguem um tema.
            correct: true
            feedback: Exato. Mas atenção — em estudos de estilo (autoria, por exemplo) as palavras vazias são precisamente o que interessa.
          - text: Porque estão erradas do ponto de vista gramatical.
            feedback: Não estão erradas; são apenas pouco informativas para identificar temas.
          - text: Porque o Python não as consegue contar.
            feedback: O Python conta qualquer palavra. A decisão é metodológica.
    reflection:
      question: >
        Que palavras vazias acrescentarias (ou retirarias) da lista se estudasses
        um corpus da tua área? Porquê?

  # -------------------------------------------------------------------------
  - id: processamento-linguagem-natural
    title: Processamento de linguagem natural
    method: Natural Language Processing (Processamento de Linguagem Natural)
    duration: 35
    skills: [texto, logica]
    question: >
      Como ensinar um programa a dividir um texto em frases, reconhecer nomes
      próprios e encontrar expressões que andam juntas, como "alojamento local"?
    intro: >
      O processamento de linguagem natural (PLN) é a área que modela a língua
      com computadores. Bibliotecas como spaCy ou Stanza fazem isto com modelos
      treinados; aqui construímos as peças à mão para perceber o que fazem.
    learn:
      - type: text
        md: |
          ## O pipeline clássico

          | Etapa | O que faz | Exemplo |
          |---|---|---|
          | segmentação | divide em frases | "… rio. A Maria…" → 2 frases |
          | tokenização | divide em palavras | "queixam-se" → 1 token |
          | lematização | reduz à forma base | "rendas" → "renda" |
          | etiquetagem | classe gramatical | "subiu" → verbo |
          | entidades | nomes de pessoas, lugares | "Maria da Luz" → PESSOA |
          | n-gramas | sequências de *n* palavras | "alojamento local" |

          Os modelos reais aprendem estas regras com milhões de exemplos. As regras
          simples abaixo erram — e é útil ver **onde** erram.
      - type: code
        runnable: true
        code: |
          import re
          from collections import Counter

          conto = open("dados/conto_a_cheia.txt", encoding="utf-8").read()
          frases = [f.strip() for f in re.split(r"(?<=[.!?])\\s+", conto) if f.strip()]
          print("Frases:", len(frases))
          print("1.ª frase:", frases[1])

          # Entidades (heurística): sequências de palavras com maiúscula que não estão no início da frase
          entidades = Counter()
          for f in frases:
              palavras = f.split()
              for m in re.finditer(r"(?:[A-ZÁÉÍÓÚ][a-záéíóúãõç]+)(?: (?:da|de|do) [A-ZÁÉÍÓÚ][a-záéíóúãõç]+)*", " ".join(palavras[1:])):
                  entidades[m.group()] += 1
          print("Possíveis entidades:", entidades.most_common(5))
      - type: callout
        variant: method
        title: Avaliar antes de confiar
        md: |
          Um sistema de PLN mede-se com **precisão** (quantas das entidades
          encontradas são verdadeiras) e **cobertura** (*recall*: quantas das
          verdadeiras foram encontradas). Para o português histórico, com grafias
          antigas, os modelos modernos erram bastante mais.
    experiment:
      md: |
        Os **bigramas** (pares de palavras seguidas) revelam expressões fixas.
        Muda o tema e vê que expressões aparecem.
      code: |
        import csv, re
        from collections import Counter

        vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())
        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            artigos = [a for a in csv.DictReader(f) if a["tema"] == "turismo"]

        bigramas = Counter()
        for a in artigos:
            p = re.findall(r"\\w+", a["texto"].lower())
            bigramas.update((x, y) for x, y in zip(p, p[1:]) if x not in vazias and y not in vazias)
        for (x, y), n in bigramas.most_common(8):
            print(f"{x} {y}: {n}")
      suggestions:
        - Muda o tema para "trabalho".
        - Experimenta trigramas com zip(p, p[1:], p[2:]).
    apply:
      - id: lematizar
        type: code
        title: Um lematizador mínimo
        prompt: |
          Escreve a função \`lema(palavra)\` com estas regras, por ordem:

          - termina em \`"ões"\` → troca por \`"ão"\` (\`"habitações"\` → \`"habitação"\`);
          - termina em \`"s"\` e tem mais de 3 letras → retira o \`"s"\` (\`"rendas"\` → \`"renda"\`);
          - caso contrário, devolve a palavra igual.

          Depois guarda em \`lemas\` a lista de lemas de \`["rendas", "habitações", "mas", "casas", "rio"]\`.
        starter: |
          def lema(palavra):
              return palavra

        tests: |
          assert lema("habitações") == "habitação", "habitações deveria dar habitação."
          assert lema("rendas") == "renda", "rendas deveria dar renda."
          assert lema("mas") == "mas", "Palavras curtas (até 3 letras) não perdem o s."
          assert lema("rio") == "rio"
          assert lemas == ["renda", "habitação", "mas", "casa", "rio"], f"lemas está {lemas}."
        hints:
          - Usa palavra.endswith("ões").
          - palavra[:-3] + "ão" troca o fim; palavra[:-1] retira a última letra.
          - "Usa uma list comprehension: [lema(p) for p in ...]"
        solution: |
          def lema(palavra):
              if palavra.endswith("ões"):
                  return palavra[:-3] + "ão"
              if palavra.endswith("s") and len(palavra) > 3:
                  return palavra[:-1]
              return palavra

          lemas = [lema(p) for p in ["rendas", "habitações", "mas", "casas", "rio"]]
          print(lemas)
      - id: quiz-pln-avaliacao
        type: quiz
        question: Um extrator de nomes de pessoas encontrou 50 nomes; 40 estão certos, mas faltaram 20 nomes verdadeiros. Qual é a precisão?
        options:
          - text: 80% (40 de 50 encontrados estão certos).
            correct: true
            feedback: Certo. A cobertura (recall) é 40 de 60 verdadeiros, cerca de 67%.
          - text: 67%.
            feedback: Esse é o recall — 40 dos 60 nomes verdadeiros.
          - text: 100%, porque não houve erros de execução.
            feedback: Correr sem erros não significa acertar.
    reflection:
      question: >
        Que características dos textos que estudas (grafia, oralidade, abreviaturas,
        línguas misturadas) poderiam enganar um modelo de PLN treinado em notícias atuais?

  # -------------------------------------------------------------------------
  - id: modelacao-topicos
    title: Modelação de tópicos
    method: Topic Modeling (Modelação de Tópicos)
    duration: 40
    skills: [texto, metodo]
    question: >
      Sem ler os 60 artigos, é possível descobrir automaticamente de que grandes
      temas fala o arquivo — e verificar se os temas encontrados fazem sentido?
    intro: >
      A modelação de tópicos (o modelo mais conhecido é o LDA — *Latent Dirichlet
      Allocation*) supõe que cada documento é uma mistura de tópicos e que cada
      tópico é uma distribuição de palavras que tendem a aparecer juntas.
    learn:
      - type: text
        md: |
          ## Como funciona (versão curta)

          1. Escolhes o número de tópicos *K*.
          2. O algoritmo atribui cada palavra, ao acaso, a um tópico.
          3. Repete muitas vezes: reatribui cada palavra ao tópico que é mais
             provável **dado** o documento onde está e as outras palavras desse tópico.
          4. No fim, cada tópico é uma lista de palavras com pesos — e **és tu** que
             lhe dás um nome.

          O código abaixo é um LDA completo (amostragem de Gibbs) em 30 linhas.
          Demora alguns segundos.
      - type: code
        runnable: true
        code: |
          import csv, re, random
          from collections import defaultdict

          vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              docs = [[p for p in re.findall(r"\\w+", a["texto"].lower()) if p not in vazias and len(p) > 3]
                      for a in csv.DictReader(f)]

          K, alfa, beta = 5, 0.1, 0.01
          rnd = random.Random(7)
          V = len({p for d in docs for p in d})
          z = [[rnd.randrange(K) for _ in d] for d in docs]
          ndk = [[0] * K for _ in docs]
          nkw = [defaultdict(int) for _ in range(K)]
          nk = [0] * K
          for d, doc in enumerate(docs):
              for i, w in enumerate(doc):
                  k = z[d][i]; ndk[d][k] += 1; nkw[k][w] += 1; nk[k] += 1

          for _ in range(40):
              for d, doc in enumerate(docs):
                  for i, w in enumerate(doc):
                      k = z[d][i]; ndk[d][k] -= 1; nkw[k][w] -= 1; nk[k] -= 1
                      pesos = [(ndk[d][t] + alfa) * (nkw[t][w] + beta) / (nk[t] + V * beta) for t in range(K)]
                      k = rnd.choices(range(K), weights=pesos)[0]
                      z[d][i] = k; ndk[d][k] += 1; nkw[k][w] += 1; nk[k] += 1

          for k in range(K):
              top = sorted(nkw[k], key=lambda w: -nkw[k][w])[:7]
              print(f"Tópico {k + 1}: {', '.join(top)}")
      - type: callout
        variant: method
        title: Os tópicos são construções
        md: |
          Mudar *K*, a semente aleatória ou as palavras vazias muda os tópicos.
          Boas práticas: testar vários *K*, ler documentos representativos de cada
          tópico e reportar todas as escolhas. Um tópico não é um "tema" até ser
          validado por leitura humana.
    experiment:
      md: |
        Depois de treinado o modelo, cada documento tem uma **proporção** de cada
        tópico. Aqui simulamos as atribuições de um documento e calculamos essa mistura.
      code: |
        from collections import Counter
        from humancode import grafico_barras

        atribuicoes = ["habitação", "habitação", "turismo", "habitação", "turismo", "trabalho", "habitação", "turismo"]
        c = Counter(atribuicoes)
        proporcoes = {t: round(n / len(atribuicoes), 2) for t, n in c.items()}
        print(proporcoes)
        grafico_barras(proporcoes, titulo="Mistura de tópicos num documento", unidade="proporção")
      suggestions:
        - No código de cima, muda K para 3 ou 8 e compara os tópicos.
        - Muda a semente random.Random(7) para outro número.
    apply:
      - id: topico-dominante
        type: code
        title: Mistura e tópico dominante
        prompt: |
          A lista \`palavras_topicos\` indica o tópico atribuído a cada palavra de um
          artigo. Calcula:

          - \`proporcoes\`: dicionário \`{tópico: proporção}\` arredondada a 2 casas;
          - \`dominante\`: o tópico com maior proporção.
        starter: |
          palavras_topicos = ["trabalho", "trabalho", "habitação", "trabalho", "ambiente",
                              "trabalho", "habitação", "trabalho", "trabalho", "habitação"]

        tests: |
          assert proporcoes == {"trabalho": 0.6, "habitação": 0.3, "ambiente": 0.1}, f"proporcoes está {proporcoes}."
          assert dominante == "trabalho", "O tópico dominante é o de maior proporção."
        hints:
          - Counter(palavras_topicos) conta quantas palavras tem cada tópico.
          - Divide cada contagem por len(palavras_topicos).
          - max(proporcoes, key=proporcoes.get) devolve a chave com maior valor.
        solution: |
          from collections import Counter
          palavras_topicos = ["trabalho", "trabalho", "habitação", "trabalho", "ambiente",
                              "trabalho", "habitação", "trabalho", "trabalho", "habitação"]
          c = Counter(palavras_topicos)
          proporcoes = {t: round(n / len(palavras_topicos), 2) for t, n in c.items()}
          dominante = max(proporcoes, key=proporcoes.get)
          print(proporcoes, dominante)
      - id: quiz-topicos
        type: quiz
        question: Um tópico tem as palavras "renda, casa, preço, bairro, salários". Qual é a interpretação mais prudente?
        options:
          - text: Provavelmente é sobre o custo da habitação, mas devo ler artigos com peso alto neste tópico antes de lhe dar nome.
            correct: true
            feedback: Exato. O nome do tópico é uma hipótese que se valida com leitura.
          - text: O algoritmo descobriu que o tema é "crise da habitação".
            feedback: O algoritmo só agrupa palavras; o nome e a interpretação são teus.
          - text: É um erro, porque "salários" não pertence à habitação.
            feedback: Os tópicos misturam vocabulários — às vezes é aí que estão as descobertas.
    reflection:
      question: >
        Como explicarias, numa secção de metodologia, que os tópicos foram
        validados? Que provas mostrarias?

  # -------------------------------------------------------------------------
  - id: analise-sentimentos
    title: Análise de sentimentos
    method: Sentiment Analysis (Análise de Sentimentos)
    duration: 30
    skills: [texto, metodo]
    question: >
      As notícias sobre turismo são mais positivas do que as notícias sobre
      habitação? Como medir o "tom" de um texto — e com que limites?
    intro: >
      A análise de sentimentos atribui a um texto uma polaridade (positiva,
      negativa, neutra). A forma mais transparente usa um léxico: uma lista de
      palavras com valor +1 ou −1, que podes inspecionar e corrigir.
    learn:
      - type: text
        md: |
          ## Abordagem por léxico

          \`dados/lexico_sentimento.csv\` tem as colunas \`palavra\` e \`polaridade\`.
          A pontuação de um texto é a **soma** das polaridades das suas palavras.

          Problemas clássicos:
          - **negação**: "não é bom" contém "bom";
          - **ironia** e **contexto**: "excelente, mais um despejo";
          - **domínio**: "crescimento" é positivo na economia, negativo num tumor.
      - type: code
        runnable: true
        code: |
          import csv, re

          with open("dados/lexico_sentimento.csv", encoding="utf-8") as f:
              lexico = {l["palavra"]: int(l["polaridade"]) for l in csv.DictReader(f)}

          def polaridade(texto, negacao=True):
              palavras = re.findall(r"\\w+(?:-\\w+)*", texto.lower())
              total = 0
              for i, p in enumerate(palavras):
                  v = lexico.get(p, 0)
                  if negacao and i > 0 and palavras[i - 1] == "não":
                      v = -v
                  total += v
              return total

          for frase in ["O turismo trouxe receitas recorde.",
                        "A seca prolongada preocupa os agricultores.",
                        "Os salários não são bons nem estáveis."]:
              print(polaridade(frase), "←", frase)
      - type: callout
        variant: ethics
        title: Sentimento não é opinião pública
        md: |
          O tom de um jornal diz algo sobre o jornal (e o léxico), não sobre o que
          as pessoas sentem. Evita conclusões do tipo "a população está mais
          negativa" a partir de imprensa.
    experiment:
      md: |
        Compara a polaridade média por jornal. As diferenças são grandes ou estão
        dentro do que o acaso explicaria com tão poucos artigos?
      code: |
        import csv, re
        from collections import defaultdict
        from humancode import grafico_barras

        with open("dados/lexico_sentimento.csv", encoding="utf-8") as f:
            lexico = {l["palavra"]: int(l["polaridade"]) for l in csv.DictReader(f)}
        por_jornal = defaultdict(list)
        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            for a in csv.DictReader(f):
                s = sum(lexico.get(p, 0) for p in re.findall(r"\\w+(?:-\\w+)*", a["texto"].lower()))
                por_jornal[a["jornal"]].append(s)
        medias = {j: round(sum(v) / len(v), 2) for j, v in por_jornal.items()}
        print(medias)
        grafico_barras(medias, titulo="Polaridade média por jornal", unidade="pontos")
      suggestions:
        - Acrescenta ao léxico palavras que te parecem estar em falta.
        - Conta também quantos artigos tem cada jornal.
    apply:
      - id: polaridade-tema
        type: code
        title: Tom médio por tema
        prompt: |
          Para cada artigo, a pontuação é a **soma** das polaridades do léxico (sem
          tratar a negação). Calcula \`media_por_tema\`: dicionário \`{tema: média}\`
          arredondada a 2 casas. Depois guarda em \`mais_negativo\` o tema com a
          média mais baixa.
        starter: |
          import csv, re

          with open("dados/lexico_sentimento.csv", encoding="utf-8") as f:
              lexico = {l["palavra"]: int(l["polaridade"]) for l in csv.DictReader(f)}
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))

        tests: |
          import re
          from collections import defaultdict
          _d = defaultdict(list)
          for _a in artigos:
              _d[_a["tema"]].append(sum(lexico.get(p, 0) for p in re.findall(r"\\w+(?:-\\w+)*", _a["texto"].lower())))
          _m = {t: round(sum(v) / len(v), 2) for t, v in _d.items()}
          assert set(media_por_tema) == set(_m), "Deve haver uma média para cada um dos 5 temas."
          for t in _m:
              assert abs(media_por_tema[t] - _m[t]) < 0.011, f"A média de {t} deveria ser {_m[t]}."
          assert mais_negativo == min(_m, key=_m.get), "mais_negativo deve ser o tema com a média mais baixa."
        hints:
          - Usa um defaultdict(list) para juntar as pontuações de cada tema.
          - "A pontuação: sum(lexico.get(p, 0) for p in palavras)"
          - min(media_por_tema, key=media_por_tema.get)
        solution: |
          import csv, re
          from collections import defaultdict

          with open("dados/lexico_sentimento.csv", encoding="utf-8") as f:
              lexico = {l["palavra"]: int(l["polaridade"]) for l in csv.DictReader(f)}
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))

          por_tema = defaultdict(list)
          for a in artigos:
              palavras = re.findall(r"\\w+(?:-\\w+)*", a["texto"].lower())
              por_tema[a["tema"]].append(sum(lexico.get(p, 0) for p in palavras))
          media_por_tema = {t: round(sum(v) / len(v), 2) for t, v in por_tema.items()}
          mais_negativo = min(media_por_tema, key=media_por_tema.get)
          print(media_por_tema, mais_negativo)
      - id: quiz-negacao
        type: quiz
        question: Com o léxico, "Os salários não são justos" recebe +1 por causa de "justos". Que correção é mais adequada?
        options:
          - text: Inverter a polaridade de uma palavra precedida de "não".
            correct: true
            feedback: É a regra de negação mais simples. Não resolve tudo ("nem", "nunca", ironia), mas melhora.
          - text: Retirar "justos" do léxico.
            feedback: Perderias todos os usos positivos de "justos".
          - text: Ignorar, porque os erros compensam-se.
            feedback: Os erros podem ser sistemáticos (ex. um tema usa mais negações) e enviesar as comparações.
    reflection:
      question: >
        Que palavras do teu campo mudam de polaridade conforme o contexto? Como as
        tratarias num léxico próprio?

  # -------------------------------------------------------------------------
  - id: analise-conteudo-fiabilidade
    title: Análise de conteúdo e fiabilidade
    method: Content Analysis (Análise de Conteúdo)
    duration: 35
    skills: [texto, metodo]
    question: >
      Duas investigadoras codificaram os mesmos 20 excertos de discursos. Até que
      ponto concordam — e a concordância é melhor do que o acaso?
    intro: >
      A análise de conteúdo (Krippendorff, Bardin) classifica unidades de texto
      segundo um livro de códigos explícito. A sua força é a sistematicidade: as
      regras devem permitir que outra pessoa chegue às mesmas categorias. Esta
      lição complementa a análise de conteúdo do curso de Python com a medida da
      **fiabilidade entre codificadores**.
    learn:
      - type: text
        md: |
          ## Do livro de códigos à concordância

          | Código | Categoria | Indicadores |
          |---|---|---|
          | E | económico | preços, salários, emprego, mercado |
          | S | social | família, vizinhança, saúde, educação |
          | I | identitário | bairro como memória, pertença, "os de cá" |

          - **Concordância observada** (*p_o*): proporção de unidades com o mesmo código.
          - **Concordância esperada pelo acaso** (*p_e*): soma, para cada código, de
            (proporção do codificador A) × (proporção do codificador B).
          - **Kappa de Cohen**: κ = (*p_o* − *p_e*) / (1 − *p_e*).

          Leitura habitual: κ > 0,8 muito bom; 0,6–0,8 bom; < 0,4 fraco.
      - type: code
        runnable: true
        code: |
          from collections import Counter

          ana   = "E S S I E E S I I E S E S S I E E S I E".split()
          bruno = "E S I I E S S I E E S E S S I E S S I E".split()
          n = len(ana)
          print("Desacordos:", [i + 1 for i in range(n) if ana[i] != bruno[i]])
          print("Códigos da Ana:", Counter(ana))
          print("Códigos do Bruno:", Counter(bruno))
      - type: callout
        variant: method
        title: O desacordo é informação
        md: |
          Os excertos em desacordo mostram onde o livro de códigos é ambíguo.
          Discutam-nos, reescrevam as definições e voltem a codificar uma nova amostra.
    experiment:
      md: |
        Calcula a percentagem de concordância por código. Que categoria é mais difícil?
      code: |
        ana   = "E S S I E E S I I E S E S S I E E S I E".split()
        bruno = "E S I I E S S I E E S E S S I E S S I E".split()
        for codigo in "ESI":
            casos = [i for i in range(len(ana)) if ana[i] == codigo or bruno[i] == codigo]
            acordo = sum(ana[i] == bruno[i] for i in casos)
            print(codigo, f"{acordo}/{len(casos)} em acordo")
      suggestions:
        - Muda dois códigos do Bruno e vê o efeito.
    apply:
      - id: kappa-cohen
        type: code
        title: Calcular o kappa de Cohen
        prompt: |
          Com as listas \`ana\` e \`bruno\`, calcula:

          - \`concordancia\`: proporção de unidades com o mesmo código (0 a 1);
          - \`kappa\`: o kappa de Cohen, arredondado a 3 casas decimais.
        starter: |
          from collections import Counter
          ana   = "E S S I E E S I I E S E S S I E E S I E".split()
          bruno = "E S I I E S S I E E S E S S I E S S I E".split()

        tests: |
          assert abs(concordancia - 0.8) < 1e-9, f"A concordância observada deveria ser 0.8 (16 de 20), mas é {concordancia}."
          assert abs(kappa - 0.696) < 0.001, f"O kappa deveria ser 0.696, mas é {kappa}. Confirma o cálculo de p_e."
        hints:
          - "concordancia = sum(a == b for a, b in zip(ana, bruno)) / len(ana)"
          - Para p_e, conta cada código com Counter(ana) e Counter(bruno).
          - p_e = soma de (ca[k]/n) * (cb[k]/n) para cada código k.
        solution: |
          from collections import Counter
          ana   = "E S S I E E S I I E S E S S I E E S I E".split()
          bruno = "E S I I E S S I E E S E S S I E S S I E".split()
          n = len(ana)
          concordancia = sum(a == b for a, b in zip(ana, bruno)) / n
          ca, cb = Counter(ana), Counter(bruno)
          pe = sum((ca[k] / n) * (cb[k] / n) for k in set(ana) | set(bruno))
          kappa = round((concordancia - pe) / (1 - pe), 3)
          print(concordancia, kappa)
      - id: quiz-kappa
        type: quiz
        question: Porque não basta reportar a percentagem de concordância?
        options:
          - text: Porque parte da concordância aconteceria por acaso, sobretudo se uma categoria é muito frequente.
            correct: true
            feedback: Certo. Se 90% dos excertos são "E", dois codificadores que digam sempre "E" concordam 90% sem pensar.
          - text: Porque as percentagens não se podem calcular com texto.
            feedback: Podem; o problema é que não descontam o acaso.
          - text: Porque o kappa é sempre mais alto e fica melhor no relatório.
            feedback: O kappa é normalmente mais baixo do que a concordância observada.
    reflection:
      question: >
        Escreve a definição de um código da tua investigação de forma tão clara que
        outra pessoa o aplicasse da mesma maneira. O que foi difícil?

  # -------------------------------------------------------------------------
  - id: leitura-distante
    title: Leitura distante
    method: Distant Reading (Leitura Distante)
    duration: 30
    skills: [texto, visualizacao]
    question: >
      Ao longo de cinco décadas de imprensa, quando é que o turismo se torna um
      assunto — e como o mostrar sem ler cada artigo?
    intro: >
      Franco Moretti chamou leitura distante (*distant reading*) a estudar a
      literatura através de padrões agregados em milhares de obras, em vez da
      leitura atenta de poucas. A pergunta muda de "o que diz este texto?" para
      "como muda o sistema de textos?".
    learn:
      - type: text
        md: |
          ## Frequência relativa no tempo

          Se há mais artigos numa década, haverá mais ocorrências de quase tudo.
          Por isso usamos **frequência relativa**: ocorrências por 1000 palavras
          dessa década.

          \`ocorrências da palavra na década / total de palavras da década × 1000\`
      - type: code
        runnable: true
        code: |
          import csv, re
          from collections import Counter
          from humancode import grafico_linhas

          palavras_dec = Counter()
          turismo_dec = Counter()
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              for a in csv.DictReader(f):
                  dec = int(a["ano"]) // 10 * 10
                  p = re.findall(r"\\w+", a["texto"].lower())
                  palavras_dec[dec] += len(p)
                  turismo_dec[dec] += sum(1 for x in p if x.startswith("turis"))

          freq = {d: round(turismo_dec[d] / palavras_dec[d] * 1000, 1) for d in sorted(palavras_dec)}
          print(freq)
          grafico_linhas(freq, titulo="'turis*' por 1000 palavras, por década", unidade="por 1000 palavras")
      - type: callout
        variant: method
        title: Cuidado com o corpus
        md: |
          Uma curva de frequências diz tanto sobre o **arquivo** (que jornais foram
          digitalizados, de que anos) como sobre o mundo. Descreve sempre a
          composição do corpus por período.
    experiment:
      md: |
        Compara várias palavras na mesma figura. Muda a lista \`termos\`.
      code: |
        import csv, re
        from collections import Counter, defaultdict
        from humancode import grafico_linhas

        termos = ["renda", "turismo", "fábrica"]
        tot = Counter()
        oc = defaultdict(Counter)
        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            for a in csv.DictReader(f):
                dec = int(a["ano"]) // 10 * 10
                p = re.findall(r"\\w+", a["texto"].lower())
                tot[dec] += len(p)
                for t in termos:
                    oc[t][dec] += p.count(t)
        grafico_linhas({t: {d: round(oc[t][d] / tot[d] * 1000, 1) for d in sorted(tot)} for t in termos},
                       titulo="Frequência relativa por década", unidade="por 1000 palavras")
      suggestions:
        - Acrescenta "seca" ou "professores" à lista.
        - Mostra também quantos artigos há por década.
    apply:
      - id: artigos-por-decada
        type: code
        title: A composição do corpus
        prompt: |
          Antes de interpretar curvas, descreve o corpus. Cria \`artigos_por_decada\`:
          dicionário \`{década: número de artigos}\` (década = \`ano // 10 * 10\`, como
          inteiro). Depois guarda em \`decada_maior\` a década com mais artigos.
        starter: |
          import csv
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))

        tests: |
          from collections import Counter
          _c = Counter(int(a["ano"]) // 10 * 10 for a in artigos)
          assert dict(artigos_por_decada) == dict(_c), f"Esperava {dict(_c)}."
          assert decada_maior == max(_c, key=_c.get), "decada_maior deve ser a década com mais artigos."
          assert all(isinstance(k, int) for k in artigos_por_decada), "As décadas devem ser números inteiros (ex. 1990)."
        hints:
          - int(a["ano"]) converte o ano para número.
          - Counter(...) conta quantas vezes aparece cada década.
        solution: |
          import csv
          from collections import Counter
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))
          artigos_por_decada = Counter(int(a["ano"]) // 10 * 10 for a in artigos)
          decada_maior = max(artigos_por_decada, key=artigos_por_decada.get)
          print(dict(sorted(artigos_por_decada.items())), decada_maior)
      - id: quiz-frequencia-relativa
        type: quiz
        question: Porque se usa frequência relativa (por 1000 palavras) e não o número bruto de ocorrências?
        options:
          - text: Porque o número de palavras varia muito entre décadas e distorceria a comparação.
            correct: true
            feedback: Exato — sem normalizar, comparas sobretudo o tamanho do arquivo.
          - text: Porque os números brutos são sempre pequenos.
            feedback: O problema não é o tamanho, é a comparabilidade.
          - text: Porque a leitura distante proíbe números absolutos.
            feedback: Os números absolutos também se reportam; só não servem para comparar períodos desiguais.
    reflection:
      question: >
        Que fenómeno da tua área só se torna visível olhando para centenas ou
        milhares de textos? Que corpus usarias?

  # -------------------------------------------------------------------------
  - id: leitura-aprofundada
    title: Leitura aprofundada assistida
    method: Close Reading (Leitura Aprofundada)
    duration: 30
    skills: [texto, metodo]
    question: >
      Num conto de uma página, como pode o computador ajudar a ler melhor — a
      ver repetições, ecos e mudanças de ritmo que escapam à primeira leitura?
    intro: >
      A leitura aprofundada (*close reading*) é a análise atenta de um texto curto:
      palavras, imagens, estrutura. O computador não a substitui, mas pode
      preparar o terreno com concordâncias (KWIC) e medidas de ritmo.
    learn:
      - type: text
        md: |
          ## Concordâncias: a palavra no seu contexto

          Uma concordância **KWIC** (*keyword in context*) mostra cada ocorrência de
          uma palavra com as palavras à esquerda e à direita. Em "A Cheia"
          (\`dados/conto_a_cheia.txt\`), a palavra "silêncio" muda de sentido ao
          longo do conto.
      - type: code
        runnable: true
        code: |
          import re
          conto = open("dados/conto_a_cheia.txt", encoding="utf-8").read()
          palavras = re.findall(r"\\w+", conto)

          for i, p in enumerate(palavras):
              if p.lower() == "silêncio":
                  esquerda = " ".join(palavras[max(0, i - 5):i])
                  direita = " ".join(palavras[i + 1:i + 6])
                  print(f"{esquerda:>40} [{p}] {direita}")
      - type: code
        runnable: true
        caption: Ritmo — comprimento das frases ao longo do conto
        code: |
          import re
          from humancode import grafico_linhas
          conto = open("dados/conto_a_cheia.txt", encoding="utf-8").read()
          frases = [f for f in re.split(r"(?<=[.!?])\\s+", conto.split("\\n", 1)[1]) if f.strip()]
          grafico_linhas({i + 1: len(f.split()) for i, f in enumerate(frases)},
                         titulo="Palavras por frase", unidade="palavras")
      - type: callout
        variant: tip
        title: Voltar ao texto
        md: |
          Repara nas frases curtas ("Só não levantou a voz.") nos momentos de
          tensão. O gráfico aponta; a interpretação faz-se a ler.
    experiment:
      md: |
        Procura outras palavras que se repetem: "casa", "linha", "levantou".
      code: |
        import re
        from collections import Counter
        conto = open("dados/conto_a_cheia.txt", encoding="utf-8").read().lower()
        vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())
        c = Counter(p for p in re.findall(r"\\w+", conto) if p not in vazias and len(p) > 3)
        print(c.most_common(12))
      suggestions:
        - Faz uma concordância de "casa" com o código acima.
    apply:
      - id: funcao-kwic
        type: code
        title: Uma função de concordância
        prompt: |
          Escreve \`kwic(texto, palavra, janela=3)\` que devolve uma **lista de
          strings**, uma por ocorrência (comparação em minúsculas), no formato
          \`"esquerda [palavra] direita"\`, com até \`janela\` palavras de cada lado.
          Usa \`re.findall(r"\\w+", texto)\` para obter as palavras.
          Depois guarda em \`linhas_casa\` o resultado de \`kwic(conto, "casa")\`.
        starter: |
          import re
          conto = open("dados/conto_a_cheia.txt", encoding="utf-8").read()

        tests: |
          import re
          _p = re.findall(r"\\w+", conto)
          _n = sum(1 for x in _p if x.lower() == "casa")
          assert isinstance(linhas_casa, list) and len(linhas_casa) == _n, f"Há {_n} ocorrências de 'casa'; a lista tem {len(linhas_casa) if isinstance(linhas_casa, list) else '?'}."
          assert all("[casa]" in l.lower() for l in linhas_casa), "Cada linha deve ter a palavra entre parênteses retos, ex. [casa]."
          _r = kwic("um dois três quatro cinco seis sete", "quatro", 2)
          assert _r == ["dois três [quatro] cinco seis"], f"kwic com janela=2 devolveu {_r}."
        hints:
          - Percorre as palavras com enumerate para saber a posição i.
          - palavras[max(0, i - janela):i] dá a esquerda; palavras[i + 1:i + 1 + janela] a direita.
          - 'Monta a linha com f"{esq} [{p}] {dir}"'
        solution: |
          import re
          conto = open("dados/conto_a_cheia.txt", encoding="utf-8").read()

          def kwic(texto, palavra, janela=3):
              palavras = re.findall(r"\\w+", texto)
              linhas = []
              for i, p in enumerate(palavras):
                  if p.lower() == palavra.lower():
                      esq = " ".join(palavras[max(0, i - janela):i])
                      dir = " ".join(palavras[i + 1:i + 1 + janela])
                      linhas.append(f"{esq} [{p}] {dir}")
              return linhas

          linhas_casa = kwic(conto, "casa")
          for l in linhas_casa:
              print(l)
      - id: quiz-close-reading
        type: quiz
        question: O que acrescenta o computador a uma leitura aprofundada?
        options:
          - text: Torna visíveis padrões (repetições, ritmo) que depois são interpretados pela leitura humana.
            correct: true
            feedback: Exato — é um instrumento de atenção, não um intérprete.
          - text: Substitui a interpretação por números objetivos.
            feedback: Os números não dizem o que significa a repetição de "silêncio".
          - text: Nada; leitura aprofundada e computação são incompatíveis.
            feedback: Muitos estudos combinam as duas escalas ("scalable reading").
    reflection:
      question: >
        Escolhe um parágrafo de um texto que estudas. Que padrão gostarias de
        verificar com uma concordância?

  # -------------------------------------------------------------------------
  - id: hermeneutica-digital
    title: Hermenêutica digital
    method: Digital Hermeneutics (Hermenêutica Digital)
    duration: 30
    skills: [metodo, texto]
    question: >
      Se duas decisões técnicas aparentemente neutras mudam o resultado, onde
      está a interpretação: nos dados, no código ou em quem o escreve?
    intro: >
      A hermenêutica digital estuda a interpretação mediada por ferramentas
      digitais: cada escolha de pré-processamento é um ato interpretativo. A
      proposta é tornar essas escolhas visíveis, compará-las e documentá-las.
    learn:
      - type: text
        md: |
          ## O mesmo corpus, dois resultados

          - **Pipeline A**: minúsculas + retirar palavras vazias.
          - **Pipeline B**: A + reduzir cada palavra aos 5 primeiros carateres
            (um "radical" grosseiro: "rendas" e "renda" passam a contar juntas).

          Nenhuma é "a certa". O que interessa é saber **o que cada uma faz ver**.
      - type: code
        runnable: true
        code: |
          import csv, re
          from collections import Counter

          vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              textos = [a["texto"] for a in csv.DictReader(f) if a["tema"] == "habitação"]

          def pipeline(texto, radical=False):
              p = [x for x in re.findall(r"\\w+", texto.lower()) if x not in vazias]
              return [x[:5] for x in p] if radical else p

          a = Counter(w for t in textos for w in pipeline(t))
          b = Counter(w for t in textos for w in pipeline(t, radical=True))
          print("A:", a.most_common(6))
          print("B:", b.most_common(6))
      - type: callout
        variant: method
        title: Um diário de decisões
        md: |
          Regista cada escolha (corpus, limpeza, parâmetros), a alternativa que
          rejeitaste e o efeito que observaste. É este diário que torna a
          interpretação discutível — no bom sentido.
    experiment:
      md: |
        Acrescenta uma terceira pipeline (por exemplo, retirar palavras com menos
        de 5 letras) e compara.
      code: |
        import csv, re
        from collections import Counter
        vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())
        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            textos = [a["texto"] for a in csv.DictReader(f) if a["tema"] == "habitação"]
        c = Counter(x for t in textos for x in re.findall(r"\\w+", t.lower()) if x not in vazias and len(x) >= 5)
        print(c.most_common(8))
      suggestions:
        - Muda o tema e vê se as diferenças entre pipelines são maiores.
    apply:
      - id: posicao-renda
        type: code
        title: A posição de "renda" em duas pipelines
        prompt: |
          Usando a função \`pipeline\` dada e os textos de habitação, calcula a
          **posição** (1 = mais frequente) de:

          - \`"renda"\` na pipeline A → \`posicao_a\`;
          - \`"renda"\` (os 5 primeiros carateres) na pipeline B → \`posicao_b\`.

          A posição é o índice na lista \`Counter.most_common()\` mais 1.
          Por fim, \`subiu = posicao_b < posicao_a\`.
        starter: |
          import csv, re
          from collections import Counter
          vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              textos = [a["texto"] for a in csv.DictReader(f) if a["tema"] == "habitação"]

          def pipeline(texto, radical=False):
              p = [x for x in re.findall(r"\\w+", texto.lower()) if x not in vazias]
              return [x[:5] for x in p] if radical else p

        tests: |
          from collections import Counter
          _a = [w for w, _ in Counter(w for t in textos for w in pipeline(t)).most_common()]
          _b = [w for w, _ in Counter(w for t in textos for w in pipeline(t, True)).most_common()]
          assert posicao_a == _a.index("renda") + 1, f"Na pipeline A, 'renda' está na posição {_a.index('renda') + 1}."
          assert posicao_b == _b.index("renda") + 1, f"Na pipeline B, 'renda' está na posição {_b.index('renda') + 1}."
          assert subiu == (posicao_b < posicao_a), "subiu deve comparar as duas posições."
        hints:
          - "ranking = [w for w, n in contador.most_common()] dá as palavras por ordem."
          - ranking.index("renda") + 1 é a posição.
        solution: |
          import csv, re
          from collections import Counter
          vazias = set(open("dados/stopwords_pt.txt", encoding="utf-8").read().split())
          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              textos = [a["texto"] for a in csv.DictReader(f) if a["tema"] == "habitação"]

          def pipeline(texto, radical=False):
              p = [x for x in re.findall(r"\\w+", texto.lower()) if x not in vazias]
              return [x[:5] for x in p] if radical else p

          rank_a = [w for w, _ in Counter(w for t in textos for w in pipeline(t)).most_common()]
          rank_b = [w for w, _ in Counter(w for t in textos for w in pipeline(t, True)).most_common()]
          posicao_a = rank_a.index("renda") + 1
          posicao_b = rank_b.index("renda") + 1
          subiu = posicao_b < posicao_a
          print(posicao_a, posicao_b, subiu)
      - id: quiz-hermeneutica
        type: quiz
        question: Qual destas afirmações está mais próxima da hermenêutica digital?
        options:
          - text: As decisões de pré-processamento fazem parte da interpretação e devem ser explicitadas.
            correct: true
            feedback: Exato. O código é também um texto interpretativo.
          - text: Os algoritmos são neutros; só os dados podem estar enviesados.
            feedback: As escolhas de quem programa moldam o que os dados mostram.
          - text: Quanto mais automático o método, menos interpretação existe.
            feedback: A interpretação desloca-se para o desenho do método, não desaparece.
    reflection:
      question: >
        Que decisão técnica de um trabalho teu (ou de um artigo que leste) poderia
        ter mudado as conclusões? Como a documentarias?
`,"/content/courses/07-imagem-reconhecimento.yaml":`id: imagem-reconhecimento
order: 7
title: Imagem, Reconhecimento e Análise Cultural
subtitle: Do OCR à análise multimodal — como os computadores "leem" documentos e imagens
description: >
  Seis metodologias para trabalhar com imagens e documentos digitalizados:
  reconhecimento ótico de carateres (OCR), reconhecimento de texto manuscrito
  (HTR), visão computacional, análise computacional de imagens, análise
  computacional da cultura e análise multimodal. As imagens são pequenas
  matrizes de píxeis (fictícias) para que vejas cada passo por dentro.
level: Intermédio
language: Python
runtime: python
hours: 6
prerequisite: python-csh
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: ocr
    title: Reconhecimento ótico de carateres
    method: Optical Character Recognition – OCR
    duration: 35
    skills: [imagem, logica]
    question: >
      Uma linha de um jornal digitalizado é só uma grelha de píxeis. Como é que
      um programa descobre que ali está escrita a palavra "CARTAS"?
    intro: >
      O OCR converte imagens de texto impresso em texto editável e pesquisável.
      Os motores atuais (Tesseract, ABBYY, Kraken) usam redes neuronais, mas a
      ideia de base é a mesma: segmentar a imagem e comparar cada forma com
      modelos de letras.
    learn:
      - type: text
        md: |
          ## Uma imagem é uma matriz

          Em \`dados/imagens.json\`, \`linha_digitalizada\` é uma lista de 7 linhas de
          píxeis com valores de 0 (preto) a 255 (branco). Cada letra ocupa 5
          colunas, separadas por 1 coluna branca. \`glifos\` tem os modelos de cada
          letra ("1" = tinta).

          O OCR clássico faz três passos:
          1. **binarizar** (tinta / papel) com um limiar;
          2. **segmentar** as letras;
          3. **classificar** cada letra pelo modelo mais parecido.
      - type: code
        runnable: true
        code: |
          import json
          from humancode import mostrar_imagem

          img = json.load(open("dados/imagens.json", encoding="utf-8"))
          linha = img["linha_digitalizada"]
          print(len(linha), "linhas ×", len(linha[0]), "colunas")
          mostrar_imagem(linha, titulo="Linha digitalizada (com ruído)")

          binaria = [["#" if v < 128 else "." for v in fila] for fila in linha]
          for fila in binaria:
              print("".join(fila))
      - type: callout
        variant: method
        title: Mede a qualidade do OCR
        md: |
          A **taxa de erro de carateres** (CER) é o número mínimo de inserções,
          eliminações e substituições para passar do texto reconhecido ao texto
          verdadeiro, dividido pelo comprimento do verdadeiro. Um CER de 5% num
          jornal do século XIX já obriga a cuidado nas pesquisas por palavra.
    experiment:
      md: |
        Compara o texto reconhecido por um OCR (\`dados/ocr_jornal.txt\`) com a
        transcrição verificada (\`dados/ocr_verdade.txt\`). Que confusões são típicas?
      code: |
        verdade = open("dados/ocr_verdade.txt", encoding="utf-8").read().split()
        ocr = open("dados/ocr_jornal.txt", encoding="utf-8").read().split()
        for v, o in zip(verdade, ocr):
            if v != o:
                print(f"{v:>12} → {o}")
      suggestions:
        - Repara nos pares m→rn, l→1, e→c. Porque são confundidos?
    apply:
      - id: reconhecer-palavra
        type: code
        title: Reconhecer a palavra
        prompt: |
          Completa o reconhecimento: para cada letra da \`linha\` (5 colunas a partir
          de \`inicio = k * 6\`), compara-a com cada modelo de \`glifos\` usando a
          função \`diferenca\` e escolhe a letra com **menor** diferença.
          Guarda a palavra reconhecida (string) em \`reconhecido\`.
        starter: |
          import json
          img = json.load(open("dados/imagens.json", encoding="utf-8"))
          linha, glifos = img["linha_digitalizada"], img["glifos"]

          def recorte(k):
              inicio = k * 6
              return [fila[inicio:inicio + 5] for fila in linha]

          def diferenca(bloco, modelo):
              # soma das diferenças entre o píxel e o valor ideal (tinta = 0, papel = 255)
              return sum(abs(bloco[r][c] - (0 if modelo[r][c] == "1" else 255))
                         for r in range(7) for c in range(5))

          n_letras = (len(linha[0]) + 1) // 6

        tests: |
          assert reconhecido == img["palavra_verdadeira"], f"Reconheceste '{reconhecido}'; a palavra é {img['palavra_verdadeira']}."
        hints:
          - Percorre k em range(n_letras) e obtém o bloco com recorte(k).
          - min(glifos, key=lambda letra: diferenca(bloco, glifos[letra])) dá a letra mais parecida.
          - Junta as letras com "".join(...).
        solution: |
          import json
          img = json.load(open("dados/imagens.json", encoding="utf-8"))
          linha, glifos = img["linha_digitalizada"], img["glifos"]

          def recorte(k):
              inicio = k * 6
              return [fila[inicio:inicio + 5] for fila in linha]

          def diferenca(bloco, modelo):
              return sum(abs(bloco[r][c] - (0 if modelo[r][c] == "1" else 255))
                         for r in range(7) for c in range(5))

          n_letras = (len(linha[0]) + 1) // 6
          letras = []
          for k in range(n_letras):
              bloco = recorte(k)
              letras.append(min(glifos, key=lambda letra: diferenca(bloco, glifos[letra])))
          reconhecido = "".join(letras)
          print(reconhecido)
      - id: quiz-ocr-pesquisa
        type: quiz
        question: Num arquivo de jornais com OCR, pesquisas "Municipal" e obténs poucos resultados. Qual é a explicação mais provável?
        options:
          - text: O OCR transcreveu a palavra com erros (ex. "Municipa1") em muitas páginas.
            correct: true
            feedback: Exato. Por isso se usam pesquisas aproximadas e se reporta a qualidade do OCR.
          - text: A palavra era pouco usada na época.
            feedback: Pode ser, mas antes de concluir isso é preciso descartar os erros de reconhecimento.
          - text: O motor de pesquisa não aceita maiúsculas.
            feedback: Pouco provável; o problema típico está no texto reconhecido.
    reflection:
      question: >
        Que fontes da tua área existem apenas como imagens? Que erros de OCR
        poderiam distorcer uma análise feita sobre elas?

  # -------------------------------------------------------------------------
  - id: htr
    title: Reconhecimento de texto manuscrito
    method: Handwritten Text Recognition – HTR
    duration: 30
    skills: [imagem, metodo]
    question: >
      Um modelo de HTR transcreveu seis linhas de uma escritura notarial de 1755.
      Está bom o suficiente para pesquisar nomes de pessoas?
    intro: >
      O HTR (Transkribus, eScriptorium/Kraken) aprende a ler uma "mão" a partir de
      páginas transcritas por pessoas (o *ground truth*). Os resultados são
      avaliados linha a linha, comparando a transcrição automática com a humana.
    learn:
      - type: text
        md: |
          ## Avaliar uma transcrição automática

          - **CER** (*character error rate*): distância de edição entre carateres ÷
            comprimento da verdade.
          - **WER** (*word error rate*): o mesmo, mas palavra a palavra.

          Atenção: diferenças de **normalização** ("villa" / "vila") contam como
          erro, embora o modelo possa ter modernizado de propósito. Decide antes
          se transcreves de forma diplomática (como está) ou normalizada.
      - type: code
        runnable: true
        code: |
          import csv

          def distancia(a, b):
              """Distância de Levenshtein (programação dinâmica)."""
              anterior = list(range(len(b) + 1))
              for i, ca in enumerate(a, 1):
                  atual = [i]
                  for j, cb in enumerate(b, 1):
                      atual.append(min(anterior[j] + 1, atual[j - 1] + 1, anterior[j - 1] + (ca != cb)))
                  anterior = atual
              return anterior[-1]

          with open("dados/transcricoes_htr.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          for l in linhas:
              d = distancia(l["verdade"], l["htr"])
              print(f"linha {l['linha']}: {d} edições — {l['htr']}")
      - type: callout
        variant: method
        title: Ground truth é trabalho científico
        md: |
          As transcrições de treino devem seguir normas explícitas (abreviaturas,
          maiúsculas, quebras de linha). Publicá-las permite que outros projetos
          reutilizem o modelo e avaliem os resultados.
    experiment:
      md: |
        Calcula o WER usando a mesma função \`distancia\` sobre listas de palavras.
      code: |
        import csv

        def distancia(a, b):
            anterior = list(range(len(b) + 1))
            for i, ca in enumerate(a, 1):
                atual = [i]
                for j, cb in enumerate(b, 1):
                    atual.append(min(anterior[j] + 1, atual[j - 1] + 1, anterior[j - 1] + (ca != cb)))
                anterior = atual
            return anterior[-1]

        with open("dados/transcricoes_htr.csv", encoding="utf-8") as f:
            for l in csv.DictReader(f):
                v, h = l["verdade"].split(), l["htr"].split()
                print(f"linha {l['linha']}: WER = {distancia(v, h) / len(v):.0%}")
      suggestions:
        - Porque é que o WER é sempre maior do que o CER?
    apply:
      - id: cer-htr
        type: code
        title: Taxa de erro por linha
        prompt: |
          Calcula, para cada linha, o CER = \`distancia(verdade, htr) / len(verdade)\`.
          Guarda:

          - \`cer_por_linha\`: dicionário \`{número da linha (int): CER arredondado a 3 casas}\`;
          - \`cer_medio\`: média dos CER das 6 linhas, arredondada a 3 casas;
          - \`pior_linha\`: o número (int) da linha com maior CER.
        starter: |
          import csv

          def distancia(a, b):
              anterior = list(range(len(b) + 1))
              for i, ca in enumerate(a, 1):
                  atual = [i]
                  for j, cb in enumerate(b, 1):
                      atual.append(min(anterior[j] + 1, atual[j - 1] + 1, anterior[j - 1] + (ca != cb)))
                  anterior = atual
              return anterior[-1]

          with open("dados/transcricoes_htr.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

        tests: |
          _c = {int(l["linha"]): round(distancia(l["verdade"], l["htr"]) / len(l["verdade"]), 3) for l in linhas}
          assert cer_por_linha == _c, f"cer_por_linha deveria ser {_c}."
          assert abs(cer_medio - round(sum(_c.values()) / len(_c), 3)) < 0.0011, "cer_medio é a média dos 6 valores."
          assert pior_linha == max(_c, key=_c.get), "pior_linha é a linha com maior CER."
        hints:
          - int(l["linha"]) converte o número da linha.
          - sum(valores) / len(valores) dá a média.
          - max(cer_por_linha, key=cer_por_linha.get)
        solution: |
          import csv

          def distancia(a, b):
              anterior = list(range(len(b) + 1))
              for i, ca in enumerate(a, 1):
                  atual = [i]
                  for j, cb in enumerate(b, 1):
                      atual.append(min(anterior[j] + 1, atual[j - 1] + 1, anterior[j - 1] + (ca != cb)))
                  anterior = atual
              return anterior[-1]

          with open("dados/transcricoes_htr.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

          cer_por_linha = {int(l["linha"]): round(distancia(l["verdade"], l["htr"]) / len(l["verdade"]), 3) for l in linhas}
          cer_medio = round(sum(cer_por_linha.values()) / len(cer_por_linha), 3)
          pior_linha = max(cer_por_linha, key=cer_por_linha.get)
          print(cer_por_linha, cer_medio, pior_linha)
      - id: quiz-htr-normalizacao
        type: quiz
        question: O modelo escreveu "Barcelos" onde o manuscrito tem "Barcellos". Como tratar esta diferença na avaliação?
        options:
          - text: Depende da norma de transcrição; se a edição é diplomática, é um erro; se é normalizada, pode não ser.
            correct: true
            feedback: Exato — a métrica só faz sentido em relação a uma norma explícita.
          - text: É sempre um erro grave do modelo.
            feedback: Pode ser uma modernização consistente, aprendida com o ground truth.
          - text: Não interessa, porque ninguém pesquisa nomes de lugares.
            feedback: Os topónimos são das pesquisas mais comuns em arquivos.
    reflection:
      question: >
        Se usasses HTR num fundo documental, que parte do orçamento de tempo
        reservarias para corrigir e validar as transcrições?

  # -------------------------------------------------------------------------
  - id: visao-computacional
    title: Visão computacional
    method: Computer Vision (Visão Computacional)
    duration: 35
    skills: [imagem, modelacao]
    question: >
      Num arquivo de 16 fotografias sem descrição, consegue um programa separar
      as paisagens dos retratos — e quantas vezes se engana?
    intro: >
      A visão computacional ensina computadores a extrair informação de imagens:
      classificar, detetar objetos, segmentar. Os sistemas atuais usam redes
      neuronais; aqui usamos **características** simples, desenhadas à mão, para
      perceber a lógica da classificação e da avaliação.
    learn:
      - type: text
        md: |
          ## Características (features)

          Cada fotografia em \`imagens.json → fotografias\` é uma matriz 10×10.
          Duas características intuitivas:

          - **céu**: brilho médio das 4 linhas de cima menos o das 4 de baixo
            (paisagens têm céu claro e terra escura);
          - **centro**: brilho médio do centro menos o das margens (retratos têm o
            rosto claro ao centro).
      - type: code
        runnable: true
        code: |
          import json
          from humancode import mostrar_imagem

          fotos = json.load(open("dados/imagens.json", encoding="utf-8"))["fotografias"]
          media = lambda vals: sum(vals) / len(vals)

          def ceu(px):
              return media([v for r in px[:4] for v in r]) - media([v for r in px[-4:] for v in r])

          for f in fotos[:4]:
              print(f["id"], f["rotulo"], "céu =", round(ceu(f["pixels"])))
          mostrar_imagem(fotos[0]["pixels"], titulo=f"{fotos[0]['id']} ({fotos[0]['rotulo']})")
          mostrar_imagem(fotos[1]["pixels"], titulo=f"{fotos[1]['id']} ({fotos[1]['rotulo']})")
      - type: callout
        variant: ethics
        title: Classificar pessoas
        md: |
          Sistemas de visão que classificam rostos (género, "etnia", emoções)
          reproduzem enviesamentos dos dados de treino e levantam problemas
          éticos e legais sérios. Em arquivos, prefere tarefas descritivas
          (ex. "há pessoas na imagem") e valida com amostras.
    experiment:
      md: |
        Vê a distribuição da característica "céu" por rótulo num gráfico de pontos.
      code: |
        import json
        from humancode import grafico_pontos
        fotos = json.load(open("dados/imagens.json", encoding="utf-8"))["fotografias"]
        media = lambda vals: sum(vals) / len(vals)
        pontos = []
        for f in fotos:
            px = f["pixels"]
            ceu = media([v for r in px[:4] for v in r]) - media([v for r in px[-4:] for v in r])
            centro = media([px[r][c] for r in range(3, 7) for c in range(3, 7)]) - media([px[0][c] for c in range(10)])
            pontos.append((ceu, centro, f["id"], f["rotulo"]))
        grafico_pontos(pontos, titulo="Duas características por fotografia", eixo_x="céu", eixo_y="centro")
      suggestions:
        - Os dois grupos separam-se bem? Onde traçarias a fronteira?
    apply:
      - id: classificar-fotos
        type: code
        title: Um classificador por regra
        prompt: |
          Escreve \`classificar(px)\` que devolve \`"paisagem"\` se \`ceu(px) > 50\` e
          \`"retrato"\` caso contrário. Aplica-a a todas as fotografias e guarda em
          \`exatidao\` a proporção de fotografias bem classificadas (0 a 1).
        starter: |
          import json
          fotos = json.load(open("dados/imagens.json", encoding="utf-8"))["fotografias"]
          media = lambda vals: sum(vals) / len(vals)

          def ceu(px):
              return media([v for r in px[:4] for v in r]) - media([v for r in px[-4:] for v in r])

        tests: |
          assert classificar(fotos[0]["pixels"]) in ("paisagem", "retrato"), "classificar deve devolver 'paisagem' ou 'retrato'."
          _e = sum(("paisagem" if ceu(f["pixels"]) > 50 else "retrato") == f["rotulo"] for f in fotos) / len(fotos)
          assert abs(exatidao - _e) < 1e-9, f"A exatidão deveria ser {_e}."
        hints:
          - Uma condição if/else dentro da função chega.
          - Conta os acertos com sum(classificar(f["pixels"]) == f["rotulo"] for f in fotos).
        solution: |
          import json
          fotos = json.load(open("dados/imagens.json", encoding="utf-8"))["fotografias"]
          media = lambda vals: sum(vals) / len(vals)

          def ceu(px):
              return media([v for r in px[:4] for v in r]) - media([v for r in px[-4:] for v in r])

          def classificar(px):
              return "paisagem" if ceu(px) > 50 else "retrato"

          acertos = sum(classificar(f["pixels"]) == f["rotulo"] for f in fotos)
          exatidao = acertos / len(fotos)
          print(f"Exatidão: {exatidao:.0%}")
      - id: quiz-visao-treino
        type: quiz
        question: Um classificador acerta 100% nas 16 fotografias com que foi afinado. O que falta saber?
        options:
          - text: Como se comporta em fotografias novas, que não foram usadas para o afinar.
            correct: true
            feedback: Exato. Avalia-se sempre num conjunto de teste separado.
          - text: Nada; 100% é a prova de que funciona.
            feedback: Pode ter decorado as particularidades destas 16 imagens.
          - text: Quanto tempo demorou a correr.
            feedback: A eficiência importa, mas não diz se o classificador generaliza.
    reflection:
      question: >
        Que pergunta sobre um acervo visual da tua área poderia ser respondida
        com classificação automática? Que erros seriam aceitáveis?

  # -------------------------------------------------------------------------
  - id: analise-imagem
    title: Análise computacional de imagens
    method: Image Analysis (Análise Computacional de Imagens)
    duration: 30
    skills: [imagem, visualizacao]
    question: >
      Numa página digitalizada com manchas, onde estão as linhas de texto? Como
      separar a tinta do papel envelhecido?
    intro: >
      A análise de imagem mede propriedades dos píxeis: histogramas de brilho,
      limiares, contornos, perfis de projeção. São os passos que preparam uma
      página para OCR ou que permitem estudar características visuais em série.
    learn:
      - type: text
        md: |
          ## Histograma e limiar

          O **histograma** conta quantos píxeis há em cada intervalo de brilho. Numa
          página, costuma ter dois "montes": tinta (escuro) e papel (claro). Um
          bom **limiar** fica no vale entre eles.

          O **perfil de projeção horizontal** conta, linha a linha, quantos píxeis
          de tinta existem: os picos são linhas de texto.
      - type: code
        runnable: true
        code: |
          import json
          from collections import Counter
          from humancode import mostrar_imagem, grafico_barras

          doc = json.load(open("dados/imagens.json", encoding="utf-8"))["documento"]
          mostrar_imagem(doc, titulo="Página digitalizada (24 × 40 píxeis)")

          hist = Counter(v // 32 * 32 for fila in doc for v in fila)
          grafico_barras({f"{k}–{k + 31}": hist[k] for k in sorted(hist)}, titulo="Histograma de brilho", unidade="píxeis", ordenar=False)
      - type: code
        runnable: true
        caption: Binarizar com um limiar
        code: |
          import json
          from humancode import mostrar_imagem
          doc = json.load(open("dados/imagens.json", encoding="utf-8"))["documento"]
          limiar = 120
          mostrar_imagem([[0 if v < limiar else 255 for v in fila] for fila in doc], titulo=f"Binarizada (limiar {limiar})")
      - type: callout
        variant: tip
        title: Na prática
        md: |
          Bibliotecas como Pillow, scikit-image ou OpenCV fazem estes passos em
          imagens reais (com o método de Otsu para escolher o limiar). A lógica é
          exatamente esta.
    experiment:
      md: |
        Muda o limiar. Com 180, a mancha (em baixo, à direita) passa a contar como
        tinta. Com 60, perdes letras.
      code: |
        import json
        from humancode import mostrar_imagem
        doc = json.load(open("dados/imagens.json", encoding="utf-8"))["documento"]
        for limiar in (60, 180):
            mostrar_imagem([[0 if v < limiar else 255 for v in fila] for fila in doc], titulo=f"Limiar {limiar}")
      suggestions:
        - Experimenta 100 e 140.
    apply:
      - id: perfil-projecao
        type: code
        title: Encontrar as linhas de texto
        prompt: |
          Calcula o perfil de projeção: \`tinta_por_linha\` = lista com o número de
          píxeis com valor **abaixo de 120** em cada linha da imagem \`doc\`.
          Depois guarda em \`linhas_texto\` a lista dos índices das linhas com
          **mais de 10** píxeis de tinta.
        starter: |
          import json
          doc = json.load(open("dados/imagens.json", encoding="utf-8"))["documento"]

        tests: |
          _t = [sum(1 for v in fila if v < 120) for fila in doc]
          assert tinta_por_linha == _t, "tinta_por_linha deve ter, para cada linha, o número de píxeis < 120."
          assert linhas_texto == [i for i, n in enumerate(_t) if n > 10], f"Esperava {[i for i, n in enumerate(_t) if n > 10]}."
          assert linhas_texto == [4, 5, 11, 12, 18, 19], "As linhas de texto da página são 4–5, 11–12 e 18–19."
        hints:
          - "sum(1 for v in fila if v < 120) conta a tinta de uma linha."
          - enumerate(tinta_por_linha) dá o índice e o valor.
        solution: |
          import json
          from humancode import grafico_barras
          doc = json.load(open("dados/imagens.json", encoding="utf-8"))["documento"]
          tinta_por_linha = [sum(1 for v in fila if v < 120) for fila in doc]
          linhas_texto = [i for i, n in enumerate(tinta_por_linha) if n > 10]
          print(linhas_texto)
          grafico_barras({str(i): n for i, n in enumerate(tinta_por_linha)}, titulo="Perfil de projeção", unidade="píxeis de tinta", ordenar=False)
      - id: quiz-limiar
        type: quiz
        question: Numa página com o papel muito manchado, um limiar fixo para toda a imagem falha. Que alternativa faz sentido?
        options:
          - text: Um limiar adaptativo, calculado por zonas da página.
            correct: true
            feedback: Exato — cada zona tem o seu próprio "papel" e a sua "tinta".
          - text: Converter a imagem para cores mais vivas.
            feedback: Não resolve a variação de fundo.
          - text: Desistir da digitalização.
            feedback: Há técnicas próprias para documentos degradados.
    reflection:
      question: >
        Que propriedades visuais (cor, brilho, composição) de um conjunto de
        imagens da tua área gostarias de medir em série?

  # -------------------------------------------------------------------------
  - id: analise-cultural
    title: Análise computacional da cultura
    method: Cultural Analytics (Análise Computacional da Cultura)
    duration: 30
    skills: [imagem, visualizacao]
    question: >
      Em 120 pinturas de 1800 a 1939, as telas ficam mais claras e mais saturadas
      depois do impressionismo? Como ver tendências em milhares de imagens?
    intro: >
      Lev Manovich chamou *cultural analytics* ao estudo de grandes coleções de
      artefactos culturais através de medidas visuais e da sua visualização em
      larga escala. Em vez de escolher obras-primas, olhamos para o conjunto.
    learn:
      - type: text
        md: |
          ## Medidas visuais

          \`dados/pinturas.csv\` tem, para cada pintura (fictícia): \`ano\`, \`genero\`,
          \`brilho\` (0–1), \`saturacao\` (0–1) e \`matiz\` (graus no círculo cromático).
          Estas medidas obtêm-se automaticamente dos píxeis de cada imagem.

          Um gráfico de pontos com **ano × brilho** mostra o conjunto inteiro.
      - type: code
        runnable: true
        code: |
          import csv
          from humancode import grafico_pontos

          with open("dados/pinturas.csv", encoding="utf-8") as f:
              pinturas = list(csv.DictReader(f))
          grafico_pontos([(int(p["ano"]), float(p["brilho"]), p["id"], p["genero"]) for p in pinturas],
                         titulo="Brilho das pinturas ao longo do tempo", eixo_x="ano", eixo_y="brilho")
      - type: callout
        variant: method
        title: O que a coleção representa
        md: |
          Uma tendência numa coleção digitalizada pode refletir o que o museu
          comprou e digitalizou, e não a história da pintura. Descreve sempre a
          origem e os critérios da coleção.
    experiment:
      md: |
        Média de saturação por década. A mudança é gradual ou abrupta?
      code: |
        import csv
        from collections import defaultdict
        from humancode import grafico_linhas
        por_dec = defaultdict(list)
        with open("dados/pinturas.csv", encoding="utf-8") as f:
            for p in csv.DictReader(f):
                por_dec[int(p["ano"]) // 10 * 10].append(float(p["saturacao"]))
        grafico_linhas({d: round(sum(v) / len(v), 3) for d, v in sorted(por_dec.items())}, titulo="Saturação média por década", unidade="0–1")
      suggestions:
        - Troca "saturacao" por "brilho".
        - Separa a série por género.
    apply:
      - id: brilho-periodos
        type: code
        title: Antes e depois de 1870
        prompt: |
          Calcula o brilho médio das pinturas com \`ano <= 1870\` (\`brilho_antes\`) e
          com \`ano > 1870\` (\`brilho_depois\`), ambos arredondados a 3 casas. Guarda
          em \`diferenca\` o valor \`brilho_depois - brilho_antes\`, arredondado a 3 casas.
        starter: |
          import csv
          with open("dados/pinturas.csv", encoding="utf-8") as f:
              pinturas = list(csv.DictReader(f))

        tests: |
          _a = [float(p["brilho"]) for p in pinturas if int(p["ano"]) <= 1870]
          _d = [float(p["brilho"]) for p in pinturas if int(p["ano"]) > 1870]
          _ma, _md = round(sum(_a) / len(_a), 3), round(sum(_d) / len(_d), 3)
          assert abs(brilho_antes - _ma) < 0.0011, f"brilho_antes deveria ser {_ma}."
          assert abs(brilho_depois - _md) < 0.0011, f"brilho_depois deveria ser {_md}."
          assert abs(diferenca - round(_md - _ma, 3)) < 0.0021, "diferenca = brilho_depois - brilho_antes."
        hints:
          - Converte com int(p["ano"]) e float(p["brilho"]).
          - Cria duas listas com list comprehensions e calcula as médias.
        solution: |
          import csv
          with open("dados/pinturas.csv", encoding="utf-8") as f:
              pinturas = list(csv.DictReader(f))
          antes = [float(p["brilho"]) for p in pinturas if int(p["ano"]) <= 1870]
          depois = [float(p["brilho"]) for p in pinturas if int(p["ano"]) > 1870]
          brilho_antes = round(sum(antes) / len(antes), 3)
          brilho_depois = round(sum(depois) / len(depois), 3)
          diferenca = round(brilho_depois - brilho_antes, 3)
          print(brilho_antes, brilho_depois, diferenca)
      - id: quiz-cultural-analytics
        type: quiz
        question: O brilho médio sobe depois de 1870. Que conclusão é mais cautelosa?
        options:
          - text: Nesta coleção, as pinturas posteriores a 1870 são mais claras; falta verificar se a composição por géneros mudou.
            correct: true
            feedback: Exato — se houver mais paisagens depois de 1870, o efeito pode vir do género e não da época.
          - text: O impressionismo tornou toda a pintura mais clara.
            feedback: É uma generalização para além dos dados.
          - text: As medidas de brilho não servem para estudar pintura.
            feedback: Servem, desde que se reconheçam os seus limites.
    reflection:
      question: >
        Que coleção visual (fotografias, cartazes, capas de livros, frames de
        filmes) gostarias de analisar em conjunto? Que medida usarias?

  # -------------------------------------------------------------------------
  - id: analise-multimodal
    title: Análise multimodal
    method: Multimodal Analysis (Análise Multimodal)
    duration: 30
    skills: [imagem, texto]
    question: >
      Nos cartazes políticos de 1974 a 1990, como mudam juntos as palavras, as
      cores e a presença de rostos?
    intro: >
      A análise multimodal estuda como diferentes modos — texto, imagem, cor, som,
      gesto — constroem significado em conjunto. Computacionalmente, significa
      juntar características de várias modalidades na mesma análise.
    learn:
      - type: text
        md: |
          ## Uma tabela, várias modalidades

          \`dados/cartazes.csv\` combina, para 40 cartazes fictícios:

          | modalidade | coluna |
          |---|---|
          | texto | \`slogan\`, \`tema\` |
          | cor | \`cor_dominante\`, \`brilho\` |
          | figura humana | \`tem_rosto\` (0/1) |

          Uma **tabela cruzada** mostra como duas modalidades se combinam.
      - type: code
        runnable: true
        code: |
          import csv
          from collections import Counter
          from humancode import tabela

          with open("dados/cartazes.csv", encoding="utf-8") as f:
              cartazes = list(csv.DictReader(f))
          cruz = Counter((c["tema"], c["cor_dominante"]) for c in cartazes)
          cores = sorted({c["cor_dominante"] for c in cartazes})
          tabela([[t] + [cruz[(t, cor)] for cor in cores] for t in sorted({c["tema"] for c in cartazes})],
                 colunas=["tema"] + cores, titulo="Tema do slogan × cor dominante")
      - type: callout
        variant: method
        title: Codificar a imagem também é interpretar
        md: |
          "Cor dominante" ou "tem rosto" podem vir de visão computacional ou de
          codificação manual. Em ambos os casos, define critérios e verifica a
          concordância, como na análise de conteúdo.
    experiment:
      md: |
        Lista os slogans por cor. Há palavras associadas a cada cor?
      code: |
        import csv
        from collections import defaultdict
        por_cor = defaultdict(set)
        with open("dados/cartazes.csv", encoding="utf-8") as f:
            for c in csv.DictReader(f):
                por_cor[c["cor_dominante"]].add(c["slogan"])
        for cor, s in por_cor.items():
            print(cor, "→", "; ".join(sorted(s)))
      suggestions:
        - Cruza tema com tem_rosto.
    apply:
      - id: rostos-periodo
        type: code
        title: Rostos antes e depois de 1980
        prompt: |
          Calcula a **percentagem** de cartazes com rosto (\`tem_rosto == "1"\`) em
          dois períodos e guarda-a, arredondada a 1 casa, em
          \`pct_rosto = {"1974-1979": ..., "1980-1990": ...}\`.
        starter: |
          import csv
          with open("dados/cartazes.csv", encoding="utf-8") as f:
              cartazes = list(csv.DictReader(f))

        tests: |
          def _p(lst):
              return round(sum(c["tem_rosto"] == "1" for c in lst) / len(lst) * 100, 1)
          _e = {"1974-1979": _p([c for c in cartazes if int(c["ano"]) < 1980]),
                "1980-1990": _p([c for c in cartazes if int(c["ano"]) >= 1980])}
          assert set(pct_rosto) == set(_e), "As chaves devem ser '1974-1979' e '1980-1990'."
          for k in _e:
              assert abs(pct_rosto[k] - _e[k]) < 0.06, f"Para {k} esperava {_e[k]}%."
        hints:
          - Divide os cartazes em duas listas pelo ano.
          - Percentagem = cartazes com rosto / total do período * 100.
        solution: |
          import csv
          with open("dados/cartazes.csv", encoding="utf-8") as f:
              cartazes = list(csv.DictReader(f))

          def pct(lista):
              return round(sum(c["tem_rosto"] == "1" for c in lista) / len(lista) * 100, 1)

          pct_rosto = {
              "1974-1979": pct([c for c in cartazes if int(c["ano"]) < 1980]),
              "1980-1990": pct([c for c in cartazes if int(c["ano"]) >= 1980]),
          }
          print(pct_rosto)
      - id: quiz-multimodal
        type: quiz
        question: Porque analisar texto e imagem em conjunto, e não separadamente?
        options:
          - text: Porque o significado de um cartaz resulta da relação entre slogan, cor e figura — não de cada um isolado.
            correct: true
            feedback: Exato. O mesmo slogan pode ganhar sentidos diferentes com imagens diferentes.
          - text: Porque assim há mais colunas e a análise parece mais completa.
            feedback: Mais variáveis não é o objetivo; a relação entre modos é.
          - text: Porque as imagens não podem ser analisadas sozinhas.
            feedback: Podem; mas perde-se a interação com o texto.
    reflection:
      question: >
        Que objetos multimodais (vídeos, publicações em redes sociais, manuais
        escolares) estudas ou gostarias de estudar? Que modos combinarias?
`,"/content/courses/08-historia-quantitativa-modelacao.yaml":`id: historia-quantitativa-modelacao
order: 8
title: História Quantitativa, Estatística e Modelação
subtitle: Séries históricas, simulações e aprendizagem automática — contar, medir e modelar o passado e o social
description: >
  Sete metodologias quantitativas e computacionais: história quantitativa,
  análise estatística, análise de séries temporais, modelação computacional,
  modelação baseada em agentes, aprendizagem automática e aprendizagem profunda.
  Trabalhamos com registos paroquiais fictícios de 1700–1850, uma epidemia
  simulada, uma cidade de agentes e o corpus de imprensa.
level: Intermédio
language: Python
runtime: python
hours: 8
prerequisite: python-csh
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: historia-quantitativa
    title: História quantitativa
    method: Quantitative History (História Quantitativa)
    duration: 35
    skills: [dados, metodo]
    question: >
      Nos livros de uma paróquia entre 1700 e 1850, em que anos morreu mais gente
      do que nasceu — e coincidem com fomes, guerras ou epidemias conhecidas?
    intro: >
      A história quantitativa (demografia histórica, história económica, história
      serial) transforma fontes repetitivas — registos paroquiais, preços,
      impostos — em séries numéricas que mostram estruturas e conjunturas.
    learn:
      - type: text
        md: |
          ## Da fonte à série

          \`dados/registos_paroquiais.csv\` tem, por ano: \`batismos\`, \`casamentos\`,
          \`obitos\` e \`preco_trigo\` (réis por alqueire, fictício).

          - **Saldo natural** = batismos − óbitos.
          - **Crise de mortalidade**: ano em que os óbitos ultrapassam muito a
            média dos anos à volta (aqui: mais de 1,5 × a média dos 10 anos anteriores).
      - type: code
        runnable: true
        code: |
          import csv
          from humancode import grafico_linhas

          with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
              anos = [{k: int(v) for k, v in l.items()} for l in csv.DictReader(f)]

          grafico_linhas({"batismos": {a["ano"]: a["batismos"] for a in anos},
                          "óbitos": {a["ano"]: a["obitos"] for a in anos}},
                         titulo="Batismos e óbitos por ano", unidade="registos")

          for i in range(10, len(anos)):
              media = sum(a["obitos"] for a in anos[i - 10:i]) / 10
              if anos[i]["obitos"] > 1.5 * media:
                  print(f"{anos[i]['ano']}: {anos[i]['obitos']} óbitos (média anterior {media:.0f})")
      - type: callout
        variant: method
        title: A fonte tem lacunas
        md: |
          Os registos paroquiais sub-registam crianças que morriam antes do
          batismo, mudam com o pároco e podem ter anos perdidos. Antes de calcular,
          faz a **crítica da fonte**: o que ficou registado, por quem e porquê?
    experiment:
      md: |
        Relaciona os preços do trigo com os óbitos. Os anos caros são anos de morte?
      code: |
        import csv
        from humancode import grafico_pontos
        with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
            anos = [{k: int(v) for k, v in l.items()} for l in csv.DictReader(f)]
        grafico_pontos([(a["preco_trigo"], a["obitos"], str(a["ano"])) for a in anos],
                       titulo="Preço do trigo × óbitos (1700–1850)", eixo_x="preço do trigo", eixo_y="óbitos")
      suggestions:
        - Faz o mesmo com os casamentos. Adiam-se casamentos em anos de crise?
    apply:
      - id: saldo-natural
        type: code
        title: Anos de saldo negativo
        prompt: |
          Cria \`saldo\`, um dicionário \`{ano: batismos - obitos}\`, e \`anos_negativos\`,
          a lista (por ordem cronológica) dos anos com saldo **negativo**.
        starter: |
          import csv
          with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
              anos = [{k: int(v) for k, v in l.items()} for l in csv.DictReader(f)]

        tests: |
          _s = {a["ano"]: a["batismos"] - a["obitos"] for a in anos}
          assert saldo == _s, "saldo deve ter batismos - óbitos para cada ano."
          assert anos_negativos == sorted(a for a, v in _s.items() if v < 0), f"Esperava {sorted(a for a, v in _s.items() if v < 0)}."
          assert 1755 in anos_negativos and 1810 in anos_negativos
        hints:
          - "Uma dict comprehension: {a['ano']: ... for a in anos}"
          - Filtra os anos com valor < 0 e ordena com sorted().
        solution: |
          import csv
          with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
              anos = [{k: int(v) for k, v in l.items()} for l in csv.DictReader(f)]
          saldo = {a["ano"]: a["batismos"] - a["obitos"] for a in anos}
          anos_negativos = sorted(ano for ano, v in saldo.items() if v < 0)
          print(anos_negativos)
      - id: quiz-fonte-serial
        type: quiz
        question: Em 1810 o número de batismos cai para metade. Antes de falar numa quebra de natalidade, o que verificas?
        options:
          - text: Se houve perda de registos, mudança de pároco ou fuga da população (as invasões francesas são de 1809–1811).
            correct: true
            feedback: Exato — a crítica da fonte vem antes da interpretação demográfica.
          - text: Nada; os números falam por si.
            feedback: Uma série histórica é sempre mediada pela forma como foi produzida.
          - text: Se o gráfico usa a cor certa.
            feedback: A apresentação vem depois da crítica da fonte.
    reflection:
      question: >
        Que fonte serial da tua área (registos, inventários, matrículas, atas)
        poderia ser transformada numa série? Que lacunas terias de declarar?

  # -------------------------------------------------------------------------
  - id: analise-estatistica
    title: Análise estatística
    method: Statistical Analysis (Análise Estatística)
    duration: 35
    skills: [dados, metodo]
    question: >
      Os anos de trigo caro são também anos de mais óbitos? Quão forte é essa
      relação — e o que não podemos concluir dela?
    intro: >
      A análise estatística descreve dados (média, desvio-padrão), mede relações
      (correlação, regressão) e avalia se um padrão podia ter surgido por acaso.
      O módulo \`statistics\` do Python cobre o essencial.
    learn:
      - type: text
        md: |
          ## Medidas essenciais

          | Medida | Função | Pergunta |
          |---|---|---|
          | média | \`statistics.mean\` | valor típico |
          | mediana | \`statistics.median\` | valor central, robusto a extremos |
          | desvio-padrão | \`statistics.stdev\` | dispersão |
          | correlação de Pearson | \`statistics.correlation\` | relação linear (−1 a 1) |
          | regressão linear | \`statistics.linear_regression\` | quanto muda *y* quando *x* sobe 1 |
      - type: code
        runnable: true
        code: |
          import csv, statistics as st

          with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
              anos = [{k: int(v) for k, v in l.items()} for l in csv.DictReader(f)]
          obitos = [a["obitos"] for a in anos]
          preco = [a["preco_trigo"] for a in anos]

          print("Óbitos — média:", round(st.mean(obitos), 1), "| mediana:", st.median(obitos), "| desvio-padrão:", round(st.stdev(obitos), 1))
          r = st.correlation(preco, obitos)
          print("Correlação preço × óbitos:", round(r, 2))
          reg = st.linear_regression(preco, obitos)
          print(f"Cada 100 réis a mais ↔ {reg.slope * 100:.1f} óbitos a mais (em média)")
      - type: callout
        variant: method
        title: Correlação não é causalidade
        md: |
          Preço e óbitos podem subir juntos porque ambos respondem a uma terceira
          causa (más colheitas, guerra) — ou porque a população cresce no período.
          A estatística mede associações; a explicação exige teoria e fontes.
    experiment:
      md: |
        Retira a tendência: compara apenas anos vizinhos (variação de um ano para
        o seguinte). A correlação mantém-se?
      code: |
        import csv, statistics as st
        with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
            anos = [{k: int(v) for k, v in l.items()} for l in csv.DictReader(f)]
        dp = [b["preco_trigo"] - a["preco_trigo"] for a, b in zip(anos, anos[1:])]
        do = [b["obitos"] - a["obitos"] for a, b in zip(anos, anos[1:])]
        print("Correlação das variações anuais:", round(st.correlation(dp, do), 2))
      suggestions:
        - Calcula a correlação entre preço e casamentos.
    apply:
      - id: correlacao-casamentos
        type: code
        title: Preço e casamentos
        prompt: |
          Calcula \`r_casamentos\`, a correlação de Pearson entre \`preco_trigo\` e
          \`casamentos\`, arredondada a 2 casas. Guarda em \`sentido\` a string
          \`"negativa"\` se \`r_casamentos < 0\`, ou \`"positiva"\` caso contrário.
        starter: |
          import csv, statistics as st
          with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
              anos = [{k: int(v) for k, v in l.items()} for l in csv.DictReader(f)]

        tests: |
          import statistics as _st
          _r = round(_st.correlation([a["preco_trigo"] for a in anos], [a["casamentos"] for a in anos]), 2)
          assert abs(r_casamentos - _r) < 0.006, f"A correlação deveria ser {_r}."
          assert sentido == ("negativa" if _r < 0 else "positiva"), "sentido deve corresponder ao sinal da correlação."
        hints:
          - Cria as duas listas com list comprehensions.
          - st.correlation(x, y) calcula o r de Pearson.
        solution: |
          import csv, statistics as st
          with open("dados/registos_paroquiais.csv", encoding="utf-8") as f:
              anos = [{k: int(v) for k, v in l.items()} for l in csv.DictReader(f)]
          r_casamentos = round(st.correlation([a["preco_trigo"] for a in anos], [a["casamentos"] for a in anos]), 2)
          sentido = "negativa" if r_casamentos < 0 else "positiva"
          print(r_casamentos, sentido)
      - id: quiz-mediana
        type: quiz
        question: Num ano de crise, os óbitos triplicam. Que medida do "valor típico" é menos afetada por esse ano?
        options:
          - text: A mediana.
            correct: true
            feedback: Certo — a mediana só depende da posição central, não dos valores extremos.
          - text: A média.
            feedback: A média é puxada pelos valores extremos.
          - text: O máximo.
            feedback: O máximo é precisamente o ano de crise.
    reflection:
      question: >
        Que relação entre duas variáveis da tua área gostarias de medir? Que
        terceira variável poderia explicar ambas?

  # -------------------------------------------------------------------------
  - id: series-temporais
    title: Análise de séries temporais
    method: Time Series Analysis (Análise de Séries Temporais)
    duration: 35
    skills: [dados, visualizacao]
    question: >
      Nos óbitos mensais de 1800 a 1809, o que é tendência, o que é estação do
      ano e o que é acontecimento excecional?
    intro: >
      Uma série temporal é uma sequência de valores ordenados no tempo. A sua
      análise separa três componentes: **tendência** (evolução de longo prazo),
      **sazonalidade** (padrão que se repete) e **resíduo** (o inesperado).
    learn:
      - type: text
        md: |
          ## Média móvel e perfil sazonal

          - A **média móvel de 12 meses** alisa a sazonalidade e revela a tendência.
          - O **perfil sazonal** é a média de cada mês do ano ao longo de todos os anos.
          - Os **resíduos** grandes (valor observado muito acima do esperado)
            assinalam acontecimentos.
      - type: code
        runnable: true
        code: |
          import csv
          from humancode import grafico_linhas

          with open("dados/obitos_mensais.csv", encoding="utf-8") as f:
              serie = [(int(l["ano"]), int(l["mes"]), int(l["obitos"])) for l in csv.DictReader(f)]
          valores = [v for _, _, v in serie]
          t = list(range(1, len(valores) + 1))
          movel = {i + 1: round(sum(valores[i - 11:i + 1]) / 12, 1) for i in range(11, len(valores))}
          grafico_linhas({"observado": dict(zip(t, valores)), "média móvel (12 meses)": movel},
                         titulo="Óbitos mensais, 1800–1809 (mês 1 = jan. 1800)", unidade="óbitos")
      - type: callout
        variant: tip
        title: Ferramentas
        md: |
          Em projetos reais, *pandas* (\`rolling\`, \`resample\`) e *statsmodels*
          (\`seasonal_decompose\`) fazem isto em poucas linhas. Perceber o cálculo à
          mão ajuda a escolher os parâmetros.
    experiment:
      md: |
        Procura os meses com valores muito acima da média móvel (resíduos).
      code: |
        import csv
        with open("dados/obitos_mensais.csv", encoding="utf-8") as f:
            serie = [(int(l["ano"]), int(l["mes"]), int(l["obitos"])) for l in csv.DictReader(f)]
        valores = [v for _, _, v in serie]
        for i in range(11, len(serie)):
            media = sum(valores[i - 11:i + 1]) / 12
            if valores[i] > 1.4 * media:
                print(f"{serie[i][1]:02d}/{serie[i][0]}: {valores[i]} (média móvel {media:.1f})")
      suggestions:
        - Muda o fator 1.4 para 1.3. O que aparece?
    apply:
      - id: perfil-sazonal
        type: code
        title: O perfil sazonal
        prompt: |
          Calcula \`perfil\`: dicionário \`{mês (1–12): média dos óbitos desse mês nos 10 anos}\`,
          arredondada a 1 casa. Guarda em \`mes_pico\` o mês com maior média.
        starter: |
          import csv
          with open("dados/obitos_mensais.csv", encoding="utf-8") as f:
              serie = [(int(l["ano"]), int(l["mes"]), int(l["obitos"])) for l in csv.DictReader(f)]

        tests: |
          _p = {m: round(sum(v for _, mm, v in serie if mm == m) / sum(1 for _, mm, _ in serie if mm == m), 1) for m in range(1, 13)}
          assert set(perfil) == set(range(1, 13)), "perfil deve ter os 12 meses (números 1 a 12)."
          for m in _p:
              assert abs(perfil[m] - _p[m]) < 0.06, f"A média do mês {m} deveria ser {_p[m]}."
          assert mes_pico == max(_p, key=_p.get), "mes_pico deve ser o mês com maior média."
        hints:
          - Agrupa os valores por mês com um defaultdict(list).
          - Para cada mês, média = soma / número de anos.
        solution: |
          import csv
          from collections import defaultdict
          from humancode import grafico_barras
          with open("dados/obitos_mensais.csv", encoding="utf-8") as f:
              serie = [(int(l["ano"]), int(l["mes"]), int(l["obitos"])) for l in csv.DictReader(f)]
          por_mes = defaultdict(list)
          for _, mes, v in serie:
              por_mes[mes].append(v)
          perfil = {m: round(sum(v) / len(v), 1) for m, v in sorted(por_mes.items())}
          mes_pico = max(perfil, key=perfil.get)
          print(perfil, mes_pico)
          grafico_barras({str(m): v for m, v in perfil.items()}, titulo="Perfil sazonal dos óbitos", unidade="óbitos/mês", ordenar=False)
      - id: quiz-sazonalidade
        type: quiz
        question: Os óbitos de janeiro são sempre mais altos do que os de julho. Isto é…
        options:
          - text: Sazonalidade — um padrão que se repete todos os anos.
            correct: true
            feedback: Certo. Para comparar anos, compara-se janeiro com janeiro, ou usam-se séries dessazonalizadas.
          - text: Uma tendência de longo prazo.
            feedback: A tendência é a evolução de vários anos, não a diferença entre meses.
          - text: Uma crise de mortalidade.
            feedback: Uma crise é excecional; a sazonalidade é regular.
    reflection:
      question: >
        Que fenómeno da tua área tem sazonalidade (calendário escolar, agrícola,
        litúrgico, eleitoral)? Como a separarias da tendência?

  # -------------------------------------------------------------------------
  - id: modelacao-computacional
    title: Modelação computacional
    method: Computational Modeling (Modelação Computacional)
    duration: 35
    skills: [modelacao, logica]
    question: >
      Numa cidade de 10 000 habitantes, quando atingiria o pico uma epidemia —
      e quanto o atrasaria reduzir os contactos?
    intro: >
      Um modelo computacional é uma representação simplificada de um sistema,
      escrita como regras que o computador executa. Serve para explorar
      cenários ("e se…?"), não para prever o futuro com certeza. O modelo SIR é
      um clássico da epidemiologia histórica.
    learn:
      - type: text
        md: |
          ## O modelo SIR

          A população divide-se em **S**uscetíveis, **I**nfetados e **R**ecuperados.
          Em cada dia:

          - novos infetados = β × S × I / N
          - novos recuperados = γ × I

          β (*beta*) é a taxa de contágio; γ (*gamma*) a taxa de recuperação
          (1/γ = duração média da doença em dias).
      - type: code
        runnable: true
        code: |
          from humancode import grafico_linhas

          def sir(N=10000, I0=1, beta=0.3, gamma=0.1, dias=160):
              S, I, R = N - I0, I0, 0
              hist = {"S": {}, "I": {}, "R": {}}
              for d in range(dias):
                  novos = beta * S * I / N
                  recup = gamma * I
                  S, I, R = S - novos, I + novos - recup, R + recup
                  for k, v in zip("SIR", (S, I, R)):
                      hist[k][d] = round(v)
              return hist

          h = sir()
          pico = max(h["I"], key=h["I"].get)
          print(f"Pico no dia {pico}, com {h['I'][pico]} pessoas infetadas ao mesmo tempo")
          grafico_linhas({"Suscetíveis": h["S"], "Infetados": h["I"], "Recuperados": h["R"]},
                         titulo="Modelo SIR (β = 0,3; γ = 0,1)", unidade="pessoas")
      - type: callout
        variant: method
        title: Todos os modelos estão errados…
        md: |
          …mas alguns são úteis (George Box). Um modelo deve ser **explícito**
          nos pressupostos (população homogénea, sem nascimentos, contactos ao
          acaso) e **testado** contra dados históricos antes de servir de argumento.
    experiment:
      md: |
        Compara cenários: reduz β (menos contactos) e vê o pico achatar-se e atrasar-se.
      code: |
        from humancode import grafico_linhas

        def infetados(beta, gamma=0.1, N=10000, dias=200):
            S, I = N - 1, 1
            out = {}
            for d in range(dias):
                novos = beta * S * I / N
                S, I = S - novos, I + novos - gamma * I
                out[d] = round(I)
            return out

        grafico_linhas({f"β = {b}": infetados(b) for b in (0.3, 0.2, 0.15)},
                       titulo="Infetados em três cenários", unidade="pessoas")
      suggestions:
        - Que valor de β faz a epidemia não arrancar? (Pista — β/γ < 1.)
    apply:
      - id: cenario-sir
        type: code
        title: Comparar dois cenários
        prompt: |
          Usa a função \`sir\` dada para dois cenários (β = 0.3 e β = 0.2, γ = 0.1).
          Para cada um, encontra o **dia do pico** de infetados. Guarda
          \`pico_03\`, \`pico_02\` e \`atraso = pico_02 - pico_03\`.
        starter: |
          def sir(beta, gamma=0.1, N=10000, I0=1, dias=200):
              S, I, R = N - I0, I0, 0
              infetados = {}
              for d in range(dias):
                  novos = beta * S * I / N
                  recup = gamma * I
                  S, I, R = S - novos, I + novos - recup, R + recup
                  infetados[d] = I
              return infetados

        tests: |
          _a, _b = sir(0.3), sir(0.2)
          _pa, _pb = max(_a, key=_a.get), max(_b, key=_b.get)
          assert pico_03 == _pa, f"O pico com β = 0.3 é no dia {_pa}."
          assert pico_02 == _pb, f"O pico com β = 0.2 é no dia {_pb}."
          assert atraso == _pb - _pa, "atraso = pico_02 - pico_03."
        hints:
          - i = sir(0.3) devolve um dicionário {dia: infetados}.
          - max(i, key=i.get) devolve o dia com mais infetados.
        solution: |
          def sir(beta, gamma=0.1, N=10000, I0=1, dias=200):
              S, I, R = N - I0, I0, 0
              infetados = {}
              for d in range(dias):
                  novos = beta * S * I / N
                  recup = gamma * I
                  S, I, R = S - novos, I + novos - recup, R + recup
                  infetados[d] = I
              return infetados

          a, b = sir(0.3), sir(0.2)
          pico_03 = max(a, key=a.get)
          pico_02 = max(b, key=b.get)
          atraso = pico_02 - pico_03
          print(pico_03, pico_02, atraso)
      - id: quiz-modelo
        type: quiz
        question: Para que serve um modelo SIR numa investigação histórica sobre a peste de 1599?
        options:
          - text: Para testar se os padrões das fontes (ritmo das mortes, duração) são compatíveis com hipóteses de contágio.
            correct: true
            feedback: Exato — o modelo é um instrumento para pensar e confrontar hipóteses com as fontes.
          - text: Para saber exatamente quantas pessoas morreram.
            feedback: O modelo não substitui as fontes; depende de parâmetros que é preciso estimar.
          - text: Para provar que a epidemia aconteceu.
            feedback: A existência da epidemia prova-se com fontes, não com simulações.
    reflection:
      question: >
        Que processo social ou histórico gostarias de modelar? Quais seriam as
        regras mínimas do modelo e os pressupostos mais frágeis?

  # -------------------------------------------------------------------------
  - id: modelacao-agentes
    title: Modelação baseada em agentes
    method: Agent-Based Modeling (Modelação Baseada em Agentes)
    duration: 40
    skills: [modelacao, logica]
    question: >
      Se cada morador só quer que um terço dos vizinhos seja "como ele", que
      cidade emerge ao fim de algumas rondas de mudanças de casa?
    intro: >
      Na modelação baseada em agentes, simulam-se indivíduos com regras simples e
      observa-se o padrão coletivo que emerge. O modelo de segregação de Thomas
      Schelling (1971) mostra que preferências moderadas podem gerar segregação
      forte.
    learn:
      - type: text
        md: |
          ## O modelo de Schelling

          - Uma grelha de casas: grupo A, grupo B ou casa vazia.
          - Cada agente olha para os 8 vizinhos. Se a proporção de vizinhos do
            seu grupo for menor do que o **limiar** (ex. 1/3), está insatisfeito.
          - Os insatisfeitos mudam-se para uma casa vazia ao acaso.
          - Repete-se até todos estarem satisfeitos (ou um número de rondas).

          Medimos a **semelhança média**: a proporção média de vizinhos do mesmo grupo.
      - type: code
        runnable: true
        code: |
          import random
          from humancode import mostrar_imagem, grafico_linhas

          rnd = random.Random(3)
          N, limiar = 20, 1 / 3
          casas = ["A"] * 180 + ["B"] * 180 + ["."] * 40
          rnd.shuffle(casas)
          g = [casas[i * N:(i + 1) * N] for i in range(N)]

          def vizinhos(g, r, c):
              return [g[i][j] for i in range(r - 1, r + 2) for j in range(c - 1, c + 2)
                      if (i, j) != (r, c) and 0 <= i < N and 0 <= j < N and g[i][j] != "."]

          def semelhanca(g):
              vals = []
              for r in range(N):
                  for c in range(N):
                      if g[r][c] != ".":
                          v = vizinhos(g, r, c)
                          if v:
                              vals.append(sum(x == g[r][c] for x in v) / len(v))
              return sum(vals) / len(vals)

          cor = {"A": 30, "B": 170, ".": 255}
          mostrar_imagem([[cor[x] for x in fila] for fila in g], titulo="Ronda 0")
          evolucao = {0: round(semelhanca(g), 3)}
          for ronda in range(1, 9):
              vazias = [(r, c) for r in range(N) for c in range(N) if g[r][c] == "."]
              for r in range(N):
                  for c in range(N):
                      if g[r][c] != ".":
                          v = vizinhos(g, r, c)
                          if v and sum(x == g[r][c] for x in v) / len(v) < limiar:
                              k = rnd.randrange(len(vazias))
                              nr, nc = vazias[k]
                              g[nr][nc], g[r][c] = g[r][c], "."
                              vazias[k] = (r, c)
              evolucao[ronda] = round(semelhanca(g), 3)
          mostrar_imagem([[cor[x] for x in fila] for fila in g], titulo="Ronda 8")
          grafico_linhas(evolucao, titulo="Semelhança média dos vizinhos", unidade="proporção")
          print(evolucao)
      - type: callout
        variant: method
        title: Emergência não é explicação completa
        md: |
          O modelo mostra que a segregação **pode** emergir sem racismo forte. Não
          mostra que é assim que ela emerge numa cidade real — aí contam também o
          mercado da habitação, as políticas públicas e a discriminação.
    experiment:
      md: |
        Compara três limiares de tolerância. A segregação final cresce de forma
        proporcional ao limiar?
      code: |
        import random
        from humancode import grafico_linhas

        def simular(limiar, rondas=8, N=20, semente=3):
            rnd = random.Random(semente)
            casas = ["A"] * 180 + ["B"] * 180 + ["."] * 40
            rnd.shuffle(casas)
            g = [casas[i * N:(i + 1) * N] for i in range(N)]
            viz = lambda r, c: [g[i][j] for i in range(r - 1, r + 2) for j in range(c - 1, c + 2)
                                if (i, j) != (r, c) and 0 <= i < N and 0 <= j < N and g[i][j] != "."]
            def sem():
                v = [sum(x == g[r][c] for x in viz(r, c)) / len(viz(r, c)) for r in range(N) for c in range(N) if g[r][c] != "." and viz(r, c)]
                return round(sum(v) / len(v), 3)
            hist = {0: sem()}
            for k in range(1, rondas + 1):
                vazias = [(r, c) for r in range(N) for c in range(N) if g[r][c] == "."]
                for r in range(N):
                    for c in range(N):
                        v = viz(r, c) if g[r][c] != "." else []
                        if v and sum(x == g[r][c] for x in v) / len(v) < limiar:
                            i = rnd.randrange(len(vazias)); nr, nc = vazias[i]
                            g[nr][nc], g[r][c] = g[r][c], "."; vazias[i] = (r, c)
                hist[k] = sem()
            return hist

        grafico_linhas({f"limiar {l}": simular(l) for l in (0.2, 0.33, 0.5)},
                       titulo="Semelhança média com diferentes limiares de tolerância", unidade="proporção")
      suggestions:
        - Acrescenta o limiar 0.6 à lista.
        - Muda a semente (semente=3) para ver se o padrão se mantém.
    apply:
      - id: semelhanca-grelha
        type: code
        title: Medir a semelhança
        prompt: |
          Escreve \`semelhanca(g)\` para a pequena grelha \`bairro\`: para cada casa
          ocupada com pelo menos um vizinho ocupado, calcula a proporção de
          vizinhos (dos 8 à volta, dentro da grelha, sem contar casas vazias ".")
          do mesmo grupo; devolve a **média** dessas proporções. Guarda em
          \`valor\` o resultado para \`bairro\`, arredondado a 3 casas.
        starter: |
          bairro = [
              list("AAB."),
              list("AABB"),
              list(".ABB"),
          ]

        tests: |
          assert valor == 0.734, f"Para o bairro dado, a semelhança média é 0.734; obtiveste {valor}."
          assert round(semelhanca([list("AB"), list("BA")]), 3) == 0.333, "Numa grelha AB/BA cada casa tem 1 igual em 3 vizinhos."
        hints:
          - Percorre linhas r e colunas c; ignora casas com ".".
          - Os vizinhos são as casas (i, j) com i em r-1..r+1 e j em c-1..c+1, exceto (r, c), dentro dos limites.
          - Calcula a proporção de iguais e guarda numa lista; no fim faz a média.
        solution: |
          bairro = [
              list("AAB."),
              list("AABB"),
              list(".ABB"),
          ]

          def semelhanca(g):
              linhas, colunas = len(g), len(g[0])
              props = []
              for r in range(linhas):
                  for c in range(colunas):
                      if g[r][c] == ".":
                          continue
                      viz = [g[i][j] for i in range(r - 1, r + 2) for j in range(c - 1, c + 2)
                             if (i, j) != (r, c) and 0 <= i < linhas and 0 <= j < colunas and g[i][j] != "."]
                      if viz:
                          props.append(sum(v == g[r][c] for v in viz) / len(viz))
              return sum(props) / len(props)

          valor = round(semelhanca(bairro), 3)
          print(valor)
      - id: quiz-emergencia
        type: quiz
        question: O que significa dizer que a segregação é uma propriedade "emergente" no modelo de Schelling?
        options:
          - text: O padrão coletivo resulta das interações entre agentes e não está escrito nas regras individuais.
            correct: true
            feedback: Exato — nenhum agente quer viver num bairro segregado, mas é isso que acontece.
          - text: Que a segregação aparece de repente, sem causa.
            feedback: "Tem causa: a soma das decisões individuais."
          - text: Que o modelo foi programado para produzir segregação.
            feedback: As regras só falam de preferências locais moderadas.
    reflection:
      question: >
        Que fenómeno coletivo da tua área poderia emergir de decisões individuais
        simples? Que regra darias aos agentes?

  # -------------------------------------------------------------------------
  - id: aprendizagem-automatica
    title: Aprendizagem automática
    method: Machine Learning (Aprendizagem Automática)
    duration: 40
    skills: [modelacao, texto]
    question: >
      Pode um programa aprender, a partir de notícias já classificadas, a
      atribuir o tema certo a notícias novas — e como sabemos se acerta?
    intro: >
      Em aprendizagem automática supervisionada, um modelo aprende com exemplos
      rotulados (treino) e é avaliado em exemplos que nunca viu (teste). Usamos
      um classificador **Naive Bayes**, simples e transparente, sobre o corpus
      de imprensa.
    learn:
      - type: text
        md: |
          ## Treino, teste e avaliação

          1. Dividir os dados: aqui, artigos com \`id\` par → treino; ímpar → teste.
          2. **Treinar**: contar a frequência de cada palavra em cada tema.
          3. **Prever**: para um artigo novo, escolher o tema em que as suas
             palavras são mais prováveis.
          4. **Avaliar**: exatidão e matriz de confusão (que temas se confundem).
      - type: code
        runnable: true
        code: |
          import csv, re, math
          from collections import Counter, defaultdict

          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))
          treino = [a for a in artigos if int(a["id"]) % 2 == 0]
          teste = [a for a in artigos if int(a["id"]) % 2 == 1]
          tok = lambda t: re.findall(r"\\w+", t.lower())

          palavras = defaultdict(Counter)
          docs_tema = Counter()
          for a in treino:
              palavras[a["tema"]].update(tok(a["texto"]))
              docs_tema[a["tema"]] += 1
          vocab = {w for c in palavras.values() for w in c}

          def prever(texto):
              def score(t):
                  total = sum(palavras[t].values())
                  s = math.log(docs_tema[t] / len(treino))
                  for w in tok(texto):
                      s += math.log((palavras[t][w] + 1) / (total + len(vocab)))
                  return s
              return max(palavras, key=score)

          print(len(treino), "artigos de treino;", len(teste), "de teste")
          print("Previsão:", prever("A renda da casa subiu e as famílias foram despejadas"))
          print("Previsão:", prever("Os incêndios e a seca afetam a floresta"))
      - type: callout
        variant: ethics
        title: Quem rotulou os dados?
        md: |
          O modelo aprende as categorias (e os enviesamentos) de quem rotulou os
          exemplos. Documenta o processo de rotulagem e avalia os erros por
          categoria, não só a exatidão global.
    experiment:
      md: |
        Escreve frases tuas e vê o que o modelo prevê. Onde falha?
      code: |
        import csv, re, math
        from collections import Counter, defaultdict
        with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
            artigos = list(csv.DictReader(f))
        tok = lambda t: re.findall(r"\\w+", t.lower())
        palavras, docs = defaultdict(Counter), Counter()
        for a in artigos:
            palavras[a["tema"]].update(tok(a["texto"])); docs[a["tema"]] += 1
        vocab = {w for c in palavras.values() for w in c}
        def prever(texto):
            return max(palavras, key=lambda t: math.log(docs[t]) + sum(math.log((palavras[t][w] + 1) / (sum(palavras[t].values()) + len(vocab))) for w in tok(texto)))
        for frase in ["Os estudantes ocuparam a faculdade", "O hotel despediu os trabalhadores", "O rio voltou a transbordar"]:
            print(prever(frase), "←", frase)
      suggestions:
        - Escreve uma frase ambígua entre trabalho e turismo.
    apply:
      - id: avaliar-classificador
        type: code
        title: Avaliar no conjunto de teste
        prompt: |
          Com a função \`prever\` já treinada, aplica-a a todos os artigos de \`teste\`.
          Guarda:

          - \`exatidao\`: proporção de previsões iguais ao \`tema\` verdadeiro;
          - \`erros\`: lista de pares \`(tema verdadeiro, tema previsto)\` dos artigos mal classificados.
        starter: |
          import csv, re, math
          from collections import Counter, defaultdict

          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))
          treino = [a for a in artigos if int(a["id"]) % 2 == 0]
          teste = [a for a in artigos if int(a["id"]) % 2 == 1]
          tok = lambda t: re.findall(r"\\w+", t.lower())
          palavras, docs_tema = defaultdict(Counter), Counter()
          for a in treino:
              palavras[a["tema"]].update(tok(a["texto"]))
              docs_tema[a["tema"]] += 1
          vocab = {w for c in palavras.values() for w in c}

          def prever(texto):
              def score(t):
                  total = sum(palavras[t].values())
                  return math.log(docs_tema[t] / len(treino)) + sum(math.log((palavras[t][w] + 1) / (total + len(vocab))) for w in tok(texto))
              return max(palavras, key=score)

        tests: |
          _p = [(a["tema"], prever(a["texto"])) for a in teste]
          _e = sum(v == p for v, p in _p) / len(_p)
          assert abs(exatidao - _e) < 1e-9, f"A exatidão deveria ser {_e:.3f}."
          assert sorted(erros) == sorted([(v, p) for v, p in _p if v != p]), "erros deve ter os pares (verdadeiro, previsto) dos artigos mal classificados."
        hints:
          - Percorre teste e chama prever(a["texto"]).
          - Compara com a["tema"]; conta os acertos e guarda os erros numa lista.
        solution: |
          import csv, re, math
          from collections import Counter, defaultdict

          with open("dados/corpus_imprensa.csv", encoding="utf-8") as f:
              artigos = list(csv.DictReader(f))
          treino = [a for a in artigos if int(a["id"]) % 2 == 0]
          teste = [a for a in artigos if int(a["id"]) % 2 == 1]
          tok = lambda t: re.findall(r"\\w+", t.lower())
          palavras, docs_tema = defaultdict(Counter), Counter()
          for a in treino:
              palavras[a["tema"]].update(tok(a["texto"]))
              docs_tema[a["tema"]] += 1
          vocab = {w for c in palavras.values() for w in c}

          def prever(texto):
              def score(t):
                  total = sum(palavras[t].values())
                  return math.log(docs_tema[t] / len(treino)) + sum(math.log((palavras[t][w] + 1) / (total + len(vocab))) for w in tok(texto))
              return max(palavras, key=score)

          acertos, erros = 0, []
          for a in teste:
              p = prever(a["texto"])
              if p == a["tema"]:
                  acertos += 1
              else:
                  erros.append((a["tema"], p))
          exatidao = acertos / len(teste)
          print(f"Exatidão: {exatidao:.0%}", erros)
      - id: quiz-teste
        type: quiz
        question: Porque se avalia o modelo em artigos que não foram usados no treino?
        options:
          - text: Para estimar como se comportará com dados novos, e não apenas se "decorou" os exemplos.
            correct: true
            feedback: Exato — avaliar no treino dá resultados otimistas (sobreajustamento).
          - text: Porque o treino demora demasiado tempo.
            feedback: A razão é estatística, não de tempo.
          - text: Para ter mais dados de treino.
            feedback: Separar um teste reduz o treino; vale a pena pela avaliação honesta.
    reflection:
      question: >
        Que classificação repetitiva da tua investigação poderia ser apoiada por
        aprendizagem automática? Quantos exemplos rotulados conseguirias produzir?

  # -------------------------------------------------------------------------
  - id: aprendizagem-profunda
    title: Aprendizagem profunda
    method: Deep Learning (Aprendizagem Profunda)
    duration: 40
    skills: [modelacao, imagem]
    question: >
      O que acontece, por dentro, quando uma rede neuronal aprende a distinguir
      paisagens de retratos a partir dos píxeis?
    intro: >
      A aprendizagem profunda usa redes neuronais com várias camadas que aprendem
      as suas próprias características a partir dos dados brutos. É a tecnologia
      por trás do HTR moderno, da visão computacional e dos grandes modelos de
      linguagem. Aqui treinamos uma rede minúscula, à mão, para ver o mecanismo.
    learn:
      - type: text
        md: |
          ## Um neurónio

          Um neurónio artificial faz uma **soma pesada** das entradas, junta um
          **viés** e passa o resultado por uma função de ativação (aqui, a sigmoide,
          que devolve um valor entre 0 e 1):

          \`saída = sigmoide(w1·x1 + w2·x2 + … + viés)\`

          Uma rede tem camadas de neurónios. **Treinar** é ajustar os pesos, pouco a
          pouco, para reduzir o erro (descida do gradiente com retropropagação).
      - type: code
        runnable: true
        code: |
          import json, math, random

          fotos = json.load(open("dados/imagens.json", encoding="utf-8"))["fotografias"]
          X = [[v / 255 for fila in f["pixels"] for v in fila] for f in fotos]   # 100 entradas
          y = [1 if f["rotulo"] == "paisagem" else 0 for f in fotos]
          treino, teste = list(range(12)), list(range(12, 16))

          rnd = random.Random(0)
          H = 3                                                       # neurónios escondidos
          W1 = [[rnd.uniform(-0.1, 0.1) for _ in range(100)] for _ in range(H)]
          b1 = [0.0] * H
          W2 = [rnd.uniform(-0.1, 0.1) for _ in range(H)]
          b2 = 0.0
          sig = lambda z: 1 / (1 + math.exp(-z))

          def frente(x):
              h = [sig(sum(w * xi for w, xi in zip(W1[j], x)) + b1[j]) for j in range(H)]
              return h, sig(sum(w * hj for w, hj in zip(W2, h)) + b2)

          taxa = 0.5
          for epoca in range(60):
              erro = 0
              for i in treino:
                  h, out = frente(X[i])
                  erro += (out - y[i]) ** 2
                  d_out = (out - y[i]) * out * (1 - out)
                  for j in range(H):
                      d_h = d_out * W2[j] * h[j] * (1 - h[j])
                      W2[j] -= taxa * d_out * h[j]
                      for k in range(100):
                          W1[j][k] -= taxa * d_h * X[i][k]
                      b1[j] -= taxa * d_h
                  b2 -= taxa * d_out
              if epoca % 15 == 0:
                  print(f"época {epoca:2d}: erro médio {erro / len(treino):.3f}")

          for i in teste:
              p = frente(X[i])[1]
              print(fotos[i]["id"], fotos[i]["rotulo"], "→ prob. paisagem =", round(p, 2))
      - type: callout
        variant: ethics
        title: Caixas-pretas e responsabilidade
        md: |
          Redes com milhões de pesos são difíceis de interpretar. Em investigação,
          isso obriga a avaliar com cuidado, a documentar dados de treino e a não
          delegar decisões sobre pessoas sem supervisão humana.
    experiment:
      md: |
        Vê os pesos que um neurónio aprendeu como uma imagem: que zonas da
        fotografia "olha" para decidir? (Este exemplo treina uma rede de um só
        neurónio, para ser rápido.)
      code: |
        import json, math, random
        from humancode import mostrar_imagem
        fotos = json.load(open("dados/imagens.json", encoding="utf-8"))["fotografias"]
        X = [[v / 255 for fila in f["pixels"] for v in fila] for f in fotos]
        y = [1 if f["rotulo"] == "paisagem" else 0 for f in fotos]
        w, b = [0.0] * 100, 0.0
        for _ in range(40):
            for x, t in zip(X, y):
                p = 1 / (1 + math.exp(-(sum(a * c for a, c in zip(w, x)) + b)))
                w = [wi - 0.3 * (p - t) * xi for wi, xi in zip(w, x)]
                b -= 0.3 * (p - t)
        lo, hi = min(w), max(w)
        mostrar_imagem([[int((w[r * 10 + c] - lo) / (hi - lo) * 255) for c in range(10)] for r in range(10)],
                       titulo="Pesos aprendidos (claro = favorece 'paisagem')")
      suggestions:
        - Porque é que as linhas de cima ficam claras e o centro escuro?
    apply:
      - id: neuronio
        type: code
        title: Programar um neurónio
        prompt: |
          Escreve \`neuronio(entradas, pesos, vies)\` que devolve
          \`sigmoide(soma de entrada × peso + vies)\`, com \`sigmoide(z) = 1 / (1 + e^-z)\`.
          Guarda em \`saida\` o resultado para as entradas \`[0.9, 0.2, 0.1]\`, pesos
          \`[2.0, -1.0, -1.0]\` e viés \`-0.5\`, arredondado a 3 casas.
        starter: |
          import math

        tests: |
          import math as _m
          assert abs(neuronio([0, 0], [1, 1], 0) - 0.5) < 1e-9, "Com soma 0, a sigmoide dá 0.5."
          assert abs(neuronio([1], [10], 0) - 1 / (1 + _m.exp(-10))) < 1e-9
          assert saida == round(1 / (1 + _m.exp(-(0.9 * 2 - 0.2 - 0.1 - 0.5))), 3), f"saida deveria ser {round(1 / (1 + _m.exp(-1.0)), 3)}."
        hints:
          - "z = sum(e * p for e, p in zip(entradas, pesos)) + vies"
          - math.exp(-z) calcula e elevado a -z.
        solution: |
          import math

          def neuronio(entradas, pesos, vies):
              z = sum(e * p for e, p in zip(entradas, pesos)) + vies
              return 1 / (1 + math.exp(-z))

          saida = round(neuronio([0.9, 0.2, 0.1], [2.0, -1.0, -1.0], -0.5), 3)
          print(saida)
      - id: quiz-profunda
        type: quiz
        question: O que distingue a aprendizagem profunda do classificador por regra da lição de visão computacional?
        options:
          - text: A rede aprende ela própria as características a partir dos píxeis, em vez de as recebermos desenhadas à mão.
            correct: true
            feedback: Exato — e é por isso que precisa de mais dados e é mais difícil de interpretar.
          - text: A rede nunca se engana.
            feedback: Engana-se, e por vezes de formas difíceis de prever.
          - text: Não precisa de exemplos rotulados.
            feedback: As redes da lição são supervisionadas — precisam de rótulos.
    reflection:
      question: >
        Que ferramenta baseada em aprendizagem profunda já usaste (tradução, HTR,
        transcrição de áudio)? Como verificaste a qualidade do resultado?
`,"/content/courses/09-redes-visualizacao.yaml":`id: redes-visualizacao
order: 9
title: Redes e Visualização
subtitle: Relações, estruturas e gráficos — mostrar ligações e comunicar dados com honestidade
description: >
  Quatro metodologias para estudar relações e comunicar resultados: análise de
  redes, análise de redes sociais, visualização de dados e visualização de
  informação. Usamos a correspondência do arquivo fictício (Amélia Sarmento e
  correspondentes), as associações de um bairro operário do Porto e um inquérito
  sobre habitação.
level: Intermédio
language: Python
runtime: python
hours: 5
prerequisite: python-csh
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: analise-redes
    title: Análise de redes
    method: Network Analysis (Análise de Redes)
    duration: 35
    skills: [arquivos, visualizacao]
    question: >
      Na correspondência de um arquivo familiar, quem escreve a quem — e quem
      ocupa o centro da rede de cartas?
    intro: >
      A análise de redes representa entidades como **nós** e relações como
      **arestas**, e mede a posição de cada nó na estrutura. As arestas podem ter
      **direção** (quem escreve a quem) e **peso** (quantas cartas).
    learn:
      - type: text
        md: |
          ## Medidas básicas

          | Medida | Significado na correspondência |
          |---|---|
          | grau de saída | a quantas pessoas escreve |
          | grau de entrada | de quantas pessoas recebe |
          | grau ponderado | total de cartas enviadas + recebidas |
          | densidade | ligações existentes ÷ ligações possíveis |

          \`dados/rede_correspondencia.csv\` tem \`origem\`, \`destino\` e \`cartas\`
          (gerado a partir da base de dados do curso de SQL).
      - type: code
        runnable: true
        code: |
          import csv
          from collections import Counter
          from humancode import grafico_rede

          with open("dados/rede_correspondencia.csv", encoding="utf-8") as f:
              arestas = [(l["origem"], l["destino"], int(l["cartas"])) for l in csv.DictReader(f)]

          nos = {x for o, d, _ in arestas for x in (o, d)}
          n = len(nos)
          print(n, "pessoas;", len(arestas), "ligações dirigidas")
          print("Densidade:", round(len(arestas) / (n * (n - 1)), 3))

          saida = Counter(o for o, _, _ in arestas)
          print("Escreve a mais pessoas:", saida.most_common(3))
          grafico_rede(arestas, titulo="Rede de correspondência (peso = número de cartas)", dirigida=True)
      - type: callout
        variant: method
        title: A rede é a do arquivo
        md: |
          Só vemos as cartas que foram **conservadas**. Uma pessoa periférica na
          rede pode apenas ter um arquivo que se perdeu. A rede descreve a fonte
          antes de descrever as relações sociais.
    experiment:
      md: |
        Filtra as ligações com pelo menos 3 cartas. A estrutura muda?
      code: |
        import csv
        from humancode import grafico_rede
        with open("dados/rede_correspondencia.csv", encoding="utf-8") as f:
            arestas = [(l["origem"], l["destino"], int(l["cartas"])) for l in csv.DictReader(f)]
        fortes = [a for a in arestas if a[2] >= 3]
        print(len(fortes), "ligações fortes")
        grafico_rede(fortes, titulo="Ligações com 3 ou mais cartas", dirigida=True)
      suggestions:
        - Muda o limiar para 2 ou 4.
    apply:
      - id: grau-entrada
        type: code
        title: Quem recebe mais cartas?
        prompt: |
          Calcula \`recebidas\`: dicionário \`{pessoa: total de cartas recebidas}\`
          (soma da coluna \`cartas\` em que a pessoa é \`destino\`). Guarda em
          \`quem_mais_recebe\` a pessoa com o maior total.
        starter: |
          import csv
          with open("dados/rede_correspondencia.csv", encoding="utf-8") as f:
              arestas = [(l["origem"], l["destino"], int(l["cartas"])) for l in csv.DictReader(f)]

        tests: |
          from collections import Counter
          _r = Counter()
          for o, d, n in arestas:
              _r[d] += n
          assert dict(recebidas) == dict(_r), "recebidas deve somar as cartas por destinatário."
          assert _r[quem_mais_recebe] == max(_r.values()), "quem_mais_recebe deve ser a pessoa com mais cartas recebidas."
        hints:
          - Usa um Counter ou um dicionário com .get(d, 0).
          - Para cada aresta (o, d, n), soma n a recebidas[d].
        solution: |
          import csv
          from collections import Counter
          with open("dados/rede_correspondencia.csv", encoding="utf-8") as f:
              arestas = [(l["origem"], l["destino"], int(l["cartas"])) for l in csv.DictReader(f)]
          recebidas = Counter()
          for o, d, n in arestas:
              recebidas[d] += n
          quem_mais_recebe = max(recebidas, key=recebidas.get)
          print(recebidas.most_common(3), quem_mais_recebe)
      - id: quiz-densidade
        type: quiz
        question: Uma rede de 10 pessoas tem 18 ligações dirigidas. Qual é a densidade?
        options:
          - text: 0,2 (18 de 90 ligações possíveis).
            correct: true
            feedback: Certo — com direção, há n × (n − 1) = 90 ligações possíveis.
          - text: 1,8.
            feedback: A densidade está sempre entre 0 e 1.
          - text: 0,4 (18 de 45).
            feedback: 45 é o número de pares sem direção; aqui as ligações são dirigidas.
    reflection:
      question: >
        Que relações da tua área poderiam ser representadas como rede? O que seria
        um nó, o que seria uma aresta e o que seria o peso?

  # -------------------------------------------------------------------------
  - id: analise-redes-sociais
    title: Análise de redes sociais
    method: Social Network Analysis (Análise de Redes Sociais)
    duration: 40
    skills: [arquivos, metodo]
    question: >
      Num bairro operário, as associações (mútuas, sindicatos, escolas noturnas)
      ligavam pessoas de profissões diferentes? Quem fazia a ponte entre grupos?
    intro: >
      A análise de redes sociais (ARS) estuda a estrutura das relações entre
      atores e conceitos como **centralidade**, **intermediação** (*brokerage*) e
      **homofilia** (tendência a ligar-se a semelhantes). Partimos de uma rede
      **bipartida** pessoa–associação.
    learn:
      - type: text
        md: |
          ## Da afiliação à rede de pessoas

          \`dados/rede_associacoes.csv\` diz a que associações pertence cada pessoa.
          A **projeção** liga duas pessoas se pertencem a pelo menos uma associação
          em comum.

          A **centralidade de intermediação** de uma pessoa mede em quantos dos
          caminhos mais curtos entre outras pessoas ela está: são os "corretores"
          que ligam grupos.
      - type: code
        runnable: true
        code: |
          import csv
          from collections import defaultdict
          from itertools import combinations
          from humancode import grafico_rede

          with open("dados/rede_associacoes.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          membros = defaultdict(set)
          profissao = {}
          for l in linhas:
              membros[l["associacao"]].add(l["pessoa"])
              profissao[l["pessoa"]] = l["profissao"]

          pesos = defaultdict(int)
          for assoc, pessoas in membros.items():
              for a, b in combinations(sorted(pessoas), 2):
                  pesos[(a, b)] += 1
          arestas = [(a, b, w) for (a, b), w in pesos.items()]
          print(len(profissao), "pessoas;", len(arestas), "laços de co-pertença")
          grafico_rede(arestas, titulo="Pessoas ligadas por associações comuns",
                       grupos={p: ("operária/o" if "operári" in prof else "outra profissão") for p, prof in profissao.items()})
      - type: code
        runnable: true
        caption: Intermediação (caminhos mais curtos que passam por cada pessoa)
        code: |
          import csv
          from collections import defaultdict, deque
          from itertools import combinations

          with open("dados/rede_associacoes.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          membros = defaultdict(set)
          for l in linhas:
              membros[l["associacao"]].add(l["pessoa"])
          viz = defaultdict(set)
          for pessoas in membros.values():
              for a, b in combinations(pessoas, 2):
                  viz[a].add(b); viz[b].add(a)

          def bfs(s):
              dist, sigma, fila = {s: 0}, {s: 1}, deque([s])
              while fila:
                  v = fila.popleft()
                  for w in viz[v]:
                      if w not in dist:
                          dist[w] = dist[v] + 1; sigma[w] = 0; fila.append(w)
                      if dist[w] == dist[v] + 1:
                          sigma[w] += sigma[v]
              return dist, sigma

          info = {s: bfs(s) for s in viz}
          inter = defaultdict(float)
          for s, t in combinations(viz, 2):
              ds, ss = info[s]
              if t not in ds:
                  continue
              for v in viz:
                  if v in (s, t) or v not in ds:
                      continue
                  dv, sv = info[v]
                  if ds[v] + dv.get(t, 99) == ds[t]:
                      inter[v] += ss[v] * sv[t] / ss[t]
          for p, val in sorted(inter.items(), key=lambda x: -x[1])[:4]:
              print(f"{p}: {val:.1f}")
      - type: callout
        variant: ethics
        title: Redes de pessoas reais
        md: |
          Em redes contemporâneas (redes sociais online, entrevistas), mostrar quem
          se liga a quem pode expor pessoas. Anonimiza, agrega e pondera se a
          visualização da rede é necessária para o argumento.
    experiment:
      md: |
        **Homofilia**: que proporção dos laços liga pessoas do mesmo bairro?
      code: |
        import csv
        from collections import defaultdict
        from itertools import combinations
        with open("dados/rede_associacoes.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))
        membros, bairro = defaultdict(set), {}
        for l in linhas:
            membros[l["associacao"]].add(l["pessoa"]); bairro[l["pessoa"]] = l["bairro"]
        lacos = {tuple(sorted(p)) for ps in membros.values() for p in combinations(ps, 2)}
        iguais = sum(bairro[a] == bairro[b] for a, b in lacos)
        print(f"{iguais} de {len(lacos)} laços ({iguais / len(lacos):.0%}) ligam pessoas do mesmo bairro")
      suggestions:
        - Faz o mesmo com o género ou a profissão.
    apply:
      - id: contactos-distintos
        type: code
        title: Quem tem mais contactos?
        prompt: |
          Constrói \`contactos\`: dicionário \`{pessoa: conjunto das outras pessoas com quem partilha pelo menos uma associação}\`.
          Guarda em \`mais_ligada\` uma pessoa com o **maior número** de contactos distintos.
        starter: |
          import csv
          from collections import defaultdict
          with open("dados/rede_associacoes.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          membros = defaultdict(set)
          for l in linhas:
              membros[l["associacao"]].add(l["pessoa"])

        tests: |
          from collections import defaultdict as _dd
          _c = _dd(set)
          for _ps in membros.values():
              for _a in _ps:
                  _c[_a] |= _ps - {_a}
          assert set(contactos) == set(_c), "contactos deve ter uma entrada para cada pessoa."
          for _p in _c:
              assert set(contactos[_p]) == _c[_p], f"Os contactos de {_p} não estão certos."
          assert len(_c[mais_ligada]) == max(len(v) for v in _c.values()), "mais_ligada deve ter o número máximo de contactos."
        hints:
          - Para cada associação, cada membro liga-se a todos os outros membros.
          - "contactos[a] |= pessoas - {a} junta os outros membros ao conjunto de a."
          - "max(contactos, key=lambda p: len(contactos[p]))"
        solution: |
          import csv
          from collections import defaultdict
          with open("dados/rede_associacoes.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          membros = defaultdict(set)
          for l in linhas:
              membros[l["associacao"]].add(l["pessoa"])

          contactos = defaultdict(set)
          for pessoas in membros.values():
              for a in pessoas:
                  contactos[a] |= pessoas - {a}
          mais_ligada = max(contactos, key=lambda p: len(contactos[p]))
          print(mais_ligada, len(contactos[mais_ligada]))
      - id: quiz-intermediacao
        type: quiz
        question: Uma pessoa tem poucos contactos mas a intermediação mais alta da rede. O que isso sugere?
        options:
          - text: Que liga grupos que, sem ela, estariam desligados ou mais distantes — uma posição de corretora.
            correct: true
            feedback: Exato — popularidade (grau) e intermediação medem coisas diferentes.
          - text: Que houve um erro no cálculo.
            feedback: É uma situação comum e interessante em redes reais.
          - text: Que é a pessoa mais popular.
            feedback: A popularidade mede-se pelo grau; esta pessoa tem poucos contactos.
    reflection:
      question: >
        Em que situação da tua investigação uma posição de "ponte" entre grupos
        poderia ser mais importante do que ter muitas ligações?

  # -------------------------------------------------------------------------
  - id: visualizacao-dados
    title: Visualização de dados
    method: Data Visualization (Visualização de Dados)
    duration: 30
    skills: [visualizacao, metodo]
    question: >
      Como mostrar a situação habitacional de 60 inquiridos num gráfico que seja
      honesto, legível e adequado à pergunta?
    intro: >
      Visualizar dados é escolher: que variável vai em que eixo, que tipo de
      gráfico, que ordem, que escala. Esta lição complementa a visualização do
      curso de Python com os princípios para escolher e verificar um gráfico.
    learn:
      - type: text
        md: |
          ## Que gráfico para que pergunta?

          | Pergunta | Gráfico |
          |---|---|
          | comparar categorias | barras (ordenadas) |
          | evolução no tempo | linhas |
          | relação entre duas variáveis numéricas | pontos |
          | partes de um todo (poucas) | barras empilhadas ou barras de percentagem |
          | lugares | mapa |

          Regras de honestidade: **eixo a partir de zero** nas barras, **unidade e
          base (n)** sempre visíveis, **fonte** indicada, cores com significado.
      - type: code
        runnable: true
        code: |
          import csv
          from collections import Counter
          from humancode import grafico_barras

          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              inq = list(csv.DictReader(f))
          c = Counter(r["situacao"] for r in inq)
          n = len(inq)
          pct = {k: round(v / n * 100, 1) for k, v in c.items()}
          grafico_barras(pct, titulo=f"Situação habitacional (n = {n})", unidade="% dos inquiridos")
      - type: callout
        variant: ethics
        title: O gráfico que engana
        md: |
          Começar o eixo das barras em 40% faz uma diferença de 5 pontos parecer
          enorme. Os gráficos do HumanCode começam sempre em zero; noutras
          ferramentas, verifica.
    experiment:
      md: |
        Compara a satisfação média por região num gráfico de barras ordenado.
      code: |
        import csv
        from collections import defaultdict
        from humancode import grafico_barras
        por_regiao = defaultdict(list)
        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            for r in csv.DictReader(f):
                por_regiao[r["regiao"]].append(int(r["satisfacao"]))
        grafico_barras({k: round(sum(v) / len(v), 2) for k, v in por_regiao.items()},
                       titulo="Satisfação média com a habitação, por região", unidade="escala 1–5")
        print({k: len(v) for k, v in por_regiao.items()})
      suggestions:
        - Mostra também o n de cada região no título ou numa tabela.
    apply:
      - id: rendimento-situacao
        type: code
        title: Preparar os dados para o gráfico certo
        prompt: |
          Queres comparar o **rendimento mediano** por situação habitacional.
          Calcula \`mediana_por_situacao\`: dicionário \`{situação: mediana do rendimento}\`
          (usa \`statistics.median\`; converte o rendimento para \`int\`). Desenha o
          resultado com \`grafico_barras\`, com um título que indique a medida.
        starter: |
          import csv, statistics
          from humancode import grafico_barras
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              inq = list(csv.DictReader(f))

        tests: |
          import statistics as _st
          from collections import defaultdict as _dd
          _g = _dd(list)
          for r in inq:
              _g[r["situacao"]].append(int(r["rendimento"]))
          _m = {k: _st.median(v) for k, v in _g.items()}
          assert dict(mediana_por_situacao) == _m, f"Esperava {_m}."
          assert "grafico_barras" in __codigo__, "Desenha o resultado com grafico_barras."
          assert "median" in __codigo__.lower() or "mediana" in __codigo__.lower(), "Indica a medida (mediana) no título do gráfico."
        hints:
          - Junta os rendimentos por situação com um defaultdict(list).
          - statistics.median(lista) dá a mediana.
          - 'grafico_barras(mediana_por_situacao, titulo="Rendimento mediano por situação", unidade="€")'
        solution: |
          import csv, statistics
          from collections import defaultdict
          from humancode import grafico_barras
          with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
              inq = list(csv.DictReader(f))
          por_sit = defaultdict(list)
          for r in inq:
              por_sit[r["situacao"]].append(int(r["rendimento"]))
          mediana_por_situacao = {k: statistics.median(v) for k, v in por_sit.items()}
          grafico_barras(mediana_por_situacao, titulo="Rendimento mediano por situação habitacional", unidade="€ por mês")
      - id: quiz-grafico-certo
        type: quiz
        question: Queres mostrar como o número de artigos sobre turismo mudou de 1976 a 2023. Que gráfico escolhes?
        options:
          - text: Um gráfico de linhas, com o tempo no eixo horizontal.
            correct: true
            feedback: Certo — as linhas mostram a evolução e a continuidade temporal.
          - text: Um gráfico circular com uma fatia por ano.
            feedback: Com 48 fatias seria ilegível e não mostraria a evolução.
          - text: Um mapa.
            feedback: Os mapas servem para dados espaciais.
    reflection:
      question: >
        Encontra um gráfico numa notícia recente. Ele respeita as regras de
        honestidade? Como o melhorarias?

  # -------------------------------------------------------------------------
  - id: visualizacao-informacao
    title: Visualização de informação
    method: Information Visualization (Visualização de Informação)
    duration: 30
    skills: [visualizacao, arquivos]
    question: >
      Como dar a ver a estrutura de um fundo de arquivo — secções, séries,
      documentos — a quem nunca o consultou?
    intro: >
      A visualização de informação representa estruturas abstratas, nem sempre
      numéricas: hierarquias, redes, cronologias, coleções. O mantra de Ben
      Shneiderman resume o desenho de interfaces: *visão geral primeiro, zoom e
      filtro, depois detalhe a pedido*.
    learn:
      - type: text
        md: |
          ## Uma hierarquia arquivística

          \`dados/inventario_fundo.csv\` descreve um fundo segundo a ISAD(G):
          fundo → secção → série → documento. O **código de referência** já
          contém a hierarquia: \`PT/CMS/A/01/0042\` é filho de \`PT/CMS/A/01\`.

          Representações possíveis: árvore indentada, *treemap*, diagrama de
          nós, ou blocos proporcionais ao número de documentos.
      - type: code
        runnable: true
        code: |
          import csv
          with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
              inv = list(csv.DictReader(f))

          raiz = inv[0]["codigo"].count("/")
          for item in inv:
              nivel = item["codigo"].count("/") - raiz
              print("    " * nivel + f"▸ {item['titulo']} ({item['nivel']}, {item['datas']})")
      - type: callout
        variant: method
        title: Visão geral, depois detalhe
        md: |
          Numa interface de arquivo, começa pela estrutura (quantas séries, que
          datas), permite filtrar (por série, por data) e só depois mostra a
          descrição do documento.
    experiment:
      md: |
        Uma visão geral: quantos documentos tem cada série?
      code: |
        import csv
        from collections import Counter
        from humancode import grafico_barras
        with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
            inv = list(csv.DictReader(f))
        titulo = {i["codigo"]: i["titulo"] for i in inv}
        docs = Counter(titulo[i["codigo"].rsplit("/", 1)[0]] for i in inv if i["nivel"] == "documento")
        grafico_barras(docs, titulo="Documentos por série", unidade="documentos")
      suggestions:
        - Faz uma cronologia das séries pelas datas extremas.
    apply:
      - id: filhos-hierarquia
        type: code
        title: Reconstruir a árvore
        prompt: |
          O "pai" de um código é o código sem o último segmento
          (\`"PT/CMS/A/01"\` → \`"PT/CMS/A"\`). Calcula:

          - \`filhos\`: dicionário \`{código: número de filhos diretos}\` (só para códigos com pelo menos um filho);
          - \`profundidade\`: o número de níveis abaixo do fundo do elemento mais profundo
            (o fundo \`PT/CMS\` está no nível 0).
        starter: |
          import csv
          with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
              inv = list(csv.DictReader(f))
          codigos = [i["codigo"] for i in inv]

        tests: |
          from collections import Counter as _C
          _f = _C(c.rsplit("/", 1)[0] for c in codigos if c.rsplit("/", 1)[0] in codigos)
          assert dict(filhos) == dict(_f), f"Esperava {dict(_f)}."
          assert profundidade == 3, "O documento mais profundo está 3 níveis abaixo do fundo (secção, série, documento)."
        hints:
          - c.rsplit("/", 1)[0] dá o código do pai.
          - Conta os pais com um Counter, ignorando o fundo (cujo pai não está na lista).
          - A profundidade é o número de "/" do código menos o número de "/" de "PT/CMS".
        solution: |
          import csv
          from collections import Counter
          with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
              inv = list(csv.DictReader(f))
          codigos = [i["codigo"] for i in inv]
          filhos = Counter()
          for c in codigos:
              pai = c.rsplit("/", 1)[0]
              if pai in codigos:
                  filhos[pai] += 1
          profundidade = max(c.count("/") for c in codigos) - codigos[0].count("/")
          print(dict(filhos), profundidade)
      - id: quiz-shneiderman
        type: quiz
        question: Qual é a ordem do mantra de Shneiderman para interfaces de informação?
        options:
          - text: Visão geral, zoom e filtro, detalhe a pedido.
            correct: true
            feedback: Exato — começar pelo todo evita que o utilizador se perca nos detalhes.
          - text: Detalhe primeiro, visão geral no fim.
            feedback: É a ordem inversa da recomendada.
          - text: Mostrar tudo de uma vez.
            feedback: Mostrar tudo de uma vez costuma esconder a estrutura.
    reflection:
      question: >
        Que coleção ou conjunto de informação da tua área beneficiaria de uma
        interface de exploração? Qual seria a visão geral?
`,"/content/courses/10-humanidades-espaciais.yaml":`id: humanidades-espaciais
order: 10
title: Humanidades Espaciais e Cartografia Digital
subtitle: Lugares, mapas antigos e distâncias — pensar o espaço com dados
description: >
  Cinco metodologias espaciais: humanidades espaciais, sistemas de informação
  geográfica históricos (SIG histórico), análise espacial, georreferenciação e
  cartografia digital. Trabalhamos com 20 lugares do Norte e Centro de Portugal
  (coordenadas aproximadas), um mapa antigo fictício e uma epidemia simulada de
  1599. As quatro primeiras lições usam Python; a última usa JavaScript.
level: Intermédio
language: Python · JavaScript
runtime: python
hours: 5
prerequisite: python-csh
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: humanidades-espaciais
    title: Humanidades espaciais
    method: Spatial Humanities (Humanidades Espaciais)
    duration: 30
    skills: [espaco, metodo]
    question: >
      O que muda numa investigação histórica quando cada sé, castelo, mosteiro ou
      porto deixa de ser só um nome e passa a ser um ponto num mapa?
    intro: >
      As humanidades espaciais (*spatial turn*) tratam o espaço como categoria de
      análise: onde as coisas acontecem ajuda a explicar porque acontecem. O
      ponto de partida é um **gazetteer** — uma lista de lugares com nomes,
      coordenadas e atributos.
    learn:
      - type: text
        md: |
          ## Um gazetteer mínimo

          \`dados/lugares_historicos.csv\` tem \`nome\`, \`latitude\`, \`longitude\`,
          \`tipo\` (sé, castelo, mosteiro, porto, feira) e \`seculo_fundacao\`
          (fictício).

          Convenção: **longitude** é o eixo horizontal (negativa a oeste de
          Greenwich), **latitude** o vertical.
      - type: code
        runnable: true
        code: |
          import csv
          from humancode import grafico_mapa

          with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
              lugares = list(csv.DictReader(f))
          grafico_mapa([(float(l["longitude"]), float(l["latitude"]), l["nome"], l["tipo"]) for l in lugares],
                       titulo="Lugares históricos por tipo")
      - type: callout
        variant: method
        title: Espaço vivido, não só coordenadas
        md: |
          Um ponto esconde muito: fronteiras que mudaram, nomes antigos, lugares
          que desapareceram, a experiência de quem lá vivia. Os projetos de
          humanidades espaciais combinam coordenadas com fontes e narrativas.
    experiment:
      md: |
        Mostra só um tipo de lugar. Há padrões de localização (costa, fronteira, interior)?
      code: |
        import csv
        from humancode import grafico_mapa
        tipo = "castelo"
        with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
            sel = [l for l in csv.DictReader(f) if l["tipo"] == tipo]
        grafico_mapa([(float(l["longitude"]), float(l["latitude"]), l["nome"]) for l in sel], titulo=f"Lugares do tipo {tipo}")
      suggestions:
        - Muda para "porto" ou "mosteiro".
    apply:
      - id: lugares-por-tipo
        type: code
        title: Contar e localizar
        prompt: |
          Calcula \`por_tipo\`: dicionário \`{tipo: número de lugares}\`. Depois guarda
          em \`mais_ocidental\` o **nome** do lugar com a longitude mais baixa (mais a oeste).
        starter: |
          import csv
          with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
              lugares = list(csv.DictReader(f))

        tests: |
          from collections import Counter as _C
          assert dict(por_tipo) == dict(_C(l["tipo"] for l in lugares)), "por_tipo deve contar os lugares de cada tipo."
          assert mais_ocidental == min(lugares, key=lambda l: float(l["longitude"]))["nome"], "mais_ocidental é o lugar com menor longitude (converte para float!)."
        hints:
          - Counter(l["tipo"] for l in lugares)
          - 'min(lugares, key=lambda l: float(l["longitude"]))'
        solution: |
          import csv
          from collections import Counter
          with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
              lugares = list(csv.DictReader(f))
          por_tipo = Counter(l["tipo"] for l in lugares)
          mais_ocidental = min(lugares, key=lambda l: float(l["longitude"]))["nome"]
          print(dict(por_tipo), mais_ocidental)
      - id: quiz-coordenadas
        type: quiz
        question: Porque é que, em Portugal, as longitudes são negativas?
        options:
          - text: Porque Portugal fica a oeste do meridiano de Greenwich.
            correct: true
            feedback: Certo. As latitudes são positivas porque estamos a norte do Equador.
          - text: Porque o mapa está ao contrário.
            feedback: É apenas a convenção do sistema de coordenadas.
          - text: Porque houve um erro no ficheiro.
            feedback: Os valores estão corretos (aproximadamente).
    reflection:
      question: >
        Que lugares da tua investigação gostarias de pôr num mapa? Que informação
        perderias ao reduzi-los a pontos?

  # -------------------------------------------------------------------------
  - id: sig-historico
    title: Sistemas de informação geográfica históricos
    method: Historical GIS (Sistemas de Informação Geográfica Históricos)
    duration: 35
    skills: [espaco, dados]
    question: >
      Que lugares já existiam no século XII? E como cruzar a localização com os
      casos de uma epidemia de 1599?
    intro: >
      Um SIG junta **geometria** (onde) e **atributos** (o quê) em camadas que se
      podem cruzar. O SIG histórico acrescenta o **tempo**: os lugares, as
      fronteiras e os nomes mudam, e cada camada tem uma data.
    learn:
      - type: text
        md: |
          ## Camadas e junções

          - **Camada 1**: gazetteer (\`lugares_historicos.csv\`).
          - **Camada 2**: epidemia de 1599 (\`epidemia_1599.csv\`: \`populacao\`, \`casos\`).
          - **Junção por atributo**: as duas camadas partilham o nome do lugar.
          - **Recorte temporal**: filtrar o que existia numa data.

          Ferramentas como QGIS ou *geopandas* fazem isto com geometrias
          complexas; a lógica é a mesma.
      - type: code
        runnable: true
        code: |
          import csv
          from humancode import grafico_mapa, tabela

          with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
              lugares = {l["nome"]: l for l in csv.DictReader(f)}
          with open("dados/epidemia_1599.csv", encoding="utf-8") as f:
              epidemia = list(csv.DictReader(f))

          linhas = []
          for e in epidemia:
              taxa = int(e["casos"]) / int(e["populacao"]) * 1000
              linhas.append({"lugar": e["lugar"], "tipo": lugares[e["lugar"]]["tipo"], "casos por 1000": round(taxa, 1)})
          linhas.sort(key=lambda l: -l["casos por 1000"])
          tabela(linhas[:8], titulo="Taxa de casos por 1000 habitantes (1599)")
          grafico_mapa([(float(e["longitude"]), float(e["latitude"]), e["lugar"],
                         "mais de 20 por mil" if int(e["casos"]) / int(e["populacao"]) * 1000 > 20 else "até 20 por mil") for e in epidemia],
                       titulo="Intensidade da epidemia de 1599")
      - type: callout
        variant: method
        title: Incerteza espacial e temporal
        md: |
          Datas de fundação aproximadas, lugares com localização duvidosa,
          fronteiras paroquiais desconhecidas: um SIG histórico deve registar a
          **incerteza** (ex. uma coluna de precisão) em vez de a esconder.
    experiment:
      md: |
        Vê a população de cada lugar em 1599. Usa a taxa, e não os casos
        absolutos, para comparar lugares de tamanhos diferentes.
      code: |
        import csv
        from humancode import grafico_barras
        with open("dados/epidemia_1599.csv", encoding="utf-8") as f:
            ep = list(csv.DictReader(f))
        grafico_barras({e["lugar"]: int(e["casos"]) for e in ep}, titulo="Casos absolutos (enganador!)", unidade="casos")
      suggestions:
        - Compara com o gráfico de taxas. Que lugares mudam de posição?
    apply:
      - id: recorte-temporal
        type: code
        title: Um recorte temporal
        prompt: |
          Cria \`existentes_xii\`: lista **ordenada alfabeticamente** dos nomes dos
          lugares com \`seculo_fundacao\` até 12 (inclusive). Desenha-os com
          \`grafico_mapa\` e guarda em \`n_existentes\` quantos são.
        starter: |
          import csv
          from humancode import grafico_mapa
          with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
              lugares = list(csv.DictReader(f))

        tests: |
          _e = sorted(l["nome"] for l in lugares if int(l["seculo_fundacao"]) <= 12)
          assert existentes_xii == _e, f"Esperava {_e}."
          assert n_existentes == len(_e)
          assert "grafico_mapa" in __codigo__, "Desenha os lugares com grafico_mapa."
        hints:
          - int(l["seculo_fundacao"]) <= 12
          - sorted(...) ordena os nomes.
        solution: |
          import csv
          from humancode import grafico_mapa
          with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
              lugares = list(csv.DictReader(f))
          sel = [l for l in lugares if int(l["seculo_fundacao"]) <= 12]
          existentes_xii = sorted(l["nome"] for l in sel)
          n_existentes = len(existentes_xii)
          grafico_mapa([(float(l["longitude"]), float(l["latitude"]), l["nome"], l["tipo"]) for l in sel],
                       titulo="Lugares fundados até ao século XII")
          print(n_existentes, existentes_xii)
      - id: quiz-taxas
        type: quiz
        question: O Porto teve mais casos absolutos do que Arouca. Isso significa que a epidemia foi mais intensa no Porto?
        options:
          - text: Não necessariamente; é preciso comparar taxas (casos por habitante), porque o Porto tinha muito mais população.
            correct: true
            feedback: Exato — os mapas de valores absolutos tendem a mostrar apenas onde vive mais gente.
          - text: Sim, mais casos significam sempre mais intensidade.
            feedback: Sem dividir pela população, comparas sobretudo o tamanho dos lugares.
          - text: Não se pode comparar lugares diferentes.
            feedback: Pode, desde que com medidas comparáveis.
    reflection:
      question: >
        Que camadas históricas (fronteiras, estradas, paróquias) precisarias para
        a tua pergunta? Onde as encontrarias?

  # -------------------------------------------------------------------------
  - id: analise-espacial
    title: Análise espacial
    method: Spatial Analysis (Análise Espacial)
    duration: 35
    skills: [espaco, dados]
    question: >
      A epidemia de 1599 foi mais intensa perto do Porto? Como medir distâncias
      sobre a superfície da Terra e relacioná-las com a intensidade?
    intro: >
      A análise espacial usa a localização como variável: distâncias, vizinhos
      mais próximos, concentrações, padrões de difusão. A primeira lei da
      geografia (Tobler) diz que tudo está relacionado, mas as coisas próximas
      estão mais relacionadas.
    learn:
      - type: text
        md: |
          ## Distância de grande círculo

          Graus de latitude e de longitude não medem o mesmo em quilómetros. A
          **fórmula de haversine** calcula a distância sobre a esfera terrestre
          (raio ≈ 6371 km).
      - type: code
        runnable: true
        code: |
          import csv, math, statistics as st
          from humancode import grafico_pontos

          def haversine(lat1, lon1, lat2, lon2):
              p1, p2 = math.radians(lat1), math.radians(lat2)
              dp, dl = p2 - p1, math.radians(lon2 - lon1)
              a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
              return 2 * 6371 * math.asin(math.sqrt(a))

          with open("dados/epidemia_1599.csv", encoding="utf-8") as f:
              ep = list(csv.DictReader(f))
          porto = next(e for e in ep if e["lugar"] == "Porto")
          pts = []
          for e in ep:
              d = haversine(float(porto["latitude"]), float(porto["longitude"]), float(e["latitude"]), float(e["longitude"]))
              pts.append((round(d, 1), round(int(e["casos"]) / int(e["populacao"]) * 1000, 1), e["lugar"]))
          grafico_pontos(pts, titulo="Distância ao Porto × casos por 1000", eixo_x="km ao Porto", eixo_y="casos por 1000")
          print("Correlação:", round(st.correlation([p[0] for p in pts], [p[1] for p in pts]), 2))
      - type: callout
        variant: method
        title: Distância não é só quilómetros
        md: |
          Em 1599, um rio navegável ou uma estrada aproximavam lugares mais do que
          a distância em linha reta. A análise espacial histórica usa também
          distâncias por caminhos, tempos de viagem e redes de comunicação.
    experiment:
      md: |
        Para cada lugar, qual é o vizinho mais próximo?
      code: |
        import csv, math
        def haversine(lat1, lon1, lat2, lon2):
            p1, p2 = math.radians(lat1), math.radians(lat2)
            a = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(lon2 - lon1) / 2) ** 2
            return 2 * 6371 * math.asin(math.sqrt(a))
        with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
            L = [(l["nome"], float(l["latitude"]), float(l["longitude"])) for l in csv.DictReader(f)]
        for nome, la, lo in L[:8]:
            viz, d = min(((n2, haversine(la, lo, la2, lo2)) for n2, la2, lo2 in L if n2 != nome), key=lambda x: x[1])
            print(f"{nome} → {viz} ({d:.0f} km)")
      suggestions:
        - Qual é a distância média ao vizinho mais próximo? Os lugares estão concentrados ou dispersos?
    apply:
      - id: distancias-braga
        type: code
        title: A que distância de Braga?
        prompt: |
          Usando \`haversine\`, calcula \`dist_braga\`: dicionário \`{nome: distância a Braga em km}\`
          (arredondada a 1 casa) para todos os lugares **exceto** Braga. Guarda em
          \`a_menos_de_30\` a lista ordenada alfabeticamente dos lugares a menos de 30 km.
        starter: |
          import csv, math

          def haversine(lat1, lon1, lat2, lon2):
              p1, p2 = math.radians(lat1), math.radians(lat2)
              dp, dl = p2 - p1, math.radians(lon2 - lon1)
              a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
              return 2 * 6371 * math.asin(math.sqrt(a))

          with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
              lugares = list(csv.DictReader(f))

        tests: |
          _b = next(l for l in lugares if l["nome"] == "Braga")
          _d = {l["nome"]: round(haversine(float(_b["latitude"]), float(_b["longitude"]), float(l["latitude"]), float(l["longitude"])), 1) for l in lugares if l["nome"] != "Braga"}
          assert set(dist_braga) == set(_d), "dist_braga deve ter todos os lugares exceto Braga."
          for k in _d:
              assert abs(dist_braga[k] - _d[k]) < 0.11, f"A distância de {k} a Braga deveria ser {_d[k]} km."
          assert a_menos_de_30 == sorted(k for k, v in _d.items() if v < 30), f"Esperava {sorted(k for k, v in _d.items() if v < 30)}."
        hints:
          - Encontra primeiro a linha de Braga (next(...) ou um ciclo).
          - Converte latitude e longitude com float().
          - sorted(n for n, d in dist_braga.items() if d < 30)
        solution: |
          import csv, math

          def haversine(lat1, lon1, lat2, lon2):
              p1, p2 = math.radians(lat1), math.radians(lat2)
              dp, dl = p2 - p1, math.radians(lon2 - lon1)
              a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
              return 2 * 6371 * math.asin(math.sqrt(a))

          with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
              lugares = list(csv.DictReader(f))
          braga = next(l for l in lugares if l["nome"] == "Braga")
          dist_braga = {}
          for l in lugares:
              if l["nome"] != "Braga":
                  d = haversine(float(braga["latitude"]), float(braga["longitude"]), float(l["latitude"]), float(l["longitude"]))
                  dist_braga[l["nome"]] = round(d, 1)
          a_menos_de_30 = sorted(n for n, d in dist_braga.items() if d < 30)
          print(a_menos_de_30)
      - id: quiz-tobler
        type: quiz
        question: A correlação entre distância ao Porto e taxa de casos é fortemente negativa. Como a interpretas?
        options:
          - text: Quanto mais perto do Porto, maior a taxa — compatível com uma difusão a partir do Porto, a confirmar com datas dos primeiros casos.
            correct: true
            feedback: Exato — o padrão espacial sugere uma hipótese que as fontes devem testar.
          - text: O Porto causou a epidemia.
            feedback: A correlação espacial não identifica a causa nem a origem.
          - text: Os lugares longe do Porto eram mais saudáveis por natureza.
            feedback: É uma explicação possível, mas não decorre dos dados.
    reflection:
      question: >
        Que fenómeno da tua área poderia ter um padrão de difusão espacial? Que
        dados precisarias para o testar?

  # -------------------------------------------------------------------------
  - id: georreferenciacao
    title: Georreferenciação
    method: Georeferencing (Georreferenciação)
    duration: 40
    skills: [espaco, logica]
    question: >
      Num mapa antigo sem coordenadas, como transformar a posição de cada vila
      (em píxeis da digitalização) em longitude e latitude?
    intro: >
      Georreferenciar é alinhar uma imagem (mapa antigo, planta, fotografia
      aérea) com um sistema de coordenadas, usando **pontos de controlo**:
      lugares que reconhecemos no mapa e cujas coordenadas reais conhecemos.
      Ferramentas como QGIS ou Map Warper fazem-no com uma transformação.
    learn:
      - type: text
        md: |
          ## Transformação afim

          Com pontos de controlo suficientes (pelo menos 3), estimamos

          - longitude = a · px + b · py + c
          - latitude = d · px + e · py + f

          pelo método dos mínimos quadrados. \`dados/pontos_controlo.csv\` tem 6
          lugares com píxeis e coordenadas reais; \`dados/mapa_antigo_lugares.csv\`
          tem outros 6 só com píxeis.

          O **erro residual** (RMSE) nos pontos de controlo indica a qualidade do ajuste.
      - type: code
        runnable: true
        code: |
          import csv

          with open("dados/pontos_controlo.csv", encoding="utf-8") as f:
              pc = [{k: (v if k == "lugar" else float(v)) for k, v in l.items()} for l in csv.DictReader(f)]

          def resolver(A, b):
              """Eliminação de Gauss para um sistema pequeno A x = b."""
              n = len(A)
              M = [row[:] + [b[i]] for i, row in enumerate(A)]
              for i in range(n):
                  p = max(range(i, n), key=lambda r: abs(M[r][i]))
                  M[i], M[p] = M[p], M[i]
                  for r in range(n):
                      if r != i:
                          f = M[r][i] / M[i][i]
                          M[r] = [x - f * y for x, y in zip(M[r], M[i])]
              return [M[i][n] / M[i][i] for i in range(n)]

          def ajustar(alvo):
              X = [[p["px_x"], p["px_y"], 1.0] for p in pc]
              y = [p[alvo] for p in pc]
              XtX = [[sum(X[k][i] * X[k][j] for k in range(len(X))) for j in range(3)] for i in range(3)]
              Xty = [sum(X[k][i] * y[k] for k in range(len(X))) for i in range(3)]
              return resolver(XtX, Xty)

          coef_lon, coef_lat = ajustar("longitude"), ajustar("latitude")
          print("lon =", [round(c, 6) for c in coef_lon])
          print("lat =", [round(c, 6) for c in coef_lat])
          for p in pc:
              lon = coef_lon[0] * p["px_x"] + coef_lon[1] * p["px_y"] + coef_lon[2]
              lat = coef_lat[0] * p["px_x"] + coef_lat[1] * p["px_y"] + coef_lat[2]
              print(f"{p['lugar']:>16}: erro {abs(lon - p['longitude']):.4f}° lon, {abs(lat - p['latitude']):.4f}° lat")
      - type: callout
        variant: method
        title: Mapas antigos não são mapas modernos errados
        md: |
          Um mapa do século XVII pode ter outra projeção, outra orientação e
          deformações intencionais. Uma transformação afim corrige escala, rotação
          e translação; deformações locais pedem transformações polinomiais — e
          reflexão sobre o que o mapa queria mostrar.
    experiment:
      md: |
        Retira um ou dois pontos de controlo e vê como os coeficientes mudam.
        Com menos de 3 pontos, o sistema deixa de ter solução única.
      code: |
        import csv
        with open("dados/pontos_controlo.csv", encoding="utf-8") as f:
            pc = list(csv.DictReader(f))
        for p in pc:
            print(f"{p['lugar']:>16}: ({p['px_x']}, {p['px_y']}) px → ({p['longitude']}, {p['latitude']})")
      suggestions:
        - No código de cima, usa pc[:3] em vez de pc e compara os erros.
    apply:
      - id: aplicar-transformacao
        type: code
        title: Georreferenciar as vilas do mapa antigo
        prompt: |
          Os coeficientes já estimados estão em \`coef_lon\` e \`coef_lat\`. Escreve
          \`aplicar(px, py)\` que devolve o par \`(longitude, latitude)\` e cria
          \`coordenadas\`: dicionário \`{lugar: (lon, lat)}\`, com valores arredondados
          a 4 casas, para os lugares de \`mapa_antigo\`.
        starter: |
          import csv
          coef_lon = [0.004776, 0.000152, -11.090016]
          coef_lat = [-0.000098, -0.003794, 43.27522]
          with open("dados/mapa_antigo_lugares.csv", encoding="utf-8") as f:
              mapa_antigo = list(csv.DictReader(f))

        tests: |
          _c = {}
          for _l in mapa_antigo:
              _x, _y = float(_l["px_x"]), float(_l["px_y"])
              _c[_l["lugar"]] = (round(coef_lon[0] * _x + coef_lon[1] * _y + coef_lon[2], 4), round(coef_lat[0] * _x + coef_lat[1] * _y + coef_lat[2], 4))
          assert set(coordenadas) == set(_c), "coordenadas deve ter os 6 lugares do mapa antigo."
          for k in _c:
              assert all(abs(a - b) < 0.00011 for a, b in zip(coordenadas[k], _c[k])), f"As coordenadas de {k} deveriam ser {_c[k]}."
          assert abs(coordenadas["Guimarães"][1] - 41.44) < 0.05, "Guimarães deve ficar perto da latitude 41,44."
        hints:
          - "lon = coef_lon[0] * px + coef_lon[1] * py + coef_lon[2]"
          - Converte px_x e px_y com float().
          - round(valor, 4) arredonda a 4 casas.
        solution: |
          import csv
          from humancode import grafico_mapa
          coef_lon = [0.004776, 0.000152, -11.090016]
          coef_lat = [-0.000098, -0.003794, 43.27522]
          with open("dados/mapa_antigo_lugares.csv", encoding="utf-8") as f:
              mapa_antigo = list(csv.DictReader(f))

          def aplicar(px, py):
              lon = coef_lon[0] * px + coef_lon[1] * py + coef_lon[2]
              lat = coef_lat[0] * px + coef_lat[1] * py + coef_lat[2]
              return lon, lat

          coordenadas = {}
          for l in mapa_antigo:
              lon, lat = aplicar(float(l["px_x"]), float(l["px_y"]))
              coordenadas[l["lugar"]] = (round(lon, 4), round(lat, 4))
          print(coordenadas)
          grafico_mapa([(lon, lat, nome) for nome, (lon, lat) in coordenadas.items()], titulo="Vilas georreferenciadas a partir do mapa antigo")
      - id: quiz-pontos-controlo
        type: quiz
        question: Que pontos de controlo dão uma georreferenciação mais fiável?
        options:
          - text: Lugares bem identificados e distribuídos por todo o mapa, não só num canto.
            correct: true
            feedback: Exato — pontos concentrados numa zona deixam o resto do mapa mal ajustado.
          - text: Os três primeiros lugares que encontrares.
            feedback: Três pontos próximos dão uma transformação instável fora dessa zona.
          - text: Lugares que mudaram de sítio ao longo do tempo.
            feedback: Esses são precisamente os que deves evitar como controlo.
    reflection:
      question: >
        Que mapa, planta ou imagem antiga da tua área gostarias de
        georreferenciar? Que pontos de controlo usarias?

  # -------------------------------------------------------------------------
  - id: cartografia-digital
    title: Cartografia digital
    method: Digital Mapping (Cartografia Digital)
    duration: 35
    skills: [espaco, web]
    runtime: javascript
    question: >
      Como construir, para um público, um mapa interativo de lugares históricos,
      com legenda e fichas — e que escolhas cartográficas comunicam melhor?
    intro: >
      A cartografia digital produz mapas para ecrã: interativos, ligados a dados
      e a narrativas. Bibliotecas como Leaflet ou MapLibre fazem mapas com fundo
      cartográfico; aqui usamos JavaScript com o mapa de pontos do HumanCode e
      HTML para as fichas.
    learn:
      - type: text
        md: |
          ## Dos dados ao mapa

          Em JavaScript:

          - \`dados.csv("lugares_historicos.csv")\` lê o ficheiro como lista de objetos;
          - \`grafico.mapa(lugares, titulo)\` desenha pontos \`[longitude, latitude, nome, grupo]\`;
          - \`html(...)\` mostra uma pré-visualização de HTML (as fichas do mapa).

          Escolhas cartográficas: **o que** mostrar (seleção), **como** distinguir
          categorias (cor, forma), **que** legenda e fonte indicar.
      - type: code
        runnable: true
        code: |
          const lugares = dados.csv("lugares_historicos.csv");
          const pontos = lugares.map((l) => [Number(l.longitude), Number(l.latitude), l.nome, l.tipo]);
          grafico.mapa(pontos, "Lugares históricos do Norte e Centro");

          const fichas = lugares
            .filter((l) => l.tipo === "mosteiro")
            .map((l) => \`<article><h3>\${l.nome}</h3><p>Mosteiro · século \${l.seculo_fundacao}</p></article>\`)
            .join("");
          html(\`<style>article{border-left:4px solid #1530e8;padding:4px 12px;margin:8px 0;font-family:sans-serif}</style>\${fichas}\`, "Fichas dos mosteiros");
      - type: callout
        variant: tip
        title: Mapas acessíveis
        md: |
          Não uses só a cor para distinguir categorias (há quem não distinga
          vermelho de verde); acompanha o mapa de uma lista ou tabela com a mesma
          informação, legível por leitores de ecrã.
    experiment:
      md: |
        Muda o critério dos grupos: em vez do tipo, agrupa por século de fundação.
      code: |
        const lugares = dados.csv("lugares_historicos.csv");
        grafico.mapa(
          lugares.map((l) => [Number(l.longitude), Number(l.latitude), l.nome, Number(l.seculo_fundacao) <= 12 ? "até ao séc. XII" : "depois do séc. XII"]),
          "Lugares por época de fundação"
        );
      suggestions:
        - Faz fichas HTML para os portos.
    apply:
      - id: mapa-portos
        type: code
        title: Um mapa dos portos
        prompt: |
          Cria \`portos\`: um array com os lugares de \`tipo\` \`"porto"\`, cada um no
          formato \`[longitude, latitude, nome]\` (longitude e latitude como números).
          Desenha-o com \`grafico.mapa(portos, "Portos")\`.
        starter: |
          const lugares = dados.csv("lugares_historicos.csv");

        tests: |
          const certos = dados.csv("lugares_historicos.csv").filter((l) => l.tipo === "porto");
          assert(Array.isArray(portos) && portos.length === certos.length, \`Esperava \${certos.length} portos.\`);
          assert(portos.every((p) => typeof p[0] === "number" && typeof p[1] === "number"), "Longitude e latitude devem ser números (usa Number()).");
          assert(portos.every((p) => certos.some((c) => c.nome === p[2])), "O terceiro elemento deve ser o nome do lugar.");
          assert(__graficos__.some((g) => g.kind === "scatter" && g.map), "Desenha o mapa com grafico.mapa.");
        hints:
          - lugares.filter((l) => l.tipo === "porto") seleciona os portos.
          - .map((l) => [Number(l.longitude), Number(l.latitude), l.nome]) transforma cada um.
        solution: |
          const lugares = dados.csv("lugares_historicos.csv");
          const portos = lugares
            .filter((l) => l.tipo === "porto")
            .map((l) => [Number(l.longitude), Number(l.latitude), l.nome]);
          grafico.mapa(portos, "Portos");
          console.log(portos.length, "portos");
      - id: quiz-cartografia
        type: quiz
        question: Num mapa para o público, porque acompanhar os pontos com uma lista ou tabela?
        options:
          - text: Para que a informação seja acessível a quem não vê ou não distingue o mapa (leitores de ecrã, daltonismo).
            correct: true
            feedback: Exato — e uma tabela também permite ordenar e pesquisar.
          - text: Porque os mapas digitais não mostram nomes.
            feedback: Mostram; mas nem toda a gente os consegue ler.
          - text: Para ocupar espaço na página.
            feedback: A redundância aqui serve a acessibilidade.
    reflection:
      question: >
        Para quem farias um mapa da tua investigação? Que escolhas (seleção,
        cores, legenda) farias a pensar nesse público?
`,"/content/courses/11-edicao-conhecimento.yaml":`id: edicao-conhecimento
order: 11
title: Edição Crítica, TEI e Representação do Conhecimento
subtitle: Do texto com variantes ao grafo de conhecimento e aos dados abertos ligados
description: >
  Sete metodologias para editar textos e representar conhecimento de forma
  explícita e reutilizável: edição crítica digital, codificação TEI-XML,
  representação do conhecimento, engenharia de ontologias, grafos de
  conhecimento, web semântica e dados abertos ligados. Continuamos com o
  arquivo fictício da Casa-Museu Sarmento e o conto "A Cheia".
level: Intermédio
language: Python · XML/TEI
runtime: python
hours: 7
prerequisite: edicao-digital-tei
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: edicao-critica-digital
    title: Edição crítica digital
    method: Digital Scholarly Editing (Edição Crítica Digital)
    duration: 35
    skills: [edicao, texto]
    question: >
      O início de "A Cheia" sobrevive em três testemunhos — manuscrito, primeira
      edição e cópia tardia. Onde divergem, e como registar as variantes?
    intro: >
      A edição crítica estabelece um texto a partir de vários testemunhos e
      documenta as suas diferenças num **aparato crítico**. A edição digital
      permite mostrar todos os testemunhos lado a lado e gerar o aparato
      automaticamente a partir da **colação** (comparação sistemática).
    learn:
      - type: text
        md: |
          ## Colação automática

          \`dados/testemunhos.json\` tem três versões (A, B, C). O módulo \`difflib\`
          compara duas sequências de palavras e devolve as operações que
          transformam uma na outra: \`equal\`, \`replace\`, \`insert\`, \`delete\`.

          Ferramentas como CollateX fazem colação de muitos testemunhos e exportam
          o resultado em TEI (\`<app>\`, \`<lem>\`, \`<rdg wit="#B">\`).
      - type: code
        runnable: true
        code: |
          import json, difflib

          t = json.load(open("dados/testemunhos.json", encoding="utf-8"))["testemunhos"]
          a, b = t["A"].split(), t["B"].split()
          sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
          for op, i1, i2, j1, j2 in sm.get_opcodes():
              if op != "equal":
                  print(f"{op:>8}: A «{' '.join(a[i1:i2])}» ] B «{' '.join(b[j1:j2])}»")
          print("Semelhança A–B:", round(sm.ratio(), 3))
      - type: callout
        variant: method
        title: Variante substantiva ou gráfica?
        md: |
          "quer" / "queria" muda o sentido (variante **substantiva**);
          "Naquele" / "Naquelle" é só ortografia (variante **gráfica**). Muitas
          edições registam só as primeiras no aparato — a decisão deve ser
          explicada nos critérios de edição.
    experiment:
      md: |
        Compara A com C. A cópia tardia é mais próxima do manuscrito ou da edição?
      code: |
        import json, difflib
        t = json.load(open("dados/testemunhos.json", encoding="utf-8"))["testemunhos"]
        for x, y in [("A", "B"), ("A", "C"), ("B", "C")]:
            r = difflib.SequenceMatcher(a=t[x].split(), b=t[y].split(), autojunk=False).ratio()
            print(f"{x}–{y}: {r:.3f}")
      suggestions:
        - Mostra as variantes entre B e C.
    apply:
      - id: aparato-ab
        type: code
        title: Gerar um aparato
        prompt: |
          Usa \`difflib.SequenceMatcher\` sobre as palavras de A e C. Guarda em
          \`aparato\` a lista de strings, uma por operação diferente de \`equal\`, no
          formato \`"texto de A ] texto de C"\` (palavras separadas por espaços; se
          um dos lados estiver vazio, fica a string vazia).
        starter: |
          import json, difflib
          t = json.load(open("dados/testemunhos.json", encoding="utf-8"))["testemunhos"]
          a, c = t["A"].split(), t["C"].split()

        tests: |
          import difflib as _dl
          _sm = _dl.SequenceMatcher(a=a, b=c, autojunk=False)
          _e = [f"{' '.join(a[i1:i2])} ] {' '.join(c[j1:j2])}" for op, i1, i2, j1, j2 in _sm.get_opcodes() if op != "equal"]
          assert aparato == _e, f"Esperava {_e}."
          assert "Naquele ] Naquelle" in aparato
        hints:
          - sm = difflib.SequenceMatcher(a=a, b=c, autojunk=False)
          - Percorre sm.get_opcodes() e ignora as operações "equal".
          - "' '.join(a[i1:i2]) junta as palavras de A desse troço."
        solution: |
          import json, difflib
          t = json.load(open("dados/testemunhos.json", encoding="utf-8"))["testemunhos"]
          a, c = t["A"].split(), t["C"].split()
          sm = difflib.SequenceMatcher(a=a, b=c, autojunk=False)
          aparato = []
          for op, i1, i2, j1, j2 in sm.get_opcodes():
              if op != "equal":
                  aparato.append(f"{' '.join(a[i1:i2])} ] {' '.join(c[j1:j2])}")
          for linha in aparato:
              print(linha)
      - id: quiz-texto-base
        type: quiz
        question: Numa edição digital, porque se mantêm acessíveis todos os testemunhos e não apenas o texto crítico?
        options:
          - text: Para que o leitor possa verificar as escolhas do editor e estudar a história do texto.
            correct: true
            feedback: Exato — a edição digital torna o processo editorial transparente e reutilizável.
          - text: Porque não existe texto crítico em edições digitais.
            feedback: Existe; a diferença é que convive com os testemunhos.
          - text: Para ocupar mais espaço no servidor.
            feedback: O objetivo é científico, não técnico.
    reflection:
      question: >
        Que texto da tua área existe em várias versões (rascunhos, edições,
        traduções)? Que variantes interessaria registar?

  # -------------------------------------------------------------------------
  - id: codificacao-tei
    title: Codificação e estruturação de textos com TEI
    method: TEI-XML Encoding (Codificação e Estruturação de Textos)
    duration: 35
    skills: [edicao]
    runtime: xml
    question: >
      Como codificar a estrutura de um conto — título, parágrafos, falas,
      personagens — para que possa ser pesquisado, comparado e publicado?
    intro: >
      O curso de Edição Digital tratou cartas e manuscritos. Aqui codificamos a
      **estrutura literária** de um texto narrativo com a TEI: divisões, títulos,
      parágrafos, discurso direto (\`<said>\`) e referências a pessoas com
      identificadores (\`ref\`), que ligam o texto a uma lista de personagens.
    learn:
      - type: text
        md: |
          ## Estrutura de um texto narrativo em TEI

          \`\`\`xml
          <text>
            <body>
              <div type="conto">
                <head>A Cheia</head>
                <p>… <persName ref="#mluz">Maria da Luz</persName> …</p>
                <p><said who="#bombeiro">Venha, senhora, a casa fica.</said></p>
              </div>
            </body>
          </text>
          \`\`\`

          - \`ref="#mluz"\` aponta para uma \`<person xml:id="mluz">\` declarada no cabeçalho.
          - \`<said who="…">\` marca discurso direto e quem fala.
      - type: code
        runnable: true
        code: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>
              <fileDesc>
                <titleStmt><title>A Cheia (conto, versão de demonstração)</title></titleStmt>
                <publicationStmt><p>HumanCode — exemplo didático</p></publicationStmt>
                <sourceDesc><p>Texto fictício.</p></sourceDesc>
              </fileDesc>
              <profileDesc>
                <particDesc>
                  <listPerson>
                    <person xml:id="mluz"><persName>Maria da Luz</persName></person>
                    <person xml:id="bombeiro"><persName>rapaz dos bombeiros</persName></person>
                  </listPerson>
                </particDesc>
              </profileDesc>
            </teiHeader>
            <text>
              <body>
                <div type="conto">
                  <head>A Cheia</head>
                  <p>A <persName ref="#mluz">Maria da Luz</persName> viu a água chegar ao primeiro degrau.</p>
                  <p><said who="#bombeiro">Venha, senhora, a casa fica.</said></p>
                </div>
              </body>
            </text>
          </TEI>
      - type: callout
        variant: method
        title: Marcar é interpretar
        md: |
          Decidir que uma frase é discurso direto, ou que "a casa" é um lugar com
          nome, são decisões interpretativas. Documenta-as nas normas de
          codificação (\`<encodingDesc>\`), para que outros as possam discutir.
    experiment:
      md: |
        Acrescenta um terceiro parágrafo com uma fala da Maria da Luz
        (\`<said who="#mluz">A casa fica.</said>\`). O painel mostra os elementos usados.
      code: |
        <div type="conto">
          <head>A Cheia</head>
          <p>Ela olhou para a casa como quem olha para um filho.</p>
          <p><said who="#mluz">A casa fica</said>, repetiu baixinho.</p>
        </div>
      suggestions:
        - Marca "Maria da Luz" com persName e ref.
    apply:
      - id: codificar-conto
        type: code
        title: Codificar o final do conto
        prompt: |
          Codifica o excerto dentro do \`<body>\`:

          - um \`<div type="conto">\` com um \`<head>\` cujo texto é \`A Cheia\`;
          - dois \`<p>\`;
          - no primeiro, "Maria da Luz" marcado com \`<persName ref="#mluz">\`;
          - no segundo, a fala \`Esta casa já sobreviveu a uma cheia.\` marcada com
            \`<said who="#mluz">\`.
        starter: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>
              <fileDesc>
                <titleStmt><title>A Cheia — final</title></titleStmt>
                <publicationStmt><p>HumanCode</p></publicationStmt>
                <sourceDesc><p>Texto fictício.</p></sourceDesc>
              </fileDesc>
            </teiHeader>
            <text>
              <body>
                A Cheia
                Anos depois, a Maria da Luz foi à reunião.
                Pousou a fotografia na mesa e disse apenas: Esta casa já sobreviveu a uma cheia.
              </body>
            </text>
          </TEI>
        tests: |
          assert(existe("//tei:body/tei:div[@type='conto']"), "Falta <div type=\\"conto\\"> dentro do <body>.");
          assert(texto("//tei:div[@type='conto']/tei:head") === "A Cheia", "O <head> deve conter exatamente 'A Cheia'.");
          assert(contar("//tei:div[@type='conto']/tei:p") === 2, \`Esperava 2 parágrafos <p> dentro do <div>; encontrei \${contar("//tei:div[@type='conto']/tei:p")}.\`);
          assert(texto("(//tei:div[@type='conto']/tei:p)[1]/tei:persName[@ref='#mluz']") === "Maria da Luz", "No primeiro <p>, marca 'Maria da Luz' com <persName ref=\\"#mluz\\">.");
          assert(texto("(//tei:div[@type='conto']/tei:p)[2]/tei:said[@who='#mluz']").trim() === "Esta casa já sobreviveu a uma cheia.", "No segundo <p>, marca a fala com <said who=\\"#mluz\\">.");
        hints:
          - "Estrutura: \`<div type=\\"conto\\"><head>A Cheia</head><p>…</p><p>…</p></div>\`."
          - "\`<persName ref=\\"#mluz\\">Maria da Luz</persName>\`"
          - "\`<said who=\\"#mluz\\">Esta casa já sobreviveu a uma cheia.</said>\`"
        solution: |
          <TEI xmlns="http://www.tei-c.org/ns/1.0">
            <teiHeader>
              <fileDesc>
                <titleStmt><title>A Cheia — final</title></titleStmt>
                <publicationStmt><p>HumanCode</p></publicationStmt>
                <sourceDesc><p>Texto fictício.</p></sourceDesc>
              </fileDesc>
            </teiHeader>
            <text>
              <body>
                <div type="conto">
                  <head>A Cheia</head>
                  <p>Anos depois, a <persName ref="#mluz">Maria da Luz</persName> foi à reunião.</p>
                  <p>Pousou a fotografia na mesa e disse apenas: <said who="#mluz">Esta casa já sobreviveu a uma cheia.</said></p>
                </div>
              </body>
            </text>
          </TEI>
      - id: quiz-ref-tei
        type: quiz
        question: Para que serve o atributo ref="#mluz" num persName?
        options:
          - text: Liga cada menção à mesma pessoa, declarada uma vez, mesmo que o texto lhe chame "ela" ou "a senhora".
            correct: true
            feedback: Exato — permite contar menções, construir índices e ligar a fontes externas.
          - text: Muda a cor do nome na publicação.
            feedback: A apresentação é feita depois, com CSS ou XSLT.
          - text: É obrigatório em todos os elementos TEI.
            feedback: É opcional; usa-se quando interessa identificar entidades.
    reflection:
      question: >
        Que elementos estruturais (falas, estrofes, notas, cenas) seriam
        importantes codificar nos textos que estudas?

  # -------------------------------------------------------------------------
  - id: representacao-conhecimento
    title: Representação do conhecimento
    method: Knowledge Representation (Representação do Conhecimento)
    duration: 30
    skills: [edicao, logica]
    question: >
      "Amélia Sarmento, professora nascida em Braga, escreveu em 1891 a Rosa
      Teixeira." Como dizer isto de forma que um computador possa raciocinar?
    intro: >
      Representar conhecimento é escolher **entidades**, **propriedades** e
      **relações** e escrevê-las numa forma explícita. A forma mais simples e
      flexível é o **triplo**: *sujeito — predicado — objeto*.
    learn:
      - type: text
        md: |
          ## Tabela vs. triplos

          Numa tabela, as colunas fixam à partida o que se pode dizer. Com triplos,
          qualquer afirmação nova é só mais uma linha:

          | sujeito | predicado | objeto |
          |---|---|---|
          | AmeliaSarmento | profissao | "Professora" |
          | AmeliaSarmento | nasceuEm | Braga |
          | Carta42 | remetente | AmeliaSarmento |
          | Carta42 | destinatario | RosaTeixeira |

          Consultar é procurar triplos que encaixam num **padrão** (com lugares
          "vazios" que funcionam como variáveis).
      - type: code
        runnable: true
        code: |
          triplos = [
              ("AmeliaSarmento", "profissao", "Professora"),
              ("AmeliaSarmento", "nasceuEm", "Braga"),
              ("RosaTeixeira", "nasceuEm", "Lisboa"),
              ("Carta42", "remetente", "AmeliaSarmento"),
              ("Carta42", "destinatario", "RosaTeixeira"),
              ("Carta42", "data", "1891-05-12"),
              ("Carta17", "remetente", "JoaquimFerraz"),
              ("Carta17", "destinatario", "AmeliaSarmento"),
          ]
          print("Quem nasceu onde?")
          for s, p, o in triplos:
              if p == "nasceuEm":
                  print(" ", s, "→", o)
          print("O que sabemos sobre a Carta42?")
          for s, p, o in triplos:
              if s == "Carta42":
                  print(" ", p, "=", o)
      - type: callout
        variant: method
        title: Afirmações têm fonte
        md: |
          "Nasceu em Braga" segundo quem? Em humanidades, é comum representar
          também a **proveniência** e a **incerteza** de cada afirmação (por
          exemplo, com modelos como CIDOC CRM ou com *named graphs*).
    experiment:
      md: |
        Acrescenta triplos teus (uma nova carta, uma nova pessoa) e volta a consultar.
      code: |
        triplos = [("Carta42", "remetente", "AmeliaSarmento"), ("Carta42", "destinatario", "RosaTeixeira")]
        triplos.append(("Carta99", "remetente", "RosaTeixeira"))
        triplos.append(("Carta99", "destinatario", "AmeliaSarmento"))
        enviadas = [s for s, p, o in triplos if p == "remetente" and o == "RosaTeixeira"]
        print("Cartas enviadas por Rosa:", enviadas)
      suggestions:
        - Acrescenta a data da Carta99 e um lugar de escrita.
    apply:
      - id: consulta-padrao
        type: code
        title: Consultar por padrão
        prompt: |
          Escreve \`consultar(s=None, p=None, o=None)\` que devolve a lista dos triplos
          em que cada valor dado é igual ao do triplo (\`None\` aceita qualquer valor).
          Depois guarda em \`cartas_amelia\` a lista dos **sujeitos** dos triplos com
          predicado \`"remetente"\` e objeto \`"AmeliaSarmento"\`.
        starter: |
          triplos = [
              ("AmeliaSarmento", "profissao", "Professora"),
              ("AmeliaSarmento", "nasceuEm", "Braga"),
              ("Carta42", "remetente", "AmeliaSarmento"),
              ("Carta42", "destinatario", "RosaTeixeira"),
              ("Carta17", "remetente", "JoaquimFerraz"),
              ("Carta17", "destinatario", "AmeliaSarmento"),
              ("Carta51", "remetente", "AmeliaSarmento"),
              ("Carta51", "destinatario", "JoaquimFerraz"),
          ]

        tests: |
          assert consultar(s="AmeliaSarmento") == triplos[:2], "consultar(s='AmeliaSarmento') deve devolver os dois triplos sobre Amélia."
          assert len(consultar()) == len(triplos), "Sem argumentos, consultar() devolve todos os triplos."
          assert consultar(p="destinatario", o="AmeliaSarmento") == [("Carta17", "destinatario", "AmeliaSarmento")]
          assert cartas_amelia == ["Carta42", "Carta51"], f"cartas_amelia deveria ser ['Carta42', 'Carta51']; é {cartas_amelia}."
        hints:
          - Um triplo encaixa se (s is None or s == ts) para cada uma das três posições.
          - "[t[0] for t in consultar(p='remetente', o='AmeliaSarmento')]"
        solution: |
          triplos = [
              ("AmeliaSarmento", "profissao", "Professora"),
              ("AmeliaSarmento", "nasceuEm", "Braga"),
              ("Carta42", "remetente", "AmeliaSarmento"),
              ("Carta42", "destinatario", "RosaTeixeira"),
              ("Carta17", "remetente", "JoaquimFerraz"),
              ("Carta17", "destinatario", "AmeliaSarmento"),
              ("Carta51", "remetente", "AmeliaSarmento"),
              ("Carta51", "destinatario", "JoaquimFerraz"),
          ]

          def consultar(s=None, p=None, o=None):
              return [t for t in triplos
                      if (s is None or t[0] == s) and (p is None or t[1] == p) and (o is None or t[2] == o)]

          cartas_amelia = [t[0] for t in consultar(p="remetente", o="AmeliaSarmento")]
          print(cartas_amelia)
      - id: quiz-triplos
        type: quiz
        question: Qual é a vantagem dos triplos em relação a uma tabela com colunas fixas?
        options:
          - text: Permitem acrescentar novos tipos de afirmação sem mudar a estrutura dos dados.
            correct: true
            feedback: Exato — é essa flexibilidade que os torna adequados a fontes heterogéneas.
          - text: Ocupam sempre menos espaço.
            feedback: Muitas vezes ocupam mais; a vantagem é a flexibilidade.
          - text: Dispensam qualquer modelação.
            feedback: Continua a ser preciso decidir entidades e predicados (ver ontologias).
    reflection:
      question: >
        Escreve três afirmações da tua investigação como triplos. Que predicados
        precisaste de inventar?

  # -------------------------------------------------------------------------
  - id: engenharia-ontologias
    title: Engenharia de ontologias
    method: Ontology Engineering (Engenharia de Ontologias)
    duration: 35
    skills: [edicao, logica]
    question: >
      Se toda a carta é um documento epistolar, e todo o documento epistolar é um
      documento, como pode o computador concluir que a Carta42 é um documento
      sem que ninguém o tenha escrito?
    intro: >
      Uma ontologia define formalmente as **classes** de um domínio, as suas
      **hierarquias** (subclasses) e as **propriedades** que as ligam. Com ela,
      um sistema pode fazer **inferências**. Em património, ontologias como o
      CIDOC CRM permitem integrar dados de museus, arquivos e bibliotecas.
    learn:
      - type: text
        md: |
          ## Classes e subclasses

          - \`Carta ⊑ DocumentoEpistolar\` (toda a carta é um documento epistolar)
          - \`Bilhete ⊑ DocumentoEpistolar\`
          - \`DocumentoEpistolar ⊑ Documento\`

          A relação de subclasse é **transitiva**: se A ⊑ B e B ⊑ C, então A ⊑ C.
          Se \`Carta42\` é uma \`Carta\`, é também um \`Documento\`.

          Passos de engenharia de ontologias: definir o âmbito e as **perguntas de
          competência** ("que documentos escreveu X?"), reutilizar ontologias
          existentes, modelar, testar com dados reais.
      - type: code
        runnable: true
        code: |
          subclasse = {"Carta": "DocumentoEpistolar", "Bilhete": "DocumentoEpistolar",
                       "DocumentoEpistolar": "Documento", "Cidade": "Lugar"}
          tipo = {"Carta42": "Carta", "Carta17": "Carta", "Bilhete03": "Bilhete", "Braga": "Cidade"}

          def superclasses(c):
              res = []
              while c in subclasse:
                  c = subclasse[c]
                  res.append(c)
              return res

          for inst, c in tipo.items():
              print(f"{inst}: {c} → {' → '.join(superclasses(c)) or '(sem superclasse)'}")
      - type: callout
        variant: method
        title: Reutilizar antes de inventar
        md: |
          Antes de criar classes novas, procura em vocabulários estabelecidos
          (CIDOC CRM, FOAF, Dublin Core, schema.org). Uma ontologia própria só é
          interoperável se se ligar às existentes.
    experiment:
      md: |
        Acrescenta uma classe \`Postal\` subclasse de \`DocumentoEpistolar\` e uma
        instância. A inferência funciona sem mais código?
      code: |
        subclasse = {"Carta": "DocumentoEpistolar", "DocumentoEpistolar": "Documento"}
        subclasse["Postal"] = "DocumentoEpistolar"
        tipo = {"Postal07": "Postal"}
        c = tipo["Postal07"]
        cadeia = [c]
        while c in subclasse:
            c = subclasse[c]; cadeia.append(c)
        print(" ⊑ ".join(cadeia))
      suggestions:
        - Cria uma hierarquia para lugares (Freguesia ⊑ Concelho?). É uma boa modelação?
    apply:
      - id: instancias-inferidas
        type: code
        title: Inferir instâncias
        prompt: |
          Escreve \`instancias_de(classe)\` que devolve a lista **ordenada** das
          instâncias cujo tipo é a classe **ou qualquer subclasse dela** (direta
          ou indireta). Guarda em \`epistolares\` o resultado para
          \`"DocumentoEpistolar"\` e em \`documentos\` o resultado para \`"Documento"\`.
        starter: |
          subclasse = {"Carta": "DocumentoEpistolar", "Bilhete": "DocumentoEpistolar",
                       "DocumentoEpistolar": "Documento", "Livro": "Documento", "Cidade": "Lugar"}
          tipo = {"Carta42": "Carta", "Carta17": "Carta", "Bilhete03": "Bilhete",
                  "Almanaque1890": "Livro", "Braga": "Cidade"}

        tests: |
          assert epistolares == ["Bilhete03", "Carta17", "Carta42"], f"epistolares deveria ser ['Bilhete03', 'Carta17', 'Carta42']; é {epistolares}."
          assert documentos == ["Almanaque1890", "Bilhete03", "Carta17", "Carta42"], f"documentos está {documentos}."
          assert instancias_de("Lugar") == ["Braga"]
        hints:
          - Para cada instância, sobe a cadeia de superclasses do seu tipo (como em superclasses()).
          - A instância pertence à classe se a classe for o tipo ou estiver na cadeia.
          - sorted(...) ordena o resultado.
        solution: |
          subclasse = {"Carta": "DocumentoEpistolar", "Bilhete": "DocumentoEpistolar",
                       "DocumentoEpistolar": "Documento", "Livro": "Documento", "Cidade": "Lugar"}
          tipo = {"Carta42": "Carta", "Carta17": "Carta", "Bilhete03": "Bilhete",
                  "Almanaque1890": "Livro", "Braga": "Cidade"}

          def cadeia(c):
              res = [c]
              while c in subclasse:
                  c = subclasse[c]
                  res.append(c)
              return res

          def instancias_de(classe):
              return sorted(i for i, c in tipo.items() if classe in cadeia(c))

          epistolares = instancias_de("DocumentoEpistolar")
          documentos = instancias_de("Documento")
          print(epistolares, documentos)
      - id: quiz-competencia
        type: quiz
        question: O que são "perguntas de competência" no desenho de uma ontologia?
        options:
          - text: Perguntas que a ontologia deve permitir responder, usadas para definir o âmbito e testar o modelo.
            correct: true
            feedback: Exato — por exemplo, "que cartas foram escritas em Braga antes de 1900?".
          - text: Perguntas para avaliar a competência de quem programa.
            feedback: Não; são requisitos do modelo.
          - text: Perguntas que só um especialista em lógica entende.
            feedback: Devem ser escritas na linguagem do domínio, pelos investigadores.
    reflection:
      question: >
        Escreve três perguntas de competência para uma ontologia da tua área.
        Que classes e propriedades seriam necessárias?

  # -------------------------------------------------------------------------
  - id: grafos-conhecimento
    title: Grafos de conhecimento
    method: Knowledge Graphs (Grafos de Conhecimento)
    duration: 35
    skills: [edicao, arquivos]
    question: >
      Num grafo com pessoas, cartas e cidades, quem é mencionado nas cartas
      recebidas por Rosa Teixeira — e onde nasceram essas pessoas?
    intro: >
      Um grafo de conhecimento junta muitos triplos num grafo navegável: os nós
      são entidades, as arestas são predicados. O Wikidata é o maior grafo de
      conhecimento aberto e é muito usado em humanidades digitais.
    learn:
      - type: text
        md: |
          ## Ler um grafo em N-Triples

          \`dados/grafo_correspondencia.nt\` usa o formato **N-Triples**: uma linha
          por triplo, com identificadores entre \`<…>\` e textos entre aspas.

          \`\`\`
          <http://exemplo.org/hc/Carta42> <http://exemplo.org/hc/voc/remetente> <http://exemplo.org/hc/AmeliaSarmento> .
          \`\`\`

          Para ler mais facilmente, encurtamos cada identificador à sua última parte.
      - type: code
        runnable: true
        code: |
          import re

          def curto(t):
              return t.strip('"') if t.startswith('"') else re.split(r"[/#]", t.strip("<>"))[-1]

          triplos = []
          for linha in open("dados/grafo_correspondencia.nt", encoding="utf-8"):
              if linha.startswith("#") or not linha.strip():
                  continue
              m = re.match(r'(<[^>]+>) (<[^>]+>) (<[^>]+>|"[^"]*") \\.', linha.strip())
              triplos.append(tuple(curto(x) for x in m.groups()))
          print(len(triplos), "triplos")

          # Caminho em dois passos: carta → menciona → pessoa → nasceuEm → cidade
          nasceu = {s: o for s, p, o in triplos if p == "nasceuEm"}
          for s, p, o in triplos:
              if p == "menciona":
                  print(f"{s} menciona {o} (nascido/a em {nasceu.get(o, '?')})")
      - type: callout
        variant: tip
        title: Na prática
        md: |
          A biblioteca *rdflib* (Python) lê RDF em vários formatos e executa
          consultas SPARQL. Bases como Wikidata, Europeana ou o Arquivo.pt
          disponibilizam pontos de acesso SPARQL ou APIs.
    experiment:
      md: |
        Mostra o grafo das relações entre pessoas e cartas.
      code: |
        import re
        from humancode import grafico_rede
        curto = lambda t: t.strip('"') if t.startswith('"') else re.split(r"[/#]", t.strip("<>"))[-1]
        T = [tuple(curto(x) for x in re.match(r'(<[^>]+>) (<[^>]+>) (<[^>]+>|"[^"]*") \\.', l.strip()).groups())
             for l in open("dados/grafo_correspondencia.nt", encoding="utf-8") if l.startswith("<")]
        grafico_rede([(s, o) for s, p, o in T if p in ("remetente", "destinatario", "menciona")],
                     titulo="Cartas, remetentes, destinatários e menções")
      suggestions:
        - Acrescenta o predicado nasceuEm ao filtro.
    apply:
      - id: remetentes-rosa
        type: code
        title: Quem escreveu a Rosa?
        prompt: |
          Com a lista \`triplos\` (já lida e encurtada), encontra as cartas cujo
          \`destinatario\` é \`RosaTeixeira\` e, para cada uma, o seu \`remetente\`.
          Guarda em \`remetentes_rosa\` a lista **ordenada e sem repetições** dos
          **nomes** (\`name\`) desses remetentes.
        starter: |
          import re
          curto = lambda t: t.strip('"') if t.startswith('"') else re.split(r"[/#]", t.strip("<>"))[-1]
          triplos = [tuple(curto(x) for x in re.match(r'(<[^>]+>) (<[^>]+>) (<[^>]+>|"[^"]*") \\.', l.strip()).groups())
                     for l in open("dados/grafo_correspondencia.nt", encoding="utf-8") if l.startswith("<")]

        tests: |
          assert remetentes_rosa == ["Amélia Sarmento", "Marie Duval"], f"Esperava ['Amélia Sarmento', 'Marie Duval']; obtive {remetentes_rosa}."
        hints:
          - "Primeiro: cartas = [s for s, p, o in triplos if p == 'destinatario' and o == 'RosaTeixeira']"
          - Depois, para cada carta, procura o triplo (carta, "remetente", pessoa).
          - O nome está no triplo (pessoa, "name", "…"). Usa sorted(set(...)).
        solution: |
          import re
          curto = lambda t: t.strip('"') if t.startswith('"') else re.split(r"[/#]", t.strip("<>"))[-1]
          triplos = [tuple(curto(x) for x in re.match(r'(<[^>]+>) (<[^>]+>) (<[^>]+>|"[^"]*") \\.', l.strip()).groups())
                     for l in open("dados/grafo_correspondencia.nt", encoding="utf-8") if l.startswith("<")]

          cartas = {s for s, p, o in triplos if p == "destinatario" and o == "RosaTeixeira"}
          pessoas = {o for s, p, o in triplos if p == "remetente" and s in cartas}
          nomes = {s: o for s, p, o in triplos if p == "name"}
          remetentes_rosa = sorted({nomes[p] for p in pessoas})
          print(remetentes_rosa)
      - id: quiz-grafo
        type: quiz
        question: Que pergunta é especialmente fácil num grafo de conhecimento e difícil numa tabela simples?
        options:
          - text: Perguntas com vários "saltos", como "onde nasceram as pessoas mencionadas nas cartas recebidas por Rosa?".
            correct: true
            feedback: Exato — percorrer relações encadeadas é o ponto forte dos grafos.
          - text: Contar quantas linhas tem um ficheiro.
            feedback: Isso é fácil em qualquer formato.
          - text: Ordenar valores numéricos.
            feedback: As tabelas fazem isso muito bem.
    reflection:
      question: >
        Que perguntas "com vários saltos" gostarias de fazer às tuas fontes?

  # -------------------------------------------------------------------------
  - id: web-semantica
    title: Web semântica
    method: Semantic Web (Web Semântica)
    duration: 35
    skills: [edicao, logica]
    question: >
      Como escrever uma consulta que encontre "todas as cartas enviadas por
      alguém nascido em Portugal, com a respetiva data" — à maneira do SPARQL?
    intro: >
      A web semântica, proposta por Tim Berners-Lee, é um conjunto de normas do
      W3C para publicar dados que as máquinas entendem: **URI** para identificar
      coisas, **RDF** para afirmar triplos, **RDFS/OWL** para ontologias e
      **SPARQL** para consultar. Aqui implementamos o coração do SPARQL: padrões
      de triplos com variáveis.
    learn:
      - type: text
        md: |
          ## Padrões com variáveis

          Em SPARQL:

          \`\`\`sparql
          SELECT ?carta ?data WHERE {
            ?carta ex:remetente ?pessoa .
            ?pessoa ex:nasceuEm ?cidade .
            ?cidade ex:pais ex:Portugal .
            ?carta dc:date ?data .
          }
          \`\`\`

          Cada linha é um padrão; os termos começados por \`?\` são **variáveis**. O
          motor procura todas as combinações de valores que satisfazem todos os
          padrões ao mesmo tempo.
      - type: code
        runnable: true
        code: |
          import re
          curto = lambda t: t.strip('"') if t.startswith('"') else re.split(r"[/#]", t.strip("<>"))[-1]
          triplos = [tuple(curto(x) for x in re.match(r'(<[^>]+>) (<[^>]+>) (<[^>]+>|"[^"]*") \\.', l.strip()).groups())
                     for l in open("dados/grafo_correspondencia.nt", encoding="utf-8") if l.startswith("<")]

          def consulta(padroes, ligacoes=None):
              """Devolve todas as atribuições de variáveis que satisfazem os padrões."""
              ligacoes = ligacoes or {}
              if not padroes:
                  return [ligacoes]
              (s, p, o), resto = padroes[0], padroes[1:]
              resultados = []
              for t in triplos:
                  nova = dict(ligacoes)
                  ok = True
                  for termo, valor in zip((s, p, o), t):
                      if termo.startswith("?"):
                          if nova.setdefault(termo, valor) != valor:
                              ok = False
                      elif termo != valor:
                          ok = False
                  if ok:
                      resultados += consulta(resto, nova)
              return resultados

          for r in consulta([("?carta", "remetente", "?pessoa"), ("?pessoa", "nasceuEm", "?cidade"),
                             ("?cidade", "pais", "Portugal"), ("?carta", "date", "?data")]):
              print(r["?carta"], r["?data"], "—", r["?pessoa"], "de", r["?cidade"])
      - type: callout
        variant: method
        title: URI em vez de nomes
        md: |
          "Porto" pode ser a cidade, o vinho ou um porto de mar. Na web semântica
          cada coisa tem um **URI** único (por exemplo, a entrada do Wikidata), o
          que elimina ambiguidades quando se juntam dados de fontes diferentes.
    experiment:
      md: |
        Escreve outra consulta: que pessoas são mencionadas em cartas e qual a sua profissão?
      code: |
        import re
        curto = lambda t: t.strip('"') if t.startswith('"') else re.split(r"[/#]", t.strip("<>"))[-1]
        triplos = [tuple(curto(x) for x in re.match(r'(<[^>]+>) (<[^>]+>) (<[^>]+>|"[^"]*") \\.', l.strip()).groups())
                   for l in open("dados/grafo_correspondencia.nt", encoding="utf-8") if l.startswith("<")]

        def consulta(padroes, lig=None):
            lig = lig or {}
            if not padroes:
                return [lig]
            out = []
            for t in triplos:
                nova, ok = dict(lig), True
                for termo, valor in zip(padroes[0], t):
                    ok = ok and (nova.setdefault(termo, valor) == valor if termo.startswith("?") else termo == valor)
                if ok:
                    out += consulta(padroes[1:], nova)
            return out

        padroes = [("?carta", "menciona", "?p"), ("?p", "name", "?nome")]
        for r in consulta(padroes):
            print(r["?carta"], "menciona", r["?nome"])
      suggestions:
        - Junta o padrão ("?p", "nasceuEm", "?cidade").
    apply:
      - id: padroes-sparql
        type: code
        title: Escrever os padrões
        prompt: |
          A função \`consulta\` já está definida. Escreve a lista \`padroes\` para
          obter as cartas (\`?carta\`) **recebidas** por pessoas nascidas em
          **Braga** e a sua data (\`?data\`). Guarda em \`resultado\` a lista
          **ordenada** de pares \`(carta, data)\`.
        starter: |
          import re
          curto = lambda t: t.strip('"') if t.startswith('"') else re.split(r"[/#]", t.strip("<>"))[-1]
          triplos = [tuple(curto(x) for x in re.match(r'(<[^>]+>) (<[^>]+>) (<[^>]+>|"[^"]*") \\.', l.strip()).groups())
                     for l in open("dados/grafo_correspondencia.nt", encoding="utf-8") if l.startswith("<")]

          def consulta(padroes, ligacoes=None):
              ligacoes = ligacoes or {}
              if not padroes:
                  return [ligacoes]
              (s, p, o), resto = padroes[0], padroes[1:]
              out = []
              for t in triplos:
                  nova, ok = dict(ligacoes), True
                  for termo, valor in zip((s, p, o), t):
                      if termo.startswith("?"):
                          ok = ok and nova.setdefault(termo, valor) == valor
                      else:
                          ok = ok and termo == valor
                  if ok:
                      out += consulta(resto, nova)
              return out

        tests: |
          assert resultado == [("Bilhete03", "1895-01-08"), ("Carta17", "1884-03-02")], f"Esperava [('Bilhete03', '1895-01-08'), ('Carta17', '1884-03-02')]; obtive {resultado}."
          assert any(p[1] == "destinatario" for p in padroes), "Usa o predicado destinatario (cartas recebidas)."
        hints:
          - "Padrões: (?carta, destinatario, ?pessoa), (?pessoa, nasceuEm, Braga), (?carta, date, ?data)."
          - "resultado = sorted((r['?carta'], r['?data']) for r in consulta(padroes))"
        solution: |
          import re
          curto = lambda t: t.strip('"') if t.startswith('"') else re.split(r"[/#]", t.strip("<>"))[-1]
          triplos = [tuple(curto(x) for x in re.match(r'(<[^>]+>) (<[^>]+>) (<[^>]+>|"[^"]*") \\.', l.strip()).groups())
                     for l in open("dados/grafo_correspondencia.nt", encoding="utf-8") if l.startswith("<")]

          def consulta(padroes, ligacoes=None):
              ligacoes = ligacoes or {}
              if not padroes:
                  return [ligacoes]
              (s, p, o), resto = padroes[0], padroes[1:]
              out = []
              for t in triplos:
                  nova, ok = dict(ligacoes), True
                  for termo, valor in zip((s, p, o), t):
                      if termo.startswith("?"):
                          ok = ok and nova.setdefault(termo, valor) == valor
                      else:
                          ok = ok and termo == valor
                  if ok:
                      out += consulta(resto, nova)
              return out

          padroes = [("?carta", "destinatario", "?pessoa"), ("?pessoa", "nasceuEm", "Braga"), ("?carta", "date", "?data")]
          resultado = sorted((r["?carta"], r["?data"]) for r in consulta(padroes))
          print(resultado)
      - id: quiz-uri
        type: quiz
        question: Porque é que a web semântica usa URI em vez de nomes simples como "Porto"?
        options:
          - text: Para identificar cada coisa de forma única e global, evitando confusões ao juntar dados de várias fontes.
            correct: true
            feedback: Exato — dois projetos que usam o mesmo URI estão a falar da mesma coisa.
          - text: Porque os nomes não podem ter acentos.
            feedback: Os textos (literais) podem ter acentos; o problema é a ambiguidade.
          - text: Para que os dados só funcionem dentro de um site.
            feedback: É o contrário — os URI tornam os dados ligáveis em toda a web.
    reflection:
      question: >
        Que entidades das tuas fontes são ambíguas (homónimos, lugares com o
        mesmo nome)? Como as identificarias?

  # -------------------------------------------------------------------------
  - id: dados-abertos-ligados
    title: Dados abertos ligados
    method: Linked Open Data (Dados Abertos Ligados)
    duration: 30
    skills: [edicao, metodo]
    question: >
      Como publicar a ficha de uma pessoa do arquivo de forma que outros projetos
      a possam ligar aos seus dados — e ela se ligue a autoridades como o Wikidata?
    intro: >
      Dados abertos ligados (*Linked Open Data*, LOD) são dados publicados com
      licença aberta, em formatos normalizados (RDF), com URI e com **ligações** a
      outros conjuntos de dados. A escala de 5 estrelas de Tim Berners-Lee mede
      esse caminho.
    learn:
      - type: text
        md: |
          ## As 5 estrelas

          | ★ | Requisito |
          |---|---|
          | 1 | disponível na web, com licença aberta (mesmo em PDF) |
          | 2 | estruturado (ex. folha de cálculo) |
          | 3 | formato aberto (CSV em vez de XLSX) |
          | 4 | URI para identificar as coisas (RDF) |
          | 5 | ligado a outros dados (\`owl:sameAs\`, \`skos:exactMatch\`) |

          O **JSON-LD** é um formato de RDF fácil de produzir com Python: um JSON
          com um \`@context\` que diz o que significa cada chave.
      - type: code
        runnable: true
        code: |
          import json

          rosa = {
              "@context": {
                  "name": "http://xmlns.com/foaf/0.1/name",
                  "birthPlace": {"@id": "http://schema.org/birthPlace", "@type": "@id"},
                  "sameAs": {"@id": "http://www.w3.org/2002/07/owl#sameAs", "@type": "@id"},
              },
              "@id": "http://exemplo.org/hc/RosaTeixeira",
              "@type": "http://xmlns.com/foaf/0.1/Person",
              "name": "Rosa Teixeira",
              "birthPlace": "http://www.wikidata.org/entity/Q597",
          }
          print(json.dumps(rosa, ensure_ascii=False, indent=2))
          print("\\nQ597 é o identificador de Lisboa no Wikidata: o local de nascimento liga-se a uma autoridade externa.")
      - type: callout
        variant: ethics
        title: Aberto não significa sem cuidado
        md: |
          Antes de publicar dados sobre pessoas, verifica direitos, dados pessoais
          (RGPD) e sensibilidades das comunidades representadas. Os princípios
          **FAIR** (encontráveis, acessíveis, interoperáveis, reutilizáveis) e
          **CARE** (para dados de povos indígenas) ajudam a decidir.
    experiment:
      md: |
        Converte os lugares do gazetteer em JSON-LD (um objeto por lugar).
      code: |
        import csv, json
        with open("dados/lugares_historicos.csv", encoding="utf-8") as f:
            lugares = list(csv.DictReader(f))
        grafo = [{"@id": f"http://exemplo.org/hc/lugar/{l['nome'].replace(' ', '_')}",
                  "name": l["nome"], "latitude": float(l["latitude"]), "longitude": float(l["longitude"])} for l in lugares[:3]]
        print(json.dumps({"@context": "http://schema.org/", "@graph": grafo}, ensure_ascii=False, indent=1))
      suggestions:
        - Acrescenta o tipo de lugar como propriedade.
    apply:
      - id: ficha-jsonld
        type: code
        title: Uma ficha em JSON-LD
        prompt: |
          Cria o dicionário \`marie\` em JSON-LD com:

          - \`"@context"\` igual ao dicionário \`contexto\` dado;
          - \`"@id"\`: \`"http://exemplo.org/hc/MarieDuval"\`;
          - \`"name"\`: \`"Marie Duval"\`;
          - \`"birthPlace"\`: o URI de Paris no Wikidata, \`"http://www.wikidata.org/entity/Q90"\`.

          Depois guarda em \`texto_jsonld\` o resultado de \`json.dumps(marie, ensure_ascii=False)\`.
        starter: |
          import json
          contexto = {
              "name": "http://xmlns.com/foaf/0.1/name",
              "birthPlace": {"@id": "http://schema.org/birthPlace", "@type": "@id"},
          }

        tests: |
          import json as _j
          assert marie["@context"] == contexto, "O @context deve ser o dicionário contexto."
          assert marie["@id"] == "http://exemplo.org/hc/MarieDuval", "O @id deve ser o URI dado."
          assert marie["name"] == "Marie Duval"
          assert marie["birthPlace"] == "http://www.wikidata.org/entity/Q90", "birthPlace deve ser o URI de Paris no Wikidata."
          assert _j.loads(texto_jsonld) == marie, "texto_jsonld deve ser o JSON de marie (json.dumps)."
        hints:
          - Um dicionário com as chaves "@context", "@id", "name" e "birthPlace".
          - json.dumps(marie, ensure_ascii=False) converte para texto.
        solution: |
          import json
          contexto = {
              "name": "http://xmlns.com/foaf/0.1/name",
              "birthPlace": {"@id": "http://schema.org/birthPlace", "@type": "@id"},
          }
          marie = {
              "@context": contexto,
              "@id": "http://exemplo.org/hc/MarieDuval",
              "name": "Marie Duval",
              "birthPlace": "http://www.wikidata.org/entity/Q90",
          }
          texto_jsonld = json.dumps(marie, ensure_ascii=False)
          print(texto_jsonld)
      - id: quiz-estrelas
        type: quiz
        question: Um arquivo publica o seu inventário em CSV com licença aberta, mas sem URI nem ligações. Quantas estrelas tem?
        options:
          - text: Três — está na web, estruturado e em formato aberto.
            correct: true
            feedback: Certo. Para chegar às 5, faltam URI (4) e ligações a outros dados (5).
          - text: Cinco, porque é aberto.
            feedback: A abertura é só a primeira estrela.
          - text: Uma, porque CSV não conta.
            feedback: CSV é estruturado e aberto — vale três estrelas.
    reflection:
      question: >
        Que conjunto de dados da tua investigação poderias publicar como dados
        abertos? Que autoridades externas (Wikidata, VIAF, GeoNames) usarias?
`,"/content/courses/12-arquivos-preservacao-curadoria.yaml":`id: arquivos-preservacao-curadoria
order: 12
title: Arquivística Digital, Preservação e Curadoria
subtitle: Descrever, preservar, limpar e reproduzir — para que os dados durem e possam ser verificados
description: >
  Quatro metodologias para cuidar de fontes e dados digitais ao longo do tempo:
  arquivística digital, preservação digital, curadoria de dados e investigação
  reprodutível. Trabalhamos com o inventário da Casa-Museu Sarmento, um pequeno
  repositório com somas de verificação e uma lista de metadados com problemas.
level: Intermédio
language: Python
runtime: python
hours: 4
prerequisite: python-csh
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: arquivistica-digital
    title: Arquivística digital
    method: Digital Archiving (Arquivística Digital)
    duration: 30
    skills: [arquivos, metodo]
    question: >
      Como descrever um fundo de arquivo de forma normalizada — e verificar
      automaticamente se a descrição é coerente com os documentos?
    intro: >
      A arquivística digital aplica os princípios arquivísticos (proveniência,
      ordem original, descrição multinível) a fundos digitalizados e nado-digitais.
      A norma ISAD(G) define os elementos de descrição; a EAD codifica-os em XML.
    learn:
      - type: text
        md: |
          ## Elementos essenciais da ISAD(G)

          | Elemento | Coluna em \`inventario_fundo.csv\` |
          |---|---|
          | Código de referência | \`codigo\` |
          | Título | \`titulo\` |
          | Datas | \`datas\` |
          | Nível de descrição | \`nivel\` |

          A descrição é **multinível**: do geral (fundo) para o particular
          (documento), e cada nível herda o contexto do anterior.
      - type: code
        runnable: true
        code: |
          import csv

          with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
              inv = list(csv.DictReader(f))

          def intervalo(datas):
              partes = datas.split("-")
              return int(partes[0]), int(partes[-1])

          for item in inv:
              ini, fim = intervalo(item["datas"])
              print(f"{item['codigo']:<20} {item['nivel']:<10} {ini}–{fim}  {item['titulo']}")
      - type: callout
        variant: method
        title: Respeito pela proveniência
        md: |
          Digitalizar não deve desfazer a ordem original. Um repositório pode
          oferecer pesquisa por assunto, mas a descrição deve manter a ligação de
          cada documento à série e ao fundo de onde veio.
    experiment:
      md: |
        Verifica se as datas de cada nível cabem nas datas do nível superior.
      code: |
        import csv
        with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
            inv = {i["codigo"]: i for i in csv.DictReader(f)}
        iv = lambda d: (int(d.split("-")[0]), int(d.split("-")[-1]))
        for cod, item in inv.items():
            pai = cod.rsplit("/", 1)[0]
            if pai in inv:
                (a, b), (pa, pb) = iv(item["datas"]), iv(inv[pai]["datas"])
                estado = "ok" if pa <= a and b <= pb else "FORA DO INTERVALO"
                print(f"{cod}: {a}–{b} em {pa}–{pb} → {estado}")
      suggestions:
        - Muda uma data no ficheiro (em memória) para ver o alerta.
    apply:
      - id: datas-extremas
        type: code
        title: Datas extremas das séries
        prompt: |
          Para cada **série**, calcula as datas extremas dos seus documentos
          (filhos diretos com \`nivel == "documento"\`). Guarda em \`extremas\` um
          dicionário \`{código da série: (ano mínimo, ano máximo)}\` — só para
          séries com pelo menos um documento. Usa a função \`intervalo\` dada.
        starter: |
          import csv
          with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
              inv = list(csv.DictReader(f))

          def intervalo(datas):
              partes = datas.split("-")
              return int(partes[0]), int(partes[-1])

        tests: |
          assert extremas == {"PT/CMS/A/01": (1884, 1893), "PT/CMS/A/02": (1890, 1890), "PT/CMS/B/01": (1885, 1920)}, f"extremas está {extremas}."
        hints:
          - O pai de um documento é item["codigo"].rsplit("/", 1)[0].
          - Junta os anos (início e fim) de cada documento numa lista por série.
          - No fim, (min(anos), max(anos)) para cada série.
        solution: |
          import csv
          from collections import defaultdict
          with open("dados/inventario_fundo.csv", encoding="utf-8") as f:
              inv = list(csv.DictReader(f))

          def intervalo(datas):
              partes = datas.split("-")
              return int(partes[0]), int(partes[-1])

          anos = defaultdict(list)
          for item in inv:
              if item["nivel"] == "documento":
                  serie = item["codigo"].rsplit("/", 1)[0]
                  anos[serie].extend(intervalo(item["datas"]))
          extremas = {s: (min(a), max(a)) for s, a in anos.items()}
          print(extremas)
      - id: quiz-multinivel
        type: quiz
        question: O que significa a descrição arquivística ser "multinível"?
        options:
          - text: Descreve-se do geral para o particular (fundo, secção, série, documento), sem repetir em cada nível o que já foi dito acima.
            correct: true
            feedback: Exato — cada nível herda o contexto dos níveis superiores.
          - text: Cada documento é descrito por várias pessoas.
            feedback: Não; trata-se dos níveis de organização do fundo.
          - text: A descrição tem vários idiomas.
            feedback: O multilinguismo é possível, mas não é isso que "multinível" significa.
    reflection:
      question: >
        Que conjunto documental da tua área precisaria de descrição normalizada?
        Que níveis teria?

  # -------------------------------------------------------------------------
  - id: preservacao-digital
    title: Preservação digital
    method: Digital Preservation (Preservação Digital)
    duration: 30
    skills: [arquivos, metodo]
    question: >
      Num repositório digital, um ficheiro mudou sem ninguém dar por isso. Como
      detetar a corrupção silenciosa antes que seja tarde?
    intro: >
      A preservação digital garante que os objetos digitais continuam
      **acessíveis, autênticos e utilizáveis** ao longo do tempo. O modelo OAIS
      descreve as funções de um repositório; as **somas de verificação**
      (*checksums*) são a ferramenta básica para provar que um ficheiro não mudou.
    learn:
      - type: text
        md: |
          ## Fixidez (fixity)

          Uma função de *hash* como a SHA-256 transforma um ficheiro numa
          "impressão digital" de 64 carateres. Qualquer alteração — mesmo de um só
          carater — muda completamente o resultado.

          \`dados/preservacao.json\` tem os ficheiros atuais de um repositório e o
          **manifesto** com os *hashes* registados em 2019.
      - type: code
        runnable: true
        code: |
          import hashlib

          print(hashlib.sha256("Retrato de estúdio, 1890".encode("utf-8")).hexdigest())
          print(hashlib.sha256("Retrato de estúdio, 1891".encode("utf-8")).hexdigest())
      - type: callout
        variant: method
        title: Regra 3-2-1
        md: |
          Três cópias, em dois suportes diferentes, uma delas noutro local. E
          verificações periódicas de fixidez, formatos abertos e documentados
          (PDF/A, TIFF, CSV, XML) e metadados de preservação (PREMIS).
    experiment:
      md: |
        Vê o manifesto do repositório e o *hash* atual de cada ficheiro.
      code: |
        import json, hashlib
        rep = json.load(open("dados/preservacao.json", encoding="utf-8"))
        for m in rep["manifesto"]:
            atual = hashlib.sha256(rep["ficheiros"][m["ficheiro"]].encode("utf-8")).hexdigest()
            print(f"{m['ficheiro']:<20} registado {m['sha256'][:12]}…  atual {atual[:12]}…")
      suggestions:
        - Algum ficheiro tem os dois hashes diferentes?
    apply:
      - id: verificar-fixidez
        type: code
        title: Verificar a fixidez
        prompt: |
          Para cada entrada do manifesto, calcula o SHA-256 do conteúdo atual do
          ficheiro (\`rep["ficheiros"][nome].encode("utf-8")\`) e compara-o com o
          registado. Guarda em \`alterados\` a lista dos nomes dos ficheiros cujo
          *hash* mudou e em \`integros\` o número de ficheiros intactos.
        starter: |
          import json, hashlib
          rep = json.load(open("dados/preservacao.json", encoding="utf-8"))

        tests: |
          assert alterados == ["retrato_0003.txt"], f"Esperava ['retrato_0003.txt']; obtive {alterados}."
          assert integros == 3, "Três ficheiros continuam íntegros."
        hints:
          - hashlib.sha256(texto.encode("utf-8")).hexdigest() calcula o hash.
          - Compara com m["sha256"] para cada m em rep["manifesto"].
        solution: |
          import json, hashlib
          rep = json.load(open("dados/preservacao.json", encoding="utf-8"))
          alterados = []
          for m in rep["manifesto"]:
              atual = hashlib.sha256(rep["ficheiros"][m["ficheiro"]].encode("utf-8")).hexdigest()
              if atual != m["sha256"]:
                  alterados.append(m["ficheiro"])
          integros = len(rep["manifesto"]) - len(alterados)
          print("Alterados:", alterados, "| íntegros:", integros)
      - id: quiz-formatos
        type: quiz
        question: Para preservar a longo prazo uma tabela de dados, qual destes formatos é preferível?
        options:
          - text: CSV com documentação das colunas (e codificação UTF-8).
            correct: true
            feedback: Exato — é aberto, simples e legível por qualquer software, hoje e daqui a décadas.
          - text: O formato proprietário da versão mais recente de uma folha de cálculo.
            feedback: Formatos proprietários podem deixar de ser legíveis.
          - text: Uma captura de ecrã da tabela.
            feedback: Perdes a estrutura e os valores exatos.
    reflection:
      question: >
        Onde estão guardados os dados da tua investigação? Sobreviveriam à
        avaria de um computador? E a dez anos?

  # -------------------------------------------------------------------------
  - id: curadoria-dados
    title: Curadoria de dados
    method: Data Curation (Curadoria de Dados)
    duration: 35
    skills: [dados, arquivos]
    question: >
      Uma lista de metadados de uma coleção tem duplicados, campos vazios e tipos
      escritos de maneiras diferentes. Como detetar e documentar estes problemas?
    intro: >
      A curadoria de dados cuida dos dados durante todo o ciclo de vida: recolha,
      limpeza, descrição, publicação e reutilização. Uma parte essencial é o
      **controlo de qualidade**, que deve ser feito com código para ficar
      documentado e repetível.
    learn:
      - type: text
        md: |
          ## Problemas típicos

          \`dados/metadados_colecao.csv\` (fictício) tem:

          - **duplicados** (o mesmo identificador duas vezes);
          - **campos obrigatórios vazios** (título, coleção);
          - **vocabulário inconsistente** (\`Fotografia\` / \`fotografia\`);
          - **datas em formatos diferentes** (\`1735\`, \`c. 1939\`, \`séc. XIX\`, \`1712-03-04\`).

          Regra de ouro: nunca alterar o ficheiro original; produzir uma versão
          limpa e um **relatório** das alterações.
      - type: code
        runnable: true
        code: |
          import csv
          from collections import Counter
          from humancode import tabela

          with open("dados/metadados_colecao.csv", encoding="utf-8") as f:
              meta = list(csv.DictReader(f))
          tabela(meta, titulo="Metadados originais")

          ids = Counter(m["identificador"] for m in meta)
          print("Duplicados:", [i for i, n in ids.items() if n > 1])
          print("Tipos usados:", sorted({m["tipo"] for m in meta}))
      - type: callout
        variant: tip
        title: Ferramentas
        md: |
          OpenRefine é muito usado em humanidades para limpar metadados (agrupar
          variantes, reconciliar com o Wikidata). Com Python, *pandas* faz o mesmo
          em escala — e o script fica como documentação.
    experiment:
      md: |
        Normaliza o vocabulário de tipos (primeira letra maiúscula) e conta.
      code: |
        import csv
        from collections import Counter
        with open("dados/metadados_colecao.csv", encoding="utf-8") as f:
            meta = list(csv.DictReader(f))
        print(Counter(m["tipo"].strip().capitalize() for m in meta))
      suggestions:
        - Faz o mesmo com as licenças.
    apply:
      - id: relatorio-qualidade
        type: code
        title: Um relatório de qualidade
        prompt: |
          Produz o relatório:

          - \`duplicados\`: lista ordenada dos identificadores que aparecem mais de uma vez;
          - \`vazios\`: dicionário \`{coluna: número de valores vazios}\` só para colunas com pelo menos um vazio;
          - \`limpos\`: lista de registos **sem duplicados** (fica a primeira ocorrência), com o
            \`tipo\` normalizado por \`.strip().capitalize()\`.
        starter: |
          import csv
          with open("dados/metadados_colecao.csv", encoding="utf-8") as f:
              meta = list(csv.DictReader(f))

        tests: |
          assert duplicados == ["OBJ-003"], f"duplicados deveria ser ['OBJ-003']; é {duplicados}."
          assert vazios == {"titulo": 1, "colecao": 1, "licenca": 1}, f"vazios está {vazios}."
          assert len(limpos) == 8, f"Depois de retirar o duplicado devem ficar 8 registos; ficaram {len(limpos)}."
          assert [m["identificador"] for m in limpos] == sorted({m["identificador"] for m in meta}), "Mantém a primeira ocorrência de cada identificador, pela ordem original."
          assert all(m["tipo"] == m["tipo"].strip().capitalize() for m in limpos), "Normaliza o tipo com .strip().capitalize()."
          assert meta[1]["tipo"] == "fotografia", "Não alteres a lista original meta: cria cópias (dict(m)) para os registos limpos."
        hints:
          - Counter(m["identificador"] for m in meta) conta os identificadores.
          - Para os vazios, percorre as colunas (meta[0].keys()) e conta os valores "".
          - Para limpar, usa um conjunto de identificadores já vistos e copia cada registo com dict(m).
        solution: |
          import csv
          from collections import Counter
          with open("dados/metadados_colecao.csv", encoding="utf-8") as f:
              meta = list(csv.DictReader(f))

          contagem = Counter(m["identificador"] for m in meta)
          duplicados = sorted(i for i, n in contagem.items() if n > 1)
          vazios = {}
          for col in meta[0]:
              n = sum(1 for m in meta if not m[col].strip())
              if n:
                  vazios[col] = n
          vistos, limpos = set(), []
          for m in meta:
              if m["identificador"] in vistos:
                  continue
              vistos.add(m["identificador"])
              novo = dict(m)
              novo["tipo"] = novo["tipo"].strip().capitalize()
              limpos.append(novo)
          print(duplicados, vazios, len(limpos))
      - id: quiz-original
        type: quiz
        question: Porque não se deve corrigir diretamente o ficheiro original de metadados?
        options:
          - text: Para poder verificar e repetir as correções, e voltar atrás se uma decisão estiver errada.
            correct: true
            feedback: Exato — o original é a referência; o script de limpeza é a documentação.
          - text: Porque os ficheiros CSV não podem ser editados.
            feedback: Podem, mas perde-se o registo das alterações.
          - text: Porque as correções nunca são necessárias.
            feedback: São quase sempre necessárias; a questão é como as fazer.
    reflection:
      question: >
        Que problemas de qualidade encontraste nos dados com que já trabalhaste?
        Como os documentaste?

  # -------------------------------------------------------------------------
  - id: investigacao-reprodutivel
    title: Investigação reprodutível
    method: Reproducible Research (Investigação Reprodutível)
    duration: 30
    skills: [metodo, logica]
    question: >
      Se outra pessoa correr a tua análise daqui a dois anos, obtém os mesmos
      resultados? O que tens de registar para isso acontecer?
    intro: >
      Uma investigação é reprodutível quando outra pessoa, com os mesmos dados e
      o mesmo código, chega aos mesmos resultados. Isso exige: dados com
      proveniência, código partilhado, ambiente documentado, sementes
      aleatórias fixas e verificações automáticas.
    learn:
      - type: text
        md: |
          ## Lista de verificação

          1. **Dados**: origem, data de recolha, *hash* do ficheiro usado.
          2. **Código**: num repositório com controlo de versões (git).
          3. **Ambiente**: versão do Python e das bibliotecas.
          4. **Aleatoriedade**: sementes fixas (\`random.Random(42)\`).
          5. **Verificações**: \`assert\` que confirmam pressupostos (n, colunas, intervalos).
      - type: code
        runnable: true
        code: |
          import random, sys, hashlib

          dados = list(range(1, 61))
          print("Sem semente:", random.sample(dados, 5), random.sample(dados, 5))
          print("Com semente:", random.Random(42).sample(dados, 5), random.Random(42).sample(dados, 5))

          print("Python", sys.version.split()[0])
          conteudo = open("dados/inquerito_habitacao.csv", encoding="utf-8").read()
          print("SHA-256 dos dados:", hashlib.sha256(conteudo.encode("utf-8")).hexdigest()[:16], "…")
      - type: callout
        variant: method
        title: Reprodutível não é o mesmo que replicável
        md: |
          **Reproduzir** é obter os mesmos resultados com os mesmos dados e código.
          **Replicar** é chegar a conclusões semelhantes com dados novos. Em
          humanidades, a interpretação também deve ser documentada para poder ser
          discutida.
    experiment:
      md: |
        Acrescenta verificações (\`assert\`) que falham se os dados mudarem de forma inesperada.
      code: |
        import csv
        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            inq = list(csv.DictReader(f))
        assert len(inq) == 60, "O inquérito deveria ter 60 respostas."
        assert {"id", "idade", "situacao"} <= set(inq[0]), "Faltam colunas esperadas."
        assert all(18 <= int(r["idade"]) <= 99 for r in inq), "Há idades fora do intervalo plausível."
        print("Todas as verificações passaram.")
      suggestions:
        - Acrescenta uma verificação sobre a escala de satisfação (1 a 5).
    apply:
      - id: proveniencia
        type: code
        title: Registar a proveniência
        prompt: |
          Cria:

          - \`amostra(dados, n, semente)\`: devolve \`random.Random(semente).sample(dados, n)\`;
          - \`proveniencia\`: dicionário com as chaves \`"ficheiro"\` (\`"inquerito_habitacao.csv"\`),
            \`"sha256"\` (hash do conteúdo do ficheiro) e \`"linhas"\` (número de respostas, sem o cabeçalho).
        starter: |
          import csv, hashlib, random
          caminho = "dados/inquerito_habitacao.csv"

        tests: |
          import hashlib as _h, random as _r
          _txt = open(caminho, encoding="utf-8").read()
          assert amostra(list(range(100)), 5, 7) == _r.Random(7).sample(list(range(100)), 5), "amostra deve usar random.Random(semente).sample(dados, n)."
          assert amostra([1, 2, 3, 4, 5, 6], 3, 1) == amostra([1, 2, 3, 4, 5, 6], 3, 1), "A mesma semente deve dar a mesma amostra."
          assert proveniencia["ficheiro"] == "inquerito_habitacao.csv"
          assert proveniencia["sha256"] == _h.sha256(_txt.encode("utf-8")).hexdigest(), "O sha256 deve ser calculado sobre o conteúdo do ficheiro (texto em UTF-8)."
          assert proveniencia["linhas"] == 60, "O inquérito tem 60 respostas."
        hints:
          - "def amostra(dados, n, semente): return random.Random(semente).sample(dados, n)"
          - Lê o ficheiro com open(caminho, encoding="utf-8").read() e calcula o hash.
          - Conta as linhas com len(list(csv.DictReader(...))).
        solution: |
          import csv, hashlib, random
          caminho = "dados/inquerito_habitacao.csv"

          def amostra(dados, n, semente):
              return random.Random(semente).sample(dados, n)

          conteudo = open(caminho, encoding="utf-8").read()
          with open(caminho, encoding="utf-8") as f:
              n_linhas = len(list(csv.DictReader(f)))
          proveniencia = {
              "ficheiro": "inquerito_habitacao.csv",
              "sha256": hashlib.sha256(conteudo.encode("utf-8")).hexdigest(),
              "linhas": n_linhas,
          }
          print(proveniencia)
          print(amostra(list(range(1, 61)), 5, 42))
      - id: quiz-semente
        type: quiz
        question: Um modelo de tópicos dá resultados diferentes cada vez que é corrido. O que fazer para a análise ser reprodutível?
        options:
          - text: Fixar a semente aleatória, registá-la e reportar se os tópicos são estáveis com outras sementes.
            correct: true
            feedback: Exato — reprodutibilidade (mesma semente) e robustez (outras sementes) são ambas importantes.
          - text: Correr até aparecerem os tópicos esperados e reportar esses.
            feedback: Isso é escolher resultados à medida — o contrário de reprodutível.
          - text: Não usar métodos com aleatoriedade.
            feedback: Muitos métodos úteis são aleatórios; basta controlar a aleatoriedade.
    reflection:
      question: >
        O que falta para que uma análise tua seja reprodutível por outra pessoa?
        Qual seria o primeiro passo?
`,"/content/courses/13-humanidades-publicas-criticas.yaml":`id: humanidades-publicas-criticas
order: 13
title: Humanidades Públicas, Participativas e Críticas
subtitle: Investigar com e para públicos — participação, crítica, etnografia, jornalismo e narrativa
description: >
  Sete metodologias que levam a investigação para fora da academia e a
  interrogam: humanidades públicas digitais, humanidades participativas,
  produção colaborativa de dados (crowdsourcing), humanidades digitais críticas,
  etnografia digital, jornalismo de dados e narrativa digital interativa. As
  seis primeiras lições usam Python; a última usa JavaScript e HTML.
level: Intermédio
language: Python · JavaScript
runtime: python
hours: 7
prerequisite: python-csh
certificate: true

lessons:
  # -------------------------------------------------------------------------
  - id: humanidades-publicas-digitais
    title: Humanidades públicas digitais
    method: Digital Public Humanities (Humanidades Públicas Digitais)
    duration: 30
    skills: [metodo, texto]
    question: >
      O mesmo achado de investigação, escrito para uma revista científica e
      para uma exposição online: como medir se o texto é acessível ao público?
    intro: >
      As humanidades públicas digitais comunicam e constroem conhecimento com
      públicos não académicos: exposições virtuais, podcasts, arquivos
      comunitários, redes sociais. Exigem atenção à linguagem, à acessibilidade e
      ao retorno de quem participa.
    learn:
      - type: text
        md: |
          ## Medidas simples de legibilidade

          Não substituem a leitura por pessoas reais, mas ajudam a rever um texto:

          - **palavras por frase** (frases longas cansam);
          - **percentagem de palavras longas** (aqui: 10 letras ou mais);
          - **voz ativa** e exemplos concretos (estes, só uma leitura atenta deteta).

          Boas práticas de acessibilidade web: texto alternativo nas imagens,
          contraste suficiente, legendas nos vídeos, navegação por teclado.
      - type: code
        runnable: true
        code: |
          import re

          academico = ("A reconfiguração socioespacial decorrente da intensificação turística "
                       "materializa-se na progressiva substituição da função residencial por "
                       "atividades de alojamento temporário, com implicações significativas na "
                       "composição sociodemográfica dos bairros históricos.")
          publico = ("Os turistas trazem dinheiro ao bairro. Mas muitas casas passaram a ser "
                     "alojamento local. Quem lá vivia teve de sair. O bairro mudou.")

          for nome, t in [("académico", academico), ("público", publico)]:
              frases = [f for f in re.split(r"[.!?]+", t) if f.strip()]
              palavras = re.findall(r"\\w+(?:-\\w+)*", t)
              longas = [p for p in palavras if len(p) >= 10]
              print(f"{nome}: {len(palavras) / len(frases):.1f} palavras/frase, {len(longas) / len(palavras):.0%} palavras longas")
      - type: callout
        variant: ethics
        title: Público não é audiência passiva
        md: |
          Projetos públicos devem prever como as pessoas respondem, corrigem e
          contribuem — e como esse contributo é reconhecido e creditado.
    experiment:
      md: |
        Reescreve o texto académico numa versão para o público e mede de novo.
      code: |
        import re
        texto = "Escreve aqui a tua versão. Usa frases curtas. Explica os termos técnicos."
        frases = [f for f in re.split(r"[.!?]+", texto) if f.strip()]
        palavras = re.findall(r"\\w+(?:-\\w+)*", texto)
        print(f"{len(palavras) / len(frases):.1f} palavras por frase")
        print(f"{sum(len(p) >= 10 for p in palavras) / len(palavras):.0%} palavras longas")
      suggestions:
        - Mede o conto "A Cheia" (dados/conto_a_cheia.txt).
    apply:
      - id: funcao-legibilidade
        type: code
        title: Uma função de legibilidade
        prompt: |
          Escreve \`legibilidade(texto)\` que devolve um par
          \`(palavras_por_frase, pct_longas)\`, ambos arredondados a 1 casa:

          - frases: partes de \`re.split(r"[.!?]+", texto)\` que não estão vazias;
          - palavras: \`re.findall(r"\\w+(?:-\\w+)*", texto)\`;
          - \`pct_longas\`: percentagem de palavras com 10 ou mais letras.

          Guarda em \`resultado_conto\` o resultado para o conto \`conto\`.
        starter: |
          import re
          conto = open("dados/conto_a_cheia.txt", encoding="utf-8").read()

        tests: |
          import re as _re
          def _leg(t):
              fr = [f for f in _re.split(r"[.!?]+", t) if f.strip()]
              pa = _re.findall(r"\\w+(?:-\\w+)*", t)
              return round(len(pa) / len(fr), 1), round(sum(len(p) >= 10 for p in pa) / len(pa) * 100, 1)
          assert legibilidade("O rio subiu. A casa ficou.") == (3.0, 0.0), f"Para 'O rio subiu. A casa ficou.' esperava (3.0, 0.0); obtive {legibilidade('O rio subiu. A casa ficou.')}."
          assert legibilidade("Reabilitação habitacional.") == (2.0, 100.0)
          assert resultado_conto == _leg(conto), f"Para o conto esperava {_leg(conto)}."
        hints:
          - "frases = [f for f in re.split(r'[.!?]+', texto) if f.strip()]"
          - sum(len(p) >= 10 for p in palavras) conta as palavras longas.
          - Devolve um tuplo (a, b) com return.
        solution: |
          import re
          conto = open("dados/conto_a_cheia.txt", encoding="utf-8").read()

          def legibilidade(texto):
              frases = [f for f in re.split(r"[.!?]+", texto) if f.strip()]
              palavras = re.findall(r"\\w+(?:-\\w+)*", texto)
              ppf = round(len(palavras) / len(frases), 1)
              longas = round(sum(len(p) >= 10 for p in palavras) / len(palavras) * 100, 1)
              return ppf, longas

          resultado_conto = legibilidade(conto)
          print(resultado_conto)
      - id: quiz-acessibilidade
        type: quiz
        question: Numa exposição virtual, qual destas práticas melhora mais a acessibilidade?
        options:
          - text: Descrever cada imagem com texto alternativo e legendar os vídeos.
            correct: true
            feedback: Exato — permite o acesso a pessoas cegas, surdas ou com ligações lentas.
          - text: Usar animações automáticas em todas as páginas.
            feedback: As animações podem dificultar o acesso e a leitura.
          - text: Pôr todo o texto dentro de imagens para ficar mais bonito.
            feedback: Texto em imagens não é lido por leitores de ecrã nem por motores de pesquisa.
    reflection:
      question: >
        Para que público gostarias de comunicar a tua investigação? Que formato
        digital escolherias e porquê?

  # -------------------------------------------------------------------------
  - id: humanidades-participativas
    title: Humanidades participativas
    method: Participatory Humanities (Humanidades Participativas)
    duration: 30
    skills: [metodo, dados]
    question: >
      Num projeto de memória com 40 participantes, quem participou — e quem
      ficou de fora? Os participantes representam a comunidade?
    intro: >
      Nas humanidades participativas, as comunidades não são só objeto de
      estudo: definem perguntas, recolhem fontes, interpretam e decidem como os
      resultados são usados (co-criação, investigação-ação participativa). Avaliar
      **quem participa** é parte do método.
    learn:
      - type: text
        md: |
          ## Comparar participantes com a população

          \`dados/contribuicoes.csv\` tem os participantes de um projeto fictício de
          memória (região, faixa etária, número de contribuições).

          Para avaliar a representatividade, compara a distribuição dos
          participantes com uma distribuição de **referência** (aqui, valores
          ilustrativos para a população adulta).
      - type: code
        runnable: true
        code: |
          import csv
          from collections import Counter
          from humancode import grafico_barras

          referencia = {"18-34": 27, "35-54": 34, "55-74": 28, "75+": 11}   # % ilustrativas
          with open("dados/contribuicoes.csv", encoding="utf-8") as f:
              part = list(csv.DictReader(f))
          c = Counter(p["faixa_etaria"] for p in part)
          pct = {k: round(c[k] / len(part) * 100, 1) for k in referencia}
          print("Participantes:", pct)
          print("Referência:   ", referencia)
          grafico_barras({k: round(pct[k] - referencia[k], 1) for k in referencia},
                         titulo="Diferença participantes − referência (pontos percentuais)", unidade="p.p.", ordenar=False)
      - type: callout
        variant: ethics
        title: Participação justa
        md: |
          Quem tem tempo, internet e confiança para participar? Projetos
          participativos devem compensar o tempo das pessoas, devolver resultados
          e permitir que retirem os seus contributos.
    experiment:
      md: |
        Faz a mesma comparação para as regiões. Que regiões estão sub-representadas?
      code: |
        import csv
        from collections import Counter
        with open("dados/contribuicoes.csv", encoding="utf-8") as f:
            part = list(csv.DictReader(f))
        print(Counter(p["regiao"] for p in part))
      suggestions:
        - Pesa pelo número de contribuições em vez de contar participantes.
    apply:
      - id: representatividade
        type: code
        title: Medir a representatividade
        prompt: |
          Calcula \`pct_participantes\`: dicionário \`{faixa etária: % de participantes}\`
          (1 casa decimal) para as faixas de \`referencia\`. Depois guarda em
          \`sub_representadas\` a lista (pela ordem de \`referencia\`) das faixas em
          que a percentagem de participantes é **menor** do que a de referência.
        starter: |
          import csv
          referencia = {"18-34": 27, "35-54": 34, "55-74": 28, "75+": 11}
          with open("dados/contribuicoes.csv", encoding="utf-8") as f:
              part = list(csv.DictReader(f))

        tests: |
          from collections import Counter as _C
          _c = _C(p["faixa_etaria"] for p in part)
          _p = {k: round(_c[k] / len(part) * 100, 1) for k in referencia}
          assert pct_participantes == _p, f"Esperava {_p}."
          assert sub_representadas == [k for k in referencia if _p[k] < referencia[k]], f"Esperava {[k for k in referencia if _p[k] < referencia[k]]}."
        hints:
          - Counter(p["faixa_etaria"] for p in part) conta os participantes por faixa.
          - Percorre as chaves de referencia para manter a ordem.
        solution: |
          import csv
          from collections import Counter
          referencia = {"18-34": 27, "35-54": 34, "55-74": 28, "75+": 11}
          with open("dados/contribuicoes.csv", encoding="utf-8") as f:
              part = list(csv.DictReader(f))
          c = Counter(p["faixa_etaria"] for p in part)
          pct_participantes = {k: round(c[k] / len(part) * 100, 1) for k in referencia}
          sub_representadas = [k for k in referencia if pct_participantes[k] < referencia[k]]
          print(pct_participantes, sub_representadas)
      - id: quiz-participacao
        type: quiz
        question: O que distingue um projeto participativo de um projeto que apenas recolhe dados junto do público?
        options:
          - text: A comunidade participa nas decisões — perguntas, interpretação e uso dos resultados.
            correct: true
            feedback: Exato — a participação vai além de fornecer dados.
          - text: O número de participantes.
            feedback: Um projeto com milhares de contribuidores pode não ser participativo nas decisões.
          - text: O uso de uma plataforma online.
            feedback: A plataforma é um meio; a participação está na partilha de decisões.
    reflection:
      question: >
        Que comunidade estaria ligada à tua investigação? Em que decisões poderia
        participar?

  # -------------------------------------------------------------------------
  - id: crowdsourcing
    title: Produção colaborativa de dados
    method: Crowdsourcing (Produção Colaborativa de Dados)
    duration: 35
    skills: [dados, metodo]
    question: >
      Quatro voluntários transcreveram os mesmos registos de um recenseamento.
      Como chegar a uma transcrição final fiável — e onde é preciso rever?
    intro: >
      Em projetos de crowdsourcing (Zooniverse, Transcribathon, FromThePage),
      muitas pessoas transcrevem, identificam ou classificam fontes. A qualidade
      obtém-se pela **redundância**: várias pessoas fazem a mesma tarefa e
      combina-se o resultado, por exemplo por **voto maioritário**.
    learn:
      - type: text
        md: |
          ## Consenso e desigualdade de participação

          \`dados/transcricoes_crowd.csv\` tem, para cada \`registo\` e \`campo\`, a
          \`transcricao\` de 4 voluntários.

          - **Consenso**: o valor mais votado.
          - **Concordância**: proporção de voluntários que deram esse valor.
          - Campos com concordância baixa vão para **revisão** especializada.

          Em quase todos os projetos, poucos voluntários fazem a maior parte do
          trabalho (distribuição de "cauda longa").
      - type: code
        runnable: true
        code: |
          import csv
          from collections import Counter, defaultdict

          votos = defaultdict(list)
          with open("dados/transcricoes_crowd.csv", encoding="utf-8") as f:
              for l in csv.DictReader(f):
                  votos[(l["registo"], l["campo"])].append(l["transcricao"])
          for chave, vals in votos.items():
              valor, n = Counter(vals).most_common(1)[0]
              print(f"{chave[0]} {chave[1]:<10} → {valor:<20} ({n}/{len(vals)})")
      - type: code
        runnable: true
        caption: Quem faz o trabalho?
        code: |
          import csv
          from humancode import grafico_barras
          with open("dados/contribuicoes.csv", encoding="utf-8") as f:
              c = sorted((int(l["contribuicoes"]) for l in csv.DictReader(f)), reverse=True)
          print(f"Os 4 participantes mais ativos fizeram {sum(c[:4]) / sum(c):.0%} das contribuições.")
          grafico_barras({f"#{i + 1}": v for i, v in enumerate(c[:15])}, titulo="Contribuições dos 15 participantes mais ativos", unidade="contribuições", ordenar=False)
      - type: callout
        variant: ethics
        title: Trabalho voluntário é trabalho
        md: |
          Reconhece os voluntários (créditos, agradecimentos, acesso aos
          resultados), explica para que serve o trabalho e evita tarefas que
          exponham dados sensíveis sem preparação.
    experiment:
      md: |
        Normaliza acentos e maiúsculas antes de votar. O consenso melhora?
      code: |
        import csv, unicodedata
        from collections import Counter, defaultdict
        norm = lambda s: "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn")
        votos = defaultdict(list)
        with open("dados/transcricoes_crowd.csv", encoding="utf-8") as f:
            for l in csv.DictReader(f):
                votos[(l["registo"], l["campo"])].append(norm(l["transcricao"]))
        for k, v in votos.items():
            print(k, Counter(v).most_common(1)[0])
      suggestions:
        - Que diferenças desaparecem com a normalização? Quais não deviam desaparecer?
    apply:
      - id: consenso-voto
        type: code
        title: Consenso por voto maioritário
        prompt: |
          Calcula \`consenso\`: dicionário \`{(registo, campo): valor mais votado}\`.
          Guarda em \`por_rever\` a lista **ordenada** das chaves \`(registo, campo)\`
          em que o valor mais votado tem **menos de 75%** dos votos.
        starter: |
          import csv
          from collections import Counter, defaultdict
          votos = defaultdict(list)
          with open("dados/transcricoes_crowd.csv", encoding="utf-8") as f:
              for l in csv.DictReader(f):
                  votos[(l["registo"], l["campo"])].append(l["transcricao"])

        tests: |
          from collections import Counter as _C
          _c = {k: _C(v).most_common(1)[0][0] for k, v in votos.items()}
          _r = sorted(k for k, v in votos.items() if _C(v).most_common(1)[0][1] / len(v) < 0.75)
          assert consenso == _c, "consenso deve ter o valor mais votado de cada (registo, campo)."
          assert por_rever == _r, f"Esperava {_r}."
          assert consenso[("REG-01", "nome")] == "Joaquina Rosa"
        hints:
          - Counter(valores).most_common(1)[0] devolve (valor, número de votos).
          - A concordância é número de votos / len(valores).
        solution: |
          import csv
          from collections import Counter, defaultdict
          votos = defaultdict(list)
          with open("dados/transcricoes_crowd.csv", encoding="utf-8") as f:
              for l in csv.DictReader(f):
                  votos[(l["registo"], l["campo"])].append(l["transcricao"])

          consenso, por_rever = {}, []
          for chave, vals in votos.items():
              valor, n = Counter(vals).most_common(1)[0]
              consenso[chave] = valor
              if n / len(vals) < 0.75:
                  por_rever.append(chave)
          por_rever.sort()
          print(consenso)
          print("Rever:", por_rever)
      - id: quiz-redundancia
        type: quiz
        question: Porque se pede a várias pessoas que transcrevam o mesmo registo?
        options:
          - text: Para combinar as respostas e identificar os casos difíceis, onde não há acordo.
            correct: true
            feedback: Exato — a redundância é o controlo de qualidade do crowdsourcing.
          - text: Porque os voluntários não são de confiança.
            feedback: Mesmo especialistas erram; a redundância mede a dificuldade.
          - text: Para que o projeto pareça maior.
            feedback: O objetivo é a qualidade dos dados.
    reflection:
      question: >
        Que fontes da tua área poderiam ser transcritas ou classificadas com a
        ajuda do público? Que tarefa darias aos voluntários?

  # -------------------------------------------------------------------------
  - id: humanidades-digitais-criticas
    title: Humanidades digitais críticas
    method: Critical Digital Humanities (Humanidades Digitais Críticas)
    duration: 30
    skills: [metodo, dados]
    question: >
      Num arquivo que digitalizou parte do seu acervo, que regiões e que autores
      ficaram mais visíveis online — e o que isso faz às investigações futuras?
    intro: >
      As humanidades digitais críticas interrogam as próprias ferramentas e
      infraestruturas digitais: quem as constrói, que pressupostos carregam, que
      vozes amplificam ou silenciam. Os "silêncios do arquivo" (Michel-Rolph
      Trouillot) multiplicam-se quando só uma parte é digitalizada.
    learn:
      - type: text
        md: |
          ## Medir o enviesamento da digitalização

          \`dados/arquivo_digitalizado.csv\` (fictício) lista 200 documentos com
          \`genero_autor\`, \`regiao\` e \`digitalizado\` (1/0).

          Perguntas críticas:
          - A **taxa de digitalização** é igual para todas as regiões?
          - A proporção de autoras no arquivo digital é a mesma do arquivo físico?
          - Quem decidiu o que digitalizar, e com que critérios?
      - type: code
        runnable: true
        code: |
          import csv
          from collections import defaultdict
          from humancode import grafico_barras

          with open("dados/arquivo_digitalizado.csv", encoding="utf-8") as f:
              docs = list(csv.DictReader(f))
          por_regiao = defaultdict(list)
          for d in docs:
              por_regiao[d["regiao"]].append(int(d["digitalizado"]))
          grafico_barras({r: round(sum(v) / len(v) * 100, 1) for r, v in por_regiao.items()},
                         titulo="Taxa de digitalização por região", unidade="% dos documentos")
          fis = sum(d["genero_autor"] == "F" for d in docs) / len(docs)
          dig = [d for d in docs if d["digitalizado"] == "1"]
          print(f"Autoras: {fis:.0%} no arquivo físico, {sum(d['genero_autor'] == 'F' for d in dig) / len(dig):.0%} no digital")
      - type: callout
        variant: ethics
        title: O digital não é neutro
        md: |
          Um estudo de "leitura distante" sobre um arquivo digitalizado herda os
          seus enviesamentos. Descreve a composição do corpus e compara-a, sempre
          que possível, com o acervo completo.
    experiment:
      md: |
        Cruza região e género: as autoras de regiões pouco digitalizadas ficam
        duplamente invisíveis?
      code: |
        import csv
        from collections import Counter
        with open("dados/arquivo_digitalizado.csv", encoding="utf-8") as f:
            docs = list(csv.DictReader(f))
        total = Counter((d["regiao"], d["genero_autor"]) for d in docs)
        dig = Counter((d["regiao"], d["genero_autor"]) for d in docs if d["digitalizado"] == "1")
        for k in sorted(total):
            print(k, f"{dig[k]}/{total[k]} digitalizados")
      suggestions:
        - Que política de digitalização proporias para corrigir o enviesamento?
    apply:
      - id: enviesamento-digitalizacao
        type: code
        title: Quantificar o enviesamento
        prompt: |
          Calcula \`taxa\`: dicionário \`{região: % de documentos digitalizados}\`
          (1 casa decimal). Guarda em \`razao\` quantas vezes a taxa de **Lisboa**
          é maior do que a do **Norte interior** (taxa de Lisboa ÷ taxa do Norte
          interior, arredondada a 2 casas).
        starter: |
          import csv
          with open("dados/arquivo_digitalizado.csv", encoding="utf-8") as f:
              docs = list(csv.DictReader(f))

        tests: |
          from collections import defaultdict as _dd
          _g = _dd(list)
          for d in docs:
              _g[d["regiao"]].append(int(d["digitalizado"]))
          _t = {r: round(sum(v) / len(v) * 100, 1) for r, v in _g.items()}
          assert taxa == _t, f"Esperava {_t}."
          assert abs(razao - round(_t["Lisboa"] / _t["Norte interior"], 2)) < 0.011, "razao = taxa de Lisboa / taxa do Norte interior."
        hints:
          - Agrupa os valores de "digitalizado" (como inteiros) por região.
          - A taxa é a média desses valores × 100.
        solution: |
          import csv
          from collections import defaultdict
          with open("dados/arquivo_digitalizado.csv", encoding="utf-8") as f:
              docs = list(csv.DictReader(f))
          grupos = defaultdict(list)
          for d in docs:
              grupos[d["regiao"]].append(int(d["digitalizado"]))
          taxa = {r: round(sum(v) / len(v) * 100, 1) for r, v in grupos.items()}
          razao = round(taxa["Lisboa"] / taxa["Norte interior"], 2)
          print(taxa, razao)
      - id: quiz-silencios
        type: quiz
        question: Um estudo conclui, a partir de um arquivo digitalizado, que "quase não havia escritoras no século XIX". Qual é a crítica mais pertinente?
        options:
          - text: O resultado pode refletir o que foi conservado e digitalizado, e não o que existiu.
            correct: true
            feedback: Exato — os silêncios do arquivo acumulam-se em cada etapa (produção, conservação, digitalização).
          - text: Os dados digitais são sempre falsos.
            feedback: Não são falsos; são parciais.
          - text: Não há crítica possível; os números são objetivos.
            feedback: Os números dependem de como o corpus foi constituído.
    reflection:
      question: >
        Que ferramenta ou base de dados que usas poderia ter enviesamentos? Como
        os investigarias?

  # -------------------------------------------------------------------------
  - id: etnografia-digital
    title: Etnografia digital
    method: Digital Ethnography (Etnografia Digital)
    duration: 35
    skills: [texto, metodo]
    question: >
      Num fórum de moradores sobre despejos, como se organiza a interação — e
      como estudar essas conversas sem expor quem as escreveu?
    intro: >
      A etnografia digital estuda práticas e comunidades em ambientes online
      (fóruns, redes sociais, jogos), combinando observação prolongada,
      entrevistas e análise de traços digitais. A ética — consentimento,
      anonimização, contexto — é central.
    learn:
      - type: text
        md: |
          ## Traços de interação

          \`dados/forum_habitacao.csv\` (fictício) tem \`data\`, \`utilizador\` e \`texto\`.
          As menções \`@nome\` mostram quem responde a quem.

          O computador ajuda a mapear a interação; o sentido das conversas
          continua a exigir leitura etnográfica e conhecimento do contexto.
      - type: code
        runnable: true
        code: |
          import csv, re
          from collections import Counter
          from humancode import grafico_rede

          with open("dados/forum_habitacao.csv", encoding="utf-8") as f:
              posts = list(csv.DictReader(f))
          print(len(posts), "mensagens de", len({p["utilizador"] for p in posts}), "utilizadores")
          mencoes = Counter()
          for p in posts:
              for m in re.findall(r"@([\\w.]+)", p["texto"]):
                  mencoes[(p["utilizador"], m)] += 1
          grafico_rede([(a, b, n) for (a, b), n in mencoes.items()], titulo="Quem menciona quem", dirigida=True)
      - type: callout
        variant: ethics
        title: Público não significa disponível
        md: |
          Uma mensagem publicada num fórum aberto pode ser pesquisável, mas quem a
          escreveu não esperava vê-la citada num estudo. Pseudonimiza nomes, evita
          citações literais pesquisáveis e, quando possível, pede consentimento.
          Consulta as orientações da Association of Internet Researchers (AoIR).
    experiment:
      md: |
        Quando é que o fórum está mais ativo? Conta mensagens por dia.
      code: |
        import csv
        from collections import Counter
        with open("dados/forum_habitacao.csv", encoding="utf-8") as f:
            print(Counter(p["data"][:10] for p in csv.DictReader(f)))
      suggestions:
        - Conta as mensagens por hora do dia.
    apply:
      - id: pseudonimizar
        type: code
        title: Pseudonimizar o corpus
        prompt: |
          Atribui a cada utilizador um pseudónimo \`P1\`, \`P2\`, … **pela ordem da
          primeira mensagem** e guarda o mapa em \`pseudonimos\` (\`{utilizador: "P1", …}\`).
          Depois cria \`anonimizados\`: lista de textos em que cada menção \`@utilizador\`
          é substituída por \`@P…\` (usa o mesmo mapa).
        starter: |
          import csv, re
          with open("dados/forum_habitacao.csv", encoding="utf-8") as f:
              posts = list(csv.DictReader(f))

        tests: |
          _m = {}
          for p in posts:
              _m.setdefault(p["utilizador"], f"P{len(_m) + 1}")
          assert pseudonimos == _m, f"Esperava {_m}."
          assert len(anonimizados) == len(posts), "Deve haver um texto anonimizado por mensagem."
          assert not any("@" + u in t for t in anonimizados for u in _m), "Ainda há menções com o nome original."
          assert anonimizados[1].startswith("@P1"), "A segunda mensagem começa por mencionar o primeiro utilizador (@P1)."
        hints:
          - pseudonimos.setdefault(u, f"P{len(pseudonimos) + 1}") cria o pseudónimo só da primeira vez.
          - "re.sub(r'@([\\\\w.]+)', lambda m: '@' + pseudonimos.get(m.group(1), 'P?'), texto)"
        solution: |
          import csv, re
          with open("dados/forum_habitacao.csv", encoding="utf-8") as f:
              posts = list(csv.DictReader(f))
          pseudonimos = {}
          for p in posts:
              pseudonimos.setdefault(p["utilizador"], f"P{len(pseudonimos) + 1}")
          anonimizados = [re.sub(r"@([\\w.]+)", lambda m: "@" + pseudonimos.get(m.group(1), "P?"), p["texto"]) for p in posts]
          for t in anonimizados[:3]:
              print(t)
      - id: quiz-etnografia
        type: quiz
        question: Qual é a principal diferença entre etnografia digital e uma simples recolha automática de mensagens?
        options:
          - text: A etnografia implica envolvimento prolongado e interpretação do contexto e dos significados para os participantes.
            correct: true
            feedback: Exato — os dados recolhidos são o ponto de partida, não a conclusão.
          - text: A etnografia digital não usa computadores.
            feedback: Usa — mas não se reduz à recolha automática.
          - text: Não há diferença.
            feedback: A recolha automática sem contexto perde o essencial da etnografia.
    reflection:
      question: >
        Que comunidade online poderias estudar? Que cuidados éticos tomarias
        antes de começar?

  # -------------------------------------------------------------------------
  - id: jornalismo-dados
    title: Jornalismo de dados
    method: Data Journalism (Jornalismo de Dados)
    duration: 30
    skills: [dados, visualizacao]
    question: >
      Em que concelhos as rendas subiram mais desde 2015 — e onde pesam mais no
      salário? Como transformar uma tabela numa notícia verificável?
    intro: >
      O jornalismo de dados usa métodos de análise para encontrar e verificar
      histórias, e publica os dados e o código para que os leitores possam
      confirmar. Combina rigor estatístico com escrita clara.
    learn:
      - type: text
        md: |
          ## Da tabela ao título

          \`dados/rendas_concelhos.csv\` (fictício) tem \`renda_2015\`, \`renda_2023\` e
          \`salario_mediano_2023\` para 10 concelhos.

          - **Variação percentual** = (valor novo − valor antigo) ÷ valor antigo × 100.
          - **Taxa de esforço** = renda ÷ salário × 100.

          Antes de publicar: verificar a fonte, os cálculos (de preferência por
          duas pessoas) e se a comparação é justa (mesmo tipo de casa, mesmos anos).
      - type: code
        runnable: true
        code: |
          import csv
          from humancode import tabela

          with open("dados/rendas_concelhos.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          tabela([{"concelho": l["concelho"],
                   "renda 2015 (€)": l["renda_2015"],
                   "renda 2023 (€)": l["renda_2023"],
                   "variação (%)": round((int(l["renda_2023"]) - int(l["renda_2015"])) / int(l["renda_2015"]) * 100, 1)}
                  for l in linhas], titulo="Renda mediana (fictícia), 2015 e 2023")
      - type: callout
        variant: method
        title: Publicar a metodologia
        md: |
          Boas redações de dados publicam uma nota de metodologia e os ficheiros
          (por exemplo, no GitHub). Isso permite corrigir erros e reutilizar a
          análise — é investigação reprodutível aplicada ao jornalismo.
    experiment:
      md: |
        Desenha a taxa de esforço por concelho, ordenada.
      code: |
        import csv
        from humancode import grafico_barras
        with open("dados/rendas_concelhos.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))
        grafico_barras({l["concelho"]: round(int(l["renda_2023"]) / int(l["salario_mediano_2023"]) * 100, 1) for l in linhas},
                       titulo="Renda mediana em % do salário mediano (2023)", unidade="%")
      suggestions:
        - Escreve um título de notícia, com números, a partir do gráfico.
    apply:
      - id: variacao-esforco
        type: code
        title: Os números da notícia
        prompt: |
          Calcula, para cada concelho:

          - \`variacao\`: \`{concelho: variação % da renda 2015→2023}\` (1 casa decimal);
          - \`esforco\`: \`{concelho: renda_2023 ÷ salário mediano × 100}\` (1 casa decimal).

          Guarda em \`maior_subida\` o concelho com maior variação e em \`titulo\` uma
          frase que contenha esse concelho e o valor da variação seguido de \`%\`.
        starter: |
          import csv
          with open("dados/rendas_concelhos.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))

        tests: |
          _v = {l["concelho"]: round((int(l["renda_2023"]) - int(l["renda_2015"])) / int(l["renda_2015"]) * 100, 1) for l in linhas}
          _e = {l["concelho"]: round(int(l["renda_2023"]) / int(l["salario_mediano_2023"]) * 100, 1) for l in linhas}
          assert variacao == _v, "variacao não está certa. Usa (novo - antigo) / antigo * 100."
          assert esforco == _e, "esforco não está certo. Usa renda_2023 / salario_mediano_2023 * 100."
          _m = max(_v, key=_v.get)
          assert maior_subida == _m, f"A maior subida é em {_m}."
          assert _m in titulo and f"{_v[_m]}%" in titulo, f"O título deve conter '{_m}' e '{_v[_m]}%'."
        hints:
          - Converte os valores com int().
          - max(variacao, key=variacao.get)
          - 'titulo = f"Rendas em {maior_subida} subiram {variacao[maior_subida]}% desde 2015"'
        solution: |
          import csv
          with open("dados/rendas_concelhos.csv", encoding="utf-8") as f:
              linhas = list(csv.DictReader(f))
          variacao = {l["concelho"]: round((int(l["renda_2023"]) - int(l["renda_2015"])) / int(l["renda_2015"]) * 100, 1) for l in linhas}
          esforco = {l["concelho"]: round(int(l["renda_2023"]) / int(l["salario_mediano_2023"]) * 100, 1) for l in linhas}
          maior_subida = max(variacao, key=variacao.get)
          titulo = f"Rendas em {maior_subida} subiram {variacao[maior_subida]}% desde 2015"
          print(titulo)
      - id: quiz-verificacao
        type: quiz
        question: Antes de publicar "as rendas duplicaram em Lisboa", o que deve uma jornalista de dados verificar?
        options:
          - text: A fonte, o cálculo, se os anos e o tipo de habitação são comparáveis, e se "duplicaram" é exato.
            correct: true
            feedback: Exato — cada palavra do título deve corresponder aos números.
          - text: Apenas se o gráfico é bonito.
            feedback: A verificação vem antes da apresentação.
          - text: Se outros jornais já publicaram o mesmo.
            feedback: Isso não substitui a verificação própria.
    reflection:
      question: >
        Que dado público da tua área poderia dar origem a uma notícia? Como a
        verificarias?

  # -------------------------------------------------------------------------
  - id: narrativa-interativa
    title: Narrativa digital interativa
    method: Interactive Storytelling (Narrativa Digital Interativa)
    duration: 35
    skills: [web, visualizacao]
    runtime: javascript
    question: >
      Como contar a história da Casa-Museu Sarmento numa página em que o leitor
      escolhe o que abrir e quando — sem perder o fio narrativo?
    intro: >
      A narrativa digital interativa combina texto, imagem, dados e escolha do
      leitor: cronologias, *scrollytelling*, mapas narrativos, ficção interativa.
      Construímos uma cronologia com secções que o leitor abre, usando HTML
      gerado com JavaScript.
    learn:
      - type: text
        md: |
          ## Estrutura narrativa + interação

          - **Estrutura**: começo, desenvolvimento, desfecho — mesmo quando o leitor escolhe a ordem.
          - **Interação**: o elemento HTML \`<details>\`/\`<summary>\` abre e fecha uma
            secção sem precisar de scripts (e é acessível por teclado).
          - **Dados**: \`dados.json("cronologia.json")\` tem os acontecimentos.
      - type: code
        runnable: true
        code: |
          const { eventos } = dados.json("cronologia.json");
          const secoes = eventos.map((e) =>
            \`<details><summary><strong>\${e.ano}</strong> — \${e.titulo}</summary><p>\${e.texto}</p></details>\`
          ).join("\\n");
          html(\`
            <style>
              body { font-family: Georgia, serif; max-width: 560px; margin: 0 auto; }
              details { border-left: 4px solid #1530e8; margin: 10px 0; padding: 6px 12px; }
              summary { cursor: pointer; }
            </style>
            <h2>A casa que sobreviveu à cheia</h2>
            <p>Abre cada momento da história.</p>
            \${secoes}
          \`, "Cronologia interativa");
      - type: callout
        variant: tip
        title: Ferramentas
        md: |
          Para projetos maiores: TimelineJS e StoryMapJS (Knight Lab), Twine
          (ficção interativa), Scrollama (*scrollytelling*). Todas partem da mesma
          ideia — dados estruturados + uma forma narrativa.
    experiment:
      md: |
        Acrescenta uma escolha ao leitor: dois caminhos possíveis no fim da história.
      code: |
        html(\`
          <p>A câmara quer demolir o bairro. O que faz a Maria da Luz?</p>
          <details><summary>Vai à reunião</summary><p>Leva a fotografia da linha escura na parede…</p></details>
          <details><summary>Fica em casa</summary><p>Mas desta vez não fica em silêncio…</p></details>
        \`, "Uma escolha");
      suggestions:
        - Aninha um details dentro de outro para criar ramificações.
    apply:
      - id: cronologia-details
        type: code
        title: Gerar a cronologia
        prompt: |
          Cria \`pagina\`: uma string HTML com um \`<h2>\` de título e **um
          \`<details>\` por evento** de \`cronologia.json\`, cada um com um
          \`<summary>\` no formato \`ano — título\` e um \`<p>\` com o texto.
          Mostra-a com \`html(pagina)\`.
        starter: |
          const { eventos } = dados.json("cronologia.json");

        tests: |
          const n = dados.json("cronologia.json").eventos.length;
          assert(typeof pagina === "string", "pagina deve ser uma string com HTML.");
          assert((pagina.match(/<details>/g) || []).length === n, \`Esperava \${n} elementos <details>; encontrei \${(pagina.match(/<details>/g) || []).length}.\`);
          assert((pagina.match(/<summary>/g) || []).length === n, "Cada <details> precisa de um <summary>.");
          assert(pagina.includes("<h2>"), "Falta um título <h2>.");
          assert(pagina.includes("1909 — A cheia"), "O summary deve seguir o formato 'ano — título' (ex. '1909 — A cheia').");
          assert(__graficos__.some((g) => g.kind === "html"), "Mostra a página com html(pagina).");
        hints:
          - eventos.map((e) => \`<details><summary>\${e.ano} — \${e.titulo}</summary><p>\${e.texto}</p></details>\`)
          - Junta tudo com .join("") e acrescenta o <h2> no início.
        solution: |
          const { eventos } = dados.json("cronologia.json");
          const pagina = "<h2>Casa-Museu Sarmento: uma cronologia</h2>" +
            eventos.map((e) => \`<details><summary>\${e.ano} — \${e.titulo}</summary><p>\${e.texto}</p></details>\`).join("");
          html(pagina, "Cronologia");
      - id: quiz-narrativa
        type: quiz
        question: Numa narrativa interativa, o que deve ser garantido mesmo quando o leitor escolhe a ordem?
        options:
          - text: Que cada parte faz sentido sozinha e que o conjunto mantém uma estrutura e um argumento.
            correct: true
            feedback: Exato — interatividade sem estrutura deixa o leitor perdido.
          - text: Que o leitor vê todas as secções pela ordem cronológica.
            feedback: A ordem pode variar; a coerência não.
          - text: Que há o máximo de animações possível.
            feedback: Animações não substituem uma boa estrutura narrativa.
    reflection:
      question: >
        Que história da tua investigação contarias de forma interativa? Que
        escolhas darias ao leitor?
`})),uh(Object.assign({"/content/micro/01-pensamento-computacional.yaml":`# Exercícios curtos das sessões (um passo por ecrã). Formato descrito em CONTRIBUTING.md.
course: pensamento-computacional
lessons:
  o-que-e-programar:
    - learn: 'Um leitor literal'
      md: 'O computador faz **exatamente** o que lhe dizes, sem adivinhar intenções. Programar é escrever instruções precisas.'
    - tf: 'Se uma instrução for vaga, o computador pergunta-te o que querias dizer.'
      a: false
      e: 'Não pergunta nem adivinha: ou executa à letra ou dá erro.'
    - learn: 'Mostrar uma mensagem'
      md: 'Em Python, \`print()\` mostra algo no ecrã. O texto vai **entre aspas**.'
      code: 'print("Olá, arquivo!")'
    - out: 'print("História")'
      a: 'História'
      x: ['"História"', 'print História', '(História)']
      e: 'As aspas delimitam o texto no código; não aparecem no resultado.'
    - build: 'Mostra a palavra Sociologia.'
      a: 'print|(|"Sociologia"|)'
      x: ['Sociologia', 'mostra']
      e: 'O texto precisa de aspas e a função precisa de parênteses.'
    - bug: |-
        print("Entrevista 1")
        print("Entrevista 2)
        print("Entrevista 3")
      line: 2
      fix: 'print("Entrevista 2")'
      e: 'Faltam as aspas a fechar o texto.'
    - out: |-
        print("2 + 3")
        print(2 + 3)
      a: "2 + 3\\n5"
      x: ["5\\n5", "2 + 3\\n2 + 3", "5\\n2 + 3"]
      e: 'Entre aspas é texto literal; sem aspas é uma conta.'
    - type: '___("Antropologia")'
      p: 'Escreve o nome da função que mostra o texto.'
      a: ['print']
      e: 'print, em minúsculas: o Python distingue maiúsculas de minúsculas.'

  pensar-como-programador:
    - learn: 'Quatro operações'
      md: "**Decompor** o problema, **reconhecer padrões**, **abstrair** o essencial e escrever um **algoritmo**. Já fazes isto quando investigas."
    - match: { 'Decomposição': 'Dividir em partes menores', 'Padrões': 'Notar o que se repete', 'Abstração': 'Ignorar o acessório', 'Algoritmo': 'Definir os passos' }
      p: 'Liga cada operação ao que significa.'
    - q: 'Dividir "qualidade de vida" em habitação, saúde e lazer é…'
      a: 'Decomposição'
      x: ['Abstração', 'Algoritmo', 'Validação']
      e: 'Operacionalizar um conceito em dimensões é decompor um problema.'
    - learn: 'Do problema ao código'
      md: 'Para contar respostas sobre renda: percorre as respostas, verifica cada uma e soma as que contam.'
      code: |-
        total = 0
        for r in ["renda alta", "bom bairro"]:
            if "renda" in r:
                total = total + 1
        print(total)
    - out: |-
        texto = "O preço da renda"
        print("renda" in texto)
      a: 'True'
      x: ['False', 'renda', '1']
      e: '\`in\` responde se um texto está dentro do outro: verdadeiro ou falso.'
    - q: 'Codificar uma entrevista como "menciona renda: sim/não" faz-nos perder…'
      a: 'Tom, contexto e nuance'
      x: ['O número de entrevistas', 'A possibilidade de contar', 'A pergunta de investigação']
      e: 'Toda a abstração simplifica. O importante é saber o que ficou de fora.'
    - tf: 'Escolher que palavras indicam "custo da habitação" é uma decisão teórica.'
      a: true
      e: 'O programa aplica a lista; quem a define e justifica és tu.'

  algoritmos:
    - learn: 'O que é um algoritmo'
      md: 'Uma sequência de passos **precisos**, por **ordem**, que **termina**. Uma receita ou um protocolo de transcrição são quase algoritmos.'
    - match: { 'Precisão': 'Uma só interpretação', 'Ordem': 'Sequência definida', 'Finitude': 'Acaba sempre' }
      p: 'Liga cada propriedade ao seu sentido.'
    - learn: 'De cima para baixo'
      md: 'O Python executa linha a linha. Só podes usar um nome **depois** de o criares.'
      code: |-
        cidade = "Évora"
        print(cidade)
    - order: ['entrevistas = 12', 'novas = 3', 'total = entrevistas + novas', 'print(total)']
      r: '15'
      alt: [[1, 0, 2, 3]]
      p: 'Ordena as linhas para mostrar o total.'
      e: 'Primeiro os valores, depois a conta, por fim o resultado.'
    - bug: |-
        print(titulo)
        titulo = "Cartas do Brasil"
      line: 1
      fix: 'titulo = ""; print(titulo)'
      p: 'Que linha provoca o erro?'
      e: '\`titulo\` ainda não existe quando o programa o tenta mostrar.'
    - out: |-
        x = 1
        x = 5
        print(x)
      a: '5'
      x: ['1', '6', '15']
      e: 'O segundo valor substitui o primeiro.'
    - q: 'Para que servem as linhas começadas por #?'
      a: 'São comentários: o Python ignora-as'
      x: ['São títulos que aparecem no ecrã', 'São as linhas mais importantes', 'Marcam erros']
      e: 'Escreve primeiro os passos em comentários: é um bom rascunho do método.'

  variaveis:
    - learn: 'Uma etiqueta numa caixa'
      md: 'O sinal \`=\` **guarda** um valor com um nome. Não é uma igualdade matemática.'
      code: |-
        regiao = "Porto"
        idade = 34
    - build: 'Guarda o ano 1974 com o nome ano.'
      a: 'ano|=|1974'
      x: ['==', '"ano"']
      e: 'Nome à esquerda, valor à direita.'
    - out: |-
        contagem = 4
        contagem = contagem + 1
        print(contagem)
      a: '5'
      x: ['4', '41', 'contagem + 1']
      e: 'Pega no valor atual, soma 1 e guarda de novo.'
    - match: { '"Lisboa"': 'texto (str)', '34': 'inteiro (int)', '1250.5': 'decimal (float)', 'True': 'lógico (bool)' }
      p: 'Liga cada valor ao seu tipo.'
    - learn: 'Texto com valores dentro'
      md: 'Numa **f-string**, o que está entre chavetas é substituído pelo valor.'
      code: |-
        nome = "P07"
        print(f"Inquirido {nome}")
    - fill: |-
        idade = 34
        print(___"Tem {idade} anos.")
      p: 'Que letra falta para mostrar "Tem 34 anos."?'
      a: 'f'
      x: ['t', 's', 'i']
      e: 'O f antes das aspas liga as chavetas.'
    - out: 'print("12" + "30")'
      a: '1230'
      x: ['42', '12 + 30', 'erro']
      e: 'São textos: o + junta-os. Para somar, converte com int().'
    - type: |-
        texto = "34"
        print(___(texto) + 1)
      p: 'Converte o texto em número inteiro, para mostrar 35.'
      a: ['int']
      r: '35'
      e: 'int("34") devolve o número 34.'

  condicoes-ciclos:
    - learn: 'Critérios explícitos'
      md: '\`if\` executa um bloco **só se** a condição for verdadeira. Repara nos **dois pontos** e no **recuo**.'
      code: |-
        idade = 24
        if idade < 30:
            print("Jovem")
        else:
            print("Não jovem")
    - out: |-
        idade = 30
        if idade < 30:
            print("Jovem")
        else:
            print("Não jovem")
      a: 'Não jovem'
      x: ['Jovem', "Jovem\\nNão jovem", '30']
      e: '30 não é menor do que 30. O corte exato importa!'
    - bug: |-
        idade = 40
        if idade > 30
            print("Mais de 30")
      line: 2
      fix: 'if idade > 30:'
      e: 'Faltam os dois pontos no fim da condição.'
    - match: { '==': 'igual a', '!=': 'diferente de', '>=': 'maior ou igual', '<': 'menor do que' }
      p: 'Liga cada operador ao seu significado.'
    - learn: 'Repetir para cada caso'
      md: '\`for\` lê-se "para cada… em…". O bloco recuado repete-se uma vez por elemento.'
      code: |-
        for ano in [1974, 1975]:
            print(ano)
    - build: 'Percorre a lista cartas.'
      a: 'for|carta|in|cartas|:'
      x: ['if', '=']
      code: |-
        cartas = ["A", "B"]
        ___
            print(carta)
      e: 'Para cada carta em cartas, dois pontos.'
    - order: ['total = 0', 'for n in [2, 3]:', '    total = total + n', 'print(total)']
      r: '5'
      p: 'Ordena as linhas para somar os valores.'
      e: 'O acumulador começa em zero, antes do ciclo.'
    - out: |-
        conta = 0
        for idade in [25, 41, 19]:
            if idade < 30:
                conta = conta + 1
        print(conta)
      a: '2'
      x: ['3', '1', '44']
      e: 'Só 25 e 19 cumprem o critério.'

  funcoes:
    - learn: 'Uma regra com nome'
      md: 'Uma função guarda um procedimento para o reutilizares. \`def\` define-a e \`return\` devolve o resultado.'
      code: |-
        def dobro(n):
            return n * 2
        print(dobro(4))
    - out: |-
        def seculo(ano):
            return ano // 100 + 1
        print(seculo(1755))
      a: '18'
      x: ['17', '1755', '17.55']
      e: '// divide sem casas decimais: 17, mais 1 dá 18.'
    - fill: |-
        ___ limpar(texto):
            return texto.lower()
        print(limpar("LISBOA"))
      p: 'Que palavra define uma função?'
      a: 'def'
      x: ['return', 'for', 'function']
      e: 'def vem de "definir".'
    - match: { 'def': 'define a função', 'return': 'devolve o resultado', 'parâmetro': 'dado de entrada', 'chamada': 'usar a função' }
      p: 'Liga cada termo ao que faz.'
    - order: ['def faixa(idade):', '    if idade < 30:', '        return "Jovem"', '    return "Adulto"', 'print(faixa(50))']
      r: 'Adulto'
      p: 'Monta a função e usa-a.'
      e: 'Se a condição falhar, a função chega ao segundo return.'
    - bug: |-
        def soma(a, b):
            a + b
        print(soma(2, 3))
      line: 2
      fix: '    return a + b'
      p: 'O programa mostra None em vez de 5. Que linha está errada?'
      e: 'Sem return, a função não devolve nada.'
    - type: |-
        def metade(n):
            ___ n / 2
        print(metade(10))
      p: 'Escreve a palavra que devolve o resultado.'
      a: ['return']
      r: '5.0'
    - q: 'Porque é que uma função ajuda a reproduzir uma análise?'
      a: 'A regra fica escrita num só sítio e aplica-se igual a todos os casos'
      x: ['Torna o programa mais rápido', 'Esconde as decisões do leitor', 'Dispensa a validação']
      e: 'Mudas o corte uma vez e todos os casos são reclassificados.'

  estruturas-dados:
    - learn: 'Listas'
      md: 'Uma lista guarda vários valores por ordem. A contagem começa em **0**.'
      code: |-
        anos = [1885, 1891, 1902]
        print(anos[0])
    - out: |-
        locais = ["Porto", "Braga", "Faro"]
        print(locais[1])
      a: 'Braga'
      x: ['Porto', 'Faro', '1']
      e: 'O índice 0 é Porto, o 1 é Braga.'
    - fill: |-
        cartas = ["A", "B", "C"]
        print(___(cartas))
      p: 'Mostra quantas cartas há.'
      a: 'len'
      x: ['sum', 'max', 'list']
      r: '3'
      e: 'len vem de "length", comprimento.'
    - build: 'Acrescenta 1910 ao fim da lista.'
      a: 'anos|.append|(|1910|)'
      x: ['+', '.add']
      code: |-
        anos = [1885, 1891]
        ___
        print(anos)
      e: 'append acrescenta um elemento no fim.'
    - learn: 'Dicionários'
      md: 'Um dicionário associa **chaves** a **valores**, como um livro de códigos.'
      code: |-
        temas = {"renda": "Custo", "bairro": "Comunidade"}
        print(temas["renda"])
    - out: |-
        carta = {"autor": "Maria", "ano": 1889}
        print(carta["ano"])
      a: '1889'
      x: ['ano', 'Maria', '0']
      e: 'Entre parênteses retos vai a chave; o resultado é o valor.'
    - bug: |-
        carta = {"autor": "Maria", "ano": 1889}
        print(carta["autor"])
        print(carta["local"])
      line: 3
      fix: 'print(carta["ano"])'
      e: 'A chave "local" não existe neste dicionário.'
    - out: |-
        c = {}
        for x in ["Porto", "Braga", "Porto"]:
            c[x] = c.get(x, 0) + 1
        print(c["Porto"])
      a: '2'
      x: ['1', '3', '0']
      e: 'get devolve 0 na primeira vez; depois vai somando.'

  resolucao-problemas:
    - learn: 'Começa pequeno'
      md: 'Compreende, decompõe, testa com **2 ou 3 casos**, constrói aos poucos e **valida**.'
    - order: ['Compreender o problema', 'Dividir em passos', 'Testar com poucos casos', 'Aplicar a todos os dados', 'Validar uma amostra à mão']
      text: true
      p: 'Ordena o método de trabalho.'
      e: 'Testar pequeno antes de aplicar a tudo poupa muitas horas.'
    - learn: 'Ler um erro'
      md: 'A **última linha** diz o tipo de erro e a causa. \`line N\` diz onde está.'
      code: |-
        # NameError: name 'rendas' is not defined
        renda = 500
    - match: { 'SyntaxError': 'gramática do código', 'NameError': 'nome que não existe', 'KeyError': 'chave que não existe', 'IndentationError': 'recuo errado' }
      p: 'Liga o erro à causa.'
    - bug: |-
        temas = ["renda", "bairro"]
        for t in temas:
        print(t)
      line: 3
      fix: '    print(t)'
      e: 'O bloco do ciclo tem de estar recuado.'
    - out: |-
        texto = "A renda é cara"
        for p in ["renda", "comboio"]:
            if p in texto:
                print(p)
      a: 'renda'
      x: ["renda\\ncomboio", 'comboio', 'True']
      e: 'Só "renda" existe no texto.'
    - q: '"Não pago renda" foi codificado como Custo. Isto é…'
      a: 'Um falso positivo'
      x: ['Um falso negativo', 'Um erro de sintaxe', 'Uma validação']
      e: 'A palavra está lá, mas o sentido é outro. Por isso lemos amostras.'
    - tf: 'Se o programa não der erro, o resultado está certo.'
      a: false
      e: 'Um programa pode correr sem erros e responder à pergunta errada.'
`,"/content/micro/02-python-csh.yaml":`course: python-csh
lessons:
  introducao-python:
    - learn: 'Python como calculadora'
      md: 'Usa \`+\`, \`-\`, \`*\` e \`/\`. Uma percentagem é a parte a dividir pelo total, vezes 100.'
      code: |-
        print(28 / 60 * 100)
    - build: 'Calcula a percentagem de 15 em 60.'
      a: '15|/|60|*|100'
      x: ['%', '-']
      code: 'print(___)'
      e: 'Parte a dividir pelo total, vezes 100.'
    - out: 'print(round(46.666, 1))'
      a: '46.7'
      x: ['46.6', '47', '46.666']
      e: 'round arredonda ao número de casas indicado.'
    - learn: 'Formatar um número'
      md: 'Numa f-string, \`:.1f\` mostra **uma** casa decimal.'
      code: |-
        pct = 46.6667
        print(f"{pct:.1f}%")
    - fill: |-
        pct = 12.3456
        print(f"{pct:___}%")
      p: 'Mostra 12.35%.'
      a: '.2f'
      x: ['.1f', '2', '.3f']
      r: '12.35%'
      e: 'O número antes do f é a quantidade de casas decimais.'
    - out: |-
        total = 60
        jovens = 15
        print(f"{jovens} de {total}")
      a: '15 de 60'
      x: ['jovens de total', '{jovens} de {total}', '0.25']
      e: 'As chavetas são trocadas pelos valores.'
    - tf: 'Uma percentagem deve vir sempre com o número de casos (n).'
      a: true
      e: '47% de 60 pessoas não pesa o mesmo que 47% de 6000.'

  textos:
    - learn: 'Métodos de texto'
      md: 'Um método chama-se com um ponto. \`.lower()\` passa a minúsculas; \`.strip()\` tira espaços das pontas.'
      code: 'print("  RENDA ".strip().lower())'
    - match: { '.lower()': 'minúsculas', '.strip()': 'tira espaços das pontas', '.split()': 'divide em lista', '.count(x)': 'conta ocorrências' }
      p: 'Liga cada método ao efeito.'
    - out: 'print("O meu bairro mudou".split())'
      a: "['O', 'meu', 'bairro', 'mudou']"
      x: ['O meu bairro mudou', '4', "['O meu bairro mudou']"]
      e: 'split corta nos espaços e devolve uma lista de palavras.'
    - type: |-
        texto = "contrato novo, contrato curto"
        print(texto.___("contrato"))
      p: 'Conta quantas vezes aparece "contrato".'
      a: ['count']
      r: '2'
    - out: |-
        texto = "Renda alta"
        print("renda" in texto)
      a: 'False'
      x: ['True', 'Renda', '0']
      e: 'R e r são diferentes. Normaliza primeiro com .lower().'
    - learn: 'Ler um ficheiro'
      md: '\`with open(...)\` abre e fecha o ficheiro sozinho. \`encoding="utf-8"\` preserva os acentos.'
      code: |-
        with open("dados/stopwords_pt.txt", encoding="utf-8") as f:
            texto = f.read()
        print(len(texto) > 0)
    - build: 'Conta as palavras do texto.'
      a: 'len|(|texto|.split()|)'
      x: ['.lower()', 'count']
      code: |-
        texto = "três palavras aqui"
        print(___)
      e: 'Primeiro divide em palavras, depois mede a lista.'

  limpar-dados:
    - learn: 'Ver antes de limpar'
      md: '\`set()\` mostra os valores **únicos**. É a forma mais rápida de detetar grafias diferentes.'
      code: |-
        print(len(set(["Porto", "porto", "Porto"])))
    - out: 'print(len(set(["F", "F", "M"])))'
      a: '2'
      x: ['3', '1', "{'F', 'M'}"]
      e: 'Um set não guarda repetidos.'
    - build: 'Normaliza o valor: sem espaços e em minúsculas.'
      a: 'valor|.strip()|.lower()'
      alt: ['valor|.lower()|.strip()']
      x: ['.split()', '.upper()']
      code: |-
        valor = "  LISBOA "
        print(___)
      e: 'Podes encadear métodos, um a seguir ao outro.'
    - learn: 'Recodificar com um dicionário'
      md: '\`.get(chave, alternativa)\` devolve o código ou, se não existir, a alternativa.'
      code: |-
        codigos = {"f": "Feminino"}
        print(codigos.get("nb", "por rever"))
    - out: |-
        r = {"lx": "Lisboa"}
        print(r.get("porto", "porto"))
      a: 'porto'
      x: ['Lisboa', 'None', 'lx']
      e: 'A chave não existe, por isso devolve a alternativa.'
    - fill: |-
        idades = ["34", "", "51"]
        validas = [int(i) for i in idades if i ___ ""]
        print(validas)
      p: 'Deixa de fora as células vazias.'
      a: '!='
      x: ['==', '<', 'in']
      r: '[34, 51]'
      e: '!= significa "diferente de".'
    - match: { '"Lx"': 'variação de escrita', '""': 'valor em falta', '"trinta"': 'tipo errado', '"F" e "Mulher"': 'categorias equivalentes' }
      p: 'Liga cada valor ao problema.'
    - q: 'O que deves guardar sempre ao limpar dados?'
      a: 'Os dados originais e as regras aplicadas'
      x: ['Só a versão limpa', 'Só os casos completos', 'Apenas as médias']
      e: 'Limpar é interpretar: tem de poder ser revisto.'

  ficheiros-csv:
    - learn: 'Uma linha, um dicionário'
      md: '\`csv.DictReader\` transforma cada linha da tabela num dicionário, com os nomes das colunas como chaves.'
      code: |-
        import csv
        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            linhas = list(csv.DictReader(f))
        print(len(linhas))
    - fill: |-
        import csv
        with open("dados/inquerito_habitacao.csv", encoding="utf-8") as f:
            linhas = list(csv.___(f))
        print(len(linhas))
      p: 'Lê o CSV como lista de dicionários.'
      a: 'DictReader'
      x: ['open', 'read', 'split']
      r: '60'
    - tf: 'Ao ler um CSV, a coluna idade já vem como número.'
      a: false
      e: 'Tudo chega como texto. Converte com int() ou float().'
    - learn: 'Filtrar numa só linha'
      md: 'Uma **compreensão de lista** constrói uma lista a partir de outra, com um filtro opcional.'
      code: |-
        idades = [22, 45, 31]
        print([i for i in idades if i > 30])
    - out: |-
        n = [5, 12, 8, 20]
        print([x for x in n if x >= 10])
      a: '[12, 20]'
      x: ['[5, 8]', '[5, 12, 8, 20]', '2']
      e: 'Fica só o que cumpre a condição.'
    - build: 'Guarda só as linhas do Porto.'
      a: '[|l|for|l|in|linhas|if|l["r"]|==|"Porto"|]'
      x: ['=']
      code: |-
        linhas = [{"r": "Porto"}, {"r": "Faro"}]
        print(___)
      e: 'Para comparar usa-se ==, com dois sinais.'
    - bug: |-
        linha = {"nome": "P1", "idade": "34"}
        print(linha["nome"])
        print(linha["idade"] + 1)
      line: 3
      fix: 'print(int(linha["idade"]) + 1)'
      e: 'A idade veio do ficheiro como texto: converte com int().'
    - out: |-
        r = [800, 1000, 1200]
        print(sum(r) / len(r))
      a: '1000.0'
      x: ['3000', '1000', '3']
      e: 'A divisão com / devolve sempre um número decimal.'

  analisar-inqueritos:
    - learn: 'Contar categorias'
      md: '\`Counter\` conta quantas vezes aparece cada valor.'
      code: |-
        from collections import Counter
        print(Counter(["casa", "quarto", "casa"])["casa"])
    - out: |-
        from collections import Counter
        c = Counter(["sim", "não", "sim", "sim"])
        print(c["sim"])
      a: '3'
      x: ['4', '1', 'sim']
    - fill: |-
        from collections import Counter
        c = Counter(["a", "b", "a"])
        print(c.___(1))
      p: 'Mostra a categoria mais comum.'
      a: 'most_common'
      x: ['max', 'count', 'sort']
      r: "[('a', 2)]"
      e: 'most_common(1) devolve a primeira categoria da ordenação.'
    - order: ['from collections import Counter', 'freq = Counter(["casa", "casa", "quarto", "casa"])', 'total = sum(freq.values())', 'print(freq["casa"] / total * 100)']
      r: '75.0'
      p: 'Ordena para calcular a percentagem.'
      e: 'Importar, contar, somar o total e calcular.'
    - learn: 'Cruzar duas variáveis'
      md: 'A pergunta decide a base. "Dos que vivem em Lisboa, quantos arrendam?" pede percentagens **por região**.'
    - q: '"Dos que arrendam, quantos são jovens?" A base da percentagem é…'
      a: 'Os que arrendam'
      x: ['Todos os inquiridos', 'Os jovens', 'Os proprietários']
      e: 'A seguir a "dos que…" está quase sempre a base.'
    - tf: 'Se duas variáveis variam juntas, uma causa a outra.'
      a: false
      e: 'Associação não é causalidade: pode haver outras variáveis.'

  estatistica:
    - learn: 'Três medidas do centro'
      md: '**Média**: soma a dividir pelos casos. **Mediana**: valor do meio. **Moda**: o mais frequente.'
      code: |-
        import statistics as st
        print(st.median([700, 900, 6500]))
    - match: { 'Média': 'soma ÷ casos', 'Mediana': 'valor do meio', 'Moda': 'o mais frequente', 'Desvio-padrão': 'afastamento da média' }
      p: 'Liga cada medida à definição.'
    - out: |-
        import statistics as st
        print(st.median([10, 20, 900]))
      a: '20'
      x: ['310', '900', '10']
      e: 'O valor extremo não altera o valor do meio.'
    - out: |-
        import statistics as st
        print(st.mode(["arrenda", "própria", "arrenda"]))
      a: 'arrenda'
      x: ['própria', '2', '1.5']
      e: 'A moda também funciona com categorias.'
    - type: |-
        import statistics as st
        print(st.___([2, 4, 9]))
      p: 'Calcula a média (em inglês).'
      a: ['mean', 'fmean']
      anyout: true
    - q: 'Que medida resiste melhor a rendimentos muito altos?'
      a: 'Mediana'
      x: ['Média', 'Soma', 'Desvio-padrão']
      e: 'A média é puxada pelos extremos; a mediana não.'
    - tf: 'Duas regiões com a mesma média podem ter desigualdades muito diferentes.'
      a: true
      e: 'Por isso reportamos também a dispersão.'

  analise-conteudo:
    - learn: 'Partir o texto em palavras'
      md: '\`re.findall(r"\\w+", texto)\` extrai só as palavras e deixa a pontuação de fora.'
      code: |-
        import re
        print(re.findall(r"\\w+", "Casa, renda."))
    - out: |-
        import re
        print(len(re.findall(r"\\w+", "Trabalho, casa e futuro!")))
      a: '4'
      x: ['3', '6', '24']
      e: 'Trabalho, casa, e, futuro.'
    - bug: |-
        texto = "Emprego, emprego."
        palavras = re.findall(r"\\w+", texto.lower())
        print(len(palavras))
      line: 2
      fix: 'import re; palavras = re.findall(r"\\w+", texto.lower())'
      p: 'Que linha falha porque falta importar um módulo?'
      e: 'Falta escrever import re antes de usar re.'
    - learn: 'Palavras vazias'
      md: '**Stopwords** são palavras muito frequentes e pouco informativas ("de", "a", "que"). Retirá-las é uma decisão a justificar.'
    - fill: |-
        vazias = {"a", "de"}
        p = ["a", "crise", "de", "casa"]
        print([x for x in p if x ___ vazias])
      p: 'Fica só com as palavras informativas.'
      a: 'not in'
      x: ['in', '==', 'or']
      r: "['crise', 'casa']"
    - q: 'Porque é arriscado retirar "não" de um corpus político?'
      a: 'Pode inverter o sentido das frases'
      x: ['Torna a contagem lenta', 'É uma palavra rara', 'O Python não deixa']
      e: '"Não há emprego" passaria a "há emprego".'
    - q: 'Uma concordância (KWIC) mostra…'
      a: 'Cada ocorrência com as palavras à volta'
      x: ['Só o total de ocorrências', 'As palavras por ordem alfabética', 'A tradução do termo']
      e: 'Contar diz quantas vezes; a concordância mostra como.'

  visualizacao:
    - learn: 'Um gráfico numa linha'
      md: '\`grafico_barras\` recebe um dicionário de categorias e valores.'
      code: |-
        from humancode import grafico_barras
        grafico_barras({"Arrenda": 28, "Própria": 21}, titulo="Habitação (n = 49)")
    - match: { 'Barras': 'comparar categorias', 'Linhas': 'evolução no tempo', 'Mapa': 'distribuição no espaço', 'Rede': 'relações entre pessoas' }
      p: 'Liga o gráfico ao que mostra melhor.'
    - tf: 'Num gráfico de barras, o eixo dos valores deve começar em zero.'
      a: true
      e: 'O comprimento da barra representa o valor; cortar o eixo engana.'
    - build: 'Cria um gráfico de barras com os dados.'
      a: 'grafico_barras|(|dados|,|titulo="Regiões"|)'
      x: ['print', 'grafico_linhas']
      code: |-
        from humancode import grafico_barras
        dados = {"Norte": 12, "Sul": 7}
        ___
      e: 'Primeiro os dados, depois as opções com nome.'
    - q: 'Queres comparar grupos de tamanhos muito diferentes. Usas…'
      a: 'Percentagens, com o n de cada grupo'
      x: ['Contagens simples', 'Um gráfico 3D', 'Só a categoria maior']
      e: 'As contagens refletiriam o tamanho do grupo.'
    - out: |-
        d = {"Faro": 3, "Porto": 9, "Braga": 5}
        print(sorted(d, key=d.get, reverse=True)[0])
      a: 'Porto'
      x: ['Faro', 'Braga', '9']
      e: 'Ordenar por valor ajuda a ler o gráfico.'
    - q: 'Que elemento não pode faltar num gráfico publicado?'
      a: 'A fonte e o número de casos'
      x: ['Um efeito 3D', 'Muitas cores', 'Uma animação']
      e: 'Sem fonte e n, ninguém consegue avaliar o gráfico.'
`,"/content/micro/03-sql-arquivos.yaml":`course: sql-arquivos
lessons:
  do-arquivo-a-tabela:
    - learn: 'Fichas numeradas'
      md: 'Uma base de dados guarda **tabelas**. Cada linha é uma ficha e cada ficha tem um **id** que a identifica.'
    - match: { 'Tabela': 'conjunto de fichas do mesmo tipo', 'Linha': 'uma ficha', 'Coluna': 'um campo da ficha', 'id': 'número que identifica a ficha' }
      p: 'Liga cada termo ao fichário.'
    - learn: 'A primeira consulta'
      md: '\`SELECT\` escolhe as colunas e \`FROM\` indica a tabela.'
      code: 'SELECT nome, profissao FROM pessoas;'
    - build: 'Mostra o nome de todas as pessoas.'
      a: 'SELECT|nome|FROM|pessoas'
      x: ['WHERE', 'cartas']
      e: 'Primeiro o que queres ver, depois de onde vem.'
    - fill: 'SELECT ___ FROM cartas LIMIT 3;'
      p: 'Mostra todas as colunas.'
      a: '*'
      x: ['id', 'ALL', '#']
      e: 'O asterisco significa "todas as colunas".'
    - type: 'SELECT nome FROM pessoas ___ 2;'
      p: 'Mostra só as duas primeiras linhas.'
      a: ['LIMIT', 'limit']
      e: 'LIMIT serve para espreitar uma tabela grande.'
    - q: 'A carta guarda remetente_id = 3. O que é este 3?'
      a: 'O id de uma ficha na tabela pessoas'
      x: ['O número de cartas enviadas', 'A idade do remetente', 'A página do livro de registo']
      e: 'Assim o nome fica escrito uma única vez.'

  filtrar-ordenar:
    - learn: 'Só o que interessa'
      md: '\`WHERE\` filtra as linhas. O texto vai entre **plicas**.'
      code: "SELECT data, assunto FROM cartas WHERE lingua = 'fr';"
    - build: 'Mostra os títulos dos objetos frágeis.'
      a: "SELECT|titulo|FROM|objetos|WHERE|estado = 'frágil'"
      x: ['ORDER BY', 'IF']
      e: 'O filtro vem depois da tabela.'
    - match: { '=': 'igual', '<>': 'diferente', 'AND': 'as duas condições', 'OR': 'pelo menos uma condição' }
      p: 'Liga cada operador ao significado.'
    - fill: "SELECT COUNT(*) FROM cartas WHERE lingua ___ 'pt';"
      p: 'Conta as cartas que não estão em português.'
      a: '<>'
      x: ['=', '>', 'NOT']
      r: '8'
      e: '<> significa "diferente de".'
    - learn: 'Pôr por ordem'
      md: '\`ORDER BY\` ordena do menor para o maior. Com \`DESC\`, do maior para o menor.'
      code: 'SELECT titulo, ano FROM objetos ORDER BY ano DESC;'
    - build: 'Mostra as datas da mais recente para a mais antiga.'
      a: 'SELECT data|FROM cartas|ORDER BY data|DESC'
      x: ['ASC', 'WHERE']
      e: 'DESC vem de "descending".'
    - order: ['SELECT titulo', 'FROM objetos', 'WHERE seculo = 18', 'ORDER BY ano', 'LIMIT 3']
      p: 'Ordena as cláusulas da consulta.'
      e: 'A ordem é sempre esta. Trocá-la dá erro.'

  contar-agrupar:
    - learn: 'Funções que resumem'
      md: '\`COUNT(*)\` conta linhas, \`AVG()\` faz a média, \`MIN()\` e \`MAX()\` dão os extremos.'
      code: 'SELECT COUNT(*) FROM cartas;'
    - match: { 'COUNT(*)': 'número de linhas', 'AVG(x)': 'média', 'SUM(x)': 'soma', 'MAX(x)': 'maior valor' }
      p: 'Liga cada função ao que devolve.'
    - fill: 'SELECT ___(ano) FROM objetos;'
      p: 'Encontra o ano do objeto mais antigo.'
      a: 'MIN'
      x: ['MAX', 'COUNT', 'SUM']
      e: 'O mais antigo tem o menor ano.'
    - learn: 'Um resumo por grupo'
      md: '\`GROUP BY\` faz um resumo para cada valor da coluna.'
      code: 'SELECT lingua, COUNT(*) FROM cartas GROUP BY lingua;'
    - build: 'Conta os objetos de cada tipo.'
      a: 'SELECT tipo, COUNT(*)|FROM objetos|GROUP BY|tipo'
      x: ['ORDER BY', 'WHERE']
      e: 'Agrupa pela mesma coluna que mostras.'
    - out: "SELECT lingua, COUNT(*) FROM cartas WHERE lingua = 'fr' GROUP BY lingua;"
      a: 'fr | 7'
      x: ['7 | fr', 'fr | 48', 'fr']
      e: 'Primeiro a língua, depois a contagem.'
    - type: 'SELECT assunto, COUNT(*) ___ n FROM cartas GROUP BY assunto;'
      p: 'Dá o nome n à coluna calculada.'
      a: ['AS', 'as']
      e: 'AS dá um nome (alias) à coluna.'
    - tf: 'Contar cartas num arquivo diz-nos quantas cartas foram escritas.'
      a: false
      e: 'Diz-nos quantas sobreviveram e foram catalogadas.'

  cruzar-tabelas:
    - learn: 'Juntar fichas'
      md: '\`JOIN … ON\` junta duas tabelas onde os identificadores combinam.'
      code: |-
        SELECT c.data, p.nome
        FROM cartas AS c
        JOIN pessoas AS p ON p.id = c.remetente_id;
    - q: 'No exemplo, para que serve ON?'
      a: 'Diz que registos combinam entre si'
      x: ['Liga a base de dados', 'Ordena o resultado', 'Conta os registos']
      e: 'Sem ON, cada carta seria combinada com todas as pessoas.'
    - build: 'Junta cada carta ao nome de quem a enviou.'
      a: 'SELECT p.nome|FROM cartas AS c|JOIN pessoas AS p|ON|p.id = c.remetente_id'
      x: ['p.id = c.destinatario_id', 'GROUP BY']
      e: 'O remetente está em remetente_id.'
    - fill: |-
        SELECT p.nome
        FROM cartas c JOIN pessoas p
        ON p.id = c.___
        WHERE c.id = 1;
      p: 'Mostra quem RECEBEU a carta 1.'
      a: 'destinatario_id'
      x: ['remetente_id', 'nome', 'data']
      r: 'Rosa Teixeira'
      e: 'destinatário é quem recebe.'
    - order: ['SELECT l.nome, COUNT(*)', 'FROM cartas c', 'JOIN lugares l ON l.id = c.lugar_id', 'GROUP BY l.nome', 'ORDER BY COUNT(*) DESC']
      p: 'Conta as cartas por lugar, do maior para o menor.'
      e: 'Primeiro junta, depois agrupa e por fim ordena.'
    - match: { 'JOIN': 'só os pares que combinam', 'LEFT JOIN': 'todos os da esquerda', 'ON': 'condição da junção', 'AS': 'nome curto' }
      p: 'Liga cada palavra à sua função.'
    - tf: 'Para mostrar remetente e destinatário, junta-se a tabela pessoas duas vezes.'
      a: true
      e: 'Uma vez para cada papel, com nomes curtos diferentes.'

  rede-correspondencia:
    - learn: 'Cartas são ligações'
      md: 'Numa rede, as pessoas são **nós** e as cartas são **arestas**. O número de cartas é o **peso** da ligação.'
    - match: { 'Nó': 'uma pessoa', 'Aresta': 'uma ligação', 'Peso': 'número de cartas', 'Grau': 'número de ligações' }
      p: 'Liga cada termo ao arquivo.'
    - build: 'Conta as cartas entre cada par.'
      a: 'SELECT remetente_id, destinatario_id, COUNT(*)|FROM cartas|GROUP BY|remetente_id, destinatario_id'
      x: ['ORDER BY', 'remetente_id']
      e: 'Agrupa-se pelas duas colunas: o par.'
    - learn: 'Pergunta dentro de pergunta'
      md: 'Uma **subconsulta** vai entre parênteses e o resultado é usado pela consulta de fora.'
      code: |-
        SELECT nome FROM pessoas
        WHERE id IN (SELECT remetente_id FROM cartas);
    - fill: |-
        SELECT COUNT(*) FROM pessoas
        WHERE id ___ (SELECT remetente_id FROM cartas);
      p: 'Conta quem nunca escreveu uma carta.'
      a: 'NOT IN'
      x: ['IN', '>', '<>']
      e: 'NOT IN: o id não está na lista de remetentes.'
    - q: 'Para filtrar grupos já contados usa-se…'
      a: 'HAVING'
      x: ['WHERE', 'LIMIT', 'JOIN']
      e: 'WHERE filtra linhas; HAVING filtra grupos.'
    - tf: 'Quem tem poucas ligações na rede era, com certeza, pouco importante.'
      a: false
      e: 'As cartas podem ter-se perdido. A rede é a do arquivo.'
`,"/content/micro/04-edicao-digital-tei.yaml":`course: edicao-digital-tei
lessons:
  marcar-um-texto:
    - learn: 'Etiquetas à volta do texto'
      md: 'Em XML, um **elemento** abre com \`<nome>\` e fecha com \`</nome>\`.'
      code: '<persName>Amélia</persName>'
    - build: 'Marca Braga como nome de lugar.'
      a: '<placeName>|Braga|</placeName>'
      x: ['<placeName/>', '</persName>']
      e: 'A etiqueta que fecha leva uma barra antes do nome.'
    - bug: |-
        <carta>
          <p>Minha querida <persName>Rosa</p>
          <p>Um abraço</p>
        </carta>
      line: 2
      fix: '  <p>Minha querida <persName>Rosa</persName></p>'
      e: 'O elemento persName nunca foi fechado.'
    - learn: 'Atributos'
      md: 'Um **atributo** acrescenta informação à etiqueta de abertura: nome, igual e valor entre aspas.'
      code: '<date when="1891-04-28">28 do mez passado</date>'
    - fill: '<date ___="1891-05-12">12 de Maio</date>'
      p: 'Que atributo guarda a data normalizada?'
      a: 'when'
      x: ['data', 'type', 'ref']
      check: false
      e: 'when guarda a data em formato ISO: ano-mês-dia.'
    - match: { '<p>': 'parágrafo', '<persName>': 'nome de pessoa', '<placeName>': 'nome de lugar', '<date>': 'data' }
      p: 'Liga cada elemento ao que marca.'
    - tf: 'Um documento XML pode ter vários elementos raiz.'
      a: false
      e: 'Há um único elemento que contém todos os outros.'
    - order: ['<carta>', '  <p>', '    <persName>Rosa', '    </persName>', '  </p>', '</carta>']
      p: 'Encaixa os elementos sem os cruzar.'
      e: 'O último a abrir é o primeiro a fechar.'

  estrutura-tei:
    - learn: 'Cabeçalho e texto'
      md: 'Um documento TEI tem um \`<teiHeader>\` (os **metadados**) e um \`<text>\` (a **transcrição**).'
    - match: { 'teiHeader': 'metadados', 'text': 'transcrição', 'titleStmt': 'título e autor', 'sourceDesc': 'descrição da fonte' }
      p: 'Liga cada elemento ao que contém.'
    - order: ['<TEI>', '  <teiHeader></teiHeader>', '  <text>', '    <body></body>', '  </text>', '</TEI>']
      p: 'Monta o esqueleto do documento.'
      e: 'O cabeçalho vem sempre antes do texto.'
      swap: true
    - q: 'Onde registas a cota do manuscrito?'
      a: 'Em sourceDesc, dentro do cabeçalho'
      x: ['No body', 'No nome do ficheiro', 'Em publicationStmt']
      e: 'A cota descreve a fonte de onde vem o texto.'
    - learn: 'As partes de uma carta'
      md: '\`opener\` é a abertura, \`closer\` a despedida e \`postscript\` o P.S.'
      code: '<opener><salute>Minha querida Rosa,</salute></opener>'
    - build: 'Marca a saudação dentro da abertura.'
      a: '<opener>|<salute>|Caro amigo,|</salute>|</opener>'
      x: ['</closer>', '<p>']
      e: 'salute fica encaixado dentro de opener.'
    - fill: '<correspAction type="___"><persName>Amélia</persName></correspAction>'
      p: 'Indica que Amélia enviou a carta.'
      a: 'sent'
      x: ['received', 'from', 'letter']
      check: false
      e: 'sent é o envio; received é a receção.'

  fenomenos-textuais:
    - learn: 'Duas leituras, lado a lado'
      md: '\`<choice>\` guarda duas formas da mesma palavra. O leitor pode ver uma ou outra.'
      code: '<choice><abbr>prox.</abbr><expan>próxima</expan></choice>'
    - match: { 'abbr / expan': 'abreviatura e desdobramento', 'sic / corr': 'erro e correção', 'orig / reg': 'grafia antiga e moderna', 'del / add': 'rasura e acrescento' }
      p: 'Liga cada par de elementos ao fenómeno.'
    - build: 'Regista a grafia antiga "mez" e a moderna.'
      a: '<choice>|<orig>mez</orig>|<reg>mês</reg>|</choice>'
      alt: ['<choice>|<reg>mês</reg>|<orig>mez</orig>|</choice>']
      x: ['<sic>mez</sic>', '<add>mês</add>']
      e: 'mez não é um erro: é a grafia da época.'
    - q: 'A autora riscou "Não sei". Como o marcas?'
      a: '<del>Não sei</del>'
      x: ['<sic>Não sei</sic>', 'Apagas o texto', '<add>Não sei</add>']
      e: 'del regista a rasura sem perder o que foi riscado.'
    - fill: '<add place="___">Ainda não sei</add>'
      p: 'O acrescento está por cima da linha.'
      a: 'above'
      x: ['below', 'margin', 'when']
      check: false
      e: 'above significa "por cima".'
    - bug: |-
        <p>
          <choice><sic>Mandote</sic><corr>Mando-te</choice>
          o retrato.
        </p>
      line: 2
      fix: '  <choice><sic>Mandote</sic><corr>Mando-te</corr></choice>'
      e: 'corr abriu e não fechou.'
    - tf: 'Os critérios de edição devem ser declarados no documento.'
      a: true
      e: 'Quem lê precisa de saber que intervenções fizeste.'

  interrogar-xpath:
    - learn: 'Caminhos dentro do documento'
      md: 'XPath procura elementos. \`//tei:persName\` encontra **todos** os nomes de pessoa, em qualquer nível.'
      code: '//tei:persName'
    - match: { '//': 'em qualquer nível', '/': 'filho direto', '@': 'atributo', '[ ]': 'filtro' }
      p: 'Liga cada símbolo ao significado.'
    - build: 'Seleciona todos os nomes de lugar do corpo do texto.'
      a: '//|tei:body|//|tei:placeName'
      x: ['@', 'tei:persName']
      e: 'Primeiro o corpo, depois os lugares lá dentro.'
    - fill: '//tei:date/___when'
      p: 'Seleciona o atributo when de cada data.'
      a: '@'
      x: ['#', '/', '$']
      e: 'Os atributos levam @.'
    - out: 'count(//tei:body//tei:persName)'
      a: '5'
      x: ['1', '3', 'persName']
      p: 'O corpo da carta menciona Rosa, Joaquim Ferraz, Madame Duval, Amélia e Luísa Meireles. O que devolve?'
      e: 'count devolve o número de elementos encontrados.'
    - learn: 'Filtrar com parênteses retos'
      md: 'Um **predicado** fica só com os elementos que cumprem a condição.'
      code: "//tei:persName[@ref='#AS']"
    - type: '___(//tei:date)'
      p: 'Conta as datas do documento.'
      a: ['count']
      e: 'count() conta os elementos selecionados.'
    - q: "O que devolve //tei:placeName[1] face a //tei:placeName?"
      a: 'Só os primeiros de cada elemento pai'
      x: ['Os que contêm o número 1', 'O último lugar', 'Nada, dá erro']
      e: 'O número entre parênteses retos é a posição dentro do pai.'

  do-documento-ao-corpus:
    - learn: 'Muitas cartas, um ficheiro'
      md: '\`<teiCorpus>\` reúne vários documentos TEI. Cada um tem um \`xml:id\` próprio.'
    - out: 'count(//tei:TEI)'
      a: '4'
      x: ['1', '0', 'teiCorpus']
      p: 'O corpus tem quatro cartas. O que devolve?'
      e: 'Cada carta é um elemento TEI.'
    - build: 'Lista os identificadores das cartas.'
      a: '//|tei:TEI|/|@xml:id'
      x: ['#', 'tei:date']
      e: 'O identificador é um atributo, por isso leva @.'
    - learn: 'Filtros que olham para dentro'
      md: 'O ponto em \`.//\` significa "a partir daqui". Assim filtras cartas pelo que contêm.'
      code: "//tei:TEI[.//tei:language/@ident = 'fr']/@xml:id"
    - fill: "//tei:correspAction[@type='___']/tei:persName"
      p: 'Seleciona quem ENVIOU cada carta.'
      a: 'sent'
      x: ['received', 'to', 'author']
      e: 'sent é o envio.'
    - q: 'Porque é que "fr" e "FR" não podem conviver no mesmo corpus?'
      a: 'A pesquisa por "fr" deixaria cartas de fora sem avisar'
      x: ['O XML dá erro', 'FR é outra língua', 'O ficheiro fica maior']
      e: 'A consistência é o que torna o corpus pesquisável.'
    - tf: 'Quatro cartas chegam para descrever a correspondência de uma época.'
      a: false
      e: 'É preciso saber como foram escolhidas e o que ficou de fora.'
`,"/content/micro/05-javascript-interfaces.yaml":`course: javascript-interfaces
lessons:
  primeiros-passos-js:
    - learn: 'A linguagem dos sites'
      md: '\`console.log()\` mostra um valor. \`const\` cria uma variável que não muda e \`let\` uma que pode mudar.'
      code: |-
        const nome = "Amélia";
        console.log(nome);
    - build: 'Guarda o ano 1891 numa constante.'
      a: 'const|ano|=|1891'
      x: ['==', 'print']
      e: 'const, nome, igual, valor.'
    - out: |-
        const nascimento = 1858;
        console.log(1891 - nascimento);
      a: '33'
      x: ['1891 - 1858', '3749', '-33']
    - bug: |-
        const total = 0;
        console.log("A contar");
        total = total + 1;
      line: 3
      fix: 'const novo = total + 1;'
      e: 'Uma const não pode receber outro valor. Para isso usa let.'
    - learn: 'Texto com valores dentro'
      md: 'Entre **acentos graves**, \`\${...}\` insere um valor no texto.'
      code: |-
        const idade = 33;
        console.log(\`Tinha \${idade} anos.\`);
    - fill: |-
        const nome = "Rosa";
        console.log(\`Cara ___,\`);
      p: 'Insere o valor de nome no texto.'
      a: '\${nome}'
      x: ['{nome}', 'nome', '(nome)']
      r: 'Cara Rosa,'
      e: 'Cifrão e chavetas, dentro de acentos graves.'
    - match: { 'const': 'valor fixo', 'let': 'valor que pode mudar', '===': 'igual', '!==': 'diferente' }
      p: 'Liga cada peça ao significado.'
    - out: 'console.log("1891" === 1891);'
      a: 'false'
      x: ['true', '1891', 'erro']
      e: 'Um é texto, o outro é número: não são iguais.'

  colecoes-objetos:
    - learn: 'Um objeto é uma ficha'
      md: 'Um **objeto** tem campos com nome. Lê-se um campo com um ponto.'
      code: |-
        const peca = { titulo: "Azulejo", ano: 1735 };
        console.log(peca.titulo);
    - out: |-
        const peca = { titulo: "Mapa", ano: 1612 };
        console.log(peca.ano);
      a: '1612'
      x: ['ano', 'Mapa', '1']
    - fill: |-
        const anos = [1735, 1890, 1612];
        console.log(anos.___);
      p: 'Mostra quantos anos há na lista.'
      a: 'length'
      x: ['size', 'count', 'len']
      r: '3'
      e: 'Em JavaScript o comprimento é .length, sem parênteses.'
    - out: |-
        const tags = ["azulejo", "faiança"];
        console.log(tags[0]);
      a: 'azulejo'
      x: ['faiança', '0', 'tags']
      e: 'Também aqui a contagem começa em 0.'
    - learn: 'Percorrer a coleção'
      md: '\`for (const x of lista)\` repete o bloco entre chavetas para cada elemento.'
      code: |-
        for (const a of [1735, 1890]) {
          console.log(a);
        }
    - build: 'Percorre a lista pecas.'
      a: 'for|(|const p|of|pecas|)'
      x: ['if', '=']
      code: |-
        const pecas = ["Mapa", "Carta"];
        ___ { console.log(p); }
      e: 'for (const p of pecas): para cada p de pecas.'
    - order: ['let n = 0;', 'for (const d of [true, false, true]) {', '  if (d) n += 1;', '}', 'console.log(n);']
      r: '2'
      p: 'Conta quantos valores são verdadeiros.'
      e: 'n += 1 soma 1 ao valor atual.'

  funcoes-transformacoes:
    - learn: 'Funções flecha'
      md: '\`(x) => x * 2\` lê-se "recebe x e devolve x vezes 2".'
      code: |-
        const dobro = (x) => x * 2;
        console.log(dobro(4));
    - match: { 'filter': 'fica com alguns', 'map': 'transforma cada um', 'reduce': 'junta tudo num valor', 'sort': 'ordena' }
      p: 'Liga cada método ao que faz.'
    - out: |-
        const anos = [1612, 1890, 1735];
        console.log(anos.filter((a) => a > 1700));
      a: '[1890,1735]'
      x: ['[1612]', '2', '[1735,1890]']
      e: 'filter mantém a ordem original.'
    - build: 'Transforma cada peça no seu título.'
      a: 'pecas|.map|(|(p) => p.titulo|)'
      x: ['.filter', '.length']
      code: |-
        const pecas = [{ titulo: "Mapa" }, { titulo: "Carta" }];
        console.log(___);
      e: 'map devolve uma lista com o mesmo número de elementos.'
    - fill: |-
        const n = [2, 3, 5];
        console.log(n.reduce((soma, x) => soma ___ x, 0));
      p: 'Soma todos os valores.'
      a: '+'
      x: ['*', '=>', ',']
      r: '10'
      e: 'reduce vai acumulando, a começar em 0.'
    - order: ['const pecas = [{ t: "Mapa", ano: 1890 }, { t: "Carta", ano: 1612 }];', 'const velhas = pecas.filter((p) => p.ano < 1700);', 'const titulos = velhas.map((p) => p.t);', 'console.log(titulos[0]);']
      r: 'Carta'
      p: 'Mostra o título da peça anterior a 1700.'
      e: 'Filtrar primeiro, transformar depois.'
    - tf: '\`sort()\` pode alterar a lista original.'
      a: true
      e: 'Por isso se copia antes: [...lista].sort().'

  gerar-html:
    - learn: 'HTML descreve a página'
      md: '\`<h1>\` é um título, \`<p>\` um parágrafo, \`<ul>\` uma lista e \`<img>\` uma imagem.'
      code: 'html("<h1>Coleção</h1><p>36 objetos</p>");'
    - match: { '<h1>': 'título principal', '<p>': 'parágrafo', '<li>': 'item de lista', 'alt': 'descrição da imagem' }
      p: 'Liga cada peça à sua função.'
    - build: 'Cria um parágrafo com o título da peça.'
      a: '<p>|\${peca.titulo}|</p>'
      x: ['peca.titulo', '<p/>']
      code: |-
        const peca = { titulo: "Mapa" };
        console.log(\`___\`);
      e: 'O valor entra com \${...}, dentro da etiqueta.'
    - out: |-
        const itens = ["a", "b"];
        console.log(itens.map((i) => \`<li>\${i}</li>\`).join(""));
      a: '<li>a</li><li>b</li>'
      x: ['<li>ab</li>', 'a,b', '<li>a</li>,<li>b</li>']
      e: 'join("") junta tudo sem vírgulas.'
    - q: 'Que texto alternativo ajuda mais quem não vê a imagem?'
      a: 'Retrato de mulher sentada, com um livro no colo'
      x: ['imagem', 'IMG_0042.jpg', 'Clica aqui']
      e: 'Descreve o que a imagem mostra e é relevante.'
    - fill: |-
        const t = "<b>";
        console.log(t.replaceAll("<", "___"));
      p: 'Escapa o sinal "menor que" para HTML.'
      a: '&lt;'
      x: ['&gt;', '&amp;', '(']
      r: '&lt;b>'
      e: 'lt vem de "less than", menor que.'
    - tf: 'Inserir texto de desconhecidos diretamente no HTML é seguro.'
      a: false
      e: 'Pode trazer código malicioso. Escapa sempre o texto.'

  visualizar-colecao:
    - learn: 'Contar para desenhar'
      md: 'Antes do gráfico, conta-se. \`?? 0\` usa zero quando a chave ainda não existe.'
      code: |-
        const c = {};
        for (const s of [18, 19, 18]) c[s] = (c[s] ?? 0) + 1;
        console.log(c[18]);
    - out: |-
        const c = {};
        for (const t of ["Mapa", "Foto", "Foto"]) c[t] = (c[t] ?? 0) + 1;
        console.log(c.Foto);
      a: '2'
      x: ['1', '3', 'undefined']
    - build: 'Desenha um gráfico de barras com título.'
      a: 'grafico.barras|(|contagem|,|"Peças por tipo"|)'
      x: ['console.log', '=']
      code: |-
        const contagem = { Mapa: 5, Foto: 5 };
        ___
      e: 'Primeiro os dados, depois o título.'
    - q: 'Porque convém escrever (n = 36) no título?'
      a: 'Mostra sobre quantos objetos assenta o gráfico'
      x: ['É obrigatório em JavaScript', 'Torna o gráfico maior', 'Indica o ano']
      e: 'Sem n, uma percentagem pode enganar.'
    - fill: |-
        const e = Object.___({ Mapa: 5, Foto: 2 });
        console.log(e[0][0]);
      p: 'Converte o objeto em pares [chave, valor].'
      a: 'entries'
      x: ['values', 'pairs', 'sort']
      r: 'Mapa'
      e: 'entries devolve pares; values só os valores.'
    - out: 'console.log(Math.round((2 / 5) * 100) + "%");'
      a: '40%'
      x: ['0.4%', '2.5%', '25%']
      e: '2 em 5 são 40%.'
    - tf: 'Agrupar por século ou por década pode mudar a história que o gráfico conta.'
      a: true
      e: 'Toda a visualização é um argumento.'
`,"/content/micro/06-texto-leitura-computacional.yaml":`course: texto-leitura-computacional
lessons:
  mineracao-texto:
    - learn: 'Do texto à contagem'
      md: 'Quatro passos: **tokenizar**, **normalizar**, **filtrar** palavras vazias e **contar**.'
    - order: ['Partir o texto em palavras', 'Passar a minúsculas', 'Retirar palavras vazias', 'Contar o que resta', 'Voltar a ler os contextos']
      text: true
      p: 'Ordena o processo.'
      e: 'A contagem dá pistas; a leitura confirma-as.'
    - out: |-
        import re
        print(re.findall(r"\\w+", "Casa, casa!".lower()))
      a: "['casa', 'casa']"
      x: ["['Casa', 'casa']", "['casa,', 'casa!']", '2']
      e: 'Minúsculas primeiro; a pontuação fica de fora.'
    - fill: |-
        from collections import ___
        c = Counter(["renda", "casa", "renda"])
        print(c["renda"])
      p: 'Importa a ferramenta de contagem.'
      a: 'Counter'
      x: ['Count', 'counter', 'dict']
      r: '2'
    - build: 'Fica só com as palavras que não são vazias.'
      a: '[|p|for p in|palavras|if|p not in vazias|]'
      x: ['p in vazias', 'print']
      code: |-
        vazias = {"de", "a"}
        palavras = ["preço", "de", "casa"]
        print(___)
      e: 'Primeiro o que guardas, depois o ciclo e por fim o filtro.'
    - q: 'A palavra mais frequente de um jornal é "ontem". O que nos diz?'
      a: 'Provavelmente só um tique do género jornalístico'
      x: ['Que o jornal fala do passado', 'Que o corpus está errado', 'Que é o tema principal']
      e: 'Frequência não é significado.'
    - tf: 'A lista de palavras vazias serve para qualquer investigação sem adaptações.'
      a: false
      e: '"Nós" pode ser vazia num estudo e central noutro.'

  processamento-linguagem-natural:
    - learn: 'A linha de montagem'
      md: 'O PLN trata o texto por etapas: frases, palavras, formas base, classes gramaticais e entidades.'
    - match: { 'Tokenização': 'dividir em palavras', 'Lematização': 'rendas → renda', 'Etiquetagem': 'subiu → verbo', 'Entidades': 'Braga → lugar' }
      p: 'Liga cada etapa ao exemplo.'
    - out: |-
        lemas = {"rendas": "renda", "subiu": "subir"}
        print([lemas.get(p, p) for p in ["rendas", "em", "Braga"]])
      a: "['renda', 'em', 'Braga']"
      x: ["['renda']", "['renda', None, None]", "['rendas', 'em', 'Braga']"]
      e: 'get devolve a própria palavra quando não há lema.'
    - learn: 'Precisão e cobertura'
      md: '**Precisão**: do que encontrei, quanto está certo? **Cobertura**: do que existe, quanto encontrei?'
    - q: 'Encontraste 10 nomes e 9 estão certos. A precisão é…'
      a: '90%'
      x: ['10%', '9%', 'Não se pode saber']
      e: '9 certos em 10 encontrados.'
    - q: 'Existem 20 nomes no texto e encontraste 9. A cobertura é…'
      a: '45%'
      x: ['90%', '9%', '55%']
      e: '9 em 20 são 45%.'
    - build: 'Verifica se a palavra começa por maiúscula.'
      a: 'palavra|[0]|.isupper()'
      x: ['.upper()', '[1]']
      code: |-
        palavra = "Braga"
        print(___)
      e: 'Olha para a primeira letra e pergunta se é maiúscula.'

  modelacao-topicos:
    - learn: 'O que é um tópico'
      md: 'Um **tópico** é uma lista de palavras que costumam aparecer juntas. O número de tópicos, *K*, és tu que o escolhes.'
    - order: ['Escolher o número de tópicos K', 'Atribuir cada palavra a um tópico ao acaso', 'Reatribuir as palavras muitas vezes', 'Ler as palavras de cada tópico', 'Dar um nome a cada tópico']
      text: true
      p: 'Ordena o processo.'
      e: 'O nome do tópico é a última decisão, e é humana.'
    - out: |-
        mistura = {"habitação": 0.7, "turismo": 0.2, "cultura": 0.1}
        print(max(mistura, key=mistura.get))
      a: 'habitação'
      x: ['0.7', 'turismo', 'cultura']
      e: 'max com key devolve a chave com o maior valor.'
    - q: 'Quem dá o nome "habitação" a um tópico?'
      a: 'A pessoa que investiga, depois de ler'
      x: ['O algoritmo', 'O dicionário', 'O autor do texto']
      e: 'O algoritmo só devolve palavras com pesos.'
    - fill: |-
        import random
        r = random.Random(___)
        print(r.randrange(100) == random.Random(7).randrange(100))
      p: 'Fixa a semente para repetir o mesmo resultado (True).'
      a: '7'
      x: ['1', '2', '3']
      r: 'True'
      e: 'A mesma semente dá sempre a mesma sequência.'
    - tf: 'Mudar o número de tópicos pode mudar a interpretação do corpus.'
      a: true
      e: 'Experimenta vários K e explica a tua escolha.'
    - match: { 'K': 'número de tópicos', 'Semente': 'torna o acaso repetível', 'Mistura': 'peso dos tópicos num texto', 'Peso': 'importância da palavra' }
      p: 'Liga cada termo ao significado.'

  analise-sentimentos:
    - learn: 'Um léxico com sinais'
      md: 'Cada palavra tem uma **polaridade**: +1 positiva, −1 negativa. A pontuação do texto é a soma.'
      code: |-
        lexico = {"bom": 1, "crise": -1}
        print(sum(lexico.get(p, 0) for p in ["bom", "ano"]))
    - out: |-
        lexico = {"bom": 1, "crise": -1}
        p = ["crise", "e", "crise", "bom"]
        print(sum(lexico.get(x, 0) for x in p))
      a: '-1'
      x: ['1', '0', '-2']
      e: '−1 −1 +1 = −1. O "e" vale zero.'
    - q: '"Excelente, mais um despejo." O léxico vai errar porque…'
      a: 'Não reconhece a ironia'
      x: ['A frase é curta', 'Tem uma vírgula', 'Despejo é positivo']
      e: '"Excelente" soma, mas o sentido é negativo.'
    - bug: |-
        lexico = {"bom": 1}
        for p in ["bom", "dia"]:
            print(lexico[p])
      line: 3
      fix: '    print(lexico.get(p, 0))'
      p: 'O programa falha na palavra "dia". Que linha corrigir?'
      e: 'Com get(p, 0), as palavras fora do léxico valem 0.'
    - build: 'Inverte o valor quando a palavra anterior é "não".'
      a: 'if|anterior|==|"não"|:'
      x: ['=', 'for']
      code: |-
        anterior, v = "não", 1
        ___
            v = -v
        print(v)
      e: 'Comparar usa dois sinais de igual.'
    - match: { 'Negação': 'não é bom', 'Ironia': 'que maravilha, outra greve', 'Domínio': 'crescimento de um tumor' }
      p: 'Liga cada problema ao exemplo.'
    - tf: 'O tom de um jornal mede o que a população sente.'
      a: false
      e: 'Mede o tom do jornal, segundo um léxico.'

  analise-conteudo-fiabilidade:
    - learn: 'Duas pessoas, o mesmo código?'
      md: 'A **fiabilidade** mede se pessoas diferentes codificam o mesmo excerto da mesma maneira.'
    - out: |-
        ana   = ["E", "S", "S", "I"]
        bruno = ["E", "S", "I", "I"]
        iguais = sum(a == b for a, b in zip(ana, bruno))
        print(iguais / len(ana))
      a: '0.75'
      x: ['0.25', '3', '1.0']
      e: 'Concordam em 3 de 4 excertos.'
    - fill: |-
        a = ["E", "S"]
        b = ["E", "I"]
        for x, y in ___(a, b):
            print(x, y)
      p: 'Percorre as duas listas em paralelo.'
      a: 'zip'
      x: ['len', 'sum', 'list']
      r: "E E\\nS I"
      e: 'zip junta os elementos aos pares, como um fecho.'
    - learn: 'Descontar o acaso'
      md: 'O **kappa de Cohen** retira a concordância que aconteceria por acaso: \`(po − pe) / (1 − pe)\`.'
    - type: |-
        po, pe = 0.8, 0.5
        print(round((po - pe) / (1 - ___), 1))
      p: 'Completa a fórmula do kappa.'
      a: ['pe', '0.5']
      r: '0.6'
      e: 'pe é a concordância esperada por acaso.'
    - match: { 'po': 'concordância observada', 'pe': 'concordância esperada', 'kappa 1': 'acordo perfeito', 'kappa 0': 'igual ao acaso' }
      p: 'Liga cada valor ao sentido.'
    - q: 'Há muitos desacordos entre "económico" e "social". O que fazes?'
      a: 'Clarifico as definições e volto a codificar'
      x: ['Escolho sempre a primeira pessoa', 'Apago esses excertos', 'Ignoro, é normal']
      e: 'O desacordo mostra onde o livro de códigos é ambíguo.'

  leitura-distante:
    - learn: 'Ver a floresta'
      md: 'A **leitura distante** procura padrões em muitos textos. Para comparar períodos, usa a frequência **por 1000 palavras**.'
    - out: |-
        ocorrencias = 12
        palavras = 4000
        print(ocorrencias / palavras * 1000)
      a: '3.0'
      x: ['0.003', '12', '333.3']
      e: '12 em 4000 é o mesmo que 3 em 1000.'
    - build: 'Descobre a década de um ano.'
      a: 'ano|//|10|*|10'
      x: ['%', '/']
      code: |-
        ano = 1987
        print(___)
      e: '1987 // 10 dá 198; vezes 10 dá 1980.'
    - q: 'Anos 80: 10 ocorrências em 2000 palavras. Anos 90: 15 em 6000. Onde é mais frequente?'
      a: 'Nos anos 80'
      x: ['Nos anos 90', 'É igual', 'Não se pode comparar']
      e: '5 por mil contra 2,5 por mil.'
    - fill: |-
        p = "turismo turista casa".split()
        print(sum(1 for x in p if x.___("turis")))
      p: 'Conta as palavras que começam por "turis".'
      a: 'startswith'
      x: ['endswith', 'lower', 'split']
      r: '2'
    - tf: 'Uma subida na curva pode dever-se apenas a novos jornais digitalizados.'
      a: true
      e: 'A curva fala do arquivo tanto como do mundo.'
    - match: { 'Leitura distante': 'padrões em muitos textos', 'Leitura aprofundada': 'atenção a um texto', 'Corpus': 'conjunto de textos', 'Frequência relativa': 'ocorrências por mil palavras' }
      p: 'Liga cada termo à definição.'

  leitura-aprofundada:
    - learn: 'A palavra no seu contexto'
      md: 'Uma **concordância** mostra cada ocorrência com as palavras à esquerda e à direita.'
      code: |-
        p = ["ficou", "o", "silêncio", "da", "casa"]
        i = p.index("silêncio")
        print(p[i-1:i+2])
    - out: |-
        p = ["a", "água", "subiu", "depressa"]
        print(p[1:3])
      a: "['água', 'subiu']"
      x: ["['a', 'água', 'subiu']", "['água', 'subiu', 'depressa']", 'água']
      e: 'Começa no índice 1 e para antes do 3.'
    - fill: |-
        p = ["a", "água", "subiu"]
        for i, x in ___(p):
            print(i, x)
      p: 'Percorre a lista com a posição de cada palavra.'
      a: 'enumerate'
      x: ['range', 'len', 'zip']
      r: "0 a\\n1 água\\n2 subiu"
      e: 'enumerate dá a posição e o valor.'
    - build: 'Mostra as duas palavras anteriores.'
      a: 'p|[|i - 2|:|i|]'
      x: ['i + 2', ',']
      code: |-
        p = ["só", "não", "levantou", "a", "voz"]
        i = 3
        print(___)
      e: 'Do início pretendido até i, sem o incluir.'
    - q: 'As frases ficam muito curtas numa cena. O que fazes com isso?'
      a: 'Volto à cena e leio o que o ritmo produz'
      x: ['Concluo que o autor tinha pressa', 'Corrijo o texto', 'Retiro as frases curtas']
      e: 'O número aponta; a interpretação faz-se a ler.'
    - tf: 'max(0, i - 5) evita índices negativos no início do texto.'
      a: true
      e: 'Sem isso, a janela podia começar no fim da lista.'

  hermeneutica-digital:
    - learn: 'O método também interpreta'
      md: 'Cada decisão de limpeza muda o que se vê. A **hermenêutica digital** torna essas decisões visíveis e discutíveis.'
    - out: |-
        p = ["renda", "rendas", "casa"]
        print([x[:5] for x in p])
      a: "['renda', 'renda', 'casa']"
      x: ["['renda', 'rendas', 'casa']", "['r', 'r', 'c']", "['rend', 'rend', 'casa']"]
      e: 'Cortar aos 5 carateres junta renda e rendas.'
    - q: 'Cortar aos 5 carateres também junta, sem querer…'
      a: '"partido" e "partilha"'
      x: ['"renda" e "aluguer"', '"casa" e "lar"', '"rio" e "mar"']
      e: 'Ambas passam a "parti", apesar de terem sentidos diferentes.'
    - q: 'O que regista um diário de decisões?'
      a: 'A escolha feita, a alternativa e o efeito observado'
      x: ['Só os resultados finais', 'As horas de trabalho', 'O nome dos ficheiros']
      e: 'É o que permite a outra pessoa discutir o teu percurso.'
    - fill: |-
        from collections import Counter
        a = Counter(["renda", "rendas"])
        b = Counter(x[:5] for x in ["renda", "rendas"])
        print(a["renda"] ___ b["renda"])
      p: 'Confirma que as duas contagens são diferentes (True).'
      a: '!='
      x: ['==', '>', '+']
      r: 'True'
      e: '1 numa pipeline, 2 na outra. Nenhuma é "a certa".'
    - match: { 'Corpus': 'que textos entram', 'Limpeza': 'o que se retira', 'Parâmetros': 'valores que escolhes', 'Leitura': 'o sentido que dás' }
      p: 'Liga cada etapa à decisão que implica.'
    - tf: 'Se duas pipelines dão resultados diferentes, uma tem de estar errada.'
      a: false
      e: 'Cada uma faz ver coisas diferentes.'
`,"/content/micro/07-imagem-reconhecimento.yaml":`course: imagem-reconhecimento
lessons:
  ocr:
    - learn: 'Uma imagem é uma grelha'
      md: 'Cada píxel é um número: **0** é preto, **255** é branco. O OCR compara essas grelhas com modelos de letras.'
    - order: ['Separar tinta de papel', 'Recortar cada letra', 'Comparar com os modelos', 'Escolher a letra mais parecida', 'Medir os erros']
      text: true
      p: 'Ordena os passos do OCR.'
      e: 'Medir a qualidade faz parte do trabalho.'
    - out: |-
        linha = [250, 30, 240, 10]
        print("".join("#" if v < 128 else "." for v in linha))
      a: '.#.#'
      x: ['#.#.', '####', '2']
      e: 'Os valores baixos são tinta.'
    - fill: |-
        v = 40
        print("tinta" if v ___ 128 else "papel")
      p: 'Um píxel escuro deve dar "tinta".'
      a: '<'
      x: ['>', '==', '>=']
      r: 'tinta'
      e: 'Escuro significa um valor baixo.'
    - q: 'Que mede a taxa CER?'
      a: 'A proporção de carateres errados'
      x: ['As páginas por minuto', 'O brilho da imagem', 'O número de letras']
      e: 'CER vem de "character error rate".'
    - match: { 'Binarizar': 'só preto e branco', 'Segmentar': 'recortar letras', 'Glifo': 'forma de uma letra', 'CER': 'taxa de erro' }
      p: 'Liga cada termo ao significado.'
    - tf: 'Se a pesquisa num jornal digitalizado não dá resultados, a palavra não está lá.'
      a: false
      e: 'O OCR pode tê-la lido mal.'

  htr:
    - learn: 'Ler letra manuscrita'
      md: 'O **HTR** aprende com páginas já transcritas por pessoas: o *ground truth*. A **distância de edição** conta quantas letras é preciso mudar.'
    - q: 'Quantas edições separam "villa" de "vila"?'
      a: '1'
      x: ['0', '2', '5']
      e: 'Basta eliminar um l.'
    - out: |-
        verdade = "Braga"
        erros = 1
        print(erros / len(verdade))
      a: '0.2'
      x: ['5.0', '0.1', '1']
      e: '1 erro em 5 carateres: 20%.'
    - match: { 'Inserção': 'faltava uma letra', 'Eliminação': 'sobrava uma letra', 'Substituição': 'letra trocada', 'WER': 'erro por palavra' }
      p: 'Liga cada termo ao que mede.'
    - build: 'Conta as posições com letras diferentes.'
      a: 'sum|(|a != b|for a, b in|zip(x, y)|)'
      x: ['a == b', 'len']
      code: |-
        x, y = "Rosa", "Rasa"
        print(___)
      e: 'Cada diferença vale 1 e sum soma-as.'
    - q: 'Edição diplomática: o manuscrito diz "Barcellos" e o modelo "Barcelos". É…'
      a: 'Um erro, porque a norma é conservar a grafia'
      x: ['Correto, porque é a forma atual', 'Irrelevante', 'Um erro do manuscrito']
      e: 'A avaliação depende da norma de transcrição.'
    - tf: 'Transcrições de treino publicadas permitem que outros reutilizem o modelo.'
      a: true
      e: 'O ground truth é trabalho científico e merece crédito.'

  visao-computacional:
    - learn: 'Descrever com números'
      md: 'Uma **característica** resume a imagem num número. Exemplo: o brilho de cima menos o de baixo.'
    - out: |-
        cima = [200, 220]
        baixo = [60, 80]
        media = lambda v: sum(v) / len(v)
        print(media(cima) - media(baixo))
      a: '140.0'
      x: ['210.0', '70.0', '-140.0']
      e: '210 menos 70.'
    - q: 'Céu claro em cima e terra escura em baixo sugerem…'
      a: 'Uma paisagem'
      x: ['Um retrato', 'Uma página de texto', 'Um mapa']
      e: 'É uma pista, não uma certeza.'
    - build: 'Classifica como paisagem se a diferença for maior do que 50.'
      a: '"paisagem"|if|ceu|>|50|else|"retrato"'
      x: ['<', 'for']
      code: |-
        ceu = 140
        print(___)
      e: 'Lê-se quase como em português.'
    - match: { 'Característica': 'número que descreve a imagem', 'Rótulo': 'resposta dada por uma pessoa', 'Treino': 'exemplos para afinar', 'Teste': 'exemplos novos' }
      p: 'Liga cada termo ao papel.'
    - q: 'Afinaste a regra com 16 fotografias e acertou em todas. Agora…'
      a: 'Testo com fotografias que a regra nunca viu'
      x: ['Publico: 100% é 100%', 'Junto mais regras', 'Retiro as difíceis']
      e: 'Acertar no que já se conhece prova pouco.'
    - tf: 'Classificar o género ou a etnia a partir do rosto levanta problemas éticos.'
      a: true
      e: 'E reproduz os enviesamentos dos dados de treino.'

  analise-imagem:
    - learn: 'Histograma e limiar'
      md: 'O **histograma** conta os píxeis de cada brilho. O bom **limiar** fica no vale entre a tinta e o papel.'
    - out: |-
        fila = [20, 240, 35, 250, 245]
        print(sum(v < 120 for v in fila))
      a: '2'
      x: ['3', '5', '55']
      e: 'Só 20 e 35 são tinta.'
    - fill: |-
        pagina = [[0, 255], [0, 0]]
        print([sum(v ___ 0 for v in fila) for fila in pagina])
      p: 'Conta os píxeis pretos de cada linha.'
      a: '=='
      x: ['!=', '>', '=']
      r: '[1, 2]'
      e: 'Este é o perfil de projeção da página.'
    - q: 'Num perfil horizontal, os picos indicam…'
      a: 'Linhas de texto'
      x: ['Margens', 'Manchas de humidade', 'O fim da página']
      e: 'Onde há texto há muitos píxeis de tinta.'
    - match: { 'Limiar baixo': 'perde tinta clara', 'Limiar alto': 'apanha manchas', 'Vale': 'melhor limiar', 'Pico': 'brilho muito comum' }
      p: 'Liga cada situação ao efeito.'
    - build: 'Agrupa o brilho em classes de 32.'
      a: 'v|//|32|*|32'
      x: ['/', '%']
      code: |-
        v = 100
        print(___)
      e: '100 // 32 dá 3; vezes 32 dá 96.'
    - tf: 'Numa página muito manchada, um limiar por zonas funciona melhor.'
      a: true
      e: 'Chama-se limiar adaptativo.'

  analise-cultural:
    - learn: 'Medir muitas obras'
      md: '**Brilho**, **saturação** e **matiz** permitem comparar centenas de pinturas num só gráfico.'
    - match: { 'Brilho': 'claro ou escuro', 'Saturação': 'intensidade da cor', 'Matiz': 'posição no círculo de cores' }
      p: 'Liga cada medida ao que descreve.'
    - out: |-
        obras = [{"ano": 1850, "b": 0.3}, {"ano": 1890, "b": 0.6}]
        print([o["b"] for o in obras if o["ano"] >= 1870])
      a: '[0.6]'
      x: ['[0.3]', '[0.3, 0.6]', '0.9']
      e: 'Só a obra de 1890 cumpre a condição.'
    - build: 'Desenha um gráfico de pontos com ano e brilho.'
      a: 'grafico_pontos|(|pontos|,|titulo="Brilho"|)'
      x: ['grafico_barras', 'print']
      code: |-
        from humancode import grafico_pontos
        pontos = [(1850, 0.3), (1890, 0.6)]
        ___
      e: 'Pontos servem para relacionar dois números.'
    - q: 'Cada ponto do gráfico representa…'
      a: 'Uma pintura'
      x: ['Um museu', 'Uma década', 'Uma cor']
      e: 'O conjunto inteiro fica visível de uma vez.'
    - tf: 'Se o brilho sobe nesta coleção, sobe em toda a pintura da época.'
      a: false
      e: 'A coleção mostra o que foi comprado e digitalizado.'
    - fill: |-
        b = [0.2, 0.4, 0.6]
        print(round(sum(b) / ___(b), 1))
      p: 'Calcula o brilho médio.'
      a: 'len'
      x: ['max', 'sum', 'min']
      r: '0.4'

  analise-multimodal:
    - learn: 'Texto, cor e figura'
      md: 'Um cartaz comunica por várias **modalidades** ao mesmo tempo. A **tabela cruzada** mostra como se combinam.'
    - out: |-
        from collections import Counter
        c = Counter([("greve", "vermelho"), ("festa", "azul"), ("greve", "vermelho")])
        print(c[("greve", "vermelho")])
      a: '2'
      x: ['1', '3', 'vermelho']
      e: 'A chave é o par: tema e cor.'
    - match: { 'Slogan': 'texto', 'Cor dominante': 'imagem', 'Rosto presente': 'figura humana', 'Ano': 'contexto' }
      p: 'Liga cada coluna à modalidade.'
    - q: 'Qual pergunta exige cruzar modalidades?'
      a: 'Os slogans de protesto usam mais vermelho?'
      x: ['Quantos cartazes há?', 'Qual é o slogan mais longo?', 'De que ano é o cartaz?']
      e: 'Junta o tema do texto com a cor da imagem.'
    - build: 'Conta os cartazes com rosto.'
      a: 'sum|(|int(c["rosto"])|for c in|cartazes|)'
      x: ['len', '=']
      code: |-
        cartazes = [{"rosto": "1"}, {"rosto": "0"}, {"rosto": "1"}]
        print(___)
      e: 'Os 0 e 1 vêm como texto: converte e soma.'
    - fill: |-
        com, total = 12, 40
        print(f"{com / total:.0___}")
      p: 'Mostra 30%.'
      a: '%'
      x: ['f', 'd', 'e']
      r: '30%'
      e: ':.0% multiplica por 100 e junta o símbolo.'
    - tf: 'Decidir qual é a "cor dominante" exige um critério explícito.'
      a: true
      e: 'Codificar imagens também é interpretar.'
`,"/content/micro/08-historia-quantitativa-modelacao.yaml":`course: historia-quantitativa-modelacao
lessons:
  historia-quantitativa:
    - learn: 'Da fonte à série'
      md: 'Registos ano a ano formam uma **série**. O **saldo natural** são os batismos menos os óbitos.'
    - out: |-
        batismos, obitos = 80, 95
        print(batismos - obitos)
      a: '-15'
      x: ['15', '175', '80 - 95']
      e: 'Morreram mais pessoas do que nasceram.'
    - build: 'Assinala uma crise: óbitos acima de 1,5 vezes a média.'
      a: 'obitos|>|1.5|*|media'
      x: ['<', '1,5']
      code: |-
        obitos, media = 180, 100
        print(___)
      e: 'Em Python o separador decimal é o ponto.'
    - out: |-
        anos = [1800, 1801, 1802, 1803]
        print(anos[-2:])
      a: '[1802, 1803]'
      x: ['[1800, 1801]', '1802', '[1803, 1802]']
      e: 'Índices negativos contam a partir do fim.'
    - match: { 'Batismos': 'nascimentos (quase)', 'Óbitos': 'mortes registadas', 'Saldo negativo': 'mais mortes do que nascimentos', 'Lacuna': 'registo perdido' }
      p: 'Liga cada termo ao que indica.'
    - q: 'Porque é que batismos não são o mesmo que nascimentos?'
      a: 'Crianças que morriam antes do batismo não aparecem'
      x: ['Os batismos eram secretos', 'Havia batismos a mais', 'São exatamente o mesmo']
      e: 'A fonte regista um ato religioso, não um facto demográfico.'
    - tf: 'Uma queda brusca na série pode ser só um livro perdido.'
      a: true
      e: 'Verifica a fonte antes de explicar o passado.'

  analise-estatistica:
    - learn: 'Duas variáveis juntas'
      md: 'A **correlação** vai de −1 a 1. Perto de 1 sobem juntas; perto de −1 uma sobe e a outra desce.'
    - out: |-
        import statistics as st
        print(round(st.correlation([1, 2, 3], [10, 20, 30]), 1))
      a: '1.0'
      x: ['0.0', '-1.0', '20']
      e: 'Sobem juntas, em linha reta.'
    - match: { 'r = 0,9': 'sobem quase sempre juntas', 'r = −0,9': 'uma sobe, a outra desce', 'r = 0': 'sem relação linear' }
      p: 'Liga cada valor à leitura.'
    - fill: |-
        import statistics as st
        print(st.___([3, 5, 100]))
      p: 'Calcula o valor central, resistente a extremos.'
      a: 'median'
      x: ['mean', 'mode', 'stdev']
      r: '5'
    - learn: 'A reta que melhor se ajusta'
      md: 'A **regressão linear** diz quanto muda y, em média, quando x aumenta uma unidade: o **declive**.'
    - q: 'Declive de 0,02 óbitos por real. Mais 100 réis correspondem, em média, a…'
      a: 'Mais 2 óbitos'
      x: ['Mais 0,02 óbitos', 'Mais 100 óbitos', 'Menos 2 óbitos']
      e: '0,02 vezes 100.'
    - tf: 'O preço do trigo e os óbitos sobem juntos, logo o preço causa as mortes.'
      a: false
      e: 'Uma má colheita ou uma guerra pode causar as duas coisas.'

  series-temporais:
    - learn: 'Três camadas'
      md: 'Uma série tem **tendência** (o longo prazo), **sazonalidade** (repete-se todos os anos) e **resíduos** (o inesperado).'
    - match: { 'Tendência': 'direção ao longo dos anos', 'Sazonalidade': 'repete-se todos os invernos', 'Resíduo': 'acontecimento invulgar', 'Média móvel': 'alisa a curva' }
      p: 'Liga cada termo ao significado.'
    - out: |-
        v = [10, 20, 30]
        print(sum(v) / 3)
      a: '20.0'
      x: ['60', '30.0', '10.0']
      e: 'A média móvel é isto, repetido ao longo da série.'
    - build: 'Seleciona os últimos 12 valores até à posição i.'
      a: 'valores|[|i - 11|:|i + 1|]'
      x: ['i + 12', ',']
      code: |-
        valores = list(range(20))
        i = 15
        print(len(___))
      e: 'O fim não é incluído, por isso soma-se 1.'
    - q: 'Queres ver a tendência sem os picos de inverno. Usas…'
      a: 'Uma média móvel de 12 meses'
      x: ['Só os meses de janeiro', 'O valor máximo', 'A soma de tudo']
      e: 'Doze meses cobrem um ciclo completo.'
    - q: 'Num só mês os óbitos são o triplo do esperado. Isto é…'
      a: 'Um resíduo grande: procura um acontecimento'
      x: ['Sazonalidade', 'Tendência', 'Um erro, apaga-se']
      e: 'Pode ser uma epidemia, um naufrágio ou um erro de registo.'
    - out: |-
        mes = 13
        print((mes - 1) % 12 + 1)
      a: '1'
      x: ['13', '12', '0']
      e: 'O mês 13 volta a ser janeiro: % dá o resto da divisão.'

  modelacao-computacional:
    - learn: 'Um mundo em miniatura'
      md: 'No modelo **SIR**, cada pessoa é **S**uscetível, **I**nfetada ou **R**ecuperada. Regras simples fazem a epidemia avançar.'
    - match: { 'S': 'ainda pode adoecer', 'I': 'está infetado', 'R': 'recuperou', 'β': 'taxa de contágio' }
      p: 'Liga cada letra ao que representa.'
    - out: |-
        I, gamma = 100, 0.1
        print(gamma * I)
      a: '10.0'
      x: ['100.1', '1000', '0.1']
      e: 'Neste dia recuperam 10 pessoas.'
    - order: ['S, I = 990, 10', 'novos = 0.3 * S * I / 1000', 'I = I + novos', 'print(round(I, 1))']
      r: '13.0'
      p: 'Calcula os infetados do dia seguinte.'
      e: 'Primeiro o estado inicial, depois os novos casos, depois a atualização.'
    - q: 'Se cada pessoa recupera em média ao fim de 5 dias, γ vale…'
      a: '0,2'
      x: ['5', '0,5', '0,05']
      e: 'γ é 1 a dividir pela duração.'
    - build: 'Repete o cálculo durante 160 dias.'
      a: 'for|dia|in|range|(160)|:'
      x: ['while', 'len']
      code: |-
        n = 0
        ___
            n = n + 1
        print(n)
      e: 'range(160) gera os números de 0 a 159.'
    - tf: 'Um modelo que imita bem a curva prova que foi assim que aconteceu.'
      a: false
      e: 'Mostra que é compatível. Outros modelos também podem ser.'

  modelacao-agentes:
    - learn: 'Regras pequenas, padrões grandes'
      md: 'Cada **agente** decide só com o que vê à sua volta. O padrão coletivo **emerge**, sem ninguém o planear.'
    - order: ['Colocar os agentes na grelha', 'Cada agente observa os vizinhos', 'Os insatisfeitos mudam de casa', 'Repetir até estabilizar', 'Medir o padrão final']
      text: true
      p: 'Ordena a simulação de Schelling.'
      e: 'Observar, decidir, mudar, repetir.'
    - out: |-
        vizinhos = ["A", "A", "B", "A"]
        print(vizinhos.count("A") / len(vizinhos))
      a: '0.75'
      x: ['3', '0.25', '1.0']
      e: '3 de 4 vizinhos são do mesmo grupo.'
    - fill: |-
        semelhantes, limiar = 0.2, 1 / 3
        print("muda" if semelhantes ___ limiar else "fica")
      p: 'O agente muda quando tem poucos vizinhos semelhantes.'
      a: '<'
      x: ['>', '==', '>=']
      r: 'muda'
    - match: { 'Agente': 'quem decide', 'Limiar': 'mínimo aceitável', 'Vizinhança': 'o que o agente vê', 'Emergência': 'padrão sem plano' }
      p: 'Liga cada termo ao significado.'
    - q: 'Cada família tolera ser minoria até um terço. O resultado costuma ser…'
      a: 'Muito mais segregação do que alguém queria'
      x: ['Mistura perfeita', 'Nenhuma mudança', 'Uma só família por rua']
      e: 'É a grande surpresa do modelo de Schelling.'
    - tf: 'O modelo prova que a segregação real se deve só a preferências.'
      a: false
      e: 'Leis, preços e discriminação ficam fora do modelo.'

  aprendizagem-automatica:
    - learn: 'Aprender com exemplos'
      md: 'O modelo aprende com exemplos **rotulados** (treino) e avalia-se com exemplos **novos** (teste).'
    - build: 'Guarda os artigos com número par para o treino.'
      a: '[|i|for i in|ids|if|i % 2 == 0|]'
      x: ['i % 2 == 1', '/']
      code: |-
        ids = [1, 2, 3, 4]
        print(___)
      e: 'O resto da divisão por 2 é zero nos pares.'
    - out: |-
        real = ["a", "b", "a", "a"]
        prev = ["a", "b", "b", "a"]
        print(sum(r == p for r, p in zip(real, prev)) / 4)
      a: '0.75'
      x: ['0.25', '3', '1.0']
      e: 'Acertou 3 em 4: é a exatidão.'
    - match: { 'Treino': 'exemplos para aprender', 'Teste': 'exemplos nunca vistos', 'Exatidão': 'proporção de acertos', 'Matriz de confusão': 'que temas se trocam' }
      p: 'Liga cada termo ao significado.'
    - q: '90% dos artigos são de política. Um modelo que diz sempre "política" tem…'
      a: '90% de exatidão, e não aprendeu nada'
      x: ['0% de exatidão', '50% de exatidão', 'Um resultado excelente']
      e: 'Compara sempre com esta linha de base.'
    - tf: 'O modelo pode aprender os preconceitos de quem rotulou os dados.'
      a: true
      e: 'Documenta quem rotulou e com que critérios.'
    - q: 'Acerta 99% no treino e 60% no teste. O que se passa?'
      a: 'Decorou os exemplos em vez de generalizar'
      x: ['O teste está errado', 'É um bom modelo', 'Faltam categorias']
      e: 'Chama-se sobreajuste (overfitting).'

  aprendizagem-profunda:
    - learn: 'Um neurónio'
      md: 'Multiplica cada entrada por um **peso**, soma tudo com um **viés** e passa o resultado por uma função de ativação.'
    - out: |-
        x = [1, 2]
        w = [3, 4]
        print(sum(a * b for a, b in zip(x, w)))
      a: '11'
      x: ['10', '24', '[3, 8]']
      e: '1×3 + 2×4 = 11.'
    - match: { 'Peso': 'importância da entrada', 'Viés': 'ajuste de base', 'Sigmoide': 'valor entre 0 e 1', 'Camada': 'grupo de neurónios' }
      p: 'Liga cada termo ao papel.'
    - fill: |-
        import math
        sig = lambda z: 1 / (1 + math.exp(-z))
        print(sig(___))
      p: 'Que entrada dá exatamente 0.5?'
      a: '0'
      x: ['1', '0.5', '-1']
      r: '0.5'
      e: 'Zero fica no meio da sigmoide.'
    - order: ['Calcular a saída da rede', 'Medir o erro', 'Ajustar os pesos um pouco', 'Repetir muitas vezes']
      text: true
      p: 'Ordena o ciclo de treino.'
      e: 'Treinar é corrigir pesos, passo a passo.'
    - q: 'A rede tem milhões de pesos. O maior problema para a investigação é…'
      a: 'Ser difícil explicar porque decidiu assim'
      x: ['Ocupar um ecrã grande', 'Só funcionar com texto', 'Não usar matemática']
      e: 'Por isso se avalia e documenta com cuidado redobrado.'
    - tf: 'Numa rede profunda, as características são aprendidas a partir dos dados.'
      a: true
      e: 'Na visão clássica, és tu que as escolhes.'
`,"/content/micro/09-redes-visualizacao.yaml":`course: redes-visualizacao
lessons:
  analise-redes:
    - learn: 'Nós e arestas'
      md: 'Pessoas são **nós**, cartas são **arestas**. O **grau** de uma pessoa é o número de ligações que tem.'
    - match: { 'Grau de saída': 'a quantos escreve', 'Grau de entrada': 'de quantos recebe', 'Peso': 'quantas cartas', 'Densidade': 'ligações existentes ÷ possíveis' }
      p: 'Liga cada medida ao significado.'
    - out: |-
        cartas = [("Ana", "Rui"), ("Ana", "Eva"), ("Rui", "Ana")]
        print(sum(o == "Ana" for o, d in cartas))
      a: '2'
      x: ['3', '1', 'Ana']
      e: 'Ana aparece duas vezes como origem.'
    - q: 'Numa rede dirigida com 5 pessoas, quantas ligações são possíveis?'
      a: '20'
      x: ['5', '10', '25']
      e: 'n × (n − 1): cada uma das 5 pode escrever às outras 4.'
    - build: 'Calcula a densidade de uma rede dirigida.'
      a: 'm|/|(|n * (n - 1)|)'
      x: ['*', 'n * n']
      code: |-
        n, m = 5, 10
        print(___)
      e: 'Ligações existentes a dividir pelas possíveis.'
    - bug: |-
        cartas = [("Ana", "Rui", 3)]
        for origem, destino in cartas:
            print(origem, destino)
      line: 2
      fix: 'for origem, destino, n in cartas:'
      e: 'Cada aresta tem três valores, por isso são precisos três nomes.'
    - tf: 'Uma pessoa com poucas ligações no arquivo escrevia pouco.'
      a: false
      e: 'As cartas dessa pessoa podem não ter sido conservadas.'

  analise-redes-sociais:
    - learn: 'Quem faz a ponte?'
      md: 'A **intermediação** mede quantos caminhos entre outras pessoas passam por alguém. É a medida dos mediadores.'
    - out: |-
        a = {"Clube", "Coro"}
        b = {"Coro", "Jornal"}
        print(a & b)
      a: "{'Coro'}"
      x: ["{'Clube', 'Coro', 'Jornal'}", "{'Clube'}", '1']
      e: '& devolve o que os dois conjuntos têm em comum.'
    - build: 'Verifica se duas pessoas partilham uma associação.'
      a: 'len|(|a|&|b|)|>|0'
      x: ['+', '|']
      code: |-
        a, b = {"Coro"}, {"Coro", "Jornal"}
        print(___)
      e: 'Se a interseção tem elementos, há um laço.'
    - match: { 'Afiliação': 'pessoa pertence a associação', 'Projeção': 'pessoa ligada a pessoa', 'Intermediação': 'fazer a ponte', 'Comunidade': 'grupo muito ligado' }
      p: 'Liga cada termo ao significado.'
    - q: 'Uma pessoa tem 2 contactos, mas liga dois grupos separados. Tem…'
      a: 'Grau baixo e intermediação alta'
      x: ['Grau alto e intermediação baixa', 'Tudo baixo', 'Tudo alto']
      e: 'Poucos contactos, mas insubstituíveis.'
    - out: |-
        from itertools import combinations
        print(len(list(combinations(["Ana", "Rui", "Eva"], 2))))
      a: '3'
      x: ['6', '2', '9']
      e: 'Ana–Rui, Ana–Eva e Rui–Eva.'
    - tf: 'Publicar uma rede de pessoas vivas com nomes pode expô-las.'
      a: true
      e: 'Anonimiza, agrega e pede consentimento.'

  visualizacao-dados:
    - learn: 'Primeiro a pergunta'
      md: 'O gráfico escolhe-se pela **pergunta**: comparar, evoluir, relacionar ou localizar.'
    - match: { 'Comparar categorias': 'barras', 'Evolução no tempo': 'linhas', 'Relação entre dois números': 'pontos', 'Lugares': 'mapa' }
      p: 'Liga a pergunta ao gráfico.'
    - out: |-
        d = {"A": 5, "B": 12, "C": 8}
        print(sorted(d.values(), reverse=True))
      a: '[12, 8, 5]'
      x: ['[5, 8, 12]', "['B', 'C', 'A']", '[5, 12, 8]']
      e: 'reverse=True ordena do maior para o menor.'
    - q: 'Um gráfico de barras começa em 40%. O problema é…'
      a: 'As diferenças parecem maiores do que são'
      x: ['As barras ficam estreitas', 'Faltam cores', 'Não há problema']
      e: 'O olho compara comprimentos.'
    - build: 'Converte as contagens em percentagens.'
      a: '{|k: v / n * 100|for k, v in|c.items()|}'
      x: ['c.keys()', '[']
      code: |-
        c, n = {"Arrenda": 30, "Própria": 30}, 60
        print(___)
      e: 'items() dá a categoria e o valor.'
    - q: 'Que título informa melhor?'
      a: 'Quem arrenda está menos satisfeito (n = 60)'
      x: ['Gráfico 1', 'Dados do inquérito', 'Satisfação!!!']
      e: 'Diz a conclusão e a base.'
    - tf: 'Doze fatias numa pizza leem-se tão bem como doze barras.'
      a: false
      e: 'Comparar ângulos é difícil; comparar barras é fácil.'

  visualizacao-informacao:
    - learn: 'Mostrar uma estrutura'
      md: 'Um arquivo é uma **hierarquia**: fundo, secção, série, documento. O código de referência já a contém.'
      code: |-
        codigo = "PT/CMS/A/01"
        print(codigo.count("/"))
    - order: ['Visão geral', 'Zoom e filtro', 'Detalhe a pedido']
      text: true
      p: 'Ordena o mantra de Shneiderman.'
      e: 'Primeiro o todo, no fim o documento.'
    - out: 'print("PT/CMS/A/01".split("/")[-1])'
      a: '01'
      x: ['PT', 'A', 'PT/CMS/A']
      e: 'O índice −1 é o último elemento.'
    - order: ['Fundo', 'Secção', 'Série', 'Documento']
      text: true
      p: 'Do geral para o particular.'
      e: 'Cada nível herda o contexto do anterior.'
    - build: 'Recua o título conforme o nível.'
      a: '"  "|*|nivel|+|titulo'
      x: ['/', ',']
      code: |-
        nivel, titulo = 2, "Cartas"
        print(___)
      e: 'Multiplicar um texto repete-o.'
    - q: 'Um treemap mostra bem…'
      a: 'Partes de um todo organizadas em hierarquia'
      x: ['A evolução no tempo', 'A distância entre cidades', 'Uma correlação']
      e: 'A área de cada bloco é proporcional ao valor.'
    - tf: 'Numa interface de arquivo, convém abrir logo com a lista de todos os documentos.'
      a: false
      e: 'Começa pela estrutura e deixa filtrar.'
`,"/content/micro/10-humanidades-espaciais.yaml":`course: humanidades-espaciais
lessons:
  humanidades-espaciais:
    - learn: 'Lugares com coordenadas'
      md: 'Um **gazetteer** é uma lista de lugares com **latitude** (norte–sul) e **longitude** (este–oeste).'
    - match: { 'Latitude': 'eixo vertical', 'Longitude': 'eixo horizontal', 'Gazetteer': 'lista de lugares', 'Greenwich': 'longitude zero' }
      p: 'Liga cada termo ao significado.'
    - q: 'Braga: 41,55 e −8,42. Qual é a longitude?'
      a: '−8,42'
      x: ['41,55', '8,42', '−41,55']
      e: 'Negativa, porque fica a oeste de Greenwich.'
    - out: |-
        l = {"Braga": 41.55, "Faro": 37.02}
        print(max(l, key=l.get))
      a: 'Braga'
      x: ['Faro', '41.55', '37.02']
      e: 'Maior latitude: mais a norte.'
    - build: 'Cria um ponto para o mapa: longitude primeiro.'
      a: '(|lon|,|lat|,|nome|)'
      x: ['=', 'mapa']
      code: |-
        lat, lon, nome = 41.55, -8.42, "Braga"
        print(___)
      e: 'O eixo horizontal vem primeiro.'
    - bug: |-
        l = {"nome": "Braga", "latitude": "41.55"}
        print(l["nome"])
        print(l["latitude"] + 1)
      line: 3
      fix: 'print(float(l["latitude"]) + 1)'
      e: 'A latitude veio do CSV como texto: é preciso convertê-la.'
    - tf: 'Um ponto no mapa conta tudo sobre um lugar histórico.'
      a: false
      e: 'Esconde nomes antigos, fronteiras e a experiência de quem lá viveu.'

  sig-historico:
    - learn: 'Camadas que se sobrepõem'
      md: 'Um **SIG** sobrepõe camadas de informação. A **junção** liga-as por algo em comum, como o nome do lugar.'
    - match: { 'Camada': 'um tipo de informação', 'Junção': 'ligar por um campo comum', 'Recorte temporal': 'só o que existia nessa data', 'Taxa': 'casos por mil habitantes' }
      p: 'Liga cada termo ao significado.'
    - out: |-
        casos, populacao = 50, 2000
        print(casos / populacao * 1000)
      a: '25.0'
      x: ['40.0', '0.025', '50']
      e: '50 em 2000 são 25 por mil.'
    - q: 'Vila A: 100 casos em 10 000 pessoas. Vila B: 30 em 1000. Onde foi mais intensa?'
      a: 'Na vila B'
      x: ['Na vila A', 'Igual nas duas', 'Não se pode saber']
      e: '30 por mil contra 10 por mil.'
    - build: 'Fica com os lugares fundados até ao século XVI.'
      a: '[|l|for l in lugares|if|l["seculo"]|<=|16|]'
      x: ['>=', '=']
      code: |-
        lugares = [{"seculo": 12}, {"seculo": 18}]
        print(___)
      e: 'O recorte temporal é um filtro.'
    - fill: |-
        lugares = {"Porto": "sé"}
        epidemia = [{"lugar": "Porto", "casos": 80}]
        for e in epidemia:
            print(e["casos"], lugares[e["___"]])
      p: 'Junta as duas camadas pelo nome do lugar.'
      a: 'lugar'
      x: ['casos', 'Porto', 'nome']
      r: '80 sé'
    - tf: 'Um SIG histórico deve registar a incerteza das datas e das localizações.'
      a: true
      e: 'Um ponto exato pode esconder uma suposição.'

  analise-espacial:
    - learn: 'Medir na esfera'
      md: 'A Terra é redonda: a fórmula de **haversine** calcula a distância entre duas coordenadas em quilómetros.'
    - q: 'Porque não basta subtrair as longitudes?'
      a: 'Um grau não vale os mesmos quilómetros em todo o lado'
      x: ['As longitudes são sempre negativas', 'Os mapas são planos', 'O Python não deixa']
      e: 'Os meridianos aproximam-se junto aos polos.'
    - out: |-
        d = {"Braga": 47, "Aveiro": 62, "Lisboa": 274}
        print([k for k, v in d.items() if v < 100])
      a: "['Braga', 'Aveiro']"
      x: ["['Lisboa']", '[47, 62]', '2']
      e: 'São os lugares a menos de 100 km.'
    - fill: |-
        d = {"Braga": 47, "Lisboa": 274}
        print(___(d, key=d.get))
      p: 'Encontra o lugar mais próximo.'
      a: 'min'
      x: ['max', 'len', 'sum']
      r: 'Braga'
    - q: 'Quanto mais longe do porto, menos casos. A correlação é…'
      a: 'Negativa'
      x: ['Positiva', 'Nula', 'Infinita']
      e: 'Uma sobe, a outra desce.'
    - match: { 'Rio navegável': 'aproxima lugares', 'Serra': 'afasta lugares', 'Haversine': 'distância na esfera', 'Difusão': 'propagação a partir de um foco' }
      p: 'Liga cada termo ao efeito ou significado.'
    - tf: 'Em 1599, a distância em linha reta media bem o tempo de viagem.'
      a: false
      e: 'Contavam os rios, as estradas e as serras.'

  georreferenciacao:
    - learn: 'Do píxel à coordenada'
      md: 'Escolhem-se **pontos de controlo**: lugares que se reconhecem no mapa antigo e no atual. Com eles calcula-se a transformação.'
    - order: ['Digitalizar o mapa', 'Escolher pontos de controlo', 'Calcular a transformação', 'Medir o erro', 'Localizar os outros lugares']
      text: true
      p: 'Ordena o processo.'
      e: 'Medir o erro vem antes de usar o resultado.'
    - q: 'Quantos pontos exige, no mínimo, uma transformação afim?'
      a: '3'
      x: ['1', '2', '10']
      e: 'Com mais pontos podes medir o erro.'
    - out: |-
        a, b, c = 0.01, 0, -9
        px, py = 50, 80
        print(a * px + b * py + c)
      a: '-8.5'
      x: ['-9', '0.5', '-8.2']
      e: '0,01 × 50 dá 0,5; menos 9 dá −8,5.'
    - match: { 'Escala': 'aumentar ou reduzir', 'Rotação': 'rodar o mapa', 'Translação': 'deslocar', 'Resíduo': 'erro num ponto' }
      p: 'Liga cada termo ao que faz.'
    - q: 'Que conjunto de pontos é melhor?'
      a: 'Espalhados por todo o mapa'
      x: ['Todos junto à capital', 'Todos na costa', 'Todos no mesmo rio']
      e: 'Assim o erro fica controlado em todo o mapa.'
    - tf: 'Um mapa antigo com deformações é apenas um mapa mal feito.'
      a: false
      e: 'Pode mostrar prioridades, poder ou outra ideia de espaço.'

  cartografia-digital:
    - learn: 'Pontos em JavaScript'
      md: 'Cada ponto é uma lista: longitude, latitude, nome e grupo. \`Number()\` converte o texto do CSV em número.'
      code: |-
        const p = [[-8.42, 41.55, "Braga", "sé"]];
        grafico.mapa(p, "Lugares");
    - out: 'console.log(Number("41.5") + 1);'
      a: '42.5'
      x: ['41.51', '41.5', 'NaN']
      e: 'Depois de convertido, soma-se como número.'
    - build: 'Fica só com os mosteiros.'
      a: 'lugares|.filter|(|(l) => l.tipo === "mosteiro"|)'
      x: ['.map', '.join']
      code: |-
        const lugares = [{ tipo: "mosteiro" }, { tipo: "castelo" }];
        console.log(___);
      e: 'filter devolve só os que cumprem a condição.'
    - match: { 'Seleção': 'o que mostrar', 'Simbologia': 'como o mostrar', 'Legenda': 'como ler os símbolos', 'Escala': 'quanto terreno cabe' }
      p: 'Liga cada escolha à pergunta.'
    - q: 'Como distinguir categorias sem depender só da cor?'
      a: 'Usar também formas diferentes e etiquetas'
      x: ['Usar mais tons de verde', 'Aumentar o mapa', 'Retirar a legenda']
      e: 'Nem toda a gente distingue as mesmas cores.'
    - fill: |-
        const l = { nome: "Arouca" };
        console.log(\`<h3>\${l.___}</h3>\`);
      p: 'Mostra o nome do lugar na ficha.'
      a: 'nome'
      x: ['tipo', 'l', 'length']
      r: '<h3>Arouca</h3>'
    - tf: 'Uma tabela com os mesmos dados torna o mapa mais acessível.'
      a: true
      e: 'Ajuda quem usa leitor de ecrã e quem quer valores exatos.'
`,"/content/micro/11-edicao-conhecimento.yaml":`course: edicao-conhecimento
lessons:
  edicao-critica-digital:
    - learn: 'Comparar testemunhos'
      md: 'O mesmo texto pode existir em várias versões: os **testemunhos**. A **colação** compara-os palavra a palavra.'
    - match: { 'Testemunho': 'uma versão do texto', 'Colação': 'comparação', 'Variante': 'lugar onde diferem', 'Aparato': 'registo das diferenças' }
      p: 'Liga cada termo ao significado.'
    - out: |-
        a = "a casa velha".split()
        b = "a casa antiga".split()
        print([(x, y) for x, y in zip(a, b) if x != y])
      a: "[('velha', 'antiga')]"
      x: ["[('casa', 'casa')]", '1', "['velha', 'antiga']"]
      e: 'Só a terceira palavra é diferente.'
    - q: '"villa" e "vila" são uma variante…'
      a: 'Gráfica: muda só a grafia'
      x: ['Substantiva: muda o sentido', 'Que não existe', 'De autor']
      e: 'O sentido mantém-se.'
    - q: '"amava" e "ama" são uma variante…'
      a: 'Substantiva: muda o sentido'
      x: ['Gráfica: muda só a grafia', 'Irrelevante', 'De pontuação']
      e: 'O tempo verbal altera o que se conta.'
    - build: 'Compara as duas versões com o difflib.'
      a: 'SequenceMatcher|(|a=a|,|b=b|)'
      x: ['compare', '==']
      code: |-
        from difflib import SequenceMatcher
        a, b = ["a", "casa"], ["a", "casa"]
        print(___.ratio())
      e: 'ratio() dá 1.0 quando são iguais.'
    - tf: 'Uma edição digital pode mostrar o texto crítico e todos os testemunhos.'
      a: true
      e: 'Assim o leitor pode verificar as escolhas do editor.'

  codificacao-tei:
    - learn: 'Personagens com identidade'
      md: 'Declara-se cada pessoa uma vez, com \`xml:id\`. No texto, \`ref="#id"\` aponta para ela.'
      code: '<persName ref="#mluz">Maria da Luz</persName>'
    - fill: '<persName ref="___mluz">a senhora</persName>'
      p: 'Aponta para a pessoa com o identificador mluz.'
      a: '#'
      x: ['@', '$', '&amp;']
      check: false
      e: 'O cardinal significa "neste documento, o elemento com este id".'
    - match: { '<div>': 'capítulo ou secção', '<head>': 'título', '<said>': 'discurso direto', '<person>': 'ficha da personagem' }
      p: 'Liga cada elemento ao que marca.'
    - build: 'Marca uma fala do bombeiro.'
      a: '<said who="#bombeiro">|Venha, senhora.|</said>'
      x: ['</head>', '<p/>']
      e: 'who indica quem fala.'
    - bug: |-
        <div type="conto">
          <head>A Cheia</head>
          <p>A água subiu.<p>
        </div>
      line: 3
      fix: '  <p>A água subiu.</p>'
      e: 'Falta a barra na etiqueta que fecha o parágrafo.'
    - q: 'O texto diz "a senhora", "Maria" e "ela". Como contas as menções à mesma pessoa?'
      a: 'Dou o mesmo ref às três'
      x: ['Substituo tudo por Maria', 'Conto só "Maria"', 'Não é possível']
      e: 'O texto mantém-se e a identidade fica registada.'
    - tf: 'Duas pessoas podem marcar o mesmo texto de formas diferentes e ambas defensáveis.'
      a: true
      e: 'Marcar é interpretar: documenta as tuas normas.'

  representacao-conhecimento:
    - learn: 'Afirmações em três partes'
      md: 'Um **triplo** diz uma coisa: **sujeito**, **predicado**, **objeto**. "Amélia · nasceu em · Braga".'
    - build: 'Escreve o triplo: a Carta42 foi enviada por Amélia.'
      a: '(|"Carta42"|,|"remetente"|,|"Amelia"|)'
      x: ['=', '"destinatario"']
      e: 'Sujeito, predicado, objeto.'
    - match: { 'Sujeito': 'de quem se fala', 'Predicado': 'a relação', 'Objeto': 'o valor ou outra coisa', 'Proveniência': 'quem o afirma' }
      p: 'Liga cada parte ao papel.'
    - out: |-
        t = [("Rosa", "nasceuEm", "Lisboa"), ("Rosa", "profissao", "Escritora")]
        print([o for s, p, o in t if p == "nasceuEm"])
      a: "['Lisboa']"
      x: ["['Escritora']", "['Rosa']", "['Lisboa', 'Escritora']"]
      e: 'Filtra-se pelo predicado e guarda-se o objeto.'
    - q: 'Descobres que Rosa falava francês. Num conjunto de triplos…'
      a: 'Acrescentas uma linha'
      x: ['Crias uma coluna em todas as fichas', 'Recomeças o modelo', 'Não podes registar']
      e: 'É a grande flexibilidade dos triplos.'
    - fill: |-
        t = [("C1", "data", "1891"), ("C2", "data", "1902")]
        for s, p, ___ in t:
            print(o)
      p: 'Dá um nome à terceira parte do triplo.'
      a: 'o'
      x: ['s', 'p', 't']
      r: "1891\\n1902"
      e: 'É o nome usado depois no print.'
    - tf: 'Uma base de conhecimento só deve guardar factos certos, sem indicar dúvidas.'
      a: false
      e: 'Em humanidades, a incerteza e a fonte também se registam.'

  engenharia-ontologias:
    - learn: 'Classes dentro de classes'
      md: 'Uma **ontologia** define tipos de coisas e as relações entre eles. Toda a Carta é um Documento: **subclasse**.'
    - q: 'Carta ⊑ Documento e Documento ⊑ Objeto. Então…'
      a: 'Toda a carta é um objeto'
      x: ['Todo o objeto é uma carta', 'Nada se pode concluir', 'Carta e Objeto são iguais']
      e: 'A relação de subclasse é transitiva.'
    - out: |-
        sub = {"Carta": "Documento", "Documento": "Objeto"}
        c = "Carta"
        while c in sub:
            c = sub[c]
        print(c)
      a: 'Objeto'
      x: ['Documento', 'Carta', 'None']
      e: 'O ciclo sobe até já não haver superclasse.'
    - order: ['Definir perguntas de competência', 'Listar os conceitos', 'Organizar em classes', 'Definir as relações', 'Testar com casos reais']
      text: true
      p: 'Ordena o desenho de uma ontologia.'
      e: 'As perguntas vêm primeiro: dizem para que serve.'
    - match: { 'Classe': 'Cidade', 'Instância': 'Braga', 'Propriedade': 'fica em', 'Subclasse': 'Cidade é um tipo de Lugar' }
      p: 'Liga cada termo ao exemplo.'
    - q: 'Já existe um vocabulário para museus: o CIDOC CRM. O que fazes?'
      a: 'Reutilizo-o e acrescento só o que falta'
      x: ['Invento tudo de novo', 'Traduzo os nomes e apago a origem', 'Evito-o']
      e: 'Reutilizar permite ligar os teus dados aos de outros.'
    - tf: 'Uma classe "Profissão" com uma lista fechada é uma decisão neutra.'
      a: false
      e: 'O que fica fora da lista torna-se invisível.'

  grafos-conhecimento:
    - learn: 'Triplos que se ligam'
      md: 'Quando o objeto de um triplo é o sujeito de outro, forma-se um **grafo**. Podes caminhar de facto em facto.'
    - order: ['Carta42', 'menciona', 'Rosa', 'nasceuEm', 'Lisboa']
      text: true
      p: 'Monta o caminho da carta até à cidade.'
      e: 'Dois saltos: carta → pessoa → cidade.'
    - out: |-
        nasceu = {"Rosa": "Lisboa", "Amelia": "Braga"}
        menciona = {"Carta42": "Rosa"}
        print(nasceu[menciona["Carta42"]])
      a: 'Lisboa'
      x: ['Rosa', 'Braga', 'Carta42']
      e: 'Primeiro a pessoa, depois a cidade onde nasceu.'
    - match: { 'N-Triples': 'um triplo por linha', 'Nó': 'uma coisa', 'Aresta': 'uma relação', 'Salto': 'passar ao nó seguinte' }
      p: 'Liga cada termo ao significado.'
    - q: 'O que é fácil num grafo e difícil numa tabela simples?'
      a: 'Perguntas com vários saltos entre coisas diferentes'
      x: ['Somar uma coluna', 'Ordenar nomes', 'Contar linhas']
      e: '"Onde nasceram as pessoas mencionadas nas cartas de Amélia?"'
    - build: 'Encontra todos os triplos sobre a Rosa.'
      a: '[|t|for t in triplos|if|t[0]|==|"Rosa"|]'
      x: ['t[2]', '=']
      code: |-
        triplos = [("Rosa", "nasceuEm", "Lisboa"), ("C1", "menciona", "Rosa")]
        print(___)
      e: 'O sujeito é a posição 0 do triplo.'
    - tf: 'Num triplo N-Triples, os textos vão entre aspas e os identificadores entre < e >.'
      a: true
      e: 'E cada linha termina com um ponto.'

  web-semantica:
    - learn: 'Perguntar por padrões'
      md: 'Em **SPARQL** escreves triplos com lacunas. O que começa por \`?\` é uma **variável** a descobrir.'
      code: 'SELECT ?p WHERE { ?p ex:nasceuEm ex:Braga . }'
      rt: text
    - build: 'Pergunta: que cartas foram enviadas por Rosa?'
      a: '?carta|ex:remetente|ex:Rosa|.'
      x: ['?remetente', 'FROM']
      check: false
      e: 'A carta é a incógnita, por isso leva ponto de interrogação.'
    - match: { '?pessoa': 'variável', 'ex:': 'prefixo', 'WHERE': 'padrões a cumprir', 'URI': 'identificador único' }
      p: 'Liga cada peça ao papel.'
    - q: 'Dois padrões usam a mesma variável ?p. Isto significa que…'
      a: 'Tem de ser a mesma coisa nos dois'
      x: ['São coisas diferentes', 'O segundo é ignorado', 'Há um erro']
      e: 'É assim que os padrões se encadeiam.'
    - q: 'Porque é "Porto" um mau identificador?'
      a: 'Pode ser a cidade, o vinho ou um cais'
      x: ['Tem poucas letras', 'Está em português', 'Começa por maiúscula']
      e: 'Um URI identifica uma única coisa em todo o mundo.'
    - out: 'print("http://exemplo.org/hc/Rosa".split("/")[-1])'
      a: 'Rosa'
      x: ['http:', 'hc', 'exemplo.org']
      e: 'O fim do URI serve de nome curto.'
    - tf: 'A web semântica permite cruzar dados de arquivos diferentes.'
      a: true
      e: 'Desde que usem os mesmos identificadores ou os liguem entre si.'

  dados-abertos-ligados:
    - learn: 'Cinco estrelas'
      md: 'Os dados abertos avaliam-se de 1 a 5 estrelas: **licença aberta**, **estruturado**, **formato aberto**, **URI** e **ligado** a outros dados.'
    - order: ['Licença aberta', 'Dados estruturados', 'Formato aberto', 'URI para cada coisa', 'Ligações a outros dados']
      text: true
      p: 'Ordena da 1.ª à 5.ª estrela.'
      e: 'Cada estrela inclui as anteriores.'
    - q: 'Um inventário só em PDF, com licença aberta, tem…'
      a: '1 estrela'
      x: ['3 estrelas', '5 estrelas', 'Nenhuma']
      e: 'Está aberto, mas não é estruturado.'
    - match: { 'CSV': 'formato aberto', 'XLSX': 'formato de uma empresa', 'owl:sameAs': 'é a mesma coisa que', 'CC BY': 'licença com atribuição' }
      p: 'Liga cada termo ao significado.'
    - out: |-
        import json
        d = json.loads('{"@id": "hc:Rosa", "name": "Rosa"}')
        print(d["name"])
      a: 'Rosa'
      x: ['hc:Rosa', '@id', 'name']
      e: 'json.loads transforma o texto num dicionário.'
    - fill: '{"@id": "hc:Rosa", "___": "http://www.wikidata.org/entity/Q1"}'
      p: 'Declara que é a mesma pessoa que a do Wikidata.'
      a: 'sameAs'
      x: ['name', '@type', 'birthPlace']
      check: false
      e: 'sameAs liga duas descrições da mesma coisa.'
    - tf: 'Se os dados são de interesse público, podem publicar-se sem pensar nas pessoas descritas.'
      a: false
      e: 'Verifica direitos, dados pessoais e sensibilidades.'
`,"/content/micro/12-arquivos-preservacao-curadoria.yaml":`course: arquivos-preservacao-curadoria
lessons:
  arquivistica-digital:
    - learn: 'Do fundo ao documento'
      md: 'A norma **ISAD(G)** descreve do geral para o particular. Cada nível herda o contexto do anterior.'
    - match: { 'Fundo': 'todo o arquivo de um produtor', 'Série': 'documentos do mesmo tipo', 'Código de referência': 'identificador único', 'Proveniência': 'quem produziu' }
      p: 'Liga cada termo ao significado.'
    - out: |-
        datas = "1878-1902"
        print(int(datas.split("-")[1]) - int(datas.split("-")[0]))
      a: '24'
      x: ['1878', '-24', '2']
      e: '1902 menos 1878.'
    - build: 'Verifica se um item pertence à secção A.'
      a: 'codigo|.startswith|(|"PT/CMS/A"|)'
      x: ['.count', '==']
      code: |-
        codigo = "PT/CMS/A/01"
        print(___)
      e: 'O código do filho começa pelo código do pai.'
    - q: 'Reorganizar as cartas por assunto, desfazendo a ordem original, viola…'
      a: 'O respeito pela proveniência'
      x: ['O direito de autor', 'A norma do CSV', 'Nada, é boa prática']
      e: 'A pesquisa por assunto faz-se por cima, sem mexer na ordem.'
    - bug: |-
        datas = "1891"
        partes = datas.split("-")
        print(int(partes[0]), int(partes[1]))
      line: 3
      fix: 'print(int(partes[0]), int(partes[-1]))'
      p: 'O programa falha quando só há um ano. Que linha corrigir?'
      e: 'partes[-1] funciona com uma ou com duas datas.'
    - tf: 'A descrição de uma série deve repetir tudo o que já está na do fundo.'
      a: false
      e: 'Não se repete: herda-se.'

  preservacao-digital:
    - learn: 'A impressão digital de um ficheiro'
      md: 'Uma função de **hash** resume um ficheiro num código. Se mudar um só carater, o código muda todo.'
      code: |-
        import hashlib
        print(hashlib.sha256(b"carta").hexdigest()[:8])
    - q: 'O hash de hoje é diferente do registado em 2019. Então…'
      a: 'O ficheiro foi alterado ou corrompeu-se'
      x: ['O ficheiro está mais recente', 'Está tudo bem', 'O hash expirou']
      e: 'É hora de recuperar uma cópia íntegra.'
    - out: |-
        manifesto = {"a.txt": "x1", "b.txt": "y2"}
        atual = {"a.txt": "x1", "b.txt": "z9"}
        print([f for f in manifesto if manifesto[f] != atual[f]])
      a: "['b.txt']"
      x: ["['a.txt']", '[]', "['a.txt', 'b.txt']"]
      e: 'Só b.txt mudou.'
    - match: { '3': 'cópias', '2': 'suportes diferentes', '1': 'noutro local' }
      p: 'Regra 3-2-1: liga cada número.'
    - build: 'Lista os ficheiros do manifesto que desapareceram.'
      a: '[|f|for f in manifesto|if|f|not in|atual|]'
      x: ['in', '==']
      code: |-
        manifesto, atual = ["a", "b"], ["a"]
        print(___)
      e: 'Um ficheiro em falta também é uma falha de preservação.'
    - q: 'Que formato escolhes para guardar um texto por 50 anos?'
      a: 'Texto simples em UTF-8'
      x: ['O formato da aplicação da moda', 'Uma captura de ecrã', 'Um ficheiro com palavra-passe']
      e: 'Aberto, documentado e legível sem programas especiais.'
    - tf: 'Uma cópia de segurança no mesmo disco cumpre a regra 3-2-1.'
      a: false
      e: 'Se o disco avariar, perdem-se as duas.'

  curadoria-dados:
    - learn: 'Encontrar antes de corrigir'
      md: 'Procura **duplicados**, **campos vazios** e **vocabulário inconsistente**. O ficheiro original nunca se altera.'
    - out: |-
        from collections import Counter
        ids = ["A1", "A2", "A1"]
        print([i for i, n in Counter(ids).items() if n > 1])
      a: "['A1']"
      x: ["['A2']", "['A1', 'A1']", '2']
      e: 'Conta-se cada identificador e guarda-se o repetido.'
    - match: { 'Duplicado': 'mesmo id duas vezes', 'Vazio': 'título em falta', 'Vocabulário': 'Fotografia / fotografia', 'Formato': '1735 / séc. XVIII' }
      p: 'Liga o problema ao exemplo.'
    - build: 'Encontra os registos sem título.'
      a: '[|r|for r in registos|if|not|r["titulo"]|]'
      x: ['and', '=']
      code: |-
        registos = [{"titulo": "Mapa"}, {"titulo": ""}]
        print(___)
      e: 'Um texto vazio conta como falso.'
    - order: ['Copiar o ficheiro original', 'Listar os problemas', 'Corrigir com regras escritas', 'Verificar o resultado', 'Publicar o registo das alterações']
      text: true
      p: 'Ordena o trabalho de curadoria.'
      e: 'As regras escritas permitem repetir e discutir.'
    - fill: |-
        t = ["Fotografia", "fotografia"]
        print(len(set(x.___() for x in t)))
      p: 'Uniformiza as maiúsculas para ficar um só tipo.'
      a: 'lower'
      x: ['split', 'strip', 'count']
      r: '1'
    - tf: '"c. 1939" deve ser trocado por "1939" para simplificar.'
      a: false
      e: 'Perdia-se a incerteza. Guarda a data original e uma versão normalizada.'

  investigacao-reprodutivel:
    - learn: 'O mesmo resultado, outra pessoa'
      md: 'Uma análise é **reprodutível** se outra pessoa, com os teus dados e código, chegar ao mesmo resultado.'
    - match: { 'git': 'histórico das versões', 'Semente': 'acaso repetível', 'assert': 'confirma um pressuposto', 'README': 'explica como correr' }
      p: 'Liga cada ferramenta à função.'
    - build: 'Confirma que há 60 inquiridos.'
      a: 'assert|len(linhas)|==|60'
      x: ['=', 'print']
      code: |-
        linhas = list(range(60))
        ___
        print("ok")
      e: 'Se não for verdade, o programa para e avisa.'
    - out: |-
        import random
        a = random.Random(42).random()
        b = random.Random(42).random()
        print(a == b)
      a: 'True'
      x: ['False', '42', '0']
      e: 'Mesma semente, mesmo resultado.'
    - q: 'Outra equipa chega a conclusões semelhantes com dados NOVOS. Isto é…'
      a: 'Replicar'
      x: ['Reproduzir', 'Copiar', 'Validar o hash']
      e: 'Reproduzir usa os mesmos dados; replicar usa outros.'
    - bug: |-
        idades = [25, 41, 230]
        assert max(idades) < 120
        print("Dados verificados")
      line: 1
      fix: 'idades = [25, 41, 23]'
      p: 'O assert parou o programa. Em que linha está o dado errado?'
      e: 'Alguém escreveu 230 em vez de 23. O assert fez o seu trabalho.'
    - tf: 'Basta publicar o código: a versão do Python não importa.'
      a: false
      e: 'Versões diferentes podem dar resultados diferentes.'
`,"/content/micro/13-humanidades-publicas-criticas.yaml":`course: humanidades-publicas-criticas
lessons:
  humanidades-publicas-digitais:
    - learn: 'Escrever para toda a gente'
      md: 'Frases curtas, palavras comuns e exemplos concretos. Medir ajuda; ler em voz alta também.'
    - q: 'Que frase funciona melhor numa exposição?'
      a: 'Muitas famílias tiveram de sair do bairro.'
      x: ['Verificou-se a desterritorialização residencial.', 'A gentrificação materializou-se.', 'Ver anexo II.']
      e: 'Diz quem, o quê e onde, com palavras comuns.'
    - out: |-
        t = "O bairro mudou. As casas também."
        frases = [f for f in t.split(".") if f.strip()]
        print(len(frases))
      a: '2'
      x: ['3', '6', '1']
      e: 'O último pedaço, vazio, fica de fora.'
    - build: 'Calcula as palavras por frase.'
      a: 'len(palavras)|/|len(frases)'
      x: ['*', 'sum']
      code: |-
        palavras, frases = ["o", "bairro", "mudou", "muito"], [1, 2]
        print(___)
      e: 'Total de palavras a dividir pelo total de frases.'
    - match: { 'Texto alternativo': 'descreve a imagem', 'Legendas': 'acompanham o vídeo', 'Contraste': 'texto legível', 'Títulos': 'organizam a página' }
      p: 'Liga cada prática à função.'
    - fill: |-
        p = ["casa", "desterritorialização"]
        print([x for x in p if ___(x) >= 10])
      p: 'Encontra as palavras com 10 letras ou mais.'
      a: 'len'
      x: ['max', 'sum', 'str']
      r: "['desterritorialização']"
    - tf: 'Simplificar a linguagem obriga a simplificar as ideias.'
      a: false
      e: 'Ideias complexas podem explicar-se com clareza.'

  humanidades-participativas:
    - learn: 'Com, e não só sobre'
      md: 'Num projeto **participativo**, a comunidade ajuda a decidir as perguntas, a interpretação e o uso dos resultados.'
    - q: 'Qual destes projetos é participativo?'
      a: 'Moradores escolhem que memórias expor'
      x: ['Um site recolhe fotografias', 'Um inquérito é enviado por email', 'Turistas votam numa cor']
      e: 'Há decisão partilhada, não só recolha.'
    - out: |-
        participantes = 45
        referencia = 28
        print(participantes - referencia, "p.p.")
      a: '17 p.p.'
      x: ['73 p.p.', '-17 p.p.', '1.6 p.p.']
      e: 'O grupo está 17 pontos acima do peso na população.'
    - match: { 'Diferença positiva': 'grupo a mais', 'Diferença negativa': 'grupo em falta', 'Referência': 'peso na população' }
      p: 'Liga cada resultado à leitura.'
    - build: 'Calcula a percentagem de um grupo.'
      a: 'c["18-34"]|/|total|*|100'
      x: ['-', '%']
      code: |-
        c, total = {"18-34": 5}, 50
        print(___)
      e: 'Parte a dividir pelo total, vezes 100.'
    - q: 'Quase não participaram pessoas entre os 18 e os 34 anos. O que fazes?'
      a: 'Procuro saber porquê e adapto a forma de participar'
      x: ['Concluo que não se interessam', 'Retiro-os do gráfico', 'Invento respostas']
      e: 'Horários, locais e canais podem excluir pessoas.'
    - tf: 'Devolver os resultados à comunidade faz parte do projeto.'
      a: true
      e: 'E reconhecer o contributo de cada pessoa também.'

  crowdsourcing:
    - learn: 'Muitas mãos, um consenso'
      md: 'Várias pessoas transcrevem o mesmo registo. O valor mais votado é o **consenso**; os casos divididos vão para revisão.'
    - out: |-
        from collections import Counter
        v = ["Rosa", "Rosa", "Rasa", "Rosa"]
        print(Counter(v).most_common(1)[0])
      a: "('Rosa', 3)"
      x: ["Rosa", "('Rasa', 1)", '4']
      e: 'Devolve o valor e o número de votos.'
    - q: 'Os votos foram 2 "Braga" e 2 "Bragança". O que fazes?'
      a: 'Envio para revisão especializada'
      x: ['Escolho o primeiro', 'Junto os dois', 'Apago o registo']
      e: 'Sem maioria não há consenso.'
    - build: 'Assinala para revisão se a concordância for inferior a 75%.'
      a: 'votos|/|total|<|0.75'
      x: ['>', '75']
      code: |-
        votos, total = 2, 4
        print(___)
      e: '2 em 4 são 50%: precisa de revisão.'
    - match: { 'Consenso': 'valor mais votado', 'Concordância': 'proporção que votou igual', 'Revisão': 'decisão de especialista', 'Crédito': 'reconhecer quem ajudou' }
      p: 'Liga cada termo ao significado.'
    - tf: 'Nestes projetos, quase todos os voluntários contribuem na mesma medida.'
      a: false
      e: 'Uma pequena parte costuma fazer a maioria do trabalho.'
    - fill: |-
        c = [50, 30, 10, 10]
        print(sum(c[:___]) / sum(c))
      p: 'Que parte fizeram os 2 mais ativos? (0.8)'
      a: '2'
      x: ['1', '3', '4']
      r: '0.8'

  humanidades-digitais-criticas:
    - learn: 'O que falta no arquivo?'
      md: 'O arquivo digital não é uma amostra neutra. Compara sempre o **digitalizado** com o que existe no arquivo físico.'
    - out: |-
        d = [1, 1, 0, 1, 0]
        print(sum(d) / len(d) * 100)
      a: '60.0'
      x: ['3', '40.0', '0.6']
      e: '3 documentos digitalizados em 5.'
    - q: 'Autoras: 30% no arquivo físico e 10% no digital. Isto sugere que…'
      a: 'A digitalização favoreceu autores homens'
      x: ['Havia poucas autoras', 'O cálculo está errado', 'As autoras escreviam menos']
      e: 'A seleção para digitalizar também tem enviesamentos.'
    - match: { 'Quem decidiu?': 'poder', 'O que falta?': 'silêncio', 'Que categorias?': 'classificação', 'Quem beneficia?': 'justiça' }
      p: 'Liga a pergunta crítica ao tema.'
    - build: 'Fica só com os documentos digitalizados.'
      a: '[|d|for d in docs|if|d["dig"]|==|"1"|]'
      x: ['1', '=']
      code: |-
        docs = [{"dig": "1"}, {"dig": "0"}]
        print(___)
      e: 'O valor vem do CSV como texto: "1".'
    - q: 'Que nota acrescentas a um estudo sobre um corpus digitalizado?'
      a: 'Como o corpus foi composto e o que ficou de fora'
      x: ['A marca do computador', 'Que os dados são objetivos', 'Nenhuma']
      e: 'Permite aos leitores avaliar as conclusões.'
    - tf: 'Um algoritmo é neutro porque só faz contas.'
      a: false
      e: 'As categorias, os dados e os objetivos são escolhas humanas.'

  etnografia-digital:
    - learn: 'Estar lá, online'
      md: 'A **etnografia digital** junta observação prolongada e interpretação. O código ajuda a mapear quem fala com quem.'
    - out: |-
        import re
        print(re.findall(r"@(\\w+)", "Concordo, @rita e @joao!"))
      a: "['rita', 'joao']"
      x: ["['@rita', '@joao']", '2', "['Concordo']"]
      e: 'Só se guarda o que está entre parênteses no padrão.'
    - build: 'Substitui o nome por um pseudónimo.'
      a: 'texto|.replace|(|"rita"|,|"P1"|)'
      x: ['.split', '=']
      code: |-
        texto = "rita respondeu"
        print(___)
      e: 'Primeiro o que sai, depois o que entra.'
    - q: 'O fórum é público. Podes citar mensagens com o nome de utilizador?'
      a: 'Não sem ponderar: a citação exata pode identificar a pessoa'
      x: ['Sim, tudo o que é público é livre', 'Sim, se a letra for pequena', 'Só ao fim de semana']
      e: 'Parafrasear, pseudonimizar e pedir consentimento são boas opções.'
    - match: { 'Observação': 'acompanhar a comunidade', 'Diário de campo': 'registar impressões', 'Menções': 'quem responde a quem', 'Pseudónimo': 'proteger a pessoa' }
      p: 'Liga cada prática à função.'
    - out: |-
        posts = ["ana", "rui", "ana", "eva"]
        print(len(set(posts)))
      a: '3'
      x: ['4', '2', '1']
      e: 'Três utilizadores diferentes.'
    - tf: 'Recolher mil mensagens automaticamente já é fazer etnografia.'
      a: false
      e: 'Falta o envolvimento prolongado e a interpretação do contexto.'

  jornalismo-dados:
    - learn: 'Quanto mudou?'
      md: 'A **variação percentual** é a diferença a dividir pelo valor **antigo**, vezes 100.'
      code: |-
        antes, depois = 400, 600
        print((depois - antes) / antes * 100)
    - out: |-
        antes, depois = 500, 750
        print((depois - antes) / antes * 100)
      a: '50.0'
      x: ['33.3', '250', '150.0']
      e: '250 a mais, sobre 500.'
    - bug: |-
        antes, depois = 400, 600
        dif = depois - antes
        print(dif / depois * 100)
      line: 3
      fix: 'print(dif / antes * 100)'
      p: 'A subida devia ser de 50%, mas dá 33%. Que linha está errada?'
      e: 'Divide-se pelo valor antigo, não pelo novo.'
    - build: 'Calcula a taxa de esforço da renda.'
      a: 'renda|/|salario|*|100'
      x: ['+', 'antes']
      code: |-
        renda, salario = 600, 1200
        print(___)
      e: 'Metade do salário vai para a renda.'
    - q: 'A taxa passou de 10% para 15%. Subiu…'
      a: '5 pontos percentuais'
      x: ['5%', '15%', '0,5%']
      e: 'Em termos relativos são 50%. Não confundas as duas formas.'
    - order: ['Verificar a fonte', 'Fazer os cálculos', 'Pedir a alguém que os confirme', 'Ouvir quem é afetado', 'Publicar com nota de metodologia']
      text: true
      p: 'Ordena o trabalho antes da publicação.'
      e: 'Dados sem contexto e sem pessoas contam meia história.'
    - tf: '"As rendas duplicaram" quer dizer uma subida de 100%.'
      a: true
      e: 'De 400 para 800 a diferença é igual ao valor inicial.'

  narrativa-interativa:
    - learn: 'Abrir e fechar'
      md: 'O elemento \`<details>\` esconde um texto que se abre com um toque. \`<summary>\` é o título sempre visível.'
      code: 'html("<details><summary>1909</summary><p>A cheia.</p></details>");'
      rt: javascript
    - build: 'Cria uma secção que abre com um toque.'
      a: '<details>|<summary>1909</summary>|<p>A cheia.</p>|</details>'
      x: ['<title>', '</p>']
      rt: xml
      e: 'O título vem primeiro, dentro de details.'
    - out: |-
        const e = { ano: 1909, titulo: "A cheia" };
        console.log(\`\${e.ano}: \${e.titulo}\`);
      a: '1909: A cheia'
      x: ['e.ano: e.titulo', '1909 A cheia', 'ano: titulo']
      rt: javascript
    - q: 'O leitor escolhe a ordem das secções. Cada uma deve…'
      a: 'Fazer sentido sozinha'
      x: ['Depender da anterior', 'Ter o mesmo tamanho', 'Ter um vídeo']
      e: 'E o conjunto deve manter um fio condutor.'
    - match: { 'Estrutura': 'começo, meio e fim', 'Interação': 'o leitor escolhe', 'Dados': 'os acontecimentos', 'Acessibilidade': 'funciona com teclado' }
      p: 'Liga cada ingrediente ao papel.'
    - fill: |-
        const ev = ["a", "b"];
        console.log(ev.map((e) => \`<li>\${e}</li>\`).___(""));
      p: 'Junta tudo num só texto.'
      a: 'join'
      x: ['filter', 'push', 'split']
      r: '<li>a</li><li>b</li>'
      rt: javascript
    - tf: 'Mais efeitos e animações tornam sempre a história melhor.'
      a: false
      e: 'A interação deve servir o que se quer contar.'
`}))),eg=uh(Object.assign({"/content/projects/01-inquerito-habitacao.yaml":`id: inquerito-habitacao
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
`})),tg=Object.assign({"/content/catalog.yaml":`# Catálogo de percursos. Os percursos com "course" apontam para um curso em content/courses.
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
      - Corpora, text mining e leitura distante (ver percurso 10)
      - OCR, HTR e análise de imagem (ver percurso 11)
      - História quantitativa e modelação (ver percurso 12)
      - Análise de redes sociais (ver percurso 13)
      - Cartografia e SIG histórico (ver percurso 14)
      - Edição digital, TEI e dados ligados (ver percursos 7 e 15)
      - Arquivos, preservação e curadoria (ver percursos 4 e 16)
      - Humanidades públicas e narrativas digitais (ver percursos 8 e 17)

  - id: ia-metodos-computacionais
    number: 6
    title: Inteligência Artificial e Métodos Computacionais
    summary: Usar IA como instrumento de investigação — com validação, transparência e sentido crítico.
    language: Python
    modules:
      - Como funcionam os modelos de IA? (aprendizagem automática e profunda — ver percurso 12)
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

  # --- Metodologias das Humanidades Digitais (um curso por família de métodos) ---
  - id: texto-leitura-computacional
    number: 10
    title: "Texto, Linguagem e Leitura Computacional"
    course: texto-leitura-computacional
    summary: "Ler muitos textos e ler melhor um texto: mineração de texto, PLN, tópicos, sentimentos, leitura distante e aprofundada."
    modules:
      - "Text Mining (Mineração de Texto)"
      - "Natural Language Processing (Processamento de Linguagem Natural)"
      - "Topic Modeling (Modelação de Tópicos)"
      - "Sentiment Analysis (Análise de Sentimentos)"
      - "Content Analysis (Análise de Conteúdo)"
      - "Distant Reading (Leitura Distante)"
      - "Close Reading (Leitura Aprofundada)"
      - "Digital Hermeneutics (Hermenêutica Digital)"

  - id: imagem-reconhecimento
    number: 11
    title: "Imagem, Reconhecimento e Análise Cultural"
    course: imagem-reconhecimento
    summary: "Como os computadores leem documentos e imagens: OCR, HTR, visão computacional e análise visual de coleções."
    modules:
      - "Optical Character Recognition – OCR"
      - "Handwritten Text Recognition – HTR"
      - "Computer Vision (Visão Computacional)"
      - "Image Analysis (Análise Computacional de Imagens)"
      - "Cultural Analytics (Análise Computacional da Cultura)"
      - "Multimodal Analysis (Análise Multimodal)"

  - id: historia-quantitativa-modelacao
    number: 12
    title: "História Quantitativa, Estatística e Modelação"
    course: historia-quantitativa-modelacao
    summary: "Séries históricas, estatística, simulações e aprendizagem automática para estudar o passado e o social."
    modules:
      - "Quantitative History (História Quantitativa)"
      - "Statistical Analysis (Análise Estatística)"
      - "Time Series Analysis (Análise de Séries Temporais)"
      - "Computational Modeling (Modelação Computacional)"
      - "Agent-Based Modeling (Modelação Baseada em Agentes)"
      - "Machine Learning (Aprendizagem Automática)"
      - "Deep Learning (Aprendizagem Profunda)"

  - id: redes-visualizacao
    number: 13
    title: "Redes e Visualização"
    course: redes-visualizacao
    summary: "Relações e estruturas: redes de correspondência e associações, e gráficos que comunicam com honestidade."
    modules:
      - "Network Analysis (Análise de Redes)"
      - "Social Network Analysis (Análise de Redes Sociais)"
      - "Data Visualization (Visualização de Dados)"
      - "Information Visualization (Visualização de Informação)"

  - id: humanidades-espaciais
    number: 14
    title: "Humanidades Espaciais e Cartografia Digital"
    course: humanidades-espaciais
    summary: "Lugares, mapas antigos e distâncias: SIG histórico, georreferenciação e cartografia digital."
    modules:
      - "Spatial Humanities (Humanidades Espaciais)"
      - "Historical GIS (Sistemas de Informação Geográfica Históricos)"
      - "Spatial Analysis (Análise Espacial)"
      - "Georeferencing (Georreferenciação)"
      - "Digital Mapping (Cartografia Digital)"

  - id: edicao-conhecimento
    number: 15
    title: "Edição Crítica, TEI e Representação do Conhecimento"
    course: edicao-conhecimento
    summary: "Do texto com variantes ao grafo de conhecimento: edição crítica, TEI, ontologias, web semântica e dados abertos ligados."
    modules:
      - "Digital Scholarly Editing (Edição Crítica Digital)"
      - "TEI-XML Encoding (Codificação e Estruturação de Textos)"
      - "Knowledge Representation (Representação do Conhecimento)"
      - "Ontology Engineering (Engenharia de Ontologias)"
      - "Knowledge Graphs (Grafos de Conhecimento)"
      - "Semantic Web (Web Semântica)"
      - "Linked Open Data (Dados Abertos Ligados)"

  - id: arquivos-preservacao-curadoria
    number: 16
    title: "Arquivística Digital, Preservação e Curadoria"
    course: arquivos-preservacao-curadoria
    summary: "Descrever, preservar, limpar e reproduzir: para que fontes e dados durem e possam ser verificados."
    modules:
      - "Digital Archiving (Arquivística Digital)"
      - "Digital Preservation (Preservação Digital)"
      - "Data Curation (Curadoria de Dados)"
      - "Reproducible Research (Investigação Reprodutível)"

  - id: humanidades-publicas-criticas
    number: 17
    title: "Humanidades Públicas, Participativas e Críticas"
    course: humanidades-publicas-criticas
    summary: "Investigar com e para públicos: participação, crowdsourcing, crítica, etnografia digital, jornalismo de dados e narrativa."
    modules:
      - "Digital Public Humanities (Humanidades Públicas Digitais)"
      - "Participatory Humanities (Humanidades Participativas)"
      - "Crowdsourcing (Produção Colaborativa de Dados)"
      - "Critical Digital Humanities (Humanidades Digitais Críticas)"
      - "Digital Ethnography (Etnografia Digital)"
      - "Data Journalism (Jornalismo de Dados)"
      - "Interactive Storytelling (Narrativa Digital Interativa)"

research_questions:
  - Como analisar 500 respostas abertas a um inquérito?
  - Como identificar os temas mais frequentes em entrevistas?
  - Como estudar a evolução de palavras num conjunto de jornais históricos?
  - Como visualizar desigualdades sociais numa cidade?
  - Como identificar relações entre organizações numa rede?
  - Como organizar e pesquisar um arquivo histórico?
  - Como analisar discursos políticos ao longo do tempo?
  - Como transformar dados de um inquérito numa visualização interativa?
  - Como descobrir os grandes temas de milhares de notícias sem as ler todas?
  - Como transformar um mapa antigo em coordenadas?
  - Como avaliar a qualidade de uma transcrição automática de manuscritos?
  - Como publicar os dados de um arquivo como dados abertos ligados?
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
`}),ng=im.parse(tg[`/content/catalog.yaml`]??`paths: []`),rg=im.parse(tg[`/content/challenges.yaml`]??`{daily: [], weekly: []}`),ig=`humancode-demo-v1`,ag=`convidado@neste-dispositivo`,og=null;function sg(){if(og)return og;try{let e=localStorage.getItem(ig);e&&(og=JSON.parse(e))}catch{}return og??={users:[],progress:{},session:null,nextId:1}}function Z(){try{localStorage.setItem(ig,JSON.stringify(og))}catch{}}var cg=()=>new Date().toISOString().replace(`T`,` `).slice(0,19);async function lg(e,t){let n=new TextEncoder().encode(`humancode:${t}:${e}`);try{let e=await crypto.subtle.digest(`SHA-256`,n);return Array.from(new Uint8Array(e),e=>e.toString(16).padStart(2,`0`)).join(``)}catch{return`plain:${e}`}}function ug(e){return{id:e.id,email:e.email,name:e.name,profile:e.profile,createdAt:e.createdAt}}function dg(e,t,n,r,i=!0){let a=sg(),o=(a.progress[e]??={})[t]??={},s=o[n],c=i&&s?{...s.data,...r}:r;return o[n]={data:c,updatedAt:cg()},c}function e_(e,t){dg(e,`event`,t,{count:(sg().progress[e]?.event?.[t]?.data?.count??0)+1},!1)}var t_=null;function n_(){return t_??=(async()=>{let e=sg();if(e.users.some(e=>e.email===`demo@humancode.app`))return;let t={id:e.nextId++,email:cm,name:um,passHash:await lg(lm,cm),profile:{...dm},createdAt:cg()};e.users.push(t);for(let e of eh())dg(t.id,e.kind,e.key,e.data);Z()})()}function r_(){let e=sg();return e.users.find(t=>t.id===e.session)??null}var i_=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,a_=/^[\w\-:./]{1,200}$/,o_=new Set([`exercise`,`lesson`,`reflection`,`project_step`,`project`,`challenge`,`playground`,`game`,`day`,`srs`,`unit`]),Q=(e,t=200)=>({status:t,body:e}),$=(e,t)=>({status:e,body:{error:t}});async function s_(e,t,n={}){await n_();let r=sg(),i=r_(),a=`${e} ${t.split(`?`)[0]}`,o;switch(a){case`GET /config`:return Q({aiEnabled:!1,staticDemo:!0});case`GET /auth/me`:return Q({user:i?ug(i):null});case`POST /auth/register`:{let{name:e,email:t,password:i}=n;if(typeof e!=`string`||e.trim().length<2)return $(400,`Indica o teu nome (pelo menos 2 caracteres).`);if(typeof t!=`string`||!i_.test(t))return $(400,`Indica um email válido.`);if(typeof i!=`string`||i.length<8)return $(400,`A palavra-passe deve ter pelo menos 8 caracteres.`);let a=t.toLowerCase();if(r.users.some(e=>e.email===a))return $(409,`Já existe uma conta com este email.`);let o={id:r.nextId++,email:a,name:e.trim(),passHash:await lg(i,a),profile:{},createdAt:cg()};return r.users.push(o),r.session=o.id,Z(),Q({user:ug(o)},201)}case`POST /auth/guest`:{let e=r.users.find(e=>e.email===ag);return e||(e={id:r.nextId++,email:ag,name:`Convidado`,passHash:`convidado`,profile:{},createdAt:cg()},r.users.push(e)),r.session=e.id,Z(),Q({user:ug(e)})}case`POST /auth/login`:{let e=String(n.email??``).toLowerCase(),t=r.users.find(t=>t.email===e);return!t||t.passHash!==await lg(String(n.password??``),e)?$(401,`Email ou palavra-passe incorretos.`):(r.session=t.id,Z(),Q({user:ug(t)}))}case`POST /auth/logout`:return r.session=null,Z(),Q({ok:!0});case`DELETE /auth/account`:return i?(r.users=r.users.filter(e=>e.id!==i.id),delete r.progress[i.id],r.session=null,Z(),Q({ok:!0})):$(401,`Precisas de iniciar sessão.`);case`PUT /profile`:return i?(n.profile&&typeof n.profile==`object`&&(i.profile={...i.profile,...n.profile}),typeof n.name==`string`&&n.name.trim().length>=2&&(i.name=n.name.trim()),Z(),Q({user:ug(i)})):$(401,`Precisas de iniciar sessão.`);case`GET /catalog`:return Q(ng);case`GET /courses`:return Q(am(dh));case`GET /projects`:return Q(om(eg));case`GET /challenges/today`:return Q(sm(rg));case`GET /progress`:{if(!i)return $(401,`Precisas de iniciar sessão.`);let e={};for(let[t,n]of Object.entries(r.progress[i.id]??{})){e[t]={};for(let[r,i]of Object.entries(n))e[t][r]={...i.data,updatedAt:i.updatedAt}}return Q(e)}case`POST /progress`:{if(!i)return $(401,`Precisas de iniciar sessão.`);let{kind:e,key:t,data:r}=n;if(!o_.has(e)||typeof t!=`string`||!a_.test(t)||typeof r!=`object`||!r)return $(400,`Pedido de progresso inválido.`);if(JSON.stringify(r).length>1e5)return $(413,`Dados demasiado grandes.`);let a=dg(i.id,e,t,r);return Z(),Q({kind:e,key:t,data:a})}case`POST /recommend`:{let e=String(n.question??``).trim();return e.length<8?$(400,`Descreve a tua pergunta com um pouco mais de detalhe.`):(i&&(e_(i.id,`recommend`),dg(i.id,`event`,`last_question`,{question:e.slice(0,500)},!1),Z()),Q(lh(e.slice(0,2e3))))}}if(e===`GET`&&(o=t.match(/^\/courses\/([^/?]+)$/))){let e=dh.find(e=>e.id===decodeURIComponent(o[1]));return e?Q(e):$(404,`Curso não encontrado.`)}if(e===`GET`&&(o=t.match(/^\/projects\/([^/?]+)$/))){let e=eg.find(e=>e.id===decodeURIComponent(o[1]));return e?Q(e):$(404,`Projeto não encontrado.`)}return $(404,`Rota inexistente.`)}var c_=`

---
_Versão de demonstração: o tutor responde com regras pedagógicas, sem IA. Na aplicação instalada com uma chave da API, o tutor usa o Claude._`;async function l_(e,t,n,r){if(await n_(),!r_())throw Object.assign(Error(`Precisas de iniciar sessão.`),{status:401});if(!e||![`explain`,`help`,`fix`].includes(e.mode)||!e.messages?.length)throw Object.assign(Error(`Pedido inválido ao tutor.`),{status:400});e_(r_().id,`tutor_${e.mode}`),Z(),n({offline:!0});let i=ah(e,c_),a=i.match(/\S+\s*/g)??[i];for(let e=0;e<a.length;e+=4){if(r?.aborted)return;t(a.slice(e,e+4).join(``)),await new Promise(e=>setTimeout(e,12))}}export{ag as GUEST_EMAIL,s_ as staticApi,l_ as staticTutor};