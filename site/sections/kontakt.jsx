// ── Kontakt (V2 · One-by-one Chat-Form) ──────────────────

function Kontakt() {
  const QS = [
    { id:'name', label:'Wie heißt du?',                  ph:'Vorname Nachname' },
    { id:'mail', label:'Deine E-Mail?',                  ph:'hi@deine-domain.de' },
    { id:'need', label:'Was brauchst du?',               ph:'2–3 Sätze reichen', long: true },
    { id:'when', label:'Bis wann sollte es live sein?',  ph:'in 4 Wochen / kein Druck / …' },
    { id:'src',  label:'Wie bist du auf uns gekommen?',  ph:'Empfehlung · Google · Insta' },
  ];
  const [step, setStep] = React.useState(0);
  const [vals, setVals] = React.useState({});
  const inputRef = React.useRef(null);
  const sy = useSyState();

  React.useEffect(() => { inputRef.current && inputRef.current.focus({ preventScroll: true }); }, [step]);

  const advance = () => { if (step < QS.length - 1) setStep(s => s + 1); };
  const back    = () => step > 0 && setStep(s => s - 1);
  const onKey   = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); advance(); } };
  const done    = step === QS.length - 1 && (vals[QS[QS.length - 1].id] || '').length > 0;

  return (
    <section className="site-section" id="kontakt" data-screen-label="10 Kontakt">
      <div className="container">
        <div style={{display:'grid', gap: 64, minHeight: 540}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
            <span className="sy-eyebrow">10 — Kontakt · Schritt für Schritt</span>
            <span className="sy-label">
              {String(step + 1).padStart(2,'0')} / {String(QS.length).padStart(2,'0')}
            </span>
          </div>

          <div style={{display:'grid', placeItems:'center', flex:1, padding:'64px 0',
            position:'relative'}}>
            {/* Faint vein-ader behind the question */}
            {sy.aderKontakt ? (
              <div style={{position:'absolute', inset:'-40px -80px', pointerEvents:'none',
                opacity: 0.9}}>
                <AderAccent mode="vein" calm dotColor="rgba(0,0,0,0.11)" />
              </div>
            ) : null}
            <div style={{position:'relative', zIndex:1, display:'grid', gap: 28, width:'100%', maxWidth:780}}>
              <span className="sy-eyebrow">Frage {String(step+1).padStart(2,'0')}</span>
              <h2 style={{
                fontFamily:'var(--font-display)', fontWeight:200,
                fontSize: 'clamp(36px, 5.4vw, 68px)', lineHeight: 1.05, letterSpacing:'-0.025em',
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

          <div style={{display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:24, alignItems:'center'}}>
            <button onClick={back} disabled={step === 0} className="sy-btn"
              style={{justifySelf:'start', opacity: step === 0 ? 0.3 : 1,
                border:'none', padding:'12px 0', borderBottom:'1px solid currentColor', borderRadius:0,
                cursor: step === 0 ? 'default' : 'pointer'}}>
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
    </section>
  );
}

Object.assign(window, { Kontakt });
