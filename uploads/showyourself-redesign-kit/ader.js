// Ader — perlin noise dot field. Extracted 1:1 from the original site.
(function(){
  function Grad(x,y,z){ this.x=x; this.y=y; this.z=z; }
  Grad.prototype.dot2 = function(x,y){ return this.x*x + this.y*y; };
  function Noise(seed){
    this.grad3 = [
      new Grad(1,1,0), new Grad(-1,1,0), new Grad(1,-1,0), new Grad(-1,-1,0),
      new Grad(1,0,1), new Grad(-1,0,1), new Grad(1,0,-1), new Grad(-1,0,-1),
      new Grad(0,1,1), new Grad(0,-1,1), new Grad(0,1,-1), new Grad(0,-1,-1)
    ];
    this.p = [151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];
    this.perm = new Array(512); this.gradP = new Array(512); this.seed(seed);
  }
  Noise.prototype.seed = function(seed){
    if(seed > 0 && seed < 1) seed *= 65536;
    seed = Math.floor(seed);
    if(seed < 256) seed |= seed << 8;
    for(let i=0;i<256;i++){
      const v = (i & 1) ? this.p[i] ^ (seed & 255) : this.p[i] ^ ((seed >> 8) & 255);
      this.perm[i] = this.perm[i+256] = v;
      this.gradP[i] = this.gradP[i+256] = this.grad3[v % 12];
    }
  };
  Noise.prototype.fade = function(t){ return t*t*t*(t*(t*6-15)+10); };
  Noise.prototype.lerp = function(a,b,t){ return (1-t)*a + t*b; };
  Noise.prototype.perlin2 = function(x,y){
    let X = Math.floor(x), Y = Math.floor(y);
    x -= X; y -= Y; X &= 255; Y &= 255;
    const n00 = this.gradP[X + this.perm[Y]].dot2(x,y);
    const n01 = this.gradP[X + this.perm[Y+1]].dot2(x, y-1);
    const n10 = this.gradP[X+1 + this.perm[Y]].dot2(x-1, y);
    const n11 = this.gradP[X+1 + this.perm[Y+1]].dot2(x-1, y-1);
    const u = this.fade(x);
    return this.lerp(this.lerp(n00, n10, u), this.lerp(n01, n11, u), this.fade(y));
  };
  const siteNoise = new Noise(0.42);

  const HERO_CONFIG = { waveSpeedX:0.005, waveSpeedY:0.003, waveAmpX:52, waveAmpY:4, friction:0.92, tension:0.005, maxCursorMove:80, xGap:22, yGap:9 };
  const VEIN_CONFIG = { waveSpeedX:0.006, waveSpeedY:0.002, waveAmpX:32, waveAmpY:4, friction:0.94, tension:0.004, maxCursorMove:50, xGap:20, yGap:38 };
  const CALM_OVERRIDES = { waveAmpX:22, waveAmpY:2, waveSpeedX:0.004, waveSpeedY:0.002 };

  function createAder(canvas, opts){
    opts = opts || {};
    const mode = opts.mode || 'hero';
    const veinHeight = opts.veinHeight != null ? opts.veinHeight : 160;
    const veinCenterY = opts.veinCenterY != null ? opts.veinCenterY : 0.5;
    const dotColor = opts.dotColor || 'rgba(0, 0, 0, 0.16)';
    const opacity = opts.opacity != null ? opts.opacity : 1;
    const calm = !!opts.calm;
    const cfg = Object.assign({}, mode === 'hero' ? HERO_CONFIG : VEIN_CONFIG, calm ? CALM_OVERRIDES : {});

    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;
    const bounds = { width:0, height:0, left:0, top:0 };
    let lines = [];
    const mouse = { x:-10, y:0, lx:0, ly:0, sx:0, sy:0, v:0, vs:0, a:0, set:false };
    let frame = null;
    const timeOffset = Math.random() * 10000;
    let visible = true;

    function setSize(){
      // offsetWidth/Height are pre-transform — important when host (e.g. DesignCanvas)
      // applies a CSS transform/zoom around us; getBoundingClientRect would return scaled values.
      const w = container.offsetWidth || container.getBoundingClientRect().width;
      const h = container.offsetHeight || container.getBoundingClientRect().height;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      bounds.width = w; bounds.height = h; bounds.left = rect.left; bounds.top = rect.top;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(1,0,0,1,0,0); ctx.scale(dpr, dpr);
    }
    function setLines(){
      const w = bounds.width, h = bounds.height;
      lines = [];
      const totalLines = Math.ceil((w + 200) / cfg.xGap);
      const totalPoints = Math.ceil((h + 200) / cfg.yGap);
      const xStart = (w - cfg.xGap * totalLines) / 2;
      const yStart = (h - cfg.yGap * totalPoints) / 2;
      for(let i=0;i<=totalLines;i++){
        const pts = [];
        for(let j=0;j<=totalPoints;j++){
          pts.push({ x:xStart + cfg.xGap*i, y:yStart + cfg.yGap*j, wave:{x:0,y:0}, cursor:{x:0,y:0,vx:0,vy:0} });
        }
        lines.push(pts);
      }
    }
    function movePoints(time){
      for(let li=0;li<lines.length;li++){
        const pts = lines[li];
        for(let pi=0;pi<pts.length;pi++){
          const p = pts[pi];
          const move = siteNoise.perlin2((p.x + time*cfg.waveSpeedX) * 0.002, (p.y + time*cfg.waveSpeedY) * 0.0015) * 12;
          p.wave.x = Math.cos(move) * cfg.waveAmpX;
          p.wave.y = Math.sin(move) * cfg.waveAmpY;
          const dx = p.x - mouse.sx, dy = p.y - mouse.sy;
          const dist = Math.hypot(dx, dy);
          const l = Math.max(175, mouse.vs);
          if(dist < l){
            const s = 1 - dist/l;
            const f = Math.cos(dist * 0.001) * s;
            p.cursor.vx += Math.cos(mouse.a) * f * l * mouse.vs * 0.00065;
            p.cursor.vy += Math.sin(mouse.a) * f * l * mouse.vs * 0.00065;
          }
          p.cursor.vx += (0 - p.cursor.x) * cfg.tension;
          p.cursor.vy += (0 - p.cursor.y) * cfg.tension;
          p.cursor.vx *= cfg.friction; p.cursor.vy *= cfg.friction;
          p.cursor.x += p.cursor.vx * 2; p.cursor.y += p.cursor.vy * 2;
          p.cursor.x = Math.min(cfg.maxCursorMove, Math.max(-cfg.maxCursorMove, p.cursor.x));
          p.cursor.y = Math.min(cfg.maxCursorMove, Math.max(-cfg.maxCursorMove, p.cursor.y));
        }
      }
    }
    function drawHero(){
      const w = bounds.width, h = bounds.height;
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle = dotColor;
      for(let li=0;li<lines.length;li++){
        const pts = lines[li];
        for(let pi=0;pi<pts.length;pi++){
          const p = pts[pi];
          const px = p.x + p.wave.x + p.cursor.x;
          const py = p.y + p.wave.y + p.cursor.y;
          const waveNorm = Math.abs(p.wave.x) / cfg.waveAmpX;
          const radius = 1 + waveNorm * 1.9;
          const dotOpacity = (0.07 + waveNorm * 0.62) * opacity;
          ctx.globalAlpha = dotOpacity;
          ctx.beginPath(); ctx.arc(px, py, radius, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
    function tick(t){
      const time = t + timeOffset;
      mouse.sx += (mouse.x - mouse.sx) * 0.1;
      mouse.sy += (mouse.y - mouse.sy) * 0.1;
      const dx = mouse.x - mouse.lx, dy = mouse.y - mouse.ly;
      mouse.v = Math.hypot(dx, dy);
      mouse.vs += (mouse.v - mouse.vs) * 0.1;
      mouse.vs = Math.min(100, mouse.vs);
      mouse.lx = mouse.x; mouse.ly = mouse.y;
      mouse.a = Math.atan2(dy, dx);
      if(visible){ movePoints(time); drawHero(); }
      frame = requestAnimationFrame(tick);
    }
    function onResize(){ setSize(); setLines(); }
    function updateMouse(x, y){
      const rect = container.getBoundingClientRect();
      bounds.left = rect.left; bounds.top = rect.top;
      mouse.x = x - bounds.left; mouse.y = y - bounds.top;
      if(!mouse.set){ mouse.sx = mouse.x; mouse.sy = mouse.y; mouse.lx = mouse.x; mouse.ly = mouse.y; mouse.set = true; }
    }
    function onMouseMove(e){ updateMouse(e.clientX, e.clientY); }
    function onTouchMove(e){ const t = e.touches[0]; updateMouse(t.clientX, t.clientY); }

    const visObs = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, { rootMargin:'200px' });
    visObs.observe(container);

    setSize(); setLines();
    frame = requestAnimationFrame(tick);
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive:true });

    return {
      destroy(){
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('touchmove', onTouchMove);
        visObs.disconnect();
      }
    };
  }

  window.createAder = createAder;
})();
