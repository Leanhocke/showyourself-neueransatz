// ── Transformation (V2 · manual drag slider with fullscreen iframes) ──
// Vorher: site/transformation/before.html (authentische Web-1.0-Site)
// Nachher: site/transformation/after.html (Platzhalter — wird ersetzt)

function BeforePane() {
  return (
    <iframe
      src="transformation/before.html"
      title="Vorher · Mustermann.de 2008"
      style={{position:'absolute', inset:0, width:'100%', height:'100%',
        border:'none', pointerEvents:'none'}}
      scrolling="no"
    />
  );
}

function AfterPane() {
  return (
    <iframe
      src="transformation/after.html"
      title="Nachher · Mustermann.de"
      style={{position:'absolute', inset:0, width:'100%', height:'100%',
        border:'none', pointerEvents:'none'}}
      scrolling="no"
    />
  );
}

function Transformation() {
  const wrap = React.useRef(null);
  const [pct, setPct] = React.useState(70);
  const dragRef = React.useRef(false);

  React.useEffect(() => {
    const setFromClient = (x) => {
      if (!wrap.current) return;
      const r = wrap.current.getBoundingClientRect();
      setPct(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
    };
    const onMove = (e) => { if (dragRef.current) setFromClient(e.clientX); };
    const onTouch = (e) => { if (dragRef.current) setFromClient(e.touches[0].clientX); };
    const onUp = () => { dragRef.current = false; };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchend', onUp);
    };
  }, []);

  const onDown = (e) => {
    dragRef.current = true;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    if (!wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    setPct(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
  };

  return (
    <section className="site-section" id="transformation" data-screen-label="04 Transformation">
      <div className="container container--wide">
        <div style={{display:'grid', gap: 48}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap', gap: 24}}>
            <div className="reveal" style={{display:'grid', gap: 12, maxWidth: 720}}>
              <span className="sy-eyebrow">04 — Transformation · ziehen</span>
              <h2 className="sy-section-h">Gleicher Betrieb. <em>Anderer Eindruck.</em></h2>
            </div>
            <p className="sy-lead reveal" style={{'--stagger-i': 1, maxWidth:'34ch', textAlign:'right'}}>
              Gleicher Markt, gleiches Angebot. Wer würde wen anrufen?
            </p>
          </div>

          {/* Open-in-new-tab links */}
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <a href="transformation/before.html" target="_blank" rel="noopener"
              className="sy-btn sy-btn--ghost"
              style={{fontSize:10, padding:'10px 0'}}>
              ↗ Vorher in voller Ansicht öffnen
            </a>
            <a href="transformation/after.html" target="_blank" rel="noopener"
              className="sy-btn sy-btn--ghost"
              style={{fontSize:10, padding:'10px 0'}}>
              Nachher in voller Ansicht öffnen ↗
            </a>
          </div>

          <div ref={wrap}
            onMouseDown={onDown} onTouchStart={onDown}
            style={{
              position:'relative', width:'100%', aspectRatio:'16 / 9',
              overflow:'hidden', border:'1px solid var(--ink)',
              cursor:'ew-resize', userSelect:'none', touchAction:'none',
              background:'#fff',
          }}>
            <BeforePane />
            <div style={{position:'absolute', inset:0, clipPath:`inset(0 0 0 ${pct}%)`,
              transition: dragRef.current ? 'none' : 'clip-path .2s ease-out'}}>
              <AfterPane />
            </div>
            {/* Divider */}
            <div style={{position:'absolute', top:0, bottom:0, left:`${pct}%`,
              width:1, background:'#000', transform:'translateX(-0.5px)', pointerEvents:'none', zIndex:3}}></div>
            {/* Handle */}
            <div style={{
              position:'absolute', top:'50%', left:`${pct}%`, zIndex:4,
              width:48, height:48, borderRadius:'50%',
              background:'#fff', border:'1px solid #000',
              transform:'translate(-50%, -50%)',
              display:'flex', alignItems:'center', justifyContent:'center',
              gap:8, pointerEvents:'none',
              boxShadow:'0 4px 14px rgba(0,0,0,0.18)',
            }}>
              <span style={{borderRight:'5px solid #000', borderTop:'4px solid transparent',
                borderBottom:'4px solid transparent', width:0, height:0}}></span>
              <span style={{borderLeft:'5px solid #000', borderTop:'4px solid transparent',
                borderBottom:'4px solid transparent', width:0, height:0}}></span>
            </div>
          </div>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <span className="sy-label">Vorher · Mustermann.de 2008</span>
            <span className="sy-label" style={{color:'var(--ink)'}}>
              ← Schieber ziehen →
            </span>
            <span className="sy-label">Nachher · 2026 · Platzhalter</span>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Transformation });
