// ── Audit (V2 split-column) ────────────────────────────────

function Audit() {
  return (
    <section className="site-section" id="audit" data-screen-label="03 Audit">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 80,
          alignItems: 'center', width: "1050px" }}>
          <div className="reveal" style={{ display: 'grid', gap: 28 }}>
            <span className="sy-eyebrow">03 — Audit · kostenlos &amp; unverbindlich</span>
            <h2 className="sy-section-h" style={{ fontSize: 'clamp(48px, 5.4vw, 72px)' }}>
              Lass uns kurz <em>draufschauen</em>.
            </h2>
          </div>
          <div className="reveal" style={{ '--stagger-i': 1, display: 'grid', gap: 36,
            borderLeft: '1px solid var(--hair)', paddingLeft: 56, justifyItems: 'start' }}>
            <p className="sy-lead">
              Wir schauen uns deine Site an und geben dir konkrete Punkte —
              kostenlos, unverbindlich. Kommt kein Auftrag: auch gut.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <a href="#kontakt" className="sy-btn sy-btn--primary" style={{ alignSelf: 'start' }}>
                Website-Audit anfragen →
              </a>
              <a href="#kontakt" className="sy-btn sy-btn--ghost" style={{ alignSelf: 'start' }}>
                Oder direkt Gespräch buchen
              </a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: '8px 24px', marginTop: 24 }}>
              <span className="sy-eyebrow">Antwort in</span>
              <span className="sy-body" style={{ color: 'var(--ink)', fontSize: 14 }}>≤ 48 Stunden</span>
              <span className="sy-eyebrow">Form</span>
              <span className="sy-body" style={{ color: 'var(--ink)', fontSize: 14 }}>Eine echte Mail. Keine Werbung.</span>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

Object.assign(window, { Audit });