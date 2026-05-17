// ── Hero (V1 + Ader) ───────────────────────────────────────

function useAder(ref, opts) {
  React.useEffect(() => {
    if (!ref.current || !window.createAder) return;
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
    ref.current.appendChild(canvas);
    const inst = window.createAder(canvas, opts);
    return () => {
      inst && inst.destroy && inst.destroy();
      canvas.remove();
    };
  }, []); // eslint-disable-line
}

function Hero() {
  const stage = React.useRef(null);
  useAder(stage, { mode:'hero', dotColor:'rgba(0,0,0,0.16)', opacity: 0.85, calm: false });

  const META = [
    ['Disziplinen', 'Web · Branding · Foto · Video'],
    ['Gründer',     'Léan Hocke & Niklas Bendel'],
    ['Tempo',       <><CountUp to={3}/>–<CountUp to={6}/> Wochen</>],
    ['Für wen',     'Mittelstand · Handwerk · Selbstständige'],
  ];

  return (
    <section className="site-section" id="hero" data-screen-label="01 Hero"
      style={{paddingTop: 0, paddingBottom: 0, minHeight:'100vh',
        display:'flex', flexDirection:'column', position:'relative'}}>
      <div ref={stage} style={{position:'absolute', inset:0, pointerEvents:'none', zIndex:0}}></div>

      <div style={{position:'relative', zIndex:1, flex:1, display:'flex', flexDirection:'column',
        paddingTop: 140}}>
        <div style={{
          flex:1, padding:'0 var(--gutter)', display:'grid',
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
              KI, die wir kriegen können. Schneller als Handarbeit. Präziser als jeder Baukasten.
            </p>
            <div style={{display:'flex', gap:18, flexWrap:'wrap', justifyContent:'center'}}>
              <a href="#kontakt" className="sy-btn sy-btn--primary">Gespräch buchen</a>
              <a href="#audit" className="sy-btn">Website-Audit anfragen</a>
            </div>
          </div>
          <div style={{width:'100%', maxWidth: 1180, paddingTop: 80, paddingBottom: 48}}>
            <div style={{
              display:'grid', gridTemplateColumns:'repeat(4, 1fr)',
              borderTop:'1px solid var(--hair)', paddingTop: 28, gap: 40,
            }}>
              {META.map(([k, v]) => (
                <div key={k} style={{display:'flex', flexDirection:'column', gap:10}}>
                  <span className="sy-eyebrow">{k}</span>
                  <span className="sy-body" style={{color:'var(--ink)', fontSize:14}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero });
