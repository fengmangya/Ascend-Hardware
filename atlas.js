/* Each machine owns its four diagrams and shares the product catalog. No framework or network required. */
(() => {
 'use strict';
 // System, year, use, host CPU, CPU count, NPU family, NPU count, DRAM, compute racks, illustration.
 const products=[
 ['Atlas 800（3000）',2019,'推理、视频分析','鲲鹏 920',2,'310',32,'DDR4',0,'800-3000'],
 ['Atlas 800（9000）',2019,'模型训练','鲲鹏 920',4,'910A',8,'DDR4',0,'800-9000'],
 ['Atlas 800（3010）',2020,'推理、视频分析','Intel Xeon',2,'310',28,'DDR4',0,'800-3000'],
 ['Atlas 800（9010）',2020,'模型训练','Intel Xeon',2,'910A',8,'DDR4',0,'800-9000'],
 ['Atlas 800T A2',2023,'训练、模型开发','鲲鹏 920',4,'910B',8,'DDR4',0,'800-a2'],
 ['Atlas 800I A2',2024,'大模型推理','鲲鹏 920',4,'910B',8,'DDR4',0,'800-a2'],
 ['Atlas 800T A3',2025,'预训练、后训练','鲲鹏 920',4,'910C',8,'DDR5',0,'800-a3'],
 ['Atlas 800I A3',2025,'大模型推理','鲲鹏 920',4,'910C',8,'DDR5',0,'800-a3'],
 ['Atlas 900 A3 SuperPoD',2025,'分布式训练、推理','鲲鹏 920',192,'910C',384,'DDR5',12,'900pod'],
 ['Atlas 850',2025,'后训练、预填充','鲲鹏 950',2,'950PR',8,'DDR5',0,'14u'],
 ['Atlas 850E',2026,'训练、推理解码','鲲鹏 950',2,'950DT',8,'DDR5',0,'14u'],
 ['Atlas 650',2026,'训练、推理','鲲鹏 950',2,'950PR',8,'DDR5',0,'14u'],
 ['Atlas 650E',2026,'训练、推理','鲲鹏 950',2,'950DT',8,'DDR5',0,'14u'],
 ['Atlas 950 SuperPoD',2026,'分布式训练、推理','鲲鹏 950',256,'950DT',1024,'DDR5',16,'950pod']
 ];
 // Keep SKU positions stable for saved diagrams. Sort the menu independently.
 const families={
 '310':{dies:1,mem:'LPDDR4X',unit:'GiB',gen:1,l2:'8 MB',sku:[
   {name:'310',cores:2,size:8,detail:'Atlas 300I'},
   {name:'310',cores:2,size:4,unit:'GB',detail:'Atlas 200',systems:[],note:'Atlas 200 加速模块'}]},
 '910A':{dies:1,mem:'HBM2',unit:'GB',gen:1,l2:'32 MiB',sku:[
   {name:'910A',detail:'32 核版',cores:32,size:32},{name:'910A',detail:'30 核版',cores:30,size:32}]},
 '910B':{dies:1,mem:'HBM',unit:'GiB',gen:2,l2:'192 MiB',sku:[
   {name:'910B4',cores:20,size:32,l2:'96 MiB',systems:['Atlas 800I A2']},
   {name:'910B3',cores:20,size:64,systems:['Atlas 800I A2','Atlas 800T A2']},
   {name:'910B2',cores:24,size:64,systems:['Atlas 800T A2']},
   {name:'910B1',cores:24,size:64,systems:['Atlas 800T A2']},
   {name:'910B4-1',model:'910B4',cores:20,size:64,l2:'168 MiB',systems:['Atlas 800I A2'],scope:'实机每颗'}]},
 '910C':{dies:2,mem:'HBM',unit:'GiB',gen:2,l2:'192 MiB',sku:[
   {name:'910C',detail:'9362',cores:40,size:64,l2:'168 MiB'},{name:'910C',detail:'9372',cores:40,size:64},
   {name:'910C',detail:'9381',cores:48,size:64},{name:'910C',detail:'9382',cores:48,size:64},
   {name:'910C',detail:'9391',cores:48,size:64},{name:'910C',detail:'9392',cores:48,size:64},
   {name:'910C',detail:'9363',cores:40,size:32,l2:'168 MiB',systems:[],note:'A3 · 560T-64G 配置'}]},
 '950PR':{dies:2,mem:'HBM · HiBL 1.0',unit:'GB',gen:3,banks:8,l2:'112 MiB',sku:[
   {name:'950PR',cores:32,size:128,l2:'128 MiB',systems:[],note:'950PR · Server 参考规格'},
   {name:'950PR',cores:28,size:112,systems:[],note:'Atlas 350 · PCIe 加速卡'},
   {name:'950PR',cores:28,size:84,systems:['Atlas 650']},
   {name:'950PR',cores:32,size:112,systems:['Atlas 850']}]},
 '950DT':{dies:2,mem:'HBM · HiZQ 2.0',unit:'GB',gen:3,banks:4,l2:'128 MiB',sku:[
   {name:'950DT',cores:36,size:144,systems:[],note:'950DT · 芯片白皮书完整设计'},
   {name:'950DT',cores:32,size:96,systems:['Atlas 850E','Atlas 950 SuperPoD']},
   {name:'950DT',cores:28,size:96,systems:['Atlas 650E']},
   {name:'950DT',cores:null,size:84,l2:'112 MiB',systems:['Atlas 850E'],note:'Atlas 850E · 84 GB 档的核数待核实'}]}
 };
 const coreFor={310:'mini','910A':'max','910B':'a2','910C':'a2','950PR':'a5','950DT':'a5'};
 function deviceMemory(key,index){
   const f=families[key],{size,scope='每颗'}=f.sku[index];
   const amount=size+' '+(f.sku[index].unit||f.unit);
   if(key==='910C'){
     return {amount,caption:'每 AI Die '+amount,moduleTotal:'模组合计 '+size*f.dies+' GiB'};
   }
   return {amount,caption:scope+' '+amount};
 }
 // A 910C platform describes one AI Die. A 950 platform reports the
 // unified L2 for both dies. The 310 data sheet calls it an on-chip buffer.
 function cacheSpec(key,index,arch=coreFor[key]){
   const matched=coreFor[key]===arch,unified=arch==='a5';
   const f=families[key],name=arch==='mini'?'L2 Buffer':'L2 Cache';
   const size=matched?(f.sku[index].l2||f.l2):'随型号而定';
   const scope=unified?'双 Die 共享':'核间共享';
   const title=name+' · '+scope;
   return {name,size,title,description:title+'，'+size+'。'};
 }
 function matchesNpu(product,key,index){
   const {systems}=families[key].sku[index];
   return product[5]===key&&(!systems||systems.includes(product[0]));
 }
 const devices=['310','910A','910B','910C','950PR','950DT'];
 const natural=new Intl.Collator('zh-CN',{numeric:true});
 const menuOptions=new Map();
 for(const key of devices){
   const options=families[key].sku.map((sku,index)=>({...sku,index,model:sku.model||sku.name}));
   options.sort((a,b)=>natural.compare(a.model,b.model)||
     a.size-b.size||natural.compare(a.detail||'',b.detail||'')||(a.cores||0)-(b.cores||0));
   for(const option of options){
     const amount=deviceMemory(key,option.index).amount+(key==='910C'?'/Die':'');
     const detail=option.detail||((families[key].gen===3&&option.cores)?option.cores+' Cube':'');
     const model=key==='910C'?option.name+' · '+detail:option.name;
     option.label=model+' · '+amount+(key!=='910C'&&detail?' · '+detail:'');
   }
   menuOptions.set(key,options);
 }
 const catalog=document.getElementById('catalog');
 const generations=['','初代达芬奇','达芬奇 V2','达芬奇 V3'];
 const rows=catalog.querySelector('tbody');
 for(const [model,year,,cpu,,npu] of products){
   const row=rows.insertRow();
   for(const value of [model,year,cpu,npu,generations[families[npu].gen]]){
     row.insertCell().textContent=value;
   }
 }
 function openCatalog(){
   catalog.showModal();
   catalog.querySelector('.catalog-scroll').scrollTo(0,0);
 }
 document.getElementById('catalog-open').addEventListener('click',openCatalog);
 document.getElementById('catalog-close').addEventListener('click',()=>catalog.close());
 catalog.addEventListener('click',e=>{
   if(e.target!==catalog)return;
   const box=catalog.getBoundingClientRect();
   if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)catalog.close();
 });
 if(location.hash==='#catalog')openCatalog();
 window.addEventListener('hashchange',()=>{
   if(location.hash==='#catalog'&&!catalog.open)openCatalog();
 });

 function mount(root) {
 const get = selector => root.querySelector(selector);
 const layer = ['system','npu','core','cpu'].findIndex(key=>root.classList.contains(key));
 const svg = get('.atl-fig'), reference = get('[data-reference]'), figure=get('.figure');
 if(root.matches('.cpu,.core'))svg.dataset.tracePick=root.closest('.hardware-pair').dataset.layer;
 const sys = get('[data-product]'), spec = get('[data-variant]');
 const coreMenu = get('[data-core]'), topicMenu = get('[data-topic]');
 let width=0,body='',desc='',info='',foot='',cache;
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
     for(const {label,index} of menuOptions.get(key))group.append(new Option(label,key+'-'+index));
     spec.append(group);
   });
   spec.value=family+'-'+version;
 }

 const bg='var(--background)',ink='var(--foreground)',wire='var(--wire)',line='var(--trace)',host='var(--host)',dev='var(--dev)',vec='var(--vec)',cube='var(--cube)';
 // Keep the light fills airy while giving small pins, outlines and arrows more contrast.
 const mix=(c,p)=>{
   const tone=Math.round(p + Math.min(p*.68, 16, (100-p)*.48));
   return 'color-mix(in srgb,'+c+' '+tone+'%,var(--background))';
 };
 // The die within the module and its expanded view share one surface color.
 const dieSurface='var(--die-surface)';
 const frameFill=(color,tint)=>layer===1?dieSurface:mix(color,tint);
 const fm=n=>n.toLocaleString('en-US');
 const rect=(x,y,w,h,fill,r=5,s='none',sw=1)=>{body+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+sw+'"/>'};
 const path=(d,s=line,sw=1,fill='none')=>{body+='<path d="'+d+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+sw+'"/>'};
 const dot=(x,y,r,fill)=>{body+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'};
 const txt=(x,y,text,style='',align='middle')=>{body+='<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" dominant-baseline="central" class="'+(style==='sub'?'atl-cap text-small':style==='b'?'atl-em':style==='s'?'text-small':'')+'">'+text+'</text>'};
 const rule=(x1,y1,x2,y2,c=line,t=1)=>path('M'+x1+' '+y1+'L'+x2+' '+y2,c,t);
 function link(x1,y1,x2,y2,both=false,c=line){
   const a=Math.atan2(y2-y1,x2-x1),cos=Math.cos(a),sin=Math.sin(a);
   const tip=Math.min(5,Math.hypot(x2-x1,y2-y1)*(both ? .35 : .75));
   function head(x,y,k){const u=tip*cos*k,v=tip*sin*k;path('M'+(x-u-v*.65)+' '+(y-v+u*.65)+'L'+x+' '+y+'L'+(x-u+v*.65)+' '+(y-v-u*.65),c,1.35)}
   rule(x1,y1,x2,y2,c,1.35);head(x2,y2,1);if(both)head(x1,y1,-1);
 }
 function frame(x,y,w,h,col,title,sub=''){
   rect(x,y,w,h,frameFill(col,5),10,mix(col,40));
   path('M'+x+' '+(y+33)+'v-23q0-10 10-10h'+(w-20)+'q10 0 10 10v23Z','none',0,frameFill(col,14));
   rect(x+12,y+10,4,13,mix(col,81),2);
   txt(x+23,y+16.5,title,'b','start');if(sub)txt(x+w-12,y+16.5,sub,'sub','end');
 }
 function tag(x,y,w,h,col,name,detail='',mode=0,fill=mix(col,mode?15:8)){
   rect(x,y,w,h,fill,5,mix(col,mode?38:26));
   txt(x+w/2,y+h/2-(detail?9:0),name,'b');if(detail)txt(x+w/2,y+h/2+10,detail,'sub');
 }
 // Keep each selectable component's original drawing together for static focus.
 const finishUnmarked=()=>{};
 const closePart=()=>{body+='</g>'};
 function tracePart(kind,first){
   if(!kind||!first)return finishUnmarked;
   const layer=kind==='die'?'core':kind;
   body+='<g data-trace-part="'+kind+'" data-trace-pick="'+layer+'">';
   return closePart;
 }
 function chip(x,y,w,h,c,label,kind,first=false){
   const finish=tracePart(kind,first);
   for(let off=9;off<w-6;off+=7){rule(x+off,y-2,x+off,y+1,mix(c,49),1.4);rule(x+off,y+h-1,x+off,y+h+2,mix(c,49),1.4)}
   for(let off=8;off<h-5;off+=7){rule(x-2,y+off,x+1,y+off,mix(c,49),1.4);rule(x+w-1,y+off,x+w+2,y+off,mix(c,49),1.4)}
   rect(x,y,w,h,mix(c,11),4,mix(c,45));
   rect(x+5,y+5,w-10,h-10,mix(c,6),2,mix(c,25));
   dot(x+4,y+4,1.1,mix(c,75));txt(x+w/2,y+h/2,label,w<60?'s':'b');
   finish();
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
       chip(mid-gx/2-4,ac-gy/2+4,gx,gy,col,hostSide?'CPU 0':'NPU 0',hostSide?'cpu':'npu',true);
     } else {
       const nx=hostSide?(small?count:2):4,ny=Math.ceil(count/nx),xgap=10,ygap=12;
       const cw=Math.min(hostSide?91:88,(w-28-xgap*(nx-1))/nx),ch=Math.min(49,(b-a-ygap*(ny-1))/ny);
       const oy=(a+b-(ch*ny+(ny-1)*ygap))/2;
       for(let i=0;i<count;i++){
         const r=Math.floor(i/nx),c=i%nx;
         const ox=mid-(cw*nx+(nx-1)*xgap)/2;
         chip(ox+c*(cw+xgap),oy+r*(ch+ygap),cw,ch,col,(hostSide?'CPU':unit)+' '+i,hostSide?'cpu':'npu',i===0);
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
   foot=is310?fm(n)+' 颗 310，共 '+fm(n)+' 个 AI Die':fm(n)+(a3?' 个模组':' 颗 NPU')+' · 每'+(a3?'模组':'颗')+' '+f.dies+' 个 AI Die · 共 '+fm(n*f.dies)+' 个';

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
 function calcArea(x,y,w,f,cc,vc){
   const cx=x+w/2;
   tag(x,y-4,w,47,dev,w<244?cache.name:cache.title,cache.size);
   if(f.gen===1){
     coremarks(x+10,y+51,w-20,82,cc,vec,true);
     txt(cx,y+155,'耦合式 AI Core × '+cc,'b');
     txt(cx,y+178,'每核含向量单元和矩阵单元','sub');
   }else{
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
   const f=families[family],sku=f.sku[version],cc=sku.cores,vc=cc*(f.gen===1?1:2),newer=f.gen===3;
   cache=cacheSpec(family,version);
   const {caption,moduleTotal}=deviceMemory(family,version);
   const left=2,w=width-4,mid=width/2,compact=width<558;
   const memLabel=family==='310'?'LPDDR4X':newer?f.mem+' × '+f.banks:family==='910A'?'HBM2 × 4 · 高带宽内存':'HBM · 高带宽内存';
   function memory(x,y,mw,txtLabel,size=''){
     rect(x,y,mw,51,mix(dev,7),7,mix(dev,32));
     if(family==='310')chip(x+mw/2-93,y+11,47,29,dev,'RAM');else hbm(x+mw/2-(txtLabel.length>13?102:82),y+24,dev,.88);
     txt(x+mw/2+21,y+(size?16:26),txtLabel,'b');
     if(size)txt(x+mw/2+21,y+36,size,'sub');
   }
   const isC=family==='910C';
   let h=0;
   if(isC&&compact){
     const span=(width-44)/2;
     for(let i=0;i<2;i++){
       const x=i?width-2-span:2,cx=x+span/2;
       rect(x,3,span,70,mix(dev,7),7,mix(dev,32));
       hbm(cx,17,dev,.82);
       txt(cx,39,'本地 HBM','b');
       txt(cx,58,caption,'sub');
       link(cx,80,cx,105,true);
       const finish=tracePart('die',i===0);
       frame(x,112,span,195,dev,'AI Die '+i);
       tag(x+7,151,span-14,44,dev,cache.name,cache.size);
       tag(x+7,201,span-14,43,vec,'AIV × '+vc/2);
       tag(x+7,254,span-14,42,cube,'AIC × '+cc/2);
       finish();
     }
     link(span+8,211,width-span-8,211,true);txt(mid,194,'SIO','sub');h=310;
   }else if(isC){
     const span=(width-68)/2;
     for(let i=0;i<2;i++){
       const x=i?width-2-span:2;
       memory(x,3,span,'AI Die '+i+' 本地 HBM',caption);
       link(x+span/2,60,x+span/2,83,true);
       const finish=tracePart('die',i===0);
       frame(x,89,span,230,dev,'AI Die '+i,'单个 AI Die 核数');
       calcArea(x+10,134,span-20,f,cc/2,vc/2);
       finish();
     }
     link(span+10,200,width-span-10,200,true);txt(mid,183,'SIO','b');h=322;
   }else if(newer){
     rect(left,3,w,78,mix(dev,6),7,mix(dev,30));
     txt(mid,15,memLabel,'b');
     txt(mid,34,caption,'sub');
     const pitch=Math.min(50,(w-18)/f.banks),sw=(w-74)/2;
     for(let k=0;k<f.banks;k++)hbm(mid+(k-(f.banks-1)/2)*pitch,60,dev,Math.min(1,pitch/43));
     frame(left,119,w,271,dev,'AI Die × 2',compact?'核数合计':'两个 AI Die 的核数合计');
     for(let i=0;i<2;i++){
       const x=left+12+i*(sw+50),cx=x+sw/2;
       link(cx,87,cx,113,true);
       const finish=tracePart('die',i===0);
       tag(x,162,sw,34,dev,'AI Die '+i,'',0,dieSurface);
       finish();
       link(cx,396,cx,420,true);
       tag(left+i*(w+12)/2,426,(w-12)/2,54,host,'IO Die '+i,compact?'对外通信':'灵衢互联 · PCIe');
     }
     txt(mid,100,'内存接口','sub');txt(mid,407,'D2D','sub');
     link(mid-19,179,mid+19,179,true);
     tag(left+12,202,w-24,44,dev,cache.title,cache.size);
     for(let i=0;i<2;i++){
       const ry=252+66*i,co=i?cube:vec,num=i?cc:vc,k=compact?85:141;
       rect(left+12,ry,w-24,58,mix(co,6),6,mix(co,26));
       txt(left+24,ry+29,(i?'AIC':'AIV')+(compact?'':i?' 矩阵核':' 向量核')+(cc?' × '+num:' · 核数待核实'),'b','start');
       if(cc)coremarks(left+12+k,ry+6,w-36-k,46,num,co);
     }
     h=483;
   }else{
     memory(left,3,w,memLabel,family==='310'&&sku.detail==='Atlas 300I'?caption+' · 四颗合计 32 GiB':caption);link(mid,60,mid,82,true);
     const finish=tracePart('die',true);
     frame(left,88,w,242,dev,'AI Die 0',f.gen===1?'耦合式':'分离式');
     calcArea(14,134,width-28,f,cc,vc);h=333;
     finish();
     if(family==='910A'){link(mid,337,mid,357,true);tag(left,363,w,53,host,'IO Die · Nimbus V3','对外通信');h=419}
   }
   if(isC||family==='910B'){txt(mid,h+13,'计算与存储示意 · 未单列 IO Die','sub');h+=28}
   const refs=products.filter(p=>matchesNpu(p,family,version)).map(p=>p[0].replace('Atlas ','').replace(' SuperPoD',' 超节点'));
   info=sku.note||(width<405?'关联机型':family+' 系列整机')+' · '+refs.join('、');
   foot=f.gen===1?'单颗 '+family+' 含 '+cc+' 个耦合式 AI Core':(isC?'单模组':'单颗 NPU')+' · '+f.dies+' 个 AI Die · '+vc+' AIV + '+cc+' AIC';
   if(isC)foot=moduleTotal+' · '+f.dies+' 个 AI Die · '+vc+' AIV + '+cc+' AIC';
   if(cc===null)foot='单颗 NPU · '+f.dies+' 个 AI Die · 向量核与矩阵核数量待核实';
   desc=spec.selectedOptions[0].text+'。'+info+'。'+foot+'。'+f.mem+'，'+caption+(newer?'，配备两个 IO Die。':family==='910A'?'，配备 Nimbus V3。':'。');
   return h;
 }
 const capacities={
   mini:['256 KiB','','','','',''],
   max:['256 KiB','1 MiB','64 KiB','256 KiB','',''],
   a2:['192 KiB','512 KiB','64 KiB','128 KiB','1 KiB','2 KiB'],
   a5:['256 KiB','512 KiB','64 KiB','256 KiB','4 KiB','4 KiB']
 };
 // GM is backed by device memory outside the AI Die. Only use a SKU's
 // capacity when it belongs to the architecture selected in this machine.
 function updateMemory(){
   const bank=get('.gm-bank');
   const [key,index]=root.closest('.machine').querySelector('[data-variant]').value.split('-');
   const f=families[key],matched=coreFor[key]===core;
   cache=cacheSpec(key,index,core);
   const name=matched?f.mem:({mini:'LPDDR4X',max:'HBM2',a2:'HBM',a5:'HBM'})[core];
   // On 950 the catalog gives a shared module total, not a per-die capacity.
   const size=matched&&f.gen!==3?deviceMemory(key,index).amount:'';
   get('[data-memory]').textContent=name+(size?' · '+size:'');
   bank.title='GM 的主要物理存储 · '+name+(size?' '+size:'')+'（AI Die 外）';
 }
 function coupled(){
   const mini=core==='mini',narrow=width<475,[ub,l1,ab,c]=capacities[core];
   const w=width-4,mid=width/2,gap=narrow?30:68,span=(width-28-gap)/2;
   const l=14,r=mid+gap/2,vl=l+span/2,cr=r+span/2,half=(span-6)/2;
   sharedCache(3);
   rect(2,76,w,394,frameFill(dev,5),10,mix(dev,40));
   txt(vl,100,'Vector','b');
   txt(cr,100,'Cube','b');
   tag(l,125,span,53,vec,narrow?'UB':'UB · 向量缓冲',ub||'向量缓冲');
   tag(r,125,span,53,cube,narrow?'L1':'L1 · 矩阵暂存',l1||'矩阵暂存');
   for(const [x,out] of [[l+13,false],[l+span-13,true],[r+13,false]]){
     link(x,out?121:44,x,out?44:121,false,out?mix(vec,76):line);
     txt(x+(out?-6:6),60,out?'MTE3':'MTE2','sub',out?'end':'start');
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
 function sharedCache(y,continued=false){
   tag(2,y,width-4,37,dev,(continued?'同一 ':'')+cache.title,cache.size);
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
   sharedCache(3);
   const vh=vectorCore(2,74,vg,stack,modern),base=stack?74+vh+13:3;
   if(stack)sharedCache(base,true);
   const end=base+71+matrixCore(right,base+71,cg);
   foot=modern?'上图下方为组内直连通路。SSBuffer 用于 AIC 与 AIV 通信。':'AIV 和 AIC 各有 Scalar，两核通过 GM 交换数据。';
   desc=info+'。每组两个 AIV、一个 AIC，各展开一核。向量核用 MTE2 和 MTE3 在 GM 与 UB 之间搬运数据。矩阵核从 L1 分发 A、B、偏置和写回参数。Cube 结果存入 L0C，Fixpipe 处理后写回。'+foot;
   return modern?localRoutes(end+12):end+3;
 }
 function internal(){
   const old=core==='mini'||core==='max',modern=core==='a5';
   updateMemory();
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
     labels=['存储单元',old?'容量':'容量 · 对齐','用途'];
     row(cache.name,cache.size,modern?'双 Die 统一访问，容量按整颗 NPU 标注':'每颗 AI Die 内的多个核共享');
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
     foot=mini?'初代 310 的 L1 和 L0 容量尚未核实。':early?'除共享 L2 外，容量按单个 AI Core 标注。':modern?'SIMD 默认可用 UB 为 248 KiB，混合模式还要扣除缓存。':'融合算子中，UB 和 L1 的可分配空间会受预留影响。';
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
 // The grid keeps labels at reading size. Reflow each schematic into its
 // available rectangle instead of scaling the tall, expanded drawing down.
 function band(x,y,w,h,co,name,aside=''){
   rect(x,y,w,h,frameFill(co,6),7,mix(co,36));
   const bh=Math.min(30,Math.max(21,Math.round(h*.14)));
   rect(x+1,y+1,w-2,bh,frameFill(co,14),6);
   txt(x+10,y+bh/2+1,name,'b','start');
   if(aside)txt(x+w-10,y+bh/2+1,aside,'sub','end');
   return y+bh;
 }
 function box(x,y,w,h,co,name,detail='',bold=false){
   rect(x,y,w,h,mix(co,bold?15:8),4,mix(co,bold?38:26));
   const offset=detail?Math.min(11,h*.255):0;
   txt(x+w/2,y+h/2-offset,name,'b');
   if(detail)txt(x+w/2,y+h/2+offset,detail,'sub');
 }
 // Use individual die labels when the diagram shows combined compute totals.
 function dieLabel(x,y,w,h,i){
   const finish=tracePart('die',i===0);
   rect(x,y,w,h,dieSurface,3,mix(dev,44));
   txt(x+w/2,y+h/2,'AI Die '+i,'s');
   finish();
 }
 function gridSystem(H){
   const [,year,use,cpu,ncpu,key,n,,racks]=products[product];
   const a3=key==='910C',mini=key==='310',newer=families[key].gen===3;
   const tight=width<420,gap=tight?38:width<525?54:72,mid=Math.round((width-gap-4)*.396);
   const rackH=racks?(H>=218?65:24):0;
   if(racks){
     if(rackH===65)rackrow(1,racks);
     else txt(width/2,11,racks+' 个计算柜 · 4 个互联柜 · 全系统合计','sub');
   }
   const top=2+rackH,h=H-top-2;
   for(const isHost of [true,false]){
     const col=isHost?host:dev,x=isHost?2:mid+gap+2,w=isHost?mid:width-mid-gap-4,cx=x+w/2;
     const count=isHost?ncpu:mini?n/4:n,label=isHost?'CPU':mini?'卡':a3?'模组':'NPU';
     const title=isHost?cpu+' × '+fm(ncpu):mini?'Atlas 300I × '+count:'昇腾 '+key+' × '+fm(n);
     const cap=band(x,top,w,h,col,isHost?(w<135?'Host':'Host · 主机侧'):(w<145?'Device':'Device · 设备侧'),w<190?'':isHost?'CPU':mini?'推理卡':a3?'HiAM':'NPU');
     txt(cx,cap+Math.min(20,h*.095),title,'b');
     const y0=cap+Math.min(39,h*.19),y1=H-2-Math.min(37,h*.18),yc=(y0+y1)/2;
     if(racks){
       const cw=Math.min(160,w-27),ch=Math.max(20,Math.min(58,y1-y0-10));
       for(let j=2;j>0;j--)rect(cx-cw/2+4*j-4,yc-ch/2+3-3*j,cw,ch,mix(col,8),4,mix(col,46));
       chip(cx-cw/2-4,yc-ch/2+3,cw,ch,col,isHost?'CPU 0':'NPU 0',isHost?'cpu':'npu',true);
     }else{
       const cols=isHost?2:4,rows=Math.ceil(count/cols),gx=tight?6:10,gy=h<180?7:11;
       const cw=Math.min(112,(w-(tight?14:24)-(cols-1)*gx)/cols),ch=Math.min(68,(y1-y0-(rows-1)*gy)/rows);
       for(let i=0;i<count;i++){
         const xx=cx-(cols*(cw+gx)-gx)/2+i%cols*(cw+gx);
         const yy=yc-(rows*(ch+gy)-gy)/2+Math.floor(i/cols)*(ch+gy);
         chip(xx,yy,cw,ch,col,cw<47?String(i):label+' '+i,isHost?'cpu':'npu',i===0);
       }
     }
     let note=isHost?(cpu==='鲲鹏 950'?'鲲鹏 950 平台':cpu==='Intel Xeon'?'双路主机':racks?'节点内 CPU 互联':'CPU 间 HCCS 互联'):
       mini?'每卡 4 颗昇腾 310，共 '+n+' 颗':key==='910A'?'4 颗一组 HCCS，组间 PCIe':newer?'NPU 间灵衢互联':racks?'节点内外经灵衢互联':a3?'模组间 HCCS 互联':product===5?'NPU 互联配置示例':'NPU 间 HCCS 互联';
     if(w<(isHost?124:175))note=isHost?(cpu==='鲲鹏 920'?'HCCS 互联':cpu==='Intel Xeon'?'双路主机':'鲲鹏 950'):mini?'每卡 4 颗 · 共 '+n+' 颗':key==='910A'?'HCCS / PCIe':note.replace('节点内外经','');
     txt(cx,H-2-Math.min(19,h*.085),note,'sub');
   }
   const yc=top+h*.575;
   link(mid+7,yc,mid+gap-3,yc,true);
   txt(mid+gap/2+2,yc-13,newer?'灵衢':racks?'互联':a3?(gap<65?'主机':'主机传输'):'PCIe','sub');
   if(width<650)foot=year+' · '+(width<322?'':use+' · ')+fm(n)+' × '+families[key].dies+' = '+fm(n*families[key].dies)+' 个 AI Die';
 }
 function gridHost(H){
   const [,,,cpu,,,,ram]=products[product],tight=width<435,gap=tight?46:65;
   const w=(width-4-gap)/2,pad=tight?6:10,memH=Math.min(62,Math.max(30,Math.round(H*.185)));
   const memY=H-2-memH,channel=Math.min(36,Math.round(.115*H)),h=memY-channel-2;
   for(let i=0;i<2;i++){
     const x=2+i*(w+gap),cx=x+w/2,ax=x+pad,aw=w-2*pad;
     const cap=band(x,2,w,h,host,'CPU '+i,w<150?'':cpu);
     const space=Math.max(4,Math.min(11,(h-29)*.063)),row=(h+2-cap-4*space)/3;
     const ry=cap+space,dy=row+space;
     if(aw>=156){
       box(ax,ry,(aw-space)/2,row,host,'寄存器');
       box(ax+(aw+space)/2,ry,(aw-space)/2,row,host,aw<195?'L1 / L2':'L1 / L2 缓存');
     }else box(ax,ry,aw,row,host,'寄存器 · L1/L2');
     for(let k=0;k<2;k++)rule(cx,ry+dy*k+row,cx,ry+dy*(k+1),wire);
     box(ax,ry+dy,aw,row,host,aw>175?'L3 缓存 · 多核共享':'L3 缓存');
     box(ax,ry+dy*2,aw,row,host,'内存控制器','',true);
     link(cx,2+h+3,cx,memY-3,true);
     if(w>184)txt(cx+11,memY-channel/2,'内存通道','sub','start');
     rect(x,memY,w,memH,mix(host,5),6,mix(host,34));
     const cy=memY+memH/2,detail=w>196&&memH>=38;
     if(w>=170){
       const dw=Math.min(78,(w-110)*.65);
       dimm(cx-53,cy,dw,host);
       txt(cx+dw/2+7,cy-(detail?10:0),ram+' 主存','b');
       if(detail)txt(cx+dw/2+7,cy+10,'CPU '+i+' 本地内存','sub');
     }else txt(cx,cy,ram+' 主存','b');
   }
   link(7+w,2+h*.60,width-7-w,2+h*.60,true);
   txt(width/2,h*.60-11,cpu==='鲲鹏 920'?'HCCS':'互联','sub');
   if(width<565)foot=cpu+' × '+fm(products[product][4])+' · 每颗 CPU 连接本地 '+ram+' 主存';
 }
 function gridNpu(H){
   const f=families[family],sku=f.sku[version],cc=sku.cores,isC=family==='910C',old=f.gen===1;
   const {caption,moduleTotal}=deviceMemory(family,version);
   const is950=f.gen===3,is310=family==='310',io=family==='910A'||is950;
   const gap=width<475?37:55,dies=isC?2:1,w=(width-4-(dies-1)*gap)/dies;
   const mh=Math.min(60,Math.max(32,Math.round(H*.16))),ay=mh+Math.min(34,Math.round(H*.095))+2;
   const ioH=io?Math.min(51,Math.max(28,H*.13)):0;
   const bottom=H-2-(io?ioH+Math.min(28,H*.085):0),h=bottom-ay;
   for(let i=0;i<dies;i++){
     const x=2+i*(w+gap),cx=x+w/2,bw=w-16,ax=x+8;
     const mem=isC?(w<222?'本地 HBM':'AI Die '+i+' 本地 HBM'):is310?'LPDDR4X':is950?f.mem+' × '+f.banks:family==='910A'?'HBM2 × 4':'HBM · 高带宽内存';
     rect(x,2,w,mh,mix(dev,7),6,mix(dev,32));
     if(is950&&w>420){
       const pitch=Math.min(38,(w-204)/f.banks),center=cx-90;
       for(let k=0;k<f.banks;k++)hbm(center+(k-(f.banks-1)/2)*pitch,1+mh/2,dev,Math.min(.92,pitch/42));
       const tx=cx+pitch*f.banks/2+4;
       txt(tx,2+mh*.29,mem,'b');
       txt(tx,2+mh*.71,caption,'sub');
     }else{
       const icon=w>155,tx=cx+(icon?20:0);
       if(icon&&!is310)hbm(cx-(is950?89:w<222?42:72),1+mh/2,dev,Math.min(.87,mh/47));
       if(is310)dimm(cx-96,2+mh/2,54,dev);
       txt(tx,2+mh*.29,mem,'b');
       txt(tx,2+mh*.71,is310&&sku.detail==='Atlas 300I'?caption+' · 四颗合计 32 GiB':caption,'sub');
     }
     link(cx,5+mh,cx,ay-3,true);
     if(is950)txt(cx+10,(ay+mh)/2+1,'内存接口','sub','start');
     const finish=tracePart(is950?null:'die',i===0);
     const cap=band(x,ay,w,h,dev,is950?'':'AI Die '+i,w<200?'':isC?'单个 AI Die 核数':is950?'两个 AI Die 合计':old?'耦合式':'分离式');
     if(is950){
       for(let j=0;j<2;j++)dieLabel(x+6+j*63,ay+2,59,cap-ay-4,j);
     }
     const space=Math.min(10,Math.max(4,h*.037)),y1=cap+space;
     const cacheH=h<105?21:Math.max(30,Math.min(48,(h-35)*.24));
     if(cacheH<30)box(ax,y1,bw,cacheH,dev,cache.title+' · '+cache.size);
     else box(ax,y1,bw,cacheH,dev,bw<180?cache.name:cache.title,cache.size);
     const y=y1+cacheH+space,fh=bottom-space-y;
     if(old){
       if(fh>=42)coremarks(ax+6,y+2,bw-12,fh*.55,cc,vec,true);
       txt(cx,y+fh*(fh>=42 ? .71 : .5),'耦合式 AI Core × '+cc,'b');
       if(fh>77)txt(cx,y+fh*.9,'每核含向量单元和矩阵单元','sub');
     }else{
       const stacked=w<158,unit=stacked?bw:(bw-space)/2,hh=stacked?(fh-space)/2:fh;
       for(let k=0;k<2;k++){
         const sx=ax+(stacked?0:k*(unit+space)),sy=y+(stacked?k*(hh+space):0),co=k?cube:vec,num=cc*(k?1:2)/dies;
         const name=(k?'AIC':'AIV')+(cc?' × '+num:' · 核数待核实');
         if(stacked||fh<48){box(sx,sy,unit,hh,co,name);continue}
         rect(sx,sy,unit,hh,mix(co,6),5,mix(co,26));
         const detail=hh>78,top=Math.min(30,hh*.3),base=detail?Math.min(28,hh*.24):4;
         txt(sx+unit/2,sy+top*.55,name,'b');
         if(cc)coremarks(sx+5,sy+top+2,unit-10,hh-top-base-3,num,co);
         if(detail)txt(sx+unit/2,sy+hh-base*.52,k?'矩阵核':'向量核','sub');
       }
     }
     finish();
   }
   if(isC){
     const y=ay+h*.53;
     link(w+6,y,width-w-6,y,true);txt(width/2,y-13,'SIO','sub');
   }
   if(io){
     const n=is950?2:1,iw=(width-4-10*(n-1))/n;
     for(let j=0;j<n;j++){
       const x=2+j*(iw+10),cx=x+iw/2,y=H-2-ioH;
       link(cx,bottom+3,cx,y-3,true);
       box(x,y,iw,ioH,host,is950?'IO Die '+j:'IO Die · Nimbus V3',ioH>37?'对外通信':'');
     }
     if(is950)txt(width/2,(bottom+H-2-ioH)/2,'D2D','sub');
   }
   if(width>595&&(isC||family==='910B'))foot+=' · 未单列 IO Die';
   if(width<415&&!old&&cc)foot=(isC?moduleTotal+' · ':'')+f.dies+' 个 AI Die · '+cc*2+' AIV + '+cc+' AIC';
 }
 function gridCore(H){
   const [ub,l1,ab,c,bt,fp]=capacities[core],older=core==='max'||core==='mini',modern=core==='a5';
   const slim=width<455,tiny=width<338,wide=width>=580;
   const S=width<450?5:8,vg=Math.round((width-4-S)*(older?.41:.323)),rx=2+vg+S,rw=width-rx-2;
   const cacheH=Math.min(48,Math.max(30,H*.14));
   const scale=Math.min((H-cacheH)/193,1.85);
   const ey=2+cacheH,top=ey+15*scale;
   const pad=slim?4:7,bottom=H-2;
   const scalarH=17*scale,scalarY=bottom-3*scale-scalarH;
   const first=top+18*scale;
   // Reserve full lines for the capacity below each label and for the MTE1 bus.
   const bufH=Math.min(54,29*scale),matrixHeight=16*scale;
   const l1Y=first,cY=scalarY-3*scale-bufH;
   const space=cY-first-2*bufH-matrixHeight;
   const bufferY=first+bufH+space*.50,cubeY=bufferY+bufH+space*.25;
   const x=2+pad,vw=vg-2*pad,vc=x+vw/2,ax=rx+pad,rail=rx+rw-pad;
   const mw=rw-2*pad-(older?0:slim?10:16);
   const bandH=first-top-4;
   box(2,2,width-4,cacheH,dev,cache.title,cache.size);
   for(const [xx,ww,co,title] of [[2,vg,vec,older?'Vector':slim?'AIV':'AIV · 向量核'],[rx,rw,cube,older?'Cube':slim?'AIC':'AIC · 矩阵核']]){
     rect(xx,top,ww,bottom-top,mix(co,3),7,mix(co,38));
     rect(xx+1,top+1,ww-2,bandH,mix(co,12),6);
     txt(xx+ww/2,top+bandH/2+1,title,'b');
   }
   const ports=[x+6,x+vw-6,ax+6,rail];
   const channel=(i,out,lab,co)=>{
     const xx=ports[i];
     link(xx,out?first-2:ey+2,xx,out?ey+2:first-2,false,mix(co,78));
     txt(xx+(out?-4:4),(ey+top)/2,lab,'sub',out?'end':'start');
   };
   channel(0,false,'MTE2',vec);channel(1,true,'MTE3',vec);channel(2,false,'MTE2',cube);
   box(x,first,vw,bufH,vec,slim?'UB':'UB · 向量缓冲',ub);
   box(ax,first,mw,bufH,cube,slim?'L1':'L1 · 矩阵与参数暂存',l1||'矩阵暂存');
   if(older)link(ax-1,first+bufH/2,x+vw+1,first+bufH/2);
   const count=older?2:tiny?3:4,step=slim?3:6,bw=(mw-(count-1)*step)/count;
   const last=ax+(count-1)*(bw+step),fx=last+bw/2,lhs=older?mw:last-ax-step;
   const labels=older||!tiny?['L0A','L0B',wide?'BT 偏置':'BT',wide?'FP 参数':'FP']:['L0A/B','BT','FP'];
   const sizes=older||!tiny?[ab||'左矩阵',ab||'右矩阵',bt,fp]:[ab,bt,fp];
   const vcY=older?cY:modern?cubeY:bufferY+space*.28;
   const mH=older?bufH:modern?matrixHeight:cY+bufH-vcY;
   const splitAt=bufferY-(bufferY-l1Y-bufH)*.29;
   const mid0=ax+bw/2,mid1=older?last+bw/2:last-step-bw/2;
   const trunk=(mid0+mid1)/2;
   rule(trunk,l1Y+bufH,trunk,splitAt);
   rule(mid0,splitAt,mid1,splitAt);
   txt(older?mid0:trunk-5,(l1Y+bufH+splitAt)/2,'MTE1','sub',older?'middle':'end');
   for(let k=0;k<count;k++){
     const left=ax+k*(bw+step),pt=left+bw/2,aux=!older&&k>=count-2;
     box(left,bufferY,bw,bufH,aux?host:cube,labels[k],sizes[k]);
     if(!older&&k===count-1){
       const ix=left+bw-4;
       link(ix,l1Y+bufH+1,ix,bufferY-1);
       txt(ix-4,(l1Y+bufH+bufferY)/2,'FIX','sub','end');
     }else link(pt,splitAt,pt,bufferY-1);
     link(pt,bufferY+bufH+2,pt,cubeY-2,false,aux?mix(host,76):line);
   }
   box(ax,cubeY,lhs,matrixHeight,cube,slim?'Cube':'Cube · 矩阵乘加','',true);
   const center=ax+lhs/2;
   link(center,cubeY+matrixHeight+1,center,cY-1);
   box(ax,cY,lhs,bufH,cube,slim?'L0C':'L0C · 累加结果',c||'累加结果');
   if(older){
     link(ax-1,cY+bufH/2,x+vw+1,cY+bufH/2);
   }else{
     box(last,cubeY,bw,matrixHeight,cube,'Fixpipe','',true);
     rule(ax+lhs+2,cY+bufH/2,fx,cY+bufH/2,mix(cube,80),1.3);
     link(fx,cY+bufH/2,fx,cubeY+matrixHeight+2,false,mix(cube,80));
     rule(last+bw+1,cubeY+matrixHeight/2,rail,cubeY+matrixHeight/2,mix(cube,80),1.3);
     link(rail,cubeY+matrixHeight/2,rail,ey+2,false,mix(cube,80));
     txt(rail-6,(ey+top)/2,slim?'写回':'写回 GM','sub','end');
   }
   if(modern){
     link(vc,first+bufH+2,vc,bufferY-2,true);
     box(x,bufferY,vw,bufH,vec,slim?'SIMD':'SIMD 寄存器','32 × 256 B');
     link(vc,bufferY+bufH+2,vc,cubeY-2,true);
     box(x,cubeY,vw,matrixHeight,vec,slim?'Vector':'Vector · SIMD','',true);
     box(x,cY,vw,bufH,vec,'SIMT',slim?'4 Warp':'4 个 Warp 调度器',true);
   }else{
     link(vc,first+bufH+2,vc,vcY-2,true,mix(vec,75));
     if(!slim)txt(vc+7,(first+bufH+vcY)/2,'读写 UB','sub','start');
     if(!older&&mH>=60){
       rect(x,vcY,vw,mH,mix(vec,12),5,mix(vec,37));
       txt(vc,vcY+mH*.2,slim?'Vector':'Vector · SIMD','b');
       const lane=(vw-14)/8;
       for(let i=0;i<8;i++)rect(x+8+i*lane,vcY+mH*.39,lane-2,mH*.19,mix(vec,52),1);
       txt(vc,vcY+mH*.78,slim?'SIMD':'逐元素运算、归约','sub');
     }else box(x,vcY,vw,mH,vec,'Vector',slim?'SIMD':'SIMD 向量计算',true);
   }
   if(older)box(x,scalarY,width-2*x,scalarH,host,'共享 Scalar · 标量运算与指令分发');
   else{
     box(x,scalarY,vw,scalarH,host,slim?'Scalar':modern?'Scalar + Aux Scalar':'Scalar · 标量控制',scalarH>=33&&!slim?'ICache / DCache':'');
     box(ax,scalarY,rw-2*pad,scalarH,host,slim?'Scalar':'Scalar · 标量控制',scalarH>=33&&!slim?'ICache / DCache':'');
   }
   if(!older)foot=modern?(slim?'组内直连 L0C → UB、L1 ↔ UB':'组内直连 L0C → UB、L1 ↔ UB。SSBuffer 用于核间通信。'):(slim?'2 AIV + 1 AIC · 经 GM 交换数据':'每组 2 AIV + 1 AIC，各展开 1 核。两种核通过 GM 交换数据。');
   if(older&&slim)foot=core==='mini'?'初代 310 · L1 和 L0 容量未核实':'L0C → Vector → UB → GM';
 }
 // Comparison rows are shorter. Lay out the same hardware across the available
 // width so the important labels stay readable without stretching the drawings.
 function compactDiagram(H){
   const left=2,right=width-2,ty=2,bottom=H-2,mid=width/2;
   const tall=H>=89,normal=H>=61,skinny=width<329;
   const lo=height=>height<28?'s':'b';
   const word=(x,y,w,h,name,color,em=false)=>{
     rect(x,y,w,h,mix(color,em?16:8),4,mix(color,em?48:29));
     txt(x+w/2,y+h/2,name,lo(h));
   };
   const bridge=(x,w,y,label)=>{
     link(x+3,y,x+w-3,y,true);
     txt(x+w/2,y-11,label,'sub');
   };
   if(layer===0){
     const [,,,cpu,ncpu,key,n,,racks]=products[product],f=families[key];
     const sep=skinny?36:46,w=(width-sep-4)/2,h=H-4;
     const hostNote=cpu==='鲲鹏 920'?'CPU 间 HCCS':cpu==='Intel Xeon'?'双路主机':'主机 CPU';
     for(const isHost of [true,false]){
       const co=isHost?host:dev,x=isHost?left:left+w+sep,cx=x+w/2;
       const label=isHost?cpu+' × '+fm(ncpu):'昇腾 '+key+' × '+fm(n);
       const kind=isHost?'cpu':'npu',count=isHost?ncpu:key==='310'?n/4:n;
       rect(x,ty,w,h,mix(co,7),6,mix(co,36));
       const unit=isHost?'Host':'Device';
       const desc=isHost?hostNote:fm(n*f.dies)+' 个 AI Die';
       if(tall)txt(cx,ty+12,unit,'sub');
       txt(cx,ty+(tall?30:normal?12:h*.28),label,skinny&&racks?'s':'b');
       if(normal){
         const y0=ty+(tall?44:21),y1=bottom-21;
         const columns=Math.min(8,count),gap=4;
         const cw=Math.min(29,(w-14-(columns-1)*gap)/columns),ch=Math.min(32,y1-y0);
         for(let i=0;i<columns;i++){
           const xx=cx-(columns*(cw+gap)-gap)/2+i*(cw+gap);
           const yy=(y0+y1-ch)/2;
           const finish=tracePart(kind,i===0);
           rect(xx,yy,cw,ch,mix(co,22),3,mix(co,56));
           if(cw>14&&ch>=18&&count<=8)txt(xx+cw/2,yy+ch/2,i,'s');
           finish();
         }
         txt(cx,bottom-11,desc,'sub');
       }else{
         const y=ty+h*.73,bx=x+4;
         const finish=tracePart(kind,true);
         rect(bx,y-7,16,14,mix(co,22),2,mix(co,56));
         txt(bx+8,y,'0','s');
         finish();
         txt(cx+9,y,desc,'sub');
       }
     }
     bridge(left+w,sep,H/2+6,f.gen===3?'灵衢':key==='910C'?'主机':'PCIe');
   }else if(layer===3){
     const [,,,cpu,,,,ram]=products[product];
     const gap=43,w=(width-gap-4)/2,dy=normal?3:2;
     const name=cpu==='鲲鹏 920'?'HCCS':'互联';
     for(let k=0;k<2;k++){
       const x=left+k*(w+gap),cx=x+w/2;
       const a=normal?ty+Math.min(23,H*.245):ty;
       if(normal)txt(cx,(a+ty)/2,'CPU '+k+' · '+cpu,'b');
       const mh=tall?Math.min(32,H*.225):0;
       const y=a+(tall?mh+dy:0),ch=(bottom-y-dy)*.5;
       if(tall)word(x,a,w,mh,'寄存器 · L1 / L2',host);
       word(x,y,w,ch,tall?'L3 缓存 · 多核共享':'L1 / L2 / L3 缓存',host);
       word(x,y+ch+dy,w,ch,skinny?'控制器 → '+ram:'内存控制器 → '+ram,host,true);
     }
     bridge(left+w,gap,H/2+6,name);
   }else if(layer===1){
     const f=families[family],total=f.sku[version].cores,split=family==='910C';
     const num=split?2:1,gap=split?36:0,w=(width-4-gap)/num;
     for(let i=0;i<num;i++){
       const x=left+i*(w+gap),cx=x+w/2,cc=total/num;
       const {caption,amount}=deviceMemory(family,version);
       const withIO=family==='910A'||f.gen===3;
       const desc=withIO?' · IO Die × '+f.dies:'';
       const top=ty+Math.min(Math.max(28,H*.40),40);
       const sub=normal;
       const yy=sub?top+Math.min(29,H*.27):top;
       rect(x,ty,w,bottom-ty,dieSurface,5);
       const mem=split?'HBM':f.mem;
       const nLabels=f.gen===3?2:1,labelW=Math.min(58,w*(split ? .42 : .20)),pad=3;
       const labelsW=nLabels*(labelW+pad),textX=x+labelsW+(w-labelsW)/2;
       const labelH=Math.min(19,(top-ty)/2);
       for(let j=0;j<nLabels;j++)dieLabel(x+pad+j*(labelW+pad),ty+1,labelW,labelH,i+j);
       txt(textX,ty+(top-ty)*.26,mem+(sub?'':desc),skinny||w<168?'s':'b');
       txt(cx,ty+(top-ty)*.74,sub?caption:amount+' · L2 '+cache.size,'sub');
       if(sub)word(x,top,w,yy-top-3,(w<160?'L2':cache.name)+' · '+cache.size+desc,dev);
       if(f.gen===1){
         word(x,yy,w,bottom-yy,'耦合式 AI Core × '+total,dev,true);
       }else{
         const bw=(w-4)/2,h=bottom-yy;
         for(let j=0;j<2;j++){
           const v=j===0,co=v?vec:cube,count=cc*(v?2:1),bx=x+j*(bw+4);
           const lab=(v?'AIV':'AIC')+(total?' × '+count:' · 核数待核实');
           rect(bx,yy,bw,h,mix(co,8),4,mix(co,33));
           const marks=total&&h>=41&&bw>=64;
           txt(bx+bw/2,yy+(marks?11:h/2),lab,bw<76?'s':'b');
           if(marks)coremarks(bx+4,yy+21,bw-8,h-25,count,co);
         }
       }
     }
     if(split)bridge(left+w,gap,H/2+6,'SIO');
   }else{
     const old=core==='max'||core==='mini',newest=core==='a5';
     const [ub,l1,ab,c]=capacities[core];
     const infoH=normal?Math.min(23,H*.27):0;
     const arch=old?'耦合式 AI Core':'2 AIV + 1 AIC · '+(newest?'SIMD / SIMT':'SIMD');
     if(normal)word(left,ty,width-4,infoH-2,cache.title+' · '+cache.size+(width<420?'':' · '+arch),dev);
     const h=(H-4-infoH-4)/2;
     const lineOf=(start,items,both=false)=>{
       const gap=skinny?10:14,w=(width-4-gap*(items.length-1))/items.length;
       items.forEach(([label,co,caption],i)=>{
         const x=left+i*(w+gap);
         if(tall&&h>=32&&caption)box(x,start,w,h,co,label,caption);
         else word(x,start,w,h,label,co);
         if(i+1<items.length)link(x+w+2,start+h/2,x+w+gap-2,start+h/2,both);
       });
     };
     const y=ty+infoH;
     const vectorPath=[['UB',vec,ub],['Vector',vec],['UB',vec,ub]];
     if(normal)lineOf(y,vectorPath);
     else lineOf(y,[['L2 '+cache.size,dev],['UB',vec],['Vector',vec]],true);
     lineOf(y+h+4,[['L1',cube,l1],['L0A/B',cube,ab],['Cube',cube],['L0C',cube,c],[old?'Vector':'Fixpipe',old?vec:cube]]);
   }
 }
 let lastWidth=0,lastHeight=0;
 function render(){
   if(!root.clientWidth)return;
   lastWidth=figure.clientWidth;lastHeight=figure.clientHeight;
   body='';width=Math.max(284,lastWidth);
   const tableView=layer===2&&topic!=='diagram';
   svg.hidden=tableView;svg.style.display=tableView?'none':'block';reference.hidden=!tableView;
   const grid=getComputedStyle(root).getPropertyValue('--grid-view').trim()==='1';
   let h=[overview,single,internal,hostMemory][layer]();
   if(grid&&!tableView&&lastWidth&&lastHeight){
     body='';
     // Keep the whole schematic visible in short windows without merging labels.
     const compact=lastHeight<[144,159,194,138][layer]&&document.body.hasAttribute('data-many')&&!document.body.hasAttribute('data-focus');
     const fit=compact?Math.max(1,280/lastWidth,(layer===1?46:42)/lastHeight):Math.max(1,284/lastWidth,[154,174,224,150][layer]/lastHeight);
     width=Math.round(lastWidth*fit);
     h=Math.round(lastHeight*fit);
     const type=Math.min(width<400?12:width<530?13:16,Math.max(12.5,Math.round(h/(layer===2||layer===1?22:15))));
     svg.style.setProperty('--diagram-type',type+'px');
     svg.style.setProperty('--diagram-small',Math.max(11,type-1.5)+'px');
     if(compact)compactDiagram(h);
     else [gridSystem,gridNpu,gridCore,gridHost][layer](h);
   }
   if(cache&&!tableView)desc+=cache.description;
   svg.setAttribute('viewBox','0 0 '+width+' '+h);svg.setAttribute('height',String(h));svg.setAttribute('aria-label',desc);svg.innerHTML=body;
   get('[data-meta]').textContent=info;get('[data-foot]').textContent=foot;
   if(tableView&&grid&&reference.offsetHeight)reference.scrollTop=0;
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
 const ro=new ResizeObserver(()=>{
   if(!root.clientWidth)return;
   const grid=getComputedStyle(root).getPropertyValue('--grid-view').trim()==='1';
   if(figure.clientWidth!==lastWidth||grid&&topic==='diagram'&&lastHeight!==figure.clientHeight)render();
 });
 ro.observe(figure);
 return {refresh,disconnect:()=>ro.disconnect()};
 }

 // The buttons and shared listbox use the same option data as the diagrams.
 const picker=document.getElementById('picker'), list=document.getElementById('choice-list');
 const pickerHeading=picker.querySelector('.picker-heading');
 let popup=null,highlight=0,search='',lastSearch=0;

 function describeField(field){
   const selected=field.selectedOptions[0];
   return field.closest('.cpu') ? selected.parentElement.label : selected.textContent;
 }
 function closePicker(restore=false){
   if(!popup)return;
   const {button}=popup;
   popup=null;picker.hidden=true;
   button.setAttribute('aria-expanded','false');
   button.removeAttribute('aria-activedescendant');
   if(restore&&button.isConnected)button.focus({preventScroll:true});
 }
 function placePicker(){
   if(!popup)return;
   const rect=popup.button.getBoundingClientRect();
   const pad=9,width=Math.min(324,innerWidth-2*pad);
   const below=innerHeight-rect.bottom-pad,above=rect.top-pad;
   const up=below<Math.min(375,above);
   const room=Math.max(130,Math.min(480,(up?above:below)-6,innerHeight-18));
   picker.style.width=width+'px';
   picker.style.maxHeight=room+'px';
   picker.style.left=Math.min(innerWidth-width-pad,Math.max(pad,rect.left))+'px';
   picker.style.top=Math.max(pad,up ? rect.top-picker.offsetHeight-6 : rect.bottom+6)+'px';
 }
 function markItem(index,scroll=true){
   const options=popup.items;
   options[highlight]?.classList.remove('highlight');
   highlight=Math.min(options.length-1,Math.max(0,index));
   const item=options[highlight];
   item.classList.add('highlight');
   popup.button.setAttribute('aria-activedescendant',item.id);
   if(scroll){
     const y=item.offsetTop-list.offsetTop;
     if(y<list.scrollTop)list.scrollTop=y;
     if(y+item.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=y+item.offsetHeight-list.clientHeight;
   }
 }
 function pick(item){
   const {field}=popup;
   closePicker(true);
   field.value=item.dataset.value;
   // Selecting the same system again also resets any custom combinations.
   field.dispatchEvent(new Event('change',{bubbles:true}));
 }
 function showOptions(field,button){
   if(popup?.button===button){closePicker();return}
   closePicker();
   const options=[...field.options];
   if(field.hasAttribute('data-product'))options.sort((a,b)=>{
     const left=products[Number(a.value)],right=products[Number(b.value)];
     return left[1]-right[1]||natural.compare(left[0],right[0]);
   });
   const matches=options.filter(o=>o.classList.contains('compatible'));
   const other=options.filter(o=>!o.classList.contains('compatible'));
   const label=field.getAttribute('aria-label');
   const machineName=field.closest('.machine').querySelector('.system select').selectedOptions[0].text;
   const title=matches.length ? machineName+' · 适配 '+matches.length+' 项' : label;
   pickerHeading.textContent=title;
   list.setAttribute('aria-label',label);
   list.replaceChildren();
   const items=[];
   function append(option){
     const item=document.createElement('div');
     const selected=option.selected,compatible=option.classList.contains('compatible');
     item.setAttribute('role','option');
     item.setAttribute('aria-selected',String(selected));
     item.classList.toggle('compatible',compatible);
     item.dataset.value=option.value;
     item.id='choice-'+items.length;
     const name=document.createElement('span');name.textContent=option.text;
     if(field.closest('.cpu')){
       const detail=document.createElement('small');
       detail.textContent=option.parentElement.label;
       name.append(detail);
     }
     item.append(name);
     const status=document.createElement('span');
     status.className='state';
     status.textContent=selected?(matches.length&&!compatible?'混搭 ✓':'已选 ✓'):compatible?'适配':'';
     item.append(status);
     items.push(item);list.append(item);
   }
   matches.forEach(append);
   if(matches.length&&other.length){
     const separator=document.createElement('div');
     separator.className='other-options';
     separator.textContent='其他型号 · 可自由搭配';
     list.append(separator);
   }
   other.forEach(append);
   popup={field,button,items};
   button.setAttribute('aria-expanded','true');
   picker.hidden=false;placePicker();
   list.scrollTop=0;highlight=0;search='';
   markItem(items.findIndex(item=>item.dataset.value===field.value));
 }
 function initChoice(field){
   const button=document.createElement('button');
   button.type='button';button.className='choice';
   button.setAttribute('role','combobox');
   button.setAttribute('aria-haspopup','listbox');
   button.setAttribute('aria-controls','choice-list');
   button.setAttribute('aria-expanded','false');
   const content=document.createElement('span');
   button.append(content);
   field.hidden=true;field.after(button);
   button.addEventListener('click',()=>showOptions(field,button));
   button.addEventListener('keydown',event=>{
     const k=event.key;
     if(event.ctrlKey||event.metaKey)return;
     if(k==='Tab'){closePicker();return}
     if(k==='Escape'&&popup){event.stopPropagation();event.preventDefault();closePicker(true);return}
     if(!['Enter',' ','ArrowDown','ArrowUp','Home','End','PageDown','PageUp'].includes(k)&&k.length!==1)return;
     event.preventDefault();
     if(popup?.button!==button){
       showOptions(field,button);
       if(['Enter',' ','ArrowDown','ArrowUp'].includes(k))return;
     }
     if(k==='Enter'||k===' '){pick(popup.items[highlight]);return}
     const to={ArrowDown:highlight+1,ArrowUp:highlight-1,Home:0,End:popup.items.length-1,PageDown:highlight+6,PageUp:highlight-6};
     if(k in to){markItem(to[k]);return}
     if(performance.now()-lastSearch>700)search='';
     search+=k.toLowerCase();lastSearch=performance.now();
     const index=popup.items.findIndex(el=>el.firstChild.textContent.toLowerCase().includes(search));
     if(index>=0)markItem(index);
   });
   return ()=>{
     const option=field.selectedOptions[0],text=describeField(field);
     const custom=field.querySelector('option.compatible')&&!option.classList.contains('compatible');
     button.classList.toggle('custom',!!custom);
     button.title=field.getAttribute('aria-label')+' · '+option.text+(custom?'（自由搭配）':'');
     button.setAttribute('aria-label',button.title);
     content.textContent=text;
   };
 }
 list.addEventListener('pointermove',e=>{
   const item=e.target.closest('[role=option]');
   if(item&&popup&&e.pointerType!=='touch')markItem(popup.items.indexOf(item),false);
 });
 list.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')e.preventDefault()});
 list.addEventListener('click',e=>{
   const item=e.target.closest('[role=option]');
   if(popup&&item)pick(item);
 });
 document.addEventListener('pointerdown',e=>{
   if(popup&&!picker.contains(e.target)&&!popup.button.contains(e.target))closePicker();
 });
 document.addEventListener('focusin',e=>{
   if(popup&&!picker.contains(e.target)&&e.target!==popup.button)closePicker();
 });
 addEventListener('resize',()=>closePicker());
 addEventListener('scroll',e=>{
   if(!popup||picker.contains(e.target))return;
   const r=popup.button.getBoundingClientRect();
   if(r.bottom<=0||r.top>=innerHeight)closePicker();
   else placePicker();
 },{capture:true,passive:true});

 const main=document.querySelector('main');
 const template=main.querySelector('.machine').cloneNode(true);
 const machines=[],maxMachines=3;
 const storageKey='ascend-hardware.machines.v1';
 const addButton=document.getElementById('compare-add');
 const removeButton=document.getElementById('compare-remove');
 const goBack=document.getElementById('back-to-compare');
 const desktop=matchMedia('(min-width:640px) and (min-height:540px)');
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 // The arrival map is shared by the drifting grains and the real DOM surface.
 // Its contours grow in several places, with a gentle bias toward the left.
 const forming=new Map(),fieldsByShape=new Map();
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 let filterSerial=0;
 function arrivalMap(index){
   if(fieldsByShape.has(index))return fieldsByShape.get(index);
   const map=document.createElement('canvas'),w=map.width=300,h=map.height=220;
   const ctx=map.getContext('2d'),image=ctx.createImageData(w,h);
   const values=new Float32Array(w*h);
   let seed=9247+index*827;
   const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   // Interpolate multiple scales of noise, from broad folds to individual grains.
   for(const [n,amplitude] of [[4,.16],[8,.087],[17,.048],[36,.025],[78,.017],[160,.012]]){
     const stride=n+1,lattice=Float32Array.from({length:stride*stride},()=>random()-.5);
     for(let y=0;y<h;y++){
       const v=y*n/h,iy=Math.floor(v),fy=ease(v-iy);
       for(let x=0;x<w;x++){
         const u=x*n/w,ix=Math.floor(u),fx=ease(u-ix),i=iy*stride+ix;
         const a=lattice[i]+fx*(lattice[i+1]-lattice[i]);
         const b=lattice[i+stride]+fx*(lattice[i+stride+1]-lattice[i+stride]);
         values[y*w+x]+=amplitude*(a+fy*(b-a));
       }
     }
   }
   const flip=index%2,shift=random()*.17;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const u=x/w,v=flip?1-y/h:y/h,i=y*w+x,fold=values[i];
     const px=u+fold*.54,py=v+fold*.38;
     const island=Math.min(Math.hypot(px-.19,py-.39-shift),
       .085+Math.hypot(px-.49,py-.18),.03+Math.hypot(px-.63,py-.77),
       .065+Math.hypot(px-.85,py-.32));
     const rim=Math.max(0,1-8*Math.min(u,1-u,v,1-v));
     const arrival=.135+.415*u+.415*island+fold+.073*rim+(random()-.5)*.038;
     values[i]=Math.min(.89,Math.max(.11,arrival));
     image.data[4*i+3]=Math.round(255*(1-values[i]));
   }
   ctx.putImageData(image,0,0);
   const field={url:map.toDataURL(),at:(u,v)=>values[Math.floor(v*h)*w+Math.floor(u*w)]};
   fieldsByShape.set(index,field);
   return field;
 }
 function dissolve(defs,panel,field){
   const id='coalescence-'+(++filterSerial);
   // Ramp the alpha of a fixed texture. This never snapshots, stretches or
   // duplicates the text, and the page only uploads one texture per panel.
   const filter=document.createElementNS('http://www.w3.org/2000/svg','filter');
   filter.id=id;
   filter.setAttribute('x','0');filter.setAttribute('y','0');
   filter.setAttribute('width','100%');filter.setAttribute('height','100%');
   filter.setAttribute('color-interpolation-filters','sRGB');
   // Alpha times inverse alpha isolates just the translucent, settling edge.
   filter.innerHTML='<feImage preserveAspectRatio="none" href="'+field.url+'"/>'+
     '<feComponentTransfer result="coverage"><feFuncA type="linear" slope="4.6" intercept="-4.6"/></feComponentTransfer>'+
     '<feComposite in="SourceGraphic" in2="coverage" operator="in" result="surface"/>'+
     '<feComposite in="surface" in2="coverage" operator="out" result="rim"/>'+
     '<feFlood flood-color="#ecd3ab" flood-opacity=".85"/>'+
     '<feComposite in2="rim" operator="in"/>'+
     '<feComposite in2="surface" operator="over"/>';
   defs.append(filter);
   panel.style.filter='url(#'+id+')';
   return filter.querySelector('feFuncA');
 }
 function gather(panel,field,box,duration,delay,subtle){
   const r=panel.getBoundingClientRect(),grains=[];
   const x0=r.left-box.left,y0=r.top-box.top,rand=Math.random;
   const count=Math.min(2150,Math.round(r.width*r.height/(subtle?580:92)));
   const scale=Math.min(1.4,Math.max(.52,Math.min(r.width,r.height)/355));
   const phase=rand()*6.28;
   for(let j=0;j<count;j++){
     const u=rand(),v=rand(),t=field.at(u,v);
     const flow=phase+u*3.2+v*4.6+Math.sin(6*u-3*v)+(rand()-.5)*1.9;
     const reach=scale*(24+rand()**1.4*193)*(subtle ? .25 : 1);
     const radius=.47+rand()**4*1.5,depth=rand()**6;
     grains.push({
       x:x0+r.width*u,y:y0+r.height*v,dx:reach*Math.cos(flow),dy:reach*Math.sin(flow),
       arc:(.26+rand()*.47)*Math.sin(phase+v*6.4),r:radius,depth,
       alpha:(.52+.47*rand())*(subtle ? .35 : 1),tone:Math.floor(rand()*4),
       born:t*.27+rand()*.12-.115,land:t+.03+rand()*.07
     });
   }
   return {panel,grains,delay,duration};
 }
 const glints=['#e2c091','#c4a778','#fbefd9','#e8e7e1'].map(color=>{
   const c=document.createElement('canvas');c.width=c.height=24;
   const g=c.getContext('2d'),shade=g.createRadialGradient(12,12,0,12,12,12);
   for(const [stop,a] of [[0,'ff'],[.22,'ee'],[.44,'92'],[.73,'28'],[1,'00']])shade.addColorStop(stop,color+a);
   g.fillStyle=shade;g.fillRect(0,0,24,24);return c;
 });
 function drift(ctx,grains,time){
   for(const g of grains){
     const t=(time-g.born)/(g.land-g.born);
     if(t<=0||t>=1)continue;
     const remain=(1-t)*(1-t)*(1+t),curl=4*t*(1-t)*g.arc*remain;
     const x=g.x+g.dx*remain-g.dy*curl,y=g.y+g.dy*remain+g.dx*curl;
     const blur=1+g.depth*3.8*remain,size=g.r*blur*1.78;
     ctx.globalAlpha=g.alpha*ease(t*3.7)*ease((1-t)*4.2)/blur;
     ctx.drawImage(glints[g.tone],x-size,y-size,size*2,size*2);
   }
 }
 function settle(node){
   const state=forming.get(node);
   if(!state)return;
   forming.delete(node);
   cancelAnimationFrame(state.frame);
   state.canvas.remove();state.defs.remove();
   for(const panel of node.querySelectorAll('.plate')){
     panel.style.removeProperty('filter');panel.parentElement.style.removeProperty('--presence');
   }
   node.style.removeProperty('--fork');node.style.removeProperty('--link');
   delete node.dataset.reveal;
 }
 function reveal(node,phase){
   settle(node);
   if(node.hasAttribute('data-trace')||quiet.matches||document.hidden||catalog.open||document.body.hasAttribute('data-focus'))return;
   const subtle=phase==='change',canvas=document.createElement('canvas');
   const ctx=canvas.getContext('2d');
   if(!ctx)return;
   const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');
   defs.setAttribute('aria-hidden','true');defs.setAttribute('width','0');defs.setAttribute('height','0');
   defs.style.position='absolute';
   canvas.className='motes';canvas.setAttribute('aria-hidden','true');
   const state={canvas,defs,frame:0};
   forming.set(node,state);
   node.dataset.reveal=phase;
   let started,parts,previous;
   function paint(now){
     if(!node.isConnected||node.hidden||quiet.matches||document.hidden||catalog.open){settle(node);return}
     if(!parts){
       const box=node.getBoundingClientRect();
       if(!box.width||!box.height){settle(node);return}
       const dpr=Math.min(devicePixelRatio||1,1.6,Math.sqrt(2500000/(box.width*box.height)));
       canvas.width=Math.round(box.width*dpr);canvas.height=Math.round(box.height*dpr);
       ctx.scale(dpr,dpr);node.append(defs,canvas);
       const step=subtle?115:desktop.matches?525:255;
       const duration=subtle?620:desktop.matches?2220:1800;
       parts=Array.from(node.querySelectorAll('.plate'),(panel,i)=>{
         const field=arrivalMap(i);
         const part=gather(panel,field,box,duration,[0,step,step,2*step][i],subtle);
         if(!subtle)part.transfer=dissolve(defs,panel,field);
         return part;
       });
       started=now;
     }
     const elapsed=now-started;
     if(elapsed>=parts[3].delay+parts[3].duration){settle(node);return}
     if(previous===undefined||now-previous>=14){
       previous=now;
       ctx.clearRect(0,0,canvas.width,canvas.height);
       for(const {panel,transfer,delay,duration,grains} of parts){
         const t=(elapsed-delay)/duration;
         if(t<0)continue;
         if(transfer){
           panel.parentElement.style.setProperty('--presence',ease(t/.48));
           transfer.setAttribute('intercept',String((t-1)*4.6+.5));
         }
         if(t<=1)drift(ctx,grains,t);
       }
       if(!subtle){
         node.style.setProperty('--fork',ease((elapsed-1190)/560));
         node.style.setProperty('--link',ease((elapsed-1740)/560));
       }
     }
     state.frame=requestAnimationFrame(paint);
   }
   state.frame=requestAnimationFrame(paint);
 }
 function settleAll(){for(const node of forming.keys())settle(node)}
 quiet.addEventListener('change',settleAll);
 document.addEventListener('visibilitychange',settleAll);
 addEventListener('resize',settleAll);
 let solo=null;
 function saveAll(){
   try{
     localStorage.setItem(storageKey,JSON.stringify(machines.map(m=>m.fields.map(f=>f.value))));
   }catch{ /* Works without storage, too. */ }
 }
 function setIfKnown(field,value){
   if([...field.options].some(o=>o.value===value))field.value=value;
 }
 function bindLayerHighlights(node){
   const switches=[...node.querySelectorAll('button.trace-toggle')];
   const activeRoutes=new Set();
   node.addEventListener('click',event=>{
     const trigger=event.target.closest('[data-trace-pick]');
     if(!trigger||event.target.matches('svg.atl-fig'))return;
     const selection=window.getSelection();
     if(trigger.closest('svg')&&selection&&!selection.isCollapsed&&node.contains(selection.anchorNode))return;

     const route=trigger.dataset.tracePick;
     if(activeRoutes.has(route))activeRoutes.delete(route);
     else activeRoutes.add(route);
     // Derive every panel from the same active routes. Shared instances use their union in CSS.
     for(const button of switches){
       const on=activeRoutes.has(button.dataset.tracePick);
       button.setAttribute('aria-pressed',String(on));
       button.closest('.plate').classList.toggle('trace-selected',on);
     }
     if(activeRoutes.size)node.dataset.trace=[...activeRoutes].join(' ');
     else delete node.dataset.trace;
   });
 }
 function addMachine(saved){
   if(machines.length===maxMachines)return;
   closePicker();
   const node=machines.length?template.cloneNode(true):main.querySelector('.machine');
   if(machines.length)main.append(node);
   const panels=[...node.querySelectorAll('.plate')];
   bindLayerHighlights(node);
   node.addEventListener('pointerdown',()=>settle(node),{capture:true});
   node.addEventListener('focusin',()=>settle(node));
   const views=panels.map(panel=>{
     panel.append(document.getElementById('diagram').content.cloneNode(true));
     panel.querySelector('.atl-head').append(document.getElementById('zoom').content.cloneNode(true));
     panel.querySelector('.zoom').addEventListener('click',()=>enlarge(panel.classList.contains('expanded')?null:panel));
     return mount(panel);
   });
   const fields=[...node.querySelectorAll('select')];
   const [system,cpu,npu,core]=fields;
   const choices=fields.map(initChoice);
   const machine={node,panels,views,fields};
   const preferred=[6,4,9,1].find(id=>!machines.some(m=>Number(m.fields[0].value)===id));
   system.value=String(preferred);
   if(saved)setIfKnown(system,saved[0]);
   function sync(link){
     const product=products[Number(system.value)],family=product[5];
     const compatible=[
       [cpu,opt=>opt.value===system.value],
       [npu,opt=>{
         const [key,index]=opt.value.split('-');
         return matchesNpu(product,key,Number(index));
       }],
       [core,opt=>opt.value===coreFor[family]]
     ];
     for(const [field,test] of compatible){
       for(const o of field.options)o.classList.toggle('compatible',test(o));
       if(link)field.value=[...field.options].find(test).value;
     }
   }
   sync(true);
   if(saved)fields.slice(1).forEach((field,i)=>setIfKnown(field,saved[i+1]));
   function update(changed){
     if(changed&&changed!==system){
       choices[fields.indexOf(changed)]();
       views[panels.indexOf(changed.closest('.plate'))].refresh();
       if(changed===npu)views[panels.indexOf(core.closest('.plate'))].refresh();
     }else{
       choices.forEach(draw=>draw());
       const product=products[Number(system.value)];
       node.setAttribute('aria-label',product[0]);
       const photo=node.querySelector('[data-layer="system"] .photo-slot img');
       photo.src='./art/'+product[9]+'.webp';
       photo.alt=product[0]+' 整机外观概念图';
       views.forEach(v=>v.refresh());
     }
   }
   for(const field of fields){
     field.addEventListener('change',()=>{
       if(field===system)sync(true);
       update(field);saveAll();
       if(field===system)reveal(node,'change');
     });
   }
   node.querySelector('.discard').addEventListener('click',()=>removeMachine(machine));
   node.querySelector('.isolate').addEventListener('click',()=>isolate(machine));
   machines.push(machine);
   update();
   reveal(node,'enter');
 }
 function refreshLayout(){
   const count=machines.length;
   document.body.dataset.count=String(count);
   document.body.toggleAttribute('data-solo',!!solo);
   document.body.toggleAttribute('data-many',!solo&&count>1);
   main.style.setProperty('--rows',solo?1:count);
   document.getElementById('compare-count').textContent=count+' / '+maxMachines;
   addButton.disabled=count===maxMachines;
   removeButton.disabled=count<=1;
   goBack.hidden=!solo;
   machines.forEach(({node,panels,fields},i)=>{
     const suffix=i?'-'+(i+1):'';
     node.hidden=!!solo&&solo.node!==node;
     node.querySelector('.row-index').textContent='0'+(i+1);
     node.querySelector('.discard').setAttribute('aria-label','移除第 '+(i+1)+' 台整机');
     for(const panel of panels){
       const id=panel.id.split('-')[0]+suffix;
       panel.id=id;
       panel.querySelector('h2').id=id+'-title';
       panel.setAttribute('aria-labelledby',id+'-title');
     }
     fields.forEach(field=>field.id=field.id.replace(/-\d+$/,'')+suffix);
   });
   enlarge(null);
 }
 function isolate(machine){
   settleAll();
   solo=machine;
   refreshLayout();
   if(machine)reveal(machine.node,'enter');
   if(machine)goBack.focus({preventScroll:true});
 }
 function removeMachine(machine){
   if(machines.length===1||!machine)return;
   settleAll();
   closePicker();
   machine.views.forEach(v=>v.disconnect());
   machine.node.remove();
   machines.splice(machines.indexOf(machine),1);
   if(solo===machine)solo=null;
   refreshLayout();saveAll();
 }
 function enlarge(section){
   if(section)settleAll();
   closePicker();
   if(section)document.body.dataset.focus=section.id;
   else delete document.body.dataset.focus;
   for(const {panels,node,views} of machines){
     node.classList.toggle('has-expanded',!!section&&node.contains(section));
     panels.forEach((panel,i)=>{
       const active=section===panel,toggle=panel.querySelector('.zoom');
       panel.classList.toggle('expanded',active);
       toggle.title=active?'返回总览 (Esc)':'放大'+panel.querySelector('h2').textContent;
       toggle.setAttribute('aria-label',toggle.title);
       toggle.setAttribute('aria-expanded',String(active));
       toggle.querySelector('span').textContent=active?'返回总览':'放大';
       if(!section||active)views[i].refresh();
     });
   }
   window.scrollTo(0,0);
 }
 addButton.addEventListener('click',()=>{
   settleAll();addMachine();refreshLayout();saveAll();
   if(!desktop.matches)machines.at(-1).node.scrollIntoView({block:'start'});
 });
 removeButton.addEventListener('click',()=>removeMachine(machines.at(-1)));
 goBack.addEventListener('click',()=>isolate(null));
 let savedMachines;
 try{
   savedMachines=JSON.parse(localStorage.getItem(storageKey));
   if(!Array.isArray(savedMachines)){
     const legacy=localStorage.getItem('ascend-hardware.system-model');
     if(legacy)savedMachines=[[legacy]];
   }
 }catch{ /* Use the default Atlas 800T A3 example. */ }
 if(Array.isArray(savedMachines))savedMachines.filter(Array.isArray).slice(0,maxMachines).forEach(addMachine);
 if(!machines.length)addMachine();
 refreshLayout();
 desktop.addEventListener('change',()=>enlarge(null));
 document.addEventListener('keydown',event=>{
   if(event.key!=='Escape'||catalog.open)return;
   if(popup){closePicker(true);return}
   if(document.body.dataset.focus){
     const b=document.querySelector('.expanded .zoom');
     enlarge(null);b.focus({preventScroll:true});
   }else if(solo){
     const b=solo.node.querySelector('.isolate');
     isolate(null);b.focus({preventScroll:true});
   }
 });
 const fullscreen=document.getElementById('full');
 if(document.fullscreenEnabled){
   fullscreen.hidden=false;
   fullscreen.addEventListener('click',async()=>{
     try{
       if(document.fullscreenElement)await document.exitFullscreen();
       else await document.documentElement.requestFullscreen();
     }catch{fullscreen.hidden=true}
   });
   document.addEventListener('fullscreenchange',()=>{
     const label=document.fullscreenElement?'退出全屏':'全屏';
     fullscreen.querySelector('span').textContent=label;
     fullscreen.title=label;
     fullscreen.setAttribute('aria-label',label);
     fullscreen.setAttribute('aria-pressed',String(!!document.fullscreenElement));
   });
 }
 const anchors=[...document.querySelectorAll('nav a')];
 function markSection(){
   let active=0;
   const current=solo||machines.filter(m=>m.node.getBoundingClientRect().top<=135).at(-1)||machines[0];
   const sections=current.panels;
   sections.forEach((el,i)=>{if(el.getBoundingClientRect().top<=120)active=i});
   if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)active=sections.length-1;
   anchors.forEach((a,i)=>{
     a.href='#'+sections[i].id;
     if(i===active)a.setAttribute('aria-current','location');
     else a.removeAttribute('aria-current');
   });
 }
 addEventListener('scroll',markSection,{passive:true});
 addEventListener('resize',markSection);
 markSection();
})();
