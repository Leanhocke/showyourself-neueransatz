// ── 01 Hero — 3 Versions ────────────────────────────────────
// V1 · Still / Centered             — quiet calm, ader off, text centered
// V2 · Micro / Asymmetric           — small ader, content bottom-left, metadata right column
// V3 · Strong / Split-cinema        — full ader, dark stripe, inverted bottom, drift

const HERO_W = 1440;
const HERO_H = 900;

function HeroNav() {
  return (
    <nav className="sy-nav">
      <span className="sy-nav__logo">SHOWYOURSELF.ME</span>
      <div className="sy-nav__links">
        <a>Leistungen</a><a>Prozess</a><a>Studio</a><a>FAQ</a><a>Gratis Audit</a>
      </div>
      <a className="sy-btn" style={{padding:'12px 18px', fontSize:10}}>Gespräch buchen</a>
    </nav>
  );
}

function HeroMeta({ variant }) {
  const items = [
    ['Disziplinen', 'Web · Branding · Foto · Video'],
    ['Gründer',     'Léan Hocke\nNiklas Bendel'],
    ['Tempo',       '3–6 Wochen'],
    ['Für wen',     'Mittelstand · Handwerk · Selbstständige'],
  ];
  return (
    <div style={{
      display:'grid',
      gridTemplateColumns: variant === 'vertical' ? '1fr' : 'repeat(4, 1fr)',
      gap: variant === 'vertical' ? 24 : 40,
      borderTop: '1px solid var(--hair)',
      paddingTop: 24, paddingBottom: variant === 'vertical' ? 0 : 24,
    }}>
      {items.map(([k,v]) => (
        <div key={k} style={{display:'flex', flexDirection:'column', gap:10}}>
          <span className="sy-eyebrow">{k}</span>
          <span className="sy-body" style={{color:'var(--ink)', fontSize:14, whiteSpace:'pre-line'}}>{v}</span>
        </div>
      ))}
    </div>
  );
}

// Ader helper — mounts a fresh canvas + instance, cleans up on unmount.
function useAder(ref, opts) {
  React.useEffect(() => {
    if (!ref.current || !window.createAder) return;
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
    ref.current.appendChild(canvas);
    const inst = window.createAder(canvas, opts);
    return () => {
      inst.destroy && inst.destroy();
      canvas.remove();
    };
  }, []); // eslint-disable-line
}

// ────────────────────────────────────────────────────────────
//  V1 · Still / Centered
// ────────────────────────────────────────────────────────────
function HeroV1() {
  const stage = React.useRef(null);
  useAder(stage, { mode:'hero', dotColor:'rgba(0,0,0,0.16)', opacity: 0.85, calm: false });
  return (
    <div className="sy sy-frame" style={{display:'flex', flexDirection:'column'}}>
      <div ref={stage} style={{position:'absolute', inset:0, pointerEvents:'none', zIndex:0}}></div>
      <div style={{position:'relative', zIndex:1, display:'flex', flexDirection:'column', height:'100%'}}>
        <HeroNav />
        <div style={{
          flex: 1, padding: '0 var(--gutter)', display:'grid',
          gridTemplateRows: '1fr auto', alignItems:'center', justifyItems:'center',
          textAlign:'center',
        }}>
          <div style={{display:'grid', gap:48, maxWidth:880, justifyItems:'center'}}>
            <span className="sy-eyebrow">Creative Studio · Nürnberg · seit 2024</span>
            <h1 className="sy-display">
              Dein Unternehmen.<br/><em>Endlich sichtbar.</em>
            </h1>
            <p className="sy-lead" style={{textAlign:'center'}}>
              Strategie, Stimme und Komposition machen wir selbst. Den Code baut die schnellste
              KI, die wir kriegen können.
            </p>
            <div style={{display:'flex', gap:18}}>
              <a className="sy-btn sy-btn--primary">Gespräch buchen</a>
              <a className="sy-btn">Website-Audit anfragen</a>
            </div>
          </div>
          <div style={{width:'100%', maxWidth: 1100, paddingTop:48, paddingBottom:32}}>
            <HeroMeta />
          </div>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
//  V2 · Micro / Asymmetric
// ────────────────────────────────────────────────────────────
function HeroV2() {
  const stage = React.useRef(null);
  useAder(stage, { mode:'hero', dotColor:'rgba(0,0,0,0.14)', opacity: 0.8, calm: true });
  return (
    <div className="sy sy-frame" style={{display:'flex', flexDirection:'column'}}>
      <div ref={stage} style={{position:'absolute', inset:0, pointerEvents:'none', zIndex:0}}></div>
      <div style={{position:'relative', zIndex:1, display:'flex', flexDirection:'column', height:'100%'}}>
        <HeroNav />
        <div style={{
          flex:1, padding:'0 var(--gutter) var(--gutter)', display:'grid',
          gridTemplateColumns: '1.4fr 0.9fr', alignItems:'end', gap: 80,
        }}>
          {/* Left: huge headline, bottom-anchored */}
          <div style={{display:'grid', gap:40, paddingBottom: 24}}>
            <span className="sy-eyebrow">Creative Studio · Nürnberg · seit 2024</span>
            <h1 className="sy-display" style={{fontSize:'104px'}}>
              Dein Unternehmen.<br/><em>Endlich sichtbar.</em>
            </h1>
            <p className="sy-lead">
              Strategie, Stimme und Komposition machen wir selbst. Den Code baut die schnellste
              KI, die wir kriegen können. Schneller als Handarbeit. Präziser als jeder Baukasten.
            </p>
            <div style={{display:'flex', gap:18, marginTop:8}}>
              <a className="sy-btn sy-btn--primary">Gespräch buchen</a>
              <a className="sy-btn sy-btn--ghost">Website-Audit anfragen →</a>
            </div>
          </div>
          {/* Right: vertical metadata column */}
          <div style={{paddingBottom: 24}}>
            <HeroMeta variant="vertical" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
//  V3 · Strong / Split-cinema (dark inverse)
// ────────────────────────────────────────────────────────────
function HeroV3() {
  const stage = React.useRef(null);
  useAder(stage, { mode:'hero', dotColor:'rgba(255,255,255,0.30)', opacity: 1, calm: false });
  return (
    <div className="sy sy-frame sy-frame--ink" style={{display:'flex', flexDirection:'column'}}>
      <div ref={stage} style={{position:'absolute', inset:0, pointerEvents:'none', zIndex:0}}></div>
      <div style={{position:'relative', zIndex:1, display:'flex', flexDirection:'column', height:'100%'}}>
        <HeroNav />
        <div style={{
          flex:1, padding:'0 var(--gutter)', display:'grid',
          gridTemplateColumns: 'minmax(180px, 240px) 1fr', alignItems:'center', gap: 64,
        }}>
          {/* Vertical info column */}
          <div style={{
            display:'flex', flexDirection:'column', justifyContent:'space-between',
            height:'70%', borderRight:'1px solid rgba(255,255,255,.18)', paddingRight: 40,
          }}>
            <div style={{display:'flex', flexDirection:'column', gap:16}}>
              <span className="sy-label">000 — Hero</span>
              <span className="sy-label" style={{color:'rgba(255,255,255,0.4)'}}>↓ scroll</span>
            </div>
            <div style={{display:'flex', flexDirection:'column', gap:20}}>
              <div style={{display:'flex', flexDirection:'column', gap:6}}>
                <span className="sy-label">Studio</span>
                <span className="sy-body" style={{color:'rgba(255,255,255,.9)', fontSize:14}}>Nürnberg · seit 2024</span>
              </div>
              <div style={{display:'flex', flexDirection:'column', gap:6}}>
                <span className="sy-label">Tempo</span>
                <span className="sy-body" style={{color:'rgba(255,255,255,.9)', fontSize:14}}>3–6 Wochen</span>
              </div>
            </div>
          </div>
          {/* Main column */}
          <div style={{display:'grid', gap: 56}}>
            <h1 className="sy-display" style={{fontSize:128, lineHeight: 0.98}}>
              Dein Unternehmen.<br/><em>Endlich sichtbar.</em>
            </h1>
            <div style={{display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:80, alignItems:'end'}}>
              <p className="sy-lead" style={{maxWidth:'46ch'}}>
                Strategie, Stimme und Komposition machen wir selbst. Den Code baut die
                schnellste KI, die wir kriegen können.
              </p>
              <div style={{display:'flex', gap:16, justifySelf:'end'}}>
                <a className="sy-btn sy-btn--primary">Gespräch buchen</a>
                <a className="sy-btn">Audit</a>
              </div>
            </div>
          </div>
        </div>
        <div style={{padding:'24px var(--gutter)', borderTop:'1px solid rgba(255,255,255,.18)',
          display:'flex', justifyContent:'space-between'}}>
          <span className="sy-label">Web · Branding · Foto · Video</span>
          <span className="sy-label" style={{color:'rgba(255,255,255,.6)'}}>
            Léan Hocke · Niklas Bendel
            <span style={{display:'inline-block', width:8, height:8, borderRadius:'50%',
              background:'#fff', marginLeft:14, verticalAlign:'middle',
              animation:'sy-blink 1.6s infinite'}}></span>
          </span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { HeroV1, HeroV2, HeroV3, HERO_W, HERO_H });
