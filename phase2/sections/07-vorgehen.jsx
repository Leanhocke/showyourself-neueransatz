// ── 07 Vorgehen / Zeitstrahl — 3 animierte Versions ─────────
// V1 · Horizontaler Zeitstrahl, still — Linie zeichnet sich ein on-enter
// V2 · Horizontaler Auto-Scrubber     — Playhead läuft, Schritt lights up
// V3 · Vertikaler Scroll-Zeitstrahl   — Scroll im Artboard treibt Reveal

const VG_W = 1440;
const VG_H = 900;
const VG_H_TALL = 1500; // taller, scrollable internally for V3

const VG_STEPS = [
  { no:'01', title:'Notiz',   kicker:'Erste Berührung',  when:'Tag 1',
    body:'Du schreibst uns ein paar Sätze. Wir schauen deine Site an und antworten mit konkreten Punkten, die du auch ohne uns ändern kannst. Keine Werbung, eine echte Mail.',
    art:'Audit · Antwort in 48h', dot: 0.05 },
  { no:'02', title:'Klärung', kicker:'Ziel & Stimme',   when:'Woche 1–2',
    body:'90 Minuten, vor Ort oder per Video. Wir hören was du eigentlich verkaufst. Am Ende hast du ein Briefing, das du auch ohne uns verstehst.',
    art:'Briefing · Wireframe · Roadmap', dot: 0.42 },
  { no:'03', title:'Werk',    kicker:'Bauen & Übergeben', when:'Woche 3–6',
    body:'Design, Code, Bilder, Bewegtbild. In zweiwöchigen Sprints. Alle paar Tage ein Zwischenstand zum Anfassen. Live nach Plan.',
    art:'Site · System · Foto · Video', dot: 0.92 },
];

// ── IntersectionObserver helper — fires once when element enters viewport ──
function useInView(ref, opts = {}) {
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.2, rootMargin: '-40px', ...opts });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

// ════════════════════════════════════════════════════════════
// V1 · Horizontaler Zeitstrahl · still / hairline / entry-draw
// ════════════════════════════════════════════════════════════
function VorgehenV1() {
  const root = React.useRef(null);
  const inView = useInView(root);

  return (
    <div ref={root} className="sy sy-frame" style={{padding:'80px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr', gap:64, height:'100%'}}>
        {/* Header */}
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <div style={{display:'grid', gap:14, maxWidth:560}}>
            <span className="sy-eyebrow">07 — Vorgehen</span>
            <h2 className="sy-section-h">Drei Schritte. <em>Kein Drumherum.</em></h2>
          </div>
          <p className="sy-lead" style={{maxWidth:'34ch', textAlign:'right'}}>
            Vom ersten Hallo bis zur Live-Schaltung — in einem klaren Zeitstrahl.
          </p>
        </div>

        {/* Timeline */}
        <div style={{position:'relative', display:'grid',
          gridTemplateRows: 'auto 1px 1fr', gap: 0, paddingTop: 32}}>

          {/* Labels above line */}
          <div style={{position:'relative', height: 60}}>
            {VG_STEPS.map((s, i) => (
              <div key={s.no} style={{
                position:'absolute', left: `${s.dot * 100}%`, top: 0,
                transform: 'translateX(-50%)',
                display:'flex', flexDirection:'column', alignItems:'center', gap:8,
                opacity: inView ? 1 : 0, transition:`opacity .5s ease ${0.5 + i * 0.25}s`,
              }}>
                <span className="sy-label">{s.when}</span>
                <span className="sy-eyebrow sy-eyebrow--ink">{s.kicker}</span>
              </div>
            ))}
          </div>

          {/* Line + dots */}
          <div style={{position:'relative', height: 1, background:'var(--hair)'}}>
            {/* Draw-in ink line */}
            <div style={{
              position:'absolute', left:0, top:0, height:1, background:'var(--ink)',
              width: inView ? '100%' : '0%',
              transition: 'width 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
            }}></div>
            {/* Dots */}
            {VG_STEPS.map((s, i) => (
              <div key={s.no} style={{
                position:'absolute', left:`${s.dot * 100}%`, top:'50%',
                width:14, height:14, borderRadius:'50%',
                background:'var(--ink)', border:'2px solid var(--paper)',
                transform: `translate(-50%, -50%) scale(${inView ? 1 : 0})`,
                transition: `transform .4s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.6 + i * 0.3}s`,
              }}></div>
            ))}
          </div>

          {/* Content below */}
          <div style={{position:'relative', paddingTop: 36, height: 280}}>
            {VG_STEPS.map((s, i) => {
              // anchor to dot; content block fixed width, centered under dot
              const W = 28; // % width approx
              let leftPct = s.dot * 100;
              const halfW = W / 2;
              leftPct = Math.max(halfW, Math.min(100 - halfW, leftPct));
              return (
                <div key={s.no} style={{
                  position:'absolute', left:`${leftPct}%`, top: 36,
                  transform:'translateX(-50%)', width:`${W}%`,
                  display:'flex', flexDirection:'column', gap:18,
                  opacity: inView ? 1 : 0, transform: `translateX(-50%) translateY(${inView ? 0 : 16}px)`,
                  transition:`opacity .6s ease ${0.9 + i * 0.25}s, transform .6s ease ${0.9 + i * 0.25}s`,
                }}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                    <span style={{fontFamily:'var(--font-display)', fontWeight:200,
                      fontSize:42, lineHeight:1, letterSpacing:'-0.025em'}}>{s.no}</span>
                    <span className="sy-label">{s.title}</span>
                  </div>
                  <h3 className="sy-subhead" style={{fontSize:30}}>{s.title}</h3>
                  <p className="sy-body" style={{fontSize:14, lineHeight:1.6}}>{s.body}</p>
                  <span className="sy-label" style={{color:'var(--mute)',
                    paddingTop:14, borderTop:'1px solid var(--hair)'}}>
                    → {s.art}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V2 · Horizontaler Auto-Scrubber (Cinema)
// ════════════════════════════════════════════════════════════
function VorgehenV2() {
  const [p, setP] = React.useState(0); // progress 0..1
  React.useEffect(() => {
    let raf, start = performance.now();
    const DUR = 12000;
    const loop = (t) => {
      const e = ((t - start) % (DUR + 1200)) / DUR;
      setP(Math.max(0, Math.min(1, e)));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Active step = closest dot to playhead but with a slight bias to fwd
  const active = VG_STEPS.reduce((best, s, i) => {
    if (p >= s.dot - 0.05) return i; return best;
  }, 0);

  return (
    <div className="sy sy-frame sy-frame--ink" style={{padding:'56px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateRows:'auto auto 1fr auto', gap:36, height:'100%'}}>
        {/* Top bar */}
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <span className="sy-label">07 / Vorgehen</span>
          <h2 className="sy-section-h" style={{color:'#fff', textAlign:'center'}}>
            Drei Schritte. <em>Ein Plan.</em>
          </h2>
          <span className="sy-label">
            {String(Math.round(p * 100)).padStart(3,'0')} / 100
            <span style={{display:'inline-block', width:6, height:6, borderRadius:'50%',
              background:'#fff', marginLeft:10, verticalAlign:'middle',
              animation:'sy-blink 1.2s infinite'}}></span>
          </span>
        </div>

        {/* Step name + when (sticky above timeline) */}
        <div style={{display:'flex', justifyContent:'center', alignItems:'baseline', gap: 32,
          minHeight: 50}}>
          {VG_STEPS.map((s, i) => (
            <span key={s.no} style={{
              fontFamily:'var(--font-display)', fontWeight:200,
              fontSize: i === active ? 44 : 22, lineHeight:1, letterSpacing:'-0.02em',
              color:'#fff', opacity: i === active ? 1 : 0.32,
              transition:'all .4s ease',
            }}>
              {i === active ? <em style={{fontStyle:'italic'}}>{s.title}</em> : s.title}
            </span>
          ))}
        </div>

        {/* Timeline */}
        <div style={{position:'relative', display:'grid',
          gridTemplateRows: 'auto 2px 1fr', gap: 0}}>

          {/* Labels above line — kicker + when */}
          <div style={{position:'relative', height: 60}}>
            {VG_STEPS.map((s, i) => (
              <div key={s.no} style={{
                position:'absolute', left:`${s.dot * 100}%`, top: 0,
                transform: 'translateX(-50%)',
                display:'flex', flexDirection:'column', alignItems:'center', gap:6,
                opacity: i === active ? 1 : 0.45, transition:'opacity .4s ease',
              }}>
                <span className="sy-label">{s.when}</span>
                <span style={{fontFamily:'var(--font-label)', fontSize:10,
                  letterSpacing:'0.22em', textTransform:'uppercase',
                  color: i === active ? '#fff' : 'rgba(255,255,255,.5)',
                  transition:'color .4s ease'}}>{s.kicker}</span>
              </div>
            ))}
          </div>

          {/* Line + playhead + dots */}
          <div style={{position:'relative', height: 2, background:'rgba(255,255,255,.18)'}}>
            <div style={{position:'absolute', left:0, top:0, height:2, background:'#fff',
              width:`${p * 100}%`}}></div>

            {/* Dots */}
            {VG_STEPS.map((s, i) => {
              const reached = p >= s.dot;
              return (
                <div key={s.no} style={{
                  position:'absolute', left:`${s.dot * 100}%`, top:'50%',
                  width: i === active ? 18 : 12, height: i === active ? 18 : 12,
                  borderRadius:'50%', background: '#fff',
                  transform: 'translate(-50%, -50%)',
                  opacity: reached ? 1 : 0.4,
                  boxShadow: i === active ? '0 0 0 8px rgba(255,255,255,0.12)' : 'none',
                  transition:'all .3s ease',
                }}></div>
              );
            })}

            {/* Playhead */}
            <div style={{position:'absolute', left:`${p * 100}%`, top:'50%',
              transform:'translate(-50%, -50%)', display:'flex', alignItems:'center'}}>
              <div style={{width:1, height:48, background:'#fff', position:'absolute',
                left:'50%', top:'-24px'}}></div>
              <div style={{width:1, height:48, background:'#fff', position:'absolute',
                left:'50%', top:'-24px', transform:'translateY(48px)'}}></div>
            </div>
          </div>

          {/* Body below — active step content */}
          <div style={{position:'relative', paddingTop: 40, display:'grid', placeItems:'start center'}}>
            <div key={active} style={{
              maxWidth: 720, textAlign:'center', display:'grid', gap:18,
              animation: 'sy-fade-in .5s ease',
            }}>
              <p className="sy-body" style={{fontSize:17, lineHeight:1.6,
                color:'rgba(255,255,255,.85)'}}>{VG_STEPS[active].body}</p>
              <span className="sy-label">Artefakt → {VG_STEPS[active].art}</span>
            </div>
          </div>
        </div>

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center',
          paddingTop:18, borderTop:'1px solid rgba(255,255,255,.18)'}}>
          <span className="sy-label">Erste Berührung</span>
          <span className="sy-label" style={{color:'rgba(255,255,255,.4)'}}>auto loop · 12 sek</span>
          <span className="sy-label">Live-Schaltung</span>
        </div>
      </div>

      {/* fade-in keyframe */}
      <style>{`@keyframes sy-fade-in { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }`}</style>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V3 · Vertikaler Scroll-Zeitstrahl (im Artboard scrollbar)
// ════════════════════════════════════════════════════════════
function VorgehenV3() {
  const wrap = React.useRef(null);
  const [progress, setProgress] = React.useState(0); // 0..1
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const el = wrap.current; if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      const p = max > 0 ? el.scrollTop / max : 0;
      setProgress(Math.max(0, Math.min(1, p)));
      // active = which step section is most in-view
      const sections = el.querySelectorAll('[data-step]');
      let best = 0, bestDist = Infinity;
      sections.forEach((sec, i) => {
        const rect = sec.getBoundingClientRect();
        const wrapRect = el.getBoundingClientRect();
        const center = rect.top + rect.height/2 - wrapRect.top;
        const d = Math.abs(center - wrapRect.height / 2);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      setActive(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div ref={wrap} className="sy sy-frame"
      style={{overflowY:'auto', overflowX:'hidden', scrollBehavior:'smooth'}}>
      {/* Sticky header strip */}
      <div style={{
        position:'sticky', top:0, zIndex:5, background:'var(--paper)',
        borderBottom:'1px solid var(--hair)',
        padding:'24px var(--gutter)',
        display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:32, alignItems:'center',
      }}>
        <div style={{display:'flex', gap:24, alignItems:'baseline'}}>
          <span className="sy-eyebrow">07 — Vorgehen</span>
          <span className="sy-label" style={{color:'var(--mute)'}}>
            {String(active+1).padStart(2,'0')} / 03 · {VG_STEPS[active].title}
          </span>
        </div>
        {/* Mini progress dots */}
        <div style={{display:'flex', gap:16, alignItems:'center'}}>
          {VG_STEPS.map((s, i) => (
            <React.Fragment key={s.no}>
              <span style={{width: i === active ? 14 : 8, height: i === active ? 14 : 8,
                borderRadius:'50%', background: i <= active ? 'var(--ink)' : 'transparent',
                border:'1px solid var(--ink)', transition:'all .3s ease'}}></span>
              {i < VG_STEPS.length - 1 && <span style={{width: 32, height: 1, background:'var(--ink)'}}></span>}
            </React.Fragment>
          ))}
        </div>
        <span className="sy-label" style={{justifySelf:'end', color:'var(--mute)'}}>
          ↓ Scroll · {String(Math.round(progress * 100)).padStart(3,'0')}%
        </span>
      </div>

      {/* Intro */}
      <div style={{padding:'120px var(--gutter) 80px', maxWidth: 1080, margin:'0 auto'}}>
        <div style={{display:'grid', gap:32, justifyItems:'start', maxWidth: 720}}>
          <h2 className="sy-section-h" style={{fontSize:64}}>
            Drei Schritte. <em>Ein Plan.</em>
          </h2>
          <p className="sy-lead">
            Scrolle durch den Zeitstrahl — vom ersten „Hallo" bis zur Live-Schaltung.
            Jeder Schritt mit Artefakt, Tempo und konkretem Versprechen.
          </p>
        </div>
      </div>

      {/* Vertical timeline with steps */}
      <div style={{position:'relative', padding:'0 var(--gutter) 120px',
        display:'grid', gridTemplateColumns:'120px 1fr', gap: 56, maxWidth: 1200, margin:'0 auto'}}>

        {/* Sticky left ruler */}
        <div style={{position:'sticky', top: 120, alignSelf:'start',
          height: 'calc(100vh - 200px)', maxHeight: 580,
          display:'grid', gridTemplateRows:'auto 1fr', gap: 14}}>
          <span className="sy-label">Zeitstrahl</span>
          <div style={{position:'relative', width: 2, height:'100%',
            background:'var(--hair)', justifySelf:'start'}}>
            <div style={{position:'absolute', left:0, top:0, width:2,
              height:`${progress * 100}%`, background:'var(--ink)',
              transition:'height .15s linear'}}></div>
            {VG_STEPS.map((s, i) => (
              <div key={s.no} style={{
                position:'absolute', left: '50%', top: `${[0.06, 0.5, 0.94][i] * 100}%`,
                width: 12, height: 12, borderRadius:'50%',
                background: i <= active ? 'var(--ink)' : 'var(--paper)',
                border:'1.5px solid var(--ink)',
                transform:'translate(-50%, -50%)',
                transition:'background .3s ease',
              }}></div>
            ))}
          </div>
        </div>

        {/* Step blocks */}
        <div style={{display:'grid', gap: 140, paddingTop: 60, paddingBottom: 200}}>
          {VG_STEPS.map((s, i) => {
            const isActive = i === active;
            return (
              <div key={s.no} data-step={i} style={{
                display:'grid', gap: 28,
                opacity: isActive ? 1 : 0.4,
                transition: 'opacity .5s ease',
              }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                  <span className="sy-eyebrow">{s.kicker} · {s.when}</span>
                  <span className="sy-label">Schritt {s.no}</span>
                </div>
                <div style={{display:'flex', alignItems:'baseline', gap:36}}>
                  <span style={{fontFamily:'var(--font-display)', fontWeight:200,
                    fontSize: isActive ? 160 : 110, lineHeight:0.9, letterSpacing:'-0.04em',
                    transition:'font-size .4s ease',
                  }}>{s.no}</span>
                  <h3 className="sy-subhead" style={{fontSize:56}}>
                    {isActive ? <em style={{fontStyle:'italic'}}>{s.title}</em> : s.title}
                  </h3>
                </div>
                <p style={{
                  fontFamily:'var(--font-body)', fontWeight:300,
                  fontSize: 19, lineHeight: 1.55, color:'var(--dim)', maxWidth: '52ch',
                }}>{s.body}</p>
                <div style={{display:'flex', gap: 36, paddingTop: 22,
                  borderTop:'1px solid var(--hair)'}}>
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
            );
          })}
        </div>
      </div>

      {/* End */}
      <div style={{padding:'80px var(--gutter)', borderTop:'1px solid var(--hair)',
        display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <span className="sy-label">Ende des Zeitstrahls · Live</span>
        <a className="sy-btn sy-btn--primary">Gespräch buchen →</a>
      </div>
    </div>
  );
}

Object.assign(window, { VorgehenV1, VorgehenV2, VorgehenV3, VG_W, VG_H, VG_H_TALL });
