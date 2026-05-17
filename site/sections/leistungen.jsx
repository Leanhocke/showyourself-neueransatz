// ── Leistungen (V2 · Toggle Patchwork ↔ Einheit) ──────────

const LST_ITEMS = [
  { key:'web',    no:'01', name:'Web',      label:'Showyourself.me — Web',          blurb:'Konzept, Struktur, Design, Build. Kein Template.' },
  { key:'brand',  no:'02', name:'Branding', label:'Showyourself.me — Grafikdesign', blurb:'Logo, Stimme, System. Damit die Site zur Marke passt.' },
  { key:'photo',  no:'03', name:'Foto',     label:'Showyourself.me — Fotografie',   blurb:'Editorial, On-Brand. Bilder die aussehen als wären sie für dich gemacht.' },
  { key:'video',  no:'04', name:'Video',    label:'Showyourself.me — Bewegtbild',   blurb:'Bewegtbild für Web und Social. Kurzform, präzise.' },
];

function Leistungen() {
  const [mode, setMode] = React.useState('einheit'); // 'patchwork' | 'einheit'
  const patch = mode === 'patchwork';

  const demoStyles = {
    web:   patch ? { font:'"Times New Roman", serif',     weight:700, size:24, ls:0,        tt:'uppercase', align:'center', extra:'underline' } : null,
    brand: patch ? { font:'Impact, sans-serif',           weight:900, size:30, ls:'0.04em', tt:'uppercase', align:'center' } : null,
    photo: patch ? { font:'Comic Sans MS, cursive',       weight:700, size:22, ls:0,        tt:'none',      align:'right' } : null,
    video: patch ? { font:'Courier New, monospace',       weight:700, size:22, ls:'0.1em',  tt:'uppercase', align:'left' } : null,
  };
  const unifiedStyle = { font:'var(--font-display)', weight:200, size:32, ls:'-0.02em', tt:'none', align:'left' };

  return (
    <section className="site-section" id="leistungen" data-screen-label="06 Leistungen">
      <div className="container container--wide">
        <div style={{display:'grid', gap: 48}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap', gap: 24}}>
            <div style={{display:'grid', gap:14, maxWidth: 720}}>
              <span className="sy-eyebrow">06 — Aus einer Hand</span>
              <h2 className="sy-section-h">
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
            <div style={{display:'flex', border:'1px solid var(--ink)', borderRadius:999, padding:4}}>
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

          {/* Quadrant */}
          <div style={{
            display:'grid', gridTemplateColumns:'1fr 1fr', gridTemplateRows:'1fr 1fr',
            border: patch ? '1px solid #888' : '1px solid var(--ink)',
            background: patch ? '#f3eee5' : 'var(--paper)',
            transition:'border .4s ease, background .4s ease',
            minHeight: 560,
          }}>
            {LST_ITEMS.map((it, i) => {
              const s = patch ? demoStyles[it.key] : unifiedStyle;
              const borderR = (i % 2 === 0) ? '1px solid ' + (patch ? '#bbb' : 'var(--hair)') : 'none';
              const borderB = (i < 2)        ? '1px solid ' + (patch ? '#bbb' : 'var(--hair)') : 'none';
              const bg = patch ? (['#fffbeb', '#fde0e0', '#e0f7fa', '#ebf8e0'])[i] : 'transparent';
              return (
                <div key={it.key} className="reveal" style={{
                  '--stagger-i': i,
                  padding:'40px 36px', display:'flex', flexDirection:'column', gap:18,
                  borderRight: borderR, borderBottom: borderB,
                  background: patch ? bg : 'transparent',
                  transition:'background .4s ease, opacity .9s, transform .9s',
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
                  <div style={{
                    display:'flex', alignItems:'center',
                    justifyContent: s.align === 'center' ? 'center' : (s.align === 'right' ? 'flex-end' : 'flex-start'),
                    minHeight:80, padding:'10px 0',
                  }}>
                    <span style={{
                      fontFamily: s.font, fontWeight: s.weight, fontSize: s.size,
                      letterSpacing: s.ls, textTransform: s.tt,
                      textDecoration: s.extra === 'underline' ? 'underline' : 'none',
                      color: patch ? '#000' : 'var(--ink)', lineHeight: 1.1,
                      transition:'all .45s ease',
                    }}>
                      {it.label}
                    </span>
                  </div>
                  <p style={{
                    fontFamily: patch ? s.font : 'var(--font-body)',
                    fontSize: 13, lineHeight: 1.55,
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

          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center',
            flexWrap:'wrap', gap:16}}>
            <span className="sy-label">
              {patch ? 'Vier Anbieter, vier Stimmen — kein System.' : 'Eine Werkstatt — alles in einer Tonalität.'}
            </span>
            <a href="#kontakt" className="sy-btn sy-btn--primary">Bundle anfragen →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Leistungen });
