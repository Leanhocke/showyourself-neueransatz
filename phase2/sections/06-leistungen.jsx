// ── 06 Leistungen / "Aus einer Hand" — 3 neue Versions ────
// Kern: alles aus einer Werkstatt, eine Komposition über Web · Branding · Foto · Video.
// V1 · Connection Cards     — hover, Verbindungen zu anderen Disziplinen werden sichtbar
// V2 · Toggle Patchwork ↔ Einheit — Live-Vergleich, alles springt zwischen chaotisch und unified
// V3 · Composition Graph    — interaktiver Mesh, hover hebt Verbindungen + geteilte Attribute hervor

const LST_W = 1440;
const LST_H = 900;

const LST_ITEMS = [
  { key:'web',    no:'01', name:'Web',      blurb:'Konzept, Struktur, Design, Build. Kein Template.' },
  { key:'brand',  no:'02', name:'Branding', blurb:'Logo, Stimme, System. Damit die Site zur Marke passt.' },
  { key:'photo',  no:'03', name:'Foto',     blurb:'Editorial, On-Brand. Bilder die aussehen als wären sie für dich gemacht.' },
  { key:'video',  no:'04', name:'Video',    blurb:'Bewegtbild für Web und Social. Kurzform, präzise.' },
];

// 6 Kanten zwischen den 4 Disziplinen — was sie miteinander teilen
const SHARED = {
  'web-brand':   'Typografie',
  'web-photo':   'Bildwelt',
  'web-video':   'Rhythmus',
  'brand-photo': 'Look',
  'brand-video': 'Voice',
  'photo-video': 'Crop',
};
const edgeKey = (a, b) => [a, b].sort().join('-');

// ════════════════════════════════════════════════════════════
// V1 · Connection Cards (hover)
// ════════════════════════════════════════════════════════════
function LeistungenV1() {
  const [hover, setHover] = React.useState(null);
  return (
    <div className="sy sy-frame" style={{padding:'80px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr auto', gap:48, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', gap:48}}>
          <div style={{display:'grid', gap:14, maxWidth:560}}>
            <span className="sy-eyebrow">06 — Aus einer Hand</span>
            <h2 className="sy-section-h">
              Vier Disziplinen. <em>Eine Stimme.</em>
            </h2>
          </div>
          <p className="sy-lead" style={{maxWidth:'42ch', textAlign:'right'}}>
            Nicht zum Fotografen, dann zum Designer, dann zum Webler. Alles aus einer
            Werkstatt — gleiche Stimme, gleiche Komposition, gleiches System.
          </p>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:0,
          borderTop:'1px solid var(--ink)', alignItems:'stretch'}}>
          {LST_ITEMS.map((it, i) => {
            const isActive = hover === it.key;
            const isDim = hover != null && !isActive;
            return (
              <div key={it.key}
                onMouseEnter={() => setHover(it.key)}
                onMouseLeave={() => setHover(null)}
                style={{
                  position:'relative', padding:'36px 28px 32px',
                  display:'flex', flexDirection:'column', gap:24,
                  borderRight: i < 3 ? '1px solid var(--hair)' : 'none',
                  background: isActive ? 'var(--whisper)' : 'transparent',
                  opacity: isDim ? 0.4 : 1,
                  transition:'background .3s ease, opacity .3s ease',
                  cursor:'pointer',
                }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                  <span style={{fontFamily:'var(--font-display)', fontWeight:200,
                    fontSize:64, lineHeight:1, letterSpacing:'-0.03em'}}>{it.no}</span>
                  <span className="sy-label">Disziplin</span>
                </div>
                <h3 className="sy-subhead" style={{fontSize:36}}>
                  {isActive ? <em style={{fontStyle:'italic'}}>{it.name}</em> : it.name}
                </h3>
                <p className="sy-body" style={{fontSize:14, lineHeight:1.6}}>{it.blurb}</p>

                {/* Connection list — slides in on hover */}
                <div style={{
                  marginTop:'auto', paddingTop:18, borderTop:'1px solid var(--hair)',
                  display:'flex', flexDirection:'column', gap:8,
                  opacity: isActive ? 1 : 0, maxHeight: isActive ? 200 : 0,
                  overflow:'hidden', transition:'opacity .3s ease, max-height .35s ease',
                }}>
                  <span className="sy-label">Geteilt mit</span>
                  {LST_ITEMS.filter(o => o.key !== it.key).map(o => (
                    <div key={o.key} style={{display:'flex', justifyContent:'space-between',
                      fontFamily:'var(--font-body)', fontSize:13, color:'var(--ink)'}}>
                      <span>{o.name}</span>
                      <span style={{color:'var(--mute)'}}>
                        {SHARED[edgeKey(it.key, o.key)]}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Idle hint */}
                {!isActive && (
                  <span className="sy-label" style={{marginTop:'auto', paddingTop:18,
                    borderTop:'1px solid var(--hair)', color:'var(--mute)'}}>
                    Hover →
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center',
          paddingTop:24, borderTop:'1px solid var(--hair)'}}>
          <span className="sy-label">Buchbar einzeln oder als Bundle</span>
          <span className="sy-label" style={{color:'var(--mute)'}}>
            <span style={{color:'var(--ink)'}}>Patchwork:</span> 4 Anbieter, 4 Stimmen.
            &nbsp;·&nbsp;
            <span style={{color:'var(--ink)'}}>Hier:</span> ein System.
          </span>
          <a className="sy-btn sy-btn--primary">Bundle anfragen →</a>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V2 · Toggle Patchwork ↔ Einheit
// ════════════════════════════════════════════════════════════
function LeistungenV2() {
  const [mode, setMode] = React.useState('einheit'); // 'patchwork' | 'einheit'
  const patch = mode === 'patchwork';

  // Pro Disziplin ein typografisches Demo-Artefakt. Identische Inhalte,
  // unterschiedlich gestaltet je nach Modus.
  const demoStyles = {
    web: patch
      ? { font:'"Times New Roman", serif', weight:700, size:24, ls:0, tt:'uppercase', align:'center', extra:'underline' }
      : { font:'var(--font-display)', weight:200, size:32, ls:'-0.02em', tt:'none', align:'left' },
    brand: patch
      ? { font:'Impact, sans-serif', weight:900, size:30, ls:'0.04em', tt:'uppercase', align:'center' }
      : { font:'var(--font-display)', weight:200, size:32, ls:'-0.02em', tt:'none', align:'left' },
    photo: patch
      ? { font:'Comic Sans MS, cursive', weight:700, size:22, ls:0, tt:'none', align:'right' }
      : { font:'var(--font-display)', weight:200, size:32, ls:'-0.02em', tt:'none', align:'left' },
    video: patch
      ? { font:'Courier New, monospace', weight:700, size:22, ls:'0.1em', tt:'uppercase', align:'left' }
      : { font:'var(--font-display)', weight:200, size:32, ls:'-0.02em', tt:'none', align:'left' },
  };

  return (
    <div className="sy sy-frame" style={{padding:'56px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto auto 1fr auto', gap:32, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', gap:40}}>
          <div style={{display:'grid', gap:14}}>
            <span className="sy-eyebrow">06 — Aus einer Hand</span>
            <h2 className="sy-section-h" style={{fontSize:60}}>
              Vier Studios — oder <em>eine Werkstatt</em>?
            </h2>
          </div>
          <p className="sy-lead" style={{maxWidth:'38ch', textAlign:'right'}}>
            Klick durch und sieh den Unterschied: vier verschiedene Anbieter klingen wie
            vier verschiedene Anbieter. Wir klingen wie eine Stimme.
          </p>
        </div>

        {/* Toggle */}
        <div style={{display:'flex', justifyContent:'center'}}>
          <div style={{
            display:'flex', border:'1px solid var(--ink)', borderRadius:999, padding:4,
          }}>
            {[
              { id:'patchwork', label:'Vier Studios' },
              { id:'einheit',   label:'Eine Werkstatt' },
            ].map(opt => (
              <button key={opt.id} onClick={() => setMode(opt.id)} style={{
                fontFamily:'var(--font-label)', fontSize:11, letterSpacing:'0.22em',
                textTransform:'uppercase', padding:'14px 32px',
                border:'none', borderRadius:999, cursor:'pointer',
                background: mode === opt.id ? 'var(--ink)' : 'transparent',
                color: mode === opt.id ? 'var(--paper)' : 'var(--ink)',
                transition:'background .25s ease, color .25s ease',
              }}>{opt.label}</button>
            ))}
          </div>
        </div>

        {/* Quadrant — same content in both modes, totally different vibe */}
        <div style={{
          display:'grid', gridTemplateColumns:'1fr 1fr', gridTemplateRows:'1fr 1fr',
          border: patch ? '1px solid #888' : '1px solid var(--ink)',
          background: patch ? '#f3eee5' : 'var(--paper)',
          transition:'border .4s ease, background .4s ease',
        }}>
          {LST_ITEMS.map((it, i) => {
            const s = demoStyles[it.key];
            const borderR = (i % 2 === 0) ? '1px solid ' + (patch ? '#bbb' : 'var(--hair)') : 'none';
            const borderB = (i < 2)        ? '1px solid ' + (patch ? '#bbb' : 'var(--hair)') : 'none';
            // In patch mode each quadrant has its own jarring micro-background tint via shading
            const bg = patch
              ? (['#fffbeb', '#fde0e0', '#e0f7fa', '#ebf8e0'])[i]
              : 'transparent';
            return (
              <div key={it.key} style={{
                padding:'40px 36px', display:'flex', flexDirection:'column', gap:18,
                borderRight: borderR, borderBottom: borderB,
                background: patch ? bg : 'transparent',
                transition:'background .4s ease',
                justifyContent:'space-between',
              }}>
                <div style={{display:'flex', justifyContent:'space-between',
                  fontFamily: patch ? s.font : 'var(--font-label)',
                  fontSize: patch ? 11 : 10, letterSpacing: patch ? 0 : '0.22em',
                  textTransform:'uppercase', fontWeight: patch ? 700 : 300,
                  color: patch ? '#666' : 'var(--mute)',
                }}>
                  <span>Disziplin {it.no}</span>
                  <span>{it.name}</span>
                </div>
                {/* The demo artifact — same text "Mustermann GmbH" rendered in the discipline's style */}
                <div style={{
                  display:'flex', alignItems:'center', justifyContent: s.align === 'center' ? 'center' : (s.align === 'right' ? 'flex-end' : 'flex-start'),
                  minHeight:80, padding:'10px 0',
                }}>
                  <span style={{
                    fontFamily: s.font,
                    fontWeight: s.weight,
                    fontSize: s.size,
                    letterSpacing: s.ls,
                    textTransform: s.tt,
                    textDecoration: s.extra === 'underline' ? 'underline' : 'none',
                    color: patch ? '#000' : 'var(--ink)',
                    lineHeight: 1.1,
                    transition:'all .45s ease',
                  }}>
                    Mustermann
                  </span>
                </div>
                <p style={{
                  fontFamily: patch ? s.font : 'var(--font-body)',
                  fontSize: patch ? 13 : 13, lineHeight: 1.55,
                  color: patch ? '#444' : 'var(--dim)',
                  fontWeight: patch ? 400 : 300,
                  transition:'all .45s ease',
                }}>
                  {it.blurb}
                </p>
              </div>
            );
          })}
        </div>

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <span className="sy-label">
            {patch ? 'Vier Anbieter, vier Stimmen — kein System.' : 'Eine Werkstatt — alles in einer Tonalität.'}
          </span>
          <a className="sy-btn sy-btn--primary">Bundle anfragen →</a>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V3 · Composition Graph (interactive mesh)
// ════════════════════════════════════════════════════════════
function LeistungenV3() {
  const [hover, setHover] = React.useState(null);

  // Node-Positionen in einer 1000×600 SVG-Welt
  const NODES = [
    { key:'web',   x: 200, y: 150, no:'01', name:'Web' },
    { key:'brand', x: 800, y: 150, no:'02', name:'Branding' },
    { key:'photo', x: 200, y: 450, no:'03', name:'Foto' },
    { key:'video', x: 800, y: 450, no:'04', name:'Video' },
  ];

  const edges = [];
  for (let i = 0; i < NODES.length; i++) {
    for (let j = i+1; j < NODES.length; j++) {
      const a = NODES[i], b = NODES[j];
      const key = edgeKey(a.key, b.key);
      edges.push({ key, a, b, label: SHARED[key],
        mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 });
    }
  }

  const isEdgeActive = (e) => hover && (e.a.key === hover || e.b.key === hover);
  const hovered = NODES.find(n => n.key === hover);

  return (
    <div className="sy sy-frame sy-frame--ink" style={{padding:'56px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr auto', gap:32, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <span className="sy-label">06 / Aus einer Hand</span>
          <h2 className="sy-section-h" style={{color:'#fff', textAlign:'center'}}>
            Eine Komposition. <em>Vier Disziplinen.</em>
          </h2>
          <span className="sy-label" style={{color:'rgba(255,255,255,.6)'}}>Hover ↗</span>
        </div>

        {/* Mesh */}
        <div style={{position:'relative', display:'grid', placeItems:'center', height:'100%'}}>
          <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet"
            style={{width:'100%', maxWidth: 1100, height:'100%', maxHeight: 520, overflow:'visible'}}>
            {/* Edges */}
            {edges.map(e => {
              const active = isEdgeActive(e);
              const dim = hover && !active;
              return (
                <g key={e.key} style={{transition:'opacity .25s ease'}}>
                  <line x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y}
                    stroke="#fff"
                    strokeWidth={active ? 1.4 : 0.6}
                    strokeOpacity={dim ? 0.15 : (active ? 0.9 : 0.4)}
                    style={{transition:'stroke-width .25s ease, stroke-opacity .25s ease'}} />
                  {active ? (
                    <g transform={`translate(${e.mx} ${e.my})`}>
                      <rect x={-44} y={-12} width={88} height={24} rx={12} fill="#fff" />
                      <text x={0} y={4} textAnchor="middle"
                        fontFamily="'Geist Mono', monospace" fontSize="10"
                        letterSpacing="2" fill="#000"
                        style={{textTransform:'uppercase'}}>
                        {e.label.toUpperCase()}
                      </text>
                    </g>
                  ) : null}
                </g>
              );
            })}

            {/* Nodes */}
            {NODES.map(n => {
              const isActive = hover === n.key;
              const isDim = hover && !isActive;
              return (
                <g key={n.key}
                  onMouseEnter={() => setHover(n.key)}
                  onMouseLeave={() => setHover(null)}
                  style={{cursor:'pointer'}}>
                  {/* Hit area */}
                  <circle cx={n.x} cy={n.y} r={80} fill="transparent" />
                  {/* Outer ring */}
                  <circle cx={n.x} cy={n.y} r={isActive ? 66 : 56}
                    fill="none" stroke="#fff"
                    strokeWidth={isActive ? 1.4 : 0.6}
                    strokeOpacity={isDim ? 0.25 : 1}
                    style={{transition:'r .3s ease, stroke-width .3s ease, stroke-opacity .25s ease'}} />
                  {/* Pulse */}
                  {isActive ? (
                    <circle cx={n.x} cy={n.y} r={56} fill="none" stroke="#fff"
                      strokeWidth="0.6" strokeOpacity="0.3">
                      <animate attributeName="r" from="56" to="92" dur="1.6s" repeatCount="indefinite" />
                      <animate attributeName="stroke-opacity" from="0.4" to="0" dur="1.6s" repeatCount="indefinite" />
                    </circle>
                  ) : null}
                  {/* Number top */}
                  <text x={n.x} y={n.y - 8} textAnchor="middle"
                    fontFamily="'Geist Mono', monospace" fontSize="11"
                    fill="rgba(255,255,255,0.6)" letterSpacing="2"
                    style={{textTransform:'uppercase'}}>
                    {n.no}
                  </text>
                  {/* Name */}
                  <text x={n.x} y={n.y + 18} textAnchor="middle"
                    fontFamily="'Geist', sans-serif"
                    fontSize={isActive ? "30" : "26"} fontWeight="200" fill="#fff"
                    letterSpacing="-0.5"
                    style={{transition:'font-size .3s ease'}}>
                    {n.name}
                  </text>
                </g>
              );
            })}

            {/* Center label */}
            <g transform="translate(500 300)">
              <circle r="40" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.6" />
              <text textAnchor="middle" dy="4"
                fontFamily="'Geist Mono', monospace" fontSize="9"
                fill="rgba(255,255,255,0.5)" letterSpacing="2"
                style={{textTransform:'uppercase'}}>
                showyourself
              </text>
            </g>
          </svg>
        </div>

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center',
          paddingTop:18, borderTop:'1px solid rgba(255,255,255,.18)'}}>
          <span className="sy-label">
            {hovered
              ? `${hovered.name} teilt mit allen: ${LST_ITEMS.filter(i => i.key !== hovered.key).map(i => SHARED[edgeKey(hovered.key, i.key)]).join(' · ')}`
              : 'Eine Werkstatt — alle Disziplinen teilen Typografie, Bildwelt, Voice, Crop und Rhythmus.'}
          </span>
          <a className="sy-btn sy-btn--primary" style={{
            background:'#fff', color:'#000', borderColor:'#fff'}}>Bundle anfragen →</a>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { LeistungenV1, LeistungenV2, LeistungenV3, LST_W, LST_H });
