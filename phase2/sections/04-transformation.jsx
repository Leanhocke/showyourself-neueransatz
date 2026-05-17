// ── 04 Transformation — 3 Versions ─────────────────────────
// Typographic before/after (kein Bild — die "Vorher"-Site ist eine reine
// Type-Mockup einer schlechten Handwerker-Site, die "Nachher"-Seite ist
// ShowYourself-Qualität).
// V1 · Still / side-by-side static (hard divider)
// V2 · Micro / draggable handle slider
// V3 · Strong / auto-cinema slider with pulsing handle

const TX_W = 1440;
const TX_H = 900;

// ── Vorher: typographic mockup of a bad generic Handwerker site ──
function BeforePane() {
  return (
    <div style={{
      position:'absolute', inset:0, background:'#eaeaea',
      fontFamily:'"Times New Roman", Times, serif',
      color:'#222',
      display:'flex', flexDirection:'column',
    }}>
      {/* Fake nav */}
      <div style={{
        background:'#cccccc', borderBottom:'2px solid #888',
        padding:'10px 20px', display:'flex', justifyContent:'space-between',
        fontSize:12, fontWeight:700,
      }}>
        <span style={{textTransform:'uppercase'}}>★ Mustermann GmbH ★</span>
        <span style={{textTransform:'uppercase', letterSpacing:1, textDecoration:'underline'}}>
          STARTSEITE  &nbsp;|&nbsp;  ÜBER UNS  &nbsp;|&nbsp;  LEISTUNGEN  &nbsp;|&nbsp;  KONTAKT
        </span>
      </div>
      {/* Hero */}
      <div style={{flex:1, padding:'40px 60px', textAlign:'center'}}>
        <h1 style={{
          fontFamily:'Impact, "Arial Black", sans-serif',
          fontSize: 56, fontWeight:900, color:'#000',
          textTransform:'uppercase', textShadow:'2px 2px 0 #aaa',
          marginBottom: 16, letterSpacing: 1,
        }}>
          Willkommen bei der<br/>Mustermann GmbH!!!
        </h1>
        <p style={{fontSize:18, fontWeight:700, fontStyle:'italic', marginBottom:24}}>
          ★ Ihr zuverlässiger Partner seit 1985 ★
        </p>
        <p style={{fontSize:14, lineHeight:1.4, maxWidth:500, margin:'0 auto 28px'}}>
          Wir bieten professionelle Dienstleistungen rund um Heizung, Sanitär und Klima.
          Vertrauen Sie auf über 40 Jahre Erfahrung — kompetent, freundlich, fair.
          Rufen Sie uns gerne an oder schreiben Sie uns eine E-Mail.
        </p>
        <div style={{display:'flex', gap:18, justifyContent:'center', flexWrap:'wrap'}}>
          <span style={{
            background:'#444', color:'#fff', padding:'8px 20px',
            border:'2px outset #888', fontWeight:700, fontSize:13, textTransform:'uppercase',
          }}>► Jetzt Kontakt aufnehmen ◄</span>
          <span style={{
            background:'#fff', color:'#000', padding:'8px 20px',
            border:'2px outset #aaa', fontWeight:700, fontSize:13, textTransform:'uppercase',
          }}>Mehr Info klicken Sie hier</span>
        </div>
      </div>
      <div style={{
        background:'#222', color:'#fff', padding:'10px 20px',
        fontSize:10, textAlign:'center', textTransform:'uppercase',
      }}>
        Copyright © 2008–2026 Mustermann GmbH ★ Alle Rechte vorbehalten ★ Webdesign by Frontpage
      </div>
    </div>
  );
}

// ── Nachher: same business, ShowYourself treatment ──
function AfterPane() {
  return (
    <div style={{
      position:'absolute', inset:0, background:'var(--paper)', color:'var(--ink)',
      fontFamily:'var(--font-body)',
      display:'flex', flexDirection:'column',
    }}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center',
        padding:'22px 40px'}}>
        <span style={{
          fontFamily:'var(--font-label)', fontWeight:400,
          fontSize:11, letterSpacing:'0.28em', textTransform:'uppercase',
        }}>MUSTERMANN.DE</span>
        <span style={{
          fontFamily:'var(--font-label)', fontWeight:300,
          fontSize:10, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--mute)',
        }}>Heizung · Sanitär · Klima &nbsp;·&nbsp; Nürnberg</span>
      </div>
      <div style={{flex:1, padding:'60px 80px 40px',
        display:'flex', flexDirection:'column', justifyContent:'center', gap: 32}}>
        <span className="sy-eyebrow">Meisterbetrieb · seit 1985</span>
        <h1 style={{
          fontFamily:'var(--font-display)', fontWeight:200,
          fontSize: 84, lineHeight:1.02, letterSpacing:'-0.025em',
        }}>
          Wärme, die <em style={{fontStyle:'italic'}}>bleibt</em>.
        </h1>
        <p style={{
          fontFamily:'var(--font-body)', fontWeight:300, fontSize:18, lineHeight:1.55,
          color:'var(--dim)', maxWidth:'52ch',
        }}>
          Heizung, Sanitär und Klima — seit über 40 Jahren in dritter Generation.
          Wir bauen Anlagen, die halten. Auch wenn niemand hinschaut.
        </p>
      </div>
      <div style={{borderTop:'1px solid var(--hair)', padding:'20px 40px',
        display:'flex', justifyContent:'space-between',
        fontFamily:'var(--font-label)', fontSize:10, letterSpacing:'0.22em',
        textTransform:'uppercase', color:'var(--mute)'}}>
        <span>Gespräch buchen →</span>
        <span>0911 · 442 980</span>
      </div>
    </div>
  );
}

function TxFrame({ children, label }) {
  return (
    <div style={{position:'relative', width:'100%', height:'100%', overflow:'hidden',
      border:'1px solid var(--ink)'}}>
      {children}
    </div>
  );
}

// ── V1 · Still / Side-by-side ───────────────────────────────
function TransformationV1() {
  return (
    <div className="sy sy-frame" style={{padding:'80px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr', gap:40, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <div style={{display:'grid', gap: 12}}>
            <span className="sy-eyebrow">04 — Transformation</span>
            <h2 className="sy-section-h">Gleicher Betrieb. <em>Anderer Eindruck.</em></h2>
          </div>
          <p className="sy-lead" style={{maxWidth:'34ch', textAlign:'right'}}>
            Gleicher Markt, gleiches Angebot. Wer würde wen anrufen?
          </p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 0,
          border:'1px solid var(--ink)'}}>
          <div style={{position:'relative', borderRight:'1px solid var(--ink)'}}>
            <BeforePane />
            <span style={{position:'absolute', top:14, right:14, zIndex:2,
              fontFamily:'var(--font-label)', fontSize:10, letterSpacing:'0.22em',
              textTransform:'uppercase', background:'#fff', padding:'4px 10px',
              border:'1px solid #000'}}>Vorher</span>
          </div>
          <div style={{position:'relative'}}>
            <AfterPane />
            <span style={{position:'absolute', top:14, right:14, zIndex:2,
              fontFamily:'var(--font-label)', fontSize:10, letterSpacing:'0.22em',
              textTransform:'uppercase', background:'#000', color:'#fff', padding:'4px 10px'}}>Nachher</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Slider widget (used by V2 + V3) ─────────────────────────
function Slider({ pct, onDragStart, isAuto }) {
  return (
    <div style={{position:'absolute', inset:0, pointerEvents: isAuto ? 'none' : 'auto'}}
         onMouseDown={onDragStart} onTouchStart={onDragStart}>
      {/* AFTER pane clip */}
      <div style={{position:'absolute', inset:0, clipPath: `inset(0 0 0 ${pct}%)`}}>
        <AfterPane />
      </div>
      {/* Divider line */}
      <div style={{position:'absolute', top:0, bottom:0, left:`${pct}%`,
        width:1, background:'#000', transform:'translateX(-0.5px)', pointerEvents:'none'}}></div>
      {/* Handle */}
      <div style={{
        position:'absolute', top:'50%', left:`${pct}%`,
        width:48, height:48, borderRadius:'50%',
        background:'#fff', border:'1px solid #000',
        transform:'translate(-50%, -50%)',
        display:'flex', alignItems:'center', justifyContent:'center',
        gap:8, pointerEvents:'none',
        boxShadow: isAuto ? '0 0 0 6px rgba(0,0,0,0.05)' : '0 4px 14px rgba(0,0,0,0.18)',
      }}>
        <span style={{borderRight:'5px solid #000', borderTop:'4px solid transparent',
          borderBottom:'4px solid transparent', width:0, height:0}}></span>
        <span style={{borderLeft:'5px solid #000', borderTop:'4px solid transparent',
          borderBottom:'4px solid transparent', width:0, height:0}}></span>
      </div>
    </div>
  );
}

// ── V2 · Micro / Drag ───────────────────────────────────────
function TransformationV2() {
  const wrap = React.useRef(null);
  const [pct, setPct] = React.useState(50);
  const dragRef = React.useRef(false);

  React.useEffect(() => {
    const setFromClient = (x) => {
      if (!wrap.current) return;
      const r = wrap.current.getBoundingClientRect();
      setPct(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
    };
    const onMove = (e) => { if (dragRef.current) setFromClient(e.clientX); };
    const onUp = () => { dragRef.current = false; };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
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
    <div className="sy sy-frame" style={{padding:'72px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr auto', gap: 32, height:'100%'}}>
        <div style={{display:'grid', gap: 12}}>
          <span className="sy-eyebrow">04 — Transformation · ziehen</span>
          <h2 className="sy-section-h" style={{fontSize:64}}>
            Gleicher Betrieb. <em>Anderer Eindruck.</em>
          </h2>
        </div>
        <div ref={wrap} style={{position:'relative', width:'100%', height:'100%',
          overflow:'hidden', border:'1px solid var(--ink)', cursor:'ew-resize'}}>
          <BeforePane />
          <Slider pct={pct} onDragStart={onDown} isAuto={false} />
        </div>
        <div style={{display:'flex', justifyContent:'space-between'}}>
          <span className="sy-label">Vorher</span>
          <span className="sy-label" style={{color:'var(--ink)'}}>
            ← Schieber ziehen →
          </span>
          <span className="sy-label">Nachher</span>
        </div>
      </div>
    </div>
  );
}

// ── V3 · Strong / Auto cinema ───────────────────────────────
function TransformationV3() {
  const [pct, setPct] = React.useState(85);
  React.useEffect(() => {
    let raf, start = performance.now();
    const DUR = 14000;
    const loop = (t) => {
      const e = ((t - start) % DUR) / DUR;
      // 0..0.18: hold 85; 0.18..0.65 ease-out to 15; 0.65..1 ease-inout to 50 then back via wrap
      let v;
      if (e < 0.18) v = 85;
      else if (e < 0.65) {
        const u = (e - 0.18)/(0.65-0.18);
        v = 85 - 70*(1 - Math.pow(1-u, 3));
      } else {
        const u = (e - 0.65)/(1 - 0.65);
        const eo = u<0.5 ? 2*u*u : 1 - Math.pow(-2*u+2, 2)/2;
        v = 15 + 70*eo;
      }
      setPct(v);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="sy sy-frame sy-frame--ink" style={{padding:'56px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr auto', gap: 28, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <span className="sy-label">04 / Transformation</span>
          <h2 className="sy-section-h" style={{fontSize:48, color:'#fff', textAlign:'center'}}>
            Gleicher Betrieb. <em>Anderer Eindruck.</em>
          </h2>
          <span className="sy-label" style={{color:'rgba(255,255,255,.6)'}}>
            {String(Math.round(pct)).padStart(2,'0')}%
            <span style={{display:'inline-block', width:6, height:6, borderRadius:'50%',
              background:'#fff', marginLeft:10, verticalAlign:'middle',
              animation:'sy-blink 1.2s infinite'}}></span>
          </span>
        </div>
        <div style={{position:'relative', width:'100%', height:'100%', overflow:'hidden',
          border:'1px solid rgba(255,255,255,.4)'}}>
          <BeforePane />
          <Slider pct={pct} isAuto={true} />
        </div>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <span className="sy-label">Vorher · Mustermann.de 2008</span>
          <span className="sy-label" style={{color:'rgba(255,255,255,.4)'}}>auto loop</span>
          <span className="sy-label">Nachher · 2026</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TransformationV1, TransformationV2, TransformationV3, TX_W, TX_H });
