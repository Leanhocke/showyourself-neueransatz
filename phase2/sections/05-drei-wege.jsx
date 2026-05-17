// ── 05 Drei Wege — 3 Versions ───────────────────────────────
// V1 · Still / 3-column table         — equal columns, ShowYourself center hairline-highlighted
// V2 · Micro / Asymmetric spotlight   — center column wide & ink, side columns recessed
// V3 · Strong / Vertical cinema       — stacked rows, moving indicator pulses on ShowYourself

const DW_W = 1440;
const DW_H = 800;

const DW_PATHS = [
  {
    key: 'kit', name: 'AI-Baukasten',
    time: '30 Min', price: '€',
    blurb: 'Sieht aus wie zehntausend andere. Tut den Job, bis ein Kunde sie mit einer echten vergleicht.',
  },
  {
    key: 'sy', name: 'ShowYourself.me',
    time: '3–6 Wochen', price: '€€',
    blurb: 'Strategie, Stimme und Komposition von Hand. Build AI-augmentiert auf Agentur-Niveau.',
    highlight: true,
  },
  {
    key: 'ag', name: 'Premium-Agentur',
    time: '2–6 Monate', price: '€€€€',
    blurb: 'Lohnt sich ab größerem Marketing-Budget. Wenn du sechsstellig investierst, sind wir nicht der richtige Partner.',
  },
];

// ────────────────────────────────────────────────────────────
// V1 · Still / 3-column table
// ────────────────────────────────────────────────────────────
function DreiWegeV1() {
  return (
    <div className="sy sy-frame" style={{padding:'90px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr', gap:80, height:'100%'}}>
        <div style={{display:'grid', gap: 14, maxWidth:760}}>
          <span className="sy-eyebrow">05 — Positionierung</span>
          <h2 className="sy-section-h">
            Drei Wege. <em>Eine offensichtliche Wahl.</em>
          </h2>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', borderTop:'1px solid var(--ink)'}}>
          {DW_PATHS.map((p, i) => (
            <div key={p.key} style={{
              padding:'40px 32px 0', display:'flex', flexDirection:'column', gap:32,
              borderLeft: i > 0 ? '1px solid var(--hair)' : 'none',
              borderTop: p.highlight ? '3px solid var(--ink)' : 'none',
              marginTop: p.highlight ? -2 : 0,
            }}>
              <div style={{display:'grid', gap: 18}}>
                <span className="sy-eyebrow" style={{color: p.highlight ? 'var(--ink)' : 'var(--mute)'}}>
                  {String(i+1).padStart(2,'0')}
                </span>
                <h3 className="sy-subhead" style={{fontSize: p.highlight ? 36 : 28}}>
                  {p.name}
                </h3>
              </div>
              <div style={{display:'grid', gridTemplateColumns:'auto 1fr', gap:'10px 24px',
                paddingTop:24, borderTop:'1px solid var(--hair)'}}>
                <span className="sy-label">Zeit</span>
                <span className="sy-body" style={{color:'var(--ink)', fontSize:14}}>{p.time}</span>
                <span className="sy-label">Preis</span>
                <span style={{
                  fontFamily:'var(--font-display)', fontWeight:200, fontSize:24,
                  letterSpacing:'0.05em', color:'var(--ink)'
                }}>{p.price}</span>
              </div>
              <p className="sy-body" style={{lineHeight:1.65, color: p.highlight ? 'var(--ink)' : 'var(--dim)'}}>
                {p.blurb}
              </p>
              {p.highlight ? (
                <a className="sy-btn sy-btn--primary" style={{alignSelf:'flex-start', marginTop:'auto', marginBottom:8}}>
                  Gespräch buchen →
                </a>
              ) : <span style={{minHeight:48}}></span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// V2 · Micro / Asymmetric spotlight
// ────────────────────────────────────────────────────────────
function DreiWegeV2() {
  return (
    <div className="sy sy-frame" style={{padding:'80px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr', gap:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <div style={{display:'grid', gap: 12}}>
            <span className="sy-eyebrow">05 — Positionierung</span>
            <h2 className="sy-section-h" style={{fontSize:60}}>
              Drei Wege.
            </h2>
          </div>
          <p className="sy-lead" style={{maxWidth:'36ch', textAlign:'right'}}>
            Zwischen Baukasten und Premium-Agentur — die offensichtliche Wahl in der Mitte.
          </p>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'0.7fr 1.6fr 0.7fr', gap:0, alignItems:'stretch'}}>
          {DW_PATHS.map((p, i) => {
            const muted = !p.highlight;
            return (
              <div key={p.key} style={{
                padding: p.highlight ? '40px 48px' : '40px 28px',
                display:'flex', flexDirection:'column', gap: 28,
                background: p.highlight ? 'var(--ink)' : 'transparent',
                color: p.highlight ? '#fff' : 'var(--ink)',
                opacity: muted ? 0.86 : 1,
                border: p.highlight ? 'none' : '1px solid var(--hair)',
                borderLeft: i === 0 ? '1px solid var(--hair)' : (p.highlight ? 'none' : '1px solid var(--hair)'),
              }}>
                <div style={{display:'grid', gap:12}}>
                  <span style={{
                    fontFamily:'var(--font-label)', fontSize:10,
                    letterSpacing:'0.22em', textTransform:'uppercase',
                    color: p.highlight ? 'rgba(255,255,255,.6)' : 'var(--mute)',
                  }}>{String(i+1).padStart(2,'0')}</span>
                  <h3 style={{
                    fontFamily:'var(--font-display)', fontWeight:200,
                    fontSize: p.highlight ? 44 : 22, lineHeight:1.1, letterSpacing:'-0.015em',
                  }}>
                    {p.name}
                  </h3>
                </div>
                <div style={{display:'flex', flexDirection:'column', gap:10, fontSize: p.highlight ? 14 : 12}}>
                  <div style={{display:'flex', justifyContent:'space-between',
                    borderBottom: `1px solid ${p.highlight ? 'rgba(255,255,255,.18)' : 'var(--hair)'}`,
                    paddingBottom:8}}>
                    <span style={{fontFamily:'var(--font-label)', letterSpacing:'0.18em',
                      textTransform:'uppercase', fontSize:10,
                      color: p.highlight ? 'rgba(255,255,255,.5)' : 'var(--mute)'}}>Zeit</span>
                    <span>{p.time}</span>
                  </div>
                  <div style={{display:'flex', justifyContent:'space-between'}}>
                    <span style={{fontFamily:'var(--font-label)', letterSpacing:'0.18em',
                      textTransform:'uppercase', fontSize:10,
                      color: p.highlight ? 'rgba(255,255,255,.5)' : 'var(--mute)'}}>Preis</span>
                    <span style={{fontFamily:'var(--font-display)', fontWeight:200, fontSize: p.highlight ? 22 : 16}}>
                      {p.price}
                    </span>
                  </div>
                </div>
                <p style={{
                  fontFamily:'var(--font-body)', fontWeight:300,
                  fontSize: p.highlight ? 16 : 13, lineHeight: p.highlight ? 1.55 : 1.55,
                  color: p.highlight ? 'rgba(255,255,255,.85)' : 'var(--dim)', marginTop:'auto',
                }}>
                  {p.blurb}
                </p>
                {p.highlight ? (
                  <a className="sy-btn sy-btn--primary" style={{
                    background:'#fff', color:'#000', borderColor:'#fff', alignSelf:'flex-start',
                  }}>Gespräch buchen →</a>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// V3 · Strong / Vertical cinema
// ────────────────────────────────────────────────────────────
function DreiWegeV3() {
  // Animated indicator dot drifting through the 3 rows
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    let raf, start = performance.now();
    const loop = (t) => { setTick(((t - start) / 1000) % 6); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  // active row 0..2 cycles every 2s
  const active = Math.floor(tick / 2);

  return (
    <div className="sy sy-frame" style={{padding:'72px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr', gap:48, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <span className="sy-eyebrow">05 / Positionierung</span>
          <h2 className="sy-section-h" style={{textAlign:'center'}}>
            Drei Wege. <em>Eine offensichtliche Wahl.</em>
          </h2>
          <span className="sy-label" style={{color:'var(--mute)'}}>{String(active+1).padStart(2,'0')} / 03</span>
        </div>

        <div style={{display:'grid', gridTemplateRows:'1fr 1fr 1fr', borderTop:'1px solid var(--ink)'}}>
          {DW_PATHS.map((p, i) => {
            const isActive = i === active;
            return (
              <div key={p.key} style={{
                position:'relative',
                display:'grid', gridTemplateColumns:'80px 1.2fr 0.6fr 0.6fr 2fr', gap: 32,
                alignItems:'center', padding:'28px 0',
                borderBottom: '1px solid var(--hair)',
                opacity: isActive ? 1 : 0.42, transition: 'opacity .6s ease',
              }}>
                <span style={{
                  fontFamily:'var(--font-display)', fontWeight:200,
                  fontSize: p.highlight ? 56 : 36, lineHeight:1, letterSpacing:'-0.02em',
                }}>{String(i+1).padStart(2,'0')}</span>
                <h3 style={{
                  fontFamily:'var(--font-display)', fontWeight: p.highlight ? 200 : 200,
                  fontSize: p.highlight ? 40 : 28, lineHeight:1.1, letterSpacing:'-0.015em',
                }}>
                  {p.highlight ? <em style={{fontStyle:'italic'}}>{p.name}</em> : p.name}
                </h3>
                <div style={{display:'grid', gap:4}}>
                  <span className="sy-label">Zeit</span>
                  <span className="sy-body" style={{color:'var(--ink)', fontSize:14}}>{p.time}</span>
                </div>
                <div style={{display:'grid', gap:4}}>
                  <span className="sy-label">Preis</span>
                  <span style={{fontFamily:'var(--font-display)', fontWeight:200, fontSize:22,
                    color:'var(--ink)'}}>{p.price}</span>
                </div>
                <p className="sy-body" style={{fontSize:14, color:'var(--dim)', lineHeight:1.55,
                  maxWidth:'48ch'}}>{p.blurb}</p>

                {/* moving indicator pulse */}
                {isActive ? (
                  <span style={{
                    position:'absolute', left:-12, top:'50%',
                    transform:'translateY(-50%)', width:6, height:6,
                    borderRadius:'50%', background:'var(--ink)',
                    boxShadow:'0 0 0 6px rgba(0,0,0,0.06)',
                  }}></span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DreiWegeV1, DreiWegeV2, DreiWegeV3, DW_W, DW_H });
