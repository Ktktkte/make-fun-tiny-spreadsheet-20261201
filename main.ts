import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',D0=Date.UTC(1899,11,30),L='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const E=c=>({e:c});
const TN=v=>{if(typeof v!='string')return v==null?0:typeof v=='number'?v:v?1:0;let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1).trim();if(!/^[+-]?[\d.eE]+$/.test(s)||+s!==+s)throw E('#VALUE!');return p?+s/100:+s;};
const TT=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const TB=v=>{if(typeof v!='string')return v==null?false:+v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??(()=>{throw E('#VALUE!')})();};
const NZ=(v,o)=>v??(typeof o=='number'?0:typeof o=='string'?'':false);
const RK=v=>({number:0,string:1}[typeof v]??2);
const CMP=(a,b)=>{a=NZ(a,b);b=NZ(b,a);let x=RK(a),y=RK(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const PA=r=>[r.charCodeAt(0)-65,+r.slice(1)];
let cells={},ords=[],cyc={},S='',P=0,DE=[];
const pk=()=>{while(S[P]==' ')P++;return S[P];};
function BL(f,o){let l=f();for(;;){let c=pk();if(o.indexOf(c)<0)break;P++;let r=f(),K=l;l=()=>OP(c,K(),r());}return l;}
function pC(){let l=pK(),m;for(;;){if(!(m=/^\s*(<=|>=|<>|=|<|>)/.exec(S.slice(P))))break;P+=m[0].length;let r=pK(),o=m[1],K=l;l=()=>OP(o,K(),r());}return l;}
const pK=()=>BL(pA,'&'),pA=()=>BL(pM,'+-'),pM=()=>BL(pW,'*/'),pW=()=>BL(pS,'^');
function pS(){let c=pk();if(c=='-'){P++;let x=pS();return()=>-TN(x());}if(c=='+')return P++,pS();return pP();}
function pP(){let l=pR();while(pk()=='%'){let x=(P++,l);l=()=>TN(x())/100;}return l;}
function RF(){let m=/^\$?[A-Z]\$?\d+/i.exec(S.slice(P));if(!m)return'';P+=m[0].length;let r=m[0].replace(/\$/g,'').toUpperCase();return r[0]+ +r.slice(1);}
function pR(){let c=pk();if(c=='"'){P++;let m=/^((?:""|[^"])*)"/.exec(S.slice(P));P+=m[0].length;return()=>m[1].replace(/""/g,'"');}let g=/^\d+(\.\d+)?/.exec(S.slice(P));if(g){P+=g[0].length;return()=>+g[0];}if(c=='('){let n=(P++,pC());pk();P++;return n;}let r=RF();if(r){if(pk()==':'){P++;pk();let A=PA(r),B=PA(RF()),q=[],t;for(let k=0;k<2;k++)A[k]>B[k]&&(t=A[k],A[k]=B[k],B[k]=t);for(let y=A[1];y<=B[1];y++)for(let x=A[0];x<=B[0];x++)q.push(L[x]+y);DE.push(...q);let u=()=>{throw E('#VALUE!')};u.ref=q;return u;}DE.push(r);let t=()=>CV(r);t.ref=[r];return t;}let m=/^[A-Z]+/i.exec(S.slice(P));if(m){P+=m[0].length;let w=m[0].toUpperCase();if(pk()=='('){P++;let a=[];for(;pk()!=')';a.push(pC()))if(pk()==',')P++;pk();P++;return()=>FN(w,a);}return{TRUE:()=>true,FALSE:()=>false}[w]??(()=>{throw E('#NAME?')});}return()=>{throw E('#NAME?');};}
const OP=(o,a,b)=>{if(o=='&')return TT(a)+TT(b);if('+-*/^'.indexOf(o)<0){let c=CMP(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}let x=TN(a),y=TN(b);if(o=='^'&&x==0&&y<=0||o=='/'&&y==0)throw E(o=='^'&&y==0?'#NUM!':'#DIV/0!');let r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:Math.pow(x,y);if(!isFinite(r))throw E('#NUM!');return r;};
const CV=r=>{let c=cells[r];if(!c)return null;if(c.v!==undefined)return c.v;if(cyc[r])throw E('#CIRC!');if(c.m!==undefined){if(c.m&&c.m.e)throw c.m;return c.m;}try{return c.m=c.f();}catch(e){c.m=e;throw e;}};
const CZ=r=>{try{return CV(r);}catch{return null;}};
const FV=r=>{let v;try{v=CV(r);}catch(e){return e.e||'#VALUE!';}return v==null?'0':typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v);};
const IN=a=>Math.trunc(TN(a()));
const IT=(a,f)=>{for(let n of a){if(n.ref)for(let x of n.ref)f(CV(x),1);else f(n(),0);}};
const AGG=(f,a)=>{let s=[],t=0;IT(a,(v,r)=>{let w=r?typeof v=='number'?v:null:TN(v);if(w!=null){s.push(w);t+=w;}});if((f[0]=='S'||f[0]=='A')&&!isFinite(t))throw E('#NUM!');if(f=='AVERAGE'&&!s.length)throw E('#DIV/0!');return f=='SUM'?t:f=='AVERAGE'?t/s.length:s.length?Math[f=='MIN'?'min':'max'](...s):0;};
const CNT=a=>{let k=0;for(let n of a){if(n.ref){for(let x of n.ref)if(typeof CZ(x)=='number')k++;}else try{let v=n();if(v!=null){typeof v=='string'&&TN(v);k++;}}catch{}}return k;};
const LK=(v,g,n,t)=>{let l=-1;for(let i=0;i<n;i++){let c=g(i);if(c==null||typeof c!=typeof v)continue;let d=CMP(c,v);if(!t){if(!d)return i;continue;}if(d>0&&t>0||d<0&&t<0)break;l=i;}return l;};
const VR=a=>{let v=a[0](),q=a[1].ref;return[v,PA(q[0]),PA(q.at(-1))];};
const VL=a=>{let[v,A,B]=VR(a),c=IN(a[2]),p=a[3]?TB(a[3]()):true;if(c>B[0]-A[0]+1)throw E('#REF!');let i=LK(v,j=>CZ(L[A[0]]+(A[1]+j)),B[1]-A[1]+1,p?1:0);if(i<0)throw E('#N/A');return CV(L[A[0]+c-1]+(A[1]+i));};
const IX=a=>{let q=a[0].ref,A=PA(q[0]),B=PA(q.at(-1)),h=B[1]-A[1]+1,w=B[0]-A[0]+1,rw,cl,z=IN(a[1]);a.length==2&&h==1&&w>1?(cl=z,rw=1):(rw=z,cl=a.length==2?1:IN(a[2]));if(rw>h||cl>w)throw E('#REF!');return CV(L[A[0]+cl-1]+(A[1]+rw-1));};
const MT=a=>{let[v,A,B]=VR(a),t=a[2]?Math.sign(IN(a[2])):1;let s=[];for(let y=A[1];y<=B[1];y++)for(let x=A[0];x<=B[0];x++)s.push(CZ(L[x]+y));let i=LK(v,j=>s[j],s.length,t);if(i<0)throw E('#N/A');return i+1;};
const CC=a=>{let s='';IT(a,v=>{s+=TT(v);});return s;};
const LR=(f,a)=>{let t=TT(a[0]()),n=1;if(a.length==2)n=IN(a[1]);return f=='LEFT'?t.slice(0,n):n==0?'':t.slice(-n);};
const DT=a=>{let[y,m,d]=a.map(IN),s=(Date.UTC(y,m-1,d)-D0)/864e5;if(s<61||s>2958465)throw E('#NUM!');return s;};
const YMD=(f,a)=>{let s=IN(a[0]);if(s<61||s>2958465)throw E('#NUM!');let d=new Date(D0+s*864e5);return d[f=='YEAR'?'getUTCFullYear':f=='MONTH'?'getUTCMonth':'getUTCDate']()+(f=='MONTH'?1:0);};
const M={SUM:a=>AGG('SUM',a),AVERAGE:a=>AGG('AVERAGE',a),MIN:a=>AGG('MIN',a),MAX:a=>AGG('MAX',a),COUNT:CNT,IF:a=>{let c=TB(a[0]());return c?a[1]():a.length==3?a[2]():false;},VLOOKUP:VL,INDEX:IX,MATCH:MT,CONCAT:CC,LEFT:a=>LR('LEFT',a),RIGHT:a=>LR('RIGHT',a),LEN:a=>TT(a[0]()).length,DATE:DT,YEAR:a=>YMD('YEAR',a),MONTH:a=>YMD('MONTH',a),DAY:a=>YMD('DAY',a)};
const FN=(f,a)=>(M[f]||(()=>{throw E('#NAME?')}))(a);
function WB(t){cells={};ords=[];cyc={};for(let[,r,c]of t.matchAll(/^([A-Z]\d+)\t(.*)$/gm)){if(c[0]=='='){DE=[];S=c.slice(1);P=0;cells[r]={f:pC(),d:DE};ords.push(r);}else cells[r]={v:c[0]=="'"?c.slice(1):{TRUE:true,FALSE:false}[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c)};}for(let f of ords){let s={},q=[f];while(q.length){let x=q.pop();for(let y of cells[x].d)if(y==f)cyc[f]=1;else if(!s[y]&&cells[y]?.f)s[y]=1,q.push(y);}}return ords.map(r=>r+'\t'+FV(r)+'\n').join('');}
for(let id of readdirSync(I)){let o=O+'/'+id,i=I+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',WB(readFileSync(i+'/workbook.txt','utf8')));}
