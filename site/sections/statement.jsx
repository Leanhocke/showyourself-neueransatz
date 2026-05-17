// ── Statement (V2 layout + SCROLL-driven sticky word reveal) ──
// Wrapper height: 200vh, inner sticky pin. Word opacity & counter
// driven by scroll progress through the wrapper.

const STMT_TEXT = `Gerade jetzt sucht jemand nach einem Betrieb wie deinem.
Findet deinen Mitbewerber zuerst. Klickt. Bucht.
Du bekommst keine Absage. Du bekommst gar nichts.
Weil die, die nicht sichtbar sind, keine Anfragen kriegen.
Nicht weil dein Angebot schlechter ist.
Deine Website zeigt es nur niemandem.`;

const STMT_WORDS = STMT_TEXT.trim().split(/\s+/);

const REVEAL_START = 0.08;
const REVEAL_END   = 0.92;

function Statement() {
  const wrap = React.useRef(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      if (!wrap.current) return;
      const rect = wrap.current.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = rect.height - vh;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, total > 0 ? scrolled / total : 0));
      setProgress(p);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Reveal window mapped from the scroll progress
  const revealProg = Math.max(0, Math.min(1,
    (progress - REVEAL_START) / (REVEAL_END - REVEAL_START)
  ));

  return (
    <section id="statement" data-screen-label="02 Statement"
      ref={wrap} style={{position:'relative', height:'var(--stmt-height-vh, 220vh)'}}>
      <div style={{
        position:'sticky', top:0, height:'100vh',
        display:'flex', alignItems:'center', justifyContent:'center',
        padding:'0 var(--gutter)',
      }}>
        <div style={{display:'grid', gridTemplateColumns:'1.3fr 0.7fr', gap: 96,
          width:'100%', maxWidth: 1180, alignItems:'stretch'}}>
          {/* Text */}
          <div style={{display:'flex', alignItems:'center'}}>
            <p style={{
              fontFamily:'var(--font-display)', fontWeight:200,
              fontSize:'clamp(28px, 3.4vw, 44px)',
              lineHeight: 1.32, letterSpacing:'-0.02em', color:'var(--ink)',
            }}>
              {STMT_WORDS.map((w, i) => {
                const wordProg = STMT_WORDS.length > 1 ? i / (STMT_WORDS.length - 1) : 0;
                const partial = Math.max(0, Math.min(1, (revealProg - wordProg) * STMT_WORDS.length));
                const lit = revealProg >= wordProg ? 1 : partial;
                const op = 0.12 + 0.88 * lit;
                return (
                  <React.Fragment key={i}>
                    <span style={{opacity: op, transition:'opacity .06s linear'}}>{w}</span>
                    {i < STMT_WORDS.length - 1 ? ' ' : ''}
                  </React.Fragment>
                );
              })}
            </p>
          </div>

          {/* Counter / chapter */}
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
                  {String(Math.round(revealProg * 100)).padStart(3,'0')}
                </span>
                <span className="sy-label" style={{color:'var(--mute)'}}>/ 100</span>
              </div>
              <div style={{height:1, width:'100%', background:'var(--hair)', position:'relative'}}>
                <div style={{position:'absolute', left:0, top:0, height:1,
                  width:`${revealProg * 100}%`, background:'var(--ink)',
                  transition:'width .06s linear'}}></div>
              </div>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <span className="sy-label" style={{color:'var(--mute)'}}>Anfang</span>
                <span className="sy-label" style={{color:'var(--mute)'}}>Ende</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Statement });
