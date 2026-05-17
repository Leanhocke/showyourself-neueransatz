// ── Studio (V1 · centered 4-Personen-Lockup) ──────────────

const TEAM = [
  { no:'01', name:'Léan Hocke',    group:'Gründer',       role:'Strategie · Stimme',
    bio:'Hört genau hin, schreibt was übrig bleibt. Macht den Plan, nicht den Pitch.' },
  { no:'02', name:'Niklas Bendel', group:'Gründer',       role:'Komposition · Build',
    bio:'Zeichnet, baut, testet. Verantwortlich für alles, was man am Ende sieht.' },
  { no:'03', name:'Benlyn',        group:'Kundenkontakt', role:'Erster Kontakt · Vertrieb',
    bio:'Antwortet die erste Mail. Bucht das Gespräch. Sorgt dafür, dass du nicht im Funnel landest.' },
  { no:'04', name:'Quentin',       group:'Kundenkontakt', role:'Projektkontakt · Vertrieb',
    bio:'Hält den Faden zwischen Klärung und Werk. Schreibt das Briefing, das du auch ohne uns verstehst.' },
];

function Studio() {
  return (
    <section className="site-section" id="studio" data-screen-label="08 Studio">
      <div className="container container--wide">
        <div style={{display:'grid', gap: 64, justifyItems:'center', textAlign:'center'}}>
          <span className="sy-eyebrow">08 — Studio</span>
          <h2 className="sy-section-h" style={{maxWidth: '20ch'}}>
            Vier Köpfe. <em>Eine Werkstatt.</em>
          </h2>

          <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)',
            borderTop:'1px solid var(--ink)', width:'100%', maxWidth: 1240}}>
            {TEAM.map((m, i) => (
              <div key={m.no} className="reveal" style={{
                '--stagger-i': i,
                padding:'40px 28px', display:'flex', flexDirection:'column', gap:14,
                textAlign:'left',
                borderRight: i < 3 ? '1px solid var(--hair)' : 'none',
              }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                  <span className="sy-eyebrow sy-eyebrow--ink reveal-num" style={{'--stagger-i': i}}>{m.no}</span>
                  <span className="sy-label" style={{fontSize:9, color:'var(--mute)'}}>{m.group}</span>
                </div>
                <h3 className="sy-subhead" style={{fontSize:26, lineHeight:1.15, marginTop:8}}>{m.name}</h3>
                <span className="sy-label">{m.role}</span>
                <p className="sy-body" style={{fontSize:13, lineHeight:1.6}}>{m.bio}</p>
              </div>
            ))}
          </div>

          <div style={{display:'flex', gap:48, flexWrap:'wrap', justifyContent:'center'}}>
            <span className="sy-label"><b style={{color:'var(--ink)', fontWeight:400}}>Standort</b> &nbsp;&nbsp; Nürnberg</span>
            <span className="sy-label"><b style={{color:'var(--ink)', fontWeight:400}}>Gegründet</b> &nbsp;&nbsp; 2024</span>
            <span className="sy-label"><b style={{color:'var(--ink)', fontWeight:400}}>Größe</b> &nbsp;&nbsp; 2 Gründer · 2 Kundenkontakt</span>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Studio });
