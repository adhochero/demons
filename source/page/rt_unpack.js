/* ---------- unpacking ---------- */
/* The world and the coven come packed at the end of this page: a plain "deflate" block, written out as text */
const PACK=(()=>{
  const inflate=(u,n)=>{const o=new Uint8Array(n);let p=0,b=0,k=0,w=0;
    const bits=c=>{while(k<c){b|=u[p++]<<k;k+=8}const v=b&(1<<c)-1;b>>>=c;k-=c;return v};
    const table=L=>{let m=1,c=0;for(const l of L)if(l>m)m=l;const T=new Uint16Array(1<<m);for(let l=1;l<=m;l++,c<<=1)for(let i=0;i<L.length;i++)if(L[i]===l){let r=0;for(let j=0;j<l;j++)r|=(c>>j&1)<<l-1-j;for(let j=r;j<1<<m;j+=1<<l)T[j]=i<<4|l;c++}return[T,(1<<m)-1]};
    const sym=T=>{while(k<15){b|=u[p++]<<k;k+=8}const v=T[0][b&T[1]];b>>>=v&15;k-=v&15;return v>>4};
    const LB=[],LX=[],DB=[],DX=[];for(let i=0,l=3;i<28;i++){LX[i]=i<4?0:(i>>2)-1;LB[i]=l;l+=1<<LX[i]}LB[28]=258;LX[28]=0;for(let i=0,d=1;i<30;i++){DX[i]=i<2?0:(i>>1)-1;DB[i]=d;d+=1<<DX[i]}
    for(let end=0;!end;){end=bits(1);const t=bits(2);
      if(t===0){k=b=0;const l=u[p]|u[p+1]<<8;p+=4;o.set(u.subarray(p,p+l),w);p+=l;w+=l;continue}
      let A,B;if(t===1){const l=new Uint8Array(288).fill(8);l.fill(9,144,256);l.fill(7,256,280);A=table(l);B=table(new Uint8Array(30).fill(5))}
      else{const a=bits(5)+257,c=bits(5)+1,h=bits(4)+4,q=new Uint8Array(19);[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15].slice(0,h).forEach(i=>q[i]=bits(3));const H=table(q),l=new Uint8Array(a+c);
        for(let i=0;i<a+c;){const s=sym(H);if(s<16)l[i++]=s;else{const v=s===16?l[i-1]:0;let r=s===16?3+bits(2):s===17?3+bits(3):11+bits(7);while(r--)l[i++]=v}}A=table(l.subarray(0,a));B=table(l.subarray(a))}
      for(;;){const s=sym(A);if(s<256)o[w++]=s;else if(s===256)break;else{let l=LB[s-257]+bits(LX[s-257]);const e=sym(B),d=DB[e]+bits(DX[e]);while(l--){o[w]=o[w-d];w++}}}}
    return o};
  return id=>{const el=document.getElementById(id),s=atob(el.textContent.trim()),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const o=inflate(u,+el.dataset.size);el.remove();return o}})();
