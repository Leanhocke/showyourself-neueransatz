// ── 10 Kontakt — 3 neue Versionen ───────────────────────────
// V1 · Brief-Form        — Lückentext im Brief-Stil, fühlt sich persönlich an
// V2 · One-by-one Chat   — eine Frage zur Zeit, animiert, Progress
// V3 · Big mailto only   — gar kein Formular, riesige Mail-Adresse als Hero

const KT_W = 1440;
const KT_H = 900;

// ════════════════════════════════════════════════════════════
// V1 · Brief-Form (Lückentext)
// ════════════════════════════════════════════════════════════
function KontaktV1() {
  const [vals, setVals] = React.useState({ name:'', site:'', need:'', src:'', sig:'' });
  const onSet = (k) => (e) => setVals(v => ({...v, [k]: e.target.value}));

  const Blank = ({ k, w = 200, ph = '' }) => (
    <input value={vals[k]} onChange={onSet(k)} placeholder={ph}
      style={{
        display:'inline-block', width: w, minWidth: 60,
        fontFamily:'var(--font-display)', fontWeight:200, fontSize:28,
        letterSpacing:'-0.015em', color:'var(--ink)',
        border:'none', borderBottom:'1px solid var(--ink)', borderRadius:0,
        background:'transparent', outline:'none', padding:'2px 4px',
        lineHeight: 1.1,
      }} />
  );

  return (
    <div className="sy sy-frame" style={{padding:'72px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateColumns:'320px 1fr', gap:80, height:'100%'}}>
        {/* Left meta */}
        <div style={{display:'grid', gap:32, alignContent:'start'}}>
          <span className="sy-eyebrow">10 — Kontakt</span>
          <h2 className="sy-section-h" style={{fontSize:48, lineHeight:1.05}}>
            Schreib uns <em>ein paar Sätze</em>.
          </h2>
          <div style={{display:'grid', gap:18, paddingTop:24, borderTop:'1px solid var(--hair)'}}>
            <div style={{display:'grid', gap:6}}>
              <span className="sy-label">Direkt</span>
              <a className="sy-body" style={{color:'var(--ink)', textDecoration:'none',
                borderBottom:'1px solid currentColor', alignSelf:'start'}}>
                hi@showyourself.me
              </a>
            </div>
            <div style={{display:'grid', gap:6}}>
              <span className="sy-label">Antwort</span>
              <span className="sy-body" style={{color:'var(--ink)'}}>≤ 48 Stunden, von Benlyn oder Quentin</span>
            </div>
            <div style={{display:'grid', gap:6}}>
              <span className="sy-label">Studio</span>
              <span className="sy-body" style={{color:'var(--ink)'}}>Nürnberg · DACH-weit</span>
            </div>
          </div>
        </div>

        {/* Letter */}
        <div style={{display:'grid', gap:24, alignContent:'start', paddingTop:8}}>
          <span className="sy-label">Brief · Lückentext</span>
          <div style={{
            fontFamily:'var(--font-display)', fontWeight:200, fontSize:28,
            letterSpacing:'-0.015em', color:'var(--ink)', lineHeight:1.55,
          }}>
            <span>Hallo Léan, Niklas, Benlyn und Quentin —</span><br/><br/>
            <span>ich heiße </span><Blank k="name" w={220} ph="dein Name" />
            <span>, meine Seite ist </span><Blank k="site" w={260} ph="deine-domain.de" />
            <span>. Ich brauche Hilfe mit </span>
            <Blank k="need" w={520} ph="Web · Branding · Foto · Video" />
            <span>.</span><br/><br/>
            <span>Auf euch gekommen bin ich über </span>
            <Blank k="src" w={300} ph="Empfehlung · Google · Insta" />
            <span>.</span><br/><br/>
            <span>Liebe Grüße,</span><br/>
            <Blank k="sig" w={300} ph="Unterschrift" />
          </div>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center',
            marginTop:24, paddingTop:24, borderTop:'1px solid var(--hair)'}}>
            <span className="sy-label">Keine Pflichtfelder · Keine Cookies</span>
            <a className="sy-btn sy-btn--primary">Abschicken →</a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V2 · One-by-one Chat-Form
// ════════════════════════════════════════════════════════════
function KontaktV2() {
  const QS = [
    { id:'name', label:'Wie heißt du?',            ph:'Vorname Nachname' },
    { id:'mail', label:'Deine E-Mail?',            ph:'hi@deine-domain.de' },
    { id:'need', label:'Was brauchst du?',         ph:'2–3 Sätze reichen', long: true },
    { id:'when', label:'Bis wann sollte es live?', ph:'in 4 Wochen / kein Druck / …' },
    { id:'src',  label:'Wie bist du auf uns gekommen?', ph:'Empfehlung · Google · Insta' },
  ];
  const [step, setStep] = React.useState(0);
  const [vals, setVals] = React.useState({});
  const inputRef = React.useRef(null);

  React.useEffect(() => { inputRef.current && inputRef.current.focus(); }, [step]);

  const advance = () => {
    if (step < QS.length - 1) setStep(s => s + 1);
  };
  const back = () => step > 0 && setStep(s => s - 1);
  const onKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); advance(); } };
  const done  = step === QS.length - 1 && (vals[QS[QS.length - 1].id] || '').length > 0;

  return (
    <div className="sy sy-frame" style={{padding:'72px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr auto', gap:48, height:'100%'}}>
        {/* Top */}
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <span className="sy-eyebrow">10 — Kontakt · Schritt für Schritt</span>
          <span className="sy-label">
            {String(step + 1).padStart(2,'0')} / {String(QS.length).padStart(2,'0')}
          </span>
        </div>

        {/* Current question */}
        <div style={{display:'grid', placeItems:'center', position:'relative'}}>
          <div style={{display:'grid', gap: 28, width:'100%', maxWidth:780}}>
            <span className="sy-eyebrow">Frage {String(step+1).padStart(2,'0')}</span>
            <h2 style={{
              fontFamily:'var(--font-display)', fontWeight:200,
              fontSize: 64, lineHeight: 1.05, letterSpacing:'-0.025em',
            }}>
              {QS[step].label}
            </h2>
            {QS[step].long ? (
              <textarea ref={inputRef} value={vals[QS[step].id] || ''}
                onChange={(e) => setVals(v => ({...v, [QS[step].id]: e.target.value}))}
                onKeyDown={onKey} placeholder={QS[step].ph} rows={3}
                style={{
                  fontFamily:'var(--font-body)', fontWeight:300, fontSize:22, lineHeight:1.5,
                  padding:'18px 0', border:'none', borderBottom:'1px solid var(--ink)',
                  background:'transparent', outline:'none', color:'var(--ink)', resize:'none',
                }} />
            ) : (
              <input ref={inputRef} value={vals[QS[step].id] || ''}
                onChange={(e) => setVals(v => ({...v, [QS[step].id]: e.target.value}))}
                onKeyDown={onKey} placeholder={QS[step].ph}
                style={{
                  fontFamily:'var(--font-body)', fontWeight:300, fontSize:28,
                  padding:'14px 0', border:'none', borderBottom:'1px solid var(--ink)',
                  background:'transparent', outline:'none', color:'var(--ink)',
                }} />
            )}
            <span className="sy-label" style={{color:'var(--mute)'}}>
              ↵ Enter um weiter zu gehen
            </span>
          </div>
        </div>

        {/* Bottom progress + controls */}
        <div style={{display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:24, alignItems:'center'}}>
          <button onClick={back} disabled={step === 0} className="sy-btn"
            style={{justifySelf:'start', opacity: step === 0 ? 0.3 : 1,
              border:'none', padding:'12px 0', borderBottom:'1px solid currentColor', borderRadius:0}}>
            ← Zurück
          </button>
          <div style={{display:'flex', alignItems:'center', gap:12}}>
            {QS.map((q, i) => (
              <span key={q.id} style={{
                width: 28, height: 1,
                background: i <= step ? 'var(--ink)' : 'var(--hair)',
                transition:'background .3s ease',
              }}></span>
            ))}
          </div>
          {done
            ? <a className="sy-btn sy-btn--primary" style={{justifySelf:'end'}}>Abschicken →</a>
            : <button onClick={advance} className="sy-btn" style={{justifySelf:'end'}}>Weiter →</button>}
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V3 · Big mailto only — kein Formular
// ════════════════════════════════════════════════════════════
function KontaktV3() {
  const [hover, setHover] = React.useState(false);
  const prompts = [
    'Brauchst nur Web?',
    'Komplettes Branding?',
    'Foto + Video + Site zusammen?',
    'Nur kurz fragen, ob wir passen?',
  ];

  return (
    <div className="sy sy-frame sy-frame--ink" style={{padding:'56px var(--gutter)',
      display:'grid', gridTemplateRows:'auto 1fr auto', gap:48}}>
      {/* Top */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
        <span className="sy-label">10 / Kontakt</span>
        <span className="sy-label">Kein Formular. Schreib uns einfach.</span>
        <span className="sy-label">
          <span style={{display:'inline-block', width:6, height:6, borderRadius:'50%',
            background:'#fff', marginRight:10, verticalAlign:'middle',
            animation:'sy-blink 1.6s infinite'}}></span>
          Live · Nürnberg
        </span>
      </div>

      {/* Hero mailto */}
      <div style={{display:'grid', placeItems:'center', gap:36}}>
        <span style={{
          fontFamily:'var(--font-label)', fontSize:11, letterSpacing:'0.32em',
          textTransform:'uppercase', color:'rgba(255,255,255,.5)',
        }}>Schreib uns eine Mail an</span>

        <a href="mailto:hi@showyourself.me"
          onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
          style={{
            fontFamily:'var(--font-display)', fontWeight:200,
            fontSize:'clamp(56px, 9vw, 132px)', lineHeight:0.95, letterSpacing:'-0.04em',
            color:'#fff', textDecoration:'none',
            display:'inline-block', position:'relative',
            paddingBottom: 12,
            borderBottom: `1px solid ${hover ? '#fff' : 'rgba(255,255,255,.3)'}`,
            transition:'border-color .3s ease, transform .3s ease',
            transform: hover ? 'translateY(-4px)' : 'none',
          }}>
          hi@showyourself.me
          <span style={{
            position:'absolute', right: -56, top:'50%',
            transform:`translateY(-50%) translateX(${hover ? 8 : 0}px)`,
            fontSize: 56, transition:'transform .3s ease', color:'#fff',
          }}>↗</span>
        </a>

        {/* Prompts ring */}
        <div style={{display:'flex', gap: 32, flexWrap:'wrap', justifyContent:'center', marginTop: 28}}>
          {prompts.map(p => (
            <span key={p} className="sy-label" style={{
              padding:'10px 18px', border:'1px solid rgba(255,255,255,.3)', borderRadius:999,
              color:'rgba(255,255,255,.8)',
            }}>{p}</span>
          ))}
        </div>
      </div>

      {/* Bottom hairline info */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:32,
        paddingTop:32, borderTop:'1px solid rgba(255,255,255,.18)'}}>
        {[
          ['Antwort',    '≤ 48 Stunden'],
          ['Wer antwortet', 'Benlyn oder Quentin'],
          ['Studio',    'Nürnberg · DACH-weit'],
          ['Alternativ',  'Gespräch buchen ↗'],
        ].map(([k, v]) => (
          <div key={k} style={{display:'grid', gap:8}}>
            <span className="sy-label">{k}</span>
            <span className="sy-body" style={{color:'#fff', fontSize:16}}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { KontaktV1, KontaktV2, KontaktV3, Kontakt: KontaktV1, KT_W, KT_H });
