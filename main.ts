import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const NT=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
const V=()=>{throw'#VALUE!'},G=()=>{throw'#REF!'},U=()=>{throw'#NUM!'},A=()=>{throw'#N/A'},W=()=>{throw'#NAME?'},D=()=>{throw'#DIV/0!'},Z=Date.UTC(1899,11,30);
function N(v){if(v[0]===0)return v[1];if(v[0]===2)return+v[1];if(v[0]===4)return 0;if(v[0]===3)throw v[1];let s=v[1].trim(),d=1;if(!NT.test(s))V();if(s.endsWith('%')){d=100;s=s.slice(0,-1);}return +s/d;}
function T(v){if(v[0]===1)return v[1];if(v[0]===4)return'';if(v[0]===2)return v[1]?'TRUE':'FALSE';if(v[0]===3)throw v[1];return`${+v[1].toPrecision(15)}`;}
function B(v){if(v[0]===2)return v[1];if(v[0]===0)return!!v[1];if(v[0]===4)return false;if(v[0]===3)throw v[1];const u=v[1].toUpperCase();if(u!=='TRUE'&&u!=='FALSE')V();return u==='TRUE';}
const rk=v=>v[0]===0?0:v[0]===1?1:2;
function cmp(a,b){if(a[0]===4)a=[b[0],b[0]===0?0:b[0]===1?'':false];if(b[0]===4)b=[a[0],a[0]===0?0:a[0]===1?'':false];const d=rk(a)-rk(b);if(d)return d<0?-1:1;if(a[0]===0)return a[1]<b[1]?-1:a[1]>b[1]?1:0;if(a[0]===1){const x=a[1].toLowerCase(),y=b[1].toLowerCase();return x<y?-1:x>y?1:0;}return a[1]===b[1]?0:a[1]?1:-1;}
function tk(s){const o=[];let m;const R=/ |(\d+\.?\d*|\.\d+)|"((?:""|[^"])*)"|([A-Z_$][A-Z0-9_$]*)|(<=|>=|<>|<|>|=)|([+\-*/^%(),:&])/gi;while(m=R.exec(s)){let i=0;while(i<5&&m[i+1]===undefined)i++;if(i>4)continue;let x=m[i+1];o.push([i<3?'nsw'[i]:'o',i===0?+x:i===1?x.replace(/""/g,'"'):i===2?x.toUpperCase():x]);}return o;}
function parse(s){const T=tk(s);let p=0;const pk=()=>T[p],nx=()=>T[p++],is=o=>pk()?.[0]==='o'&&pk()[1]===o,RR=w=>/^\$?([A-Z])\$?(\d+)$/.exec(w);
function prim(){const t=nx();if(!t)V();if(t[0]==='n')return{k:'num',v:t[1]};if(t[0]==='s')return{k:'str',v:t[1]};if(t[0]==='o'&&t[1]==='('){const e=pr(0);nx();return e;}if(t[0]==='w'){const w=t[1];if(w==='TRUE'||w==='FALSE')return{k:'bl',v:w==='TRUE'};const m=RR(w);if(m){const c=m[1].charCodeAt(0)-64,r=+m[2];if(is(':')){nx();const u=nx(),m2=RR(u[1]||'');const g={k:'rg',a:c,b:r,c:m2[1].charCodeAt(0)-64,d:+m2[2]};RE.push(...rc(g));return g;}RE.push([c,r]);return{k:'rf',c,r};}if(is('(')){nx();const a=[];while(!is(')')){a.push(pr(0));if(is(','))nx();else break;}nx();return{k:'fn',n:w,a};}return{k:'nm',v:w};}V();}
function pc(){let e=prim();while(is('%')){nx();e={k:'pc',x:e};}return e;}
function sg(){if(is('-')||is('+')){const o=nx()[1],e=sg();return o==='-'?{k:'ng',x:e}:e;}return pc();}
const OP=['= <> < > <= >='.split(' '),['&'],['+','-'],['*','/'],['^']];
function pr(l){const g=()=>l===4?sg():pr(l+1);let e=g();while(pk()?.[0]==='o'&&OP[l].includes(pk()[1])){const o=nx()[1];e={k:'bi',o,l:e,r:g()};}return e;}
return pr(0);}
let Q,F,Y,RE=[];
function cv(c,r){const v=Q.get(r*32+c);if(!v)return[4,0];if(!v.a)return v.v;if(Y.has(v))return[3,'#CIRC!'];if(v.v===undefined)try{v.v=ev(v.a);}catch(x){v.v=[3,x];}return v.v;}
function rc(n){const a=Math.min(n.a,n.c),b=Math.max(n.a,n.c),c=Math.min(n.b,n.d),d=Math.max(n.b,n.d),o=[];for(let r=c;r<=d;r++)for(let q=a;q<=b;q++)o.push([q,r]);return o;}
function ri(n){if(n.k==='rf')return{cells:[[n.c,n.r]],a:n.c,b:n.r,c:n.c,d:n.r};if(n.k==='rg'){const a=Math.min(n.a,n.c),b=Math.min(n.b,n.d),c=Math.max(n.a,n.c),d=Math.max(n.b,n.d);return{cells:rc(n),a,b,c,d};}return null;}
function fin(x){if(!isFinite(x))U();return x;}
function bin(o,a,b){if(o==='&')return[1,T(a)+T(b)];const C=['=','<>','<','>','<=','>='].indexOf(o);if(C>=0){const q=cmp(a,b);return[2,[q===0,q!==0,q<0,q>0,q<=0,q>=0][C]];}const x=N(a),y=N(b),M={'+':x+y,'-':x-y,'*':x*y};if(o in M)return[0,fin(M[o])];if(o==='/'){if(y===0)D();return[0,fin(x/y)];}if(x===0&&y===0)U();if(x===0&&y<0)D();const p=x**y;if(p!==p)U();return[0,fin(p)];}
function ev(n){switch(n.k){case'num':case'str':case'bl':return[{num:0,str:1,bl:2}[n.k],n.v];case'nm':W();case'rf':return cv(n.c,n.r);case'rg':V();case'pc':case'ng':{const x=N(ev(n.x));return[0,n.k==='pc'?x/100:-x];}case'fn':return call(n);case'bi':{const a=ev(n.l);if(a[0]===3)throw a[1];const b=ev(n.r);if(b[0]===3)throw b[1];return bin(n.o,a,b);}}V();}
function lk(v,cl,t){let f=-1;for(const[i,[c,r]]of cl.entries()){const x=cv(c,r);if(x[0]===4||x[0]===3||rk(x)!==rk(v))continue;const o=cmp(x,v);if(t===0){if(o===0)return i;}else if(t===1?o<=0:o>=0)f=i;else break;}return f;}
function nd(a,l,h){if(a.length<l||a.length>h)V();}
function wh(n){return Math.trunc(N(ev(n)));}
function call(n){const a=n.a;switch(n.n){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{nd(a,1,99);let s=0,k=0,mn=1/0,mx=-1/0;for(const n of a){const q=ri(n);if(q){for(const[c,r]of q.cells){const v=cv(c,r);if(v[0]===3)throw v[1];if(v[0]===0){s+=v[1];k++;if(v[1]<mn)mn=v[1];if(v[1]>mx)mx=v[1];}}}else{const y=N(ev(n));s+=y;k++;if(y<mn)mn=y;if(y>mx)mx=y;}}if(n.n==='SUM')return[0,fin(s)];if(n.n==='AVERAGE'){if(!k)D();return[0,fin(s/k)];}if(!k)return[0,0];return[0,n.n==='MIN'?mn:mx];}
case'COUNT':{nd(a,1,99);let k=0;for(const x of a){const q=ri(x);if(q){for(const[c,r]of q.cells)if(cv(c,r)[0]===0)k++;}else{let v;try{v=ev(x);}catch{continue;}if(v[0]===3||v[0]===4)continue;try{N(v);k++;}catch{}}}return[0,k];}
case'IF':{nd(a,2,3);if(B(ev(a[0])))return ev(a[1]);return a.length===3?ev(a[2]):[2,false];}
case'VLOOKUP':{nd(a,3,4);const v=ev(a[0]);if(v[0]===3)throw v[1];if(v[0]===4)A();const q=ri(a[1]);if(!q)V();const c=wh(a[2]),ap=a.length===4?B(ev(a[3])):true;if(c<1)V();if(c>q.c-q.a+1)G();const col=q.cells.filter(x=>x[0]===q.a);const k=lk(v,col,ap?1:0);if(k<0)A();return cv(q.a+c-1,q.b+k);}
case'INDEX':{nd(a,2,3);const q=ri(a[0]);if(!q)V();let r=wh(a[1]),c=a.length===3?wh(a[2]):1;if(a.length===2&&q.b===q.d&&q.c>q.a){c=r;r=1;}if(r<1||c<1)V();if(r>q.d-q.b+1||c>q.c-q.a+1)G();return cv(q.a+c-1,q.b+r-1);}
case'MATCH':{nd(a,2,3);const v=ev(a[0]);if(v[0]===3)throw v[1];if(v[0]===4)A();const q=ri(a[1]);if(!q)V();let t=a.length===3?wh(a[2]):1;t=t===0?0:t>0?1:-1;if(q.b!==q.d&&q.a!==q.c)A();const k=lk(v,q.cells,t);if(k<0)A();return[0,k+1];}
case'CONCAT':{nd(a,1,99);let s='';for(const x of a){const q=ri(x);if(q){for(const[c,r]of q.cells){const v=cv(c,r);if(v[0]===3)throw v[1];s+=T(v);}}else s+=T(ev(x));}return[1,s];}
case'LEFT':case'RIGHT':{nd(a,1,2);const t=T(ev(a[0])),m=a.length===2?wh(a[1]):1;if(m<0)V();return[1,n.n==='LEFT'?t.slice(0,m):m===0?'':t.slice(-m)];}
case'LEN':nd(a,1,1);return[0,T(ev(a[0])).length];
case'DATE':{nd(a,3,3);const[y,m,d]=a.map(wh);if(y<1900||y>9999)U();const s=Math.round((Date.UTC(y,m-1,d)-Z)/864e5);if(!isFinite(s)||s<61||s>2958465)U();return[0,s];}
case'YEAR':case'MONTH':case'DAY':{nd(a,1,1);const s=wh(a[0]);if(s<61||s>2958465)U();const dt=new Date(Z+s*864e5);return[0,n.n==='YEAR'?dt.getUTCFullYear():n.n==='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()];}
default:W();}}
function fmt(v){return v[0]===0?`${v[1]}`:v[0]===1?JSON.stringify(v[1]):v[0]===2?(v[1]?'TRUE':'FALSE'):v[0]===3?v[1]:'0';}
function run(text){Q=new Map();Y=new Set();const ord=[];for(const l of text.split('\n')){if(!l)continue;const t=l.indexOf('\t'),rf=l.slice(0,t),s=l.slice(t+1),c=rf.charCodeAt(0)-64,r=+rf.slice(1),v={c,r,rf};if(s[0]==='='){RE=[];v.a=parse(s.slice(1));v.re=RE;ord.push(v);}else v.v=s[0]==="'"?[1,s.slice(1)]:s==='TRUE'?[2,true]:s==='FALSE'?[2,false]:/^-?\d+(\.\d+)?$/.test(s)?[0,+s]:[1,s];Q.set(r*32+c,v);}F=[...Q.values()].filter(v=>v.a);function dp(f){return f.re.map(([c,r])=>Q.get(r*32+c)).filter(g=>g&&g.a);}function cyc(f){const s=new Set([f]);const w=g=>{for(const h of dp(g)){if(h===f)return true;if(!s.has(h)){s.add(h);if(w(h))return true;}}return false;};return w(f);}for(const f of F)if(cyc(f))Y.add(f);return ord.map(v=>v.rf+'\t'+fmt(cv(v.c,v.r))+'\n').join('');}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
