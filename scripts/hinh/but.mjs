// Bút vẽ dùng chung: số ngẫu nhiên có hạt cố định, màu chuyển, chấm tuyết, cây thông. Chạy lại luôn ra đúng một hình.
export const R=(k=7)=>()=>(k=(k*16807)%2147483647)/2147483647;
export const f=n=>Math.round(n*10)/10;
export const lg=(id,s,x2=0,y2=1)=>`<linearGradient id="${id}" x2="${x2}" y2="${y2}">${s.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a==null?'':` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
export const rg=(id,s,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${s.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a==null?'':` stop-opacity="${a}"`}/>`).join('')}</radialGradient>`;
export const dots=(n,seed,x,y,w,h,r0,r1,o0,o1,c='#fff')=>{const r=R(seed);return `<g fill="${c}">${Array.from({length:n},()=>`<circle cx="${f(x+r()*w)}" cy="${f(y+r()*h)}" r="${f(r0+r()*(r1-r0))}" opacity="${f(o0+r()*(o1-o0))}"/>`).join('')}</g>`};
export const pine=(x,y,h,c,snow)=>{let a=`M${x} ${y-h}`,b='',s='';const n=5;for(let i=0;i<n;i++){const w=h*(.1+.052*i),t=y-h+h*(i+1)/(n+.35);a+=`L${f(x+w)} ${f(t)}L${f(x+w*.45)} ${f(t-h*.035)}`;b=`L${f(x-w*.45)} ${f(t-h*.035)}L${f(x-w)} ${f(t)}`+b;if(snow)s+=`M${f(x-w*.86)} ${f(t-h*.02)}Q${f(x-w*.4)} ${f(t-h*.13)} ${x} ${f(t-h*.17)}Q${f(x-w*.1)} ${f(t-h*.08)} ${f(x-w*.3)} ${f(t-h*.05)}z`}
 return `<path d="M${x-h*.025} ${y}V${f(y-h*.1)}h${f(h*.05)}V${y}z${a}${b}z" fill="${c}"/>${snow?`<path d="${s}" fill="${snow}"/>`:''}`};
export const rows=(n,seed,x0,x1,y,h0,h1,c,snow)=>{const r=R(seed);return Array.from({length:n},(_,i)=>pine(f(x0+(x1-x0)*(i+r()*.7)/n),f(y+r()*14),f(h0+r()*(h1-h0)),c,snow)).join('')};
export const roi=c=>`<g class="fx-snow">${c}<g transform="translate(0 -900)">${c}</g></g>`;
export const toi=(id,o=.6)=>`<defs>${rg(id,[[.55,'#05040c',0],[1,'#05040c',o]],.5,.46,.78)}</defs><rect width="1600" height="900" fill="url(#${id})"/>`;
