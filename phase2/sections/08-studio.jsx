// ── 08 Studio — 3 Versions · 4-Personen-Team ────────────────
// Léan & Niklas (Gründer) + Benlyn & Quentin (Kundenkontakt / Vertrieb)
// V1 · Centered manifesto + 4er-Lockup in 2 Gruppen
// V2 · Asymmetric — Studio-Statement links, 4 Karten rechts
// V3 · Rotating quote-ticker + 4er-Strip unten

const ST_W = 1440;
const ST_H = 800;

const TEAM = [
  { no:'01', name:'Léan Hocke',    group:'Gründer',     role:'Strategie · Stimme',
    bio:'Hört genau hin, schreibt was übrig bleibt. Macht den Plan, nicht den Pitch.' },
  { no:'02', name:'Niklas Bendel', group:'Gründer',     role:'Komposition · Build',
    bio:'Zeichnet, baut, testet. Verantwortlich für alles, was man am Ende sieht.' },
  { no:'03', name:'Benlyn',        group:'Kundenkontakt', role:'Erster Kontakt · Vertrieb',
    bio:'Antwortet die erste Mail. Bucht das Gespräch. Sorgt dafür, dass du nicht im Funnel landest.' },
  { no:'04', name:'Quentin',       group:'Kundenkontakt', role:'Projektkontakt · Vertrieb',
    bio:'Hält den Faden zwischen Klärung und Werk. Schreibt das Briefing, das du auch ohne uns verstehst.' },
];

function StudioV1() {
  return (
    <div className="sy sy-frame" style={{padding:'72px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto auto 1fr auto', gap:48, justifyItems:'center',
        textAlign:'center', height:'100%'}}>
        <span className="sy-eyebrow">08 — Studio</span>
        <h2 className="sy-section-h" style={{maxWidth: '20ch'}}>
          Vier Köpfe. <em>Eine Werkstatt.</em>
        </h2>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr',
          borderTop:'1px solid var(--ink)', width:'100%', maxWidth: 1240}}>
          {TEAM.map((m, i) => (
            <div key={m.no} style={{
              padding:'32px 22px', display:'flex', flexDirection:'column', gap:14,
              textAlign:'left',
              borderRight: i < 3 ? '1px solid var(--hair)' : 'none',
            }}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                <span className="sy-eyebrow sy-eyebrow--ink">{m.no}</span>
                <span className="sy-label" style={{fontSize:9, color:'var(--mute)'}}>{m.group}</span>
              </div>
              <h3 className="sy-subhead" style={{fontSize:26, lineHeight:1.15}}>{m.name}</h3>
              <span className="sy-label">{m.role}</span>
              <p className="sy-body" style={{fontSize:13, lineHeight:1.6, maxWidth:'34ch'}}>{m.bio}</p>
            </div>
          ))}
        </div>

        <div style={{display:'flex', gap:48, alignSelf:'end'}}>
          <span className="sy-label"><b style={{color:'var(--ink)', fontWeight:400}}>Standort</b> &nbsp;&nbsp; Nürnberg</span>
          <span className="sy-label"><b style={{color:'var(--ink)', fontWeight:400}}>Gegründet</b> &nbsp;&nbsp; 2024</span>
          <span className="sy-label"><b style={{color:'var(--ink)', fontWeight:400}}>Größe</b> &nbsp;&nbsp; 2 Gründer · 2 Kundenkontakt</span>
        </div>
      </div>
    </div>
  );
}

function StudioV2() {
  return (
    <div className="sy sy-frame" style={{padding:'72px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:80, height:'100%',
        alignItems:'center'}}>
        {/* Left intro */}
        <div style={{display:'grid', gap:32}}>
          <span className="sy-eyebrow">08 — Studio</span>
          <h2 className="sy-section-h" style={{fontSize:68}}>
            Klein. <em>Genau richtig.</em>
          </h2>
          <p className="sy-lead">
            Wir sind vier. Zwei machen das Werk — Strategie, Stimme, Komposition, Build.
            Zwei sorgen dafür, dass du keine Mail an einen Funnel schreibst.
          </p>
          <div style={{display:'grid', gridTemplateColumns:'auto 1fr', gap:'12px 32px', marginTop:8}}>
            <span className="sy-eyebrow">Standort</span>
            <span className="sy-body" style={{color:'var(--ink)'}}>Nürnberg · DACH-weit</span>
            <span className="sy-eyebrow">Gegründet</span>
            <span className="sy-body" style={{color:'var(--ink)'}}>2024</span>
            <span className="sy-eyebrow">Größe</span>
            <span className="sy-body" style={{color:'var(--ink)'}}>2 Gründer + 2 Kundenkontakt — keine Subcontractor</span>
          </div>
        </div>

        {/* Right: 4 cards, grouped by role */}
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:0,
          borderLeft:'1px solid var(--hair)'}}>
          {TEAM.map((m, i) => (
            <div key={m.no} style={{
              padding:'28px 32px', display:'grid', gap:12,
              borderRight: i % 2 === 0 ? '1px solid var(--hair)' : 'none',
              borderBottom: i < 2 ? '1px solid var(--hair)' : 'none',
              minHeight: 200,
            }}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                <span className="sy-eyebrow sy-eyebrow--ink">{m.no}</span>
                <span className="sy-label" style={{fontSize:9}}>{m.group}</span>
              </div>
              <h3 className="sy-subhead" style={{fontSize:24, marginTop:8}}>{m.name}</h3>
              <span className="sy-label">{m.role}</span>
              <p className="sy-body" style={{fontSize:13, lineHeight:1.55, maxWidth:'34ch'}}>{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudioV3() {
  const quotes = [
    '„Wir bauen Sites, die etwas verkaufen — keine Plakate für uns selbst."',
    '„Strategie ist nicht das Briefing. Strategie ist das, was übrig bleibt, wenn du das Briefing rausschmeißt."',
    '„Ein gutes Logo löst kein schlechtes Versprechen."',
    '„Die erste Mail entscheidet, ob du Kunde wirst oder nur Adresse."',
  ];
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setIdx(i => (i+1) % quotes.length), 4200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="sy sy-frame" style={{padding:'48px var(--gutter)',
      display:'grid', gridTemplateRows:'auto 1fr auto', gap:32}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
        <span className="sy-eyebrow">08 / Studio · Werkstatt</span>
        <span className="sy-label">Nürnberg · 2024 · 4 Köpfe</span>
      </div>

      <div style={{display:'grid', placeItems:'center', position:'relative'}}>
        <div style={{position:'relative', maxWidth:1100, textAlign:'center', minHeight:140}}>
          {quotes.map((q, i) => (
            <p key={i} style={{
              position: i === 0 ? 'relative' : 'absolute', inset: 0,
              fontFamily:'var(--font-display)', fontWeight:200,
              fontSize:'clamp(26px, 3.4vw, 46px)', lineHeight:1.2, letterSpacing:'-0.02em',
              opacity: i === idx ? 1 : 0,
              transition:'opacity 1s ease', color:'var(--ink)',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              {q}
            </p>
          ))}
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:0,
        borderTop:'1px solid var(--ink)'}}>
        {TEAM.map((m, i) => (
          <div key={m.no} style={{
            padding:'26px 24px', display:'flex', flexDirection:'column', gap:10,
            borderRight: i < 3 ? '1px solid var(--hair)' : 'none',
          }}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
              <h3 className="sy-subhead" style={{fontSize:22}}>{m.name}</h3>
              <span className="sy-label">{m.no}</span>
            </div>
            <span className="sy-label" style={{fontSize:9, color:'var(--mute)'}}>{m.group}</span>
            <span className="sy-label">{m.role}</span>
            <p className="sy-body" style={{fontSize:12, lineHeight:1.55}}>{m.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { StudioV1, StudioV2, StudioV3, ST_W, ST_H });
