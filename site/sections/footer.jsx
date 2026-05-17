// ── Footer (weiß, editorial) ─────────────────────────────

function SiteFooter() {
  const sy = useSyState();
  return (
    <footer className="sy-frame" style={{padding:'80px var(--gutter) 32px',
      borderTop:'1px solid var(--ink)', display:'grid', gridTemplateRows:'1fr auto', gap:64,
      position:'relative'}}
      data-screen-label="Footer">
      {/* Faint vein-ader along the top edge */}
      {sy.aderFooter ? (
        <div style={{position:'absolute', top:0, left:0, right:0, height: 110,
          pointerEvents:'none', overflow:'hidden'}}>
          <AderAccent mode="vein" calm dotColor="rgba(0,0,0,0.12)" />
        </div>
      ) : null}
      <div style={{position:'relative', display:'grid', gridTemplateColumns:'1.6fr 1fr 1fr 1fr', gap: 64,
        alignItems:'start', maxWidth: 1480, margin:'0 auto', width:'100%'}}>
        <div style={{display:'grid', gap:28}}>
          <span style={{fontFamily:'var(--font-label)', fontWeight:400,
            fontSize:13, letterSpacing:'0.28em', textTransform:'uppercase', color:'var(--ink)'}}>
            SHOWYOURSELF.ME
          </span>
          <p style={{fontFamily:'var(--font-display)', fontWeight:200,
            fontSize:'clamp(28px, 3vw, 38px)', lineHeight:1.15, letterSpacing:'-0.015em',
            color:'var(--ink)', maxWidth:'20ch'}}>
            Sichtbar werden — <em style={{fontStyle:'italic'}}>nicht nur zeigen</em>.
          </p>
          <span className="sy-label">Studio Nürnberg · seit 2024</span>
        </div>

        {[
          { head:'Site',    items:[
              ['Top', '#top'], ['Leistungen', '#leistungen'], ['Prozess', '#vorgehen'],
              ['Studio', '#studio'], ['FAQ', '#faq'] ] },
          { head:'Kontakt', items:[
              ['Gespräch buchen', '#kontakt'], ['Audit anfragen', '#audit'],
              ['info@showyourself.me', 'mailto:info@showyourself.me'] ] },
          { head:'Meta',    items:[
              ['Impressum', '#'], ['Datenschutz', '#'], ['© 2026 ShowYourself.me', '#'] ] },
        ].map(col => (
          <div key={col.head} style={{display:'grid', gap:18}}>
            <span className="sy-label">{col.head}</span>
            <ul style={{listStyle:'none', display:'grid', gap:10, padding:0, margin:0}}>
              {col.items.map(([label, href]) => (
                <li key={label}>
                  <a href={href} style={{fontFamily:'var(--font-body)', fontWeight:300,
                    fontSize:14, color:'var(--dim)', textDecoration:'none',
                    transition:'color .2s ease'}}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--dim)'}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:16,
        paddingTop:24, borderTop:'1px solid var(--hair)', maxWidth: 1480, margin:'0 auto', width:'100%',
        fontFamily:'var(--font-label)', fontSize:10, letterSpacing:'0.22em',
        textTransform:'uppercase', color:'var(--mute)'}}>
        <span>SHOWYOURSELF.ME · v1 · 2026</span>
        <span>Léan Hocke · Niklas Bendel · Benlyn · Quentin</span>
        <span>
          <span style={{display:'inline-block', width:6, height:6, borderRadius:'50%',
            background:'var(--ink)', marginRight:10, verticalAlign:'middle',
            animation:'sy-blink 1.6s infinite'}}></span>
          Live · Nürnberg
        </span>
      </div>
    </footer>
  );
}

Object.assign(window, { SiteFooter });
