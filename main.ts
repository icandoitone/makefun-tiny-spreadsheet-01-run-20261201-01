import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const CN=/^-?\d+(\.\d+)?$/
const tr=Math.trunc,EM=-2209161600000
const[V,U,A,D,Y,W]=['#VALUE!','#NUM!','#N/A','#DIV/0!','#REF!','#NAME?'].map(c=>()=>{throw c})
const ck=(a,l,h=l)=>{a.length<l|a.length>h&&V()}
const J=v=>v&&typeof v=='object'
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const fi=x=>isFinite(x)?x:U()
const N=v=>typeof v!='string'?+v||0:(m=NT.exec(v))?+m[1]/(m[2]?100:1):V()
const S=v=>typeof v=='string'?v:v==null?'':v===!0?'TRUE':v===!1?'FALSE':+v.toPrecision(15)+''
const B=v=>typeof v!='string'?!!v:{TRUE:1,FALSE:0}[v.toUpperCase()]??V()
const R=v=>v===+v?0:typeof v=='string'?1:2
const K=(a,b)=>{a??=[0,'',!1][R(b)];b??=[0,'',!1][R(a)];const x=R(a),y=R(b);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
let get,gv,m,x
const rc=n=>n[0]=='g'&&n.slice(1)
const al=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(gv(c,r));return o}
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q)al(q).forEach(v=>{if(J(v))throw v.e;v===+v&&o.push(v)});else o.push(N(ev(n)))}return o}
const lk=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(x==null||J(x)||R(x)!=R(v)){k++;continue}const o=K(x,v);if(!o&&!t)return k;if(t)if(t*o<=0)f=k;else break;k++}return f}
const sd=(a,l)=>{ck(a,1,2);const t=S(ev(a[0])),n=a[1]?tr(N(ev(a[1]))):1;n<0&&V();return l?t.slice(0,n):n?t.slice(-n):''}
const pt=(a,k)=>{ck(a,1);const n=tr(N(ev(a[0])));n<61|n>2958465&&U();return+new Date(EM+n*864e5).toISOString().split(/[-T]/)[k]}
const ex=(a,f)=>(x=ns(a)).length?x.reduce(f):0
const F={
SUM:a=>fi(ex(a,(s,v)=>s+v)),
AVERAGE:a=>{const x=ns(a);return x.length?fi(ex(a,(s,v)=>s+v)/x.length):D()},
MIN:a=>ex(a,(m,v)=>v<m?v:m),
MAX:a=>ex(a,(m,v)=>v>m?v:m),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of al(q))v===+v&&n++;else try{const v=ev(x);if(v===+v||v===!!v)n++;else v&&(N(v)||1,n++)}catch{}}return n},
IF:a=>{ck(a,2,3);return B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):!1},
VLOOKUP:a=>{ck(a,3,4);const v=ev(a[0]);v==null&&A();const q=rc(a[1]);q||V();const c=tr(N(ev(a[2]))),p=a[3]?B(ev(a[3])):1;c<1&&V();c>q[2]-q[0]+1&&Y();const k=lk(v,al([q[0],q[1],q[0],q[3]]),p);k<0&&A();return get(q[0]+c-1,q[1]+k)},
INDEX:a=>{ck(a,2,3);const q=rc(a[0]);q||V();let r=tr(N(ev(a[1]))),c=1;a[2]?c=tr(N(ev(a[2]))):q[1]==q[3]&&q[2]>q[0]&&(c=r,r=1);r<1|c<1&&V();r>q[3]-q[1]+1|c>q[2]-q[0]+1&&Y();return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{ck(a,2,3);const v=ev(a[0]);v==null&&A();const q=rc(a[1]);q||V();let t=1;a[2]&&(t=tr(N(ev(a[2]))));q[1]-q[3]&&q[0]-q[2]&&A();const k=lk(v,al(q),t);k<0&&A();return k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);q?al(q).forEach(v=>{if(J(v))throw v.e;s+=S(v)}):s+=S(ev(x))}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{ck(a,1);return S(ev(a[0])).length},
DATE:a=>{ck(a,3);const[y,m,d]=a.map(x=>tr(N(ev(x))));y<1900|y>9999&&U();const s=(Date.UTC(y,m-1,d)-EM)/864e5;s<61|s>2958465&&U();return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
const bi=(o,a,q)=>{if(o=='&')return S(a)+S(ev(q));if('=<>'.includes(o[0])){const x=K(a,ev(q));return{'=':x==0,'<>':x!=0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}const x=N(a),y=N(ev(q));if(o=='/')return y?fi(x/y):D();if('+-*'.includes(o))return fi({'+':x+y,'-':x-y,'*':x*y}[o]);!x&&!y&&U();!x&&y<0&&D();return fi(x**y)}
const ev=n=>{const k=n[0];if(k=='l')return n[1];if(k=='g')return n[1]-n[3]|n[2]-n[4]?V():get(n[1],n[2]);if(k=='x')W();if(k=='n')return n[1]=='+'?ev(n[2]):-N(ev(n[2]))||0;if(k=='p')return N(ev(n[1]))/100;if(k=='f')return(F[n[1]]||W)(n[2]);return bi(n[1],ev(n[2]),n[3])}
const P=s=>{const t=[...s.matchAll(T)];let i=0;const op=v=>t[i]&&t[i][5]===v;const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};const pr=()=>{const x=t[i++]||[];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const z=x[3].replaceAll('$','').split(':'),a=at(z[0]),b=at(z[1]||z[0]);return['g',...a.map((v,j)=>v<b[j]?v:b[j]),...a.map((v,j)=>v>b[j]?v:b[j])]}if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')'))do a.push(c());while(op(',')&&i++);if(!op(')'))throw 0;i++;return['f',w,a]}if(w=='TRUE'|w=='FALSE')return['l',w=='TRUE'];return['x',w]}if(x[5]=='('){const e=c();if(!op(')'))throw 0;i++;return e}throw 0};const un=()=>(op('-')||op('+')?['n',t[i++][5],un()]:pr());const pc=()=>{let a=un();while(op('%'))i++,a=['p',a];return a};let c=pc;for(const o of['^','*/','+-','&','<>=<='])c=bin(c,o);return c()}
const fm=v=>J(v)?v.e:typeof v=='string'?JSON.stringify(v):v===!0?'TRUE':v===!1?'FALSE':v??0+''
const wb=text=>{const cells={},ord=[];for(const line of text.split('\n').filter(l=>l)){const[ref,s]=line.split('\t'),[c,r]=at(ref),k=r*32+c;if(s[0]=='=')ord.push(ref),cells[k]={f:1,a:P(s.slice(1)),c,r};else cells[k]={v:s[0]=="'"?s.slice(1):{'TRUE':!0,'FALSE':!1}[s]??(CN.test(s)?+s:s)}}
const forms=Object.values(cells).filter(x=>x.f)
const ci=new Set();for(const f of forms){const s=new Set(),q=[f.a];while(q.length){const n=q.pop();if(n[0]=='g'){const[,a,b,c,d]=n;for(const g of forms)if(g.c>=a&&g.c<=c&&g.r>=b&&g.r<=d&&!s.has(g)){s.add(g);if(g==f){ci.add(f);break}q.push(g.a)}}else if(n[0]=='b')q.push(n[2],n[3]);else if('np'.includes(n[0]))q.push(n[2]||n[1]);else if(n[0]=='f')q.push(...n[2])}}
get=(c,r)=>{const x=cells[r*32+c];if(!x||!x.f)return x?x.v:null;if(ci.has(x))throw'#CIRC!';if(x.v!==undefined){if(J(x.v))throw x.v.e;return x.v}try{return x.v=ev(x.a)??0}catch(e){x.v={e};throw e}}
gv=(c,r)=>{try{return get(c,r)}catch(e){return{e}}}
return ord.map(r=>r+'\t'+fm(gv(...at(r)))+'\n').join('')}
for(const d of fs.readdirSync(I))fs.mkdirSync(O+'/'+d,{recursive:!0}),fs.writeFileSync(O+'/'+d+'/values.txt',wb(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))