// ── 03 Audit — 3 Versions ───────────────────────────────────
// V1 · Still / Centered            — quiet, hairline-bracketed CTA block
// V2 · Micro / Asymmetric          — headline left, body + CTA right, micro hover ticker
// V3 · Strong / Marquee-cinema     — drifting marquee phrases behind, headline overlay

const AUDIT_W = 1440;
const AUDIT_H = 720;

// ────────────────────────────────────────────────────────────
//  V1 · Still / Centered
// ────────────────────────────────────────────────────────────
function AuditV1() {
  return (
    <div className="sy sy-frame" style={{display:'grid', placeItems:'center', padding:'0 var(--gutter)'}}>
      <div style={{maxWidth:760, display:'grid', gap:48, textAlign:'center', justifyItems:'center'}}>
        <span className="sy-eyebrow">03 — Audit</span>
        <div style={{width:32, height:1, background:'var(--ink)'}}></div>
        <h2 className="sy-section-h">
          Lass uns kurz <em>draufschauen</em>.
        </h2>
        <p className="sy-lead" style={{textAlign:'center', maxWidth:'52ch'}}>
          Wir schauen uns deine Site an und geben dir konkrete Punkte — kostenlos,
          unverbindlich. Kommt kein Auftrag: auch gut.
        </p>
        <div style={{display:'flex', gap:18, alignItems:'center', marginTop:8}}>
          <a className="sy-btn sy-btn--primary">Website-Audit anfragen</a>
          <a className="sy-btn sy-btn--ghost">Oder direkt Gespräch buchen</a>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
//  V2 · Micro / Asymmetric
// ────────────────────────────────────────────────────────────
function AuditV2() {
  return (
    <div className="sy sy-frame" style={{padding:'80px var(--gutter)'}}>
      <div style={{display:'grid', gridTemplateColumns:'1.05fr 1fr', gap: 80, height:'100%',
        alignItems:'center'}}>
        <div style={{display:'grid', gap: 28}}>
          <span className="sy-eyebrow">03 — Audit · kostenlos &amp; unverbindlich</span>
          <h2 className="sy-section-h" style={{fontSize:72}}>
            Lass uns kurz <em>draufschauen</em>.
          </h2>
        </div>
        <div style={{display:'grid', gap: 36, borderLeft:'1px solid var(--hair)', paddingLeft: 56,
          justifyItems:'start'}}>
          <p className="sy-lead">
            Wir schauen uns deine Site an und geben dir konkrete Punkte —
            kostenlos, unverbindlich. Kommt kein Auftrag: auch gut.
          </p>
          <div style={{display:'flex', flexDirection:'column', gap: 14}}>
            <a className="sy-btn sy-btn--primary" style={{alignSelf:'start'}}>
              Website-Audit anfragen →
            </a>
            <a className="sy-btn sy-btn--ghost" style={{alignSelf:'start'}}>
              Oder direkt Gespräch buchen
            </a>
          </div>
          <div style={{display:'grid', gridTemplateColumns:'auto auto', gap:'8px 24px', marginTop:24}}>
            <span className="sy-eyebrow">Antwort in</span>
            <span className="sy-body" style={{color:'var(--ink)', fontSize:14}}>≤ 48 Stunden</span>
            <span className="sy-eyebrow">Form</span>
            <span className="sy-body" style={{color:'var(--ink)', fontSize:14}}>Eine echte Mail. Keine Werbung.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
//  V3 · Strong / Marquee-cinema
// ────────────────────────────────────────────────────────────
function AuditV3() {
  // duplicated phrase strip for seamless drift
  const phrase = 'Lass uns kurz draufschauen ·  Kostenlos ·  Unverbindlich ·  ';
  const strip = Array(8).fill(phrase).join('');
  return (
    <div className="sy sy-frame" style={{overflow:'hidden', display:'grid', gridTemplateRows:'1fr auto 1fr'}}>
      {/* Top drift */}
      <div style={{display:'flex', alignItems:'center', overflow:'hidden'}}>
        <div style={{
          fontFamily:'var(--font-display)', fontWeight:200,
          fontSize:140, lineHeight:1, letterSpacing:'-0.03em',
          whiteSpace:'nowrap', color:'rgba(0,0,0,0.08)',
          animation:'sy-drift-left 60s linear infinite',
          willChange:'transform',
        }}>
          {strip}{strip}
        </div>
      </div>

      {/* Center band */}
      <div style={{borderTop:'1px solid var(--ink)', borderBottom:'1px solid var(--ink)',
        padding:'48px var(--gutter)', display:'grid', gridTemplateColumns:'auto 1fr auto',
        alignItems:'center', gap:48, background:'var(--paper)'}}>
        <span className="sy-eyebrow sy-eyebrow--ink">03 / Audit</span>
        <h2 className="sy-section-h" style={{fontSize:56, textAlign:'center'}}>
          Lass uns kurz <em>draufschauen</em>.
        </h2>
        <a className="sy-btn sy-btn--primary">Audit anfragen →</a>
      </div>

      {/* Bottom drift — reverse direction */}
      <div style={{display:'flex', alignItems:'center', overflow:'hidden'}}>
        <div style={{
          fontFamily:'var(--font-display)', fontWeight:200,
          fontSize:140, lineHeight:1, letterSpacing:'-0.03em',
          whiteSpace:'nowrap', color:'rgba(0,0,0,0.08)',
          animation:'sy-drift-left 60s linear infinite reverse',
          willChange:'transform',
        }}>
          {strip}{strip}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AuditV1, AuditV2, AuditV3, AUDIT_W, AUDIT_H });
