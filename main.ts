import{readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const f=readdirSync(I)[0];
const rows=readFileSync(I+'/'+f,'utf8').split('\n').slice(0,-1);
const key=r=>r.split('\t')[1]??'';
const dig=c=>c>='0'&&c<='9';
function cmp(a,b){let i=0,j=0;while(i<a.length&&j<b.length){const x=a[i],y=b[j];
if(dig(x)&&dig(y)){let p=i,q=j;while(p<a.length&&dig(a[p]))p++;while(q<b.length&&dig(b[q]))q++;
const u=a.slice(i,p).replace(/^0+/,'')||'0',v=b.slice(j,q).replace(/^0+/,'')||'0';
if(u.length!=v.length)return u.length-v.length;if(u!=v)return u<v?-1:1;i=p;j=q;}
else{if(x!=y)return x<y?-1:1;i++;j++;}}
return(a.length-i)-(b.length-j);}
rows.sort((a,b)=>cmp(key(a),key(b)));
writeFileSync(O+'/'+f.replace(/\.in$/,'.out'),rows.join('\n')+'\n');
