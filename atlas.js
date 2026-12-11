/* Four independent diagrams, one shared catalog. No framework or network required. */
(() => {
 'use strict';
 // System, year, use, host CPU, CPU count, NPU family, NPU count, DRAM, compute racks.
 const products=[
 ['Atlas 800（3000）',2019,'推理、视频分析','鲲鹏 920',2,'310',32,'DDR4'],
 ['Atlas 800（9000）',2019,'模型训练','鲲鹏 920',4,'910A',8,'DDR4'],
 ['Atlas 800（3010）',2020,'推理、视频分析','Intel Xeon',2,'310',28,'DDR4'],
 ['Atlas 800（9010）',2020,'模型训练','Intel Xeon',2,'910A',8,'DDR4'],
 ['Atlas 800T A2',2023,'训练、模型开发','鲲鹏 920',4,'910B',8,'DDR4'],
 ['Atlas 800I A2',2024,'大模型推理','鲲鹏 920',4,'910B',8,'DDR4'],
 ['Atlas 800T A3',2025,'预训练、后训练','鲲鹏 920',4,'910C',8,'DDR5'],
 ['Atlas 800I A3',2025,'大模型推理','鲲鹏 920',4,'910C',8,'DDR5'],
 ['Atlas 900 A3 SuperPoD',2025,'分布式训练、推理','鲲鹏 920',192,'910C',384,'DDR5',12],
 ['Atlas 850',2025,'后训练、预填充','鲲鹏 950',2,'950PR',8,'DDR5'],
 ['Atlas 850E',2026,'训练、推理解码','鲲鹏 950',2,'950DT',8,'DDR5'],
 ['Atlas 650',2026,'训练、推理','鲲鹏 950',2,'950PR',8,'DDR5'],
 ['Atlas 650E',2026,'训练、推理','鲲鹏 950',2,'950DT',8,'DDR5'],
 ['Atlas 950 SuperPoD',2026,'分布式训练、推理','鲲鹏 950',256,'950DT',1024,'DDR5',16]
 ];
 const families={
 '310':{dies:1,mem:'LPDDR4X',gen:1,sku:[['310 · 初代',2]]},
 '910A':{dies:1,mem:'HBM2',gen:1,sku:[['910A · 32 核版',32],['910A · 30 核版',30]]},
 '910B':{dies:1,mem:'HBM',gen:2,sku:[['910B4',20],['910B3',20],['910B2',24],['910B1',24]]},
 '910C':{dies:2,mem:'HBM',gen:2,sku:[['910C · 9362（赛用）',40],['910C · 9372',40],['910C · 9381',48],['910C · 9382',48],['910C · 9391',48],['910C · 9392',48]]},
 '950PR':{dies:2,mem:'HBM · HiBL 1.0',gen:3,banks:8,sku:[['950PR · 32 Cube',32],['950PR · 28 Cube',28]]},
 '950DT':{dies:2,mem:'HBM · HiZQ 2.0',gen:3,banks:4,sku:[['950DT · 36 Cube',36],['950DT · 32 Cube',32],['950DT · 28 Cube',28]]}
 };
 const devices=Object.keys(families);

 function mount(root) {
 const get = selector => root.querySelector(selector);
 const layer = {system:0, cpu:3, npu:1, core:2}[root.id];
 const svg = get('.atl-fig'), reference = get('[data-reference]');
 const sys = get('[data-product]'), spec = get('[data-variant]');
 const coreMenu = get('[data-core]'), topicMenu = get('[data-topic]');
 let width=0,body='',desc='',info='',foot='';
 let product=6,family='910C',version=0,core='a2',topic='diagram';

 if (sys) {
   if (layer===3) {
     const byHost=new Map();
     products.forEach(([model,,,cpu,count,,,ram],k)=>{
       const key=cpu+' × '+count+' · '+ram;
       if(!byHost.has(key)){
         const group=document.createElement('optgroup');
         group.label=key;byHost.set(key,group);sys.append(group);
       }
       byHost.get(key).append(new Option(model,String(k)));
     });
   } else {
     products.forEach(([model],k)=>sys.add(new Option(model,String(k))));
   }
   sys.value=String(product);
 }
 if (spec) {
   devices.forEach(key=>{
     const group=document.createElement('optgroup');
     group.label='昇腾 '+key;
     families[key].sku.forEach(([name],i)=>group.append(new Option(name,key+'-'+i)));
     spec.append(group);
   });
   spec.value=family+'-'+version;
 }

 const bg='var(--background)',ink='var(--foreground)',wire='var(--wire)',line='var(--trace)',host='var(--host)',dev='var(--dev)',vec='var(--vec)',cube='var(--cube)';
 const mix=(c,p)=>'color-mix(in srgb,'+c+' '+p+'%,var(--background))';
 const fm=n=>n.toLocaleString('en-US');
 const rect=(x,y,w,h,fill,r=5,s='none',sw=1)=>{body+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+sw+'"/>'};
 const path=(d,s=line,sw=1,fill='none')=>{body+='<path d="'+d+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+sw+'"/>'};
 const dot=(x,y,r,fill)=>{body+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'};
 const txt=(x,y,text,style='',align='middle')=>{body+='<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" dominant-baseline="central" class="'+(style==='sub'?'atl-cap text-small':style==='b'?'atl-em':style==='s'?'text-small':'')+'">'+text+'</text>'};
 const rule=(x1,y1,x2,y2,c=line,t=1)=>path('M'+x1+' '+y1+'L'+x2+' '+y2,c,t);
 function link(x1,y1,x2,y2,both=false,c=line){
   const a=Math.atan2(y2-y1,x2-x1),cos=Math.cos(a),sin=Math.sin(a);
   function head(x,y,k){const u=5*cos*k,v=5*sin*k;path('M'+(x-u-v*.65)+' '+(y-v+u*.65)+'L'+x+' '+y+'L'+(x-u+v*.65)+' '+(y-v-u*.65),c,1.35)}
   rule(x1,y1,x2,y2,c,1.35);head(x2,y2,1);if(both)head(x1,y1,-1);
 }
 function frame(x,y,w,h,col,title,sub=''){
   rect(x,y,w,h,mix(col,3),10,mix(col,40));
   path('M'+x+' '+(y+33)+'v-23q0-10 10-10h'+(w-20)+'q10 0 10 10v23Z','none',0,mix(col,13));
   rect(x+12,y+10,4,13,mix(col,81),2);
   txt(x+23,y+16.5,title,'b','start');if(sub)txt(x+w-12,y+16.5,sub,'sub','end');
 }
 function tag(x,y,w,h,col,name,detail='',mode=0){
   rect(x,y,w,h,mix(col,mode?15:8),5,mix(col,mode?38:26));
   txt(x+w/2,y+h/2-(detail?9:0),name,'b');if(detail)txt(x+w/2,y+h/2+10,detail,'sub');
 }
 function chip(x,y,w,h,c,label){
   for(let off=9;off<w-6;off+=7){rule(x+off,y-2,x+off,y+1,mix(c,49),1.4);rule(x+off,y+h-1,x+off,y+h+2,mix(c,49),1.4)}
   for(let off=8;off<h-5;off+=7){rule(x-2,y+off,x+1,y+off,mix(c,49),1.4);rule(x+w-1,y+off,x+w+2,y+off,mix(c,49),1.4)}
   rect(x,y,w,h,mix(c,11),4,mix(c,45));
   rect(x+5,y+5,w-10,h-10,mix(c,6),2,mix(c,25));
   dot(x+4,y+4,1.1,mix(c,75));txt(x+w/2,y+h/2,label,w<60?'s':'b');
 }
 function dimm(cx,cy,w,c){
   const x=cx-w/2,y=cy-10;
   rect(x,y,w,20,mix(c,16),2,mix(c,48));
   const n=8,dx=(w-8)/n;
   for(let i=0;i<n;i++)rect(x+5+i*dx,y+4,dx-2.5,10,mix(c,56),1);
   for(let i=4;i<w-3;i+=3)if(Math.abs(i-w*.55)>2)rule(x+i,y+17,x+i,y+20,mix(c,64));
   rect(x+w*.55-1,y+17,3,4,bg,0);
 }
 function hbm(cx,cy,c,size=1){
   const w=18*size,h=6*size;
   for(let i=3;i>=0;i--){const y=cy+i*4*size-6*size;
     path('M'+(cx-w)+' '+y+'l'+w+' '+(-h)+'l'+w+' '+h+'v'+(3*size)+'l'+(-w)+' '+h+'l'+(-w)+' '+(-h)+'Z',mix(c,55),.8,mix(c,27));
     path('M'+(cx-w)+' '+y+'l'+w+' '+(-h)+'l'+w+' '+h+'l'+(-w)+' '+h+'Z',mix(c,55),.8,mix(c,9));
   }
 }
 function rackrow(y,racks){
   const gap=3,offset=10,w=Math.min(25,(width-12-2*offset-(racks+3)*gap)/(racks+4)),span=(racks+4)*(w+gap)-gap+2*offset;
   let x=(width-span)/2;
   for(let j=0;j<racks+4;j++){
     if(j===racks/2||j===racks/2+4)x+=offset;
     const bus=j>=racks/2&&j<racks/2+4,co=bus?ink:dev;
     rect(x,y,w,36,mix(co,8),2,mix(co,50));
     for(let h=4;h<32;h+=bus?7:5)rect(x+2,y+h,w-4,bus?4:2.6,mix(co,bus?36:46),.5);
     x+=w+gap;
   }
   txt(width/2,y+52,racks+' 个计算柜  ·  4 个互联柜  ·  全系统合计','sub');
 }
 function overview(){
   const [name,year,use,cpu,ncpu,key,n,,racks]=products[product],f=families[key];
   const small=width<602,is310=key==='310',a3=key==='910C',is950=f.gen===3;
   const dw=small?width-4:Math.round((width-82)*.61),hw=small?dw:width-dw-82;
   const top=racks?75:3,hx=2,dx=small?2:width-dw-2,h=racks?196:231,hh=small?160:h,dy=small?top+hh+54:top;
   if(racks)rackrow(3,racks);
   function side(x,y,w,height,hostSide){
     const col=hostSide?host:dev;
     const count=hostSide?ncpu:(is310?n/4:n);
     const unit=is310?'卡':a3?'模组':'NPU';
     const mid=x+w/2;
     frame(x,y,w,height,col,hostSide?'Host · 主机侧':'Device · 设备侧',hostSide?'CPU':is310?'推理卡':a3?'HiAM':'NPU');
     const title=hostSide?cpu+' × '+fm(ncpu):is310?'Atlas 300I × '+count:'昇腾 '+key+' × '+fm(n);
     txt(mid,y+55,title,'b');
     const a=y+78,b=y+height-41;
     if(racks){
       const gx=Math.min(150,w-32),gy=small&&hostSide?28:58,ac=(a+b)/2;
       for(let z=2;z>0;z--)rect(mid-gx/2+4*z-4,ac-gy/2-4*z+4,gx,gy,mix(col,7),4,mix(col,44));
       chip(mid-gx/2-4,ac-gy/2+4,gx,gy,col,hostSide?'CPU × '+fm(ncpu):'NPU × '+fm(n));
     } else {
       const nx=hostSide?(small?count:2):4,ny=Math.ceil(count/nx),xgap=10,ygap=12;
       const cw=Math.min(hostSide?91:88,(w-28-xgap*(nx-1))/nx),ch=Math.min(49,(b-a-ygap*(ny-1))/ny);
       const oy=(a+b-(ch*ny+(ny-1)*ygap))/2;
       for(let i=0;i<count;i++){
         const r=Math.floor(i/nx),c=i%nx;
         const ox=mid-(cw*nx+(nx-1)*xgap)/2;
         chip(ox+c*(cw+xgap),oy+r*(ch+ygap),cw,ch,col,(hostSide?'CPU':unit)+' '+i);
       }
     }
     let bus=hostSide?(cpu==='鲲鹏 950'?'鲲鹏 950 平台':cpu==='Intel Xeon'?'双路主机':racks?'节点内 CPU 互联':'CPU 间 HCCS 互联'):
       is310?'每卡 4 颗昇腾 310，共 '+n+' 颗':key==='910A'?'4 颗一组 HCCS，组间 PCIe':is950?'NPU 间灵衢互联':racks?'节点内外经灵衢互联':a3?'模组间 HCCS 互联':product===5?'NPU 互联配置示例':'NPU 间 HCCS 互联';
     txt(mid,y+height-21,bus,'sub');
   }
   side(hx,top,hw,hh,true);side(dx,dy,dw,h,false);
   const linkName=is950?'灵衢':racks?'系统互联':a3?'主机传输':'PCIe';
   if(small){link(width/2,top+hh+9,width/2,dy-9,true);txt(width/2+12,dy-27,linkName,'sub','start')}
   else {const yy=top+(h+37)/2;link(hw+11,yy,dx-9,yy,true);txt((hw+2+dx)/2,yy-16,linkName,'sub')}
   info=year+' · '+(racks?'超节点':is950&&product<=10?'单框示例':'单机示例')+' · '+use;
   foot=is310?fm(n)+' 颗 310，共 '+fm(n)+' 个计算 Die':fm(n)+(a3?' 个模组':' 颗 NPU')+' · 每'+(a3?'模组':'颗')+' '+f.dies+' 个计算 Die · 共 '+fm(n*f.dies)+' 个';

   desc=name+'，'+cpu+' 共 '+ncpu+' 颗，昇腾 '+key+' 共 '+n+(a3?' 个模组。':' 颗。')+foot;
   return dy+h+3;
 }
 function hostMemory(){
   const [name,,,cpu,ncpu,,,ddr,racks]=products[product];
   const narrow=width<539,gap=narrow?38:82,span=(width-gap-4)/2,mid=width/2;
   const pad=narrow?7:12,base=3,chipH=232,memY=base+chipH+47,memH=narrow?92:74;
   const inter=cpu==='鲲鹏 920'?'HCCS':'CPU 互联';
   info=cpu+' × '+fm(ncpu)+(racks?' · 以一对 CPU 为例':ncpu>2?' · 展开其中 2 颗':' · 双路示意');
   for(let i=0;i<2;i++){
     const x=i?width-span-2:2,cx=x+span/2,bw=span-2*pad;
     frame(x,base,span,chipH,host,'CPU '+i,narrow?'':cpu);
     const coreY=base+44,coreX=x+pad;
     rect(coreX,coreY,bw,77,mix(host,6),6,mix(host,28));
     txt(cx,coreY+15,'单个 CPU 核','sub');
     if(narrow){
       txt(cx,coreY+37,'寄存器','b');txt(cx,coreY+59,'L1 / L2 缓存','s');
     }else{
       const iw=(bw-24)/2;
       tag(coreX+8,coreY+30,iw,38,host,'寄存器');
       tag(coreX+16+iw,coreY+30,iw,38,host,'L1 / L2 缓存');
     }
     tag(coreX,base+132,bw,37,host,narrow?'L3 缓存':'L3 缓存 · 多核共享');
     tag(coreX,base+181,bw,38,host,'内存控制器','',1);
     rule(cx,base+121,cx,base+132,wire);rule(cx,base+169,cx,base+181,wire);
     link(cx,base+chipH+7,cx,memY-7,true);
     if(!narrow)txt(cx+10,memY-24,'内存通道','sub','start');
     rect(x,memY,span,memH,mix(host,5),7,mix(host,36));
     if(narrow){
       dimm(cx,memY+19,Math.min(78,bw-12),host);
       txt(cx,memY+47,ddr+' 内存条','b');
       txt(cx,memY+71,'CPU '+i+' 本地','sub');
     }else{
       dimm(cx-62,memY+36,75,host);
       txt(cx+44,memY+26,ddr+' 主存','b');
       txt(cx+44,memY+48,'CPU '+i+' 本地内存','sub');
     }
   }
   const yy=base+149;
   link(2+span+6,yy,width-span-8,yy,true);
   txt(mid,yy-18,narrow?'互联':inter,'sub');
   foot='主板上的 '+ddr+' 内存条按 CPU 分组连接。';

   desc=name+'，'+info+'。CPU 内部有寄存器、L1、L2、L3 缓存和内存控制器。CPU 0 和 CPU 1 分别通过内存通道连接到各自的本地 '+ddr+' 内存条。';
   return memY+memH+3;
 }
 function coremarks(x,y,w,h,n,col,paired=false){
   const rows=n<=4?1:n>24?4:2,cols=Math.ceil(n/rows);
   const unit=Math.min(23,(w+3)/cols-3,(h+3)/rows-3),wide=cols*(unit+3)-3,high=rows*(unit+3)-3;
   for(let i=0;i<n;i++){
     const xx=x+(w-wide)/2+(i%cols)*(unit+3),yy=y+(h-high)/2+Math.floor(i/cols)*(unit+3);
     if(paired){rect(xx,yy,unit,unit,mix(ink,6),2,wire);rect(xx+1,yy+1,(unit-3)/2,unit-2,mix(vec,65),1);rect(xx+unit/2+.5,yy+1,(unit-3)/2,unit-2,mix(cube,65),1)}
     else rect(xx,yy,unit,unit,mix(col,65),1.2);
   }
 }
 function calcArea(x,y,w,f,cc,vc,t){
   const cx=x+w/2;
   if(f.gen===1){
     tag(x,y,w,35,dev,'L2 Cache · 共享 SRAM');
     coremarks(x+10,y+51,w-20,82,cc,vec,true);
     txt(cx,y+155,'耦合式 AI Core × '+cc,'b');
     txt(cx,y+178,'每核含向量单元和矩阵单元','sub');
   }else{
     if(t)tag(x,y-4,w,47,dev,'L2 Cache',t);
     else tag(x,y,w,35,dev,'L2 Cache · 共享 SRAM');
     const step=w<264?0:6,unit=(w-step)/2;
     [vec,cube].forEach((c,k)=>{
       const left=x+k*(unit+step),n=k?cc:vc;
       rect(left,y+51,unit,121,mix(c,6),6,mix(c,25));
       txt(left+unit/2,y+71,(k?'AIC':'AIV')+' × '+n,'b');
       coremarks(left+6,y+87,unit-12,51,n,c);
       txt(left+unit/2,y+153,k?'矩阵核':'向量核','sub');
     });
   }
 }
 function single(){
   const f=families[family],[sku,cc]=f.sku[version],vc=cc*(f.gen===1?1:2),newer=f.gen===3;
   const left=2,w=width-4,mid=width/2,compact=width<558;
   const memLabel=family==='310'?'LPDDR4X':newer?f.mem+' × '+f.banks:family==='910A'?'HBM2 × 4 · 高带宽内存':'HBM · 高带宽内存';
   function memory(x,y,mw,txtLabel,size=''){
     rect(x,y,mw,51,mix(dev,7),7,mix(dev,32));
     if(family==='310')chip(x+mw/2-93,y+11,47,29,dev,'RAM');else hbm(x+mw/2-(txtLabel.length>13?102:82),y+24,dev,.88);
     txt(x+mw/2+21,y+(size?16:26),txtLabel,'b');
     if(size)txt(x+mw/2+21,y+36,size,'sub');
   }
   const isC=family==='910C',race=isC&&version===0;
   let h=0;
   if(isC&&compact){
     const span=(width-44)/2;
     for(let i=0;i<2;i++){
       const x=i?width-2-span:2,cx=x+span/2;
       rect(x,3,span,70,mix(dev,7),7,mix(dev,32));
       hbm(cx,race?17:23,dev,.82);
       txt(cx,race?39:54,'本地 HBM','b');
       if(race)txt(cx,58,'64 GiB','sub');
       link(cx,80,cx,105,true);
       frame(x,112,span,195,dev,'计算 Die '+i);
       tag(x+7,151,span-14,44,dev,'L2 Cache',race?'168 MiB':'');
       tag(x+7,201,span-14,43,vec,'AIV × '+vc/2);
       tag(x+7,254,span-14,42,cube,'AIC × '+cc/2);
     }
     link(span+8,211,width-span-8,211,true);txt(mid,194,'SIO','sub');h=310;
   }else if(isC){
     const span=(width-68)/2;
     for(let i=0;i<2;i++){
       const x=i?width-2-span:2;
       memory(x,3,span,'Die '+i+' 本地 HBM',race?'64 GiB':'');
       link(x+span/2,60,x+span/2,83,true);
       frame(x,89,span,230,dev,'计算 Die '+i,'单 Die 核数');
       calcArea(x+10,134,span-20,f,cc/2,vc/2,race?'168 MiB':'');
     }
     link(span+10,200,width-span-10,200,true);txt(mid,183,'SIO','b');h=322;
   }else if(newer){
     rect(left,3,w,78,mix(dev,6),7,mix(dev,30));
     txt(mid,20,memLabel,'b');
     const pitch=Math.min(50,(w-18)/f.banks),sw=(w-74)/2;
     for(let k=0;k<f.banks;k++)hbm(mid+(k-(f.banks-1)/2)*pitch,52,dev,Math.min(1,pitch/43));
     frame(left,119,w,271,dev,'AI Die × 2',compact?'核数合计':'两个计算 Die 的核数合计');
     for(let i=0;i<2;i++){
       const x=left+12+i*(sw+50),cx=x+sw/2;
       link(cx,87,cx,113,true);
       tag(x,162,sw,34,dev,'AI Die '+i);
       link(cx,396,cx,420,true);
       tag(left+i*(w+12)/2,426,(w-12)/2,54,host,'IO Die '+i,compact?'对外通信':'灵衢互联 · PCIe');
     }
     txt(mid,100,'内存接口','sub');txt(mid,407,'D2D','sub');
     link(mid-19,179,mid+19,179,true);
     tag(left+12,206,w-24,36,dev,'L2 Cache · 统一访问');
     for(let i=0;i<2;i++){
       const ry=252+66*i,co=i?cube:vec,num=i?cc:vc,k=compact?85:141;
       rect(left+12,ry,w-24,58,mix(co,6),6,mix(co,26));
       txt(left+24,ry+29,(i?'AIC':'AIV')+(compact?'':i?' 矩阵核':' 向量核')+' × '+num,'b','start');
       coremarks(left+12+k,ry+6,w-36-k,46,num,co);
     }
     h=483;
   }else{
     memory(left,3,w,memLabel,family==='310'?'每卡共 32 GB':'');link(mid,60,mid,82,true);
     frame(left,88,w,242,dev,'计算 Die 0',f.gen===1?'耦合式':'分离式');
     calcArea(14,134,width-28,f,cc,vc);h=333;
     if(family==='910A'){link(mid,337,mid,357,true);tag(left,363,w,53,host,'IO Die · Nimbus V3','对外通信');h=419}
   }
   if(isC||family==='910B'){txt(mid,h+13,'计算与存储示意 · 未单列 IO Die','sub');h+=28}
   const refs=products.filter(p=>p[5]===family).map(p=>p[0].replace('Atlas ','').replace(' SuperPoD',' 超节点'));
   info=(width<405?'关联机型':family+' 系列整机')+' · '+refs.join('、');
   foot=f.gen===1?'单颗 '+family+' 含 '+cc+' 个耦合式 AI Core':(isC?'单模组':'单颗 NPU')+' · '+f.dies+' 个计算 Die · '+vc+' AIV + '+cc+' AIC';
   desc=sku+'。'+info+'。'+foot+'。'+f.mem+(newer?'，配备两个 IO Die。':family==='910A'?'，配备 Nimbus V3。':'。');
   return h;
 }
 const capacities={
   mini:['256 KiB','','','','',''],
   max:['256 KiB','1 MiB','64 KiB','256 KiB','',''],
   a2:['192 KiB','512 KiB','64 KiB','128 KiB','1 KiB','2 KiB'],
   a5:['256 KiB','512 KiB','64 KiB','256 KiB','4 KiB','4 KiB']
 };
 function coupled(){
   const mini=core==='mini',narrow=width<475,[ub,l1,ab,c]=capacities[core];
   const w=width-4,mid=width/2,gap=narrow?30:68,span=(width-28-gap)/2;
   const l=14,r=mid+gap/2,vl=l+span/2,cr=r+span/2,half=(span-6)/2;
   frame(2,3,w,467,dev,'耦合式 AI Core',mini?'310 · Mini':'910 · Max');
   tag(14,47,width-28,40,dev,narrow?'GM · 核外全局内存':'GM · 全局内存访问可经过核外 L2 Cache');
   tag(l,125,span,53,vec,narrow?'UB':'UB · 向量缓冲',ub||'向量缓冲');
   tag(r,125,span,53,cube,narrow?'L1':'L1 · 矩阵暂存',l1||'矩阵暂存');
   for(const [x,out] of [[l+13,false],[l+span-13,true],[cr,false]]){
     link(x,out?121:91,x,out?91:121,false,out?mix(vec,76):line);
     txt(x+(out?-6:6),106,out?'MTE3':'MTE2','sub',out?'end':'start');
   }
   link(r-4,151,l+span+4,151);
   if(!narrow)txt(mid,138,'MTE1','sub');
   for(let i=0;i<2;i++){
     const bx=r+(half+6)*i,cx=bx+half/2;
     link(cx,182,cx,208);
     tag(bx,212,half,49,cube,i?'L0B':'L0A',ab||(i?'右矩阵':'左矩阵'));
     link(cx,265,cx,283);
   }
   txt(cr,195,'MTE1','sub');
   tag(r,287,span,48,cube,'Cube','矩阵乘加',1);
   link(cr,339,cr,359);
   tag(r,363,span,49,cube,'L0C',c||'矩阵累加');
   link(r-4,388,l+span+4,388);
   tag(l,349,span,63,vec,'Vector','SIMD 向量计算',1);
   link(vl,182,vl,345,true,mix(vec,71));
   txt(vl+9,254,'读写','sub','start');
   txt(vl+9,273,'UB','sub','start');
   tag(l,423,width-28,36,host,narrow?'共享 Scalar · 指令分发与标量计算':'共享 Scalar · 取指、标量运算、指令分发和同步');
   foot=mini?'初代 310 已核实 UB 容量，L1 和 L0 只标功能。':'矩阵结果经 Vector 送入 UB，再由 MTE3 写回 GM。';
   desc=info+'。同一 AI Core 中的 Cube 和 Vector 共享 Scalar。GM 到 L1，L1 到 L0A 和 L0B，Cube 计算后经 L0C、Vector、UB 写回 GM。';
   return 473;
 }
 function external(y){
   tag(2,y,width-4,37,dev,width<462?'GM · 全局内存　｜　核外 L2 缓存':'GM · 全局内存　　｜　　L2 Cache · 核外共享缓存');
 }
 function flowFrame(x,y,w,h,col,label){
   rect(x,y,w,h,mix(col,3),9,mix(col,38));
   rect(x+1,y+1,w-2,32,mix(col,12),8);
   txt(x+w/2,y+17,label,'b');
 }
 function gateway(x,y,ey,out,label,col){
   link(x,out?ey-4:y+4,x,out?y+4:ey-4,false,mix(col,80));
   txt(x+(out?-8:8),y+17,label,'sub',out?'end':'start');
 }
 function vectorCore(x,y,w,stack,modern){
   const cx=x+w/2,ux=x+10,vw=w-20,by=y+41,uh=50;
   const compact=stack&&!modern;
   const height=compact?175:stack?270:381;
   flowFrame(x,y,w,height,vec,compact?'':'AIV · 向量核');
   if(compact)txt(x+w*.74,y+17,'AIV · 向量核','b');
   const uw=compact?(vw-35)/2:vw;
   tag(ux,by,uw,uh,vec,compact?'UB':'UB · 向量缓冲',capacities[core][0]);
   gateway(ux+10,y-34,by,false,'MTE2',vec);
   if(compact){
     const ra=ux+uw-10;
     link(ra,by-4,ra,y-30,false,mix(vec,80));
     txt(ra+7,y-17,'MTE3','sub','start');
   }else gateway(ux+uw-10,y-34,by,true,'MTE3',vec);
   if(compact){
     const vx=x+w-10-uw;
     link(ux+uw+4,by+25,vx-4,by+25,true,mix(vec,75));
     tag(vx,by,uw,uh,vec,'Vector','SIMD',1);
   }else if(modern){
     const heightRF=stack?42:47,ry=y+(stack?113:123),vy=ry+heightRF+(stack?21:30);
     const rw=stack?(vw-36)/2:vw;
     if(stack){
       link(ux+rw/2,by+uh+4,ux+rw/2,ry-4,true);
       tag(ux,ry,rw,heightRF,vec,'SIMD 寄存器');
       link(ux+rw+4,ry+heightRF/2,ux+rw+32,ry+heightRF/2,true);
       tag(ux+rw+36,ry,rw,heightRF,vec,'Vector', 'SIMD 运算',1);
       tag(ux,ry+51,vw,36,vec,'SIMT · 线程调度与寄存器');
     }else{
       link(cx,by+uh+4,cx,ry-4,true);
       tag(ux,ry,rw,heightRF,vec,'SIMD 寄存器','32 × 256 B');
       link(cx,ry+heightRF+4,cx,vy-4,true);
       tag(ux,vy,rw,48,vec,'Vector','SIMD 运算',1);
       tag(ux,vy+58,rw,46,vec,'SIMT','4 个 Warp 调度器',1);
     }
   }else{
     const vy=y+164;
     link(cx,by+uh+4,cx,vy-4,true,mix(vec,76));
     txt(cx+10,y+127,'读写 UB','sub','start');
     rect(ux,vy,vw,139,mix(vec,12),6,mix(vec,37));
     txt(cx,vy+21,'Vector · SIMD','b');
     const d=(vw-30)/8;
     for(let i=0;i<8;i++){
       const lx=ux+15+d*i;
       rect(lx,vy+44,d-3,13,mix(vec,29),2);
       rect(lx,vy+61,d-3,16,mix(vec,52),2);
       rect(lx,vy+81,d-3,13,mix(vec,29),2);
     }
     txt(cx,vy+116,'逐元素运算、归约','sub');
   }
   tag(ux,y+height-66,vw,55,host,modern?'Scalar + Aux Scalar':'Scalar · 标量控制','ICache  /  DCache');
   return height;
 }
 function matrixCore(x,y,w){
   const pad=10,ax=x+pad,rail=x+w-15,span=w-42,step=6,cw=(span-3*step)/4;
   const fy=y+41,ly=y+127,cy=y+204,oy=y+267,fx=ax+3*(cw+step),fc=fx+cw/2,cw3=fx-ax-step;
   const narrow=w<400,tight=w<340,values=capacities[core];
   flowFrame(x,y,w,381,cube,'AIC · 矩阵核');
   tag(ax,fy,span,50,cube,'L1 · 矩阵与参数暂存',values[1]);
   gateway(ax+12,y-34,fy,false,'MTE2',cube);
   const points=[0,1,2,3].map(i=>ax+i*(cw+step)+cw/2);
   const left=points[0],right=points[2],trunk=(left+right)/2;
   rule(trunk,fy+50,trunk,ly-14,line,1.2);
   rule(left,ly-14,right,ly-14,line,1.2);
   txt((trunk+left)/2,ly-25,'MTE1','sub');
   for(let k=0;k<4;k++){
     const xx=points[k],lab=['L0A','L0B',tight?'BT':'BT 偏置',tight?'FP':'FP 参数'][k];
     tag(xx-cw/2,ly,cw,50,k>1?host:cube,lab,values[[2,2,4,5][k]]);
     if(k!==3)link(xx,ly-14,xx,ly-3);
     else{
       const xx2=xx+cw/2-6;
       link(xx2,fy+54,xx2,ly-4);
       txt(xx2-6,ly-19,'FIX','sub','end');
     }
     link(xx,ly+54,xx,cy-4,false,k>1?mix(host,72):line);
   }
   tag(ax,cy,cw3,49,cube,'Cube · 矩阵乘加','左矩阵 × 右矩阵 + 可选偏置',1);
   tag(fx,cy,cw,49,cube,'Fixpipe',narrow?'写回':'结果处理',1);
   const ox=ax+cw3/2;
   link(ox,cy+51,ox,oy-2);
   tag(ax,oy,cw3,43,cube,'L0C · 累加结果',values[3]);
   rule(ax+cw3+3,oy+21,fc,oy+21,mix(cube,80),1.3);
   link(fc,oy+21,fc,cy+53,false,mix(cube,80));
   rule(fx+cw+2,cy+24,rail,cy+24,mix(cube,80),1.35);
   link(rail,cy+24,rail,y-30,false,mix(cube,80));
   txt(rail-8,y-17,'写回 GM','sub','end');
   tag(ax,y+315,w-20,55,host,'Scalar · 标量控制','ICache  /  DCache');
   return 381;
 }
 function localRoutes(y){
   const gap=Math.min(220,Math.max(110,width*.36)),mid=width/2,w=(width-4-gap)/2,r=mid+gap/2;
   tag(2,y,w,103,vec,'AIV · UB','向量缓冲');
   tag(r,y,w,61,cube,'AIC · L1');
   tag(r,y+69,w,34,cube,'AIC · L0C');
   for(const [dy,label,right] of [[21,'MTE1',false],[49,'MTE3',true],[90,'Fixpipe',false]]){
     const start=2+w+4,finish=r-4;
     link(right?start:finish,y+dy,right?finish:start,y+dy,false,right?mix(vec,75):mix(cube,77));
     txt(mid,y+dy-10,label,'sub');
   }
   return y+106;
 }
 function separated(){
   const stack=width<602,modern=core==='a5',w=width-4,vg=stack?w:Math.round((w-12)*.338);
   const right=stack?2:vg+14,cg=stack?w:width-right-2;
   external(3);
   const vh=vectorCore(2,74,vg,stack,modern),base=stack?74+vh+13:3;
   if(stack)external(base);
   const end=base+71+matrixCore(right,base+71,cg);
   foot=modern?'上图下方为组内直连通路。SSBuffer 用于 AIC 与 AIV 通信。':'AIV 和 AIC 各有 Scalar，两核通过 GM 交换数据。';
   desc=info+'。每组两个 AIV、一个 AIC，各展开一核。向量核用 MTE2 和 MTE3 在 GM 与 UB 之间搬运数据。矩阵核从 L1 分发 A、B、偏置和写回参数。Cube 结果存入 L0C，Fixpipe 处理后写回。'+foot;
   return modern?localRoutes(end+12):end+3;
 }
 function internal(){
   const old=core==='mini'||core==='max',modern=core==='a5';
   info=old?'1 核 · 共享 Scalar':'2 AIV + 1 AIC · 各展开 1 核';

   if(topic!=='diagram')return lookup(old,modern);
   return old?coupled():separated();
 }
 function lookup(old,modern){
   const mini=core==='mini',early=core==='max',a2=core==='a2',size=capacities[core];
   const title=coreMenu.selectedOptions[0].textContent+' · '+topicMenu.selectedOptions[0].textContent;
   const rows=[];
   let labels;
   function row(a,b,c){rows.push([a,b,c])}
   if(topic==='paths'){
     labels=['执行单元','从哪里到哪里','作用'];
     row('MTE2','GM → UB','向量输入搬入本核');
     row('MTE2','GM → L1','矩阵分块和参数搬入');
     if(!modern&&!mini)row('MTE2','GM → L0A 或 L0B','满足格式要求时可直达');
     row('MTE1','L1 → L0A','左矩阵'+(old?'':' · 256 B/周期'));
     row('MTE1','L1 → L0B','右矩阵'+(old?'':modern?' · 256 B/周期':' · 128 B/周期'));
     if(old)row('MTE1','L1 → UB','同核内送给向量侧');
     else{
       row('MTE1','L1 → BT','载入偏置，供 Cube 使用');
       row('Fixpipe','L1 → FP','载入量化或 ReLU 参数');
       if(modern)row('MTE1','L1 → L0A_MX、L0B_MX','分块量化的缩放系数');
     }
     row('Cube',old?'L0A、L0B → L0C':'L0A、L0B、可选 BT → L0C','矩阵乘加、累加部分和');
     if(old)row('Vector','L0C → UB','矩阵结果转入向量缓冲');
     else{
       row('Fixpipe','L0C → GM','可结合 FP 参数做量化、激活和格式转换');
       row('Fixpipe','L0C → L1','结果留在片上复用'+(modern?' · 128 B/周期':''));
     }
     if(modern){
       row('Fixpipe','L0C → UB','矩阵结果直达向量侧 · 128 B/周期');
       row('MTE1','L1 → UB','矩阵侧送往向量侧 · 128 B/周期');
       row('MTE3','UB → L1','向量结果送回矩阵侧 · 128 B/周期');
       row('SIMD','UB ↔ 寄存器','寄存器中的中间值可直接参与下一步运算');
       row('SIMT','GM ↔ SIMT DCache','线程访存以 128 B 为粒度');
     }else row('Vector','UB ↔ Vector','读取向量输入，写回向量结果');
     row('MTE3','UB → GM','把向量结果写回全局内存');
     if(!early&&!mini)row('Scalar','ICache → Scalar','读取指令，向各流水线分发任务');
     if(modern)row('核间通信','AIC ↔ SSBuffer ↔ AIV','组内核间通信');
     foot=modern?'3510 的 GM → L0A 或 L0B 要经过 L1。':a2?'2201 的 AIC 与 AIV 经 GM 交接数据，访问可能命中 L2。':'同核的矩阵与向量单元经 L0C、UB 衔接。';
   }else if(topic==='storage'){
     labels=['存储单元',old?'每核容量':'容量 · 对齐','用途'];
     const cap=(i,align)=>!size[i]?'未核实':size[i]+(old?'':' · '+align+' B');
     row('UB',cap(0,32),'向量输入、输出及中间值');
     row('L1',cap(1,32),'矩阵分块与参数暂存');
     row('L0A',cap(2,512),'左矩阵'+(old?'':modern?' · NZ 格式':' · ZZ 格式'));
     row('L0B',cap(2,512),'右矩阵'+(old?'':' · ZN 格式'));
     row('L0C',cap(3,64),'矩阵累加结果'+(old?'':' · NZ 格式'));
     if(!old){
       row('BT',cap(4,64),'BiasTable Buffer，保存偏置');
       row('FP',cap(5,64),'Fixpipe Buffer，保存量化或激活参数');
     }
     if(early)row('ICache','32 KiB','指令缓存，按 Max 示例');
     if(modern){
       row('SIMD 数据','32 × 256 B','向量数据寄存器');
       row('掩码 / 地址','8 × 32 B、8 × 4 B','控制有效元素与地址偏移');
       row('非对齐读写','读、写各 4 × 32 B','非对齐搬入和搬出寄存器');
       row('SIMT 寄存器','128 KiB','每个 AIV 的线程寄存器总量');
       row('SIMT DCache','32–128 KiB','从 UB 中划分，不能重复相加');
     }
     foot=mini?'初代 310 的 L1 和 L0 容量尚未核实。':early?'容量按初代 910 的单个 AI Core 标注。':modern?'单核标称容量。SIMD 默认可用 UB 为 248 KiB，混合模式还要扣除缓存。':'单核标称容量。融合算子中，UB 和 L1 的可分配空间会受预留影响。';
   }else{
     labels=['单元','工作方式','能力与示例'];
     row('组织',old?'1 个 AI Core':'2 个 AIV + 1 个 AIC',old?'Vector 与 Cube 共用一套标量控制':'每核独立取指和执行，可异步协作');
     row('Scalar',old?'共享标量控制':'各核独立控制','地址计算、循环、指令分发和同步');
     if(modern)row('Aux Scalar','辅助标量计算','执行 SIMD 向量函数内部的标量操作');
     row('Vector',modern?'基于寄存器的 SIMD':'SIMD 向量计算','逐元素加减、指数、归约等，用于 Softmax 和归一化');
     row('向量数据',old?'初代达芬奇':'以向量加法为例',old?'向量宽度 256 B，具体类型随指令变化':modern?'FP16、BF16、FP32、INT8、INT16、INT32 等':'FP16、FP32、INT16、INT32 等');
     if(modern)row('SIMT','按线程组织计算','每个 AIV 有 4 个 Warp 调度器，支持线程级分支');
     row('Cube','矩阵乘加','矩阵乘、卷积、注意力中的矩阵运算');
     row('矩阵输入','常用数据类型',old?'FP16、INT8':modern?'FP16、BF16、FP32、INT8、FP8、HiF8 等':'FP16、BF16、FP32、INT8、INT4 等');
     if(modern){
       row('低精度矩阵','分块缩放','MXFP8、MXFP4 等，缩放系数另行搬入');
       row('矩阵吞吐','每周期矩阵形状','FP16 为 16×16 乘 16×16，INT8 为 16×32 乘 32×16');
     }
     if(!old)row('Fixpipe','结果搬运与处理','读取 L0C，按需完成量化、激活、布局转换和写回');
     row('同步','流水线依赖','搬入完成后再计算，计算完成后再搬出');
     foot='所列精度为输入示例，累加和输出类型由具体指令决定。';
   }
   info=old?'耦合式 · 每核':'分离式 · 每核';
   desc=title;
   const table=document.createElement('table');
   table.className='table table-sm';table.setAttribute('aria-label',title);
   const head=table.createTHead().insertRow(),tbody=table.createTBody();
   labels.forEach(name=>{const th=document.createElement('th');th.scope='col';th.textContent=name;head.append(th)});
   for(const items of rows){const tr=tbody.insertRow();items.forEach(k=>{tr.insertCell().textContent=k})}
   reference.replaceChildren(table);
   return 1;
 }
 function render(){
   body='';width=Math.max(286,Math.round(root.clientWidth||700));
   const tableView=layer===2&&topic!=='diagram';
   svg.hidden=tableView;svg.style.display=tableView?'none':'block';reference.hidden=!tableView;
   const h=[overview,single,internal,hostMemory][layer]();
   svg.setAttribute('viewBox','0 0 '+width+' '+h);svg.setAttribute('height',String(h));svg.setAttribute('aria-label',desc);svg.innerHTML=body;
   get('[data-meta]').textContent=info;get('[data-foot]').textContent=foot;
 }

 function refresh(){
   if (sys) product=Number(sys.value);
   if (spec) {
     const [key,index]=spec.value.split('-');
     family=key;version=Number(index);
   }
   if (coreMenu) {
     core=coreMenu.value;topic=topicMenu.value;
   }
   render();
 }
 for (const field of root.querySelectorAll('select')) {
   const key='ascend-hardware.'+field.id;
   try {
     const saved=localStorage.getItem(key);
     if (saved && [...field.options].some(option=>option.value===saved)) field.value=saved;
   } catch { /* Browsing with storage disabled still supports all four selectors. */ }
   field.addEventListener('change',()=>{
     refresh();
     try {localStorage.setItem(key,field.value)} catch { /* Storage is optional. */ }
   });
 }
 refresh();
 new ResizeObserver(()=>{
   if (Math.max(286,Math.round(root.clientWidth))!==width) render();
 }).observe(root);
 }

 for(const section of document.querySelectorAll('main section')){
   section.append(document.getElementById('diagram').content.cloneNode(true));
   mount(section);
 }
 const sections=[...document.querySelectorAll('main section')];
 const anchors=[...document.querySelectorAll('nav a')];
 function markSection(){
   let active=0;
   sections.forEach((el,i)=>{if(el.getBoundingClientRect().top<=120)active=i});
   if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)active=sections.length-1;
   anchors.forEach((a,i)=>{
     if(i===active)a.setAttribute('aria-current','location');
     else a.removeAttribute('aria-current');
   });
 }
 addEventListener('scroll',markSection,{passive:true});
 addEventListener('resize',markSection);
 markSection();
})();
