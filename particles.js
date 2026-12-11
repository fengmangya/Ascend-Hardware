/* A slow star field, a changing graph of nearby stars, and pointer flybys.
   All animation is behind the opaque diagrams and uses CSS pixels. */
(() => {
  'use strict';
  const canvas = document.getElementById('particles');
  const toggle = document.getElementById('motion');
  const catalog = document.getElementById('catalog');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'ascend-hardware.particles';
  let enabled = !reduce.matches;
  try { enabled = enabled && localStorage.getItem(key) !== 'off'; } catch { /* No persistent preferences. */ }

  const tau = 2*Math.PI, rand = (a,b) => a+Math.random()*(b-a);
  const colors = ['#8ed4ff','#acbaff','#87e1e5','#d8cbff','#ffdba9'];
  const nodes=[], dust=[], edges=new Map();
  const well={x:0,y:0,tx:0,ty:0,active:false,strength:0};
  let w=0,h=0,range=0,radius=0,last=0,time=0,frame=0,timer=0;
  const allowed = () => enabled && !document.hidden && !catalog.open;

  // Cache the soft halo. Only a few of the brightest stars get diffraction spikes.
  const halos = colors.map(ink=>{
    const tile=document.createElement('canvas');
    tile.width=tile.height=64;
    const brush=tile.getContext('2d'), glow=brush.createRadialGradient(32,32,0,32,32,32);
    for(const [r,a] of [[0,'fb'],[.1,'a2'],[.25,'4f'],[.55,'16'],[1,'00']])glow.addColorStop(r,ink+a);
    brush.fillStyle=glow;brush.fillRect(0,0,64,64);
    return tile;
  });

  // Randomized positions within cells leave both long, sparse chains and
  // small groups instead of a fixed illustration or an all-to-all web.
  function point(x,y,near){
    const a=rand(0,tau), speed=near?rand(4,13):rand(.7,3.8);
    const bright=Math.random()**3;
    return {x,y,near,phase:rand(0,tau),a,speed,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,
      color:Math.random()<.065?4:Math.floor(rand(0,4)),alpha:near ? .62+bright*.33:.15+bright*.47,
      r:near?rand(1.05,1.7)+bright*.95:rand(.34,.74)+bright*.44,
      flare:near&&bright>.73,pass:0,cool:0,heat:0,trail:[],neighbors:[]};
  }
  function build(){
    if(!enabled)return;
    w=canvas.clientWidth;h=canvas.clientHeight;
    if(!w||!h)return;
    const density=Math.min(devicePixelRatio||1,2,Math.sqrt(4100000/(w*h)));
    canvas.width=Math.round(w*density);
    canvas.height=Math.round(h*density);
    ctx.setTransform(density,0,0,density,0,0);
    nodes.length=dust.length=0;
    edges.clear();
    const step=Math.max(68,Math.min(89,w/17),Math.sqrt(w*h/355));
    range=step*1.63;
    radius=Math.min(235,Math.max(125,Math.min(w,h)*.27));
    const nx=Math.ceil(w/step),ny=Math.ceil(h/step);
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const x=(i+rand(-.06,1.06))*w/nx,y=(j+rand(-.06,1.06))*h/ny;
      nodes.push(point(x,y,true));
    }
    const count=Math.min(2100,Math.round(w*h/1090));
    for(let i=0;i<count;i++)dust.push(point(rand(0,w),rand(0,h),false));
    paint(0);
  }

  // Give a star a nonzero impact parameter and enough energy to escape.
  // The softened central force bends the path, but never pins it to the cursor.
  function launch(p,dx,dy,d){
    const size=radius/215, mu=1230000*size**3;
    const peri=Math.min(d*.74,rand(19,51)*size);
    const excess=rand(78,125)*size, soft=14*size;
    const speed2=r=>excess*excess+2*mu/Math.hypot(r,soft);
    const tangential=peri*Math.sqrt(speed2(peri))/d;
    const inward=Math.sqrt(Math.max(0,speed2(d)-tangential*tangential));
    const spin=Math.random()<.79?1:-1;
    p.vx=(dx*inward-dy*spin*tangential)/d;
    p.vy=(dy*inward+dx*spin*tangential)/d;
    p.pass=1.48;p.cool=rand(3.6,6.4);
  }
  function advance(p,dt){
    const dx=well.x-p.x,dy=well.y-p.y,d2=dx*dx+dy*dy;
    p.cool=Math.max(0,p.cool-dt);
    // Stagger encounters. A stationary cursor does not sweep the field empty.
    if(well.active&&!p.cool&&d2<radius*radius&&d2>625){
      const rate=(p.near?1.8:1.15)*(1-d2/(radius*radius))**1.4;
      if(Math.random()<rate*dt)launch(p,dx,dy,Math.sqrt(d2));
    }
    if(p.pass>0){
      const s=radius/215,mu=1230000*s**3,soft2=(14*s)**2;
      // Small symplectic steps preserve the curved trajectory on slow displays.
      const steps=Math.max(1,Math.ceil(dt/.009)),delta=dt/steps;
      for(let i=0;i<steps;i++){
        const ax=well.x-p.x,ay=well.y-p.y;
        const k=mu*well.strength*delta/(ax*ax+ay*ay+soft2)**1.5;
        p.vx+=ax*k;p.vy+=ay*k;
        p.x+=p.vx*delta;p.y+=p.vy*delta;
      }
      p.pass-=dt;
      if(!well.active||d2>radius*radius||Math.hypot(p.vx,p.vy)>460*s)p.pass=0;
    }else{
      const angle=p.a+.7*Math.sin(.088*time+p.phase)+.36*Math.cos(p.y*.008+time*.061);
      const damping=1-Math.exp(-dt*(p.cool>0?2.2:.7));
      p.vx+=(Math.cos(angle)*p.speed-p.vx)*damping;
      p.vy+=(Math.sin(angle)*p.speed-p.vy)*damping;
      p.x+=dt*p.vx;p.y+=dt*p.vy;
    }
    const v2=p.vx*p.vx+p.vy*p.vy;
    p.heat=Math.min(1,Math.max(0,(Math.sqrt(v2)-20)/145));
    if(p.x< -15||p.x>w+15||p.y< -15||p.y>h+15){
      p.x=(p.x+w+45)%(w+30)-15;
      p.y=(p.y+h+45)%(h+30)-15;
      p.trail.length=0;
      p.pass=0;
    }
    if(p.heat>.1){
      p.trail.push([p.x,p.y]);
      if(p.trail.length>6)p.trail.shift();
    }else p.trail.length=0;
  }

  function linkStars(dt){
    const limit=range*range;
    for(const p of nodes)p.neighbors.length=0;
    // Keep the nearest two edges plus occasional short triangle closures.
    // Fade in new links and fade out old ones as neighbors drift past.
    for(let i=0;i<nodes.length;i++){
      const a=nodes[i];
      for(let j=i+1;j<nodes.length;j++){
        const b=nodes[j],dx=a.x-b.x,dy=a.y-b.y;
        const distance=dx*dx+dy*dy;
        if(distance>=limit||distance<36)continue;
        a.neighbors.push({id:j,distance});b.neighbors.push({id:i,distance});
      }
    }
    for(const edge of edges.values())edge.target=0;
    for(let i=0;i<nodes.length;i++){
      const p=nodes[i],candidates=p.neighbors;
      candidates.sort((a,b)=>a.distance-b.distance);
      for(let k=0;k<Math.min(3,candidates.length);k++){
        const {id,distance}=candidates[k];
        if(k===2&&distance>limit*.39)break;
        const key=Math.min(i,id)*nodes.length+Math.max(i,id);
        const target=(1-distance/limit)**1.32*(k===2 ? .43 : 1);
        let edge=edges.get(key);
        if(!edge){
          edge={a:p,b:nodes[id],brightness:dt?0:target,target:0};
          edges.set(key,edge);
        }
        edge.target=Math.max(edge.target,target);
      }
    }
    ctx.lineWidth=.9;
    for(const [key,e] of edges){
      const {a,b}=e;
      const d2=(a.x-b.x)**2+(a.y-b.y)**2;
      const heat=Math.max(a.heat,b.heat);
      e.brightness+=(e.target-e.brightness)*(1-Math.exp(-dt*(5+12*heat)));
      if(d2>limit*1.3||(!e.target&&e.brightness<.014)){
        edges.delete(key);continue;
      }
      ctx.strokeStyle=colors[a.color];
      ctx.globalAlpha=e.brightness*(.49+heat*.19);
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
  }
  function paintPoint(p){
    const {x,y,r,heat,color,trail}=p;
    if(x< -10||x>w+10||y< -10||y>h+10)return;
    const brightness=p.alpha*(.87+.13*Math.sin(time*.93+p.phase));
    const opacity=Math.min(1,brightness+heat*.35);
    if(trail.length>1){
      ctx.lineWidth=p.near ? 1 : .68;ctx.strokeStyle=colors[color];
      for(let i=1;i<trail.length;i++){
        ctx.globalAlpha=opacity*heat*.58*i/trail.length;
        ctx.beginPath();ctx.moveTo(...trail[i-1]);ctx.lineTo(...trail[i]);ctx.stroke();
      }
    }
    if(p.near||heat>.2){
      const halo=r*(5.8+3.3*heat);
      ctx.globalAlpha=opacity*.88;
      ctx.drawImage(halos[color],x-halo,y-halo,2*halo,2*halo);
    }
    if(p.flare){
      ctx.globalAlpha=.5*brightness;ctx.strokeStyle=colors[color];ctx.lineWidth=.75;
      ctx.beginPath();ctx.moveTo(x-r*3,y);ctx.lineTo(x+r*3,y);
      ctx.moveTo(x,y-r*3.5);ctx.lineTo(x,y+r*3.5);ctx.stroke();
    }
    ctx.globalAlpha=opacity;
    ctx.fillStyle=p.flare||heat>.64?'#f4faff':colors[color];
    ctx.beginPath();ctx.arc(x,y,r*(1+.15*heat),0,tau);ctx.fill();
  }

  function paint(dt){
    time+=dt;
    ctx.clearRect(0,0,w,h);
    const follow=1-Math.exp(-dt*16);
    well.x+=(well.tx-well.x)*follow;well.y+=(well.ty-well.y)*follow;
    well.strength+=((well.active?1:0)-well.strength)*(1-Math.exp(-dt*7));
    if(well.strength>.006){
      ctx.globalAlpha=.095*well.strength;
      ctx.drawImage(halos[1],well.x-radius,well.y-radius,radius*2,radius*2);
    }
    for(const p of dust){advance(p,dt);paintPoint(p)}
    for(const p of nodes)advance(p,dt);
    linkStars(dt);
    for(const p of nodes)paintPoint(p);
    ctx.globalAlpha=1;
  }
  function tick(now) {
    frame=0;
    if (!allowed()) return;
    // Skip redundant paints on high-refresh displays during a flyby.
    if (now-last<14.5) { frame=requestAnimationFrame(tick); return; }
    paint(Math.min(.085,Math.max(0,(now-last)/1000)));
    last=now;
    // Sleep between frames while reading. Only the small interaction zone needs
    // the higher refresh rate, and no work is scheduled in a hidden document.
    const wait=well.active || well.strength>.04 ? 0 : w<690 ? 70 : 34;
    timer=setTimeout(()=>{ timer=0; frame=requestAnimationFrame(tick); },wait);
  }
  function wake() {
    if (allowed() && !frame && !timer) {
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  function release() { well.active=false; }
  function sync() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    timer=frame=0;
    release();
    well.strength=0;
    if (allowed()) wake();
  }
  function move(event) {
    if (!allowed()) return;
    if (event.pointerType==='touch' || event.target.closest('.plate,header,.toolbar,#picker,nav,footer,button,select,dialog')) {
      release();
      return;
    }
    well.tx=event.clientX;
    well.ty=event.clientY;
    if (!well.strength) { well.x=well.tx; well.y=well.ty; }
    well.active=true;
  }
  function apply() {
    canvas.hidden=!enabled;
    toggle.setAttribute('aria-pressed',String(enabled));
    toggle.title=enabled ? '关闭背景粒子' : '开启背景粒子';
    if (enabled) build();
    else {
      dust.length=nodes.length=0;
      edges.clear();
      canvas.width=canvas.height=0;
    }
    sync();
  }

  toggle.hidden=false;
  toggle.addEventListener('click',()=>{
    enabled=!enabled;
    try { localStorage.setItem(key,enabled?'on':'off'); } catch { /* Optional. */ }
    apply();
  });
  reduce.addEventListener('change',()=>{
    if (reduce.matches) { enabled=false; apply(); }
  });
  addEventListener('pointermove',move,{passive:true});
  addEventListener('blur',release);
  document.documentElement.addEventListener('pointerleave',release);
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(catalog,{attributes:true,attributeFilter:['open']});
  new ResizeObserver(()=>{
    if (enabled && (canvas.clientWidth!==w || canvas.clientHeight!==h)) build();
  }).observe(canvas);
  apply();
})();
