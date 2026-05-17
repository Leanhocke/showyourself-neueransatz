// ── Footer — single version ─────────────────────────────────

const FT_W = 1440;
const FT_H = 420;

function Footer() {
  return (
    <div className="sy sy-frame sy-frame--ink" style={{padding:'56px var(--gutter) 32px',
      display:'grid', gridTemplateRows:'1fr auto', gap:64}}>
      <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr 1fr', gap:64,
        alignItems:'start'}}>
        <div style={{display:'grid', gap:28}}>
          <span style={{
            fontFamily:'var(--font-label)', fontWeight:400,
            fontSize:13, letterSpacing:'0.28em', textTransform:'uppercase', color:'#fff',
          }}>SHOWYOURSELF.ME</span>
          <p style={{fontFamily:'var(--font-display)', fontWeight:200,
            fontSize:34, lineHeight:1.15, letterSpacing:'-0.015em', color:'#fff', maxWidth:'18ch'}}>
            Sichtbar werden — <em style={{fontStyle:'italic'}}>nicht nur zeigen</em>.
          </p>
          <span className="sy-label" style={{color:'rgba(255,255,255,0.5)'}}>Studio Nürnberg · seit 2024</span>
        </div>

        {[
          { head:'Site', items:['Top', 'Leistungen', 'Prozess', 'Studio', 'FAQ'] },
          { head:'Kontakt', items:['Gespräch buchen', 'Audit anfragen', 'hi@showyourself.me'] },
          { head:'Meta', items:['Impressum', 'Datenschutz', '© 2026 ShowYourself.me'] },
        ].map(col => (
          <div key={col.head} style={{display:'grid', gap:18}}>
            <span className="sy-label">{col.head}</span>
            <ul style={{listStyle:'none', display:'grid', gap:10}}>
              {col.items.map(it => (
                <li key={it} style={{fontFamily:'var(--font-body)', fontWeight:300, fontSize:14,
                  color:'rgba(255,255,255,0.78)'}}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{display:'flex', justifyContent:'space-between',
        paddingTop:24, borderTop:'1px solid rgba(255,255,255,0.18)',
        fontFamily:'var(--font-label)', fontSize:10, letterSpacing:'0.22em',
        textTransform:'uppercase', color:'rgba(255,255,255,0.5)'}}>
        <span>SHOWYOURSELF.ME · v1 · 2026</span>
        <span>Léan Hocke · Niklas Bendel</span>
        <span>
          <span style={{display:'inline-block', width:6, height:6, borderRadius:'50%',
            background:'#fff', marginRight:10, verticalAlign:'middle',
            animation:'sy-blink 1.6s infinite'}}></span>
          Live · Nürnberg
        </span>
      </div>
    </div>
  );
}

Object.assign(window, { Footer, FT_W, FT_H });
