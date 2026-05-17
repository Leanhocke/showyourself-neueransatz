// ── Drei Wege (V1 · 3-column table + CTA on highlight) ────

const DW_PATHS = [
  { key:'kit', name:'AI-Baukasten',
    time: () => <><CountUp to={30}/> Min</>, price:'€',
    blurb:'Sieht aus wie zehntausend andere. Tut den Job, bis ein Kunde sie mit einer echten vergleicht.' },
  { key:'sy', name:'ShowYourself.me',
    time: () => <><CountUp to={3}/>–<CountUp to={6}/> Wochen</>, price:'€€', highlight:true,
    blurb:'Strategie, Stimme und Komposition von Hand. Build AI-augmentiert auf Agentur-Niveau.' },
  { key:'ag', name:'Premium-Agentur',
    time: () => <><CountUp to={2}/>–<CountUp to={6}/> Monate</>, price:'€€€€',
    blurb:'Lohnt sich ab größerem Marketing-Budget. Wenn du sechsstellig investierst, sind wir nicht der richtige Partner.' },
];

function DreiWege() {
  return (
    <section className="site-section" id="drei-wege" data-screen-label="05 Drei Wege">
      <div className="container">
        <div style={{display:'grid', gap: 80}}>
          <div style={{display:'grid', gap:14, maxWidth:760}}>
            <span className="sy-eyebrow">05 — Positionierung</span>
            <h2 className="sy-section-h">
              Drei Wege. <em>Eine offensichtliche Wahl.</em>
            </h2>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr',
            borderTop:'1px solid var(--ink)'}}>
            {DW_PATHS.map((p, i) => (
              <div key={p.key} className="reveal reveal--card" style={{
                '--stagger-i': i,
                padding:'40px 32px 32px', display:'flex', flexDirection:'column', gap:32,
                borderLeft: i > 0 ? '1px solid var(--hair)' : 'none',
                borderTop: p.highlight ? '3px solid var(--ink)' : 'none',
                marginTop: p.highlight ? -2 : 0,
              }}>
                <div style={{display:'grid', gap: 18}}>
                  <span className="sy-eyebrow reveal-num" style={{'--stagger-i': i,
                    color: p.highlight ? 'var(--ink)' : 'var(--mute)'}}>
                    {String(i+1).padStart(2,'0')}
                  </span>
                  <h3 className="sy-subhead" style={{fontSize: p.highlight ? 36 : 28}}>
                    {p.name}
                  </h3>
                </div>
                <div style={{display:'grid', gridTemplateColumns:'auto 1fr', gap:'10px 24px',
                  paddingTop:24, borderTop:'1px solid var(--hair)'}}>
                  <span className="sy-label">Zeit</span>
                  <span className="sy-body" style={{color:'var(--ink)', fontSize:14}}>{p.time()}</span>
                  <span className="sy-label">Preis</span>
                  <span style={{
                    fontFamily:'var(--font-display)', fontWeight:200, fontSize:24,
                    letterSpacing:'0.05em', color:'var(--ink)'
                  }}>{p.price}</span>
                </div>
                <p className="sy-body" style={{lineHeight:1.65,
                  color: p.highlight ? 'var(--ink)' : 'var(--dim)'}}>
                  {p.blurb}
                </p>
                {p.highlight
                  ? <a href="#kontakt" className="sy-btn sy-btn--primary"
                      style={{alignSelf:'flex-start', marginTop:'auto'}}>
                      Gespräch buchen →
                    </a>
                  : <span style={{minHeight: 48}}></span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { DreiWege });
