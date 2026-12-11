/* Transparent star field with slowly precessing dust clouds and a local gravity well. */
(() => {
  'use strict';
  const canvas = document.getElementById('particles');
  const toggle = document.getElementById('motion');
  const catalog = document.getElementById('catalog');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dark = matchMedia('(prefers-color-scheme: dark)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'ascend-hardware.particles';
  const tau = 2*Math.PI;
  const rand = (min,max) => min + Math.random()*(max-min);
  let enabled = !reduce.matches;
  try { enabled = enabled && localStorage.getItem(key) !== 'off'; } catch { /* Storage is optional. */ }

  let w, h, radius, colors, fog, time = 0, last = 0, frame = 0, timer = 0;
  const stars = [], clouds = [];
  const well = {x:0, y:0, tx:0, ty:0, strength:0, active:false};
  const allowed = () => enabled && !document.hidden && !catalog.open;

  // Pre-render the soft, translucent light around the denser parts of a cloud.
  function palette() {
    colors = dark.matches ?
      ['#7fb6ff','#68dfd8','#b4a2ff','#c7e3ff'] : ['#3773ac','#14858d','#7664ad','#5d87b7'];
    fog = colors.map(color=>{
      const tile = document.createElement('canvas');
      tile.width = tile.height = 192;
      const brush = tile.getContext('2d');
      const gradient = brush.createRadialGradient(96,96,0,96,96,96);
      gradient.addColorStop(0,color+'49');
      gradient.addColorStop(.4,color+'21');
      gradient.addColorStop(1,color+'00');
      brush.fillStyle = gradient;
      brush.fillRect(0,0,192,192);
      return tile;
    });
  }

  // Choose a new composition in the unobstructed parts of this particular layout.
  function openSpace() {
    const boxes = [...document.querySelectorAll('header,.plate')].map(el=>el.getBoundingClientRect())
      .filter(b=>b.width && b.height);
    let best = -1, x, y;
    for (let i=0;i<84;i++) {
      const px=rand(.035,.965)*w, py=rand(.07,.96)*h;
      let score=Math.min(px, w-px, py, h-py);
      for (const b of boxes) {
        score=Math.min(score,Math.hypot(Math.max(b.left-px,px-b.right,0),Math.max(b.top-py,py-b.bottom,0)));
      }
      for (const c of clouds) {
        if (Math.hypot(c.x-px,c.y-py)<c.size*1.65) score=0;
      }
      score*=rand(.68,1.25);
      if (score>best) { x=px; y=py; best=score; }
    }
    return {x,y};
  }

  function star(color) {
    const depth = Math.random()**2;
    return {color,depth,r:rand(.42,.85)+depth*.72,opacity:rand(.16,.38)+depth*.16,
      phase:rand(0,tau),dx:0,dy:0,vx:0,vy:0};
  }

  function build() {
    if (!enabled) return;
    w=canvas.clientWidth;
    h=canvas.clientHeight;
    if (!w || !h) return;
    const density=Math.min(devicePixelRatio || 1,1.8,Math.sqrt(3300000/(w*h)));
    canvas.width=Math.round(w*density);
    canvas.height=Math.round(h*density);
    ctx.setTransform(density,0,0,density,0,0);
    stars.length=clouds.length=0;
    radius=Math.min(250,Math.max(110,Math.min(w,h)*.275));
    const count=Math.min(1450,Math.round(w*h/1340));
    for (let i=0;i<count;i++) {
      stars.push({...star(i%4),x:rand(-8,w+8),y:rand(-8,h+8)});
    }
    const n=w<690 ? 1 : w*h<980000 ? 2 : 3;
    const offset=Math.floor(rand(0,3));
    for (let i=0;i<n;i++) {
      const pos=openSpace();
      const size=Math.min(345,w*.34,h*.36)*rand(.78,1.14);
      const color=(i+offset)%3;
      const cloud={...pos,size,color,tilt:rand(-.62,.62),flat:rand(.21,.40),
        phase:rand(0,tau),speed:rand(.024,.05)*(Math.random()<.5 ? -1 : 1),dust:[],arcs:[]};
      for (let j=0;j<size*1.62;j++) {
        // A broad spread of orbital periods prevents a repeating loop.
        const orbit=rand(.19,1.13);
        const angle=rand(0,tau);
        const scatter=(Math.random()+Math.random()-1)*size;
        cloud.dust.push({...star(j%5===0 ? 3 : color),orbit,angle,
          speed:rand(.65,1.3)/Math.pow(.29+orbit,1.35),
          height:scatter*(j%4===0 ? .26 : .044)});
      }
      for (let j=0;j<9;j++) {
        cloud.arcs.push({r:rand(.32,1.14),start:rand(0,tau),length:rand(.42,2.4),speed:rand(.65,1.6)});
      }
      clouds.push(cloud);
    }
    paint(0);
  }

  // Each point keeps its own velocity relative to the background flow. Attraction
  // weakens smoothly at the edge; a sideways force makes the particles spiral in.
  function paintStar(p,x,y,dt) {
    const dx=well.x-x-p.dx, dy=well.y-y-p.dy;
    const d2=dx*dx+dy*dy;
    const pull=well.strength*Math.max(0,1-d2/(radius*radius))**2;
    if (pull || p.dx || p.dy) {
      const gravity=pull*(8+p.depth*6);
      const spin=pull*6.8;
      const drag=Math.exp(-2.3*dt);
      p.vx=(p.vx+(dx*gravity-dy*spin-2.5*p.dx)*dt)*drag;
      p.vy=(p.vy+(dy*gravity+dx*spin-2.5*p.dy)*dt)*drag;
      p.dx+=p.vx*dt;
      p.dy+=p.vy*dt;
      if (!pull && Math.abs(p.dx)+Math.abs(p.dy)+Math.abs(p.vx)+Math.abs(p.vy)<.08) {
        p.dx=p.dy=p.vx=p.vy=0;
      }
      x+=p.dx;
      y+=p.dy;
    }
    if (x<-5 || y<-5 || x>w+5 || y>h+5) return;
    const r=p.r*(1+.56*pull);
    const alpha=p.opacity*(.84+.16*Math.sin(time*(.32+.31*p.depth)+p.phase));
    const ink=colors[p.color];
    if (pull>.07 && p.vx*p.vx+p.vy*p.vy>500) {
      ctx.strokeStyle=ink;
      ctx.lineWidth=.85;
      ctx.globalAlpha=.46*pull;
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.quadraticCurveTo(x-.046*p.vx,y-.046*p.vy,x-.09*p.vx-.014*p.vy,y-.09*p.vy+.014*p.vx);
      ctx.stroke();
    }
    ctx.fillStyle=ink;
    ctx.globalAlpha=Math.min(.86,alpha*(1+pull*1.7));
    ctx.beginPath();
    ctx.arc(x,y,r,0,tau);
    ctx.fill();
  }

  function paintCloud(c,dt) {
    const t=c.phase+time*c.speed;
    const x=c.x+c.size*.115*Math.cos(t*1.19);
    const y=c.y+c.size*.085*Math.sin(1.73*t);
    const tilt=c.tilt+.24*Math.sin(t*.87);
    const flat=c.flat+.064*Math.cos(1.41*t);
    const co=Math.cos(tilt), si=Math.sin(tilt);
    const s=c.size;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(tilt);
    ctx.globalAlpha=dark.matches ? .43 : .30;
    ctx.drawImage(fog[c.color],-1.42*s,-flat*1.7*s,2.84*s,flat*3.4*s);
    ctx.globalAlpha=.29;
    ctx.drawImage(fog[(c.color+1)%3],s*(.34*Math.sin(t)-.7),-flat*s,1.4*s,flat*2*s);
    ctx.scale(1,flat);
    ctx.lineWidth=1.1;
    for (const a of c.arcs) {
      const start=a.start+t*a.speed,end=start+a.length,r=s*a.r;
      const gradient=ctx.createLinearGradient(Math.cos(start)*r,Math.sin(start)*r,Math.cos(end)*r,Math.sin(end)*r);
      gradient.addColorStop(0,colors[c.color]+'00');
      gradient.addColorStop(.54,colors[c.color]+'42');
      gradient.addColorStop(1,colors[c.color]+'00');
      ctx.strokeStyle=gradient;
      ctx.globalAlpha=.78;
      ctx.beginPath();
      ctx.arc(0,0,r,start,end);
      ctx.stroke();
    }
    ctx.restore();
    for (const p of c.dust) {
      p.angle+=dt*c.speed*p.speed;
      const r=p.orbit*s*(1+.07*Math.sin(2*p.angle+t));
      const u=r*Math.cos(p.angle);
      const v=r*Math.sin(p.angle)*flat+p.height+.036*s*Math.sin(3*p.angle+t)*p.orbit;
      paintStar(p,x+co*u-si*v,y+si*u+co*v,dt);
    }
  }

  function paint(dt) {
    time+=dt;
    ctx.clearRect(0,0,w,h);
    const follow=1-Math.exp(-dt*13);
    well.x+=(well.tx-well.x)*follow;
    well.y+=(well.ty-well.y)*follow;
    well.strength+=((well.active?1:0)-well.strength)*(1-Math.exp(-dt*6));
    if (well.strength<.002 && !well.active) well.strength=0;
    for (const s of stars) {
      const travel=(1.5+4*s.depth)*dt;
      s.x+=travel*(.4+Math.cos(.009*s.y+time*.083+s.phase));
      s.y+=travel*Math.sin(.006*s.x-time*.119+s.phase*.3);
      if (s.x>w+8) s.x=-8;
      if (s.x<-8) s.x=w+8;
      if (s.y>h+8) s.y=-8;
      if (s.y<-8) s.y=h+8;
      paintStar(s,s.x,s.y,dt);
    }
    for (const cloud of clouds) paintCloud(cloud,dt);
    if (well.strength) {
      ctx.globalAlpha=well.strength*.39;
      ctx.drawImage(fog[0],well.x-radius,well.y-radius,2*radius,2*radius);
    }
    ctx.globalAlpha=1;
  }

  function tick(now) {
    frame=0;
    if (!allowed()) return;
    paint(Math.min(.085,Math.max(0,(now-last)/1000)));
    last=now;
    // Sleep between frames while reading. Only the small interaction zone needs
    // the higher refresh rate, and no work is scheduled in a hidden document.
    const wait=well.active || well.strength>.04 ? 15 : w<690 ? 74 : 46;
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
      stars.length=clouds.length=0;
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
  dark.addEventListener('change',palette);
  addEventListener('pointermove',move,{passive:true});
  addEventListener('blur',release);
  document.documentElement.addEventListener('pointerleave',release);
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(catalog,{attributes:true,attributeFilter:['open']});
  new ResizeObserver(()=>{
    if (enabled && (canvas.clientWidth!==w || canvas.clientHeight!==h)) build();
  }).observe(canvas);
  palette();
  apply();
})();
