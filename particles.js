/* A shallow point surface behind the diagrams. It settles when the pointer stops. */
(() => {
  'use strict';
  const canvas = document.getElementById('particles');
  const toggle = document.getElementById('motion');
  const dialog = document.getElementById('catalog');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const key = 'ascend-hardware.particles';
  let enabled = !reduce.matches;
  try {
    const saved = localStorage.getItem(key);
    if (!reduce.matches && saved !== null) enabled = saved === 'on';
  } catch { /* No persistent preferences. */ }

  let w, h, palette, frame = 0, last = 0, time = 0;
  let points = [];
  const cursor = {x:0, y:0, toX:0, toY:0, strength:0, active:false};

  function rebuild() {
    if (!enabled) return;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    const density = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4600000 / (w * h)));
    canvas.width = Math.round(w * density);
    canvas.height = Math.round(h * density);
    ctx.setTransform(density,0,0,density,0,0);
    palette = dark.matches ? ['#84b6fa','#5dd8d0','#b2a6ff','#a6cbff'] :
      ['#3e76b4','#168c90','#726bb4','#507da2'];

    // Reuse the same field on resize so the background never flickers.
    let seed = 117;
    function random() {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    points = [];
    function ribbon(x0, x1, level, rise, phase, color) {
      const columns = Math.min(116, Math.ceil(w * (x1-x0) / 7.8));
      const rows = Math.min(27, Math.ceil(h / 40));
      for (let j=0; j<=rows; j++) {
        const v = 2 * j / rows - 1;
        for (let i=0; i<=columns; i++) {
          const u = i / columns;
          const angle = u * 5.6 + phase + v * 1.45;
          const x = w * (x0 + (x1-x0)*u) + 26*v*Math.sin(3.7*u + phase);
          const y = h * (level + rise*Math.sin(angle) + .093*v + .021*Math.sin(7*u - 2*v));
          const edge = Math.min(1, u*9, (1-u)*9);
          const depth = (.55 + .45*Math.cos(2.7*v)) * edge;
          points.push({x, y, color, phase:angle, r:.55 + depth*.62 + random()*.21,
            alpha:depth*(.16 + random()*.23), distance:v});
        }
      }
    }
    ribbon(-.07,.40,.18,.060,-1.45,0);
    ribbon(.57,1.09,.275,.108,-.35,1);
    ribbon(-.09,.44,.908,.079,-1.8,2);
    const count = Math.min(350, Math.ceil(w*h/4900));
    for (let i=0; i<count; i++) {
      points.push({x:random()*w, y:random()*h, color:i%4, phase:random()*6.28,
        r:.55+random()*1.15, alpha:.12+random()*.28, distance:random()});
    }
    render();
  }
  function render() {
    ctx.clearRect(0,0,w,h);
    const radius = Math.min(175, Math.max(92,w*.125));
    for (const dot of points) {
      let x = dot.x, y = dot.y, force = 0;
      if (cursor.strength > .001) {
        const dx = x-cursor.x, dy = y-cursor.y;
        const d2 = dx*dx + dy*dy;
        if (d2 < radius*radius) {
          const d = Math.sqrt(d2) / radius;
          force = cursor.strength * (1-d*d)**2;
          const lift = 13 * Math.sin(5*d - time*2.2 + dot.distance*1.6);
          x += force*(.31*dx - .12*dy + 3*Math.cos(dot.phase));
          y += force*(.31*dy + .12*dx + lift);
        }
      }
      ctx.globalAlpha = Math.min(.85, dot.alpha * (1 + force*1.35));
      ctx.fillStyle = palette[dot.color];
      ctx.beginPath();
      ctx.arc(x,y,dot.r*(1+force*.65),0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function tick(now) {
    frame = 0;
    if (!enabled || document.hidden || dialog.open) return;
    const dt = Math.min(50, now-last);
    last = now;
    time += dt/1000;
    const ease = 1-Math.exp(-dt/65);
    cursor.x += (cursor.toX-cursor.x)*ease;
    cursor.y += (cursor.toY-cursor.y)*ease;
    cursor.strength += ((cursor.active ? 1 : 0)-cursor.strength)*(1-Math.exp(-dt/155));
    if (!cursor.active && cursor.strength < .005) cursor.strength = 0;
    render();
    if (cursor.strength || cursor.active) frame = requestAnimationFrame(tick);
  }
  let settle;
  function release() {
    cursor.active = false;
    clearTimeout(settle);
  }
  function stop() {
    release();
    cancelAnimationFrame(frame);
    frame = 0;
    cursor.strength = 0;
    if (enabled && w && h) render();
  }
  function move(event) {
    if (!enabled || dialog.open || document.hidden) return;
    if (event.target.closest('.plate,header,nav,footer') || event.pointerType==='touch') {
      release();
      return;
    }
    cursor.toX = event.clientX;
    cursor.toY = event.clientY;
    if (!frame) {
      cursor.x = cursor.toX;
      cursor.y = cursor.toY;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    cursor.active = true;
    clearTimeout(settle);
    settle = setTimeout(release,550);
  }
  function applyPreference() {
    stop();
    canvas.hidden = !enabled;
    toggle.setAttribute('aria-pressed',String(enabled));
    toggle.title = enabled ? '关闭背景粒子' : '开启背景粒子';
    if (enabled) rebuild();
    else { canvas.width = canvas.height = 0; points = []; }
  }
  toggle.hidden = false;
  toggle.addEventListener('click',()=>{
    enabled = !enabled;
    try { localStorage.setItem(key,enabled ? 'on' : 'off'); } catch { /* Optional. */ }
    applyPreference();
  });
  reduce.addEventListener('change',()=>{
    if (reduce.matches) { enabled = false; applyPreference(); }
  });
  dark.addEventListener('change',rebuild);
  addEventListener('resize',rebuild);
  addEventListener('pointermove',move,{passive:true});
  document.documentElement.addEventListener('pointerleave',release);
  document.addEventListener('visibilitychange',stop);
  new MutationObserver(stop).observe(dialog,{attributes:true,attributeFilter:['open']});
  applyPreference();
})();
