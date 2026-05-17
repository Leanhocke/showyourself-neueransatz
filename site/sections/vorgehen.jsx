// ── Vorgehen (V3 · vertikaler Scroll-Zeitstrahl auf Site-Ebene) ──
// Aktive Stufe wird über Page-Scroll bestimmt — sticky Ruler links zeigt Fortschritt.

const VG_STEPS = [
  { no:'01', title:'Kontakt',   kicker:'Erste Berührung',  when:'Tag 1',
    body:'Du schreibst uns ein paar Sätze. Wir schauen deine Site an und antworten mit konkreten Punkten, die du auch ohne uns ändern kannst. Keine Werbung, eine echte Mail.',
    art:'Audit · Antwort in 48h' },
  { no:'02', title:'Werkstatt', kicker:'Ziel & Stimme',    when:'Woche 1–2',
    body:'90 Minuten, vor Ort oder per Video. Wir hören was du eigentlich verkaufst. Am Ende hast du ein Briefing, das du auch ohne uns verstehst.',
    art:'Briefing · Wireframe · Roadmap' },
  { no:'03', title:'Umsetzung', kicker:'Bauen & Übergeben', when:'Woche 3–6',
    body:'Design, Code, Bilder, Bewegtbild. In zweiwöchigen Sprints. Alle paar Tage ein Zwischenstand zum Anfassen. Live nach Plan.',
    art:'Site · System · Foto · Video' },
];

function Vorgehen() {
  const sectionRef = React.useRef(null);
  const stepRefs = React.useRef([]);
  const [progress, setProgress] = React.useState(0);
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      const sec = sectionRef.current; if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = rect.height - vh;
      const scrolled = -rect.top + vh * 0.2;
      const p = Math.max(0, Math.min(1, total > 0 ? scrolled / total : 0));
      setProgress(p);

      // active step = closest to viewport center
      const center = vh / 2;
      let best = 0, bestDist = Infinity;
      stepRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const c = r.top + r.height / 2;
        const d = Math.abs(c - center);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      setActive(best);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="site-section" id="vorgehen" data-screen-label="07 Vorgehen"
      ref={sectionRef} style={{paddingBottom: 80}}>
      {/* Header */}
      <div className="container" style={{marginBottom: 96}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', gap: 48, flexWrap:'wrap'}}>
          <div style={{display:'grid', gap:14, maxWidth: 720}}>
            <span className="sy-eyebrow">07 — Vorgehen / Zeitstrahl</span>
            <h2 className="sy-section-h">Drei Schritte. <em>Ein Plan.</em></h2>
          </div>
          <p className="sy-lead" style={{maxWidth:'40ch', textAlign:'right'}}>
            Vom ersten „Hallo" bis zur Live-Schaltung — jeder Schritt mit Artefakt,
            Tempo und konkretem Versprechen.
          </p>
        </div>
      </div>

      {/* Timeline body */}
      <div className="container" style={{
        position:'relative', display:'grid',
        gridTemplateColumns:'140px 1fr', gap: 64, alignItems:'start',
      }}>
        {/* Sticky left ruler */}
        <div style={{position:'sticky', top: 140, alignSelf:'start',
          height: 'calc(100vh - 200px)', maxHeight: 640,
          display:'grid', gridTemplateRows:'auto 1fr auto', gap: 14}}>
          <div style={{display:'flex', flexDirection:'column', gap:10}}>
            <span className="sy-label">Zeitstrahl</span>
            <span className="sy-label" style={{color:'var(--ink)'}}>
              {String(active+1).padStart(2,'0')} / 03
            </span>
          </div>
          <div style={{position:'relative', width: 2, height:'100%',
            background:'var(--hair)', justifySelf:'start', marginLeft: 8}}>
            <div style={{position:'absolute', left:0, top:0, width:2,
              height:`${progress * 100}%`, background:'var(--ink)',
              transition:'height .15s linear'}}></div>
            {VG_STEPS.map((s, i) => {
              const pct = [0.04, 0.5, 0.96][i] * 100;
              return (
                <div key={s.no} style={{
                  position:'absolute', left: '50%', top: `${pct}%`,
                  width: i <= active ? 14 : 10, height: i <= active ? 14 : 10,
                  borderRadius:'50%',
                  background: i <= active ? 'var(--ink)' : 'var(--paper)',
                  border:'1.5px solid var(--ink)',
                  transform:'translate(-50%, -50%)',
                  transition:'background .3s ease, width .3s ease, height .3s ease',
                }}></div>
              );
            })}
          </div>
          <span className="sy-label" style={{color:'var(--mute)'}}>
            {String(Math.round(progress * 100)).padStart(3,'0')}%
          </span>
        </div>

        {/* Step blocks */}
        <div style={{display:'grid', gap: 220, paddingTop: 60, paddingBottom: 200,
          maxWidth: 'var(--vg-step-width, 720px)'}}>
          {VG_STEPS.map((s, i) => {
            const isActive = i === active;
            return (
              <div key={s.no}
                ref={el => stepRefs.current[i] = el}
                style={{position:'relative', display:'grid', gap: 28,
                  opacity: isActive ? 1 : 0.4, transition: 'opacity .5s ease'}}>
                <div style={{position:'relative', zIndex:1, display:'grid', gap: 28}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                  <span className="sy-eyebrow">{s.kicker} · {s.when}</span>
                  <span className="sy-label">Schritt {s.no}</span>
                </div>
                <div style={{display:'flex', alignItems:'baseline', gap:36, flexWrap:'wrap'}}>
                  <span className="reveal-num" style={{'--stagger-i': i,
                    fontFamily:'var(--font-display)', fontWeight:200,
                    fontSize: isActive ? 'clamp(96px, 12vw, 180px)' : 'clamp(72px, 9vw, 130px)',
                    lineHeight:0.9, letterSpacing:'-0.04em',
                    transition:'font-size .4s ease, opacity .9s, transform .9s'}}>{s.no}</span>
                  <h3 className="sy-subhead" style={{fontSize:'clamp(36px, 4.4vw, 60px)'}}>
                    {isActive ? <em style={{fontStyle:'italic'}}>{s.title}</em> : s.title}
                  </h3>
                </div>
                <p style={{
                  fontFamily:'var(--font-body)', fontWeight:300,
                  fontSize: 19, lineHeight: 1.55, color:'var(--dim)', maxWidth: '52ch',
                }}>{s.body}</p>
                <div style={{display:'flex', gap: 48, paddingTop: 22, borderTop:'1px solid var(--hair)',
                  flexWrap:'wrap'}}>
                  <div style={{display:'flex', flexDirection:'column', gap:6}}>
                    <span className="sy-label">Artefakt</span>
                    <span className="sy-body" style={{color:'var(--ink)', fontSize:15}}>{s.art}</span>
                  </div>
                  <div style={{display:'flex', flexDirection:'column', gap:6}}>
                    <span className="sy-label">Tempo</span>
                    <span className="sy-body" style={{color:'var(--ink)', fontSize:15}}>{s.when}</span>
                  </div>
                </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Vorgehen });
