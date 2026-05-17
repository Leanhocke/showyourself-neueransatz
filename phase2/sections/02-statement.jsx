// ── 02 Statement — 3 Versions ───────────────────────────────
// V1 · Still / Centered           — fully revealed pull-quote, chapter index left
// V2 · Micro / Asymmetric         — slow word-reveal auto-loop, chapter ticker right
// V3 · Strong / Cinema            — continuous reveal, big progress counter, three chapters

const STMT_W = 1440;
const STMT_H = 900;

const STMT_TEXT = `Gerade jetzt sucht jemand nach einem Betrieb wie deinem.
Findet deinen Mitbewerber zuerst. Klickt. Bucht.
Du bekommst keine Absage. Du bekommst gar nichts.
Weil die, die nicht sichtbar sind, keine Anfragen kriegen.
Nicht weil dein Angebot schlechter ist.
Deine Website zeigt es nur niemandem.`;

const STMT_WORDS = STMT_TEXT.trim().split(/\s+/);

// Hook: continuous reveal loop. Returns array of opacities in [0.12..1].
function useWordReveal({ duration = 9000, holdEnd = 1500, holdStart = 600, words, enabled = true }) {
  const [op, setOp] = React.useState(() => words.map(() => 1));
  React.useEffect(() => {
    if (!enabled) { setOp(words.map(() => 1)); return; }
    let raf, start = performance.now();
    const total = duration + holdStart + holdEnd;
    const loop = (t) => {
      const elapsed = (t - start) % total;
      let p; // reveal progress 0..1
      if (elapsed < holdStart) p = 0;
      else if (elapsed > holdStart + duration) p = 1;
      else p = (elapsed - holdStart) / duration;

      const out = words.map((_, i) => {
        const wordProg = words.length > 1 ? i / (words.length - 1) : 0;
        const partial = Math.max(0, Math.min(1, (p - wordProg) * words.length));
        const lit = p >= wordProg ? 1 : partial;
        return 0.12 + 0.88 * lit;
      });
      setOp(out);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [enabled, duration, holdEnd, holdStart, words.length]);
  return op;
}

function StatementText({ opacities, size = 30, lineHeight = 1.45, color = 'var(--ink)' }) {
  return (
    <p style={{
      fontFamily: 'var(--font-display)', fontWeight: 'var(--w-display)',
      fontSize: size, lineHeight, letterSpacing: '-0.015em', color,
    }}>
      {STMT_WORDS.map((w, i) => (
        <React.Fragment key={i}>
          <span style={{ opacity: opacities[i], transition: 'opacity .06s linear' }}>{w}</span>
          {i < STMT_WORDS.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </p>
  );
}

// ────────────────────────────────────────────────────────────
//  V1 · Still / Centered
// ────────────────────────────────────────────────────────────
function StatementV1() {
  const op = useWordReveal({ words: STMT_WORDS, enabled: false });
  return (
    <div className="sy sy-frame" style={{display:'grid', placeItems:'center', padding:'0 var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateColumns:'160px 1fr', gap: 96, maxWidth: 1100,
        alignItems:'start'}}>
        <div style={{display:'flex', flexDirection:'column', gap: 14, paddingTop: 8}}>
          <span className="sy-eyebrow">I</span>
          <span className="sy-eyebrow sy-eyebrow--ink">Sichtbarkeit</span>
          <span style={{display:'block', width:32, height:1, background:'var(--ink)', marginTop:6}}></span>
        </div>
        <StatementText opacities={op} size={34} lineHeight={1.42} />
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
//  V2 · Micro / Asymmetric loop
// ────────────────────────────────────────────────────────────
function StatementV2() {
  const op = useWordReveal({ words: STMT_WORDS, duration: 9000, enabled: true });
  // Compute overall progress from average
  const avg = op.reduce((a,b)=>a+b,0) / op.length;
  const pct = Math.min(100, Math.max(0, Math.round((avg - 0.12) / 0.88 * 100)));
  return (
    <div className="sy sy-frame" style={{padding:'var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateColumns:'1.3fr 0.7fr', gap: 96, height:'100%',
        alignItems:'stretch'}}>
        <div style={{display:'flex', alignItems:'center'}}>
          <StatementText opacities={op} size={32} lineHeight={1.45} />
        </div>
        <div style={{display:'flex', flexDirection:'column', justifyContent:'space-between',
          borderLeft:'1px solid var(--hair)', paddingLeft: 48}}>
          <div style={{display:'flex', flexDirection:'column', gap:18}}>
            <span className="sy-eyebrow">02 — Statement</span>
            <span className="sy-eyebrow sy-eyebrow--ink">Sichtbarkeit</span>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap: 24}}>
            <div style={{display:'flex', alignItems:'baseline', gap: 18}}>
              <span style={{fontFamily:'var(--font-display)', fontWeight:200, fontSize:120,
                lineHeight:1, letterSpacing:'-0.04em'}}>
                {String(pct).padStart(3,'0')}
              </span>
              <span className="sy-label" style={{color:'var(--mute)'}}>/ 100</span>
            </div>
            <div style={{height:1, width:'100%', background:'var(--hair)', position:'relative'}}>
              <div style={{position:'absolute', left:0, top:0, height:1,
                width:`${pct}%`, background:'var(--ink)', transition:'width .06s linear'}}></div>
            </div>
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <span className="sy-label" style={{color:'var(--mute)'}}>Anfang</span>
              <span className="sy-label" style={{color:'var(--mute)'}}>Ende</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
//  V3 · Strong / Cinema
// ────────────────────────────────────────────────────────────
function StatementV3() {
  const op = useWordReveal({ words: STMT_WORDS, duration: 11000, enabled: true });
  const avg = op.reduce((a,b)=>a+b,0) / op.length;
  const p = Math.max(0, Math.min(1, (avg - 0.12) / 0.88));
  const chapters = [
    { roman: 'I',   label: 'Sichtbarkeit', start: 0.0 },
    { roman: 'II',  label: 'Konsequenz',   start: 0.42 },
    { roman: 'III', label: 'Wahrheit',     start: 0.78 },
  ];
  const active = chapters.reduce((best, c, i) => p >= c.start ? i : best, 0);
  return (
    <div className="sy sy-frame sy-frame--ink" style={{display:'grid', gridTemplateRows:'auto 1fr auto'}}>
      {/* Top bar */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center',
        padding:'24px var(--gutter)', borderBottom:'1px solid rgba(255,255,255,.18)'}}>
        <span className="sy-label">02 — Statement</span>
        <span className="sy-label">
          {String(Math.round(p*100)).padStart(3,'0')} / 100
          <span style={{display:'inline-block', width:8, height:8, borderRadius:'50%',
            background:'#fff', marginLeft:14, verticalAlign:'middle',
            animation:'sy-blink 1.4s infinite'}}></span>
        </span>
      </div>

      {/* Main */}
      <div style={{display:'grid', gridTemplateColumns:'260px 1fr', alignItems:'center', padding:'0 var(--gutter)'}}>
        <div style={{display:'flex', flexDirection:'column', gap: 28}}>
          {chapters.map((c, i) => (
            <div key={c.roman} style={{display:'flex', flexDirection:'column', gap:6,
              opacity: i === active ? 1 : 0.32, transition: 'opacity .4s ease'}}>
              <span className="sy-label" style={{color:'rgba(255,255,255,.5)'}}>{c.roman}</span>
              <span style={{
                fontFamily:'var(--font-display)', fontSize: 28, fontWeight:200,
                letterSpacing:'-0.01em', color: '#fff'}}>
                {c.label}
              </span>
            </div>
          ))}
        </div>
        <StatementText opacities={op} size={40} lineHeight={1.32} color="#fff" />
      </div>

      {/* Bottom progress bar */}
      <div style={{padding:'24px var(--gutter)', borderTop:'1px solid rgba(255,255,255,.18)'}}>
        <div style={{height:1, width:'100%', background:'rgba(255,255,255,.18)', position:'relative'}}>
          <div style={{position:'absolute', left:0, top:0, height:1,
            width:`${p*100}%`, background:'#fff', transition:'width .06s linear'}}></div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StatementV1, StatementV2, StatementV3, STMT_W, STMT_H });
