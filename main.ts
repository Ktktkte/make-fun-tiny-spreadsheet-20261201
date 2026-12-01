import*as fs from'fs';
const E=c=>({k:'e',v:c}),N=v=>({k:'n',v}),S=v=>({k:'s',v}),B=v=>({k:'b',v});
const DIV=E('#DIV/0!'),VAL=E('#VALUE!'),REF=E('#REF!'),NAM=E('#NAME?'),NA=E('#N/A'),NUM=E('#NUM!');
const NR=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
const ton=v=>{if(v.k!='s')return v.k=='n'?v.v:v.k=='b'?+v.v:0;let t=v.v.trim();if(!NR.test(t))throw VAL;let e=t.endsWith('%');return +(e?t.slice(0,-1):t)*(e?.01:1)};
const tot=v=>v.k=='s'?v.v:v.k=='z'?'':v.k=='b'?v.v?'TRUE':'FALSE':''+(+v.v.toPrecision(15));
const lc=v=>v.toLowerCase();
const tob=v=>{if(v.k!='s')return v.k=='b'?v.v:v.k=='n'?!!v.v:!1;let t=lc(v.v);if(t=='true')return 1;if(t=='false')return 0;throw VAL};
function cmp(a,b){if(a.k=='z')a={n:N(0),s:S(''),b:B(0)}[b.k];if(b.k=='z')b={n:N(0),s:S(''),b:B(0)}[a.k];if(a.k!=b.k)return 'nsb'.indexOf(a.k)-'nsb'.indexOf(b.k);if(a.k!='s')return a.v-b.v;let x=lc(a.v),y=lc(b.v);return x<y?-1:x>y?1:0}
const DB=Date.UTC(1899,11,30);
let C,Y,RF;
const KC=(c,r)=>String.fromCharCode(65+c)+r;
const rc=n=>n.cells||[KC(n.c,n.r)];
const bp=o=>[2,3,3,4,4,5,1,1,1]['&+-*/^=<>'.indexOf(o[0])];
function ar(a,m,n=1e9){if(a.length<m||a.length>n)throw VAL}
function parse(f){f=f.replace(/"[^"]*"| /g,m=>m[0]=='"'?m:'');let i=0;RF=[];
function pr(){let s=f.slice(i),m;
if(m=/^"((?:""|[^"])*)"|^[\d.]+/.exec(s)){i+=m[0].length;return m[0][0]=='"'?S(m[1].replace(/""/g,'"')):N(+m[0])}
if(s[0]=='('){i++;let e=ex(0);if(f[i]==')')i++;return e}
if(s[0]=='-'){i++;return{x:pr()}}
if(s[0]=='+'){i++;return pr()}
if(m=/^\$?([A-Za-z]+)\$?(\d*)/.exec(s)){let w=m[1].toUpperCase();i+=m[0].length;
if(m[2]&&w.length==1){let cc=w.charCodeAt(0)-65,rr=+m[2],r={c:cc,r:rr,b:[cc,cc,rr,rr]};if(f[i]==':'){i++;let m2=/^\$?([A-Za-z])\$?(\d+)/.exec(f.slice(i)),q=m2?(i+=m2[0].length,[(m2[1].charCodeAt(0)&31)-1,+m2[2]]):null;if(q){let c1=Math.min(r.c,q[0]),c2=Math.max(r.c,q[0]),r1=Math.min(r.r,q[1]),r2=Math.max(r.r,q[1]),L=[];for(let y=r1;y<=r2;y++)for(let x=c1;x<=c2;x++)L.push(KC(x,y));RF.push(...L);return{b:[c1,c2,r1,r2],cells:L}}}RF.push(KC(r.c,r.r));return r}
if(f[i]=='('){i++;let a=[];while(f[i]!=')'){a.push(ex(0));if(f[i]==',')i++}if(f[i]==')')i++;return{n:w,a}}
if(w=='TRUE'||w=='FALSE')return B(w=='TRUE')}
return{k:0}}
function ex(b){let l=pr();for(;;){if(f[i]=='%'){i++;l={x:l,p:1};continue}
let o=(/^(<=|>=|<>|[=<>&+\-*/^])/.exec(f.slice(i))||[])[0];
if(!o||bp(o)<b)break;i+=o.length;let r=ex(bp(o)+1);l={o,l,r}}
return l}
return ex(0)}
function raw(ref){let c=C.get(ref);if(!c)return{k:'z'};if(c.v)return c.v;if(Y.has(ref))return E('#CIRC!');if(!c.m){try{c.m=ev(c.f)}catch(e){c.m=e}}return c.m}
function val(ref){let v=raw(ref);if(v.k=='e')throw v;return v}
const gi=a=>Math.trunc(ton(ev(a)));
function ck(t){if(t<61||t>2958465)throw NUM}
function rb(a){if(!a.b)throw VAL;return a.b}
function lookup(v,cs,t){let best=-1;for(let i=0,k;k=cs[i];i++){let c=raw(k);if(c.k=='z'||c.k=='e'||c.k!=v.k)continue;let d=cmp(c,v);if(t==0?d==0:t==1?d<=0:d>=0){if(t==0)return i;best=i}else if(t)break}return best}
function each(args,fn){for(let x of args){if(x.b)for(let q of rc(x))fn(raw(q),1);else{let v;try{v=ev(x)}catch(e){v=e}fn(v,0)}}}
function ev(a){if('v'in a)return a;if(a.b){if('c'in a)return val(KC(a.c,a.r));throw VAL}
if(a.x){let t=ton(ev(a.x));return a.p?N(t/100):N(-t||0)}
if(a.o){let l=ev(a.l),r=ev(a.r),o=a.o;
if(o=='&')return S(tot(l)+tot(r));
if(bp(o)==1){let c=cmp(l,r);return B({'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o])}
let x=ton(l),y=ton(r);
let s=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?(y==0?DIV:x/y):x==0?(y==0?NUM:y<0?DIV:0):x**y;
if(s.k=='e')throw s;if(!isFinite(s))throw NUM;return N(s)}
if(a.n)return call(a.n,a.a);throw NAM}
function call(n,args){
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(n)){ar(args,1);let s=0,c=0,mn=1/0,mx=-1/0;
each(args,(v,q)=>{if(v.k=='e')throw v;if(q&&v.k!='n')return;let x=q?v.v:ton(v);s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x});
if(!isFinite(s))throw NUM;if(n=='SUM')return N(s);if(n=='AVERAGE'){if(!c)throw DIV;return N(s/c)}return N(c?(n=='MIN'?mn:mx):0)}
if(n=='COUNT'){ar(args,1);let m=0;each(args,(v,q)=>{if(v.k=='n')m++;else if(!q&&v.k!='e'&&(v.k=='b'||v.k=='s'&&NR.test(v.v.trim())))m++});return N(m)}
if(n=='IF'){ar(args,2,3);return tob(ev(args[0]))?ev(args[1]):args.length>2?ev(args[2]):B(0)}
if(n=='VLOOKUP'||n=='MATCH'){let L=n=='VLOOKUP';ar(args,L?3:2,L?4:3);let v=ev(args[0]);if(v.k=='z')throw NA;let[c1,c2,r1,r2]=rb(args[1]),w=c2-c1+1,hh=r2-r1+1,k=args.length>2?gi(args[2]):1;
let ap=!L||args.length<4||tob(ev(args[3]));
if(L){if(k<1)throw VAL;if(k>w)throw REF;let ix=lookup(v,rc(args[1]).filter((_,i)=>i%w==0),ap?1:0);if(ix<0)throw NA;return val(KC(c1+k-1,r1+ix))}
if(hh>1&&w>1)throw NA;let ix=lookup(v,rc(args[1]),k>0?1:k<0?-1:0);if(ix<0)throw NA;return N(ix+1)}
if(n=='INDEX'){ar(args,2,3);let[c1,c2,r1,r2]=rb(args[0]),w=c2-c1+1,h=r2-r1+1;
let rn=gi(args[1]),cn=1;
if(args.length==3)cn=gi(args[2]);else if(h==1&&w>1){cn=rn;rn=1}
if(rn<1||cn<1)throw VAL;if(rn>h||cn>w)throw REF;return val(KC(c1+cn-1,r1+rn-1))}
if(n=='CONCAT'){ar(args,1);let s='';each(args,v=>{if(v.k=='e')throw v;s+=tot(v)});return S(s)}
if(n=='LEFT'||n=='RIGHT'){ar(args,1,2);let s=tot(ev(args[0])),m=args.length==2?gi(args[1]):1;if(m<0)throw VAL;return S(n=='LEFT'?s.slice(0,m):m?s.slice(-m):'')}
if(n=='LEN'){ar(args,1,1);return N(tot(ev(args[0])).length)}
if(n=='DATE'){ar(args,3,3);let[y,m,d]=args.map(gi);if(y<1900||y>9999)throw NUM;let s=(Date.UTC(y,m-1,d)-DB)/864e5;ck(s);return N(s)}
if(/^(YEAR|MONTH|DAY)$/.test(n)){ar(args,1,1);let t=ton(ev(args[0]));ck(t);t|=0;let q=new Date(DB+t*864e5);let m=n[0]=='M'?1:0;return N(q['getUTC'+(n[0]=='Y'?'FullYear':m?'Month':'Date')]()+m)}
throw NAM}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(let id of fs.readdirSync(I)){let ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');C=new Map();let ord=[];
for(let ln of ls){if(!ln.includes('\t'))continue;let[ref,ct]=ln.split('\t');
if(ct[0]=='='){let a=parse(ct.slice(1));C.set(ref,{f:a,r:RF});ord.push(ref)}
else C.set(ref,{v:ct[0]=="'"?S(ct.slice(1)):ct=='TRUE'?B(1):ct=='FALSE'?B(0):/^-?\d+(\.\d+)?$/.test(ct)?N(+ct):S(ct)})}
Y=new Set();for(let f of ord){let s=new Set([f]),q=[f];while(q.length){let u=q.pop();for(let w of C.get(u).r){if(C.get(w)?.f){if(w==f)Y.add(f);else if(!s.has(w)){s.add(w);q.push(w)}}}}}
let o='';for(let ref of ord){let v=raw(ref);o+=ref+'\t'+({n:''+(v.v||0),s:JSON.stringify(v.v),b:v.v?'TRUE':'FALSE',z:'0',e:v.v})[v.k]+'\n'}
fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',o)}